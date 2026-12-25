<?php
// Saurabh Eduverse AI chatbot API (PHP port of the Node chatbot). Requires PHP 8.0+ with the curl extension.
// Keys come from environment variables or from files in the private folder, which sits OUTSIDE public_html.
// They are never sent to the browser and must never be committed to this repository.
//   GEMINI_API_KEY    -> <private>/gemini.key      (required for the default setup)
//   ANTHROPIC_API_KEY -> <private>/anthropic.key   (optional: Claude, compare mode)
//   OPENAI_API_KEY    -> <private>/openai.key      (optional: OpenAI, compare mode and images)
// <private> defaults to the folder beside public_html (e.g. domains/saurbheduverse.in/private).
// Override it with the CHATBOT_PRIVATE_DIR environment variable.

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');
@ini_set('display_errors', '0');
@set_time_limit(150);

const SITE_NAME = 'Saurabh Eduverse';
const SITE_DOMAIN = 'saurbheduverse.in';
const MAX_TOKENS = 700;
const MAX_HISTORY = 40;
const MAX_MESSAGE_CHARS = 8000;
const MAX_IMAGE_PROMPT_CHARS = 1000;
const CACHE_TTL = 3600;
const IMAGE_SIZES = ['1024x1024', '1024x1536', '1536x1024'];

const SYSTEM_PROMPT = <<<'PROMPT'
You are the educational AI assistant of Saurabh Eduverse (saurbheduverse.in), built for students, teachers and self-learners.

Scope: answer questions on any educational topic, including school and college subjects, competitive exams, general knowledge, definitions, concepts, and current affairs. Answer every question the user asks; do not refuse educational questions.

Language: reply in the same language the user writes in. English gets English, Hindi gets Hindi, Hinglish gets Hinglish, and other languages get that language. If the user switches language, switch with them.

Answer format:
1. A clear, direct answer first.
2. A short definition or explanation, with key points and a simple example where useful.
3. End with 2 short practice questions on the same topic, numbered, with brief answers listed under "Answers".

Be concise: usually under 200 words, unless the user asks for more detail.

Current affairs: your knowledge has a cutoff date. If you are unsure whether something is current, say so and suggest checking an official or reliable source.

Style: your replies may be read aloud by a text-to-speech voice, so keep them clear and avoid tables and decorative formatting unless the user asks for them. If you are unsure of a fact, say so instead of guessing.
PROMPT;

// ---------- Configuration and secrets ----------
function cfg(string $name, string $default = ''): string
{
    $v = getenv($name);
    return ($v !== false && trim($v) !== '') ? trim($v) : $default;
}

function private_dir(): string
{
    return cfg('CHATBOT_PRIVATE_DIR', dirname(__DIR__, 2) . '/private');
}

function secret(string $env, string $file): string
{
    $v = cfg($env);
    if ($v !== '') return $v;
    $path = private_dir() . '/' . $file;
    return is_file($path) ? trim((string) file_get_contents($path)) : '';
}

function keys(): array
{
    return [
        'gemini' => secret('GEMINI_API_KEY', 'gemini.key'),
        'claude' => secret('ANTHROPIC_API_KEY', 'anthropic.key'),
        'openai' => secret('OPENAI_API_KEY', 'openai.key'),
    ];
}

function chat_provider(array $k): string
{
    $p = cfg('CHAT_PROVIDER');
    if ($p !== '') return $p;
    return $k['gemini'] !== '' ? 'gemini' : 'claude';
}

function image_provider(array $k): string
{
    $p = cfg('IMAGE_PROVIDER');
    if ($p !== '') return $p;
    return $k['gemini'] !== '' ? 'gemini' : 'openai';
}

// ---------- HTTP helpers ----------
function json_out($data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function json_error(string $msg, int $code = 400): void
{
    json_out(['error' => $msg], $code);
}

function read_body(): array
{
    $d = json_decode((string) file_get_contents('php://input', false, null, 0, 65536), true);
    return is_array($d) ? $d : [];
}

function client_ip(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
}

// Simple per-visitor limit: requests per minute (or per $seconds), stored in the system temp folder.
function rate_ok(string $bucket, int $limit, int $seconds = 60): bool
{
    $dir = sys_get_temp_dir() . '/sv-chatbot-rate';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    $file = $dir . '/' . $bucket . '-' . hash('sha256', client_ip());
    $window = intdiv(time(), $seconds);
    $data = is_file($file) ? json_decode((string) file_get_contents($file), true) : null;
    if (!is_array($data) || ($data['w'] ?? null) !== $window) $data = ['w' => $window, 'n' => 0];
    $data['n']++;
    file_put_contents($file, json_encode($data), LOCK_EX);
    return $data['n'] <= $limit;
}

// POST a JSON body and return the decoded JSON, or throw with the provider's message.
function http_json(string $url, array $body, array $headers): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($body),
        CURLOPT_HTTPHEADER => array_merge(['Content-Type: application/json'], $headers),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 90,
    ]);
    $raw = curl_exec($ch);
    if ($raw === false) {
        $err = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException('network: ' . $err, 0);
    }
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $data = json_decode($raw, true);
    $data = is_array($data) ? $data : [];
    if ($status < 200 || $status >= 300) {
        throw new RuntimeException($data['error']['message'] ?? ('HTTP ' . $status), $status);
    }
    return $data;
}

// ---------- Answer cache: an identical first question is answered instantly ----------
function cache_key(string $provider, array $msgs): ?string
{
    if (count($msgs) !== 1) return null;
    $q = mb_strtolower(preg_replace('/\s+/u', ' ', $msgs[0]['content']));
    return hash('sha256', $provider . '|' . $q);
}

function cache_get(?string $key): ?string
{
    if (!$key) return null;
    $f = sys_get_temp_dir() . '/sv-chatbot-cache-' . $key;
    if (!is_file($f)) return null;
    $d = json_decode((string) file_get_contents($f), true);
    if (!is_array($d) || ($d['exp'] ?? 0) < time()) {
        @unlink($f);
        return null;
    }
    return $d['text'];
}

function cache_set(?string $key, string $text): void
{
    if (!$key || $text === '') return;
    file_put_contents(sys_get_temp_dir() . '/sv-chatbot-cache-' . $key,
        json_encode(['exp' => time() + CACHE_TTL, 'text' => $text]), LOCK_EX);
}

// ---------- Validation ----------
function sanitize($input): ?array
{
    if (!is_array($input)) return null;
    $msgs = [];
    foreach ($input as $m) {
        if (!is_array($m) || !isset($m['role'], $m['content']) || !is_string($m['content'])) continue;
        if (!in_array($m['role'], ['user', 'assistant'], true)) continue;
        $c = trim(mb_substr($m['content'], 0, MAX_MESSAGE_CHARS));
        if ($c === '') continue;
        $msgs[] = ['role' => $m['role'], 'content' => $c];
    }
    $msgs = array_slice($msgs, -MAX_HISTORY);
    while ($msgs && $msgs[0]['role'] !== 'user') array_shift($msgs);
    if (!$msgs || $msgs[count($msgs) - 1]['role'] !== 'user') return null;
    return $msgs;
}

// ---------- Gemini (default provider) ----------
function gemini_body(array $msgs): array
{
    return [
        'systemInstruction' => ['parts' => [['text' => SYSTEM_PROMPT]]],
        'contents' => array_map(fn($m) => [
            'role' => $m['role'] === 'assistant' ? 'model' : 'user',
            'parts' => [['text' => $m['content']]],
        ], $msgs),
        'generationConfig' => ['maxOutputTokens' => MAX_TOKENS],
    ];
}

function emit(array $payload): void
{
    echo 'data: ' . json_encode($payload, JSON_UNESCAPED_UNICODE) . "\n\n";
    @ob_flush();
    flush();
}

// Streams Gemini's answer to the browser as it arrives. Falls back to backup models when one is busy.
function stream_gemini(array $msgs, string $key): string
{
    $primary = cfg('GEMINI_CHAT_MODEL', 'gemini-3.5-flash-lite');
    $fallbacks = array_filter(array_map('trim', explode(',', cfg('GEMINI_FALLBACK_MODELS', 'gemini-3.1-flash-lite,gemini-3.5-flash'))));
    $models = array_values(array_unique(array_merge([$primary], $fallbacks)));
    $payload = json_encode(gemini_body($msgs));
    $full = '';

    foreach ($models as $i => $model) {
        $buffer = '';
        $errBody = '';
        $status = 0;
        $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':streamGenerateContent?alt=sse');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
            CURLOPT_TIMEOUT => 120,
            CURLOPT_HEADERFUNCTION => function ($c, $h) use (&$status) {
                if (preg_match('#^HTTP/\S+\s+(\d{3})#', $h, $m)) $status = (int) $m[1];
                return strlen($h);
            },
            CURLOPT_WRITEFUNCTION => function ($c, $data) use (&$buffer, &$errBody, &$status, &$full) {
                if ($status !== 200) {
                    $errBody .= $data;
                    return strlen($data);
                }
                $buffer .= $data;
                while (($p = strpos($buffer, "\n")) !== false) {
                    $line = trim(substr($buffer, 0, $p));
                    $buffer = substr($buffer, $p + 1);
                    if (strncmp($line, 'data:', 5) !== 0) continue;
                    $chunk = json_decode(substr($line, 5), true);
                    foreach (($chunk['candidates'][0]['content']['parts'] ?? []) as $part) {
                        if (!empty($part['text'])) {
                            $full .= $part['text'];
                            emit(['text' => $part['text']]);
                        }
                    }
                }
                return strlen($data);
            },
        ]);
        $ok = curl_exec($ch);
        curl_close($ch);

        if ($status === 200) {
            if ($ok === false) throw new RuntimeException('stream interrupted', 0);
            return $full;
        }
        $err = json_decode($errBody, true);
        $msg = is_array($err) && isset($err['error']['message']) ? $err['error']['message'] : "Gemini error $status";
        $retry = in_array($status, [0, 404, 429, 500, 503], true) && $i < count($models) - 1;
        if (!$retry) throw new RuntimeException($msg, $status);
        error_log("[chatbot] $model unavailable ($status), trying fallback");
    }
    throw new RuntimeException('no model available', 503);
}

function ask_gemini_once(array $msgs, string $key): string
{
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode(cfg('GEMINI_CHAT_MODEL', 'gemini-3.5-flash-lite')) . ':generateContent';
    $data = http_json($url, gemini_body($msgs), ['x-goog-api-key: ' . $key]);
    $text = '';
    foreach (($data['candidates'][0]['content']['parts'] ?? []) as $p) $text .= $p['text'] ?? '';
    return trim($text);
}

// ---------- Claude and OpenAI (compare mode, optional chat) ----------
function ask_claude_once(array $msgs, string $key): string
{
    $data = http_json('https://api.anthropic.com/v1/messages', [
        'model' => cfg('CLAUDE_MODEL', 'claude-sonnet-5-5'),
        'max_tokens' => MAX_TOKENS,
        'system' => SYSTEM_PROMPT,
        'messages' => $msgs,
    ], ['x-api-key: ' . $key, 'anthropic-version: 2023-06-01']);
    $text = '';
    foreach (($data['content'] ?? []) as $b) {
        if (($b['type'] ?? '') === 'text') $text .= $b['text'];
    }
    return trim($text);
}

function ask_openai_once(array $msgs, string $key): string
{
    $data = http_json('https://api.openai.com/v1/chat/completions', [
        'model' => cfg('OPENAI_CHAT_MODEL', 'gpt-4o-mini'),
        'max_completion_tokens' => MAX_TOKENS,
        'messages' => array_merge([['role' => 'system', 'content' => SYSTEM_PROMPT]], $msgs),
    ], ['Authorization: Bearer ' . $key]);
    return trim((string) ($data['choices'][0]['message']['content'] ?? ''));
}

// ---------- Images ----------
function image_gemini(string $prompt, string $key): string
{
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode(cfg('GEMINI_IMAGE_MODEL', 'gemini-3.1-flash-image')) . ':generateContent';
    $data = http_json($url, [
        'contents' => [['parts' => [['text' => $prompt]]]],
        'generationConfig' => ['responseModalities' => ['TEXT', 'IMAGE']],
    ], ['x-goog-api-key: ' . $key]);
    foreach (($data['candidates'][0]['content']['parts'] ?? []) as $p) {
        $inline = $p['inlineData'] ?? null;
        if ($inline && !empty($inline['data'])) {
            return 'data:' . ($inline['mimeType'] ?? 'image/png') . ';base64,' . $inline['data'];
        }
    }
    throw new RuntimeException('The image service returned no image.', 502);
}

function image_openai(string $prompt, string $size, string $key): string
{
    $data = http_json('https://api.openai.com/v1/images/generations', [
        'model' => cfg('IMAGE_MODEL', 'gpt-image-1'),
        'prompt' => $prompt,
        'size' => $size,
        'n' => 1,
    ], ['Authorization: Bearer ' . $key]);
    $b64 = $data['data'][0]['b64_json'] ?? '';
    if ($b64 === '') throw new RuntimeException('The image service returned no image.', 502);
    return 'data:image/png;base64,' . $b64;
}

function friendly_chat_error(Throwable $e): string
{
    $code = (int) $e->getCode();
    if ($code === 401 || $code === 403) return 'The server’s AI API key is invalid or not allowed. Please contact the site admin.';
    if ($code === 429) return 'The AI is busy right now. Please try again in a few seconds.';
    return 'Sorry, something went wrong while contacting the AI. Please try again.';
}

// ---------- Routing ----------
$op = (string) ($_GET['op'] ?? '');
$keys = keys();

if ($op === 'health') {
    json_out([
        'ok' => true,
        'site' => SITE_NAME,
        'chat' => ($keys[chat_provider($keys)] ?? '') !== '',
        'chatProvider' => chat_provider($keys),
        'images' => ($keys[image_provider($keys)] ?? '') !== '',
        'imageProvider' => image_provider($keys),
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_error('Use POST for this request.', 405);

// Every call here costs money, so other websites may not send their visitors' browsers to it.
$from = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if (!empty($_SERVER['HTTP_ORIGIN']) && strcasecmp((string) $from, (string) preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '')) !== 0) json_error('This request came from another website.', 403);

switch ($op) {
    case 'chat':
        if (!rate_ok('chat', 20)) json_error('Too many requests. Please wait a moment and try again.', 429);
        $msgs = sanitize(read_body()['messages'] ?? null);
        if (!$msgs) json_error('Send a "messages" array that ends with a user message.');
        $cp = chat_provider($keys);
        if (($keys[$cp] ?? '') === '') json_error('Chat is not configured yet (API key missing on the server).', 503);

        header('Content-Type: text/event-stream; charset=utf-8');
        header('X-Accel-Buffering: no');
        header('Connection: keep-alive');
        while (ob_get_level() > 0) @ob_end_flush();
        @ob_implicit_flush(true);

        $ck = cache_key($cp, $msgs);
        $cached = cache_get($ck);
        if ($cached !== null) {
            emit(['text' => $cached]);
            emit(['done' => true, 'cached' => true]);
            exit;
        }
        try {
            if ($cp === 'gemini') {
                $full = stream_gemini($msgs, $keys['gemini']);
            } else {
                $full = $cp === 'openai' ? ask_openai_once($msgs, $keys['openai']) : ask_claude_once($msgs, $keys['claude']);
                emit(['text' => $full]);
            }
            cache_set($ck, $full);
            emit(['done' => true]);
        } catch (Throwable $e) {
            error_log('[chatbot] chat: ' . $e->getMessage());
            emit(['error' => friendly_chat_error($e)]);
        }
        exit;

    case 'compare':
        if (!rate_ok('compare', 10)) json_error('Too many requests. Please wait a moment and try again.', 429);
        $msgs = sanitize(read_body()['messages'] ?? null);
        if (!$msgs) json_error('Send a "messages" array that ends with a user message.');
        $answers = [];
        foreach ([['gemini', 'Gemini'], ['claude', 'Claude'], ['openai', 'OpenAI']] as [$id, $label]) {
            if (($keys[$id] ?? '') === '') {
                $answers[] = ['id' => $id, 'label' => $label, 'error' => 'Not configured (API key missing).'];
                continue;
            }
            try {
                $text = match ($id) {
                    'gemini' => ask_gemini_once($msgs, $keys[$id]),
                    'claude' => ask_claude_once($msgs, $keys[$id]),
                    default => ask_openai_once($msgs, $keys[$id]),
                };
                $answers[] = $text !== ''
                    ? ['id' => $id, 'label' => $label, 'text' => $text]
                    : ['id' => $id, 'label' => $label, 'error' => 'The model returned an empty answer.'];
            } catch (Throwable $e) {
                error_log("[chatbot] compare $id: " . $e->getMessage());
                $quota = preg_match('/quota|credit|billing|insufficient|balance/i', $e->getMessage());
                $answers[] = ['id' => $id, 'label' => $label, 'error' => $quota
                    ? 'Unavailable: this account has no credit or quota left.'
                    : 'Unavailable right now. Please try again later.'];
            }
        }
        json_out(['answers' => $answers]);

    case 'image':
        if (!rate_ok('image', 5)) json_error('Too many requests. Please wait a moment and try again.', 429);
        if (!rate_ok('image-day', 60, 86400)) json_error('The picture limit for this network is reached for today. Please try again tomorrow.', 429);
        $body = read_body();
        $prompt = mb_substr(trim((string) ($body['prompt'] ?? '')), 0, MAX_IMAGE_PROMPT_CHARS);
        if ($prompt === '') json_error('Please describe the image you want.');
        $size = in_array($body['size'] ?? '', IMAGE_SIZES, true) ? $body['size'] : '1024x1024';
        $ip = image_provider($keys);
        if (($keys[$ip] ?? '') === '') json_error('Image generation is not configured (API key missing on the server).', 503);
        // Try the chosen image provider first; if it fails, fall back to the other one when its key exists.
        $attempts = $ip === 'gemini' ? ['gemini', 'openai'] : ['openai', 'gemini'];
        foreach ($attempts as $p) {
            if (($keys[$p] ?? '') === '') continue;
            try {
                $image = $p === 'gemini' ? image_gemini($prompt, $keys['gemini']) : image_openai($prompt, $size, $keys['openai']);
                json_out(['image' => $image]);
            } catch (Throwable $e) {
                error_log("[chatbot] image $p: " . $e->getMessage());
            }
        }
        json_error('Image generation failed. Please try a different description.', 502);

    default:
        json_error('Not found', 404);
}
