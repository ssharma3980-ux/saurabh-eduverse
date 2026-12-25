import test, { before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { startPhp } from './helpers/php.mjs';

let S; const sha = s => createHash('sha256').update(s).digest('hex');
const f = n => join(S.data, n);
before(async () => { S = await startPhp(); });
after(() => S.stop());
beforeEach(() => { for (const n of readdirSync(S.data)) rmSync(f(n), { recursive: true }); });
const read = (pin, q = '', h = {}) => fetch(S.base + '/api/quiz-results.php' + q, { headers: { ...(pin ? { 'X-Admin-PIN': pin } : {}), ...h } });
const send = b => fetch(S.base + '/api/quiz-results.php', { method: 'POST', body: JSON.stringify(b) });
const admin = (b, h = {}) => fetch(S.base + '/api/admin-check.php', { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(b) });
const rows = () => readFileSync(f('quiz-results.jsonl'), 'utf8').trim().split('\n').map(x => JSON.parse(x));

test('results stay closed until an admin PIN is set on the server', async () => {
  const r = await read('anything'); assert.equal(r.status, 503); assert.equal((await r.json()).error, 'not_set');
});
test('no PIN hash is kept in the public code', () => {
  for (const n of ['api/quiz-results.php', 'api/admin-check.php', 'assets/app/core.js'])
    assert.doesNotMatch(readFileSync(new URL('../../' + n, import.meta.url), 'utf8'), /PIN_HASH\s*=\s*['"][a-f0-9]{64}/, n);
});
test('a hash that was published in the repository is refused even if it is on the server', async () => {
  writeFileSync(f('admin.pin'), 'af7b703f4db6a0aba5c8bfd78f267e9f94fa4b6f2a1c1ab8ec8ca8215769cc8d');
  assert.equal((await read('x')).status, 503);
});
test('an older sha256 PIN file still works, and a wrong PIN is refused', async () => {
  writeFileSync(f('admin.pin'), sha('old-pin-77'));
  assert.equal((await read('wrong')).status, 403); assert.equal((await read('old-pin-77')).status, 200);
});
test('eight wrong PINs lock further tries', async () => {
  writeFileSync(f('admin.pin'), sha('old-pin-77'));
  for (let i = 0; i < 8; i++) assert.equal((await read('bad' + i)).status, 403);
  assert.equal((await read('old-pin-77')).status, 429);
});
test('the owner sets a PIN with a one-time setup code, which then stops working', async () => {
  assert.equal((await admin({ action: 'set', code: 'nope', pin: 'New-Pass-1' })).status, 403);
  writeFileSync(f('admin-setup.txt'), 'one-time-code-123456\n');
  assert.equal((await admin({ action: 'set', code: 'one-time-code-123456', pin: '1234' })).status, 422);
  assert.equal((await admin({ action: 'set', code: 'one-time-code-123456', pin: 'New-Pass-1' })).status, 200);
  assert.ok(!existsSync(f('admin-setup.txt')));
  assert.match(readFileSync(f('admin.pin'), 'utf8'), /^\$/);
  assert.equal((await read('New-Pass-1')).status, 200);
  assert.equal((await admin({ action: 'check' }, { 'X-Admin-PIN': 'New-Pass-1' })).status, 200);
  assert.equal((await admin({ action: 'check' }, { 'X-Admin-PIN': 'other' })).status, 403);
  assert.equal((await admin({ action: 'set', code: 'one-time-code-123456', pin: 'Another-Pass-2' })).status, 403);
  assert.equal((await admin({ action: 'set', pin: 'Another-Pass-2' }, { 'X-Admin-PIN': 'New-Pass-1' })).status, 200);
  assert.equal((await read('Another-Pass-2')).status, 200);
});
test('impossible scores are brought into range', async () => {
  assert.equal((await send({ quiz: 'Q', name: 'A', score: 999, total: 10, wrong: -4, skipped: 90, used: -1, tabs: 1e9 })).status, 200);
  const r = rows()[0]; assert.deepEqual([r.score, r.total, r.wrong, r.skipped, r.used, r.tabs], [10, 10, 0, 0, 0, 999]);
});
test('a live quiz batch is saved, and bad rows are dropped', async () => {
  await send({ rows: [{ quiz: 'L', name: 'A', score: 3, total: 5 }, 'junk', { name: '', total: 5 }, { quiz: ['x'], name: 'B', score: 1, total: 5 }] });
  assert.deepEqual(rows().map(r => r.name), ['A', 'B']);
});
test('clearing the results keeps an archive copy', async () => {
  writeFileSync(f('admin.pin'), sha('old-pin-77')); await send({ quiz: 'Q', name: 'A', score: 1, total: 2 });
  const r = await fetch(S.base + '/api/quiz-results.php?action=clear', { headers: { 'X-Admin-PIN': 'old-pin-77', 'X-Confirm': 'yes' } });
  assert.equal(r.status, 200); assert.ok(!existsSync(f('quiz-results.jsonl')));
  const a = readdirSync(S.data).find(n => /^quiz-results-cleared-/.test(n)); assert.ok(a); assert.match(readFileSync(f(a), 'utf8'), /"name":"A"/);
});
test('a flood of other visitors does not reset the limits', async () => {
  const now = Math.floor(Date.now() / 1000), me = sha('127.0.0.1qr').slice(0, 16), d = { [me]: Array(300).fill(now) };
  for (let i = 0; i < 5200; i++) d['v' + i] = [now - 60];
  writeFileSync(f('rate-post.json'), JSON.stringify(d));
  assert.equal((await send({ quiz: 'Q', name: 'A', score: 1, total: 2 })).status, 429);
  assert.equal((await send({ quiz: 'Q', name: 'A', score: 1, total: 2 })).status, 429);
});
test('results sent at the same moment are all counted and saved', async () => {
  await Promise.all(Array.from({ length: 30 }, (_, i) => send({ quiz: 'Q', name: 'S' + i, score: 1, total: 2 })));
  assert.equal(rows().length, 30);
  assert.equal(Object.values(JSON.parse(readFileSync(f('rate-post.json'))))[0].length, 30);
});
