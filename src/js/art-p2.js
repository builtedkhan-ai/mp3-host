/* MEASURED - Part Two painted places (chapters 101-200): dialogue backgrounds, battle floors, floor paintings,
   arena edges, props and weather for the twenty Part Two places. Uses art.js internals through ASC.art._
   (same as art-late.js). Battle tables (darkness, fog, props per area, music) live in engine/17c-part2-areas.js.
   All art is drawn in code; no outside images.
   Looks aimed for (refs): dusk harbours of Whistler and Grimshaw (one warm lamp against a cold sky, wet stone
   that mirrors the sky); Turner/Aivazovsky ships (a pale ship catching the last light, its reflection broken
   into ripples); Hammershoi interiors (one window, dust in the beam); arctic photos of ships beset in pack ice
   (pressure ridges, low pink sun, blue shadows); Piranesi's prison vaults (stairs and arches into the dark);
   Moebius/Breath of the Wild concept skies (big clean silhouettes, layered haze). */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC, TILE = X.TILE;
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, floor = Math.floor, abs = Math.abs, pow = Math.pow;
var lin = X.lin, rad = X.rad, vgrad = X.vgrad, glow = X.glow, glowE = X.glowE, poly = X.poly, ell = X.ell, circ = X.circ, shade = X.shade, rgba = X.rgba, mix = X.mix, RNG = X.RNG;
var C = X.C, fillS = X.fillS, shadowE = X.shadowE, OUT = X.OUT;

/* =============================================================== painting helpers */
function U(W, H) { return min(W, H) / 400; }
function wide(W, H) { return W > H * 1.2; }
function stars(c, R, n, W, h, col, y0) { c.fillStyle = col || '#e6ecf8'; y0 = y0 || 0; for (var i = 0; i < n; i++) { var y = y0 + pow(R(), 1.4) * h; c.globalAlpha = (0.2 + R() * 0.7) * (1 - (y - y0) / h * 0.7); var s = R() < 0.08 ? 1.7 : 0.9; c.fillRect(R() * W, y, s, s); } c.globalAlpha = 1; }
/* long soft cloud banks made of soft blobs: a dark body, a lit rim on the side of the light */
function blob(c, x, y, rx, ry, col, a) { if (rx < 0.5 || ry < 0.5) return; c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rad(c, 0, 0, 0, rx, [[0, rgba(col, a)], [0.55, rgba(col, a * 0.75)], [1, rgba(col, 0)]]); c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); }
function cloudBank(c, R, W, y0, y1, n, u, body, rim, rimUp, ba, ra) {
  ba = ba == null ? 0.8 : ba; ra = ra == null ? 0.6 : ra;
  for (var i = 0; i < n; i++) { var cx = R() * W * 1.2 - W * 0.1, cy = y0 + R() * (y1 - y0), cw = (90 + R() * 220) * u, ch = (5 + R() * 8) * u, m = 7 + floor(R() * 5);
    for (var k = 0; k < m; k++) { var f = k / (m - 1) - 0.5, ex = cx + f * cw + (R() - 0.5) * 12 * u, ey = cy + (R() - 0.5) * ch * 0.6 - (1 - abs(f) * 2) * ch * 0.5, rx = cw * (0.1 + R() * 0.1) * (1.2 - abs(f)), ry = ch * (0.9 + R() * 0.7) * (1.2 - abs(f));
      blob(c, ex, ey, rx, ry, body, ba);
      blob(c, ex + rx * 0.08, ey + (rimUp ? -ry * 0.5 : ry * 0.5), rx * 0.75, ry * 0.5, rim, ra); } }
}
/* sky light shafts fanning from a point (additive) */
function rays(c, x, y, a0, a1, n, len, col, a, R) {
  var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
  for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * (i + R() * 0.6) / n, w = 0.02 + R() * 0.05, L = len * (0.6 + R() * 0.5);
    c.fillStyle = rad(c, x, y, 0, L, [[0, rgba(col, a * (0.5 + R() * 0.5))], [1, rgba(col, 0)]]);
    poly(c, [x, y, x + cos(a - w) * L, y + sin(a - w) * L, x + cos(a + w) * L, y + sin(a + w) * L]); c.fill(); }
  c.globalCompositeOperation = op;
}
function fogBand(c, W, y, h, col, a) { c.fillStyle = lin(c, 0, y - h, 0, y + h, [[0, rgba(col, 0)], [0.5, rgba(col, a)], [1, rgba(col, 0)]]); c.fillRect(0, y - h, W, h * 2); }
function vig(c, W, H, a) { X.vignette(c, W, H, a); }
/* paper grain: breaks up flat gradients so big skies read as painted, not banded */
var GRAIN = null;
function grain(c, W, H, a) {
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 96; var gc = GRAIN.getContext('2d'), id = gc.createImageData(96, 96), R = RNG(77);
    for (var i = 0; i < id.data.length; i += 4) { var v = 110 + R() * 40; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); }
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(GRAIN, 'repeat'); c.fillRect(0, 0, W, H); c.restore();
}
/* water: gradient, a mirror of what is above the line (broken into ripples), glints */
function mirror(c, W, H, hz, y1, dpr, a, wob, u) {
  var cv = c.canvas, rows = Math.ceil((y1 - hz) / (1.5 * u));
  c.save(); c.globalAlpha = a;
  for (var i = 0; i < rows; i++) { var y = hz + i * 1.5 * u, d = y - hz, sy = hz - d * 1.05 - 1, sh = 1.6 * u; if (sy < 0) break;
    var ox = sin(i * 0.9) * wob * u * (0.3 + d / (y1 - hz)) + sin(i * 0.37 + 1) * wob * 0.5 * u;
    c.globalAlpha = a * (1 - d / (y1 - hz) * 0.75);
    try { c.drawImage(cv, 0, sy * dpr, W * dpr, sh * dpr, ox, y, W, sh); } catch (e) {} }
  c.restore();
}
function ripples(c, W, y0, y1, R, u, n, col) { c.strokeStyle = col; c.lineWidth = max(0.7, 0.8 * u); for (var i = 0; i < n; i++) { var f = pow(R(), 1.3), y = y0 + f * (y1 - y0), x = R() * W, w = (6 + R() * 26) * u * (0.4 + f); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); } }
/* a floor in perspective (rows taller toward the viewer, seams to a vanishing point) */
function floorPersp(c, W, H, y0, cols, seam, nRows, nCols, vx, hl) {
  vgrad(c, W, H, y0, H, cols); c.strokeStyle = seam; c.lineWidth = 1; vx = vx == null ? W / 2 : vx;
  for (var k = 1; k <= nRows; k++) { var y = y0 + (H - y0) * pow(k / nRows, 1.7); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); if (hl) { c.strokeStyle = hl; c.beginPath(); c.moveTo(0, y + 1); c.lineTo(W, y + 1); c.stroke(); c.strokeStyle = seam; } }
  for (k = -nCols; k <= nCols; k++) { var bx = vx + k * W * 1.4 / nCols; c.beginPath(); c.moveTo(vx + (bx - vx) * 0.12, y0); c.lineTo(bx, H); c.stroke(); }
}
/* animated helpers for dyn() */
function motes(g, W, H, t, n, col, y0, y1, sp, sz, seed) { var R = RNG(seed || 5); g.fillStyle = col; for (var i = 0; i < n; i++) { var bx = R() * W, by = R(), v = 0.3 + R(); var y = y1 - ((by * (y1 - y0) + t * sp * v * 20) % (y1 - y0)), x = bx + sin(t * 0.7 + i) * 8; g.globalAlpha = 0.25 + 0.5 * abs(sin(t + i)); g.fillRect(x, y, sz, sz); } g.globalAlpha = 1; }
function fallers(g, W, H, t, n, col, sp, sz, seed, drift, y0) { var R = RNG(seed || 9); y0 = y0 || 0; g.fillStyle = col; for (var i = 0; i < n; i++) { var bx = R() * W, v = 0.4 + R(), y = y0 + (R() * (H - y0) + t * sp * v * 30) % (H - y0), x = ((bx + sin(t * 0.6 + i) * 10 + (drift || 0) * (y + t * 30 * v)) % W + W) % W; g.globalAlpha = 0.3 + 0.5 * R(); g.fillRect(x, y, sz * v, sz * v); } g.globalAlpha = 1; }
function birds(g, t, W, H, u, n, y, col, seed) { var R = RNG(seed || 3); g.strokeStyle = col; g.lineWidth = 1.1 * u; for (var i = 0; i < n; i++) { var sp = 8 + R() * 10, bx = ((R() * W + t * sp * u) % (W * 1.2)) - W * 0.1, by = y + R() * H * 0.12 + sin(t * 0.7 + i) * 6 * u, f = sin(t * (5 + R() * 2) + i) * 3 * u, s = (0.7 + R() * 0.6) * u;
  g.beginPath(); g.moveTo(bx - 6 * s, by + f); g.quadraticCurveTo(bx - 3 * s, by - 2 * s, bx, by); g.quadraticCurveTo(bx + 3 * s, by - 2 * s, bx + 6 * s, by + f); g.stroke(); } }
function addGlow(g, fn) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; fn(); g.globalCompositeOperation = op; }
function shimmer(g, W, y0, y1, t, u, n, col, sp) { g.strokeStyle = col; g.lineWidth = max(0.8, u); for (var i = 0; i < n; i++) { var f = ((i * 0.618) % 1), y = y0 + pow(f, 1.3) * (y1 - y0), x = ((i * 97.3 + t * (sp || 10) * (i % 2 ? 1 : -1) * (0.5 + f)) % W + W) % W, w = (8 + (i % 5) * 6) * u * (0.4 + f); g.globalAlpha = 0.3 + 0.4 * abs(sin(t * 1.3 + i)); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); } g.globalAlpha = 1; }

/* ---------- a tall white ship, side view. x = bow-stern centre, wl = waterline, s = size (hull length) ---------- */
function whiteShip(c, x, wl, s, R, o) {
  o = o || {}; var hl = s, hh = s * 0.11, lit = o.lit || '#ffd6a8', side = o.side || 1, i, k;
  var bow = x - hl / 2 * side, stern = x + hl / 2 * side;
  /* hull */
  c.beginPath(); c.moveTo(bow - side * hl * 0.06, wl - hh * 1.15); c.quadraticCurveTo(bow + side * hl * 0.02, wl - hh * 0.1, bow + side * hl * 0.12, wl);
  c.lineTo(stern - side * hl * 0.04, wl); c.lineTo(stern + side * hl * 0.01, wl - hh * 1.35); c.lineTo(bow - side * hl * 0.06, wl - hh * 1.15); c.closePath();
  c.fillStyle = lin(c, 0, wl - hh * 1.35, 0, wl, [[0, o.hullTop || '#eef0f2'], [0.55, o.hull || '#c9ced6'], [1, o.hullBot || '#6c7484']]); c.fill();
  c.fillStyle = 'rgba(40,46,60,0.55)'; c.fillRect(min(bow, stern), wl - hh * 0.62, hl, hh * 0.16); /* gun stripe */
  c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(min(bow, stern) + hl * 0.08, wl - hh * 1.2, hl * 0.86, max(0.8, hh * 0.06));
  for (i = 0; i < 9; i++) { c.fillStyle = 'rgba(30,34,46,0.8)'; c.fillRect(x - hl * 0.36 + i * hl * 0.085, wl - hh * 0.58, hh * 0.13, hh * 0.09); }
  c.fillStyle = rgba(lit, 0.35); c.fillRect(min(bow, stern) + hl * 0.1, wl - hh * 1.32, hl * 0.8, max(0.6, hh * 0.05));
  /* bowsprit */
  c.strokeStyle = o.spar || '#8a8f9a'; c.lineWidth = max(1, hh * 0.09); c.beginPath(); c.moveTo(bow, wl - hh * 1.1); c.lineTo(bow - side * hl * 0.22, wl - hh * 2.2); c.stroke();
  /* masts and sails */
  var ms = o.masts || [[-0.27, 3.9], [0.02, 4.6], [0.28, 3.6]], top = [];
  for (i = 0; i < ms.length; i++) { var mx = x + ms[i][0] * hl * side, mh = ms[i][1] * hh * 2.2; top.push([mx, wl - hh - mh]);
    c.strokeStyle = o.mast || '#9aa0aa'; c.lineWidth = max(1, hh * 0.12); c.beginPath(); c.moveTo(mx, wl - hh); c.lineTo(mx, wl - hh - mh); c.stroke();
    var SL = [[0.34, 0.27, 0.16], [0.64, 0.27, 0.13], [0.9, 0.22, 0.095]], nS = 3;
    for (k = 0; k < nS; k++) { var sw = hl * SL[k][2] * (ms[i][1] / 4.4) * (o.sw || 1), sy0 = wl - hh - mh * SL[k][0], sd = mh * SL[k][1] * 0.92;
      if (o.furl && k < o.furl) { c.strokeStyle = o.spar || '#8a8f9a'; c.lineWidth = max(1, hh * 0.07); c.beginPath(); c.moveTo(mx - sw * 1.05, sy0); c.lineTo(mx + sw * 1.05, sy0); c.stroke(); c.fillStyle = o.sailDark || '#a9acb6'; ell(c, mx, sy0 + hh * 0.1, sw * 0.9, hh * 0.1); c.fill(); c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, mx - sw * 0.1, sy0 + hh * 0.06, sw * 0.7, hh * 0.04); c.fill(); continue; }
      var bel = (o.bel == null ? 0.18 : o.bel) * sw;
      var tw = sw * 0.86; c.beginPath(); c.moveTo(mx - tw, sy0); c.lineTo(mx + tw, sy0); c.quadraticCurveTo(mx + sw + bel * 0.4, sy0 + sd * 0.5, mx + sw * 0.98, sy0 + sd); c.quadraticCurveTo(mx, sy0 + sd - sd * 0.12, mx - sw * 0.98, sy0 + sd); c.quadraticCurveTo(mx - sw - bel * 0.4, sy0 + sd * 0.5, mx - tw, sy0); c.closePath();
      c.fillStyle = lin(c, mx - sw * side, 0, mx + sw * side, 0, [[0, o.sailDark || '#a9acb6'], [0.55, o.sail || '#e4e2de'], [0.9, o.sailLit || '#fff4e6'], [1, o.sailEdge || o.sailLit || '#fff4e6']]); c.fill();
      c.fillStyle = lin(c, 0, sy0, 0, sy0 + sd, [[0, 'rgba(0,0,0,0.22)'], [0.25, 'rgba(0,0,0,0)'], [0.8, 'rgba(0,0,0,0.05)'], [1, 'rgba(0,0,0,0.25)']]); c.fill();
      c.strokeStyle = 'rgba(80,80,90,0.25)'; c.lineWidth = max(0.5, hh * 0.03); for (var q = 1; q < 4; q++) { c.beginPath(); c.moveTo(mx - sw + q * sw / 2, sy0); c.quadraticCurveTo(mx - sw + q * sw / 2 + (q - 2) * bel * 0.2, sy0 + sd * 0.5, mx - sw * 0.94 + q * sw * 0.47, sy0 + sd + bel * 0.4 * (1 - abs(q - 2) / 2)); c.stroke(); } } }
  /* rigging lines */
  c.strokeStyle = o.rig || 'rgba(60,64,76,0.6)'; c.lineWidth = max(0.5, hh * 0.035);
  for (i = 0; i < top.length; i++) { c.beginPath(); c.moveTo(top[i][0], top[i][1]); c.lineTo(top[i][0] - hl * 0.1, wl - hh); c.moveTo(top[i][0], top[i][1]); c.lineTo(top[i][0] + hl * 0.1, wl - hh); c.stroke();
    if (i) { c.beginPath(); c.moveTo(top[i - 1][0], top[i - 1][1]); c.lineTo(top[i][0], top[i][1] + hh * 2); c.stroke(); } }
  c.beginPath(); c.moveTo(top[0][0], top[0][1]); c.lineTo(bow - side * hl * 0.22, wl - hh * 2.2); c.stroke();
  /* pennant */
  c.fillStyle = o.flag || '#f4f4f0'; var ft = top[1]; poly(c, [ft[0], ft[1], ft[0] + side * hh * 2.6, ft[1] + hh * 0.3, ft[0], ft[1] + hh * 0.6]); c.fill();
  return { top: top, bow: [bow, wl - hh], stern: [stern, wl - hh * 1.3] };
}
/* a row of tenement silhouettes with lit windows; returns window lights */
function tenements(c, R, x0, x1, base, hMin, hMax, u, col, winCol, winP, roofCol) {
  var x = x0, lights = [];
  while (x < x1) { var bw = (16 + R() * 26) * u, bh = hMin + R() * (hMax - hMin), top = base - bh;
    c.fillStyle = col; c.fillRect(x, top, bw + 0.5, bh + 2);
    var rf = R(); c.fillStyle = roofCol || col;
    if (rf < 0.45) { poly(c, [x - 1.5 * u, top, x + bw + 1.5 * u, top, x + bw * 0.5, top - bw * 0.42]); c.fill(); }
    else if (rf < 0.7) { c.fillRect(x + bw * 0.6, top - 9 * u, 4 * u, 9 * u); }
    var cols = max(1, floor(bw / (7 * u))), rows = max(1, floor((bh - 6 * u) / (9 * u)));
    for (var r = 0; r < rows; r++) for (var k = 0; k < cols; k++) { if (R() > winP) continue; var wx = x + (k + 0.5) * bw / cols - 1.3 * u, wy = top + 5 * u + r * 9 * u; if (wy > base - 5 * u) continue;
      c.fillStyle = winCol; c.fillRect(wx, wy, 2.6 * u, 3.6 * u); lights.push([wx + 1.3 * u, wy + 1.8 * u]); }
    x += bw;
  }
  return lights;
}
function lampPost(c, x, yb, h, u, glowCol, dark) {
  c.fillStyle = dark || '#15161c'; c.fillRect(x - 1.4 * u, yb - h, 2.8 * u, h); c.fillRect(x - 4 * u, yb - 3 * u, 8 * u, 3 * u);
  c.fillRect(x - 5 * u, yb - h - 1.5 * u, 10 * u, 2 * u); poly(c, [x - 4.5 * u, yb - h - 12 * u, x + 4.5 * u, yb - h - 12 * u, x, yb - h - 16 * u]); c.fill();
  c.fillStyle = glowCol; c.fillRect(x - 3 * u, yb - h - 11 * u, 6 * u, 9 * u); c.fillStyle = dark || '#15161c'; c.fillRect(x - 0.5 * u, yb - h - 11 * u, 1 * u, 9 * u);
  return [x, yb - h - 6.5 * u];
}

/* =============================================================== HARBOURDUSK: Saltgate harbour steps at dusk, a white ship in the bay */
BG.harbourdusk = {
  st: function (c, W, H, R, dpr) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.5 : 0.47), yq = H * (wd ? 0.66 : 0.64), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#141933'], [0.3, '#2c2b52'], [0.58, '#6a4566'], [0.8, '#c9685a'], [0.93, '#f0a062'], [1, '#ffd08a']]);
    stars(c, R, 70, W, hz * 0.35, '#e8ecff');
    var sx = W * 0.7, sy = hz + 2 * u;
    glow(c, sx, sy, 260 * u, '#ff9a58', 0.4); glow(c, sx, sy, 90 * u, '#ffd9a0', 0.55); glow(c, sx, sy - 4 * u, 22 * u, '#fff2d0', 0.9);
    cloudBank(c, R, W, hz * 0.12, hz * 0.55, 6, u, 'rgba(58,44,80,0.7)', 'rgba(255,150,120,0.28)');
    cloudBank(c, R, W, hz * 0.55, hz * 0.85, 7, u, 'rgba(110,62,86,0.55)', 'rgba(255,190,130,0.45)');
    rays(c, sx, sy, -PI * 0.92, -PI * 0.12, 9, H * 0.7, '#ffc890', 0.09, R);
    /* far shore: low hills and the lighthouse on the breakwater head */
    c.fillStyle = '#3c2a44'; c.beginPath(); c.moveTo(0, hz); for (var x = 0; x <= W * 0.45; x += 6 * u) c.lineTo(x, hz - (10 + 6 * sin(x / (30 * u)) + 4 * sin(x / (9 * u))) * u * (1 - x / (W * 0.5))); c.lineTo(W * 0.5, hz); c.fill();
    c.fillStyle = '#2a1e34'; c.fillRect(0, hz - 3 * u, W * 0.32, 3 * u);
    var lhx = W * 0.3, lhy = hz - 3 * u; poly(c, [lhx - 4 * u, lhy, lhx + 4 * u, lhy, lhx + 2.5 * u, lhy - 30 * u, lhx - 2.5 * u, lhy - 30 * u]); c.fillStyle = '#2e2236'; c.fill();
    c.fillStyle = 'rgba(255,220,180,0.25)'; c.fillRect(lhx - 4 * u, lhy - 14 * u, 8 * u, 3 * u); c.fillStyle = '#20182a'; c.fillRect(lhx - 4 * u, lhy - 34 * u, 8 * u, 4 * u);
    /* sea */
    vgrad(c, W, H, hz, yq, [[0, '#e09a70'], [0.08, '#9a5a66'], [0.4, '#3e3450'], [1, '#161a2c']]);
    /* the white ship at anchor, catching the last light */
    var shx = W * (wd ? 0.6 : 0.56), shs = min(W * (wd ? 0.3 : 0.56), H * 0.3);
    var ship = whiteShip(c, shx, hz + 6 * u, shs, R, { side: -1, lit: '#ffcf9a', hullTop: '#f6eee6', hull: '#c8bcc4', hullBot: '#4a4660', sailLit: '#ffd9b0', sailEdge: '#fff0d8', sail: '#c4b4c0', sailDark: '#7a6c88', bel: 0.12, mast: '#b8b0b8', spar: '#8c8494', rig: 'rgba(70,60,84,0.55)' });
    mirror(c, W, H, hz + 6 * u, yq, dpr, 0.42, 3.5, u);
    /* sun path on the water */
    for (i = 0; i < 40; i++) { var f = i / 40, my = hz + 8 * u + f * (yq - hz - 10 * u), mw = (6 + f * 60) * u * (0.6 + R() * 0.8); c.fillStyle = 'rgba(255,200,140,' + (0.42 - f * 0.34) + ')'; c.fillRect(sx - mw / 2 + (R() - 0.5) * 30 * u * f, my, mw, max(1, 0.9 * u)); }
    ripples(c, W, hz + 4 * u, yq, R, u, 90, 'rgba(255,220,200,0.07)');
    fogBand(c, W, hz + 2 * u, 10 * u, '#f0b090', 0.18);
    /* right: the Saltgate tenements step down to the water */
    var cityL = tenements(c, R, W * (wd ? 0.8 : 0.74), W + 20 * u, yq - 6 * u, 40 * u, 120 * u, u, '#1c1626', '#ffcf80', 0.32, '#241c30');
    /* left: an old quay wall with a moored fishing boat */
    c.fillStyle = '#211a28'; poly(c, [0, yq - 26 * u, W * 0.2, yq - 8 * u, W * 0.2, yq + 4 * u, 0, yq + 4 * u]); c.fill();
    c.fillStyle = 'rgba(255,190,140,0.25)'; poly(c, [0, yq - 26 * u, W * 0.2, yq - 8 * u, W * 0.2, yq - 7 * u, 0, yq - 25 * u]); c.fill();
    var bx = W * 0.12, by = yq - 4 * u; c.fillStyle = '#18121e'; c.beginPath(); c.moveTo(bx - 26 * u, by - 7 * u); c.quadraticCurveTo(bx - 20 * u, by + 3 * u, bx, by + 3 * u); c.quadraticCurveTo(bx + 22 * u, by + 2 * u, bx + 28 * u, by - 9 * u); c.closePath(); c.fill();
    c.strokeStyle = '#18121e'; c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(bx - 2 * u, by - 4 * u); c.lineTo(bx - 4 * u, by - 46 * u); c.stroke(); c.lineWidth = 0.7 * u; c.beginPath(); c.moveTo(bx - 4 * u, by - 46 * u); c.lineTo(bx + 26 * u, by - 8 * u); c.moveTo(bx - 4 * u, by - 46 * u); c.lineTo(bx - 24 * u, by - 6 * u); c.stroke();
    /* the harbour steps: wide wet treads going down into the water, seen from the top */
    var n = 13, cx = W * 0.5, lights = [];
    for (i = 0; i < n; i++) { var f0 = i / n, f1 = (i + 1) / n, y0 = yq + pow(f0, 1.6) * (H - yq), y1 = yq + pow(f1, 1.6) * (H - yq), w0 = W * (0.42 + f0 * 0.75), w1 = W * (0.42 + f1 * 0.75);
      c.fillStyle = lin(c, 0, y0, 0, y1, [[0, mix('#4a3e4e', '#6a5458', f0)], [1, mix('#2e2834', '#40343c', f0)]]); poly(c, [cx - w0 / 2, y0, cx + w0 / 2, y0, cx + w1 / 2, y1, cx - w1 / 2, y1]); c.fill();
      c.fillStyle = 'rgba(255,196,150,' + (0.22 + 0.2 * (1 - f0)) + ')'; c.fillRect(cx - w0 / 2, y0, w0, max(1, (1 + f0 * 1.5) * u)); /* lit nosing */
      c.fillStyle = 'rgba(10,8,14,0.35)'; c.fillRect(cx - w1 / 2, y1 - max(1, (1 + f1 * 2) * u), w1, max(1, (1 + f1 * 2) * u)); }
    /* block joints, staggered per tread */
    for (i = 0; i < n; i++) { var g0 = i / n, g1 = (i + 1) / n, ya = yq + pow(g0, 1.6) * (H - yq), yb2 = yq + pow(g1, 1.6) * (H - yq), wa = W * (0.42 + g0 * 0.75), nb = 5 + (i % 2);
      c.strokeStyle = 'rgba(15,10,20,0.4)'; c.lineWidth = max(0.6, (0.5 + g0) * u);
      for (k = 1; k < nb; k++) { var fx = (k + (i % 2) * 0.5) / nb; if (fx >= 1) continue; c.beginPath(); c.moveTo(cx - wa / 2 + wa * fx, ya + 1); c.lineTo(cx - W * (0.42 + g1 * 0.75) / 2 + W * (0.42 + g1 * 0.75) * fx, yb2 - 1); c.stroke(); } }
    /* green weed on the wet low steps */
    for (i = 0; i < 30; i++) { var wy = yq + pow(R(), 2.5) * (H - yq) * 0.3, wf = (wy - yq) / (H - yq); c.fillStyle = 'rgba(70,90,60,' + (0.25 + R() * 0.25) + ')'; ell(c, cx + (R() - 0.5) * W * (0.42 + wf * 0.75), wy, (4 + R() * 12) * u, (0.8 + R()) * u); c.fill(); }
    /* stone blocks and wet sheen on the steps */
    for (i = 0; i < 70; i++) { var ry = yq + pow(R(), 1.2) * (H - yq), rf = (ry - yq) / (H - yq), rw = W * (0.42 + rf * 0.75); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(cx - rw / 2 + R() * rw, ry, max(1, 0.8 * u), (4 + rf * 10) * u * 0.5); }
    c.fillStyle = lin(c, sx, 0, cx, 0, [[0, 'rgba(255,170,120,0.18)'], [1, 'rgba(255,170,120,0)']]); poly(c, [cx - W * 0.21, yq, cx + W * 0.21, yq, cx + W * 0.6, H, cx - W * 0.6, H]); c.fill();
    for (i = 0; i < 16; i++) { var py = yq + pow(R(), 0.8) * (H - yq), pf = (py - yq) / (H - yq); c.fillStyle = 'rgba(255,200,170,' + (0.06 + R() * 0.1) + ')'; ell(c, cx + (R() - 0.5) * W * (0.4 + pf * 0.6), py, (10 + R() * 40) * u * (0.5 + pf), (0.8 + R() * 2) * u * (0.5 + pf)); c.fill(); }
    /* water lapping the lowest steps */
    c.fillStyle = 'rgba(40,40,70,0.55)'; c.fillRect(0, yq - 2 * u, W, 5 * u); c.fillStyle = 'rgba(255,220,190,0.35)'; c.fillRect(cx - W * 0.21, yq + 3 * u, W * 0.42, max(1, 0.8 * u));
    /* side parapets with bollards and lamps */
    [-1, 1].forEach(function (sd) {
      var xa = cx + sd * W * 0.21, xb = cx + sd * W * 0.6;
      var xe = sd < 0 ? 0 : W; c.fillStyle = lin(c, 0, yq, 0, H, [[0, '#3a2e3a'], [1, '#2a222c']]); poly(c, [xa, yq - 8 * u, xe, yq - 8 * u, xe, H, xb, H]); c.fill();
      c.strokeStyle = 'rgba(10,6,14,0.35)'; c.lineWidth = max(0.6, 0.8 * u); for (k = 1; k < 8; k++) { var ry2 = yq - 8 * u + (H - yq + 8 * u) * pow(k / 8, 1.5); c.beginPath(); c.moveTo(xa + (xb - xa) * ((ry2 - yq) / (H - yq)), ry2); c.lineTo(xe, ry2); c.stroke(); }
      c.fillStyle = 'rgba(255,180,140,0.06)'; poly(c, [xa, yq - 8 * u, xe, yq - 8 * u, xe, H, xb, H]); c.fill();
      c.fillStyle = '#251d2a'; poly(c, [xa, yq - 6 * u, xb, H - 40 * u, xb, H, xa, yq + 2 * u]); c.fill();
      c.fillStyle = '#5a4650'; poly(c, [xa, yq - 8 * u, xb, H - 44 * u, xb, H - 38 * u, xa, yq - 5 * u]); c.fill();
      c.fillStyle = 'rgba(255,200,160,0.35)'; poly(c, [xa, yq - 8 * u, xb, H - 44 * u, xb, H - 43 * u, xa, yq - 7.6 * u]); c.fill();
      for (k = 0; k < 2; k++) { var f = 0.3 + k * 0.5, px = xa + (xb - xa) * f, py0 = yq - 8 * u + (H - 44 * u - yq + 8 * u) * f, s = 0.7 + f * 1.2;
        c.fillStyle = '#16121a'; ell(c, px, py0, 4 * u * s, 2 * u * s); c.fill(); c.fillRect(px - 3 * u * s, py0 - 9 * u * s, 6 * u * s, 9 * u * s); ell(c, px, py0 - 9 * u * s, 4 * u * s, 2 * u * s); c.fill(); c.fillStyle = 'rgba(255,190,140,0.3)'; c.fillRect(px - 3 * u * s, py0 - 9 * u * s, 1.2 * u * s, 9 * u * s); }
      var lp = lampPost(c, xa + (xb - xa) * 0.12, yq - 8 * u + (H - 44 * u - yq + 8 * u) * 0.12, 60 * u, u, '#ffe2a8', '#141018'); lights.push(lp);
    });
    /* a mooring rope across the near steps */
    c.strokeStyle = '#3a2a24'; c.lineWidth = 2.4 * u; c.beginPath(); c.moveTo(cx - W * 0.52, H - 30 * u); c.quadraticCurveTo(cx - W * 0.2, H - 6 * u, cx + W * 0.05, H + 10 * u); c.stroke();
    grain(c, W, H, 0.12); vig(c, W, H, 0.5);
    return { u: u, hz: hz, yq: yq, sx: sx, sy: sy, lamps: lights, city: cityL.slice(0, 40), ship: ship, lh: [lhx, lhy - 32 * u] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i]; glow(g, l[0], l[1], 70 * u, '#ffb860', 0.3 + 0.05 * sin(t * 7 + i)); glow(g, l[0], l[1], 14 * u, '#fff0c8', 0.8); }
      for (i = 0; i < d.city.length; i += 2) glow(g, d.city[i][0], d.city[i][1], 6 * u, '#ffc070', 0.25 + 0.2 * sin(t * 1.3 + i));
      var s = d.ship; for (i = 0; i < s.top.length; i++) glow(g, s.top[i][0], s.top[i][1] - 2 * u, 7 * u, '#f4f8ff', 0.55 + 0.3 * sin(t * 2 + i));
      glow(g, s.stern[0], s.stern[1], 9 * u, '#fff4e0', 0.7); glow(g, s.bow[0], s.bow[1], 6 * u, '#fff4e0', 0.6);
      var a = t * 0.8, bx = d.lh[0], by = d.lh[1]; glow(g, bx, by, 10 * u, '#fff0c0', 0.9);
      g.fillStyle = rad(g, bx, by, 0, W * 0.6, [[0, 'rgba(255,235,190,0.22)'], [1, 'rgba(255,235,190,0)']]); var w = 0.06, ca = cos(a); if (ca > -0.2) { g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + ca * W * 0.6, by + sin(a) * 30 * u - 6 * u); g.lineTo(bx + ca * W * 0.6, by + sin(a) * 30 * u + 10 * u); g.closePath(); g.fill(); }
    });
    shimmer(g, W, d.hz + 6 * u, d.yq - 4 * u, t, u, 26, 'rgba(255,220,190,0.25)', 9);
    birds(g, t, W, H, u, 5, H * 0.1, 'rgba(30,20,40,0.75)', 11);
    var sw = sin(t * 1.2) * 2 * u; g.fillStyle = 'rgba(255,230,210,0.3)'; g.fillRect(W * 0.29, d.yq + 2 * u + sw * 0.3, W * 0.42, max(1, 0.8 * u));
  }
};

/* =============================================================== WHITESAILS: the Assessor ship's deck, white sails overhead, silver sea */
function bigSail(c, x, y, w, d, u, o) { /* a square sail seen from aft, light coming through it */
  var tw = w * 0.92, i;
  c.save(); c.beginPath(); c.moveTo(x - tw / 2, y); c.lineTo(x + tw / 2, y); c.quadraticCurveTo(x + w * 0.56, y + d * 0.5, x + w / 2, y + d); c.quadraticCurveTo(x, y + d * 0.86, x - w / 2, y + d); c.quadraticCurveTo(x - w * 0.56, y + d * 0.5, x - tw / 2, y); c.closePath();
  c.fillStyle = lin(c, 0, y, 0, y + d, [[0, o.top], [0.5, o.mid], [1, o.bot]]); c.fill(); c.clip();
  c.fillStyle = rad(c, x + w * (o.lx || 0.15), y + d * 0.45, 0, w * 0.7, [[0, rgba(o.glow, 0.55)], [1, rgba(o.glow, 0)]]); c.fillRect(x - w, y, w * 2, d);
  c.strokeStyle = o.seam; c.lineWidth = max(0.6, 0.8 * u); for (i = 1; i < 10; i++) { var f = i / 10, sx = x - tw / 2 + tw * f, ex = x - w / 2 + w * f; c.beginPath(); c.moveTo(sx, y); c.quadraticCurveTo(sx + (f - 0.5) * w * 0.1, y + d * 0.5, ex, y + d * (0.86 + 0.14 * abs(f - 0.5) * 2) - 1); c.stroke(); }
  c.strokeStyle = 'rgba(80,90,110,0.18)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(x - tw / 2, y + d * 0.18); c.quadraticCurveTo(x, y + d * 0.24, x + tw / 2, y + d * 0.18); c.stroke();
  c.fillStyle = 'rgba(40,50,70,0.18)'; c.fillRect(x - w, y, w * 2, d * 0.08);
  c.restore();
  c.strokeStyle = o.yard; c.lineWidth = 4 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - tw / 2 - 10 * u, y); c.lineTo(x + tw / 2 + 10 * u, y); c.stroke(); c.lineCap = 'butt';
}
BG.whitesails = {
  st: function (c, W, H, R, dpr) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.6 : 0.56), dk = H * (wd ? 0.64 : 0.6), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#8ea4bc'], [0.45, '#b8c8d8'], [0.85, '#dde6ee'], [1, '#eef2f4']]);
    var sx = W * 0.32, sy = H * 0.12; glow(c, sx, sy, 300 * u, '#ffffff', 0.5); glow(c, sx, sy, 60 * u, '#ffffff', 0.7);
    cloudBank(c, R, W, H * 0.04, hz * 0.5, 8, u, '#c8d2de', '#ffffff', true, 0.7, 0.7);
    cloudBank(c, R, W, hz * 0.6, hz * 0.95, 6, u, '#d6dee8', '#f6f8fa', true, 0.6, 0.6);
    /* silver sea with a bright path under the sun */
    vgrad(c, W, H, hz, dk + 20 * u, [[0, '#a8b8c8'], [0.3, '#7a8ea4'], [1, '#4e6278']]);
    for (i = 0; i < 30; i++) { var f = i / 30, my = hz + 2 * u + f * (dk - hz), mw = (10 + f * 50) * u * (0.5 + R()); c.fillStyle = 'rgba(255,255,255,' + (0.5 - f * 0.4) + ')'; c.fillRect(sx - mw / 2 + (R() - 0.5) * 40 * u * f, my, mw, max(1, 0.8 * u)); }
    ripples(c, W, hz + 2 * u, dk + 10 * u, R, u, 70, 'rgba(255,255,255,0.12)');
    /* a sister ship far off */
    whiteShip(c, W * 0.86, hz + 1 * u, min(W, H) * 0.12, R, { side: 1, hullTop: '#e6ecf2', hull: '#b8c4d0', hullBot: '#7a8aa0', sail: '#dfe6ee', sailLit: '#f4f8fc', sailDark: '#aab6c6', mast: '#9aa8b8', spar: '#9aa8b8', rig: 'rgba(120,130,150,0.4)' });
    fogBand(c, W, hz, 8 * u, '#ffffff', 0.4);
    /* deck: scrubbed pale planks running to the bow */
    var vx = W * 0.5; vgrad(c, W, H, dk, H, [[0, '#c9c2b4'], [1, '#ece6da']]);
    for (k = -22; k <= 22; k++) { var bx = vx + k * W * 0.075; c.strokeStyle = 'rgba(110,96,80,0.28)'; c.lineWidth = max(0.6, 0.9 * u); c.beginPath(); c.moveTo(vx + (bx - vx) * 0.1, dk); c.lineTo(bx, H); c.stroke(); }
    for (i = 0; i < 60; i++) { var by = dk + pow(R(), 0.7) * (H - dk), bf = (by - dk) / (H - dk), bxx = vx + (R() - 0.5) * W * (0.2 + bf * 1.6); c.fillStyle = 'rgba(110,96,80,0.25)'; c.fillRect(bxx, by, max(1, 1.2 * u * (0.3 + bf)), max(1, 0.6 * u)); }
    c.fillStyle = 'rgba(255,255,255,0.18)'; poly(c, [W * 0.35, dk, W * 0.6, dk, W * 0.85, H, W * 0.05, H]); c.fill();
    /* shadows of the sails and mast thrown across the deck by the high sun */
    c.fillStyle = 'rgba(70,80,110,0.16)'; poly(c, [W * 0.38, dk + (H - dk) * 0.08, W * 0.95, dk + (H - dk) * 0.12, W * 1.1, dk + (H - dk) * 0.55, W * 0.45, dk + (H - dk) * 0.5]); c.fill();
    poly(c, [W * 0.52, dk + 2 * u, W * 0.56, dk + 2 * u, W * 0.95, H, W * 0.86, H]); c.fill();
    /* brass deck seams of the Assessors: a measuring line down the middle */
    c.strokeStyle = 'rgba(190,150,70,0.7)'; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(vx, dk); c.lineTo(vx, H); c.stroke();
    for (i = 1; i < 9; i++) { var ty = dk + (H - dk) * pow(i / 9, 1.5), tw = (4 + 18 * pow(i / 9, 1.5)) * u; c.beginPath(); c.moveTo(vx - tw, ty); c.lineTo(vx + tw, ty); c.stroke(); }
    /* bulwarks: white painted rails converging to the bow */
    [-1, 1].forEach(function (sd) {
      var xn = vx + sd * W * 0.16, xf = sd < 0 ? -W * 0.05 : W * 1.05;
      c.fillStyle = lin(c, 0, hz, 0, H * 0.72, [[0, '#7a8ea4'], [1, '#4a5e74']]); poly(c, [xn, hz, xn, dk - 22 * u, xf, H * 0.7, xf, hz]); c.fill();
      c.fillStyle = lin(c, xn, 0, xf, 0, [[0, '#dfe2e6'], [1, '#f2f3f4']]); poly(c, [xn, dk - 22 * u, xf, H * 0.7, xf, H * 1.02, xn, dk + 1 * u]); c.fill();
      c.fillStyle = 'rgba(80,96,120,0.22)'; poly(c, [xn, dk - 10 * u, xf, H * 0.8, xf, H * 1.02, xn, dk + 1 * u]); c.fill();
      c.fillStyle = '#b89a5a'; poly(c, [xn, dk - 24 * u, xf, H * 0.68, xf, H * 0.705, xn, dk - 22 * u]); c.fill();
      for (k = 0; k < 7; k++) { var f = k / 6, px = xn + (xf - xn) * f, p0 = dk - 22 * u + (H * 0.7 - dk + 22 * u) * f, p1 = dk + (H * 1.02 - dk) * f; c.fillStyle = 'rgba(120,130,150,0.35)'; c.fillRect(px - (0.8 + f * 2) * u, p0, (1.6 + f * 4) * u, p1 - p0); }
    });
    /* mainmast with two white sails filling the sky */
    var mx = vx, sw = min(W * 0.88, H * 0.62);
    c.strokeStyle = 'rgba(90,100,120,0.55)'; c.lineWidth = 1 * u; for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(mx, H * 0.02); c.lineTo(mx - W * (0.2 + i * 0.05), dk - 20 * u); c.moveTo(mx, H * 0.02); c.lineTo(mx + W * (0.2 + i * 0.05), dk - 20 * u); c.stroke(); }
    c.fillStyle = lin(c, mx - 7 * u, 0, mx + 7 * u, 0, [[0, '#f4f2ec'], [0.5, '#cfc8bc'], [1, '#8a8478']]); c.fillRect(mx - 7 * u, -5, 14 * u, dk + 30 * u);
    for (i = 1; i < 6; i++) { c.fillStyle = '#b89a5a'; c.fillRect(mx - 8 * u, i * dk / 6, 16 * u, 2 * u); }
    var so = { top: '#e6e9ee', mid: '#f6f6f4', bot: '#d4d8de', glow: '#ffffff', seam: 'rgba(120,130,150,0.22)', yard: '#a89a80', lx: -0.15 };
    bigSail(c, mx, H * (wd ? -0.04 : 0.02), sw * 0.62, H * (wd ? 0.2 : 0.17), u, so);
    bigSail(c, mx, H * (wd ? 0.2 : 0.21), sw, H * (wd ? 0.27 : 0.24), u, so);
    /* the Assessors' white weight hanging from the yard on a chain, a red cord on it */
    var wx = mx + sw * 0.32, wy0 = H * (wd ? 0.2 : 0.21), wy = H * (wd ? 0.62 : 0.6);
    c.strokeStyle = '#8a8270'; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(wx, wy0); c.lineTo(wx, wy - 14 * u); c.stroke();
    /* coils and a capstan near the viewer */
    var cx = W * 0.18, cy = H * 0.84; c.fillStyle = 'rgba(80,70,60,0.3)'; ell(c, cx, cy + 4 * u, 34 * u, 11 * u); c.fill();
    for (i = 0; i < 6; i++) { c.strokeStyle = i % 2 ? '#f0ece2' : '#cfc8b8'; c.lineWidth = 3 * u; ell(c, cx, cy - i * 2.6 * u, (30 - i * 4.5) * u, (10 - i * 1.4) * u); c.stroke(); }
    var px = W * 0.8, py = H * 0.86; c.fillStyle = 'rgba(80,70,60,0.3)'; ell(c, px, py + 3 * u, 26 * u, 8 * u); c.fill();
    c.fillStyle = lin(c, px - 15 * u, 0, px + 15 * u, 0, [[0, '#f4f0e8'], [0.5, '#d0c8b8'], [1, '#9a9282']]); c.fillRect(px - 15 * u, py - 32 * u, 30 * u, 32 * u); c.fillStyle = '#e8e2d6'; ell(c, px, py - 32 * u, 15 * u, 5 * u); c.fill(); c.fillStyle = '#b89a5a'; ell(c, px, py - 32 * u, 8 * u, 2.6 * u); c.fill();
    c.fillStyle = '#b89a5a'; c.fillRect(px - 16 * u, py - 22 * u, 32 * u, 2.5 * u);
    grain(c, W, H, 0.1); vig(c, W, H, 0.28);
    return { u: u, hz: hz, dk: dk, w: [wx, wy], sx: sx };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, sw = sin(t * 0.9) * 0.08, wx = d.w[0], wy = d.w[1];
    /* the hanging weight swings a little with the roll */
    g.save(); g.translate(wx, wy - 14 * u); g.rotate(sw); g.scale(1.7, 1.7);
    g.fillStyle = 'rgba(40,50,70,0.2)'; ell(g, 3 * u, 18 * u, 10 * u, 3 * u); g.fill();
    g.beginPath(); g.moveTo(-9 * u, 14 * u); g.lineTo(-7 * u, 2 * u); g.quadraticCurveTo(0, -3 * u, 7 * u, 2 * u); g.lineTo(9 * u, 14 * u); g.closePath();
    g.fillStyle = lin(g, -9 * u, 0, 9 * u, 0, [[0, '#ffffff'], [0.5, '#e6e4de'], [1, '#a8a49a']]); g.fill();
    g.fillStyle = '#b02828'; g.fillRect(-8 * u, 7 * u, 16 * u, 1.6 * u); g.restore();
    shimmer(g, W, d.hz + 2 * u, d.dk, t, u, 18, 'rgba(255,255,255,0.4)', 12);
    birds(g, t, W, H, u, 4, H * 0.05, 'rgba(60,70,90,0.7)', 5);
    fallers(g, W, H * 0.6, t, 14, 'rgba(255,255,255,0.7)', 3, 1.5 * u, 31, 0.4);
  }
};

/* =============================================================== COUNTINGROOM: the Hall counting room, ledger walls, green lamps, a big brass scale */
/* simple one-point room projection: x = vx + X*S/z, y = vy + Y*S/z */
function room(W, H, vyF) { var S = max(W, H) * 0.5, vx = W / 2, vy = H * vyF; return { S: S, vx: vx, vy: vy, p: function (X, Y, z) { return [vx + X * S / z, vy + Y * S / z]; } }; }
function quad(c, a, b, d, e) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); }
BG.countingroom = {
  st: function (c, W, H, R) {
    var u = U(W, H), Rm = room(W, H, 0.4), P = Rm.p, zb = 4.6, Yf = 1.15, Yc = -1.7, i, k, z, j;
    /* back wall, ceiling, floor, side walls */
    c.fillStyle = '#1a120e'; c.fillRect(0, 0, W, H);
    quad(c, P(-1, Yc, 1), P(1, Yc, 1), P(1, Yc, zb), P(-1, Yc, zb)); c.fillStyle = lin(c, 0, 0, 0, P(0, Yc, zb)[1], [[0, '#140c0a'], [1, '#2a1c14']]); c.fill();
    quad(c, P(-1, Yf, zb), P(1, Yf, zb), P(1, Yf, 1), P(-1, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#3a2418'], [1, '#5a3622']]); c.fill();
    var bw0 = P(-1, Yc, zb), bw1 = P(1, Yf, zb);
    c.fillStyle = lin(c, 0, bw0[1], 0, bw1[1], [[0, '#2a1d16'], [1, '#3e2a1e']]); c.fillRect(bw0[0], bw0[1], bw1[0] - bw0[0], bw1[1] - bw0[1]);
    /* the tall window in the back wall: cold evening light over the city */
    var w0 = P(-0.34, -1.25, zb), w1 = P(0.34, 0.35, zb), ww = w1[0] - w0[0], wh = w1[1] - w0[1];
    c.save(); c.beginPath(); c.moveTo(w0[0], w1[1]); c.lineTo(w0[0], w0[1] + ww / 2); c.arc(w0[0] + ww / 2, w0[1] + ww / 2, ww / 2, PI, TAU); c.lineTo(w1[0], w1[1]); c.closePath(); c.clip();
    c.fillStyle = lin(c, 0, w0[1], 0, w1[1], [[0, '#5a7090'], [0.6, '#9ab0c4'], [1, '#d8c8b0']]); c.fillRect(w0[0], w0[1], ww, wh);
    c.fillStyle = '#4a5468'; for (i = 0; i < 6; i++) { var tx = w0[0] + R() * ww, th = (0.15 + R() * 0.35) * wh; c.fillRect(tx, w1[1] - th, ww * (0.08 + R() * 0.12), th); }
    c.fillStyle = '#6a7488'; c.fillRect(w0[0] + ww * 0.62, w1[1] - wh * 0.62, ww * 0.06, wh * 0.62); poly(c, [w0[0] + ww * 0.62, w1[1] - wh * 0.62, w0[0] + ww * 0.68, w1[1] - wh * 0.62, w0[0] + ww * 0.65, w1[1] - wh * 0.74]); c.fill();
    c.restore();
    c.strokeStyle = '#1a100c'; c.lineWidth = max(1.5, ww * 0.03); c.beginPath(); c.moveTo(w0[0] + ww / 2, w0[1]); c.lineTo(w0[0] + ww / 2, w1[1]); for (i = 1; i < 5; i++) { var yy = w0[1] + ww * 0.3 + i * (wh - ww * 0.3) / 5; c.moveTo(w0[0], yy); c.lineTo(w1[0], yy); } c.stroke();
    c.lineWidth = max(2, ww * 0.06); c.beginPath(); c.moveTo(w0[0], w1[1]); c.lineTo(w0[0], w0[1] + ww / 2); c.arc(w0[0] + ww / 2, w0[1] + ww / 2, ww / 2, PI, TAU); c.lineTo(w1[0], w1[1]); c.stroke();
    /* back wall ledger shelves either side of the window */
    function shelfWall(side) { /* side walls lined with ledgers, floor to ceiling */
      var X = side, rows = 9, rh = (Yf - Yc - 0.15) / rows, pal = ['#6a2418', '#7a3a1c', '#3a4a2a', '#2a3a4a', '#5a1a1e', '#8a6a3a', '#4a2a3a', '#7a5a2a'];
      for (k = 0; k < rows; k++) { var yB = Yf - 0.12 - k * rh, yT = yB - rh * 0.86;
        for (z = 1; z < zb;) { var dz = 0.028 + R() * 0.03, z1 = min(zb, z + dz), ht = 0.6 + R() * 0.38, yt = yB - (yB - yT) * ht, col = pal[floor(R() * pal.length)], lean = R() < 0.05;
          if (R() < 0.06) { z = z1 + 0.04; continue; }
          var a = P(X, yB, z), b = P(X, yB, z1), d = P(X, yt, z1), e = P(X, yt, z); quad(c, a, b, d, e);
          var df = (z - 1) / (zb - 1); c.fillStyle = shade(col, -0.25 - df * 0.4); c.fill();
          if (R() < 0.6) { var by = yt + (yB - yt) * (0.15 + R() * 0.2); quad(c, P(X, by, z), P(X, by, z1), P(X, by + 0.02, z1), P(X, by + 0.02, z)); c.fillStyle = rgba('#d8a850', 0.55 - df * 0.4); c.fill(); }
          z = z1; }
        var s0 = P(X, yB, 1), s1 = P(X, yB, zb), s2 = P(X, yB + 0.05, zb), s3 = P(X, yB + 0.05, 1); quad(c, s0, s1, s2, s3); c.fillStyle = '#2a1a10'; c.fill();
        c.strokeStyle = 'rgba(200,150,90,0.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(s0[0], s0[1]); c.lineTo(s1[0], s1[1]); c.stroke(); }
      /* upright posts */
      for (z = 1.2; z < zb; z += 0.7) { quad(c, P(X, Yc, z), P(X, Yc, z + 0.05), P(X, Yf, z + 0.05), P(X, Yf, z)); c.fillStyle = '#24160e'; c.fill(); }
      /* depth shading toward the back */
      quad(c, P(X, Yc, 1), P(X, Yc, zb), P(X, Yf, zb), P(X, Yf, 1)); c.fillStyle = lin(c, P(X, 0, 1)[0], 0, P(X, 0, zb)[0], 0, [[0, 'rgba(10,6,4,0.45)'], [0.4, 'rgba(10,6,4,0.1)'], [1, 'rgba(10,6,4,0.35)']]); c.fill();
    }
    shelfWall(-1); shelfWall(1);
    /* a rolling ladder on the right wall */
    var l0 = P(1, Yc + 0.3, 2.2), l1 = P(1, Yf, 2.6), l2 = P(1, Yc + 0.3, 2.35), l3 = P(1, Yf, 2.78);
    c.strokeStyle = '#6a4424'; c.lineWidth = max(1.5, 2.2 * u); c.beginPath(); c.moveTo(l0[0] - 6 * u, l0[1]); c.lineTo(l1[0] - 10 * u, l1[1]); c.moveTo(l2[0] - 6 * u, l2[1]); c.lineTo(l3[0] - 10 * u, l3[1]); c.stroke();
    c.lineWidth = max(1, 1.2 * u); for (i = 1; i < 14; i++) { var f = i / 14; c.beginPath(); c.moveTo(l0[0] - 6 * u + (l1[0] - l0[0] - 4 * u) * f, l0[1] + (l1[1] - l0[1]) * f); c.lineTo(l2[0] - 6 * u + (l3[0] - l2[0] - 4 * u) * f, l2[1] + (l3[1] - l2[1]) * f); c.stroke(); }
    /* ceiling beams */
    for (z = 1.3; z < zb; z += 0.55) { quad(c, P(-1, Yc, z), P(1, Yc, z), P(1, Yc, z + 0.12), P(-1, Yc, z + 0.12)); c.fillStyle = '#0e0806'; c.fill(); }
    /* floor: long boards to the window, polished, with the window's light lying on them */
    c.strokeStyle = 'rgba(20,10,6,0.45)'; c.lineWidth = 1; for (i = -14; i <= 14; i++) { var a2 = P(i / 14, Yf, zb), b2 = P(i / 14, Yf, 1); c.beginPath(); c.moveTo(a2[0], a2[1]); c.lineTo(b2[0], b2[1]); c.stroke(); }
    for (z = 1.1; z < zb; z *= 1.12) { var fa = P(-1, Yf, z), fb = P(1, Yf, z); c.strokeStyle = 'rgba(20,10,6,0.25)'; c.beginPath(); c.moveTo(fa[0], fa[1]); c.lineTo(fb[0], fb[1]); c.stroke(); }
    var fl0 = P(-0.34, Yf, zb), fl1 = P(0.34, Yf, zb), fl2 = P(0.6, Yf, 1.6), fl3 = P(-0.15, Yf, 1.6);
    c.globalCompositeOperation = 'lighter'; quad(c, fl0, fl1, fl2, fl3); c.fillStyle = lin(c, 0, fl0[1], 0, fl2[1], [[0, 'rgba(150,170,200,0.32)'], [1, 'rgba(150,170,200,0.04)']]); c.fill();
    /* the light beam from the window, through the dusty air */
    var b0 = P(-0.34, -1.1, zb), b1 = P(0.34, -1.1, zb); quad(c, b0, b1, fl2, fl3); c.fillStyle = lin(c, 0, b0[1], 0, fl2[1], [[0, 'rgba(170,190,220,0.16)'], [1, 'rgba(170,190,220,0.02)']]); c.fill();
    c.globalCompositeOperation = 'source-over';
    /* the long counting table */
    var tY = Yf - 0.38, z0 = 1.9, z1 = 3.6, tX = 0.36;
    quad(c, P(-tX, tY, z1), P(tX, tY, z1), P(tX, tY, z0), P(-tX, tY, z0)); c.fillStyle = lin(c, 0, P(0, tY, z1)[1], 0, P(0, tY, z0)[1], [[0, '#3a2414'], [1, '#6a4428']]); c.fill();
    quad(c, P(-tX, tY, z0), P(tX, tY, z0), P(tX, tY + 0.05, z0), P(-tX, tY + 0.05, z0)); c.fillStyle = '#2a180c'; c.fill();
    quad(c, P(-tX, tY + 0.05, z0), P(-tX, tY + 0.05, z1), P(-tX, Yf, z1), P(-tX, Yf, z0)); c.fillStyle = 'rgba(10,6,4,0.4)'; c.fill();
    [[-tX + 0.03, z0 + 0.02], [tX - 0.03, z0 + 0.02]].forEach(function (lg) { var a3 = P(lg[0], tY + 0.05, lg[1]), b3 = P(lg[0], Yf, lg[1]); c.fillStyle = '#1e1208'; c.fillRect(a3[0] - 2.5 * u, a3[1], 5 * u, b3[1] - a3[1]); });
    /* ledgers, papers and counting beads on the table */
    for (i = 0; i < 26; i++) { var lx = (R() - 0.5) * tX * 1.7, lz = z0 + 0.05 + R() * (z1 - z0 - 0.1), lp = P(lx, tY, lz), ls = Rm.S / lz * 0.07, nn = 1 + floor(R() * 4);
      for (k = 0; k < nn; k++) { c.fillStyle = ['#6a2418', '#3a4a2a', '#2a3a4a', '#7a5a2a'][floor(R() * 4)]; c.fillRect(lp[0] - ls, lp[1] - (k + 1) * ls * 0.25, ls * 2, ls * 0.24); c.fillStyle = 'rgba(230,220,200,0.6)'; c.fillRect(lp[0] + ls * 0.6, lp[1] - (k + 1) * ls * 0.25 + 1, ls * 0.3, ls * 0.16); } }
    for (i = 0; i < 18; i++) { var px2 = (R() - 0.5) * tX * 1.8, pz = z0 + R() * (z1 - z0), pp = P(px2, tY, pz), ps = Rm.S / pz * 0.05; c.fillStyle = 'rgba(232,222,200,0.8)'; ell(c, pp[0], pp[1], ps, ps * 0.3, (R() - 0.5) * 0.4); c.fill(); }
    /* green-shaded lamps */
    var lamps = [];
    [[-0.22, 2.1], [0.22, 2.1], [-0.22, 2.9], [0.22, 2.9]].forEach(function (L) { var b4 = P(L[0], tY, L[1]), t4 = P(L[0], tY - 0.2, L[1]), sz = Rm.S / L[1] * 0.07;
      c.fillStyle = '#c8a050'; c.fillRect(b4[0] - 0.7 * sz * 0.3, t4[1], sz * 0.2, b4[1] - t4[1]); ell(c, b4[0], b4[1], sz * 0.5, sz * 0.15); c.fill();
      poly(c, [t4[0] - sz, t4[1] + sz * 0.2, t4[0] + sz, t4[1] + sz * 0.2, t4[0] + sz * 0.55, t4[1] - sz * 0.35, t4[0] - sz * 0.55, t4[1] - sz * 0.35]); c.fillStyle = lin(c, 0, t4[1] - sz * 0.35, 0, t4[1] + sz * 0.2, [[0, '#2a5a3a'], [1, '#1a3a24']]); c.fill();
      c.fillStyle = '#fff0c0'; c.fillRect(t4[0] - sz * 0.9, t4[1] + sz * 0.16, sz * 1.8, max(1, sz * 0.06));
      lamps.push([t4[0], t4[1] + sz * 0.3, sz, b4[1]]); });
    /* the great brass scale in the middle of the table */
    var sp = P(0, tY, 2.5), ss = Rm.S / 2.5 * 0.5, top = sp[1] - ss * 1.05;
    c.fillStyle = 'rgba(20,10,4,0.45)'; ell(c, sp[0], sp[1] + 2 * u, ss * 0.35, ss * 0.06); c.fill();
    c.fillStyle = lin(c, sp[0] - ss * 0.05, 0, sp[0] + ss * 0.05, 0, [[0, '#7a5420'], [0.4, '#f0c870'], [1, '#6a4418']]); c.fillRect(sp[0] - ss * 0.035, top, ss * 0.07, ss * 1.05);
    c.fillStyle = '#b8883a'; ell(c, sp[0], sp[1], ss * 0.22, ss * 0.05); c.fill(); c.fillRect(sp[0] - ss * 0.16, sp[1] - ss * 0.06, ss * 0.32, ss * 0.06);
    c.strokeStyle = '#d8a850'; c.lineWidth = max(1.5, ss * 0.035); c.beginPath(); c.moveTo(sp[0] - ss * 0.62, top + ss * 0.05); c.lineTo(sp[0] + ss * 0.62, top - ss * 0.02); c.stroke();
    circ(c, sp[0], top, ss * 0.05); c.fillStyle = '#f0c870'; c.fill();
    [[-0.62, 0.05], [0.62, -0.02]].forEach(function (pn) { var px3 = sp[0] + pn[0] * ss, py3 = top + pn[1] * ss, dy = ss * 0.42;
      c.strokeStyle = 'rgba(216,168,80,0.8)'; c.lineWidth = max(0.8, ss * 0.01); c.beginPath(); c.moveTo(px3, py3); c.lineTo(px3 - ss * 0.14, py3 + dy); c.moveTo(px3, py3); c.lineTo(px3 + ss * 0.14, py3 + dy); c.stroke();
      c.fillStyle = lin(c, px3 - ss * 0.18, 0, px3 + ss * 0.18, 0, [[0, '#8a5a20'], [0.5, '#f4d080'], [1, '#7a4a18']]); c.beginPath(); c.ellipse(px3, py3 + dy, ss * 0.19, ss * 0.06, 0, 0, PI); c.fill(); });
    vig(c, W, H, 0.55); grain(c, W, H, 0.14);
    return { u: u, lamps: lamps, beam: [b0, b1, fl2, fl3], win: [w0[0] + ww / 2, w0[1] + wh * 0.4, ww], scale: [sp[0], top, ss] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i], f = 1 + 0.03 * sin(t * 9 + i * 3); glowE(g, l[0], l[1] + l[2] * 0.8, l[2] * 3.6 * f, l[2] * 1.4 * f, '#ffc870', 0.45); glow(g, l[0], l[1], l[2] * 1.2, '#fff0c0', 0.5); }
      glow(g, d.scale[0], d.scale[1], d.scale[2] * 0.3, '#ffd890', 0.25 + 0.1 * sin(t * 2));
      glowE(g, d.win[0], d.win[1], d.win[2] * 1.3, d.win[2] * 2.2, '#9ab8e0', 0.18);
    });
    /* dust turning in the window light */
    var b = d.beam, R = RNG(17); g.fillStyle = '#e8eef8';
    for (i = 0; i < 46; i++) { var f = R(), s2 = R(), ax = b[0][0] + (b[1][0] - b[0][0]) * s2, ay = b[0][1], bx = b[3][0] + (b[2][0] - b[3][0]) * s2, by = b[3][1], q = (f + t * 0.015 * (0.5 + R())) % 1;
      var x = ax + (bx - ax) * q + sin(t * 0.5 + i) * 6 * u, y = ay + (by - ay) * q + cos(t * 0.4 + i * 2) * 5 * u; g.globalAlpha = 0.15 + 0.4 * abs(sin(t * 0.8 + i)); g.fillRect(x, y, 1.3 * u, 1.3 * u); }
    g.globalAlpha = 1;
  }
};


/* =============================================================== shared bits for the rest */
/* a house front with a gable, sunk to `base` (mud/snow/water line). lit = colour of the lit roof edge */
function house(c, x, base, w, h, rh, o, R, u) {
  var top = base - h;
  c.fillStyle = o.wall; c.fillRect(x, top, w, h + 1);
  c.fillStyle = o.roof; poly(c, [x - w * 0.06, top + 1, x + w / 2, top - rh, x + w * 1.06, top + 1]); c.fill();
  if (o.lit) { c.strokeStyle = o.lit; c.lineWidth = max(0.8, 1.1 * u); c.beginPath(); c.moveTo(x - w * 0.06, top + 1); c.lineTo(x + w / 2, top - rh); c.stroke(); }
  if (o.slate) { c.strokeStyle = o.slate; c.lineWidth = max(0.5, 0.6 * u); for (var k = 1; k < 5; k++) { var f = k / 5; c.beginPath(); c.moveTo(x + w / 2 - w * 0.56 * f, top - rh + rh * f); c.lineTo(x + w / 2 + w * 0.56 * f, top - rh + rh * f); c.stroke(); } }
  if (o.chim && R() < 0.6) { c.fillStyle = o.roof; c.fillRect(x + w * 0.68, top - rh * 0.85, w * 0.1, rh * 0.6); }
  var lights = [], cols = max(1, floor(w / (11 * u))), rows = max(1, floor((h - 4 * u) / (12 * u)));
  for (var r = 0; r < rows; r++) for (var k2 = 0; k2 < cols; k2++) { var wx = x + (k2 + 0.5) * w / cols - 2 * u, wy = top + 4 * u + r * 12 * u; if (wy + 6 * u > base) continue;
    var on = o.win && R() < (o.winP || 0); c.fillStyle = on ? o.win : o.hole; c.fillRect(wx, wy, 4 * u, 6 * u); if (on) lights.push([wx + 2 * u, wy + 3 * u]); }
  if (o.tide) { c.fillStyle = o.tide; c.fillRect(x, base - h * 0.32, w, h * 0.32 + 1); }
  return lights;
}
function snowCap(c, x, base, w, rh, top, col, u, R) { /* heavy snow on a gable roof */
  c.fillStyle = col; c.beginPath(); c.moveTo(x - w * 0.1, top + 2 * u); c.lineTo(x + w / 2, top - rh - 3 * u); c.lineTo(x + w * 1.1, top + 2 * u);
  for (var k = 0; k <= 6; k++) { var f = 1 - k / 6; c.lineTo(x - w * 0.1 + w * 1.2 * f, top + 2 * u + (2 + R() * 4) * u); } c.closePath(); c.fill();
}
function jagLine(c, x0, x1, y, amp, step, R, col, bottom) { c.fillStyle = col; c.beginPath(); c.moveTo(x0, bottom); for (var x = x0; x <= x1 + step; x += step) c.lineTo(x, y - R() * amp); c.lineTo(x1, bottom); c.closePath(); c.fill(); }
/* soft blowing streaks (snow, spray) for dyn */
function streaks(g, W, H, t, n, col, sp, len, seed, y0, y1, u) { var Rr = RNG(seed); g.strokeStyle = col; g.lineWidth = max(0.7, 0.9 * u);
  for (var i = 0; i < n; i++) { var y = y0 + Rr() * (y1 - y0), v = 0.6 + Rr(), x = ((Rr() * W + t * sp * v * 40) % (W + 200)) - 100, l = len * v * u; g.globalAlpha = 0.15 + 0.35 * Rr(); g.beginPath(); g.moveTo(x, y); g.lineTo(x - l, y + l * 0.08); g.stroke(); } g.globalAlpha = 1; }

/* =============================================================== SALTMERELOW: drowned Saltmere at the lowest tide, wet roofs in the mud */
BG.saltmerelow = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.4 : 0.36), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#45546c'], [0.45, '#7c8c9e'], [0.82, '#cbc3c0'], [1, '#efd6c4']]);
    var sx = W * 0.2, sy = hz - 16 * u; glow(c, sx, sy, 260 * u, '#ffd8c0', 0.35); glow(c, sx, sy, 40 * u, '#fff4e6', 0.75); glow(c, sx, sy, 12 * u, '#ffffff', 0.9);
    cloudBank(c, R, W, hz * 0.08, hz * 0.55, 7, u, 'rgba(84,96,122,0.55)', 'rgba(255,214,196,0.35)');
    cloudBank(c, R, W, hz * 0.62, hz * 0.94, 5, u, 'rgba(150,150,168,0.45)', 'rgba(255,232,216,0.45)');
    /* far sea, a headland, and the line of the bay */
    c.fillStyle = '#d9d0cc'; c.fillRect(0, hz - 1, W, 4 * u);
    c.fillStyle = '#7c8090'; c.beginPath(); c.moveTo(W * 0.55, hz); c.quadraticCurveTo(W * 0.75, hz - 22 * u, W * 1.05, hz - 16 * u); c.lineTo(W * 1.05, hz + 1); c.fill();
    var m0 = hz + 3 * u; vgrad(c, W, H, m0, H, [[0, '#8e877e'], [0.22, '#6c665d'], [1, '#34312c']]);
    /* tide channels holding the sky */
    for (i = 0; i < 8; i++) { var f = (i + 0.4) / 8, y = m0 + pow(f, 1.7) * (H - m0), th = (1 + f * 7) * u, ph = R() * 9, am = (2 + f * 14) * u;
      c.beginPath(); for (var x = -10; x <= W + 10; x += 8 * u) c.lineTo(x, y + sin(x / ((60 + R() * 4) * u) + ph) * am); for (x = W + 10; x >= -10; x -= 8 * u) c.lineTo(x, y + th + sin(x / (60 * u) + ph) * am * 0.9 + sin(x / (17 * u)) * th * 0.3);
      c.closePath(); c.fillStyle = lin(c, 0, y - am, 0, y + am + th, [[0, '#a8aab6'], [1, '#727e90']]); c.fill();
      c.strokeStyle = 'rgba(30,26,22,0.35)'; c.lineWidth = max(0.6, 0.8 * u); c.stroke(); }
    /* ruins: three rows of drowned houses */
    var bx = W * (wd ? 0.74 : 0.7), bb = hz + (H - hz) * 0.3, bw = 24 * u, bh = 130 * u;
    function tower() {
    c.save(); c.translate(bx, bb); c.rotate(0.06);
    c.fillStyle = lin(c, -bw / 2, 0, bw / 2, 0, [[0, '#7a7472'], [0.4, '#5c5856'], [1, '#3e3c3c']]); c.fillRect(-bw / 2, -bh, bw, bh);
    c.fillStyle = '#2a2830'; for (i = 0; i < 2; i++) { var ay = -bh + 14 * u + i * 34 * u; c.fillRect(-bw * 0.28, ay + 5 * u, bw * 0.56, 16 * u); circ(c, 0, ay + 5 * u, bw * 0.28); c.fill(); }
    c.fillStyle = '#4a4850'; poly(c, [-bw * 0.62, -bh, bw * 0.62, -bh, 0, -bh - 34 * u]); c.fill();
    c.strokeStyle = 'rgba(255,226,210,0.5)'; c.lineWidth = u; c.beginPath(); c.moveTo(-bw * 0.62, -bh); c.lineTo(0, -bh - 34 * u); c.stroke();
    c.fillStyle = '#2e2a24'; c.beginPath(); c.moveTo(-6 * u, -bh + 40 * u); c.quadraticCurveTo(0, -bh + 28 * u, 6 * u, -bh + 40 * u); c.closePath(); c.fill();
    c.fillStyle = 'rgba(46,60,40,0.55)'; c.fillRect(-bw / 2, -bh * 0.3, bw, bh * 0.3);
    c.restore();
    }
    var ro = { wall: '#5a5654', roof: '#3c3b40', hole: '#26242a', lit: 'rgba(255,226,210,0.55)', slate: 'rgba(20,20,26,0.35)', tide: 'rgba(40,50,38,0.45)', chim: 1 };
    var rows = [[hz + 6 * u, 0.5, '#8a8a92'], [hz + (H - hz) * 0.14, 0.7, null], [hz + (H - hz) * 0.3, 1, null], [hz + (H - hz) * 0.5, 1.5, null]];
    for (k = 0; k < 4; k++) { var base = rows[k][0], s = rows[k][1], x0 = -R() * 30 * u;
      while (x0 < W) { var w = (26 + R() * 30) * u * s, h = (10 + R() * 26) * u * s, rh = w * (0.35 + R() * 0.3), gap = (R() < 0.35 ? 20 + R() * 50 : 2) * u * s;
        if (k === 3 && x0 > W * 0.28 && x0 < W * 0.66) { x0 += w; continue; }
        var o = Object.assign({}, ro); if (rows[k][2]) { o.wall = '#878690'; o.roof = '#6e6e7a'; o.hole = '#5c5c68'; o.tide = 'rgba(80,88,80,0.35)'; o.slate = null; }
        if (R() < 0.18) { c.fillStyle = o.wall; c.fillRect(x0, base - h, w, h + 1); c.fillStyle = o.hole; c.fillRect(x0 + w * 0.3, base - h * 0.8, w * 0.25, h * 0.6); }
        else house(c, x0, base, w, h, rh, o, R, u);
        c.fillStyle = 'rgba(200,200,214,0.35)'; c.fillRect(x0, base, w, max(1, 1.2 * u)); /* wet foot */
        x0 += w + gap; }
      if (k < 3) fogBand(c, W, base - 4 * u, 14 * u * s, '#d8d0d0', 0.3 - k * 0.06); if (k === 2) tower(); }
    /* puddles in front of the houses */
    for (i = 0; i < 18; i++) { var py = m0 + pow(R(), 0.9) * (H - m0), pf = (py - m0) / (H - m0); c.fillStyle = 'rgba(214,204,200,' + (0.18 + R() * 0.2) + ')'; ell(c, R() * W, py, (8 + R() * 30) * u * (0.4 + pf), (1 + R() * 2.5) * u * (0.4 + pf)); c.fill(); }
    /* the near roof we stand on: wet slates, seen from above, weed on the eave */
    var ry = H * (wd ? 0.8 : 0.78);
    c.fillStyle = lin(c, 0, ry, 0, H, [[0, '#4c4c56'], [1, '#26262e']]); c.beginPath(); c.moveTo(-5, ry + 18 * u); c.lineTo(W * 0.62, ry - 6 * u); c.lineTo(W + 5, ry + 30 * u); c.lineTo(W + 5, H + 5); c.lineTo(-5, H + 5); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,230,214,0.4)'; c.beginPath(); c.moveTo(-5, ry + 18 * u); c.lineTo(W * 0.62, ry - 6 * u); c.lineTo(W + 5, ry + 30 * u); c.lineTo(W + 5, ry + 32 * u); c.lineTo(W * 0.62, ry - 4 * u); c.lineTo(-5, ry + 20 * u); c.fill();
    for (k = 0; k < 9; k++) { var yy = ry + 12 * u + k * k * 1.6 * u + k * 7 * u; if (yy > H) break; var off = (k % 2) * 7 * u;
      c.strokeStyle = 'rgba(16,16,22,0.55)'; c.lineWidth = max(0.8, (0.8 + k * 0.2) * u); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy + k * u); c.stroke();
      for (var sxx = -off; sxx < W; sxx += (14 + k * 3) * u) { c.beginPath(); c.moveTo(sxx, yy); c.lineTo(sxx + 2 * u, yy + (6 + k * 1.6) * u); c.stroke(); if (R() < 0.25) { c.fillStyle = 'rgba(220,214,220,' + (0.08 + R() * 0.12) + ')'; c.fillRect(sxx + 2 * u, yy + 1.5 * u, (10 + k * 2) * u, (2 + k * 0.6) * u); } } }
    c.fillStyle = 'rgba(214,204,206,0.3)'; ell(c, W * 0.3, H * 0.93, 46 * u, 6 * u); c.fill(); ell(c, W * 0.78, H * 0.88, 26 * u, 4 * u); c.fill();
    for (i = 0; i < 60; i++) { var t0 = R(), ex = t0 < 0.62 ? t0 / 0.62 * W * 0.62 : W * 0.62 + (t0 - 0.62) / 0.38 * W * 0.38, ey = t0 < 0.62 ? ry + 18 * u - 24 * u * (t0 / 0.62) : ry - 6 * u + 36 * u * ((t0 - 0.62) / 0.38);
      c.strokeStyle = R() < 0.5 ? 'rgba(54,70,40,0.8)' : 'rgba(84,74,40,0.7)'; c.lineWidth = max(0.8, 1.4 * u); c.beginPath(); c.moveTo(ex, ey + 2 * u); c.quadraticCurveTo(ex + (R() - 0.5) * 6 * u, ey + 8 * u, ex + (R() - 0.5) * 4 * u, ey + (6 + R() * 10) * u); c.stroke(); }
    grain(c, W, H, 0.12); vig(c, W, H, 0.38);
    return { u: u, hz: hz, m0: m0, ry: ry, bell: [bx + 0.06 * bh, bb - bh + 40 * u] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u;
    shimmer(g, W, d.m0 + 4 * u, d.ry - 10 * u, t, u, 22, 'rgba(255,240,230,0.35)', 4);
    g.fillStyle = 'rgba(220,214,216,0.12)'; for (var i = 0; i < 3; i++) { var x = ((t * 6 * (i + 1) + i * 300) % (W + 400)) - 200; ell(g, x, d.hz + (12 + i * 16) * u, 180 * u, 6 * u); g.fill(); }
    birds(g, t, W, H, u, 6, H * 0.08, 'rgba(40,40,54,0.7)', 21);
    var R2 = RNG(4); g.fillStyle = 'rgba(230,236,244,0.7)'; for (i = 0; i < 8; i++) { var dx = R2() * W, ph = (t * 0.6 + R2()) % 1; g.globalAlpha = 1 - ph; g.fillRect(dx, d.ry + 10 * u + ph * 24 * u, 1.2 * u, 2.4 * u); } g.globalAlpha = 1;
  }
};

/* =============================================================== LAMPZERO: a round vault deep down; the first lamp asleep on its dais */
BG.lampzero = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), cx = W / 2, fh = H * (wd ? 0.6 : 0.56), i, k;
    var Rx = W * (wd ? 0.62 : 0.9), Ry = (H - fh) * 0.5, top = H * 0.02;
    vgrad(c, W, H, 0, fh, [[0, '#070504'], [0.5, '#1a120b'], [1, '#2e2014']]);
    /* the drum wall: pilasters and arched niches round the far half, three galleries high */
    var n = 15, pts = [];
    for (i = 0; i <= n; i++) { var a = PI + PI * i / n, s = 1 - 0.5 * (-sin(a)); pts.push([cx + cos(a) * Rx, fh + sin(a) * Ry * 0.7, s]); }
    for (k = 0; k < 3; k++) for (i = 0; i < n; i++) { var p0 = pts[i], p1 = pts[i + 1], s0 = (p0[2] + p1[2]) / 2, gh = (fh - top) * 0.32 * s0, y0 = (p0[1] + p1[1]) / 2 - k * gh, xm = (p0[0] + p1[0]) / 2, nw = abs(p1[0] - p0[0]) * 0.56;
      if (y0 - gh < -20) continue; var lightF = 0.35 + 0.65 * (1 - abs(xm - cx) / (W * 0.7)) - k * 0.12;
      c.fillStyle = mix('#140e09', '#3a2818', max(0, lightF)); c.fillRect(p0[0], y0 - gh, p1[0] - p0[0] + 1, gh);
      c.fillStyle = mix('#060403', '#120c07', max(0, lightF)); c.beginPath(); c.moveTo(xm - nw / 2, y0 - 2 * u); c.lineTo(xm - nw / 2, y0 - gh * 0.62); c.arc(xm, y0 - gh * 0.62, nw / 2, PI, TAU); c.lineTo(xm + nw / 2, y0 - 2 * u); c.closePath(); c.fill();
      if (R() < 0.32) pts[i].lit = (pts[i].lit || []).concat([[xm, y0 - gh * 0.42, s0]]);
      c.fillStyle = rgba('#e0a050', 0.12 + 0.3 * max(0, lightF)); c.fillRect(p0[0], y0 - 2 * u * s0, p1[0] - p0[0] + 1, max(1, 2 * u * s0));
      c.fillStyle = mix('#0e0a06', '#4a3420', max(0, lightF)); c.fillRect(p0[0] - 2 * u * s0, y0 - gh, 4 * u * s0, gh); }
    var niches = []; for (i = 0; i < pts.length; i++) if (pts[i].lit) niches = niches.concat(pts[i].lit);
    for (i = 0; i < niches.length; i++) { var nc = niches[i]; c.fillStyle = '#ffcf8a'; c.fillRect(nc[0] - 1.5 * u * nc[2], nc[1] - 3 * u * nc[2], 3 * u * nc[2], 4 * u * nc[2]); }
    /* a shaft of light from the oculus far above */
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    c.fillStyle = lin(c, 0, 0, 0, fh, [[0, 'rgba(255,220,160,0.18)'], [1, 'rgba(255,220,160,0.03)']]); poly(c, [cx - 30 * u, 0, cx + 30 * u, 0, cx + 80 * u, fh, cx - 80 * u, fh]); c.fill();
    c.globalCompositeOperation = op;
    /* floor: dark bronze with engraved rings */
    vgrad(c, W, H, fh, H, [[0, '#3a2818'], [0.4, '#241810'], [1, '#0e0a06']]);
    var fy = fh + Ry * 0.55;
    for (k = 1; k < 10; k++) { c.strokeStyle = rgba('#e8b060', 0.4 - k * 0.03); c.lineWidth = max(0.8, (0.6 + k * 0.3) * u); c.beginPath(); c.ellipse(cx, fy, W * 0.07 * k * (wd ? 0.8 : 1), Ry * 0.16 * k, 0, 0, TAU); c.stroke(); }
    for (i = 0; i < 32; i++) { var a2 = i / 32 * TAU; c.strokeStyle = 'rgba(232,176,96,0.12)'; c.lineWidth = max(0.6, 0.8 * u); c.beginPath(); c.moveTo(cx + cos(a2) * W * 0.12, fy + sin(a2) * Ry * 0.28); c.lineTo(cx + cos(a2) * W * 0.9, fy + sin(a2) * Ry * 2.2); c.stroke(); }
    /* the stepped dais */
    var ds = wd ? 0.8 : 1;
    for (k = 0; k < 4; k++) { var dw = (110 - k * 22) * u * ds, dh = 10 * u * ds, dy = fy - k * dh;
      c.fillStyle = lin(c, cx - dw, 0, cx + dw, 0, [[0, '#24180c'], [0.45, '#7a5630'], [1, '#1c120a']]); c.beginPath(); c.ellipse(cx, dy, dw, dw * 0.24, 0, 0, PI); c.lineTo(cx - dw, dy - dh); c.ellipse(cx, dy - dh, dw, dw * 0.24, 0, PI, 0, true); c.closePath(); c.fill();
      c.fillStyle = '#54391f'; c.beginPath(); c.ellipse(cx, dy - dh, dw, dw * 0.24, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,206,130,0.45)'; c.lineWidth = max(0.8, u); c.beginPath(); c.ellipse(cx, dy - dh, dw, dw * 0.24, 0, PI * 0.05, PI * 0.95); c.stroke(); }
    var dtop = fy - 4 * 10 * u * ds, lr = 50 * u * ds, ly = dtop - 34 * u * ds - lr;
    c.fillStyle = lin(c, cx - 8 * u, 0, cx + 8 * u, 0, [[0, '#24180c'], [0.5, '#8a6236'], [1, '#1c120a']]); c.fillRect(cx - 7 * u * ds, ly + lr * 0.8, 14 * u * ds, dtop - ly - lr * 0.8);
    c.fillStyle = rad(c, cx - lr * 0.3, ly - lr * 0.3, 0, lr, [[0, 'rgba(255,248,226,0.95)'], [0.35, 'rgba(255,214,150,0.6)'], [0.8, 'rgba(140,90,40,0.4)'], [1, 'rgba(60,36,16,0.7)']]); circ(c, cx, ly, lr); c.fill();
    c.strokeStyle = '#7a5428'; c.lineWidth = max(1.5, 3 * u * ds); for (i = 0; i < 7; i++) { var f = (i + 0.5) / 7 * 2 - 1; c.beginPath(); c.ellipse(cx, ly, lr * abs(cos(f * PI / 2)) + 0.1, lr, 0, -PI / 2, PI / 2, f < 0); c.stroke(); }
    c.beginPath(); c.ellipse(cx, ly, lr, lr * 0.28, 0, 0, TAU); c.stroke();
    c.fillStyle = '#5a3c1c'; c.beginPath(); c.ellipse(cx, ly - lr, 16 * u * ds, 6 * u * ds, 0, 0, TAU); c.fill(); c.fillRect(cx - 3 * u, ly - lr - 24 * u * ds, 6 * u, 22 * u * ds); circ(c, cx, ly - lr - 28 * u * ds, 6 * u * ds); c.fill();
    c.beginPath(); c.ellipse(cx, ly + lr, 22 * u * ds, 7 * u * ds, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(140,96,48,0.55)'; c.lineWidth = max(1, 1.4 * u); [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(cx, ly - lr - 32 * u * ds); c.quadraticCurveTo(cx + s * W * 0.15, ly - lr * 2, cx + s * W * 0.3, 0); c.stroke(); });
    /* near: the bronze rail of the stair we came down */
    var ry = H * (wd ? 0.88 : 0.86);
    c.fillStyle = '#0c0805'; c.fillRect(0, ry + 6 * u, W, H - ry); c.fillStyle = '#1e140c'; for (i = 0; i <= 10; i++) c.fillRect(i * W / 10 - 2.5 * u, ry, 5 * u, H - ry);
    c.fillStyle = lin(c, 0, ry - 3 * u, 0, ry + 4 * u, [[0, '#c08a48'], [0.4, '#6a4824'], [1, '#2a1c0e']]); c.fillRect(0, ry - 3 * u, W, 7 * u);
    grain(c, W, H, 0.14); vig(c, W, H, 0.58);
    return { u: u, cx: cx, ly: ly, lr: lr, fy: fy, ni: niches.slice(0, 30) };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, p = 0.75 + 0.25 * sin(t * 1.1) * sin(t * 0.37 + 1), i;
    addGlow(g, function () { glow(g, d.cx, d.ly, d.lr * 4.5, '#ffb460', 0.24 * p); glow(g, d.cx, d.ly, d.lr * 1.4, '#ffe6b0', 0.45 * p); glow(g, d.cx - d.lr * 0.2, d.ly - d.lr * 0.2, d.lr * 0.4, '#ffffff', 0.6 * p);
      glowE(g, d.cx, d.fy - 20 * u, 170 * u, 40 * u, '#ffc070', 0.2 * p);
      for (i = 0; i < d.ni.length; i++) glow(g, d.ni[i][0], d.ni[i][1], 14 * u * d.ni[i][2], '#ffb050', 0.35 + 0.1 * sin(t * 5 + i)); });
    motes(g, W, H, t, 40, '#ffd8a0', d.ly - H * 0.4, d.fy, 0.4, 1.4 * u, 61);
  }
};

/* =============================================================== ROOTWAY: open sea at night, the Root glowing far below the water */
function rootTree(c, x, y, a, len, w, depth, R, out) {
  var x2 = x + cos(a) * len, y2 = y + sin(a) * len * 0.42; out.push([x, y, x2, y2, w]);
  if (depth <= 0 || len < 6) return;
  var n = R() < 0.4 ? 3 : 2; for (var i = 0; i < n; i++) rootTree(c, x2, y2, a + (R() - 0.5) * 1.3, len * (0.6 + R() * 0.25), w * 0.62, depth - 1, R, out);
}
BG.rootway = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.36 : 0.33), i;
    vgrad(c, W, H, 0, hz, [[0, '#04060e'], [0.6, '#0c1428'], [1, '#18263e']]);
    stars(c, R, 220, W, hz, '#dfe8ff');
    var mx = W * 0.78, my = hz * 0.32; glow(c, mx, my, 120 * u, '#bcd4ff', 0.22); circ(c, mx, my, 16 * u); c.fillStyle = '#e8eef8'; c.fill(); c.fillStyle = 'rgba(160,176,200,0.4)'; circ(c, mx - 4 * u, my - 3 * u, 5 * u); c.fill(); circ(c, mx + 5 * u, my + 5 * u, 3 * u); c.fill();
    cloudBank(c, R, W, hz * 0.4, hz * 0.85, 5, u, 'rgba(14,22,40,0.75)', 'rgba(150,180,230,0.22)', true);
    /* the sea from the horizon down: dark glassy water */
    vgrad(c, W, H, hz, H, [[0, '#0e1a2c'], [0.3, '#071624'], [1, '#03080e']]);
    /* the Root beneath: branching light, deeper (dimmer, smaller) toward the horizon */
    var segs = [], op = c.globalCompositeOperation;
    /* one great Root: a trunk winding up from the deep toward the horizon, limbs spreading sideways off it */
    var tr = [], P0 = [W * (wd ? 0.25 : 0.1), H * 1.08], P1 = [W * 0.95, H * 0.78], P2 = [W * 0.5, hz + 10 * u], NT = 18;
    for (i = 0; i <= NT; i++) { var f0 = pow(i / NT, 0.8), q0 = (1 - f0) * (1 - f0), q1 = 2 * f0 * (1 - f0), q2 = f0 * f0, tx = q0 * P0[0] + q1 * P1[0] + q2 * P2[0] + sin(i * 1.7) * 12 * u * (1 - f0), ty = q0 * P0[1] + q1 * P1[1] + q2 * P2[1]; tr.push([tx, ty, max(0, (ty - hz) / (H - hz))]); }
    for (i = 0; i < tr.length - 1; i++) { var tdf = tr[i][2]; segs.push([tr[i][0], tr[i][1], tr[i + 1][0], tr[i + 1][1], 14 * u * (0.2 + tdf)]);
      for (var b2 = 0; b2 < 2; b2++) if (R() < 0.75) rootTree(c, tr[i][0], tr[i][1], (b2 ? 0 : PI) + (R() - 0.5) * 1.8, (H - hz) * 0.16 * (0.25 + tdf) * (0.8 + R() * 0.6), 9 * u * (0.2 + tdf), 4, R, segs); }
    for (i = 0; i < tr.length; i++) glowE(c, tr[i][0], tr[i][1], (40 + 120 * tr[i][2]) * u, (8 + 30 * tr[i][2]) * u, '#1a9a88', 0.35);
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (var pass = 0; pass < 3; pass++) for (i = 0; i < segs.length; i++) { var s = segs[i]; if (s[1] < hz + 6 * u && s[3] < hz + 6 * u) continue; var df = min(1, 0.2 + 0.9 * max(0, (s[1] - hz) / (H - hz)));
      c.strokeStyle = pass === 0 ? rgba('#1aa89a', 0.06 * df) : pass === 1 ? rgba('#40e8c8', 0.18 * df) : rgba('#d8fff0', 0.38 * df);
      c.lineWidth = max(0.6, s[4] * (pass === 0 ? 5 : pass === 1 ? 1.6 : 0.45) * (0.4 + df)); c.beginPath(); c.moveTo(s[0], max(hz + 4 * u, s[1])); c.lineTo(s[2], max(hz + 4 * u, s[3])); c.stroke(); }
    glowE(c, W / 2, H * 0.98, W * 0.7, H * 0.2, '#2ad8b8', 0.2);
    c.globalCompositeOperation = op; c.lineCap = 'butt';
    /* water surface over it: swell lines and the moon path */
    for (i = 0; i < 70; i++) { var f = pow(R(), 1.4), y = hz + f * (H - hz), w = (20 + R() * 80) * u * (0.3 + f); c.fillStyle = 'rgba(4,10,20,' + (0.25 + R() * 0.3) + ')'; ell(c, R() * W, y, w, (1 + f * 5) * u); c.fill(); }
    for (i = 0; i < 30; i++) { var f2 = i / 30, my2 = hz + 2 * u + pow(f2, 1.3) * (H * 0.75 - hz), mw = (4 + f2 * 40) * u * (0.5 + R()); c.fillStyle = 'rgba(200,220,255,' + (0.45 - f2 * 0.4) + ')'; c.fillRect(mx - mw / 2 + (R() - 0.5) * 20 * u * f2, my2, mw, max(1, 0.9 * u)); }
    fogBand(c, W, hz + 2 * u, 8 * u, '#4a6a90', 0.35);
    /* near: our own bow, the stem pointing out to sea, a lantern hung on it */
    var sx2 = W * 0.5, sy2 = H * (wd ? 0.78 : 0.8), bw2 = W * (wd ? 0.34 : 0.62);
    c.fillStyle = 'rgba(190,240,232,0.3)'; for (i = 0; i < 26; i++) { var fa = R(), fx = sx2 + (R() < 0.5 ? -1 : 1) * fa * bw2 * 0.6; ell(c, fx, sy2 + 4 * u + fa * (H - sy2) * 0.5, (4 + R() * 12) * u, (1 + R() * 1.4) * u); c.fill(); }
    c.fillStyle = lin(c, 0, sy2, 0, H, [[0, '#2a2018'], [1, '#120e0a']]); poly(c, [sx2, sy2, sx2 + bw2 * 0.5, sy2 + (H - sy2) * 0.55, sx2 + bw2, H + 5, sx2 - bw2, H + 5, sx2 - bw2 * 0.5, sy2 + (H - sy2) * 0.55]); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = max(0.8, u); for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(sx2 + i * 2 * u, sy2 + 6 * u); c.lineTo(sx2 + i * bw2 * 0.18, H + 5); c.stroke(); }
    [-1, 1].forEach(function (sd) { c.fillStyle = lin(c, 0, sy2, 0, H, [[0, '#4a3a2c'], [1, '#221a12']]); poly(c, [sx2, sy2 - 3 * u, sx2 + sd * bw2 * 0.5, sy2 + (H - sy2) * 0.55 - 6 * u, sx2 + sd * bw2 * 1.05, H - 10 * u, sx2 + sd * bw2 * 1.05, H + 5, sx2 + sd * bw2 * 0.5, sy2 + (H - sy2) * 0.55 + 4 * u, sx2, sy2 + 5 * u]); c.fill();
      c.strokeStyle = 'rgba(130,240,220,0.45)'; c.lineWidth = max(1, 1.2 * u); c.beginPath(); c.moveTo(sx2, sy2 - 3 * u); c.lineTo(sx2 + sd * bw2 * 0.5, sy2 + (H - sy2) * 0.55 - 6 * u); c.lineTo(sx2 + sd * bw2 * 1.05, H - 10 * u); c.stroke(); });
    c.fillStyle = '#1c1610'; c.fillRect(sx2 - 3 * u, sy2 - 40 * u, 6 * u, 40 * u); c.fillRect(sx2 - 3 * u, sy2 - 40 * u, 16 * u, 4 * u);
    var lx = sx2 + 11 * u, ly = sy2 - 26 * u; c.strokeStyle = '#1c1610'; c.lineWidth = max(1, u); c.beginPath(); c.moveTo(lx, sy2 - 36 * u); c.lineTo(lx, ly - 6 * u); c.stroke();
    c.fillStyle = '#1a1c22'; c.fillRect(lx - 5 * u, ly - 6 * u, 10 * u, 13 * u); c.fillStyle = '#ffe0a0'; c.fillRect(lx - 3.5 * u, ly - 4 * u, 7 * u, 9 * u);
    grain(c, W, H, 0.12); vig(c, W, H, 0.5);
    var hot = []; for (i = 0; i < segs.length; i += 3) if (segs[i][3] > hz + 20 * u) hot.push(segs[i]);
    return { u: u, hz: hz, segs: hot.slice(0, 60), lamp: [lx, ly], m: [mx, my] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.segs.length; i++) { var s = d.segs[i], q = (t * 0.35 + i * 0.137) % 1, df = (s[1] - d.hz) / (H - d.hz); glow(g, s[0] + (s[2] - s[0]) * q, s[1] + (s[3] - s[1]) * q, (6 + df * 18) * u, '#8affe0', 0.35 * df * sin(q * PI)); }
      glow(g, d.lamp[0], d.lamp[1], 50 * u, '#ffc070', 0.35 + 0.05 * sin(t * 8)); glow(g, d.lamp[0], d.lamp[1], 9 * u, '#fff4d0', 0.8);
    });
    shimmer(g, W, d.hz + 4 * u, H * 0.8, t, u, 30, 'rgba(180,220,255,0.3)', 7);
    motes(g, W, H, t, 18, '#9affe4', d.hz + 30 * u, H, 0.25, 1.4 * u, 33);
  }
};

/* =============================================================== ICELINE: a ship held fast in the pack ice, low pink sun */
BG.iceline = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.46 : 0.42), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#3a4c74'], [0.4, '#7a86b0'], [0.75, '#d8a8b8'], [0.93, '#ffc8a8'], [1, '#ffe4c4']]);
    var sx = W * (wd ? 0.8 : 0.78), sy = hz - 4 * u; glow(c, sx, sy, 280 * u, '#ffb8a0', 0.35); glow(c, sx, sy, 50 * u, '#fff0d8', 0.7); circ(c, sx, sy, 11 * u); c.fillStyle = '#fff6e6'; c.fill();
    c.fillStyle = 'rgba(255,240,230,0.35)'; c.fillRect(sx - 60 * u, sy - 0.5, 120 * u, max(1, u)); /* sun pillar line */
    cloudBank(c, R, W, hz * 0.15, hz * 0.6, 6, u, 'rgba(120,120,170,0.4)', 'rgba(255,200,200,0.4)');
    /* distant ice cliffs on the horizon */
    jagLine(c, 0, W, hz, 10 * u, 14 * u, R, '#b8b4d4', hz + 2);
    c.fillStyle = 'rgba(255,220,210,0.5)'; c.fillRect(0, hz - 1, W, max(1, u));
    /* the ice plain: pale, with long blue shadows and dark leads of open water */
    vgrad(c, W, H, hz, H, [[0, '#d6d2e6'], [0.3, '#c4cce4'], [1, '#e8eef8']]);
    for (i = 0; i < 5; i++) { var ly = hz + pow((i + 0.6) / 5, 1.6) * (H - hz) * 0.8, lw = (0.8 + i * 1.1) * u, lx = R() * W * 0.6, ph = R() * 6;
      c.fillStyle = '#2c3a58'; c.beginPath(); for (var x = lx - 80 * u; x < lx + W * 0.7; x += 6 * u) c.lineTo(x, ly + sin(x / (40 * u) + ph) * lw * 1.5); for (; x > lx - 80 * u; x -= 6 * u) c.lineTo(x, ly + lw * (1 + 0.6 * sin(x / (23 * u))) + sin(x / (40 * u) + ph) * lw * 1.5); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,190,170,0.4)'; c.fillRect(lx + W * 0.1, ly + lw * 0.4, W * 0.4, max(0.6, 0.6 * u)); }
    /* the ship, beset and leaning, sails furled, rimed white */
    var shx = W * (wd ? 0.42 : 0.44), wl = hz + (H - hz) * 0.16, shs = min(W * (wd ? 0.36 : 0.66), H * 0.38);
    c.save(); c.translate(shx, wl); c.rotate(-0.07); c.translate(-shx, -wl);
    var ship = whiteShip(c, shx, wl, shs, R, { side: 1, hullTop: '#e8ecf4', hull: '#8890a8', hullBot: '#3c4058', furl: 3, sailDark: '#e4e4f0', mast: '#5a5e70', spar: '#5a5e70', rig: 'rgba(60,64,90,0.6)', flag: '#d8dcec' });
    c.restore();
    /* ice heaped against the hull */
    /* pressure ridges: tilted slabs, lit pink on the sun side, blue in shadow */
    function ridge(y, sc, n) { /* a long pressure ridge: jumbled tilted slabs along a wavy crest */
      var ph = R() * 9, x0 = -20 * u, step = 9 * u * sc, list = [];
      for (var x = x0; x < W + 20 * u; x += step * (0.6 + R() * 0.8)) { var env = max(0, sin(x / (W * 0.13) + ph) * 0.8 + 0.35 + (R() - 0.5) * 0.4); if (env < 0.2) continue; list.push([x, env]); }
      for (var j = 0; j < list.length; j++) { var bx = list[j][0], env2 = list[j][1], bh = (4 + R() * 14) * u * sc * env2 * (n / 10), bw = (8 + R() * 18) * u * sc, a = (R() - 0.5) * 1.6, yb = y + (R() - 0.5) * 4 * u * sc;
        c.save(); c.translate(bx, yb); c.rotate(a);
        c.fillStyle = lin(c, -bw / 2, 0, bw / 2, 0, [[0, '#94a2d0'], [0.45, '#c8d2ee'], [1, '#ffe2da']]); c.fillRect(-bw / 2, -bh, bw, bh + 2 * u);
        c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(-bw / 2, -bh, bw, max(1, 1.4 * u * sc));
        c.fillStyle = 'rgba(70,90,160,0.25)'; c.fillRect(-bw / 2, -bh * 0.4, bw * 0.4, bh * 0.4 + 2 * u); c.restore(); }
      c.fillStyle = 'rgba(80,100,170,0.22)'; c.beginPath(); c.moveTo(0, y); for (var q = 0; q < list.length; q++) c.lineTo(list[q][0], y + 2 * u * sc); c.lineTo(W, y + 10 * u * sc); c.lineTo(0, y + 12 * u * sc); c.closePath(); c.fill();
    }
    ridge(wl + 4 * u, 0.6, 9); ridge(hz + (H - hz) * 0.42, 1, 9); ridge(hz + (H - hz) * 0.72, 1.6, 10);
    /* sastrugi lines on the near snow */
    c.strokeStyle = 'rgba(120,140,200,0.18)'; c.lineWidth = max(0.8, u); for (i = 0; i < 40; i++) { var yy = hz + (H - hz) * (0.6 + R() * 0.4), xx = R() * W; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 20 * u, yy - 3 * u, xx + (40 + R() * 60) * u, yy + u); c.stroke(); }
    ridge(H * 0.985, 2.4, 12);
    grain(c, W, H, 0.1); vig(c, W, H, 0.32);
    return { u: u, hz: hz, ship: ship, sx: sx, sy: sy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u;
    streaks(g, W, H, t, 40, 'rgba(255,255,255,0.8)', 3, 22, 7, d.hz, H, u);
    fallers(g, W, H, t, 26, 'rgba(255,255,255,0.8)', 0.6, 1.6 * u, 12, 0.7);
    addGlow(g, function () { glow(g, d.ship.stern[0], d.ship.stern[1], 18 * u, '#ffc880', 0.5 + 0.1 * sin(t * 6)); glow(g, d.sx, d.sy, 30 * u, '#fff0d8', 0.2 + 0.05 * sin(t)); });
  }
};


/* =============================================================== KELL: a frozen town at blue hour, warm windows, aurora */
BG.kell = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.5 : 0.44), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#060c1e'], [0.4, '#10224a'], [0.8, '#2a4a7a'], [1, '#5a7aa4']]);
    stars(c, R, 160, W, hz * 0.7, '#e6f0ff');
    /* aurora curtains */
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    for (k = 0; k < 3; k++) { var ay = hz * (0.18 + k * 0.1), ph = R() * 6, col = k === 1 ? '#7affc0' : '#3ad8a0';
      for (var x = 0; x < W; x += 2 * u) { var yy = ay + sin(x / (W * 0.22) + ph) * hz * 0.08 + sin(x / (W * 0.07) + ph * 2) * hz * 0.02, hh = hz * (0.1 + 0.08 * (0.5 + 0.5 * sin(x / (W * 0.13) + ph)));
        c.fillStyle = lin(c, 0, yy - hh, 0, yy, [[0, rgba('#a070ff', 0)], [0.6, rgba(col, 0.05)], [1, rgba(col, 0.16)]]); c.fillRect(x, yy - hh, 2 * u, hh); } }
    c.globalCompositeOperation = op;
    /* white mountains behind the town */
    var pk = [], px0 = -40 * u; while (px0 < W + 40 * u) { pk.push([px0, hz - (30 + R() * 70) * u * (wd ? 0.8 : 1.1)]); px0 += (30 + R() * 50) * u; }
    for (i = 0; i < pk.length - 1; i++) { var A = pk[i], Bp = pk[i + 1], mxp = (A[0] + Bp[0]) / 2, vy = hz - 8 * u;
      c.fillStyle = '#4a6490'; poly(c, [A[0], A[1], mxp, vy, Bp[0], Bp[1], Bp[0], hz + 1, A[0], hz + 1]); c.fill(); }
    for (i = 0; i < pk.length; i++) { var P = pk[i], hw = (hz - P[1]) * 0.9;
      c.fillStyle = '#5a76a4'; poly(c, [P[0] - hw, hz + 1, P[0], P[1], P[0] + hw, hz + 1]); c.fill();
      c.fillStyle = '#c8daf4'; poly(c, [P[0] - hw * 0.35, P[1] + (hz - P[1]) * 0.35, P[0], P[1], P[0] + hw * 0.12, P[1] + (hz - P[1]) * 0.3, P[0] - hw * 0.05, P[1] + (hz - P[1]) * 0.55]); c.fill();
      c.fillStyle = 'rgba(160,255,210,0.18)'; poly(c, [P[0] - hw, hz + 1, P[0], P[1], P[0] - hw * 0.1, hz + 1]); c.fill(); }
    fogBand(c, W, hz - 4 * u, 18 * u, '#9ab4d8', 0.35);
    /* the town: two rows of steep houses climbing either side of the street */
    var vx = W * 0.5, lights = [], smoke = [];
    vgrad(c, W, H, hz, H, [[0, '#5a7098'], [0.4, '#7890b8'], [1, '#aabcdc']]);
    function row(side, depthN) {
      for (var j = depthN - 1; j >= 0; j--) { var f = j / depthN, sc = 0.4 + pow(1 - f, 1.3) * 2.1, base = hz + (H - hz) * (0.04 + pow(1 - f, 1.2) * 0.5), w = 46 * u * sc, h = 40 * u * sc, rh = w * 0.62, off = (16 + pow(1 - f, 1.4) * 100) * u * (wd ? 2.3 : 1);
        var x = side < 0 ? vx - off - w : vx + off;
        var wall = mix('#3a4a6a', '#5a4a48', 1 - f), roofc = mix('#2a3450', '#3a2e30', 1 - f);
        var L = house(c, x, base, w, h, rh, { wall: wall, roof: roofc, hole: '#1a2236', win: '#ffc878', winP: 0.55, chim: 1 }, R, u);
        snowCap(c, x, base, w, rh, base - h, '#eef4ff', u * sc, R);
        c.fillStyle = 'rgba(255,255,255,0.75)'; for (var q = 0; q < 5; q++) { var ix = x + R() * w, il = (2 + R() * 6) * u * sc; poly(c, [ix - 1.2 * u * sc, base - h + 2 * u, ix + 1.2 * u * sc, base - h + 2 * u, ix, base - h + 2 * u + il]); c.fill(); }
        blob(c, x + w / 2, base + 2 * u * sc, w * 0.7, 5 * u * sc, '#e8f0fc', 0.9);
        lights = lights.concat(L); if (R() < 0.7) smoke.push([x + w * 0.73, base - h - rh * 0.6, sc]); } }
    /* the moot hall at the top of the street, its bell tower and a lit door */
    var hb = hz + (H - hz) * 0.05, hw = 40 * u * (wd ? 1.2 : 1), hh = 26 * u * (wd ? 1.2 : 1);
    c.fillStyle = '#3a4868'; c.fillRect(vx - hw, hb - hh, hw * 2, hh); c.fillStyle = '#2a3450'; poly(c, [vx - hw * 1.1, hb - hh, vx, hb - hh * 1.9, vx + hw * 1.1, hb - hh]); c.fill();
    snowCap(c, vx - hw, hb, hw * 2, hh * 0.9, hb - hh, '#e8f0fc', u, R);
    c.fillStyle = '#34405e'; c.fillRect(vx - 7 * u, hb - hh * 3.2, 14 * u, hh * 1.6); c.fillStyle = '#e8f0fc'; poly(c, [vx - 10 * u, hb - hh * 3.2, vx, hb - hh * 3.9, vx + 10 * u, hb - hh * 3.2]); c.fill();
    c.fillStyle = '#ffd090'; c.fillRect(vx - 3 * u, hb - hh * 2.9, 6 * u, 6 * u); c.fillRect(vx - 5 * u, hb - 12 * u, 10 * u, 12 * u);
    for (i = -2; i <= 2; i++) if (i) { c.fillStyle = '#ffc070'; c.fillRect(vx + i * hw * 0.38 - 2 * u, hb - hh * 0.7, 4 * u, 6 * u); }
    var hallL = [[vx, hb - 6 * u], [vx, hb - hh * 2.9 + 3 * u]];
    row(-1, 6); row(1, 6);
    /* the street: packed snow, a sled track, lamps */
    c.fillStyle = 'rgba(140,160,200,0.25)'; poly(c, [vx - 10 * u, hz + 6 * u, vx + 10 * u, hz + 6 * u, vx + W * 0.5, H, vx - W * 0.5, H]); c.fill();
    c.strokeStyle = 'rgba(110,130,180,0.35)'; c.lineWidth = max(1, 1.5 * u); for (i = -1; i <= 1; i += 2) { c.beginPath(); c.moveTo(vx + i * 3 * u, hz + 8 * u); c.quadraticCurveTo(vx + i * 30 * u, H * 0.8, vx + i * 60 * u + 20 * u, H); c.stroke(); }
    var lamps = [];
    for (k = 0; k < 3; k++) { var f2 = k / 3, sc2 = 0.4 + (1 - f2) * 0.9, lb = hz + (H - hz) * (0.1 + (1 - f2) * 0.5); [-1, 1].forEach(function (sd) { lamps.push(lampPost(c, vx + sd * (24 + (1 - f2) * 110) * u * (wd ? 1.4 : 1), lb, 50 * u * sc2, u * sc2, '#ffe0a0', '#1a2030')); }); }
    /* foreground drifts with blue shadows */
    [[-5, W * 0.4, H * 0.9], [W + 5, W * 0.62, H * 0.88]].forEach(function (dr) { c.fillStyle = '#c4d2ec'; c.beginPath(); c.moveTo(dr[0], H + 2); c.lineTo(dr[0], dr[2]); c.bezierCurveTo(dr[0] + (dr[1] - dr[0]) * 0.5, dr[2] - 6 * u, dr[1] - (dr[1] - dr[0]) * 0.2, H * 0.97, dr[1], H + 2); c.closePath(); c.fill();
      blob(c, dr[0] + (dr[1] - dr[0]) * 0.4, dr[2] + 4 * u, abs(dr[1] - dr[0]) * 0.4, 5 * u, '#ffffff', 0.5); });
    /* footprints up the street */
    c.fillStyle = 'rgba(100,120,170,0.35)'; for (i = 0; i < 14; i++) { var fy = H - i * i * 1.8 * u - i * 10 * u; if (fy < hz + 30 * u) break; var fs = 1 - (H - fy) / (H - hz); ell(c, vx + (i % 2 ? 6 : -6) * u * fs + sin(i) * 8 * u * fs, fy, 3 * u * fs + 0.5, 1.4 * u * fs + 0.3); c.fill(); }
    grain(c, W, H, 0.1); vig(c, W, H, 0.42);
    return { u: u, hz: hz, lights: lights.slice(0, 60).concat(hallL), smoke: smoke, lamps: lamps };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.lights.length; i++) glow(g, d.lights[i][0], d.lights[i][1], 9 * u, '#ffb050', 0.35 + 0.12 * sin(t * 1.7 + i * 2));
      for (i = 0; i < d.lamps.length; i++) { glow(g, d.lamps[i][0], d.lamps[i][1], 46 * u, '#ffb860', 0.28 + 0.03 * sin(t * 7 + i)); glow(g, d.lamps[i][0], d.lamps[i][1], 8 * u, '#fff0c8', 0.8); }
    });
    for (i = 0; i < d.smoke.length; i++) { var s = d.smoke[i]; for (var k = 0; k < 6; k++) { var q = (t * 0.12 + k / 6 + i * 0.13) % 1; blob(g, s[0] + q * 26 * u * s[2] + sin(t + k) * 3 * u, s[1] - q * 60 * u * s[2], (4 + q * 12) * u * s[2], (3 + q * 7) * u * s[2], '#b4c0d8', 0.3 * (1 - q) * min(1, q * 5)); } }
    fallers(g, W, H, t, 70, 'rgba(255,255,255,0.9)', 0.9, 1.8 * u, 23, 0.15);
  }
};

/* =============================================================== TITHEPOST: a lone white stone pillar in blowing snow */
BG.tithepost = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.56 : 0.5), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#7e8894'], [0.5, '#a8b0ba'], [1, '#d6dade']]);
    cloudBank(c, R, W, H * 0.03, hz * 0.7, 9, u, 'rgba(104,112,124,0.55)', 'rgba(220,224,230,0.4)', true, 0.7, 0.5);
    glow(c, W * 0.35, hz * 0.4, 200 * u, '#f4f2ea', 0.25);
    /* far ridges, ghostly through the snow */
    c.fillStyle = '#b4bac4'; c.beginPath(); c.moveTo(0, hz); for (var x = 0; x <= W; x += 8 * u) c.lineTo(x, hz - (14 + 10 * sin(x / (W * 0.2) + 2) + 6 * sin(x / (W * 0.06))) * u); c.lineTo(W, hz); c.fill();
    fogBand(c, W, hz, 20 * u, '#e6e8ec', 0.6);
    vgrad(c, W, H, hz, H, [[0, '#d8dce2'], [0.5, '#e6eaf0'], [1, '#f6f8fb']]);
    /* wind-carved snow ridges */
    for (i = 0; i < 70; i++) { var f = pow(R(), 1.2), y = hz + f * (H - hz), xx = R() * W, l = (20 + R() * 80) * u * (0.3 + f);
      c.fillStyle = 'rgba(150,160,184,' + (0.12 + R() * 0.12) + ')'; c.beginPath(); c.moveTo(xx, y); c.quadraticCurveTo(xx + l * 0.5, y - 3 * u * (0.3 + f), xx + l, y); c.quadraticCurveTo(xx + l * 0.5, y + 1.5 * u * (0.3 + f), xx, y); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(xx + l * 0.2, y - 2 * u * (0.3 + f), l * 0.5, max(0.6, 0.6 * u)); }
    /* a line of marker posts with red cords leading to the pillar */
    var px = W * (wd ? 0.6 : 0.58), pb = hz + (H - hz) * 0.12, cords = [];
    for (k = 0; k < 7; k++) { var f2 = k / 6, s = 0.25 + f2 * 1.6, mx = px + (W * 0.12 - px) * pow(f2, 1.2), my = pb + (H * 0.97 - pb) * pow(f2, 1.5), mh = 34 * u * s;
      c.fillStyle = 'rgba(120,130,150,0.3)'; ell(c, mx + 4 * u * s, my, 6 * u * s, 1.6 * u * s); c.fill();
      c.fillStyle = lin(c, mx - 2 * u * s, 0, mx + 2 * u * s, 0, [[0, '#4a4440'], [1, '#2a2624']]); c.fillRect(mx - 1.6 * u * s, my - mh, 3.2 * u * s, mh);
      c.fillStyle = '#f2f4f6'; c.fillRect(mx - 2.2 * u * s, my - mh - 1.5 * u * s, 4.4 * u * s, 2 * u * s);
      cords.push([mx + 1.6 * u * s, my - mh * 0.82, s]); }
    /* the pillar: tall, square, banded with carved measure marks */
    var pw = 16 * u * (wd ? 1.1 : 1.25), ph = (pb - H * 0.06) * (wd ? 1 : 0.92), ptop = pb - ph;
    c.fillStyle = 'rgba(110,120,140,0.3)'; poly(c, [px - pw, pb, px + pw * 1.2, pb, px + pw * 6, pb + 10 * u, px - pw * 0.4, pb + 12 * u]); c.fill();
    c.fillStyle = lin(c, px - pw, 0, px + pw, 0, [[0, '#ffffff'], [0.55, '#e8e8ea'], [0.56, '#b8bcc6'], [1, '#9aa0ae']]); poly(c, [px - pw, pb, px + pw, pb, px + pw * 0.78, ptop, px - pw * 0.78, ptop]); c.fill();
    c.fillStyle = '#f6f6f6'; poly(c, [px - pw * 0.78, ptop, px + pw * 0.78, ptop, px, ptop - pw * 1.3]); c.fill(); c.fillStyle = '#b0b6c2'; poly(c, [px + pw * 0.02, ptop, px + pw * 0.78, ptop, px, ptop - pw * 1.3]); c.fill();
    for (k = 1; k < 12; k++) { var by = pb - ph * k / 12, bw = pw * (1 - 0.22 * k / 12); c.fillStyle = k % 3 === 0 ? 'rgba(90,96,110,0.5)' : 'rgba(120,126,140,0.25)'; c.fillRect(px - bw, by, k % 3 === 0 ? bw * 2 : bw * 0.7, max(1, (k % 3 === 0 ? 1.4 : 0.8) * u)); }
    c.fillStyle = '#9a1e1e'; c.fillRect(px - pw * 0.95, pb - ph * 0.42, pw * 1.9, 2.5 * u); /* the red cord round it */
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.moveTo(px - pw * 1.4, pb + 2 * u); c.quadraticCurveTo(px - pw, pb - 10 * u, px - pw * 0.3, pb - 3 * u); c.quadraticCurveTo(px + pw * 0.6, pb - 8 * u, px + pw * 1.6, pb + 2 * u); c.fill(); /* drift at the foot */
    /* stones heaped round the foot (offerings) */
    for (i = 0; i < 9; i++) { var sx = px + (R() - 0.5) * pw * 3.4, sy = pb + R() * 6 * u; c.fillStyle = R() < 0.5 ? '#5a5650' : '#7a746c'; ell(c, sx, sy, (2 + R() * 3) * u, (1.5 + R() * 1.5) * u); c.fill(); c.fillStyle = '#ffffff'; ell(c, sx, sy - 1.2 * u, (1.5 + R() * 2) * u, 0.8 * u); c.fill(); }
    grain(c, W, H, 0.1); vig(c, W, H, 0.3);
    return { u: u, hz: hz, cords: cords, p: [px, pb, ph, pw] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    for (i = 0; i < d.cords.length; i++) { var cd = d.cords[i], s = cd[2], L = 14 * u * s; g.strokeStyle = '#a82424'; g.lineWidth = max(0.8, 1.2 * u * s); g.beginPath(); g.moveTo(cd[0], cd[1]);
      for (var k = 1; k <= 5; k++) { var f = k / 5; g.lineTo(cd[0] + f * L, cd[1] + f * L * 0.25 + sin(t * 9 + k * 1.3 + i) * 2.5 * u * s * f); } g.stroke(); }
    g.fillStyle = 'rgba(240,242,246,0.12)'; for (i = 0; i < 4; i++) { var x = ((t * 40 * (1 + i * 0.3) + i * 260) % (W + 600)) - 300; ell(g, x, d.hz + (10 + i * 30) * u, 260 * u, 16 * u); g.fill(); }
    streaks(g, W, H, t, 90, 'rgba(255,255,255,0.85)', 6, 26, 41, 0, H, u);
    fallers(g, W, H, t, 50, 'rgba(255,255,255,0.9)', 1.2, 2 * u, 5, 1.2);
  }
};

/* =============================================================== HUSH: a black shore, a black sea, one light far off */
BG.hush = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.46 : 0.42), i;
    vgrad(c, W, H, 0, hz, [[0, '#0e1015'], [0.6, '#22262f'], [1, '#424854']]);
    cloudBank(c, R, W, hz * 0.2, hz * 0.9, 8, u, 'rgba(18,20,26,0.7)', 'rgba(110,116,130,0.2)', false, 0.8, 0.5);
    /* the far headland, and the one light on it */
    var lx = W * (wd ? 0.72 : 0.74), ly = hz - 9 * u;
    c.fillStyle = '#16181d'; c.beginPath(); c.moveTo(W * 0.45, hz + 1); c.quadraticCurveTo(W * 0.62, hz - 16 * u, W * 0.8, hz - 12 * u); c.quadraticCurveTo(W * 0.95, hz - 10 * u, W + 5, hz - 22 * u); c.lineTo(W + 5, hz + 1); c.fill();
    c.fillStyle = '#0d0e12'; c.fillRect(lx - 6 * u, ly - 3 * u, 12 * u, 6 * u); poly(c, [lx - 7 * u, ly - 3 * u, lx + 7 * u, ly - 3 * u, lx, ly - 8 * u]); c.fill();
    c.fillStyle = '#ffd48a'; c.fillRect(lx - 1.2 * u, ly - 1.5 * u, 2.4 * u, 2.4 * u);
    /* black water, very still, the light laid across it */
    vgrad(c, W, H, hz, H, [[0, '#2a2e36'], [0.3, '#181b21'], [1, '#0c0d10']]);
    for (i = 0; i < 50; i++) { var f = i / 50, y = hz + 2 * u + pow(f, 1.4) * (H * 0.66 - hz), w = (2 + f * 14) * u * (0.4 + R()); c.fillStyle = 'rgba(255,200,130,' + (0.4 - f * 0.36) + ')'; c.fillRect(lx - w / 2 + (R() - 0.5) * 10 * u * f, y, w, max(1, 0.8 * u)); }
    ripples(c, W, hz + 2 * u, H * 0.66, R, u, 80, 'rgba(150,160,180,0.1)');
    fogBand(c, W, hz + 4 * u, 16 * u, '#4a505c', 0.5);
    /* the black sand shore curving in, a pale lace of foam at its edge */
    var sy = H * (wd ? 0.66 : 0.64);
    c.fillStyle = lin(c, 0, sy - 30 * u, 0, H, [[0, '#24252b'], [1, '#111114']]); c.beginPath(); c.moveTo(-5, sy - 34 * u); c.quadraticCurveTo(W * 0.4, sy - 8 * u, W * 0.7, sy + 6 * u); c.quadraticCurveTo(W * 0.9, sy + 14 * u, W + 5, sy + 8 * u); c.lineTo(W + 5, H + 5); c.lineTo(-5, H + 5); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(200,206,214,0.3)'; c.lineWidth = max(1, 1.4 * u); c.beginPath(); c.moveTo(-5, sy - 34 * u); c.quadraticCurveTo(W * 0.4, sy - 8 * u, W * 0.7, sy + 6 * u); c.quadraticCurveTo(W * 0.9, sy + 14 * u, W + 5, sy + 8 * u); c.stroke();
    c.fillStyle = 'rgba(60,64,72,0.3)'; for (i = 0; i < 260; i++) { var py = sy + pow(R(), 0.8) * (H - sy), pf = (py - sy) / (H - sy); ell(c, R() * W, py, (0.8 + R() * 2.5) * u * (0.4 + pf * 1.5), (0.5 + R()) * u * (0.4 + pf)); c.fill(); }
    /* a stranded timber and a few stones, almost lost in the dark */
    c.fillStyle = '#1a1a1e'; c.save(); c.translate(W * 0.28, H * 0.84); c.rotate(-0.12); c.fillRect(-70 * u, -5 * u, 140 * u, 10 * u); c.fillStyle = 'rgba(150,156,168,0.12)'; c.fillRect(-70 * u, -5 * u, 140 * u, 1.5 * u); c.restore();
    for (i = 0; i < 6; i++) { var bx = R() * W, by = H * (0.78 + R() * 0.2); c.fillStyle = '#16161a'; ell(c, bx, by, (6 + R() * 12) * u, (3 + R() * 5) * u); c.fill(); c.fillStyle = 'rgba(150,156,170,0.12)'; ell(c, bx - 2 * u, by - 2 * u, (3 + R() * 6) * u, 1.2 * u); c.fill(); }
    grain(c, W, H, 0.14); vig(c, W, H, 0.55);
    return { u: u, hz: hz, l: [lx, ly], sy: sy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, fl = 0.85 + 0.15 * sin(t * 3) * sin(t * 7.3);
    addGlow(g, function () { glow(g, d.l[0], d.l[1], 60 * u, '#ffb060', 0.3 * fl); glow(g, d.l[0], d.l[1], 10 * u, '#fff0c8', 0.9 * fl); });
    var sw = (sin(t * 0.5) * 0.5 + 0.5) * 8 * u; g.strokeStyle = 'rgba(210,214,222,' + (0.12 + 0.12 * sin(t * 0.5 + 1)) + ')'; g.lineWidth = max(1, 2 * u);
    g.beginPath(); g.moveTo(-5, d.sy - 34 * u - sw); g.quadraticCurveTo(W * 0.4, d.sy - 8 * u - sw, W * 0.7, d.sy + 6 * u - sw * 0.6); g.quadraticCurveTo(W * 0.9, d.sy + 14 * u - sw * 0.5, W + 5, d.sy + 8 * u - sw * 0.5); g.stroke();
    g.fillStyle = 'rgba(60,64,76,0.12)'; for (var i = 0; i < 3; i++) { var x = ((t * 5 * (1 + i * 0.5) + i * 400) % (W + 600)) - 300; ell(g, x, d.hz + (14 + i * 24) * u, 300 * u, 14 * u); g.fill(); }
  }
};

/* =============================================================== UNLITCAMP: a cave camp with no fire, kept by sound (strings of shells) */
BG.unlitcamp = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), i, k;
    var ax = W * 0.5, aw = W * (wd ? 0.44 : 0.5), atop = H * (wd ? 0.08 : 0.12), abase = H * (wd ? 0.7 : 0.66), fx = ax + aw * 0.12, fy = 0;
    c.fillStyle = rad(c, fx, H * 0.5, 0, max(W, H) * 0.7, [[0, '#3e3e52'], [0.5, '#26252f'], [1, '#14131a']]); c.fillRect(0, 0, W, H);
    for (k = 0; k < 16; k++) { var sy0 = H * 0.1 + k * H * 0.032; c.strokeStyle = rgba('#9a9ab8', 0.04 + R() * 0.05); c.lineWidth = max(1, (1 + R() * 2) * u); c.beginPath(); for (var x = 0; x <= W; x += 14 * u) c.lineTo(x, sy0 + sin(x / (W * 0.2) + k) * 8 * u + (R() - 0.5) * 3 * u); c.stroke(); }
    /* floor of the camp */
    var fl = H * (wd ? 0.58 : 0.6); c.fillStyle = lin(c, 0, fl, 0, H, [[0, '#26242e'], [1, '#121118']]); c.beginPath(); c.moveTo(0, fl + 10 * u); c.quadraticCurveTo(W * 0.5, fl - 14 * u, W, fl + 6 * u); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    glowE(c, fx + 10 * u, H * 0.74, 120 * u, 20 * u, '#9aa0c8', 0.18);
    /* the near rock round us: an arch of black stone, teeth of stalactites, a crack of daylight in the roof */
    var arch = []; for (i = 0; i <= 40; i++) { var an = PI + PI * i / 40, nz = 1 + (R() - 0.5) * 0.08 + 0.04 * sin(i * 1.3); arch.push([ax + cos(an) * aw * nz, abase + sin(an) * (abase - atop) * nz]); }
    c.beginPath(); c.rect(-5, -5, W + 10, H + 10); c.moveTo(arch[0][0], H + 5); for (i = 0; i < arch.length; i++) c.lineTo(arch[i][0], arch[i][1]); c.lineTo(arch[arch.length - 1][0], H + 5); c.closePath();
    c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0a0910'], [0.5, '#121119'], [1, '#08080c']]); c.fill('evenodd');
    c.strokeStyle = 'rgba(150,150,190,0.22)'; c.lineWidth = max(1, 2 * u); c.beginPath(); c.moveTo(arch[0][0], H); for (i = 0; i < arch.length; i++) c.lineTo(arch[i][0], arch[i][1]); c.lineTo(arch[arch.length - 1][0], H); c.stroke();
    for (i = 3; i < arch.length - 3; i++) { if (R() < 0.35) continue; var A = arch[i], sl = (6 + R() * 26) * u * (1 - abs(i - 20) / 30), sw2 = (3 + R() * 5) * u; c.fillStyle = '#0e0d14'; poly(c, [A[0] - sw2, A[1] - 2 * u, A[0] + sw2, A[1] - 2 * u, A[0] + (R() - 0.5) * 3 * u, A[1] + sl]); c.fill(); c.fillStyle = 'rgba(150,150,190,0.14)'; poly(c, [A[0] - sw2, A[1] - 1 * u, A[0] - sw2 * 0.4, A[1] - 1 * u, A[0], A[1] + sl * 0.9]); c.fill(); }
    var ft = abase - (abase - atop) * 0.98; c.fillStyle = '#9aa0b8'; c.beginPath(); c.moveTo(fx - 2 * u, 0); c.lineTo(fx + 5 * u, 0); c.lineTo(fx + 9 * u, ft * 0.5); c.lineTo(fx + 3 * u, ft + 4 * u); c.lineTo(fx - 1 * u, ft * 0.6); c.closePath(); c.fill();
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    c.fillStyle = lin(c, 0, ft, 0, H * 0.78, [[0, 'rgba(150,160,200,0.24)'], [1, 'rgba(150,160,200,0)']]); poly(c, [fx - 2 * u, ft, fx + 6 * u, ft, fx + 80 * u, H * 0.78, fx - 50 * u, H * 0.78]); c.fill();
    c.globalCompositeOperation = op;
    /* stalagmites and posts carry the sound lines */
    var posts = [[W * 0.12, H * 0.7, 1.2], [W * 0.36, fl + 2 * u, 0.7], [W * 0.62, fl - 2 * u, 0.6], [W * 0.88, H * 0.72, 1.3], [W * 0.5, H * 0.9, 1.7]];
    posts.forEach(function (p) { var s = p[2], h = 70 * u * s; c.fillStyle = lin(c, p[0] - 9 * u * s, 0, p[0] + 9 * u * s, 0, [[0, '#2e2c3a'], [0.4, '#4a4858'], [1, '#18171f']]); poly(c, [p[0] - 10 * u * s, p[1], p[0] - 3 * u * s, p[1] - h, p[0] + 2 * u * s, p[1] - h * 0.96, p[0] + 10 * u * s, p[1]]); c.fill(); p.push(p[1] - h * 0.8); });
    /* low tents made of hides over bone frames, no fire anywhere */
    [[W * 0.24, fl + 24 * u, 1], [W * 0.74, fl + 20 * u, 0.85], [W * 0.46, fl + 6 * u, 0.6]].forEach(function (tn) { var x = tn[0], y = tn[1], s = tn[2];
      c.fillStyle = 'rgba(0,0,0,0.35)'; ell(c, x, y + 2 * u, 40 * u * s, 6 * u * s); c.fill();
      c.fillStyle = lin(c, x - 36 * u * s, 0, x + 36 * u * s, 0, [[0, '#3a3440'], [0.45, '#5a5262'], [1, '#2a2630']]); c.beginPath(); c.moveTo(x - 36 * u * s, y); c.quadraticCurveTo(x - 10 * u * s, y - 48 * u * s, x, y - 46 * u * s); c.quadraticCurveTo(x + 10 * u * s, y - 48 * u * s, x + 36 * u * s, y); c.closePath(); c.fill();
      c.fillStyle = '#0e0d12'; c.beginPath(); c.moveTo(x - 8 * u * s, y); c.quadraticCurveTo(x, y - 26 * u * s, x + 8 * u * s, y); c.fill();
      c.strokeStyle = 'rgba(200,190,170,0.35)'; c.lineWidth = max(0.8, u * s); c.beginPath(); c.moveTo(x - 4 * u * s, y - 44 * u * s); c.lineTo(x - 2 * u * s, y - 56 * u * s); c.moveTo(x + 4 * u * s, y - 44 * u * s); c.lineTo(x + 3 * u * s, y - 55 * u * s); c.stroke(); });
    /* bedrolls and stacked stones */
    for (i = 0; i < 6; i++) { var bx = W * (0.1 + R() * 0.8), by = fl + (30 + R() * 80) * u; c.fillStyle = R() < 0.5 ? '#3a3036' : '#2c2a34'; ell(c, bx, by, (16 + R() * 10) * u, 4 * u); c.fill(); c.fillStyle = 'rgba(160,160,190,0.12)'; ell(c, bx - 4 * u, by - 1.5 * u, 10 * u, 1.2 * u); c.fill(); }
    for (i = 0; i < 4; i++) { var cx2 = W * (0.15 + R() * 0.7), cy2 = H * (0.82 + R() * 0.12); for (k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#3a3846' : '#2e2c38'; ell(c, cx2, cy2 - k * 4 * u, (7 - k * 1.3) * u, 2.4 * u); c.fill(); } }
    /* tally scratches on the near wall */
    c.strokeStyle = 'rgba(200,200,220,0.25)'; c.lineWidth = max(0.8, u); for (i = 0; i < 18; i++) { var tx = W * 0.03 + (i % 6) * 4 * u + floor(i / 6) * 30 * u, ty = H * 0.4 + floor(i / 6) * 8 * u; if ((i % 6) === 5) { c.beginPath(); c.moveTo(tx - 22 * u, ty + 8 * u); c.lineTo(tx + 2 * u, ty); c.stroke(); } else { c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + u, ty + 10 * u); c.stroke(); } }
    grain(c, W, H, 0.14); vig(c, W, H, 0.6);
    var lines = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 3]].map(function (pr) { return [posts[pr[0]][0], posts[pr[0]][3], posts[pr[1]][0], posts[pr[1]][3]]; });
    return { u: u, lines: lines, fx: fx, fl: fl };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, k;
    for (i = 0; i < d.lines.length; i++) { var L = d.lines[i], sag = 26 * u + sin(t * 0.8 + i) * 2 * u; g.strokeStyle = 'rgba(180,176,190,0.45)'; g.lineWidth = max(0.7, 0.8 * u); g.beginPath(); g.moveTo(L[0], L[1]); g.quadraticCurveTo((L[0] + L[2]) / 2, (L[1] + L[3]) / 2 + sag * 2, L[2], L[3]); g.stroke();
      for (k = 1; k < 8; k++) { var f = k / 8, x = (1 - f) * (1 - f) * L[0] + 2 * f * (1 - f) * (L[0] + L[2]) / 2 + f * f * L[2], y = (1 - f) * (1 - f) * L[1] + 2 * f * (1 - f) * ((L[1] + L[3]) / 2 + sag * 2) + f * f * L[3], sw = sin(t * 2 + k * 1.7 + i) * 0.3;
        g.save(); g.translate(x, y); g.rotate(sw); g.strokeStyle = 'rgba(180,176,190,0.4)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 6 * u); g.stroke(); g.fillStyle = k % 2 ? '#d8d0c0' : '#b8b4c8'; ell(g, 0, 8 * u, 2.2 * u, 3 * u); g.fill(); g.restore(); } }
    var R2 = RNG(19); g.fillStyle = 'rgba(200,206,230,0.6)'; for (i = 0; i < 30; i++) { var bx = d.fx - 40 * u + R2() * 120 * u, by = H * 0.12 + ((R2() * H * 0.6 + t * 4 * (0.5 + R2())) % (H * 0.6)); g.globalAlpha = 0.2 + 0.4 * abs(sin(t + i)); g.fillRect(bx + (by - H * 0.12) * 0.1, by, 1.2 * u, 1.2 * u); } g.globalAlpha = 1;
    var q = (t * 0.4) % 1; g.strokeStyle = 'rgba(160,170,210,' + (0.3 * (1 - q)) + ')'; g.lineWidth = max(0.8, u); ell(g, d.fx + 10 * u, H * 0.76, 4 * u + q * 30 * u, 1 * u + q * 6 * u); g.stroke();
  }
};


/* =============================================================== PRESSOUT: the white machine-city on its sea cliff */
BG.pressout = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.62 : 0.6), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#7c8a9c'], [0.5, '#b2bcc8'], [1, '#d8dde2']]);
    cloudBank(c, R, W, H * 0.04, hz * 0.6, 8, u, 'rgba(140,150,166,0.5)', 'rgba(240,244,250,0.5)', true);
    glow(c, W * 0.2, H * 0.1, 220 * u, '#ffffff', 0.25);
    /* sea */
    vgrad(c, W, H, hz, H, [[0, '#9aa6b4'], [0.4, '#5a6a7e'], [1, '#2a3646']]);
    ripples(c, W, hz + 2 * u, H, R, u, 90, 'rgba(230,240,250,0.1)');
    /* the cliff: a great grey wall of rock from the right, white city crowded on top */
    var cx0 = W * (wd ? 0.34 : 0.2), ctop = H * (wd ? 0.5 : 0.42), pipes = [], lamps = [];
    var edge = []; for (var y = H + 5; y > ctop; y -= 8 * u) edge.push([cx0 - 20 * u * ((y - ctop) / (H - ctop)) + (R() - 0.5) * 10 * u + sin(y / (30 * u)) * 6 * u, y]);
    c.beginPath(); c.moveTo(W + 5, H + 5); for (i = 0; i < edge.length; i++) c.lineTo(edge[i][0], edge[i][1]); c.lineTo(cx0 + 4 * u, ctop); c.lineTo(W + 5, ctop - 4 * u); c.closePath();
    c.fillStyle = lin(c, cx0, 0, W, 0, [[0, '#9a9ea8'], [0.12, '#7a7e88'], [0.6, '#666a74'], [1, '#4a4e58']]); c.fill();
    c.save(); c.clip();
    for (k = 0; k < 18; k++) { var sy0 = ctop + 8 * u + k * (H - ctop) / 18 + (R() - 0.5) * 6 * u, bandH = (H - ctop) / 18 * (0.4 + R() * 0.5);
      c.fillStyle = k % 2 ? 'rgba(30,34,44,0.16)' : 'rgba(255,255,255,0.05)'; c.beginPath(); c.moveTo(cx0 - 40 * u, sy0); for (var bx = cx0 - 40 * u; bx <= W + 10; bx += 20 * u) c.lineTo(bx, sy0 + sin(bx / (60 * u) + k) * 3 * u + (bx - cx0) * 0.02); for (bx = W + 10; bx >= cx0 - 40 * u; bx -= 20 * u) c.lineTo(bx, sy0 + bandH + sin(bx / (50 * u) + k) * 3 * u + (bx - cx0) * 0.02); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = max(0.6, 0.8 * u); c.beginPath(); c.moveTo(cx0 - 40 * u, sy0); c.lineTo(W, sy0 + (W - cx0) * 0.02); c.stroke(); }
    c.strokeStyle = 'rgba(30,34,44,0.35)'; c.lineWidth = max(1, 1.2 * u); for (i = 0; i < 30; i++) { var sx = cx0 + R() * (W - cx0), sy = ctop + R() * (H - ctop); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + (R() - 0.5) * 10 * u, sy + (14 + R() * 40) * u); c.stroke(); }
    c.fillStyle = lin(c, 0, ctop, 0, H, [[0, 'rgba(255,255,255,0.06)'], [1, 'rgba(10,20,30,0.45)']]); c.fillRect(0, ctop, W, H - ctop);
    /* outfall pipes bending down the face, rust-free and white */
    for (i = 0; i < 3; i++) { var px = cx0 + (W - cx0) * (0.18 + i * 0.3), pw = (4 + R() * 2) * u, kx = px + (R() - 0.5) * 50 * u, ky = ctop + (H - ctop) * (0.3 + R() * 0.3);
      c.lineCap = 'round'; c.strokeStyle = '#8a929e'; c.lineWidth = pw * 2 + 2 * u; c.beginPath(); c.moveTo(px, ctop - 2 * u); c.lineTo(px, ky - 20 * u); c.quadraticCurveTo(px, ky, kx, ky + 20 * u); c.lineTo(kx, H + 10); c.stroke();
      c.strokeStyle = '#f4f6f8'; c.lineWidth = pw * 2; c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = pw * 0.6; c.stroke(); c.lineCap = 'butt';
      pipes.push([px, ctop, ky, kx]); }
    c.restore();
    c.strokeStyle = 'rgba(240,244,250,0.4)'; c.lineWidth = max(1, 1.4 * u); c.beginPath(); for (i = 0; i < edge.length; i++) c.lineTo(edge[i][0], edge[i][1]); c.stroke();
    /* a hazy back row of the city, then the near row */
    var hx = cx0 + 10 * u; while (hx < W) { var hw = (12 + R() * 26) * u, hh = (60 + R() * 110) * u * (wd ? 0.7 : 1); c.fillStyle = '#c8d0da'; c.fillRect(hx, ctop - hh, hw, hh); if (R() < 0.3) { c.beginPath(); c.arc(hx + hw / 2, ctop - hh, hw / 2, PI, TAU); c.fill(); } hx += hw + R() * 6 * u; }
    fogBand(c, W, ctop - 40 * u, 40 * u, '#d8dee6', 0.45);
    /* the city: white blocks, domes, towers, chimneys stepping up */
    var x = cx0 - 4 * u; while (x < W) { var bw = (14 + R() * 30) * u, bh = (14 + R() * 60) * u * (0.6 + (x - cx0) / (W - cx0) * 0.6) * (wd ? 0.75 : 1), bt = ctop - bh;
      c.fillStyle = lin(c, x, 0, x + bw, 0, [[0, '#ffffff'], [0.6, '#e8ecf0'], [1, '#b4bcc8']]); c.fillRect(x, bt, bw + 1, bh + 2);
      var r = R(); if (r < 0.25) { c.beginPath(); c.arc(x + bw / 2, bt, bw / 2, PI, TAU); c.fill(); } else if (r < 0.45) { c.fillRect(x + bw * 0.35, bt - bh * 0.6, bw * 0.3, bh * 0.6); poly(c, [x + bw * 0.3, bt - bh * 0.6, x + bw * 0.7, bt - bh * 0.6, x + bw / 2, bt - bh * 0.8]); c.fill(); }
      else if (r < 0.65) { c.fillStyle = '#c8ced8'; c.fillRect(x + bw * 0.6, bt - 26 * u, 6 * u, 26 * u); pipes.push([x + bw * 0.6 + 3 * u, bt - 26 * u, -1]); }
      c.fillStyle = 'rgba(120,220,255,0.55)'; for (k = 0; k < 4; k++) if (R() < 0.6) { var ly = bt + 6 * u + k * 10 * u; if (ly < ctop - 3 * u) { c.fillRect(x + 2 * u, ly, bw - 4 * u, max(1, u)); if (R() < 0.3) lamps.push([x + bw / 2, ly]); } }
      x += bw + R() * 3 * u; }
    /* a white causeway road climbing the cliff to the gate */
    /* near rocks with surf */
    c.fillStyle = '#2e323c'; c.beginPath(); c.moveTo(-5, H); c.lineTo(-5, H * 0.86); c.lineTo(W * 0.1, H * 0.84); c.lineTo(W * 0.24, H * 0.9); c.lineTo(W * 0.3, H + 5); c.closePath(); c.fill();
    c.fillStyle = 'rgba(240,246,250,0.6)'; for (i = 0; i < 14; i++) { ell(c, W * (0.05 + R() * 0.3), H * (0.88 + R() * 0.1), (4 + R() * 12) * u, (1 + R() * 2) * u); c.fill(); }
    fogBand(c, W, ctop + 40 * u, 30 * u, '#e8ecf0', 0.25);
    grain(c, W, H, 0.08); vig(c, W, H, 0.3);
    return { u: u, hz: hz, pipes: pipes, lamps: lamps.slice(0, 30), ctop: ctop };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    for (i = 0; i < d.pipes.length; i++) { var p = d.pipes[i]; if (p[2] < 0) { for (var k = 0; k < 6; k++) { var q = (t * 0.15 + k / 6 + i * 0.21) % 1; blob(g, p[0] - q * 30 * u + sin(t + k) * 4 * u, p[1] - q * 90 * u, (6 + q * 22) * u, (5 + q * 14) * u, '#ffffff', 0.5 * (1 - q) * min(1, q * 6)); } } }
    addGlow(g, function () {
      for (i = 0; i < d.pipes.length; i++) { var p = d.pipes[i]; if (p[2] < 0) continue; var q = (t * 0.3 + i * 0.27) % 1, yy = p[1] + q * (H - p[1]), xx = yy < p[2] ? p[0] : p[3]; glowE(g, xx, yy, 7 * u, 22 * u, '#8ae8ff', 0.6); }
      for (i = 0; i < d.lamps.length; i++) glow(g, d.lamps[i][0], d.lamps[i][1], 8 * u, '#8ae8ff', 0.3 + 0.2 * sin(t * 2 + i));
    });
    shimmer(g, W, d.hz + 4 * u, H, t, u, 20, 'rgba(255,255,255,0.3)', 8);
    birds(g, t, W, H, u, 5, H * 0.12, 'rgba(60,64,76,0.6)', 8);
  }
};

/* =============================================================== PRESSIN: inside the Press: white floors, light running in glass pipes */
BG.pressin = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), Rm = room(W, H, 0.46), P = Rm.p, zb = 9, Yf = 1, Yc = -1.3, i, k, z;
    c.fillStyle = '#eef2f6'; c.fillRect(0, 0, W, H);
    quad(c, P(-1.3, Yc, 1), P(1.3, Yc, 1), P(1.3, Yc, zb), P(-1.3, Yc, zb)); c.fillStyle = lin(c, 0, 0, 0, P(0, Yc, zb)[1], [[0, '#a4aebc'], [1, '#dfe4ea']]); c.fill();
    quad(c, P(-1.3, Yf, zb), P(1.3, Yf, zb), P(1.3, Yf, 1), P(-1.3, Yf, 1)); c.fillStyle = lin(c, 0, P(0, Yf, zb)[1], 0, H, [[0, '#e6eaee'], [1, '#c4cad4']]); c.fill();
    [-1.3, 1.3].forEach(function (X) { quad(c, P(X, Yc, 1), P(X, Yc, zb), P(X, Yf, zb), P(X, Yf, 1)); c.fillStyle = lin(c, P(X, 0, 1)[0], 0, P(X, 0, zb)[0], 0, [[0, '#b8c0cc'], [1, '#eef2f6']]); c.fill();
      for (z = 1.2; z < zb; z += 0.9) { quad(c, P(X, Yc, z), P(X, Yc, z + 0.06), P(X, Yf, z + 0.06), P(X, Yf, z)); c.fillStyle = 'rgba(120,130,150,0.3)'; c.fill();
        quad(c, P(X, -0.3, z + 0.15), P(X, -0.3, z + 0.75), P(X, 0.6, z + 0.75), P(X, 0.6, z + 0.15)); c.fillStyle = 'rgba(150,160,180,0.25)'; c.fill();
        quad(c, P(X, 0.62, z + 0.15), P(X, 0.62, z + 0.75), P(X, 0.66, z + 0.75), P(X, 0.66, z + 0.15)); c.fillStyle = 'rgba(80,220,255,0.6)'; c.fill(); } });
    /* far end: a tall bright doorway and the press itself, a pale piston */
    var e0 = P(-0.35, Yf, zb), e1 = P(0.35, -0.9, zb); c.fillStyle = '#ffffff'; c.fillRect(e0[0], e1[1], e1[0] - e0[0], e0[1] - e1[1]);
    glow(c, (e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2, 120 * u, '#c8f4ff', 0.5);
    var pp = P(0, -0.9, zb * 0.98), pb2 = P(0, Yf, zb * 0.98); c.fillStyle = lin(c, pp[0] - 10 * u, 0, pp[0] + 10 * u, 0, [[0, '#a8b0bc'], [0.5, '#f4f6f8'], [1, '#98a0ac']]); c.fillRect(pp[0] - 9 * u, pp[1], 18 * u, (pb2[1] - pp[1]) * 0.55);
    /* floor: big white tiles with glowing seams down the middle */
    for (i = -6; i <= 6; i++) { var a = P(i * 1.3 / 6, Yf, zb), b = P(i * 1.3 / 6, Yf, 1); c.strokeStyle = 'rgba(150,160,176,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    for (z = 1; z < zb; z *= 1.18) { var fa = P(-1.3, Yf, z), fb = P(1.3, Yf, z); c.beginPath(); c.moveTo(fa[0], fa[1]); c.lineTo(fb[0], fb[1]); c.stroke(); }
    var seams = []; [-0.22, 0.22].forEach(function (X) { var a2 = P(X, Yf, zb), b2 = P(X, Yf, 1.05); c.strokeStyle = 'rgba(90,220,255,0.75)'; c.lineWidth = max(1, 1.5 * u); c.beginPath(); c.moveTo(a2[0], a2[1]); c.lineTo(b2[0], b2[1]); c.stroke(); seams.push([a2, b2]); });
    /* reflections of the doorway on the polished floor */
    var r0 = P(-0.35, Yf, zb), r1 = P(0.35, Yf, zb), r2 = P(0.8, Yf, 2), r3 = P(-0.8, Yf, 2); quad(c, r0, r1, r2, r3); c.fillStyle = lin(c, 0, r0[1], 0, r2[1], [[0, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']]); c.fill();
    /* light pipes along the ceiling */
    var tubes = []; [-0.9, -0.3, 0.3, 0.9].forEach(function (X) { var a3 = P(X, Yc + 0.08, zb), b3 = P(X, Yc + 0.08, 1); c.strokeStyle = 'rgba(200,240,255,0.9)'; c.lineWidth = max(1, 3 * u); c.beginPath(); c.moveTo(a3[0], a3[1]); c.lineTo(b3[0], b3[1]); c.stroke(); c.strokeStyle = '#40c8f0'; c.lineWidth = max(1, 1.2 * u); c.stroke(); tubes.push([a3, b3]);
      for (z = 1.3; z < zb; z += 0.9) { var h0 = P(X, Yc, z), h1 = P(X, Yc + 0.1, z); c.strokeStyle = 'rgba(100,110,130,0.5)'; c.lineWidth = max(0.8, u); c.beginPath(); c.moveTo(h0[0], h0[1]); c.lineTo(h1[0], h1[1]); c.stroke(); } });
    /* side machines: white housings with gauges, near the viewer */
    [-1, 1].forEach(function (sd) { var mx = sd < 0 ? 0 : W - W * 0.22, mw = W * 0.22, my = H * 0.6, mh = H * 0.4;
      c.fillStyle = lin(c, mx, 0, mx + mw, 0, sd < 0 ? [[0, '#c8ced8'], [1, '#f8fafc']] : [[0, '#f8fafc'], [1, '#c0c6d0']]); c.fillRect(mx, my, mw, mh);
      c.fillStyle = 'rgba(100,110,130,0.35)'; c.fillRect(mx, my, mw, 2 * u); for (k = 0; k < 3; k++) c.fillRect(mx + mw * 0.1, my + mh * (0.2 + k * 0.25), mw * 0.8, max(1, u));
      var gx = mx + mw / 2, gy = my + mh * 0.12; circ(c, gx, gy, 9 * u); c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = '#8a92a0'; c.lineWidth = max(1, 1.5 * u); c.stroke(); c.strokeStyle = '#d03030'; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + 6 * u, gy - 4 * u); c.stroke(); });
    vig(c, W, H, 0.22); grain(c, W, H, 0.06);
    return { u: u, tubes: tubes, seams: seams, door: [(e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2], pp: [pp[0], pp[1], (pb2[1] - pp[1])] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, k;
    addGlow(g, function () {
      var all = d.tubes.concat(d.seams); for (i = 0; i < all.length; i++) { var a = all[i][0], b = all[i][1]; for (k = 0; k < 3; k++) { var q = pow((t * 0.25 + k / 3 + i * 0.17) % 1, 1.6), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; glow(g, x, y, (4 + q * 22) * u, '#9af0ff', 0.6); } }
      glow(g, d.door[0], d.door[1], 60 * u, '#ffffff', 0.25 + 0.05 * sin(t * 3));
    });
    var py = (sin(t * 1.4) * 0.5 + 0.5) * d.pp[2] * 0.3; g.fillStyle = '#e4e8ee'; g.fillRect(d.pp[0] - 14 * u, d.pp[1] + d.pp[2] * 0.55 + py - 4 * u, 28 * u, 6 * u);
    motes(g, W, H, t, 26, '#ffffff', H * 0.2, H * 0.9, 0.3, 1.3 * u, 71);
  }
};

/* =============================================================== FLOODCAMP: tents on the cliff top, the drowned valley below */
BG.floodcamp = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.4 : 0.36), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#3c4250'], [0.5, '#6a6e78'], [0.85, '#a89a8c'], [1, '#c8a888']]);
    cloudBank(c, R, W, H * 0.02, hz * 0.8, 9, u, 'rgba(60,64,76,0.6)', 'rgba(220,190,160,0.3)', false, 0.8, 0.5);
    glow(c, W * 0.7, hz, 200 * u, '#ffc890', 0.25);
    /* the flooded valley: brown water filling the land, roofs and trees standing out of it */
    vgrad(c, W, H, hz, H * 0.72, [[0, '#c4b4a0'], [0.25, '#94887a'], [1, '#5e564c']]);
    for (i = 0; i < 26; i++) { var sf = pow(R(), 1.3), syy = hz + 4 * u + sf * (H * 0.6 - hz); c.fillStyle = 'rgba(240,220,190,' + (0.08 + R() * 0.12) + ')'; c.fillRect(R() * W, syy, (30 + R() * 120) * u * (0.4 + sf), max(1, (0.8 + sf) * u)); }
    [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? -5 : W + 5; c.fillStyle = sd < 0 ? '#4a5244' : '#424a3e'; c.beginPath(); c.moveTo(x0, hz - 20 * u); c.quadraticCurveTo(x0 - sd * W * 0.2, hz - 6 * u, x0 - sd * W * 0.34, hz + 40 * u); c.lineTo(x0 - sd * W * 0.3, hz + 46 * u); c.lineTo(x0, hz + 60 * u); c.closePath(); c.fill(); });
    c.fillStyle = '#5a6a5a'; c.beginPath(); c.moveTo(0, hz); for (var x = 0; x <= W; x += 10 * u) c.lineTo(x, hz - (8 + 6 * sin(x / (W * 0.1)) + 4 * sin(x / (W * 0.03))) * u); c.lineTo(W, hz); c.fill();
    for (i = 0; i < 40; i++) { var f = pow(R(), 1.5), y = hz + 6 * u + f * (H * 0.6 - hz), s = 0.3 + f * 1.3, xx = R() * W;
      if (R() < 0.55) { c.fillStyle = '#3a302a'; poly(c, [xx - 12 * u * s, y, xx, y - 9 * u * s, xx + 12 * u * s, y]); c.fill(); c.fillStyle = 'rgba(200,180,150,0.3)'; poly(c, [xx - 12 * u * s, y, xx, y - 9 * u * s, xx - 1 * u * s, y - 8 * u * s, xx - 11 * u * s, y]); c.fill(); }
      else { c.fillStyle = '#3a4434'; ell(c, xx, y - 6 * u * s, 8 * u * s, 6 * u * s); c.fill(); c.fillRect(xx - 0.8 * u * s, y - 3 * u * s, 1.6 * u * s, 3 * u * s); }
      c.fillStyle = 'rgba(220,200,170,0.25)'; c.fillRect(xx - 14 * u * s, y, 28 * u * s, max(1, 0.8 * u)); }
    ripples(c, W, hz + 4 * u, H * 0.7, R, u, 70, 'rgba(230,210,180,0.1)');
    fogBand(c, W, hz + 10 * u, 20 * u, '#b8aa98', 0.3);
    /* the cliff edge and the camp on top of it */
    var ce = H * (wd ? 0.6 : 0.58); c.fillStyle = lin(c, 0, ce - 20 * u, 0, H, [[0, '#4a4a36'], [0.1, '#3a3a2c'], [1, '#22221a']]); c.beginPath(); c.moveTo(-5, ce + 10 * u); for (x = 0; x <= W + 10; x += 12 * u) c.lineTo(x, ce - sin(x / (W * 0.3)) * 10 * u + (R() - 0.5) * 4 * u); c.lineTo(W + 5, H + 5); c.lineTo(-5, H + 5); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(160,150,110,0.4)'; c.lineWidth = max(1, 1.2 * u); for (i = 0; i < 80; i++) { var gx = R() * W, gy = ce + R() * (H - ce); c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (R() - 0.5) * 3 * u, gy - (3 + R() * 5) * u); c.stroke(); }
    /* plank walkways over the mud, puddles holding the sky */
    for (i = 0; i < 10; i++) { var py = ce + (H - ce) * (0.15 + R() * 0.85), pf = (py - ce) / (H - ce); c.fillStyle = 'rgba(180,170,160,0.35)'; ell(c, R() * W, py, (10 + R() * 26) * u * (0.5 + pf), (1.5 + R() * 2) * u * (0.5 + pf)); c.fill(); }
    c.fillStyle = '#5a4a36'; for (k = 0; k < 9; k++) { var wy = H * 0.98 - k * (H - ce) * 0.1, ws = 1 - k * 0.07; c.save(); c.translate(W * 0.5 + sin(k * 0.6) * 20 * u, wy); c.rotate((R() - 0.5) * 0.1); c.fillRect(-26 * u * ws, -3 * u * ws, 52 * u * ws, 6 * u * ws); c.fillStyle = 'rgba(255,220,170,0.2)'; c.fillRect(-26 * u * ws, -3 * u * ws, 52 * u * ws, 1.2 * u); c.fillStyle = '#5a4a36'; c.restore(); }
    /* tents: patched canvas, guy ropes, a lamp in some */
    var fires = [], tl2 = [];
    var tents = [[0.12, 0.2, 1.1], [0.32, 0.08, 0.7], [0.72, 0.1, 0.8], [0.9, 0.3, 1.3], [0.56, 0.02, 0.5], [0.2, 0.55, 1.6], [0.82, 0.62, 1.8]];
    tents.sort(function (a, b) { return a[1] - b[1]; });
    tents.forEach(function (tn) { var tx = W * tn[0], ty = ce + (H - ce) * tn[1] + 8 * u, s = tn[2] * (wd ? 1 : 1.3), tw = 34 * u * s, th = 30 * u * s, cols = ['#b8a88a', '#9a8a70', '#a8907a', '#8a8a78'], col = cols[floor(R() * 4)];
      c.fillStyle = 'rgba(0,0,0,0.3)'; ell(c, tx, ty, tw * 1.2, 4 * u * s); c.fill();
      c.fillStyle = shade(col, -0.25); poly(c, [tx - tw, ty, tx, ty - th, tx + tw * 0.3, ty - th * 0.95, tx + tw * 1.2, ty]); c.fill();
      c.fillStyle = col; poly(c, [tx - tw, ty, tx, ty - th, tx + tw * 0.2, ty]); c.fill();
      c.fillStyle = shade(col, 0.15); c.fillRect(tx - tw * 0.6, ty - th * 0.5, tw * 0.25, th * 0.2); c.fillStyle = shade(col, -0.1); c.fillRect(tx - tw * 0.3, ty - th * 0.3, tw * 0.2, th * 0.18);
      var lit = R() < 0.6; c.fillStyle = lit ? '#ffb860' : '#2a241c'; poly(c, [tx - tw * 0.1, ty, tx + tw * 0.05, ty - th * 0.55, tx + tw * 0.2, ty]); c.fill(); if (lit) tl2.push([tx + tw * 0.05, ty - th * 0.2, s]);
      c.strokeStyle = 'rgba(60,50,40,0.6)'; c.lineWidth = max(0.6, 0.7 * u); c.beginPath(); c.moveTo(tx, ty - th); c.lineTo(tx - tw * 1.6, ty + 2 * u); c.moveTo(tx, ty - th); c.lineTo(tx + tw * 1.7, ty + 2 * u); c.stroke(); });
    /* cookfires */
    [[0.42, 0.3, 1], [0.66, 0.45, 1.3]].forEach(function (fp) { var fx = W * fp[0], fy = ce + (H - ce) * fp[1], s = fp[2]; for (k = 0; k < 7; k++) { var a = k / 7 * TAU; c.fillStyle = '#3a3630'; ell(c, fx + cos(a) * 9 * u * s, fy + sin(a) * 3 * u * s, 3 * u * s, 2 * u * s); c.fill(); } c.fillStyle = '#2a1a10'; c.fillRect(fx - 7 * u * s, fy - 2 * u * s, 14 * u * s, 2 * u * s); fires.push([fx, fy - 4 * u * s, s]); });
    /* washing on a line */
    c.strokeStyle = 'rgba(40,34,28,0.7)'; c.lineWidth = max(0.6, 0.8 * u); var l0 = [W * 0.04, ce + (H - ce) * 0.05], l1 = [W * 0.3, ce - 2 * u]; c.beginPath(); c.moveTo(l0[0], l0[1] - 30 * u); c.quadraticCurveTo((l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2 - 18 * u, l1[0], l1[1] - 26 * u); c.stroke();
    for (i = 1; i < 6; i++) { var f3 = i / 6, lx = l0[0] + (l1[0] - l0[0]) * f3, ly = (l0[1] + (l1[1] - l0[1]) * f3) - 30 * u + 8 * u * sin(f3 * PI) * -1 + 4 * u; c.fillStyle = ['#8a5a4a', '#c8c0a8', '#5a6a7a', '#a89060', '#7a7a6a'][i - 1]; c.fillRect(lx - 4 * u, ly, 8 * u, (8 + R() * 6) * u); }
    grain(c, W, H, 0.12); vig(c, W, H, 0.42);
    return { u: u, hz: hz, fires: fires, tl: tl2 };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    for (i = 0; i < d.fires.length; i++) { var f = d.fires[i]; for (var k = 0; k < 7; k++) { var q = (t * 0.12 + k / 7 + i * 0.3) % 1; blob(g, f[0] + q * 30 * u + sin(t * 0.8 + k) * 5 * u, f[1] - q * 110 * u * f[2], (4 + q * 20) * u * f[2], (3 + q * 12) * u * f[2], '#9a9690', 0.35 * (1 - q)); } }
    addGlow(g, function () {
      for (i = 0; i < d.fires.length; i++) { var f = d.fires[i], fl = 0.8 + 0.2 * sin(t * 13 + i) * sin(t * 7); glow(g, f[0], f[1], 60 * u * f[2], '#ff8a30', 0.35 * fl); glow(g, f[0], f[1], 10 * u * f[2], '#ffe0a0', 0.9 * fl);
        for (var k = 0; k < 3; k++) { var q = (t * 1.3 + k / 3 + i) % 1; glow(g, f[0] + sin(t * 6 + k) * 3 * u, f[1] - q * 14 * u * f[2], 5 * u * f[2] * (1 - q), '#ffb040', 0.8); } }
      for (i = 0; i < d.tl.length; i++) glow(g, d.tl[i][0], d.tl[i][1], 14 * u * d.tl[i][2], '#ffb060', 0.35);
    });
    shimmer(g, W, d.hz + 8 * u, H * 0.58, t, u, 16, 'rgba(240,220,190,0.25)', 5);
    fallers(g, W, H, t, 40, 'rgba(200,210,220,0.5)', 4, 1.2 * u, 51, -0.2);
  }
};

/* =============================================================== TITHE: the white island of clerks, terraces of offices round a tower */
BG.tithe = {
  st: function (c, W, H, R, dpr) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.58 : 0.54), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#7aa4cc'], [0.5, '#a8c8e2'], [1, '#e6f0f6']]);
    cloudBank(c, R, W, H * 0.05, hz * 0.5, 6, u, '#d8e6f2', '#ffffff', true, 0.6, 0.7);
    var sx = W * 0.78, sy = H * 0.1; glow(c, sx, sy, 240 * u, '#ffffff', 0.4);
    vgrad(c, W, H, hz, H, [[0, '#9ac0d8'], [0.4, '#6a98b8'], [1, '#3a6a8a']]);
    /* the island: terraces stepping up to the counting tower */
    var ix = W * 0.5, iw = W * (wd ? 0.42 : 0.86), lvls = 6, wins = [], tops = [], su = wd ? 0.62 : 1;
    for (k = 0; k < lvls; k++) { var lw = iw * (1 - k * 0.14), lb = hz - k * 22 * u * su, lh = 22 * u * su;
      c.fillStyle = lin(c, ix - lw / 2, 0, ix + lw / 2, 0, [[0, '#d8dee6'], [0.35, '#ffffff'], [1, '#c4ccd8']]); c.fillRect(ix - lw / 2, lb - lh, lw, lh + 1);
      c.fillStyle = '#c8a050'; c.fillRect(ix - lw / 2, lb - lh, lw, max(1, 1.4 * u));
      var nw = floor(lw / (8 * u)); for (i = 0; i < nw; i++) { var wx = ix - lw / 2 + (i + 0.5) * lw / nw, wy = lb - lh + 7 * u * su; c.fillStyle = '#5a7088'; c.fillRect(wx - 1.5 * u, wy, 3 * u, 8 * u * su); c.beginPath(); c.arc(wx, wy, 1.5 * u, PI, TAU); c.fill(); if (R() < 0.15) wins.push([wx, wy + 4 * u]); }
      if (k % 2 === 0) for (i = 0; i < 5; i++) { var stx = ix - lw / 2 + lw * (0.1 + i * 0.2); c.fillStyle = '#eef2f6'; c.fillRect(stx - 3 * u, lb - lh, 6 * u, lh); c.fillStyle = 'rgba(120,130,150,0.4)'; for (var q = 0; q < 5; q++) c.fillRect(stx - 3 * u, lb - lh + q * lh / 5, 6 * u, max(0.6, 0.5 * u)); } }
    var tb = hz - lvls * 22 * u * su, tw = 26 * u, th = 110 * u * su;
    c.fillStyle = lin(c, ix - tw, 0, ix + tw, 0, [[0, '#e8ecf0'], [0.4, '#ffffff'], [1, '#b8c0cc']]); c.fillRect(ix - tw / 2, tb - th, tw, th);
    c.fillStyle = '#c8a050'; poly(c, [ix - tw * 0.7, tb - th, ix + tw * 0.7, tb - th, ix, tb - th - 40 * u * su]); c.fill(); c.fillStyle = 'rgba(255,255,255,0.4)'; poly(c, [ix - tw * 0.7, tb - th, ix - tw * 0.05, tb - th, ix, tb - th - 40 * u * su]); c.fill();
    /* a scale on the tower face instead of a clock */
    var sy2 = tb - th * 0.62; circ(c, ix, sy2, tw * 0.38); c.fillStyle = '#f8f4ea'; c.fill(); c.strokeStyle = '#a88040'; c.lineWidth = max(1, 1.4 * u); c.stroke();
    c.beginPath(); c.moveTo(ix, sy2 - tw * 0.25); c.lineTo(ix, sy2 + tw * 0.2); c.moveTo(ix - tw * 0.26, sy2 - tw * 0.1); c.lineTo(ix + tw * 0.26, sy2 - tw * 0.1); c.stroke();
    for (k = 0; k < 6; k++) { c.fillStyle = '#5a7088'; c.fillRect(ix - 2 * u, tb - th * 0.4 + k * 9 * u * su, 4 * u, 5 * u * su); }
    /* the island's wet foot, and its reflection */
    c.fillStyle = 'rgba(80,110,140,0.4)'; c.fillRect(ix - iw / 2, hz, iw, 3 * u);
    mirror(c, W, H, hz + 2 * u, H * 0.84, dpr, 0.4, 3, u);
    ripples(c, W, hz + 4 * u, H, R, u, 110, 'rgba(255,255,255,0.14)');
    /* near: a white quay, a moored clerk's boat, papers drifting on the water */
    var qy = H * (wd ? 0.82 : 0.84);
    c.fillStyle = lin(c, 0, qy, 0, H, [[0, '#f4f6f8'], [1, '#c8d0da']]); c.fillRect(0, qy, W, H - qy);
    c.fillStyle = '#8a98aa'; c.fillRect(0, qy, W, 3 * u); c.fillStyle = '#c8a050'; c.fillRect(0, qy - 1 * u, W, max(1, u));
    for (i = 0; i < 5; i++) { var bx = W * (0.1 + i * 0.2); c.fillStyle = '#d8dee6'; c.fillRect(bx - 5 * u, qy - 12 * u, 10 * u, 12 * u); c.fillStyle = '#ffffff'; ell(c, bx, qy - 12 * u, 5 * u, 2 * u); c.fill(); c.fillStyle = '#c8a050'; c.fillRect(bx - 5 * u, qy - 7 * u, 10 * u, 1.5 * u); }
    c.strokeStyle = 'rgba(150,160,176,0.5)'; c.lineWidth = 1; for (i = 1; i < 8; i++) { c.beginPath(); c.moveTo(0, qy + i * i * 1.5 * u + i * 4 * u); c.lineTo(W, qy + i * i * 1.5 * u + i * 4 * u); c.stroke(); }
    var bx2 = W * 0.3, by2 = qy - 6 * u; c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(bx2 - 40 * u, by2 - 8 * u); c.quadraticCurveTo(bx2 - 30 * u, by2 + 4 * u, bx2, by2 + 4 * u); c.quadraticCurveTo(bx2 + 34 * u, by2 + 3 * u, bx2 + 42 * u, by2 - 10 * u); c.closePath(); c.fill();
    c.fillStyle = '#c8a050'; c.fillRect(bx2 - 34 * u, by2 - 6 * u, 72 * u, 1.5 * u);
    grain(c, W, H, 0.07); vig(c, W, H, 0.22);
    return { u: u, hz: hz, wins: wins.slice(0, 30), qy: qy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () { for (i = 0; i < d.wins.length; i++) glow(g, d.wins[i][0], d.wins[i][1], 6 * u, '#ffffff', 0.4 * max(0, sin(t * 0.7 + i * 1.9))); });
    shimmer(g, W, d.hz + 4 * u, d.qy, t, u, 30, 'rgba(255,255,255,0.45)', 8);
    birds(g, t, W, H, u, 7, H * 0.1, 'rgba(70,90,110,0.6)', 14);
    var R2 = RNG(8); for (i = 0; i < 9; i++) { var x = ((R2() * W + t * (6 + R2() * 10) * u) % (W + 40 * u)) - 20 * u, y = d.hz + 10 * u + R2() * (d.qy - d.hz - 16 * u) + sin(t + i) * 2 * u; g.save(); g.translate(x, y); g.rotate(sin(t * 0.5 + i) * 0.4); g.fillStyle = 'rgba(250,250,245,0.85)'; g.fillRect(-4 * u, -1.5 * u, 8 * u, 3 * u); g.restore(); }
  }
};


/* =============================================================== P2ARCHIVE: the endless vaults: arches, stairs and shelves going down for ever */
BG.p2archive = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), vx = W * 0.5, vy = H * (wd ? 0.4 : 0.38), i, k;
    c.fillStyle = '#0a0d14'; c.fillRect(0, 0, W, H);
    /* the depth: nested arches, each smaller, warmer near and colder far */
    var N = 9, lamps = [];
    for (k = N - 1; k >= 0; k--) { var f = k / (N - 1), sc = pow(0.68, k), aw = W * (wd ? 0.56 : 0.9) * sc, ah = H * 1.05 * sc, ax0 = vx - aw / 2, ay1 = vy + ah * 0.55, ay0 = ay1 - ah;
      var stone = mix('#5a4632', '#1c2434', f), dark = mix('#2a1e14', '#0c1018', f);
      /* pier blocks either side of the arch with shelves cut into them */
      [-1, 1].forEach(function (sd) { var px = sd < 0 ? ax0 - aw * 0.36 : ax0 + aw, pw = aw * 0.36;
        c.fillStyle = stone; c.fillRect(px, ay0, pw, ah + 2);
        var rows = 7, rh = ah * 0.75 / rows; for (var r = 0; r < rows; r++) { var ry = ay0 + ah * 0.15 + r * rh; c.fillStyle = dark; c.fillRect(px + pw * 0.08, ry, pw * 0.84, rh * 0.82);
          for (var b = 0; b < 12; b++) { if (R() < 0.15) continue; var bx = px + pw * 0.08 + b * pw * 0.07, bh = rh * (0.5 + R() * 0.3); c.fillStyle = mix(['#6a2a1e', '#2a3a4a', '#5a4a2a', '#3a2a3a'][floor(R() * 4)], '#0c1018', f * 0.85); c.fillRect(bx, ry + rh * 0.82 - bh, pw * 0.06, bh); } } });
      /* the arch itself */
      c.fillStyle = stone; c.beginPath(); c.rect(ax0 - aw * 0.36, ay0 - ah * 0.2, aw * 1.72, ah * 0.2 + aw * 0.5); c.moveTo(ax0, ay0 + aw * 0.5); c.arc(vx, ay0 + aw * 0.5, aw / 2, PI, TAU); c.closePath(); c.fill('evenodd');
      c.strokeStyle = mix('#c8a070', '#3a4a60', f); c.lineWidth = max(0.8, 2.4 * u * sc); c.beginPath(); c.arc(vx, ay0 + aw * 0.5, aw / 2, PI, TAU); c.stroke();
      for (i = 0; i < 9; i++) { var a = PI + PI * (i + 0.5) / 9; c.beginPath(); c.moveTo(vx + cos(a) * aw / 2, ay0 + aw * 0.5 + sin(a) * aw / 2); c.lineTo(vx + cos(a) * aw * 0.6, ay0 + aw * 0.5 + sin(a) * aw * 0.6); c.stroke(); }
      /* a stair crossing under this arch on alternate levels */
      if (k % 2 === 1 && k < N - 1) { var sy = ay1 - ah * 0.08, n = 9, sw = aw * 0.9; for (i = 0; i < n; i++) { var x0 = ax0 + aw * 0.05 + i * sw / n * (k % 4 === 1 ? 1 : 0) + (k % 4 === 1 ? 0 : (n - 1 - i) * sw / n), y0 = sy - i * ah * 0.04;
          c.fillStyle = mix('#7a6248', '#2a3446', f); c.fillRect(x0, y0, sw / n + 1, ah * 0.012 + 1); c.fillStyle = mix('#3a2a1c', '#121822', f); c.fillRect(x0, y0 + ah * 0.012, sw / n + 1, ah * 0.03); } }
      /* lamps hanging on chains in the arch */
      if (k < N - 2) { var lx = vx + (k % 2 ? -1 : 1) * aw * 0.28, ly = ay0 + aw * 0.5 - aw * 0.1; c.strokeStyle = 'rgba(30,24,18,0.8)'; c.lineWidth = max(0.5, u * sc); c.beginPath(); c.moveTo(lx, ay0 + aw * 0.08); c.lineTo(lx, ly); c.stroke(); c.fillStyle = '#ffd890'; c.fillRect(lx - 3 * u * sc, ly, 6 * u * sc, 8 * u * sc); lamps.push([lx, ly + 4 * u * sc, sc, f]); }
      /* the floor slab in front of this arch, and fog filling the deep */
      c.fillStyle = lin(c, 0, ay1, 0, ay1 + ah * 0.1, [[0, mix('#4a3a2a', '#182030', f)], [1, mix('#2a2018', '#0c1018', f)]]); c.fillRect(ax0 - aw * 0.36, ay1, aw * 1.72, ah * 0.1);
      if (k > 0) { c.fillStyle = rgba('#3a5070', 0.18 * f + 0.05); c.fillRect(ax0 - aw * 0.36, ay0 - ah * 0.2, aw * 1.72, ah * 1.4); } }
    /* near floor: inlaid catalogue rings in the flagstones */
    var fy = vy + H * 1.05 * 0.55; c.fillStyle = lin(c, 0, fy, 0, H, [[0, '#4a3a2a'], [1, '#1a140e']]); c.fillRect(0, fy, W, H - fy);
    c.strokeStyle = 'rgba(200,160,100,0.3)'; c.lineWidth = max(1, 1.4 * u); for (i = 1; i < 4; i++) { c.beginPath(); c.ellipse(vx, fy + (H - fy) * 0.55, W * 0.14 * i, (H - fy) * 0.12 * i, 0, 0, TAU); c.stroke(); }
    c.strokeStyle = 'rgba(0,0,0,0.3)'; for (i = 1; i < 6; i++) { var yy = fy + (H - fy) * pow(i / 6, 1.5); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    vig(c, W, H, 0.6); grain(c, W, H, 0.14);
    return { u: u, lamps: lamps, vx: vx, vy: vy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () { for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i], f = 1 - l[3] * 0.6; glow(g, l[0], l[1], 70 * u * l[2], '#ffb060', 0.3 * f + 0.04 * sin(t * 6 + i)); glow(g, l[0], l[1], 10 * u * l[2], '#fff0c8', 0.7 * f); } });
    g.fillStyle = 'rgba(80,110,150,0.08)'; for (i = 0; i < 3; i++) { var x = ((t * 8 * (1 + i * 0.4) + i * 300) % (W + 600)) - 300; ell(g, x, d.vy + (i - 1) * 40 * u, 260 * u, 30 * u); g.fill(); }
    motes(g, W, H, t, 34, '#ffe6c0', 0, H, 0.2, 1.3 * u, 83);
  }
};

/* =============================================================== CHARTER: Saltgate at night under the Charter: white chalk on every lamp */
function chalkMark(c, x, y, s, R) { c.strokeStyle = 'rgba(250,250,246,0.9)'; c.lineWidth = max(0.8, 1.2 * s); c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 4 * s, 0, TAU); c.moveTo(x - 6 * s, y + 6 * s); c.lineTo(x + 6 * s, y - 6 * s); c.stroke(); c.lineCap = 'butt'; }
BG.charter = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.46 : 0.42), vx = W * 0.5, i, k;
    vgrad(c, W, H, 0, hz, [[0, '#060a14'], [0.6, '#122038'], [1, '#22364e']]);
    stars(c, R, 80, W, hz * 0.5, '#dfe8ff');
    /* the white tower of the Charter at the end of the street, floodlit */
    var tx = vx, tb = hz + 4 * u, th = hz * 0.75, tw = 22 * u;
    glow(c, tx, tb - th * 0.6, 160 * u, '#c8dcff', 0.25);
    c.fillStyle = lin(c, tx - tw, 0, tx + tw, 0, [[0, '#c8d4e4'], [0.5, '#ffffff'], [1, '#8a9ab0']]); c.fillRect(tx - tw / 2, tb - th, tw, th); poly(c, [tx - tw * 0.6, tb - th, tx + tw * 0.6, tb - th, tx, tb - th - 30 * u]); c.fill();
    c.fillStyle = '#2a3a52'; for (i = 0; i < 6; i++) c.fillRect(tx - 2 * u, tb - th + 16 * u + i * th / 7, 4 * u, 6 * u);
    vgrad(c, W, H, hz + 2 * u, H, [[0, '#1e2840'], [1, '#0c1018']]);
    for (i = 0; i < 380; i++) { var cy = hz + 4 * u + pow(R(), 1.6) * (H - hz), cf = (cy - hz) / (H - hz), cw = (2 + cf * 10) * u; c.fillStyle = 'rgba(' + (R() < 0.5 ? '60,72,96' : '30,38,54') + ',0.35)'; ell(c, vx + (R() - 0.5) * W * (0.1 + cf * 1.2), cy, cw, cw * 0.35); c.fill(); }
    /* two rows of tenements running to it, lamps chalked white */
    var lights = [], lamps = [], notes = [];
    [-1, 1].forEach(function (sd) {
      for (var j = 7; j >= 0; j--) { var f = j / 8, sc = 0.3 + pow(1 - f, 1.4) * 1.9, base = hz + (H - hz) * (0.02 + pow(1 - f, 1.3) * 0.62), w = 40 * u * sc, h = (70 + R() * 50) * u * sc, off = (14 + pow(1 - f, 1.3) * 110) * u * (wd ? 2.2 : 1);
        var x = sd < 0 ? vx - off - w : vx + off, wall = mix('#1a2232', '#2a3448', 1 - f);
        c.fillStyle = wall; c.fillRect(x, base - h, w, h + 1); c.fillStyle = shade(wall, -0.3); c.fillRect(sd < 0 ? x + w - 3 * u * sc : x, base - h, 3 * u * sc, h);
        c.fillStyle = shade(wall, -0.2); c.fillRect(x - 2 * u * sc, base - h - 4 * u * sc, w + 4 * u * sc, 4 * u * sc);
        var cols = 3, rows = floor(h / (16 * u * sc)); for (var r = 0; r < rows - 1; r++) for (var q = 0; q < cols; q++) { var wx = x + (q + 0.5) * w / cols - 3 * u * sc, wy = base - h + 8 * u * sc + r * 16 * u * sc, on = R() < 0.3;
          c.fillStyle = on ? '#e8eefa' : '#0e1420'; c.fillRect(wx, wy, 6 * u * sc, 9 * u * sc); if (on) lights.push([wx + 3 * u * sc, wy + 4.5 * u * sc, sc]); }
        /* pasted notices (white sheets) and a chalk mark by the door */
        for (var p = 0; p < 2; p++) if (R() < 0.6) { var nx = x + R() * (w - 10 * u * sc), ny = base - (14 + R() * 20) * u * sc; c.fillStyle = 'rgba(240,240,232,0.85)'; c.fillRect(nx, ny, 8 * u * sc, 10 * u * sc); c.fillStyle = 'rgba(60,70,90,0.6)'; for (var ln = 0; ln < 3; ln++) c.fillRect(nx + 1.5 * u * sc, ny + (2 + ln * 2.5) * u * sc, 5 * u * sc, 0.6 * u * sc); notes.push([nx, ny, sc]); }
        chalkMark(c, x + w * 0.5, base - h * 0.5, sc * u, R);
        if (j < 2) { var bnx = sd < 0 ? x + w * 0.62 : x + w * 0.12, bny = base - h * 0.92, bnw = w * 0.26, bnh = h * 0.5; c.fillStyle = 'rgba(236,238,232,0.92)'; c.beginPath(); c.moveTo(bnx, bny); c.lineTo(bnx + bnw, bny); c.lineTo(bnx + bnw, bny + bnh); c.lineTo(bnx + bnw / 2, bny + bnh * 0.88); c.lineTo(bnx, bny + bnh); c.closePath(); c.fill();
          c.fillStyle = 'rgba(120,130,150,0.35)'; c.fillRect(bnx + bnw * 0.75, bny, bnw * 0.25, bnh * 0.94); c.fillStyle = '#8a7a5a'; c.fillRect(bnx - 2 * u * sc, bny - 2 * u * sc, bnw + 4 * u * sc, 2 * u * sc);
          c.save(); c.translate(bnx + bnw / 2, bny + bnh * 0.4); c.strokeStyle = '#1a2436'; c.lineWidth = max(1, 1.6 * u * sc); c.beginPath(); c.arc(0, 0, bnw * 0.26, 0, TAU); c.moveTo(-bnw * 0.36, bnw * 0.36); c.lineTo(bnw * 0.36, -bnw * 0.36); c.stroke(); c.restore(); }
        if (j % 2 === 0) { var lpx = sd < 0 ? x + w + 8 * u * sc : x - 8 * u * sc; lamps.push(lampPost(c, lpx, base + 4 * u * sc, 46 * u * sc, u * sc, '#f4f8ff', '#0c1018')); chalkMark(c, lpx, base - 20 * u * sc, sc * u * 0.7, R); } } });
    /* a long white banner of the Charter hung across the street */
    /* the street: wet cobbles holding the lamp light */
    for (i = 0; i < lamps.length; i++) { var lp = lamps[i], rf = (lp[1] - hz) / (H - hz); c.fillStyle = lin(c, 0, lp[1], 0, H, [[0, 'rgba(220,230,255,0.15)'], [1, 'rgba(220,230,255,0)']]); c.fillRect(lp[0] - 3 * u, hz + (lp[1] - hz) * 1.4 + 40 * u * rf, 6 * u, H * 0.3 * (0.4 + rf)); }
    /* a big chalk mark on the cobbles near us */
    c.save(); c.translate(vx + W * 0.08, H * 0.9); c.scale(1, 0.35); chalkMark(c, 0, 0, 5 * u, R); c.restore();
    grain(c, W, H, 0.12); vig(c, W, H, 0.5);
    return { u: u, hz: hz, lights: lights.slice(0, 40), lamps: lamps, notes: notes.slice(0, 12), tw: [tx, tb - th * 0.6] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.lamps.length; i++) { var l = d.lamps[i]; glow(g, l[0], l[1], 50 * u, '#c8dcff', 0.22 + 0.04 * sin(t * 9 + i * 2)); glow(g, l[0], l[1], 8 * u, '#ffffff', 0.85); }
      for (i = 0; i < d.lights.length; i += 2) glow(g, d.lights[i][0], d.lights[i][1], 8 * u * d.lights[i][2], '#c8d8f8', 0.25);
      glow(g, d.tw[0], d.tw[1], 60 * u, '#e0ecff', 0.15 + 0.05 * sin(t));
    });
    fallers(g, W, H, t, 24, 'rgba(200,214,240,0.45)', 6, 1 * u, 77, -0.1);
  }
};

/* =============================================================== SHORESHARBOUR: the harbour packed with ships from many shores, golden light */
function sailShip(c, x, wl, s, R, pal) { /* a smaller foreign ship: coloured lateen or square sails, flags */
  var hl = s, hh = s * 0.12, type = floor(R() * 3), i;
  c.fillStyle = pal.hull; c.beginPath(); c.moveTo(x - hl / 2, wl - hh * 1.2); c.quadraticCurveTo(x - hl * 0.4, wl, x - hl * 0.3, wl); c.lineTo(x + hl * 0.38, wl); c.quadraticCurveTo(x + hl * 0.48, wl - hh * 0.2, x + hl / 2, wl - hh * 1.3); c.closePath(); c.fill();
  c.fillStyle = pal.trim; c.fillRect(x - hl * 0.44, wl - hh * 0.9, hl * 0.88, max(1, hh * 0.18));
  var masts = type === 0 ? [[0, 3.4]] : type === 1 ? [[-0.15, 3], [0.18, 3.6]] : [[-0.25, 2.6], [0.02, 3.4], [0.27, 2.4]], tops = [];
  for (i = 0; i < masts.length; i++) { var mx = x + masts[i][0] * hl, mh = masts[i][1] * hh * 3; c.strokeStyle = '#3a2a1c'; c.lineWidth = max(1, hh * 0.1); c.beginPath(); c.moveTo(mx, wl - hh); c.lineTo(mx, wl - hh - mh); c.stroke(); tops.push([mx, wl - hh - mh]);
    var sc = pal.sails[i % pal.sails.length];
    if (type === 0) { poly(c, [mx, wl - hh - mh, mx + hl * 0.32, wl - hh * 1.4, mx - hl * 0.05, wl - hh * 1.6]); c.fillStyle = sc; c.fill(); c.fillStyle = 'rgba(255,240,200,0.3)'; poly(c, [mx, wl - hh - mh, mx + hl * 0.32, wl - hh * 1.4, mx + hl * 0.1, wl - hh * 1.5]); c.fill(); }
    else { for (var k = 0; k < 2; k++) { var sw = hl * (0.14 - k * 0.03), sy0 = wl - hh - mh * (0.92 - k * 0.42), sd = mh * 0.36; c.fillStyle = sc; c.beginPath(); c.moveTo(mx - sw, sy0); c.lineTo(mx + sw, sy0); c.quadraticCurveTo(mx + sw * 1.15, sy0 + sd * 0.5, mx + sw, sy0 + sd); c.quadraticCurveTo(mx, sy0 + sd * 0.9, mx - sw, sy0 + sd); c.quadraticCurveTo(mx - sw * 1.15, sy0 + sd * 0.5, mx - sw, sy0); c.fill();
      if (pal.stripe) { c.fillStyle = pal.stripe; c.fillRect(mx - sw, sy0 + sd * 0.4, sw * 2, sd * 0.18); } c.fillStyle = 'rgba(255,230,180,0.28)'; c.fillRect(mx + sw * 0.3, sy0, sw * 0.7, sd); } } }
  return tops;
}
BG.shoresharbour = {
  st: function (c, W, H, R, dpr) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.5 : 0.44), qy = H * (wd ? 0.76 : 0.74), i;
    vgrad(c, W, H, 0, hz, [[0, '#4a6a9a'], [0.45, '#9ab0c8'], [0.8, '#f0c890'], [1, '#ffd8a0']]);
    var sx = W * 0.15, sy = hz - 30 * u; glow(c, sx, sy, 300 * u, '#ffc880', 0.4); glow(c, sx, sy, 30 * u, '#fff4d8', 0.9);
    cloudBank(c, R, W, H * 0.05, hz * 0.7, 7, u, 'rgba(130,140,170,0.5)', 'rgba(255,214,160,0.55)');
    /* the far side of the harbour: Saltgate's warm roofs and the old breakwater */
    tenements(c, R, -10, W + 10, hz, 10 * u, 34 * u, u * 0.7, '#8a6e66', '#ffe0a0', 0.15, '#7a5a52');
    fogBand(c, W, hz - 6 * u, 16 * u, '#ffd8b0', 0.4);
    vgrad(c, W, H, hz, qy, [[0, '#d8b890'], [0.3, '#7a8aa0'], [1, '#3a4e66']]);
    /* ships, far to near, every kind and colour */
    var pals = [{ hull: '#5a3a28', trim: '#c84a2a', sails: ['#d8b87a'], stripe: '#a83a2a' }, { hull: '#2a4a5a', trim: '#e8d8a0', sails: ['#e8e2d0', '#e8e2d0'] }, { hull: '#6a2a2a', trim: '#e8c060', sails: ['#c86a3a'] },
      { hull: '#3a3a2a', trim: '#4a9a8a', sails: ['#4a8a8a', '#d8d0b0'] }, { hull: '#4a3020', trim: '#e8e0c8', sails: ['#f0ece0'], stripe: '#3a6aa0' }, { hull: '#2a2a3a', trim: '#d8a040', sails: ['#8a3a5a', '#d8b060'] }];
    var tops = [], rowsY = [hz + 6 * u, hz + (qy - hz) * 0.3, hz + (qy - hz) * 0.62];
    for (var r = 0; r < 3; r++) { var s = (26 + r * r * 30) * u * (wd ? 1 : 0.85), x = -R() * s * 0.5; while (x < W + s * 0.5) { var p = pals[floor(R() * pals.length)]; tops = tops.concat(sailShip(c, x, rowsY[r] + (R() - 0.5) * 8 * u, s * (0.6 + R() * 0.8), R, p)); x += s * (0.7 + R() * 0.9); } if (r < 2) fogBand(c, W, rowsY[r] + 2 * u, 8 * u, '#e8c8a0', 0.2); }
    mirror(c, W, H, rowsY[2] + 2 * u, qy, dpr, 0.3, 3, u);
    for (i = 0; i < 30; i++) { var f = i / 30, my = hz + 4 * u + f * (qy - hz), mw = (10 + f * 50) * u * (0.4 + R()); c.fillStyle = 'rgba(255,214,150,' + (0.4 - f * 0.3) + ')'; c.fillRect(sx - mw / 2 + (R() - 0.5) * 60 * u * f, my, mw, max(1, 0.9 * u)); }
    /* the near quay: planks, crates and bales from everywhere, bunting overhead */
    c.fillStyle = lin(c, 0, qy, 0, H, [[0, '#8a6a4a'], [1, '#5a4430']]); c.fillRect(0, qy, W, H - qy);
    c.strokeStyle = 'rgba(40,28,18,0.45)'; c.lineWidth = max(1, u); for (i = 1; i < 10; i++) { var py = qy + (H - qy) * pow(i / 10, 1.4); c.beginPath(); c.moveTo(0, py); c.lineTo(W, py); c.stroke(); }
    c.fillStyle = 'rgba(255,220,170,0.3)'; c.fillRect(0, qy, W, max(1, 1.2 * u));
    var goods = [['#a8703a', 0.08], ['#3a6a8a', 0.2], ['#c8b890', 0.82], ['#7a3a2a', 0.92], ['#5a7a3a', 0.72]];
    goods.forEach(function (gd, j) { var gx = W * gd[1], gy = qy + (H - qy) * (0.4 + (j % 2) * 0.35), gs = (22 + R() * 14) * u * (wd ? 1 : 1.3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; ell(c, gx + gs * 0.3, gy, gs * 1.1, gs * 0.2); c.fill();
      c.fillStyle = gd[0]; c.fillRect(gx - gs, gy - gs * 1.4, gs * 2, gs * 1.4); c.fillStyle = shade(gd[0], 0.25); c.fillRect(gx - gs, gy - gs * 1.4, gs * 2, gs * 0.2); c.fillStyle = shade(gd[0], -0.3); c.fillRect(gx + gs * 0.6, gy - gs * 1.2, gs * 0.4, gs * 1.2);
      c.strokeStyle = shade(gd[0], -0.4); c.lineWidth = max(0.8, u); c.strokeRect(gx - gs, gy - gs * 1.4, gs * 2, gs * 1.4); });
    var flags = [], fy0 = H * 0.06; for (i = 0; i <= 18; i++) { var f2 = i / 18; flags.push([W * f2, fy0 + sin(f2 * PI) * H * 0.08]); }
    grain(c, W, H, 0.08); vig(c, W, H, 0.3);
    return { u: u, hz: hz, qy: qy, tops: tops.slice(0, 50), flags: flags, sx: sx };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, cols = ['#d84a3a', '#f0c040', '#3a8ac8', '#5ab86a', '#f4f0e8', '#a85ab8'];
    for (i = 0; i < d.tops.length; i++) { var tp = d.tops[i], fl = sin(t * 5 + i) * 1.2 * u; g.fillStyle = cols[i % cols.length]; poly(g, [tp[0], tp[1], tp[0] + 7 * u, tp[1] + 1.5 * u + fl, tp[0], tp[1] + 3.5 * u]); g.fill(); }
    var F = d.flags; g.strokeStyle = 'rgba(60,40,30,0.7)'; g.lineWidth = max(0.6, 0.8 * u); g.beginPath(); for (i = 0; i < F.length; i++) g.lineTo(F[i][0], F[i][1]); g.stroke();
    for (i = 0; i < F.length - 1; i++) { var a = F[i], b = F[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, sw = sin(t * 3 + i * 0.8) * 2 * u; g.fillStyle = cols[i % cols.length]; poly(g, [a[0] + 2 * u, a[1], b[0] - 2 * u, b[1], mx + sw, my + 11 * u]); g.fill(); }
    shimmer(g, W, d.hz + 6 * u, d.qy, t, u, 30, 'rgba(255,230,180,0.4)', 9);
    birds(g, t, W, H, u, 8, H * 0.16, 'rgba(60,50,50,0.7)', 6);
  }
};

/* =============================================================== FLOWERSTEM: a tower of living light rising out of the night ocean */
BG.flowerstem = {
  st: function (c, W, H, R, dpr) {
    var u = U(W, H), wd = wide(W, H), hz = H * (wd ? 0.68 : 0.66), sx = W * (wd ? 0.56 : 0.54), i, k;
    vgrad(c, W, H, 0, hz, [[0, '#0a0620'], [0.5, '#1a1040'], [0.85, '#3a2460'], [1, '#6a3a6a']]);
    stars(c, R, 200, W, hz * 0.9, '#f0e8ff');
    glow(c, sx, H * 0.2, 340 * u, '#c070d0', 0.25);
    cloudBank(c, R, W, hz * 0.45, hz * 0.95, 6, u, 'rgba(30,18,60,0.6)', 'rgba(255,170,220,0.35)', true);
    /* the stem: a slow S of light, ribbed, glowing from within, wider at the sea */
    var pts = []; for (i = 0; i <= 40; i++) { var f = i / 40, y = hz - f * (hz + 40 * u), x = sx + sin(f * 3.2 + 0.4) * W * 0.06 * (1 - f * 0.5), w = (34 - f * 18) * u * (wd ? 0.9 : 1.1); pts.push([x, y, w]); }
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    for (i = 0; i < pts.length; i += 2) glowE(c, pts[i][0], pts[i][1], pts[i][2] * 4, pts[i][2] * 3, '#ff8ad0', 0.12);
    c.globalCompositeOperation = op;
    c.beginPath(); for (i = 0; i < pts.length; i++) c.lineTo(pts[i][0] - pts[i][2], pts[i][1]); for (i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i][0] + pts[i][2], pts[i][1]); c.closePath();
    c.fillStyle = lin(c, sx - 40 * u, 0, sx + 40 * u, 0, [[0, '#a04a9a'], [0.35, '#ffd8f0'], [0.55, '#fff6e6'], [1, '#c060a0']]); c.fill();
    c.save(); c.clip(); for (i = 0; i < pts.length; i += 3) { var p = pts[i]; c.strokeStyle = 'rgba(150,60,140,0.22)'; c.lineWidth = max(0.8, u); c.beginPath(); c.moveTo(p[0] - p[2], p[1]); c.quadraticCurveTo(p[0], p[1] + 12 * u, p[0] + p[2], p[1]); c.stroke(); }
    for (k = -1; k <= 1; k += 2) { c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = max(0.8, 1.2 * u); c.beginPath(); for (i = 0; i < pts.length; i++) c.lineTo(pts[i][0] + k * pts[i][2] * 0.35, pts[i][1]); c.stroke(); } c.restore();
    /* leaves: great translucent fins curling off the stem */
    var leaves = [[0.15, -1, 1.2], [0.3, 1, 1], [0.48, -1, 0.8], [0.62, 1, 0.65], [0.8, -1, 0.5]];
    leaves.forEach(function (lf) { var p = pts[floor(lf[0] * 40)], sd = lf[1], L = W * 0.26 * lf[2] * (wd ? 0.7 : 1), x0 = p[0] + sd * p[2] * 0.8, y0 = p[1];
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + sd * L * 0.5, y0 - L * 0.6, x0 + sd * L, y0 - L * 0.2); c.quadraticCurveTo(x0 + sd * L * 0.6, y0 + L * 0.05, x0, y0 + 10 * u); c.closePath();
      c.fillStyle = lin(c, x0, 0, x0 + sd * L, 0, [[0, 'rgba(255,200,240,0.75)'], [1, 'rgba(180,80,200,0.25)']]); c.fill();
      c.strokeStyle = 'rgba(255,240,250,0.6)'; c.lineWidth = max(0.8, u); c.beginPath(); c.moveTo(x0, y0 + 4 * u); c.quadraticCurveTo(x0 + sd * L * 0.5, y0 - L * 0.3, x0 + sd * L * 0.95, y0 - L * 0.2); c.stroke(); });
    /* the bloom above, partly out of frame: a ring of petals lit gold */
    var top = pts[pts.length - 1]; for (i = 0; i < 9; i++) { var a = -PI + i / 8 * PI, pl = W * 0.3 * (wd ? 0.7 : 1); c.save(); c.translate(top[0], 30 * u); c.rotate(a + PI / 2); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(pl * 0.35, -pl * 0.5, 0, -pl); c.quadraticCurveTo(-pl * 0.35, -pl * 0.5, 0, 0); c.fillStyle = lin(c, 0, 0, 0, -pl, [[0, 'rgba(255,240,200,0.9)'], [1, 'rgba(255,140,200,0.15)']]); c.fill(); c.restore(); }
    /* sea */
    vgrad(c, W, H, hz, H, [[0, '#2a1a40'], [0.4, '#120c26'], [1, '#06040e']]);
    mirror(c, W, H, hz, H, dpr, 0.5, 4, u);
    for (i = 0; i < 40; i++) { var f3 = i / 40, my = hz + 2 * u + pow(f3, 1.2) * (H - hz), mw = (14 + f3 * 70) * u * (0.4 + R()); c.fillStyle = 'rgba(255,200,240,' + (0.5 - f3 * 0.4) + ')'; c.fillRect(pts[0][0] - mw / 2 + (R() - 0.5) * 40 * u * f3, my, mw, max(1, u)); }
    ripples(c, W, hz + 2 * u, H, R, u, 80, 'rgba(255,200,240,0.08)');
    /* small ships at its foot for scale, lamps lit */
    var ships = []; for (i = 0; i < 4; i++) { var shx = pts[0][0] + (i % 2 ? 1 : -1) * (60 + i * 40) * u, shy = hz + (4 + i * 5) * u, ss = (8 + i * 4) * u; c.fillStyle = '#0c0818'; poly(c, [shx - ss * 2, shy - ss * 0.3, shx + ss * 2, shy - ss * 0.3, shx + ss * 1.5, shy + ss * 0.2, shx - ss * 1.5, shy + ss * 0.2]); c.fill(); c.fillRect(shx - 0.6 * u, shy - ss * 3, 1.2 * u, ss * 2.7); poly(c, [shx, shy - ss * 2.8, shx + ss * 1.3, shy - ss * 0.6, shx, shy - ss * 0.6]); c.fill(); ships.push([shx, shy - ss * 0.5]); }
    grain(c, W, H, 0.1); vig(c, W, H, 0.42);
    return { u: u, hz: hz, pts: pts, ships: ships };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, P = d.pts;
    addGlow(g, function () {
      for (i = 0; i < 4; i++) { var q = (t * 0.12 + i / 4) % 1, idx = floor(q * (P.length - 1)), p = P[idx]; glowE(g, p[0], p[1], p[2] * 2.2, p[2] * 1.4, '#fff0f8', 0.4 * sin(q * PI)); }
      glow(g, P[0][0], d.hz, 120 * u, '#ff9ad8', 0.2 + 0.06 * sin(t * 1.3));
      for (i = 0; i < d.ships.length; i++) glow(g, d.ships[i][0], d.ships[i][1], 7 * u, '#ffd090', 0.6);
    });
    var R2 = RNG(13); for (i = 0; i < 30; i++) { var x0 = P[0][0] + (R2() - 0.5) * W * 0.6, sp = 0.3 + R2(), y = ((R2() * H + t * 14 * sp * u) % (d.hz + 40 * u)), x = x0 + sin(t * 0.8 + i) * 16 * u; g.fillStyle = i % 3 ? 'rgba(255,200,240,0.8)' : 'rgba(255,240,190,0.85)'; g.globalAlpha = 0.3 + 0.5 * abs(sin(t + i)); g.save(); g.translate(x, y); g.rotate(t + i); g.fillRect(-1.5 * u, -0.8 * u, 3 * u, 1.6 * u); g.restore(); } g.globalAlpha = 1;
    shimmer(g, W, d.hz + 4 * u, H, t, u, 26, 'rgba(255,210,240,0.35)', 7);
  }
};

/* =============================================================== FLOWERHEART: inside the Flower: petal walls arching over, a column of light at the heart */
BG.flowerheart = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), cx = W * 0.5, fy = H * (wd ? 0.66 : 0.64), cy = fy - H * 0.06, i, k;
    vgrad(c, W, H, 0, H, [[0, '#2a0e3a'], [0.4, '#7a2a6a'], [0.65, '#e070a8'], [1, '#5a1a48']]);
    glow(c, cx, cy - H * 0.2, max(W, H) * 0.6, '#ffd0e0', 0.35);
    /* petals rising round us like the walls of a hall, leaning in toward the light */
    var N = 13, Rx = W * (wd ? 0.48 : 0.62), Ry = (H - fy) * 0.55, list = [];
    for (i = 0; i < N; i++) { var a = i / N * TAU + 0.12, s = sin(a); if (s > 0.55) continue; list.push([a, s]); }
    list.sort(function (p, q) { return p[1] - q[1]; });
    var veins = [];
    list.forEach(function (pp) { var a = pp[0], s = pp[1], near = (s + 1) / 1.55, bx = cx + cos(a) * Rx * (0.7 + near * 0.5), by = fy + s * Ry, bw = W * (wd ? 0.13 : 0.2) * (0.6 + near * 0.9), ph = H * (0.5 + near * 0.5), tx = bx + (cx - bx) * 0.55, ty = by - ph;
      var c0 = mix('#fff2f6', '#d0508e', near), c1 = mix('#ffb8d8', '#5a1446', near);
      c.beginPath(); c.moveTo(bx - bw / 2, by); c.bezierCurveTo(bx - bw * 0.95, by - ph * 0.45, tx - bw * 0.5, ty + ph * 0.25, tx, ty); c.bezierCurveTo(tx + bw * 0.5, ty + ph * 0.25, bx + bw * 0.95, by - ph * 0.45, bx + bw / 2, by); c.closePath();
      c.fillStyle = lin(c, 0, ty, 0, by, [[0, rgba(c0, 0.95)], [0.6, rgba(mix(c0, c1, 0.5), 0.95)], [1, rgba(c1, 1)]]); c.fill();
      c.save(); c.clip();
      var side = bx < cx ? 1 : -1; c.fillStyle = lin(c, bx - side * bw, 0, bx + side * bw * 0.6, 0, [[0, 'rgba(40,0,30,0.35)'], [1, 'rgba(255,230,240,0.25)']]); c.fillRect(bx - bw * 1.5, ty, bw * 3, ph + 4);
      c.strokeStyle = rgba('#ffe0f0', 0.28 - near * 0.1); c.lineWidth = max(0.8, (0.8 + near * 1.2) * u);
      for (var v = -3; v <= 3; v++) { c.beginPath(); c.moveTo(bx + v * bw * 0.13, by); c.bezierCurveTo(bx + v * bw * 0.3, by - ph * 0.45, tx + v * bw * 0.08, ty + ph * 0.3, tx, ty + 4 * u); c.stroke(); }
      c.restore();
      c.strokeStyle = rgba('#fff4f8', 0.55); c.lineWidth = max(1, 1.5 * u); c.beginPath(); c.moveTo(bx + side * bw / 2, by); c.bezierCurveTo(bx + side * bw * 0.95, by - ph * 0.45, tx + side * bw * 0.5, ty + ph * 0.25, tx, ty); c.stroke();
      veins.push([bx, by, tx, ty, near]); });
    /* the floor: the cupped base of the flower, folds running into the heart */
    c.fillStyle = lin(c, 0, fy - Ry, 0, H, [[0, '#f0a0c8'], [0.4, '#b04a88'], [1, '#4a1238']]); c.beginPath(); c.ellipse(cx, fy + Ry * 0.6, Rx * 1.5, Ry * 1.8, 0, PI, TAU); c.lineTo(W + 5, H + 5); c.lineTo(-5, H + 5); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,210,235,0.14)'; c.lineWidth = max(1, 1.4 * u); for (i = 0; i < 22; i++) { var a3 = PI * 0.05 + i / 21 * PI * 0.9; c.beginPath(); c.moveTo(cx + cos(a3) * 20 * u, cy + sin(a3) * 8 * u); c.quadraticCurveTo(cx + cos(a3) * Rx * 0.8, cy + sin(a3) * Ry * 1.2, cx + cos(a3) * Rx * 2, cy + sin(a3) * Ry * 4); c.stroke(); }
    /* the heart: a column of light from a cup of stamens */
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    c.fillStyle = lin(c, cx - 26 * u, 0, cx + 26 * u, 0, [[0, 'rgba(255,220,180,0)'], [0.5, 'rgba(255,246,220,0.8)'], [1, 'rgba(255,220,180,0)']]); c.fillRect(cx - 26 * u, 0, 52 * u, cy);
    glow(c, cx, cy, 120 * u, '#ffe0b0', 0.55); glow(c, cx, cy, 34 * u, '#ffffff', 0.9);
    c.globalCompositeOperation = op;
    var stam = []; for (i = 0; i < 22; i++) { var a2 = PI + i / 21 * PI, L = (36 + R() * 28) * u, ex = cx + cos(a2) * L * 0.9, ey = cy + sin(a2) * L * 0.9 - 6 * u;
      c.strokeStyle = 'rgba(255,240,210,0.85)'; c.lineWidth = max(1, 1.3 * u); c.beginPath(); c.moveTo(cx + cos(a2) * 6 * u, cy); c.quadraticCurveTo(cx + cos(a2) * L * 0.3, cy - L * 0.2, ex, ey); c.stroke(); stam.push([ex, ey]);
      c.fillStyle = '#ffd060'; circ(c, ex, ey, 2.4 * u); c.fill(); }
    grain(c, W, H, 0.08); vig(c, W, H, 0.45);
    return { u: u, cx: cx, cy: cy, veins: veins, stam: stam, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i, br = 0.8 + 0.2 * sin(t * 0.9);
    addGlow(g, function () {
      glow(g, d.cx, d.cy, 200 * u * br, '#ffc8e0', 0.22); glow(g, d.cx, d.cy, 46 * u, '#ffffff', 0.4 * br);
      for (i = 0; i < d.stam.length; i += 2) glow(g, d.stam[i][0], d.stam[i][1], 7 * u, '#ffe080', 0.4 + 0.3 * sin(t * 2 + i));
      for (i = 0; i < d.veins.length; i++) { var v = d.veins[i], q = (t * 0.18 + i * 0.29) % 1; glowE(g, v[0] + (v[2] - v[0]) * q, v[1] + (v[3] - v[1]) * q, 14 * u * (0.5 + v[4]), 24 * u * (0.5 + v[4]), '#fff0f8', 0.3 * sin(q * PI)); }
    });
    var R2 = RNG(29); for (i = 0; i < 46; i++) { var a = R2() * TAU, r = ((R2() * 0.9 + t * 0.03 * (0.4 + R2())) % 1) * max(W, H) * 0.6, x = d.cx + cos(a + t * 0.05) * r, y = d.cy + sin(a + t * 0.05) * r * 0.7 - r * 0.3; g.fillStyle = i % 3 ? '#ffe8a0' : '#ffffff'; g.globalAlpha = 0.25 + 0.5 * abs(sin(t * 1.5 + i)); g.fillRect(x, y, 1.6 * u, 1.6 * u); } g.globalAlpha = 1;
  }
};


/* =============================================================== BATTLE FLOORS for the Part Two places
   Each place: GT[id] (a 64px repeating tile, drawn by art.ground as usual), then a whole-arena painting
   (big shapes, markings and the edges of the arena) cached at 0.7 scale and laid over it, plus a little motion.
   Kept low in contrast in the middle so enemies and bullets read; the detail lives at the edges. */
var P2F = {};
function tlf(c, col) { c.fillStyle = col; c.fillRect(0, 0, TILE, TILE); }
function slabs(c, R, cols, gw, gh, joint, sheen) { /* stone slabs in a running bond, seamless */
  for (var j = 0; j < 64 / gh; j++) for (var i = -1; i <= 64 / gw; i++) { var x = i * gw + (j % 2) * gw / 2, y = j * gh; c.fillStyle = cols[floor(R() * cols.length)]; c.fillRect(x + 1, y + 1, gw - 2, gh - 2); if (sheen) { c.fillStyle = sheen; c.fillRect(x + 1, y + 1, gw - 2, 1.2); } }
  c.fillStyle = joint; for (j = 0; j <= 64 / gh; j++) { c.fillRect(0, j * gh - 0.5, 64, 1); for (i = -1; i <= 64 / gw; i++) c.fillRect(i * gw + (j % 2) * gw / 2 - 0.5, j * gh, 1, gh); }
}
function fringe(c, W, H, M, side, d, fn) { /* run fn(x, y, along, n) along one side of the arena, d apart */
  var L = side === 't' || side === 'b' ? W : H, n = Math.ceil((L + 2 * M) / d);
  for (var i = 0; i <= n; i++) { var a = -M + i * d; if (side === 't') fn(a, 0, i); else if (side === 'b') fn(a, H, i); else if (side === 'l') fn(0, a, i); else fn(W, a, i); }
}
function wash(c, R, W, H, n, col, a, r0, r1) { for (var i = 0; i < n; i++) blob(c, R() * W, R() * H, r0 + R() * (r1 - r0), (r0 + R() * (r1 - r0)) * (0.5 + R() * 0.5), col, a); }
function ringOut(c, W, H, M, col) { c.fillStyle = col; c.beginPath(); c.rect(-M, -M, W + 2 * M, H + 2 * M); c.rect(W, 0, -W, H); c.fill('evenodd'); }
function waterBand(c, x, y, w, h, top, bot, R, foam) { c.fillStyle = lin(c, 0, y, 0, y + h, [[0, top], [1, bot]]); c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 2; for (var i = 0; i < w * h / 4000; i++) { var rx = x + R() * w, ry = y + R() * h; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + 10 + R() * 30, ry); c.stroke(); }
  if (foam) { c.strokeStyle = foam; c.lineWidth = 3; c.beginPath(); for (var k = 0; k <= w; k += 12) c.lineTo(x + k, (foam.y || 0) + sin(k * 0.05) * 3); } }
function kerb(c, x0, y0, x1, y1, w, col, lit) { var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w; poly(c, [x0, y0, x1, y1, x1 + nx, y1 + ny, x0 + nx, y0 + ny]); c.fillStyle = col; c.fill(); if (lit) { c.strokeStyle = lit; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } }

/* ---------- harbourdusk: wet granite quay at dusk, the sea along the top ---------- */
GT.harbourdusk = function (c, R) { tlf(c, '#4a4048'); slabs(c, R, ['#4e4450', '#4a4048', '#52484f', '#484049'], 64, 32, 'rgba(20,14,22,0.35)', 'rgba(255,200,170,0.06)'); X.speck(c, R, 30, ['rgba(255,190,160,0.08)', 'rgba(0,0,0,0.12)'], 1.2); };
P2F.harbourdusk = { out: '#1c1626', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 14, '#ff9a70', 0.1, 120, 260); wash(c, R, W, H, 10, '#2a1e34', 0.18, 100, 220);
  for (var i = 0; i < 26; i++) { var px = R() * W, py = 120 + R() * (H - 160), rx = 18 + R() * 50; c.fillStyle = lin(c, 0, py - rx * 0.3, 0, py + rx * 0.3, [[0, 'rgba(255,190,140,0.35)'], [1, 'rgba(110,70,120,0.3)']]); ell(c, px, py, rx, rx * 0.32); c.fill(); }
  waterBand(c, -M, -M, W + 2 * M, M + 70, '#6a3c5a', '#2e2440', R); c.fillStyle = 'rgba(255,180,130,0.25)'; for (i = 0; i < 30; i++) c.fillRect(R() * W, -M + R() * (M + 60), 20 + R() * 50, 2);
  kerb(c, -M, 70, W + M, 70, 22, '#5e5058', 'rgba(255,200,160,0.5)'); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-M, 92, W + 2 * M, 6);
  fringe(c, W, H, M, 't', 120, function (x, y, i) { c.fillStyle = '#2a2026'; circ(c, x + 40, 80, 6); c.fill(); c.strokeStyle = 'rgba(255,190,140,0.4)'; c.lineWidth = 2; circ(c, x + 40, 80, 9); c.stroke(); });
  [['l', 0], ['r', W]].forEach(function (s) { var x = s[1], sd = s[0] === 'l' ? -1 : 1; c.fillStyle = '#3a2e3a'; c.fillRect(x + (sd < 0 ? -M : -6), 70, M + 6, H - 70 + M); c.fillStyle = '#5a4852'; c.fillRect(x + (sd < 0 ? -10 : -6), 70, 16, H - 70 + M); c.fillStyle = 'rgba(255,190,150,0.3)'; c.fillRect(x + (sd < 0 ? -10 : -6), 70, sd < 0 ? 2 : 16, H); });
  c.fillStyle = '#3e3440'; c.fillRect(-M, H - 6, W + 2 * M, M + 6); c.fillStyle = 'rgba(255,190,150,0.25)'; c.fillRect(-M, H - 6, W + 2 * M, 3);
} };

/* ---------- whitesails: the Assessor ship's deck, pale planks, white bulwarks, a brass line ---------- */
GT.whitesails = function (c, R) { tlf(c, '#c8c0b0'); for (var i = 0; i < 8; i++) { c.fillStyle = ['#ccc4b4', '#c4bcac', '#d0c8b8', '#c6beae'][floor(R() * 4)]; c.fillRect(i * 8 + 0.5, 0, 7, 64); c.fillStyle = 'rgba(90,76,60,0.3)'; c.fillRect(i * 8, 0, 0.8, 64); var jy = floor(R() * 64); c.fillRect(i * 8, jy, 8, 0.8); c.fillStyle = 'rgba(80,70,60,0.5)'; c.fillRect(i * 8 + 2, jy + 2, 0.9, 0.9); c.fillRect(i * 8 + 5, jy + 2, 0.9, 0.9); } X.speck(c, R, 20, ['rgba(110,96,80,0.15)'], 1); };
P2F.whitesails = { out: '#4e6278', paint: function (c, R, W, H, M) {
  c.fillStyle = 'rgba(70,80,110,0.08)'; poly(c, [W * 0.05, H * 0.15, W * 0.7, H * 0.08, W * 0.95, H * 0.42, W * 0.3, H * 0.5]); c.fill(); poly(c, [W * 0.2, H * 0.6, W * 0.85, H * 0.55, W, H * 0.8, W * 0.4, H * 0.86]); c.fill();
  c.strokeStyle = 'rgba(176,140,70,0.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, -M); c.lineTo(W / 2, H + M); c.stroke();
  for (var y = 40; y < H; y += 65) { c.lineWidth = y % 260 < 65 ? 4 : 2.5; var tw = y % 260 < 65 ? 26 : 12; c.beginPath(); c.moveTo(W / 2 - tw, y); c.lineTo(W / 2 + tw, y); c.stroke(); }
  [[W * 0.25, H * 0.22], [W * 0.75, H * 0.8]].forEach(function (h) { c.fillStyle = '#8a7a64'; c.fillRect(h[0] - 70, h[1] - 50, 140, 100); c.fillStyle = '#3a3228'; c.fillRect(h[0] - 62, h[1] - 42, 124, 84); c.fillStyle = '#9a8a70'; for (var k = 0; k < 7; k++) c.fillRect(h[0] - 62 + k * 20, h[1] - 42, 4, 84); for (k = 0; k < 5; k++) c.fillRect(h[0] - 62, h[1] - 42 + k * 20, 124, 4); });
  c.fillStyle = '#d8d2c4'; circ(c, W * 0.5, H * 0.14, 34); c.fill(); c.strokeStyle = '#b89a5a'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#efeae0'; circ(c, W * 0.5, H * 0.14, 22); c.fill();
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1], x0 = sd < 0 ? -M : W - 30;
    c.fillStyle = '#5a7088'; c.fillRect(sd < 0 ? -M : W + 20, -M, M - 20, H + 2 * M);
    c.fillStyle = lin(c, x0, 0, x0 + M + 30, 0, sd < 0 ? [[0, '#c8ccd4'], [1, '#f2f3f4']] : [[0, '#f2f3f4'], [1, '#c8ccd4']]); c.fillRect(sd < 0 ? -20 : W - 30, -M, 50, H + 2 * M);
    c.fillStyle = '#b89a5a'; c.fillRect(sd < 0 ? 18 : W - 30, -M, 12, H + 2 * M);
    c.fillStyle = 'rgba(80,96,120,0.25)'; for (var y2 = -M; y2 < H + M; y2 += 90) c.fillRect(sd < 0 ? -20 : W - 30, y2, 50, 8);
    c.fillStyle = 'rgba(70,80,100,0.18)'; c.fillRect(sd < 0 ? 30 : W - 60, -M, 30, H + 2 * M); });
} };

/* ---------- countingroom: polished boards, a red runner with gold borders, ledger walls ---------- */
GT.countingroom = function (c, R) { tlf(c, '#4a2e1e'); for (var j = 0; j < 8; j++) { c.fillStyle = ['#4e321f', '#462b1b', '#523422', '#4a2e1c'][floor(R() * 4)]; c.fillRect(0, j * 8 + 0.5, 64, 7); c.fillStyle = 'rgba(255,200,140,0.06)'; c.fillRect(0, j * 8 + 0.5, 64, 1); c.fillStyle = 'rgba(0,0,0,0.35)'; var jx = floor(R() * 64); c.fillRect(jx, j * 8, 0.8, 8); c.fillRect(0, j * 8, 64, 0.6); } };
P2F.countingroom = { out: '#140c08', paint: function (c, R, W, H, M) {
  var rw = 300; c.fillStyle = '#5a1a18'; c.fillRect(W / 2 - rw / 2, -M, rw, H + 2 * M); c.fillStyle = 'rgba(0,0,0,0.2)'; for (var y = -M; y < H + M; y += 6) c.fillRect(W / 2 - rw / 2, y, rw, 1);
  c.strokeStyle = '#c8a050'; c.lineWidth = 6; c.strokeRect(W / 2 - rw / 2 + 14, -M - 10, rw - 28, H + 2 * M + 20); c.lineWidth = 2; c.strokeRect(W / 2 - rw / 2 + 26, -M - 10, rw - 52, H + 2 * M + 20);
  c.strokeStyle = 'rgba(200,160,80,0.6)'; c.lineWidth = 3; circ(c, W / 2, H / 2, 110); c.stroke(); circ(c, W / 2, H / 2, 96); c.stroke();
  c.beginPath(); c.moveTo(W / 2, H / 2 - 60); c.lineTo(W / 2, H / 2 + 50); c.moveTo(W / 2 - 60, H / 2 - 40); c.lineTo(W / 2 + 60, H / 2 - 40); c.stroke(); [-1, 1].forEach(function (s) { c.beginPath(); c.arc(W / 2 + s * 60, H / 2 - 10, 22, 0, PI); c.stroke(); });
  c.globalCompositeOperation = 'lighter'; for (var i = 0; i < 3; i++) { c.fillStyle = 'rgba(140,170,220,0.08)'; poly(c, [W * 0.62, 120 + i * 380, W * 0.9, 80 + i * 380, W * 0.98, 300 + i * 380, W * 0.7, 340 + i * 380]); c.fill(); } c.globalCompositeOperation = 'source-over';
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1], x0 = sd < 0 ? -M : W - 50, ww = M + 50; c.fillStyle = '#2a1a10'; c.fillRect(x0, -M, ww, H + 2 * M);
    for (var y2 = -M; y2 < H + M; y2 += 9) { var bw2 = 30 + R() * 14; c.fillStyle = ['#6a2418', '#3a4a2a', '#2a3a4a', '#7a5a2a', '#4a2a3a'][floor(R() * 5)]; c.fillRect(sd < 0 ? W * 0 + 50 - bw2 - 6 : W - 44, y2, bw2, 7); c.fillStyle = 'rgba(216,168,80,0.4)'; c.fillRect(sd < 0 ? 50 - 18 : W - 44 + bw2 - 12, y2 + 2, 3, 3); }
    for (y2 = -M; y2 < H + M; y2 += 220) { c.fillStyle = '#1a100a'; c.fillRect(x0, y2, ww, 14); }
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(sd < 0 ? 50 : W - 70, -M, 20, H + 2 * M); });
} };

/* ---------- saltmerelow: wet mud at the lowest tide, sky-filled channels, the stubs of drowned walls ---------- */
GT.saltmerelow = function (c, R) { tlf(c, '#5e584e'); for (var k = 0; k < 8; k++) X.wrapEll(c, R() * 64, R() * 64, 8 + R() * 14, 3 + R() * 5, R() * 3, R() < 0.5 ? 'rgba(80,74,64,0.5)' : 'rgba(110,104,92,0.35)');
  c.strokeStyle = 'rgba(40,36,30,0.3)'; c.lineWidth = 0.8; for (k = 0; k < 6; k++) { var y = k * 11 + R() * 4; c.beginPath(); c.moveTo(0, y); for (var x = 0; x <= 64; x += 8) c.lineTo(x, y + sin(x * 0.2 + k) * 1.5); c.stroke(); } X.speck(c, R, 14, ['rgba(230,220,210,0.4)', 'rgba(60,70,50,0.4)'], 1.3); };
P2F.saltmerelow = { out: '#2e2a26', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 16, '#8a8478', 0.18, 100, 240);
  for (var i = 0; i < 4; i++) { var y0 = 150 + i * 330 + R() * 60, ph = R() * 6, th = 18 + R() * 16; c.beginPath(); for (var x = -M; x <= W + M; x += 20) c.lineTo(x, y0 + sin(x / 140 + ph) * 50); for (x = W + M; x >= -M; x -= 20) c.lineTo(x, y0 + th + sin(x / 140 + ph) * 50 + sin(x / 37) * 4); c.closePath();
    c.fillStyle = lin(c, 0, y0 - 50, 0, y0 + 60, [[0, '#8a96a6'], [1, '#5a6878']]); c.fill(); c.strokeStyle = 'rgba(30,26,22,0.5)'; c.lineWidth = 4; c.stroke(); c.strokeStyle = 'rgba(255,240,230,0.25)'; c.lineWidth = 1.5; c.beginPath(); for (x = -M; x <= W + M; x += 20) c.lineTo(x, y0 + 3 + sin(x / 140 + ph) * 50); c.stroke(); }
  for (i = 0; i < 9; i++) { var rx = 60 + R() * (W - 120), ry = 60 + R() * (H - 120); if (Math.hypot(rx - W / 2, ry - H / 2) < 230) continue; var w = 70 + R() * 80, h = 50 + R() * 60;
    c.strokeStyle = '#4a4644'; c.lineWidth = 12; c.beginPath(); c.moveTo(rx, ry + h); c.lineTo(rx, ry); c.lineTo(rx + w * (0.4 + R() * 0.6), ry); c.stroke(); c.strokeStyle = 'rgba(200,196,200,0.3)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(54,70,40,0.5)'; ell(c, rx, ry + h, 16, 6); c.fill(); }
  ringOut(c, W, H, M, '#3a3634');
  fringe(c, W, H, M, 't', 70, function (x, y, i) { c.fillStyle = i % 2 ? '#3c3b40' : '#46454c'; poly(c, [x, 20, x + 35, -30, x + 70, 20]); c.fill(); c.fillStyle = 'rgba(255,226,210,0.35)'; poly(c, [x, 20, x + 35, -30, x + 37, -26, x + 4, 20]); c.fill(); });
  fringe(c, W, H, M, 'b', 80, function (x, y, i) { c.fillStyle = i % 2 ? '#3c3b40' : '#46454c'; poly(c, [x, H + 40, x + 40, H - 20, x + 80, H + 40]); c.fill(); });
  [['l', -1], ['r', 1]].forEach(function (s) { c.fillStyle = 'rgba(54,70,40,0.6)'; for (var y2 = 0; y2 < H; y2 += 30) { ell(c, s[1] < 0 ? 10 + R() * 20 : W - 10 - R() * 20, y2, 20 + R() * 20, 8); c.fill(); } });
} };

/* ---------- lampzero: bronze plates under the dome, engraved rings round the first lamp ---------- */
GT.lampzero = function (c, R) { tlf(c, '#3a2a1a'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#3e2c1c', '#36261a', '#42301e'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(255,200,120,0.08)'; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 1.2); c.fillStyle = 'rgba(255,200,120,0.25)'; [[4, 4], [27, 4], [4, 27], [27, 27]].forEach(function (p) { c.fillRect(i * 32 + p[0], j * 32 + p[1], 1.4, 1.4); }); } };
P2F.lampzero = { out: '#0c0806', paint: function (c, R, W, H, M) {
  var cx = W / 2, cy = H / 2;
  c.fillStyle = rad(c, cx, cy, 0, 700, [[0, 'rgba(255,190,110,0.16)'], [1, 'rgba(0,0,0,0.25)']]); c.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  for (var k = 1; k < 9; k++) { c.strokeStyle = rgba('#e0a85a', 0.42 - k * 0.03); c.lineWidth = k % 3 === 0 ? 5 : 2.5; circ(c, cx, cy, k * 75); c.stroke(); }
  for (var i = 0; i < 24; i++) { var a = i / 24 * TAU; c.strokeStyle = 'rgba(224,168,90,0.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + cos(a) * 150, cy + sin(a) * 150); c.lineTo(cx + cos(a) * 900, cy + sin(a) * 900); c.stroke();
    if (i % 2 === 0) { c.fillStyle = 'rgba(240,190,110,0.35)'; c.save(); c.translate(cx + cos(a) * 262, cy + sin(a) * 262); c.rotate(a); c.fillRect(-10, -3, 20, 6); c.restore(); } }
  c.fillStyle = 'rgba(255,200,120,0.25)'; circ(c, cx, cy, 34); c.fill(); c.strokeStyle = 'rgba(255,220,150,0.6)'; c.lineWidth = 3; c.stroke();
  ringOut(c, W, H, M, '#120c08');
  fringe(c, W, H, M, 't', 100, function (x) { c.fillStyle = '#2a1c12'; c.fillRect(x + 20, -M, 60, M + 30); c.fillStyle = '#080503'; c.beginPath(); c.moveTo(x + 30, 30); c.lineTo(x + 30, -20); c.arc(x + 50, -20, 20, PI, TAU); c.lineTo(x + 70, 30); c.fill(); c.fillStyle = 'rgba(255,190,110,0.35)'; c.fillRect(x + 20, 28, 60, 4); });
  fringe(c, W, H, M, 'b', 100, function (x) { c.fillStyle = '#2a1c12'; c.fillRect(x + 20, H - 26, 60, M + 30); c.fillStyle = 'rgba(255,190,110,0.3)'; c.fillRect(x + 20, H - 26, 60, 3); });
  [0, W].forEach(function (x) { c.fillStyle = '#1e140c'; c.fillRect(x === 0 ? -M : W - 24, -M, M + 24, H + 2 * M); c.fillStyle = 'rgba(255,190,110,0.3)'; c.fillRect(x === 0 ? 22 : W - 24, -M, 3, H + 2 * M); for (var y = 40; y < H; y += 160) { c.fillStyle = '#5a3c1c'; c.fillRect(x === 0 ? -6 : W - 22, y, 28, 28); } });
} };

/* ---------- rootway: black wet reef at night, the Root glowing through the rock and water ---------- */
GT.rootway = function (c, R) { tlf(c, '#141a22'); for (var k = 0; k < 9; k++) X.wrapEll(c, R() * 64, R() * 64, 6 + R() * 12, 4 + R() * 8, R() * 3, R() < 0.5 ? 'rgba(30,40,50,0.6)' : 'rgba(10,14,20,0.5)'); X.speck(c, R, 20, ['rgba(140,220,210,0.12)', 'rgba(200,230,255,0.1)'], 1); };
P2F.rootway = { out: '#060c14', paint: function (c, R, W, H, M) {
  var segs = [];
  function rootF(x, y, a, len, w, d) { var n2 = 4, px = x, py = y; for (var q = 1; q <= n2; q++) { a += (R() - 0.5) * 0.5; var nx = px + cos(a) * len / n2, ny = py + sin(a) * len / n2; segs.push([px, py, nx, ny, w * (1 - q / n2 * 0.3)]); px = nx; py = ny; }
    if (d <= 0) return; var nb = R() < 0.4 ? 3 : 2; for (var b = 0; b < nb; b++) rootF(px, py, a + (R() - 0.5) * 1.6, len * (0.55 + R() * 0.25), w * 0.6, d - 1); }
  for (var i = 0; i < 3; i++) { var top = i !== 1; rootF(W * (0.2 + i * 0.3) + (R() - 0.5) * 100, top ? -60 : H + 60, top ? PI / 2 : -PI / 2, 420, 16, 4); }
  var s;
  c.lineCap = 'round'; c.globalCompositeOperation = 'lighter';
  for (var pass = 0; pass < 3; pass++) for (i = 0; i < segs.length; i++) { s = segs[i]; c.strokeStyle = pass === 0 ? 'rgba(26,168,154,0.07)' : pass === 1 ? 'rgba(64,232,200,0.16)' : 'rgba(210,255,240,0.3)'; c.lineWidth = s[4] * (pass === 0 ? 5 : pass === 1 ? 1.6 : 0.4); c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); c.stroke(); }
  c.globalCompositeOperation = 'source-over'; c.lineCap = 'butt';
  for (i = 0; i < 18; i++) { var px = R() * W, py = R() * H, r = 20 + R() * 50; c.fillStyle = 'rgba(10,30,40,0.55)'; ell(c, px, py, r, r * 0.6); c.fill(); c.strokeStyle = 'rgba(140,230,220,0.2)'; c.lineWidth = 2; c.stroke(); }
  ringOut(c, W, H, M, '#081420');
  [['t', 0], ['b', H]].forEach(function (s2) { var y = s2[1]; waterBand(c, -M, s2[0] === 't' ? -M : H - 50, W + 2 * M, M + 50, '#0a1a28', '#06101a', R); c.strokeStyle = 'rgba(200,240,236,0.35)'; c.lineWidth = 4; c.beginPath(); for (var x = -M; x <= W + M; x += 14) c.lineTo(x, (s2[0] === 't' ? 0 : H - 50) + sin(x * 0.04) * 6); c.stroke(); });
  P2F.rootway.segs = segs.filter(function (s3) { return s3[4] > 4; }).slice(0, 40);
}, dyn: function (g, t) { var S = P2F.rootway.segs; if (!S) return; g.globalCompositeOperation = 'lighter'; for (var i = 0; i < S.length; i++) { var s = S[i], q = (t * 0.3 + i * 0.137) % 1; glow(g, s[0] + (s[2] - s[0]) * q, s[1] + (s[3] - s[1]) * q, 30, '#8affe0', 0.35 * sin(q * PI)); } g.globalCompositeOperation = 'source-over'; } };

/* ---------- iceline: pack ice, blue cracks, the frozen-in hull along the left ---------- */
GT.iceline = function (c, R) { tlf(c, '#c4d0e4'); for (var k = 0; k < 7; k++) X.wrapEll(c, R() * 64, R() * 64, 10 + R() * 16, 6 + R() * 10, R() * 3, R() < 0.5 ? 'rgba(230,238,250,0.25)' : 'rgba(150,170,210,0.12)');
  c.strokeStyle = 'rgba(80,110,170,0.35)'; c.lineWidth = 0.8; X.wrapDraw(c, function (c2) { c2.beginPath(); c2.moveTo(5, 10); c2.lineTo(20, 22); c2.lineTo(18, 40); c2.moveTo(40, 5); c2.lineTo(52, 30); c2.lineTo(60, 34); c2.stroke(); }); X.speck(c, R, 16, ['rgba(255,255,255,0.7)'], 1); };
P2F.iceline = { out: '#8a98c0', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 18, '#ffffff', 0.25, 80, 200); wash(c, R, W, H, 10, '#8aa0d0', 0.18, 80, 200);
  for (var i = 0; i < 3; i++) { var y0 = 200 + i * 420 + R() * 80, ph = R() * 6; c.fillStyle = '#2c3a58'; c.beginPath(); for (var x = 120; x <= W + M; x += 16) c.lineTo(x, y0 + sin(x / 90 + ph) * 20); for (x = W + M; x >= 120; x -= 16) c.lineTo(x, y0 + 7 + sin(x / 90 + ph) * 20 + sin(x / 23) * 3); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,190,170,0.35)'; for (x = 160; x < W; x += 70) c.fillRect(x, y0 + 2 + sin(x / 90 + ph) * 20, 24, 2); }
  c.strokeStyle = 'rgba(70,100,170,0.35)'; c.lineWidth = 2; for (i = 0; i < 30; i++) { var sx = R() * W, sy = R() * H; c.beginPath(); c.moveTo(sx, sy); for (var k = 0; k < 4; k++) { sx += (R() - 0.5) * 60; sy += (R() - 0.5) * 60; c.lineTo(sx, sy); } c.stroke(); }
  ringOut(c, W, H, M, '#a8b4d4');
  /* the hull along the left */
  c.fillStyle = '#3c4058'; c.fillRect(-M, -M, M + 40, H + 2 * M); c.fillStyle = '#5a5e78'; for (var y = -M; y < H + M; y += 24) c.fillRect(-M, y, M + 40, 20); c.fillStyle = '#e8eef8'; c.fillRect(20, -M, 20, H + 2 * M); c.fillStyle = 'rgba(255,255,255,0.6)'; for (y = 0; y < H; y += 50) { poly(c, [40, y, 60, y + 10, 40, y + 22]); c.fill(); }
  /* pressure ridges along the other edges */
  function blocks(x0, y0, x1, y1, n) { for (var j = 0; j < n; j++) { var f = j / n, bx = x0 + (x1 - x0) * f + (R() - 0.5) * 30, by = y0 + (y1 - y0) * f + (R() - 0.5) * 30, bw = 30 + R() * 40, bh = 20 + R() * 30; c.save(); c.translate(bx, by); c.rotate((R() - 0.5) * 1.4); c.fillStyle = lin(c, -bw / 2, 0, bw / 2, 0, [[0, '#94a2d0'], [0.5, '#d4dcf2'], [1, '#ffe4dc']]); c.fillRect(-bw / 2, -bh / 2, bw, bh); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(-bw / 2, -bh / 2, bw, 3); c.restore(); } }
  blocks(-M, -10, W + M, -10, 40); blocks(-M, H + 10, W + M, H + 10, 40); blocks(W + 10, -M, W + 10, H + M, 48);
} };

/* ---------- kell: packed snow over cobbles, sled tracks, house fronts with warm windows ---------- */
GT.kell = function (c, R) { tlf(c, '#c8d2e4'); for (var j = 0; j < 4; j++) for (var i = 0; i < 5; i++) if (R() < 0.18) { c.fillStyle = 'rgba(110,120,140,0.16)'; c.beginPath(); c.ellipse(i * 14 + (j % 2) * 7, j * 16 + 8, 5, 4, 0, 0, TAU); c.fill(); }
  for (var k = 0; k < 6; k++) X.wrapEll(c, R() * 64, R() * 64, 10 + R() * 14, 6 + R() * 8, R() * 3, 'rgba(240,246,255,0.18)'); X.speck(c, R, 14, ['rgba(255,255,255,0.8)', 'rgba(120,140,180,0.25)'], 1); };
P2F.kell = { out: '#1e2638', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 14, '#ffffff', 0.25, 80, 200);
  c.strokeStyle = 'rgba(100,120,170,0.35)'; c.lineWidth = 4; [W * 0.42, W * 0.46].forEach(function (x) { c.beginPath(); c.moveTo(x, -M); c.bezierCurveTo(x + 120, H * 0.3, x - 160, H * 0.7, x + 40, H + M); c.stroke(); });
  c.fillStyle = 'rgba(100,120,170,0.3)'; for (var i = 0; i < 40; i++) { var fy = 30 + i * 32, fx = W * 0.62 + sin(i * 0.4) * 60 + (i % 2 ? 9 : -9); ell(c, fx, fy, 5, 8); c.fill(); }
  ringOut(c, W, H, M, '#2a3448');
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1], x0 = sd < 0 ? -M : W - 40;
    for (var y = -M; y < H + M; y += 150) { var hw = 120 + R() * 40; c.fillStyle = mix('#3a4a6a', '#5a4a48', R()); c.fillRect(x0, y, M + 40, hw - 10);
      c.fillStyle = '#eef4ff'; c.fillRect(x0, y - 4, M + 40, 14); c.fillStyle = 'rgba(255,200,120,0.9)'; c.fillRect(sd < 0 ? 22 : W - 34, y + 40, 12, 26); c.fillRect(sd < 0 ? 22 : W - 34, y + 80, 12, 20);
      c.fillStyle = 'rgba(255,190,110,0.22)'; poly(c, [sd < 0 ? 40 : W - 40, y + 30, sd < 0 ? 150 : W - 150, y + 10, sd < 0 ? 170 : W - 170, y + 120, sd < 0 ? 40 : W - 40, y + 106]); c.fill(); }
    c.fillStyle = '#f4f8ff'; for (y = -M; y < H + M; y += 40) { blob(c, sd < 0 ? 50 : W - 50, y, 40, 20, '#ffffff', 0.9); } });
  c.fillStyle = '#eef4ff'; c.fillRect(-M, -M, W + 2 * M, M + 10); c.fillRect(-M, H - 10, W + 2 * M, M + 10);
} };

/* ---------- tithepost: wind-packed snow, the pillar's plinth at the top, marker posts ---------- */
GT.tithepost = function (c, R) { tlf(c, '#dfe3ea'); c.strokeStyle = 'rgba(150,160,184,0.3)'; c.lineWidth = 1; X.wrapDraw(c, function (c2) { for (var k = 0; k < 5; k++) { var y = k * 13 + 4; c2.beginPath(); c2.moveTo(4 + k * 9, y); c2.quadraticCurveTo(20 + k * 9, y - 2, 40 + k * 9, y + 1); c2.stroke(); } }); X.speck(c, R, 18, ['rgba(255,255,255,0.9)', 'rgba(140,150,170,0.25)'], 1.2); };
P2F.tithepost = { out: '#b8c0cc', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 14, '#ffffff', 0.3, 80, 220); wash(c, R, W, H, 8, '#9aa6c0', 0.12, 100, 220);
  c.fillStyle = 'rgba(120,130,150,0.25)'; poly(c, [W / 2 - 90, 0, W / 2 + 90, 0, W / 2 + 260, 220, W / 2 + 60, 240]); c.fill();
  c.fillStyle = '#c8ccd4'; c.fillRect(W / 2 - 110, -M, 220, M + 80); c.fillStyle = '#f6f6f6'; c.fillRect(W / 2 - 96, -M, 192, M + 66); c.fillStyle = '#ffffff'; c.fillRect(W / 2 - 60, -M, 120, M + 40); c.fillStyle = '#9a1e1e'; c.fillRect(W / 2 - 62, 6, 124, 6);
  c.strokeStyle = 'rgba(120,126,140,0.5)'; c.lineWidth = 2; for (var k = 0; k < 4; k++) { c.beginPath(); c.moveTo(W / 2 - 96, 70 - k * 16); c.lineTo(W / 2 + 96, 70 - k * 16); c.stroke(); }
  for (var i = 0; i < 14; i++) { var a = PI * 0.1 + i / 13 * PI * 0.8, sx = W / 2 + cos(a) * 170, sy = 40 + sin(a) * 140; c.fillStyle = '#5a5650'; ell(c, sx, sy, 12, 8); c.fill(); c.fillStyle = '#ffffff'; ell(c, sx, sy - 4, 9, 4); c.fill(); }
  ringOut(c, W, H, M, '#cdd3dc');
  fringe(c, W, H, M, 'b', 60, function (x) { blob(c, x, H + 10, 70, 30, '#ffffff', 0.9); blob(c, x + 10, H + 26, 60, 16, '#9aa6c0', 0.25); });
  fringe(c, W, H, M, 'l', 60, function (x, y) { blob(c, -10, y, 40, 60, '#ffffff', 0.9); }); fringe(c, W, H, M, 'r', 60, function (x, y) { blob(c, W + 10, y, 40, 60, '#ffffff', 0.9); });
}, dyn: function (g, t, x0, y0, w, h) { g.fillStyle = 'rgba(255,255,255,0.18)'; for (var i = 0; i < 6; i++) { var x = ((t * 120 * (1 + i * 0.2) + i * 400) % (w + 800)) - 400, y = (i * 233) % h; ell(g, x, y, 260, 24); g.fill(); } } };

/* ---------- hush: black sand, the sea's pale lace along the top, silence ---------- */
GT.hush = function (c, R) { tlf(c, '#34343a'); X.speck(c, R, 120, ['rgba(70,72,80,0.6)', 'rgba(14,14,18,0.6)', 'rgba(110,112,120,0.35)'], 1.4); for (var k = 0; k < 5; k++) X.wrapEll(c, R() * 64, R() * 64, 10 + R() * 14, 6 + R() * 8, R() * 3, 'rgba(40,40,48,0.4)'); };
P2F.hush = { out: '#0c0d10', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 12, '#4a4c56', 0.15, 100, 240);
  waterBand(c, -M, -M, W + 2 * M, M + 90, '#10131a', '#1a1e26', R);
  for (var k = 0; k < 3; k++) { c.strokeStyle = 'rgba(200,206,214,' + (0.4 - k * 0.12) + ')'; c.lineWidth = 4 - k; c.beginPath(); for (var x = -M; x <= W + M; x += 12) c.lineTo(x, 90 + k * 20 + sin(x * 0.02 + k) * 10 + sin(x * 0.07) * 3); c.stroke(); }
  c.fillStyle = 'rgba(150,160,180,0.08)'; c.fillRect(-M, 90, W + 2 * M, 80);
  for (var i = 0; i < 8; i++) { var tx = R() * W, ty = 300 + R() * (H - 400); if (Math.hypot(tx - W / 2, ty - H / 2) < 220) continue; c.save(); c.translate(tx, ty); c.rotate(R() * PI); c.fillStyle = '#18181c'; c.fillRect(-60, -7, 120, 14); c.fillStyle = 'rgba(150,156,168,0.15)'; c.fillRect(-60, -7, 120, 3); c.restore(); }
  ringOut(c, W, H, M, '#0e0e12');
  fringe(c, W, H, M, 'b', 90, function (x) { blob(c, x, H + 20, 90, 50, '#141418', 0.95); });
  [0, W].forEach(function (x) { fringe(c, W, H, M, x ? 'r' : 'l', 70, function (a, y) { c.fillStyle = '#121216'; ell(c, x + (x ? 20 : -20), y, 40, 34); c.fill(); c.fillStyle = 'rgba(150,156,170,0.1)'; ell(c, x + (x ? 8 : -8), y - 12, 20, 6); c.fill(); }); });
}, dyn: function (g, t, x0, y0, w, h) { var sw = (sin(t * 0.5) * 0.5 + 0.5) * 20; g.strokeStyle = 'rgba(210,214,222,' + (0.15 + 0.15 * sin(t * 0.5 + 1)) + ')'; g.lineWidth = 3; g.beginPath(); for (var x = 0; x <= w; x += 20) g.lineTo(x, 80 + sw + sin(x * 0.02 + t * 0.3) * 10); g.stroke(); } };

/* ---------- unlitcamp: cold cave rock, chalk tallies, bedrolls at the walls ---------- */
GT.unlitcamp = function (c, R) { tlf(c, '#46444f'); for (var k = 0; k < 8; k++) X.wrapEll(c, R() * 64, R() * 64, 8 + R() * 14, 5 + R() * 9, R() * 3, R() < 0.5 ? 'rgba(84,82,96,0.25)' : 'rgba(30,28,38,0.2)'); c.strokeStyle = 'rgba(20,18,26,0.5)'; c.lineWidth = 0.8; X.wrapDraw(c, function (c2) { c2.beginPath(); c2.moveTo(10, 50); c2.lineTo(24, 40); c2.lineTo(30, 44); c2.moveTo(44, 12); c2.lineTo(58, 20); c2.stroke(); }); X.speck(c, R, 16, ['rgba(160,160,190,0.15)'], 1); };
P2F.unlitcamp = { out: '#0c0b12', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#6a6a88', 0.12, 100, 220); wash(c, R, W, H, 8, '#14131c', 0.25, 100, 200);
  c.strokeStyle = 'rgba(210,210,230,0.35)'; c.lineWidth = 3; for (var g2 = 0; g2 < 6; g2++) { var gx = 120 + R() * (W - 240), gy = 120 + R() * (H - 240); if (Math.hypot(gx - W / 2, gy - H / 2) < 240) continue; for (var i = 0; i < 5; i++) { c.beginPath(); if (i === 4) { c.moveTo(gx - 6, gy + 26); c.lineTo(gx + 38, gy + 4); } else { c.moveTo(gx + i * 10, gy); c.lineTo(gx + i * 10 + 2, gy + 28); } c.stroke(); } }
  for (i = 0; i < 9; i++) { var bx = R() < 0.5 ? 70 + R() * 60 : W - 130 + R() * 60, by = 100 + R() * (H - 200); c.save(); c.translate(bx, by); c.rotate((R() - 0.5) * 0.4); c.fillStyle = R() < 0.5 ? '#3a3036' : '#2c2a34'; c.fillRect(-26, -50, 52, 100); c.fillStyle = 'rgba(160,160,190,0.12)'; c.fillRect(-26, -50, 52, 14); c.restore(); }
  ringOut(c, W, H, M, '#0e0d14');
  ['t', 'b', 'l', 'r'].forEach(function (sd) { fringe(c, W, H, M, sd, 46, function (x, y) { var px = sd === 'l' ? -10 : sd === 'r' ? W + 10 : x, py = sd === 't' ? -10 : sd === 'b' ? H + 10 : y, r = 40 + R() * 40; c.fillStyle = R() < 0.5 ? '#16151e' : '#1c1a24'; ell(c, px, py, r, r * 0.8); c.fill(); c.fillStyle = 'rgba(150,150,190,0.1)'; ell(c, px - r * 0.2, py - r * 0.3, r * 0.5, r * 0.2); c.fill(); }); });
} };

/* ---------- pressout: white paving with light in its grooves, the cliff drop on the left ---------- */
GT.pressout = function (c, R) { tlf(c, '#d4d8de'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#dadee4', '#d0d4da', '#dee2e6'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 1.2); } c.fillStyle = 'rgba(110,120,140,0.45)'; c.fillRect(0, 0, 64, 1); c.fillRect(0, 32, 64, 1); c.fillRect(0, 0, 1, 64); c.fillRect(32, 0, 1, 64); X.speck(c, R, 10, ['rgba(120,130,150,0.2)'], 1); };
P2F.pressout = { out: '#3a4656', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#ffffff', 0.2, 100, 240);
  c.strokeStyle = 'rgba(60,200,240,0.55)'; c.lineWidth = 4; for (var x = 128; x < W; x += 256) { c.beginPath(); c.moveTo(x, -M); c.lineTo(x, H + M); c.stroke(); } for (var y = 128; y < H; y += 256) { c.beginPath(); c.moveTo(-M, y); c.lineTo(W + M, y); c.stroke(); }
  c.fillStyle = '#7ae0ff'; for (x = 128; x < W; x += 256) for (y = 128; y < H; y += 256) { circ(c, x, y, 8); c.fill(); }
  ringOut(c, W, H, M, '#4a5666');
  c.fillStyle = lin(c, -M, 0, 30, 0, [[0, '#2a3646'], [1, '#5a6a7e']]); c.fillRect(-M, -M, M + 30, H + 2 * M); c.fillStyle = 'rgba(230,240,250,0.3)'; for (y = -M; y < H + M; y += 40) c.fillRect(-M + R() * 40, y, 20 + R() * 30, 2);
  c.fillStyle = '#c8ced6'; c.fillRect(24, -M, 10, H + 2 * M); for (y = -M; y < H + M; y += 60) { c.fillStyle = '#aab2be'; c.fillRect(22, y, 14, 14); }
  [['t'], ['b']].forEach(function (s) { c.fillStyle = '#eef2f6'; c.fillRect(-M, s[0] === 't' ? -M : H - 20, W + 2 * M, M + 20); c.fillStyle = 'rgba(80,220,255,0.6)'; c.fillRect(-M, s[0] === 't' ? 0 : H - 20, W + 2 * M, 3); });
  c.fillStyle = '#f2f4f6'; c.fillRect(W - 40, -M, M + 40, H + 2 * M); for (y = 0; y < H; y += 120) { c.fillStyle = 'rgba(120,130,150,0.4)'; c.fillRect(W - 40, y, M + 40, 4); c.fillStyle = 'rgba(80,220,255,0.8)'; c.fillRect(W - 30, y + 30, 6, 60); }
}, dyn: function (g, t, x0, y0, w, h) { g.globalCompositeOperation = 'lighter'; for (var i = 0; i < 4; i++) { var q = (t * 0.25 + i * 0.25) % 1, x = 128 + (i % 4) * 256; glowE(g, x, q * h, 14, 50, '#8ae8ff', 0.5); var y = 128 + (i % 5) * 256; glowE(g, (1 - q) * w, y, 50, 14, '#8ae8ff', 0.45); } g.globalCompositeOperation = 'source-over'; } };

/* ---------- pressin: white tiles, light channels in the floor, machine housings at the walls ---------- */
GT.pressin = function (c, R) { tlf(c, '#e8ecf0'); c.fillStyle = 'rgba(140,150,170,0.35)'; c.fillRect(0, 0, 64, 1); c.fillRect(0, 0, 1, 64); c.fillRect(0, 32, 64, 0.6); c.fillRect(32, 0, 0.6, 64); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(2, 2, 26, 1); c.fillRect(34, 34, 26, 1); X.speck(c, R, 8, ['rgba(150,160,180,0.2)'], 1); };
P2F.pressin = { out: '#9aa4b2', paint: function (c, R, W, H, M) {
  c.fillStyle = 'rgba(255,255,255,0.35)'; poly(c, [W * 0.3, -M, W * 0.7, -M, W * 0.8, H + M, W * 0.2, H + M]); c.fill();
  var lines = [[W * 0.25, -M, W * 0.25, H + M], [W * 0.75, -M, W * 0.75, H + M], [-M, H * 0.3, W + M, H * 0.3], [-M, H * 0.7, W + M, H * 0.7]];
  lines.forEach(function (L) { c.strokeStyle = '#8a96a8'; c.lineWidth = 14; c.beginPath(); c.moveTo(L[0], L[1]); c.lineTo(L[2], L[3]); c.stroke(); c.strokeStyle = 'rgba(60,200,240,0.8)'; c.lineWidth = 6; c.stroke(); c.strokeStyle = 'rgba(220,250,255,0.9)'; c.lineWidth = 2; c.stroke(); });
  [[W * 0.25, H * 0.3], [W * 0.75, H * 0.3], [W * 0.25, H * 0.7], [W * 0.75, H * 0.7]].forEach(function (p) { c.fillStyle = '#c8d0da'; circ(c, p[0], p[1], 22); c.fill(); c.strokeStyle = '#8a96a8'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#9af0ff'; circ(c, p[0], p[1], 9); c.fill(); });
  ringOut(c, W, H, M, '#b4bcc8');
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1]; for (var y = -M; y < H + M; y += 180) { var x0 = sd < 0 ? -M : W - 50; c.fillStyle = lin(c, x0, 0, x0 + M + 50, 0, sd < 0 ? [[0, '#aab2be'], [1, '#f4f6f8']] : [[0, '#f4f6f8'], [1, '#aab2be']]); c.fillRect(x0, y + 6, M + 50, 168); c.fillStyle = 'rgba(100,110,130,0.4)'; c.fillRect(x0, y + 6, M + 50, 3);
    var gx = sd < 0 ? 22 : W - 22; circ(c, gx, y + 60, 12); c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = '#8a92a0'; c.lineWidth = 2; c.stroke(); c.strokeStyle = '#d03030'; c.beginPath(); c.moveTo(gx, y + 60); c.lineTo(gx + 7, y + 55); c.stroke(); c.fillStyle = 'rgba(80,220,255,0.7)'; c.fillRect(gx - 10, y + 100, 20, 4); } });
  c.fillStyle = '#d4dae2'; c.fillRect(-M, -M, W + 2 * M, M + 12); c.fillRect(-M, H - 12, W + 2 * M, M + 12); c.fillStyle = 'rgba(80,220,255,0.6)'; c.fillRect(-M, 10, W + 2 * M, 2); c.fillRect(-M, H - 12, W + 2 * M, 2);
}, dyn: function (g, t, x0, y0, w, h) { g.globalCompositeOperation = 'lighter'; for (var k = 0; k < 2; k++) { var q = (t * 0.2 + k * 0.5) % 1; glowE(g, w * (k ? 0.75 : 0.25), q * h, 16, 60, '#9af0ff', 0.55); glowE(g, (k ? 1 - q : q) * w, h * (k ? 0.7 : 0.3), 60, 16, '#9af0ff', 0.55); } g.globalCompositeOperation = 'source-over'; } };

/* ---------- floodcamp: trodden mud and grass on the cliff top, plank walks, the drop at the top edge ---------- */
GT.floodcamp = function (c, R) { tlf(c, '#4a4632'); for (var k = 0; k < 8; k++) X.wrapEll(c, R() * 64, R() * 64, 8 + R() * 14, 5 + R() * 9, R() * 3, R() < 0.5 ? 'rgba(80,84,52,0.25)' : 'rgba(60,50,36,0.25)'); c.strokeStyle = 'rgba(130,140,90,0.5)'; c.lineWidth = 0.9; X.wrapDraw(c, function (c2) { for (var i = 0; i < 14; i++) { var x = (i * 37) % 64, y = (i * 23) % 64; c2.beginPath(); c2.moveTo(x, y); c2.lineTo(x + 1, y - 4); c2.stroke(); } }); };
P2F.floodcamp = { out: '#2a2a20', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 14, '#5a4a36', 0.25, 80, 200);
  for (var i = 0; i < 16; i++) { var px = R() * W, py = 150 + R() * (H - 200), rx = 20 + R() * 60; c.fillStyle = 'rgba(150,150,150,0.3)'; ell(c, px, py, rx, rx * 0.4); c.fill(); c.fillStyle = 'rgba(40,34,26,0.35)'; ell(c, px, py + rx * 0.1, rx * 1.1, rx * 0.45); c.fill(); }
  function walk(x0, y0, x1, y1) { var L = Math.hypot(x1 - x0, y1 - y0), n = L / 26, a = Math.atan2(y1 - y0, x1 - x0); for (var k = 0; k < n; k++) { c.save(); c.translate(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n); c.rotate(a + PI / 2 + (R() - 0.5) * 0.12); c.fillStyle = ['#6a5438', '#5a4630', '#74603e'][floor(R() * 3)]; c.fillRect(-34, -10, 68, 20); c.fillStyle = 'rgba(255,220,170,0.15)'; c.fillRect(-34, -10, 68, 3); c.restore(); } }
  walk(W * 0.5, 150, W * 0.2, H + M); walk(W * 0.5, 150, W * 0.85, H * 0.8);
  ringOut(c, W, H, M, '#2e2c22');
  c.fillStyle = lin(c, 0, -M, 0, 120, [[0, '#7a6e60'], [0.6, '#5e564c'], [1, '#3a3a2a']]); c.fillRect(-M, -M, W + 2 * M, M + 70);
  c.fillStyle = 'rgba(240,220,190,0.18)'; for (i = 0; i < 20; i++) c.fillRect(R() * W, -M + R() * (M + 50), 30 + R() * 60, 2);
  c.fillStyle = '#3a3a28'; c.beginPath(); c.moveTo(-M, 80); for (var x = -M; x <= W + M; x += 20) c.lineTo(x, 70 + sin(x * 0.03) * 8 + R() * 6); c.lineTo(W + M, 110); c.lineTo(-M, 110); c.fill();
  c.strokeStyle = 'rgba(160,150,110,0.6)'; c.lineWidth = 2; c.beginPath(); for (x = -M; x <= W + M; x += 20) c.lineTo(x, 70 + sin(x * 0.03) * 8); c.stroke();
  [['l', -1], ['r', 1], ['b', 0]].forEach(function (s) { fringe(c, W, H, M, s[0], 60, function (x, y) { var px = s[0] === 'l' ? -14 : s[0] === 'r' ? W + 14 : x, py = s[0] === 'b' ? H + 14 : y; c.fillStyle = '#3a4430'; ell(c, px, py, 34, 26); c.fill(); c.fillStyle = 'rgba(140,160,90,0.25)'; ell(c, px - 6, py - 8, 18, 8); c.fill(); }); });
} };

/* ---------- tithe: white marble with gold lines, the clerks' desks along the walls ---------- */
GT.tithe = function (c, R) { tlf(c, '#eceae4'); for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = ['#eeece6', '#e6e4dc', '#f2f0ea'][floor(R() * 3)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); }
  c.strokeStyle = 'rgba(160,160,170,0.25)'; c.lineWidth = 0.7; X.wrapDraw(c, function (c2) { c2.beginPath(); c2.moveTo(4, 14); c2.quadraticCurveTo(14, 8, 26, 18); c2.moveTo(38, 44); c2.quadraticCurveTo(50, 38, 60, 50); c2.stroke(); }); c.fillStyle = 'rgba(200,160,80,0.45)'; c.fillRect(0, 0, 64, 1); c.fillRect(0, 0, 1, 64); };
P2F.tithe = { out: '#6a98b8', paint: function (c, R, W, H, M) {
  c.strokeStyle = 'rgba(200,160,80,0.7)'; c.lineWidth = 4; circ(c, W / 2, H / 2, 260); c.stroke(); c.lineWidth = 2; circ(c, W / 2, H / 2, 240); c.stroke();
  for (var i = 0; i < 12; i++) { var a = i / 12 * TAU; c.beginPath(); c.moveTo(W / 2 + cos(a) * 240, H / 2 + sin(a) * 240); c.lineTo(W / 2 + cos(a) * 260, H / 2 + sin(a) * 260); c.stroke(); }
  c.strokeStyle = 'rgba(200,160,80,0.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(W / 2, -M); c.lineTo(W / 2, H / 2 - 260); c.moveTo(W / 2, H / 2 + 260); c.lineTo(W / 2, H + M); c.stroke();
  wash(c, R, W, H, 8, '#ffffff', 0.3, 100, 260);
  ringOut(c, W, H, M, '#d8dce2');
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1]; for (var y = 30; y < H; y += 120) { var dx = sd < 0 ? 20 : W - 20; c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(dx - 34 + sd * 6, y + 8, 68, 48); c.fillStyle = '#8a6a4a'; c.fillRect(dx - 34, y, 68, 46); c.fillStyle = '#a8865e'; c.fillRect(dx - 34, y, 68, 6);
    c.fillStyle = '#f6f2e6'; c.fillRect(dx - 20, y + 10, 22, 16); c.fillRect(dx + 6, y + 14, 14, 18); c.fillStyle = '#2a3a4a'; c.fillRect(dx - 26, y + 8, 4, 22); } c.fillStyle = '#c8a050'; c.fillRect(sd < 0 ? -M : W + 30, -M, M - 30, H + 2 * M); });
  c.fillStyle = '#c8ced6'; c.fillRect(-M, -M, W + 2 * M, M + 4); c.fillRect(-M, H - 4, W + 2 * M, M + 4); c.fillStyle = '#c8a050'; c.fillRect(-M, 0, W + 2 * M, 3); c.fillRect(-M, H - 4, W + 2 * M, 3);
} };

/* ---------- p2archive: old dark flagstones, catalogue rings, shelving all round ---------- */
GT.p2archive = function (c, R) { tlf(c, '#2a2218'); slabs(c, R, ['#2e2519', '#28201a', '#32281c', '#2a2216'], 32, 32, 'rgba(10,8,6,0.6)', 'rgba(255,210,150,0.05)'); X.speck(c, R, 20, ['rgba(200,160,100,0.08)', 'rgba(0,0,0,0.2)'], 1.2); };
P2F.p2archive = { out: '#0a0d14', paint: function (c, R, W, H, M) {
  c.fillStyle = rad(c, W / 2, H / 2, 0, 800, [[0, 'rgba(255,200,130,0.1)'], [1, 'rgba(40,60,90,0.25)']]); c.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  c.strokeStyle = 'rgba(200,160,100,0.45)'; c.lineWidth = 3; for (var i = 1; i < 4; i++) { circ(c, W / 2, H / 2, 90 * i); c.stroke(); } for (i = 0; i < 8; i++) { var a = i / 8 * TAU; c.beginPath(); c.moveTo(W / 2 + cos(a) * 90, H / 2 + sin(a) * 90); c.lineTo(W / 2 + cos(a) * 270, H / 2 + sin(a) * 270); c.stroke(); }
  c.fillStyle = 'rgba(200,160,100,0.5)'; for (i = 0; i < 8; i++) { var a2 = (i + 0.5) / 8 * TAU; c.save(); c.translate(W / 2 + cos(a2) * 225, H / 2 + sin(a2) * 225); c.rotate(a2 + PI / 2); c.fillRect(-12, -4, 4, 8); c.fillRect(-4, -4, 4, 8); c.fillRect(4, -4, 8, 2); c.restore(); }
  for (i = 0; i < 7; i++) { c.fillStyle = 'rgba(70,50,32,' + (0.6 - i * 0.07) + ')'; c.fillRect(-M, H - 10 - i * 14 + 10, W + 2 * M, 12); c.fillStyle = 'rgba(255,210,150,0.12)'; c.fillRect(-M, H - 10 - i * 14 + 10, W + 2 * M, 2); }
  ringOut(c, W, H, M, '#120e0a');
  function shelfRow(x0, y0, x1, y1, w) { var horiz = y0 === y1, L = horiz ? x1 - x0 : y1 - y0; c.fillStyle = '#2a1e14'; if (horiz) c.fillRect(x0, y0 - w / 2, L, w); else c.fillRect(x0 - w / 2, y0, w, L);
    for (var p = 0; p < L; p += 8) { var col = ['#6a2a1e', '#2a3a4a', '#5a4a2a', '#3a2a3a', '#4a3a24'][floor(R() * 5)]; c.fillStyle = col; if (horiz) c.fillRect(x0 + p, y0 - w / 2 + 4, 6, w - 8); else c.fillRect(x0 - w / 2 + 4, y0 + p, w - 8, 6); }
    c.fillStyle = '#1a120c'; for (p = 0; p < L; p += 200) { if (horiz) c.fillRect(x0 + p, y0 - w / 2, 10, w); else c.fillRect(x0 - w / 2, y0 + p, w, 10); } }
  shelfRow(-M, -14, W + M, -14, 60); shelfRow(-14, -M, -14, H - 120, 60); shelfRow(W + 14, -M, W + 14, H - 120, 60);
  c.fillStyle = '#3a2c1e'; c.fillRect(-M, H - 4, W + 2 * M, M + 4);
} };

/* ---------- charter: Saltgate's night cobbles, chalk marks, notices at the doorsteps ---------- */
GT.charter = function (c, R) { tlf(c, '#1e2636'); for (var j = 0; j < 4; j++) for (var i = 0; i < 5; i++) { var x = i * 14 + (j % 2) * 7 - 4, y = j * 16 + 2; c.fillStyle = ['#283246', '#2c364a', '#222a3c', '#303a50'][floor(R() * 4)]; c.beginPath(); c.ellipse(x + 6, y + 6, 6, 6.5, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(200,220,255,0.08)'; c.beginPath(); c.ellipse(x + 5, y + 4, 4, 2, 0, 0, TAU); c.fill(); } };
P2F.charter = { out: '#0c1018', paint: function (c, R, W, H, M) {
  for (var i = 0; i < 14; i++) { var px = R() * W, py = R() * H, rx = 20 + R() * 50; c.fillStyle = 'rgba(120,150,200,0.18)'; ell(c, px, py, rx, rx * 0.35); c.fill(); }
  c.strokeStyle = 'rgba(10,14,22,0.6)'; c.lineWidth = 10; [150, W - 150].forEach(function (x) { c.beginPath(); c.moveTo(x, -M); c.lineTo(x, H + M); c.stroke(); });
  for (i = 0; i < 10; i++) { var mx = 200 + R() * (W - 400), my = 80 + R() * (H - 160); if (Math.hypot(mx - W / 2, my - H / 2) < 180) continue; chalkMark(c, mx, my, 2.6 + R() * 2, R); }
  c.strokeStyle = 'rgba(250,250,246,0.5)'; c.lineWidth = 3; for (i = 0; i < 4; i++) { var ax = 220 + R() * (W - 440), ay = 120 + R() * (H - 240); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + 60, ay); c.lineTo(ax + 48, ay - 10); c.moveTo(ax + 60, ay); c.lineTo(ax + 48, ay + 10); c.stroke(); }
  ringOut(c, W, H, M, '#141a26');
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1]; for (var y = -M; y < H + M; y += 130) { var x0 = sd < 0 ? -M : W - 30; c.fillStyle = mix('#1a2232', '#2a3448', R()); c.fillRect(x0, y, M + 30, 124);
    c.fillStyle = '#3a465c'; c.fillRect(sd < 0 ? 10 : W - 50, y + 40, 40, 40); c.fillStyle = 'rgba(240,240,232,0.85)'; c.fillRect(sd < 0 ? 16 : W - 26, y + 14, 14, 18); chalkMark(c, sd < 0 ? 0 : W, y + 100, 2, R);
    c.fillStyle = 'rgba(200,220,255,0.12)'; c.fillRect(sd < 0 ? 30 : W - 110, y + 30, 80, 60); } });
  c.fillStyle = '#1e2636'; c.fillRect(-M, -M, W + 2 * M, M + 6); c.fillRect(-M, H - 6, W + 2 * M, M + 6); c.fillStyle = 'rgba(200,220,255,0.2)'; c.fillRect(-M, 4, W + 2 * M, 2); c.fillRect(-M, H - 6, W + 2 * M, 2);
} };

/* ---------- shoresharbour: sunlit pier planks across the arena, water both ends, goods from every shore ---------- */
GT.shoresharbour = function (c, R) { tlf(c, '#8a6a4a'); for (var j = 0; j < 4; j++) { c.fillStyle = ['#8e6e4c', '#866646', '#927250', '#8a6a48'][floor(R() * 4)]; c.fillRect(0, j * 16 + 1, 64, 14); c.fillStyle = 'rgba(255,220,170,0.12)'; c.fillRect(0, j * 16 + 1, 64, 1.4); c.fillStyle = 'rgba(40,26,14,0.45)'; c.fillRect(0, j * 16, 64, 1); var jx = floor(R() * 64); c.fillRect(jx, j * 16, 1, 16); c.fillStyle = 'rgba(40,30,20,0.6)'; c.fillRect(jx + 3, j * 16 + 4, 1, 1); c.fillRect(jx + 3, j * 16 + 11, 1, 1); } };
P2F.shoresharbour = { out: '#3a4e66', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#ffd090', 0.12, 100, 240);
  c.strokeStyle = 'rgba(40,26,14,0.5)'; c.lineWidth = 6; for (var x = 0; x <= W; x += 250) { c.beginPath(); c.moveTo(x, -M); c.lineTo(x, H + M); c.stroke(); }
  ringOut(c, W, H, M, '#3a5a76');
  [['t', -M, 60], ['b', H - 20, M + 20]].forEach(function (s) { waterBand(c, -M, s[1], W + 2 * M, s[2], '#5a7a96', '#3a5470', R); });
  c.fillStyle = '#5a4030'; c.fillRect(-M, 50, W + 2 * M, 14); c.fillRect(-M, H - 30, W + 2 * M, 14); fringe(c, W, H, M, 't', 90, function (x) { c.fillStyle = '#4a3424'; circ(c, x, 56, 10); c.fill(); }); fringe(c, W, H, M, 'b', 90, function (x) { c.fillStyle = '#4a3424'; circ(c, x, H - 24, 10); c.fill(); });
  var cols = ['#a8703a', '#3a6a8a', '#c8b890', '#7a3a2a', '#5a7a3a', '#8a4a7a', '#d8a040'];
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1]; for (var y = 90; y < H - 60; y += 70) { var n = 1 + floor(R() * 3); for (var k = 0; k < n; k++) { var bx = (sd < 0 ? -10 + k * 34 : W + 10 - k * 34) + (R() - 0.5) * 8, by = y + (R() - 0.5) * 20, cl = cols[floor(R() * cols.length)];
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(bx - 14, by + 14, 34, 10); c.fillStyle = cl; c.fillRect(bx - 16, by - 16, 32, 32); c.fillStyle = shade(cl, 0.25); c.fillRect(bx - 16, by - 16, 32, 6); c.strokeStyle = shade(cl, -0.4); c.lineWidth = 2; c.strokeRect(bx - 16, by - 16, 32, 32); } } });
} };

/* ---------- flowerstem: the stem's living surface, veins of light running up it, night sea far below ---------- */
GT.flowerstem = function (c, R) { tlf(c, '#c890c0'); for (var i = 0; i < 8; i++) { c.fillStyle = ['#cc96c4', '#c48abc', '#d09cc8', '#c690be'][floor(R() * 4)]; c.fillRect(i * 8, 0, 8, 64); c.fillStyle = 'rgba(255,230,250,0.25)'; c.fillRect(i * 8 + 3, 0, 1.2, 64); c.fillStyle = 'rgba(120,40,110,0.25)'; c.fillRect(i * 8, 0, 0.8, 64); } X.speck(c, R, 14, ['rgba(255,240,250,0.5)'], 1); };
P2F.flowerstem = { out: '#120a24', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#fff0f8', 0.2, 100, 240); wash(c, R, W, H, 8, '#8a3a8a', 0.15, 100, 240);
  c.lineCap = 'round'; for (var k = 0; k < 6; k++) { var x0 = 100 + k * 160 + (R() - 0.5) * 40, ph = R() * 6; c.strokeStyle = 'rgba(255,240,250,0.55)'; c.lineWidth = 6; c.beginPath(); for (var y = -M; y <= H + M; y += 20) c.lineTo(x0 + sin(y / 160 + ph) * 30, y); c.stroke(); c.strokeStyle = 'rgba(150,40,140,0.4)'; c.lineWidth = 2; c.beginPath(); for (y = -M; y <= H + M; y += 20) c.lineTo(x0 + 6 + sin(y / 160 + ph) * 30, y); c.stroke(); }
  c.lineCap = 'butt'; ringOut(c, W, H, M, '#0e0820');
  [['l', -1], ['r', 1]].forEach(function (s) { var sd = s[1]; c.fillStyle = lin(c, sd < 0 ? 40 : W - 40, 0, sd < 0 ? -M : W + M, 0, [[0, '#7a3a7a'], [0.5, '#2a1440'], [1, '#0a0618']]); c.fillRect(sd < 0 ? -M : W - 40, -M, M + 40, H + 2 * M);
    c.fillStyle = 'rgba(255,220,250,0.7)'; for (var y2 = -M; y2 < H + M; y2 += 6) if (R() < 0.15) c.fillRect((sd < 0 ? -M : W + 10) + R() * (M - 10), y2, 2, 2); });
  fringe(c, W, H, M, 't', 120, function (x) { c.save(); c.translate(x, -20); c.rotate((R() - 0.5) * 0.6); c.fillStyle = 'rgba(255,200,240,0.7)'; c.beginPath(); c.ellipse(0, 0, 40, 70, 0, 0, TAU); c.fill(); c.restore(); });
  fringe(c, W, H, M, 'b', 120, function (x) { c.save(); c.translate(x, H + 20); c.rotate((R() - 0.5) * 0.6); c.fillStyle = 'rgba(200,120,200,0.7)'; c.beginPath(); c.ellipse(0, 0, 40, 70, 0, 0, TAU); c.fill(); c.restore(); });
}, dyn: function (g, t, x0, y0, w, h) { g.globalCompositeOperation = 'lighter'; for (var k = 0; k < 6; k++) { var q = 1 - ((t * 0.12 + k * 0.37) % 1); glowE(g, 100 + k * 160, q * h, 30, 70, '#ffd8f4', 0.35); } g.globalCompositeOperation = 'source-over'; } };

/* ---------- flowerheart: soft petal floor, folds running in to a gold heart, petal walls round the edge ---------- */
GT.flowerheart = function (c, R) { tlf(c, '#d07aa8'); for (var k = 0; k < 7; k++) X.wrapEll(c, R() * 64, R() * 64, 12 + R() * 16, 8 + R() * 10, R() * 3, R() < 0.5 ? 'rgba(240,160,200,0.14)' : 'rgba(170,80,140,0.12)'); X.speck(c, R, 18, ['rgba(255,240,200,0.5)', 'rgba(255,255,255,0.4)'], 1); };
P2F.flowerheart = { out: '#3a1438', paint: function (c, R, W, H, M) {
  var cx = W / 2, cy = H / 2;
  c.fillStyle = rad(c, cx, cy, 0, 760, [[0, 'rgba(255,230,190,0.5)'], [0.3, 'rgba(255,200,220,0.15)'], [1, 'rgba(90,20,70,0.35)']]); c.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  for (var i = 0; i < 24; i++) { var a = i / 24 * TAU; c.strokeStyle = 'rgba(150,40,110,0.3)'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx + cos(a) * 120, cy + sin(a) * 120); c.quadraticCurveTo(cx + cos(a + 0.2) * 400, cy + sin(a + 0.2) * 400, cx + cos(a + 0.3) * 900, cy + sin(a + 0.3) * 900); c.stroke(); c.strokeStyle = 'rgba(255,230,245,0.3)'; c.lineWidth = 2; c.stroke(); }
  c.strokeStyle = 'rgba(255,214,120,0.6)'; c.lineWidth = 4; circ(c, cx, cy, 96); c.stroke(); c.lineWidth = 2; circ(c, cx, cy, 110); c.stroke();
  ringOut(c, W, H, M, '#4a1640');
  ['t', 'b', 'l', 'r'].forEach(function (sd) { fringe(c, W, H, M, sd, 110, function (x, y) { var px = sd === 'l' ? -20 : sd === 'r' ? W + 20 : x, py = sd === 't' ? -20 : sd === 'b' ? H + 20 : y, a = Math.atan2(py - cy, px - cx);
    c.save(); c.translate(px, py); c.rotate(a + PI / 2); c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(-70, -60, 0, -110); c.quadraticCurveTo(70, -60, 60, 0); c.quadraticCurveTo(0, 30, -60, 0); c.closePath(); c.rotate(PI);
    c.fillStyle = lin(c, 0, -20, 0, 110, [[0, '#e88ab8'], [1, '#6a1a58']]); c.fill(); c.strokeStyle = 'rgba(255,230,245,0.5)'; c.lineWidth = 3; c.stroke(); c.restore(); }); });
}, dyn: function (g, t, x0, y0, w, h) { g.globalCompositeOperation = 'lighter'; var p = 0.8 + 0.2 * sin(t * 0.9); glow(g, w / 2, h / 2, 220 * p, '#ffd8a0', 0.22); g.globalCompositeOperation = 'source-over'; } };

/* the ground hook: tile as usual, then the cached arena painting and any motion */
var FL = { key: null, cv: null, M: 60 };
var groundOld = ART.ground;
ART.ground = function (g, area, x0, y0, w, h, t) {
  var F = P2F.hasOwnProperty(area) ? P2F[area] : null;
  groundOld(g, area, x0, y0, w, h, t);
  if (!F || !g) return;
  try {
    var key = area + '|' + w + '|' + h, M = FL.M, SC = 0.7;
    if (FL.key !== key) { if (FL.cv) FL.cv.width = FL.cv.height = 0; FL.cv = null;
      var cv = X.mk((w + 2 * M) * SC, (h + 2 * M) * SC), c = cv.getContext('2d'); c.scale(SC, SC); c.translate(M, M); ringOut(c, w, h, M, F.out || '#000');
      F.paint(c, RNG(X.hashStr(area) + 11), w, h, M); FL.key = key; FL.cv = cv; }
    g.drawImage(FL.cv, x0 - M, y0 - M, w + 2 * M, h + 2 * M);
    if (F.dyn) { g.save(); g.translate(x0, y0); F.dyn(g, +t || 0, x0, y0, w, h); g.restore(); }
  } catch (e) { if (window.ASC_ART_DEBUG) console.error(e); }
};
ART.p2Floors = Object.keys(P2F);


/* =============================================================== PROPS for the Part Two arenas (drawn standing, base at 0,0)
   Lit props are listed in ART.p2Lit as [height of the light, radius, 'lamp'|'torch']; the engine adds their light. */
function ol(g) { g.strokeStyle = C(OUT); }
function addL(g, x, y, r, col, a) { var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, x, y, r, col, a); g.globalCompositeOperation = op; }
function box(g, x, y, w, h, d, top, side, front) { poly(g, [x, y, x, y - h, x + w, y - h, x + w, y]); fillS(g, front); poly(g, [x, y - h, x + d, y - h - d, x + w + d, y - h - d, x + w, y - h]); fillS(g, top); poly(g, [x + w, y, x + w, y - h, x + w + d, y - h - d, x + w + d, y - d]); fillS(g, side); }
function postLamp(g, t, x, pole, glass, lt, h) { h = h || 44; var fl = 0.88 + 0.08 * sin(t * 7 + x) + 0.04 * sin(t * 19 + x);
  addL(g, 0, -h + 6, 30 * fl, lt, 0.5 * fl); shadowE(g, 0, 0, 7, 2);
  poly(g, [-4, 0, -3, -4, 3, -4, 4, 0]); fillS(g, pole); poly(g, [-1.2, -4, -1.2, -h + 12, 1.2, -h + 12, 1.2, -4]); fillS(g, pole);
  poly(g, [-5, -h + 12, 5, -h + 12, 6, -h + 2, 0, -h - 2, -6, -h + 2]); fillS(g, glass); g.fillStyle = C('#fff8e0'); ell(g, 0, -h + 7, 1.8 * fl, 3 * fl); g.fill();
  poly(g, [-7, -h + 2, 0, -h - 4, 7, -h + 2]); fillS(g, pole); }
var LIT = {};
/* harbour, quay, the white ship */
DEC.p2bollard = function (g) { shadowE(g, 1, 0, 8, 2.4); poly(g, [-6, 0, -5, -12, -7, -14, -7, -17, 7, -17, 7, -14, 5, -12, 6, 0]); fillS(g, '#3a3440'); g.fillStyle = C('#6a5e6a'); g.fillRect(-6, -17, 13, 2); g.strokeStyle = C('#8a6a4a'); g.lineWidth = 2.2; g.beginPath(); g.moveTo(-6, -9); g.quadraticCurveTo(-14, -4, -18, 0); g.stroke(); ol(g); };
DEC.p2lamp = function (g, t, lw, x) { postLamp(g, t, x, '#2c2630', '#ffcf7a', '#ffb060', 48); }; LIT.p2lamp = [42, 1, 'lamp'];
DEC.p2coil = function (g) { shadowE(g, 0, 0, 11, 3); for (var i = 0; i < 4; i++) { g.lineWidth = 3.2; g.strokeStyle = C(OUT); ell(g, 0, -2 - i * 2.4, 10 - i, 3.4 - i * 0.3); g.stroke(); g.lineWidth = 2; g.strokeStyle = C(i % 2 ? '#b8946a' : '#c8a47a'); g.stroke(); } g.fillStyle = C('#5a4430'); ell(g, 0, -9.5, 5, 1.6); g.fill(); ol(g); g.lineWidth = 1.4; };
DEC.p2fishbox = function (g) { shadowE(g, 2, 0, 14, 3); box(g, -12, 0, 22, 7, 4, '#8aa0a8', '#3a4a52', '#5a6e78'); g.fillStyle = C('#c8d4dc'); for (var i = 0; i < 4; i++) { ell(g, -7 + i * 5, -8.6, 3.2, 1.2, 0.3); g.fill(); } box(g, -10, -7, 18, 6, 4, '#9ab0b8', '#3a4a52', '#6a8088'); };
DEC.p2capstan = function (g) { shadowE(g, 0, 0, 12, 3.4); poly(g, [-9, 0, -7, -16, 7, -16, 9, 0]); fillS(g, '#e6e2d8'); g.fillStyle = C('#b89a5a'); g.fillRect(-8, -9, 16, 2.4); ell(g, 0, -16, 8, 2.6); fillS(g, '#f4f0e8'); g.strokeStyle = C('#8a6e4a'); g.lineWidth = 2; for (var i = 0; i < 4; i++) { var a = i / 4 * TAU + 0.4; g.beginPath(); g.moveTo(0, -16); g.lineTo(cos(a) * 15, -16 + sin(a) * 4.4); g.stroke(); } ol(g); g.lineWidth = 1.4; };
DEC.p2shiplamp = function (g, t, lw, x) { var fl = 0.9 + 0.07 * sin(t * 6 + x); addL(g, 0, -34, 26 * fl, '#ffd890', 0.5 * fl); shadowE(g, 0, 0, 5, 1.6); poly(g, [-1.3, 0, -1.3, -28, 1.3, -28, 1.3, 0]); fillS(g, '#b89a5a'); poly(g, [-4.5, -28, 4.5, -28, 4, -39, -4, -39]); fillS(g, '#fff0c8'); poly(g, [-5.5, -39, 0, -43, 5.5, -39]); fillS(g, '#b89a5a'); g.fillStyle = C('#ffffff'); ell(g, 0, -33.5, 1.6, 2.6); g.fill(); }; LIT.p2shiplamp = [34, 0.8, 'lamp'];
DEC.p2bucket = function (g) { shadowE(g, 0, 0, 7, 2); poly(g, [-5, 0, -6, -10, 6, -10, 5, 0]); fillS(g, '#c8b89a'); g.fillStyle = C('#8a7a5a'); g.fillRect(-6, -7.5, 12, 1.4); g.fillRect(-5.5, -3, 11, 1.4); g.fillStyle = C('#6a8aa8'); ell(g, 0, -10, 5.6, 1.6); g.fill(); g.beginPath(); g.arc(0, -10, 6, PI, TAU); g.stroke(); };
/* the counting-room */
DEC.p2desk = function (g) { shadowE(g, 3, 0, 18, 4); box(g, -15, 0, 28, 13, 6, '#7a4a2a', '#3a2214', '#5a3420'); g.fillStyle = C('#f4ecd8'); poly(g, [-9, -14.5, 1, -14.5, 5, -18, -5, -18]); g.fill(); g.fillStyle = C('#2a1a10'); g.fillRect(-11, -8, 8, 1.6); g.fillRect(1, -8, 8, 1.6); g.fillStyle = C('#c8a050'); g.fillRect(-8, -7.8, 2, 1.2); g.fillRect(4, -7.8, 2, 1.2); };
DEC.p2ledgers = function (g) { shadowE(g, 1, 0, 11, 3); var cs = ['#6a2418', '#2a3a4a', '#4a3a24', '#3a4a2a', '#5a1a2a']; for (var i = 0; i < 5; i++) { var y = -i * 3.2, o = sin(i * 2.3) * 2; box(g, -9 + o, y, 16, 3.2, 3, '#e8dcc0', '#d8ccb0', cs[i]); } };
DEC.p2globelamp = function (g, t, lw, x) { var fl = 0.9 + 0.06 * sin(t * 5 + x); addL(g, 0, -40, 30 * fl, '#ffe0a0', 0.55 * fl); shadowE(g, 0, 0, 7, 2); poly(g, [-6, 0, -4, -4, 4, -4, 6, 0]); fillS(g, '#8a6a3a'); poly(g, [-1, -4, -1, -34, 1, -34, 1, -4]); fillS(g, '#8a6a3a'); circ(g, 0, -40, 6.5); fillS(g, '#fff0c8'); g.fillStyle = C('#ffffff'); circ(g, -1.5, -41.5, 2); g.fill(); }; LIT.p2globelamp = [40, 0.85, 'lamp'];
DEC.p2chest = function (g) { shadowE(g, 2, 0, 13, 3); box(g, -11, 0, 20, 11, 5, '#5a3a24', '#2a1a10', '#4a2e1c'); g.fillStyle = C('#c8a050'); g.fillRect(-11, -6, 20, 1.6); g.fillRect(-2.5, -9, 4, 5); g.fillStyle = C('#2a1a10'); g.fillRect(-1, -7.5, 1.2, 2); };
/* the low tide */
DEC.p2weed = function (g, t, lw, x) { g.fillStyle = 'rgba(30,40,20,0.35)'; ell(g, 0, 0, 12, 3); g.fill(); for (var i = 0; i < 7; i++) { var a = -PI / 2 + (i - 3) * 0.32 + sin(t * 1.3 + x + i) * 0.05, L = 8 + (i * 37 % 7); g.strokeStyle = C(i % 2 ? '#4a5a2a' : '#5a6e30'); g.lineWidth = 2.4; g.beginPath(); g.moveTo(i - 3, 0); g.quadraticCurveTo(i - 3 + cos(a) * L * 0.4 + 3, sin(a) * L * 0.5, i - 3 + cos(a) * L, sin(a) * L); g.stroke(); } ol(g); g.lineWidth = 1.4; };
DEC.p2slate = function (g) { var cs = ['#4a4a54', '#3e3e48', '#56565e']; for (var i = 0; i < 4; i++) { var x = -10 + i * 6, y = -1 - (i % 2) * 2; poly(g, [x, y, x + 3, y - 6, x + 11, y - 5, x + 8, y + 1]); fillS(g, cs[i % 3]); } };
DEC.p2stub = function (g) { shadowE(g, 2, 0, 14, 3.5); poly(g, [-12, 0, -12, -14, -6, -18, -2, -13, 3, -16, 10, -10, 10, 0]); fillS(g, '#5e5a5a'); g.strokeStyle = C('#3a3636'); g.lineWidth = 1; for (var y = -4; y > -15; y -= 4.5) { g.beginPath(); g.moveTo(-12, y); g.lineTo(10, y); g.stroke(); } g.fillStyle = C('#5a6e30'); g.fillRect(-12, -3, 22, 3); ol(g); g.lineWidth = 1.4; };
DEC.p2bell = function (g) { shadowE(g, 0, 0, 12, 3); g.save(); g.rotate(0.5); g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-8, -14, 0, -15); g.quadraticCurveTo(8, -14, 9, 0); g.closePath(); fillS(g, '#4a6a5a'); g.fillStyle = C('#6a8a6a'); g.fillRect(-8, -3, 16, 2); g.restore(); g.fillStyle = 'rgba(40,50,40,0.4)'; ell(g, 2, 0, 10, 2); g.fill(); };
/* the first lamp's hall */
DEC.p2brazier = function (g, t, lw, x) { var fl = 0.85 + 0.1 * sin(t * 10 + x) + 0.05 * sin(t * 23); addL(g, 0, -26, 32 * fl, '#ffb050', 0.6 * fl); shadowE(g, 0, 0, 9, 2.6);
  poly(g, [-2, 0, -1, -16, 1, -16, 2, 0]); fillS(g, '#6a4a22'); poly(g, [-7, 0, 0, -6, 7, 0]); fillS(g, '#6a4a22'); poly(g, [-9, -16, 9, -16, 6, -22, -6, -22]); fillS(g, '#b8823a');
  var fh = 8 * fl; g.fillStyle = C('#ff8a30'); g.beginPath(); g.moveTo(-6, -22); g.quadraticCurveTo(-4, -22 - fh, sin(t * 8 + x), -24 - fh * 1.3); g.quadraticCurveTo(4, -22 - fh, 6, -22); g.fill(); g.fillStyle = C('#ffe08a'); ell(g, 0, -24, 3, 2.4 * fl); g.fill(); }; LIT.p2brazier = [26, 1, 'torch'];
DEC.p2plinth = function (g) { shadowE(g, 2, 0, 12, 3); box(g, -9, 0, 16, 18, 4, '#8a6a42', '#3a2814', '#5a4024'); g.strokeStyle = C('#e0a85a'); g.lineWidth = 1; ell(g, -1, -9, 4, 4); g.stroke(); ol(g); g.lineWidth = 1.4; };
DEC.p2gear = function (g) { g.fillStyle = 'rgba(10,5,20,0.28)'; ell(g, 0, 0, 13, 3.5); g.fill(); g.save(); g.scale(1, 0.35); g.beginPath(); for (var i = 0; i < 24; i++) { var a = i / 24 * TAU, r = i % 2 ? 11 : 13; g.lineTo(cos(a) * r, -4 + sin(a) * r); } g.closePath(); fillS(g, '#8a6230'); g.fillStyle = C('#3a2814'); circ(g, 0, -4, 4); g.fill(); g.restore(); };
/* the reef of the Root */
DEC.p2coral = function (g, t, lw, x) { var p = 0.7 + 0.3 * sin(t * 1.6 + x * 0.07); addL(g, 0, -12, 22 * p, '#5af0d0', 0.45 * p); g.fillStyle = 'rgba(0,0,0,0.35)'; ell(g, 0, 0, 10, 3); g.fill();
  g.lineCap = 'round'; for (var i = 0; i < 5; i++) { var a = -PI / 2 + (i - 2) * 0.4; g.strokeStyle = C(OUT); g.lineWidth = 4.4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(cos(a) * 6, -6, cos(a) * 12, -6 + sin(a) * 10); g.stroke(); g.strokeStyle = C('#1e6a6a'); g.lineWidth = 2.6; g.stroke(); g.fillStyle = C('#b8fff0'); circ(g, cos(a) * 12, -6 + sin(a) * 10, 1.6 * p + 0.4); g.fill(); } ol(g); g.lineWidth = 1.4; };
DEC.p2reefrock = function (g) { shadowE(g, 1, 0, 14, 3.6); poly(g, [-13, 0, -10, -8, -3, -12, 6, -9, 12, -4, 13, 0]); fillS(g, '#1a2430'); g.fillStyle = C('#3a5060'); poly(g, [-9, -8, -3, -11.5, 4, -9, -2, -7]); g.fill(); g.fillStyle = 'rgba(160,240,230,0.5)'; g.fillRect(-4, -4, 6, 1); };
DEC.p2shell = function (g) { g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 0, 0, 7, 2); g.fill(); g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-6, -7, 0, -8); g.quadraticCurveTo(6, -7, 6, 0); g.closePath(); fillS(g, '#d8d0c8'); g.strokeStyle = C('#a89a90'); g.lineWidth = 0.8; for (var i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, -1); g.lineTo(i * 2.6, -7); g.stroke(); } ol(g); g.lineWidth = 1.4; };
/* ice and snow */
DEC.p2ice = function (g) { g.fillStyle = 'rgba(60,80,140,0.3)'; ell(g, 2, 0, 15, 3.5); g.fill(); poly(g, [-12, 0, -9, -15, 0, -20, 4, -12, 11, -14, 13, 0]); fillS(g, '#c4d4f0'); g.fillStyle = C('#f4f8ff'); poly(g, [-9, -15, 0, -20, 2, -14, -6, -12]); g.fill(); g.fillStyle = C('#8aa0d0'); poly(g, [4, -12, 11, -14, 13, 0, 6, 0]); g.fill(); g.fillStyle = C('#ffe0d8'); g.fillRect(-1, -19, 2, 1); };
DEC.p2drift = function (g) { g.beginPath(); g.moveTo(-16, 0); g.quadraticCurveTo(-10, -9, 0, -8); g.quadraticCurveTo(10, -7, 16, 0); g.closePath(); fillS(g, '#eef4ff'); g.fillStyle = C('#b8c6e0'); g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(10, -7, 16, 0); g.lineTo(4, 0); g.closePath(); g.fill(); };
DEC.p2snowlamp = function (g, t, lw, x) { postLamp(g, t, x, '#2a2a38', '#ffd27a', '#ffb860', 46); g.beginPath(); g.moveTo(-7, -44); g.quadraticCurveTo(0, -50, 7, -44); g.closePath(); fillS(g, '#f4f8ff'); g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(0, -5, 6, 0); g.closePath(); fillS(g, '#eef4ff'); }; LIT.p2snowlamp = [40, 1, 'lamp'];
DEC.p2sled = function (g) { shadowE(g, 0, 0, 16, 3); g.strokeStyle = C('#3a2a1a'); g.lineWidth = 2; g.beginPath(); g.moveTo(-15, 0); g.lineTo(12, 0); g.quadraticCurveTo(17, 0, 16, -5); g.stroke(); ol(g); g.lineWidth = 1.4; box(g, -13, -2, 22, 3, 4, '#8a6a4a', '#4a3424', '#6a4e34'); poly(g, [-10, -5, -8, -12, 6, -12, 8, -5]); fillS(g, '#6a7a8a'); g.fillStyle = C('#f4f8ff'); g.fillRect(-8, -13, 14, 2); };
DEC.p2woodpile = function (g) { shadowE(g, 1, 0, 14, 3.2); var cs = ['#7a5a3a', '#6a4a2e', '#8a6a44']; for (var r = 0; r < 3; r++) for (var i = 0; i < 4 - r; i++) { var x = -10 + i * 6.4 + r * 3.2, y = -3 - r * 5.4; circ(g, x, y, 3.2); fillS(g, cs[(i + r) % 3]); g.fillStyle = C('#c8a070'); circ(g, x, y, 1.4); g.fill(); } g.fillStyle = C('#f4f8ff'); g.beginPath(); g.ellipse(0, -16, 6, 2, 0, PI, TAU); g.fill(); };
DEC.p2post = function (g, t, lw, x) { shadowE(g, 0, 0, 5, 1.6); poly(g, [-1.6, 0, -1.6, -38, 1.6, -38, 1.6, 0]); fillS(g, '#3a3632'); g.fillStyle = C('#f4f6f8'); g.fillRect(-1.6, -38, 3.2, 3); g.strokeStyle = C('#b02020'); g.lineWidth = 1.4; g.beginPath(); g.moveTo(1.6, -32); for (var i = 1; i < 6; i++) g.lineTo(1.6 + i * 3, -32 + i * 1.2 + sin(t * 5 + x + i) * 1.4 * i / 5); g.stroke(); ol(g); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(0, -4, 6, 0); g.closePath(); fillS(g, '#f4f6f8'); };
DEC.p2cairn = function (g) { shadowE(g, 1, 0, 10, 3); var st = [[-6, -2, 5, 3], [3, -2, 5, 3.2], [-2, -7, 5.5, 3], [0, -12, 4, 2.6], [0, -16, 2.6, 2]]; for (var i = 0; i < st.length; i++) { ell(g, st[i][0], st[i][1], st[i][2], st[i][3]); fillS(g, i % 2 ? '#5a5650' : '#6a665e'); } g.fillStyle = C('#f4f6f8'); ell(g, 0, -17.5, 2.4, 1); g.fill(); g.fillStyle = C('#b02020'); g.fillRect(-5, -7.5, 10, 1.2); };
/* the quiet shore */
DEC.p2timber = function (g) { g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, 0, 0, 18, 3); g.fill(); g.save(); g.rotate(-0.12); poly(g, [-17, -1, -16, -6, 15, -7, 17, -2]); fillS(g, '#6a645c'); g.strokeStyle = C('#8a847a'); g.lineWidth = 0.8; g.beginPath(); g.moveTo(-14, -4); g.lineTo(13, -5); g.stroke(); g.restore(); ol(g); g.lineWidth = 1.4; poly(g, [6, -5, 10, -12, 12, -11, 9, -5]); fillS(g, '#5a544c'); };
DEC.p2pale = function (g) { for (var i = 0; i < 3; i++) { g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, -6 + i * 6, 0, 4, 1.4); g.fill(); ell(g, -6 + i * 6, -2.4 - (i % 2), 3.6 - (i % 2), 2.6); fillS(g, ['#c8c8cc', '#a8a8b0', '#d8d8dc'][i]); } };
DEC.p2lantern = function (g, t, lw, x) { var fl = 0.86 + 0.08 * sin(t * 4 + x); addL(g, 6, -30, 22 * fl, '#ffd08a', 0.45 * fl); shadowE(g, 0, 0, 5, 1.6); poly(g, [-1.2, 0, -1.2, -40, 1.2, -40, 1.2, 0]); fillS(g, '#3a3430'); poly(g, [0, -40, 7, -40, 7, -38, 0, -38]); fillS(g, '#3a3430'); g.beginPath(); g.moveTo(6, -38); g.lineTo(6, -35); g.stroke(); poly(g, [3, -35, 9, -35, 8.5, -26, 3.5, -26]); fillS(g, '#ffe0a0'); g.fillStyle = C('#fff8e0'); ell(g, 6, -30.5, 1.4, 2.4); g.fill(); }; LIT.p2lantern = [30, 0.7, 'lamp'];
/* the camp in the cave */
DEC.p2bedroll = function (g) { shadowE(g, 0, 0, 14, 3); g.beginPath(); g.ellipse(0, -3, 13, 4.6, -0.08, 0, TAU); fillS(g, '#5a4a52'); g.beginPath(); g.ellipse(-9, -4, 4.6, 4.4, 0, 0, TAU); fillS(g, '#7a6a62'); g.strokeStyle = C('#3a2e34'); g.lineWidth = 1; g.beginPath(); g.moveTo(-2, -7); g.lineTo(-2, 1); g.moveTo(5, -7); g.lineTo(5, 1); g.stroke(); ol(g); g.lineWidth = 1.4; };
DEC.p2stack = function (g) { shadowE(g, 0, 0, 8, 2.4); var y = 0; for (var i = 0; i < 5; i++) { var r = 7 - i * 1.1, h = 2.2; ell(g, sin(i * 1.7), y - h, r, h); fillS(g, i % 2 ? '#6a6878' : '#58566a'); y -= h * 1.8; } };
DEC.p2stalag = function (g) { shadowE(g, 0, 0, 9, 2.6); poly(g, [-8, 0, -4, -14, -1, -28, 2, -18, 5, -10, 8, 0]); fillS(g, '#4a4858'); g.fillStyle = C('#6a687c'); poly(g, [-4, -14, -1, -28, 0, -14, -3, -4]); g.fill(); };
DEC.p2shells = function (g, t, lw, x) { shadowE(g, 0, 0, 10, 2.4); poly(g, [-9, 0, -8.5, -30, -7.5, -30, -8, 0]); fillS(g, '#5a5048'); poly(g, [8, 0, 8.5, -30, 9.5, -30, 9, 0]); fillS(g, '#5a5048'); var sw = sin(t * 1.2 + x) * 1.5; g.strokeStyle = C('#a89a8a'); g.lineWidth = 0.8; g.beginPath(); g.moveTo(-8, -29); g.quadraticCurveTo(sw, -22, 9, -29); g.stroke(); ol(g); g.lineWidth = 1.4; for (var i = 1; i < 6; i++) { var f = i / 6, px = -8 + f * 17, py = -29 + sin(f * PI) * 7 + sw * sin(f * PI) * 0.2; g.fillStyle = C(i % 2 ? '#e8dcd0' : '#c8bcb0'); ell(g, px + sw * sin(f * PI) * 0.5, py + 2, 1.6, 2.2); g.fill(); } };
/* the white city's works */
DEC.p2vent = function (g, t, lw, x) { shadowE(g, 0, 0, 11, 3); box(g, -9, 0, 15, 6, 4, '#e8ecf0', '#8a94a4', '#c8ced6'); g.fillStyle = C('#3a4656'); g.fillRect(-6, -8, 10, 1.4); for (var i = 0; i < 3; i++) { var q = (t * 0.5 + i / 3 + x * 0.01) % 1; g.fillStyle = 'rgba(240,248,255,' + (0.5 * (1 - q)) + ')'; circ(g, -1 + sin(t + i * 2) * 2 * q, -10 - q * 26, 4 + q * 8); g.fill(); } };
DEC.p2pylon = function (g, t, lw, x) { var p = 0.75 + 0.25 * sin(t * 2.2 + x * 0.1); addL(g, 0, -30, 26 * p, '#8ae8ff', 0.5 * p); shadowE(g, 0, 0, 6, 2); poly(g, [-4, 0, -3, -36, 3, -36, 4, 0]); fillS(g, '#e8ecf0'); g.fillStyle = C('#3ac8f0'); g.fillRect(-1, -34, 2, 30); g.fillStyle = C('#dafaff'); g.fillRect(-0.5, -30 + sin(t * 3 + x) * 10, 1, 6); poly(g, [-5, -36, 5, -36, 3, -40, -3, -40]); fillS(g, '#c8ced6'); }; LIT.p2pylon = [30, 0.75, 'lamp'];
DEC.p2housing = function (g, t, lw, x) { shadowE(g, 2, 0, 15, 3.6); box(g, -12, 0, 20, 18, 6, '#f4f6f8', '#9aa4b2', '#d4dae2'); g.fillStyle = C('#3a4656'); g.fillRect(-9, -14, 14, 5); g.fillStyle = C(sin(t * 3 + x) > 0 ? '#5ae0ff' : '#2a9ac0'); g.fillRect(-8, -13, 3, 3); g.fillStyle = C('#ffcf4a'); g.fillRect(-3, -13, 3, 3); g.fillStyle = C('#8a96a8'); for (var i = 0; i < 3; i++) g.fillRect(-9, -6 + i * 2, 14, 0.8); };
DEC.p2pipe = function (g, t, lw, x) { g.fillStyle = 'rgba(10,5,20,0.2)'; ell(g, 0, 0, 16, 2.6); g.fill(); poly(g, [-16, -2, -16, -9, 16, -9, 16, -2]); fillS(g, '#e4e8ec'); g.fillStyle = C('#ffffff'); g.fillRect(-16, -8.5, 32, 1.4); g.fillStyle = C('#3ac8f0'); g.fillRect(-16, -5.5, 32, 1.2); g.fillStyle = C('#dafaff'); g.fillRect(-16 + ((t * 20 + x) % 30), -5.5, 3, 1.2); for (var i = -1; i <= 1; i += 2) { poly(g, [i * 12 - 2, -1, i * 12 - 2, -10, i * 12 + 2, -10, i * 12 + 2, -1]); fillS(g, '#c8ced6'); } };
/* the camp above the flood */
DEC.p2tent = function (g, t, lw, x) { shadowE(g, 2, 0, 18, 4); poly(g, [-16, 0, -2, -20, 14, 0]); fillS(g, '#8a7a5a'); poly(g, [-2, -20, 14, 0, 20, -3, 6, -21]); fillS(g, '#6a5a40'); poly(g, [-5, 0, -2, -12, 1, 0]); fillS(g, '#2a2018'); g.strokeStyle = C('#6a5a40'); g.lineWidth = 0.8; g.beginPath(); g.moveTo(-2, -20); g.lineTo(-20, 2); g.moveTo(6, -21); g.lineTo(22, -2); g.stroke(); ol(g); g.lineWidth = 1.4; g.fillStyle = C('#a89878'); g.fillRect(-12, -6, 6, 1.6); };
DEC.p2fire = function (g, t, lw, x) { var fl = 0.82 + 0.12 * sin(t * 11 + x) + 0.06 * sin(t * 23 + x); addL(g, 0, -8, 36 * fl, '#ff9a40', 0.65 * fl); g.fillStyle = 'rgba(10,5,20,0.3)'; ell(g, 0, 0, 11, 3); g.fill(); for (var i = 0; i < 7; i++) { var a = i / 7 * TAU; ell(g, cos(a) * 8, sin(a) * 2.6, 2.6, 1.8); fillS(g, '#5a5650'); }
  g.lineWidth = 2.2; g.strokeStyle = C('#4a3424'); g.beginPath(); g.moveTo(-6, 1); g.lineTo(5, -4); g.moveTo(6, 1); g.lineTo(-5, -4); g.stroke(); ol(g); g.lineWidth = 1.4; var fh = 10 * fl, fx = sin(t * 7 + x) * 1.4;
  g.fillStyle = C('#ff6a20'); g.beginPath(); g.moveTo(-5, -2); g.quadraticCurveTo(-5, -2 - fh * 0.6, fx, -2 - fh * 1.2); g.quadraticCurveTo(5, -2 - fh * 0.6, 5, -2); g.closePath(); g.fill(); g.fillStyle = C('#ffc848'); g.beginPath(); g.moveTo(-3, -2); g.quadraticCurveTo(-3, -2 - fh * 0.5, fx * 0.7, -2 - fh * 0.85); g.quadraticCurveTo(3, -2 - fh * 0.5, 3, -2); g.closePath(); g.fill();
  for (i = 0; i < 3; i++) { var q = (t * 1.1 + i / 3 + x * 0.01) % 1; g.fillStyle = rgba('#ffb040', 1 - q); g.fillRect(fx + sin(t * 3 + i) * 3, -12 - q * 16, 1.2, 1.2); } }; LIT.p2fire = [8, 1.1, 'torch'];
DEC.p2crate = function (g, t, lw, x) { var cs = ['#a8703a', '#3a6a8a', '#7a3a2a', '#5a7a3a', '#8a4a7a', '#c8a040'], k = floor(abs(x * 7.13)) % cs.length, cl = cs[k]; shadowE(g, 2, 0, 13, 3); box(g, -10, 0, 18, 15, 5, shade(cl, 0.2), shade(cl, -0.35), cl); g.strokeStyle = C(shade(cl, -0.45)); g.lineWidth = 1.2; g.beginPath(); g.moveTo(-9, -1); g.lineTo(7, -14); g.moveTo(-10, -7.5); g.lineTo(8, -7.5); g.stroke(); ol(g); g.lineWidth = 1.4; };
DEC.p2reeds = function (g, t, lw, x) { g.fillStyle = 'rgba(20,30,10,0.3)'; ell(g, 0, 0, 9, 2.4); g.fill(); for (var i = 0; i < 6; i++) { var bx = -6 + i * 2.4, h = 14 + (i * 53 % 9), sw = sin(t * 1.5 + x * 0.1 + i) * 1.6; g.strokeStyle = C(i % 2 ? '#6a7a3a' : '#5a6a30'); g.lineWidth = 1.6; g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(bx, -h * 0.6, bx + sw, -h); g.stroke(); if (i % 2 === 0) { g.fillStyle = C('#6a4a2a'); ell(g, bx + sw * 0.9, -h + 2, 1.2, 2.6); g.fill(); } } ol(g); g.lineWidth = 1.4; };
/* the tithe-house */
DEC.p2papers = function (g, t, lw, x) { for (var i = 0; i < 4; i++) { var a = sin(i * 2.1 + x) * 0.6, px = sin(i * 1.3) * 8, py = -i * 0.6 + cos(i * 1.9) * 3; g.save(); g.translate(px, py); g.rotate(a); g.fillStyle = 'rgba(10,5,20,0.18)'; g.fillRect(-4, -2.4, 9, 6); poly(g, [-5, -3, 4, -3, 4, 3, -5, 3]); fillS(g, '#f6f2e6'); g.fillStyle = C('#8a8a96'); g.fillRect(-3.5, -1.5, 6, 0.6); g.fillRect(-3.5, 0, 5, 0.6); g.restore(); } };
DEC.p2scale = function (g, t, lw, x) { shadowE(g, 0, 0, 10, 2.6); poly(g, [-6, 0, 0, -3, 6, 0]); fillS(g, '#b8903a'); poly(g, [-1, -3, -1, -26, 1, -26, 1, -3]); fillS(g, '#c8a050'); var a = sin(t * 0.9 + x) * 0.12; g.save(); g.translate(0, -25); g.rotate(a); poly(g, [-13, -0.8, 13, -0.8, 13, 0.8, -13, 0.8]); fillS(g, '#c8a050'); for (var s = -1; s <= 1; s += 2) { g.save(); g.translate(s * 12, 0); g.rotate(-a); g.beginPath(); g.moveTo(0, 0); g.lineTo(-4, 9); g.moveTo(0, 0); g.lineTo(4, 9); g.stroke(); g.beginPath(); g.ellipse(0, 9, 5, 1.6, 0, 0, PI); g.closePath(); fillS(g, '#e0b860'); g.restore(); } g.restore(); };
DEC.p2column = function (g) { shadowE(g, 3, 0, 12, 3.4); box(g, -10, 0, 18, 4, 3, '#ffffff', '#b8bcc4', '#e4e6ea'); poly(g, [-7, -4, -7, -36, 5, -36, 5, -4]); fillS(g, '#f4f4f6'); g.fillStyle = C('#d0d2d8'); for (var i = 0; i < 3; i++) g.fillRect(-5 + i * 4, -35, 1.2, 30); box(g, -9, -36, 16, 4, 3, '#ffffff', '#b8bcc4', '#e4e6ea'); g.fillStyle = C('#c8a050'); g.fillRect(-9, -38.5, 16, 1.2); };
/* the archive */
DEC.p2shelf = function (g, t, lw, x) { shadowE(g, 3, 0, 16, 3.6); box(g, -13, 0, 24, 32, 5, '#5a4030', '#2a1c12', '#3a2a1c'); var cs = ['#6a2a1e', '#2a3a4a', '#5a4a2a', '#3a2a3a', '#7a6a3a', '#2a4a3a'];
  for (var r = 0; r < 4; r++) { var y = -3 - r * 7.6; for (var i = 0; i < 8; i++) { var bh = 5 + ((i * 7 + r * 3 + floor(x)) % 3) * 0.7; g.fillStyle = C(cs[(i + r * 3 + floor(abs(x))) % cs.length]); g.fillRect(-11 + i * 2.7, y - bh, 2.4, bh); } g.fillStyle = C('#2a1c12'); g.fillRect(-13, y, 24, 1.2); } };
DEC.p2chainlamp = function (g, t, lw, x) { var sw = sin(t * 0.8 + x) * 1.5, fl = 0.9 + 0.06 * sin(t * 6 + x); addL(g, sw, -34, 28 * fl, '#ffd08a', 0.5 * fl); shadowE(g, 0, 0, 9, 2.4);
  box(g, -7, 0, 12, 4, 3, '#5a4030', '#2a1c12', '#3a2a1c'); poly(g, [-0.8, -4, -0.8, -58, 0.8, -58, 0.8, -4]); fillS(g, '#3a2a1c'); g.strokeStyle = C('#8a7050'); g.lineWidth = 0.8; g.beginPath(); g.moveTo(0, -56); g.lineTo(sw, -40); g.stroke(); ol(g); g.lineWidth = 1.4; poly(g, [sw - 4, -40, sw + 4, -40, sw + 5, -30, sw - 5, -30]); fillS(g, '#ffe0a0'); g.fillStyle = C('#fff8e8'); ell(g, sw, -35, 1.6, 2.6); g.fill(); poly(g, [sw - 5, -40, sw, -43, sw + 5, -40]); fillS(g, '#5a4030'); }; LIT.p2chainlamp = [35, 0.9, 'lamp'];
DEC.p2stool = function (g) { shadowE(g, 0, 0, 7, 2); g.strokeStyle = C('#3a2a1c'); g.lineWidth = 1.6; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-4, -10); g.moveTo(5, 0); g.lineTo(4, -10); g.moveTo(0, 1); g.lineTo(0, -10); g.stroke(); ol(g); g.lineWidth = 1.4; ell(g, 0, -10.5, 6, 2); fillS(g, '#6a4a30'); g.fillStyle = C('#f4ecd8'); g.fillRect(-3, -14, 6, 3); };
/* Saltgate at night */
DEC.p2notice = function (g, t, lw, x) { shadowE(g, 0, 0, 10, 2.4); poly(g, [-8, 0, -8, -30, -6.6, -30, -6.6, 0]); fillS(g, '#3a3020'); poly(g, [6.6, 0, 6.6, -30, 8, -30, 8, 0]); fillS(g, '#3a3020'); poly(g, [-10, -32, 10, -32, 10, -16, -10, -16]); fillS(g, '#4a3a28'); for (var i = 0; i < 3; i++) { var nx = -8 + i * 6, ny = -30 + (i % 2) * 2; poly(g, [nx, ny, nx + 5, ny, nx + 5, ny + 10, nx, ny + 10]); fillS(g, '#f2f0e8'); g.fillStyle = C('#5a5a66'); g.fillRect(nx + 1, ny + 2, 3, 0.6); g.fillRect(nx + 1, ny + 4, 3, 0.6); } g.strokeStyle = 'rgba(250,250,246,0.9)'; g.lineWidth = 1; g.beginPath(); g.arc(0, -8, 3, 0, TAU); g.moveTo(-4, -4); g.lineTo(4, -12); g.stroke(); ol(g); g.lineWidth = 1.4; };
DEC.p2handcart = function (g) { shadowE(g, 0, 0, 15, 3); box(g, -12, -4, 20, 7, 4, '#6a5a44', '#3a2e22', '#5a4a36'); g.strokeStyle = C('#3a2e22'); g.lineWidth = 1.6; g.beginPath(); g.moveTo(8, -6); g.lineTo(18, -2); g.stroke(); ol(g); g.lineWidth = 1.4; circ(g, -6, -2, 4); fillS(g, '#4a3a2a'); g.fillStyle = C('#2a2018'); circ(g, -6, -2, 1.2); g.fill(); g.fillStyle = C('#f2f0e8'); poly(g, [-9, -12, -1, -12, 1, -15, -7, -15]); g.fill(); };
/* the harbour of every shore */
DEC.p2flagpole = function (g, t, lw, x) { shadowE(g, 0, 0, 5, 1.6); poly(g, [-1, 0, -1, -46, 1, -46, 1, 0]); fillS(g, '#e8e0d0'); var cs = ['#c83a2a', '#2a6aa8', '#e8b83a', '#3a8a4a', '#8a3a8a'], cl = cs[floor(abs(x * 3.7)) % cs.length]; g.beginPath(); g.moveTo(1, -45); for (var i = 1; i <= 5; i++) g.lineTo(1 + i * 3.6, -45 + sin(t * 4 + x * 0.05 - i * 0.7) * 1.3 * i / 5); for (i = 5; i >= 1; i--) g.lineTo(1 + i * 3.6, -35 + sin(t * 4 + x * 0.05 - i * 0.7) * 1.3 * i / 5); g.lineTo(1, -35); g.closePath(); fillS(g, cl); g.fillStyle = C('#ffffff'); g.fillRect(6, -41.5, 6, 2.4); };
DEC.p2amphora = function (g) { shadowE(g, 0, 0, 7, 2); g.beginPath(); g.moveTo(-2, -18); g.quadraticCurveTo(-8, -12, -5, -3); g.quadraticCurveTo(0, 2, 5, -3); g.quadraticCurveTo(8, -12, 2, -18); g.closePath(); fillS(g, '#c8743a'); g.fillStyle = C('#e8a060'); g.fillRect(-5, -11, 10, 1.4); poly(g, [-2.4, -18, 2.4, -18, 2, -21, -2, -21]); fillS(g, '#a85a2a'); };
/* the flower */
DEC.p2petal = function (g, t, lw, x) { g.fillStyle = 'rgba(60,10,50,0.25)'; ell(g, 1, 0, 11, 3); g.fill(); g.save(); g.rotate(sin(x) * 0.6); g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(-4, -9, 8, -4); g.quadraticCurveTo(10, -2, 8, 0); g.quadraticCurveTo(-2, 2, -10, -1); g.closePath(); fillS(g, '#f0a0d0'); g.fillStyle = C('#ffd8f0'); g.beginPath(); g.moveTo(-7, -2); g.quadraticCurveTo(-2, -7, 6, -3.5); g.lineTo(-7, -2); g.fill(); g.restore(); };
DEC.p2bud = function (g, t, lw, x) { var p = 0.75 + 0.25 * sin(t * 1.5 + x * 0.1); addL(g, 0, -18, 24 * p, '#ff9ad8', 0.5 * p); shadowE(g, 0, 0, 6, 1.8); g.strokeStyle = C('#5a8a4a'); g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-3, -8, 0, -14); g.stroke(); ol(g); g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -12); g.quadraticCurveTo(-6, -16, 0, -26); g.quadraticCurveTo(6, -16, 0, -12); fillS(g, '#e87ac0'); g.fillStyle = C('#ffd0f0'); ell(g, -1, -19, 1.4, 4); g.fill(); }; LIT.p2bud = [18, 0.6, 'lamp'];
DEC.p2stamen = function (g, t, lw, x) { var p = 0.8 + 0.2 * sin(t * 2 + x * 0.1), sw = sin(t * 0.9 + x) * 1.6; addL(g, sw, -34, 26 * p, '#ffd870', 0.55 * p); shadowE(g, 0, 0, 5, 1.6); g.strokeStyle = C(OUT); g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-2, -18, sw, -32); g.stroke(); g.strokeStyle = C('#f0d8a0'); g.lineWidth = 1.8; g.stroke(); ol(g); g.lineWidth = 1.4; ell(g, sw, -34, 3.4, 4.4); fillS(g, '#ffc838'); g.fillStyle = C('#fff4c0'); ell(g, sw - 1, -35.5, 1.2, 1.6); g.fill(); }; LIT.p2stamen = [34, 0.75, 'lamp'];
DEC.p2pollen = function (g, t, lw, x) { for (var i = 0; i < 5; i++) { var a = i * 2.4 + x, r = 2 + (i % 3) * 3, px = cos(a) * r * 1.6, py = -4 + sin(a) * r * 0.5 + sin(t * 2 + i) * 1.2; g.fillStyle = 'rgba(60,10,50,0.2)'; ell(g, px, 0, 2.6, 0.8); g.fill(); circ(g, px, py, 1.8); fillS(g, '#ffd860'); } };
ART.p2Lit = LIT;

})();
