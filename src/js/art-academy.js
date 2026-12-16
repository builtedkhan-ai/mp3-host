/* MEASURED - the academy opening (lead): the Collegium on the hill. Dialogue backgrounds, battle floors, arena edges
   and props for six new places: kagate (the gate at the top of the steps), kaclass (a classroom), kaboard (the great hall
   and the rank board), kayard (the drill yard), kapens (the pens under the yard), kacellar (the kitchen cellar).
   Battle tables (props per area, darkness, fog, music) live in engine/17e-academy.js. All art drawn in code.
   Looks aimed for (refs): old university quads in morning light (tall pale stone, long shadows, one bright sky);
   Victorian school rooms (rows of desks, slates, high windows, a stove); fencing salles and riding schools (raked
   sand, a gallery rail, brass and leather); stone undercrofts and stables (vaults, bars, straw, one shaft of light);
   kitchen cellars (brick barrel vaults, coal glow, sacks and strings of onions). */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC, TILE = X.TILE;
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, floor = Math.floor, abs = Math.abs, pow = Math.pow;
var lin = X.lin, rad = X.rad, glow = X.glow, glowE = X.glowE, poly = X.poly, ell = X.ell, circ = X.circ, shade = X.shade, rgba = X.rgba, RNG = X.RNG;
var C = X.C, fillS = X.fillS, shadowE = X.shadowE, OUT = X.OUT;

/* ------------------------------------------------------------ helpers */
function U(W, H) { return min(W, H) / 400; }
function room(W, H, vyF) { var S = max(W, H) * 0.5, vx = W / 2, vy = H * vyF; return { S: S, vx: vx, vy: vy, p: function (x, y, z) { return [vx + x * S / z, vy + y * S / z]; } }; }
function quad(c, a, b, d, e) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); }
function addGlow(g, fn) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; fn(); g.globalCompositeOperation = op; }
function vig(c, W, H, a) { X.vignette(c, W, H, a); }
function grainy(c, W, H, R, n, a) { for (var i = 0; i < n; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,' + a + ')' : 'rgba(0,0,0,' + a + ')'; c.fillRect(R() * W, R() * H, 1.2, 1.2); } }
/* a wall of courses of stone between two screen points, in one plane (for flat front walls) */
function stoneWall(c, x, y, w, h, rowH, base, R, jnt) {
  c.fillStyle = base; c.fillRect(x, y, w, h);
  for (var j = 0; j * rowH < h; j++) { var yy = y + j * rowH, off = (j % 2) * rowH * 0.9, bw = rowH * 1.8;
    for (var xx = x - off; xx < x + w; xx += bw) { c.fillStyle = shade(base, (R() - 0.5) * 0.14); c.fillRect(xx + 1, yy + 1, bw - 2, rowH - 2); }
    c.fillStyle = jnt; c.fillRect(x, yy, w, 1); }
}
/* soft light beam between two lines (additive) */
function beam(c, a, b, d, e, col, a0, a1) { var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; quad(c, a, b, d, e); c.fillStyle = lin(c, a[0], a[1], d[0], d[1], [[0, rgba(col, a0)], [1, rgba(col, a1)]]); c.fill(); c.globalCompositeOperation = op; }
function motes(g, R, n, x0, y0, x1, y1, t, u, col) { g.fillStyle = col; for (var i = 0; i < n; i++) { var x = x0 + R() * (x1 - x0) + sin(t * 0.4 + i) * 8 * u, y = y0 + ((R() + t * 0.01 * (0.4 + R())) % 1) * (y1 - y0); g.globalAlpha = 0.15 + 0.4 * abs(sin(t * 0.7 + i * 1.7)); g.fillRect(x, y, 1.3 * u, 1.3 * u); } g.globalAlpha = 1; }
/* figures seen from behind (a crowd), simple dark busts */
function crowd(c, R, x0, x1, y, n, u, col) { for (var i = 0; i < n; i++) { var x = x0 + (x1 - x0) * (i + R() * 0.8) / n, s = (8 + R() * 4) * u, yy = y + R() * 6 * u; c.fillStyle = shade(col, (R() - 0.5) * 0.3);
  c.beginPath(); c.ellipse(x, yy + s * 1.6, s * 1.25, s * 1.1, 0, PI, TAU); c.fill(); circ(c, x, yy, s * 0.62); c.fill(); } }

/* ============================================================ KAGATE: the Collegium gate at the top of the steps, early morning */
BG.kagate = {
  st: function (c, W, H, R) {
    var u = U(W, H), i, k, hz = H * 0.58;
    /* morning sky, pale gold under thin blue */
    c.fillStyle = lin(c, 0, 0, 0, hz, [[0, '#7c98c0'], [0.55, '#c4cfd8'], [1, '#f2dcb0']]); c.fillRect(0, 0, W, hz + 2);
    var sx = W * 0.82, sy = hz * 0.62; c.fillStyle = rad(c, sx, sy, 0, W * 0.5, [[0, 'rgba(255,236,190,0.75)'], [0.2, 'rgba(255,220,170,0.25)'], [1, 'rgba(255,220,170,0)']]); c.fillRect(0, 0, W, hz);
    for (i = 0; i < 7; i++) { var cx = R() * W, cy = hz * (0.12 + R() * 0.4), cw = (60 + R() * 140) * u; c.fillStyle = rgba('#fff4e0', 0.25 + R() * 0.2); ell(c, cx, cy, cw, cw * 0.09); c.fill(); }
    /* the city far below on both sides: hazy roofs */
    for (k = 0; k < 2; k++) { var side = k ? 1 : -1, base = hz + 6 * u;
      for (i = 0; i < 26; i++) { var bx = side < 0 ? R() * W * 0.3 : W * 0.7 + R() * W * 0.3, bw = (10 + R() * 22) * u, bh = (8 + R() * 26) * u; c.fillStyle = rgba('#8a90a8', 0.55 + R() * 0.2); c.fillRect(bx, base - bh, bw, bh + 2); poly(c, [bx - 2 * u, base - bh, bx + bw / 2, base - bh - bw * 0.35, bx + bw + 2 * u, base - bh]); c.fill(); } }
    c.fillStyle = lin(c, 0, hz - 20 * u, 0, hz + 30 * u, [[0, 'rgba(240,220,190,0)'], [1, 'rgba(240,220,190,0.7)']]); c.fillRect(0, hz - 20 * u, W, 50 * u);
    /* the Collegium: a long pale front with two towers and the gatehouse in the middle */
    var fx0 = W * 0.16, fx1 = W * 0.84, ftop = hz - 120 * u, fb = hz + 30 * u;
    stoneWall(c, fx0, ftop, fx1 - fx0, fb - ftop, 9 * u, '#cbbfa8', R, 'rgba(90,76,60,0.28)');
    c.fillStyle = 'rgba(90,70,50,0.18)'; c.fillRect(fx0, ftop, fx1 - fx0, 6 * u);
    for (i = 0; i < 12; i++) { var wx = fx0 + (i + 0.5) * (fx1 - fx0) / 12 - 4 * u; if (abs(wx + 4 * u - W / 2) < 60 * u) continue; var wy = ftop + 22 * u;
      for (k = 0; k < 2; k++) { var yy = wy + k * 42 * u; c.fillStyle = '#3a3a48'; c.fillRect(wx, yy + 8 * u, 8 * u, 20 * u); c.beginPath(); c.arc(wx + 4 * u, yy + 8 * u, 4 * u, PI, TAU); c.fill(); c.fillStyle = 'rgba(255,230,180,0.35)'; c.fillRect(wx + 1 * u, yy + 9 * u, 2 * u, 18 * u); } }
    [[fx0 - 8 * u, 50], [fx1 - 34 * u, 50]].forEach(function (tw) { var tx = tw[0], tt = ftop - tw[1] * u * 1.4;
      stoneWall(c, tx, tt, 42 * u, fb - tt, 9 * u, '#d4c8b0', R, 'rgba(90,76,60,0.3)');
      c.fillStyle = '#5a5a6e'; poly(c, [tx - 4 * u, tt, tx + 21 * u, tt - 46 * u, tx + 46 * u, tt]); c.fill();
      c.fillStyle = 'rgba(255,230,190,0.35)'; poly(c, [tx + 21 * u, tt - 46 * u, tx + 46 * u, tt, tx + 32 * u, tt]); c.fill();
      c.fillStyle = '#2e2e3a'; c.fillRect(tx + 16 * u, tt + 18 * u, 10 * u, 16 * u);
      c.strokeStyle = '#6a5a3a'; c.lineWidth = max(1, u); c.beginPath(); c.moveTo(tx + 21 * u, tt - 46 * u); c.lineTo(tx + 21 * u, tt - 70 * u); c.stroke(); });
    /* the gatehouse arch and the iron gates */
    var gx = W / 2, gw = 70 * u, gt = hz - 76 * u, gb = fb;
    stoneWall(c, gx - gw, gt - 40 * u, gw * 2, gb - gt + 40 * u, 10 * u, '#bdb098', R, 'rgba(80,66,50,0.35)');
    c.fillStyle = '#c8b890'; c.fillRect(gx - gw - 4 * u, gt - 44 * u, gw * 2 + 8 * u, 8 * u);
    var aw = 40 * u; c.fillStyle = '#20202a'; c.beginPath(); c.moveTo(gx - aw, gb); c.lineTo(gx - aw, gt + aw); c.arc(gx, gt + aw, aw, PI, TAU); c.lineTo(gx + aw, gb); c.closePath(); c.fill();
    /* the yard beyond the arch, lit */
    c.save(); c.clip(); c.fillStyle = lin(c, 0, gt, 0, gb, [[0, '#8a8070'], [1, '#c8b890']]); c.fillRect(gx - aw, gt + aw * 0.9, aw * 2, gb - gt); c.restore();
    c.strokeStyle = '#1a1a20'; c.lineWidth = max(1.4, 2 * u);
    for (i = -5; i <= 5; i++) { var bx2 = gx + i * aw / 5.5; c.beginPath(); c.moveTo(bx2, gb); c.lineTo(bx2, gt + aw - sqrtArc(aw, bx2 - gx)); c.stroke(); c.fillStyle = '#c8a050'; c.beginPath(); c.moveTo(bx2 - 2 * u, gt + aw - sqrtArc(aw, bx2 - gx)); c.lineTo(bx2, gt + aw - sqrtArc(aw, bx2 - gx) - 6 * u); c.lineTo(bx2 + 2 * u, gt + aw - sqrtArc(aw, bx2 - gx)); c.fill(); }
    c.beginPath(); c.moveTo(gx - aw, gt + aw + 30 * u); c.lineTo(gx + aw, gt + aw + 30 * u); c.moveTo(gx - aw, gb - 16 * u); c.lineTo(gx + aw, gb - 16 * u); c.stroke();
    /* the crest over the arch: a set of scales inside a ring */
    c.strokeStyle = '#c8a050'; c.lineWidth = max(1.2, 1.6 * u); circ(c, gx, gt - 14 * u, 13 * u); c.stroke();
    c.beginPath(); c.moveTo(gx, gt - 24 * u); c.lineTo(gx, gt - 6 * u); c.moveTo(gx - 9 * u, gt - 18 * u); c.lineTo(gx + 9 * u, gt - 18 * u); c.stroke();
    c.beginPath(); c.arc(gx - 8 * u, gt - 13 * u, 3 * u, 0, PI); c.arc(gx + 8 * u, gt - 13 * u, 3 * u, 0, PI); c.stroke();
    /* the steps coming up from the bottom of the frame */
    var st0 = gb, n = 14;
    for (i = 0; i < n; i++) { var f = i / n, y0 = st0 + pow(f, 1.6) * (H - st0) * 1.05, y1 = st0 + pow((i + 1) / n, 1.6) * (H - st0) * 1.05, hw = aw * 1.2 + f * W * 0.5;
      c.fillStyle = shade('#b8ab90', -0.05 + (i % 2) * 0.04 - f * 0.12); c.fillRect(gx - hw, y0, hw * 2, y1 - y0 + 1);
      c.fillStyle = 'rgba(255,240,210,0.35)'; c.fillRect(gx - hw, y0, hw * 2, max(1, 1.2 * u));
      c.fillStyle = 'rgba(40,30,20,0.35)'; c.fillRect(gx - hw, y1 - max(1, 1.5 * u), hw * 2, max(1, 1.5 * u));
      if (i === 5 || i === 9) { c.strokeStyle = 'rgba(40,30,20,0.6)'; c.lineWidth = max(0.8, u); var cx0 = gx + (i === 5 ? -0.3 : 0.25) * hw; c.beginPath(); c.moveTo(cx0, y0 + 1); c.lineTo(cx0 + 4 * u, y0 + (y1 - y0) * 0.4); c.lineTo(cx0 - 2 * u, y0 + (y1 - y0) * 0.7); c.lineTo(cx0 + 3 * u, y1); c.stroke(); } }
    /* low walls beside the steps */
    c.fillStyle = '#a89a80'; poly(c, [gx - aw * 1.3, gb, gx - aw * 1.3, gb - 10 * u, 0, H - 30 * u, 0, H]); c.fill(); poly(c, [gx + aw * 1.3, gb, gx + aw * 1.3, gb - 10 * u, W, H - 30 * u, W, H]); c.fill();
    c.fillStyle = 'rgba(255,240,200,0.3)'; poly(c, [gx - aw * 1.3, gb - 10 * u, 0, H - 30 * u, 0, H - 27 * u, gx - aw * 1.3, gb - 8 * u]); c.fill();
    vig(c, W, H, 0.35); grainy(c, W, H, R, 500, 0.03);
    var flags = []; [[fx0 + 13 * u, ftop - 70 * u - 20 * u], [fx1 - 13 * u, ftop - 70 * u - 20 * u]].forEach(function (p) { flags.push(p); });
    return { u: u, flags: flags, sun: [sx, sy], gate: [gx, gt + aw, aw], fx: [fx0, fx1, ftop] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    for (i = 0; i < d.flags.length; i++) { var p = d.flags[i]; g.fillStyle = '#7a1e2a'; g.beginPath(); g.moveTo(p[0], p[1]);
      for (var k = 0; k <= 8; k++) { var f = k / 8; g.lineTo(p[0] + f * 26 * u, p[1] + sin(t * 4 + f * 5 + i) * 2.5 * u * f); }
      for (k = 8; k >= 0; k--) { f = k / 8; g.lineTo(p[0] + f * 26 * u, p[1] + 12 * u + sin(t * 4 + f * 5 + i + 0.4) * 2.5 * u * f); } g.closePath(); g.fill();
      g.fillStyle = '#c8a050'; g.fillRect(p[0] + 8 * u, p[1] + 5 * u + sin(t * 4 + 2 + i) * u, 6 * u, 2 * u); }
    /* birds over the roofs */
    g.strokeStyle = 'rgba(40,40,60,0.7)'; g.lineWidth = max(1, u);
    for (i = 0; i < 5; i++) { var bx = ((t * 12 * (0.6 + i * 0.15) + i * 140) % (W + 80)) - 40, by = d.fx[2] - 60 * u - i * 12 * u + sin(t + i) * 6 * u, fl = sin(t * 8 + i * 2) * 3 * u;
      g.beginPath(); g.moveTo(bx - 5 * u, by - fl); g.quadraticCurveTo(bx - 2 * u, by - 2 * u, bx, by); g.quadraticCurveTo(bx + 2 * u, by - 2 * u, bx + 5 * u, by - fl); g.stroke(); }
    addGlow(g, function () { glow(g, d.sun[0], d.sun[1], 70 * u * (1 + 0.03 * sin(t)), '#fff0c8', 0.25); glowE(g, d.gate[0], d.gate[1] + d.gate[2], d.gate[2] * 1.1, d.gate[2] * 1.6, '#ffe8b0', 0.12); });
  }
};
function sqrtArc(r, dx) { var q = r * r - dx * dx; return q > 0 ? Math.sqrt(q) : 0; }

/* ============================================================ KACLASS: a classroom (slates, high windows, a stove, a teacher's desk) */
BG.kaclass = {
  st: function (c, W, H, R) {
    var u = U(W, H), Rm = room(W, H, 0.42), P = Rm.p, zb = 4.2, Yf = 1.1, Yc = -1.5, i, k, z;
    c.fillStyle = '#2a2420'; c.fillRect(0, 0, W, H);
    quad(c, P(-1, Yc, 1), P(1, Yc, 1), P(1, Yc, zb), P(-1, Yc, zb)); c.fillStyle = '#3c342c'; c.fill();
    quad(c, P(-1, Yf, zb), P(1, Yf, zb), P(1, Yf, 1), P(-1, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#4a3828'], [1, '#6e5238']]); c.fill();
    /* plaster walls: green below a dado rail, cream above */
    function wall(side) { quad(c, P(side, Yc, 1), P(side, Yc, zb), P(side, Yf, zb), P(side, Yf, 1)); c.fillStyle = side < 0 ? '#c8bca0' : '#bcb094'; c.fill();
      quad(c, P(side, 0.2, 1), P(side, 0.2, zb), P(side, Yf, zb), P(side, Yf, 1)); c.fillStyle = side < 0 ? '#4a5a44' : '#42523e'; c.fill();
      quad(c, P(side, 0.17, 1), P(side, 0.17, zb), P(side, 0.23, zb), P(side, 0.23, 1)); c.fillStyle = '#6a5032'; c.fill(); }
    wall(-1); wall(1);
    var b0 = P(-1, Yc, zb), b1 = P(1, Yf, zb); c.fillStyle = '#d0c4a8'; c.fillRect(b0[0], b0[1], b1[0] - b0[0], b1[1] - b0[1]);
    var dr = P(-1, 0.2, zb); c.fillStyle = '#4e5e48'; c.fillRect(b0[0], dr[1], b1[0] - b0[0], b1[1] - dr[1]);
    /* the big slate board on the back wall with chalk: rings, arrows and a list of names */
    var s0 = P(-0.62, -0.95, zb), s1 = P(0.62, 0.05, zb), sw = s1[0] - s0[0], sh = s1[1] - s0[1];
    c.fillStyle = '#5a4028'; c.fillRect(s0[0] - 4 * u, s0[1] - 4 * u, sw + 8 * u, sh + 8 * u); c.fillStyle = '#26302c'; c.fillRect(s0[0], s0[1], sw, sh);
    c.strokeStyle = 'rgba(230,236,230,0.65)'; c.lineWidth = max(0.8, u);
    circ(c, s0[0] + sw * 0.2, s0[1] + sh * 0.45, sh * 0.25); c.stroke(); circ(c, s0[0] + sw * 0.2, s0[1] + sh * 0.45, sh * 0.13); c.stroke();
    for (i = 0; i < 6; i++) { var a = i / 6 * TAU; c.beginPath(); c.moveTo(s0[0] + sw * 0.2 + cos(a) * sh * 0.27, s0[1] + sh * 0.45 + sin(a) * sh * 0.27); c.lineTo(s0[0] + sw * 0.2 + cos(a) * sh * 0.36, s0[1] + sh * 0.45 + sin(a) * sh * 0.36); c.stroke(); }
    c.beginPath(); c.moveTo(s0[0] + sw * 0.36, s0[1] + sh * 0.45); c.lineTo(s0[0] + sw * 0.5, s0[1] + sh * 0.45); c.lineTo(s0[0] + sw * 0.47, s0[1] + sh * 0.4); c.moveTo(s0[0] + sw * 0.5, s0[1] + sh * 0.45); c.lineTo(s0[0] + sw * 0.47, s0[1] + sh * 0.5); c.stroke();
    for (i = 0; i < 6; i++) { var ly = s0[1] + sh * (0.15 + i * 0.13), lw = sw * (0.18 + R() * 0.2); c.beginPath(); c.moveTo(s0[0] + sw * 0.58, ly); for (k = 0; k < 10; k++) c.lineTo(s0[0] + sw * 0.58 + lw * k / 9, ly + (R() - 0.5) * 2 * u); c.stroke(); }
    c.fillStyle = 'rgba(230,236,230,0.15)'; c.fillRect(s0[0] + sw * 0.05, s0[1] + sh * 0.8, sw * 0.4, sh * 0.06);
    c.fillStyle = '#6a4a2c'; c.fillRect(s0[0] - 4 * u, s1[1] + 4 * u, sw + 8 * u, 3 * u); c.fillStyle = '#f0f0e8'; c.fillRect(s0[0] + sw * 0.3, s1[1] + 2.5 * u, 6 * u, 1.6 * u);
    /* three tall windows on the left wall, morning light falling across the room */
    var wins = [];
    for (i = 0; i < 3; i++) { var z0 = 1.35 + i * 0.9, z1 = z0 + 0.45, a0 = P(-1, -1.25, z0), a1 = P(-1, -1.25, z1), a2 = P(-1, 0.1, z1), a3 = P(-1, 0.1, z0);
      quad(c, a0, a1, a2, a3); c.fillStyle = lin(c, 0, a0[1], 0, a3[1], [[0, '#b8d0e8'], [1, '#f0e8d0']]); c.fill();
      c.strokeStyle = '#4a3a2a'; c.lineWidth = max(1, 1.5 * u); c.stroke(); var m0 = P(-1, -1.25, (z0 + z1) / 2), m1 = P(-1, 0.1, (z0 + z1) / 2); c.beginPath(); c.moveTo(m0[0], m0[1]); c.lineTo(m1[0], m1[1]);
      for (k = 1; k < 4; k++) { var yy = -1.25 + k * 1.35 / 4, q0 = P(-1, yy, z0), q1 = P(-1, yy, z1); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); } c.stroke();
      var f0 = P(-0.1, Yf, z0 + 0.4), f1 = P(0.25, Yf, z1 + 0.5); wins.push([a0, a1, f1, f0]); beam(c, a0, a1, f1, f0, '#fff0c8', 0.18, 0.03);
      quad(c, P(-0.3, Yf, z0 + 0.2), P(0.1, Yf, z1 + 0.3), P(0.4, Yf, z1 + 0.6), P(0, Yf, z0 + 0.5)); c.fillStyle = 'rgba(255,236,190,0.12)'; c.fill(); }
    /* rows of desks */
    for (k = 0; k < 4; k++) for (i = 0; i < 3; i++) { var dz = 3.55 - k * 0.62, dx = -0.6 + i * 0.6, dt = P(dx - 0.2, 0.55, dz), dt2 = P(dx + 0.2, 0.55, dz), db = P(dx + 0.2, 0.55, dz - 0.18), da = P(dx - 0.2, 0.55, dz - 0.18);
      quad(c, da, db, dt2, dt); c.fillStyle = shade('#7a5634', -0.1 * (3 - k) * 0.3); c.fill();
      var fr = P(dx - 0.2, 0.62, dz - 0.18), fr2 = P(dx + 0.2, 0.62, dz - 0.18); c.fillStyle = '#4a321e'; c.fillRect(da[0], da[1], db[0] - da[0], fr[1] - da[1]);
      var lg1 = P(dx - 0.18, Yf, dz - 0.16), lg2 = P(dx + 0.18, Yf, dz - 0.16); c.fillStyle = '#2a2018'; c.fillRect(fr[0] + 1, fr[1], max(1.5, 2 * u * 3 / dz), lg1[1] - fr[1]); c.fillRect(fr2[0] - 3 * u * 3 / dz, fr2[1], max(1.5, 2 * u * 3 / dz), lg2[1] - fr2[1]);
      if (R() < 0.6) { var sl = P(dx - 0.05 + (R() - 0.5) * 0.15, 0.55, dz - 0.08), ss = Rm.S / dz * 0.07; c.fillStyle = '#3a4440'; c.fillRect(sl[0] - ss, sl[1] - ss * 0.35, ss * 2, ss * 0.6); c.strokeStyle = '#8a6a3a'; c.lineWidth = 1; c.strokeRect(sl[0] - ss, sl[1] - ss * 0.35, ss * 2, ss * 0.6); } }
    /* the teacher's desk at the front with a lamp and the brass listening plate */
    var tz = 3.9, tl = P(0.25, 0.42, tz), tr = P(0.85, 0.42, tz), tb = P(0.85, 0.42, tz - 0.25), ta = P(0.25, 0.42, tz - 0.25);
    quad(c, ta, tb, tr, tl); c.fillStyle = '#5a3a22'; c.fill(); var tf = P(0.25, Yf, tz - 0.25); c.fillStyle = '#3a2414'; c.fillRect(ta[0], ta[1], tb[0] - ta[0], tf[1] - ta[1]);
    var pl = P(0.55, 0.42, tz - 0.12), ps = Rm.S / tz * 0.06; c.fillStyle = lin(c, pl[0] - ps, 0, pl[0] + ps, 0, [[0, '#8a6020'], [0.5, '#f0cc70'], [1, '#7a5018']]); ell(c, pl[0], pl[1] - ps * 0.2, ps, ps * 0.35); c.fill();
    c.strokeStyle = 'rgba(60,40,10,0.7)'; c.lineWidth = 0.8; ell(c, pl[0], pl[1] - ps * 0.2, ps * 0.6, ps * 0.2); c.stroke();
    /* the iron stove in the right corner with its pipe */
    var sv = P(0.88, Yf, 3.0), sz = Rm.S / 3.0 * 0.18; c.fillStyle = '#1e1c1c'; c.fillRect(sv[0] - sz * 0.5, sv[1] - sz * 1.1, sz, sz * 1.1); c.fillStyle = '#ff9a40'; c.fillRect(sv[0] - sz * 0.25, sv[1] - sz * 0.6, sz * 0.5, sz * 0.18);
    c.fillStyle = '#2a2626'; c.fillRect(sv[0] - sz * 0.1, P(0, Yc, 3)[1], sz * 0.2, sv[1] - sz * 1.1 - P(0, Yc, 3)[1]);
    vig(c, W, H, 0.45); grainy(c, W, H, R, 400, 0.03);
    return { u: u, wins: wins, stove: [sv[0], sv[1] - sz * 0.5, sz], plate: [pl[0], pl[1], ps] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, R = RNG(31);
    addGlow(g, function () { var f = 0.85 + 0.15 * sin(t * 7) * sin(t * 3.1); glow(g, d.stove[0], d.stove[1], d.stove[2] * 1.4 * f, '#ff9a50', 0.35); glow(g, d.plate[0], d.plate[1], d.plate[2] * 1.8, '#ffe0a0', 0.12 + 0.06 * sin(t * 1.5)); });
    for (var i = 0; i < d.wins.length; i++) { var b = d.wins[i]; motes(g, R, 14, min(b[0][0], b[3][0]), b[0][1], max(b[1][0], b[2][0]), b[2][1], t, u, '#fff8e0'); }
  }
};

/* ============================================================ KABOARD: the great hall and the rank board */
BG.kaboard = {
  st: function (c, W, H, R) {
    var u = U(W, H), Rm = room(W, H, 0.36), P = Rm.p, zb = 5, Yf = 1.2, Yc = -2.1, i, k, z;
    c.fillStyle = '#18140f'; c.fillRect(0, 0, W, H);
    quad(c, P(-1.2, Yf, zb), P(1.2, Yf, zb), P(1.2, Yf, 1), P(-1.2, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#3a3026'], [1, '#5a4a38']]); c.fill();
    for (k = 0; k < 9; k++) for (i = -4; i <= 4; i++) { if ((i + k) % 2) continue; var zz = 1 + k * (zb - 1) / 9, zz2 = 1 + (k + 1) * (zb - 1) / 9; quad(c, P(i * 0.28, Yf, zz2), P((i + 1) * 0.28, Yf, zz2), P((i + 1) * 0.28, Yf, zz), P(i * 0.28, Yf, zz)); c.fillStyle = 'rgba(20,14,10,0.25)'; c.fill(); }
    function side(sx) { quad(c, P(sx, Yc, 1), P(sx, Yc, zb), P(sx, Yf, zb), P(sx, Yf, 1)); c.fillStyle = '#5a4a3a'; c.fill();
      for (z = 1.3; z < zb; z += 0.9) { var a0 = P(sx, -1.7, z), a1 = P(sx, -1.7, z + 0.35), a2 = P(sx, -0.6, z + 0.35), a3 = P(sx, -0.6, z); quad(c, a0, a1, a2, a3); c.fillStyle = '#9ab0c8'; c.fill(); c.strokeStyle = '#2a2018'; c.lineWidth = max(1, u); c.stroke();
        quad(c, P(sx, Yc, z - 0.08), P(sx, Yc, z), P(sx, Yf, z), P(sx, Yf, z - 0.08)); c.fillStyle = '#3e3226'; c.fill(); }
      quad(c, P(sx, 0.4, 1), P(sx, 0.4, zb), P(sx, Yf, zb), P(sx, Yf, 1)); c.fillStyle = '#3a2a1c'; c.fill(); }
    side(-1.2); side(1.2);
    var bw0 = P(-1.2, Yc, zb), bw1 = P(1.2, Yf, zb); c.fillStyle = '#4e4032'; c.fillRect(bw0[0], bw0[1], bw1[0] - bw0[0], bw1[1] - bw0[1]);
    /* the board: tall dark wood, sixty gilded name strips in two columns */
    var B0 = P(-0.75, -1.85, zb - 0.05), B1 = P(0.75, 0.85, zb - 0.05), bw = B1[0] - B0[0], bh = B1[1] - B0[1];
    c.fillStyle = '#2a1a10'; c.fillRect(B0[0] - 5 * u, B0[1] - 12 * u, bw + 10 * u, bh + 16 * u);
    c.fillStyle = '#c8a050'; c.fillRect(B0[0] - 5 * u, B0[1] - 12 * u, bw + 10 * u, 3 * u); c.fillRect(B0[0] + bw * 0.3, B0[1] - 10 * u, bw * 0.4, 6 * u);
    c.fillStyle = '#3a2416'; c.fillRect(B0[0], B0[1], bw, bh);
    var rows = 30, rh = bh / rows;
    for (k = 0; k < 2; k++) for (i = 0; i < rows; i++) { var x = B0[0] + k * bw / 2 + bw * 0.03, y = B0[1] + i * rh + rh * 0.2, w = bw / 2 - bw * 0.06, gilt = (k === 0 && i < 3);
      c.fillStyle = gilt ? '#f0cc70' : rgba('#d8b060', 0.5 + R() * 0.25); c.fillRect(x, y, w * 0.12, rh * 0.6);
      c.fillStyle = gilt ? '#f8dc90' : rgba('#d8b060', 0.35 + R() * 0.3); c.fillRect(x + w * 0.18, y, w * (0.4 + R() * 0.4), rh * 0.6); }
    var line = B0[1] + rows * rh * (50 / 60) * 2 - bh, ly = B0[1] + 20 * rh; c.fillStyle = '#a02a20'; c.fillRect(B0[0] + bw / 2, ly - 0.6 * u, bw / 2, max(1, 1.4 * u));
    /* the painter's ladder leaning on the board */
    var la = P(0.6, -0.6, zb - 0.2), lb = P(0.95, Yf, zb - 0.5); c.strokeStyle = '#7a5a34'; c.lineWidth = max(1.2, 1.8 * u);
    c.beginPath(); c.moveTo(la[0], la[1]); c.lineTo(lb[0], lb[1]); c.moveTo(la[0] + 10 * u, la[1]); c.lineTo(lb[0] + 14 * u, lb[1]); c.stroke();
    for (i = 1; i < 10; i++) { var f = i / 10; c.beginPath(); c.moveTo(la[0] + (lb[0] - la[0]) * f, la[1] + (lb[1] - la[1]) * f); c.lineTo(la[0] + 10 * u + (lb[0] + 4 * u - la[0]) * f, la[1] + (lb[1] - la[1]) * f); c.stroke(); }
    /* hammerbeam roof and two iron candle wheels */
    var wheels = [];
    for (z = 1.4; z < zb; z += 0.7) { var r0 = P(-1.2, Yc, z), r1 = P(1.2, Yc, z), mid = P(0, Yc - 0.5, z); c.strokeStyle = '#1a120c'; c.lineWidth = max(2, 6 * u / z); c.beginPath(); c.moveTo(r0[0], r0[1]); c.lineTo(mid[0], mid[1]); c.lineTo(r1[0], r1[1]); c.stroke(); }
    [2.0, 3.4].forEach(function (zw) { var wc = P(0, -1.0, zw), wr = Rm.S / zw * 0.28; c.strokeStyle = '#1a1410'; c.lineWidth = max(1, 2 * u); c.beginPath(); c.moveTo(wc[0], P(0, Yc, zw)[1]); c.lineTo(wc[0], wc[1]); c.stroke(); ell(c, wc[0], wc[1], wr, wr * 0.18); c.stroke();
      var cs = []; for (var j = 0; j < 10; j++) { var a = j / 10 * TAU, cx = wc[0] + cos(a) * wr, cy = wc[1] + sin(a) * wr * 0.18; c.fillStyle = '#f0e8d0'; c.fillRect(cx - 1 * u, cy - 5 * u, 2 * u, 5 * u); cs.push([cx, cy - 6 * u]); } wheels.push({ c: cs, r: wr }); });
    /* the crowd of students at the board, from behind */
    crowd(c, R, W * 0.05, W * 0.95, H * 0.78, 16, u * 1.6, '#1e2230');
    crowd(c, R, -W * 0.05, W * 1.05, H * 0.88, 11, u * 2.2, '#141820');
    vig(c, W, H, 0.5); grainy(c, W, H, R, 400, 0.03);
    return { u: u, wheels: wheels, board: [B0[0], B0[1], bw, bh] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u;
    addGlow(g, function () { for (var i = 0; i < d.wheels.length; i++) { var w = d.wheels[i]; for (var j = 0; j < w.c.length; j++) { var p = w.c[j], f = 0.8 + 0.2 * sin(t * 9 + j * 2.3 + i); glow(g, p[0], p[1], 6 * u * f, '#ffd890', 0.6); } glowE(g, w.c[0][0] - w.r, w.c[0][1] + 10 * u, w.r * 1.6, w.r * 0.8, '#ffc870', 0.18); }
      glowE(g, d.board[0] + d.board[2] / 2, d.board[1] + d.board[3] * 0.1, d.board[2] * 0.5, d.board[3] * 0.15, '#ffd890', 0.08 + 0.03 * sin(t * 1.7)); });
  }
};

/* ============================================================ KAYARD: the drill yard (raked sand, high walls, gallery, brass rings) */
BG.kayard = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.44, i, k;
    c.fillStyle = lin(c, 0, 0, 0, hz, [[0, '#8aa4c8'], [1, '#dcd8c8']]); c.fillRect(0, 0, W, hz);
    for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, R() * W, hz * (0.1 + R() * 0.3), (40 + R() * 90) * u, (5 + R() * 5) * u); c.fill(); }
    /* the far wall with the gallery on top */
    var wt = hz - 70 * u, wb = hz + 40 * u;
    for (i = 0; i < 5; i++) { var tx = R() * W, th = (40 + R() * 60) * u; c.fillStyle = '#b8ae98'; c.fillRect(tx, wt - th, (16 + R() * 20) * u, th); c.fillStyle = '#5a5a6e'; poly(c, [tx - 3 * u, wt - th, tx + 12 * u, wt - th - 18 * u, tx + 30 * u, wt - th]); c.fill(); }
    stoneWall(c, 0, wt, W, wb - wt, 8 * u, '#b0a48a', R, 'rgba(80,66,50,0.3)');
    c.fillStyle = '#6a5030'; c.fillRect(0, wt + 18 * u, W, 4 * u);
    for (i = 0; i * 14 * u < W; i++) { c.fillStyle = '#5a4028'; c.fillRect(i * 14 * u, wt + 6 * u, 2 * u, 12 * u); }
    c.fillStyle = '#5a4028'; c.fillRect(0, wt + 4 * u, W, 3 * u);
    crowd(c, R, W * 0.1, W * 0.35, wt + 4 * u, 6, u * 0.7, '#3a3a4e'); crowd(c, R, W * 0.6, W * 0.9, wt + 4 * u, 5, u * 0.7, '#3e3a48');
    /* the construct gates: three iron doors in the wall */
    [0.2, 0.5, 0.8].forEach(function (f) { var gx = W * f, gw = 24 * u, gt = wb - 46 * u; c.fillStyle = '#2a2622'; c.fillRect(gx - gw, gt + gw * 0.5, gw * 2, wb - gt - gw * 0.5); c.beginPath(); c.arc(gx, gt + gw * 0.5, gw, PI, TAU); c.fill();
      c.strokeStyle = '#4a4440'; c.lineWidth = max(1, 1.5 * u); for (var j = -3; j <= 3; j++) { c.beginPath(); c.moveTo(gx + j * gw / 3.5, wb); c.lineTo(gx + j * gw / 3.5, gt + gw * 0.5 - sqrtArc(gw, j * gw / 3.5)); c.stroke(); }
      c.fillStyle = '#c8a050'; c.fillRect(gx - 3 * u, gt + 2 * u, 6 * u, 4 * u); });
    /* the sand, raked, with long shadows of the wall */
    c.fillStyle = lin(c, 0, wb, 0, H, [[0, '#c8b48c'], [1, '#e4d2a8']]); c.fillRect(0, wb, W, H - wb);
    c.fillStyle = 'rgba(80,60,40,0.22)'; poly(c, [0, wb, W, wb, W * 0.9, wb + 26 * u, 0, wb + 40 * u]); c.fill();
    c.strokeStyle = 'rgba(120,96,64,0.35)'; c.lineWidth = max(0.7, 0.8 * u);
    for (k = 0; k < 26; k++) { var y = wb + pow(k / 26, 1.5) * (H - wb), amp = (1 + k * 0.1) * u; c.beginPath(); for (var x = 0; x <= W; x += 10 * u) c.lineTo(x, y + sin(x * 0.03 + k) * amp); c.stroke(); }
    /* two brass target rings in the sand, in perspective */
    var rings = [];
    [[0.3, 0.72, 46], [0.72, 0.66, 36]].forEach(function (r) { var rx = W * r[0], ry = H * r[1], rr = r[2] * u * (W / H > 1.2 ? 1 : 0.9);
      c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, rx + 3 * u, ry + 4 * u, rr, rr * 0.3); c.fill();
      c.strokeStyle = '#6a4818'; c.lineWidth = max(3, 6 * u); ell(c, rx, ry, rr, rr * 0.3); c.stroke(); c.strokeStyle = '#e8c060'; c.lineWidth = max(1.5, 3 * u); ell(c, rx, ry - 1.5 * u, rr, rr * 0.3); c.stroke();
      for (var j = 0; j < 8; j++) { var a = j / 8 * TAU; c.fillStyle = '#f8dc90'; circ(c, rx + cos(a) * rr, ry - 1.5 * u + sin(a) * rr * 0.3, 1.6 * u); c.fill(); } rings.push([rx, ry, rr]); });
    /* a rack of practice staves at the right */
    var rx2 = W * 0.9, ry2 = H * 0.62; c.fillStyle = '#5a3a20'; c.fillRect(rx2 - 22 * u, ry2 - 4 * u, 44 * u, 4 * u); c.fillRect(rx2 - 22 * u, ry2 - 40 * u, 44 * u, 3 * u);
    for (i = 0; i < 6; i++) { c.fillStyle = shade('#a07a48', (R() - 0.5) * 0.2); c.fillRect(rx2 - 18 * u + i * 7 * u, ry2 - 50 * u, 2.4 * u, 48 * u); }
    vig(c, W, H, 0.3); grainy(c, W, H, R, 700, 0.035);
    return { u: u, rings: rings, wb: wb };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, R = RNG(9);
    addGlow(g, function () { for (var i = 0; i < d.rings.length; i++) { var r = d.rings[i], k = (t * 0.5 + i * 0.3) % 1; g.strokeStyle = rgba('#fff0b0', 0.25 * (1 - k)); g.lineWidth = 2 * u; ell(g, r[0], r[1] - 1.5 * u, r[2] * (1 + k * 0.08), r[2] * 0.3 * (1 + k * 0.08)); g.stroke(); } });
    g.fillStyle = 'rgba(230,210,170,0.5)'; for (var j = 0; j < 30; j++) { var x = ((R() * W + t * 18 * (0.5 + R())) % (W + 40)) - 20, y = d.wb + R() * (H - d.wb) - sin(t + j) * 4 * u; g.globalAlpha = 0.2 + 0.3 * R(); g.fillRect(x, y, 1.6 * u, 1 * u); } g.globalAlpha = 1;
  }
};

/* ============================================================ KAPENS: the pens under the yard (vault, bars, straw, one grate of light) */
BG.kapens = {
  st: function (c, W, H, R) {
    var u = U(W, H), Rm = room(W, H, 0.45), P = Rm.p, zb = 4.4, Yf = 1, Yc = -1.2, i, k, z;
    c.fillStyle = '#0c0b0a'; c.fillRect(0, 0, W, H);
    quad(c, P(-1, Yf, zb), P(1, Yf, zb), P(1, Yf, 1), P(-1, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#24201a'], [1, '#3a3228']]); c.fill();
    /* barrel vault ceiling made of ribs */
    for (z = 1.1; z < zb; z += 0.45) { c.strokeStyle = shade('#4a4238', -0.1 - (z - 1) * 0.08); c.lineWidth = max(2, 9 * u / z); c.beginPath();
      for (k = 0; k <= 16; k++) { var a = PI + k / 16 * PI, p = P(cos(a), Yc * 0.4 + sin(a) * 0.9, z); if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke(); }
    function wall(sx) { quad(c, P(sx, Yc * 0.4, 1), P(sx, Yc * 0.4, zb), P(sx, Yf, zb), P(sx, Yf, 1)); c.fillStyle = '#2a2620'; c.fill();
      for (z = 1.2; z < zb - 0.3; z += 0.8) { /* a cage cell, bars toward us */ var c0 = P(sx, -0.3, z), c1 = P(sx, -0.3, z + 0.6), c2 = P(sx, Yf, z + 0.6), c3 = P(sx, Yf, z);
        quad(c, c0, c1, c2, c3); c.fillStyle = '#100e0c'; c.fill(); c.strokeStyle = '#4a4440'; c.lineWidth = max(1, 3 * u / z);
        for (k = 0; k <= 6; k++) { var bz = z + k * 0.1, t0 = P(sx, -0.3, bz), t1 = P(sx, Yf, bz); c.beginPath(); c.moveTo(t0[0], t0[1]); c.lineTo(t1[0], t1[1]); c.stroke(); }
        var h0 = P(sx, -0.1, z), h1 = P(sx, -0.1, z + 0.6); c.beginPath(); c.moveTo(h0[0], h0[1]); c.lineTo(h1[0], h1[1]); c.stroke();
        var st = P(sx * 0.98, Yf, z + 0.3); c.fillStyle = '#6a5a30'; ell(c, st[0], st[1], 14 * u / z * 3, 4 * u / z * 3); c.fill(); } }
    wall(-1); wall(1);
    var bk0 = P(-1, Yc * 0.4 - 0.9, zb), bk1 = P(1, Yf, zb); c.fillStyle = '#1a1814'; c.fillRect(bk0[0], bk0[1], bk1[0] - bk0[0], bk1[1] - bk0[1]);
    /* the big back pen: a wide black mouth with a broken gate hanging open */
    var m0 = P(-0.5, -0.5, zb), m1 = P(0.5, Yf, zb); c.fillStyle = '#050404'; c.fillRect(m0[0], m0[1], m1[0] - m0[0], m1[1] - m0[1]);
    c.strokeStyle = '#3a3430'; c.lineWidth = max(1.5, 2.2 * u); for (i = 0; i < 6; i++) { var gx = m0[0] + (m1[0] - m0[0]) * (0.55 + i * 0.07), sk = i * 2 * u; c.beginPath(); c.moveTo(gx, m0[1] + sk); c.lineTo(gx + 6 * u, m1[1]); c.stroke(); }
    /* claw marks on the floor and a gutter of dark water */
    c.strokeStyle = 'rgba(10,8,6,0.6)'; c.lineWidth = max(1, 1.5 * u);
    for (i = 0; i < 4; i++) { var cz = 2 + R() * 1.6, cx = (R() - 0.5) * 0.8; for (k = 0; k < 4; k++) { var p0 = P(cx + k * 0.03, Yf, cz), p1 = P(cx + k * 0.03 + 0.08, Yf, cz - 0.4); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); } }
    quad(c, P(-0.06, Yf, zb), P(0.06, Yf, zb), P(0.06, Yf, 1), P(-0.06, Yf, 1)); c.fillStyle = 'rgba(30,40,50,0.6)'; c.fill();
    /* the grate in the ceiling with daylight falling through it */
    var g0 = P(-0.22, -1.05, 2.2), g1 = P(0.22, -1.05, 2.2), f0 = P(-0.32, Yf, 2.6), f1 = P(0.32, Yf, 2.6);
    beam(c, g0, g1, f1, f0, '#dce8f0', 0.22, 0.05);
    c.fillStyle = '#c8d8e0'; c.fillRect(g0[0], g0[1] - 3 * u, g1[0] - g0[0], 6 * u); c.strokeStyle = '#1a1816'; c.lineWidth = max(1, 1.6 * u); for (i = 0; i <= 6; i++) { var gx2 = g0[0] + (g1[0] - g0[0]) * i / 6; c.beginPath(); c.moveTo(gx2, g0[1] - 3 * u); c.lineTo(gx2, g0[1] + 3 * u); c.stroke(); }
    quad(c, P(-0.3, Yf, 2.4), P(0.3, Yf, 2.4), f1, f0); c.fillStyle = 'rgba(200,220,230,0.14)'; c.fill();
    var chains = []; for (i = 0; i < 4; i++) { var cz2 = 1.6 + i * 0.7, cxx = (i % 2 ? 0.55 : -0.55), top = P(cxx, Yc * 0.4 - 0.6, cz2), bot = P(cxx, -0.1 + R() * 0.3, cz2); chains.push([top, bot, Rm.S / cz2 * 0.012]); }
    vig(c, W, H, 0.7); grainy(c, W, H, R, 500, 0.03);
    return { u: u, beam: [g0, g1, f1, f0], chains: chains, drip: [P(0.4, -0.5, 2)[0], P(0.4, -0.5, 2)[1], P(0.4, Yf, 2)[1]] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, R = RNG(5);
    for (i = 0; i < d.chains.length; i++) { var c = d.chains[i], sw = sin(t * 0.8 + i) * 3 * u; g.strokeStyle = '#4a4440'; g.lineWidth = max(1, c[2]);
      g.beginPath(); for (var k = 0; k <= 10; k++) { var f = k / 10, x = c[0][0] + (c[1][0] - c[0][0]) * f + sw * f, y = c[0][1] + (c[1][1] - c[0][1]) * f; g.moveTo(x - c[2], y); g.lineTo(x + c[2], y + c[2] * 1.5); } g.stroke(); }
    var b = d.beam; motes(g, R, 24, b[0][0], b[0][1], b[1][0], b[2][1], t, u, '#e8f0f8');
    var ph = (t * 0.7) % 1; g.fillStyle = 'rgba(160,190,210,0.8)'; g.fillRect(d.drip[0], d.drip[1] + (d.drip[2] - d.drip[1]) * ph * ph, 1.4 * u, 3 * u);
    if (ph > 0.92) { g.strokeStyle = 'rgba(160,190,210,0.5)'; g.lineWidth = 1; ell(g, d.drip[0], d.drip[2], (ph - 0.92) * 120 * u, (ph - 0.92) * 30 * u); g.stroke(); }
  }
};

/* ============================================================ KACELLAR: the kitchen cellar (brick vaults, barrels, sacks, the coal chute) */
BG.kacellar = {
  st: function (c, W, H, R) {
    var u = U(W, H), Rm = room(W, H, 0.45), P = Rm.p, zb = 4, Yf = 1, Yc = -1.1, i, k, z;
    c.fillStyle = '#140c08'; c.fillRect(0, 0, W, H);
    quad(c, P(-1, Yf, zb), P(1, Yf, zb), P(1, Yf, 1), P(-1, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#2a1a12'], [1, '#4a3022']]); c.fill();
    /* brick barrel vault: courses as curves */
    for (z = 1; z < zb; z += 0.22) { c.strokeStyle = 'rgba(20,10,6,0.6)'; c.lineWidth = max(0.8, 1.6 * u / z); c.beginPath();
      for (k = 0; k <= 18; k++) { var a = PI + k / 18 * PI, p = P(cos(a), sin(a) * 1.0 - 0.1, z); if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke(); }
    var vb0 = P(-1, -1.1, zb), vb1 = P(1, Yf, zb); c.fillStyle = '#3a2216'; c.fillRect(vb0[0], vb0[1], vb1[0] - vb0[0], vb1[1] - vb0[1]);
    for (k = 0; k < 14; k++) for (i = 0; i < 9; i++) { var bx = vb0[0] + (i + (k % 2) * 0.5) * (vb1[0] - vb0[0]) / 9, by = vb0[1] + k * (vb1[1] - vb0[1]) / 14; c.fillStyle = shade('#5a3222', (R() - 0.5) * 0.3); c.fillRect(bx + 1, by + 1, (vb1[0] - vb0[0]) / 9 - 2, (vb1[1] - vb0[1]) / 14 - 2); }
    /* the coal chute in the back wall, a red mouth, a heap of coal glowing under it */
    var ch0 = P(-0.25, -0.6, zb), ch1 = P(0.25, -0.05, zb); c.fillStyle = '#0a0604'; c.fillRect(ch0[0], ch0[1], ch1[0] - ch0[0], ch1[1] - ch0[1]);
    c.fillStyle = '#1e1410'; poly(c, [ch0[0], ch1[1], ch1[0], ch1[1], P(0.45, Yf, zb - 0.3)[0], P(0.45, Yf, zb - 0.3)[1], P(-0.45, Yf, zb - 0.3)[0], P(-0.45, Yf, zb - 0.3)[1]]); c.fill();
    var heap = P(0, Yf, zb - 0.5), hs = Rm.S / (zb - 0.5) * 0.5; for (i = 0; i < 60; i++) { var hx = heap[0] + (R() - 0.5) * hs * 1.6, hy = heap[1] - R() * hs * 0.35 * (1 - abs(hx - heap[0]) / hs); c.fillStyle = R() < 0.15 ? '#ff6a20' : shade('#1a1412', R() * 0.3); circ(c, hx, hy, (2 + R() * 3) * u); c.fill(); }
    /* barrels stacked on the left, sacks on the right, onions hanging */
    for (i = 0; i < 5; i++) { var bz = 1.5 + i * 0.5, bp = P(-0.78, Yf, bz), bs = Rm.S / bz * 0.16; c.fillStyle = '#5a3a22'; ell(c, bp[0], bp[1] - bs * 0.9, bs * 0.55, bs); c.fill(); c.strokeStyle = '#2a1a10'; c.lineWidth = max(1, bs * 0.08);
      ell(c, bp[0], bp[1] - bs * 0.9, bs * 0.55, bs); c.stroke(); c.beginPath(); c.moveTo(bp[0] - bs * 0.55, bp[1] - bs * 1.3); c.lineTo(bp[0] + bs * 0.55, bp[1] - bs * 1.3); c.moveTo(bp[0] - bs * 0.55, bp[1] - bs * 0.5); c.lineTo(bp[0] + bs * 0.55, bp[1] - bs * 0.5); c.stroke();
      if (i % 2 === 0) { c.fillStyle = '#6a4428'; ell(c, bp[0] + bs * 0.1, bp[1] - bs * 2.6, bs * 0.5, bs * 0.85); c.fill(); } }
    for (i = 0; i < 6; i++) { var sz2 = 1.5 + i * 0.4, sp = P(0.75 - (i % 2) * 0.1, Yf, sz2), ss = Rm.S / sz2 * 0.13; c.fillStyle = shade('#a08a60', (R() - 0.5) * 0.2); c.beginPath(); c.moveTo(sp[0] - ss, sp[1]); c.quadraticCurveTo(sp[0] - ss * 1.1, sp[1] - ss * 1.6, sp[0] - ss * 0.3, sp[1] - ss * 1.8); c.lineTo(sp[0] + ss * 0.3, sp[1] - ss * 1.9); c.quadraticCurveTo(sp[0] + ss * 1.1, sp[1] - ss * 1.6, sp[0] + ss, sp[1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,40,20,0.6)'; c.lineWidth = 1; c.stroke(); }
    var onions = []; for (i = 0; i < 5; i++) { var oz = 1.6 + i * 0.45, ox = (i % 2 ? 0.35 : -0.4), ot = P(ox, -0.95, oz), ob = P(ox, -0.4, oz); onions.push([ot, ob, Rm.S / oz * 0.025]); }
    vig(c, W, H, 0.65); grainy(c, W, H, R, 500, 0.03);
    return { u: u, heap: [heap[0], heap[1] - hs * 0.15, hs], onions: onions };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () { var f = 0.75 + 0.25 * sin(t * 2.3) * sin(t * 5.1); glowE(g, d.heap[0], d.heap[1], d.heap[2] * 1.8 * f, d.heap[2] * 0.8 * f, '#ff7a30', 0.4); });
    for (i = 0; i < d.onions.length; i++) { var o = d.onions[i], sw = sin(t * 0.6 + i * 1.3) * 2 * u; g.strokeStyle = '#6a5030'; g.lineWidth = 1; g.beginPath(); g.moveTo(o[0][0], o[0][1]); g.lineTo(o[1][0] + sw, o[1][1]); g.stroke();
      for (var k = 0; k < 6; k++) { var f = 0.3 + k * 0.12, x = o[0][0] + (o[1][0] + sw - o[0][0]) * f + (k % 2 ? 1 : -1) * o[2] * 0.9, y = o[0][1] + (o[1][1] - o[0][1]) * f; g.fillStyle = k % 3 ? '#c89a58' : '#b07a40'; circ(g, x, y, o[2]); g.fill(); } }
    var R = RNG(44); for (i = 0; i < 12; i++) { var q = (t * 0.15 + R()) % 1, ex = d.heap[0] + (R() - 0.5) * d.heap[2] + sin(t + i) * 6 * u, ey = d.heap[1] - q * d.heap[2] * 1.4; g.fillStyle = 'rgba(255,150,60,' + (0.8 * (1 - q)) + ')'; g.fillRect(ex, ey, 1.4 * u, 1.4 * u); }
  }
};

/* ============================================================ battle floors: GT tiles */
function tlf(c, col) { c.fillStyle = col; c.fillRect(0, 0, TILE, TILE); }
GT.kayard = function (c, R) { tlf(c, '#cdb88e'); c.strokeStyle = 'rgba(120,96,62,0.28)'; c.lineWidth = 0.8; X.wrapDraw(c, function (c2) { for (var k = 0; k < 8; k++) { var y = k * 8 + 3; c2.beginPath(); c2.moveTo(0, y); for (var x = 0; x <= 64; x += 8) c2.lineTo(x, y + sin(x * 0.098 + k) * 1.2); c2.stroke(); } });
  X.speck(c, R, 70, ['rgba(255,240,210,0.35)', 'rgba(110,86,54,0.25)', 'rgba(90,70,44,0.2)'], 1.1); for (var i = 0; i < 2; i++) X.wrapEll(c, R() * 64, R() * 64, 4 + R() * 4, 2 + R() * 2, R() * 3, 'rgba(100,78,50,0.18)'); };
GT.kapens = function (c, R) { tlf(c, '#3a342c'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#3e3830', '#36302a', '#423a32'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(200,190,170,0.05)'; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 1); }
  c.fillStyle = 'rgba(10,8,6,0.6)'; c.fillRect(0, 0, 64, 1); c.fillRect(0, 32, 64, 1); c.fillRect(0, 0, 1, 64); c.fillRect(32, 0, 1, 64);
  c.strokeStyle = 'rgba(170,140,70,0.55)'; c.lineWidth = 0.8; X.wrapDraw(c, function (c2) { for (var k = 0; k < 16; k++) { var x = (k * 29) % 64, y = (k * 41) % 64, a = k * 1.7; c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x + cos(a) * 6, y + sin(a) * 6); c2.stroke(); } });
  X.wrapEll(c, R() * 64, R() * 64, 9, 5, 0.4, 'rgba(20,24,30,0.35)'); };
GT.kacellar = function (c, R) { tlf(c, '#4a2c1e'); for (var j = 0; j < 8; j++) for (var i = 0; i < 4; i++) { var hz = (i + j) % 2; c.fillStyle = shade('#5a3424', (R() - 0.5) * 0.25); if (hz) c.fillRect(i * 16 + 1, j * 8 + 1, 15, 7); else { c.fillRect(i * 16 + 1, j * 8 + 1, 7, 7); c.fillRect(i * 16 + 9, j * 8 + 1, 7, 7); } }
  c.fillStyle = 'rgba(20,10,6,0.5)'; for (j = 0; j <= 8; j++) c.fillRect(0, j * 8 - 0.5, 64, 1); X.speck(c, R, 40, ['rgba(10,8,8,0.5)', 'rgba(255,140,60,0.06)'], 1.3); };

/* arena edges painted once per size: a wall rim around each fight */
function ringOut(c, W, H, M, col) { c.fillStyle = col; c.beginPath(); c.rect(-M, -M, W + 2 * M, H + 2 * M); c.rect(W, 0, -W, H); c.fill('evenodd'); }
function fringe(c, W, H, M, side, d, fn) { var L = side === 't' || side === 'b' ? W : H, n = Math.ceil((L + 2 * M) / d); for (var i = 0; i <= n; i++) { var a = -M + i * d; if (side === 't') fn(a, 0, i); else if (side === 'b') fn(a, H, i); else if (side === 'l') fn(0, a, i); else fn(W, a, i); } }
var KAF = {
  kayard: { out: '#8a7a60', paint: function (c, R, W, H, M) {
    /* the yard wall and a painted ring in the middle of the sand */
    ['t', 'b', 'l', 'r'].forEach(function (sd) { fringe(c, W, H, M, sd, 24, function (x, y, i) { c.fillStyle = shade('#a89878', (R() - 0.5) * 0.15); if (sd === 't' || sd === 'b') c.fillRect(x, sd === 't' ? -M : H, 23, M); else c.fillRect(sd === 'l' ? -M : W, y, M, 23); }); });
    c.strokeStyle = 'rgba(60,46,30,0.5)'; c.lineWidth = 2; c.strokeRect(-1, -1, W + 2, H + 2);
    c.strokeStyle = 'rgba(120,90,50,0.25)'; c.lineWidth = 4; circ(c, W / 2, H / 2, min(W, H) * 0.3); c.stroke(); c.lineWidth = 2; circ(c, W / 2, H / 2, min(W, H) * 0.12); c.stroke();
    for (var i = 0; i < 30; i++) { c.fillStyle = 'rgba(90,70,44,0.12)'; ell(c, R() * W, R() * H, 6 + R() * 10, 2 + R() * 3, R() * 3); c.fill(); } } },
  kapens: { out: '#0e0c0a', paint: function (c, R, W, H, M) {
    ['t', 'b', 'l', 'r'].forEach(function (sd) { fringe(c, W, H, M, sd, 14, function (x, y) { c.fillStyle = '#4a4440'; if (sd === 't' || sd === 'b') c.fillRect(x, sd === 't' ? -16 : H + 2, 4, 14); else c.fillRect(sd === 'l' ? -16 : W + 2, y, 14, 4); }); });
    c.fillStyle = 'rgba(160,130,60,0.3)'; for (var i = 0; i < 26; i++) { ell(c, R() * W, R() * H, 12 + R() * 20, 4 + R() * 6, R() * 3); c.fill(); }
    c.fillStyle = 'rgba(10,8,6,0.35)'; for (i = 0; i < 6; i++) { var x = R() * W, y = R() * H; for (var k = 0; k < 4; k++) { c.save(); c.translate(x + k * 5, y); c.rotate(0.5); c.fillRect(0, 0, 2, 20); c.restore(); } } } },
  kacellar: { out: '#1a0e08', paint: function (c, R, W, H, M) {
    ['t', 'b', 'l', 'r'].forEach(function (sd) { fringe(c, W, H, M, sd, 12, function (x, y, i) { c.fillStyle = shade('#5a3222', (R() - 0.5) * 0.3); if (sd === 't' || sd === 'b') c.fillRect(x, sd === 't' ? -M : H, 11, M); else c.fillRect(sd === 'l' ? -M : W, y, M, 11); }); });
    c.fillStyle = 'rgba(10,8,8,0.5)'; ell(c, W * 0.5, 30, 90, 30); c.fill(); c.fillStyle = 'rgba(10,8,8,0.3)'; for (var i = 0; i < 14; i++) { circ(c, W * 0.5 + (R() - 0.5) * 200, 40 + R() * 60, 2 + R() * 4); c.fill(); } } }
};
var FL = { key: null, cv: null, M: 60 };
var groundOld = ART.ground;
ART.ground = function (g, area, x0, y0, w, h, t) {
  var F = KAF.hasOwnProperty(area) ? KAF[area] : null;
  groundOld(g, area, x0, y0, w, h, t);
  if (!F || !g) return;
  try {
    var key = area + '|' + w + '|' + h, M = FL.M, SC = 0.7;
    if (FL.key !== key) { if (FL.cv) FL.cv.width = FL.cv.height = 0; FL.cv = null;
      var cv = X.mk((w + 2 * M) * SC, (h + 2 * M) * SC), c = cv.getContext('2d'); c.scale(SC, SC); c.translate(M, M); ringOut(c, w, h, M, F.out);
      F.paint(c, RNG(X.hashStr(area) + 5), w, h, M); FL.key = key; FL.cv = cv; }
    g.drawImage(FL.cv, x0 - M, y0 - M, w + 2 * M, h + 2 * M);
  } catch (e) { if (window.ASC_ART_DEBUG) console.error(e); }
};

/* ============================================================ props (drawn standing, base at 0,0) */
function ol(g) { g.strokeStyle = C(OUT); }
function addL(g, x, y, r, col, a) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, x, y, r, col, a); g.globalCompositeOperation = op; }
function box(g, x, y, w, h, d, top, side, front) { poly(g, [x, y, x, y - h, x + w, y - h, x + w, y]); fillS(g, front); poly(g, [x, y - h, x + d, y - h - d, x + w + d, y - h - d, x + w, y - h]); fillS(g, top); poly(g, [x + w, y, x + w, y - h, x + w + d, y - h - d, x + w + d, y - d]); fillS(g, side); }
var LIT = {};
/* the yard */
DEC.karing = function (g, t, lw, x) { g.fillStyle = 'rgba(60,40,20,0.3)'; ell(g, 1, 1, 15, 5); g.fill(); g.lineWidth = 4; g.strokeStyle = C(OUT); ell(g, 0, 0, 14, 4.6); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = C('#d8b050'); g.stroke(); g.fillStyle = C('#fff0b0'); for (var i = 0; i < 6; i++) { var a = i / 6 * TAU + 0.3; circ(g, cos(a) * 14, sin(a) * 4.6, 1.2); g.fill(); } g.lineWidth = 1.4; };
DEC.karack = function (g) { shadowE(g, 0, 0, 14, 3); g.fillStyle = C('#5a3a20'); g.fillRect(-13, -3, 26, 3); g.fillRect(-13, -22, 26, 2.4); for (var i = 0; i < 5; i++) { poly(g, [-11 + i * 5, -1, -11 + i * 5, -30 + (i % 2) * 3, -9.6 + i * 5, -30 + (i % 2) * 3, -9.6 + i * 5, -1]); fillS(g, i % 2 ? '#a07a48' : '#b08a58'); } g.fillStyle = C('#c8a050'); g.fillRect(-13, -22.4, 26, 0.8); };
DEC.kabench = function (g) { shadowE(g, 2, 0, 16, 3); box(g, -14, -4, 26, 2.6, 4, '#8a6640', '#4a321e', '#6a4a2c'); g.fillStyle = C('#3a2414'); g.fillRect(-12, -4, 2.4, 4); g.fillRect(9, -4, 2.4, 4); };
DEC.kapost = function (g, t, lw, x) { shadowE(g, 0, 0, 6, 2); poly(g, [-3, 0, -2.4, -26, 2.4, -26, 3, 0]); fillS(g, '#8a6a44'); g.fillStyle = C('#3a2a1a'); g.fillRect(-3, -12, 6, 2); g.fillRect(-3, -20, 6, 2); poly(g, [-5, -26, 5, -26, 0, -30]); fillS(g, '#c8a050'); g.save(); g.translate(3, -24); g.rotate(sin(t * 3 + x) * 0.2); poly(g, [0, 0, 10, 2, 10, 8, 0, 6]); fillS(g, '#8a1e28'); g.restore(); };
DEC.kabrazier = function (g, t, lw, x) { var f = 0.85 + 0.1 * sin(t * 8 + x) + 0.05 * sin(t * 21 + x); addL(g, 0, -22, 30 * f, '#ffa050', 0.55 * f); shadowE(g, 0, 0, 7, 2); g.strokeStyle = C('#2a2420'); g.lineWidth = 2; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-3, -14); g.moveTo(5, 0); g.lineTo(3, -14); g.moveTo(0, 0); g.lineTo(0, -14); g.stroke(); poly(g, [-8, -14, 8, -14, 6, -20, -6, -20]); fillS(g, '#3a3430'); poly(g, [-5, -20, -3, -24 - 3 * f, 0, -21, 2, -26 - 4 * f, 5, -20]); g.fillStyle = C('#ffb040'); g.fill(); g.fillStyle = C('#fff0a0'); ell(g, 0, -22, 2, 2.6 * f); g.fill(); g.lineWidth = 1.4; }; LIT.kabrazier = [22, 0.85, 'torch'];
/* the pens */
DEC.kastraw = function (g, t, lw, x) { g.fillStyle = 'rgba(30,20,10,0.35)'; ell(g, 0, 0, 14, 4); g.fill(); ell(g, 0, -2, 13, 4.5); fillS(g, '#a08a40'); g.strokeStyle = C('#d8c070'); g.lineWidth = 0.9; for (var i = 0; i < 12; i++) { var a = i * 0.9 + x, r = 3 + (i % 4) * 2.4; g.beginPath(); g.moveTo(cos(a) * r, -2 + sin(a) * r * 0.35); g.lineTo(cos(a) * r + cos(a + 1) * 5, -3 + sin(a) * r * 0.35 - 1.5); g.stroke(); } g.lineWidth = 1.4; };
DEC.katrough = function (g) { shadowE(g, 2, 0, 15, 3); box(g, -13, 0, 24, 7, 5, '#5a5048', '#2a2420', '#4a4038'); g.fillStyle = C('#2a3440'); poly(g, [-11, -7, 9, -7, 13, -10.6, -7, -10.6]); g.fill(); g.fillStyle = 'rgba(160,190,210,0.3)'; g.fillRect(-6, -9, 8, 0.8); };
DEC.kachain = function (g, t, lw, x) { shadowE(g, 0, 0, 6, 2); poly(g, [-3, 0, -3, -9, 3, -9, 3, 0]); fillS(g, '#4a4440'); g.fillStyle = C('#6a6460'); circ(g, 0, -10, 2.4); g.fill(); g.strokeStyle = C('#5a5450'); g.lineWidth = 1.4; for (var i = 0; i < 6; i++) { var px = 2 + i * 2.6, py = -9 + sin(i * 0.8 + t * 0.5 + x) * 0.8 + i * 1.6; ell(g, px, py, 1.6, 1, i % 2 ? 0.6 : -0.4); g.stroke(); } };
DEC.kabones = function (g, t, lw, x) { g.fillStyle = 'rgba(20,16,12,0.35)'; ell(g, 0, 0, 11, 3); g.fill(); g.strokeStyle = C('#d8cbb0'); g.lineWidth = 2.2; g.beginPath(); g.moveTo(-8, -1); g.lineTo(6, -3); g.moveTo(-4, -4); g.lineTo(5, 1); g.stroke(); g.fillStyle = C('#e8dcc4'); circ(g, -9, -1.4, 1.6); g.fill(); circ(g, 7, -3.2, 1.6); g.fill(); circ(g, -1, -4, 3.4); fillS(g, '#e0d4ba'); g.fillStyle = C('#2a2018'); circ(g, -2.2, -4.4, 0.8); g.fill(); circ(g, 0.2, -4.4, 0.8); g.fill(); g.lineWidth = 1.4; };
DEC.kawall = function (g, t, lw, x) { var f = 0.85 + 0.12 * sin(t * 6 + x); addL(g, 0, -30, 26 * f, '#ffc870', 0.45 * f); shadowE(g, 0, 0, 4, 1.4); g.fillStyle = C('#3a3430'); g.fillRect(-1.4, -26, 2.8, 26); poly(g, [-4, -26, 4, -26, 3.4, -34, -3.4, -34]); fillS(g, '#e8c880'); g.fillStyle = C('#fff4d0'); ell(g, 0, -30, 1.4, 2.4 * f); g.fill(); poly(g, [-5, -34, 0, -37, 5, -34]); fillS(g, '#3a3430'); }; LIT.kawall = [30, 0.75, 'lamp'];
/* the cellar */
DEC.kabarrel = function (g) { shadowE(g, 1, 0, 9, 2.6); g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-9.5, -8, -7, -16); g.lineTo(7, -16); g.quadraticCurveTo(9.5, -8, 7, 0); g.closePath(); fillS(g, '#6a4428'); g.fillStyle = C('#3a2a1c'); g.fillRect(-8.6, -12.6, 17.2, 1.6); g.fillRect(-8.6, -4.4, 17.2, 1.6); ell(g, 0, -16, 7, 2); fillS(g, '#8a5a34'); };
DEC.kasack = function (g, t, lw, x) { shadowE(g, 1, 0, 9, 2.4); g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-9, -10, -3, -14); g.lineTo(-1, -17); g.lineTo(2, -17); g.lineTo(3, -14); g.quadraticCurveTo(9, -10, 8, 0); g.closePath(); fillS(g, (x | 0) % 2 ? '#b09a6a' : '#a08a5c'); g.fillStyle = C('#6a5430'); g.fillRect(-2.4, -15, 5, 1.4); };
DEC.kacoal = function (g, t, lw, x) { var f = 0.7 + 0.3 * sin(t * 2 + x) * sin(t * 4.3 + x); addL(g, 0, -4, 22 * f, '#ff7030', 0.45 * f); g.fillStyle = 'rgba(10,6,4,0.5)'; ell(g, 0, 0, 14, 4); g.fill(); for (var i = 0; i < 16; i++) { var a = i * 2.39 + x, r = (i % 5) * 2.4, px = cos(a) * r, py = -2 - (5 - r * 0.5) * 0.9 + sin(a) * r * 0.25; circ(g, px, py, 2.2); g.fillStyle = C(i % 6 === 0 ? '#ff7a30' : (i % 2 ? '#1e1a18' : '#2a2422')); g.fill(); } }; LIT.kacoal = [6, 0.7, 'torch'];
DEC.kashelf = function (g) { shadowE(g, 2, 0, 15, 3); g.fillStyle = C('#4a2e1a'); g.fillRect(-13, -30, 2.6, 30); g.fillRect(10, -30, 2.6, 30); for (var k = 0; k < 3; k++) { g.fillRect(-13, -9 - k * 10, 25.6, 2); for (var i = 0; i < 4; i++) { var px = -10 + i * 6; poly(g, [px, -11 - k * 10, px, -16 - k * 10, px + 4, -16 - k * 10, px + 4, -11 - k * 10]); fillS(g, ['#8a3a2a', '#c8b080', '#5a6a3a', '#b09060'][(i + k) % 4]); } } };
/* light for the lit props joins Part Two's list, which the engine already reads */
ART.p2Lit = ART.p2Lit || {}; for (var k in LIT) ART.p2Lit[k] = LIT[k];
ART.kaFloors = Object.keys(KAF);
})();
