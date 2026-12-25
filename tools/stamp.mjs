#!/usr/bin/env node
// Refreshes every ?v=<hash> on local script and style links in HTML files, so browsers fetch changed files at once.
// Usage: node tools/stamp.mjs [--check]   (--check only reports stale stamps and exits 1)
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
const check = process.argv.includes('--check'); let stale = 0;
for (const f of execSync('git ls-files -co --exclude-standard "*.html"', { encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(x => x && existsSync(x))) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(/((?:src|href)=")([^"?:]+\.(?:js|css))\?v=([0-9a-f]{8})"/g, (m, a, p, v) => {
    const t = p.startsWith('/') ? p.slice(1) : join(dirname(f), p); if (!existsSync(t)) return m;
    const h = createHash('sha1').update(readFileSync(t)).digest('hex').slice(0, 8); if (h === v) return m;
    stale++; if (check) console.log(`${f}: ${p} is ${v}, should be ${h}`); return `${a}${p}?v=${h}"`;
  });
  if (!check && out !== src) writeFileSync(f, out);
}
console.log(stale ? `${stale} stamp(s) ${check ? 'stale' : 'updated'}` : 'All stamps are current');
if (check && stale) process.exit(1);
