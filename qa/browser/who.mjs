// The first choice and the site that follows from it. Specification: docs/VISITOR_CHOICE.md
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/who.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
const errors = [], ready = g => g.waitForFunction(() => window.HOME && HOME.who && !window.__seHold && document.querySelector('#app>*'));
async function open(path, w = 390, h = 844, lang = 'en') {
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); if (lang !== 'en') await c.addInitScript(l => { localStorage.se_lang = JSON.stringify(l); }, lang);
  const g = await c.newPage(); g.on('pageerror', e => errors.push(path + ': ' + e.message)); await g.goto(BASE + path, { waitUntil: 'load' }); await ready(g); return g;
}
const state = g => g.evaluate(() => ({ view, who: store.get('who', ''), h1: document.querySelector('#app h1')?.innerText, bar: [...document.querySelectorAll('#bnav button')].map(x => x.innerText.trim()), menus: ['nav.main', '.bnav'].filter(s => { const e = document.querySelector(s); return e && getComputedStyle(e).display !== 'none'; }).length, url: location.search }));
// "10 questions", "1,340 Q" and the like; the length of one's own set or of an official paper is allowed
const COUNT = /\b\d[\d,]*\+?\s*(?:Qs?\b|MCQs?\b|questions?\b|प्रश्न)/g;
const tests = {
  async 'a first visit asks who you are and shows nothing else to choose from'() {
    const g = await open('/'), s = await state(g); assert.equal(s.menus, 0); assert.equal(await g.locator('.wh-form select[name=who] option:not([disabled])').count(), 5); assert.match(s.h1, /How will you use/);
    await g.selectOption('.wh-form [name=who]', 'school'); const box = await g.locator('.wh-form').boundingBox(); assert.ok(box.y + box.height <= 740, 'the menus and the button fit on one phone screen');
    await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).who, '', 'the class is needed');
  },
  async 'each choice gets its own home and menu'() {
    const want = { school: /Class 9/, exam: /SSC/, teacher: /classroom/i, parent: /Class 9/, guest: /look around/i }, bars = new Set();
    for (const [r, h] of Object.entries(want)) { const g = await open('/'); await g.selectOption('.wh-form [name=who]', r); if (/school|parent/.test(r)) await g.selectOption('.wh-form [name=c]', '9'); if (r === 'exam') await g.selectOption('.wh-form [name=g]', 'ssc'); await g.click('.wh-form .ds-btn'); await g.waitForFunction(x => document.body.dataset.who === x, r); const s = await state(g); assert.equal(s.view, 'home'); assert.match(s.h1, h); assert.equal(s.menus, 1); assert.equal(s.bar.length, 5); bars.add(s.bar.join()); assert.ok(await g.locator('.wh-door').count() <= 5); await g.reload(); await ready(g); assert.match((await state(g)).h1, h, 'remembered'); await g.context().close(); }
    assert.equal(bars.size, 5);
  },
  async 'a school student picks a class once and practises a chapter in it'() {
    const g = await open('/?who=school'); assert.equal((await state(g)).url, ''); assert.equal(await g.locator('.wh-form [name=who]').inputValue(), 'school'); await g.selectOption('.wh-form [name=c]', '8'); await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).h1, 'Class 8'); await g.selectOption('.wh-bar .wh-sel:last-child select', '9'); assert.equal((await state(g)).h1, 'Class 9'); await g.click('.wh-main'); await g.waitForFunction(() => view === 'practice');
    await g.click('.ds-subj [data-s="Science"]'); await g.waitForFunction(() => view === 'cls'); assert.equal((await state(g)).url, '?go=cls&c=9&s=Science'); await g.click('.ds-chs .ds-btn'); await g.waitForFunction(() => view === 'quiz' && quiz.items.every(x => (x.q || x).cls === 'Class 9' || !(x.q || x).cls));
  },
  async 'an exam student picks an exam and starts its practice and its mock'() {
    const g = await open('/?who=exam&g=jee'), goals = await g.evaluate(() => [...document.querySelectorAll('.wh-bar .wh-sel:last-child option')].map(o => o.value).filter(v => v !== 'other')); assert.ok(goals.length >= 12);
    // every exam named on a goal page has questions behind it
    for (const k of goals) { await g.selectOption('.wh-bar .wh-sel:last-child select', k); assert.equal(await g.evaluate(() => store.get('goal', '')), k); const bad = await g.evaluate(async () => { await loadBanks(); return [...document.querySelectorAll('.wh-ex option,.wh-ex [data-e]')].map(e => e.dataset.e || e.value).filter(e => !db.qs().some(q => q.cls === e)); }); assert.deepEqual(bad, []); }
    await g.evaluate(() => chooseGoal('ssc')); await g.selectOption('.wh-ex select', 'SSC CHSL'); assert.equal(await g.locator('.wh-ex .ds-btn').first().getAttribute('data-e'), 'SSC CHSL'); await g.locator('.wh-ex .ds-btn.alt').first().click(); await g.waitForFunction(() => view === 'quiz' && quiz.items.length > 0, null, { timeout: 15000 });
    await g.evaluate(() => { quiz = null; go('home'); }); await g.locator('.wh-ex .ds-btn:not(.alt)').first().click(); await g.waitForFunction(() => view === 'exmock');
  },
  async 'the choice can be changed from the page, the footer and the account menu'() {
    const g = await open('/?who=teacher'); await g.selectOption('.wh-bar .wh-sel:last-child select', '7'); await g.waitForFunction(() => view === 'cls'); assert.equal((await state(g)).h1, 'Class 7'); await g.evaluate(() => go('home')); await g.selectOption('.wh-bar select >> nth=0', 'guest'); assert.equal((await state(g)).who, 'guest'); await g.click('.ftwho'); await g.waitForFunction(() => view === 'start'); assert.equal(await g.locator('.wh-form [name=who]').inputValue(), 'guest');
  },
  async 'links still open for someone who has not chosen, with the full menu'() {
    for (const [u, v] of [['?go=practice', 'practice'], ['?go=cls&c=7', 'cls'], ['?go=exams', 'exams'], ['?go=live', 'live'], ['?go=more', 'more']]) { const g = await open('/' + u), s = await state(g); assert.equal(s.view, v); assert.equal(s.menus, 1); assert.equal(s.who, ''); await g.context().close(); }
    const g = await open('/?who=%3Cimg%3E'); assert.equal((await state(g)).who, '');
  },
  async 'every section stays reachable, and every door leads somewhere'() {
    const g = await open('/?who=guest'); await g.evaluate(() => go('all')); assert.ok(await g.locator('.ds-tiles>*').count() >= 38);
    for (const r of ['school', 'exam', 'teacher', 'parent', 'guest']) { const bad = await g.evaluate(r => { store.set('who', r); store.set('cls', 10); store.set('goal', 'jee'); const out = []; for (const v of ['home', 'more']) { go(v); for (const e of document.querySelectorAll('#app [onclick^="go("]')) { const x = e.getAttribute('onclick').match(/go\('(\w+)'/)?.[1]; if (x && !V[x] && !['aura', 'eduverse', 'ncert', 'world'].includes(x)) out.push(r + ' ' + x); } if (document.querySelector('#app').innerText.includes('undefined')) out.push(r + ' undefined on ' + v); } return out; }, r); assert.deepEqual(bad, []); }
  },
  async 'no question counts on the home, menu, class and practice pages'() {
    for (const lang of ['en', 'hi']) { const g = await open('/', 390, 844, lang), out = [];
      for (const js of ["go('start')", "go('all')", ...['school', 'exam', 'teacher', 'parent', 'guest'].flatMap(r => [`store.set('who','${r}');store.set('cls',9);store.set('goal','ssc');go('home')`, "go('more')", "go('practice')"]), 'openClass(9)', "openClass(9,'Science')", "go('games')", "go('live')", "go('physics')", "go('biology')", "go('kaushal')"]) { await g.evaluate(js); await g.waitForTimeout(150); const t = await g.evaluate(() => { document.querySelectorAll('#app details').forEach(d => { d.open = true; }); return document.querySelector('#app').innerText + [...document.querySelectorAll('#app select:not([id*="num" i]) option')].map(o => o.text).join('\n'); }); const m = (t.match(COUNT) || []).filter(x => !/^(5|10|15|20|25|30|40|50)\s/.test(x)); if (m.length) out.push(js + ': ' + m.slice(0, 4)); }
      assert.deepEqual(out, [], lang); await g.context().close(); }
  },
  async 'Hindi and Gujarati choices read in their own language'() { assert.match((await state(await open('/', 390, 844, 'hi'))).h1, /[\u0900-\u097F]/); assert.match((await state(await open('/', 390, 844, 'gu'))).h1, /[\u0A80-\u0AFF]/); },
};
let bad = 0; await Promise.all(Object.entries(tests).map(async ([n, f]) => { try { await f(); console.log('ok  ', n); } catch (e) { bad++; console.log('FAIL', n, '\n    ', String(e.message).split('\n').slice(0, 14).join('\n     ')); } }));
await b.close(); if (errors.length) { bad++; console.log('FAIL script errors\n', [...new Set(errors)].join('\n ')); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
