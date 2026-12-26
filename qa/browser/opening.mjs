// The welcome question and the 3D opening. Specification: docs/VISITOR_CHOICE.md
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/opening.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099', executablePath = process.env.CHROME || undefined;
const gl = await chromium.launch({ executablePath, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const errors = [], film = /school\/film/;
async function open(b, o = {}) {
  const c = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 720 }, serviceWorkers: 'block', reducedMotion: o.calm ? 'reduce' : 'no-preference' });
  await c.addInitScript(o => { if (o.in) sessionStorage.se_in = Date.now(); for (const [k, v] of Object.entries(o.keep || {})) localStorage['se_' + k] = JSON.stringify(v); }, o);
  const g = await c.newPage(), got = []; g.on('pageerror', e => errors.push(e.message)); g.on('request', r => got.push(r.url())); g.got = got;
  if (o.slow) await g.route(film, async r => { await new Promise(x => setTimeout(x, 9000)); r.continue().catch(() => {}); });
  if (o.none) await g.route(film, r => r.abort());
  await g.goto(BASE + (o.path || '/'), { waitUntil: 'load' }); await g.waitForFunction(() => window.HOME && HOME.who && !window.__seHold); return g;
}
const enter = async (g, r, sub) => { await g.selectOption('.wh-form [name=who]', r); if (sub) await g.selectOption('.wh-2 select', sub); const b = g.locator('.wh-form .ds-btn'); if (await b.count()) await b.click(); }; // after a real click the last answer opens it by itself
const done = g => g.waitForFunction(() => !document.querySelector('#s3d') && !document.querySelector('[inert]') && !document.documentElement.classList.contains('s3d-film'), null, { timeout: 25000 });
const live = g => g.waitForSelector('#s3d.on', { timeout: 40000 }), home = (g, r) => g.evaluate(r => view === 'home' && document.body.dataset.who === r, r);
const waved = g => g.waitForFunction(() => { const v = document.querySelector('#s3d video'); return v && v.paused && v.currentTime >= 1.5; }, null, { timeout: 20000 });
const tests = {
  async 'the robot waves and waits, the answer starts the walk, the welcome comes on the board, and the page opens by itself'() {
    for (const o of [{ w: 1280, h: 720, f: /film\.webm/ }, { f: /film-m\.webm/ }]) { const g = await open(gl, o); await waved(g); assert.ok(await g.evaluate(() => document.querySelector('#s3d video').currentTime < 1.75)); assert.ok(g.got.some(u => o.f.test(u)));
      await enter(g, 'school', '9'); assert.ok(await home(g, 'school')); assert.ok(await g.locator('#s3d.film button').isVisible()); assert.equal(await g.evaluate(() => document.activeElement.textContent), 'Skip');
      await g.waitForSelector('#s3d .s3w.in'); assert.equal(await g.locator('#s3d .s3w strong').textContent(), 'Class 9'); assert.match(await g.locator('#s3d .s3w p').innerText(), /Welcome to\s+Saurabh Eduverse/); assert.ok(await g.evaluate(() => document.querySelector('#s3d .s3l img').naturalWidth > 0)); assert.equal(await g.locator('#s3d .s3w li').count(), 4); assert.ok(await g.evaluate(() => { const v = innerHeight, r = [...document.querySelectorAll('#s3d .s3w :is(img,p,strong,li)')].map(e => e.getBoundingClientRect()), k = document.querySelector('#s3d button').getBoundingClientRect(); return r.every(x => x.top >= v * .08 && x.left >= 0 && x.right <= innerWidth && (x.bottom <= k.top || x.right <= k.left)); }), 'the welcome fits on the board, clear of Skip'); await done(g); assert.equal(await g.locator('#app h1').first().innerText(), 'Class 9'); await g.click('.wh-main'); await g.waitForFunction(() => view === 'practice'); }
  },
  async 'the question stands alone, also on a link that leaves the class open'() {
    for (const [path, pick] of [['/', ['guest']], ['/?who=school', ['school', '9']]]) { const g = await open(gl, { path }); await live(g); assert.equal(await g.locator('#app section').count(), 1); await enter(g, ...pick); await g.click('#s3d button'); await done(g); assert.ok(await home(g, pick[0])); assert.ok(await g.locator('.sc-mp').count()); }
  },
  async 'Skip and Escape end it, and it can be seen again'() {
    const g = await open(gl); await live(g); await enter(g, 'teacher'); await g.click('#s3d button'); await done(g); assert.ok(await home(g, 'teacher'));
    await g.evaluate(() => go('start')); await g.waitForSelector('#s3d', { state: 'attached' }); await g.waitForFunction(() => document.querySelector('#s3d video')?.readyState > 2); await enter(g, 'guest'); await g.waitForSelector('#s3d.film.on'); await g.keyboard.press('Escape'); await done(g); assert.ok(await home(g, 'guest'));
  },
  async 'every visitor has a home page with a picture of a room'() { const g = await open(gl, { calm: 1 }); for (const r of [['parent', '5'], ['exam', 'ssc'], ['teacher'], ['guest'], ['school', '3']]) { await g.evaluate(() => go('start')); await enter(g, ...r); assert.ok(await home(g, r[0])); await g.waitForFunction(w => { const i = document.querySelector('.wh-main img,.wh-ex>img'); return i && i.src.includes('school/' + w) && i.naturalWidth > 900; }, r[0]); } },
  async 'a slow film does not hold the visitor'() { const g = await open(gl, { slow: 1 }); await g.waitForSelector('#s3d', { state: 'attached' }); const t = Date.now(); await enter(g, 'teacher'); await done(g); assert.ok(Date.now() - t < 6000); assert.ok(await home(g, 'teacher')); },
  async 'a film that cannot load opens the page'() { const g = await open(gl, { none: 1 }); await g.waitForTimeout(2500); await enter(g, 'parent', '7'); await done(g); assert.ok(await home(g, 'parent')); },
  async 'reduced motion: no film, and it is not fetched'() { const g = await open(gl, { calm: 1 }); await g.waitForTimeout(2500); await enter(g, 'teacher'); assert.ok(await home(g, 'teacher')); assert.equal(await g.locator('#s3d').count(), 0); assert.ok(!g.got.some(u => film.test(u))); },
  async 'a returning visitor is asked again with the answer filled in, and the film plays'() { const g = await open(gl, { keep: { who: 'parent', cls: 7 } }); await waved(g); assert.equal(await g.locator('.wh-form [name=who]').inputValue(), 'parent'); await g.click('.wh-form .ds-btn'); await g.waitForSelector('#s3d.film.on'); await g.waitForSelector('#s3d .s3w.in'); assert.equal(await g.locator('#s3d .s3w strong').textContent(), 'Class 7'); await done(g); assert.ok(await home(g, 'parent')); },
  async 'during a visit the home page opens with no film, and another choice in its menu plays it'() { const g = await open(gl, { keep: { who: 'parent', cls: 7 }, in: 1 }); await g.waitForTimeout(2000); assert.ok(await home(g, 'parent')); assert.equal(await g.locator('.wh-start').count(), 0); assert.ok(!g.got.some(u => film.test(u)));
    for (const [r, t] of [['teacher', 'Teacher'], ['guest', 'Explore everything']]) { await g.selectOption('.wh-bar select >> nth=0', r); await g.waitForSelector('#s3d.film.on'); assert.ok(await home(g, r)); await g.waitForSelector('#s3d .s3w.in'); assert.equal(await g.locator('#s3d .s3w strong').textContent(), t); await done(g); } await g.click('.wh-main'); },
  async 'light is the first look, on a phone in dark mode too, and the dark look is kept once chosen'() { const g = await open(gl, { calm: 1 }), th = () => g.evaluate(() => document.documentElement.dataset.theme); assert.equal(await th(), 'light'); await g.emulateMedia({ colorScheme: 'dark' }); for (const u of ['/worksheets/', '/preboard/', '/exam-library/', '/board-decoder/', '/english/', '/ncert/', '/practice/basic-maths/']) { await g.goto(new URL(u, g.url()).href, { waitUntil: 'load' }); const c = await g.evaluate(() => { const v = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g).map(Number); return v[3] === 0 ? 255 : Math.min(...v.slice(0, 3)); }); assert.ok(c > 200, u + ' ' + c); } await g.goto(new URL('/', g.url()).href, { waitUntil: 'load' }); await g.waitForFunction(() => window.HOME); assert.equal(await th(), 'light'); await g.click('#menuBtn'); await g.click('.sd-r[role=switch]'); await g.click('.sd-x'); assert.equal(await th(), 'dark'); await g.reload({ waitUntil: 'load' }); assert.equal(await th(), 'dark'); },
  async 'on phones the name, language and buttons stand clear of each other'() {
    for (const lang of ['en', 'hi', 'gu']) for (const keep of [{ lang }, { lang, who: 'guest' }]) { const g = await open(gl, { calm: 1, keep, in: 1 });
      for (const w of [320, 360, 390, 412]) { await g.setViewportSize({ width: w, height: 740 }); const r = await g.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect(), n = document.createRange(); n.selectNodeContents(document.querySelector('.top .brand')); const b = [q('#menuBtn'), n.getBoundingClientRect(), q('#langSel'), q('#themeBtn'), q('#userBtn')].filter(x => x.width); return { gap: Math.min(...b.slice(1).map((x, i) => x.left - b[i].right)), end: b.at(-1).right, cut: document.documentElement.scrollWidth - innerWidth }; }); assert.ok(r.gap >= 3 && r.end <= w && r.cut <= 0, `${lang} ${w} ${JSON.stringify(r)}`); } await g.context().close(); }
  }
};
let bad = 0; const only = process.argv[2];
for (const [n, f] of Object.entries(tests)) { if (only && !n.includes(only)) continue; try { await f(); console.log('ok   ' + n); } catch (e) { bad++; console.log('FAIL ' + n + '\n     ' + String(e.message).slice(0, 400)); } for (const b of [gl]) for (const c of b.contexts()) await c.close(); }
await gl.close(); if (errors.length) { bad++; console.log('page errors:', [...new Set(errors)].slice(0, 5)); }
console.log(bad ? bad + ' failed' : 'All opening checks passed'); process.exit(bad ? 1 : 0);
