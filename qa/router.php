<?php
// Local preview: php -S 127.0.0.1:8099 qa/router.php (run from the repository root). Mirrors the site's .htaccess blocks that matter for testing.
if (PHP_SAPI !== 'cli-server') { http_response_code(404); exit; }
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('#/\.|^/qa/|\.(md|sqlite|jsonl)$#', $p)) { http_response_code(404); echo 'not found'; return true; }
return false;
