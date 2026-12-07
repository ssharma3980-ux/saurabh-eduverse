<?php
// Saurabh Eduverse — privacy-friendly visitor counter.
// Stores only counts and a hashed (non-reversible) visitor id. No IP addresses, names or cookies are stored.
header('Content-Type: application/json');
header('Cache-Control: no-store');
// Allow the GitHub Pages copy of the site to send results here too.
$__o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($__o, ['https://ssharma3980-ux.github.io','https://saurbheduverse.in','https://www.saurbheduverse.in'], true)) {
  header('Access-Control-Allow-Origin: ' . $__o); header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type, X-Admin-PIN, X-Confirm'); header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }

$dir = dirname(__DIR__) . '/eduverse-stats';
if (!is_dir($dir) && !@mkdir($dir, 0750, true)) { $dir = __DIR__ . '/.stats'; @mkdir($dir, 0750, true); }
if (is_dir($dir) && !file_exists($dir . '/.htaccess')) { @file_put_contents($dir . '/.htaccess', "Require all denied\n"); }
$file = $dir . '/visits.json';

date_default_timezone_set('Asia/Kolkata');
$today = date('Y-m-d');

function load_data($fp) {
  rewind($fp);
  $raw = stream_get_contents($fp);
  $d = $raw ? json_decode($raw, true) : null;
  if (!is_array($d)) $d = ['since' => date('Y-m-d'), 'views' => 0, 'visits' => 0, 'uniq' => [], 'days' => [], 'pages' => [], 'live' => []];
  return $d;
}

$fp = @fopen($file, 'c+');
if (!$fp) { http_response_code(500); echo json_encode(['ok' => false, 'error' => 'storage']); exit; }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $in = json_decode(file_get_contents('php://input'), true) ?: [];
  $vid = substr(preg_replace('/[^a-zA-Z0-9]/', '', $in['vid'] ?? ''), 0, 40);
  $page = substr(preg_replace('/[^a-z0-9_-]/', '', strtolower($in['p'] ?? 'home')), 0, 30);
  $isVisit = !empty($in['visit']);
  if ($vid === '') { echo json_encode(['ok' => false]); exit; }
  $h = substr(hash('sha256', 'se-salt-2026:' . $vid), 0, 16);

  flock($fp, LOCK_EX);
  $d = load_data($fp);
  $d['views']++;
  if (!isset($d['days'][$today])) $d['days'][$today] = ['v' => 0, 's' => 0, 'u' => []];
  $d['days'][$today]['v']++;
  if ($isVisit) { $d['visits']++; $d['days'][$today]['s']++; }
  if (!isset($d['uniq'][$h]) && count($d['uniq']) < 500000) $d['uniq'][$h] = 1;
  $d['days'][$today]['u'][$h] = 1;
  $d['pages'][$page] = ($d['pages'][$page] ?? 0) + 1;
  $now = time();
  $d['live'][$h] = $now;
  foreach ($d['live'] as $k => $t) if ($now - $t > 300) unset($d['live'][$k]);
  // keep only last 90 days of daily detail
  if (count($d['days']) > 90) { ksort($d['days']); $d['days'] = array_slice($d['days'], -90, null, true); }
  ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($d)); fflush($fp);
  flock($fp, LOCK_UN); fclose($fp);
  echo json_encode(['ok' => true]);
  exit;
}

// GET: aggregated statistics only
flock($fp, LOCK_SH);
$d = load_data($fp);
flock($fp, LOCK_UN); fclose($fp);
$now = time();
$live = 0; foreach ($d['live'] as $t) if ($now - $t <= 300) $live++;
ksort($d['days']);
$last = array_slice($d['days'], -30, null, true);
$daily = [];
foreach ($last as $day => $x) $daily[] = ['d' => $day, 'views' => $x['v'], 'visits' => $x['s'], 'visitors' => count($x['u'])];
$week = 0; $wu = [];
foreach (array_slice($d['days'], -7, null, true) as $x) { $week += $x['s']; $wu += $x['u']; }
arsort($d['pages']);
echo json_encode([
  'ok' => true,
  'since' => $d['since'],
  'totalViews' => $d['views'],
  'totalVisits' => $d['visits'],
  'uniqueVisitors' => count($d['uniq']),
  'today' => isset($d['days'][$today]) ? ['views' => $d['days'][$today]['v'], 'visits' => $d['days'][$today]['s'], 'visitors' => count($d['days'][$today]['u'])] : ['views' => 0, 'visits' => 0, 'visitors' => 0],
  'week' => ['visits' => $week, 'visitors' => count($wu)],
  'live' => $live,
  'daily' => $daily,
  'pages' => array_slice($d['pages'], 0, 10, true),
]);
