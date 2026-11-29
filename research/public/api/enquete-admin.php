<?php
/**
 * Tableau de suivi de l'enquête (réservé à l'équipe).
 *   POST /api/enquete-admin.php  {"token":"…", "action":"stats"|"export_xlsx"|"export_csv"|"contacts"|"contacts_csv"|"purge_test"}
 * Le jeton est la phrase écrite dans enquete-data/admin.token (voir _lib.php). Il n'est jamais mis dans une adresse.
 * Sans ce fichier, tout accès est refusé.
 */

declare(strict_types=1);
require __DIR__ . '/_lib.php';

function authorize(PDO $pdo, string $token): void
{
    $file = data_dir() . '/admin.token';
    if (!is_file($file) || strlen(trim((string) file_get_contents($file))) < 12) {
        json_out(['error' => 'not_configured'], 503);
    }
    $fp = fingerprint();
    $pdo->prepare('DELETE FROM auth_fail WHERE ts < ?')->execute([time() - 3600]);
    $n = $pdo->prepare('SELECT COUNT(*) FROM auth_fail WHERE fp = ?');
    $n->execute([$fp]);
    if ((int) $n->fetchColumn() >= 8) {
        json_out(['error' => 'locked'], 429);
    }
    if (!hash_equals(trim((string) file_get_contents($file)), $token)) {
        $pdo->prepare('INSERT INTO auth_fail (fp, ts) VALUES (?, ?)')->execute([$fp, time()]);
        usleep(600000);
        json_out(['error' => 'denied'], 403);
    }
}

function all_rows(PDO $pdo): array
{
    $rows = [];
    foreach ($pdo->query('SELECT id, day, week, zone, source, testimony, data FROM responses ORDER BY id') as $r) {
        $r['data'] = json_decode($r['data'], true) ?: [];
        $rows[] = $r;
    }
    return $rows;
}

function base_option(string $v): string
{
    return explode(' : ', $v)[0];
}

function stats(PDO $pdo): array
{
    $spec = spec();
    $rows = all_rows($pdo);
    $zones = array_keys($spec['zones']);
    $byQ = [];
    foreach ($spec['questions'] as $q) {
        $byQ[$q['n']] = $q;
    }
    $cross = function (int $n) use ($rows, $zones, $byQ): array {
        $opts = $byQ[$n]['options'];
        $t = [];
        foreach ($zones as $z) {
            $t[$z] = array_fill_keys($opts, 0);
        }
        foreach ($rows as $r) {
            $v = base_option((string) ($r['data']['Q' . $n] ?? ''));
            if (isset($t[$r['zone']][$v])) {
                $t[$r['zone']][$v]++;
            }
        }
        return ['options' => $opts, 'rows' => $t];
    };
    $perZone = array_fill_keys($zones, 0);
    $weeks = [];
    $last7 = 0;
    $limit = gmdate('Y-m-d', time() - 7 * 86400);
    $sources = [];
    foreach ($rows as $r) {
        $perZone[$r['zone']]++;
        $weeks[$r['week']] = ($weeks[$r['week']] ?? 0) + 1;
        $last7 += $r['day'] >= $limit ? 1 : 0;
        $s = $r['source'] === '' ? '(directe)' : $r['source'];
        $sources[$s] = ($sources[$s] ?? 0) + 1;
    }
    ksort($weeks);
    arsort($sources);
    // Questions : répartition globale des réponses (pour le rapport)
    $dist = [];
    foreach ($spec['questions'] as $q) {
        if ($q['type'] === 'text') {
            continue;
        }
        $c = array_fill_keys($q['options'], 0);
        foreach ($rows as $r) {
            foreach (explode(' | ', (string) ($r['data']['Q' . $q['n']] ?? '')) as $p) {
                $b = base_option($p);
                if (isset($c[$b])) {
                    $c[$b]++;
                }
            }
        }
        $dist[] = ['n' => $q['n'], 'label' => $q['label'], 'type' => $q['type'], 'counts' => $c];
    }
    return [
        'total' => count($rows), 'target' => $spec['target'], 'last7' => $last7,
        'zones' => $zones, 'zoneTargets' => $spec['zoneTargets'], 'perZone' => $perZone,
        'genre' => $cross(1), 'section' => $cross(8), 'domaine' => $cross(13),
        'weeks' => $weeks, 'sources' => $sources, 'dist' => $dist,
        'testimonies' => (int) $pdo->query('SELECT COUNT(*) FROM contacts')->fetchColumn(),
        'testRows' => (int) $pdo->query("SELECT COUNT(*) FROM responses WHERE source = 'test'")->fetchColumn(),
    ];
}

function header_cols(): array
{
    $h = ['N°', 'Date', 'Semaine', 'Zone', 'Source'];
    foreach (spec()['questions'] as $q) {
        $h[] = 'Q' . $q['n'] . ' ' . $q['short'];
        if (!empty($q['followUp'])) {
            $h[] = 'Q' . $q['n'] . 'b ' . $q['followUp']['short'];
        }
    }
    $h[] = 'Accepte de témoigner';
    return $h;
}

function table_rows(array $rows): array
{
    $out = [];
    foreach ($rows as $r) {
        $line = [$r['id'], $r['day'], $r['week'], $r['zone'], $r['source']];
        foreach (spec()['questions'] as $q) {
            $line[] = $r['data']['Q' . $q['n']] ?? '';
            if (!empty($q['followUp'])) {
                $line[] = $r['data'][$q['followUp']['name']] ?? '';
            }
        }
        $line[] = $r['testimony'];
        $out[] = $line;
    }
    return $out;
}

function csv_cell(mixed $v): string
{
    $s = (string) $v;
    if ($s !== '' && strpbrk($s[0], "=+-@\t\r") !== false && !preg_match('/^[+-]?\d[\d\s]*$/', $s)) {
        $s = "'" . $s;
    }
    return '"' . str_replace('"', '""', $s) . '"';
}

function send_csv(string $name, array $header, array $rows): never
{
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $name . '"');
    header('Cache-Control: no-store');
    echo "\xEF\xBB\xBF" . implode(';', array_map('csv_cell', $header)) . "\r\n";
    foreach ($rows as $r) {
        echo implode(';', array_map('csv_cell', $r)) . "\r\n";
    }
    exit;
}

function xml_esc(string $s): string
{
    return htmlspecialchars(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $s) ?? '', ENT_XML1 | ENT_QUOTES, 'UTF-8');
}

function col_letter(int $i): string
{
    $s = '';
    for ($i++; $i > 0; $i = intdiv($i - 1, 26)) {
        $s = chr(65 + ($i - 1) % 26) . $s;
    }
    return $s;
}

/** Classeur .xlsx minimal (texte et nombres), sans bibliothèque externe. */
function send_xlsx(string $name, array $sheets): never
{
    $tmp = tempnam(sys_get_temp_dir(), 'xl');
    $zip = new ZipArchive();
    $zip->open($tmp, ZipArchive::OVERWRITE);
    $ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
    $wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>';
    $rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';
    $i = 0;
    foreach ($sheets as $title => $rows) {
        $i++;
        $ct .= '<Override PartName="/xl/worksheets/sheet' . $i . '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
        $wb .= '<sheet name="' . xml_esc(mb_substr($title, 0, 31)) . '" sheetId="' . $i . '" r:id="rId' . $i . '"/>';
        $rels .= '<Relationship Id="rId' . $i . '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' . $i . '.xml"/>';
        $x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetData>';
        foreach ($rows as $ri => $row) {
            $x .= '<row r="' . ($ri + 1) . '">';
            foreach (array_values($row) as $ci => $v) {
                $ref = col_letter($ci) . ($ri + 1);
                $style = $ri === 0 ? ' s="1"' : '';
                if (is_int($v) || is_float($v)) {
                    $x .= '<c r="' . $ref . '"' . $style . '><v>' . $v . '</v></c>';
                } else {
                    $x .= '<c r="' . $ref . '" t="inlineStr"' . $style . '><is><t xml:space="preserve">' . xml_esc((string) $v) . '</t></is></c>';
                }
            }
            $x .= '</row>';
        }
        $zip->addFromString('xl/worksheets/sheet' . $i . '.xml', $x . '</sheetData></worksheet>');
    }
    $zip->addFromString('[Content_Types].xml', $ct . '</Types>');
    $zip->addFromString('_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    $zip->addFromString('xl/workbook.xml', $wb . '</sheets></workbook>');
    $zip->addFromString('xl/_rels/workbook.xml.rels', $rels . '</Relationships>');
    $zip->addFromString('xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
    $zip->close();
    header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    header('Content-Disposition: attachment; filename="' . $name . '"');
    header('Cache-Control: no-store');
    header('Content-Length: ' . filesize($tmp));
    readfile($tmp);
    unlink($tmp);
    exit;
}

function suivi_sheet(array $s): array
{
    $rows = [['Indicateur', 'Valeur'], ['Réponses reçues', $s['total']], ['Objectif', $s['target']], ['Reçues ces 7 derniers jours', $s['last7']], ['Témoignages proposés', $s['testimonies']], ['', ''], ['Zone', 'Cible', 'Reçues']];
    foreach ($s['zones'] as $z) {
        $rows[] = [$z, $s['zoneTargets'][$z] ?? 0, $s['perZone'][$z]];
    }
    foreach (['genre' => 'Zone × genre', 'section' => 'Zone × section aux humanités', 'domaine' => 'Zone × domaine d’études'] as $k => $title) {
        $rows[] = ['', ''];
        $rows[] = array_merge([$title], $s[$k]['options']);
        foreach ($s[$k]['rows'] as $z => $counts) {
            $rows[] = array_merge([$z], array_values($counts));
        }
    }
    $rows[] = ['', ''];
    $rows[] = ['Semaine', 'Réponses'];
    foreach ($s['weeks'] as $w => $n) {
        $rows[] = [$w, $n];
    }
    $rows[] = ['', ''];
    $rows[] = ['Source (ambassadeur / canal)', 'Réponses'];
    foreach ($s['sources'] as $w => $n) {
        $rows[] = [$w, $n];
    }
    return $rows;
}

try {
    $d = json_input(2000);
    $pdo = db();
    authorize($pdo, (string) ($d['token'] ?? ''));
    $action = (string) ($d['action'] ?? 'stats');
    $stamp = gmdate('Y-m-d');

    switch ($action) {
        case 'stats':
            json_out(stats($pdo));
        case 'export_csv':
            send_csv("enquete-reponses-$stamp.csv", header_cols(), table_rows(all_rows($pdo)));
        case 'export_xlsx':
            $s = stats($pdo);
            send_xlsx("enquete-hatua-$stamp.xlsx", ['Suivi' => suivi_sheet($s), 'Réponses' => array_merge([header_cols()], table_rows(all_rows($pdo)))]);
        case 'contacts':
            json_out(['contacts' => $pdo->query('SELECT id, day, choice, contact, status FROM contacts ORDER BY id')->fetchAll()]);
        case 'contacts_csv':
            $c = $pdo->query('SELECT id, day, choice, contact, status FROM contacts ORDER BY id')->fetchAll();
            send_csv("enquete-temoignages-$stamp.csv", ['N°', 'Date', 'Choix', 'Contact', 'Statut'], array_map('array_values', $c));
        case 'purge_test':
            $n = $pdo->exec("DELETE FROM responses WHERE source = 'test'");
            json_out(['deleted' => $n]);
        default:
            json_out(['error' => 'action'], 400);
    }
} catch (Throwable $e) {
    error_log('enquete-admin.php: ' . $e->getMessage());
    json_out(['error' => 'server'], 500);
}
