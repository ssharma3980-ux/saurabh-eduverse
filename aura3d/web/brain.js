/* AURA 3D lessons: the question matcher in the browser. The same arithmetic as brain.py, step by step, so the answer is
   the same and no server is needed. Change both files together: tests/test_brain.py compares them. */
(function () {
'use strict';
const A = window.AuraBrain = window.AuraBrain || {};
if (!A.base) A.base = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : '';
const WEIGHT = { w: 1, b: .7, c: .45 }, SURE = .12, BLIND = .45, CLOSE = .6, ASKING = new Set('state difference different antar fark law laws niyam अंतर फ़र्क नियम लिखिए'.split(' ').map(w => w.normalize('NFC'))), enc = new TextEncoder();
let B = null, loading = null;

const words = t => (t.toLowerCase().normalize('NFC').replace(/['’]s/g, ' ').replace(/[\u200c\u200d]/g, '').match(/[\p{L}\p{M}\p{N}]+/gu) || []);
const bucket = key => { let h = 0x811c9dc5; for (const b of enc.encode(key)) h = Math.imul(h ^ b, 0x01000193) >>> 0; return ((h ^ (h >>> 16)) >>> 0) % B.buckets; };
function features(text) {
  const out = new Map(), ws = words(text), put = (k, v) => { const i = bucket(k); out.set(i, Math.max(out.get(i) || 0, v)); };
  for (const w of ws) { put('w:' + w, WEIGHT.w); const c = [...`_${w}_`]; for (let i = 0; i + 2 < c.length; i++) put('c:' + c[i] + c[i + 1] + c[i + 2], WEIGHT.c); }
  for (let i = 0; i + 1 < ws.length; i++) put(`b:${ws[i]} ${ws[i + 1]}`, WEIGHT.b);
  return out;
}
const stem = w => { for (const e of B.endings) if (w.endsWith(e) && w.length - e.length >= 3) return w.slice(0, -e.length); return w; };
const seen = new Map();
function near(a, b) {
  if (a === b) return true;
  const key = a + ' ' + b; let r = seen.get(key); if (r == null) { if (seen.size > 40000) seen.clear(); seen.set(key, r = near1(stem(a), stem(b))); }
  return r;
}
function near1(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) [a, b] = [b, a];
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
function vector(text) { const v = features(text); let s = 0; for (const [i, x] of v) { const y = x * B.idf[i]; v.set(i, y); s += y * y; } s = Math.sqrt(s) || 1; for (const [i, x] of v) v.set(i, x / s); return v; }
function scores(text) {
  const n = B.classes.length, z = Float64Array.from(B.bias);
  for (const [i, x] of vector(text)) for (let c = 0; c < n; c++) z[c] += x * B.weights[i * n + c] * B.scale;
  const top = Math.max(...z); let s = 0; for (let c = 0; c < n; c++) s += z[c] = Math.exp(z[c] - top); return z.map(x => x / s);
}
const nothing = p => ({ topic: null, p: p || 0, kind: 'none', step: 0, answer: -1 });
/* question text to {topic, p, kind, step, answer}; kind: lesson, step, answer, ask or none */
function match(text) {
  if (!B) return nothing();
  const every = words(text); let ws = every.filter(w => !B.stop.has(w)); if (!ws.length) ws = every; if (!ws.length || ws.length > 24) return nothing();
  const p = scores(text), none = p[B.classes.indexOf('none')], idf = ws.map(w => B.idf[bucket('w:' + w)]), all = idf.reduce((a, b) => a + b, 0);
  const written = B.exact.get(every.join(' ')); if (written) return inside(written, B.lessons[written], p[B.classes.indexOf(written)], text, every, ws);
  let best = 0, found = nothing(none);
  B.classes.forEach((id, c) => {
    if (id === 'none' || p[c] < SURE) return;
    const L = B.lessons[id]; let term = 0;
    for (const t of L.terms) if (t.every(x => every.some(w => near(w, x)))) term = Math.max(term, t.every(x => B.wide.has(x)) ? .5 : t.length);
    const known = ws.reduce((s, w, i) => s + (L.words.some(m => m.some(([x]) => near(w, x))) ? idf[i] : 0), 0) / all;
    if (p[c] * (term >= 1 ? 1.5 : 1) <= none || !(term || p[c] >= .8 || (p[c] >= BLIND && known >= .6))) return;
    const score = p[c] * (1 + .5 * Math.min(term, 3)); if (score > best) { best = score; found = inside(id, L, p[c], text, every, ws); }
  });
  return found;
}
function inside(topic, L, p, text, every, ws) {
  const named = [...new Set(L.nameWords.flat())], isName = w => named.includes(w);
  const whole = L.nameWords.some(n => { const h = every.filter(w => n.includes(w)); return h.length === n.length && h.every((w, i) => w === n[i]); }), only = ws.every(w => named.some(n => near(w, n)));
  const v = vector(text); let like = 0, answer = -1, first = true, about = [];
  for (const [q, j, h] of L.stored) { let s = 0; for (const [i, x] of v) s += x * (q.get(i) || 0); if (first || s > like) { like = s; answer = j; about = h; first = false; } }
  /* "what is force" only names the lesson, so it must not get the answer to "what is the unit of force" */
  const narrower = only && !about.every(h => every.some(w => near(w, h)));
  if (like >= CLOSE && answer >= 0 && !narrower) return { topic, p, kind: 'answer', step: L.answers[answer].step, answer };
  for (let i = 1; i < L.heads.length; i++) if (L.heads[i].some(h => h.length === ws.length && h.every((x, j) => near(x, ws[j])))) return { topic, p, kind: 'step', step: i, answer: -1 };
  if (like >= .8 || (only && whole)) return { topic, p, kind: 'lesson', step: 0, answer: -1 };
  const use = ws.filter(w => !isName(w) || ws.length === 1), got = L.words.map(m => use.reduce((s, w) => s + Math.min(4, m.reduce((a, [x, n]) => a + (near(w, x) ? n : 0), 0)) * B.idf[bucket('w:' + w)], 0));
  const top = Math.max(...got), step = top > 0 ? got.indexOf(top) : 0, parts = [...L.alsoWords, ...named];
  return { topic, p, kind: ws.every(w => parts.some(k => near(w, k))) ? (step ? 'step' : 'lesson') : 'ask', step, answer: -1 };
}

const bytes = s => Int8Array.from(atob(s), c => c.charCodeAt(0));
function use(data) {
  const m = data.model, idf = bytes(m.idf.data);
  B = { buckets: m.buckets, classes: m.classes, bias: m.bias, idf: Float64Array.from(idf, x => x * m.idf.scale), weights: bytes(m.weights.data), scale: m.weights.scale, endings: m.endings, stop: new Set(m.stop), wide: new Set(m.wide), lessons: data.lessons, exact: new Map() };       /* exact: questions written in a lesson word for word always open that lesson */
  for (const L of Object.values(B.lessons)) {
    L.nameWords = L.names.map(words); L.alsoWords = [...new Set(L.also.flatMap(words))]; L.terms = [...L.names, ...L.also].map(words);
    L.heads = L.steps.map(s => [...s.name, ...(s.names || [])].map(n => words(n).filter(w => !B.stop.has(w))));
    L.stored = [...L.answers.flatMap((a, j) => a.ask.map(q => [vector(q), j, words(q).filter(w => !B.stop.has(w) && !ASKING.has(w))])), ...L.ask.map(q => [vector(q), -1, []])];
    L.words = L.steps.map(s => { const n = new Map(); for (const w of words([...s.name, ...s.name, ...s.say, ...s.parts, ...(s.more || [])].join(' '))) n.set(w, (n.get(w) || 0) + 1); return [...n]; });
  }
  for (const [id, L] of Object.entries(B.lessons)) for (const q of [...L.names, ...L.ask, ...L.answers.flatMap(a => a.ask), ...L.steps.flatMap(s => s.more || [])]) { const w = words(q).join(' '); if (!B.exact.has(w)) B.exact.set(w, id); }
  A.data = data; return data;
}
const load = () => loading || (loading = (A.inline ? Promise.resolve(A.inline) : fetch(A.base + 'brain.json' + (A.version ? '?v=' + A.version : '')).then(r => { if (!r.ok) throw new Error('brain.json ' + r.status); return r.json(); })).then(use).catch(e => { loading = null; throw e; }));

const LANG = { en: 0, hi: 1, hing: 2 };
/* the language of a question: Devanagari is Hindi, English letters with common Hindi words is Hinglish */
const HINDI = /\b(kya|hai|hain|kaise|kyon|kyun|kyu|ka|ki|ke|ko|mein|se|hota|hoti|hote|batao|bata|samjhao|samjha|dikhao|dikha|mujhe|karta|karti|aur|kaun|kahan|kitne|kitni)\b/i;
const language = t => /[\u0900-\u097f]/.test(t) ? 'hi' : (t.match(new RegExp(HINDI.source, 'gi')) || []).length > 0 ? 'hing' : 'en';
/* the checked notes that go to the AI model with a question it has to answer itself */
function facts(m) {
  const L = B.lessons[m.topic], s = L.steps[m.step], v = { title: L.title[0], level: L.level, step: m.step + 1, name: s.name[0], parts: s.parts.filter((x, i) => i % 2 === 0).join(', '), facts: [...L.steps.map(x => x.say[0]), ...L.answers.map(x => x.say[0])].join(' ') };
  return A.data.facts.replace(/\{(\w+)\}/g, (x, k) => v[k]);
}
const label = (topic, lang) => id => ((B.lessons[topic].labels[id] || A.data.labels[id] || [id, id])[lang === 'hi' ? 1 : 0]);
Object.assign(A, { load, match, scores, language, facts, label, LANG, lesson: id => B && B.lessons[id], ready: () => !!B });
})();
