/* Eduverse Craft — every texture is painted here in code (no image files).
   Art direction: "clay diorama" — soft, warm, hand-made tiles with gentle bevels. */
(function (root) {
  'use strict';
  var T = 64, CELL = 128, PAD = 32, COLS = 16, ROWS = 8; // tiles are painted at 64px using 32-unit coordinates (ctx scaled x2)
  function hex(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join(''); var n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function clamp(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : a) + ')'; }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }

  /* Tileable value noise on a 32x32 tile. */
  function vnoise(rnd, g) {
    var grid = [], i, j, out = new Float32Array(T * T);
    for (i = 0; i < g * g; i++) grid.push(rnd());
    for (var y = 0; y < T; y++) for (var x = 0; x < T; x++) {
      var fx = x / T * g, fy = y / T * g, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      var a = grid[(y0 % g) * g + x0 % g], b = grid[(y0 % g) * g + (x0 + 1) % g], c = grid[((y0 + 1) % g) * g + x0 % g], dd = grid[((y0 + 1) % g) * g + (x0 + 1) % g];
      out[y * T + x] = a + (b - a) * tx + (c - a) * ty + (a - b - c + dd) * tx * ty;
    }
    return out;
  }
  function Painter(seed) {
    this.c = mk(T); this.x = this.c.getContext('2d'); this.x.scale(T / 32, T / 32); this.rnd = EC_mulberry32(seed);
  }
  var P = Painter.prototype;
  /* fill with base colour + layered smooth noise + fine grain */
  P.base = function (col, amp, grain, col2) {
    var c1 = hex(col), c2 = col2 ? hex(col2) : null, r = this.rnd;
    var n1 = vnoise(r, 4), n2 = vnoise(r, 8), n3 = vnoise(r, 16);
    var img = this.x.createImageData(T, T), d = img.data;
    for (var i = 0; i < T * T; i++) {
      var n = (n1[i] * .5 + n2[i] * .3 + n3[i] * .2) - .5;
      var c = c2 ? mix(c1, c2, Math.max(0, Math.min(1, .5 + n * 1.8))) : c1;
      var g = (r() - .5) * (grain || 0) + n * (amp || 0);
      d[i * 4] = clamp(c[0] + g); d[i * 4 + 1] = clamp(c[1] + g); d[i * 4 + 2] = clamp(c[2] + g); d[i * 4 + 3] = 255;
    }
    this.x.putImageData(img, 0, 0); return this;
  };
  P.dots = function (cols, n, rmin, rmax, alpha) {
    var x = this.x, r = this.rnd;
    for (var i = 0; i < n; i++) {
      var c = hex(cols[(r() * cols.length) | 0]), rad = rmin + r() * (rmax - rmin), px = r() * 32, py = r() * 32;
      for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) { // wrap for tiling
        x.fillStyle = rgba(c, alpha == null ? 1 : alpha); x.beginPath(); x.arc(px + ox * 32, py + oy * 32, rad, 0, 6.283); x.fill();
      }
    }
    return this;
  };
  P.crystals = function (cols, n, size, glint) {
    var x = this.x, r = this.rnd;
    for (var i = 0; i < n; i++) {
      var cx = 4 + r() * 24, cy = 4 + r() * 24, s = size * (.6 + r() * .6), c = hex(cols[(r() * cols.length) | 0]), sides = 5 + ((r() * 3) | 0), rot = r() * 6;
      x.beginPath();
      for (var k = 0; k < sides; k++) { var a = rot + k / sides * 6.283, rr = s * (.7 + r() * .4); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
      x.closePath();
      var g = x.createLinearGradient(cx - s, cy - s, cx + s, cy + s);
      g.addColorStop(0, rgba(mix(c, [255, 255, 255], .45))); g.addColorStop(.5, rgba(c)); g.addColorStop(1, rgba(mix(c, [0, 0, 0], .35)));
      x.fillStyle = g; x.fill(); x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = .8; x.stroke();
      if (glint) { x.fillStyle = 'rgba(255,255,255,.8)'; x.fillRect(cx - s * .35, cy - s * .35, 1.5, 1.5); }
    }
    return this;
  };
  /* soft bevel: lit top-left, shaded bottom-right — the "clay tile" look */
  P.bevel = function (k) {
    k = k == null ? 1 : k; var x = this.x;
    var img = x.getImageData(0, 0, T, T), d = img.data;
    for (var y = 0; y < T; y++) for (var xx = 0; xx < T; xx++) {
      var e = Math.min(xx, y, T - 1 - xx, T - 1 - y); if (e > 4) continue;
      var f = (5 - e) / 5, v;
      if (xx <= y && xx + y < T - 1) v = 16 * f; // left
      else if (xx > y && xx + y < T - 1) v = 22 * f; // top
      else if (xx >= y) v = -18 * f; // right
      else v = -26 * f; // bottom
      v *= k; var i = (y * T + xx) * 4;
      d[i] = clamp(d[i] + v); d[i + 1] = clamp(d[i + 1] + v); d[i + 2] = clamp(d[i + 2] + v);
    }
    x.putImageData(img, 0, 0); return this;
  };
  P.alphaHoles = function (density) { // for leaves
    var x = this.x, img = x.getImageData(0, 0, T, T), d = img.data, n = vnoise(this.rnd, 8), r = this.rnd;
    for (var i = 0; i < T * T; i++) if (n[i] + (r() - .5) * .35 < density) d[i * 4 + 3] = 0;
    x.putImageData(img, 0, 0); return this;
  };
  P.text = function (s, col, size, y) {
    var x = this.x; x.font = '800 ' + size + 'px "Fredoka", "Trebuchet MS", system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillText(s, 16.6, (y || 16.5) + 1); x.fillStyle = col; x.fillText(s, 16, y || 16); return this;
  };

  var tiles = {}; // name -> painter fn
  function def(name, fn) { tiles[name] = fn; }
  var seed = 1;
  def('soil', function (p) { p.base('#8b5a3a', 26, 14, '#6e4429').dots(['#a5744e', '#5a3620', '#b48a62'], 10, .6, 1.4, .8).bevel(.45); });
  def('grass_top', function (p) {
    p.base('#62b545', 24, 12, '#4f9d37');
    var x = p.x, r = p.rnd; for (var i = 0; i < 40; i++) { var px = r() * 32, py = r() * 32; x.strokeStyle = rgba(mix(hex('#86d35e'), hex('#3f8a2c'), r()), .9); x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - .5) * 2, py - 2 - r() * 3); x.stroke(); }
    p.dots(['#f6e27a', '#ffffff'], 2, .6, .9, .9).bevel(.28);
  });
  def('grass_side', function (p) {
    tiles.soil(p); var x = p.x, r = p.rnd;
    var g = x.createLinearGradient(0, 0, 0, 12); g.addColorStop(0, '#62b545'); g.addColorStop(1, '#4f9d37'); x.fillStyle = g;
    x.beginPath(); x.moveTo(0, 0); x.lineTo(32, 0); for (var i = 32; i >= 0; i -= 2) x.lineTo(i, 6 + Math.sin(i * .7) * 1.5 + r() * 3.5); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, 0, 32, 2); p.bevel(.45);
  });
  def('snow_side', function (p) {
    tiles.soil(p); var x = p.x, r = p.rnd; x.fillStyle = '#eef4fa';
    x.beginPath(); x.moveTo(0, 0); x.lineTo(32, 0); for (var i = 32; i >= 0; i -= 2) x.lineTo(i, 7 + Math.sin(i * .5) * 1.5 + r() * 2.5); x.closePath(); x.fill(); p.bevel(.45);
  });
  def('granite', function (p) { p.base('#a29693', 22, 18, '#8c807e').dots(['#e8d6d0', '#4a4040', '#d9a99a', '#2e2a2a'], 26, .5, 1.3, .9).bevel(1); });
  def('rubble', function (p) {
    p.base('#7d7672', 10, 10); var x = p.x, r = p.rnd;
    var pts = [[3, 4], [14, 2], [25, 5], [6, 15], [18, 13], [28, 16], [3, 26], [13, 24], [24, 27]];
    pts.forEach(function (q) { var s = 4 + r() * 3, c = mix(hex('#9d958f'), hex('#6f6864'), r()); x.fillStyle = rgba(c); x.beginPath(); for (var k = 0; k < 7; k++) { var a = k / 7 * 6.283; x.lineTo(q[0] + Math.cos(a) * s * (.8 + r() * .4), q[1] + Math.sin(a) * s * (.8 + r() * .4)); } x.closePath(); x.fill(); x.strokeStyle = 'rgba(40,35,32,.45)'; x.stroke(); x.fillStyle = 'rgba(255,255,255,.15)'; x.fillRect(q[0] - 2, q[1] - 2, 2, 1); });
    p.bevel(1);
  });
  def('sand', function (p) { p.base('#ead293', 12, 16, '#dcc07a'); var x = p.x; x.strokeStyle = 'rgba(180,140,70,.25)'; for (var i = 0; i < 4; i++) { x.beginPath(); for (var k = 0; k <= 32; k += 2) x.lineTo(k, 5 + i * 8 + Math.sin(k * .4 + i) * 1.2); x.stroke(); } p.bevel(.35); });
  def('pebbles', function (p) { p.base('#7f7a76', 8, 10).dots(['#a39d97', '#8c8680', '#6b6560', '#b8afa6'], 22, 1.5, 3.2, 1).bevel(.5); });
  def('neem_bark', function (p) { p.base('#6e5038', 14, 14, '#5a3f2b'); var x = p.x, r = p.rnd; for (var i = 0; i < 9; i++) { var px = r() * 32; x.strokeStyle = 'rgba(40,25,15,.45)'; x.lineWidth = 1 + r(); x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + 3, 10, px - 3, 22, px + 1, 32); x.stroke(); } p.dots(['#8f7458'], 8, .5, 1, .7).bevel(.7); });
  function rings(p, a, b) { p.base(a, 10, 8); var x = p.x; for (var r2 = 14; r2 > 1; r2 -= 3) { x.strokeStyle = rgba(hex(b), .55); x.lineWidth = 1.2; x.beginPath(); x.arc(16, 16, r2, 0, 6.283); x.stroke(); } x.strokeStyle = 'rgba(60,40,25,.8)'; x.lineWidth = 2.5; x.strokeRect(1, 1, 30, 30); p.bevel(.8); }
  def('neem_top', function (p) { rings(p, '#c9a06e', '#8a6440'); });
  def('deodar_top', function (p) { rings(p, '#b78d64', '#6e4c34'); });
  def('palm_top', function (p) { rings(p, '#d8be8c', '#9a7c50'); });
  def('deodar_bark', function (p) { p.base('#57402f', 12, 14, '#45301f'); var x = p.x, r = p.rnd; for (var i = 0; i < 14; i++) { x.fillStyle = 'rgba(30,18,10,.45)'; x.fillRect(r() * 32, r() * 32, 1, 3 + r() * 6); } p.bevel(.7); });
  def('palm_bark', function (p) { p.base('#a78a5e', 10, 10); var x = p.x; for (var i = 0; i < 32; i += 6) { x.fillStyle = 'rgba(80,60,35,.5)'; x.beginPath(); x.moveTo(0, i); x.quadraticCurveTo(16, i + 4, 32, i); x.lineTo(32, i + 2); x.quadraticCurveTo(16, i + 6, 0, i + 2); x.fill(); } p.bevel(.6); });
  function leaves(p, a, b, hl, extra) { p.base(a, 30, 14, b); p.dots([hl], 18, 1, 2, .55); if (extra) extra(p); p.alphaHoles(.3); }
  def('neem_leaves', function (p) { leaves(p, '#4f9a3a', '#3a7d2a', '#7cc65a'); });
  def('mango_leaves', function (p) { leaves(p, '#3e8a33', '#2e6f26', '#6bb04e', function (q) { q.dots(['#ffb020', '#f59a12', '#ffd040'], 3, 1.6, 2.2, 1); }); });
  def('deodar_leaves', function (p) { leaves(p, '#2f6a4f', '#24553e', '#4f8f6a'); });
  def('palm_leaves', function (p) { p.base('#5ba83a', 20, 12, '#4a8f2e'); var x = p.x; for (var i = 0; i < 32; i += 4) { x.strokeStyle = 'rgba(40,90,25,.6)'; x.beginPath(); x.moveTo(16, 16); x.lineTo(i, 0); x.moveTo(16, 16); x.lineTo(i, 32); x.stroke(); } p.alphaHoles(.25); });
  def('water', function (p) { p.base('#3d8fd8', 26, 6, '#2f78c4'); var x = p.x, r = p.rnd; for (var i = 0; i < 7; i++) { x.strokeStyle = 'rgba(200,235,255,.45)'; x.lineWidth = 1; x.beginPath(); var y = r() * 32, x0 = r() * 32; x.moveTo(x0, y); x.quadraticCurveTo(x0 + 4, y - 2, x0 + 8, y); x.stroke(); } });
  def('basalt', function (p) { p.base('#4a4c56', 18, 14, '#3a3c45'); var x = p.x; x.strokeStyle = 'rgba(20,20,25,.5)'; x.lineWidth = 1; [[0, 10, 32, 12], [0, 22, 32, 21], [12, 0, 11, 10], [22, 12, 23, 22], [6, 22, 7, 32]].forEach(function (l) { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); }); p.bevel(.9); });
  def('core', function (p) { p.base('#2a1616', 20, 16, '#1a0c0c'); var x = p.x, r = p.rnd; for (var i = 0; i < 6; i++) { x.strokeStyle = 'rgba(255,90,30,.45)'; x.beginPath(); var a = r() * 32, b = r() * 32; x.moveTo(a, b); x.lineTo(a + (r() - .5) * 14, b + (r() - .5) * 14); x.stroke(); } p.bevel(.8); });
  def('snow', function (p) { p.base('#f1f6fb', 10, 8, '#e2ebf4').dots(['#ffffff'], 6, .5, 1, .9).bevel(.4); });
  def('ice', function (p) { p.base('#a9d9f2', 16, 6, '#8cc8ea'); var x = p.x, r = p.rnd; x.strokeStyle = 'rgba(255,255,255,.7)'; for (var i = 0; i < 4; i++) { x.beginPath(); var a = r() * 32, b = r() * 32; x.moveTo(a, b); x.lineTo(a + 6 - r() * 12, b + 6 - r() * 12); x.lineTo(a + 10 - r() * 20, b + 10 - r() * 20); x.stroke(); } p.bevel(1); });
  def('clay', function (p) { p.base('#9eaab7', 10, 8, '#8f9bab').bevel(.6); });
  def('sandstone', function (p) { p.base('#dcc189', 8, 10); var x = p.x; [['#cdb075', 7], ['#e6cf9c', 15], ['#c9a96c', 23], ['#e2c992', 29]].forEach(function (s) { x.fillStyle = s[0]; x.fillRect(0, s[1], 32, 2); }); p.bevel(.8); });
  def('sandstone_top', function (p) { p.base('#e2c992', 10, 10).bevel(.8); });
  function ore(name, cols, n, sz, glint) { def(name, function (p) { tiles.granite(p); p.crystals(cols, n, sz, glint); p.bevel(.6); }); }
  ore('coal_ore', ['#26262a', '#3a3a40', '#15151a'], 6, 3.2, true);
  ore('haematite', ['#9c3b2b', '#7a2e22', '#b8604a'], 6, 3, false);
  def('malachite', function (p) { tiles.granite(p); var x = p.x, r = p.rnd; for (var i = 0; i < 4; i++) { var cx = 5 + r() * 22, cy = 5 + r() * 22; for (var k = 4; k > 0; k--) { x.fillStyle = k % 2 ? '#1f8a5e' : '#4cc28e'; x.beginPath(); x.ellipse(cx, cy, k * 1.2, k * .9, r(), 0, 6.283); x.fill(); } } p.bevel(.6); });
  ore('bauxite', ['#c8775a', '#a85a40', '#e09a78'], 7, 2.8, false);
  ore('gold_ore', ['#f2c637', '#ffdf6a', '#c99a1a'], 6, 2.4, true);
  ore('quartz', ['#f4eef4', '#e8d8ec', '#ffffff'], 6, 3.2, true);
  def('halite', function (p) { p.base('#e8cfd2', 10, 10); var x = p.x, r = p.rnd; for (var i = 0; i < 9; i++) { var s = 3 + r() * 5, a = r() * 28, b = r() * 28; x.fillStyle = rgba(mix(hex('#f6e6e8'), hex('#d8a8b0'), r())); x.fillRect(a, b, s, s); x.strokeStyle = 'rgba(150,90,100,.35)'; x.strokeRect(a + .5, b + .5, s, s); } p.bevel(.8); });
  ore('sulfur', ['#e8d63a', '#f6e86a', '#c8b420'], 7, 2.8, false);
  def('planks', function (p) { p.base('#c48d55', 10, 10, '#b37c46'); var x = p.x, r = p.rnd; for (var i = 0; i < 4; i++) { x.fillStyle = 'rgba(90,55,25,.55)'; x.fillRect(0, i * 8 + 7, 32, 1); x.fillStyle = 'rgba(255,230,190,.25)'; x.fillRect(0, i * 8, 32, 1); var j = (r() * 28) | 0; x.fillStyle = 'rgba(90,55,25,.45)'; x.fillRect(j + (i % 2 ? 0 : 10), i * 8, 1, 7); for (var k = 0; k < 3; k++) { x.fillStyle = 'rgba(120,75,40,.3)'; x.fillRect(r() * 32, i * 8 + 2 + r() * 4, 6 + r() * 6, 1); } } p.bevel(.6); });
  def('glass', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); x.fillStyle = 'rgba(210,240,250,.0)'; x.fillRect(0, 0, 32, 32); x.strokeStyle = '#e8f6fb'; x.lineWidth = 2; x.strokeRect(1, 1, 30, 30); x.strokeStyle = 'rgba(160,200,215,1)'; x.lineWidth = 1; x.strokeRect(2.5, 2.5, 27, 27); x.strokeStyle = 'rgba(255,255,255,1)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(7, 12); x.lineTo(12, 7); x.moveTo(7, 18); x.lineTo(18, 7); x.moveTo(20, 26); x.lineTo(26, 20); x.stroke(); });
  def('brick', function (p) { p.base('#d8d0c4', 6, 6); var x = p.x, r = p.rnd; for (var row = 0; row < 4; row++) for (var col = -1; col < 3; col++) { var bx = col * 16 + (row % 2) * 8 + 1, by = row * 8 + 1, c = mix(hex('#b5523a'), hex('#8e3a28'), r()); x.fillStyle = rgba(c); x.fillRect(bx, by, 14, 6); x.fillStyle = 'rgba(255,200,170,.25)'; x.fillRect(bx, by, 14, 1); x.fillStyle = 'rgba(60,20,10,.25)'; x.fillRect(bx, by + 5, 14, 1); } p.bevel(.5); });
  function metal(name, a, b) { def(name, function (p) { p.base(a, 8, 6, b); var x = p.x; for (var i = 0; i < 32; i += 2) { x.fillStyle = 'rgba(255,255,255,' + (.05 + (i % 6 ? 0 : .06)) + ')'; x.fillRect(0, i, 32, 1); } var g = x.createLinearGradient(0, 0, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.15)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); x.strokeStyle = 'rgba(0,0,0,.25)'; x.strokeRect(3.5, 3.5, 25, 25); p.bevel(1.2); }); }
  metal('iron_block', '#c4c8ce', '#a9aeb6'); metal('copper_block', '#d8874a', '#b96a35'); metal('alu_block', '#e2e8ed', '#cdd5dc'); metal('gold_block', '#f2c63c', '#d9a420');
  metal('metal_side', '#8a96a6', '#6f7b8c');
  def('diya', function (p) { p.base('#c8683a', 10, 10, '#a85028').bevel(.6); });
  def('flame', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); var g = x.createRadialGradient(16, 22, 1, 16, 18, 12); g.addColorStop(0, '#fffbe0'); g.addColorStop(.35, '#ffd040'); g.addColorStop(.7, '#ff7a1a'); g.addColorStop(1, 'rgba(255,80,20,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(16, 4); x.quadraticCurveTo(25, 18, 16, 28); x.quadraticCurveTo(7, 18, 16, 4); x.fill(); });
  def('cell_side', function (p) { p.base('#2f3a48', 8, 6); var x = p.x; x.fillStyle = '#d98a4e'; x.fillRect(0, 0, 32, 6); x.fillStyle = '#3b4a5c'; x.fillRect(0, 26, 32, 6); x.fillStyle = '#ffd24a'; x.fillRect(4, 12, 24, 8); x.fillStyle = '#2f3a48'; x.font = '900 9px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('+  −', 16, 16.5); p.bevel(1); });
  def('cell_top', function (p) { p.base('#d98a4e', 8, 6).bevel(1); var x = p.x; x.fillStyle = '#f2b37a'; x.beginPath(); x.arc(16, 16, 6, 0, 6.283); x.fill(); x.fillStyle = '#7a3e1a'; x.font = '900 12px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('+', 16, 16.5); });
  def('cell_bottom', function (p) { p.base('#3b4a5c', 8, 6).bevel(1); });
  function bulb(p, on) { p.base(on ? '#fff0a8' : '#d8d4c4', 6, 4, on ? '#ffe070' : '#c4bfac'); var x = p.x; var g = x.createRadialGradient(16, 14, 2, 16, 14, 13); g.addColorStop(0, on ? 'rgba(255,255,240,1)' : 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); x.strokeStyle = on ? '#ff8a1a' : '#6b6658'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(10, 26); x.lineTo(12, 14); x.lineTo(14, 18); x.lineTo(16, 12); x.lineTo(18, 18); x.lineTo(20, 14); x.lineTo(22, 26); x.stroke(); x.fillStyle = '#8a8a90'; x.fillRect(8, 26, 16, 6); p.bevel(.6); }
  def('bulb', function (p) { bulb(p, false); }); def('bulb_on', function (p) { bulb(p, true); });
  def('solar_top', function (p) { p.base('#1e3f73', 8, 6, '#173361'); var x = p.x; x.strokeStyle = 'rgba(190,215,255,.55)'; x.lineWidth = 1; for (var i = 1; i < 4; i++) { x.beginPath(); x.moveTo(i * 8, 2); x.lineTo(i * 8, 30); x.moveTo(2, i * 8); x.lineTo(30, i * 8); x.stroke(); } var g = x.createLinearGradient(0, 0, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.25)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); x.strokeStyle = '#c0c8d4'; x.lineWidth = 2; x.strokeRect(1, 1, 30, 30); });
  def('wire', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); x.fillStyle = '#b96a35'; x.fillRect(0, 0, 32, 32); for (var i = 0; i < 32; i += 3) { x.fillStyle = i % 6 ? '#e39a5c' : '#f6c08a'; x.fillRect(0, i, 32, 1.5); } p.bevel(.6); });
  def('bench_top', function (p) { tiles.planks(p); var x = p.x; x.fillStyle = 'rgba(60,40,20,.55)'; x.fillRect(4, 4, 24, 24); x.fillStyle = '#d9b07a'; x.fillRect(6, 6, 20, 20); x.strokeStyle = '#6f4a28'; x.lineWidth = 2; x.beginPath(); x.moveTo(9, 23); x.lineTo(21, 11); x.stroke(); x.fillStyle = '#8a9099'; x.fillRect(18, 8, 6, 4); x.beginPath(); x.strokeStyle = '#8a9099'; x.lineWidth = 2; x.moveTo(10, 10); x.lineTo(16, 16); x.stroke(); p.bevel(.6); });
  def('bench_side', function (p) { tiles.planks(p); var x = p.x; x.fillStyle = '#5a3a1e'; x.fillRect(0, 0, 32, 5); x.fillStyle = '#8a9099'; x.fillRect(6, 12, 8, 3); x.fillRect(18, 18, 9, 3); x.fillStyle = '#6f4a28'; x.fillRect(5, 11, 2, 5); p.bevel(.6); });
  def('kiln_side', function (p) { tiles.brick(p); var x = p.x; x.fillStyle = '#2a1a14'; x.beginPath(); x.moveTo(8, 30); x.lineTo(8, 18); x.quadraticCurveTo(16, 8, 24, 18); x.lineTo(24, 30); x.fill(); var g = x.createLinearGradient(0, 30, 0, 20); g.addColorStop(0, '#ff8a1a'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(9, 20, 14, 10); });
  def('kiln_top', function (p) { tiles.brick(p); var x = p.x; x.fillStyle = '#2a1a14'; x.beginPath(); x.arc(16, 16, 6, 0, 6.283); x.fill(); });
  def('marble', function (p) { p.base('#f3f0ea', 6, 6, '#e6e1d8'); var x = p.x, r = p.rnd; for (var i = 0; i < 3; i++) { x.strokeStyle = 'rgba(140,135,130,.45)'; x.lineWidth = .7 + r() * .8; x.beginPath(); var y = r() * 32; x.moveTo(0, y); x.bezierCurveTo(10, y + (r() - .5) * 20, 22, y + (r() - .5) * 20, 32, y + (r() - .5) * 10); x.stroke(); } p.bevel(.9); });
  def('terracotta', function (p) { p.base('#c8683e', 10, 10, '#b45a32').bevel(.9); });
  def('cactus_side', function (p) { p.base('#3f8f44', 12, 8, '#337a38'); var x = p.x; for (var i = 4; i < 32; i += 8) { x.fillStyle = 'rgba(30,80,35,.6)'; x.fillRect(i, 0, 2, 32); x.fillStyle = 'rgba(120,200,120,.35)'; x.fillRect(i + 2, 0, 1, 32); } x.fillStyle = '#f4f0c8'; for (var k = 0; k < 10; k++) x.fillRect(((k * 7) % 28) + 2, (k * 11) % 30, 1, 2); p.bevel(.5); });
  def('cactus_top', function (p) { p.base('#4aa04f', 10, 8).bevel(.6); var x = p.x; x.fillStyle = '#f39ac0'; x.beginPath(); x.arc(16, 16, 3, 0, 6.283); x.fill(); });
  def('marigold', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); x.strokeStyle = '#3f8a2c'; x.lineWidth = 2; x.beginPath(); x.moveTo(16, 32); x.lineTo(16, 14); x.stroke(); x.fillStyle = '#4f9d37'; x.beginPath(); x.ellipse(12, 24, 4, 2, .6, 0, 6.283); x.ellipse(20, 26, 4, 2, -.6, 0, 6.283); x.fill(); for (var k = 0; k < 14; k++) { var a = k / 14 * 6.283; x.fillStyle = k % 2 ? '#f39c1e' : '#ffbe2e'; x.beginPath(); x.arc(16 + Math.cos(a) * 5, 11 + Math.sin(a) * 5, 3, 0, 6.283); x.fill(); } x.fillStyle = '#e0700a'; x.beginPath(); x.arc(16, 11, 3, 0, 6.283); x.fill(); });
  def('lotus', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); x.fillStyle = '#3f8a4c'; x.beginPath(); x.ellipse(16, 28, 13, 3, 0, 0, 6.283); x.fill(); [[-8, -.6], [-4, -.3], [0, 0], [4, .3], [8, .6]].forEach(function (q) { x.fillStyle = q[0] === 0 ? '#ffd0e2' : '#f08bb5'; x.beginPath(); x.ellipse(16 + q[0] * .6, 20, 3.4, 8, q[1], 0, 6.283); x.fill(); }); x.fillStyle = '#ffe070'; x.beginPath(); x.arc(16, 22, 2, 0, 6.283); x.fill(); });
  def('tall_grass', function (p) { var x = p.x, r = p.rnd; x.clearRect(0, 0, 32, 32); for (var i = 0; i < 14; i++) { var px = 3 + r() * 26; x.strokeStyle = rgba(mix(hex('#86d35e'), hex('#3f8a2c'), r())); x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, 32); x.quadraticCurveTo(px + (r() - .5) * 8, 20, px + (r() - .5) * 10, 8 + r() * 12); x.stroke(); } });
  def('sapling', function (p) { var x = p.x; x.clearRect(0, 0, 32, 32); x.strokeStyle = '#6e5038'; x.lineWidth = 2; x.beginPath(); x.moveTo(16, 32); x.lineTo(16, 12); x.stroke(); x.fillStyle = '#5aa83a'; [[11, 14], [21, 12], [16, 7], [12, 21], [20, 20]].forEach(function (q) { x.beginPath(); x.ellipse(q[0], q[1], 4.5, 3, .4, 0, 6.283); x.fill(); }); });
  def('magma', function (p) { p.base('#ff7a1a', 50, 10, '#e2380a'); var x = p.x, r = p.rnd; for (var i = 0; i < 8; i++) { x.fillStyle = 'rgba(70,20,10,.55)'; x.beginPath(); x.ellipse(r() * 32, r() * 32, 2 + r() * 4, 1.5 + r() * 3, r() * 3, 0, 6.283); x.fill(); } p.dots(['#fff2a0'], 6, .6, 1.2, .9); });
  function atom(name, bg, fg, sym) { def(name, function (p) { p.base(bg, 8, 4).bevel(1.2); var x = p.x; var g = x.createRadialGradient(12, 11, 2, 16, 16, 13); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(16, 16, 12, 0, 6.283); x.fill(); x.strokeStyle = rgba(hex(fg), .5); x.lineWidth = 1; x.beginPath(); x.ellipse(16, 16, 13, 5, .5, 0, 6.283); x.stroke(); p.text(sym, fg, sym.length > 1 ? 14 : 17); }); }
  atom('at_h', '#f2f2f2', '#3a3a3a', 'H'); atom('at_o', '#e0413a', '#ffffff', 'O'); atom('at_c', '#3a3d44', '#ffffff', 'C'); atom('at_n', '#3a64d8', '#ffffff', 'N'); atom('at_na', '#9a5ad8', '#ffffff', 'Na'); atom('at_cl', '#3ac25a', '#0e3a18', 'Cl');
  [['red', '#d8453f'], ['orange', '#ee8a2c'], ['yellow', '#f2cb3a'], ['green', '#4bb04f'], ['teal', '#2eaaa0'], ['blue', '#3b6fd8'], ['purple', '#8a4fc8'], ['white', '#eeeae2']].forEach(function (c) {
    def('tile_' + c[0], function (p) { p.base(c[1], 8, 6).bevel(1.1); var x = p.x; x.strokeStyle = 'rgba(0,0,0,.12)'; x.strokeRect(6.5, 6.5, 19, 19); x.strokeStyle = 'rgba(255,255,255,.18)'; x.strokeRect(7.5, 7.5, 17, 17); });
  });

  /* ---------- build atlas ---------- */
  var atlas = mk(CELL * COLS, CELL * ROWS), ax = atlas.getContext('2d'), index = {}, avg = {}, n = 0;
  var tileCanv = {};
  Object.keys(tiles).forEach(function (name) {
    var p = new Painter(EC_hashSeed(name) ^ 0x5eed); tiles[name](p);
    var col = n % COLS, row = (n / COLS) | 0, ox = col * CELL + PAD, oy = row * CELL + PAD;
    // gutters: stretch edge pixels outward
    ax.imageSmoothingEnabled = false;
    ax.drawImage(p.c, 0, 0, 1, T, ox - PAD, oy, PAD, T); ax.drawImage(p.c, T - 1, 0, 1, T, ox + T, oy, PAD, T);
    ax.drawImage(p.c, 0, 0, T, 1, ox, oy - PAD, T, PAD); ax.drawImage(p.c, 0, T - 1, T, 1, ox, oy + T, T, PAD);
    ax.drawImage(p.c, 0, 0, 1, 1, ox - PAD, oy - PAD, PAD, PAD); ax.drawImage(p.c, T - 1, 0, 1, 1, ox + T, oy - PAD, PAD, PAD);
    ax.drawImage(p.c, 0, T - 1, 1, 1, ox - PAD, oy + T, PAD, PAD); ax.drawImage(p.c, T - 1, T - 1, 1, 1, ox + T, oy + T, PAD, PAD);
    ax.drawImage(p.c, ox, oy);
    var d = p.x.getImageData(0, 0, T, T).data, r = 0, g = 0, b = 0, k = 0;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { r += d[i]; g += d[i + 1]; b += d[i + 2]; k++; }
    avg[name] = k ? [r / k / 255, g / k / 255, b / k / 255] : [1, 1, 1];
    index[name] = n; tileCanv[name] = p.c; n++;
  });
  /* UV rect for a tile index (u0,v0,u1,v1) in GL space (v up) */
  function uv(i) {
    var col = i % COLS, row = (i / COLS) | 0, W = CELL * COLS, H = CELL * ROWS;
    var u0 = (col * CELL + PAD) / W, u1 = (col * CELL + PAD + T) / W;
    var v1 = 1 - (row * CELL + PAD) / H, v0 = 1 - (row * CELL + PAD + T) / H;
    return [u0, v0, u1, v1];
  }
  /* crack overlay frames */
  function cracks() {
    var out = [];
    for (var s = 0; s < 5; s++) {
      var c = mk(32), x = c.getContext('2d'), r = EC_mulberry32(77);
      x.strokeStyle = 'rgba(20,10,5,.75)'; x.lineWidth = 1.2; x.lineCap = 'round';
      var lines = 3 + s * 3;
      for (var i = 0; i < lines; i++) { var a = r() * 6.283, len = 4 + r() * (6 + s * 3), px = 16 + (r() - .5) * 8, py = 16 + (r() - .5) * 8; x.beginPath(); x.moveTo(px, py); for (var k = 0; k < 3; k++) { a += (r() - .5) * 1.4; px += Math.cos(a) * len / 3; py += Math.sin(a) * len / 3; x.lineTo(px, py); } x.stroke(); }
      out.push(c);
    }
    return out;
  }
  root.EC_TEX = { atlas: atlas, index: index, uv: uv, avg: avg, tile: tileCanv, cracks: cracks, hex: hex };

  /* ---------- UI icons (64px) ---------- */
  var iconCache = {};
  function blockIcon(id) {
    var bd = EC_BLOCKS[id], c = mk(64), x = c.getContext('2d');
    x.imageSmoothingEnabled = true;
    if (bd.shape === 'cross' || bd.shape === 'wire' || bd.shape === 'diya') {
      if (bd.shape === 'diya') {
        x.drawImage(tileCanv.flame, 18, 2, 28, 34);
        x.fillStyle = '#c8683a'; x.beginPath(); x.moveTo(8, 34); x.quadraticCurveTo(32, 66, 56, 34); x.closePath(); x.fill();
        x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(12, 35, 40, 3);
      } else if (bd.shape === 'wire') {
        x.strokeStyle = '#b96a35'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(8, 48); x.bezierCurveTo(20, 10, 44, 54, 56, 16); x.stroke();
        x.strokeStyle = '#f6c08a'; x.lineWidth = 2; x.stroke();
      } else x.drawImage(tileCanv[bd.tiles[1]], 4, 4, 56, 56);
      return c;
    }
    var top = tileCanv[bd.tiles[0]], side = tileCanv[bd.tiles[1]];
    var k = 26 / T, h = 13 / T, v = 30 / T;
    x.save(); x.setTransform(k, h, -k, h, 32, 4); x.drawImage(top, 0, 0); x.restore();
    x.save(); x.setTransform(k, h, 0, v, 6, 17); x.drawImage(side, 0, 0); x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(0, 0, T, T); x.restore();
    x.save(); x.setTransform(k, -h, 0, v, 32, 30); x.drawImage(side, 0, 0); x.fillStyle = 'rgba(0,0,0,.32)'; x.fillRect(0, 0, T, T); x.restore();
    return c;
  }
  function itemIcon(name) {
    var c = mk(64), x = c.getContext('2d');
    function handle() { x.strokeStyle = '#8a5a32'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(14, 52); x.lineTo(46, 20); x.stroke(); x.strokeStyle = '#b98a5a'; x.lineWidth = 2; x.beginPath(); x.moveTo(15, 49); x.lineTo(44, 20); x.stroke(); }
    var mat = { wood: ['#c48d55', '#8a5a32'], stone: ['#a29693', '#6f6864'], iron: ['#e4e8ee', '#8f98a4'] };
    var m = /_(wood|stone|iron)$/.exec(name); var mc = m ? mat[m[1]] : null;
    function grad(a, b) { var g = x.createLinearGradient(10, 10, 54, 54); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
    if (name === 'stick') { x.strokeStyle = '#8a5a32'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(14, 52); x.lineTo(50, 12); x.stroke(); x.strokeStyle = '#c49a6a'; x.lineWidth = 2; x.stroke(); }
    else if (name.indexOf('pick_') === 0) { handle(); x.fillStyle = grad(mc[0], mc[1]); x.beginPath(); x.moveTo(12, 18); x.quadraticCurveTo(34, 2, 56, 30); x.lineTo(50, 32); x.quadraticCurveTo(36, 16, 18, 24); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 1.5; x.stroke(); }
    else if (name.indexOf('axe_') === 0) { handle(); x.fillStyle = grad(mc[0], mc[1]); x.beginPath(); x.moveTo(36, 12); x.quadraticCurveTo(58, 10, 56, 32); x.quadraticCurveTo(48, 26, 42, 30); x.lineTo(32, 20); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 1.5; x.stroke(); }
    else if (name.indexOf('blade_') === 0) { x.fillStyle = grad(mc[0], mc[1]); x.beginPath(); x.moveTo(52, 8); x.lineTo(56, 12); x.lineTo(24, 44); x.lineTo(20, 40); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,.3)'; x.stroke(); x.fillStyle = '#8a5a32'; x.fillRect(12, 40, 14, 6); x.save(); x.translate(18, 46); x.rotate(-.78); x.fillRect(-3, 0, 6, 14); x.restore(); x.fillStyle = '#f0c83c'; x.beginPath(); x.arc(22, 42, 4, 0, 6.283); x.fill(); }
    else if (name.indexOf('ingot_') === 0) { var col = { iron: ['#eef1f5', '#9aa3ae'], copper: ['#f2a46a', '#b0602c'], alu: ['#f4f7fa', '#b9c3cc'], gold: ['#ffe27a', '#c9951a'] }[name.slice(6)]; x.fillStyle = grad(col[0], col[1]); x.beginPath(); x.moveTo(8, 40); x.lineTo(20, 24); x.lineTo(56, 24); x.lineTo(56, 34); x.lineTo(44, 50); x.lineTo(8, 50); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,255,255,.4)'; x.beginPath(); x.moveTo(8, 40); x.lineTo(20, 24); x.lineTo(56, 24); x.lineTo(44, 40); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(8, 40); x.lineTo(20, 24); x.lineTo(56, 24); x.lineTo(56, 34); x.lineTo(44, 50); x.lineTo(8, 50); x.closePath(); x.moveTo(8, 40); x.lineTo(44, 40); x.lineTo(56, 24); x.moveTo(44, 40); x.lineTo(44, 50); x.stroke(); }
    else if (name === 'coal' || name === 'soot') { x.fillStyle = grad(name === 'coal' ? '#55555e' : '#77737a', name === 'coal' ? '#18181c' : '#3a363c'); x.beginPath(); x.moveTo(14, 30); x.lineTo(26, 14); x.lineTo(44, 16); x.lineTo(54, 34); x.lineTo(42, 52); x.lineTo(20, 50); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(26, 20, 6, 2); x.fillRect(38, 28, 4, 2); }
    else if (name === 'mango') { var g = x.createRadialGradient(26, 26, 4, 32, 34, 24); g.addColorStop(0, '#ffe060'); g.addColorStop(.6, '#ffa020'); g.addColorStop(1, '#e0641a'); x.fillStyle = g; x.beginPath(); x.ellipse(32, 36, 18, 22, .5, 0, 6.283); x.fill(); x.fillStyle = '#3f8a33'; x.beginPath(); x.ellipse(40, 12, 10, 4, -.5, 0, 6.283); x.fill(); x.strokeStyle = '#6e5038'; x.lineWidth = 3; x.beginPath(); x.moveTo(36, 16); x.lineTo(38, 10); x.stroke(); }
    else if (name === 'coconut') { var g2 = x.createRadialGradient(26, 26, 4, 32, 32, 24); g2.addColorStop(0, '#a07850'); g2.addColorStop(1, '#5a3a20'); x.fillStyle = g2; x.beginPath(); x.arc(32, 34, 20, 0, 6.283); x.fill(); x.fillStyle = '#2a1a10'; [[26, 26], [36, 26], [31, 34]].forEach(function (q) { x.beginPath(); x.arc(q[0], q[1], 2.5, 0, 6.283); x.fill(); }); }
    return c;
  }
  var canvCache = {};
  root.EC_iconCanvas = function (id) {
    if (!canvCache[id]) canvCache[id] = id < 128 ? blockIcon(id) : itemIcon(EC_ITEMS[id].icon);
    return canvCache[id];
  };
  root.EC_icon = function (id) {
    if (!iconCache[id]) iconCache[id] = root.EC_iconCanvas(id).toDataURL();
    return iconCache[id];
  };
})(this);
