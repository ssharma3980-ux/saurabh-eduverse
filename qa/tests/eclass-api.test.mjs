import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startPhp } from './helpers/php.mjs';

let S, T = {}, cls, quiz, member;
const call = async (op, body = {}, tok) => { const r = await fetch(S.base + '/api/eclass.php?op=' + op, { method: 'POST', body: JSON.stringify({ ...body, ...(tok ? { tok } : {}) }) }); return { status: r.status, ...(await r.json()) }; };
const rpc = (name, a, tok) => call('rpc', { name, a }, tok);
const join = async (who) => { T[who] = (await call('signup', { email: who + '@example.test', pw: 'password-1', role: who.replace(/\d/g, ''), name: who })).data.token; };
before(async () => {
  S = await startPhp(); for (const w of ['teacher1', 'teacher2', 'student1', 'student2', 'parent1']) await join(w);
  cls = (await rpc('create_class', { p_name: '8A', p_subject: 'Science', p_chapters: ['Force'] }, T.teacher1)).data;
  member = (await rpc('join_class', { p_key: cls.key, p_name: 'Asha', p_cls: '8', p_section: 'A' }, T.student1)).data;
  quiz = (await rpc('create_quiz', { p_class: cls.id, p_title: 'T', p_marks: 2, p_minutes: 5, p_deadline: new Date(Date.now() + 36e5).toISOString(), p_show: true, p_questions: [{ id: 'a', q: 'Q1', o: ['x', 'y'] }, { id: 'b', q: 'Q2', o: ['x', 'y'] }], p_answers: [0, 1] }, T.teacher1)).data;
});
after(() => S.stop());

test('sign-up and log-in without fields get a clear message, not a server error', async () => {
  assert.equal((await call('signup', { x: 1 })).status, 400); assert.equal((await call('login', { x: 1 })).status, 401);
});
test('a class key and a name are not enough to see a child', async () => {
  assert.equal((await rpc('link_child', { p_key: cls.key, p_name: 'Asha' }, T.parent1)).status, 400);
  assert.equal((await rpc('parent_report', { p_member: member.id }, T.parent1)).status, 403);
});
test('the parent code links the child and opens the report', async () => {
  const l = await rpc('link_child', { p_code: member.parent_code.toLowerCase() }, T.parent1); assert.equal(l.status, 200); assert.equal(l.data.parent_code, undefined);
  assert.equal((await rpc('parent_report', { p_member: member.id }, T.parent1)).status, 200);
});
test('another teacher and a student outside the class see nothing', async () => {
  for (const t of ['classes', 'members', 'quizzes', 'quiz_keys', 'attempts']) for (const who of ['teacher2', 'student2'])
    assert.deepEqual((await call('list', { t }, T[who])).data, [], t + ' ' + who);
});
test('students never receive the answer key', async () => {
  assert.deepEqual((await call('list', { t: 'quiz_keys' }, T.student1)).data, []);
  assert.doesNotMatch(JSON.stringify((await call('list', { t: 'quizzes', m: { class_id: cls.id } }, T.student1)).data), /answers/);
});
test('a quiz can be handed in only once, even when sent many times at once', async () => {
  const r = await Promise.all(Array.from({ length: 12 }, () => rpc('submit_quiz', { p_quiz: quiz.id, p_answers: [0, 1], p_seconds: 9 }, T.student1)));
  assert.equal(r.filter(x => x.status === 200).length, 1); assert.equal(r.find(x => x.status === 200).data.score, 2);
  assert.equal((await call('list', { t: 'attempts', m: { quiz_id: quiz.id } }, T.teacher1)).data.length, 1);
});
test('practice adds at most ten leaderboard points a day', async () => {
  await call('update', { t: 'classes', id: cls.id, patch: { leaderboard_visible: true } }, T.teacher1);
  for (let i = 0; i < 25; i++) assert.equal((await call('insert', { t: 'practice', row: { member_id: member.id, topic: 'Force', correct: true } }, T.student1)).status, 200);
  assert.equal((await rpc('class_leaderboard', { p_class: cls.id }, T.student1)).data[0].points, 12);
});
test('the public AI helper refuses other sites', async () => {
  const r = await fetch(S.base + '/api/eclass.php?op=public_ai', { method: 'POST', headers: { Origin: 'https://evil.example' }, body: '{"message":"hi"}' }); assert.equal(r.status, 403);
});
