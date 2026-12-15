/* MEASURED - late-game art (chapters 37-100): painted backgrounds, battle grounds and props for the
   iron ship, the First Shore (Calder, Iron Row, the Weighing House, the Nine), Shaft Forty, the Deep,
   the siege, Orrel's black ship, the Hollow and the epilogue wall. Uses art.js internals through ASC.art._ */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC, TILE = X.TILE;
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, floor = Math.floor, abs = Math.abs;
var lin = X.lin, rad = X.rad, vgrad = X.vgrad, glow = X.glow, glowE = X.glowE, poly = X.poly, ell = X.ell, circ = X.circ, shade = X.shade, rgba = X.rgba, mix = X.mix, RNG = X.RNG;

/* ---------- shared painting helpers ---------- */
function U(W, H) { return min(W, H) / 400; }
function stars(c, R, n, W, h, col) { c.fillStyle = col || '#dfe6f4'; for (var i = 0; i < n; i++) { c.globalAlpha = 0.25 + R() * 0.6; var s = R() < 0.1 ? 1.6 : 0.9; c.fillRect(R() * W, R() * h, s, s); } c.globalAlpha = 1; }
function clouds(c, R, W, y0, y1, col, n, u) { c.fillStyle = col; for (var i = 0; i < n; i++) { var x = R() * W, y = y0 + R() * (y1 - y0), w = (60 + R() * 140) * u; for (var k = 0; k < 5; k++) { ell(c, x + (k - 2) * w * 0.22, y + sin(k * 1.7) * 4 * u, w * (0.2 + R() * 0.15), w * 0.07 + R() * 4 * u); c.fill(); } } }
/* a floor in perspective: rows get taller toward the viewer; seams converge on a vanishing point */
function floorPersp(c, W, H, y0, cols, seam, nRows, nCols, vx) {
  vgrad(c, W, H, y0, H, cols);
  c.strokeStyle = seam; c.lineWidth = 1; vx = vx == null ? W / 2 : vx;
  for (var k = 1; k <= nRows; k++) { var y = y0 + (H - y0) * Math.pow(k / nRows, 1.7); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (k = -nCols; k <= nCols; k++) { var bx = vx + k * W * 1.4 / nCols; c.beginPath(); c.moveTo(vx + (bx - vx) * 0.12, y0); c.lineTo(bx, H); c.stroke(); }
}
function rivets(c, x0, y0, x1, y1, n, r, col) { c.fillStyle = col; for (var i = 0; i <= n; i++) { var f = i / n; circ(c, x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, r); c.fill(); } }
function chainLine(c, x0, y0, x1, y1, sag, u, col, hl) { // a hanging chain drawn link by link
  var L = Math.hypot(x1 - x0, y1 - y0), n = max(3, floor(L / (7 * u)));
  for (var i = 0; i < n; i++) { var f = (i + 0.5) / n, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f + sag * 4 * f * (1 - f);
    c.strokeStyle = col; c.lineWidth = 1.8 * u; c.beginPath(); if (i % 2) c.ellipse(x, y, 4 * u, 1.6 * u, Math.atan2(y1 - y0, x1 - x0), 0, TAU); else { c.moveTo(x - 2.5 * u, y); c.lineTo(x + 2.5 * u, y); } c.stroke();
    if (hl && i % 2) { c.strokeStyle = hl; c.lineWidth = 0.7 * u; c.beginPath(); c.ellipse(x, y - 0.6 * u, 3 * u, 1 * u, Math.atan2(y1 - y0, x1 - x0), PI, TAU); c.stroke(); } }
}
function lampPost(c, x, yb, h, u, glowCol) {
  c.fillStyle = '#14161c'; c.fillRect(x - 1.5 * u, yb - h, 3 * u, h); c.fillRect(x - 5 * u, yb - 3 * u, 10 * u, 3 * u);
  c.fillStyle = '#1e2028'; poly(c, [x - 6 * u, yb - h - 2 * u, x + 6 * u, yb - h - 2 * u, x + 4 * u, yb - h - 12 * u, x - 4 * u, yb - h - 12 * u]); c.fill();
  c.fillStyle = glowCol; c.fillRect(x - 3.5 * u, yb - h - 10 * u, 7 * u, 7 * u); return [x, yb - h - 6.5 * u];
}
function waterBand(c, W, y0, y1, top, bot, R, u, glints) {
  c.fillStyle = lin(c, 0, y0, 0, y1, [[0, top], [1, bot]]); c.fillRect(0, y0, W, y1 - y0);
  c.strokeStyle = 'rgba(200,220,240,0.08)'; c.lineWidth = 1;
  for (var i = 0; i < 40; i++) { var y = y0 + Math.pow(R(), 1.5) * (y1 - y0), x = R() * W, w = (8 + R() * 30) * u * (0.5 + (y - y0) / (y1 - y0)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
}
function fogBand(c, W, y, h, col, a) { c.fillStyle = lin(c, 0, y - h, 0, y + h, [[0, rgba(col, 0)], [0.5, rgba(col, a)], [1, rgba(col, 0)]]); c.fillRect(0, y - h, W, h * 2); }
function motes(g, W, H, t, n, col, y0, y1, sp, sz, seed) { var R = RNG(seed || 5); g.fillStyle = col; for (var i = 0; i < n; i++) { var bx = R() * W, by = R(), v = 0.3 + R(); var y = y1 - ((by * (y1 - y0) + t * sp * v * 20) % (y1 - y0)), x = bx + sin(t * 0.7 + i) * 8; g.globalAlpha = 0.25 + 0.5 * abs(sin(t + i)); g.fillRect(x, y, sz, sz); } g.globalAlpha = 1; }
function fallers(g, W, H, t, n, col, sp, sz, seed, drift) { var R = RNG(seed || 9); g.fillStyle = col; for (var i = 0; i < n; i++) { var bx = R() * W, v = 0.4 + R(), y = (R() * H + t * sp * v * 30) % H, x = (bx + sin(t * 0.6 + i) * 10 + (drift || 0) * y * 0.1) % W; g.globalAlpha = 0.3 + 0.5 * R(); g.fillRect(x, y, sz * v, sz * v); } g.globalAlpha = 1; }
function vig(c, W, H, a) { X.vignette(c, W, H, a); }

/* ================================================================ IRON SHIP: deck of the "Steady" at night */
BG.ironship = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.42, dk = H * 0.6, i;
    vgrad(c, W, H, 0, hz, [[0, '#060912'], [0.55, '#111a2a'], [1, '#2a3648']]);
    stars(c, R, 120, W, hz * 0.7); clouds(c, R, W, hz * 0.2, hz * 0.75, 'rgba(40,52,70,0.5)', 6, u);
    glow(c, W * 0.2, H * 0.1, 110 * u, '#c8d8f0', 0.16); c.fillStyle = '#d8e2f0'; circ(c, W * 0.2, H * 0.1, 11 * u); c.fill();
    waterBand(c, W, hz, dk, '#1a2636', '#0c1220', R, u);
    c.fillStyle = 'rgba(200,215,235,0.2)'; for (i = 0; i < 18; i++) { var mx = W * 0.2 + (R() - 0.5) * 40 * u, my = hz + 4 * u + i * 3.5 * u; c.fillRect(mx - (6 + i) * u, my, (12 + i * 2) * u, 1); }
    /* deck: riveted iron plates in perspective */
    floorPersp(c, W, H, dk, [[0, '#3a3e46'], [1, '#22252c']], 'rgba(0,0,0,0.45)', 7, 6);
    for (i = 1; i <= 7; i++) { var y = dk + (H - dk) * Math.pow(i / 7, 1.7); rivets(c, 0, y - 2 * u, W, y - 2 * u, floor(W / (14 * u * (0.5 + i / 7))), 0.9 * u * (0.6 + i / 7), 'rgba(150,160,175,0.35)'); }
    c.fillStyle = 'rgba(160,190,220,0.06)'; poly(c, [W * 0.3, dk, W * 0.7, dk, W * 0.95, H, W * 0.05, H]); c.fill();
    /* bulwark rails, left and right, converging */
    [-1, 1].forEach(function (sd) {
      var xn = sd < 0 ? W * 0.12 : W * 0.88, xf = sd < 0 ? 0 : W;
      c.fillStyle = '#2a2e36'; poly(c, [xn, dk - 30 * u, xf, H * 0.72, xf, H * 0.86, xn, dk + 2 * u]); c.fill();
      c.fillStyle = '#4a505a'; poly(c, [xn, dk - 32 * u, xf, H * 0.7, xf, H * 0.72, xn, dk - 29 * u]); c.fill();
      for (var k = 0; k < 6; k++) { var f = k / 5, px = xn + (xf - xn) * f, py0 = dk - 31 * u + (H * 0.7 - dk + 31 * u) * f, py1 = dk + (H * 0.86 - dk) * f; c.fillStyle = '#1c1f26'; c.fillRect(px - (1 + f * 3) * u, py0, (2 + f * 6) * u, py1 - py0); c.fillStyle = 'rgba(170,180,195,0.45)'; circ(c, px, py0 + (py1 - py0) * 0.3, (0.8 + f * 2) * u); c.fill(); }
    });
    /* mast with yard, rigging and the signal lamp */
    var mx2 = W * 0.62, mt = H * 0.05;
    c.fillStyle = '#1a1c22'; c.fillRect(mx2 - 5 * u, mt, 10 * u, dk - mt + 10 * u); c.fillStyle = 'rgba(160,170,190,0.25)'; c.fillRect(mx2 - 4 * u, mt, 2 * u, dk - mt);
    c.fillRect(mx2 - W * 0.3, H * 0.14, W * 0.6, 4 * u); c.fillStyle = '#1a1c22'; c.fillRect(mx2 - W * 0.3, H * 0.14, W * 0.6, 3 * u);
    c.strokeStyle = 'rgba(20,22,28,0.9)'; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(mx2, mt + 6 * u); c.lineTo(W * 0.12, dk - 30 * u); c.moveTo(mx2, mt + 6 * u); c.lineTo(W * 0.92, dk - 26 * u); c.moveTo(mx2 - W * 0.3, H * 0.145); c.lineTo(W * 0.2, dk - 30 * u); c.stroke();
    c.fillStyle = '#c8c0a8'; poly(c, [mx2 - W * 0.28, H * 0.15, mx2 + W * 0.28, H * 0.15, mx2 + W * 0.24, H * 0.34, mx2 - W * 0.26, H * 0.33]); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; poly(c, [mx2 + W * 0.05, H * 0.15, mx2 + W * 0.28, H * 0.15, mx2 + W * 0.24, H * 0.34, mx2 + W * 0.08, H * 0.335]); c.fill();
    c.strokeStyle = 'rgba(80,70,60,0.35)'; c.lineWidth = 1; for (i = 1; i < 5; i++) { c.beginPath(); c.moveTo(mx2 - W * 0.27, H * (0.15 + i * 0.038)); c.lineTo(mx2 + W * 0.26, H * (0.15 + i * 0.038)); c.stroke(); }
    /* deck gear: coiled chain, capstan, crates */
    c.fillStyle = '#16181e'; ell(c, W * 0.25, H * 0.8, 40 * u, 13 * u); c.fill();
    for (i = 0; i < 4; i++) { c.strokeStyle = i % 2 ? '#5a606a' : '#40454e'; c.lineWidth = 3 * u; ell(c, W * 0.25, H * 0.795 - i * 3 * u, (36 - i * 7) * u, (11 - i * 2) * u); c.stroke(); }
    var cx = W * 0.75, cy = H * 0.82; c.fillStyle = '#2a2d34'; c.fillRect(cx - 16 * u, cy - 30 * u, 32 * u, 30 * u); c.fillStyle = '#4a4f58'; ell(c, cx, cy - 30 * u, 16 * u, 5 * u); c.fill(); c.fillStyle = '#8a6a3a'; for (i = 0; i < 4; i++) c.fillRect(cx - 24 * u + i * 14 * u, cy - 26 * u, 3 * u, 8 * u);
    vig(c, W, H, 0.55);
    return { lamp: [mx2, mt - 2 * u], hz: hz, dk: dk, u: u };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, sw = sin(t * 0.9) * 6 * u, lx = d.lamp[0] + sw, ly = d.lamp[1];
    g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, 80 * u, '#ffb050', 0.35 + 0.1 * sin(t * 3)); glow(g, lx, ly, 22 * u, '#fff0c0', 0.8); g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#ffe0a0'; circ(g, lx, ly, 4 * u); g.fill();
    var on = (t % 3) < 0.25 || ((t % 3) > 0.45 && (t % 3) < 0.6); if (on) { g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, 160 * u, '#ffd080', 0.25); g.globalCompositeOperation = 'source-over'; }
    g.strokeStyle = 'rgba(210,225,240,0.12)'; g.lineWidth = 1;
    for (var i = 0; i < 14; i++) { var y = d.hz + ((i * 13 + t * 8) % (d.dk - d.hz)), x = (i * 97 + t * 15 * (i % 2 ? 1 : -1)) % W; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 * u, y); g.stroke(); }
    fallers(g, W, H, t, 30, 'rgba(200,220,240,0.5)', 12, 1.4, 3, 2);
  }
};

/* ================================================================ CALDER: the First Shore, gold city on a cliff, nine hundred white steps */
BG.calder = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.62, i, k;
    vgrad(c, W, H, 0, hz, [[0, '#2a1e3a'], [0.45, '#8a4a4a'], [0.8, '#e8a060'], [1, '#f8d090']]);
    glow(c, W * 0.8, H * 0.38, 200 * u, '#ffe0a0', 0.45); c.fillStyle = '#fff2c8'; circ(c, W * 0.8, H * 0.38, 18 * u); c.fill();
    clouds(c, R, W, H * 0.08, H * 0.3, 'rgba(255,200,160,0.18)', 7, u);
    /* the cliff, dark, with the steps zig-zagging up */
    var cl = function (x) { return H * 0.3 + sin(x / W * 5.3) * H * 0.03 + (x / W) * H * 0.02; };
    c.fillStyle = '#3a2a2e'; c.beginPath(); c.moveTo(0, hz); for (var x = 0; x <= W; x += 8 * u) c.lineTo(x, cl(x)); c.lineTo(W, hz); c.fill();
    c.fillStyle = lin(c, 0, H * 0.3, 0, hz, [[0, 'rgba(255,190,120,0.25)'], [1, 'rgba(20,10,20,0.4)']]); c.fill();
    for (i = 0; i < 40; i++) { c.strokeStyle = 'rgba(20,10,15,0.35)'; c.lineWidth = 1; var sx = R() * W, sy = cl(sx) + R() * (hz - cl(sx)); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + (R() - 0.5) * 20 * u, sy + 15 * u * R()); c.stroke(); }
    /* gold houses on the cliff top */
    x = -5 * u; while (x < W) { var bw = (16 + R() * 26) * u, bh = (18 + R() * 40) * u, by = cl(x + bw / 2) + 2 * u, col = mix('#c89848', '#f0d080', R());
      c.fillStyle = shade(col, -0.25); c.fillRect(x, by - bh, bw, bh); c.fillStyle = col; c.fillRect(x, by - bh, bw * 0.55, bh);
      c.fillStyle = '#8a5a30'; poly(c, [x - 2 * u, by - bh, x + bw + 2 * u, by - bh, x + bw / 2, by - bh - bw * 0.45]); c.fill();
      if (R() < 0.35) { c.fillStyle = '#e8c060'; circ(c, x + bw / 2, by - bh - bw * 0.3, bw * 0.28); c.fill(); }
      for (k = 0; k < 3; k++) if (R() < 0.6) { c.fillStyle = '#fff0b0'; c.fillRect(x + bw * (0.15 + k * 0.28), by - bh * 0.6, 2.5 * u, 4 * u); }
      x += bw + R() * 3 * u; }
    /* the white steps */
    c.strokeStyle = '#f0e8d8'; c.lineWidth = 3.5 * u; c.lineJoin = 'round'; c.beginPath(); var sx0 = W * 0.48, sy0 = hz;
    c.moveTo(sx0, sy0); for (i = 1; i <= 7; i++) { var yy = hz - (hz - H * 0.32) * i / 7, xx = W * (i % 2 ? 0.66 : 0.34) + (R() - 0.5) * 10 * u; c.lineTo(xx, yy); } c.stroke();
    c.strokeStyle = 'rgba(120,90,80,0.5)'; c.lineWidth = 1; c.setLineDash([1.5 * u, 2 * u]); c.stroke(); c.setLineDash([]);
    /* Iron Row lights at the cliff foot */
    vgrad(c, W, H, hz - 20 * u, hz, [[0, 'rgba(10,8,12,0)'], [1, 'rgba(10,8,12,0.8)']]);
    var low = []; for (i = 0; i < 26; i++) { var lx = R() * W, ly = hz - R() * 12 * u; c.fillStyle = '#ff9a40'; c.fillRect(lx, ly, 2 * u, 2 * u); low.push([lx, ly]); }
    /* foreground: white plaza with gold inlay */
    floorPersp(c, W, H, hz, [[0, '#c8bca8'], [1, '#e8e0d0']], 'rgba(120,100,80,0.35)', 8, 7);
    c.strokeStyle = 'rgba(200,150,60,0.6)'; c.lineWidth = 2 * u; c.beginPath(); c.ellipse(W / 2, H * 0.86, W * 0.32, H * 0.06, 0, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(200,150,60,0.7)'; for (i = 0; i < 9; i++) { var a = i / 9 * TAU; circ(c, W / 2 + cos(a) * W * 0.32, H * 0.86 + sin(a) * H * 0.06, 3 * u); c.fill(); }
    /* the gold scale-post at the edge, and its shadow */
    var px = W * 0.15; c.fillStyle = '#b8903a'; c.fillRect(px - 3 * u, H * 0.5, 6 * u, H * 0.22); c.fillRect(px - 26 * u, H * 0.5, 52 * u, 3 * u);
    [-1, 1].forEach(function (s) { c.strokeStyle = '#8a6a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(px + s * 24 * u, H * 0.5); c.lineTo(px + s * 18 * u, H * 0.56); c.moveTo(px + s * 24 * u, H * 0.5); c.lineTo(px + s * 30 * u, H * 0.56); c.stroke(); c.fillStyle = '#d8a848'; ell(c, px + s * 24 * u, H * 0.56, 8 * u, 2 * u); c.fill(); });
    c.fillStyle = 'rgba(60,40,30,0.25)'; poly(c, [px - 5 * u, H * 0.72, px + 5 * u, H * 0.72, px - 60 * u, H * 0.8, px - 70 * u, H * 0.79]); c.fill();
    vig(c, W, H, 0.4);
    return { low: low, u: u, hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.low.length; i++) { var p = d.low[i]; glow(g, p[0], p[1], 6 * u, '#ff9a40', 0.25 + 0.2 * sin(t * 4 + i)); }
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(30,20,30,0.7)'; g.lineWidth = 1.2 * u;
    for (i = 0; i < 5; i++) { var bx = (W * 0.1 + i * W * 0.17 + t * 12 * u) % (W * 1.1), by = H * 0.18 + sin(t * 0.8 + i) * 10 * u, f = sin(t * 6 + i) * 3 * u; g.beginPath(); g.moveTo(bx - 5 * u, by + f); g.lineTo(bx, by); g.lineTo(bx + 5 * u, by + f); g.stroke(); }
    motes(g, W, H, t, 26, 'rgba(255,230,170,0.8)', H * 0.3, H, 1.2, 1.6 * u, 41);
  }
};

/* ================================================================ IRON ROW: lamp-lit trench of iron houses at the cliff foot */
BG.ironrow = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.58, i, k;
    vgrad(c, W, H, 0, H, [[0, '#0a0a10'], [0.4, '#1a1418'], [1, '#2a1e18']]);
    /* the cliff wall rising behind, a strip of night sky high above */
    c.fillStyle = '#121016'; c.fillRect(0, 0, W, hz); c.fillStyle = '#1a2030'; poly(c, [W * 0.3, 0, W * 0.7, 0, W * 0.6, H * 0.06, W * 0.4, H * 0.05]); c.fill(); stars(c, R, 14, W * 0.3, H * 0.04);
    for (i = 0; i < 30; i++) { c.fillStyle = 'rgba(60,50,50,' + (0.2 + R() * 0.3) + ')'; var sx = R() * W, sy = R() * hz * 0.6; c.fillRect(sx, sy, (20 + R() * 60) * u, 1.5 * u); }
    /* the white steps far up, a thin line */
    c.strokeStyle = 'rgba(230,220,200,0.35)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(W * 0.5, H * 0.32); c.lineTo(W * 0.62, H * 0.24); c.lineTo(W * 0.45, H * 0.16); c.lineTo(W * 0.58, H * 0.08); c.stroke();
    /* iron houses on both sides, stacked, lit windows */
    var wins = [];
    [-1, 1].forEach(function (sd) {
      for (var row = 0; row < 4; row++) { var x0 = sd < 0 ? 0 : W * (0.62 + row * 0.02), x1 = sd < 0 ? W * (0.38 - row * 0.02) : W, y1 = hz + row * 10 * u, hh = (74 + row * 8) * u, y0 = y1 - hh - (3 - row) * 62 * u;
        var col = mix('#2a2a30', '#3a3438', R()); c.fillStyle = col; c.fillRect(x0, y0, x1 - x0, hh);
        for (k = 0; k < 6; k++) { c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x0 + (x1 - x0) * k / 6, y0, 1.5 * u, hh); }
        rivets(c, x0, y0 + 3 * u, x1, y0 + 3 * u, 18, 1 * u, 'rgba(160,150,140,0.35)');
        for (k = 0; k < 5; k++) if (R() < 0.7) { var wx = x0 + (x1 - x0) * (0.08 + k * 0.19), wy = y0 + hh * 0.35; c.fillStyle = R() < 0.6 ? '#ffb050' : '#3a2a20'; c.fillRect(wx, wy, 8 * u, 10 * u); c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect(wx + 3.5 * u, wy, 1 * u, 10 * u); wins.push([wx + 4 * u, wy + 5 * u]); }
        c.fillStyle = '#4a4040'; c.fillRect(x0, y0 - 3 * u, x1 - x0, 3 * u);
      }
    });
    /* chains strung across overhead */
    for (i = 0; i < 4; i++) chainLine(c, 0, H * (0.12 + i * 0.07), W, H * (0.16 + i * 0.06), (18 + i * 6) * u, u, '#2a2a30', 'rgba(170,160,150,0.4)');
    /* street: wet cobbles */
    floorPersp(c, W, H, hz, [[0, '#2a2420'], [1, '#3a302a']], 'rgba(0,0,0,0.45)', 9, 9);
    for (i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,170,90,' + (0.03 + R() * 0.06) + ')'; ell(c, R() * W, hz + R() * (H - hz), (4 + R() * 14) * u, (1 + R() * 3) * u); c.fill(); }
    /* barricade of chain and crates, and a soup kitchen pot over a fire pit */
    var fx = W * 0.3, fy = H * 0.8; c.fillStyle = '#1a1414'; ell(c, fx, fy, 30 * u, 9 * u); c.fill();
    c.fillStyle = '#2a2a30'; c.fillRect(fx - 26 * u, fy - 40 * u, 3 * u, 40 * u); c.fillRect(fx + 23 * u, fy - 40 * u, 3 * u, 40 * u); c.fillRect(fx - 26 * u, fy - 42 * u, 52 * u, 3 * u);
    c.fillStyle = '#3a3a40'; ell(c, fx, fy - 18 * u, 17 * u, 5 * u); c.fill(); c.fillRect(fx - 17 * u, fy - 18 * u, 34 * u, 12 * u); c.fillStyle = '#1e1e22'; ell(c, fx, fy - 6 * u, 17 * u, 5 * u); c.fill();
    var bx = W * 0.82, by = H * 0.76; for (i = 0; i < 4; i++) { c.fillStyle = mix('#4a3424', '#6a4a30', R()); c.fillRect(bx - 30 * u + i * 14 * u, by - 26 * u + (i % 2) * 8 * u, 16 * u, 18 * u); }
    chainLine(c, bx - 40 * u, by - 20 * u, bx + 40 * u, by - 24 * u, 12 * u, u, '#3a3a40', 'rgba(200,190,170,0.4)');
    vig(c, W, H, 0.6);
    return { wins: wins, fire: [fx, fy], u: u };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, f = d.fire; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.wins.length; i++) glow(g, d.wins[i][0], d.wins[i][1], 14 * u, '#ff9a40', 0.12 + 0.06 * sin(t * 3 + i * 1.7));
    glow(g, f[0], f[1] - 4 * u, 60 * u, '#ff7a20', 0.4 + 0.15 * sin(t * 9) * sin(t * 5.3));
    for (i = 0; i < 6; i++) { var q = (t * 1.6 + i / 6) % 1; glow(g, f[0] + sin(t * 7 + i) * 8 * u, f[1] - q * 26 * u, (10 - q * 8) * u, q < 0.4 ? '#ffd080' : '#ff6020', 1 - q); }
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < 5; i++) { var s = (t * 0.25 + i / 5) % 1; g.fillStyle = 'rgba(200,190,180,' + (0.18 * (1 - s)) + ')'; circ(g, f[0] + sin(t + i) * 10 * u, f[1] - 30 * u - s * 120 * u, (6 + s * 18) * u); g.fill(); }
    motes(g, W, H, t, 30, '#ffb060', 0, H, 2, 1.5 * u, 21);
  }
};

/* ================================================================ WEIGHING HOUSE: cold marble hall, one enormous brass scale */
BG.weighhouse = {
  st: function (c, W, H, R) {
    var u = U(W, H), fy = H * 0.64, i, k;
    vgrad(c, W, H, 0, fy, [[0, '#1a1c24'], [0.5, '#3a3a44'], [1, '#5a5a62']]);
    /* columns with gold capitals */
    var n = max(4, Math.round(W / 90)), sp = W / n;
    for (i = 0; i <= n; i++) { var x = sp * i; c.fillStyle = lin(c, x - 14 * u, 0, x + 14 * u, 0, [[0, '#8a8890'], [0.45, '#e0dcd6'], [1, '#6a6870']]); c.fillRect(x - 13 * u, H * 0.06, 26 * u, fy - H * 0.06);
      c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 1; for (k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 5 * u, H * 0.08); c.lineTo(x + k * 5 * u, fy); c.stroke(); }
      c.fillStyle = '#c89a40'; c.fillRect(x - 18 * u, H * 0.06, 36 * u, 8 * u); c.fillRect(x - 17 * u, fy - 8 * u, 34 * u, 8 * u); }
    c.fillStyle = '#26262e'; c.fillRect(0, 0, W, H * 0.06); c.fillStyle = '#c89a40'; c.fillRect(0, H * 0.055, W, 3 * u);
    /* gold drapes between columns */
    for (i = 0; i < n; i++) { var x0 = sp * i + 14 * u, x1 = sp * (i + 1) - 14 * u; c.fillStyle = '#8a6420'; c.beginPath(); c.moveTo(x0, H * 0.07); c.quadraticCurveTo((x0 + x1) / 2, H * 0.17, x1, H * 0.07); c.lineTo(x1, H * 0.09); c.quadraticCurveTo((x0 + x1) / 2, H * 0.2, x0, H * 0.09); c.fill(); }
    /* the great scale */
    var cx = W / 2, top = H * 0.14, base = fy - 4 * u;
    c.fillStyle = '#e0d8c8'; poly(c, [cx - 60 * u, base, cx + 60 * u, base, cx + 40 * u, base - 22 * u, cx - 40 * u, base - 22 * u]); c.fill();
    c.fillStyle = lin(c, cx - 9 * u, 0, cx + 9 * u, 0, [[0, '#6a4a1a'], [0.5, '#f0c860'], [1, '#6a4a1a']]); c.fillRect(cx - 7 * u, top, 14 * u, base - 22 * u - top);
    for (k = 0; k < 4; k++) { c.fillStyle = '#c89a40'; c.fillRect(cx - 11 * u, top + (base - top) * (0.2 + k * 0.18), 22 * u, 4 * u); }
    c.fillStyle = '#f0c860'; poly(c, [cx, top - 30 * u, cx + 12 * u, top, cx - 12 * u, top]); c.fill();
    /* light from high windows */
    c.fillStyle = 'rgba(230,235,255,0.05)'; for (i = 0; i < 3; i++) { poly(c, [W * (0.2 + i * 0.3), 0, W * (0.28 + i * 0.3), 0, W * (0.38 + i * 0.3), fy, W * (0.22 + i * 0.3), fy]); c.fill(); }
    /* marble floor, black and white, polished */
    floorPersp(c, W, H, fy, [[0, '#8a8890'], [1, '#d8d4cc']], 'rgba(30,30,40,0.25)', 8, 8);
    for (i = 0; i < 8; i++) for (k = -8; k < 8; k++) if ((i + k) % 2 === 0) { var y0 = fy + (H - fy) * Math.pow(i / 8, 1.7), y1 = fy + (H - fy) * Math.pow((i + 1) / 8, 1.7), f0 = (y0 - fy) / (H - fy), f1 = (y1 - fy) / (H - fy);
      var xa = W / 2 + k * W * 1.4 / 8, xb = W / 2 + (k + 1) * W * 1.4 / 8, sc0 = 0.12 + 0.88 * f0, sc1 = 0.12 + 0.88 * f1;
      c.fillStyle = 'rgba(30,30,40,0.55)'; poly(c, [W / 2 + (xa - W / 2) * sc0, y0, W / 2 + (xb - W / 2) * sc0, y0, W / 2 + (xb - W / 2) * sc1, y1, W / 2 + (xa - W / 2) * sc1, y1]); c.fill(); }
    c.fillStyle = lin(c, 0, fy, 0, fy + 60 * u, [[0, 'rgba(240,200,120,0.25)'], [1, 'rgba(240,200,120,0)']]); c.fillRect(cx - 40 * u, fy, 80 * u, 60 * u);
    vig(c, W, H, 0.45);
    return { cx: cx, top: top, u: u, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, cx = d.cx, by = d.top + 4 * u, tip = sin(t * 0.35) * 0.06, L = min(W * 0.38, 150 * u);
    g.save(); g.translate(cx, by); g.rotate(tip);
    g.fillStyle = lin(g, 0, -4 * u, 0, 4 * u, [[0, '#f8d878'], [1, '#8a6420']]); g.fillRect(-L, -3 * u, L * 2, 6 * u);
    g.restore();
    [-1, 1].forEach(function (s) {
      var ex = cx + cos(tip) * L * s, ey = by + sin(tip) * L * s, py = ey + 90 * u;
      g.strokeStyle = '#6a4a1a'; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 26 * u, py); g.moveTo(ex, ey); g.lineTo(ex + 26 * u, py); g.stroke();
      g.fillStyle = lin(g, 0, py - 4 * u, 0, py + 8 * u, [[0, '#f8d878'], [1, '#6a4a1a']]); g.beginPath(); g.ellipse(ex, py, 30 * u, 6 * u, 0, 0, PI); g.fill(); g.fillStyle = '#c89a40'; ell(g, ex, py, 30 * u, 3 * u); g.fill();
    });
    g.globalCompositeOperation = 'lighter'; glow(g, cx, d.top - 14 * u, 40 * u, '#ffe0a0', 0.3); g.globalCompositeOperation = 'source-over';
    motes(g, W, H, t, 40, 'rgba(255,245,220,0.8)', 0, d.fy, 0.5, 1.4 * u, 61);
  }
};

/* ================================================================ THE NINE: Scale Seven, a round chamber high in the scale tower */
BG.scaletower = {
  st: function (c, W, H, R) {
    var u = U(W, H), fy = H * 0.66, cx = W / 2, i;
    vgrad(c, W, H, 0, fy, [[0, '#14121c'], [1, '#2e2a36']]);
    /* curved back wall with stone courses */
    for (i = 0; i < 16; i++) { var y = fy - i * 22 * u; c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, y + 60 * u, W * 0.8, 70 * u, 0, PI, TAU); c.stroke(); }
    /* the big round window, sky beyond, the sea far below */
    var wr = min(W, H) * 0.24, wy = H * 0.3;
    c.fillStyle = lin(c, 0, wy - wr, 0, wy + wr, [[0, '#3a5a8a'], [0.6, '#c89a6a'], [0.62, '#2a3a5a'], [1, '#1a2238']]); circ(c, cx, wy, wr); c.fill();
    c.fillStyle = '#fff0c0'; circ(c, cx + wr * 0.3, wy + wr * 0.05, wr * 0.08); c.fill();
    c.strokeStyle = '#3a3040'; c.lineWidth = 3 * u; for (i = 0; i < 8; i++) { var a = i / 8 * PI; c.beginPath(); c.moveTo(cx - cos(a) * wr, wy - sin(a) * wr); c.lineTo(cx + cos(a) * wr, wy + sin(a) * wr); c.stroke(); }
    circ(c, cx, wy, wr * 0.35); c.stroke(); c.lineWidth = 9 * u; c.strokeStyle = '#8a6a3a'; circ(c, cx, wy, wr + 4 * u); c.stroke();
    /* the number VII above */
    c.fillStyle = '#c89a40'; c.font = 'bold ' + (24 * u) + 'px Georgia, serif'; c.textAlign = 'center'; c.fillText('VII', cx, wy - wr - 14 * u);
    /* spiral stair along the wall */
    c.fillStyle = '#4a4450'; for (i = 0; i < 14; i++) { var sx = W * 0.06 + i * 9 * u, sy = fy - i * 14 * u; c.fillRect(sx, sy - 5 * u, 24 * u, 5 * u); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(sx, sy - 5 * u, 24 * u, 1 * u); c.fillStyle = '#4a4450'; }
    for (i = 0; i < 14; i++) { var sx2 = W * 0.94 - i * 9 * u - 24 * u, sy2 = fy - i * 14 * u; c.fillRect(sx2, sy2 - 5 * u, 24 * u, 5 * u); }
    /* floor: brass ring inlay */
    floorPersp(c, W, H, fy, [[0, '#3a3440'], [1, '#5a5262']], 'rgba(0,0,0,0.3)', 6, 6);
    for (i = 0; i < 3; i++) { c.strokeStyle = 'rgba(210,160,70,' + (0.6 - i * 0.15) + ')'; c.lineWidth = (3 - i) * u; c.beginPath(); c.ellipse(cx, H * 0.84, W * (0.2 + i * 0.12), H * (0.04 + i * 0.025), 0, 0, TAU); c.stroke(); }
    vig(c, W, H, 0.5);
    return { cx: cx, u: u, wy: wy, wr: wr, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u; g.globalCompositeOperation = 'lighter'; glow(g, d.cx, d.wy, d.wr * 1.6, '#ffd8a0', 0.18);
    g.fillStyle = 'rgba(255,220,170,0.06)'; poly(g, [d.cx - d.wr, d.wy, d.cx + d.wr, d.wy, d.cx + d.wr * 1.6, H, d.cx - d.wr * 1.6, H]); g.fill(); g.globalCompositeOperation = 'source-over';
    [-1, 1].forEach(function (s, i) { var sw = sin(t * 0.7 + i * 2) * 0.08, ax = d.cx + s * W * 0.3, ay = 0, L = H * 0.42, px = ax + sin(sw) * L, py = ay + cos(sw) * L;
      g.strokeStyle = '#2a2420'; g.lineWidth = 1.5 * u; g.beginPath(); g.moveTo(ax, ay); g.lineTo(px - 24 * u, py); g.moveTo(ax, ay); g.lineTo(px + 24 * u, py); g.stroke();
      g.fillStyle = lin(g, 0, py - 4 * u, 0, py + 12 * u, [[0, '#e8c060'], [1, '#6a4a1a']]); g.beginPath(); g.ellipse(px, py, 28 * u, 8 * u, 0, 0, PI); g.fill(); g.fillStyle = '#b8903a'; ell(g, px, py, 28 * u, 3 * u); g.fill(); });
    motes(g, W, H, t, 30, 'rgba(255,230,190,0.8)', 0, d.fy, 0.4, 1.4 * u, 71);
  }
};

/* ================================================================ SHAFT FORTY: an endless stone stair, a lamp every twenty steps, Deep-light far below */
BG.shaft = {
  st: function (c, W, H, R) {
    var u = U(W, H), cx = W / 2, i;
    c.fillStyle = '#0c0c12'; c.fillRect(0, 0, W, H);
    /* rings of the shaft going down: each ring smaller and darker */
    var lamps = [];
    for (i = 0; i < 14; i++) { var f = i / 13, ry = H * (0.08 + 0.5 * Math.pow(f, 0.7)), rw = W * (0.95 - f * 0.72), rh = rw * 0.18, col = mix('#4a4450', '#10121a', f);
      c.fillStyle = col; c.beginPath(); c.ellipse(cx, ry, rw / 2, rh, 0, 0, TAU); c.fill();
      c.fillStyle = mix('#0c0c12', '#0a1828', f); c.beginPath(); c.ellipse(cx, ry + rh * 0.15, rw / 2 - 16 * u * (1 - f * 0.7), rh * 0.8, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1; for (var k = 0; k < 18; k++) { var a = k / 18 * PI; c.beginPath(); c.moveTo(cx + cos(a) * rw / 2, ry + sin(a) * rh); c.lineTo(cx + cos(a) * (rw / 2 - 16 * u), ry + sin(a) * rh * 0.8); c.stroke(); }
      if (i % 2 === 0) { var la = (i * 1.3) % PI; lamps.push([cx + cos(la) * (rw / 2 - 8 * u), ry + sin(la) * rh * 0.9, 1 - f * 0.8]); } }
    /* the glow at the bottom */
    glow(c, cx, H * 0.6, W * 0.25, '#4ad0ff', 0.35);
    /* the near stair, curling round the bottom of the picture */
    var sy = H * 0.66; c.fillStyle = '#2a2630'; c.fillRect(0, sy, W, H - sy);
    for (i = 0; i < 12; i++) { var y = sy + (H - sy) * Math.pow(i / 12, 1.4), h2 = (H - sy) / 12 * (0.6 + i / 10); c.fillStyle = mix('#3a3440', '#5a5260', i / 12); c.fillRect(0, y, W, h2 * 0.75); c.fillStyle = 'rgba(255,240,220,0.08)'; c.fillRect(0, y, W, 1.2 * u); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, y + h2 * 0.75, W, h2 * 0.25); }
    c.fillStyle = '#18161e'; poly(c, [0, sy - 10 * u, W * 0.08, sy - 10 * u, W * 0.18, H, 0, H]); c.fill(); poly(c, [W, sy - 10 * u, W * 0.92, sy - 10 * u, W * 0.82, H, W, H]); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.7)'; c.font = (9 * u) + 'px Georgia, serif'; c.textAlign = 'left'; c.fillText('912', W * 0.1, sy + 14 * u);
    vig(c, W, H, 0.55);
    return { lamps: lamps, u: u, cx: cx };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i]; glow(g, l[0], l[1], (24 * l[2] + 4) * u, '#ffc070', (0.35 + 0.15 * sin(t * 5 + i * 2.1)) * (0.4 + l[2])); }
    glow(g, d.cx, H * 0.6, W * (0.2 + 0.03 * sin(t * 0.8)), '#5ad8ff', 0.25 + 0.1 * sin(t * 0.8));
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < 8; i++) { var q = (t * 0.6 + i / 8) % 1; g.fillStyle = 'rgba(150,200,230,' + (0.5 * (1 - q)) + ')'; g.fillRect(W * (0.2 + (i * 0.37) % 0.6), H * 0.1 + q * H * 0.55, 1.2 * u, 3 * u); }
    motes(g, W, H, t, 26, 'rgba(140,230,255,0.9)', H * 0.2, H * 0.65, 0.8, 1.5 * u, 81);
  }
};

/* ================================================================ THE DEEP: a cave made of soft light, a glass floor, huge slow shapes */
BG.deep = {
  st: function (c, W, H, R) {
    var u = U(W, H), fy = H * 0.64, i;
    vgrad(c, W, H, 0, H, [[0, '#02121e'], [0.45, '#0a3a52'], [0.64, '#2a8aa8'], [1, '#0a2a3a']]);
    for (i = 0; i < 9; i++) { var x = R() * W, y = R() * fy * 0.8, r = (40 + R() * 120) * u; glow(c, x, y, r, i % 2 ? '#5ae0ff' : '#8a7aff', 0.12); }
    /* soft walls: hanging folds of light */
    for (i = 0; i < 14; i++) { var fx = R() * W, fw = (10 + R() * 30) * u, fh = (80 + R() * 200) * u; c.fillStyle = lin(c, 0, 0, 0, fh, [[0, 'rgba(160,240,255,0.25)'], [1, 'rgba(160,240,255,0)']]); poly(c, [fx - fw, 0, fx + fw, 0, fx + fw * 0.2, fh, fx - fw * 0.2, fh]); c.fill(); }
    /* the glass floor: reflections and lines of light */
    c.fillStyle = lin(c, 0, fy, 0, H, [[0, 'rgba(120,230,255,0.35)'], [1, 'rgba(10,40,60,0.4)']]); c.fillRect(0, fy, W, H - fy);
    c.strokeStyle = 'rgba(200,250,255,0.18)'; c.lineWidth = 1; for (i = 0; i < 9; i++) { var y = fy + (H - fy) * Math.pow(i / 9, 1.6); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(W / 2 + i * W * 0.03, fy); c.lineTo(W / 2 + i * W * 0.24, H); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(0, fy - 1, W, 2);
    vig(c, W, H, 0.5);
    return { u: u, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, fy = d.fy;
    /* huge slow shapes passing behind (the Deepling's kin) */
    for (i = 0; i < 3; i++) { var x = ((t * (6 + i * 3) * u + i * W * 0.45) % (W * 1.8)) - W * 0.4, y = fy * (0.3 + i * 0.18), s = (90 - i * 20) * u;
      g.fillStyle = 'rgba(180,240,255,' + (0.06 + i * 0.02) + ')'; g.beginPath(); g.ellipse(x, y, s * 1.6, s * 0.5, sin(t * 0.2 + i) * 0.1, 0, TAU); g.fill();
      for (var k = 0; k < 6; k++) { g.strokeStyle = 'rgba(180,240,255,' + (0.05 + i * 0.015) + ')'; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(x - s * 1.2 + k * s * 0.45, y + s * 0.3); g.quadraticCurveTo(x - s + k * s * 0.45 + sin(t + k) * 10 * u, y + s * 1.2, x - s * 1.3 + k * s * 0.45, y + s * 2); g.stroke(); } }
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < 5; i++) { g.strokeStyle = 'rgba(140,240,255,0.18)'; g.lineWidth = 2 * u; g.beginPath(); for (var x2 = 0; x2 <= W; x2 += 10 * u) { var yy = fy * (0.15 + i * 0.15) + sin(x2 / W * 6 + t * 0.7 + i * 1.3) * 18 * u; if (x2) g.lineTo(x2, yy); else g.moveTo(x2, yy); } g.stroke(); }
    glowE(g, W / 2, fy + 30 * u, W * 0.4, 30 * u, '#8af0ff', 0.25 + 0.08 * sin(t));
    g.globalCompositeOperation = 'source-over';
    motes(g, W, H, t, 50, 'rgba(210,250,255,0.95)', 0, H, 0.7, 1.8 * u, 91);
  }
};

/* ================================================================ SIEGE WALL: the Saltgate under fire, the gold-sailed fleet on the sea */
BG.siegewall = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.44, wy = H * 0.62, i;
    vgrad(c, W, H, 0, hz, [[0, '#120a10'], [0.6, '#3a1a1a'], [1, '#7a3a24']]);
    clouds(c, R, W, hz * 0.2, hz * 0.9, 'rgba(30,20,24,0.7)', 9, u);
    waterBand(c, W, hz, wy, '#2a1a1a', '#0a0c14', R, u);
    /* the fleet: dark hulls with gold sails */
    var ships = []; for (i = 0; i < 7; i++) { var sx = W * (0.05 + i * 0.15 + R() * 0.05), sy = hz + (4 + R() * 14) * u, s = (0.6 + R() * 0.6) * u;
      c.fillStyle = '#0e0a0c'; poly(c, [sx - 26 * s, sy, sx + 26 * s, sy, sx + 20 * s, sy + 7 * s, sx - 20 * s, sy + 7 * s]); c.fill(); c.fillRect(sx - 1 * s, sy - 44 * s, 2 * s, 44 * s);
      c.fillStyle = '#c8962e'; poly(c, [sx - 16 * s, sy - 40 * s, sx + 16 * s, sy - 40 * s, sx + 14 * s, sy - 12 * s, sx - 14 * s, sy - 12 * s]); c.fill(); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(sx, sy - 40 * s, 16 * s, 28 * s);
      ships.push([sx + 22 * s, sy - 2 * s]); }
    /* the wall walk in the foreground: crenellations, scorched stone */
    c.fillStyle = '#3a3634'; c.fillRect(0, wy - 34 * u, W, 34 * u);
    for (i = 0; i < W / (30 * u); i++) { c.fillStyle = '#4a4542'; c.fillRect(i * 30 * u, wy - 52 * u, 18 * u, 20 * u); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(i * 30 * u, wy - 52 * u, 18 * u, 2 * u); }
    for (i = 0; i < 12; i++) { c.fillStyle = 'rgba(10,6,6,0.5)'; ell(c, R() * W, wy - R() * 40 * u, (10 + R() * 20) * u, (4 + R() * 8) * u); c.fill(); }
    floorPersp(c, W, H, wy, [[0, '#4a4440'], [1, '#2e2a28']], 'rgba(0,0,0,0.4)', 8, 7);
    for (i = 0; i < 6; i++) { c.fillStyle = '#6a604a'; var bx = R() * W, by = wy + R() * (H - wy) * 0.8; ell(c, bx, by, 14 * u, 5 * u); c.fill(); ell(c, bx + 10 * u, by - 4 * u, 12 * u, 4 * u); c.fill(); }
    var fires = []; for (i = 0; i < 4; i++) fires.push([W * (0.1 + i * 0.27 + R() * 0.05), wy - (R() < 0.5 ? 34 : 0) * u + R() * 30 * u]);
    vig(c, W, H, 0.55);
    return { ships: ships, fires: fires, u: u, hz: hz, wy: wy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.ships.length; i++) { var fl = (t * 0.7 + i * 0.37) % 2; if (fl < 0.12) glow(g, d.ships[i][0], d.ships[i][1], 40 * u, '#ffc060', 0.9 - fl * 6); }
    for (i = 0; i < 3; i++) { var q = (t * 0.45 + i / 3) % 1, s = d.ships[(i * 2) % d.ships.length], ex = W * (0.2 + i * 0.3), ey = d.wy - 20 * u, x = s[0] + (ex - s[0]) * q, y = s[1] + (ey - s[1]) * q - sin(q * PI) * H * 0.3;
      glow(g, x, y, 10 * u, '#ffb050', 0.9); g.strokeStyle = 'rgba(255,160,80,0.35)'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(x, y); var pq = max(0, q - 0.06); g.lineTo(s[0] + (ex - s[0]) * pq, s[1] + (ey - s[1]) * pq - sin(pq * PI) * H * 0.3); g.stroke();
      if (q > 0.95) glow(g, ex, ey, 70 * u, '#ff8030', (q - 0.95) * 18); }
    for (i = 0; i < d.fires.length; i++) { var f = d.fires[i]; glow(g, f[0], f[1], 34 * u, '#ff6a20', 0.45 + 0.2 * sin(t * 8 + i)); for (var k = 0; k < 4; k++) { var p = (t * 1.4 + k / 4 + i * 0.3) % 1; glow(g, f[0] + sin(t * 5 + k) * 6 * u, f[1] - p * 30 * u, (9 - p * 7) * u, p < 0.4 ? '#ffd080' : '#ff5010', 1 - p); } }
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < d.fires.length; i++) for (var k2 = 0; k2 < 3; k2++) { var s2 = (t * 0.2 + k2 / 3 + i * 0.2) % 1; g.fillStyle = 'rgba(30,24,24,' + (0.35 * (1 - s2)) + ')'; circ(g, d.fires[i][0] + s2 * 40 * u, d.fires[i][1] - 30 * u - s2 * 150 * u, (10 + s2 * 30) * u); g.fill(); }
    motes(g, W, H, t, 40, '#ff9a40', 0, H, 2.2, 1.6 * u, 101);
  }
};

/* ================================================================ BLACK SHIP: Orrel's chain-ship deck, black wood, gold trim, Hollow mist */
BG.blackship = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.4, dk = H * 0.58, i;
    vgrad(c, W, H, 0, hz, [[0, '#0a0a10'], [1, '#2a2834']]); clouds(c, R, W, 0, hz, 'rgba(80,80,90,0.25)', 8, u);
    waterBand(c, W, hz, dk, '#1a1a22', '#08080c', R, u);
    floorPersp(c, W, H, dk, [[0, '#1a1618'], [1, '#2a2224']], 'rgba(0,0,0,0.6)', 7, 12);
    c.strokeStyle = 'rgba(200,150,60,0.4)'; c.lineWidth = 1.5 * u; c.beginPath(); c.moveTo(W / 2, dk); c.lineTo(W / 2, H); c.stroke();
    /* black sails on two masts */
    [[0.3, 0.9], [0.72, 1.1]].forEach(function (m) { var mx = W * m[0], s = m[1] * u; c.fillStyle = '#0e0c10'; c.fillRect(mx - 4 * s, H * 0.02, 8 * s, dk - H * 0.02);
      c.fillStyle = '#16141a'; poly(c, [mx - 70 * s, H * 0.06, mx + 70 * s, H * 0.06, mx + 60 * s, H * 0.3, mx - 62 * s, H * 0.31]); c.fill();
      c.strokeStyle = 'rgba(200,150,60,0.5)'; c.lineWidth = 1.2 * s; c.strokeRect(mx - 64 * s, H * 0.07, 124 * s, H * 0.22);
      c.fillStyle = '#c8962e'; c.beginPath(); c.arc(mx, H * 0.18, 12 * s, 0, TAU); c.fill(); c.fillStyle = '#16141a'; c.beginPath(); c.arc(mx, H * 0.18, 7 * s, 0, TAU); c.fill(); });
    /* rails with gold caps; chains running to the deck */
    c.fillStyle = '#121014'; c.fillRect(0, dk - 22 * u, W, 22 * u); c.fillStyle = '#c8962e'; c.fillRect(0, dk - 24 * u, W, 2.5 * u);
    for (i = 0; i < 10; i++) { c.fillStyle = '#0e0c10'; c.fillRect(i * W / 9 - 2 * u, dk - 22 * u, 4 * u, 22 * u); }
    for (i = 0; i < 3; i++) chainLine(c, W * (0.1 + i * 0.4), dk - 20 * u, W * (0.25 + i * 0.3), H * 0.95, 20 * u, u, '#2a2830', 'rgba(200,190,170,0.35)');
    /* cages with grey figures */
    [[0.16, 0.78], [0.84, 0.74]].forEach(function (p) { var x = W * p[0], y = H * p[1]; c.fillStyle = 'rgba(160,160,175,0.25)'; ell(c, x, y - 18 * u, 8 * u, 16 * u); c.fill(); c.strokeStyle = '#c8962e'; c.lineWidth = 1.5 * u; for (var k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x + k * 7 * u, y); c.lineTo(x + k * 7 * u, y - 44 * u); c.stroke(); } c.beginPath(); c.ellipse(x, y - 44 * u, 15 * u, 4 * u, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x, y, 15 * u, 4 * u, 0, 0, TAU); c.stroke(); });
    vig(c, W, H, 0.6);
    return { u: u, dk: dk };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; for (i = 0; i < 6; i++) { var x = ((t * 8 * u * (i % 2 ? 1 : -1) + i * W * 0.3) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * 0.2, y = d.dk + (i * 0.13) * (H - d.dk); g.fillStyle = 'rgba(170,170,185,0.08)'; ell(g, x, y, 120 * u, 18 * u); g.fill(); }
    [0.4, 0.62].forEach(function (lx, k) { var sw = sin(t * 1.1 + k) * 8 * u, x = W * lx + sw, y = H * 0.36; g.strokeStyle = '#0e0c10'; g.lineWidth = 1; g.beginPath(); g.moveTo(W * lx, H * 0.32); g.lineTo(x, y); g.stroke(); g.globalCompositeOperation = 'lighter'; glow(g, x, y + 4 * u, 30 * u, '#b8b8d0', 0.3); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#d8d8e8'; g.fillRect(x - 3 * u, y, 6 * u, 8 * u); });
    fallers(g, W, H, t, 30, 'rgba(160,160,170,0.6)', 3, 1.6, 111, 1);
  }
};

/* ================================================================ THE HOLLOW: grey emptiness where light was drained; ash; a giant empty scale */
BG.hollow = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.6, i;
    vgrad(c, W, H, 0, H, [[0, '#3a3a40'], [0.55, '#6a6a70'], [0.6, '#5a5a5e'], [1, '#3a3a3e']]);
    /* the giant empty scale far off, ghostly */
    var cx = W * 0.5, top = H * 0.12; c.fillStyle = 'rgba(40,40,46,0.55)'; c.fillRect(cx - 5 * u, top, 10 * u, hz - top); c.fillRect(cx - W * 0.36, top + 10 * u, W * 0.72, 5 * u);
    [-1, 1].forEach(function (s) { var px = cx + s * W * 0.34; c.strokeStyle = 'rgba(40,40,46,0.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(px, top + 12 * u); c.lineTo(px - 30 * u, top + 110 * u); c.moveTo(px, top + 12 * u); c.lineTo(px + 30 * u, top + 110 * u); c.stroke(); c.fillStyle = 'rgba(40,40,46,0.5)'; c.beginPath(); c.ellipse(px, top + 110 * u, 34 * u, 9 * u, 0, 0, PI); c.fill(); c.fillStyle = 'rgba(0,0,0,0.6)'; ell(c, px, top + 110 * u, 30 * u, 3 * u); c.fill(); });
    /* dead lamp posts leaning, drained */
    for (i = 0; i < 5; i++) { var lx = W * (0.08 + i * 0.22), ly = hz + (i % 2) * 6 * u, h = (40 + R() * 30) * u, lean = (R() - 0.5) * 0.3; c.save(); c.translate(lx, ly); c.rotate(lean); c.fillStyle = '#2a2a2e'; c.fillRect(-1.5 * u, -h, 3 * u, h); c.fillRect(-5 * u, -h - 8 * u, 10 * u, 8 * u); c.fillStyle = '#4a4a50'; c.fillRect(-3 * u, -h - 6 * u, 6 * u, 5 * u); c.restore(); }
    /* cracked grey ground, ash drifts */
    c.fillStyle = '#4a4a4e'; c.fillRect(0, hz, W, H - hz);
    for (i = 0; i < 30; i++) { c.fillStyle = 'rgba(120,120,125,' + (0.15 + R() * 0.2) + ')'; ell(c, R() * W, hz + R() * (H - hz), (20 + R() * 60) * u, (3 + R() * 7) * u); c.fill(); }
    c.strokeStyle = 'rgba(20,20,24,0.6)'; c.lineWidth = 1.2 * u; for (i = 0; i < 16; i++) { var x0 = R() * W, y0 = hz + R() * (H - hz); c.beginPath(); c.moveTo(x0, y0); for (var k = 0; k < 4; k++) { x0 += (R() - 0.5) * 50 * u; y0 += R() * 20 * u; c.lineTo(x0, y0); } c.stroke(); }
    fogBand(c, W, hz, 40 * u, '#8a8a90', 0.5);
    vig(c, W, H, 0.5);
    return { u: u, hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u; var p = 0.5 + 0.5 * sin(t * 0.5); g.fillStyle = 'rgba(0,0,0,' + (0.05 + 0.05 * p) + ')'; g.fillRect(0, 0, W, H);
    fallers(g, W, H, t, 70, 'rgba(190,190,195,0.7)', 2.2, 2.2 * u, 121, 0.6);
    fallers(g, W, H, t * 0.6, 30, 'rgba(80,80,86,0.6)', 1.5, 3 * u, 122, -0.4);
  }
};

/* ================================================================ EPILOGUE: the Saltgate wall at dusk, a lamp every twenty steps, ships of both shores */
BG.epilogue = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.5, wy = H * 0.66, i;
    vgrad(c, W, H, 0, hz, [[0, '#1a2244'], [0.45, '#6a4a6a'], [0.8, '#e88a5a'], [1, '#ffc880']]);
    glow(c, W * 0.3, hz - 6 * u, 180 * u, '#ffd090', 0.5); c.fillStyle = '#ffe8b0'; c.beginPath(); c.arc(W * 0.3, hz, 22 * u, PI, TAU); c.fill();
    stars(c, R, 40, W, hz * 0.35); clouds(c, R, W, hz * 0.3, hz * 0.8, 'rgba(255,170,130,0.2)', 6, u);
    waterBand(c, W, hz, wy, '#c87a5a', '#2a2a44', R, u);
    c.fillStyle = 'rgba(255,220,150,0.35)'; for (i = 0; i < 24; i++) { var gx = W * 0.3 + (R() - 0.5) * (20 + i * 3) * u, gy = hz + 3 * u + i * 3 * u; c.fillRect(gx - (5 + i) * u, gy, (10 + i * 2) * u, 1); }
    /* ships of both shores at anchor: gold sails and plain ones */
    var lamps2 = []; for (i = 0; i < 6; i++) { var sx = W * (0.08 + i * 0.17), sy = hz + (8 + (i % 3) * 8) * u, s = (0.7 + (i % 3) * 0.2) * u, gold = i % 2;
      c.fillStyle = '#1a1422'; poly(c, [sx - 22 * s, sy, sx + 22 * s, sy, sx + 17 * s, sy + 6 * s, sx - 17 * s, sy + 6 * s]); c.fill(); c.fillRect(sx - 1 * s, sy - 38 * s, 2 * s, 38 * s);
      c.fillStyle = gold ? '#e0a840' : '#e8dcc8'; poly(c, [sx - 13 * s, sy - 34 * s, sx + 13 * s, sy - 34 * s, sx + 11 * s, sy - 10 * s, sx - 11 * s, sy - 10 * s]); c.fill(); c.fillStyle = 'rgba(80,40,60,0.3)'; c.fillRect(sx, sy - 34 * s, 13 * s, 24 * s); lamps2.push([sx, sy - 40 * s]); }
    /* the wall itself, curving away, with a lamp every twenty steps */
    c.fillStyle = '#4a3e44'; c.beginPath(); c.moveTo(0, wy - 30 * u); c.quadraticCurveTo(W * 0.6, wy - 50 * u, W, hz + 20 * u); c.lineTo(W, wy + 10 * u); c.lineTo(0, wy + 10 * u); c.fill();
    c.fillStyle = 'rgba(255,190,140,0.25)'; c.beginPath(); c.moveTo(0, wy - 30 * u); c.quadraticCurveTo(W * 0.6, wy - 50 * u, W, hz + 20 * u); c.lineTo(W, hz + 24 * u); c.quadraticCurveTo(W * 0.6, wy - 44 * u, 0, wy - 26 * u); c.fill();
    var lamps = []; for (i = 0; i < 11; i++) { var f = i / 10, bx = f * W, by = (1 - f) * (1 - f) * (wy - 30 * u) + 2 * (1 - f) * f * (wy - 50 * u) + f * f * (hz + 20 * u), h = (24 - f * 14) * u; lamps.push(lampPost(c, bx, by, h, u * (1 - f * 0.55), '#ffe0a0')); }
    floorPersp(c, W, H, wy, [[0, '#5a4a48'], [1, '#3a302e']], 'rgba(0,0,0,0.3)', 7, 7);
    c.fillStyle = 'rgba(255,190,130,0.12)'; poly(c, [W * 0.25, wy, W * 0.35, wy, W * 0.7, H, W * 0.1, H]); c.fill();
    vig(c, W, H, 0.4);
    return { lamps: lamps, ships: lamps2, u: u, hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.lamps.length; i++) glow(g, d.lamps[i][0], d.lamps[i][1], (26 - i * 1.5) * u, '#ffd890', 0.45 + 0.1 * sin(t * 2 + i));
    for (i = 0; i < d.ships.length; i++) glow(g, d.ships[i][0], d.ships[i][1], 8 * u, '#ffe0a0', 0.6);
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(40,30,40,0.7)'; g.lineWidth = 1.2 * u;
    for (i = 0; i < 4; i++) { var bx = (W * 0.1 + i * W * 0.23 + t * 14 * u) % (W * 1.1), by = H * 0.2 + sin(t * 0.6 + i) * 12 * u, f = sin(t * 5 + i) * 3 * u; g.beginPath(); g.moveTo(bx - 6 * u, by + f); g.quadraticCurveTo(bx - 3 * u, by - 2 * u, bx, by); g.quadraticCurveTo(bx + 3 * u, by - 2 * u, bx + 6 * u, by + f); g.stroke(); }
    motes(g, W, H, t, 20, 'rgba(255,230,180,0.8)', H * 0.3, H, 0.6, 1.6 * u, 131);
  }
};

/* ================================================================ BATTLE GROUNDS (64px tiles, top-down) */
function tl(c, col) { c.fillStyle = col; c.fillRect(0, 0, TILE, TILE); }
function spk(c, R, n, cols, s) { X.speck(c, R, n, cols, s); }
GT.ironship = function (c, R) { tl(c, '#3e424a'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { var x = i * 32, y = j * 32; c.fillStyle = ['#43474f', '#3a3e46', '#474b53', '#3e424a'][floor(R() * 4)]; c.fillRect(x + 1, y + 1, 30, 30); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x + 1, y + 1, 30, 1.5); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x, y, 32, 1); c.fillRect(x, y, 1, 32);
  c.fillStyle = 'rgba(170,180,195,0.55)'; for (var k = 0; k < 4; k++) { c.beginPath(); c.arc(x + 4 + k * 8, y + 4, 1.1, 0, TAU); c.fill(); c.beginPath(); c.arc(x + 4 + k * 8, y + 28, 1.1, 0, TAU); c.fill(); } }
  spk(c, R, 30, ['rgba(120,60,30,0.25)', 'rgba(0,0,0,0.15)'], 1.2); X.wrapEll(c, 46, 40, 7, 3, 0.3, 'rgba(110,140,170,0.18)'); };
GT.calder = function (c, R) { tl(c, '#d8d0c0'); for (var j = 0; j < 4; j++) for (var i = -1; i < 3; i++) { var x = i * 32 + (j % 2) * 16; c.fillStyle = ['#ddd5c6', '#d2cab9', '#e2dacc', '#cfc7b6'][floor(R() * 4)]; c.fillRect(x + 1, j * 16 + 1, 30, 14); c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(x + 1, j * 16 + 1, 30, 1.5); }
  c.strokeStyle = 'rgba(200,150,60,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 32); c.lineTo(64, 32); c.stroke(); c.fillStyle = 'rgba(210,160,60,0.8)'; c.beginPath(); c.arc(32, 32, 2.5, 0, TAU); c.fill(); spk(c, R, 24, ['rgba(120,100,80,0.15)'], 1); };
GT.ironrow = function (c, R) { tl(c, '#2a2624'); for (var j = 0; j < 4; j++) for (var i = 0; i < 5; i++) { var x = i * 14 + (j % 2) * 7 - 4, y = j * 16 + 2; c.fillStyle = ['#36302c', '#3a3430', '#2e2a28', '#423a34'][floor(R() * 4)]; c.beginPath(); c.ellipse(x + 6, y + 6, 6, 6.5, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,180,100,0.07)'; c.beginPath(); c.ellipse(x + 5, y + 4, 4, 2, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#1a1818'; c.fillRect(40, 40, 22, 22); c.strokeStyle = '#3a3634'; c.lineWidth = 1.5; for (var k = 0; k < 5; k++) { c.beginPath(); c.moveTo(41 + k * 5, 41); c.lineTo(41 + k * 5, 61); c.stroke(); } c.strokeRect(40, 40, 22, 22); spk(c, R, 20, ['rgba(255,150,80,0.08)'], 1.4); };
GT.weighhouse = function (c, R) { for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = (i + j) % 2 ? '#34343c' : '#8e8a84'; c.fillRect(i * 32, j * 32, 32, 32); }
  c.strokeStyle = 'rgba(120,120,130,0.25)'; c.lineWidth = 0.8; for (var k = 0; k < 5; k++) { c.beginPath(); var x = R() * 64, y = R() * 64; c.moveTo(x, y); c.quadraticCurveTo(x + 10, y + 6, x + 22, y + (R() - 0.5) * 14); c.stroke(); }
  c.fillStyle = 'rgba(200,154,64,0.8)'; c.fillRect(31, 0, 2, 64); c.fillRect(0, 31, 64, 2); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(0, 0, 64, 2); };
GT.scaletower = function (c, R) { tl(c, '#3e3846'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#443e4c', '#3a3442', '#48424f'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); }
  c.strokeStyle = 'rgba(210,160,70,0.55)'; c.lineWidth = 1.5; c.beginPath(); c.arc(32, 32, 20, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(12, 32); c.lineTo(52, 32); c.stroke(); spk(c, R, 30, ['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.15)'], 1); };
GT.shaft = function (c, R) { tl(c, '#3a3640'); for (var j = 0; j < 4; j++) { c.fillStyle = ['#46424c', '#403c46', '#4a4650', '#3c3842'][j]; c.fillRect(0, j * 16 + 1, 64, 12); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(0, j * 16 + 1, 64, 1.5); c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(0, j * 16 + 13, 64, 3); }
  spk(c, R, 40, ['rgba(0,0,0,0.2)', 'rgba(120,200,230,0.06)'], 1.2); c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(22, 22, 8, 3, 0, 0, TAU); c.fill(); };
GT.deep = function (c, R) { tl(c, '#0c3a52'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#0e4058', '#0a3448', '#124a64'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(160,240,255,0.12)'; c.fillRect(i * 32 + 2, j * 32 + 2, 12, 2); }
  c.strokeStyle = 'rgba(150,240,255,0.35)'; c.lineWidth = 0.8; c.strokeRect(0.5, 0.5, 63, 63); c.beginPath(); c.moveTo(0, 32); c.lineTo(64, 32); c.moveTo(32, 0); c.lineTo(32, 64); c.stroke(); spk(c, R, 20, ['rgba(200,250,255,0.35)'], 1); };
GT.siegewall = function (c, R) { tl(c, '#4a4440'); for (var j = 0; j < 4; j++) for (var i = -1; i < 3; i++) { var x = i * 32 + (j % 2) * 16; c.fillStyle = ['#504a46', '#46403c', '#544e48', '#423c38'][floor(R() * 4)]; c.fillRect(x + 1, j * 16 + 1, 30, 14); }
  X.wrapEll(c, 20, 40, 12, 7, 0.4, 'rgba(15,10,8,0.22)'); spk(c, R, 30, ['rgba(255,120,50,0.15)', 'rgba(0,0,0,0.25)'], 1.3); };
GT.blackship = function (c, R) { tl(c, '#1c1a1e'); for (var j = 0; j < 4; j++) { c.fillStyle = ['#221e22', '#1a181c', '#262024', '#1e1a1e'][floor(R() * 4)]; c.fillRect(0, j * 16 + 1, 64, 14); c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillRect((j * 23) % 64, j * 16, 1.5, 16); }
  c.fillStyle = 'rgba(200,150,60,0.45)'; c.fillRect(0, 31, 64, 1.5); spk(c, R, 26, ['rgba(160,160,175,0.12)', 'rgba(0,0,0,0.3)'], 1.2); };
GT.hollow = function (c, R) { tl(c, '#5a5a5e'); for (var k = 0; k < 10; k++) X.wrapEll(c, R() * 64, R() * 64, 6 + R() * 12, 3 + R() * 6, R() * 3, 'rgba(' + (R() < 0.5 ? '120,120,126' : '70,70,74') + ',0.25)');
  c.strokeStyle = 'rgba(30,30,34,0.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(6, 10); c.lineTo(20, 22); c.lineTo(18, 36); c.lineTo(34, 48); c.moveTo(40, 6); c.lineTo(50, 18); c.lineTo(62, 20); c.stroke(); spk(c, R, 40, ['rgba(200,200,205,0.15)'], 1); };
GT.epilogue = function (c, R) { tl(c, '#6a5a54'); for (var j = 0; j < 4; j++) for (var i = -1; i < 3; i++) { var x = i * 32 + (j % 2) * 16; c.fillStyle = ['#74645c', '#6a5a52', '#7a6a60', '#665650'][floor(R() * 4)]; c.fillRect(x + 1, j * 16 + 1, 30, 14); c.fillStyle = 'rgba(255,200,150,0.08)'; c.fillRect(x + 1, j * 16 + 1, 30, 1.5); } spk(c, R, 20, ['rgba(255,220,180,0.1)'], 1); };

/* ================================================================ PROPS for the late arenas */
var C = X.C, fillS = X.fillS, shadowE = X.shadowE;
DEC.chains = function (g, t) { shadowE(g, 0, 0, 14, 4); for (var k = 0; k < 4; k++) { g.strokeStyle = C(k % 2 ? '#6a6e78' : '#4a4e58'); g.lineWidth = 2.6; ell(g, 0, -2 - k * 2.2, 12 - k * 2.4, 4 - k * 0.6); g.stroke(); } g.strokeStyle = C('#5a5e68'); g.lineWidth = 2; g.beginPath(); g.moveTo(10, -3); g.quadraticCurveTo(16, -1, 20, -3); g.stroke(); g.strokeStyle = C(X.OUT); };
DEC.weight = function (g, t) { shadowE(g, 0, 0, 10, 3); g.lineWidth = 1; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-7, -14); g.quadraticCurveTo(0, -19, 7, -14); g.lineTo(9, 0); g.closePath(); fillS(g, '#c8962e'); g.fillStyle = 'rgba(255,240,180,0.5)'; g.fillRect(-5, -13, 2, 12); ell(g, 0, -19, 2.5, 1.5); g.stroke(); g.fillStyle = C('#3a2a10'); g.fillRect(-3, -8, 6, 1.4); };
DEC.glass = function (g, t, lw, x) { var p = 0.6 + 0.4 * sin(t * 2 + x * 0.03); X.glowE(g, 0, -6, 16, 10, '#7fe8ff', 0.35 * p); g.lineWidth = 0.8; poly(g, [-4, 0, -2, -16, 1, -20, 4, -6, 2, 0]); g.fillStyle = 'rgba(190,250,255,0.75)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.stroke(); poly(g, [3, 0, 6, -9, 9, -2]); g.fill(); g.stroke(); g.strokeStyle = C(X.OUT); };
DEC.ash = function (g, t) { g.fillStyle = 'rgba(70,70,76,0.5)'; ell(g, 0, 0, 14, 4); g.fill(); g.fillStyle = '#7a7a80'; ell(g, -2, -2, 9, 3.4); g.fill(); g.fillStyle = '#8e8e94'; ell(g, -3, -3, 5, 2); g.fill(); };
DEC.cagelamp = function (g, t, lw, x) { shadowE(g, 0, 0, 8, 2.5); g.fillStyle = C('#1e1e24'); g.fillRect(-1, -26, 2, 26); var p = 0.7 + 0.3 * sin(t * 4 + x); X.glow(g, 0, -28, 16, '#ffd080', 0.5 * p); g.lineWidth = 0.8; poly(g, [-4, -24, 4, -24, 3, -33, -3, -33]); fillS(g, '#ffe0a0'); g.fillStyle = C('#1e1e24'); g.fillRect(-5, -35, 10, 2.5); };

/* new place ids that still need a painting borrow an old one (none left, kept as a safety net) */
var LATE = { ironship: 'docks', calder: 'city', ironrow: 'mine', weighhouse: 'hall', scaletower: 'tower', shaft: 'mine', deep: 'seam', siegewall: 'wall', blackship: 'docks', hollow: 'void', epilogue: 'wall' };
for (var k in LATE) { if (!BG.hasOwnProperty(k) && BG[LATE[k]]) BG[k] = BG[LATE[k]]; if (!GT.hasOwnProperty(k) && GT[LATE[k]]) GT[k] = GT[LATE[k]]; }
ART.LATE = LATE;
})();
