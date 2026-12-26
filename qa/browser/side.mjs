// The side menu, the enquiry form (pop-up and page), the slides on the guest home page and the end of the page.
// Run: CHROME=/path/to/chromium BASE=http://127.0.0.1:8099 node qa/browser/side.mjs   (the endpoint is answered by the test; nothing is sent)
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://127.0.0.1:8099';
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] }), errors = [];
async function open(path, w = 390, h = 844, lang = 'en') {
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', reducedMotion: 'reduce' }); if (lang !== 'en') await c.addInitScript(l => { localStorage.se_lang = JSON.stringify(l); }, lang);
  const g = await c.newPage(); g.on('pageerror', e => errors.push(path + ': ' + e.message)); await g.goto(BASE + path, { waitUntil: 'load' });
  if (/^\/(\?|$)/.test(path)) await g.waitForFunction(() => window.HOME && HOME.who && !window.__seHold && document.querySelector('#app>*') && window.sideMenu); return g;
}
const fill = async (g, o = {}) => { const v = { eqPhone: '9876543210', name: 'Test', city: 'Anand', school: 'Test School', ...o }; await g.fill('#eqPhone', v.eqPhone); for (const n of ['name', 'city']) await g.fill(`.eq [name=${n}]`, v[n]); for (const n of ['topic', 'role', 'place']) await g.selectOption(`.eq select[name=${n}]`, { index: 1 }); await g.fill('.eq [name=school]', v.school); await g.check('.eq [name=agree]'); };
const tests = {
  async 'the menu opens from the header, goes a level down and back, and closes with Escape'() {
    const g = await open('/?who=guest'); await g.click('#menuBtn'); assert.deepEqual(await g.locator('.sd-g h3').allInnerTexts(), ['Students', 'Teachers', 'Parents', 'Schools', 'Explore']);
    await g.click('[data-to=cls]'); assert.equal(await g.locator('.sd-n button').count(), 12); assert.ok(await g.locator('.sd-k').evaluate(e => e === document.activeElement)); await g.click('.sd-k'); assert.ok(await g.locator('[data-to=cls]').evaluate(e => e === document.activeElement));
    await g.keyboard.press('Escape'); assert.equal(await g.locator('dialog.sd[open]').count(), 0); assert.ok(await g.locator('#menuBtn').evaluate(e => e === document.activeElement)); assert.equal(await g.locator('#menuBtn').getAttribute('aria-expanded'), 'false');
    await g.click('#menuBtn'); await g.click('[data-to=cls]'); await g.click('.sd-n button >> nth=8'); assert.match(await g.locator('#app h1').innerText(), /Class 9/); assert.equal(await g.locator('dialog.sd[open]').count(), 0);
  },
  async 'every row of the menu and every link at the end of the page leads somewhere, for every visitor'() {
    const seen = new Set(), g = await open('/?who=guest');
    const urls = () => g.evaluate(() => { const bad = [], out = []; for (const e of document.querySelectorAll('.sd-b :is(a,button),.se-foot :is(a,button)')) { const c = e.getAttribute('onclick') || '', v = /go\('(\w+)'/.exec(c)?.[1]; if (v && !V[v] && !['aura', 'eduverse', 'ncert', 'world'].includes(v)) bad.push(v); if (e.tagName === 'A' && !v) out.push(e.href); } return { bad, out }; });
    for (const q of ['?who=guest', '?who=teacher', '?who=school&c=10', '?who=school&c=12&s=pcm', '?who=exam&g=jee', '?who=exam&g=ssc', '?who=parent&c=4']) { await g.goto(BASE + '/' + q); await g.waitForFunction(() => window.sideMenu && !window.__seHold && document.querySelector('#app>*')); for (const p of ['', ...(q === '?who=guest' ? ['cls', 'res', 'quiz'] : [])]) { await g.evaluate(() => { sideShut(); sideMenu(); }); if (p) await g.click(`[data-to=${p}]`); const r = await urls(); assert.deepEqual(r.bad, [], q); r.out.forEach(u => seen.add(u)); } }
    const live = /\/(aura|aerotech|ai-stage|ncert\/class-\d)\/|^(mailto|tel):|youtube\.com/, dead = []; /* these stand only on the server, or outside the site */
    for (const u of seen) if (!live.test(u)) { const r = await g.request.get(u); if (!r.ok()) dead.push(u); } assert.deepEqual(dead, []); assert.ok(seen.size > 20);
  },
  async 'a student sees only their own part in the menu and at the end of the page'() {
    const g = await open('/?who=exam&g=jee'); await g.click('#menuBtn'); const s = await g.locator('.sd-b').innerText(), f = await g.locator('.se-foot nav').innerText(); for (const t of [s, f]) { assert.doesNotMatch(t, /Biology|Board Decoder|NIOS|Teachers|E-Class/); assert.match(t, /Physics World/); }
    const t = await open('/?who=guest'); assert.match(await t.locator('.se-foot nav').innerText(), /Schools[\s\S]*Students[\s\S]*Teachers[\s\S]*Parents[\s\S]*Explore/);
  },
  async 'the form sends only when it is complete, says so, and keeps the answers when the server cannot be reached'() {
    const g = await open('/?who=guest'), got = []; let ok = false; await g.route('**/api/school-enquiry.php', r => { got.push(r.request().postDataJSON()); return ok ? r.fulfill({ json: { ok: true } }) : r.abort(); });
    await g.evaluate(() => enquire()); assert.equal(await g.locator('.eq-go').getAttribute('aria-disabled'), 'true'); await g.click('.eq-go', { force: true }); assert.equal(got.length, 0);
    await fill(g, { eqPhone: '12345' }); assert.equal(await g.locator('.eq-go').getAttribute('aria-disabled'), 'true', 'a short number'); await g.fill('#eqPhone', '98765 43210'); assert.notEqual(await g.locator('.eq-go').getAttribute('aria-disabled'), 'true');
    await g.click('.eq-go'); await g.waitForTimeout(500); assert.equal(got.length, 1); assert.equal(await g.locator('.eq-done').count(), 0); assert.equal(await g.locator('.eq [name=city]').inputValue(), 'Anand');
    ok = true; await g.click('.eq-go'); await g.waitForSelector('.eq-done'); assert.equal(got[1].from, 'site'); assert.match(got[1].phone, /^\+91 ?9876543210$/); assert.equal(got[1].agree, true); assert.equal(got[1].school, 'Test School');
  },
  async 'the enquiry page works by itself, in Hindi too, and fits narrow phones'() {
    const g = await open('/enquire/'); await g.waitForSelector('.eq-page h1'); let sent = 0; await g.route('**/api/school-enquiry.php', r => { sent++; return r.fulfill({ json: { ok: true } }); }); await fill(g); await g.click('.eq-go'); await g.waitForSelector('.eq-done'); assert.equal(sent, 1);
    const h = await open('/enquire/', 320, 700, 'hi'); await h.waitForSelector('.eq-page h1'); assert.match(await h.locator('.eq-page h1').innerText(), /[\u0900-\u097F]/); await h.click('.lg-sw [data-l=en]'); assert.match(await h.locator('.eq-page h1').innerText(), /Saurabh/);
    for (const [p, w] of [['/enquire/', 320], ['/contact.html', 320], ['/?who=guest', 320], ['/?who=guest', 768]]) { const x = await open(p, w, 740); await x.waitForTimeout(300); assert.ok(await x.evaluate(() => document.documentElement.scrollWidth <= innerWidth), p + ' ' + w); }
  },
  async 'the slides change with the arrows and with the arrow keys'() {
    const g = await open('/?who=guest', 1366, 768), h = () => g.locator('.au h2').innerText(), a = await h(); await g.click('.au-n'); const c = await h(); assert.notEqual(c, a); await g.click('.au-p'); assert.equal(await h(), a);
    await g.focus('.au [aria-selected=true]'); await g.keyboard.press('ArrowRight'); assert.equal(await h(), c); await g.click('.au-e'); assert.equal(await g.locator('dialog.eq[open]').count(), 1);
  },
  async 'the app buttons show the steps, in the language of the site, and the round button goes up'() {
    const g = await open('/?who=guest'); await g.click('.se-app button >> nth=1'); assert.match(await g.locator('.se-how').innerText(), /Safari/); await g.click('.se-app button >> nth=0'); assert.match(await g.locator('.se-how').innerText(), /Chrome/);
    await g.evaluate(() => scrollTo(0, 1e5)); await g.waitForSelector('.sd-up.on'); await g.click('.sd-up'); await g.waitForFunction(() => scrollY < 5);
    await g.evaluate(() => setLang('hi')); assert.match(await g.locator('.se-foot h4').first().innerText(), /[\u0900-\u097F]/); await g.evaluate(() => setLang('en')); assert.equal(await g.locator('.se-foot h4').first().innerText(), 'Schools');
    const p = await open('/contact.html'); await p.click('.se-app button >> nth=0'); assert.match(await p.locator('.se-how').innerText(), /Chrome/); await p.click('.se-up'); await p.waitForFunction(() => scrollY < 5);
  },
};
let bad = 0; await Promise.all(Object.entries(tests).map(async ([n, f]) => { try { await f(); console.log('ok  ', n); } catch (e) { bad++; console.log('FAIL', n, '\n    ', String(e.message).split('\n').slice(0, 12).join('\n     ')); } }));
await b.close(); if (errors.length) { bad++; console.log('FAIL script errors\n', [...new Set(errors)].join('\n ')); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
