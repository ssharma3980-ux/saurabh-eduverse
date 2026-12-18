<?php
// School package enquiries from personality/schools/. Saved outside the public web folder and emailed to the teacher.
header('Content-Type: application/json'); header('Cache-Control: no-store');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false,'error'=>'POST only']); exit; }
$dir = dirname(__DIR__, 2) . '/eduverse-data';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
if (!is_writable($dir)) { $dir = __DIR__ . '/data'; if (!is_dir($dir)) { @mkdir($dir, 0700, true); file_put_contents($dir.'/.htaccess', "Require all denied\nDeny from all\n"); } }
$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in)) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Bad request']); exit; }
if (!empty($in['website'])) { echo json_encode(['ok'=>true]); exit; } // honeypot: bots fill the hidden field
$clean = function($k, $max) use ($in) { $v = trim((string)($in[$k] ?? '')); $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v); return mb_substr($v, 0, $max); };
$r = ['at'=>gmdate('c'), 'school'=>$clean('school',120), 'name'=>$clean('name',80), 'role'=>$clean('role',40), 'email'=>$clean('email',120), 'phone'=>$clean('phone',20), 'city'=>$clean('city',60), 'students'=>$clean('students',10), 'tests'=>$clean('tests',200), 'message'=>$clean('message',1500)];
if ($r['school'] === '' || $r['name'] === '' || ($r['phone'] === '' && $r['email'] === '')) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Please give the school name, your name and a phone number or email.']); exit; }
if ($r['email'] !== '' && !filter_var($r['email'], FILTER_VALIDATE_EMAIL)) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Please check the email address.']); exit; }
// rate limit: 5 enquiries per visitor per hour
$rf = $dir . '/rate-school.json'; $k = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0') . 'se'), 0, 16); $now = time();
$d = is_file($rf) ? (json_decode((string)@file_get_contents($rf), true) ?: []) : [];
foreach ($d as $kk => $arr) { $d[$kk] = array_values(array_filter($arr, function ($t) use ($now) { return $t > $now - 3600; })); if (!$d[$kk]) unset($d[$kk]); }
if (count($d[$k] ?? []) >= 5) { http_response_code(429); echo json_encode(['ok'=>false,'error'=>'Too many enquiries. Please try again later.']); exit; }
$d[$k][] = $now; if (count($d) > 5000) $d = []; @file_put_contents($rf, json_encode($d), LOCK_EX);
@file_put_contents($dir . '/school-enquiries.jsonl', json_encode($r, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
// email (daily cap shared with other site mails)
$cap = $dir . '/mail-count.json'; $day = gmdate('Y-m-d');
$c = is_file($cap) ? (json_decode((string)@file_get_contents($cap), true) ?: []) : [];
$n = ($c['d'] ?? '') === $day ? intval($c['n'] ?? 0) : 0;
if ($n < 150) {
  @file_put_contents($cap, json_encode(['d'=>$day, 'n'=>$n + 1]), LOCK_EX);
  $h = function($v){ return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
  $ist = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A');
  $rows = ''; foreach (['school'=>'School','name'=>'Name','role'=>'Role','phone'=>'Phone','email'=>'Email','city'=>'City','students'=>'Students','tests'=>'Tests wanted','message'=>'Message'] as $kk => $lab) { $rows .= '<tr><td style="background:#f1f5ff"><b>'.$lab.'</b></td><td>'.nl2br($h($r[$kk])).'</td></tr>'; }
  $body = '<div style="font-family:Arial,sans-serif"><h2 style="color:#b45309">New school enquiry: Personality Tests package</h2><p>'.$h($ist).' (IST)</p><table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">'.$rows.'</table><p style="color:#666;font-size:12px">Sent from saurbheduverse.in/personality/schools/</p></div>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Saurabh Eduverse <noreply@saurbheduverse.in>\r\n";
  if ($r['email'] !== '') $headers .= 'Reply-To: ' . $r['email'] . "\r\n";
  @mail('ssharma3980@gmail.com', '=?UTF-8?B?'.base64_encode('School enquiry: '.$r['school']).'?=', $body, $headers, '-fnoreply@saurbheduverse.in');
}
echo json_encode(['ok'=>true]);
