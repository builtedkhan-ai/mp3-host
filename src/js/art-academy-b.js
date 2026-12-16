/* MEASURED — the academy opening, painted places for chapters kb9-kb15 (second writer). Ids start with kb.
   Same pattern as art-p2.js (ASC.art._ internals). Four places, each with a dialogue background (BG), a battle floor
   tile (GT), a whole-arena floor painting with edges, and its own props. Battle tables live in engine/17f-academy-b.js.
     kbunder   below the bottom stair of the Pens: old dark stone, straw, a round iron door with a brass hand, tally marks
     kbculvert Culvert Five under the Collegium: a clean brick vault, pale lavender water, a painted white X, the dark past it
     kbproving the Proving Court: a round sandstone court in daylight, family stands, pennants, the brass bell, the iron square
     kbstair   inside the old bell tower: a stair winding up the wall, slit windows with shafts of light, stone wardens
   Looks aimed for (refs): Piranesi's Carceri (stair and arch going up into the dark); Roman amphitheatre photos (warm
   stone, a ring of seats, bright sky); London's Victorian brick sewers (barrel vaults, egg-shaped channels, lamp
   pools on wet brick); Romanesque bell towers (spiral stair in the wall, light through slits). All drawn in code. */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC, TILE = X.TILE;
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, floor = Math.floor, abs = Math.abs, pow = Math.pow;
var lin = X.lin, rad = X.rad, glow = X.glow, poly = X.poly, ell = X.ell, circ = X.circ, rgba = X.rgba, RNG = X.RNG;
var C = X.C, fillS = X.fillS, shadowE = X.shadowE, OUT = X.OUT;

function U(W, H) { return min(W, H) / 400; }
function blob(c, x, y, rx, ry, col, a) { if (rx < 0.5 || ry < 0.5) return; c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rad(c, 0, 0, 0, rx, [[0, rgba(col, a)], [0.55, rgba(col, a * 0.7)], [1, rgba(col, 0)]]); c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); }
function vig(c, W, H, a) { X.vignette(c, W, H, a); }
function addL(g, x, y, r, col, a) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, x, y, r, col, a); g.globalCompositeOperation = op; }
/* one-point projection for rooms and tunnels: x = vx + X*S/z, y = vy + Y*S/z */
function proj(W, H, vxF, vyF) { var S = max(W, H) * 0.5, vx = W * vxF, vy = H * vyF; return function (Xp, Yp, z) { return [vx + Xp * S / z, vy + Yp * S / z]; }; }
function quad(c, a, b, d, e) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); }
/* bricks across a rectangle (running bond), with a light-to-dark falloff from a point */
function brickRect(c, R, x0, y0, w, h, bw, bh, cols, mortar, lx, ly, lr) {
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); c.fillStyle = mortar; c.fillRect(x0, y0, w, h);
  for (var j = 0; j * bh < h + bh; j++) for (var i = -1; i * bw < w + bw; i++) { var x = x0 + i * bw + (j % 2) * bw / 2, y = y0 + j * bh; c.fillStyle = cols[floor(R() * cols.length)]; c.fillRect(x + 1, y + 1, bw - 2, bh - 2); }
  if (lr) { c.globalCompositeOperation = 'multiply'; c.fillStyle = rad(c, lx, ly, lr * 0.15, lr, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(40,30,40,1)']]); c.fillRect(x0, y0, w, h); }
  c.restore();
}
/* groups of five tally marks, pressed hard into stone */
function tally(c, R, x, y, n, s, col) { c.strokeStyle = col; c.lineWidth = max(1, s * 0.14); c.lineCap = 'round';
  for (var gI = 0; gI < n; gI++) { var gx = x + gI * s * 1.3; for (var k = 0; k < 4; k++) { var lx = gx + k * s * 0.22 + (R() - 0.5) * s * 0.05; c.beginPath(); c.moveTo(lx, y); c.lineTo(lx + (R() - 0.5) * s * 0.08, y + s); c.stroke(); }
    c.beginPath(); c.moveTo(gx - s * 0.1, y + s * 0.75); c.lineTo(gx + s * 0.8, y + s * 0.2); c.stroke(); } }

/* =============================================================== KBUNDER: past the bottom stair */
BG.kbunder = {
  st: function (c, W, H, R) {
    var u = U(W, H), P = proj(W, H, 0.5, 0.46), i, z;
    c.fillStyle = '#0c0907'; c.fillRect(0, 0, W, H);
    /* a short low hall of big old blocks, walls, ceiling, floor going in to the door */
    var zb = 3.2, Yf = 1.0, Yc = -1.25, Xw = 1.05;
    quad(c, P(-Xw, Yf, 0.8), P(Xw, Yf, 0.8), P(Xw, Yf, zb), P(-Xw, Yf, zb)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#3a2c20'], [1, '#6a5240']]); c.fill();
    quad(c, P(-Xw, Yc, 0.8), P(Xw, Yc, 0.8), P(Xw, Yc, zb), P(-Xw, Yc, zb)); c.fillStyle = lin(c, 0, 0, 0, P(0, Yc, zb)[1], [[0, '#0a0806'], [1, '#1e1812']]); c.fill();
    [-1, 1].forEach(function (sd) { quad(c, P(sd * Xw, Yc, 0.8), P(sd * Xw, Yc, zb), P(sd * Xw, Yf, zb), P(sd * Xw, Yf, 0.8)); c.fillStyle = lin(c, sd < 0 ? 0 : W, 0, W / 2, 0, [[0, '#1e1710'], [1, '#4a3a2c']]); c.fill();
      /* block joints on the side wall */
      c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = max(1, 1.2 * u);
      for (z = 0.9; z < zb; z += 0.34) { var a = P(sd * Xw, Yc, z), b = P(sd * Xw, Yf, z); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
      for (var yy = Yc + 0.3; yy < Yf; yy += 0.3) { var a2 = P(sd * Xw, yy, 0.8), b2 = P(sd * Xw, yy, zb); c.beginPath(); c.moveTo(a2[0], a2[1]); c.lineTo(b2[0], b2[1]); c.stroke(); }
      /* counting marks all along the walls near the door */
      for (z = 1.8; z < zb - 0.1; z += 0.22) for (yy = Yc + 0.4; yy < Yf - 0.3; yy += 0.28) { var q = P(sd * Xw, yy, z); if (R() < 0.75) tally(c, R, q[0] - (sd > 0 ? 18 : 0) * u / z, q[1], 2 + floor(R() * 2), 7 * u / z, 'rgba(210,180,130,' + (0.25 + R() * 0.2) + ')'); } });
    /* the back wall and the round iron door */
    var b0 = P(-Xw, Yc, zb), b1 = P(Xw, Yf, zb); c.fillStyle = '#3a2e22'; c.fillRect(b0[0], b0[1], b1[0] - b0[0], b1[1] - b0[1]);
    var dc = P(0, -0.12, zb), dr = (b1[0] - b0[0]) * 0.36;
    for (i = 0; i < 40; i++) { var ta = i / 40 * TAU, tq = [dc[0] + cos(ta) * dr * 1.32, dc[1] + sin(ta) * dr * 1.32]; tally(c, R, tq[0] - 6 * u, tq[1] - 4 * u, 1, 6 * u, 'rgba(220,190,140,0.35)'); }
    c.fillStyle = rad(c, dc[0], dc[1], dr * 0.2, dr * 1.1, [[0, '#4a4a50'], [0.8, '#2a2a30'], [1, '#141418']]); circ(c, dc[0], dc[1], dr); c.fill();
    c.strokeStyle = '#0a0a0c'; c.lineWidth = dr * 0.09; circ(c, dc[0], dc[1], dr * 0.95); c.stroke();
    c.strokeStyle = '#5a5a62'; c.lineWidth = dr * 0.025; circ(c, dc[0], dc[1], dr * 0.86); c.stroke(); circ(c, dc[0], dc[1], dr * 0.6); c.stroke();
    for (i = 0; i < 16; i++) { var ra = i / 16 * TAU; c.fillStyle = '#6a6a72'; circ(c, dc[0] + cos(ra) * dr * 0.9, dc[1] + sin(ra) * dr * 0.9, dr * 0.03); c.fill(); }
    /* the brass hand at its middle */
    c.save(); c.translate(dc[0], dc[1]); c.scale(dr / 100, dr / 100); c.fillStyle = '#b8903a'; c.beginPath(); c.moveTo(-18, 30); c.lineTo(-20, -2);
    [[-20, -30], [-8, -42], [4, -42], [16, -32]].forEach(function (f) { c.lineTo(f[0] - 4, f[1] + 20); c.lineTo(f[0] - 4, f[1]); c.arc(f[0], f[1], 4, PI, TAU); c.lineTo(f[0] + 4, f[1] + 20); });
    c.lineTo(28, 2); c.lineTo(34, -6); c.arc(37, -4, 3.6, PI * 1.2, PI * 0.2); c.lineTo(22, 30); c.closePath(); c.fill();
    c.strokeStyle = '#6a4e1a'; c.lineWidth = 2; c.stroke(); c.restore();
    /* broken cages and straw near the front */
    var fl = P(0, Yf, 1.1)[1];
    for (i = 0; i < 3; i++) { var cx = W * (i === 0 ? 0.08 : i === 1 ? 0.86 : 0.18), cy = H * (0.78 + i * 0.05), cw = 70 * u, chh = 80 * u; c.strokeStyle = '#3a3028'; c.lineWidth = max(2, 3 * u);
      for (var k = 0; k < 6; k++) { c.beginPath(); c.moveTo(cx + k * cw / 5, cy); c.lineTo(cx + k * cw / 5 + (k === 3 ? 14 * u : 0), cy - chh + (k === 3 ? 20 * u : 0)); c.stroke(); }
      c.beginPath(); c.moveTo(cx, cy - chh); c.lineTo(cx + cw, cy - chh); c.stroke(); }
    c.fillStyle = 'rgba(160,130,70,0.5)'; for (i = 0; i < 260; i++) { var sx = R() * W, sy = fl + R() * (H - fl), sl = (4 + R() * 9) * u, sa = R() * PI; c.fillRect(sx, sy, cos(sa) * sl, max(1, u)); }
    /* the drain hole bottom-left */
    c.fillStyle = '#050403'; ell(c, W * 0.3, H * 0.9, 46 * u, 12 * u); c.fill(); c.strokeStyle = '#3a3026'; c.lineWidth = 3 * u; ell(c, W * 0.3, H * 0.9, 48 * u, 13 * u); c.stroke();
    /* warm still air, the door's faint glow */
    blob(c, dc[0], dc[1], dr * 2.2, dr * 1.6, '#ffb860', 0.14);
    /* the lamp he carries, low in front: warm light up the walls */
    c.save(); c.globalCompositeOperation = 'lighter'; blob(c, W * 0.5, H * 0.95, W * 0.8, H * 0.45, '#ff9a50', 0.22); c.restore();
    vig(c, W, H, 0.55);
    return { cx: dc[0], cy: dc[1], r: dr, hx: W * 0.5, hy: H * 0.2, u: u };
  },
  dyn: function (g, W, H, t, opt, d) {
    /* the hum: slow rings off the door, and the brass hand breathing */
    var p = 0.5 + 0.5 * sin(t * 1.3); addL(g, d.cx, d.cy, d.r * (0.5 + p * 0.15), '#ffc070', 0.16 + p * 0.1);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 3; i++) { var k = ((t * 0.25 + i / 3) % 1); g.strokeStyle = 'rgba(255,200,120,' + (0.22 * (1 - k)) + ')'; g.lineWidth = max(1, 2 * d.u); circ(g, d.cx, d.cy, d.r * (1 + k * 1.6)); g.stroke(); }
    g.restore();
    g.fillStyle = 'rgba(255,220,170,0.35)'; for (i = 0; i < 18; i++) { var x = (i * 97.3 + t * 6) % W, y = H * 0.15 + ((i * 53.1 + t * (3 + i % 4)) % (H * 0.75)); g.fillRect(x, y, 1.4, 1.4); }
  }
};

/* =============================================================== KBCULVERT: Culvert Five under the Collegium */
BG.kbculvert = {
  st: function (c, W, H, R) {
    var u = U(W, H), P = proj(W, H, 0.56, 0.47), i, z;
    c.fillStyle = '#0a0a10'; c.fillRect(0, 0, W, H);
    /* the barrel vault: brick rings going away into the dark */
    var zb = 9, rr = 1.3;
    for (z = zb; z >= 0.75; z -= 0.28) { var a = P(0, -0.15, z), r = rr * max(W, H) * 0.5 / z, lit = max(0, 1 - abs(z - 1.6) / 2.4) * 0.85 + 0.15 * (1 - z / zb);
      var col = 'rgb(' + floor(40 + 70 * lit) + ',' + floor(34 + 56 * lit) + ',' + floor(46 + 66 * lit) + ')';
      c.strokeStyle = col; c.lineWidth = max(1, r * 0.2); c.beginPath(); c.arc(a[0], a[1], r, PI * 1.02, PI * 1.98); c.stroke();
      c.strokeStyle = 'rgba(10,8,14,0.55)'; c.lineWidth = max(0.6, r * 0.012); c.beginPath(); c.arc(a[0], a[1], r * 0.9, PI * 1.02, PI * 1.98); c.stroke(); }
    /* side walls below the springing line */
    [-1, 1].forEach(function (sd) { quad(c, P(sd * rr, -0.15, 0.75), P(sd * rr, -0.15, zb), P(sd * rr, 0.85, zb), P(sd * rr, 0.85, 0.75)); c.fillStyle = lin(c, sd < 0 ? 0 : W, 0, W * 0.56, 0, [[0, '#2e2836'], [0.6, '#4a3e4c'], [1, '#141018']]); c.fill(); });
    brickRect(c, R, 0, P(0, -0.15, 0.75)[1], W * 0.25, H, 22 * u, 9 * u, ['#5a4654', '#523e4c', '#604c58', '#4a3a46'], '#2a2028', W * 0.25, H * 0.45, W * 0.5);
    /* the walkways and the channel of pale lavender water down the middle */
    quad(c, P(-0.55, 0.85, 0.75), P(0.55, 0.85, 0.75), P(0.55, 0.85, zb), P(-0.55, 0.85, zb)); c.fillStyle = lin(c, 0, P(0, 0.85, zb)[1], 0, H, [[0, '#2a2a3c'], [0.5, '#6a6488'], [1, '#9890b8']]); c.fill();
    for (i = 0; i < 60; i++) { var wz = 0.8 + R() * 6, wx = (R() - 0.5) * 1.0, wp = P(wx, 0.85, wz); c.fillStyle = 'rgba(230,220,255,' + (0.1 + 0.25 / wz) + ')'; c.fillRect(wp[0], wp[1], 30 * u / wz, max(1, 1.5 * u / wz)); }
    [-1, 1].forEach(function (sd) { quad(c, P(sd * 0.55, 0.85, 0.75), P(sd * rr, 0.85, 0.75), P(sd * rr, 0.85, zb), P(sd * 0.55, 0.85, zb)); c.fillStyle = lin(c, 0, P(0, 0.85, zb)[1], 0, H, [[0, '#1e1a22'], [1, '#4a4048']]); c.fill();
      var k0 = P(sd * 0.55, 0.85, 0.75), k1 = P(sd * 0.55, 0.85, zb); c.strokeStyle = 'rgba(220,200,230,0.3)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(k0[0], k0[1]); c.lineTo(k1[0], k1[1]); c.stroke(); });
    /* the painted white X on the right wall, a way along */
    var xz = W > H ? 3.2 : 5.2, xp = P(rr, 0.25, xz), xs = 0.5 * max(W, H) * 0.5 / xz; c.strokeStyle = 'rgba(240,240,236,0.82)'; c.lineWidth = xs * 0.11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(xp[0] - xs * 0.15, xp[1] - xs * 0.42); c.lineTo(xp[0] - xs * 0.03, xp[1] + xs * 0.36); c.moveTo(xp[0] - xs * 0.03, xp[1] - xs * 0.4); c.lineTo(xp[0] - xs * 0.17, xp[1] + xs * 0.34); c.stroke();
    c.strokeStyle = 'rgba(240,240,236,0.25)'; c.lineWidth = xs * 0.04; c.beginPath(); c.moveTo(xp[0] - xs * 0.08, xp[1] + xs * 0.36); c.lineTo(xp[0] - xs * 0.08, xp[1] + xs * 0.55); c.stroke();
    /* the near wall lamp */
    var lp = [W * 0.12, H * 0.42]; c.fillStyle = '#1a1418'; c.fillRect(lp[0] - 3 * u, lp[1], 6 * u, 26 * u); c.fillStyle = '#ffe0a0'; ell(c, lp[0], lp[1] - 4 * u, 6 * u, 9 * u); c.fill();
    blob(c, lp[0], lp[1], 140 * u, 120 * u, '#ffc880', 0.2);
    /* past the X: the dark, and nothing */
    var far = P(0, 0.2, zb); blob(c, far[0], far[1], 90 * u, 70 * u, '#000000', 0.9);
    vig(c, W, H, 0.7);
    return { lx: lp[0], ly: lp[1] - 4 * u, u: u, fx: far[0], fy: far[1], wy: P(0, 0.85, 1.2)[1] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var fl = 0.85 + 0.1 * sin(t * 6.3) + 0.05 * sin(t * 17); addL(g, d.lx, d.ly, 60 * d.u * fl, '#ffcf8a', 0.4 * fl);
    /* drips from the vault into the channel */
    g.fillStyle = 'rgba(210,200,255,0.6)'; for (var i = 0; i < 5; i++) { var k = ((t * 0.6 + i * 0.37) % 1), x = W * (0.42 + i * 0.05); g.fillRect(x, H * 0.12 + k * (d.wy - H * 0.12), 1.4 * d.u, 4 * d.u); }
    /* something in the far dark: two dim points, now and then */
    var on = sin(t * 0.37) > 0.82; if (on) { g.fillStyle = 'rgba(200,240,210,0.5)'; circ(g, d.fx - 4 * d.u, d.fy, 1.4 * d.u); g.fill(); circ(g, d.fx + 4 * d.u, d.fy, 1.4 * d.u); g.fill(); }
  }
};

/* =============================================================== KBPROVING: the Proving Court */
BG.kbproving = {
  st: function (c, W, H, R) {
    var u = U(W, H), i, k, hz = H * 0.5;
    /* bright sky with high thin cloud */
    c.fillStyle = lin(c, 0, 0, 0, hz, [[0, '#5a8ac8'], [0.7, '#9cc0e4'], [1, '#d8e6f0']]); c.fillRect(0, 0, W, hz);
    for (i = 0; i < 14; i++) blob(c, R() * W, R() * hz * 0.5, (60 + R() * 120) * u, (6 + R() * 8) * u, '#ffffff', 0.35);
    /* the far side of the ring of stands: tiers of seats in a wide curve, with people as dabs of colour */
    var cx = W * 0.5, top = hz - 120 * u;
    for (k = 0; k < 6; k++) { var y = top + k * 18 * u; c.fillStyle = k % 2 ? '#c8a878' : '#b8986a'; c.beginPath(); c.ellipse(cx, y + 300 * u, W * 0.9 - k * 8 * u, 300 * u, 0, PI * 1.05, PI * 1.95); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(90,60,30,0.4)'; c.lineWidth = 1.5 * u; c.beginPath(); c.ellipse(cx, y + 300 * u, W * 0.9 - k * 8 * u, 300 * u, 0, PI * 1.05, PI * 1.95); c.stroke(); }
    var cols = ['#7a3a3a', '#3a5a7a', '#e0d0b0', '#4a6a3a', '#a08040', '#5a4a6a', '#d8d8d8'];
    for (i = 0; i < 700; i++) { var px = R() * W, py = top + R() * 104 * u; c.fillStyle = cols[floor(R() * cols.length)]; c.fillRect(px, py, 2.2 * u, 3.2 * u); c.fillStyle = 'rgba(240,210,180,0.9)'; c.fillRect(px + 0.4 * u, py - 1.6 * u, 1.4 * u, 1.4 * u); }
    /* the hill tent with its stripes, and the plain bench at the end */
    var tx = W * 0.66, ty = top + 10 * u; for (i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f0ece0' : '#2a4a7a'; poly(c, [tx + i * 14 * u, ty + 34 * u, tx + i * 14 * u + 14 * u, ty + 34 * u, tx + 56 * u, ty - 6 * u]); c.fill(); }
    /* pennants on poles along the stand top */
    for (i = 0; i < 9; i++) { var fx = W * (0.06 + i * 0.11), fy = top - 6 * u; c.fillStyle = '#4a3a2a'; c.fillRect(fx, fy - 46 * u, 2.2 * u, 46 * u); c.fillStyle = ['#a83a30', '#2a5a9a', '#d8b040'][i % 3]; poly(c, [fx + 2 * u, fy - 46 * u, fx + 30 * u, fy - 40 * u, fx + 2 * u, fy - 32 * u]); c.fill(); }
    /* the court floor: warm sandstone, the chalk ring, the iron square and the trapdoor */
    c.fillStyle = lin(c, 0, hz + 10 * u, 0, H, [[0, '#c8a070'], [1, '#e0bc88']]); c.fillRect(0, top + 104 * u, W, H);
    for (i = 0; i < 90; i++) blob(c, R() * W, hz + R() * (H - hz), (20 + R() * 60) * u, (4 + R() * 8) * u, i % 2 ? '#a07848' : '#f0d0a0', 0.18);
    var fy0 = hz + 120 * u; c.strokeStyle = 'rgba(250,248,240,0.75)'; c.lineWidth = 3 * u; c.beginPath(); c.ellipse(W * 0.5, fy0 + 40 * u, W * 0.36, 70 * u, 0, 0, TAU); c.stroke();
    c.strokeStyle = '#3a3a40'; c.lineWidth = 2 * u; for (i = 0; i < 4; i++) { var rx = W * 0.5 + (i % 2 ? 1 : -1) * 60 * u, ry = fy0 + (i < 2 ? 10 : 70) * u; c.beginPath(); c.ellipse(rx, ry, 8 * u, 3 * u, 0, 0, TAU); c.stroke(); }
    c.fillStyle = '#4a3a2a'; poly(c, [W * 0.62, fy0 + 20 * u, W * 0.74, fy0 + 20 * u, W * 0.77, fy0 + 50 * u, W * 0.6, fy0 + 50 * u]); c.fill();
    c.strokeStyle = '#2a201a'; c.lineWidth = 2 * u; for (i = 1; i < 5; i++) { c.beginPath(); c.moveTo(W * (0.61 + i * 0.03), fy0 + 20 * u); c.lineTo(W * (0.6 + i * 0.034), fy0 + 50 * u); c.stroke(); }
    /* the brass bell on its post, left */
    var bx = W * 0.2, by = fy0; c.fillStyle = '#5a4430'; c.fillRect(bx - 3 * u, by - 90 * u, 6 * u, 90 * u); c.fillRect(bx - 22 * u, by - 92 * u, 44 * u, 5 * u);
    c.fillStyle = lin(c, bx - 16 * u, 0, bx + 16 * u, 0, [[0, '#8a6a2a'], [0.4, '#e8c060'], [1, '#7a5a20']]); poly(c, [bx - 8 * u, by - 86 * u, bx + 8 * u, by - 86 * u, bx + 16 * u, by - 56 * u, bx - 16 * u, by - 56 * u]); c.fill();
    vig(c, W, H, 0.35);
    return { bx: bx, by: by - 70 * u, u: u, top: top };
  },
  dyn: function (g, W, H, t, opt, d) {
    /* pennants flutter (a little light flicker on the bell), dust drifts low over the court */
    addL(g, d.bx + sin(t * 0.7) * 2 * d.u, d.by, 22 * d.u, '#fff0b0', 0.12 + 0.06 * sin(t * 2));
    g.fillStyle = 'rgba(255,240,210,0.35)'; for (var i = 0; i < 20; i++) { var x = (i * 71.3 + t * (10 + i % 5)) % W, y = H * 0.62 + (i * 37) % (H * 0.35) + sin(t + i) * 3; g.fillRect(x, y, 2, 1); }
  }
};

/* =============================================================== KBSTAIR: inside the old bell tower */
BG.kbstair = {
  st: function (c, W, H, R) {
    var u = U(W, H), i, cx = W * 0.5;
    c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0e0e12'], [0.5, '#2a2a30'], [1, '#3a3836']]); c.fillRect(0, 0, W, H);
    /* the round tower wall, seen from inside, curving away at both sides */
    for (i = 0; i < 40; i++) { var x = (i / 39) * W, k = abs(x - cx) / (W * 0.5); c.fillStyle = 'rgba(0,0,0,' + (k * 0.55) + ')'; c.fillRect(x, 0, W / 38 + 1, H); }
    for (var row = 0; row < 40; row++) { var y = row * 16 * u; for (var col = 0; col < 18; col++) { var bx = (col + (row % 2) * 0.5) / 18 * W; c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1; c.strokeRect(bx, y, W / 18, 16 * u); } }
    /* the stair winding up the wall: wedge steps rising from bottom-left round to the top-right */
    var steps = 26, sp = [];
    for (i = 0; i <= steps; i++) { var f = i / steps; sp.push([W * (0.02 + f * 0.94), H * (0.98 - f * 0.86) + sin(f * PI) * 8 * u]); }
    /* the stone underside of the stair, hugging the wall */
    c.beginPath(); c.moveTo(sp[0][0], sp[0][1]); for (i = 1; i <= steps; i++) c.lineTo(sp[i][0], sp[i][1]); for (i = steps; i >= 0; i--) c.lineTo(sp[i][0] - 6 * u, sp[i][1] + 34 * u); c.closePath();
    c.fillStyle = lin(c, 0, H * 0.1, 0, H, [[0, '#2a2824'], [1, '#4a4640']]); c.fill();
    for (i = 0; i < steps; i++) { var a0 = sp[i], a1 = sp[i + 1], rise = (a0[1] - a1[1]);
      c.fillStyle = '#8a8478'; poly(c, [a0[0], a0[1], a1[0], a0[1], a1[0] + 7 * u, a0[1] - 6 * u, a0[0] + 7 * u, a0[1] - 6 * u]); c.fill();
      c.fillStyle = '#5e5a52'; c.fillRect(a1[0], a1[1], 2 * u, rise + 1); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(a0[0], a0[1], a1[0] - a0[0], 2 * u); }
    /* slit windows with shafts of gold light falling across */
    var slits = [[0.26, 0.3], [0.62, 0.18], [0.8, 0.55]], out = [];
    slits.forEach(function (s) { var x = W * s[0], y = H * s[1]; c.fillStyle = '#f6e8c0'; c.fillRect(x, y, 6 * u, 46 * u); out.push([x + 3 * u, y + 23 * u]);
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lin(c, x, y, x + 180 * u, y + 220 * u, [[0, 'rgba(255,220,150,0.28)'], [1, 'rgba(255,220,150,0)']]); poly(c, [x, y, x + 6 * u, y, x + 200 * u, y + 240 * u, x + 150 * u, y + 260 * u]); c.fill(); c.restore(); });
    /* a stone warden in a niche, and the bell rope hanging down the middle */
    var nx = W * 0.44, ny = H * 0.5; c.fillStyle = '#121110'; poly(c, [nx - 32 * u, ny + 76 * u, nx - 32 * u, ny - 22 * u, nx, ny - 54 * u, nx + 32 * u, ny - 22 * u, nx + 32 * u, ny + 76 * u]); c.fill();
    /* the warden: a hooded stone figure, hands on a sword point-down, eyes like coals */
    c.fillStyle = lin(c, nx - 24 * u, 0, nx + 24 * u, 0, [[0, '#4a4640'], [0.45, '#8a857c'], [1, '#3a3632']]);
    poly(c, [nx - 12 * u, ny - 30 * u, nx, ny - 40 * u, nx + 12 * u, ny - 30 * u, nx + 14 * u, ny - 8 * u, nx + 22 * u, ny + 4 * u, nx + 20 * u, ny + 70 * u, nx - 20 * u, ny + 70 * u, nx - 22 * u, ny + 4 * u, nx - 14 * u, ny - 8 * u]); c.fill();
    c.fillStyle = '#1a1816'; ell(c, nx, ny - 20 * u, 8 * u, 9 * u); c.fill();
    c.fillStyle = '#6a665e'; c.fillRect(nx - 1.5 * u, ny + 6 * u, 3 * u, 52 * u); c.fillRect(nx - 9 * u, ny + 8 * u, 18 * u, 3 * u); ell(c, nx, ny + 6 * u, 7 * u, 4 * u); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1.5 * u; for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(nx - 16 * u + i * 4 * u, ny + 20 * u); c.lineTo(nx - 18 * u + i * 4 * u, ny + 68 * u); c.stroke(); }
    ny = ny - 6 * u;
    c.strokeStyle = '#8a6a40'; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(cx + 40 * u, 0); c.quadraticCurveTo(cx + 46 * u, H * 0.5, cx + 38 * u, H * 0.9); c.stroke();
    /* the bell above, a dark mouth at the top */
    c.fillStyle = '#2a2016'; poly(c, [cx - 30 * u, 0, cx + 110 * u, 0, cx + 90 * u, 40 * u, cx - 10 * u, 40 * u]); c.fill(); c.fillStyle = '#6a5020'; ell(c, cx + 40 * u, 40 * u, 52 * u, 8 * u); c.fill();
    vig(c, W, H, 0.6);
    return { s: out, u: u, nx: nx, ny: ny - 14 * u };
  },
  dyn: function (g, W, H, t, opt, d) {
    g.fillStyle = 'rgba(255,230,180,0.45)'; for (var i = 0; i < 26; i++) { var s = d.s[i % d.s.length], k = ((t * 0.05 + i * 0.13) % 1); g.fillRect(s[0] + k * 170 * d.u + sin(t + i) * 4, s[1] + k * 210 * d.u, 1.4, 1.4); }
    var p = 0.5 + 0.5 * sin(t * 0.9); g.fillStyle = 'rgba(255,170,90,' + (0.25 + p * 0.35) + ')'; circ(g, d.nx - 4 * d.u, d.ny, 1.5 * d.u); g.fill(); circ(g, d.nx + 4 * d.u, d.ny, 1.5 * d.u); g.fill();
  }
};


/* =============================================================== BATTLE FLOORS (64px tile + whole-arena painting with edges) */
var KBF = {};
function tlf(c, col) { c.fillStyle = col; c.fillRect(0, 0, TILE, TILE); }
function slabs(c, R, cols, gw, gh, joint, sheen) {
  for (var j = 0; j < 64 / gh; j++) for (var i = -1; i <= 64 / gw; i++) { var x = i * gw + (j % 2) * gw / 2, y = j * gh; c.fillStyle = cols[floor(R() * cols.length)]; c.fillRect(x + 1, y + 1, gw - 2, gh - 2); if (sheen) { c.fillStyle = sheen; c.fillRect(x + 1, y + 1, gw - 2, 1.2); } }
  c.fillStyle = joint; for (j = 0; j <= 64 / gh; j++) { c.fillRect(0, j * gh - 0.5, 64, 1); for (i = -1; i <= 64 / gw; i++) c.fillRect(i * gw + (j % 2) * gw / 2 - 0.5, j * gh, 1, gh); }
}
function wash(c, R, W, H, n, col, a, r0, r1) { for (var i = 0; i < n; i++) blob(c, R() * W, R() * H, r0 + R() * (r1 - r0), (r0 + R() * (r1 - r0)) * (0.5 + R() * 0.5), col, a); }
function ringOut(c, W, H, M, col) { c.fillStyle = col; c.beginPath(); c.rect(-M, -M, W + 2 * M, H + 2 * M); c.rect(W, 0, -W, H); c.fill('evenodd'); }

/* kbunder: big old flagstones, straw, bone bits; heavy walls with counting marks; the round door at the top */
GT.kbunder = function (c, R) { tlf(c, '#2e241c'); slabs(c, R, ['#32281e', '#2c231a', '#362b20', '#2a2119'], 32, 32, 'rgba(8,6,4,0.6)', 'rgba(255,200,140,0.04)');
  c.fillStyle = 'rgba(170,140,80,0.35)'; for (var i = 0; i < 14; i++) { var a = R() * PI; c.save(); c.translate(R() * 64, R() * 64); c.rotate(a); c.fillRect(0, 0, 5 + R() * 6, 0.9); c.restore(); } X.speck(c, R, 16, ['rgba(0,0,0,0.25)', 'rgba(220,200,160,0.06)'], 1.1); };
KBF.kbunder = { out: '#0a0806', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#000000', 0.22, 120, 240); wash(c, R, W, H, 8, '#a07840', 0.06, 80, 180);
  /* straw drifts in the corners */
  for (var i = 0; i < 400; i++) { var cr = i % 4, x = (cr % 2 ? W - R() * 160 : R() * 160), y = (cr < 2 ? R() * 140 : H - R() * 140), a = R() * PI; c.strokeStyle = 'rgba(190,150,80,' + (0.25 + R() * 0.3) + ')'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a) * 9, y + sin(a) * 9); c.stroke(); }
  /* walls: big dark blocks with tally marks scratched along them */
  [['t'], ['l'], ['r'], ['b']].forEach(function (s) { var sd = s[0];
    c.fillStyle = '#1a140f';
    if (sd === 't') c.fillRect(-M, -M, W + 2 * M, M + 10); if (sd === 'b') c.fillRect(-M, H - 10, W + 2 * M, M + 10);
    if (sd === 'l') c.fillRect(-M, -M, M + 10, H + 2 * M); if (sd === 'r') c.fillRect(W - 10, -M, M + 10, H + 2 * M); });
  c.fillStyle = 'rgba(255,200,140,0.12)'; c.fillRect(-M, 10, W + 2 * M, 2); c.fillRect(-M, H - 12, W + 2 * M, 2); c.fillRect(10, -M, 2, H + 2 * M); c.fillRect(W - 12, -M, 2, H + 2 * M);
  for (i = 0; i < 26; i++) tally(c, R, 40 + R() * (W - 120), -M + 10 + R() * (M - 20), 2 + floor(R() * 3), 10, 'rgba(220,190,140,0.35)');
  for (i = 0; i < 16; i++) tally(c, R, -M + 8 + R() * (M - 40), 40 + R() * (H - 80), 2, 9, 'rgba(220,190,140,0.3)');
  for (i = 0; i < 16; i++) tally(c, R, W + 14 + R() * (M - 40), 40 + R() * (H - 80), 2, 9, 'rgba(220,190,140,0.3)');
  /* the round iron door set in the top wall, with the brass hand */
  var dx = W / 2, dy = -M * 0.35; c.fillStyle = '#2a2a30'; circ(c, dx, dy, 52); c.fill(); c.strokeStyle = '#0c0c0e'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#5a5a62'; c.lineWidth = 2; circ(c, dx, dy, 40); c.stroke();
  c.fillStyle = '#b8903a'; ell(c, dx, dy + 6, 9, 12); c.fill(); for (i = 0; i < 4; i++) { c.fillRect(dx - 8 + i * 4.4, dy - 14, 3, 12); }
  /* the drain hole, lower left */
  c.fillStyle = '#050403'; ell(c, W * 0.18, H * 0.8, 34, 16); c.fill(); c.strokeStyle = '#4a3a2c'; c.lineWidth = 4; ell(c, W * 0.18, H * 0.8, 36, 17); c.stroke();
  /* dark stains running from it */
  for (i = 0; i < 12; i++) blob(c, W * 0.18 + (R() - 0.3) * 120, H * 0.8 + (R() - 0.5) * 80, 20 + R() * 30, 8 + R() * 12, '#000000', 0.25);
}, dyn: function (g, t, x0, y0, w, h) { var p = 0.5 + 0.5 * sin(t * 1.3); addL(g, w / 2, -18, 70 + p * 16, '#ffb860', 0.16 + p * 0.08); } };

/* kbculvert: dry brick walk with the channel of pale water along the right side; the white X on the top wall */
GT.kbculvert = function (c, R) { tlf(c, '#3e3440'); slabs(c, R, ['#463a48', '#40343f', '#4a3e4a', '#3c323e'], 16, 8, 'rgba(20,14,22,0.5)', 'rgba(230,210,240,0.05)'); X.speck(c, R, 18, ['rgba(0,0,0,0.18)', 'rgba(220,210,255,0.05)'], 1); };
KBF.kbculvert = { out: '#0c0a12', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#9a8cc8', 0.06, 100, 220); wash(c, R, W, H, 10, '#000000', 0.18, 80, 200);
  /* the channel down the right */
  var cx0 = W - 130; c.fillStyle = lin(c, cx0, 0, W + M, 0, [[0, '#4a4468'], [0.3, '#7a72a0'], [1, '#2a2440']]); c.fillRect(cx0, -M, W + M - cx0, H + 2 * M);
  c.strokeStyle = 'rgba(240,230,255,0.18)'; c.lineWidth = 2; for (var i = 0; i < 70; i++) { var y = -M + R() * (H + 2 * M), x = cx0 + 10 + R() * 120; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 14 + R() * 30); c.stroke(); }
  c.fillStyle = '#5a4a5a'; c.fillRect(cx0 - 10, -M, 12, H + 2 * M); c.fillStyle = 'rgba(240,220,240,0.3)'; c.fillRect(cx0 - 10, -M, 12, 2);
  /* brick wall along the left and the top */
  c.fillStyle = '#2a2230'; c.fillRect(-M, -M, M + 12, H + 2 * M); c.fillRect(-M, -M, W + 2 * M, M + 12);
  c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 1; for (var yy = -M; yy < H + M; yy += 9) { c.beginPath(); c.moveTo(-M, yy); c.lineTo(12, yy); c.stroke(); } for (var xx = -M; xx < W + M; xx += 22) { c.beginPath(); c.moveTo(xx, -M); c.lineTo(xx, 12); c.stroke(); }
  c.fillStyle = 'rgba(220,200,240,0.14)'; c.fillRect(-M, 10, W + 2 * M, 2); c.fillRect(10, -M, 2, H + 2 * M);
  /* the white X painted on the top wall, toward the channel end */
  var x = W - 200, y = -20; c.strokeStyle = 'rgba(242,242,236,0.85)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 18, y - 22); c.lineTo(x + 18, y + 22); c.moveTo(x + 18, y - 22); c.lineTo(x - 18, y + 22); c.stroke();
  c.strokeStyle = 'rgba(242,242,236,0.5)'; c.lineWidth = 3; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(x, 14); c.lineTo(x, H * 0.12); c.stroke(); c.setLineDash([]);
  /* a dark wet line along the bottom edge (the culvert goes on below) */
  c.fillStyle = '#1a1420'; c.fillRect(-M, H - 6, W + 2 * M, M + 6);
}, dyn: function (g, t, x0, y0, w, h) { g.fillStyle = 'rgba(230,220,255,0.25)'; for (var i = 0; i < 10; i++) { var y = ((t * 40 + i * 97) % (h + 60)) - 30; g.fillRect(w - 100 + (i * 13) % 90, y, 2, 10); } } };

/* kbproving: warm sandstone, the chalk ring, the iron square with its rings, the trapdoor; the stands on every side */
GT.kbproving = function (c, R) { tlf(c, '#c8a070'); slabs(c, R, ['#cca474', '#c49c6c', '#d2aa7a', '#c09868'], 32, 16, 'rgba(110,76,40,0.3)', 'rgba(255,240,210,0.1)'); X.speck(c, R, 26, ['rgba(120,80,40,0.14)', 'rgba(255,240,210,0.1)'], 1.2); };
KBF.kbproving = { out: '#8a6a48', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 14, '#f0d0a0', 0.12, 100, 240); wash(c, R, W, H, 10, '#8a6038', 0.08, 80, 200);
  /* chalk ring and iron square */
  c.strokeStyle = 'rgba(250,248,240,0.55)'; c.lineWidth = 5; c.beginPath(); c.ellipse(W / 2, H / 2, W * 0.36, H * 0.36, 0, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(40,40,48,0.5)'; c.lineWidth = 3; c.strokeRect(W / 2 - 110, H / 2 - 110, 220, 220);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { c.strokeStyle = '#2a2a30'; c.lineWidth = 4; circ(c, W / 2 + q[0] * 110, H / 2 + q[1] * 110, 9); c.stroke(); });
  /* the trapdoor by the square */
  c.fillStyle = '#4a3a2a'; c.fillRect(W / 2 + 140, H / 2 - 40, 80, 80); c.strokeStyle = '#2a1e14'; c.lineWidth = 3; for (var i = 1; i < 5; i++) { c.beginPath(); c.moveTo(W / 2 + 140 + i * 16, H / 2 - 40); c.lineTo(W / 2 + 140 + i * 16, H / 2 + 40); c.stroke(); } c.strokeRect(W / 2 + 140, H / 2 - 40, 80, 80);
  /* the stand walls round all sides: a low stone wall, then tiers of seats and a crowd */
  var cols = ['#7a3a3a', '#3a5a7a', '#e0d0b0', '#4a6a3a', '#a08040', '#5a4a6a'];
  function stand(x, y, w, h, horiz) { c.fillStyle = '#a07a50'; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(80,50,30,0.3)'; for (var k = 0; k < 6; k++) { if (horiz) c.fillRect(x, y + k * h / 6, w, 2); else c.fillRect(x + k * w / 6, y, 2, h); }
    for (var n = 0; n < w * h / 160; n++) { c.fillStyle = cols[floor(R() * cols.length)]; c.fillRect(x + R() * w, y + R() * h, 4, 5); } }
  stand(-M, -M, W + 2 * M, M - 14, true); stand(-M, H + 14, W + 2 * M, M - 14, true); stand(-M, -M, M - 14, H + 2 * M, false); stand(W + 14, -M, M - 14, H + 2 * M, false);
  c.fillStyle = '#d8c0a0'; c.fillRect(-M, -16, W + 2 * M, 14); c.fillRect(-M, H + 2, W + 2 * M, 14); c.fillRect(-16, -M, 14, H + 2 * M); c.fillRect(W + 2, -M, 14, H + 2 * M);
  c.fillStyle = 'rgba(90,60,30,0.35)'; c.fillRect(-M, -2, W + 2 * M, 3); c.fillRect(-2, -M, 3, H + 2 * M);
}, dyn: null };

/* kbstair: worn stone steps fanning round, a landing; the tower wall with slits of light round the edges */
GT.kbstair = function (c, R) { tlf(c, '#5a5650'); for (var j = 0; j < 4; j++) { c.fillStyle = ['#5e5a54', '#56524c', '#625e56', '#58544e'][floor(R() * 4)]; c.fillRect(0, j * 16 + 1, 64, 14); c.fillStyle = 'rgba(255,240,210,0.08)'; c.fillRect(0, j * 16 + 1, 64, 2); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, j * 16 + 14, 64, 2); c.fillRect(floor(R() * 64), j * 16, 1, 16); } X.speck(c, R, 16, ['rgba(0,0,0,0.2)', 'rgba(255,240,210,0.06)'], 1); };
KBF.kbstair = { out: '#141418', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#000000', 0.2, 100, 220);
  /* a fan of step edges round the centre post */
  c.strokeStyle = 'rgba(20,18,16,0.45)'; c.lineWidth = 3; for (var i = 0; i < 18; i++) { var a = i / 18 * TAU; c.beginPath(); c.moveTo(W / 2 + cos(a) * 40, H / 2 + sin(a) * 40); c.lineTo(W / 2 + cos(a) * W, H / 2 + sin(a) * W); c.stroke(); }
  c.fillStyle = '#3a3834'; circ(c, W / 2, H / 2, 38); c.fill(); c.strokeStyle = '#7a746a'; c.lineWidth = 3; circ(c, W / 2, H / 2, 38); c.stroke();
  /* the tower wall round the outside, slits of gold light falling in */
  ringOut(c, W, H, M, '#24221f'); c.fillStyle = 'rgba(255,240,200,0.12)'; c.fillRect(-M, -2, W + 2 * M, 2); c.fillRect(-M, H, W + 2 * M, 2); c.fillRect(-2, -M, 2, H + 2 * M); c.fillRect(W, -M, 2, H + 2 * M);
  [[0.2, 't'], [0.7, 't'], [0.4, 'b'], [0.3, 'l'], [0.75, 'r']].forEach(function (s) { var f = s[0], sd = s[1], x, y, dx, dy;
    if (sd === 't') { x = W * f; y = 0; dx = 30; dy = 220; } else if (sd === 'b') { x = W * f; y = H; dx = -30; dy = -220; } else if (sd === 'l') { x = 0; y = H * f; dx = 220; dy = 30; } else { x = W; y = H * f; dx = -220; dy = -30; }
    c.fillStyle = '#f6e8c0'; c.fillRect(x - 3, y - 3, 6, 6); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,220,150,0.1)'; poly(c, [x - 6, y, x + 6, y, x + dx + 30, y + dy, x + dx - 30, y + dy]); c.fill(); c.restore(); });
}, dyn: null };

var FL = { key: null, cv: null, M: 60 };
var groundOld = ART.ground;
ART.ground = function (g, area, x0, y0, w, h, t) {
  var F = KBF.hasOwnProperty(area) ? KBF[area] : null;
  groundOld(g, area, x0, y0, w, h, t);
  if (!F || !g) return;
  try {
    var key = area + '|' + w + '|' + h, M = FL.M, SC = 0.7;
    if (FL.key !== key) { if (FL.cv) FL.cv.width = FL.cv.height = 0; FL.cv = null;
      var cv = X.mk((w + 2 * M) * SC, (h + 2 * M) * SC), c = cv.getContext('2d'); c.scale(SC, SC); c.translate(M, M); ringOut(c, w, h, M, F.out || '#000');
      F.paint(c, RNG(X.hashStr(area) + 23), w, h, M); FL.key = key; FL.cv = cv; }
    g.drawImage(FL.cv, x0 - M, y0 - M, w + 2 * M, h + 2 * M);
    if (F.dyn) { g.save(); g.translate(x0, y0); F.dyn(g, +t || 0, x0, y0, w, h); g.restore(); }
  } catch (e) { if (window.ASC_ART_DEBUG) console.error(e); }
};
ART.kbFloors = Object.keys(KBF);


/* =============================================================== PROPS (drawn standing, base at 0,0). Lit ones in ART.kbLit. */
function box(g, x, y, w, h, d, top, side, front) { poly(g, [x, y, x, y - h, x + w, y - h, x + w, y]); fillS(g, front); poly(g, [x, y - h, x + d, y - h - d, x + w + d, y - h - d, x + w, y - h]); fillS(g, top); poly(g, [x + w, y, x + w, y - h, x + w + d, y - h - d, x + w + d, y - d]); fillS(g, side); }
var LIT = {};
/* below the stair */
DEC.kbcage = function (g) { shadowE(g, 2, 0, 16, 4); g.strokeStyle = C(OUT); g.lineWidth = 3.4; for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-12 + i * 6, 0); g.lineTo(-12 + i * 6 + (i === 3 ? 5 : 0), -22 + (i === 3 ? 6 : 0)); g.stroke(); }
  g.strokeStyle = C('#5a4a3a'); g.lineWidth = 1.8; for (i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-12 + i * 6, 0); g.lineTo(-12 + i * 6 + (i === 3 ? 5 : 0), -22 + (i === 3 ? 6 : 0)); g.stroke(); }
  box(g, -14, -21, 26, 3, 4, '#6a5a48', '#3a2e24', '#4e4034'); box(g, -14, 1, 26, 3, 4, '#6a5a48', '#3a2e24', '#4e4034'); };
DEC.kbbones = function (g, t, lw, x) { g.fillStyle = 'rgba(0,0,0,0.25)'; ell(g, 0, 0, 12, 3); g.fill(); var cs = '#d8d0b8';
  for (var i = 0; i < 4; i++) { g.save(); g.rotate(sin(x * 1.3 + i * 2) * 1.2); g.translate(-6 + i * 3, -1 - (i % 2) * 2); g.fillStyle = C(cs); g.fillRect(-6, -1, 12, 2); circ(g, -6, -1.6, 1.6); g.fill(); circ(g, -6, 0.6, 1.6); g.fill(); circ(g, 6, -1.6, 1.6); g.fill(); circ(g, 6, 0.6, 1.6); g.fill(); g.restore(); } };
DEC.kbstraw = function (g, t, lw, x) { g.fillStyle = 'rgba(0,0,0,0.2)'; ell(g, 0, 0, 14, 4); g.fill(); g.fillStyle = C('#a8884a'); ell(g, 0, -3, 13, 5); g.fill();
  g.strokeStyle = C('#d8b868'); g.lineWidth = 1; for (var i = 0; i < 16; i++) { var a = sin(x + i * 1.7) * 1.4 - PI / 2, r = 6 + (i % 4) * 2; g.beginPath(); g.moveTo(cos(i) * 8, -3); g.lineTo(cos(i) * 8 + cos(a) * r, -3 + sin(a) * r * 0.6); g.stroke(); } };
DEC.kbsconce = function (g, t, lw, x) { var fl = 0.85 + 0.1 * sin(t * 9 + x) + 0.05 * sin(t * 23 + x); addL(g, 0, -30, 26 * fl, '#ffa850', 0.5 * fl); shadowE(g, 0, 0, 5, 1.6);
  poly(g, [-1.5, 0, -1.5, -24, 1.5, -24, 1.5, 0]); fillS(g, '#2a2420'); poly(g, [-4, -24, 4, -24, 3, -28, -3, -28]); fillS(g, '#3a3028');
  g.fillStyle = C('#ffcf6a'); g.beginPath(); g.moveTo(-2.6, -28); g.quadraticCurveTo(-3 + sin(t * 8) * 1, -34, 0, -38 - fl * 2); g.quadraticCurveTo(3, -34, 2.6, -28); g.fill(); }; LIT.kbsconce = [30, 0.9, 'torch'];
/* Culvert Five */
DEC.kbgrate = function (g) { shadowE(g, 0, 0, 12, 3); g.fillStyle = C('#1a161c'); ell(g, 0, -1, 11, 4); g.fill(); g.strokeStyle = C('#5a5260'); g.lineWidth = 1.6; for (var i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 3, -4); g.lineTo(i * 3, 2); g.stroke(); } ell(g, 0, -1, 11, 4); g.stroke(); };
DEC.kbbricks = function (g) { shadowE(g, 1, 0, 13, 3); box(g, -11, 0, 10, 4, 3, '#7a5a64', '#3a2a32', '#5a4248'); box(g, 0, 0, 10, 4, 3, '#7a5a64', '#3a2a32', '#5a4248'); box(g, -6, -4, 10, 4, 3, '#846670', '#3a2a32', '#624a50'); };
DEC.kbwalllamp = function (g, t, lw, x) { var fl = 0.88 + 0.08 * sin(t * 6 + x) + 0.04 * sin(t * 17 + x); addL(g, 0, -34, 30 * fl, '#ffcf8a', 0.5 * fl); shadowE(g, 0, 0, 6, 2);
  poly(g, [-2, 0, -2, -28, 2, -28, 2, 0]); fillS(g, '#2a2430'); poly(g, [-5, -28, 5, -28, 5.5, -38, 0, -42, -5.5, -38]); fillS(g, '#ffe0a0'); g.fillStyle = C('#fff4d8'); ell(g, 0, -34, 2, 3.4 * fl); g.fill(); }; LIT.kbwalllamp = [34, 1, 'lamp'];
/* the Proving Court */
DEC.kbpennant = function (g, t, lw, x) { shadowE(g, 0, 0, 6, 2); poly(g, [-1.4, 0, -1.4, -46, 1.4, -46, 1.4, 0]); fillS(g, '#5a4430'); var w = sin(t * 3 + x) * 3, col = ['#a83a30', '#2a5a9a', '#d8b040'][abs(floor(x)) % 3];
  g.beginPath(); g.moveTo(1.4, -46); g.quadraticCurveTo(12, -44 + w, 24, -40 + w * 1.4); g.quadraticCurveTo(12, -38 + w, 1.4, -34); g.closePath(); fillS(g, col); };
DEC.kbbellpost = function (g, t) { shadowE(g, 0, 0, 12, 3); poly(g, [-2.2, 0, -2.2, -54, 2.2, -54, 2.2, 0]); fillS(g, '#5a4430'); poly(g, [-14, -54, 14, -54, 14, -57, -14, -57]); fillS(g, '#4a3828');
  var sw = sin(t * 0.8) * 0.06; g.save(); g.translate(0, -52); g.rotate(sw); poly(g, [-5, 2, 5, 2, 10, 20, -10, 20]); fillS(g, '#d8b050'); g.fillStyle = C('#fff0b0'); g.fillRect(-3, 4, 1.6, 14); g.restore(); };
DEC.kbchain = function (g, t, lw, x) { g.fillStyle = 'rgba(0,0,0,0.2)'; ell(g, 0, 0, 14, 3); g.fill(); g.strokeStyle = C('#4a4a52'); g.lineWidth = 2.2; for (var i = 0; i < 6; i++) { ell(g, -12 + i * 5, -2 + sin(x + i) * 1.2, 2.8, 1.6); g.stroke(); } };
DEC.kbbench = function (g) { shadowE(g, 2, 0, 20, 4); box(g, -18, -6, 34, 3, 6, '#8a6a46', '#4a3622', '#6a5034'); box(g, -16, 0, 3, 6, 2, '#5a4430', '#3a2a1a', '#4a3828'); box(g, 11, 0, 3, 6, 2, '#5a4430', '#3a2a1a', '#4a3828'); };
/* the bell tower */
DEC.kbwarden = function (g, t, lw, x) { shadowE(g, 0, 0, 12, 3.4); box(g, -10, 0, 18, 6, 5, '#7a766e', '#3a3834', '#5a5650');
  poly(g, [-7, -6, -8, -30, 8, -30, 7, -6]); fillS(g, '#6a6660'); circ(g, 0, -36, 6.5); fillS(g, '#726e68'); poly(g, [-11, -28, -8, -30, -8, -14, -11, -12]); fillS(g, '#5a5650'); poly(g, [11, -28, 8, -30, 8, -14, 11, -12]); fillS(g, '#5a5650');
  var p = 0.5 + 0.5 * sin(t * 1.1 + x); g.fillStyle = 'rgba(255,170,90,' + (0.3 + 0.4 * p) + ')'; g.fillRect(-3, -37, 2, 1.6); g.fillRect(1, -37, 2, 1.6); };
DEC.kbrubble = function (g, t, lw, x) { shadowE(g, 1, 0, 13, 3); var cs = ['#6a665e', '#5a564e', '#7a766c']; for (var i = 0; i < 6; i++) { var px = -9 + (i * 4.3) % 18, py = -1 - (i % 3) * 2.6, s = 2.5 + (i % 3); poly(g, [px - s, py, px - s * 0.6, py - s, px + s * 0.7, py - s * 0.8, px + s, py]); fillS(g, cs[i % 3]); } };
DEC.kbrope = function (g, t, lw, x) { g.fillStyle = 'rgba(0,0,0,0.2)'; ell(g, 0, 0, 9, 3); g.fill(); for (var i = 0; i < 3; i++) { g.lineWidth = 3; g.strokeStyle = C(OUT); ell(g, 0, -2 - i * 2, 8 - i, 2.6 - i * 0.3); g.stroke(); g.lineWidth = 1.8; g.strokeStyle = C('#a07a48'); g.stroke(); }
  g.strokeStyle = C('#a07a48'); g.lineWidth = 2; g.beginPath(); g.moveTo(2, -7); g.quadraticCurveTo(4 + sin(t) * 1, -30, 3, -60); g.stroke(); };
ART.kbLit = LIT;

})();
