<?php
// Studio voices for AURA: Google's Gemini speech models, with the same key as api/aura.php (private/gemini.key, never sent to the browser).
// A free key allows only a few requests a minute and a small number a day, so every recording is kept and used again,
// and when the free amount is used up this answers 429 and the page goes on with the voices on the student's own device.
// GET ?op=health -> {ok, voices}.  POST ?op=speak {"text": "...", "voice": "Kore"} -> sound: 24 kHz mono IMA ADPCM, 4 bits a sample, low half first, no header.
// Optional setting, private/aura.json: {"voice_models": "gemini-3.8-flash-lite-tts,gemini-3.8-flash-tts"}
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');
@ini_set('display_errors', '0');
@set_time_limit(60);
const VOICES = ['Kore', 'Sulafat', 'Charon', 'Puck'];
const MODELS = 'gemini-3.8-flash-lite-tts,gemini-3.8-flash-tts,gemini-3.1-flash-tts-preview';
const MAX_TEXT = 1200;
const PER_MINUTE = 12;              // new recordings for one visitor
const KEEP_BYTES = 200000000;       // saved recordings, oldest removed first
const STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
const MOVE = [-1, -1, -1, -1, 2, 4, 6, 8];

function secret(string $env, string $file): string {
    $v = getenv($env); if ($v !== false && trim($v) !== '') return trim($v);
    $d = getenv('CHATBOT_PRIVATE_DIR'); $p = ($d !== false && $d !== '' ? $d : dirname(__DIR__, 2) . '/private') . '/' . $file;
    return is_file($p) ? trim((string) file_get_contents($p)) : '';
}
function out($d, int $c = 200): void { http_response_code($c); header('Content-Type: application/json; charset=utf-8'); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
function folder(string $n): string { $d = sys_get_temp_dir() . '/' . $n; if (!is_dir($d)) @mkdir($d, 0700, true); return $d; }
function visitor_ok(): bool {
    $f = folder('sv-chatbot-rate') . '/voice-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown'); $w = intdiv(time(), 60);
    $d = is_file($f) ? json_decode((string) file_get_contents($f), true) : null; if (!is_array($d) || ($d['w'] ?? null) !== $w) $d = ['w' => $w, 'n' => 0];
    $d['n']++; file_put_contents($f, json_encode($d), LOCK_EX); return $d['n'] <= PER_MINUTE;
}
// A model that said "limit reached" rests until its limit starts again.
function rest_file(string $m): string { return folder('sv-aura-voice') . '/rest-' . hash('sha256', $m); }
function resting(string $m): int { $f = rest_file($m); return is_file($f) ? max(0, (int) file_get_contents($f) - time()) : 0; }
function rest(string $m, string $why): void {
    if (preg_match('/per ?day/i', $why)) $s = (new DateTime('tomorrow', new DateTimeZone('America/Los_Angeles')))->getTimestamp(); // Google's day starts at midnight in California
    else $s = time() + (preg_match('/retry in ([\d.]+)s/', $why, $x) ? min(90, (int) ceil((float) $x[1]) + 1) : 30);
    @file_put_contents(rest_file($m), (string) $s, LOCK_EX);
}
final class Adpcm { // 16-bit sound -> 4 bits a sample, a quarter of the data for phones on mobile internet
    private int $p = 0; private int $i = 0; private int $half = -1; private string $odd = '';
    function pack(string $pcm): string {
        $pcm = $this->odd . $pcm; $this->odd = ''; if (strlen($pcm) & 1) { $this->odd = substr($pcm, -1); $pcm = substr($pcm, 0, -1); } if ($pcm === '') return '';
        $p = $this->p; $i = $this->i; $h = $this->half; $o = [];
        foreach (unpack('v*', $pcm) as $s) {
            if ($s > 32767) $s -= 65536; $st = STEPS[$i]; $d = $s - $p; $n = 0; if ($d < 0) { $n = 8; $d = -$d; } $v = $st >> 3;
            if ($d >= $st) { $n |= 4; $d -= $st; $v += $st; } $st >>= 1; if ($d >= $st) { $n |= 2; $d -= $st; $v += $st; } $st >>= 1; if ($d >= $st) { $n |= 1; $v += $st; }
            $p += $n & 8 ? -$v : $v; $p = $p > 32767 ? 32767 : ($p < -32768 ? -32768 : $p); $i += MOVE[$n & 7]; $i = $i < 0 ? 0 : ($i > 88 ? 88 : $i);
            if ($h < 0) $h = $n; else { $o[] = $h | $n << 4; $h = -1; }
        }
        $this->p = $p; $this->i = $i; $this->half = $h; return $o ? pack('C*', ...$o) : '';
    }
}

$key = secret('GEMINI_API_KEY', 'gemini.key');
$set = json_decode(secret('AURA_SETTINGS', 'aura.json'), true);
$models = array_values(array_filter(array_map('trim', explode(',', is_array($set) && is_string($set['voice_models'] ?? null) ? $set['voice_models'] : MODELS))));
$free = array_values(array_filter($models, fn($m) => resting($m) === 0));
$op = (string) ($_GET['op'] ?? '');
if ($op === 'health') out(['ok' => true, 'voices' => $key !== '' ? VOICES : [], 'now' => $key !== '' && $free !== []]);
if ($op !== 'speak') out(['error' => 'Not found'], 404);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(['error' => 'Use POST for this request.'], 405);
$o = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($o !== '' && !preg_match('#^https?://(www\.)?saurbheduverse\.in$#', $o)) out(['error' => 'Not allowed.'], 403);
$b = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
$text = is_string($b['text'] ?? null) ? trim(preg_replace('/\s+/u', ' ', $b['text']) ?? '') : ''; $voice = (string) ($b['voice'] ?? '');
if ($text === '' || mb_strlen($text) > MAX_TEXT || !in_array($voice, VOICES, true)) out(['error' => 'Send "text" (up to ' . MAX_TEXT . ' letters) and a known "voice".'], 400);
$dir = folder('sv-aura-voice'); $save = $dir . '/' . hash('sha256', $voice . '|' . $text) . '.adp';
$start = function (string $from): void { header('Content-Type: application/octet-stream'); header('X-Accel-Buffering: no'); header('X-Voice: ' . $from); while (ob_get_level() > 0) @ob_end_clean(); };
if (is_file($save)) { @touch($save); $start('saved'); header('Content-Length: ' . filesize($save)); readfile($save); exit; }
if ($key === '') out(['error' => 'No voice key on the server.'], 503);
if (!$free) out(['error' => 'The free studio voices are used up for now.', 'again' => min(array_map('resting', $models))], 429);
if (!visitor_ok()) out(['error' => 'Too many requests. Please wait a moment.'], 429);

$body = json_encode(['contents' => [['parts' => [['text' => $text]]]], 'generationConfig' => ['responseModalities' => ['AUDIO'], 'speechConfig' => ['voiceConfig' => ['prebuiltVoiceConfig' => ['voiceName' => $voice]]]]], JSON_UNESCAPED_UNICODE);
foreach ($free as $m) {
    $z = new Adpcm(); $all = ''; $buf = ''; $err = ''; $began = false; $done = false; $code = 0;
    $c = curl_init("https://generativelanguage.googleapis.com/v1beta/models/$m:streamGenerateContent?alt=sse");
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $body, CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key], CURLOPT_CONNECTTIMEOUT => 4, CURLOPT_TIMEOUT => 45, CURLOPT_LOW_SPEED_LIMIT => 1, CURLOPT_LOW_SPEED_TIME => 6,
        CURLOPT_WRITEFUNCTION => function ($h, string $d) use (&$buf, &$err, &$all, &$began, &$done, $z, $start, $m): int {
            if (curl_getinfo($h, CURLINFO_RESPONSE_CODE) !== 200) { $err .= $d; return strlen($d); }
            $buf .= $d;
            while (($n = strpos($buf, "\n")) !== false) {
                $l = trim(substr($buf, 0, $n)); $buf = substr($buf, $n + 1); if (strncmp($l, 'data:', 5) !== 0) continue; $j = json_decode(substr($l, 5), true); $k = $j['candidates'][0] ?? [];
                foreach ($k['content']['parts'] ?? [] as $p) if (isset($p['inlineData']['data'])) { $x = $z->pack((string) base64_decode($p['inlineData']['data'])); if ($x === '') continue; if (!$began) { $began = true; $start($m); } $all .= $x; echo $x; flush(); }
                if (($k['finishReason'] ?? '') === 'STOP') $done = true;
            }
            return strlen($d);
        }]);
    $ok = curl_exec($c); $code = (int) curl_getinfo($c, CURLINFO_RESPONSE_CODE); curl_close($c);
    if ($began) {
        if ($ok && $done && strlen($all) > 2000 && @file_put_contents("$save.tmp", $all, LOCK_EX)) @rename("$save.tmp", $save);
        if (random_int(1, 25) === 1) { $fs = glob("$dir/*.adp") ?: []; $sum = array_sum(array_map('filesize', $fs)); if ($sum > KEEP_BYTES) { usort($fs, fn($a, $b) => filemtime($a) <=> filemtime($b)); foreach ($fs as $f) { $sum -= filesize($f); @unlink($f); if ($sum < KEEP_BYTES * 0.8) break; } } }
        exit;
    }
    if ($code === 429) rest($m, $err); elseif ($code === 404 || $code >= 500 || $code === 0) @file_put_contents(rest_file($m), (string) (time() + 120), LOCK_EX);
    error_log("aura-voice $m: HTTP $code " . substr(preg_replace('/\s+/', ' ', $err), 0, 200));
}
out(['error' => 'The free studio voices are not available just now.'], 429);
