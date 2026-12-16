/* MEASURED - Part Two, more painted places (acts XXV-XXVIII: collegium, classroom, examhall, and any other new place those acts need).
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

/* =============================================================== COLLEGIUM: the hill, the steps, ivy, clean windows, white banners, low gold light */
BG.collegium = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), i, k, cx = W / 2;
    var hz = H * (wd ? 0.6 : 0.52);
    /* sky: warm late light low down, cool high up */
    vgrad(c, W, H, 0, hz, [[0, '#4a5a7e'], [0.45, '#8a8aa0'], [0.8, '#e8b88a'], [1, '#f4d4a4']]);
    for (i = 0; i < 9; i++) blob(c, R() * W, hz * (0.12 + R() * 0.5), (60 + R() * 120) * u, (8 + R() * 10) * u, i % 3 ? '#f8e0c0' : '#7a7a96', 0.35);
    /* the town falling away on both sides below the hill: roofs and chimneys in haze */
    for (k = 0; k < 2; k++) for (i = 0; i < 26; i++) { var rx = (i / 26) * W + (R() - 0.5) * 20 * u, rw = (18 + R() * 30) * u, rh = (10 + R() * 18) * u, ry = hz - k * 8 * u;
      if (abs(rx - cx) < W * 0.3) continue; c.fillStyle = mix(k ? '#9a8a90' : '#7a6a76', '#e8c8a0', 0.25 + R() * 0.15);
      poly(c, [rx, ry, rx, ry - rh, rx + rw / 2, ry - rh - rw * 0.3, rx + rw, ry - rh, rx + rw, ry]); c.fill();
      if (R() < 0.4) { c.fillRect(rx + rw * 0.7, ry - rh - rw * 0.4, 3 * u, rw * 0.3); } }
    /* the hill: lawns falling away below the hall on both sides, a path, a low wall */
    vgrad(c, W, H, hz - 2 * u, H, [[0, '#6a7a4a'], [0.3, '#4e5e36'], [1, '#2a3420']]);
    for (i = 0; i < 40; i++) blob(c, R() * W, hz + R() * (H - hz), (30 + R() * 60) * u, (6 + R() * 10) * u, R() < 0.5 ? '#8a9a5a' : '#2a3a22', 0.25);
    /* clipped yew hedges along the lawn edges, dark, catching the light on top */
    [-1, 1].forEach(function (sd) { for (var j = 0; j < 7; j++) { var hx = cx + sd * (W * 0.3 + j * W * 0.06), hy = hz + (4 + j * 6) * u, hw = 26 * u, hh = 9 * u; c.fillStyle = '#1e2e1a'; c.beginPath(); c.ellipse(hx, hy, hw, hh, 0, PI, TAU); c.lineTo(hx + hw, hy + hh * 0.6); c.lineTo(hx - hw, hy + hh * 0.6); c.closePath(); c.fill(); c.fillStyle = 'rgba(200,210,120,0.22)'; c.beginPath(); c.ellipse(hx, hy - hh * 0.2, hw * 0.8, hh * 0.6, 0, PI, TAU); c.fill(); } });
    /* the hall: long stone front, pale gold limestone */
    var bw = W * (wd ? 0.62 : 0.94), bx = cx - bw / 2, by = hz - H * (wd ? 0.36 : 0.28), bb = hz + H * 0.08, bh = bb - by;
    c.fillStyle = lin(c, bx, 0, bx + bw, 0, [[0, '#a88a66'], [0.35, '#e0c49a'], [0.7, '#d4b48a'], [1, '#8a6e52']]); c.fillRect(bx, by, bw, bh);
    /* coursed stone lines */
    c.strokeStyle = 'rgba(90,64,40,0.22)'; c.lineWidth = max(0.6, 0.7 * u);
    for (var y = by + 9 * u; y < bb; y += 9 * u) { c.beginPath(); c.moveTo(bx, y); c.lineTo(bx + bw, y); c.stroke(); }
    /* cornice and a low pediment over the door */
    c.fillStyle = '#f0dcb8'; c.fillRect(bx - 6 * u, by - 7 * u, bw + 12 * u, 7 * u); c.fillStyle = '#8a6e52'; c.fillRect(bx - 6 * u, by - 1 * u, bw + 12 * u, 2 * u);
    var pw = bw * 0.26; c.fillStyle = '#e8d0a8'; poly(c, [cx - pw / 2, by - 7 * u, cx, by - 7 * u - pw * 0.22, cx + pw / 2, by - 7 * u]); c.fill(); c.strokeStyle = '#8a6e52'; c.lineWidth = max(1, 1.2 * u); c.stroke();
    c.fillStyle = 'rgba(120,90,60,0.5)'; circ(c, cx, by - 7 * u - pw * 0.09, pw * 0.05); c.fill();
    /* the old tower on the left, taller and darker */
    var tw = bw * 0.14, tx = bx + bw * 0.04, ty = by - H * 0.2;
    c.fillStyle = lin(c, tx, 0, tx + tw, 0, [[0, '#8a6e52'], [0.5, '#c8a87e'], [1, '#6e5640']]); c.fillRect(tx, ty, tw, bb - ty);
    c.fillStyle = '#5a4434'; poly(c, [tx - 3 * u, ty, tx + tw / 2, ty - tw * 0.9, tx + tw + 3 * u, ty]); c.fill();
    c.fillStyle = '#2a2030'; archTop(c, tx + tw * 0.3, ty + 14 * u, tw * 0.4, tw * 0.7); c.fill();
    /* tall clean windows in a row, arched, the sun caught in some of them */
    var nw = wd ? 9 : 7, ww = bw / nw * 0.42, wins = [];
    for (i = 0; i < nw; i++) { var wx = bx + bw * (i + 0.5) / nw - ww / 2, wy = by + bh * 0.12, wh = bh * 0.5; if (abs(wx + ww / 2 - cx) < bw * 0.07) continue; if (wx < tx + tw + 4 * u) continue;
      var lit = R() < 0.45 ? 0.8 + R() * 0.2 : 0.1 + R() * 0.2;
      c.save(); archTop(c, wx, wy, ww, wh); c.clip(); sash(c, wx, wy, ww, wh, u, '#5a6a88', '#efe2c8', lit); c.restore();
      c.strokeStyle = '#efe2c8'; c.lineWidth = max(1, 2 * u); archTop(c, wx, wy, ww, wh); c.stroke();
      c.fillStyle = '#f2e4c8'; c.fillRect(wx - 4 * u, wy + wh, ww + 8 * u, 3 * u);
      wins.push([wx + ww / 2, wy + wh * 0.45, ww, wh, lit]); }
    /* the great door, open a crack, warm light inside */
    var dw = bw * 0.08, dh = bh * 0.58, dx = cx - dw / 2, dy = bb - dh;
    c.fillStyle = '#3a2618'; archTop(c, dx - 4 * u, dy - 4 * u, dw + 8 * u, dh + 4 * u); c.fill();
    c.fillStyle = '#5a3a22'; archTop(c, dx, dy, dw, dh); c.fill();
    c.fillStyle = lin(c, cx - 3 * u, dy, cx + 3 * u, dy, [[0, '#ffcf8a'], [1, '#ffe8c0']]); c.fillRect(cx - 2 * u, dy + dw * 0.4, 4 * u, dh - dw * 0.4);
    /* ivy: dark green masses climbing the tower and the corners of the hall */
    /* ivy: climbing stems first, then many small leaves, thick at the foot and thinning upward, sun on the right edges */
    function ivy(x0, y0, x1, y1, n) { var j; c.strokeStyle = 'rgba(40,40,24,0.6)'; c.lineWidth = max(0.6, 0.8 * u);
      for (j = 0; j < 7; j++) { var sx = x0 + (x1 - x0) * R(); c.beginPath(); c.moveTo(sx, y1); for (var yy2 = y1; yy2 > y0 + (y1 - y0) * R() * 0.5; yy2 -= 6 * u) c.lineTo(sx += (R() - 0.5) * 5 * u, yy2); c.stroke(); }
      for (j = 0; j < n; j++) { var q = pow(R(), 1.5), x = x0 + (x1 - x0) * R(), yy = y1 - q * (y1 - y0), r = (1.4 + R() * 2.2) * u * (1.2 - q * 0.5); if (R() < q * 0.6) continue;
        c.fillStyle = mix('#16301c', '#3e6230', R() * 0.7); c.save(); c.translate(x, yy); c.rotate(R() * TAU); c.beginPath(); c.moveTo(0, -r * 1.3); c.lineTo(r, 0); c.lineTo(0, r * 0.8); c.lineTo(-r, 0); c.closePath(); c.fill(); c.restore();
        if (R() < 0.25) { c.fillStyle = 'rgba(190,220,120,0.35)'; circ(c, x + r * 0.4, yy - r * 0.4, r * 0.4); c.fill(); } } }
    ivy(tx - 4 * u, ty + 30 * u, tx + tw + 4 * u, bb, wd ? 1400 : 1000); ivy(bx + bw - bw * 0.1, by + bh * 0.15, bx + bw + 2 * u, bb, 700); ivy(bx + bw * 0.3, by + bh * 0.62, bx + bw * 0.4, bb, 260);
    /* a darker plinth along the foot of the building */
    c.fillStyle = '#8a7052'; c.fillRect(bx, bb - 8 * u, bw, 8 * u); c.fillStyle = 'rgba(255,240,210,0.3)'; c.fillRect(bx, bb - 8 * u, bw, max(1, u));
    /* the wide steps sweeping down toward us */
    var sTop = bb, sBot = H, n = wd ? 9 : 11;
    for (k = 0; k < n; k++) { var f0 = k / n, f1 = (k + 1) / n, y0 = sTop + (sBot - sTop) * pow(f0, 1.25), y1 = sTop + (sBot - sTop) * pow(f1, 1.25), sw0 = bw * (0.5 + f0 * 0.9) + W * 0.4 * f0, sw1 = bw * (0.5 + f1 * 0.9) + W * 0.4 * f1;
      c.fillStyle = mix('#c8ae88', '#f0dcb8', 0.4 + 0.3 * (1 - f0)); poly(c, [cx - sw0 / 2, y0, cx + sw0 / 2, y0, cx + sw1 / 2, y1, cx - sw1 / 2, y1]); c.fill();
      c.fillStyle = 'rgba(80,56,36,0.35)'; c.fillRect(cx - sw1 / 2, y1 - (y1 - y0) * 0.32, sw1, (y1 - y0) * 0.32);
      c.fillStyle = 'rgba(255,240,210,0.35)'; c.fillRect(cx - sw0 / 2, y0, sw0, max(1, 1.2 * u)); }
    /* worn hollows down the middle of the steps, three hundred years of feet */
    for (k = 0; k < 6; k++) blob(c, cx + (R() - 0.5) * bw * 0.2, sTop + (sBot - sTop) * (0.2 + k * 0.13), bw * 0.08, 6 * u, '#7a5a3a', 0.12);
    /* low stone balustrade both sides of the steps */
    [-1, 1].forEach(function (s) { var x0 = cx + s * bw * 0.27, x1 = cx + s * bw * 0.72; c.fillStyle = '#d8c09a'; poly(c, [x0, sTop - 8 * u, x1, sBot - 40 * u, x1, sBot - 26 * u, x0, sTop + 2 * u]); c.fill();
      c.strokeStyle = 'rgba(90,64,40,0.4)'; c.lineWidth = max(0.8, u); for (var j = 1; j < 12; j++) { var q2 = j / 12, px = x0 + (x1 - x0) * q2, py = sTop - 2 * u + (sBot - 32 * u - sTop) * q2; c.beginPath(); c.moveTo(px, py - 5 * u - q2 * 8 * u); c.lineTo(px, py + 6 * u + q2 * 6 * u); c.stroke(); } });
    grain(c, W, H, 0.1); vig(c, W, H, 0.42);
    /* banner poles: banners themselves are drawn moving in dyn */
    var banners = [], nb = wd ? 4 : 2;
    for (i = 0; i < nb; i++) { var bxp = bx + bw * (wd ? [0.25, 0.38, 0.62, 0.75][i] : [0.3, 0.7][i]); c.fillStyle = '#5a4630'; c.fillRect(bxp - 1 * u, by - 22 * u, 2 * u, 26 * u); c.fillStyle = '#c8a050'; circ(c, bxp, by - 23 * u, 2 * u); c.fill(); banners.push([bxp, by - 18 * u]); }
    return { u: u, wins: wins, banners: banners, bh: bh, door: [cx, dy + dh * 0.6, dw, dh], hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, i;
    addGlow(g, function () {
      for (i = 0; i < d.wins.length; i++) { var w = d.wins[i]; if (w[4] > 0.6) glowE(g, w[0], w[1], w[2] * 0.9, w[3] * 0.5, '#fff0c8', 0.12 + 0.05 * sin(t * 0.7 + i)); }
      glowE(g, d.door[0], d.door[1], d.door[2] * 1.6, d.door[3] * 0.4, '#ffd8a0', 0.22);
    });
    /* white banners, long, moving slowly in the wind off the harbour */
    for (i = 0; i < d.banners.length; i++) { var b = d.banners[i], L = d.bh * 0.5, bw = 12 * u, x = b[0], y = b[1];
      g.beginPath(); g.moveTo(x - bw / 2, y); g.lineTo(x + bw / 2, y);
      for (var k = 0; k <= 8; k++) { var q = k / 8, sw = sin(t * 1.4 + q * 3 + i) * 4 * u * q; g.lineTo(x + bw / 2 + sw, y + L * q); }
      g.lineTo(x + sw + 0, y + L * 0.92); for (k = 8; k >= 0; k--) { var q2 = k / 8; g.lineTo(x - bw / 2 + sin(t * 1.4 + q2 * 3 + i) * 4 * u * q2, y + L * q2); }
      g.closePath(); g.fillStyle = '#f6f4ee'; g.fill(); g.strokeStyle = 'rgba(120,110,100,0.5)'; g.lineWidth = max(0.6, 0.8 * u); g.stroke();
      g.fillStyle = 'rgba(180,170,150,0.25)'; g.fillRect(x - bw / 2 + sin(t * 1.4 + 1.5 + i) * 2 * u, y + L * 0.3, bw, 2 * u); }
    /* gulls over the hill */
    g.strokeStyle = 'rgba(60,50,60,0.6)'; g.lineWidth = max(0.8, u); var R2 = RNG(17);
    for (i = 0; i < 5; i++) { var sp = 10 + R2() * 8, bxx = ((R2() * W + t * sp * u) % (W * 1.2)) - W * 0.1, byy = d.hz * (0.15 + R2() * 0.3) + sin(t * 0.5 + i) * 5 * u, f = sin(t * 5 + i) * 3 * u;
      g.beginPath(); g.moveTo(bxx - 6 * u, byy + f); g.quadraticCurveTo(bxx - 3 * u, byy - 2 * u, bxx, byy); g.quadraticCurveTo(bxx + 3 * u, byy - 2 * u, bxx + 6 * u, byy + f); g.stroke(); }
  }
};

/* =============================================================== CLASSROOM: tiered desks seen from the back row, chalkboard below, a wall of tall windows */
BG.classroom = {
  st: function (c, W, H, R) {
    var u = U(W, H), wd = wide(W, H), i, k, cx = W * (wd ? 0.52 : 0.5);
    /* back wall behind the board, far below us */
    vgrad(c, W, H, 0, H, [[0, '#2a2420'], [0.4, '#4a3a2e'], [1, '#1a1410']]);
    var bY = H * (wd ? 0.2 : 0.22), bH = H * 0.2, bW = W * (wd ? 0.5 : 0.78);
    /* plaster wall and wainscot */
    c.fillStyle = lin(c, 0, 0, W, 0, [[0, '#8a7a64'], [0.6, '#b8a486'], [1, '#6a5a48']]); c.fillRect(0, 0, W, bY + bH + 30 * u);
    c.fillStyle = '#5a3e28'; c.fillRect(0, bY + bH + 14 * u, W, 20 * u);
    /* the chalkboard */
    c.fillStyle = '#5a3e28'; c.fillRect(cx - bW / 2 - 5 * u, bY - 5 * u, bW + 10 * u, bH + 12 * u);
    c.fillStyle = lin(c, 0, bY, 0, bY + bH, [[0, '#24302a'], [1, '#1a2420']]); c.fillRect(cx - bW / 2, bY, bW, bH);
    for (i = 0; i < 6; i++) blob(c, cx - bW / 2 + R() * bW, bY + R() * bH, (20 + R() * 50) * u, (6 + R() * 10) * u, '#c8d0c8', 0.08);
    /* chalk: a ring of shores round a dot, lines in to the middle (a lesson diagram) */
    var dcx = cx - bW * 0.15, dcy = bY + bH * 0.5, dr = bH * 0.36; c.strokeStyle = 'rgba(240,240,232,0.75)'; c.lineWidth = max(0.8, 1.1 * u);
    for (i = 0; i < 9; i++) { var a = i / 9 * TAU; c.beginPath(); c.arc(dcx + cos(a) * dr, dcy + sin(a) * dr * 0.8, 3 * u, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(dcx + cos(a) * dr * 0.85, dcy + sin(a) * dr * 0.68); c.lineTo(dcx + cos(a) * 5 * u, dcy + sin(a) * 4 * u); c.stroke(); }
    c.fillStyle = 'rgba(240,240,232,0.85)'; circ(c, dcx, dcy, 3.5 * u); c.fill();
    c.fillStyle = 'rgba(240,240,232,0.25)'; circ(c, dcx + cos(1.2) * dr, dcy + sin(1.2) * dr * 0.8, 6 * u); c.fill();
    for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(240,240,232,0.6)'; c.fillRect(cx + bW * 0.1, bY + bH * (0.18 + i * 0.13), bW * (0.15 + R() * 0.2), max(1, 1.2 * u)); }
    c.fillStyle = '#7a5a3a'; c.fillRect(cx - bW / 2, bY + bH, bW, 4 * u); c.fillStyle = '#f0f0e8'; c.fillRect(cx - bW * 0.3, bY + bH - 1 * u, 6 * u, 2 * u);
    /* the teacher's desk at the very bottom */
    c.fillStyle = '#4a3020'; c.fillRect(cx - bW * 0.18, bY + bH + 20 * u, bW * 0.36, 16 * u); c.fillStyle = '#6a4a30'; c.fillRect(cx - bW * 0.19, bY + bH + 18 * u, bW * 0.38, 4 * u);
    /* the window wall on the left: tall windows, slanting toward us */
    var wl = wd ? 0.26 : 0.18, beams = [];
    c.fillStyle = '#7a6a56'; poly(c, [0, 0, W * wl, bY - 20 * u, W * wl, bY + bH + 40 * u, 0, H]); c.fill();
    for (i = 0; i < 4; i++) { var q0 = i / 4, q1 = (i + 0.62) / 4, x0 = W * wl * (1 - q0), x1 = W * wl * (1 - q1), t0 = (bY - 10 * u) * (1 - q0) * 0.9 + 8 * u, t1 = (bY - 10 * u) * (1 - q1) * 0.9 + 8 * u, b0 = (bY + bH + 30 * u) + (H - bY - bH) * q0 * 0.7, b1 = (bY + bH + 30 * u) + (H - bY - bH) * q1 * 0.7;
      c.fillStyle = '#efe4cc'; poly(c, [x0, t0 - 3 * u, x1, t1 - 3 * u, x1, b1 * 0.62 + 3 * u, x0, b0 * 0.62 + 3 * u]); c.fill();
      c.fillStyle = lin(c, x1, t1, x0, b0 * 0.62, [[0, '#cfe0f0'], [1, '#fff4d8']]); poly(c, [x0 - 2 * u, t0, x1 + 2 * u, t1, x1 + 2 * u, b1 * 0.62, x0 - 2 * u, b0 * 0.62]); c.fill();
      c.strokeStyle = '#efe4cc'; c.lineWidth = max(1, 1.6 * u); for (k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0, t0 + (b0 * 0.62 - t0) * k / 4); c.lineTo(x1, t1 + (b1 * 0.62 - t1) * k / 4); c.stroke(); }
      c.beginPath(); c.moveTo((x0 + x1) / 2, (t0 + t1) / 2); c.lineTo((x0 + x1) / 2, (b0 + b1) * 0.31); c.stroke();
      beams.push({ x0: (x0 + x1) / 2, y0: (t0 + b0 * 0.62) / 2, x1: (x0 + x1) / 2 + W * 0.42, y1: min(H, (b0 * 0.62) + H * 0.35), w: (x0 - x1) * 2.2 }); }
    /* the tiers: rows of desks stepping up toward us, each wider and lower */
    var rows = wd ? 7 : 8, top = bY + bH + 36 * u;
    for (k = 0; k < rows; k++) { var f0 = k / rows, f1 = (k + 1) / rows, y0 = top + (H - top) * pow(f0, 1.5), y1 = top + (H - top) * pow(f1, 1.5), hh = y1 - y0, xL = W * wl * (1 - f1) - 4 * u, xR = W * (1.02 + f1 * 0.05);
      /* the step riser and the floor of the tier */
      c.fillStyle = mix('#3a2818', '#6a4a30', 0.5 + f0 * 0.3); c.fillRect(xL, y0, xR - xL, hh);
      c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(xL, y0, xR - xL, hh * 0.18);
      /* the long desk: top surface, front panel */
      var dt = y0 + hh * 0.22, dh = hh * 0.34;
      c.fillStyle = mix('#7a5636', '#a07650', 0.3 + f0 * 0.5); c.fillRect(xL, dt, xR - xL, dh * 0.4);
      c.fillStyle = mix('#3a2414', '#5a3a22', 0.4 + f0 * 0.4); c.fillRect(xL, dt + dh * 0.4, xR - xL, dh * 0.9);
      c.fillStyle = 'rgba(255,230,190,0.25)'; c.fillRect(xL, dt, xR - xL, max(1, 0.8 * u));
      /* desk lids and inkwells along the row, some open books */
      var nd = floor(5 + f0 * 4), sp = (xR - xL) / nd;
      for (i = 0; i < nd; i++) { var dx = xL + sp * (i + 0.5); c.fillStyle = 'rgba(30,18,10,0.5)'; c.fillRect(dx - sp * 0.45, dt + dh * 0.4, 1 * u, dh * 0.9);
        c.fillStyle = '#1a1410'; circ(c, dx + sp * 0.3, dt + dh * 0.18, max(1, 1.6 * u * (0.5 + f0))); c.fill();
        if (R() < 0.35) { var bw2 = sp * 0.3; c.fillStyle = '#efe6d2'; poly(c, [dx - bw2, dt + dh * 0.3, dx, dt + dh * 0.22, dx + bw2, dt + dh * 0.3, dx, dt + dh * 0.38]); c.fill(); }
        if (R() < 0.18) { c.fillStyle = '#2a2a3a'; c.fillRect(dx - sp * 0.15, dt - hh * 0.25, sp * 0.3, hh * 0.25); } } }
    /* near: the edge of our own desk, scratched */
    var ny = H * 0.9; c.fillStyle = '#5a3a22'; c.fillRect(0, ny, W, H - ny); c.fillStyle = '#8a6040'; c.fillRect(0, ny, W, 4 * u);
    c.strokeStyle = 'rgba(30,18,10,0.6)'; c.lineWidth = max(0.7, 0.8 * u); for (i = 0; i < 9; i++) { var sx = R() * W, sy = ny + 6 * u + R() * (H - ny - 10 * u); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + (6 + R() * 20) * u, sy + (R() - 0.5) * 4 * u); c.stroke(); }
    /* the sun falling across the room, in the paint (the moving dust is in dyn) */
    var op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    for (i = 0; i < beams.length; i++) { var b = beams[i]; c.fillStyle = 'rgba(255,230,180,0.06)'; poly(c, [b.x0, b.y0 - b.w * 0.4, b.x0, b.y0 + b.w * 0.4, b.x1, b.y1 + b.w, b.x1, b.y1 - b.w * 0.3]); c.fill(); }
    c.globalCompositeOperation = op;
    grain(c, W, H, 0.12); vig(c, W, H, 0.5);
    return { u: u, beams: beams };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u;
    addGlow(g, function () { for (var i = 0; i < d.beams.length; i++) { var b = d.beams[i]; glowE(g, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, W * 0.18, H * 0.06, '#ffe0a8', 0.05 + 0.02 * sin(t * 0.4 + i)); } });
    beamDust(g, t, d.beams, 60, '#fff2d0', u, 23);
  }
};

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

/* ---------- collegium: the quad, worn pale limestone flags, a carved seal in the middle, ivy beds, the hall front along the top ---------- */
GT.collegium = function (c, R) { tlf(c, '#b8a486');
  for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { var w = 32, x = i * w + (j % 2) * 16, y = j * 32; c.fillStyle = ['#bca88a', '#b4a084', '#c2ae90', '#b0a080'][floor(R() * 4)]; c.fillRect(x + 1, y + 1, w - 2, 30); c.fillRect(x + 1 - 64, y + 1, w - 2, 30); c.fillStyle = 'rgba(255,245,220,0.1)'; c.fillRect(x + 1, y + 1, w - 2, 1.2); }
  c.fillStyle = 'rgba(80,60,40,0.3)'; for (j = 0; j <= 2; j++) c.fillRect(0, j * 32 - 0.5, 64, 1); c.fillRect(-0.5, 0, 1, 32); c.fillRect(31.5, 0, 1, 32); c.fillRect(15.5, 32, 1, 32); c.fillRect(47.5, 32, 1, 32);
  X.speck(c, R, 26, ['rgba(90,70,50,0.14)', 'rgba(255,250,230,0.12)'], 1.1); };
PBF.collegium = { out: '#3a3028', paint: function (c, R, W, H, M) {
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

/* ---------- classroom: wide oak boards, ink stains, the front row of desks along the top, the board behind them ---------- */
GT.classroom = function (c, R) { tlf(c, '#6a4a30'); for (var j = 0; j < 4; j++) { c.fillStyle = ['#6e4e32', '#664628', '#72523a', '#6a4a2e'][floor(R() * 4)]; c.fillRect(0, j * 16 + 1, 64, 14); c.fillStyle = 'rgba(255,220,170,0.08)'; c.fillRect(0, j * 16 + 1, 64, 1.2); c.fillStyle = 'rgba(30,18,10,0.45)'; c.fillRect(0, j * 16, 64, 1); var jx = floor(R() * 64); c.fillRect(jx, j * 16, 1, 16); }
  if (R() < 0.5) { c.fillStyle = 'rgba(20,20,40,0.25)'; circ(c, R() * 64, R() * 64, 2 + R() * 3); c.fill(); } };
PBF.classroom = { out: '#1a120c', paint: function (c, R, W, H, M) {
  wash(c, R, W, H, 10, '#ffe8c0', 0.08, 140, 260);
  for (var i = 0; i < 5; i++) { c.fillStyle = 'rgba(255,230,180,0.08)'; poly(c, [i * W / 5, -M, i * W / 5 + 120, -M, i * W / 5 + 420, H + M, i * W / 5 + 300, H + M]); c.fill(); }
  ringOut(c, W, H, M, '#1a120c');
  c.fillStyle = '#1e2a24'; c.fillRect(-M, -M, W + 2 * M, M - 6); c.fillStyle = '#5a3e28'; c.fillRect(-M, -10, W + 2 * M, 6);
  fringe(c, W, H, M, 't', 90, function (x) { c.fillStyle = '#4a3020'; c.fillRect(x + 6, 2, 78, 26); c.fillStyle = '#7a5636'; c.fillRect(x + 4, 0, 82, 6); c.fillStyle = '#1a1410'; circ(c, x + 74, 3, 2); c.fill(); });
  fringe(c, W, H, M, 'b', 90, function (x) { c.fillStyle = '#4a3020'; c.fillRect(x + 6, H - 24, 78, M + 24); c.fillStyle = '#7a5636'; c.fillRect(x + 4, H - 26, 82, 6); });
  [0, 1].forEach(function (s) { c.fillStyle = '#7a6a56'; c.fillRect(s ? W - 18 : -M, -M, M + 18, H + 2 * M); for (var y = 20; y < H; y += 150) { c.fillStyle = 'rgba(255,240,200,0.35)'; c.fillRect(s ? W - 16 : 2, y, 14, 90); } });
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
