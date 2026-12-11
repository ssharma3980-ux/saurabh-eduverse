/* Live Quiz v3 — Saurabh Eduverse.
   New look (glass cards, podium, live leaderboard), "Student name" instead of nickname,
   live "players locked in" progress, and a host results dashboard with every participant's score. */
(function () {
'use strict';
if (typeof LQ === 'undefined') return;
const AVS = ['a1', 'a2', 'a3', 'a4', 'a5'];
const okAv = a => AVS.includes(a) || LQAV.includes(a);
const AV = (a, cls = '') => AVS.includes(a) ? `<img class="l3av ${cls}" src="home/lq/av/${a}.webp" alt="" loading="lazy">` : `<span class="l3av l3emo ${cls}">${esc(a || '🙂')}</span>`;
const fmt = n => Number(n || 0).toLocaleString('en-IN');
const MAXN = 24;

/* ---------- title + picture for the quiz ---------- */
function quizTitle() {
  const s = LQ.set || {};
  if (s.src === 'eng') return 'English Quiz'; if (s.src === 'gk') return 'GK Quiz'; if (s.src === 'file') return 'Class Quiz';
  return (s.subj || s.cls ? (s.subj || s.cls) + ' Quiz' : 'Live Quiz').slice(0, 40);
}
function quizArt(t) {
  t = String(t || '').toLowerCase();
  const M = [['english', '📖', '✏️'], ['gk', '🌍', '💡'], ['math', '📐', '➗'], ['physic', '⚛️', '🧲'], ['chem', '⚗️', '🧪'], ['bio', '🧬', '🌿'], ['science', '🔬', '🧪'], ['hindi', '📜', '✍️'], ['social', '🗺️', '🏛️'], ['history', '🏛️', '📜'], ['geo', '🗺️', '⛰️'], ['computer', '💻', '⌨️'], ['neet', '🩺', '🧬'], ['jee', '📐', '⚛️']];
  const m = M.find(x => t.includes(x[0])) || ['', '🏆', '⭐'];
  return `<div class="l3art" aria-hidden="true"><span class="b">${m[1]}</span><span class="s">${m[2]}</span><i></i></div>`;
}

/* ---------- player list (names up to 24 letters, picture avatars) ---------- */
let _bt = 0, _lastLk = -1;
lqPeers = function (ps) {
  const P = {}; LQ.names = LQ.names || {}; LQ.avs = LQ.avs || {};
  ps.forEach(p => {const r = p.presence || {}; if (r.role === 'p' && typeof r.name === 'string') {
    const name = String(r.name).slice(0, MAXN), av = okAv(r.av) ? r.av : 'a1';
    LQ.names[p.peer] = name; LQ.avs[p.peer] = av; P[p.peer] = {name, av, a: r.a && typeof r.a === 'object' ? r.a : null}}});
  LQ.players = P;
  if (LQ.phase === 'q') {
    const n = Object.keys(P).length, ans = Object.values(P).filter(x => x.a && x.a.qi === LQ.qi).length;
    if (ans !== _lastLk) {_lastLk = ans; if (view === 'live') l3LockUI(ans, n); clearTimeout(_bt); _bt = setTimeout(lqBroadcast, 300)}
    if (n && ans >= n) lqReveal();
  } else if (LQ.phase === 'lobby' && view === 'live') render();
};
lqBoard = function () {
  const P = LQ.players; const ids = Object.keys(P).concat(Object.keys(LQ.sc).filter(k => !P[k]));
  return ids.map(id => ({id, name: (P[id] || {}).name || (LQ.names || {})[id] || 'Student', av: (P[id] || {}).av || (LQ.avs || {})[id] || 'a1', sc: LQ.sc[id] || 0, g: LQ.gain[id] || 0, ok: (LQ.ok || {})[id] || 0}))
    .sort((a, b) => b.sc - a.sc || b.ok - a.ok || a.name.localeCompare(b.name));
};
lqBroadcast = function () {
  if (!LQ.g) return; const q = LQ.qs[LQ.qi]; const b = lqBoard(); const res = {}; b.forEach((p, i) => res[p.id] = [p.sc, i + 1, p.g, p.ok]);
  const P = Object.values(LQ.players), lk = P.filter(x => x.a && x.a.qi === LQ.qi).length;
  const data = {pin: LQ.pin, ph: LQ.phase, qi: LQ.qi, n: LQ.qs.length, T: LQ.T, left: LQ.phase === 'q' ? Math.max(0, LQ.endAt - Date.now()) : 0, tt: quizTitle(),
    q: (LQ.phase === 'q' || LQ.phase === 'reveal') && q ? {q: q.q, o: q.o} : null, c: LQ.phase === 'reveal' ? q.a : null,
    top: b.slice(0, 10).map(p => [p.name, p.av, p.sc, p.ok]), res, lk: [lk, P.length],
    pl: Object.entries(LQ.players).slice(0, 30).map(([id, p]) => [p.name, p.av, p.a && p.a.qi === LQ.qi ? 1 : 0])};
  let s = JSON.stringify(data);
  if (s.length > 3900) {data.pl = data.pl.slice(0, 10); data.top = data.top.slice(0, 5); s = JSON.stringify(data)}
  if (s.length > 3900 && data.q && q) data.q = {q: q.q.slice(0, 300), o: q.o.map(o => o.slice(0, 60))};
  LQ.g.emit('lq', data).catch(() => {});
};
const _next = lqNext; lqNext = function () {_lastLk = -1; return _next.apply(this, arguments)};

/* ---------- join with student name ---------- */
lqJoin = async function () {
  const pin = (document.getElementById('lqPin').value || '').replace(/\D/g, '');
  const name = (document.getElementById('lqName').value || '').replace(/\s+/g, ' ').trim().slice(0, MAXN);
  if (pin.length !== 6) {alert('Enter the 6-digit game PIN.'); return}
  if (name.length < 2) {alert('Enter your name (student name).'); return}
  if (!LQR) {alert('Live join is not available on this page.'); return}
  store.set('lqStudent', name);
  const av = okAv(LQ.av) ? LQ.av : AVS[Math.floor(Math.random() * AVS.length)]; store.set('lqAv', av);
  LQ.v = 'player'; LQ.me = {pin, name, av, st: null, ans: null, last: Date.now(), xpq: -1}; render();
  try {
    LQ.pg = await LQR.join('lq-' + pin); LQ.pg.presence({role: 'p', name, av, a: null});
    LQ.pg.on('lq', m => {const d = m.data; if (!d || d.pin !== pin) return; const prev = LQ.me.st; LQ.me.st = d; LQ.me.last = Date.now(); LQ.me.peer = LQ.me.peer || (LQ.pg.peers().find(p => p.sameTab) || {}).peer;
      if (d.ph === 'q' && (!prev || prev.qi !== d.qi || prev.ph !== 'q')) {LQ.me.ans = null; LQ.me.endAt = Date.now() + d.left}
      if (d.ph === 'reveal' && LQ.me.xpq !== d.qi) {LQ.me.xpq = d.qi; const ok = LQ.me.ans && LQ.me.ans.qi === d.qi && LQ.me.ans.k === d.c; lqChime(ok); gAward(ok ? 10 : 0, {q: LQ.me.ans ? 1 : 0, c: ok ? 1 : 0})}
      if (d.ph === 'end' && (!prev || prev.ph !== 'end')) gAward(5, {live: 1});
      if (!prev || prev.ph !== d.ph || prev.qi !== d.qi || d.ph === 'lobby') render();
      else if (d.ph === 'q') {if (d.lk) l3LockUI(d.lk[0], d.lk[1], d.pl); l3LiveBoard(d)}});
    clearInterval(LQ.ptick); LQ.ptick = setInterval(() => {const el = document.getElementById('lqPT'); if (el && LQ.me.endAt) {const s = Math.max(0, Math.ceil((LQ.me.endAt - Date.now()) / 1000)); el.textContent = s; const r = el.closest('.l3timer'); if (r && LQ.me.st) r.style.setProperty('--p', Math.max(0, (LQ.me.endAt - Date.now()) / (LQ.me.st.T * 1000)))}}, 250); render();
  } catch (e) {alert('Could not join (' + (e && e.code || 'error') + '). Check the PIN.'); LQ.v = 'join'; render()}
};

/* ---------- live UI pieces ---------- */
function lockBox(lk, n, pl, title) {
  const segs = Math.max(1, Math.min(n || 1, 10)), on = n ? Math.round(lk / n * segs) : 0;
  const people = (pl || []).slice(0, 12);
  return `<div class="l3lock" id="l3lock">${title ? `<div class="l3lockic">🔒</div><h3>${title}</h3><p class="l3wait">Waiting for everyone…</p>` : ''}
 <div class="l3bar"><span class="l3barl">👥 <b id="l3lk">${lk} / ${n}</b> players locked in</span><span class="l3segs">${Array.from({length: segs}, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('')}</span><span class="l3done ${n && lk >= n ? 'on' : ''}">✔</span></div>
 ${people.length ? `<div class="l3faces">${people.map(([nm, av, ok]) => `<span class="l3face ${ok ? 'ok' : ''}" title="${esc(nm)}">${AV(av)}${ok ? '<i>✔</i>' : ''}</span>`).join('')}${(pl || []).length > 12 ? `<span class="l3more">+${pl.length - 12}</span>` : ''}</div>` : ''}</div>`;
}
window.l3LockUI = function (lk, n, pl) {
  const box = document.getElementById('l3lock'); if (!box) return;
  if (!pl && LQ.players) pl = Object.values(LQ.players).map(p => [p.name, p.av, p.a && p.a.qi === LQ.qi ? 1 : 0]);
  const title = box.querySelector('h3') ? box.querySelector('h3').textContent : '';
  box.outerHTML = lockBox(lk, n, pl, title);
};
function laurel(cls) {return `<svg class="l3laurel ${cls}" viewBox="0 0 60 40" aria-hidden="true"><g fill="currentColor">${[0, 1, 2, 3].map(i => `<ellipse cx="${10 + i * 2}" cy="${32 - i * 7}" rx="5" ry="2.4" transform="rotate(${-50 + i * 12} ${10 + i * 2} ${32 - i * 7})"/><ellipse cx="${50 - i * 2}" cy="${32 - i * 7}" rx="5" ry="2.4" transform="rotate(${50 - i * 12} ${50 - i * 2} ${32 - i * 7})"/>`).join('')}</g></svg>`}
function podium(rows, big) {
  const p = [rows[1], rows[0], rows[2]], cl = ['s2', 's1', 's3'], nn = [2, 1, 3];
  return `<div class="l3pod ${big ? 'big' : ''}">${p.map((r, i) => r ? `<div class="l3pc ${cl[i]}" style="animation-delay:${[.25, 0, .45][i]}s"><div class="l3pav">${i === 1 ? '<span class="l3crown">👑</span>' : ''}${AV(r.av)}</div>
<div class="l3pname"><small>${esc(r.name)}</small><b>${fmt(r.sc)}</b></div><div class="l3block">${laurel('')}<span>${nn[i]}</span></div></div>` : `<div class="l3pc ${cl[i]} empty"><div class="l3block"><span>${nn[i]}</span></div></div>`).join('')}<div class="l3base"></div></div>`;
}
function rowsFromTop(top) {return (top || []).map(r => ({name: String(r[0]), av: r[1], sc: +r[2] || 0, ok: +r[3] || 0}))}
function boardCard(rows, title, sub, extra) {
  return `<div class="l3card l3lb"><div class="l3lbh"><span class="l3troph">🏆</span><div><h3>${title}</h3><small>${sub}</small></div></div>${podium(rows)}
<div class="l3list">${rows.slice(3, 6).map((r, i) => `<div class="l3li"><b>${i + 4}.</b>${AV(r.av)}<span>${esc(r.name)}</span><em>${fmt(r.sc)}</em></div>`).join('')}</div>${extra || ''}</div>`;
}
window.l3LiveBoard = function (d) {
  const el = document.getElementById('l3live'); if (!el || !d || !d.top) return;
  el.outerHTML = `<div id="l3live">${boardCard(rowsFromTop(d.top), 'Live Leaderboard', 'Top players in this quiz (live)')}</div>`;
};
function table(rows, meId, opts = {}) {
  return `<div class="l3card l3table"><div class="l3th"><span>#</span><span>Student</span>${opts.full ? '<span>Correct</span><span class="hm">Accuracy</span>' : ''}<span>Points</span></div>
${rows.map((r, i) => `<div class="l3tr ${i < 3 ? 'm' + (i + 1) : ''} ${r.id && r.id === meId ? 'me' : ''}" style="animation-delay:${Math.min(i, 14) * .04}s"><span class="rk">${i < 3 ? ['🏆', '🥈', '🥉'][i] : ''}${i + 1}</span><span class="nm">${AV(r.av)}<b>${esc(r.name)}</b></span>${opts.full ? `<span>${r.ok} / ${opts.total}</span><span class="hm">${opts.total ? Math.round(100 * r.ok / opts.total) : 0}%</span>` : ''}<em>${fmt(r.sc)}</em></div>`).join('') || '<p class="dim" style="padding:14px">No players yet.</p>'}</div>`;
}
function titleBar(tt, right) {
  return `<div class="l3tbar"><div class="l3tl"><span class="l3book">📖</span><div><h2>${esc(tt)}</h2><span class="l3chip"><i></i>Multiplayer • Live Quiz</span></div></div>${right || '<span class="l3livepill">((•)) Live Quiz</span>'}</div>`;
}
function qCard(qhtml, tt, sideTimer) {return `<div class="l3q"><div class="l3qt">${qhtml}</div>${quizArt(tt)}${sideTimer || ''}</div>`}
function timer(id, sec, p) {return `<div class="l3timer" style="--p:${p}"><b id="${id}">${sec}</b><small>sec</small></div>`}
function opts(q, o = {}) {
  const C = [['#7A5AF8', 'A'], ['#0EA5E9', 'B'], ['#F59E0B', 'C'], ['#14B8A6', 'D']];
  return `<div class="l3opts">${q.o.map((t, k) => {const st = o.c == null ? '' : k === o.c ? ' ok' : ' dim'; const n = o.dist ? o.dist[k] : null;
    return `<button class="l3opt${st}${o.sel === k ? ' sel' : ''}" style="--c:${C[k][0]};animation-delay:${k * .06}s" ${o.click ? `onclick="lqAnswer(${k})"` : 'disabled'}><span class="l3k">${o.c != null && k === o.c ? '✔' : C[k][1]}</span><span class="l3ot">${t}</span>${n != null ? `<em>${n}</em>` : ''}</button>`}).join('')}</div>`;
}
function head(extra) {
  const mute = store.get('lqMute', false);
  return `<div class="l3head"><button class="l3back" onclick="lqExit()" title="Exit">←</button><div class="l3hr">${extra || ''}<button class="l3snd" onclick="store.set('lqMute',${!mute});render()" title="Sound">${mute ? '🔇' : '🔊'}</button></div></div>`;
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
  return head() + `<div class="l3wrap"><div class="l3card l3join"><div class="l3joinh">${AV(av, 'xl')}</div><h2>Join a live quiz</h2><p class="dim">Enter the game PIN from your teacher's screen and your name.</p>
<label class="l3lab">Game PIN<input id="lqPin" class="l3in pin" inputmode="numeric" maxlength="6" placeholder="123 456" autocomplete="off"></label>
<label class="l3lab">Student name<input id="lqName" class="l3in" maxlength="${MAXN}" placeholder="Your full name, e.g. Riya Sharma" value="${esc(nm)}" autocomplete="name"></label>
<div class="l3lab">Choose your picture</div><div class="l3pick">${AVS.map(a => `<button class="${a === av ? 'on' : ''}" onclick="LQ.av='${a}';store.set('lqAv','${a}');render()" title="Avatar">${AV(a)}</button>`).join('')}</div>
<button class="l3go" onclick="lqJoin()" ${LQR ? '' : 'disabled'}>Join game ➜</button>${LQR ? '' : '<p class="small dim">Live join is not available on this page. Ask your teacher to use Team mode.</p>'}
<p class="small dim" style="margin-top:8px">Your name is shown to your teacher and class on the leaderboard.</p></div></div>`;
}
function hostView() {
  const L = LQ, q = L.qs[L.qi], np = Object.keys(L.players).length, tt = quizTitle();
  const board = lqBoard(), lk = Object.values(L.players).filter(x => x.a && x.a.qi === L.qi).length;
  const pl = Object.values(L.players).map(p => [p.name, p.av, p.a && p.a.qi === L.qi ? 1 : 0]);
  if (L.phase === 'lobby') return head() + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3card l3pinbox"><p>Students join on <b>Saurabh Eduverse → 🎮 Live Quiz → Join</b></p><small>Game PIN</small><div class="l3pin">${L.pin.slice(0, 3)} ${L.pin.slice(3)}</div>
<button class="l3go" onclick="lqNext()" ${np ? '' : 'disabled'}>▶ Start game · ${L.qs.length} questions</button></div>
<div class="l3card"><h3 class="l3h">Students joined · ${np}</h3><div class="l3joined">${np ? Object.values(L.players).map((p, i) => `<span class="l3jp" style="animation-delay:${i * .03}s">${AV(p.av)}<b>${esc(p.name)}</b></span>`).join('') : '<p class="dim">Waiting for students to join…</p>'}</div></div></div></div>`;
  if (L.phase === 'q') {const left = Math.max(0, L.endAt - Date.now());
    return head(`<span class="l3pill">Q ${L.qi + 1} / ${L.qs.length}</span>`) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(q.q, tt, timer('lqT', Math.ceil(left / 1000), left / (L.T * 1000)))}${opts(q)}
<div class="l3card">${lockBox(lk, np, pl, '')}<div style="text-align:center;margin-top:10px"><button class="l3ghost" onclick="lqReveal()">⏭ Show answer now</button></div><span id="lqAns" hidden>${lk} / ${np}</span></div></div>
<div id="l3live">${boardCard(board, 'Live Leaderboard', 'Top players in this quiz (live)')}</div></div></div>`}
  if (L.phase === 'reveal') return head(`<span class="l3pill">Q ${L.qi + 1} / ${L.qs.length}</span>`) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(q.q, tt)}${opts(q, {c: q.a, dist: L.dist})}
${q.ex ? `<div class="l3ex">💡 ${q.ex}</div>` : ''}<button class="l3go" onclick="lqToBoard()">Leaderboard ➜</button></div>
<div>${boardCard(board, 'Live Leaderboard', 'After question ' + (L.qi + 1))}</div></div></div>`;
  if (L.phase === 'board') return head() + `<div class="l3wrap"><div class="l3grid wide"><div><div class="l3bigh">${laurel('l')}<span>🏆</span><h1>Live Quiz Leaderboard</h1>${laurel('r')}</div><span class="l3sub">After question ${L.qi + 1} of ${L.qs.length}</span>${podium(board, 1)}</div>
${table(board.slice(0, 10))}</div><button class="l3go" onclick="lqNext()">${L.qi + 1 < L.qs.length ? 'Next question ➜' : '🏁 Final results'}</button></div>`;
  if (L.phase === 'end') {const tot = L.qs.length, avg = board.length ? Math.round(board.reduce((a, r) => a + r.ok, 0) / board.length / Math.max(1, tot) * 100) : 0;
    return head() + `<div class="l3wrap">${typeof llBurst === 'function' ? llBurst(24) : ''}<div class="l3bigh">${laurel('l')}<span>🏆</span><h1>Final Results</h1>${laurel('r')}</div><span class="l3sub">${esc(tt)} · ${tot} questions · ${board.length} students</span>
<div class="l3grid wide"><div>${podium(board, 1)}<div class="l3stats"><div><b>${board.length}</b><small>Students</small></div><div><b>${tot}</b><small>Questions</small></div><div><b>${avg}%</b><small>Class accuracy</small></div><div><b>${board[0] ? fmt(board[0].sc) : 0}</b><small>Top score</small></div></div></div>
<div><h3 class="l3h">📋 Host dashboard — all students</h3>${table(board, null, {full: 1, total: tot})}</div></div>
<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="l3go" onclick="l3CSV()">⬇ Download results (CSV)</button><button class="btn ghost" onclick="window.print()">🖨 Print</button><button class="btn p" onclick="lqStop();LQ.v='setup';render()">🔁 Play again</button><button class="btn ghost" onclick="lqExit()">Exit</button></div>
<p class="small dim" style="text-align:center;margin-top:8px">Results are also saved to the Quiz Results page.</p></div>`}
  return '';
}
function playerView() {
  const m = LQ.me, st = m.st; const r = st && m.peer && st.res && st.res[m.peer];
  const me = `<span class="l3mebadge">${AV(m.av)}<b>${esc(m.name)}</b>${r ? `<em>${fmt(r[0])} pts · #${r[1]}</em>` : ''}</span>`;
  if (!st || st.ph === 'lobby') return head() + `<div class="l3wrap"><div class="l3card l3waitc"><div class="l3bounce">${AV(m.av, 'xl')}</div><h2>You're in, ${esc(m.name)}!</h2><p>Look for your name on the big screen. The quiz starts soon… 👀</p><div class="l3dots"><i></i><i></i><i></i></div></div></div>`;
  const tt = st.tt || 'Live Quiz', rows = rowsFromTop(st.top);
  if (st.ph === 'q' && st.q) {
    const locked = m.ans && m.ans.qi === st.qi, left = Math.max(0, (m.endAt || 0) - Date.now());
    return head(me) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main">${qCard(lqClean(st.q.q), tt, timer('lqPT', Math.ceil(left / 1000), left / (st.T * 1000)))}
${locked ? `<div class="l3card">${lockBox((st.lk || [0, 0])[0], (st.lk || [0, 0])[1], st.pl, 'Answer locked in!')}</div>` : opts({o: st.q.o.map(lqClean)}, {click: true})}
<p class="small dim" style="text-align:center">Question ${st.qi + 1} of ${st.n}</p></div><div id="l3live">${boardCard(rows, 'Live Leaderboard', 'Top players in this quiz (live)')}</div></div></div>`;
  }
  if (st.ph === 'reveal') {const ok = m.ans && m.ans.qi === st.qi && m.ans.k === st.c, ans = m.ans && m.ans.qi === st.qi;
    return head(me) + `<div class="l3wrap">${titleBar(tt)}<div class="l3grid"><div class="l3main"><div class="l3fb ${ok ? 'ok' : 'bad'}">${ok && typeof llBurst === 'function' ? llBurst() : ''}<div class="l3fbi">${ok ? '🎉' : ans ? '😮' : '⏰'}</div><h2>${ok ? 'Correct!' : ans ? 'Not this time' : "Time's up"}</h2>${r && r[2] ? `<p class="l3gain">+${fmt(r[2])} points</p>` : ''}${r ? `<p>You are <b>#${r[1]}</b> with <b>${fmt(r[0])}</b> points</p>` : ''}</div>
${st.q ? opts({o: st.q.o.map(lqClean)}, {c: st.c, sel: ans ? m.ans.k : null}) : ''}</div><div>${boardCard(rows, 'Live Leaderboard', 'After question ' + (st.qi + 1))}</div></div></div>`}
  if (st.ph === 'board' || st.ph === 'end') {const end = st.ph === 'end';
    const myRow = r ? `<div class="l3card l3you">${end && r[1] <= 3 && typeof llBurst === 'function' ? llBurst(24) : ''}<span class="l3youh">📍 YOUR POSITION</span><div class="l3youb"><span class="l3rank">#${r[1]}</span>${AV(m.av, 'lg')}<div><b>You</b><span class="l3pts">${fmt(r[0])} points</span></div></div><span class="l3keep">${r[1] === 1 ? '🏆 You are the champion!' : r[1] <= 3 ? '🎉 Top 3 — brilliant!' : 'Keep going!'}</span></div>` : '';
    return head() + `<div class="l3wrap"><div class="l3grid wide"><div><div class="l3bigh">${laurel('l')}<span>🏆</span><h1>${end ? 'Final Leaderboard' : 'Live Quiz Leaderboard'}</h1>${laurel('r')}</div><span class="l3sub">${end ? esc(tt) + ' · Game over!' : 'After question ' + (st.qi + 1) + ' of ' + st.n}</span>${podium(rows, 1)}${myRow}</div>
${table(rows.map((x, i) => ({...x, id: r && r[1] === i + 1 ? m.peer : null})), m.peer)}</div>${end ? '<div class="row" style="justify-content:center;margin-top:12px"><button class="l3go" onclick="lqExit()">Done</button></div>' : ''}</div>`}
  return head(me) + `<div class="l3wrap"><div class="l3card l3waitc"><div class="l3dots"><i></i><i></i><i></i></div><p>Waiting…</p></div></div>`;
}
const _live = V.live;
V.live = function () {
  const L = LQ;
  if (L.v === 'join') return joinView();
  if (L.v === 'host' && L.mode !== 'team') return hostView();
  if (L.v === 'player' && L.me) return playerView();
  return _live.apply(this, arguments);
};
/* keep host timer ring moving */
setInterval(() => {if (LQ.v === 'host' && LQ.phase === 'q' && LQ.mode !== 'team') {const el = document.getElementById('lqT'); if (el) {const r = el.closest('.l3timer'); if (r) r.style.setProperty('--p', Math.max(0, (LQ.endAt - Date.now()) / (LQ.T * 1000)))}}}, 200);

/* ---------- styles ---------- */
const css = document.createElement('style'); css.textContent = `
.l3wrap{--nv:#0B1F5C;--bl:#1D3FD0;color:var(--nv);max-width:1280px;margin:0 auto}
.l3head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}.l3hr{display:flex;align-items:center;gap:8px;min-width:0;flex:0 1 auto}
.l3snd,.l3back{flex:none}.l3snd{width:42px;height:42px;border-radius:50%;border:1.5px solid #D6E0F5;background:#fff;font-size:1.1rem;cursor:pointer}
.l3ghost{border:1.5px solid #C9D4EA;background:#fff;color:#0B1F5C;border-radius:999px;padding:8px 18px;font-weight:800;cursor:pointer}.l3back{width:42px;height:42px;border-radius:50%;border:1.5px solid #D6E0F5;background:#fff;font-size:1.2rem;cursor:pointer;color:#0B1F5C}
.l3card{position:relative;border-radius:26px;padding:18px;background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(236,242,253,.9));border:1.5px solid #fff;box-shadow:0 18px 40px rgba(20,50,130,.14),0 0 0 1px #DCE5F7;backdrop-filter:blur(10px)}
.l3grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:18px;align-items:start}.l3grid.wide{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.l3main{display:flex;flex-direction:column;gap:14px}
.l3av{width:44px;height:44px;border-radius:50%;object-fit:cover;flex:none;background:#E4ECFB;display:inline-grid;place-items:center;font-size:1.5rem;box-shadow:0 0 0 3px #fff,0 4px 10px rgba(20,50,130,.18)}
.l3av.lg{width:76px;height:76px;font-size:2.4rem}.l3av.xl{width:110px;height:110px;font-size:3.4rem}
.l3tbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap;padding:14px 18px}
.l3tl{display:flex;align-items:center;gap:14px}.l3book{font-size:3rem;filter:drop-shadow(0 6px 8px rgba(20,50,130,.25))}
.l3tl h2{font:800 clamp(1.5rem,3.4vw,2.2rem)/1.1 var(--d,Georgia);margin:0;color:var(--nv)}
.l3chip{display:inline-flex;align-items:center;gap:8px;margin-top:6px;padding:5px 14px;border-radius:999px;background:#E6F0FF;border:1px solid #C9DAF8;font-weight:700;font-size:.95rem}.l3chip i{width:12px;height:12px;border-radius:50%;background:#16A34A;box-shadow:0 0 0 3px #BBF7D0}
.l3livepill{padding:9px 18px;border-radius:999px;background:#FFE4E6;color:#E11D48;font-weight:900;border:1.5px solid #FECDD3;animation:l3pulse 1.8s ease-in-out infinite}@keyframes l3pulse{50%{box-shadow:0 0 0 8px rgba(225,29,72,.08)}}
.l3pill{flex:none;padding:7px 14px;border-radius:999px;background:#fff;border:1.5px solid #D6E0F5;font-weight:900}
.l3q{position:relative;display:flex;align-items:center;gap:14px;min-height:170px;padding:22px 26px;border-radius:26px;background:linear-gradient(120deg,#F5F9FF,#E3EEFF 55%,#EDE7FF);border:1.5px solid #fff;box-shadow:0 18px 40px rgba(20,50,130,.14),0 0 0 1px #DCE5F7;overflow:hidden;animation:l3in .5s cubic-bezier(.2,1.2,.4,1)}
.l3qt{flex:1;font:800 clamp(1.25rem,3vw,2.1rem)/1.3 var(--b);color:var(--nv);z-index:1}
.l3art{position:relative;width:150px;height:130px;flex:none}.l3art .b{position:absolute;right:20px;top:4px;font-size:5.4rem;filter:drop-shadow(0 12px 14px rgba(20,50,130,.3));animation:l3bob 3s ease-in-out infinite}
.l3art .s{position:absolute;right:0;bottom:6px;font-size:2.6rem;animation:l3bob 3s 1s ease-in-out infinite}.l3art i{position:absolute;left:10px;right:0;bottom:0;height:18px;border-radius:50%;background:radial-gradient(#E9D9B8,transparent 70%)}
@keyframes l3bob{50%{transform:translateY(-8px) rotate(3deg)}}
.l3timer{position:absolute;top:12px;right:14px;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;align-content:center;background:conic-gradient(#2453D8 calc(var(--p,1)*360deg),#DCE5F7 0);z-index:2}
.l3timer:before{content:"";position:absolute;inset:6px;border-radius:50%;background:#fff}.l3timer b,.l3timer small{position:relative;line-height:1}.l3timer b{font:900 1.35rem var(--b)}.l3timer small{font-size:.65rem;color:#55658A}
.l3opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.l3opt{position:relative;display:flex;align-items:center;gap:12px;text-align:left;padding:16px;border-radius:20px;border:2px solid #fff;background:linear-gradient(180deg,#fff,#EEF3FD);box-shadow:0 8px 0 color-mix(in srgb,var(--c) 45%,#C9D4EA),0 14px 24px rgba(20,50,130,.14);font:800 clamp(1rem,2.2vw,1.2rem) var(--b);color:var(--nv);cursor:pointer;animation:l3in .45s cubic-bezier(.2,1.4,.4,1) both;transition:transform .12s,box-shadow .12s}
.l3opt:hover:not(:disabled){transform:translateY(-3px)}.l3opt:active:not(:disabled){transform:translateY(5px);box-shadow:0 3px 0 color-mix(in srgb,var(--c) 45%,#C9D4EA)}
.l3k{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:900;background:var(--c);box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
.l3ot{flex:1}.l3opt em{font-style:normal;font-weight:900;background:#EEF3FD;border-radius:999px;padding:4px 12px}
.l3opt.ok{background:linear-gradient(180deg,#F0FDF4,#BBF7D0);border-color:#4ADE80}.l3opt.ok .l3k{background:#16A34A}.l3opt.dim{opacity:.45}.l3opt.sel{outline:3px solid #2453D8;outline-offset:2px}.l3opt:disabled{cursor:default}
.l3lock{text-align:center}.l3lockic{font-size:4rem;filter:drop-shadow(0 8px 12px rgba(227,167,47,.5));animation:l3pop .6s cubic-bezier(.2,1.8,.4,1)}
.l3lock h3{display:inline-block;font:900 clamp(1.5rem,4vw,2.2rem) var(--b);margin:4px 0 0;padding:4px 26px;border-radius:999px;background:linear-gradient(180deg,#FFF7E0,#FBE7B5)}
.l3wait{font-style:italic;color:#33456F;margin:6px 0 12px;font-size:1.1rem}
.l3bar{display:flex;align-items:center;gap:12px;padding:10px 16px;border-radius:999px;background:#fff;border:1.5px solid #E2E8F5;box-shadow:0 4px 14px rgba(20,50,130,.08)}
.l3barl{flex:none;font-weight:700;white-space:nowrap}.l3segs{flex:1;display:flex;gap:4px}.l3segs i{flex:1;height:14px;border-radius:999px;background:#E2E8F5;transition:background .4s}.l3segs i.on{background:linear-gradient(180deg,#4ADE80,#16A34A)}
.l3done{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#E2E8F5;color:#fff;font-weight:900;flex:none}.l3done.on{background:#16A34A}
.l3faces{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px}.l3face{position:relative}.l3face .l3av{width:56px;height:56px;font-size:1.8rem}
.l3face i{position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;background:#16A34A;color:#fff;font-size:.7rem;display:grid;place-items:center;font-style:normal;box-shadow:0 0 0 2px #fff;animation:l3pop .4s cubic-bezier(.2,1.8,.4,1)}
.l3face:not(.ok) .l3av{filter:grayscale(.6) opacity(.6)}.l3more{align-self:center;font-weight:900;color:#55658A}
.l3lb .l3lbh{display:flex;align-items:center;gap:12px}.l3troph{font-size:2.6rem;filter:drop-shadow(0 6px 8px rgba(227,167,47,.45))}.l3lbh h3{font:800 1.6rem var(--b);margin:0}.l3lbh small{color:#33456F}
.l3pod{position:relative;display:grid;grid-template-columns:1fr 1.1fr 1fr;align-items:end;gap:0;margin:18px 4px 10px;min-height:250px}
.l3pod.big{min-height:300px;margin-top:48px}
.l3pc{display:flex;flex-direction:column;align-items:center;animation:l3rise .8s cubic-bezier(.2,1.3,.4,1) both}
.l3pav{position:relative;margin-bottom:-10px;z-index:2}.l3pav .l3av{width:78px;height:78px;font-size:2.6rem;box-shadow:0 0 0 5px #fff,0 0 0 8px var(--ring),0 10px 20px rgba(20,50,130,.25)}
.l3pc.s1 .l3pav .l3av{width:96px;height:96px}.l3pod.big .l3pav .l3av{width:96px;height:96px}.l3pod.big .l3pc.s1 .l3pav .l3av{width:118px;height:118px}
.l3crown{position:absolute;top:-30px;left:50%;transform:translateX(-50%);font-size:2.2rem;z-index:3;animation:l3bob 2.4s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(227,167,47,.6))}
.l3pname{position:relative;z-index:3;text-align:center;padding:6px 14px;border-radius:14px;background:linear-gradient(180deg,#fff,var(--tag));box-shadow:0 6px 14px rgba(20,50,130,.15);margin-bottom:-6px;max-width:100%}
.l3pname small{display:block;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:130px}.l3pname b{font:900 1.3rem var(--b)}
.l3block{position:relative;width:100%;display:grid;place-items:center;border-radius:14px 14px 0 0;background:linear-gradient(180deg,var(--b1),var(--b2));box-shadow:inset 0 -10px 0 rgba(0,0,0,.06)}
.l3block span{font:900 2.2rem Georgia,serif;color:var(--num);position:relative}.l3laurel{position:absolute;width:70%;color:var(--num);opacity:.85}
.l3pc.s1{--ring:#E8B93E;--tag:#FFF1C9;--b1:#FDE68A;--b2:#E8B93E;--num:#9A6B00}.l3pc.s1 .l3block{height:120px}
.l3pc.s2{--ring:#C7D0DD;--tag:#EEF2F7;--b1:#F1F5F9;--b2:#C7D0DD;--num:#6B7280}.l3pc.s2 .l3block{height:84px}
.l3pc.s3{--ring:#E9A27A;--tag:#FCE3D3;--b1:#FCDCC8;--b2:#E9A27A;--num:#9A4B1E}.l3pc.s3 .l3block{height:64px}
.l3pod.big .l3pc.s1 .l3block{height:150px}.l3pod.big .l3pc.s2 .l3block{height:110px}.l3pod.big .l3pc.s3 .l3block{height:84px}
.l3pc.empty{opacity:.35}.l3base{position:absolute;left:-2%;right:-2%;bottom:-10px;height:16px;border-radius:50%;background:linear-gradient(180deg,#F7E7C3,#E5C990);z-index:-1}
@keyframes l3rise{from{transform:translateY(40px);opacity:0}}
.l3list{display:flex;flex-direction:column;gap:8px;margin-top:16px}
.l3li{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:16px;background:#fff;box-shadow:0 4px 14px rgba(20,50,130,.08);animation:l3in .4s both}
.l3li b{width:24px;font-size:1.15rem}.l3li span{flex:1;font-weight:800;font-size:1.1rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.l3li em,.l3tr em{font-style:normal;font-weight:900;padding:4px 14px;border-radius:999px;background:linear-gradient(180deg,#FFF6D6,#FBE7A8)}
.l3bigh{display:flex;align-items:center;justify-content:center;gap:10px;color:#C9A227}.l3bigh h1{font:900 clamp(1.7rem,4vw,2.6rem)/1.1 var(--b);color:var(--nv);margin:0}.l3bigh>span{font-size:3rem;filter:drop-shadow(0 6px 8px rgba(227,167,47,.45))}
.l3bigh .l3laurel{position:static;width:54px;opacity:1}.l3bigh .l3laurel.r{transform:scaleX(-1)}
.l3sub{display:table;margin:6px auto 0;padding:5px 18px;border-radius:999px;background:#EDE9FE;color:#4C1D95;font-weight:700}
.l3table{padding:10px}.l3th,.l3tr{display:grid;grid-template-columns:70px minmax(0,1fr) 110px;align-items:center;gap:8px;padding:10px 14px}
.l3table:has(.hm) .l3th,.l3table:has(.hm) .l3tr{grid-template-columns:70px minmax(0,1fr) 90px 90px 110px}
.l3th{font-weight:900;color:#33456F;border-radius:16px;background:#EEF3FD;margin-bottom:6px}
.l3tr{border-radius:16px;background:#fff;margin-bottom:6px;box-shadow:0 3px 10px rgba(20,50,130,.07);animation:l3in .4s both}
.l3tr .rk{font-weight:900;font-size:1.15rem}.l3tr .nm{display:flex;align-items:center;gap:12px;min-width:0}.l3tr .nm b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem}
.l3tr.m1{background:linear-gradient(90deg,#FFF6DC,#FFFDF6)}.l3tr.m2{background:linear-gradient(90deg,#EEF2F7,#fff)}.l3tr.m3{background:linear-gradient(90deg,#FDEBDF,#fff)}
.l3tr.me{outline:3px solid #2453D8}
.l3you{margin-top:16px;text-align:center;border:2px solid #BFD3FA}.l3youh{display:inline-block;margin-top:-34px;padding:6px 20px;border-radius:999px;background:#E6F0FF;color:#1D3FD0;font-weight:900;letter-spacing:1px}
.l3youb{display:flex;align-items:center;justify-content:center;gap:18px;margin:10px 0;flex-wrap:wrap}.l3rank{font:900 2.2rem var(--b);padding:8px 18px;border-radius:18px;background:#E6F0FF}
.l3youb b{display:block;font:900 1.6rem var(--b);text-align:left}.l3pts{display:inline-block;padding:6px 16px;border-radius:999px;background:linear-gradient(180deg,#FFF6D6,#FBE7A8);font-weight:900;font-size:1.2rem}
.l3keep{display:inline-block;padding:6px 18px;border-radius:999px;background:#DCFCE7;color:#065F46;font-weight:800;font-style:italic}
.l3stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}.l3stats div{text-align:center;padding:12px 6px;border-radius:18px;background:#fff;box-shadow:0 4px 14px rgba(20,50,130,.08)}.l3stats b{display:block;font:900 1.5rem var(--b)}.l3stats small{color:#55658A;font-weight:700}
.l3h{font:800 1.25rem var(--b);margin:0 0 10px}
.l3go{display:inline-flex;align-items:center;justify-content:center;gap:10px;border:0;cursor:pointer;color:#fff;font:800 1.08rem var(--b);padding:13px 26px;border-radius:16px;background:linear-gradient(180deg,#2453D8,#0A2C9E);box-shadow:0 8px 18px rgba(20,60,200,.3);margin:14px auto 0}
.l3wrap>.l3go,.l3main>.l3go{display:flex;width:max-content}.l3go:disabled{opacity:.5;cursor:not-allowed}.l3go:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px)}
.l3ex{padding:14px 18px;border-radius:18px;background:#FFF9E6;border:1.5px solid #FDE68A;font-weight:600}
.l3fb{text-align:center;padding:24px;border-radius:26px;color:#fff;background:linear-gradient(135deg,#16A34A,#0EA5A4);box-shadow:0 18px 40px rgba(22,163,74,.3);position:relative;overflow:hidden}
.l3fb.bad{background:linear-gradient(135deg,#F43F5E,#F97316);box-shadow:0 18px 40px rgba(244,63,94,.3)}.l3fbi{font-size:4rem;animation:l3pop .6s cubic-bezier(.2,1.8,.4,1)}.l3fb h2{color:#fff;margin:4px 0}.l3gain{font:900 1.6rem var(--b)}
.l3mebadge{display:flex;align-items:center;gap:8px;min-width:0;max-width:calc(100vw - 130px);padding:4px 12px 4px 4px;border-radius:999px;background:#fff;border:1.5px solid #D6E0F5;font-weight:800}.l3mebadge .l3av{width:34px;height:34px;font-size:1.2rem}.l3mebadge b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.l3mebadge em{font-style:normal;color:#1D3FD0;white-space:nowrap}
.l3join{max-width:520px;margin:0 auto;text-align:center}.l3joinh{margin:-10px auto 6px}.l3join h2{margin:6px 0}
.l3lab{display:block;text-align:left;font-weight:800;margin-top:14px}.l3in{display:block;width:100%;margin-top:6px;height:54px;padding:0 16px;border-radius:14px;border:2px solid #C9D4EA;font-size:1.15rem;background:#fff;color:#0B1F5C}
.l3in:focus{outline:0;border-color:#2453D8;box-shadow:0 0 0 4px #2453D822}.l3in.pin{text-align:center;font:900 1.8rem var(--b);letter-spacing:8px}
.l3pick{display:flex;justify-content:center;gap:10px;margin-top:8px;flex-wrap:wrap}.l3pick button{border:0;background:none;padding:3px;border-radius:50%;cursor:pointer;transition:transform .15s}.l3pick button .l3av{width:58px;height:58px}
.l3pick button.on{transform:scale(1.12)}.l3pick button.on .l3av{box-shadow:0 0 0 3px #fff,0 0 0 6px #2453D8}
.l3pinbox{text-align:center}.l3pinbox small{display:block;margin-top:10px;font-weight:900;letter-spacing:2px;color:#55658A}.l3pin{font:900 clamp(3rem,9vw,5rem) var(--b);letter-spacing:6px;color:#1D3FD0}
.l3joined{display:flex;flex-wrap:wrap;gap:10px;max-height:420px;overflow:auto}.l3jp{display:flex;align-items:center;gap:8px;padding:5px 14px 5px 5px;border-radius:999px;background:#fff;box-shadow:0 4px 12px rgba(20,50,130,.1);font-weight:800;animation:l3pop .45s cubic-bezier(.2,1.8,.4,1) both}
.l3waitc{text-align:center;max-width:520px;margin:20px auto}.l3bounce{animation:l3bob 2s ease-in-out infinite;display:inline-block}
.l3dots{display:flex;gap:8px;justify-content:center;margin-top:10px}.l3dots i{width:12px;height:12px;border-radius:50%;background:#2453D8;animation:l3dot 1.2s infinite}.l3dots i:nth-child(2){animation-delay:.2s}.l3dots i:nth-child(3){animation-delay:.4s}
@keyframes l3dot{50%{transform:translateY(-8px);opacity:.4}}@keyframes l3in{from{transform:translateY(14px);opacity:0}}@keyframes l3pop{from{transform:scale(.3);opacity:0}}
[data-theme=dark] .l3card,[data-theme=dark] .l3q,[data-theme=dark] .l3opt,[data-theme=dark] .l3tr,[data-theme=dark] .l3li,[data-theme=dark] .l3stats div,[data-theme=dark] .l3bar,[data-theme=dark] .l3in{background:#13203F;color:#E6EEFF;border-color:#24345E}
[data-theme=dark] .l3wrap,[data-theme=dark] .l3tl h2,[data-theme=dark] .l3qt,[data-theme=dark] .l3bigh h1{color:#E6EEFF}
@media(max-width:900px){.l3grid,.l3grid.wide{grid-template-columns:1fr}}
@media(max-width:560px){.l3opts{grid-template-columns:1fr}.l3art{width:86px;height:90px}.l3art .b{font-size:3.4rem;right:8px}.l3art .s{font-size:1.8rem}.l3q{padding:18px;min-height:130px}
 .l3th,.l3tr{grid-template-columns:44px minmax(0,1fr) 80px;padding:8px 10px}.l3table:has(.hm) .l3th,.l3table:has(.hm) .l3tr{grid-template-columns:40px minmax(0,1fr) 62px 76px}.hm{display:none}
 .l3pav .l3av{width:58px;height:58px}.l3pc.s1 .l3pav .l3av,.l3pod.big .l3pav .l3av{width:66px;height:66px}.l3pod.big .l3pc.s1 .l3pav .l3av{width:80px;height:80px}.l3pname b{font-size:1.05rem}.l3pname small{max-width:90px}
 .l3stats{grid-template-columns:1fr 1fr}.l3bigh .l3laurel{display:none}.l3barl{font-size:.9rem}}
@media(prefers-reduced-motion:reduce){.l3wrap *{animation:none!important}}
@media print{.l3head,.l3go,.btn{display:none!important}.l3card{box-shadow:none}}
`;
document.head.appendChild(css);
if (typeof view !== 'undefined' && view === 'live') render();
})();
