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

