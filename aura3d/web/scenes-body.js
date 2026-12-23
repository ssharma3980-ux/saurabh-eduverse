/* AURA 3D lessons: the scenes. One function per topic, in the same order of steps as topics/*.py.
   A step says what to light up (focus), what to name (labels), what to leave out (hide, or only) and where to look from (view).
   Organs named with k.organ are real anatomy (see ../lab/bio/ATTRIBUTION.md); everything else is drawn here. */
(function () {
'use strict';
const S = (window.AuraBrain = window.AuraBrain || {}).scenes = window.AuraBrain.scenes || {};
const RED = 0xe0393e, BLUE = 0x3f6fd8, SKIN = 0xe8a598, PINK = 0xe98a94, BONE = 0xe9dfc8, GOLD = 0xf6b93b, GREEN = 0x4caf50, LEAF = 0x2e9e4f, SKY = 0x7cc4ff, VIO = 0x9a7bea, WHITE = 0xf4f7ff, GREY = 0x8fa0bd, TEAL = 0x35c4b5, ORANGE = 0xf58a3c, DARK = 0x33415f;
const sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, mix = (a, b, x) => a + (b - a) * x;
const cl = (x, a, b) => Math.min(b == null ? 1 : b, Math.max(a || 0, x)), smooth = x => { x = cl(x); return x * x * (3 - 2 * x); };
const lerp3 = (a, b, x) => [mix(a[0], b[0], x), mix(a[1], b[1], x), mix(a[2], b[2], x)];
const spread = (n, r, squash) => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [r * q * cos(a), r * y * (squash || 1), r * q * sin(a)]; });

/* ===================== HUMAN BODY ===================== */
S.body = async k => {
  const skin = k.glass(0x9cc4ff, .13, { rim: 1.3 }), man = k.group();
  k.blob(v => v.set(v.x * .4, v.y * .52 + 1.62, v.z * .44), skin, null, man); k.cyl(.17, .2, .4, skin, [0, 1.06, -.05], man);
  k.blob(v => { const w = v.y > 0 ? 1 : 1 - .16 * sin(-v.y * PI); v.set(Math.sign(v.x) * Math.pow(Math.abs(v.x), .8) * .86 * w, v.y * 1.6 - .6, v.z * .56); }, skin, null, man);
  for (const s of [-1, 1]) { const a = k.tube([[s * .78, .62, 0], [s * 1.0, .3, 0], [s * 1.12, -.7, .05], [s * 1.1, -1.5, .15]], .16, skin, null, man); a.renderOrder = 2; k.ball(.16, skin, [s * .78, .62, 0], man); k.blob(v => v.set(v.x * .13, v.y * .3, v.z * .16), skin, [s * 1.1, -1.72, .18], man, 24); }
  k.part('skin', man);
  await k.organ('body', {
    brain: [0xe9a3a0, null, [.2, 1.8, .2]], cord: [0xf3d27a, null, [0, .9, -.2]], lungs: [0xf0a0a4, { opacity: .8 }, [.45, .45, .1]], airway: [0xe8d6b8], heart: [0xc62f38, null, [.25, .15, .2]], vessels: [0xd9484a],
    liver: [0x8e3b30, null, [-.35, -.2, .2]], small: [0xf0a889, null, [0, -1.15, .35]], large: [0xd98973, null, [-.5, -1.1, .2]], kidneys: [0x9c3b3f, null, [.45, -.75, -.1]], bladder: [0xf2c65a],
  });
  return { view: { w: 2.7, h: 4.5, at: [0, -.05, 0] }, steps: [
    { labels: ['brain', 'lungs', 'heart', 'liver', 'small', 'kidneys'] },
    { focus: ['skin', 'brain', 'cord'], labels: ['brain', 'cord'], view: { eye: [.7, .3, .8] } },
    { focus: ['skin', 'heart', 'lungs', 'airway', 'vessels'], ghost: ['lungs'], labels: ['heart', 'lungs', 'airway'], view: { w: 2.1, h: 2.5, at: [0, .25, 0] } },
    { focus: ['skin', 'liver', 'small', 'large', 'kidneys', 'bladder'], labels: ['liver', 'small', 'large', 'kidneys', 'bladder'], view: { w: 2.1, h: 2.6, at: [0, -.95, 0] } }] };
};
S.heart = async k => {
  const wet = { roughness: .32, side: k.T.DoubleSide }, H = k.group();
  const o = await k.organ('heart', {
    rv: [0xb9485a, wet, [.35, -.6, 1]], lv: [0xc8323a, wet, [1.2, -.5, .35]], septum: [0xd4666a, wet, [.5, -.9, .6]], ra: [0x5a78cf, wet, [-1.1, -.3, .35]], la: [0xd8545a, wet, [0, .5, -.1]],
    aorta: [0xe23c40, wet, [-.45, 1.65, .05]], pa: [0x4a73dc, wet, [-.05, .85, .4]], pv: [0xe8686a, wet, [.32, .5, -.6]], vc: [0x3c5fc0, wet, [-1.15, 1.3, 0]], valves: [0xf6e2b8, { side: k.T.DoubleSide }, [-.3, -.45, .4]], coronary: [0xf2a93b, { roughness: .4 }, [.55, -.35, .75]],
  }, null, H);
  const B = k.glow(BLUE, .8), R = k.glow(RED, .8);
  k.part('bluein', [k.flow([[-1.15, 1.75, -.05], [-1.05, .7, 0], [-.85, -.15, .1], [-.4, -.55, .45], [.15, -.95, .65], [.3, -.4, .75], [.05, .3, .7], [-.02, .8, .4], [-.25, 1, -.1], [-1.45, .8, -.6]], B, { n: 34, r: .065, v: .13 }, H),
    k.flow([[-.95, -1.95, -.5], [-.95, -1.1, -.3], [-.75, -.4, .1], [-.35, -.55, .45], [.25, -.8, .7], [.1, .2, .72], [0, .85, .35], [.4, .95, -.3]], B, { n: 26, r: .065, v: .13 }, H)]);
  k.part('redout', [k.flow([[.36, .4, -.6], [-.2, .25, -.45], [-.05, -.2, -.1], [.5, -.7, .1], [.95, -.75, .15], [.5, -.25, .15], [-.3, .15, .25], [-.68, .75, .25], [-.6, 1.35, .05], [-.3, 1.5, -.4], [-.05, .95, -.95]], R, { n: 40, r: .065, v: .12 }, H),
    k.flow([[-1.5, .3, -.6], [-.7, .25, -.5], [-.05, -.15, -.15], [.6, -.6, .1], [.3, -.1, .15], [-.35, .2, .25], [-.7, .8, .25], [-.55, 1.45, .02], [-.45, 1.98, .06]], R, { n: 30, r: .065, v: .12 }, H)]);
  const beat = t => { const x = (t * 1.15) % 1, a = Math.exp(-Math.pow((x - .12) / .07, 2)), v = Math.exp(-Math.pow((x - .34) / .1, 2)); return [a, v]; };
  const all = ['rv', 'lv', 'septum', 'ra', 'la', 'aorta', 'pa', 'pv', 'vc', 'valves', 'coronary'];
  return { view: { w: 3.1, h: 4, eye: [.15, .12, 1] }, sway: .22, update(t) { const [a, v] = beat(t); for (const n of ['ra', 'la']) o[n] && o[n].scale.setScalar(1 - .03 * a); for (const n of ['rv', 'lv', 'septum', 'coronary']) o[n] && o[n].scale.set(1 - .045 * v, 1 - .03 * v, 1 - .045 * v); H.rotation.z = -.012 * v; }, steps: [
    { focus: all, hide: ['bluein', 'redout'], labels: ['ra', 'rv', 'la', 'lv', 'aorta', 'vc'] },
    { focus: ['bluein'], ghost: ['ra', 'rv', 'vc', 'pa'], hide: ['redout', 'coronary'], dim: .07, labels: ['vc', 'ra', 'rv', 'pa'] },
    { focus: ['redout'], ghost: ['la', 'lv', 'pv', 'aorta'], hide: ['bluein', 'coronary'], dim: .07, labels: ['pv', 'la', 'lv', 'aorta'] },
    { focus: ['valves', 'bluein', 'redout'], ghost: ['septum'], dim: .13, hide: ['coronary'], labels: ['valves', 'septum'], view: { w: 2.6, h: 2.9, at: [-.05, -.2, 0] } }] };
};
S.lungs = async k => {
  const L = k.group();
  await k.organ('lungs', { left: [0xee9aa0, { opacity: .5 }, [1.1, .2, .5]], right: [0xee9aa0, { opacity: .5 }, [-1.1, .1, .5]], trachea: [0xe9dcc0, null, [0, 1.3, .6]], bronchi: [0xf3c9a5, null, [.35, .15, .1]] }, null, L);
  const dome = k.blob(v => { const r = Math.hypot(v.x, v.z); v.set(v.x * 1.85, (v.y > 0 ? 1.0 : .9) * (1 - r * r) , v.z * 1.15); }, 0xb8505a, [0, -2.5, -.1]);
  k.part('diaphragm', dome, [.95, -1.95, .5]);
  const air = []; for (const s of [-1, 1]) for (let j = 0; j < 3; j++) air.push([[0, 2.4, .5], [0, 1.2, .5], [s * .1, .45, .2], [s * .55, .1 - j * .1, .05], [s * (1.05 + .1 * j), .55 - j * .75, .1 - j * .15]]);
  const inn = k.group(); air.forEach(p => k.flow(p, k.glow(SKY, .8), { n: 9, r: .05, v: .22, wob: .06 }, inn)); k.part('air', inn, [0, 1.9, .5]);
  /* one air sac with its blood vessel */
  const Z = k.group(), sac = k.glass(0xf7b7ae, .55); const bs = spread(16, .82).map(p => k.ball(.5, sac, p, Z)); k.cyl(.22, .26, 1.3, sac, [0, 1.75, 0], Z); k.part('alveolus', Z, [.75, .75, .7]);
  const cap = [[-2.3, -.9, .9], [-1.2, -1.15, .95], [0, -1.2, 1.05], [1.2, -1.15, .95], [2.3, -.9, .9]], V = k.group(); k.tube(cap, .3, k.glass(0xd8494e, .28), null, V);
  k.flow(cap.map(p => p), k.glow(BLUE, .5), { n: 14, r: .12, v: .1, wob: .06 }, V); k.part('capillary', V, [1.7, -1.05, 1.1]);
  k.part('o2', k.swarm(16, .075, k.glow(RED, .9), (i, p, t) => { const u = (t * .28 + i / 16) % 1; p.set((i % 8 - 3.5) * .2, mix(.6, -1.15, u), mix(.1, 1.05, u)); return sin(u * PI) * 1.2; }), [-.35, -.3, .9]);
  k.part('co2', k.swarm(14, .075, k.glow(SKY, .8), (i, p, t) => { const u = (t * .24 + i / 14) % 1; p.set((i % 7 - 3) * .24 + .1, mix(-1.15, 2.1, u), mix(1.05, 0, Math.min(1, u * 2))); return sin(u * PI) * 1.2; }), [.4, .35, .6]);
  const chest = ['left', 'right', 'trachea', 'bronchi', 'diaphragm', 'air'];
  return { view: { w: 4, h: 4.8, at: [0, -.3, 0] }, update(t) { const b = .5 - .5 * cos(t * 1.5); L.scale.set(1 + .05 * b, 1 + .035 * b, 1 + .06 * b); dome.position.y = -2.4 - .1 * b; dome.scale.y = 1 - .45 * b; }, steps: [
    { only: chest, labels: ['trachea', 'bronchi', 'right', 'left', 'diaphragm'] },
    { only: chest, focus: ['diaphragm', 'air', 'left', 'right', 'trachea'], labels: ['air', 'diaphragm'] },
    { only: ['alveolus', 'capillary', 'o2', 'co2'], labels: ['alveolus', 'capillary', 'o2', 'co2'], view: { w: 3.9, h: 4, at: [0, .3, 0] } }] };
};
S.digestion = async k => {
  await k.organ('digestion', { oesophagus: [0xe58f86, { opacity: .75 }, [.08, 1, 0]], stomach: [0xe8707a, { opacity: .85 }, [.6, .05, .3]], pancreas: [0xf3c969, null, [.3, -.4, .15]], gallbladder: [0x57a65a, null, [-.2, -.3, .35]], small: [0xf2a58c, null, [.1, -1.1, .4]], large: [0xc9705f, null, [-.52, -.95, .25]], rectum: [0xb9604f, null, [.05, -1.75, -.2]], tongue: [0xe5636c, null, [.1, 1.9, .35]], glands: [0xf6d9a0, null, [.25, 1.85, .2]], liver: [0x8a3a2e, { opacity: .92 }, [-.45, .2, .35]] });
  const mouth = k.group(), g = k.glass(0xf0b9a0, .16); k.blob(v => v.set(v.x * .42 + .1, v.y * .55 + 2.15, v.z * .5 + .08), g, null, mouth); k.part('mouth', mouth, [.1, 2.05, .5]);
  k.part('food', k.flow([[.1, 2.05, .4], [.1, 1.7, .05], [.08, 1, -.05], [.1, .3, -.05], [.35, .1, .15], [.45, -.2, .3], [.1, -.35, .35]], k.glow(GOLD, .6), { n: 16, r: .055, v: .1 }), [.1, .6, .1]);
  k.part('food2', k.flow([[.1, -.35, .4], [-.2, -.6, .45], [.4, -.7, .5], [.45, -.95, .5], [-.2, -1, .5], [-.2, -1.3, .5], [.4, -1.35, .5], [-.35, -1.5, .4]], k.glow(GOLD, .6), { n: 24, r: .05, v: .07 }));
  k.part('waste', k.flow([[-.45, -1.4, .3], [-.5, -.9, .35], [-.4, -.55, .4], [.1, -.65, .5], [.55, -.4, .2], [.6, -1, .15], [.45, -1.45, .2], [.1, -1.6, -.1], [.05, -1.95, -.3]], k.glow(0xb98142, .5), { n: 20, r: .055, v: .06 }));
  const all = ['oesophagus', 'stomach', 'pancreas', 'gallbladder', 'small', 'large', 'rectum', 'tongue', 'glands', 'liver', 'mouth'];
  return { view: { w: 2, h: 4.9, at: [.05, .35, 0] }, steps: [
    { focus: all, hide: ['food', 'food2', 'waste'], labels: ['mouth', 'oesophagus', 'liver', 'stomach', 'small', 'large'] },
    { focus: ['mouth', 'tongue', 'glands', 'oesophagus', 'stomach', 'food'], ghost: ['oesophagus', 'stomach'], hide: ['food2', 'waste'], dim: .08, labels: ['mouth', 'glands', 'oesophagus', 'stomach'], view: { w: 1.9, h: 3.4, at: [.1, 1.05, 0] } },
    { focus: ['small', 'liver', 'pancreas', 'gallbladder', 'food2'], ghost: ['small', 'liver'], hide: ['food', 'waste'], dim: .08, labels: ['liver', 'gallbladder', 'pancreas', 'small'], view: { w: 1.9, h: 2.6, at: [.05, -.55, 0] } },
    { focus: ['large', 'rectum', 'waste'], ghost: ['large'], hide: ['food', 'food2'], dim: .08, labels: ['large', 'rectum'], view: { w: 1.9, h: 2.4, at: [.05, -.95, 0] } }] };
};
S.brain = async k => {
  await k.organ('brain', { frontal: [0xe88a8f, null, [-.7, .9, 1.4]], parietal: [0xf0bd62, null, [-.8, 1.2, -.7]], temporal: [0x72c28c, null, [-1.35, -.2, .2]], occipital: [0x6f9be8, null, [-.6, .1, -1.75]], cerebellum: [0xc79be8, null, [-.7, -.85, -1.1]], stem: [0xf3dfb0, null, [-.15, -1.4, -.1]], callosum: [0xffffff] });
  const side = [-1, .18, .3];
  return { view: { w: 4.1, h: 3.9, eye: side }, steps: [
    { labels: ['frontal', 'parietal', 'temporal', 'occipital', 'cerebellum', 'stem'] },
    { focus: ['frontal', 'parietal', 'temporal', 'occipital'], labels: ['frontal', 'parietal', 'temporal', 'occipital'], view: { eye: [-1, .45, .5] } },
    { focus: ['cerebellum'], labels: ['cerebellum'], view: { eye: [-.7, -.05, -1] } },
    { focus: ['stem'], labels: ['stem'], view: { eye: [-1, -.2, .5] } }] };
};
S.neuron = k => {
  const N = k.group(), cream = k.mat(0xf2c879), body = k.blob(v => { const l = 1 + .16 * sin(v.x * 5) * sin(v.y * 5 + 1); v.multiplyScalar(.55 * l); }, cream, [-2, 0, 0], N); k.part('soma', [body], [-1.9, .35, .35]);
  k.part('nucleus', k.ball(.24, k.mat(VIO), [-1.9, .02, .42]), [-1.9, .02, .65]);
  const D = k.group(), dm = k.mat(0xf2b45c); for (let i = 0; i < 7; i++) { const a = PI * .42 + i / 6 * PI * 1.16, z = sin(i * 2.3) * .5, e = [-2 + 1.25 * cos(a), 1.25 * sin(a), z]; k.tube([[-2 + .4 * cos(a), .4 * sin(a), z * .3], [-2 + .85 * cos(a + .1), .85 * sin(a + .1), z * .7], e], .085, dm, null, D); for (const s of [-1, 1]) k.tube([e, [e[0] + .32 * cos(a + s * .5), e[1] + .32 * sin(a + s * .5), z + s * .1], [e[0] + .6 * cos(a + s * .35), e[1] + .6 * sin(a + s * .35), z + s * .25]], .045, dm, null, D); } k.part('dendrites', D, [-2.6, 1.15, 0]);
  const path = [[-1.6, 0, 0], [-.8, -.1, 0], [.4, .08, 0], [1.6, 0, 0], [2.2, .05, 0]], cv = k.curve(path); k.part('axon', k.tube(cv, .07, cream), [-1.05, -.07, .05]);
  const M = k.group(), mm = k.mat(0x7fb2f0, { opacity: .72 }); for (let i = 0; i < 5; i++) k.tube([0, .5, 1].map(q => cv.getPointAt(.13 + i * .155 + q * .125)), .19, mm, null, M); k.part('myelin', M, [.35, .25, .1]);
  const E = k.group(); for (let i = 0; i < 5; i++) { const y = (i - 2) * .42, e = [3.05, y, sin(i * 2) * .3]; k.tube([[2.2, .05, 0], [2.6, y * .6, 0], e], .055, cream, null, E); k.ball(.13, k.mat(0xf08a5d), e, E); } k.part('ends', E, [3.05, .84, 0]);
  const sig = k.ball(.17, k.glow(0xfff27a, 1.6)), s2 = k.ball(.17, sig.material); k.part('signal', [sig, s2], sig);
  /* the gap between two neurons, large */
  const Z = k.group(), knob = k.blob(v => v.set(v.x * .95 - .95, v.y * 1.15, v.z * 1.0), k.glass(0xf0a05d, .42), null, Z); k.tube([[-4, .1, 0], [-2.6, 0, 0], [-1.6, 0, 0]], .4, k.glass(0xf0a05d, .42), null, Z); k.part('knob', Z, [-1.2, .95, .3]);
  const post = k.group(); k.blob(v => v.set(v.x * .7 + 1.75, v.y * 1.5, v.z * 1.1), k.mat(0x7fb2f0, { opacity: .8 }), null, post); for (let i = 0; i < 7; i++) k.cyl(.09, .06, .22, k.mat(TEAL), [1.1 + .06 * Math.abs(i - 3), (i - 3) * .3, .25], post).rotation.z = PI / 2; k.part('next', post, [1.7, 1.1, .6]);
  const ve = k.group(); spread(9, .5).forEach(p => k.ball(.17, k.glass(0xffe08a, .7), [p[0] - 1.05, p[1], p[2]], ve)); k.part('vesicles', ve, [-1.3, -.3, .5]);
  k.part('chemical', k.swarm(34, .055, k.glow(0xffe36e, 1), (i, p, t) => { const u = (t * .35 + i / 34) % 1, y = sin(i * 9.1) * .85; p.set(mix(-.25, 1.02, u), y * mix(.7, 1, u), .3 * cos(i * 5)); return sin(u * PI) * 1.3; }), [.4, -.6, .2]);
  const one = ['soma', 'nucleus', 'dendrites', 'axon', 'myelin', 'ends', 'signal'], p = k.V();
  return { view: { w: 6.2, h: 3.2, at: [.1, 0, 0] }, sway: .2, update(t) { cv.getPointAt((t * .4) % 1, p); sig.position.copy(p); const u = (t * .4 + .5) % 1; if (u < .3) s2.position.set(mix(-2.9, -2, u / .3), mix(1, 0, u / .3), 0); else { cv.getPointAt((u - .3) / .7, p); s2.position.copy(p); } }, steps: [
    { only: one.slice(0, 6), labels: ['dendrites', 'soma', 'nucleus', 'axon', 'myelin', 'ends'] },
    { only: one, focus: ['signal', 'axon'], dim: .45, labels: ['dendrites', 'signal', 'ends'] },
    { only: ['knob', 'next', 'vesicles', 'chemical'], labels: ['knob', 'vesicles', 'chemical', 'next'], view: { w: 4.4, h: 3.3, at: [.1, 0, 0] } }] };
};
S.kidney = async k => {
  const U = k.group(), I = k.group();
  await k.organ('urinary', { kidneys: [0xa83f3c, null, [-1.1, 1.3, 0]], ureters: [0xf0c36a, null, [.57, -1.05, -.15]], bladder: [0xe9a35e, { opacity: .85 }, [-.2, -1.7, .7]], artery: [RED], vein: [BLUE] }, null, U);
  k.part('tubes', [k.tube([[-.05, 2.2, -.4], [-.05, .9, -.35], [-.05, -.3, -.35]], .1, RED), k.tube([[-.35, 2.2, -.35], [-.35, .9, -.3], [-.35, -.3, -.35]], .12, BLUE)], [-.05, .1, -.3]);
  k.part('drops', [[[-.69, 1.06, -.1], [-.61, .55, .16], [-.64, .03, .25], [-.74, -.45, .07], [-.87, -.92, -.14], [-.73, -1.43, -.04], [-.5, -1.6, .2]], [[.66, 1, -.05], [.37, .58, .16], [.33, .01, .24], [.42, -.53, .1], [.57, -1.05, -.1], [.39, -1.48, .04], [.15, -1.62, .25]]].map(p => k.flow(p, k.glow(0xffd84d, .9), { n: 8, r: .06, v: .12, wob: 0 })));
  const o = await k.organ('kidney', { cortex: [0xb5473f, null, [.95, .0, -.3]], pyramids: [0xe07a6a, null, [1.02, 1.1, 0]], calyces: [0xf3d9a6, null, [.55, .45, .05]], ureter: [0xf0c36a, { side: k.T.DoubleSide }, [-.42, -1.1, .85]], artery: [RED, null, [-.3, .7, .4]], vein: [BLUE, null, [-1, 1.3, .75]] }, { p: [-.35, -.1, 0], r: [0, -.35, 0] }, I);
  /* the second organ reuses the names artery and vein, which is right: they are the renal vessels */
  if (o.cortex) { const n = [-.33, 0, -.94]; k.cut([o.cortex.material, o.pyramids.material], n, .02); }
  const Q = k.group(), cap = []; for (let i = 0; i < 90; i++) { const a = i * .55, r = .42 * sin(i / 89 * PI) + .05; cap.push([-1.9 + r * cos(a), 1.35 + (i / 89 - .5) * .75, r * sin(a)]); }
  k.part('glomerulus', [k.tube(cap, .05, RED, { seg: 360 }, Q), k.tube([[-3.1, 1.75, 0], [-2.5, 1.75, 0], cap[89]], .1, RED, null, Q), k.tube([cap[0], [-2.5, .95, 0], [-3.1, .95, 0]], .07, RED, null, Q)], [-1.95, 1.5, .4]);
  k.part('capsule', k.blob(v => v.set(v.x * .72 - 1.85, v.y * .68 + 1.35, v.z * .72), k.glass(0xffd98a, .3), null, Q), [-1.35, 1.65, .4]);
  const tb = [[-1.2, 1.3, 0], [-.85, 1.75, .2], [-.5, 1.2, -.2], [-.2, 1.7, .1], [0, 1.1, 0], [-.1, .1, 0], [-.05, -1.2, 0], [.2, -1.65, 0], [.45, -1.2, 0], [.5, .2, 0], [.55, 1.1, 0], [.85, 1.6, .15], [1.1, 1.1, -.15], [1.35, 1.5, 0], [1.75, 1.2, 0]];
  k.part('tubule', k.tube(tb, .13, k.glass(0xffc66b, .5), { seg: 200 }, Q), [.5, -.6, .1]); k.part('duct', k.tube([[1.8, 2, 0], [1.8, .4, 0], [1.75, -2, 0]], .2, k.glass(0xffb347, .5), null, Q), [1.8, -.8, .2]);
  k.part('filtrate', [k.flow(tb, k.glow(0xffe36e, 1), { n: 44, r: .055, v: .05, wob: .05 }, Q), k.flow([[1.75, 1.2, 0], [1.8, .3, 0], [1.76, -2, 0]], k.glow(0xffb01f, 1), { n: 10, r: .07, v: .14 }, Q)]);
  k.part('back', k.swarm(22, .05, k.glow(SKY, 1), (i, p, t) => { const u = (t * .4 + i / 22) % 1, y = mix(1, -1.3, (i % 11) / 10), s = i < 11 ? -1 : 1; p.set((s < 0 ? -.08 : .48) + s * u * .75, y, .1); return sin(u * PI) * 1.4; }, Q), [.85, -.1, .1]);
  const sys = ['kidneys', 'ureters', 'bladder', 'tubes', 'drops'], neph = ['glomerulus', 'capsule', 'tubule', 'duct', 'filtrate', 'back'];
  return { view: { w: 3.2, h: 4.4 }, step(i) { U.visible = i === 0; I.visible = i === 1; }, update(t) { const i = k.step(); U.visible = i === 0; I.visible = i === 1; }, steps: [
    { only: sys, labels: ['kidneys', 'ureters', 'bladder', 'tubes'] },
    { only: ['cortex', 'pyramids', 'calyces', 'ureter', 'artery', 'vein'], labels: ['cortex', 'pyramids', 'calyces', 'ureter', 'vein'], view: { w: 3, h: 4.1, at: [0, 0, 0] } },
    { only: neph, labels: ['glomerulus', 'capsule', 'tubule', 'back', 'duct'], view: { w: 5, h: 4.3 } }] };
};
S.skeleton = async k => {
  const b = { roughness: .55 }, G = k.group();
  await k.organ('skeleton', { skull: [BONE, b, [.12, 1.85, .15]], spine: [BONE, b, [0, .5, 0]], ribs: [BONE, b, [.25, 1, .15]], shoulder: [BONE, b, [-.35, 1.28, 0]], arms: [BONE, b, [-.55, .75, 0]], pelvis: [BONE, b, [.25, .2, .05]], legs: [BONE, b, [.2, -.55, 0]], hands: [BONE, b, [.75, -.05, .1]], feet: [BONE, b, [-.25, -1.9, .1]] }, null, G);
  const J = k.group(), bone = k.mat(BONE, b), car = k.mat(0x9fd4f5), a = k.group(J), e = k.group(J);
  a.position.set(-1.25, .55, 0); k.blob(v => { v.multiplyScalar(.95); if (v.y < -.12) v.y = -.12 + (v.y + .12) * .2; }, bone, [0, .55, 0], a); const cup = k.add(new k.T.SphereGeometry(.68, 40, 20, 0, TAU, 0, PI * .5), k.mat(0x9fd4f5, { side: k.T.DoubleSide }), [0, .12, 0], a), arm = k.group(a); k.ball(.58, car, null, arm); k.cyl(.27, .3, 2.1, bone, [0, -1.35, 0], arm);
  k.part('ballsocket', a, [-1.25, .5, .6]);
  e.position.set(1.35, .2, 0); k.cyl(.3, .34, 1.7, bone, [0, 1.15, 0], e); const roll = k.cyl(.42, .42, 1, car, [0, .15, 0], e); roll.rotation.z = PI / 2; const fore = k.group(e); fore.position.y = .15; k.ring(.5, .17, bone, null, fore, PI).rotation.set(0, PI / 2, 0); fore.children[0].rotation.set(PI, PI / 2, 0); k.cyl(.25, .22, 1.7, bone, [0, -1.4, 0], fore); k.part('hinge', e, [1.5, .35, .42]);
  const all = ['skull', 'spine', 'ribs', 'shoulder', 'arms', 'pelvis', 'legs', 'hands', 'feet'];
  return { view: { w: 1.9, h: 4.2 }, update(t) { arm.rotation.set(.35 * sin(t * 1.3), 0, .55 * cos(t * 1.3)); fore.rotation.x = -.75 + .7 * sin(t * 1.4); }, steps: [
    { only: all, labels: ['skull', 'ribs', 'spine', 'arms', 'pelvis', 'legs'] },
    { only: all, focus: ['skull', 'ribs', 'spine'], labels: ['skull', 'ribs', 'spine'], view: { w: 1.1, h: 2.2, at: [0, 1.05, 0] } },
    { only: ['ballsocket', 'hinge'], labels: ['ballsocket', 'hinge'], view: { w: 4.4, h: 4.3, eye: [.35, .2, 1], at: [.1, .1, 0] } }] };
};
S.muscle = async k => {
  const P = k.group(), F = k.group(P); const o = await k.organ('arm', { bones: [BONE, { roughness: .55 }, [-.35, .3, 0]], forearm: [BONE, { roughness: .55 }, [-.5, -1.1, .15]], biceps: [0xd2454c, { roughness: .4 }, [-.35, .55, .25]], triceps: [0xb93a55, { roughness: .4 }, [-.3, .55, -.3]] }, null, P);
  const el = [-.62, -.35, .02]; F.position.set(...el); if (o.forearm) { F.add(o.forearm); o.forearm.position.set(-el[0], -el[1], -el[2]); }
  const up = k.arrow([-.9, -.9, .5], [-.9, -.2, .5], GOLD, .045), dn = k.arrow([-.9, -.4, -.6], [-.9, -1.1, -.6], GOLD, .045); k.part('pullup', up, [-.9, -.5, .5]); k.part('pulldown', dn, [-.9, -.8, -.6]);
  /* sliding filaments inside a muscle fibre */
  const Z = k.group(), thin = k.mat(0x5cb8f0), thick = k.mat(0xe8505a), zl = k.mat(GOLD), L = k.group(Z), R = k.group(Z), T = k.group(Z);
  for (let y = -2; y <= 2; y++) for (let z = -1; z <= 1; z++) { k.stick([-2.2, y * .42, z * .5], [-.45, y * .42, z * .5], .05, thin, L); k.stick([.45, y * .42, z * .5], [2.2, y * .42, z * .5], .05, thin, R); if (y < 2) { k.stick([-1.15, y * .42 + .21, z * .5], [1.15, y * .42 + .21, z * .5], .085, thick, T); for (let i = 0; i < 8; i++) { const x = -1.05 + i * .3; if (Math.abs(x) > .2) k.ball(.055, thick, [x, y * .42 + .21 + (i % 2 ? .1 : -.1), z * .5], T); } } }
  const z1 = k.box(.09, 2.1, 1.5, zl, [-2.2, 0, 0], L), z2 = k.box(.09, 2.1, 1.5, zl, [2.2, 0, 0], R); k.part('actin', [L, R], [1.7, .84, .5]); k.part('myosin', T, [0, -.63, .5]); k.part('zline', [z1, z2], [-1.9, -.8, .75]);
  const arm = ['bones', 'forearm', 'biceps', 'triceps']; let f = 0;
  return { view: { w: 3.1, h: 4.3, eye: [-1, .1, .25], at: [-.3, 0, .3] }, sway: .14, update(t, dt) { const i = k.step(), want = i === 0 ? .15 : i === 1 ? .5 - .5 * cos(k.since() * 1.3) : i === 2 ? .5 + .5 * cos(k.since() * 1.3) : 0; f += (want - f) * Math.min(1, dt * 8); F.rotation.x = -1.75 * f; if (o.biceps) { o.biceps.scale.set(1 + .28 * f, 1 - .05 * f, 1 + .45 * f); o.triceps.scale.set(1 + .2 * (1 - f), 1, 1 + .22 * (1 - f)); } const s = .5 - .5 * cos(t * 1.4); L.position.x = .55 * s; R.position.x = -.55 * s; }, steps: [
    { only: arm, labels: ['biceps', 'triceps', 'bones', 'forearm'] },
    { only: arm.concat('pullup'), focus: ['biceps', 'bones', 'forearm', 'pullup'], dim: .3, labels: ['biceps', 'triceps'] },
    { only: arm.concat('pulldown'), focus: ['triceps', 'bones', 'forearm', 'pulldown'], dim: .3, labels: ['biceps', 'triceps'] },
    { only: ['actin', 'myosin', 'zline'], labels: ['actin', 'myosin', 'zline'], view: { w: 4.8, h: 2.8, eye: [.2, .25, 1], at: [0, 0, 0] } }] };
};
S.eye = async k => {
  const G = k.group(), two = { side: k.T.DoubleSide };
  const o = await k.organ('eye', { sclera: [0xf3f0ea, two, [-.62, .5, .75]], cornea: [0xa9dcff, { opacity: .4, rim: 1 }, [-.62, .2, 1.95]], iris: [0x3f8f6b, two, [-.62, .24, 1.74]], lens: [0xcdeaff, { opacity: .75, rim: .9 }, [-.62, .1, 1.68]], retina: [0xe8876e, two, [-.62, -.42, .85]], choroid: [0x9c4b3d, two], nerve: [0xf2cf72, two, [-.32, -.05, .2]], ligament: [0xe9d7c5, two], ciliary: [0xb0604f, two] }, { s: 2, p: [1.3, 0, -2.4] }, G);
  const ms = Object.values(o).filter(x => x.material && x !== o.lens).map(x => x.material).filter(m => m !== o.nerve.material); k.cut(ms, [-1, 0, 0], .06);
  if (o.nerve) k.cut(o.nerve.material, [0, 0, 1], -2.6);
  const ray = [], top = [0, .75, 4.6], bot = [0, -.75, 4.6], pt = (y, z) => [.06, y, z], lens = 1, back = -1.35;
  const mk = (from, c) => [-.22, 0, .22].forEach(y => { ray.push([k.stick(pt(from, 4.6), pt(y + from * .06, 1.55), .012, k.glow(c, 1)), k.stick(pt(y + from * .06, 1.55), pt(y * .9, lens), .012, k.glow(c, 1)), k.stick(pt(y * .9, lens), pt(-from * .5, back), .012, k.glow(c, 1))]); }); mk(.75, GOLD); mk(-.75, SKY); k.part('light', ray.flat(), [.06, .45, 3]);
  const cd = k.group(); k.arrow([.06, -.75, 4.6], [.06, .75, 4.6], GREEN, .06, cd); k.part('object', cd, [.06, 0, 4.6]); const im = k.group(); k.arrow([.1, .38, -1.27], [.1, -.38, -1.27], GREEN, .045, im); k.part('image', im, [.1, -.2, -1.27]);
  k.part('signal', k.flow([[.1, -.3, -1.35], [.4, -.1, -1.6], [.75, -.05, -2.1], [1.2, 0, -2.9]], k.glow(0xffee66, 1.4), { n: 9, r: .07, v: .35, wob: 0 }));
  const eye = ['sclera', 'cornea', 'iris', 'lens', 'retina', 'choroid', 'nerve', 'ligament', 'ciliary'];
  return { view: { w: 4.6, h: 3.5, eye: [1, .12, .28], at: [0, 0, -.2] }, sway: .12, steps: [
    { only: eye, labels: ['cornea', 'iris', 'lens', 'retina', 'nerve', 'sclera'] },
    { only: eye.concat('light', 'object', 'image'), focus: ['cornea', 'lens', 'retina', 'light', 'object', 'image'], dim: .3, labels: ['object', 'light', 'lens', 'image'], view: { w: 7, h: 3.6, at: [0, 0, 1.6], eye: [1, .08, .12] } },
    { only: eye.concat('image', 'signal'), focus: ['retina', 'nerve', 'signal', 'image'], dim: .25, labels: ['retina', 'image', 'nerve'], view: { w: 4.2, h: 3.4, at: [0, 0, -.7] } }] };
};
S.ear = k => {
  const P = k.group(); k.blob(v => { const r = Math.hypot(v.x, v.y); v.set(v.x * .62 - 2.75, v.y * 1.1 + .1, v.z * .16 + .28 * r * r - .2); }, k.mat(SKIN), null, P).rotation.y = 0; const helix = k.tube([[-2.6, -.6, .25], [-3.2, -.1, .3], [-3.3, .7, .3], [-2.8, 1.15, .3], [-2.3, .8, .25], [-2.45, .35, .15]], .13, k.mat(0xe59a8c), null, P); k.part('pinna', P, [-3.1, .8, .4]);
  k.part('canal', k.tube([[-2.5, 0, 0], [-1.6, .08, 0], [-.75, 0, 0]], .3, k.glass(0xf0b9a5, .4)), [-1.6, -.2, .25]);
  const drum = k.add(new k.T.CylinderGeometry(.42, .42, .05, 36), k.mat(0xf7dfd0, { opacity: .9 }), [-.7, 0, 0]); drum.rotation.z = PI / 2 - .2; k.part('drum', drum, [-.7, .35, .15]);
  const O = k.group(), b = k.mat(BONE, { roughness: .5 }); k.tube([[-.62, -.1, .02], [-.5, .3, .02], [-.42, .62, .02]], .075, b, null, O); k.ball(.15, b, [-.42, .62, .02], O); k.tube([[-.35, .6, .02], [-.1, .5, .02], [.05, .15, .02]], .07, b, null, O); k.ball(.13, b, [-.18, .58, .02], O); const st = k.ring(.13, .035, b, [.22, .12, .02], O); st.scale.set(1.3, 1, 1); k.box(.05, .26, .2, b, [.42, .12, .02], O); k.part('ossicles', O, [-.2, .65, .1]);
  const cp = []; for (let i = 0; i <= 90; i++) { const a = -i / 90 * TAU * 2.6 + PI, r = .78 * (1 - i / 105); cp.push([1.35 + r * cos(a), -.1 + r * sin(a) , i / 90 * .5]); } k.part('cochlea', k.tube(cp, .19, k.mat(0x7db7ee, { opacity: .85 }), { seg: 220 }), [1.7, -.65, .3]);
  const C = k.group(), cm = k.mat(0xa6c8f2); [[0, 0, 0], [PI / 2, 0, .5], [0, PI / 2, .2]].forEach((r, i) => { const q = k.ring(.42, .065, cm, [.75 + i * .12, 1, -.1 + i * .05], C); q.rotation.set(...r); }); k.part('canals', C, [.8, 1.35, 0]);
  const NV = k.tube([[2, .1, .1], [2.5, .35, 0], [3.3, .5, 0]], .15, k.mat(0xf2cf72)); k.part('nerve', NV, [2.8, .45, .1]);
  const wv = []; for (let i = 0; i < 6; i++) { const r = k.ring(.36, .022, k.glass(SKY, .8), [0, 0, 0]); r.rotation.y = PI / 2; wv.push(r); } k.part('sound', wv, [-4.1, .35, 0]);
  k.part('signal', [k.flow(cp.map(p => [p[0], p[1], p[2] + .02]).slice(0, 60), k.glow(WHITE, .8), { n: 14, r: .06, v: .25, wob: 0 }), k.flow([[2, .1, .25], [2.5, .35, .17], [3.3, .5, .17]], k.glow(0xffee66, 1.4), { n: 6, r: .06, v: .5, wob: 0 })]);
  const ear = ['pinna', 'canal', 'drum', 'ossicles', 'cochlea', 'canals', 'nerve'];
  return { view: { w: 6.6, h: 3.4, at: [.1, .2, 0], eye: [.1, .15, 1] }, sway: .16, update(t) { wv.forEach((r, i) => { const u = (t * .35 + i / 6) % 1; r.position.set(mix(-4.6, -.85, u), .05 * sin(u * 5), 0); r.scale.setScalar(mix(1.9, .7, u)); }); const j = k.on('sound') * .035 * sin(t * 26); drum.position.x = -.7 + j; O.position.x = j; }, steps: [
    { only: ear, labels: ['pinna', 'canal', 'drum', 'ossicles', 'cochlea', 'nerve'] },
    { only: ear.concat('sound'), focus: ['sound', 'canal', 'drum', 'ossicles'], dim: .3, labels: ['sound', 'drum', 'ossicles'] },
    { only: ear.concat('signal'), focus: ['cochlea', 'nerve', 'signal', 'canals'], dim: .22, labels: ['cochlea', 'canals', 'nerve'], view: { w: 4.6, h: 3.2, at: [1.2, .25, 0] } }] };
};
S.blood = k => {
  const W = k.tube([[-4, 0, 0], [-1.5, .12, 0], [1.5, -.12, 0], [4, 0, 0]], 1.35, k.glass(0xd8474d, .16)); k.part('vessel', W, [2.3, 1.2, .2]);
  const q = new k.T.SphereGeometry(1, 30, 18), a = q.attributes.position, v = k.V(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const r = Math.hypot(v.x, v.z); a.setXYZ(i, v.x * .34, Math.sign(v.y) * Math.min(Math.abs(v.y), 1) * (.045 + .07 * r * r) , v.z * .34); } q.computeVertexNormals();
  const rm = k.mat(0xd2262e), cells = k.group(), list = []; for (let i = 0; i < 24; i++) { const o = k.add(q, rm, null, cells); list.push([o, i / 24, (i * 2.4) % TAU, .25 + (i * .37 % 1) * .8]); } k.part('rbc', cells, list[4][0]);
  const w = k.group(), wm = k.glass(0xf1f3ff, .62), body = k.blob(v => { const l = 1 + .06 * sin(v.x * 9) * sin(v.y * 8 + 1) * 2; v.multiplyScalar(.52 * l); }, wm, null, w); [[-.15, .1, .08], [.12, .14, -.05], [.1, -.14, .1]].forEach(p => k.ball(.2, k.mat(VIO), p, w)); w.position.set(.3, .2, .45); k.part('wbc', w, w);
  const pg = k.group(), pm = k.mat(0xf5c451), pl = []; for (let i = 0; i < 14; i++) { const o = k.blob(v => { v.set(v.x * .11 * (1 + .3 * sin(v.y * 9)), v.y * .06, v.z * .11); }, pm, null, pg, 16); pl.push(o); } k.part('platelets', pg, pl[3]);
  const bug = k.group(); const bm = k.mat(0x58c26a); k.blob(v => { v.set(v.x * .26, v.y * .13, v.z * .13); }, bm, null, bug, 24); for (let i = 0; i < 6; i++) k.stick([0, 0, 0], [.22 * cos(i * 1.05), .22 * sin(i * 1.05), .1 * sin(i * 2)], .012, bm, bug); k.part('germ', bug, bug);
  const cut = k.group(); for (let i = 0; i < 16; i++) k.tube([[-.8 + (i * .37 % 1.6), .75, -.5 + (i * .53 % 1)], [-.6 + (i * .71 % 1.3), 1.0, .2], [-.7 + (i * .29 % 1.5), 1.25, -.3 + (i * .47 % .8)]], .018, k.mat(0xfff2cf), null, cut); k.part('fibrin', cut, [.5, 1.15, .2]);
  return { view: { w: 5.4, h: 3.1 }, sway: .18, update(t) { list.forEach(([o, u, r, d]) => { const x = ((u + t * .055) % 1) * 7.4 - 3.7; o.position.set(x, d * cos(r) * .95, d * sin(r) * .95); o.rotation.set(t * .6 + r * 3, r, t * .4 + r); o.scale.setScalar(cl((3.7 - Math.abs(x)) * 2)); }); const c = k.step() === 3; pl.forEach((o, i) => { const g = smooth(k.since() / 3), x = ((i / 14 + t * .06) % 1) * 7 - 3.5, f = [x, .9 * cos(i * 2.1), .9 * sin(i * 2.1)], z = [-.75 + (i * .39 % 1.5), .95 + (i % 3) * .14, -.4 + (i * .61 % .9)]; o.position.set(...(c ? lerp3(f, z, g) : f)); o.scale.setScalar(c ? 1.7 : 1.3); }); const e = smooth((k.since() % 6) / 4); bug.position.set(mix(1.9, .5, e), mix(-.4, .2, e), .5); bug.scale.setScalar(1 - .75 * smooth(((k.since() % 6) - 4) / 1.2)); w.scale.setScalar(k.step() === 2 ? 1.25 + .1 * e : 1); }, steps: [
    { hide: ['germ', 'fibrin'], labels: ['rbc', 'wbc', 'platelets', 'vessel'] },
    { focus: ['rbc', 'vessel'], hide: ['germ', 'fibrin'], labels: ['rbc'], view: { w: 3.6, h: 2.5 } },
    { focus: ['wbc', 'germ', 'vessel'], hide: ['fibrin'], dim: .22, labels: ['wbc', 'germ'], view: { w: 3.2, h: 2.4, at: [.5, 0, 0] } },
    { focus: ['platelets', 'fibrin', 'vessel'], hide: ['germ'], dim: .25, labels: ['platelets', 'fibrin'], view: { w: 3.4, h: 2.6, at: [0, .4, 0] } }] };
};
})();
