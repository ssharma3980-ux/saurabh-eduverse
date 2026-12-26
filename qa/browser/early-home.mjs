// First view of the home page: index.html carries a ready copy of the header, phone bar and top section, so visitors
// see them before the app scripts arrive. This tool copies them from the real page (or checks the copy with --check).
// Run it after changing the menu or the top of the home page, then tools/stamp.mjs.
// Usage: BASE=http://127.0.0.1:8099 CHROME=/path/to/chrome node qa/browser/early-home.mjs [--check]
import { chromium } from 'playwright'; import { readFileSync, writeFileSync } from 'node:fs';
const BASE = process.env.BASE || 'http://127.0.0.1:8099', F = new URL('../../index.html', import.meta.url), check = process.argv.includes('--check');
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] }); let parts;
try {
  const g = await b.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' }); await g.goto(BASE + '/'); await g.waitForFunction(() => window.HOME && document.querySelector('#nav button') && !window.__seHold);
  parts = await g.evaluate(() => { const h = s => document.querySelector(s).innerHTML; return { logo: h('#logoMark'), tag: h('#brandTag'), lang: h('#langSel'), user: h('#userBtn'), nav: h('#nav'), bnav: h('#bnav'), hero: `<div class="ds">${HOME.hero()}</div>` }; });
  // A tap made before the app has loaded must still be carried out
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); await p.route('**/core.js*', async r => { await new Promise(x => setTimeout(x, 1200)); r.continue(); });
  p.goto(BASE + '/').catch(() => {}); await p.waitForSelector('.se-early .wh-form'); await p.selectOption('.wh-form [name=who]', 'teacher'); await p.click('.wh-form .ds-btn'); await p.waitForFunction(() => document.body.dataset.who === 'teacher' && document.body.dataset.view === 'home', null, { timeout: 9000 });
} finally { await b.close(); }
const old = readFileSync(F, 'utf8'); let out = old;
for (const [k, v] of Object.entries(parts)) { const re = new RegExp(`(<!--early:${k}-->)[\\s\\S]*?(<!--/early-->)`); if (!re.test(out)) throw new Error('No place for ' + k); out = out.replace(re, (m, a, z) => a + v.replace(/\n\s*/g, '') + z); }
if (out === old) console.log('First view is up to date'); else if (check) { console.log('First view is out of date: run node qa/browser/early-home.mjs'); process.exit(1); } else { writeFileSync(F, out); console.log('First view updated'); }
