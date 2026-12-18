/* Eduverse Craft — original creatures: Peacock, Goat (friendly) and the Smogling (a night-time pollution cloud). */
(function (root) {
  'use strict';
  var B = EC_B;
  var mats = {};
  function M(col, o) { var k = col + JSON.stringify(o || {}); if (!mats[k]) mats[k] = new THREE.MeshLambertMaterial(Object.assign({ color: col }, o || {})); return mats[k]; }
  function box(w, h, d, col, x, y, z, o) { var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(col, o)); m.position.set(x, y, z); return m; }
  var tailTex = null;
  function tail() {
    if (!tailTex) {
      var c = document.createElement('canvas'); c.width = 128; c.height = 96; var x = c.getContext('2d');
      x.fillStyle = '#1f7a4a'; x.beginPath(); x.moveTo(64, 96); x.arc(64, 96, 92, Math.PI, 0); x.fill();
      for (var r = 0; r < 3; r++) for (var i = 0; i < 7; i++) {
        var a = Math.PI + (i + .5) / 7 * Math.PI, rad = 34 + r * 22, px = 64 + Math.cos(a) * rad, py = 96 + Math.sin(a) * rad;
        x.fillStyle = '#2fb36a'; x.beginPath(); x.ellipse(px, py, 8, 10, a, 0, 6.283); x.fill();
        x.fillStyle = '#e6c23a'; x.beginPath(); x.ellipse(px, py, 5.5, 7, a, 0, 6.283); x.fill();
        x.fillStyle = '#1a3fa8'; x.beginPath(); x.arc(px, py, 3.4, 0, 6.283); x.fill();
      }
      tailTex = new THREE.CanvasTexture(c);
    }
    var m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1), new THREE.MeshLambertMaterial({ map: tailTex, transparent: true, alphaTest: .4, side: THREE.DoubleSide }));
    return m;
  }
  function build(type) {
    var g = new THREE.Group(), parts = {};
    if (type === 'peacock') {
      g.add(box(.42, .4, .7, '#1d5fbf', 0, .55, 0));
      parts.neck = box(.14, .45, .14, '#1a66d8', 0, .9, .3); g.add(parts.neck);
      parts.head = box(.2, .2, .26, '#1d70e0', 0, 1.15, .36); g.add(parts.head);
      g.add(box(.05, .05, .14, '#e8c070', 0, 1.13, .55));
      g.add(box(.03, .14, .03, '#2a3a8a', 0, 1.32, .32)); g.add(box(.08, .04, .03, '#2fb36a', 0, 1.4, .32));
      g.add(box(.05, .06, .05, '#ffffff', .1, 1.18, .44)); g.add(box(.05, .06, .05, '#ffffff', -.1, 1.18, .44));
      parts.l1 = box(.06, .36, .06, '#c8a070', .1, .18, 0); parts.l2 = box(.06, .36, .06, '#c8a070', -.1, .18, 0); g.add(parts.l1, parts.l2);
      parts.tail = tail(); parts.tail.position.set(0, .95, -.42); parts.tail.rotation.x = -.25; g.add(parts.tail);
      parts.h = .9; parts.hw = .3;
    } else if (type === 'goat') {
      g.add(box(.5, .5, .9, '#efeae0', 0, .75, 0));
      parts.head = box(.32, .34, .38, '#f6f2ea', 0, 1.1, .55); g.add(parts.head);
      g.add(box(.06, .22, .06, '#4a3a2a', .1, 1.35, .48)); g.add(box(.06, .22, .06, '#4a3a2a', -.1, 1.35, .48));
      g.add(box(.08, .16, .05, '#efe3c8', 0, .9, .76));
      g.add(box(.06, .06, .02, '#2a2a2a', .12, 1.14, .745)); g.add(box(.06, .06, .02, '#2a2a2a', -.12, 1.14, .745));
      parts.l1 = box(.12, .5, .12, '#d8d0c4', .16, .25, .3); parts.l2 = box(.12, .5, .12, '#d8d0c4', -.16, .25, -.3);
      parts.l3 = box(.12, .5, .12, '#d8d0c4', -.16, .25, .3); parts.l4 = box(.12, .5, .12, '#d8d0c4', .16, .25, -.3);
      g.add(parts.l1, parts.l2, parts.l3, parts.l4); parts.h = 1.3; parts.hw = .32;
    } else { // smogling
      parts.body = new THREE.Mesh(new THREE.BoxGeometry(.8, .8, .8), new THREE.MeshLambertMaterial({ color: '#5a5068', transparent: true, opacity: .82, emissive: '#1a1020' }));
      parts.body.position.y = .4; g.add(parts.body);
      var eye = new THREE.MeshBasicMaterial({ color: '#ffe04a' });
      var e1 = new THREE.Mesh(new THREE.BoxGeometry(.14, .1, .02), eye), e2 = e1.clone(); e1.position.set(.17, .52, .41); e2.position.set(-.17, .52, .41); g.add(e1, e2);
      parts.puffs = [];
      for (var i = 0; i < 4; i++) { var p = box(.22, .22, .22, '#3a3442', 0, .4, 0, { transparent: true, opacity: .7 }); parts.puffs.push(p); g.add(p); }
      parts.h = .8; parts.hw = .4;
    }
    g.traverse(function (o) { o.castShadow = false; });
    return { g: g, parts: parts };
  }
  function Mob(type, x, y, z) {
    var b = build(type); this.type = type; this.mesh = b.g; this.p = b.parts;
    this.pos = new THREE.Vector3(x, y, z); this.vel = new THREE.Vector3(); this.yaw = Math.random() * 6.28; this.t = Math.random() * 10;
    this.goal = 0; this.hp = type === 'smog' ? 10 : 8; this.hurtT = 0; this.atk = 0; this.fade = 1; this.ground = false;
  }
  Mob.prototype.update = function (dt, game) {
    var w = game.world, P = game.pos, dx = P.x - this.pos.x, dz = P.z - this.pos.z, dist = Math.sqrt(dx * dx + dz * dz);
    this.t += dt; this.goal -= dt; this.hurtT -= dt; this.atk -= dt;
    var speed = this.type === 'goat' ? 1.4 : this.type === 'peacock' ? 1.1 : 2.4, mx = 0, mz = 0;
    if (this.type === 'smog') {
      var hunting = game.mode === 'survival' && dist < 18 && !game.dead;
      if (hunting) { this.yaw = Math.atan2(dx, dz); mx = Math.sin(this.yaw) * speed; mz = Math.cos(this.yaw) * speed; }
      else if (this.goal < 0) { this.goal = 2 + Math.random() * 3; this.yaw = Math.random() * 6.28; this.wander = Math.random() < .6; }
      else if (this.wander) { mx = Math.sin(this.yaw) * speed * .5; mz = Math.cos(this.yaw) * speed * .5; }
      if (this.ground && (mx || mz)) { this.vel.y = 6.2; EC_Audio.smog && Math.random() < .2 && dist < 14 && EC_Audio.smog(); }
      if (hunting && dist < 1.25 && Math.abs(P.y - this.pos.y) < 1.8 && this.atk < 0) { this.atk = 1.1; game.damage(2, 'smog', this.pos); }
      if (game.dayLight > .5) { this.fade -= dt * .5; }
      var s = .9 + Math.sin(this.t * 6) * .05; this.p.body.scale.set(s, 2 - s, s);
      this.p.puffs.forEach(function (pf, i) { var a = this.t * 1.6 + i * 1.57; pf.position.set(Math.cos(a) * .7, .5 + Math.sin(this.t * 2 + i) * .3, Math.sin(a) * .7); }, this);
      this.mesh.scale.setScalar(Math.max(.01, this.fade));
    } else {
      if (dist < 3.5 && game.moving) { this.yaw = Math.atan2(-dx, -dz); this.goal = 1.5; this.flee = true; }
      if (this.goal < 0) { this.goal = 2 + Math.random() * 4; this.yaw += (Math.random() - .5) * 2.5; this.walking = Math.random() < .55; this.flee = false; }
      if (this.walking || this.flee) { var sp = this.flee ? speed * 2.2 : speed; mx = Math.sin(this.yaw) * sp; mz = Math.cos(this.yaw) * sp; }
      var stride = (mx || mz) ? Math.sin(this.t * 9) * .5 : 0;
      if (this.p.l1) { this.p.l1.rotation.x = stride; this.p.l2.rotation.x = -stride; if (this.p.l3) { this.p.l3.rotation.x = -stride; this.p.l4.rotation.x = stride; } }
      if (this.p.head && this.type === 'peacock') this.p.head.position.y = 1.15 + Math.sin(this.t * 4) * .03;
      if (this.p.tail) this.p.tail.rotation.x = -.25 - (this.flee ? 0 : Math.max(0, Math.sin(this.t * .3)) * .9);
    }
    // physics
    var inWater = w.get(Math.floor(this.pos.x), Math.floor(this.pos.y + .3), Math.floor(this.pos.z)) === B.WATER;
    this.vel.x += (mx - this.vel.x) * Math.min(1, dt * 6); this.vel.z += (mz - this.vel.z) * Math.min(1, dt * 6);
    this.vel.y -= (inWater ? 6 : 26) * dt; if (inWater) this.vel.y = Math.max(this.vel.y, 1.5);
    var r = w.move(this.pos, this.vel, dt, this.p.hw, this.p.h, this.ground ? 1.01 : 0);
    if (r.ground) this.ground = true; else if (this.vel.y < -1) this.ground = false;
    if ((r.hitX || r.hitZ) && this.goal > 0) this.yaw += Math.PI * .6;
    if (this.hurtT > 0) this.mesh.position.y += 0;
    this.mesh.position.copy(this.pos); this.mesh.rotation.y = this.yaw;
    this.mesh.visible = true;
  };
  Mob.prototype.hitTest = function (o, d, maxD) { // ray vs AABB
    var hw = this.p.hw + .1, h = this.p.h + .2, mn = [this.pos.x - hw, this.pos.y, this.pos.z - hw], mx = [this.pos.x + hw, this.pos.y + h, this.pos.z + hw];
    var tmin = 0, tmax = maxD, O = [o.x, o.y, o.z], D = [d.x, d.y, d.z];
    for (var i = 0; i < 3; i++) {
      if (Math.abs(D[i]) < 1e-8) { if (O[i] < mn[i] || O[i] > mx[i]) return -1; continue; }
      var t1 = (mn[i] - O[i]) / D[i], t2 = (mx[i] - O[i]) / D[i]; if (t1 > t2) { var tt = t1; t1 = t2; t2 = tt; }
      tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return -1;
    }
    return tmin;
  };
  root.EC_Mob = Mob;
})(this);
