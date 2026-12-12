/* English Academy — Word Games Arcade, part 2 (Saurabh Eduverse). Original code.
   Five more word games built on the arcade engine in games.js:
   Spelling Boss Battle, Crossword Quest, Balloon Rescue, Word Snake and Word Hunt. */
(function(){
'use strict';
if (!window.EAG || !EAG.kit) return;
const {GAMES, RUN, SCENE, SFX, tone, hud, setScore, prog, pick, promptHTML, learn, finish, shake, comboFx, flash, on, star} = EAG.kit;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- word helpers ---------------- */
const plain = (it, a, b) => {const w = String(it.w).trim(); return /^[a-z]+$/i.test(w) && w.length >= a && w.length <= b};
const uniq = arr => {const s = new Set(); return arr.filter(it => {const k = String(it.w).trim().toLowerCase(); if (s.has(k)) return false; s.add(k); return true})};
const words = (p, a, b) => uniq(p.items.filter(it => plain(it, a, b)));
const lw = it => String(it.w).trim().toLowerCase();
const clue = it => it.emo ? `<span class="gx-emo">${it.emo}</span>` : `${esc(it.h)}${it.hi && st.ghi !== 0 ? ` <small class="gx-hi">· ${esc(it.hi)}</small>` : ''}`;

/* ---------------- the five new games ---------------- */
const NEW = [
  {id: 'boss', ic: '🐉', t: 'Spelling Boss Battle', d: 'Read the meaning, type the word and cast fireballs. Defeat all three monster bosses!', c1: '#B91C1C', c2: '#7C3AED', g0: '#1A0610', ok: p => words(p, 3, 12).length >= 5},
  {id: 'cross', ic: '🧩', t: 'Crossword Quest', d: 'A brand-new crossword from your words every time. The meanings are the clues!', c1: '#0F766E', c2: '#2563EB', g0: '#04211F', ok: p => words(p, 3, 9).length >= 6},
  {id: 'rescue', ic: '🎈', t: 'Balloon Rescue', d: 'Guess the letters to save Pip. Every wrong letter pops a balloon!', c1: '#EC4899', c2: '#F59E0B', g0: '#2A0B2E', ok: p => words(p, 3, 12).length >= 4},
  {id: 'snake', ic: '🐍', t: 'Word Snake', d: 'Steer the neon snake and eat the letters in the right order to spell the word.', c1: '#059669', c2: '#0891B2', g0: '#02161A', ok: p => words(p, 3, 9).length >= 4},
  {id: 'hunt', ic: '🔍', t: 'Word Hunt', d: 'Words are hidden in the letter grid. Read each meaning, then swipe to find the word.', c1: '#4F46E5', c2: '#DB2777', g0: '#120B33', ok: p => words(p, 3, 8).length >= 5}
];
{const qi = GAMES.findIndex(g => g.quiz); GAMES.splice(qi < 0 ? GAMES.length : qi, 0, ...NEW)}
Object.assign(SCENE, {boss: 'none', rescue: 'none', snake: 'none', cross: 'bokeh', hunt: 'aurora'});

/* ---------------- styles ---------------- */
const css = `
.gx-cv{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.gx-wrap{position:absolute;left:0;right:0;top:62px;bottom:0;z-index:12;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 8px}
.gx-wrap>*{flex:none}
.gx-prompt{position:relative!important;left:auto!important;right:auto!important;top:auto!important;margin:0 auto;padding:8px 14px!important}
.gx-prompt .m{font-size:clamp(.98rem,2.4vw,1.25rem)}.gx-prompt .emo{font-size:clamp(2.2rem,7vw,3rem)}
.gx-area{flex:1 1 auto!important;width:100%;min-height:90px;position:relative}
.gx-slots{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;width:100%;min-height:calc(var(--s,40px)*1.15)}
.gx-slots.win .ga-slot.f{animation:gaWave .6s ease both;background:linear-gradient(180deg,#BBF7D0,#4ADE80);color:#064E3B;border-color:#86EFAC}
.ga-slot.miss{background:linear-gradient(180deg,#FFE4E6,#FDA4AF);color:#9F1239;border-color:#FB7185;animation:gaPop .35s cubic-bezier(.2,1.6,.4,1)}
.gx-slots.bad{animation:gaShake .4s}
.gx-tools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.gx-tools button{border:0;border-radius:999px;padding:7px 14px;font-weight:900;font-size:.9rem;color:#fff;background:rgba(255,255,255,.16);border:1.5px solid rgba(255,255,255,.3);backdrop-filter:blur(6px)}
.gx-tools button:active{transform:scale(.94)}
.gx-kb{display:flex;flex-direction:column;gap:6px;width:min(100%,600px);padding:2px 0 calc(10px + env(safe-area-inset-bottom))}
.gx-kb div{display:flex;gap:5px;justify-content:center}
.gx-kb button{flex:1;max-width:50px;height:clamp(38px,6.2vh,50px);border:0;border-radius:11px;padding:0;font:900 clamp(1rem,2.8vw,1.25rem) var(--b);text-transform:uppercase;color:#0B1F4D;background:linear-gradient(180deg,#fff,#DCE6FF);box-shadow:0 4px 0 #8EA4D6,0 8px 14px rgba(0,0,0,.28);touch-action:manipulation;transition:transform .08s,box-shadow .08s}
.gx-kb button:active{transform:translateY(3px);box-shadow:0 1px 0 #8EA4D6}
.gx-kb button.wide{flex:1.6;max-width:78px}
.gx-kb button.ok{background:linear-gradient(180deg,#DCFCE7,#4ADE80);box-shadow:0 4px 0 #15803D;color:#064E3B}
.gx-kb button.no{background:linear-gradient(180deg,#E2E8F0,#94A3B8);box-shadow:0 4px 0 #475569;color:#334155;opacity:.55}
.gx-kb button.hit{animation:gxHit .4s}.gx-kb button.bad{animation:gaShake .4s;background:linear-gradient(180deg,#FFE4E6,#FB7185)}
@keyframes gxHit{40%{transform:scale(1.18);background:#FDE68A}}
.gx-hurt{position:absolute;inset:0;z-index:19;pointer-events:none;box-shadow:inset 0 0 110px 30px rgba(239,68,68,.8);animation:gaFlash .55s ease-out forwards}
.gx-emo{font-size:clamp(2.2rem,7vw,3rem);line-height:1.1}
.gx-hi{opacity:.8;font-weight:700}
/* crossword */
.gx-cwrap{position:absolute;inset:0;display:grid;place-items:center}
.gx-cw{display:grid;gap:3px;grid-template-columns:repeat(var(--cols),var(--cs));grid-auto-rows:var(--cs);filter:drop-shadow(0 14px 24px rgba(0,0,0,.35))}
.gx-cell{position:relative;border-radius:calc(var(--cs)*.2);display:grid;place-items:center;font:900 calc(var(--cs)*.56) var(--b);text-transform:uppercase;color:#0B1F4D;background:linear-gradient(180deg,#fff,#E3ECFF);box-shadow:0 3px 0 #94ABDD;cursor:pointer;transition:background .15s,transform .15s}
.gx-cell i{position:absolute;left:3px;top:1px;font:800 max(8px,calc(var(--cs)*.25)) var(--b);font-style:normal;color:#64748B}
.gx-cell.sel{background:linear-gradient(180deg,#FFFBEB,#FDE68A)}
.gx-cell.act{background:linear-gradient(180deg,#FDE68A,#FBBF24);box-shadow:0 0 0 3px #fff,0 0 18px #FDE68A;transform:scale(1.06);z-index:2}
.gx-cell.ok{background:linear-gradient(180deg,#BBF7D0,#22C55E);color:#fff;box-shadow:0 3px 0 #15803D;text-shadow:0 1px 2px rgba(0,0,0,.3)}
.gx-cell.ok.wv{animation:gaWave .6s ease both}
.gx-cell.ok i{color:#DCFCE7}
.gx-cell.bad{background:linear-gradient(180deg,#FFE4E6,#FB7185);animation:gaShake .4s}
.gx-cell.hint b{color:#7C3AED}
.gx-clue{display:flex;align-items:center;gap:8px;width:min(100%,640px)}
.gx-clue .ga-prompt{flex:1;min-width:0}
.gx-clue>button{flex:none;border:0;width:42px;height:42px;border-radius:50%;font-size:1.2rem;color:#fff;background:rgba(255,255,255,.18);border:1.5px solid rgba(255,255,255,.3)}
/* word hunt */
.gx-hgrid{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);border-radius:20px;padding:6px;background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.06));border:1.5px solid rgba(255,255,255,.3);box-shadow:0 20px 40px rgba(0,0,0,.35),inset 0 0 30px rgba(255,255,255,.06);backdrop-filter:blur(6px);touch-action:none}
.gx-hgrid span{position:relative;z-index:2;display:grid;place-items:center;aspect-ratio:1;font:900 var(--fs) var(--b);text-transform:uppercase;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.35);transition:transform .15s}
.gx-hgrid span.on{transform:scale(1.18);color:#FDE68A}
.gx-hgrid span.got{color:#0B1F4D;text-shadow:none}
.gx-hgrid span.pulse{animation:gxPulse 1s ease-in-out 3}@keyframes gxPulse{50%{transform:scale(1.5);color:#FDE68A;text-shadow:0 0 14px #FDE68A}}
.gx-hgrid svg{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);z-index:1;pointer-events:none;overflow:visible}
.gx-clues{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;width:min(100%,720px);max-height:34%;overflow:auto;padding:2px 2px calc(8px + env(safe-area-inset-bottom))}
.gx-clues div{border-radius:14px;padding:6px 10px;background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.25);font-weight:800;font-size:.85rem;line-height:1.25;display:flex;gap:6px;align-items:center}
.gx-clues div .gx-emo{font-size:1.7rem}
.gx-clues div small{opacity:.75;font-weight:900;white-space:nowrap}
.gx-clues div.got{background:linear-gradient(135deg,var(--hc),rgba(255,255,255,.12));border-color:rgba(255,255,255,.55);animation:gaPop .4s cubic-bezier(.2,1.6,.4,1)}
.gx-clues div b{font:800 1rem var(--d);display:block}
.gx-clues button{border:0;background:rgba(255,255,255,.25);border-radius:50%;width:26px;height:26px;flex:none;font-size:.8rem}
/* snake */
.gx-pad{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,50px);gap:6px;padding-bottom:calc(8px + env(safe-area-inset-bottom))}
.gx-pad button{border:0;border-radius:16px;font-size:1.4rem;color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.1));border:1.5px solid rgba(255,255,255,.35);box-shadow:0 5px 0 rgba(0,0,0,.35);touch-action:manipulation}
.gx-pad button:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.35)}
.gx-pad .u{grid-column:2}.gx-pad .l{grid-column:1;grid-row:2}.gx-pad .d{grid-column:2;grid-row:2}.gx-pad .r{grid-column:3;grid-row:2}
.gx-tip{font-weight:800;font-size:.85rem;opacity:.85}
@media (hover:hover) and (pointer:fine){.gx-pad{display:none}}
@media (max-height:640px){.gx-wrap{gap:4px}.gx-prompt{padding:5px 12px!important}.gx-kb button{height:36px}.gx-pad{grid-template-rows:repeat(2,42px)}}
`;
const sEl = document.createElement('style'); sEl.textContent = css; document.head.appendChild(sEl);

/* ---------------- shared helpers ---------------- */
function box(me, el) {const a = me.stage.getBoundingClientRect(), b = el.getBoundingClientRect(); return {x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height}}
function canvas(me, id) {
  const cv = document.getElementById(id), x = cv.getContext('2d'), o = {cv, x, W: 0, H: 0};
  o.size = () => {const r = me.stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); o.W = r.width; o.H = r.height; cv.width = Math.round(o.W * d); cv.height = Math.round(o.H * d); x.setTransform(d, 0, 0, d, 0, 0)};
  o.size(); return o;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
function rgba(hex, a) {const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`}
function rr(x, X, Y, w, h, r) {r = Math.min(r, w / 2, h / 2); x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath()}
function glow(x, px, py, r, col, a) {const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill()}
function shout(me, t) {me.stage.querySelectorAll('.ga-combo').forEach(o => o.remove()); const e = document.createElement('div'); e.className = 'ga-combo'; e.textContent = t; me.stage.appendChild(e); setTimeout(() => e.remove(), 1100)}
function hurt(me) {if (RM) return; const e = document.createElement('div'); e.className = 'gx-hurt'; me.stage.appendChild(e); setTimeout(() => e.remove(), 560)}
function end(me, stars, title) {if (me.over || me.dead) return; me.over = 1; finish(me, stars, title)}
function later(me, ms, fn) {setTimeout(() => {if (!me.dead && !me.over) fn()}, ms)}
function setPrompt(gp, html) {gp.innerHTML = html; gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop')}
const KROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
function keyboard(me, host, onKey, back) {
  host.className = 'gx-kb';
  host.innerHTML = KROWS.map((r, i) => `<div>${[...r].map(c => `<button data-k="${c}">${c}</button>`).join('')}${i === 2 && back ? '<button data-k="back" class="wide" title="Delete">⌫</button>' : ''}</div>`).join('');
  host.addEventListener('pointerdown', e => {const b = e.target.closest('button'); if (!b) return; e.preventDefault(); if (!me.over && !me.dead) onKey(b.dataset.k)});
  on(me, window, 'keydown', e => {if (me.over || me.dead || e.ctrlKey || e.metaKey || e.altKey) return; const k = (e.key || '').toLowerCase();
    if (/^[a-z]$/.test(k)) {e.preventDefault(); onKey(k)} else if (back && (k === 'backspace' || k === 'delete')) {e.preventDefault(); onKey('back')}});
  const btn = k => host.querySelector(`[data-k="${k}"]`);
  return {
    mark(k, c) {const b = btn(k); if (b) b.classList.add(c)},
    blink(k, c) {const b = btn(k); if (!b) return; b.classList.remove(c); void b.offsetWidth; b.classList.add(c); setTimeout(() => b.classList.remove(c), 420)},
    reset() {host.querySelectorAll('button').forEach(b => {b.className = b.dataset.k === 'back' ? 'wide' : ''})}
  };
}
function slotRow(me, host, word) {
  const n = word.length, W = me.stage.clientWidth, s = clamp(Math.floor((W * .94 - (n - 1) * 5) / n), 24, 46);
  host.className = 'gx-slots'; host.style.setProperty('--s', s + 'px');
  host.innerHTML = [...word].map((_, i) => `<span class="ga-slot" data-i="${i}"></span>`).join('');
  return i => host.children[i];
}

/* =====================================================================
   1. SPELLING BOSS BATTLE — type the word to cast spells at a monster.
   ===================================================================== */
RUN.boss = me => {
  const kids = !!me.pack.kids;
  let pool = shuf(words(me.pack, 3, 12)), pi = 0;
  const nextIt = () => {if (pi >= pool.length) {pool = shuf(pool); pi = 0} return pool[pi++]};
  const BOSSES = [
    {n: 'Slime King', hp: 3, rate: 14, body: ['#D9F99D', '#22C55E', '#14532D'], eye: '#FDE047', sky: ['#020D07', '#0F3D22', '#041A0E'], glow: '#4ADE80', crown: 1},
    {n: 'Fire Drake', hp: 4, rate: 11.5, body: ['#FED7AA', '#F97316', '#7C2D12'], eye: '#FEF08A', sky: ['#120400', '#5C1A04', '#1A0600'], glow: '#FB923C', horns: '#FDE68A'},
    {n: 'Shadow Titan', hp: 5, rate: 9.5, body: ['#E9D5FF', '#8B5CF6', '#2E1065'], eye: '#F0ABFC', sky: ['#060111', '#2E0B57', '#09011A'], glow: '#C084FC', horns: '#F5D0FE', spikes: 1}
  ];
  let bi = 0, B = BOSSES[0], hpMax = B.hp * 100, hp = hpMax, hearts = 5, it, word = '', k = 0, busy = true, wordMist = 0, hints = 0, beaten = 0, per = 0;
  const sc = {t: 0, hit: 0, cast: 0, hurt: 0, enter: 1, dying: 0, bolt: 0, charge: 0, hpShow: hpMax, proj: [], orb: {x: 0, y: 0}, bc: {x: 0, y: 0}, mouth: {x: 0, y: 0},
    mts: [0, 1].map(() => Array.from({length: 16}, () => Math.random())), emb: Array.from({length: RM ? 10 : 40}, () => ({x: Math.random(), y: Math.random(), v: .03 + Math.random() * .08, s: 1 + Math.random() * 2.5, p: Math.random() * 6}))};
  me.el.innerHTML = hud(`<span class="pill ga-hearts" id="xh"></span><span class="pill" id="xb"></span>`) + `<canvas class="gx-cv" id="xcv"></canvas>
<div class="gx-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="gx-area" id="xar"></div><div id="xsl"></div>
<div class="gx-tools"><button id="xhint">💡 Hint</button><button id="xsay">🔊 Hear it</button><button id="xskip">⏭ Skip</button></div><div id="xkb"></div></div>`;
  const C = canvas(me, 'xcv'), area = document.getElementById('xar'), gp = document.getElementById('gp'), sl = document.getElementById('xsl');
  me.onResize = () => C.size();
  const kb = keyboard(me, document.getElementById('xkb'), key => press(key));
  let slot = () => null;
  const pills = () => {document.getElementById('xh').textContent = '❤️'.repeat(hearts) + '🖤'.repeat(5 - hearts); document.getElementById('xb').textContent = `👹 ${Math.min(bi + 1, 3)} / 3`};

  function round() {
    it = nextIt(); word = lw(it); k = 0; wordMist = 0; me.cur = it;
    setPrompt(gp, promptHTML(it, 'TYPE THE WORD THAT MEANS'));
    slot = slotRow(me, sl, word); busy = false; per = Math.floor(100 / word.length);
    prog((bi + (1 - hp / hpMax)) / 3);
  }
  function shoot(dmg, big) {
    const a = sc.orb, b = sc.bc; sc.cast = 1;
    sc.proj.push({x0: a.x, y0: a.y, x1: b.x, y1: b.y, t: 0, d: big ? .42 : .26, big, c: big ? '#93C5FD' : '#FDBA74', cb: () => {
      hp = Math.max(0, hp - dmg); sc.hit = 1; me.fx.burst(b.x, b.y, big ? ['#fff', '#BFDBFE', '#FDE68A', B.glow] : ['#FDE68A', '#FB923C', '#fff'], big ? 40 : 14, big ? 1.3 : .8);
      if (big) {sc.bolt = .45; flash(me); shake(me, 10); SFX.boom()} else tone(320, .08, 'square', .06, 160);
    }});
  }
  function press(key) {
    if (busy || !word || key === 'back') return;
    if (key === word[k]) {
      kb.blink(key, 'hit'); const s = slot(k); if (s) {s.textContent = key; s.classList.add('f')}
      k++; SFX.tap(); setScore(me, 10);
      if (k < word.length) shoot(per, false);
      else {
        busy = true; me.right++; learn(me, it); sl.classList.add('win');
        later(me, 120, () => {shoot(100 - per * (word.length - 1), true); /* each word takes exactly 100 HP */ setScore(me, 50 + word.length * 8 + (wordMist ? 0 : 40)); if (!wordMist) shout(me, 'PERFECT SPELL! ✨'); SFX.ok()});
        sc.charge = Math.max(0, sc.charge - .35);
        later(me, 900, () => {sl.classList.remove('win'); if (hp <= 0) bossDown(); else round()});
      }
    } else {
      kb.blink(key, 'bad'); wordMist++; me.wrong++; setScore(me, -10); SFX.bad(); sc.charge = Math.min(.97, sc.charge + .18);
      sl.classList.remove('bad'); void sl.offsetWidth; sl.classList.add('bad');
    }
  }
  function bossHit() { /* the boss attacks the wizard */
    const a = sc.mouth, b = sc.orb; SFX.launch();
    sc.proj.push({x0: a.x, y0: a.y, x1: b.x - 30, y1: b.y + 40, t: 0, d: .5, evil: 1, c: B.glow, cb: () => {
      hearts--; pills(); sc.hurt = 1; hurt(me); shake(me, 16); SFX.boom(); me.fx.burst(b.x - 30, b.y + 40, [B.glow, '#fff', '#F87171'], 26, 1);
      if (hearts <= 0) {busy = true; later(me, 700, () => end(me, beaten >= 2 ? 1 : 0, 'The boss won this time! 💥'))}
    }});
  }
  function bossDown() {
    busy = true; beaten++; setScore(me, 250 + hearts * 20); shout(me, beaten === 3 ? 'ALL BOSSES DEFEATED! 🏆' : 'BOSS DEFEATED! ⚔️'); SFX.win();
    const b = sc.bc; let n = 0; const pop = () => {if (me.dead || n++ > 6) return; me.fx.burst(b.x + (Math.random() - .5) * 120, b.y + (Math.random() - .5) * 90, [B.glow, '#fff', '#FDE68A', B.body[1]], 30, 1.2); later(me, 150, pop)}; pop();
    sc.dying = .001; prog((bi + 1) / 3);
    later(me, 1700, () => {
      bi++;
      if (bi >= 3) {me.fx.confetti(); return end(me, hearts >= 4 ? 3 : hearts >= 2 ? 2 : 1, 'You beat every boss! 🐉')}
      B = BOSSES[bi]; hpMax = B.hp * 100; hp = hpMax; sc.hpShow = hpMax; sc.dying = 0; sc.enter = 1; sc.charge = 0; pills();
      shout(me, B.n.toUpperCase() + '!'); later(me, 900, round);
    });
  }
  document.getElementById('xhint').onclick = () => {if (busy || !word) return; hints++; setScore(me, -25); wordMist++; press(word[k])};
  document.getElementById('xsay').onclick = () => {if (word) say(it.w)};
  document.getElementById('xskip').onclick = () => {
    if (busy || !word) return; busy = true; learn(me, it); me.wrong++;
    for (let i = k; i < word.length; i++) {const s = slot(i); if (s) {s.textContent = word[i]; s.classList.add('miss')}}
    bossHit(); later(me, 1500, () => {if (hearts > 0) round()});
  };

  /* ---- drawing ---- */
  function scene(x, W, H, a, gy, t) {
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, B.sky[0]); g.addColorStop(.55, B.sky[1]); g.addColorStop(1, B.sky[2]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    glow(x, W * .45, a.y + a.h * .2, Math.max(W, H) * .5, B.glow, .22);
    x.fillStyle = rgba('#FFFFFF', .85); x.beginPath(); x.arc(W * .45, a.y + a.h * .2, clamp(W * .05, 16, 40), 0, 6.283); x.fill();
    sc.mts.forEach((m, l) => {
      const top = l ? a.h * .38 : a.h * .62; x.fillStyle = l ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.3)'; x.beginPath(); x.moveTo(0, gy);
      m.forEach((v, i) => x.lineTo(i / (m.length - 1) * W, gy - top * (.35 + v * .65) * (i % 2 ? .75 : 1))); x.lineTo(W, gy); x.closePath(); x.fill();
    });
    g = x.createLinearGradient(0, gy, 0, H); g.addColorStop(0, rgba(B.body[2], 1)); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, gy, W, H - gy);
    x.save(); x.globalCompositeOperation = 'lighter';
    g = x.createLinearGradient(0, gy - 14, 0, gy + 14); g.addColorStop(0, rgba(B.glow, 0)); g.addColorStop(.5, rgba(B.glow, .35 + .15 * Math.sin(t * 3))); g.addColorStop(1, rgba(B.glow, 0)); x.fillStyle = g; x.fillRect(0, gy - 14, W, 28);
    for (const e of sc.emb) {e.y -= e.v * .016; if (e.y < -.05) {e.y = 1.05; e.x = Math.random()} const ex = e.x * W + Math.sin(t + e.p) * 12, ey = e.y * gy; x.fillStyle = rgba(B.glow, .5 + .4 * Math.sin(t * 4 + e.p)); x.beginPath(); x.arc(ex, ey, e.s, 0, 6.283); x.fill()}
    x.restore();
  }
  function wizard(x, hx, gy, s, t) {
    hx += sc.hurt > 0 ? Math.sin(t * 70) * s * .05 * sc.hurt : 0; const y0 = gy + Math.sin(t * 3) * s * .02;
    x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(hx, gy + 2, s * .34, s * .06, 0, 0, 6.283); x.fill();
    let g = x.createLinearGradient(hx, y0 - s * .8, hx, y0); g.addColorStop(0, '#8B5CF6'); g.addColorStop(1, '#312E81'); x.fillStyle = g;
    x.beginPath(); x.moveTo(hx - s * .3, y0); x.quadraticCurveTo(hx - s * .2, y0 - s * .45, hx - s * .1, y0 - s * .72); x.lineTo(hx + s * .1, y0 - s * .72); x.quadraticCurveTo(hx + s * .2, y0 - s * .45, hx + s * .3, y0); x.closePath(); x.fill();
    x.strokeStyle = '#FDE68A'; x.lineWidth = s * .025; x.beginPath(); x.moveTo(hx - s * .29, y0 - s * .03); x.lineTo(hx + s * .29, y0 - s * .03); x.stroke();
    x.beginPath(); x.moveTo(hx - s * .14, y0 - s * .42); x.lineTo(hx + s * .14, y0 - s * .42); x.stroke();
    x.fillStyle = '#FCD9B8'; x.beginPath(); x.arc(hx, y0 - s * .8, s * .13, 0, 6.283); x.fill();
    x.fillStyle = '#F1F5F9'; x.beginPath(); x.moveTo(hx - s * .12, y0 - s * .78); x.quadraticCurveTo(hx - s * .02, y0 - s * .5, hx + s * .12, y0 - s * .78); x.closePath(); x.fill();
    x.fillStyle = '#1E293B'; [.02, .075].forEach(o => {x.beginPath(); x.arc(hx + s * o, y0 - s * .83, s * .018, 0, 6.283); x.fill()});
    g = x.createLinearGradient(hx, y0 - s * 1.3, hx, y0 - s * .88); g.addColorStop(0, '#A78BFA'); g.addColorStop(1, '#5B21B6'); x.fillStyle = g;
    x.beginPath(); x.moveTo(hx - s * .2, y0 - s * .88); x.quadraticCurveTo(hx - s * .02, y0 - s * 1.05, hx + s * .16 + Math.sin(t * 2) * s * .03, y0 - s * 1.3); x.quadraticCurveTo(hx + s * .1, y0 - s * 1.05, hx + s * .2, y0 - s * .88); x.closePath(); x.fill();
    x.fillStyle = '#4C1D95'; x.beginPath(); x.ellipse(hx, y0 - s * .88, s * .25, s * .045, 0, 0, 6.283); x.fill();
    x.fillStyle = '#FDE68A'; x.save(); x.translate(hx + s * .03, y0 - s * 1.0); x.rotate(t); star(x, s * .045); x.restore();
    const sx = hx + s * .32, top = y0 - s * 1.02;
    x.strokeStyle = '#92400E'; x.lineWidth = s * .045; x.lineCap = 'round'; x.beginPath(); x.moveTo(sx - s * .03, y0); x.lineTo(sx, top); x.stroke();
    x.fillStyle = '#FCD9B8'; x.beginPath(); x.arc(sx - s * .015, y0 - s * .5, s * .045, 0, 6.283); x.fill();
    const pr = s * (.07 + sc.cast * .05) * (1 + Math.sin(t * 5) * .08);
    x.save(); x.globalCompositeOperation = 'lighter'; glow(x, sx, top, pr * 4.5, '#FDE68A', .55 + sc.cast * .3); x.restore();
    g = x.createRadialGradient(sx - pr * .3, top - pr * .3, 0, sx, top, pr); g.addColorStop(0, '#fff'); g.addColorStop(.5, '#FDE68A'); g.addColorStop(1, '#F59E0B'); x.fillStyle = g; x.beginPath(); x.arc(sx, top, pr, 0, 6.283); x.fill();
    sc.orb = {x: sx, y: top};
  }
  function monster(x, bx, gy, s, t) {
    const d = sc.dying; if (d >= 1) return; x.save(); x.globalAlpha = 1 - d;
    bx += sc.hit * s * .1; const shr = 1 - d * .6, br = 1 + Math.sin(t * 2.2) * .03 + sc.charge * .05;
    const cx = bx, cy = gy - s * .46 * shr, rx = s * .5 * shr, ry = s * .45 * br * shr;
    x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.ellipse(cx, gy + 2, rx * 1.05, s * .07, 0, 0, 6.283); x.fill();
    if (sc.charge > .55) {x.save(); x.globalCompositeOperation = 'lighter'; glow(x, cx, cy, s * .95, '#EF4444', (sc.charge - .55) * (.8 + .2 * Math.sin(t * 20))); x.restore()}
    if (B.spikes) {x.fillStyle = B.body[2]; for (let i = 0; i < 6; i++) {const a = -2.7 + i * .38, ax = cx + Math.cos(a) * rx * .9, ay = cy + Math.sin(a) * ry * .9; x.beginPath(); x.moveTo(ax - Math.sin(a) * rx * .14, ay + Math.cos(a) * rx * .14); x.lineTo(cx + Math.cos(a) * rx * 1.38, cy + Math.sin(a) * ry * 1.42); x.lineTo(ax + Math.sin(a) * rx * .14, ay - Math.cos(a) * rx * .14); x.closePath(); x.fill()}}
    if (B.horns) [-1, 1].forEach(sd => {const g = x.createLinearGradient(cx, cy - ry * 1.6, cx, cy - ry * .6); g.addColorStop(0, B.horns); g.addColorStop(1, '#78350F'); x.fillStyle = g;
      x.beginPath(); x.moveTo(cx + sd * rx * .32, cy - ry * .7); x.quadraticCurveTo(cx + sd * rx * .95, cy - ry * 1.15, cx + sd * rx * .78, cy - ry * 1.6); x.quadraticCurveTo(cx + sd * rx * .58, cy - ry * 1.12, cx + sd * rx * .1, cy - ry * .86); x.closePath(); x.fill()});
    x.beginPath(); for (let i = 0; i <= 56; i++) {const a = i / 56 * 6.283, r = 1 + .05 * Math.sin(3 * a + t * 2) + .03 * Math.sin(5 * a - t * 3); const px = cx + Math.cos(a) * rx * r, py = Math.min(gy, cy + Math.sin(a) * ry * r); i ? x.lineTo(px, py) : x.moveTo(px, py)} x.closePath();
    let g = x.createRadialGradient(cx - rx * .35, cy - ry * .45, rx * .05, cx, cy, rx * 1.15); g.addColorStop(0, B.body[0]); g.addColorStop(.5, B.body[1]); g.addColorStop(1, B.body[2]); x.fillStyle = g; x.fill();
    x.lineWidth = 3; x.strokeStyle = rgba(B.glow, .55); x.stroke();
    if (sc.hit > 0) {x.fillStyle = `rgba(255,255,255,${sc.hit * .55})`; x.fill()}
    x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(cx - rx * .35, cy - ry * .45, rx * .22, ry * .12, -.5, 0, 6.283); x.fill();
    const ey = cy - ry * .18, ex = rx * .32, er = s * .085, blink = (t % 3.6) < .12 ? .12 : 1;
    [-1, 1].forEach(sd => {
      const px = cx + sd * ex;
      if (sc.charge > .5) {x.save(); x.globalCompositeOperation = 'lighter'; glow(x, px, ey, er * 3, B.eye, .5); x.restore()}
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(px, ey, er, er * blink, 0, 0, 6.283); x.fill();
      if (blink > .5) {x.fillStyle = sc.charge > .7 ? '#EF4444' : B.eye; x.beginPath(); x.arc(px - er * .3, ey + er * .1, er * .58, 0, 6.283); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.arc(px - er * .38, ey + er * .12, er * .28, 0, 6.283); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(px - er * .5, ey - er * .05, er * .1, 0, 6.283); x.fill()}
      x.strokeStyle = B.body[2]; x.lineWidth = er * .45; x.lineCap = 'round'; x.beginPath(); x.moveTo(px + sd * er * 1.1, ey - er * 1.55 + sc.charge * er * .3); x.lineTo(px - sd * er * .9, ey - er * 1.0); x.stroke();
    });
    const mo = .1 + sc.charge * .45 + sc.hit * .3, mw = rx * .5, my = cy + ry * .32;
    x.fillStyle = '#1A0505'; x.beginPath(); x.moveTo(cx - mw, my); x.quadraticCurveTo(cx, my - ry * .08, cx + mw, my); x.quadraticCurveTo(cx, my + ry * mo, cx - mw, my); x.fill();
    if (sc.charge > .45) {x.save(); x.globalCompositeOperation = 'lighter'; glow(x, cx, my + ry * mo * .3, mw * .8, B.glow, sc.charge * .7); x.restore()}
    x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) {const tx = cx - mw * .78 + i * mw * .31; x.beginPath(); x.moveTo(tx - mw * .1, my - 1); x.lineTo(tx + mw * .1, my - 1); x.lineTo(tx, my + s * .05); x.closePath(); x.fill()}
    if (B.crown) {const cw = rx * .7, cyb = cy - ry * .88; const g2 = x.createLinearGradient(0, cyb - s * .2, 0, cyb); g2.addColorStop(0, '#FEF08A'); g2.addColorStop(1, '#CA8A04'); x.fillStyle = g2; x.beginPath(); x.moveTo(cx - cw / 2, cyb);
      for (let i = 0; i <= 4; i++) {x.lineTo(cx - cw / 2 + i * cw / 4, cyb - (i % 2 ? s * .08 : s * .19)); if (i < 4) x.lineTo(cx - cw / 2 + (i + .5) * cw / 4, cyb - s * .06)} x.lineTo(cx + cw / 2, cyb); x.closePath(); x.fill();
      x.fillStyle = '#F43F5E'; x.beginPath(); x.arc(cx, cyb - s * .06, s * .025, 0, 6.283); x.fill()}
    x.restore();
    sc.bc = {x: cx, y: cy}; sc.mouth = {x: cx - mw * .4, y: my};
  }
  function bars(x, W, a, s) {
    const bw = clamp(s * 1.15, 120, 230), bx = clamp(sc.bc.x - bw / 2, 8, W - bw - 8), by = a.y + 4;
    x.font = '900 13px Nunito,system-ui,sans-serif'; x.textAlign = 'left'; x.fillStyle = '#fff'; x.fillText('👹 ' + B.n, bx, by + 12);
    rr(x, bx, by + 18, bw, 12, 6); x.fillStyle = 'rgba(0,0,0,.55)'; x.fill();
    const f = sc.hpShow / hpMax; if (f > 0) {rr(x, bx + 2, by + 20, (bw - 4) * f, 8, 4); const g = x.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, '#F87171'); g.addColorStop(1, '#DC2626'); x.fillStyle = g; x.fill()}
    rr(x, bx, by + 34, bw, 6, 3); x.fillStyle = 'rgba(0,0,0,.45)'; x.fill();
    if (sc.charge > 0) {rr(x, bx + 1, by + 35, (bw - 2) * sc.charge, 4, 2); x.fillStyle = sc.charge > .75 ? '#F43F5E' : '#FBBF24'; x.fill()}
    x.font = '800 10px Nunito,system-ui,sans-serif'; x.fillStyle = 'rgba(255,255,255,.8)'; x.textAlign = 'right'; x.fillText('⚡ attack', bx + bw, by + 52);
  }
  function bolt(x, cx, cy) {
    x.save(); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; x.lineJoin = 'round';
    for (const [w, c] of [[14, 'rgba(147,197,253,.35)'], [4, '#fff']]) {x.strokeStyle = c; x.lineWidth = w; x.beginPath(); let px = cx + (Math.random() - .5) * 60, py = 0; x.moveTo(px, py); for (let i = 1; i <= 8; i++) {py = cy * i / 8; px = lerp(px, cx, .35) + (Math.random() - .5) * 40 * (1 - i / 8); x.lineTo(px, py)} x.stroke()}
    x.restore();
  }
  me.tick = dt => {
    sc.t += dt; const t = sc.t, {x, W, H} = C, a = box(me, area), gy = a.y + a.h - 4;
    if (!busy && sc.enter <= 0 && !sc.dying) {sc.charge += dt / (B.rate * (kids ? 1.6 : 1)); if (sc.charge >= 1) {sc.charge = 0; bossHit()}}
    sc.hit = Math.max(0, sc.hit - dt * 3); sc.cast = Math.max(0, sc.cast - dt * 3); sc.hurt = Math.max(0, sc.hurt - dt * 2); sc.bolt = Math.max(0, sc.bolt - dt);
    sc.enter = Math.max(0, sc.enter - dt * 1.4); if (sc.dying) sc.dying = Math.min(1, sc.dying + dt * .8); sc.hpShow = lerp(sc.hpShow, hp, Math.min(1, dt * 6));
    const hs = clamp(a.h * .62, 46, 150), bs = clamp(Math.min(a.h * .8, W * .36), 56, 230);
    scene(x, W, H, a, gy, t);
    wizard(x, Math.max(W * .2, hs * .45), gy, hs, t);
    monster(x, W * .72 + Math.pow(sc.enter, 2) * W * .7, gy, bs, t);
    if (!sc.dying) bars(x, W, a, bs);
    if (sc.bolt > 0) bolt(x, sc.bc.x, sc.bc.y);
    x.save(); x.globalCompositeOperation = 'lighter';
    for (let i = sc.proj.length - 1; i >= 0; i--) {
      const p = sc.proj[i]; p.t += dt / p.d;
      if (p.t >= 1) {sc.proj.splice(i, 1); p.cb(); continue}
      for (let j = 0; j < 5; j++) {const q = Math.max(0, p.t - j * .05), px = lerp(p.x0, p.x1, q), py = lerp(p.y0, p.y1, q) - Math.sin(q * Math.PI) * (p.evil ? 60 : 40); glow(x, px, py, (p.big ? 26 : 16) * (1 - j * .16), p.c, .8 - j * .14)}
      const px = lerp(p.x0, p.x1, p.t), py = lerp(p.y0, p.y1, p.t) - Math.sin(p.t * Math.PI) * (p.evil ? 60 : 40); x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, p.big ? 7 : 4, 0, 6.283); x.fill();
    }
    x.restore();
  };
  pills(); later(me, 700, round);
};

/* =====================================================================
   2. CROSSWORD QUEST — a new crossword is built from the word set.
   ===================================================================== */
function makeCross(list, maxW, maxH) {
  let best = null;
  for (let at = 0; at < 70; at++) {
    const order = at === 0 ? [...list].sort((a, b) => b.w.length - a.w.length) : shuf(list).sort((a, b) => b.w.length - a.w.length + (Math.random() - .5) * 5);
    const grid = new Map(), placed = [], key = (r, c) => r + ',' + c; let r0 = 0, r1 = 0, c0 = 0, c1 = 0;
    const put = (e, r, c, d) => {
      for (let k = 0; k < e.w.length; k++) {const kk = key(r + (d ? k : 0), c + (d ? 0 : k)), g = grid.get(kk) || {ch: e.w[k], d: [0, 0]}; g.d[d] = 1; grid.set(kk, g)}
      placed.push({...e, r, c, d}); r0 = Math.min(r0, r); c0 = Math.min(c0, c); r1 = Math.max(r1, r + (d ? e.w.length - 1 : 0)); c1 = Math.max(c1, c + (d ? 0 : e.w.length - 1));
    };
    const fits = (w, r, c, d) => {
      const er = r + (d ? w.length - 1 : 0), ec = c + (d ? 0 : w.length - 1);
      if (Math.max(r1, er) - Math.min(r0, r) + 1 > maxH || Math.max(c1, ec) - Math.min(c0, c) + 1 > maxW) return -1;
      if (grid.has(key(r - (d ? 1 : 0), c - (d ? 0 : 1))) || grid.has(key(er + (d ? 1 : 0), ec + (d ? 0 : 1)))) return -1;
      let n = 0;
      for (let k = 0; k < w.length; k++) {
        const rr2 = r + (d ? k : 0), cc = c + (d ? 0 : k), g = grid.get(key(rr2, cc));
        if (g) {if (g.ch !== w[k] || g.d[d]) return -1; n++}
        else if (d ? grid.has(key(rr2, cc - 1)) || grid.has(key(rr2, cc + 1)) : grid.has(key(rr2 - 1, cc)) || grid.has(key(rr2 + 1, cc))) return -1;
      }
      return n;
    };
    put(order[0], 0, 0, 0);
    for (const e of order.slice(1)) {
      const cands = [];
      for (const p of placed) for (let i = 0; i < p.w.length; i++) for (let j = 0; j < e.w.length; j++) if (p.w[i] === e.w[j]) {
        const d = 1 - p.d, pr = p.r + (p.d ? i : 0), pc = p.c + (p.d ? 0 : i), r = d ? pr - j : pr, c = d ? pc : pc - j, n = fits(e.w, r, c, d);
        if (n > 0) cands.push({r, c, d, n});
      }
      if (cands.length) {const mx = Math.max(...cands.map(q => q.n)), top = cands.filter(q => q.n === mx), q = top[Math.floor(Math.random() * top.length)]; put(e, q.r, q.c, q.d)}
    }
    const score = placed.length * 1000 - (r1 - r0 + 1) * (c1 - c0 + 1) + placed.filter(p => p.d).length * 30;
    if (!best || score > best.score) best = {score, placed: placed.map(p => ({...p, r: p.r - r0, c: p.c - c0})), rows: r1 - r0 + 1, cols: c1 - c0 + 1};
  }
  return best;
}
RUN.cross = me => {
  const W0 = me.stage.clientWidth, maxW = W0 < 500 ? 10 : 13, maxH = W0 < 500 ? 10 : 11, want = W0 < 500 ? 7 : 8;
  const all = words(me.pack, 3, Math.min(9, maxW)).map(it => ({it, w: lw(it)}));
  let P = null;
  for (let tries = 0; tries < 8; tries++) {const q = makeCross(pick(all, want + 1), maxW, maxH); if (!P || q.placed.length > P.placed.length) P = q; if (P.placed.length >= Math.min(6, all.length)) break}
  const key = (r, c) => r + ',' + c, cells = new Map();
  P.placed.sort((a, b) => a.r - b.r || a.c - b.c);
  {let n = 0; const st0 = new Map(); P.placed.forEach(p => {const kk = key(p.r, p.c); if (!st0.has(kk)) st0.set(kk, ++n); p.n = st0.get(kk); p.done = 0; p.cells = []})}
  P.placed.forEach((p, wi) => {for (let k = 0; k < p.w.length; k++) {const r = p.r + (p.d ? k : 0), c = p.c + (p.d ? 0 : k), kk = key(r, c); const cell = cells.get(kk) || {r, c, ch: p.w[k], val: '', lock: 0, words: []}; cell.words.push(wi); cells.set(kk, cell); p.cells.push(kk)}});
  let wi = 0, ck = P.placed[0].cells[0], hints = 0, secs = 0, solved = 0;
  me.el.innerHTML = hud(`<span class="pill" id="xt">⏱ 0:00</span><span class="pill" id="xs"></span>`) + `<div class="gx-wrap">
<div class="gx-clue"><button id="xprev" title="Previous clue">◀</button><div class="ga-prompt gx-prompt" id="gp"></div><button id="xnext" title="Next clue">▶</button></div>
<div class="gx-area" id="xar"><div class="gx-cwrap"><div class="gx-cw" id="xcw"></div></div></div>
<div class="gx-tools"><button id="xhint">💡 Reveal letter</button><button id="xsay">🔊 Hear it</button><button id="xgive">🏳️ Show answers</button></div><div id="xkb"></div></div>`;
  const cw = document.getElementById('xcw'), area = document.getElementById('xar'), gp = document.getElementById('gp');
  cw.style.setProperty('--cols', P.cols);
  for (let r = 0; r < P.rows; r++) for (let c = 0; c < P.cols; c++) {
    const cell = cells.get(key(r, c)), d = document.createElement('div');
    if (cell) {const st1 = P.placed.find(p => p.r === r && p.c === c); d.className = 'gx-cell'; d.innerHTML = `${st1 ? `<i>${st1.n}</i>` : ''}<b></b>`; d.dataset.k = key(r, c); cell.el = d}
    cw.appendChild(d);
  }
  function fit() {const a = box(me, area), cs = Math.floor(clamp(Math.min((a.w - 8) / P.cols, (a.h - 8) / P.rows) - 3, 18, 52)); cw.style.setProperty('--cs', cs + 'px')}
  me.onResize = fit; fit();
  const kb = keyboard(me, document.getElementById('xkb'), k => type(k), true);
  const pills = () => {document.getElementById('xs').textContent = `🧩 ${solved} / ${P.placed.length}`};
  function show() {
    cells.forEach(c => c.el.classList.remove('sel', 'act'));
    const p = P.placed[wi]; p.cells.forEach(kk => cells.get(kk).el.classList.add('sel')); const a = cells.get(ck); if (a) a.el.classList.add('act');
    gp.innerHTML = `<div class="lab">${p.n} ${p.d ? 'DOWN ⬇' : 'ACROSS ➡'} · ${p.w.length} LETTERS${p.done ? ' · ✅ SOLVED' : ''}</div><div class="m">${clue(p.it)}</div>`;
    me.cur = p.it;
  }
  function select(i, kk) {wi = i; const p = P.placed[i]; ck = kk && p.cells.includes(kk) ? kk : p.cells.find(q => !cells.get(q).lock && !cells.get(q).val) || p.cells.find(q => !cells.get(q).lock) || p.cells[0]; show()}
  function jump(dir) {const n = P.placed.length; for (let s = 1; s <= n; s++) {const i = ((wi + dir * s) % n + n) % n; if (!P.placed[i].done) return select(i)} }
  cw.addEventListener('pointerdown', e => {
    const d = e.target.closest('.gx-cell'); if (!d || me.over) return; e.preventDefault(); const cell = cells.get(d.dataset.k); SFX.tap();
    if (d.dataset.k === ck && cell.words.length > 1) {const o = cell.words.find(i => i !== wi); return select(o, ck)}
    const same = cell.words.find(i => P.placed[i].d === P.placed[wi].d); select(same !== undefined ? same : cell.words[0], d.dataset.k);
  });
  function paint(cell) {cell.el.querySelector('b').textContent = cell.val}
  function check(i) {
    const p = P.placed[i]; if (p.done) return;
    const cs = p.cells.map(kk => cells.get(kk)); if (cs.some(c => !c.val)) return;
    if (cs.every(c => c.val === c.ch)) {
      p.done = 1; solved++; me.right++; learn(me, p.it); pills(); SFX.ok();
      cs.forEach((c, j) => {c.lock = 1; c.el.classList.remove('bad'); c.el.classList.add('ok', 'wv'); c.el.style.animationDelay = j * .06 + 's'});
      const mid = cs[Math.floor(cs.length / 2)].el, a = me.stage.getBoundingClientRect(), b = mid.getBoundingClientRect(), px = b.left - a.left + b.width / 2, py = b.top - a.top + b.height / 2;
      me.fx.burst(px, py, ['#4ADE80', '#FDE68A', '#fff', '#38BDF8'], 30, 1); me.fx.ring(px, py, '#4ADE80'); setScore(me, 80 + p.w.length * 10); comboFx(me, solved >= 2 ? solved : 0);
      if (solved === P.placed.length) {
        const bonus = Math.max(0, Math.round((300 - secs) * 2)); if (bonus) setScore(me, bonus); me.fx.confetti();
        later(me, 900, () => end(me, hints === 0 && me.wrong <= 2 ? 3 : hints <= 3 ? 2 : 1, 'Crossword complete! 🧩'));
      } else later(me, 450, () => jump(1));
    } else {
      me.wrong++; SFX.bad(); setScore(me, -10); shake(me, 6);
      cs.forEach(c => {if (c.val !== c.ch && !c.lock) {c.el.classList.remove('bad'); void c.el.offsetWidth; c.el.classList.add('bad')}});
    }
  }
  function type(k) {
    const p = P.placed[wi], cell = cells.get(ck); if (!cell) return;
    if (k === 'back') {
      if (cell.val && !cell.lock) {cell.val = ''; cell.el.classList.remove('bad', 'hint'); paint(cell)}
      else {const i = p.cells.indexOf(ck); for (let j = i - 1; j >= 0; j--) {const c2 = cells.get(p.cells[j]); if (!c2.lock) {ck = p.cells[j]; c2.val = ''; c2.el.classList.remove('bad', 'hint'); paint(c2); break}}}
      SFX.tap(); return show();
    }
    if (cell.lock) {const nx = p.cells.find(q => !cells.get(q).lock); if (!nx) return jump(1); ck = nx; return type(k)}
    cell.val = k; cell.el.classList.remove('bad'); paint(cell); kb.blink(k, 'hit'); tone(520 + p.cells.indexOf(ck) * 40, .06, 'triangle', .1);
    const i = p.cells.indexOf(ck); const nx = p.cells.slice(i + 1).find(q => !cells.get(q).lock); if (nx) ck = nx;
    show(); cell.words.forEach(check);
  }
  document.getElementById('xprev').onclick = () => {SFX.tap(); jump(-1)};
  document.getElementById('xnext').onclick = () => {SFX.tap(); jump(1)};
  document.getElementById('xhint').onclick = () => {
    const cell = cells.get(ck); if (!cell || cell.lock || me.over) return; hints++; setScore(me, -20); cell.val = cell.ch; cell.el.classList.remove('bad'); cell.el.classList.add('hint'); paint(cell); SFX.tap();
    const p = P.placed[wi], nx = p.cells.find(q => !cells.get(q).lock && !cells.get(q).val); if (nx) ck = nx; show(); cell.words.forEach(check);
  };
  document.getElementById('xsay').onclick = () => say(P.placed[wi].it.w);
  document.getElementById('xgive').onclick = () => {
    if (me.over) return; P.placed.forEach(p => {if (!p.done) learn(me, p.it)});
    cells.forEach(c => {if (!c.lock) {c.val = c.ch; paint(c); c.el.classList.remove('bad'); c.el.classList.add('hint')}});
    later(me, 600, () => end(me, solved >= P.placed.length / 2 ? 1 : 0, 'Here are the answers 📖'));
  };
  me.tick = dt => {secs += dt; const e = document.getElementById('xt'); if (e) e.textContent = `⏱ ${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`; prog(solved / P.placed.length)};
  pills(); select(0);
};

/* =====================================================================
   3. BALLOON RESCUE — guess the letters before the balloons are gone.
   ===================================================================== */
RUN.rescue = me => {
  const pool = pick(words(me.pack, 3, 12), 6), TOTAL = pool.length;
  let ri = -1, it, word, got, tried, state = 'wait', saved = 0, hinted = 0;
  const COLS = ['#F43F5E', '#F59E0B', '#22C55E', '#3B82F6', '#A855F7', '#EC4899'];
  const sc = {t: 0, y: -400, vy: 0, lift: 0, fall: 0, splash: 0, bal: [], fin: .2,
    clouds: Array.from({length: 6}, () => ({x: Math.random(), y: Math.random() * .55, s: .6 + Math.random() * .8, v: .006 + Math.random() * .012}))};
  me.el.innerHTML = hud(`<span class="pill" id="xr"></span><span class="pill" id="xbn"></span>`) + `<canvas class="gx-cv" id="xcv"></canvas>
<div class="gx-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="gx-area" id="xar"></div><div id="xsl"></div>
<div class="gx-tools"><button id="xhint">💡 Hint</button><button id="xsay">🔊 Hear it</button></div><div id="xkb"></div></div>`;
  const C = canvas(me, 'xcv'), area = document.getElementById('xar'), gp = document.getElementById('gp'), sl = document.getElementById('xsl');
  me.onResize = () => C.size();
  const kb = keyboard(me, document.getElementById('xkb'), k => guess(k));
  let slot = () => null;
  const alive = () => sc.bal.filter(b => b.on).length;
  const pills = () => {document.getElementById('xr').textContent = `🛟 ${saved} / ${TOTAL}`; document.getElementById('xbn').textContent = '🎈'.repeat(alive()) || '💨'};
  function round() {
    ri++; if (ri >= TOTAL) return end(me, saved >= TOTAL - 1 ? 3 : saved >= TOTAL / 2 ? 2 : saved ? 1 : 0, saved === TOTAL ? 'Everyone rescued! 🎈' : 'Rescue mission over 🛟');
    it = pool[ri]; word = lw(it); got = new Set(); tried = new Set(); hinted = 0; me.cur = it;
    sc.bal = COLS.map((c, i) => ({c, on: 1, i})); sc.y = -area.clientHeight; sc.lift = 0; sc.fall = 0; sc.splash = 0; sc.vy = 0;
    kb.reset(); slot = slotRow(me, sl, word); sl.classList.remove('win');
    setPrompt(gp, promptHTML(it, 'GUESS THE WORD THAT MEANS')); pills(); prog(ri / TOTAL); state = 'play';
  }
  function guess(k) {
    if (state !== 'play' || k === 'back' || tried.has(k)) return; tried.add(k);
    if (word.includes(k)) {
      kb.mark(k, 'ok'); let n = 0; [...word].forEach((ch, i) => {if (ch === k) {n++; got.add(i); const s = slot(i); if (s) {s.textContent = ch; s.classList.add('f')}}});
      SFX.ok(); setScore(me, 15 * n);
      if (got.size === word.length) win();
    } else {
      kb.mark(k, 'no'); me.wrong++; setScore(me, -10); SFX.bad();
      const on2 = sc.bal.filter(b => b.on); const b = on2[Math.floor(Math.random() * on2.length)];
      if (b) {b.on = 0; const p = b.p || {x: C.W / 2, y: 100}; SFX.pop(); me.fx.burst(p.x, p.y, [b.c, '#fff', b.c], 26, 1); me.fx.ring(p.x, p.y, b.c, 300); shake(me, 6)}
      pills(); if (!alive()) lose();
    }
  }
  function win() {
    state = 'win'; saved++; me.right++; learn(me, it); sl.classList.add('win'); const a = alive();
    setScore(me, 100 + a * 30); shout(me, a >= 5 ? 'PERFECT RESCUE! 🌟' : 'RESCUED! 🎉'); SFX.win(); sc.lift = 1; pills();
    later(me, 2000, round);
  }
  function lose() {
    state = 'lose'; learn(me, it); sc.fall = 1;
    [...word].forEach((ch, i) => {if (!got.has(i)) {const s = slot(i); if (s) {s.textContent = ch; s.classList.add('miss')}}});
    sl.classList.add('bad'); later(me, 2400, round);
  }
  document.getElementById('xhint').onclick = () => {if (state !== 'play' || hinted) return; hinted = 1; const i = [...word].findIndex((_, j) => !got.has(j)); if (i < 0) return; setScore(me, -40); guess(word[i])};
  document.getElementById('xsay').onclick = () => {if (it) say(it.w)};

  function pip(x, s, t, worry) {
    const legSw = Math.sin(t * 4) * s * .05;
    x.strokeStyle = '#1E3A8A'; x.lineWidth = s * .08; x.lineCap = 'round';
    [-1, 1].forEach(sd => {x.beginPath(); x.moveTo(sd * s * .08, s * .78); x.lineTo(sd * s * .1 + legSw * sd, s * 1.08); x.stroke(); x.fillStyle = '#DC2626'; x.beginPath(); x.ellipse(sd * s * .11 + legSw * sd, s * 1.1, s * .07, s * .04, 0, 0, 6.283); x.fill()});
    let g = x.createLinearGradient(0, s * .4, 0, s * .82); g.addColorStop(0, '#FDE047'); g.addColorStop(1, '#EAB308'); x.fillStyle = g; rr(x, -s * .21, s * .42, s * .42, s * .4, s * .12); x.fill();
    x.fillStyle = '#A16207'; [.52, .64].forEach(o => {x.beginPath(); x.arc(0, s * o, s * .022, 0, 6.283); x.fill()});
    x.strokeStyle = '#FACC15'; x.lineWidth = s * .075; [-1, 1].forEach(sd => {x.beginPath(); x.moveTo(sd * s * .17, s * .5); x.quadraticCurveTo(sd * s * .2, s * .2, sd * s * .04, 0); x.stroke()});
    x.fillStyle = '#FCD9B8'; [-1, 1].forEach(sd => {x.beginPath(); x.arc(sd * s * .04, 0, s * .055, 0, 6.283); x.fill()});
    x.fillStyle = '#FCD9B8'; x.beginPath(); x.arc(0, s * .27, s * .17, 0, 6.283); x.fill();
    x.fillStyle = '#7C2D12'; x.beginPath(); x.arc(0, s * .23, s * .17, Math.PI * 1.05, Math.PI * 1.95); x.quadraticCurveTo(s * .05, s * .14, -s * .16, s * .2); x.fill();
    x.fillStyle = '#1E293B'; [-1, 1].forEach(sd => {x.beginPath(); x.ellipse(sd * s * .06, s * .28, s * .022, s * (worry ? .032 : .026), 0, 0, 6.283); x.fill()});
    x.fillStyle = 'rgba(244,114,182,.55)'; [-1, 1].forEach(sd => {x.beginPath(); x.arc(sd * s * .11, s * .33, s * .03, 0, 6.283); x.fill()});
    x.strokeStyle = '#1E293B'; x.lineWidth = s * .02;
    if (worry) {x.beginPath(); x.arc(0, s * .38, s * .03, 0, 6.283); x.stroke(); [-1, 1].forEach(sd => {x.beginPath(); x.moveTo(sd * s * .03, s * .21); x.lineTo(sd * s * .09, s * .23); x.stroke()})}
    else {x.beginPath(); x.arc(0, s * .32, s * .06, .3, Math.PI - .3); x.stroke()}
  }
  function balloon(x, bx, by, r, c, t) {
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(bx, by + r); x.quadraticCurveTo(lerp(bx, 0, .5) + Math.sin(t * 2 + bx) * 6, lerp(by + r, 0, .5), 0, 0); x.stroke();
    const g = x.createRadialGradient(bx - r * .35, by - r * .4, r * .05, bx, by, r * 1.1); g.addColorStop(0, '#fff'); g.addColorStop(.25, c); g.addColorStop(1, rgba(c, .9)); x.fillStyle = g;
    x.beginPath(); x.ellipse(bx, by, r * .86, r, 0, 0, 6.283); x.fill(); x.fillStyle = 'rgba(0,0,0,.12)'; x.beginPath(); x.ellipse(bx + r * .2, by + r * .25, r * .5, r * .6, 0, 0, 6.283); x.fill();
    x.fillStyle = c; x.beginPath(); x.moveTo(bx - r * .12, by + r * 1.08); x.lineTo(bx + r * .12, by + r * 1.08); x.lineTo(bx, by + r * .95); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(bx - r * .32, by - r * .45, r * .12, r * .22, -.5, 0, 6.283); x.fill();
  }
  me.tick = dt => {
    sc.t += dt; const t = sc.t, {x, W, H} = C, a = box(me, area), seaY = a.y + a.h * .9;
    let g = x.createLinearGradient(0, 0, 0, seaY); g.addColorStop(0, '#1E1B4B'); g.addColorStop(.35, '#6D28D9'); g.addColorStop(.72, '#F472B6'); g.addColorStop(1, '#FDBA74'); x.fillStyle = g; x.fillRect(0, 0, W, seaY);
    x.save(); x.globalCompositeOperation = 'lighter'; glow(x, W * .2, seaY - 10, Math.max(W, H) * .45, '#FDBA74', .45); x.restore();
    x.fillStyle = '#FFF7ED'; x.beginPath(); x.arc(W * .2, seaY - 6, clamp(W * .06, 24, 56), Math.PI, 0); x.fill();
    for (const c of sc.clouds) {c.x -= c.v * dt * (1 + sc.lift * 3); if (c.x < -.25) c.x = 1.25; const cx = c.x * W, cy = c.y * seaY, s = c.s * clamp(W / 500, .7, 1.4);
      x.fillStyle = 'rgba(255,255,255,.55)'; for (const [dx, dy, r] of [[0, 0, 26], [28, -14, 32], [62, 0, 26], [30, 8, 28], [-24, 6, 18]]) {x.beginPath(); x.arc(cx + dx * s, cy + dy * s, r * s, 0, 6.283); x.fill()}}
    const s = clamp(a.h * .24, 38, 86), hy0 = a.y + Math.max(a.h * .48, s * 1.7), n = alive();
    let ty = hy0 + (6 - n) / 6 * Math.max(0, seaY - s * 1.15 - hy0);
    if (sc.fall) ty = seaY + s * .9; if (state === 'wait') ty = hy0;
    if (sc.lift) {sc.vy -= 900 * dt; sc.y += sc.vy * dt} else sc.y = lerp(sc.y, ty, Math.min(1, dt * (sc.fall ? 2.4 : 3.5)));
    if (sc.fall && !sc.splash && sc.y + s * 1.05 > seaY) {sc.splash = 1; me.fx.burst(W / 2, seaY, ['#BAE6FD', '#fff', '#38BDF8'], 44, 1.3); me.fx.ring(W / 2, seaY, '#BAE6FD', 260); SFX.boom(); shout(me, 'SPLASH! 🌊')}
    g = x.createLinearGradient(0, seaY, 0, H); g.addColorStop(0, '#0284C7'); g.addColorStop(.35, '#075985'); g.addColorStop(1, '#082F49'); x.fillStyle = g; x.fillRect(0, seaY, W, H - seaY);
    const fx2 = sc.fall ? W / 2 + Math.sin(t * 3) * 30 : W * .5 + Math.sin(t * .45) * W * .38, fd = Math.cos(t * .45) > 0 ? -1 : 1;
    x.fillStyle = '#334155'; x.beginPath(); x.moveTo(fx2 - 22 * fd, seaY + 6); x.quadraticCurveTo(fx2 - 4 * fd, seaY - 30, fx2 + 14 * fd, seaY - 34); x.quadraticCurveTo(fx2 + 6 * fd, seaY - 14, fx2 + 18 * fd, seaY + 6); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 2; x.beginPath(); x.arc(fx2, seaY + 6, 26, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    if (state !== 'wait' || sc.y > -a.h) {
      const sw = Math.sin(t * 1.3) * .07, cx = W / 2;
      x.save(); x.beginPath(); x.rect(0, 0, W, seaY + 4); x.clip(); x.translate(cx, sc.y); x.rotate(sw);
      const r = s * .34, on2 = sc.bal;
      on2.forEach((b, i) => {const bx = (i - 2.5) * r * 1.15 + Math.sin(t * 1.4 + i) * 3, by = -s * 1.15 - (2.5 - Math.abs(i - 2.5)) * r * .7 + Math.sin(t * 1.9 + i) * 3;
        b.p = {x: cx + bx * Math.cos(sw) - by * Math.sin(sw), y: sc.y + bx * Math.sin(sw) + by * Math.cos(sw)}; if (b.on) balloon(x, bx, by, r, b.c, t)});
      pip(x, s, t, state === 'lose' || (state === 'play' && n <= 2));
      x.restore();
    }
    x.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 2; k++) {x.beginPath(); x.moveTo(0, H); for (let px = 0; px <= W + 20; px += 18) x.lineTo(px, seaY + 2 + k * 8 + Math.sin(px / 36 + t * (2 + k) + k) * 4); x.lineTo(W, H); x.closePath(); x.fill()}
  };
  pills(); later(me, 300, round);
};

/* =====================================================================
   4. WORD SNAKE — eat the letters of the word in the right order.
   ===================================================================== */
RUN.snake = me => {
  const kids = !!me.pack.kids, pool = pick(words(me.pack, 3, 9), kids ? 5 : 6), GOAL = pool.length;
  const W0 = me.stage.clientWidth;
  me.el.innerHTML = hud(`<span class="pill ga-hearts" id="xl"></span><span class="pill" id="xw"></span>`) + `<canvas class="gx-cv" id="xcv"></canvas>
<div class="gx-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div id="xsl"></div><div class="gx-area" id="xar"></div><div class="gx-tip" id="xtip">Swipe, use the arrows or the arrow keys to move</div>
<div class="gx-pad"><button class="u" data-d="0,-1">▲</button><button class="l" data-d="-1,0">◀</button><button class="d" data-d="0,1">▼</button><button class="r" data-d="1,0">▶</button></div></div>`;
  const C = canvas(me, 'xcv'), area = document.getElementById('xar'), gp = document.getElementById('gp'), sl = document.getElementById('xsl');
  me.onResize = () => C.size();
  const a0 = box(me, area), c0 = clamp(Math.min(a0.w / 12, a0.h / 9), 24, 48), cols = clamp(Math.floor(a0.w / c0), 8, 26), rows = clamp(Math.floor(a0.h / c0), 7, 22);
  let body = [], prev = [], dir = {x: 1, y: 0}, queue = [], acc = 0, wi = -1, it, word, k = 0, lives = 3, orbs = [], paused = 1.2, started = 0, inv = 0, done = 0, slot = () => null;
  const pills = () => {document.getElementById('xl').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives); document.getElementById('xw').textContent = `🐍 ${Math.min(wi + 1, GOAL)} / ${GOAL}`};
  const speed = () => Math.max(.09, (kids ? .23 : .2) - wi * .015);
  function reset() {const cy = Math.floor(rows / 2), cx = Math.floor(cols / 3); body = [{x: cx, y: cy}, {x: cx - 1, y: cy}, {x: cx - 2, y: cy}]; prev = body.map(p => ({...p})); dir = {x: 1, y: 0}; queue = []}
  const free = (x0, y0) => !body.some(p => p.x === x0 && p.y === y0) && !orbs.some(o => Math.abs(o.x - x0) + Math.abs(o.y - y0) < 2);
  function spawn() {
    orbs = []; const need = word[k], h = body[0];
    const pool2 = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(c => c !== need && !word.slice(k).includes(c));
    const letters2 = [need, ...pick(pool2, kids ? 2 : 3)];
    letters2.forEach((ch, i) => {
      for (let tr = 0; tr < 200; tr++) {const x0 = Math.floor(Math.random() * cols), y0 = Math.floor(Math.random() * rows);
        if (!free(x0, y0) || Math.abs(x0 - h.x) + Math.abs(y0 - h.y) < 3) continue; orbs.push({x: x0, y: y0, ch, hue: (i * 83 + k * 47) % 360, born: 0}); break}
    });
  }
  function next() {
    wi++; pills(); prog(wi / GOAL);
    if (wi >= GOAL) {done = 1; me.fx.confetti(); return end(me, lives >= 3 ? 3 : lives === 2 ? 2 : 1, 'Snake champion! 🐍')}
    it = pool[wi]; word = lw(it); k = 0; me.cur = it; slot = slotRow(me, sl, word); sl.classList.remove('win');
    setPrompt(gp, promptHTML(it, 'SPELL THE WORD THAT MEANS')); spawn(); paused = Math.max(paused, .6);
  }
  function lose(msg, px, py) {
    lives--; pills(); inv = 1.4; hurt(me); shake(me, 14); SFX.bad(); me.wrong++; setScore(me, -30); if (msg) me.fx.text(px, py, msg, '#FB7185', 26);
    if (lives <= 0) {done = 1; learn(me, it); return later(me, 600, () => end(me, wi >= GOAL / 2 ? 1 : 0, 'Game over! 🐍'))}
  }
  const geo = () => {const a = box(me, area), cs = Math.min(a.w / cols, a.h / rows); return {cs, ox: a.x + (a.w - cols * cs) / 2, oy: a.y + (a.h - rows * cs) / 2}};
  function step() {
    if (queue.length) {const d = queue.shift(); if (d.x !== -dir.x || d.y !== -dir.y) dir = d}
    prev = body.map(p => ({...p}));
    const h = body[0], nh = {x: (h.x + dir.x + cols) % cols, y: (h.y + dir.y + rows) % rows};
    const {cs, ox, oy} = geo(), px = ox + (nh.x + .5) * cs, py = oy + (nh.y + .5) * cs;
    if (!inv && body.slice(0, -1).some(p => p.x === nh.x && p.y === nh.y)) {body.unshift(nh); body = body.slice(0, 3); prev = body.map(p => ({...p})); return lose('Ouch!', px, py)}
    body.unshift(nh);
    const oi = orbs.findIndex(o => o.x === nh.x && o.y === nh.y);
    if (oi < 0) {body.pop(); return}
    const o = orbs[oi];
    if (o.ch === word[k]) {
      const s = slot(k); if (s) {s.textContent = o.ch; s.classList.add('f')} k++; SFX.pop(); setScore(me, 20); me.fx.burst(px, py, [`hsl(${o.hue},95%,65%)`, '#fff', '#FDE68A'], 24, .9); me.fx.ring(px, py, '#FDE68A', 260);
      if (k >= word.length) {orbs = []; me.right++; learn(me, it); sl.classList.add('win'); setScore(me, 100 + word.length * 10); shout(me, word.toUpperCase() + '! ✨'); SFX.ok(); paused = 1.2; later(me, 1100, next)}
      else spawn();
    } else {
      body.pop(); if (body.length > 3) body.pop(); orbs.splice(oi, 1);
      me.fx.burst(px, py, ['#FB7185', '#fff'], 18, .7); lose(`Not "${o.ch.toUpperCase()}"`, px, py);
      if (lives > 0) {const tmp = orbs; spawn(); orbs = orbs.length ? orbs : tmp}
    }
  }
  const turn = d => {if (done) return; started = 1; const last = queue.length ? queue[queue.length - 1] : dir; if ((d.x === last.x && d.y === last.y) || (d.x === -last.x && d.y === -last.y)) return; if (queue.length < 3) queue.push(d); document.getElementById('xtip').style.visibility = 'hidden'};
  me.el.querySelector('.gx-pad').addEventListener('pointerdown', e => {const b = e.target.closest('button'); if (!b) return; e.preventDefault(); const [dx, dy] = b.dataset.d.split(',').map(Number); turn({x: dx, y: dy}); SFX.tap()});
  on(me, window, 'keydown', e => {const m = {arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0]}[(e.key || '').toLowerCase()]; if (m && !me.over) {e.preventDefault(); turn({x: m[0], y: m[1]})}});
  let sw = null;
  on(me, me.stage, 'pointerdown', e => {if (e.target.closest('button')) return; sw = {x: e.clientX, y: e.clientY}});
  on(me, me.stage, 'pointermove', e => {if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return; turn(Math.abs(dx) > Math.abs(dy) ? {x: Math.sign(dx), y: 0} : {x: 0, y: Math.sign(dy)}); sw = {x: e.clientX, y: e.clientY}});
  on(me, window, 'pointerup', () => {sw = null});
  let T = 0;
  me.tick = dt => {
    T += dt; const {x, W, H} = C, {cs, ox, oy} = geo();
    if (!done && paused <= 0 && (started || T > 4)) {acc += dt; while (acc >= speed()) {acc -= speed(); step(); if (done || paused > 0) break}} else paused = Math.max(0, paused - dt);
    inv = Math.max(0, inv - dt);
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1026'); g.addColorStop(.6, '#1A0B3A'); g.addColorStop(1, '#03181C'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.globalCompositeOperation = 'lighter'; glow(x, W * .5, oy + rows * cs + 10, W * .7, '#EC4899', .22); glow(x, W * .15, H * .15, W * .4, '#22D3EE', .12); x.restore();
    x.strokeStyle = 'rgba(236,72,153,.25)'; x.lineWidth = 1; const hz = oy + rows * cs + 4;
    for (let i = 0; i <= 12; i++) {const px = W / 2 + (i - 6) * W * .14; x.beginPath(); x.moveTo(W / 2 + (i - 6) * W * .02, hz); x.lineTo(px, H); x.stroke()}
    for (let i = 0; i < 6; i++) {const yy = hz + Math.pow(((i + (T * .6) % 1) / 6), 2) * (H - hz); x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke()}
    rr(x, ox - 6, oy - 6, cols * cs + 12, rows * cs + 12, 16); x.fillStyle = 'rgba(2,6,23,.78)'; x.fill(); x.strokeStyle = 'rgba(34,211,238,.55)'; x.lineWidth = 2; x.stroke();
    x.strokeStyle = 'rgba(56,189,248,.07)'; x.lineWidth = 1; x.beginPath(); for (let i = 1; i < cols; i++) {x.moveTo(ox + i * cs, oy); x.lineTo(ox + i * cs, oy + rows * cs)} for (let j = 1; j < rows; j++) {x.moveTo(ox, oy + j * cs); x.lineTo(ox + cols * cs, oy + j * cs)} x.stroke();
    for (const o of orbs) {o.born = Math.min(1, o.born + dt * 3); const px = ox + (o.x + .5) * cs, py = oy + (o.y + .5) * cs, pu = 1 + Math.sin(T * 5 + o.hue) * .08, r = cs * .42 * pu * o.born;
      x.save(); x.globalCompositeOperation = 'lighter'; const gg = x.createRadialGradient(px, py, 0, px, py, r * 2.4); gg.addColorStop(0, `hsla(${o.hue},100%,60%,.6)`); gg.addColorStop(1, `hsla(${o.hue},100%,60%,0)`); x.fillStyle = gg; x.beginPath(); x.arc(px, py, r * 2.4, 0, 6.283); x.fill(); x.restore();
      const g2 = x.createRadialGradient(px - r * .3, py - r * .35, 0, px, py, r); g2.addColorStop(0, '#fff'); g2.addColorStop(.45, `hsl(${o.hue},95%,72%)`); g2.addColorStop(1, `hsl(${o.hue},85%,45%)`); x.fillStyle = g2; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill();
      x.fillStyle = '#0B1026'; x.font = `900 ${Math.round(r * 1.25)}px Nunito,system-ui,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.ch.toUpperCase(), px, py + r * .06)}
    const kk = paused > 0 || done || !(started || T > 4) ? 1 : Math.min(1, acc / speed()), n = body.length;
    const pos = body.map((p, i) => {const q = prev[i] || prev[prev.length - 1] || p; const jump = Math.abs(q.x - p.x) > 1 || Math.abs(q.y - p.y) > 1; return jump ? {x: p.x, y: p.y} : {x: lerp(q.x, p.x, kk), y: lerp(q.y, p.y, kk)}});
    x.save(); if (inv > 0 && Math.floor(inv * 10) % 2) x.globalAlpha = .4;
    x.globalCompositeOperation = 'lighter'; for (let i = n - 1; i >= 0; i--) glow(x, ox + (pos[i].x + .5) * cs, oy + (pos[i].y + .5) * cs, cs * .95, '#22D3EE', .16); x.globalCompositeOperation = 'source-over';
    x.lineCap = 'round';
    for (let i = n - 1; i > 0; i--) {const a = pos[i], b = pos[i - 1]; if (Math.abs(a.x - b.x) > 1.2 || Math.abs(a.y - b.y) > 1.2) continue; x.strokeStyle = `hsl(${150 + i / n * 45},85%,${52 - i / n * 12}%)`; x.lineWidth = cs * .8 * (1 - i / n * .35); x.beginPath(); x.moveTo(ox + (a.x + .5) * cs, oy + (a.y + .5) * cs); x.lineTo(ox + (b.x + .5) * cs, oy + (b.y + .5) * cs); x.stroke()}
    for (let i = n - 1; i >= 0; i--) {const px = ox + (pos[i].x + .5) * cs, py = oy + (pos[i].y + .5) * cs, r = cs * .42 * (1 - i / n * .35); x.fillStyle = `hsl(${150 + i / n * 45},85%,${55 - i / n * 12}%)`; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill(); x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(px - r * .25, py - r * .3, r * .35, r * .2, -.5, 0, 6.283); x.fill()}
    if (n) {const hx = ox + (pos[0].x + .5) * cs, hy = oy + (pos[0].y + .5) * cs, r = cs * .5, nx = -dir.y, ny = dir.x;
      x.fillStyle = '#34D399'; x.beginPath(); x.arc(hx, hy, r, 0, 6.283); x.fill();
      if ((T % 1.6) < .25) {x.strokeStyle = '#F43F5E'; x.lineWidth = 2; x.beginPath(); x.moveTo(hx + dir.x * r, hy + dir.y * r); x.lineTo(hx + dir.x * r * 1.7, hy + dir.y * r * 1.7); x.lineTo(hx + dir.x * r * 1.9 + nx * r * .25, hy + dir.y * r * 1.9 + ny * r * .25); x.moveTo(hx + dir.x * r * 1.7, hy + dir.y * r * 1.7); x.lineTo(hx + dir.x * r * 1.9 - nx * r * .25, hy + dir.y * r * 1.9 - ny * r * .25); x.stroke()}
      [-1, 1].forEach(sd => {const ex = hx + dir.x * r * .25 + nx * r * .42 * sd, ey = hy + dir.y * r * .25 + ny * r * .42 * sd; x.fillStyle = '#fff'; x.beginPath(); x.arc(ex, ey, r * .26, 0, 6.283); x.fill(); x.fillStyle = '#0B1026'; x.beginPath(); x.arc(ex + dir.x * r * .1, ey + dir.y * r * .1, r * .13, 0, 6.283); x.fill()});
    }
    x.restore();
  };
  reset(); pills(); next();
};

/* =====================================================================
   5. WORD HUNT — find the hidden words from their meanings.
   ===================================================================== */
RUN.hunt = me => {
  const W0 = me.stage.clientWidth, N = W0 < 500 ? 8 : 10, want = W0 < 500 ? 6 : 8, kids = !!me.pack.kids, lv = me.pack.lv;
  const D = [[0, 1], [1, 0], [1, 1]]; if (['B2', 'C1', 'C2'].includes(lv)) D.push([-1, 1]); if (['C1', 'C2'].includes(lv)) D.push([0, -1], [-1, 0]);
  const grid = Array.from({length: N}, () => Array(N).fill('')), T = kids ? 240 : 180, HUES = ['#F43F5E', '#F59E0B', '#22C55E', '#06B6D4', '#8B5CF6', '#EC4899', '#84CC16', '#3B82F6'];
  const targets = [];
  for (const it of shuf(words(me.pack, 3, N))) {
    if (targets.length >= want) break; const w = lw(it);
    for (let tr = 0; tr < 200; tr++) {
      const [dr, dc] = D[Math.floor(Math.random() * D.length)], r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N), r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
      if (r1 < 0 || r1 >= N || c1 < 0 || c1 >= N) continue;
      if ([...w].some((ch, i) => {const g = grid[r0 + dr * i][c0 + dc * i]; return g && g !== ch})) continue;
      [...w].forEach((ch, i) => grid[r0 + dr * i][c0 + dc * i] = ch); targets.push({it, w, r0, c0, r1, c1, found: 0, col: HUES[targets.length % HUES.length]}); break;
    }
  }
  const FILL = 'eeeeeaaaaiiiooonnnrrrttssllhhdccuumpgbyfwkv';
  grid.forEach(row => row.forEach((v, j) => {if (!v) row[j] = FILL[Math.floor(Math.random() * FILL.length)]}));
  let left = T, found = 0, streak = 0, sel = null;
  me.el.innerHTML = hud(`<span class="pill" id="xt">⏱ ${T}</span><span class="pill" id="xf"></span>`) + `<div class="gx-wrap"><div class="gx-area" id="xar"><div class="gx-cwrap"><div class="gx-hgrid" id="xhg" style="--n:${N}"><svg id="xsv"></svg>${grid.flat().map((ch, i) => `<span data-i="${i}">${ch}</span>`).join('')}</div></div></div>
<div class="gx-tools"><button id="xhint">💡 Hint</button></div><div class="gx-clues" id="xcl"></div></div>`;
  const hg = document.getElementById('xhg'), sv = document.getElementById('xsv'), area = document.getElementById('xar'), cl = document.getElementById('xcl');
  const spans = [...hg.querySelectorAll('span')];
  function fit() {const a = box(me, area), s = Math.floor(Math.min(a.w - 8, a.h - 8, 560)); hg.style.width = hg.style.height = s + 'px'; hg.style.setProperty('--fs', Math.max(12, s / N * .5) + 'px'); draw()}
  me.onResize = fit;
  const pills = () => {document.getElementById('xf').textContent = `🔍 ${found} / ${targets.length}`};
  function clues() {
    cl.innerHTML = targets.map((t, i) => t.found ? `<div class="got" style="--hc:${t.col}"><button onclick='say(${JSON.stringify(t.it.w)})' title="Listen">🔊</button><span><b>${esc(t.w.toUpperCase())}</b>${t.it.emo ? t.it.emo : esc(t.it.h)}</span></div>`
      : `<div>${t.it.emo ? `<span class="gx-emo">${t.it.emo}</span>` : `<span>${esc(t.it.h)}</span>`}<small>${t.w.length} letters</small></div>`).join('');
  }
  function centre(r, c) {const s = sv.clientWidth / N; return [(c + .5) * s, (r + .5) * s]}
  function cap(r0, c0, r1, c1, col, op, w) {const [x0, y0] = centre(r0, c0), [x1, y1] = centre(r1, c1), s = sv.clientWidth / N; return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${col}" stroke-opacity="${op}" stroke-width="${s * (w || .78)}" stroke-linecap="round"/>`}
  function draw() {
    sv.innerHTML = targets.filter(t => t.found).map(t => cap(t.r0, t.c0, t.r1, t.c1, t.col, .75)).join('') + (sel ? cap(sel.r0, sel.c0, sel.r1, sel.c1, '#FFFFFF', .35) + cap(sel.r0, sel.c0, sel.r1, sel.c1, '#FDE68A', .9, .1) : '');
    spans.forEach(s => s.classList.remove('on')); if (sel) line(sel).forEach(([r, c]) => spans[r * N + c].classList.add('on'));
  }
  function line(s) {const n = Math.max(Math.abs(s.r1 - s.r0), Math.abs(s.c1 - s.c0)), dr = Math.sign(s.r1 - s.r0), dc = Math.sign(s.c1 - s.c0); return Array.from({length: n + 1}, (_, i) => [s.r0 + dr * i, s.c0 + dc * i])}
  function at(e) {const b = hg.getBoundingClientRect(), s = (b.width - 12) / N; return [clamp(Math.floor((e.clientY - b.top - 6) / s), 0, N - 1), clamp(Math.floor((e.clientX - b.left - 6) / s), 0, N - 1)]}
  hg.addEventListener('pointerdown', e => {if (me.over || left <= 0) return; e.preventDefault(); const [r, c] = at(e); sel = {r0: r, c0: c, r1: r, c1: c}; try {hg.setPointerCapture(e.pointerId)} catch (er) {} SFX.tap(); draw()});
  hg.addEventListener('pointermove', e => {
    if (!sel) return; const [r, c] = at(e); let dr = r - sel.r0, dc = c - sel.c0; if (!dr && !dc) {sel.r1 = r; sel.c1 = c; return draw()}
    const a = Math.round(Math.atan2(dr, dc) / (Math.PI / 4)) * Math.PI / 4, ur = Math.round(Math.sin(a)), uc = Math.round(Math.cos(a)); let n = Math.max(Math.abs(dr), Math.abs(dc));
    while (n > 0 && (sel.r0 + ur * n < 0 || sel.r0 + ur * n >= N || sel.c0 + uc * n < 0 || sel.c0 + uc * n >= N)) n--;
    const r1 = sel.r0 + ur * n, c1 = sel.c0 + uc * n; if (r1 !== sel.r1 || c1 !== sel.c1) {sel.r1 = r1; sel.c1 = c1; tone(600 + n * 50, .04, 'triangle', .06); draw()}
  });
  const up = () => {
    if (!sel) return; const cs = line(sel), s = cs.map(([r, c]) => grid[r][c]).join(''), rs = [...s].reverse().join('');
    const t = targets.find(q => !q.found && (q.w === s || q.w === rs));
    if (t) {
      t.found = 1; t.r0 = sel.r0; t.c0 = sel.c0; t.r1 = sel.r1; t.c1 = sel.c1; found++; streak++; me.right++; learn(me, t.it);
      cs.forEach(([r, c]) => spans[r * N + c].classList.add('got'));
      const a = me.stage.getBoundingClientRect(), mid = spans[cs[Math.floor(cs.length / 2)][0] * N + cs[Math.floor(cs.length / 2)][1]].getBoundingClientRect(), px = mid.left - a.left + mid.width / 2, py = mid.top - a.top + mid.height / 2;
      me.fx.burst(px, py, [t.col, '#fff', '#FDE68A'], 36, 1.1); me.fx.ring(px, py, t.col, 340); setScore(me, 100 + t.w.length * 10 + Math.min(streak - 1, 4) * 20); comboFx(me, streak); SFX.ok(); if ('speechSynthesis' in window) say(t.it.w);
      pills(); clues(); prog(found / targets.length);
      if (found === targets.length) {me.fx.confetti(); setScore(me, Math.round(left * 3)); later(me, 900, () => end(me, left > T * .5 ? 3 : left > T * .2 ? 2 : 1, 'You found them all! 🔍'))}
    } else if (cs.length >= 3) {streak = 0; SFX.bad(); hg.classList.remove('ga-shake'); void hg.offsetWidth; hg.classList.add('ga-shake')}
    sel = null; draw();
  };
  hg.addEventListener('pointerup', up); hg.addEventListener('pointercancel', () => {sel = null; draw()});
  document.getElementById('xhint').onclick = () => {
    const t = shuf(targets.filter(q => !q.found))[0]; if (!t || me.over) return; setScore(me, -30); SFX.tap();
    const s = spans[t.r0 * N + t.c0]; s.classList.remove('pulse'); void s.offsetWidth; s.classList.add('pulse'); setTimeout(() => s.classList.remove('pulse'), 3100);
  };
  me.tick = dt => {
    if (me.over) return; left -= dt; const e = document.getElementById('xt'); if (e) e.textContent = '⏱ ' + Math.ceil(Math.max(0, left));
    if (left <= 0) {targets.forEach(t => {if (!t.found) learn(me, t.it)}); const f = found / targets.length; end(me, f >= .75 ? 2 : f >= .4 ? 1 : 0, "Time's up! ⏰")}
  };
  pills(); clues(); requestAnimationFrame(fit);
};

/* refresh the counts that games.js already drew ("… · 15 games") */
if (typeof S !== 'undefined' && (S.v === 'home' || S.v === 'games')) render();
})();
