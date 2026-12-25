/* Eduverse Craft — all sound is synthesised live (no audio files). */
(function (root) {
  'use strict';
  var ctx = null, master = null, sfx = null, mus = null, noiseBuf = null, verb = null, vol = .7, musicOn = true, musTimer = 0, ambTimer = 0;
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.connect(master); mus = ctx.createGain(); mus.gain.value = musicOn ? .22 : 0; mus.connect(master);
    var len = ctx.sampleRate * 1.5; noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate); var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // soft reverb for music
    verb = ctx.createConvolver(); var ir = ctx.createBuffer(2, ctx.sampleRate * 2.2, ctx.sampleRate);
    for (var c = 0; c < 2; c++) { var ch = ir.getChannelData(c); for (i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 2.6); }
    verb.buffer = ir; var vg = ctx.createGain(); vg.gain.value = .55; verb.connect(vg); vg.connect(mus);
  }
  function noise(dur, type, freq, q, gain, when, dest) {
    if (!ctx) return; var t = ctx.currentTime + (when || 0);
    var s = ctx.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = .8 + Math.random() * .4;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 1;
    var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .005); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || sfx); s.start(t, Math.random()); s.stop(t + dur + .05);
  }
  function tone(freq, dur, type, gain, when, slideTo, dest) {
    if (!ctx) return; var t = ctx.currentTime + (when || 0);
    var o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g); g.connect(dest || sfx); o.start(t); o.stop(t + dur + .05);
  }
  var MAT = {
    stone: function (k) { noise(.09 * k, 'bandpass', 1500 + Math.random() * 600, 1.4, .5); noise(.05 * k, 'lowpass', 400, 1, .3); },
    soil: function (k) { noise(.12 * k, 'lowpass', 700, 1, .55); },
    grass: function (k) { noise(.1 * k, 'highpass', 2200, .7, .3); noise(.08 * k, 'lowpass', 600, 1, .3); },
    sand: function (k) { noise(.15 * k, 'bandpass', 1100, .6, .4); },
    wood: function (k) { noise(.07 * k, 'bandpass', 850, 3, .6); tone(220 + Math.random() * 40, .07 * k, 'triangle', .12); },
    leaf: function (k) { noise(.12 * k, 'highpass', 3000, .5, .28); },
    glass: function (k) { tone(1900 + Math.random() * 500, .18 * k, 'sine', .12); noise(.05, 'highpass', 4000, .7, .25); },
    metal: function (k) { tone(880, .25 * k, 'triangle', .12); tone(1330, .2 * k, 'sine', .08); noise(.04, 'bandpass', 3000, 2, .2); },
    snow: function (k) { noise(.12 * k, 'lowpass', 1600, .8, .4); },
    water: function (k) { noise(.25 * k, 'lowpass', 900, .8, .4); tone(400, .12, 'sine', .08, 0, 900); }
  };
  var A = {
    init: init,
    setVolume: function (v) { vol = v; if (master) master.gain.value = v; },
    setMusic: function (on) { musicOn = on; if (mus) mus.gain.value = on ? .22 : 0; },
    dig: function (m) { (MAT[m] || MAT.stone)(.8); },
    brk: function (m) { (MAT[m] || MAT.stone)(1.6); noise(.18, 'lowpass', 500, 1, .35); },
    place: function (m) { tone(170, .09, 'sine', .35, 0, 80); (MAT[m] || MAT.stone)(.7); },
    step: function (m) { if (!ctx) return; var f = MAT[m] || MAT.stone; var g = sfx.gain.value; sfx.gain.value = .35; f(.6); sfx.gain.value = g; },
    pickup: function () { tone(880, .07, 'sine', .14); tone(1320, .09, 'sine', .12, .06); },
    hurt: function () { tone(300, .22, 'square', .1, 0, 120); noise(.12, 'lowpass', 800, 1, .3); },
    eat: function () { for (var i = 0; i < 3; i++) noise(.06, 'bandpass', 1400, 2, .3, i * .12); },
    craft: function () { [523, 659, 784].forEach(function (f, i) { tone(f, .16, 'triangle', .12, i * .07); }); },
    click: function () { tone(660, .05, 'sine', .08); },
    jump: function () { noise(.06, 'lowpass', 500, 1, .15); },
    splash: function () { MAT.water(1.2); },
    mission: function () { [523, 587, 659, 784, 880, 1047].forEach(function (f, i) { tone(f, .5, 'sine', .14, i * .09); tone(f * 2, .3, 'sine', .04, i * .09); }); },
    zap: function () { tone(120, .3, 'sawtooth', .05, 0, 60); tone(1800, .12, 'sine', .08, 0, 2600); },
    pop: function () { tone(500, .12, 'sine', .2, 0, 1200); noise(.12, 'highpass', 1500, .8, .25); },
    smog: function () { noise(.5, 'lowpass', 300, 2, .18); tone(90, .5, 'sine', .08, 0, 70); },
    /* gentle generative music in a pentatonic scale (Sa Re Ga Pa Dha) + ambience */
    tick: function (dt, day, underground) {
      if (!ctx || ctx.state !== 'running') return;
      musTimer -= dt; ambTimer -= dt;
      if (musicOn && musTimer <= 0) {
        musTimer = 2.2 + Math.random() * 3.6;
        var sc = [261.6, 293.7, 329.6, 392, 440], base = sc[(Math.random() * 5) | 0] * (Math.random() < .3 ? .5 : 1);
        var n = 1 + ((Math.random() * 3) | 0);
        for (var i = 0; i < n; i++) {
          var f = sc[(Math.random() * 5) | 0] * (Math.random() < .5 ? 1 : 2) * (day < .3 ? .5 : 1);
          tone(f, 2.4, 'sine', .07, i * .42, null, verb); tone(f * 2.01, 1.2, 'triangle', .015, i * .42, null, verb);
        }
        tone(base / 2, 4, 'sine', .05, 0, null, verb);
      }
      if (ambTimer <= 0) {
        ambTimer = 1.5 + Math.random() * 4;
        if (underground) { if (Math.random() < .4) tone(1400 + Math.random() * 400, .3, 'sine', .02, 0, 900); }
        else if (day > .5) { if (Math.random() < .6) { var b = 2400 + Math.random() * 1600; for (var k = 0; k < 2 + Math.random() * 3; k++) tone(b, .07, 'sine', .035, k * .11, b * 1.3); } }
        else { for (var c2 = 0; c2 < 5; c2++) noise(.03, 'bandpass', 4200, 8, .05, c2 * .07); }
      }
    }
  };
  root.EC_Audio = A;
})(this);
