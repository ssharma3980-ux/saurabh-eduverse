<?php
// Published, aggregate-only norms for the Personality Tests (no individual results).
require __DIR__ . '/pt-lib.php';
header('Content-Type: application/json'); header('Cache-Control: public, max-age=600'); header('X-Robots-Tag: noindex');
$f = pt_dir() . '/norms.json';
if (!is_file($f)) { pt_recalibrate(true); }
echo is_file($f) ? file_get_contents($f) : json_encode(['version' => 0, 'tests' => new stdClass()]);
