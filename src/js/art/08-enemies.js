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

