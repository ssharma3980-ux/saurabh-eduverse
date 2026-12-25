/* Eduverse Craft — chunks, meshing (face culling + ambient occlusion + sky light), raycast, collision. */
(function (root) {
  'use strict';
  var CS = EC_CS, CH = EC_CH, B = EC_B, PS = CS + 2;
  var OPQ = new Uint8Array(256), SOL = new Uint8Array(256), CUT = new Uint8Array(256), LIQ = new Uint8Array(256), SHP = new Uint8Array(256), EMI = new Uint8Array(256), SKYB = new Uint8Array(256);
  var TOP = new Float32Array(256 * 4), SIDE = new Float32Array(256 * 4), BOT = new Float32Array(256 * 4), FLAME = null;
  function initTables() {
    var tx = EC_TEX;
    EC_BLOCKS.forEach(function (d, id) {
      if (!d) return;
      OPQ[id] = d.opaque ? 1 : 0; SOL[id] = d.solid ? 1 : 0; CUT[id] = d.cut ? 1 : 0; LIQ[id] = d.liquid ? 1 : 0;
      SHP[id] = { cube: 0, cross: 1, diya: 2, wire: 3 }[d.shape] || 0; EMI[id] = d.emit ? 1 : 0;
      SKYB[id] = (d.opaque || d.liquid) ? 1 : 0;
      [TOP, SIDE, BOT].forEach(function (arr, k) { var u = tx.uv(tx.index[d.tiles[k]]); arr.set(u, id * 4); });
    });
    SKYB[B.WATER] = 0; // water handled by fog
    FLAME = tx.uv(tx.index.flame);
  }
  // faces: normal, 4 corners [pos, uv]
  var FACES = [
    { n: [-1, 0, 0], c: [[0, 1, 0, 0, 1], [0, 0, 0, 0, 0], [0, 1, 1, 1, 1], [0, 0, 1, 1, 0]], s: .78 },
    { n: [1, 0, 0], c: [[1, 1, 1, 0, 1], [1, 0, 1, 0, 0], [1, 1, 0, 1, 1], [1, 0, 0, 1, 0]], s: .78 },
    { n: [0, -1, 0], c: [[1, 0, 1, 1, 0], [0, 0, 1, 0, 0], [1, 0, 0, 1, 1], [0, 0, 0, 0, 1]], s: .55 },
    { n: [0, 1, 0], c: [[0, 1, 1, 1, 1], [1, 1, 1, 0, 1], [0, 1, 0, 1, 0], [1, 1, 0, 0, 0]], s: 1 },
    { n: [0, 0, -1], c: [[1, 0, 0, 0, 0], [0, 0, 0, 1, 0], [1, 1, 0, 0, 1], [0, 1, 0, 1, 1]], s: .68 },
    { n: [0, 0, 1], c: [[0, 0, 1, 0, 0], [1, 0, 1, 1, 0], [0, 1, 1, 0, 1], [1, 1, 1, 1, 1]], s: .88 }
  ];
  var AOC = [.38, .6, .8, 1];

  function Buf() { this.p = []; this.u = []; this.l = []; this.i = []; this.n = 0; }
  Buf.prototype.quad = function (pts, uvs, lit, flip) {
    var n = this.n;
    for (var k = 0; k < 4; k++) { this.p.push(pts[k * 3], pts[k * 3 + 1], pts[k * 3 + 2]); this.u.push(uvs[k * 2], uvs[k * 2 + 1]); this.l.push(lit[k * 3], lit[k * 3 + 1], lit[k * 3 + 2]); }
    if (flip) this.i.push(n, n + 1, n + 3, n, n + 3, n + 2); else this.i.push(n, n + 1, n + 2, n + 2, n + 1, n + 3);
    this.n += 4;
  };
  Buf.prototype.geo = function () {
    if (!this.n) return null;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('lit', new THREE.Float32BufferAttribute(this.l, 3));
    g.setIndex(this.n > 65000 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere();
    return g;
  };

  function World(opts) {
    if (!OPQ[B.GRANITE]) initTables();
    this.scene = opts.scene; this.seedNum = opts.seedNum; this.flat = !!opts.flat; this.mat = opts.mat; this.wmat = opts.wmat;
    this.loadSaved = opts.loadSaved || function () { return Promise.resolve(null); };
    this.onUnload = opts.onUnload || function () {};
    this.chunks = new Map(); this.pending = new Map(); this.gen = 1;
    this.group = new THREE.Group(); this.scene.add(this.group);
    var n = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));
    this.workers = []; var self = this;
    for (var i = 0; i < n; i++) {
      var w = new Worker(opts.workerUrl); w.busy = 0;
      w.onmessage = function (e) { this.busy--; self._arrive(e.data); };
      this.workers.push(w);
    }
    this.queue = []; this.lights = [];
  }
  World.key = function (cx, cz) { return cx + ',' + cz; };
  World.prototype.dispose = function () {
    this.workers.forEach(function (w) { w.terminate(); });
    this.chunks.forEach(function (c) { this._dropMesh(c); }, this);
    this.scene.remove(this.group); this.chunks.clear();
  };
  World.prototype._arrive = function (m) {
    if (m.gen !== this.gen) return;
    var self = this, key = m.key;
    var p = this.pending.get(key); if (!p) return;
    p.then(function (saved) {
      if (!self.pending.has(key)) return;
      self.pending.delete(key);
      var c = { cx: m.cx, cz: m.cz, key: key, data: saved || m.data, mesh: null, water: null, dirty: true, mod: !!saved, lights: [], cells: null };
      self.chunks.set(key, c);
      for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) { var nb = self.chunks.get(World.key(m.cx + dx, m.cz + dz)); if (nb) nb.dirty = true; }
      if (self.onChunk) self.onChunk(c);
    });
  };
  World.prototype._request = function (cx, cz) {
    var key = World.key(cx, cz);
    this.pending.set(key, this.loadSaved(key).catch(function () { return null; }));
    var w = this.workers.reduce(function (a, b) { return a.busy <= b.busy ? a : b; });
    w.busy++; w.postMessage({ seedNum: this.seedNum, cx: cx, cz: cz, key: key, gen: this.gen, flat: !!this.flat });
  };
  World.prototype.chunkAt = function (wx, wz) { return this.chunks.get(World.key(Math.floor(wx / CS), Math.floor(wz / CS))); };
  World.prototype.get = function (wx, y, wz) {
    if (y < 0) return B.CORE; if (y >= CH) return 0;
    var c = this.chunkAt(wx, wz); if (!c) return -1;
    var lx = wx - c.cx * CS, lz = wz - c.cz * CS;
    return c.data[(y * CS + lz) * CS + lx];
  };
  World.prototype.set = function (wx, y, wz, id) {
    if (y < 0 || y >= CH) return false;
    var c = this.chunkAt(wx, wz); if (!c) return false;
    var lx = wx - c.cx * CS, lz = wz - c.cz * CS;
    c.data[(y * CS + lz) * CS + lx] = id; c.mod = true; c.unsaved = true; c.dirty = true; c.urgent = true; c.topDirty = true;
    var ex = lx === 0 ? -1 : lx === CS - 1 ? 1 : 0, ez = lz === 0 ? -1 : lz === CS - 1 ? 1 : 0;
    var self = this;
    function mark(dx, dz) { var n = self.chunks.get(World.key(c.cx + dx, c.cz + dz)); if (n) { n.dirty = true; n.urgent = true; } }
    if (ex) mark(ex, 0); if (ez) mark(0, ez); if (ex && ez) mark(ex, ez);
    return true;
  };
  World.prototype.update = function (px, pz, rd, budgetMs) {
    var pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS), self = this, r, dx, dz;
    // request
    var want = [];
    for (dx = -rd - 1; dx <= rd + 1; dx++) for (dz = -rd - 1; dz <= rd + 1; dz++) {
      r = dx * dx + dz * dz; if (r > (rd + 1.5) * (rd + 1.5)) continue;
      var k = World.key(pcx + dx, pcz + dz); if (!this.chunks.has(k) && !this.pending.has(k)) want.push([r, pcx + dx, pcz + dz]);
    }
    want.sort(function (a, b) { return a[0] - b[0]; });
    var inflight = this.workers.reduce(function (s, w) { return s + w.busy; }, 0);
    for (var i = 0; i < want.length && inflight < this.workers.length * 3; i++, inflight++) this._request(want[i][1], want[i][2]);
    // unload far
    this.chunks.forEach(function (c, k) {
      var ddx = c.cx - pcx, ddz = c.cz - pcz;
      if (ddx * ddx + ddz * ddz > (rd + 3) * (rd + 3)) { if (c.mod) self.onUnload(c); self._dropMesh(c); self.chunks.delete(k); }
    });
    // mesh dirty (closest first, edits first)
    var t0 = performance.now(), list = [];
    this.chunks.forEach(function (c) {
      if (!c.dirty) return; var ddx = c.cx - pcx, ddz = c.cz - pcz, d2 = ddx * ddx + ddz * ddz;
      if (d2 > (rd + .5) * (rd + .5)) return;
      list.push([c.urgent ? -1 : d2, c]);
    });
    list.sort(function (a, b) { return a[0] - b[0]; });
    for (i = 0; i < list.length; i++) {
      var c = list[i][1];
      if (!this._neighbours(c)) continue;
      this.mesh(c); c.dirty = false; c.urgent = false;
      if (performance.now() - t0 > budgetMs && list[i][0] >= 0) break;
    }
    // visibility by distance
    this.chunks.forEach(function (c) {
      var ddx = c.cx - pcx, ddz = c.cz - pcz, vis = ddx * ddx + ddz * ddz <= (rd + .5) * (rd + .5);
      if (c.mesh) c.mesh.visible = vis; if (c.water) c.water.visible = vis;
    });
    return list.length;
  };
  World.prototype._neighbours = function (c) {
    for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) if (!this.chunks.has(World.key(c.cx + dx, c.cz + dz))) return false;
    return true;
  };
  World.prototype._dropMesh = function (c) {
    if (c.mesh) { this.group.remove(c.mesh); c.mesh.geometry.dispose(); c.mesh = null; }
    if (c.water) { this.group.remove(c.water); c.water.geometry.dispose(); c.water = null; }
  };
  World.prototype.readyAround = function (px, pz, r) {
    var pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS), tot = 0, ok = 0;
    for (var dx = -r; dx <= r; dx++) for (var dz = -r; dz <= r; dz++) { tot++; var c = this.chunks.get(World.key(pcx + dx, pcz + dz)); if (c && !c.dirty) ok++; }
    return ok / tot;
  };

  /* -------- mesher -------- */
  var PAD = new Uint8Array(PS * PS * CH), HM = new Int16Array(PS * PS);
  function pidx(x, y, z) { return (y * PS + (z + 1)) * PS + (x + 1); }
  World.prototype.mesh = function (c) {
    var x, y, z, k, dx, dz, top = 0;
    // highest non-air layer across the 3x3 chunks (skip empty sky above)
    for (dx = -1; dx <= 1; dx++) for (dz = -1; dz <= 1; dz++) {
      var mc = this.chunks.get(World.key(c.cx + dx, c.cz + dz));
      if (mc.top === undefined || mc.topDirty !== false) { var dd = mc.data, ty = CH - 1; outer: for (; ty > 0; ty--) { for (var q = ty * CS * CS, qe = q + CS * CS; q < qe; q++) if (dd[q]) break outer; } mc.top = ty; mc.topDirty = false; }
      if (mc.top > top) top = mc.top;
    }
    var YM = Math.min(CH, top + 2);
    // fill padded copy
    for (dx = -1; dx <= 1; dx++) for (dz = -1; dz <= 1; dz++) {
      var nc = this.chunks.get(World.key(c.cx + dx, c.cz + dz)), d = nc.data;
      var xs = dx === -1 ? CS - 1 : 0, xe = dx === 1 ? 1 : CS, zs = dz === -1 ? CS - 1 : 0, ze = dz === 1 ? 1 : CS;
      for (y = 0; y < YM; y++) for (z = zs; z < ze; z++) { var base = (y * CS + z) * CS, pb = pidx(dx * CS, y, z + dz * CS); for (x = xs; x < xe; x++) PAD[pb + x] = d[base + x]; }
    }
    if (YM < CH) PAD.fill(0, pidx(-1, YM, -1), pidx(-1, Math.min(CH, YM + 1), -1));
    for (z = -1; z <= CS; z++) for (x = -1; x <= CS; x++) {
      for (y = YM - 1; y > 0; y--) if (SKYB[PAD[pidx(x, y, z)]]) break;
      HM[(z + 1) * PS + (x + 1)] = y;
    }
    function sky(x, y, z) {
      if (x < -1 || z < -1 || x > CS || z > CS) return 1;
      var h = HM[(z + 1) * PS + (x + 1)]; if (y > h) return 1;
      var v = 1 - (h - y) * .16; return v < .05 ? .05 : v;
    }
    function opq(x, y, z) { if (y < 0) return 1; if (y >= CH) return 0; return OPQ[PAD[pidx(x, y, z)]]; }
    var ob = new Buf(), wb = new Buf(), lights = [], ox = c.cx * CS, oz = c.cz * CS;
    var pts = new Float32Array(12), uvs = new Float32Array(8), lit = new Float32Array(12);
    var SX = 1, SZ = PS, SY = PS * PS;
    for (y = 0; y < YM; y++) for (z = 0; z < CS; z++) for (x = 0; x < CS; x++) {
      var pi = pidx(x, y, z), id = PAD[pi]; if (!id) continue;
      if (OPQ[id] && y > 0 && y < YM - 1 && OPQ[PAD[pi + 1]] && OPQ[PAD[pi - 1]] && OPQ[PAD[pi + SZ]] && OPQ[PAD[pi - SZ]] && OPQ[PAD[pi + SY]] && OPQ[PAD[pi - SY]]) continue;
      var shp = SHP[id], em = EMI[id];
      if (em && id !== B.MAGMA) lights.push([ox + x + .5, y + .5, oz + z + .5, id]);
      if (shp === 1) { crossQuad(ob, x, y, z, id, sky(x, y, z)); continue; }
      if (shp === 2) { diya(ob, x, y, z, sky(x, y, z)); continue; }
      var liq = LIQ[id], water = id === B.WATER, cut = CUT[id];
      var h1 = 1;
      if (liq) { var up = PAD[pidx(x, y + 1, z)]; h1 = up === id ? 1 : .88; }
      if (shp === 3) h1 = .0625;
      for (var f = 0; f < 6; f++) {
        var F = FACES[f], nx = x + F.n[0], ny = y + F.n[1], nz = z + F.n[2];
        var nb = ny < 0 ? B.CORE : ny >= CH ? 0 : PAD[pidx(nx, ny, nz)];
        if (shp === 3) { if (f === 2) continue; if (f !== 3 && OPQ[nb]) continue; }
        else if (liq) { if (nb === id || OPQ[nb] || (f === 2 && nb !== 0 && !LIQ[nb] && SOL[nb])) continue; if (f === 3 && h1 === 1) continue; }
        else if (OPQ[nb] || (cut && nb === id)) continue;
        else if (!OPQ[id] && nb === id) continue;
        var tile = f === 3 ? TOP : f === 2 ? BOT : SIDE, ti = id * 4;
        var u0 = tile[ti], v0 = tile[ti + 1], u1 = tile[ti + 2], v1 = tile[ti + 3];
        var ao4 = [0, 0, 0, 0];
        var ax = F.n[0] ? 1 : 0, ay = F.n[1] ? 1 : 0, az = F.n[2] ? 1 : 0;
        for (k = 0; k < 4; k++) {
          var cr = F.c[k], cxp = cr[0], cyp = cr[1], czp = cr[2];
          var py = cyp ? (h1 < 1 ? h1 : 1) : 0;
          if (shp === 3 && f !== 3) py = cyp ? h1 : 0;
          pts[k * 3] = ox + x + cxp; pts[k * 3 + 1] = y + py; pts[k * 3 + 2] = oz + z + czp;
          var vv = cr[4];
          if ((f !== 3 && f !== 2) && h1 < 1) vv = cyp ? h1 : 0;
          uvs[k * 2] = u0 + (u1 - u0) * cr[3]; uvs[k * 2 + 1] = v0 + (v1 - v0) * vv;
          // AO + smooth sky from the 4 cells in front of the corner
          var sx = ax ? 0 : (cxp ? 1 : -1), sy = ay ? 0 : (cyp ? 1 : -1), sz = az ? 0 : (czp ? 1 : -1);
          var s1x, s1y, s1z, s2x, s2y, s2z;
          if (ax) { s1x = 0; s1y = sy; s1z = 0; s2x = 0; s2y = 0; s2z = sz; }
          else if (ay) { s1x = sx; s1y = 0; s1z = 0; s2x = 0; s2y = 0; s2z = sz; }
          else { s1x = sx; s1y = 0; s1z = 0; s2x = 0; s2y = sy; s2z = 0; }
          var a, bL, sk;
          if (liq || cut || em) { a = 3; sk = sky(nx, ny, nz); }
          else {
            var o1 = opq(nx + s1x, ny + s1y, nz + s1z), o2 = opq(nx + s2x, ny + s2y, nz + s2z), o3 = opq(nx + s1x + s2x, ny + s1y + s2y, nz + s1z + s2z);
            a = (o1 && o2) ? 0 : 3 - o1 - o2 - o3;
            var ss = sky(nx, ny, nz), cnt = 1;
            if (!o1) { ss += sky(nx + s1x, ny + s1y, nz + s1z); cnt++; }
            if (!o2) { ss += sky(nx + s2x, ny + s2y, nz + s2z); cnt++; }
            if (!o3 && !(o1 && o2)) { ss += sky(nx + s1x + s2x, ny + s1y + s2y, nz + s1z + s2z); cnt++; }
            sk = ss / cnt;
          }
          ao4[k] = a;
          lit[k * 3] = AOC[a] * F.s; lit[k * 3 + 1] = sk; lit[k * 3 + 2] = em ? 1 : 0;
        }
        var flip = ao4[0] + ao4[3] < ao4[1] + ao4[2];
        (water ? wb : ob).quad(pts, uvs, lit, flip);
      }
    }
    this._dropMesh(c);
    var g = ob.geo(); if (g) { c.mesh = new THREE.Mesh(g, this.mat); c.mesh.matrixAutoUpdate = false; this.group.add(c.mesh); }
    var gw = wb.geo(); if (gw) { c.water = new THREE.Mesh(gw, this.wmat); c.water.matrixAutoUpdate = false; c.water.renderOrder = 2; this.group.add(c.water); }
    c.lights = lights;
    function crossQuad(buf, x, y, z, id, sk) {
      var u = SIDE.subarray(id * 4, id * 4 + 4), X = ox + x, Z = oz + z, e = .15;
      var L = [1, sk, 0, 1, sk, 0, 1, sk, 0, 1, sk, 0];
      var A = [[X + e, Z + e, X + 1 - e, Z + 1 - e], [X + 1 - e, Z + e, X + e, Z + 1 - e]];
      A.forEach(function (q) {
        var P1 = [q[0], y, q[1], q[2], y, q[3], q[0], y + 1, q[1], q[2], y + 1, q[3]], U1 = [u[0], u[1], u[2], u[1], u[0], u[3], u[2], u[3]];
        buf.quad(P1, U1, L, false);
        var P2 = [q[2], y, q[3], q[0], y, q[1], q[2], y + 1, q[3], q[0], y + 1, q[1]], U2 = [u[2], u[1], u[0], u[1], u[2], u[3], u[0], u[3]];
        buf.quad(P2, U2, L, false);
      });
    }
    function diya(buf, x, y, z, sk) {
      var X = ox + x, Z = oz + z, u = SIDE.subarray(B.DIYA * 4, B.DIYA * 4 + 4);
      var x0 = X + .3, x1 = X + .7, z0 = Z + .3, z1 = Z + .7, y0 = y, y1 = y + .2;
      var L = [.95, sk, .4, .95, sk, .4, .95, sk, .4, .95, sk, .4];
      var U = [u[0], u[3], u[0], u[1], u[2], u[3], u[2], u[1]];
      buf.quad([x0, y1, z1, x1, y1, z1, x0, y1, z0, x1, y1, z0], [u[0], u[3], u[2], u[3], u[0], u[1], u[2], u[1]], L, false); // top
      buf.quad([x0, y1, z0, x0, y0, z0, x0, y1, z1, x0, y0, z1], U, L, false);
      buf.quad([x1, y1, z1, x1, y0, z1, x1, y1, z0, x1, y0, z0], U, L, false);
      buf.quad([x1, y0, z0, x0, y0, z0, x1, y1, z0, x0, y1, z0], [u[0], u[1], u[2], u[1], u[0], u[3], u[2], u[3]], L, false);
      buf.quad([x0, y0, z1, x1, y0, z1, x0, y1, z1, x1, y1, z1], [u[0], u[1], u[2], u[1], u[0], u[3], u[2], u[3]], L, false);
      var f = FLAME, E = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], cx = X + .5, cz = Z + .5, w = .16, fy0 = y + .15, fy1 = y + .62;
      [[cx - w, cz, cx + w, cz], [cx, cz - w, cx, cz + w]].forEach(function (q) {
        buf.quad([q[0], fy0, q[1], q[2], fy0, q[3], q[0], fy1, q[1], q[2], fy1, q[3]], [f[0], f[1], f[2], f[1], f[0], f[3], f[2], f[3]], E, false);
        buf.quad([q[2], fy0, q[3], q[0], fy0, q[1], q[2], fy1, q[3], q[0], fy1, q[1]], [f[2], f[1], f[0], f[1], f[2], f[3], f[0], f[3]], E, false);
      });
    }
  };
  World.prototype.nearLights = function (px, py, pz, max) {
    var out = [], pcx = Math.floor(px / CS), pcz = Math.floor(pz / CS);
    for (var dx = -2; dx <= 2; dx++) for (var dz = -2; dz <= 2; dz++) {
      var c = this.chunks.get(World.key(pcx + dx, pcz + dz)); if (!c) continue;
      for (var i = 0; i < c.lights.length; i++) { var L = c.lights[i], d = (L[0] - px) * (L[0] - px) + (L[1] - py) * (L[1] - py) + (L[2] - pz) * (L[2] - pz); if (d < 900) out.push([d, L]); }
    }
    out.sort(function (a, b) { return a[0] - b[0]; });
    return out.slice(0, max).map(function (o) { return o[1]; });
  };

  /* -------- raycast (DDA) -------- */
  World.prototype.raycast = function (o, d, maxD, hitLiquid) {
    var x = Math.floor(o.x), y = Math.floor(o.y), z = Math.floor(o.z);
    var sx = d.x > 0 ? 1 : -1, sy = d.y > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1;
    var tdx = Math.abs(1 / d.x), tdy = Math.abs(1 / d.y), tdz = Math.abs(1 / d.z);
    var tmx = (d.x > 0 ? x + 1 - o.x : o.x - x) * tdx, tmy = (d.y > 0 ? y + 1 - o.y : o.y - y) * tdy, tmz = (d.z > 0 ? z + 1 - o.z : o.z - z) * tdz;
    var face = [0, 0, 0], t = 0;
    for (var i = 0; i < 200 && t <= maxD; i++) {
      var id = this.get(x, y, z);
      if (id > 0 && (hitLiquid || !LIQ[id])) {
        var shp = SHP[id];
        return { x: x, y: y, z: z, id: id, n: face.slice(), t: t, shape: shp };
      }
      if (tmx < tmy && tmx < tmz) { x += sx; t = tmx; tmx += tdx; face = [-sx, 0, 0]; }
      else if (tmy < tmz) { y += sy; t = tmy; tmy += tdy; face = [0, -sy, 0]; }
      else { z += sz; t = tmz; tmz += tdz; face = [0, 0, -sz]; }
    }
    return null;
  };
  /* -------- physics -------- */
  World.prototype.solidAt = function (x, y, z) { var id = this.get(x, y, z); return id === -1 ? true : SOL[id] === 1; };
  World.prototype.boxHits = function (minx, miny, minz, maxx, maxy, maxz) {
    for (var x = Math.floor(minx); x <= Math.floor(maxx - 1e-6); x++)
      for (var y = Math.floor(miny); y <= Math.floor(maxy - 1e-6); y++)
        for (var z = Math.floor(minz); z <= Math.floor(maxz - 1e-6); z++) if (this.solidAt(x, y, z)) return true;
    return false;
  };
  /* move an AABB (pos = feet centre) by v*dt, axis by axis. returns flags */
  World.prototype.move = function (pos, vel, dt, hw, h, stepUp) {
    var res = { ground: false, hitX: false, hitZ: false, hitY: false };
    var self = this;
    function hits(p) { return self.boxHits(p.x - hw, p.y, p.z - hw, p.x + hw, p.y + h, p.z + hw); }
    var steps = Math.ceil(Math.max(Math.abs(vel.x), Math.abs(vel.y), Math.abs(vel.z)) * dt / 0.4) || 1, sdt = dt / steps;
    for (var s = 0; s < steps; s++) {
      pos.y += vel.y * sdt;
      if (hits(pos)) {
        if (vel.y < 0) { pos.y = Math.floor(pos.y) + 1; res.ground = true; } else { pos.y = Math.ceil(pos.y + h) - h - 0.001; }
        if (hits(pos)) pos.y -= vel.y * sdt; // safety
        vel.y = 0; res.hitY = true;
      }
      ['x', 'z'].forEach(function (ax) {
        var dv = vel[ax] * sdt; if (!dv) return;
        pos[ax] += dv;
        if (hits(pos)) {
          var stepped = false;
          if (stepUp && res.ground !== null) { pos.y += stepUp; if (!hits(pos)) stepped = true; else pos.y -= stepUp; }
          if (!stepped) { pos[ax] -= dv; vel[ax] = 0; if (ax === 'x') res.hitX = true; else res.hitZ = true; }
        }
      });
    }
    return res;
  };
  root.EC_World = World;
  root.EC_TABLE = { OPQ: OPQ, SOL: SOL, LIQ: LIQ, SHP: SHP, EMI: EMI, CUT: CUT };
})(this);
