<?php
// Shared code for the Personality Test results store and the self-calibrating norms.
// Not a page: direct web requests get 403.
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) { http_response_code(403); exit; }

const PT_TESTS = ['iq', 'eq', 'apt', 'b5', 'career', 'grit', 'mindset', 'mem', 'oly', 'diag', 'read', 'study'];
const PT_CLASS_TESTS = ['oly', 'diag', 'read', 'study']; // class-based school tests: age may be left out (0)
const PT_MIN_N = 30;      // children needed in a group before its norm may move at all
const PT_PRIOR_K = 200;   // weight of the built-in norm, counted as this many "virtual" children
const PT_MAX_W = 0.85;    // the data never replaces the built-in norm completely
const PT_CAP_MU = 0.25;   // a mean may move by at most 0.25 of its SD per update
const PT_CAP_SD = 0.15;   // an SD may change by at most 15% per update

function pt_dir() {
  static $d = null; if ($d !== null) return $d;
  $d = dirname(__DIR__, 2) . '/eduverse-data';
  if (!is_dir($d)) @mkdir($d, 0700, true);
  if (!is_writable($d)) {
    $d = __DIR__ . '/data';
    if (!is_dir($d)) @mkdir($d, 0700, true);
    if (!is_file($d . '/.htaccess')) @file_put_contents($d . '/.htaccess', "Require all denied\nDeny from all\n");
  }
  return $d;
}
function pt_secret() {
  $f = pt_dir() . '/pt-secret.key';
  if (!is_file($f)) { @file_put_contents($f, bin2hex(random_bytes(32)), LOCK_EX); @chmod($f, 0600); }
  return trim((string)@file_get_contents($f));
}
function pt_json($a, $code = 200) { http_response_code($code); header('Content-Type: application/json'); header('Cache-Control: no-store'); echo json_encode($a); exit; }

// ---------- statistics helpers ----------
function pt_mean($a) { return count($a) ? array_sum($a) / count($a) : 0; }
function pt_sd($a) { $n = count($a); if ($n < 2) return 0; $m = pt_mean($a); $s = 0; foreach ($a as $v) $s += ($v - $m) * ($v - $m); return sqrt($s / ($n - 1)); }
function pt_pct($sorted, $q) { $n = count($sorted); if (!$n) return 0; $i = ($n - 1) * $q; $lo = (int)floor($i); $hi = (int)ceil($i); return $sorted[$lo] + ($sorted[$hi] - $sorted[$lo]) * ($i - $lo); }
function pt_trim($a) { sort($a); $n = count($a); if ($n < 40) return $a; $lo = pt_pct($a, 0.025); $hi = pt_pct($a, 0.975); return array_values(array_filter($a, function ($v) use ($lo, $hi) { return $v >= $lo && $v <= $hi; })); }
function pt_corr($x, $y) { $n = count($x); if ($n < 3) return null; $mx = pt_mean($x); $my = pt_mean($y); $sxy = 0; $sx = 0; $sy = 0;
  for ($i = 0; $i < $n; $i++) { $dx = $x[$i] - $mx; $dy = $y[$i] - $my; $sxy += $dx * $dy; $sx += $dx * $dx; $sy += $dy * $dy; }
  return ($sx > 0 && $sy > 0) ? $sxy / sqrt($sx * $sy) : null; }

// ---------- junk filter: a record that should not shape norms ----------
function pt_is_junk($r) {
  if (!empty($r['bot'])) return 'test record';
  if (isset($r['valid']) && !$r['valid']) return 'flagged by the test (guessing, too fast, incomplete or same answers)';
  $items = $r['items'] ?? [];
  if (count($items) >= 8 && isset($r['secs']) && $r['secs'] > 0 && $r['secs'] / count($items) < 1.5) return 'impossibly fast';
  $vals = []; foreach ($items as $it) if (isset($it['v'])) $vals[] = $it['v'];
  if (count($vals) >= 8) { $c = array_count_values(array_map('strval', $vals)); if (max($c) / count($vals) >= 0.9) return 'same answer to almost everything'; }
  return '';
}

// ---------- recalibration: read every saved result, publish blended norms and a private item review ----------
function pt_recalibrate($force = false) {
  $dir = pt_dir(); $src = $dir . '/test-results.jsonl'; $out = $dir . '/norms.json';
  $lock = fopen($dir . '/norms.lock', 'c'); if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) return false;
  if (!$force && is_file($out) && filemtime($out) > time() - 3600) { flock($lock, LOCK_UN); return false; }
  $prev = is_file($out) ? (json_decode((string)file_get_contents($out), true) ?: []) : [];
  $groups = []; $items = []; $scales = []; $count = ['total' => 0, 'used' => 0, 'junk' => []];
  $fh = is_file($src) ? fopen($src, 'r') : false;
  while ($fh && ($line = fgets($fh)) !== false) {
    $r = json_decode($line, true); if (!is_array($r) || empty($r['test'])) continue;
    $count['total']++; $t = $r['test'];
    $why = pt_is_junk($r); if ($why) { $count['junk'][$why] = ($count['junk'][$why] ?? 0) + 1; continue; }
    $count['used']++;
    foreach (($r['metrics'] ?? []) as $m) {
      if (!isset($m['k'], $m['m'], $m['v']) || !is_numeric($m['v'])) continue;
      $g = $t . '|' . $m['k'] . '|' . $m['m'];
      $groups[$g]['v'][] = (float)$m['v'];
      if (isset($m['mu'], $m['sd'])) { $groups[$g]['mu'][] = (float)$m['mu']; $groups[$g]['sd'][] = (float)$m['sd']; }
    }
    // item statistics: ability items (ok) and questionnaire items (v, keyed)
    $its = $r['items'] ?? []; $tot = 0; $n = 0; foreach ($its as $it) if (isset($it['ok'])) { $tot += $it['ok']; $n++; }
    foreach ($its as $it) {
      if (empty($it['id'])) continue; $key = $t . '|' . ($it['s'] ?? '') . '|' . $it['id'];
      if (isset($it['ok'])) {
        $items[$key]['ok'][] = (int)$it['ok']; $items[$key]['rest'][] = $n > 1 ? ($tot - $it['ok']) / ($n - 1) : 0;
        $items[$key]['q'] = $items[$key]['q'] ?? mb_substr((string)($it['q'] ?? ''), 0, 160);
        if (!$it['ok'] && isset($it['c'])) { $c = mb_substr((string)$it['c'], 0, 40); $items[$key]['wrong'][$c] = ($items[$key]['wrong'][$c] ?? 0) + 1; }
        if (isset($it['ac'])) $items[$key]['key'] = mb_substr((string)$it['ac'], 0, 40);
      } elseif (isset($it['v'])) {
        $sk = $t . '|' . ($r['form'] ?? '') . '|' . ($it['s'] ?? ''); $rid = $count['used'];
        $scales[$sk]['rows'][$rid][$it['id']] = (float)$it['v'];
        $scales[$sk]['q'][$it['id']] = mb_substr((string)($it['q'] ?? ''), 0, 160);
      }
    }
  }
  if ($fh) fclose($fh);
  // norms: blend built-in prior with data, weighted by sample size, capped per update
  $norms = []; $pv = $prev['tests'] ?? [];
  foreach ($groups as $g => $d) {
    list($t, $k, $m) = explode('|', $g, 3); $v = pt_trim($d['v']); $n = count($v);
    if ($n < PT_MIN_N || empty($d['mu'])) continue;
    sort($v); $emu = pt_mean($v); $esd = max(1e-6, pt_sd($v));
    $mu0 = pt_pct((function ($a) { sort($a); return $a; })($d['mu']), 0.5); $sd0 = pt_pct((function ($a) { sort($a); return $a; })($d['sd']), 0.5);
    $w = min(PT_MAX_W, $n / ($n + PT_PRIOR_K));
    $mu = (1 - $w) * $mu0 + $w * $emu; $sd = (1 - $w) * $sd0 + $w * $esd;
    $last = $pv[$t][$k][$m] ?? null;
    $bmu = $last['mu'] ?? $mu0; $bsd = $last['sd'] ?? $sd0;
    $mu = max($bmu - PT_CAP_MU * $bsd, min($bmu + PT_CAP_MU * $bsd, $mu));
    $sd = max($bsd * (1 - PT_CAP_SD), min($bsd * (1 + PT_CAP_SD), $sd));
    $norms[$t][$k][$m] = ['mu' => round($mu, 4), 'sd' => round($sd, 4), 'n' => $n, 'w' => round($w, 3),
      'p10' => round(pt_pct($v, .1), 3), 'p50' => round(pt_pct($v, .5), 3), 'p90' => round(pt_pct($v, .9), 3)];
  }
  $ver = (int)($prev['version'] ?? 0) + 1;
  $pub = ['version' => $ver, 'updated' => gmdate('c'), 'min_n' => PT_MIN_N, 'tests' => $norms ?: new stdClass()];
  $changed = json_encode($norms) !== json_encode($prev['tests'] ?? []);
  if ($changed || !is_file($out)) {
    $hist = $dir . '/norms-history'; if (!is_dir($hist)) @mkdir($hist, 0700, true);
    if (is_file($out)) { @copy($out, $hist . '/norms-v' . (int)($prev['version'] ?? 0) . '.json'); @copy($out, $dir . '/norms.prev.json'); }
    $old = glob($hist . '/norms-v*.json') ?: []; natsort($old); $old = array_values($old); while (count($old) > 20) @unlink(array_shift($old));
    @file_put_contents($out . '.tmp', json_encode($pub), LOCK_EX); @rename($out . '.tmp', $out);
  } else { @touch($out); }
  // private item review: flags only, never edits a question
  $flags = [];
  foreach ($items as $key => $d) {
    $n = count($d['ok']); if ($n < 20) continue; $p = pt_mean($d['ok']); $rpb = pt_corr($d['ok'], $d['rest']); $why = [];
    if ($p < 0.10) $why[] = 'very hard: only ' . round($p * 100) . '% correct';
    if ($p > 0.95) $why[] = 'very easy: ' . round($p * 100) . '% correct';
    if ($rpb !== null && $rpb < 0.10) $why[] = 'weak discrimination (r = ' . round($rpb, 2) . '): strong and weak students do about equally';
    $top = null; if (!empty($d['wrong'])) { arsort($d['wrong']); $top = array_key_first($d['wrong']); if ($d['wrong'][$top] / $n > $p) $why[] = 'a wrong option ("' . $top . '") is chosen more often than the right one: check the key and wording'; }
    if ($why) $flags[] = ['item' => $key, 'q' => $d['q'] ?? '', 'key' => $d['key'] ?? '', 'n' => $n, 'p' => round($p, 3), 'r' => $rpb === null ? null : round($rpb, 3), 'why' => $why];
  }
  $alphas = [];
  foreach ($scales as $sk => $d) {
    $rows = array_values($d['rows']); if (count($rows) < 30) continue; $ids = array_keys($d['q']); $k = count($ids); if ($k < 3) continue;
    $full = array_values(array_filter($rows, function ($r) use ($ids) { foreach ($ids as $i) if (!isset($r[$i])) return false; return true; }));
    if (count($full) < 30) continue; $tot = array_map('array_sum', $full); $vs = 0; $itemTot = [];
    foreach ($ids as $i) { $col = array_column($full, $i); $vs += pow(pt_sd($col), 2); $rest = []; foreach ($full as $j => $r) $rest[] = $tot[$j] - $r[$i]; $itemTot[$i] = pt_corr($col, $rest); }
    $vt = pow(pt_sd($tot), 2); $alpha = $vt > 0 ? ($k / ($k - 1)) * (1 - $vs / $vt) : null;
    $alphas[$sk] = ['n' => count($full), 'items' => $k, 'alpha' => $alpha === null ? null : round($alpha, 3)];
    foreach ($itemTot as $i => $r) if ($r !== null && $r < 0.15) $flags[] = ['item' => $sk . '|' . $i, 'q' => $d['q'][$i], 'n' => count($full), 'r' => round($r, 3), 'why' => ['does not move with the rest of its scale (item-total r = ' . round($r, 2) . ')']];
    if ($alpha !== null && $alpha < 0.6) $flags[] = ['item' => $sk, 'q' => 'whole scale', 'n' => count($full), 'alpha' => round($alpha, 2), 'why' => ['low internal consistency (alpha ' . round($alpha, 2) . ', 0.7 or more is good)']];
  }
  $review = ['updated' => gmdate('c'), 'norms_version' => $ver, 'records' => $count, 'scales' => $alphas, 'flags' => $flags, 'norms' => $norms];
  @file_put_contents($dir . '/item-review.json', json_encode($review, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
  $h = function ($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); };
  $html = '<!doctype html><meta charset="utf-8"><title>Item review</title><body style="font-family:Arial;max-width:960px;margin:20px auto"><h1>Personality tests: item review</h1><p>Updated ' . $h($review['updated']) . ' · norms version ' . $ver . ' · ' . $count['total'] . ' results saved, ' . $count['used'] . ' used, ' . ($count['total'] - $count['used']) . ' set aside.</p><p>These are flags for your review. Nothing is changed automatically.</p><h2>Flagged questions (' . count($flags) . ')</h2><table border="1" cellpadding="5" style="border-collapse:collapse;font-size:13px"><tr><th>Question</th><th>Children</th><th>% correct</th><th>Why</th></tr>';
  foreach ($flags as $f) $html .= '<tr><td>' . $h($f['q']) . '<br><small>' . $h($f['item']) . (!empty($f['key']) ? ' · key: ' . $h($f['key']) : '') . '</small></td><td>' . (int)$f['n'] . '</td><td>' . (isset($f['p']) ? round($f['p'] * 100) . '%' : '') . '</td><td>' . $h(implode('; ', $f['why'])) . '</td></tr>';
  $html .= '</table><h2>Scale reliability</h2><ul>'; foreach ($alphas as $k => $a) $html .= '<li>' . $h($k) . ': alpha ' . $h($a['alpha']) . ' (' . (int)$a['n'] . ' children)</li>';
  $html .= '</ul></body>';
  @file_put_contents($dir . '/item-review.html', $html, LOCK_EX);
  flock($lock, LOCK_UN); fclose($lock);
  return $pub;
}
