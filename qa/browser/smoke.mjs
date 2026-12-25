// Opens pages in real Chromium and fails on script errors, missing local files or sideways scrolling.
// Usage: BASE=http://127.0.0.1:8099 CHROME=/path/to/chrome node qa/browser/smoke.mjs [outDir] [path…]
import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = process.env.BASE || 'http://127.0.0.1:8099', out = process.argv[2] || '';
const PAGES = process.argv.length > 3 ? process.argv.slice(3) : JSON.parse(fs.readFileSync(new URL('./pages.json', import.meta.url)));
const SIZES = (process.env.SIZES || '390x844,768x1024,1366x768').split(',').map(s => s.split('x').map(Number));
// Files that exist only on the live server (see docs/SERVER_ONLY_FILES.md)
const SERVER_ONLY = /\/(aura|articles|world|aerotech|sports-quiz)\/|\/ncert\/(img|fonts|photos|class-)|\/games\/[^?]*\/thumbnail\.webp|data\/(gk4|gu\/)|media\/founder-2|home\/(aura|ncert)\.webp/;
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0;
const jobs = PAGES.flatMap(p => SIZES.map(s => [p, s]));
async function run([p, [w, h]]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }), g = await c.newPage(), errs = [];
  g.on('pageerror', e => errs.push('error: ' + e.message.slice(0, 160)));
  g.on('response', r => { const u = r.url(); if (u.startsWith(BASE) && r.status() >= 400 && !SERVER_ONLY.test(u)) errs.push(r.status() + ' ' + u.slice(BASE.length)); });
  try {
    await g.goto(BASE + p, { waitUntil: 'load', timeout: 45000 }); await g.waitForTimeout(1200);
    const o = await g.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (o > 1) errs.push('sideways scroll ' + o + 'px');
    if (out) await g.screenshot({ path: `${out}/${p.replace(/\W+/g, '_') || 'home'}-${w}.png` });
  } catch (e) { errs.push(e.message.split('\n')[0]); }
  if (errs.length) bad++;
  console.log((errs.length ? 'FAIL ' : 'ok   ') + p + ' ' + w + (errs.length ? '\n     ' + [...new Set(errs)].slice(0, 6).join('\n     ') : ''));
  await c.close();
}
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await run(jobs.shift()); }));
await b.close(); process.exit(bad ? 1 : 0);
