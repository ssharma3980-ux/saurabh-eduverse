<?php
// Live competition quiz results store. Data kept outside the public web folder.
require __DIR__ . '/se-lib.php';
header('Content-Type: application/json'); header('Cache-Control: no-store');
se_cors(); // the GitHub Pages copy of the site sends results here too
$dir = se_data_dir();
$file = $dir . '/quiz-results.jsonl';
// The admin PIN is checked by se-lib.php against <data folder>/admin.pin. Without that file nobody can read results.
// Email each finished quiz to the teacher (one email per submission; a Live Quiz game = one email with all players).
function notify_email($rows) {
  global $dir; if (!$rows) return;
  $to = 'ssharma3980@gmail.com';
  $cap = $dir . '/mail-count.json'; $day = gmdate('Y-m-d');
  $c = is_file($cap) ? (json_decode((string)@file_get_contents($cap), true) ?: []) : [];
  $n = ($c['d'] ?? '') === $day ? intval($c['n'] ?? 0) : 0;
  if ($n >= 150) return;                       // daily safety cap against spam
  @file_put_contents($cap, json_encode(['d'=>$day, 'n'=>$n + 1]), LOCK_EX);
  $h = function($v){ return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
  $quiz = $rows[0]['quiz'] ?: 'Quiz';
  usort($rows, function($a, $b){ return ($b['score'] <=> $a['score']) ?: (($b['pts'] ?? 0) <=> ($a['pts'] ?? 0)); });
  $ist = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A');
  $subj = count($rows) > 1 ? "$quiz - ".count($rows)." results" : "$quiz - ".$rows[0]['name']." scored ".$rows[0]['score']."/".$rows[0]['total'];
  $tr = '';
  foreach ($rows as $i => $r) {
    $tr .= '<tr><td>'.($i+1).'</td><td>'.$h($r['name']).'</td><td>'.$h($r['cls']).' '.$h($r['sec']).'</td><td><b>'.intval($r['score']).'/'.intval($r['total']).'</b></td><td>'.intval($r['wrong']).'</td><td>'.intval($r['skipped']).'</td><td>'.($r['pts'] ? intval($r['pts']) : '').'</td><td>'.($r['used'] ? intval($r['used']).'s' : '').'</td><td>'.intval($r['tabs']).'</td></tr>';
  }
  $body = '<div style="font-family:Arial,sans-serif"><h2 style="color:#1e3a8a">'.$h($quiz).'</h2><p>'.$h($ist).' (IST)</p>'
    .'<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px"><tr style="background:#e0ecff"><th>#</th><th>Name</th><th>Class</th><th>Score</th><th>Wrong</th><th>Skipped</th><th>Points</th><th>Time</th><th>Tab switch</th></tr>'.$tr.'</table>'
    .'<p style="color:#666;font-size:12px">Saurabh Eduverse - saurbheduverse.in (Admin &gt; Live Competition Quiz Results for all results and CSV)</p></div>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Saurabh Eduverse <noreply@saurbheduverse.in>\r\n";
  @mail($to, '=?UTF-8?B?'.base64_encode($subj).'?=', $body, $headers, '-fnoreply@saurbheduverse.in');
}
// Admin alert: every admin PIN try emails the teacher the IP, approximate location, time and device.
// Recipient is read from <data folder>/admin-alert-to.txt (kept out of the public repo). No file = no alert.
function alert_to() {
  global $dir; $f = $dir . '/admin-alert-to.txt';
  $e = is_file($f) ? trim((string)@file_get_contents($f)) : '';
  return filter_var($e, FILTER_VALIDATE_EMAIL) ? $e : '';
}
// Location from a free IP lookup (ipapi.co, 3 s timeout). If it fails or the IP is private, the email says so.
function admin_location($ip) {
  $none = 'Location not available';
  if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return $none;
  $ctx = stream_context_create(['http' => ['timeout' => 3, 'header' => "User-Agent: SaurabhEduverse/1.0\r\n"]]);
  $j = @file_get_contents('https://ipapi.co/' . rawurlencode($ip) . '/json/', false, $ctx);
  $d = $j ? json_decode($j, true) : null;
  if (!is_array($d) || !empty($d['error'])) return $none;
  $parts = array_values(array_filter([$d['city'] ?? '', $d['region'] ?? '', $d['country_name'] ?? ''], function ($v) { return (string)$v !== ''; }));
  $loc = $parts ? implode(', ', $parts) : $none;
  if (isset($d['latitude'], $d['longitude'])) $loc .= ' (' . floatval($d['latitude']) . ', ' . floatval($d['longitude']) . ')';
  if (!empty($d['org'])) $loc .= ' - ' . mb_substr((string)$d['org'], 0, 80);
  return $loc;
}
function notify_admin($ok) {
  global $dir;
  $to = alert_to(); if ($to === '') return;
  $cap = $dir . '/admin-alert-count.json'; $day = gmdate('Y-m-d');
  $c = is_file($cap) ? (json_decode((string)@file_get_contents($cap), true) ?: []) : [];
  $n = ($c['d'] ?? '') === $day ? intval($c['n'] ?? 0) : 0;
  if ($n >= 100) return;                       // own daily cap, so wrong-PIN floods cannot use up the quiz emails
  @file_put_contents($cap, json_encode(['d'=>$day, 'n'=>$n + 1]), LOCK_EX);
  $h = function($v){ return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
  $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
  $ua = mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? 'unknown'), 0, 200);
  $loc = admin_location($ip);
  $ist = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i:s A');
  $status = $ok ? 'Admin panel opened (correct PIN)' : 'WRONG admin PIN entered';
  $subj = ($ok ? 'Admin opened' : 'Wrong admin PIN') . ' - ' . $ip . ' - ' . $ist;
  $body = '<div style="font-family:Arial,sans-serif"><h2 style="color:#1e3a8a">Saurabh Eduverse admin alert</h2>'
    .'<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">'
    .'<tr><td><b>Status</b></td><td>'.$h($status).'</td></tr>'
    .'<tr><td><b>Time</b></td><td>'.$h($ist).' (IST)</td></tr>'
    .'<tr><td><b>IP address</b></td><td>'.$h($ip).'</td></tr>'
    .'<tr><td><b>Location</b></td><td>'.$h($loc).'</td></tr>'
    .'<tr><td><b>Device / browser</b></td><td>'.$h($ua).'</td></tr>'
    .'</table><p style="color:#666;font-size:12px">Location is approximate, worked out from the IP address. If this was not you, change the admin PIN.</p></div>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Saurabh Eduverse <noreply@saurbheduverse.in>\r\n";
  @mail($to, '=?UTF-8?B?'.base64_encode($subj).'?=', $body, $headers, '-fnoreply@saurbheduverse.in');
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  if (se_rate('post', 300, 3600, true, 'qr')) { http_response_code(429); echo '{"ok":false}'; exit; }
  $raw = file_get_contents('php://input', false, null, 0, 60000);
  $d = json_decode($raw, true);
  if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
  $clean = function($v,$n){ return is_scalar($v) ? mb_substr(trim(strip_tags((string)$v)),0,$n) : ''; };
  $int = function($v,$max){ return is_numeric($v) ? (int)max(0, min($max, $v)) : 0; };
  // These quizzes are marked in the browser, so a score is only as honest as the device that sent it. Keep it in range.
  // One result, or a batch {rows:[...]} sent by the Live Quiz host at the end of a game.
  $list = (isset($d['rows']) && is_array($d['rows'])) ? array_slice($d['rows'], 0, 200) : [$d];
  $out = ''; $saved = [];
  foreach ($list as $x) {
    if (!is_array($x)) continue;
    $total = $int($x['total']??0, 501); $score = $int($x['score']??0, $total); $wrong = $int($x['wrong']??0, $total - $score);
    $row = [
      'quiz'=>$clean($x['quiz']??'',80),'name'=>$clean($x['name']??'',40),'cls'=>$clean($x['cls']??'',10),'sec'=>$clean($x['sec']??'',5),
      'score'=>$score,'total'=>$total,'wrong'=>$wrong,'skipped'=>$int($x['skipped']??0, $total - $score - $wrong),
      'used'=>$int($x['used']??0, 86400),'tabs'=>$int($x['tabs']??0, 999),'pts'=>$int($x['pts']??0, 1000000),'date'=>$clean($x['date']??'',40),'at'=>gmdate('c')
    ];
    if ($row['name']==='' || $row['total']<=0 || $row['total']>500) continue;
    $out .= json_encode($row, JSON_UNESCAPED_UNICODE)."\n"; $saved[] = $row;
  }
  if ($out === '') { http_response_code(400); echo '{"ok":false}'; exit; }
  if (file_exists($file) && filesize($file) > 20*1024*1024) { http_response_code(507); echo '{"ok":false}'; exit; }
  file_put_contents($file, $out, FILE_APPEND|LOCK_EX);
  notify_email($saved);
  echo '{"ok":true}'; exit;
}
$pin = $_SERVER['HTTP_X_ADMIN_PIN'] ?? '';
if (se_pin_hash() === '') { http_response_code(503); echo '{"ok":false,"error":"not_set"}'; exit; }
if (se_rate('pin', 8, 900, false, 'qr')) { http_response_code(429); echo '{"ok":false,"error":"locked"}'; exit; }
if (!se_pin_ok($pin)) { se_rate('pin', 8, 900, true, 'qr'); notify_admin(false); http_response_code(403); echo '{"ok":false,"error":"pin"}'; exit; }
notify_admin(true);
if (($_GET['action'] ?? '') === 'clear' && ($_SERVER['HTTP_X_CONFIRM'] ?? '') === 'yes') {
  // Cleared results are kept as a dated archive in the private folder, so a slip can be undone.
  $ok = !is_file($file) || @rename($file, $dir . '/quiz-results-cleared-' . gmdate('Ymd-His') . '-' . bin2hex(random_bytes(2)) . '.jsonl');
  if (!$ok) http_response_code(500); echo json_encode(['ok' => $ok]); exit;
}
if (($_GET['list'] ?? '') === 'enquiries') $file = $dir . '/school-enquiries.jsonl'; // written by school-enquiry.php; same PIN, limit and alerts
$rows = [];
if (file_exists($file)) foreach (file($file, FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES) as $l) { $r = json_decode($l, true); if ($r) $rows[] = $r; }
echo json_encode(['ok'=>true,'rows'=>$rows], JSON_UNESCAPED_UNICODE);
