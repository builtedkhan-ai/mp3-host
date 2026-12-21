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
  return { key: key, cv: cv, data: data, w: W, h: H };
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
    // the layer was built at a rounded-up size and drawn squeezed to fit, so draw the moving parts in the same frame
    if (!L.data.err) { if (L.w && L.h) g.scale(W / L.w, H / L.h); BG[name].dyn(g, L.w || W, L.h || H, t, opt, L.data); }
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

