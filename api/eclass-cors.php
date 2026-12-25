<?php
// Cross-site door to the E-Class server (api/eclass.php) for the GitHub Pages copy of the site.
// Login uses a token in the request body, not cookies, so no credentials are allowed cross-site.
$__o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($__o, ['https://ssharma3980-ux.github.io', 'https://saurbheduverse.in', 'https://www.saurbheduverse.in'], true)) {
  header('Access-Control-Allow-Origin: ' . $__o); header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type'); header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
require __DIR__ . '/eclass.php';
