<?php
// IndianOil Science Quiz 4.0 - random set per student, answers kept on the server, graded on submit.
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store');
$__o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($__o, ['https://ssharma3980-ux.github.io','https://saurbheduverse.in','https://www.saurbheduverse.in'], true)) {
  header('Access-Control-Allow-Origin: ' . $__o); header('Vary: Origin');
  header('Access-Control-Allow-Methods: POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type'); header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
function jerr($c, $m) { http_response_code($c); echo json_encode(['ok' => false, 'error' => $m]); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') jerr(405, 'post');
$dir = dirname(__DIR__, 2) . '/eduverse-data';
if (!is_dir($dir)) jerr(500, 'setup');
$bankF = $dir . '/io-bank.json';
if (!is_file($bankF)) jerr(500, 'bank');
$adir = $dir . '/io-attempts';
if (!is_dir($adir)) @mkdir($adir, 0700, true);
$QUIZ = 'IndianOil Science Quiz 4.0'; $TIME = 25 * 60; $N_MCQ = 20; $N_SH = 10;

$raw = file_get_contents('php://input', false, null, 0, 60000);
$d = json_decode($raw, true);
if (!is_array($d)) jerr(400, 'bad');
$act = $d['action'] ?? '';
$bank = json_decode((string)file_get_contents($bankF), true);
if (!is_array($bank) || empty($bank['mcq']) || empty($bank['short'])) jerr(500, 'bank');
$byId = [];
foreach ($bank['mcq'] as $q) { $q['type'] = 'mcq'; $byId[$q['id']] = $q; }
foreach ($bank['short'] as $q) { $q['type'] = 'short'; $byId[$q['id']] = $q; }

$tf = $dir . '/io-tests.json';
$TESTS = is_file($tf) ? (json_decode((string)file_get_contents($tf), true) ?: []) : [];
foreach ($TESTS as $td) foreach ($td['items'] as $q) $byId[$q['id']] = $q;

function clean($v, $n) { return mb_substr(trim(strip_tags((string)$v)), 0, $n); }
function nm($s) {
  $s = mb_strtolower((string)$s, 'UTF-8'); $s = preg_replace('/[^a-z0-9 ]+/', ' ', $s);
  $s = trim(preg_replace('/\s+/', ' ', $s)); return preg_replace('/^(the|a|an) /', '', $s);
}
function ok_short($v, $acc, $no = []) {
  $n = nm($v); if ($n === '') return false;
  $n2 = str_replace(' ', '', $n);
  foreach ($no as $x) { $xk = str_replace(' ', '', nm($x)); if ($xk !== '' && strpos($n2, $xk) !== false) return false; }   // known look-alike wrong answers
  foreach ($acc as $k) {
    $k = nm($k); if ($k === '') continue; $k2 = str_replace(' ', '', $k);
    if ($n === $k || $n2 === $k2) return true;                                   // case, spacing and punctuation ignored
    if (strlen($k2) >= 6 && strpos($n2, $k2) !== false) return true;            // extra words around the answer
    if ((strlen($k) >= 3 || ctype_digit($k2)) && strpos(' ' . $n . ' ', ' ' . $k . ' ') !== false) return true;   // whole answer word(s) inside a sentence
    if (ctype_digit($k2)) continue;                                              // numbers must match exactly
    if (preg_replace('/\D/', '', $n2) !== preg_replace('/\D/', '', $k2)) continue;   // digits in the answer (e.g. Chandrayaan 3) must match
    $L = strlen($k2); $tol = $L >= 11 ? 3 : ($L >= 7 ? 2 : ($L >= 4 ? 1 : 0));  // spelling mistakes: longer answers get more room
    if ($tol >= 2 && $n2 !== '' && $n2[0] !== $k2[0]) $tol = 1;                // bigger slips only when the first letter is right
    if ($tol && abs(strlen($n2) - $L) <= $tol && levenshtein($n2, $k2) <= $tol) return true;
    if ($L >= 4 && strlen($n2) === $L) { for ($i = 0; $i < $L - 1; $i++) { $s = $n2; $s[$i] = $n2[$i + 1]; $s[$i + 1] = $n2[$i]; if ($s === $k2) return true; } }  // two letters swapped
  }
  return false;
}
function rate($name, $max, $win) {
  global $dir; $f = $dir . '/rate-' . $name . '.json'; $k = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0') . 'io'), 0, 16); $now = time();
  $d = is_file($f) ? (json_decode((string)@file_get_contents($f), true) ?: []) : [];
  foreach ($d as $kk => $arr) { $d[$kk] = array_values(array_filter($arr, function ($t) use ($now, $win) { return $t > $now - $win; })); if (!$d[$kk]) unset($d[$kk]); }
  $over = count($d[$k] ?? []) >= $max; if (!$over) $d[$k][] = $now;
  if (count($d) > 5000) $d = [];
  @file_put_contents($f, json_encode($d), LOCK_EX); return $over;
}
function notify_email($row) {
  global $dir; $to = 'ssharma3980@gmail.com';
  $cap = $dir . '/mail-count.json'; $day = gmdate('Y-m-d');
  $c = is_file($cap) ? (json_decode((string)@file_get_contents($cap), true) ?: []) : [];
  $n = ($c['d'] ?? '') === $day ? intval($c['n'] ?? 0) : 0;
  if ($n >= 150) return;
  @file_put_contents($cap, json_encode(['d' => $day, 'n' => $n + 1]), LOCK_EX);
  $h = function ($v) { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
  $ist = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A');
  $subj = $row['quiz'] . ' - ' . $row['name'] . ' scored ' . $row['score'] . '/' . $row['total'];
  $body = '<div style="font-family:Arial,sans-serif"><h2 style="color:#1e3a8a">' . $h($row['quiz']) . '</h2><p>' . $h($ist) . ' (IST)</p>'
    . '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px"><tr style="background:#e0ecff"><th>Name</th><th>Class</th><th>Score</th><th>Wrong</th><th>Skipped</th><th>Time</th><th>Tab switch</th></tr>'
    . '<tr><td>' . $h($row['name']) . '</td><td>' . $h($row['cls']) . '</td><td><b>' . intval($row['score']) . '/' . intval($row['total']) . '</b></td><td>' . intval($row['wrong']) . '</td><td>' . intval($row['skipped']) . '</td><td>' . intval($row['used']) . 's</td><td>' . intval($row['tabs']) . '</td></tr></table>'
    . '<p style="color:#666;font-size:12px">Saurabh Eduverse - saurbheduverse.in (Admin &gt; Live Competition Quiz Results for all results and CSV)</p></div>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Saurabh Eduverse <noreply@saurbheduverse.in>\r\n";
  @mail($to, '=?UTF-8?B?' . base64_encode($subj) . '?=', $body, $headers, '-fnoreply@saurbheduverse.in');
}

if ($act === 'start') {
  if (rate('iostart', 400, 3600)) jerr(429, 'busy');
  $name = clean($d['name'] ?? '', 40); $cls = clean($d['cls'] ?? '', 10);
  if ($name === '') jerr(400, 'name');
  if (mt_rand(1, 20) === 1) { foreach (glob($adir . '/*.json') ?: [] as $f) { if (filemtime($f) < time() - 2 * 86400) @unlink($f); } }
  $test = intval($d['test'] ?? 0);
  if ($test > 0) {
    $def = $TESTS[(string)$test] ?? null; if (!$def) jerr(400, 'test');
    if (!empty($def['pool'])) {
      $pick = function ($by, $n) { $keys = array_keys($by); shuffle($keys); foreach ($keys as $k) shuffle($by[$k]); $out = []; while (count($out) < $n) { $any = false; foreach ($keys as $k) { if (count($out) >= $n) break; if ($by[$k]) { $out[] = array_pop($by[$k]); $any = true; } } if (!$any) break; } return $out; };
      $mc = []; $sh = []; foreach ($def['items'] as $q) { if ($q['type'] === 'mcq') $mc[$q['t']][] = $q; else $sh[$q['t']][] = $q; }
      $def['items'] = array_merge($pick($mc, intval($def['n_mcq'])), $pick($sh, intval($def['n_short'])));
    }
    $groups = []; foreach ($def['items'] as $q) $groups[$q['r']][] = $q;
    $items = []; $out = []; $marks = 0;
    foreach ($groups as $r => $g) { shuffle($g); foreach ($g as $q) {
      $m = intval($q['m'] ?? 1); $marks += $m;
      $base = ['r' => $q['r'], 't' => $q['t'], 'type' => $q['type'], 'q' => $q['q'], 'm' => $m, 'pic' => $q['pic'] ?? '', 'av' => !empty($q['av'])];
      if ($q['type'] === 'mcq') { $perm = [0, 1, 2, 3]; shuffle($perm); $opts = []; foreach ($perm as $p) $opts[] = $q['o'][$p]; $items[] = ['id' => $q['id'], 'type' => 'mcq', 'perm' => $perm]; $out[] = $base + ['o' => $opts]; }
      elseif ($q['type'] === 'short') { $items[] = ['id' => $q['id'], 'type' => 'short']; $out[] = $base; }
      else { $perm = range(0, count($q['R']) - 1); shuffle($perm); $right = []; foreach ($perm as $p) $right[] = $q['R'][$p]; $items[] = ['id' => $q['id'], 'type' => 'match', 'perm' => $perm]; $out[] = $base + ['L' => $q['L'], 'R' => $right]; }
    } }
    $tok = bin2hex(random_bytes(12));
    $at = ['name' => $name, 'cls' => $cls, 't0' => time(), 'time' => intval($def['time'] ?? 1800), 'quiz' => $def['name'], 'items' => $items, 'practice' => (($d['mode'] ?? '') === 'practice'), 'done' => false];
    if (@file_put_contents($adir . '/' . $tok . '.json', json_encode($at, JSON_UNESCAPED_UNICODE), LOCK_EX) === false) jerr(500, 'save');
    echo json_encode(['ok' => true, 'token' => $tok, 'time' => $at['time'], 'total' => count($out), 'marks' => $marks, 'title' => $def['name'], 'questions' => $out], JSON_UNESCAPED_UNICODE); exit;
  }
  $usedK = [];
  // MCQs: two from every topic first (random topics order), then fill the rest at random.
  $byTopic = [];
  foreach ($bank['mcq'] as $q) $byTopic[$q['t']][] = $q;
  $topics = array_keys($byTopic); shuffle($topics);
  foreach ($byTopic as $t => $_) shuffle($byTopic[$t]);
  $mcq = []; $left = [];
  foreach ($topics as $t) {
    $got = 0;
    foreach ($byTopic[$t] as $q) {
      if ($got < 2 && !isset($usedK[$q['k']])) { $mcq[] = $q; $usedK[$q['k']] = 1; $got++; } else { $left[] = $q; }
    }
  }
  shuffle($left);
  foreach ($left as $q) { if (count($mcq) >= $N_MCQ) break; if (isset($usedK[$q['k']])) continue; $mcq[] = $q; $usedK[$q['k']] = 1; }
  shuffle($mcq);
  $sh = $bank['short']; shuffle($sh); $short = [];
  foreach ($sh as $q) { if (count($short) >= $N_SH) break; if (isset($usedK[$q['k']])) continue; $short[] = $q; $usedK[$q['k']] = 1; }
  $items = []; $out = [];
  foreach ($mcq as $q) {
    $perm = [0, 1, 2, 3]; shuffle($perm); $opts = [];
    foreach ($perm as $p) $opts[] = $q['o'][$p];
    $items[] = ['id' => $q['id'], 'type' => 'mcq', 'perm' => $perm];
    $out[] = ['r' => 'Part A · Multiple choice', 't' => $q['t'], 'type' => 'mcq', 'q' => $q['q'], 'o' => $opts, 'm' => 1, 'pic' => '', 'av' => false];
  }
  foreach ($short as $q) { $items[] = ['id' => $q['id'], 'type' => 'short']; $out[] = ['r' => 'Part B · Short answer', 't' => $q['t'], 'type' => 'short', 'q' => $q['q'], 'm' => 1, 'pic' => '', 'av' => false]; }
  $tok = bin2hex(random_bytes(12));
  $at = ['name' => $name, 'cls' => $cls, 't0' => time(), 'time' => $TIME, 'quiz' => $QUIZ, 'items' => $items, 'practice' => (($d['mode'] ?? '') === 'practice'), 'done' => false];
  if (@file_put_contents($adir . '/' . $tok . '.json', json_encode($at, JSON_UNESCAPED_UNICODE), LOCK_EX) === false) jerr(500, 'save');
  echo json_encode(['ok' => true, 'token' => $tok, 'time' => $TIME, 'total' => count($out), 'marks' => count($out), 'title' => $QUIZ, 'questions' => $out], JSON_UNESCAPED_UNICODE); exit;
}

if ($act === 'check') {
  $tok = (string)($d['token'] ?? '');
  if (!preg_match('/^[a-f0-9]{24}$/', $tok)) jerr(400, 'token');
  $f = $adir . '/' . $tok . '.json'; if (!is_file($f)) jerr(404, 'expired');
  $at = json_decode((string)file_get_contents($f), true);
  if (!is_array($at) || empty($at['practice'])) jerr(403, 'mode');
  $i = intval($d['i'] ?? -1); $it = $at['items'][$i] ?? null; if (!$it) jerr(400, 'i');
  $q = $byId[$it['id']] ?? null; if (!$q) jerr(400, 'q'); $y = $d['v'] ?? null;
  if ($it['type'] === 'mcq') {
    $perm = $it['perm']; $corr = array_search($q['a'], $perm); $yi = (is_int($y) || (is_string($y) && ctype_digit($y))) ? intval($y) : -1;
    echo json_encode(['ok' => true, 'type' => 'mcq', 'right' => $yi === $corr, 'correct' => $corr, 'x' => $q['x']], JSON_UNESCAPED_UNICODE); exit;
  }
  if ($it['type'] === 'short') {
    $v = trim(mb_substr((string)(is_scalar($y) ? $y : ''), 0, 60));
    echo json_encode(['ok' => true, 'type' => 'short', 'right' => ($v !== '' && ok_short($v, $q['acc'], $q['no'] ?? [])), 'correct' => $q['ans'], 'x' => $q['x']], JSON_UNESCAPED_UNICODE); exit;
  }
  $perm = $it['perm']; $R = $q['R']; $yy = is_array($y) ? $y : []; $rows = []; $sc = 0;
  foreach ($q['L'] as $j => $l) {
    $yj = $yy[$j] ?? null; $got = (is_numeric($yj) && intval($yj) >= 0 && intval($yj) < count($R)); $ok = $got && $perm[intval($yj)] === $j; if ($ok) $sc++;
    $ci = array_search($j, $perm); $rows[] = ['l' => $l, 'ok' => $ok, 'correct' => $R[$j], 'ci' => $ci];
  }
  echo json_encode(['ok' => true, 'type' => 'match', 'right' => $sc === count($q['L']), 'sc' => $sc, 'm' => count($q['L']), 'rows' => $rows, 'x' => $q['x']], JSON_UNESCAPED_UNICODE); exit;
}
if ($act === 'submit') {
  $tok = (string)($d['token'] ?? '');
  if (!preg_match('/^[a-f0-9]{24}$/', $tok)) jerr(400, 'token');
  $f = $adir . '/' . $tok . '.json';
  if (!is_file($f)) jerr(404, 'expired');
  $fh = fopen($f, 'c+'); if (!$fh) jerr(500, 'open');
  flock($fh, LOCK_EX);
  $at = json_decode((string)stream_get_contents($fh), true);
  if (!is_array($at)) { flock($fh, LOCK_UN); fclose($fh); jerr(500, 'attempt'); }
  if (!empty($at['done'])) { flock($fh, LOCK_UN); fclose($fh); echo $at['resp']; exit; }
  $ans = (isset($d['a']) && is_array($d['a'])) ? $d['a'] : [];
  $score = 0; $answered = 0; $total = 0; $review = [];
  foreach ($at['items'] as $i => $it) {
    $q = $byId[$it['id']] ?? null; if (!$q) continue; $y = $ans[$i] ?? null; $m = intval($q['m'] ?? 1);
    $rr = $q['r'] ?? ($it['type'] === 'mcq' ? 'Part A · Multiple choice' : 'Part B · Short answer');
    if ($it['type'] === 'mcq') {
      $perm = $it['perm']; $corr = array_search($q['a'], $perm);
      $yi = (is_int($y) || (is_string($y) && ctype_digit($y))) ? intval($y) : -1;
      $got = ($yi >= 0 && $yi < 4); $ok = $got && $yi === $corr; $opts = [];
      foreach ($perm as $p) $opts[] = $q['o'][$p];
      $review[] = ['r' => $rr, 't' => $q['t'], 'type' => 'mcq', 'q' => $q['q'], 'o' => $opts, 'yours' => $got ? $yi : null, 'correct' => $corr, 'ok' => $ok, 'm' => 1, 'sc' => $ok ? 1 : 0, 'x' => $q['x']];
      $total += 1; if ($got) $answered++; if ($ok) $score++;
    } elseif ($it['type'] === 'short') {
      $v = trim(mb_substr((string)(is_scalar($y) ? $y : ''), 0, 60)); $got = ($v !== ''); $ok = $got && ok_short($v, $q['acc'], $q['no'] ?? []);
      $review[] = ['r' => $rr, 't' => $q['t'], 'type' => 'short', 'q' => $q['q'], 'yours' => $got ? $v : null, 'correct' => $q['ans'], 'ok' => $ok, 'm' => 1, 'sc' => $ok ? 1 : 0, 'x' => $q['x']];
      $total += 1; if ($got) $answered++; if ($ok) $score++;
    } else {
      $perm = $it['perm']; $R = $q['R']; $yy = is_array($y) ? $y : []; $rows = []; $sc = 0; $att = 0;
      foreach ($q['L'] as $j => $l) {
        $yj = $yy[$j] ?? null; $got = (is_numeric($yj) && intval($yj) >= 0 && intval($yj) < count($R)); $ok = false;
        if ($got) { $att++; if ($perm[intval($yj)] === $j) { $ok = true; $sc++; } }
        $rows[] = ['l' => $l, 'yours' => $got ? $R[$perm[intval($yj)]] : null, 'correct' => $R[$j], 'ok' => $ok];
      }
      $review[] = ['r' => $rr, 't' => $q['t'], 'type' => 'match', 'q' => $q['q'], 'rows' => $rows, 'm' => $m, 'sc' => $sc, 'ok' => $sc === $m, 'yours' => $att ? 1 : null, 'x' => $q['x']];
      $total += $m; $answered += $att; $score += $sc;
    }
  }
  $used = max(0, min(intval($at['time'] ?? $TIME), time() - intval($at['t0'])));
  $tabs = max(0, min(99, intval($d['tabs'] ?? 0)));
  $resp = json_encode(['ok' => true, 'title' => $at['quiz'] ?? $QUIZ, 'score' => $score, 'total' => $total, 'wrong' => $answered - $score, 'skipped' => $total - $answered, 'used' => $used, 'review' => $review], JSON_UNESCAPED_UNICODE);
  $row = ['quiz' => $at['quiz'] ?? $QUIZ, 'name' => $at['name'], 'cls' => $at['cls'], 'sec' => '', 'score' => $score, 'total' => $total, 'wrong' => $answered - $score, 'skipped' => $total - $answered, 'used' => $used, 'tabs' => $tabs, 'pts' => 0, 'date' => gmdate('Y-m-d'), 'at' => gmdate('c')];
  $rf = $dir . '/quiz-results.jsonl';
  if (empty($at['practice']) && !(file_exists($rf) && filesize($rf) > 20 * 1024 * 1024)) @file_put_contents($rf, json_encode($row, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
  if (empty($at['practice'])) notify_email($row);
  $at['done'] = true; $at['resp'] = $resp;
  ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($at, JSON_UNESCAPED_UNICODE)); fflush($fh);
  flock($fh, LOCK_UN); fclose($fh);
  echo $resp; exit;
}
jerr(400, 'action');
