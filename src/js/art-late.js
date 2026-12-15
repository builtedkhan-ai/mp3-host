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

/* ---------- ships, sails and stairs (Dec 2026 repaint of the iron ship, Calder, Iron Row and the black ship) ----------
   Refs: square-rigger sails billow out from the yard and lift at the foot, seams follow the curve; a moonlit
   edge on one side and lamp-warm light on the other gives the cloth form (2D lighting tips: dark framing near the
   camera, layers fade toward the horizon, light pools under lamps). Switchback stairs on a cliff (Amalfi coast
   photos): each flight is a stone ramp of treads with a low parapet on the drop side and a landing at each turn. */
/* a square sail hung from a yard: top corners a, b; drop = height; bulge > 0 billows toward the viewer.
   o: {fill:[top, bottom], lit (edge colour), litSide (-1 left, 1 right), seam, trim, seams} */
function sailShape(c, ax, ay, bx, by, drop, bulge, foot) {
  var mx = (ax + bx) / 2, w = bx - ax, cy = (ay + by) / 2;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by);
  c.bezierCurveTo(bx + w * 0.035 * bulge, by + drop * 0.35, bx + w * 0.025 * bulge, by + drop * 0.75, bx - w * 0.03, by + drop);
  c.quadraticCurveTo(mx, cy + drop - foot, ax + w * 0.03, ay + drop);
  c.bezierCurveTo(ax - w * 0.025 * bulge, ay + drop * 0.75, ax - w * 0.035 * bulge, ay + drop * 0.35, ax, ay);
  c.closePath();
}
function sail(c, ax, ay, bx, by, drop, bulge, u, o) {
  var w = bx - ax, foot = drop * 0.24, i;
  c.save();
  sailShape(c, ax, ay, bx, by, drop, bulge, foot);
  c.fillStyle = lin(c, 0, ay, 0, ay + drop, [[0, o.fill[0]], [1, o.fill[1]]]); c.fill();
  c.clip();
  /* belly shading: a soft dark core, a lit edge on one side, a shadowed edge on the other */
  var ls = o.litSide || -1, lx = ls < 0 ? ax : bx, sx = ls < 0 ? bx : ax;
  c.fillStyle = lin(c, lx, 0, sx, 0, [[0, rgba(o.lit, 0.34)], [0.12, rgba(o.lit, 0.1)], [0.5, 'rgba(0,0,0,0)'], [0.85, 'rgba(0,0,0,0.28)'], [1, 'rgba(0,0,0,0.45)']]);
  c.fillRect(ax - w * 0.1, ay - 5, w * 1.2, drop + 10);
  c.fillStyle = lin(c, 0, ay, 0, ay + drop, [[0, 'rgba(0,0,0,0.35)'], [0.12, 'rgba(0,0,0,0)'], [0.7, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.25)']]);
  c.fillRect(ax - w * 0.1, ay - 5, w * 1.2, drop + 10);
  /* vertical cloth seams that bow with the belly */
  var n = o.seams || 9; c.lineWidth = Math.max(0.6, 0.7 * u);
  for (i = 1; i < n; i++) { var f = i / n, x0 = ax + w * f, d = (f - 0.5) * 2, bow = w * 0.05 * bulge * d;
    c.strokeStyle = o.seam || 'rgba(0,0,0,0.22)'; c.beginPath(); c.moveTo(x0, ay + (by - ay) * f); c.quadraticCurveTo(x0 + bow * 1.6, ay + drop * 0.55, x0 + bow * 0.6 - d * w * 0.03, ay + drop - foot * (1 - d * d) + 2 * u); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.05)'; c.beginPath(); c.moveTo(x0 + 1.2 * u, ay + (by - ay) * f); c.quadraticCurveTo(x0 + bow * 1.6 + 1.2 * u, ay + drop * 0.55, x0 + bow * 0.6 - d * w * 0.03 + 1.2 * u, ay + drop - foot * (1 - d * d)); c.stroke(); }
  /* a few diagonal strain folds from the top corners */
  c.strokeStyle = 'rgba(0,0,0,0.16)'; c.lineWidth = 1.4 * u;
  [[ax, ay, 1], [bx, by, -1]].forEach(function (p) { for (var k = 0; k < 3; k++) { c.beginPath(); c.moveTo(p[0] + p[2] * (6 + k * 9) * u, p[1] + 2 * u); c.quadraticCurveTo(p[0] + p[2] * w * (0.12 + k * 0.05), p[1] + drop * (0.18 + k * 0.08), p[0] + p[2] * w * (0.2 + k * 0.07), p[1] + drop * (0.4 + k * 0.1)); c.stroke(); } });
  /* reef band and its points */
  var ry = ay + drop * 0.14; c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(ax, ry); c.quadraticCurveTo((ax + bx) / 2, ry + drop * 0.05, bx, ry + (by - ay)); c.stroke();
  c.fillStyle = o.trim || 'rgba(230,220,200,0.35)'; for (i = 1; i < 14; i++) { var rf = i / 14, rxp = ax + w * rf, ryp = ry + (by - ay) * rf + drop * 0.05 * 4 * rf * (1 - rf) + 1.5 * u; c.fillRect(rxp - 0.6 * u, ryp, 1.2 * u, 4 * u); }
  c.restore();
  /* bolt rope round the edge */
  sailShape(c, ax, ay, bx, by, drop, bulge, foot); c.strokeStyle = o.trim || 'rgba(230,220,200,0.35)'; c.lineWidth = 1.3 * u; c.stroke();
  return { foot: [(ax + bx) / 2, (ay + by) / 2 + drop - foot] };
}
/* a yard (spar) with the sail furled on it as a lumpy roll tied with gaskets */
function yardFurled(c, x0, y0, x1, y1, u, R, spar, cloth, lit) {
  c.lineCap = 'round'; c.strokeStyle = spar; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.lineCap = 'butt';
  var n = 18, i, seg = (x1 - x0) / n; for (i = 0; i < n; i++) { var f = (i + 0.5) / n, x = x0 + (x1 - x0) * f + (R() - 0.5) * seg * 0.3, y = y0 + (y1 - y0) * f + (4 + 3 * Math.sin(PI * f)) * u, r = (4.5 + R() * 2.5) * u * (1 - Math.abs(f - 0.5) * 0.6);
    c.fillStyle = shade(cloth, -0.25); ell(c, x, y + r * 0.25, seg * 0.95, r); c.fill(); c.fillStyle = cloth; ell(c, x, y, seg * 0.9, r * 0.85, (R() - 0.5) * 0.3); c.fill(); c.fillStyle = rgba(lit, 0.22); ell(c, x - seg * 0.2, y - r * 0.4, seg * 0.55, r * 0.28); c.fill(); }
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1.2 * u; for (i = 2; i < n; i += 3) { var g = i / n, gx = x0 + (x1 - x0) * g, gy = y0 + (y1 - y0) * g; c.beginPath(); c.moveTo(gx, gy - 1 * u); c.lineTo(gx + 1.5 * u, gy + 10 * u); c.stroke(); }
}
/* shrouds: standing rigging from a mast top down to the rail, with ratlines across */
function shrouds(c, mx, my, xs, yb, u, col, rat) {
  c.strokeStyle = col; c.lineWidth = 1.1 * u;
  for (var i = 0; i < xs.length; i++) { c.beginPath(); c.moveTo(mx, my); c.lineTo(xs[i], yb); c.stroke(); }
  if (!rat) return; c.strokeStyle = rat; c.lineWidth = 0.8 * u;
  for (var k = 1; k < 14; k++) { var f = k / 14, y = my + (yb - my) * f; c.beginPath(); c.moveTo(mx + (xs[0] - mx) * f, y); c.lineTo(mx + (xs[xs.length - 1] - mx) * f, y); c.stroke(); }
}
/* a tapered wooden or iron mast with bands; returns nothing */
function mast(c, x, yTop, yBot, w0, w1, col, lit, u) {
  poly(c, [x - w1 / 2, yTop, x + w1 / 2, yTop, x + w0 / 2, yBot, x - w0 / 2, yBot]); c.fillStyle = lin(c, x - w0 / 2, 0, x + w0 / 2, 0, [[0, rgba(lit, 0.9)], [0.3, col], [1, shade(col, -0.5)]]); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.45)'; for (var k = 1; k < 7; k++) { var y = yTop + (yBot - yTop) * k / 7, ww = w1 + (w0 - w1) * k / 7; c.fillRect(x - ww / 2 - 0.8 * u, y, ww + 1.6 * u, 1.6 * u); }
}
/* switchback stairs climbing a slope: from (xb,yb) at the foot to (xt,yt) at the top, in `n` flights that turn
   between xl and xr. Width shrinks with height (perspective). Returns landing lamp spots. */
function stairs(c, n, xl, xr, yb, yt, wb, wt, u, o) {
  var lamps = [], i, pts = [];
  for (i = 0; i <= n; i++) { var f = i / n, y = yb + (yt - yb) * f, w = wb + (wt - wb) * f, side = i % 2 ? 1 : 0; var x = side ? xr : xl; if (i === 0) x = (xl + xr) / 2 + (xr - xl) * 0.1; if (i === n) x = (xl + xr) / 2; pts.push([x, y, w]); }
  for (i = n - 1; i >= 0; i--) { /* far flights first */
    var a = pts[i], b = pts[i + 1], th = a[2] * 0.34, thb = b[2] * 0.34, wk = o.wallK || 0.22, wall = a[2] * wk, wallb = b[2] * wk;
    /* shadow cast down the cliff */
    c.fillStyle = 'rgba(20,10,15,0.28)'; poly(c, [a[0], a[1] + th, b[0], b[1] + thb, b[0], b[1] + thb + wallb * 2.2, a[0], a[1] + th + wall * 2.2]); c.fill();
    /* the flight's treads (top face) */
    poly(c, [a[0], a[1] - th * 0.1, b[0], b[1] - thb * 0.1, b[0], b[1] + thb, a[0], a[1] + th]); c.fillStyle = lin(c, a[0], a[1], b[0], b[1], [[0, o.tread], [1, shade(o.tread, -0.12)]]); c.fill();
    var steps = Math.max(5, Math.round(Math.abs(b[1] - a[1]) / (2.6 * u)));
    for (var k = 1; k < steps; k++) { var f2 = k / steps, sx = a[0] + (b[0] - a[0]) * f2, sy = a[1] + (b[1] - a[1]) * f2, st = th + (thb - th) * f2; c.strokeStyle = o.riser; c.lineWidth = Math.max(0.6, 0.9 * u * (a[2] / wb)); c.beginPath(); c.moveTo(sx, sy - st * 0.1); c.lineTo(sx, sy + st); c.stroke(); }
    /* parapet wall on the drop side, lit on its top edge */
    poly(c, [a[0], a[1] + th, b[0], b[1] + thb, b[0], b[1] + thb + wallb, a[0], a[1] + th + wall]); c.fillStyle = o.wall; c.fill();
    c.strokeStyle = o.cap; c.lineWidth = Math.max(0.8, 1.4 * u * (a[2] / wb)); c.beginPath(); c.moveTo(a[0], a[1] + th); c.lineTo(b[0], b[1] + thb); c.stroke();
    /* inner wall against the cliff (upper edge) */
    c.strokeStyle = 'rgba(40,25,25,0.45)'; c.lineWidth = Math.max(0.6, 1 * u); c.beginPath(); c.moveTo(a[0], a[1] - th * 0.1); c.lineTo(b[0], b[1] - thb * 0.1); c.stroke();
  }
  for (i = 1; i <= n; i++) { var p = pts[i], lw = p[2] * 0.55, lh = p[2] * 0.42; /* landing */
    poly(c, [p[0] - lw, p[1] - lh * 0.2, p[0] + lw, p[1] - lh * 0.2, p[0] + lw, p[1] + lh, p[0] - lw, p[1] + lh]); c.fillStyle = o.tread; c.fill();
    c.fillStyle = o.wall; c.fillRect(p[0] - lw, p[1] + lh, lw * 2, lh * 0.6); c.fillStyle = o.cap; c.fillRect(p[0] - lw, p[1] + lh - 0.6 * u, lw * 2, Math.max(0.8, 1.2 * u));
    if (i < n) { var px = p[0] + (i % 2 ? lw * 0.8 : -lw * 0.8), ph = p[2] * 1.1; c.fillStyle = '#2a1e1e'; c.fillRect(px - 0.6 * u, p[1] - ph, Math.max(1, 1.2 * u), ph); c.fillStyle = o.lamp; c.fillRect(px - 1.5 * u * p[2] / wb, p[1] - ph - 2.5 * u * p[2] / wb, 3 * u * p[2] / wb, 3 * u * p[2] / wb); lamps.push([px, p[1] - ph - u * p[2] / wb, p[2] / wb]); }
  }
  return lamps;
}
/* rock face with strata ledges between y0(x) and y1 */
function rockFace(c, W, top, y1, R, u, base, light, dark) {
  c.fillStyle = lin(c, 0, top(W / 2), 0, y1, [[0, light], [0.35, base], [1, dark]]); c.beginPath(); c.moveTo(0, y1); for (var x = 0; x <= W + 8 * u; x += 8 * u) c.lineTo(x, top(x)); c.lineTo(W, y1); c.closePath(); c.fill();
  c.save(); c.clip();
  for (var i = 0; i < 7; i++) { var y = top(W / 2) + (y1 - top(W / 2)) * (0.1 + i * 0.13 + R() * 0.05), amp = (1.5 + R() * 2.5) * u, ph = R() * 9;
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.beginPath(); c.moveTo(0, y); for (x = 0; x <= W; x += 6 * u) c.lineTo(x, y + (Math.sin(x / (40 * u) + ph) + 0.45 * Math.sin(x / (11 * u) + ph * 3)) * amp); c.lineTo(W, y + 7 * u); c.lineTo(0, y + 7 * u); c.fill();
    c.strokeStyle = rgba(light, 0.35); c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(0, y - 1 * u); for (x = 0; x <= W; x += 6 * u) c.lineTo(x, y - 1 * u + (Math.sin(x / (40 * u) + ph) + 0.45 * Math.sin(x / (11 * u) + ph * 3)) * amp); c.stroke(); }
  for (i = 0; i < 70; i++) { var cx = R() * W, cy = top(cx) + R() * (y1 - top(cx)); c.strokeStyle = 'rgba(25,12,18,' + (0.2 + R() * 0.25) + ')'; c.lineWidth = (0.6 + R()) * u; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + (R() - 0.5) * 10 * u, cy + (6 + R() * 14) * u); c.lineTo(cx + (R() - 0.5) * 14 * u, cy + (14 + R() * 18) * u); c.stroke(); }
  c.restore();
}

/* ================================================================ IRON SHIP: deck of the "Steady" at night */
BG.ironship = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.42, dk = H * 0.6, i, k;
    vgrad(c, W, H, 0, hz, [[0, '#050811'], [0.55, '#0f1828'], [1, '#273449']]);
    stars(c, R, 140, W, hz * 0.7);
    var mnx = W * 0.18, mny = H * 0.11;
    glow(c, mnx, mny, 150 * u, '#9fb4d8', 0.22); glow(c, mnx, mny, 40 * u, '#e6eefc', 0.35);
    c.fillStyle = '#dfe7f4'; circ(c, mnx, mny, 12 * u); c.fill(); c.fillStyle = 'rgba(150,165,190,0.35)'; circ(c, mnx + 3 * u, mny - 2 * u, 3 * u); c.fill(); circ(c, mnx - 4 * u, mny + 4 * u, 2 * u); c.fill();
    /* clouds with moon-lit rims */
    for (i = 0; i < 6; i++) { var cxp = R() * W, cyp = hz * (0.25 + R() * 0.45), cw = (70 + R() * 120) * u;
      for (k = 0; k < 5; k++) { var ex = cxp + (k - 2) * cw * 0.22, ey = cyp + sin(k * 1.7) * 4 * u, rx = cw * (0.2 + R() * 0.12), ry = cw * 0.07 + R() * 4 * u;
        c.fillStyle = 'rgba(26,36,54,0.85)'; ell(c, ex, ey, rx, ry); c.fill(); c.fillStyle = ex < mnx + W * 0.3 ? 'rgba(170,190,220,0.16)' : 'rgba(120,140,170,0.08)'; ell(c, ex - rx * 0.1, ey - ry * 0.5, rx * 0.8, ry * 0.45); c.fill(); } }
    /* a far headland with two shore lights on the horizon */
    c.fillStyle = '#0c1320'; c.beginPath(); c.moveTo(W * 0.68, hz); c.quadraticCurveTo(W * 0.82, hz - 14 * u, W * 0.95, hz - 9 * u); c.lineTo(W, hz - 10 * u); c.lineTo(W, hz); c.fill();
    var shore = [[W * 0.86, hz - 8 * u], [W * 0.93, hz - 7 * u]];
    waterBand(c, W, hz, dk, '#1a2638', '#0a101c', R, u);
    /* moon path on the water */
    for (i = 0; i < 26; i++) { var mx = mnx + (R() - 0.5) * (14 + i * 2) * u, my = hz + 3 * u + i * (dk - hz - 4 * u) / 26; c.fillStyle = 'rgba(210,222,240,' + (0.28 - i * 0.008) + ')'; c.fillRect(mx - (5 + i * 1.2) * u, my, (10 + i * 2.4) * u, Math.max(1, 0.9 * u)); }
    fogBand(c, W, hz + 4 * u, 14 * u, '#7f90ab', 0.12);
    /* the funnel: a riveted iron smokestack with a red band, set behind the mast */
    var fx = W * 0.34, fw = 30 * u, ft = H * 0.12, fb = dk - 6 * u;
    c.fillStyle = lin(c, fx - fw / 2, 0, fx + fw / 2, 0, [[0, '#6d7584'], [0.25, '#3b414c'], [0.7, '#23272f'], [1, '#14161b']]); c.fillRect(fx - fw / 2, ft, fw, fb - ft);
    c.fillStyle = lin(c, fx - fw / 2, 0, fx + fw / 2, 0, [[0, '#a35a48'], [0.3, '#7a3428'], [1, '#3a1812']]); c.fillRect(fx - fw / 2, ft + 10 * u, fw, 12 * u);
    c.fillStyle = '#0c0d10'; c.fillRect(fx - fw / 2 - 2 * u, ft, fw + 4 * u, 5 * u); c.fillStyle = '#05060a'; ell(c, fx, ft, fw / 2 + 2 * u, 3.5 * u); c.fill();
    for (k = 0; k < 7; k++) rivets(c, fx - fw / 2 + 2 * u, ft + 30 * u + k * (fb - ft - 34 * u) / 7, fx + fw / 2 - 2 * u, ft + 30 * u + k * (fb - ft - 34 * u) / 7, 6, 0.8 * u, 'rgba(170,180,195,0.3)');
    c.strokeStyle = 'rgba(15,16,20,0.9)'; c.lineWidth = 0.9 * u; c.beginPath(); c.moveTo(fx - fw / 2, ft + 6 * u); c.lineTo(W * 0.14, dk - 30 * u); c.moveTo(fx + fw / 2, ft + 6 * u); c.lineTo(W * 0.5, dk - 4 * u); c.stroke();
    /* deck: riveted iron plates in perspective */
    floorPersp(c, W, H, dk, [[0, '#373b44'], [1, '#1f2229']], 'rgba(0,0,0,0.45)', 7, 6);
    for (i = 1; i <= 7; i++) { var y = dk + (H - dk) * Math.pow(i / 7, 1.7); rivets(c, 0, y - 2 * u, W, y - 2 * u, floor(W / (14 * u * (0.5 + i / 7))), 0.9 * u * (0.6 + i / 7), 'rgba(150,160,175,0.32)'); }
    c.fillStyle = 'rgba(170,195,225,0.07)'; poly(c, [W * 0.32, dk, W * 0.62, dk, W * 0.9, H, W * 0.1, H]); c.fill();
    for (i = 0; i < 14; i++) { c.fillStyle = 'rgba(190,210,235,' + (0.03 + R() * 0.05) + ')'; ell(c, W * (0.2 + R() * 0.6), dk + R() * (H - dk), (10 + R() * 30) * u, (1 + R() * 2) * u); c.fill(); }
    /* bulwark rails, left and right, converging */
    [-1, 1].forEach(function (sd) {
      var xn = sd < 0 ? W * 0.12 : W * 0.88, xf = sd < 0 ? 0 : W;
      c.fillStyle = '#272b33'; poly(c, [xn, dk - 30 * u, xf, H * 0.72, xf, H * 0.86, xn, dk + 2 * u]); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.3)'; poly(c, [xn, dk - 12 * u, xf, H * 0.79, xf, H * 0.86, xn, dk + 2 * u]); c.fill();
      c.fillStyle = '#545a66'; poly(c, [xn, dk - 32 * u, xf, H * 0.7, xf, H * 0.72, xn, dk - 29 * u]); c.fill();
      c.fillStyle = 'rgba(200,215,235,0.25)'; poly(c, [xn, dk - 32 * u, xf, H * 0.7, xf, H * 0.705, xn, dk - 31.3 * u]); c.fill();
      for (k = 0; k < 6; k++) { var f = k / 5, px = xn + (xf - xn) * f, py0 = dk - 31 * u + (H * 0.7 - dk + 31 * u) * f, py1 = dk + (H * 0.86 - dk) * f; c.fillStyle = '#191c22'; c.fillRect(px - (1 + f * 3) * u, py0, (2 + f * 6) * u, py1 - py0); c.fillStyle = 'rgba(170,180,195,0.45)'; circ(c, px, py0 + (py1 - py0) * 0.3, (0.8 + f * 2) * u); c.fill(); }
    });
    /* mast with shrouds, a furled topsail and the lower sail set and drawing */
    var mx2 = W * 0.62, mt = H * 0.05, hw = min(W * 0.27, H * 0.36), sy0 = H * 0.2, sd = H * 0.22;
    shrouds(c, mx2, H * 0.11, [W * 0.4, W * 0.46], dk - 26 * u, u, 'rgba(14,16,20,0.95)', 'rgba(14,16,20,0.7)');
    shrouds(c, mx2, H * 0.11, [W * 0.8, W * 0.86], dk - 26 * u, u, 'rgba(14,16,20,0.95)', 'rgba(14,16,20,0.7)');
    mast(c, mx2, mt, dk + 10 * u, 12 * u, 7 * u, '#2a2d34', '#8fa2c0', u);
    c.fillStyle = '#1a1c22'; c.fillRect(mx2 - 16 * u, H * 0.1, 32 * u, 4 * u); c.fillStyle = 'rgba(160,175,200,0.3)'; c.fillRect(mx2 - 16 * u, H * 0.1, 32 * u, 1 * u);
    yardFurled(c, mx2 - hw * 0.78, H * 0.125, mx2 + hw * 0.78, H * 0.125, u, R, '#15171c', '#3f3e39', '#8d9bb2');
    c.strokeStyle = '#1a1c22'; c.lineWidth = 4.5 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(mx2 - hw * 1.08, sy0 - 4 * u); c.lineTo(mx2 + hw * 1.08, sy0 - 4 * u); c.stroke(); c.lineCap = 'butt';
    sail(c, mx2 - hw, sy0, mx2 + hw, sy0, sd, 1, u, { fill: ['#5b5950', '#2f2e2b'], lit: '#c9d6ea', litSide: -1, seam: 'rgba(20,18,14,0.3)', trim: 'rgba(200,205,215,0.35)', seams: 11 });
    c.strokeStyle = 'rgba(14,16,20,0.8)'; c.lineWidth = 0.9 * u; c.beginPath(); c.moveTo(mx2 - hw * 0.96, sy0 + sd); c.lineTo(W * 0.2, dk - 30 * u); c.moveTo(mx2 + hw * 0.96, sy0 + sd); c.lineTo(W * 0.92, dk - 26 * u); c.stroke();
    /* deck gear: a ventilator cowl, coiled chain, the capstan */
    var vx = W * 0.47, vy = dk + 14 * u; c.fillStyle = '#2c3038'; c.fillRect(vx - 4 * u, vy - 26 * u, 8 * u, 26 * u);
    c.fillStyle = lin(c, vx - 12 * u, 0, vx + 12 * u, 0, [[0, '#59616f'], [1, '#22262d']]); ell(c, vx, vy - 31 * u, 10 * u, 8 * u); c.fill(); c.strokeStyle = 'rgba(160,175,200,0.4)'; c.lineWidth = 1.2 * u; ell(c, vx, vy - 31 * u, 7.5 * u, 6 * u); c.stroke(); c.fillStyle = '#07080b'; ell(c, vx, vy - 31 * u, 6.5 * u, 5 * u); c.fill(); c.fillStyle = 'rgba(0,0,0,0.35)'; ell(c, vx, vy, 9 * u, 3 * u); c.fill();
    c.fillStyle = '#14161c'; ell(c, W * 0.25, H * 0.8, 42 * u, 14 * u); c.fill();
    for (i = 0; i < 5; i++) { c.strokeStyle = i % 2 ? '#646b77' : '#3c414a'; c.lineWidth = 3 * u; ell(c, W * 0.25, H * 0.795 - i * 3 * u, (38 - i * 7) * u, (12 - i * 2) * u); c.stroke(); }
    var cx = W * 0.75, cy = H * 0.82; c.fillStyle = '#14161c'; ell(c, cx, cy, 24 * u, 7 * u); c.fill();
    c.fillStyle = lin(c, cx - 16 * u, 0, cx + 16 * u, 0, [[0, '#4e5562'], [0.4, '#2c3038'], [1, '#17191e']]); c.fillRect(cx - 16 * u, cy - 30 * u, 32 * u, 30 * u);
    c.fillStyle = '#5a616e'; ell(c, cx, cy - 30 * u, 16 * u, 5 * u); c.fill(); c.fillStyle = '#2a2e36'; ell(c, cx, cy - 30 * u, 10 * u, 3 * u); c.fill();
    c.fillStyle = '#6e5030'; for (i = 0; i < 4; i++) { var bx2 = cx - 24 * u + i * 16 * u; c.fillRect(bx2, cy - 26 * u, 3 * u, 8 * u); }
    vig(c, W, H, 0.6);
    return { lamp: [mx2, mt - 2 * u], hz: hz, dk: dk, u: u, fun: [fx, ft], shore: shore };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, sw = sin(t * 0.9) * 6 * u, lx = d.lamp[0] + sw, ly = d.lamp[1];
    /* funnel smoke drifting aft */
    for (i = 0; i < 9; i++) { var s = (t * 0.12 + i / 9) % 1, sx = d.fun[0] - s * W * 0.3 + sin(t * 0.7 + i) * 6 * u, sy = d.fun[1] - 4 * u - s * H * 0.08 - sin(s * 3) * 6 * u;
      var sr = (10 + s * 34) * u; g.fillStyle = rad(g, sx, sy, 0, sr, [[0, 'rgba(62,68,80,' + (0.42 * (1 - s)) + ')'], [0.6, 'rgba(50,56,68,' + (0.2 * (1 - s)) + ')'], [1, 'rgba(40,46,58,0)']]); g.fillRect(sx - sr, sy - sr, sr * 2, sr * 2); }
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.shore.length; i++) glow(g, d.shore[i][0], d.shore[i][1], 8 * u, '#ffcf80', 0.35 + 0.25 * sin(t * 2 + i * 2));
    glow(g, lx, ly, 80 * u, '#ffb050', 0.35 + 0.1 * sin(t * 3)); glow(g, lx, ly, 22 * u, '#fff0c0', 0.8); g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#ffe0a0'; circ(g, lx, ly, 4 * u); g.fill();
    var on = (t % 3) < 0.25 || ((t % 3) > 0.45 && (t % 3) < 0.6); if (on) { g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, 160 * u, '#ffd080', 0.25); g.globalCompositeOperation = 'source-over'; }
    g.strokeStyle = 'rgba(210,225,240,0.12)'; g.lineWidth = 1;
    for (i = 0; i < 14; i++) { var y = d.hz + ((i * 13 + t * 8) % (d.dk - d.hz)), x = (i * 97 + t * 15 * (i % 2 ? 1 : -1)) % W; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 * u, y); g.stroke(); }
    fallers(g, W, H, t, 30, 'rgba(200,220,240,0.5)', 12, 1.4, 3, 2);
  }
};

/* ================================================================ CALDER: the First Shore, gold city on a cliff, nine hundred white steps */
function calderHouse(c, x, by, bw, bh, R, u, col, far) {
  var side = bw * 0.28, lit = shade(col, 0.12), dark = shade(col, -0.32), k;
  c.fillStyle = dark; c.fillRect(x, by - bh, side, bh); c.fillStyle = lin(c, 0, by - bh, 0, by, [[0, lit], [1, shade(col, -0.12)]]); c.fillRect(x + side, by - bh, bw - side, bh);
  c.fillStyle = 'rgba(255,240,200,0.35)'; c.fillRect(x + bw - 1.2 * u, by - bh, 1.2 * u, bh);
  var roof = R(), top = by - bh;
  if (roof < 0.32) { /* dome on a drum */
    var dr = bw * 0.36, dx = x + side + (bw - side) / 2; c.fillStyle = shade(col, -0.05); c.fillRect(dx - dr * 0.9, top - 4 * u, dr * 1.8, 4 * u);
    c.fillStyle = lin(c, dx - dr, 0, dx + dr, 0, [[0, '#8a5e24'], [0.55, '#e8b85a'], [0.8, '#fff0b8'], [1, '#c89040']]); c.beginPath(); c.ellipse(dx, top - 4 * u, dr, dr * 1.05, 0, PI, TAU); c.fill();
    c.fillStyle = '#f4d488'; c.fillRect(dx - 0.6 * u, top - 4 * u - dr * 1.05 - 5 * u, 1.2 * u, 5 * u); circ(c, dx, top - 4 * u - dr * 1.05 - 5.5 * u, 1.3 * u); c.fill();
  } else if (roof < 0.62) { /* tiled gable */
    c.fillStyle = '#7a4a28'; poly(c, [x - 2 * u, top, x + bw + 2 * u, top, x + bw * 0.62, top - bw * 0.36]); c.fill();
    c.fillStyle = '#a8663a'; poly(c, [x + bw * 0.62, top - bw * 0.36, x + bw + 2 * u, top, x + bw * 0.62, top]); c.fill();
  } else { /* flat roof with parapet and a little roof garden */
    c.fillStyle = shade(col, -0.2); c.fillRect(x - 1 * u, top - 3 * u, bw + 2 * u, 3 * u); c.fillStyle = lit; c.fillRect(x - 1 * u, top - 3 * u, bw + 2 * u, 0.9 * u);
    if (!far && R() < 0.6) { c.fillStyle = '#3e5a30'; for (k = 0; k < 3; k++) { ell(c, x + bw * (0.25 + k * 0.25), top - 4 * u, 3.5 * u, 2.5 * u); c.fill(); } }
  }
  if (far) return;
  /* arched windows, most lit */
  var rows = Math.max(1, Math.floor(bh / (14 * u))), cols = Math.max(1, Math.floor((bw - side) / (9 * u)));
  for (var r = 0; r < rows; r++) for (k = 0; k < cols; k++) { var wx = x + side + (bw - side) * (k + 0.5) / cols - 1.6 * u, wy = top + 5 * u + r * 13 * u; if (wy > by - 7 * u) continue;
    c.fillStyle = R() < 0.65 ? '#ffe9a8' : '#6a4420'; c.beginPath(); c.moveTo(wx, wy + 6 * u); c.lineTo(wx, wy + 1.6 * u); c.arc(wx + 1.6 * u, wy + 1.6 * u, 1.6 * u, PI, TAU); c.lineTo(wx + 3.2 * u, wy + 6 * u); c.fill(); }
}
BG.calder = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.62, i, x;
    vgrad(c, W, H, 0, hz, [[0, '#24193a'], [0.4, '#7a4252'], [0.75, '#e09660'], [1, '#f6cf8e']]);
    stars(c, R, 30, W, H * 0.12, '#f0e0ff');
    var sx = W * 0.8, sy = H * 0.36; glow(c, sx, sy, 230 * u, '#ffd890', 0.45); glow(c, sx, sy, 60 * u, '#fff4d0', 0.6); c.fillStyle = '#fff6d8'; circ(c, sx, sy, 17 * u); c.fill();
    /* long sunset clouds, gold underneath */
    for (i = 0; i < 7; i++) { var cy = H * (0.07 + R() * 0.22), cx0 = R() * W, cw = (90 + R() * 170) * u;
      c.fillStyle = 'rgba(90,50,80,0.45)'; ell(c, cx0, cy, cw * 0.5, (3 + R() * 4) * u); c.fill(); c.fillStyle = 'rgba(255,190,130,0.35)'; ell(c, cx0 + cw * 0.05, cy + 2.5 * u, cw * 0.42, 1.6 * u); c.fill(); }
    /* the cliff: layered rock lit gold on its upper ledges */
    var cl = function (x) { return H * 0.3 + sin(x / W * 5.3) * H * 0.025 + (x / W) * H * 0.02; };
    rockFace(c, W, cl, hz, R, u, '#4a3034', '#9a6a52', '#22161c');
    c.fillStyle = lin(c, sx, 0, 0, 0, [[0, 'rgba(255,190,120,0.18)'], [1, 'rgba(255,190,120,0)']]); c.beginPath(); c.moveTo(0, hz); for (x = 0; x <= W; x += 8 * u) c.lineTo(x, cl(x)); c.lineTo(W, hz); c.fill();
    /* ivy and hanging green on the cliff */
    for (i = 0; i < 16; i++) { var gx = R() * W, gy = cl(gx) + R() * (hz - cl(gx)) * 0.7, gl = (8 + R() * 24) * u; c.strokeStyle = 'rgba(40,60,30,0.7)'; c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx + 3 * u, gy + gl * 0.5, gx - 1 * u, gy + gl); c.stroke(); c.fillStyle = 'rgba(60,90,40,0.75)'; for (var k = 0; k < 4; k++) { ell(c, gx + (R() - 0.5) * 6 * u, gy + R() * gl, 2.4 * u, 1.6 * u); c.fill(); } }
    /* far row of houses, hazy, then the gold city along the edge */
    x = -8 * u; while (x < W) { var bw = (14 + R() * 20) * u, bh = (26 + R() * 46) * u; calderHouse(c, x, cl(x + bw / 2) - 6 * u, bw, bh, R, u, mix('#b08048', '#d8b070', R()), true); x += bw * (0.7 + R() * 0.4); }
    var hzT = cl(W / 2); c.fillStyle = lin(c, 0, hzT - 110 * u, 0, hzT, [[0, 'rgba(240,160,120,0)'], [0.5, 'rgba(240,160,120,0.22)'], [1, 'rgba(240,170,120,0.4)']]); c.fillRect(0, hzT - 110 * u, W, 110 * u);
    /* a bell tower */
    var tx = W * 0.27, tb = cl(tx) + 2 * u, tw = 16 * u, th = 92 * u; calderHouse(c, tx - tw / 2, tb, tw, th, function () { return 0.1; }, u, '#d8b068', false);
    x = -5 * u; while (x < W) { bw = (18 + R() * 28) * u; bh = (20 + R() * 40) * u; calderHouse(c, x, cl(x + bw / 2) + 3 * u, bw, bh, R, u, mix('#c89848', '#f0d080', R()), false); x += bw + R() * 2 * u; }
    /* the white steps: a switchback stair cut into the cliff, a lamp at every turn */
    var wide = W > H, sw = wide ? min(W * 0.1, H * 0.2) : min(W * 0.17, H * 0.32), lamps = stairs(c, wide ? 4 : 7, W * 0.5 - sw, W * 0.5 + sw, hz + 2 * u, cl(W * 0.5) + 6 * u, (wide ? 32 : 26) * u, (wide ? 13 : 9) * u, u, { tread: '#e6dac6', riser: 'rgba(120,90,80,0.6)', wall: '#a89480', cap: '#fff2dc', lamp: '#ffd890', wallK: 0.45 });
    /* Iron Row lights at the cliff foot */
    vgrad(c, W, H, hz - 22 * u, hz, [[0, 'rgba(10,8,12,0)'], [1, 'rgba(10,8,12,0.8)']]);
    var low = []; for (i = 0; i < 26; i++) { var lx = R() * W, ly = hz - R() * 12 * u; if (abs(lx - W * 0.5) < 26 * u) continue; c.fillStyle = '#ff9a40'; c.fillRect(lx, ly, 2 * u, 2 * u); low.push([lx, ly]); }
    /* foreground: white plaza with gold inlay */
    floorPersp(c, W, H, hz, [[0, '#c6b9a4'], [1, '#e8e0d0']], 'rgba(120,100,80,0.3)', 8, 7);
    c.fillStyle = lin(c, sx, 0, 0, 0, [[0, 'rgba(255,200,130,0.25)'], [1, 'rgba(255,200,130,0)']]); c.fillRect(0, hz, W, H - hz);
    c.strokeStyle = 'rgba(200,150,60,0.6)'; c.lineWidth = 2 * u; c.beginPath(); c.ellipse(W / 2, H * 0.86, W * 0.32, H * 0.06, 0, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(200,150,60,0.7)'; for (i = 0; i < 9; i++) { var a = i / 9 * TAU; circ(c, W / 2 + cos(a) * W * 0.32, H * 0.86 + sin(a) * H * 0.06, 3 * u); c.fill(); }
    /* the foot of the stair: two gold-capped posts */
    [-1, 1].forEach(function (s) { var px = W * 0.5 + s * 22 * u; c.fillStyle = '#d8ccb8'; c.fillRect(px - 3 * u, hz - 8 * u, 6 * u, 16 * u); c.fillStyle = '#d8a848'; ell(c, px, hz - 8 * u, 4 * u, 2 * u); c.fill(); });
    /* the gold scale-post at the edge, and its shadow */
    var px = W * 0.15; c.fillStyle = lin(c, px - 3 * u, 0, px + 3 * u, 0, [[0, '#7a5a20'], [0.5, '#e8c060'], [1, '#8a6a2a']]); c.fillRect(px - 3 * u, H * 0.5, 6 * u, H * 0.22); c.fillStyle = '#c89a3a'; c.fillRect(px - 26 * u, H * 0.5, 52 * u, 3 * u);
    [-1, 1].forEach(function (s) { c.strokeStyle = '#8a6a2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(px + s * 24 * u, H * 0.5); c.lineTo(px + s * 18 * u, H * 0.56); c.moveTo(px + s * 24 * u, H * 0.5); c.lineTo(px + s * 30 * u, H * 0.56); c.stroke(); c.fillStyle = '#d8a848'; ell(c, px + s * 24 * u, H * 0.56, 8 * u, 2 * u); c.fill(); });
    c.fillStyle = 'rgba(60,40,30,0.25)'; poly(c, [px - 5 * u, H * 0.72, px + 5 * u, H * 0.72, px - 60 * u, H * 0.8, px - 70 * u, H * 0.79]); c.fill();
    vig(c, W, H, 0.4);
    return { low: low, u: u, hz: hz, lamps: lamps };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.low.length; i++) { var p = d.low[i]; glow(g, p[0], p[1], 6 * u, '#ff9a40', 0.25 + 0.2 * sin(t * 4 + i)); }
    for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i]; glow(g, l[0], l[1], 9 * u * l[2], '#ffd080', 0.45 + 0.12 * sin(t * 3 + i * 1.3)); }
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
    vgrad(c, W, H, 0, H * 0.07, [[0, '#0a0d18'], [1, '#2a2430']]); stars(c, R, 30, W, H * 0.05);
    /* the far cliff behind the whole street, warm at the top where the gold city's light spills over, and the white
       steps climbing it in turns, a lamp at each landing */
    var ctop = function (x) { return H * 0.05 + sin(x / W * 9) * H * 0.008 + sin(x / W * 23) * H * 0.003; };
    rockFace(c, W, ctop, hz, R, u * 0.8, '#1e171b', '#4a3430', '#0e0b0e');
    c.fillStyle = rad(c, W * 0.5, 0, 0, max(W, H) * 0.55, [[0, 'rgba(255,190,110,0.32)'], [0.45, 'rgba(255,170,100,0.1)'], [1, 'rgba(255,170,100,0)']]); c.fillRect(0, 0, W, hz);
    glow(c, W * 0.5, H * 0.04, 120 * u, '#ffc870', 0.3);
    var rowLamps = stairs(c, 6, W * 0.5 - min(W * 0.11, H * 0.2), W * 0.5 + min(W * 0.11, H * 0.2), hz - 4 * u, H * 0.07, 34 * u, 13 * u, u, { tread: '#9c9286', riser: 'rgba(35,25,25,0.6)', wall: '#5a524b', cap: '#d8cbb6', lamp: '#ffd890', wallK: 0.5 });
    fogBand(c, W, hz - 30 * u, 36 * u, '#2a2026', 0.55);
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
    var bx = W * 0.82, by = H * 0.76; c.fillStyle = 'rgba(0,0,0,0.4)'; ell(c, bx, by - 6 * u, 46 * u, 8 * u); c.fill();
    [[-30, -22, 20], [-12, -18, 18], [6, -24, 22], [-22, -40, 17], [0, -44, 19]].forEach(function (b, n) { var x = bx + b[0] * u, y = by + b[1] * u, s = b[2] * u, col = mix('#4a3424', '#6e4c30', R());
      c.fillStyle = col; c.fillRect(x, y, s, s); c.fillStyle = shade(col, -0.35); c.fillRect(x + s, y + s * 0.12, s * 0.28, s * 0.88); c.fillStyle = shade(col, 0.15); poly(c, [x, y, x + s, y, x + s * 1.28, y + s * 0.12, x + s * 0.28, y + s * 0.12]); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 1 * u; for (var q = 1; q < 3; q++) { c.beginPath(); c.moveTo(x, y + s * q / 3); c.lineTo(x + s, y + s * q / 3); c.stroke(); } c.lineWidth = 1.6 * u; c.strokeStyle = shade(col, -0.45); c.strokeRect(x + 0.8 * u, y + 0.8 * u, s - 1.6 * u, s - 1.6 * u); c.beginPath(); c.moveTo(x + 0.8 * u, y + s - 0.8 * u); c.lineTo(x + s - 0.8 * u, y + 0.8 * u); c.stroke();
      c.fillStyle = 'rgba(255,160,80,0.12)'; c.fillRect(x, y, s * 0.18, s); });
    chainLine(c, bx - 40 * u, by - 20 * u, bx + 40 * u, by - 24 * u, 12 * u, u, '#3a3a40', 'rgba(200,190,170,0.4)');
    vig(c, W, H, 0.6);
    return { wins: wins, fire: [fx, fy], u: u, rowLamps: rowLamps };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, f = d.fire; g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.rowLamps.length; i++) { var l = d.rowLamps[i]; glow(g, l[0], l[1], 6 * u * l[2], '#ffd080', 0.5 + 0.15 * sin(t * 2.6 + i)); }
    for (i = 0; i < d.wins.length; i++) glow(g, d.wins[i][0], d.wins[i][1], 14 * u, '#ff9a40', 0.12 + 0.06 * sin(t * 3 + i * 1.7));
    glow(g, f[0], f[1] - 4 * u, 60 * u, '#ff7a20', 0.4 + 0.15 * sin(t * 9) * sin(t * 5.3));
    for (i = 0; i < 6; i++) { var q = (t * 1.6 + i / 6) % 1; glow(g, f[0] + sin(t * 7 + i) * 8 * u, f[1] - q * 26 * u, (10 - q * 8) * u, q < 0.4 ? '#ffd080' : '#ff6020', 1 - q); }
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < 7; i++) { var s = (t * 0.22 + i / 7) % 1, px = f[0] + sin(t * 0.8 + i) * 10 * u + s * 14 * u, py = f[1] - 26 * u - s * 120 * u, pr = (10 + s * 26) * u; g.fillStyle = rad(g, px, py, 0, pr, [[0, 'rgba(190,180,170,' + (0.22 * (1 - s)) + ')'], [1, 'rgba(190,180,170,0)']]); g.fillRect(px - pr, py - pr, pr * 2, pr * 2); }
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

/* ================================================================ BLACK SHIP: chain-ship deck at night, black sails with a gold ring, gold trim, grey mist */
BG.blackship = {
  st: function (c, W, H, R) {
    var u = U(W, H), hz = H * 0.4, dk = H * 0.58, i, k;
    /* bruised night sky, a pale smear where the moon hides in the mist */
    vgrad(c, W, H, 0, hz, [[0, '#07070b'], [0.6, '#17161f'], [1, '#2c2a36']]);
    stars(c, R, 60, W, hz * 0.45);
    glow(c, W * 0.86, H * 0.08, 120 * u, '#8e8aa8', 0.14);
    for (i = 0; i < 5; i++) { var cy = hz * (0.2 + i * 0.17), cx = R() * W; c.fillStyle = 'rgba(70,68,84,' + (0.18 + R() * 0.12) + ')'; ell(c, cx, cy, (160 + R() * 160) * u, (6 + R() * 6) * u); c.fill(); ell(c, cx + W * 0.5, cy + 4 * u, (120 + R() * 120) * u, (5 + R() * 5) * u); c.fill(); }
    waterBand(c, W, hz, dk, '#1b1a22', '#07070a', R, u);
    /* a far dark hull on the horizon, and the mist lying on the water */
    c.fillStyle = '#0d0c12'; poly(c, [W * 0.04, hz - 2 * u, W * 0.16, hz - 2 * u, W * 0.145, hz + 3 * u, W * 0.055, hz + 3 * u]); c.fill(); c.fillRect(W * 0.095, hz - 22 * u, 1.4 * u, 20 * u);
    c.fillStyle = lin(c, 0, hz - 10 * u, 0, dk, [[0, 'rgba(120,118,135,0)'], [0.4, 'rgba(120,118,135,0.16)'], [1, 'rgba(120,118,135,0.05)']]); c.fillRect(0, hz - 10 * u, W, dk - hz + 10 * u);
    /* dark plank deck: planks run toward the bow, a gold inlay down the middle */
    floorPersp(c, W, H, dk, [[0, '#1d1719'], [1, '#2c2326']], 'rgba(0,0,0,0.55)', 7, 16);
    c.fillStyle = lin(c, 0, dk, 0, H, [[0, 'rgba(0,0,0,0.25)'], [1, 'rgba(0,0,0,0)']]); c.fillRect(0, dk, W, H - dk);
    c.strokeStyle = 'rgba(214,168,72,0.55)'; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(W / 2, dk); c.lineTo(W / 2, H); c.stroke();
    c.strokeStyle = 'rgba(214,168,72,0.2)'; c.lineWidth = 5 * u; c.beginPath(); c.moveTo(W / 2, dk + 20 * u); c.lineTo(W / 2, H); c.stroke();
    for (i = 0; i < 40; i++) { var nx = R() * W, ny = dk + 8 * u + R() * (H - dk); c.fillStyle = 'rgba(0,0,0,0.35)'; circ(c, nx, ny, (0.6 + (ny - dk) / (H - dk)) * u); c.fill(); }
    /* two masts, each with a small upper sail and a big lower sail; black cloth, gold bolt rope, gold ring */
    var masts = [[0.27, 0.85], [0.73, 1]], yards = [];
    masts.forEach(function (m) { var mx = W * m[0], s = m[1], top = H * 0.015, hw = min(W * 0.2, hz * 0.55) * s;
      shrouds(c, mx, top + hz * 0.12, [mx - hw * 0.95, mx - hw * 0.75], dk - 20 * u, u, 'rgba(10,9,12,0.95)', 'rgba(10,9,12,0.6)');
      shrouds(c, mx, top + hz * 0.12, [mx + hw * 0.75, mx + hw * 0.95], dk - 20 * u, u, 'rgba(10,9,12,0.95)', 'rgba(10,9,12,0.6)');
      mast(c, mx, top, dk + 8 * u, 11 * u * s, 6 * u * s, '#17141a', '#6e6a86', u);
      /* upper sail */
      var y1 = top + hz * 0.13, d1 = hz * 0.24, w1 = hw * 0.72;
      c.strokeStyle = '#0c0a0e'; c.lineWidth = 4 * u * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(mx - w1 * 1.08, y1); c.lineTo(mx + w1 * 1.08, y1); c.stroke();
      sail(c, mx - w1, y1, mx + w1, y1, d1, 1, u, { fill: ['#211e27', '#0d0c11'], lit: '#8f8bb0', litSide: 1, seam: 'rgba(0,0,0,0.45)', trim: 'rgba(214,168,72,0.75)', seams: 7 });
      /* lower sail */
      var y2 = y1 + d1 + hz * 0.06, d2 = hz * 0.42;
      c.beginPath(); c.moveTo(mx - hw * 1.08, y2); c.lineTo(mx + hw * 1.08, y2); c.stroke(); c.lineCap = 'butt';
      c.fillStyle = '#d6a848'; c.fillRect(mx - hw * 1.08 - 2 * u, y2 - 1.5 * u, 4 * u, 3 * u); c.fillRect(mx + hw * 1.08 - 2 * u, y2 - 1.5 * u, 4 * u, 3 * u);
      var sl = sail(c, mx - hw, y2, mx + hw, y2, d2, 1.2, u, { fill: ['#24212b', '#0c0b10'], lit: '#8f8bb0', litSide: 1, seam: 'rgba(0,0,0,0.45)', trim: 'rgba(214,168,72,0.8)', seams: 9 });
      /* the gold ring painted on the cloth: it bows with the belly, so it is a slightly squashed, lower-bellied oval */
      var rcx = mx + hw * 0.03, rcy = y2 + d2 * 0.47, rr = min(hw * 0.3, d2 * 0.3);
      c.save(); sailShape(c, mx - hw, y2, mx + hw, y2, d2, 1.2, d2 * 0.24); c.clip();
      c.strokeStyle = 'rgba(214,168,72,0.92)'; c.lineWidth = 3.2 * u * s; c.beginPath(); c.ellipse(rcx, rcy, rr * 1.05, rr * 0.92, 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(214,168,72,0.55)'; c.lineWidth = 1.2 * u * s; c.beginPath(); c.ellipse(rcx, rcy, rr * 0.72, rr * 0.62, 0, 0, TAU); c.stroke();
      for (k = 0; k < 8; k++) { var a = k / 8 * TAU; c.fillStyle = 'rgba(214,168,72,0.85)'; circ(c, rcx + cos(a) * rr * 0.885, rcy + sin(a) * rr * 0.77, 1.6 * u * s); c.fill(); }
      /* shade the ring with the cloth: darker on the far side and at the bottom */
      c.fillStyle = lin(c, mx - hw, 0, mx + hw, 0, [[0, 'rgba(0,0,0,0.35)'], [0.55, 'rgba(0,0,0,0)'], [1, 'rgba(160,150,200,0.08)']]); c.fillRect(rcx - rr * 1.3, rcy - rr * 1.2, rr * 2.6, rr * 2.4);
      c.restore();
      /* sheets from the lower corners down to the rail */
      c.strokeStyle = 'rgba(10,9,12,0.85)'; c.lineWidth = 1 * u; c.beginPath(); c.moveTo(mx - hw * 0.97, y2 + d2); c.lineTo(mx - hw * 1.3, dk - 22 * u); c.moveTo(mx + hw * 0.97, y2 + d2); c.lineTo(mx + hw * 1.3, dk - 22 * u); c.stroke();
      yards.push([mx - hw * 0.8, y2 + 2 * u, s], [mx + hw * 0.8, y2 + 2 * u, s]);
    });
    /* rail: dark wood, turned balusters, a gold cap and a lamp-lit edge */
    var rt = dk - 24 * u, rh = 24 * u;
    c.fillStyle = lin(c, 0, rt, 0, dk, [[0, '#1c181d'], [1, '#0c0a0d']]); c.fillRect(0, rt + 4 * u, W, 5 * u); c.fillRect(0, dk - 4 * u, W, 4 * u);
    var nb = Math.round(W / (11 * u));
    for (i = 0; i <= nb; i++) { var bx = i * W / nb; c.fillStyle = '#120f13'; c.fillRect(bx - 1.6 * u, rt + 8 * u, 3.2 * u, rh - 10 * u); c.fillStyle = '#1e1a20'; ell(c, bx, rt + 8 * u + (rh - 10 * u) * 0.5, 2.6 * u, 3.2 * u); c.fill(); c.fillStyle = 'rgba(150,140,180,0.12)'; c.fillRect(bx - 1.6 * u, rt + 8 * u, 0.8 * u, rh - 10 * u); }
    for (i = 0; i <= 9; i++) { var px = i * W / 9; c.fillStyle = '#0d0b0e'; c.fillRect(px - 3 * u, rt, 6 * u, rh); c.fillStyle = '#d6a848'; c.fillRect(px - 3.6 * u, rt - 3 * u, 7.2 * u, 3 * u); }
    c.fillStyle = lin(c, 0, rt - 3 * u, 0, rt + 2 * u, [[0, '#f1cf7e'], [0.5, '#c8962e'], [1, '#6e4f18']]); c.fillRect(0, rt - 1.5 * u, W, 4 * u);
    /* chains run from the rail across the deck to ring bolts */
    for (i = 0; i < 3; i++) { var ex = W * (0.25 + i * 0.3), ey = H * 0.95; chainLine(c, W * (0.1 + i * 0.4), rt + 4 * u, ex, ey, 20 * u, u, '#2a2830', 'rgba(200,190,170,0.35)'); c.strokeStyle = '#c8962e'; c.lineWidth = 2 * u; c.beginPath(); c.ellipse(ex, ey + 3 * u, 6 * u, 2.5 * u, 0, 0, TAU); c.stroke(); }
    /* cages with grey shapes inside (props), now with a floor plate, bars that catch the light and a shadow */
    [[0.16, 0.78], [0.84, 0.74]].forEach(function (p) { var x = W * p[0], y = H * p[1];
      c.fillStyle = 'rgba(0,0,0,0.45)'; ell(c, x + 4 * u, y + 2 * u, 20 * u, 5 * u); c.fill();
      c.fillStyle = 'rgba(150,150,168,0.22)'; ell(c, x, y - 18 * u, 8 * u, 16 * u); c.fill(); ell(c, x, y - 37 * u, 5 * u, 5.5 * u); c.fill();
      c.fillStyle = '#16131a'; c.beginPath(); c.ellipse(x, y, 15 * u, 4 * u, 0, 0, TAU); c.fill();
      for (var k = -2; k <= 2; k++) { c.strokeStyle = '#8a6420'; c.lineWidth = 1.8 * u; c.beginPath(); c.moveTo(x + k * 7 * u, y); c.lineTo(x + k * 7 * u, y - 44 * u); c.stroke(); c.strokeStyle = 'rgba(240,200,110,0.55)'; c.lineWidth = 0.6 * u; c.beginPath(); c.moveTo(x + k * 7 * u - 0.5 * u, y - 2 * u); c.lineTo(x + k * 7 * u - 0.5 * u, y - 42 * u); c.stroke(); }
      c.strokeStyle = '#c8962e'; c.lineWidth = 1.8 * u; c.beginPath(); c.ellipse(x, y - 44 * u, 15 * u, 4 * u, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x, y, 15 * u, 4 * u, 0, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(x, y - 48 * u); c.lineTo(x, y - 56 * u); c.stroke(); c.beginPath(); c.arc(x, y - 58 * u, 2.5 * u, 0, TAU); c.stroke(); });
    vig(c, W, H, 0.6);
    return { u: u, dk: dk, yards: yards, hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    /* mist drifting low over the deck */
    for (i = 0; i < 7; i++) { var x = ((t * 7 * u * (i % 2 ? 1 : -1) + i * W * 0.31) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * 0.2, y = d.dk - 10 * u + (i * 0.13) * (H - d.dk);
      var gr = g.createRadialGradient(x, y, 0, x, y, 130 * u); gr.addColorStop(0, 'rgba(170,168,188,0.1)'); gr.addColorStop(1, 'rgba(170,168,188,0)'); g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(1, 0.18); g.translate(-x, -y); circ(g, x, y, 130 * u); g.fill(); g.restore(); }
    /* cold lanterns hung from the lower yards, swinging a little */
    d.yards.forEach(function (p, k) { var s = p[2], len = 26 * u * s, sw = sin(t * 1.1 + k * 1.7) * 0.18, x = p[0] + sin(sw) * len, y = p[1] + cos(sw) * len;
      g.strokeStyle = '#0c0a0e'; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(x, y); g.stroke();
      g.globalCompositeOperation = 'lighter'; glow(g, x, y + 6 * u * s, 36 * u * s, '#b8b4d8', 0.26 + 0.04 * sin(t * 3 + k)); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#c8962e'; g.fillRect(x - 3.6 * u * s, y, 7.2 * u * s, 1.6 * u * s); g.fillRect(x - 3.6 * u * s, y + 10 * u * s, 7.2 * u * s, 1.6 * u * s);
      g.fillStyle = '#dcdaf0'; g.fillRect(x - 2.8 * u * s, y + 1.6 * u * s, 5.6 * u * s, 8.4 * u * s);
      g.fillStyle = '#1a171d'; g.fillRect(x - 0.5 * u * s, y + 1.6 * u * s, 1 * u * s, 8.4 * u * s); });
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
