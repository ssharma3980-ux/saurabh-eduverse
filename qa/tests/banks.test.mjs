// Loads every question bank that index.html lists, in the browser's own order and global scope,
// and checks that each bank loads, reaches the app and holds well-formed questions.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html'), core = read('assets/app/core.js');
const banks = [...html.match(/window\.BANKS=\[(.*?)\]/)[1].matchAll(/"([^"?]+)[^"]*"/g)].map(m => m[1]);
const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} }, setTimeout() {}, localStorage: { getItem: () => null, setItem() {} } });
vm.runInContext('var window=globalThis,self=globalThis,document={addEventListener(){},querySelector(){return null},getElementById(){return null},createElement(){return {style:{}}},head:{appendChild(){}}};', ctx);
vm.runInContext(html.match(/let SEED=\[\].*?;/)[0], ctx);
// files that call the app's own drawing helpers are covered by the browser test (qa/browser/smoke.mjs)
const APP_ONLY = new Set(['data/core.js', 'data/lang.js', 'data/gk3.js', 'data/gk4.js']);
const failed = [];
for (const f of banks) {
  if (APP_ONLY.has(f)) continue;
  if (!fs.existsSync(path.join(root, f))) { failed.push(f + ': missing'); continue; }
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { failed.push(f + ': ' + e.message); }
}
test('every listed bank loads without an error', () => assert.deepEqual(failed, []));

const inBanks = new Set();
for (const f of banks) if (fs.existsSync(path.join(root, f))) for (const m of read(f).matchAll(/(?:^|[;\n])\s*(?:const |let |var |window\.)?(SEED[A-Z0-9_]*)\s*=/g)) inBanks.add(m[1]);
test('every bank a file defines is read by the app', () => {
  const qs = core.match(/ qs:\(\)=>.*/)[0];
  assert.deepEqual([...inBanks].filter(n => !new RegExp('\\b' + n + '\\b').test(qs)), []);
});

const all = [];
for (const n of inBanks) for (const q of vm.runInContext(`typeof ${n}==='undefined'?[]:${n}`, ctx)) all.push([n, q]);
test('questions have text, options, a valid answer and no repeated id with a different question', () => {
  const bad = [], ids = new Map();
  for (const [n, q] of all) {
    if (!q.id || !q.q || !Array.isArray(q.o) || q.o.length < 2 || !Number.isInteger(q.a) || q.a < 0 || q.a >= q.o.length) bad.push(n + ' ' + q.id);
    if (ids.has(q.id) && ids.get(q.id) !== q.q) bad.push('duplicate id ' + q.id);
    ids.set(q.id, q.q);
  }
  assert.deepEqual(bad.slice(0, 20), [], bad.length + ' bad of ' + all.length);
  assert.ok(all.length > 10000, 'only ' + all.length + ' questions');
});

// ---- answers: things a script can recompute, so a wrong key cannot slip in unnoticed ----
const everyQ = [...inBanks].flatMap(n => { try { const a = vm.runInContext(n, ctx); return Array.isArray(a) ? a : []; } catch { return []; } }).filter(q => q && Array.isArray(q.o));
const plain = x => String(x ?? '').replace(/<[^>]+>/g, '').replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();
const asNum = x => { const m = plain(x).replace(/,(?=\d)/g, '').match(/^\(?(-?\d+(?:\.\d+)?)(?:\/(\d+))?\)?$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : null; };
test('simple sums have the right answer marked', () => {
  const wrong = []; let checked = 0;
  for (const q of everyQ) {
    if (/<su[pb]/.test(q.q) || /[⁰¹²³⁴-⁹]/.test(q.q)) continue;
    const m = plain(q.q).replace(/,(?=\d)/g, '').match(/^(?:what is |find |evaluate |the value of |calculate |add: ?|subtract: ?)?\(?(-?\d+(?:\.\d+)?(?:\/\d+)?)\)? ?([+×x*÷-]) ?\(?(-?\d+(?:\.\d+)?(?:\/\d+)?)\)? ?(?:is|=)?[ :?.=_]*$/i);
    if (!m) continue;
    const [a, b, k] = [asNum(m[1]), asNum(m[3]), asNum(q.o[q.a])];
    if (a === null || b === null || k === null) continue;
    const v = { '+': a + b, '-': a - b, '×': a * b, x: a * b, '*': a * b, '÷': a / b }[m[2]];
    checked++;
    if (Math.abs(v - k) > 1e-6 * Math.max(1, Math.abs(v))) wrong.push(`${q.id}: ${plain(q.q)} marked ${plain(q.o[q.a])}`);
  }
  assert.ok(checked > 200, 'sums checked: ' + checked);
  assert.deepEqual(wrong, []);
});
test('no question offers the marked answer twice', () => {
  assert.deepEqual(everyQ.filter(q => !q.nvt && !/<img|<svg/.test(q.o.join('')) && q.o.filter(x => String(x).trim() === String(q.o[q.a]).trim()).length > 1).map(q => q.id), []);
});
test('questions that ask which tool, pair or kind are not answered with bare numbers', () => {
  const words = /which (instrument|tool)|co-?prime|angle of \d+° is an?:|bar represents the/i;
  assert.deepEqual(everyQ.filter(q => words.test(plain(q.q)) && q.o.every(o => /^\d+$/.test(plain(o)))).map(q => q.id), []);
});
