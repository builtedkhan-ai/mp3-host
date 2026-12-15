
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

