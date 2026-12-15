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

