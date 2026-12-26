// The enquiry endpoint: the site's own form ("from":"site"), the older school package form, and the list on the admin page.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { startPhp } from './helpers/php.mjs';
let S; before(async () => { S = await startPhp(); }); after(() => S.stop());
const post = b => fetch(S.base + '/api/school-enquiry.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof b === 'string' ? b : JSON.stringify(b) });
const file = () => join(S.data, 'school-enquiries.jsonl'), rows = () => existsSync(file()) ? readFileSync(file(), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
const good = { from: 'site', phone: '+91 9876543210', name: 'Test Teacher', city: 'Anand', topic: 'Saurabh Eduverse for our school', role: 'Teacher', place: 'School', school: 'Test School', message: 'Hello', agree: true };

test('an incomplete or wrong enquiry is refused and not kept', async () => {
  for (const x of [{ phone: '' }, { phone: '9876543210' }, { phone: '+91 12345' }, { phone: '+91 1234567890' }, { phone: '+971 12' }, { name: ' ' }, { city: '' }, { topic: '' }, { role: '' }, { agree: false }, { agree: 'yes' }]) assert.equal((await post({ ...good, ...x })).status, 422, JSON.stringify(x));
  assert.equal((await post('not json')).status, 400); assert.equal((await post({ ...good, message: 'x'.repeat(30000) })).status, 400, 'an oversized body');
  assert.equal((await fetch(S.base + '/api/school-enquiry.php')).status, 405); assert.equal((await post({ school: 'Only a school' })).status, 422); assert.deepEqual(rows(), []);
});
test('a robot that fills the hidden field is told yes and nothing is kept', async () => { assert.equal((await post({ ...good, website: 'http://spam' })).status, 200); assert.deepEqual(rows(), []); });
test('a good enquiry is kept, line breaks cannot add a record, and a school is needed only where there is one', async () => {
  assert.equal((await post({ ...good, message: 'a\n{"name":"fake"}\r\nb' })).status, 200); assert.equal((await post({ ...good, school: '', place: 'Not from an institute', role: 'Parent', phone: '+971 501234567' })).status, 200);
  const r = rows(); assert.equal(r.length, 2); assert.equal(r[0].phone, '+91 9876543210'); assert.equal(r[0].topic, good.topic); assert.equal(r[0].agree, true); assert.equal(r[0].message, 'a {"name":"fake"} b'); assert.ok(!('ip' in r[0]));
});
test('the school package form still works', async () => { assert.equal((await post({ school: 'Old Form School', name: 'A', email: 'a@example.com', tests: 'Aptitude' })).status, 200); assert.equal(rows().at(-1).tests, 'Aptitude'); });
test('more than five in an hour are held back', async () => { assert.equal((await post(good)).status, 200); assert.equal((await post(good)).status, 200); assert.equal((await post(good)).status, 429); assert.equal(rows().length, 5); });
test('only the admin PIN opens the list', async () => {
  const get = pin => fetch(S.base + '/api/quiz-results.php?list=enquiries', { headers: pin ? { 'X-Admin-PIN': pin } : {} });
  writeFileSync(join(S.data, 'admin.pin'), createHash('sha256').update('good-pin-77').digest('hex'));
  for (const p of ['', 'wrong']) { const j = await (await get(p)).json(); assert.equal(j.ok, false); assert.equal(j.rows, undefined); }
  const j = await (await get('good-pin-77')).json(); assert.equal(j.ok, true); assert.equal(j.rows.length, 5); assert.equal(j.rows[0].name, 'Test Teacher');
  // Newer PHP test servers answer a missing file with the home page, so look at what comes back, not at the status
  for (const u of ['/school-enquiries.jsonl', '/api/school-enquiries.jsonl', '/data/school-enquiries.jsonl']) assert.doesNotMatch(await (await fetch(S.base + u)).text(), /Test Teacher|9876543210/, u);
});
