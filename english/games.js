/* English Academy — Word Games Arcade (Saurabh Eduverse). Original code.
   Every word in the Academy (vocabulary sets, kids' word worlds, idioms) becomes playable in 6 animated games. */
(function(){
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
st.gbest = st.gbest || {};

/* ---------------- word packs ---------------- */
const K = window.EA_KIDS || {worlds: []}, TN = window.EA_TEENS || {};
const PACKS = [];
K.worlds.forEach((w, i) => PACKS.push({id: 'k' + i, t: w.t, ic: w.ic, lv: 'Kids', kids: 1,
  items: w.w.map(([x, e]) => ({w: x, h: e, emo: e, hi: '', ex: ''}))}));
EA_VOCAB.forEach((v, i) => PACKS.push({id: 'v' + i, t: v.t, ic: v.ic, lv: v.lv,
  items: v.w.map(([x, m, hi, ex]) => ({w: x, h: m, hi: hi || '', ex: ex || ''}))}));
if (TN.idioms) PACKS.push({id: 'idioms', t: 'Idioms', ic: '💡', lv: 'B2', phrase: 1,
  items: TN.idioms.map(([x, m, ex]) => ({w: x, h: m, hi: '', ex: ex || ''}))});
['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach(L => {
  const seen = new Set(), items = [];
  PACKS.filter(p => p.lv === L && p.id[0] === 'v').forEach(p => p.items.forEach(x => {const k = x.w.toLowerCase(); if (!seen.has(k)) {seen.add(k); items.push(x)}}));
  if (items.length) PACKS.push({id: 'mix-' + L, t: 'All ' + L + ' words', ic: '🎲', lv: L, mix: 1, items});
});
{const items = K.worlds.flatMap(w => w.w.map(([x, e]) => ({w: x, h: e, emo: e, hi: '', ex: ''})));
 PACKS.push({id: 'mix-kids', t: 'All kids words', ic: '🎲', lv: 'Kids', kids: 1, mix: 1, items});}
const packById = id => PACKS.find(p => p.id === id) || PACKS.find(p => p.id === 'mix-A1');
const letters = w => w.replace(/[^a-z]/gi, '');
const TOTAL = new Set(PACKS.filter(p => !p.mix).flatMap(p => p.items.map(x => x.w.toLowerCase()))).size;

/* ---------------- games ---------------- */
const GAMES = [
  {id: 'wheel', ic: '🎡', t: 'Word Wheel', d: 'Letters spin on a wheel. Tap or swipe them in order to spell the word.', c1: '#7C3AED', c2: '#2F8FE8',
   ok: p => p.items.filter(x => {const n = letters(x.w).length; return n >= 3 && n <= 11}).length >= 4},
  {id: 'bubble', ic: '🫧', t: 'Bubble Pop', d: 'Read the meaning. Pop the bubble with the right word before it floats away.', c1: '#0EA5E9', c2: '#14B8A6', ok: p => p.items.length >= 5},
  {id: 'meteor', ic: '☄️', t: 'Word Rain', d: 'Words fall from space! Blast the one that matches the meaning.', c1: '#F97316', c2: '#DB2777', ok: p => p.items.length >= 5},
  {id: 'flip', ic: '🃏', t: 'Flip & Match', d: 'Flip the cards and match each word with its meaning.', c1: '#F43F5E', c2: '#E3A72F', ok: p => p.items.length >= 6},
  {id: 'rocket', ic: '🚀', t: 'Letter Rocket', d: 'Fill the missing letters to fuel the rocket and launch it!', c1: '#1D4ED8', c2: '#7C3AED',
   ok: p => p.items.filter(x => {const n = letters(x.w).length; return n >= 3 && n <= 14}).length >= 4},
  {id: 'dash', ic: '⚡', t: 'True or False Dash', d: 'Does the meaning match the word? Swipe or tap ✔ / ✘ as fast as you can.', c1: '#16A34A', c2: '#0EA5A4', ok: p => p.items.length >= 5}
];

/* ---------------- sound ---------------- */
let AC = null;
function tone(f, d = .12, type = 'sine', v = .18, f2) {
  if (st.gmute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .02);
  } catch (e) {}
}
const SFX = {
  tap: () => tone(660, .07, 'triangle', .12, 880),
  pop: () => {tone(500, .08, 'sine', .2, 1400); setTimeout(() => tone(1200, .05, 'triangle', .08), 40)},
  ok: () => {tone(784, .12, 'triangle', .16); setTimeout(() => tone(1175, .18, 'triangle', .16), 90)},
  bad: () => tone(180, .22, 'square', .08, 110),
  boom: () => tone(140, .35, 'sawtooth', .12, 40),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .2, 'triangle', .15), i * 110)),
  launch: () => tone(90, 1.1, 'sawtooth', .1, 600)
};

/* ---------------- styles ---------------- */
const css = `
.ga-hero{background:linear-gradient(135deg,#7C3AED,#DB2777 50%,#F97316)!important}
.ga-packs{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.ga-packs button{border:1.5px solid var(--line);background:var(--sf);border-radius:999px;padding:7px 13px;font-weight:800;font-size:.88rem;transition:.15s}
.ga-packs button.on{background:linear-gradient(135deg,#7C3AED,#DB2777);color:#fff;border-color:transparent;box-shadow:0 6px 16px rgba(124,58,237,.35)}
.ga-lv{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.ga-lv button{border:0;border-radius:12px;padding:7px 14px;font-weight:900;background:var(--sf2);border:1.5px solid var(--line)}
.ga-lv button.on{background:var(--ink);color:var(--bg)}
.ga-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:16px}
.ga-card{position:relative;overflow:hidden;border:0;border-radius:26px;padding:20px 18px 18px;text-align:left;color:#fff;background:linear-gradient(140deg,var(--c1),var(--c2));box-shadow:0 14px 30px -10px var(--c1);transition:transform .2s,box-shadow .2s;min-height:190px}
.ga-card:hover{transform:translateY(-5px) rotate(-.6deg);box-shadow:0 22px 40px -12px var(--c1)}
.ga-card .gi{font-size:3rem;display:block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.25));animation:gaBob 3s ease-in-out infinite}
.ga-card b{font:800 1.35rem var(--d);display:block;margin-top:6px}.ga-card small{opacity:.92;font-size:.92rem;display:block;margin-top:4px;line-height:1.35}
.ga-card .best{position:absolute;top:14px;right:14px;background:rgba(255,255,255,.22);border-radius:999px;padding:3px 10px;font-weight:900;font-size:.8rem}
.ga-card:before{content:"";position:absolute;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,.14);right:-60px;bottom:-70px}
.ga-card[disabled]{opacity:.45;filter:grayscale(.6);cursor:not-allowed}
@keyframes gaBob{50%{transform:translateY(-6px) rotate(4deg)}}
.ga-stage{position:relative;height:min(80vh,700px);min-height:520px;border-radius:30px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none;color:#fff;
 background:radial-gradient(900px 500px at 20% 0%,var(--g1),transparent),radial-gradient(800px 600px at 100% 100%,var(--g2),transparent),var(--g0);box-shadow:0 24px 60px rgba(11,31,77,.35)}
.ga-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.ga-fx.top{z-index:20}
.ga-hud{position:absolute;left:0;right:0;top:0;z-index:15;display:flex;align-items:center;gap:8px;padding:12px 14px;flex-wrap:wrap}
.ga-hud .pill{background:rgba(255,255,255,.16);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:6px 13px;font-weight:900;font-size:.95rem}
.ga-hud .sp{flex:1}.ga-hud button{border:0;background:rgba(255,255,255,.18);border-radius:999px;width:40px;height:40px;font-size:1.1rem;color:#fff}
.ga-prog{position:absolute;left:0;right:0;top:0;height:5px;background:rgba(255,255,255,.12);z-index:16}.ga-prog i{display:block;height:100%;background:linear-gradient(90deg,#FFD98A,#F472B6);transition:width .4s}
.ga-prompt{position:absolute;left:0;right:0;margin:0 auto;z-index:12;text-align:center;width:min(92%,640px);background:rgba(255,255,255,.14);backdrop-filter:blur(10px);border:1.5px solid rgba(255,255,255,.3);border-radius:22px;padding:12px 18px;box-shadow:0 10px 30px rgba(0,0,0,.2)}
.ga-prompt .lab{font-size:.72rem;letter-spacing:2px;font-weight:900;opacity:.8}.ga-prompt .m{font:700 clamp(1.05rem,2.6vw,1.4rem)/1.3 var(--b);margin-top:2px}
.ga-prompt .emo{font-size:clamp(2.6rem,8vw,3.6rem);line-height:1.1;animation:gaBob 2.4s ease-in-out infinite}
.ga-prompt .hi{display:inline-block;margin-top:4px;font-size:.9rem;opacity:.85}
.ga-pop{animation:gaPop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes gaPop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
.ga-shake{animation:gaShake .4s}@keyframes gaShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.ga-tools{position:absolute;bottom:14px;left:0;right:0;display:flex;justify-content:center;gap:10px;z-index:12;flex-wrap:wrap}
.ga-tools button{border:0;border-radius:999px;padding:10px 16px;font-weight:900;color:#fff;background:rgba(255,255,255,.18);border:1.5px solid rgba(255,255,255,.3);backdrop-filter:blur(6px)}
.ga-tools button:active{transform:scale(.94)}
/* wheel */
.ga-slots{position:absolute;left:50%;transform:translateX(-50%);z-index:12;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:94%}
.ga-slot{width:var(--s);height:calc(var(--s)*1.15);border-radius:12px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);display:grid;place-items:center;font:900 calc(var(--s)*.6) var(--b);text-transform:uppercase;transition:.2s}
.ga-slot.f{background:linear-gradient(180deg,#FFF,#FFE7A8);color:#4C1D95;border-color:#FFD98A;box-shadow:0 6px 16px rgba(255,217,138,.45);animation:gaPop .35s cubic-bezier(.2,1.6,.4,1)}
.ga-slot.gap{background:none;border:0;width:calc(var(--s)*.4)}.ga-slot.dash{background:none;border:0;width:calc(var(--s)*.5)}
.ga-slots.win .ga-slot.f{animation:gaWave .6s ease both;background:linear-gradient(180deg,#BBF7D0,#4ADE80);color:#064E3B;border-color:#86EFAC}
@keyframes gaWave{40%{transform:translateY(-14px) scale(1.12)}}
.ga-wheel{position:absolute;z-index:10;border-radius:50%;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.22),rgba(255,255,255,.06) 60%,rgba(255,255,255,.02));border:2px solid rgba(255,255,255,.25);box-shadow:inset 0 0 50px rgba(255,255,255,.12),0 20px 60px rgba(0,0,0,.3)}
.ga-wheel:after{content:"";position:absolute;inset:18%;border-radius:50%;border:2px dashed rgba(255,255,255,.18)}
.ga-ring{position:absolute;inset:0}
.ga-let{position:absolute;border-radius:50%;display:grid;place-items:center;font:900 var(--fs) var(--b);text-transform:uppercase;color:#4C1D95;
 background:radial-gradient(circle at 35% 30%,#fff,#F3E8FF 55%,#DDD6FE);box-shadow:0 8px 18px rgba(0,0,0,.25),inset 0 -4px 0 rgba(124,58,237,.18);transition:left .5s cubic-bezier(.3,1.4,.5,1),top .5s cubic-bezier(.3,1.4,.5,1),background .2s,opacity .2s}
.ga-let.u{background:radial-gradient(circle at 35% 30%,#FFF7D6,#FBBF24 70%);color:#7C2D12;box-shadow:0 0 0 4px rgba(251,191,36,.45),0 8px 22px rgba(251,191,36,.6)}
.ga-let.x{background:radial-gradient(circle at 35% 30%,#FFE4E6,#FB7185);color:#fff}
.ga-hub{position:absolute;border-radius:50%;display:grid;place-items:center;z-index:11;background:radial-gradient(circle at 35% 30%,#FDE68A,#F59E0B);box-shadow:0 8px 20px rgba(0,0,0,.25);font-size:1.6rem;border:0}
.ga-line{position:absolute;left:0;top:0;width:100%;height:100%;z-index:11;pointer-events:none}
/* bubbles */
.ga-bub{position:absolute;left:0;top:0;z-index:8;border-radius:50%;display:grid;place-items:center;text-align:center;padding:10px;font-weight:900;line-height:1.1;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.45);
 background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,.35) 12%,transparent 30%),radial-gradient(circle at 70% 80%,hsla(var(--h),95%,70%,.55),hsla(var(--h),90%,55%,.25) 60%,hsla(var(--h),90%,60%,.6) 100%);
 border:2px solid rgba(255,255,255,.55);box-shadow:inset -8px -10px 25px hsla(var(--h),90%,40%,.35),0 10px 25px rgba(0,0,0,.15);will-change:transform;cursor:pointer}
.ga-bub.bad{background:radial-gradient(circle,#FB7185,#BE123C)!important}
/* meteors */
.ga-met{position:absolute;left:0;top:0;z-index:8;will-change:transform;cursor:pointer;pointer-events:auto}
.ga-met .rock{position:relative;padding:12px 16px;border-radius:44% 56% 48% 52%;background:radial-gradient(circle at 35% 30%,#FDBA74,#C2410C 60%,#7C2D12);box-shadow:0 0 0 3px rgba(255,255,255,.15),0 0 30px rgba(249,115,22,.7);font-weight:900;font-size:1.02rem;text-shadow:0 2px 4px rgba(0,0,0,.6);white-space:nowrap}
.ga-met .tail{position:absolute;left:50%;bottom:70%;width:26px;height:110px;transform:translateX(-50%);background:linear-gradient(0deg,rgba(253,186,116,.9),rgba(249,115,22,.35) 40%,transparent);filter:blur(5px);border-radius:50%;z-index:-1}
.ga-met.bad .rock{background:radial-gradient(circle,#FDA4AF,#9F1239)}
.ga-city{position:absolute;left:0;bottom:0;width:100%;height:120px;z-index:6;pointer-events:none}
.ga-base{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);z-index:9;font-size:2.4rem;filter:drop-shadow(0 0 12px #38BDF8)}
.ga-mprompt{bottom:92px;top:auto}
.ga-hearts{letter-spacing:2px}
/* flip */
.ga-board{position:absolute;inset:70px 14px 14px;z-index:8;display:grid;gap:10px;align-content:center;perspective:1000px}
.ga-fc{position:relative;border:0;padding:0;background:none;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.3,1.3,.5,1);min-height:clamp(78px,14vh,120px)}
.ga-fc.o{transform:rotateY(180deg)}.ga-fc .fa,.ga-fc .fb{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;padding:8px;text-align:center;font-weight:900}
.ga-fc .fa{background:repeating-linear-gradient(45deg,rgba(255,255,255,.12) 0 10px,rgba(255,255,255,.05) 10px 20px),linear-gradient(140deg,#F43F5E,#E3A72F);border:2px solid rgba(255,255,255,.4);font-size:2rem;box-shadow:0 8px 18px rgba(0,0,0,.25)}
.ga-fc .fb{transform:rotateY(180deg);background:#fff;color:#0B1F4D;border:3px solid #FDE68A;font-size:clamp(.78rem,1.7vw,1rem);line-height:1.2;box-shadow:0 8px 18px rgba(0,0,0,.2)}
.ga-fc .fb.w{font:800 clamp(1rem,2.4vw,1.35rem) var(--d);color:#7C3AED}.ga-fc .fb.e{font-size:2.4rem}
.ga-fc.m .fb{border-color:#4ADE80;background:linear-gradient(180deg,#fff,#DCFCE7);animation:gaWave .6s}
/* rocket */
.ga-rk{position:absolute;z-index:9;left:8%;bottom:40px;width:min(28%,170px);height:62%;}
.ga-rk .pad{position:absolute;bottom:0;left:-10%;right:-10%;height:16px;border-radius:8px;background:linear-gradient(180deg,#94A3B8,#475569)}
.ga-rk .ship{position:absolute;left:50%;bottom:16px;width:70%;transform:translateX(-50%);transition:transform 1.6s cubic-bezier(.6,0,.9,.4)}
.ga-rk .ship.go{transform:translate(-50%,-140vh)}
.ga-rk .ship.sh{animation:gaRumble .08s linear infinite}@keyframes gaRumble{50%{margin-left:2px}}
.ga-rk .flame{transform-origin:50% 0;transform:scaleY(var(--fl,.3));transition:transform .3s}
.ga-gauge{position:absolute;z-index:9;right:6%;bottom:40px;width:26px;height:55%;border-radius:14px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);overflow:hidden}
.ga-gauge i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(0deg,#F97316,#FACC15,#4ADE80);transition:height .4s cubic-bezier(.3,1.4,.5,1)}
.ga-rword{position:absolute;z-index:12;left:38%;right:12%;top:46%;display:flex;flex-direction:column;align-items:center;gap:16px}
.ga-tiles{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.ga-tile{border:0;width:54px;height:60px;border-radius:14px;font:900 1.6rem var(--b);text-transform:uppercase;color:#1E3A8A;background:linear-gradient(180deg,#fff,#BFDBFE);box-shadow:0 6px 0 #60A5FA,0 10px 18px rgba(0,0,0,.25);animation:gaBob 2.6s ease-in-out infinite;animation-delay:var(--dl)}
.ga-tile.used{opacity:.2;pointer-events:none}
/* dash */
.ga-dcard{position:absolute;z-index:10;left:50%;top:50%;width:min(86%,460px);transform:translate(-50%,-50%);background:#fff;color:#0B1F4D;border-radius:28px;padding:26px 22px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.35);transition:transform .35s cubic-bezier(.3,1.2,.5,1),opacity .35s}
.ga-dcard .w{font:800 clamp(1.8rem,5vw,2.6rem) var(--d);color:#7C3AED}.ga-dcard .eq{font-size:.8rem;letter-spacing:3px;font-weight:900;color:#94A3B8;margin:8px 0}.ga-dcard .mm{font-size:clamp(1.05rem,2.6vw,1.3rem);font-weight:800}
.ga-dcard.L{transform:translate(-160%,-40%) rotate(-25deg);opacity:0}.ga-dcard.R{transform:translate(60%,-40%) rotate(25deg);opacity:0}.ga-dcard.in{animation:gaCardIn .4s cubic-bezier(.2,1.6,.4,1)}@keyframes gaCardIn{from{transform:translate(-50%,-50%) scale(.4);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
.ga-tf{position:absolute;z-index:12;bottom:24px;left:0;right:0;display:flex;justify-content:center;gap:26px}
.ga-tf button{border:0;width:84px;height:84px;border-radius:50%;font-size:2.2rem;color:#fff;box-shadow:0 10px 25px rgba(0,0,0,.3);transition:transform .12s}
.ga-tf button:active{transform:scale(.9)}.ga-tf .no{background:linear-gradient(180deg,#FB7185,#E11D48)}.ga-tf .yes{background:linear-gradient(180deg,#4ADE80,#16A34A)}
.ga-streak{position:absolute;z-index:12;top:64px;left:50%;transform:translateX(-50%);font-weight:900;font-size:1.1rem;text-shadow:0 2px 8px rgba(0,0,0,.4)}
/* quiz options */
.ga-qopts{position:absolute;z-index:12;left:0;right:0;margin:0 auto;bottom:16px;width:min(94%,720px);display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ga-qo{border:0;border-radius:18px;padding:12px 14px;text-align:left;display:flex;gap:10px;align-items:center;font-weight:800;font-size:clamp(.88rem,2.2vw,1.05rem);color:#0B1F4D;background:linear-gradient(180deg,#fff,#E0ECFF);box-shadow:0 6px 0 #93C5FD,0 12px 22px rgba(0,0,0,.25);animation:gaPop .4s cubic-bezier(.2,1.6,.4,1) both;transition:transform .1s}
.ga-qo:active{transform:translateY(4px);box-shadow:0 2px 0 #93C5FD}.ga-qo span{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#1D4ED8;color:#fff;font-size:.85rem}
.ga-qo.ok{background:linear-gradient(180deg,#DCFCE7,#86EFAC);box-shadow:0 6px 0 #22C55E}.ga-qo.ok span{background:#16A34A}.ga-qo.no{background:linear-gradient(180deg,#FFE4E6,#FDA4AF);box-shadow:0 6px 0 #E11D48;animation:gaShake .4s}.ga-qo.no span{background:#E11D48}
.ga-qo:disabled{cursor:default}
@media(max-width:560px){.ga-qopts{grid-template-columns:1fr;gap:8px}.ga-qo{padding:10px 12px}}
/* race */
.ga-track{position:absolute;z-index:8;left:4%;right:4%;height:150px;display:flex;flex-direction:column;gap:12px}
.ga-track .lane{position:relative;flex:1;border-radius:16px;overflow:hidden;background:#334155;box-shadow:inset 0 0 0 3px rgba(255,255,255,.15)}
.ga-track .road{position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:repeating-linear-gradient(90deg,#FDE68A 0 40px,transparent 40px 80px);background-position-x:var(--roll,0)}
.ga-track .car{position:absolute;left:6px;top:50%;margin-top:-26px;font-size:46px;line-height:52px;transition:transform .6s cubic-bezier(.3,1.3,.5,1);filter:drop-shadow(0 6px 6px rgba(0,0,0,.4))}
.ga-track .car span{display:inline-block;transform:scaleX(-1)}.ga-track .car.boost span{animation:gaRumble .08s linear infinite}
.ga-track .nitro{position:absolute;right:100%;top:50%;width:0;height:10px;margin-top:-2px;border-radius:6px;background:linear-gradient(90deg,transparent,#F97316,#FDE68A);transition:width .2s}
.ga-track .car.boost .nitro{width:60px}
.ga-track .flag{position:absolute;right:-6px;top:50%;transform:translateY(-50%);font-size:34px}
/* tower */
.ga-tower{position:absolute;z-index:8;left:0;right:0;overflow:hidden}
.ga-tower .cam{position:absolute;inset:0;transition:transform .6s ease}
.ga-tower .cam.wob{animation:gaWob .7s}@keyframes gaWob{25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}
.ga-tower .ground{position:absolute;left:18%;right:18%;bottom:0;height:22px;border-radius:12px 12px 0 0;background:linear-gradient(180deg,#A3E635,#4D7C0F)}
.ga-tower .blk{position:absolute;height:32px;border-radius:9px;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 70%,#fff),var(--c));box-shadow:inset 0 -5px 0 rgba(0,0,0,.18),0 4px 8px rgba(0,0,0,.25);color:#fff;font-weight:900;font-size:.85rem;display:grid;place-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px;text-shadow:0 1px 2px rgba(0,0,0,.4);animation:gaDrop .55s cubic-bezier(.3,1.4,.6,1)}
@keyframes gaDrop{from{transform:translateY(-420px)}}
.ga-tower .blk.fall{transition:transform .9s ease-in,opacity .9s;transform:translate(160px,300px) rotate(70deg);opacity:0}
/* motion polish */
.ga-fly{position:absolute;left:0;top:0;z-index:22;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font:900 1.5rem var(--b);text-transform:uppercase;color:#7C2D12;background:radial-gradient(circle at 35% 30%,#FFF7D6,#FBBF24 70%);box-shadow:0 0 24px rgba(251,191,36,.9);pointer-events:none}
.ga-combo{position:absolute;z-index:24;left:50%;top:38%;font:900 clamp(1.8rem,6vw,3rem) var(--d);color:#FDE68A;text-shadow:0 4px 0 #B45309,0 10px 30px rgba(0,0,0,.45);pointer-events:none;white-space:nowrap;animation:gaCombo 1.1s cubic-bezier(.2,1.4,.4,1) forwards}
@keyframes gaCombo{0%{transform:translate(-50%,-50%) scale(.2) rotate(-14deg);opacity:0}25%{transform:translate(-50%,-50%) scale(1.15) rotate(4deg);opacity:1}45%{transform:translate(-50%,-50%) scale(1) rotate(-2deg)}80%{opacity:1}100%{transform:translate(-50%,-120%) scale(.9);opacity:0}}
.ga-flash{position:absolute;inset:0;z-index:19;pointer-events:none;background:radial-gradient(circle,rgba(255,237,180,.55),transparent 70%);animation:gaFlash .35s ease-out forwards}@keyframes gaFlash{to{opacity:0}}
.ga-intro .halo{position:relative;width:150px;height:150px;margin:0 auto 8px;display:grid;place-items:center}
.ga-intro .halo:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#FDE68A,#F472B6,#38BDF8,#4ADE80,#FDE68A);filter:blur(18px);opacity:.75;animation:gaSpin 4s linear infinite}
.ga-intro .halo:after{content:"";position:absolute;inset:12px;border-radius:50%;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.4);backdrop-filter:blur(6px)}
.ga-intro .halo .big{position:relative;z-index:1}@keyframes gaSpin{to{transform:rotate(360deg)}}
.ga-intro h2{animation:gaRise .6s .1s cubic-bezier(.2,1.2,.4,1) both}.ga-intro p{animation:gaRise .6s .2s cubic-bezier(.2,1.2,.4,1) both}.ga-intro .btn{animation:gaRise .6s .3s cubic-bezier(.2,1.2,.4,1) both,gaPulse 1.6s 1s ease-in-out infinite}
@keyframes gaRise{from{transform:translateY(24px);opacity:0}}@keyframes gaPulse{50%{box-shadow:0 0 0 12px rgba(253,230,138,.25),0 10px 24px rgba(227,167,47,.45)}}
.ga-cd{font:900 clamp(6rem,22vw,10rem) var(--d);color:#fff;text-shadow:0 8px 0 rgba(0,0,0,.2),0 0 40px rgba(255,255,255,.6);animation:gaCd .65s cubic-bezier(.2,1.6,.4,1) both}
.ga-cd.go{color:#FDE68A;text-shadow:0 8px 0 #B45309,0 0 60px rgba(253,230,138,.9)}@keyframes gaCd{0%{transform:scale(2.6);opacity:0;filter:blur(8px)}60%{transform:scale(.92);opacity:1;filter:blur(0)}100%{transform:scale(1)}}
.ga-stage{animation:gaStageIn .55s cubic-bezier(.2,1.1,.3,1) backwards}@keyframes gaStageIn{from{transform:scale(.94);opacity:0;filter:blur(6px)}}
.ga-card{transform-style:preserve-3d;will-change:transform}.ga-card .gi,.ga-card b{transform:translateZ(30px)}
.ga-rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);transform:scale(0);animation:gaRip .55s ease-out forwards;pointer-events:none}@keyframes gaRip{to{transform:scale(4);opacity:0}}
.ga-qo,.ga-tools button,.ga-tile,.ga-tf button,.ga-hud button{position:relative;overflow:hidden}
.ga-let{will-change:transform}.ga-let.u{animation:gaGlow 1.2s ease-in-out infinite}@keyframes gaGlow{50%{box-shadow:0 0 0 7px rgba(251,191,36,.25),0 8px 30px rgba(251,191,36,.9)}}
.ga-prompt{transition:box-shadow .3s}.ga-prompt.ga-pop{animation:gaPrompt .5s cubic-bezier(.2,1.4,.4,1)}@keyframes gaPrompt{from{transform:translateY(-16px) scale(.92);opacity:0;filter:blur(4px)}}
.ga-bub{transition:filter .2s}.ga-bub:hover{filter:brightness(1.15) drop-shadow(0 0 12px rgba(255,255,255,.7))}
.ga-met .rock{animation:gaRockGlow 1s ease-in-out infinite alternate}@keyframes gaRockGlow{to{box-shadow:0 0 0 3px rgba(255,255,255,.2),0 0 46px rgba(249,115,22,.95)}}
.ga-dcard{will-change:transform}
/* end */
.ga-end{position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(11,21,48,.55);backdrop-filter:blur(6px);animation:gaFade .3s}
@keyframes gaFade{from{opacity:0}}
.ga-endc{width:min(92%,520px);max-height:92%;overflow:auto;background:#fff;color:#0B1F4D;border-radius:30px;padding:24px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.45);animation:gaPop .5s cubic-bezier(.2,1.6,.4,1)}
.ga-endc h2{font:800 1.8rem var(--d)}.ga-stars{font-size:3rem;margin:6px 0}.ga-stars span{display:inline-block;animation:gaPop .5s cubic-bezier(.2,1.8,.4,1) both;filter:drop-shadow(0 4px 6px rgba(227,167,47,.5))}
.ga-stars span.off{filter:grayscale(1) opacity(.3)}
.ga-endc .sc{font:900 2.2rem var(--b);color:#7C3AED}.ga-endc .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}
.ga-learnt{text-align:left;margin-top:14px;border-top:1px solid #E2E8F0;padding-top:10px;font-size:.92rem}.ga-learnt div{padding:4px 0;border-bottom:1px dashed #E2E8F0}.ga-learnt b{color:#7C3AED}
.ga-learnt button{border:0;background:none;font-size:1rem;padding:0 4px}
.ga-intro{position:absolute;inset:0;z-index:25;display:grid;place-items:center;text-align:center;padding:20px}
.ga-intro .big{font-size:5rem;animation:gaBob 2s ease-in-out infinite}.ga-intro h2{font:800 clamp(2rem,6vw,3rem) var(--d)}.ga-intro p{max-width:460px;margin:8px auto 18px;opacity:.92;font-size:1.05rem}
.ga-cd{font:900 6rem var(--d);animation:gaPop .6s cubic-bezier(.2,1.6,.4,1)}
.ga-banner{display:flex;gap:14px;align-items:center;flex-wrap:wrap;border-radius:26px;padding:16px 18px;margin-top:16px;color:#fff;background:linear-gradient(135deg,#7C3AED,#DB2777 55%,#F97316);box-shadow:0 14px 30px -10px #7C3AED}
.ga-banner .t{flex:1;min-width:200px}.ga-banner b{font:800 1.25rem var(--d);display:block}.ga-banner small{opacity:.9}
.ga-banner .bs{display:flex;gap:8px;flex-wrap:wrap}.ga-banner .bs button{border:0;border-radius:999px;padding:9px 14px;font-weight:900;background:rgba(255,255,255,.2);color:#fff;border:1.5px solid rgba(255,255,255,.35)}
@media(max-width:700px){.ga-stage{position:fixed;inset:0;height:auto;min-height:0;border-radius:0;z-index:50}body.ga-on{overflow:hidden}}
@media(max-width:560px){.ga-rword{left:6%;right:6%;top:auto;bottom:90px}.ga-rk{left:4%;bottom:auto;top:180px;height:34%;width:30%}.ga-gauge{top:180px;bottom:auto;height:34%;right:8%}.ga-tile{width:46px;height:52px;font-size:1.35rem}}
`;
const sEl = document.createElement('style'); sEl.textContent = css; document.head.appendChild(sEl);

/* ---------------- particles, animated scenes, effects ---------------- */
const SCENE = {wheel: 'aurora', bubble: 'ocean', qbubble: 'ocean', meteor: 'space', qmeteor: 'space', rocket: 'space', flip: 'bokeh', dash: 'speed', qrace: 'sky', qtower: 'sky'};
function FX(cv, opt = {}) {
  const x = cv.getContext('2d'), P = [], R = [], TX = [], L = {};
  let W = 0, H = 0, T = 0; const dpr = Math.min(2, devicePixelRatio || 1);
  function size() {const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); build()}
  const rnd = (a, b) => a + Math.random() * (b - a);
  function build() {
    const sc = opt.scene; if (!sc) return; const k = RM ? .3 : 1;
    L.stars = Array.from({length: Math.round((sc === 'space' ? 150 : sc === 'aurora' ? 90 : 0) * k)}, () => ({x: rnd(0, W), y: rnd(0, H), z: Math.random() ** 2 * 3 + .3, a: rnd(0, 6.3)}));
    L.bub = Array.from({length: Math.round((sc === 'ocean' ? 45 : 0) * k)}, () => ({x: rnd(0, W), y: rnd(0, H), r: rnd(1.5, 6), v: rnd(20, 60), a: rnd(0, 6.3)}));
    L.weed = Array.from({length: sc === 'ocean' ? Math.ceil(W / 70) : 0}, (_, i) => ({x: i * 70 + rnd(0, 40), h: rnd(H * .12, H * .3), a: rnd(0, 6.3), w: rnd(6, 12)}));
    L.bok = Array.from({length: Math.round((sc === 'bokeh' ? 22 : 10) * k)}, () => ({x: rnd(0, W), y: rnd(0, H), r: rnd(15, 60), v: rnd(4, 16), a: rnd(0, 6.3), h: rnd(0, 360)}));
    L.cloud = Array.from({length: sc === 'sky' ? 7 : 0}, (_, i) => ({x: rnd(0, W), y: rnd(H * .05, H * .45), s: rnd(.6, 1.4), v: rnd(.3, 1)}));
    L.neb = sc === 'space' ? [{x: W * .25, y: H * .3, r: W * .45, c: '168,85,247'}, {x: W * .8, y: H * .65, r: W * .4, c: '236,72,153'}, {x: W * .5, y: H * .9, r: W * .5, c: '56,189,248'}] : [];
    L.shoot = null; L.lines = [];
  }
  size();
  function scene(dt) {
    const sc = opt.scene; if (!sc) return; T += dt; const sp = opt.speed ? opt.speed() : 1;
    if (sc === 'space' || sc === 'aurora') {
      for (const n of L.neb) {const g = x.createRadialGradient(n.x + Math.sin(T * .1) * 30, n.y, 0, n.x, n.y, n.r); g.addColorStop(0, `rgba(${n.c},.22)`); g.addColorStop(1, `rgba(${n.c},0)`); x.fillStyle = g; x.fillRect(0, 0, W, H)}
      if (sc === 'aurora') for (let k = 0; k < 3; k++) {
        x.beginPath(); x.moveTo(0, H); for (let px = 0; px <= W; px += 20) x.lineTo(px, H * (.25 + k * .12) + Math.sin(px / 140 + T * (.5 + k * .2) + k) * 40 + Math.sin(px / 60 - T * .7) * 12);
        x.lineTo(W, H); x.closePath(); const g = x.createLinearGradient(0, H * .15, 0, H * .8); g.addColorStop(0, ['rgba(74,222,128,.18)', 'rgba(168,85,247,.16)', 'rgba(56,189,248,.14)'][k]); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fill();
      }
      for (const s of L.stars) {s.y += s.z * 14 * dt * sp; if (s.y > H) {s.y = -2; s.x = rnd(0, W)} s.a += dt * 2.5; x.globalAlpha = .35 + .45 * Math.abs(Math.sin(s.a)); x.fillStyle = '#fff'; x.beginPath(); x.arc(s.x, s.y, s.z * .7, 0, 6.283); x.fill()}
      x.globalAlpha = 1;
      if (!RM && !L.shoot && Math.random() < dt * .35) L.shoot = {x: rnd(W * .2, W), y: rnd(0, H * .4), l: 1};
      if (L.shoot) {const s = L.shoot; s.x -= 700 * dt; s.y += 260 * dt; s.l -= dt * 1.4; if (s.l <= 0) L.shoot = null; else {const g = x.createLinearGradient(s.x, s.y, s.x + 140, s.y - 52); g.addColorStop(0, `rgba(255,255,255,${s.l})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.strokeStyle = g; x.lineWidth = 2.5; x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x + 140, s.y - 52); x.stroke()}}
    }
    if (sc === 'ocean') {
      x.save(); x.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 6; k++) {const cx = W * (k + .5) / 6 + Math.sin(T * .3 + k) * 40, a = Math.sin(T * .25 + k * 1.7) * .12, w = 40 + k % 3 * 25;
        x.save(); x.translate(cx, -20); x.rotate(a); const g = x.createLinearGradient(0, 0, 0, H * .9); g.addColorStop(0, 'rgba(186,230,253,.16)'); g.addColorStop(1, 'rgba(186,230,253,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(-w * .3, 0); x.lineTo(w * .3, 0); x.lineTo(w, H); x.lineTo(-w, H); x.closePath(); x.fill(); x.restore()}
      x.restore();
      x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; for (let k = 0; k < 3; k++) {x.beginPath(); for (let px = 0; px <= W; px += 16) x.lineTo(px, 14 + k * 9 + Math.sin(px / 50 + T * 2 + k) * 4); x.stroke()}
      for (const b of L.bub) {b.y -= b.v * dt; b.a += dt * 2; if (b.y < -10) {b.y = H + 10; b.x = rnd(0, W)} x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 1.2; x.beginPath(); x.arc(b.x + Math.sin(b.a) * 6, b.y, b.r, 0, 6.283); x.stroke()}
      for (const s of L.weed) {x.beginPath(); x.moveTo(s.x, H); const sw = Math.sin(T * 1.1 + s.a) * 18; x.quadraticCurveTo(s.x + sw, H - s.h * .5, s.x + sw * 1.6, H - s.h); x.lineWidth = s.w; x.lineCap = 'round'; x.strokeStyle = 'rgba(6,78,59,.55)'; x.stroke()}
    }
    if (sc === 'bokeh' || sc === 'aurora') for (const o of L.bok) {o.y -= o.v * dt; o.a += dt; if (o.y < -o.r) {o.y = H + o.r; o.x = rnd(0, W)} const g = x.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r); g.addColorStop(0, `hsla(${sc === 'bokeh' ? o.h : 260},90%,80%,.18)`); g.addColorStop(1, 'hsla(0,0%,100%,0)'); x.fillStyle = g; x.beginPath(); x.arc(o.x + Math.sin(o.a) * 10, o.y, o.r, 0, 6.283); x.fill()}
    if (sc === 'speed') {
      const cx = W / 2, cy = H * .45; if (L.lines.length < (RM ? 10 : 46)) L.lines.push({a: rnd(0, 6.283), d: rnd(20, 120), v: rnd(300, 700)});
      x.lineCap = 'round'; for (const l of L.lines) {l.d += l.v * dt * sp; if (l.d > Math.max(W, H)) {l.d = rnd(10, 60); l.a = rnd(0, 6.283)} const len = 30 + l.d * .25 * sp, a = Math.min(.5, l.d / 600) * Math.min(1.6, sp);
        x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = 2 + l.d / 300; x.beginPath(); x.moveTo(cx + Math.cos(l.a) * l.d, cy + Math.sin(l.a) * l.d); x.lineTo(cx + Math.cos(l.a) * (l.d + len), cy + Math.sin(l.a) * (l.d + len)); x.stroke()}
    }
    if (sc === 'sky') {
      const g = x.createRadialGradient(W * .85, H * .12, 0, W * .85, H * .12, 120); g.addColorStop(0, 'rgba(255,241,170,.9)'); g.addColorStop(.25, 'rgba(255,214,102,.5)'); g.addColorStop(1, 'rgba(255,214,102,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (const c of L.cloud) {c.x -= c.v * 18 * dt * sp; if (c.x < -160) c.x = W + 160; x.fillStyle = 'rgba(255,255,255,.32)'; for (const [dx, dy, r] of [[0, 0, 26], [26, -12, 32], [58, 0, 26], [30, 8, 28]]) {x.beginPath(); x.arc(c.x + dx * c.s, c.y + dy * c.s, r * c.s, 0, 6.283); x.fill()}}
      [['rgba(255,255,255,.10)', .12, .55, 90], ['rgba(255,255,255,.16)', .3, .7, 60]].forEach(([col, v, base, amp], k) => {
        const off = T * v * 60 * sp; x.fillStyle = col; x.beginPath(); x.moveTo(0, H); for (let px = 0; px <= W + 20; px += 20) x.lineTo(px, H * base + Math.sin((px + off) / (180 - k * 50)) * amp * .5 + Math.sin((px + off) / 70) * 10); x.lineTo(W, H); x.closePath(); x.fill()});
    }
  }
  return {
    size, get W() {return W}, get H() {return H},
    burst(px, py, cols, n = 26, sp = 1) {
      if (RM) n = Math.min(n, 8);
      for (let i = 0; i < n; i++) {const a = Math.random() * 6.283, v = (Math.random() * 260 + 80) * sp;
        P.push({x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, l: 1, d: Math.random() * .8 + .6, c: cols[i % cols.length], s: Math.random() * 5 + 3, sh: Math.random() < .4 ? 1 : 0, r: Math.random() * 6, glow: i % 3 === 0})}
      if (!RM) R.push({x: px, y: py, r: 6, v: 260 * sp, l: 1, c: cols[0]});
    },
    ring(px, py, c = '#fff', v = 320) {R.push({x: px, y: py, r: 8, v, l: 1, c})},
    text(px, py, t, c = '#FDE68A', s = 28) {TX.push({x: px, y: py, t, c, s, l: 1})},
    confetti(n = 160) {
      if (RM) n = 30;
      const cols = ['#F43F5E', '#FACC15', '#4ADE80', '#38BDF8', '#A78BFA', '#FB923C', '#fff'];
      for (let i = 0; i < n; i++) P.push({x: Math.random() * W, y: -20 - Math.random() * H * .5, vx: (Math.random() - .5) * 120, vy: Math.random() * 120 + 120, l: 1, d: .25, c: cols[i % cols.length], s: Math.random() * 7 + 5, sh: 2, r: Math.random() * 6, g: 1})
    },
    step(dt) {
      x.clearRect(0, 0, W, H); scene(dt);
      for (let i = R.length - 1; i >= 0; i--) {const r = R[i]; r.l -= dt * 1.8; r.r += r.v * dt; if (r.l <= 0) {R.splice(i, 1); continue} x.globalAlpha = r.l * .8; x.strokeStyle = r.c; x.lineWidth = 2 + r.l * 6; x.beginPath(); x.arc(r.x, r.y, r.r, 0, 6.283); x.stroke()}
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.l -= dt * p.d; if (p.l <= 0 || p.y > H + 40) {P.splice(i, 1); continue}
        p.vy += (p.g ? 30 : 420) * dt; p.vx *= .99; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6;
        x.globalAlpha = Math.max(0, Math.min(1, p.l * 1.4)); x.fillStyle = p.c;
        if (p.glow && !RM) {const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s * 3); g.addColorStop(0, p.c); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.s * 3, 0, 6.283); x.fill(); x.fillStyle = p.c}
        if (p.sh === 2) {x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(p.r * 2)); x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore()}
        else if (p.sh === 1) {x.save(); x.translate(p.x, p.y); x.rotate(p.r); star(x, p.s); x.restore()}
        else {x.beginPath(); x.arc(p.x, p.y, p.s * p.l, 0, 6.283); x.fill()}
      }
      for (let i = TX.length - 1; i >= 0; i--) {const t = TX[i]; t.l -= dt * .9; t.y -= 55 * dt; if (t.l <= 0) {TX.splice(i, 1); continue}
        const sc = t.l > .85 ? 1 + (t.l - .85) * 4 : 1; x.globalAlpha = Math.min(1, t.l * 1.6); x.font = `900 ${t.s * sc}px Nunito,system-ui,sans-serif`; x.textAlign = 'center'; x.lineWidth = 5; x.strokeStyle = 'rgba(0,0,0,.35)'; x.strokeText(t.t, t.x, t.y); x.fillStyle = t.c; x.fillText(t.t, t.x, t.y)}
      x.globalAlpha = 1;
    }
  };
}
function star(x, s) {x.beginPath(); for (let i = 0; i < 10; i++) {const r = i % 2 ? s * .45 : s, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r)} x.closePath(); x.fill()}
function flash(me) {if (RM) return; const f = document.createElement('div'); f.className = 'ga-flash'; me.stage.appendChild(f); setTimeout(() => f.remove(), 350)}
function on(me, t, type, fn, o) {t.addEventListener(type, fn, o); (me.offs = me.offs || []).push(() => t.removeEventListener(type, fn, o))}
function cleanup(me) {(me.offs || []).forEach(f => f()); me.offs = []; me.tick = null; ['gbg', 'gfx'].forEach(id => {const c = me.stage.querySelector('#' + id); if (c) {c.width = 0; c.height = 0}})}
function shake(me, a = 12) {me.shk = Math.max(me.shk || 0, a)}
function comboFx(me, n) {if (n < 2) return; me.stage.querySelectorAll('.ga-combo').forEach(o => o.remove()); const e = document.createElement('div'); e.className = 'ga-combo'; e.textContent = n >= 5 ? `🔥 ON FIRE x${n}!` : `COMBO x${n}!`; me.stage.appendChild(e); setTimeout(() => e.remove(), 1100)}
function fly(me, from, toEl, ch, cb) {
  if (RM || !toEl) return cb(); const d = document.createElement('div'); d.className = 'ga-fly'; d.textContent = ch; me.stage.appendChild(d); const [tx, ty] = rel(me, toEl);
  const a = d.animate([{transform: `translate(${from[0]}px,${from[1]}px) translate(-50%,-50%) scale(1.2)`}, {transform: `translate(${(from[0] + tx) / 2}px,${Math.min(from[1], ty) - 70}px) translate(-50%,-50%) scale(1.6) rotate(14deg)`, offset: .5}, {transform: `translate(${tx}px,${ty}px) translate(-50%,-50%) scale(1)`}], {duration: 360, easing: 'cubic-bezier(.3,.7,.3,1)'});
  a.onfinish = () => {d.remove(); cb()};
}
function hitFx(me, x, y, ok, pts) {
  if (ok) {me.fx.ring(x, y, '#FDE68A'); if (pts) me.fx.text(x, y - 20, '+' + pts, '#FDE68A', 30)}
  else {me.fx.ring(x, y, '#FB7185', 220); me.fx.text(x, y - 20, '✗', '#FB7185', 34); shake(me, 9)}
}

/* ---------------- arcade view ---------------- */
const curPack = () => packById(st.gpack || (st.level && LV.includes(st.level) ? 'mix-' + st.level : 'mix-A1'));
const LVS = ['Kids', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
V.games = () => {
  const P = curPack(); const lv = S.glv || P.lv;
  const packs = PACKS.filter(p => p.lv === lv).sort((a, b) => (b.mix || 0) - (a.mix || 0));
  return topbar() + `<section class="hero ga-hero fade"><p style="font-weight:900;letter-spacing:2px;font-size:.8rem;opacity:.85">ENGLISH ACADEMY · PLAY & LEARN</p><h1>Word Games <i>Arcade</i> 🎮</h1>
<p>Every word in the Academy — ${TOTAL} words — is now a game. Choose your words, pick a game and play!</p></section>
<div class="card sec fade"><h2 style="font:800 1.3rem var(--d)">1 · Choose your words</h2><p class="sub">Now playing: <b>${P.ic} ${esc(P.t)}</b> (${P.lv} · ${P.items.length} words)</p>
<div class="ga-lv">${LVS.map(L => `<button class="${L === lv ? 'on' : ''}" onclick="S.glv='${L}';render()">${L === 'Kids' ? '🧸 Kids' : L + ' · ' + LVN[L]}</button>`).join('')}</div>
<div class="ga-packs">${packs.map(p => `<button class="${p.id === P.id ? 'on' : ''}" onclick="st.gpack='${p.id}';save();render()">${p.ic} ${esc(p.t)} <small>(${p.items.length})</small></button>`).join('')}</div>
<h2 style="font:800 1.3rem var(--d);margin-top:20px">2 · Pick a game</h2>
<div class="ga-grid">${GAMES.filter(g => !g.quiz).map(g => {const ok = g.ok(P), b = st.gbest[g.id + ':' + P.id];
  return `<button class="ga-card" style="--c1:${g.c1};--c2:${g.c2}" ${ok ? `onclick="EAG.play('${g.id}','${P.id}')"` : 'disabled title="Not enough suitable words in this set"'}>${b ? `<span class="best">🏆 ${b}</span>` : ''}<span class="gi">${g.ic}</span><b>${g.t}</b><small>${ok ? g.d : 'Pick another word set for this game.'}</small></button>`}).join('')}</div></div>
<div class="card sec fade"><h2 style="font:800 1.3rem var(--d)">📘 Grammar, reading & listening games</h2><p class="sub">Every practice quiz at this level can be played as Bubble Pop, Meteor Blast, Speed Race or Tower Builder. Pick one:</p>
<div class="ga-packs">${quizList(lv).map(([ic, t, fn, n]) => `<button onclick="${fn}">${ic} ${esc(t)}${n ? ` <small>(${n})</small>` : ''}</button>`).join('') || '<span class="sub">More coming soon.</span>'}</div></div>`;
};
function quizList(lv) {
  const out = [];
  if (lv === 'Kids') {out.push(['🎯', 'Picture Quiz', 'pgame()', 10], ['🎧', 'Listen & choose', 'sgame()', 10]); (K.stories || []).forEach((x, i) => out.push([x.ic || '📚', 'Story: ' + x.t, `squiz(${i})`, x.q.length])); return out}
  EA_G.filter(g => g.lv === lv).forEach(g => out.push(['📘', g.t, `practise('${g.id}')`, g.q.length]));
  (window.EA_READ || []).forEach((r, i) => r.lv === lv && out.push(['📖', 'Reading: ' + r.t, `rquiz(${i})`, r.q.length]));
  ((window.EA_LISTEN || {}).audio || []).forEach((a, i) => a.lv === lv && out.push(['🎧', 'Listening: ' + a.t, `audQuiz(${i})`, a.q.length]));
  if (lv === 'B1' && TN.idioms) out.push(['💡', 'Idioms quiz', "tquiz('idioms')", 10]);
  if (lv === 'B1' && TN.confusables) out.push(['🤔', 'Confusing words quiz', "tquiz('confuse')", 10]);
  return out;
}

/* ---------------- play view + engine ---------------- */
let G = null; // running game
V.gplay = () => {
  const g = GAMES.find(x => x.id === S.g) || GAMES[0];
  return topbar() + `<div class="ga-stage fade" id="gst" style="--g0:${g.g0 || shade(g.c1)};--g1:${g.c1};--g2:${g.c2}"><canvas class="ga-fx" id="gbg"></canvas><canvas class="ga-fx top" id="gfx"></canvas><div class="ga-prog"><i id="gprog" style="width:0"></i></div><div id="gin"></div></div>`;
};
function shade(c) {return {'#7C3AED': '#1E1150', '#0EA5E9': '#062A44', '#F97316': '#120A2A', '#F43F5E': '#3B0A1E', '#1D4ED8': '#070F2E', '#16A34A': '#052E1C'}[c] || '#0B1530'}

window.EAG = {
  play(gid, pid) {go('gplay', {g: gid, p: pid}); },
  quit() {const q = G && G.g.quiz; if (G) G.dead = 1; go(q && QP ? 'qpick' : 'games')},
  state: () => G
};

function hud(extra) {
  return `<div class="ga-hud"><button onclick="EAG.quit()" title="Exit">✕</button><span class="pill" id="gsc">⭐ 0</span>${extra || ''}<span class="sp"></span><button onclick="st.gmute=!st.gmute;save();this.textContent=st.gmute?'🔇':'🔊'" title="Sound">${st.gmute ? '🔇' : '🔊'}</button></div>`;
}

function start() {
  const stage = document.getElementById('gst'); if (!stage) return;
  if (G) G.dead = 1;
  const g = GAMES.find(x => x.id === S.g) || GAMES[0], pack = packById(S.p || st.gpack);
  const bg = FX(document.getElementById('gbg'), {scene: SCENE[g.id] || 'bokeh', speed: () => (G && G.spd) || 1}), fx = FX(document.getElementById('gfx'));
  G = {g, pack, stage, bg, fx, score: 0, right: 0, wrong: 0, learnt: [], dead: 0, tick: null, el: document.getElementById('gin')};
  const me = G; let last = performance.now();
  function loop(t) {
    if (me.dead || !document.body.contains(stage)) {me.dead = 1; cleanup(me); return}
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    bg.step(dt); fx.step(dt); if (me.tick) me.tick(dt, t / 1000);
    if (me.shk > .3 && !RM) {me.shk *= Math.pow(.004, dt); stage.style.transform = `translate(${(Math.random() - .5) * me.shk}px,${(Math.random() - .5) * me.shk}px)`} else if (me.shk) {me.shk = 0; stage.style.transform = ''}
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  on(me, window, 'resize', () => {if (!me.dead) {bg.size(); fx.size(); me.onResize && me.onResize()}});
  // intro + countdown
  me.el.innerHTML = `<div class="ga-intro"><div><div class="halo"><div class="big">${g.ic}</div></div><h2>${g.t}</h2><p>${g.d}</p><p style="font-size:.9rem;opacity:.8">Words: ${pack.ic} ${esc(pack.t)}</p><button class="btn gold" id="ggo">▶ Play</button></div></div>`;
  document.getElementById('ggo').onclick = () => {
    tone(1, .01); // unlock audio
    let n = 3; const cd = () => {
      if (me.dead) return;
      if (n === -1) {RUN[g.id](me); return}
      me.el.innerHTML = `<div class="ga-intro"><div class="ga-cd ${n ? '' : 'go'}">${n || 'GO!'}</div></div>`;
      me.fx.ring(stage.clientWidth / 2, stage.clientHeight / 2, n ? '#fff' : '#FDE68A', n ? 380 : 620); if (!n) {me.fx.burst(stage.clientWidth / 2, stage.clientHeight / 2, ['#FDE68A', '#fff', '#F472B6', '#38BDF8'], 40, 1.4); tone(988, .25, 'triangle', .16)} else tone(523, .12, 'triangle', .14);
      n--; setTimeout(cd, RM ? 250 : n < 0 ? 450 : 650);
    };
    cd();
  };
}
const _render = render;
render = function () {_render.apply(this, arguments); document.body.classList.toggle('ga-on', S.v === 'gplay'); if (S.v === 'gplay') start(); else if (G) G.dead = 1};

function setScore(me, add) {me.score = Math.max(0, me.score + add); const e = document.getElementById('gsc'); if (e && add) {const [px, py] = rel(me, e); me.fx.text(px + 30, py + 44, (add > 0 ? '+' : '') + add, add > 0 ? '#FDE68A' : '#FB7185', add > 0 ? 26 : 22)} if (e) {e.textContent = '⭐ ' + me.score; e.classList.remove('ga-pop'); void e.offsetWidth; e.classList.add('ga-pop')}}
function prog(f) {const e = document.getElementById('gprog'); if (e) e.style.width = Math.min(100, f * 100) + '%'}
function rel(me, el) {const a = me.stage.getBoundingClientRect(), b = el.getBoundingClientRect(); return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2]}
function pick(arr, n) {return shuf(arr).slice(0, n)}
function promptHTML(it, label = 'MEANING') {
  if (it.emo) return `<div class="lab">WHAT IS THIS?</div><div class="emo">${it.emo}</div>`;
  return `<div class="lab">${label}</div><div class="m">${esc(it.h)}</div>${it.hi && st.ghi !== 0 ? `<span class="hi">हिन्दी: ${esc(it.hi)}</span>` : ''}`;
}
function learn(me, it) {if (!me.learnt.find(x => x.w === it.w)) me.learnt.push(it)}

function finish(me, stars, title) {
  if (me.dead) return; me.tick = null;
  const key = me.g.id + ':' + (me.key || me.pack.id), best = Math.max(st.gbest[key] || 0, me.score); const nb = me.score > (st.gbest[key] || 0) && me.score > 0;
  st.gbest[key] = best; st.xp += Math.round(me.score / 25); st.done['game_' + me.g.id] = (st.done['game_' + me.g.id] || 0) + 1; save();
  if (stars > 0) {SFX.win(); me.fx.confetti()} else SFX.bad();
  const acc = me.right + me.wrong ? Math.round(100 * me.right / (me.right + me.wrong)) : 0;
  const end = document.createElement('div'); end.className = 'ga-end';
  end.innerHTML = `<div class="ga-endc"><h2>${title || (stars >= 3 ? 'Superstar! 🌟' : stars === 2 ? 'Great job! 🎉' : stars === 1 ? 'Good try! 👍' : 'Keep practising! 💪')}</h2>
<div class="ga-stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}" style="animation-delay:${i * .18}s">⭐</span>`).join('')}</div>
<div class="sc" id="gesc">0</div><p style="color:#55658A;font-weight:800">${nb ? '🏆 New best score!' : 'Best: ' + best} · Correct ${me.right} · Accuracy ${acc}%</p>
${me.extra || ''}<div class="row">${me.btns || `<button class="btn p" onclick="go('gplay',{g:'${me.g.id}',p:'${me.pack.id}'})">🔁 Play again</button><button class="btn gold" onclick="go('games')">🎮 Other games</button>`}</div>
${me.learnt.length ? `<div class="ga-learnt"><b style="color:#0B1F4D">Words in this round</b>${me.learnt.slice(-12).map(it => `<div><button onclick='say(${JSON.stringify(it.w)})' title="Listen">🔊</button><b>${esc(it.w)}</b> — ${it.emo ? it.emo : esc(it.h)}${it.ex ? `<br><small style="color:#55658A"><i>${esc(it.ex)}</i></small>` : ''}</div>`).join('')}</div>` : ''}</div>`;
  me.stage.appendChild(end); prog(1);
  const sc = end.querySelector('#gesc'), t0 = performance.now(), dur = RM ? 1 : 1100; (function up(t) {const k = Math.min(1, (t - t0) / dur); sc.textContent = Math.round(me.score * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(up)})(t0);
  end.querySelectorAll('.ga-stars span:not(.off)').forEach((el, i) => setTimeout(() => {if (!document.body.contains(el)) return; const [x, y] = rel(me, el); me.fx.burst(x, y, ['#FDE68A', '#FACC15', '#fff'], 24, .9); tone(660 + i * 180, .15, 'triangle', .12)}, 360 + i * 180));
}

const RUN = {};

/* ===== 1. WORD WHEEL ===== */
RUN.wheel = me => {
  const pool = pick(me.pack.items.filter(x => {const n = letters(x.w).length; return n >= 3 && n <= 11}), 8);
  let k = -1, it, L, used, pos, ang = 0, spd = .35, sel = [], need, mist = 0, hints = 0, drag = false, ptr = null, busy = false;
  me.el.innerHTML = hud(`<span class="pill" id="gwn"></span>`) + `<div class="ga-prompt ga-pop" id="gp" style="top:64px"></div><div class="ga-slots" id="gsl"></div>
<div class="ga-wheel" id="gwh"><div class="ga-ring" id="grg"></div></div><button class="ga-hub" id="ghub" title="Shuffle">🔀</button><svg class="ga-line" id="gln"><polyline fill="none" stroke="#FDE68A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85"/></svg>
<div class="ga-tools"><button id="gu">⌫ Undo</button><button id="gh">💡 Hint</button><button id="gsay">🔊 Hear it</button><button id="gsk">⏭ Skip</button></div>`;
  const wh = document.getElementById('gwh'), ring = document.getElementById('grg'), hub = document.getElementById('ghub'), line = document.querySelector('#gln polyline');
  let C = {x: 0, y: 0, R: 0, s: 50};
  function geom() {
    const W = me.stage.clientWidth, H = me.stage.clientHeight, n = L ? L.length : 6;
    const sl = document.getElementById('gsl'), top = sl.offsetTop + sl.offsetHeight;
    const D = Math.max(200, Math.min(W * .86, H - top - 90, 380));
    C.x = W / 2; C.y = top + 14 + D / 2; C.D = D;
    C.s = Math.min(68, Math.PI * D / (n * 1.25 + Math.PI)); C.R = D / 2 - C.s / 2 - 8;
    Object.assign(wh.style, {width: D + 'px', height: D + 'px', left: (C.x - D / 2) + 'px', top: (C.y - D / 2) + 'px'});
    const hs = Math.max(48, D * .2); Object.assign(hub.style, {width: hs + 'px', height: hs + 'px', left: (C.x - hs / 2) + 'px', top: (C.y - hs / 2) + 'px'});
    place();
  }
  function place() {
    [...ring.children].forEach((b, i) => {const a = pos[i] / L.length * 6.2832 - Math.PI / 2;
      Object.assign(b.style, {width: C.s + 'px', height: C.s + 'px', left: (C.D / 2 + Math.cos(a) * C.R - C.s / 2) + 'px', top: (C.D / 2 + Math.sin(a) * C.R - C.s / 2) + 'px'}); b.style.setProperty('--fs', (C.s * .55) + 'px')});
  }
  function centre(i) {const a = pos[i] / L.length * 6.2832 - Math.PI / 2 + ang; return [C.x + Math.cos(a) * C.R, C.y + Math.sin(a) * C.R]}
  function slotsHTML() {
    const s = Math.max(26, Math.min(52, (me.stage.clientWidth * .9) / (it.w.length + 1) - 6));
    let li = 0; return [...it.w].map(ch => /[a-z]/i.test(ch) ? `<div class="ga-slot" style="--s:${s}px" data-i="${li++}"></div>` : `<div class="ga-slot ${ch === ' ' ? 'gap' : 'dash'}" style="--s:${s}px">${ch === ' ' ? '' : esc(ch)}</div>`).join('');
  }
  function next() {
    k++; prog(k / pool.length); if (k >= pool.length) return finish(me, mist + hints <= 2 ? 3 : mist + hints <= 7 ? 2 : 1);
    it = pool[k]; L = letters(it.w).toLowerCase().split(''); used = L.map(() => 0); sel = []; need = 0; busy = false;
    pos = shuf(L.map((_, i) => i)); if (L.join('') === pos.map(i => L[i]).join('') && L.length > 2) pos.push(pos.shift());
    document.getElementById('gwn').textContent = `Word ${k + 1} / ${pool.length}`;
    const gp = document.getElementById('gp'); gp.innerHTML = promptHTML(it); gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop');
    const sl = document.getElementById('gsl'); sl.className = 'ga-slots'; sl.innerHTML = slotsHTML(); sl.style.top = (gp.offsetTop + gp.offsetHeight + 12) + 'px';
    ring.innerHTML = L.map((c, i) => `<div class="ga-let ga-pop" data-i="${i}" style="animation-delay:${i * 40}ms">${c}</div>`).join('');
    spd = 2.5; geom(); line.setAttribute('points', '');
  }
  function fill(slot, ch) {const e = document.querySelector(`#gsl .ga-slot[data-i="${slot}"]`); if (e) {e.textContent = ch; e.classList.add('f')}}
  function tryLetter(i) {
    if (busy || used[i]) return false;
    const el = ring.children[i];
    if (L[i] === L[need]) {
      used[i] = 1; sel.push(i); el.classList.add('u'); {const slot = need, ch = L[i]; fly(me, centre(i), document.querySelector(`#gsl .ga-slot[data-i="${slot}"]`), ch, () => fill(slot, ch))} need++; SFX.tap(); tone(520 + need * 60, .06, 'triangle', .08);
      const [px, py] = centre(i); me.fx.burst(px, py, ['#FDE68A', '#fff', '#F9A8D4'], 8, .5);
      if (need === L.length) {busy = true; setTimeout(() => !me.dead && win(), RM ? 0 : 400)} return true;
    }
    el.classList.add('x', 'ga-shake'); me.wstreak = 0; mist++; me.wrong++; SFX.bad(); setTimeout(() => el.classList.remove('x', 'ga-shake'), 400); drag = false; return false;
  }
  function win() {
    drag = false; me.right++; learn(me, it); {const W = me.stage.clientWidth; me.fx.ring(W / 2, document.getElementById('gsl').offsetTop + 30, '#86EFAC', 500); comboFx(me, ++me.wstreak || (me.wstreak = 1))} const pts = Math.max(30, 100 + L.length * 10 - hints * 0);
    setScore(me, pts); SFX.ok(); say(it.w);
    const sl = document.getElementById('gsl'); sl.classList.add('win'); [...sl.querySelectorAll('.ga-slot.f')].forEach((e, i) => {e.style.animationDelay = i * 60 + 'ms'; const [x, y] = rel(me, e); setTimeout(() => me.fx.burst(x, y, ['#4ADE80', '#FDE68A', '#fff', '#38BDF8'], 14), i * 60)});
    spd = 6; if (it.ex) {const gp = document.getElementById('gp'); gp.innerHTML = `<div class="lab">✅ ${esc(it.w.toUpperCase())}</div><div class="m" style="font-size:1rem"><i>${esc(it.ex)}</i></div>`}
    setTimeout(() => {if (!me.dead) next()}, it.ex ? 2300 : 1400);
  }
  function hint() {if (busy) return; const i = L.findIndex((c, j) => !used[j] && c === L[need]); if (i < 0) return; hints++; setScore(me, -25); ring.children[i].classList.add('ga-shake'); tryLetter(i)}
  function undo() {if (busy || !sel.length) return; const i = sel.pop(); used[i] = 0; need--; ring.children[i].classList.remove('u'); const e = document.querySelector(`#gsl .ga-slot[data-i="${need}"]`); if (e) {e.textContent = ''; e.classList.remove('f')}}
  function shuffle() {if (busy) return; SFX.pop(); spd = 14; const free = pos.filter((_, i) => !used[i]); const sh = shuf(free); let j = 0; pos = pos.map((p, i) => used[i] ? p : sh[j++]); place()}
  hub.onclick = shuffle;
  document.getElementById('gu').onclick = undo; document.getElementById('gh').onclick = hint;
  document.getElementById('gsay').onclick = () => {setScore(me, -10); say(it.w)};
  document.getElementById('gsk').onclick = () => {if (busy) return; mist += 2; learn(me, it); busy = true; L.forEach((c, i) => fill(i, c)); setTimeout(() => {if (!me.dead) next()}, 1100)};
  function near(px, py) {let b = -1, bd = 1e9; L.forEach((_, i) => {if (used[i]) return; const [x, y] = centre(i); const d = Math.hypot(px - x, py - y); if (d < bd) {bd = d; b = i}}); return bd < C.s * .62 ? b : -1}
  const xy = e => {const r = me.stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]};
  wh.addEventListener('pointerdown', e => {const [x, y] = xy(e); const i = near(x, y); if (i >= 0) {drag = true; ptr = [x, y]; tryLetter(i)} e.preventDefault()});
  me.stage.addEventListener('pointermove', e => {if (!drag) return; const p = xy(e); ptr = p; const i = near(p[0], p[1]); if (i >= 0) tryLetter(i)});
  on(me, window, 'pointerup', () => {drag = false; ptr = null});
  const kd = e => {if (me.dead) {removeEventListener('keydown', kd); return} if (/^[a-z]$/i.test(e.key)) {const i = L.findIndex((c, j) => !used[j] && c === e.key.toLowerCase() && c === L[need]); if (i >= 0) tryLetter(i); else {const j = L.findIndex((c, j2) => !used[j2] && c === e.key.toLowerCase()); if (j >= 0) tryLetter(j); else {mist++; SFX.bad()}}} else if (e.key === 'Backspace') undo(); else if (e.key === ' ') {e.preventDefault(); shuffle()}};
  on(me, window, 'keydown', kd);
  me.onResize = () => {if (!it) return; const gp = document.getElementById('gp'); document.getElementById('gsl').style.top = (gp.offsetTop + gp.offsetHeight + 12) + 'px'; geom()};
  me.tick = dt => {
    spd += (.35 - spd) * Math.min(1, dt * 1.6); if (!RM || spd > 1) ang += spd * dt * (RM ? 0 : 1);
    ring.style.transform = `rotate(${ang}rad)`; for (const b of ring.children) b.style.transform = `rotate(${-ang}rad)`;
    const pts = sel.filter((_, j) => j >= Math.max(0, sel.length - 12)).map(i => centre(i).join(','));
    if (drag && ptr && sel.length) pts.push(ptr.join(','));
    line.setAttribute('points', busy ? '' : pts.join(' '));
  };
  next();
};

/* ===== 2. BUBBLE POP ===== */
RUN.bubble = me => {
  const items = me.pack.items, T = 60; let left = T, cur, bubbles = [], combo = 0, n = 0, speed = 68;
  me.el.innerHTML = hud(`<span class="pill" id="gtm">⏱ ${T}</span><span class="pill" id="gcb"></span>`) + `<div class="ga-prompt" id="gp" style="top:62px"></div>`;
  const gp = document.getElementById('gp');
  function mk(it, i, cnt) {
    const W = me.stage.clientWidth, H = me.stage.clientHeight, len = it.w.length;
    const d = Math.max(78, Math.min(150, 46 + len * 9)) * (W < 500 ? .85 : 1), fs = Math.max(.8, Math.min(1.15, 9 / Math.sqrt(len + 4)));
    const b = document.createElement('div'); b.className = 'ga-bub'; b.style.cssText = `width:${d}px;height:${d}px;--h:${(i * 67 + n * 40) % 360};font-size:${fs}rem`; b.textContent = it.w;
    const lane = (W - d) / cnt; const o = {b, it, d, x: lane * i + Math.random() * Math.max(4, lane - d * .3), y: H - d * .35 + Math.random() * 90 + i * 28, vy: speed * (.85 + Math.random() * .4), ph: Math.random() * 6, f: .8 + Math.random()};
    b.onpointerdown = e => {e.preventDefault(); hit(o)}; me.stage.appendChild(b); bubbles.push(o);
  }
  function round() {
    bubbles.forEach(o => o.b.remove()); bubbles = [];
    cur = items[Math.floor(Math.random() * items.length)]; me.cur = cur;
    const others = pick(items.filter(x => x.w !== cur.w && x.h !== cur.h), me.stage.clientWidth < 500 ? 3 : 4);
    const set = shuf([cur, ...others]); set.forEach((it, i) => mk(it, i, set.length));
    gp.innerHTML = promptHTML(cur, 'POP THE WORD THAT MEANS'); gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop');
  }
  function hit(o) {
    if (me.dead || left <= 0) return; const [x, y] = [o.x + o.d / 2, o.y + o.d / 2];
    if (o.it.w === cur.w) {
      combo++; n++; me.right++; learn(me, cur); setScore(me, 100 + Math.min(combo - 1, 5) * 20); SFX.pop(); SFX.ok();
      me.fx.burst(x, y, ['#fff', '#BAE6FD', '#FDE68A', '#F9A8D4'], 34, 1.1); hitFx(me, x, y, 1); comboFx(me, combo); o.b.remove(); bubbles = bubbles.filter(z => z !== o);
      speed = Math.min(130, 68 + n * 4); document.getElementById('gcb').textContent = combo > 1 ? `🔥 x${combo}` : '';
      bubbles.forEach(z => {z.vy *= 2.4}); setTimeout(() => {if (!me.dead && left > 0) round()}, 380);
    } else {
      combo = 0; me.wrong++; setScore(me, -40); SFX.bad(); o.b.classList.add('bad', 'ga-shake'); document.getElementById('gcb').textContent = '';
      me.fx.burst(x, y, ['#FB7185', '#fff'], 14, .6); hitFx(me, x, y, 0); setTimeout(() => {o.b.classList.remove('bad', 'ga-shake')}, 450);
    }
  }
  me.tick = (dt, t) => {
    left -= dt; const e = document.getElementById('gtm'); if (e) e.textContent = '⏱ ' + Math.ceil(Math.max(0, left)); prog(1 - left / T);
    if (left <= 0) {bubbles.forEach(o => {me.fx.burst(o.x + o.d / 2, o.y + o.d / 2, ['#fff', '#BAE6FD'], 10); o.b.remove()}); bubbles = [];
      return finish(me, me.right >= 15 ? 3 : me.right >= 9 ? 2 : me.right >= 4 ? 1 : 0, "Time's up! ⏰")}
    const H = me.stage.clientHeight;
    for (const o of bubbles) {o.y -= o.vy * dt; if (o.y < -o.d) {o.y = H + Math.random() * 80; o.vy = speed * (.85 + Math.random() * .4)}
      const wx = RM ? 0 : Math.sin(t * o.f + o.ph) * 14, sc = 1 + (RM ? 0 : Math.sin(t * 2.2 + o.ph) * .03);
      o.b.style.transform = `translate(${o.x + wx}px,${o.y}px) scale(${sc},${2 - sc})`}
  };
  round();
};

/* ===== 3. WORD RAIN ===== */
RUN.meteor = me => {
  const items = me.pack.items, WAVES = 12; let wave = 0, lives = 3, cur, mets = [], vy = 42, lock = false;
  me.el.innerHTML = hud(`<span class="pill ga-hearts" id="glv"></span><span class="pill" id="gwv"></span>`) +
    `<svg class="ga-city" viewBox="0 0 400 120" preserveAspectRatio="none"><defs><linearGradient id="gcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3A8A"/><stop offset="1" stop-color="#0B1530"/></linearGradient></defs><path fill="url(#gcg)" d="M340 120V58h60v62zM0 120V70h20V50h18v20h14V35h22v35h10V58h16v12h18V40h12V25h14v15h12v30h20V52h22v18h14V45h18v25h16V60h22v10h18V38h16v32h18V55h20v65z"/><g fill="#FDE68A" opacity=".7">${Array.from({length: 26}, (_, i) => `<rect x="${(i * 53) % 390 + 6}" y="${60 + (i * 17) % 40}" width="3" height="4"/>`).join('')}</g></svg>
<div class="ga-base">🛸</div><div class="ga-prompt ga-mprompt" id="gp"></div><svg class="ga-line" id="gln"><line id="glz" stroke="#67E8F9" stroke-width="6" stroke-linecap="round" opacity="0"/></svg>`;
  const gp = document.getElementById('gp'), lz = document.getElementById('glz');
  const hearts = () => document.getElementById('glv').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
  function launch() {
    mets.forEach(m => m.el.remove()); mets = []; lock = false;
    if (lives <= 0) return finish(me, 0, 'Game over! ☄️');
    if (wave >= WAVES) return finish(me, lives === 3 ? 3 : lives === 2 ? 2 : 1, 'City saved! 🏙️');
    wave++; prog((wave - 1) / WAVES); document.getElementById('gwv').textContent = `Wave ${wave} / ${WAVES}`; hearts();
    cur = items[Math.floor(Math.random() * items.length)]; me.cur = cur;
    const cnt = wave > 6 && me.stage.clientWidth > 500 ? 4 : 3;
    const set = shuf([cur, ...pick(items.filter(x => x.w !== cur.w && x.h !== cur.h), cnt - 1)]);
    gp.innerHTML = promptHTML(cur, 'BLAST THE WORD THAT MEANS'); gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop');
    const W = me.stage.clientWidth;
    set.forEach((it, i) => {
      const el = document.createElement('div'); el.className = 'ga-met'; el.innerHTML = `<div class="tail"></div><div class="rock">${esc(it.w)}</div>`; me.stage.appendChild(el);
      const w = el.offsetWidth, lane = W / set.length;
      const m = {el, it, w, x: Math.max(6, Math.min(W - w - 6, lane * i + lane / 2 - w / 2 + (Math.random() - .5) * lane * .3)), y: -60 - Math.random() * 120 - i * 25, v: vy * (.85 + Math.random() * .35)};
      el.onpointerdown = e => {e.preventDefault(); shoot(m)}; mets.push(m);
    });
    vy = Math.min(95, vy + 4.5);
  }
  function laser(x, y) {const W = me.stage.clientWidth, H = me.stage.clientHeight; lz.setAttribute('x1', W / 2); lz.setAttribute('y1', H - 50); lz.setAttribute('x2', x); lz.setAttribute('y2', y); lz.style.transition = 'none'; lz.setAttribute('opacity', 1); requestAnimationFrame(() => {lz.style.transition = 'opacity .35s'; lz.setAttribute('opacity', 0)})}
  function shoot(m) {
    if (lock || me.dead) return; const x = m.x + m.w / 2, y = m.y + 20; laser(x, y);
    if (m.it.w === cur.w) {
      lock = true; me.right++; learn(me, cur); setScore(me, 100 + wave * 10); SFX.boom(); SFX.ok();
      me.fx.burst(x, y, ['#FDBA74', '#FACC15', '#fff', '#F97316', '#FB7185'], 46, 1.3); hitFx(me, x, y, 1); me.fx.ring(x, y, '#F97316', 520); shake(me, 6); flash(me); m.el.remove(); mets = mets.filter(z => z !== m);
      mets.forEach(o => o.v *= 3); setTimeout(() => !me.dead && launch(), 650);
    } else {
      me.wrong++; lives--; hearts(); SFX.bad(); m.el.classList.add('bad'); me.fx.burst(x, y, ['#FDA4AF', '#fff'], 18, .7); hitFx(me, x, y, 0); m.el.remove(); mets = mets.filter(z => z !== m);
      shake(me, 14);
      if (lives <= 0) {lock = true; setTimeout(() => !me.dead && launch(), 700)}
    }
  }
  me.tick = dt => {
    const G0 = me.stage.clientHeight - 110;
    for (const m of mets) {m.y += m.v * dt; m.el.style.transform = `translate(${m.x}px,${m.y}px)`;
      if (m.y > G0 && !lock) {
        if (m.it.w === cur.w) {lock = true; lives--; me.wrong++; learn(me, cur); hearts(); SFX.boom(); me.fx.burst(m.x + m.w / 2, G0 + 30, ['#F97316', '#FACC15', '#7C2D12', '#fff'], 50, 1.4);
          shake(me, 14);
          gp.innerHTML = `<div class="lab">IT WAS</div><div class="m"><b>${esc(cur.w)}</b></div>`; setTimeout(() => !me.dead && launch(), 1300)}
        else {m.el.remove(); mets = mets.filter(z => z !== m)}
        break;
      }
    }
  };
  launch();
};

/* ===== 4. FLIP & MATCH ===== */
RUN.flip = me => {
  const narrow = me.stage.clientWidth < 560, N = narrow ? 5 : 6, set = pick(me.pack.items, N);
  const cards = shuf(set.flatMap((it, i) => [{i, t: 'w', it}, {i, t: 'm', it}]));
  let open = [], matched = 0, moves = 0, time = 0, lock = false;
  me.el.innerHTML = hud(`<span class="pill" id="gmv">👆 0 moves</span><span class="pill" id="gtm">⏱ 0</span>`) +
    `<div class="ga-board" style="grid-template-columns:repeat(${narrow ? 2 : 4},1fr);${narrow ? 'inset:64px 10px 10px' : ''}">${cards.map((c, j) => `<button class="ga-fc" data-j="${j}" data-p="${c.i}"><div class="fa">❓</div><div class="fb ${c.t === 'w' ? 'w' : c.it.emo ? 'e' : ''}">${c.t === 'w' ? esc(c.it.w) : c.it.emo ? c.it.emo : esc(c.it.h)}</div></button>`).join('')}</div>`;
  const els = [...me.stage.querySelectorAll('.ga-fc')];
  els.forEach((el, j) => {el.style.animation = `gaPop .4s ${j * 40}ms cubic-bezier(.2,1.6,.4,1) both`; el.onclick = () => flipc(j)});
  function flipc(j) {
    if (lock || open.includes(j) || els[j].classList.contains('m')) return;
    els[j].classList.add('o'); SFX.tap(); open.push(j); if (cards[j].t === 'w') say(cards[j].it.w);
    if (open.length === 2) {
      moves++; document.getElementById('gmv').textContent = `👆 ${moves} moves`; const [a, b] = open;
      if (cards[a].i === cards[b].i) {
        matched++; me.right++; learn(me, cards[a].it); setScore(me, 150); open = [];
        setTimeout(() => {[a, b].forEach(q => {els[q].classList.add('m'); const [x, y] = rel(me, els[q]); me.fx.burst(x, y, ['#4ADE80', '#FDE68A', '#fff'], 22); me.fx.ring(x, y, '#4ADE80')}); SFX.ok();
          prog(matched / N); if (matched === N) {setScore(me, Math.max(0, 600 - Math.round(time) * 5 - Math.max(0, moves - N) * 20)); setTimeout(() => finish(me, moves <= N + 3 ? 3 : moves <= N * 2 ? 2 : 1), 700)}}, 350);
      } else {
        lock = true; me.wrong++; setTimeout(() => {SFX.bad(); [a, b].forEach(q => els[q].classList.add('ga-shake'))}, 450);
        setTimeout(() => {[a, b].forEach(q => els[q].classList.remove('o', 'ga-shake')); open = []; lock = false}, 1000);
      }
    }
  }
  me.tick = dt => {time += dt; const e = document.getElementById('gtm'); if (e) e.textContent = '⏱ ' + Math.floor(time)};
};

/* ===== 5. LETTER ROCKET ===== */
RUN.rocket = me => {
  const pool = pick(me.pack.items.filter(x => {const n = letters(x.w).length; return n >= 3 && n <= 14}), 8);
  let k = -1, it, hid = [], need = 0, mist = 0, busy = false;
  const ship = `<svg viewBox="0 0 100 220" width="100%"><defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#CBD5E1"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#94A3B8"/></linearGradient><radialGradient id="rf" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#FEF08A"/><stop offset=".45" stop-color="#F97316"/><stop offset="1" stop-color="#DC2626" stop-opacity="0"/></radialGradient></defs>
<g class="flame" style="transform-box:fill-box"><path d="M38 168 Q50 240 62 168 Z" fill="url(#rf)"/><path d="M44 168 Q50 205 56 168 Z" fill="#FEF9C3"/></g>
<path d="M50 8 C72 30 76 70 74 120 L74 160 L26 160 L26 120 C24 70 28 30 50 8Z" fill="url(#rb)" stroke="#64748B" stroke-width="2"/><path d="M50 8 C60 18 66 30 69 44 L31 44 C34 30 40 18 50 8Z" fill="#E11D48"/>
<circle cx="50" cy="82" r="14" fill="#0EA5E9" stroke="#334155" stroke-width="4"/><circle cx="45" cy="77" r="4" fill="#fff" opacity=".8"/>
<path d="M26 120 L6 160 L6 172 L26 160Z" fill="#E11D48"/><path d="M74 120 L94 160 L94 172 L74 160Z" fill="#E11D48"/><rect x="38" y="160" width="24" height="10" rx="3" fill="#475569"/></svg>`;
  me.el.innerHTML = hud(`<span class="pill" id="gwn"></span>`) + `<div class="ga-prompt ga-pop" id="gp" style="top:64px"></div>
<div class="ga-rk"><div class="ship" id="gship">${ship}</div><div class="pad"></div></div><div class="ga-gauge"><i id="gfu" style="height:0"></i></div>
<div class="ga-rword"><div class="ga-slots" id="gsl" style="position:static;transform:none;width:100%"></div><div class="ga-tiles" id="gti"></div></div>
<div class="ga-tools"><button id="gh">💡 Hint</button><button id="gsay">🔊 Hear it</button></div>`;
  const shipEl = document.getElementById('gship'), fl = shipEl.querySelector('.flame');
  function next() {
    k++; prog(k / pool.length); document.getElementById('gfu').style.height = '0';
    if (k >= pool.length) return finish(me, mist <= 2 ? 3 : mist <= 6 ? 2 : 1, 'Mission complete! 🚀');
    it = pool[k]; busy = false; const L = letters(it.w).toLowerCase().split('');
    const nh = Math.max(1, Math.min(4, Math.round(L.length / 3))); const idx = shuf(L.map((_, i) => i)).slice(0, nh).sort((a, b) => a - b); hid = idx; need = 0;
    document.getElementById('gwn').textContent = `Rocket ${k + 1} / ${pool.length}`;
    const gp = document.getElementById('gp'); gp.innerHTML = promptHTML(it); gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop');
    const s = Math.max(26, Math.min(48, (me.stage.clientWidth * (me.stage.clientWidth < 560 ? .88 : .5)) / (it.w.length + 1) - 6)); let li = 0;
    document.getElementById('gsl').innerHTML = [...it.w].map(ch => {if (!/[a-z]/i.test(ch)) return `<div class="ga-slot ${ch === ' ' ? 'gap' : 'dash'}" style="--s:${s}px">${ch === ' ' ? '' : esc(ch)}</div>`; const i = li++; const h = idx.includes(i);
      return `<div class="ga-slot ${h ? '' : 'f'}" style="--s:${s}px;${h ? 'border-style:dashed;border-color:#FDE68A' : ''}" data-i="${i}">${h ? '' : esc(ch)}</div>`}).join('');
    const abc = 'abcdefghijklmnopqrstuvwxyz'; const dec = pick([...abc].filter(c => !idx.some(i => L[i] === c)), 3);
    const tiles = shuf([...idx.map(i => L[i]), ...dec]);
    document.getElementById('gti').innerHTML = tiles.map((c, j) => `<button class="ga-tile" style="--dl:${j * .17}s" data-c="${c}">${c}</button>`).join('');
    document.querySelectorAll('#gti .ga-tile').forEach(b => b.onclick = () => tap(b));
    fl.style.setProperty('--fl', .3); shipEl.className = 'ship'; shipEl.style.transition = 'none'; shipEl.style.transform = 'translate(-50%,40vh)';
    requestAnimationFrame(() => requestAnimationFrame(() => {shipEl.style.transition = 'transform .8s cubic-bezier(.2,1.2,.4,1)'; shipEl.style.transform = ''}));
  }
  function tap(b) {
    if (busy) return; const L = letters(it.w).toLowerCase(), want = L[hid[need]];
    if (b.dataset.c === want) {
      b.classList.add('used'); const e = document.querySelector(`#gsl .ga-slot[data-i="${hid[need]}"]`); e.textContent = want; e.classList.add('f'); e.style.borderStyle = 'solid';
      const [x, y] = rel(me, e); me.fx.burst(x, y, ['#FDE68A', '#fff', '#4ADE80'], 14); need++; SFX.tap();
      document.getElementById('gfu').style.height = (need / hid.length * 100) + '%'; fl.style.setProperty('--fl', .3 + need / hid.length * .5);
      if (need === hid.length) liftoff();
    } else {mist++; me.wrong++; SFX.bad(); setScore(me, -20); b.classList.add('ga-shake'); setTimeout(() => b.classList.remove('ga-shake'), 400)}
  }
  function liftoff() {
    busy = true; me.right++; learn(me, it); setScore(me, 120); SFX.ok(); say(it.w);
    document.getElementById('gsl').classList.add('win');
    setTimeout(() => {if (me.dead) return; SFX.launch(); fl.style.setProperty('--fl', 1.4); shipEl.classList.add('sh'); shake(me, 8); me.spd = 6; setTimeout(() => {me.spd = 1}, 1800);
      const [x, y] = rel(me, shipEl); let n = 0; const iv = setInterval(() => {if (me.dead || n++ > 14) return clearInterval(iv); me.fx.burst(x, y + 80 - n * 10, ['#F97316', '#FACC15', '#94A3B8', '#fff'], 10, .5)}, 60);
      setTimeout(() => {shipEl.classList.remove('sh'); shipEl.style.transition = 'transform 1.4s cubic-bezier(.6,0,.9,.4)'; shipEl.style.transform = 'translate(-50%,-140vh)'}, 500)}, 600);
    setTimeout(() => {if (!me.dead) {document.getElementById('gsl').classList.remove('win'); next()}}, 2800);
  }
  document.getElementById('gh').onclick = () => {if (busy) return; const want = letters(it.w).toLowerCase()[hid[need]]; const b = [...document.querySelectorAll('#gti .ga-tile:not(.used)')].find(t => t.dataset.c === want); if (b) {setScore(me, -30); mist++; tap(b)}};
  document.getElementById('gsay').onclick = () => {setScore(me, -10); say(it.w)};
  next();
};

/* ===== 6. TRUE OR FALSE DASH ===== */
RUN.dash = me => {
  const items = me.pack.items, T = 45; let left = T, cur, truth, streak = 0, busy = false, card;
  me.el.innerHTML = hud(`<span class="pill" id="gtm">⏱ ${T}</span>`) + `<div class="ga-streak" id="gstk"></div><div id="gcw"></div>
<div class="ga-tf"><button class="no" id="gno" title="False (←)">✘</button><button class="yes" id="gyes" title="True (→)">✔</button></div>`;
  function deal() {
    const it = items[Math.floor(Math.random() * items.length)]; truth = Math.random() < .5;
    const shown = truth ? it : items.filter(x => x.w !== it.w && x.h !== it.h)[Math.floor(Math.random() * (items.length - 1))] || it; if (shown === it) truth = true;
    cur = it; me.cur = it; me.truth = truth; const w = document.getElementById('gcw');
    w.innerHTML = `<div class="ga-dcard in" id="gdc"><div class="w">${esc(it.w)}</div><div class="eq">MEANS</div><div class="mm">${shown.emo ? `<span style="font-size:3rem">${shown.emo}</span>` : esc(shown.h)}</div></div>`;
    card = document.getElementById('gdc'); swipe(card);
  }
  function answer(yes) {
    if (busy || left <= 0) return; busy = true; const ok = yes === truth;
    card.classList.remove('in'); card.classList.add(yes ? 'R' : 'L');
    const [x, y] = rel(me, card);
    if (ok) {streak++; me.spd = 1 + Math.min(streak, 10) * .3; if (streak >= 3) comboFx(me, streak); me.right++; setScore(me, 50 + Math.min(streak, 10) * 10); SFX.ok(); me.fx.burst(x, y, ['#4ADE80', '#FDE68A', '#fff'], 20); learn(me, cur)}
    else {streak = 0; me.spd = 1; me.wrong++; setScore(me, -30); SFX.bad(); left -= 2; shake(me, 14); learn(me, cur)}
    document.getElementById('gstk').textContent = streak >= 3 ? `🔥 ${streak} in a row!` : '';
    setTimeout(() => {busy = false; if (!me.dead && left > 0) deal()}, 300);
  }
  function swipe(el) {
    let sx = null; el.onpointerdown = e => {sx = e.clientX; el.style.transition = 'none'; el.setPointerCapture(e.pointerId)};
    el.onpointermove = e => {if (sx === null) return; const dx = e.clientX - sx; el.style.transform = `translate(calc(-50% + ${dx}px),-50%) rotate(${dx / 18}deg)`};
    el.onpointerup = e => {if (sx === null) return; const dx = e.clientX - sx; sx = null; el.style.transition = ''; el.style.transform = ''; if (Math.abs(dx) > 70) answer(dx > 0)};
  }
  document.getElementById('gno').onclick = () => answer(false); document.getElementById('gyes').onclick = () => answer(true);
  const kd = e => {if (me.dead) {removeEventListener('keydown', kd); return} if (e.key === 'ArrowLeft') answer(false); if (e.key === 'ArrowRight') answer(true)}; on(me, window, 'keydown', kd);
  me.tick = dt => {left -= dt; const e = document.getElementById('gtm'); if (e) e.textContent = '⏱ ' + Math.ceil(Math.max(0, left)); prog(1 - left / T);
    if (left <= 0) {me.tick = null; finish(me, me.right >= 25 ? 3 : me.right >= 15 ? 2 : me.right >= 6 ? 1 : 0, "Time's up! ⏰")}};
  deal();
};

/* =====================================================================
   QUIZ GAMES — every multiple-choice practice in the Academy (grammar,
   reading, listening, stories, idioms, picture quiz…) can be played as a game.
   ===================================================================== */
const QGAMES = [
  {id: 'qbubble', ic: '🫧', t: 'Bubble Pop', d: 'The answers float up in bubbles. Pop the right one!', c1: '#0EA5E9', c2: '#14B8A6'},
  {id: 'qmeteor', ic: '☄️', t: 'Meteor Blast', d: 'Answers fall from space. Blast the right one before it lands.', c1: '#F97316', c2: '#DB2777'},
  {id: 'qrace', ic: '🏎️', t: 'Speed Race', d: 'Every right answer is a turbo boost. Beat the rival car to the finish!', c1: '#E11D48', c2: '#F59E0B'},
  {id: 'qtower', ic: '🧱', t: 'Tower Builder', d: 'Each right answer adds a block. Build the tallest tower you can!', c1: '#16A34A', c2: '#0EA5A4'}
];
GAMES.push(...QGAMES.map(g => ({...g, quiz: 1, ok: () => true})));
let QP = null; Object.defineProperty(window, "__qp", {get: () => QP, configurable: true});
const _startQuiz = startQuiz;
startQuiz = function (title, qs, onEnd, back) {
  if (title === 'Level Test' || window.__plainQuiz) {window.__plainQuiz = false; return _startQuiz(title, qs, onEnd, back)}
  QP = {title, qs, onEnd, back}; Q = {qs: [{o: [''], a: 0}]}; /* some quizzes read Q right after starting */ go('qpick');
};
V.qpick = () => {
  if (!QP) return V.games();
  return topbar() + `<section class="hero ga-hero fade"><p style="font-weight:900;letter-spacing:2px;font-size:.8rem;opacity:.85">PRACTICE · ${QP.qs.length} QUESTIONS</p><h1>${esc(QP.title)}</h1><p>How do you want to practise? Play it as a game, or take the normal quiz.</p></section>
<div class="card sec fade"><div class="ga-grid">${QGAMES.map(g => {const b = st.gbest[g.id + ':' + QP.title]; return `<button class="ga-card" style="--c1:${g.c1};--c2:${g.c2}" onclick="EAG.qplay('${g.id}')">${b ? `<span class="best">🏆 ${b}</span>` : ''}<span class="gi">${g.ic}</span><b>${g.t}</b><small>${g.d}</small></button>`}).join('')}
<button class="ga-card" style="--c1:#475569;--c2:#1D4ED8" onclick="EAG.plain()"><span class="gi">📝</span><b>Normal quiz</b><small>Answer one question at a time with explanations.</small></button></div>
${QP.back ? `<p style="margin-top:14px"><button class="btn g" onclick="${QP.back.replace(/"/g, '&quot;')}">← Back</button></p>` : ''}</div>`;
};
EAG.plain = () => {if (!QP) return; window.__plainQuiz = true; startQuiz(QP.title, QP.qs, QP.onEnd, QP.back)};
EAG.qplay = gid => {if (QP) go('gplay', {g: gid, quiz: 1})};
const qtext = q => String(q).replace(/_{3,}/g, '<span style="display:inline-block;min-width:60px;border-bottom:3px solid #FDE68A">&nbsp;</span>');
function qprep(qs) {
  return qs.map(q => {const idx = shuf(q.o.map((_, i) => i)); return {q: q.q, o: idx.map(i => q.o[i]), a: idx.indexOf(q.a), ex: q.ex || '', lv: q.lv}});
}
function qPrompt(me, q, label) {
  const gp = document.getElementById('gp');
  gp.innerHTML = `<div class="lab">${label} · ${me.qi + 1} / ${me.Q.length}</div><div class="m">${qtext(q.q)}</div>`;
  gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop');
  gp.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', e => e.stopPropagation()));
  const lb = gp.querySelector('button[onclick*="say("]'); if (lb) setTimeout(() => {if (!me.dead) lb.click()}, 450); /* listening questions: play the sound */
}
function qMark(me, q, first) {
  me.log.push({lv: q.lv, ok: first}); if (first) me.firstRight++; else me.review.push(q);
}
function qEnd(me, title) {
  if (me.ended) return; me.ended = 1;
  const n = me.Q.length, acc = n ? me.firstRight / n : 0;
  try {QP.onEnd && QP.onEnd({title: QP.title, qs: me.Q, right: me.firstRight, log: me.log})} catch (e) {}
  me.learnt = [];
  me.btns = `<button class="btn p" onclick="EAG.qplay('${me.g.id}')">🔁 Play again</button><button class="btn gold" onclick="go('qpick')">🎮 Other games</button>${QP.back ? `<button class="btn g" onclick="${QP.back.replace(/"/g, '&quot;')}">← Back</button>` : ''}`;
  me.extra = `<p style="font-weight:900;margin-top:6px">✅ ${me.firstRight} / ${n} right first time</p>` + (me.review.length ? `<div class="ga-learnt"><b style="color:#0B1F4D">Review these</b>${me.review.slice(0, 12).map(q => `<div>${qtext(q.q)}<br>✔ <b>${esc(q.o[q.a])}</b>${q.ex ? `<br><small style="color:#55658A">${esc(q.ex)}</small>` : ''}</div>`).join('')}</div>` : '');
  finish(me, acc >= .85 ? 3 : acc >= .6 ? 2 : acc >= .3 ? 1 : 0, title);
}
function qInit(me) {me.Q = qprep(QP.qs).slice(0, 25); me.qi = 0; me.firstRight = 0; me.log = []; me.review = []; me.key = QP.title}

/* ===== Quiz Bubble Pop ===== */
RUN.qbubble = me => {
  qInit(me); let bubbles = [], first = true, combo = 0, speed = 60, busy = false;
  me.el.innerHTML = hud(`<span class="pill" id="gcb"></span>`) + `<div class="ga-prompt" id="gp" style="top:62px"></div>`;
  function show() {
    bubbles.forEach(o => o.b.remove()); bubbles = []; busy = false; first = true; prog(me.qi / me.Q.length);
    if (me.qi >= me.Q.length) return qEnd(me);
    const q = me.Q[me.qi]; qPrompt(me, q, 'POP THE RIGHT ANSWER');
    const W = me.stage.clientWidth, H = me.stage.clientHeight, cnt = q.o.length;
    q.o.forEach((t, i) => {
      const len = t.length, d = Math.max(84, Math.min(W < 500 ? 150 : 190, 52 + len * 6.5)), fs = len > 26 ? .78 : len > 14 ? .9 : 1.1;
      const b = document.createElement('div'); b.className = 'ga-bub'; b.style.cssText = `width:${d}px;height:${d}px;--h:${(i * 83 + me.qi * 37) % 360};font-size:${fs}rem`; b.textContent = t;
      const lane = (W - d) / cnt; const o = {b, i, d, x: Math.max(0, lane * i + Math.random() * Math.max(4, lane - d * .3)), y: H - d * .3 + Math.random() * 80 + i * 30, vy: speed * (.85 + Math.random() * .35), ph: Math.random() * 6, f: .7 + Math.random()};
      b.onpointerdown = e => {e.preventDefault(); hit(o)}; me.stage.appendChild(b); bubbles.push(o);
    });
  }
  function hit(o) {
    if (busy || me.dead) return; const q = me.Q[me.qi], x = o.x + o.d / 2, y = o.y + o.d / 2;
    if (o.i === q.a) {
      busy = true; qMark(me, q, first); if (first) {combo++; me.right++; setScore(me, 100 + Math.min(combo - 1, 5) * 20)} else setScore(me, 30);
      SFX.pop(); SFX.ok(); me.fx.burst(x, y, ['#fff', '#BAE6FD', '#FDE68A', '#F9A8D4'], 36, 1.1); hitFx(me, x, y, 1); comboFx(me, combo); o.b.remove(); bubbles = bubbles.filter(z => z !== o);
      document.getElementById('gcb').textContent = combo > 1 ? `🔥 x${combo}` : ''; bubbles.forEach(z => z.vy *= 2.5); speed = Math.min(110, speed + 3);
      me.qi++; setTimeout(() => !me.dead && show(), 420);
    } else {
      if (first) {me.wrong++; first = false} combo = 0; setScore(me, -20); SFX.bad(); document.getElementById('gcb').textContent = '';
      o.b.classList.add('bad', 'ga-shake'); me.fx.burst(x, y, ['#FB7185', '#fff'], 16, .7); hitFx(me, x, y, 0); setTimeout(() => {o.b.remove(); bubbles = bubbles.filter(z => z !== o)}, 380);
    }
  }
  me.tick = (dt, t) => {
    const H = me.stage.clientHeight, top = (document.getElementById('gp') || {offsetTop: 0, offsetHeight: 0});
    const lim = top.offsetTop + top.offsetHeight - 10;
    for (const o of bubbles) {o.y -= o.vy * dt; if (o.y < lim - o.d) {o.y = H + Math.random() * 40}
      const wx = RM ? 0 : Math.sin(t * o.f + o.ph) * 12, sc = 1 + (RM ? 0 : Math.sin(t * 2.2 + o.ph) * .03);
      o.b.style.transform = `translate(${o.x + wx}px,${o.y}px) scale(${sc},${2 - sc})`}
  };
  show();
};

/* ===== Quiz Meteor Blast ===== */
RUN.qmeteor = me => {
  qInit(me); let lives = 5, mets = [], vy = 34, lock = false, first = true;
  me.el.innerHTML = hud(`<span class="pill ga-hearts" id="glv"></span>`) +
    `<svg class="ga-city" viewBox="0 0 400 120" preserveAspectRatio="none"><path fill="#13244F" d="M0 120V70h20V50h18v20h14V35h22v35h10V58h16v12h18V40h12V25h14v15h12v30h20V52h22v18h14V45h18v25h16V60h22v10h18V38h16v32h18V55h20v65zM340 120V58h60v62z"/></svg>
<div class="ga-base">🛸</div><div class="ga-prompt" id="gp" style="top:62px"></div><svg class="ga-line"><line id="glz" stroke="#67E8F9" stroke-width="6" stroke-linecap="round" opacity="0"/></svg>`;
  const lz = document.getElementById('glz');
  const hearts = () => document.getElementById('glv').textContent = '❤️'.repeat(lives) + '🖤'.repeat(5 - lives);
  function show() {
    mets.forEach(m => m.el.remove()); mets = []; lock = false; first = true; hearts(); prog(me.qi / me.Q.length);
    if (lives <= 0) return qEnd(me, 'Game over! ☄️');
    if (me.qi >= me.Q.length) return qEnd(me, 'Planet saved! 🌍');
    const q = me.Q[me.qi]; qPrompt(me, q, 'BLAST THE RIGHT ANSWER');
    const W = me.stage.clientWidth, gp = document.getElementById('gp'), y0 = gp.offsetTop + gp.offsetHeight;
    q.o.forEach((t, i) => {
      const el = document.createElement('div'); el.className = 'ga-met'; el.innerHTML = `<div class="tail"></div><div class="rock" style="white-space:normal;max-width:${Math.min(220, W / q.o.length + 40)}px;text-align:center">${esc(t)}</div>`; me.stage.appendChild(el);
      const w = el.offsetWidth, lane = W / q.o.length;
      const m = {el, i, w, x: Math.max(6, Math.min(W - w - 6, lane * i + lane / 2 - w / 2)), y: y0 - 40 - Math.random() * 90 - i * 18, v: vy * (.85 + Math.random() * .3)};
      el.onpointerdown = e => {e.preventDefault(); shoot(m)}; mets.push(m);
    });
  }
  function laser(x, y) {const W = me.stage.clientWidth, H = me.stage.clientHeight; lz.setAttribute('x1', W / 2); lz.setAttribute('y1', H - 50); lz.setAttribute('x2', x); lz.setAttribute('y2', y); lz.style.transition = 'none'; lz.setAttribute('opacity', 1); requestAnimationFrame(() => {lz.style.transition = 'opacity .35s'; lz.setAttribute('opacity', 0)})}
  function shoot(m) {
    if (lock || me.dead) return; const q = me.Q[me.qi], x = m.x + m.w / 2, y = m.y + 20; laser(x, y);
    if (m.i === q.a) {
      lock = true; qMark(me, q, first); if (first) me.right++; setScore(me, first ? 120 : 40); SFX.boom(); SFX.ok();
      me.fx.burst(x, y, ['#FDBA74', '#FACC15', '#fff', '#F97316', '#FB7185'], 46, 1.3); hitFx(me, x, y, 1); me.fx.ring(x, y, '#F97316', 520); shake(me, 6); flash(me); m.el.remove(); mets = mets.filter(z => z !== m);
      mets.forEach(o => o.v *= 3); me.qi++; vy = Math.min(70, vy + 2); setTimeout(() => !me.dead && show(), 650);
    } else {
      if (first) {me.wrong++; first = false} lives--; hearts(); SFX.bad(); me.fx.burst(x, y, ['#FDA4AF', '#fff'], 18, .7); hitFx(me, x, y, 0); m.el.remove(); mets = mets.filter(z => z !== m);
      shake(me, 14);
      if (lives <= 0) {lock = true; setTimeout(() => !me.dead && show(), 700)}
    }
  }
  me.tick = dt => {
    const G0 = me.stage.clientHeight - 110;
    for (const m of mets) {m.y += m.v * dt; m.el.style.transform = `translate(${m.x}px,${m.y}px)`;
      if (m.y > G0 && !lock) {
        const q = me.Q[me.qi];
        if (m.i === q.a) {lock = true; lives--; if (first) me.wrong++; qMark(me, q, false); hearts(); SFX.boom(); me.fx.burst(m.x + m.w / 2, G0 + 30, ['#F97316', '#FACC15', '#7C2D12', '#fff'], 50, 1.4);
          shake(me, 14);
          document.getElementById('gp').innerHTML = `<div class="lab">THE ANSWER WAS</div><div class="m"><b>${esc(q.o[q.a])}</b></div>${q.ex ? `<div style="font-size:.9rem;opacity:.9">${esc(q.ex)}</div>` : ''}`; me.qi++; setTimeout(() => !me.dead && show(), 2200)}
        else {m.el.remove(); mets = mets.filter(z => z !== m)}
        break;
      }
    }
  };
  show();
};

/* shared answer buttons for race and tower */
function qOpts(me, q, onPick) {
  const box = document.getElementById('gopt');
  box.innerHTML = q.o.map((t, i) => `<button class="ga-qo" data-i="${i}" style="animation-delay:${i * 60}ms"><span>${'ABCD'[i]}</span>${esc(t)}</button>`).join('');
  box.querySelectorAll('.ga-qo').forEach(b => b.onclick = () => onPick(+b.dataset.i, b));
}
function qReveal(me, q, pick) {
  document.querySelectorAll('#gopt .ga-qo').forEach(b => {const i = +b.dataset.i; b.disabled = true; if (i === q.a) b.classList.add('ok'); else if (i === pick) b.classList.add('no')});
}

/* ===== Speed Race ===== */
RUN.qrace = me => {
  qInit(me); const N = me.Q.length;
  const per = me.Q.reduce((a, q) => a + 6 + (String(q.q).replace(/<[^>]+>/g, '').length + q.o.join('').length) / 16, 0) / N;
  let you = 0, rival = 0, rivalT = per * N * 1.15, busy = false, boost = 0, roll = 0;
  me.el.innerHTML = hud(`<span class="pill" id="gpos"></span>`) + `<div class="ga-prompt" id="gp" style="top:62px"></div>
<div class="ga-track" id="gtr"><div class="lane"><div class="road"></div><div class="car you" id="cy"><span>🏎️</span><i class="nitro"></i></div></div><div class="lane"><div class="road"></div><div class="car riv" id="cr"><span>🚙</span></div></div><div class="flag">🏁</div></div>
<div class="ga-qopts" id="gopt"></div>`;
  const tr = document.getElementById('gtr'), cy = document.getElementById('cy'), cr = document.getElementById('cr');
  function layout() {const gp = document.getElementById('gp'); tr.style.top = (gp.offsetTop + gp.offsetHeight + 14) + 'px'}
  function pos() {const w = tr.clientWidth - 70; cy.style.transform = `translateX(${you * w}px)`; cr.style.transform = `translateX(${rival * w}px)`;
    document.getElementById('gpos').textContent = you >= rival ? '🥇 You lead!' : '🥈 Catch up!'}
  function show() {
    busy = false; prog(me.qi / N);
    if (me.qi >= N || you >= 1) return qEnd(me, you >= rival ? 'You won the race! 🏆' : 'So close! 🏁');
    const q = me.Q[me.qi]; qPrompt(me, q, 'ANSWER TO BOOST'); layout(); qOpts(me, q, pick);
  }
  function pick(i) {
    if (busy) return; busy = true; const q = me.Q[me.qi], ok = i === q.a; qReveal(me, q, i); qMark(me, q, ok);
    if (ok) {me.right++; you = Math.min(1, you + 1 / N); boost = 1.2; comboFx(me, ++me.rstk || (me.rstk = 1)); setScore(me, 100 + Math.round((you - rival) * 100)); SFX.ok(); tone(220, .5, 'sawtooth', .07, 700);
      const [x, y] = rel(me, cy); me.fx.burst(x - 20, y, ['#FDE68A', '#F97316', '#fff'], 22, .8)}
    else {me.rstk = 0; me.wrong++; SFX.bad(); shake(me, 10); cy.classList.add('ga-shake'); setTimeout(() => cy.classList.remove('ga-shake'), 400)}
    me.qi++; pos(); setTimeout(() => !me.dead && show(), ok ? 900 : 1900);
  }
  me.tick = dt => {
    if (rival < 1 && me.qi < N && you < 1) {rival = Math.min(1, rival + dt / rivalT); pos();
      if (rival >= 1 && !busy) {busy = true; SFX.bad(); setTimeout(() => !me.dead && qEnd(me, 'The rival won this time! 🚙'), 500)}}
    boost = Math.max(0, boost - dt); cy.classList.toggle('boost', boost > 0); me.spd = 1 + boost * 4;
    roll += dt * (90 + boost * 300); tr.style.setProperty('--roll', (-roll % 80) + 'px');
  };
  me.onResize = () => {layout(); pos()};
  show(); pos();
};

/* ===== Tower Builder ===== */
RUN.qtower = me => {
  qInit(me); const N = me.Q.length; let blocks = 0, busy = false, miss = 0;
  me.el.innerHTML = hud(`<span class="pill" id="ght">🧱 0</span>`) + `<div class="ga-prompt" id="gp" style="top:62px"></div>
<div class="ga-tower" id="gtw"><div class="cam" id="gcam"><div class="ground"></div></div></div><div class="ga-qopts" id="gopt"></div>`;
  const tw = document.getElementById('gtw'), cam = document.getElementById('gcam');
  const cols = ['#F43F5E', '#F97316', '#FACC15', '#22C55E', '#14B8A6', '#0EA5E9', '#6366F1', '#A855F7', '#EC4899'];
  function layout() {const gp = document.getElementById('gp'), op = document.getElementById('gopt'); tw.style.top = (gp.offsetTop + gp.offsetHeight + 8) + 'px'; tw.style.bottom = (me.stage.clientHeight - op.offsetTop + 8) + 'px'; cameraFix()}
  function cameraFix() {const h = tw.clientHeight, top = 22 + blocks * 34 + 40; cam.style.transform = `translateY(${Math.max(0, top - h)}px)`}
  function show() {
    busy = false; prog(me.qi / N);
    if (me.qi >= N) return qEnd(me, `Tower of ${blocks} blocks! 🏗️`);
    const q = me.Q[me.qi]; qPrompt(me, q, 'ANSWER TO BUILD'); qOpts(me, q, pick); layout();
  }
  function drop(label) {
    const b = document.createElement('div'); b.className = 'blk'; const w = 46 + Math.random() * 12, off = (Math.random() - .5) * 10;
    b.style.cssText = `--c:${cols[blocks % cols.length]};bottom:${22 + blocks * 34}px;width:${w}%;left:${50 - w / 2 + off}%`; b.textContent = label;
    cam.appendChild(b); blocks++; document.getElementById('ght').textContent = '🧱 ' + blocks; cameraFix();
    setTimeout(() => {const [x, y] = rel(me, b); me.fx.burst(x, y + 14, ['#fff', '#FDE68A', '#94A3B8'], 16, .6); shake(me, 5); tone(160, .12, 'triangle', .14)}, 520);
  }
  function pick(i) {
    if (busy) return; busy = true; const q = me.Q[me.qi], ok = i === q.a; qReveal(me, q, i); qMark(me, q, ok);
    if (ok) {me.right++; miss = 0; setScore(me, 100 + blocks * 5); SFX.ok(); drop(q.o[q.a])}
    else {me.wrong++; miss++; SFX.bad(); cam.classList.add('wob'); setTimeout(() => cam.classList.remove('wob'), 700);
      if (miss >= 3 && blocks > 0) {const last = cam.querySelector('.blk:last-of-type'); if (last) {last.classList.add('fall'); blocks--; document.getElementById('ght').textContent = '🧱 ' + blocks; SFX.boom(); setTimeout(() => last.remove(), 900)} miss = 0}}
    me.qi++; setTimeout(() => !me.dead && show(), ok ? 1000 : 2000);
  }
  me.onResize = layout;
  show();
};

/* ripple on game buttons, 3-D tilt on arcade cards */
document.addEventListener('pointerdown', e => {const b = e.target.closest && e.target.closest('.ga-qo,.ga-tools button,.ga-tile,.ga-tf button,.ga-hud button'); if (!b || RM) return; const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height); const d = document.createElement('span'); d.className = 'ga-rip'; d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; b.appendChild(d); setTimeout(() => d.remove(), 600)}, true);
document.addEventListener('pointermove', e => {const c = e.target.closest && e.target.closest('.ga-card'); if (!c || RM || e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(700px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg) translateY(-6px)`});
document.addEventListener('pointerout', e => {const c = e.target.closest && e.target.closest('.ga-card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''});

/* games2.js adds more games through this kit */
EAG.kit = {GAMES, RUN, SCENE, SFX, tone, FX, hud, setScore, prog, rel, pick, promptHTML, learn, finish, hitFx, shake, comboFx, flash, on, letters, star};

/* ---------------- entry points across the Academy ---------------- */
const NB = NAV.findIndex(n => n[0] === 'vocab'); NAV.splice(NB + 1, 0, ['games', '🎮 Games']);
MODS.splice(1, 0, ['games', '🎮', 'Word Games Arcade', 'Every word becomes a game — Word Wheel, Bubble Pop, Word Rain and more', '#F43F5E', () => `${TOTAL} words · ${GAMES.length} games`]);
BL.games = 'Play word games';
function banner(pid, txt) {
  const P = packById(pid);
  return `<div class="ga-banner fade"><div class="t"><b>🎮 Play these words!</b><small>${txt || esc(P.t) + ' · ' + P.items.length + ' words'}</small></div><div class="bs">${GAMES.filter(g => !g.quiz && g.ok(P)).map(g => `<button onclick="st.gpack='${pid}';save();EAG.play('${g.id}','${pid}')">${g.ic} ${g.t}</button>`).join('')}</div></div>`;
}
const _vset = V.vset; V.vset = () => _vset() + banner('v' + S.id);
if (V.wworld) {const _ww = V.wworld; V.wworld = () => _ww() + banner('k' + S.id)}
if (V.kids) {const _k = V.kids; V.kids = () => {const h = _k(); const i = h.indexOf('</section>'); return i < 0 ? h : h.slice(0, i + 10) + banner('mix-kids', 'All kids words · Word Wheel, Bubble Pop, Word Rain and more') + h.slice(i + 10)}}
if (V.vocab) {const _v = V.vocab; V.vocab = () => {const h = _v(); const i = h.indexOf('<div class="list"'); const P = curPack(); return i < 0 ? h : h.slice(0, i) + `<div class="ga-banner"><div class="t"><b>🎮 Word Games Arcade</b><small>Turn any word set into a game — spin the Word Wheel, pop bubbles, blast meteors!</small></div><div class="bs"><button onclick="go('games')">▶ Open the arcade</button></div></div><div style="height:12px"></div>` + h.slice(i)}}
if (V.tgames) {const _t = V.tgames; V.tgames = () => _t().replace('</div></div>', `<button class="kt" style="--c:#F43F5E" onclick="go('games')"><span>🎡</span>Word Games Arcade</button><button class="kt" style="--c:#7C3AED" onclick="st.gpack='idioms';save();EAG.play('bubble','idioms')"><span>🫧</span>Idiom Bubble Pop</button></div></div>`)}


/* route if the page was opened on #games */
const h = location.hash.slice(1).split('/')[0];
if (h === 'games' || h === 'gplay') {S = {v: 'games'}; render()} else if (S.v === 'home') render();
})();
