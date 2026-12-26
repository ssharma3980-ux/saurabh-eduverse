// The first choice and the site that follows from it. Specification: docs/VISITOR_CHOICE.md
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/who.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
const errors = [], ready = g => g.waitForFunction(() => window.HOME && HOME.who && !window.__seHold && document.querySelector('#app>*'));
async function open(path, w = 390, h = 844, lang = 'en') {
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', reducedMotion: 'reduce' }); if (lang !== 'en') await c.addInitScript(l => { localStorage.se_lang = JSON.stringify(l); }, lang);
  const g = await c.newPage(); g.on('pageerror', e => errors.push(path + ': ' + e.message)); await g.goto(BASE + path, { waitUntil: 'load' }); await ready(g); return g;
}
const state = g => g.evaluate(() => ({ view, who: store.get('who', ''), h1: document.querySelector('#app h1')?.innerText, bar: [...document.querySelectorAll('#bnav button')].map(x => x.innerText.trim()), menus: ['nav.main', '.bnav'].filter(s => { const e = document.querySelector(s); return e && getComputedStyle(e).display !== 'none'; }).length, url: location.search }));
// "10 questions", "1,340 Q" and the like; the length of one's own set or of an official paper is allowed
const COUNT = /\b\d[\d,]*\+?\s*(?:Qs?\b|MCQs?\b|questions?\b|प्रश्न)/g;
const tests = {
  async 'a first visit asks who you are and shows nothing else to choose from'() {
    const g = await open('/'), s = await state(g); assert.equal(s.menus, 0); assert.equal(await g.locator('.wh-form select[name=who] option:not([disabled])').count(), 5); assert.match(s.h1, /^Welcome to\s+Saurabh Eduverse$/);
    await g.selectOption('.wh-form [name=who]', 'school'); const box = await g.locator('.wh-form').boundingBox(); assert.ok(box.y + box.height <= 740, 'the menus and the button fit on one phone screen');
    await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).who, '', 'the class is needed');
  },
  async 'each choice gets its own home and menu'() {
    const want = { school: /Class 9/, exam: /SSC/, teacher: /classroom/i, parent: /Class 9/, guest: /look around/i }, bars = new Set(), EVERY = { school: 20, exam: 10, teacher: 17, parent: 10, guest: 46 };
    for (const [r, h] of Object.entries(want)) { const g = await open('/'); await g.selectOption('.wh-form [name=who]', r); if (/school|parent/.test(r)) await g.selectOption('.wh-form [name=c]', '9'); if (r === 'exam') await g.selectOption('.wh-form [name=g]', 'ssc'); await g.click('.wh-form .ds-btn'); await g.waitForFunction(x => document.body.dataset.who === x, r); const s = await state(g); assert.equal(s.view, 'home'); assert.match(s.h1, h); assert.equal(s.menus, 2); assert.equal(s.bar.length, 5); bars.add(s.bar.join()); assert.ok(await g.locator('.wh-door').count() <= (r === 'school' ? 9 : 6)); assert.equal(await g.locator('.wh-all .ds-tiles>*:visible').count(), EVERY[r], 'the home page of ' + r + ' shows what fits'); await g.reload(); await ready(g); assert.match((await state(g)).h1, h, 'remembered'); await g.context().close(); }
    assert.deepEqual([...bars].sort(), ['Home,Exams,Test,Quiz,More', 'Home,Practice,Progress,Games,More', 'Home,Practice,Quiz,Games,More', 'Home,Test,Quiz,Practice,More']);
  },
  async 'every visit starts with the question, the last answer is filled in, and moving about does not ask again'() {
    const g = await open('/?who=parent&c=7'), asks = p => p.locator('.wh-start').count(); assert.equal(await asks(g), 0); await g.reload(); await ready(g); assert.equal(await asks(g), 0, 'a reload is the same visit');
    await g.goto(BASE + '/about.html'); await g.goto(BASE + '/'); await ready(g); assert.equal(await asks(g), 0, 'back from another page');
    for (const path of ['/', '/index.html?app=1']) { const n = await g.context().newPage(); n.on('pageerror', e => errors.push(e.message)); await n.goto(BASE + path); await ready(n); assert.equal(await asks(n), 1); assert.equal((await state(n)).menus, 0); assert.equal(await n.locator('.wh-form [name=who]').inputValue(), 'parent'); assert.equal(await n.locator('.wh-form [name=c]').inputValue(), '7'); await n.click('.wh-form .ds-btn'); assert.equal((await state(n)).h1, 'Class 7'); assert.equal((await state(n)).menus, 2); await n.close(); }
    const d = await g.context().newPage(); await d.goto(BASE + '/?go=practice'); await ready(d); await d.waitForFunction(() => view === 'practice'); await d.click('#bnav button'); assert.equal(await asks(d), 0, 'a direct link counts as in');
    const late = await g.context().newPage(); await late.addInitScript(() => { if (!sessionStorage.se_in) sessionStorage.se_in = Date.now() - 2 * 36e5; }); await late.goto(BASE + '/'); await ready(late); assert.equal(await asks(late), 1, 'after an hour away it asks again');
  },
  async 'by touch the last answer opens the site at once; with the keyboard the button does'() {
    // a phone reports the pick as a change after a touch on the box
    const pick = (g, s, v, how) => g.evaluate(([s, v, how]) => { const e = document.querySelector(s); e.dispatchEvent(how ? new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowDown' }) : new PointerEvent('pointerdown', { bubbles: true })); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [s, v, how]);
    for (const [r, sub, h] of [['teacher', '', /classroom/i], ['guest', '', /look around/i], ['school', ['c', '9'], /Class 9/], ['parent', ['c', '4'], /Class 4/], ['exam', ['g', 'ssc'], /SSC/]]) { const g = await open('/'); await pick(g, '.wh-form [name=who]', r); if (sub) { assert.equal(await g.locator('.wh-start').count(), 1); await pick(g, `.wh-form [name=${sub[0]}]`, sub[1]); } const s = await state(g); assert.equal(s.who, r); assert.match(s.h1, h); await g.context().close(); }
    const g = await open('/'); await pick(g, '.wh-form [name=who]', 'teacher', 1); assert.equal(await g.locator('.wh-start').count(), 1); await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).who, 'teacher');
  },
  async 'the menu on the home page opens the other visitor at once, or asks only for the missing class'() {
    const g = await open('/?who=teacher'), bar = r => g.selectOption('.wh-bar select >> nth=0', r); await bar('guest'); assert.match((await state(g)).h1, /look around/i); await bar('school'); assert.equal((await state(g)).view, 'start'); assert.equal(await g.locator('.wh-form [name=who]').inputValue(), 'school'); assert.equal((await state(g)).who, 'guest', 'kept until the class is known');
    await g.selectOption('.wh-form [name=c]', '6'); await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).h1, 'Class 6'); await bar('parent'); assert.equal((await state(g)).who, 'parent'); assert.equal((await state(g)).h1, 'Class 6'); await bar('teacher'); assert.match((await state(g)).h1, /classroom/i);
  },
  async 'a school student picks a class once and practises a chapter in it'() {
    const g = await open('/?who=school'); assert.equal((await state(g)).url, ''); assert.equal(await g.locator('.wh-form [name=who]').inputValue(), 'school'); await g.selectOption('.wh-form [name=c]', '8'); await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).h1, 'Class 8'); await g.selectOption('.wh-bar .wh-sel:last-child select', '9'); assert.equal((await state(g)).h1, 'Class 9'); await g.click('.wh-main'); await g.waitForFunction(() => view === 'practice');
    await g.click('.ds-subj [data-s="Science"]'); await g.waitForFunction(() => view === 'cls'); assert.equal((await state(g)).url, '?go=cls&c=9&s=Science'); await g.click('.ds-chs .ds-btn'); await g.waitForFunction(() => view === 'quiz' && quiz.items.every(x => (x.q || x).cls === 'Class 9' || !(x.q || x).cls));
  },
  async 'JEE, NEET and CA Foundation stand under both school student and competitive exam'() {
    for (const [k, n] of [['jee', 'JEE'], ['neet', 'NEET'], ['ca', 'CA Foundation']]) {
      const g = await open('/'); await g.selectOption('.wh-form [name=who]', 'school'); await g.selectOption('.wh-form [name=c]', k); await g.click('.wh-form .ds-btn'); await g.waitForFunction(() => view === 'home' && document.body.dataset.who === 'school'); assert.equal((await state(g)).h1, n); await g.reload(); await ready(g); assert.equal((await state(g)).h1, n, 'remembered');
      assert.deepEqual(await g.$$eval('.wh-bar select >> nth=0 >> option', o => o.map(x => x.text)).catch(() => g.evaluate(() => [...document.querySelector('.wh-bar select').options].map(o => o.text))), ['School student', 'Competitive exam', 'Teacher', 'Parent', 'Guest']);
      await g.locator('.wh-ex .ds-btn').last().click(); await g.waitForFunction(() => view === 'quiz' && quiz.items.length > 0, null, { timeout: 15000 }); await g.evaluate(() => { quiz = null; go('home'); });
      await g.selectOption('.wh-bar .wh-sel:last-child select', '10'); assert.equal((await state(g)).h1, 'Class 10'); await g.selectOption('.wh-bar .wh-sel:last-child select', k); assert.equal((await state(g)).h1, n);
      await g.selectOption('.wh-bar select >> nth=0', 'exam'); await g.waitForFunction(() => document.body.dataset.who === 'exam'); assert.ok(await g.evaluate(k => [...document.querySelectorAll('.wh-bar option,.wh-form [name=g] option')].some(o => o.value === k), k)); await g.context().close(); }
  },
  async 'Class 11 and 12 ask for the stream, and Science for PCM or PCB'() {
    const g = await open('/'), f = n => `.wh-form [name=${n}]`, opts = n => g.$$eval(f(n) + ' option:not([disabled])', o => o.map(x => x.value));
    await g.selectOption(f('who'), 'school'); await g.selectOption(f('c'), '10'); assert.equal(await g.locator(f('t')).count(), 0, 'no stream below Class 11'); await g.selectOption(f('c'), '11'); assert.deepEqual(await opts('t'), ['sci', 'com', 'arts']); 
    await g.selectOption(f('t'), 'com'); assert.equal(await g.locator('.wh-4 select').count(), 0); await g.selectOption(f('t'), 'sci'); assert.deepEqual(await g.$$eval('.wh-4 option:not([disabled])', o => o.map(x => x.value)), ['pcm', 'pcb']); await g.selectOption('.wh-4 select', 'pcb');
    const box = await g.locator('.wh-form').boundingBox(); assert.ok(box.y + box.height <= 740, 'four menus and the button fit on one phone screen');
    await g.click('.wh-form .ds-btn'); assert.equal((await state(g)).h1.replace(/\s+/g, ' '), 'Class 11, Science (PCB)'); await g.reload(); await ready(g); assert.match((await state(g)).h1, /PCB/, 'remembered'); await g.selectOption('.wh-bar .wh-sel:last-child select', 'com'); assert.match((await state(g)).h1, /Commerce/);
    const n = await open('/'); await n.selectOption(f('who'), 'school'); await n.selectOption(f('c'), '12'); await n.click('.wh-form .ds-btn'); assert.equal(await n.locator('.wh-start').count(), 1, 'the stream is needed');
  },
  async 'each class, stream and exam sees only its own subjects and exams'() {
    // [choice, words that must be there, words that must not]
    const rows = [[{ who: 'exam', goal: 'jee' }, /JEE/, /NEET|Biology|Board Decoder|Class 10\b|SSC|UPSC|CA Foundation|Accountancy/], [{ who: 'school', sg: 'jee' }, /JEE/, /NEET|Biology|Board Decoder|SSC|UPSC|CA Foundation/], [{ who: 'exam', goal: 'neet' }, /NEET/, /JEE|Mathematics|Board Decoder|Class 10\b|SSC|UPSC|CA Foundation/],
      [{ who: 'school', cls: 11, st: 'pcm' }, /JEE/, /NEET|Biology|Board Decoder|Class 10\b|SSC|CA Foundation|Accountancy/], [{ who: 'school', cls: 12, st: 'pcb' }, /NEET/, /JEE|Mathematics|Board Decoder|Class 10\b|SSC|CA Foundation|Accountancy/], [{ who: 'school', cls: 12, st: 'com' }, /Accountancy/, /JEE|NEET|Physics|Biology|Board Decoder|Class 10\b/], [{ who: 'school', cls: 11, st: 'arts' }, /Economics/, /JEE|NEET|Physics|Accountancy|CA Foundation|Board Decoder|Class 10\b/], [{ who: 'school', cls: 10 }, /Science/, /JEE|NEET|CA Foundation|Accountancy/]];
    const g = await open('/?who=guest'); await g.evaluate(() => loadBanks());
    for (const [k, yes, no] of rows) { let all = ''; for (const v of ['home', 'exams', 'practice', 'test', 'live', 'games', ...(k.cls === 10 ? [] : ['tseries']), 'library', 'more']) { const t = await g.evaluate(async ([k, v]) => { for (const x of ['goal', 'sg', 'cls', 'st', 'ex']) store.set(x, k[x] ?? ''); store.set('who', k.who); go('home'); if (v !== 'home') go(v); await new Promise(r => setTimeout(r, 60)); const a = document.querySelector('#app').cloneNode(true); document.querySelectorAll('#app :is(.wh-bar)').length && a.querySelectorAll('.wh-bar').forEach(e => e.remove()); return a.innerText + [...a.querySelectorAll('option')].map(o => o.text).join('\n'); }, [k, v]); all += t; const m = t.match(new RegExp('.{0,40}(' + no.source + ').{0,20}')); assert.ok(!m, JSON.stringify(k) + ' ' + v + ': ' + m?.[0]); } assert.match(all, yes, JSON.stringify(k)); }
  },
  async 'an exam chosen on an earlier visit does not follow a school class: no UPSC, NDA, SSC or bank exam for Classes 1 to 12'() {
    const g = await open('/?who=guest'), not = /UPSC|NDA|CDS|SSC|RRB|IBPS|SBI|CTET|\bCAT\b|GATE/; await g.evaluate(() => loadBanks());
    for (const who of ['school', 'parent']) for (const old of ['upsc', 'defence', 'ssc', '']) for (let c = 1; c <= 12; c++) for (const st of c > 10 ? ['', 'pcm', 'pcb', 'com', 'arts'] : ['']) for (const v of ['exams', 'practice', 'test', 'tseries']) {
      const t = await g.evaluate(([who, old, c, st, v]) => { const o = { who, goal: old, sg: '', cls: c, st, ex: '' }; for (const x in o) store.set(x, o[x]); go(v); return document.querySelector('#app').innerText; }, [who, old, c, st, v]); const m = t.match(new RegExp('.{0,30}(' + not.source + ').{0,20}')); assert.ok(!m, [who, old, c, st, v, m?.[0]].join(' ')); }
  },
  async 'games, worksheets and the exam library follow the choice too, with a way to see everything'() {
    const seen = async (k, path) => { const c = await b.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' }); await c.addInitScript(k => { for (const [a, v] of Object.entries(k)) localStorage['se_' + a] = JSON.stringify(v); }, k); const g = await c.newPage(); g.on('pageerror', e => errors.push(path + ': ' + e.message)); await g.goto(BASE + path, { waitUntil: 'load' }); await g.waitForTimeout(900); const t = await g.evaluate(() => document.querySelector('main,body').innerText), all = await g.locator('.se-all').count(); await c.close(); return { t, all }; };
    const jee = { who: 'exam', goal: 'jee' };
    for (const p of ['/games/', '/worksheets/', '/exam-library/']) { const j = await seen(jee, p); assert.ok(!/NEET(?! Chemistry covers)|Biology Lab|Board Decoder|SSC/.test(j.t), p + ' ' + j.t.match(/.{0,30}(NEET(?! Chemistry covers)|Biology Lab|Board Decoder|SSC).{0,30}/)?.[0]); assert.equal(j.all, 1, p); const e = await seen(jee, p + '?all=1'), u = await seen({ who: 'guest' }, p); assert.match(e.t, /NEET|Class 10\b|Biology/, p + ' with everything'); assert.equal(u.all, 0, p); }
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
    for (const [u, v] of [['?go=practice', 'practice'], ['?go=cls&c=7', 'cls'], ['?go=exams', 'exams'], ['?go=live', 'live'], ['?go=more', 'more']]) { const g = await open('/' + u), s = await state(g); assert.equal(s.view, v); assert.equal(s.menus, 2); assert.equal(s.who, ''); await g.context().close(); }
    const g = await open('/?who=%3Cimg%3E'); assert.equal((await state(g)).who, '');
  },
  async 'a guest sees everything; the others see only what fits and can switch to guest'() {
    const g = await open('/?who=guest', 1366, 768), want = ['aura', 'live', 'games', 'news', 'compete', 'english', 'kaushal', 'langhub', 'nios', 'faith', 'library', 'physics', 'biology', 'practice', 'test', 'exams', 'tseries', 'progress', 'achieve', 'ncert', 'eduverse'];
    const links = ['world/', 'board-decoder/', 'upsc/', 'upsc/practice.html', 'eclass/', 'lab/', 'mypath/', 'exam-library/', 'worksheets/', 'preboard/', 'tests/', 'sports-quiz/', 'personality/', 'aerotech/', 'apps/xray-mirror/', 'ai-learning-lab/', 'space-mission/', 'articles/', 'competition/mega-quiz.html', 'practice/basic-maths/', 'practice/basic-science/', 'practice/3d-shapes/', 'practice/class10-maths-book/'];
    for (const r of ['guest']) for (const v of ['home', 'more', 'all']) { const miss = await g.evaluate(([r, v, want, links]) => { store.set('who', r); store.set('cls', 8); store.set('goal', 'ssc'); go(v); const seen = s => { const e = document.querySelector('#app .ds-tiles ' + s); return e && e.getClientRects().length > 0; }; const chips = document.querySelectorAll('#app .ds-chips>*').length; return [...want.filter(x => !seen(`[onclick="go('${x}')"]`)), ...links.filter(x => !seen(`a[href="${x}"]`)), ...(chips < 12 + MOCKS.length + 16 ? ['classes, mocks, exams or papers'] : []), ...['Home', 'Practice', 'Test', 'Exams', 'Live quiz', 'Games', 'NCERT', 'AURA', 'English', 'Eduverse Test', 'More'].filter(t => ![...document.querySelectorAll('nav.main button')].some(b => b.innerText.trim() === t))]; }, [r, v, want, links]); assert.deepEqual(miss, [], r + ' ' + v); }
    assert.deepEqual(await g.evaluate(() => { store.set('who', 'school'); store.set('cls', 9); store.set('sg', ''); go('home'); return ['practice', 'test', 'live', 'games', 'exams', 'eduverse', 'aura', 'english'].filter(x => !document.querySelector(`.wh-door[onclick="go('${x}')"]`)); }), [], 'the old menu stands on the school page');
    for (const [r, no] of [['school', ['worksheets/', 'eclass/', 'upsc/']], ['exam', ['games/', 'eclass/', 'mypath/']], ['teacher', ['mypath/', 'upsc/']], ['parent', ['eclass/', 'upsc/']]]) for (const v of ['home', 'more', 'all']) assert.deepEqual(await g.evaluate(([r, v, no]) => { store.set('who', r); go(v); return no.filter(x => document.querySelector(`#app a[href="${x}"]`) && !(false)); }, [r, v, no]), [], r + ' ' + v);
    await g.evaluate(() => { store.set('who', 'parent'); go('more'); }); await g.click('#app .ds-note .ds-link'); assert.equal((await state(g)).who, 'guest');
    for (const w of [1024, 1100, 1366, 1500, 1920]) { await g.setViewportSize({ width: w, height: 800 }); assert.ok(await g.evaluate(() => { const n = document.querySelector('nav.main'); return n.scrollWidth <= n.clientWidth + 1; }), 'the whole menu fits at ' + w); }
    await g.evaluate(() => go('home')); await g.click('#app .ds-tiles [onclick^="openDaily"]'); await g.waitForFunction(() => view === 'quiz' && quiz.daily, null, { timeout: 15000 });
  },
  async 'AURA stands right under the main card on every home page and opens the AI teacher'() {
    const g = await open('/?who=guest'); for (const lang of ['en', 'hi']) for (const r of ['school', 'exam', 'teacher', 'parent', 'guest']) for (const goal of ['ssc', 'jee', 'upsc', 'psc']) {
      const a = await g.evaluate(([l, r, goal]) => { store.set('lang', l); store.set('who', r); store.set('cls', 9); store.set('goal', goal); store.set('sg', ''); go('home'); const x = [...document.querySelectorAll('#app .ds-top .wh-aura')], f = x[0]?.closest('.wh-doors').children; return { n: x.length, at: f ? [...f].findIndex(e => e === x[0]) : -1, main: !!f?.[0].classList.contains('wh-main'), t: x[0]?.innerText || '' }; }, [lang, r, goal]);
      assert.equal(a.n, 1, r + ' ' + goal); assert.equal(a.at, a.main ? 1 : 0, r + ' ' + goal); assert.match(a.t, /AURA/); }
    await g.route('**/aura/**', x => x.fulfill({ contentType: 'text/html', body: '<title>AURA</title>' })); await g.evaluate(() => go('home')); await g.click('#app .wh-aura'); await g.waitForURL(/\/aura\//);
  },
  async 'every section stays reachable, and every door leads somewhere'() {
    const g = await open('/?who=guest'); await g.evaluate(() => go('all')); assert.ok(await g.locator('.ds-tiles>*').count() >= 46);
    for (const r of ['school', 'exam', 'teacher', 'parent', 'guest']) { const bad = await g.evaluate(r => { store.set('who', r); store.set('cls', 10); store.set('goal', 'jee'); const out = []; for (const v of ['home', 'more']) { go(v); for (const e of document.querySelectorAll('#app [onclick^="go("]')) { const x = e.getAttribute('onclick').match(/go\('(\w+)'/)?.[1]; if (x && !V[x] && !['aura', 'eduverse', 'ncert', 'world'].includes(x)) out.push(r + ' ' + x); } if (document.querySelector('#app').innerText.includes('undefined')) out.push(r + ' undefined on ' + v); } return out; }, r); assert.deepEqual(bad, []); }
  },
  async 'no question counts on the home, menu, class and practice pages'() {
    for (const lang of ['en', 'hi']) { const g = await open('/?go=start', 390, 844, lang), out = [];
      for (const js of ["go('start')", "go('all')", ...['school', 'exam', 'teacher', 'parent', 'guest'].flatMap(r => [`store.set('who','${r}');store.set('cls',9);store.set('goal','ssc');go('home')`, "go('more')", "go('practice')"]), 'openClass(9)', "openClass(9,'Science')", "go('games')", "go('live')", "go('physics')", "go('biology')", "go('kaushal')"]) { await g.evaluate(js); await g.waitForTimeout(150); const t = await g.evaluate(() => { document.querySelectorAll('#app details').forEach(d => { d.open = true; }); return document.querySelector('#app').innerText + [...document.querySelectorAll('#app select:not([id*="num" i]) option')].map(o => o.text).join('\n'); }); const m = (t.match(COUNT) || []).filter(x => !/^(5|10|15|20|25|30|40|50)\s/.test(x)); if (m.length) out.push(js + ': ' + m.slice(0, 4)); }
      assert.deepEqual(out, [], lang); await g.context().close(); }
  },
  async 'Hindi and Gujarati choices read in their own language'() { assert.match((await state(await open('/', 390, 844, 'hi'))).h1, /[\u0900-\u097F]/); assert.match((await state(await open('/', 390, 844, 'gu'))).h1, /[\u0A80-\u0AFF]/); },
};
let bad = 0; await Promise.all(Object.entries(tests).map(async ([n, f]) => { try { await f(); console.log('ok  ', n); } catch (e) { bad++; console.log('FAIL', n, '\n    ', String(e.message).split('\n').slice(0, 14).join('\n     ')); } }));
await b.close(); if (errors.length) { bad++; console.log('FAIL script errors\n', [...new Set(errors)].join('\n ')); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
