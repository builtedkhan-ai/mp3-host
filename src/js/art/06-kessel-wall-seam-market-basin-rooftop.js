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

