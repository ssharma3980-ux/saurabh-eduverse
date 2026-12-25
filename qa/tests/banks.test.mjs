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
vm.runInContext(core.match(/let qid=1;const Q=.*/)[0], ctx);
// data files that rely on the app (language packs, current affairs) may need app globals; those are checked by name only
const APP_ONLY = new Set(['data/lang.js', 'data/gk3.js', 'data/gk4.js']);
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
