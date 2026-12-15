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

