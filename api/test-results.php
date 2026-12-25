<?php
// Anonymous results from the Personality Tests (no name, no phone, no IP stored).
// Used only to recalibrate the tests' norms and to flag weak questions for review.
require __DIR__ . '/pt-lib.php';
header('X-Robots-Tag: noindex');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') pt_json(['ok' => false, 'error' => 'POST only'], 405);
$raw = (string)file_get_contents('php://input', false, null, 0, 70000);
if (strlen($raw) > 65000) pt_json(['ok' => false, 'error' => 'Too large'], 413);
$in = json_decode($raw, true); if (!is_array($in)) pt_json(['ok' => false, 'error' => 'Bad request'], 400);
$dir = pt_dir(); $file = $dir . '/test-results.jsonl';

// delete one record: only whoever received its delete key can remove it
if (($in['action'] ?? '') === 'delete') {
  $id = preg_replace('/[^a-f0-9]/', '', (string)($in['id'] ?? '')); $key = (string)($in['del'] ?? '');
  if (strlen($id) !== 16 || !hash_equals(hash_hmac('sha256', $id, pt_secret()), $key)) pt_json(['ok' => false, 'error' => 'Not allowed'], 403);
  $fh = fopen($file, 'c+'); if (!$fh) pt_json(['ok' => false], 500); flock($fh, LOCK_EX);
  $keep = ''; $gone = 0; while (($l = fgets($fh)) !== false) { if (strpos($l, '"id":"' . $id . '"') !== false) { $gone++; continue; } $keep .= $l; }
  ftruncate($fh, 0); rewind($fh); fwrite($fh, $keep); fflush($fh); flock($fh, LOCK_UN); fclose($fh);
  if (!empty($in['recalc'])) pt_recalibrate(true);
  pt_json(['ok' => true, 'deleted' => $gone]);
}

// rate limit: 300 results per hour per IP+browser (a school lab shares one IP)
$rf = $dir . '/rate-results.json'; $k = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0') . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? '') . 'r'), 0, 16); $now = time();
$rh = fopen($rf, 'c+'); if ($rh) { flock($rh, LOCK_EX); $d = json_decode((string)stream_get_contents($rh), true) ?: [];
  foreach ($d as $kk => $arr) { $d[$kk] = array_values(array_filter($arr, function ($t) use ($now) { return $t > $now - 3600; })); if (!$d[$kk]) unset($d[$kk]); }
  $limited = count($d[$k] ?? []) >= 300; if (!$limited) $d[$k][] = $now; if (count($d) > 20000) $d = [];
  ftruncate($rh, 0); rewind($rh); fwrite($rh, json_encode($d)); flock($rh, LOCK_UN); fclose($rh);
  if ($limited) pt_json(['ok' => false, 'error' => 'Too many results from this device. Try again later.'], 429); }

// validate and keep only known, non-identifying fields
$t = (string)($in['test'] ?? ''); if (!in_array($t, PT_TESTS, true)) pt_json(['ok' => false, 'error' => 'Unknown test'], 422);
$age = (int)($in['age'] ?? 0); if (!($age === 0 && in_array($t, PT_CLASS_TESTS, true)) && ($age < 5 || $age > 30)) pt_json(['ok' => false, 'error' => 'Bad age'], 422);
$cls = (string)($in['cls'] ?? ''); $allowed = ['', '1','2','3','4','5','6','7','8','9','10','11','12','College','Working','Other']; if (!in_array($cls, $allowed, true)) $cls = '';
$str = function ($v, $n) { return mb_substr(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v), 0, $n); };
$num = function ($v) { return is_numeric($v) ? round((float)$v, 4) : null; };
$items = [];
foreach (array_slice((array)($in['items'] ?? []), 0, 120) as $it) { if (!is_array($it)) continue; $o = ['id' => $str($it['id'] ?? '', 16), 's' => $str($it['s'] ?? '', 12)];
  foreach (['ok', 'v', 'r', 'ms'] as $f) if (isset($it[$f]) && is_numeric($it[$f])) $o[$f] = $num($it[$f]);
  if (isset($it['rev'])) $o['rev'] = $it['rev'] ? 1 : 0; if (isset($it['h'])) $o['h'] = $it['h'] ? 1 : 0;
  foreach (['q' => 160, 'c' => 40, 'ac' => 40] as $f => $n) if (isset($it[$f])) $o[$f] = $str($it[$f], $n);
  $items[] = $o; }
$metrics = [];
foreach (array_slice((array)($in['metrics'] ?? []), 0, 40) as $m) { if (!is_array($m) || !isset($m['k'], $m['m'], $m['v']) || !is_numeric($m['v'])) continue;
  $o = ['k' => $str($m['k'], 24), 'm' => $str($m['m'], 12), 'v' => $num($m['v'])]; if (isset($m['mu'], $m['sd']) && is_numeric($m['mu']) && is_numeric($m['sd'])) { $o['mu'] = $num($m['mu']); $o['sd'] = $num($m['sd']); } $metrics[] = $o; }
$scores = []; foreach (array_slice((array)($in['scores'] ?? []), 0, 20, true) as $sk => $sv) if (is_numeric($sv)) $scores[$str($sk, 16)] = $num($sv);
$id = bin2hex(random_bytes(8));
$rec = ['id' => $id, 'at' => gmdate('c'), 'test' => $t, 'v' => (int)($in['v'] ?? 1), 'age' => $age, 'cls' => $cls, 'form' => $str($in['form'] ?? '', 12),
  'secs' => $num($in['secs'] ?? null), 'valid' => !isset($in['valid']) || (bool)$in['valid'], 'flags' => array_map(function ($x) use ($str) { return $str($x, 60); }, array_slice((array)($in['flags'] ?? []), 0, 5)),
  'scores' => $scores, 'metrics' => $metrics, 'items' => $items, 'lang' => in_array(($in['lang'] ?? ''), ['en', 'hi'], true) ? $in['lang'] : '', 'tz' => $str($in['tz'] ?? '', 40)];
if (!empty($in['bot'])) $rec['bot'] = 1;
$line = json_encode($rec, JSON_UNESCAPED_UNICODE) . "\n";
if (@file_put_contents($file, $line, FILE_APPEND | LOCK_EX) === false) pt_json(['ok' => false, 'error' => 'Could not save'], 500);
@chmod($file, 0600);
pt_recalibrate(false); // at most once an hour, never blocks a second caller
$res = ['ok' => true, 'id' => $id, 'del' => hash_hmac('sha256', $id, pt_secret())];
if (!empty($in['echo'])) $res['stored'] = $rec;
pt_json($res);
