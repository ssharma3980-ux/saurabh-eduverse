/* Live Quiz v4 — Saurabh Eduverse.
   Fast version for a full class (35–40 phones on one Wi-Fi):
   - while students answer, the teacher sends a tiny "answered count" message (about 60 bytes)
     at most twice a second, instead of the whole game (2–4 KB) after every single answer;
   - phones update the "answered" bar in place; the leaderboard and pictures are no longer
     rebuilt (and their animations no longer replayed) on every message;
   - tapping an answer reacts at once, without redrawing the whole page;
   - no looping animations, blur or heavy shadows; one short fade when the screen changes;
   - English or Hindi labels, following the site's language switch.
   Message format stays compatible with phones that still have the older page open. */
(function () {
'use strict';
if (typeof LQ === 'undefined') return;
const AVS = ['a1', 'a2', 'a3', 'a4', 'a5'];
const okAv = a => AVS.includes(a) || LQAV.includes(a);
const AV = (a, cls = '') => AVS.includes(a) ? `<img class="l3av ${cls}" src="home/lq/av/${a}.webp" alt="" width="44" height="44" decoding="async">` : `<span class="l3av l3emo ${cls}">${esc(a || '🙂')}</span>`;
const fmt = n => Number(n || 0).toLocaleString('en-IN');
const MAXN = 24;
const $ = id => document.getElementById(id);

/* ---------- English / Hindi labels (site language switch) ---------- */
const TX = {
  en: {quiz: 'Quiz', live: 'Live Quiz', multi: 'Multiplayer · Live', joinT: 'Join a live quiz', joinS: "Enter the game PIN from your teacher's screen and your name.",
    pin: 'Game PIN', name: 'Student name', nameP: 'Your full name, e.g. Riya Sharma', pick: 'Choose your picture', joinB: 'Join game',
    noLive: 'Live join is not available on this page. Ask your teacher to use Team mode.', shown: 'Your name is shown to your teacher and class on the leaderboard.',
    needPin: 'Enter the 6-digit game PIN.', needName: 'Enter your name (student name).', joinFail: 'Could not join. Check the PIN.',
    how: 'Students join on <b>Saurabh Eduverse → 🎮 Live Quiz → Join</b>', start: 'Start game', qs: 'questions', joined: 'Students joined', waitS: 'Waiting for students to join…',
    showNow: 'Show answer now', answered: 'answered', lockedT: 'Answer locked in!', waitAll: 'Waiting for everyone…', yourA: 'Your answer',
    lb: 'Live Leaderboard', lbS: 'Top players in this quiz', after: (a, b) => b ? `After question ${a} of ${b}` : `After question ${a}`, lbBtn: 'Leaderboard',
    next: 'Next question', fin: 'Final results', lbT: 'Live Quiz Leaderboard', finLb: 'Final Leaderboard', finT: 'Final Results',
    students: 'Students', questions: 'Questions', acc: 'Class accuracy', top: 'Top score', dash: 'Host dashboard: all students',
    csv: 'Download results (CSV)', print: 'Print', again: 'Play again', exit: 'Exit', saved: 'Results are also saved to the Quiz Results page.',
    youIn: n => `You're in, ${n}!`, look: 'Look for your name on the big screen. The quiz starts soon.', qOf: (a, b) => `Question ${a} of ${b}`,
    ok: 'Correct!', bad: 'Not this time', late: "Time's up", pts: 'points', youAre: (r, p) => `You are <b>#${r}</b> with <b>${p}</b> points`,
    pos: 'Your position', you: 'You', champ: 'You are the champion!', top3: 'Top 3, brilliant!', keep: 'Keep going!', over: 'Game over!', done: 'Done',
    waiting: 'Waiting…', student: 'Student', correct: 'Correct', accC: 'Accuracy', ptsC: 'Points', none: 'No players yet.', sec: 'sec', sound: 'Sound'},
  hi: {quiz: 'क्विज़', live: 'लाइव क्विज़', multi: 'मल्टीप्लेयर · लाइव', joinT: 'लाइव क्विज़ में जुड़ें', joinS: 'टीचर की स्क्रीन पर दिखा गेम PIN और अपना नाम लिखें।',
    pin: 'गेम PIN', name: 'छात्र का नाम', nameP: 'पूरा नाम, जैसे रिया शर्मा', pick: 'अपनी तस्वीर चुनें', joinB: 'गेम में जुड़ें',
    noLive: 'इस पेज पर लाइव जुड़ना उपलब्ध नहीं है। टीचर से टीम मोड चलाने को कहें।', shown: 'आपका नाम टीचर और क्लास को लीडरबोर्ड पर दिखेगा।',
    needPin: '6 अंकों का गेम PIN लिखें।', needName: 'अपना नाम लिखें।', joinFail: 'जुड़ नहीं पाए। PIN जाँच लें।',
    how: 'छात्र <b>Saurabh Eduverse → 🎮 Live Quiz → Join</b> पर जुड़ें', start: 'गेम शुरू करें', qs: 'प्रश्न', joined: 'जुड़े छात्र', waitS: 'छात्रों के जुड़ने का इंतज़ार…',
    showNow: 'अभी उत्तर दिखाएँ', answered: 'ने उत्तर दिया', lockedT: 'उत्तर लॉक हो गया!', waitAll: 'बाकी सबका इंतज़ार…', yourA: 'आपका उत्तर',
    lb: 'लाइव लीडरबोर्ड', lbS: 'इस क्विज़ के टॉप खिलाड़ी', after: (a, b) => b ? `प्रश्न ${a} / ${b} के बाद` : `प्रश्न ${a} के बाद`, lbBtn: 'लीडरबोर्ड',
    next: 'अगला प्रश्न', fin: 'अंतिम परिणाम', lbT: 'लाइव क्विज़ लीडरबोर्ड', finLb: 'अंतिम लीडरबोर्ड', finT: 'अंतिम परिणाम',
    students: 'छात्र', questions: 'प्रश्न', acc: 'क्लास की सटीकता', top: 'सबसे ज़्यादा अंक', dash: 'होस्ट डैशबोर्ड: सभी छात्र',
    csv: 'परिणाम डाउनलोड करें (CSV)', print: 'प्रिंट', again: 'फिर से खेलें', exit: 'बाहर निकलें', saved: 'परिणाम Quiz Results पेज पर भी सेव हैं।',
    youIn: n => `${n}, आप जुड़ गए!`, look: 'बड़ी स्क्रीन पर अपना नाम देखें। क्विज़ जल्द शुरू होगा।', qOf: (a, b) => `प्रश्न ${a} / ${b}`,
    ok: 'सही उत्तर!', bad: 'इस बार नहीं', late: 'समय खत्म', pts: 'अंक', youAre: (r, p) => `आप <b>#${r}</b> पर हैं, <b>${p}</b> अंक`,
    pos: 'आपकी रैंक', you: 'आप', champ: 'आप चैंपियन हैं!', top3: 'टॉप 3, शानदार!', keep: 'लगे रहो!', over: 'गेम खत्म!', done: 'हो गया',
    waiting: 'इंतज़ार…', student: 'छात्र', correct: 'सही', accC: 'सटीकता', ptsC: 'अंक', none: 'अभी कोई खिलाड़ी नहीं।', sec: 'सेकंड', sound: 'आवाज़'}};
const L = k => {let hi = false; try {hi = store.get('lang', 'en') === 'hi'} catch (e) {} return (hi ? TX.hi : TX.en)[k] ?? TX.en[k]};

/* ---------- title + picture for the quiz ---------- */
function quizTitle() {
  const s = LQ.set || {}, q = L('quiz');
  if (s.src === 'eng') return 'English ' + q; if (s.src === 'gk') return 'GK ' + q; if (s.src === 'file') return L('live');
  return (s.subj || s.cls ? (s.subj || s.cls) + ' ' + q : L('live')).slice(0, 40);
}
function quizArt(t) {
  t = String(t || '').toLowerCase();
  const M = [['english', '📖'], ['gk', '🌍'], ['math', '📐'], ['physic', '⚛️'], ['chem', '⚗️'], ['bio', '🧬'], ['science', '🔬'], ['hindi', '📜'], ['social', '🗺️'], ['history', '🏛️'], ['geo', '🗺️'], ['computer', '💻'], ['neet', '🩺'], ['jee', '📐']];
  const m = M.find(x => t.includes(x[0])) || ['', '🏆'];
  return `<div class="l3art" aria-hidden="true">${m[1]}</div>`;
}

/* ---------- host: who is in the room ---------- */
let _lkT = 0, _lkLast = 0, _lastLk = -1, _lobT = 0;
lqPeers = function (ps) {
  const P = {}; LQ.names = LQ.names || {}; LQ.avs = LQ.avs || {};
  ps.forEach(p => {const r = p.presence || {}; if (r.role === 'p' && typeof r.name === 'string') {
    const name = String(r.name).slice(0, MAXN), av = okAv(r.av) ? r.av : 'a1';
    LQ.names[p.peer] = name; LQ.avs[p.peer] = av; P[p.peer] = {name, av, a: r.a && typeof r.a === 'object' ? r.a : null}}});
  LQ.players = P;
  if (LQ.phase === 'q') {
    const n = Object.keys(P).length, ans = Object.values(P).filter(x => x.a && x.a.qi === LQ.qi).length;
    if (ans !== _lastLk) {_lastLk = ans; if (view === 'live') l3LockUI(ans, n);
      if (!_lkT) _lkT = setTimeout(sendLk, Math.max(0, 500 - (Date.now() - _lkLast)))}
    if (n && ans >= n) lqReveal();
  } else if (LQ.phase === 'lobby' && view === 'live' && !_lobT) _lobT = setTimeout(lobbyUI, 250);
};
/* tiny "how many answered" message, at most twice a second */
function sendLk() {
  _lkT = 0; _lkLast = Date.now(); if (!LQ.g || LQ.phase !== 'q') return;
  const P = Object.values(LQ.players), lk = P.filter(x => x.a && x.a.qi === LQ.qi).length;
  LQ.g.emit('lk', {pin: LQ.pin, qi: LQ.qi, lk: [lk, P.length], f: P.slice(0, 12).map(x => x.a && x.a.qi === LQ.qi ? 1 : 0).join('')}).catch(() => {});
}
/* host lobby: add new students to the list without redrawing the page */
function lobbyUI() {
  _lobT = 0; if (LQ.v !== 'host' || LQ.phase !== 'lobby') return; const box = $('l3joined'); if (!box) return render();
  const ps = Object.entries(LQ.players), have = new Set([...box.querySelectorAll('[data-id]')].map(e => e.dataset.id));
  box.querySelectorAll('[data-id]').forEach(e => {if (!LQ.players[e.dataset.id]) e.remove()});
  const add = ps.filter(([id]) => !have.has(id)).map(([id, p]) => `<span class="l3jp l3new" data-id="${id}">${AV(p.av)}<b>${esc(p.name)}</b></span>`).join('');
  if (add) {const w = box.querySelector('.dim'); if (w) w.remove(); box.insertAdjacentHTML('beforeend', add)}
  const c = $('l3np'); if (c) c.textContent = ps.length; const b = $('l3start'); if (b) b.disabled = !ps.length;
}
lqBoard = function () {
  const P = LQ.players; const ids = Object.keys(P).concat(Object.keys(LQ.sc).filter(k => !P[k]));
  return ids.map(id => ({id, name: (P[id] || {}).name || (LQ.names || {})[id] || L('student'), av: (P[id] || {}).av || (LQ.avs || {})[id] || 'a1', sc: LQ.sc[id] || 0, g: LQ.gain[id] || 0, ok: (LQ.ok || {})[id] || 0}))
    .sort((a, b) => b.sc - a.sc || b.ok - a.ok || a.name.localeCompare(b.name));
};
/* full game state: sent at once when the screen changes, otherwise at most every 0.6 s (heartbeat for late joiners) */
let _bcT = 0, _bcLast = 0, _bcKey = '';
lqBroadcast = function () {
  if (!LQ.g) return; const key = LQ.pin + ':' + LQ.phase + ':' + LQ.qi;
  if (key === _bcKey && Date.now() - _bcLast < 600) {if (!_bcT) _bcT = setTimeout(() => {_bcT = 0; lqBroadcast()}, 600 - (Date.now() - _bcLast)); return}
  clearTimeout(_bcT); _bcT = 0; _bcKey = key; _bcLast = Date.now();
  const q = LQ.qs[LQ.qi]; const b = lqBoard(); const P = Object.values(LQ.players), lk = P.filter(x => x.a && x.a.qi === LQ.qi).length;
  const data = {pin: LQ.pin, ph: LQ.phase, qi: LQ.qi, n: LQ.qs.length, T: LQ.T, left: LQ.phase === 'q' ? Math.max(0, LQ.endAt - Date.now()) : 0, tt: quizTitle(),
    q: (LQ.phase === 'q' || LQ.phase === 'reveal') && q ? {q: q.q, o: q.o} : null, c: LQ.phase === 'reveal' ? q.a : null,
    top: b.slice(0, 10).map(p => [p.name, p.av, p.sc, p.ok]), lk: [lk, P.length]};
  /* scores and ranks only change after an answer is shown, so they are not resent while students answer */
  if (LQ.phase !== 'q' && LQ.phase !== 'lobby') {const res = {}; b.forEach((p, i) => res[p.id] = [p.sc, i + 1, p.g, p.ok]); data.res = res}
  if (LQ.phase === 'q') data.pl = P.slice(0, 12).map(p => [p.name, p.av, p.a && p.a.qi === LQ.qi ? 1 : 0]);
  let s = JSON.stringify(data);
  if (s.length > 3900) {data.top = data.top.slice(0, 5); s = JSON.stringify(data)}
  if (s.length > 3900 && data.q && q) data.q = {q: q.q.slice(0, 300), o: q.o.map(o => o.slice(0, 60))};
  LQ.g.emit('lq', data).catch(() => {});
};
const _next = lqNext; lqNext = function () {_lastLk = -1; clearTimeout(_lkT); _lkT = 0; return _next.apply(this, arguments)};

/* ---------- student: join, answer ---------- */
function lockUpdate(lk, flags) {
  const st = LQ.me && LQ.me.st; if (!st) return;
  st.lk = lk; if (flags && st.pl) st.pl.forEach((p, i) => p[2] = flags[i] === '1' ? 1 : 0);
  l3LockUI(lk[0], lk[1], st.pl);
}
lqJoin = async function () {
  const pin = ($('lqPin').value || '').replace(/\D/g, '');
  const name = ($('lqName').value || '').replace(/\s+/g, ' ').trim().slice(0, MAXN);
  if (pin.length !== 6) {alert(L('needPin')); return}
  if (name.length < 2) {alert(L('needName')); return}
  if (!LQR) {alert(L('noLive')); return}
  store.set('lqStudent', name);
  const av = okAv(LQ.av) ? LQ.av : AVS[Math.floor(Math.random() * AVS.length)]; store.set('lqAv', av);
  LQ.v = 'player'; LQ.me = {pin, name, av, st: null, ans: null, last: Date.now(), xpq: -1}; render();
  try {
    LQ.pg = await LQR.join('lq-' + pin); LQ.pg.presence({role: 'p', name, av, a: null});
    LQ.pg.on('lq', m => {const d = m.data; if (!d || d.pin !== pin) return; const prev = LQ.me.st; LQ.me.last = Date.now(); LQ.me.peer = LQ.me.peer || (LQ.pg.peers().find(p => p.sameTab) || {}).peer;
      if (!d.res && prev && prev.res) d.res = prev.res;
      if (!d.pl && prev && prev.pl && prev.qi === d.qi) d.pl = prev.pl;
      LQ.me.st = d;
      const changed = !prev || prev.ph !== d.ph || prev.qi !== d.qi;
      if (d.ph === 'q' && changed) {LQ.me.ans = null; LQ.me.endAt = Date.now() + d.left}
      if (d.ph === 'reveal' && LQ.me.xpq !== d.qi) {LQ.me.xpq = d.qi; const ok = LQ.me.ans && LQ.me.ans.qi === d.qi && LQ.me.ans.k === d.c; lqChime(ok); gAward(ok ? 10 : 0, {q: LQ.me.ans ? 1 : 0, c: ok ? 1 : 0})}
      if (d.ph === 'end' && changed) gAward(5, {live: 1});
      if (changed) return render();
      if (d.ph === 'q') {lockUpdate(d.lk || [0, 0]); l3LiveBoard(d)}});
    LQ.pg.on('lk', m => {const d = m.data, st = LQ.me.st; if (!d || d.pin !== pin || !st || st.ph !== 'q' || d.qi !== st.qi || !Array.isArray(d.lk)) return; lockUpdate(d.lk, String(d.f || ''))});
    clearInterval(LQ.ptick); let shown = -1;
    LQ.ptick = setInterval(() => {const el = $('lqPT'); if (el && LQ.me.endAt) {const s = Math.max(0, Math.ceil((LQ.me.endAt - Date.now()) / 1000)); if (s !== shown || el.textContent !== String(s)) {shown = s; el.textContent = s; el.parentNode.classList.toggle('hurry', s <= 5)}}}, 250); render();
  } catch (e) {alert(L('joinFail') + ' (' + (e && e.code || 'error') + ')'); LQ.v = 'join'; render()}
};
/* tapping an answer: instant feedback, no full-page redraw */
lqAnswer = function (k) {
  const st = LQ.me && LQ.me.st; if (!st || st.ph !== 'q' || LQ.me.ans) return;
  const ms = Math.max(0, (LQ.me.endAt || 0) - Date.now()); LQ.me.ans = {qi: st.qi, k, ms};
  const box = document.querySelector('.l3opts');
  if (box) box.querySelectorAll('.l3opt').forEach((b, i) => {b.disabled = true; b.classList.add(i === k ? 'sel' : 'off')});
  LQ.pg.presence({a: {qi: st.qi, k, ms}}); lqBeep(660, 80);
  setTimeout(() => {const b = document.querySelector('.l3opts'); const s = LQ.me && LQ.me.st; if (b && LQ.me.ans && s && s.qi === st.qi && s.ph === 'q') b.outerHTML = lockedCard(s, k)}, 220);
};

/* ---------- live UI pieces ---------- */
const OPT = [['#6D4AE8', 'A'], ['#1E88E5', 'B'], ['#E39A1B', 'C'], ['#0E9F8E', 'D']];
function faces(pl) {
  const people = (pl || []).slice(0, 12);
  return `<div class="l3faces" id="l3faces">${people.map(([nm, av, ok]) => `<span class="l3face${ok ? ' ok' : ''}" title="${esc(nm)}">${AV(av)}<i>✔</i></span>`).join('')}</div>`;
}
function lockBox(lk, n, pl, title) {
  const p = n ? Math.min(1, lk / n) : 0;
  return `<div class="l3lock" id="l3lock">${title ? `<h3>${title}</h3><p class="l3wait">${L('waitAll')}</p>` : ''}
 <div class="l3bar"><span class="l3barl">👥 <b id="l3lk">${lk} / ${n}</b> ${L('answered')}</span><span class="l3meter"><i id="l3fill" style="transform:scaleX(${p})"></i></span><span class="l3done${n && lk >= n ? ' on' : ''}" id="l3done">✔</span></div>
 ${(pl || []).length ? faces(pl) : ''}</div>`;
}
function lockedCard(st, k) {
  const o = st.q && st.q.o ? lqClean(st.q.o[k]) : '';
  return `<div class="l3card l3locked l3fade"><div class="l3mine" style="--c:${OPT[k][0]}"><span class="l3k">${OPT[k][1]}</span><div><small>${L('yourA')}</small><b>${o}</b></div><span class="l3lockic">🔒</span></div>${lockBox((st.lk || [0, 0])[0], (st.lk || [0, 0])[1], st.pl, L('lockedT'))}</div>`;
}
/* update the "answered" bar in place: text, one bar and the tick marks only */
window.l3LockUI = function (lk, n, pl) {
  const box = $('l3lock'); if (!box) return;
  if (!pl && LQ.v === 'host' && LQ.players) pl = Object.values(LQ.players).slice(0, 12).map(p => [p.name, p.av, p.a && p.a.qi === LQ.qi ? 1 : 0]);
  const t = $('l3lk'); if (t) t.textContent = lk + ' / ' + n;
  const f = $('l3fill'); if (f) f.style.transform = 'scaleX(' + (n ? Math.min(1, lk / n) : 0) + ')';
  const d = $('l3done'); if (d) d.classList.toggle('on', !!n && lk >= n);
  if (!pl || !pl.length) return;
  const fs = $('l3faces'), list = pl.slice(0, 12);
  if (!fs || fs.children.length !== list.length) {if (fs) fs.outerHTML = faces(pl); else box.insertAdjacentHTML('beforeend', faces(pl)); return}
  list.forEach((p, i) => fs.children[i].classList.toggle('ok', !!p[2]));
};
function podium(rows, big) {
  const p = [rows[1], rows[0], rows[2]], cl = ['s2', 's1', 's3'], nn = [2, 1, 3];
  return `<div class="l3pod ${big ? 'big' : ''}">${p.map((r, i) => r ? `<div class="l3pc ${cl[i]}"><div class="l3pav">${i === 1 ? '<span class="l3crown">👑</span>' : ''}${AV(r.av)}</div>
<div class="l3pname"><small>${esc(r.name)}</small><b>${fmt(r.sc)}</b></div><div class="l3block"><span>${nn[i]}</span></div></div>` : `<div class="l3pc ${cl[i]} empty"><div class="l3block"><span>${nn[i]}</span></div></div>`).join('')}</div>`;
}
function rowsFromTop(top) {return (top || []).map(r => ({name: String(r[0]), av: r[1], sc: +r[2] || 0, ok: +r[3] || 0}))}
function boardCard(rows, title, sub) {
  return `<div class="l3card l3lb"><div class="l3lbh"><span class="l3troph">🏆</span><div><h3>${title}</h3><small>${sub}</small></div></div>${podium(rows)}
<div class="l3list">${rows.slice(3, 6).map((r, i) => `<div class="l3li"><b>${i + 4}</b>${AV(r.av)}<span>${esc(r.name)}</span><em>${fmt(r.sc)}</em></div>`).join('')}</div></div>`;
}
/* the live board only changes after an answer is shown, so redraw it only when it really changed */
let _topKey = '';
window.l3LiveBoard = function (d) {
  const el = $('l3live'); if (!el || !d || !d.top) return; const k = JSON.stringify(d.top); if (k === _topKey) return; _topKey = k;
  el.innerHTML = boardCard(rowsFromTop(d.top), L('lb'), L('lbS'));
};
function table(rows, meId, opts = {}) {
  return `<div class="l3card l3table"><div class="l3th"><span>#</span><span>${L('student')}</span>${opts.full ? `<span>${L('correct')}</span><span class="hm">${L('accC')}</span>` : ''}<span>${L('ptsC')}</span></div>
${rows.map((r, i) => `<div class="l3tr ${i < 3 ? 'm' + (i + 1) : ''} ${r.id && r.id === meId ? 'me' : ''}"><span class="rk">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span><span class="nm">${AV(r.av)}<b>${esc(r.name)}</b></span>${opts.full ? `<span>${r.ok} / ${opts.total}</span><span class="hm">${opts.total ? Math.round(100 * r.ok / opts.total) : 0}%</span>` : ''}<em>${fmt(r.sc)}</em></div>`).join('') || `<p class="dim" style="padding:14px">${L('none')}</p>`}</div>`;
}
function titleBar(tt, right) {
  return `<div class="l3tbar"><div class="l3tl"><span class="l3book">🎮</span><div><h2>${esc(tt)}</h2><span class="l3chip"><i></i>${L('multi')}</span></div></div>${right || ''}</div>`;
}
function qCard(qhtml, tt, timerHtml) {return `<div class="l3q l3fade"><div class="l3qt">${qhtml}</div>${quizArt(tt)}${timerHtml || ''}</div>`}
/* timer: the number changes once a second; the bar drains with one CSS animation (no work per frame) */
function timer(id, left, T) {
  const sec = Math.ceil(left / 1000), el = Math.max(0, T - left / 1000);
  return `<div class="l3timer${sec <= 5 ? ' hurry' : ''}"><b id="${id}">${sec}</b><small>${L('sec')}</small></div><div class="l3drain"><i style="animation-duration:${T}s;animation-delay:-${el.toFixed(2)}s"></i></div>`;
}
function opts(q, o = {}) {
  return `<div class="l3opts${o.click || o.c == null ? ' in' : ''}">${q.o.map((t, k) => {const st = o.c == null ? '' : k === o.c ? ' ok' : ' dim'; const n = o.dist ? o.dist[k] : null;
    return `<button class="l3opt${st}${o.sel === k ? ' sel' : ''}" style="--c:${OPT[k][0]}" ${o.click ? `onclick="lqAnswer(${k})"` : 'disabled'}><span class="l3k">${o.c != null && k === o.c ? '✔' : OPT[k][1]}</span><span class="l3ot">${t}</span>${n != null ? `<em>${n}</em>` : ''}</button>`}).join('')}</div>`;
}
function head(extra) {
  const mute = store.get('lqMute', false);
  return `<div class="l3head"><button class="l3back" onclick="lqExit()" title="${L('exit')}">←</button><div class="l3hr">${extra || ''}<button class="l3snd" onclick="store.set('lqMute',${!mute});render()" title="${L('sound')}">${mute ? '🔇' : '🔊'}</button></div></div>`;
}

/* ---------- results download (host) ---------- */
window.l3CSV = function () {
  const tot = (LQ.qs || []).length, rows = lqBoard();
  const lines = [['Rank', 'Student name', 'Points', 'Correct', 'Total questions', 'Accuracy %'].join(',')].concat(rows.map((r, i) => [i + 1, '"' + String(r.name).replace(/"/g, '""') + '"', r.sc, r.ok, tot, tot ? Math.round(100 * r.ok / tot) : 0].join(',')));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], {type: 'text/csv'}));
  a.download = (quizTitle() + ' results ' + new Date().toISOString().slice(0, 10) + '.csv').replace(/[^\w .-]/g, ''); document.body.appendChild(a); a.click(); a.remove();
};

/* ---------- views ---------- */
function joinView() {
  const nm = store.get('lqStudent', ''), av = okAv(LQ.av) ? LQ.av : store.get('lqAv', 'a1'); LQ.av = av;
  return head() + `<div class="l3wrap"><div class="l3card l3join l3fade"><div class="l3joinh">${AV(av, 'xl')}</div><h2>${L('joinT')}</h2><p class="dim">${L('joinS')}</p>
<label class="l3lab">${L('pin')}<input id="lqPin" class="l3in pin" inputmode="numeric" maxlength="6" placeholder="123456" autocomplete="off"></label>
<label class="l3lab">${L('name')}<input id="lqName" class="l3in" maxlength="${MAXN}" placeholder="${esc(L('nameP'))}" value="${esc(nm)}" autocomplete="name"></label>
<div class="l3lab">${L('pick')}</div><div class="l3pick">${AVS.map(a => `<button class="${a === av ? 'on' : ''}" onclick="LQ.av='${a}';store.set('lqAv','${a}');this.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===this));document.querySelector('.l3joinh').innerHTML=this.innerHTML.replace('l3av ','l3av xl ')" title="Avatar">${AV(a)}</button>`).join('')}</div>
<button class="l3go" onclick="lqJoin()" ${LQR ? '' : 'disabled'}>${L('joinB')} ➜</button>${LQR ? '' : `<p class="small dim">${L('noLive')}</p>`}
<p class="small dim" style="margin-top:8px">${L('shown')}</p></div></div>`;
}
function hostView() {
  const Lq = LQ, q = Lq.qs[Lq.qi], np = Object.keys(Lq.players).length, tt = quizTitle();
  const board = lqBoard(), lk = Object.values(Lq.players).filter(x => x.a && x.a.qi === Lq.qi).length;
  const pl = Object.values(Lq.players).slice(0, 12).map(p => [p.name, p.av, p.a && p.a.qi === Lq.qi ? 1 : 0]);
  if (Lq.phase === 'lobby') return head() + `<div class="l3wrap l3fade">${titleBar(tt)}<div class="l3grid"><div class="l3card l3pinbox"><p>${L('how')}</p><small>${L('pin')}</small><div class="l3pin">${Lq.pin.slice(0, 3)} ${Lq.pin.slice(3)}</div>
<button class="l3go" id="l3start" onclick="lqNext()" ${np ? '' : 'disabled'}>▶ ${L('start')} · ${Lq.qs.length} ${L('qs')}</button></div>
<div class="l3card"><h3 class="l3h">${L('joined')} · <span id="l3np">${np}</span></h3><div class="l3joined" id="l3joined">${np ? Object.entries(Lq.players).map(([id, p]) => `<span class="l3jp" data-id="${id}">${AV(p.av)}<b>${esc(p.name)}</b></span>`).join('') : `<p class="dim">${L('waitS')}</p>`}</div></div></div></div>`;
  if (Lq.phase === 'q') {const left = Math.max(0, Lq.endAt - Date.now());
    return head(`<span class="l3pill">${L('qOf')(Lq.qi + 1, Lq.qs.length)}</span>`) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(q.q, tt, timer('lqT', left, Lq.T))}${opts(q)}
<div class="l3card">${lockBox(lk, np, pl, '')}<div style="text-align:center;margin-top:10px"><button class="l3ghost" onclick="lqReveal()">⏭ ${L('showNow')}</button></div><span id="lqAns" hidden>${lk} / ${np}</span></div></div>
<div id="l3live">${boardCard(board, L('lb'), L('lbS'))}</div></div></div>`}
  if (Lq.phase === 'reveal') return head(`<span class="l3pill">${L('qOf')(Lq.qi + 1, Lq.qs.length)}</span>`) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(q.q, tt)}${opts(q, {c: q.a, dist: Lq.dist})}
${q.ex ? `<div class="l3ex">💡 ${q.ex}</div>` : ''}<button class="l3go" onclick="lqToBoard()">${L('lbBtn')} ➜</button></div>
<div>${boardCard(board, L('lb'), L('after')(Lq.qi + 1))}</div></div></div>`;
  if (Lq.phase === 'board') return head() + `<div class="l3wrap l3fade"><div class="l3grid wide"><div><div class="l3bigh"><span>🏆</span><h1>${L('lbT')}</h1></div><span class="l3sub">${L('after')(Lq.qi + 1, Lq.qs.length)}</span>${podium(board, 1)}</div>
${table(board.slice(0, 10))}</div><button class="l3go" onclick="lqNext()">${Lq.qi + 1 < Lq.qs.length ? L('next') + ' ➜' : '🏁 ' + L('fin')}</button></div>`;
  if (Lq.phase === 'end') {const tot = Lq.qs.length, avg = board.length ? Math.round(board.reduce((a, r) => a + r.ok, 0) / board.length / Math.max(1, tot) * 100) : 0;
    return head() + `<div class="l3wrap l3fade">${typeof llBurst === 'function' ? llBurst(16) : ''}<div class="l3bigh"><span>🏆</span><h1>${L('finT')}</h1></div><span class="l3sub">${esc(tt)} · ${tot} ${L('qs')} · ${board.length} ${L('students')}</span>
<div class="l3grid wide"><div>${podium(board, 1)}<div class="l3stats"><div><b>${board.length}</b><small>${L('students')}</small></div><div><b>${tot}</b><small>${L('questions')}</small></div><div><b>${avg}%</b><small>${L('acc')}</small></div><div><b>${board[0] ? fmt(board[0].sc) : 0}</b><small>${L('top')}</small></div></div></div>
<div><h3 class="l3h">📋 ${L('dash')}</h3>${table(board, null, {full: 1, total: tot})}</div></div>
<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="l3go" onclick="l3CSV()">⬇ ${L('csv')}</button><button class="btn ghost" onclick="window.print()">🖨 ${L('print')}</button><button class="btn p" onclick="lqStop();LQ.v='setup';render()">🔁 ${L('again')}</button><button class="btn ghost" onclick="lqExit()">${L('exit')}</button></div>
<p class="small dim" style="text-align:center;margin-top:8px">${L('saved')}</p></div>`}
  return '';
}
function playerView() {
  const m = LQ.me, st = m.st; const r = st && m.peer && st.res && st.res[m.peer];
  const me = `<span class="l3mebadge">${AV(m.av)}<b>${esc(m.name)}</b>${r ? `<em>${fmt(r[0])} · #${r[1]}</em>` : ''}</span>`;
  if (!st || st.ph === 'lobby') return head() + `<div class="l3wrap"><div class="l3card l3waitc l3fade">${AV(m.av, 'xl')}<h2>${L('youIn')(esc(m.name))}</h2><p>${L('look')}</p><div class="l3dots"><i></i><i></i><i></i></div></div></div>`;
  const tt = st.tt || L('live'), rows = rowsFromTop(st.top); _topKey = JSON.stringify(st.top || []);
  if (st.ph === 'q' && st.q) {
    const locked = m.ans && m.ans.qi === st.qi, left = Math.max(0, (m.endAt || 0) - Date.now());
    return head(me) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(lqClean(st.q.q), tt, timer('lqPT', left, st.T))}
${locked ? lockedCard(st, m.ans.k) : opts({o: st.q.o.map(lqClean)}, {click: true})}
<p class="small dim" style="text-align:center">${L('qOf')(st.qi + 1, st.n)}</p></div><div id="l3live">${boardCard(rows, L('lb'), L('lbS'))}</div></div></div>`;
  }
  if (st.ph === 'reveal') {const ok = m.ans && m.ans.qi === st.qi && m.ans.k === st.c, ans = m.ans && m.ans.qi === st.qi;
    return head(me) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main"><div class="l3fb l3fade ${ok ? 'ok' : 'bad'}"><div class="l3fbi">${ok ? '🎉' : ans ? '😮' : '⏰'}</div><h2>${ok ? L('ok') : ans ? L('bad') : L('late')}</h2>${r && r[2] ? `<p class="l3gain">+${fmt(r[2])} ${L('pts')}</p>` : ''}${r ? `<p>${L('youAre')(r[1], fmt(r[0]))}</p>` : ''}</div>
${st.q ? opts({o: st.q.o.map(lqClean)}, {c: st.c, sel: ans ? m.ans.k : null}) : ''}</div><div>${boardCard(rows, L('lb'), L('after')(st.qi + 1))}</div></div></div>`}
  if (st.ph === 'board' || st.ph === 'end') {const end = st.ph === 'end';
    const myRow = r ? `<div class="l3card l3you">${end && r[1] <= 3 && typeof llBurst === 'function' ? llBurst(16) : ''}<span class="l3youh">📍 ${L('pos')}</span><div class="l3youb"><span class="l3rank">#${r[1]}</span>${AV(m.av, 'lg')}<div><b>${L('you')}</b><span class="l3pts">${fmt(r[0])} ${L('pts')}</span></div></div><span class="l3keep">${r[1] === 1 ? '🏆 ' + L('champ') : r[1] <= 3 ? '🎉 ' + L('top3') : L('keep')}</span></div>` : '';
    return head() + `<div class="l3wrap l3fade"><div class="l3grid wide"><div><div class="l3bigh"><span>🏆</span><h1>${end ? L('finLb') : L('lbT')}</h1></div><span class="l3sub">${end ? esc(tt) + ' · ' + L('over') : L('after')(st.qi + 1, st.n)}</span>${podium(rows, 1)}${myRow}</div>
${table(rows.map((x, i) => ({...x, id: r && r[1] === i + 1 ? m.peer : null})), m.peer)}</div>${end ? `<div class="row" style="justify-content:center;margin-top:12px"><button class="l3go" onclick="lqExit()">${L('done')}</button></div>` : ''}</div>`}
  return head(me) + `<div class="l3wrap"><div class="l3card l3waitc"><div class="l3dots"><i></i><i></i><i></i></div><p>${L('waiting')}</p></div></div>`;
}
const _live = V.live;
V.live = function () {
  const Lq = LQ;
  if (Lq.v === 'join') return joinView();
  if (Lq.v === 'host' && Lq.mode !== 'team') return hostView();
  if (Lq.v === 'player' && Lq.me) return playerView();
  return _live.apply(this, arguments);
};
/* host timer: turn red in the last 5 seconds (the bar runs by itself) */
setInterval(() => {if (LQ.v === 'host' && LQ.phase === 'q' && LQ.mode !== 'team') {const el = $('lqT'); if (el) el.parentNode.classList.toggle('hurry', LQ.endAt - Date.now() <= 5000)}}, 500);

/* ---------- styles: flat, light, fast on low-end phones ---------- */
const css = document.createElement('style'); css.textContent = `
.l3wrap{--nv:#13245A;--ink:#1B2A4E;--dim:#5A6A8A;--gold:#E3A72F;--gold2:#F4D58D;--line:#DCE6F5;--bg2:#F4F7FD;color:var(--ink);max-width:1240px;margin:0 auto}
.l3wrap *{box-sizing:border-box}
.l3fade{animation:l3fade .22s ease-out both}@keyframes l3fade{from{opacity:0;transform:translateY(6px)}}
.l3head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}.l3hr{display:flex;align-items:center;gap:8px;min-width:0;flex:0 1 auto}
.l3snd,.l3back{flex:none;width:42px;height:42px;border-radius:50%;border:1px solid #DCE6F5;background:#fff;font-size:1.1rem;cursor:pointer;color:#13245A}
.l3ghost{border:1px solid #C9D4EA;background:#fff;color:#13245A;border-radius:999px;padding:8px 18px;font-weight:800;cursor:pointer}
.l3card{position:relative;border-radius:20px;padding:18px;background:linear-gradient(180deg,#fff,#FBFCFF);border:1px solid var(--line);box-shadow:0 10px 28px rgba(19,36,90,.08)}
.l3grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}.l3grid.wide{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.l3main{display:flex;flex-direction:column;gap:14px}
.l3av{width:44px;height:44px;border-radius:50%;object-fit:cover;flex:none;background:#E8EEF9;display:inline-grid;place-items:center;font-size:1.5rem;border:2px solid #fff;box-shadow:0 0 0 1px #DCE6F5}
.l3av.lg{width:72px;height:72px;font-size:2.3rem}.l3av.xl{width:104px;height:104px;font-size:3.2rem}
.l3tbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap;padding:14px 18px;border-radius:20px;color:#fff;background:radial-gradient(120% 140% at 100% 0%,rgba(244,213,141,.22),transparent 45%),linear-gradient(120deg,#0F1D4A,#1E3A8A 60%,#2A52B0);box-shadow:inset 0 -3px 0 #E3A72F,0 10px 26px rgba(19,36,90,.18)}
.l3tl{display:flex;align-items:center;gap:14px}.l3book{font-size:2.2rem;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:rgba(255,255,255,.12)}
.l3tl h2{font:800 clamp(1.3rem,3vw,1.9rem)/1.15 var(--d,Georgia);margin:0;color:#fff}
.l3chip{display:inline-flex;align-items:center;gap:8px;margin-top:5px;padding:3px 12px;border-radius:999px;background:rgba(244,213,141,.18);color:#F4D58D;font-weight:700;font-size:.85rem;letter-spacing:.02em}.l3chip i{width:9px;height:9px;border-radius:50%;background:#4ADE80}
.l3pill{flex:none;padding:7px 14px;border-radius:999px;background:#fff;border:1px solid #DCE6F5;font-weight:900;color:#13245A}
.l3q{position:relative;display:flex;align-items:center;gap:14px;min-height:150px;padding:22px 96px 28px 24px;border-radius:20px;background:linear-gradient(135deg,#fff 0%,#F6F8FE 60%,#FFF8E8 100%);border:1px solid var(--line);box-shadow:0 10px 28px rgba(19,36,90,.10);overflow:hidden}
.l3q:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:5px;border-radius:0 6px 6px 0;background:linear-gradient(180deg,#F4D58D,#E3A72F)}
.l3qt{flex:1;font:800 clamp(1.2rem,2.8vw,1.9rem)/1.35 var(--b);color:var(--nv)}
.l3art{flex:none;width:92px;height:92px;border-radius:24px;display:grid;place-items:center;font-size:3.2rem;background:var(--bg2)}
.l3timer{position:absolute;top:14px;right:14px;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;align-content:center;background:#fff;border:4px solid #2453D8;color:#13245A}
.l3timer.hurry{border-color:#E11D48;color:#E11D48}.l3timer b,.l3timer small{line-height:1}.l3timer b{font:900 1.35rem var(--b)}.l3timer small{font-size:.6rem;color:var(--dim)}
.l3drain{position:absolute;left:0;right:0;bottom:0;height:6px;background:#EAF0FA}.l3drain i{display:block;height:100%;background:linear-gradient(90deg,#E3A72F,#2453D8);transform-origin:left;animation:l3drain linear forwards;will-change:transform}
@keyframes l3drain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.l3opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.l3opt{position:relative;display:flex;align-items:center;gap:12px;text-align:left;padding:16px;min-height:70px;border-radius:16px;border:2px solid var(--line);border-left:6px solid var(--c);background:linear-gradient(180deg,#fff,#F7F9FE);box-shadow:0 3px 0 rgba(19,36,90,.08),0 8px 18px rgba(19,36,90,.06);font:800 clamp(1rem,2.2vw,1.2rem) var(--b);color:var(--nv);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .08s,background-color .12s,opacity .12s}
.l3opt:active:not(:disabled){transform:scale(.97)}
.l3opts.in .l3opt{animation:l3slide .32s cubic-bezier(.2,.9,.3,1) both}.l3opts.in .l3opt:nth-child(2){animation-delay:.05s}.l3opts.in .l3opt:nth-child(3){animation-delay:.1s}.l3opts.in .l3opt:nth-child(4){animation-delay:.15s}
@keyframes l3slide{from{opacity:0;transform:translateY(12px)}}
.l3opt.ok{animation:l3pop .45s cubic-bezier(.2,1.6,.4,1) both}@keyframes l3pop{0%{transform:scale(.94)}60%{transform:scale(1.03)}100%{transform:none}}
.l3opt.sel{animation:l3tap .2s ease-out}@keyframes l3tap{50%{transform:scale(1.03)}}
.l3k{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:900;background:var(--c)}
.l3ot{flex:1}.l3opt em{font-style:normal;font-weight:900;background:var(--bg2);border-radius:999px;padding:4px 12px}
.l3opt.sel{background:var(--c);color:#fff;border-color:var(--c)}.l3opt.sel .l3k{background:rgba(255,255,255,.25)}.l3opt.off{opacity:.4}
.l3opt.ok{background:#ECFDF3;border-color:#22C55E;border-left-color:#16A34A}.l3opt.ok .l3k{background:#16A34A}.l3opt.dim{opacity:.45}.l3opt.ok.sel,.l3opt.dim.sel{color:var(--nv);outline:3px solid #2453D8;outline-offset:2px}.l3opt.ok.sel{background:#ECFDF3}.l3opt.dim.sel{background:#fff}.l3opt:disabled{cursor:default}
.l3mine{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--c);color:#fff;margin-bottom:14px;text-align:left}.l3mine .l3k{background:rgba(255,255,255,.25)}.l3mine div{flex:1;min-width:0}.l3mine small{display:block;opacity:.85;font-weight:700}.l3mine b{font-size:1.15rem}.l3lockic{font-size:1.6rem}
.l3lock{text-align:center}.l3lock h3{font:900 clamp(1.3rem,3.6vw,1.8rem) var(--b);margin:2px 0 0;color:var(--nv)}
.l3wait{color:var(--dim);margin:4px 0 12px;font-size:1rem}
.l3bar{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:999px;background:var(--bg2);border:1px solid var(--line)}
.l3barl{flex:none;font-weight:700;white-space:nowrap}.l3meter{flex:1;height:12px;border-radius:999px;background:#DFE7F5;overflow:hidden}.l3meter i{display:block;height:100%;background:linear-gradient(90deg,#22C55E,#16A34A);transform-origin:left;transition:transform .35s ease-out}
.l3done{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#DFE7F5;color:#fff;font-weight:900;flex:none;font-size:.8rem}.l3done.on{background:#16A34A}
.l3faces{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:12px}.l3face{position:relative}.l3face .l3av{width:46px;height:46px;font-size:1.5rem;opacity:.45}
.l3face i{position:absolute;right:-3px;bottom:-3px;width:20px;height:20px;border-radius:50%;background:#16A34A;color:#fff;font-size:.65rem;display:none;place-items:center;font-style:normal;border:2px solid #fff}
.l3face.ok .l3av{opacity:1}.l3face.ok i{display:grid}
.l3lbh{display:flex;align-items:center;gap:12px}.l3troph{font-size:1.6rem;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:#FFF6DD;flex:none}.l3lbh h3{font:800 1.35rem var(--b);margin:0;color:var(--nv)}.l3lbh small{color:var(--dim)}
.l3pod{position:relative;display:grid;grid-template-columns:1fr 1.1fr 1fr;align-items:end;gap:6px;margin:30px 4px 6px;border-bottom:3px solid #F4D58D}
.l3pod.big{margin-top:44px}
.l3pc{display:flex;flex-direction:column;align-items:center;min-width:0}
.l3pav{position:relative;margin-bottom:-8px;z-index:2}.l3pav .l3av{width:64px;height:64px;font-size:2.2rem;border:3px solid var(--ring);box-shadow:none}
.l3pc.s1 .l3pav .l3av{width:78px;height:78px}.l3pod.big .l3pav .l3av{width:84px;height:84px}.l3pod.big .l3pc.s1 .l3pav .l3av{width:100px;height:100px}
.l3crown{position:absolute;top:-26px;left:50%;transform:translateX(-50%);font-size:1.8rem;z-index:3}
.l3pname{position:relative;z-index:3;text-align:center;padding:5px 12px;border-radius:12px;background:#fff;border:1px solid var(--line);margin-bottom:-6px;max-width:100%}
.l3pname small{display:block;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px}.l3pname b{font:900 1.15rem var(--b);color:var(--nv)}
.l3block{width:100%;display:grid;place-items:center;border-radius:12px 12px 0 0;background:var(--b1)}
.l3block span{font:900 2rem Georgia,serif;color:var(--num)}
.l3pc.s1{--ring:#E3A72F;--b1:#FBE3A6;--num:#8A5B00}.l3pc.s1 .l3block{height:104px}
.l3pc.s2{--ring:#B8C2D2;--b1:#E8EDF4;--num:#5B6474}.l3pc.s2 .l3block{height:74px}
.l3pc.s3{--ring:#D99368;--b1:#F8DCCB;--num:#8E4A20}.l3pc.s3 .l3block{height:56px}
.l3pod.big .l3pc.s1 .l3block{height:132px}.l3pod.big .l3pc.s2 .l3block{height:96px}.l3pod.big .l3pc.s3 .l3block{height:74px}
.l3pc.empty{opacity:.35}
.l3pod.big .l3pc{animation:l3rise .5s cubic-bezier(.2,1,.3,1) both}.l3pod.big .l3pc.s2{animation-delay:.15s}.l3pod.big .l3pc.s3{animation-delay:.3s}
@keyframes l3rise{from{opacity:0;transform:translateY(26px)}}
.l3pc.s1 .l3pav .l3av{box-shadow:0 0 0 6px rgba(227,167,47,.18),0 8px 20px rgba(227,167,47,.35)}
.l3block{background:linear-gradient(180deg,var(--b1),color-mix(in srgb,var(--b1) 70%,var(--ring)))}
.l3list{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.l3li{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;background:var(--bg2)}
.l3li b{width:22px;color:var(--dim)}.l3li span{flex:1;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.l3li em,.l3tr em{font-style:normal;font-weight:900;padding:3px 12px;border-radius:999px;background:#FFF3D1;color:#7A5200;text-align:center}
.l3bigh{display:flex;align-items:center;justify-content:center;gap:10px}.l3bigh h1{font:900 clamp(1.6rem,4vw,2.4rem)/1.1 var(--b);color:var(--nv);margin:0}.l3bigh>span{font-size:2.4rem}
.l3sub{display:table;margin:8px auto 0;padding:4px 16px;border-radius:999px;background:#EEF2FB;color:var(--nv);font-weight:700}
.l3table{padding:10px}.l3th,.l3tr{display:grid;grid-template-columns:56px minmax(0,1fr) 110px;align-items:center;gap:8px;padding:9px 12px}
.l3table:has(.hm) .l3th,.l3table:has(.hm) .l3tr{grid-template-columns:56px minmax(0,1fr) 90px 90px 110px}
.l3th{font-weight:900;color:var(--dim);border-radius:12px;background:var(--bg2);margin-bottom:6px;font-size:.9rem}
.l3tr{border-bottom:1px solid #EEF2F9}.l3tr:last-child{border-bottom:0}
.l3tr .rk{font-weight:900;font-size:1.1rem;color:var(--dim)}.l3tr .nm{display:flex;align-items:center;gap:10px;min-width:0}.l3tr .nm b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.l3tr.m1{background:linear-gradient(90deg,#FFF3D1,#FFFBF0);border-radius:12px}
.l3fade .l3tr{animation:l3slide .3s ease-out both}.l3fade .l3tr:nth-child(n+3){animation-delay:.05s}.l3fade .l3tr:nth-child(n+5){animation-delay:.1s}.l3fade .l3tr:nth-child(n+7){animation-delay:.15s}.l3fade .l3tr:nth-child(n+9){animation-delay:.2s}.l3tr.me{outline:2px solid #2453D8;border-radius:12px}
.l3you{margin-top:22px;text-align:center;border:2px solid #BFD3FA}.l3youh{display:inline-block;margin-top:-32px;padding:5px 18px;border-radius:999px;background:#13245A;color:#F4D58D;font-weight:900;letter-spacing:1px;font-size:.85rem}
.l3youb{display:flex;align-items:center;justify-content:center;gap:16px;margin:10px 0;flex-wrap:wrap}.l3rank{font:900 2rem var(--b);padding:6px 16px;border-radius:16px;background:#EEF2FB;color:var(--nv)}
.l3youb b{display:block;font:900 1.4rem var(--b);text-align:left}.l3pts{display:inline-block;padding:5px 14px;border-radius:999px;background:#FFF3D1;color:#7A5200;font-weight:900;font-size:1.1rem}
.l3keep{display:inline-block;padding:5px 16px;border-radius:999px;background:#DCFCE7;color:#065F46;font-weight:800}
.l3stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px}.l3stats div{text-align:center;padding:12px 6px;border-radius:16px;background:#fff;border:1px solid var(--line)}.l3stats b{display:block;font:900 1.4rem var(--b);color:var(--nv)}.l3stats small{color:var(--dim);font-weight:700}
.l3h{font:800 1.2rem var(--b);margin:0 0 10px;color:var(--nv)}
.l3go{display:inline-flex;align-items:center;justify-content:center;gap:10px;border:0;cursor:pointer;color:#13245A;font:800 1.08rem var(--b);padding:13px 26px;border-radius:14px;background:linear-gradient(180deg,#F4D58D,#E3A72F);box-shadow:0 4px 0 #B9831C;margin:14px auto 0;touch-action:manipulation}
.l3wrap>.l3go,.l3main>.l3go{display:flex;width:max-content}.l3go:disabled{opacity:.5;cursor:not-allowed}.l3go:active:not(:disabled){transform:translateY(2px);box-shadow:0 2px 0 #B9831C}
.l3ex{padding:14px 18px;border-radius:16px;background:#FFF9E6;border:1px solid #FDE68A;font-weight:600}
.l3fb{text-align:center;padding:22px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#16A34A,#0E9F8E)}
.l3fb.bad{background:linear-gradient(135deg,#E11D48,#F97316)}.l3fbi{font-size:3.4rem;animation:l3pop .5s cubic-bezier(.2,1.6,.4,1) both}.l3fb h2{color:#fff;margin:4px 0}.l3gain{font:900 1.5rem var(--b)}
.l3mebadge{display:flex;align-items:center;gap:8px;min-width:0;max-width:calc(100vw - 130px);padding:4px 12px 4px 4px;border-radius:999px;background:#fff;border:1px solid #DCE6F5;font-weight:800;color:#13245A}.l3mebadge .l3av{width:32px;height:32px;font-size:1.1rem}.l3mebadge b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.l3mebadge em{font-style:normal;color:#B9831C;white-space:nowrap}
.l3join{max-width:500px;margin:0 auto;text-align:center}.l3joinh{margin:-6px auto 6px}.l3join h2{margin:6px 0;color:var(--nv)}
.l3lab{display:block;text-align:left;font-weight:800;margin-top:14px}.l3in{display:block;width:100%;margin-top:6px;height:54px;padding:0 16px;border-radius:14px;border:2px solid #C9D4EA;font-size:1.15rem;background:#fff;color:#13245A}
.l3in:focus{outline:0;border-color:#2453D8}.l3in.pin{text-align:center;font:900 1.8rem var(--b);letter-spacing:8px}
.l3pick{display:flex;justify-content:center;gap:10px;margin-top:8px;flex-wrap:wrap}.l3pick button{border:0;background:none;padding:3px;border-radius:50%;cursor:pointer}.l3pick button .l3av{width:56px;height:56px}
.l3pick button.on .l3av{border-color:#E3A72F;box-shadow:0 0 0 3px #E3A72F}
.l3pinbox{text-align:center}.l3pinbox small{display:block;margin-top:10px;font-weight:900;letter-spacing:2px;color:var(--dim)}.l3pin{font:900 clamp(3rem,9vw,5rem) var(--b);letter-spacing:6px;color:#13245A}
.l3joined{display:flex;flex-wrap:wrap;gap:8px;max-height:420px;overflow:auto}.l3jp{display:flex;align-items:center;gap:8px;padding:4px 14px 4px 4px;border-radius:999px;background:var(--bg2);font-weight:800}.l3jp .l3av{width:36px;height:36px;font-size:1.2rem}.l3new{animation:l3fade .25s ease-out both}
.l3waitc{text-align:center;max-width:500px;margin:20px auto}.l3waitc h2{color:var(--nv)}
.l3dots{display:flex;gap:8px;justify-content:center;margin-top:10px}.l3dots i{width:10px;height:10px;border-radius:50%;background:#2453D8;animation:l3dot 1.4s infinite}.l3dots i:nth-child(2){animation-delay:.2s}.l3dots i:nth-child(3){animation-delay:.4s}
@keyframes l3dot{50%{opacity:.25}}
[data-theme=dark] .l3card,[data-theme=dark] .l3q,[data-theme=dark] .l3opt,[data-theme=dark] .l3stats div,[data-theme=dark] .l3in,[data-theme=dark] .l3pname,[data-theme=dark] .l3timer{background:#13203F;color:#E6EEFF;border-color:#24345E}
[data-theme=dark] .l3wrap{--bg2:#0F1A35;--line:#24345E;color:#E6EEFF}[data-theme=dark] .l3qt,[data-theme=dark] .l3bigh h1,[data-theme=dark] .l3lbh h3,[data-theme=dark] .l3h,[data-theme=dark] .l3lock h3,[data-theme=dark] .l3pname b,[data-theme=dark] .l3stats b,[data-theme=dark] .l3waitc h2,[data-theme=dark] .l3join h2,[data-theme=dark] .l3opt{color:#E6EEFF}
@media(max-width:900px){.l3grid,.l3grid.wide{grid-template-columns:1fr}}
@media(max-width:560px){.l3opts{grid-template-columns:1fr}.l3art{display:none}.l3q{padding:16px 84px 24px 16px;min-height:110px}.l3tbar{padding:10px 14px}.l3book{width:42px;height:42px;font-size:1.6rem}
 .l3th,.l3tr{grid-template-columns:40px minmax(0,1fr) 80px;padding:8px}.l3table:has(.hm) .l3th,.l3table:has(.hm) .l3tr{grid-template-columns:36px minmax(0,1fr) 62px 76px}.hm{display:none}
 .l3pav .l3av,.l3pod.big .l3pav .l3av{width:54px;height:54px}.l3pc.s1 .l3pav .l3av,.l3pod.big .l3pc.s1 .l3pav .l3av{width:64px;height:64px}.l3pname b{font-size:1rem}.l3pname small{max-width:86px}
 .l3stats{grid-template-columns:1fr 1fr}.l3barl{font-size:.9rem}.l3face .l3av{width:38px;height:38px}}
@media(prefers-reduced-motion:reduce){.l3wrap *,.l3fade{animation:none!important;transition:none!important}.l3drain{display:none}}
@media print{.l3head,.l3go,.btn{display:none!important}.l3card{box-shadow:none}}
`;
document.head.appendChild(css);
if (typeof view !== 'undefined' && view === 'live') render();
})();
