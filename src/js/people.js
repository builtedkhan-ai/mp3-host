
/* MEASURED — people renderer.
   Replaces the old big-head figures with properly proportioned, flat-shaded people (about six heads tall),
   drawn in a three-quarter view facing right (face:-1 mirrors). Same call as before:
   ASC.art.person(g, x, y, scale, look, {t, face, walk, swing, talk, hurt, dim, alpha, aura}) — y is the feet. */
(function () {
  'use strict';
  var A = window.ASC = window.ASC || {};
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max;
  var OUT = '#17131a';

  /* ---------- colour helpers (with a tint for hurt / dimmed speakers) ---------- */
  var RGB = {};
  function rgb(c) {
    var v = RGB[c]; if (v) return v;
    var s = String(c || '#888').trim();
    if (s[0] !== '#') s = '#888888';
    if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
    var n = parseInt(s.slice(1, 7), 16); if (isNaN(n)) n = 0x888888;
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; RGB[c] = v; return v;
  }
  var MIX = {};
  function mix(a, b, t) {
    if (t <= 0) return a; var k = a + '|' + b + '|' + t, v = MIX[k]; if (v) return v;
    var x = rgb(a), y = rgb(b);
    v = 'rgb(' + Math.round(x[0] + (y[0] - x[0]) * t) + ',' + Math.round(x[1] + (y[1] - x[1]) * t) + ',' + Math.round(x[2] + (y[2] - x[2]) * t) + ')';
    if (!v.startsWith('rgb(')) v = a;
    MIX[k] = v; return v;
  }
  function hex(c) { var v = rgb(c); return '#' + ((1 << 24) + (v[0] << 16) + (v[1] << 8) + v[2]).toString(16).slice(1); }
  function dark(c, a) { return hex(mixHex(c, '#120c18', a)); }
  function light(c, a) { return hex(mixHex(c, '#ffffff', a)); }
  function mixHex(a, b, t) { var x = rgb(a), y = rgb(b); return '#' + [0, 1, 2].map(function (i) { var n = Math.round(x[i] + (y[i] - x[i]) * t); return (n < 16 ? '0' : '') + n.toString(16); }).join(''); }
  var TC = null, TA = 0;
  function C(c) { return TA > 0 ? mix(hex(c), TC, TA) : c; }

  /* ---------- small drawing helpers ---------- */
  var g, LW;
  function fillOut(c) { g.fillStyle = C(c); g.fill(); g.lineWidth = LW; g.strokeStyle = C(OUT); g.stroke(); }
  function ell(x, y, rx, ry, r) { g.beginPath(); g.ellipse(x, y, rx, ry, r || 0, 0, PI * 2); }
  // a limb: two segments drawn as thick round strokes with an outline
  function seg(pts, w, c) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.strokeStyle = C(OUT); g.lineWidth = w + LW * 2; g.stroke();
    g.strokeStyle = C(c); g.lineWidth = w; g.stroke();
  }
  // joint chain: from (x,y), upper length a at angle u, lower length b at angle u+bend. Angles: 0 = straight down, + = forward.
  function chain(x, y, u, a, l, b) {
    var ex = x + sin(u) * a, ey = y + cos(u) * a, w = u + l, hx = ex + sin(w) * b, hy = ey + cos(w) * b;
    return [x, y, ex, ey, hx, hy, w];
  }

  /* ---------- hair ---------- */
  function hairBack(st, hc, sway, female, HX, HY) {
    var d = dark(hc, 0.25);
    if (st === 'long') {
      g.beginPath(); g.moveTo(HX - 5.4, HY - 3); g.quadraticCurveTo(HX - 8.5, HY + 6, HX - 7.5 - sway * .6, HY + 15);
      g.lineTo(HX - 1.5 - sway * .4, HY + 15.5); g.quadraticCurveTo(HX - 0.5, HY + 8, HX + 1.5, HY + 3); g.lineTo(HX + 2, HY - 4); g.closePath(); fillOut(d);
    } else if (st === 'pony') {
      g.beginPath(); g.moveTo(HX - 4.6, HY - 4.2); g.quadraticCurveTo(HX - 10 - sway, HY - 1, HX - 8.5 - sway * 1.4, HY + 10);
      g.quadraticCurveTo(HX - 6.5 - sway, HY + 4, HX - 3.5, HY - 1); g.closePath(); fillOut(d);
      ell(HX - 5.2, HY - 3.4, 1.4, 1.2); fillOut(dark(hc, .45));
    } else if (st === 'twin') {
      for (var i = 0; i < 2; i++) {
        var ox = i ? -2.2 : -5.6, sw = sway * (i ? .7 : 1);
        g.beginPath(); g.moveTo(HX + ox, HY - 2.5); g.quadraticCurveTo(HX + ox - 3.5 - sw, HY + 3, HX + ox - 2 - sw * 1.3, HY + 9.5);
        g.quadraticCurveTo(HX + ox + .2 - sw, HY + 4, HX + ox + 1.6, HY - 1); g.closePath(); fillOut(i ? hc : d);
      }
    } else if (st === 'bun') {
      ell(HX - 4.6, HY - 5.6, 3.1, 2.9); fillOut(d);
    } else if (st === 'short' && female) {
      g.beginPath(); g.moveTo(HX - 5.5, HY - 2); g.quadraticCurveTo(HX - 6.8, HY + 3.5, HX - 4.5, HY + 5); g.lineTo(HX - 1, HY + 4); g.lineTo(HX, HY - 3); g.closePath(); fillOut(d);
    }
  }
  function hairFront(st, hc, HX, HY, look) {
    var hi = light(hc, .2), female = !!look.female;
    if (st === 'bald') {
      g.globalAlpha *= .3; ell(HX - 1, HY - 5, 2.4, 1, -.25); g.fillStyle = C('#ffffff'); g.fill(); g.globalAlpha /= .3;
      return;
    }
    if (st === 'hood') return; // drawn separately
    if (st === 'mohawk') {
      // shaved sides: a faint shadow cap, then the crest
      g.globalAlpha *= .35; g.beginPath(); g.moveTo(HX - 5.2, HY - .5); g.bezierCurveTo(HX - 5, HY - 8, HX + 5, HY - 8, HX + 5.3, HY - 2); g.quadraticCurveTo(HX, HY - 5.2, HX - 5.2, HY - .5); g.fillStyle = C(hc); g.fill(); g.globalAlpha /= .35;
      g.beginPath(); g.moveTo(HX - 3.8, HY - 5.4); g.quadraticCurveTo(HX - 2.6, HY - 11, HX + 3.4, HY - 9.4); g.quadraticCurveTo(HX + 4.6, HY - 8, HX + 3.6, HY - 6.6); g.quadraticCurveTo(HX, HY - 7.8, HX - 3.8, HY - 5.4); g.closePath(); fillOut(hc);
      return;
    }
    var low = female ? 3.4 : 1.6;
    g.beginPath();
    g.moveTo(HX - 5.9, HY + low);
    g.quadraticCurveTo(HX - 6.7, HY - 3, HX - 5.4, HY - 5.6);
    if (st === 'spiky') {
      g.lineTo(HX - 7.4, HY - 8); g.lineTo(HX - 4, HY - 8.2); g.lineTo(HX - 3.6, HY - 11); g.lineTo(HX - .8, HY - 9); g.lineTo(HX + 1, HY - 11.6);
      g.lineTo(HX + 2.6, HY - 8.8); g.lineTo(HX + 5.6, HY - 9.6); g.lineTo(HX + 5.2, HY - 6.8); g.lineTo(HX + 7.8, HY - 5.6); g.lineTo(HX + 5.9, HY - 4);
    } else {
      g.bezierCurveTo(HX - 3.6, HY - 9.8, HX + 4.6, HY - 9.8, HX + 5.9, HY - 4.6);
    }
    g.quadraticCurveTo(HX + 6.5, HY - 2, HX + 5.9, HY + (female ? 2.8 : .4));     // temple strand on the near side
    g.lineTo(HX + 5, HY - 2.2);
    // fringe, swept toward the face's front
    g.quadraticCurveTo(HX + 4, HY - 3.4, HX + 3, HY - 2.4);
    g.quadraticCurveTo(HX + 2.2, HY - 4, HX + .3, HY - 3.2);
    g.quadraticCurveTo(HX - 1.4, HY - 3.8, HX - 2.4, HY - 2.2);
    g.quadraticCurveTo(HX - 3.4, HY - 3.6, HX - 4.5, HY - 2.6);
    g.lineTo(HX - 4.8, HY + low - .6);
    g.closePath(); fillOut(hc);
    g.save(); g.clip(); g.strokeStyle = C(hi); g.lineWidth = .9; g.beginPath(); g.moveTo(HX - 3.6, HY - 6.2); g.quadraticCurveTo(HX - .2, HY - 8.2, HX + 3, HY - 6.8); g.stroke(); g.restore();
  }

  /* the face, three-quarter view toward +x: two eyes, small nose, small mouth */
  function faceDraw(HX, HY, sk, hc, eyeC, look, female, t, seed, hurt, talkOn, st) {
    var showEar = !(st === 'hood' || st === 'long' || st === 'twin' || (female && st !== 'pony'));
    // head
    g.beginPath(); g.moveTo(HX - 5.1, HY - 1.5);
    g.bezierCurveTo(HX - 5.1, HY - 8.2, HX + 5.3, HY - 8.2, HX + 5.3, HY - 1.5);
    g.bezierCurveTo(HX + 5.3, HY + 3, HX + 3.6, HY + 6.2, HX + 1, HY + 6.3);
    g.bezierCurveTo(HX - 2.2, HY + 6.3, HX - 5.1, HY + 3, HX - 5.1, HY - 1.5);
    g.closePath(); fillOut(sk);
    // soft shade on the far side of the face
    g.save(); g.clip(); g.globalAlpha *= .22; g.fillStyle = C(dark(sk, .5)); g.beginPath(); g.ellipse(HX - 6.2, HY + 1, 3.2, 8, 0, 0, PI * 2); g.fill(); g.restore();
    // cheeks
    g.globalAlpha *= .16; g.fillStyle = C('#d0605a'); ell(HX + 3.4, HY + 2.6, 1.3, .8); g.fill(); ell(HX - 2.4, HY + 2.6, 1.1, .7); g.fill(); g.globalAlpha /= .16;
    // beard sits under the features
    if (look.beard) {
      g.beginPath(); g.moveTo(HX - 4.9, HY + .6);
      g.bezierCurveTo(HX - 4.7, HY + 5.2, HX - 1.6, HY + 7.6, HX + 1.1, HY + 7.4);
      g.bezierCurveTo(HX + 3.9, HY + 7.2, HX + 5.4, HY + 4, HX + 5.2, HY + .6);
      g.quadraticCurveTo(HX + 4, HY + 3, HX + 2.8, HY + 3.2);
      g.quadraticCurveTo(HX + 1.2, HY + 2.6, HX - .4, HY + 3.2);
      g.quadraticCurveTo(HX - 3, HY + 2.8, HX - 4.9, HY + .6); g.closePath(); fillOut(hc);
    }
    // eyes
    var blink = ((t + seed * 3) % 4.2) < .12, eyes = [[HX + 2.7, 1], [HX - 1.3, .86]], ey = HY + .4;
    for (var i = 0; i < 2; i++) {
      var ex = eyes[i][0], k = eyes[i][1];
      if (look.glowEyes) {
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= .55; ell(ex, ey, 2.2 * k, 1.4); g.fillStyle = eyeC; g.fill(); g.restore();
        ell(ex, ey, .9 * k, .6); g.fillStyle = C(light(eyeC, .6)); g.fill();
      } else if (blink) {
        g.strokeStyle = C(OUT); g.lineWidth = .7; g.beginPath(); g.moveTo(ex - .9 * k, ey + .2); g.quadraticCurveTo(ex, ey + .7, ex + .9 * k, ey + .2); g.stroke();
      } else {
        ell(ex, ey, .88 * k, 1.18); g.fillStyle = C(OUT); g.fill();
        ell(ex + .1, ey + .18, .58 * k, .78); g.fillStyle = C(dark(eyeC, .05)); g.fill();
        ell(ex + .3 * k, ey - .38, .3, .3); g.fillStyle = C('#ffffff'); g.fill();
        if (female) { g.strokeStyle = C(OUT); g.lineWidth = .5; g.beginPath(); g.moveTo(ex - 1 * k, ey - .7); g.quadraticCurveTo(ex, ey - 1.6, ex + 1.1 * k, ey - 1); g.stroke(); }
      }
      // brow
      var bw = 1.25 * k, by = ey - 2.3 + (hurt ? .5 : 0);
      g.strokeStyle = C(dark(hc, .15)); g.lineWidth = .8; g.lineCap = 'round';
      g.beginPath(); g.moveTo(ex - bw, by + .25); g.quadraticCurveTo(ex, by - .55, ex + bw, by + .25 + (hurt ? -.4 : 0)); g.stroke();
    }
    // nose: a small hook of shade
    g.strokeStyle = C(dark(sk, .38)); g.lineWidth = .55; g.beginPath(); g.moveTo(HX + 1.5, HY + 1.2); g.quadraticCurveTo(HX + 2.1, HY + 2.6, HX + 1.2, HY + 2.8); g.stroke();
    // mouth
    var talk = talkOn ? max(0, sin(t * 15)) : 0;
    if (talk > .15) { ell(HX + 1.3, HY + 4.2, .9, .35 + talk * .6); g.fillStyle = C('#5a2a2a'); g.fill(); }
    else { g.strokeStyle = C(dark(sk, .5)); g.lineWidth = .6; g.beginPath(); g.moveTo(HX + .3, HY + 4.1); g.quadraticCurveTo(HX + 1.3, HY + (hurt ? 3.7 : 4.6), HX + 2.4, HY + 4); g.stroke(); }
    return showEar;
  }
  function earDraw(HX, HY, sk) { ell(HX - 5.2, HY + 1.1, 1.1, 1.55); g.fillStyle = C(sk); g.fill(); g.strokeStyle = C(OUT); g.lineWidth = LW * .8; g.stroke(); g.strokeStyle = C(dark(sk, .35)); g.lineWidth = .4; g.beginPath(); g.arc(HX - 5.1, HY + 1.1, .55, -1.2, 1.4); g.stroke(); }

  /* ---------- weapons (drawn in the hand's frame: +y runs along the forearm) ---------- */
  function weapon(kind, wc, hx, hy, ang, act, glow) {
    g.save(); g.translate(hx, hy); g.rotate(-ang);
    var lw = LW;
    if (kind === 'sword') {
      g.fillStyle = C('#3a2c24'); g.fillRect(-.8, -3.6, 1.6, 4.4);
      g.beginPath(); g.rect(-3, .2, 6, 1.4); fillOut('#8a7a5a');
      g.beginPath(); g.moveTo(-1.2, 1.6); g.lineTo(-1.2, 19); g.lineTo(0, 22); g.lineTo(1.2, 19); g.lineTo(1.2, 1.6); g.closePath(); fillOut(light(wc, .35));
      g.strokeStyle = C(dark(wc, .1)); g.lineWidth = .5; g.beginPath(); g.moveTo(0, 2.5); g.lineTo(0, 18.5); g.stroke();
    } else if (kind === 'club') {
      g.beginPath(); g.moveTo(-1, -2.5); g.lineTo(1, -2.5); g.lineTo(2.6, 14); g.quadraticCurveTo(0, 16.5, -2.6, 14); g.closePath(); fillOut(wc);
      g.strokeStyle = C(dark(wc, .35)); g.lineWidth = .6; g.beginPath(); g.moveTo(-1.2, 7); g.lineTo(1.6, 7.6); g.moveTo(-1.6, 10.5); g.lineTo(2, 11); g.stroke();
    } else if (kind === 'spear') {
      seg([0, -16, 0, 18], 1.3, dark(wc, .1));
      g.beginPath(); g.moveTo(-1.6, 18); g.lineTo(0, 25.5); g.lineTo(1.6, 18); g.closePath(); fillOut('#cfd6de');
    } else if (kind === 'staff') {
      seg([0, -14, 0, 16], 1.3, '#6a4a30');
      ell(0, 18.2, 2.4, 2.4); fillOut(wc);
      g.globalAlpha *= .35 + .4 * glow; ell(0, 18.2, 4.6, 4.6); g.fillStyle = C(wc); g.fill(); g.globalAlpha = g.globalAlpha / (.35 + .4 * glow);
    } else if (kind === 'bow') {
      g.rotate(PI / 2);
      g.lineCap = 'round'; g.strokeStyle = C(OUT); g.lineWidth = 2.2 + lw; g.beginPath(); g.arc(-3, 0, 11, -1.1, 1.1); g.stroke();
      g.strokeStyle = C(wc); g.lineWidth = 2.2; g.stroke();
      g.strokeStyle = C('#e8e0d0'); g.lineWidth = .5; g.beginPath(); g.moveTo(-3 + 11 * cos(-1.1), 11 * sin(-1.1)); g.lineTo(-3 + 11 * cos(-1.1) - act * 5, 0); g.lineTo(-3 + 11 * cos(1.1), 11 * sin(1.1)); g.stroke();
    } else if (kind === 'daggers') {
      g.beginPath(); g.moveTo(-.9, .5); g.lineTo(-.9, 7.5); g.lineTo(0, 9.5); g.lineTo(.9, 7.5); g.lineTo(.9, .5); g.closePath(); fillOut(light(wc, .25));
      g.fillStyle = C('#3a2c24'); g.fillRect(-.7, -2.4, 1.4, 2.8);
    }
    g.restore();
  }

  /* ---------- the figure ---------- */
  function draw(G, x, y, s, look, o) {
    g = G;
    var t = +o.t || 0, face = o.face < 0 ? -1 : 1, walk = +o.walk || 0, moving = walk !== 0;
    var sw = (typeof o.swing === 'number' && o.swing >= 0 && o.swing <= 1) ? o.swing : -1;
    var hurt = +o.hurt || 0;
    if (hurt > 0) { TC = hurt > .45 ? '#ffffff' : '#ff3a4a'; TA = Math.round(min(.85, hurt > .45 ? hurt : hurt * 1.5) * 10) / 10; }
    else if (o.dim) { TC = '#100c18'; TA = .45; } else { TC = null; TA = 0; }
    var al = o.alpha == null ? 1 : max(0, min(1, +o.alpha)); if (!(al > 0)) return;
    g.globalAlpha *= al;

    var female = !!look.female, st = look.hairStyle || 'short';
    var hc = look.hair || '#2a2622', sk = look.skin || '#e9c3a0', top = look.top || '#4f5560', tr = look.top2 || '#7c8594';
    var pants = look.pants || '#2c2f36', boots = look.shoes || dark(pants, .45), eyeC = look.eye || '#3a3030';
    var wk = look.weapon || 'none', wc = look.weaponCol || '#bfe6ff', cape = look.cape || null;
    var seed = 0; for (var i = 0; i < hc.length; i++) seed += hc.charCodeAt(i) * (i + 1); seed = (seed % 97) / 15;

    g.translate(x, y); g.scale(s, s);
    // ground shadow
    g.fillStyle = 'rgba(0,0,0,.26)'; ell(0, 0, 9.5, 2.6); g.fill();
    g.scale(face, 1);
    LW = Math.max(.5, 1.15 / Math.sqrt(Math.max(.6, s)));

    var breath = sin(t * 2.2 + seed), bob = moving ? -abs(sin(walk)) * 1.6 : breath * .35;
    var act = sw >= 0 ? sin(sw * PI) : 0;
    var lean = moving ? .06 : 0;
    var HX = 1.1 + (moving ? .8 : 0) + act * .8, HY = -58 + bob, SH = -50 + bob, WA = -34 + bob * .6, HIP = -32.5 + bob * .5;
    var shW = female ? 6.2 : 7.2;
    var sway = sin(t * 1.9 + seed) * .8 + (moving ? 1.6 + sin(walk * 2) * .8 : 0);

    if (o.aura) {
      g.save(); g.globalCompositeOperation = 'lighter';
      for (var k = 0; k < 3; k++) { g.globalAlpha = .08 + .04 * sin(t * 4 + k); ell(0, -32, 13 + k * 3, 34 + k * 2); g.fillStyle = o.aura; g.fill(); }
      g.restore();
    }

    /* limbs pose. 0 = hanging straight down, + = forward */
    var fa = .12 + breath * .03, fe = .35, ba = -.12 - breath * .03, be = .3;
    var fl = 0, bl = 0, flK = 0, blK = 0;
    if (moving) {
      var sp = sin(walk);
      fa = -sp * .7 + .05; fe = .45 + max(0, -sp) * .3; ba = sp * .7; be = .4 + max(0, sp) * .3;
      fl = sp * .4; bl = -sp * .4; flK = max(0, -sp) * .9 + .1; blK = max(0, sp) * .9 + .1;
    }
    var glow = 0;
    if (sw >= 0) {
      var e = sw < .3 ? sw / .3 : 1, back = sw < .3 ? sw / .3 : 0;
      if (wk === 'sword' || wk === 'club' || wk === 'daggers') {
        // raise behind the head, then cut down and forward
        if (sw < .3) { fa = .1 + 2.6 * (sw / .3); fe = .2; }
        else if (sw < .6) { var q = (sw - .3) / .3; fa = 2.7 - q * 2.1; fe = .2 - q * .4; }
        else { q = (sw - .6) / .4; fa = .6 - q * .45; fe = -.2 + q * .55; }
        if (wk === 'daggers') { ba = fa * .6 - .4; be = .2; }
      } else if (wk === 'spear') {
        fa = 1.35 + act * .2; fe = -.05; ba = .9 + act * .3; be = .2;
      } else if (wk === 'bow') {
        fa = 1.5; fe = 0; ba = 1.3; be = 1.5 - act * .4;
      } else if (wk === 'fists') {
        fa = .4 + act * 1.15; fe = 1.1 - act * 1.1; ba = .3; be = 1.4;
      } else { // cast: arm straight out, hand flares
        fa = .2 + min(1, sw / .25) * 1.35; fe = -.05; ba = -.15 + act * .25; be = .6; glow = sw > .2 && sw < .75 ? sin((sw - .2) / .55 * PI) : 0;
      }
      fl = act * .25; bl = -act * .2;
    }

    /* cape (behind everything) */
    if (cape) {
      var cf = moving ? 3 + sin(walk * 2) : sin(t * 1.6 + seed) * .8;
      g.beginPath(); g.moveTo(-shW + 1, SH + 1); g.lineTo(shW - 2, SH + 1);
      g.quadraticCurveTo(shW - 3, -30, 1 - cf * .4, -17); g.quadraticCurveTo(-5 - cf, -15.5, -9 - cf * 1.4, -17.5);
      g.quadraticCurveTo(-9 - cf * .6, -32, -shW + 1, SH + 1); g.closePath(); fillOut(dark(cape, .1));
    }

    /* back arm */
    var bs = chain(-1.6, SH + 1.6, ba, 9.6, be, 9.2);
    seg(bs.slice(0, 6), 3.6, dark(top, .32));
    ell(bs[4], bs[5], 1.8, 1.8); fillOut(dark(sk, .18));
    if (wk === 'daggers') weapon('daggers', dark(wc, .1), bs[4], bs[5], bs[6], act, 0);

    g.save(); headT(HX, HY); hairBack(st, hc, sway, female, HX, HY); g.restore();

    /* legs */
    var legs = [[-1.6, bl, blK, true], [1.6, fl, flK, false]];
    for (i = 0; i < 2; i++) {
      var L = legs[i], lx = L[0] * .6, ly = HIP;
      var c = chain(lx, ly, L[1], 16.4, -L[2], 16.2 + (moving ? 0 : 0));
      // keep the planted foot on the ground
      var drop = -c[5]; c[3] += drop * .5; c[5] = Math.min(0, c[5] + drop) - (moving ? max(0, -cos(walk + (i ? 0 : PI))) * 1.6 : 0);
      var pc = L[3] ? dark(pants, .28) : pants;
      seg([c[0], c[1], c[2], c[3], c[4], c[5] - 1.6], 4.4, pc);
      // boot
      g.beginPath(); g.moveTo(c[4] - 2, c[5] - 3.2); g.lineTo(c[4] - 2.2, c[5]); g.lineTo(c[4] + 3.8, c[5]); g.quadraticCurveTo(c[4] + 3.8, c[5] - 2.2, c[4] + 1.6, c[5] - 3.2); g.closePath();
      fillOut(L[3] ? dark(boots, .2) : boots);
    }

    g.save(); g.translate(0, HIP); g.rotate(lean); g.translate(0, -HIP);
    /* torso: coat to mid-thigh */
    var hem = -24 + bob * .4;
    g.beginPath();
    g.moveTo(-shW + 1.2, SH); g.quadraticCurveTo(0, SH - 1.4, shW - 1, SH);
    g.quadraticCurveTo(shW + .4, SH + 3, shW - 1.2, WA + 2); g.lineTo(shW - .2, hem);
    g.quadraticCurveTo(0, hem + 1.6, -shW + .4, hem); g.lineTo(-shW + 1.6, WA + 2);
    g.quadraticCurveTo(-shW - .6, SH + 3, -shW + 1.2, SH); g.closePath();
    g.fillStyle = C(top); g.fill();
    g.save(); g.clip();
    g.fillStyle = C(dark(top, .3)); g.fillRect(-10, SH - 2, 5.2, 30);              // turned-away side
    g.fillStyle = C(dark(pants, .1)); g.fillRect(-10, WA - .6, 20, 2.2);          // belt
    g.fillStyle = C(tr); g.fillRect(2.2, SH, 1.1, hem - SH);                       // front placket
    g.fillStyle = C(light(top, .12)); g.fillRect(shW - 2.6, SH + 1, 1, 12);        // light edge
    g.restore();
    g.lineWidth = LW; g.strokeStyle = C(OUT); g.stroke();
    // collar
    g.beginPath(); g.moveTo(-1.4, SH - .8); g.lineTo(2.8, SH + 4.2); g.lineTo(5.2, SH - .4); g.closePath(); fillOut(tr);
    if (cape) { ell(-shW + 2, SH + 1, 2.6, 1.6); fillOut(cape); ell(2.6, SH + 1.8, 1, 1); fillOut('#d8b060'); }

    /* neck + head */
    g.fillStyle = C(dark(sk, .15)); g.fillRect(HX - 2.6, HY + 3.5, 3.6, SH - HY - 3);
    g.save(); headT(HX, HY);
    if (st === 'hood') {
      g.beginPath(); g.moveTo(HX - 8, SH + 1); g.quadraticCurveTo(HX - 9.4, HY - 9, HX + .2, HY - 9); g.quadraticCurveTo(HX + 8.4, HY - 8.6, HX + 7.4, HY + 2);
      g.quadraticCurveTo(HX + 6.8, HY + 7, HX + 4, SH + 1); g.closePath(); fillOut(dark(top, .15));
    }
    var showEar = faceDraw(HX, HY, sk, hc, eyeC, look, female, t, seed, hurt, !!o.talk, st);
    if (st === 'hood') {
      g.beginPath(); g.moveTo(HX - 6.4, HY + 5); g.quadraticCurveTo(HX - 7.4, HY - 8.4, HX + .2, HY - 8.6); g.quadraticCurveTo(HX + 7.4, HY - 8.4, HX + 6.6, HY + 3);
      g.lineTo(HX + 5.4, HY + 1); g.quadraticCurveTo(HX + 5.6, HY - 5.6, HX + .2, HY - 5.8); g.quadraticCurveTo(HX - 5, HY - 5.6, HX - 5, HY + 2); g.closePath(); fillOut(dark(look.top || '#4f5560', .1));
    } else hairFront(st, hc, HX, HY, look);
    if (showEar) earDraw(HX, HY, sk);
    if (look.horns) {
      for (i = 0; i < 2; i++) { var hx0 = HX - 2.5 + i * 3.2; g.beginPath(); g.moveTo(hx0 - 1.2, HY - 6); g.quadraticCurveTo(hx0 - 3, HY - 11, hx0 + 1.5, HY - 13); g.quadraticCurveTo(hx0, HY - 10, hx0 + 1.3, HY - 6.4); g.closePath(); fillOut(i ? '#d8d0c0' : '#a8a090'); }
    }
    if (look.crown) { g.beginPath(); g.moveTo(HX - 4, HY - 6.4); g.lineTo(HX - 4, HY - 9.4); g.lineTo(HX - 2, HY - 7.8); g.lineTo(HX, HY - 10); g.lineTo(HX + 2, HY - 7.8); g.lineTo(HX + 4, HY - 9.4); g.lineTo(HX + 4, HY - 6.4); g.closePath(); fillOut('#e0b850'); }
    g.restore();
    g.restore();

    /* front arm + hand + weapon */
    var fs = chain(2.2, SH + 1.8, fa, 9.6, fe, 9.4);
    seg(fs.slice(0, 6), 3.8, top);
    if (wk !== 'none' && wk !== 'fists') weapon(wk, wc, fs[4], fs[5], fs[6], act, glow);
    if (wk === 'fists') { ell(fs[4], fs[5], 2.5, 2.3); fillOut(wc); g.strokeStyle = C(dark(wc, .35)); g.lineWidth = .5; g.beginPath(); g.moveTo(fs[4] - 1.8, fs[5] - .6); g.lineTo(fs[4] + 1.8, fs[5] - .6); g.stroke(); }
    else { ell(fs[4], fs[5], 1.9, 1.9); fillOut(sk); }
    // cuff
    var cx = fs[2] + (fs[4] - fs[2]) * .72, cy = fs[3] + (fs[5] - fs[3]) * .72;
    g.strokeStyle = C(tr); g.lineWidth = 1.1; g.beginPath(); g.moveTo(cx - cos(fs[6]) * 2, cy + sin(fs[6]) * 2); g.lineTo(cx + cos(fs[6]) * 2, cy - sin(fs[6]) * 2); g.stroke();
    if (glow > 0 || (wk === 'none' && sw >= 0)) {
      var gk = max(glow, .25);
      g.save(); g.globalCompositeOperation = 'lighter';
      g.globalAlpha = .35 * gk; ell(fs[4] + sin(fs[6]) * 2, fs[5] + cos(fs[6]) * 2, 6 * gk + 2, 6 * gk + 2); g.fillStyle = wc; g.fill();
      g.globalAlpha = .9 * gk; ell(fs[4] + sin(fs[6]) * 2, fs[5] + cos(fs[6]) * 2, 1.8, 1.8); g.fillStyle = '#ffffff'; g.fill();
      g.restore();
    }
    TC = null; TA = 0;
  }

  // heads are drawn 12% larger than life so faces read at phone size
  function headT(HX, HY) { g.translate(HX, HY + 5); g.scale(1.2, 1.2); g.translate(-HX, -(HY + 5)); }

  function person(G, x, y, s, look, o) {
    if (!G) return; look = look || {}; o = o || {}; s = +s || 1;
    G.save();
    try { draw(G, +x || 0, +y || 0, s, look, o); } catch (e) { if (window.console) console.warn('person', e); }
    G.restore(); TC = null; TA = 0;
  }

  function install() { if (A.art) { A.art.person = person; A.art.personHeight = 68; } }
  install();
  A.people = { person: person, install: install };
})();

