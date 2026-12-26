<?php
// Enquiries: the school package form (personality/schools/) and the site's enquiry form (assets/enquiry.js, "from":"site").
// Saved outside the public web folder and emailed to the teacher. The admin page reads them through quiz-results.php?list=enquiries.
header('Content-Type: application/json'); header('Cache-Control: no-store');
require __DIR__ . '/se-lib.php';
$dir = se_data_dir(); $file = $dir . '/school-enquiries.jsonl';
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false,'error'=>'POST only']); exit; }
$in = json_decode((string)file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($in)) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Bad request']); exit; }
if (!empty($in['website'])) { echo json_encode(['ok'=>true]); exit; } // honeypot: bots fill the hidden field
$clean = function($k, $max) use ($in) { $v = is_scalar($in[$k] ?? null) ? trim((string)$in[$k]) : ''; $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v); return mb_substr($v, 0, $max); };
$r = ['at'=>gmdate('c'), 'school'=>$clean('school',120), 'name'=>$clean('name',80), 'role'=>$clean('role',40), 'email'=>$clean('email',120), 'phone'=>$clean('phone',20), 'city'=>$clean('city',60), 'students'=>$clean('students',10), 'tests'=>$clean('tests',200), 'message'=>$clean('message',1500)];
$site = $clean('from', 10) === 'site';
if ($site) { // the site's own form: a phone number to reply to, what it is about, and a tick for the terms; a school only where there is one
  $r += ['topic'=>$clean('topic',60), 'place'=>$clean('place',40), 'agree'=>($in['agree'] ?? false) === true];
  $bad = function($e) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>$e]); exit; };
  if ($r['name'] === '' || $r['city'] === '' || $r['topic'] === '' || $r['role'] === '') $bad('Please give your name, city, role and what the enquiry is about.');
  if (!preg_match('/^\+\d{1,3} \d{6,13}$/', $r['phone']) || (strpos($r['phone'], '+91 ') === 0 && !preg_match('/^\+91 [6-9]\d{9}$/', $r['phone']))) $bad('Please check the mobile number.');
  if (!$r['agree']) $bad('Please agree to the Terms of Use and Privacy Policy.');
} elseif ($r['school'] === '' || $r['name'] === '' || ($r['phone'] === '' && $r['email'] === '')) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Please give the school name, your name and a phone number or email.']); exit; }
if ($r['email'] !== '' && !filter_var($r['email'], FILTER_VALIDATE_EMAIL)) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Please check the email address.']); exit; }
// rate limit: 5 enquiries per visitor per hour
if (se_rate('school', 5, 3600, true, 'se')) { http_response_code(429); echo json_encode(['ok'=>false,'error'=>'Too many enquiries. Please try again later.']); exit; }
$saved = @file_put_contents($file, json_encode($r, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
if ($saved === false) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'The enquiry could not be saved. Please try again.']); exit; }
// email (daily cap shared with other site mails)
$cap = $dir . '/mail-count.json'; $day = gmdate('Y-m-d');
$c = is_file($cap) ? (json_decode((string)@file_get_contents($cap), true) ?: []) : [];
$n = ($c['d'] ?? '') === $day ? intval($c['n'] ?? 0) : 0;
if ($n < 150) {
  @file_put_contents($cap, json_encode(['d'=>$day, 'n'=>$n + 1]), LOCK_EX);
  $h = function($v){ return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); };
  $ist = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A');
  $rows = ''; foreach (($site ? ['topic'=>'About','place'=>'Institute'] : []) + ['school'=>'School','name'=>'Name','role'=>'Role','phone'=>'Phone','email'=>'Email','city'=>'City','students'=>'Students','tests'=>'Tests wanted','message'=>'Message'] as $kk => $lab) { if ($r[$kk] === '') continue; $rows .= '<tr><td style="background:#f1f5ff"><b>'.$lab.'</b></td><td>'.nl2br($h($r[$kk])).'</td></tr>'; }
  $body = '<div style="font-family:Arial,sans-serif"><h2 style="color:#b45309">'.($site ? 'New enquiry from the website' : 'New school enquiry: Personality Tests package').'</h2><p>'.$h($ist).' (IST)</p><table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">'.$rows.'</table><p style="color:#666;font-size:12px">Sent from saurbheduverse.in/'.($site ? '' : 'personality/schools/').'</p></div>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Saurabh Eduverse <noreply@saurbheduverse.in>\r\n";
  if ($r['email'] !== '') $headers .= 'Reply-To: ' . $r['email'] . "\r\n";
  @mail('ssharma3980@gmail.com', '=?UTF-8?B?'.base64_encode($site ? 'Website enquiry: '.$r['topic'].', '.$r['name'] : 'School enquiry: '.$r['school']).'?=', $body, $headers, '-fnoreply@saurbheduverse.in');
}
echo json_encode(['ok'=>true]);
