<?php
// Admin PIN: check it, or set a new one. The PIN lives only as a hash in the private data folder.
//   {action:"check"}            header X-Admin-PIN
//   {action:"set", pin:"…"}     with the current PIN in X-Admin-PIN, or code:"…" matching <data>/admin-setup.txt (one use)
require __DIR__ . '/se-lib.php';
header('Content-Type: application/json'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex');
se_cors();
function done($code, $a) { http_response_code($code); echo json_encode($a); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, ['ok' => false, 'error' => 'POST only']);
$in = json_decode((string)file_get_contents('php://input', false, null, 0, 4000), true); if (!is_array($in)) $in = [];
if (se_rate('pin', 8, 900, false, 'qr')) done(429, ['ok' => false, 'error' => 'locked']);
$pin = (string)($_SERVER['HTTP_X_ADMIN_PIN'] ?? '');

if (($in['action'] ?? '') === 'set') {
  $f = se_data_dir() . '/admin-setup.txt'; $code = is_file($f) ? trim((string)@file_get_contents($f)) : '';
  $given = is_string($in['code'] ?? null) ? $in['code'] : '';
  $byCode = strlen($code) >= 12 && hash_equals($code, $given);
  if (!$byCode && !se_pin_ok($pin)) { se_rate('pin', 8, 900, true, 'qr'); done(403, ['ok' => false, 'error' => 'not_allowed']); }
  $new = is_string($in['pin'] ?? null) ? $in['pin'] : '';
  if (strlen($new) < 8 || strlen($new) > 72) done(422, ['ok' => false, 'error' => 'Use 8 to 72 characters.']);
  $p = se_data_dir() . '/admin.pin';
  if (@file_put_contents($p . '.new', password_hash($new, PASSWORD_DEFAULT), LOCK_EX) === false) done(500, ['ok' => false, 'error' => 'storage']);
  @chmod($p . '.new', 0600);
  if (!@rename($p . '.new', $p)) done(500, ['ok' => false, 'error' => 'storage']);
  if ($code !== '') @unlink($f);
  done(200, ['ok' => true]);
}
if (se_pin_hash() === '') done(503, ['ok' => false, 'error' => 'not_set']);
if (!se_pin_ok($pin)) { se_rate('pin', 8, 900, true, 'qr'); done(403, ['ok' => false, 'error' => 'pin']); }
done(200, ['ok' => true]);
