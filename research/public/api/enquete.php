<?php
/**
 * Réception des réponses à l'enquête « De Kinshasa aux études à l'étranger ».
 *   POST /api/enquete.php  {"kind":"reponse", "source":"fr-01", "elapsed":123456, "website":"", "Q1":"…", …, "temoignage":"…"}
 *   POST /api/enquete.php  {"kind":"contact", "temoignage":"Oui, en vidéo", "contact":"…"}
 * Les réponses sont validées contre le questionnaire officiel (enquete-spec.json) : une valeur inconnue est refusée.
 * Le contact de témoignage est rangé dans une table à part, sans lien avec les réponses.
 */

declare(strict_types=1);
require __DIR__ . '/_lib.php';

function fail(string $code, array $extra = [], int $status = 422): never
{
    json_out(['error' => $code] + $extra, $status);
}

try {
    $d = json_input();
    if (!empty($d['website'])) {
        json_out(['ok' => true]); // champ piège : on fait semblant
    }
    $spec = spec();
    $pdo = db();
    $source = substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string) ($d['source'] ?? '')) ?? '', 0, 40);
    $isTest = $source === 'test';
    $kind = $d['kind'] ?? '';
    $testimonyOptions = $spec['testimony']['options'];

    if ($kind === 'contact') {
        $choice = (string) ($d['temoignage'] ?? '');
        $contact = clean_text($d['contact'] ?? '', 120);
        if (!in_array($choice, $testimonyOptions, true) || $choice === end($testimonyOptions) || $contact === '') {
            fail('contact');
        }
        if (!$isTest && !throttle($pdo, 'contact', 5)) {
            fail('throttle', [], 429);
        }
        if ($isTest) {
            json_out(['ok' => true]); // les contacts de test ne sont pas enregistrés
        }
        $pdo->prepare('INSERT INTO contacts (day, choice, contact) VALUES (?, ?, ?)')->execute([gmdate('Y-m-d'), $choice, $contact]);
        json_out(['ok' => true]);
    }

    if ($kind !== 'reponse') {
        fail('kind', [], 400);
    }
    // Un vrai questionnaire demande plusieurs minutes : en dessous d'une minute, c'est un robot
    if (!$isTest && (int) ($d['elapsed'] ?? 0) < 60000) {
        fail('trop-rapide', [], 429);
    }
    if (!$isTest && !throttle($pdo, 'submit', 10)) {
        fail('throttle', [], 429);
    }

    $clean = [];
    foreach ($spec['questions'] as $q) {
        $key = 'Q' . $q['n'];
        $raw = $d[$key] ?? '';
        if (!is_string($raw)) {
            fail('invalide', ['q' => $q['n']]);
        }
        if ($q['type'] === 'text') {
            $clean[$key] = clean_text($raw, 2000);
            if ($clean[$key] === '' && empty($q['optional'])) {
                fail('manquante', ['q' => $q['n']]);
            }
            continue;
        }
        $parts = $raw === '' ? [] : explode(' | ', $raw);
        if (!$parts) {
            fail('manquante', ['q' => $q['n']]);
        }
        $other = $q['other'] ?? null;
        $kept = [];
        foreach ($parts as $part) {
            $base = $part;
            $extra = '';
            if ($other && strncmp($part, $other . ' : ', strlen($other) + 3) === 0) {
                $base = $other;
                $extra = clean_text(substr($part, strlen($other) + 3), 120);
            }
            if (!in_array($base, $q['options'], true) || in_array($base, $kept, true)) {
                fail('invalide', ['q' => $q['n']]);
            }
            $kept[] = $extra !== '' ? $base . ' : ' . $extra : $base;
        }
        $baseCount = count($parts);
        if ($q['type'] === 'radio' && $baseCount !== 1) {
            fail('invalide', ['q' => $q['n']]);
        }
        if (!empty($q['max']) && $baseCount > $q['max']) {
            fail('invalide', ['q' => $q['n']]);
        }
        if (!empty($q['exclusive']) && $baseCount > 1 && array_intersect($q['exclusive'], $parts)) {
            fail('invalide', ['q' => $q['n']]);
        }
        $clean[$key] = implode(' | ', $kept);
        if (!empty($q['followUp'])) {
            $f = $q['followUp'];
            $clean[$f['name']] = $parts === [$f['when']] ? clean_text($d[$f['name']] ?? '', 80) : '';
        }
    }
    $testimony = (string) ($d['temoignage'] ?? '');
    if ($testimony !== '' && !in_array($testimony, $testimonyOptions, true)) {
        fail('invalide', ['q' => 'temoignage']);
    }

    $country = explode(' : ', $clean['Q3'])[0];
    $day = gmdate('Y-m-d');
    $pdo->prepare('INSERT INTO responses (day, week, zone, source, testimony, data) VALUES (?, ?, ?, ?, ?, ?)')
        ->execute([$day, week_of($day), zone_of($country), $source, $testimony, json_encode($clean, JSON_UNESCAPED_UNICODE)]);
    $id = (int) $pdo->lastInsertId();

    // E-mail de notification (facultatif : fichier notify.txt dans enquete-data/)
    $notifyFile = data_dir() . '/notify.txt';
    if (!$isTest && is_file($notifyFile)) {
        $to = trim((string) file_get_contents($notifyFile));
        if ($to !== '' && filter_var(explode(',', $to)[0], FILTER_VALIDATE_EMAIL)) {
            $lines = ['Réponse n° ' . $id . ' reçue (' . $day . ', zone ' . zone_of($country) . ', source : ' . ($source ?: 'directe') . ')', ''];
            foreach ($spec['questions'] as $q) {
                $lines[] = 'Q' . $q['n'] . ' ' . $q['short'] . ' : ' . ($clean['Q' . $q['n']] ?? '');
            }
            $host = preg_replace('/[^a-z0-9.-]/i', '', (string) ($_SERVER['HTTP_HOST'] ?? 'localhost'));
            @mail($to, '=?UTF-8?B?' . base64_encode('Enquête HATUA · nouvelle réponse n° ' . $id) . '?=', implode("\n", $lines),
                "From: HATUA Research <noreply@$host>\r\nContent-Type: text/plain; charset=UTF-8");
        }
    }
    json_out(['ok' => true]);
} catch (Throwable $e) {
    error_log('enquete.php: ' . $e->getMessage());
    json_out(['error' => 'server'], 500);
}
