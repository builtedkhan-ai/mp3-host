/* MEASURED - Part Two, more painted places (acts XXV-XXVIII: examhall, the new exam hall, plus a battle floor for the academy's kagate).
   Same pattern as art-p2.js (ASC.art._ internals). Owned by the acts XXV-XXVIII writer.
   Looks aimed for (refs): old university quads in low gold light (worn limestone, ivy, tall clean sash windows);
   Hammershoi and Vermeer interiors (one window wall, light falling across wood, dust in the beam);
   tiered lecture theatres seen from the back row; long exam halls in one-point perspective with high windows.
   All art is drawn in code; no outside images. */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC, TILE = X.TILE;
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, floor = Math.floor, abs = Math.abs, pow = Math.pow;
var lin = X.lin, rad = X.rad, vgrad = X.vgrad, glow = X.glow, glowE = X.glowE, poly = X.poly, ell = X.ell, circ = X.circ, rgba = X.rgba, mix = X.mix, RNG = X.RNG;
var C = X.C, fillS = X.fillS, shadowE = X.shadowE, OUT = X.OUT;

/* =============================================================== painting helpers (own copies; art-p2.js keeps its own private) */
function U(W, H) { return min(W, H) / 400; }
function wide(W, H) { return W > H * 1.2; }
function vig(c, W, H, a) { X.vignette(c, W, H, a); }
var GRAIN = null;
function grain(c, W, H, a) {
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 96; var gc = GRAIN.getContext('2d'), id = gc.createImageData(96, 96), R = RNG(131);
    for (var i = 0; i < id.data.length; i += 4) { var v = 112 + R() * 36; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); }
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(GRAIN, 'repeat'); c.fillRect(0, 0, W, H); c.restore();
}
function addGlow(g, fn) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; fn(); g.globalCompositeOperation = op; }
function blob(c, x, y, rx, ry, col, a) { if (rx < 0.5 || ry < 0.5) return; c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rad(c, 0, 0, 0, rx, [[0, rgba(col, a)], [0.6, rgba(col, a * 0.7)], [1, rgba(col, 0)]]); c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); }
/* dust turning slowly inside a slanted beam of window light */
function beamDust(g, t, pts, n, col, u, seed) { var R = RNG(seed || 7); g.fillStyle = col;
  for (var i = 0; i < n; i++) { var b = pts[floor(R() * pts.length)], f = R(), y = b.y0 + ((f * (b.y1 - b.y0) + t * (3 + R() * 5) * u) % (b.y1 - b.y0)), q = (y - b.y0) / (b.y1 - b.y0), x = b.x0 + (b.x1 - b.x0) * q + (R() - 0.5) * b.w + sin(t * 0.6 + i) * 4 * u;
    g.globalAlpha = (0.2 + 0.5 * abs(sin(t * 0.9 + i * 1.7))) * sin(q * PI); g.fillRect(x, y, 1.3 * u, 1.3 * u); } g.globalAlpha = 1; }
/* one tall sash window: frame, bars, a little sky in the glass; lit = 0..1 how much sun is in it */
function sash(c, x, y, w, h, u, glass, frame, lit) {
  c.fillStyle = frame; c.fillRect(x - 3 * u, y - 3 * u, w + 6 * u, h + 6 * u);
  c.fillStyle = lin(c, x, y, x + w * 0.4, y + h, [[0, mix(glass, '#fff6dc', lit * 0.7)], [1, glass]]); c.fillRect(x, y, w, h);
  c.fillStyle = frame; var cols = 2, rows = 4, i;
  for (i = 1; i < cols; i++) c.fillRect(x + w * i / cols - 1.2 * u, y, 2.4 * u, h);
  for (i = 1; i < rows; i++) c.fillRect(x, y + h * i / rows - 1.2 * u, w, i === 2 ? 3.4 * u : 2 * u);
  c.fillStyle = rgba('#ffffff', 0.18 + lit * 0.2); c.fillRect(x + w * 0.08, y + h * 0.05, w * 0.06, h * 0.4);
}
function archTop(c, x, y, w, h) { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, PI, TAU); c.lineTo(x + w, y + h); c.closePath(); }

/* The hill, the gate, the great hall and the classroom are the academy opening's own pictures (art-academy.js: kagate, kaboard,
   kaclass, kayard). Acts XXV-XXVIII go back to those same rooms, so they have no second picture here. */

/* =============================================================== EXAMHALL: a long hall of single desks, high windows, a brass measuring plate on a dais at the end */
BG.examhall = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), i, k, cx = W / 2, vy = H * (wd ? 0.42 : 0.4);
    /* the far end wall with the dais */
    var fw = W * (wd ? 0.22 : 0.3), fh = H * 0.24, fx = cx - fw / 2, fy = vy - fh * 0.62;
    vgrad(c, W, H, 0, H, [[0, '#1e1a1a'], [1, '#0e0c0c']]);
    /* ceiling: dark beams receding */
    c.fillStyle = '#2a2220'; poly(c, [0, 0, W, 0, fx + fw, fy, fx, fy]); c.fill();
    for (k = 0; k < 10; k++) { var q = pow(k / 10, 1.8); c.strokeStyle = 'rgba(10,8,6,0.8)'; c.lineWidth = max(1, (8 - k * 0.7) * u); c.beginPath(); c.moveTo(fx - (fx) * (1 - q), fy - fy * (1 - q)); c.lineTo(fx + fw + (W - fx - fw) * (1 - q), fy - fy * (1 - q)); c.stroke(); }
    /* side walls with tall high windows, light coming in from the right */
    var wins = [];
    [-1, 1].forEach(function (s) { var ex = s < 0 ? fx : fx + fw, ox = s < 0 ? 0 : W;
      c.fillStyle = s < 0 ? '#4a3e34' : '#5a4a3c'; poly(c, [ox, 0, ex, fy, ex, fy + fh, ox, H]); c.fill();
      c.fillStyle = s < 0 ? '#3a2a20' : '#46321e'; poly(c, [ox, H * 0.72, ex, fy + fh * 0.7, ex, fy + fh, ox, H]); c.fill();
      for (var j = 0; j < 6; j++) { var q0 = pow(j / 6, 1.6), q1 = pow((j + 0.55) / 6, 1.6), x0 = ox + (ex - ox) * q0, x1 = ox + (ex - ox) * q1, t0 = fy * q0 + H * 0.06 * (1 - q0), t1 = fy * q1 + H * 0.06 * (1 - q1), b0 = (fy + fh * 0.55) * q0 + H * 0.5 * (1 - q0), b1 = (fy + fh * 0.55) * q1 + H * 0.5 * (1 - q1);
        c.fillStyle = s > 0 ? lin(c, 0, t0, 0, b0, [[0, '#e8eef8'], [1, '#fff2d0']]) : lin(c, 0, t0, 0, b0, [[0, '#7a8aa8'], [1, '#a8a8b8']]); poly(c, [x0, t0, x1, t1, x1, b1, x0, b0]); c.fill();
        c.strokeStyle = '#2a2018'; c.lineWidth = max(0.8, 1.4 * u * (1 - q0)); c.beginPath(); c.moveTo((x0 + x1) / 2, (t0 + t1) / 2); c.lineTo((x0 + x1) / 2, (b0 + b1) / 2); c.moveTo(x0, (t0 + b0) / 2); c.lineTo(x1, (t1 + b1) / 2); c.stroke();
        if (s > 0) wins.push({ x0: (x0 + x1) / 2, y0: (t0 + b0) / 2, x1: (x0 + x1) / 2 - W * 0.35 * (1 - q0), y1: H * (0.75 + 0.2 * (1 - q0)), w: abs(x1 - x0) * 1.6 }); } });
    /* far wall, panelled */
    c.fillStyle = '#3a2c22'; c.fillRect(fx, fy, fw, fh); for (i = 0; i < 5; i++) { c.strokeStyle = 'rgba(200,160,110,0.18)'; c.lineWidth = max(0.6, 0.7 * u); c.strokeRect(fx + fw * (0.04 + i * 0.19), fy + fh * 0.08, fw * 0.16, fh * 0.5); }
    /* floor: polished boards running away from us */
    c.fillStyle = lin(c, 0, fy + fh, 0, H, [[0, '#4a3020'], [1, '#7a5030']]); poly(c, [fx, fy + fh, fx + fw, fy + fh, W, H, 0, H]); c.fill();
    c.strokeStyle = 'rgba(30,18,10,0.35)'; c.lineWidth = max(0.6, 0.8 * u); for (i = 0; i <= 24; i++) { var fq = i / 24; c.beginPath(); c.moveTo(fx + fw * fq, fy + fh); c.lineTo(W * fq * 1.6 - W * 0.3, H); c.stroke(); }
    /* the dais and the plate */
    var dy = fy + fh, dw = fw * 0.5; c.fillStyle = '#5a3c24'; c.fillRect(cx - dw / 2, dy - fh * 0.18, dw, fh * 0.18); c.fillStyle = '#8a6040'; c.fillRect(cx - dw / 2 - 2 * u, dy - fh * 0.2, dw + 4 * u, 3 * u);
    var pr = fh * 0.2, py = dy - fh * 0.2 - pr * 1.3;
    c.fillStyle = '#3a2818'; c.fillRect(cx - 1.5 * u, py, 3 * u, pr * 1.3);
    c.fillStyle = rad(c, cx - pr * 0.3, py - pr * 0.3, 0, pr, [[0, '#fff4c8'], [0.4, '#d8a858'], [1, '#6a4420']]); circ(c, cx, py, pr); c.fill();
    c.strokeStyle = 'rgba(60,36,16,0.8)'; c.lineWidth = max(0.6, 0.7 * u); for (i = 1; i < 4; i++) { circ(c, cx, py, pr * i / 4); c.stroke(); }
    for (i = 0; i < 12; i++) { var a = i / 12 * TAU; c.beginPath(); c.moveTo(cx + cos(a) * pr * 0.8, py + sin(a) * pr * 0.8); c.lineTo(cx + cos(a) * pr, py + sin(a) * pr); c.stroke(); }
    /* rows of single desks, each with a chair, receding in a grid */
    var cols = wd ? 6 : 4, rowsN = 9, desks = [];
    for (k = rowsN - 1; k >= 0; k--) { var rq = pow((k + 1) / (rowsN + 1), 1.7), ry = fy + fh + (H * 0.98 - fy - fh) * rq, half = fw / 2 + (W * 0.62 - fw / 2) * rq * (wd ? 1 : 1.1), s = 0.25 + rq * 1.6;
      for (i = 0; i < cols; i++) { var dxp = cx - half + (2 * half) * (i + 0.5) / cols, w2 = 26 * u * s, h2 = 8 * u * s;
        c.fillStyle = 'rgba(0,0,0,0.3)'; ell(c, dxp, ry + 2 * u * s, w2 * 0.7, h2 * 0.5); c.fill();
        c.fillStyle = '#2a1a10'; c.fillRect(dxp - w2 * 0.45, ry - h2 * 1.6, 2 * u * s, h2 * 1.6); c.fillRect(dxp + w2 * 0.45 - 2 * u * s, ry - h2 * 1.6, 2 * u * s, h2 * 1.6);
        c.fillStyle = '#7a5232'; poly(c, [dxp - w2 / 2, ry - h2 * 1.6, dxp + w2 / 2, ry - h2 * 1.6, dxp + w2 * 0.42, ry - h2 * 2.4, dxp - w2 * 0.42, ry - h2 * 2.4]); c.fill();
        c.fillStyle = '#f2ead6'; poly(c, [dxp - w2 * 0.2, ry - h2 * 1.8, dxp + w2 * 0.1, ry - h2 * 1.8, dxp + w2 * 0.08, ry - h2 * 2.2, dxp - w2 * 0.18, ry - h2 * 2.2]); c.fill();
        c.fillStyle = '#3a2416'; c.fillRect(dxp - w2 * 0.2, ry - h2 * 0.2, w2 * 0.4, 1.6 * u * s); c.fillRect(dxp - w2 * 0.2, ry - h2 * 2.0, 1.6 * u * s, h2 * 1.8);
        if (k < 3) desks.push([dxp, ry - h2 * 2]); } }
    /* hanging lamps down the middle */
    var lamps = []; for (k = 0; k < 5; k++) { var lq = pow((k + 1) / 6, 1.5), ly = fy * (1 - lq) * 0.9 + H * 0.08 * lq + fy * 0.1, lx = cx, ls = 0.3 + lq * 1.2;
      c.strokeStyle = 'rgba(20,14,10,0.9)'; c.lineWidth = max(0.6, 0.8 * u * ls); c.beginPath(); c.moveTo(lx, fy - (fy) * (1 - lq) * 1.1); c.lineTo(lx, ly); c.stroke();
      c.fillStyle = '#c8a050'; poly(c, [lx - 6 * u * ls, ly, lx + 6 * u * ls, ly, lx + 3 * u * ls, ly - 4 * u * ls, lx - 3 * u * ls, ly - 4 * u * ls]); c.fill(); c.fillStyle = '#ffe8b0'; ell(c, lx, ly + 1.5 * u * ls, 4 * u * ls, 2 * u * ls); c.fill(); lamps.push([lx, ly + 2 * u * ls, ls]); }
    grain(c, W, H, 0.12); vig(c, W, H, 0.55);
    return { u: u, plate: [cx, py, pr], lamps: lamps, beams: wins };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, p = 0.8 + 0.2 * sin(t * 1.3), i;
    addGlow(g, function () {
      glow(g, d.plate[0], d.plate[1], d.plate[2] * 3.2, '#ffcf7a', 0.2 * p); glow(g, d.plate[0], d.plate[1], d.plate[2] * 1.1, '#fff4d0', 0.3 * p);
      for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i]; glow(g, l[0], l[1], 30 * u * l[2], '#ffd890', 0.32); }
      for (i = 0; i < d.beams.length; i++) { var b = d.beams[i]; glowE(g, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.w * 2.2, H * 0.06, '#fff0d0', 0.05); }
    });
    beamDust(g, t, d.beams, 46, '#fff4dc', u, 41);
  }
};

/* =============================================================== BATTLE FLOORS for these places (same pattern as art-p2.js: GT tile + cached arena painting + motion) */
var PBF = {};
function tlf(c, col) { c.fillStyle = col; c.fillRect(0, 0, TILE, TILE); }
function ringOut(c, W, H, M, col) { c.fillStyle = col; c.beginPath(); c.rect(-M, -M, W + 2 * M, H + 2 * M); c.rect(W, 0, -W, H); c.fill('evenodd'); }
function fringe(c, W, H, M, side, d, fn) { var L = side === 't' || side === 'b' ? W : H, n = Math.ceil((L + 2 * M) / d);
  for (var i = 0; i <= n; i++) { var a = -M + i * d; if (side === 't') fn(a, 0, i); else if (side === 'b') fn(a, H, i); else if (side === 'l') fn(0, a, i); else fn(W, a, i); } }
function wash(c, R, W, H, n, col, a, r0, r1) { for (var i = 0; i < n; i++) blob(c, R() * W, R() * H, r0 + R() * (r1 - r0), (r0 + R() * (r1 - r0)) * (0.5 + R() * 0.5), col, a); }

/* ---------- kagate: the flags inside the Collegium gate (the academy paints the gate itself; this is its battle floor): worn pale limestone, a carved seal in the middle, ivy beds, the hall front along the top ---------- */
GT.kagate = function (c, R) { tlf(c, '#b8a486');
  for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { var w = 32, x = i * w + (j % 2) * 16, y = j * 32; c.fillStyle = ['#bca88a', '#b4a084', '#c2ae90', '#b0a080'][floor(R() * 4)]; c.fillRect(x + 1, y + 1, w - 2, 30); c.fillRect(x + 1 - 64, y + 1, w - 2, 30); c.fillStyle = 'rgba(255,245,220,0.1)'; c.fillRect(x + 1, y + 1, w - 2, 1.2); }
  c.fillStyle = 'rgba(80,60,40,0.3)'; for (j = 0; j <= 2; j++) c.fillRect(0, j * 32 - 0.5, 64, 1); c.fillRect(-0.5, 0, 1, 32); c.fillRect(31.5, 0, 1, 32); c.fillRect(15.5, 32, 1, 32); c.fillRect(47.5, 32, 1, 32);
  X.speck(c, R, 26, ['rgba(90,70,50,0.14)', 'rgba(255,250,230,0.12)'], 1.1); };
PBF.kagate = { out: '#3a3028', paint: function (c, R, W, H, M) {
  var cx = W / 2, cy = H / 2, i;
  wash(c, R, W, H, 16, '#fff0d0', 0.1, 140, 300); wash(c, R, W, H, 10, '#6a5a48', 0.1, 120, 240);
  /* the seal: a ring of carved scales round an open book, worn shallow */
  c.strokeStyle = 'rgba(110,84,56,0.45)'; c.lineWidth = 4; circ(c, cx, cy, 150); c.stroke(); c.lineWidth = 2; circ(c, cx, cy, 128); c.stroke();
  for (i = 0; i < 16; i++) { var a = i / 16 * TAU; c.save(); c.translate(cx + cos(a) * 139, cy + sin(a) * 139); c.rotate(a + PI / 2); c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -5); c.lineTo(0, 5); c.moveTo(-6, 0); c.lineTo(-8, 4); c.lineTo(-4, 4); c.closePath(); c.moveTo(6, 0); c.lineTo(4, 4); c.lineTo(8, 4); c.closePath(); c.stroke(); c.restore(); }
  c.fillStyle = 'rgba(110,84,56,0.25)'; poly(c, [cx - 44, cy - 6, cx, cy - 20, cx + 44, cy - 6, cx + 44, cy + 26, cx, cy + 12, cx - 44, cy + 26]); c.fill(); c.strokeStyle = 'rgba(110,84,56,0.5)'; c.stroke(); c.beginPath(); c.moveTo(cx, cy - 20); c.lineTo(cx, cy + 12); c.stroke();
  /* footpaths worn darker, crossing the quad */
  c.strokeStyle = 'rgba(90,70,50,0.12)'; c.lineWidth = 60; c.beginPath(); c.moveTo(cx, -M); c.lineTo(cx, H + M); c.moveTo(-M, cy + 40); c.quadraticCurveTo(cx, cy - 30, W + M, cy + 60); c.stroke();
  ringOut(c, W, H, M, '#3a3028');
  /* top: the hall front, windows and a doorway */
  fringe(c, W, H, M, 't', 120, function (x, y, k) { c.fillStyle = '#c8ae88'; c.fillRect(x, -M, 120, M + 34); c.fillStyle = '#8a6e52'; c.fillRect(x, 30, 120, 4);
    c.fillStyle = k % 3 === 1 ? '#3a2618' : '#46566e'; c.beginPath(); c.moveTo(x + 40, 30); c.lineTo(x + 40, -10); c.arc(x + 60, -10, 20, PI, TAU); c.lineTo(x + 80, 30); c.fill();
    if (k % 3 !== 1) { c.fillStyle = 'rgba(255,240,200,0.35)'; c.fillRect(x + 44, -14, 6, 40); } });
  /* bottom: the top of the steps going down out of the quad */
  for (i = 0; i < 4; i++) { c.fillStyle = mix('#d8c09a', '#8a7050', i / 4); c.fillRect(-M, H - 8 + i * 18, W + 2 * M, 18); c.fillStyle = 'rgba(255,240,210,0.35)'; c.fillRect(-M, H - 8 + i * 18, W + 2 * M, 2); }
  /* sides: ivy beds against low walls */
  [0, 1].forEach(function (s) { var x0 = s ? W - 30 : -M, w0 = M + 30; c.fillStyle = '#8a7050'; c.fillRect(x0, -M, w0, H + 2 * M); c.fillStyle = '#c8ae88'; c.fillRect(s ? W - 30 : 22, -M, 8, H + 2 * M);
    for (var y = -M; y < H + M; y += 14) for (var j = 0; j < 3; j++) { c.fillStyle = mix('#1e3a22', '#4a6e34', R()); circ(c, (s ? W - 10 : 6) + (R() - 0.5) * 26, y + R() * 14, 6 + R() * 6); c.fill(); } });
} };

/* ---------- examhall: polished boards in a herringbone, faint chalk numbers where the desks stood, the dais at the top ---------- */
GT.examhall = function (c, R) { tlf(c, '#5a3a22');
  for (var j = 0; j < 8; j++) for (var i = 0; i < 4; i++) { var x = i * 16, y = j * 8; c.fillStyle = ['#5e3e26', '#563820', '#62422a', '#5a3a24'][floor(R() * 4)]; if ((i + j) % 2) c.fillRect(x + 0.5, y + 0.5, 15, 7); else c.fillRect(x + 0.5, y + 0.5, 15, 7);
    c.fillStyle = 'rgba(255,220,170,0.07)'; c.fillRect(x + 0.5, y + 0.5, 15, 1); c.fillStyle = 'rgba(20,10,4,0.4)'; c.fillRect(x + ((i + j) % 2 ? 15.5 : 0), y, 0.8, 8); }
  c.fillStyle = 'rgba(20,10,4,0.3)'; for (j = 0; j <= 8; j++) c.fillRect(0, j * 8, 64, 0.6); };
PBF.examhall = { out: '#120c08', paint: function (c, R, W, H, M) {
  var i, j;
  wash(c, R, W, H, 12, '#ffe0b0', 0.07, 140, 280);
  /* where the desks stood: square scuffs in rows, a number chalked by each */
  for (j = 1; j < 6; j++) for (i = 1; i < 8; i++) { var x = W * i / 8, y = H * j / 6; if (Math.hypot(x - W / 2, y - H / 2) < 160) continue; c.strokeStyle = 'rgba(30,18,10,0.25)'; c.lineWidth = 2; c.strokeRect(x - 22, y - 12, 44, 24); c.fillStyle = 'rgba(240,240,232,0.25)'; c.fillRect(x + 26, y - 10, 8, 2); c.fillRect(x + 26, y - 4, 6, 2); }
  /* light from the high windows on the right lying across the floor */
  for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,240,200,0.07)'; poly(c, [W + M, i * H / 6, W + M, i * H / 6 + 90, -M, i * H / 6 + 220, -M, i * H / 6 + 120]); c.fill(); }
  ringOut(c, W, H, M, '#120c08');
  /* top: the dais and the plate's stand */
  c.fillStyle = '#4a3020'; c.fillRect(-M, -M, W + 2 * M, M + 26); c.fillStyle = '#8a6040'; c.fillRect(-M, 22, W + 2 * M, 5);
  c.fillStyle = '#c8a050'; circ(c, W / 2, -8, 22); c.fill(); c.strokeStyle = '#6a4420'; c.lineWidth = 2; circ(c, W / 2, -8, 14); c.stroke();
  /* sides: panelled walls, a radiator under each window */
  [0, 1].forEach(function (s) { c.fillStyle = '#3a2c22'; c.fillRect(s ? W - 22 : -M, -M, M + 22, H + 2 * M); for (var y = 40; y < H; y += 170) { c.fillStyle = '#5a5048'; c.fillRect(s ? W - 20 : 2, y, 18, 70); c.fillStyle = 'rgba(255,250,230,0.25)'; for (var k = 0; k < 7; k++) c.fillRect(s ? W - 18 : 4, y + 6 + k * 9, 14, 2); } });
  /* bottom: the doors we came in by */
  c.fillStyle = '#2a1c12'; c.fillRect(-M, H - 6, W + 2 * M, M + 6); c.fillStyle = 'rgba(255,220,160,0.3)'; c.fillRect(-M, H - 6, W + 2 * M, 2);
} };

var FB = { key: null, cv: null, M: 60 };
var groundOld = ART.ground;
ART.ground = function (g, area, x0, y0, w, h, t) {
  var F = PBF.hasOwnProperty(area) ? PBF[area] : null;
  groundOld(g, area, x0, y0, w, h, t);
  if (!F || !g) return;
  try {
    var key = area + '|' + w + '|' + h, M = FB.M, SC = 0.7;
    if (FB.key !== key) { if (FB.cv) FB.cv.width = FB.cv.height = 0; FB.cv = null;
      var cv = X.mk((w + 2 * M) * SC, (h + 2 * M) * SC), c = cv.getContext('2d'); c.scale(SC, SC); c.translate(M, M); ringOut(c, w, h, M, F.out || '#000');
      F.paint(c, RNG(X.hashStr(area) + 13), w, h, M); FB.key = key; FB.cv = cv; }
    g.drawImage(FB.cv, x0 - M, y0 - M, w + 2 * M, h + 2 * M);
    if (F.dyn) { g.save(); g.translate(x0, y0); F.dyn(g, +t || 0, x0, y0, w, h); g.restore(); }
  } catch (e) { if (window.ASC_ART_DEBUG) console.error(e); }
};
ART.p2Floors = (ART.p2Floors || []).concat(Object.keys(PBF));

/* =============================================================== PROPS for these arenas (drawn standing, base at 0,0); lit ones join ART.p2Lit */
function ol(g) { g.strokeStyle = C(OUT); }
function addL(g, x, y, r, col, a) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, x, y, r, col, a); g.globalCompositeOperation = op; }
function box(g, x, y, w, h, d, top, side, front) { poly(g, [x, y, x, y - h, x + w, y - h, x + w, y]); fillS(g, front); poly(g, [x, y - h, x + d, y - h - d, x + w + d, y - h - d, x + w, y - h]); fillS(g, top); poly(g, [x + w, y, x + w, y - h, x + w + d, y - h - d, x + w + d, y - d]); fillS(g, side); }
var LIT = ART.p2Lit || {}; ART.p2Lit = LIT;
/* a school desk with a lifting lid and an inkwell */
DEC.p2bdesk = function (g) { shadowE(g, 2, 0, 15, 3.6); g.fillStyle = C('#2a1a10'); g.fillRect(-11, -9, 2, 9); g.fillRect(8, -9, 2, 9); box(g, -12, -9, 22, 5, 5, '#8a6040', '#3a2414', '#5a3a22'); g.fillStyle = C('#1a1410'); ell(g, 6, -15.5, 1.6, 0.8); g.fill(); g.fillStyle = C('#f2ead6'); poly(g, [-8, -15, -1, -15, 1, -17.5, -6, -17.5]); g.fill(); };
/* a long white banner on a stand */
DEC.p2bbanner = function (g, t, lw, x) { shadowE(g, 0, 0, 7, 2); poly(g, [-1, 0, -1, -44, 1, -44, 1, 0]); fillS(g, '#5a4630'); poly(g, [-6, 0, 0, -3, 6, 0]); fillS(g, '#5a4630'); g.fillStyle = C('#c8a050'); circ(g, 0, -45, 1.8); g.fill();
  var s = sin(t * 1.6 + x * 0.1) * 1.6; poly(g, [1, -42, 12, -42, 12 + s, -20, 6.5 + s * 0.6, -24, 1, -20]); fillS(g, '#f6f4ee'); g.fillStyle = C('#c8b890'); g.fillRect(3, -36, 7, 1.2); ol(g); };
/* a stone urn full of ivy */
DEC.p2bivy = function (g) { shadowE(g, 1, 0, 11, 3); poly(g, [-7, 0, -8, -8, -10, -10, 10, -10, 8, -8, 7, 0]); fillS(g, '#c8ae88'); var cs = ['#1e3a22', '#2e5028', '#4a6e34']; for (var i = 0; i < 9; i++) { g.fillStyle = C(cs[i % 3]); circ(g, -8 + (i * 37 % 17), -12 - (i * 23 % 9), 3.2 + (i % 3)); g.fill(); } g.strokeStyle = C('#2e5028'); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-8, -9); g.quadraticCurveTo(-12, -4, -10, 2); g.stroke(); ol(g); };
/* a tall brass candlestand, three candles */
DEC.p2bcandle = function (g, t, lw, x) { var fl = 0.88 + 0.08 * sin(t * 8 + x) + 0.04 * sin(t * 21 + x); addL(g, 0, -36, 26 * fl, '#ffd890', 0.5 * fl); shadowE(g, 0, 0, 6, 1.8);
  poly(g, [-5, 0, 0, -4, 5, 0]); fillS(g, '#a88040'); poly(g, [-1, -3, -1, -30, 1, -30, 1, -3]); fillS(g, '#a88040'); poly(g, [-9, -30, 9, -30, 8, -32, -8, -32]); fillS(g, '#a88040');
  for (var i = -1; i <= 1; i++) { g.fillStyle = C('#f4ecd8'); g.fillRect(i * 7 - 1.2, -38, 2.4, 6); g.fillStyle = C('#ffd070'); ell(g, i * 7, -40 - fl, 1.2, 2.2 * fl); g.fill(); } }; LIT.p2bcandle = [38, 0.85, 'torch'];
/* the measuring plate on its stand: a brass disc, faintly lit */
DEC.p2bplate = function (g, t, lw, x) { var p = 0.75 + 0.25 * sin(t * 1.5 + x); addL(g, 0, -28, 22 * p, '#ffcf7a', 0.4 * p); shadowE(g, 0, 0, 9, 2.6); box(g, -7, 0, 12, 6, 3, '#6a4a30', '#2a1a10', '#4a3020');
  poly(g, [-1, -6, -1, -20, 1, -20, 1, -6]); fillS(g, '#3a2818'); circ(g, 0, -28, 8.5); fillS(g, '#d8a858'); g.strokeStyle = C('#6a4420'); g.lineWidth = 0.8; circ(g, 0, -28, 5.5); g.stroke(); circ(g, 0, -28, 2.5); g.stroke(); g.fillStyle = C('#fff4c8'); circ(g, -2.5, -30.5, 1.6); g.fill(); ol(g); g.lineWidth = 1.4; }; LIT.p2bplate = [28, 0.6, 'lamp'];
/* a stack of exam papers on a chair */
DEC.p2bchair = function (g) { shadowE(g, 1, 0, 9, 2.4); g.fillStyle = C('#2a1a10'); g.fillRect(-6, -7, 1.6, 7); g.fillRect(4.4, -7, 1.6, 7); g.fillRect(4.4, -18, 1.6, 11); box(g, -7, -7, 12, 2, 3, '#7a5232', '#3a2414', '#5a3a22'); box(g, -5, -9, 8, 2.4, 2, '#f2ead6', '#d8ceb8', '#e8dfca'); ol(g); };
/* a chalkboard on an easel */
DEC.p2bboard = function (g) { shadowE(g, 0, 0, 12, 3); g.strokeStyle = C('#5a3e28'); g.lineWidth = 2; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-4, -30); g.moveTo(9, 0); g.lineTo(4, -30); g.moveTo(0, 0); g.lineTo(0, -24); g.stroke(); ol(g); g.lineWidth = 1.4;
  poly(g, [-11, -12, 11, -12, 10, -30, -10, -30]); fillS(g, '#24302a'); g.strokeStyle = 'rgba(240,240,232,0.7)'; g.lineWidth = 0.8; g.beginPath(); g.arc(-3, -21, 4, 0, TAU); g.moveTo(3, -24); g.lineTo(8, -24); g.moveTo(3, -20); g.lineTo(7, -20); g.stroke(); g.lineWidth = 1.4; };
})();
