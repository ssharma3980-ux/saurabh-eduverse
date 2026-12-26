// The welcome question and the 3D opening. Specification: docs/VISITOR_CHOICE.md
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/opening.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099', executablePath = process.env.CHROME || undefined;
const gl = await chromium.launch({ executablePath, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const flat = await chromium.launch({ executablePath, args: ['--no-sandbox', '--disable-gpu', '--disable-3d-apis'] });
const errors = [];
async function open(b, o = {}) {
  const c = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 560 }, serviceWorkers: 'block', reducedMotion: o.calm ? 'reduce' : 'no-preference' });
  await c.addInitScript(o => { if (o.force) window.S3D_FORCE = 1; for (const [k, v] of Object.entries(o.keep || {})) localStorage['se_' + k] = JSON.stringify(v); }, o);
  const g = await c.newPage(), got = []; g.on('pageerror', e => errors.push(e.message)); g.on('request', r => got.push(r.url())); g.got = got;
  if (o.slow) await g.route(/school-3d\.js/, async r => { await new Promise(x => setTimeout(x, 9000)); r.continue().catch(() => {}); });
  await g.goto(BASE + (o.path || '/'), { waitUntil: 'load' }); await g.waitForFunction(() => window.HOME && HOME.who && !window.__seHold); return g;
}
const enter = async (g, r, sub) => { await g.selectOption('.wh-form [name=who]', r); if (sub) await g.selectOption('.wh-2 select', sub); await g.click('.wh-form .ds-btn'); };
const done = g => g.waitForFunction(() => !document.querySelector('#s3d') && !document.querySelector('[inert]') && !document.documentElement.classList.contains('s3d-film'), null, { timeout: 25000 });
const live = g => g.waitForSelector('#s3d.on', { timeout: 40000 }), home = (g, r) => g.evaluate(r => view === 'home' && document.body.dataset.who === r, r);
const tests = {
  async 'the film walks in, the home page is ready under it, and it ends by itself'() {
    const g = await open(gl, { force: 1 }); await live(g); await enter(g, 'school', '9'); assert.ok(await home(g, 'school')); assert.ok(await g.locator('#s3d.film button').isVisible());
    assert.equal(await g.evaluate(() => document.activeElement.textContent), 'Skip'); await done(g); assert.equal(await g.locator('#app h1').first().innerText(), 'Class 9'); await g.click('.wh-main'); await g.waitForFunction(() => view === 'practice');
  },
  async 'the question stands alone, also on a link that leaves the class open'() {
    for (const [path, pick] of [['/', ['guest']], ['/?who=school', ['school', '9']]]) { const g = await open(gl, { force: 1, path }); await live(g); assert.equal(await g.locator('#app section').count(), 1); await enter(g, ...pick); await g.click('#s3d button'); await done(g); assert.ok(await home(g, pick[0])); assert.ok(await g.locator('.sc-mp').count()); }
  },
  async 'Skip and Escape end it, and it can be seen again'() {
    const g = await open(gl, { force: 1 }); await live(g); await enter(g, 'teacher'); await g.click('#s3d button'); await done(g); assert.ok(await home(g, 'teacher'));
    await g.evaluate(() => go('start')); await live(g); await enter(g, 'guest'); await g.keyboard.press('Escape'); await done(g); assert.ok(await home(g, 'guest'));
  },
  async 'every room can be built'() { const g = await open(gl, { force: 1, h: 400 }); await live(g); for (const r of [['parent', '5'], ['exam', 'ssc']]) { await enter(g, ...r); await g.waitForTimeout(400); await g.click('#s3d button'); await done(g); await g.evaluate(() => go('start')); await live(g); } },
  async 'a slow 3D file does not hold the visitor'() { const g = await open(gl, { force: 1, slow: 1 }); await g.waitForSelector('#s3d', { state: 'attached' }); const t = Date.now(); await enter(g, 'teacher'); await done(g); assert.ok(Date.now() - t < 6000); assert.ok(await home(g, 'teacher')); },
  async 'reduced motion: no film and no 3D files'() { const g = await open(gl, { calm: 1, force: 1 }); await g.waitForTimeout(2500); await enter(g, 'teacher'); assert.ok(await home(g, 'teacher')); assert.equal(await g.locator('#s3d').count(), 0); assert.ok(!g.got.some(u => /school-3d|three/.test(u))); },
  async 'a device without 3D opens the page'() { const g = await open(flat, { force: 1 }); await g.waitForTimeout(2500); await enter(g, 'parent', '7'); await done(g); assert.ok(await home(g, 'parent')); },
  async 'a visitor who has chosen before goes straight home'() { const g = await open(gl, { force: 1, keep: { who: 'teacher' } }); await g.waitForTimeout(2000); assert.ok(await home(g, 'teacher')); assert.ok(!g.got.some(u => /school-3d|three-r160/.test(u))); },
  async 'on phones the name, language and buttons stand clear of each other'() {
    for (const lang of ['en', 'hi', 'gu']) for (const keep of [{ lang }, { lang, who: 'guest' }]) { const g = await open(flat, { calm: 1, keep });
      for (const w of [320, 360, 390, 412]) { await g.setViewportSize({ width: w, height: 740 }); const r = await g.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect(), n = document.createRange(); n.selectNodeContents(document.querySelector('.top .brand')); const b = [n.getBoundingClientRect(), q('#langSel'), q('#themeBtn'), q('#userBtn')].filter(x => x.width); return { gap: Math.min(...b.slice(1).map((x, i) => x.left - b[i].right)), end: b.at(-1).right, cut: document.documentElement.scrollWidth - innerWidth }; }); assert.ok(r.gap >= 3 && r.end <= w && r.cut <= 0, `${lang} ${w} ${JSON.stringify(r)}`); } await g.context().close(); }
  }
};
let bad = 0; const only = process.argv[2];
for (const [n, f] of Object.entries(tests)) { if (only && !n.includes(only)) continue; try { await f(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 400)); } for (const b of [gl, flat]) for (const c of b.contexts()) await c.close(); }
await gl.close(); await flat.close(); if (errors.length) { bad++; console.log('page errors:', [...new Set(errors)].slice(0, 5)); }
console.log(bad ? bad + ' failed' : 'All opening checks passed'); process.exit(bad ? 1 : 0);
