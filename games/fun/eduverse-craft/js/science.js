/* Eduverse Craft — science layer: missions, electric circuits, molecules, layers of the Earth. */
(function (root) {
  'use strict';
  var B = EC_B, I = EC_I;
  var ORES = [B.COAL_ORE, B.HAEMATITE, B.MALACHITE, B.BAUXITE, B.GOLD_ORE, B.QUARTZ, B.HALITE, B.SULFUR, B.MARBLE];
  var MISSIONS = [
    { id: 'dig', goal: 10 }, { id: 'build', goal: 20 }, { id: 'tree', goal: 1 }, { id: 'rocks', goal: 3 },
    { id: 'bench', goal: 1 }, { id: 'glass', goal: 1 }, { id: 'deep', goal: 1 }, { id: 'circuit', goal: 1 },
    { id: 'water', goal: 1 }, { id: 'molecules', goal: 5 }, { id: 'solar', goal: 1 }, { id: 'night', goal: 1 }
  ];
  var MOLS = [
    { id: 'H2O', f: { H: 1 * 2, O: 1 }, c: 'O' }, { id: 'CO2', f: { C: 1, O: 2 }, c: 'C' }, { id: 'CH4', f: { C: 1, H: 4 }, c: 'C' },
    { id: 'NH3', f: { N: 1, H: 3 }, c: 'N' }, { id: 'NaCl', f: { Na: 1, Cl: 1 } }, { id: 'HCl', f: { H: 1, Cl: 1 } },
    { id: 'H2', f: { H: 2 } }, { id: 'O2', f: { O: 2 } }, { id: 'N2', f: { N: 2 } }, { id: 'Cl2', f: { Cl: 2 } }
  ];
  var ATOM = {}; ATOM[B.AT_H] = 'H'; ATOM[B.AT_O] = 'O'; ATOM[B.AT_C] = 'C'; ATOM[B.AT_N] = 'N'; ATOM[B.AT_NA] = 'Na'; ATOM[B.AT_CL] = 'Cl';
  var COND = {}; [B.CELL, B.BULB, B.BULB_ON, B.SOLAR, B.WIRE, B.IRON_BLOCK, B.COPPER_BLOCK, B.ALU_BLOCK, B.GOLD_BLOCK].forEach(function (id) { COND[id] = 1; });
  var NB = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

  function Science(game) {
    this.g = game; this.st = game.meta.sci || (game.meta.sci = { prog: {}, done: {}, mols: {}, seen: {}, ores: {}, sources: {} });
    if (!this.st.sources) this.st.sources = {};
    this.timer = 0;
  }
  Science.MISSIONS = MISSIONS; Science.MOLS = MOLS; Science.ATOM = ATOM;
  var P = Science.prototype;
  P.progress = function (id, val, abs) {
    var st = this.st; if (st.done[id]) return;
    var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; if (!m) return;
    st.prog[id] = abs ? Math.max(st.prog[id] || 0, val) : (st.prog[id] || 0) + (val || 1);
    if (st.prog[id] >= m.goal) { st.done[id] = Date.now(); this.g.missionDone(id); }
    this.g.refreshMission();
  };
  P.current = function () { var st = this.st; for (var i = 0; i < MISSIONS.length; i++) if (!st.done[MISSIONS[i].id]) return MISSIONS[i]; return null; };
  P.seen = function (id) { if (!this.st.seen[id]) { this.st.seen[id] = 1; return true; } return false; };
  P.onBreak = function (id) {
    this.progress('dig');
    if (ORES.indexOf(id) >= 0 && !this.st.ores[id]) { this.st.ores[id] = 1; this.progress('rocks', Object.keys(this.st.ores).length, true); }
  };
  P.onPlace = function (id, x, y, z) {
    this.progress('build');
    if (id === B.SAPLING) this.progress('tree');
    if (id === B.WORKBENCH) this.progress('bench');
    if (ATOM[id]) this.molecules(x, y, z);
    if (id === B.CELL || id === B.SOLAR) this.st.sources[x + ',' + y + ',' + z] = 1;
    if (COND[id]) this.circuits([[x, y, z]]);
  };
  P.onRemove = function (id, x, y, z) {
    if (id === B.CELL || id === B.SOLAR) delete this.st.sources[x + ',' + y + ',' + z];
    if (COND[id]) { var s = []; NB.forEach(function (n) { s.push([x + n[0], y + n[1], z + n[2]]); }); this.circuits(s); }
  };
  P.onCraft = function (id) { if (id === B.GLASS) this.progress('glass'); if (id === B.WORKBENCH) { /* placed counts */ } };
  P.onChunk = function (c) { // remember circuit sources in loaded chunks
    var d = c.data, CS = EC_CS, x0 = c.cx * CS, z0 = c.cz * CS, found = false;
    if (!c.mod) return;
    for (var i = 0; i < d.length; i++) if (d[i] === B.CELL || d[i] === B.SOLAR) {
      var x = i % CS, z = ((i / CS) | 0) % CS, y = (i / (CS * CS)) | 0; this.st.sources[(x0 + x) + ',' + y + ',' + (z0 + z)] = 1; found = true;
    }
    if (found) this.timer = 0;
  };
  P.tick = function (dt) {
    this.timer -= dt; if (this.timer > 0) return; this.timer = 2;
    var g = this.g, p = g.pos, seeds = [];
    Object.keys(this.st.sources).forEach(function (k) {
      var a = k.split(',').map(Number); if (Math.abs(a[0] - p.x) < 96 && Math.abs(a[2] - p.z) < 96) seeds.push(a);
    });
    if (seeds.length) this.circuits(seeds, true);
    // layers of the earth
    if (g.pos.y < 14 && !g.flyingCreative) this.progress('deep', 1, true);
  };
  /* ---- circuits: a bulb glows when it sits on a closed loop that contains a cell (or a sunlit solar panel) ---- */
  P.circuits = function (seeds, quiet) {
    var w = this.g.world, visited = {}, self = this, day = this.g.dayLight > .45;
    seeds.forEach(function (s) {
      var k0 = s.join(','); if (visited[k0]) return;
      var id0 = w.get(s[0], s[1], s[2]); if (!COND[id0]) return;
      // BFS component
      var nodes = [], index = {}, q = [s];
      index[k0] = 0; nodes.push({ p: s, id: id0, adj: [] }); visited[k0] = 1;
      while (q.length && nodes.length < 3000) {
        var cur = q.shift(), ci = index[cur.join(',')];
        for (var n = 0; n < 6; n++) {
          var np = [cur[0] + NB[n][0], cur[1] + NB[n][1], cur[2] + NB[n][2]], nk = np.join(','), nid = w.get(np[0], np[1], np[2]);
          if (!COND[nid]) continue;
          if (index[nk] === undefined) { index[nk] = nodes.length; nodes.push({ p: np, id: nid, adj: [] }); visited[nk] = 1; q.push(np); }
          var ni = index[nk]; if (nodes[ci].adj.indexOf(ni) < 0) { nodes[ci].adj.push(ni); nodes[ni].adj.push(ci); }
        }
      }
      // biconnected components (Hopcroft–Tarjan, iterative)
      var disc = new Int32Array(nodes.length).fill(-1), low = new Int32Array(nodes.length), time = 0, estack = [], comps = [];
      for (var r = 0; r < nodes.length; r++) {
        if (disc[r] >= 0) continue;
        var stack = [[r, -1, 0]]; disc[r] = low[r] = time++;
        while (stack.length) {
          var top = stack[stack.length - 1], u = top[0], par = top[1];
          if (top[2] < nodes[u].adj.length) {
            var v = nodes[u].adj[top[2]++];
            if (disc[v] < 0) { estack.push([u, v]); disc[v] = low[v] = time++; stack.push([v, u, 0]); }
            else if (v !== par && disc[v] < disc[u]) { estack.push([u, v]); low[u] = Math.min(low[u], disc[v]); }
          } else {
            stack.pop();
            if (stack.length) {
              var pu = stack[stack.length - 1][0]; low[pu] = Math.min(low[pu], low[u]);
              if (low[u] >= disc[pu]) { var comp = {}, e; do { e = estack.pop(); comp[e[0]] = 1; comp[e[1]] = 1; } while (e && !(e[0] === pu && e[1] === u)); comps.push(Object.keys(comp).map(Number)); }
            }
          }
        }
      }
      var lit = {}, solarLit = false;
      comps.forEach(function (c) {
        if (c.length < 3) return; // a loop needs at least 3 parts
        var src = c.some(function (i) { return nodes[i].id === B.CELL || (nodes[i].id === B.SOLAR && day); });
        if (!src) return;
        var viaSolar = !c.some(function (i) { return nodes[i].id === B.CELL; });
        c.forEach(function (i) { if (nodes[i].id === B.BULB || nodes[i].id === B.BULB_ON) { lit[i] = 1; if (viaSolar) solarLit = true; } });
      });
      var turnedOn = 0;
      nodes.forEach(function (nd, i) {
        if (nd.id === B.BULB && lit[i]) { w.set(nd.p[0], nd.p[1], nd.p[2], B.BULB_ON); turnedOn++; }
        else if (nd.id === B.BULB_ON && !lit[i]) w.set(nd.p[0], nd.p[1], nd.p[2], B.BULB);
      });
      if (turnedOn) {
        EC_Audio.zap();
        if (!self.st.done.circuit) self.progress('circuit');
        else if (!quiet) self.g.toast(EC_T('circuitOn'), EC_T('circuitOnD'));
        if (solarLit) self.progress('solar');
      }
    });
  };
  /* ---- molecules: a connected cluster of atom blocks that matches a formula ---- */
  P.molecules = function (x, y, z) {
    var w = this.g.world, seen = {}, q = [[x, y, z]], atoms = []; seen[x + ',' + y + ',' + z] = 1;
    while (q.length && atoms.length < 16) {
      var c = q.shift(), id = w.get(c[0], c[1], c[2]); atoms.push({ p: c, e: ATOM[id] });
      NB.forEach(function (n) { var p = [c[0] + n[0], c[1] + n[1], c[2] + n[2]], k = p.join(','); if (seen[k]) return; if (ATOM[w.get(p[0], p[1], p[2])]) { seen[k] = 1; q.push(p); } });
    }
    var cnt = {}; atoms.forEach(function (a) { cnt[a.e] = (cnt[a.e] || 0) + 1; });
    var self = this;
    MOLS.forEach(function (m) {
      var keys = Object.keys(m.f); if (Object.keys(cnt).length !== keys.length) return;
      for (var i = 0; i < keys.length; i++) if (cnt[keys[i]] !== m.f[keys[i]]) return;
      if (m.c) { // every other atom must touch the central atom
        var cen = atoms.filter(function (a) { return a.e === m.c; })[0];
        var ok = atoms.every(function (a) { if (a === cen) return true; var d = Math.abs(a.p[0] - cen.p[0]) + Math.abs(a.p[1] - cen.p[1]) + Math.abs(a.p[2] - cen.p[2]); return d === 1; });
        if (!ok) return;
      }
      var first = !self.st.mols[m.id]; self.st.mols[m.id] = 1;
      self.g.moleculeMade(m, first);
      if (m.id === 'H2O') self.progress('water');
      self.progress('molecules', Object.keys(self.st.mols).length, true);
    });
  };
  /* layer name for HUD */
  Science.layer = function (y, surf) {
    if (y <= 2) return 'core';
    if (y < 14) return 'mantle';
    if (y < surf - 4) return 'crust';
    return null;
  };
  root.EC_Science = Science;
})(this);
