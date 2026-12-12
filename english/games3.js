/* English Academy — Word Games Arcade, part 3 (Saurabh Eduverse). Original code.
   Five 3D word games drawn live with WebGL, using Three.js (already in the site at games/vendor/three-r128):
   Word Racer 3D, Spell Stack Tower, Sentence Hoops, Letter Cubes 3D and Deep Sea Word Fishing.
   The card icons (img/g3-*.webp) were modelled and rendered in Blender. */
(function(){
'use strict';
if (!window.EAG || !EAG.kit) return;
const {GAMES, RUN, SCENE, SFX, tone, hud, setScore, prog, pick, promptHTML, learn, finish, shake, comboFx, on} = EAG.kit;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const THREE_SRC = '../games/vendor/three-r128/three.min.js';

/* ---------------- word helpers ---------------- */
const plain = (it, a, b) => {const w = String(it.w).trim(); return /^[a-z]+$/i.test(w) && w.length >= a && w.length <= b};
const uniq = arr => {const s = new Set(); return arr.filter(it => {const k = String(it.w).trim().toLowerCase(); if (s.has(k)) return false; s.add(k); return true})};
const words = (p, a, b) => uniq(p.items.filter(it => plain(it, a, b)));
const lw = it => String(it.w).trim().toLowerCase();
const foils = (list, it, n) => shuf(list.filter(x => lw(x) !== lw(it) && x.h !== it.h)).slice(0, n);
const hiOn = it => it.hi && st.ghi !== 0;

/* ---------------- the five new games ---------------- */
const ICON = n => `<img class="g3-ic" src="img/g3-${n}.webp?v=1" alt="" draggable="false">`;
const NEW = [
  {id: 'race3d', ic: ICON('race'), t: 'Word Racer 3D', d: 'Race your sports car down a sunset highway. Steer through the gate with the word that matches the meaning!', c1: '#F97316', c2: '#DB2777', g0: '#1B0B2E', ok: p => words(p, 2, 12).length >= 6},
  {id: 'stack', ic: ICON('stack'), t: 'Spell Stack Tower', d: 'A letter block swings over the city. Drop it when it shows the right letter to build the word into a skyscraper!', c1: '#7C3AED', c2: '#0EA5E9', g0: '#0B1033', ok: p => words(p, 3, 8).length >= 4},
  {id: 'hoops', ic: ICON('hoops'), t: 'Sentence Hoops', d: 'Read the sentence with a missing word, then flick the basketball into the hoop with the right word.', c1: '#EA580C', c2: '#1D4ED8', g0: '#120A1F', ok: p => words(p, 2, 12).length >= 5},
  {id: 'cubes', ic: ICON('cubes'), t: 'Letter Cubes 3D', d: 'Letter cubes tumble onto the table. Tap them in the right order to spell the word.', c1: '#B45309', c2: '#059669', g0: '#1C1208', ok: p => words(p, 3, 9).length >= 5},
  {id: 'fish', ic: ICON('fish'), t: 'Deep Sea Word Fishing', d: 'Drop your hook into the reef and catch the fish carrying the English word. Hindi clues when they are there!', c1: '#0891B2', c2: '#4F46E5', g0: '#042235', ok: p => words(p, 2, 12).length >= 6}
];
const IDS = NEW.map(g => g.id);
{const qi = GAMES.findIndex(g => g.quiz); GAMES.splice(qi < 0 ? GAMES.length : qi, 0, ...NEW)}
IDS.forEach(id => SCENE[id] = 'none');

/* ---------------- styles ---------------- */
const css = `
.g3-ic{width:1.2em;height:1.2em;object-fit:contain;vertical-align:-.25em;display:inline-block}
.ga-card .gi .g3-ic{width:1.25em;height:1.25em}
.g3-cv{position:absolute;inset:0;width:100%!important;height:100%!important;z-index:2;display:block;touch-action:none}
.g3-wrap{position:absolute;left:0;right:0;top:62px;bottom:0;z-index:12;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 8px calc(10px + env(safe-area-inset-bottom));pointer-events:none}
.g3-wrap>*{flex:none;pointer-events:auto}
.g3-wrap .g3-area{flex:1 1 auto;width:100%;touch-action:none;cursor:pointer}
.g3-load{position:absolute;inset:0;z-index:26;display:grid;place-items:center;color:#fff;font:900 1.2rem var(--b);text-align:center;padding:20px}
.g3-load i{display:block;width:54px;height:54px;margin:0 auto 12px;border-radius:50%;border:5px solid rgba(255,255,255,.25);border-top-color:#FDE68A;animation:g3spin .8s linear infinite}
@keyframes g3spin{to{transform:rotate(360deg)}}
.g3-chips{display:flex;gap:8px;justify-content:center;width:min(100%,640px)}
.g3-chips button{flex:1;min-width:0;border:0;border-radius:16px;padding:11px 6px;font:900 clamp(.9rem,3.6vw,1.15rem) var(--b);color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.08));border:2px solid rgba(255,255,255,.35);backdrop-filter:blur(8px);text-shadow:0 2px 4px rgba(0,0,0,.4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:transform .12s,background .2s;touch-action:manipulation}
.g3-chips button.on{background:linear-gradient(180deg,#FDE68A,#F59E0B);color:#451A03;text-shadow:none;border-color:#FEF3C7;transform:translateY(-3px)}
.g3-chips button.good{background:linear-gradient(180deg,#BBF7D0,#22C55E);color:#052E16;text-shadow:none}
.g3-chips button.bad{background:linear-gradient(180deg,#FECDD3,#F43F5E);color:#4C0519;text-shadow:none}
.g3-hint{color:#fff;font:800 .85rem var(--b);opacity:.85;text-shadow:0 2px 6px rgba(0,0,0,.6);text-align:center;pointer-events:none!important}
.g3-sent{font:800 clamp(1.02rem,3.3vw,1.3rem)/1.35 var(--b);color:#fff}
.g3-sent b{display:inline-block;min-width:3.2em;border-bottom:3px solid #FDE68A;color:#FDE68A}
.g3-hindi{font:900 clamp(1.4rem,5.4vw,2rem) var(--b);color:#FDE68A;text-shadow:0 3px 10px rgba(0,0,0,.4)}
`;
const sEl = document.createElement('style'); sEl.textContent = css; document.head.appendChild(sEl);

/* ---------------- 3D engine ---------------- */
let TP = null;
function loadThree() {
  if (window.THREE && THREE.WebGLRenderer) return Promise.resolve();
  if (TP) return TP;
  TP = new Promise((res, rej) => {const s = document.createElement('script'); s.src = THREE_SRC; s.async = true; s.onload = () => res(); s.onerror = () => {TP = null; rej(new Error('three'))}; document.head.appendChild(s)});
  return TP;
}
const _render = render;
render = function () {_render.apply(this, arguments); if (S.v === 'gplay' && IDS.includes(S.g)) loadThree().catch(() => {})};

const FONT = (() => {try {return getComputedStyle(document.documentElement).getPropertyValue('--b').trim() || 'Nunito, Arial, sans-serif'} catch (e) {return 'Arial, sans-serif'}})();
const ease = {
  out: k => 1 - Math.pow(1 - k, 3), inOut: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  back: k => {const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2)},
  bounce: k => {const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + .75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + .9375; return n * (k -= 2.625 / d) * k + .984375}
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const rand = (a, b) => a + Math.random() * (b - a);
function end(me, stars, title) {if (me.over || me.dead) return; me.over = 1; finish(me, stars, title)}
function run(me, fn) {me.tick = dt => {try {fn(dt)} catch (e) {console.error('games3', e); me.tick = null}}}
function later(me, ms, fn) {setTimeout(() => {if (!me.dead && !me.over) fn()}, ms)}
function shout(me, t) {me.stage.querySelectorAll('.ga-combo').forEach(o => o.remove()); const e = document.createElement('div'); e.className = 'ga-combo'; e.textContent = t; me.stage.appendChild(e); setTimeout(() => e.remove(), 1100)}
function hurt(me) {if (RM) return; const e = document.createElement('div'); e.className = 'gx-hurt'; me.stage.appendChild(e); setTimeout(() => e.remove(), 560)}
function setPrompt(gp, html) {gp.innerHTML = html; gp.classList.remove('ga-pop'); void gp.offsetWidth; gp.classList.add('ga-pop')}
const hearts = n => '❤️'.repeat(Math.max(0, n)) || '💔';

/* canvas textures */
function ctex(w, h, draw) {const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t}
function rrect(x, X, Y, w, h, r) {x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath()}
function gradTex(stops, w = 4, h = 512) {return ctex(w, h, (x) => {const g = x.createLinearGradient(0, 0, 0, h); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, w, h)})}
function glowTex(col = '255,255,255') {return ctex(128, 128, (x) => {const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(.25, `rgba(${col},.55)`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(0, 0, 128, 128)})}
function fitFont(x, text, maxW, size, weight = 900) {let s = size; x.font = `${weight} ${s}px ${FONT}`; while (s > 12 && x.measureText(text).width > maxW) {s -= 2; x.font = `${weight} ${s}px ${FONT}`} return s}
function labelTex(text, o = {}) {
  const W = o.w || 512, H = o.h || 128;
  return ctex(W, H, (x) => {
    const r = o.r == null ? H * .32 : o.r;
    if (o.bg !== 'none') {
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.bg || '#ffffff'); g.addColorStop(1, o.bg2 || o.bg || '#E0E7FF');
      x.fillStyle = g; rrect(x, 6, 6, W - 12, H - 12, r); x.fill();
      if (o.edge) {x.lineWidth = 8; x.strokeStyle = o.edge; rrect(x, 6, 6, W - 12, H - 12, r); x.stroke()}
      x.fillStyle = 'rgba(255,255,255,.35)'; rrect(x, 18, 14, W - 36, H * .3, r * .6); x.fill();
    }
    fitFont(x, text, W - 50, o.size || H * .56);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (o.stroke) {x.lineWidth = o.sw || 10; x.lineJoin = 'round'; x.strokeStyle = o.stroke; x.strokeText(text, W / 2, H / 2 + 4)}
    x.fillStyle = o.fg || '#0B1F4D'; x.fillText(text, W / 2, H / 2 + 4);
  });
}

/* the world: renderer, camera, lights, particles and tweens */
function world(me, o = {}) {
  const cv = document.createElement('canvas'); cv.className = 'g3-cv';
  me.stage.insertBefore(cv, document.getElementById('gin'));
  let R;
  try {R = new THREE.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance'})} catch (e) {cv.remove(); return null}
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  const TM = window.__g3tm || 'none'; if (TM === 'aces') {R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = (o.exp || 1.05) * 1.35}
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(o.fov || 55, 1, .1, o.far || 500);
  const W = {R, scene, cam, cv, w: 1, h: 1, tw: [], fx: [], t: 0};
  W.size = () => {const w = me.stage.clientWidth || 360, h = me.stage.clientHeight || 640; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); W.w = w; W.h = h; if (W.onSize) W.onSize(w, h)};
  W.size();
  W.tween = (dur, fn, done, ez = ease.out) => {const t = {d: Math.max(.001, dur), k: 0, fn, done, ez}; W.tw.push(t); return t};
  W.step = dt => {
    W.t += dt;
    for (let i = W.tw.length - 1; i >= 0; i--) {const t = W.tw[i]; t.k = Math.min(1, t.k + dt / t.d); t.fn(t.ez(t.k), t.k); if (t.k >= 1) {W.tw.splice(i, 1); if (t.done) t.done()}}
    for (let i = W.fx.length - 1; i >= 0; i--) if (!W.fx[i](dt)) W.fx.splice(i, 1);
    R.render(scene, cam);
  };
  W.screen = v => {const p = v.clone().project(cam); return [(p.x + 1) / 2 * W.w, (1 - p.y) / 2 * W.h]};
  const rc = new THREE.Raycaster(), mv = new THREE.Vector2();
  W.ray = (e, objs) => {const b = cv.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); rc.setFromCamera(mv, cam); return rc.intersectObjects(objs, true)};
  W.planeAt = (e, plane) => {const b = cv.getBoundingClientRect(); mv.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); rc.setFromCamera(mv, cam); const p = new THREE.Vector3(); return rc.ray.intersectPlane(plane, p) ? p : null};
  const dot = glowTex();
  /* 3D particle burst */
  W.burst = (pos, cols, n = 40, spd = 6, o2 = {}) => {
    if (RM) n = Math.ceil(n / 3);
    const g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), C = new Float32Array(n * 3), V = [];
    const cc = cols.map(c => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      P[i * 3] = pos.x; P[i * 3 + 1] = pos.y; P[i * 3 + 2] = pos.z;
      const c = cc[i % cc.length]; C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b;
      const th = Math.random() * 6.283, ph = Math.acos(rand(-1, 1)), s = spd * rand(.35, 1);
      V.push([Math.sin(ph) * Math.cos(th) * s, Math.abs(Math.cos(ph)) * s * (o2.up || 1) + (o2.lift || 0), Math.sin(ph) * Math.sin(th) * s]);
    }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    const m = new THREE.PointsMaterial({size: o2.size || .45, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending});
    const pts = new THREE.Points(g, m); scene.add(pts); let life = o2.life || 1.1;
    const grav = o2.grav == null ? 9 : o2.grav, L0 = life;
    W.fx.push(dt => {
      life -= dt; const a = g.attributes.position.array;
      for (let i = 0; i < n; i++) {V[i][1] -= grav * dt; V[i][0] *= .985; V[i][2] *= .985; a[i * 3] += V[i][0] * dt; a[i * 3 + 1] += V[i][1] * dt; a[i * 3 + 2] += V[i][2] * dt}
      g.attributes.position.needsUpdate = true; m.opacity = Math.max(0, life / L0);
      if (life <= 0) {scene.remove(pts); g.dispose(); m.dispose(); return false} return true;
    });
  };
  W.glow = (col, size, pos) => {const s = new THREE.Sprite(new THREE.SpriteMaterial({map: glowTex(col), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); s.scale.set(size, size, 1); if (pos) s.position.copy(pos); return s};
  W.sky = stops => {scene.background = gradTex(stops)};
  W.light = (o3 = {}) => {
    const hemi = new THREE.HemisphereLight(o3.sky || 0xbfd8ff, o3.ground || 0x302040, o3.hi || .75); scene.add(hemi);
    const d = new THREE.DirectionalLight(o3.sun || 0xfff1dd, o3.si || 1.25); d.position.set(...(o3.pos || [6, 12, 6])); d.castShadow = true;
    const sz = o3.box || 14; Object.assign(d.shadow.camera, {left: -sz, right: sz, top: sz, bottom: -sz, near: .5, far: 80}); d.shadow.mapSize.set(1024, 1024); d.shadow.bias = -.0006; d.shadow.radius = 3;
    scene.add(d); scene.add(d.target); return {hemi, d};
  };
  W.mat = (col, o3 = {}) => new THREE.MeshStandardMaterial(Object.assign({color: col, roughness: .45, metalness: .05}, o3));
  W.mesh = (geo, mat, cast = true, recv = false) => {const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; return m};
  (me.offs = me.offs || []).push(() => {
    W.dead = 1;
    scene.traverse(ob => {if (ob.geometry) ob.geometry.dispose(); if (ob.material) [].concat(ob.material).forEach(m => {if (m.map) m.map.dispose(); m.dispose()})});
    if (scene.background && scene.background.dispose) scene.background.dispose();
    R.dispose(); try {R.forceContextLoss()} catch (e) {} cv.remove();
  });
  me.onResize = () => W.size();
  return W;
}

/* loading screen while Three.js arrives, then start the game */
function boot(me, build) {
  const ld = document.createElement('div'); ld.className = 'g3-load'; ld.innerHTML = '<div><i></i>Loading 3D world…</div>'; me.stage.appendChild(ld);
  loadThree().then(() => {
    ld.remove(); if (me.dead) return;
    const ok = (() => {try {const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))} catch (e) {return false}})();
    if (!ok) throw new Error('webgl');
    build();
  }).catch(e => {
    if (me.dead) return; ld.remove(); console.warn(e);
    me.el.innerHTML = hud() + `<div class="ga-intro"><div><div class="big">😕</div><h2>3D needs a little more power</h2><p>This game draws real 3D graphics, and this browser could not start them. Try Chrome, or play one of the other word games.</p><button class="btn gold" onclick="go('games')">🎮 Other games</button></div></div>`;
  });
}

/* shared swipe/tap reader */
function gesture(me, el, cb) {
  let s = null;
  on(me, el, 'pointerdown', e => {e.preventDefault(); s = {x: e.clientX, y: e.clientY, t: performance.now(), e}; try {el.setPointerCapture(e.pointerId)} catch (er) {}});
  on(me, el, 'pointerup', e => {if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y, dt = performance.now() - s.t; const d = s; s = null; cb({dx, dy, dt, x: e.clientX, y: e.clientY, x0: d.x, y0: d.y, tap: Math.hypot(dx, dy) < 14, e})});
  on(me, el, 'pointercancel', () => {s = null});
}

/* =====================================================================
   1. WORD RACER 3D — steer the car through the gate with the right word.
   ===================================================================== */
RUN.race3d = me => boot(me, () => {
  const list = words(me.pack, 2, 12), pool = pick(list, Math.min(10, list.length)), TOTAL = pool.length;
  me.el.innerHTML = hud(`<span class="pill" id="rl">${hearts(3)}</span><span class="pill" id="rr"></span>`) + `<div class="g3-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="g3-area" id="ra"></div><div class="g3-hint" id="rh">Swipe or tap left / right to change lanes</div><div class="g3-chips" id="rc"></div></div>`;
  const W = world(me, {fov: 60, exp: 1.1}); if (!W) throw new Error('webgl');
  const {scene, cam} = W;
  W.sky([[0, '#140A33'], [.35, '#4C1D95'], [.62, '#DB2777'], [.8, '#FB923C'], [1, '#FDE68A']]);
  scene.fog = new THREE.Fog(0xF08A70, 45, 190);
  const L = W.light({sky: 0xffd6c2, ground: 0x2a1640, hi: .85, sun: 0xffc59a, si: 1.4, pos: [-8, 14, 4], box: 12});
  L.d.target.position.set(0, 0, -6);
  /* sun and mountains */
  scene.add(W.glow('255,214,150', 90, new THREE.Vector3(0, 14, -230)));
  const sun = new THREE.Mesh(new THREE.CircleGeometry(16, 48), new THREE.MeshBasicMaterial({color: 0xFFF1C1, fog: false})); sun.position.set(0, 14, -240); scene.add(sun);
  const mcols = [0x5B2A86, 0x7E3A9E, 0x3B1D6E, 0x9D4A9C];
  for (let i = 0; i < 26; i++) {const h = rand(18, 46), m = new THREE.Mesh(new THREE.ConeGeometry(rand(16, 30), h, 5), new THREE.MeshStandardMaterial({color: mcols[i % 4], flatShading: true, roughness: .9})); const side = i % 2 ? 1 : -1; m.position.set(side * rand(30, 140), h / 2 - 2, -rand(150, 215)); m.rotation.y = rand(0, 3); scene.add(m)}
  /* ground and road */
  const grass = W.mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({color: 0x1F6F4A}), false, true); grass.rotation.x = -Math.PI / 2; grass.position.set(0, -.02, -150); scene.add(grass);
  const roadTex = ctex(256, 512, (x, w, h) => {
    x.fillStyle = '#2B2F3A'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) {x.fillStyle = `rgba(255,255,255,${Math.random() * .05})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2)}
    x.fillStyle = '#F8FAFC'; x.fillRect(8, 0, 8, h); x.fillRect(w - 16, 0, 8, h);
    x.fillStyle = '#FDE68A'; [w / 3, 2 * w / 3].forEach(px => {for (let y = 0; y < h; y += 128) x.fillRect(px - 4, y, 8, 70)});
  });
  roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping; roadTex.repeat.set(1, 30);
  const road = W.mesh(new THREE.PlaneGeometry(9, 400), W.mat(0xffffff, {map: roadTex, roughness: .7}), false, true); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -180); scene.add(road);
  const kTex = ctex(64, 256, (x, w, h) => {for (let y = 0; y < h; y += 64) {x.fillStyle = '#EF4444'; x.fillRect(0, y, w, 32); x.fillStyle = '#F8FAFC'; x.fillRect(0, y + 32, w, 32)}});
  kTex.wrapS = kTex.wrapT = THREE.RepeatWrapping; kTex.repeat.set(1, 60);
  [-1, 1].forEach(sd => {const k = W.mesh(new THREE.BoxGeometry(.6, .18, 400), W.mat(0xffffff, {map: kTex}), false, true); k.position.set(sd * 4.8, .09, -180); scene.add(k)});
  /* trees and street lamps that rush past */
  const props = [], trunkG = new THREE.CylinderGeometry(.18, .26, 1.4, 6), crownG = new THREE.ConeGeometry(1.3, 3.2, 7), crown2 = new THREE.IcosahedronGeometry(1.4, 0);
  const tMats = [W.mat(0x15803D, {flatShading: true}), W.mat(0x16A34A, {flatShading: true}), W.mat(0x0F766E, {flatShading: true}), W.mat(0xD946EF, {flatShading: true})];
  const trunkM = W.mat(0x7C2D12);
  for (let i = 0; i < 46; i++) {
    const g = new THREE.Group(), side = i % 2 ? 1 : -1;
    if (i % 7 === 3) {
      const pole = W.mesh(new THREE.CylinderGeometry(.08, .1, 5.2, 6), W.mat(0x94A3B8, {metalness: .6, roughness: .3})); pole.position.y = 2.6; g.add(pole);
      const arm = W.mesh(new THREE.BoxGeometry(1.4, .12, .12), pole.material); arm.position.set(-side * .6, 5.1, 0); g.add(arm);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshBasicMaterial({color: 0xFFF3C4})); bulb.position.set(-side * 1.2, 4.95, 0); g.add(bulb);
      const gl = W.glow('255,230,170', 3.2, bulb.position); g.add(gl);
      g.position.set(side * 5.9, 0, 0);
    } else {
      const tr = W.mesh(trunkG, trunkM); tr.position.y = .7; g.add(tr);
      const cr = W.mesh(Math.random() < .55 ? crownG : crown2, tMats[(Math.random() * 4) | 0]); cr.position.y = 2.6; g.add(cr);
      const s = rand(.8, 1.5); g.scale.set(s, s, s); g.position.set(side * rand(7, 26), 0, 0);
    }
    g.position.z = -rand(0, 200); scene.add(g); props.push(g);
  }
  /* the car */
  const car = new THREE.Group(); scene.add(car);
  const paint = W.mat(0xE11D48, {metalness: .55, roughness: .28}), dark = W.mat(0x0F172A, {metalness: .3, roughness: .2}), chrome = W.mat(0xCBD5E1, {metalness: .9, roughness: .2});
  const body = W.mesh(new THREE.BoxGeometry(1.9, .5, 3.8), paint); body.position.y = .55; car.add(body);
  const nose = W.mesh(new THREE.BoxGeometry(1.8, .3, 1.1), paint); nose.position.set(0, .45, -2.15); nose.rotation.x = .12; car.add(nose);
  const cab = W.mesh(new THREE.BoxGeometry(1.45, .5, 1.7), dark); cab.position.set(0, 1.02, .25); car.add(cab);
  const roof = W.mesh(new THREE.BoxGeometry(1.4, .08, 1.2), paint); roof.position.set(0, 1.3, .35); car.add(roof);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(.36, .52, 3.86), W.mat(0xFFFFFF)); stripe.position.set(0, .56, 0); car.add(stripe);
  const spoiler = W.mesh(new THREE.BoxGeometry(1.9, .08, .45), dark); spoiler.position.set(0, 1.12, 1.75); car.add(spoiler);
  [-.7, .7].forEach(x2 => {const s2 = W.mesh(new THREE.BoxGeometry(.08, .35, .2), dark); s2.position.set(x2, .9, 1.75); car.add(s2)});
  const wheels = [], wG = new THREE.CylinderGeometry(.38, .38, .32, 18), rimG = new THREE.CylinderGeometry(.22, .22, .34, 12), tyre = W.mat(0x111827, {roughness: .9});
  [[-.98, -1.25], [.98, -1.25], [-.98, 1.25], [.98, 1.25]].forEach(([x2, z2]) => {const w2 = new THREE.Group(); const t2 = W.mesh(wG, tyre); t2.rotation.z = Math.PI / 2; w2.add(t2); const r2 = W.mesh(rimG, chrome); r2.rotation.z = Math.PI / 2; w2.add(r2); w2.position.set(x2, .38, z2); car.add(w2); wheels.push(w2)});
  const tl = new THREE.MeshBasicMaterial({color: 0xFF2D55}); [-.7, .7].forEach(x2 => {const l = new THREE.Mesh(new THREE.BoxGeometry(.45, .12, .05), tl); l.position.set(x2, .66, 1.92); car.add(l); const g2 = W.glow('255,60,90', 1.4, l.position); car.add(g2)});
  const hlm = new THREE.MeshBasicMaterial({color: 0xFFFBEB}); [-.65, .65].forEach(x2 => {const l = new THREE.Mesh(new THREE.BoxGeometry(.4, .1, .05), hlm); l.position.set(x2, .55, -2.7); car.add(l)});
  const carShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.6), new THREE.MeshBasicMaterial({map: glowTex('0,0,0'), transparent: true, opacity: .55, depthWrite: false})); carShadow.rotation.x = -Math.PI / 2; carShadow.position.y = .02; car.add(carShadow);
  /* gates */
  const LANE = [-3, 0, 3], gates = [];
  const postG = new THREE.BoxGeometry(.25, 4.2, .25), gcol = [0x22D3EE, 0xF472B6, 0xFACC15];
  function makeGates(words3) {
    gates.forEach(g => {scene.remove(g.grp); g.cm.dispose(); g.lab.material.map.dispose(); g.lab.material.dispose(); g.lab.geometry.dispose()}); gates.length = 0;
    words3.forEach((it, i) => {
      const grp = new THREE.Group(), cm = new THREE.MeshStandardMaterial({color: gcol[i], emissive: gcol[i], emissiveIntensity: .8, roughness: .3});
      [-1.35, 1.35].forEach(x2 => {const p = W.mesh(postG, cm); p.position.set(x2, 2.1, 0); grp.add(p)});
      const top = W.mesh(new THREE.BoxGeometry(2.95, .25, .25), cm); top.position.y = 4.2; grp.add(top);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.8, .95), new THREE.MeshBasicMaterial({map: labelTex(it.w, {bg: '#FFFFFF', bg2: '#E0E7FF', edge: '#' + gcol[i].toString(16).padStart(6, '0')}), transparent: true}));
      lab.position.set(0, 3.45, .2); grp.add(lab);
      const gl = W.glow(['34,211,238', '244,114,182', '250,204,21'][i], 5, new THREE.Vector3(0, 3.4, -.1)); grp.add(gl);
      grp.position.set(LANE[i], 0, -170); scene.add(grp); gates.push({grp, it, cm, lab});
    });
  }
  /* state */
  let lane = 1, carX = 0, tilt = 0, speed = 26, boost = 0, lives = 3, ri = -1, it, opts = [], gz = -170, state = 'wait', streak = 0, bump = 0;
  const gp = document.getElementById('gp'), chips = document.getElementById('rc'), area = document.getElementById('ra');
  const pills = () => {document.getElementById('rl').textContent = hearts(lives); document.getElementById('rr').textContent = `🏁 ${Math.max(0, ri) + (state === 'wait' ? 0 : 1)} / ${TOTAL}`};
  function setLane(n) {n = clamp(n, 0, 2); if (n === lane) return; lane = n; SFX.tap(); tone(320 + n * 60, .12, 'sawtooth', .05, 520); chipState()}
  function chipState() {[...chips.children].forEach((b, i) => b.classList.toggle('on', i === lane && state === 'go'))}
  function round() {
    ri++; if (ri >= TOTAL || lives <= 0) return done();
    it = pool[ri]; opts = shuf([it, ...foils(list, it, 2)]); me.cur = it;
    setPrompt(gp, promptHTML(it, 'DRIVE THROUGH THE WORD THAT MEANS'));
    chips.innerHTML = opts.map((o, i) => `<button data-i="${i}">${esc(o.w)}</button>`).join('');
    chips.querySelectorAll('button').forEach(b => b.addEventListener('pointerdown', e => {e.preventDefault(); if (state === 'go') setLane(+b.dataset.i)}));
    gz = ri === 0 ? -190 : -165; makeGates(opts); state = 'go'; chipState(); pills(); prog(ri / TOTAL);
  }
  function pass() {
    state = 'pass'; const ok = opts[lane] === it, g = gates[lane];
    [...chips.children].forEach((b, i) => {if (opts[i] === it) b.classList.add('good'); else if (i === lane) b.classList.add('bad')});
    if (ok) {
      me.right++; streak++; learn(me, it); boost = 1; SFX.ok(); tone(880, .3, 'triangle', .1, 1760);
      setScore(me, 100 + Math.min(streak - 1, 5) * 25 + Math.round(speed)); comboFx(me, streak);
      g.cm.color.set(0x22C55E); g.cm.emissive.set(0x22C55E);
      W.burst(new THREE.Vector3(carX, 3, -1), ['#FDE68A', '#22C55E', '#ffffff', '#F472B6'], 70, 9, {size: .5, life: 1.2});
      shout(me, streak >= 3 ? `BOOST x${streak}! 🔥` : 'BOOST! ⚡'); speed = Math.min(52, speed + 3);
    } else {
      me.wrong++; streak = 0; lives--; learn(me, it); SFX.boom(); hurt(me); shake(me, 16); bump = 1;
      g.cm.color.set(0xEF4444); g.cm.emissive.set(0xEF4444); setScore(me, -20);
      W.burst(new THREE.Vector3(carX, 1.6, -1.5), ['#EF4444', '#F97316', '#FDE68A', '#94A3B8'], 60, 7, {size: .55});
      shout(me, `It was "${it.w}"`); speed = Math.max(22, speed - 6);
    }
    pills(); later(me, 1300, round);
  }
  function done() {
    state = 'end'; prog(1); const f = me.right / TOTAL;
    later(me, 300, () => end(me, lives <= 0 ? (f >= .5 ? 1 : 0) : f >= .9 ? 3 : f >= .6 ? 2 : 1, lives <= 0 ? 'Out of fuel! ⛽' : 'Finish line! 🏁'));
  }
  gesture(me, area, g => {
    if (state !== 'go') return;
    if (g.tap) {const b = area.getBoundingClientRect(); setLane(lane + (g.x < b.left + b.width / 2 ? -1 : 1))}
    else if (Math.abs(g.dx) > Math.abs(g.dy)) setLane(lane + (g.dx < 0 ? -1 : 1));
  });
  on(me, window, 'keydown', e => {if (state !== 'go') return; const k = e.key; if (k === 'ArrowLeft' || k === 'a' || k === 'A') {e.preventDefault(); setLane(lane - 1)} else if (k === 'ArrowRight' || k === 'd' || k === 'D') {e.preventDefault(); setLane(lane + 1)} else if (k >= '1' && k <= '3') setLane(+k - 1)});
  W.onSize = (w, h) => {cam.fov = w / h < .7 ? 70 : 58; cam.updateProjectionMatrix()};
  W.size();
  let roll = 0;
  run(me, dt => {
    if (W.dead) return;
    const v = speed * (1 + boost * .6) * (state === 'wait' ? .5 : 1) * (bump ? .5 : 1); boost = Math.max(0, boost - dt * .9); bump = Math.max(0, bump - dt * 1.2);
    roadTex.offset.y += v * dt * 30 / 400; kTex.offset.y += v * dt * 60 / 400;
    props.forEach(p => {p.position.z += v * dt; if (p.position.z > 12) p.position.z -= 210});
    if (state === 'go' || state === 'pass') {gz += v * dt; gates.forEach(g => g.grp.position.z = gz); if (state === 'go' && gz > -1.2) pass(); if (gz > 20) gates.forEach(g => g.grp.visible = false)}
    gates.forEach((g, i) => {const s = 1 + Math.sin(W.t * 6 + i) * .03; g.lab.scale.set(s, s, 1)});
    const tx = LANE[lane]; const pv = carX; carX = lerp(carX, tx, Math.min(1, dt * 7)); tilt = lerp(tilt, (carX - pv) / Math.max(dt, .001) * -.035, Math.min(1, dt * 8));
    roll += v * dt / .38; wheels.forEach(w2 => w2.rotation.x = -roll);
    car.position.set(carX, Math.sin(W.t * 18) * .025 + bump * Math.abs(Math.sin(W.t * 30)) * .25, 0);
    car.rotation.z = clamp(tilt, -.25, .25); car.rotation.y = clamp(tilt * .6, -.18, .18) + bump * Math.sin(W.t * 25) * .3;
    cam.position.set(carX * .6, 4, 9.4 - boost * 1.2); cam.lookAt(carX * .4, 1, -10);
    cam.fov = lerp(cam.fov, (W.w / W.h < .7 ? 70 : 58) + boost * 12, Math.min(1, dt * 4)); cam.updateProjectionMatrix();
    L.d.position.set(carX - 8, 14, 4); L.d.target.position.set(carX, 0, -6);
    W.step(dt);
  });
  me.g3 = {lane: () => lane, opts: () => opts, state: () => state};
  pills(); later(me, 700, round);
});

/* =====================================================================
   2. SPELL STACK TOWER — drop swinging letter blocks to spell the word.
   ===================================================================== */
RUN.stack = me => boot(me, () => {
  const list = words(me.pack, 3, 8), pool = pick(list, Math.min(6, list.length)), TOTAL = pool.length;
  me.el.innerHTML = hud(`<span class="pill" id="sl">${hearts(5)}</span><span class="pill" id="sr"></span>`) + `<div class="g3-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div id="ssl"></div><div class="g3-area" id="sa"></div><div class="g3-hint">Tap anywhere to drop the block when it shows the next letter</div><div class="gx-tools"><button id="ssay">🔊 Hear it</button></div></div>`;
  const W = world(me, {fov: 50, exp: 1.15}); if (!W) throw new Error('webgl');
  const {scene, cam} = W;
  W.sky([[0, '#060A24'], [.45, '#1E1B5A'], [.75, '#7C3AED'], [.92, '#EC4899'], [1, '#FDBA74']]);
  scene.fog = new THREE.Fog(0x2A1F6B, 30, 90);
  const L = W.light({sky: 0xb7c4ff, ground: 0x221133, hi: .9, sun: 0xdfe6ff, si: 1.1, pos: [8, 20, 10], box: 8});
  const warm = new THREE.PointLight(0xFFB86B, 1.2, 18); scene.add(warm);
  /* stars and moon */
  {const n = 400, g = new THREE.BufferGeometry(), P = new Float32Array(n * 3); for (let i = 0; i < n; i++) {P[i * 3] = rand(-120, 120); P[i * 3 + 1] = rand(10, 120); P[i * 3 + 2] = rand(-110, -70)} g.setAttribute('position', new THREE.BufferAttribute(P, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({size: .9, map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})))}
  const moon = new THREE.Mesh(new THREE.CircleGeometry(5, 40), new THREE.MeshBasicMaterial({color: 0xFFF7D6, fog: false})); moon.position.set(-26, 40, -95); scene.add(moon); scene.add(W.glow('255,240,200', 30, moon.position));
  /* city skyline with lit windows */
  const winTex = ctex(64, 128, (x, w, h) => {x.fillStyle = '#0B1026'; x.fillRect(0, 0, w, h); for (let yy = 4; yy < h; yy += 10) for (let xx = 4; xx < w; xx += 10) {x.fillStyle = Math.random() < .45 ? ['#FDE68A', '#FCA5A5', '#A5F3FC', '#FDBA74'][(Math.random() * 4) | 0] : '#151B3B'; x.fillRect(xx, yy, 6, 6)}});
  winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
  for (let i = 0; i < 46; i++) {
    const h = rand(6, 30), w = rand(3, 7), t2 = winTex.clone(); t2.needsUpdate = true; t2.repeat.set(w / 4, h / 8);
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshStandardMaterial({color: 0x1B2048, emissive: 0xffffff, emissiveMap: t2, emissiveIntensity: .6, roughness: .8}));
    const ang = rand(-1.2, 1.2), r = rand(28, 60); b.position.set(Math.sin(ang) * r, h / 2 - 8, -Math.cos(ang) * r - 6); scene.add(b);
  }
  const ground = W.mesh(new THREE.CylinderGeometry(40, 40, .5, 48), W.mat(0x141A3D, {roughness: .9}), false, true); ground.position.y = -8.25; scene.add(ground);
  /* plinth */
  const BH = .8, FULL = 3, D = 3;
  const plinth = W.mesh(new THREE.BoxGeometry(FULL + .6, 8, D + .6), W.mat(0x334155, {roughness: .6}), true, true); plinth.position.y = -4; scene.add(plinth);
  const trim = W.mesh(new THREE.BoxGeometry(FULL + .8, .25, D + .8), W.mat(0xF59E0B, {metalness: .7, roughness: .25})); trim.position.y = -.12; scene.add(trim);
  /* blocks */
  const letterTex = (ch, hue) => ctex(256, 256, (x, w, h) => {
    const c1 = `hsl(${hue},85%,62%)`, c2 = `hsl(${hue},80%,42%)`; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, h - 20);
    x.font = `900 170px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 16; x.lineJoin = 'round'; x.strokeStyle = 'rgba(0,0,0,.45)'; x.strokeText(ch.toUpperCase(), w / 2, h / 2 + 10); x.fillStyle = '#fff'; x.fillText(ch.toUpperCase(), w / 2, h / 2 + 10);
  });
  function block(w, ch, hue) {
    const side = new THREE.MeshStandardMaterial({color: new THREE.Color(`hsl(${hue},80%,52%)`), roughness: .35, metalness: .1});
    const face = new THREE.MeshStandardMaterial({map: letterTex(ch, hue), roughness: .35});
    const m = W.mesh(new THREE.BoxGeometry(w, BH, D), [side, side, side, side, face, side], true, true); m.userData = {w, ch, hue}; return m;
  }
  const tower = []; let top = 0, width = FULL, cx = 0, hueN = 0;
  let ri = -1, it, word, need = 0, lives = 5, moving = null, dir = 1, mx = 0, spd = 3.2, cand = [], ci = 0, cT = 0, state = 'wait', camY = 3, streak = 0, placedPerfect = 0;
  const gp = document.getElementById('gp'), slots = document.getElementById('ssl');
  const pills = () => {document.getElementById('sl').textContent = hearts(lives); document.getElementById('sr').textContent = `🏗️ ${Math.max(0, ri) + (state === 'wait' ? 0 : 1)} / ${TOTAL}`};
  function slotRow() {const n = word.length, s = clamp(Math.floor((me.stage.clientWidth * .9 - (n - 1) * 5) / n), 26, 46); slots.className = 'gx-slots'; slots.style.setProperty('--s', s + 'px'); slots.innerHTML = [...word].map(() => '<span class="ga-slot"></span>').join('')}
  function lay(m, y) {m.position.y = y; scene.add(m); tower.push(m)}
  function round() {
    ri++; if (ri >= TOTAL || lives <= 0) return done();
    it = pool[ri]; word = lw(it); need = 0; me.cur = it;
    setPrompt(gp, promptHTML(it, 'BUILD THE WORD THAT MEANS')); slotRow();
    /* a gold floor slab starts each word at full width */
    const slab = W.mesh(new THREE.BoxGeometry(FULL, .3, D), W.mat(0xFBBF24, {metalness: .6, roughness: .3}), true, true);
    lay(slab, top + .15); top += .3; width = FULL; cx = 0;
    if (ri > 0) W.tween(.5, k => slab.scale.set(k, 1, k), null, ease.back);
    state = 'play'; pills(); prog(ri / TOTAL); spawn();
  }
  function spawn() {
    const ch = word[need], alpha = 'abcdefghijklmnopqrstuvwxyz'.replace(ch, '');
    const wrong = shuf([...alpha]).slice(0, 2); cand = shuf([ch, ...wrong]); ci = 0; cT = 0;
    hueN = (hueN + 37) % 360; dir = Math.random() < .5 ? 1 : -1; mx = -dir * 3.6;
    moving = block(width, cand[ci], hueN); moving.position.set(mx, top + BH / 2 + .2, 0); scene.add(moving);
    moving.scale.set(.01, .01, .01); W.tween(.3, k => moving && moving.scale.setScalar(Math.max(.01, k)), null, ease.back);
  }
  function retexture(m, ch) {const f = m.material[4]; if (f.map) f.map.dispose(); f.map = letterTex(ch, m.userData.hue); f.needsUpdate = true; m.userData.ch = ch}
  function debris(m, vx, vy) {
    const spin = rand(-4, 4), sp = rand(1, 3); let vX = vx, vY = vy, life = 2.4;
    W.fx.push(dt => {life -= dt; vY -= 22 * dt; m.position.x += vX * dt; m.position.y += vY * dt; m.rotation.z += spin * dt; m.rotation.x += sp * dt * .4; if (life <= 0 || m.position.y < top - 30) {scene.remove(m); m.geometry.dispose(); [].concat(m.material).forEach(q => {if (q.map) q.map.dispose(); q.dispose()}); return false} return true});
  }
  function drop() {
    if (state !== 'play' || !moving) return;
    state = 'drop'; const m = moving; moving = null; const y0 = m.position.y, y1 = top + BH / 2;
    tone(500, .08, 'triangle', .1, 300);
    W.tween(.18, k => m.position.y = lerp(y0, y1, k), () => land(m), k => k * k);
  }
  function land(m) {
    const dx = m.position.x - cx, ch = m.userData.ch;
    if (ch !== word[need]) {
      lives--; me.wrong++; streak = 0; SFX.bad(); hurt(me); shake(me, 10); shout(me, `Need "${word[need].toUpperCase()}"`);
      m.material.forEach(q => q.emissive && q.emissive.set(0x7F1D1D)); debris(m, (dx >= 0 ? 1 : -1) * 4, 6); pills();
      if (lives <= 0) return later(me, 900, () => {learn(me, it); done()});
      return later(me, 700, () => {state = 'play'; spawn()});
    }
    const ov = width - Math.abs(dx);
    if (ov <= .05) {
      lives--; me.wrong++; streak = 0; SFX.bad(); hurt(me); shout(me, 'Missed the tower!'); debris(m, Math.sign(dx || 1) * 3, 2); pills();
      if (lives <= 0) return later(me, 900, () => {learn(me, it); done()});
      return later(me, 700, () => {state = 'play'; spawn()});
    }
    const perfect = Math.abs(dx) < .14;
    if (Math.abs(dx) < .4) {m.position.x = cx; if (perfect) {streak++; width = Math.min(FULL, width + .2); if (width > m.userData.w + .01) {const nb = block(width, ch, m.userData.hue); nb.position.copy(m.position); scene.remove(m); m.geometry.dispose(); m.material[4].map.dispose(); m = nb}} else streak = 0; setScore(me, perfect ? 40 + Math.min(streak, 6) * 10 : 30); SFX.ok(); W.burst(new THREE.Vector3(cx, top + BH, 1.6), ['#FDE68A', '#ffffff', '#A5F3FC'], perfect ? 36 : 16, 5, {size: .35, grav: 4}); if (perfect) shout(me, streak >= 2 ? `PERFECT x${streak}!` : 'PERFECT!')}
    else {
      streak = 0; const nw = ov, ncx = cx + dx / 2, cutW = Math.abs(dx), cutX = dx > 0 ? ncx + nw / 2 + cutW / 2 : ncx - nw / 2 - cutW / 2;
      const keep = block(nw, ch, m.userData.hue); keep.position.set(ncx, m.position.y, 0);
      const cut = block(cutW, ch, m.userData.hue); cut.position.set(cutX, m.position.y, 0); cut.material[4].map = null; cut.material[4].color = cut.material[0].color; scene.add(cut); debris(cut, Math.sign(dx) * 2, 1);
      scene.remove(m); m.geometry.dispose(); if (m.material[4].map) m.material[4].map.dispose(); m = keep; width = nw; cx = ncx; setScore(me, 25); SFX.pop();
    }
    lay(m, top + BH / 2); top += BH; m.scale.set(1.08, .8, 1.08); W.tween(.35, k => m.scale.set(lerp(1.08, 1, k), lerp(.8, 1, k), lerp(1.08, 1, k)), null, ease.back);
    const s = slots.children[need]; if (s) {s.textContent = ch; s.classList.add('f')}
    need++; spd = Math.min(7.5, spd + .12);
    if (need >= word.length) return wordDone();
    state = 'play'; later(me, 250, spawn);
  }
  function wordDone() {
    state = 'win'; me.right++; learn(me, it); slots.classList.add('win'); SFX.win(); say(it.w);
    setScore(me, 120 + word.length * 15 + lives * 10); shout(me, word.length >= 6 ? 'SKYSCRAPER! 🏙️' : 'WORD BUILT! 🏗️');
    const n = word.length, seg = tower.slice(-n);
    seg.forEach((b, i) => setTimeout(() => {if (W.dead) return; [].concat(b.material).forEach(q => q.emissive && q.emissive.set(0x553300)); W.burst(new THREE.Vector3(b.position.x, b.position.y, 1.6), ['#FDE68A', '#F472B6', '#38BDF8', '#ffffff'], 18, 5, {size: .4, grav: 3})}, i * 90));
    later(me, 1600, () => {seg.forEach(b => [].concat(b.material).forEach(q => q.emissive && q.emissive.set(0x000000))); round()});
  }
  function done() {state = 'end'; prog(1); if (moving) {scene.remove(moving); moving = null} const f = me.right / TOTAL; later(me, 400, () => end(me, lives <= 0 ? (f >= .5 ? 1 : 0) : f >= 1 && lives >= 3 ? 3 : f >= .6 ? 2 : 1, lives <= 0 ? 'The tower wobbled! 🏗️' : 'What a skyline! 🏙️'))}
  on(me, document.getElementById('sa'), 'pointerdown', e => {e.preventDefault(); drop()});
  on(me, window, 'keydown', e => {if (e.key === ' ' || e.key === 'Enter') {e.preventDefault(); drop()}});
  document.getElementById('ssay').onclick = () => {if (it) say(it.w)};
  W.onSize = (w, h) => {cam.fov = w / h < .7 ? 62 : 48; cam.updateProjectionMatrix()}; W.size();
  run(me, dt => {
    if (W.dead) return;
    if (moving && state === 'play') {
      mx += dir * spd * dt; const lim = 3.6;
      if (mx > lim || mx < -lim) {mx = clamp(mx, -lim, lim); dir *= -1}
      cT += dt; if (cT > 1.05) {cT = 0; ci = (ci + 1) % cand.length; retexture(moving, cand[ci]); tone(700 + ci * 120, .06, 'triangle', .07); const m0 = moving; W.tween(.2, k => {if (m0) m0.scale.set(1, 1, 1).multiplyScalar(1 + Math.sin(k * Math.PI) * .12)})}
      moving.position.x = mx; moving.position.y = top + BH / 2 + .2 + Math.sin(W.t * 4) * .06;
    }
    camY = lerp(camY, top + 3.2, Math.min(1, dt * 2.5));
    const sw = Math.sin(W.t * .25) * 1.4; cam.position.set(4.6 + sw, camY + 2.4, 9.6); cam.lookAt(0, camY - 2.4, 0);
    warm.position.set(2, top + 2, 4); L.d.position.set(8, top + 20, 10); L.d.target.position.set(0, top, 0);
    W.step(dt);
  });
  me.g3 = {cur: () => moving && moving.userData.ch, need: () => word && word[need], x: () => mx, cx: () => cx, state: () => state, drop};
  pills(); later(me, 600, round);
});

/* =====================================================================
   3. SENTENCE HOOPS — fill the gap in a sentence by scoring a basket.
   ===================================================================== */
function gapSentence(it) {
  const ex = String(it.ex || ''), w = String(it.w).trim(); if (!ex || !w) return null;
  const re = new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es|ed|d|ing)?\\b`, 'i');
  if (!re.test(ex)) return null;
  return esc(ex.replace(re, '\u0000')).replace('\u0000', '<b>&nbsp;?&nbsp;</b>');
}
RUN.hoops = me => boot(me, () => {
  const list = words(me.pack, 2, 12), withEx = list.filter(gapSentence);
  const pool = shuf(withEx.length >= 6 ? withEx : list).slice(0, Math.min(8, list.length)), TOTAL = pool.length;
  me.el.innerHTML = hud(`<span class="pill" id="hr"></span>`) + `<div class="g3-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="g3-area" id="ha"></div><div class="g3-hint">Flick the ball up toward a hoop, or tap a word board</div></div>`;
  const W = world(me, {fov: 55, exp: 1.0}); if (!W) throw new Error('webgl');
  const {scene, cam} = W;
  W.sky([[0, '#05030D'], [.5, '#1A1033'], [1, '#3B1F5C']]);
  scene.fog = new THREE.Fog(0x140C26, 22, 60);
  W.light({sky: 0xd6dcff, ground: 0x221111, hi: .5, sun: 0xffffff, si: .8, pos: [2, 16, 8], box: 12});
  const spotCols = [0xF472B6, 0x38BDF8, 0xFACC15, 0xA78BFA];
  const spots = spotCols.map((c, i) => {const s = new THREE.SpotLight(c, .8, 40, .45, .6, 1); s.position.set(-9 + i * 6, 12, 2); s.target.position.set(-4 + i * 2.6, 0, -6); scene.add(s); scene.add(s.target); return s});
  /* court floor */
  const floorTex = ctex(1024, 1024, (x, w, h) => {
    for (let i = 0; i < 16; i++) {const g = x.createLinearGradient(0, 0, w, 0); const l = 52 + Math.random() * 10; g.addColorStop(0, `hsl(30,55%,${l}%)`); g.addColorStop(1, `hsl(28,60%,${l - 6}%)`); x.fillStyle = g; x.fillRect(0, i * 64, w, 63); x.fillStyle = 'rgba(80,40,10,.35)'; x.fillRect(0, i * 64 + 62, w, 2); for (let k = 0; k < 4; k++) x.fillRect(Math.random() * w, i * 64, 2, 64)}
    for (let i = 0; i < 4000; i++) {x.fillStyle = `rgba(90,45,10,${Math.random() * .08})`; x.fillRect(Math.random() * w, Math.random() * h, 12, 1)}
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 10; x.strokeRect(40, 40, w - 80, h - 80);
    x.fillStyle = 'rgba(29,78,216,.55)'; x.fillRect(w / 2 - 170, 40, 340, 380); x.strokeRect(w / 2 - 170, 40, 340, 380);
    x.beginPath(); x.arc(w / 2, 420, 170, 0, Math.PI); x.stroke(); x.beginPath(); x.arc(w / 2, 40, 460, 0, Math.PI); x.stroke();
    x.beginPath(); x.arc(w / 2, h - 40, 150, Math.PI, 0); x.stroke();
  });
  const floor = W.mesh(new THREE.PlaneGeometry(24, 24), W.mat(0x8C7058, {map: floorTex, roughness: .5, metalness: .05}), false, true); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -2); scene.add(floor);
  /* crowd wall */
  const crowdTex = ctex(1024, 256, (x, w, h) => {x.fillStyle = '#120A22'; x.fillRect(0, 0, w, h); for (let r = 0; r < 7; r++) for (let i = 0; i < 70; i++) {const px = i * 15 + (r % 2) * 7 + Math.random() * 4, py = 30 + r * 32; x.fillStyle = `hsl(${Math.random() * 360},70%,${35 + Math.random() * 30}%)`; x.beginPath(); x.arc(px, py, 6, 0, 6.283); x.fill(); x.fillRect(px - 7, py + 6, 14, 14)} const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(18,10,34,.7)'); g.addColorStop(1, 'rgba(18,10,34,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h)});
  const crowd = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 9, 40, 1, true, Math.PI * .65, Math.PI * .7), new THREE.MeshStandardMaterial({map: crowdTex, side: THREE.BackSide, roughness: .9, emissive: 0x221133, emissiveIntensity: .5})); crowd.position.set(0, 4.5, 4); scene.add(crowd);
  const beams = spotCols.map((c, i) => {const b = new THREE.Mesh(new THREE.ConeGeometry(2.2, 12, 24, 1, true), new THREE.MeshBasicMaterial({color: c, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide})); b.position.set(-9 + i * 6, 6, -2); b.rotation.z = (i - 1.5) * -.25; scene.add(b); return b});
  /* three hoops */
  const HX = [-2.45, 0, 2.45], HZ = -5, RIM = 3.05, hoops = [];
  const rimM = W.mat(0xF97316, {metalness: .5, roughness: .35, emissive: 0x331100});
  const netM = new THREE.MeshBasicMaterial({color: 0xffffff, wireframe: true, transparent: true, opacity: .8});
  HX.forEach((x2, i) => {
    const g = new THREE.Group(); g.position.set(x2, 0, HZ); scene.add(g);
    const pole = W.mesh(new THREE.CylinderGeometry(.09, .12, RIM + .9, 10), W.mat(0x475569, {metalness: .7, roughness: .3})); pole.position.set(0, (RIM + .9) / 2, -.9); g.add(pole);
    const arm = W.mesh(new THREE.BoxGeometry(.12, .12, .8), pole.material); arm.position.set(0, RIM + .6, -.5); g.add(arm);
    const board = W.mesh(new THREE.BoxGeometry(1.8, 1.1, .07), new THREE.MeshStandardMaterial({color: 0xffffff, transparent: true, opacity: .55, roughness: .1, metalness: .2})); board.position.set(0, RIM + .55, -.1); g.add(board);
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(.7, .5), new THREE.MeshBasicMaterial({color: 0xffffff, wireframe: true})); sq.position.set(0, RIM + .32, -.05); g.add(sq);
    const rim = W.mesh(new THREE.TorusGeometry(.32, .03, 8, 28), rimM); rim.rotation.x = Math.PI / 2; rim.position.set(0, RIM, .3); g.add(rim);
    const net = new THREE.Mesh(new THREE.CylinderGeometry(.32, .2, .5, 12, 3, true), netM); net.position.set(0, RIM - .26, .3); g.add(net);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, .58), new THREE.MeshBasicMaterial({transparent: true})); sign.position.set(0, RIM + 1.55, -.08); g.add(sign);
    const glow = W.glow('255,200,120', 3.2, new THREE.Vector3(0, RIM + 1.55, -.2)); g.add(glow);
    hoops.push({g, net, sign, x: x2, glow});
  });
  /* the ball */
  const ballTex = ctex(512, 256, (x, w, h) => {const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FB923C'); g.addColorStop(1, '#C2410C'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) {x.fillStyle = `rgba(0,0,0,${Math.random() * .12})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2)} x.strokeStyle = '#1C1917'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); [w / 4, w * .75].forEach(px => {x.beginPath(); x.moveTo(px, 0); x.lineTo(px, h); x.stroke()}); x.beginPath(); x.ellipse(w / 2, h / 2, w * .12, h / 2, 0, 0, 6.283); x.stroke()});
  const ball = W.mesh(new THREE.SphereGeometry(.24, 32, 20), W.mat(0xffffff, {map: ballTex, roughness: .6})); scene.add(ball);
  const bShadow = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshBasicMaterial({map: glowTex('0,0,0'), transparent: true, opacity: .6, depthWrite: false})); bShadow.rotation.x = -Math.PI / 2; bShadow.position.y = .01; scene.add(bShadow);
  const HOME = new THREE.Vector3(0, 1.45, 1.9);
  /* state */
  let ri = -1, it, opts = [], state = 'wait', streak = 0, tries = 0, fly = null;
  const gp = document.getElementById('gp'), area = document.getElementById('ha');
  const pills = () => {document.getElementById('hr').textContent = `🏀 ${Math.max(0, ri) + (state === 'wait' ? 0 : 1)} / ${TOTAL}`};
  function signs(mark) {hoops.forEach((h, i) => {const o = opts[i]; const st2 = mark ? (o === it ? 'good' : mark === i ? 'bad' : '') : ''; if (h.sign.material.map) h.sign.material.map.dispose(); h.sign.material.map = labelTex(o.w, st2 === 'good' ? {bg: '#BBF7D0', bg2: '#22C55E', fg: '#052E16', edge: '#F0FDF4'} : st2 === 'bad' ? {bg: '#FECDD3', bg2: '#F43F5E', fg: '#4C0519', edge: '#FFF1F2'} : {bg: '#1E1B4B', bg2: '#312E81', fg: '#FDE68A', edge: '#FDE68A'}); h.sign.material.needsUpdate = true})}
  function round() {
    ri++; if (ri >= TOTAL) return done();
    it = pool[ri]; opts = shuf([it, ...foils(list, it, 2)]); me.cur = it; tries = 0;
    const gs = gapSentence(it);
    setPrompt(gp, gs ? `<div class="lab">FILL THE GAP</div><div class="g3-sent">${gs}</div>${hiOn(it) ? `<span class="hi">हिन्दी: ${esc(it.hi)}</span>` : ''}` : promptHTML(it, 'SHOOT THE WORD THAT MEANS'));
    signs(); hoops.forEach(h => {h.sign.scale.set(.01, .01, 1); W.tween(.5, k => h.sign.scale.set(k, k, 1), null, ease.back)});
    reset(); state = 'aim'; pills(); prog(ri / TOTAL);
  }
  function reset() {fly = null; ball.position.copy(HOME); ball.visible = true}
  function shoot(tx, power) {
    if (state !== 'aim') return; state = 'fly'; tries++;
    let hi = -1, bd = 9; HX.forEach((x2, i) => {const d = Math.abs(tx - x2); if (d < bd) {bd = d; hi = i}});
    const make = bd < .95, target = make ? new THREE.Vector3(HX[hi], RIM + .05, HZ + .3) : new THREE.Vector3(tx, RIM + .35, HZ + .1);
    const p0 = ball.position.clone(), apex = Math.max(p0.y, target.y) + 2 + power * .6, T = .95;
    SFX.tap(); tone(260, .2, 'sine', .08, 520);
    fly = {p0, target, apex, T, t: 0, make, hi, phase: 'arc', v: new THREE.Vector3()};
  }
  function score(hi) {
    const ok = opts[hi] === it, h = hoops[hi];
    W.tween(.6, (k, raw) => {const s = 1 + Math.sin(raw * Math.PI * 3) * .25 * (1 - raw); h.net.scale.set(1 / s, s, 1 / s)});
    if (ok) {
      me.right++; streak++; learn(me, it); signs(hi); const pts = 100 + (tries === 1 ? 50 : 0) + Math.min(streak - 1, 5) * 25; setScore(me, pts); comboFx(me, streak);
      SFX.win(); shout(me, tries === 1 ? (streak >= 3 ? `ON FIRE x${streak}! 🔥` : 'SWISH! 🏀') : 'SCORE! 🏀'); say(it.w);
      W.burst(new THREE.Vector3(h.x, RIM, HZ + .3), ['#FDE68A', '#F97316', '#ffffff', '#38BDF8', '#F472B6'], 90, 7, {size: .3, life: 1.4, lift: 3});
      spots.forEach(s => s.intensity = 2.2); W.tween(1.2, k => spots.forEach(s => s.intensity = lerp(2.2, .8, k)));
    } else {
      me.wrong++; streak = 0; learn(me, it); signs(hi); setScore(me, -20); SFX.bad(); hurt(me); shout(me, `Right word: "${it.w}"`);
    }
    pills(); later(me, 1700, round);
  }
  function done() {state = 'end'; prog(1); const f = me.right / TOTAL; later(me, 300, () => end(me, f >= .9 ? 3 : f >= .6 ? 2 : f > 0 ? 1 : 0, 'Buzzer beater! 🏀'))}
  gesture(me, area, g => {
    if (state !== 'aim') return;
    if (g.tap) {const hit = W.ray(g.e, hoops.map(h => h.sign)); if (hit.length) {const i = hoops.findIndex(h => h.sign === hit[0].object); return shoot(HX[i], .5)} return}
    if (g.dy > -30) return;
    const ang = Math.atan2(g.dx, -g.dy), tx = clamp(Math.tan(ang) * 6.9, -5, 5), power = clamp(-g.dy / 260, .3, 1.2);
    shoot(tx, power);
  });
  on(me, window, 'keydown', e => {if (state === 'aim' && e.key >= '1' && e.key <= '3') shoot(HX[+e.key - 1], .6)});
  W.onSize = (w, h) => {cam.fov = w / h < .7 ? 68 : 52; cam.updateProjectionMatrix()}; W.size();
  run(me, dt => {
    if (W.dead) return;
    if (fly) {
      if (fly.phase === 'arc') {
        fly.t = Math.min(1, fly.t + dt / fly.T); const k = fly.t;
        ball.position.x = lerp(fly.p0.x, fly.target.x, k); ball.position.z = lerp(fly.p0.z, fly.target.z, k);
        const a = fly.apex, y0 = fly.p0.y, y1 = fly.target.y; ball.position.y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * (2 * a - (y0 + y1) / 2) + k * k * y1;
        ball.rotation.x -= dt * 9;
        if (k >= 1) {
          if (fly.make) {fly.phase = 'drop'; fly.v.set(0, -2, 0); score(fly.hi)}
          else {fly.phase = 'bounce'; fly.v.set((Math.random() - .5) * 4, 2.5, 3.5); SFX.bad(); tone(140, .15, 'square', .06); shout(me, 'Missed! Try again'); streak = 0}
        }
      } else {
        fly.v.y -= 12 * dt; ball.position.addScaledVector(fly.v, dt); ball.rotation.x -= dt * 6;
        if (ball.position.y < .24) {ball.position.y = .24; fly.v.y = Math.abs(fly.v.y) * .55; fly.v.x *= .8; fly.v.z *= .8; if (fly.v.y > 1) tone(120, .05, 'sine', .08)}
        if (fly.phase === 'bounce' && Math.abs(fly.v.y) < .6 && fly.v.length() < 1.2) {fly = null; if (state === 'fly') {state = 'aim'; reset(); ball.scale.setScalar(.01); W.tween(.3, k2 => ball.scale.setScalar(Math.max(.01, k2)), null, ease.back)}}
        else if (fly && fly.phase === 'bounce' && ball.position.z > 6) {fly = null; if (state === 'fly') {state = 'aim'; reset()}}
      }
    } else if (state === 'aim') {ball.position.y = HOME.y + Math.abs(Math.sin(W.t * 3)) * .08}
    bShadow.position.set(ball.position.x, .01, ball.position.z); const sh = clamp(1 - ball.position.y / 6, .25, 1); bShadow.scale.set(sh, sh, 1);
    beams.forEach((b, i) => {b.rotation.z = (i - 1.5) * -.25 + Math.sin(W.t * .7 + i) * .15; spots[i].target.position.x = -4 + i * 2.6 + Math.sin(W.t * .7 + i) * 2});
    hoops.forEach((h, i) => h.glow.material.opacity = .6 + Math.sin(W.t * 3 + i) * .2);
    cam.position.set(Math.sin(W.t * .3) * .2, 2.5, 4.6); cam.lookAt(0, 2.75, -5);
    W.step(dt);
  });
  me.g3 = {opts: () => opts, shoot, state: () => state, HX};
  pills(); later(me, 600, round);
});

/* =====================================================================
   4. LETTER CUBES 3D — tap tumbling letter cubes in order to spell the word.
   ===================================================================== */
RUN.cubes = me => boot(me, () => {
  const list = words(me.pack, 3, 9), pool = pick(list, Math.min(8, list.length)), TOTAL = pool.length;
  me.el.innerHTML = hud(`<span class="pill" id="cr"></span>`) + `<div class="g3-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="g3-area" id="ca"></div><div class="gx-tools"><button id="chint">💡 Hint</button><button id="csay">🔊 Hear it</button><button id="cskip">⏭ Skip</button></div></div>`;
  const W = world(me, {fov: 45, exp: 1.1}); if (!W) throw new Error('webgl');
  const {scene, cam} = W;
  W.sky([[0, '#1C1208'], [.6, '#3B2412'], [1, '#5B3A1E']]);
  const L = W.light({sky: 0xffe9cf, ground: 0x2a1a0e, hi: .6, sun: 0xffe3b8, si: 1.6, pos: [-5, 12, 5], box: 7});
  const lamp = new THREE.PointLight(0xFFD08A, .8, 20); lamp.position.set(3, 6, -2); scene.add(lamp);
  /* wooden table + felt mat */
  const wood = ctex(1024, 1024, (x, w, h) => {
    for (let i = 0; i < 8; i++) {const y0 = i * 128; const g = x.createLinearGradient(0, y0, 0, y0 + 128); const l = 30 + Math.random() * 8; g.addColorStop(0, `hsl(25,55%,${l + 4}%)`); g.addColorStop(1, `hsl(22,58%,${l - 4}%)`); x.fillStyle = g; x.fillRect(0, y0, w, 128); x.fillStyle = 'rgba(20,8,0,.5)'; x.fillRect(0, y0 + 126, w, 3)}
    for (let i = 0; i < 260; i++) {x.strokeStyle = `rgba(30,12,0,${Math.random() * .25})`; x.lineWidth = Math.random() * 2 + .5; const y0 = Math.random() * h; x.beginPath(); x.moveTo(0, y0); for (let px = 0; px <= w; px += 64) x.lineTo(px, y0 + Math.sin(px / 90 + i) * 6); x.stroke()}
  });
  const table = W.mesh(new THREE.PlaneGeometry(26, 20), W.mat(0xffffff, {map: wood, roughness: .55}), false, true); table.rotation.x = -Math.PI / 2; scene.add(table);
  const feltTex = ctex(512, 512, (x, w, h) => {const g = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * .7); g.addColorStop(0, '#0F766E'); g.addColorStop(1, '#064E3B'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 8000; i++) {x.fillStyle = `rgba(255,255,255,${Math.random() * .04})`; x.fillRect(Math.random() * w, Math.random() * h, 1, 1)} x.strokeStyle = '#FBBF24'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28)});
  const felt = W.mesh(new THREE.BoxGeometry(9.4, .06, 5.6), W.mat(0xffffff, {map: feltTex, roughness: .95}), false, true); felt.position.set(0, .03, -.2); scene.add(felt);
  /* answer rack */
  const rack = W.mesh(new THREE.BoxGeometry(9.6, .25, 1.3), W.mat(0x7C2D12, {roughness: .4}), true, true); rack.position.set(0, .12, 3.5); scene.add(rack);
  const rackTop = W.mesh(new THREE.BoxGeometry(9.4, .04, 1.1), W.mat(0xFBBF24, {metalness: .6, roughness: .3}), false, true); rackTop.position.set(0, .26, 3.5); scene.add(rackTop);
  /* decor: pencil cup and a little plant for warmth */
  const cup = W.mesh(new THREE.CylinderGeometry(.6, .5, 1.4, 20), W.mat(0x1D4ED8, {roughness: .3})); cup.position.set(-5.9, .7, -1.8); scene.add(cup);
  ['#F43F5E', '#FACC15', '#22C55E'].forEach((c, i) => {const p = W.mesh(new THREE.CylinderGeometry(.06, .06, 2, 6), W.mat(c)); p.position.set(-5.9 + (i - 1) * .2, 1.6, -1.8); p.rotation.z = (i - 1) * .2; scene.add(p)});
  const pot = W.mesh(new THREE.CylinderGeometry(.55, .4, .8, 16), W.mat(0xC2410C)); pot.position.set(5.9, .4, -1.6); scene.add(pot);
  for (let i = 0; i < 7; i++) {const lf = W.mesh(new THREE.SphereGeometry(.35, 8, 6), W.mat(0x16A34A, {flatShading: true})); lf.scale.set(.6, 1.4, .3); lf.position.set(5.9 + Math.cos(i) * .3, 1.2 + Math.random() * .4, -1.6 + Math.sin(i) * .3); lf.rotation.set(rand(-.5, .5), i, rand(-.5, .5)); scene.add(lf)}
  /* cubes */
  const PAL = [[0xF43F5E, '#F43F5E'], [0xF59E0B, '#F59E0B'], [0x22C55E, '#22C55E'], [0x3B82F6, '#3B82F6'], [0xA855F7, '#A855F7'], [0x14B8A6, '#14B8A6'], [0xEC4899, '#EC4899']];
  const cubeTex = (ch, col) => ctex(256, 256, (x, w, h) => {const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E2E8F0'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = col; x.lineWidth = 22; rrect(x, 16, 16, w - 32, h - 32, 36); x.stroke(); x.font = `900 160px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(ch.toUpperCase(), w / 2, h / 2 + 10)});
  let cubes = [], ri = -1, it, word, need = 0, state = 'wait', t0 = 0, hints = 0, mist = 0, streak = 0;
  const gp = document.getElementById('gp'), area = document.getElementById('ca');
  const pills = () => {document.getElementById('cr').textContent = `🎲 ${Math.max(0, ri) + (state === 'wait' ? 0 : 1)} / ${TOTAL}`};
  const S0 = () => clamp(6.6 / Math.max(word.length, 5), .66, 1);
  const slotPos = i => {const n = word.length, s = S0() * 1.08; return new THREE.Vector3((i - (n - 1) / 2) * s, .26 + S0() / 2, 3.5)};
  function clear(cb) {
    const old = cubes; cubes = [];
    old.forEach((c, i) => {const p0 = c.m.position.clone(), r0 = c.m.rotation.x; W.tween(.5, k => {c.m.position.set(p0.x + k * (i % 2 ? 6 : -6), p0.y + Math.sin(k * Math.PI) * 2, p0.z - k * 3); c.m.rotation.x = r0 + k * 4; c.m.scale.setScalar(Math.max(.01, 1 - k))}, () => {scene.remove(c.m); c.m.geometry.dispose(); c.m.material.forEach(q => q.dispose()); c.mat.map.dispose()}, ease.inOut)});
    setTimeout(cb, old.length ? 380 : 0);
  }
  function round() {
    ri++; if (ri >= TOTAL) return done();
    it = pool[ri]; word = lw(it); need = 0; hints = 0; mist = 0; me.cur = it; state = 'drop';
    setPrompt(gp, promptHTML(it, 'UNSCRAMBLE THE WORD THAT MEANS')); pills(); prog(ri / TOTAL);
    const lets = [...word]; const extra = word.length <= 5 ? 2 : word.length <= 7 ? 1 : 0;
    for (let i = 0; i < extra; i++) {const a = 'abcdefghijklmnopqrstuvwxyz'.replace(new RegExp(`[${word}]`, 'g'), ''); lets.push(a[(Math.random() * a.length) | 0])}
    const n = lets.length, s = S0(), cols = Math.min(n, 5), rows = Math.ceil(n / cols), spots = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) spots.push([(c - (cols - 1) / 2) * 1.6 + rand(-.2, .2), (r - (rows - 1) / 2) * 1.7 - .5 + rand(-.2, .2)]);
    const order = shuf(lets.map((ch, i) => ({ch, i}))); let tries = 0;
    while (tries++ < 20 && order.map(o => o.ch).join('') === word) shuf(order);
    order.forEach((o, i) => {
      const [col, css2] = PAL[(Math.random() * PAL.length) | 0], mat = new THREE.MeshStandardMaterial({map: cubeTex(o.ch, css2), roughness: .3, metalness: 0, emissive: 0x000000});
      const m = W.mesh(new THREE.BoxGeometry(s, s, s), [mat, mat, mat, mat, mat, mat], true, true); scene.add(m);
      const [px, pz] = spots[i], restQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 * 0, rand(-.35, .35), 0));
      const fromQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(-6, 6), rand(-6, 6), rand(-6, 6)));
      const c = {m, ch: o.ch, mat, used: false, col, rest: new THREE.Vector3(px, s / 2 + .06, pz)};
      m.position.set(px + rand(-1, 1), 7 + i * .4, pz - 2); m.quaternion.copy(fromQ); m.visible = false; cubes.push(c);
      setTimeout(() => {
        if (W.dead) return; m.visible = true; const p0 = m.position.clone();
        W.tween(.85, (k, raw) => {m.position.x = lerp(p0.x, px, raw); m.position.z = lerp(p0.z, pz, raw); m.position.y = lerp(p0.y, c.rest.y, k); m.quaternion.copy(fromQ).slerp(restQ, Math.min(1, raw * 1.25))}, () => {if (!W.dead) tone(180 + Math.random() * 60, .06, 'triangle', .1)}, ease.bounce);
      }, 120 * i);
    });
    later(me, 120 * n + 700, () => {state = 'play'; t0 = W.t});
  }
  function tapCube(c) {
    if (state !== 'play' || c.used) return;
    if (c.ch !== word[need]) {
      mist++; me.wrong++; streak = 0; setScore(me, -10); SFX.bad(); shake(me, 5);
      c.mat.emissive.set(0x991B1B); const r0 = c.m.rotation.y; W.tween(.45, (k, raw) => {c.m.rotation.y = r0 + Math.sin(raw * Math.PI * 6) * .25 * (1 - raw)}, () => c.mat.emissive.set(0x000000));
      return;
    }
    c.used = true; const i = need++; SFX.tap(); tone(520 + i * 70, .1, 'triangle', .12);
    const p0 = c.m.position.clone(), p1 = slotPos(i), q0 = c.m.quaternion.clone(), q1 = new THREE.Quaternion();
    W.tween(.5, (k, raw) => {c.m.position.lerpVectors(p0, p1, k); c.m.position.y += Math.sin(raw * Math.PI) * 2.2; c.m.quaternion.copy(q0).slerp(q1, k); c.m.rotateY(raw * Math.PI * 2)}, () => {c.m.quaternion.copy(q1); W.burst(p1.clone().add(new THREE.Vector3(0, .5, 0)), ['#FDE68A', '#ffffff', c.col], 14, 3, {size: .25, grav: 3})}, ease.out);
    if (need >= word.length) {state = 'win'; later(me, 520, win)}
  }
  function win() {
    me.right++; streak++; learn(me, it); const tm = W.t - t0, bonus = Math.max(0, Math.round(60 - tm * 4));
    setScore(me, 80 + word.length * 12 + bonus - hints * 20 + (mist ? 0 : 40) + Math.min(streak - 1, 4) * 20); comboFx(me, streak);
    SFX.win(); say(it.w); shout(me, mist ? 'SPELLED! 🎲' : 'PERFECT! 🌟');
    cubes.filter(c => c.used).forEach((c, i) => setTimeout(() => {if (W.dead) return; const y0 = c.m.position.y; c.mat.emissive.set(0x4A3200); W.tween(.5, (k, raw) => c.m.position.y = y0 + Math.sin(raw * Math.PI) * .9); W.burst(c.m.position.clone().add(new THREE.Vector3(0, .6, 0)), ['#FDE68A', '#F472B6', '#38BDF8'], 16, 4, {size: .3, grav: 4})}, i * 80));
    later(me, 1500, () => clear(round));
  }
  function skip() {
    if (state !== 'play') return; state = 'win'; me.wrong++; streak = 0; learn(me, it); SFX.bad();
    let i = need; [...word.slice(need)].forEach(ch => {const c = cubes.find(q => !q.used && q.ch === ch); if (c) {c.used = true; const p0 = c.m.position.clone(), p1 = slotPos(i++), q0 = c.m.quaternion.clone(); c.mat.emissive.set(0x450a0a); W.tween(.5, (k, raw) => {c.m.position.lerpVectors(p0, p1, k); c.m.position.y += Math.sin(raw * Math.PI) * 1.5; c.m.quaternion.copy(q0).slerp(new THREE.Quaternion(), k)})}});
    shout(me, `It was "${it.w}"`); later(me, 1600, () => clear(round));
  }
  function done() {state = 'end'; prog(1); const f = me.right / TOTAL; later(me, 300, () => end(me, f >= .9 ? 3 : f >= .6 ? 2 : f > 0 ? 1 : 0, 'Cube master! 🎲'))}
  gesture(me, area, g => {if (!g.tap) return; const hit = W.ray(g.e, cubes.filter(c => !c.used).map(c => c.m)); if (hit.length) {const c = cubes.find(q => q.m === hit[0].object); if (c) tapCube(c)}});
  on(me, window, 'keydown', e => {if (state !== 'play' || e.ctrlKey || e.metaKey) return; const k = (e.key || '').toLowerCase(); if (/^[a-z]$/.test(k)) {const c = cubes.find(q => !q.used && q.ch === k && k === word[need]) || cubes.find(q => !q.used && q.ch === k); if (c) tapCube(c)}});
  document.getElementById('chint').onclick = () => {if (state !== 'play') return; const c = cubes.find(q => !q.used && q.ch === word[need]); if (!c) return; hints++; setScore(me, -20); SFX.tap(); W.tween(1.2, (k, raw) => c.mat.emissive.setRGB(.5 * Math.abs(Math.sin(raw * Math.PI * 4)), .4 * Math.abs(Math.sin(raw * Math.PI * 4)), 0), () => c.mat.emissive.set(0x000000), k => k)};
  document.getElementById('csay').onclick = () => {if (it) say(it.w)};
  document.getElementById('cskip').onclick = skip;
  W.onSize = (w, h) => {const port = w / h < .8; cam.fov = port ? 62 : 44; cam.updateProjectionMatrix()}; W.size();
  run(me, dt => {
    if (W.dead) return;
    const port = W.w / W.h < .8; cam.position.set(Math.sin(W.t * .2) * .3, port ? 12 : 9.2, port ? 8.4 : 7.8); cam.lookAt(0, 0, port ? .6 : .5);
    if (state === 'play') cubes.forEach((c, i) => {if (!c.used) c.m.position.y = c.rest.y + Math.max(0, Math.sin(W.t * 2.2 + i)) * .05});
    W.step(dt);
  });
  me.g3 = {cubes: () => cubes, tapCube, need: () => word && word[need], state: () => state};
  pills(); later(me, 500, round);
});

/* =====================================================================
   5. DEEP SEA WORD FISHING — hook the fish that carries the right word.
   ===================================================================== */
RUN.fish = me => boot(me, () => {
  const list = words(me.pack, 2, 12), pool = shuf(list), MAXC = Math.min(12, list.length), TIME = 100;
  me.el.innerHTML = hud(`<span class="pill" id="ft">⏱ ${TIME}</span><span class="pill" id="fc"></span>`) + `<div class="g3-wrap"><div class="ga-prompt gx-prompt" id="gp"></div><div class="g3-area" id="fa"></div><div class="g3-hint">Tap the water to drop your hook on a fish</div></div>`;
  const W = world(me, {fov: 50, exp: 1.15}); if (!W) throw new Error('webgl');
  const {scene, cam} = W;
  W.sky([[0, '#7DD3FC'], [.18, '#0EA5E9'], [.5, '#0369A1'], [1, '#062A44']]);
  scene.fog = new THREE.FogExp2(0x0A4B78, .028);
  const L = W.light({sky: 0xbaf2ff, ground: 0x0b2a3a, hi: .9, sun: 0xd9fbff, si: 1.2, pos: [3, 14, 8], box: 12});
  /* half-height of the view at the fish plane */
  let VH = 6, VW = 4;
  W.onSize = (w, h) => {cam.fov = w / h < .7 ? 62 : 48; cam.updateProjectionMatrix(); VH = Math.tan(cam.fov * Math.PI / 360) * 14; VW = VH * w / h};
  W.size(); cam.position.set(0, 0, 14); cam.lookAt(0, 0, 0);
  on(me, window, 'resize', () => setTimeout(() => {if (!W.dead) lanes()}, 50));
  /* sand, rocks, coral, seaweed */
  const sandTex = ctex(512, 512, (x, w, h) => {x.fillStyle = '#D6B97B'; x.fillRect(0, 0, w, h); for (let i = 0; i < 12000; i++) {x.fillStyle = `rgba(${Math.random() < .5 ? '120,90,40' : '255,240,200'},${Math.random() * .18})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2)}});
  sandTex.wrapS = sandTex.wrapT = THREE.RepeatWrapping; sandTex.repeat.set(6, 3);
  const sand = W.mesh(new THREE.PlaneGeometry(80, 30, 40, 10), W.mat(0xffffff, {map: sandTex, roughness: 1}), false, true); sand.rotation.x = -Math.PI / 2.15; sand.position.set(0, -7.4, -4);
  {const p = sand.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * .4) * .4 + Math.random() * .2); sand.geometry.computeVertexNormals()} scene.add(sand);
  const rockM = W.mat(0x475569, {flatShading: true, roughness: .9});
  for (let i = 0; i < 14; i++) {const r = W.mesh(new THREE.DodecahedronGeometry(rand(.5, 1.6), 0), rockM, true, true); r.position.set(rand(-18, 18), -6.6 + rand(-.3, .3), rand(-6, 2)); r.rotation.set(rand(0, 3), rand(0, 3), 0); r.scale.y = rand(.5, .9); scene.add(r)}
  const coralCols = [0xF472B6, 0xFB7185, 0xF97316, 0xA78BFA, 0xFACC15];
  for (let i = 0; i < 16; i++) {const g = new THREE.Group(), c = coralCols[i % 5], m = W.mat(c, {roughness: .6, emissive: c, emissiveIntensity: .15}); for (let k = 0; k < 5; k++) {const b = W.mesh(new THREE.CylinderGeometry(.07, .13, rand(.6, 1.4), 6), m); b.position.y = .4; b.rotation.set(rand(-.7, .7), 0, rand(-.7, .7)); g.add(b); const tip = W.mesh(new THREE.SphereGeometry(.13, 8, 6), m); tip.position.set(Math.sin(b.rotation.z) * -.6, .9, Math.sin(b.rotation.x) * .6); g.add(tip)} g.position.set(rand(-16, 16), -6.7, rand(-5, 2.5)); scene.add(g)}
  const weeds = [];
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group(), segs = 6 + (Math.random() * 4 | 0), m = W.mat(Math.random() < .5 ? 0x15803D : 0x22C55E, {roughness: .8, side: THREE.DoubleSide});
    let parent = g; const parts = [];
    for (let k = 0; k < segs; k++) {const s = new THREE.Group(); s.position.y = k ? .55 : 0; const leaf = W.mesh(new THREE.PlaneGeometry(.35, .62), m); leaf.position.y = .28; s.add(leaf); parent.add(s); parent = s; parts.push(s)}
    g.position.set(rand(-17, 17), -7, rand(-5, 1.5)); g.rotation.y = rand(0, 3); scene.add(g); weeds.push({parts, ph: rand(0, 6)});
  }
  /* light shafts from the surface */
  const shaftTex = ctex(64, 256, (x, w, h) => {const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(220,250,255,.55)'); g.addColorStop(1, 'rgba(220,250,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); const g2 = x.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.5, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g2; x.fillRect(0, 0, w, h)});
  const shafts = [];
  for (let i = 0; i < 7; i++) {const s = new THREE.Mesh(new THREE.PlaneGeometry(rand(1.5, 3.5), 18), new THREE.MeshBasicMaterial({map: shaftTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: rand(.35, .7), fog: false})); s.position.set(rand(-12, 12), 1, rand(-6, -1)); s.rotation.z = rand(-.35, -.15); scene.add(s); shafts.push(s)}
  /* surface and boat */
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(60, 2, 60, 1), new THREE.MeshBasicMaterial({color: 0xBAF2FF, transparent: true, opacity: .35, side: THREE.DoubleSide, fog: false})); scene.add(surf);
  const boat = new THREE.Group(); scene.add(boat);
  const hull = W.mesh(new THREE.CylinderGeometry(1.8, 1.1, .9, 4, 1, false, Math.PI / 4), W.mat(0xB45309, {roughness: .5})); hull.scale.set(1.4, 1, .5); boat.add(hull);
  const stripeB = W.mesh(new THREE.BoxGeometry(3.6, .14, .9), W.mat(0xFFFFFF)); stripeB.position.y = .38; boat.add(stripeB);
  const rod = W.mesh(new THREE.CylinderGeometry(.03, .05, 3.2, 6), W.mat(0x1F2937)); rod.position.set(1.1, 1.3, 0); rod.rotation.z = -.75; boat.add(rod);
  const tip = new THREE.Object3D(); tip.position.set(2.2, 2.45, 0); boat.add(tip);
  /* hook + line */
  const hook = new THREE.Group(); scene.add(hook);
  const hk = W.mesh(new THREE.TorusGeometry(.18, .04, 6, 16, Math.PI * 1.4), W.mat(0xE5E7EB, {metalness: .9, roughness: .2})); hk.rotation.z = Math.PI * .8; hk.position.y = -.15; hook.add(hk);
  const bob = W.mesh(new THREE.SphereGeometry(.16, 12, 10), W.mat(0xEF4444, {roughness: .3})); bob.position.y = .35; hook.add(bob);
  const lineG = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const line = new THREE.Line(lineG, new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: .8})); scene.add(line);
  /* bubbles */
  const NB = 70, bG = new THREE.BufferGeometry(), bP = new Float32Array(NB * 3), bV = []; for (let i = 0; i < NB; i++) {bP[i * 3] = rand(-16, 16); bP[i * 3 + 1] = rand(-7, 6); bP[i * 3 + 2] = rand(-4, 3); bV.push(rand(.6, 1.6))}
  bG.setAttribute('position', new THREE.BufferAttribute(bP, 3));
  scene.add(new THREE.Points(bG, new THREE.PointsMaterial({size: .22, map: glowTex('220,250,255'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})));
  /* fish */
  const FC = [[0xF97316, 0xFFFFFF], [0xFACC15, 0x1E3A8A], [0xEC4899, 0xFDF2F8], [0x22D3EE, 0x0E7490], [0xA3E635, 0x365314], [0xA78BFA, 0xF5F3FF]];
  const stripeTex = (c2) => ctex(256, 128, (x, w, h) => {x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#' + c2.toString(16).padStart(6, '0'); [.3, .55].forEach(o => x.fillRect(w * o, 0, w * .07, h)); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.25)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(255,255,255,.4)'); x.fillStyle = g; x.fillRect(0, 0, w, h)});
  const fishes = [];
  function makeFish(i) {
    const [c1, c2] = FC[i % FC.length], g = new THREE.Group(), bodyM = W.mat(c1, {map: stripeTex(c2), roughness: .35, metalness: .1});
    const body = W.mesh(new THREE.SphereGeometry(.6, 24, 16), bodyM); body.scale.set(1.5, .85, .55); g.add(body);
    const tail = W.mesh(new THREE.ConeGeometry(.45, .7, 4), W.mat(c1, {roughness: .4})); tail.rotation.z = Math.PI / 2; tail.scale.set(1, 1, .25); tail.position.x = -1.05; const tailP = new THREE.Group(); tailP.position.x = -.6; tail.position.x = -.4; tailP.add(tail); g.add(tailP);
    const fin = W.mesh(new THREE.ConeGeometry(.25, .5, 3), tail.material); fin.position.set(0, .5, 0); fin.scale.z = .3; g.add(fin);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshStandardMaterial({color: 0xffffff, roughness: .2})); eye.position.set(.55, .14, .26); g.add(eye);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(.065, 8, 6), new THREE.MeshBasicMaterial({color: 0x0f172a})); pup.position.set(.62, .15, .33); g.add(pup);
    const lab = new THREE.Sprite(new THREE.SpriteMaterial({transparent: true, depthWrite: false})); lab.position.set(0, 1.05, .3); lab.renderOrder = 5; lab.visible = false;
    const holder = new THREE.Group(); holder.add(g); holder.add(lab); scene.add(holder);
    const f = {holder, g, tailP, lab, it: null, dir: Math.random() < .5 ? 1 : -1, sp: rand(1.1, 2), y: 0, ph: rand(0, 6), state: 'swim', bodyM};
    fishes.push(f); return f;
  }
  function setLabel(f, it2) {f.it = it2; if (f.lab.material.map) f.lab.material.map.dispose(); f.lab.material.map = labelTex(it2.w, {bg: '#FFFFFF', bg2: '#E0F2FE', edge: '#0EA5E9'}); f.lab.material.needsUpdate = true; f.lab.visible = true; f.lab.scale.set(2.6, .65, 1); f.lab.material.opacity = 1}
  const NF = 5; for (let i = 0; i < NF; i++) makeFish(i);
  const gpEl = document.getElementById('gp');
  const topY = () => {const H0 = me.stage.clientHeight || 1, b = 62 + gpEl.offsetTop + gpEl.offsetHeight; return VH - clamp(b / H0, .1, .5) * 2 * VH};
  let LY = [], SY = 4;
  const lanes = () => {const t0 = topY(); SY = t0 - .35; const top = t0 - 1.9, bot = -VH + 1.5; LY = Array.from({length: NF}, (_, i) => lerp(top, bot, i / (NF - 1)))};
  function placeFish() {lanes(); const ids = shuf([...Array(NF).keys()]); fishes.forEach((f, i) => {f.li = ids[i]; f.y = LY[f.li]; f.holder.position.set(rand(-VW + 1.5, VW - 1.5), f.y, 0); f.state = 'swim'; f.holder.visible = true; f.holder.rotation.z = 0})}
  /* state */
  let caught = 0, ci = -1, it = null, left = TIME, state = 'wait', streak = 0, H = {x: 0, y: 0, tx: 0, ty: 0, moving: false, fish: null, reel: false};
  const gp = document.getElementById('gp'), area = document.getElementById('fa');
  const pills = () => {document.getElementById('fc').textContent = `🐟 ${caught} / ${MAXC}`};
  function target() {
    ci++; if (caught >= MAXC) return done(); it = pool[ci % pool.length]; me.cur = it;
    const fs = foils(list, it, NF - 1); const order = shuf(fishes.filter(f => f.state === 'swim'));
    order.forEach((f, i) => {setLabel(f, i === 0 ? it : fs[(i - 1) % fs.length]); f.lab.scale.set(.1, .03, 1); W.tween(.4, k => f.lab.scale.set(2.6 * k, .65 * k, 1), null, ease.back)});
    setPrompt(gp, it.emo ? promptHTML(it) : hiOn(it) ? `<div class="lab">CATCH THE ENGLISH WORD FOR</div><div class="g3-hindi">${esc(it.hi)}</div><span class="hi">${esc(it.h)}</span>` : promptHTML(it, 'CATCH THE WORD THAT MEANS'));
    requestAnimationFrame(lanes); state = 'play'; pills(); prog(caught / MAXC);
  }
  function cast(px, py) {if (state !== 'play' || H.moving || H.fish) return; H.linger = 0; H.tx = clamp(px, -VW + .4, VW - .4); H.ty = clamp(py, -VH + .8, SY - .6); H.moving = true; tone(900, .15, 'sine', .07, 300)}
  function hooked(f) {
    H.moving = false; H.linger = 0; H.fish = f; f.state = 'hooked'; tone(300, .1, 'square', .06, 600);
    if (f.it === it) {
      caught++; me.right++; streak++; learn(me, it); setScore(me, 100 + Math.min(streak - 1, 5) * 25 + (hiOn(it) ? 20 : 0)); comboFx(me, streak); SFX.ok();
      shout(me, streak >= 3 ? `FISH FRENZY x${streak}! 🎣` : 'CAUGHT! 🐟'); say(it.w); H.reel = true; state = 'reel'; pills();
    } else {
      me.wrong++; streak = 0; setScore(me, -15); SFX.bad(); shake(me, 6); shout(me, 'Wrong fish!'); f.bodyM.emissive.set(0x7F1D1D);
      later(me, 450, () => {f.state = 'flee'; f.dir = f.holder.position.x > 0 ? 1 : -1; f.bodyM.emissive.set(0x000000); H.fish = null; W.burst(f.holder.position.clone(), ['#BAE6FD', '#ffffff'], 16, 3, {grav: -2, size: .3})});
    }
  }
  function landed(f) {
    W.burst(new THREE.Vector3(f.holder.position.x, VH - .9, 0), ['#BAE6FD', '#ffffff', '#38BDF8', '#FDE68A'], 60, 6, {size: .4, lift: 2});
    SFX.boom(); f.holder.visible = false; f.state = 'gone'; H.fish = null; H.reel = false;
    later(me, 500, () => {f.state = 'swim'; f.holder.visible = true; f.holder.rotation.z = 0; f.dir = Math.random() < .5 ? 1 : -1; f.holder.position.set(f.dir > 0 ? -VW - 2 : VW + 2, f.y, 0); target()});
  }
  function done() {state = 'end'; prog(1); later(me, 300, () => end(me, caught >= 10 ? 3 : caught >= 6 ? 2 : caught >= 3 ? 1 : 0, caught >= MAXC ? 'Full net! 🎣' : "Time's up! 🎣"))}
  gesture(me, area, g => {if (!g.tap) return; const p = W.planeAt(g.e, new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)); if (p) cast(p.x, p.y)});
  run(me, dt => {
    if (W.dead) return; const t = W.t;
    if (state === 'play' || state === 'reel') {left -= dt; const e = document.getElementById('ft'); if (e) e.textContent = '⏱ ' + Math.ceil(Math.max(0, left)); if (left <= 0 && state === 'play') return done()}
    /* surface, boat and rod tip */
    if (LY.length) fishes.forEach(f => f.y = lerp(f.y, LY[f.li], Math.min(1, dt * 2)));
    const sy = SY; surf.position.set(0, sy, 1); {const p = surf.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (p.getY(i) > 0 ? 1 : -1) + (p.getY(i) > 0 ? Math.sin(p.getX(i) * .5 + t * 2) * .12 : 0)); p.needsUpdate = true}
    boat.position.set(-VW * .25, sy + .25 + Math.sin(t * 1.5) * .08, .5); boat.rotation.z = Math.sin(t * 1.2) * .04;
    const tp = new THREE.Vector3(); tip.getWorldPosition(tp);
    /* hook */
    if (!H.moving && !H.fish && state !== 'reel') {H.tx = tp.x; H.ty = sy - .8}
    if (H.fish && H.reel) {H.tx = H.x; H.ty = sy - .4}
    const sp = H.moving ? 22 : H.reel ? 5 : 8, dx = H.tx - H.x, dy = H.ty - H.y, d = Math.hypot(dx, dy);
    if (d > .02) {const k = Math.min(1, sp * dt / d); H.x += dx * k; H.y += dy * k} else if (H.moving) {H.moving = false; H.linger = .45}
    H.linger = Math.max(0, (H.linger || 0) - dt); const near = (H.moving && d < 1.1) || H.linger > 0;
    hook.position.set(H.x, H.y + Math.sin(t * 3) * .05, .3);
    const lp = lineG.attributes.position; lp.setXYZ(0, tp.x, tp.y, tp.z); lp.setXYZ(1, H.x, H.y + .5, .3); lp.needsUpdate = true;
    if (H.fish && H.reel && H.y > sy - .55) landed(H.fish);
    /* fish */
    fishes.forEach((f, i) => {
      const h = f.holder;
      if (f.state === 'swim' || f.state === 'flee') {
        const v = f.sp * (f.state === 'flee' ? 4 : 1) * (state === 'end' ? .4 : 1); h.position.x += f.dir * v * dt; h.position.y = f.y + Math.sin(t * 1.3 + f.ph) * .25;
        if (f.state === 'swim' && (h.position.x > VW - 1.4 && f.dir > 0 || h.position.x < -VW + 1.4 && f.dir < 0)) f.dir *= -1;
        if (f.state === 'flee' && Math.abs(h.position.x) > VW + 3) {f.state = 'swim'; f.dir *= -1; h.position.x = f.dir > 0 ? -VW - 1.5 : VW + 1.5}
        if (near && !H.fish && f.state === 'swim' && state === 'play' && Math.abs(h.position.x - H.x) < 1.15 && Math.abs(h.position.y - H.y) < .7) hooked(f);
      } else if (f.state === 'hooked') {h.position.x = lerp(h.position.x, H.x, Math.min(1, dt * 10)); h.position.y = H.y - .45; h.rotation.z = Math.sin(t * 20) * .25 + (H.reel ? .5 * f.dir : 0)}
      f.g.scale.x = lerp(f.g.scale.x, f.dir, Math.min(1, dt * 8)); f.tailP.rotation.y = Math.sin(t * (f.state === 'hooked' ? 22 : 8) + f.ph) * .6;
    });
    /* scenery motion */
    const bp = bG.attributes.position.array; for (let i = 0; i < NB; i++) {bp[i * 3 + 1] += bV[i] * dt; bp[i * 3] += Math.sin(t * 2 + i) * dt * .2; if (bp[i * 3 + 1] > VH) {bp[i * 3 + 1] = -VH - 1; bp[i * 3] = rand(-16, 16)}} bG.attributes.position.needsUpdate = true;
    weeds.forEach(w2 => w2.parts.forEach((s, k) => s.rotation.z = Math.sin(t * 1.4 + w2.ph + k * .5) * .12));
    shafts.forEach((s, i) => s.material.opacity = .35 + Math.sin(t * .6 + i * 1.7) * .2);
    cam.position.set(Math.sin(t * .2) * .3, Math.sin(t * .27) * .15, 14); cam.lookAt(0, 0, 0);
    W.step(dt);
  });
  me.g3 = {fishes, state: () => state, cast, it: () => it, H};
  placeFish(); pills(); later(me, 600, target);
});

/* refresh the counts that games.js already drew ("… · 20 games") */
if (typeof S !== 'undefined' && (S.v === 'home' || S.v === 'games')) render();
})();
