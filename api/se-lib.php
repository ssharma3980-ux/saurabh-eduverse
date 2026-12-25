<?php
// Shared server helpers: private data folder, visitor limits and the admin PIN. Not a page: direct requests get 403.
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) { http_response_code(403); exit; }

// PIN hashes that were once in the public repository. They are never accepted again.
const SE_LEAKED_PINS = ['af7b703f4db6a0aba5c8bfd78f267e9f94fa4b6f2a1c1ab8ec8ca8215769cc8d'];

/** Private folder next to (not inside) the public web folder. EDUVERSE_DATA_DIR overrides it for tests and staging. */
function se_data_dir() {
  static $d = null; if ($d !== null) return $d;
  $d = getenv('EDUVERSE_DATA_DIR') ?: dirname(__DIR__, 2) . '/eduverse-data';
  if (!is_dir($d)) @mkdir($d, 0700, true);
  if (!is_writable($d)) {
    $d = __DIR__ . '/data';
    if (!is_dir($d)) @mkdir($d, 0700, true);
    if (!is_file($d . '/.htaccess')) @file_put_contents($d . '/.htaccess', "Require all denied\nDeny from all\n");
  }
  return $d;
}

/** Sites that may call the APIs from a browser: this site and its GitHub Pages copy. */
function se_cors() {
  $o = $_SERVER['HTTP_ORIGIN'] ?? '';
  if (in_array($o, ['https://ssharma3980-ux.github.io', 'https://saurbheduverse.in', 'https://www.saurbheduverse.in'], true)) {
    header('Access-Control-Allow-Origin: ' . $o); header('Vary: Origin');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type, X-Admin-PIN, X-Confirm'); header('Access-Control-Max-Age: 86400');
  }
  if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
}

/**
 * Visitor limit (visitor = hashed IP). True when the visitor is already at $max tries within $win seconds.
 * The file stays locked from read to write, so simultaneous requests are all counted. When the list grows
 * too long the longest-idle visitors are dropped; active limits are kept.
 */
function se_rate($name, $max, $win, $hit = true, $salt = '') {
  $fh = @fopen(se_data_dir() . '/rate-' . $name . '.json', 'c+'); if (!$fh) return false;
  flock($fh, LOCK_EX); $now = time(); $k = substr(hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0') . $salt), 0, 16);
  $d = json_decode((string)stream_get_contents($fh), true); if (!is_array($d)) $d = [];
  foreach ($d as $kk => $arr) { $arr = array_values(array_filter((array)$arr, function ($t) use ($now, $win) { return $t > $now - $win; })); if ($arr) $d[$kk] = $arr; else unset($d[$kk]); }
  $over = count($d[$k] ?? []) >= $max; if ($hit && !$over) $d[$k][] = $now;
  if (count($d) > 5000) {
    uasort($d, function ($a, $b) { return (count($b) <=> count($a)) ?: (end($b) <=> end($a)); });
    $mine = $d[$k] ?? null; $d = array_slice($d, 0, 4000, true); if ($mine) $d[$k] = $mine;
  }
  ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($d)); fflush($fh); flock($fh, LOCK_UN); fclose($fh);
  return $over;
}

/** The stored PIN hash, or '' when no safe PIN is set. Accepts password_hash() output or an older sha256. */
function se_pin_hash() {
  $f = se_data_dir() . '/admin.pin'; $h = is_file($f) ? trim((string)@file_get_contents($f)) : '';
  if (in_array($h, SE_LEAKED_PINS, true)) return '';
  return ($h !== '' && ($h[0] === '$' || preg_match('/^[a-f0-9]{64}$/', $h))) ? $h : '';
}
function se_pin_ok($pin) {
  $h = se_pin_hash(); if ($h === '' || !is_string($pin) || $pin === '') return false;
  return $h[0] === '$' ? password_verify($pin, $h) : hash_equals($h, hash('sha256', $pin));
}

/** The Gemini key: environment, the given folder, or the private folder beside the web folder. '' when not set up. */
function se_gemini_key($dir = '') {
  $k = trim((string)getenv('GEMINI_API_KEY')); if ($k !== '') return $k;
  foreach ([$dir . '/gemini.key', dirname(__DIR__, 2) . '/private/gemini.key', dirname(__DIR__, 3) . '/private/gemini.key'] as $f)
    if (is_file($f) && is_readable($f) && ($k = trim((string)@file_get_contents($f))) !== '') return $k;
  return '';
}

/** Ask Gemini once per model until one answers. Returns [text, http status]. The key goes in a header, never in the address. */
function se_gemini($key, $body, $timeout = 25) {
  $models = array_filter(array_map('trim', explode(',', getenv('GEMINI_MODEL') ?: 'gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemini-3-flash-preview')));
  $http = 0; $end = microtime(true) + $timeout;
  foreach ($models as $m) {
    $left = (int)ceil($end - microtime(true)); if ($left < 2) break;
    $ch = curl_init((getenv('GEMINI_URL') ?: 'https://generativelanguage.googleapis.com/v1beta/models/') . rawurlencode($m) . ':generateContent');
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => $left, CURLOPT_CONNECTTIMEOUT => 5,
      CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key], CURLOPT_POSTFIELDS => json_encode($body, JSON_INVALID_UTF8_SUBSTITUTE)]);
    $resp = curl_exec($ch); $http = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); unset($ch);
    if ($http === 200) {
      $d = json_decode((string)$resp, true); $text = '';
      foreach ($d['candidates'][0]['content']['parts'] ?? [] as $p) if (empty($p['thought'])) $text .= $p['text'] ?? '';
      if (trim($text) !== '') return [trim($text), 200];
    } elseif (in_array($http, [400, 401, 403], true)) break; // a bad key or request fails the same way on every model
  }
  return ['', $http];
}
