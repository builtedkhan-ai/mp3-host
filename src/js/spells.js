
/* spells.js — Ren's mote: basic attack (9 visible tiers), 6 skills, and all their VFX.
   Plain script, no modules/assets. Exposes ASC.spells = {list, cfg, create(api)}.
   Perf rules followed: glow/sigil sprites pre-rendered once; no gradients/shadowBlur/filter per frame;
   pooled particles with hard cap (≈500*quality); trails batched by alpha band. */
(function () {
  'use strict';
  var ASC = window.ASC = window.ASC || {};
  var TAU = Math.PI * 2;
  // Where the spell leaves his hand, relative to p.x,p.y (p.y = feet). Engine author may tweak.
  var CFG = { handY: -24, handR: 14, bodyY: -22, ghostH: 64, shoulderX: 26, shoulderY: -50 };

  var LIST = [
    { id: 'skip', name: 'Undertow', tier: 1, cd: 4.5, desc: 'A knot of bolts thrown into the thickest crowd. Drags everything nearby into it, then bursts and sends darts after whoever is left.' },
    { id: 'volley', name: 'Hornet Ring', tier: 2, cd: 7, desc: 'A ring of darts bursts out, hangs for a breath, then snaps onto targets.' },
    { id: 'needle', name: 'Lancet', tier: 3, cd: 6, desc: 'Charge for a moment, then a lance of light crosses the whole room. Pierces everything on the line.' },
    { id: 'halo', name: 'Wasp Crown', tier: 4, cd: 14, desc: 'A crown of motes circles you for 8s, firing on their own and eating incoming shots.' },
    { id: 'starfall', name: 'Downpour', tier: 5, cd: 12, desc: 'Motes rain from above across the thickest knot of enemies.' },
    { id: 'thousand', name: 'Domain Expansion: Unmeasured Sky', tier: 7, cd: 40, desc: 'Time drags. The air fills with sigils. Everything is hit.' }
  ];
  var BYID = {}; LIST.forEach(function (s) { BYID[s.id] = s; });
  var SUSP = { skip: 22, volley: 26, needle: 34, halo: 30, starfall: 45, thousand: 100 };

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function eOut(t) { return 1 - (1 - t) * (1 - t); }
  function eOut3(t) { t = 1 - t; return 1 - t * t * t; }
  function eBack(t) { var c = 2.2; t -= 1; return 1 + t * t * ((c + 1) * t + c); }

  /* ------------------------------------------------------------------ sprites (built once) */
  var SPR = null; // [0 core,1 glow,2 violet,3 soft,4 scorch,5 spark-dot] + named
  function cnv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function radial(size, stops) {
    var c = cnv(size, size), g = c.getContext('2d'), r = size / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    g.fillStyle = gr; g.fillRect(0, 0, size, size); return c;
  }
  function seeded(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function sigilSprite(kind) {
    var N = 384, c = cnv(N, N), g = c.getContext('2d'), R = N / 2;
    g.translate(R, R); g.scale(N / 256, N / 256); g.lineCap = 'round'; g.lineJoin = 'round';
    var passes = [[9, 'rgba(70,170,255,0.13)'], [4, 'rgba(130,225,255,0.4)'], [1.6, 'rgba(240,253,255,0.95)']];
    function circ(r) { g.moveTo(r, 0); g.arc(0, 0, r, 0, TAU); }
    function poly(r, n, rot) { for (var i = 0; i <= n; i++) { var a = rot + i / n * TAU; if (i) g.lineTo(Math.cos(a) * r, Math.sin(a) * r); else g.moveTo(Math.cos(a) * r, Math.sin(a) * r); } }
    for (var p = 0; p < passes.length; p++) {
      var rr = seeded(kind * 977 + 13);
      g.lineWidth = passes[p][0]; g.strokeStyle = passes[p][1]; g.beginPath();
      var i, a;
      if (kind === 0) { // outer ring: double circle, ticks, rune band
        circ(119); circ(107); circ(82);
        for (i = 0; i < 72; i++) {
          a = i / 72 * TAU; var L = i % 6 === 0 ? 11 : 4;
          g.moveTo(Math.cos(a) * 107, Math.sin(a) * 107); g.lineTo(Math.cos(a) * (107 + L), Math.sin(a) * (107 + L));
        }
        for (i = 0; i < 4; i++) { a = i / 4 * TAU + TAU / 8; var qx = Math.cos(a) * 119, qy = Math.sin(a) * 119; g.moveTo(qx + 6, qy); g.arc(qx, qy, 6, 0, TAU); }
      } else { // inner: rune band between two rings, broken arcs, small core (no star shapes)
        circ(80); circ(60);
        for (i = 0; i < 3; i++) { a = i / 3 * TAU; g.moveTo(Math.cos(a + 0.25) * 46, Math.sin(a + 0.25) * 46); g.arc(0, 0, 46, a + 0.25, a + TAU / 3 - 0.25); }
        for (i = 0; i < 24; i++) { a = i / 24 * TAU; var tl = i % 2 ? 3 : 6; g.moveTo(Math.cos(a) * 52, Math.sin(a) * 52); g.lineTo(Math.cos(a) * (52 + tl), Math.sin(a) * (52 + tl)); }
        circ(28); circ(11);
        for (i = 0; i < 3; i++) { a = i / 3 * TAU + TAU / 6; var nx = Math.cos(a) * 46, ny = Math.sin(a) * 46; g.moveTo(nx + 4, ny); g.arc(nx, ny, 4, 0, TAU); }
      }
      g.stroke();
    }
    // Pashto words written around the ring (each word kept whole so the letters join)
    var words = kind === 0 ? SIGW[0] : SIGW[1], wr = kind === 0 ? 94.5 : 70, fs = kind === 0 ? 13 : 10;
    g.font = '600 ' + fs + 'px "Noto Naskh Arabic","Geeza Pro","Damascus","DejaVu Sans",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var w = 0; w < words.length; w++) {
      var wa = (w + 0.5) / words.length * TAU;
      g.save(); g.rotate(wa); g.translate(0, -wr);
      g.shadowColor = 'rgba(110,210,255,0.9)'; g.shadowBlur = 6; g.fillStyle = 'rgba(235,252,255,0.95)';
      g.fillText(words[w], 0, 0); g.restore();
      // a small dot between words
      var da = (w + 1) / words.length * TAU; g.beginPath(); g.fillStyle = 'rgba(200,245,255,0.9)'; g.arc(Math.sin(da) * wr, -Math.cos(da) * wr, 1.6, 0, TAU); g.fill();
    }
    return c;
  }
  var SIGW = [['نسوار', 'چای', 'پکوړې', 'ډوډۍ', 'خټکی', 'کچالو', 'ورېژې'], ['نسوار', 'چای', 'کچالو', 'ډوډۍ']];
  function ghostSprite() {
    var w = 56, h = 80, c = cnv(w, h), g = c.getContext('2d');
    var gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(225,250,255,0.95)'); gr.addColorStop(0.55, 'rgba(127,230,255,0.6)'); gr.addColorStop(1, 'rgba(110,150,255,0)');
    function body(s) {
      g.beginPath();
      g.arc(28, 15, 8.5 * s, 0, TAU);
      g.moveTo(28 - 11 * s, 26); g.quadraticCurveTo(28, 22, 28 + 11 * s, 26);
      g.lineTo(28 + 15 * s, 76); g.quadraticCurveTo(28, 80, 28 - 15 * s, 76); g.closePath();
    }
    g.globalAlpha = 0.35; g.fillStyle = gr; body(1.25); g.fill();
    g.globalAlpha = 1; body(1); g.fill();
    return c;
  }
  function shrink(src, n) { // two-step downscale for a clean small sprite
    var m = cnv(n * 2, n * 2), mg = m.getContext('2d'); mg.drawImage(src, 0, 0, n * 2, n * 2);
    var c = cnv(n, n), g = c.getContext('2d'); g.drawImage(m, 0, 0, n, n); return c;
  }
  function initSprites() {
    if (SPR) return;
    SPR = [];
    SPR[0] = radial(32, [[0, 'rgba(255,255,255,1)'], [0.22, 'rgba(240,252,255,0.95)'], [0.5, 'rgba(160,238,255,0.35)'], [1, 'rgba(127,230,255,0)']]);
    SPR[1] = radial(64, [[0, 'rgba(200,246,255,0.9)'], [0.25, 'rgba(127,230,255,0.45)'], [0.6, 'rgba(80,170,255,0.12)'], [1, 'rgba(60,140,255,0)']]);
    SPR[2] = radial(64, [[0, 'rgba(205,190,255,0.75)'], [0.35, 'rgba(150,125,255,0.28)'], [1, 'rgba(110,80,255,0)']]);
    SPR[3] = radial(128, [[0, 'rgba(235,252,255,0.95)'], [0.15, 'rgba(170,240,255,0.55)'], [0.45, 'rgba(90,190,255,0.15)'], [1, 'rgba(60,120,255,0)']]);
    SPR[4] = radial(64, [[0, 'rgba(4,8,18,0.6)'], [0.5, 'rgba(8,16,30,0.32)'], [1, 'rgba(10,20,35,0)']]);
    SPR.sigA = sigilSprite(0); SPR.sigB = sigilSprite(1);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { SPR.sigA = sigilSprite(0); SPR.sigB = sigilSprite(1); SPR.sigAs = shrink(SPR.sigA, 112); SPR.sigBs = shrink(SPR.sigB, 112); }); } catch (e) { }
    SPR.sigAs = shrink(SPR.sigA, 112); SPR.sigBs = shrink(SPR.sigB, 112); // LOD for small sigils (cheaper sampling)
    SPR.ghost = ghostSprite();
    SPR.vig = radial(128, [[0, 'rgba(0,2,10,0)'], [0.5, 'rgba(0,2,10,0)'], [0.8, 'rgba(0,3,14,0.45)'], [1, 'rgba(0,3,14,0.9)']]);
  }

  /* ------------------------------------------------------------------ basic attack table
     rate/s, count, speed, class, spread, homing, pierce, life */
  var BT = [
    [2.0, 1, 250, 0, 0.0, 1.2, 0, 1.8],
    [2.4, 2, 285, 0, 0.26, 1.5, 0, 1.8],
    [2.8, 2, 560, 1, 0.55, 4.5, 0, 1.25],
    [3.0, 3, 600, 1, 0.7, 8, 0, 1.3],
    [3.0, 5, 660, 1, 1.15, 9, 1, 1.3],
    [3.2, 5, 700, 1, 1.15, 9, 1, 1.3],
    [3.2, 5, 860, 2, 0.95, 10, 2, 1.1],
    [3.3, 5, 900, 2, 0.95, 10, 2, 1.1],
    [3.4, 5, 940, 2, 0.95, 11, 3, 1.1]
  ];
  // trail classes: bands, passes [width, alpha, colour]
  var TL = 10;
  var TC = [
    { nb: 5, hit: 6, passes: [[6, 0.14, '#7fe6ff'], [1.6, 0.35, '#e8fbff']] },                                  // 0 mote
    { nb: 9, hit: 7, passes: [[7, 0.22, '#5fc8ff'], [3, 0.5, '#9fefff'], [1.3, 0.95, '#ffffff']] },              // 1 dart
    { nb: 8, hit: 10, passes: [[13, 0.2, '#8c8cff'], [5, 0.45, '#7fe6ff'], [2.4, 1, '#ffffff']] },               // 2 lance
    { nb: 4, hit: 5, passes: [[4, 0.3, '#7fe6ff'], [1.2, 0.9, '#ffffff']] },                                     // 3 shard
    { nb: 8, hit: 9, passes: [[7, 0.2, '#8f9cff'], [1.6, 0.95, '#ffffff']] },                                     // 4 storm mote
    { nb: 10, hit: 0, passes: [[14, 0.15, '#9a86ff'], [6, 0.4, '#8fe9ff'], [2.4, 1, '#ffffff']] }                // 5 falling star
  ];

  function makeInst(api) {
    initSprites();
    var clock = 0, Q = 1, frame = 0;
    var enemies = [], live = new Set(), bullets = [];
    var V = { x: 0, y: 0, w: 1000, h: 1300 }; // cached view
    var dtBase = 1 / 60;

    /* ---------------- pools */
    var MAXP = 720, actP = [], freeP = [], capP = 500;
    var MAXJ = 800, actJ = [], freeJ = [];
    var MAXD = 90, actD = [], freeD = [];
    var arcs = [], beams = [], timers = [];
    var i;
    for (i = 0; i < MAXP; i++) freeP.push({});
    for (i = 0; i < MAXJ; i++) freeJ.push({ tr: new Float32Array(TL * 2), hits: [] });
    for (i = 0; i < MAXD; i++) freeD.push({});

    var cds = {}, cdMax = {};
    LIST.forEach(function (s) { cds[s.id] = 0; cdMax[s.id] = s.cd; });
    var fireT = 0, palmSig = 0, shoulderA = 0, shoulderKick = 0, castPulse = 0, castHold = 0, castRot = 0, castAim = 0, castN = 0;
    var needle = null, halo = null, star = null, thou = null;
    var scr = { flash: 0, flashMax: 0.001, flashA: 0, flashW: 1, dim: 0, dimT: 0, spd: 0, spdX: 0.5, spdY: 0.5, vig: 0, bars: 0, barsT: 0 };
    var sfxLast = {};
    var shakeCd = 0, stopCd = 0;
    var dead = false;

    /* ---------------- helpers */
    function P() { return api.p; }
    function tierNow() { return clamp(api.tier() | 0, 0, 8); }
    function lvMul(id) { var l = api.skillLv ? api.skillLv(id) || 1 : 1; return 1 + 0.2 * (l - 1); }
    function cdMul(id) { var l = api.skillLv ? api.skillLv(id) || 1 : 1; var g = api.cdMul ? api.cdMul() : 1; return Math.max(0.3, (1 - 0.06 * (l - 1)) * g); }
    function sfx(n, gap) { var t = sfxLast[n] || -9; if (clock - t < (gap || 0.05)) return; sfxLast[n] = clock; try { api.sfx(n); } catch (e) { } }
    function shake(a) { if (a < 0.2 && shakeCd > 0) return; shakeCd = 0.06; api.shake(a); }
    function hitstop(s) { if (s < 0.05 && stopCd > 0) return; stopCd = 0.18; api.hitstop(Math.min(0.08, s)); }
    function alive(e) { return e && e.hp > 0 && live.has(e); }
    function palm(out) {
      var p = P(), a = p.face || 0;
      var rh = window.ASC && ASC.renPalm ? ASC.renPalm(p, a) : null;
      if (rh) { out.x = rh.x + Math.cos(a) * 4; out.y = rh.y + Math.sin(a) * 3; return out; }
      out.x = p.x + Math.cos(a) * CFG.handR; out.y = p.y + CFG.handY + Math.sin(a) * CFG.handR * 0.7; return out;
    }
    var PALM = { x: 0, y: 0 };
    function nearest(x, y, maxD, skip) {
      var best = null, bd = maxD * maxD;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0 || e === skip) continue;
        var dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = e; }
      }
      return best;
    }
    var NN = [], NND = [];
    function nearestN(x, y, maxD, m) {
      NN.length = 0; NND.length = 0;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy; if (d > maxD * maxD) continue;
        var j = NN.length; NN.push(e); NND.push(d);
        while (j > 0 && NND[j - 1] > d) { NN[j] = NN[j - 1]; NND[j] = NND[j - 1]; NN[j - 1] = e; NND[j - 1] = d; j--; }
        if (NN.length > m) { NN.length = m; NND.length = m; }
      }
      return NN;
    }
    function inView(x, y, m) { return x > V.x - m && x < V.x + V.w + m && y > V.y - m && y < V.y + V.h + m; }
    function hitE(e, dmg, crit, kx, ky, stun) {
      if (!alive(e)) return false;
      var o = { crit: !!crit, kx: kx || 0, ky: ky || 0 }; if (stun) o.stun = stun;
      var k = false; try { k = api.hit(e, dmg, o); } catch (er) { }
      return k;
    }
    function roll(d) { return Math.random() < 0.12 ? [d * 1.8, true] : [d, false]; }

    /* ---------------- particles */
    // types: 0 spark, 1 glow, 2 ring, 3 sigil, 4 ghost, 5 line, 6 converge (glow moving to a point)
    function np(type, x, y, life) {
      if (!freeP.length || actP.length >= capP) return null;
      var o = freeP.pop(); actP.push(o);
      o.type = type; o.x = x; o.y = y; o.t = 0; o.life = life; o.vx = 0; o.vy = 0; o.grav = 0; o.drag = 0;
      o.size = 10; o.size2 = -1; o.a = 1; o.spr = 1; o.rot = 0; o.vr = 0; o.w = 2; o.col = 0; o.delay = 0;
      return o;
    }
    function glow(x, y, size, life, spr, a, size2, delay) {
      var o = np(1, x, y, life); if (!o) return null;
      o.size = size; o.spr = spr; o.a = a == null ? 1 : a; o.size2 = size2 == null ? -1 : size2; o.delay = delay || 0; return o;
    }
    function glowS(x, y, size, life, spr, a, size2, delay) { return glow(x, y, size * 0.8, life, spr, (a == null ? 1 : a) * 0.62, size2 == null ? size2 : size2 * 0.8, delay); }
    function tex(x, y, name, col, s0, s1, life, a, rot, vr, delay) {
      var o = np(7, x, y, life); if (!o) return null;
      o.tex = name; o.tcol = col || '#7fe6ff'; o.sy = 1; o.size = s0; o.size2 = s1; o.a = a == null ? 1 : a; o.rot = rot == null ? Math.random() * TAU : rot; o.vr = vr || 0; o.delay = delay || 0; return o;
    }
    function sa(k, x, y, o) { var A = window.ASC; if (A && A.fxS && inView(x, y, 160)) A.fxS(k, x, y, o); }
    function sparks(x, y, n, ang, spread, s0, s1, life, w, grav) {
      n = Math.round(n * (0.4 + 0.6 * Q));
      if (actP.length > capP * 0.85) n = Math.min(n, 1);
      for (var k = 0; k < n; k++) {
        var o = np(0, x, y, life * rnd(0.6, 1.2)); if (!o) return;
        var a = ang + (Math.random() - 0.5) * spread, s = rnd(s0, s1);
        o.vx = Math.cos(a) * s; o.vy = Math.sin(a) * s; o.w = w || 1.6; o.grav = grav == null ? 600 : grav; o.drag = 3.2;
      }
    }
    function ring(x, y, r0, r1, life, w, col, a, delay) {
      var o = np(2, x, y, life); if (!o) return null;
      o.size = r0; o.size2 = r1; o.w = w; o.col = col || 0; o.a = a == null ? 1 : a; o.delay = delay || 0; return o;
    }
    function sigil(x, y, size, life, vr, a) {
      var o = np(3, x, y, life); if (!o) return null;
      o.size = size; o.vr = vr; o.rot = Math.random() * TAU; o.a = a == null ? 1 : a; return o;
    }
    function ghost(x, y, life, a, flip) { var o = np(4, x, y, life); if (o) { o.a = a; o.col = flip ? -1 : 1; } return o; }
    function line(x1, y1, x2, y2, life, w, a) {
      var o = np(5, x1, y1, life); if (!o) return null; o.vx = x2; o.vy = y2; o.w = w; o.a = a == null ? 1 : a; return o;
    }
    function converge(tx, ty, r, life) {
      var a = Math.random() * TAU, o = np(6, tx + Math.cos(a) * r, ty + Math.sin(a) * r, life);
      if (!o) return; o.vx = tx; o.vy = ty; o.rot = a; o.size = r; o.w = rnd(1, 2.2);
    }
    function decal(kind, x, y, size, life, rot, a) { // kind 0 scorch, 1 ground sigil, 2 mark (starfall telegraph)
      if (!freeD.length) { var old = actD.shift(); freeD.push(old); }
      var o = freeD.pop(); actD.push(o);
      o.kind = kind; o.x = x; o.y = y; o.size = size; o.life = life; o.t = 0; o.rot = rot || 0; o.a = a == null ? 1 : a; o.vr = 0; return o;
    }
    function screenFlash(a, life, white) { if (a >= scr.flashA * (1 - scr.flash / scr.flashMax)) { scr.flashA = a; scr.flashMax = life; scr.flash = life; scr.flashW = white ? 1 : 0; } }

    /* ---------------- projectiles */
    function nj(cls, x, y, vx, vy) {
      if (!freeJ.length) return null;
      var o = freeJ.pop(); actJ.push(o);
      o.cls = cls; o.x = x; o.y = y; o.vx = vx; o.vy = vy; o.spd = Math.sqrt(vx * vx + vy * vy) || 1; o.max = o.spd; o.acc = 0;
      o.age = 0; o.life = 1.2; o.dmg = 0; o.home = 0; o.tgt = null; o.pierce = 0; o.hits.length = 0;
      o.tn = 0; o.th = 0; o.r = TC[cls].hit; o.fx = 1; o.src = 0; o.flags = 0; o.wob = 0; o.ph = Math.random() * TAU;
      o.hang = 0; o.ax = 0; o.ay = 0; o.ang = 0; o.rad = 0; o.dim = 1; o.gx = 0; o.gy = 0; o.homeDelay = 0; o.retarget = 0;
      o.tr[0] = x; o.tr[1] = y; o.tn = 1;
      return o;
    }
    var F_SHATTER = 1, F_BURST = 2, F_CHAIN = 4, F_NOHIT = 8, F_STAR = 16, F_HALOSHOT = 32;
    function pushTrail(o) { o.th = (o.th + 1) % TL; o.tr[o.th * 2] = o.x; o.tr[o.th * 2 + 1] = o.y; if (o.tn < TL) o.tn++; }

    /* ---------------- impact visuals */
    function impactFx(x, y, ang, lvl, big) {
      if (!inView(x, y, 80)) return;
      var back = ang + Math.PI;
      if (lvl <= 0) { // T0-1: a sting
        glowS(x, y, 26, 0.14, 1, 0.8, 10); glowS(x, y, 10, 0.1, 0, 0.9);
        sparks(x, y, 3, ang, 1.6, 60, 160, 0.22, 1.2, 200);
      } else if (lvl === 1) {
        glowS(x, y, 44, 0.16, 1, 0.9, 16); glowS(x, y, 18, 0.12, 0, 1);
        ring(x, y, 4, 26, 0.22, 2.2, 0, 0.9); tex(x, y, 'star_08', '#bff3ff', 34, 20, 0.14, 0.7);
        if (Math.random() < 0.25) sa('zap', x, y, { l: 0.2, sc: 0.22, f0: 3, a: 0.35, rot: Math.random() * TAU });
        sparks(x, y, 6, ang, 1.3, 140, 380, 0.3, 1.6, 500);
      } else if (lvl === 2) { // lance burst
        glowS(x, y, 90, 0.2, 1, 1, 30); glowS(x, y, 70, 0.26, 2, 0.6, 110); glowS(x, y, 26, 0.14, 0, 1);
        tex(x, y, 'scorch_03', '#4fb8e8', 40, 90, 0.26, 0.55); tex(x, y, 'spark_02', '#bff3ff', 80, 96, 0.2, 0.8); tex(x, y, 'star_08', '#ffffff', 56, 30, 0.16, 0.9, 0);
        ring(x, y, 6, 48, 0.28, 3.2, 0, 1); ring(x, y, 4, 30, 0.2, 2, 1, 0.9, 0.04);
        sa('zap', x, y, { l: 0.3, sc: 0.55, f0: 2, a: 0.6, rot: Math.random() * TAU }); sa('cring', x, y, { l: 0.28, sc: 0.5, f0: 1, a: 0.5 }); if (big) sa('shock', x, y, { l: 0.4, sc: 0.75, sy: 0.6, f0: 4, a: 0.5 });
        sparks(x, y, 11, ang, 1.5, 220, 620, 0.36, 2, 600);
        sparks(x, y, 4, back, 1.2, 80, 200, 0.3, 1.2, 300);
        if (big) decal(0, x, y + 4, 34, 2.2, 0, 0.7);
      } else if (lvl === 3) { // storm mote
        glowS(x, y, 40, 0.14, 1, 0.9, 14); glowS(x, y, 14, 0.1, 0, 1); tex(x, y, 'star_06', '#bff3ff', 38, 22, 0.12, 0.7);
        if (Math.random() < 0.35) { ring(x, y, 4, 30, 0.22, 2, 0, 0.8); sa('zap', x, y, { l: 0.22, sc: 0.28, f0: 3, a: 0.35, rot: Math.random() * TAU }); tex(x, y, Math.random() < 0.5 ? 'spark_01' : 'spark_02', '#e8fbff', 60, 70, 0.16, 0.9); }
        sparks(x, y, 3, ang, 1.4, 150, 420, 0.28, 1.5, 500);
      }
    }
    function muzzle(x, y, ang, t) {
      if (t <= 1) { glowS(x, y, 26 + t * 6, 0.11, 1, 0.8, 10); glowS(x, y, 10, 0.08, 0, 0.9); ring(x, y, 3, 16, 0.12, 1.4, 0, 0.8); sparks(x, y, 2, ang, 0.7, 120, 280, 0.13, 1.1, 0); return; }
      glowS(x, y, 30 + t * 5, 0.12, 1, 0.9, 14); glowS(x, y, 12 + t, 0.08, 0, 1);
      sparks(x, y, 2 + (t >> 1), ang, 0.9, 150, 400, 0.16, 1.3, 0);
      if (t >= 3) { sigil(x, y, 26 + t * 2, 0.2, 7, 0.9); palmSig = 0.2; }
      if (t >= 6) { ring(x, y, 6, 30, 0.16, 2.4, 0, 0.9); glowS(x, y, 50, 0.12, 2, 0.6); }
    }
    function chainArc(x1, y1, x2, y2, life) { arcs.push({ x1: x1, y1: y1, x2: x2, y2: y2, t: 0, life: life || 0.14 }); if (arcs.length > 60) arcs.shift(); }

    /* ---------------- BASIC ATTACK */
    function fireBasic() {
      var p = P(), ct = clamp((api.castTier ? api.castTier() : api.tier()) | 0, 0, 8), row = BT[ct];
      var tgt = nearest(p.x, p.y + CFG.bodyY, 900);
      var aim = tgt ? Math.atan2(tgt.y - (p.y + CFG.handY), tgt.x - p.x) : (p.lastMove || 0);
      p.face = aim; p.dir = Math.cos(aim) >= 0 ? 1 : -1; p.castT = 0.18;
      palm(PALM);
      var atk = api.atk(), dps = atk * (1.6 + 0.5 * ct);
      var nTot = row[1] + (ct >= 7 ? 4 : 0);
      var share = ct >= 5 ? 0.8 : 1;
      var dmg = dps / row[0] / nTot * share;
      muzzle(PALM.x, PALM.y, aim, ct);
      var n = row[1], tl = nearestN(p.x, p.y + CFG.bodyY, 650, ct >= 4 ? 3 : 1);
      for (var k = 0; k < n; k++) {
        var off = n === 1 ? 0 : (k / (n - 1) - 0.5) * row[4];
        if (ct <= 1 && n > 1) off += rnd(-0.05, 0.05);
        // fan: centre dart goes for the nearest, outer ones curve in onto the next-nearest
        var tk = tl.length ? tl[Math.min(tl.length - 1, Math.abs(k - (n >> 1)) >> (n > 3 ? 0 : 1))] : tgt;
        spawnBasic(ct, row, PALM.x, PALM.y, aim + off, dmg, ct >= 3 ? tk : tgt, k);
      }
      if (ct >= 7) { // shoulder sigils fire with him
        shoulderKick = 1;
        for (var s = -1; s <= 1; s += 2) {
          var sx = p.x + s * CFG.shoulderX, sy = p.y + CFG.shoulderY;
          var a2 = tgt ? Math.atan2(tgt.y - sy, tgt.x - sx) : aim;
          glow(sx, sy, 40, 0.12, 1, 0.9, 16); ring(sx, sy, 8, 26, 0.15, 2, 0, 0.8);
          for (var j = 0; j < 2; j++) spawnBasic(ct, row, sx, sy, a2 + s * (0.5 + j * 0.35), dmg, tgt, j);
        }
      }
      var as = ASP();
      if (as.fifth && (castN + 1) % 5 === 0) {
        var hv = spawnBasic(ct, row, PALM.x, PALM.y, aim, atk * 1.6, tgt, 0);
        if (hv) { hv.heavy = 1; hv.r *= 1.8; hv.pierce = 0; hv.spl = 0; hv.fx = 2; }
        ring(PALM.x, PALM.y, 6, 40, 0.2, 2.4, 0, 0.9);
      }
      if (as.twin && !twinning && Math.random() < 0.25) timers.push({ t: 0.08, f: function () { twinning = 1; try { fireBasic(); } finally { twinning = 0; } } });
      sfx(ct >= 6 ? 'lancet' : 'mote', 0.07);
      castPulse = 1; castHold = 0.42; castAim = aim; castN++;
      // every cast stamps a quick ring and a fleck of light at the hand, so even one dart feels like a spell
      ring(PALM.x + Math.cos(aim) * 6, PALM.y + Math.sin(aim) * 4, 4, 18 + ct * 2, 0.18, 1.4, 0, 0.5);
      if (castN % 3 === 0) sparks(PALM.x, PALM.y, 2, aim, 0.9, 40, 110, 0.25, 1.1, 0);
    }
    function spawnBasic(ct, row, x, y, a, dmg, tgt, k) {
      var spd = row[2] * rnd(0.95, 1.05);
      var o = nj(row[3], x, y, Math.cos(a) * spd, Math.sin(a) * spd); if (!o) return;
      o.life = row[7]; o.dmg = dmg; o.home = row[5]; o.pierce = row[6]; o.tgt = tgt; o.src = 1;
      o.fx = ct <= 1 ? 0 : ct >= 6 ? 2 : 1;
      if (ct <= 1) { o.wob = ct === 0 ? 1.6 : 1.2; o.dim = ct === 0 ? 0.55 : 0.7; o.homeDelay = 0.15; }
      if (ct === 2) o.homeDelay = 0.06;
      if (ct >= 4) { o.homeDelay = 0.09; o.home = row[5] * 0.8; }
      if (ct >= 5) o.flags |= F_SHATTER;
      if (ct >= 6) { o.flags |= F_BURST; o.acc = 900; o.max = spd * 1.35; }
      if (ct >= 8) o.flags |= F_CHAIN;
      if (ct >= 3 && !tgt) o.retarget = 1;
      var as = ASP();
      if (as.bounce) { o.pierce += 2; o.bnc = 1; o.retarget = 1; if (!o.home) o.home = 6; }
      o.spl = as.split ? 1 : 0; o.heavy = 0;
      return o;
    }
    function ASP() { return (api.asp && api.asp()) || NOASP; }
    var NOASP = {}, twinning = 0;
    // a ring of bolts in every direction (Echo aspect)
    function echoRing() {
      if (dead) return;
      var p = P(), ct = clamp((api.castTier ? api.castTier() : api.tier()) | 0, 0, 8), row = BT[ct], dmg = api.atk() * 0.55;
      ring(p.x, p.y + CFG.handY, 12, 120, 0.4, 3, 0, 0.9); glow(p.x, p.y + CFG.handY, 90, 0.25, 1, 0.7);
      for (var k = 0; k < 8; k++) { var a = k / 8 * TAU, o = spawnBasic(ct, row, p.x, p.y + CFG.handY, a, dmg, null, k); if (o) { o.retarget = 1; o.homeDelay = 0.12; if (!o.home) o.home = 6; } }
      sfx('orb', 0.05);
    }

    /* ---------------- projectile update */
    function updJ(dt) {
      var bw = api.bounds.w, bh = api.bounds.h;
      for (var n = actJ.length - 1; n >= 0; n--) {
        var o = actJ[n], kill = false;
        o.age += dt;
        if (o.hang > 0) { // volley dart hanging in a ring
          var ht = o.age, r = o.rad * eOut3(Math.min(1, ht / 0.16));
          o.ang += (0.9 + 2.5 * Math.max(0, 1 - ht / 0.2)) * dt;
          o.x = o.ax + Math.cos(o.ang) * r; o.y = o.ay + Math.sin(o.ang) * r;
          o.vx = Math.cos(o.ang); o.vy = Math.sin(o.ang);
          pushTrail(o);
          if (o.age >= o.hang) releaseVolley(o);
          continue;
        }
        if (o.flags & F_STAR) {
          o.x += o.vx * dt; o.y += o.vy * dt; pushTrail(o);
          if (o.age >= o.life) { starImpact(o); kill = true; }
          if (kill) { freeJ.push(o); actJ[n] = actJ[actJ.length - 1]; actJ.pop(); }
          continue;
        }
        if (o.age >= o.life) kill = true;
        else {
          if (o.acc) { o.spd = Math.min(o.max, o.spd + o.acc * dt); }
          if (o.home && o.age >= o.homeDelay) {
            if (!alive(o.tgt)) o.tgt = (o.retarget || o.src !== 1) ? nearest(o.x, o.y, o.src === 4 ? 2000 : 520, null) : null;
            if (o.tgt) {
              var dx = o.tgt.x - o.x, dy = (o.tgt.y - o.tgt.r * 0.6) - o.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
              // steer harder when close so fast bolts don't orbit their target
              var close = d < 200 ? 1 + (200 - d) / 45 : 1;
              var k = Math.min(1, o.home * close * dt * (o.src === 4 ? Math.min(1, (o.age - o.homeDelay) * 4) : 1));
              o.vx += (dx / d * o.spd - o.vx) * k; o.vy += (dy / d * o.spd - o.vy) * k;
            }
          }
          if (o.wob) { // T0/T1: meandering, wasp-like
            var wa = Math.sin(o.age * 9 + o.ph) * o.wob * dt, c = Math.cos(wa), s = Math.sin(wa);
            var nx = o.vx * c - o.vy * s; o.vy = o.vx * s + o.vy * c; o.vx = nx;
          }
          var sp = Math.sqrt(o.vx * o.vx + o.vy * o.vy) || 1;
          o.vx = o.vx / sp * o.spd; o.vy = o.vy / sp * o.spd;
          o.x += o.vx * dt; o.y += o.vy * dt;
          pushTrail(o);
          if (o.x < -120 || o.y < -160 || o.x > bw + 120 || o.y > bh + 120) kill = true;
          else if (!(o.flags & F_NOHIT)) kill = collide(o);
        }
        if (kill) {
          if (o.age >= o.life && o.src !== 0 && inView(o.x, o.y, 40)) glow(o.x, o.y, 16, 0.15, 1, 0.5 * o.dim);
          freeJ.push(o); actJ[n] = actJ[actJ.length - 1]; actJ.pop();
        }
      }
    }
    function collide(o) {
      var hr = o.r;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var dx = e.x - o.x, dy = (e.y - e.r * 0.6) - o.y, rr = e.r + hr;
        if (dx * dx + dy * dy > rr * rr) continue;
        if (o.hits.length && o.hits.indexOf(e) >= 0) continue;
        onHit(o, e);
        if (o.pierce <= 0) return true;
        o.pierce--; o.hits.push(e);
        if (o.bnc) { var nb = null, bd = 420 * 420; for (var q = 0; q < enemies.length; q++) { var f = enemies[q]; if (f.hp <= 0 || o.hits.indexOf(f) >= 0) continue; var ddx = f.x - o.x, ddy = f.y - o.y, dd = ddx * ddx + ddy * ddy; if (dd < bd) { bd = dd; nb = f; } }
          if (nb) { o.tgt = nb; var ba = Math.atan2(nb.y - nb.r * 0.6 - o.y, nb.x - o.x); o.vx = Math.cos(ba) * o.spd; o.vy = Math.sin(ba) * o.spd; o.age = Math.min(o.age, o.life * 0.4); } else o.pierce = 0;
          continue; }
        if (o.src === 4 || o.src === 2) o.tgt = null;
        else if (o.tgt === e) o.tgt = null;
      }
      return false;
    }
    var fxSeen = new WeakMap();
    function onHit(o, e) {
      var ang = Math.atan2(o.vy, o.vx), cr = roll(o.dmg * (o.src === 4 ? (e.boss ? 0.5 : e.elite ? 0.6 : 1) : 1)), // Unmeasured Sky bolts do half to bosses: it should not delete one by itself
          kb = o.fx >= 2 ? 22 : o.fx === 0 ? 4 : 12;
      hitE(e, cr[0], cr[1], Math.cos(ang) * kb, Math.sin(ang) * kb);
      var hx = o.x, hy = o.y, lf = fxSeen.get(e);
      if (lf !== undefined && clock - lf < 0.09) { glow(hx, hy, 30, 0.1, 1, 0.7, 12); sparks(hx, hy, 2, ang, 1.2, 150, 380, 0.25, 1.4, 400); }
      else { fxSeen.set(e, clock); impactFx(hx, hy, ang, o.src === 4 ? 3 : o.fx, true); }
      if (o.fx === 2) { if (cr[1]) { shake(0.12); hitstop(0.035); } else shake(0.05); }
      if (o.heavy) {
        ring(hx, hy, 10, 96, 0.35, 3, 0, 1); glow(hx, hy, 110, 0.2, 1, 0.8); shake(0.14); hitstop(0.03);
        for (var hk = 0; hk < enemies.length; hk++) { var he = enemies[hk]; if (he === e || he.hp <= 0) continue; var hdx = he.x - hx, hdy = he.y - hy; if (hdx * hdx + hdy * hdy < (96 + he.r) * (96 + he.r)) hitE(he, o.dmg * 0.7, false, hdx * 0.3, hdy * 0.3); }
      }
      if (o.spl && o.src === 1) {
        o.spl = 0;
        for (var sk = -1; sk <= 1; sk += 2) {
          var sa = ang + sk * 0.7, sv = o.spd * 0.85, so = nj(3, hx, hy, Math.cos(sa) * sv, Math.sin(sa) * sv); if (!so) break;
          so.life = 0.6; so.dmg = o.dmg * 0.45; so.src = 3; so.fx = 0; so.home = 7; so.homeDelay = 0.06; so.retarget = 1; so.hits.push(e); so.tgt = nearest(hx, hy, 380, e);
        }
      }
      if (o.flags & F_SHATTER) {
        for (var s = 0; s < 3; s++) {
          var a = ang + (s - 1) * 0.65 + rnd(-0.15, 0.15), v = rnd(520, 700);
          var sh = nj(3, hx, hy, Math.cos(a) * v, Math.sin(a) * v); if (!sh) break;
          sh.life = 0.32; sh.dmg = o.dmg * 0.15; sh.src = 3; sh.fx = 0; sh.hits.push(e);
        }
      }
      if (o.flags & F_BURST) {
        for (var k = 0; k < enemies.length; k++) {
          var f = enemies[k]; if (f === e || f.hp <= 0) continue;
          var dx = f.x - hx, dy = f.y - hy; if (dx * dx + dy * dy < (46 + f.r) * (46 + f.r)) hitE(f, o.dmg * 0.3, false, dx * 0.2, dy * 0.2);
        }
      }
      if (o.flags & F_CHAIN) {
        var last = e, lx = hx, ly = hy;
        for (var c = 0; c < 2; c++) {
          var nx = nearest(last.x, last.y, 170, last); if (!nx || nx === e) break;
          var ty = nx.y - nx.r * 0.6;
          chainArc(lx, ly, nx.x, ty, 0.16);
          glow(nx.x, ty, 30, 0.12, 1, 0.9); sparks(nx.x, ty, 2, Math.random() * TAU, TAU, 80, 220, 0.2, 1.2, 200);
          hitE(nx, o.dmg * 0.3, false, 0, 0);
          last = nx; lx = nx.x; ly = ty;
        }
      }
    }

    /* ---------------- UNDERTOW (slot 'skip')
       A knot of spinning bolts thrown into the thickest crowd. For a moment it drags everything nearby
       into its centre and grinds it, then lets go all at once: a hard burst, and homing darts after
       whatever is still standing. Bosses only lean into it. */
    var tow = null;
    function towSpot() {
      var p = P(), best = null, bn = 0;
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i]; if (!alive(e)) continue;
        var dx = e.x - p.x, dy = e.y - p.y; if (dx * dx + dy * dy > 520 * 520) continue;
        var n = 0;
        for (var j = 0; j < enemies.length; j++) { var f = enemies[j]; if (!alive(f)) continue; var ex = f.x - e.x, ey = f.y - e.y; if (ex * ex + ey * ey < 150 * 150) n++; }
        if (n > bn) { bn = n; best = e; }
      }
      if (best) return { x: best.x, y: best.y };
      var a = p.lastMove || 0;
      return { x: clamp(p.x + Math.cos(a) * 200, 30, api.bounds.w - 30), y: clamp(p.y + Math.sin(a) * 200, 30, api.bounds.h - 30) };
    }
    function doSkip() {
      var p = P(), at = towSpot(), lv = lvMul('skip'), atk = api.atk();
      var hx = p.x, hy = p.y + CFG.handY, aim = Math.atan2(at.y - hy, at.x - hx);
      p.face = aim; p.dir = Math.cos(aim) >= 0 ? 1 : -1; p.castT = 0.18; castAim = aim; castPulse = 1; castHold = 0.3;
      if (tow) towBurst(); // a second throw while one is still pulling sets the first one off early
      tow = { x: at.x, y: at.y, t: 0, dur: 1.15, R: 175 + tierNow() * 4, tick: 0, rot: 0,
        grind: atk * 0.25 * lv, burst: atk * 2.3 * lv, darts: 6 + Math.min(4, tierNow() >> 1) };
      line(hx, hy, at.x, at.y + CFG.bodyY * 0.4, 0.18, 6, 0.8);
      glow(hx, hy, 40, 0.15, 1, 0.9, 16);
      decal(1, at.x, at.y, tow.R * 1.1, tow.dur + 0.25, Math.random() * TAU, 0.9);
      sigil(at.x, at.y + CFG.bodyY * 0.4, 70, tow.dur, 6, 0.85);
      sa('vort', at.x, at.y + CFG.bodyY * 0.4, { l: tow.dur, sc: 1.05, sy: 0.6, vr: -5, f0: 2, fi: 0.15, fo: 0.25, a: 0.36 });
      ring(at.x, at.y + CFG.bodyY * 0.4, tow.R, 20, 0.5, 2.5, 0, 0.9);
      sfx('volley', 0.08);
    }
    function updTow(dt) {
      var o = tow; o.t += dt; o.rot += dt * 9; o.tick -= dt;
      var cy = o.y + CFG.bodyY * 0.4;
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i]; if (!alive(e)) continue;
        var dx = o.x - e.x, dy = o.y - e.y, d = Math.sqrt(dx * dx + dy * dy); if (d > o.R || d < 6) continue;
        var pull = (e.boss ? 0.25 : 1) * (e.brace ? 0.5 : 1) * (200 + (o.R - d) * 2.2) * dt, k = Math.min(pull, d - 6) / d;
        e.x = clamp(e.x + dx * k, 20, api.bounds.w - 20); e.y = clamp(e.y + dy * k, 20, api.bounds.h - 20);
        if (o.tick <= 0) hitE(e, o.grind, false, 0, 0);
      }
      if (o.tick <= 0) { o.tick = 0.22; sparks(o.x, cy, 3, Math.random() * TAU, TAU, 90, 260, 0.25, 1.2, 0); }
      if (o.t >= o.dur) towBurst();
    }
    function towBurst() {
      var o = tow; if (!o) return; tow = null;
      var cy = o.y + CFG.bodyY * 0.4, R2 = 150 * 150, hit = 0;
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i]; if (!alive(e)) continue;
        var dx = e.x - o.x, dy = e.y - o.y, d2 = dx * dx + dy * dy; if (d2 > R2) continue;
        var d = Math.sqrt(d2) || 1;
        hitE(e, o.burst, Math.random() < 0.3, dx / d * 220, dy / d * 220, 0.3); hit++;
      }
      glow(o.x, cy, 190, 0.35, 3, 0.9, 60); ring(o.x, cy, 10, 160, 0.35, 4, 0, 1);
      tex(o.x, cy, 'scorch_01', '#3f9fd8', 80, 260, 0.4, 0.6); tex(o.x, cy, 'spark_02', '#bff3ff', 160, 210, 0.26, 0.85); tex(o.x, cy, 'star_08', '#ffffff', 120, 60, 0.2, 0.9, 0); ring(o.x, cy, 10, 110, 0.45, 2, 1, 0.8, 0.06);
      sigil(o.x, cy, 150, 0.45, -4, 0.8);
      sa('shock', o.x, cy, { l: 0.5, sc: 1.3, sy: 0.6, f0: 3, a: 0.6 }); sa('zap', o.x, cy - 10, { l: 0.38, sc: 0.9, f0: 2, a: 0.6 }); sa('crack', o.x, o.y, { l: 0.6, sc: 1.1, sy: 0.6, a: 0.7 }); decal(0, o.x, o.y, 120, 1.6, Math.random() * TAU, 0.7);
      for (var k = 0; k < 18; k++) sparks(o.x, cy, 1, Math.random() * TAU, 0.3, 200, 520, 0.35, 1.4, 0);
      var base = Math.random() * TAU;
      for (var m = 0; m < o.darts; m++) {
        var aa = base + m / o.darts * TAU, v = 360;
        var b = nj(1, o.x, cy, Math.cos(aa) * v, Math.sin(aa) * v); if (!b) break;
        b.life = 1.2; b.dmg = o.burst * 0.25; b.home = 9; b.homeDelay = 0.1; b.src = 2; b.acc = 2200; b.max = 1250; b.fx = 1; b.retarget = 1;
      }
      if (hit) { hitstop(0.05); scr.spd = Math.max(scr.spd, 0.12); }
      sfx('snap', 0.05);
    }

    /* ---------------- VOLLEY */
    function doVolley() {
      var p = P(), t = tierNow(), n = clamp(12 + (t - 2) * 2, 12, 24), ax = p.x, ay = p.y + CFG.bodyY;
      var dmg = api.atk() * 0.7 * lvMul('volley'), rot = Math.random() * TAU;
      volleyCount.clear();
      for (var k = 0; k < n; k++) {
        var a = rot + k / n * TAU;
        var o = nj(1, ax, ay, Math.cos(a), Math.sin(a)); if (!o) break;
        o.hang = 0.42 + k * (0.16 / n); o.ax = ax; o.ay = ay; o.ang = a; o.rad = 78 + (k % 2) * 10;
        o.dmg = dmg; o.src = 2; o.fx = 1; o.life = 9; o.home = 0; o.pierce = 0;
      }
      glow(ax, ay, 150, 0.3, 3, 0.8, 60); ring(ax, ay, 10, 95, 0.3, 3, 0, 1); ring(ax, ay, 10, 70, 0.4, 1.5, 1, 0.8, 0.05);
      sigil(ax, ay, 190, 0.75, 1.8, 0.55);
      decal(1, ax, ay - CFG.bodyY, 150, 0.9, rot, 0.9);
      p.castT = 0.18;
      sfx('volley', 0.1);
    }
    var volleyTargets = [], volleyStamp = -1, volleyCount = new Map();
    function releaseVolley(o) {
      if (volleyStamp !== frame) { // sort enemies by distance once per frame
        volleyStamp = frame; volleyTargets.length = 0;
        for (var k = 0; k < enemies.length; k++) if (enemies[k].hp > 0) volleyTargets.push(enemies[k]);
        var ax = o.ax, ay = o.ay;
        volleyTargets.sort(function (a, b) { return ((a.x - ax) * (a.x - ax) + (a.y - ay) * (a.y - ay)) - ((b.x - ax) * (b.x - ax) + (b.y - ay) * (b.y - ay)); });
        if (volleyTargets.length > 10) volleyTargets.length = 10;
      }
      var tg = null;
      if (volleyTargets.length) {
        // nearest of the close targets to this dart, round-robin flavoured
        var best = 1e18;
        for (var j = 0; j < volleyTargets.length; j++) {
          var e = volleyTargets[j], dx = e.x - o.x, dy = e.y - o.y, d = dx * dx + dy * dy + (e._vc || 0) * 9000 + j * 2000;
          if (d < best) { best = d; tg = e; }
        }
        if (tg) volleyCount.set(tg, (volleyCount.get(tg) || 0) + 1);
      }
      var a = tg ? Math.atan2(tg.y - tg.r * 0.6 - o.y, tg.x - o.x) : o.ang;
      o.hang = 0; o.age = 0; o.life = 1.2; o.tgt = tg; o.home = 16; o.homeDelay = 0;
      o.spd = 500; o.acc = 5200; o.max = 1700; o.vx = Math.cos(a) * 500; o.vy = Math.sin(a) * 500;
      glow(o.x, o.y, 34, 0.12, 1, 1, 10);
      if (Math.random() < 0.5) sparks(o.x, o.y, 1, a + Math.PI, 0.8, 100, 220, 0.2, 1.2, 0);
      sfx('snap', 0.08);
    }

    /* ---------------- NEEDLE */
    function doNeedle() {
      needle = { t: 0, dur: 0.45, a: P().face || 0, fired: false };
      sfx('charge', 0.2);
    }
    function needleAim() {
      var p = P(), tg = nearest(p.x, p.y, 1400, null);
      return tg ? Math.atan2(tg.y - tg.r * 0.6 - (p.y + CFG.handY), tg.x - p.x) : (p.face || 0);
    }
    function updNeedle(dt) {
      var p = P(), N = needle;
      N.t += dt;
      if (!N.fired) {
        N.a = needleAim(); p.face = N.a; p.dir = Math.cos(N.a) >= 0 ? 1 : -1; p.castT = 0.18;
        palm(PALM);
        var f = Math.min(1, N.t / N.dur);
        var cnt = Math.round((2 + f * 5) * (0.4 + 0.6 * Q));
        for (var k = 0; k < cnt; k++) converge(PALM.x, PALM.y, rnd(50, 130), rnd(0.16, 0.26));
        scr.dimT = 0.28; scr.spd = Math.max(scr.spd, 0.5 * f); toScreen(PALM.x, PALM.y); scr.vig = Math.max(scr.vig, f * 0.6);
        if (N.t >= N.dur) fireNeedle(N);
      } else {
        if (!N.det && N.t >= 0.5) detonateNeedle(N);
        if (N.t >= 0.95) needle = null;
      }
    }
    function fireNeedle(N) {
      var p = P(); N.fired = true; N.t = 0;
      palm(PALM);
      var a = N.a, ca = Math.cos(a), sa = Math.sin(a), x0 = PALM.x, y0 = PALM.y;
      // length to arena edge
      var L = 2400, bw = api.bounds.w, bh = api.bounds.h;
      if (ca > 1e-4) L = Math.min(L, (bw - x0) / ca); else if (ca < -1e-4) L = Math.min(L, -x0 / ca);
      if (sa > 1e-4) L = Math.min(L, (bh - y0) / sa); else if (sa < -1e-4) L = Math.min(L, -y0 / sa);
      L = Math.max(L, 200) + 60;
      var x1 = x0 + ca * L, y1 = y0 + sa * L;
      N.x0 = x0; N.y0 = y0; N.x1 = x1; N.y1 = y1; N.L = L; N.det = false;
      var mul = lvMul('needle'), dmg = api.atk() * 4.5 * mul, hit = 0;
      N.dmg2 = api.atk() * 1.5 * mul;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var ex = e.x - x0, ey = (e.y - e.r * 0.6) - y0, along = ex * ca + ey * sa;
        if (along < -e.r || along > L) continue;
        var perp = Math.abs(-ex * sa + ey * ca);
        if (perp > e.r + 18) continue;
        var cr = roll(dmg); hitE(e, cr[0], cr[1], ca * 46, sa * 46, 0.3); hit++;
        var hx = x0 + ca * along, hy = y0 + sa * along;
        impactFx(hx, hy, a, 2, false);
        sparks(hx, hy, 8, a, 0.5, 400, 900, 0.35, 2, 200);
      }
      beams.push({ x0: x0, y0: y0, x1: x1, y1: y1, a: a, t: 0, life: 0.95, L: L });
      // muzzle
      glow(x0, y0, 170, 0.3, 3, 1, 60); glow(x0, y0, 120, 0.35, 2, 0.7, 200); glow(x0, y0, 40, 0.2, 0, 1);
      ring(x0, y0, 10, 90, 0.35, 4, 0, 1); ring(x0, y0, 8, 60, 0.3, 2, 1, 1, 0.05);
      sigil(x0, y0, 90, 0.4, -8, 1);
      sparks(x0, y0, 14, a, 0.7, 300, 1000, 0.35, 2, 0);
      sparks(x0, y0, 6, a + Math.PI, 1.4, 100, 300, 0.3, 1.5, 200);
      for (var s = 60; s < L; s += 90) decal(0, x0 + ca * s, y0 + sa * s - CFG.handY, 40, 2.6, 0, 0.55);
      screenFlash(0.16, 0.14, false); scr.spd = 1; toScreen(x0, y0); scr.dimT = 0;
      shake(0.55); hitstop(0.06);
      sfx('lance', 0.1);
      p.castT = 0.18;
    }
    function detonateNeedle(N) {
      N.det = true;
      var ca = Math.cos(N.a), sa = Math.sin(N.a), x0 = N.x0, y0 = N.y0, L = N.L;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var ex = e.x - x0, ey = (e.y - e.r * 0.6) - y0, along = ex * ca + ey * sa;
        if (along < -e.r || along > L) continue;
        var perp = -ex * sa + ey * ca;
        if (Math.abs(perp) > e.r + 50) continue;
        hitE(e, N.dmg2, false, -sa * (perp > 0 ? -30 : 30), ca * (perp > 0 ? 30 : -30), 0.2);
      }
      var step = 80, n = 0;
      for (var s = 40; s < L; s += step, n++) {
        (function (s, d) {
          timers.push({ t: d, f: function () {
            var x = x0 + ca * s, y = y0 + sa * s;
            if (!inView(x, y, 100)) return;
            glow(x, y, 110, 0.26, 1, 0.9, 40); glow(x, y, 80, 0.3, 2, 0.5, 130); glow(x, y, 30, 0.14, 0, 1);
            ring(x, y, 8, 56, 0.3, 3, 0, 0.9);
            sparks(x, y, 5, -Math.PI / 2, 2.6, 160, 480, 0.4, 1.6, 700);
          } });
        })(s, n * 0.018);
      }
      shake(0.4); sfx('explode', 0.1);
    }

    /* ---------------- HALO */
    function doHalo() {
      var t = tierNow();
      halo = { t: 0, dur: 8, n: clamp(6 + (t - 4), 6, 10), rot: 0, fire: 0, pulse: [], dmg: api.atk() * 0.5 * lvMul('halo') };
      for (var k = 0; k < 10; k++) halo.pulse.push(0);
      var p = P(), y = p.y + CFG.bodyY;
      glow(p.x, y, 160, 0.35, 3, 0.8, 50); ring(p.x, y, 90, 46, 0.35, 3, 0, 1); ring(p.x, y, 10, 110, 0.4, 2, 1, 0.8);
      for (k = 0; k < 18; k++) converge(p.x, y, rnd(80, 150), rnd(0.2, 0.32));
      sfx('halo', 0.1);
    }
    function haloPos(k, out) {
      var p = P(), a = halo.rot + k / halo.n * TAU, intro = eBack(Math.min(1, halo.t / 0.35)), out2 = halo.t > halo.dur - 0.3 ? 1 + (halo.t - (halo.dur - 0.3)) * 3 : 1;
      var r = 54 * intro * out2;
      out.x = p.x + Math.cos(a) * r; out.y = p.y + CFG.bodyY - 6 + Math.sin(a) * r * 0.55 + Math.sin(halo.t * 3 + k) * 2;
      return out;
    }
    var HP = { x: 0, y: 0 };
    function updHalo(dt) {
      var H = halo; H.t += dt; H.rot += dt * 2.4;
      for (var k = 0; k < H.n; k++) H.pulse[k] = Math.max(0, H.pulse[k] - dt * 4);
      // eat bullets
      for (var b = 0; b < bullets.length; b++) {
        var bl = bullets[b]; if (!bl || bl.l <= 0) continue;
        for (k = 0; k < H.n; k++) {
          haloPos(k, HP);
          var dx = bl.x - HP.x, dy = bl.y - HP.y, rr = 15 + (bl.r || 5);
          if (dx * dx + dy * dy < rr * rr) {
            bl.l = 0; H.pulse[k] = 1;
            glow(bl.x, bl.y, 40, 0.15, 1, 1, 10); ring(bl.x, bl.y, 4, 22, 0.18, 2, 1, 0.9); sa('cring', bl.x, bl.y, { l: 0.22, sc: 0.3, f0: 1, a: 0.5 });
            sparks(bl.x, bl.y, 4, Math.atan2(dy, dx), 2, 80, 260, 0.25, 1.3, 200);
            sfx('eat', 0.05);
            break;
          }
        }
      }
      // auto fire ~2.6 shots/s
      H.fire -= dt;
      if (H.fire <= 0 && H.t > 0.3) {
        var p = P(), tg = nearest(p.x, p.y, 440, null);
        if (tg) {
          H.fire = 0.38;
          var bk = 0, bd = 1e18, ty = tg.y - tg.r * 0.6;
          for (k = 0; k < H.n; k++) { haloPos(k, HP); var d = (HP.x - tg.x) * (HP.x - tg.x) + (HP.y - ty) * (HP.y - ty); if (d < bd && H.pulse[k] < 0.3) { bd = d; bk = k; } }
          haloPos(bk, HP); H.pulse[bk] = 1;
          var a = Math.atan2(ty - HP.y, tg.x - HP.x) + rnd(-0.6, 0.6);
          var o = nj(1, HP.x, HP.y, Math.cos(a) * 520, Math.sin(a) * 520);
          if (o) { o.dmg = H.dmg; o.home = 12; o.tgt = tg; o.src = 2; o.fx = 1; o.life = 1; o.acc = 2400; o.max = 1300; }
          glow(HP.x, HP.y, 40, 0.12, 1, 1, 14);
          sfx('mote', 0.08);
        } else H.fire = 0.1;
      }
      if (H.t >= H.dur) {
        for (k = 0; k < H.n; k++) { haloPos(k, HP); glow(HP.x, HP.y, 50, 0.25, 1, 1, 10); sparks(HP.x, HP.y, 3, Math.random() * TAU, TAU, 80, 200, 0.35, 1.3, 100); sa('zap', HP.x, HP.y, { l: 0.3, sc: 0.35, f0: 2, a: 0.55 }); }
        halo = null;
      }
    }

    /* ---------------- STARFALL */
    function clusterCenter(out) {
      var p = P(), best = -1e9, bx = p.x + Math.cos(p.face || 0) * 200, by = p.y + Math.sin(p.face || 0) * 200;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var pdx = e.x - p.x, pdy = e.y - p.y; if (pdx * pdx + pdy * pdy > 750 * 750) continue;
        var cnt = 0, sx = 0, sy = 0;
        for (var j = 0; j < enemies.length; j++) {
          var f = enemies[j]; if (f.hp <= 0) continue;
          var dx = f.x - e.x, dy = f.y - e.y; if (dx * dx + dy * dy < 170 * 170) { cnt++; sx += f.x; sy += f.y; }
        }
        var sc = cnt - Math.sqrt(pdx * pdx + pdy * pdy) / 900;
        if (sc > best) { best = sc; bx = sx / cnt; by = sy / cnt; }
      }
      out.x = bx; out.y = by; return out;
    }
    function doStarfall() {
      var c = clusterCenter({ x: 0, y: 0 });
      star = { t: 0, dur: 3, x: c.x, y: c.y, total: 40, n: 0, re: 0.4, dmg: api.atk() * 0.9 * lvMul('starfall'), R: 210, rot: Math.random() * TAU };
      var p = P();
      glow(p.x, p.y + CFG.handY - 20, 90, 0.3, 1, 1, 30); ring(p.x, p.y + CFG.handY - 20, 6, 60, 0.3, 2.5, 0, 1);
      sparks(p.x, p.y + CFG.handY, 10, -Math.PI / 2, 0.5, 400, 900, 0.4, 1.6, -200);
      p.castT = 0.18; p.face = -Math.PI / 2;
      sfx('volley', 0.1);
    }
    function updStar(dt) {
      var S = star; S.t += dt; S.re -= dt; S.rot += dt * 0.5;
      if (S.re <= 0) { S.re = 0.4; var c = clusterCenter(HP); S.x += (c.x - S.x) * 0.35; S.y += (c.y - S.y) * 0.35; }
      var want = Math.min(S.total, Math.floor((S.t - 0.15) / (S.dur - 0.4) * S.total) + 1);
      while (S.n < want && S.t > 0.15) { S.n++; spawnStar(S); }
      if (S.t >= S.dur + 0.4) star = null;
    }
    function spawnStar(S) {
      var gx, gy, pick = null;
      if (Math.random() < 0.55) {
        var cands = 0;
        for (var k = 0; k < enemies.length; k++) { var e = enemies[k]; if (e.hp <= 0) continue; var dx = e.x - S.x, dy = e.y - S.y; if (dx * dx + dy * dy < S.R * S.R) { cands++; if (Math.random() < 1 / cands) pick = e; } }
      }
      if (pick) { gx = pick.x + rnd(-14, 14); gy = pick.y + rnd(-10, 10); }
      else { var a = Math.random() * TAU, r = Math.sqrt(Math.random()) * S.R; gx = S.x + Math.cos(a) * r; gy = S.y + Math.sin(a) * r * 0.8; }
      var tt = 0.34, sx = gx - 170, sy = gy - 640;
      var o = nj(5, sx, sy, (gx - sx) / tt, (gy - sy) / tt); if (!o) return;
      o.flags = F_STAR | F_NOHIT; o.life = tt; o.gx = gx; o.gy = gy; o.dmg = S.dmg; o.src = 5;
      decal(2, gx, gy, 46, tt + 0.05, Math.random() * TAU, 1);
    }
    function starImpact(o) {
      var x = o.gx, y = o.gy, R = 58;
      for (var k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var dx = e.x - x, dy = e.y - y; if (dx * dx + dy * dy > (R + e.r) * (R + e.r)) continue;
        var d = Math.sqrt(dx * dx + dy * dy) || 1, cr = roll(o.dmg);
        hitE(e, cr[0], cr[1], dx / d * 26, dy / d * 26, 0.1);
      }
      decal(0, x, y, 64, 2.5, 0, 0.8);
      decal(1, x, y, 70, 0.45, Math.random() * TAU, 0.8);
      sa('zap', x, y - 14, { l: 0.3, sc: 0.55, f0: 2, a: 0.6, rot: Math.random() * TAU }); sa('crack', x, y, { l: 0.55, sc: 0.6, sy: 0.6, a: 0.65 }); sa('cring', x, y, { l: 0.3, sc: 0.6, sy: 0.6, f0: 1, a: 0.45 });
      if (inView(x, y, 120)) {
        glow(x, y - 6, 120, 0.24, 1, 1, 40); glow(x, y - 6, 90, 0.3, 2, 0.5, 150); glow(x, y - 6, 34, 0.14, 0, 1);
        ring(x, y, 8, 70, 0.32, 3, 0, 1); ring(x, y, 6, 44, 0.24, 2, 1, 0.9, 0.04);
        sparks(x, y - 4, 9, -Math.PI / 2, 2.4, 200, 560, 0.45, 1.8, 900);
        line(x, y - 4, x + 26, y - 110, 0.12, 6, 0.6);
        var ba = Math.atan2(640, 170) - Math.PI / 2, bl = tex(x + 85, y - 320, Math.random() < 0.5 ? 'spark_05' : 'spark_06', '#e8fbff', 150, 150, 0.16, 1, ba, 0); if (bl) bl.sy = 4.4;
        var bl2 = tex(x + 85, y - 320, 'spark_06', '#7fe6ff', 220, 220, 0.2, 0.6, ba, 0); if (bl2) bl2.sy = 3;
        tex(x, y - 6, 'scorch_03', '#3f9fd8', 40, 120, 0.3, 0.55); tex(x, y - 6, 'star_08', '#ffffff', 80, 40, 0.16, 0.9, 0); tex(x, y - 4, 'spark_02', '#bff3ff', 80, 100, 0.2, 0.8);
      }
      shake(0.12); sfx('star', 0.06);
    }

    /* ---------------- THOUSAND */
    var thouTargets = [], thouRR = 0;
    function doThousand() {
      var p = P();
      V = api.view() || V;
      var sigs = [], cols = 4, rows = 6, mx = V.w * 0.08, my = V.h * 0.07;
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        if (Math.random() < 0.12) continue;
        var x = V.x + mx + (c + 0.5 + rnd(-0.35, 0.35)) / cols * (V.w - 2 * mx);
        var y = V.y + my + (r + 0.5 + rnd(-0.35, 0.35)) / rows * (V.h - 2 * my);
        var dx = x - p.x, dy = y - (p.y + CFG.bodyY), d = Math.sqrt(dx * dx + dy * dy);
        sigs.push({ x: x, y: y, size: rnd(40, 70) * (V.w / 430), t0: 0.12 + d / 900 * 0.55 + rnd(0, 0.08), rot: Math.random() * TAU, vr: rnd(1.2, 2.4) * (Math.random() < 0.5 ? -1 : 1), kick: 0, open: false });
      }
      var M = 260;
      thou = { t: 0, sigs: sigs, M: M, fired: 0, dmg: api.atk() * 43 * lvMul('thousand') / M, fin: api.atk() * 12 * lvMul('thousand'), boom: false, slow: 0.3, si: 0 };
      api.slow(0.3, 3.6);
      scr.dimT = 0.62; scr.barsT = 1; scr.spd = 1; toScreen(p.x, p.y + CFG.bodyY); scr.vig = 1;
      var y = p.y + CFG.bodyY;
      glow(p.x, y, 220, 0.5, 3, 1, 60); ring(p.x, y, 20, 220, 0.5, 4, 0, 1); ring(p.x, y, 10, 140, 0.4, 2, 1, 0.9, 0.08);
      sigil(p.x, y, 120, 0.8, 4, 1);
      p.castT = 0.18;
      sfx('sigil', 0.2);
      thouRR = 0;
    }
    function updThou(dt) {
      var T = thou, p = P(); T.t += dt;
      scr.dimT = T.boom ? 0 : 0.62; scr.barsT = T.t < 3.1 ? 1 : 0; scr.vig = Math.max(scr.vig, T.boom ? 0 : 0.9);
      if (T.t < 0.7) { scr.spd = Math.max(scr.spd, 0.7); toScreen(p.x, p.y + CFG.bodyY); }
      p.castT = 0.18;
      for (var k = 0; k < T.sigs.length; k++) {
        var s = T.sigs[k]; s.rot += s.vr * dt; s.kick = Math.max(0, s.kick - dt * 5);
        if (!s.open && T.t >= s.t0) {
          s.open = true;
          if (inView(s.x, s.y, 60)) { glow(s.x, s.y, s.size * 2.2, 0.3, 1, 1, s.size * 0.6); ring(s.x, s.y, 4, s.size * 0.9, 0.3, 2.5, 0, 1); sa('cring', s.x, s.y, { l: 0.36, sc: s.size / 80, f1: 3, vr: s.vr, a: 0.6 }); }
          if ((k & 3) === 0) sfx('open', 0.06);
        }
      }
      // storm: 0.75 .. 2.65
      if (T.t > 0.75 && T.fired < T.M) {
        var want = Math.min(T.M, Math.floor((T.t - 0.75) / 1.9 * T.M));
        if (want > T.fired) refreshThouTargets();
        while (T.fired < want) { T.fired++; fireStorm(T); }
        sfx('mote', 0.05);
      }
      if (!T.boom && T.t >= 2.95) whiteOut(T);
      if (T.t >= 3.55) thou = null;
    }
    function refreshThouTargets() {
      thouTargets.length = 0;
      for (var k = 0; k < enemies.length; k++) if (enemies[k].hp > 0) thouTargets.push(enemies[k]);
    }
    function fireStorm(T) {
      var open = 0, s = null;
      for (var tries = 0; tries < T.sigs.length; tries++) { T.si = (T.si + 7) % T.sigs.length; if (T.sigs[T.si].open) { s = T.sigs[T.si]; break; } }
      if (!s) return;
      s.kick = 1;
      var tg = thouTargets.length ? thouTargets[(thouRR++) % thouTargets.length] : null;
      var a = tg ? Math.atan2(tg.y - s.y, tg.x - s.x) + rnd(-1.4, 1.4) : Math.random() * TAU, v = rnd(300, 460);
      var o = nj(4, s.x + rnd(-6, 6), s.y + rnd(-6, 6), Math.cos(a) * v, Math.sin(a) * v); if (!o) return;
      o.dmg = T.dmg; o.home = 11; o.homeDelay = 0.06; o.tgt = tg; o.src = 4; o.fx = 3; o.life = 1.6; o.acc = 3200; o.max = rnd(1300, 1600);
      if (tg) o.retarget = 1;
      open++;
    }
    function whiteOut(T) {
      T.boom = true;
      var p = P(), cx = p.x, cy = p.y + CFG.bodyY, n = 0;
      for (var k = 0; k < enemies.length; k++) if (enemies[k].hp > 0) n++;
      var each = n ? Math.max(T.fin / n, api.atk() * 0.5 * lvMul('thousand')) : 0;
      for (k = 0; k < enemies.length; k++) {
        var e = enemies[k]; if (e.hp <= 0) continue;
        var dx = e.x - cx, dy = e.y - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
        hitE(e, each * (e.boss ? 0.75 : e.elite ? 0.8 : 1), true, dx / d * 80, dy / d * 80, 0.6);
      }
      for (k = 0; k < T.sigs.length; k++) {
        var s = T.sigs[k]; if (!inView(s.x, s.y, 60)) continue;
        glow(s.x, s.y, s.size * 2.4, 0.35, 1, 1, s.size * 0.4);
        sparks(s.x, s.y, 4, Math.random() * TAU, TAU, 150, 420, 0.5, 1.6, 300);
        sa('zap', s.x, s.y, { l: 0.36, sc: s.size / 90, f0: 2, a: 0.5, rot: Math.random() * TAU });
      }
      sa('shock', cx, cy, { l: 0.7, sc: 2.6, sy: 0.6, f0: 3, a: 0.6 }); sa('blast', cx, cy, { l: 0.5, sc: 2, f0: 3, a: 0.45 }); sa('sig', cx, cy, { l: 0.95, sc: 2, sy: 0.55, f0: 2, vr: 1, a: 0.5, fi: 0.1 });
      T.sigs.length = 0;
      ring(cx, cy, 20, 900, 0.75, 14, 0, 0.9); ring(cx, cy, 10, 650, 0.6, 6, 1, 1, 0.06); ring(cx, cy, 10, 420, 0.5, 3, 2, 1, 0.12);
      glow(cx, cy, 400, 0.6, 3, 1, 900); glow(cx, cy, 200, 0.5, 2, 0.8, 600);
      sparks(cx, cy, 40, 0, TAU, 300, 1100, 0.8, 2.2, 300);
      decal(0, p.x, p.y, 260, 4, 0, 0.8); decal(1, p.x, p.y, 300, 1.4, Math.random() * TAU, 1);
      screenFlash(1, 0.7, true); scr.dim = 0; scr.dimT = 0;
      shake(1); hitstop(0.08);
      sfx('wave', 0.2); sfx('explode', 0.2);
    }

    /* ---------------- screen helpers */
    function toScreen(x, y) { scr.spdX = (x - V.x) / V.w; scr.spdY = (y - V.y) / V.h; }

    /* ================================================================ inst */
    var inst = {};
    inst.echo = echoRing;
    inst.update = function (dt, casting) {
      if (dead) return;
      if (!(dt > 0)) return;
      dt = Math.min(dt, 0.05);
      frame++;
      Q = clamp(api.quality ? +api.quality() : 1, 0, 1);
      capP = Math.max(90, Math.floor(500 * Q));
      // During Thousand the world is slowed; if the engine hands us slowed dt, play our storm in real time
      if (!thou) dtBase += (dt - dtBase) * 0.1;
      else if (dt < dtBase * (0.5 + 0.5 * thou.slow)) dt = Math.min(dt / thou.slow, 0.05);
      clock += dt;
      V = api.view() || V;
      enemies = api.enemies() || []; bullets = api.bullets ? api.bullets() || [] : [];
      live.clear(); for (var k = 0; k < enemies.length; k++) live.add(enemies[k]);
      shakeCd -= dt; stopCd -= dt;
      var cdr = api.cdRate ? api.cdRate() : 1; for (var id in cds) if (cds[id] > 0) cds[id] = Math.max(0, cds[id] - dt * cdr);
      // timers
      for (k = timers.length - 1; k >= 0; k--) { var tm = timers[k]; tm.t -= dt; if (tm.t <= 0) { timers.splice(k, 1); try { tm.f(); } catch (e) { } } }
      // basic attack
      if (casting && !inst.busy() && !(api.noBasic && api.noBasic())) {
        fireT -= dt;
        if (fireT <= 0) { var ct = clamp((api.castTier ? api.castTier() : api.tier()) | 0, 0, 8); fireBasic(); fireT += 1 / BT[ct][0] / (api.castMul ? api.castMul() : 1); if (fireT < 0) fireT = 0; }
      } else fireT = Math.max(0, fireT - dt);
      palmSig = Math.max(0, palmSig - dt); shoulderA += dt * 1.6; shoulderKick = Math.max(0, shoulderKick - dt * 5);
      castPulse = Math.max(0, castPulse - dt * 4.5); castHold = Math.max(0, castHold - dt); castRot += dt * (1.1 + castPulse * 7);
      if (needle) updNeedle(dt);
      if (tow) updTow(dt);
      if (halo) updHalo(dt);
      if (star) updStar(dt);
      if (thou) updThou(dt);
      updJ(dt);
      // particles
      for (k = actP.length - 1; k >= 0; k--) {
        var o = actP[k];
        if (o.delay > 0) { o.delay -= dt; continue; }
        o.t += dt;
        if (o.t >= o.life) { freeP.push(o); actP[k] = actP[actP.length - 1]; actP.pop(); continue; }
        if (o.type === 0) {
          var dr = Math.max(0, 1 - o.drag * dt); o.vx *= dr; o.vy = o.vy * dr + o.grav * dt; o.x += o.vx * dt; o.y += o.vy * dt;
        } else if (o.type === 3) o.rot += o.vr * dt;
      }
      for (k = actD.length - 1; k >= 0; k--) { var d = actD[k]; d.t += dt; if (d.t >= d.life) { freeD.push(d); actD.splice(k, 1); } }
      for (k = arcs.length - 1; k >= 0; k--) { arcs[k].t += dt; if (arcs[k].t >= arcs[k].life) arcs.splice(k, 1); }
      for (k = beams.length - 1; k >= 0; k--) { beams[k].t += dt; if (beams[k].t >= beams[k].life) beams.splice(k, 1); }
      // screen
      scr.flash = Math.max(0, scr.flash - dt);
      scr.dim += (scr.dimT - scr.dim) * Math.min(1, dt * (scr.dimT > scr.dim ? 8 : 3));
      if (!needle && !thou) scr.dimT = 0;
      scr.spd = Math.max(0, scr.spd - dt * 2.2);
      scr.vig = Math.max(0, scr.vig - dt * 1.5);
      scr.bars += (scr.barsT - scr.bars) * Math.min(1, dt * 7);
      if (!thou) scr.barsT = 0;
    };

    inst.use = function (id) {
      if (dead) return false;
      var s = BYID[id]; if (!s) return false;
      if (tierNow() < s.tier) return false;
      if (cds[id] > 0) return false;
      if (inst.busy()) return false;
      if ((id === 'halo' && halo) || (id === 'starfall' && star)) return false;
      V = api.view() || V;
      if (!enemies.length) { enemies = api.enemies() || []; live.clear(); for (var k = 0; k < enemies.length; k++) live.add(enemies[k]); }
      if (id === 'skip') doSkip();
      else if (id === 'volley') doVolley();
      else if (id === 'needle') doNeedle();
      else if (id === 'halo') doHalo();
      else if (id === 'starfall') doStarfall();
      else if (id === 'thousand') doThousand();
      cdMax[id] = s.cd * cdMul(id); cds[id] = cdMax[id];
      try { api.suspicion(SUSP[id]); } catch (e) { }
      return true;
    };
    inst.cd = function (id) { return cds[id] > 0 ? clamp(cds[id] / cdMax[id], 0, 1) : 0; };
    inst.busy = function () { return !!((needle && !needle.fired) || (thou && !thou.boom)); };

    /* ================================================================ drawing */
    function drawSig(g, x, y, size, rot, a, inner) {
      if (a <= 0.01 || size < 2) return;
      var small = size < 120, A = small ? SPR.sigAs : SPR.sigA, Bs = small ? SPR.sigBs : SPR.sigB;
      g.globalAlpha = a; g.translate(x, y); g.rotate(rot);
      g.drawImage(A, -size / 2, -size / 2, size, size);
      if (inner !== false) { g.rotate(-rot * 2.5); var s2 = size * 0.82; g.drawImage(Bs, -s2 / 2, -s2 / 2, s2, s2); g.rotate(rot * 1.5); }
      else g.rotate(-rot);
      g.translate(-x, -y);
    }
    inst.drawUnder = function (g) {
      if (dead) return;
      V = api.view() || V;
      g.save();
      var k, d, f;
      // scorch first (darkening, normal blend)
      g.globalCompositeOperation = 'source-over';
      for (k = 0; k < actD.length; k++) {
        d = actD[k]; if (d.kind !== 0 || !inView(d.x, d.y, d.size)) continue;
        f = d.t / d.life; g.globalAlpha = d.a * (1 - f * f);
        g.drawImage(SPR[4], d.x - d.size / 2, d.y - d.size * 0.3, d.size, d.size * 0.6);
      }
      g.globalCompositeOperation = 'lighter';
      for (k = 0; k < actD.length; k++) {
        d = actD[k]; if (d.kind === 0 || !inView(d.x, d.y, d.size)) continue;
        f = d.t / d.life;
        g.save(); g.translate(d.x, d.y); g.scale(1, 0.5);
        if (d.kind === 1) { // ground sigil: flares in, fades out
          var s = d.size * (0.7 + 0.3 * eOut(Math.min(1, f * 4)));
          g.globalAlpha = d.a * (f < 0.15 ? f / 0.15 : 1 - (f - 0.15) / 0.85) * 0.8;
          g.rotate(d.rot + f * 1.2); g.drawImage(SPR.sigA, -s / 2, -s / 2, s, s);
        } else { // starfall telegraph: shrinking ring + dot
          var r = d.size * (1 - f) + 6;
          g.globalAlpha = 0.35 + 0.5 * f; g.strokeStyle = '#9fefff'; g.lineWidth = 2.5;
          g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
          g.globalAlpha = 0.5 * f; g.drawImage(SPR[1], -20, -20, 40, 40);
        }
        g.restore();
      }
      // halo: ground ring
      var p = P();
      if (castHold > 0 && !thou) { // the casting sigil at his hand, turned toward the aim: swells on every dart
        var ca = Math.min(1, castHold / 0.15) * (0.5 + 0.5 * castPulse), cs = (26 + tierNow() * 2.5) * (1 + 0.28 * eOut(castPulse));
        var rp = window.ASC && ASC.renPalm ? ASC.renPalm(p, castAim) : null;
        var hr = CFG.handR + 7, hx = rp ? rp.x + Math.cos(castAim) * 12 : p.x + Math.cos(castAim) * hr, hy = rp ? rp.y + Math.sin(castAim) * 9 : p.y + CFG.handY + Math.sin(castAim) * hr * 0.7;
        g.save(); g.translate(hx, hy); g.rotate(castAim); g.scale(0.38, 1);
        g.globalAlpha = ca * 0.45; g.drawImage(SPR[3], -cs * 0.8, -cs * 0.8, cs * 1.6, cs * 1.6);
        g.globalAlpha = ca; g.rotate(castRot); g.drawImage(SPR.sigA, -cs / 2, -cs / 2, cs, cs);
        g.rotate(-castRot * 2.6); g.globalAlpha = ca * 0.85; var c2 = cs * 0.62; g.drawImage(SPR.sigB, -c2 / 2, -c2 / 2, c2, c2);
        g.restore();
      }
      if (halo) {
        var ha = Math.min(1, halo.t / 0.3) * Math.min(1, (halo.dur - halo.t) / 0.3);
        g.save(); g.translate(p.x, p.y); g.scale(1, 0.45);
        g.globalAlpha = 0.35 * ha; g.rotate(halo.rot * 0.3); g.drawImage(SPR.sigA, -60, -60, 120, 120);
        g.restore();
      }
      if (star) { // area sigil on the ground
        var sa = Math.min(1, star.t / 0.3) * Math.min(1, Math.max(0, star.dur + 0.4 - star.t) / 0.5), R = star.R * 2;
        g.save(); g.translate(star.x, star.y); g.scale(1, 0.55);
        g.globalAlpha = 0.3 * sa; g.rotate(star.rot); g.drawImage(SPR.sigA, -R / 2, -R / 2, R, R);
        g.rotate(-star.rot * 2.2); g.globalAlpha = 0.3 * sa; g.drawImage(SPR.sigB, -R * 0.4, -R * 0.4, R * 0.8, R * 0.8);
        g.restore();
        g.globalAlpha = 0.25 * sa; g.drawImage(SPR[3], star.x - R * 0.6, star.y - R * 0.33, R * 1.2, R * 0.66);
      }
      if (thou && !thou.boom && scr.dim <= 0.03) drawThouGround(g);
      if (false) {
        var ta = Math.min(1, thou.t / 0.3), TS = 260 + 40 * Math.sin(thou.t * 3);
        g.save(); g.translate(p.x, p.y); g.scale(1, 0.5);
        g.globalAlpha = 0.75 * ta; g.rotate(thou.t * 0.8); g.drawImage(SPR.sigA, -TS / 2, -TS / 2, TS, TS);
        g.rotate(-thou.t * 2); g.drawImage(SPR.sigB, -TS * 0.4, -TS * 0.4, TS * 0.8, TS * 0.8);
        g.restore();
      }
      if (needle && !needle.fired) { // small ground sigil while charging
        var nf = Math.min(1, needle.t / needle.dur), NS = 60 + 60 * nf;
        g.save(); g.translate(p.x, p.y); g.scale(1, 0.5); g.globalAlpha = 0.6 * nf; g.rotate(needle.t * 6); g.drawImage(SPR.sigA, -NS / 2, -NS / 2, NS, NS); g.restore();
      }
      g.restore();
    };

    function drawThouGround(g) {
      var p = P(), ta = Math.min(1, thou.t / 0.3), TS = 260 + 40 * Math.sin(thou.t * 3);
      g.save(); g.globalCompositeOperation = 'lighter'; g.translate(p.x, p.y); g.scale(1, 0.5);
      g.globalAlpha = 0.25 * ta; g.drawImage(SPR[3], -TS * 0.6, -TS * 0.6, TS * 1.2, TS * 1.2);
      g.globalAlpha = 0.8 * ta; g.rotate(thou.t * 0.8); g.drawImage(SPR.sigA, -TS / 2, -TS / 2, TS, TS);
      g.rotate(-thou.t * 2); g.drawImage(SPR.sigB, -TS * 0.4, -TS * 0.4, TS * 0.8, TS * 0.8);
      g.restore();
    }
    var buckets = [[], [], [], [], [], []];
    inst.drawWorld = function (g) {
      if (dead) return;
      V = api.view() || V;
      if (scr.dim > 0.03) return; // drawn above the dimming in drawScreen instead
      drawMagic(g);
    };
    function drawMagic(g) {
      var k, o, f, p = P();
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.lineCap = 'round'; g.lineJoin = 'round';
      if (tow) { // the Undertow knot: a tilted spinning sigil, a hot core, three darts chasing round it
        var tf = tow.t / tow.dur, ty = tow.y + CFG.bodyY * 0.4, ks = 46 + 30 * tf + 6 * Math.sin(tow.t * 14), ka = Math.min(1, tow.t / 0.12);
        g.save(); g.translate(tow.x, ty);
        g.globalAlpha = 0.55 * ka; g.drawImage(SPR[3], -ks * 1.3, -ks * 1.3, ks * 2.6, ks * 2.6);
        g.save(); g.scale(1, 0.55); g.rotate(tow.rot * 0.6); g.globalAlpha = 0.9 * ka; g.drawImage(SPR.sigA, -ks / 2, -ks / 2, ks, ks);
        g.rotate(-tow.rot * 1.5); g.drawImage(SPR.sigB, -ks * 0.32, -ks * 0.32, ks * 0.64, ks * 0.64); g.restore();
        for (var km = 0; km < 3; km++) {
          var kaa = tow.rot + km * TAU / 3, kr = ks * 0.55, kx = Math.cos(kaa) * kr, kyy = Math.sin(kaa) * kr * 0.55, kd = 16;
          g.globalAlpha = ka; g.drawImage(SPR[3], kx - kd, kyy - kd, kd * 2, kd * 2);
        }
        g.globalAlpha = ka; var kc = 18 + 8 * tf; g.drawImage(SPR[3], -kc, -kc, kc * 2, kc * 2);
        var tw = ASC.fxTex && ASC.fxTex('twirl_01', '#7fe6ff'), tw2 = ASC.fxTex && ASC.fxTex('twirl_01', '#ffffff');
        if (tw) { var vs = ks * 2.6 * (1 + 0.15 * tf); g.save(); g.scale(1, 0.62); g.rotate(-tow.t * 9); g.globalAlpha = 0.6 * ka; g.drawImage(tw, -vs / 2, -vs / 2, vs, vs); g.rotate(2.1); g.globalAlpha = 0.3 * ka; g.drawImage(tw2, -vs * 0.36, -vs * 0.36, vs * 0.72, vs * 0.72); g.restore(); }
        var sk = ASC.fxTex && ASC.fxTex((tow.t * 20 | 0) % 2 ? 'spark_01' : 'spark_02', '#e8fbff');
        if (sk) { var ss = ks * 1.7; g.save(); g.rotate((tow.t * 20 | 0) * 1.7); g.globalAlpha = 0.8 * ka; g.drawImage(sk, -ss / 2, -ss / 2, ss, ss); g.restore(); }
        g.restore();
      }

      // --- sigils behind projectiles: thousand sky sigils, shoulder sigils, palm sigil
      if (thou) {
        for (k = 0; k < thou.sigs.length; k++) {
          var s = thou.sigs[k]; if (!s.open || !inView(s.x, s.y, s.size)) continue;
          var ot = Math.min(1, (thou.t - s.t0) / 0.28), sz = s.size * eBack(ot) * (1 + s.kick * 0.12);
          g.globalAlpha = 0.4 + s.kick * 0.45; g.drawImage(SPR[1], s.x - sz * 0.6, s.y - sz * 0.6, sz * 1.2, sz * 1.2);
          drawSig(g, s.x, s.y, sz, s.rot, 0.95);
        }
      }
      var ct = clamp((api.castTier ? api.castTier() : api.tier()) | 0, 0, 8);
      if (ct >= 7) {
        for (var sd = -1; sd <= 1; sd += 2) {
          var shx = p.x + sd * CFG.shoulderX, shy = p.y + CFG.shoulderY + Math.sin(clock * 2 + sd) * 3, ss = 26 + shoulderKick * 8;
          g.globalAlpha = 0.5 + shoulderKick * 0.5; g.drawImage(SPR[1], shx - ss, shy - ss, ss * 2, ss * 2);
          drawSig(g, shx, shy, ss, shoulderA * sd, 0.75 + shoulderKick * 0.25);
          g.globalAlpha = 0.9; g.drawImage(SPR[0], shx - 5, shy - 5, 10, 10);
        }
      }
      if (castHold > 0 && !(needle && !needle.fired)) { // a rune disc opens in front of the palm, facing the shot
        palm(PALM);
        var da = Math.min(1, castHold / 0.12) * (0.5 + 0.5 * castPulse), dsz = (30 + ct * 3) * (0.8 + 0.45 * eOut(castPulse));
        var dx = PALM.x + Math.cos(castAim) * 9, dy = PALM.y + Math.sin(castAim) * 9;
        g.save(); g.translate(dx, dy); g.rotate(castAim); g.scale(0.34, 1);
        g.globalAlpha = da * 0.7; g.drawImage(SPR[1], -dsz * 0.7, -dsz * 0.7, dsz * 1.4, dsz * 1.4);
        drawSig(g, 0, 0, dsz, -castRot * 2, da);
        g.restore();
      }
      if (needle && !needle.fired) {
        palm(PALM);
        var nf = Math.min(1, needle.t / needle.dur), ns = 20 + 70 * eOut(nf);
        g.globalAlpha = 0.5 + 0.5 * nf; g.drawImage(SPR[3], PALM.x - ns, PALM.y - ns, ns * 2, ns * 2);
        drawSig(g, PALM.x, PALM.y, ns, needle.t * 9, 1);
        var cs = 10 + 22 * nf + Math.sin(clock * 60) * 3;
        g.globalAlpha = 1; g.drawImage(SPR[0], PALM.x - cs / 2, PALM.y - cs / 2, cs, cs);
        // aim guide: faint thin line
        g.globalAlpha = 0.18 * nf; g.strokeStyle = '#bff3ff'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(PALM.x, PALM.y); g.lineTo(PALM.x + Math.cos(needle.a) * 900, PALM.y + Math.sin(needle.a) * 900); g.stroke();
      }

      // --- halo ring + crown
      if (halo) {
        var hc = Math.min(1, halo.t / 0.3) * Math.min(1, (halo.dur - halo.t) / 0.3), hy = p.y + CFG.bodyY - 6;
        g.globalAlpha = 0.5 * hc; g.strokeStyle = '#7fe6ff'; g.lineWidth = 1.5;
        g.beginPath(); g.ellipse(p.x, hy, 54, 54 * 0.55, 0, 0, TAU); g.stroke();
        g.globalAlpha = 0.18 * hc; g.lineWidth = 7; g.stroke();
        for (k = 0; k < halo.n; k++) {
          haloPos(k, HP);
          var pu = halo.pulse[k], gs = 42 + pu * 34;
          g.globalAlpha = 0.8 * hc; g.drawImage(SPR[1], HP.x - gs / 2, HP.y - gs / 2, gs, gs);
          var cs2 = 15 + pu * 8;
          g.globalAlpha = hc; g.drawImage(SPR[0], HP.x - cs2 / 2, HP.y - cs2 / 2, cs2, cs2);
          // tiny trailing arc
          var a0 = halo.rot + k / halo.n * TAU;
          g.globalAlpha = 0.35 * hc; g.lineWidth = 3; g.strokeStyle = '#9fefff';
          g.beginPath(); g.ellipse(p.x, hy, 54, 54 * 0.55, 0, a0 - 0.7, a0); g.stroke();
        }
      }

      // --- trails (batched by class + band)
      for (k = 0; k < 6; k++) buckets[k].length = 0;
      for (k = 0; k < actJ.length; k++) {
        o = actJ[k];
        if (o.x < V.x - 150 || o.x > V.x + V.w + 150 || o.y < V.y - 150 || o.y > V.y + V.h + 150) continue;
        buckets[o.cls].push(o);
      }
      for (var c = 0; c < 6; c++) {
        var B = buckets[c]; if (!B.length) continue;
        var tc = TC[c], nb = tc.nb;
        var dimm = c === 0 ? B[0].dim : 1;
        for (var ps = 0; ps < tc.passes.length; ps++) {
          var pass = tc.passes[ps];
          g.strokeStyle = pass[2];
          // wide soft passes use 2-point bands (half the strokes); thin bright core keeps full resolution
          var st = pass[0] >= 4 ? 2 : 1;
          for (var b = 0; b < nb && b < TL - 1; b += st) {
            var fb = 1 - (b + (st - 1) * 0.5) / nb;
            g.lineWidth = Math.max(0.5, pass[0] * (0.35 + 0.65 * fb));
            g.globalAlpha = pass[1] * fb * dimm;
            g.beginPath(); var any = false;
            for (var j = 0; j < B.length; j++) {
              o = B[j]; if (o.tn <= b + 1) continue;
              var i0 = ((o.th - b + TL) % TL) * 2;
              g.moveTo(o.tr[i0], o.tr[i0 + 1]);
              for (var q2 = 1; q2 <= st && b + q2 < o.tn; q2++) { var i1 = ((o.th - b - q2 + TL) % TL) * 2; g.lineTo(o.tr[i1], o.tr[i1 + 1]); }
              any = true;
            }
            if (any) g.stroke();
          }
        }
      }
      // T8: trails connect (link lines between nearby basic projectiles)
      if (ct >= 8) {
        var LB = buckets[2]; g.strokeStyle = '#bff3ff'; g.lineWidth = 1.2; g.globalAlpha = 0.35; g.beginPath();
        var lc = 0;
        for (k = 0; k < LB.length && k < 40; k++) for (var j2 = k + 1; j2 < LB.length && j2 < 40; j2++) {
          var A = LB[k], Bb = LB[j2], dx = A.x - Bb.x, dy = A.y - Bb.y;
          if (dx * dx + dy * dy < 110 * 110) { g.moveTo(A.x, A.y); var mx = (A.x + Bb.x) / 2 + rnd(-8, 8), my = (A.y + Bb.y) / 2 + rnd(-8, 8); g.lineTo(mx, my); g.lineTo(Bb.x, Bb.y); lc++; }
        }
        if (lc) g.stroke();
      }

      // --- beams (needle)
      for (k = 0; k < beams.length; k++) {
        var bm = beams[k], t = bm.t, ca = Math.cos(bm.a), sa = Math.sin(bm.a);
        if (t < 0.5) {
          var fl = t < 0.14 ? 1 : Math.max(0, 1 - (t - 0.14) / 0.36);
          var wcore = t < 0.14 ? 12 * (1 - t / 0.14) + 3 : 3 * fl + 1;
          var pulse = 0.8 + 0.2 * Math.sin(clock * 50);
          g.strokeStyle = '#8c7cff'; g.lineWidth = wcore * 6; g.globalAlpha = 0.18 * Math.max(fl, 0.4);
          g.beginPath(); g.moveTo(bm.x0, bm.y0); g.lineTo(bm.x1, bm.y1); g.stroke();
          g.strokeStyle = '#7fe6ff'; g.lineWidth = wcore * 2.8; g.globalAlpha = 0.5 * Math.max(fl, 0.5) * pulse; g.stroke();
          g.strokeStyle = '#ffffff'; g.lineWidth = wcore; g.globalAlpha = 1; g.stroke();
          if (t < 0.14) { // leading shock: bright head travelling down the line
            var hd = Math.min(1, t / 0.06) * bm.L, hx2 = bm.x0 + ca * hd, hy2 = bm.y0 + sa * hd;
            g.globalAlpha = 1; g.drawImage(SPR[3], hx2 - 60, hy2 - 60, 120, 120);
          }
          // sparkles crawling along the lingering line
          g.globalAlpha = 0.9 * fl;
          for (var q = 0; q < 8; q++) { var u = ((clock * 1.7 + q / 8) % 1) * bm.L, sx2 = bm.x0 + ca * u, sy2 = bm.y0 + sa * u; if (inView(sx2, sy2, 20)) g.drawImage(SPR[0], sx2 - 7, sy2 - 7, 14, 14); }
        } else {
          var df = (t - 0.5) / (bm.life - 0.5);
          g.strokeStyle = '#7fe6ff'; g.lineWidth = 2; g.globalAlpha = 0.5 * (1 - df);
          g.beginPath(); g.moveTo(bm.x0 + ca * bm.L * df, bm.y0 + sa * bm.L * df); g.lineTo(bm.x1, bm.y1); g.stroke();
        }
      }

      // --- particles (non-spark)
      for (k = 0; k < actP.length; k++) {
        o = actP[k]; if (o.delay > 0 || o.type === 0) continue;
        if (!inView(o.x, o.y, o.type === 2 ? (o.size2 > o.size ? o.size2 : o.size) : 140) && o.type !== 5) continue;
        f = o.t / o.life;
        switch (o.type) {
          case 1: {
            var s1 = o.size2 >= 0 ? lerp(o.size, o.size2, eOut(f)) : o.size;
            g.globalAlpha = o.a * (1 - f) * (1 - f * 0.3);
            g.drawImage(SPR[o.spr], o.x - s1 / 2, o.y - s1 / 2, s1, s1);
            break;
          }
          case 2: {
            var rr = lerp(o.size, o.size2, eOut3(f)), rc = o.col === 1 ? '#ffffff' : o.col === 2 ? '#a594ff' : '#7fe6ff', rt = ASC.fxTex && ASC.fxTex('circle_02', rc);
            if (rt && rr > 3) { var rs = rr / 0.36; g.globalAlpha = o.a * (1 - f) * 0.75; g.drawImage(rt, o.x - rs / 2, o.y - rs / 2, rs, rs); break; }
            g.globalAlpha = o.a * (1 - f); g.lineWidth = Math.max(0.5, o.w * (1 - f * 0.7));
            g.strokeStyle = o.col === 1 ? '#ffffff' : o.col === 2 ? '#a594ff' : '#7fe6ff';
            g.beginPath(); g.arc(o.x, o.y, rr, 0, TAU); g.stroke();
            break;
          }
          case 3: {
            var so = o.size * eBack(Math.min(1, f * 4));
            drawSig(g, o.x, o.y, so, o.rot, o.a * (f < 0.6 ? 1 : 1 - (f - 0.6) / 0.4));
            break;
          }
          case 4: {
            var gh = CFG.ghostH, gw = gh * 0.7, gs2 = 1 + f * 0.15;
            g.globalAlpha = o.a * (1 - f);
            if (o.col < 0) { g.translate(o.x, 0); g.scale(-1, 1); g.drawImage(SPR.ghost, -gw * gs2 / 2, o.y - gh * gs2, gw * gs2, gh * gs2); g.scale(-1, 1); g.translate(-o.x, 0); }
            else g.drawImage(SPR.ghost, o.x - gw * gs2 / 2, o.y - gh * gs2, gw * gs2, gh * gs2);
            g.globalAlpha = o.a * (1 - f) * 0.5; g.drawImage(SPR[1], o.x - gh * 0.6, o.y - gh * 1.0, gh * 1.2, gh * 1.2);
            break;
          }
          case 5: {
            g.globalAlpha = o.a * (1 - f); g.lineWidth = o.w * (1 - f * 0.8); g.strokeStyle = '#7fe6ff';
            g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(o.vx, o.vy); g.stroke();
            g.lineWidth = Math.max(1, o.w * 0.25 * (1 - f)); g.strokeStyle = '#ffffff'; g.stroke();
            break;
          }
          case 7: {
            var tt = ASC.fxTex && ASC.fxTex(o.tex, o.tcol); if (!tt) break;
            var ts = lerp(o.size, o.size2 < 0 ? o.size : o.size2, eOut(f)), ta = o.a * (f < 0.12 ? f / 0.12 : 1 - (f - 0.12) / 0.88);
            g.save(); g.globalAlpha = Math.max(0, ta); g.translate(o.x, o.y); g.rotate(o.rot + o.vr * o.t); g.drawImage(tt, -ts / 2, -ts * o.sy / 2, ts, ts * o.sy); g.restore();
            break;
          }
          case 6: { // converging mote: moves from ring toward point, accelerating
            var e2 = f * f, cx2 = lerp(o.x, o.vx, e2), cy2 = lerp(o.y, o.vy, e2), tx = lerp(o.x, o.vx, Math.max(0, e2 - 0.12));
            var ty2 = lerp(o.y, o.vy, Math.max(0, e2 - 0.12));
            g.globalAlpha = Math.min(1, f * 3) * 0.9; g.strokeStyle = '#bff3ff'; g.lineWidth = o.w;
            g.beginPath(); g.moveTo(tx, ty2); g.lineTo(cx2, cy2); g.stroke();
            break;
          }
        }
      }
      // sparks, batched in 3 alpha bands
      g.strokeStyle = '#d8f8ff';
      for (var band = 0; band < 3; band++) {
        g.globalAlpha = band === 0 ? 1 : band === 1 ? 0.6 : 0.28;
        g.lineWidth = band === 0 ? 1.8 : band === 1 ? 1.5 : 1.2;
        g.beginPath(); var sc = 0;
        for (k = 0; k < actP.length; k++) {
          o = actP[k]; if (o.type !== 0 || o.delay > 0) continue;
          f = o.t / o.life; var bnd = f < 0.4 ? 0 : f < 0.75 ? 1 : 2; if (bnd !== band) continue;
          if (o.x < V.x - 20 || o.x > V.x + V.w + 20 || o.y < V.y - 20 || o.y > V.y + V.h + 20) continue;
          g.moveTo(o.x, o.y); g.lineTo(o.x - o.vx * 0.022, o.y - o.vy * 0.022); sc++;
        }
        if (sc) g.stroke();
      }

      // --- projectile heads
      for (c = 0; c < 6; c++) {
        B = buckets[c];
        for (j = 0; j < B.length; j++) {
          o = B[j];
          if (c === 0) {
            var fl0 = o.dim * (0.85 + 0.15 * Math.sin(clock * 30 + o.ph));
            g.globalAlpha = 0.7 * fl0; g.drawImage(SPR[1], o.x - 13, o.y - 13, 26, 26);
            g.globalAlpha = fl0; g.drawImage(SPR[0], o.x - 5, o.y - 5, 10, 10);
          } else if (c === 1) {
            g.globalAlpha = 0.8; g.drawImage(SPR[1], o.x - 14, o.y - 14, 28, 28);
            g.globalAlpha = 1; g.drawImage(SPR[0], o.x - 6, o.y - 6, 12, 12);
          } else if (c === 2) {
            g.globalAlpha = 0.5; g.drawImage(SPR[2], o.x - 24, o.y - 24, 48, 48);
            g.globalAlpha = 0.9; g.drawImage(SPR[1], o.x - 17, o.y - 17, 34, 34);
            g.globalAlpha = 1; g.drawImage(SPR[0], o.x - 8, o.y - 8, 16, 16);
          } else if (c === 3) {
            g.globalAlpha = 1; g.drawImage(SPR[0], o.x - 4, o.y - 4, 8, 8);
          } else if (c === 4) {
            g.globalAlpha = 0.75; g.drawImage(SPR[1], o.x - 12, o.y - 12, 24, 24);
            g.globalAlpha = 1; g.drawImage(SPR[0], o.x - 5, o.y - 5, 10, 10);
          } else {
            g.globalAlpha = 0.6; g.drawImage(SPR[2], o.x - 30, o.y - 30, 60, 60);
            g.globalAlpha = 1; g.drawImage(SPR[1], o.x - 20, o.y - 20, 40, 40); g.drawImage(SPR[0], o.x - 9, o.y - 9, 18, 18);
          }
        }
      }
      // lance bodies: bright needle-shaped core in heading (batched)
      B = buckets[2];
      if (B.length) {
        for (ps = 0; ps < 2; ps++) {
          g.strokeStyle = ps ? '#ffffff' : '#9fefff'; g.lineWidth = ps ? 2.6 : 7; g.globalAlpha = ps ? 1 : 0.5;
          g.beginPath();
          for (j = 0; j < B.length; j++) { o = B[j]; var ivs = 1 / (o.spd || 1); g.moveTo(o.x + o.vx * ivs * 8, o.y + o.vy * ivs * 8); g.lineTo(o.x - o.vx * ivs * 26, o.y - o.vy * ivs * 26); }
          g.stroke();
        }
      }
      B = buckets[1];
      if (B.length) { // dart tips
        g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.globalAlpha = 1; g.beginPath();
        for (j = 0; j < B.length; j++) { o = B[j]; var iv = 1 / (Math.sqrt(o.vx * o.vx + o.vy * o.vy) || 1); g.moveTo(o.x + o.vx * iv * 5, o.y + o.vy * iv * 5); g.lineTo(o.x - o.vx * iv * 12, o.y - o.vy * iv * 12); }
        g.stroke();
      }

      // --- chain arcs (T8)
      if (arcs.length) {
        for (ps = 0; ps < 2; ps++) {
          g.strokeStyle = ps ? '#ffffff' : '#8fe9ff'; g.lineWidth = ps ? 1.4 : 5; g.globalAlpha = ps ? 1 : 0.4;
          g.beginPath();
          for (k = 0; k < arcs.length; k++) {
            var ar = arcs[k], adx = ar.x2 - ar.x1, ady = ar.y2 - ar.y1, al = Math.sqrt(adx * adx + ady * ady) || 1, nxp = -ady / al, nyp = adx / al;
            var amp = Math.min(16, al * 0.15) * (1 - ar.t / ar.life * 0.5);
            g.moveTo(ar.x1, ar.y1);
            for (var sgm = 1; sgm < 7; sgm++) { var tt2 = sgm / 7, jit = (Math.random() - 0.5) * 2 * amp; g.lineTo(ar.x1 + adx * tt2 + nxp * jit, ar.y1 + ady * tt2 + nyp * jit); }
            g.lineTo(ar.x2, ar.y2);
          }
          g.stroke();
        }
      }
      // palm flicker at high tiers while casting
      if (palmSig > 0) {
        palm(PALM); g.globalAlpha = palmSig * 4; g.drawImage(SPR[1], PALM.x - 14, PALM.y - 14, 28, 28);
      }
      g.restore();
    }

    var SPD_A = []; for (var k0 = 0; k0 < 48; k0++) SPD_A.push([Math.random() * TAU, Math.random(), rnd(0.6, 1.4)]);
    inst.drawScreen = function (g, W, H) {
      if (dead) return;
      g.save();
      if (scr.dim > 0.01) { g.globalCompositeOperation = 'source-over'; g.globalAlpha = scr.dim; g.fillStyle = '#02040c'; g.fillRect(0, 0, W, H); }
      if (scr.vig > 0.01) { g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(1, scr.vig); g.drawImage(SPR.vig, -W * 0.1, -H * 0.1, W * 1.2, H * 1.2); }
      if (scr.dim > 0.03) { // the world is dimmed: our magic is drawn above it, so it glows against the dark
        V = api.view() || V;
        g.save(); g.scale(W / V.w, H / V.h); g.translate(-V.x, -V.y);
        if (thou && !thou.boom) drawThouGround(g);
        drawMagic(g);
        g.restore();
      }
      if (scr.bars > 0.01) { g.globalAlpha = 1; g.fillStyle = '#000'; var bh = H * 0.065 * scr.bars; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh); }
      if (scr.spd > 0.02) { // anime speed lines converging on a point
        g.globalCompositeOperation = 'lighter';
        var cx = scr.spdX * W, cy = scr.spdY * H, R = Math.sqrt(W * W + H * H);
        g.strokeStyle = '#bff3ff'; g.globalAlpha = Math.min(0.55, scr.spd * 0.55);
        g.lineWidth = 1.5 * (W / 400);
        g.beginPath();
        for (var k = 0; k < SPD_A.length; k++) {
          var a = SPD_A[k][0] + clock * 0.2, ph = (SPD_A[k][1] + clock * 2.5 * SPD_A[k][2]) % 1;
          var r0 = R * (0.22 + 0.5 * (1 - ph)), r1 = r0 + R * 0.25;
          g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        }
        g.stroke();
      }
      if (scr.flash > 0) {
        var ff = scr.flash / scr.flashMax;
        g.globalCompositeOperation = scr.flashW ? 'source-over' : 'lighter';
        g.globalAlpha = scr.flashA * (scr.flashW ? (ff > 0.85 ? 1 : ff * ff * 1.2) : ff);
        g.fillStyle = scr.flashW ? '#f4fdff' : '#7fd8ff'; g.fillRect(0, 0, W, H);
      }
      g.restore();
    };

    inst.destroy = function () {
      dead = true;
      tow = null; actP.length = 0; actJ.length = 0; actD.length = 0; arcs.length = 0; beams.length = 0; timers.length = 0;
      needle = halo = star = thou = null; enemies = []; bullets = []; live.clear();
    };
    // debug/perf introspection (harmless for the engine)
    inst.lights = function (cb) { var n = Math.min(actJ.length, 70); for (var i = 0; i < n; i++) cb(actJ[i].x, actJ[i].y); };
    inst._stats = function () { return { parts: actP.length, cap: capP, proj: actJ.length, decals: actD.length, thou: thou ? +thou.t.toFixed(2) : -1, fired: thou ? thou.fired : 0 }; };
    return inst;
  }

  ASC.spells = { list: LIST, cfg: CFG, create: function (api) { return makeInst(api); } };
})();

