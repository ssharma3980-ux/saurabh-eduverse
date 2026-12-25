import * as THREE from '../games/vendor/three-r160/three.module.min.js';
import { BODIES, PLANETS, ERAS, QUIZ } from './data.js?v=1';

const $ = s => document.querySelector(s), AU = 149.6, C = .299792; // million km, million km per second
let lang = 'en';
try { if (JSON.parse(localStorage.getItem('se_lang')) === 'hi') lang = 'hi'; } catch (e) {}
const L = p => typeof p === 'string' ? p : p[lang === 'hi' ? 1 : 0];
const T = (en, hi) => lang === 'hi' ? hi : en;
const num = (x, d = 0) => x.toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const S = { body: 'Earth', view: 'orbits', speed: 10, run: !calm, days: 0, mass: 40, near: false };

/* ---------- the words ---------- */
const UI = {
  title: ['Space Mission', 'अंतरिक्ष मिशन'], lead: ['Choose a world, fly to it, and test how things fall there.', 'कोई संसार चुनें, वहाँ पहुँचें और देखें कि वहाँ चीज़ें कैसे गिरती हैं।'],
  home: ['Home', 'होम'], orbits: ['Orbits', 'कक्षाएँ'], sizes: ['True sizes', 'असली आकार'], all: ['See all planets', 'सभी ग्रह देखें'],
  pause: ['Pause', 'रोकें'], play: ['Play', 'चलाएँ'], speed: ['Speed', 'गति'], zin: ['Zoom in', 'पास जाएँ'], zout: ['Zoom out', 'दूर जाएँ'],
  weight: ['Your weight there', 'वहाँ आपका भार'], mass: ['Your mass in kg', 'आपका द्रव्यमान (kg)'], drop: ['Drop a ball from 10 m', '10 मीटर से गेंद गिराएँ'], dropb: ['Drop both balls', 'दोनों गेंदें गिराएँ'],
  time: ['Time machine', 'समय यंत्र'], timel: ['Move the slider through the story of the universe.', 'स्लाइडर से ब्रह्मांड की कहानी में आगे बढ़ें।'],
  quiz: ['Mission check', 'मिशन जाँच'], next: ['Next question', 'अगला प्रश्न'], again: ['Try again', 'फिर से करें'],
  src: ['Sizes, distances and spins are NASA figures, rounded. Moon counts are as announced up to 2025. Planet surfaces are drawn, not photographed.', 'आकार, दूरी और घूर्णन नासा के पूर्णांकित आँकड़े हैं। उपग्रहों की संख्या 2025 तक की घोषणा के अनुसार है। ग्रहों की सतह चित्रित है, फ़ोटो नहीं।']
};

/* ---------- drawn surfaces ---------- */
const hash = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z; x = x * x * (3 - 2 * x); y = y * y * (3 - 2 * y); z = z * z * (3 - 2 * z);
  const m = (a, b, t) => a + (b - a) * t, h = (i, j, k) => hash(X + i, Y + j, Z + k);
  return m(m(m(h(0, 0, 0), h(1, 0, 0), x), m(h(0, 1, 0), h(1, 1, 0), x), y), m(m(h(0, 0, 1), h(1, 0, 1), x), m(h(0, 1, 1), h(1, 1, 1), x), y), z);
}
const fbm = (x, y, z, o = 4) => { let s = 0, a = .5, t = 0; while (o--) { s += a * noise(x, y, z); t += a; a *= .5; x *= 2.03; y *= 2.03; z *= 2.03; } return s / t; };
const mix = (a, b, t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const hex = h => [h >> 16 & 255, h >> 8 & 255, h & 255];
// Rough outlines of the continents, longitude and latitude
const LAND = [[-168, 66, -140, 70, -95, 72, -80, 73, -62, 60, -56, 52, -66, 44, -76, 35, -81, 26, -90, 30, -97, 26, -96, 19, -88, 16, -83, 9, -78, 8, -86, 12, -95, 16, -105, 20, -112, 30, -118, 34, -124, 42, -128, 51, -140, 60, -160, 58],
  [-78, 8, -62, 10, -50, 1, -35, -6, -39, -15, -48, -26, -57, -36, -65, -42, -69, -53, -74, -48, -72, -30, -70, -18, -80, -5], [-54, 60, -44, 60, -22, 70, -20, 80, -45, 83, -68, 77],
  [-16, 14, -17, 22, -9, 32, 0, 36, 11, 37, 20, 32, 32, 31, 37, 20, 43, 12, 51, 11, 41, -3, 40, -15, 33, -26, 26, -34, 18, -34, 12, -18, 9, 3, -6, 5], [44, -16, 50, -16, 47, -25, 44, -24],
  [-9, 37, -9, 43, -1, 44, -4, 48, 8, 54, 12, 56, 20, 55, 28, 60, 24, 65, 15, 58, 6, 58, 6, 62, 16, 69, 28, 71, 45, 67, 70, 72, 100, 77, 140, 73, 180, 69, 178, 64, 162, 58, 156, 52, 155, 60, 140, 58, 140, 48, 128, 40, 126, 35, 121, 39, 121, 30, 109, 21, 106, 11, 100, 13, 103, 2, 98, 9, 97, 17, 90, 22, 80, 14, 77, 8, 72, 20, 66, 25, 57, 26, 50, 30, 48, 30, 56, 25, 59, 21, 45, 13, 35, 28, 36, 36, 27, 37, 28, 41, 22, 37, 13, 46, 18, 40, 15, 38, 9, 44, 3, 42, -5, 36],
  [114, -22, 122, -17, 131, -12, 137, -12, 142, -11, 146, -19, 153, -26, 150, -37, 140, -38, 131, -32, 115, -34], [131, 0, 141, -3, 150, -10, 140, -8], [109, 1, 117, 7, 118, 1, 114, -4], [95, 5, 106, -5, 104, -6, 97, 1], [130, 31, 136, 34, 141, 37, 142, 45, 139, 38], [-5, 50, 1, 51, -2, 56, -5, 58], [166, -46, 178, -38, 174, -36, 172, -41]];
function landMask(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff';
  for (const p of LAND) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo((p[i] + 180) / 360 * w, (90 - p[i + 1]) / 180 * h); g.fill(); }
  g.fillRect(0, h * .905, w, h); return g.getImageData(0, 0, w, h).data;
}
const PAINT = {
  Sun: (x, y, z) => mix(hex(0xf08a1c), hex(0xffe9a6), fbm(x * 6, y * 6, z * 6) * 1.5 - .25),
  Mercury: (x, y, z) => mix(hex(0x5d5752), hex(0xbdb3a8), crater(x, y, z, 5)),
  Moon: (x, y, z) => mix(hex(0x5f6066), hex(0xdcdad4), crater(x, y, z, 4) * .75 + fbm(x * 1.6 + 9, y * 1.6, z * 1.6, 3) * .5 - .12),
  Venus: (x, y, z) => mix(hex(0xb57a35), hex(0xf4dcaa), fbm(x * 2 + fbm(x * 3, y * 6, z * 3), y * 6, z * 2)),
  Mars: (x, y, z) => { const p = Math.abs(y) + fbm(x * 5, y * 5, z * 5) * .06; return p > .97 ? [244, 238, 232] : mix(hex(0x7c3a22), hex(0xe0905a), fbm(x * 3, y * 3, z * 3, 5) * 1.6 - .3); },
  Jupiter: (x, y, z, lon) => { const w = fbm(x * 3, y * 9, z * 3) * .5, b = Math.sin((y + w * .16) * 21) * .5 + .5; let c = mix(hex(0xa8683f), hex(0xf1e2c6), b * .8 + w * .4); const dx = (lon - 1) / .27, dy = (y + .36) / .12, r = dx * dx + dy * dy; return r < 1.25 ? mix(hex(0xb8432a), c, r - .3) : c; },
  Saturn: (x, y, z) => mix(hex(0xb7965c), hex(0xf3e2b4), Math.sin((y + fbm(x * 2, y * 6, z * 2) * .06) * 16) * .3 + .55),
  Uranus: (x, y, z) => mix(hex(0x7fc4cb), hex(0xc5edee), Math.abs(y) * .8 + fbm(x, y * 3, z) * .2),
  Neptune: (x, y, z) => mix(hex(0x2f59bd), hex(0x7fa9ec), fbm(x * 2, y * 9, z * 2) * 1.5 - .35)
};
function crater(x, y, z, f) { let v = fbm(x * 3, y * 3, z * 3, 4) * .8; for (const k of [f, f * 2.3]) { const n = noise(x * k + 7, y * k, z * k); if (n > .74) v -= (n - .74) * 1.8; else if (n > .68) v += .16; } return v + .12; }
// Drawn a few rows at a time, so taps are answered while a surface is still being painted
const pause = () => new Promise(r => setTimeout(r));
async function surface(name) {
  const w = 512, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), D = im.data, land = name === 'Earth' && landMask(w, h); let t0 = performance.now();
  for (let j = 0, i = 0; j < h; j++) {
    if (performance.now() - t0 > 12) { await pause(); t0 = performance.now(); }
    const th = j / h * Math.PI, y = Math.cos(th), r = Math.sin(th);
    for (let u = 0; u < w; u++, i += 4) {
      const lon = u / w * 2 * Math.PI, x = r * Math.cos(lon), z = r * Math.sin(lon); let p;
      if (land) {
        const n = fbm(x * 4, y * 4, z * 4), q = Math.abs(y), on = land[i + 3] > 90;
        p = on ? (q > .93 ? [240, 245, 250] : mix(mix(hex(0x2f6b35), hex(0xc7a767), (1 - Math.abs(q - .42) * 4) + n * .8 - .5), hex(0x8b8f86), q - .7 + n * .4)) : mix(hex(0x0c3b7c), hex(0x2a78bf), n);
        const cl = fbm(x * 3 + 4, y * 5, z * 3, 5); if (cl > .56) p = mix(p, [255, 255, 255], (cl - .56) * 6);
      } else p = PAINT[name](x, y, z, lon);
      D[i] = p[0]; D[i + 1] = p[1]; D[i + 2] = p[2]; D[i + 3] = 255;
    }
  }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}

/* ---------- the scene ---------- */
const canvas = $('#sky'), stage = $('.stage'); let R = null, scene, cam, sunLight, labels = {}, W = 1, H = 1;
const mesh = {}, holder = {}, ringLine = {}, view = { yaw: .5, pitch: .5, dist: 60, tyaw: .5, tpitch: .5, tdist: 60, look: new THREE.Vector3(), tlook: new THREE.Vector3() };
const orbitR = { Mercury: 5.2, Venus: 7.4, Earth: 10, Mars: 13, Jupiter: 18, Saturn: 24, Uranus: 30, Neptune: 35.5 }, orbitS = { Sun: 3, Mercury: .42, Venus: .7, Earth: .74, Moon: .22, Mars: .54, Jupiter: 1.75, Saturn: 1.45, Uranus: 1.05, Neptune: 1.02 };
const trueX = {}, dots = {};
function build() {
  R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(42, 1, .05, 900);
  scene.add(new THREE.AmbientLight(0xffffff, .95)); sunLight = new THREE.PointLight(0xfff2dc, 3, 0, 0); scene.add(sunLight);
  const st = [], sc = []; for (let i = 0; i < 2600; i++) { const a = Math.random() * 6.283, y = Math.random() * 2 - 1, r = Math.sqrt(1 - y * y), b = .35 + Math.random() * .65; st.push(Math.cos(a) * r * 400, y * 400, Math.sin(a) * r * 400); sc.push(b, b, b * 1.06); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(st, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.5, sizeAttenuation: false, vertexColors: true })));
  const ball = new THREE.SphereGeometry(1, 64, 40), flat = { Sun: 0xffb43b, Mercury: 0x9b9690, Venus: 0xd7a66a, Earth: 0x2e78c8, Moon: 0xb9b9b9, Mars: 0xc65c38, Jupiter: 0xc99a70, Saturn: 0xd7bd87, Uranus: 0x9fdade, Neptune: 0x4f7bd6 };
  for (const n of ['Sun', ...PLANETS, 'Moon']) {
    const m = new THREE.Mesh(ball, n === 'Sun' ? new THREE.MeshBasicMaterial({ color: flat[n] }) : new THREE.MeshStandardMaterial({ color: flat[n], roughness: .95, metalness: 0 })), h = new THREE.Group();
    m.name = n; h.add(m); mesh[n] = m; holder[n] = h; scene.add(h); h.rotation.z = { Earth: -.41, Mars: -.44, Saturn: -.47, Uranus: -1.7, Neptune: -.49 }[n] || 0;
    if (n === 'Saturn') h.add(saturnRing());
    if (orbitR[n]) { const p = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * 6.2832; p.push(Math.cos(a) * orbitR[n], 0, Math.sin(a) * orbitR[n]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); ringLine[n] = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x8fa6dd, transparent: true, opacity: .34 })); scene.add(ringLine[n]); }
  }
  for (const n of ['Milky Way', 'Andromeda']) scene.add(dots[n] = galaxy(n));
  let x = 0; for (const n of PLANETS) { const r = BODIES[n].d / 12742; const ring = n === 'Saturn' ? r * .95 : 0; x += r + ring + (n === 'Mercury' ? 0 : 1.1); trueX[n] = x; x += r + ring; }
  trueX.Moon = trueX.Earth;
  // Surfaces are drawn one at a time so the page stays quick to touch
  const q = ['Earth', 'Sun', 'Jupiter', 'Saturn', 'Mars', 'Venus', 'Mercury', 'Neptune', 'Uranus', 'Moon'];
  (async () => { for (const n of q) { mesh[n].material.map = await surface(n); mesh[n].material.color.set(0xffffff); mesh[n].material.needsUpdate = true; } })();
}
function saturnRing() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 1; const g = c.getContext('2d');
  for (let i = 0; i < 256; i++) { const t = i / 256, gap = t > .66 && t < .72, a = gap ? .04 : t < .2 ? .25 : .55 + .4 * noise(i * .3, 0, 0); g.fillStyle = `rgba(226,205,160,${a})`; g.fillRect(i, 0, 1, 1); }
  const geo = new THREE.RingGeometry(1.25, 2.25, 128, 1), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - 1.25), .5);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.name = 'ring'; return m;
}
function galaxy(name) {
  const N = 14000, p = new Float32Array(N * 3), c = new Float32Array(N * 3), arms = name === 'Andromeda' ? 2 : 4, a1 = hex(0xffe3b0), a2 = hex(name === 'Andromeda' ? 0xb9c4ff : 0x8fb4ff);
  for (let i = 0; i < N; i++) {
    const core = i < N * .28, r = core ? Math.pow(Math.random(), 2) * 5 : 2 + Math.pow(Math.random(), .8) * 18, arm = i % arms / arms * 6.2832, sp = core ? Math.random() * 6.2832 : arm + Math.log(r + 1) * 2.4 + (Math.random() - .5) * (.9 - r * .022) * 1.3, k = mix(a1, a2, r / 11), b = .45 + Math.random() * .55;
    p.set([Math.cos(sp) * r, (Math.random() - .5) * (core ? 2.4 * (1 - r / 7) : .5), Math.sin(sp) * r], i * 3); c.set([k[0] / 255 * b, k[1] / 255 * b, k[2] / 255 * b], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const o = new THREE.Points(g, new THREE.PointsMaterial({ size: .13, vertexColors: true, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false })); o.visible = false; return o;
}
// Sets the Sun back so its edge, as seen from the camera, stops just left of Mercury
const sunX = r => { const w = trueX.Neptune + 5, d = w / (2 * Math.tan(cam.fov * Math.PI / 360) * W / H) + 6, x0 = -1.2; return x0 - r * Math.hypot(w / 2 - 3 - x0, d) / d; };
const isGal = () => !!BODIES[S.body].galaxy;
function place() {
  const gal = isGal(), size = S.view === 'sizes' && !gal;
  for (const n in dots) { dots[n].visible = n === S.body; dots[n].rotation.y = -S.days * .002 - 1; }
  for (const n in holder) {
    holder[n].visible = !gal; const b = BODIES[n], m = mesh[n];
    if (size) { const r = b.d / 12742; m.scale.setScalar(r); holder[n].position.set(n === 'Sun' ? sunX(r) : trueX[n], n === 'Moon' ? -1.9 : 0, 0); }
    else {
      m.scale.setScalar(orbitS[n]);
      if (n === 'Moon') { const a = S.days / 27.3 * 6.2832, e = holder.Earth.position; holder.Moon.position.set(e.x + Math.cos(a) * 1.35, 0, e.z - Math.sin(a) * 1.35); }
      else if (n !== 'Sun') { const a = PLANETS.indexOf(n) * 2.1 + .9 + S.days / b.year * 6.2832; holder[n].position.set(Math.cos(a) * orbitR[n], 0, -Math.sin(a) * orbitR[n]); } else holder.Sun.position.set(0, 0, 0);
    }
    if (n === 'Saturn') holder[n].children[1].scale.setScalar(m.scale.x);
    // Real spins, slowed at high speed so the surface does not flicker
    m.rotation.y = (S.spin || 0) * 24 / b.rot;
  }
  for (const n in ringLine) { ringLine[n].visible = !gal && !size; ringLine[n].material.opacity = n === S.body ? .85 : .3; }
  if (size) { sunLight.position.set(20, 40, 90); } else sunLight.position.set(0, 0, 0);
}
function aim(jump) {
  const a = W / H;
  if (isGal()) { view.tlook.set(0, 0, 0); view.tdist = 46 / Math.min(1, a) + 4; if (jump !== 'keep') view.tpitch = .75; }
  else if (S.view === 'sizes') { const all = !S.near; view.tyaw = 0; view.tpitch = .04; const w = trueX.Neptune + 5; if (all) { view.tlook.set(w / 2 - 3, 0, 0); view.tdist = w / (2 * Math.tan(cam.fov * Math.PI / 360) * a) + 6; } else { const r = BODIES[S.body].d / 12742; view.tlook.copy(S.body === 'Sun' ? new THREE.Vector3(-14, 0, 0) : holder[S.body].position); view.tdist = S.body === 'Sun' ? 90 : r * (S.body === 'Saturn' ? 8 : 5) / Math.min(1, a) + 1.2; } }
  else if (!S.near) { view.tlook.set(0, 0, 0); view.tdist = 104 / Math.min(1.5, a); view.tpitch = a < 1 ? 1 : .56; }
  else { view.tdist = (S.body === 'Saturn' ? 8.4 : 4.6) * orbitS[S.body] / Math.min(1, a) + .3; view.tpitch = .22; if (S.body !== 'Sun') { const p = holder[S.body].position; view.tyaw = near(Math.atan2(p.x, p.z) + Math.PI + .85, view.yaw); } }
  if (jump === true || calm) { view.yaw = view.tyaw; view.pitch = view.tpitch; view.dist = view.tdist; follow(); view.look.copy(view.tlook); }
}
const near = (a, b) => b + Math.atan2(Math.sin(a - b), Math.cos(a - b));
function follow() { if (!isGal() && S.view === 'orbits' && S.near) view.tlook.copy(holder[S.body].position); }
function size() { const r = stage.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); R.setSize(W, H, false); cam.aspect = W / H; const off = Math.min(70, H * .1); cam.setViewOffset(W, H, 0, off, W, H); aim('keep'); }
let last = 0, seen = true, V3 = new THREE.Vector3();
function frame(t) {
  requestAnimationFrame(frame); if (!seen || document.hidden) { last = t; return; }
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (S.run) { S.days += dt * S.speed; S.spin = (S.spin || 0) + dt * Math.min(S.speed, .5) * 6.2832 * .35; }
  place(); follow();
  const k = 1 - Math.exp(-dt * 4.5), k2 = S.near && S.view === 'orbits' && view.look.distanceTo(view.tlook) < 1.5 ? 1 - Math.exp(-dt * 14) : k;
  view.yaw += (view.tyaw - view.yaw) * k; view.pitch += (view.tpitch - view.pitch) * k; view.dist += (view.tdist - view.dist) * k; view.look.lerp(view.tlook, k2);
  const cp = Math.cos(view.pitch); cam.position.set(view.look.x + Math.sin(view.yaw) * cp * view.dist, view.look.y + Math.sin(view.pitch) * view.dist, view.look.z + Math.cos(view.yaw) * cp * view.dist); cam.lookAt(view.look);
  R.render(scene, cam); tags(); if (t - (frame.c || 0) > 250) { frame.c = t; clock(); }
}
function tags() {
  const show = !isGal(); const used = [];
  for (const n in labels) {
    const l = labels[n], on = show && (n !== 'Moon' || (S.view === 'sizes' || S.near && (S.body === 'Earth' || S.body === 'Moon'))) && !(n === 'Sun' && S.view === 'sizes' && S.near && S.body !== 'Sun');
    if (!on) { l.hidden = true; continue; }
    V3.copy(holder[n].position); const r = mesh[n].scale.x; if (S.view === 'sizes' && n === 'Sun') V3.set(-2.8, -5, 0); else V3.y -= r * 1.15; V3.project(cam); const x = (V3.x + 1) / 2 * W, y = (1 - V3.y) / 2 * H + 6;
    if (V3.z > 1 || x < 4 || x > W - 4 || y < 60 || y > H - 20) { l.hidden = true; continue; }
    let yy = y; for (const u of used) if (Math.abs(u[0] - x) < 62 && Math.abs(u[1] - yy) < 20) yy = u[1] + 21; used.push([x, yy]);
    l.hidden = false; l.style.transform = `translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) translateX(-50%)`;
  }
}

/* ---------- panel ---------- */
const dur = days => days < 1000 ? T(`${num(days, 1)} Earth days`, `${num(days, 1)} पृथ्वी दिन`) : T(`${num(days / 365.25, 1)} Earth years`, `${num(days / 365.25, 1)} पृथ्वी वर्ष`);
const spin = h => { const a = Math.abs(h), b = h < 0 ? T(', backwards', ', उल्टा') : '', m = Math.round(a * 60); return (a > 48 ? T(`${num(a / 24, 1)} Earth days`, `${num(a / 24, 1)} पृथ्वी दिन`) : T(`${Math.floor(m / 60)} h ${m % 60} min`, `${Math.floor(m / 60)} घंटे ${m % 60} मिनट`)) + b; };
const light = au => { const s = au * AU / C; return s < 3600 ? T(`${Math.floor(s / 60)} min ${Math.round(s % 60)} s`, `${Math.floor(s / 60)} मिनट ${Math.round(s % 60)} सेकंड`) : T(`${Math.floor(s / 3600)} h ${Math.round(s % 3600 / 60)} min`, `${Math.floor(s / 3600)} घंटे ${Math.round(s % 3600 / 60)} मिनट`); };
export const fall = g => Math.sqrt(20 / g);
function facts(n) {
  const b = BODIES[n], r = [];
  if (b.galaxy) return [[T('Size', 'आकार'), L(b.size)], [T('Distance', 'दूरी'), L(b.dist)]];
  r.push([T('Width', 'चौड़ाई'), num(b.d) + ' km' + (n === 'Earth' ? '' : T(`, ${num(b.d / 12742, 2)} Earths`, `, ${num(b.d / 12742, 2)} पृथ्वी`))], [T('One spin', 'एक घूर्णन'), spin(b.rot)]);
  if (n === 'Moon') r.push([T('Once around Earth', 'पृथ्वी की परिक्रमा'), dur(b.year)], [T('Distance from Earth', 'पृथ्वी से दूरी'), num(384400) + ' km'], [T('Its light reaches us in', 'प्रकाश हम तक पहुँचता है'), T('1.3 s', '1.3 सेकंड में')]);
  else if (n !== 'Sun') r.push([T('Once around the Sun', 'सूर्य की परिक्रमा'), dur(b.year)], [T('Distance from Sun', 'सूर्य से दूरी'), T(`${num(b.au * AU, 1)} million km`, `${num(b.au * AU / 10, 2)} करोड़ किमी`)], [T('Sunlight arrives in', 'सूर्य प्रकाश पहुँचता है'), light(b.au)], [T('Known moons', 'ज्ञात उपग्रह'), num(b.moons)]);
  r.push([T('Gravity', 'गुरुत्व'), num(b.g, 2) + ' m/s²']); return r;
}
function panel() {
  const n = S.body, b = BODIES[n];
  $('#name').textContent = L(b.n); $('#kind').textContent = L(b.k); $('#fact').textContent = L(b.f); $('#visit').textContent = L(b.v);
  $('#nums').innerHTML = facts(n).map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('#lab').hidden = !!b.galaxy; if (!b.galaxy) { weigh(); $('#dropn').textContent = L(b.n); $('#dropout').textContent = T(`Without air, a 10 m fall takes ${fall(b.g).toFixed(2)} s here and ${fall(9.8).toFixed(2)} s on Earth. Time = √(2 × height ÷ gravity).`, `वायु न हो तो 10 मीटर गिरने में यहाँ ${fall(b.g).toFixed(2)} सेकंड और पृथ्वी पर ${fall(9.8).toFixed(2)} सेकंड लगते हैं। समय = √(2 × ऊँचाई ÷ गुरुत्व)।`); ball(0, 0); }
  document.querySelectorAll('#worlds button').forEach(x => x.setAttribute('aria-pressed', x.dataset.b === n));
  document.title = L(b.n) + ' | ' + L(UI.title) + ' | Saurabh Eduverse';
}
function weigh() {
  const b = BODIES[S.body], m = S.mass; $('#massv').textContent = m + ' kg';
  $('#weigh').textContent = T(`${num(m * b.g)} N here, ${num(m * 9.8)} N on Earth.`, `यहाँ ${num(m * b.g)} N, पृथ्वी पर ${num(m * 9.8)} N।`);
  $('#weigh2').textContent = T(`Your mass is ${m} kg everywhere.`, `आपका द्रव्यमान हर जगह ${m} kg है।`) + (b.solid === false ? ' ' + T('There is no solid ground here, so this is the pull at the top of the clouds or gas.', 'यहाँ ठोस ज़मीन नहीं है, इसलिए यह गैस या बादलों के ऊपरी भाग का खिंचाव है।') : '');
}
let drop = 0;
function ball(a, b) { $('#b1').style.transform = `translateY(${a * 100}%)`; $('#b2').style.transform = `translateY(${b * 100}%)`; }
function dropGo() {
  const g = BODIES[S.body].g, id = ++drop, t0 = performance.now(), end = Math.max(fall(g), fall(9.8));
  (function f(t) { if (id !== drop) return; const s = Math.max(0, (t - t0) / 1000), q = x => Math.min(1, .5 * x * s * s / 10); ball(q(9.8), q(g)); $('#t1').textContent = Math.min(s, fall(9.8)).toFixed(2) + ' s'; $('#t2').textContent = Math.min(s, fall(g)).toFixed(2) + ' s'; if (s < end) requestAnimationFrame(f); })(t0);
}
function clock() {
  $('#clock').textContent = isGal() ? '' : S.view === 'sizes' ? T('Planet widths are to true scale. The gaps are not: Neptune would be far off your screen.', 'ग्रहों की चौड़ाई सही अनुपात में है। दूरियाँ नहीं: वरुण स्क्रीन से बहुत दूर होता।') : T(`Earth has gone around ${num(S.days / 365.25, 1)} times, ${L(BODIES[S.body].n)} ${count()} times. Sizes and gaps are squeezed to fit.`, `पृथ्वी ने ${num(S.days / 365.25, 1)}, ${L(BODIES[S.body].n)} ने ${count()} परिक्रमाएँ कीं। आकार और दूरियाँ छोटी की गई हैं।`);
  if (!isGal() && S.view === 'orbits' && (S.body === 'Earth' || S.body === 'Sun')) $('#clock').textContent = T(`${num(S.days)} days passed. Earth has gone around ${num(S.days / 365.25, 1)} times. Sizes and gaps are squeezed to fit.`, `${num(S.days)} दिन बीते। पृथ्वी ने ${num(S.days / 365.25, 1)} परिक्रमाएँ कीं। आकार और दूरियाँ छोटी की गई हैं।`);
}
const count = () => num(S.days / BODIES[S.body].year, 1);
function pick(n, near = true) { if (!BODIES[n]) return; S.body = n; S.near = near; drop++; $('#t1').textContent = $('#t2').textContent = '0.00 s'; panel(); bar(); if (R) { place(); aim(); } clock(); history.replaceState(null, '', '#' + n.replace(' ', '-')); }
function bar() {
  document.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.view)); $('#run').textContent = L(S.run ? UI.pause : UI.play);
  $('#all').hidden = !S.near && !isGal(); $('.ctl').classList.toggle('gal', isGal()); $('#speedbox').hidden = S.view !== 'orbits' || isGal(); $('#modes').hidden = isGal(); $('#run').hidden = S.view !== 'orbits' && !isGal();
}

/* ---------- time machine and questions ---------- */
let era = 5, Q = [], qi = 0, right = 0;
function eraShow() { $('#erat').textContent = L(ERAS[era][0]); $('#erax').textContent = L(ERAS[era][1]); $('#era').setAttribute('aria-valuetext', L(ERAS[era][0])); }
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const optText = o => BODIES[o] ? L(BODIES[o].n) : L(o);
function quizNew() { Q = shuffle(QUIZ).slice(0, 5).map(q => ({ q, o: shuffle(q[1].map((t, i) => i)), a: null })); qi = right = 0; quizShow(); }
function quizShow() {
  const c = Q[qi];
  if (!c) { $('#qcount').textContent = ''; $('#qtext').textContent = T(`You got ${right} of 5 right.`, `आपके 5 में से ${right} सही हुए।`); $('#qopts').innerHTML = ''; $('#qmsg').textContent = right === 5 ? T('A perfect mission.', 'पूरा मिशन सफल।') : T('Visit the worlds you missed, then try again.', 'जो छूटे उन संसारों को देखें, फिर कोशिश करें।'); $('#qnext').hidden = false; $('#qnext').textContent = L(UI.again); return; }
  $('#qcount').textContent = T(`Question ${qi + 1} of 5`, `प्रश्न ${qi + 1} / 5`); $('#qtext').textContent = L(c.q[0]);
  $('#qopts').innerHTML = c.o.map(i => `<button type="button" data-o="${i}" class="${c.a === null ? '' : i === 0 ? 'ok' : i === c.a ? 'no' : ''}" ${c.a === null ? '' : 'disabled'}></button>`).join(''); [...$('#qopts').children].forEach((b, k) => b.textContent = optText(c.q[1][c.o[k]]));
  $('#qmsg').textContent = c.a === null ? '' : (c.a === 0 ? T('Right. ', 'सही। ') : T('Not this one. ', 'यह नहीं। ')) + L(c.q[2]); $('#qnext').hidden = c.a === null; $('#qnext').textContent = L(UI.next);
}

/* ---------- start ---------- */
function words() {
  document.documentElement.lang = lang; document.querySelectorAll('[data-t]').forEach(e => e.textContent = L(UI[e.dataset.t])); document.querySelectorAll('[data-l]').forEach(e => e.setAttribute('aria-label', L(UI[e.dataset.l])));
  $('#earthn').textContent = L(BODIES.Earth.n);
  document.querySelectorAll('#worlds button').forEach(b => b.lastChild.textContent = L(BODIES[b.dataset.b].n)); for (const n in labels) labels[n].textContent = L(BODIES[n].n);
  $('#lang').textContent = lang === 'hi' ? 'English' : 'हिन्दी'; panel(); bar(); clock(); eraShow(); quizShow();
}
$('#worlds').innerHTML = Object.keys(BODIES).map(n => `<button type="button" data-b="${n}"><i class="w-${n.toLowerCase().replace(' ', '')}"></i><span></span></button>`).join('');
for (const n of ['Sun', ...PLANETS, 'Moon']) { const l = document.createElement('button'); l.type = 'button'; l.className = 'tag'; l.hidden = true; l.tabIndex = -1; l.onclick = () => pick(n); $('#tags').append(l); labels[n] = l; }
$('#worlds').onclick = e => { const b = e.target.closest('button'); if (b) { pick(b.dataset.b); if (innerWidth < 1000) stage.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); } };
$('#modes').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { S.view = b.dataset.v; S.near = false; bar(); clock(); if (R) { place(); aim(); } } };
$('#all').onclick = () => { if (isGal()) return pick('Earth', false); S.near = false; bar(); if (R) aim(); };
$('#run').onclick = () => { S.run = !S.run; bar(); }; $('#speed').oninput = e => { S.speed = [1, 3, 10, 30, 100, 300][e.target.value]; sp(); }; const sp = () => { const t = T(`1 second = ${S.speed} ${S.speed === 1 ? 'day' : 'days'}`, `1 सेकंड = ${S.speed} दिन`); $('#speedv').textContent = t; $('#speed').setAttribute('aria-valuetext', t); };
const zoom = f => { view.tdist = Math.max(.9, Math.min(200, view.tdist * f)); }; $('#zin').onclick = () => zoom(.75); $('#zout').onclick = () => zoom(1.33);
$('#mass').oninput = e => { S.mass = +e.target.value; weigh(); }; $('#drop').onclick = dropGo; $('#era').oninput = e => { era = +e.target.value; eraShow(); };
$('#qopts').onclick = e => { const b = e.target.closest('button'), c = Q[qi]; if (!b || c.a !== null) return; c.a = +b.dataset.o; if (c.a === 0) right++; quizShow(); $('#qnext').focus({ preventScroll: true }); };
$('#qnext').onclick = () => { if (qi >= Q.length) quizNew(); else { qi++; quizShow(); } };
$('#lang').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; try { localStorage.setItem('se_lang', JSON.stringify(lang)); } catch (e) {} words(); sp(); };
// Drag to turn, two fingers or the buttons to zoom. One finger up and down still scrolls the page.
const pts = new Map(); let gap = 0, moved = 0;
canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / d); gap = d; return; }
  view.tyaw -= dx * .006; view.tpitch = Math.max(-.2, Math.min(1.5, view.tpitch + dy * .005)); });
const up = e => { if (moved < 8 && pts.size === 1 && e.type === 'pointerup' && R) { const r = canvas.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const h = !isGal() && ray.intersectObjects(Object.values(mesh))[0]; if (h) pick(h.object.name); } pts.delete(e.pointerId); gap = 0; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); zoom(1 + e.deltaY * .01); } }, { passive: false });
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, .15], ArrowDown: [0, -.15] }[e.key]; if (k) { e.preventDefault(); view.tyaw += k[0]; view.tpitch = Math.max(-.2, Math.min(1.5, view.tpitch + k[1])); } else if (e.key === '+' || e.key === '=') zoom(.8); else if (e.key === '-') zoom(1.25); });
const want = decodeURIComponent(location.hash.slice(1)).replace('-', ' '); if (BODIES[want]) { S.body = want; S.near = true; }
quizNew(); words(); sp(); $('.main').classList.remove('wait');
try { build(); place(); size(); aim(true); new ResizeObserver(size).observe(stage); new IntersectionObserver(x => seen = x[0].isIntersecting).observe(stage); requestAnimationFrame(frame); stage.classList.add('on'); }
catch (e) { R = null; $('#no3d').hidden = false; $('.ctl').hidden = true; $('#no3d').textContent = T('3D is not available on this device. The facts and experiments below still work.', 'इस उपकरण पर 3D उपलब्ध नहीं है। नीचे के तथ्य और प्रयोग फिर भी चलेंगे।'); }
window.SPACE = { S, pick, view };
