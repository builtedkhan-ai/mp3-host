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

