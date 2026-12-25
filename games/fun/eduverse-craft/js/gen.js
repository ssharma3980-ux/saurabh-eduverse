/* Eduverse Craft — world generator (runs inside a Web Worker). */
(function (root) {
  'use strict';
  var CS = 16, CH = 112, SEA = 40, B = root.EC_B;
  root.EC_CS = CS; root.EC_CH = CH; root.EC_SEA = SEA;
  function smooth(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function Gen(seed) {
    var s = typeof seed === 'number' ? seed : EC_hashSeed(seed);
    this.seed = s;
    this.nA = new EC_Noise(s); this.nB = new EC_Noise(s + 1); this.nC = new EC_Noise(s + 2);
    this.nD = new EC_Noise(s + 3); this.nE = new EC_Noise(s + 4); this.nF = new EC_Noise(s + 5);
  }
  Gen.prototype.column = function (x, z) {
    var A = this.nA, cont = A.fbm2(x / 520, z / 520, 3), hills = this.nB.fbm2(x / 140, z / 140, 4), det = this.nC.n2(x / 30, z / 30);
    var ridge = 1 - Math.abs(this.nD.fbm2(x / 230, z / 230, 4)), mask = smooth(.05, .5, this.nE.n2(x / 720 + 100, z / 720));
    var h = 43 + cont * 20 + hills * 8 + det * 1.4 + mask * Math.pow(ridge, 2.3) * 50;
    var t = this.nF.n2(x / 900, z / 900) * 1.1 - (h > 70 ? (h - 70) * .03 : 0);
    var m = this.nE.n2(x / 650 + 50, z / 650 - 50);
    h = Math.max(6, Math.min(CH - 12, Math.round(h)));
    var bio;
    if (h < SEA - 1) bio = 'ocean';
    else if (h <= SEA + 1) bio = t < -.55 ? 'snow' : 'beach';
    else if (t < -.55 || h > 84) bio = 'snow';
    else if (t > .3 && m < .05) bio = 'desert';
    else if (m > .18) bio = 'forest';
    else bio = 'plains';
    return { h: h, t: t, m: m, bio: bio };
  };
  function hash3(a, b, c) { var h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  Gen.prototype.generate = function (cx, cz) {
    var data = new Uint8Array(CS * CS * CH), x0 = cx * CS, z0 = cz * CS, self = this;
    function idx(x, y, z) { return (y * CS + z) * CS + x; }
    var cols = [];
    var n3a = this.nA, n3b = this.nB, n3c = this.nC, sd = this.seed;
    for (var z = 0; z < CS; z++) for (var x = 0; x < CS; x++) {
      var wx = x0 + x, wz = z0 + z, col = this.column(wx, wz), h = col.h, bio = col.bio;
      cols.push(col);
      var basaltTop = 14 + Math.round(this.nC.n2(wx / 25, wz / 25) * 3);
      var soilDepth = 3 + (hash3(wx, wz, sd) * 2 | 0);
      for (var y = 0; y <= h; y++) {
        var id;
        if (y === 0 || (y === 1 && hash3(wx, y, wz ^ sd) < .5)) id = B.CORE;
        else if (y < basaltTop) id = B.BASALT;
        else if (y < h - soilDepth) id = (bio === 'desert' && y > h - 9) ? B.SANDSTONE : B.GRANITE;
        else if (y < h) id = (bio === 'desert' || bio === 'beach') ? B.SAND : (bio === 'ocean' ? (col.m > .25 ? B.CLAY : B.SAND) : B.SOIL);
        else { // top
          if (bio === 'ocean') id = col.m > .25 ? B.CLAY : (col.t < -.2 ? B.PEBBLES : B.SAND);
          else if (bio === 'beach' || bio === 'desert') id = B.SAND;
          else if (bio === 'snow') id = h > 92 ? B.SNOW : B.SNOW_GRASS;
          else id = h > 76 ? B.GRANITE : B.GRASS;
        }
        // caves
        if (y > 1 && y < h + 1 && id !== B.CORE) {
          var nearSea = h < SEA + 4 && y > h - 6;
          if (!nearSea) {
            var a = n3a.n3(wx / 42, y / 26, wz / 42), b = n3b.n3(wx / 42 + 31, y / 26, wz / 42 - 17);
            var carve = (a * a + b * b) < .0055;
            if (!carve && y < 34) carve = n3c.n3(wx / 58, y / 22, wz / 58) > .6 - (34 - y) * .004;
            if (carve) id = y <= 6 ? B.MAGMA : B.AIR;
          }
        }
        data[idx(x, y, z)] = id;
      }
      for (y = h + 1; y <= SEA; y++) data[idx(x, y, z)] = (y === SEA && bio === 'snow') ? B.ICE : B.WATER;
      // ground plants
      var r = hash3(wx, wz, sd + 7);
      if (h > SEA && h + 1 < CH) {
        var top = data[idx(x, h, z)];
        if (top === B.GRASS) {
          if (r < (bio === 'forest' ? .16 : .1)) data[idx(x, h + 1, z)] = B.TALL_GRASS;
          else if (r < (bio === 'forest' ? .175 : .115)) data[idx(x, h + 1, z)] = B.MARIGOLD;
        }
      } else if (h < SEA && h >= SEA - 3 && col.t > 0 && r < .03) data[idx(x, SEA + 1, z)] = B.LOTUS;
    }
    // ores
    var rnd = EC_mulberry32((Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663) ^ sd) >>> 0);
    function vein(id, tries, ymin, ymax, smin, smax) {
      for (var t = 0; t < tries; t++) {
        var x = (rnd() * CS) | 0, z = (rnd() * CS) | 0, y = ymin + ((rnd() * (ymax - ymin)) | 0), n = smin + ((rnd() * (smax - smin + 1)) | 0);
        for (var k = 0; k < n; k++) {
          if (x >= 0 && x < CS && z >= 0 && z < CS && y > 1 && y < CH) { var i = idx(x, y, z), c = data[i]; if (c === B.GRANITE || c === B.BASALT) data[i] = id; }
          var dir = (rnd() * 6) | 0; if (dir === 0) x++; else if (dir === 1) x--; else if (dir === 2) z++; else if (dir === 3) z--; else if (dir === 4) y++; else y--;
        }
      }
    }
    vein(B.COAL_ORE, 16, 10, 90, 6, 11); vein(B.HAEMATITE, 9, 4, 62, 4, 8); vein(B.MALACHITE, 6, 8, 60, 3, 7);
    vein(B.BAUXITE, 5, 22, 66, 4, 8); vein(B.QUARTZ, 5, 4, 52, 3, 6); vein(B.HALITE, 3, 15, 46, 6, 11);
    vein(B.SULFUR, 4, 2, 20, 3, 6); vein(B.GOLD_ORE, 2, 2, 28, 3, 6); vein(B.MARBLE, 2, 10, 44, 8, 14); vein(B.PEBBLES, 3, 10, 70, 6, 12);
    // trees (cell-jittered so canopies don't overlap; neighbours' trees can reach into this chunk)
    var CELL = 6;
    function set(wx, y, wz, id, soft) {
      var lx = wx - x0, lz = wz - z0; if (lx < 0 || lz < 0 || lx >= CS || lz >= CS || y < 1 || y >= CH) return;
      var i = idx(lx, y, lz), c = data[i];
      if (soft) { if (c === B.AIR || c === B.TALL_GRASS || c === B.MARIGOLD) data[i] = id; }
      else if (c === B.AIR || c === B.TALL_GRASS || c === B.MARIGOLD || c === B.NEEM_LEAVES || c === B.MANGO_LEAVES || c === B.DEODAR_LEAVES || c === B.PALM_LEAVES) data[i] = id;
    }
    var gx0 = Math.floor((x0 - 4) / CELL), gx1 = Math.floor((x0 + CS + 4) / CELL), gz0 = Math.floor((z0 - 4) / CELL), gz1 = Math.floor((z0 + CS + 4) / CELL);
    for (var gx = gx0; gx <= gx1; gx++) for (var gz = gz0; gz <= gz1; gz++) {
      var tx = gx * CELL + 1 + ((hash3(gx, gz, sd + 11) * (CELL - 2)) | 0), tz = gz * CELL + 1 + ((hash3(gz, gx, sd + 13) * (CELL - 2)) | 0);
      var c2 = this.column(tx, tz), p = hash3(tx, tz, sd + 17), kind = null;
      if (c2.h <= SEA) continue;
      if (c2.bio === 'forest' && p < .78) kind = p < .3 ? 'mango' : 'neem';
      else if (c2.bio === 'plains' && p < .16) kind = p < .05 ? 'mango' : 'neem';
      else if (c2.bio === 'snow' && p < .45 && c2.h < 92) kind = 'deodar';
      else if (c2.bio === 'beach' && p < .3 && c2.t > -.1) kind = 'palm';
      else if (c2.bio === 'desert' && p < .35) kind = 'cactus';
      if (!kind) continue;
      if (c2.h > 76 && kind !== 'deodar') continue;
      var by = c2.h + 1, q = hash3(tx, tz, sd + 19), i2, j2, k2;
      if (kind === 'cactus') { var ch = 1 + ((q * 3) | 0); for (i2 = 0; i2 < ch; i2++) set(tx, by + i2, tz, B.CACTUS); continue; }
      if (kind === 'neem') {
        var th = 4 + ((q * 3) | 0), top = by + th;
        for (i2 = -2; i2 <= 2; i2++) for (j2 = -2; j2 <= 2; j2++) for (k2 = -2; k2 <= 1; k2++) {
          var dd = i2 * i2 + j2 * j2 + (k2 + .5) * (k2 + .5) * 1.6; if (dd < 6.2 && hash3(tx + i2, top + k2, tz + j2) > .08) set(tx + i2, top + k2, tz + j2, B.NEEM_LEAVES, true);
        }
        set(tx, top + 2, tz, B.NEEM_LEAVES, true);
        for (i2 = 0; i2 < th + 1; i2++) set(tx, by + i2, tz, B.NEEM_LOG);
      } else if (kind === 'mango') {
        var th2 = 3 + ((q * 2) | 0), t2 = by + th2;
        for (i2 = -3; i2 <= 3; i2++) for (j2 = -3; j2 <= 3; j2++) for (k2 = -1; k2 <= 2; k2++) {
          var d2 = i2 * i2 + j2 * j2 + k2 * k2 * 3; if (d2 < 11.5 && hash3(tx + i2, t2 + k2, tz + j2) > .06) set(tx + i2, t2 + k2, tz + j2, B.MANGO_LEAVES, true);
        }
        for (i2 = 0; i2 < th2 + 1; i2++) set(tx, by + i2, tz, B.NEEM_LOG);
        set(tx + 1, t2 - 1, tz, B.NEEM_LOG); set(tx - 1, t2, tz, B.NEEM_LOG);
      } else if (kind === 'deodar') {
        var th3 = 7 + ((q * 4) | 0);
        for (k2 = 2; k2 <= th3 + 1; k2++) {
          var rad = Math.max(0, Math.round((th3 + 1 - k2) / 2.6)); if ((k2 % 2) && rad > 0) rad -= 0;
          for (i2 = -rad; i2 <= rad; i2++) for (j2 = -rad; j2 <= rad; j2++) if (i2 * i2 + j2 * j2 <= rad * rad + 1) set(tx + i2, by + k2, tz + j2, B.DEODAR_LEAVES, true);
        }
        set(tx, by + th3 + 2, tz, B.DEODAR_LEAVES, true);
        for (i2 = 0; i2 < th3; i2++) set(tx, by + i2, tz, B.DEODAR_LOG);
      } else if (kind === 'palm') {
        var th4 = 5 + ((q * 3) | 0), lean = q > .5 ? 1 : -1, px = tx, ty = by;
        for (i2 = 0; i2 < th4; i2++) { if (i2 === 3) px += lean; set(px, ty + i2, tz, B.PALM_LOG); }
        var topy = by + th4;
        set(px, topy, tz, B.PALM_LEAVES, true);
        [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].forEach(function (dv) {
          for (var s = 1; s <= 3; s++) set(px + dv[0] * s, topy - (s === 3 ? 1 : 0), tz + dv[1] * s, B.PALM_LEAVES, true);
        });
      }
    }
    return data;
  };
  Gen.prototype.flat = function (cx, cz) {
    var data = new Uint8Array(CS * CS * CH);
    for (var y = 0; y <= SEA; y++) {
      var id = y === 0 ? B.CORE : y < 14 ? B.BASALT : y < SEA - 3 ? B.GRANITE : y < SEA ? B.SOIL : B.GRASS;
      for (var i = 0; i < CS * CS; i++) data[y * CS * CS + i] = id;
    }
    return data;
  };
  Gen.prototype.flatColumn = function () { return { h: SEA, t: .2, m: .2, bio: 'plains' }; };
  root.EC_Gen = Gen;
})(typeof self !== 'undefined' ? self : this);
