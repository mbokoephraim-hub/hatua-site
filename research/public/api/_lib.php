<?php
/**
 * Module « enquête » de HATUA Research & Impact : réception des réponses, suivi, exports.
 *
 * Les données sont dans un fichier SQLite rangé HORS du dossier public (créé automatiquement) :
 *   <dossier parent de public_html>/enquete-data/enquete.sqlite
 * Fichiers de réglage créés À LA MAIN par l'équipe dans ce même dossier (jamais dans le dépôt) :
 *   admin.token   : phrase secrète d'accès au tableau de suivi (la choisir longue ; ne la communiquer à personne)
 *   notify.txt    : adresse(s) e-mail à prévenir à chaque réponse (facultatif, séparées par des virgules)
 * Aucune adresse IP n'est conservée : seulement une empreinte (hachage salé) contre les doublons et le spam,
 * jamais liée aux réponses.
 */

declare(strict_types=1);

function data_dir(): string
{
    $dir = getenv('ENQUETE_DATA_DIR') ?: dirname(__DIR__, 2) . '/enquete-data';
    if (!is_dir($dir)) {
        mkdir($dir, 0700, true);
    }
    return $dir;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo) {
        return $pdo;
    }
    $pdo = new PDO('sqlite:' . data_dir() . '/enquete.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 3000;');
    // Réponses : date au jour près seulement (pas d'heure), pour ne pas pouvoir les relier aux contacts
    $pdo->exec('CREATE TABLE IF NOT EXISTS responses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day TEXT NOT NULL, week TEXT NOT NULL, zone TEXT NOT NULL, source TEXT NOT NULL DEFAULT \'\',
        testimony TEXT NOT NULL DEFAULT \'\', data TEXT NOT NULL
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT, day TEXT NOT NULL, choice TEXT NOT NULL, contact TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT \'a-contacter\'
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS throttle (fp TEXT NOT NULL, k TEXT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (fp, k, day))');
    $pdo->exec('CREATE TABLE IF NOT EXISTS auth_fail (fp TEXT NOT NULL, ts INTEGER NOT NULL)');
    return $pdo;
}

function spec(): array
{
    static $s = null;
    if ($s === null) {
        $s = json_decode((string) file_get_contents(__DIR__ . '/enquete-spec.json'), true);
        if (!is_array($s)) {
            throw new RuntimeException('enquete-spec.json illisible');
        }
    }
    return $s;
}

function fingerprint(): string
{
    $saltFile = data_dir() . '/salt';
    if (!is_file($saltFile)) {
        file_put_contents($saltFile, bin2hex(random_bytes(32)));
        chmod($saltFile, 0600);
    }
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
    return hash('sha256', trim((string) file_get_contents($saltFile)) . '|' . $ip . '|' . $ua);
}

/** Compte un envoi pour cette empreinte (par jour) ; renvoie false si le plafond est dépassé. */
function throttle(PDO $pdo, string $key, int $max): bool
{
    $fp = fingerprint();
    $day = gmdate('Y-m-d');
    $pdo->prepare('INSERT INTO throttle (fp, k, day, n) VALUES (?, ?, ?, 1) ON CONFLICT(fp, k, day) DO UPDATE SET n = n + 1')->execute([$fp, $key, $day]);
    $q = $pdo->prepare('SELECT n FROM throttle WHERE fp = ? AND k = ? AND day = ?');
    $q->execute([$fp, $key, $day]);
    if (random_int(1, 50) === 1) {
        $pdo->prepare('DELETE FROM throttle WHERE day < ?')->execute([gmdate('Y-m-d', time() - 3 * 86400)]);
    }
    return (int) $q->fetchColumn() <= $max;
}

function json_out(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Corps JSON d'une requête POST, uniquement depuis le site lui-même. */
function json_input(int $maxBytes = 30000): array
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        json_out(['error' => 'method'], 405);
    }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $o = parse_url($origin);
    $originHost = isset($o['host']) ? $o['host'] . (isset($o['port']) ? ':' . $o['port'] : '') : '';
    if ($origin !== '' && strcasecmp($originHost, $host) !== 0) {
        json_out(['error' => 'origin'], 403);
    }
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes);
    $data = json_decode((string) $raw, true);
    if (!is_array($data)) {
        json_out(['error' => 'json'], 400);
    }
    return $data;
}

function clean_text(mixed $v, int $max): string
{
    $s = is_string($v) ? $v : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $s) ?? '';
    return mb_substr(trim($s), 0, $max);
}

function week_of(string $day): string
{
    return gmdate('o-\SW', strtotime($day . ' 12:00:00 UTC'));
}

function zone_of(string $country): string
{
    foreach (spec()['zones'] as $zone => $countries) {
        if (in_array($country, $countries, true)) {
            return $zone;
        }
    }
    return 'Autres';
}
