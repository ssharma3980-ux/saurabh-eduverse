<?php
// Live competition quiz results store. Data kept outside the public web folder.
header('Content-Type: application/json'); header('Cache-Control: no-store');
// Allow the GitHub Pages copy of the site to send results here too.
$__o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($__o, ['https://ssharma3980-ux.github.io','https://saurbheduverse.in','https://www.saurbheduverse.in'], true)) {
  header('Access-Control-Allow-Origin: ' . $__o); header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type, X-Admin-PIN, X-Confirm'); header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
$dir = dirname(__DIR__, 2) . '/eduverse-data';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
if (!is_writable($dir)) { $dir = __DIR__ . '/data'; if (!is_dir($dir)) { @mkdir($dir, 0700, true); file_put_contents($dir.'/.htaccess', "Require all denied\nDeny from all\n"); } }
$file = $dir . '/quiz-results.jsonl';
$PIN_HASH = 'af7b703f4db6a0aba5c8bfd78f267e9f94fa4b6f2a1c1ab8ec8ca8215769cc8d';
function pin_ok($p){ global $PIN_HASH; return is_string($p) && hash_equals($PIN_HASH, hash('sha256', $p)); }
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $raw = file_get_contents('php://input', false, null, 0, 60000);
  $d = json_decode($raw, true);
  if (!is_array($d)) { http_response_code(400); echo '{"ok":false}'; exit; }
  $clean = function($v,$n){ return mb_substr(trim(strip_tags((string)$v)),0,$n); };
  // One result, or a batch {rows:[...]} sent by the Live Quiz host at the end of a game.
  $list = (isset($d['rows']) && is_array($d['rows'])) ? array_slice($d['rows'], 0, 200) : [$d];
  $out = '';
  foreach ($list as $x) {
    if (!is_array($x)) continue;
    $row = [
      'quiz'=>$clean($x['quiz']??'',80),'name'=>$clean($x['name']??'',40),'cls'=>$clean($x['cls']??'',10),'sec'=>$clean($x['sec']??'',5),
      'score'=>intval($x['score']??0),'total'=>intval($x['total']??0),'wrong'=>intval($x['wrong']??0),'skipped'=>intval($x['skipped']??0),
      'used'=>intval($x['used']??0),'tabs'=>intval($x['tabs']??0),'pts'=>intval($x['pts']??0),'date'=>$clean($x['date']??'',40),'at'=>gmdate('c')
    ];
    if ($row['name']==='' || $row['total']<=0 || $row['total']>500) continue;
    $out .= json_encode($row, JSON_UNESCAPED_UNICODE)."\n";
  }
  if ($out === '') { http_response_code(400); echo '{"ok":false}'; exit; }
  if (file_exists($file) && filesize($file) > 20*1024*1024) { http_response_code(507); echo '{"ok":false}'; exit; }
  file_put_contents($file, $out, FILE_APPEND|LOCK_EX);
  echo '{"ok":true}'; exit;
}
$pin = $_SERVER['HTTP_X_ADMIN_PIN'] ?? '';
if (!pin_ok($pin)) { http_response_code(403); echo '{"ok":false,"error":"pin"}'; exit; }
if (($_GET['action'] ?? '') === 'clear' && ($_SERVER['HTTP_X_CONFIRM'] ?? '') === 'yes') { @unlink($file); echo '{"ok":true}'; exit; }
$rows = [];
if (file_exists($file)) foreach (file($file, FILE_IGNORE_NEW_LINES|FILE_SKIP_EMPTY_LINES) as $l) { $r = json_decode($l, true); if ($r) $rows[] = $r; }
echo json_encode(['ok'=>true,'rows'=>$rows], JSON_UNESCAPED_UNICODE);
