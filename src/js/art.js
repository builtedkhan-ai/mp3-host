
/* E-Rank Ascendant - procedural art (Canvas 2D only).
   window.ASC.art = { bg, person, enemy, decor, ground, rankBadge } */
(function () {
'use strict';
window.ASC = window.ASC || {};
var ART = { cache: true };
var TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs,
    min = Math.min, max = Math.max, floor = Math.floor, sqrt = Math.sqrt;
var OUT = '#1d1526';
function rep(e) { try { if (window.ASC_ART_DEBUG) console.error('[art]', e && e.stack || e); } catch (_) {} }

/* ------------------------------------------------------------------ utils */
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOut(t) { t = clamp01(t); return 1 - (1 - t) * (1 - t) * (1 - t); }
function easeInOut(t) { t = clamp01(t); return t * t * (3 - 2 * t); }
function RNG(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  s = String(s); var h = 2166136261;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mk(w, h) {
  var c = document.createElement('canvas');
  c.width = max(1, Math.ceil(w)); c.height = max(1, Math.ceil(h));
  return c;
}
function toHex(r, g, b) {
  r = r < 0 ? 0 : r > 255 ? 255 : r | 0; g = g < 0 ? 0 : g > 255 ? 255 : g | 0; b = b < 0 ? 0 : b > 255 ? 255 : b | 0;
  return '#' + (16777216 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
var _nc = null;
function normCol(c) {
  if (typeof c !== 'string' || !c) return '#888888';
  if (c[0] === '#' && (c.length === 7 || c.length === 4 || c.length === 9)) return c;
  try {
    if (!_nc) _nc = mk(1, 1).getContext('2d');
    _nc.fillStyle = '#888888'; _nc.fillStyle = c;
    var v = _nc.fillStyle;
    if (v[0] === '#') return v;
    var m = v.match(/[\d.]+/g);
    if (m && m.length >= 3) return toHex(+m[0], +m[1], +m[2]);
  } catch (e) { rep(e); }
  return '#888888';
}
var RGBC = {}, nRGB = 0;
function rgb(c) {
  var r = RGBC[c]; if (r) return r;
  var h = normCol(c).slice(1);
  if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  var n = parseInt(h.slice(0, 6), 16); if (isNaN(n)) n = 0x888888;
  r = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  if (++nRGB > 4000) { RGBC = {}; nRGB = 0; }
  RGBC[c] = r; return r;
}
var MIXC = {}, nMIX = 0;
function mix(a, b, t) {
  var k = a + b + t, v = MIXC[k]; if (v) return v;
  var x = rgb(a), y = rgb(b);
  v = toHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
  if (++nMIX > 8000) { MIXC = {}; nMIX = 0; }
  MIXC[k] = v; return v;
}
function shade(c, a) { return a >= 0 ? mix(c, '#ffffff', a) : mix(c, '#1b1030', -a); }
function rgba(c, a) { var x = rgb(c); return 'rgba(' + x[0] + ',' + x[1] + ',' + x[2] + ',' + (a < 0 ? 0 : a > 1 ? 1 : a.toFixed(3)) + ')'; }
function hslHex(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  function f(t) { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
  return toHex(f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255);
}
function rainbow(t, off) { return hslHex(Math.round(((t * 90 + (off || 0)) % 360) / 12) * 12, 0.9, 0.62); }

/* tint (hurt flash / dim) applied to every colour of characters */
var TC = null, TA = 0;
function setTint(c, a) { TC = c; TA = a > 0 ? Math.round(min(1, a) * 20) / 20 : 0; }
function C(c) { return TA > 0 ? mix(c, TC, TA) : c; }

/* glow sprites */
var GS = {};
function glowSprite(col) {
  var s = GS[col]; if (s) return s;
  s = mk(64, 64); var c = s.getContext('2d');
  var gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(0.18, rgba(col, 0.62));
  gr.addColorStop(0.45, rgba(col, 0.2)); gr.addColorStop(1, rgba(col, 0));
  c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
  GS[col] = s; return s;
}
function glow(g, x, y, r, col, a) {
  if (!(a > 0) || !(r > 0)) return;
  var ga = g.globalAlpha; g.globalAlpha = ga * (a > 1 ? 1 : a);
  g.drawImage(glowSprite(col), x - r, y - r, r * 2, r * 2);
  g.globalAlpha = ga;
}
function glowE(g, x, y, rx, ry, col, a) {
  if (!(a > 0)) return;
  var ga = g.globalAlpha; g.globalAlpha = ga * (a > 1 ? 1 : a);
  g.drawImage(glowSprite(col), x - rx, y - ry, rx * 2, ry * 2);
  g.globalAlpha = ga;
}

/* path helpers */
function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, TAU); }
function ell(g, x, y, rx, ry, rot) { g.beginPath(); g.ellipse(x, y, rx > 0 ? rx : 0.01, ry > 0 ? ry : 0.01, rot || 0, 0, TAU); }
function poly(g, p) { g.beginPath(); g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }
function fillS(g, col) { g.fillStyle = C(col); g.fill(); g.stroke(); }
function fillN(g, col) { g.fillStyle = C(col); g.fill(); }
function lin(g, x0, y0, x1, y1, stops) {
  var gr = g.createLinearGradient(x0, y0, x1, y1);
  for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
  return gr;
}
function rad(g, x, y, r0, r1, stops) {
  var gr = g.createRadialGradient(x, y, r0, x, y, r1);
  for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
  return gr;
}
/* thick limb with outline */
function limb(g, x0, y0, x1, y1, w, col, lw) {
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1);
  g.lineWidth = w + lw * 2; g.strokeStyle = C(OUT); g.stroke();
  g.lineWidth = w; g.strokeStyle = C(col); g.stroke();
  g.lineWidth = lw; g.strokeStyle = C(OUT);
}
function limb2(g, x0, y0, x1, y1, x2, y2, w, col, lw) {
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y2);
  g.lineWidth = w + lw * 2; g.strokeStyle = C(OUT); g.stroke();
  g.lineWidth = w; g.strokeStyle = C(col); g.stroke();
  g.lineWidth = lw; g.strokeStyle = C(OUT);
}
function shadowE(g, x, y, rx, ry) { g.fillStyle = 'rgba(10,5,20,0.28)'; ell(g, x, y, rx, ry); g.fill(); }
function dprOf(g) {
  var d = 0;
  try { var m = g.getTransform(); d = sqrt(m.a * m.a + m.b * m.b); } catch (e) { rep(e); }
  if (!(d > 0)) d = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  return min(2, max(1, Math.round(d * 4) / 4));
}
function star4(g, x, y, r) {
  g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r);
  g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r); g.closePath();
}

/* ===================================================== background helpers */
function vgrad(c, W, H, y0, y1, stops) { c.fillStyle = lin(c, 0, y0, 0, y1, stops); c.fillRect(0, y0, W, y1 - y0); }
function starsField(c, R, n, W, h, maxr, col) {
  c.fillStyle = col || '#ffffff';
  for (var i = 0; i < n; i++) {
    var x = R() * W, y = R() * h, r = (0.3 + R() * R() * maxr);
    c.globalAlpha = 0.3 + R() * 0.7 * (1 - y / h * 0.6);
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
}
var PUFF = [[-0.36, 0.02, 0.2], [-0.16, -0.1, 0.27], [0.1, -0.16, 0.3], [0.34, -0.04, 0.22], [0.0, 0.04, 0.26], [0.22, 0.06, 0.2], [-0.25, 0.08, 0.18]];
function puff(g, x, y, w, body, light, a) {
  var ga = g.globalAlpha; g.globalAlpha = ga * (a == null ? 1 : a);
  g.fillStyle = body; g.beginPath();
  for (var i = 0; i < PUFF.length; i++) { var p = PUFF[i]; g.moveTo(x + p[0] * w + p[2] * w, y + p[1] * w); g.arc(x + p[0] * w, y + p[1] * w, p[2] * w, 0, TAU); }
  g.fill();
  if (light) {
    g.fillStyle = light; g.beginPath();
    for (i = 0; i < PUFF.length; i++) { p = PUFF[i]; var r = p[2] * w * 0.78; g.moveTo(x + p[0] * w - 0.03 * w + r, y + p[1] * w - 0.06 * w); g.arc(x + p[0] * w - 0.03 * w, y + p[1] * w - 0.06 * w, r, 0, TAU); }
    g.fill();
  }
  g.globalAlpha = ga;
}
function cloudBank(c, R, W, y, u, cols, rows) {
  for (var r = 0; r < rows; r++) {
    var yy = y + r * 26 * u, col = cols[min(cols.length - 1, r)];
    for (var x = -60 * u; x < W + 60 * u; x += (40 + R() * 40) * u) {
      puff(c, x, yy + R() * 10 * u, (90 + R() * 90) * u, col[0], col[1], 1);
    }
  }
}
function pine(c, x, base, h, col, rim) {
  var w = h * 0.36;
  if (rim) { c.fillStyle = rim; pinePath(c, x - max(1, h * 0.012), base, h, w); c.fill(); }
  c.fillStyle = col; pinePath(c, x, base, h, w); c.fill();
}
function pinePath(c, x, base, h, w) {
  c.beginPath();
  c.rect(x - w * 0.08, base - h * 0.17, w * 0.16, h * 0.17);
  var n = 5;
  for (var i = 0; i < n; i++) {
    var yt = base - h + h * 0.78 * i / n - (i ? h * 0.06 : 0), yb = base - h + h * 0.78 * (i + 1) / n + h * 0.06, ww = w * (0.3 + 0.7 * (i + 1) / n);
    c.moveTo(x, yt); c.lineTo(x + ww, yb); c.quadraticCurveTo(x + ww * 0.4, yb - h * 0.05, x, yb - h * 0.02);
    c.quadraticCurveTo(x - ww * 0.4, yb - h * 0.05, x - ww, yb); c.closePath();
  }
}
function roundTree(c, x, base, h, dark, mid, light, trunk) {
  c.fillStyle = trunk; c.fillRect(x - h * 0.05, base - h * 0.45, h * 0.1, h * 0.45);
  var blobs = [[0, -0.62, 0.3], [-0.22, -0.5, 0.22], [0.22, -0.5, 0.23], [-0.1, -0.8, 0.22], [0.12, -0.78, 0.2]];
  var cols = [dark, mid, light], offs = [0, -0.03, -0.07], sc = [1, 0.85, 0.55];
  for (var k = 0; k < 3; k++) {
    c.fillStyle = cols[k]; c.beginPath();
    for (var i = 0; i < blobs.length; i++) { var b = blobs[i], r = b[2] * h * sc[k]; c.moveTo(x + b[0] * h - offs[k] * h * 0.5 + r, base + (b[1] + offs[k]) * h); c.arc(x + b[0] * h - offs[k] * h * 0.5, base + (b[1] + offs[k]) * h, r, 0, TAU); }
    c.fill();
  }
}
function jag(R, x0, y0, x1, y1, n, amp) {
  var pts = [];
  for (var i = 0; i <= n; i++) {
    var f = i / n, j = (i === 0 || i === n) ? 0 : (R() - 0.5) * amp;
    var dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1;
    pts.push(x0 + dx * f - dy / L * j, y0 + dy * f + dx / L * j);
  }
  return pts;
}
function strokePts(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }
function vignette(c, W, H, a) {
  c.fillStyle = rad(c, W / 2, H / 2, min(W, H) * 0.35, max(W, H) * 0.75, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,' + a + ')']]);
  c.fillRect(0, 0, W, H);
}
function deadTree(c, R, x, y, len, ang, w, depth) {
  var x2 = x + cos(ang) * len, y2 = y + sin(ang) * len;
  c.lineWidth = w; c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo((x + x2) / 2 + (R() - 0.5) * len * 0.3, (y + y2) / 2, x2, y2); c.stroke();
  if (depth <= 0) return;
  var n = 2 + (R() < 0.3 ? 1 : 0);
  for (var i = 0; i < n; i++) deadTree(c, R, x2, y2, len * (0.55 + R() * 0.2), ang + (R() - 0.5) * 1.4 + (i - (n - 1) / 2) * 0.5, w * 0.62, depth - 1);
}
function letterCol(L) { return ({ E: '#a4adc4', D: '#5ee08a', C: '#57b6ff', B: '#b98cff', A: '#ffb347', S: '#ffe15a' })[L] || '#ffffff'; }

/* ================================================================ BG defs */
var BG = {};

/* TITLE: see KESSEL REACH section below */
/* ---------- HALL ---------- */
BG.hall = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, fy = H * 0.66, i;
    vgrad(c, W, H, 0, fy, [[0, '#15101f'], [0.6, '#2a2138'], [1, '#3a2e4c']]);
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 1;
    for (var y = 0, row = 0; y < fy; y += 24 * u, row++) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
      for (var x = (row % 2) * 24 * u; x < W; x += 48 * u) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 24 * u); c.stroke(); }
    }
    var n = max(3, min(7, Math.round(W / 130))), sp = W / n, ww = sp * 0.46, top = H * 0.07, bot = H * 0.5, wins = [];
    for (i = 0; i < n; i++) {
      var cx = sp * (i + 0.5), x0 = cx - ww / 2, ar = ww / 2;
      c.fillStyle = '#4a3e5e';
      c.beginPath(); c.moveTo(x0 - 5 * u, bot + 6 * u); c.lineTo(x0 - 5 * u, top + ar); c.arc(cx, top + ar, ar + 5 * u, PI, TAU); c.lineTo(x0 + ww + 5 * u, bot + 6 * u); c.fill();
      c.fillStyle = lin(c, 0, top, 0, bot, [[0, '#e6f4ff'], [0.4, '#9cc8ff'], [1, '#3a5a9a']]);
      c.beginPath(); c.moveTo(x0, bot); c.lineTo(x0, top + ar); c.arc(cx, top + ar, ar, PI, TAU); c.lineTo(x0 + ww, bot); c.fill();
      c.strokeStyle = '#231b30'; c.lineWidth = 2.2 * u;
      c.beginPath(); c.moveTo(cx, top + ar * 0.9); c.lineTo(cx, bot);
      for (var k = 1; k < 4; k++) { var yy = top + ar + (bot - top - ar) * k / 4; c.moveTo(x0, yy); c.lineTo(x0 + ww, yy); }
      c.moveTo(cx + ar * 0.45, top + ar * 0.7); c.arc(cx, top + ar * 0.7, ar * 0.45, 0, TAU);
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x0 + ww * 0.08, top + ar, ww * 0.12, bot - top - ar);
      c.fillStyle = '#5a4e70'; c.fillRect(x0 - 8 * u, bot + 4 * u, ww + 16 * u, 5 * u);
      wins.push([cx, ww, top + ar, bot]);
    }
    for (i = 0; i <= n; i++) {
      var px = sp * i;
      c.fillStyle = lin(c, px - 9 * u, 0, px + 9 * u, 0, [[0, '#2a2236'], [0.5, '#4e4264'], [1, '#2a2236']]);
      c.fillRect(px - 9 * u, 0, 18 * u, fy);
      if (i > 0 && i < n || n <= 3) {
        var bx = px, by = H * 0.1, bw = 24 * u, bl = H * 0.24;
        c.fillStyle = '#7a1a2e'; c.beginPath(); c.moveTo(bx - bw / 2, by); c.lineTo(bx + bw / 2, by); c.lineTo(bx + bw / 2, by + bl); c.lineTo(bx, by + bl - 10 * u); c.lineTo(bx - bw / 2, by + bl); c.fill();
        c.fillStyle = '#9a2a3e'; c.fillRect(bx - bw / 2, by, bw * 0.35, bl - 4 * u);
        c.strokeStyle = '#e2b84a'; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(bx - bw / 2 + 3 * u, by); c.lineTo(bx - bw / 2 + 3 * u, by + bl - 3 * u); c.moveTo(bx + bw / 2 - 3 * u, by); c.lineTo(bx + bw / 2 - 3 * u, by + bl - 3 * u); c.stroke();
        c.fillStyle = '#e2b84a'; poly(c, [bx, by + bl * 0.3, bx + 7 * u, by + bl * 0.45, bx, by + bl * 0.6, bx - 7 * u, by + bl * 0.45]); c.fill();
        c.fillStyle = '#7fe0ff'; poly(c, [bx, by + bl * 0.37, bx + 3.5 * u, by + bl * 0.45, bx, by + bl * 0.53, bx - 3.5 * u, by + bl * 0.45]); c.fill();
        c.fillStyle = '#c9a040'; c.fillRect(bx - bw / 2 - 3 * u, by - 3 * u, bw + 6 * u, 4 * u);
      }
    }
    vgrad(c, W, H, fy, H, [[0, '#2a2236'], [1, '#54486a']]);
    var vx = W / 2, vy = H * 0.3;
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1;
    for (k = -12; k <= 12; k++) { var bxx = vx + k * W * 0.11, f = (fy - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (bxx - vx) * f, fy); c.lineTo(bxx, H); c.stroke(); }
    for (k = 1; k < 9; k++) { var yy2 = fy + (H - fy) * Math.pow(k / 9, 1.6); c.beginPath(); c.moveTo(0, yy2); c.lineTo(W, yy2); c.stroke(); }
    var pb = H * 0.74, cxp = W / 2;
    c.fillStyle = '#6a1424'; c.beginPath(); c.moveTo(cxp - 22 * u, pb); c.lineTo(cxp + 22 * u, pb); c.lineTo(cxp + 70 * u, H); c.lineTo(cxp - 70 * u, H); c.fill();
    c.strokeStyle = '#c9a040'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(cxp - 18 * u, pb); c.lineTo(cxp - 62 * u, H); c.moveTo(cxp + 18 * u, pb); c.lineTo(cxp + 62 * u, H); c.stroke();
    var tiers = [[64, 9], [50, 8], [38, 7]], yb = pb;
    for (i = 0; i < 3; i++) {
      var tw = tiers[i][0] * u, th = tiers[i][1] * u;
      c.fillStyle = '#5a4e6e'; c.fillRect(cxp - tw, yb - th, tw * 2, th);
      c.fillStyle = '#7a6e90'; c.fillRect(cxp - tw, yb - th, tw * 2, 2 * u);
      c.fillStyle = '#c9a040'; c.fillRect(cxp - tw, yb - 1.5 * u, tw * 2, 1.5 * u);
      yb -= th;
    }
    c.fillStyle = lin(c, cxp - 14 * u, 0, cxp + 14 * u, 0, [[0, '#3a3050'], [0.4, '#8a7ea8'], [1, '#2e2640']]);
    c.fillRect(cxp - 13 * u, yb - 38 * u, 26 * u, 38 * u);
    c.fillStyle = '#c9a040'; c.fillRect(cxp - 13 * u, yb - 30 * u, 26 * u, 2 * u); c.fillRect(cxp - 13 * u, yb - 10 * u, 26 * u, 2 * u);
    c.fillStyle = '#6a5e88'; c.beginPath(); c.moveTo(cxp - 24 * u, yb - 38 * u); c.lineTo(cxp + 24 * u, yb - 38 * u); c.lineTo(cxp + 15 * u, yb - 46 * u); c.lineTo(cxp - 15 * u, yb - 46 * u); c.fill();
    c.fillStyle = '#e2b84a'; c.fillRect(cxp - 24 * u, yb - 39 * u, 48 * u, 2 * u);
    return { wins: wins, fy: fy, ptop: yb - 46 * u, pb: pb };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i, R = RNG(9), col = normCol((opt && opt.crystal) || '#8fe8ff');
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.wins.length; i++) {
      var w = d.wins[i], a = 0.11 + 0.04 * sin(t * 0.6 + i * 1.3), dx = H * 0.25;
      g.fillStyle = lin(g, 0, w[2], 0, d.fy + 40 * u, [[0, 'rgba(190,220,255,' + a + ')'], [1, 'rgba(190,220,255,0)']]);
      g.beginPath(); g.moveTo(w[0] - w[1] / 2, w[2]); g.lineTo(w[0] + w[1] / 2, w[2]); g.lineTo(w[0] + w[1] * 0.9 + dx, d.fy + 40 * u); g.lineTo(w[0] - w[1] * 0.4 + dx, d.fy + 40 * u); g.fill();
    }
    g.fillStyle = '#fff6d8';
    for (i = 0; i < 40; i++) {
      var bw = d.wins[i % d.wins.length], f = R(), px = bw[0] + (R() - 0.5) * bw[1] + f * H * 0.25 + sin(t * 0.4 + i) * 6 * u;
      var py = bw[2] + f * (d.fy - bw[2]) + cos(t * 0.3 + i * 2) * 8 * u;
      g.globalAlpha = 0.3 + 0.4 * sin(t * 1.5 + i * 3.1); g.fillRect(px, py, 1.5 * u, 1.5 * u);
    }
    g.globalAlpha = 1;
    var cx = W / 2, cy = d.ptop - 36 * u + sin(t * 1.6) * 4 * u, pulse = 0.75 + 0.25 * sin(t * 2.2);
    glowE(g, cx, d.pb + 6 * u, 120 * u, 26 * u, col, 0.35 * pulse);
    glow(g, cx, cy, 170 * u * (0.9 + 0.1 * pulse), col, 0.55 * pulse);
    g.fillStyle = rgba(col, 0.12);
    for (i = 0; i < 10; i++) {
      var an = i * TAU / 10 + t * 0.25, L = (120 + 40 * sin(t * 1.3 + i)) * u;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(an - 0.05) * L, cy + sin(an - 0.05) * L); g.lineTo(cx + cos(an + 0.05) * L, cy + sin(an + 0.05) * L); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    var cw = 17 * u, ch = 30 * u, rot = sin(t * 0.9) * 0.25;
    var ex = cos(rot) * cw;
    g.lineJoin = 'round';
    g.fillStyle = shade(col, 0.55); poly(g, [cx, cy - ch, cx - ex, cy, cx + ex * 0.1, cy]); g.fill();
    g.fillStyle = col; poly(g, [cx, cy - ch, cx + ex, cy, cx + ex * 0.1, cy]); g.fill();
    g.fillStyle = shade(col, -0.15); poly(g, [cx, cy + ch * 0.85, cx - ex, cy, cx + ex * 0.1, cy]); g.fill();
    g.fillStyle = shade(col, -0.45); poly(g, [cx, cy + ch * 0.85, cx + ex, cy, cx + ex * 0.1, cy]); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1.2 * u;
    poly(g, [cx, cy - ch, cx + ex, cy, cx, cy + ch * 0.85, cx - ex, cy]); g.stroke();
    g.fillStyle = '#ffffff'; g.globalAlpha = 0.9; star4(g, cx - ex * 0.35, cy - ch * 0.45, 5 * u * pulse); g.fill(); g.globalAlpha = 1;
    for (i = 0; i < 6; i++) {
      var oa = t * 1.2 + i * TAU / 6, ox = cx + cos(oa) * 34 * u, oy = cy + sin(oa) * 10 * u;
      g.globalAlpha = 0.5 + 0.5 * sin(oa); g.fillStyle = shade(col, 0.6); star4(g, ox, oy, (2 + 1.5 * sin(oa)) * u + 1); g.fill();
    }
    g.globalAlpha = 1;
    var rows = [[H * 0.9, 8, '#2a2238'], [H * 0.955, 10, '#1b1526'], [H * 1.015, 12.5, '#0e0b15']];
    for (var r = 0; r < 3; r++) {
      var hr = rows[r][1] * u, by = rows[r][0], spc = hr * 2.5, off = (r % 2) * spc * 0.5, idx = 0;
      g.fillStyle = rows[r][2]; g.beginPath();
      for (var x = -spc + off; x < W + spc; x += spc, idx++) {
        var bob = sin(t * 1.4 + idx * 1.3 + r) * 0.8 * u, xx = x + ((idx * 37) % 7 - 3) * u, hy = by - hr * 1.7 + bob;
        g.moveTo(xx - hr * 1.3, by + hr * 2); g.lineTo(xx - hr * 1.3, by - hr * 0.2 + bob); g.quadraticCurveTo(xx - hr * 1.2, by - hr * 0.8 + bob, xx, by - hr * 0.85 + bob);
        g.quadraticCurveTo(xx + hr * 1.2, by - hr * 0.8 + bob, xx + hr * 1.3, by - hr * 0.2 + bob); g.lineTo(xx + hr * 1.3, by + hr * 2); g.closePath();
        g.moveTo(xx + hr, hy); g.arc(xx, hy, hr, 0, TAU);
        if (idx % 3 === 0) { g.moveTo(xx - hr * 0.6, hy); g.arc(xx - hr * 0.9, hy + hr * 0.2, hr * 0.5, 0, TAU); }
      }
      g.fill();
      g.strokeStyle = rgba(col, 0.28 - r * 0.07); g.lineWidth = 1.2 * u; g.beginPath(); idx = 0;
      for (x = -spc + off; x < W + spc; x += spc, idx++) {
        bob = sin(t * 1.4 + idx * 1.3 + r) * 0.8 * u; xx = x + ((idx * 37) % 7 - 3) * u; hy = by - hr * 1.7 + bob;
        var s0 = xx < W / 2 ? -0.3 : -1.6;
        g.moveTo(xx + cos(PI + s0 + 1.2) * hr, hy + sin(PI + s0 + 1.2) * hr); g.arc(xx, hy, hr, PI + s0 + 1.2, PI + s0 + 2.4);
      }
      g.stroke();
    }
  }
};

/* ---------- ARCHIVE ---------- */
BG.archive = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, top = H * 0.03, bottom = H * 0.76, i;
    c.fillStyle = '#140c08'; c.fillRect(0, 0, W, H);
    var rows = max(3, Math.round((bottom - top) / (78 * u))), rh = (bottom - top) / rows;
    var nUp = max(2, Math.round(W / (170 * u))), upW = 12 * u, ups = [];
    for (i = 0; i <= nUp; i++) ups.push(i * W / nUp);
    var pal = ['#7a2630', '#2d4a6e', '#3d6b3a', '#8a6a2a', '#5a2d6a', '#2a5a5a', '#8a4a2a', '#3a3a5a', '#6a2a20', '#a08050'];
    for (var r = 0; r < rows; r++) {
      var py = top + (r + 1) * rh;
      c.fillStyle = '#0e0805'; c.fillRect(0, py - rh, W, rh);
      var x = 0;
      while (x < W) {
        var bw = (5 + R() * 8) * u, bh = rh * (0.6 + R() * 0.3);
        var nearUp = false;
        for (var k = 0; k < ups.length; k++) if (abs(x + bw / 2 - ups[k]) < upW) nearUp = true;
        if (R() < 0.04) { x += bw * 2; continue; }
        if (!nearUp) {
          var col = pal[floor(R() * pal.length)];
          if (R() < 0.05) {
            c.save(); c.translate(x, py - 7 * u); c.rotate(-0.3); c.fillStyle = col; c.fillRect(0, -bh, bw, bh); c.fillStyle = shade(col, 0.2); c.fillRect(bw * 0.6, -bh, bw * 0.25, bh); c.restore(); x += bh * 0.35 + bw;
            continue;
          }
          c.fillStyle = col; c.fillRect(x, py - 7 * u - bh, bw - 0.7 * u, bh);
          c.fillStyle = shade(col, -0.35); c.fillRect(x, py - 7 * u - bh, bw * 0.22, bh);
          c.fillStyle = shade(col, 0.22); c.fillRect(x + bw * 0.55, py - 7 * u - bh, bw * 0.15, bh);
          c.fillStyle = 'rgba(226,184,74,0.7)'; c.fillRect(x, py - 7 * u - bh * 0.82, bw - 0.7 * u, 1.2 * u); c.fillRect(x, py - 7 * u - bh * 0.2, bw - 0.7 * u, 1.2 * u);
        }
        x += bw;
      }
      c.fillStyle = '#4e301b'; c.fillRect(0, py - 7 * u, W, 7 * u);
      c.fillStyle = '#7a5030'; c.fillRect(0, py - 7 * u, W, 1.6 * u);
      c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(0, py, W, 3 * u);
    }
    for (i = 0; i < ups.length; i++) {
      c.fillStyle = lin(c, ups[i] - upW / 2, 0, ups[i] + upW / 2, 0, [[0, '#3a2414'], [0.4, '#6a4428'], [1, '#2a180c']]);
      c.fillRect(ups[i] - upW / 2, 0, upW, bottom);
    }
    c.fillStyle = '#3a2414'; c.fillRect(0, 0, W, top);
    vgrad(c, W, H, bottom, H, [[0, '#2a1a10'], [1, '#3e2818']]);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1;
    for (i = 0; i < 8; i++) { var yy = bottom + (H - bottom) * Math.pow(i / 8, 1.4); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    var ty = H * 0.86, tw = min(W * 0.8, 360 * u), tx = W / 2 - tw / 2;
    c.fillStyle = '#2a170c'; c.fillRect(tx + 10 * u, ty, 10 * u, H - ty); c.fillRect(tx + tw - 20 * u, ty, 10 * u, H - ty);
    c.fillStyle = '#5a3820'; c.fillRect(tx, ty - 10 * u, tw, 12 * u);
    c.fillStyle = '#7a5032'; c.fillRect(tx, ty - 10 * u, tw, 3 * u);
    var bx = W / 2, by2 = ty - 10 * u;
    c.fillStyle = '#c8b890'; c.beginPath(); c.moveTo(bx, by2 - 2 * u); c.quadraticCurveTo(bx - 20 * u, by2 - 8 * u, bx - 38 * u, by2 - 4 * u); c.lineTo(bx - 38 * u, by2); c.lineTo(bx, by2); c.fill();
    c.fillStyle = '#e8dcc0'; c.beginPath(); c.moveTo(bx, by2 - 2 * u); c.quadraticCurveTo(bx + 20 * u, by2 - 8 * u, bx + 38 * u, by2 - 4 * u); c.lineTo(bx + 38 * u, by2); c.lineTo(bx, by2); c.fill();
    c.strokeStyle = 'rgba(80,60,40,0.5)'; c.lineWidth = 0.8 * u;
    for (i = 1; i < 4; i++) { c.beginPath(); c.moveTo(bx + 6 * u, by2 - 2 * u - i * 0.5 * u - 2 * u + i * 0.2 * u); c.lineTo(bx + 32 * u, by2 - 3 * u - i * 0.5 * u); c.stroke(); c.beginPath(); c.moveTo(bx - 6 * u, by2 - 4 * u + i * 0.3 * u); c.lineTo(bx - 32 * u, by2 - 3 * u - i * 0.5 * u); c.stroke(); }
    var sx = tx + tw * 0.15;
    for (i = 0; i < 3; i++) { var cc = pal[i * 3]; c.fillStyle = cc; c.fillRect(sx - 2 * u * i, by2 - 6 * u * (i + 1), 34 * u - i * 4 * u, 6 * u); c.fillStyle = '#e8dcc0'; c.fillRect(sx - 2 * u * i + 30 * u - i * 4 * u, by2 - 6 * u * (i + 1) + 1 * u, 3 * u, 4 * u); }
    c.fillStyle = '#e8d8b0'; c.save(); c.translate(tx + tw * 0.78, by2 - 3 * u); c.rotate(-0.15); c.fillRect(-14 * u, -3 * u, 28 * u, 6 * u); c.fillStyle = '#a0784a'; circ(c, -14 * u, 0, 3.5 * u); c.fill(); circ(c, 14 * u, 0, 3.5 * u); c.fill(); c.restore();
    vignette(c, W, H, 0.7);
    return { candles: [[tx + tw * 0.32, by2, 14 * u], [tx + tw * 0.66, by2, 18 * u], [tx + tw * 0.9, by2, 11 * u], [W * 0.18, top + rh - 7 * u, 10 * u], [W * 0.82, top + rh * 2 - 7 * u, 10 * u]] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(31), i;
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = lin(g, 0, 0, W * 0.5, H * 0.8, [[0, 'rgba(255,200,120,0.12)'], [1, 'rgba(255,200,120,0)']]);
    g.beginPath(); g.moveTo(W * 0.1, 0); g.lineTo(W * 0.35, 0); g.lineTo(W * 0.85, H * 0.8); g.lineTo(W * 0.45, H * 0.8); g.fill();
    for (i = 0; i < d.candles.length; i++) {
      var cd = d.candles[i], fl = 0.8 + 0.12 * sin(t * 11 + i * 2) + 0.08 * sin(t * 17.3 + i);
      glow(g, cd[0], cd[1] - cd[2] - 4 * u, 90 * u * fl, '#ff9a3a', 0.42 * fl);
    }
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < d.candles.length; i++) {
      cd = d.candles[i]; fl = 0.8 + 0.12 * sin(t * 11 + i * 2) + 0.08 * sin(t * 17.3 + i);
      var x = cd[0], y = cd[1], h = cd[2];
      g.fillStyle = '#8a6a3a'; ell(g, x, y - 1 * u, 6 * u, 2 * u); g.fill();
      g.fillStyle = '#efe4c8'; g.fillRect(x - 3 * u, y - h, 6 * u, h - 1 * u);
      g.fillStyle = '#c8b898'; g.fillRect(x + 1 * u, y - h, 2 * u, h - 1 * u);
      g.fillStyle = '#fff6e0'; g.fillRect(x - 3 * u, y - h, 2 * u, 4 * u);
      var fx = x + sin(t * 7 + i) * 0.8 * u, fh = 9 * u * fl, fy = y - h - 1 * u;
      g.fillStyle = '#ff8a2a'; g.beginPath(); g.moveTo(fx - 3 * u, fy); g.quadraticCurveTo(fx - 3 * u, fy - fh * 0.6, fx + sin(t * 9 + i) * 1.2 * u, fy - fh); g.quadraticCurveTo(fx + 3 * u, fy - fh * 0.6, fx + 3 * u, fy); g.quadraticCurveTo(fx, fy + 2 * u, fx - 3 * u, fy); g.fill();
      g.fillStyle = '#fff4c0'; ell(g, fx, fy - fh * 0.3, 1.4 * u, fh * 0.3); g.fill();
    }
    g.fillStyle = '#ffe8b0';
    for (i = 0; i < 45; i++) {
      var px = (R() * W + sin(t * 0.2 + i) * 30 * u + t * 3 * u) % W, py = (R() * H * 0.85 + cos(t * 0.15 + i * 1.7) * 20 * u);
      g.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * sin(t * 1.2 + i * 2.3)); g.fillRect(px, py, 1.3 * u, 1.3 * u);
    }
    g.globalAlpha = 1;
  }
};

/* ---------- SEWER ---------- */
BG.sewer = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, bh = 14 * u, bw = 30 * u;
    c.fillStyle = '#1a1e19'; c.fillRect(0, 0, W, H);
    var bc = ['#2c322b', '#262b25', '#31362d', '#283026', '#2e2e28'];
    for (var y = 0, row = 0; y < H; y += bh, row++) {
      for (var x = -(row % 2) * bw / 2; x < W; x += bw) { c.fillStyle = bc[floor(R() * bc.length)]; c.fillRect(x + 1 * u, y + 1 * u, bw - 2 * u, bh - 2 * u); c.fillStyle = 'rgba(255,255,255,0.04)'; c.fillRect(x + 1 * u, y + 1 * u, bw - 2 * u, 1.5 * u); }
    }
    var wy = H * 0.68, cx = W / 2, aw = min(W * 0.4, H * 0.36), spring = wy - aw * 0.45, atop = spring - aw;
    function archPath(sc) { c.beginPath(); c.moveTo(cx - aw * sc, wy); c.lineTo(cx - aw * sc, wy - (wy - spring) * sc); c.arc(cx, wy - (wy - spring) * sc - 0, aw * sc, PI, TAU); c.lineTo(cx + aw * sc, wy); c.closePath(); }
    c.fillStyle = '#3c4236'; archPath(1.12); c.fill();
    c.strokeStyle = '#171a15'; c.lineWidth = 1.5 * u;
    for (i = 0; i <= 14; i++) { var an = PI + PI * i / 14; c.beginPath(); c.moveTo(cx + cos(an) * aw, spring + sin(an) * aw); c.lineTo(cx + cos(an) * aw * 1.12, spring + sin(an) * aw * 1.12); c.stroke(); }
    c.fillStyle = rad(c, cx, wy - aw * 0.5, 0, aw * 1.1, [[0, '#000000'], [0.45, '#060a06'], [1, '#1e261c']]); archPath(1); c.fill();
    c.strokeStyle = 'rgba(80,110,70,0.22)'; c.lineWidth = 2 * u;
    for (i = 1; i <= 4; i++) { var sc = Math.pow(0.76, i); c.beginPath(); c.moveTo(cx - aw * sc, wy - aw * 0.12 * i); c.lineTo(cx - aw * sc, wy - aw * 0.12 * i - (wy - spring) * sc); c.arc(cx, wy - aw * 0.12 * i - (wy - spring) * sc, aw * sc, PI, TAU); c.lineTo(cx + aw * sc, wy - aw * 0.12 * i); c.stroke(); }
    c.fillStyle = '#3a4034'; c.fillRect(0, wy - 8 * u, cx - aw, 8 * u); c.fillRect(cx + aw, wy - 8 * u, W - cx - aw, 8 * u);
    c.fillStyle = '#56604c'; c.fillRect(0, wy - 8 * u, cx - aw, 2 * u); c.fillRect(cx + aw, wy - 8 * u, W - cx - aw, 2 * u);
    for (i = 0; i < 14; i++) { var mx = R() * W, ml = (20 + R() * 60) * u; c.fillStyle = lin(c, 0, wy - ml - 8 * u, 0, wy, [[0, 'rgba(70,110,40,0)'], [1, 'rgba(70,120,40,0.45)']]); c.fillRect(mx, wy - ml - 8 * u, (3 + R() * 6) * u, ml); }
    var outlets = [];
    function pipe(px, py, len, dir, rr) {
      c.fillStyle = '#4a3828'; c.fillRect(dir > 0 ? px - len : px, py - rr, len, rr * 2);
      c.fillStyle = '#7a5a3e'; c.fillRect(dir > 0 ? px - len : px, py - rr, len, rr * 0.6);
      c.fillStyle = '#2a1e14'; c.fillRect(dir > 0 ? px - len : px, py + rr * 0.5, len, rr * 0.5);
      for (var k = 1; k < 3; k++) { var jx = dir > 0 ? px - len * k / 3 : px + len * k / 3; c.fillStyle = '#5e4632'; c.fillRect(jx - 2.5 * u, py - rr - 1.5 * u, 5 * u, rr * 2 + 3 * u); }
      c.fillStyle = '#6a4e36'; ell(c, px, py, rr * 0.45, rr * 1.15); c.fill();
      c.fillStyle = '#0a0d08'; ell(c, px + dir * rr * 0.05, py, rr * 0.3, rr * 0.85); c.fill();
      c.fillStyle = 'rgba(90,160,60,0.6)'; c.fillRect(px - 1.5 * u, py + rr * 0.5, 3 * u, rr * 0.6);
      outlets.push([px + dir * rr * 0.2, py + rr * 0.8]);
    }
    pipe(cx - aw * 1.25, H * 0.42, cx - aw * 1.25, 1, 11 * u);
    pipe(cx + aw * 1.25, H * 0.34, W - cx - aw * 1.25, -1, 9 * u);
    c.fillStyle = '#3a2c20'; c.fillRect(W * 0.06, 0, 9 * u, H * 0.42 - 11 * u); c.fillStyle = '#5a4430'; c.fillRect(W * 0.06, 0, 3 * u, H * 0.42 - 11 * u);
    vgrad(c, W, H, wy, H, [[0, '#2e4a28'], [0.3, '#1e3418'], [1, '#0a140a']]);
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(cx - aw, wy, aw * 2, aw * 0.25);
    c.fillStyle = 'rgba(140,200,110,0.15)'; c.fillRect(0, wy, W, 2 * u);
    for (i = 0; i < 10; i++) { var gx = R() * W, gy = R() * wy * 0.9; outlets.push(null); c.fillStyle = 'rgba(120,255,120,0.15)'; circ(c, gx, gy, 2 * u); c.fill(); }
    vignette(c, W, H, 0.6);
    return { wy: wy, cx: cx, aw: aw, outlets: outlets.filter(function (o) { return o; }), atop: atop };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(5), i, wy = d.wy;
    g.strokeStyle = 'rgba(150,210,120,0.22)'; g.lineWidth = 1.2 * u;
    g.beginPath();
    for (i = 0; i < 26; i++) {
      var y = wy + 6 * u + R() * (H - wy - 10 * u), len = (20 + R() * 50) * u * (0.5 + (y - wy) / (H - wy));
      var x = ((R() * W + t * (6 + R() * 8) * u) % (W + len)) - len;
      g.moveTo(x, y + sin(t * 2 + i) * 1.5 * u); g.lineTo(x + len, y + sin(t * 2 + i + 1) * 1.5 * u);
    }
    g.stroke();
    for (i = 0; i < d.outlets.length; i++) {
      var o = d.outlets[i], P = 1.4 + i * 0.35, ph = ((t + i * 0.7) % P) / P, fall = wy - o[1];
      var dy = o[1] + ph * ph * fall * 1.05;
      if (dy < wy) { g.fillStyle = 'rgba(160,230,140,0.85)'; ell(g, o[0], dy, 1.6 * u, 2.6 * u); g.fill(); }
      var rp = ((t + i * 0.7 - P * 0.95) % P) / P;
      g.strokeStyle = 'rgba(170,230,150,' + (0.6 * (1 - rp)).toFixed(3) + ')'; ell(g, o[0], wy + 4 * u, rp * 22 * u + 1, rp * 6 * u + 0.5); g.stroke();
    }
    var sx = d.cx + d.aw * 1.25 - 4 * u, sy = H * 0.34 + 8 * u;
    g.strokeStyle = 'rgba(120,180,90,0.55)'; g.lineWidth = 4 * u; g.setLineDash([6 * u, 5 * u]); g.lineDashOffset = -t * 60 * u;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx - 8 * u, sy + (wy - sy) * 0.3, sx - 10 * u, wy); g.stroke(); g.setLineDash([]);
    g.fillStyle = 'rgba(180,240,160,0.4)'; ell(g, sx - 10 * u, wy + 3 * u, 12 * u + sin(t * 9) * 2 * u, 3 * u); g.fill();
    for (i = 0; i < 6; i++) {
      var rx = R() * W, ry = wy + 15 * u + R() * (H - wy - 20 * u), Pp = 2.5 + R() * 2, q = ((t + R() * 5) % Pp) / Pp;
      g.strokeStyle = 'rgba(150,220,120,' + (0.4 * (1 - q)).toFixed(3) + ')'; g.lineWidth = 1 * u; ell(g, rx, ry, q * 26 * u + 1, q * 7 * u + 0.5); g.stroke();
    }
    for (i = 0; i < 14; i++) {
      var bx = R() * W, by = wy + 10 * u + R() * (H - wy - 10 * u), bq = ((t * 0.5 + R()) % 1);
      glow(g, bx + sin(t + i) * 4 * u, by - bq * 18 * u, 5 * u, '#8aff6a', sin(bq * PI) * 0.5);
    }
  }
};

/* ---------- FOREST ---------- */
BG.forest = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.62;
    vgrad(c, W, H, 0, hy, [[0, '#050b1c'], [0.55, '#122448'], [1, '#2a4668']]);
    starsField(c, R, Math.round(W * H / 3000), W, hy * 0.8, 1.2 * u + 0.3);
    var mx = W * 0.26, my = H * 0.13, mr = 30 * u;
    glow(c, mx, my, mr * 6, '#9ab8ff', 0.4);
    c.fillStyle = '#f4f6ff'; circ(c, mx, my, mr); c.fill();
    c.fillStyle = 'rgba(170,185,220,0.4)'; circ(c, mx + mr * 0.25, my - mr * 0.15, mr * 0.2); c.fill(); circ(c, mx - mr * 0.3, my + mr * 0.3, mr * 0.13); c.fill();
    for (var x = -10 * u; x < W + 20 * u; x += (12 + R() * 10) * u) pine(c, x, hy, (60 + R() * 60) * u, '#1a2c4a', null);
    c.fillStyle = lin(c, 0, hy - 30 * u, 0, hy + 20 * u, [[0, 'rgba(120,150,200,0)'], [0.6, 'rgba(120,150,200,0.25)'], [1, 'rgba(120,150,200,0)']]); c.fillRect(0, hy - 30 * u, W, 50 * u);
    vgrad(c, W, H, hy, H, [[0, '#0e1a30'], [1, '#040810']]);
    var my2 = H * 0.72;
    for (x = -10 * u; x < W + 20 * u; x += (20 + R() * 16) * u) pine(c, x, my2, (90 + R() * 90) * u, '#0d1930', '#16284a');
    c.fillStyle = '#101d33'; c.beginPath(); c.moveTo(W * 0.35, H); c.quadraticCurveTo(W * 0.5, my2 + 10 * u, W * 0.52, my2); c.quadraticCurveTo(W * 0.56, my2 + 20 * u, W * 0.72, H); c.fill();
    c.fillStyle = '#04080f'; c.fillRect(0, my2, W, 2 * u);
    function bigTree(x, side) {
      c.fillStyle = '#03060c'; c.beginPath(); c.moveTo(x - 22 * u, H); c.lineTo(x - 14 * u, H * 0.2); c.lineTo(x + 14 * u, H * 0.2); c.lineTo(x + 24 * u, H); c.fill();
      c.fillStyle = 'rgba(80,110,160,0.35)'; c.fillRect(x + side * 12 * u, H * 0.2, 2 * u, H * 0.8);
      for (var k = 0; k < 4; k++) pine(c, x, H * (0.38 + k * 0.12), (120 + k * 30) * u, '#03060c', '#1a2a44');
    }
    bigTree(W * 0.02, 1); bigTree(W * 0.98, -1);
    c.fillStyle = '#02040a'; c.beginPath(); c.moveTo(0, H);
    for (x = 0; x <= W; x += 6 * u) c.lineTo(x, H - (8 + R() * 22) * u * (x % (12 * u) < 6 * u ? 1 : 0.4));
    c.lineTo(W, H); c.fill();
    vignette(c, W, H, 0.5);
    var eyes = [];
    for (i = 0; i < 7; i++) eyes.push([W * (0.1 + R() * 0.8), H * (0.64 + R() * 0.22), 5 + R() * 6, R() * 10, R() < 0.6 ? '#ff4a3a' : '#ffd84a', 0.7 + R() * 0.6]);
    return { eyes: eyes };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(12), i;
    for (i = 0; i < 4; i++) {
      var mw = W * (0.6 + R() * 0.5), span = W + mw, mx = ((R() * span + t * (5 + R() * 6) * u) % span) - mw / 2, my = H * (0.6 + R() * 0.3);
      glowE(g, mx, my, mw / 2, 26 * u, '#8aa8d8', 0.14);
    }
    for (i = 0; i < d.eyes.length; i++) {
      var e = d.eyes[i], P = e[2], ph = (t + e[3]) % P, vis = ph < P * 0.7 ? clamp01(min(ph, P * 0.7 - ph) * 3) : 0;
      if (vis <= 0) continue;
      var blink = ((t * 1.3 + e[3]) % 3.1) < 0.13 ? 0.15 : 1, sz = e[5] * u;
      glow(g, e[0], e[1], 14 * sz, e[4], 0.35 * vis);
      g.fillStyle = e[4]; g.globalAlpha = vis;
      ell(g, e[0] - 5 * sz, e[1], 2.6 * sz, 1.6 * sz * blink, 0.25); g.fill();
      ell(g, e[0] + 5 * sz, e[1], 2.6 * sz, 1.6 * sz * blink, -0.25); g.fill();
      g.fillStyle = '#ffffff'; g.fillRect(e[0] - 5 * sz, e[1] - 0.5 * sz, 0.9 * sz, 0.9 * sz * blink); g.fillRect(e[0] + 5 * sz, e[1] - 0.5 * sz, 0.9 * sz, 0.9 * sz * blink);
      g.globalAlpha = 1;
    }
    for (i = 0; i < 30; i++) {
      var bx = R() * W, by = H * (0.35 + R() * 0.6), sp = 0.5 + R();
      var x = bx + sin(t * 0.3 * sp + i) * 40 * u, y = by + cos(t * 0.45 * sp + i * 1.3) * 25 * u;
      var a = sin(t * 2 * sp + i * 2.1); a = a > 0 ? a * a : 0;
      if (a < 0.02) continue;
      glow(g, x, y, 12 * u, '#c8ff6a', a * 0.7);
      g.fillStyle = 'rgba(250,255,200,' + a.toFixed(3) + ')'; g.fillRect(x - 1 * u, y - 1 * u, 2 * u, 2 * u);
    }
  }
};

/* ---------- COURT ---------- */
BG.court = {
  /* Registry Plaza. "The only sunny place in Kessel Reach. People say the Collegium pays for the sun."
     Painted look: smog all around, one hole in it, and the Collegium standing in the light. */
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, x, y, hy = H * 0.56, cx = W / 2;
    var S = min(W * 0.95, H * 0.8) / 420, base = hy + 4 * u;
    var sunX = cx + 30 * S, sunY = hy - 250 * S;
    // smog sky, with the paid-for hole of light over the Collegium
    vgrad(c, W, H, 0, hy + 2, [[0, '#2b2a2e'], [0.35, '#57524c'], [0.75, '#8a7b66'], [1, '#a89274']]);
    var gr = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, max(W, H) * 0.62);
    gr.addColorStop(0, 'rgba(255,246,214,1)'); gr.addColorStop(0.12, 'rgba(255,226,160,0.92)'); gr.addColorStop(0.35, 'rgba(232,178,108,0.5)'); gr.addColorStop(1, 'rgba(120,90,60,0)');
    c.fillStyle = gr; c.fillRect(0, 0, W, hy + 2);
    // smog banks: dark, heavy, lit underneath where they edge the hole
    for (i = 0; i < 40; i++) {
      var side = i % 2 ? 1 : -1, ex = cx + side * (W * 0.32 + R() * W * 0.45), ey = R() * hy * 0.75, rr = (60 + R() * 90) * u;
      var dx = ex - sunX, dy = ey - sunY, dd = sqrt(dx * dx + dy * dy), lit = clamp01(1 - dd / (W * 0.75));
      glowE(c, ex, ey, rr * 2.2, rr * 0.9, mix('#2a2729', '#9a7a58', lit * 0.8), 0.7);
      glowE(c, ex - dx / dd * rr * 0.25, ey - dy / dd * rr * 0.18 + rr * 0.15, rr * 1.6, rr * 0.4, mix('#4a443f', '#ffd49a', lit), 0.5 * lit);
    }
    for (i = 0; i < 9; i++) { // top haze, the lid over the city
      glowE(c, R() * W, -10 * u + R() * 50 * u, (200 + R() * 120) * u, (60 + R() * 30) * u, '#1e1c20', 0.8);
    }
    // far city: cold, hazed rooftops and chimneys either side, smoke leaning off them
    var chim = [];
    for (var layer = 0; layer < 2; layer++) {
      var col = layer ? '#4d4a4c' : '#6d665f', hz = layer ? 0 : 1;
      c.fillStyle = col; c.beginPath(); c.moveTo(0, base);
      for (x = 0; x <= W; x += (10 + R() * 16) * u) {
        var mid = abs(x - cx) < 150 * S ? 0.25 : 1, hh = (layer ? 40 : 70) * u * mid * (0.6 + R() * 0.7);
        c.lineTo(x, base - hh); c.lineTo(x + 9 * u, base - hh - (R() < 0.3 ? 10 * u : 0)); c.lineTo(x + 14 * u, base - hh);
        if (mid === 1 && R() < 0.22) { var chh = hh + (25 + R() * 50) * u; c.lineTo(x + 14 * u, base - chh); c.lineTo(x + 19 * u, base - chh); c.lineTo(x + 19 * u, base - hh); chim.push([x + 16.5 * u, base - chh, hz]); }
      }
      c.lineTo(W, base); c.closePath(); c.fill();
      if (!layer) { c.fillStyle = 'rgba(168,146,116,0.35)'; c.fillRect(0, base - 90 * u, W, 90 * u); }
    }
    // god rays from the hole (baked part; dyn adds the shimmer)
    c.save(); c.globalCompositeOperation = 'lighter';
    for (i = 0; i < 7; i++) {
      var a0 = -0.55 + i * 0.17 + (R() - 0.5) * 0.06, len = H * 1.1, w0 = (20 + R() * 24) * u, w1 = (60 + R() * 70) * u;
      var ax = sunX + sin(a0) * len, ay = sunY + cos(a0) * len;
      var rg = c.createLinearGradient(sunX, sunY, ax, ay); rg.addColorStop(0, 'rgba(255,232,170,0.09)'); rg.addColorStop(1, 'rgba(255,220,150,0)');
      c.fillStyle = rg; poly(c, [sunX - w0, sunY, sunX + w0, sunY, ax + w1, ay, ax - w1, ay]); c.fill();
    }
    c.restore();
    // ---- the Collegium: pale sandstone, lit from upper right ----
    var stone = '#e2cfa6', stoneS = '#9c8566', stoneD = '#6c5a48', trim = '#f6e7c4', glass = '#3a3a44';
    function bay(x0, w, top, rows, lit) {
      c.fillStyle = lit ? stone : stoneS; c.fillRect(x0, top, w, base - top);
      var n = max(1, Math.round(w / (22 * S)));
      for (var k = 0; k < n; k++) {
        var wx = x0 + (k + 0.5) * w / n;
        for (var r2 = 0; r2 < rows; r2++) {
          var wy = top + 16 * S + r2 * (base - top - 24 * S) / rows, wh = (base - top - 24 * S) / rows - 12 * S, ww = 4.5 * S;
          c.fillStyle = glass; c.beginPath(); c.moveTo(wx - ww, wy + wh); c.lineTo(wx - ww, wy + ww); c.arc(wx, wy + ww, ww, PI, TAU); c.lineTo(wx + ww, wy + wh); c.fill();
          c.fillStyle = lit ? 'rgba(255,214,140,0.55)' : 'rgba(255,214,140,0.12)'; c.fillRect(wx + ww * 0.25, wy + ww * 0.4, ww * 0.55, wh - ww * 0.6);
        }
      }
      c.fillStyle = trim; c.fillRect(x0 - 2 * S, top - 3 * S, w + 4 * S, 4 * S);
    }
    // wings
    bay(cx - 205 * S, 70 * S, base - 95 * S, 2, false); bay(cx + 135 * S, 70 * S, base - 95 * S, 2, true);
    bay(cx - 140 * S, 60 * S, base - 120 * S, 3, false); bay(cx + 80 * S, 60 * S, base - 120 * S, 3, true);
    // portico: pediment + columns
    var pl = cx - 80 * S, pr = cx + 80 * S, pt = base - 135 * S;
    c.fillStyle = stoneD; c.fillRect(pl, pt, pr - pl, base - pt);
    c.fillStyle = lin(c, pl, 0, pr, 0, [[0, stoneS], [0.55, stone], [1, '#f3e2bb']]);
    poly(c, [pl - 10 * S, pt, pr + 10 * S, pt, cx, pt - 42 * S]); c.fill();
    c.fillStyle = trim; c.fillRect(pl - 12 * S, pt - 2 * S, pr - pl + 24 * S, 6 * S);
    c.fillStyle = stoneD; poly(c, [pl + 8 * S, pt - 4 * S, pr - 8 * S, pt - 4 * S, cx, pt - 34 * S]); c.fill();
    // the Registry eye-and-scales, in gilt, in the pediment
    c.strokeStyle = '#e8c46a'; c.lineWidth = 2 * S; ell(c, cx, pt - 15 * S, 11 * S, 6 * S); c.stroke();
    c.fillStyle = '#e8c46a'; circ(c, cx, pt - 15 * S, 3 * S); c.fill();
    for (i = 0; i < 6; i++) {
      var colx = pl + 10 * S + i * (pr - pl - 20 * S) / 5;
      c.fillStyle = lin(c, colx - 6 * S, 0, colx + 6 * S, 0, [[0, stoneS], [0.6, '#f4e4c0'], [1, stone]]);
      c.fillRect(colx - 6 * S, pt + 4 * S, 12 * S, base - pt - 12 * S);
      c.fillStyle = trim; c.fillRect(colx - 8 * S, pt + 3 * S, 16 * S, 4 * S); c.fillRect(colx - 8 * S, base - 10 * S, 16 * S, 4 * S);
    }
    // blue Collegium banners between the columns
    var banners = [];
    for (i = 0; i < 5; i++) { if (i === 2) continue; banners.push([pl + 10 * S + (i + 0.5) * (pr - pl - 20 * S) / 5, pt + 12 * S]); }
    // central tower + spire with the sun on its face
    var tw = 46 * S, tt = pt - 120 * S;
    c.fillStyle = lin(c, cx - tw / 2, 0, cx + tw / 2, 0, [[0, stoneS], [0.5, stone], [1, '#f7e8c6']]); c.fillRect(cx - tw / 2, tt, tw, pt - 40 * S - tt);
    c.fillStyle = trim; c.fillRect(cx - tw / 2 - 3 * S, tt - 3 * S, tw + 6 * S, 5 * S);
    c.fillStyle = glass; c.fillRect(cx - 5 * S, tt + 50 * S, 10 * S, 26 * S);
    c.fillStyle = '#2d2a30'; circ(c, cx, tt + 24 * S, 13 * S); c.fill();
    c.fillStyle = '#f1d488'; circ(c, cx, tt + 24 * S, 11 * S); c.fill();
    c.strokeStyle = '#3a3040'; c.lineWidth = 1.4 * S; c.beginPath(); c.moveTo(cx, tt + 24 * S); c.lineTo(cx, tt + 16 * S); c.moveTo(cx, tt + 24 * S); c.lineTo(cx + 6 * S, tt + 26 * S); c.stroke();
    c.fillStyle = lin(c, cx - tw / 2, 0, cx + tw / 2, 0, [[0, '#4a3e3a'], [0.5, '#7a6656'], [1, '#a88a6a']]);
    poly(c, [cx - tw / 2 - 2 * S, tt - 2 * S, cx + tw / 2 + 2 * S, tt - 2 * S, cx, tt - 105 * S]); c.fill();
    c.fillStyle = '#e8c46a'; c.fillRect(cx - 1 * S, tt - 125 * S, 2 * S, 22 * S); circ(c, cx, tt - 125 * S, 3 * S); c.fill();
    // ---- the plaza: clean grey stone, one warm pool of sun, cool edges ----
    vgrad(c, W, H, base, H, [[0, '#a59c8f'], [0.45, '#8a8379'], [1, '#5a5650']]);
    var vx = cx, vy = hy - H * 0.22;
    c.strokeStyle = 'rgba(40,34,30,0.22)'; c.lineWidth = 1;
    for (i = -18; i <= 18; i++) { var bx = vx + i * 34 * u, f = (base - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (bx - vx) * f, base); c.lineTo(bx, H); c.stroke(); }
    for (i = 1; i < 16; i++) { y = base + (H - base) * Math.pow(i / 16, 1.6); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (i = 0; i < 140; i++) { // worn stones, a little variety
      y = base + (H - base) * Math.pow(R(), 1.3); x = R() * W; var sz = (3 + (y - base) / (H - base) * 22) * u;
      c.fillStyle = R() < 0.5 ? 'rgba(255,240,210,0.06)' : 'rgba(20,18,16,0.07)'; c.fillRect(x, y, sz * 1.6, sz * 0.45);
    }
    gr = c.createRadialGradient(sunX, base + (H - base) * 0.42, 0, sunX, base + (H - base) * 0.42, W * 0.6);
    gr.addColorStop(0, 'rgba(255,222,160,0.42)'); gr.addColorStop(0.6, 'rgba(255,210,150,0.12)'); gr.addColorStop(1, 'rgba(255,210,150,0)');
    c.fillStyle = gr; c.fillRect(0, base, W, H - base);
    c.fillStyle = lin(c, 0, 0, W, 0, [[0, 'rgba(20,24,40,0.55)'], [0.22, 'rgba(20,24,40,0)'], [0.78, 'rgba(20,24,40,0)'], [1, 'rgba(20,24,40,0.45)']]); c.fillRect(0, base, W, H - base);
    // long shadow line where the Collegium cuts off the light
    c.fillStyle = 'rgba(30,30,44,0.28)'; poly(c, [0, base, cx - 210 * S, base, cx - 300 * S, base + 24 * u, 0, base + 30 * u]); c.fill();
    // statue on a plinth: a robed Assessor holding the scales up, rim-lit
    var sx2 = cx - W * 0.2, sy2 = base + (H - base) * 0.16, ss = S * 0.9;
    c.fillStyle = 'rgba(20,18,24,0.3)'; ell(c, sx2 + 26 * ss, sy2 + 2 * ss, 40 * ss, 6 * ss); c.fill();
    c.fillStyle = '#7e776c'; c.fillRect(sx2 - 14 * ss, sy2 - 34 * ss, 28 * ss, 34 * ss); c.fillStyle = '#9a9284'; c.fillRect(sx2 + 2 * ss, sy2 - 34 * ss, 12 * ss, 34 * ss);
    c.fillStyle = '#b3aa98'; c.fillRect(sx2 - 17 * ss, sy2 - 37 * ss, 34 * ss, 4 * ss);
    c.fillStyle = '#3c3a3a'; poly(c, [sx2 - 10 * ss, sy2 - 37 * ss, sx2 + 10 * ss, sy2 - 37 * ss, sx2 + 5 * ss, sy2 - 80 * ss, sx2 - 5 * ss, sy2 - 80 * ss]); c.fill();
    circ(c, sx2, sy2 - 86 * ss, 6 * ss); c.fill();
    c.strokeStyle = '#3c3a3a'; c.lineWidth = 3 * ss; c.beginPath(); c.moveTo(sx2 + 3 * ss, sy2 - 74 * ss); c.lineTo(sx2 + 6 * ss, sy2 - 104 * ss); c.stroke();
    c.lineWidth = 1.6 * ss; c.beginPath(); c.moveTo(sx2 - 12 * ss, sy2 - 104 * ss); c.lineTo(sx2 + 24 * ss, sy2 - 104 * ss); c.stroke();
    c.beginPath(); c.moveTo(sx2 - 12 * ss, sy2 - 104 * ss); c.lineTo(sx2 - 16 * ss, sy2 - 92 * ss); c.lineTo(sx2 - 8 * ss, sy2 - 92 * ss); c.closePath(); c.moveTo(sx2 + 24 * ss, sy2 - 104 * ss); c.lineTo(sx2 + 20 * ss, sy2 - 92 * ss); c.lineTo(sx2 + 28 * ss, sy2 - 92 * ss); c.closePath(); c.stroke();
    c.strokeStyle = 'rgba(255,220,150,0.8)'; c.lineWidth = 1.2 * ss; c.beginPath(); c.moveTo(sx2 + 5 * ss, sy2 - 80 * ss); c.lineTo(sx2 + 10 * ss, sy2 - 37 * ss); c.stroke(); c.beginPath(); c.arc(sx2, sy2 - 86 * ss, 6 * ss, -1.2, 0.8); c.stroke();
    // iron lamp posts down both edges of the plaza, unlit by day
    var lamps = [];
    for (i = 0; i < 3; i++) {
      var q = i / 3, ly = base + (H - base) * (0.05 + q * q * 0.55), lk = 0.5 + (ly - base) / (H - base) * 2.2;
      [W * 0.06 - q * W * 0.04, W * 0.94 + q * W * 0.04].forEach(function (lx) {
        c.fillStyle = '#1f1d22'; c.fillRect(lx - 1.6 * lk * u, ly - 62 * lk * u, 3.2 * lk * u, 62 * lk * u);
        c.fillRect(lx - 5 * lk * u, ly - 4 * lk * u, 10 * lk * u, 4 * lk * u);
        c.fillStyle = '#2b2830'; poly(c, [lx - 6 * lk * u, ly - 62 * lk * u, lx + 6 * lk * u, ly - 62 * lk * u, lx + 4 * lk * u, ly - 76 * lk * u, lx - 4 * lk * u, ly - 76 * lk * u]); c.fill();
        c.fillStyle = 'rgba(255,230,180,0.3)'; c.fillRect(lx - 3 * lk * u, ly - 74 * lk * u, 6 * lk * u, 10 * lk * u);
        lamps.push([lx, ly - 70 * lk * u, lk]);
      });
    }
    // the Registry steps, in the foreground, in shade
    for (i = 0; i < 4; i++) {
      var sy3 = H * (0.86 + i * 0.035);
      c.fillStyle = mix('#5d5953', '#38363a', i / 3); c.fillRect(0, sy3, W, H * 0.035 + 1);
      c.fillStyle = 'rgba(255,236,200,0.12)'; c.fillRect(0, sy3, W, 1.5 * u);
    }
    // students in blue gowns, small, in the light
    var people = [];
    for (i = 0; i < 9; i++) {
      var px = cx + (R() - 0.5) * W * 0.8, py = base + (H - base) * (0.04 + R() * 0.22), pk = 0.6 + (py - base) / (H - base) * 3;
      people.push([px, py, pk * u, R() < 0.75 ? '#2f4f8a' : '#4a4038', R()]);
    }
    people.sort(function (a, b) { return a[1] - b[1]; });
    for (i = 0; i < people.length; i++) {
      var p = people[i], k = p[2];
      c.fillStyle = 'rgba(20,18,26,0.25)'; ell(c, p[0] + 5 * k, p[1], 7 * k, 1.6 * k); c.fill();
      c.fillStyle = p[3]; poly(c, [p[0] - 4.5 * k, p[1], p[0] + 4.5 * k, p[1], p[0] + 2.6 * k, p[1] - 15 * k, p[0] - 2.6 * k, p[1] - 15 * k]); c.fill();
      c.fillStyle = 'rgba(255,220,160,0.4)'; poly(c, [p[0] + 1.5 * k, p[1], p[0] + 4.5 * k, p[1], p[0] + 2.6 * k, p[1] - 15 * k, p[0] + 1 * k, p[1] - 15 * k]); c.fill();
      c.fillStyle = '#d8b898'; circ(c, p[0], p[1] - 17.5 * k, 2.6 * k); c.fill();
      c.fillStyle = '#1e1a1c'; c.fillRect(p[0] - 3.4 * k, p[1] - 21 * k, 6.8 * k, 1.6 * k);
    }
    // painted finish: a little film grain, then a soft vignette
    for (i = 0; i < 900; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)'; c.fillRect(R() * W, R() * H, 1.5 * u, 1.5 * u); }
    gr = c.createRadialGradient(cx, H * 0.42, min(W, H) * 0.3, cx, H * 0.5, max(W, H) * 0.75);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,8,14,0.55)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    return { S: S, u: u, sunX: sunX, sunY: sunY, base: base, banners: banners, chim: chim, hy: hy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, S = d.S, R = RNG(21), i;
    // chimney smoke drifting off the far city
    for (i = 0; i < d.chim.length; i++) {
      var ch = d.chim[i];
      for (var j = 0; j < 4; j++) {
        var q = ((t * 0.08 + j / 4 + i * 0.37) % 1), sx = ch[0] + q * 60 * u + sin(t * 0.7 + j) * 4 * u, sy = ch[1] - q * 70 * u, r = (6 + q * 22) * u;
        g.fillStyle = 'rgba(70,64,62,' + (0.28 * (1 - q)) + ')'; circ(g, sx, sy, r); g.fill();
      }
    }
    // the rays breathe
    g.save(); g.globalCompositeOperation = 'lighter';
    for (i = 0; i < 4; i++) {
      var a0 = -0.42 + i * 0.26 + sin(t * 0.15 + i * 2) * 0.03, len = H, w1 = (40 + 30 * sin(t * 0.3 + i)) * u;
      var ax = d.sunX + sin(a0) * len, ay = d.sunY + cos(a0) * len, al = 0.05 + 0.04 * sin(t * 0.5 + i * 1.7);
      var rg = g.createLinearGradient(d.sunX, d.sunY, ax, ay); rg.addColorStop(0, 'rgba(255,236,180,' + al + ')'); rg.addColorStop(1, 'rgba(255,220,150,0)');
      g.fillStyle = rg; poly(g, [d.sunX - 6 * u, d.sunY, d.sunX + 6 * u, d.sunY, ax + w1, ay, ax - w1, ay]); g.fill();
    }
    // dust in the sunlight
    for (i = 0; i < 40; i++) {
      var sp = 0.4 + R(), px = (R() * W + sin(t * 0.3 * sp + i) * 30 * u + t * 6 * u * sp) % W, py = d.base - R() * H * 0.45 + sin(t * 0.5 * sp + i * 3) * 10 * u;
      var near = clamp01(1 - abs(px - d.sunX) / (W * 0.45));
      glow(g, px, py, (2 + R() * 3) * u, '#ffe6b0', 0.25 + near * 0.55 * (0.6 + 0.4 * sin(t * 2 * sp + i)));
    }
    g.restore();
    // pigeons wheeling round the spire
    g.strokeStyle = '#2a2628'; g.lineWidth = 1.3 * u;
    for (i = 0; i < 5; i++) {
      var ang = t * (0.35 + i * 0.05) + i * 1.3, bx = d.sunX - 30 * S + cos(ang) * (60 + i * 18) * S, by = d.sunY + 140 * S + sin(ang) * (16 + i * 5) * S, fl = sin(t * 10 + i * 2) * 3 * u;
      g.beginPath(); g.moveTo(bx - 5 * u, by - fl); g.quadraticCurveTo(bx - 2 * u, by - 1 * u, bx, by); g.quadraticCurveTo(bx + 2 * u, by - 1 * u, bx + 5 * u, by - fl); g.stroke();
    }
    // Collegium banners stirring
    for (i = 0; i < d.banners.length; i++) {
      var b = d.banners[i], ph = t * 1.6 + i, w = 9 * S, h = 40 * S;
      g.fillStyle = '#26457e'; g.beginPath(); g.moveTo(b[0] - w / 2, b[1]); g.lineTo(b[0] + w / 2, b[1]);
      g.lineTo(b[0] + w / 2 + sin(ph) * 1.5 * S, b[1] + h); g.lineTo(b[0] + sin(ph + 0.5) * 1.5 * S, b[1] + h - 6 * S); g.lineTo(b[0] - w / 2 + sin(ph) * 1.5 * S, b[1] + h); g.closePath(); g.fill();
      g.fillStyle = '#e8c46a'; g.fillRect(b[0] - w / 2, b[1], w, 2 * S); circ(g, b[0] + sin(ph) * S, b[1] + h * 0.4, 2.2 * S); g.fill();
    }
  }
};

/* ---------- CITY ---------- */
BG.city = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.7, gx = W * 0.5, gy = H * 0.2;
    vgrad(c, W, H, 0, H, [[0, '#04050e'], [0.4, '#130c28'], [0.7, '#33102a'], [1, '#0a0610']]);
    glow(c, gx, gy, min(W, H) * 0.9, '#ff2a3a', 0.35);
    starsField(c, R, Math.round(W * H / 5000), W, H * 0.5, 1 * u + 0.3);
    var x = -10 * u;
    while (x < W) {
      var bw = (22 + R() * 34) * u, bh = (60 + R() * 130) * u;
      c.fillStyle = '#17152c'; c.fillRect(x, hy - bh, bw, bh + 2);
      c.fillStyle = 'rgba(110,110,170,0.45)';
      for (var wy = hy - bh + 6 * u; wy < hy - 4 * u; wy += 7 * u) for (var wx = x + 3 * u; wx < x + bw - 4 * u; wx += 6 * u) if (R() < 0.18) c.fillRect(wx, wy, 2.4 * u, 3 * u);
      x += bw + R() * 4 * u;
    }
    var base = H * 0.8, ant = [], flick = [];
    x = -20 * u;
    var wc = ['#ffd36a', '#9fe0ff', '#ffefb0', '#ffb070'];
    while (x < W) {
      bw = (32 + R() * 46) * u; bh = (90 + R() * 210) * u; bh = min(bh, H * 0.55);
      var col = R() < 0.5 ? '#0c0c1c' : '#0f0e22';
      c.fillStyle = col; c.fillRect(x, base - bh, bw, bh);
      if (R() < 0.5) { c.fillRect(x + bw * 0.2, base - bh - 12 * u, bw * 0.6, 12 * u); }
      c.fillStyle = '#5a1a2e'; c.fillRect(x, base - bh, bw, 1.5 * u);
      c.fillStyle = 'rgba(255,60,80,0.12)'; c.fillRect(x + bw * 0.7, base - bh, bw * 0.3, bh);
      if (R() < 0.45) { c.fillStyle = '#2a2a3a'; c.fillRect(x + bw * 0.5, base - bh - 30 * u, 1.5 * u, 30 * u); ant.push([x + bw * 0.5 + 0.75 * u, base - bh - 30 * u]); }
      for (wy = base - bh + 8 * u; wy < base - 6 * u; wy += 9 * u) for (wx = x + 4 * u; wx < x + bw - 6 * u; wx += 7 * u) {
        var rr = R();
        if (rr < 0.33) { var cc = wc[floor(R() * wc.length)]; c.fillStyle = cc; c.fillRect(wx, wy, 3.5 * u, 4.5 * u); if (R() < 0.03) flick.push([wx, wy, cc]); }
        else if (rr < 0.5) { c.fillStyle = '#1e1e36'; c.fillRect(wx, wy, 3.5 * u, 4.5 * u); }
      }
      x += bw + (2 + R() * 6) * u;
    }
    vgrad(c, W, H, base, H, [[0, '#0b0a14'], [1, '#050409']]);
    c.fillStyle = '#e8c860'; for (x = 0; x < W; x += 40 * u) c.fillRect(x, base + (H - base) * 0.55, 18 * u, 2 * u);
    for (x = 20 * u; x < W; x += 110 * u) {
      c.fillStyle = '#1c1c2a'; c.fillRect(x, base - 30 * u, 2.5 * u, 32 * u + (H - base) * 0.2); c.fillRect(x, base - 30 * u, 10 * u, 2 * u);
      glow(c, x + 9 * u, base - 27 * u, 40 * u, '#ffd890', 0.45); c.fillStyle = '#fff0c0'; c.fillRect(x + 7 * u, base - 28 * u, 5 * u, 2.5 * u);
      glowE(c, x + 9 * u, base + (H - base) * 0.3, 30 * u, 8 * u, '#ffd890', 0.25);
    }
    var gw = min(W * 0.7, 300 * u), top = [], bot = [], n = 14;
    for (i = 0; i <= n; i++) {
      var f = i / n, xx = gx - gw / 2 + gw * f, op = sin(f * PI) * (28 * u) * (0.6 + R() * 0.6);
      top.push(xx, gy - op + (R() - 0.5) * 6 * u); bot.push(xx, gy + op * 0.8 + (R() - 0.5) * 6 * u);
    }
    var br = [];
    for (i = 0; i < 7; i++) { var a = R() * TAU, sx = gx + cos(a) * gw * 0.35, sy = gy + sin(a) * 20 * u; br.push(jag(R, sx, sy, sx + cos(a) * (40 + R() * 60) * u, sy + sin(a) * (30 + R() * 40) * u, 5, 14 * u)); }
    return { ant: ant, flick: flick, gx: gx, gy: gy, top: top, bot: bot, br: br, gw: gw };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(3), i, p = 0.75 + 0.25 * sin(t * 2.3) + 0.08 * sin(t * 7.1);
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < 2; i++) {
      var bx = W * (0.2 + i * 0.6), by = H * 0.8, an = -PI / 2 + sin(t * 0.35 + i * 2) * 0.5, L = H * 0.75;
      g.fillStyle = lin(g, bx, by, bx + cos(an) * L, by + sin(an) * L, [[0, 'rgba(180,200,255,0.16)'], [1, 'rgba(180,200,255,0)']]);
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + cos(an - 0.06) * L, by + sin(an - 0.06) * L); g.lineTo(bx + cos(an + 0.06) * L, by + sin(an + 0.06) * L); g.fill();
    }
    glowE(g, d.gx, d.gy, d.gw * 0.75, 70 * u * p, '#ff2030', 0.45 * p);
    g.globalCompositeOperation = 'source-over';
    var T = d.top, B = d.bot;
    g.beginPath(); g.moveTo(T[0], T[1]);
    for (i = 2; i < T.length; i += 2) g.lineTo(T[i], T[i + 1] - sin(t * 3 + i) * 1.5 * u);
    for (i = B.length - 2; i >= 0; i -= 2) g.lineTo(B[i], B[i + 1] + sin(t * 3 + i) * 1.5 * u);
    g.closePath();
    g.fillStyle = rad(g, d.gx, d.gy, 0, d.gw * 0.5, [[0, '#000000'], [0.6, '#1a0010'], [1, '#5a0018']]); g.fill();
    g.save(); g.clip();
    for (i = 0; i < 10; i++) { var sa = t * 0.6 + i * 0.63, sr = ((t * 0.15 + i / 10) % 1) * d.gw * 0.4; glow(g, d.gx + cos(sa) * sr, d.gy + sin(sa) * sr * 0.3, 10 * u, '#ff4a6a', 0.5); }
    g.restore();
    g.globalCompositeOperation = 'lighter';
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(255,40,60,' + (0.35 * p).toFixed(3) + ')'; g.lineWidth = 9 * u * p; g.stroke();
    g.strokeStyle = 'rgba(255,120,110,' + (0.7 * p).toFixed(3) + ')'; g.lineWidth = 3 * u; g.stroke();
    g.strokeStyle = 'rgba(255,230,220,0.9)'; g.lineWidth = 1.2 * u; g.stroke();
    for (i = 0; i < d.br.length; i++) {
      g.strokeStyle = 'rgba(255,60,70,' + (0.4 * p).toFixed(3) + ')'; g.lineWidth = 4 * u; strokePts(g, d.br[i]);
      g.strokeStyle = 'rgba(255,190,180,' + (0.7 * p).toFixed(3) + ')'; g.lineWidth = 1 * u; strokePts(g, d.br[i]);
    }
    for (i = 0; i < 35; i++) {
      var q = ((t * (0.08 + R() * 0.08) + R()) % 1), ex = d.gx + (R() - 0.5) * d.gw + sin(t + i) * 15 * u, ey = d.gy + q * H * 0.7;
      g.fillStyle = R() < 0.5 ? '#ff6a4a' : '#ff2a4a'; g.globalAlpha = (1 - q) * 0.9; g.fillRect(ex, ey, 2 * u, 2 * u);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < d.ant.length; i++) { var on = sin(t * 3 + i * 1.7) > 0.2; if (on) { glow(g, d.ant[i][0], d.ant[i][1], 7 * u, '#ff3040', 0.9); } }
    for (i = 0; i < d.flick.length; i++) { var f = d.flick[i]; if (sin(t * (2 + i % 3) + i * 5) > 0.3) { g.fillStyle = '#0c0c1c'; g.fillRect(f[0], f[1], 3.5 * u, 4.5 * u); } }
  }
};

/* ---------- ARENA ---------- */
BG.arena = {
  /* The parade ground behind Bastion Four: a square of wet flagstones, a drain in the middle that everybody
     steps around, the wall, and forty people who just happen to be walking past. Overcast, late, torch-lit. */
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, x, y, cx = W / 2, hy = H * 0.5;
    var S = min(W * 0.95, H * 0.8) / 420;
    // low grey sky, a cold seam of light along the horizon
    vgrad(c, W, H, 0, hy, [[0, '#15171d'], [0.5, '#2a2e38'], [0.85, '#4a4c52'], [1, '#6a6458']]);
    for (i = 0; i < 30; i++) glowE(c, R() * W, R() * hy * 0.8, (90 + R() * 120) * u, (24 + R() * 26) * u, R() < 0.5 ? '#0f1116' : '#3a3c44', 0.55);
    glowE(c, cx + 60 * u, hy - 20 * u, W * 0.7, 40 * u, '#a89878', 0.45);
    // the curtain wall across the back, with Bastion Four rising on the right
    var wt = hy - 70 * S, wb = hy + 8 * u;
    c.fillStyle = lin(c, 0, wt, 0, wb, [[0, '#4a4a4e'], [1, '#2c2c32']]); c.fillRect(0, wt, W, wb - wt);
    for (y = wt + 9 * S; y < wb; y += 9 * S) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(0, y, W, 1); }
    for (y = wt, i = 0; y < wb; y += 9 * S, i++) for (x = (i % 2) * 11 * S; x < W; x += 22 * S) { c.fillStyle = 'rgba(0,0,0,0.14)'; c.fillRect(x, y, 1, 9 * S); }
    for (x = 0; x < W; x += 20 * S) { c.fillStyle = '#3c3c42'; c.fillRect(x, wt - 11 * S, 12 * S, 11 * S); c.fillStyle = 'rgba(200,190,170,0.18)'; c.fillRect(x, wt - 11 * S, 12 * S, 1.5 * S); }
    c.fillStyle = 'rgba(60,70,60,0.35)'; for (i = 0; i < 30; i++) { x = R() * W; c.fillRect(x, wt + R() * 20 * S, 2 * S, (10 + R() * 40) * S); } // damp streaks
    var bx = cx + 95 * S, bw = 110 * S, bt = wt - 120 * S;
    c.fillStyle = lin(c, bx - bw / 2, 0, bx + bw / 2, 0, [[0, '#2e2e34'], [0.6, '#4a4a50'], [1, '#3a3a40']]);
    poly(c, [bx - bw / 2, wb, bx - bw / 2 + 6 * S, bt, bx + bw / 2 - 6 * S, bt, bx + bw / 2, wb]); c.fill();
    for (x = bx - bw / 2 + 4 * S; x < bx + bw / 2 - 8 * S; x += 18 * S) { c.fillStyle = '#3e3e44'; c.fillRect(x, bt - 12 * S, 11 * S, 12 * S); }
    c.fillStyle = '#18181c'; c.fillRect(bx - 4 * S, bt + 30 * S, 8 * S, 22 * S); c.fillRect(bx - 30 * S, bt + 60 * S, 6 * S, 16 * S); c.fillRect(bx + 24 * S, bt + 60 * S, 6 * S, 16 * S);
    // big painted IV on the bastion
    c.fillStyle = 'rgba(200,180,140,0.55)'; c.font = '700 ' + Math.round(30 * S) + 'px "Barlow Condensed",Impact,sans-serif'; c.textAlign = 'center'; c.fillText('IV', bx, bt + 110 * S);
    // gate arch on the left
    var gx = cx - 110 * S;
    c.fillStyle = '#121216'; c.beginPath(); c.moveTo(gx - 22 * S, wb); c.lineTo(gx - 22 * S, wb - 40 * S); c.arc(gx, wb - 40 * S, 22 * S, PI, TAU); c.lineTo(gx + 22 * S, wb); c.fill();
    c.strokeStyle = '#55555a'; c.lineWidth = 3 * S; c.beginPath(); c.arc(gx, wb - 40 * S, 24 * S, PI, TAU); c.stroke();
    glowE(c, gx, wb - 20 * S, 18 * S, 30 * S, '#ff9a4a', 0.35);
    // watch-tower braziers on the wall top (positions for dyn flames)
    var fires = [[gx - 40 * S, wt - 14 * S], [gx + 40 * S, wt - 14 * S], [bx - bw / 2 + 4 * S, bt - 14 * S], [bx + bw / 2 - 4 * S, bt - 14 * S], [W * 0.02, wt - 14 * S]];
    for (i = 0; i < fires.length; i++) { var f = fires[i]; c.fillStyle = '#1a1a1e'; c.fillRect(f[0] - 6 * S, f[1] + 2 * S, 12 * S, 5 * S); c.fillRect(f[0] - 1.5 * S, f[1] + 7 * S, 3 * S, 9 * S); glow(c, f[0], f[1], 60 * S, '#ff8a3a', 0.35); }
    // soldiers who happen to be on the wall walk, watching
    var watchers = [];
    for (x = 8 * S; x < W; x += (16 + R() * 26) * S) { if (abs(x - bx) < bw / 2 + 4 * S) continue; watchers.push(x); }
    for (i = 0; i < watchers.length; i++) {
      x = watchers[i]; var hh = (13 + R() * 3) * S, ly = wt - 11 * S;
      c.fillStyle = '#121216'; poly(c, [x - 3.2 * S, ly, x + 3.2 * S, ly, x + 2.4 * S, ly - hh, x - 2.4 * S, ly - hh]); c.fill();
      circ(c, x, ly - hh - 2.6 * S, 2.6 * S); c.fill();
      if (R() < 0.4) { c.strokeStyle = '#121216'; c.lineWidth = 1.2 * S; c.beginPath(); c.moveTo(x + 3 * S, ly); c.lineTo(x + 4 * S, ly - hh - 10 * S); c.stroke(); }
    }
    // the ground: wet flagstones, a sheen of sky in them
    vgrad(c, W, H, wb, H, [[0, '#3a3a3e'], [0.4, '#2c2c30'], [1, '#1a1a1e']]);
    var vx = cx, vy = hy - H * 0.3;
    c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 1.4 * u;
    for (i = -16; i <= 16; i++) { var bxx = vx + i * 46 * u, ff = (wb - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (bxx - vx) * ff, wb); c.lineTo(bxx, H); c.stroke(); }
    var rowsY = [];
    for (i = 1; i < 14; i++) { y = wb + (H - wb) * Math.pow(i / 14, 1.7); rowsY.push(y); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // reflections: the horizon glow and the braziers, smeared down into the wet stone
    c.save(); c.globalCompositeOperation = 'lighter';
    glowE(c, cx + 60 * u, wb + 30 * u, W * 0.6, 40 * u, '#6a6458', 0.35);
    for (i = 0; i < fires.length; i++) { var fr = fires[i]; glowE(c, fr[0], wb + (wb - fr[1]) * 0.55, 10 * S, (wb - fr[1]) * 0.5, '#ff8a3a', 0.25); }
    c.restore();
    for (i = 0; i < 26; i++) { // puddles
      y = wb + (H - wb) * (0.08 + R() * 0.9); x = R() * W; var pw = (14 + (y - wb) / (H - wb) * 80) * u * (0.6 + R() * 0.8);
      c.fillStyle = 'rgba(120,128,140,0.12)'; ell(c, x, y, pw, pw * 0.16); c.fill();
      c.fillStyle = 'rgba(200,190,170,0.08)'; ell(c, x - pw * 0.2, y - pw * 0.03, pw * 0.5, pw * 0.05); c.fill();
    }
    // the drain everybody steps around
    var dy = wb + (H - wb) * 0.32, dw = 34 * u;
    c.fillStyle = '#121214'; ell(c, cx, dy, dw, dw * 0.28); c.fill();
    c.strokeStyle = '#4a4a50'; c.lineWidth = 2 * u; ell(c, cx, dy, dw, dw * 0.28); c.stroke();
    c.lineWidth = 1.6 * u; for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(cx + i * dw * 0.24, dy - dw * 0.26 * sqrt(1 - (i / 4) * (i / 4))); c.lineTo(cx + i * dw * 0.24, dy + dw * 0.26 * sqrt(1 - (i / 4) * (i / 4))); c.stroke(); }
    // weapon rack and rope coils at the edges
    var rx = W * 0.1, ry = wb + 26 * u;
    c.fillStyle = '#2a2018'; c.fillRect(rx - 26 * u, ry - 40 * u, 52 * u, 4 * u); c.fillRect(rx - 24 * u, ry - 40 * u, 4 * u, 40 * u); c.fillRect(rx + 20 * u, ry - 40 * u, 4 * u, 40 * u);
    c.strokeStyle = '#5a5a60'; c.lineWidth = 2 * u; for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(rx - 16 * u + i * 8 * u, ry); c.lineTo(rx - 14 * u + i * 8 * u, ry - 52 * u); c.stroke(); }
    var rcx = W * 0.88, rcy = wb + 40 * u;
    for (i = 0; i < 4; i++) { c.strokeStyle = i % 2 ? '#6a5a40' : '#7a6a4c'; c.lineWidth = 3 * u; ell(c, rcx, rcy - i * 3 * u, (16 - i * 2) * u, (5 - i * 0.5) * u); c.stroke(); }
    // onlookers at the edges of the square, pretending not to look
    var folk = [];
    for (i = 0; i < 12; i++) { var side = i % 2 ? 1 : -1; folk.push([cx + side * (W * 0.26 + R() * W * 0.3), wb + (H - wb) * (0.03 + R() * 0.2)]); }
    folk.sort(function (a, b) { return a[1] - b[1]; });
    for (i = 0; i < folk.length; i++) {
      var p = folk[i], k = (0.7 + (p[1] - wb) / (H - wb) * 3.2) * u;
      c.fillStyle = 'rgba(0,0,0,0.35)'; ell(c, p[0], p[1], 6 * k, 1.5 * k); c.fill();
      c.fillStyle = R() < 0.5 ? '#2a2c34' : '#3a3228'; poly(c, [p[0] - 4.5 * k, p[1], p[0] + 4.5 * k, p[1], p[0] + 3 * k, p[1] - 16 * k, p[0] - 3 * k, p[1] - 16 * k]); c.fill();
      c.fillStyle = 'rgba(255,150,80,0.1)'; c.fillRect(p[0] + 1.5 * k, p[1] - 16 * k, 1.6 * k, 16 * k);
      c.fillStyle = '#1a1a1e'; circ(c, p[0], p[1] - 19 * k, 3 * k); c.fill();
    }
    // finish: grain and a heavy vignette
    for (i = 0; i < 900; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.05)'; c.fillRect(R() * W, R() * H, 1.5 * u, 1.5 * u); }
    var gr = c.createRadialGradient(cx, H * 0.45, min(W, H) * 0.28, cx, H * 0.5, max(W, H) * 0.72);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,4,8,0.62)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    return { u: u, S: S, fires: fires, wb: wb, bx: bx, bt: bt, dy: dy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = d.u, S = d.S, R = RNG(77), i;
    // brazier flames
    for (i = 0; i < d.fires.length; i++) {
      var f = d.fires[i], fl = 0.8 + 0.2 * sin(t * 13 + i * 3) + 0.1 * sin(t * 29 + i);
      glow(g, f[0], f[1] - 2 * S, 34 * S * fl, '#ff7a2a', 0.5);
      g.fillStyle = '#ffb04a'; g.beginPath(); g.moveTo(f[0] - 5 * S, f[1] + 2 * S); g.quadraticCurveTo(f[0] - 3 * S, f[1] - 8 * S * fl, f[0] + sin(t * 9 + i) * 2 * S, f[1] - 14 * S * fl); g.quadraticCurveTo(f[0] + 3 * S, f[1] - 6 * S * fl, f[0] + 5 * S, f[1] + 2 * S); g.fill();
      g.fillStyle = '#fff0b0'; ell(g, f[0], f[1] - 1 * S, 2 * S, 4 * S * fl); g.fill();
      for (var j = 0; j < 3; j++) { var q = (t * 0.7 + j / 3 + i * 0.29) % 1; glow(g, f[0] + sin(t * 3 + j * 2 + i) * 6 * S * q, f[1] - 10 * S - q * 40 * S, 2.5 * S, '#ffb060', (1 - q) * 0.9); }
    }
    // a pennant on the bastion
    var px = d.bx, py = d.bt - 12 * S;
    g.strokeStyle = '#18181c'; g.lineWidth = 1.5 * S; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - 34 * S); g.stroke();
    g.fillStyle = '#7a2a2a'; g.beginPath(); g.moveTo(px, py - 34 * S);
    g.quadraticCurveTo(px + 12 * S, py - 34 * S + sin(t * 4) * 3 * S, px + 26 * S, py - 29 * S + sin(t * 4 + 1) * 4 * S);
    g.quadraticCurveTo(px + 12 * S, py - 24 * S + sin(t * 4 + 0.5) * 3 * S, px, py - 22 * S); g.fill();
    // drizzle, and rings where it lands
    g.strokeStyle = 'rgba(190,200,215,0.28)'; g.lineWidth = 1 * u; g.beginPath();
    for (i = 0; i < 70; i++) { var sp = 0.7 + R() * 0.6, x = (R() * W * 1.2 + t * 40 * u * sp) % (W * 1.1) - W * 0.05, y = (R() * H + t * 520 * u * sp) % H; g.moveTo(x, y); g.lineTo(x - 3 * u, y - 14 * u * sp); }
    g.stroke();
    for (i = 0; i < 14; i++) {
      var q2 = (t * 1.3 + R()) % 1, rx = R() * W, ry = d.wb + (H - d.wb) * (0.05 + R() * 0.9), rr = (2 + q2 * 9) * u * (0.6 + (ry - d.wb) / (H - d.wb) * 1.8);
      g.strokeStyle = 'rgba(200,210,225,' + (0.35 * (1 - q2)) + ')'; ell(g, rx, ry, rr, rr * 0.25); g.stroke();
    }
    // low mist over the stones
    for (i = 0; i < 6; i++) { var mx = ((R() * W + t * (6 + i) * u) % (W + 200 * u)) - 100 * u; glowE(g, mx, d.wb + (H - d.wb) * (0.1 + R() * 0.5), 140 * u, 22 * u, '#8a90a0', 0.12); }
  }
};


/* ---------- MINE ---------- */
function shard(c, x, y, h, w, ang, light, mid, dark) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.fillStyle = dark; poly(c, [-w, 0, -w, -h * 0.75, 0, -h, w, -h * 0.75, w, 0]); c.fill();
  c.fillStyle = mid; poly(c, [0, 0, 0, -h, w, -h * 0.75, w, 0]); c.fill();
  c.fillStyle = light; poly(c, [-w, 0, -w, -h * 0.75, 0, -h, -w * 0.2, -h * 0.75, -w * 0.2, 0]); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(-w * 0.75, -h * 0.68, w * 0.18, h * 0.55);
  c.restore();
}
function cluster(c, R, x, y, s, flip) {
  var n = 4 + floor(R() * 3);
  for (var i = 0; i < n; i++) {
    var a = (i / (n - 1) - 0.5) * 1.4 + (R() - 0.5) * 0.3, h = s * (0.5 + R() * 0.6) * (1 - abs(a) * 0.4);
    shard(c, x + a * s * 0.3, y, h, s * 0.11, flip ? PI + a : a, '#b8fcff', '#4ee0f8', '#1a8ab0');
  }
}
BG.mine = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, j;
    vgrad(c, W, H, 0, H, [[0, '#0a0f18'], [1, '#161e2a']]);
    var cs = 46 * u, cols = ['#141c28', '#18212e', '#1c2634', '#111823', '#202a38'];
    var nx = Math.ceil(W / cs) + 1, ny = Math.ceil(H / cs) + 1, P = [];
    for (j = 0; j <= ny; j++) { P[j] = []; for (i = 0; i <= nx; i++) P[j][i] = [i * cs + (R() - 0.5) * cs * 0.7, j * cs + (R() - 0.5) * cs * 0.7]; }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var a = P[j][i], b = P[j][i + 1], cc = P[j + 1][i + 1], d = P[j + 1][i];
      c.fillStyle = cols[floor(R() * 5)]; poly(c, [a[0], a[1], b[0], b[1], cc[0], cc[1]]); c.fill();
      c.fillStyle = cols[floor(R() * 5)]; poly(c, [a[0], a[1], cc[0], cc[1], d[0], d[1]]); c.fill();
      c.strokeStyle = 'rgba(120,150,190,0.08)'; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
    var cx = W / 2, vy = H * 0.5, tw = min(W * 0.3, 150 * u), th = H * 0.28;
    c.fillStyle = rad(c, cx, vy, 0, tw * 1.3, [[0, '#000000'], [0.6, '#03050a'], [1, 'rgba(10,15,24,0)']]);
    ell(c, cx, vy, tw * 1.1, th * 0.75); c.fill();
    var fy = H * 0.58;
    c.fillStyle = lin(c, 0, fy, 0, H, [[0, 'rgba(30,26,30,0.6)'], [1, '#2a2420']]); c.beginPath(); c.moveTo(0, H); c.lineTo(0, fy + 40 * u); c.lineTo(cx - tw * 0.6, fy); c.lineTo(cx + tw * 0.6, fy); c.lineTo(W, fy + 40 * u); c.lineTo(W, H); c.fill();
    for (i = 0; i < W * (H - fy) / 120; i++) { c.fillStyle = R() < 0.5 ? 'rgba(0,0,0,0.3)' : 'rgba(150,140,130,0.15)'; c.fillRect(R() * W, fy + R() * (H - fy), 2 * u, 1.5 * u); }
    var rl = W * 0.2;
    for (i = 0; i < 14; i++) { var f = Math.pow(i / 14, 1.8), yy = fy + 4 * u + (H - fy) * f, hw = lerp(10 * u, rl * 1.3, f); c.fillStyle = '#3a2818'; c.fillRect(cx - hw, yy, hw * 2, (2 + 7 * f) * u); c.fillStyle = '#5a3e24'; c.fillRect(cx - hw, yy, hw * 2, (0.6 + 2 * f) * u); }
    c.strokeStyle = '#6a7080'; c.lineWidth = 2.5 * u;
    c.beginPath(); c.moveTo(cx - 7 * u, fy + 4 * u); c.lineTo(cx - rl, H); c.moveTo(cx + 7 * u, fy + 4 * u); c.lineTo(cx + rl, H); c.stroke();
    c.strokeStyle = '#a8b0c0'; c.lineWidth = 1 * u; c.stroke();
    function beam(x0, y0, x1, y1, w) { c.strokeStyle = '#3a2614'; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = '#6a4626'; c.lineWidth = w * 0.4; c.stroke(); }
    var px = tw * 1.05, ptop = vy - th * 0.55;
    beam(cx - px, fy + 6 * u, cx - px, ptop, 12 * u); beam(cx + px, fy + 6 * u, cx + px, ptop, 12 * u); beam(cx - px - 12 * u, ptop, cx + px + 12 * u, ptop, 13 * u);
    beam(cx - px, ptop + 30 * u, cx - px + 26 * u, ptop + 4 * u, 6 * u); beam(cx + px, ptop + 30 * u, cx + px - 26 * u, ptop + 4 * u, 6 * u);
    var big = 2.2;
    beam(W * 0.04, H, W * 0.04, H * 0.15, 12 * u * big); beam(W * 0.96, H, W * 0.96, H * 0.15, 12 * u * big); beam(0, H * 0.16, W, H * 0.16, 12 * u * big);
    c.fillStyle = '#0a0e16'; c.beginPath(); c.moveTo(0, 0);
    for (var x = 0; x <= W; x += 14 * u) c.lineTo(x, (R() < 0.3 ? 30 + R() * 50 : 8 + R() * 14) * u);
    c.lineTo(W, 0); c.fill();
    var mcx = cx + rl * 0.15, mcy = fy + (H - fy) * 0.45, mw = 54 * u;
    c.fillStyle = '#202630'; circ(c, mcx - mw * 0.32, mcy + 2 * u, 7 * u); c.fill(); circ(c, mcx + mw * 0.32, mcy + 2 * u, 7 * u); c.fill();
    c.fillStyle = '#6a7080'; circ(c, mcx - mw * 0.32, mcy + 2 * u, 2.5 * u); c.fill(); circ(c, mcx + mw * 0.32, mcy + 2 * u, 2.5 * u); c.fill();
    var cl = [];
    cluster(c, R, mcx, mcy - 26 * u, 34 * u, false); cl.push([mcx, mcy - 34 * u, 34 * u]);
    c.fillStyle = '#4a5260'; poly(c, [mcx - mw / 2, mcy - 26 * u, mcx + mw / 2, mcy - 26 * u, mcx + mw * 0.4, mcy, mcx - mw * 0.4, mcy]); c.fill();
    c.fillStyle = '#6a7484'; c.fillRect(mcx - mw / 2, mcy - 26 * u, mw, 3 * u);
    c.fillStyle = '#353b46'; c.fillRect(mcx - mw * 0.45, mcy - 14 * u, mw * 0.9, 2 * u);
    var spots = [[W * 0.1, H * 0.72, 60, 0], [W * 0.9, H * 0.6, 50, 0], [W * 0.3, H * 0.04, 40, 1], [W * 0.72, H * 0.05, 46, 1], [W * 0.86, H * 0.92, 56, 0], [W * 0.2, H * 0.4, 34, 0]];
    for (i = 0; i < spots.length; i++) {
      var s0 = spots[i]; glow(c, s0[0], s0[1] + (s0[3] ? 20 : -20) * u, s0[2] * 1.6 * u, '#3ad8ff', 0.35);
      cluster(c, R, s0[0], s0[1], s0[2] * u, !!s0[3]); cl.push([s0[0], s0[1] + (s0[3] ? 1 : -1) * s0[2] * 0.4 * u, s0[2] * u]);
    }
    vignette(c, W, H, 0.6);
    return { cl: cl, lan: [[cx - px * 0.55, ptop + 6 * u], [cx + px * 0.55, ptop + 6 * u], [W * 0.25, H * 0.16 + 12 * u], [W * 0.75, H * 0.16 + 12 * u]] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(44), i;
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.cl.length; i++) { var c0 = d.cl[i], p = 0.5 + 0.5 * sin(t * 1.8 + i * 1.3); glow(g, c0[0], c0[1], c0[2] * 1.5, '#2ac8ff', 0.18 + 0.2 * p); }
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#e8ffff';
    for (i = 0; i < 18; i++) { var cc = d.cl[i % d.cl.length], s = sin(t * 3 + i * 2.7); if (s > 0.5) { star4(g, cc[0] + (R() - 0.5) * cc[2] * 0.8, cc[1] + (R() - 0.5) * cc[2] * 0.6, 4 * u * (s - 0.5) * 2); g.fill(); } else { R(); R(); } }
    for (i = 0; i < d.lan.length; i++) {
      var l = d.lan[i], sw = sin(t * 1.3 + i) * 0.1, len = 16 * u, lx = l[0] + sin(sw) * len, ly = l[1] + cos(sw) * len, fl = 0.85 + 0.1 * sin(t * 13 + i * 3) + 0.05 * sin(t * 23 + i);
      g.globalCompositeOperation = 'lighter'; glow(g, lx, ly + 6 * u, 80 * u * fl, '#ff9a3a', 0.4 * fl); g.globalCompositeOperation = 'source-over';
      g.strokeStyle = '#222'; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(lx, ly); g.stroke();
      g.fillStyle = '#2a2a30'; g.fillRect(lx - 5 * u, ly, 10 * u, 2.5 * u); g.fillRect(lx - 4 * u, ly + 12 * u, 8 * u, 2.5 * u);
      g.fillStyle = '#ffcf6a'; g.fillRect(lx - 4 * u, ly + 2.5 * u, 8 * u, 9.5 * u);
      g.fillStyle = '#fff6d0'; ell(g, lx, ly + 7.5 * u, 1.8 * u * fl, 3 * u * fl); g.fill();
      g.strokeStyle = '#2a2a30'; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(lx - 4 * u, ly + 2 * u); g.lineTo(lx - 4 * u, ly + 12 * u); g.moveTo(lx + 4 * u, ly + 2 * u); g.lineTo(lx + 4 * u, ly + 12 * u); g.stroke();
    }
    for (i = 0; i < 28; i++) { var q = ((t * (0.04 + R() * 0.05) + R()) % 1), x = R() * W + sin(t * 0.8 + i) * 12 * u; glow(g, x, H * (1 - q), 4 * u, '#6af0ff', sin(q * PI) * 0.7); }
  }
};

/* ---------- RIFT ---------- */
BG.rift = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.72;
    vgrad(c, W, H, 0, hy, [[0, '#160204'], [0.35, '#4e0a0a'], [0.7, '#a82a10'], [1, '#ff8a3a']]);
    glowE(c, W / 2, hy, W * 0.8, H * 0.25, '#ffb050', 0.5);
    for (i = 0; i < 9; i++) puff(c, R() * W, H * (0.08 + R() * 0.3), (120 + R() * 140) * u, 'rgba(40,4,6,0.85)', 'rgba(110,20,12,0.6)', 1);
    var cracks = [];
    for (i = 0; i < 3; i++) {
      var sx = W * (0.15 + i * 0.35 + (R() - 0.5) * 0.1), p = jag(R, sx, -5, sx + (R() - 0.5) * W * 0.3, H * (0.3 + R() * 0.2), 8, 30 * u); cracks.push(p);
      for (var k = 0; k < 2; k++) { var j = 2 * (2 + floor(R() * 5)); cracks.push(jag(R, p[j], p[j + 1], p[j] + (R() - 0.5) * 100 * u, p[j + 1] + R() * 60 * u, 4, 14 * u)); }
    }
    for (i = 0; i < cracks.length; i++) { c.strokeStyle = 'rgba(255,90,40,0.25)'; c.lineWidth = 10 * u; strokePts(c, cracks[i]); c.strokeStyle = '#ffd0a0'; c.lineWidth = 1.6 * u; strokePts(c, cracks[i]); }
    c.fillStyle = '#2a0606'; c.beginPath(); c.moveTo(0, hy);
    for (var x = 0; x <= W; x += 10 * u) {
      var r = R(), h = r < 0.08 ? (50 + R() * 60) * u : (6 + R() * 18) * u;
      if (r < 0.08) { c.lineTo(x, hy - h * 0.2); c.lineTo(x + 3 * u, hy - h); c.lineTo(x + 8 * u, hy - h * 0.85); c.lineTo(x + 10 * u, hy - h * 0.15); }
      else c.lineTo(x, hy - h);
    }
    c.lineTo(W, hy); c.fill();
    vgrad(c, W, H, hy, H, [[0, '#1c0707'], [1, '#080202']]);
    var lava = [];
    for (i = 0; i < 7; i++) { var lx = R() * W, ly = hy + 10 * u + R() * (H - hy - 20 * u); lava.push(jag(R, lx, ly, lx + (R() - 0.5) * 200 * u, ly + (R() - 0.3) * 60 * u, 6, 20 * u)); }
    for (i = 0; i < lava.length; i++) { c.strokeStyle = 'rgba(255,80,20,0.35)'; c.lineWidth = 6 * u; strokePts(c, lava[i]); c.strokeStyle = '#ffa040'; c.lineWidth = 1.5 * u; strokePts(c, lava[i]); }
    var rocks = [];
    for (i = 0; i < 7; i++) {
      var pts = [], n = 7, rs = (12 + R() * 26) * u;
      for (k = 0; k < n; k++) { var a = k / n * TAU; pts.push(cos(a) * rs * (0.7 + R() * 0.4), sin(a) * rs * (a > 0 && a < PI ? 1.2 + R() * 0.6 : 0.5 + R() * 0.2)); }
      rocks.push({ x: W * (0.05 + R() * 0.9), y: H * (0.18 + R() * 0.45), p: pts, r: rs, ph: R() * TAU });
    }
    return { cracks: cracks, lava: lava, rocks: rocks, hy: hy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(66), i, p = 0.5 + 0.5 * sin(t * 2.1);
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,120,50,' + (0.25 * p).toFixed(3) + ')'; g.lineWidth = 6 * u; g.lineJoin = 'round';
    for (i = 0; i < d.cracks.length; i++) strokePts(g, d.cracks[i]);
    var p2 = 0.5 + 0.5 * sin(t * 1.4 + 1);
    g.strokeStyle = 'rgba(255,100,30,' + (0.3 * p2).toFixed(3) + ')'; g.lineWidth = 4 * u;
    for (i = 0; i < d.lava.length; i++) strokePts(g, d.lava[i]);
    g.globalCompositeOperation = 'source-over';
    for (i = 0; i < d.rocks.length; i++) {
      var r = d.rocks[i], x = r.x + sin(t * 0.3 + r.ph) * 6 * u, y = r.y + sin(t * 0.8 + r.ph) * 7 * u, P = r.p;
      g.save(); g.translate(x, y); g.rotate(sin(t * 0.4 + r.ph) * 0.06);
      g.fillStyle = '#2a0a0a'; g.beginPath(); g.moveTo(P[0], P[1]); for (var k = 2; k < P.length; k += 2) g.lineTo(P[k], P[k + 1]); g.closePath(); g.fill();
      g.fillStyle = '#b8401a'; g.beginPath(); g.moveTo(P[0], P[1]); for (k = 2; k < 8; k += 2) g.lineTo(P[k], P[k + 1]); g.lineTo(0, r.r * 0.2); g.closePath(); g.fill();
      g.fillStyle = '#ff8a3a'; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(P[2], P[3]); g.lineTo(P[4], P[5]); g.lineTo(P[4] * 0.6, P[5] * 0.5); g.closePath(); g.fill(); g.globalAlpha = 1;
      g.fillStyle = '#4a1210'; g.fillRect(-r.r * 0.5, -r.r * 0.45, r.r * 0.9, r.r * 0.12);
      g.fillStyle = '#3a0c0a'; for (k = 0; k < 3; k++) g.fillRect((k - 1) * r.r * 0.4, r.r * (1.4 + k * 0.3) + sin(t + k + i) * 3 * u, 3 * u, 3 * u);
      g.restore();
    }
    for (i = 0; i < 60; i++) {
      var q = ((t * (0.06 + R() * 0.08) + R()) % 1), ex = R() * W + sin(t * 1.5 + i) * 18 * u * q, ey = H * (1.02 - q * 1.05);
      g.globalAlpha = sin(q * PI) * (0.6 + 0.4 * sin(t * 9 + i)); g.fillStyle = i % 3 ? '#ff8a2a' : '#ffd060';
      var sz = (1 + (i % 3)) * u; g.fillRect(ex, ey, sz, sz);
    }
    g.globalAlpha = 1;
  }
};

/* ---------- VOID ---------- */
BG['void'] = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, m = min(W, H), i, cx = W / 2, cy = H * 0.45;
    c.fillStyle = '#020006'; c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, cx, cy, 0, max(W, H) * 0.7, [[0, '#2e0f52'], [0.45, '#12062a'], [1, '#020006']]); c.fillRect(0, 0, W, H);
    glow(c, W * 0.2, H * 0.2, m * 0.6, '#6a2aaa', 0.25); glow(c, W * 0.85, H * 0.6, m * 0.5, '#2a3aaa', 0.25); glow(c, W * 0.6, H * 0.12, m * 0.4, '#aa2a8a', 0.18);
    starsField(c, R, Math.round(W * H / 1600), W, H, 1.3 * u + 0.3, '#e8dcff');
    var by = H * 0.72, S = m / 400;
    glowE(c, cx, by, 170 * S, 40 * S, '#9a5aff', 0.6);
    c.fillStyle = '#120a22'; ell(c, cx, by + 10 * S, 160 * S, 38 * S); c.fill();
    c.fillStyle = '#24163e'; ell(c, cx, by, 160 * S, 34 * S); c.fill();
    c.strokeStyle = 'rgba(190,140,255,0.6)'; c.lineWidth = 1.5 * S; ell(c, cx, by, 120 * S, 24 * S); c.stroke(); ell(c, cx, by, 140 * S, 29 * S); c.stroke();
    for (i = 0; i < 24; i++) { var a = i / 24 * TAU; c.beginPath(); c.moveTo(cx + cos(a) * 120 * S, by + sin(a) * 24 * S); c.lineTo(cx + cos(a) * 140 * S, by + sin(a) * 29 * S); c.stroke(); }
    var sp = [[-0.55, 150, 18], [-0.35, 200, 20], [-0.15, 250, 22], [0, 290, 26], [0.15, 250, 22], [0.35, 200, 20], [0.55, 150, 18]];
    for (i = 0; i < sp.length; i++) shard(c, cx + sp[i][0] * 80 * S, by - 30 * S, sp[i][1] * S, sp[i][2] * S * 0.5, sp[i][0] * 0.5, '#e0c8ff', '#9a5aff', '#3a1a7a');
    c.fillStyle = '#140c24'; c.beginPath(); c.moveTo(cx - 40 * S, by - 20 * S); c.lineTo(cx - 40 * S, by - 130 * S); c.lineTo(cx, by - 175 * S); c.lineTo(cx + 40 * S, by - 130 * S); c.lineTo(cx + 40 * S, by - 20 * S); c.fill();
    c.strokeStyle = '#b48aff'; c.lineWidth = 2 * S; c.stroke();
    c.strokeStyle = 'rgba(180,140,255,0.5)'; c.lineWidth = 1.2 * S; c.beginPath(); c.moveTo(cx - 30 * S, by - 30 * S); c.lineTo(cx - 30 * S, by - 125 * S); c.lineTo(cx, by - 160 * S); c.lineTo(cx + 30 * S, by - 125 * S); c.lineTo(cx + 30 * S, by - 30 * S); c.stroke();
    c.fillStyle = '#1e1234'; c.fillRect(cx - 56 * S, by - 60 * S, 18 * S, 40 * S); c.fillRect(cx + 38 * S, by - 60 * S, 18 * S, 40 * S);
    c.fillStyle = '#2e1e4e'; c.fillRect(cx - 58 * S, by - 64 * S, 22 * S, 6 * S); c.fillRect(cx + 36 * S, by - 64 * S, 22 * S, 6 * S);
    c.fillStyle = '#2a1a48'; c.fillRect(cx - 42 * S, by - 48 * S, 84 * S, 12 * S); c.fillStyle = '#3a2a60'; c.fillRect(cx - 42 * S, by - 48 * S, 84 * S, 3 * S);
    for (i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#1a1030' : '#22163c'; c.fillRect(cx - (60 + i * 16) * S, by - (36 - i * 10) * S, (120 + i * 32) * S, 10 * S); c.fillStyle = 'rgba(190,140,255,0.4)'; c.fillRect(cx - (60 + i * 16) * S, by - (36 - i * 10) * S, (120 + i * 32) * S, 1.2 * S); }
    return { cx: cx, cy: cy, by: by, S: S };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, m = min(W, H), R = RNG(99), i, j, S = d.S;
    g.globalCompositeOperation = 'lighter';
    var sc = d.cx, scy = H * 0.32;
    for (var a = 0; a < 3; a++) {
      for (j = 4; j < 44; j++) {
        var f = j / 44, r = f * m * 0.75, an = a * TAU / 3 + f * 5.2 - t * 0.22;
        var x = sc + cos(an) * r, y = scy + sin(an) * r * 0.55, al = sin(f * PI) * 0.55;
        g.fillStyle = j % 2 ? 'rgba(190,120,255,' + al.toFixed(3) + ')' : 'rgba(110,190,255,' + al.toFixed(3) + ')';
        var sz = (1 + f * 3) * u; g.fillRect(x - sz / 2, y - sz / 2, sz, sz);
        if (j % 6 === 0) glow(g, x, y, 10 * u * (0.5 + f), '#a06aff', al * 0.6);
      }
    }
    var p = 0.6 + 0.4 * sin(t * 1.7);
    glow(g, d.cx, d.by - 120 * S, 120 * S * (0.9 + 0.1 * p), '#b06aff', 0.4 * p);
    glow(g, d.cx, d.by - 120 * S, 26 * S, '#ff6af0', 0.9);
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#ff9af8'; poly(g, [d.cx, d.by - 132 * S, d.cx + 8 * S, d.by - 120 * S, d.cx, d.by - 108 * S, d.cx - 8 * S, d.by - 120 * S]); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(d.cx - 3 * S, d.by - 126 * S, 2 * S, 5 * S);
    for (i = 0; i < 8; i++) {
      var oa = t * 0.4 + i * TAU / 8, ox = d.cx + cos(oa) * 150 * S, oy = d.by - 90 * S + sin(oa) * 30 * S + sin(t + i) * 6 * S;
      g.globalAlpha = 0.55 + 0.45 * sin(oa);
      shard(g, ox, oy, 16 * S, 3.5 * S, sin(t + i) * 0.4, '#e8d0ff', '#a06aff', '#4a2a8a');
    }
    g.globalAlpha = 1;
    for (i = 0; i < 30; i++) { var q = ((t * (0.04 + R() * 0.04) + R()) % 1); glow(g, R() * W + sin(t + i) * 10 * u, H * (1 - q), 4 * u, '#c08aff', sin(q * PI) * 0.8); }
    g.fillStyle = '#ffffff';
    for (i = 0; i < 20; i++) { var s2 = sin(t * 2 + i * 3.3); if (s2 > 0.3) { g.globalAlpha = s2; star4(g, R() * W, R() * H * 0.6, 3 * u * s2); g.fill(); } else { R(); R(); } }
    g.globalAlpha = 1;
  }
};

/* ---------- HUB ---------- */
BG.hub = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.62;
    vgrad(c, W, H, 0, hy, [[0, '#1c1d48'], [0.4, '#5a3a7a'], [0.75, '#d0607a'], [1, '#ffb070']]);
    glowE(c, W * 0.5, hy, W * 0.7, H * 0.18, '#ffb060', 0.7);
    starsField(c, R, Math.round(W * H / 9000), W, H * 0.2, 1 * u + 0.3);
    c.fillStyle = '#5a3a6a'; c.beginPath(); c.moveTo(0, hy);
    for (var x = 0; x <= W; x += 20 * u) c.lineTo(x, hy - (50 + 30 * sin(x / W * 5)) * u);
    c.lineTo(W, hy); c.fill();
    c.fillStyle = '#4a2f5a'; var kx = W * 0.72, ky = hy - 70 * u; c.fillRect(kx - 20 * u, ky - 30 * u, 40 * u, 30 * u); c.fillRect(kx - 26 * u, ky - 50 * u, 10 * u, 50 * u); c.fillRect(kx + 16 * u, ky - 46 * u, 10 * u, 46 * u); poly(c, [kx - 28 * u, ky - 50 * u, kx - 14 * u, ky - 50 * u, kx - 21 * u, ky - 64 * u]); c.fill(); poly(c, [kx + 14 * u, ky - 46 * u, kx + 28 * u, ky - 46 * u, kx + 21 * u, ky - 60 * u]); c.fill();
    var walls = ['#c9a27a', '#b88a6a', '#d8b88a', '#a89a8a', '#c8906a'], roofs = ['#7a3a2a', '#3a4a6a', '#5a3a4a', '#6a4a2a'], wins = [], chim = [];
    function house(x, base, w, h, k, big) {
      var wc = mix(walls[k % 5], '#5a3a7a', 0.35), rc = mix(roofs[k % 4], '#2a1a3a', 0.3);
      c.fillStyle = wc; c.fillRect(x, base - h, w, h);
      c.fillStyle = shade(wc, -0.2); c.fillRect(x + w * 0.75, base - h, w * 0.25, h);
      c.strokeStyle = '#3a2418'; c.lineWidth = 2.2 * u * (big ? 1.4 : 1);
      c.beginPath(); c.moveTo(x, base - h * 0.5); c.lineTo(x + w, base - h * 0.5); c.moveTo(x + w * 0.33, base - h); c.lineTo(x + w * 0.33, base - h * 0.5); c.moveTo(x + w * 0.66, base - h); c.lineTo(x + w * 0.66, base - h * 0.5);
      c.moveTo(x, base - h); c.lineTo(x + w * 0.33, base - h * 0.5); c.stroke();
      c.fillStyle = rc; poly(c, [x - w * 0.08, base - h, x + w * 1.08, base - h, x + w * 0.5, base - h - w * 0.55]); c.fill();
      c.fillStyle = shade(rc, 0.15); poly(c, [x - w * 0.08, base - h, x + w * 0.5, base - h, x + w * 0.5, base - h - w * 0.55]); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 1;
      for (var r = 1; r < 4; r++) { var yy = base - h - w * 0.55 * r / 4; c.beginPath(); c.moveTo(x + w * 0.5 - w * 0.58 * (1 - r / 4), yy); c.lineTo(x + w * 0.5 + w * 0.58 * (1 - r / 4), yy); c.stroke(); }
      if (R() < 0.6) { c.fillStyle = '#3a2a2a'; c.fillRect(x + w * 0.7, base - h - w * 0.45, w * 0.1, w * 0.3); chim.push([x + w * 0.75, base - h - w * 0.45]); }
      var ws = w * 0.16;
      for (var j = 0; j < 2; j++) { var wx = x + w * (0.2 + j * 0.45), wy = base - h * 0.85; c.fillStyle = '#ffcf6a'; c.fillRect(wx, wy, ws, ws * 1.2); c.fillStyle = '#3a2418'; c.fillRect(wx + ws * 0.45, wy, ws * 0.1, ws * 1.2); c.fillRect(wx, wy + ws * 0.55, ws, ws * 0.1); glow(c, wx + ws / 2, wy + ws * 0.6, ws * 2.2, '#ffb050', 0.35); wins.push([wx, wy, ws]); }
      c.fillStyle = '#ffcf6a'; c.fillRect(x + w * 0.12, base - h * 0.42, w * 0.3, h * 0.32); glow(c, x + w * 0.27, base - h * 0.28, w * 0.35, '#ffb050', 0.35);
      c.fillStyle = '#4a2a1a'; c.fillRect(x + w * 0.58, base - h * 0.4, w * 0.22, h * 0.4); c.fillStyle = '#e8b040'; c.fillRect(x + w * 0.74, base - h * 0.2, 2 * u, 2 * u);
      var aw = ['#c83a3a', '#3a8a5a', '#3a5ac8', '#c88a2a'][k % 4];
      for (var s = 0; s < 5; s++) { c.fillStyle = s % 2 ? '#f0e6d8' : aw; c.beginPath(); var ax = x + w * 0.05 + s * w * 0.09; c.moveTo(ax, base - h * 0.48); c.lineTo(ax + w * 0.09, base - h * 0.48); c.lineTo(ax + w * 0.1, base - h * 0.38); c.quadraticCurveTo(ax + w * 0.05, base - h * 0.34, ax, base - h * 0.38); c.fill(); }
      c.fillStyle = '#3a2418'; c.fillRect(x + w, base - h * 0.62, w * 0.12, 2 * u); c.fillStyle = mix('#e8c070', '#5a3a7a', 0.2); c.fillRect(x + w + w * 0.02, base - h * 0.6, w * 0.1, w * 0.08);
    }
    var hx = -20 * u, k = 0, base = hy + 6 * u;
    while (hx < W) { var hw = (70 + R() * 40) * u; house(hx, base, hw, (70 + R() * 50) * u, k++, false); hx += hw + 4 * u; }
    vgrad(c, W, H, base, H, [[0, '#5a4a62'], [1, '#7a6070']]);
    for (var y = base + 4 * u, row = 0; y < H + 10 * u; row++) {
      var f = (y - base) / (H - base), sh = (4 + 10 * f) * u, sw = sh * 2;
      for (x = (row % 2) * sw / 2 - sw; x < W + sw; x += sw) { c.fillStyle = R() < 0.5 ? '#6e5a6e' : '#655264'; ell(c, x, y, sw * 0.44, sh * 0.4); c.fill(); c.fillStyle = 'rgba(255,190,140,0.12)'; ell(c, x - sw * 0.06, y - sh * 0.1, sw * 0.3, sh * 0.22); c.fill(); }
      y += sh;
    }
    glowE(c, W / 2, base + 10 * u, W * 0.7, 40 * u, '#ffb060', 0.25);
    var nx = W * 0.22, ny = H * 0.86, bw = 56 * u, bh = 40 * u;
    c.fillStyle = '#3a2418'; c.fillRect(nx - bw / 2, ny - bh - 30 * u, 4 * u, bh + 30 * u); c.fillRect(nx + bw / 2 - 4 * u, ny - bh - 30 * u, 4 * u, bh + 30 * u);
    c.fillStyle = '#6a4428'; c.fillRect(nx - bw / 2 - 2 * u, ny - bh - 22 * u, bw + 4 * u, bh);
    c.fillStyle = '#8a5a34'; c.fillRect(nx - bw / 2 + 2 * u, ny - bh - 18 * u, bw - 4 * u, bh - 8 * u);
    c.fillStyle = '#5a2a1a'; poly(c, [nx - bw / 2 - 8 * u, ny - bh - 24 * u, nx + bw / 2 + 8 * u, ny - bh - 24 * u, nx, ny - bh - 38 * u]); c.fill();
    var pc = ['#f0e6c8', '#ffe8a0', '#e8d8c0', '#f8f0e0'];
    for (i = 0; i < 5; i++) { c.save(); c.translate(nx - bw / 2 + 9 * u + (i % 3) * 16 * u, ny - bh - 14 * u + floor(i / 3) * 14 * u); c.rotate((R() - 0.5) * 0.3); c.fillStyle = pc[i % 4]; c.fillRect(-5 * u, -4 * u, 11 * u, 12 * u); c.fillStyle = 'rgba(80,60,40,0.6)'; c.fillRect(-3 * u, -1 * u, 7 * u, 1 * u); c.fillRect(-3 * u, 2 * u, 6 * u, 1 * u); c.fillStyle = '#c83a3a'; circ(c, 0.5 * u, -3 * u, 1.2 * u); c.fill(); c.restore(); }
    c.fillStyle = '#5a3a22'; c.fillRect(W * 0.78, H * 0.84, 20 * u, 24 * u); c.fillStyle = '#7a5030'; c.fillRect(W * 0.78, H * 0.84, 20 * u, 3 * u); c.fillStyle = '#3a2418'; c.fillRect(W * 0.78, H * 0.84 + 10 * u, 20 * u, 2 * u);
    c.fillStyle = '#6a4428'; ell(c, W * 0.88, H * 0.87, 10 * u, 4 * u); c.fill(); c.fillRect(W * 0.88 - 10 * u, H * 0.87, 20 * u, 18 * u); c.fillStyle = '#3a2418'; c.fillRect(W * 0.88 - 10 * u, H * 0.87 + 5 * u, 20 * u, 1.5 * u); c.fillRect(W * 0.88 - 10 * u, H * 0.87 + 13 * u, 20 * u, 1.5 * u);
    vignette(c, W, H, 0.45);
    var strings = [[0, hy - 70 * u, W * 0.55, hy - 60 * u], [W * 0.45, hy - 80 * u, W, hy - 66 * u], [0, hy - 20 * u, W, hy - 30 * u]];
    return { strings: strings, chim: chim, wins: wins };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(17), i, j;
    for (i = 0; i < d.chim.length; i++) {
      var ch = d.chim[i];
      for (j = 0; j < 4; j++) { var q = ((t * 0.18 + j / 4 + i * 0.13) % 1); g.fillStyle = 'rgba(150,130,170,' + (0.35 * (1 - q)).toFixed(3) + ')'; circ(g, ch[0] + q * 20 * u + sin(t + j) * 3 * u, ch[1] - q * 50 * u, (3 + q * 9) * u); g.fill(); }
    }
    var lc = ['#ffcf6a', '#ff8a5a', '#ffe08a', '#ff6a8a'];
    for (i = 0; i < d.strings.length; i++) {
      var s = d.strings[i], sag = 30 * u + sin(t * 0.8 + i) * 2 * u, mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2 + sag;
      g.strokeStyle = '#2a1a1a'; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(s[0], s[1]); g.quadraticCurveTo(mx, my, s[2], s[3]); g.stroke();
      var n = max(4, Math.round((s[2] - s[0]) / (36 * u)));
      for (j = 1; j < n; j++) {
        var f = j / n, x = (1 - f) * (1 - f) * s[0] + 2 * f * (1 - f) * mx + f * f * s[2], y = (1 - f) * (1 - f) * s[1] + 2 * f * (1 - f) * my + f * f * s[3];
        var sw = sin(t * 1.6 + j + i) * 0.15, lx = x + sin(sw) * 6 * u, ly = y + 6 * u, fl = 0.85 + 0.15 * sin(t * 7 + j * 3 + i);
        var col = lc[(j + i) % 4];
        g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, 22 * u * fl, col, 0.45); g.globalCompositeOperation = 'source-over';
        g.strokeStyle = '#2a1a1a'; g.beginPath(); g.moveTo(x, y); g.lineTo(lx, ly - 4 * u); g.stroke();
        g.fillStyle = col; ell(g, lx, ly, 4 * u, 5 * u); g.fill();
        g.fillStyle = '#fff4d0'; ell(g, lx - 1 * u, ly - 1 * u, 1.5 * u, 2.5 * u); g.fill();
        g.fillStyle = '#3a2418'; g.fillRect(lx - 2.5 * u, ly - 6 * u, 5 * u, 1.5 * u); g.fillRect(lx - 2.5 * u, ly + 4.5 * u, 5 * u, 1.5 * u);
      }
    }
    for (i = 0; i < d.wins.length; i++) { var w = d.wins[i], fl2 = sin(t * 3 + i * 7.3) * sin(t * 1.1 + i); if (fl2 > 0.6) { g.fillStyle = 'rgba(255,240,180,0.35)'; g.fillRect(w[0], w[1], w[2], w[2] * 1.2); } }
    for (i = 0; i < 16; i++) { var x2 = R() * W + sin(t * 0.5 + i) * 20 * u, y2 = H * (0.55 + R() * 0.4) + cos(t * 0.7 + i) * 10 * u, a = sin(t * 2 + i * 1.7); if (a > 0) glow(g, x2, y2, 8 * u, '#ffd890', a * 0.6); }
  }
};

/* ---------- SWAMP ---------- */
BG.swamp = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.6;
    vgrad(c, W, H, 0, hy, [[0, '#0e1816'], [0.5, '#243630'], [1, '#4a5a48']]);
    glow(c, W * 0.7, H * 0.15, 120 * u, '#c8d8b0', 0.35); c.fillStyle = 'rgba(220,230,200,0.6)'; circ(c, W * 0.7, H * 0.15, 22 * u); c.fill();
    c.strokeStyle = '#2e3e36'; c.lineCap = 'round';
    for (i = 0; i < 8; i++) { var x = R() * W; deadTree(c, R, x, hy, (40 + R() * 40) * u, -PI / 2 + (R() - 0.5) * 0.3, 5 * u, 3); }
    c.fillStyle = lin(c, 0, hy - 40 * u, 0, hy + 10 * u, [[0, 'rgba(150,170,140,0)'], [1, 'rgba(150,170,140,0.35)']]); c.fillRect(0, hy - 40 * u, W, 50 * u);
    vgrad(c, W, H, hy, H, [[0, '#2a3a30'], [0.15, '#1a2820'], [1, '#08100c']]);
    c.save(); c.globalAlpha = 0.25; c.strokeStyle = '#3a4a40';
    for (i = 0; i < 6; i++) { x = R() * W; deadTree(c, R, x, hy, (30 + R() * 30) * u, PI / 2 + (R() - 0.5) * 0.3, 4 * u, 2); }
    c.restore();
    function mound(x, y, w) {
      c.fillStyle = '#141c12'; ell(c, x, y, w, w * 0.22); c.fill(); c.fillStyle = '#26321e'; ell(c, x - w * 0.1, y - w * 0.06, w * 0.8, w * 0.12); c.fill();
      for (var k = 0; k < 7; k++) { var rx = x + (R() - 0.5) * w * 1.4, rh = (20 + R() * 30) * u; c.strokeStyle = '#3a4a2a'; c.lineWidth = 1.5 * u; c.beginPath(); c.moveTo(rx, y); c.quadraticCurveTo(rx + 3 * u, y - rh * 0.5, rx + (R() - 0.3) * 8 * u, y - rh); c.stroke(); if (R() < 0.5) { c.fillStyle = '#5a3a22'; ell(c, rx + 1 * u, y - rh * 0.8, 2 * u, 5 * u); c.fill(); } }
    }
    mound(W * 0.12, H * 0.74, 60 * u); mound(W * 0.85, H * 0.68, 50 * u); mound(W * 0.6, H * 0.95, 70 * u);
    c.strokeStyle = '#0a100c'; c.lineCap = 'round';
    deadTree(c, R, W * 0.06, H * 0.78, 120 * u, -PI / 2 + 0.15, 16 * u, 4);
    deadTree(c, R, W * 0.95, H * 0.72, 110 * u, -PI / 2 - 0.2, 14 * u, 4);
    var pads = [];
    for (i = 0; i < 12; i++) {
      var px = R() * W, py = hy + 20 * u + R() * (H - hy - 30 * u), pr = (8 + R() * 10) * u * (0.6 + (py - hy) / (H - hy));
      c.fillStyle = '#2a5a32'; c.beginPath(); c.ellipse(px, py, pr, pr * 0.4, 0, 0.3, TAU - 0.1); c.lineTo(px, py); c.fill();
      c.fillStyle = '#3e7a44'; c.beginPath(); c.ellipse(px - pr * 0.1, py - pr * 0.05, pr * 0.7, pr * 0.25, 0, 0.3, TAU - 0.1); c.lineTo(px, py); c.fill();
      pads.push([px, py, pr, R() < 0.5 ? '#ff8ac8' : '#8affe8', R() < 0.55]);
    }
    return { pads: pads, hy: hy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(55), i;
    for (i = 0; i < 5; i++) {
      var fw = W * (0.7 + R() * 0.6), span = W + fw, fx = ((R() * span + t * (4 + R() * 6) * u * (i % 2 ? 1 : -1)) % span + span) % span - fw / 2, fy = H * (0.5 + R() * 0.45);
      glowE(g, fx, fy, fw / 2, (20 + R() * 20) * u, '#b8ccb0', 0.18);
    }
    for (i = 0; i < d.pads.length; i++) {
      var p = d.pads[i]; if (!p[4]) continue;
      var pul = 0.6 + 0.4 * sin(t * 1.8 + i * 1.7), x = p[0] - p[2] * 0.1, y = p[1] - p[2] * 0.15, r = p[2] * 0.45;
      g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 5 * pul, p[3], 0.45 * pul); g.globalCompositeOperation = 'source-over';
      g.fillStyle = p[3];
      for (var k = 0; k < 6; k++) { var a = k / 6 * TAU + 0.3; ell(g, x + cos(a) * r * 0.5, y + sin(a) * r * 0.22 - r * 0.25, r * 0.45, r * 0.22, a); g.fill(); }
      g.fillStyle = '#ffffff'; ell(g, x, y - r * 0.3, r * 0.3, r * 0.2); g.fill();
      var rq = ((t * 0.4 + i * 0.3) % 1); g.strokeStyle = 'rgba(180,255,220,' + (0.35 * (1 - rq)).toFixed(3) + ')'; g.lineWidth = 1 * u; ell(g, p[0], p[1], p[2] * (1 + rq * 1.5), p[2] * 0.4 * (1 + rq * 1.5)); g.stroke();
    }
    for (i = 0; i < 5; i++) {
      var wx = R() * W + sin(t * 0.4 + i * 2) * 50 * u, wy = H * (0.45 + R() * 0.35) + sin(t * 1.1 + i) * 14 * u, wp = 0.7 + 0.3 * sin(t * 5 + i);
      g.globalCompositeOperation = 'lighter';
      glow(g, wx, wy, 24 * u * wp, '#6affd8', 0.5); glow(g, wx - sin(t * 0.4 + i * 2) * 6 * u, wy + 6 * u, 10 * u, '#6affd8', 0.3);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#e8fff8'; circ(g, wx, wy, 2.2 * u); g.fill();
    }
    for (i = 0; i < 6; i++) { var bq = ((t * 0.5 + R()) % 1), bx = R() * W, by = d.hy + 20 * u + R() * (H - d.hy - 30 * u); if (bq < 0.3) { g.strokeStyle = 'rgba(160,200,150,0.5)'; g.lineWidth = 1 * u; circ(g, bx, by, (1 + bq * 8) * u); g.stroke(); } }
  }
};

/* ---------- TOWER ---------- */
function towerPillar(c, u, py, ry, x, h, broken) {
  var pw = 22 * u, b = py - ry * 0.3;
  c.fillStyle = '#5a4058'; c.fillRect(x - pw * 0.7, b - 8 * u, pw * 1.4, 10 * u);
  c.fillStyle = lin(c, x - pw / 2, 0, x + pw / 2, 0, [[0, '#6a5068'], [0.6, '#b89aa8'], [1, '#ffb890']]);
  c.beginPath(); c.moveTo(x - pw / 2, b - 8 * u); c.lineTo(x - pw / 2, b - h);
  if (broken) { c.lineTo(x - pw * 0.2, b - h - 10 * u); c.lineTo(x, b - h + 4 * u); c.lineTo(x + pw * 0.25, b - h - 16 * u); c.lineTo(x + pw / 2, b - h - 6 * u); }
  else { c.lineTo(x + pw / 2, b - h); }
  c.lineTo(x + pw / 2, b - 8 * u); c.fill();
  c.strokeStyle = 'rgba(60,30,60,0.35)'; c.lineWidth = 1.2 * u;
  for (var k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * pw * 0.25, b - 8 * u); c.lineTo(x + k * pw * 0.25, b - h); c.stroke(); }
  if (!broken) { c.fillStyle = '#c8a8b0'; c.fillRect(x - pw * 0.7, b - h - 8 * u, pw * 1.4, 8 * u); }
}
BG.tower = {
  st: function (c, W, H, R) {
    var u = min(W, H) / 400, i, hy = H * 0.6;
    vgrad(c, W, H, 0, hy + 20 * u, [[0, '#1c1848'], [0.3, '#5a3488'], [0.6, '#d0607e'], [0.85, '#ffa860'], [1, '#ffe0a0']]);
    starsField(c, R, Math.round(W * H / 8000), W, H * 0.2, 1 * u + 0.3);
    glow(c, W * 0.5, hy - 18 * u, 260 * u, '#ffc070', 0.8);
    c.fillStyle = '#fff2c8'; circ(c, W * 0.5, hy - 18 * u, 40 * u); c.fill();
    c.fillStyle = '#6a3a7a'; for (i = 0; i < 3; i++) { var ix = W * (0.12 + i * 0.4), iy = hy - (20 + R() * 40) * u, iw = (40 + R() * 30) * u; poly(c, [ix - iw / 2, iy, ix + iw / 2, iy, ix + iw * 0.1, iy + iw * 0.7]); c.fill(); c.fillRect(ix - 2 * u, iy - iw * 0.3, 5 * u, iw * 0.3); }
    cloudBank(c, R, W, hy + 10 * u, u, [['#c87898', '#ffc0a8'], ['#a85a8a', '#f0a0a8'], ['#7a4a8a', '#c07ea0'], ['#5a3a7a', '#8a5a90']], 4);
    c.fillStyle = '#4a3a6a'; c.fillRect(0, hy + 110 * u, W, H);
    cloudBank(c, R, W, hy + 120 * u, u, [['#5a3a7a', '#7a5090'], ['#4a3270', '#6a4888']], 2);
    var cx = W / 2, py = H * 0.86, rx = W * 0.62, ry = min(H * 0.12, rx * 0.3);
    c.fillStyle = '#3a2a40'; ell(c, cx, py + 22 * u, rx, ry); c.fill(); c.fillRect(cx - rx, py, rx * 2, 22 * u);
    c.fillStyle = '#2a1e30'; for (i = -8; i <= 8; i++) c.fillRect(cx + i * rx / 8, py + 4 * u, 1.5 * u, 22 * u);
    c.fillStyle = lin(c, 0, py - ry, 0, py + ry, [[0, '#b89aa0'], [1, '#8a7080']]); ell(c, cx, py, rx, ry); c.fill();
    c.strokeStyle = 'rgba(60,40,60,0.35)'; c.lineWidth = 1;
    for (i = 1; i < 5; i++) { ell(c, cx, py, rx * i / 5, ry * i / 5); c.stroke(); }
    for (i = 0; i < 16; i++) { var a = i / 16 * TAU; c.beginPath(); c.moveTo(cx + cos(a) * rx * 0.2, py + sin(a) * ry * 0.2); c.lineTo(cx + cos(a) * rx, py + sin(a) * ry); c.stroke(); }
    c.fillStyle = 'rgba(255,200,140,0.25)'; ell(c, cx + rx * 0.2, py - ry * 0.3, rx * 0.6, ry * 0.4); c.fill();
    return { cx: cx, py: py, rx: rx, ry: ry, hy: hy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(88), i;
    for (i = 0; i < 5; i++) {
      var w = (70 + R() * 70) * u, span = W + w * 2, x = ((R() * span + t * (6 + R() * 8) * u) % span) - w, y = d.hy + 25 * u + R() * max(0, min(80 * u, d.py - d.ry - d.hy - 45 * u));
      puff(g, x, y, w, 'rgba(170,90,140,0.4)', 'rgba(255,190,170,0.4)', 1);
    }
    var mn = min(W, H);
    towerPillar(g, u, d.py, d.ry, d.cx - d.rx * 0.78, H * 0.32, true); towerPillar(g, u, d.py, d.ry, d.cx + d.rx * 0.78, H * 0.26, false);
    towerPillar(g, u, d.py, d.ry, d.cx - d.rx * 0.45, H * 0.18, true);
    var p = 0.6 + 0.4 * sin(t * 2);
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,210,140,' + (0.35 * p).toFixed(3) + ')'; g.lineWidth = 2 * u;
    ell(g, d.cx, d.py, d.rx * 0.42, d.ry * 0.42); g.stroke(); ell(g, d.cx, d.py, d.rx * 0.32, d.ry * 0.32); g.stroke();
    g.beginPath();
    for (i = 0; i < 12; i++) { var a = i / 12 * TAU + t * 0.3; g.moveTo(d.cx + cos(a) * d.rx * 0.32, d.py + sin(a) * d.ry * 0.32); g.lineTo(d.cx + cos(a + 0.2) * d.rx * 0.42, d.py + sin(a + 0.2) * d.ry * 0.42); }
    g.stroke();
    glowE(g, d.cx, d.py, d.rx * 0.5, d.ry * 0.5, '#ffb060', 0.25 * p);
    g.globalCompositeOperation = 'source-over';
    g.lineCap = 'round';
    for (i = 0; i < 16; i++) {
      var sp = (250 + R() * 300) * u, len = (60 + R() * 120) * u, yy = R() * H * 0.85, span2 = W + len * 2, xx = ((R() * span2 + t * sp) % span2) - len;
      g.strokeStyle = 'rgba(255,255,255,' + (0.12 + R() * 0.2).toFixed(3) + ')'; g.lineWidth = (0.8 + R()) * u;
      g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + len / 2, yy - 4 * u * sin(t + i), xx + len, yy); g.stroke();
    }
    for (i = 0; i < 12; i++) {
      var q = ((t * (0.15 + R() * 0.1) + R()) % 1), lx = q * W * 1.2 - W * 0.1, ly = R() * H * 0.8 + sin(t * 3 + i) * 15 * u;
      g.save(); g.translate(lx, ly); g.rotate(t * 5 + i); g.fillStyle = i % 2 ? '#ffd0a0' : '#ffa0b0'; ell(g, 0, 0, 3 * u, 1.5 * u); g.fill(); g.restore();
    }
  }
};

/* ==== KESSEL REACH BEGIN ==== */
/* ========================================================= KESSEL REACH
   Backgrounds for the canal city: title, room, docks, office, pit, clinic,
   wall, seam, market, basin, rooftop.  Palette: fog greys, sodium-lamp amber,
   canal teal, and the cold cyan-white of seam light. */
var KLAMP = '#ffb45a', KSEAM = '#bff4ff', KFOG = '#8c9bb0';

/* Per-frame glows: exact-size cached sprites drawn 1:1 on device pixels.
   Upscaled sprites and gradient fills are slow on software canvases; pixel-aligned blits are not. */
var GXS = {}, nGXS = 0;
function snapPx(v, d) { return Math.round(v * d) / d; }
function glowEF(g, x, y, rx, ry, col, a) {
  if (!(a > 0) || !(rx > 0) || !(ry > 0)) return;
  var d = dprOf(g), qx = max(2, Math.round(rx * d / 3) * 3), qy = max(2, Math.round(ry * d / 3) * 3), key = col + qx + 'x' + qy, s = GXS[key];
  if (!s) {
    if (++nGXS > 240) { GXS = {}; nGXS = 0; }
    s = mk(qx * 2, qy * 2); var c = s.getContext('2d'); c.translate(qx, qy); c.scale(1, qy / qx);
    var gr = c.createRadialGradient(0, 0, 0, 0, 0, qx);
    gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(0.18, rgba(col, 0.62)); gr.addColorStop(0.45, rgba(col, 0.2)); gr.addColorStop(1, rgba(col, 0));
    c.fillStyle = gr; c.fillRect(-qx, -qx, qx * 2, qx * 2); GXS[key] = s;
  }
  var ga = g.globalAlpha; g.globalAlpha = ga * (a > 1 ? 1 : a);
  g.drawImage(s, snapPx(x - qx / d, d), snapPx(y - qy / d, d), qx * 2 / d, qy * 2 / d);
  g.globalAlpha = ga;
}
function glowF(g, x, y, r, col, a) { glowEF(g, x, y, r, r, col, a); }
/* pre-rendered horizontally-wrapping fog band (st) + scrolling blit (dyn) */
function fogMake(W, y0, y1, n, col, a, seed, u, dpr) {
  var h = max(1, y1 - y0), cv = mk(W * dpr, h * dpr), c = cv.getContext('2d'), R = RNG(seed);
  c.scale(dpr, dpr);
  for (var i = 0; i < n; i++) {
    var rx = (120 + R() * 160) * u, ry = min(h * 0.45, (14 + R() * 26) * u), x = R() * W, y = ry + R() * max(0, h - ry * 2), al = a * (0.6 + 0.4 * R());
    for (var k = -1; k <= 1; k++) glowE(c, x + k * W, y, rx, ry, col, al);
  }
  return { cv: cv, y0: y0, h: h, d: dpr };
}
function fogDraw(g, F, W, t, sp) {
  if (!F) return;
  var o = ((t * sp) % W + W) % W; o = Math.round(o * F.d) / F.d;
  var y = Math.round(F.y0 * F.d) / F.d;
  var w = F.cv.width / F.d, h = F.cv.height / F.d;
  g.drawImage(F.cv, -o, y, w, h); g.drawImage(F.cv, W - o, y, w, h);
}
/* Registry tower: austere stepped stone shaft, slit windows, a pale lamp-face, needle spire. */
function regTower(c, R, x, base, h, w, body, lit, winCol, winA) {
  var tiers = [[1, 0.44], [0.8, 0.28], [0.62, 0.14]], y = base, i, k, yy;
  for (i = 0; i < 3; i++) {
    var tw = w * tiers[i][0], th = h * tiers[i][1];
    c.fillStyle = body; c.fillRect(x - tw / 2, y - th, tw, th);
    c.fillStyle = lit; c.fillRect(x + tw * 0.16, y - th, tw * 0.3, th);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x - tw / 2, y - th, tw * 0.12, th);
    c.fillStyle = lit; c.fillRect(x - tw / 2 - w * 0.05, y - th - w * 0.035, tw + w * 0.1, w * 0.035);
    if (winA > 0) {
      for (yy = y - th + w * 0.12; yy < y - w * 0.14; yy += w * 0.17)
        for (k = -2; k <= 2; k++) if (abs(k) * 0.2 < tiers[i][0] * 0.5 && R() < 0.4) {
          c.fillStyle = rgba(winCol, winA * (0.45 + R() * 0.55)); c.fillRect(x + k * tw * 0.19 - w * 0.022, yy, w * 0.044, w * 0.09);
        }
    }
    y -= th + w * 0.035;
  }
  var dw = w * 0.5, dh = w * 0.56;
  c.fillStyle = body; c.fillRect(x - dw / 2, y - dh, dw, dh);
  c.fillStyle = lit; c.fillRect(x + dw * 0.18, y - dh, dw * 0.28, dh);
  var fy = y - dh * 0.5, fr = dw * 0.3;
  c.fillStyle = lit; c.fillRect(x - dw * 0.62, y - dh - w * 0.04, dw * 1.24, w * 0.04);
  c.fillStyle = body; poly(c, [x - dw * 0.5, y - dh - w * 0.04, x + dw * 0.5, y - dh - w * 0.04, x, y - dh - h * 0.14]); c.fill();
  c.fillStyle = lit; poly(c, [x, y - dh - h * 0.14, x + dw * 0.5, y - dh - w * 0.04, x + dw * 0.08, y - dh - w * 0.04]); c.fill();
  c.fillRect(x - max(0.5, w * 0.01), y - dh - h * 0.2, max(1, w * 0.02), h * 0.07);
  return { x: x, fy: fy, fr: fr, top: y - dh - h * 0.2 };
}
function towerFace(c, x, y, r, col, a) {
  glow(c, x, y, r * 6, col, 0.35 * a);
  c.fillStyle = rgba(col, 0.9 * a); circ(c, x, y, r); c.fill();
  c.strokeStyle = rgba('#3a3a44', 0.8 * a); c.lineWidth = max(0.6, r * 0.14);
  c.beginPath(); c.moveTo(x - r * 0.62, y); c.quadraticCurveTo(x, y - r * 0.5, x + r * 0.62, y); c.quadraticCurveTo(x, y + r * 0.5, x - r * 0.62, y); c.stroke();
  c.fillStyle = rgba('#3a3a44', 0.85 * a); circ(c, x, y, r * 0.2); c.fill();
}
/* flat tenement front: returns nothing, pushes lit windows into out */
function tenement(c, R, x, base, w, h, wall, roof, litCol, litP, u, out, dark) {
  var i, j;
  c.fillStyle = wall; c.fillRect(x, base - h, w, h);
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(x + w * 0.84, base - h, w * 0.16, h);
  var rt = R(), rh = w * 0.32;
  c.fillStyle = roof;
  if (rt < 0.4) poly(c, [x - w * 0.04, base - h, x + w * 1.04, base - h, x + w * 0.5, base - h - rh]);
  else if (rt < 0.75) poly(c, [x - w * 0.03, base - h, x + w * 1.03, base - h, x + w * 0.88, base - h - rh * 0.6, x + w * 0.12, base - h - rh * 0.6]);
  else { c.beginPath(); c.rect(x - w * 0.02, base - h - 3 * u, w * 1.04, 3 * u); }
  c.fill();
  if (R() < 0.75) { var cx = x + w * (0.15 + R() * 0.6); c.fillStyle = roof; c.fillRect(cx, base - h - rh * 0.75, w * 0.09 + 2 * u, rh * 0.75); c.fillRect(cx - 1 * u, base - h - rh * 0.78, w * 0.09 + 4 * u, 2 * u); }
  var nc = max(1, Math.round(w / (13 * u))), nr = max(1, floor((h - 10 * u) / (17 * u))), ws = min(w / nc * 0.42, 6 * u);
  for (j = 0; j < nr; j++) for (i = 0; i < nc; i++) {
    var wx = x + (i + 0.5) * w / nc - ws / 2, wy = base - h + 7 * u + j * 17 * u;
    if (R() < litP) { c.fillStyle = litCol; c.fillRect(wx, wy, ws, ws * 1.5); if (out) out.push([wx + ws / 2, wy + ws * 0.75, ws]); }
    else { c.fillStyle = dark || 'rgba(0,0,0,0.28)'; c.fillRect(wx, wy, ws, ws * 1.5); }
  }
}
/* rippling reflection column on water: x, water line yw, length L */
function ripple(g, x, yw, L, w, col, a, t, u, ph) {
  var n = 7;
  for (var k = 0; k < n; k++) {
    var f = k / n, yy = yw + f * L, ww = w * (0.6 + 0.5 * sin(t * 2.1 + k * 1.7 + ph)) * (1 - f * 0.4);
    g.fillStyle = rgba(col, a * (1 - f) * (0.55 + 0.45 * sin(t * 3.3 + k * 2.3 + ph)));
    g.fillRect(x - ww / 2 + sin(t * 1.3 + k + ph) * 2 * u, yy, ww, max(1, L / n * 0.45));
  }
}
function flame(g, x, y, h, w, t, ph) {
  var fx = x + sin(t * 9 + ph) * w * 0.25;
  g.fillStyle = '#ff9a3a'; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w, y - h * 0.6, fx, y - h); g.quadraticCurveTo(x + w, y - h * 0.6, x + w, y); g.quadraticCurveTo(x, y + w * 0.6, x - w, y); g.fill();
  g.fillStyle = '#fff2c0'; ell(g, x + (fx - x) * 0.3, y - h * 0.3, w * 0.45, h * 0.3); g.fill();
}

/* ---------- TITLE: Kessel Reach at night, above a canal ---------- */
BG.title = {
  st: function (c, W, H, R, dpr) {
    dpr = dpr || 1; var u = min(W, H) / 400, port = H > W, hy = H * (port ? 0.46 : 0.56), i, s;
    vgrad(c, W, H, 0, hy, [[0, '#05070f'], [0.5, '#0d1422'], [1, '#253042']]);
    starsField(c, R, Math.round(W * H / 16000), W, hy * 0.55, 0.7 * u + 0.3, '#c8d4e8');
    glowE(c, W * 0.5, hy, W * 0.9, H * 0.1, '#d89a5a', 0.22);
    /* far skyline */
    var x = -10 * u;
    while (x < W) { var bw = (14 + R() * 26) * u, bh = (8 + R() * 30) * u; c.fillStyle = '#1b2332'; c.fillRect(x, hy - bh, bw, bh + 1); if (R() < 0.3) c.fillRect(x + bw * 0.4, hy - bh - 10 * u, 2 * u, 10 * u); c.fillStyle = 'rgba(255,190,110,0.5)'; for (var k = 0; k < 3; k++) if (R() < 0.5) c.fillRect(x + R() * bw, hy - bh * R(), 1.4 * u, 1.6 * u); x += bw; }
    vgrad(c, W, H, hy - 40 * u, hy + 2, [[0, 'rgba(60,72,92,0)'], [1, 'rgba(60,72,92,0.55)']]);
    /* the Registry tower */
    var tx = W * (port ? 0.62 : 0.6), th = (hy - H * 0.06) / 1.25, tw = min(th * (port ? 0.17 : 0.2), 56 * u);
    glow(c, tx, hy - th * 0.6, th * 0.8, '#4a5a7a', 0.25);
    var T = regTower(c, R, tx, hy + 2, th, tw, '#141a26', '#2a3446', '#ffd890', 0.55);
    towerFace(c, T.x, T.fy, T.fr, '#f4ecd0', 1);
    /* canal in perspective */
    var vx = W * 0.47, wf = 6 * u, wn = W * (port ? 0.36 : 0.24), Hb = 0.62;
    function Y(s) { return hy + (H - hy) * s; }
    function XL(s) { return vx - wf - (wn - wf) * s; }
    function XR(s) { return vx + wf + (wn - wf) * s; }
    c.fillStyle = lin(c, 0, hy, 0, H, [[0, '#2a3446'], [0.15, '#121c2a'], [1, '#070c14']]);
    poly(c, [XL(0), hy, XR(0), hy, XR(1.2), Y(1.2), XL(1.2), Y(1.2)]); c.fill();
    c.fillStyle = 'rgba(150,175,210,0.07)'; for (i = 0; i < 60; i++) { s = Math.pow(R(), 1.6); var wy0 = Y(s), wx0 = lerp(XL(s), XR(s), R()); c.fillRect(wx0, wy0, (4 + R() * 16) * u * (0.2 + s), max(0.6, s * 1.4 * u)); }
    /* city mass beyond the banks */
    c.fillStyle = '#0c111b'; poly(c, [0, hy, XL(0), hy, XL(1.2), Y(1.2), 0, Y(1.2)]); c.fill(); poly(c, [W, hy, XR(0), hy, XR(1.2), Y(1.2), W, Y(1.2)]); c.fill();
    var lamps = [], wins = [], street = null;
    for (var side = -1; side <= 1; side += 2) {
      var X = side < 0 ? XL : XR;
      /* outer roofs: rows of gables with chimneys beyond the canal-side row */
      for (s = 0.05; s < 1.15; s += 0.07 + s * 0.12) {
        var yy = Y(s) - (H - hy) * s * Hb, xo = X(s) + side * (H - hy) * s * 0.55, sz = (H - hy) * s;
        for (k = 0; k < 4; k++) {
          var rx = xo + side * k * sz * 0.5, rw = sz * 0.45, rh = sz * 0.16;
          if ((side < 0 && rx < -rw) || (side > 0 && rx > W + rw)) break;
          c.fillStyle = mix('#151c2a', '#0a0e16', min(1, s)); poly(c, [rx - rw / 2, yy + sz * 0.1, rx + rw / 2, yy + sz * 0.1, rx + rw * 0.3, yy - rh, rx - rw * 0.3, yy - rh]); c.fill();
          c.fillStyle = 'rgba(140,160,190,0.08)'; poly(c, [rx - rw * 0.3, yy - rh, rx + rw * 0.3, yy - rh, rx + rw * 0.35, yy - rh * 0.6, rx - rw * 0.35, yy - rh * 0.6]); c.fill();
          if (R() < 0.5) { c.fillStyle = '#0a0e16'; c.fillRect(rx + rw * 0.1, yy - rh * 1.6, sz * 0.03, rh * 0.8); }
          if (R() < 0.35) { c.fillStyle = 'rgba(255,190,110,0.8)'; c.fillRect(rx - rw * 0.1, yy - rh * 0.3, sz * 0.025, sz * 0.03); }
        }
      }
      /* canal-side facades from far to near */
      var s0 = 0.03;
      while (s0 < 1.15) {
        var s1 = s0 + 0.05 + s0 * (0.18 + R() * 0.2), hb = Hb * (0.8 + R() * 0.25);
        var xa = X(s0), xb = X(s1), ya = Y(s0), yb = Y(s1), ha = (H - hy) * s0 * hb, hbb = (H - hy) * s1 * hb;
        var wall = mix(['#2a2f3c', '#30303a', '#2c3440', '#363038'][floor(R() * 4)], '#0a0e16', 0.25 + 0.4 * (1 - s0));
        c.fillStyle = wall; poly(c, [xa, ya, xb, yb, xb, yb - hbb, xa, ya - ha]); c.fill();
        /* roof surface going away from the canal */
        var ro = side * (H - hy) * 0.5;
        c.fillStyle = mix('#1d2433', '#0a0e16', 0.3 * (1 - s0)); poly(c, [xa, ya - ha, xb, yb - hbb, xb + ro * s1, yb - hbb - (H - hy) * s1 * 0.06, xa + ro * s0, ya - ha - (H - hy) * s0 * 0.06]); c.fill();
        c.strokeStyle = 'rgba(160,180,210,0.12)'; c.lineWidth = max(0.5, s0 * 2 * u); c.beginPath(); c.moveTo(xa, ya - ha); c.lineTo(xb, yb - hbb); c.stroke();
        c.strokeStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.moveTo(xa + ro * s0 * 0.5, ya - ha - (H - hy) * s0 * 0.03); c.lineTo(xb + ro * s1 * 0.5, yb - hbb - (H - hy) * s1 * 0.03); c.stroke();
        if (R() < 0.7) { var cf = 0.3 + R() * 0.4, cs = lerp(s0, s1, cf), cxp = X(cs) + ro * cs * (0.3 + R() * 0.4), cyp = Y(cs) - (H - hy) * cs * (hb + 0.05); c.fillStyle = '#0d121b'; c.fillRect(cxp - (H - hy) * cs * 0.02, cyp - (H - hy) * cs * 0.06, (H - hy) * cs * 0.04, (H - hy) * cs * 0.07); }
        /* windows on the facade */
        var nx = max(1, Math.round((s1 - s0) * 14)), ny = max(2, Math.round(hb * 5));
        for (var a = 0; a < nx; a++) for (var b = 0; b < ny; b++) {
          var fa = (a + 0.5) / nx, fb = (b + 0.6) / (ny + 0.4), sx = lerp(s0, s1, fa), px = X(sx), py = Y(sx) - (H - hy) * sx * hb * fb, ws = (H - hy) * sx * 0.024;
          if (R() < 0.3) { c.fillStyle = R() < 0.85 ? '#ffc874' : '#ffe6b0'; c.fillRect(px - ws * 0.35, py - ws, ws * 0.7, ws * 1.2); if (R() < 0.3) wins.push([px, py, ws]); }
          else if (R() < 0.5) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(px - ws * 0.35, py - ws, ws * 0.7, ws * 1.2); }
        }
        /* embankment */
        c.fillStyle = '#1a1f28'; poly(c, [xa, ya, xb, yb, xb - side * (H - hy) * s1 * 0.02, yb + (H - hy) * s1 * 0.03, xa - side * (H - hy) * s0 * 0.02, ya + (H - hy) * s0 * 0.03]); c.fill();
        if (side < 0 && !street && s0 > 0.3) street = [xb + (xa - xb) * 0.5 - (H - hy) * s1 * 0.1, lerp(ya, yb, 0.5) - (H - hy) * s1 * 0.05];
        if (R() < 0.6) { var lx = xb - side * 2 * u, ly = yb - (H - hy) * s1 * 0.11; c.fillStyle = '#0a0d14'; c.fillRect(lx - 0.5 * s1 * u - 0.4, ly, s1 * u + 0.8, (H - hy) * s1 * 0.11); lamps.push([lx, ly, s1, yb]); glow(c, lx, ly, (H - hy) * s1 * 0.1, KLAMP, 0.5); c.fillStyle = '#ffe2a8'; circ(c, lx, ly, max(0.8, s1 * 2.4 * u)); c.fill(); }
        s0 = s1;
      }
    }
    /* bridges */
    var bridges = port ? [0.07, 0.17, 0.36] : [0.08, 0.2, 0.42];
    for (i = 0; i < bridges.length; i++) {
      s = bridges[i]; var by = Y(s), sz2 = (H - hy) * s, xl = X2(XL, s) - sz2 * 0.1, xr = X2(XR, s) + sz2 * 0.1, dy = by - sz2 * 0.2, dt = sz2 * 0.05;
      c.fillStyle = '#1c222e'; c.beginPath(); c.moveTo(xl, by + 2); c.lineTo(xl, dy); c.lineTo(xr, dy); c.lineTo(xr, by + 2);
      var ac = (xl + xr) / 2, aw = (xr - xl) * 0.4; c.lineTo(ac + aw, by + 2); c.ellipse(ac, by + 2, aw, by + 2 - dy - dt * 1.2, 0, 0, PI, true); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(150,170,200,0.14)'; c.lineWidth = max(0.6, dt * 0.15); c.beginPath(); c.ellipse(ac, by + 2, aw, by + 2 - dy - dt * 1.2, 0, PI, TAU); c.stroke();
      c.fillStyle = '#2c3442'; c.fillRect(xl, dy - dt * 0.35, xr - xl, dt * 0.35);
      c.fillStyle = 'rgba(255,190,110,0.12)'; c.fillRect(xl, dy, xr - xl, dt * 0.25);
      c.fillStyle = '#141924'; for (var bx = xl + sz2 * 0.06; bx < xr; bx += sz2 * 0.06) c.fillRect(bx, dy - dt * 0.9, max(0.6, sz2 * 0.008), dt * 0.55);
      c.fillRect(xl, dy - dt * 0.95, xr - xl, max(0.6, dt * 0.12));
      for (k = 0; k < 3; k++) { var lx2 = lerp(xl + sz2 * 0.05, xr - sz2 * 0.05, k / 2), ly2 = dy - sz2 * 0.12; c.fillStyle = '#0a0d14'; c.fillRect(lx2 - max(0.4, sz2 * 0.004), ly2, max(0.8, sz2 * 0.008), sz2 * 0.12); glow(c, lx2, ly2, sz2 * 0.14, KLAMP, 0.55); c.fillStyle = '#ffe6b0'; circ(c, lx2, ly2, max(0.8, sz2 * 0.012)); c.fill(); lamps.push([lx2, ly2, s, by]); }
    }
    function X2(f, s) { return f(s); }
    /* fog over the distance */
    vgrad(c, W, H, hy - 30 * u, hy + (H - hy) * 0.25, [[0, 'rgba(70,84,104,0)'], [0.4, 'rgba(70,84,104,0.35)'], [1, 'rgba(70,84,104,0)']]);
    vignette(c, W, H, 0.6);
    return { hy: hy, lamps: lamps, wins: wins, T: T, street: street || [W * 0.2, H * 0.7], vx: vx,
      f1: fogMake(W, hy - 40 * u, hy + (H - hy) * 0.4, 7, KFOG, 0.16, 41, u, dpr), f2: fogMake(W, hy + (H - hy) * 0.35, H, 4, KFOG, 0.1, 43, u, dpr) };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i;
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.lamps.length; i++) {
      var L = d.lamps[i], yw = L[3], dist = (yw - L[1]);
      ripple(g, L[0], yw + dist * 0.1, dist * 1.8, max(2.5, L[2] * 22 * u), KLAMP, 0.85, t, u * L[2], i * 1.9);
    }
    glowF(g, d.T.x, d.T.fy, d.T.fr * (7 + 0.6 * sin(t * 0.7)), '#f4ecd0', 0.18);
    g.globalCompositeOperation = 'source-over';
    fogDraw(g, d.f1, W, t, 7 * u); fogDraw(g, d.f2, W, t, 11 * u);
    /* the mote: one small cold light rising from a dark street */
    var P = 16, p = ((t + 3) / P) % 1, x0 = d.street[0], y0 = d.street[1], y1 = H * 0.04;
    g.globalCompositeOperation = 'lighter';
    for (var k = 5; k >= 0; k--) {
      var q = p - k * 0.012; if (q < 0) continue;
      var e = easeInOut(q), x = x0 + sin(q * 7) * 10 * u + q * W * 0.06, y = lerp(y0, y1, e * 0.9 + q * 0.1);
      var al = clamp01(q * 8) * clamp01((1 - q) * 4) * (k ? 0.25 * (1 - k / 6) : 1);
      if (!k) { glowF(g, x, y, 22 * u, '#7fdcff', 0.5 * al); glowF(g, x, y, 7 * u, KSEAM, 0.9 * al); }
      g.fillStyle = rgba('#f0fcff', al); circ(g, x, y, (k ? 0.9 : 1.6) * u); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  }
};

/* window view used by interiors: night canal outside (clipped) */
function nightView(c, R, x, y, w, h, u, lamps) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = lin(c, 0, y, 0, y + h, [[0, '#0c1424'], [0.6, '#24314a'], [1, '#0a121c']]); c.fillRect(x, y, w, h);
  var wl = y + h * 0.68, bx = x - 4 * u;
  while (bx < x + w) { var bw = (14 + R() * 18) * u, bh = h * (0.25 + R() * 0.3); tenement(c, R, bx, wl, bw, bh, '#1a2030', '#121722', '#ffc46a', 0.3, u * 0.7, null, 'rgba(0,0,0,0.2)'); bx += bw + 1 * u; }
  glowE(c, x + w / 2, wl - h * 0.05, w * 0.8, h * 0.12, '#8c9bb0', 0.25);
  c.fillStyle = '#0e1826'; c.fillRect(x, wl, w, h - (wl - y));
  c.fillStyle = 'rgba(150,175,210,0.12)'; for (var i = 0; i < 14; i++) c.fillRect(x + R() * w, wl + R() * (y + h - wl), (3 + R() * 8) * u, 0.8 * u);
  for (i = 0; i < 2; i++) { var lx = x + w * (0.25 + i * 0.5), ly = wl - h * 0.16; c.fillStyle = '#0a0d14'; c.fillRect(lx - 0.6 * u, ly, 1.2 * u, h * 0.16); glow(c, lx, ly, 12 * u, KLAMP, 0.7); c.fillStyle = '#ffe2a8'; circ(c, lx, ly, 1.6 * u); c.fill(); if (lamps) lamps.push([lx, ly, wl]); }
  c.restore();
}

/* ---------- ROOM: the Veys' tenement room at night ---------- */
BG.room = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.63 : 0.68), i, k;
    var cyL = H * 0.02, cyR = H * (port ? 0.3 : 0.16);
    function CY(x) { return cyL + (cyR - cyL) * x / W; }
    /* plaster wall */
    vgrad(c, W, H, 0, fy, [[0, '#2a1e1a'], [0.5, '#4a3428'], [1, '#3a2820']]);
    for (i = 0; i < 26; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,220,170,0.04)' : 'rgba(30,15,10,0.08)'; ell(c, R() * W, R() * fy, (10 + R() * 40) * u, (6 + R() * 20) * u, R()); c.fill(); }
    c.strokeStyle = 'rgba(20,10,8,0.3)'; c.lineWidth = 0.8 * u; strokePts(c, jag(R, W * 0.08, CY(W * 0.08) + 20 * u, W * 0.14, fy * 0.5, 6, 6 * u));
    c.fillStyle = 'rgba(60,45,30,0.18)'; ell(c, W * 0.86, CY(W * 0.86) + 30 * u, 24 * u, 40 * u); c.fill();
    /* skirting */
    c.fillStyle = '#2a1a12'; c.fillRect(0, fy - 8 * u, W, 8 * u); c.fillStyle = '#4a3020'; c.fillRect(0, fy - 8 * u, W, 1.5 * u);
    /* sloped ceiling with rafters */
    c.fillStyle = '#1c1310'; poly(c, [0, 0, W, 0, W, CY(W), 0, CY(0)]); c.fill();
    c.fillStyle = '#3a2618'; poly(c, [0, CY(0), W, CY(W), W, CY(W) + 7 * u, 0, CY(0) + 7 * u]); c.fill();
    for (var rx = W * 0.12; rx < W; rx += W * (port ? 0.3 : 0.18)) { c.fillStyle = '#2e1e14'; poly(c, [rx - 5 * u, 0, rx + 5 * u, 0, rx + 5 * u, CY(rx) + 7 * u, rx - 5 * u, CY(rx) + 7 * u]); c.fill(); c.fillStyle = 'rgba(255,190,120,0.08)'; c.fillRect(rx - 5 * u, 0, 2 * u, CY(rx) + 7 * u); }
    /* layout */
    var L = port ? { cot1: [-0.04, 0.36], tbl: 0.67, stove: 0.4, win: 0.66, cot2: [0.8, 1.12], line: [0.02, 0.5], shelf: 0.2 }
                 : { cot1: [0.03, 0.27], tbl: 0.38, stove: 0.66, win: 0.52, cot2: [0.75, 0.99], line: [0.05, 0.4], shelf: 0.87 };
    var lamps = [];
    /* window */
    var wh = min(H * (port ? 0.18 : 0.3), 150 * u), ww = wh * (port ? 0.8 : 0.9), wx = W * L.win - ww / 2, wy = port ? H * 0.31 : max(CY(W * L.win) + 22 * u, fy - wh - H * 0.2);
    c.fillStyle = '#21140e'; c.fillRect(wx - 7 * u, wy - 7 * u, ww + 14 * u, wh + 14 * u);
    nightView(c, R, wx, wy, ww, wh, u, lamps);
    c.fillStyle = '#4a3020'; c.fillRect(wx + ww / 2 - 2 * u, wy, 4 * u, wh); c.fillRect(wx, wy + wh * 0.48, ww, 4 * u);
    c.strokeStyle = '#2a1a10'; c.lineWidth = 3 * u; c.strokeRect(wx, wy, ww, wh);
    c.fillStyle = 'rgba(200,220,255,0.06)'; poly(c, [wx + ww * 0.1, wy, wx + ww * 0.3, wy, wx + ww * 0.1, wy + wh * 0.45, wx, wy + wh * 0.45, wx, wy + wh * 0.2]); c.fill();
    c.fillStyle = '#5a3a26'; c.fillRect(wx - 10 * u, wy + wh + 4 * u, ww + 20 * u, 5 * u); c.fillStyle = '#7a5236'; c.fillRect(wx - 10 * u, wy + wh + 4 * u, ww + 20 * u, 1.4 * u);
    /* thin curtain tied at the side */
    c.fillStyle = '#6a4a5a'; c.beginPath(); c.moveTo(wx - 8 * u, wy - 8 * u); c.lineTo(wx + ww * 0.22, wy - 8 * u); c.quadraticCurveTo(wx + ww * 0.05, wy + wh * 0.4, wx - 2 * u, wy + wh * 0.55); c.lineTo(wx + 2 * u, wy + wh + 2 * u); c.lineTo(wx - 10 * u, wy + wh + 2 * u); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(wx - 10 * u, wy - 8 * u, 4 * u, wh + 10 * u);
    c.fillStyle = '#3a2418'; c.fillRect(wx - 14 * u, wy - 10 * u, ww + 28 * u, 2.5 * u);
    /* shelf with jars and a pinned paper */
    var shx = W * L.shelf, shy = port ? H * 0.43 : fy - H * 0.3;
    c.fillStyle = '#4a3020'; c.fillRect(shx - 34 * u, shy, 68 * u, 4 * u); c.fillStyle = '#2a1a10'; c.fillRect(shx - 30 * u, shy + 4 * u, 3 * u, 6 * u); c.fillRect(shx + 27 * u, shy + 4 * u, 3 * u, 6 * u);
    var jc = ['#6a7a6a', '#8a6a4a', '#5a6a7a', '#a08060'];
    for (i = 0; i < 5; i++) { var jx = shx - 28 * u + i * 13 * u, jh = (8 + R() * 8) * u; c.fillStyle = jc[i % 4]; c.fillRect(jx, shy - jh, 9 * u, jh); c.fillStyle = 'rgba(255,230,190,0.25)'; c.fillRect(jx + 1.5 * u, shy - jh + 1 * u, 1.6 * u, jh - 2 * u); c.fillStyle = '#2a1a10'; c.fillRect(jx - 0.5 * u, shy - jh - 2 * u, 10 * u, 2 * u); }
    c.save(); c.translate(shx + 6 * u, shy + 26 * u); c.rotate(0.05); c.fillStyle = '#d8cdb0'; c.fillRect(-11 * u, -13 * u, 22 * u, 28 * u); c.fillStyle = 'rgba(60,40,30,0.5)'; for (k = 0; k < 6; k++) c.fillRect(-8 * u, -8 * u + k * 4 * u, (10 + (k * 7) % 6) * u, 1 * u); c.fillStyle = '#8a2a2a'; circ(c, 6 * u, 9 * u, 3 * u); c.fill(); c.fillStyle = '#5a5050'; circ(c, 0, -12 * u, 1.3 * u); c.fill(); c.restore();
    /* laundry line with sheets */
    var l0 = W * L.line[0], l1 = W * L.line[1], ly0 = CY(l0) + 30 * u, ly1 = CY(l1) + 22 * u, sag = 14 * u;
    function LY(f) { return lerp(ly0, ly1, f) + sag * 4 * f * (1 - f); }
    var sheets = [[0.06, 0.38, '#d8d2c4', 0.9], [0.42, 0.62, '#b8c4c8', 0.6], [0.68, 0.92, '#d0c0a8', 0.75]];
    for (i = 0; i < sheets.length; i++) {
      var sh = sheets[i], xa = lerp(l0, l1, sh[0]), xb = lerp(l0, l1, sh[1]), ya = LY(sh[0]), yb = LY(sh[1]), dh = min(H * 0.16, 90 * u) * sh[3];
      c.fillStyle = sh[2]; c.beginPath(); c.moveTo(xa, ya); c.lineTo(xb, yb); c.lineTo(xb + 2 * u, yb + dh);
      for (k = 1; k <= 5; k++) { var fx = lerp(xb, xa, k / 5), fyy = lerp(yb, ya, k / 5) + dh + sin(k * 2.1 + i) * 3 * u; c.lineTo(fx, fyy); }
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(80,50,40,0.18)'; for (k = 1; k < 4; k++) { var fx2 = lerp(xa, xb, k / 4 - 0.05); c.fillRect(fx2, lerp(ya, yb, k / 4) + 2 * u, (xb - xa) * 0.06, dh * 0.9); }
      c.fillStyle = 'rgba(255,220,170,0.15)'; c.fillRect(xa + 2 * u, ya + 2 * u, (xb - xa) * 0.12, dh * 0.85);
      c.fillStyle = '#6a5040'; c.fillRect(xa + 1 * u, ya - 2 * u, 2 * u, 5 * u); c.fillRect(xb - 3 * u, yb - 2 * u, 2 * u, 5 * u);
    }
    c.strokeStyle = '#2a2018'; c.lineWidth = 1 * u; c.beginPath(); c.moveTo(l0, ly0); for (k = 1; k <= 12; k++) c.lineTo(lerp(l0, l1, k / 12), LY(k / 12)); c.stroke();
    c.fillStyle = '#2a1a10'; circ(c, l0, ly0, 2 * u); c.fill(); circ(c, l1, ly1, 2 * u); c.fill();
    /* floorboards */
    vgrad(c, W, H, fy, H, [[0, '#3a2618'], [1, '#22160e']]);
    c.strokeStyle = 'rgba(15,8,4,0.55)'; c.lineWidth = 1 * u;
    for (k = 1, i = 0; k < 14; k++, i++) { var yy = fy + (H - fy) * Math.pow(k / 14, 1.5); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); for (var jx2 = (i % 2) * 60 * u + R() * 30 * u; jx2 < W; jx2 += (90 + R() * 60) * u) { c.beginPath(); c.moveTo(jx2, yy); c.lineTo(jx2, fy + (H - fy) * Math.pow((k + 1) / 14, 1.5)); c.stroke(); } }
    c.fillStyle = 'rgba(255,200,140,0.05)'; for (k = 0; k < 7; k++) c.fillRect(0, fy + (H - fy) * Math.pow(k / 14, 1.5) + 1, W, 1.2 * u);
    /* rag rug */
    c.fillStyle = '#5a3a3a'; ell(c, W * L.tbl, fy + (H - fy) * 0.22, 70 * u, 12 * u); c.fill(); c.strokeStyle = 'rgba(200,160,120,0.25)'; c.lineWidth = 1.5 * u; ell(c, W * L.tbl, fy + (H - fy) * 0.22, 60 * u, 9 * u); c.stroke(); ell(c, W * L.tbl, fy + (H - fy) * 0.22, 46 * u, 6 * u); c.stroke();
    var v = u * 1.45;
    /* cots */
    function cot(x0, x1, endOn) {
      var by = fy + 8 * v, h = 22 * v, w = x1 - x0;
      c.fillStyle = 'rgba(10,5,2,0.35)'; ell(c, (x0 + x1) / 2, by + 2 * v, w * 0.52, 5 * v); c.fill();
      c.fillStyle = '#3a2416'; c.fillRect(x0 + 3 * v, by - h * 0.5, 4 * v, h * 0.5); c.fillRect(x1 - 7 * v, by - h * 0.5, 4 * v, h * 0.5);
      c.fillStyle = '#5a3a22'; c.fillRect(x0, by - h * 0.62, w, 5 * v);
      c.fillStyle = '#8a7a64'; c.fillRect(x0 + 2 * v, by - h * 0.62 - 6 * v, w - 4 * v, 6 * v);
      c.fillStyle = '#4a4e5a'; c.beginPath(); c.moveTo(x0 + w * 0.3, by - h * 0.62 - 5 * v); c.quadraticCurveTo(x0 + w * 0.55, by - h * 0.62 - 14 * v, x1 - 2 * v, by - h * 0.62 - 8 * v); c.lineTo(x1, by - h * 0.62 + 4 * v); c.lineTo(x0 + w * 0.28, by - h * 0.62 + 4 * v); c.closePath(); c.fill();
      c.fillStyle = '#8a3a34'; c.fillRect(x0 + w * 0.62, by - h * 0.62 - 10 * v, 3 * v, 14 * v);
      c.fillStyle = 'rgba(255,220,180,0.1)'; c.fillRect(x0 + w * 0.3, by - h * 0.62 - 9 * v, w * 0.4, 2 * v);
      c.fillStyle = '#d8d0c0'; ell(c, x0 + w * 0.14, by - h * 0.62 - 7 * v, w * 0.11, 5 * v); c.fill();
      c.fillStyle = '#5a3a22'; c.fillRect(x0 - 1 * v, by - h * 0.62 - 14 * v, 4 * v, 14 * v + h * 0.62 - h * 0.5);
    }
    cot(W * L.cot1[0] + 4 * v, W * L.cot1[1], false);
    if (L.cot2) cot(W * L.cot2[0], W * L.cot2[1] - 4 * v, false);
    else { /* second cot, folded against the wall */
      var fx3 = W * 0.93; c.fillStyle = '#4a2e1c'; c.fillRect(fx3 - 4 * v, fy - 80 * v, 8 * v, 86 * v); c.fillStyle = '#6a6458'; c.fillRect(fx3 - 2 * v, fy - 78 * v, 12 * v, 80 * v); c.fillStyle = '#4a4e5a'; c.fillRect(fx3 + 2 * v, fy - 60 * v, 10 * v, 50 * v); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(fx3 + 10 * v, fy - 78 * v, 3 * v, 82 * v);
    }
    /* stove + pipe + kettle */
    var sx = W * L.stove, sw = 46 * v, sy = fy + 6 * v, sh2 = 44 * v;
    c.fillStyle = '#1a1614'; c.fillRect(sx - 3 * v, 0, 6 * v, sy - sh2); c.fillStyle = '#2e2622'; c.fillRect(sx - 1 * v, 0, 2 * v, sy - sh2);
    c.fillStyle = '#1a1614'; c.fillRect(sx - 5 * v, CY(sx) + 20 * v, 10 * v, 4 * v);
    c.fillStyle = '#241e1c'; c.fillRect(sx - sw / 2, sy - sh2, sw, sh2); c.fillStyle = '#3a3230'; c.fillRect(sx - sw / 2 - 3 * v, sy - sh2 - 4 * v, sw + 6 * v, 5 * v);
    c.fillStyle = '#100c0a'; c.fillRect(sx - sw * 0.3, sy - sh2 * 0.62, sw * 0.6, sh2 * 0.36);
    c.fillStyle = '#ff7a2a'; c.fillRect(sx - sw * 0.24, sy - sh2 * 0.36, sw * 0.48, 2 * v);
    c.fillStyle = '#1a1614'; c.fillRect(sx - sw / 2, sy - 3 * v, 4 * v, 5 * v); c.fillRect(sx + sw / 2 - 4 * v, sy - 3 * v, 4 * v, 5 * v);
    var kx = sx + sw * 0.18, ky = sy - sh2 - 4 * v;
    c.fillStyle = '#6a6a72'; c.beginPath(); c.moveTo(kx - 10 * v, ky); c.quadraticCurveTo(kx - 11 * v, ky - 13 * v, kx, ky - 14 * v); c.quadraticCurveTo(kx + 11 * v, ky - 13 * v, kx + 10 * v, ky); c.closePath(); c.fill();
    c.fillStyle = '#9a9aa4'; ell(c, kx - 4 * v, ky - 8 * v, 2.5 * v, 4 * v); c.fill();
    c.strokeStyle = '#4a4a52'; c.lineWidth = 2 * v; c.beginPath(); c.moveTo(kx + 8 * v, ky - 6 * v); c.lineTo(kx + 15 * v, ky - 14 * v); c.stroke(); c.beginPath(); c.arc(kx, ky - 15 * v, 7 * v, PI * 1.1, PI * 1.9); c.stroke();
    /* table */
    var tx = W * L.tbl, tw2 = port ? 52 * v : 80 * v, ty = fy - 14 * v;
    c.fillStyle = '#3a2416'; c.fillRect(tx - tw2 / 2 + 4 * v, ty, 5 * v, fy + 14 * v - ty); c.fillRect(tx + tw2 / 2 - 9 * v, ty, 5 * v, fy + 14 * v - ty);
    c.fillStyle = '#5a3a22'; c.fillRect(tx - tw2 / 2, ty - 5 * v, tw2, 6 * v); c.fillStyle = '#7a5434'; c.fillRect(tx - tw2 / 2, ty - 5 * v, tw2, 1.6 * v);
    c.fillStyle = '#c8c0b0'; c.fillRect(tx + tw2 * 0.18, ty - 12 * v, 7 * v, 7 * v); c.fillStyle = '#a89e8c'; c.fillRect(tx + tw2 * 0.18 + 5 * v, ty - 12 * v, 2 * v, 7 * v);
    c.fillStyle = '#a07a48'; ell(c, tx - tw2 * 0.25, ty - 7 * v, 8 * v, 3.5 * v); c.fill(); c.fillStyle = '#c89a60'; ell(c, tx - tw2 * 0.27, ty - 8 * v, 5 * v, 2 * v); c.fill();
    var cx = tx - tw2 * 0.02, cy = ty - 5 * v, ch = 12 * v;
    c.fillStyle = '#7a6a58'; ell(c, cx, cy, 6 * v, 2 * v); c.fill();
    c.fillStyle = '#e8dcc0'; c.fillRect(cx - 2.2 * v, cy - ch, 4.4 * v, ch); c.fillStyle = '#c0b498'; c.fillRect(cx + 0.8 * v, cy - ch, 1.4 * v, ch);
    /* candle light pool */
    c.globalCompositeOperation = 'lighter'; glow(c, cx, cy - ch, min(W, H) * 0.7, '#ff9a40', 0.22); c.globalCompositeOperation = 'source-over';
    vignette(c, W, H, 0.6);
    return { cx: cx, cy: cy - ch, u: u, lamps: lamps, win: [wx, wy, ww, wh], steam: [kx + 15 * u, ky - 14 * u], stove: [sx, sy - sh2 * 0.4] };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, fl = 0.85 + 0.1 * sin(t * 9.3) + 0.06 * sin(t * 23.1) + 0.04 * sin(t * 3.1), i;
    g.globalCompositeOperation = 'lighter';
    glowF(g, d.cx, d.cy - 4 * u, 160 * u * fl, '#ff9a3a', 0.28 * fl);
    glowF(g, d.cx, d.cy - 4 * u, 40 * u * fl, '#ffc070', 0.45 * fl);
    glowF(g, d.stove[0], d.stove[1], 30 * u, '#ff6a20', 0.18 + 0.06 * sin(t * 5.3));
    g.save(); g.beginPath(); g.rect(d.win[0], d.win[1], d.win[2], d.win[3]); g.clip();
    for (i = 0; i < d.lamps.length; i++) { var L = d.lamps[i]; ripple(g, L[0], L[2] + 1 * u, d.win[1] + d.win[3] - L[2], 5 * u, KLAMP, 0.6, t, u * 0.5, i * 2); }
    g.restore();
    g.globalCompositeOperation = 'source-over';
    flame(g, d.cx, d.cy, 10 * u * fl, 2.6 * u, t, 0);
    for (i = 0; i < 5; i++) { var q = ((t * 0.25 + i / 5) % 1); g.fillStyle = rgba('#d8d0c8', 0.22 * sin(q * PI)); circ(g, d.steam[0] + q * 14 * u + sin(t * 1.5 + i) * 3 * u, d.steam[1] - q * 40 * u, (2 + q * 7) * u); g.fill(); }
  }
};

/* shared night prop painters (static) */
function kCrate(c, x, y, s, col) {
  col = col || '#7a5a3a';
  c.fillStyle = col; c.fillRect(x, y - s, s, s);
  c.fillStyle = shade(col, 0.12); c.fillRect(x, y - s, s, s * 0.12);
  c.fillStyle = shade(col, -0.3); c.fillRect(x + s * 0.86, y - s, s * 0.14, s);
  c.strokeStyle = shade(col, -0.35); c.lineWidth = max(1, s * 0.06);
  c.beginPath(); c.moveTo(x + s * 0.08, y - s * 0.1); c.lineTo(x + s * 0.82, y - s * 0.88); c.moveTo(x, y - s * 0.5); c.lineTo(x + s, y - s * 0.5); c.stroke();
  c.strokeRect(x + s * 0.04, y - s * 0.96, s * 0.92, s * 0.92);
}
function kBarrel(c, x, y, r, h, col) {
  col = col || '#6a4a2a';
  c.fillStyle = col; c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x - r * 1.18, y - h / 2, x - r, y - h); c.lineTo(x + r, y - h); c.quadraticCurveTo(x + r * 1.18, y - h / 2, x + r, y); c.closePath(); c.fill();
  c.fillStyle = shade(col, -0.3); c.fillRect(x + r * 0.45, y - h, r * 0.55, h);
  c.fillStyle = shade(col, 0.15); c.fillRect(x - r * 0.6, y - h, r * 0.25, h);
  c.fillStyle = '#2a2a30'; c.fillRect(x - r * 1.1, y - h * 0.8, r * 2.2, max(1, h * 0.06)); c.fillRect(x - r * 1.1, y - h * 0.25, r * 2.2, max(1, h * 0.06));
  c.fillStyle = shade(col, 0.25); ell(c, x, y - h, r, r * 0.3); c.fill();
}
function kCoil(c, x, y, r, col) {
  col = col || '#a08a60';
  for (var k = 0; k < 4; k++) { c.fillStyle = k % 2 ? shade(col, -0.2) : col; ell(c, x, y - k * r * 0.18, r * (1 - k * 0.12), r * 0.36 * (1 - k * 0.1)); c.fill(); }
  c.fillStyle = 'rgba(20,15,10,0.7)'; ell(c, x, y - r * 0.6, r * 0.38, r * 0.13); c.fill();
}
function kLampPost(c, x, y, h, u, lamps) {
  c.fillStyle = '#14161c'; c.fillRect(x - 1.6 * u, y - h, 3.2 * u, h); c.fillRect(x - 4 * u, y - 4 * u, 8 * u, 4 * u);
  c.fillRect(x - 1.5 * u, y - h, 10 * u, 2 * u);
  var lx = x + 8 * u, ly = y - h + 9 * u;
  c.fillStyle = '#14161c'; poly(c, [lx - 5 * u, ly - 6 * u, lx + 5 * u, ly - 6 * u, lx, ly - 10 * u]); c.fill();
  c.fillStyle = '#ffdfa0'; c.fillRect(lx - 3.4 * u, ly - 6 * u, 6.8 * u, 8 * u);
  c.fillStyle = '#14161c'; c.fillRect(lx - 4 * u, ly + 2 * u, 8 * u, 1.5 * u); c.fillRect(lx - 0.5 * u, ly - 6 * u, 1 * u, 8 * u);
  if (lamps) lamps.push([lx, ly - 2 * u]);
}

/* ---------- DOCKS: canal docks at night ---------- */
BG.docks = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, hz = H * (port ? 0.42 : 0.4), dk = H * (port ? 0.6 : 0.64), i, k, x;
    vgrad(c, W, H, 0, hz, [[0, '#070a14'], [0.6, '#121c2c'], [1, '#2c3a4e']]);
    glow(c, W * 0.72, H * 0.12, 120 * u, '#c8d4e8', 0.18); c.fillStyle = 'rgba(220,228,240,0.5)'; circ(c, W * 0.72, H * 0.12, 13 * u); c.fill();
    starsField(c, R, Math.round(W * H / 20000), W, hz * 0.5, 0.6 * u + 0.3, '#c8d4e8');
    /* distant city + registry tower in fog */
    x = 0; while (x < W) { var bw = (12 + R() * 24) * u, bh = (14 + R() * 34) * u; c.fillStyle = '#1e2838'; c.fillRect(x, hz - bh - 22 * u, bw, bh + 24 * u); x += bw; }
    var T = regTower(c, R, W * (port ? 0.8 : 0.84), hz - 20 * u, min(H * 0.3, 170 * u), min(H * 0.3, 170 * u) * 0.16, '#1e2838', '#283446', '#ffd890', 0.25);
    towerFace(c, T.x, T.fy, T.fr, '#e8e0c8', 0.55);
    vgrad(c, W, H, hz - 90 * u, hz, [[0, 'rgba(60,74,94,0)'], [1, 'rgba(60,74,94,0.6)']]);
    /* far bank warehouses */
    var lamps = [], wins = [];
    x = -10 * u;
    while (x < W) {
      bw = (50 + R() * 50) * u; bh = (34 + R() * 36) * u; var wc = mix('#1a2230', '#262a34', R());
      c.fillStyle = wc; c.fillRect(x, hz - bh, bw, bh);
      c.fillStyle = shade(wc, -0.2); poly(c, [x - 3 * u, hz - bh, x + bw + 3 * u, hz - bh, x + bw / 2, hz - bh - bw * 0.22]); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x + bw * 0.35, hz - bh * 0.6, bw * 0.3, bh * 0.6);
      if (R() < 0.5) { c.fillStyle = 'rgba(255,190,110,0.85)'; c.fillRect(x + bw * 0.38, hz - bh * 0.55, bw * 0.24, bh * 0.08); wins.push([x + bw * 0.5, hz - bh * 0.5]); }
      for (k = 0; k < 3; k++) if (R() < 0.4) { var wx = x + bw * (0.12 + k * 0.32), wy = hz - bh * 0.85; c.fillStyle = '#ffc46a'; c.fillRect(wx, wy, 4 * u, 5 * u); wins.push([wx + 2 * u, wy + 3 * u]); }
      c.fillStyle = '#c8b888'; c.fillRect(x + bw * 0.2, hz - bh * 0.92 - 6 * u, bw * 0.6, 0.0);
      x += bw + R() * 8 * u;
    }
    c.fillStyle = '#10141c'; c.fillRect(0, hz - 3 * u, W, 5 * u);
    /* crane */
    var cx = W * (port ? 0.2 : 0.17), ct = H * (port ? 0.13 : 0.2), cw = 14 * u;
    c.strokeStyle = '#1c2432'; c.lineWidth = 2.2 * u;
    c.beginPath(); c.moveTo(cx - cw, hz); c.lineTo(cx - cw * 0.5, ct); c.moveTo(cx + cw, hz); c.lineTo(cx + cw * 0.5, ct);
    for (var yy = hz, n = 0; yy > ct + 4 * u; n++) { var y2 = yy - 18 * u, f1 = (hz - yy) / (hz - ct), f2 = (hz - max(ct, y2)) / (hz - ct); c.moveTo(cx - cw * (1 - f1 * 0.5), yy); c.lineTo(cx + cw * (1 - f2 * 0.5), max(ct, y2)); c.moveTo(cx - cw * (1 - f2 * 0.5), max(ct, y2)); c.lineTo(cx + cw * (1 - f2 * 0.5), max(ct, y2)); yy = y2; }
    c.stroke();
    c.strokeStyle = 'rgba(150,170,205,0.22)'; c.lineWidth = 1 * u; c.beginPath(); c.moveTo(cx + cw + 1.5 * u, hz); c.lineTo(cx + cw * 0.5 + 1.5 * u, ct); c.stroke(); c.strokeStyle = '#1c2432'; c.lineWidth = 2 * u;
    var jx = cx + W * (port ? 0.36 : 0.22), jy = ct - 26 * u;
    c.fillStyle = '#1c2432'; c.fillRect(cx - 12 * u, ct - 10 * u, 22 * u, 14 * u); c.fillStyle = 'rgba(255,190,110,0.8)'; c.fillRect(cx - 8 * u, ct - 6 * u, 4 * u, 4 * u); c.fillStyle = '#1c2432';
    c.lineWidth = 2 * u; c.beginPath(); c.moveTo(cx - 6 * u, ct - 8 * u); c.lineTo(jx, jy); c.moveTo(cx - 6 * u, ct + 2 * u); c.lineTo(jx, jy + 2 * u);
    for (k = 1; k < 9; k++) { var fx = lerp(cx - 6 * u, jx, k / 9), fy2 = lerp(ct - 8 * u, jy, k / 9); c.moveTo(fx, fy2); c.lineTo(lerp(cx - 6 * u, jx, (k + 0.5) / 9), lerp(ct + 2 * u, jy + 2 * u, (k + 0.5) / 9)); }
    c.moveTo(cx - 6 * u, ct - 10 * u); c.lineTo(cx - 2 * u, ct - 36 * u); c.lineTo(jx, jy); c.moveTo(cx - 2 * u, ct - 36 * u); c.lineTo(cx - 30 * u, ct - 4 * u); c.stroke();
    c.fillStyle = '#1c2432'; c.fillRect(cx - 36 * u, ct - 6 * u, 12 * u, 12 * u);
    c.lineWidth = 1 * u; var hk = hz - H * 0.08; c.beginPath(); c.moveTo(jx - 2 * u, jy); c.lineTo(jx - 2 * u, hk - 18 * u); c.stroke();
    kCrate(c, jx - 12 * u, hk, 20 * u, '#2a2a30');
    /* water */
    c.fillStyle = lin(c, 0, hz, 0, dk, [[0, '#1e2a3a'], [0.3, '#0e1824'], [1, '#0a121c']]); c.fillRect(0, hz + 2 * u, W, dk - hz);
    for (i = 0; i < wins.length; i++) for (k = 0; k < 6; k++) { c.fillStyle = 'rgba(255,190,110,' + (0.16 * (1 - k / 6)).toFixed(3) + ')'; var rw = (3 + R() * 5) * u; c.fillRect(wins[i][0] - rw / 2 + (R() - 0.5) * 3 * u, hz + 4 * u + k * 5 * u, rw, 1.4 * u); }
    c.fillStyle = 'rgba(150,175,210,0.07)'; for (i = 0; i < 80; i++) { var f = R(); c.fillRect(R() * W, hz + f * f * (dk - hz), (6 + R() * 20) * u * (0.4 + f), max(0.6, f * 1.6 * u)); }
    /* barges */
    function barge(bx, by, bw2, bh2, flip) {
      c.fillStyle = 'rgba(0,0,0,0.35)'; ell(c, bx + bw2 / 2, by + bh2 * 0.1, bw2 * 0.55, bh2 * 0.3); c.fill();
      c.fillStyle = '#1a1612'; c.beginPath(); c.moveTo(bx, by - bh2); c.lineTo(bx + bw2, by - bh2); c.quadraticCurveTo(bx + bw2 + bh2 * 0.6, by - bh2 * 0.9, bx + bw2 * 0.96, by); c.lineTo(bx + bw2 * 0.04, by); c.quadraticCurveTo(bx - bh2 * 0.6, by - bh2 * 0.9, bx, by - bh2); c.fill();
      c.fillStyle = '#3a2e24'; c.fillRect(bx - bh2 * 0.2, by - bh2, bw2 + bh2 * 0.4, bh2 * 0.18);
      c.fillStyle = '#5a1e1a'; c.fillRect(bx, by - bh2 * 0.5, bw2, bh2 * 0.1);
      var cab = flip ? bx + bw2 * 0.06 : bx + bw2 * 0.74;
      c.fillStyle = '#2e2620'; c.fillRect(cab, by - bh2 * 2.1, bw2 * 0.2, bh2 * 1.1); c.fillStyle = '#3c3228'; c.fillRect(cab - bw2 * 0.02, by - bh2 * 2.2, bw2 * 0.24, bh2 * 0.15);
      c.fillStyle = '#ffc46a'; c.fillRect(cab + bw2 * 0.05, by - bh2 * 1.8, bw2 * 0.04, bh2 * 0.35); c.fillRect(cab + bw2 * 0.12, by - bh2 * 1.8, bw2 * 0.04, bh2 * 0.35);
      c.fillStyle = '#1e1a16'; c.fillRect(cab + bw2 * 0.15, by - bh2 * 2.8, bw2 * 0.03, bh2 * 0.6);
      var cg = flip ? bx + bw2 * 0.32 : bx + bw2 * 0.08;
      c.fillStyle = '#2a3028'; c.beginPath(); c.moveTo(cg, by - bh2); c.quadraticCurveTo(cg + bw2 * 0.15, by - bh2 * 2.2, cg + bw2 * 0.3, by - bh2 * 1.9); c.quadraticCurveTo(cg + bw2 * 0.5, by - bh2 * 2.1, cg + bw2 * 0.6, by - bh2); c.fill();
      c.strokeStyle = 'rgba(160,170,150,0.25)'; c.lineWidth = max(0.6, bh2 * 0.05); c.beginPath(); c.moveTo(cg + bw2 * 0.05, by - bh2 * 1.2); c.lineTo(cg + bw2 * 0.55, by - bh2 * 1.4); c.stroke();
      var lx = flip ? bx + bw2 * 0.98 : bx + bw2 * 0.02, ly = by - bh2 * 2.4;
      c.fillStyle = '#1a1612'; c.fillRect(lx - max(0.5, bh2 * 0.03), ly, max(1, bh2 * 0.06), bh2 * 1.4);
      lamps.push([lx, ly, bh2 / 12, by]);
    }
    var bs = port ? 1 : 1.1;
    barge(W * (port ? 0.42 : 0.5), hz + (dk - hz) * 0.32, W * (port ? 0.42 : 0.3), 10 * u * bs, true);
    barge(W * (port ? -0.18 : 0.06), hz + (dk - hz) * 0.62, W * (port ? 0.62 : 0.36), 15 * u * bs, false);
    barge(W * (port ? 0.6 : 0.62), dk - 2 * u, W * (port ? 0.55 : 0.36), 20 * u * bs, true);
    /* dock */
    vgrad(c, W, H, dk, H, [[0, '#3a3430'], [1, '#1e1a18']]);
    c.strokeStyle = 'rgba(10,8,6,0.6)'; c.lineWidth = 1.2 * u;
    for (k = 1; k < 16; k++) { yy = dk + (H - dk) * Math.pow(k / 16, 1.4); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); var y3 = dk + (H - dk) * Math.pow((k + 1) / 16, 1.4); for (x = (k % 3) * 40 * u + R() * 20 * u; x < W; x += (70 + R() * 60) * u) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x, y3); c.stroke(); } }
    c.fillStyle = 'rgba(180,200,230,0.05)'; for (k = 0; k < 16; k++) c.fillRect(0, dk + (H - dk) * Math.pow(k / 16, 1.4) + 1.2 * u, W, 1 * u);
    for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(140,170,200,0.08)'; ell(c, R() * W, dk + (0.15 + R() * 0.6) * (H - dk), (20 + R() * 40) * u, (3 + R() * 4) * u); c.fill(); }
    c.fillStyle = '#2a2420'; c.fillRect(0, dk - 3 * u, W, 6 * u); c.fillStyle = '#4a4038'; c.fillRect(0, dk - 3 * u, W, 1.5 * u);
    /* bollards + ropes */
    var bol = port ? [0.08, 0.92] : [0.05, 0.55, 0.93];
    for (i = 0; i < bol.length; i++) { var bx2 = W * bol[i], by2 = dk + 6 * u; c.fillStyle = '#1a1a1e'; c.fillRect(bx2 - 5 * u, by2 - 12 * u, 10 * u, 12 * u); c.fillStyle = '#2e2e34'; ell(c, bx2, by2 - 12 * u, 7 * u, 2.5 * u); c.fill(); c.fillStyle = '#3a3a42'; c.fillRect(bx2 - 5 * u, by2 - 12 * u, 2 * u, 12 * u); }
    c.strokeStyle = '#8a7a58'; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(W * bol[bol.length - 1], dk - 4 * u); c.quadraticCurveTo(W * (bol[bol.length - 1] - 0.08), dk + 4 * u, W * (port ? 0.74 : 0.68), dk - 8 * u); c.stroke();
    /* cargo on the dock, kept to the sides */
    var cs = 36 * u, gx = W * (port ? 0.02 : 0.08);
    kCrate(c, gx, dk + 34 * u, cs, '#6a5034'); kCrate(c, gx + cs, dk + 34 * u, cs, '#5a4430'); kCrate(c, gx + cs * 0.5, dk + 34 * u - cs, cs, '#7a5c3a');
    kBarrel(c, gx + cs * 2.5, dk + 36 * u, 12 * u, 32 * u); kBarrel(c, gx + cs * 3.2, dk + 28 * u, 11 * u, 28 * u, '#5a3e24');
    kCoil(c, W * (port ? 0.62 : 0.4), dk + 28 * u, 20 * u);
    kLampPost(c, W * (port ? 0.86 : 0.86), dk + 44 * u, 120 * u, u * 1.3, lamps);
    if (!port) { kCrate(c, W * 0.66, dk + 30 * u, 22 * u, '#5a4430'); kCrate(c, W * 0.66 + 22 * u, dk + 30 * u, 22 * u, '#6a5034'); }
    vignette(c, W, H, 0.55);
    dpr = dpr || 1;
    return { hz: hz, dk: dk, lamps: lamps, T: T, f1: fogMake(W, hz - 40 * u, dk, 10, KFOG, 0.28, 61, u, dpr), f2: fogMake(W, dk, H, 5, KFOG, 0.16, 67, u, dpr) };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i;
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.lamps.length; i++) {
      var L = d.lamps[i], fl = 0.85 + 0.1 * sin(t * 7 + i * 3) + 0.05 * sin(t * 19 + i);
      glowF(g, L[0], L[1], (L[2] ? 30 * L[2] : 40) * u * fl, KLAMP, 0.55 * fl);
      g.fillStyle = '#fff0c8'; circ(g, L[0], L[1], (L[2] ? 2 * L[2] + 0.6 : 2.2) * u); g.fill();
      var yw = L[3] || d.dk - 1 * u; if (yw > d.dk) yw = d.dk;
      if (L[3]) ripple(g, L[0], yw, min(d.dk - yw + 30 * u, (yw - L[1]) * 1.6), 10 * u * L[2], KLAMP, 0.6, t, u, i);
    }
    g.fillStyle = 'rgba(170,200,235,0.06)';
    for (i = 0; i < 24; i++) { var R = (i * 7919) % 97 / 97, yy = d.hz + ((i * 0.37) % 1) * (d.dk - d.hz), xx = ((R * W + t * (6 + i % 5) * u) % (W + 60 * u)) - 30 * u; g.fillRect(xx, yy, (10 + (i % 4) * 8) * u, 1 * u); }
    g.globalCompositeOperation = 'source-over';
    fogDraw(g, d.f1, W, t, 8 * u); fogDraw(g, d.f2, W, t, 12 * u);
  }
};

/* abstract Registry seal: an eye over a balance, in a ring */
function regSeal(c, x, y, r, metal, dark) {
  c.fillStyle = shade(metal, -0.35); circ(c, x, y + r * 0.04, r * 1.04); c.fill();
  c.fillStyle = metal; circ(c, x, y, r); c.fill();
  c.fillStyle = dark; circ(c, x, y, r * 0.84); c.fill();
  c.strokeStyle = metal; c.lineWidth = r * 0.03; circ(c, x, y, r * 0.78); c.stroke();
  for (var i = 0; i < 24; i++) { var a = i / 24 * TAU; c.fillStyle = shade(metal, i % 2 ? -0.2 : 0.2); c.fillRect(x + cos(a) * r * 0.91 - r * 0.02, y + sin(a) * r * 0.91 - r * 0.02, r * 0.04, r * 0.04); }
  c.strokeStyle = metal; c.lineWidth = r * 0.06; c.lineCap = 'round';
  var ey = y - r * 0.32;
  c.beginPath(); c.moveTo(x - r * 0.42, ey); c.quadraticCurveTo(x, ey - r * 0.3, x + r * 0.42, ey); c.quadraticCurveTo(x, ey + r * 0.3, x - r * 0.42, ey); c.stroke();
  c.fillStyle = metal; circ(c, x, ey, r * 0.11); c.fill();
  c.beginPath(); c.moveTo(x, ey + r * 0.2); c.lineTo(x, y + r * 0.5); c.moveTo(x - r * 0.5, y + r * 0.02); c.lineTo(x + r * 0.5, y - r * 0.02); c.moveTo(x - r * 0.2, y + r * 0.52); c.lineTo(x + r * 0.2, y + r * 0.52); c.stroke();
  c.lineWidth = r * 0.025;
  for (var s = -1; s <= 1; s += 2) {
    var px = x + s * r * 0.5, py = y - s * r * 0.02;
    c.beginPath(); c.moveTo(px, py); c.lineTo(px - r * 0.14, py + r * 0.3); c.moveTo(px, py); c.lineTo(px + r * 0.14, py + r * 0.3); c.stroke();
    c.fillStyle = metal; c.beginPath(); c.moveTo(px - r * 0.18, py + r * 0.3); c.lineTo(px + r * 0.18, py + r * 0.3); c.quadraticCurveTo(px, py + r * 0.44, px - r * 0.18, py + r * 0.3); c.fill();
  }
  c.lineCap = 'butt';
  c.fillStyle = 'rgba(255,255,255,0.18)'; c.beginPath(); c.arc(x, y, r * 0.97, PI * 1.05, PI * 1.6); c.arc(x, y, r * 0.86, PI * 1.6, PI * 1.05, true); c.fill();
}
function ledgerStack(c, R, x, y, w, n, u) {
  var cols = ['#4a3a5a', '#5a2a2a', '#2a3a4a', '#4a4a3a', '#6a5a3a'];
  for (var i = 0; i < n; i++) { var lh = (3 + R() * 2.5) * u, off = (R() - 0.5) * 3 * u, col = cols[floor(R() * cols.length)]; c.fillStyle = col; c.fillRect(x + off, y - lh, w, lh); c.fillStyle = '#d8d0bc'; c.fillRect(x + off + w - 2 * u, y - lh + 0.8 * u, 1.6 * u, lh - 1.6 * u); c.fillStyle = shade(col, 0.2); c.fillRect(x + off, y - lh, w, 0.8 * u); y -= lh; }
  return y;
}

/* ---------- OFFICE: Registry office / tribunal, cold daylight ---------- */
BG.office = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.62 : 0.68), i, k, x, y;
    vgrad(c, W, H, 0, fy, [[0, '#4a525e'], [0.5, '#6a727e'], [1, '#5a626c']]);
    /* cornice + pilasters */
    c.fillStyle = '#3a414c'; c.fillRect(0, 0, W, H * 0.04); c.fillStyle = '#7a8290'; c.fillRect(0, H * 0.04, W, 3 * u); c.fillStyle = '#2e343e'; c.fillRect(0, H * 0.04 + 3 * u, W, 2 * u);
    var wins = port ? [[0.13, 0.2], [0.87, 0.2]] : [[0.25, 0.12], [0.75, 0.12]], wt = H * (port ? 0.08 : 0.1), wb = fy - H * (port ? 0.14 : 0.2), shafts = [];
    /* filing walls: hundreds of small drawers */
    var ft = H * (port ? 0.26 : 0.34), cw2 = 11 * u, ch2 = 7.5 * u;
    function filing(x0, x1) {
      c.fillStyle = '#2e2a26'; c.fillRect(x0, ft - 4 * u, x1 - x0, fy - ft + 4 * u);
      c.fillStyle = '#4a4038'; c.fillRect(x0 - 2 * u, ft - 6 * u, x1 - x0 + 4 * u, 3 * u);
      for (y = ft; y < fy - 10 * u; y += ch2) for (x = x0 + 1.5 * u; x < x1 - cw2 + 1; x += cw2) {
        var v = R(); c.fillStyle = v < 0.33 ? '#6a5e50' : v < 0.66 ? '#625648' : '#72665a'; c.fillRect(x, y, cw2 - 1.2 * u, ch2 - 1.2 * u);
        c.fillStyle = '#d8d0bc'; c.fillRect(x + cw2 * 0.25, y + 1 * u, cw2 * 0.4, 1.6 * u);
        c.fillStyle = '#b89a5a'; c.fillRect(x + cw2 * 0.4, y + ch2 * 0.55, 1.4 * u, 1.2 * u);
        if (R() < 0.03) { c.fillStyle = '#e8e0cc'; c.fillRect(x + cw2 * 0.1, y + ch2 * 0.75, cw2 * 0.5, ch2 * 0.6); }
      }
      c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x0, ft - 4 * u, 3 * u, fy - ft);
    }
    var fl = port ? [[0.26, 0.74]] : [[0.02, 0.17], [0.33, 0.67], [0.83, 0.98]];
    for (i = 0; i < fl.length; i++) filing(W * fl[i][0], W * fl[i][1]);
    /* rolling ladder */
    var lx = W * (port ? 0.66 : 0.6);
    c.strokeStyle = '#3a2a1c'; c.lineWidth = 2.5 * u; c.beginPath(); c.moveTo(lx, ft - 8 * u); c.lineTo(lx + 22 * u, fy); c.moveTo(lx + 14 * u, ft - 8 * u); c.lineTo(lx + 36 * u, fy); for (k = 1; k < 12; k++) { var fk = k / 12; c.moveTo(lx + 22 * u * fk, lerp(ft - 8 * u, fy, fk)); c.lineTo(lx + 14 * u + 22 * u * fk, lerp(ft - 8 * u, fy, fk)); } c.stroke();
    c.fillStyle = '#5a4a3a'; c.fillRect(W * 0.02, ft - 10 * u, W * 0.96, 2 * u);
    /* tall windows */
    for (i = 0; i < wins.length; i++) {
      var wx = W * wins[i][0], ww = W * wins[i][1], x0 = wx - ww / 2;
      c.fillStyle = '#3a414c'; c.fillRect(x0 - 8 * u, wt - 8 * u, ww + 16 * u, wb - wt + 16 * u);
      c.fillStyle = lin(c, 0, wt, 0, wb, [[0, '#e8eef2'], [0.6, '#c8d2da'], [1, '#aab6c0']]); c.fillRect(x0, wt, ww, wb - wt);
      c.save(); c.beginPath(); c.rect(x0, wt, ww, wb - wt); c.clip();
      var bx = x0 - 10 * u; while (bx < x0 + ww) { var bw = (10 + R() * 16) * u, bh = (wb - wt) * (0.15 + R() * 0.3); c.fillStyle = 'rgba(120,132,146,0.45)'; c.fillRect(bx, wb - bh, bw, bh); bx += bw; }
      c.restore();
      c.strokeStyle = '#4a525e'; c.lineWidth = 2 * u; c.beginPath();
      var nc = 3, nr = max(4, Math.round((wb - wt) / (36 * u)));
      for (k = 1; k < nc; k++) { c.moveTo(x0 + ww * k / nc, wt); c.lineTo(x0 + ww * k / nc, wb); }
      for (k = 1; k < nr; k++) { c.moveTo(x0, wt + (wb - wt) * k / nr); c.lineTo(x0 + ww, wt + (wb - wt) * k / nr); }
      c.stroke(); c.lineWidth = 4 * u; c.strokeRect(x0, wt, ww, wb - wt);
      c.fillStyle = '#8a929e'; c.fillRect(x0 - 12 * u, wb + 6 * u, ww + 24 * u, 5 * u);
      shafts.push([x0, ww, wt, wb]);
    }
    /* the seal */
    var sx = W * 0.5, sr = min(port ? 52 * u : 42 * u, H * 0.1), sy = port ? H * 0.04 + 14 * u + sr : H * 0.04 + 10 * u + sr;
    c.fillStyle = '#3a414c'; c.fillRect(sx - sr * 1.3, sy - sr * 1.25, sr * 2.6, sr * 2.5);
    c.fillStyle = '#7a8290'; c.fillRect(sx - sr * 1.3, sy + sr * 1.25 - 3 * u, sr * 2.6, 3 * u);
    regSeal(c, sx, sy, sr, '#b8a070', '#2a2e36');
    /* the long bench */
    var bt = fy - (port ? 66 : 58) * u, bl = W * 0.04, br = W * 0.96;
    c.fillStyle = '#3a2a1e'; c.fillRect(bl, bt, br - bl, fy + 8 * u - bt);
    c.fillStyle = '#5a4030'; c.fillRect(bl - 4 * u, bt - 6 * u, br - bl + 8 * u, 7 * u); c.fillStyle = '#7a5a40'; c.fillRect(bl - 4 * u, bt - 6 * u, br - bl + 8 * u, 1.8 * u);
    var np = max(3, Math.round((br - bl) / (60 * u)));
    for (k = 0; k < np; k++) { var px = bl + (br - bl) * (k + 0.12) / np, pw = (br - bl) / np * 0.76; c.fillStyle = '#463224'; c.fillRect(px, bt + 8 * u, pw, fy - bt - 10 * u); c.fillStyle = 'rgba(255,240,220,0.07)'; c.fillRect(px, bt + 8 * u, pw, 1.5 * u); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(px, fy - 3 * u, pw, 1.5 * u); }
    c.fillStyle = '#b8a070'; ell(c, W / 2, bt + (fy - bt) * 0.5, 10 * u, 10 * u); c.fill(); c.fillStyle = '#2a2e36'; ell(c, W / 2, bt + (fy - bt) * 0.5, 7 * u, 7 * u); c.fill();
    /* clerks' stations along the bench: ledgers, lamps, nameplates, inkwells */
    var st = port ? [0.16, 0.5, 0.84] : [0.12, 0.3, 0.5, 0.7, 0.88];
    for (k = 0; k < st.length; k++) {
      var cx = W * st[k];
      ledgerStack(c, R, cx - 26 * u, bt - 6 * u, 16 * u, 3 + floor(R() * 5), u);
      ledgerStack(c, R, cx + 12 * u, bt - 6 * u, 14 * u, 1 + floor(R() * 3), u);
      c.fillStyle = '#e8e2d4'; c.save(); c.translate(cx - 4 * u, bt - 7 * u); c.rotate(-0.08); c.fillRect(-6 * u, -1.5 * u, 14 * u, 1.5 * u); c.restore();
      c.fillStyle = '#1a1a20'; c.fillRect(cx + 2 * u, bt - 11 * u, 4 * u, 5 * u); c.strokeStyle = '#e8e2d4'; c.lineWidth = 0.8 * u; c.beginPath(); c.moveTo(cx + 4 * u, bt - 11 * u); c.lineTo(cx + 8 * u, bt - 19 * u); c.stroke();
      if (k % 2 === 0) { c.fillStyle = '#6a6a5a'; c.fillRect(cx + 34 * u, bt - 22 * u, 2 * u, 16 * u); c.fillStyle = '#2e5a46'; poly(c, [cx + 26 * u, bt - 20 * u, cx + 44 * u, bt - 20 * u, cx + 40 * u, bt - 27 * u, cx + 30 * u, bt - 27 * u]); c.fill(); }
      c.fillStyle = '#b8a070'; c.fillRect(cx - 12 * u, bt + 1 * u, 24 * u, 5 * u);
    }
    /* stacked ledgers on the floor by the bench */
    ledgerStack(c, R, W * (port ? 0.04 : 0.02), fy + 14 * u, 22 * u, 9, u * 1.2);
    ledgerStack(c, R, W * (port ? 0.04 : 0.02) + 26 * u, fy + 14 * u, 20 * u, 5, u * 1.2);
    ledgerStack(c, R, W * (port ? 0.86 : 0.93), fy + 14 * u, 22 * u, 7, u * 1.2);
    /* polished stone floor */
    vgrad(c, W, H, fy + 8 * u, H, [[0, '#6a707a'], [1, '#3e444e']]);
    c.strokeStyle = 'rgba(30,34,40,0.35)'; c.lineWidth = 1 * u;
    var vx = W / 2, vy = H * 0.35;
    for (k = -14; k <= 14; k++) { var bxx = vx + k * W * 0.12, f = (fy + 8 * u - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (bxx - vx) * f, fy + 8 * u); c.lineTo(bxx, H); c.stroke(); }
    for (k = 1; k < 8; k++) { var yy = fy + 8 * u + (H - fy) * Math.pow(k / 8, 1.5); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    for (i = 0; i < shafts.length; i++) { var sh = shafts[i]; c.fillStyle = lin(c, 0, fy, 0, H, [[0, 'rgba(230,240,250,0.16)'], [1, 'rgba(230,240,250,0)']]); c.fillRect(sh[0] + sh[1] * 0.1, fy + 10 * u, sh[1] * 0.8, H - fy); }
    vignette(c, W, H, 0.4);
    return { shafts: shafts, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i, R = RNG(5), dx = H * 0.32;
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.shafts.length; i++) {
      var s = d.shafts[i], a = 0.1 + 0.025 * sin(t * 0.4 + i * 2), x0 = s[0], w = s[1], side = x0 + w / 2 < W / 2 ? 1 : -1, y1 = d.fy + 30 * u;
      g.fillStyle = lin(g, 0, s[2], 0, y1, [[0, 'rgba(225,238,250,' + a.toFixed(3) + ')'], [1, 'rgba(225,238,250,0)']]);
      g.beginPath(); g.moveTo(x0, s[2]); g.lineTo(x0 + w, s[2]); g.lineTo(x0 + w + side * dx + w * 0.3, y1); g.lineTo(x0 + side * dx - w * 0.1, y1); g.closePath(); g.fill();
    }
    g.fillStyle = '#f4f8ff';
    for (i = 0; i < 46; i++) {
      var sh = d.shafts[i % d.shafts.length], f = R(), side2 = sh[0] + sh[1] / 2 < W / 2 ? 1 : -1;
      var px = sh[0] + R() * sh[1] + side2 * f * dx + sin(t * 0.3 + i) * 8 * u, py = lerp(sh[2], d.fy, f) + cos(t * 0.22 + i * 1.7) * 10 * u;
      g.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * sin(t * 1.1 + i * 2.3)); g.fillRect(px, py, 1.4 * u, 1.4 * u);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
};

/* hanging lantern (dyn): pivot px,py, length L, angle a */
function hangLantern(g, px, py, L, a, u, fl, col) {
  var lx = px + sin(a) * L, ly = py + cos(a) * L;
  g.strokeStyle = '#140e0a'; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(px, py); g.lineTo(lx, ly); g.stroke();
  g.globalCompositeOperation = 'lighter'; glowF(g, lx, ly + 8 * u, 70 * u * fl, col, 0.4 * fl); glowF(g, lx, ly + 8 * u, 18 * u, col, 0.6 * fl); g.globalCompositeOperation = 'source-over';
  g.save(); g.translate(lx, ly); g.rotate(-a);
  g.fillStyle = '#1e1610'; poly(g, [-5 * u, 2 * u, 5 * u, 2 * u, 0, -3 * u]); g.fill();
  g.fillStyle = '#ffd890'; g.fillRect(-4 * u, 2 * u, 8 * u, 11 * u);
  g.fillStyle = '#fff4d0'; ell(g, 0, 8 * u, 1.6 * u * fl, 3 * u * fl); g.fill();
  g.fillStyle = '#1e1610'; g.fillRect(-0.6 * u, 2 * u, 1.2 * u, 11 * u); g.fillRect(-5 * u, 12 * u, 10 * u, 2 * u);
  g.restore();
}
/* crowd row silhouettes (dyn) */
function crowdRow(g, W, by, hr, t, col, seed, bobA) {
  var spc = hr * 2.4, off = (seed % 3) * spc * 0.33, idx = 0, x;
  g.fillStyle = col; g.beginPath();
  for (x = -spc + off; x < W + spc; x += spc, idx++) {
    var j = ((idx * 37 + seed * 11) % 7 - 3) * hr * 0.12, bob = sin(t * (1.6 + (idx % 3) * 0.4) + idx * 1.3 + seed) * bobA, xx = x + j, hy = by - hr * 1.8 + bob - ((idx * 13 + seed) % 5) * hr * 0.08;
    g.moveTo(xx - hr * 1.3, by + hr * 3); g.lineTo(xx - hr * 1.25, by - hr * 0.3 + bob); g.quadraticCurveTo(xx - hr * 1.1, by - hr * 0.9 + bob, xx, by - hr * 0.9 + bob);
    g.quadraticCurveTo(xx + hr * 1.1, by - hr * 0.9 + bob, xx + hr * 1.25, by - hr * 0.3 + bob); g.lineTo(xx + hr * 1.3, by + hr * 3); g.closePath();
    g.moveTo(xx + hr, hy); g.arc(xx, hy, hr, 0, TAU);
    if (idx % 4 === 1) { g.moveTo(xx + hr * 1.2, hy - hr * 0.5); g.ellipse(xx, hy - hr * 0.5, hr * 1.25, hr * 0.3, 0, 0, TAU); }
    if (idx % 5 === 2) { var ax = xx + hr * 0.9; g.moveTo(ax, by - hr * 0.4 + bob); g.lineTo(ax + hr * 0.5, hy - hr * 1.6 + bob * 2); g.lineTo(ax + hr * 0.9, hy - hr * 1.5 + bob * 2); g.lineTo(ax + hr * 0.5, by - hr * 0.2 + bob); }
  }
  g.fill();
}

/* crowd row pre-rendered once; per frame it is blitted in person-wide strips, each bobbing on its own */
function crowdMake(W, by, hr, col, seed, dpr) {
  var top = by - hr * 3.6, h = hr * 7, cv = mk(W * dpr, h * dpr), c = cv.getContext('2d');
  c.scale(dpr, dpr); c.translate(0, -top); crowdRow(c, W, by, hr, 0, col, seed, 0);
  return { cv: cv, top: top, h: h, spc: hr * 4.8, off: (seed % 3) * hr * 2.4 * 0.33, d: dpr, W: W, seed: seed };
}
function crowdDraw(g, C, t, bobA) {
  var d = C.d, x = C.off - C.spc * 1.5, idx = 0;
  while (x < C.W) {
    var x0 = max(0, Math.round(x * d)), x1 = min(C.cv.width, Math.round((x + C.spc) * d));
    if (x1 > x0) { var bob = Math.round(sin(t * (1.6 + (idx % 3) * 0.4) + idx * 1.3 + C.seed) * bobA * d) / d; g.drawImage(C.cv, x0, 0, x1 - x0, C.cv.height, x0 / d, Math.round(C.top * d) / d + bob, (x1 - x0) / d, C.cv.height / d); }
    x += C.spc; idx++;
  }
}

/* ---------- PIT: illegal fight pit under the old tannery ---------- */
BG.pit = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, i, k, x;
    var py = H * (port ? 0.74 : 0.82), prx = W * (port ? 0.58 : 0.44), pry = H * (port ? 0.11 : 0.15), ry = py - pry;
    vgrad(c, W, H, 0, H, [[0, '#0c0806'], [0.5, '#1c140e'], [1, '#100a06']]);
    /* back wall: brick, tanning vats, hooks */
    var wt = H * (port ? 0.12 : 0.13), wb = H * (port ? 0.42 : 0.38);
    c.fillStyle = '#2a1e16'; c.fillRect(0, wt, W, wb - wt);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1 * u;
    for (var y = wt, row = 0; y < wb; y += 9 * u, row++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (x = (row % 2) * 10 * u; x < W; x += 20 * u) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 9 * u); c.stroke(); } }
    for (i = 0; i < 10; i++) { c.fillStyle = 'rgba(70,50,20,0.25)'; ell(c, R() * W, wt + R() * (wb - wt), (10 + R() * 30) * u, (6 + R() * 20) * u); c.fill(); }
    var nv = port ? 3 : 5;
    for (i = 0; i < nv; i++) {
      var vx = W * (i + 0.5) / nv + (R() - 0.5) * 20 * u, vr = (port ? 38 : 44) * u, vtop = wb - 46 * u;
      c.fillStyle = '#3a2818'; c.fillRect(vx - vr, vtop, vr * 2, wb - vtop + 10 * u);
      c.fillStyle = '#2a1c10'; for (k = 0; k < 7; k++) c.fillRect(vx - vr + k * vr * 2 / 7, vtop, 1 * u, wb - vtop + 10 * u);
      c.fillStyle = '#4a4848'; c.fillRect(vx - vr - 1 * u, vtop + 8 * u, vr * 2 + 2 * u, 3 * u); c.fillRect(vx - vr - 1 * u, vtop + 30 * u, vr * 2 + 2 * u, 3 * u);
      c.fillStyle = '#4a3420'; ell(c, vx, vtop, vr, vr * 0.22); c.fill();
      c.fillStyle = ['#3a4a2a', '#5a3a22', '#4a3a3a'][i % 3]; ell(c, vx, vtop + 1 * u, vr * 0.88, vr * 0.16); c.fill();
      c.fillStyle = 'rgba(200,190,120,0.15)'; ell(c, vx - vr * 0.3, vtop, vr * 0.3, vr * 0.05); c.fill();
    }
    /* beams + hooks */
    c.fillStyle = '#1a120c'; c.fillRect(0, 0, W, wt);
    var beams = [];
    for (i = 0; i < 3; i++) { var by2 = wt * (0.25 + i * 0.3); c.fillStyle = '#2e2014'; c.fillRect(0, by2, W, 9 * u); c.fillStyle = '#3e2c1c'; c.fillRect(0, by2, W, 2 * u); beams.push(by2 + 9 * u); }
    c.fillStyle = '#2e2014'; c.fillRect(0, wt - 8 * u, W, 10 * u);
    var nh = port ? 6 : 11;
    for (i = 0; i < nh; i++) {
      var hx = W * (i + 0.3 + R() * 0.4) / nh, hl = (30 + R() * 60) * u;
      c.strokeStyle = '#3a3634'; c.lineWidth = 1.4 * u; c.setLineDash([2.5 * u, 1.5 * u]); c.beginPath(); c.moveTo(hx, wt); c.lineTo(hx, wt + hl); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#5a5654'; c.lineWidth = 2 * u; c.beginPath(); c.arc(hx + 3 * u, wt + hl + 4 * u, 4 * u, PI, PI * 2.6); c.stroke();
      if (R() < 0.35) { c.fillStyle = '#6a4a30'; c.beginPath(); c.moveTo(hx - 6 * u, wt + hl + 6 * u); c.lineTo(hx + 10 * u, wt + hl + 6 * u); c.lineTo(hx + 8 * u, wt + hl + 36 * u); c.lineTo(hx - 4 * u, wt + hl + 34 * u); c.closePath(); c.fill(); }
    }
    /* shadowed tiers */
    var tiers = [], nt = 3, t0 = wb - 6 * u;
    for (i = 0; i < nt; i++) {
      var ty = lerp(t0, ry - 10 * u, (i + 1) / nt);
      c.fillStyle = lin(c, 0, ty - 30 * u, 0, ry, [[0, mix('#3a2a1c', '#4a3422', i / nt)], [1, '#140e08']]); c.fillRect(0, ty - 30 * u, W, ry - ty + 34 * u);
      c.fillStyle = 'rgba(255,190,120,0.12)'; c.fillRect(0, ty, W, 1.5 * u);
      tiers.push(ty);
    }
    /* sunken floor */
    c.fillStyle = '#140e08'; ell(c, W / 2, py, prx + 6 * u, pry + 6 * u); c.fill();
    c.fillStyle = '#2a1e12'; ell(c, W / 2, py + 4 * u, prx, pry); c.fill();
    c.fillStyle = rad(c, W / 2, py + 10 * u, 0, prx, [[0, '#7a5a3a'], [0.7, '#5a4028'], [1, '#3a2818']]);
    ell(c, W / 2, py + 12 * u, prx * 0.97, pry * 0.9); c.fill();
    c.strokeStyle = 'rgba(40,25,12,0.3)'; c.lineWidth = 2 * u;
    for (i = 0; i < 7; i++) { var a0 = R() * TAU, rr = 0.2 + R() * 0.7; c.beginPath(); c.ellipse(W / 2 + (R() - 0.5) * prx * 0.4, py + 12 * u + (R() - 0.5) * pry * 0.4, prx * rr * 0.5, pry * rr * 0.5, 0, a0, a0 + 0.6 + R()); c.stroke(); }
    c.fillStyle = 'rgba(90,20,15,0.35)'; ell(c, W / 2 + prx * 0.25, py + pry * 0.3, 10 * u, 3 * u); c.fill(); ell(c, W / 2 + prx * 0.29, py + pry * 0.36, 4 * u, 1.5 * u); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(W / 2, py + 4 * u, prx, pry, 0, PI, TAU); c.ellipse(W / 2, py + 22 * u, prx * 0.98, pry * 0.9, 0, TAU, PI, true); c.fill();
    /* the rail: posts along the far arc */
    c.strokeStyle = '#6a4a2c'; c.lineWidth = 4 * u; c.beginPath(); c.ellipse(W / 2, py - 16 * u, prx + 10 * u, pry + 8 * u, 0, PI * 1.02, PI * 1.98); c.stroke();
    c.strokeStyle = '#a07a4a'; c.lineWidth = 1.4 * u; c.beginPath(); c.ellipse(W / 2, py - 17.5 * u, prx + 10 * u, pry + 8 * u, 0, PI * 1.02, PI * 1.98); c.stroke();
    c.strokeStyle = '#3a2616'; c.lineWidth = 3 * u; c.beginPath(); c.ellipse(W / 2, py - 4 * u, prx + 10 * u, pry + 8 * u, 0, PI * 1.02, PI * 1.98); c.stroke();
    for (i = 0; i <= 18; i++) { var aa = PI * (1.02 + 0.96 * i / 18), px = W / 2 + cos(aa) * (prx + 10 * u), pp = py + sin(aa) * (pry + 8 * u); c.fillStyle = '#4a3220'; c.fillRect(px - 2.5 * u, pp - 22 * u, 5 * u, 24 * u); c.fillStyle = '#7a5634'; c.fillRect(px - 2.5 * u, pp - 22 * u, 1.5 * u, 24 * u); }
    vignette(c, W, H, 0.7);
    var lan = port ? [0.22, 0.55, 0.85] : [0.15, 0.38, 0.62, 0.86];
    dpr = dpr || 1; var crowds = [], ccols = ['#0e0a07', '#120c08', '#160f0a'];
    for (i = 0; i < tiers.length; i++) crowds.push(crowdMake(W, tiers[i] + 4 * u, (6 + i * 1.6) * u, ccols[i], i * 7 + 3, dpr));
    return { tiers: tiers, lan: lan, beam: beams[2], py: py, ry: ry, prx: prx, pry: pry, crowds: crowds, fog: fogMake(W, H * 0.15, py, 7, '#8a6a4a', 0.12, 91, u, dpr) };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i;
    for (i = 0; i < d.crowds.length; i++) crowdDraw(g, d.crowds[i], t, (0.8 + i * 0.4) * u);
    g.strokeStyle = 'rgba(255,170,90,0.12)'; g.lineWidth = 1 * u;
    for (i = 0; i < d.lan.length; i++) {
      var a = sin(t * 1.1 + i * 1.7) * 0.18 + sin(t * 2.3 + i) * 0.04, fl = 0.85 + 0.1 * sin(t * 8 + i * 3) + 0.05 * sin(t * 21 + i);
      hangLantern(g, W * d.lan[i], d.beam, (50 + (i % 2) * 30) * u, a, u * 1.2, fl, '#ff9a40');
    }
    g.globalCompositeOperation = 'lighter';
    glowEF(g, W / 2, d.py + 10 * u, d.prx * 0.9, d.pry * 0.8, '#ffa050', 0.18);
    g.globalCompositeOperation = 'source-over';
    fogDraw(g, d.fog, W, t, 5 * u);
  }
};

/* ---------- CLINIC: Sister Ama's free clinic on the docks ---------- */
BG.clinic = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.62 : 0.68), i, k, x;
    vgrad(c, W, H, 0, fy, [[0, '#3a423c'], [0.5, '#6a7468'], [1, '#5a6258']]);
    c.strokeStyle = 'rgba(30,36,30,0.35)'; c.lineWidth = 1 * u;
    for (x = 0; x < W; x += 16 * u) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, fy); c.stroke(); }
    for (i = 0; i < 20; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,250,230,0.05)' : 'rgba(40,50,40,0.08)'; c.fillRect(floor(R() * W / (16 * u)) * 16 * u, R() * fy, 16 * u, (20 + R() * 60) * u); }
    c.fillStyle = '#2e2a22'; c.fillRect(0, 0, W, H * 0.05); c.fillStyle = '#4a4030'; for (x = 30 * u; x < W; x += 110 * u) c.fillRect(x, 0, 10 * u, H * 0.05 + 4 * u);
    /* round window with fog */
    var ox = W * (port ? 0.78 : 0.86), oy = H * (port ? 0.15 : 0.2), or2 = 22 * u;
    c.fillStyle = '#2e2a22'; circ(c, ox, oy, or2 + 5 * u); c.fill(); c.fillStyle = lin(c, 0, oy - or2, 0, oy + or2, [[0, '#2a3446'], [1, '#56647a']]); circ(c, ox, oy, or2); c.fill();
    c.strokeStyle = '#2e2a22'; c.lineWidth = 2.5 * u; c.beginPath(); c.moveTo(ox - or2, oy); c.lineTo(ox + or2, oy); c.moveTo(ox, oy - or2); c.lineTo(ox, oy + or2); c.stroke();
    /* shelves of jars */
    var jars = [], sh = port ? [[0.04, 0.6, H * 0.14], [0.04, 0.6, H * 0.22]] : [[0.03, 0.42, H * 0.17], [0.5, 0.78, H * 0.17], [0.03, 0.42, H * 0.29]];
    var jc = ['#5a8a6a', '#7a9a6a', '#8a7a5a', '#6a8a8a', '#9aa880'];
    for (i = 0; i < sh.length; i++) {
      var x0 = W * sh[i][0], x1 = W * sh[i][1], syy = sh[i][2];
      c.fillStyle = '#3a2e20'; c.fillRect(x0, syy, x1 - x0, 4 * u); c.fillStyle = '#5a4a34'; c.fillRect(x0, syy, x1 - x0, 1.3 * u);
      for (x = x0 + 4 * u; x < x1 - 10 * u; x += (11 + R() * 5) * u) {
        var jh = (9 + R() * 10) * u, jw = (7 + R() * 3) * u, col = jc[floor(R() * jc.length)];
        c.fillStyle = rgba(col, 0.85); c.fillRect(x, syy - jh, jw, jh);
        c.fillStyle = rgba(shade(col, -0.3), 0.9); c.fillRect(x, syy - jh * 0.55, jw, jh * 0.55);
        c.fillStyle = 'rgba(255,255,240,0.35)'; c.fillRect(x + 1.2 * u, syy - jh + 1.5 * u, 1.3 * u, jh - 3 * u);
        c.fillStyle = '#3a2e20'; c.fillRect(x - 0.5 * u, syy - jh - 2.5 * u, jw + 1 * u, 2.5 * u);
        if (R() < 0.4) { c.fillStyle = '#e8e0c8'; c.fillRect(x + 1 * u, syy - jh * 0.45, jw - 2 * u, 3 * u); }
        if (R() < 0.3) jars.push([x + jw / 2, syy - jh * 0.3, jw]);
      }
    }
    /* curtain rail */
    c.fillStyle = '#4a4438'; c.fillRect(0, H * (port ? 0.3 : 0.37), W, 2 * u);
    /* cots with patients, separated by curtains */
    var n = port ? 2 : 4, slot = W / n, cy = fy + 6 * u, rt = H * (port ? 0.3 : 0.37);
    function curtain(cx2, w2, open) {
      var top = rt + 2 * u, bot = fy - 4 * u, nf = 6;
      c.fillStyle = 'rgba(220,214,190,0.8)'; c.beginPath(); c.moveTo(cx2 - w2 / 2, top);
      for (k = 0; k <= nf; k++) c.lineTo(cx2 - w2 / 2 + w2 * k / nf, top + (k % 2) * 2 * u);
      c.lineTo(cx2 + w2 / 2 + open, bot); for (k = nf; k >= 0; k--) c.lineTo(cx2 - w2 / 2 + (w2 + open) * k / nf, bot - (k % 2) * 4 * u); c.closePath(); c.fill();
      c.fillStyle = 'rgba(120,110,90,0.25)'; for (k = 1; k < nf; k += 2) { c.beginPath(); c.moveTo(cx2 - w2 / 2 + w2 * k / nf, top); c.lineTo(cx2 - w2 / 2 + (w2 + open) * k / nf, bot); c.lineTo(cx2 - w2 / 2 + (w2 + open) * (k + 0.6) / nf, bot); c.lineTo(cx2 - w2 / 2 + w2 * (k + 0.6) / nf, top); c.fill(); }
      for (k = 0; k <= nf; k += 2) { c.fillStyle = '#6a604c'; circ(c, cx2 - w2 / 2 + w2 * k / nf, top, 1.6 * u); c.fill(); }
    }
    for (i = 0; i <= n; i++) curtain(slot * i, slot * 0.28, (i % 2 ? 10 : -10) * u);
    var v = u * 1.5;
    for (i = 0; i < n; i++) {
      var x0c = slot * i + 16 * u, x1c = slot * (i + 1) - 16 * u, w = x1c - x0c, bh = 30 * v;
      c.fillStyle = 'rgba(0,0,0,0.3)'; ell(c, (x0c + x1c) / 2, cy + 2 * v, w * 0.52, 5 * v); c.fill();
      c.fillStyle = '#5a5a5a'; c.fillRect(x0c + 3 * v, cy - bh * 0.6, 3 * v, bh * 0.6); c.fillRect(x1c - 6 * v, cy - bh * 0.6, 3 * v, bh * 0.6);
      c.fillRect(x0c, cy - bh - 14 * v, 3 * v, bh + 14 * v); c.fillRect(x0c, cy - bh - 14 * v, 16 * v, 2 * v);
      c.fillStyle = '#d8d4c4'; c.fillRect(x0c, cy - bh * 0.7, w, 7 * v);
      var bc = ['#8a9aa8', '#a89a80', '#90a090', '#a08888'][i % 4], occ = (i * 7 + 3) % 5 !== 0;
      c.fillStyle = '#e8e4d8'; ell(c, x0c + 18 * v, cy - bh * 0.7 - 2 * v, 14 * v, 6 * v); c.fill();
      if (occ) {
        c.fillStyle = '#b89a80'; ell(c, x0c + 20 * v, cy - bh * 0.7 - 7 * v, 7 * v, 6 * v); c.fill();
        c.fillStyle = ['#3a2a20', '#6a6a6a', '#2a2420', '#8a6a40'][i % 4]; ell(c, x0c + 18 * v, cy - bh * 0.7 - 9 * v, 7 * v, 5 * v); c.fill();
        c.fillStyle = bc; c.beginPath(); c.moveTo(x0c + 22 * v, cy - bh * 0.7 + 4 * v); c.quadraticCurveTo(x0c + 30 * v, cy - bh * 0.7 - 14 * v, x0c + w * 0.55, cy - bh * 0.7 - 10 * v); c.quadraticCurveTo(x0c + w * 0.8, cy - bh * 0.7 - 6 * v, x1c - 6 * v, cy - bh * 0.7 - 11 * v); c.quadraticCurveTo(x1c + 2 * v, cy - bh * 0.7 - 8 * v, x1c, cy - bh * 0.7 + 7 * v); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,250,230,0.18)'; c.fillRect(x0c + 30 * v, cy - bh * 0.7 - 9 * v, w * 0.4, 1.5 * v);
      } else { c.fillStyle = bc; c.fillRect(x0c + 34 * v, cy - bh * 0.7 - 3 * v, w - 40 * v, 5 * v); }
      c.fillStyle = '#d8d4c4'; c.fillRect(x0c, cy - bh * 0.7 + 7 * v, w, 2 * v);
    }
    /* basin on a stand */
    var bx = W * (port ? 0.5 : 0.5), byy = fy + 16 * u;
    c.fillStyle = '#4a3a2a'; c.fillRect(bx - 12 * u, byy - 40 * u, 3 * u, 40 * u); c.fillRect(bx + 9 * u, byy - 40 * u, 3 * u, 40 * u); c.fillRect(bx - 12 * u, byy - 12 * u, 24 * u, 2 * u);
    c.fillStyle = '#c8ccc8'; c.beginPath(); c.moveTo(bx - 18 * u, byy - 42 * u); c.lineTo(bx + 18 * u, byy - 42 * u); c.quadraticCurveTo(bx + 14 * u, byy - 32 * u, bx, byy - 32 * u); c.quadraticCurveTo(bx - 14 * u, byy - 32 * u, bx - 18 * u, byy - 42 * u); c.fill();
    c.fillStyle = '#9aa8a8'; ell(c, bx, byy - 42 * u, 18 * u, 3 * u); c.fill(); c.fillStyle = '#6a8a90'; ell(c, bx, byy - 41.5 * u, 14 * u, 2 * u); c.fill();
    c.fillStyle = '#e8e4d8'; c.fillRect(bx + 12 * u, byy - 34 * u, 4 * u, 20 * u);
    c.fillStyle = '#b8b0a0'; c.beginPath(); c.moveTo(bx - 8 * u, byy - 12 * u); c.lineTo(bx - 9 * u, byy - 26 * u); c.lineTo(bx - 4 * u, byy - 28 * u); c.lineTo(bx - 1 * u, byy - 12 * u); c.fill();
    /* tiled floor */
    vgrad(c, W, H, fy, H, [[0, '#6a7068'], [1, '#40463e']]);
    c.strokeStyle = 'rgba(30,34,28,0.4)'; c.lineWidth = 1 * u;
    var vx = W / 2, vy = H * 0.3;
    for (k = -16; k <= 16; k++) { var bxx = vx + k * W * 0.09, f = (fy - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (bxx - vx) * f, fy); c.lineTo(bxx, H); c.stroke(); }
    for (k = 1; k < 12; k++) { var yy = fy + (H - fy) * Math.pow(k / 12, 1.5); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    c.fillStyle = '#3a3a32'; c.fillRect(0, fy - 4 * u, W, 5 * u);
    vignette(c, W, H, 0.55);
    var lamps = port ? [[0.28, H * 0.05], [0.75, H * 0.05]] : [[0.25, H * 0.05], [0.5, H * 0.05], [0.75, H * 0.05]];
    var ll = H * (port ? 0.2 : 0.24);
    c.globalCompositeOperation = 'lighter'; for (i = 0; i < lamps.length; i++) { glow(c, W * lamps[i][0], lamps[i][1] + ll, H * 0.5, '#ffb060', 0.16); glowE(c, W * lamps[i][0], fy + 20 * u, 120 * u, 26 * u, '#ffb060', 0.12); } c.globalCompositeOperation = 'source-over';
    return { jars: jars, lamps: lamps, fy: fy, ll: ll };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i;
    for (i = 0; i < d.lamps.length; i++) {
      var fl = 0.88 + 0.08 * sin(t * 6 + i * 2) + 0.04 * sin(t * 17 + i);
      hangLantern(g, W * d.lamps[i][0], d.lamps[i][1], d.ll, sin(t * 0.6 + i) * 0.04, u * 1.9, fl, '#ffb060');
    }
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.jars.length; i++) { var j = d.jars[i], p = 0.5 + 0.5 * sin(t * 0.9 + i * 1.9); glowF(g, j[0], j[1], j[2] * 2.2, '#7affb0', 0.18 + 0.2 * p); }
    g.globalCompositeOperation = 'source-over';
  }
};

/* ---------- WALL: the Breakwater, top walkway, storm at night ---------- */
BG.wall = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, hz = H * (port ? 0.4 : 0.3), fy = H * (port ? 0.66 : 0.8), i, k, x;
    vgrad(c, W, H, 0, hz, [[0, '#06080c'], [0.6, '#121a22'], [1, '#202a32']]);
    for (i = 0; i < 4; i++) for (x = -80 * u; x < W + 80 * u; x += (50 + R() * 60) * u) puff(c, x, hz * (0.12 + i * 0.22) + R() * 20 * u, (110 + R() * 90) * u, mix('#0c1016', '#1e262e', i / 4), mix('#141a22', '#2a343e', i / 4), 0.9);
    /* sea */
    c.fillStyle = lin(c, 0, hz, 0, fy, [[0, '#1a242c'], [0.2, '#0c141a'], [1, '#060a0e']]); c.fillRect(0, hz, W, fy - hz);
    for (i = 0; i < 140; i++) { var f = R(), yy = hz + f * f * (fy - hz), ww = (3 + R() * 14) * u * (0.3 + f * 1.5); c.fillStyle = R() < 0.35 ? 'rgba(200,215,225,0.16)' : 'rgba(110,130,150,0.12)'; c.fillRect(R() * W, yy, ww, max(0.6, f * 1.6 * u)); }
    /* seam glows on the water */
    var seams = [], ns = port ? 4 : 6;
    for (i = 0; i < ns; i++) {
      var sf = 0.08 + R() * 0.55, sx = W * (0.08 + 0.84 * (i + R() * 0.6) / ns), sy = hz + sf * sf * (fy - hz) * 1.6 + 4 * u, sl = (10 + sf * 50) * u;
      glowE(c, sx, sy, sl * 2.2, sl * 0.5, '#9fe8ff', 0.4);
      c.strokeStyle = 'rgba(235,252,255,0.9)'; c.lineWidth = max(0.7, sf * 2.2 * u);
      var pts = jag(R, sx - sl, sy + (R() - 0.5) * sl * 0.1, sx + sl, sy + (R() - 0.5) * sl * 0.1, 5, sl * 0.12); strokePts(c, pts);
      seams.push([sx, sy, sl]);
    }
    /* the breakwater continuing into the distance */
    var x0 = -10 * u, y0 = fy - H * 0.05, x1 = W * (port ? 0.9 : 0.82), y1 = hz + 2 * u, wd = H * (port ? 0.09 : 0.12);
    c.fillStyle = '#1e262e'; poly(c, [x0, y0, x1, y1, x1, y1 + 3 * u, x0, y0 + wd]); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1.5 * u; for (k = 1; k < 14; k++) { var bf = Math.pow(k / 14, 0.7); c.beginPath(); c.moveTo(lerp(x1, x0, bf), lerp(y1, y0, bf)); c.lineTo(lerp(x1, x0, bf), lerp(y1 + 3 * u, y0 + wd, bf)); c.stroke(); }
    c.fillStyle = 'rgba(200,220,235,0.12)'; poly(c, [x0, y0 + wd, x1, y1 + 3 * u, x1, y1 + 4 * u, x0, y0 + wd + 6 * u]); c.fill();
    c.fillStyle = '#3a444e'; poly(c, [x0, y0 - 6 * u, x1, y1 - 1 * u, x1, y1, x0, y0]); c.fill();
    var towers = [];
    for (k = 0; k < 4; k++) {
      var tf = [0.12, 0.42, 0.66, 0.84][k], tx = lerp(x0, x1, tf), ty = lerp(y0, y1, tf) - 4 * u, sc = 1 - tf * 0.85, th = 90 * u * sc, tw = 18 * u * sc;
      c.fillStyle = '#2a323a'; c.fillRect(tx - tw / 2, ty - th, tw, th); c.fillRect(tx - tw * 0.8, ty - th - 4 * u * sc, tw * 1.6, 4 * u * sc);
      c.fillStyle = 'rgba(255,200,120,0.6)'; c.fillRect(tx - tw * 0.15, ty - th * 0.6, tw * 0.3, th * 0.12);
      towers.push([tx, ty - th - 6 * u * sc, sc]);
    }
    /* parapet in the foreground */
    var pt = fy - 34 * u;
    c.fillStyle = '#2a3036'; c.fillRect(0, pt, W, fy - pt + 2);
    var mw = 34 * u;
    for (x = 0; x < W; x += mw * 1.6) { c.fillStyle = '#2a3036'; c.fillRect(x, pt - 22 * u, mw, 22 * u); c.fillStyle = '#3e464e'; c.fillRect(x, pt - 22 * u, mw, 3 * u); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x + mw - 4 * u, pt - 22 * u, 4 * u, 22 * u); }
    c.fillStyle = '#3e464e'; c.fillRect(0, pt, W, 3 * u);
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1 * u; for (k = 0; k < 3; k++) { c.beginPath(); c.moveTo(0, pt + 8 * u + k * 9 * u); c.lineTo(W, pt + 8 * u + k * 9 * u); c.stroke(); }
    /* sandbags along the parapet */
    for (x = W * 0.02; x < W; x += W * (port ? 0.42 : 0.3)) for (k = 0; k < 5; k++) { var sbx = x + (k % 3) * 28 * u + floor(k / 3) * 14 * u, sby = fy + 4 * u - floor(k / 3) * 13 * u; c.fillStyle = '#2e2a22'; ell(c, sbx, sby + 2 * u, 16 * u, 8 * u); c.fill(); c.fillStyle = k % 2 ? '#6a6250' : '#5e5848'; ell(c, sbx, sby, 15 * u, 8 * u); c.fill(); c.fillStyle = 'rgba(255,250,220,0.12)'; ell(c, sbx - 3 * u, sby - 3 * u, 8 * u, 2.5 * u); c.fill(); }
    /* walkway slabs */
    vgrad(c, W, H, fy, H, [[0, '#2a3036'], [1, '#14181c']]);
    c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 1.2 * u;
    for (k = 1; k < 8; k++) { yy = fy + (H - fy) * Math.pow(k / 8, 1.4); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); for (x = (k % 2) * 50 * u; x < W; x += 100 * u) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x, fy + (H - fy) * Math.pow((k + 1) / 8, 1.4)); c.stroke(); } }
    for (i = 0; i < 8; i++) { c.fillStyle = 'rgba(140,170,190,0.12)'; ell(c, R() * W, fy + (0.1 + R() * 0.8) * (H - fy), (20 + R() * 50) * u, (3 + R() * 5) * u); c.fill(); }
    vignette(c, W, H, 0.6);
    return { hz: hz, fy: fy, seams: seams, towers: towers, pt: pt };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i;
    g.globalCompositeOperation = 'lighter';
    for (i = 0; i < d.seams.length; i++) { var s = d.seams[i], p = 0.5 + 0.5 * sin(t * 1.3 + i * 2.1); glowEF(g, s[0], s[1], s[2] * 3, s[2] * 0.8, '#7fdcff', 0.12 + 0.18 * p); glowEF(g, s[0], s[1] - s[2] * 0.6, s[2] * 0.6, s[2] * 1.4, '#bff4ff', 0.08 * p); }
    /* searchlights */
    for (i = 0; i < d.towers.length; i++) {
      var T = d.towers[i], a = -PI * 0.5 + sin(t * 0.3 + i * 1.7) * 0.75 + (i % 2 ? 0.35 : -0.35), L = (W + H) * 0.6 * T[2] + 120 * u, sp = 0.07;
      g.fillStyle = lin(g, T[0], T[1], T[0] + cos(a) * L, T[1] + sin(a) * L, [[0, 'rgba(220,235,255,0.16)'], [1, 'rgba(220,235,255,0)']]);
      g.beginPath(); g.moveTo(T[0], T[1]); g.lineTo(T[0] + cos(a - sp) * L, T[1] + sin(a - sp) * L); g.lineTo(T[0] + cos(a + sp) * L, T[1] + sin(a + sp) * L); g.closePath(); g.fill();
      glowF(g, T[0], T[1], 16 * u * T[2] + 4 * u, '#e8f4ff', 0.8);
    }
    g.globalCompositeOperation = 'source-over';
    /* rain */
    var R = RNG(3), n = 140, dx = 0.28;
    g.strokeStyle = 'rgba(180,200,220,0.28)'; g.lineWidth = 1 * u; g.beginPath();
    for (i = 0; i < n; i++) { var sp2 = (700 + R() * 400) * u, len = (14 + R() * 18) * u, x0 = R() * (W + H * dx), y = ((R() * (H + len) + t * sp2) % (H + len)) - len, x = x0 - y * dx; g.moveTo(x, y); g.lineTo(x - len * dx, y + len); }
    g.stroke();
    /* lightning: brief, occasional */
    var P = 6.7, ph = (t % P) / P, cyc = floor(t / P), fl = ph < 0.012 ? 1 : ph > 0.02 && ph < 0.03 ? 0.6 : 0;
    if (fl > 0 && (cyc % 3) !== 2) {
      g.fillStyle = 'rgba(210,225,255,' + (0.22 * fl).toFixed(3) + ')'; g.fillRect(0, 0, W, H);
      var LR = RNG(cyc * 31 + 7), bx = W * (0.15 + LR() * 0.7), by = 0;
      g.strokeStyle = 'rgba(240,248,255,' + (0.9 * fl).toFixed(3) + ')'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(bx, by);
      while (by < d.hz) { bx += (LR() - 0.5) * 40 * u; by += (12 + LR() * 20) * u; g.lineTo(bx, min(by, d.hz)); }
      g.stroke();
    }
  }
};

/* ---------- SEAM: inside a seam — the drowned city hanging upside-down ---------- */
BG.seam = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.64 : 0.7), i, k, x;
    vgrad(c, W, H, 0, fy, [[0, '#061a22'], [0.35, '#0f3440'], [0.75, '#4a8c90'], [1, '#a8d8d4']]);
    glowE(c, W * 0.5, fy - H * 0.05, W * 0.8, H * 0.2, '#dffcff', 0.45);
    /* a lone spire hanging down into the haze */
    var spx = W * (port ? 0.42 : 0.4), spb = H * (port ? 0.28 : 0.34), spl = H * (port ? 0.24 : 0.24), spw = 30 * u;
    c.fillStyle = '#2e6068'; c.fillRect(spx - spw / 2, 0, spw, spb); c.fillStyle = '#4a8a90'; c.fillRect(spx + spw * 0.1, 0, spw * 0.25, spb);
    c.fillStyle = 'rgba(4,16,22,0.5)'; for (k = 0; k < 5; k++) { c.fillRect(spx - 3 * u, spb - 20 * u - k * 26 * u, 6 * u, 12 * u); }
    c.fillStyle = '#2e6068'; c.fillRect(spx - spw * 0.7, spb, spw * 1.4, 5 * u); poly(c, [spx - spw * 0.55, spb + 5 * u, spx + spw * 0.55, spb + 5 * u, spx, spb + spl]); c.fill();
    c.fillStyle = '#6aacb0'; poly(c, [spx, spb + spl, spx + spw * 0.55, spb + 5 * u, spx + spw * 0.1, spb + 5 * u]); c.fill();
    /* inverted city: three depth layers hanging from above */
    var layers = [[0.3, '#2a5a64', '#5a9aa0', 0.55], [0.22, '#1a4450', '#4a8a94', 0.8], [0.14, '#0e2c36', '#3a7884', 1]];
    var edges = [];
    for (var L = 0; L < 3; L++) {
      var ly = layers[L], base = H * ly[0] * (port ? 1 : 1.15), sc = ly[3];
      x = -20 * u;
      while (x < W + 20 * u) {
        var bw = (28 + R() * 40) * u * sc, bh = (20 + R() * 60) * u * sc + base;
        c.fillStyle = ly[1]; c.fillRect(x, 0, bw, bh);
        var kind = R();
        if (kind < 0.5) { c.fillStyle = ly[1]; poly(c, [x - 3 * u, bh, x + bw + 3 * u, bh, x + bw / 2, bh + bw * 0.4]); c.fill(); c.fillStyle = ly[2]; poly(c, [x + bw / 2, bh + bw * 0.4, x + bw + 3 * u, bh, x + bw * 0.5 + 2 * u, bh]); c.fill(); }
        else if (kind < 0.75) { c.fillStyle = ly[1]; c.fillRect(x + bw * 0.3, bh, bw * 0.4, bw * 0.5); c.beginPath(); c.arc(x + bw * 0.5, bh + bw * 0.5, bw * 0.2, 0, PI); c.fill(); c.fillStyle = ly[2]; c.fillRect(x + bw * 0.3, bh + bw * 0.42, bw * 0.4, 2 * u); }
        c.fillStyle = ly[2]; c.fillRect(x, bh - 2 * u, bw, 2 * u);
        /* windows and an inverted arcade */
        var nw = max(1, floor(bw / (10 * u * sc)));
        for (k = 0; k < nw; k++) for (var j = 0; j < 3; j++) { var wy = bh - (12 + j * 16) * u * sc; if (wy < 4 * u) continue; if (R() < 0.6) { c.fillStyle = 'rgba(4,16,22,0.55)'; c.fillRect(x + (k + 0.3) * bw / nw, wy - 8 * u * sc, bw / nw * 0.4, 8 * u * sc); c.beginPath(); c.arc(x + (k + 0.5) * bw / nw, wy, bw / nw * 0.2, 0, PI); c.fill(); } }
        if (R() < 0.25 && L === 2) { c.fillStyle = 'rgba(4,16,22,0.6)'; for (k = 0; k < 3; k++) { var ax = x + bw * (0.2 + k * 0.3); c.fillRect(ax - 4 * u, bh - 24 * u, 8 * u, 14 * u); c.beginPath(); c.arc(ax, bh - 10 * u, 4 * u, 0, PI); c.fill(); } }
        edges.push([x, bw, bh + (kind < 0.5 ? bw * 0.4 : 0), L]);
        x += bw + R() * 6 * u;
      }
      vgrad(c, W, H, 0, H * 0.5, [[0, 'rgba(6,26,34,0)'], [1, 'rgba(80,150,160,' + (0.18 - L * 0.05).toFixed(2) + ')']]);
    }
    /* hanging strands of weed / chains */
    c.strokeStyle = 'rgba(40,96,100,0.55)'; c.lineWidth = 1.2 * u;
    for (i = 0; i < 8; i++) { var e = edges[floor(R() * edges.length)], sx = e[0] + R() * e[1], sl = (20 + R() * 70) * u; c.beginPath(); c.moveTo(sx, e[2] - 4 * u); c.quadraticCurveTo(sx + 6 * u, e[2] + sl * 0.5, sx - 2 * u, e[2] + sl); c.stroke(); }
    /* misaligned geometry lines */
    c.strokeStyle = 'rgba(200,250,255,0.3)'; c.lineWidth = 1 * u;
    var gy = H * (port ? 0.42 : 0.46);
    for (i = 0; i < 5; i++) {
      var gx = W * (0.1 + R() * 0.7), gw = (60 + R() * 120) * u, gh = (30 + R() * 80) * u, gyy = gy + (R() - 0.7) * H * 0.18, sh = (R() - 0.5) * 10 * u;
      c.beginPath(); c.moveTo(gx, gyy); c.lineTo(gx + gw * 0.55, gyy); c.moveTo(gx + gw * 0.55, gyy + sh); c.lineTo(gx + gw, gyy + sh); c.lineTo(gx + gw, gyy + gh); c.lineTo(gx + gw * 0.3 + sh, gyy + gh); c.moveTo(gx + gw * 0.3, gyy + gh + sh * 0.6); c.lineTo(gx, gyy + gh + sh * 0.6); c.lineTo(gx, gyy + gh * 0.4); c.stroke();
    }
    c.strokeStyle = 'rgba(200,250,255,0.18)';
    for (k = -6; k <= 6; k++) { var bxx = W / 2 + k * W * 0.14, f = 0.55; c.beginPath(); c.moveTo(W / 2 + k * W * 0.14 * f + (k % 2 ? 4 * u : 0), fy - H * 0.12); c.lineTo(bxx, fy); c.stroke(); }
    /* pale stone floor with glowing hairline cracks */
    vgrad(c, W, H, fy, H, [[0, '#b8ccc8'], [1, '#6a8284']]);
    c.strokeStyle = 'rgba(60,90,96,0.35)'; c.lineWidth = 1 * u;
    for (k = 1; k < 7; k++) { var yy = fy + (H - fy) * Math.pow(k / 7, 1.4); c.beginPath(); c.moveTo(0, yy + (k % 2) * 3 * u); c.lineTo(W * 0.5, yy + (k % 2) * 3 * u); c.moveTo(W * 0.5, yy); c.lineTo(W, yy); c.stroke(); }
    for (k = -8; k <= 8; k++) { var fx0 = W / 2 + k * W * 0.07, fx1 = W / 2 + k * W * 0.2; c.beginPath(); c.moveTo(fx0, fy); c.lineTo(fx1, H); c.stroke(); }
    c.fillStyle = 'rgba(220,255,255,0.08)'; for (k = 0; k < 10; k++) c.fillRect(R() * W, fy + R() * (H - fy), (20 + R() * 60) * u, 2 * u);
    var cracks = [];
    for (i = 0; i < 6; i++) { var cx = R() * W, cy = fy + R() * (H - fy) * 0.7; cracks.push(jag(R, cx, cy, cx + (R() - 0.5) * 140 * u, cy + (R() - 0.3) * 50 * u, 6, 14 * u)); }
    c.strokeStyle = 'rgba(30,60,66,0.6)'; c.lineWidth = 1.6 * u; for (i = 0; i < cracks.length; i++) strokePts(c, cracks[i]);
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, fy, W, 1.5 * u);
    vignette(c, W, H, 0.5);
    dpr = dpr || 1;
    var P = max(8, Math.round(130 * u)), cb = max(1, H * 0.48), caus = { P: P, d: dpr };
    for (var fam = 0; fam < 2; fam++) {
      var cc = mk((W + P) * dpr, cb * dpr), q = cc.getContext('2d'); q.scale(dpr, dpr); q.lineCap = 'round';
      for (k = 0; k < (fam ? 6 : 7); k++) {
        q.strokeStyle = 'rgba(190,250,255,' + (0.05 + 0.03 * (k % 3)).toFixed(3) + ')'; q.lineWidth = (2.5 + (k % 2) * 1.5) * u; q.beginPath();
        if (!fam) { var yb = cb * (k + 0.5) / 7; for (x = 0; x <= W + P + 1; x += 6 * u) { var yy2 = yb + sin(x / P * TAU + k * 2.1) * 8 * u + sin(x / P * TAU * 2 + k) * 4 * u; if (x) q.lineTo(x, yy2); else q.moveTo(x, yy2); } }
        else { for (var rep2 = -2; rep2 * P < W + P; rep2++) { var xb = rep2 * P + P * (k % 3) / 3 + (k > 2 ? P / 6 : 0); q.moveTo(xb, 0); for (var yv = 0; yv <= cb; yv += 6 * u) q.lineTo(xb + sin(yv / (90 * u) * TAU + k * 1.7) * 10 * u + yv * 0.25, yv); } }
        q.stroke();
      }
      if (fam) caus.b = cc; else caus.a = cc;
    }
    return { fy: fy, edges: edges, cracks: cracks, sp: [spx, spb + spl], caus: caus };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i, k;
    g.globalCompositeOperation = 'lighter';
    /* caustics: two pre-rendered, horizontally periodic families scrolling against each other */
    var C = d.caus, o1 = snapPx(((t * 9 * u) % C.P + C.P) % C.P, C.d), o2 = snapPx(((-t * 6 * u) % C.P + C.P) % C.P, C.d), cw = C.a.width / C.d, ch = C.a.height / C.d;
    g.globalAlpha = 0.6 + 0.2 * sin(t * 0.9); g.drawImage(C.a, -o1, 0, cw, ch);
    g.globalAlpha = 0.55 + 0.2 * sin(t * 0.7 + 2); g.drawImage(C.b, -o2, 0, cw, ch);
    g.globalAlpha = 1;
    glowF(g, d.sp[0], d.sp[1], 40 * u, '#dffcff', 0.35 + 0.15 * sin(t * 0.8));
    for (i = 0; i < d.edges.length; i += 2) { var e = d.edges[i], p = 0.5 + 0.5 * sin(t * 1.4 + i * 0.9); if (e[3] === 2) glowEF(g, e[0] + e[1] / 2, e[2], e[1] * 0.6, 6 * u, '#bff4ff', 0.12 + 0.2 * p); }
    var pc = 0.5 + 0.5 * sin(t * 1.2);
    g.strokeStyle = 'rgba(190,250,255,' + (0.35 + 0.4 * pc).toFixed(3) + ')'; g.lineWidth = 1 * u;
    for (i = 0; i < d.cracks.length; i++) strokePts(g, d.cracks[i]);
    g.globalCompositeOperation = 'source-over';
    /* slow floating debris */
    var R = RNG(19);
    for (i = 0; i < 16; i++) {
      var sp = (4 + R() * 8) * u, span = H * 0.75, px = R() * W + sin(t * 0.2 + i) * 20 * u, py = H * 0.68 - ((R() * span + t * sp) % span), rot = t * (R() - 0.5) * 0.6 + R() * 6, sz = (3 + R() * 9) * u;
      var al = clamp01((H * 0.68 - py) / (40 * u)) * clamp01((py + 10 * u) / (60 * u));
      g.save(); g.translate(px, py); g.rotate(rot); g.globalAlpha = 0.75 * al;
      g.fillStyle = i % 3 === 0 ? '#5a8a8c' : i % 3 === 1 ? '#7a6a5a' : '#9ab8b4';
      if (i % 4 === 0) { g.fillRect(-sz, -sz * 0.18, sz * 2, sz * 0.36); } else if (i % 4 === 1) { poly(g, [-sz * 0.6, -sz * 0.4, sz * 0.7, -sz * 0.2, sz * 0.3, sz * 0.5, -sz * 0.5, sz * 0.3]); g.fill(); } else { g.fillRect(-sz * 0.5, -sz * 0.35, sz, sz * 0.7); g.fillStyle = 'rgba(220,255,255,0.4)'; g.fillRect(-sz * 0.5, -sz * 0.35, sz, sz * 0.12); }
      g.restore();
    }
    g.globalAlpha = 1;
  }
};

/* small walking figure (dyn) */
function walker(g, x, y, s, col, t, ph) {
  var st = sin(t * 5 + ph), bob = abs(st) * s * 0.06;
  g.fillStyle = col;
  g.fillRect(x - s * 0.12 + st * s * 0.06, y - s * 0.38, s * 0.09, s * 0.38); g.fillRect(x + s * 0.03 - st * s * 0.06, y - s * 0.38, s * 0.09, s * 0.38);
  g.beginPath(); g.moveTo(x - s * 0.2, y - s * 0.36 - bob); g.lineTo(x - s * 0.16, y - s * 0.82 - bob); g.lineTo(x + s * 0.16, y - s * 0.82 - bob); g.lineTo(x + s * 0.2, y - s * 0.36 - bob); g.fill();
  circ(g, x, y - s * 0.92 - bob, s * 0.11); g.fill();
}
function bunting(c, x0, y0, x1, y1, sag, u, cols) {
  c.strokeStyle = '#3a3028'; c.lineWidth = 0.8 * u; c.beginPath();
  var n = max(4, Math.round((x1 - x0) / (14 * u)));
  for (var k = 0; k <= n; k++) { var f = k / n, x = lerp(x0, x1, f), y = lerp(y0, y1, f) + sag * 4 * f * (1 - f); if (k) c.lineTo(x, y); else c.moveTo(x, y); }
  c.stroke();
  for (k = 0; k < n; k++) { var fa = (k + 0.15) / n, fb = (k + 0.85) / n, xa = lerp(x0, x1, fa), ya = lerp(y0, y1, fa) + sag * 4 * fa * (1 - fa), xb = lerp(x0, x1, fb), yb = lerp(y0, y1, fb) + sag * 4 * fb * (1 - fb); c.fillStyle = cols[k % cols.length]; poly(c, [xa, ya, xb, yb, (xa + xb) / 2, (ya + yb) / 2 + 9 * u]); c.fill(); }
}

/* ---------- MARKET: Lantern Row on market day ---------- */
BG.market = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.64 : 0.7), i, k, x;
    var by = H * (port ? 0.42 : 0.4), wq = by + H * 0.05;
    vgrad(c, W, H, 0, by, [[0, '#7aa6c8'], [0.6, '#b8d0dc'], [1, '#dfe6e0']]);
    for (i = 0; i < 6; i++) puff(c, R() * W, H * (0.04 + R() * 0.12), (80 + R() * 80) * u, 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.9)', 0.8);
    /* far tower and rooftops */
    var tH = port ? H * 0.3 : (by - 40 * u) / 1.45, T = regTower(c, R, W * (port ? 0.78 : 0.82), by - 40 * u, tH, tH * 0.16, '#9aa8b8', '#b8c4d0', '#5a6470', 0.4);
    x = -10 * u; while (x < W) { var bw = (16 + R() * 26) * u, bh = (20 + R() * 40) * u; c.fillStyle = '#a8b2bc'; c.fillRect(x, by - 30 * u - bh, bw, bh + 30 * u); x += bw; }
    /* near-far tenements behind the bridge */
    var walls = ['#d8c0a0', '#c8a888', '#e0d0b0', '#b89a80', '#d0b8a0', '#c09070'], roofs = ['#7a4a3a', '#5a5a6a', '#8a5a40'];
    x = -14 * u;
    while (x < W) { bw = (44 + R() * 36) * u; bh = (70 + R() * 70) * u; tenement(c, R, x, by + 4 * u, bw, bh, walls[floor(R() * walls.length)], roofs[floor(R() * 3)], '#4a5a6a', 0.75, u, null, 'rgba(60,70,90,0.6)'); x += bw + 2 * u; }
    /* shutters/washing on the facades */
    for (i = 0; i < 6; i++) { var lx = R() * W, ly = by - (40 + R() * 60) * u; c.strokeStyle = '#5a4a3a'; c.lineWidth = 0.7 * u; c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + 20 * u, ly + 6 * u, lx + 40 * u, ly); c.stroke(); for (k = 0; k < 3; k++) { c.fillStyle = ['#e8e0d0', '#a8c0d8', '#d89a8a'][k]; c.fillRect(lx + 6 * u + k * 11 * u, ly + 2 * u, 7 * u, 9 * u); } }
    /* canal + bridge */
    c.fillStyle = '#5a8a90'; c.fillRect(0, by, W, wq - by);
    c.fillStyle = 'rgba(255,255,255,0.3)'; for (i = 0; i < 30; i++) c.fillRect(R() * W, by + R() * (wq - by), (6 + R() * 14) * u, 1 * u);
    var bt = by - 26 * u;
    c.fillStyle = '#b8ac98'; c.beginPath(); c.moveTo(0, bt); c.lineTo(W, bt); c.lineTo(W, wq);
    var na = port ? 2 : 3, aw = W / na;
    for (k = na - 1; k >= 0; k--) { var ac = aw * (k + 0.5); c.lineTo(ac + aw * 0.36, wq); c.ellipse(ac, wq, aw * 0.36, wq - bt - 10 * u, 0, 0, PI, true); }
    c.lineTo(0, wq); c.closePath(); c.fill();
    for (k = 0; k < na; k++) { ac = aw * (k + 0.5); c.save(); c.beginPath(); c.ellipse(ac, wq, aw * 0.36, wq - bt - 10 * u, 0, PI, TAU); c.clip(); c.fillStyle = lin(c, 0, bt, 0, wq, [[0, '#4a5258'], [0.6, '#3a5a60'], [1, '#4a7a80']]); c.fillRect(ac - aw * 0.4, bt, aw * 0.8, wq - bt); c.fillStyle = 'rgba(255,255,255,0.25)'; for (var q2 = 0; q2 < 6; q2++) c.fillRect(ac - aw * 0.3 + R() * aw * 0.5, wq - (2 + R() * 14) * u, (4 + R() * 10) * u, 1 * u); c.restore(); c.strokeStyle = '#8a7e6c'; c.lineWidth = 3 * u; c.beginPath(); c.ellipse(ac, wq, aw * 0.36 + 1.5 * u, wq - bt - 8.5 * u, 0, PI, TAU); c.stroke(); }
    c.fillStyle = '#9a8e7c'; c.fillRect(0, bt - 8 * u, W, 8 * u); c.fillStyle = '#d0c4b0'; c.fillRect(0, bt - 9 * u, W, 2 * u);
    for (x = 4 * u; x < W; x += 12 * u) { c.fillStyle = '#a89c88'; c.fillRect(x, bt - 18 * u, 3 * u, 10 * u); } c.fillStyle = '#c8bca8'; c.fillRect(0, bt - 20 * u, W, 3 * u);
    /* quay */
    c.fillStyle = '#9a9488'; c.fillRect(0, wq, W, 8 * u); c.fillStyle = '#b8b2a4'; c.fillRect(0, wq, W, 2 * u);
    vgrad(c, W, H, wq + 8 * u, fy, [[0, '#a89e8c'], [1, '#9a8e7a']]);
    /* bunting */
    var bc = ['#c84a3a', '#e8c050', '#4a7ab0', '#e8e0d0', '#5a9a6a'];
    bunting(c, -10 * u, H * (port ? 0.06 : 0.04), W * 0.6, H * (port ? 0.1 : 0.12), 30 * u, u, bc);
    bunting(c, W * 0.4, H * (port ? 0.12 : 0.08), W + 10 * u, H * (port ? 0.05 : 0.05), 26 * u, u, bc);
    /* stalls */
    var ns = port ? 2 : 4, sw = W / ns, sTop = fy - H * (port ? 0.2 : 0.3), awn = [['#c84a3a', '#f0e8d8'], ['#3a6a9a', '#f0e8d8'], ['#4a8a5a', '#f0e0c0'], ['#d8a030', '#f8f0e0']];
    for (i = 0; i < ns; i++) {
      var x0 = sw * i + sw * 0.06, x1 = sw * (i + 1) - sw * 0.06, w = x1 - x0, ct = fy - 30 * u, cols = awn[(i + (port ? 1 : 0)) % 4];
      c.fillStyle = '#4a3424'; c.fillRect(x0 + 2 * u, sTop, 4 * u, fy - sTop); c.fillRect(x1 - 6 * u, sTop, 4 * u, fy - sTop);
      /* hanging fabrics */
      for (k = 0; k < 3; k++) { var fx = x0 + w * (0.15 + k * 0.25), fc = ['#8a3a5a', '#3a6a7a', '#c8a050', '#6a4a8a', '#b85a3a'][(i * 2 + k) % 5]; c.fillStyle = fc; c.beginPath(); c.moveTo(fx, sTop + 14 * u); c.lineTo(fx + w * 0.16, sTop + 14 * u); c.lineTo(fx + w * 0.17, sTop + 60 * u + k * 6 * u); c.lineTo(fx - w * 0.01, sTop + 56 * u + k * 6 * u); c.fill(); c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(fx + w * 0.03, sTop + 14 * u, w * 0.02, 44 * u); }
      /* hanging produce: onions, sausages, herbs */
      for (k = 0; k < 4; k++) { var hx = x0 + w * (0.1 + k * 0.27), hl = (18 + (k % 2) * 10) * u; c.strokeStyle = '#5a4a30'; c.lineWidth = 0.8 * u; c.beginPath(); c.moveTo(hx, sTop + 12 * u); c.lineTo(hx, sTop + 12 * u + hl); c.stroke(); for (var q = 0; q < 4; q++) { c.fillStyle = k % 2 ? '#c89a50' : '#8a3a2a'; ell(c, hx + (q % 2 ? 2 : -2) * u, sTop + 16 * u + q * hl / 4, 3 * u, 3.4 * u); c.fill(); } }
      /* counter */
      c.fillStyle = '#6a4a30'; c.fillRect(x0, ct, w, fy - ct); c.fillStyle = '#8a6440'; c.fillRect(x0 - 3 * u, ct - 4 * u, w + 6 * u, 5 * u);
      c.strokeStyle = 'rgba(40,25,15,0.4)'; c.lineWidth = 1 * u; for (k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0, ct + k * (fy - ct) / 4); c.lineTo(x1, ct + k * (fy - ct) / 4); c.stroke(); }
      var pc = [['#d84a3a', '#e86a4a'], ['#e8a030', '#f0c050'], ['#6a9a3a', '#8aba4a'], ['#7a3a6a', '#9a5a8a'], ['#d8c8a0', '#e8dcc0']];
      for (k = 0; k < 4; k++) { var bx = x0 + w * (0.06 + k * 0.24), bwd = w * 0.2, p = pc[(i * 3 + k) % 5]; c.fillStyle = '#8a6a40'; c.fillRect(bx, ct - 9 * u, bwd, 6 * u); for (q = 0; q < 6; q++) { c.fillStyle = p[q % 2]; circ(c, bx + bwd * (0.15 + (q % 3) * 0.35), ct - 10 * u - floor(q / 3) * 4 * u, 3.2 * u); c.fill(); } }
      /* striped awning */
      var ab = sTop + 14 * u, nst = 7;
      for (k = 0; k < nst; k++) {
        var ax = lerp(x0 - 8 * u, x1 + 8 * u, k / nst), ax2 = lerp(x0 - 8 * u, x1 + 8 * u, (k + 1) / nst);
        c.fillStyle = cols[k % 2]; c.beginPath(); c.moveTo(lerp(x0 + 6 * u, x1 - 6 * u, k / nst), sTop - 10 * u); c.lineTo(lerp(x0 + 6 * u, x1 - 6 * u, (k + 1) / nst), sTop - 10 * u); c.lineTo(ax2, ab); c.quadraticCurveTo((ax + ax2) / 2, ab + 6 * u, ax, ab); c.closePath(); c.fill();
      }
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x0 - 8 * u, ab - 3 * u, w + 16 * u, 3 * u);
    }
    /* cobbles */
    vgrad(c, W, H, fy, H, [[0, '#9a8e7a'], [1, '#7a705e']]);
    for (var y = fy + 3 * u, row = 0; y < H + 10 * u; row++) {
      var f = (y - fy) / (H - fy), sh = (4 + 10 * f) * u, cw = sh * 2;
      for (x = (row % 2) * cw / 2 - cw; x < W + cw; x += cw) { c.fillStyle = R() < 0.5 ? '#a89c86' : '#9c907a'; ell(c, x, y, cw * 0.44, sh * 0.4); c.fill(); c.fillStyle = 'rgba(255,250,230,0.2)'; ell(c, x - cw * 0.06, y - sh * 0.1, cw * 0.3, sh * 0.2); c.fill(); }
      y += sh;
    }
    vignette(c, W, H, 0.25);
    return { by: by, bt: bt, wq: wq, fy: fy };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, R = RNG(23), i;
    var cols = ['#5a4a4a', '#4a5060', '#6a5a48', '#3e4a50', '#705a5a'];
    /* people on the bridge and the far quay, drifting slowly */
    for (i = 0; i < 15; i++) {
      var zone = i < 6 ? 0 : i < 12 ? 1 : 2, sp = (zone === 2 ? 5 : 6 + R() * 10) * u * (R() < 0.5 ? -1 : 1), span = W + 80 * u, x = ((R() * span + t * sp) % span + span) % span - 40 * u;
      var y = zone === 0 ? d.bt - 9 * u : zone === 1 ? d.wq + 7 * u : d.fy + 6 * u, s = (zone === 0 ? 14 : zone === 1 ? 17 : 54) * u;
      walker(g, x, y, s, zone === 2 ? mix(cols[i % 5], '#2a2420', 0.4) : cols[i % 5], t * (zone === 2 ? 0.6 : 1), i * 1.3);
    }
    /* pigeons: some pecking, some flying */
    for (i = 0; i < 5; i++) {
      var px = W * (0.1 + R() * 0.8), py = d.fy + (12 + R() * 40) * u, pk = max(0, sin(t * 3 + i * 2)) * 2 * u;
      g.fillStyle = '#6a6a74'; ell(g, px, py - 4 * u, 5 * u, 3.4 * u); g.fill(); g.fillStyle = '#8a8a96'; circ(g, px + 4 * u, py - 7 * u + pk, 2.2 * u); g.fill(); g.fillStyle = '#4a4a54'; poly(g, [px - 4 * u, py - 5 * u, px - 9 * u, py - 3 * u, px - 4 * u, py - 2 * u]); g.fill();
    }
    g.strokeStyle = '#4a4a54'; g.lineWidth = 1.5 * u;
    for (i = 0; i < 4; i++) {
      var P = 14 + i * 3, q = ((t + i * 5) / P) % 1, fx = -20 * u + q * (W + 40 * u), fy2 = H * (0.08 + i * 0.05) + sin(q * 9 + i) * 10 * u, fl = sin(t * 12 + i) * 4 * u;
      g.beginPath(); g.moveTo(fx - 6 * u, fy2 - fl); g.quadraticCurveTo(fx - 3 * u, fy2 - 2 * u, fx, fy2); g.quadraticCurveTo(fx + 3 * u, fy2 - 2 * u, fx + 6 * u, fy2 - fl); g.stroke();
    }
  }
};

/* ---------- BASIN: the canal basin during the Undertow ---------- */
BG.basin = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.66 : 0.72), i, k, x;
    var cx = W * 0.5, cy = H * (port ? 0.48 : 0.46), rx = W * (port ? 0.62 : 0.4), ry = rx * (port ? 0.34 : 0.21), hz = cy - ry * 0.9;
    vgrad(c, W, H, 0, hz, [[0, '#05080e'], [0.5, '#121c28'], [1, '#263644']]);
    for (i = 0; i < 3; i++) for (x = -80 * u; x < W + 80 * u; x += (60 + R() * 60) * u) puff(c, x, hz * (0.15 + i * 0.3) + R() * 16 * u, (100 + R() * 80) * u, mix('#0a0e16', '#1a2632', i / 3), mix('#121a24', '#2a3a48', i / 3), 0.85);
    glowE(c, cx, hz, W * 0.6, H * 0.12, '#7fdcff', 0.25);
    /* leaning buildings on both banks */
    var walls = ['#2a3038', '#30343c', '#262c34', '#343038'];
    for (var side = -1; side <= 1; side += 2) {
      var n = port ? 4 : 6;
      for (k = 0; k < n; k++) {
        var f = k / n, bx = cx + side * (rx * 0.55 + f * (W * 0.5 - rx * 0.55 + 60 * u)), base = hz + 14 * u + f * H * 0.08, bw = (34 + R() * 26) * u * (1 + f * 0.6) * (port ? 1 : 0.8), bh = (80 + R() * 70) * u * (1 + f * 0.4) * (port ? 1 : 0.55), lean = -side * (0.05 + R() * 0.1) * (1 - f * 0.5);
        c.save(); c.translate(bx, base); c.rotate(lean);
        tenement(c, R, -bw / 2, 0, bw, bh, walls[floor(R() * 4)], '#14181e', '#ffc46a', 0.25, u, null, 'rgba(0,0,0,0.3)');
        c.fillStyle = 'rgba(160,230,255,0.12)'; c.fillRect(side < 0 ? bw / 2 - 4 * u : -bw / 2, -bh, 4 * u, bh);
        c.restore();
      }
    }
    /* quay walls around the basin */
    c.fillStyle = '#1a2028'; c.fillRect(0, hz + 8 * u, W, cy + ry * 1.3 - hz);
    /* the basin water */
    c.fillStyle = rad(c, cx, cy, 0, rx * 1.1, [[0, '#2a5a6a'], [0.4, '#12303c'], [1, '#08161e']]);
    ell(c, cx, cy, rx * 1.15, ry * 1.15); c.fill();
    c.strokeStyle = 'rgba(160,220,240,0.12)'; c.lineWidth = 1.5 * u;
    for (k = 1; k < 7; k++) { ell(c, cx, cy, rx * k / 6.5, ry * k / 6.5); c.stroke(); }
    c.fillStyle = 'rgba(0,10,16,0.5)'; ell(c, cx, cy + ry * 0.05, rx * 0.12, ry * 0.12); c.fill();
    /* foreground embankment */
    vgrad(c, W, H, fy - 10 * u, H, [[0, '#2a3038'], [1, '#151a20']]);
    c.fillStyle = '#3a424c'; c.fillRect(0, fy - 12 * u, W, 4 * u);
    c.fillStyle = '#14181e';
    for (x = 10 * u; x < W; x += 34 * u) { var bent = (x > W * 0.4 && x < W * 0.62) ? (R() - 0.5) * 0.8 : 0; c.save(); c.translate(x, fy - 12 * u); c.rotate(bent); c.fillRect(-1.5 * u, -26 * u, 3 * u, 26 * u); c.restore(); }
    c.fillRect(0, fy - 34 * u, W * 0.42, 3 * u); c.fillRect(W * 0.6, fy - 34 * u, W * 0.4, 3 * u);
    c.save(); c.translate(W * 0.42, fy - 33 * u); c.rotate(0.5); c.fillRect(0, 0, 30 * u, 3 * u); c.restore();
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1 * u;
    for (k = 1; k < 7; k++) { var yy = fy + (H - fy) * Math.pow(k / 7, 1.4); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(140,200,230,0.1)'; ell(c, R() * W, fy + (0.1 + R() * 0.8) * (H - fy), (20 + R() * 40) * u, (3 + R() * 4) * u); c.fill(); }
    vignette(c, W, H, 0.6);
    dpr = dpr || 1; var wf = [], bw = rx * 2.3, bh = ry * 2.3, NF = 6;
    dpr = min(dpr, sqrt(1.2e6 / max(1, bw * bh))); /* cap frame memory (~4.8 MB per frame max) on very large screens */
    for (var fi = 0; fi < NF; fi++) {
      var fc = mk(bw * dpr, bh * dpr), q = fc.getContext('2d'); q.scale(dpr, dpr); q.translate(bw / 2, bh / 2);
      ell(q, 0, 0, rx * 1.15, ry * 1.15); q.clip(); q.globalCompositeOperation = 'lighter'; q.lineCap = 'round';
      for (k = 0; k < 7; k++) {
        var th0 = k * TAU / 7 - fi / NF * TAU / 7;
        q.beginPath();
        for (i = 0; i <= 28; i++) { var qq = i / 28, rr = 1 - qq, th = th0 + qq * 4.2, px = cos(th) * rr * rx, py = sin(th) * rr * ry; if (i) q.lineTo(px, py); else q.moveTo(px, py); }
        q.strokeStyle = 'rgba(140,220,245,0.13)'; q.lineWidth = (10 + (k % 3) * 5) * u; q.stroke();
        q.strokeStyle = 'rgba(225,250,255,' + (k % 2 ? 0.12 : 0.22) + ')'; q.lineWidth = 1.2 * u; q.stroke();
      }
      wf.push(fc);
    }
    return { cx: cx, cy: cy, rx: rx, ry: ry, hz: hz, wf: wf, wbw: bw, wbh: bh, wd: dpr };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i, k, cx = d.cx, cy = d.cy, rx = d.rx, ry = d.ry;
    g.globalCompositeOperation = 'lighter';
    /* churning sky */
    g.lineWidth = 4 * u;
    for (k = 0; k < 6; k += 2) {
      var r = (0.5 + k * 0.25), a0 = t * (0.12 + k * 0.02) + k * 1.3;
      g.strokeStyle = 'rgba(120,180,210,' + (0.05 + 0.02 * sin(t + k)).toFixed(3) + ')';
      g.beginPath(); g.ellipse(cx, d.hz * 0.5, max(1, W * 0.4 * r), max(1, d.hz * 0.3 * r), 0, a0, a0 + 1.6); g.stroke();
    }
    /* the whirlpool: rotating spiral arms of light */
    /* the whirlpool: pre-rendered rotation frames (7-fold symmetric), cross-faded */
    var per = TAU / 7, fr = ((t * 0.7) % per) / per * d.wf.length, i0 = floor(fr) % d.wf.length, i1 = (i0 + 1) % d.wf.length, fa = fr - floor(fr);
    var wx = snapPx(cx - d.wbw / 2, d.wd), wy = snapPx(cy - d.wbh / 2, d.wd), ww = d.wf[0].width / d.wd, wh = d.wf[0].height / d.wd;
    g.globalAlpha = 1 - fa; g.drawImage(d.wf[i0], wx, wy, ww, wh); g.globalAlpha = fa; g.drawImage(d.wf[i1], wx, wy, ww, wh); g.globalAlpha = 1;
    var p = 0.8 + 0.2 * sin(t * 2.1);
    glowEF(g, cx, cy, rx * 0.5 * p, ry * 0.6 * p, '#9fe8ff', 0.55);
    glowF(g, cx, cy, 22 * u * p, '#f0fcff', 0.9);
    /* columns of spray */
    for (i = 0; i < 4; i++) {
      var P = 3.2 + i * 0.7, ph = ((t + i * 1.3) / P) % 1, ang = i * 1.7 + 0.4, sx = cx + cos(ang) * rx * 0.85, sy = cy + sin(ang) * ry * 0.85, h = sin(ph * PI) * (70 + i * 14) * u;
      glowEF(g, sx, sy - h * 0.5, 10 * u + h * 0.08, h * 0.6 + 1, '#cfefff', 0.45 * sin(ph * PI));
      g.fillStyle = 'rgba(220,245,255,' + (0.5 * sin(ph * PI)).toFixed(3) + ')';
      for (k = 0; k < 6; k++) g.fillRect(sx + sin(k * 2.3 + i) * 10 * u * ph, sy - h * (0.3 + 0.12 * k), 1.6 * u, 1.6 * u);
    }
    g.globalCompositeOperation = 'source-over';
    /* debris circling */
    var R = RNG(29);
    for (i = 0; i < 14; i++) {
      var rr2 = 0.25 + R() * 0.8, th2 = R() * TAU - t * (0.9 / rr2) * 0.35, x2 = cx + cos(th2) * rr2 * rx, y2 = cy + sin(th2) * rr2 * ry, sz = (3 + R() * 7) * u;
      g.save(); g.translate(x2, y2); g.rotate(th2 * 2 + i); g.fillStyle = i % 3 ? '#4a3a2a' : '#5a5a60'; g.fillRect(-sz, -sz * 0.25, sz * 2, sz * 0.5); g.restore();
    }
  }
};

/* ---------- ROOFTOP: city rooftops at dawn ---------- */
BG.rooftop = {
  st: function (c, W, H, R, dpr) {
    var u = min(W, H) / 400, port = H > W, fy = H * (port ? 0.66 : 0.72), hz = H * (port ? 0.42 : 0.44), i, k, x;
    vgrad(c, W, H, 0, hz, [[0, '#5a6a8a'], [0.45, '#b8a8b0'], [0.8, '#f0c8a0'], [1, '#ffe0b0']]);
    var sx = W * (port ? 0.3 : 0.28), sy = hz - 12 * u;
    glow(c, sx, sy, H * 0.6, '#ffd8a0', 0.55); glow(c, sx, sy, 60 * u, '#fff4d8', 0.8);
    c.fillStyle = '#fff6e4'; circ(c, sx, sy, 16 * u); c.fill();
    for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(255,220,190,0.35)'; ell(c, R() * W, hz * (0.3 + R() * 0.5), (60 + R() * 90) * u, (3 + R() * 4) * u); c.fill(); }
    /* distant registry tower in haze */
    var T = regTower(c, R, W * (port ? 0.74 : 0.7), hz + 10 * u, H * (port ? 0.25 : 0.34), H * (port ? 0.25 : 0.34) * 0.16, '#a8a2b4', '#c4b8c0', '#fff0d0', 0);
    /* rows of roofs receding */
    var rows = 5;
    for (var r = 0; r < rows; r++) {
      var f = r / (rows - 1), base = lerp(hz + 12 * u, fy + 8 * u, Math.pow(f, 1.3)), sc = 0.4 + f * 1.1, slate = mix(mix('#9a9aae', '#3a4050', f), '#ffd8b0', 0.25 * (1 - f)), wallC = mix(mix('#b0a0a0', '#5a4a48', f), '#ffd8b0', 0.2 * (1 - f));
      x = -30 * u * sc - R() * 30 * u;
      while (x < W + 20 * u) {
        var bw = (50 + R() * 50) * u * sc, rh = (14 + R() * 18) * u * sc, wh = (10 + R() * 14) * u * sc, ty = base - wh;
        c.fillStyle = wallC; c.fillRect(x, ty, bw, wh + 40 * u * sc);
        var gable = R() < 0.5;
        c.fillStyle = slate;
        if (gable) poly(c, [x - 3 * u * sc, ty, x + bw + 3 * u * sc, ty, x + bw / 2, ty - rh * 1.4]); else poly(c, [x - 3 * u * sc, ty, x + bw + 3 * u * sc, ty, x + bw * 0.85, ty - rh, x + bw * 0.15, ty - rh]);
        c.fill();
        c.fillStyle = 'rgba(255,220,180,' + (0.25 - f * 0.12).toFixed(2) + ')'; if (gable) poly(c, [x - 3 * u * sc, ty, x + bw / 2, ty - rh * 1.4, x + bw * 0.5, ty]); else c.fillRect(x + bw * 0.15, ty - rh, bw * 0.35, rh); c.fill();
        c.strokeStyle = 'rgba(0,0,0,' + (0.08 + f * 0.1).toFixed(2) + ')'; c.lineWidth = max(0.5, 0.8 * u * sc);
        for (k = 1; k < 4; k++) { var ly = ty - rh * k / 4 * (gable ? 1.4 : 1); c.beginPath(); c.moveTo(x, ly); c.lineTo(x + bw, ly); c.stroke(); }
        if (R() < 0.7) { var chx = x + bw * (0.2 + R() * 0.6), chh = (14 + R() * 10) * u * sc, chw = (8 + R() * 6) * u * sc; c.fillStyle = mix(mix('#a08080', '#5a3a32', f), '#ffd8b0', 0.2 * (1 - f)); c.fillRect(chx, ty - rh - chh * 0.5, chw, chh); c.fillStyle = mix('#7a5a50', '#3a2a24', f); c.fillRect(chx - 1 * u * sc, ty - rh - chh * 0.5, chw + 2 * u * sc, 2.5 * u * sc); for (var p = 0; p < 2; p++) { c.fillStyle = mix('#c87a5a', '#7a4a3a', f); c.fillRect(chx + chw * (0.15 + p * 0.45), ty - rh - chh * 0.5 - 4 * u * sc, chw * 0.28, 4 * u * sc); } }
        if (R() < 0.4) { c.fillStyle = 'rgba(255,200,130,' + (0.6 * f).toFixed(2) + ')'; c.fillRect(x + bw * 0.3, ty + wh * 0.3, 4 * u * sc, 5 * u * sc); }
        x += bw + R() * 6 * u * sc;
      }
      c.fillStyle = 'rgba(255,215,175,' + (0.3 * (1 - f)).toFixed(2) + ')'; c.fillRect(0, base - 40 * u * sc, W, 40 * u * sc + 2);
    }
    /* laundry lines between near chimneys */
    var lines = [[W * 0.04, fy - H * 0.16, W * (port ? 0.46 : 0.3), fy - H * 0.13], [W * (port ? 0.55 : 0.66), fy - H * 0.17, W * 0.97, fy - H * 0.15]];
    for (i = 0; i < lines.length; i++) { var L = lines[i]; c.fillStyle = '#3a2e2a'; c.fillRect(L[0] - 2 * u, L[1], 4 * u, fy - L[1]); c.fillRect(L[2] - 2 * u, L[3], 4 * u, fy - L[3]); }
    /* near roof ridge / flat walkway where the cast stands */
    vgrad(c, W, H, fy, H, [[0, '#4a4e5a'], [1, '#2a2c36']]);
    c.fillStyle = '#5a5e6a'; c.fillRect(0, fy - 4 * u, W, 5 * u); c.fillStyle = '#ffd8b0'; c.globalAlpha = 0.35; c.fillRect(0, fy - 4 * u, W, 1.5 * u); c.globalAlpha = 1;
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 1 * u;
    for (var y = fy + 6 * u, row = 0; y < H; y += 12 * u, row++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (x = (row % 2) * 9 * u; x < W; x += 18 * u) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 12 * u); c.stroke(); } }
    vignette(c, W, H, 0.35);
    return { lines: lines, sun: [sx, sy], fy: fy, hz: hz };
  },
  dyn: function (g, W, H, t, opt, d) {
    var u = min(W, H) / 400, i, k;
    g.globalCompositeOperation = 'lighter';
    glowF(g, d.sun[0], d.sun[1], H * 0.35 * (1 + 0.03 * sin(t * 0.5)), '#ffd8a0', 0.18);
    g.globalCompositeOperation = 'source-over';
    /* laundry swaying */
    var cols = ['#e8e0d0', '#a8b8d0', '#d8a090', '#e8d8b0', '#b0c8a8'];
    for (i = 0; i < d.lines.length; i++) {
      var L = d.lines[i], sag = 16 * u;
      g.strokeStyle = '#3a2e2a'; g.lineWidth = 1 * u; g.beginPath(); g.moveTo(L[0], L[1]); g.quadraticCurveTo((L[0] + L[2]) / 2, (L[1] + L[3]) / 2 + sag * 2, L[2], L[3]); g.stroke();
      for (k = 1; k < 5; k++) {
        var f = k / 5, x = lerp(L[0], L[2], f), y = lerp(L[1], L[3], f) + sag * 4 * f * (1 - f), sw = sin(t * 1.8 + k + i) * 4 * u, w = 16 * u, h = (18 + (k % 3) * 6) * u;
        g.fillStyle = cols[(k + i * 2) % 5]; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2 + sw, y + h); g.lineTo(x - w / 2 + sw * 0.8, y + h * 0.95); g.closePath(); g.fill();
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x + w * 0.2, y, w * 0.3, h * 0.9);
      }
    }
    /* chimney smoke + birds */
    var R = RNG(37);
    for (i = 0; i < 4; i++) { var cx = W * (0.15 + R() * 0.7), cy = d.hz + R() * (d.fy - d.hz) * 0.6; for (k = 0; k < 4; k++) { var q = ((t * 0.12 + k / 4 + i * 0.3) % 1); g.fillStyle = 'rgba(220,200,200,' + (0.25 * (1 - q)).toFixed(3) + ')'; circ(g, cx + q * 30 * u + sin(t + k) * 3 * u, cy - q * 50 * u, (3 + q * 10) * u); g.fill(); } }
    g.strokeStyle = '#3a3440'; g.lineWidth = 1.4 * u;
    for (i = 0; i < 7; i++) {
      var P = 20 + R() * 10, q2 = ((t + R() * P) / P) % 1, bx = -20 * u + q2 * (W + 40 * u), by = H * (0.08 + R() * 0.22) + sin(q2 * 8 + i) * 8 * u, fl = sin(t * 9 + i * 2) * 3.5 * u;
      g.beginPath(); g.moveTo(bx - 6 * u, by - fl); g.quadraticCurveTo(bx - 3 * u, by - 2 * u, bx, by); g.quadraticCurveTo(bx + 3 * u, by - 2 * u, bx + 6 * u, by - fl); g.stroke();
    }
  }
};
/* ==== KESSEL REACH END ==== */

/* ---------- bg() ---------- */
var BGCACHE = [], BGMAX = 4;
// free every canvas a layer owns right away (iPhone Safari has a hard canvas-memory limit)
function freeCanvases(o, depth) {
  if (!o || depth > 3) return;
  if (typeof HTMLCanvasElement !== 'undefined' && o instanceof HTMLCanvasElement) { o.width = o.height = 0; return; }
  if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) freeCanvases(o[i], depth + 1); return; }
  if (typeof o === 'object') for (var k in o) if (o.hasOwnProperty(k)) freeCanvases(o[k], depth + 1);
}
function dropLayer(L) { freeCanvases(L.cv, 0); freeCanvases(L.data, 0); }
function buildLayer(name, W, H, dpr, key) {
  var cv = mk(W * dpr, H * dpr), c = cv.getContext('2d');
  c.scale(dpr, dpr);
  var data = {};
  try { data = BG[name].st(c, W, H, RNG(hashStr(name) + 7), dpr) || {}; } catch (e) { data = {}; data.err = e; }
  return { key: key, cv: cv, data: data };
}
function layerBlank(L) { // Safari stops drawing into new canvases once memory runs out: they come back empty
  try { var c = L.cv.getContext('2d'), w = L.cv.width, h = L.cv.height, pts = [[.5, .5], [.2, .8], [.8, .2]];
    for (var i = 0; i < pts.length; i++) if (c.getImageData(Math.floor(w * pts[i][0]), Math.floor(h * pts[i][1]), 1, 1).data[3] > 0) return false;
    return true; } catch (e) { return false; }
}
function getLayer(name, W, H, dpr) {
  // round the size up so small height changes (iPhone address bar) reuse the same layer
  W = Math.ceil(W / 16) * 16; H = Math.ceil(H / 32) * 32; dpr = Math.min(dpr, 1.5);
  var key = name + '|' + W + '|' + H + '|' + dpr;
  for (var i = 0; i < BGCACHE.length; i++) if (BGCACHE[i].key === key) return BGCACHE[i];
  while (BGCACHE.length >= BGMAX) dropLayer(BGCACHE.shift());
  var L = buildLayer(name, W, H, dpr, key);
  if (!L.data.err && layerBlank(L)) { // out of canvas memory: free everything we hold and try once more
    dropLayer(L); while (BGCACHE.length) dropLayer(BGCACHE.shift());
    L = buildLayer(name, W, H, dpr, key);
  }
  BGCACHE.push(L);
  return L;
}
function bg(name, g, W, H, t, opt) {
  if (!g) return;
  W = +W || 1; H = +H || 1; t = +t || 0; opt = opt || {};
  if (!BG.hasOwnProperty(name)) name = 'title';
  g.save();
  try {
    var dpr = dprOf(g), L = getLayer(name, Math.round(W), Math.round(H), dpr);
    g.drawImage(L.cv, 0, 0, W, H);
    if (!L.data.err) BG[name].dyn(g, W, H, t, opt, L.data);
  } catch (e) { rep(e); }
  g.restore();
}

/* ================================================================ PERSON */
function auraFx(g, col, t, cx, cy, rx, ry, n, back) {
  var rb = col === 'rainbow', base = rb ? rainbow(t) : normCol(col), i;
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
  if (back) {
    glowE(g, cx, cy, rx * 2.1, ry * 1.6, base, 0.55 + 0.12 * sin(t * 5));
    for (var layer = 0; layer < 2; layer++) {
      var sc = layer ? 0.62 : 1, alpha = layer ? 0.5 : 0.42;
      for (i = 0; i < n; i++) {
        var a = i / n * TAU + 0.2 + layer * 0.3, px = cx + cos(a) * rx * sc, py = cy + sin(a) * ry * sc;
        var L = (0.75 + 0.35 * sin(t * 9 + i * 1.9 + layer) + (sin(a) < 0 ? 0.45 : 0.1)) * rx * (layer ? 0.8 : 1);
        var dx = cos(a) * 0.35, dy = sin(a) * 0.35 - 1, dl = sqrt(dx * dx + dy * dy); dx /= dl; dy /= dl;
        var wv = sin(t * 7 + i * 2.3) * 0.3, w = rx * 0.3, nx = -dy, ny = dx;
        var c0 = rb ? rainbow(t, i * 26 + layer * 60) : (layer ? shade(base, 0.5) : base);
        g.fillStyle = rgba(c0, alpha);
        g.beginPath(); g.moveTo(px + nx * w, py + ny * w);
        g.quadraticCurveTo(px + dx * L * 0.6 + nx * w * (0.9 + wv), py + dy * L * 0.6 + ny * w * (0.9 + wv), px + dx * L + nx * w * wv * 2, py + dy * L + ny * w * wv * 2);
        g.quadraticCurveTo(px + dx * L * 0.6 - nx * w * (0.9 - wv), py + dy * L * 0.6 - ny * w * (0.9 - wv), px - nx * w, py - ny * w);
        g.closePath(); g.fill();
      }
    }
  } else {
    for (i = 0; i < 7; i++) {
      var q = ((t * 0.9 + i / 7) % 1), sd = (i % 2 ? 1 : -1), sx = cx + sd * rx * (1.05 + 0.25 * sin(i * 2.4 + t)), sy = cy + ry - q * ry * 2.4;
      g.fillStyle = rgba(rb ? rainbow(t, i * 50) : base, sin(q * PI) * 0.9);
      g.fillRect(sx - rx * 0.05, sy - rx * 0.05, rx * 0.1, rx * 0.16);
    }
  }
  g.globalCompositeOperation = op;
}

function slash(g, cx, cy, R, a0, a1, col, a) {
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
  var span = a1 - a0, i;
  if (g.createConicGradient) {
    var gr = g.createConicGradient(a0, cx, cy), f = min(0.999, span / TAU);
    gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(f * 0.6, rgba(col, 0.3 * a)); gr.addColorStop(f, rgba(col, 0.6 * a)); gr.addColorStop(min(1, f + 0.001), rgba(col, 0)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr;
    g.beginPath(); g.arc(cx, cy, R + 2, a0, a1); g.arc(cx, cy, R * 0.42, a1, a0, true); g.closePath(); g.fill();
  } else {
    for (i = 0; i < 6; i++) {
      var b0 = a0 + span * i / 6, b1 = a0 + span * (i + 1) / 6 + 0.02;
      g.fillStyle = rgba(col, 0.4 * (i + 1) / 6 * a);
      g.beginPath(); g.arc(cx, cy, R + 2, b0, b1); g.arc(cx, cy, R * 0.42, b1, b0, true); g.closePath(); g.fill();
    }
  }
  var c0 = a0 + span * 0.4;
  g.fillStyle = rgba('#ffffff', 0.85 * a);
  g.beginPath(); g.arc(cx, cy, R + 2, c0, a1); g.lineTo(cx + cos(a1) * (R - 2.5), cy + sin(a1) * (R - 2.5)); g.arc(cx, cy, R - 0.2, a1, c0, true); g.closePath(); g.fill();
  g.globalCompositeOperation = op;
}
function sigil(g, x, y, r, col, t, a, squash) {
  if (!(a > 0)) return;
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
  glow(g, x, y, r * 2.2, col, 0.55 * a);
  g.save(); g.translate(x, y); g.scale(squash, 1);
  g.strokeStyle = rgba(col, 0.9 * a); g.lineWidth = r * 0.09;
  circ(g, 0, 0, r); g.stroke();
  g.lineWidth = r * 0.06; circ(g, 0, 0, r * 0.72); g.stroke();
  g.beginPath();
  for (var i = 0; i < 3; i++) {
    var an = t * 2 + i * TAU / 3; g.moveTo(cos(an) * r * 0.72, sin(an) * r * 0.72);
    g.lineTo(cos(an + TAU / 3) * r * 0.72, sin(an + TAU / 3) * r * 0.72);
    an = -t * 2 + i * TAU / 3 + PI / 3; g.moveTo(cos(an) * r * 0.72, sin(an) * r * 0.72);
    g.lineTo(cos(an + TAU / 3) * r * 0.72, sin(an + TAU / 3) * r * 0.72);
  }
  for (i = 0; i < 12; i++) { var b = i / 12 * TAU - t * 1.5; g.moveTo(cos(b) * r * 0.8, sin(b) * r * 0.8); g.lineTo(cos(b) * r * 0.92, sin(b) * r * 0.92); }
  g.stroke();
  g.fillStyle = rgba('#ffffff', 0.85 * a); circ(g, 0, 0, r * 0.18); g.fill();
  g.restore();
  g.globalCompositeOperation = op;
}

function weaponDraw(g, type, wc, t2, lw, extra) {
  g.lineWidth = lw; g.strokeStyle = C(OUT);
  switch (type) {
    case 'sword':
      g.fillStyle = C('#2e2230'); g.fillRect(-1.1, -4.4, 2.2, 6.4); g.strokeRect(-1.1, -4.4, 2.2, 6.4);
      circ(g, 0, -5, 1.5); fillS(g, t2);
      poly(g, [-4.6, 1.8, 4.6, 1.8, 3.8, 3.6, -3.8, 3.6]); fillS(g, '#d9b25a');
      poly(g, [-1.9, 3.6, 1.9, 3.6, 1.7, 22.5, 0, 26.5, -1.7, 22.5]); fillS(g, wc);
      poly(g, [0, 3.6, 1.9, 3.6, 1.7, 22.5, 0, 26.5]); fillN(g, shade(wc, 0.5));
      g.strokeStyle = C(shade(wc, -0.3)); g.lineWidth = lw * 0.6; g.beginPath(); g.moveTo(0, 5); g.lineTo(0, 22); g.stroke();
      break;
    case 'staff':
      limb(g, 0, -13, 0, 19, 2.3, '#6a4628', lw);
      g.fillStyle = C('#8a6038'); g.fillRect(-0.4, -12, 0.8, 30);
      g.beginPath(); g.moveTo(-1.2, 18); g.quadraticCurveTo(-5.5, 22, -2.5, 28); g.moveTo(1.2, 18); g.quadraticCurveTo(5.5, 22, 2.5, 28); g.lineWidth = 1.6 + lw; g.strokeStyle = C(OUT); g.stroke(); g.lineWidth = 1.6; g.strokeStyle = C('#d9b25a'); g.stroke();
      g.lineWidth = lw; g.strokeStyle = C(OUT);
      glow(g, 0, 23.5, 9 + (extra || 0) * 10, wc, 0.6 + (extra || 0) * 0.4);
      circ(g, 0, 23.5, 3.2); fillS(g, wc);
      circ(g, -0.9, 22.5, 1.1); fillN(g, '#ffffff');
      break;
    case 'spear':
      limb(g, 0, -12, 0, 28, 1.9, '#7a5230', lw);
      g.fillStyle = C(t2); poly(g, [-1.2, 27, 1.2, 27, 2.2, 31.5, -2.2, 31.5]); g.fill();
      poly(g, [0, 28, 2.6, 32, 1.4, 38.5, 0, 41, -1.4, 38.5, -2.6, 32]); fillS(g, wc);
      poly(g, [0, 28, 2.6, 32, 1.4, 38.5, 0, 41]); fillN(g, shade(wc, 0.5));
      break;
    case 'club':
      limb(g, 0, -3, 0, 6, 2.3, '#5a3a22', lw);
      g.beginPath(); g.moveTo(-1.4, 5); g.lineTo(-3.6, 17); g.quadraticCurveTo(-3.8, 22.5, 0, 22.5); g.quadraticCurveTo(3.8, 22.5, 3.6, 17); g.lineTo(1.4, 5); g.closePath(); fillS(g, wc);
      g.beginPath(); g.moveTo(0.3, 6); g.lineTo(2.4, 17); g.quadraticCurveTo(2.6, 21, 0.3, 21.5); g.closePath(); fillN(g, shade(wc, 0.3));
      g.fillStyle = C('#9aa0b0'); g.fillRect(-2.8, 11, 5.6, 1.4); g.strokeRect(-2.8, 11, 5.6, 1.4);
      poly(g, [3.4, 15, 6, 16.2, 3.6, 17.4]); fillS(g, '#c8ccd8'); poly(g, [-3.4, 15, -6, 16.2, -3.6, 17.4]); fillS(g, '#c8ccd8'); poly(g, [3.2, 19.5, 5.6, 21, 2.6, 21.6]); fillS(g, '#c8ccd8');
      break;
    case 'daggers':
      g.fillStyle = C('#2e2230'); g.fillRect(-0.9, -2.8, 1.8, 4.4); g.strokeRect(-0.9, -2.8, 1.8, 4.4);
      poly(g, [-2.6, 1.4, 2.6, 1.4, 2.2, 2.6, -2.2, 2.6]); fillS(g, t2);
      poly(g, [-1.3, 2.6, 1.3, 2.6, 0.9, 11, 0, 13.5, -0.9, 11]); fillS(g, wc);
      poly(g, [0, 2.6, 1.3, 2.6, 0.9, 11, 0, 13.5]); fillN(g, shade(wc, 0.5));
      break;
    case 'bow':
      var pull = extra || 0;
      g.beginPath(); g.moveTo(-16, -4.5); g.quadraticCurveTo(-8, 1.5, 0, 1.6); g.quadraticCurveTo(8, 1.5, 16, -4.5);
      g.lineWidth = 2.6 + lw * 2; g.strokeStyle = C(OUT); g.stroke(); g.lineWidth = 2.6; g.strokeStyle = C(wc); g.stroke();
      g.lineWidth = 0.9; g.strokeStyle = C(shade(wc, 0.45)); g.stroke();
      circ(g, -16, -4.5, 1.2); fillN(g, t2); circ(g, 16, -4.5, 1.2); fillN(g, t2);
      g.strokeStyle = C('#efe8d8'); g.lineWidth = 0.7; g.beginPath(); g.moveTo(-16, -4.5); g.lineTo(0, -4.5 - pull); g.lineTo(16, -4.5); g.stroke();
      if (pull > 0.5) {
        g.strokeStyle = C('#6a4628'); g.lineWidth = 1; g.beginPath(); g.moveTo(0, -4.5 - pull); g.lineTo(0, 9); g.stroke();
        poly(g, [0, 12, 1.5, 8.5, -1.5, 8.5]); g.fillStyle = C('#d8dce8'); g.fill();
        poly(g, [0, -4.5 - pull, 1.4, -2.5 - pull, 0, -3 - pull, -1.4, -2.5 - pull]); g.fillStyle = C(t2); g.fill();
      }
      g.lineWidth = lw; g.strokeStyle = C(OUT);
      break;
    case 'fists':
      circ(g, 0, 0.4, 3.3); fillS(g, wc);
      g.beginPath(); g.moveTo(-2.4, 1.6); g.lineTo(2.4, 1.6); g.stroke();
      circ(g, -1, -0.6, 1); fillN(g, shade(wc, 0.5));
      break;
  }
}

function personDraw(g, x, y, s, look, o) {
  var t = +o.t || 0, face = o.face < 0 ? -1 : 1, walk = +o.walk || 0;
  var sw = (typeof o.swing === 'number' && o.swing >= 0 && o.swing <= 1) ? o.swing : -1;
  var hurt = +o.hurt || 0;
  if (hurt > 0) setTint(hurt > 0.45 ? '#ffffff' : '#ff3a4a', hurt > 0.45 ? min(0.88, hurt) : hurt * 1.5);
  else if (o.dim) setTint('#14102a', 0.5); else setTint(null, 0);
  var al = o.alpha == null ? 1 : clamp01(+o.alpha); if (!(al > 0)) return;
  g.globalAlpha *= al;
  var hair = normCol(look.hair || '#2b2233'), style = look.hairStyle || 'short', skin = normCol(look.skin || '#f6d2b4');
  var top = normCol(look.top || '#33415e'), top2 = normCol(look.top2 || '#d9b25a'), pants = normCol(look.pants || '#262a3a');
  var eyeC = normCol(look.eye || '#4a8ad8'), weapon = look.weapon || 'none', female = !!look.female;
  var wc = normCol(look.weaponCol || (weapon === 'none' ? '#7fe6ff' : weapon === 'club' ? '#8a5a32' : weapon === 'bow' ? '#8a5a32' : weapon === 'staff' ? '#9a6aff' : weapon === 'fists' ? '#9aa4b8' : '#d8e0ec'));
  var cape = look.cape ? normCol(look.cape) : null, shoes = normCol(look.shoes || '#2a2230');
  var seed = (hashStr(hair + top + style) % 997) / 97;
  var moving = walk !== 0;
  g.translate(x, y); g.scale(s, s);
  shadowE(g, 0, 0, 12, 3.2);
  g.scale(face, 1);
  var lw = 1.45 / sqrt(max(0.5, s));
  g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = C(OUT);
  var breath = sin(t * 2.4 + seed);
  var bob = moving ? -abs(cos(walk)) * 2 : breath * 0.45;
  var act = sw >= 0 ? sin(clamp01(sw) * PI) : 0;
  var heavy = weapon === 'club' || weapon === 'spear' || weapon === 'staff';
  var auraCol = o.aura;
  var hy = -39.5 + bob, sy = -26.5 + bob, wy = -16 + bob, hem = -10.5 + bob * 0.6;
  var sway = sin(t * 2.1 + seed) * 1.1 + (moving ? -2 - sin(walk * 2) * 1.2 : 0) - act * 1.5;

  if (auraCol) auraFx(g, auraCol, t, 0, -28, 14, 25, 16, true);

  /* --- arm angles --- */
  var thF = -0.28 + breath * 0.03, thB = 0.22 - breath * 0.03, rel = 0, shF = 0, ext = 0;
  if (moving) { thF = -0.3 - sin(walk) * (heavy ? 0.45 : 0.85); thB = 0.2 + sin(walk) * 0.85; }
  var relIdle = { sword: -2.27, club: -2.4, daggers: -1.9, staff: PI - thF, spear: PI - thF, bow: -PI / 2 - thF, fists: 0, none: 0 }[weapon];
  if (relIdle === undefined) { weapon = 'none'; relIdle = 0; }
  rel = relIdle;
  var trail = null, castA = 0, flash = 0, punch = 0, bowPull = 0, arcR = 0;
  var isArc = weapon === 'sword' || weapon === 'club' || weapon === 'daggers';
  if (sw >= 0) {
    if (isArc) {
      var th0 = thF + TAU, rUp = weapon === 'daggers' ? 3.4 : 2.5, rEnd = 5.9, relS = weapon === 'daggers' ? -0.5 : -0.25;
      if (sw < 0.28) { var k = easeInOut(sw / 0.28); thF = lerp(th0, rUp, k); rel = lerp(relIdle, relS, k); }
      else if (sw < 0.62) { k = easeOut((sw - 0.28) / 0.34); thF = lerp(rUp, rEnd, k); rel = relS; }
      else { k = easeInOut((sw - 0.62) / 0.38); thF = lerp(rEnd, th0, k); rel = lerp(relS, relIdle, k); }
      if (sw > 0.3 && sw < 0.9) {
        var ta = sw < 0.62 ? 1 : 1 - (sw - 0.62) / 0.28;
        arcR = 9 + (weapon === 'sword' ? 26 : weapon === 'club' ? 22 : 13);
        trail = [max(rUp, thF - 1.9), min(thF, rEnd), ta];
      }
    } else if (weapon === 'spear') {
      if (sw < 0.3) { k = easeInOut(sw / 0.3); thF = lerp(thF, -PI / 2 + 0.15, k); rel = lerp(relIdle, 0, k); shF = -3 * k; }
      else if (sw < 0.5) { k = easeOut((sw - 0.3) / 0.2); thF = -PI / 2 + 0.15; rel = 0; shF = lerp(-3, 8, k); }
      else { k = easeInOut((sw - 0.5) / 0.5); thF = lerp(-PI / 2 + 0.15, thF, k); rel = lerp(0, relIdle, k); shF = lerp(8, 0, k); }
      if (sw > 0.32 && sw < 0.75) trail = 'thrust';
    } else if (weapon === 'fists') {
      if (sw < 0.25) { k = easeInOut(sw / 0.25); thF = lerp(thF, 0.6, k); shF = -2 * k; }
      else if (sw < 0.45) { k = easeOut((sw - 0.25) / 0.2); thF = lerp(0.6, -PI / 2, k); shF = lerp(-2, 5, k); ext = 2 * k; }
      else { k = easeInOut((sw - 0.45) / 0.55); thF = lerp(-PI / 2, thF, k); shF = lerp(5, 0, k); ext = 2 * (1 - k); }
      punch = sw > 0.35 && sw < 0.8 ? 1 - (sw - 0.35) / 0.45 : 0;
    } else if (weapon === 'bow') {
      k = easeInOut(min(1, sw / 0.18)); var thA = lerp(thF, -PI / 2, k);
      if (sw > 0.8) thA = lerp(-PI / 2, thF, easeInOut((sw - 0.8) / 0.2));
      thF = thA; rel = -PI / 2 - thF;
      bowPull = sw < 0.55 ? easeOut(sw / 0.55) * 9 : 0;
      thB = lerp(thB, -1.25, k * (sw < 0.6 ? 1 : 0.3));
      if (sw >= 0.55 && sw < 0.8) trail = 'arrow';
    } else { /* none / staff : cast */
      if (sw < 0.25) { k = easeInOut(sw / 0.25); thF = lerp(thF, 0.75, k); shF = -1.5 * k; castA = k * 0.6; }
      else if (sw < 0.42) { k = easeOut((sw - 0.25) / 0.17); thF = lerp(0.75, -PI / 2 - 0.12, k); shF = lerp(-1.5, 3, k); castA = 0.6 + 0.4 * k; ext = 1.5 * k; }
      else if (sw < 0.78) { thF = -PI / 2 - 0.12; shF = 3; castA = 1; ext = 1.5; }
      else { k = easeInOut((sw - 0.78) / 0.22); thF = lerp(-PI / 2 - 0.12, thF, k); shF = lerp(3, 0, k); castA = 1 - k; ext = 1.5 * (1 - k); }
      flash = sw > 0.32 && sw < 0.62 ? sin((sw - 0.32) / 0.3 * PI) : 0;
      if (weapon === 'staff') rel = PI - thF;
      thB = lerp(thB, 0.55, castA);
    }
  }
  var lean = (moving ? 0.08 : 0) + act * (weapon === 'bow' ? 0 : 0.07);

  g.save(); g.translate(0, -12); g.rotate(lean); g.translate(0, 12);
  /* --- cape (behind) --- */
  if (cape) {
    var fl = moving ? 3 + sin(walk * 2) * 1.5 : sin(t * 1.8 + seed) * 1;
    g.beginPath(); g.moveTo(4.5, sy + 0.5); g.quadraticCurveTo(-3, sy - 1.5, -6.5, sy + 2);
    g.bezierCurveTo(-9 - fl, -14, -11 - fl * 1.6, -6, -12 - fl * 2, -1.5);
    g.quadraticCurveTo(-8 - fl, -3.5, -5 - fl * 0.5, -0.8); g.quadraticCurveTo(-1, -3.5, 2.5, -1.5);
    g.lineTo(6, sy + 6); g.closePath(); fillS(g, shade(cape, -0.32));
    g.beginPath(); g.moveTo(4.5, sy + 0.5); g.quadraticCurveTo(-3, sy - 1.5, -6.5, sy + 2);
    g.bezierCurveTo(-8 - fl, -14, -9 - fl * 1.4, -7, -9.5 - fl * 1.7, -2.6); g.quadraticCurveTo(-4, -4, 2, -3); g.lineTo(5, sy + 6); g.closePath(); fillN(g, cape);
  }

  /* --- back hair --- */
  hairBack(g, style, hy, hair, top2, sway, lw, cape || shade(top, -0.15), look);


  /* back arm */
  g.save(); g.translate(-3, sy + 2.4); g.rotate(thB);
  limb(g, 0, 0, 0, 7.4, 3.6, shade(top, -0.3), lw);
  circ(g, 0, 8.8, 2.1); fillS(g, shade(skin, -0.18));
  if (weapon === 'daggers') { g.save(); g.translate(0, 8.8); g.rotate(-1.6 + (sw >= 0 ? -act * 1.2 : 0)); weaponDraw(g, 'daggers', shade(wc, -0.15), top2, lw); g.restore(); circ(g, 0, 8.8, 2.1); fillS(g, shade(skin, -0.18)); }
  g.restore();
  g.restore();

  /* legs */
  var legs = [[-2.7, walk + PI, true], [2.5, walk, false]];
  for (var li = 0; li < 2; li++) {
    var L = legs[li], hx = L[0], hpy = -13 + bob * 0.8, fx = hx, fy = 0;
    if (moving) { fx = hx + sin(L[1]) * 5.5; fy = -max(0, cos(L[1])) * 3.5; }
    else if (sw >= 0 && li === 1 && weapon !== 'bow') fx = hx + act * 3;
    else if (sw >= 0 && li === 0) fx = hx - act * 2;
    var kx = (hx + fx) / 2 + 1.3, ky = (hpy + fy - 2.4) / 2;
    var pc = L[2] ? shade(pants, -0.25) : pants;
    limb2(g, hx, hpy, kx, ky, fx, fy - 2.4, 4.4, pc, lw);
    g.beginPath(); g.moveTo(fx - 2.4, fy - 0.2); g.lineTo(fx - 2.2, fy - 3.4); g.quadraticCurveTo(fx + 1, fy - 4.2, fx + 3.6, fy - 1.6); g.quadraticCurveTo(fx + 4, fy, fx + 2.8, fy); g.closePath();
    fillS(g, L[2] ? shade(shoes, -0.2) : shoes);
    g.fillStyle = C(shade(shoes, 0.35)); g.fillRect(fx - 1.6, fy - 3.2, 2.6, 0.7);
  }

  g.save(); g.translate(0, -12); g.rotate(lean); g.translate(0, 12);
  /* torso */
  g.fillStyle = C(shade(skin, -0.2)); g.fillRect(-1.8, sy - 2.5, 4, 3.5);
  g.beginPath();
  g.moveTo(-5, sy); g.lineTo(5, sy); g.quadraticCurveTo(7.2, sy + 0.8, 6.6, sy + 5);
  g.lineTo(5.3, wy); g.lineTo(6.8, hem); g.quadraticCurveTo(0, hem + 1.8, -6.8, hem);
  g.lineTo(-5.3, wy); g.lineTo(-6.6, sy + 5); g.quadraticCurveTo(-7.2, sy + 0.8, -5, sy); g.closePath();
  g.fillStyle = C(top); g.fill();
  g.save(); g.clip();
  g.fillStyle = C(shade(top, -0.3)); g.fillRect(-8, sy - 1, 5.2, 20);
  g.fillStyle = C(shade(top, 0.18)); g.fillRect(3.2, sy, 1.4, 16);
  g.fillStyle = C(shade(pants, -0.1)); g.fillRect(-8, wy - 1.4, 16, 2.6);
  g.fillStyle = C(top2); g.fillRect(-8, hem - 1.2, 16, 1.4);
  g.restore();
  g.stroke();
  g.strokeStyle = C(top2); g.lineWidth = 0.9;
  g.beginPath(); g.moveTo(-3, sy + 0.2); g.lineTo(1.2, sy + 4.5); g.lineTo(4.2, sy + 0.2); g.moveTo(1.2, sy + 4.5); g.lineTo(1.6, hem); g.stroke();
  g.fillStyle = C(shade(skin, -0.1)); poly(g, [-2.4, sy + 0.1, 1.2, sy + 3.8, 3.6, sy + 0.1]); g.fill();
  g.fillStyle = C(top2); g.fillRect(0.4, wy - 1.3, 2.4, 2.4); g.strokeStyle = C(OUT); g.lineWidth = lw * 0.6; g.strokeRect(0.4, wy - 1.3, 2.4, 2.4);
  g.lineWidth = lw; g.strokeStyle = C(OUT);
  if (cape) {
    g.beginPath(); g.moveTo(-6.4, sy + 3.2); g.quadraticCurveTo(-6.8, sy - 1.5, -1, sy - 1); g.quadraticCurveTo(5, sy - 1.5, 6.4, sy + 2.2); g.quadraticCurveTo(2, sy + 3.5, -1, sy + 2.4); g.closePath(); fillS(g, cape);
    circ(g, 2.6, sy + 1.6, 1.3); fillS(g, top2);
  }

  /* head */
  var chin = female ? 11.8 : 12.3;
  headPath(g, hy, chin, female);
  g.fillStyle = C(skin); g.fill();
  g.save(); g.clip(); g.fillStyle = C(shade(skin, -0.16)); ell(g, -11, hy + 3, 6, 11); g.fill(); g.fillStyle = C(shade(skin, -0.22)); g.fillRect(-14, hy + 9.5, 30, 5); g.restore();
  headPath(g, hy, chin, female); g.stroke();
  /* ear */
  if (style !== 'long' && style !== 'hood') { ell(g, -4.6, hy + 2.8, 2.2, 3); fillS(g, skin); g.beginPath(); g.arc(-4.4, hy + 2.8, 1.1, -1, 1.5); g.stroke(); }
  /* face */
  var blink = ((t + seed * 3.3) % 4.1) < 0.13, squint = hurt > 0.25;
  var eh = female ? 3.3 : 2.75, ew = female ? 2.15 : 2.05;
  drawEye(g, 7.2, hy + 3.4, ew, eh, eyeC, blink, squint, !!look.glowEyes, female, false, lw, t);
  drawEye(g, 0.4, hy + 3.4, ew * 0.82, eh, eyeC, blink, squint, !!look.glowEyes, female, true, lw, t);
  g.strokeStyle = C(shade(skin, -0.35)); g.lineWidth = 0.7; g.beginPath(); g.moveTo(10.1, hy + 5.6); g.lineTo(10.6, hy + 6.8); g.lineTo(9.9, hy + 7); g.stroke();
  if (female) { g.fillStyle = 'rgba(255,110,130,0.3)'; ell(g, 8, hy + 7.4, 1.8, 0.9); g.fill(); ell(g, 0.2, hy + 7.4, 1.4, 0.9); g.fill(); }
  var mx = 6.2, my = hy + 9.2;
  if (look.beard) {
    g.strokeStyle = C(OUT); g.lineWidth = lw;
    g.beginPath(); g.moveTo(-6, hy + 5); g.quadraticCurveTo(-3, hy + 10, 0, hy + 10.5); g.quadraticCurveTo(4, hy + 9, 5, hy + 8.3); g.quadraticCurveTo(8, hy + 8.8, 10.8, hy + 6.8);
    g.quadraticCurveTo(10, hy + 12.5, 4.5, hy + 14.2); g.quadraticCurveTo(-3, hy + 14, -8, hy + 6); g.closePath(); fillS(g, hair);
    g.fillStyle = C(shade(hair, 0.25)); ell(g, 4, hy + 11.5, 3, 1); g.fill();
  }
  g.strokeStyle = C('#5a2a34'); g.lineWidth = 0.75;
  if (o.talk) {
    var op = 0.35 + abs(sin(t * 13)) * 1.5 * (0.6 + 0.4 * sin(t * 4.3));
    ell(g, mx, my + 0.2, 1.4, op); g.fillStyle = C('#5a2030'); g.fill(); g.stroke();
    if (op > 0.8) { g.fillStyle = C('#e87a8a'); ell(g, mx, my + op * 0.5, 0.8, op * 0.35); g.fill(); }
  } else if (sw >= 0 && act > 0.4) {
    g.beginPath(); g.moveTo(mx - 1.5, my - 0.3); g.lineTo(mx + 1.5, my - 0.3); g.lineTo(mx + 0.4, my + 1.4); g.closePath(); g.fillStyle = C('#5a2030'); g.fill(); g.stroke();
  } else if (hurt > 0.2) {
    g.beginPath(); g.moveTo(mx - 1.5, my + 0.5); g.lineTo(mx - 0.5, my - 0.3); g.lineTo(mx + 0.5, my + 0.5); g.lineTo(mx + 1.5, my - 0.3); g.stroke();
  } else {
    g.beginPath(); g.moveTo(mx - 1.3, my - 0.1); g.quadraticCurveTo(mx, my + 0.5, mx + 1.3, my - 0.3); g.stroke();
  }
  g.lineWidth = lw; g.strokeStyle = C(OUT);

  /* front hair */
  hairFront(g, style, hy, hair, top2, sway, lw, cape || shade(top, -0.15), skin);
  /* brows */
  if (style !== 'hood') {
    g.strokeStyle = C(shade(hair, -0.35)); g.lineWidth = female ? 0.75 : 1.15;
    var bU = (sw >= 0 ? 0.6 : 0) + (hurt > 0.2 ? -0.6 : 0);
    g.beginPath(); g.moveTo(5.2, hy - 0.3 + bU * 0.3); g.lineTo(9.6, hy - 0.9 - bU * 0.3);
    g.moveTo(-1.4, hy - 0.9 - bU * 0.3); g.lineTo(2, hy - 0.4 + bU * 0.3); g.stroke();
    g.lineWidth = lw; g.strokeStyle = C(OUT);
  }
  if (look.horns) {
    for (var hI = 0; hI < 2; hI++) {
      var hx2 = hI ? 5 : -5, hs = hI ? 1 : 0.85;
      g.beginPath(); g.moveTo(hx2 - 2.2 * hs, hy - 9); g.quadraticCurveTo(hx2 - 3 * hs, hy - 17 * hs, hx2 - 7 * hs, hy - 20 * hs);
      g.quadraticCurveTo(hx2 - 1 * hs, hy - 16 * hs, hx2 + 2 * hs, hy - 10); g.closePath(); fillS(g, hI ? '#2e2436' : '#241c2c');
      g.strokeStyle = C('#6a5a78'); g.lineWidth = 0.6; g.beginPath(); g.moveTo(hx2 - 1 * hs, hy - 10); g.quadraticCurveTo(hx2 - 2 * hs, hy - 15 * hs, hx2 - 5.5 * hs, hy - 18.5 * hs); g.stroke();
      g.lineWidth = lw; g.strokeStyle = C(OUT);
    }
  }
  if (look.crown) {
    var cy0 = hy - 11.5 - (style === 'spiky' ? 3 : style === 'mohawk' ? 2 : 0);
    g.save(); g.translate(1, cy0); g.rotate(0.08);
    poly(g, [-6, 0, 6, 0, 6.6, -5.5, 3.2, -2.6, 0, -7, -3.2, -2.6, -6.6, -5.5]); fillS(g, '#f0c040');
    g.fillStyle = C('#fff2a0'); g.fillRect(-5.5, -1.4, 11, 0.9);
    circ(g, 0, -1.8, 1.1); fillN(g, '#e83a5a'); circ(g, -4, -1.6, 0.7); fillN(g, '#5ac8ff'); circ(g, 4, -1.6, 0.7); fillN(g, '#5ac8ff');
    g.restore();
  }

  /* front arm + weapon */
  g.save(); g.translate(3.2 + shF, sy + 2.4); g.rotate(thF);
  var aL = 7.6 + ext;
  limb(g, 0, 0, 0, aL, 3.8, top, lw);
  limb(g, 0, aL - 1.4, 0, aL - 0.2, 4.1, top2, lw * 0.6);
  var handY = aL + 1.4;
  if (weapon !== 'none' && weapon !== 'fists') {
    g.save(); g.translate(0, handY); g.rotate(rel);
    weaponDraw(g, weapon, wc, top2, lw, weapon === 'bow' ? bowPull : castA);
    g.restore();
    circ(g, 0, handY, 2.3); fillS(g, skin);
  } else if (weapon === 'fists') {
    g.save(); g.translate(0, handY); weaponDraw(g, 'fists', wc, top2, lw); g.restore();
  } else {
    if (castA > 0.3) { ell(g, 0, handY + 0.4, 2.1, 2.9); fillS(g, skin); g.beginPath(); g.moveTo(-1.2, handY + 2.6); g.lineTo(-1.2, handY + 3.6); g.moveTo(0.2, handY + 2.9); g.lineTo(0.2, handY + 4); g.moveTo(1.4, handY + 2.6); g.lineTo(1.4, handY + 3.5); g.lineWidth = 0.9; g.strokeStyle = C(skin); g.stroke(); g.lineWidth = lw; g.strokeStyle = C(OUT); }
    else { circ(g, 0, handY, 2.3); fillS(g, skin); }
  }
  /* swing trail (in shoulder frame is awkward; we restore first) */
  var handWX = 0, handWY = handY;
  g.restore();
  var shX = 3.2 + shF, shY = sy + 2.4;
  var hwx = shX - sin(thF) * handY, hwy = shY + cos(thF) * handY;
  if (trail && trail.length) {
    var a0 = trail[0] + PI / 2, a1 = trail[1] + PI / 2, ta2 = trail[2];
    if (a1 > a0 + 0.05) {
      slash(g, shX, shY, arcR, a0, a1, weapon === 'club' ? '#ffd8a0' : wc, ta2);
    }
  } else if (trail === 'thrust') {
    var op3 = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    g.strokeStyle = rgba(wc, 0.6); g.lineWidth = 1.2;
    g.beginPath(); for (var q = -1; q <= 1; q++) { g.moveTo(hwx + 8, hwy + q * 2.6); g.lineTo(hwx + 36, hwy + q * 2.6 - 1); } g.stroke();
    glow(g, hwx + 40, hwy - 1, 8, wc, 0.6);
    g.globalCompositeOperation = op3;
  } else if (trail === 'arrow') {
    var qq = (sw - 0.55) / 0.25, op4 = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    g.strokeStyle = rgba('#ffffff', 0.8 * (1 - qq)); g.lineWidth = 1.2; g.beginPath(); g.moveTo(hwx + 12 + qq * 40, hwy); g.lineTo(hwx + 30 + qq * 60, hwy); g.stroke();
    g.globalCompositeOperation = op4;
  }
  if (punch > 0) {
    var op5 = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    g.strokeStyle = rgba(wc, punch); g.lineWidth = 1.4; circ(g, hwx + 3, hwy, 4 + (1 - punch) * 9); g.stroke();
    glow(g, hwx + 3, hwy, 10, '#ffffff', punch * 0.7);
    g.globalCompositeOperation = op5;
  }
  if (castA > 0 && (weapon === 'none' || weapon === 'staff')) {
    var px2 = hwx, py2 = hwy;
    if (weapon === 'staff') { px2 = hwx; py2 = hwy - 23.5; }
    var sq = sw < 0.25 ? 1 : lerp(1, 0.38, clamp01((sw - 0.25) / 0.17));
    var sx2 = px2 + (weapon === 'none' ? 4 * (1 - sq) + 2 : 0);
    sigil(g, sx2, py2, 4 + 5 * castA, wc, t * 3, castA, sq);
    if (flash > 0) {
      var op6 = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
      glow(g, sx2 + 4, py2, 26 * flash, wc, 0.8 * flash);
      glow(g, sx2 + 2, py2, 10 * flash, '#ffffff', flash);
      g.strokeStyle = rgba('#ffffff', 0.8 * flash); g.lineWidth = 1;
      g.beginPath();
      for (var ri = 0; ri < 8; ri++) { var ra = ri / 8 * TAU + 0.2; g.moveTo(sx2 + 2 + cos(ra) * 6, py2 + sin(ra) * 6); g.lineTo(sx2 + 2 + cos(ra) * (10 + 14 * flash), py2 + sin(ra) * (10 + 14 * flash)); }
      g.stroke();
      g.globalCompositeOperation = op6;
    }
  }
  g.restore();
  if (auraCol) auraFx(g, auraCol, t, 0, -27, 14, 26, 0, false);
}

function headPath(g, hy, chin, female) {
  g.beginPath(); g.moveTo(-12.4, hy); g.ellipse(0, hy, 12.4, 12, 0, PI, TAU);
  g.bezierCurveTo(12.4, hy + 6.5, 9, hy + chin - 1.2, female ? 3.5 : 4.5, hy + chin);
  g.bezierCurveTo(-2, hy + chin + 0.3, -12.4, hy + 8, -12.4, hy); g.closePath();
}
function drawEye(g, cx, cy, w, h, col, blink, squint, glowing, female, far, lw, t) {
  if (blink || squint) {
    g.strokeStyle = C(OUT); g.lineWidth = 1;
    g.beginPath();
    if (squint) { g.moveTo(cx - w, cy - h * 0.5); g.lineTo(cx + w * 0.6, cy); g.lineTo(cx - w, cy + h * 0.4); }
    else { g.moveTo(cx - w * 1.1, cy + 0.2); g.quadraticCurveTo(cx, cy + h * 0.45, cx + w * 1.1, cy - 0.1); }
    g.stroke(); g.lineWidth = lw; return;
  }
  g.fillStyle = C('#fbf8ff'); ell(g, cx, cy, w * 1.05, h); g.fill();
  var ix = cx + 0.25 * w, iy = cy + 0.15 * h;
  if (glowing) {
    glow(g, ix, iy, w * 3.5, col, 0.6);
    g.fillStyle = C(shade(col, 0.2)); ell(g, ix, iy, w * 0.8, h * 0.86); g.fill();
    g.fillStyle = C('#ffffff'); ell(g, ix, iy, w * 0.35, h * 0.45); g.fill();
  } else {
    g.fillStyle = C(col); ell(g, ix, iy, w * 0.8, h * 0.86); g.fill();
    g.fillStyle = C(shade(col, -0.45)); g.beginPath(); g.ellipse(ix, iy, w * 0.8, h * 0.86, 0, PI * 1.02, TAU - 0.02); g.fill();
    g.fillStyle = C(shade(col, 0.4)); ell(g, ix, iy + h * 0.5, w * 0.5, h * 0.22); g.fill();
    g.fillStyle = C('#140c1e'); ell(g, ix + 0.1 * w, iy - 0.05 * h, w * 0.34, h * 0.46); g.fill();
    g.fillStyle = '#ffffff'; circ(g, ix + w * 0.32, iy - h * 0.38, w * 0.3); g.fill();
    circ(g, ix - w * 0.3, iy + h * 0.38, w * 0.13); g.fill();
  }
  g.strokeStyle = C(OUT); g.lineWidth = female ? 1.25 : 1.05;
  g.beginPath(); g.moveTo(cx - w * 1.15, cy - h * 0.55); g.quadraticCurveTo(cx, cy - h * 1.22, cx + w * 1.2, cy - h * 0.72); g.stroke();
  if (female) { g.beginPath(); g.moveTo(cx + w * 1.1, cy - h * 0.72); g.lineTo(cx + w * 1.65, cy - h * 1.05); g.stroke(); }
  g.lineWidth = 0.55; g.beginPath(); g.moveTo(cx - w * 0.6, cy + h * 0.98); g.lineTo(cx + w * 0.6, cy + h * 0.94); g.stroke();
  g.lineWidth = lw;
}

function capPath(g, hy, tips) {
  g.beginPath(); g.moveTo(-13.4, hy + 6);
  g.bezierCurveTo(-15.2, hy - 12, -4, hy - 16.6, 2.5, hy - 15.2);
  g.bezierCurveTo(11, hy - 14.2, 15.2, hy - 6, 13.6, hy + 1);
  for (var i = 0; i < tips.length; i += 2) g.lineTo(tips[i], hy + tips[i + 1]);
  g.lineTo(-13.4, hy + 6); g.closePath();
}
var TIPS_SHORT = [13, 6.5, 10.6, -2.4, 9.6, 1, 7, -3.4, 4.2, 2.2, 1.8, -3, -1.2, 1.3, -3.8, -2.4, -7, 3, -9.6, -0.8, -12, 5.5];
var TIPS_SPIKY = [13.6, 8, 10.6, -2.8, 10.2, 2.6, 6.8, -3.8, 4.4, 3.2, 1.6, -3.4, -1.8, 2.4, -4, -2.6, -7.6, 4, -9.8, -1, -12.6, 7];
function hairHighlight(g, hy, hair) {
  g.strokeStyle = C(shade(hair, 0.4)); g.lineWidth = 1.2;
  g.beginPath(); g.arc(1, hy - 1.5, 10.8, PI * 1.12, PI * 1.36); g.moveTo(cos(PI * 1.44) * 10.8 + 1, sin(PI * 1.44) * 10.8 + hy - 1.5); g.arc(1, hy - 1.5, 10.8, PI * 1.44, PI * 1.6); g.stroke();
}
function hairBack(g, style, hy, hair, t2, sway, lw, hood, look) {
  var dk = shade(hair, -0.22), i;
  g.strokeStyle = C(OUT); g.lineWidth = lw;
  switch (style) {
    case 'bald': case 'mohawk': return;
    case 'spiky':
      g.beginPath();
      var n = 7;
      for (i = 0; i <= n; i++) {
        var a = PI * 0.78 + i / n * PI * 1.0, r = 13.2, a2 = a + PI / n * 0.5, r2 = 20 + (i % 2) * 2.5;
        var sx = cos(a2) * r2 + (a2 < PI * 1.4 ? sway * 0.8 : sway * 0.3), sy = sin(a2) * r2 * 0.95;
        if (i === 0) g.moveTo(cos(a) * r, hy - 1 + sin(a) * r); else g.lineTo(cos(a) * r, hy - 1 + sin(a) * r);
        if (i < n) g.lineTo(sx - 1, hy - 1 + sy);
      }
      g.lineTo(-11, hy + 9); g.closePath(); fillS(g, dk);
      return;
    case 'long':
      g.beginPath(); g.moveTo(-6, hy - 12); g.bezierCurveTo(-16, hy - 8, -16 + sway * 0.5, hy + 12, -14 + sway, hy + 26);
      g.lineTo(-10 + sway, hy + 23); g.lineTo(-7 + sway, hy + 27); g.lineTo(-3 + sway * 0.8, hy + 23); g.lineTo(0 + sway * 0.6, hy + 26);
      g.bezierCurveTo(4, hy + 18, 8, hy + 12, 10, hy + 4); g.closePath(); fillS(g, dk);
      break;
    case 'pony':
      g.beginPath(); g.moveTo(-8, hy - 11); g.bezierCurveTo(-20, hy - 12, -18 + sway, hy + 2, -19 + sway * 1.6, hy + 18);
      g.quadraticCurveTo(-15 + sway, hy + 8, -14 + sway * 0.5, hy + 12); g.quadraticCurveTo(-14, hy + 0, -10, hy - 4); g.closePath(); fillS(g, dk);
      g.fillStyle = C(shade(hair, 0.15)); g.beginPath(); g.moveTo(-10, hy - 9); g.quadraticCurveTo(-17, hy - 6, -17 + sway, hy + 8); g.quadraticCurveTo(-14, hy - 2, -10, hy - 6); g.fill();
      ell(g, -11.4, hy - 7.6, 1.8, 2.6, 0.5); fillS(g, t2);
      break;
    case 'bun':
      circ(g, -4.5, hy - 14, 5.8); fillS(g, dk);
      g.strokeStyle = C(shade(hair, 0.25)); g.lineWidth = 0.8; g.beginPath(); g.arc(-4.5, hy - 14, 3.6, PI * 0.9, PI * 1.7); g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = lw;
      break;
    case 'twin':
      for (i = 0; i < 2; i++) {
        var bx = i ? 9.5 : -11, dir = i ? 1 : -1;
        g.beginPath(); g.moveTo(bx - 2.5, hy - 8); g.bezierCurveTo(bx + dir * 9, hy - 6, bx + dir * 6 + sway, hy + 10, bx + dir * 4 + sway * 1.4, hy + 24);
        g.quadraticCurveTo(bx + dir * 1 + sway, hy + 12, bx + 2.5 * -dir, hy + 0); g.closePath(); fillS(g, dk);
        ell(g, bx, hy - 7.5, 1.9, 2.4, dir * 0.4); fillS(g, t2);
      }
      break;
    case 'hood':
      g.beginPath(); g.moveTo(6, hy - 14); g.bezierCurveTo(-8, hy - 20, -22, hy - 10, -20 + sway, hy + 2);
      g.quadraticCurveTo(-15, hy + 4, -12, hy + 14); g.lineTo(8, hy + 14); g.closePath(); fillS(g, shade(hood, -0.25));
      return;
  }
  g.beginPath(); g.ellipse(-1.2, hy - 0.8, 14, 13.6, 0, 0, TAU); g.moveTo(-14, hy); g.quadraticCurveTo(-14.5, hy + 8, -10.5, hy + 10.5); g.lineTo(-4, hy + 6);
  fillS(g, dk);
}
function hairFront(g, style, hy, hair, t2, sway, lw, hood, skin) {
  g.strokeStyle = C(OUT); g.lineWidth = lw;
  switch (style) {
    case 'bald':
      g.fillStyle = 'rgba(255,255,255,0.35)'; ell(g, 2.5, hy - 8.5, 5, 2.2, -0.2); g.fill();
      return;
    case 'mohawk':
      g.save(); g.beginPath(); g.ellipse(0, hy, 12.4, 12, 0, PI, TAU); g.clip();
      g.fillStyle = C(mix(skin, hair, 0.3)); g.fillRect(-13, hy - 13, 26, 8.5); g.restore();
      g.beginPath(); g.moveTo(-10, hy - 7);
      var pts = [[-12.5, -13], [-7, -10.5], [-8.5, -18.5], [-3, -12.5], [-2.5, -21], [2, -13.5], [4, -20.5], [6.5, -12.4], [10, -16.5], [9, -9]];
      for (var i = 0; i < pts.length; i++) g.lineTo(pts[i][0] + (pts[i][1] < -15 ? sway * 0.5 : 0), hy + pts[i][1]);
      g.quadraticCurveTo(0, hy - 10, -10, hy - 7); g.closePath(); fillS(g, hair);
      g.strokeStyle = C(shade(hair, 0.4)); g.lineWidth = 0.9; g.beginPath(); g.moveTo(-6, hy - 12.5); g.lineTo(-2.4, hy - 18); g.moveTo(1.5, hy - 14); g.lineTo(3.6, hy - 18); g.stroke();
      return;
    case 'hood':
      g.beginPath(); g.ellipse(0.5, hy - 0.5, 15.6, 15.2, 0, 0, TAU); g.ellipse(3, hy + 3.2, 11.2, 11.6, 0, 0, TAU);
      g.fillStyle = C(hood); g.fill('evenodd'); g.stroke();
      g.save(); g.beginPath(); g.ellipse(3, hy + 3.2, 11.2, 11.6, 0, 0, TAU); g.clip();
      g.fillStyle = C(hair); g.beginPath(); g.moveTo(-9, hy - 9); g.lineTo(13, hy - 9); g.lineTo(12, hy - 1); g.lineTo(9.5, hy - 4); g.lineTo(7.5, hy + 0.5); g.lineTo(4.5, hy - 3.5); g.lineTo(2, hy + 1); g.lineTo(-1, hy - 3); g.lineTo(-4, hy + 1.5); g.lineTo(-9, hy); g.closePath(); g.fill();
      g.fillStyle = 'rgba(20,10,30,0.22)'; g.beginPath(); g.ellipse(3, hy + 3.2, 11.2, 11.6, 0, PI, TAU); g.ellipse(4, hy + 6.5, 12, 11, 0, 0, TAU); g.fill('evenodd');
      g.restore();
      g.strokeStyle = C(shade(hood, 0.3)); g.lineWidth = 0.8; g.beginPath(); g.arc(0.5, hy - 0.5, 13.5, PI * 1.15, PI * 1.55); g.stroke();
      g.strokeStyle = C(OUT); g.lineWidth = lw;
      return;
  }
  capPath(g, hy, style === 'spiky' ? TIPS_SPIKY : TIPS_SHORT);
  fillS(g, hair);
  g.save(); capPath(g, hy, style === 'spiky' ? TIPS_SPIKY : TIPS_SHORT); g.clip();
  g.fillStyle = C(shade(hair, -0.2)); ell(g, -12, hy + 2, 6, 10); g.fill();
  g.restore();
  hairHighlight(g, hy, hair);
  g.strokeStyle = C(OUT); g.lineWidth = lw;
  if (style === 'long' || style === 'twin') {
    g.beginPath(); g.moveTo(11.5, hy - 2); g.quadraticCurveTo(14.5, hy + 8, 12.5 + sway * 0.3, hy + 17); g.quadraticCurveTo(11.2, hy + 9, 9.8, hy + 4); g.closePath(); fillS(g, hair);
  }
  if (style === 'bun') { ell(g, -4.6, hy - 11.2, 2.4, 1.2, 0.2); fillS(g, t2); }
}

function person(g, x, y, s, look, o) {
  if (!g) return;
  look = look || {}; o = o || {}; s = +s || 1;
  g.save();
  try { personDraw(g, +x || 0, +y || 0, s, look, o); } catch (e) { rep(e); }
  g.restore();
  setTint(null, 0);
}

/* ================================================================ ENEMY */
function crownAt(g, x, y, sc, lw) {
  g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(0.1);
  g.lineWidth = lw / sc; g.strokeStyle = C(OUT);
  poly(g, [-6, 0, 6, 0, 6.8, -6, 3.2, -2.8, 0, -7.5, -3.2, -2.8, -6.8, -6]); fillS(g, '#f0c040');
  g.fillStyle = C('#fff2a0'); g.fillRect(-5.5, -1.5, 11, 0.9);
  circ(g, 0, -2, 1.2); fillN(g, '#e83a5a'); circ(g, -4.2, -1.8, 0.8); fillN(g, '#5ac8ff'); circ(g, 4.2, -1.8, 0.8); fillN(g, '#5ac8ff');
  g.restore();
}
function mEye(g, x, y, rx, ry, col, glowing, lw) {
  if (glowing) glow(g, x, y, rx * 4, col, 0.55);
  ell(g, x, y, rx, ry); g.fillStyle = C(glowing ? col : '#1d1526'); g.fill();
  g.fillStyle = '#ffffff'; circ(g, x + rx * 0.3, y - ry * 0.35, max(rx, ry) * 0.32); g.fill();
}
function trailArc(g, cx, cy, R, a0, a1, col, a) { if (a1 > a0 + 0.05) slash(g, cx, cy, R, a0, a1, col, a); }
function impact(g, x, y, t, col) {
  var q = (t * 3) % 1, op = g.globalCompositeOperation;
  g.fillStyle = rgba('#c8b8a0', 0.5 * (1 - q));
  for (var i = 0; i < 4; i++) { circ(g, x + (i - 1.5) * 6 * (0.6 + q), y - 2 - q * 6 * (i % 2 + 1), 3 + q * 4); g.fill(); }
  g.globalCompositeOperation = 'lighter';
  g.strokeStyle = rgba(col || '#ffffff', 0.7 * (1 - q)); g.lineWidth = 1.2; ell(g, x, y, 6 + q * 16, 2 + q * 5); g.stroke();
  g.globalCompositeOperation = op;
}

var EN = {};
EN.slime = {
  col: '#5fd06a', sh: 15, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, sx = 1, sy = 1, lift = 0, lean = 0;
    if (P.mv) { var hop = max(0, sin(ph)), land = max(0, -sin(ph)); lift = hop * 12; sx = 1 + land * 0.22 - hop * 0.1; sy = 1 / sx; }
    else if (P.w) { sx = 1.26 + 0.04 * sin(t * 30); sy = 0.74; }
    else if (P.a) { sx = 0.84; sy = 1.22; lean = 0.22; lift = 3; }
    else { var b = sin(t * 3 + ph * 0.2); sx = 1 + b * 0.05; sy = 1 - b * 0.05; }
    g.save(); g.translate(0, -lift); g.rotate(lean); g.scale(sx, sy);
    function bp() { g.beginPath(); g.moveTo(-18, 0); g.bezierCurveTo(-19, -15, -9, -26, 0, -26); g.bezierCurveTo(9, -26, 19, -15, 18, 0); g.quadraticCurveTo(0, 2.5, -18, 0); g.closePath(); }
    bp(); g.save(); g.clip();
    g.fillStyle = C(shade(col, -0.32)); g.fillRect(-20, -28, 40, 32);
    g.fillStyle = C(col); ell(g, -2, -13, 16, 12.5); g.fill();
    g.fillStyle = C(shade(col, 0.28)); ell(g, -5, -17, 9, 6, -0.3); g.fill();
    g.fillStyle = rgba(shade(col, -0.5), 0.45); circ(g, -4, -8, 4); g.fill(); circ(g, 2, -5, 2); g.fill();
    g.restore();
    bp(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.85)'; ell(g, -9, -18.5, 4, 2.2, -0.7); g.fill(); circ(g, -4, -22, 1.2); g.fill();
    var ey = P.w ? -11 : -13;
    mEye(g, 4, ey, 2.2, P.w ? 2.4 : 3.4, '#1d1526', false); mEye(g, 11, ey, 2.2, P.w ? 2.4 : 3.4, '#1d1526', false);
    g.strokeStyle = C(OUT); g.lineWidth = P.lw;
    if (P.w || P.a) { g.beginPath(); g.moveTo(1.5, ey - 5); g.lineTo(6, ey - 3.6); g.moveTo(13.5, ey - 5); g.lineTo(9, ey - 3.6); g.stroke(); }
    if (P.a) { ell(g, 8, -6, 3.2, 2.6); g.fillStyle = C('#5a1a2a'); g.fill(); g.stroke(); g.fillStyle = '#fff'; poly(g, [6, -8.4, 7.2, -8.4, 6.6, -6.6]); g.fill(); }
    else { g.beginPath(); g.moveTo(5.5, -7); g.quadraticCurveTo(7.5, -5.2, 9.5, -7); g.stroke(); }
    g.fillStyle = C(shade(col, -0.1)); ell(g, -12, 1, 2, 1); g.fill();
    g.restore();
    if (P.w) glow(g, 0, -10, 26, col, 0.25 + 0.15 * sin(t * 20));
    return [2, -26 * sy - lift + 1, 0.75];
  }
};
EN.bat = {
  col: '#6a4a9a', sh: 9, draw: function (g, P) {
    var t = P.t, col = P.col, lw = P.lw;
    var hy = -28 + (P.a ? 4 : sin(t * 3 + P.ph * 0.3) * 3), f = sin(t * (P.w ? 24 : 15) + P.ph);
    g.save();
    if (P.a) { g.translate(6, 0); g.rotate(0.35); }
    if (P.w) { g.translate(-3, -3); f = 0.8 + 0.2 * f; }
    var wc = shade(col, -0.25);
    for (var d = -1; d <= 1; d += 2) {
      var fx = f * 11;
      g.beginPath(); g.moveTo(d * 4, hy - 3); g.lineTo(d * 13, hy - 9 - fx * 0.6); g.lineTo(d * 25, hy - 4 - fx);
      g.quadraticCurveTo(d * 22, hy + 1 - fx * 0.6, d * 19, hy + 3 - fx * 0.5); g.quadraticCurveTo(d * 16, hy + 0 - fx * 0.3, d * 13.5, hy + 4 - fx * 0.25);
      g.quadraticCurveTo(d * 10, hy + 1, d * 6, hy + 4); g.closePath();
      g.strokeStyle = C(OUT); g.lineWidth = lw; fillS(g, d < 0 ? shade(wc, -0.2) : wc);
      g.strokeStyle = C(shade(col, 0.25)); g.lineWidth = 0.8; g.beginPath();
      g.moveTo(d * 13, hy - 9 - fx * 0.6); g.lineTo(d * 19, hy + 3 - fx * 0.5); g.moveTo(d * 13, hy - 9 - fx * 0.6); g.lineTo(d * 13.5, hy + 4 - fx * 0.25); g.stroke();
    }
    g.strokeStyle = C(OUT); g.lineWidth = lw;
    poly(g, [-6, hy - 4, -7, hy - 14, -2, hy - 7]); fillS(g, col); poly(g, [6, hy - 4, 7.5, hy - 14, 2.5, hy - 7]); fillS(g, col);
    g.fillStyle = C('#e88aa8'); poly(g, [5.8, hy - 6, 6.8, hy - 11.5, 3.6, hy - 7]); g.fill();
    circ(g, 0, hy, 8.5); fillS(g, col);
    g.fillStyle = C(shade(col, 0.3)); ell(g, 0.5, hy + 3, 5, 4); g.fill();
    g.fillStyle = C(shade(col, 0.35)); poly(g, [-3, hy - 8, -1, hy - 11, 0.5, hy - 8, 2.5, hy - 10.5, 3.5, hy - 7.5]); g.fill();
    mEye(g, -1, hy - 2, 1.7, 2.1, '#ff3a4a', true); mEye(g, 4.5, hy - 2, 1.7, 2.1, '#ff3a4a', true);
    g.strokeStyle = C(OUT); g.lineWidth = lw;
    if (P.a || P.w) { ell(g, 2, hy + 3.5, 2.6, 1.8); fillS(g, '#4a1020'); }
    else { g.beginPath(); g.moveTo(-0.5, hy + 3); g.quadraticCurveTo(2, hy + 4.5, 4.5, hy + 3); g.stroke(); }
    g.fillStyle = '#ffffff'; poly(g, [0.2, hy + 2.8, 1.2, hy + 2.8, 0.7, hy + 5]); g.fill(); poly(g, [3, hy + 2.8, 4, hy + 2.8, 3.5, hy + 5]); g.fill();
    g.restore();
    return [1, hy - 9, 0.55];
  }
};
EN.wolf = {
  col: '#5a6a8a', sh: 18, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, run = P.mv, cr = P.w ? 4 : 0, lu = P.a ? 1 : 0;
    var by = -17 + cr + (run ? -abs(sin(ph)) * 2 : sin(t * 2.5) * 0.4), dk = shade(col, -0.3), lt = shade(col, 0.4);
    g.save(); if (lu) { g.translate(4, -2); g.rotate(-0.08); }
    function leg(x, off, far, hind) {
      var a = run ? sin(ph + off) * 0.75 : 0;
      if (lu) a = hind ? 0.7 : -0.9;
      if (P.w) a = hind ? -0.25 : 0.25;
      var kx = x + sin(a) * 5 + (hind ? -2 : 1), ky = by + 9 - (hind ? 1 : 0);
      var fx = x + sin(a) * 9 + (hind ? -1 : 1), fy = -(run ? max(0, cos(ph + off)) * 2.5 : 0);
      if (lu && !hind) fy = -6;
      limb2(g, x, by + 3, kx, ky, fx, fy - 1, far ? 3.6 : 4, far ? dk : col, lw);
      ell(g, fx + 1, fy - 1, 2.6, 1.5); fillS(g, far ? dk : col);
    }
    leg(6, PI, true, false); leg(-11, 0, true, true);
    var tw = sin(t * 5 + ph) * (run ? 4 : 2);
    g.beginPath(); g.moveTo(-13, by - 4); g.bezierCurveTo(-20, by - 8, -24, by - 12 + tw, -29, by - 10 + tw);
    g.quadraticCurveTo(-24, by - 6 + tw * 0.5, -25, by - 2 + tw * 0.4); g.quadraticCurveTo(-19, by - 2, -13, by + 1); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(-29, by - 10 + tw); g.quadraticCurveTo(-26, by - 7 + tw, -25.5, by - 4 + tw * 0.5); g.lineTo(-23, by - 8 + tw); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-14, by - 3); g.quadraticCurveTo(-6, by - 10, 6, by - 9); g.lineTo(13, by - 7);
    g.quadraticCurveTo(16, by + 3, 8, by + 6); g.quadraticCurveTo(-4, by + 4, -14, by + 4); g.quadraticCurveTo(-17, by, -14, by - 3); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(10, by + 4); g.quadraticCurveTo(-2, by + 6, -12, by + 3.5); g.quadraticCurveTo(-2, by + 2, 10, by + 1); g.fill();
    g.fillStyle = C(dk); g.beginPath(); g.moveTo(-12, by - 4); for (var i = 0; i < 6; i++) { g.lineTo(-10 + i * 3.4, by - 9.5 - (i % 2) * 1.5 - (i > 1 && i < 5 ? 1 : 0)); g.lineTo(-8.5 + i * 3.4, by - 7.5); } g.lineTo(9, by - 7); g.lineTo(-12, by - 4); g.fill();
    leg(9, 0, false, false); leg(-8, PI, false, true);
    var hx = 14 + lu * 3, hy = by - 9 + cr * 0.6 + (P.w ? 3 : 0);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(8, hy - 2); g.lineTo(5, hy + 6); g.lineTo(8, hy + 4); g.lineTo(9, hy + 9); g.lineTo(12, hy + 4); g.lineTo(14, hy + 8); g.lineTo(15, hy + 2); g.closePath(); g.fill(); g.stroke();
    poly(g, [hx - 4, hy - 4, hx - 3.5, hy - 12, hx, hy - 6]); fillS(g, dk);
    poly(g, [hx - 1, hy - 5, hx + 1, hy - 12.5, hx + 3.5, hy - 5]); fillS(g, col);
    g.fillStyle = C('#e88aa8'); poly(g, [hx + 0.2, hy - 6, hx + 1.2, hy - 10.5, hx + 2.6, hy - 6]); g.fill();
    var jaw = P.a ? 0.45 : P.w ? 0.12 : 0;
    g.save(); g.translate(hx + 3, hy + 1.5); g.rotate(jaw);
    poly(g, [0, 0, 9, 0.5, 8, 2.6, 0, 3]); fillS(g, shade(col, 0.15));
    if (jaw > 0) { g.fillStyle = '#ffffff'; poly(g, [3, 0, 4, 0, 3.5, -1.6]); g.fill(); poly(g, [6, 0.2, 7, 0.2, 6.5, -1.4]); g.fill(); }
    g.restore();
    g.beginPath(); g.moveTo(hx - 6, hy); g.quadraticCurveTo(hx - 5, hy - 6, hx + 1, hy - 5.5); g.lineTo(hx + 5, hy - 3.5); g.lineTo(hx + 11.5, hy - 1.6); g.quadraticCurveTo(hx + 12.6, hy + 0.5, hx + 11, hy + 1.6); g.lineTo(hx + 3, hy + 2); g.quadraticCurveTo(hx - 4, hy + 4, hx - 6, hy); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(hx + 3, hy + 1.8); g.lineTo(hx + 11, hy + 1.4); g.lineTo(hx + 10, hy + 0.2); g.lineTo(hx + 3, hy); g.fill();
    circ(g, hx + 11.6, hy - 1.4, 1.2); g.fillStyle = C('#1d1526'); g.fill();
    var ec = '#ffe04a';
    glow(g, hx + 1.5, hy - 2.3, 6, ec, 0.55 + (P.w ? 0.3 : 0));
    g.fillStyle = C(ec); poly(g, [hx - 0.6, hy - 2, hx + 1.6, hy - 3.6, hx + 3.6, hy - 2.6, hx + 1.4, hy - 1.2]); g.fill();
    g.fillStyle = '#1d1526'; g.fillRect(hx + 1.2, hy - 3.2, 0.8, 1.8);
    g.strokeStyle = C(OUT); g.lineWidth = lw * 0.9; g.beginPath(); g.moveTo(hx - 1, hy - 3.6); g.lineTo(hx + 3.8, hy - 3.2); g.stroke(); g.lineWidth = lw;
    g.restore();
    return [hx + 1 + lu * 4, hy - 9, 0.5];
  }
};
function goblinBase(g, P, archer) {
  var t = P.t, ph = P.ph, col = P.col, lw = P.lw, bob = P.mv ? -abs(sin(ph)) * 2 : sin(t * 3) * 0.5;
  var cloth = archer ? '#3a5a32' : '#7a5232', dk = shade(col, -0.3);
  var th = -0.4, rel = -2.3, trail = null, pull = 0;
  if (archer) {
    rel = -PI / 2 - th;
    if (P.w) { th = -PI / 2; rel = 0; pull = 7 + sin(t * 25) * 0.4; }
    else if (P.a) { th = -PI / 2; rel = 0; trail = 'arrow'; }
  } else {
    if (P.w) { th = 2.75; rel = -0.3; }
    else if (P.a) { th = 5.7; rel = -0.2; trail = [3.2, 5.7]; }
  }
  g.save(); g.translate(-2.5, -18 + bob); g.rotate(P.w && archer ? -1.3 : P.mv ? sin(ph) * 0.7 : 0.3);
  limb(g, 0, 0, 0, 6, 3, dk, lw); circ(g, 0, 7.5, 2); fillS(g, dk); g.restore();
  for (var i = 0; i < 2; i++) {
    var hx = i ? 2.6 : -2.6, a = P.mv ? sin(ph + i * PI) * 0.7 : 0, fx = hx + sin(a) * 4 + (P.a && i ? 3 : 0), fy = P.mv ? -max(0, cos(ph + i * PI)) * 2.5 : 0;
    limb(g, hx, -9 + bob, fx, fy - 1.5, 3.4, i ? col : dk, lw);
    ell(g, fx + 1, fy - 1.1, 2.6, 1.5); fillS(g, '#4a3020');
  }
  ell(g, 0, -15 + bob, 6.5, 6.5); fillS(g, col);
  g.fillStyle = C(shade(col, 0.2)); ell(g, 1.5, -15 + bob, 3.5, 4); g.fill();
  g.beginPath(); g.moveTo(-6.5, -13 + bob); g.lineTo(6.5, -13 + bob); g.lineTo(7, -7 + bob); g.lineTo(5, -9 + bob); g.lineTo(3, -6.5 + bob); g.lineTo(1, -9 + bob); g.lineTo(-1.5, -6 + bob); g.lineTo(-3.5, -9 + bob); g.lineTo(-6, -6.5 + bob); g.closePath(); fillS(g, cloth);
  g.strokeStyle = C('#c8a060'); g.lineWidth = 1.1; g.beginPath(); g.moveTo(-6, -12.6 + bob); g.lineTo(6.2, -13.4 + bob); g.moveTo(-5, -19 + bob); g.lineTo(5, -11 + bob); g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = lw;
  var hy = -28 + bob, hx2 = 2;
  var es = sin(t * 2) * 0.1;
  poly(g, [hx2 - 7, hy - 1, hx2 - 18, hy - 6 + es * 10, hx2 - 6, hy + 3]); fillS(g, dk);
  ell(g, hx2, hy, 9.5, 8.5); fillS(g, col);
  g.save(); ell(g, hx2, hy, 9.5, 8.5); g.clip(); g.fillStyle = C(dk); ell(g, hx2 - 8, hy + 3, 5, 8); g.fill(); g.restore();
  if (archer) {
    g.beginPath(); g.moveTo(hx2 - 10, hy + 4); g.bezierCurveTo(hx2 - 12, hy - 12, hx2 + 4, hy - 14, hx2 + 10, hy - 4); g.lineTo(hx2 + 8, hy - 3); g.quadraticCurveTo(hx2, hy - 9, hx2 - 6, hy + 2); g.closePath(); fillS(g, cloth);
    poly(g, [hx2 - 9, hy - 4, hx2 - 20, hy - 9, hx2 - 8, hy - 9]); fillS(g, shade(cloth, -0.2));
  }
  poly(g, [hx2 + 7, hy - 2, hx2 + 19, hy - 8 - es * 10, hx2 + 8, hy + 2.5]); fillS(g, col);
  g.fillStyle = C('#d87a7a'); poly(g, [hx2 + 9, hy - 1, hx2 + 16, hy - 6, hx2 + 9, hy + 1]); g.fill();
  var ey = hy - 1;
  for (var e = 0; e < 2; e++) {
    var ex = hx2 + (e ? 6.8 : 1.2);
    ell(g, ex, ey, 2, 2.4); g.fillStyle = C('#ffe04a'); g.fill(); g.lineWidth = lw * 0.6; g.stroke();
    g.fillStyle = '#1d1526'; g.fillRect(ex - 0.3 + 0.4, ey - 1.6, 0.8, 3.2);
  }
  g.lineWidth = lw;
  g.beginPath(); g.moveTo(hx2 - 1, ey - 3.2); g.lineTo(hx2 + 3.2, ey - 2); g.moveTo(hx2 + 9, ey - 3.4); g.lineTo(hx2 + 5, ey - 2.2); g.stroke();
  poly(g, [hx2 + 4.5, ey + 0.5, hx2 + 9.5, ey + 3.5, hx2 + 4.5, ey + 3.5]); fillS(g, shade(col, 0.1));
  g.beginPath(); g.moveTo(hx2 - 1, hy + 4.5); g.quadraticCurveTo(hx2 + 4, hy + (P.a ? 8.5 : 6.5), hx2 + 8, hy + 4.2); g.closePath(); fillS(g, '#3a1018');
  g.fillStyle = '#ffffff'; poly(g, [hx2, hy + 4.6, hx2 + 1.4, hy + 4.8, hx2 + 0.8, hy + 6]); g.fill(); poly(g, [hx2 + 5.6, hy + 4.6, hx2 + 7, hy + 4.4, hx2 + 6.3, hy + 5.8]); g.fill();
  g.save(); g.translate(3, -18 + bob); g.rotate(th);
  limb(g, 0, 0, 0, 6.5, 3.2, col, lw);
  g.save(); g.translate(0, 8); g.rotate(rel);
  weaponDraw(g, archer ? 'bow' : 'club', '#8a5a32', '#c8a060', lw, pull);
  g.restore();
  circ(g, 0, 8, 2.2); fillS(g, col);
  g.restore();
  if (trail === 'arrow') {
    var q = (t * 3) % 1, op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    g.strokeStyle = rgba('#ffffff', 0.8 * (1 - q)); g.lineWidth = 1.3; g.beginPath(); g.moveTo(15 + q * 30, -18 + bob); g.lineTo(30 + q * 50, -18 + bob); g.stroke();
    g.globalCompositeOperation = op;
  } else if (trail) trailArc(g, 3, -18 + bob, 29, trail[0] + PI / 2, trail[1] + PI / 2, '#ffd8a0', 1);
  if (P.a && !archer) impact(g, 24, 0, t, '#ffe0a0');
  return [hx2, hy - 8, 0.6];
}
EN.goblin = { col: '#6ab04a', sh: 11, draw: function (g, P) { return goblinBase(g, P, false); } };
EN.archer = { col: '#7ab85a', sh: 11, draw: function (g, P) { return goblinBase(g, P, true); } };

EN.golem = {
  col: '#8a8272', sh: 20, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, rc = '#4af0ff', dk = shade(col, -0.35), lt = shade(col, 0.3);
    var rg = 0.55 + 0.25 * sin(t * 3) + (P.w ? 0.45 : 0), st = P.mv ? sin(ph) : 0;
    g.save(); g.rotate(st * 0.05);
    for (var i = 0; i < 2; i++) {
      var lx = i ? 2 : -10, ly = P.mv ? -max(0, sin(ph + i * PI)) * 3 : 0;
      g.beginPath(); g.rect(lx, -15 + ly, 8, 15); fillS(g, i ? col : dk);
      g.fillStyle = C(i ? lt : col); g.fillRect(lx, -15 + ly, 8, 2);
    }
    var crouch = P.a ? 3 : P.w ? -2 : 0;
    g.translate(0, crouch);
    function arm(sx, sy, ang, far) {
      g.save(); g.translate(sx, sy); g.rotate(ang);
      poly(g, [-4.5, -2, 4.5, -2, 4, 12, -4, 12]); fillS(g, far ? dk : col);
      poly(g, [-6, 11, 6, 11, 6.5, 23, -6.5, 23]); fillS(g, far ? shade(dk, -0.1) : col);
      g.fillStyle = C(far ? col : lt); g.fillRect(-6, 11, 12, 2.2);
      g.strokeStyle = rgba(rc, (far ? 0.5 : 0.95) * min(1, rg)); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(-4, 16); g.lineTo(0, 18); g.lineTo(4, 16); g.moveTo(0, 18); g.lineTo(0, 21); g.stroke();
      g.strokeStyle = C(OUT); g.lineWidth = lw;
      g.restore();
    }
    var aF = P.w ? PI - 0.25 : P.a ? -1.0 : 0.12 + st * 0.2, aB = P.w ? PI + 0.2 : P.a ? -0.7 : -0.1 - st * 0.2;
    arm(-12, -38, aB, true);
    poly(g, [-14, -14, -16, -36, -10, -45, 10, -46, 16, -37, 14, -14, 6, -11, -6, -11]); fillS(g, col);
    g.fillStyle = C(lt); poly(g, [-10, -45, 10, -46, 16, -37, 6, -38, -14, -37]); g.fill();
    g.fillStyle = C(dk); poly(g, [-14, -14, -15.5, -30, -9, -22, -6, -11]); g.fill();
    g.strokeStyle = C(shade(col, -0.5)); g.lineWidth = 0.8; g.beginPath(); g.moveTo(8, -36); g.lineTo(10, -30); g.lineTo(8, -25); g.moveTo(-10, -20); g.lineTo(-6, -17); g.stroke();
    g.fillStyle = C('#5a9a4a'); ell(g, -8, -44, 5, 2); g.fill(); ell(g, 7, -45.5, 4, 1.6); g.fill();
    var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    glow(g, 0, -28, 14, rc, 0.45 * rg);
    g.strokeStyle = rgba(rc, min(1, rg)); g.lineWidth = 1.4;
    g.beginPath(); circ(g, 0, -28, 4.5); g.stroke();
    g.beginPath(); g.moveTo(0, -36); g.lineTo(0, -32.5); g.moveTo(0, -23.5); g.lineTo(0, -18); g.moveTo(-8, -28); g.lineTo(-4.5, -28); g.moveTo(4.5, -28); g.lineTo(9, -28); g.moveTo(-3, -18); g.lineTo(3, -18); g.stroke();
    g.globalCompositeOperation = op; g.strokeStyle = C(OUT); g.lineWidth = lw;
    poly(g, [-4, -44, -3, -53, 8, -54, 9, -44]); fillS(g, col);
    g.fillStyle = C(lt); poly(g, [-3, -53, 8, -54, 8.5, -51, -3, -50.5]); g.fill();
    glow(g, 5, -48, 8, rc, 0.6 * rg);
    g.fillStyle = C(rc); g.fillRect(1, -49, 6.5, 1.8);
    arm(12, -38, aF, false);
    g.restore();
    if (P.a) impact(g, 22, 0, t, rc);
    if (P.w) { g.fillStyle = rgba(rc, 0.8); for (i = 0; i < 6; i++) { var q = ((t * 1.5 + i / 6) % 1); g.fillRect(-14 + i * 5, -10 - q * 40, 1.5, 1.5); } }
    return [2.5, -54 + crouch, 0.75];
  }
};
EN.knight = {
  col: '#2a2438', sh: 14, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, lt = shade(col, 0.32), dk = shade(col, -0.3), red = '#ff3040', i;
    var bob = P.mv ? -abs(sin(ph)) * 1.5 : sin(t * 2) * 0.4;
    for (i = 0; i < 7; i++) { var q = ((t * 0.7 + i / 7) % 1); g.fillStyle = rgba('#3a1a4a', 0.45 * (1 - q)); circ(g, -6 - q * 20 + sin(t * 2 + i) * 2, -14 - q * 18 - i % 3 * 3, 3 + q * 7); g.fill(); }
    var cw = sin(t * 2 + ph * 0.3) * 1.5;
    g.beginPath(); g.moveTo(-6, -40 + bob); g.quadraticCurveTo(-13, -22, -15 + cw, -4);
    for (i = 0; i < 5; i++) g.lineTo(-15 + cw + i * 3.4 + 1.7, -2 - (i % 2) * 4 + (i === 4 ? 1 : 0));
    g.lineTo(2, -14); g.closePath(); fillS(g, '#3a1424');
    var thF = -0.3, rel = -2.27, tr = null;
    if (P.w) { thF = 2.6; rel = -0.25; } else if (P.a) { thF = 5.75; rel = -0.25; tr = [2.9, 5.75]; }
    g.save(); g.translate(-3, -33 + bob); g.rotate(P.w ? 0.8 : 0.25 + (P.mv ? sin(ph) * 0.5 : 0));
    limb(g, 0, 0, 0, 9, 4, dk, lw); circ(g, 0, 10.5, 2.6); fillS(g, dk); g.restore();
    for (i = 0; i < 2; i++) {
      var hx = i ? 2.6 : -2.8, a = P.mv ? sin(ph + i * PI) * 0.6 : 0, fx = hx + sin(a) * 6 + (P.a ? (i ? 4 : -3) : 0), fy = P.mv ? -max(0, cos(ph + i * PI)) * 3 : 0;
      limb2(g, hx, -17 + bob, (hx + fx) / 2 + 1.5, (-17 + bob + fy) / 2, fx, fy - 2, 4.6, i ? col : dk, lw);
      circ(g, (hx + fx) / 2 + 1.5, (-17 + bob + fy) / 2, 2.3); fillS(g, i ? lt : col);
      poly(g, [fx - 2.6, fy, fx - 2.4, fy - 3.4, fx + 3.2, fy - 2.6, fx + 4.2, fy]); fillS(g, i ? col : dk);
    }
    g.beginPath(); g.moveTo(-6.5, -37 + bob); g.lineTo(6.5, -37 + bob); g.lineTo(6, -22 + bob); g.lineTo(7.5, -15 + bob); g.lineTo(-7.5, -15 + bob); g.lineTo(-6, -22 + bob); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); poly(g, [1, -36 + bob, 6, -36 + bob, 5.5, -24 + bob, 1, -26 + bob]); g.fill();
    g.strokeStyle = C(lt); g.lineWidth = 0.7; g.beginPath(); g.moveTo(0, -36 + bob); g.lineTo(0, -24 + bob); g.moveTo(-6, -22 + bob); g.lineTo(6, -22 + bob); g.stroke();
    g.strokeStyle = C(OUT); g.lineWidth = lw;
    g.fillStyle = C('#5a1424'); g.fillRect(-7, -19 + bob, 14, 2.4);
    glow(g, 0, -30 + bob, 6, red, 0.35 + 0.2 * sin(t * 4));
    g.fillStyle = C(red); poly(g, [0, -32.5 + bob, 1.6, -30 + bob, 0, -27.5 + bob, -1.6, -30 + bob]); g.fill();
    var hy = -45 + bob;
    g.beginPath(); g.moveTo(-6, hy + 7); g.lineTo(-6.5, hy - 2); g.quadraticCurveTo(-6, hy - 8.5, 1, hy - 8.5); g.quadraticCurveTo(7.5, hy - 8, 7.5, hy - 1); g.lineTo(7, hy + 5); g.lineTo(4, hy + 8); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(1, hy - 8.3); g.quadraticCurveTo(6.5, hy - 7.6, 7.2, hy - 2); g.lineTo(4, hy - 3); g.closePath(); g.fill();
    poly(g, [-2, hy - 7.5, -10, hy - 15, -4, hy - 6]); fillS(g, dk); poly(g, [3, hy - 8, 2, hy - 17, 6, hy - 7]); fillS(g, col);
    glow(g, 4.5, hy - 0.5, 10, red, 0.6 + 0.2 * sin(t * 5) + (P.w ? 0.3 : 0));
    g.fillStyle = C('#0a0510'); g.fillRect(-1, hy - 2, 8.4, 3);
    g.fillStyle = C(red); g.fillRect(1.5, hy - 1.2, 5.4, 1.3);
    g.fillStyle = '#ffd0d0'; g.fillRect(4.5, hy - 1, 1.4, 0.8);
    g.strokeStyle = C(OUT); g.lineWidth = lw; g.beginPath(); g.moveTo(5, hy + 2); g.lineTo(5, hy + 6); g.moveTo(3, hy + 2.5); g.lineTo(3, hy + 6.5); g.stroke();
    poly(g, [-8.5, -34 + bob, -6, -40 + bob, 1, -40 + bob, -1, -33 + bob]); fillS(g, dk);
    poly(g, [3, -40.5 + bob, 10.5, -39 + bob, 11, -33 + bob, 3.5, -33 + bob]); fillS(g, col);
    poly(g, [5, -40.4 + bob, 7, -45.5 + bob, 9, -39.6 + bob]); fillS(g, lt);
    g.save(); g.translate(5, -35 + bob); g.rotate(thF);
    limb(g, 0, 0, 0, 8.5, 4, col, lw);
    g.save(); g.translate(0, 10); g.rotate(rel); g.scale(1.2, 1.2); weaponDraw(g, 'sword', '#7a7090', '#c8303c', lw / 1.2); g.restore();
    circ(g, 0, 10, 2.6); fillS(g, lt);
    g.restore();
    if (tr) trailArc(g, 5, -35 + bob, 44, tr[0] + PI / 2, tr[1] + PI / 2, '#ff3040', 1);
    if (P.w) glow(g, 5, -50, 14, red, 0.3 + 0.2 * sin(t * 18));
    return [1, hy - 9, 0.65];
  }
};
EN.mage = {
  col: '#3a2a6a', sh: 11, draw: function (g, P) {
    var t = P.t, col = P.col, lw = P.lw, oc = '#c06aff', i, lt = shade(col, 0.3), dk = shade(col, -0.35);
    var hv = -4 + sin(t * 2 + P.ph * 0.2) * 2;
    g.beginPath(); g.moveTo(-6, -30 + hv); g.lineTo(6, -30 + hv); g.quadraticCurveTo(9, -14 + hv, 11, -2 + hv);
    for (i = 0; i <= 6; i++) g.lineTo(11 - i * 3.6, -2 + hv + (i % 2 ? 2.5 : -0.5) + sin(t * 5 + i) * 1);
    g.quadraticCurveTo(-11, -14 + hv, -6, -30 + hv); g.closePath(); fillS(g, col);
    g.fillStyle = C(dk); g.beginPath(); g.moveTo(-6, -30 + hv); g.quadraticCurveTo(-11, -14 + hv, -11, -2 + hv); g.lineTo(-5, -3 + hv); g.quadraticCurveTo(-5, -18 + hv, -2, -29 + hv); g.fill();
    g.strokeStyle = C('#d9b25a'); g.lineWidth = 1; g.beginPath(); g.moveTo(2, -29 + hv); g.lineTo(3.5, -1 + hv); g.stroke();
    g.strokeStyle = C(OUT); g.lineWidth = lw;
    var hy = -37 + hv;
    g.beginPath(); g.moveTo(-8, hy + 8); g.bezierCurveTo(-11, hy - 6, -8, hy - 12, -14, hy - 16); g.quadraticCurveTo(-2, hy - 13, 6, hy - 9); g.quadraticCurveTo(11, hy - 4, 9, hy + 7); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(-14, hy - 16); g.quadraticCurveTo(-2, hy - 13, 6, hy - 9); g.lineTo(2, hy - 8); g.quadraticCurveTo(-6, hy - 10, -14, hy - 16); g.fill();
    ell(g, 3.5, hy + 1.5, 5, 6); g.fillStyle = C('#0a0612'); g.fill();
    var ep = P.w ? 1 : 0.7;
    glow(g, 4, hy + 1, 7, oc, 0.5 * ep);
    g.fillStyle = C('#f0d8ff'); ell(g, 2.3, hy + 1, 0.9, 1.3); g.fill(); ell(g, 6, hy + 1, 0.9, 1.3); g.fill();
    var ox = 15, oy = -30 + hv + sin(t * 3) * 2, orr = 4;
    if (P.w) { orr = 5.5 + sin(t * 20) * 0.6; ox = 13; oy = -36 + hv; }
    if (P.a) { ox = 22; oy = -28 + hv; orr = 5; }
    g.save(); g.translate(4, -27 + hv); var aa = P.w ? -2.3 : P.a ? -1.6 : -1.1; g.rotate(aa);
    g.beginPath(); g.moveTo(-2.4, 0); g.lineTo(-3.6, 8.5); g.lineTo(3.6, 8.5); g.lineTo(2.4, 0); g.closePath(); fillS(g, col);
    circ(g, 0, 9.8, 1.8); fillS(g, '#b8a8d8');
    g.restore();
    var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    glow(g, ox, oy, orr * 4, oc, 0.6);
    if (P.w) for (i = 0; i < 8; i++) { var q = ((t * 1.6 + i / 8) % 1), a = i * 0.8 + t; glow(g, ox + cos(a) * 16 * (1 - q), oy + sin(a) * 16 * (1 - q), 3, oc, q); }
    if (P.a) { glow(g, ox + 8, oy, 22, '#ffffff', 0.5 + 0.3 * sin(t * 30)); g.strokeStyle = rgba(oc, 0.8); g.lineWidth = 2; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + 40, oy); g.stroke(); }
    g.globalCompositeOperation = op;
    circ(g, ox, oy, orr); g.lineWidth = lw; fillS(g, oc);
    g.fillStyle = C(shade(oc, 0.6)); circ(g, ox - orr * 0.3, oy - orr * 0.3, orr * 0.45); g.fill();
    g.strokeStyle = rgba('#f0d8ff', 0.8); g.lineWidth = 0.7; ell(g, ox, oy, orr * 1.7, orr * 0.5, t * 2); g.stroke();
    return [-1, hy - 12, 0.6];
  }
};
EN.spider = {
  col: '#3a3040', sh: 16, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, mk2 = '#e83a4a', i, dk = shade(col, -0.3), lt = shade(col, 0.3);
    var by = -10 + (P.mv ? 0 : sin(t * 3) * 0.5), lu = P.a ? 4 : 0;
    g.save(); g.translate(lu, 0);
    if (P.w) { g.translate(-6, 0); g.rotate(-0.22); g.translate(6, 0); }
    var spread = [-20, -10, 6, 17];
    function legs(far) {
      for (var i = 0; i < 4; i++) {
        var o = ph + i * PI / 2 + (far ? PI : 0), bx = 2 + i * 2.2;
        var fx = bx + spread[i] * (far ? 0.85 : 1) + (P.mv ? sin(o) * 3.5 : 0), fy = P.mv ? -max(0, cos(o)) * 3 : 0;
        var kx = bx + (fx - bx) * 0.45, ky = by - 10 - abs(fx - bx) * 0.12 - (far ? 2 : 0);
        if (P.w && i === 3) { kx = 14; ky = by - 15; fx = 20; fy = by - 20 + sin(t * 12) * 2; }
        if (P.a && i === 3) { fx = 22; fy = by - 4; kx = 16; ky = by - 10; }
        limb2(g, bx, by - 1, kx, ky, fx, fy, far ? 1.3 : 1.6, far ? dk : col, lw * 0.85);
        if (!far) { circ(g, kx, ky, 1.2); fillN(g, mk2); }
      }
    }
    legs(true);
    ell(g, -9, by - 5, 12.5, 10, -0.12); fillS(g, col);
    g.fillStyle = C(lt); ell(g, -10, by - 9, 6, 3, -0.2); g.fill();
    g.fillStyle = C(mk2); poly(g, [-12, by - 7, -4, by - 7, -8, by - 3.5, -4, by + 0, -12, by + 0, -8, by - 3.5]); g.fill();
    g.strokeStyle = C(OUT); g.beginPath(); for (i = 0; i < 5; i++) { g.moveTo(-15 + i * 3, by - 11 + abs(i - 2) * 1); g.lineTo(-15.5 + i * 3, by - 13.5 + abs(i - 2) * 1); } g.stroke();
    ell(g, 6, by - 2, 7, 5.5); fillS(g, col);
    g.fillStyle = C(lt); ell(g, 5, by - 5, 4, 1.6); g.fill();
    legs(false);
    var fo = P.a ? 1.5 : P.w ? 0.8 : 0;
    g.beginPath(); g.moveTo(10, by + 1); g.quadraticCurveTo(13 + fo, by + 3, 11 + fo * 2, by + 6); g.lineTo(10.5, by + 3); g.closePath(); fillS(g, '#e8dcc8');
    g.beginPath(); g.moveTo(12, by); g.quadraticCurveTo(15 - fo * 0.5, by + 2, 14 - fo * 0.4, by + 5.5); g.lineTo(12.5, by + 2.5); g.closePath(); fillS(g, '#e8dcc8');
    var gl = 0.6 + 0.3 * sin(t * 4) + (P.w ? 0.4 : 0);
    glow(g, 10.5, by - 3.5, 8, mk2, 0.5 * gl);
    g.fillStyle = C('#ff4a5a'); circ(g, 9.5, by - 3.6, 1.4); g.fill(); circ(g, 12, by - 3, 1.3); g.fill();
    circ(g, 8.3, by - 5.5, 0.7); g.fill(); circ(g, 10.8, by - 5.6, 0.7); g.fill(); circ(g, 12.6, by - 5, 0.6); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(9.4, by - 4.3, 0.7, 0.7); g.fillRect(11.9, by - 3.7, 0.7, 0.7);
    g.restore();
    return [6 + lu, by - 8, 0.5];
  }
};
EN.wraith = {
  col: '#8ac8ff', sh: 10, draw: function (g, P) {
    var t = P.t, col = P.col, lw = P.lw, i, hv = -9 + sin(t * 2 + P.ph * 0.2) * 3, dk = shade(col, -0.45);
    var ga = g.globalAlpha; g.globalAlpha = ga * 0.85;
    var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    glowE(g, 0, -28 + hv, 20, 28, col, 0.35 + (P.w ? 0.2 : 0));
    g.globalCompositeOperation = op;
    var w1 = sin(t * 3) * 3, w2 = sin(t * 3 + 1.5) * 3;
    g.beginPath(); g.moveTo(1, -50 + hv); g.bezierCurveTo(11, -49 + hv, 13, -34 + hv, 10, -22 + hv);
    g.quadraticCurveTo(8, -12 + hv, 4 + w1 * 0.3, -6 + hv);
    g.quadraticCurveTo(0, -10 + hv, -5 + w1, 1 + hv); g.quadraticCurveTo(-6, -8 + hv, -10 + w2, -4 + hv);
    g.quadraticCurveTo(-9, -12 + hv, -16 + w1, -10 + hv); g.quadraticCurveTo(-10, -20 + hv, -10, -30 + hv);
    g.bezierCurveTo(-10, -42 + hv, -8, -50 + hv, 1, -50 + hv); g.closePath();
    g.strokeStyle = C(shade(col, -0.5)); g.lineWidth = lw; g.fillStyle = C(rgba(col, 1)); g.fill(); g.stroke();
    g.save(); g.clip(); g.fillStyle = C(shade(col, 0.4)); ell(g, 5, -40 + hv, 6, 10); g.fill(); g.fillStyle = C(shade(col, -0.2)); ell(g, -10, -20 + hv, 8, 16); g.fill(); g.restore();
    ell(g, 4, -38 + hv, 5.2, 6.4); g.fillStyle = C('#0a1020'); g.fill();
    var ec = P.w ? '#ff6a8a' : '#e8ffff';
    glow(g, 4, -39 + hv, 9, ec, 0.7);
    g.fillStyle = C(ec); ell(g, 2.2, -39.5 + hv, 1, 1.6, 0.2); g.fill(); ell(g, 6.2, -39.5 + hv, 1, 1.6, -0.2); g.fill();
    g.strokeStyle = C(ec); g.lineWidth = 0.7; g.beginPath(); g.moveTo(1.5, -35 + hv); g.lineTo(2.6, -34 + hv); g.lineTo(3.6, -35.2 + hv); g.lineTo(4.6, -34 + hv); g.lineTo(5.8, -35 + hv); g.stroke();
    var ax = 14, ay = -26 + hv;
    if (P.w) { ax = 10; ay = -46 + hv; } else if (P.a) { ax = 22; ay = -30 + hv; }
    g.strokeStyle = C(shade(col, -0.5)); g.lineWidth = lw;
    g.beginPath(); g.moveTo(5, -32 + hv); g.quadraticCurveTo((5 + ax) / 2 + 2, (ay - 30 + hv) / 2 + 4, ax, ay); g.lineTo(ax - 2, ay + 3); g.quadraticCurveTo((5 + ax) / 2, (ay - 26 + hv) / 2 + 4, 4, -27 + hv); g.closePath(); g.fillStyle = C(col); g.fill(); g.stroke();
    g.strokeStyle = C('#e8ffff'); g.lineWidth = 0.9; g.beginPath();
    for (i = -1; i <= 1; i++) { g.moveTo(ax, ay + 1); g.lineTo(ax + 4, ay + 1 + i * 2.5 + (P.w ? -2 : 0)); }
    g.stroke();
    if (P.a) trailArc(g, 5, -32 + hv, 20, -1.2, 0.6, col, 1);
    g.globalAlpha = ga;
    for (i = 0; i < 4; i++) { var q = ((t * 0.8 + i / 4) % 1); g.fillStyle = rgba(col, 0.6 * (1 - q)); circ(g, -8 + i * 3 + sin(t + i) * 2, -6 + hv - q * 30, 1.2); g.fill(); }
    return [1, -50 + hv, 0.6];
  }
};
EN.ogre = {
  col: '#c08a6a', sh: 20, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, i, dk = shade(col, -0.3), lt = shade(col, 0.25);
    var bob = P.mv ? -abs(sin(ph)) * 2 : sin(t * 2) * 0.6;
    var thF = -0.45, rel = -2.6, tr = null;
    if (P.w) { thF = 2.75; rel = -0.2; } else if (P.a) { thF = 5.6; rel = -0.2; tr = [3.0, 5.6]; }
    g.save(); g.translate(-9, -36 + bob); g.rotate(0.2 + (P.mv ? sin(ph) * 0.4 : 0) + (P.w ? 0.5 : 0));
    limb(g, 0, 0, 0, 11, 7, dk, lw); circ(g, 0, 13, 4.2); fillS(g, dk); g.restore();
    for (i = 0; i < 2; i++) {
      var hx = i ? 5 : -5, a = P.mv ? sin(ph + i * PI) * 0.5 : 0, fx = hx + sin(a) * 6 + (P.a && i ? 4 : 0), fy = P.mv ? -max(0, cos(ph + i * PI)) * 3 : 0;
      limb2(g, hx, -14 + bob, hx + (fx - hx) * 0.5 + 1, (-14 + bob + fy) / 2, fx, fy - 2.5, 7, i ? col : dk, lw);
      ell(g, fx + 1.5, fy - 1.8, 4.6, 2.4); fillS(g, i ? col : dk);
    }
    ell(g, 1, -24 + bob, 14.5, 13); fillS(g, col);
    g.save(); ell(g, 1, -24 + bob, 14.5, 13); g.clip();
    g.fillStyle = C(dk); ell(g, -12, -22 + bob, 8, 14); g.fill();
    g.fillStyle = C(lt); ell(g, 5, -20 + bob, 8, 7.5); g.fill(); g.restore();
    g.strokeStyle = C(dk); g.lineWidth = 0.8; g.beginPath(); g.arc(5, -18 + bob, 1, 0, PI); g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = lw;
    g.beginPath(); g.moveTo(-12, -14 + bob); g.lineTo(13, -14 + bob); g.lineTo(12, -5 + bob); g.lineTo(8, -8 + bob); g.lineTo(4, -4 + bob); g.lineTo(0, -8 + bob); g.lineTo(-4, -4.5 + bob); g.lineTo(-8, -8 + bob); g.lineTo(-12, -5 + bob); g.closePath(); fillS(g, '#6a4a2a');
    g.fillStyle = C('#4a3020'); g.fillRect(-13, -16 + bob, 27, 3); circ(g, 4, -14.5 + bob, 2.4); fillS(g, '#e8dcc8');
    var hy = -44 + bob;
    ell(g, 4, hy, 7.5, 7); fillS(g, col);
    g.fillStyle = C(dk); ell(g, -1, hy + 2, 4, 5); g.fill();
    poly(g, [-2, hy - 6, 0, hy - 12, 3, hy - 7]); fillS(g, '#3a2418');
    ell(g, -2.5, hy + 0.5, 1.8, 2.6); fillS(g, col);
    g.fillStyle = C(dk); g.beginPath(); g.moveTo(2, hy - 3.2); g.lineTo(11.5, hy - 2.4); g.lineTo(11, hy - 0.8); g.lineTo(2, hy - 1.5); g.fill(); g.stroke();
    g.fillStyle = C('#ffe04a'); circ(g, 5.5, hy - 0.2, 1.2); g.fill(); circ(g, 9.2, hy - 0.1, 0.9); g.fill();
    g.fillStyle = '#1d1526'; circ(g, 5.8, hy - 0.2, 0.5); g.fill();
    poly(g, [9, hy + 1, 12, hy + 3, 9.5, hy + 4]); fillS(g, lt);
    g.beginPath(); g.moveTo(3, hy + 5.5); g.quadraticCurveTo(8, hy + 7.5, 11, hy + 4.8); g.lineTo(11, hy + 6.6); g.quadraticCurveTo(7, hy + 9.5, 3, hy + 7); g.closePath(); fillS(g, shade(col, 0.1));
    poly(g, [4.6, hy + 6.2, 5.4, hy + 2.6, 6.4, hy + 6.4]); fillS(g, '#f4ecd8'); poly(g, [9, hy + 5.8, 9.8, hy + 2.8, 10.6, hy + 5.4]); fillS(g, '#f4ecd8');
    poly(g, [-6, hy + 9, 0, hy + 5, 12, hy + 6, 14, hy + 10]); g.fillStyle = C(col); g.fill();
    g.save(); g.translate(10, -35 + bob); g.rotate(thF);
    limb(g, 0, 0, 0, 10, 7, col, lw);
    g.save(); g.translate(0, 13); g.rotate(rel); g.scale(1.55, 1.55); weaponDraw(g, 'club', '#7a5030', '#c8a060', lw / 1.55); g.restore();
    circ(g, 0, 13, 4.3); fillS(g, col);
    g.restore();
    if (tr) trailArc(g, 10, -35 + bob, 46, tr[0] + PI / 2, tr[1] + PI / 2, '#ffd8a0', 1);
    if (P.a) impact(g, 36, 0, t, '#ffe0a0');
    return [4, hy - 7, 0.7];
  }
};
EN.drake = {
  col: '#d04a3a', sh: 18, draw: function (g, P) {
    var t = P.t, ph = P.ph, col = P.col, lw = P.lw, i, dk = shade(col, -0.3), lt = shade(col, 0.3), belly = '#f0c070';
    var bob = P.mv ? -abs(sin(ph)) * 1.6 : sin(t * 2.2) * 0.5, by = -16 + bob;
    var wf = sin(t * (P.mv ? 10 : 4) + ph * 0.2);
    function wing(far) {
      var f = far ? wf * 0.8 + 0.2 : wf, sx = far ? -2 : 1, sy = by - 7, c0 = far ? shade(dk, -0.15) : dk;
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - 6, sy - 12 - f * 4); g.lineTo(sx - 18, sy - 17 - f * 6);
      g.quadraticCurveTo(sx - 17, sy - 8 - f * 3, sx - 19, sy - 2 - f * 2); g.quadraticCurveTo(sx - 13, sy - 5 - f, sx - 12, sy + 1);
      g.quadraticCurveTo(sx - 7, sy - 2, sx - 6, sy + 3); g.closePath(); fillS(g, c0);
      g.strokeStyle = C(far ? dk : lt); g.lineWidth = 0.8; g.beginPath(); g.moveTo(sx - 6, sy - 12 - f * 4); g.lineTo(sx - 19, sy - 2 - f * 2); g.moveTo(sx - 6, sy - 12 - f * 4); g.lineTo(sx - 12, sy + 1); g.stroke();
      g.strokeStyle = C(OUT); g.lineWidth = lw;
    }
    wing(true);
    var tw = sin(t * 3 + ph * 0.3) * 3;
    g.beginPath(); g.moveTo(-10, by - 3); g.bezierCurveTo(-18, by - 2, -22, by + 4 + tw, -30, by + 2 + tw); g.quadraticCurveTo(-22, by + 8 + tw * 0.5, -10, by + 5); g.closePath(); fillS(g, col);
    poly(g, [-30, by + 2 + tw, -35, by - 2 + tw, -33, by + 4 + tw, -35, by + 8 + tw]); fillS(g, dk);
    var legsD = [[-6, 0, true], [6, PI, true], [-4, PI, false], [8, 0, false]];
    function leg(L) {
      var a = P.mv ? sin(ph + L[1]) * 0.6 : 0, fx = L[0] + sin(a) * 5, fy = P.mv ? -max(0, cos(ph + L[1])) * 2.5 : 0;
      limb2(g, L[0], by + 2, L[0] - 1.5, by + 8, fx, fy - 1.5, L[0] < 0 ? 5 : 3.6, L[2] ? dk : col, lw);
      g.fillStyle = C('#f4ecd8'); poly(g, [fx + 1, fy, fx + 3.6, fy, fx + 2.4, fy - 1.6]); g.fill();
      ell(g, fx + 0.8, fy - 1, 2.5, 1.4); fillS(g, L[2] ? dk : col);
    }
    leg(legsD[0]); leg(legsD[1]);
    ell(g, -1, by, 12.5, 8); fillS(g, col);
    g.fillStyle = C(belly); g.beginPath(); g.ellipse(0, by + 3, 10, 4.6, 0, 0, PI); g.fill();
    g.strokeStyle = C(shade(belly, -0.3)); g.lineWidth = 0.6; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(i * 3.5, by + 3.4); g.lineTo(i * 3.5, by + 7); } g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = lw;
    g.fillStyle = C(dk); for (i = 0; i < 5; i++) poly(g, [-10 + i * 4, by - 6.8 + abs(i - 2) * 0.5, -8 + i * 4, by - 10.5 + abs(i - 2) * 0.5, -6.5 + i * 4, by - 7.2]), g.fill();
    leg(legsD[2]); leg(legsD[3]);
    var hx = 15, hy = by - 15, jaw = 0;
    if (P.w) { hx = 10; hy = by - 19; jaw = 0.1; } else if (P.a) { hx = 19; hy = by - 12; jaw = 0.5; }
    g.beginPath(); g.moveTo(5, by - 6); g.quadraticCurveTo(hx - 4, by - 8, hx - 3, hy + 1); g.lineTo(hx + 2, hy + 3); g.quadraticCurveTo(hx, by - 2, 10, by + 2); g.closePath(); fillS(g, col);
    g.fillStyle = C(belly); g.beginPath(); g.moveTo(10, by + 1.5); g.quadraticCurveTo(hx - 0.5, by - 3, hx + 1.4, hy + 3); g.lineTo(hx, hy + 3.5); g.quadraticCurveTo(hx - 2, by - 3, 8, by); g.fill();
    poly(g, [hx - 4, hy - 2, hx - 11, hy - 7, hx - 3, hy - 4.5]); fillS(g, '#f0e4c8');
    poly(g, [hx - 2, hy - 3.5, hx - 7, hy - 10, hx, hy - 4.5]); fillS(g, '#f8f0d8');
    g.save(); g.translate(hx + 2, hy + 2); g.rotate(jaw);
    poly(g, [-2, 0, 8, -0.5, 7, 2, -2, 2.4]); fillS(g, shade(col, 0.1));
    g.restore();
    g.beginPath(); g.moveTo(hx - 5, hy + 1); g.quadraticCurveTo(hx - 5, hy - 5, hx + 1, hy - 4.5); g.lineTo(hx + 9.5, hy - 1.5); g.quadraticCurveTo(hx + 11, hy + 0.5, hx + 9.5, hy + 2); g.lineTo(hx + 2, hy + 2.2); g.quadraticCurveTo(hx - 3, hy + 4, hx - 5, hy + 1); g.closePath(); fillS(g, col);
    g.fillStyle = C(lt); g.beginPath(); g.moveTo(hx - 3, hy - 3); g.quadraticCurveTo(hx + 1, hy - 4.6, hx + 7, hy - 2.4); g.lineTo(hx + 1, hy - 2.5); g.fill();
    g.fillStyle = '#1d1526'; circ(g, hx + 8.2, hy - 1, 0.6); g.fill();
    g.fillStyle = C('#ffe04a'); ell(g, hx + 1.5, hy - 1.5, 1.8, 1.4); g.fill(); g.fillStyle = '#1d1526'; g.fillRect(hx + 1.3, hy - 2.7, 0.7, 2.4);
    g.beginPath(); g.moveTo(hx - 0.5, hy - 3.6); g.lineTo(hx + 3.8, hy - 2.6); g.stroke();
    wing(false);
    var mx = hx + 10, my = hy + 1.5;
    if (P.w) glow(g, mx - 2, my, 8 + sin(t * 20) * 1.5, '#ffa030', 0.8);
    if (P.a) {
      var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
      glow(g, mx + 2, my, 12, '#fff0a0', 0.9);
      for (i = 0; i < 16; i++) {
        var q = ((t * 2.5 + i / 16) % 1), dd = q * 58, sp = (i % 5 - 2) * 0.1 * q;
        var fc = q < 0.25 ? '#fff4b0' : q < 0.55 ? '#ffa030' : '#ff4a20';
        glow(g, mx + dd, my + dd * (0.2 + sp), 4 + q * 15, fc, (1 - q * 0.8));
      }
      g.globalCompositeOperation = op;
    }
    return [hx + 1, hy - 7, 0.5];
  }
};

var EBOX = { slime: [-24, -46, 26, 7], bat: [-32, -50, 32, 8], wolf: [-36, -40, 34, 7], goblin: [-24, -54, 32, 7], archer: [-24, -52, 28, 7],
  golem: [-26, -62, 28, 7], knight: [-34, -66, 36, 7], mage: [-20, -64, 36, 8], spider: [-28, -30, 28, 7], wraith: [-24, -66, 28, 8],
  ogre: [-26, -84, 42, 7], drake: [-40, -50, 32, 7] };
var SPR = (typeof Map !== 'undefined') ? new Map() : null, SPRMAX = 420, SPRFPS = 10, SPRN = 63;
function enemyLive(g, E, x, y, s, face, t, ph, st, col, crown, hurt, lwS) {
  if (hurt > 0) setTint('#ffffff', min(0.9, hurt)); else setTint(null, 0);
  g.translate(x, y); g.scale(s, s);
  shadowE(g, 0, 0, E.sh, E.sh * 0.26);
  g.scale(face, 1);
  var lw = 1.5 / sqrt(max(0.5, lwS));
  g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = C(OUT);
  var P = { t: t, ph: ph, st: st, w: st === 'wind', a: st === 'attack', mv: st === 'move', col: col, lw: lw };
  var cr = E.draw(g, P);
  if (crown && cr) crownAt(g, cr[0], cr[1], cr[2] || 0.6, lw);
  setTint(null, 0);
}
function enemy(g, type, x, y, s, o) {
  if (!g) return;
  o = o || {}; s = +s || 1; x = +x || 0; y = +y || 0;
  if (!EN.hasOwnProperty(type)) type = 'slime';
  var E = EN[type];
  g.save();
  try {
    var t = +o.t || 0, hurt = +o.hurt || 0, al = o.alpha == null ? 1 : clamp01(+o.alpha);
    if (al > 0) {
      g.globalAlpha *= al;
      var st = o.state || 'idle', face = o.face < 0 ? -1 : 1, col = o.col ? normCol(o.col) : E.col, crown = !!o.crown;
      var hasPh = o.phase != null && isFinite(+o.phase), ph = hasPh ? +o.phase : t * 6;
      var dpr = dprOf(g), ps = s * dpr, box = EBOX[type];
      if (SPR && ART.cache !== false && hurt <= 0 && (st === 'idle' || st === 'move') && ps <= 6 && box) {
        var tau = st === 'move' ? (hasPh ? ph / 6 : t) : t + (hasPh ? ph * 0.37 : 0);
        var fr = floor(tau * SPRFPS) % SPRN; if (fr < 0) fr += SPRN;
        var sb = max(0.5, Math.round(ps * 4) / 4);
        var key = type + st + col + (crown ? 1 : 0) + '|' + sb + '|' + fr, cv = SPR.get(key);
        if (cv) { SPR.delete(key); SPR.set(key, cv); }
        else {
          var bw = box[2] - box[0], bh = box[3] - box[1];
          cv = mk(bw * sb, bh * sb);
          var c = cv.getContext('2d');
          c.scale(sb, sb); c.translate(-box[0], -box[1]);
          var tq = fr / SPRFPS;
          enemyLive(c, E, 0, 0, 1, 1, tq, tq * 6, st, col, crown, 0, sb / dpr);
          SPR.set(key, cv);
          if (SPR.size > SPRMAX) SPR.delete(SPR.keys().next().value);
        }
        g.translate(x, y); if (face < 0) g.scale(-1, 1);
        g.drawImage(cv, box[0] * s, box[1] * s, (box[2] - box[0]) * s, (box[3] - box[1]) * s);
      } else {
        enemyLive(g, E, x, y, s, face, t, ph, st, col, crown, hurt, s);
      }
    }
  } catch (e) { rep(e); }
  g.restore();
  setTint(null, 0);
}

/* ================================================================ DECOR */
var DEC = {};
DEC.grass = function (g, t, lw, x) {
  var sw = sin(t * 2 + x * 0.05) * 1.5, cols = ['#3a8a3a', '#4aa84a', '#6cc85a'];
  for (var i = 0; i < 7; i++) {
    var bx = (i - 3) * 2.2, h = 8 + (i * 37 % 5) * 1.6, lean = (i - 3) * 0.7 + sw;
    g.fillStyle = C(cols[i % 3]); g.beginPath(); g.moveTo(bx - 1.3, 0); g.quadraticCurveTo(bx + lean * 0.3, -h * 0.6, bx + lean, -h); g.quadraticCurveTo(bx + lean * 0.3 + 0.6, -h * 0.5, bx + 1.3, 0); g.closePath(); g.fill();
  }
  g.fillStyle = C('#2a6a2a'); ell(g, 0, 0, 8, 1.6); g.fill();
};
DEC.rock = function (g, t, lw) {
  shadowE(g, 1, 0, 12, 3);
  poly(g, [-11, 0, -10, -7, -4, -12, 4, -12.5, 10, -7, 11, 0]); fillS(g, '#7a7684');
  g.fillStyle = C('#a8a4b4'); poly(g, [-10, -7, -4, -12, 4, -12.5, 10, -7, 2, -7.5, -5, -6]); g.fill();
  g.fillStyle = C('#5a5664'); poly(g, [2, -7.5, 10, -7, 11, 0, 4, 0]); g.fill();
  g.fillStyle = C('#5a9a4a'); ell(g, -5, -11, 3.5, 1.2, -0.3); g.fill();
  ell(g, 14, -1.5, 3.5, 2.2); fillS(g, '#8a8694');
};
DEC.puddle = function (g, t) {
  g.fillStyle = C('#3a5a7a'); ell(g, 0, -2, 14, 4.5); g.fill();
  g.fillStyle = C('#5a8ab0'); ell(g, -1, -2.4, 11, 3.2); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.5)'; ell(g, -4, -3.2, 4, 0.8); g.fill();
  var q = (t * 0.6) % 1; g.strokeStyle = 'rgba(220,240,255,' + (0.6 * (1 - q)).toFixed(3) + ')'; g.lineWidth = 0.7; ell(g, 3, -2, 2 + q * 7, 0.7 + q * 2.2); g.stroke();
};
DEC.tree = function (g, t, lw, x) {
  shadowE(g, 0, 0, 16, 4);
  var sw = sin(t * 1.2 + x * 0.03) * 1;
  poly(g, [-3, 0, -2.4, -20, 2.4, -20, 3, 0]); fillS(g, '#6a4428');
  g.fillStyle = C('#8a5a34'); g.fillRect(0.4, -19, 1.4, 18);
  var bl = [[0, -36, 12], [-9, -28, 9], [9, -28, 9.5], [-4, -44, 8], [5, -43, 8]];
  g.beginPath(); for (var i = 0; i < bl.length; i++) { g.moveTo(bl[i][0] + sw + bl[i][2], bl[i][1]); g.arc(bl[i][0] + sw, bl[i][1], bl[i][2], 0, TAU); }
  g.fillStyle = C('#2e6a3a'); g.fill(); g.stroke();
  g.fillStyle = C('#3f8a46'); g.beginPath(); for (i = 0; i < bl.length; i++) { g.moveTo(bl[i][0] + sw - 1 + bl[i][2] * 0.8, bl[i][1] - 1.5); g.arc(bl[i][0] + sw - 1, bl[i][1] - 1.5, bl[i][2] * 0.8, 0, TAU); } g.fill();
  g.fillStyle = C('#6cba5a'); g.beginPath(); for (i = 0; i < bl.length; i++) { g.moveTo(bl[i][0] + sw - 2.5 + bl[i][2] * 0.45, bl[i][1] - 3.5); g.arc(bl[i][0] + sw - 2.5, bl[i][1] - 3.5, bl[i][2] * 0.45, 0, TAU); } g.fill();
};
DEC.pillar = function (g, t) {
  shadowE(g, 2, 0, 12, 3.5);
  poly(g, [-10, 0, -10, -5, 10, -5, 10, 0]); fillS(g, '#8a8094');
  g.beginPath(); g.moveTo(-7, -5); g.lineTo(-7, -44); g.lineTo(-3, -47); g.lineTo(0, -43); g.lineTo(4, -48); g.lineTo(7, -45); g.lineTo(7, -5); g.closePath(); fillS(g, '#b0a8bc');
  g.fillStyle = C('#8a8094'); g.fillRect(2.5, -46, 4.5, 41);
  g.fillStyle = C('#d0c8dc'); g.fillRect(-6, -44, 2, 39);
  g.strokeStyle = C('#7a7088'); g.lineWidth = 0.6; g.beginPath(); g.moveTo(-2, -44); g.lineTo(-2, -5); g.moveTo(2, -44); g.lineTo(2, -5); g.moveTo(-7, -30); g.lineTo(-3, -27); g.lineTo(-4, -22); g.stroke();
  g.strokeStyle = C(OUT);
};
DEC.crystal = function (g, t, lw, x) {
  var p = 0.6 + 0.4 * sin(t * 2.2 + x * 0.1);
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, 0, -10, 22 * (0.8 + 0.2 * p), '#3ad8ff', 0.5 * p); g.globalCompositeOperation = op;
  var sh = [[-6, 0.35, 14], [5, -0.3, 12], [0, 0, 22]];
  for (var i = 0; i < 3; i++) {
    g.save(); g.translate(sh[i][0], 0); g.rotate(sh[i][1]); var h = sh[i][2], w = i === 2 ? 4 : 3;
    poly(g, [-w, 0, -w, -h * 0.75, 0, -h, w, -h * 0.75, w, 0]); fillS(g, '#2ab8d8');
    g.fillStyle = C('#8ff4ff'); poly(g, [-w, 0, -w, -h * 0.75, 0, -h, 0, 0]); g.fill();
    g.fillStyle = 'rgba(255,255,255,' + (0.5 + 0.4 * p).toFixed(3) + ')'; g.fillRect(-w * 0.7, -h * 0.7, w * 0.35, h * 0.55);
    g.restore();
  }
};
DEC.crack = function (g, t) {
  g.strokeStyle = C('#1a1218'); g.lineWidth = 2;
  g.beginPath(); g.moveTo(-14, -1); g.lineTo(-7, -3); g.lineTo(-2, 0); g.lineTo(4, -3); g.lineTo(9, -1); g.lineTo(15, -4);
  g.moveTo(-2, 0); g.lineTo(0, 3); g.moveTo(4, -3); g.lineTo(5, -6); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-7, -2); g.lineTo(-2, 1); g.lineTo(4, -2); g.lineTo(9, 0); g.stroke();
  g.strokeStyle = C(OUT);
};
DEC.lamp = function (g, t, lw, x) {
  var fl = 0.85 + 0.1 * sin(t * 9 + x) + 0.05 * sin(t * 23);
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, 0, -44, 30 * fl, '#ffc060', 0.5 * fl); g.globalCompositeOperation = op;
  shadowE(g, 0, 0, 7, 2);
  poly(g, [-4, 0, -3, -3, 3, -3, 4, 0]); fillS(g, '#2a2a3a');
  poly(g, [-1, -3, -1, -38, 1, -38, 1, -3]); fillS(g, '#2a2a3a');
  poly(g, [-5, -38, 5, -38, 4, -50, -4, -50]); fillS(g, '#ffd27a');
  g.fillStyle = C('#fff6d8'); ell(g, 0, -44, 2 * fl, 3.5 * fl); g.fill();
  g.beginPath(); g.moveTo(0, -38); g.lineTo(0, -50); g.stroke();
  poly(g, [-6, -50, 6, -50, 0, -55]); fillS(g, '#2a2a3a');
};
DEC.crate = function (g, t) {
  shadowE(g, 1, 0, 12, 3);
  poly(g, [-10, 0, -10, -15, 10, -15, 10, 0]); fillS(g, '#a8743e');
  poly(g, [-10, -15, -6, -19, 14, -19, 10, -15]); fillS(g, '#c8925a');
  poly(g, [10, 0, 10, -15, 14, -19, 14, -4]); fillS(g, '#7a522a');
  g.strokeStyle = C('#6a4420'); g.lineWidth = 1.4; g.beginPath(); g.moveTo(-9, -1); g.lineTo(9, -14); g.moveTo(-10, -7.5); g.lineTo(10, -7.5); g.stroke();
  g.strokeStyle = C(OUT);
};
DEC.bones = function (g, t) {
  g.save(); g.rotate(0.4); poly(g, [-9, -1, 9, -1, 9, 1, -9, 1]); fillS(g, '#e8dcc8'); circ(g, -9, -1, 1.6); fillS(g, '#e8dcc8'); circ(g, -9, 1.2, 1.6); fillS(g, '#e8dcc8'); circ(g, 9, -1, 1.6); fillS(g, '#e8dcc8'); circ(g, 9, 1.2, 1.6); fillS(g, '#e8dcc8'); g.restore();
  g.beginPath(); g.arc(2, -5, 5, PI * 0.9, PI * 2.1); g.lineTo(6, -1); g.lineTo(-2, -1); g.closePath(); fillS(g, '#f0e6d4');
  g.fillStyle = C('#2a1a20'); circ(g, 0.3, -5, 1.4); g.fill(); circ(g, 3.8, -5, 1.4); g.fill();
  g.fillRect(1.6, -2.6, 0.6, 1.4); g.fillRect(2.8, -2.6, 0.6, 1.4);
};
DEC.mushroom = function (g, t, lw, x) {
  var p = 0.6 + 0.4 * sin(t * 1.5 + x * 0.07);
  glow(g, 0, -6, 14, '#c86aff', 0.3 * p);
  var ms = [[-5, 0.7, '#c83a5a'], [4, 1, '#a84ad8']];
  for (var i = 0; i < 2; i++) {
    var m = ms[i], s2 = m[1];
    poly(g, [m[0] - 1.5 * s2, 0, m[0] - 1.2 * s2, -7 * s2, m[0] + 1.2 * s2, -7 * s2, m[0] + 1.5 * s2, 0]); fillS(g, '#f0e6d4');
    g.beginPath(); g.moveTo(m[0] - 6 * s2, -6 * s2); g.quadraticCurveTo(m[0] - 5 * s2, -13 * s2, m[0], -13 * s2); g.quadraticCurveTo(m[0] + 5 * s2, -13 * s2, m[0] + 6 * s2, -6 * s2); g.quadraticCurveTo(m[0], -5 * s2, m[0] - 6 * s2, -6 * s2); g.closePath(); fillS(g, m[2]);
    g.fillStyle = '#ffffff'; circ(g, m[0] - 2 * s2, -10 * s2, 1 * s2); g.fill(); circ(g, m[0] + 2.4 * s2, -9 * s2, 0.8 * s2); g.fill(); circ(g, m[0] + 0.3 * s2, -12 * s2, 0.6 * s2); g.fill();
  }
};
DEC.torch = function (g, t, lw, x) {
  var fl = 0.85 + 0.1 * sin(t * 11 + x) + 0.07 * sin(t * 19 + x * 2);
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, 0, -30, 34 * fl, '#ff9a30', 0.55 * fl); g.globalCompositeOperation = op;
  shadowE(g, 0, 0, 6, 1.8);
  poly(g, [-1.6, 0, -1.4, -24, 1.4, -24, 1.6, 0]); fillS(g, '#6a4428');
  poly(g, [-5, -24, 5, -24, 3.5, -29, -3.5, -29]); fillS(g, '#3a3240');
  var fx = sin(t * 8 + x) * 1.2, fh = 11 * fl;
  g.fillStyle = C('#ff6a20'); g.beginPath(); g.moveTo(-4, -28); g.quadraticCurveTo(-5, -28 - fh * 0.6, fx, -28 - fh * 1.1); g.quadraticCurveTo(5, -28 - fh * 0.6, 4, -28); g.closePath(); g.fill();
  g.fillStyle = C('#ffc040'); g.beginPath(); g.moveTo(-2.6, -28); g.quadraticCurveTo(-3, -28 - fh * 0.5, fx * 0.7, -28 - fh * 0.8); g.quadraticCurveTo(3, -28 - fh * 0.5, 2.6, -28); g.closePath(); g.fill();
  g.fillStyle = C('#fff6c0'); ell(g, fx * 0.3, -30, 1.4, 2.4); g.fill();
  for (var i = 0; i < 3; i++) { var q = ((t * 1.2 + i / 3 + x * 0.01) % 1); g.fillStyle = rgba('#ffb040', 1 - q); g.fillRect(fx + sin(t * 3 + i) * 3, -38 - q * 14, 1, 1); }
};
DEC.banner = function (g, t, lw, x) {
  shadowE(g, 0, 0, 5, 1.5);
  poly(g, [-1, 0, -1, -46, 1, -46, 1, 0]); fillS(g, '#5a3a22');
  circ(g, 0, -47, 1.8); fillS(g, '#e2b84a');
  g.beginPath(); g.moveTo(1, -44);
  var n = 5; for (var i = 1; i <= n; i++) g.lineTo(1 + i * 3.4, -44 + sin(t * 4 + x * 0.05 - i * 0.7) * 1.2 * i / n);
  for (i = n; i >= 1; i--) g.lineTo(1 + i * 3.4, -26 + sin(t * 4 + x * 0.05 - i * 0.7) * 1.2 * i / n - (i === n ? 3 : 0));
  g.lineTo(1, -26); g.closePath(); fillS(g, '#b8283a');
  g.fillStyle = C('#e2b84a'); var cy = -35 + sin(t * 4 + x * 0.05 - 1.7) * 0.6; poly(g, [9, cy - 4, 12, cy, 9, cy + 4, 6, cy]); g.fill();
};
DEC.lily = function (g, t, lw, x) {
  var p = 0.6 + 0.4 * sin(t * 1.8 + x * 0.1);
  g.fillStyle = C('#2a5a6a'); ell(g, 0, 0, 13, 4); g.fill();
  g.beginPath(); g.ellipse(0, -1, 10, 3.4, 0, 0.35, TAU - 0.05); g.lineTo(0, -1); g.closePath(); fillS(g, '#3e8a4a');
  g.fillStyle = C('#5aaa5a'); ell(g, -2, -1.8, 5, 1.4); g.fill();
  var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; glow(g, 1, -4, 14 * p, '#ff8ac8', 0.5 * p); g.globalCompositeOperation = op;
  for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; ell(g, 1 + cos(a) * 2.2, -3.5 + sin(a) * 0.9, 2.2, 1.2, a); g.fillStyle = C(i % 2 ? '#ff9ad0' : '#ffc0e0'); g.fill(); }
  g.fillStyle = C('#fff4a0'); circ(g, 1, -4, 1.2); g.fill();
};
function decor(g, type, x, y, s, t) {
  if (!g) return;
  s = +s || 1; t = +t || 0; x = +x || 0; y = +y || 0;
  var f = DEC.hasOwnProperty(type) ? DEC[type] : DEC.rock;
  g.save();
  try {
    g.translate(x, y); g.scale(s, s);
    var lw = 1.4 / sqrt(max(0.5, s));
    g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = C(OUT);
    f(g, t, lw, x);
  } catch (e) { rep(e); }
  g.restore();
}

/* ================================================================ GROUND */
var TILE = 64, TRES = 2, TILES = {}, PATS = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
function wrapDraw(c, fn) { for (var ox = -TILE; ox <= TILE; ox += TILE) for (var oy = -TILE; oy <= TILE; oy += TILE) { c.save(); c.translate(ox, oy); fn(c); c.restore(); } }
function speck(c, R, n, cols, sz) {
  var pts = []; for (var i = 0; i < n; i++) pts.push([R() * TILE, R() * TILE, cols[floor(R() * cols.length)], sz * (0.5 + R())]);
  wrapDraw(c, function (c2) { for (var k = 0; k < pts.length; k++) { c2.fillStyle = pts[k][2]; c2.fillRect(pts[k][0], pts[k][1], pts[k][3], pts[k][3]); } });
}
var GT = {
  stone: function (c, R) {
    c.fillStyle = '#6a6672'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#74707c', '#66626e', '#6e6a78', '#7a7684'];
    for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = cs[floor(R() * 4)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 2); }
    speck(c, R, 40, ['rgba(0,0,0,0.15)', 'rgba(255,255,255,0.1)'], 1.2);
  },
  sewer: function (c, R) {
    c.fillStyle = '#1e2a20'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#2c3a2c', '#283426', '#30402e', '#263224'];
    for (var j = 0; j < 4; j++) for (var i = -1; i < 3; i++) { var x = i * 32 + (j % 2) * 16; c.fillStyle = cs[floor(R() * 4)]; c.fillRect(x + 1, j * 16 + 1, 30, 14); c.fillStyle = 'rgba(160,220,140,0.08)'; c.fillRect(x + 1, j * 16 + 1, 30, 2); }
    wrapDraw(c, function (c2) { c2.fillStyle = 'rgba(90,160,60,0.25)'; c2.beginPath(); c2.ellipse(20, 40, 12, 5, 0.3, 0, TAU); c2.fill(); c2.fillStyle = 'rgba(160,230,200,0.12)'; c2.beginPath(); c2.ellipse(48, 14, 9, 3, 0, 0, TAU); c2.fill(); });
  },
  forest: function (c, R) {
    c.fillStyle = '#1f3a24'; c.fillRect(0, 0, TILE, TILE);
    var bl = []; for (var i = 0; i < 70; i++) bl.push([R() * TILE, R() * TILE, R() < 0.5 ? '#2c5230' : '#16301c', 2 + R() * 3, (R() - 0.5) * 2]);
    var fl = []; for (i = 0; i < 4; i++) fl.push([R() * TILE, R() * TILE, R() < 0.5 ? '#e8e0f8' : '#a8c8ff']);
    wrapDraw(c, function (c2) {
      c2.fillStyle = 'rgba(40,80,40,0.5)'; c2.beginPath(); c2.ellipse(16, 20, 14, 8, 0, 0, TAU); c2.ellipse(48, 50, 16, 9, 0, 0, TAU); c2.fill();
      c2.lineWidth = 0.8; for (var k = 0; k < bl.length; k++) { var b = bl[k]; c2.strokeStyle = b[2]; c2.beginPath(); c2.moveTo(b[0], b[1]); c2.lineTo(b[0] + b[4], b[1] - b[3]); c2.stroke(); }
      for (k = 0; k < fl.length; k++) { c2.fillStyle = fl[k][2]; c2.fillRect(fl[k][0], fl[k][1], 1.6, 1.6); }
    });
  },
  court: function (c, R) {
    c.fillStyle = '#b8ae9c'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#d8cfbf', '#d0c6b4', '#ddd5c6', '#cbc1ae'];
    for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = cs[floor(R() * 4)]; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(i * 32 + 1, j * 32 + 1, 30, 1.5); c.fillStyle = 'rgba(90,70,50,0.12)'; c.fillRect(i * 32 + 1, j * 32 + 29.5, 30, 1.5); }
    speck(c, R, 30, ['rgba(120,100,80,0.18)'], 1);
    c.strokeStyle = 'rgba(80,140,60,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(32, 10); c.lineTo(32, 18); c.moveTo(0, 44); c.lineTo(5, 44); c.stroke();
  },
  city: function (c, R) {
    c.fillStyle = '#20202e'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#2a2a3a', '#262636', '#2e2e40'];
    for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) { c.fillStyle = cs[floor(R() * 3)]; c.fillRect(i * 16 + 0.8, j * 16 + 0.8, 14.4, 14.4); }
    speck(c, R, 30, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.2)'], 1.2);
    c.fillStyle = 'rgba(255,60,80,0.1)'; c.fillRect(0, 31, TILE, 2);
    c.fillStyle = 'rgba(120,200,255,0.1)'; c.fillRect(31, 0, 2, TILE);
  },
  arena: function (c, R) {
    c.fillStyle = '#e4cb92'; c.fillRect(0, 0, TILE, TILE);
    speck(c, R, 160, ['rgba(170,130,70,0.35)', 'rgba(255,250,225,0.5)', 'rgba(200,160,100,0.3)'], 1.1);
    c.strokeStyle = 'rgba(170,130,80,0.2)'; c.lineWidth = 1.2;
    for (var k = 0; k < 4; k++) { c.beginPath(); c.moveTo(0, k * 16 + 6); c.quadraticCurveTo(32, k * 16 + 2, 64, k * 16 + 6); c.stroke(); }
  },
  mine: function (c, R) {
    c.fillStyle = '#2a2a32'; c.fillRect(0, 0, TILE, TILE);
    var st = []; for (var i = 0; i < 18; i++) st.push([R() * TILE, R() * TILE, 2 + R() * 4, R() < 0.5 ? '#34343e' : '#22222a']);
    var cr = []; for (i = 0; i < 3; i++) cr.push([R() * TILE, R() * TILE]);
    wrapDraw(c, function (c2) {
      for (var k = 0; k < st.length; k++) { c2.fillStyle = st[k][3]; c2.beginPath(); c2.ellipse(st[k][0], st[k][1], st[k][2], st[k][2] * 0.7, 0, 0, TAU); c2.fill(); c2.fillStyle = 'rgba(255,255,255,0.08)'; c2.fillRect(st[k][0] - st[k][2] * 0.5, st[k][1] - st[k][2] * 0.5, st[k][2] * 0.6, 1); }
      for (k = 0; k < cr.length; k++) { c2.fillStyle = '#5ae8ff'; c2.beginPath(); c2.moveTo(cr[k][0], cr[k][1] - 3); c2.lineTo(cr[k][0] + 1.5, cr[k][1]); c2.lineTo(cr[k][0], cr[k][1] + 1); c2.lineTo(cr[k][0] - 1.5, cr[k][1]); c2.fill(); }
    });
    speck(c, R, 50, ['rgba(0,0,0,0.3)', 'rgba(180,180,200,0.12)'], 1);
  },
  rift: function (c, R) {
    c.fillStyle = '#241012'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#2e1416', '#281012', '#34181a'];
    for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = cs[floor(R() * 3)]; poly(c, [i * 32 + 2, j * 32 + 3, i * 32 + 30, j * 32 + 1, i * 32 + 29, j * 32 + 30, i * 32 + 3, j * 32 + 29]); c.fill(); }
    c.lineJoin = 'round';
    var lines = [[0, 20, 9, 23, 17, 19, 26, 26, 34, 24, 41, 31, 52, 27, 64, 20], [26, 26, 24, 35, 28, 44, 22, 52, 25, 64], [41, 31, 45, 40, 43, 47], [22, 52, 12, 55, 5, 50], [25, 0, 27, 8, 24, 14], [52, 27, 56, 18, 54, 10]];
    wrapDraw(c, function (c2) { for (var k = 0; k < lines.length; k++) { c2.strokeStyle = 'rgba(255,80,20,0.35)'; c2.lineWidth = k < 2 ? 3 : 2; strokePts(c2, lines[k]); c2.strokeStyle = k < 2 ? '#ffa040' : '#e86a20'; c2.lineWidth = k < 2 ? 0.9 : 0.6; strokePts(c2, lines[k]); } });
    speck(c, R, 30, ['rgba(0,0,0,0.3)', 'rgba(255,120,60,0.15)'], 1);
  },
  'void': function (c, R) {
    c.fillStyle = '#120a22'; c.fillRect(0, 0, TILE, TILE);
    c.fillStyle = '#180e2e'; c.fillRect(1, 1, 30, 30); c.fillRect(33, 33, 30, 30);
    c.strokeStyle = 'rgba(170,110,255,0.35)'; c.lineWidth = 1; c.strokeRect(0.5, 0.5, 63, 63);
    c.strokeStyle = 'rgba(170,110,255,0.25)'; c.beginPath(); c.arc(32, 32, 9, 0, TAU); c.moveTo(32, 23); c.lineTo(32, 41); c.moveTo(23, 32); c.lineTo(41, 32); c.stroke();
    speck(c, R, 20, ['rgba(220,200,255,0.5)'], 0.9);
  },
  swamp: function (c, R) {
    c.fillStyle = '#2a3424'; c.fillRect(0, 0, TILE, TILE);
    var bl = []; for (var i = 0; i < 6; i++) bl.push([R() * TILE, R() * TILE, 5 + R() * 8, R()]);
    wrapDraw(c, function (c2) {
      for (var k = 0; k < bl.length; k++) {
        var b = bl[k];
        if (b[3] < 0.35) { c2.fillStyle = '#1e3a32'; c2.beginPath(); c2.ellipse(b[0], b[1], b[2], b[2] * 0.5, 0, 0, TAU); c2.fill(); c2.fillStyle = 'rgba(160,220,200,0.18)'; c2.beginPath(); c2.ellipse(b[0] - b[2] * 0.3, b[1] - b[2] * 0.15, b[2] * 0.4, b[2] * 0.12, 0, 0, TAU); c2.fill(); }
        else { c2.fillStyle = b[3] < 0.7 ? '#344a2a' : '#22301c'; c2.beginPath(); c2.ellipse(b[0], b[1], b[2], b[2] * 0.6, 0, 0, TAU); c2.fill(); }
      }
    });
    speck(c, R, 40, ['rgba(90,120,60,0.4)', 'rgba(0,0,0,0.2)'], 1.2);
  },
  tower: function (c, R) {
    c.fillStyle = '#7a6a78'; c.fillRect(0, 0, TILE, TILE);
    var cs = ['#a8929e', '#9e8894', '#b09aa6', '#a08a98'];
    c.fillStyle = cs[0]; c.fillRect(1, 1, 38, 22); c.fillStyle = cs[1]; c.fillRect(41, 1, 22, 22); c.fillStyle = cs[2]; c.fillRect(1, 25, 22, 38); c.fillStyle = cs[3]; c.fillRect(25, 25, 38, 38);
    c.fillStyle = 'rgba(255,200,150,0.2)'; c.fillRect(1, 1, 38, 1.5); c.fillRect(41, 1, 22, 1.5); c.fillRect(1, 25, 22, 1.5); c.fillRect(25, 25, 38, 1.5);
    speck(c, R, 30, ['rgba(60,40,60,0.2)', 'rgba(255,230,210,0.2)'], 1);
  },
  hall: function (c, R) {
    c.fillStyle = '#2a2236'; c.fillRect(0, 0, TILE, TILE);
    c.fillStyle = '#d8d0e4'; c.fillRect(0, 0, 32, 32); c.fillRect(32, 32, 32, 32);
    c.fillStyle = '#3a3048'; c.fillRect(32, 0, 32, 32); c.fillRect(0, 32, 32, 32);
    c.strokeStyle = 'rgba(150,130,170,0.35)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(3, 8); c.quadraticCurveTo(14, 14, 12, 28); c.moveTo(36, 40); c.quadraticCurveTo(50, 44, 60, 60); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.12)'; c.beginPath(); c.moveTo(40, 6); c.quadraticCurveTo(48, 18, 60, 20); c.stroke();
    c.strokeStyle = 'rgba(201,160,64,0.6)'; c.lineWidth = 1; c.strokeRect(0.5, 0.5, 63, 63);
  }
};
/* ==== KESSEL PROPS BEGIN ==== */
/* --- Kessel Reach ground tiles (64-unit, seamless) --- */
function wrapEll(c, x, y, rx, ry, rot, col) { wrapDraw(c, function (c2) { c2.fillStyle = col; c2.beginPath(); c2.ellipse(x, y, rx, ry, rot || 0, 0, TAU); c2.fill(); }); }
function planks(c, R, cols, joint, nail) {
  for (var j = 0; j < 8; j++) {
    var y = j * 8, col = cols[floor(R() * cols.length)];
    c.fillStyle = col; c.fillRect(0, y + 0.5, TILE, 7);
    c.fillStyle = 'rgba(255,240,220,0.07)'; c.fillRect(0, y + 0.5, TILE, 1);
    c.fillStyle = 'rgba(0,0,0,0.12)'; for (var k = 0; k < 3; k++) c.fillRect(R() * TILE, y + 2 + R() * 4, 6 + R() * 14, 0.5);
    var jx = (j * 23 + floor(R() * 12)) % TILE;
    c.fillStyle = joint; c.fillRect(jx, y, 0.9, 8);
    c.fillStyle = nail; c.fillRect(jx + 2, y + 2, 0.9, 0.9); c.fillRect(jx + 2, y + 5.5, 0.9, 0.9); c.fillRect((jx + 30) % TILE, y + 2, 0.9, 0.9); c.fillRect((jx + 30) % TILE, y + 5.5, 0.9, 0.9);
  }
}
function cobbles(c, R, cols, hi, grout) {
  c.fillStyle = grout; c.fillRect(0, 0, TILE, TILE);
  var st = [];
  for (var j = 0; j < 8; j++) for (var i = 0; i < 6; i++) st.push([i * 10.67 + (j % 2) * 5.3 + (R() - 0.5) * 1.2, j * 8 + 4 + (R() - 0.5) * 1, 4.4 + R() * 0.8, 3.2 + R() * 0.5, cols[floor(R() * cols.length)]]);
  wrapDraw(c, function (c2) { for (var k = 0; k < st.length; k++) { var s = st[k]; c2.fillStyle = s[4]; c2.beginPath(); c2.ellipse(s[0], s[1], s[2], s[3], 0, 0, TAU); c2.fill(); c2.fillStyle = hi; c2.beginPath(); c2.ellipse(s[0] - 1, s[1] - 1.1, s[2] * 0.55, s[3] * 0.4, 0, 0, TAU); c2.fill(); } });
}
GT.docks = function (c, R) {
  c.fillStyle = '#1e1812'; c.fillRect(0, 0, TILE, TILE);
  planks(c, R, ['#4a3e32', '#463a2e', '#4e4234', '#42382c', '#3e3428'], 'rgba(10,6,4,0.7)', 'rgba(150,150,160,0.5)');
  wrapEll(c, 18, 22, 14, 4, 0, 'rgba(150,180,210,0.1)'); wrapEll(c, 48, 50, 10, 3, 0, 'rgba(150,180,210,0.08)');
  c.fillStyle = 'rgba(190,215,235,0.16)'; c.fillRect(10, 20.5, 9, 0.7); c.fillRect(44, 48.5, 6, 0.6);
};
GT.room = function (c, R) {
  c.fillStyle = '#1a100a'; c.fillRect(0, 0, TILE, TILE);
  planks(c, R, ['#5a3a24', '#563622', '#5e3e26', '#523420', '#62422a'], 'rgba(15,8,4,0.75)', 'rgba(30,20,14,0.8)');
  speck(c, R, 20, ['rgba(255,220,180,0.06)', 'rgba(0,0,0,0.15)'], 1);
};
GT.pit = function (c, R) {
  c.fillStyle = '#5e4632'; c.fillRect(0, 0, TILE, TILE);
  var bl = []; for (var i = 0; i < 6; i++) bl.push([R() * TILE, R() * TILE, 6 + R() * 10, R() < 0.5 ? 'rgba(80,58,38,0.5)' : 'rgba(110,84,58,0.4)']);
  wrapDraw(c, function (c2) { for (var k = 0; k < bl.length; k++) { c2.fillStyle = bl[k][3]; c2.beginPath(); c2.ellipse(bl[k][0], bl[k][1], bl[k][2], bl[k][2] * 0.6, 0, 0, TAU); c2.fill(); } });
  speck(c, R, 120, ['rgba(40,28,18,0.35)', 'rgba(150,120,90,0.35)', 'rgba(90,70,50,0.4)'], 1);
  var sc = []; for (i = 0; i < 4; i++) sc.push([R() * TILE, R() * TILE, 8 + R() * 10, R() * TAU]);
  wrapDraw(c, function (c2) { c2.lineWidth = 1.2; c2.strokeStyle = 'rgba(50,34,22,0.4)'; for (var k = 0; k < sc.length; k++) { c2.beginPath(); c2.arc(sc[k][0], sc[k][1], sc[k][2], sc[k][3], sc[k][3] + 0.9); c2.stroke(); c2.beginPath(); c2.arc(sc[k][0] + 1.5, sc[k][1] + 1, sc[k][2], sc[k][3], sc[k][3] + 0.7); c2.stroke(); } });
  wrapEll(c, 44, 18, 3, 1.4, 0.3, 'rgba(90,30,20,0.35)');
  var pb = []; for (i = 0; i < 6; i++) pb.push([R() * TILE, R() * TILE, 0.8 + R()]);
  wrapDraw(c, function (c2) { for (var k = 0; k < pb.length; k++) { c2.fillStyle = '#8a7a66'; c2.beginPath(); c2.arc(pb[k][0], pb[k][1], pb[k][2], 0, TAU); c2.fill(); c2.fillStyle = 'rgba(255,240,220,0.3)'; c2.fillRect(pb[k][0] - pb[k][2] * 0.5, pb[k][1] - pb[k][2] * 0.6, pb[k][2] * 0.6, 0.5); } });
};
GT.office = function (c, R) {
  c.fillStyle = '#5a6068'; c.fillRect(0, 0, TILE, TILE);
  var cs = ['#9aa0a8', '#a2a8b0', '#959ba4', '#a8aeb6'];
  for (var j = 0; j < 2; j++) for (var i = -1; i < 2; i++) { var x = i * 32 + (j % 2) * 16; c.fillStyle = cs[floor(R() * 4)]; c.fillRect(x + 0.6, j * 32 + 0.6, 30.8, 30.8); c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(x + 0.6, j * 32 + 0.6, 30.8, 1); }
  c.strokeStyle = 'rgba(80,86,96,0.25)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(4, 10); c.quadraticCurveTo(14, 16, 24, 12); c.quadraticCurveTo(28, 20, 30, 26); c.moveTo(38, 40); c.quadraticCurveTo(48, 44, 60, 56); c.stroke();
  c.fillStyle = 'rgba(240,248,255,0.05)'; c.beginPath(); c.moveTo(6, 64); c.lineTo(18, 64); c.lineTo(58, 0); c.lineTo(46, 0); c.closePath(); c.fill();
};
GT.archive = function (c, R) {
  c.fillStyle = '#1a0f08'; c.fillRect(0, 0, TILE, TILE);
  var cs = ['#5a3a22', '#62402a', '#56361f', '#6a4630'];
  for (var bj = 0; bj < 4; bj++) for (var bi = 0; bi < 4; bi++) {
    var x0 = bi * 16, y0 = bj * 16, hor = (bi + bj) % 2 === 0;
    for (var k = 0; k < 3; k++) { c.fillStyle = cs[floor(R() * 4)]; if (hor) c.fillRect(x0 + 0.4, y0 + k * 5.33 + 0.4, 15.2, 4.6); else c.fillRect(x0 + k * 5.33 + 0.4, y0 + 0.4, 4.6, 15.2); }
    c.fillStyle = 'rgba(255,220,170,0.06)'; c.fillRect(x0 + 0.4, y0 + 0.4, 15.2, 0.8);
  }
  c.fillStyle = 'rgba(255,200,140,0.07)'; c.beginPath(); c.moveTo(0, 50); c.lineTo(0, 64); c.lineTo(14, 64); c.lineTo(64, 14); c.lineTo(64, 0); c.lineTo(50, 0); c.closePath(); c.fill();
};
GT.wall = function (c, R) {
  c.fillStyle = '#14181c'; c.fillRect(0, 0, TILE, TILE);
  var cs = ['#343c44', '#2e363e', '#38404a', '#30383f'];
  var rows = [[0, 22, 0], [22, 20, 14], [42, 22, 30]];
  for (var r = 0; r < 3; r++) for (var i = -1; i < 3; i++) { var x = i * 32 + rows[r][2], w = 31; c.fillStyle = cs[floor(R() * 4)]; c.fillRect(x + 0.8, rows[r][0] + 0.8, w, rows[r][1] - 1.6); c.fillStyle = 'rgba(180,200,220,0.08)'; c.fillRect(x + 0.8, rows[r][0] + 0.8, w, 1); }
  wrapEll(c, 20, 30, 12, 3.5, 0, 'rgba(120,150,175,0.16)'); wrapEll(c, 50, 8, 8, 2.5, 0, 'rgba(120,150,175,0.12)');
  c.fillStyle = 'rgba(200,220,240,0.22)'; c.fillRect(13, 28.5, 8, 0.6); c.fillRect(46, 7, 5, 0.6);
  speck(c, R, 40, ['rgba(0,0,0,0.25)', 'rgba(170,190,210,0.1)'], 1);
};
GT.seam = function (c, R) {
  c.fillStyle = '#8a9e9c'; c.fillRect(0, 0, TILE, TILE);
  var cs = ['#b8c8c4', '#b2c2be', '#bccdc9', '#aebebb'];
  for (var j = 0; j < 2; j++) for (var i = 0; i < 2; i++) { c.fillStyle = cs[floor(R() * 4)]; c.fillRect(i * 32 + 0.8, j * 32 + 0.8, 30.4, 30.4); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(i * 32 + 0.8, j * 32 + 0.8, 30.4, 1); }
  speck(c, R, 30, ['rgba(60,90,96,0.15)', 'rgba(255,255,255,0.2)'], 1);
  wrapDraw(c, function (c2) { c2.strokeStyle = 'rgba(40,70,78,0.45)'; c2.lineWidth = 0.9; for (var k = 0; k < SEAMCR.length; k++) strokePts(c2, SEAMCR[k]); });
};
var SEAMCR = [[-4, 18, 5, 16, 11, 20, 19, 18, 26, 23, 31, 22, 38, 27], [19, 18, 21, 11, 18, 6, 21, -2], [30, 40, 37, 43, 45, 41, 52, 46, 60, 44, 68, 47], [45, 41, 47, 50, 44, 57, 46, 66]];
GT.market = function (c, R) { cobbles(c, R, ['#a89c86', '#9c907a', '#a29682', '#948872'], 'rgba(255,250,230,0.22)', '#6a6050'); };
GT.basin = function (c, R) {
  cobbles(c, R, ['#3e4c50', '#38464a', '#42524e', '#36444a'], 'rgba(200,230,240,0.14)', '#20292c');
  c.fillStyle = 'rgba(30,80,100,0.42)'; c.fillRect(0, 0, TILE, TILE);
  c.fillStyle = 'rgba(190,230,245,0.18)'; var st = [[4, 10, 14], [30, 26, 10], [44, 46, 16], [12, 52, 8]];
  for (var k = 0; k < st.length; k++) c.fillRect(st[k][0], st[k][1], st[k][2], 0.7);
};
GT.rooftop = function (c, R) {
  c.fillStyle = '#22262e'; c.fillRect(0, 0, TILE, TILE);
  var cs = ['#4a5060', '#464c5a', '#505666', '#42485a', '#545a68'];
  for (var j = 0; j < 8; j++) for (var i = -1; i < 5; i++) { var x = i * 12.8 + (j % 2) * 6.4; c.fillStyle = cs[floor(R() * cs.length)]; c.fillRect(x + 0.5, j * 8, 11.8, 7.4); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x + 0.5, j * 8 + 6.4, 11.8, 1); c.fillStyle = 'rgba(255,220,190,0.08)'; c.fillRect(x + 0.5, j * 8, 11.8, 0.8); }
  wrapEll(c, 40, 20, 4, 2.5, 0, 'rgba(120,140,90,0.3)');
};
GT.clinic = function (c, R) {
  c.fillStyle = '#7a847c'; c.fillRect(0, 0, TILE, TILE);
  for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) { var v = R(); c.fillStyle = (i + j) % 2 ? (v < 0.5 ? '#c8d0c4' : '#c2cabf') : (v < 0.5 ? '#aebcb0' : '#a8b6aa'); c.fillRect(i * 16 + 0.7, j * 16 + 0.7, 14.6, 14.6); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(i * 16 + 0.7, j * 16 + 0.7, 14.6, 0.8); }
  c.strokeStyle = 'rgba(90,100,90,0.3)'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(18, 20); c.lineTo(24, 26); c.lineTo(22, 30); c.stroke();
  speck(c, R, 16, ['rgba(80,90,80,0.15)'], 1);
};
/* animated overlays for ground(): glowing seam cracks, water sheen */
var GOVL = {};
function groundOverlay(g, key, x0, y0, w, h, t) {
  if (key !== 'seam' && key !== 'basin') return;
  var m = PATS ? PATS.get(g) : null, pk = '~' + key, pat = m && m[pk];
  if (!pat) {
    var cv = GOVL[key];
    if (!cv) {
      cv = mk(TILE * TRES, TILE * TRES); var c = cv.getContext('2d'); c.scale(TRES, TRES);
      if (key === 'seam') wrapDraw(c, function (c2) { c2.lineJoin = 'round'; for (var k = 0; k < SEAMCR.length; k++) { c2.strokeStyle = 'rgba(120,230,255,0.18)'; c2.lineWidth = 1.8; strokePts(c2, SEAMCR[k]); c2.strokeStyle = 'rgba(225,252,255,0.75)'; c2.lineWidth = 0.45; strokePts(c2, SEAMCR[k]); } });
      else { c.fillStyle = 'rgba(200,235,250,0.5)'; var st = [[2, 6, 20], [34, 20, 18], [16, 38, 24], [44, 56, 14]]; wrapDraw(c, function (c2) { for (var k = 0; k < st.length; k++) { c2.beginPath(); c2.ellipse(st[k][0] + st[k][2] / 2, st[k][1], st[k][2] / 2, 0.9, 0, 0, TAU); c2.fill(); } }); }
      GOVL[key] = cv;
    }
    pat = g.createPattern(cv, 'repeat');
    try { if (pat && pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix([1 / TRES, 0, 0, 1 / TRES, 0, 0])); } catch (e) { rep(e); }
    if (m) m[pk] = pat;
  }
  if (!pat) return;
  var a = key === 'seam' ? 0.25 + 0.5 * (0.5 + 0.5 * sin(t * 1.4)) : 0.25 + 0.2 * sin(t * 0.9);
  g.globalAlpha = a; g.globalCompositeOperation = 'lighter';
  if (key === 'basin') { g.translate((t * 3) % TILE, 0); g.fillStyle = pat; g.fillRect(x0 - (t * 3) % TILE, y0, w, h); }
  else { g.fillStyle = pat; g.fillRect(x0, y0, w, h); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

/* --- Kessel Reach decor props --- */
DEC.barrel = function (g, t) {
  shadowE(g, 1, 0, 10, 3);
  g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-10, -9, -8, -18); g.lineTo(8, -18); g.quadraticCurveTo(10, -9, 8, 0); g.closePath(); fillS(g, '#7a5232');
  g.fillStyle = C('#5a3a22'); g.fillRect(3, -17.5, 4.5, 17);
  g.fillStyle = C('#9a6a42'); g.fillRect(-6, -17.5, 2.5, 17);
  g.fillStyle = C('#3a3a42'); g.fillRect(-9.2, -15, 18.4, 1.8); g.fillRect(-9.2, -4, 18.4, 1.8);
  ell(g, 0, -18, 8, 2.6); fillS(g, '#a87a4e');
  g.strokeStyle = C('#6a4a2a'); g.lineWidth = 0.6; g.beginPath(); g.moveTo(-6, -18); g.lineTo(6, -18); g.stroke(); g.strokeStyle = C(OUT);
};
DEC.rope = function (g, t) {
  shadowE(g, 0, 0, 13, 3.5);
  ell(g, 0, -1.5, 12, 4.5); fillS(g, '#8a7450');
  g.strokeStyle = C('#b89a68'); g.lineWidth = 1.2;
  for (var k = 0; k < 3; k++) { ell(g, 0, -2 - k * 1.4, 10 - k * 2.6, 3.6 - k * 0.8); g.stroke(); }
  g.fillStyle = C('#3a2e20'); ell(g, 0, -5.4, 2.4, 0.9); g.fill();
  g.strokeStyle = C('#8a7450'); g.lineWidth = 1.8; g.beginPath(); g.moveTo(10, -2); g.quadraticCurveTo(16, 0, 19, -2); g.stroke();
  g.strokeStyle = C(OUT);
};
DEC.cot = function (g, t) {
  shadowE(g, 0, 0, 17, 3.5);
  g.strokeStyle = C('#4a3a2a'); g.lineWidth = 1.6; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-10, -8); g.moveTo(-10, 0); g.lineTo(-14, -8); g.moveTo(10, 0); g.lineTo(14, -8); g.moveTo(14, 0); g.lineTo(10, -8); g.stroke();
  g.strokeStyle = C(OUT); g.lineWidth = 1.2;
  poly(g, [-16, -8, 16, -8, 16, -11, -16, -11]); fillS(g, '#b8ae94');
  g.beginPath(); g.moveTo(-6, -11); g.quadraticCurveTo(2, -15, 15, -12); g.lineTo(15, -8.5); g.lineTo(-6, -8.5); g.closePath(); fillS(g, '#5a6070');
  g.fillStyle = C('#8a3a34'); g.fillRect(4, -13.5, 2, 5);
  ell(g, -11, -12, 4.5, 2); fillS(g, '#e8e2d4');
};
DEC.desk = function (g, t) {
  shadowE(g, 0, 0, 15, 3.5);
  poly(g, [-13, 0, -13, -12, -10, -12, -10, 0]); fillS(g, '#4a3220');
  poly(g, [10, 0, 10, -12, 13, -12, 13, 0]); fillS(g, '#4a3220');
  poly(g, [-1, -3, -1, -12, 10, -12, 10, -3]); fillS(g, '#5a3e28');
  g.fillStyle = C('#c8a050'); g.fillRect(3.5, -8, 2.5, 1);
  poly(g, [-15, -12, 15, -12, 15, -15, -15, -15]); fillS(g, '#7a5434');
  g.save(); g.translate(-5, -15.5); g.rotate(-0.1); g.fillStyle = C('#e8e2d0'); g.fillRect(-5, -0.6, 10, 0.9); g.restore();
  poly(g, [6, -15, 6, -18, 9, -18, 9, -15]); fillS(g, '#1e1e26');
  g.strokeStyle = C('#e8e2d0'); g.lineWidth = 0.8; g.beginPath(); g.moveTo(7.5, -18); g.lineTo(10, -23); g.stroke(); g.strokeStyle = C(OUT);
};
DEC.cage = function (g, t) {
  shadowE(g, 0, 0, 13, 3.5);
  g.fillStyle = 'rgba(10,8,14,0.55)'; g.fillRect(-10, -22, 20, 22);
  poly(g, [-12, 0, 12, 0, 12, -2.5, -12, -2.5]); fillS(g, '#3a3a44');
  poly(g, [-12, -22, 12, -22, 12, -24.5, -12, -24.5]); fillS(g, '#4a4a56');
  g.strokeStyle = C('#5a5a68'); g.lineWidth = 1.3; g.beginPath(); for (var x = -10; x <= 10; x += 4) { g.moveTo(x, -2.5); g.lineTo(x, -22); } g.stroke();
  g.strokeStyle = C('#8a8a9a'); g.lineWidth = 0.5; g.beginPath(); for (x = -10; x <= 10; x += 4) { g.moveTo(x - 0.4, -3); g.lineTo(x - 0.4, -21); } g.stroke();
  g.strokeStyle = C(OUT); g.lineWidth = 1; g.beginPath(); g.arc(0, -27, 2.4, 0, TAU); g.stroke();
  g.fillStyle = C('#8a6a3a'); g.fillRect(6, -13, 3, 3);
};
DEC.sandbag = function (g, t) {
  shadowE(g, 0, 0, 15, 3.5);
  var b = [[-7, -3], [3, -3], [12, -3], [-2, -8.5], [8, -8.5], [3, -14]];
  for (var i = 0; i < b.length; i++) { ell(g, b[i][0] - 3, b[i][1], 6, 3.2); fillS(g, i % 2 ? '#8a8064' : '#9a9070'); g.fillStyle = 'rgba(255,250,220,0.2)'; ell(g, b[i][0] - 4.5, b[i][1] - 1.2, 3, 0.9); g.fill(); g.strokeStyle = C('#5a5440'); g.lineWidth = 0.6; g.beginPath(); g.moveTo(b[i][0] + 1, b[i][1] - 2.4); g.lineTo(b[i][0] + 1, b[i][1] + 2.4); g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = 1.2; }
};
DEC.pipe = function (g, t, lw, x) {
  shadowE(g, 0, 0, 12, 3);
  poly(g, [-9, 0, -9, -16, -3, -16, -3, 0]); fillS(g, '#5a5048');
  g.beginPath(); g.moveTo(-9, -16); g.quadraticCurveTo(-9, -23, -2, -23); g.lineTo(12, -23); g.lineTo(12, -17); g.lineTo(-2, -17); g.quadraticCurveTo(-3, -17, -3, -16); g.closePath(); fillS(g, '#5a5048');
  g.fillStyle = C('#7a6a5e'); g.fillRect(-8, -15, 1.6, 14); g.fillRect(-1, -22, 12, 1.4);
  poly(g, [11, -24.5, 14, -24.5, 14, -15.5, 11, -15.5]); fillS(g, '#4a4038');
  g.fillStyle = C('#8a4a2a'); ell(g, -6, -6, 2.5, 1.5); g.fill(); ell(g, 4, -20, 2, 1.2); g.fill();
  g.beginPath(); g.arc(-6, -10, 4, 0, TAU); g.strokeStyle = C('#a83a2a'); g.lineWidth = 1.4; g.stroke(); g.beginPath(); g.moveTo(-10, -10); g.lineTo(-2, -10); g.moveTo(-6, -14); g.lineTo(-6, -6); g.lineWidth = 0.8; g.stroke(); g.strokeStyle = C(OUT);
  var q = (t * 0.8 + x * 0.01) % 1; g.fillStyle = 'rgba(150,190,220,' + (0.8 * (1 - q)).toFixed(3) + ')'; g.fillRect(13, -15 + q * 13, 1, 1.6);
  g.fillStyle = 'rgba(90,130,160,0.5)'; ell(g, 13.5, 0, 3, 0.9); g.fill();
};
DEC.stall = function (g, t, lw, x) {
  shadowE(g, 0, 0, 17, 4);
  poly(g, [-14, 0, -14, -24, -12.5, -24, -12.5, 0]); fillS(g, '#4a3424'); poly(g, [12.5, 0, 12.5, -24, 14, -24, 14, 0]); fillS(g, '#4a3424');
  poly(g, [-15, 0, -15, -9, 15, -9, 15, 0]); fillS(g, '#7a5434');
  var pc = ['#d84a3a', '#e8a030', '#6a9a3a'];
  for (var i = 0; i < 6; i++) { circ(g, -10 + i * 4, -10.5, 2); g.fillStyle = C(pc[i % 3]); g.fill(); }
  var sw = sin(t * 2 + x * 0.05) * 0.6;
  for (i = 0; i < 6; i++) { var x0 = -17 + i * 34 / 6, x1 = x0 + 34 / 6; g.beginPath(); g.moveTo(x0 + 2 - i * 0, -29); g.lineTo(x1 + 2, -29); g.lineTo(x1, -23 + sw); g.lineTo(x0, -23 + sw); g.closePath(); g.fillStyle = C(i % 2 ? '#f0e8d8' : '#c84a3a'); g.fill(); }
  poly(g, [-15, -29, 19, -29, 17, -23 + sw, -17, -23 + sw]); g.stroke();
};
DEC.chimney = function (g, t, lw, x) {
  shadowE(g, 0, 0, 10, 2.8);
  poly(g, [-7, 0, -7, -22, 7, -22, 7, 0]); fillS(g, '#8a5040');
  g.strokeStyle = C('#5a3028'); g.lineWidth = 0.6; g.beginPath(); for (var y = -3; y > -22; y -= 3.5) { g.moveTo(-7, y); g.lineTo(7, y); } g.stroke(); g.strokeStyle = C(OUT); g.lineWidth = 1.2;
  g.fillStyle = C('#6a3a2e'); g.fillRect(3, -21.5, 3.6, 21);
  poly(g, [-8.5, -22, 8.5, -22, 8.5, -25, -8.5, -25]); fillS(g, '#6a4a3e');
  poly(g, [-5, -25, -5, -30, -1.5, -30, -1.5, -25]); fillS(g, '#c87a5a'); poly(g, [1.5, -25, 1.5, -29, 5, -29, 5, -25]); fillS(g, '#b86a4a');
  for (var k = 0; k < 3; k++) { var q = (t * 0.3 + k / 3 + x * 0.003) % 1; g.fillStyle = 'rgba(190,190,200,' + (0.4 * (1 - q)).toFixed(3) + ')'; circ(g, -3 + q * 8 + sin(t + k) * 1.5, -32 - q * 18, 2 + q * 5); g.fill(); }
};
DEC.ledger = function (g, t) {
  shadowE(g, 0, 0, 12, 3);
  var cols = ['#4a3a5a', '#5a2a2a', '#2a3a4a', '#6a5a3a'], y = 0;
  for (var i = 0; i < 4; i++) { var h = 3.4, o = [0, 1.5, -1, 0.5][i]; poly(g, [-9 + o, y, 9 + o, y, 9 + o, y - h, -9 + o, y - h]); fillS(g, cols[i]); g.fillStyle = C('#e0d8c4'); g.fillRect(6.5 + o, y - h + 0.8, 2, h - 1.6); y -= h; }
  g.save(); g.translate(7, 1); g.rotate(0.3); poly(g, [-4, 0, 5, 0, 5, -1, -4, -1]); fillS(g, '#e8e2d0'); g.restore();
};
/* ==== KESSEL PROPS END ==== */
function getTile(area) {
  var key = GT.hasOwnProperty(area) ? area : 'stone';
  if (TILES[key]) return TILES[key];
  var cv = mk(TILE * TRES, TILE * TRES), c = cv.getContext('2d');
  c.scale(TRES, TRES);
  try { GT[key](c, RNG(hashStr(key) + 3)); } catch (e) { rep(e); }
  TILES[key] = cv; return cv;
}
function ground(g, area, x0, y0, w, h, t) {
  if (!g) return;
  x0 = +x0 || 0; y0 = +y0 || 0; w = +w || 0; h = +h || 0; t = +t || 0;
  var key = GT.hasOwnProperty(area) ? area : 'stone';
  g.save();
  try {
    var m = PATS ? PATS.get(g) : null;
    if (!m) { m = {}; if (PATS) PATS.set(g, m); }
    var pat = m[key];
    if (!pat) {
      pat = g.createPattern(getTile(key), 'repeat');
      try { if (pat && pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix([1 / TRES, 0, 0, 1 / TRES, 0, 0])); } catch (e) { rep(e); }
      m[key] = pat;
    }
    g.fillStyle = pat || '#6a6672'; g.fillRect(x0, y0, w, h);
    var p = 0.5 + 0.5 * sin(t * 1.6);
    if (key === 'rift') { g.fillStyle = 'rgba(255,70,20,' + (0.06 * p).toFixed(3) + ')'; g.fillRect(x0, y0, w, h); }
    else if (key === 'void') { g.fillStyle = 'rgba(150,80,255,' + (0.06 * p).toFixed(3) + ')'; g.fillRect(x0, y0, w, h); }
    else if (key === 'mine') { g.fillStyle = 'rgba(60,200,255,' + (0.03 * p).toFixed(3) + ')'; g.fillRect(x0, y0, w, h); }
    else if (key === 'seam' || key === 'basin') groundOverlay(g, key, x0, y0, w, h, t);
  } catch (e) { rep(e); }
  g.restore();
}

/* ================================================================ RANK BADGE */
var RANKCOL = { 'E-': '#8a90a0', 'E': '#a4adc4', 'D': '#5ee08a', 'C': '#57b6ff', 'B': '#b98cff', 'A': '#ffb347', 'S': '#ffd84a', 'SS': '#ff6a8a', 'SSS': 'rainbow' };
function hexPath(g, x, y, r) { g.beginPath(); for (var i = 0; i < 6; i++) { var a = -PI / 2 + i * PI / 3; if (i) g.lineTo(x + cos(a) * r, y + sin(a) * r); else g.moveTo(x + cos(a) * r, y + sin(a) * r); } g.closePath(); }
function rankBadge(g, x, y, size, text, color, t) {
  if (!g) return;
  x = +x || 0; y = +y || 0; size = +size || 40; t = +t || 0; text = text == null ? '' : String(text);
  g.save();
  try {
    var r = size / 2, rb = color === 'rainbow' || (!color && RANKCOL[text] === 'rainbow');
    var col = rb ? rainbow(t) : normCol(color || RANKCOL[text] || '#a4adc4');
    var tier = text.indexOf('SSS') === 0 ? 3 : text.indexOf('SS') === 0 ? 2 : text.indexOf('S') === 0 ? 1 : 0;
    var pulse = 0.5 + 0.5 * sin(t * 2.5);
    var op = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    glow(g, x, y, r * (1.6 + tier * 0.15 + pulse * 0.1), col, 0.45 + 0.15 * pulse + tier * 0.1);
    g.globalCompositeOperation = op;
    if (tier) {
      for (var i = 0; i < 2 + tier * 2; i++) {
        var n = 2 + tier * 2, a = -PI / 2 + (i - (n - 1) / 2) * 0.42, w = 0.16;
        g.fillStyle = shade(col, 0.2); g.strokeStyle = shade(col, -0.5); g.lineWidth = max(1, r * 0.05);
        g.beginPath(); g.moveTo(x + cos(a - w) * r * 0.8, y + sin(a - w) * r * 0.8); g.lineTo(x + cos(a) * r * (1.3 + (i % 2) * 0.1), y + sin(a) * r * (1.3 + (i % 2) * 0.1)); g.lineTo(x + cos(a + w) * r * 0.8, y + sin(a + w) * r * 0.8); g.closePath(); g.fill(); g.stroke();
      }
    }
    hexPath(g, x, y + r * 0.04, r); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fill();
    hexPath(g, x, y, r);
    g.fillStyle = lin(g, x, y - r, x, y + r, [[0, shade(col, 0.75)], [0.35, shade(col, 0.1)], [0.5, shade(col, 0.85)], [0.7, shade(col, -0.35)], [1, shade(col, -0.6)]]);
    g.fill(); g.lineWidth = max(1, r * 0.06); g.strokeStyle = shade(col, -0.7); g.stroke();
    var ir = r * 0.78;
    hexPath(g, x, y, ir);
    g.fillStyle = rad(g, x - r * 0.2, y - r * 0.3, 0, r, [[0, shade(col, 0.35)], [0.6, shade(col, -0.25)], [1, shade(col, -0.6)]]);
    g.fill(); g.lineWidth = max(0.8, r * 0.04); g.strokeStyle = shade(col, 0.7); g.stroke();
    g.save(); hexPath(g, x, y, ir); g.clip();
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y - r); g.lineTo(x + r, y - r * 0.15); g.quadraticCurveTo(x, y + r * 0.1, x - r, y - r * 0.05); g.closePath(); g.fill();
    var sp = ((t * 0.5) % 1.8) - 0.4, sx = x - r * 1.4 + sp * r * 2.8;
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(sx, y - r); g.lineTo(sx + r * 0.35, y - r); g.lineTo(sx - r * 0.25, y + r); g.lineTo(sx - r * 0.6, y + r); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(sx + r * 0.5, y - r); g.lineTo(sx + r * 0.62, y - r); g.lineTo(sx + r * 0.02, y + r); g.lineTo(sx - r * 0.1, y + r); g.closePath(); g.fill();
    g.restore();
    var fs = text.length <= 1 ? r * 1.05 : text.length === 2 ? r * 0.8 : r * 0.6;
    g.font = '900 ' + fs.toFixed(1) + 'px "Arial Black", "Trebuchet MS", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    var ty = y + r * 0.06;
    g.lineJoin = 'round'; g.lineWidth = max(1.5, fs * 0.16); g.strokeStyle = shade(col, -0.75); g.strokeText(text, x, ty);
    g.fillStyle = lin(g, x, ty - fs / 2, x, ty + fs / 2, [[0, '#ffffff'], [0.55, shade(col, 0.75)], [1, shade(col, 0.3)]]);
    g.fillText(text, x, ty);
    if (tier) {
      g.fillStyle = '#ffffff';
      for (i = 0; i < 3; i++) { var ss = sin(t * 3 + i * 2.1); if (ss > 0) { g.globalAlpha = ss; star4(g, x + cos(i * 2.1 + 0.5) * r * 0.85, y + sin(i * 2.1 + 0.5) * r * 0.85, r * 0.18 * ss); g.fill(); } }
      g.globalAlpha = 1;
    }
  } catch (e) { rep(e); }
  g.restore();
}

/* internals for late-game art (js/art-late.js adds backgrounds, grounds and props through this) */
ART._ = { BG: BG, GT: GT, DEC: DEC, EN: EN, TILE: TILE, OUT: OUT, RNG: RNG, hashStr: hashStr, mk: mk, mix: mix, shade: shade, rgba: rgba, C: C, normCol: normCol,
  lin: lin, rad: rad, vgrad: vgrad, glow: glow, glowE: glowE, poly: poly, ell: ell, circ: circ, fillS: fillS, shadowE: shadowE, star4: star4,
  jag: jag, strokePts: strokePts, vignette: vignette, wrapDraw: wrapDraw, speck: speck, wrapEll: wrapEll, lerp: lerp, clamp01: clamp01 };
ART.bg = bg; ART.person = person; ART.enemy = enemy; ART.decor = decor; ART.ground = ground; ART.rankBadge = rankBadge;
window.ASC.art = ART;
})();

