<?php
// Live sitemap of published jobs. Served at /sitemap-jobs.xml (see .htaccess).
// Uses only the public (anon) Supabase key; RLS keeps unpublished jobs hidden.
// Config: create sitemap-config.php next to this file (see sitemap-config.sample.php)
// or set SUPABASE_URL / SUPABASE_ANON_KEY as server environment variables.

$cfg = [];
$cfgFile = __DIR__ . '/sitemap-config.php';
if (is_file($cfgFile)) { $cfg = include $cfgFile; }
$url = rtrim($cfg['SUPABASE_URL'] ?? getenv('SUPABASE_URL') ?: '', '/');
$key = $cfg['SUPABASE_ANON_KEY'] ?? getenv('SUPABASE_ANON_KEY') ?: '';

if (!$url || !$key) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'sitemap: missing Supabase configuration';
    exit;
}

$site = 'https://www.jobsphere.net';
$sources = [
    ['table' => 'jobs',         'prefix' => 'sc-',     'date' => 'first_seen_at', 'filter' => 'status=eq.active'],
    ['table' => 'posted_jobs',  'prefix' => 'posted-', 'date' => 'created_at',    'filter' => 'is_published=eq.true'],
];
$max = 45000;
$page = 1000;
$entries = [];

function fetch_page($url, $key, $table, $date, $filter, $offset, $page) {
    $q = "$url/rest/v1/$table?select=id,$date&$filter&order=id.asc";
    $ctx = stream_context_create(['http' => [
        'method' => 'GET', 'timeout' => 15,
        'header' => "apikey: $key\r\nAuthorization: Bearer $key\r\nRange-Unit: items\r\nRange: $offset-" . ($offset + $page - 1) . "\r\n",
    ]]);
    $body = @file_get_contents($q, false, $ctx);
    if ($body === false) { return null; }
    $rows = json_decode($body, true);
    return is_array($rows) ? $rows : null;
}

foreach ($sources as $s) {
    for ($offset = 0; count($entries) < $max; $offset += $page) {
        $rows = fetch_page($url, $key, $s['table'], $s['date'], $s['filter'], $offset, $page);
        if ($rows === null) {
            http_response_code(502);
            header('Content-Type: text/plain; charset=utf-8');
            echo 'sitemap: upstream error';
            exit;
        }
        foreach ($rows as $r) {
            if (count($entries) >= $max) break;
            $loc = $site . '/jobs/' . $s['prefix'] . rawurlencode((string)$r['id']);
            $last = !empty($r[$s['date']]) ? gmdate('Y-m-d', strtotime($r[$s['date']])) : null;
            $entries[] = '<url><loc>' . htmlspecialchars($loc, ENT_XML1) . '</loc>'
                . ($last ? "<lastmod>$last</lastmod>" : '')
                . '<changefreq>daily</changefreq><priority>0.6</priority></url>';
        }
        if (count($rows) < $page) break;
    }
}

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
   . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n"
   . implode("\n", $entries) . "\n</urlset>\n";
