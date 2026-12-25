/* AURA 3D lessons: the viewer. Draws one scene from scenes.js, lights up the parts the current step talks about,
   writes textbook-style labels with pointer lines, and lets the student drag to turn the model.
   Uses the three.js r128 copy the site already has (games/vendor/three-r128). No other library. */
(function () {
'use strict';
const A = window.AuraBrain = window.AuraBrain || {};
A.scenes = A.scenes || {};
A.base = A.base || (document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : '');
A.three = A.three || A.base + '../../games/vendor/three-r128/three.min.js';
const TAU = Math.PI * 2, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), files = new Map();
const CREDIT = { male: 'Anatomy: BodyParts3D © DBCLS, CC BY 4.0, simplified', female: 'Anatomy: Human Reference Atlas, HuBMAP (Browne, Schlehlein), CC BY 4.0, simplified' };
let T, cur = null, lib = null;

function three() {
  if (window.THREE) return Promise.resolve();
  return lib || (lib = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = A.three; s.onload = ok; s.onerror = () => { lib = null; no(new Error('three.js did not load')); };
    document.head.append(s);
  }));
}
/* one organ file, made by anatomy.py */
function organFile(name) {
  if (!files.has(name)) {
    const got = A.models && A.models[name]
      ? Promise.resolve(Uint8Array.from(atob(A.models[name]), c => c.charCodeAt(0)).buffer)
      : fetch(A.base + 'models/' + name + '.bin' + (A.version ? '?v=' + A.version : '')).then(r => { if (!r.ok) throw new Error('model ' + r.status); return r.arrayBuffer(); });
    files.set(name, got.then(b => {
      const n = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
      return { head, b, at: 4 + n };
    }).catch(e => { files.delete(name); throw e; }));
  }
  return files.get(name);
}

/* ---------- the building kit every scene gets ---------- */
function kit(c) {
  const lin = x => new T.Color(x).convertSRGBToLinear(), g = c.g, parts = c.parts, V = (x, y, z) => new T.Vector3(x || 0, y || 0, z || 0);
  const mat = (color, o) => {
    o = Object.assign({ rim: .2 }, o);
    const rim = o.rim; delete o.rim;
    if (o.emissive != null) o.emissive = lin(o.emissive);
    const m = new T.MeshStandardMaterial(Object.assign({ color: lin(color), roughness: .46, metalness: 0, envMap: c.env, envMapIntensity: .42 }, o));
    if (o.opacity < 1) { m.transparent = true; m.depthWrite = false; }
    m.userData.o = m.opacity;
    /* a soft light on the edges, so round parts read as round on a small screen */
    m.onBeforeCompile = s => {
      s.uniforms.rim = { value: lin(color).lerp(new T.Color(1, 1, 1), .35).multiplyScalar(rim) };
      s.fragmentShader = 'uniform vec3 rim;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=rim*pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),2.6);');
    };
    return m;
  };
  const isMat = m => m && m.isMaterial;
  const add = (geo, m, p, to) => { const o = new T.Mesh(geo, isMat(m) ? m : mat(m)); if (p) o.position.set(p[0], p[1], p[2] || 0); (to || g).add(o); return o; };
  const curve = (pts, closed) => new T.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(p[0], p[1], p[2])), !!closed);
  const k = {
    T, V, g, lin, mat, add, curve, TAU, clamp, small: c.small,
    glass: (color, a, o) => mat(color, Object.assign({ opacity: a == null ? .25 : a, side: T.DoubleSide, roughness: .2, rim: .9 }, o)),
    glow: (color, i) => mat(color, { emissive: color, emissiveIntensity: i == null ? .55 : i }),
    group: to => { const x = new T.Group(); (to || g).add(x); return x; },
    ball: (r, m, p, to) => add(new T.SphereGeometry(r, r > .3 ? 40 : 18, r > .3 ? 28 : 12), m, p, to),
    box: (w, h, d, m, p, to) => add(new T.BoxGeometry(w, h, d), m, p, to),
    cyl: (r1, r2, h, m, p, to) => add(new T.CylinderGeometry(r1, r2, h, 28), m, p, to),
    cone: (r, h, m, p, to) => add(new T.ConeGeometry(r, h, 24), m, p, to),
    ring: (r, t, m, p, to, arc) => add(new T.TorusGeometry(r, t, 14, 48, arc || TAU), m, p, to),
    tube: (pts, r, m, o, to) => { o = o || {}; const cv = pts.isCurve || pts.getPointAt ? pts : curve(pts, o.closed); return add(new T.TubeGeometry(cv, o.seg || Math.max(28, (pts.length || 8) * 7), r, 12, !!o.closed), m, null, to); },
    /* a sphere pushed into another shape: fn changes the point in place */
    blob: (fn, m, p, to, d) => { const q = new T.SphereGeometry(1, d || 48, Math.round((d || 48) * .7)), a = q.attributes.position, v = V(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); fn(v); a.setXYZ(i, v.x, v.y, v.z); } q.computeVertexNormals(); return add(q, m, p, to); },
    stick: (a, b, r, m, to) => { a = V(...a); b = V(...b); const d = b.clone().sub(a), o = add(new T.CylinderGeometry(r, r, d.length(), 14), m, null, to); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; },
    arrow: (a, b, color, r, to) => { r = r || .05; const x = new T.Group(), m = k.glow(color, .35); (to || g).add(x); x.mid = new T.Object3D(); x.add(x.mid); const s = add(new T.CylinderGeometry(r, r, 1, 14), m, null, x), h = add(new T.ConeGeometry(r * 2.6, r * 6, 20), m, null, x); x.set = (p, q) => { p = V(...p); q = V(...q); const d = q.clone().sub(p), L = Math.max(.001, d.length()), H = Math.min(r * 6, L * .6); x.visible = L > .02; x.position.copy(p); x.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); s.scale.y = L - H; s.position.y = (L - H) / 2; h.scale.setScalar(H / (r * 6)); h.position.y = L - H / 2; x.mid.position.y = L / 2; return x; }; return x.set(a, b); },
    line: (pts, color, a) => { const l = new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p => V(...p))), new T.LineBasicMaterial({ color: lin(color), transparent: true, opacity: a == null ? .7 : a })); l.material.userData.o = l.material.opacity; g.add(l); return l; },
    /* many small balls in one draw call; at(i, vector, t) places each one and returns its size (1 is normal, 0 hides it) */
    swarm: (n, r, m, at, to) => { const s = new T.InstancedMesh(new T.SphereGeometry(r, 12, 9), isMat(m) ? m : mat(m), n), M = new T.Matrix4(), p = V(), q = new T.Quaternion(), z = V(); s.frustumCulled = false; (to || g).add(s); c.tick.push(t => { if (!s.visible) return; for (let i = 0; i < n; i++) { const e = at(i, p, t); z.setScalar(e == null ? 1 : Math.max(1e-4, e)); M.compose(p, q, z); s.setMatrixAt(i, M); } s.instanceMatrix.needsUpdate = true; }); return s; },
    /* balls that run along a path, for blood, air, food and signals */
    flow: (pts, m, o, to) => { o = Object.assign({ n: 26, r: .05, v: .12, wob: .04 }, o); const cv = pts.getPointAt ? pts : curve(pts, o.closed), L = cv.getSpacedPoints(240); return k.swarm(o.n, o.r, m, (i, p, t) => { const u = ((i / o.n + t * o.v) % 1 + 1) % 1, f = u * 240, j = Math.floor(f); p.lerpVectors(L[j], L[Math.min(240, j + 1)], f - j); const w = o.wob; p.x += w * Math.sin(i * 12.9); p.y += w * Math.sin(i * 7.3 + 2); p.z += w * Math.sin(i * 4.1 + 4); return o.open === false ? 1 : clamp(Math.min(u, 1 - u) * 14, 0, 1); }, to); },
    /* names a part, so steps can light it up and labels can point at it. at: the label's point in scene units */
    part: (name, o, at, more) => { const l = (Array.isArray(o) ? o : [o]).filter(Boolean), ms = new Set(); l.forEach(x => x.traverse(y => { if (y.material) [].concat(y.material).forEach(m => ms.add(m)); })); const p = parts[name] = Object.assign({ name, objs: l, ms: [...ms], e: 1, to: 1, at: at ? (at.isObject3D ? at : V(...at)) : null }, more); return p; },
    /* loads an organ and makes each group a part. how: {group: [colour, material options, label point]} */
    organ: async (name, how, place, to) => {
      const f = await organFile(name); if (c.dead) return {}; f.head.source.forEach(x => c.sources.add(CREDIT[x]));
      const G = k.group(to), out = { root: G }, s = f.head.scale;
      for (const h of f.head.groups) {
        const w = how[h.n]; if (!w) continue;
        const geo = new T.BufferGeometry(), at = f.at + h.at, q = new Int16Array(f.b, at, h.v * 3), xyz = new Float32Array(h.v * 3);
        for (let i = 0; i < xyz.length; i++) xyz[i] = q[i] * s;
        geo.setAttribute('position', new T.BufferAttribute(xyz, 3));
        geo.setIndex(new T.BufferAttribute(new Uint16Array(f.b, at + Math.ceil(h.v * 6 / 4) * 4, h.i), 1)); geo.computeVertexNormals();
        const o = out[h.n] = add(geo, isMat(w[0]) ? w[0] : mat(w[0], w[1]), null, G);
        const b = h.box, mid = V((b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, (b[0][2] + b[1][2]) / 2);
        const tip = new T.Object3D(); tip.position.copy(w[2] ? V(...w[2]) : mid); G.add(tip); o.userData.mid = mid;
        k.part(h.n, o, tip);
      }
      if (place) { if (place.s) G.scale.setScalar(place.s); if (place.p) G.position.set(...place.p); if (place.r) G.rotation.set(...place.r); }
      return out;
    },
    /* cuts a material open with a plane that turns with the model: everything on the side n points to is kept */
    cut: (ms, n, d) => { const p = { n: V(...n).normalize(), d, w: new T.Plane() }; c.cuts.push(p); [].concat(ms).forEach(m => { m.clippingPlanes = (m.clippingPlanes || []).concat(p.w); m.side = T.DoubleSide; }); return p; },
    /* where on the clock a step started, so a story can restart with its step */
    since: () => c.t - c.t0, on: name => parts[name] ? parts[name].e : 0, step: () => c.i, tick: f => c.tick.push(f),
    loop: (t, len, pause) => clamp((t % (len + (pause || 0))) / len, 0, 1), ease: x => x * x * (3 - 2 * x),
  };
  return k;
}
/* small light studio that shiny parts reflect */
function studio(r) {
  const s = new T.Scene(), p = (w, h, col, i, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new T.Color(0x1b2745);
  p(6, 4, 0xffffff, 5, 0, 6, 3); p(3, 6, 0xffe2c0, 3, 6, 1, 3); p(3, 6, 0x9cc7ff, 3.2, -6, 1, 1); p(8, 3, 0x334a7a, 1, 0, -6, 0);
  const g = new T.PMREMGenerator(r), e = g.fromScene(s, .05).texture; g.dispose(); s.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } });
  return e;
}

/* ---------- labels: two columns with pointer lines, as in a textbook figure ---------- */
function labels(c) {
  const NS = 'http://www.w3.org/2000/svg', box = document.createElement('div'), svg = document.createElementNS(NS, 'svg');
  box.className = 'ab-labels'; box.append(svg); c.el.append(box);
  let list = [];
  const v = new T.Vector3();
  return {
    box,
    set(ids, text) {
      list.forEach(l => { l.d.remove(); l.p.remove(); l.o.remove(); });
      list = ids.filter(id => c.parts[id] && c.parts[id].at).map(id => {
        const d = document.createElement('span'), p = document.createElementNS(NS, 'polyline'), o = document.createElementNS(NS, 'circle');
        d.textContent = text(id); o.setAttribute('r', 3.2); svg.append(p, o); box.append(d);
        return { id, d, p, o, side: 0 };
      });
      list.forEach(l => { l.w = l.d.offsetWidth; l.h = l.d.offsetHeight; });
    },
    place(W, H) {
      if (!list.length) return;
      for (const l of list) {
        const a = c.parts[l.id].at;
        a.isObject3D ? a.getWorldPosition(v) : c.g.localToWorld(v.copy(a));
        v.project(c.cam); l.x = (v.x + 1) / 2 * W; l.y = (1 - v.y) / 2 * H;
      }
      if (!list[0].side) {                      /* choose sides once per step: left half goes left, but keep the columns even */
        const s = [...list].sort((a, b) => a.x - b.x), half = Math.ceil(s.length / 2);
        let left = s.filter(l => l.x < W / 2).length; left = clamp(left, s.length - half, half);
        s.forEach((l, i) => { l.side = i < left ? -1 : 1; });
      }
      for (const side of [-1, 1]) {
        const s = list.filter(l => l.side === side).sort((a, b) => a.y - b.y), top = c.pad.t + 4, end = H - c.pad.b - 4;
        let y = top; s.forEach(l => { l.ty = Math.max(y, l.y - l.h / 2); y = l.ty + l.h + 5; });
        let over = y - 5 - end; if (over > 0) for (let i = s.length - 1, m = end; i >= 0; i--) { s[i].ty = Math.min(s[i].ty, m - s[i].h); m = s[i].ty - 5; }
        s.forEach(l => {
          const tx = side < 0 ? 8 : W - 8 - l.w; l.sy = l.sy == null ? l.ty : l.sy + (l.ty - l.sy) * .25;
          l.d.style.transform = `translate(${tx.toFixed(1)}px,${l.sy.toFixed(1)}px)`;
          const ex = side < 0 ? tx + l.w + 2 : tx - 2, ey = l.sy + l.h / 2, kx = ex - side * 10;
          l.p.setAttribute('points', `${ex.toFixed(1)},${ey.toFixed(1)} ${kx.toFixed(1)},${ey.toFixed(1)} ${l.x.toFixed(1)},${l.y.toFixed(1)}`);
          l.o.setAttribute('cx', l.x.toFixed(1)); l.o.setAttribute('cy', l.y.toFixed(1));
        });
      }
    },
  };
}

function stop() {
  if (!cur) return;
  const c = cur; cur = null; c.dead = true; cancelAnimationFrame(c.raf); c.ro && c.ro.disconnect();
  if (c.scene) c.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => m.dispose()); });
  if (c.env) c.env.dispose();
  if (c.r) { c.r.dispose(); c.r.forceContextLoss && c.r.forceContextLoss(); c.r.domElement.remove(); }
  c.lab && c.lab.box.remove(); c.el.classList.remove('ab-view');
}

/* Opens a scene in el. opt: {step, label: id => text, pad: {t, b}, still} */
async function mount(el, id, opt) {
  opt = opt || {};
  const make = A.scenes[id]; if (!make) throw new Error('no scene ' + id);
  await three(); stop(); T = window.THREE;
  const small = Math.min(innerWidth, innerHeight) < 700, c = cur = { el, id, small, parts: {}, tick: [], cuts: [], i: 0, t: 0, t0: 0, sources: new Set(), pad: Object.assign({ t: 0, b: 0 }, opt.pad), dead: false };
  const r = c.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: !!opt.still });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 2)); r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.LinearToneMapping; r.toneMappingExposure = .78; r.localClippingEnabled = true;
  c.env = studio(r); c.scene = new T.Scene(); c.cam = new T.PerspectiveCamera(30, 1, .1, 200); c.g = new T.Group();
  const key = new T.DirectionalLight(0xfff1e0, 1.15), fill = new T.DirectionalLight(0x9cc4ff, .55); key.position.set(3, 5, 6); fill.position.set(-5, 1, 2);
  c.scene.add(c.g, key, fill, new T.HemisphereLight(0xdfe9ff, 0x2a3350, .35));
  el.classList.add('ab-view'); r.domElement.setAttribute('aria-hidden', 'true'); r.domElement.style.transform = 'none'; el.append(r.domElement);
  try { c.s = await make(kit(c)) || {}; } catch (e) { if (!c.dead) stop(); throw e; }
  if (c.dead) return null;
  c.lab = labels(c); c.text = opt.label || (x => x);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, at = new T.Vector3(), eye = new T.Vector3(), want = { at: new T.Vector3(), eye: new T.Vector3() };
  let W = 0, H = 0, yaw = 0, tilt = 0, hold = 0, px = null, py = 0, first = true;
  const pointers = new Set();
  c.aim = () => {
    const v = Object.assign({ eye: [0, .3, 1], at: [0, 0, 0], w: 4, h: 4 }, c.s.view, (c.s.steps[c.i] || {}).view);
    const names = (c.s.steps[c.i] || {}).labels || [], side = names.length ? clamp(W * .17, 52, 130) : 14, iw = Math.max(90, W - side * 2), ih = Math.max(70, H - c.pad.t - c.pad.b - 16);
    const hh = Math.max(v.h / ih, v.w / iw) * H, d = hh / 2 / Math.tan(15 * Math.PI / 180);
    const off = (c.pad.t - c.pad.b) / 2 / H * hh;                     /* keep the model between the bars */
    want.at.set(v.at[0], v.at[1] + off, v.at[2] || 0); want.eye.set(...v.eye).normalize().multiplyScalar(d).add(want.at);
  };
  c.size = () => { W = el.clientWidth || 320; H = el.clientHeight || 240; r.setSize(W, H, false); c.cam.aspect = W / H; c.cam.updateProjectionMatrix(); c.aim(); first = true; if (c.still) c.draw(c.t); };
  const k = r.domElement; k.style.touchAction = 'none';
  k.onpointerdown = e => { pointers.add(e.pointerId); px = e.clientX; py = e.clientY; try { k.setPointerCapture(e.pointerId); } catch (x) { /* the pointer is already gone */ } };
  k.onpointermove = e => { if (px == null || pointers.size > 1) return; yaw += (e.clientX - px) * .01; tilt = clamp(tilt + (e.clientY - py) * .006, -.9, .9); px = e.clientX; py = e.clientY; hold = 4; };
  k.onpointerup = k.onpointercancel = e => { pointers.delete(e.pointerId); px = null; };
  c.step = i => {
    i = clamp(i, 0, c.s.steps.length - 1); c.i = i; c.t0 = c.t; const s = c.s.steps[i], f = s.focus;
    for (const p of Object.values(c.parts)) p.to = (s.hide || []).includes(p.name) || (s.only && !s.only.includes(p.name)) ? 0 : (s.ghost || []).includes(p.name) ? .36 : !f || f.includes(p.name) ? 1 : s.dim == null ? .16 : s.dim;
    c.lab.set(s.labels || [], c.text); yaw = yaw - Math.round(yaw / TAU) * TAU; hold = 0; c.back = 1; c.aim(); c.s.step && c.s.step(i);
  };
  const paint = dt => {
    const z = parseFloat(el.style.getPropertyValue('--z')) || 1, e = first ? 1 : 1 - Math.exp(-dt * 4.5);
    if (hold > 0) hold -= dt; else { yaw *= 1 - Math.min(1, dt * (c.back ? 2.5 : .5)); tilt *= 1 - Math.min(1, dt * (c.back ? 2.5 : .5)); }
    at.lerp(want.at, e); eye.lerp(want.eye, e); first = false;
    c.cam.position.copy(eye).sub(at).divideScalar(z).add(at); c.cam.lookAt(at);
    c.g.rotation.set(tilt, yaw + (calm || c.s.sway === 0 ? 0 : Math.sin(c.t * .45) * (c.s.sway || .28)), 0); c.g.updateMatrixWorld(true);
    for (const p of c.cuts) { p.w.set(p.n, -p.d); p.w.applyMatrix4(c.g.matrixWorld); }
    for (const p of Object.values(c.parts)) {
      if (Math.abs(p.e - p.to) > .002) p.e += (p.to - p.e) * (e === 1 ? 1 : Math.min(1, dt * 6)); else p.e = p.to;
      for (const m of p.ms) { const o = m.userData.o == null ? 1 : m.userData.o, x = o * p.e; m.opacity = x; m.transparent = x < .985; m.depthWrite = x > .6; }
      for (const o of p.objs) o.visible = p.e > .015 && !p.off;
    }
    for (const f of c.tick) f(c.t, dt);
    c.s.update && c.s.update(c.t, dt, c.t - c.t0);
    r.render(c.scene, c.cam); c.lab.place(W, H);
  };
  c.draw = t => { const dt = t - c.t; c.t = t; first = true; paint(Math.max(.001, dt)); };
  c.size(); c.step(opt.step || 0);
  c.still = !!opt.still;
  if (window.ResizeObserver) { c.ro = new ResizeObserver(() => { if (el.clientWidth !== W || el.clientHeight !== H) c.size(); }); c.ro.observe(el); }
  let last = 0;
  const loop = now => {
    if (c.dead) return; if (!el.isConnected) { stop(); return; }
    c.raf = requestAnimationFrame(loop); if (document.hidden || now - last < 30 || !el.clientWidth) return;
    const dt = Math.min(.06, (now - last) / 1000); last = now; if (!c.paused) c.t += dt; paint(dt);
  };
  if (opt.still) c.draw(.01); else c.raf = requestAnimationFrame(loop);
  return c;
}
Object.assign(A, { mount, stop, step: i => cur && cur.step(i), draw: t => cur && cur.draw(t), current: () => cur, organFile, pause: x => { if (cur) cur.paused = x; } });
})();
