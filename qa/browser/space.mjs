// Space Mission: every world opens, the numbers agree with physics, and the questions work in both languages.
// Usage: BASE=http://127.0.0.1:8099 CHROME=/path/to/chrome node qa/browser/space.mjs
import { chromium } from 'playwright'; import assert from 'node:assert/strict'; import { BODIES, PLANETS, QUIZ } from '../../space-mission/data.js';
const BASE = process.env.BASE || 'http://127.0.0.1:8099';
// Facts: gravity follows from size and mass, and orbit times follow Kepler's third law
const M = { Sun: 1.989e30, Mercury: 3.301e23, Venus: 4.867e24, Earth: 5.972e24, Moon: 7.342e22, Mars: 6.417e23, Jupiter: 1.898e27, Saturn: 5.683e26, Uranus: 8.681e25, Neptune: 1.024e26 };
for (const n in M) { const r = BODIES[n].d * 500, g = 6.674e-11 * M[n] / r / r; assert.ok(Math.abs(g / BODIES[n].g - 1) < .09, n + ' gravity ' + g); }
for (const n of PLANETS) assert.ok(Math.abs(365.25 * BODIES[n].au ** 1.5 / BODIES[n].year - 1) < .01, n + ' year');
for (const q of QUIZ) { assert.equal(q[1].length, 4); assert.equal(new Set(q[1].map(String)).size, 4); assert.ok(BODIES[q[3]]); }
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), errs = [];
try {
  const g = await b.newPage({ viewport: { width: 390, height: 844 } }); g.on('pageerror', e => errs.push(e.message));
  await g.goto(BASE + '/space-mission/#Mars'); await g.waitForSelector('.stage.on'); assert.equal(await g.innerText('#name'), 'Mars');
  for (const n in BODIES) { await g.evaluate(x => document.querySelector(`#worlds [data-b="${x}"]`).click(), n); assert.equal(await g.innerText('#name'), BODIES[n].n[0]); assert.ok(!/NaN|undefined/.test(await g.innerText('.info')), n); }
  await g.evaluate(() => SPACE.pick('Moon')); assert.match(await g.innerText('#weigh'), /65 N here, 392 N/); assert.match(await g.innerText('#dropout'), /3\.51 s here and 1\.43 s/);
  await g.evaluate(() => { document.querySelector('[data-v=sizes]').click(); document.querySelector('#lang').click(); }); assert.equal(await g.innerText('#name'), 'चंद्रमा');
  for (let i = 0; i < 5; i++) { await g.evaluate(() => { document.querySelector('#qopts button[data-o="0"]').click(); document.querySelector('#qnext').click(); }); } assert.match(await g.innerText('#qtext'), /5 में से 5/);
  assert.equal(await g.evaluate(() => [...document.querySelectorAll('.b,#worlds button,#qopts button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).length), 0);
  assert.ok(await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); assert.deepEqual(errs, []); console.log('space page: all passed');
} finally { await b.close(); }
