/* Eduverse Craft — main game: renderer, player, interaction, UI, saving. */
(function () {
  'use strict';
  var B = EC_B, I = EC_I, CS = EC_CS, CH = EC_CH, SEA = EC_SEA, T = EC_T, TB = EC_TABLE;
  var $ = function (id) { return document.getElementById(id); };
  var isTouch = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
  var lowEnd = isTouch && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency || 4) <= 4);

  /* ---------------- settings ---------------- */
  var S = { rd: isTouch ? (lowEnd ? 3 : 4) : 6, fov: 75, sens: 8, vol: 7, music: true, quality: isTouch ? 'low' : 'high', fps: false, lang: EC_detectLang() };
  try { Object.assign(S, JSON.parse(localStorage.getItem('ec_settings') || '{}')); } catch (e) { }
  function saveSettings() { try { localStorage.setItem('ec_settings', JSON.stringify(S)); } catch (e) { } }
  EC_setLang(S.lang);

  /* ---------------- renderer ---------------- */
  var canvas = $('gl'), renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: S.quality === 'high' && !isTouch, powerPreference: 'high-performance', alpha: false });
  } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) { $('s-loading').classList.remove('show'); $('nogl').classList.add('show'); return; }
  function pixelRatio() { return Math.min(window.devicePixelRatio || 1, S.quality === 'high' ? 1.75 : (isTouch ? .85 : 1)); }
  renderer.setPixelRatio(pixelRatio());
  renderer.setSize(innerWidth, innerHeight);
  renderer.autoClear = false;
  var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(S.fov, innerWidth / innerHeight, .08, 900);
  scene.fog = new THREE.Fog(0xcfe8f6, 60, 100);
  var hemi = new THREE.HemisphereLight(0xffffff, 0x556070, .7), sunL = new THREE.DirectionalLight(0xffffff, .6);
  scene.add(hemi, sunL, sunL.target);

  /* ---------------- textures + block material ---------------- */
  var atlasCanvas = EC_TEX.atlas;
  if (S.quality === 'low' && lowEnd) { var half = document.createElement('canvas'); half.width = atlasCanvas.width / 2; half.height = atlasCanvas.height / 2; half.getContext('2d').drawImage(atlasCanvas, 0, 0, half.width, half.height); atlasCanvas = half; }
  var atlas = new THREE.CanvasTexture(atlasCanvas);
  atlas.magFilter = THREE.LinearFilter; atlas.minFilter = THREE.LinearMipmapLinearFilter; atlas.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  atlas.generateMipmaps = true;
  var NL = 12, lightPos = [], lightCol = [];
  for (var i = 0; i < NL; i++) { lightPos.push(new THREE.Vector3(0, -999, 0)); lightCol.push(new THREE.Vector3()); }
  var U = {
    map: { value: atlas }, uSky: { value: new THREE.Color(1, 1, 1) }, uFogColor: { value: new THREE.Color() }, uFogNear: { value: 50 }, uFogFar: { value: 90 },
    uLightPos: { value: lightPos }, uLightCol: { value: lightCol }, uTime: { value: 0 }, uAlphaTest: { value: .5 }, uOpacity: { value: 1 }
  };
  var VS = [
    'attribute vec3 lit; varying vec2 vUv; varying vec3 vLit; varying vec3 vW; varying float vD;',
    'void main(){ vUv=uv; vLit=lit; vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vec4 mv=viewMatrix*wp; vD=-mv.z; gl_Position=projectionMatrix*mv; }'].join('\n');
  var FS = [
    'uniform sampler2D map; uniform vec3 uSky; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar;',
    'uniform vec3 uLightPos[' + NL + ']; uniform vec3 uLightCol[' + NL + ']; uniform float uAlphaTest; uniform float uOpacity; uniform float uTime;',
    'varying vec2 vUv; varying vec3 vLit; varying vec3 vW; varying float vD;',
    'void main(){',
    '  vec4 tex=texture2D(map,vUv); if(tex.a<uAlphaTest) discard;',
    '  vec3 bl=vec3(0.0);',
    '  for(int i=0;i<' + NL + ';i++){ vec3 d=uLightPos[i]-vW; float f=clamp(1.0-length(d)/10.0,0.0,1.0); bl+=uLightCol[i]*f*f; }',
    '  vec3 sky=uSky*vLit.y;',
    '  vec3 light=max(sky,bl)+vec3(0.035,0.04,0.06);',
    '  light*=vLit.x; light=mix(light,vec3(1.08),vLit.z);',
    '  vec3 col=tex.rgb*light;',
    '#ifdef WATER',
    '  col*=0.92+0.1*sin(vW.x*1.3+vW.z*1.7+uTime*1.8)*sin(vW.z*0.9-uTime*1.1);',
    '#endif',
    '  float fog=smoothstep(uFogNear,uFogFar,vD); col=mix(col,uFogColor,fog);',
    '  gl_FragColor=vec4(col,tex.a*uOpacity);',
    '}'].join('\n');
  var blockMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS });
  var WU = Object.assign({}, U, { uAlphaTest: { value: 0 }, uOpacity: { value: .74 } });
  var waterMat = new THREE.ShaderMaterial({ uniforms: WU, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, defines: { WATER: 1 } });

  /* ---------------- sky, sun, stars, clouds ---------------- */
  var skyU = { uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uNight: { value: 0 }, uSunCol: { value: new THREE.Color(1, .9, .7) } };
  var sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir=normalize(position); vec4 p=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*p; gl_Position.z=gl_Position.w*0.9999; }',
    fragmentShader: [
      'uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uSun; uniform float uNight; uniform vec3 uSunCol; varying vec3 vDir;',
      'float h(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453); }',
      'void main(){ vec3 d=normalize(vDir); float y=d.y;',
      ' vec3 col=mix(uHor,uTop,smoothstep(-0.02,0.55,y)); col=mix(col,uHor*0.55,smoothstep(0.0,-0.35,y));',
      ' float s=dot(d,uSun); col+=uSunCol*(pow(max(s,0.0),12.0)*0.25+pow(max(s,0.0),220.0)*0.6);',
      ' col=mix(col,vec3(1.0,0.97,0.85),smoothstep(0.9988,0.9993,s));',
      ' float m=dot(d,-uSun); col=mix(col,vec3(0.86,0.9,1.0),smoothstep(0.9990,0.9994,m)*uNight); col+=vec3(0.15,0.18,0.3)*pow(max(m,0.0),60.0)*uNight;',
      ' vec3 c=floor(d*260.0); float st=h(c); if(st>0.9965 && y>0.0){ col+=vec3(0.9,0.92,1.0)*(st-0.9965)*280.0*uNight*smoothstep(0.0,0.25,y); }',
      ' gl_FragColor=vec4(col,1.0); }'].join('\n')
  }));
  sky.renderOrder = -10; scene.add(sky);
  function cloudTex() {
    var c = document.createElement('canvas'); c.width = c.height = 512; var x = c.getContext('2d'), r = EC_mulberry32(99);
    for (var i = 0; i < 70; i++) {
      var cx = r() * 512, cy = r() * 512, n = 4 + (r() * 6) | 0;
      for (var k = 0; k < n; k++) {
        var px = cx + (r() - .5) * 70, py = cy + (r() - .5) * 30, rad = 14 + r() * 26;
        for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) {
          var g = x.createRadialGradient(px + ox * 512, py + oy * 512, 0, px + ox * 512, py + oy * 512, rad);
          g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px + ox * 512 - rad, py + oy * 512 - rad, rad * 2, rad * 2);
        }
      }
    }
    var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t;
  }
  var clouds = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({ map: cloudTex(), transparent: true, opacity: .8, depthWrite: false, fog: true }));
  clouds.rotation.x = -Math.PI / 2; clouds.position.y = CH + 18; clouds.renderOrder = -5; scene.add(clouds);

  /* ---------------- selection box, cracks, particles ---------------- */
  var selBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)), new THREE.LineBasicMaterial({ color: 0x0a0f1c, transparent: true, opacity: .6 }));
  selBox.visible = false; scene.add(selBox);
  var crackTex = EC_TEX.cracks().map(function (c) { var t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; return t; });
  var crack = new THREE.Mesh(new THREE.BoxGeometry(1.006, 1.006, 1.006), new THREE.MeshBasicMaterial({ map: crackTex[0], transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  crack.visible = false; scene.add(crack);
  var PMAX = 500, pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(PMAX * 3), pCol = new Float32Array(PMAX * 3), parts = [];
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  var dotC = document.createElement('canvas'); dotC.width = dotC.height = 32; (function (x) { var g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(.55, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); })(dotC.getContext('2d'));
  var pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: .16, vertexColors: true, sizeAttenuation: true, fog: true, map: new THREE.CanvasTexture(dotC), alphaTest: .35, transparent: false }));
  pts.frustumCulled = false; scene.add(pts);
  function burst(x, y, z, rgb, n, spread, up, life) {
    for (var i = 0; i < n; i++) {
      if (parts.length >= PMAX) parts.shift();
      var v = .75 + Math.random() * .4;
      parts.push({ x: x + (Math.random() - .5) * spread, y: y + (Math.random() - .5) * spread, z: z + (Math.random() - .5) * spread, vx: (Math.random() - .5) * 4, vy: Math.random() * (up || 4), vz: (Math.random() - .5) * 4, l: (life || .8) * (.6 + Math.random() * .6), c: [rgb[0] * v, rgb[1] * v, rgb[2] * v], g: up === 0 ? 0 : 1 });
    }
  }
  function updParts(dt) {
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.l -= dt; if (p.l <= 0) { parts.splice(i, 1); continue; }
      p.vy -= 18 * dt * p.g; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.g && world && TB.SOL[Math.max(0, world.get(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z)))]) { p.y = Math.floor(p.y) + 1.01; p.vy = 0; p.vx *= .5; p.vz *= .5; }
    }
    for (i = 0; i < PMAX; i++) {
      if (i < parts.length) { var q = parts[i]; pPos[i * 3] = q.x; pPos[i * 3 + 1] = q.y; pPos[i * 3 + 2] = q.z; pCol[i * 3] = q.c[0]; pCol[i * 3 + 1] = q.c[1]; pCol[i * 3 + 2] = q.c[2]; }
      else { pPos[i * 3 + 1] = -999; }
    }
    pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true; pGeo.setDrawRange(0, parts.length);
  }
  function tileRGB(id) { var d = EC_BLOCKS[id]; return EC_TEX.avg[d.tiles[1]] || [1, 1, 1]; }

  /* ---------------- held item view ---------------- */
  var vmScene = new THREE.Scene(), vmCam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .01, 10);
  vmScene.add(new THREE.AmbientLight(0xffffff, 1));
  var vmHolder = new THREE.Group(); vmScene.add(vmHolder);
  var vmMesh = null, vmId = -1, vmMats = {};
  function boxUV(id) {
    var g = new THREE.BoxGeometry(.42, .42, .42), uv = g.attributes.uv, d = EC_BLOCKS[id], tx = EC_TEX;
    var faces = [d.tiles[1], d.tiles[1], d.tiles[0], d.tiles[2], d.tiles[1], d.tiles[1]];
    for (var f = 0; f < 6; f++) {
      var r = tx.uv(tx.index[faces[f]]);
      for (var k = 0; k < 4; k++) { var u = uv.getX(f * 4 + k), v = uv.getY(f * 4 + k); uv.setXY(f * 4 + k, r[0] + (r[2] - r[0]) * u, r[1] + (r[3] - r[1]) * v); }
    }
    return g;
  }
  function setHeld(id) {
    if (id === vmId) return; vmId = id;
    if (vmMesh) { vmHolder.remove(vmMesh); vmMesh.geometry.dispose(); vmMesh = null; }
    if (id <= 0) return;
    var d = EC_def(id);
    if (id < 128 && d.shape === 'cube' && !d.liquid) {
      vmMesh = new THREE.Mesh(boxUV(id), vmMats.block || (vmMats.block = new THREE.MeshBasicMaterial({ map: atlas, alphaTest: .5 })));
      vmMesh.position.set(.42, -.36, -.78); vmMesh.rotation.set(.1, -.7, 0); vmMesh.scale.setScalar(.55);
    } else {
      var t = new THREE.CanvasTexture(EC_iconCanvas(id));
      vmMesh = new THREE.Mesh(new THREE.PlaneGeometry(.24, .24), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .3, side: THREE.DoubleSide }));
      vmMesh.position.set(.36, -.27, -.66); vmMesh.rotation.set(0, -.45, .2);
    }
    vmHolder.add(vmMesh);
  }

  /* ---------------- save database (IndexedDB) ---------------- */
  var DB = (function () {
    var dbp = null;
    function open() {
      if (dbp) return dbp;
      dbp = new Promise(function (res, rej) {
        if (!window.indexedDB) return rej('no idb');
        var r = indexedDB.open('eduverse-craft', 1);
        r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains('worlds')) d.createObjectStore('worlds', { keyPath: 'id' }); if (!d.objectStoreNames.contains('chunks')) d.createObjectStore('chunks'); };
        r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
      });
      return dbp;
    }
    function tx(store, mode, fn) { return open().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction(store, mode), s = t.objectStore(store), out = fn(s); t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); }; t.onerror = function () { rej(t.error); }; }); }); }
    return {
      worlds: function () { return tx('worlds', 'readonly', function (s) { return s.getAll(); }).then(function (a) { return (a || []).sort(function (x, y) { return (y.played || 0) - (x.played || 0); }); }).catch(function () { return []; }); },
      putWorld: function (w) { return tx('worlds', 'readwrite', function (s) { s.put(w); }).catch(function () { }); },
      delWorld: function (id) { return tx('worlds', 'readwrite', function (s) { s.delete(id); }).then(function () { return tx('chunks', 'readwrite', function (s) { s.delete(IDBKeyRange.bound(id + '|', id + '|\uffff')); }); }).catch(function () { }); },
      getChunk: function (wid, key) { return tx('chunks', 'readonly', function (s) { return s.get(wid + '|' + key); }).then(function (v) { return v ? new Uint8Array(v) : null; }).catch(function () { return null; }); },
      putChunks: function (wid, list) { if (!list.length) return Promise.resolve(); return tx('chunks', 'readwrite', function (s) { list.forEach(function (c) { s.put(c.data.slice().buffer, wid + '|' + c.key); }); }).catch(function () { }); }
    };
  })();

  /* ---------------- game state ---------------- */
  var G = { state: 'boot', mode: 'creative', meta: null, sci: null, dayLight: 1, moving: false, dead: false };
  var world = null, mobs = [];
  var pos = new THREE.Vector3(), vel = new THREE.Vector3(), yaw = 0, pitch = 0, onGround = false, flying = false, inWater = false, headWater = false, inMagma = false;
  var fallStart = null, hurtCD = 0, air = 10, walkDist = 0, bob = 0, swing = 0, sprinting = false;
  var inv = [], sel = 0, cursor = null;
  G.pos = pos; G.inv = inv;
  var HW = .3, PH = 1.8, EYE = 1.62;

  function blankInv() { inv.length = 0; for (var i = 0; i < 36; i++) inv.push(null); }
  function stackMax(id) { return id >= 128 ? EC_ITEMS[id].stack : 64; }
  function addItem(id, n) {
    var max = stackMax(id), i;
    for (i = 0; i < 36 && n > 0; i++) { var s = inv[i]; if (s && s.id === id && s.n < max) { var k = Math.min(n, max - s.n); s.n += k; n -= k; } }
    for (i = 0; i < 36 && n > 0; i++) if (!inv[i]) { var k2 = Math.min(n, max); inv[i] = { id: id, n: k2 }; n -= k2; }
    drawHotbar(); return n;
  }
  function countItem(id) { var c = 0; inv.forEach(function (s) { if (s && s.id === id) c += s.n; }); return c; }
  function takeItem(id, n) { for (var i = 35; i >= 0 && n > 0; i--) { var s = inv[i]; if (s && s.id === id) { var k = Math.min(n, s.n); s.n -= k; n -= k; if (!s.n) inv[i] = null; } } drawHotbar(); }
  function held() { var s = inv[sel]; return s ? s.id : 0; }

  /* ---------------- worlds ---------------- */
  function seedNumber(s) { s = String(s || '').trim(); if (!s) return (Math.random() * 4294967295) >>> 0; if (/^-?\d+$/.test(s)) return (parseInt(s, 10) >>> 0); return EC_hashSeed(s); }
  function findSpawn(gen, flat) {
    if (flat) return [.5, SEA + 1, .5];
    for (var r = 0; r < 4000; r += 8) {
      for (var a = 0; a < 8; a++) {
        var x = Math.round(Math.cos(a / 8 * 6.283) * r), z = Math.round(Math.sin(a / 8 * 6.283) * r), c = gen.column(x, z);
        if ((c.bio === 'plains' || c.bio === 'forest') && c.h > SEA + 1 && c.h < 70) return [x + .5, c.h + 1, z + .5];
      }
    }
    return [.5, 80, .5];
  }
  function makeWorld(seedNum, flat, wid) {
    if (world) world.dispose();
    world = new EC_World({
      scene: scene, seedNum: seedNum, flat: flat, mat: blockMat, wmat: waterMat, workerUrl: 'js/worker.js?v=1',
      loadSaved: function (key) { return wid ? DB.getChunk(wid, key) : Promise.resolve(null); },
      onUnload: function (c) { if (wid && c.unsaved) DB.putChunks(wid, [c]); }
    });
    world.onChunk = function (c) { if (G.sci) G.sci.onChunk(c); };
    G.world = world;
  }
  function newWorld(name, mode, seedTxt) {
    var seedNum = seedNumber(seedTxt), flat = mode === 'lab', gen = new EC_Gen(seedNum), sp = findSpawn(gen, flat);
    var meta = { id: 'w' + Date.now().toString(36) + ((Math.random() * 1e4) | 0), name: name || T('defaultName'), mode: mode, seed: String(seedTxt || seedNum), seedNum: seedNum, flat: flat,
      created: Date.now(), played: Date.now(), spawn: sp, pos: sp, yaw: 0, pitch: -.1, hp: 20, en: 20, time: .04, day: 1, inv: null, sel: 0, sci: null, saplings: [], flying: false };
    blankInv();
    if (mode === 'survival') { addItem(I.MANGO, 3); }
    else if (mode === 'creative') [B.GRASS, B.PLANKS, B.BRICK, B.GLASS, B.DIYA, B.MARBLE, B.TILE_RED, B.NEEM_LOG, B.WATER].forEach(function (id, i) { inv[i] = { id: id, n: 64 }; });
    else [B.CELL, B.WIRE, B.BULB, B.SOLAR, B.COPPER_BLOCK, B.AT_H, B.AT_O, B.AT_C, B.DIYA].forEach(function (id, i) { inv[i] = { id: id, n: 64 }; });
    meta.inv = inv.slice();
    DB.putWorld(meta);
    startWorld(meta);
  }
  function startWorld(meta) {
    G.meta = meta; G.mode = meta.mode; G.dead = false;
    document.body.classList.toggle('creative', meta.mode !== 'survival');
    blankInv(); (meta.inv || []).forEach(function (s, i) { inv[i] = s ? { id: s.id, n: s.n } : null; }); sel = meta.sel || 0;
    pos.set(meta.pos[0], meta.pos[1], meta.pos[2]); vel.set(0, 0, 0); yaw = meta.yaw || 0; pitch = meta.pitch || 0;
    G.hp = meta.hp; G.en = meta.en; air = 10; flying = !!meta.flying && meta.mode !== 'survival';
    mobs.forEach(function (m) { scene.remove(m.mesh); }); mobs = [];
    G.sci = new EC_Science(G); G.gen = new EC_Gen(meta.seedNum);
    makeWorld(meta.seedNum, meta.flat, meta.id);
    G.state = 'loading'; showScreen('loading'); $('load-fill').style.width = '0%'; $('load-txt').textContent = T('building');
    tipCycle();
    meta.played = Date.now(); DB.putWorld(meta);
  }
  function snapshotMeta() {
    var m = G.meta; if (!m) return;
    m.pos = [pos.x, pos.y, pos.z]; m.yaw = yaw; m.pitch = pitch; m.hp = G.hp; m.en = G.en; m.inv = inv.map(function (s) { return s ? { id: s.id, n: s.n } : null; });
    m.sel = sel; m.flying = flying; m.played = Date.now();
  }
  var saving = false;
  function saveAll() {
    if (!G.meta || !world || saving) return Promise.resolve();
    saving = true; snapshotMeta();
    var list = []; world.chunks.forEach(function (c) { if (c.unsaved) { list.push(c); c.unsaved = false; } });
    return Promise.all([DB.putWorld(G.meta), DB.putChunks(G.meta.id, list)]).then(function () { saving = false; }, function () { saving = false; });
  }
  setInterval(function () { if (G.state === 'play' || G.state === 'pause') saveAll(); }, 20000);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (G.state === 'play') pauseGame(); saveAll(); } });
  window.addEventListener('pagehide', function () { saveAll(); });

  /* ---------------- input ---------------- */
  var keys = {}, mouseL = false, mouseR = false, locked = false, lastSpace = 0, lastW = 0, wantUnlock = false;
  var touchMove = { x: 0, y: 0 }, touchJump = false, touchDown = false, touchMining = false, touchMode = 'build';
  addEventListener('keydown', function (e) {
    if (e.target && e.target.tagName === 'INPUT') return;
    var k = e.code; keys[k] = true; EC_Audio.init();
    if (G.state === 'play') {
      if (/^Digit[1-9]$/.test(k)) { selectSlot(+k.slice(5) - 1); }
      if (k === 'KeyE' || k === 'Tab') { e.preventDefault(); openInv(); }
      if (k === 'Space') { var now = performance.now(); if (G.mode !== 'survival' && now - lastSpace < 280) { flying = !flying; vel.y = 0; toast(T(flying ? 'flyOn' : 'flyOff')); } lastSpace = now; e.preventDefault(); }
      if (k === 'KeyF' && G.mode !== 'survival') { flying = !flying; vel.y = 0; toast(T(flying ? 'flyOn' : 'flyOff')); }
      if (k === 'KeyW') { var n2 = performance.now(); if (n2 - lastW < 260) sprinting = true; lastW = n2; }
      if (k === 'F3') { e.preventDefault(); S.fps = !S.fps; saveSettings(); $('fps').hidden = !S.fps; }
      if (k === 'KeyB') { openInv('book'); }
    } else if (G.state === 'inv' && (k === 'KeyE' || k === 'Escape' || k === 'Tab')) { e.preventDefault(); closeInv(); }
  });
  addEventListener('keyup', function (e) { keys[e.code] = false; if (e.code === 'KeyW') sprinting = false; });
  canvas.addEventListener('mousedown', function (e) {
    EC_Audio.init();
    if (G.state !== 'play' || isTouch) return;
    if (!locked) { lockPointer(); return; }
    if (e.button === 0) { mouseL = true; attackOrStart(); }
    else if (e.button === 2) { mouseR = true; useOrPlace(); placeRepeat = .28; }
    else if (e.button === 1) { pickBlock(); e.preventDefault(); }
  });
  addEventListener('mouseup', function (e) { if (e.button === 0) { mouseL = false; } if (e.button === 2) mouseR = false; });
  addEventListener('contextmenu', function (e) { if (G.state === 'play' || G.state === 'inv') e.preventDefault(); });
  addEventListener('mousemove', function (e) {
    if (!locked || G.state !== 'play') return;
    var s = S.sens * .00028; yaw -= e.movementX * s; pitch -= e.movementY * s; pitch = Math.max(-1.56, Math.min(1.56, pitch));
  });
  addEventListener('wheel', function (e) { if (G.state !== 'play') return; selectSlot((sel + (e.deltaY > 0 ? 1 : -1) + 9) % 9); }, { passive: true });
  function lockPointer() { if (isTouch) return; try { var p = canvas.requestPointerLock({ unadjustedMovement: true }); if (p && p.catch) p.catch(function () { canvas.requestPointerLock(); }); } catch (e) { canvas.requestPointerLock(); } }
  document.addEventListener('pointerlockchange', function () {
    locked = document.pointerLockElement === canvas;
    if (!locked) { mouseL = mouseR = false; keys = {}; if (G.state === 'play' && !wantUnlock) pauseGame(); wantUnlock = false; }
  });
  addEventListener('resize', function () { renderer.setSize(innerWidth, innerHeight); camera.aspect = vmCam.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); vmCam.updateProjectionMatrix(); });

  /* touch controls */
  (function () {
    var stick = $('stick'), knob = $('stick-knob'), sid = null, sx = 0, sy = 0, R = 52;
    stick.addEventListener('touchstart', function (e) { e.preventDefault(); EC_Audio.init(); var t = e.changedTouches[0]; sid = t.identifier; var r = stick.getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top + r.height / 2; mv(t); }, { passive: false });
    function mv(t) { var dx = t.clientX - sx, dy = t.clientY - sy, l = Math.hypot(dx, dy), k = l > R ? R / l : 1; dx *= k; dy *= k; knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; touchMove.x = dx / R; touchMove.y = dy / R; }
    stick.addEventListener('touchmove', function (e) { e.preventDefault(); for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === sid) mv(e.changedTouches[i]); }, { passive: false });
    function end(e) { for (var i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === sid) { sid = null; touchMove.x = touchMove.y = 0; knob.style.transform = ''; } }
    stick.addEventListener('touchend', end); stick.addEventListener('touchcancel', end);
    var looks = {};
    canvas.addEventListener('touchstart', function (e) {
      e.preventDefault(); EC_Audio.init(); if (G.state !== 'play') return;
      for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i]; looks[t.identifier] = { x: t.clientX, y: t.clientY, t0: performance.now(), moved: 0, hold: false }; }
    }, { passive: false });
    canvas.addEventListener('touchmove', function (e) {
      e.preventDefault(); if (G.state !== 'play') return;
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i], L = looks[t.identifier]; if (!L) continue;
        var dx = t.clientX - L.x, dy = t.clientY - L.y; L.x = t.clientX; L.y = t.clientY; L.moved += Math.abs(dx) + Math.abs(dy);
        var s = S.sens * .00055; yaw -= dx * s; pitch -= dy * s; pitch = Math.max(-1.56, Math.min(1.56, pitch));
      }
    }, { passive: false });
    function tend(e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i], L = looks[t.identifier]; if (!L) continue; delete looks[t.identifier];
        if (L.hold) { touchMining = false; continue; }
        if (performance.now() - L.t0 < 300 && L.moved < 14 && G.state === 'play') { if (touchMode === 'build') { if (!attackMob()) useOrPlace(); } else { if (!attackMob()) { touchMining = true; setTimeout(function () { touchMining = false; }, 120); } } }
      }
    }
    canvas.addEventListener('touchend', tend); canvas.addEventListener('touchcancel', tend);
    setInterval(function () { // promote a still finger to a "hold" (mining)
      var now = performance.now();
      Object.keys(looks).forEach(function (k) { var L = looks[k]; if (!L.hold && now - L.t0 > 330 && L.moved < 26) { L.hold = true; touchMining = true; attackOrStart(); } });
    }, 50);
    function btn(id, down, up) { var b = $(id); b.addEventListener('touchstart', function (e) { e.preventDefault(); e.stopPropagation(); EC_Audio.init(); b.classList.add('on'); down(); }, { passive: false }); b.addEventListener('touchend', function (e) { e.preventDefault(); b.classList.remove('on'); up && up(); }); b.addEventListener('click', function () { if (!isTouch) { down(); up && up(); } }); }
    btn('t-jump', function () { touchJump = true; var now = performance.now(); if (G.mode !== 'survival' && now - lastSpace < 300) { flying = !flying; vel.y = 0; updTouchBtns(); } lastSpace = now; }, function () { touchJump = false; });
    btn('t-down', function () { touchDown = true; }, function () { touchDown = false; });
    btn('t-mode', function () { touchMode = touchMode === 'build' ? 'mine' : 'build'; updTouchBtns(); EC_Audio.click(); });
    btn('t-inv', function () { openInv(); });
    btn('t-fly', function () { flying = !flying; vel.y = 0; updTouchBtns(); toast(T(flying ? 'flyOn' : 'flyOff')); });
    btn('t-menu', function () { pauseGame(); });
  })();
  function updTouchBtns() {
    $('t-mode').innerHTML = touchMode === 'build' ? T('tBuild') : T('tMine');
    $('t-fly').hidden = G.mode === 'survival'; $('t-down').hidden = !flying;
  }

  /* ---------------- player physics ---------------- */
  var fwd = new THREE.Vector3(), right = new THREE.Vector3();
  function blockAt(x, y, z) { return world ? world.get(Math.floor(x), Math.floor(y), Math.floor(z)) : 0; }
  function updatePlayer(dt) {
    var mx = 0, mz = 0;
    if (keys.KeyW || keys.ArrowUp) mz += 1; if (keys.KeyS || keys.ArrowDown) mz -= 1;
    if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
    if (touchMove.x || touchMove.y) { mx += touchMove.x; mz -= touchMove.y; }
    var ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    var sprint = (keys.ControlLeft || keys.ControlRight || sprinting || (isTouch && ml > .97)) && mz > .3;
    var jump = keys.Space || touchJump, down = keys.ShiftLeft || keys.ShiftRight || touchDown;
    var feetId = blockAt(pos.x, pos.y + .1, pos.z), bodyId = blockAt(pos.x, pos.y + .9, pos.z), headId = blockAt(pos.x, pos.y + EYE, pos.z);
    inWater = feetId === B.WATER || bodyId === B.WATER; headWater = headId === B.WATER;
    inMagma = feetId === B.MAGMA || bodyId === B.MAGMA;
    var speed = flying ? (sprint ? 17 : 10) : (sprint ? 5.9 : 4.3);
    if (inWater && !flying) speed *= .6; if (down && !flying && onGround) speed *= .45;
    if (G.mode === 'survival' && G.en <= 2) speed *= .8;
    fwd.set(-Math.sin(yaw), 0, -Math.cos(yaw)); right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    var tx = (fwd.x * mz + right.x * mx) * speed, tz = (fwd.z * mz + right.z * mx) * speed;
    var acc = onGround || flying ? 14 : (inWater ? 6 : 3.2);
    vel.x += (tx - vel.x) * Math.min(1, acc * dt); vel.z += (tz - vel.z) * Math.min(1, acc * dt);
    if (flying) { var ty = (jump ? 1 : 0) - (down ? 1 : 0); vel.y += (ty * 9 - vel.y) * Math.min(1, 10 * dt); }
    else if (inWater || inMagma) { vel.y -= 9 * dt; if (jump) vel.y = Math.min(vel.y + 22 * dt, 3.6); vel.y = Math.max(vel.y, -3.5); }
    else { vel.y -= 28 * dt; vel.y = Math.max(vel.y, -50); if (jump && onGround) { vel.y = 8.4; onGround = false; EC_Audio.jump(); if (G.mode === 'survival') G.en = Math.max(0, G.en - .05); } }
    var wasGround = onGround, py = pos.y;
    var r = world.move(pos, vel, dt, HW, down && onGround && !flying ? 1.5 : PH, 0);
    // crouch: don't walk off edges
    if (down && wasGround && !flying && !world.boxHits(pos.x - HW + .05, pos.y - .5, pos.z - HW + .05, pos.x + HW - .05, pos.y - .01, pos.z + HW - .05)) { pos.x -= vel.x * dt; pos.z -= vel.z * dt; vel.x = vel.z = 0; }
    onGround = r.ground || (onGround && vel.y === 0 && world.boxHits(pos.x - HW, pos.y - .05, pos.z - HW, pos.x + HW, pos.y, pos.z + HW));
    if (flying && onGround && G.mode !== 'survival' && !jump) { /* landing keeps flight */ }
    // auto-step for touch players
    if (isTouch && onGround && (r.hitX || r.hitZ) && ml > .2 && !flying) {
      var fx = pos.x + Math.sign(vel.x || fwd.x * mz) * .6, fz = pos.z + Math.sign(vel.z || fwd.z * mz) * .6;
      if (!world.boxHits(pos.x - HW, pos.y + 1.01, pos.z - HW, pos.x + HW, pos.y + 1 + PH, pos.z + HW)) vel.y = 8.4;
    }
    // fall damage
    if (!onGround && !flying && !inWater) { if (fallStart === null || pos.y > fallStart) fallStart = pos.y; }
    if (onGround || inWater || flying) {
      if (fallStart !== null && onGround && !inWater && G.mode === 'survival') { var fall = fallStart - pos.y; if (fall > 3.6) damage(Math.floor(fall - 3), 'fall'); }
      fallStart = null;
    }
    if (pos.y < -20) { pos.y = CH; vel.y = 0; }
    // steps
    G.moving = ml > .1;
    var hs = Math.hypot(vel.x, vel.z);
    if (onGround && hs > .5) { walkDist += hs * dt; bob += hs * dt * 2.2; if (walkDist > 1.7) { walkDist = 0; var below = blockAt(pos.x, pos.y - .2, pos.z); if (below > 0) EC_Audio.step(EC_BLOCKS[below].snd); } }
    if (inWater && !G._wasWater && vel.y < -4) EC_Audio.splash(); G._wasWater = inWater;
    if (G.mode === 'survival') G.en = Math.max(0, G.en - dt * (sprint && hs > 1 ? 1 / 22 : 1 / 75));
    return py;
  }

  /* ---------------- looking, mining, placing ---------------- */
  var target = null, mineT = 0, mineKey = '', placeRepeat = 0, breakCD = 0, eye = new THREE.Vector3(), dir = new THREE.Vector3();
  function reach() { return G.mode === 'survival' ? 5 : 7; }
  function updateTarget() {
    eye.set(pos.x, pos.y + EYE, pos.z); camera.getWorldDirection(dir);
    var h = world.raycast(eye, dir, reach(), false);
    target = h;
    if (h) {
      var shp = h.shape; selBox.visible = true;
      if (shp === 1 || shp === 2) { selBox.scale.set(.7, shp === 2 ? .3 : .9, .7); selBox.position.set(h.x + .5, h.y + (shp === 2 ? .15 : .45), h.z + .5); }
      else if (shp === 3) { selBox.scale.set(1, .07, 1); selBox.position.set(h.x + .5, h.y + .035, h.z + .5); }
      else { selBox.scale.set(1, 1, 1); selBox.position.set(h.x + .5, h.y + .5, h.z + .5); }
    } else selBox.visible = false;
    var el = $('target');
    if (h && (G.state === 'play')) {
      var d = EC_BLOCKS[h.id], txt = EC_bname(h.id) + (d.sym ? ' <em>' + d.sym + '</em>' : '');
      if (G.mode === 'survival' && d.tier && !canHarvest(h.id, held())) txt += ' <em>· ' + T('needTier' + d.tier) + '</em>';
      if (el._t !== txt) { el.innerHTML = txt; el._t = txt; } el.hidden = false;
    } else el.hidden = true;
  }
  function toolOf(id) { return id >= 128 ? EC_ITEMS[id] : null; }
  function canHarvest(bid, hid) { var d = EC_BLOCKS[bid]; if (!d.tier) return true; var t = toolOf(hid); return !!(t && t.tool === 'pick' && t.tier >= d.tier); }
  function breakTime(bid, hid) {
    var d = EC_BLOCKS[bid]; if (d.hard < 0) return Infinity; if (G.mode !== 'survival') return 0;
    var t = toolOf(hid), sp = (t && d.tool && t.tool === d.tool) ? t.speed : 1;
    return d.hard * 1.5 / sp * (canHarvest(bid, hid) ? 1 : 3.3);
  }
  function mobOnRay() {
    var best = null, bd = target ? target.t + .3 : reach();
    mobs.forEach(function (m) { var t = m.hitTest(eye, dir, Math.min(bd, 4.2)); if (t >= 0 && t < bd) { bd = t; best = m; } });
    return best;
  }
  function attackMob() {
    eye.set(pos.x, pos.y + EYE, pos.z); camera.getWorldDirection(dir);
    var m = mobOnRay(); if (!m) return false;
    swing = .3; var t = toolOf(held()), dmg = t ? t.dmg : 1;
    m.vel.x += dir.x * 6; m.vel.z += dir.z * 6; m.vel.y = 4; m.goal = 2; m.flee = true; m.walking = true; m.yaw = Math.atan2(dir.x, dir.z);
    if (m.type === 'smog') {
      m.hp -= dmg; EC_Audio.pop(); burst(m.pos.x, m.pos.y + .5, m.pos.z, [.4, .36, .45], 10, .6, 3, .6);
      if (m.hp <= 0) killMob(m, true);
    } else EC_Audio.pop();
    return true;
  }
  function killMob(m, byPlayer) {
    scene.remove(m.mesh); mobs.splice(mobs.indexOf(m), 1);
    burst(m.pos.x, m.pos.y + .5, m.pos.z, [.55, .5, .6], 30, .8, 5, 1);
    if (byPlayer) {
      if (G.mode === 'survival') { var n = 1 + ((Math.random() * 2) | 0); addItem(I.SOOT, n); pickupNote(I.SOOT, n); }
      if (!G.meta.smogTip) { G.meta.smogTip = 1; toast(T('smogCleared'), T('smogClearedD'), true); }
    }
  }
  function attackOrStart() { if (attackMob()) { breakCD = .35; } }
  function doBreak(h) {
    var id = h.id, d = EC_BLOCKS[id];
    world.set(h.x, h.y, h.z, 0);
    // let water flow into the gap
    var wn = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]].some(function (n) { return world.get(h.x + n[0], h.y + n[1], h.z + n[2]) === B.WATER; });
    if (wn && id !== B.WATER) world.set(h.x, h.y, h.z, B.WATER);
    // plants on top fall
    var up = world.get(h.x, h.y + 1, h.z); if (up > 0 && (TB.SHP[up] === 1 || TB.SHP[up] === 2 || TB.SHP[up] === 3)) { world.set(h.x, h.y + 1, h.z, 0); if (G.mode === 'survival' && EC_BLOCKS[up].drop > 0) give(EC_BLOCKS[up].drop, 1); }
    EC_Audio.brk(d.snd); burst(h.x + .5, h.y + .5, h.z + .5, tileRGB(id), G.state === 'title' ? 0 : (S.quality === 'high' ? 22 : 12), .8);
    swing = .25;
    if (G.mode === 'survival') {
      if (canHarvest(id, held())) {
        var drop = d.drop;
        if (id === B.NEEM_LEAVES || id === B.DEODAR_LEAVES) { if (Math.random() < .08) give(B.SAPLING, 1); }
        else if (id === B.MANGO_LEAVES) { if (Math.random() < .2) give(I.MANGO, 1); else if (Math.random() < .07) give(B.SAPLING, 1); }
        else if (id === B.PALM_LEAVES) { if (Math.random() < .12) give(I.COCONUT, 1); }
        if (drop > 0) give(drop, 1);
      } else if (d.tier) toast(T('needTier' + d.tier));
    }
    G.sci.onBreak(id); G.sci.onRemove(id, h.x, h.y, h.z);
    discover(id);
  }
  function give(id, n) { var left = addItem(id, n); if (left < n) { pickupNote(id, n - left); EC_Audio.pickup(); } if (left > 0) toast(T('invFull')); }
  function updateMining(dt) {
    breakCD -= dt; placeRepeat -= dt;
    var mining = (mouseL || touchMining) && G.state === 'play';
    if (mouseR && placeRepeat <= 0) { useOrPlace(); placeRepeat = .22; }
    if (!mining || !target || breakCD > 0) { mineT = 0; crack.visible = false; $('mine-ring').style.opacity = 0; return; }
    var k = target.x + ',' + target.y + ',' + target.z;
    if (k !== mineKey) { mineKey = k; mineT = 0; }
    var bt = breakTime(target.id, held());
    if (bt === Infinity) { crack.visible = false; return; }
    if (bt === 0) { doBreak(target); breakCD = .22; mineT = 0; return; }
    mineT += dt; swing = Math.max(swing, .12);
    if (((mineT * 4) | 0) !== (((mineT - dt) * 4) | 0)) EC_Audio.dig(EC_BLOCKS[target.id].snd);
    var f = Math.min(1, mineT / bt);
    crack.visible = true; crack.position.set(target.x + .5, target.y + .5, target.z + .5); crack.material.map = crackTex[Math.min(4, (f * 5) | 0)];
    var ring = $('mine-ring'); ring.style.opacity = 1; ring.querySelector('circle').style.strokeDashoffset = 100.5 * (1 - f);
    if (Math.random() < dt * 8) burst(target.x + .5 + dir.x * -.5, target.y + .5 - dir.y * .5, target.z + .5 - dir.z * .5, tileRGB(target.id), 1, .9, 2, .4);
    if (mineT >= bt) { doBreak(target); mineT = 0; breakCD = .12; crack.visible = false; }
  }
  function useOrPlace() {
    if (!target) return;
    var tid = target.id, hid = held();
    // interact
    if ((tid === B.WORKBENCH || tid === B.KILN) && !(keys.ShiftLeft || keys.ShiftRight)) { openInv('craft'); return; }
    if (hid >= 128) { var it = EC_ITEMS[hid]; if (it.food) eat(hid); return; }
    if (!hid) return;
    var p = [target.x + target.n[0], target.y + target.n[1], target.z + target.n[2]];
    if (TB.SHP[tid] === 1 && tid !== hid) p = [target.x, target.y, target.z]; // replace grass/flowers
    var cur = world.get(p[0], p[1], p[2]); if (cur === -1 || p[1] < 1 || p[1] >= CH) return;
    if (cur !== 0 && cur !== B.WATER && TB.SHP[cur] !== 1) return;
    var d = EC_BLOCKS[hid];
    if (d.solid) {
      var inter = p[0] + 1 > pos.x - HW && p[0] < pos.x + HW && p[1] + 1 > pos.y && p[1] < pos.y + PH && p[2] + 1 > pos.z - HW && p[2] < pos.z + HW;
      if (inter) return;
      if (mobs.some(function (m) { return p[0] + 1 > m.pos.x - m.p.hw && p[0] < m.pos.x + m.p.hw && p[1] + 1 > m.pos.y && p[1] < m.pos.y + m.p.h && p[2] + 1 > m.pos.z - m.p.hw && p[2] < m.pos.z + m.p.hw; })) return;
    }
    if ((d.shape === 'cross' || d.shape === 'diya' || d.shape === 'wire')) { var below = world.get(p[0], p[1] - 1, p[2]); if (below <= 0 || !TB.SOL[below]) return; }
    if (hid === B.SAPLING) { var bl = world.get(p[0], p[1] - 1, p[2]); if (bl !== B.GRASS && bl !== B.SOIL && bl !== B.SNOW_GRASS) { toast(T('saplingSoil')); return; } G.meta.saplings.push([p[0], p[1], p[2], Date.now()]); }
    world.set(p[0], p[1], p[2], hid);
    EC_Audio.place(d.snd); swing = .25;
    if (G.mode === 'survival') takeItem(hid, 1);
    G.sci.onPlace(hid, p[0], p[1], p[2]);
    discover(hid);
  }
  function pickBlock() { if (!target || G.mode === 'survival') return; var id = target.id === B.BULB_ON ? B.BULB : target.id; var i = inv.findIndex(function (s, k) { return k < 9 && s && s.id === id; }); if (i >= 0) selectSlot(i); else { inv[sel] = { id: id, n: 64 }; drawHotbar(); selectSlot(sel); } }
  function eat(id) {
    if (G.mode !== 'survival') return;
    if (G.en >= 19.5) { toast(T('notHungry')); return; }
    G.en = Math.min(20, G.en + EC_ITEMS[id].food); takeItem(id, 1); EC_Audio.eat(); swing = .3;
    burst(pos.x + dir.x * .6, pos.y + EYE - .3, pos.z + dir.z * .6, id === I.MANGO ? [1, .7, .2] : [.9, .9, .85], 8, .2, 2, .5);
    toast(T('ate') + ' ' + EC_bname(id), EC_bfact(id));
  }
  function damage(n, src, from) {
    if (G.mode !== 'survival' || G.dead || hurtCD > 0) return;
    hurtCD = .5; G.hp -= n; EC_Audio.hurt();
    $('fx-hurt').style.opacity = 1; setTimeout(function () { $('fx-hurt').style.opacity = 0; }, 160);
    if (from) { var dx = pos.x - from.x, dz = pos.z - from.z, l = Math.hypot(dx, dz) || 1; vel.x += dx / l * 7; vel.z += dz / l * 7; vel.y = 5; }
    shake = .25;
    if (G.hp <= 0) { G.hp = 0; die(); }
  }
  G.damage = damage;
  var shake = 0;
  function die() {
    G.dead = true; G.state = 'dead'; if (locked) { wantUnlock = true; document.exitPointerLock(); }
    showScreen('dead');
  }
  function respawn() {
    var sp = G.meta.spawn; pos.set(sp[0], sp[1] + 1, sp[2]); vel.set(0, 0, 0); G.hp = 20; G.en = Math.max(G.en, 14); air = 10; G.dead = false;
    resume();
  }
  function discover(id) {
    var key = id === B.BULB_ON ? B.BULB : id;
    if (G.sci.seen(key) && EC_bfact(key) && G.mode !== 'lab') toast('<b>' + T('newDiscovery') + '</b> ' + EC_bname(key), EC_bfact(key));
  }

  /* ---------------- creatures ---------------- */
  var mobTimer = 2;
  function topSolid(x, z) { for (var y = CH - 1; y > 1; y--) { var id = world.get(x, y, z); if (id === -1) return -1; if (id > 0 && (TB.SOL[id] || id === B.WATER)) return y; } return -1; }
  function updateMobs(dt) {
    mobTimer -= dt;
    if (mobTimer < 0 && !G.meta.flat) {
      mobTimer = 2.5;
      var animals = mobs.filter(function (m) { return m.type !== 'smog'; }).length, smogs = mobs.length - animals;
      var a = Math.random() * 6.283, d = 18 + Math.random() * 18, x = Math.floor(pos.x + Math.cos(a) * d), z = Math.floor(pos.z + Math.sin(a) * d), y = topSolid(x, z);
      if (y > SEA) {
        var top = world.get(x, y, z);
        if (animals < 6 && (top === B.GRASS || top === B.SNOW_GRASS) && G.dayLight > .3) spawnMob(top === B.SNOW_GRASS || Math.random() < .4 ? 'goat' : 'peacock', x + .5, y + 1, z + .5);
        else if (G.mode === 'survival' && smogs < 4 && G.dayLight < .3 && TB.SOL[top]) spawnMob('smog', x + .5, y + 1, z + .5);
      }
    }
    for (var i = mobs.length - 1; i >= 0; i--) {
      var m = mobs[i]; m.update(dt, G);
      var dd = (m.pos.x - pos.x) * (m.pos.x - pos.x) + (m.pos.z - pos.z) * (m.pos.z - pos.z);
      if (dd > 80 * 80 || m.fade <= 0 || m.pos.y < -10 || !world.chunkAt(m.pos.x, m.pos.z)) { if (m.fade <= 0) burst(m.pos.x, m.pos.y + .4, m.pos.z, [.5, .45, .55], 14, .6, 2, .8); scene.remove(m.mesh); mobs.splice(i, 1); }
    }
  }
  function spawnMob(type, x, y, z) { var m = new EC_Mob(type, x, y, z); mobs.push(m); scene.add(m.mesh); if (type === 'smog' && !G.meta.smogWarned) { G.meta.smogWarned = 1; toast(T('smogWarn'), T('smogWarnD'), true); } }

  /* ---------------- day & night ---------------- */
  var C = function (h) { return new THREE.Color(h); };
  var SKY = { dayTop: C('#4f9ae6'), dayHor: C('#cde7f7'), setTop: C('#3d5a9e'), setHor: C('#f3a65f'), nightTop: C('#050916'), nightHor: C('#18203e'), dayLight: C('#fff9ee'), setLight: C('#ffcf9a'), nightLight: C('#7f8fc8') };
  var tmpC = new THREE.Color(), tmpC2 = new THREE.Color(), sunDir = new THREE.Vector3();
  function smooth(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function updateSky(dt) {
    var m = G.meta;
    if (G.state === 'play' && !m.flat) {
      var before = m.time; m.time += dt / 1200;
      if (m.time >= 1) { m.time -= 1; m.day++; if (G.mode === 'survival' && !G.dead) G.sci.progress('night'); toast(T('dayN', m.day)); }
      if (before < .5 && m.time >= .5 && G.mode === 'survival') toast(T('nightFalls'), T('nightFallsD'));
    }
    var t = m.flat ? .22 : m.time, a = t * Math.PI * 2;
    sunDir.set(Math.cos(a), Math.sin(a), .25).normalize();
    var day = smooth(-.12, .28, sunDir.y), set = Math.max(0, 1 - Math.abs(sunDir.y) / .32) * (1 - Math.max(0, -sunDir.y) * 2);
    set = Math.max(0, Math.min(1, set));
    G.dayLight = day;
    tmpC.copy(SKY.nightTop).lerp(SKY.dayTop, day).lerp(SKY.setTop, set * .5); skyU.uTop.value.copy(tmpC);
    tmpC2.copy(SKY.nightHor).lerp(SKY.dayHor, day).lerp(SKY.setHor, set * .75); skyU.uHor.value.copy(tmpC2);
    skyU.uSun.value.copy(sunDir); skyU.uNight.value = 1 - day;
    var lightC = tmpC.copy(SKY.nightLight).lerp(SKY.dayLight, day).lerp(SKY.setLight, set * .5), bright = .3 + .7 * day;
    U.uSky.value.copy(lightC).multiplyScalar(bright);
    var fogC = U.uFogColor.value.copy(tmpC2);
    var far = Math.max(28, (G.rdNow || S.rd) * CS - 6), near = far * .5;
    if (headWater) { fogC.set('#1d4f86').multiplyScalar(.3 + .7 * bright); near = 0; far = 16; }
    U.uFogNear.value = near; U.uFogFar.value = far; WU.uFogNear.value = near; WU.uFogFar.value = far;
    scene.fog.color.copy(fogC); scene.fog.near = near; scene.fog.far = far * 1.6;
    renderer.setClearColor(fogC);
    hemi.intensity = .25 + .55 * day; sunL.intensity = .1 + .5 * day; sunL.position.copy(sunDir).multiplyScalar(50).add(pos);
    clouds.material.opacity = .15 + .65 * day; clouds.material.color.copy(lightC).lerp(tmpC2, .3);
    clouds.position.x = pos.x; clouds.position.z = pos.z; clouds.material.map.offset.x = (performance.now() / 1000 * .0012 + pos.x / 1400 * 3) % 1; clouds.material.map.offset.y = (-pos.z / 1400 * 3) % 1;
    sky.position.copy(camera.position);
    $('fx-water').style.opacity = headWater ? 1 : 0;
    // clock
    var hr = (6 + t * 24) % 24, hh = Math.floor(hr), mm = Math.floor((hr - hh) * 60 / 10) * 10;
    var ct = T('dayLabel', m.day) + ' · ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    if ($('clock-txt')._t !== ct) { $('clock-txt').textContent = ct; $('clock-txt')._t = ct; $('clock-ico').textContent = day > .5 ? '☀' : (day > .1 ? '🌅' : '☾'); }
  }

  /* ---------------- survival + growth ---------------- */
  var statT = 0, growT = 0, lightT = 0;
  function updateSurvival(dt) {
    hurtCD -= dt;
    if (G.mode !== 'survival' || G.dead) return;
    if (headWater) { air -= dt; if (air <= 0) { air = 0; statT -= dt; if (statT < 0) { statT = 1; hurtCD = 0; damage(2, 'water'); } } } else air = Math.min(10, air + dt * 3);
    if (inMagma) { hurtCD = Math.min(hurtCD, 0); damage(4, 'magma'); vel.y = Math.max(vel.y, 4); }
    G._regen = (G._regen || 0) - dt;
    if (G._regen < 0) {
      G._regen = 3;
      if (G.en >= 15 && G.hp < 20) { G.hp = Math.min(20, G.hp + 1); G.en = Math.max(0, G.en - .4); }
      if (G.en <= 0) { hurtCD = 0; damage(1, 'hunger'); if (!G._hungerTip) { G._hungerTip = 1; toast(T('hungry')); } }
    }
  }
  function updateGrowth(dt) {
    growT -= dt; if (growT > 0) return; growT = 4;
    var list = G.meta.saplings || [], now = Date.now();
    for (var i = list.length - 1; i >= 0; i--) {
      var s = list[i];
      if (world.get(s[0], s[1], s[2]) !== B.SAPLING) { if (world.chunkAt(s[0], s[2])) list.splice(i, 1); continue; }
      if (now - s[3] > 40000 && Math.random() < .3) { growTree(s[0], s[1], s[2]); list.splice(i, 1); toast(T('treeGrew'), T('treeGrewD'), true); }
    }
  }
  function growTree(x, y, z) {
    var h = 4 + ((Math.random() * 2) | 0), top = y + h;
    for (var i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) for (var k = -2; k <= 1; k++) {
      if (i * i + j * j + (k + .5) * (k + .5) * 1.6 < 6.2 && world.get(x + i, top + k, z + j) === 0) world.set(x + i, top + k, z + j, Math.random() < .25 ? B.MANGO_LEAVES : B.NEEM_LEAVES);
    }
    if (world.get(x, top + 2, z) === 0) world.set(x, top + 2, z, B.NEEM_LEAVES);
    for (i = 0; i <= h; i++) world.set(x, y + i, z, B.NEEM_LOG);
    burst(x + .5, y + 1, z + .5, [.4, .8, .3], 30, 2, 4, 1.2);
  }
  function updateLights(dt) {
    lightT -= dt; if (lightT > 0) return; lightT = .2;
    var L = world.nearLights(pos.x, pos.y, pos.z, NL), flick = .9 + Math.random() * .1;
    for (var i = 0; i < NL; i++) {
      if (i < L.length) { var l = L[i], e = EC_BLOCKS[l[3]].emit; lightPos[i].set(l[0], l[1], l[2]); lightCol[i].set(e[0], e[1], e[2]).multiplyScalar(l[3] === B.DIYA ? flick : 1); }
      else { lightPos[i].set(0, -999, 0); lightCol[i].set(0, 0, 0); }
    }
  }

  /* ---------------- HUD ---------------- */
  function slotHTML(s, k, extra) {
    return '<div class="slot' + (extra || '') + '" data-i="' + k + '">' + (s ? '<img src="' + EC_icon(s.id) + '" alt="">' + (s.n > 1 && G.mode === 'survival' ? '<span class="n">' + s.n + '</span>' : '') : '') + '</div>';
  }
  function drawHotbar() {
    var h = ''; for (var i = 0; i < 9; i++) h += slotHTML(inv[i], i, i === sel ? ' sel' : '').replace('</div>', (isTouch ? '' : '<span class="k">' + (i + 1) + '</span>') + '</div>');
    var hb = $('hotbar'); if (hb._h !== h) { hb.innerHTML = h; hb._h = h; }
    setHeld(held());
  }
  $('hotbar').addEventListener('click', function (e) { var s = e.target.closest('.slot'); if (s) selectSlot(+s.dataset.i); });
  $('hotbar').addEventListener('touchstart', function (e) { var s = e.target.closest('.slot'); if (s) { e.preventDefault(); selectSlot(+s.dataset.i); } }, { passive: false });
  var selNameT = 0;
  function selectSlot(i) {
    sel = i; drawHotbar(); EC_Audio.click();
    var id = held(), n = $('sel-name'); n.textContent = id ? EC_bname(id) : ''; n.classList.add('show'); clearTimeout(selNameT); selNameT = setTimeout(function () { n.classList.remove('show'); }, 1600);
  }
  function toast(title, sub, big) {
    var box = $('toasts'); while (box.children.length > 2) box.removeChild(box.firstChild);
    var d = document.createElement('div'); d.className = 'toast' + (big ? ' big' : ''); d.innerHTML = title + (sub ? '<small>' + sub + '</small>' : '');
    box.appendChild(d); setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 400); }, big ? 5200 : 3600);
  }
  G.toast = toast;
  function pickupNote(id, n) {
    var box = $('pickups'), ex = box.querySelector('[data-id="' + id + '"]');
    if (ex) { ex._n += n; ex.querySelector('span').textContent = '+' + ex._n + ' ' + EC_bname(id); clearTimeout(ex._t); }
    else { ex = document.createElement('div'); ex.className = 'pick'; ex.dataset.id = id; ex._n = n; ex.innerHTML = '<img src="' + EC_icon(id) + '" alt=""><span>+' + n + ' ' + EC_bname(id) + '</span>'; box.appendChild(ex); while (box.children.length > 5) box.removeChild(box.firstChild); }
    ex._t = setTimeout(function () { ex.remove(); }, 2200);
  }
  function refreshMission() {
    var el = $('mission-mini'), m = G.sci && G.sci.current();
    if (!m || G.state === 'title') { el.hidden = true; return; }
    var p = Math.min(m.goal, G.sci.st.prog[m.id] || 0);
    el.innerHTML = '<b>' + T('mission') + '</b>' + T('m_' + m.id) + (m.goal > 1 ? ' · ' + p + '/' + m.goal : '');
    el.hidden = false;
  }
  G.refreshMission = refreshMission;
  G.missionDone = function (id) {
    EC_Audio.mission(); toast('🏅 <b>' + T('missionDone') + '</b> ' + T('m_' + id), T('md_' + id), true);
    burst(pos.x, pos.y + 1.6, pos.z, [1, .85, .3], 40, 1.5, 6, 1.4);
  };
  G.moleculeMade = function (m, first) {
    EC_Audio.mission(); toast('⚗ <b>' + T('molMade') + '</b> ' + T('mol_' + m.id), T('mold_' + m.id), first);
    if (target) burst(target.x + .5, target.y + 1, target.z + .5, [1, .9, .4], 30, 1.4, 5, 1.2);
  };
  var hudT = 0;
  function updateHUD(dt) {
    hudT -= dt; if (hudT > 0) return; hudT = .12;
    if (G.mode === 'survival') {
      $('hp-fill').style.width = (G.hp / 20 * 100) + '%'; $('en-fill').style.width = (G.en / 20 * 100) + '%';
      $('air-bar').hidden = air >= 10; $('air-fill').style.width = (air / 10 * 100) + '%';
    }
    var cx = Math.floor(pos.x), cz = Math.floor(pos.z); if (G._colKey !== cx + ',' + cz && G.gen) { G._colKey = cx + ',' + cz; G._surfH = G.gen.column(cx, cz).h; }
    var lay = EC_Science.layer(Math.floor(pos.y), G._surfH || 60), le = $('layer');
    if (lay && !G.meta.flat) { var tx = '<b>' + T('lay_' + lay) + '</b><br>' + T('depthBelow', Math.max(0, SEA - Math.floor(pos.y))); if (le._t !== tx) { le.innerHTML = tx; le._t = tx; } le.hidden = false; }
    else le.hidden = true;
  }

  /* ---------------- screens ---------------- */
  var prevScreen = 'title';
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('show'); });
    if (name) { var el = $('s-' + name); if (el) el.classList.add('show'); }
    var playing = name === null || name === 'inv' || name === 'pause' || name === 'dead';
    $('hud').hidden = !(G.state === 'play' || G.state === 'inv' || G.state === 'pause' || G.state === 'dead');
    $('touch').hidden = !(isTouch && G.state === 'play');
    $('fps').hidden = !S.fps || $('hud').hidden;
  }
  function go(name) {
    if (name === 'settings' || name === 'howto') prevScreen = G.state === 'pause' ? 'pause' : 'title';
    if (name === 'worlds') listWorlds();
    if (name === 'create') { $('c-name').value = T('defaultName'); $('c-seed').value = ''; }
    if (name === 'settings') syncSettings();
    if (name === 'howto') $('howto-body').innerHTML = T('howtoHTML');
    showScreen(name);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) { EC_Audio.init(); EC_Audio.click(); go(b.dataset.go); } });
  $('howto-done').onclick = function () { go(prevScreen); };
  $('set-done').onclick = function () { saveSettings(); go(prevScreen); };
  function listWorlds() {
    DB.worlds().then(function (ws) {
      var box = $('world-list');
      if (!ws.length) { box.innerHTML = '<p class="muted">' + T('noWorlds') + '</p>'; return; }
      box.innerHTML = ws.map(function (w) {
        return '<div class="wcard"><img src="' + EC_icon(w.mode === 'lab' ? B.AT_O : w.mode === 'creative' ? B.BRICK : B.GRASS) + '" width="40" height="40" alt=""><div class="wi"><b></b><small>' + T(w.mode) + ' · ' + T('dayLabel', w.day || 1) + ' · ' + new Date(w.played || w.created).toLocaleDateString() + '</small></div><button class="btn gold" data-play="' + w.id + '">' + T('play') + '</button><button class="btn danger" data-del="' + w.id + '" aria-label="' + T('del') + '">✕</button></div>';
      }).join('');
      box.querySelectorAll('.wcard b').forEach(function (b, i) { b.textContent = ws[i].name; });
      box.onclick = function (e) {
        var p = e.target.closest('[data-play]'), d = e.target.closest('[data-del]');
        if (p) { var w = ws.filter(function (x) { return x.id === p.dataset.play; })[0]; if (w) { EC_Audio.click(); startWorld(w); } }
        if (d && confirm(T('confirmDel'))) DB.delWorld(d.dataset.del).then(listWorlds);
      };
    });
  }
  var createMode = 'survival';
  $('c-modes').onclick = function (e) { var b = e.target.closest('.mode'); if (!b) return; createMode = b.dataset.mode; this.querySelectorAll('.mode').forEach(function (m) { m.classList.toggle('on', m === b); }); EC_Audio.click(); };
  $('c-go').onclick = function () { EC_Audio.init(); newWorld($('c-name').value.trim().slice(0, 28), createMode, $('c-seed').value.trim()); };
  $('p-resume').onclick = function () { resume(); };
  $('p-book').onclick = function () { openInv('book'); };
  $('p-quit').onclick = function () { saveAll().then(function () { toTitle(); }); };
  $('d-respawn').onclick = respawn;
  function pauseGame() {
    if (G.state !== 'play') return;
    G.state = 'pause'; mouseL = mouseR = false; touchMining = false; keys = {};
    if (locked) { wantUnlock = true; document.exitPointerLock(); }
    $('p-info').textContent = G.meta.name + ' · ' + T(G.mode) + ' · ' + T('seedLabel') + ' ' + G.meta.seed;
    showScreen('pause'); saveAll();
  }
  function resume() {
    G.state = 'play'; showScreen(null); updTouchBtns(); drawHotbar(); refreshMission();
    if (!isTouch) lockPointer();
  }
  function toTitle() {
    mobs.forEach(function (m) { scene.remove(m.mesh); }); mobs = [];
    G.meta = null; G.sci = null; startTitle();
  }

  /* ---------------- settings ---------------- */
  function syncSettings() {
    [['o-rd', 'rd'], ['o-fov', 'fov'], ['o-sens', 'sens'], ['o-vol', 'vol']].forEach(function (p) { $(p[0]).value = S[p[1]]; $(p[0] + '-v').textContent = S[p[1]]; });
    $('o-music').textContent = S.music ? T('on') : T('off'); $('o-quality').textContent = T(S.quality); $('o-fps').textContent = S.fps ? T('on') : T('off');
    $('o-lang').textContent = S.lang === 'hi' ? 'हिन्दी' : 'English';
  }
  [['o-rd', 'rd'], ['o-fov', 'fov'], ['o-sens', 'sens'], ['o-vol', 'vol']].forEach(function (p) {
    $(p[0]).oninput = function () { S[p[1]] = +this.value; $(p[0] + '-v').textContent = this.value; applySettings(); };
  });
  $('o-music').onclick = function () { S.music = !S.music; applySettings(); syncSettings(); };
  $('o-quality').onclick = function () { S.quality = S.quality === 'high' ? 'low' : 'high'; applySettings(); syncSettings(); };
  $('o-fps').onclick = function () { S.fps = !S.fps; syncSettings(); };
  $('o-lang').onclick = $('lang-btn').onclick = function () { S.lang = S.lang === 'hi' ? 'en' : 'hi'; EC_setLang(S.lang); saveSettings(); applyLang(); syncSettings(); };
  function applySettings() {
    camera.fov = S.fov; camera.updateProjectionMatrix(); EC_Audio.setVolume(S.vol / 10); EC_Audio.setMusic(S.music);
    renderer.setPixelRatio(pixelRatio()); renderer.setSize(innerWidth, innerHeight); saveSettings();
  }
  function applyLang() {
    document.documentElement.lang = S.lang; document.body.classList.toggle('hi', S.lang === 'hi');
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = T(el.dataset.t); });
    document.querySelectorAll('[data-tp]').forEach(function (el) { el.placeholder = T(el.dataset.tp); });
    $('lang-btn').textContent = S.lang === 'hi' ? 'English' : 'हिन्दी';
    if (G.state === 'play') { drawHotbar(); refreshMission(); updTouchBtns(); }
  }

  /* ---------------- inventory / workshop / atom lab / science book ---------------- */
  var invTab = 'bag', infoEl = null;
  var CATS = ['Nature', 'Rocks & Minerals', 'Building', 'Science', 'Colours'];
  function openInv(tab) {
    if (G.state !== 'play' && G.state !== 'pause') return;
    G.state = 'inv'; mouseL = mouseR = false; touchMining = false; keys = {};
    if (locked) { wantUnlock = true; document.exitPointerLock(); }
    invTab = tab || (G.mode === 'survival' ? 'bag' : 'blocks');
    showScreen('inv'); drawInv();
  }
  function closeInv() {
    if (cursor) { addItem(cursor.id, cursor.n); cursor = null; }
    $('cursor-item').style.display = 'none';
    resume();
  }
  $('inv-close').onclick = closeInv;
  function near(id) { var px = Math.floor(pos.x), py = Math.floor(pos.y), pz = Math.floor(pos.z); for (var x = -4; x <= 4; x++) for (var y = -2; y <= 3; y++) for (var z = -4; z <= 4; z++) if (world.get(px + x, py + y, pz + z) === id) return true; return false; }
  function drawInv() {
    var tabs = G.mode === 'survival' ? ['bag', 'craft', 'atoms', 'book'] : ['blocks', 'craft', 'atoms', 'book'];
    $('inv-tabs').innerHTML = tabs.map(function (t) { return '<button class="tab' + (t === invTab ? ' on' : '') + '" data-tab="' + t + '">' + T('tab_' + t) + '</button>'; }).join('');
    var body = $('inv-body'), h = '';
    if (invTab === 'bag') {
      h += '<div class="cat">' + T('tab_bag') + '</div><div class="grid9" id="bag">'; for (var i = 9; i < 36; i++) h += slotHTML(inv[i], i); h += '</div>';
      h += '<div class="info-line" id="info">' + T('bagHint') + '</div>';
    } else if (invTab === 'blocks') {
      CATS.forEach(function (c) {
        var ids = EC_BLOCKS.filter(function (d) { return d && d.cat === c && !d.hidden; }).map(function (d) { return d.id; });
        h += '<div class="cat">' + T('cat_' + c) + '</div><div class="pal">' + ids.map(function (id) { return '<div class="slot" data-pal="' + id + '"><img src="' + EC_icon(id) + '" alt=""></div>'; }).join('') + '</div>';
      });
      var items = EC_ITEMS.filter(Boolean).map(function (d) { return d.id; });
      h += '<div class="cat">' + T('cat_Items') + '</div><div class="pal">' + items.map(function (id) { return '<div class="slot" data-pal="' + id + '"><img src="' + EC_icon(id) + '" alt=""></div>'; }).join('') + '</div>';
      h += '<div class="info-line" id="info">' + T('palHint') + '</div>';
    } else if (invTab === 'craft') {
      var bench = near(B.WORKBENCH), kiln = near(B.KILN), free = G.mode !== 'survival';
      h += '<p class="muted" style="margin:0 0 8px">' + T('craftHint') + ' ' + (bench ? '✅ ' : '⬜ ') + T('bench') + ' · ' + (kiln ? '✅ ' : '⬜ ') + T('kiln') + '</p><div class="recipes">';
      EC_RECIPES.forEach(function (r, ri) {
        var stationOk = !r.at || (r.at === 'bench' ? bench : kiln) || free, have = r.in.every(function (x) { return free || countItem(x[0]) >= x[1]; }), ok = stationOk && have;
        h += '<div class="rec' + (ok ? ' ok' : '') + '"><img src="' + EC_icon(r.out) + '" alt=""><div class="ri"><b>' + EC_bname(r.out) + (r.n > 1 ? ' ×' + r.n : '') + '</b><div class="ing">' +
          r.in.map(function (x) { return '<span class="' + (free || countItem(x[0]) >= x[1] ? '' : 'miss') + '"><img src="' + EC_icon(x[0]) + '" alt="">' + x[1] + ' ' + EC_bname(x[0]) + '</span>'; }).join('') +
          (r.at ? '<span class="' + (stationOk ? '' : 'miss') + '">' + (r.at === 'bench' ? '🪚 ' + T('bench') : '🔥 ' + T('kiln')) + '</span>' : '') + '</div>' +
          (r.key ? '<small>' + T(r.key) + '</small>' : '') + '</div><button class="btn gold" data-craft="' + ri + '"' + (ok ? '' : ' disabled') + '>' + T('craft') + '</button></div>';
      });
      h += '</div>';
    } else if (invTab === 'atoms') {
      var atoms = [B.AT_H, B.AT_O, B.AT_C, B.AT_N, B.AT_NA, B.AT_CL];
      h += '<p class="muted" style="margin:0 0 8px">' + T('atomHint') + '</p><div class="pal">' + atoms.map(function (id) { return '<div class="slot" data-pal="' + id + '"><img src="' + EC_icon(id) + '" alt=""></div>'; }).join('') + '</div>';
      h += '<div class="cat">' + T('moleculesToBuild') + '</div><div>' + EC_Science.MOLS.map(function (m) { var got = G.sci.st.mols[m.id]; return '<span class="mol' + (got ? ' got' : '') + '">' + (got ? '✔ ' : '') + T('mol_' + m.id) + '</span>'; }).join('') + '</div>';
      h += '<div class="info-line" id="info">' + T('atomHint2') + '</div>';
    } else if (invTab === 'book') {
      h += '<div class="cat">' + T('missions') + ' · ' + Object.keys(G.sci.st.done).length + '/' + EC_Science.MISSIONS.length + '</div>';
      EC_Science.MISSIONS.forEach(function (m) {
        var done = G.sci.st.done[m.id], p = Math.min(m.goal, G.sci.st.prog[m.id] || 0);
        h += '<div class="mission' + (done ? ' done' : '') + '"><span class="st">' + (done ? '🏅' : '◯') + '</span><div style="flex:1"><b>' + T('m_' + m.id) + '</b><small>' + T('md_' + m.id) + '</small>' + (!done && m.goal > 1 ? '<div class="pg"><i style="width:' + (p / m.goal * 100) + '%"></i></div>' : '') + '</div></div>';
      });
      h += '<div class="cat">' + T('discoveries') + '</div><div class="facts">';
      EC_BLOCKS.forEach(function (d) {
        if (!d || d.hidden || !d.fact) return; var seen = G.sci.st.seen[d.id];
        h += '<div class="fact' + (seen ? '' : ' locked') + '"><img src="' + EC_icon(d.id) + '" alt=""><div><b>' + (seen ? EC_bname(d.id) + (d.sym ? ' · ' + d.sym : '') : '???') + '</b>' + (seen ? EC_bfact(d.id) : T('lockedFact')) + '</div></div>';
      });
      h += '</div><div class="cat">' + T('layersTitle') + '</div><p class="muted" style="line-height:1.5">' + T('layersText') + '</p>';
    }
    body.innerHTML = h;
    var hb = ''; for (var k = 0; k < 9; k++) hb += slotHTML(inv[k], k, k === sel ? ' sel' : '');
    $('inv-hotbar').innerHTML = hb;
  }
  $('inv-tabs').onclick = function (e) { var b = e.target.closest('[data-tab]'); if (b) { invTab = b.dataset.tab; EC_Audio.click(); drawInv(); } };
  function info(id) { var el = $('info'); if (!el || !id) return; var f = EC_bfact(id); el.innerHTML = '<b>' + EC_bname(id) + '</b>' + (f ? ' — ' + f : ''); }
  $('s-inv').addEventListener('click', function (e) {
    var pal = e.target.closest('[data-pal]'), slot = e.target.closest('.slot[data-i]'), cr = e.target.closest('[data-craft]');
    if (pal) {
      var id = +pal.dataset.pal; info(id); EC_Audio.click();
      if (G.mode === 'survival') { if (EC_BLOCKS[id] && EC_BLOCKS[id].cat === 'Atoms') { addItem(id, 16); pickupNote(id, 16); drawInv(); } return; }
      var spot = inv.findIndex(function (s, k) { return k < 9 && s && s.id === id; });
      if (spot < 0) { spot = inv.findIndex(function (s, k) { return k < 9 && !s; }); if (spot < 0) spot = sel; inv[spot] = { id: id, n: stackMax(id) }; }
      sel = spot; drawHotbar(); drawInv(); return;
    }
    if (cr) { craft(EC_RECIPES[+cr.dataset.craft]); return; }
    if (slot) {
      var i = +slot.dataset.i;
      if (G.mode !== 'survival') { if (i < 9) { sel = i; drawHotbar(); drawInv(); } return; }
      var s = inv[i]; if (s) info(s.id);
      if (!cursor) { if (s) { cursor = s; inv[i] = null; } }
      else if (!s) { inv[i] = cursor; cursor = null; }
      else if (s.id === cursor.id && s.n < stackMax(s.id)) { var k2 = Math.min(cursor.n, stackMax(s.id) - s.n); s.n += k2; cursor.n -= k2; if (!cursor.n) cursor = null; }
      else { inv[i] = cursor; cursor = s; }
      EC_Audio.click(); drawHotbar(); drawInv(); drawCursor(e);
    }
  });
  $('s-inv').addEventListener('contextmenu', function (e) {
    var slot = e.target.closest('.slot[data-i]'); if (!slot || G.mode !== 'survival') return; e.preventDefault();
    var i = +slot.dataset.i, s = inv[i];
    if (!cursor && s && s.n > 1) { var h = Math.ceil(s.n / 2); cursor = { id: s.id, n: h }; s.n -= h; }
    else if (cursor && (!s || (s.id === cursor.id && s.n < stackMax(s.id)))) { if (!s) inv[i] = { id: cursor.id, n: 1 }; else s.n++; cursor.n--; if (!cursor.n) cursor = null; }
    drawHotbar(); drawInv(); drawCursor(e);
  });
  function drawCursor(e) {
    var c = $('cursor-item'); if (!cursor) { c.style.display = 'none'; return; }
    c.style.display = 'block'; c.innerHTML = '<img src="' + EC_icon(cursor.id) + '" alt=""><span>' + (cursor.n > 1 ? cursor.n : '') + '</span>';
    if (e) { c.style.left = (e.clientX - 22) + 'px'; c.style.top = (e.clientY - 22) + 'px'; }
  }
  addEventListener('mousemove', function (e) { if (cursor && G.state === 'inv') { var c = $('cursor-item'); c.style.left = (e.clientX - 22) + 'px'; c.style.top = (e.clientY - 22) + 'px'; } });
  function craft(r) {
    var free = G.mode !== 'survival';
    if (!free) { if (!r.in.every(function (x) { return countItem(x[0]) >= x[1]; })) return; r.in.forEach(function (x) { takeItem(x[0], x[1]); }); }
    var left = addItem(r.out, free ? Math.max(r.n, stackMax(r.out) === 1 ? 1 : r.n) : r.n);
    if (left) toast(T('invFull'));
    EC_Audio.craft(); G.sci.onCraft(r.out); discover(r.out);
    toast(T('crafted') + ' ' + EC_bname(r.out) + (r.n > 1 ? ' ×' + r.n : ''), r.key ? T(r.key) : '');
    drawInv();
  }

  /* ---------------- title screen (live world flyover) ---------------- */
  var titleT = 0, tipTimer = null;
  function startTitle() {
    G.state = 'title'; G.mode = 'creative';
    G.meta = { flat: false, time: .08, day: 1, saplings: [], sci: null, seedNum: 20261218 };
    G.sci = new EC_Science(G); G.gen = new EC_Gen(G.meta.seedNum);
    var sp = findSpawn(G.gen, false); pos.set(sp[0], sp[1] + 22, sp[2]); G.titleCenter = sp;
    makeWorld(G.meta.seedNum, false, null);
    $('hud').hidden = true; showScreen('title'); applyLang();
  }
  function tipCycle() {
    var tips = T('tips'), i = (Math.random() * tips.length) | 0;
    $('load-tip').innerHTML = tips[i];
    clearInterval(tipTimer); tipTimer = setInterval(function () { i = (i + 1) % tips.length; $('load-tip').innerHTML = tips[i]; }, 4200);
  }

  /* ---------------- main loop ---------------- */
  var last = performance.now(), fpsN = 0, fpsT = 0, firstFrame = true;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    U.uTime.value = WU.uTime.value = now / 1000;
    if (!world) return;
    var budget = isTouch ? 4 : 7;
    if (G.state === 'title') {
      titleT += dt * .035;
      var c = G.titleCenter, r = 34;
      pos.set(c[0] + Math.cos(titleT) * r, c[1] + 24 + Math.sin(titleT * 1.7) * 3, c[2] + Math.sin(titleT) * r);
      camera.position.copy(pos); camera.lookAt(c[0], c[1] + 4, c[2]);
      G.rdNow = Math.min(S.rd, 5); world.update(pos.x, pos.z, G.rdNow, budget);
      G.meta.time = .12 + Math.sin(now / 40000) * .04;
      updateSky(dt); updateLights(dt);
    } else if (G.state === 'loading') {
      G.rdNow = S.rd; world.update(pos.x, pos.z, S.rd, budget * 2);
      var f = world.readyAround(pos.x, pos.z, Math.min(2, S.rd));
      $('load-fill').style.width = (f * 100).toFixed(0) + '%';
      camera.position.set(pos.x, pos.y + EYE, pos.z); camera.rotation.set(pitch, yaw, 0, 'YXZ');
      updateSky(0);
      if (f >= 1) {
        // make sure we are not inside the ground
        var guard = 0; while (world.boxHits(pos.x - HW, pos.y, pos.z - HW, pos.x + HW, pos.y + PH, pos.z + HW) && guard++ < 60) pos.y += 1;
        clearInterval(tipTimer);
        G.state = 'play'; showScreen(null); updTouchBtns(); drawHotbar(); refreshMission(); applyLang();
        document.body.classList.toggle('touch', isTouch);
        if (!G.meta.welcomed) { G.meta.welcomed = 1; toast('<b>' + T('welcome') + '</b>', T(isTouch ? 'welcomeTouch' : 'welcomeDesk'), true); }
        if (!isTouch) toast(T('clickToPlay'));
      }
    } else {
      var playing = G.state === 'play';
      if (playing) updatePlayer(dt);
      world.update(pos.x, pos.z, S.rd, budget);
      camera.position.set(pos.x, pos.y + EYE, pos.z);
      var hs = Math.hypot(vel.x, vel.z), bobAmt = onGround && !flying ? Math.min(1, hs / 4.3) : 0;
      camera.position.y += Math.sin(bob * 2) * .045 * bobAmt; camera.position.x += Math.cos(bob) * .02 * bobAmt * Math.cos(yaw); camera.position.z -= Math.cos(bob) * .02 * bobAmt * Math.sin(yaw);
      if (shake > 0) { shake -= dt; camera.position.x += (Math.random() - .5) * shake * .3; camera.position.y += (Math.random() - .5) * shake * .3; }
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
      var wantFov = S.fov + (hs > 5.5 && !flying ? 8 : flying && hs > 12 ? 10 : 0);
      if (Math.abs(camera.fov - wantFov) > .1) { camera.fov += (wantFov - camera.fov) * Math.min(1, dt * 8); camera.updateProjectionMatrix(); }
      if (playing) { updateTarget(); updateMining(dt); updateMobs(dt); updateSurvival(dt); updateGrowth(dt); G.sci.tick(dt); }
      else { selBox.visible = false; crack.visible = false; }
      updateSky(dt); updateLights(dt); updateHUD(dt);
      // held item
      swing = Math.max(0, swing - dt);
      var sw = swing > 0 ? Math.sin((1 - swing / .3) * Math.PI) : 0;
      vmHolder.position.set(Math.cos(bob) * .015 * bobAmt, Math.abs(Math.sin(bob)) * .02 * bobAmt - sw * .12, sw * -.05);
      vmHolder.rotation.set(-sw * .9, sw * .3, 0);
      var bl = U.uSky.value; if (vmMats.block) vmMats.block.color.setRGB(Math.min(1, bl.r + .12), Math.min(1, bl.g + .12), Math.min(1, bl.b + .12));
      EC_Audio.tick(dt, G.dayLight, pos.y < (G._surfH || SEA) - 6);
    }
    updParts(dt);
    renderer.clear(); renderer.render(scene, camera);
    if (G.state === 'play' || G.state === 'inv' || G.state === 'pause') { renderer.clearDepth(); renderer.render(vmScene, vmCam); }
    fpsN++; fpsT += dt; if (fpsT > .5) { if (S.fps) $('fps').textContent = Math.round(fpsN / fpsT) + ' fps · ' + world.chunks.size + ' chunks · ' + Math.floor(pos.x) + ' ' + Math.floor(pos.y) + ' ' + Math.floor(pos.z); fpsN = 0; fpsT = 0; }
    if (firstFrame) { firstFrame = false; }
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyLang(); applySettings();
    $('load-txt').textContent = T('loading'); tipCycle();
    var fill = $('load-fill'); fill.style.width = '60%';
    setTimeout(function () { fill.style.width = '100%'; startTitle(); requestAnimationFrame(frame); }, 350);
  }
  G.world = null; window.EC_GAME = G;
  G._dbg = { place: function () { useOrPlace(); }, brk: function () { if (target) doBreak(target); }, look: function (y, p) { yaw = y; pitch = p; }, tgt: function () { return target; }, add: addItem, inv: inv, sel: function (i) { selectSlot(i); }, openInv: openInv, pause: pauseGame, spawn: spawnMob, mobs: function () { return mobs; } };
  boot();
})();
