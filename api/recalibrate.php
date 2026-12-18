<?php
// Run from a Hostinger cron job (PHP CLI) to refresh the norms and the private item review.
if (PHP_SAPI !== 'cli') { http_response_code(403); exit; }
require __DIR__ . '/pt-lib.php';
$r = pt_recalibrate(true);
echo $r ? 'norms version ' . $r['version'] . "\n" : "busy or nothing to do\n";
