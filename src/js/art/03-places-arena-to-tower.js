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

