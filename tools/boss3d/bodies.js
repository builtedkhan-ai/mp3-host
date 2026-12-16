/* Measured: boss and enemy bodies, modelled from shapes (see kit.js). One entry per id:
   h = height on screen (px), R = half the view (world units), build(root) -> parts, pose(parts, anim, p, k).
   anim is stance | run | swing | cast; p runs 0..1 (stance/run loop, swing/cast 0 = wind-up, 1 = hit). */
import { T, G, m, glowM, add, grp, chain, limb, eyes, halo, lump, wave, S, Cc, PI, TAU, V3 } from './kit.js';

/* shared materials */
const M = {
  iron: () => m('#7a7c88', { kind: 'metal', metal: 0.65, rough: 0.42, seed: 3 }),
  rust: () => m('#5a4a40', { kind: 'rust', metal: 0.6, rough: 0.7, seed: 4 }),
  brass: () => m('#c89c4a', { kind: 'metal', metal: 0.95, rough: 0.32, seed: 5 }),
  gold: () => m('#e0b040', { kind: 'metal', metal: 1, rough: 0.22, seed: 6 }),
  dark: () => m('#1c1a22', { kind: 'metal', metal: 0.6, rough: 0.5, seed: 7 }),
  stone: (c = '#6a6670', s = 8) => m(c, { kind: 'stone', rough: 0.9, seed: s }),
  cloth: (c) => m(c, { kind: 'cloth', rough: 0.95, seed: 9 }),
  flesh: (c) => m(c, { kind: 'flesh', rough: 0.6, seed: 10 }),
  wood: (c = '#5a3e28') => m(c, { kind: 'wood', rough: 0.85, seed: 11 }),
  marble: () => m('#d8d4cc', { kind: 'stone', rough: 0.35, seed: 12 }),
};
const lerp = (a, b, t) => a + (b - a) * t;
/* easing for one-shot swings: wind back then snap */
const strike = (p) => p < 0.5 ? -p * 2 * 0.6 : -0.6 + (p - 0.5) * 2 * 1.9;

export const DEF = {};

/* ---------------- The Ballast: a riveted iron tank on four legs, a living eye behind a porthole ---------------- */
DEF.a8_ballast = {
  h: 96, R: 2.0, cy: 1.0,
  build(r) {
    const iron = M.iron(), brass = M.brass(), rust = M.rust();
    const body = grp(r, [0, 1.25, 0]);
    add(body, G.sph(0.85, 28, 20), rust, [0, 0, 0], [0, 0, 0], [1, 0.92, 1.05]);
    for (let i = 0; i < 3; i++) add(body, G.tor(0.86 - Math.abs(i - 1) * 0.12, 0.035, 6, 32), iron, [0, (i - 1) * 0.42, 0], [PI / 2, 0, 0], [1, 1.05, 1]);
    for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; add(body, G.sph(0.035, 6, 4), brass, [Math.sin(a) * 0.87, 0.02, Math.cos(a) * 0.9]); }
    add(body, G.cyl(0.36, 0.36, 0.12, 24), brass, [0, 0.05, 0.8], [PI / 2, 0, 0]);
    add(body, G.sph(0.27, 18, 12), m('#e8e0c8', { rough: 0.2 }), [0, 0.05, 0.78]);
    const eye = grp(body, [0, 0.05, 0.92]);
    add(eye, G.sph(0.13, 14, 10), glowM('#ffb040'), [0, 0, 0]); add(eye, G.sph(0.06, 10, 8), glowM('#1a0a00'), [0, 0, 0.09]);
    add(body, G.tor(0.32, 0.05, 8, 24), brass, [0, 0.05, 0.86]);
    add(body, G.cyl(0.25, 0.3, 0.25, 16), brass, [0, 0.85, 0]);
    add(body, G.tor(0.18, 0.04, 6, 16), brass, [0, 1.02, 0], [PI / 2, 0, 0]);
    halo(body, [0, 0.05, 1.0], 0.9, '#ffa040', 0.45);
    [[0.75, -0.2, 0.4], [-0.75, -0.2, 0.4]].forEach(p => add(body, G.cyl(0.08, 0.08, 0.5, 10), iron, p, [0, 0, PI / 2]));
    chain(body, [[0.6, -0.5, -0.5], [0.9, -0.9, -0.7], [0.7, -1.2, -0.9]], 0.14, iron);
    const legs = [];
    [[0.55, 0.5], [-0.55, 0.5], [0.55, -0.5], [-0.55, -0.5]].forEach(([x, z], i) => {
      const L = limb(body, [x * 1.2, -0.45, z * 1.2], 0.55, 0.6, 0.12, 0.1, iron, G.cyl(0.18, 0.24, 0.12, 12));
      L.root.rotation.z = x > 0 ? -0.5 : 0.5; L.knee.rotation.z = x > 0 ? 0.95 : -0.95; legs.push(L);
    });
    return { body, eye, legs };
  },
  pose(s, an, p) {
    let bob = 0, tilt = 0;
    s.legs.forEach((L, i) => { L.root.rotation.x = 0; L.knee.rotation.x = 0; });
    if (an === 'stance') { bob = wave(p) * 0.03; s.eye.position.x = wave(p, 1, 0.25) * 0.05; }
    if (an === 'run') { bob = Math.abs(wave(p, 2)) * 0.08; s.legs.forEach((L, i) => { const ph = (i === 0 || i === 3) ? 0 : 0.5; L.root.rotation.x = wave(p, 1, ph) * 0.45; L.knee.rotation.x = Math.max(0, wave(p, 1, ph + 0.25)) * 0.5; }); tilt = 0.12; }
    if (an === 'swing') { tilt = strike(p) * 0.35; bob = -Math.max(0, p - 0.5) * 0.25; s.legs[0].root.rotation.x = s.legs[1].root.rotation.x = -tilt * 0.8; }
    if (an === 'cast') { bob = p * 0.2; s.eye.scale.setScalar(1 + p * 0.6); tilt = -p * 0.15; } else s.eye.scale.setScalar(1);
    s.body.position.y = 1.25 + bob; s.body.rotation.x = tilt;
  }
};

/* ---------------- The Deepling: a small bell of soft light with trailing threads ---------------- */
DEF.a8_deepling = {
  h: 84, R: 1.7, cy: 1.1, ghost: 0,
  build(r) {
    const bellM = m('#7fe0ff', { glow: '#5ad0ff', gi: 0.9, op: 0.72, rough: 0.1 }), inner = glowM('#e8fcff');
    const body = grp(r, [0, 1.5, 0]);
    add(body, G.lathe([[0.001, 0.55], [0.3, 0.5], [0.52, 0.3], [0.62, 0.02], [0.58, -0.08], [0.45, -0.02], [0.2, 0.05], [0.001, 0.08]], 28), bellM);
    add(body, G.sph(0.16, 14, 10), inner, [0, 0.22, 0]);
    halo(body, [0, 0.2, 0], 1.6, '#7fe6ff', 0.55); halo(body, [0, 0.2, 0], 0.6, '#ffffff', 0.7);
    for (let i = 0; i < 4; i++) add(body, G.tor(0.25, 0.012, 4, 20, PI), glowM('#c8f8ff'), [0, 0.32, 0], [0, i * PI / 4, 0]);
    const tails = [];
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * TAU, rr = 0.42 + (i % 2) * 0.1, tg = grp(body, [Math.sin(a) * rr, -0.05, Math.cos(a) * rr]);
      const pts = []; for (let j = 0; j <= 6; j++) pts.push([0, -j * 0.22, 0]);
      tails.push({ g: tg, a, pts, mat: m('#9ae8ff', { glow: '#58c8ff', gi: 1.2, op: 0.6 }) });
    }
    const mouth = grp(body, [0, -0.05, 0]);
    for (let i = 0; i < 4; i++) add(mouth, G.tube([[0, 0, 0], [Math.sin(i * 1.6) * 0.12, -0.35, Math.cos(i * 1.6) * 0.12], [Math.sin(i * 1.6) * 0.05, -0.7, Math.cos(i * 1.6) * 0.18]], 0.05, 12, 6, f => 1 - f * 0.8), m('#c0f4ff', { glow: '#80e0ff', gi: 1.3, op: 0.8 }));
    return { body, tails, mouth };
  },
  pose(s, an, p) {
    let y = 1.5, sq = 1, sway = 0;
    if (an === 'stance') { sq = 1 + wave(p) * 0.08; y += wave(p) * 0.06; }
    if (an === 'run') { sq = 1 + wave(p, 2) * 0.12; y += wave(p, 2, 0.25) * 0.08; sway = 0.35; }
    if (an === 'swing') { sq = 1 + strike(p) * 0.2; sway = -strike(p) * 0.4; }
    if (an === 'cast') { sq = 1 - p * 0.15; y += p * 0.25; }
    s.body.position.y = y; s.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); s.body.rotation.x = sway;
    for (const t of s.tails) {
      while (t.g.children.length) t.g.remove(t.g.children[0]);
      const pts = t.pts.map((q, j) => [Math.sin(p * TAU * (an === 'run' ? 2 : 1) + j * 0.7 + t.a) * 0.06 * j, q[1] * (an === 'cast' ? 1 + p * 0.3 : 1), (an === 'run' ? -j * 0.09 : 0) + Math.cos(p * TAU + j * 0.6 + t.a) * 0.04 * j]);
      add(t.g, G.tube(pts, 0.03, 24, 5, f => 1 - f * 0.85), t.mat);
    }
  }
};

/* ---------------- Chainbound: a huge freed prisoner, iron mask, broken shackles swinging ---------------- */
DEF.a9_chainbound = {
  h: 104, R: 2.1, cy: 1.15,
  build(r) {
    const skin = M.flesh('#8a6a58'), iron = M.iron(), rag = M.cloth('#4a3c30'), rust = M.rust();
    const hip = grp(r, [0, 1.05, 0]);
    add(hip, lump(G.sph(0.42, 18, 12), 0.04, 3, 2), rag, [0, 0, 0], [0, 0, 0], [1.15, 0.75, 0.9]);
    const torso = grp(hip, [0, 0.15, 0]);
    add(torso, lump(G.sph(0.6, 22, 16), 0.05, 2.5, 3), skin, [0, 0.55, 0.05], [0.2, 0, 0], [1.25, 1, 0.95]);
    add(torso, lump(G.sph(0.35, 16, 12), 0.04, 3, 4), skin, [0.6, 0.85, 0], [0, 0, 0], [1, 0.9, 1]);
    add(torso, lump(G.sph(0.35, 16, 12), 0.04, 3, 5), skin, [-0.6, 0.85, 0], [0, 0, 0], [1, 0.9, 1]);
    add(torso, G.tor(0.32, 0.07, 8, 20), iron, [0, 1.0, 0.12], [PI / 2 - 0.3, 0, 0]);
    chain(torso, [[0.2, 1.0, 0.4], [0.5, 0.6, 0.55], [0.3, 0.2, 0.55], [-0.4, 0.4, 0.5], [-0.25, 1.0, 0.4]], 0.09, rust);
    const head = grp(torso, [0, 1.15, 0.25]);
    add(head, G.sph(0.24, 16, 12), skin, [0, 0, 0]);
    add(head, G.cyl(0.25, 0.27, 0.34, 16, 1, true), iron, [0, 0.0, 0.02], [0, 0, 0]);
    add(head, G.box(0.36, 0.05, 0.05), iron, [0, 0.03, 0.25]);
    eyes(head, [[0.09, 0.07, 0.26], [-0.09, 0.07, 0.26]], 0.035, '#ff7030');
    const arms = [-1, 1].map(sd => {
      const sh = grp(torso, [sd * 0.78, 0.9, 0]);
      add(sh, lump(G.cap(0.2, 0.6, 10), 0.03, 3, 6 + sd), skin, [0, -0.38, 0]);
      const el = grp(sh, [0, -0.78, 0]); add(el, lump(G.cap(0.18, 0.55, 10), 0.03, 3, 8 + sd), skin, [0, -0.32, 0]);
      add(el, G.cyl(0.24, 0.24, 0.25, 14), iron, [0, -0.45, 0]); add(el, G.sph(0.22, 12, 10), skin, [0, -0.75, 0], [0, 0, 0], [1, 0.9, 1.1]);
      const dang = grp(el, [0, -0.45, 0.2]); chain(dang, [[0, 0, 0], [0, -0.35, 0.1], [0, -0.7, 0.05]], 0.1, rust);
      add(dang, G.box(0.18, 0.14, 0.1), iron, [0, -0.8, 0.05]);
      sh.rotation.z = sd * 0.25; return { sh, el, dang };
    });
    const legs = [-1, 1].map(sd => {
      const L = limb(hip, [sd * 0.3, -0.1, 0], 0.5, 0.5, 0.2, 0.17, skin, G.box(0.26, 0.12, 0.4));
      add(L.knee, G.cyl(0.2, 0.2, 0.18, 12), iron, [0, -0.45, 0]); chain(L.knee, [[0, -0.48, 0], [sd * 0.4, -0.9, -0.2], [sd * 0.2, -0.95, -0.6]], 0.08, rust);
      return L;
    });
    return { hip, torso, head, arms, legs };
  },
  pose(s, an, p) {
    const [A, B] = s.arms; let lean = 0.15, y = 1.05;
    s.legs.forEach(L => { L.root.rotation.x = 0; L.knee.rotation.x = 0; });
    A.sh.rotation.x = B.sh.rotation.x = 0; A.el.rotation.x = B.el.rotation.x = -0.3;
    if (an === 'stance') { y += wave(p) * 0.02; A.sh.rotation.x = wave(p) * 0.05; B.sh.rotation.x = -wave(p) * 0.05; A.dang.rotation.x = B.dang.rotation.x = wave(p, 1, 0.2) * 0.2; }
    if (an === 'run') { lean = 0.35; y += Math.abs(wave(p, 2)) * 0.06; s.legs[0].root.rotation.x = wave(p) * 0.7; s.legs[1].root.rotation.x = -wave(p) * 0.7;
      s.legs[0].knee.rotation.x = Math.max(0, -wave(p, 1, 0.1)) * 0.9; s.legs[1].knee.rotation.x = Math.max(0, wave(p, 1, 0.1)) * 0.9;
      A.sh.rotation.x = -wave(p) * 0.6; B.sh.rotation.x = wave(p) * 0.6; A.dang.rotation.x = B.dang.rotation.x = 0.6; }
    if (an === 'swing') { const k = strike(p); A.sh.rotation.x = B.sh.rotation.x = -2.2 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k)) + (k > 0 ? -0.2 : 0); A.el.rotation.x = B.el.rotation.x = -0.4; lean = 0.15 + Math.max(0, k) * 0.35; y -= Math.max(0, k) * 0.12; A.dang.rotation.x = B.dang.rotation.x = -k; }
    if (an === 'cast') { A.sh.rotation.z = 0.25 + p * 1.0; B.sh.rotation.z = -0.25 - p * 1.0; lean = 0.05 - p * 0.2; s.head.rotation.x = -p * 0.4; } else { A.sh.rotation.z = -0.25; B.sh.rotation.z = 0.25; s.head.rotation.x = 0; }
    s.hip.position.y = y; s.torso.rotation.x = lean;
  }
};

/* ================= shared rigs ================= */
/* clear and rebuild a group (for bodies that bend: serpents, tendrils) */
function rebuild(g, fn) { while (g.children.length) { const c = g.children.pop(); if (c.geometry && !c.userData.keep) c.geometry.dispose(); } fn(g); }
/* place a part on a curve at t, facing along it */
function onCurve(par, cu, t, geo, mat, s = 1, spin = 0) { const o = new T.Mesh(geo, mat); o.position.copy(cu.getPointAt(t)); o.quaternion.setFromUnitVectors(V3(0, 1, 0), cu.getTangentAt(t)); o.rotateY(spin); o.scale.setScalar(s); par.add(o); return o; }
const curve = (pts) => new T.CatmullRomCurve3(pts.map(p => V3(...p)));
/* a biped: o.leg(L, side), o.arm(A, side), o.torso(t), o.head(h) dress the joints. Returns parts for bipedPose. */
function biped(r, o) {
  const hipY = o.hip || 1.0, hip = grp(r, [0, hipY, 0]), torso = grp(hip, [0, 0.1, 0]);
  if (o.pelvis) o.pelvis(hip);
  o.torso(torso);
  const head = grp(torso, o.neck || [0, 1.1, 0.1]); o.head(head);
  const arms = [-1, 1].map(sd => { const sh = grp(torso, [sd * (o.shW || 0.55), o.shY || 0.85, 0]); const el = grp(sh, [0, -(o.ua || 0.6), 0]); const hand = grp(el, [0, -(o.fa || 0.55), 0]); o.arm({ sh, el, hand }, sd); return { sh, el, hand, sd }; });
  const legs = [-1, 1].map(sd => { const root = grp(hip, [sd * (o.legW || 0.25), -0.05, 0]); const knee = grp(root, [0, -(o.th || 0.48), 0]); const foot = grp(knee, [0, -(o.sh || 0.45), 0]); o.leg({ root, knee, foot }, sd); return { root, knee, foot, sd }; });
  return { hip, torso, head, arms, legs, hipY, lean: o.lean || 0.08, armOut: o.armOut || 0.15, wpn: o.wpn || 'both' };
}
function bipedPose(s, an, p, x = {}) {
  let y = s.hipY, lean = s.lean; const [A, B] = s.arms;
  s.legs.forEach(L => { L.root.rotation.set(0, 0, 0); L.knee.rotation.set(0, 0, 0); });
  s.arms.forEach(a => { a.sh.rotation.set(0, 0, a.sd * s.armOut); a.el.rotation.set(-0.25, 0, 0); });
  s.head.rotation.set(0, 0, 0); s.torso.rotation.set(0, 0, 0); s.hip.rotation.set(0, 0, 0);
  if (an === 'stance') { y += wave(p) * 0.015 * (x.bob || 1); s.arms.forEach(a => a.sh.rotation.x = wave(p, 1, a.sd * 0.25) * 0.05); s.torso.rotation.x = wave(p) * 0.02; }
  if (an === 'run') { lean += 0.22; y += Math.abs(wave(p, 2)) * 0.05 - 0.03;
    s.legs.forEach(L => { const w = wave(p, 1, L.sd > 0 ? 0 : 0.5); L.root.rotation.x = w * 0.75; L.knee.rotation.x = Math.max(0, -wave(p, 1, (L.sd > 0 ? 0 : 0.5) + 0.15)) * 1.1; });
    s.arms.forEach(a => { a.sh.rotation.x = -wave(p, 1, a.sd > 0 ? 0 : 0.5) * 0.6; a.el.rotation.x = -0.6; }); s.torso.rotation.y = wave(p) * 0.12; }
  if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.9);
    const use = s.wpn === 'right' ? [B] : s.wpn === 'left' ? [A] : s.arms;
    use.forEach(a => { a.sh.rotation.x = -2.4 * up + (k > 0 ? 0.3 : 0); a.el.rotation.x = -0.5 + (k > 0 ? 0.3 : 0); });
    s.torso.rotation.y = (s.wpn === 'right' ? 1 : s.wpn === 'left' ? -1 : 0) * k * 0.4; lean += Math.max(0, k) * 0.3; y -= Math.max(0, k) * 0.08;
    s.legs[0].root.rotation.x = 0.3; s.legs[1].root.rotation.x = -0.3; s.legs[1].knee.rotation.x = 0.3; }
  if (an === 'cast') { s.arms.forEach(a => { a.sh.rotation.z = a.sd * (0.3 + p * 1.2); a.sh.rotation.x = -p * 0.9; a.el.rotation.x = -0.3 - p * 0.4; }); lean -= p * 0.15; s.head.rotation.x = -p * 0.35; }
  s.hip.position.y = y; s.torso.rotation.x += lean;
}
/* a four-legged walker: legs listed as [x,z]; o.leg dresses each limb */
function quadPose(legs, an, p, gait = 1) {
  legs.forEach((L, i) => { L.root.rotation.x = 0; L.knee.rotation.x = 0; if (an === 'run') { const ph = (i % 2 === (i >> 1) % 2) ? 0 : 0.5; L.root.rotation.x = wave(p, gait, ph) * 0.5; L.knee.rotation.x = Math.max(0, wave(p, gait, ph + 0.25)) * 0.6; } });
}
/* a serpent: rebuild its body tube along spine(p) each pose. o = {r(f) radius, mat, seg, plates:{geo,mat,n}, head(group)} */
function serpent(par, o) { const body = grp(par), head = grp(par); o.head(head); return { body, head, o }; }
function serpentPose(s, pts) {
  const cu = curve(pts), o = s.o;
  rebuild(s.body, g => {
    add(g, G.tube(pts, o.r0, o.seg || 60, 12, o.taper), o.mat);
    if (o.plates) for (let i = 0; i < o.plates.n; i++) { const t = 0.08 + 0.88 * i / o.plates.n; const pl = onCurve(g, cu, t, o.plates.geo, o.plates.mat, o.taper ? o.taper(t) : 1); pl.translateZ(0); if (o.plates.lift) pl.translateX(0); }
    if (o.extra) o.extra(g, cu);
  });
  const e = cu.getPointAt(1), tg = cu.getTangentAt(1); s.head.position.copy(e); s.head.quaternion.setFromUnitVectors(V3(0, 0, 1), tg);
  return cu;
}

/* ================= Act VII-VIII (chapters 37-48) ================= */
/* The Hairline: a stick-thin crawler of slate shards, seam light leaking from every crack */
DEF.a6_hairline = {
  h: 92, R: 2.0, cy: 0.9,
  build(r) {
    const slate = M.stone('#4a4e5a', 21), seam = glowM('#8fe8ff');
    const body = grp(r, [0, 1.0, 0]);
    for (let i = 0; i < 7; i++) { const sh = add(body, lump(G.box(0.3 - i * 0.02, 0.12, 0.42, 2), 0.03, 4, 30 + i), slate, [0, Math.sin(i) * 0.03, 0.75 - i * 0.24], [0.1, i * 0.4, 0.1 * (i % 2 ? 1 : -1)]); }
    for (let i = 0; i < 6; i++) add(body, G.box(0.02, 0.15, 0.2), seam, [0, 0.04, 0.63 - i * 0.24], [0, 0.2, 0]);
    halo(body, [0, 0.1, 0.2], 1.8, '#6fd8ff', 0.25);
    const head = grp(body, [0, 0.05, 0.95]);
    add(head, lump(G.cone(0.16, 0.55, 5), 0.03, 5, 40), slate, [0, 0, 0.18], [PI / 2, 0, 0]);
    add(head, G.box(0.25, 0.015, 0.35), seam, [0, 0, 0.12]);
    eyes(head, [[0.07, 0.07, 0.2], [-0.07, 0.07, 0.2], [0.05, 0.08, 0.33], [-0.05, 0.08, 0.33]], 0.022, '#d8fbff');
    const legs = [];
    for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = 0.6 - Math.floor(i / 2) * 0.55;
      const L = limb(body, [sd * 0.14, 0, z], 0.75, 1.0, 0.03, 0.02, slate, G.cone(0.03, 0.12, 4)); L.root.rotation.z = sd * -1.15; L.knee.rotation.z = sd * 1.9; L.sd = sd; L.base = z; legs.push(L);
      add(L.knee, G.box(0.012, 0.6, 0.012), seam, [0, -0.45, 0]); }
    return { body, head, legs };
  },
  pose(s, an, p) {
    let y = 1.0, pitch = 0;
    s.legs.forEach((L, i) => { L.root.rotation.x = 0; L.root.rotation.y = 0; });
    if (an === 'stance') { y += wave(p) * 0.03; s.head.rotation.y = wave(p) * 0.15; }
    if (an === 'run') { s.legs.forEach((L, i) => { L.root.rotation.y = wave(p, 2, i * 0.33) * 0.35; L.root.rotation.x = Math.max(0, wave(p, 2, i * 0.33 + 0.25)) * -0.2; }); y += wave(p, 4) * 0.03; }
    if (an === 'swing') { pitch = -strike(p) * 0.5; s.legs[0].root.rotation.x = s.legs[1].root.rotation.x = strike(p) * 1.2; }
    if (an === 'cast') { pitch = -p * 0.4; y += p * 0.2; s.head.rotation.y = 0; }
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* The Founding Ledger: a walking stone slab, gold writing burning in it, arms of stacked ledgers, chained shut */
DEF.a6_ledger = {
  h: 108, R: 2.1, cy: 1.2,
  build(r) {
    const st = M.stone('#7a7062', 22), gold = glowM('#ffc860'), leather = m('#4a2a1c', { kind: 'cloth', rough: 0.8 }), page = m('#d8ccb0', { rough: 0.9 }), iron = M.iron();
    return biped(r, {
      hip: 0.85, shW: 0.75, shY: 1.1, ua: 0.45, fa: 0.45, lean: 0.05, armOut: 0.2,
      pelvis: h => add(h, lump(G.box(0.8, 0.3, 0.4, 3), 0.04, 3, 50), st),
      torso: t => {
        add(t, lump(G.box(1.25, 1.5, 0.35, 4), 0.04, 2, 51), st, [0, 0.8, 0]);
        add(t, G.cyl(0.62, 0.62, 0.35, 24, 1, false), st, [0, 1.55, 0], [PI / 2, 0, 0], [1, 1, 0.5]);
        for (let i = 0; i < 9; i++) add(t, G.box(0.25 + ((i * 7) % 5) * 0.12, 0.035, 0.02), gold, [-0.35 + ((i * 3) % 4) * 0.05, 1.35 - i * 0.12, 0.19]);
        halo(t, [0, 0.9, 0.3], 1.4, '#ffb040', 0.25);
        chain(t, [[-0.68, 1.4, 0.22], [0, 1.0, 0.3], [0.68, 0.6, 0.22]], 0.09, iron); chain(t, [[0.68, 1.4, 0.22], [0, 1.0, 0.3], [-0.68, 0.6, 0.22]], 0.09, iron);
        add(t, G.cyl(0.13, 0.13, 0.12, 6), M.brass(), [0, 1.0, 0.3], [PI / 2, 0, 0]);
      },
      neck: [0, 1.75, 0],
      head: h => { add(h, G.box(0.32, 0.22, 0.25), st, [0, 0.1, 0.05]); eyes(h, [[0.08, 0.13, 0.18], [-0.08, 0.13, 0.18]], 0.035, '#ffd070'); },
      arm: (a, sd) => { for (let i = 0; i < 4; i++) add(a.sh, G.box(0.42, 0.11, 0.32), i % 2 ? leather : page, [0, -0.08 - i * 0.11, 0], [0, i * 0.3, 0]);
        for (let i = 0; i < 4; i++) add(a.el, G.box(0.4, 0.11, 0.3), i % 2 ? page : leather, [0, -0.06 - i * 0.11, 0], [0, -i * 0.25, 0]);
        add(a.hand, lump(G.box(0.36, 0.3, 0.36), 0.04, 3, 52 + sd), st, [0, -0.1, 0]); },
      leg: (L, sd) => { add(L.root, lump(G.box(0.34, 0.5, 0.32), 0.03, 3, 55 + sd), st, [0, -0.24, 0]); add(L.knee, lump(G.box(0.3, 0.45, 0.3), 0.03, 3, 57 + sd), st, [0, -0.22, 0]); add(L.foot, G.box(0.38, 0.12, 0.5), st, [0, -0.02, 0.06]); },
    });
  },
  pose(s, an, p) { bipedPose(s, an, p); }
};

/* The Breach: a rearing wall of grey sea water, foam on its crest, stones tumbling inside */
DEF.a6_breach = {
  h: 112, R: 2.2, cy: 1.2, env: 0.9,
  build(r) {
    const water = m('#2e5a6e', { metal: 0.2, rough: 0.05, op: 0.86, glow: '#103040', gi: 0.5 }), foam = m('#e8f0f0', { rough: 0.6 }), rock = M.stone('#4a4842', 23);
    const g = grp(r); const rocks = [];
    for (let i = 0; i < 7; i++) rocks.push(add(g, lump(G.ico(0.12 + (i % 3) * 0.05, 1), 0.04, 4, 60 + i), rock));
    return { g, water, foam, rocks, body: grp(g) };
  },
  pose(s, an, p) {
    const rear = an === 'swing' ? Math.max(0, -strike(p)) * 0.6 - Math.max(0, strike(p) - 0.2) * 0.9 : an === 'cast' ? p * 0.4 : 0;
    const sp = an === 'run' ? 2 : 1;
    rebuild(s.body, g => {
      for (let k = 0; k < 3; k++) { // three overlapping wave sheets
        const pts = []; for (let j = 0; j <= 8; j++) { const f = j / 8; pts.push([Math.sin(f * 2.6 + p * TAU * sp + k) * 0.18 + (k - 1) * 0.35, f * (2.2 + rear), -0.6 + f * f * (1.4 + rear * 0.8) + Math.sin(p * TAU + k) * 0.05]); }
        const w = add(g, G.tube(pts, 0.45 - k * 0.08, 30, 14, f => 1 - f * 0.6), s.water);
        const top = pts[8]; add(g, lump(G.sph(0.35 - k * 0.05, 14, 10), 0.08, 5, 70 + k), s.foam, [top[0], top[1], top[2]], [0, 0, 0], [1.2, 0.6, 1]);
        for (let i = 0; i < 5; i++) add(g, G.sph(0.07, 6, 5), s.foam, [top[0] + Math.sin(i * 2.3 + p * TAU) * 0.35, top[1] - 0.15 - (i * 0.13 + p * 0.3) % 0.6, top[2] + 0.25]);
      }
      add(g, lump(G.cyl(0.9, 1.1, 0.35, 20, 2), 0.12, 3, 75), s.water, [0, 0.12, 0]);
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + p * TAU * 0.5; add(g, G.sph(0.1, 6, 5), s.foam, [Math.cos(a) * 1.0, 0.1, Math.sin(a) * 1.0], [0, 0, 0], [1.4, 0.5, 1]); }
    });
    s.rocks.forEach((rk, i) => { const f = ((i / 7) + p * (an === 'run' ? 1 : 0.5)) % 1; rk.position.set(Math.sin(i * 2.1) * 0.25, 0.3 + f * 1.8, -0.5 + f * f * 1.3); rk.rotation.set(f * 6 + i, i, f * 3); });
  }
};

/* The Sounding: a lead plumb-weight on knotted rope legs, a lamp for an eye, depth marks on its ropes */
DEF.a6_sounding = {
  h: 90, R: 1.9, cy: 0.9,
  build(r) {
    const lead = m('#9aa0ac', { kind: 'metal', metal: 0.55, rough: 0.45, seed: 24 }), rope = m('#9a8058', { kind: 'cloth', rough: 1 }), red = m('#a83a2a', { rough: 0.8 });
    const body = grp(r, [0, 1.1, 0]);
    add(body, G.lathe([[0.001, -0.75], [0.12, -0.7], [0.34, -0.3], [0.44, 0.1], [0.38, 0.4], [0.18, 0.55], [0.1, 0.7], [0.001, 0.72]], 24), lead, [0, 0, 0], [PI / 2.4, 0, 0]);
    add(body, G.tor(0.08, 0.025, 6, 12), M.iron(), [0, 0.32, -0.62], [0.6, 0, 0]);
    const eye = grp(body, [0, 0.1, 0.48]); add(eye, G.cyl(0.1, 0.13, 0.12, 12), M.brass(), [0, 0, 0], [PI / 2, 0, 0]); add(eye, G.sph(0.09, 12, 8), glowM('#fff0b0'), [0, 0, 0.06]); halo(eye, [0, 0, 0.15], 0.8, '#ffd070', 0.6);
    for (let i = 0; i < 6; i++) add(body, G.box(0.02, 0.05, 0.04), glowM('#b8f0ff'), [Math.sin(i) * 0.3, 0.3 - i * 0.05, Math.cos(i) * 0.3 - 0.1]);
    const legs = [];
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2, L = limb(body, [Math.sin(a) * 0.3, -0.1, Math.cos(a) * 0.3], 0.7, 0.75, 0.035, 0.03, rope, G.sph(0.05, 6, 5));
      L.root.rotation.order = 'YXZ'; L.root.rotation.y = a; L.root.rotation.x = -1.1; L.knee.rotation.x = 1.7; L.a = a;
      for (let j = 0; j < 3; j++) add(L.knee, G.cyl(0.045, 0.045, 0.04, 6), j % 2 ? red : glowM('#d8f4ff'), [0, -0.2 - j * 0.18, 0]); legs.push(L); }
    return { body, legs, eye };
  },
  pose(s, an, p) {
    let y = 1.1, rx = 0;
    s.legs.forEach((L, i) => { L.root.rotation.x = -1.1; L.knee.rotation.x = 1.7; });
    if (an === 'stance') { y += wave(p) * 0.04; s.body.rotation.y = 0; }
    if (an === 'run') s.legs.forEach((L, i) => { L.root.rotation.x = -1.1 + wave(p, 2, i * 0.25) * 0.25; L.knee.rotation.x = 1.7 - Math.max(0, wave(p, 2, i * 0.25 + 0.2)) * 0.4; });
    if (an === 'swing') { rx = strike(p) * 0.6; y += Math.max(0, -strike(p)) * 0.3 - Math.max(0, strike(p)) * 0.3; }
    if (an === 'cast') { y += p * 0.35; s.legs.forEach(L => { L.root.rotation.x = -1.1 - p * 0.5; }); }
    s.body.position.y = y; s.body.rotation.x = rx;
  }
};

/* Lamp Zero: the first lamp, a towering iron lantern on a chained plinth, hungry white light behind its glass */
DEF.a6_zero = {
  h: 116, R: 2.2, cy: 1.3,
  build(r) {
    const iron = M.dark(), brass = M.brass(), glass = m('#d8f8ff', { glow: '#c8f4ff', gi: 1.6, op: 0.55, rough: 0.05 }), core = glowM('#ffffff');
    const g = grp(r, [0, 0.3, 0]);
    add(g, G.cyl(0.55, 0.7, 0.3, 8), iron, [0, 0, 0]);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; chain(g, [[Math.cos(a) * 0.6, 0.05, Math.sin(a) * 0.6], [Math.cos(a) * 1.0, -0.2, Math.sin(a) * 1.0], [Math.cos(a) * 1.3, -0.28, Math.sin(a) * 1.3]], 0.1, M.iron()); }
    const lamp = grp(g, [0, 0.2, 0]);
    add(lamp, G.cyl(0.35, 0.5, 0.3, 8), iron, [0, 0.15, 0]);
    add(lamp, G.cyl(0.45, 0.38, 1.3, 8, 1, true), glass, [0, 0.95, 0]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(lamp, G.box(0.06, 1.35, 0.06), iron, [Math.sin(a) * 0.43, 0.95, Math.cos(a) * 0.43], [0, a, 0]); }
    const heart = add(lamp, G.ico(0.22, 1), core, [0, 0.95, 0]); halo(lamp, [0, 0.95, 0], 2.6, '#c8f4ff', 0.5); halo(lamp, [0, 0.95, 0], 1.0, '#ffffff', 0.8);
    add(lamp, G.cone(0.6, 0.55, 8), iron, [0, 1.85, 0]); add(lamp, G.tor(0.15, 0.04, 6, 14), brass, [0, 2.2, 0]);
    add(lamp, G.tor(0.52, 0.05, 6, 8), brass, [0, 1.6, 0], [PI / 2, 0, PI / 8]); add(lamp, G.tor(0.48, 0.05, 6, 8), brass, [0, 0.3, 0], [PI / 2, 0, PI / 8]);
    const arms = [-1, 1].map(sd => { const sh = grp(lamp, [sd * 0.5, 1.2, 0]); add(sh, G.cyl(0.05, 0.05, 0.8, 8), iron, [sd * 0.35, -0.1, 0], [0, 0, sd * 1.2]);
      const el = grp(sh, [sd * 0.7, -0.35, 0]); add(el, G.cyl(0.045, 0.04, 0.7, 8), iron, [0, -0.35, 0]);
      [-1, 1].forEach(k => add(el, G.box(0.04, 0.3, 0.06), brass, [k * 0.06, -0.8, 0], [0, 0, k * 0.25])); return { sh, el, sd }; });
    return { g, lamp, heart, arms };
  },
  pose(s, an, p) {
    let y = 0.3, tilt = 0; s.arms.forEach(a => { a.sh.rotation.set(0, 0, 0); a.el.rotation.set(0, 0, 0); });
    if (an === 'stance') { s.heart.scale.setScalar(1 + wave(p) * 0.15); y += wave(p) * 0.03; }
    if (an === 'run') { tilt = 0.15; y += Math.abs(wave(p, 2)) * 0.12; s.arms.forEach(a => a.sh.rotation.x = wave(p, 1, a.sd * 0.25) * 0.4); }
    if (an === 'swing') { const k = strike(p); s.arms.forEach(a => { a.sh.rotation.x = -1.8 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k)); a.el.rotation.x = -0.6; }); tilt = Math.max(0, k) * 0.3; }
    if (an === 'cast') { s.heart.scale.setScalar(1 + p * 0.9); s.arms.forEach(a => a.sh.rotation.z = a.sd * p * 0.8); y += p * 0.1; }
    s.g.position.y = y; s.lamp.rotation.x = tilt;
  }
};

/* The Long Arm: a hooded lamp-cowl floating, and from it one enormous arm of white light, jointed like a crane */
DEF.a7_arm = {
  h: 104, R: 2.2, cy: 1.2,
  build(r) {
    const cloth = M.cloth('#2a2e3a'), lightM = m('#e8fbff', { glow: '#a8ecff', gi: 2.2, op: 0.85 }), iron = M.iron();
    const g = grp(r, [0, 1.5, 0]);
    add(g, G.lathe([[0.001, 0.55], [0.3, 0.45], [0.45, 0.1], [0.5, -0.4], [0.62, -0.9], [0.4, -0.85], [0.3, -0.4], [0.001, -0.3]], 18), m('#2a2e3a', { kind: 'cloth', rough: 1, side: 1 }));
    add(g, G.sph(0.2, 12, 10), glowM('#e8fbff'), [0, 0.15, 0.2]); halo(g, [0, 0.15, 0.3], 1.0, '#a8ecff', 0.7);
    add(g, G.tor(0.33, 0.04, 6, 16), M.brass(), [0, 0.12, 0.1], [0.3, 0, 0]);
    const sh = grp(g, [0.4, 0.0, 0.1]); const segs = [sh]; let cur = sh;
    for (let i = 0; i < 3; i++) { const len = 0.6 - i * 0.08; add(cur, G.cap(0.08 - i * 0.012, len, 8), lightM, [0, -len / 2, 0]); add(cur, G.tor(0.09, 0.018, 4, 10), iron, [0, -len * 0.5, 0], [PI / 2, 0, 0]);
      const nx = grp(cur, [0, -len - 0.05, 0]); add(nx, G.sph(0.08, 8, 6), glowM('#ffffff')); segs.push(nx); cur = nx; }
    const fingers = []; for (let i = 0; i < 4; i++) { const f = grp(cur, [(i - 1.5) * 0.06, -0.05, 0]); add(f, G.cap(0.025, 0.3, 6), lightM, [0, -0.17, 0]); f.rotation.z = (i - 1.5) * 0.25; fingers.push(f); }
    const off = grp(g, [-0.4, -0.1, 0]); add(off, G.cap(0.06, 0.5, 6), lightM, [0, -0.25, 0]); off.rotation.z = -0.4;
    return { g, segs, fingers, off };
  },
  pose(s, an, p) {
    let y = 1.5; const [sh, a1, a2, a3] = s.segs; sh.rotation.set(0, 0, 0.5); a1.rotation.set(0, 0, -0.9); a2.rotation.set(0, 0, 0.6); a3.rotation.set(0, 0, 0.2);
    if (an === 'stance') { y += wave(p) * 0.08; a1.rotation.z = -0.9 + wave(p) * 0.15; s.fingers.forEach((f, i) => f.rotation.x = wave(p, 1, i * 0.1) * 0.3); }
    if (an === 'run') { y += wave(p, 2) * 0.06; s.g.rotation.x = 0.25; sh.rotation.x = 0.8; a1.rotation.z = -0.3; }
    else s.g.rotation.x = 0;
    if (an === 'swing') { const k = strike(p); sh.rotation.x = -1.5 * (k < 0 ? -k / 0.6 : 0) + Math.max(0, k) * 1.2; sh.rotation.z = 0.2; a1.rotation.z = -0.2; a2.rotation.z = 0.1; a1.rotation.x = -Math.max(0, k) * 0.4; s.fingers.forEach(f => f.rotation.x = k > 0 ? 0.9 : -0.4); }
    if (an === 'cast') { sh.rotation.z = 0.5 + p * 1.6; a1.rotation.z = -0.9 + p * 0.8; s.fingers.forEach((f, i) => f.rotation.z = (i - 1.5) * (0.25 + p * 0.4)); y += p * 0.15; }
    s.g.position.y = y;
  }
};

/* The Kindled Ledger: a burning leather spine at the centre of a storm of flaming pages */
DEF.a7_kindled = {
  h: 106, R: 2.1, cy: 1.2,
  build(r) {
    const leather = m('#3a2214', { kind: 'cloth', rough: 0.85 }), char = M.stone('#2a221e', 25), page = m('#e8d8b0', { glow: '#ff7a20', gi: 0.35, side: 1 }), fire = glowM('#ff8a30', 0.8), ember = glowM('#ffd080');
    const g = grp(r, [0, 0.2, 0]);
    add(g, lump(G.cyl(0.38, 0.5, 0.25, 10), 0.06, 3, 80), char, [0, 0, 0]);
    const spine = grp(g, [0, 0.2, 0]);
    add(spine, G.cyl(0.18, 0.22, 1.9, 10, 6), leather, [0, 0.95, 0]);
    for (let i = 0; i < 6; i++) add(spine, G.tor(0.21, 0.035, 6, 12), M.brass(), [0, 0.2 + i * 0.32, 0], [PI / 2, 0, 0]);
    const face = grp(spine, [0, 1.6, 0.18]); eyes(face, [[0.07, 0, 0.02], [-0.07, 0, 0.02]], 0.04, '#ffe0a0'); add(face, G.box(0.14, 0.03, 0.02), ember, [0, -0.12, 0.02]);
    halo(spine, [0, 1.2, 0], 2.4, '#ff6a20', 0.35);
    const pages = []; for (let i = 0; i < 26; i++) { const pg = add(g, G.box(0.22, 0.003, 0.3), page); pg.userData = { a: i / 26 * TAU * 3, r: 0.45 + (i % 5) * 0.13, y: 0.3 + (i * 0.073) % 2.0, s: 0.6 + (i % 3) * 0.3 };
      if (i % 2) add(pg, G.box(0.12, 0.004, 0.1), fire, [0.06, 0.002, 0.08]); pages.push(pg); }
    const flames = []; for (let i = 0; i < 9; i++) flames.push(add(g, G.cone(0.08, 0.35, 6), fire));
    const arms = [-1, 1].map(sd => { const a = grp(spine, [sd * 0.2, 1.4, 0]); for (let i = 0; i < 5; i++) add(a, G.box(0.25, 0.002, 0.32), page, [sd * (0.2 + i * 0.16), -i * 0.08, 0], [0.2, 0, sd * (0.3 + i * 0.1)]); return { a, sd }; });
    return { g, spine, pages, flames, arms };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 1.6 : an === 'cast' ? 1 + p : 1, rad = an === 'cast' ? 1 + p * 0.5 : an === 'swing' ? 1 + Math.max(0, strike(p)) * 0.6 : 1;
    s.pages.forEach(pg => { const d = pg.userData, a = d.a + p * TAU * d.s * sp; pg.position.set(Math.cos(a) * d.r * rad, d.y + Math.sin(a * 2) * 0.05, Math.sin(a) * d.r * rad); pg.rotation.set(a * 1.3, -a, 0.4); });
    s.flames.forEach((f, i) => { const a = i / 9 * TAU; f.position.set(Math.cos(a) * 0.2, 0.4 + ((i * 0.27 + p) % 1) * 1.8, Math.sin(a) * 0.2); f.scale.setScalar(1 - ((i * 0.27 + p) % 1) * 0.7); });
    s.spine.rotation.x = an === 'run' ? 0.25 : an === 'swing' ? Math.max(0, strike(p)) * 0.4 - Math.max(0, -strike(p)) * 0.3 : 0;
    s.arms.forEach(a => { a.a.rotation.z = a.sd * (an === 'cast' ? p * 0.9 : an === 'swing' ? -strike(p) * 0.8 : wave(p) * 0.1); });
    s.g.position.y = 0.2 + (an === 'stance' ? wave(p) * 0.03 : 0);
  }
};

/* The Lanternfish: a black deep-sea angler, huge needle teeth, a lure glowing on its rod */
DEF.a7_lantern = {
  h: 92, R: 2.1, cy: 1.0,
  build(r) {
    const skin = m('#1e2430', { kind: 'flesh', rough: 0.35, seed: 26 }), belly = m('#3a4450', { kind: 'flesh', rough: 0.4 }), tooth = m('#e8e4d4', { rough: 0.3 }), fin = m('#2a3a4a', { op: 0.75, side: 1, rough: 0.4 });
    const g = grp(r, [0, 1.0, 0]);
    add(g, lump(G.sph(0.65, 24, 18), 0.05, 2, 90), skin, [0, 0, -0.1], [0, 0, 0], [0.9, 0.85, 1.2]);
    add(g, lump(G.sph(0.5, 18, 12), 0.04, 2, 91), belly, [0, -0.25, 0.1], [0, 0, 0], [0.85, 0.6, 1.1]);
    const jaw = grp(g, [0, -0.15, 0.45]); add(jaw, lump(G.sph(0.45, 18, 10, 0), 0.03, 2, 92), skin, [0, -0.08, 0.05], [0, 0, 0], [1, 0.4, 1]);
    for (let i = 0; i < 11; i++) { const a = (i / 10 - 0.5) * 2.2; add(jaw, G.cone(0.03, 0.22 + (i % 3) * 0.08, 5), tooth, [Math.sin(a) * 0.36, 0.05, 0.05 + Math.cos(a) * 0.32], [-0.2, 0, 0]); add(g, G.cone(0.028, 0.2 + (i % 2) * 0.1, 5), tooth, [Math.sin(a) * 0.38, -0.12, 0.42 + Math.cos(a) * 0.1], [PI + 0.3, 0, 0]); }
    eyes(g, [[0.32, 0.15, 0.35], [-0.32, 0.15, 0.35]], 0.06, '#b8ffe8');
    const rod = grp(g, [0, 0.55, 0.2]); add(rod, G.tube([[0, 0, 0], [0, 0.4, 0.2], [0, 0.45, 0.6], [0, 0.25, 0.85]], 0.025, 20, 5), skin);
    const lure = grp(rod, [0, 0.2, 0.88]); add(lure, G.sph(0.11, 12, 10), glowM('#d8fff0')); halo(lure, [0, 0, 0], 1.3, '#90ffd8', 0.7);
    const tail = grp(g, [0, 0, -0.75]); add(tail, G.ext([[0, 0], [0.5, -0.45], [0.55, 0.4]], 0.02, 0), fin, [0, 0, -0.15], [0, PI / 2, 0]);
    const fins = [-1, 1].map(sd => { const f = grp(g, [sd * 0.55, -0.1, 0]); add(f, G.ext([[0, 0], [0.45, 0.25], [0.4, -0.25]], 0.02, 0), fin, [0, 0, 0], [0, sd > 0 ? 0 : PI, 0]); return f; });
    add(g, G.ext([[0, 0], [-0.6, 0.35], [-0.9, 0]], 0.02, 0), fin, [0, 0.5, -0.1], [0, PI / 2, 0]);
    return { g, jaw, lure, tail, fins };
  },
  pose(s, an, p) {
    let y = 1.0, jaw = 0.15;
    if (an === 'stance') { y += wave(p) * 0.08; s.tail.rotation.y = wave(p) * 0.3; jaw = 0.15 + wave(p) * 0.05; }
    if (an === 'run') { y += wave(p, 2) * 0.05; s.tail.rotation.y = wave(p, 2) * 0.6; s.g.rotation.y = wave(p, 2, 0.25) * 0.08; }
    if (an === 'swing') { const k = strike(p); jaw = k < 0 ? -k * 1.3 : Math.max(0, 0.8 - k * 0.8); s.g.rotation.x = Math.max(0, k) * 0.3; }
    else s.g.rotation.x = 0;
    if (an === 'cast') { s.lure.scale.setScalar(1 + p * 0.8); jaw = 0.4 * p; } else s.lure.scale.setScalar(1);
    s.fins.forEach((f, i) => f.rotation.x = wave(p, an === 'run' ? 2 : 1, i * 0.5) * 0.4);
    s.jaw.rotation.x = jaw; s.g.position.y = y;
  }
};

/* High Water: a giant shaped from sea water, the council chamber's benches and papers churning inside it */
DEF.a7_highwater = {
  h: 116, R: 2.3, cy: 1.3, env: 0.9,
  build(r) {
    const water = m('#4a7a92', { rough: 0.06, op: 0.78, metal: 0.1 }), foam = m('#e0eef0', { rough: 0.6 }), wood = M.wood('#6a4428'), weed = m('#2a4a2a', { rough: 0.8 });
    const s = biped(r, {
      hip: 1.05, shW: 0.85, shY: 1.15, ua: 0.62, fa: 0.6, lean: 0.12, armOut: 0.25,
      pelvis: h => add(h, lump(G.sph(0.55, 16, 12), 0.08, 3, 100), water, [0, -0.05, 0], [0, 0, 0], [1.1, 0.7, 0.9]),
      torso: t => { add(t, lump(G.sph(0.8, 24, 18), 0.1, 2.5, 101), water, [0, 0.75, 0], [0, 0, 0], [1.15, 1, 0.85]);
        add(t, G.box(0.9, 0.08, 0.25), wood, [0, 0.7, 0], [0.4, 0.6, 0.3]); add(t, G.box(0.5, 0.05, 0.4), m('#e8dcc0'), [0.1, 0.95, 0.1], [0.8, 0.2, 0.5]);
        add(t, G.box(0.06, 0.5, 0.06), wood, [-0.2, 0.5, 0.1], [0.2, 0, 1.0]);
        for (let i = 0; i < 6; i++) add(t, G.tube([[Math.sin(i) * 0.5, 1.4, Math.cos(i) * 0.3], [Math.sin(i) * 0.7, 0.9, Math.cos(i) * 0.5], [Math.sin(i) * 0.6, 0.4, Math.cos(i) * 0.6]], 0.03, 10, 4), weed);
        add(t, lump(G.sph(0.4, 14, 10), 0.08, 5, 102), foam, [0, 1.45, -0.1], [0, 0, 0], [1.6, 0.5, 1]); },
      neck: [0, 1.5, 0.15],
      head: h => { add(h, lump(G.sph(0.3, 14, 12), 0.05, 4, 103), water, [0, 0.1, 0]); eyes(h, [[0.1, 0.13, 0.24], [-0.1, 0.13, 0.24]], 0.04, '#e8ffff'); add(h, lump(G.sph(0.22, 10, 8), 0.05, 6, 104), foam, [0, 0.3, -0.05], [0, 0, 0], [1.4, 0.5, 1.2]); },
      arm: (a, sd) => { add(a.sh, lump(G.cap(0.24, 0.5, 10), 0.06, 4, 105 + sd), water, [0, -0.3, 0]); add(a.el, lump(G.cap(0.22, 0.45, 10), 0.06, 4, 107 + sd), water, [0, -0.28, 0]); add(a.hand, lump(G.sph(0.3, 12, 10), 0.08, 4, 109 + sd), water, [0, -0.15, 0]); add(a.hand, lump(G.sph(0.18, 8, 6), 0.06, 6, 111), foam, [0, -0.35, 0], [0, 0, 0], [1.4, 0.6, 1.4]); },
      leg: (L, sd) => { add(L.root, lump(G.cap(0.26, 0.35, 10), 0.06, 4, 112 + sd), water, [0, -0.24, 0]); add(L.knee, lump(G.cap(0.28, 0.3, 10), 0.08, 4, 114 + sd), water, [0, -0.22, 0]); add(L.foot, lump(G.sph(0.32, 10, 8), 0.1, 4, 116), foam, [0, -0.05, 0.05], [0, 0, 0], [1.2, 0.35, 1.3]); },
    });
    return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); }
};

/* Lamp Zero, Unbound: the cage burst open; a raw white star with snapped chains whipping and glass shards circling */
DEF.a7_unbound = {
  h: 116, R: 2.3, cy: 1.4,
  build(r) {
    const iron = M.dark(), glass = m('#d8f8ff', { glow: '#a8eaff', gi: 1.4, op: 0.6, rough: 0.05, side: 1 }), core = glowM('#ffffff');
    const g = grp(r, [0, 1.5, 0]);
    const heart = add(g, G.ico(0.38, 2), core); halo(g, [0, 0, 0], 3.4, '#9ae4ff', 0.45); halo(g, [0, 0, 0], 1.4, '#ffffff', 0.85);
    const spikes = grp(g); for (let i = 0; i < 14; i++) { const v = V3(Math.sin(i * 2.4) * Math.cos(i), Math.cos(i * 2.4), Math.sin(i * 2.4) * Math.sin(i)).normalize(); const sp = add(spikes, G.cone(0.06, 0.7, 5), glowM('#d8f6ff', 0.8)); sp.position.copy(v.clone().multiplyScalar(0.55)); sp.quaternion.setFromUnitVectors(V3(0, 1, 0), v); }
    const bars = grp(g); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const b = add(bars, G.box(0.07, 0.9, 0.07), iron, [Math.cos(a) * 0.85, -0.2, Math.sin(a) * 0.85], [Math.sin(a) * 0.6, 0, Math.cos(a) * 0.6]); }
    add(bars, G.cone(0.6, 0.4, 8, 1), iron, [0.3, 0.95, 0], [0.5, 0, 0.8]); add(bars, G.tor(0.6, 0.06, 6, 8, PI * 1.2), M.brass(), [0, -0.75, 0], [PI / 2, 0, 0]);
    const shards = []; for (let i = 0; i < 12; i++) shards.push(add(g, G.ext([[0, 0], [0.12, 0.3], [-0.05, 0.22]], 0.015, 0), glass));
    const chains = grp(g);
    return { g, heart, spikes, bars, shards, chains, iron: M.iron() };
  },
  pose(s, an, p) {
    let y = 1.5, pul = 1 + wave(p) * 0.1;
    if (an === 'run') { y += wave(p, 2) * 0.08; s.g.rotation.x = 0.3; } else s.g.rotation.x = 0;
    if (an === 'swing') pul = 1 + Math.max(0, strike(p)) * 0.5;
    if (an === 'cast') { pul = 1 + p * 0.6; y += p * 0.2; }
    s.heart.scale.setScalar(pul); s.spikes.scale.setScalar(pul); s.spikes.rotation.y = p * TAU / 8; s.bars.rotation.y = -p * TAU / 12;
    s.shards.forEach((sh, i) => { const a = i / 12 * TAU + p * TAU * (an === 'run' ? 0.5 : 0.25), rr = (1.05 + (i % 3) * 0.12) * (an === 'cast' ? 1 + p * 0.4 : 1); sh.position.set(Math.cos(a) * rr, Math.sin(i * 1.7) * 0.5, Math.sin(a) * rr); sh.rotation.set(a, a * 2, i); });
    const sw = an === 'swing' ? strike(p) : 0;
    rebuild(s.chains, c => { for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4, pts = []; for (let j = 0; j <= 5; j++) { const f = j / 5; pts.push([Math.cos(a + f * 0.6 * Math.sin(p * TAU + i)) * (0.5 + f * (1.1 + sw * 0.6)), -0.2 - f * 0.9 + Math.sin(p * TAU * 2 + i + f * 3) * 0.15 * f, Math.sin(a + f * 0.6) * (0.5 + f * (1.1 + sw * 0.6))]); } chain(c, pts, 0.09, s.iron); } });
    s.g.position.y = y;
  }
};

/* The Two Thousand: a pillar of the drowned, hundreds of small pale figures holding on to each other, rising */
DEF.a7_twothousand = {
  h: 120, R: 2.3, cy: 1.35, ghost: 1,
  build(r) {
    const pale = m('#9ab8c8', { glow: '#4a8aa8', gi: 0.6, op: 0.85, rough: 0.5 }), deep = m('#5a7a8a', { glow: '#2a5a7a', gi: 0.4, rough: 0.6 });
    const g = grp(r, [0, 0, 0]); const figs = [];
    const fig = (par, s, mat) => { const f = grp(par); add(f, G.cap(0.07, 0.18, 6), mat, [0, 0.16, 0]); add(f, G.sph(0.06, 8, 6), mat, [0, 0.36, 0]); const a1 = add(f, G.cap(0.025, 0.2, 4), mat, [0.09, 0.3, 0], [0, 0, 2.6]); const a2 = add(f, G.cap(0.025, 0.2, 4), mat, [-0.09, 0.3, 0], [0, 0, -2.6]); add(f, G.cap(0.03, 0.16, 4), mat, [0.04, 0.0, 0]); add(f, G.cap(0.03, 0.16, 4), mat, [-0.04, 0.0, 0]); f.scale.setScalar(s); return f; };
    for (let i = 0; i < 70; i++) { const h = (i / 70), a = i * 2.39996, rr = 0.25 + 0.55 * Math.sin(h * PI) * (0.7 + 0.3 * Math.sin(i)); const f = fig(g, 0.9 + (i % 4) * 0.15, i % 3 ? pale : deep); f.userData = { a, rr, h }; figs.push(f); }
    add(g, G.cyl(0.25, 0.5, 2.4, 12, 4, true), m('#4a7a92', { glow: '#3a7aa0', gi: 0.8, op: 0.35 }), [0, 1.2, 0]);
    halo(g, [0, 1.3, 0], 3.6, '#6ac0e8', 0.28);
    const crown = grp(g, [0, 2.45, 0]); for (let i = 0; i < 7; i++) { const f = fig(crown, 1.4, pale); const a = i / 7 * TAU; f.position.set(Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25); f.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4); }
    return { g, figs, crown };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 0.5 : 0.25, flare = an === 'cast' ? 1 + p * 0.5 : an === 'swing' ? 1 + Math.max(0, strike(p)) * 0.4 : 1;
    s.figs.forEach((f, i) => { const d = f.userData, a = d.a + p * TAU * sp * (i % 2 ? 1 : -1); f.position.set(Math.cos(a) * d.rr * flare, 0.1 + d.h * 2.3 + Math.sin(p * TAU + i) * 0.03, Math.sin(a) * d.rr * flare); f.rotation.set(0, -a + PI / 2, Math.sin(i) * 0.4); f.children[2].rotation.z = 2.6 + Math.sin(p * TAU * 2 + i) * 0.3; });
    s.crown.rotation.y = p * TAU / 7; s.g.rotation.x = an === 'run' ? 0.15 : 0; s.crown.position.y = 2.45 + (an === 'cast' ? p * 0.3 : 0);
  }
};

/* ================= Act IX-X ================= */
/* The Wake: a barnacled sea-hunter in an iron collar, its long chain trailing back to the ship */
DEF.a8_wake = {
  h: 96, R: 2.3, cy: 0.8,
  build(r) {
    const skin = m('#56707a', { kind: 'flesh', rough: 0.4, seed: 31 }), barn = M.stone('#8a8a7a', 32), iron = M.iron(), tooth = m('#e0dccc');
    const s = serpent(r, { r0: 0.32, mat: skin, taper: f => 0.35 + 0.65 * Math.sin(Math.min(1, f * 1.3) * PI * 0.5),
      head: h => { add(h, lump(G.sph(0.42, 20, 14), 0.04, 3, 33), skin, [0, 0, 0.2], [0, 0, 0], [0.9, 0.7, 1.3]);
        const jaw = grp(h, [0, -0.12, 0.1]); add(jaw, G.sph(0.35, 16, 10), skin, [0, -0.05, 0.25], [0, 0, 0], [0.85, 0.35, 1.2]);
        for (let i = 0; i < 8; i++) add(jaw, G.cone(0.025, 0.12, 4), tooth, [Math.sin((i / 7 - 0.5) * 2) * 0.26, 0.04, 0.25 + Math.cos((i / 7 - 0.5) * 2) * 0.28]);
        eyes(h, [[0.25, 0.12, 0.38], [-0.25, 0.12, 0.38]], 0.05, '#ffe060');
        for (let i = 0; i < 9; i++) add(h, lump(G.cyl(0.05, 0.07, 0.06, 6), 0.01, 8, 34 + i), barn, [Math.sin(i * 2.3) * 0.25, 0.25 + (i % 3) * 0.03, Math.cos(i * 1.3) * 0.3]);
        add(h, G.tor(0.34, 0.07, 8, 20), iron, [0, 0, -0.25]); add(h, G.tor(0.1, 0.03, 6, 12), iron, [0, 0.3, -0.3], [0, PI / 2, 0]);
        h.userData.jaw = jaw; },
      extra: (g, cu) => { for (let i = 0; i < 14; i++) { const t = 0.2 + i * 0.05, p = cu.getPointAt(t); add(g, lump(G.cyl(0.04, 0.06, 0.05, 6), 0.01, 8, 40 + i), barn, [p.x + Math.sin(i) * 0.1, p.y + 0.25 * (0.4 + 0.6 * t), p.z]); }
        const p = cu.getPointAt(0.98); chain(g, [[p.x, p.y + 0.3, p.z - 0.2], [p.x * 0.5, 0.9, -1.2], [0, 0.4, -2.0]], 0.1, iron); } });
    return s;
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, rear = an === 'swing' ? -strike(p) : an === 'cast' ? p * 0.6 : 0;
    const pts = []; for (let j = 0; j <= 8; j++) { const f = j / 8; pts.push([Math.sin(f * 4 - p * TAU * sp) * 0.35 * (1 - f * 0.5), 0.3 + f * f * (0.7 + rear * 0.9), -1.6 + f * 2.2 + (an === 'swing' ? Math.max(0, strike(p)) * f * 0.6 : 0)]); }
    serpentPose(s, pts); s.head.userData.jaw.rotation.x = an === 'swing' ? Math.max(0, -strike(p)) * 0.8 : an === 'cast' ? 0.5 : 0.1 + wave(p) * 0.05;
  }
};

/* The Tether: a coiled chain that rises like a snake, a ringed lamprey mouth where its end should be */
DEF.a8_tether = {
  h: 94, R: 2.0, cy: 0.9,
  build(r) {
    const iron = M.rust(), flesh = M.flesh('#8a4a4a'), tooth = m('#f0e8d8', { rough: 0.3 });
    const body = grp(r), head = grp(r);
    add(head, G.cyl(0.3, 0.22, 0.4, 16), iron, [0, 0, -0.05], [PI / 2, 0, 0]);
    add(head, G.cyl(0.26, 0.26, 0.05, 20), flesh, [0, 0, 0.16], [PI / 2, 0, 0]);
    for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + k * 0.25, rr = 0.22 - k * 0.06; add(head, G.cone(0.025, 0.1, 4), tooth, [Math.cos(a) * rr, Math.sin(a) * rr, 0.18 - k * 0.03], [Math.sin(a) * -1.2, Math.cos(a) * 1.2, 0]); }
    add(head, G.sph(0.07, 10, 8), glowM('#ff5030'), [0, 0, 0.1]); halo(head, [0, 0, 0.25], 0.7, '#ff6040', 0.5);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(head, G.cone(0.04, 0.25, 4), iron, [Math.cos(a) * 0.28, Math.sin(a) * 0.28, -0.1], [Math.sin(a) * 0.6 + PI / 2, 0, -Math.cos(a) * 0.6]); }
    return { body, head, iron };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, up = an === 'cast' ? p * 0.4 : 0;
    const pts = [];
    for (let j = 0; j <= 14; j++) { const f = j / 14; if (f < 0.45) { const a = f / 0.45 * TAU * 1.3 + p * TAU * 0.2 * sp; pts.push([Math.cos(a) * 0.5, 0.12 + f * 0.25, Math.sin(a) * 0.5 - 0.2]); }
      else { const q = (f - 0.45) / 0.55; pts.push([Math.sin(q * 3 - p * TAU * sp) * 0.15 * (1 - q), 0.25 + q * (1.25 + up) + Math.max(0, -k) * q * 0.3 - Math.max(0, k) * q * q * 0.7, -0.2 + q * q * (0.5 + Math.max(0, k) * 1.4) - Math.max(0, -k) * q * 0.4]); } }
    rebuild(s.body, g => chain(g, pts, 0.16, s.iron));
    const cu = curve(pts), e = cu.getPointAt(1), tg = cu.getTangentAt(1); s.head.position.copy(e); s.head.quaternion.setFromUnitVectors(V3(0, 0, 1), tg);
  }
};

/* The Overseer Engine: a clockwork tower on tracks, a counting drum for a chest, hook-arms and one red lamp on top */
DEF.a9_overseer = {
  h: 112, R: 2.2, cy: 1.3,
  build(r) {
    const iron = M.iron(), brass = M.brass(), dark = M.dark(), red = glowM('#ff3a20');
    const g = grp(r);
    [-1, 1].forEach(sd => { add(g, G.box(0.35, 0.4, 1.4), dark, [sd * 0.55, 0.2, 0]); for (let i = 0; i < 5; i++) add(g, G.cyl(0.17, 0.17, 0.38, 12), iron, [sd * 0.55, 0.2, -0.56 + i * 0.28], [0, 0, PI / 2]); });
    const body = grp(g, [0, 0.45, 0]);
    add(body, G.box(1.1, 0.25, 1.0), iron, [0, 0.1, 0]);
    add(body, G.cyl(0.45, 0.55, 1.3, 8), M.rust(), [0, 0.85, 0]);
    const drum = grp(body, [0, 0.95, 0.42]); add(drum, G.cyl(0.38, 0.38, 0.5, 20), brass, [0, 0, 0], [0, 0, PI / 2]);
    for (let i = 0; i < 10; i++) add(drum, G.box(0.52, 0.04, 0.06), M.dark(), [0, Math.cos(i / 10 * TAU) * 0.385, Math.sin(i / 10 * TAU) * 0.385], [i / 10 * TAU, 0, 0]);
    add(body, G.cyl(0.3, 0.45, 0.35, 8), iron, [0, 1.65, 0]); add(body, G.cyl(0.1, 0.1, 0.4, 8), iron, [0, 2.0, 0]);
    const lamp = add(body, G.sph(0.16, 14, 10), red, [0, 2.25, 0]); halo(body, [0, 2.25, 0], 1.2, '#ff3a20', 0.6);
    add(body, G.cyl(0.25, 0.25, 0.04, 16), iron, [0, 2.12, 0]);
    for (let i = 0; i < 2; i++) add(body, G.cyl(0.06, 0.06, 0.5, 8), dark, [0.3 - i * 0.6, 1.9, -0.25]);
    const arms = [];
    [[-0.55, 1.3, 1], [0.55, 1.3, -1], [-0.5, 0.75, 1], [0.5, 0.75, -1]].forEach(([x, y, sd], i) => {
      const a = grp(body, [x, y, 0.1]); add(a, G.sph(0.1, 8, 6), brass); add(a, G.cyl(0.04, 0.04, 0.6, 6), iron, [0, -0.3, 0]);
      const b = grp(a, [0, -0.6, 0]); add(b, G.cyl(0.035, 0.035, 0.5, 6), iron, [0, -0.25, 0]);
      add(b, i < 2 ? G.tor(0.12, 0.025, 6, 12, PI * 1.3) : G.cone(0.06, 0.2, 6), brass, [0, -0.55, 0], [0, PI / 2, 0]);
      a.rotation.z = (x > 0 ? 1 : -1) * 0.7; arms.push({ a, b, x });
    });
    return { g, body, drum, arms, lamp };
  },
  pose(s, an, p) {
    s.drum.rotation.x = p * TAU / 10 * (an === 'run' ? 3 : 1); let tilt = 0;
    s.arms.forEach((A, i) => { A.a.rotation.x = 0; A.b.rotation.x = 0.4; });
    if (an === 'stance') s.arms.forEach((A, i) => A.a.rotation.x = wave(p, 1, i * 0.25) * 0.25);
    if (an === 'run') { tilt = 0.05; s.body.position.y = 0.45 + Math.abs(wave(p, 4)) * 0.02; s.arms.forEach((A, i) => A.a.rotation.x = 0.4); }
    if (an === 'swing') { const k = strike(p); s.arms.forEach((A, i) => { A.a.rotation.x = -2.0 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k)) * (i < 2 ? 1 : 0.5); A.b.rotation.x = 0.2 + Math.max(0, k) * 0.6; }); tilt = Math.max(0, k) * 0.12; }
    if (an === 'cast') { s.lamp.scale.setScalar(1 + p); s.arms.forEach(A => A.a.rotation.x = -1.2 * p); } else s.lamp.scale.setScalar(1);
    s.body.rotation.x = tilt;
  }
};

/* The Third Scale: a walking brass scale; its beam is its shoulders, its two empty pans swing like fists */
DEF.a9_scale3 = {
  h: 112, R: 2.2, cy: 1.35,
  build(r) {
    const brass = M.brass(), dark = M.dark(), marble = M.marble();
    const g = grp(r);
    const legs = [-1, 1].map(sd => { const L = limb(g, [sd * 0.28, 1.15, 0], 0.6, 0.58, 0.07, 0.06, brass, G.cyl(0.14, 0.2, 0.08, 6)); return L; });
    add(g, G.cyl(0.35, 0.4, 0.2, 8), marble, [0, 1.15, 0]);
    const post = grp(g, [0, 1.25, 0]); add(post, G.cyl(0.08, 0.12, 1.2, 10), brass, [0, 0.6, 0]);
    for (let i = 0; i < 3; i++) add(post, G.tor(0.12, 0.03, 6, 12), dark, [0, 0.25 + i * 0.35, 0], [PI / 2, 0, 0]);
    const beam = grp(post, [0, 1.25, 0]); add(beam, G.box(1.8, 0.08, 0.1), brass); add(beam, G.cone(0.12, 0.3, 4), brass, [0, 0.2, 0]);
    add(beam, G.sph(0.1, 10, 8), glowM('#ffe080'), [0, 0.1, 0.08]); halo(beam, [0, 0.1, 0.1], 0.6, '#ffd060', 0.6);
    const pans = [-1, 1].map(sd => { const h = grp(beam, [sd * 0.88, 0, 0]); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; add(h, G.cyl(0.008, 0.008, 0.7, 4), dark, [Math.cos(a) * 0.14, -0.35, Math.sin(a) * 0.14], [Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]); }
      add(h, G.lathe([[0.001, -0.78], [0.3, -0.72], [0.36, -0.65]], 20), m('#c89c4a', { metal: 0.95, rough: 0.25, side: 1 })); return h; });
    return { g, post, beam, pans, legs };
  },
  pose(s, an, p) {
    quadPose(s.legs, 'x', 0); let tip = 0; s.pans.forEach(h => h.rotation.set(0, 0, 0));
    if (an === 'stance') { tip = wave(p) * 0.12; s.pans.forEach(h => h.rotation.z = -tip); }
    if (an === 'run') { s.legs.forEach((L, i) => { L.root.rotation.x = wave(p, 1, i * 0.5) * 0.6; L.knee.rotation.x = Math.max(0, wave(p, 1, i * 0.5 + 0.2)) * 0.8; }); tip = wave(p) * 0.25; s.pans.forEach(h => { h.rotation.x = -0.5; h.rotation.z = -tip; }); s.post.rotation.x = 0.15; }
    else s.post.rotation.x = 0;
    if (an === 'swing') { const k = strike(p); tip = k * 0.6; s.pans.forEach((h, i) => { h.rotation.x = -1.4 * Math.max(0, i ? k : -k); h.rotation.z = -tip * 0.5; }); s.beam.rotation.y = k * 0.5; } else s.beam.rotation.y = 0;
    if (an === 'cast') { s.pans.forEach((h, i) => h.rotation.z = (i ? 1 : -1) * p * 0.9); s.post.position.y = 1.25 + p * 0.15; } else s.post.position.y = 1.25;
    s.beam.rotation.z = tip;
  }
};

/* The Cliff Hound: lean and eyeless, grey rock plates down its spine, jaw too long for its head */
DEF.a9_hound = {
  h: 82, R: 2.0, cy: 0.7,
  build(r) {
    const hide = M.flesh('#8a8478'), rock = M.stone('#7a766c', 41), tooth = m('#e8e0c8');
    const body = grp(r, [0, 0.85, 0]);
    add(body, lump(G.cap(0.28, 1.0, 12), 0.04, 3, 42), hide, [0, 0, 0], [PI / 2, 0, 0], [1, 1, 0.85]);
    add(body, lump(G.sph(0.33, 14, 10), 0.04, 3, 43), hide, [0, 0.08, 0.4], [0, 0, 0], [1, 1.05, 1]);
    for (let i = 0; i < 7; i++) add(body, lump(G.cone(0.12, 0.35 - Math.abs(i - 2) * 0.03, 4), 0.03, 6, 44 + i), rock, [0, 0.3, 0.5 - i * 0.18], [-0.5, i * 0.6, 0]);
    const head = grp(body, [0, 0.15, 0.75]);
    add(head, lump(G.cone(0.2, 0.75, 8), 0.03, 4, 52), hide, [0, 0, 0.3], [PI / 2, 0, 0]);
    const jaw = grp(head, [0, -0.12, 0.05]); add(jaw, G.cone(0.13, 0.65, 6), hide, [0, 0, 0.3], [PI / 2, 0, 0], [1, 0.5, 1]);
    for (let i = 0; i < 6; i++) { add(jaw, G.cone(0.02, 0.1, 4), tooth, [0.07 * (i % 2 ? 1 : -1), 0.05, 0.12 + i * 0.08]); add(head, G.cone(0.02, 0.1, 4), tooth, [0.08 * (i % 2 ? 1 : -1), -0.09, 0.15 + i * 0.08], [PI, 0, 0]); }
    add(head, G.cone(0.06, 0.25, 4), rock, [0.12, 0.15, -0.05], [-0.9, 0, 0.3]); add(head, G.cone(0.06, 0.25, 4), rock, [-0.12, 0.15, -0.05], [-0.9, 0, -0.3]);
    const legs = [[0.2, 0.42], [-0.2, 0.42], [0.2, -0.42], [-0.2, -0.42]].map(([x, z], i) => limb(body, [x, -0.1, z], 0.42, 0.45, 0.07, 0.05, hide, G.box(0.1, 0.05, 0.16)));
    legs.forEach((L, i) => { L.base = i < 2 ? -0.3 : 0.4; });
    const tail = grp(body, [0, 0.05, -0.75]); add(tail, G.tube([[0, 0, 0], [0, -0.1, -0.3], [0, -0.35, -0.5]], 0.05, 12, 6, f => 1 - f * 0.8), hide);
    return { body, head, jaw, legs, tail };
  },
  pose(s, an, p) {
    let y = 0.85, pitch = 0; s.legs.forEach(L => { L.root.rotation.x = L.base; L.knee.rotation.x = L.base < 0 ? 0.5 : -0.6; });
    if (an === 'stance') { y += wave(p) * 0.015; s.head.rotation.y = wave(p) * 0.2; s.jaw.rotation.x = 0.15; }
    if (an === 'run') { s.legs.forEach((L, i) => { const ph = i < 2 ? 0 : 0.5; L.root.rotation.x = L.base + wave(p, 1, ph + (i % 2) * 0.1) * 0.8; }); y += wave(p, 2) * 0.06; pitch = wave(p, 1, 0.25) * 0.1; s.jaw.rotation.x = 0.3; s.head.rotation.y = 0; }
    if (an === 'swing') { const k = strike(p); pitch = Math.max(0, k) * 0.35 - Math.max(0, -k) * 0.2; s.jaw.rotation.x = k < 0 ? -k * 1.1 : Math.max(0, 0.6 - k); s.body.position.z = Math.max(0, k) * 0.3; } else s.body.position.z = 0;
    if (an === 'cast') { s.head.rotation.x = -p * 0.8; s.jaw.rotation.x = p * 0.7; pitch = -p * 0.25; } else s.head.rotation.x = 0;
    s.body.position.y = y; s.body.rotation.x = pitch; s.tail.rotation.y = wave(p, an === 'run' ? 2 : 1) * 0.3;
  }
};

/* The Ninth Scale: gold rings turning like a sky-clock, nine small pans hanging off them, one great weight at the heart */
DEF.a9_ninth = {
  h: 120, R: 2.4, cy: 1.4,
  build(r) {
    const gold = M.gold(), marble = M.marble(), dark = M.dark();
    const g = grp(r, [0, 1.5, 0]);
    add(r, G.cyl(0.6, 0.8, 0.25, 9), marble, [0, 0.12, 0]); add(r, G.cyl(0.1, 0.15, 0.9, 8), gold, [0, 0.6, 0]);
    const w = grp(g); add(w, G.lathe([[0.001, -0.42], [0.36, -0.4], [0.4, -0.3], [0.3, 0.2], [0.14, 0.32], [0.16, 0.42], [0.001, 0.44]], 24), gold);
    add(w, G.tor(0.08, 0.025, 6, 12), gold, [0, 0.5, 0], [PI / 2, 0, 0]); halo(w, [0, 0, 0], 2.0, '#ffd060', 0.3);
    add(w, G.cyl(0.32, 0.32, 0.05, 20), glowM('#fff0b0'), [0, -0.1, 0]);
    const rings = []; for (let i = 0; i < 3; i++) { const rg = grp(g); add(rg, G.tor(0.85 + i * 0.22, 0.035, 6, 48), i === 1 ? dark : gold); rings.push(rg); }
    const pans = []; for (let i = 0; i < 9; i++) { const ring = rings[i % 3], a = Math.floor(i / 3) / 3 * TAU, rr = 0.85 + (i % 3) * 0.22, h = grp(ring, [Math.cos(a) * rr, Math.sin(a) * rr, 0]);
      add(h, G.cyl(0.005, 0.005, 0.3, 3), dark, [0, -0.15, 0]); add(h, G.lathe([[0.001, -0.32], [0.12, -0.3], [0.15, -0.26]], 14), m('#e0b040', { metal: 1, rough: 0.2, side: 1 })); pans.push(h); }
    return { g, w, rings, pans };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : an === 'cast' ? 1 + p * 2 : 1;
    s.rings[0].rotation.set(PI / 2 + 0.3, p * TAU / 3 * sp, 0); s.rings[1].rotation.set(0.3 + p * TAU / 3 * sp, 0.7, 0); s.rings[2].rotation.set(-0.5, -p * TAU / 3 * sp, p * TAU / 3);
    s.pans.forEach(h => { h.updateWorldMatrix(true, false); const q = new T.Quaternion(); h.parent.getWorldQuaternion(q); h.quaternion.copy(q.invert()).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, 0, 0))); h.quaternion.premultiply(new T.Quaternion()); });
    s.g.position.y = 1.5 + (an === 'stance' ? wave(p) * 0.05 : 0) + (an === 'swing' ? -Math.max(0, strike(p)) * 0.4 : 0);
    s.w.rotation.y = p * TAU / 4; s.g.rotation.x = an === 'run' ? 0.2 : 0;
    const sc = an === 'swing' ? 1 + Math.max(0, -strike(p)) * 0.2 : 1; s.g.scale.setScalar(sc);
  }
};

/* ================= Act XI · The Deep ================= */
/* The Snapline: snapped chain ends grown into a centipede, each link a body segment, snapped links for jaws */
DEF.a11_snapline = {
  h: 84, R: 2.2, cy: 0.6,
  build(r) {
    const iron = M.iron(), rust = M.rust(), hot = glowM('#d0d8ff');
    const segs = []; for (let i = 0; i < 11; i++) { const sg = grp(r); add(sg, G.tor(0.2 - i * 0.008, 0.07, 8, 16), i % 2 ? iron : rust, [0, 0, 0], [0, i % 2 ? PI / 2 : 0, 0], [1, 1.5, 1]);
      const legs = [-1, 1].map(sd => { const l = grp(sg, [sd * 0.14, -0.05, 0]); add(l, G.cyl(0.02, 0.015, 0.35, 5), iron, [sd * 0.15, -0.08, 0], [0, 0, sd * 1.1]); add(l, G.cone(0.025, 0.12, 4), rust, [sd * 0.31, -0.2, 0], [PI, 0, 0]); return l; });
      sg.userData.legs = legs; segs.push(sg); }
    const head = segs[0]; [-1, 1].forEach(sd => { const j = grp(head, [sd * 0.1, 0, 0.18]); add(j, G.tor(0.14, 0.05, 6, 12, PI * 1.1), rust, [0, 0, 0.1], [PI / 2, 0, sd > 0 ? 0.3 : PI - 0.3]); add(j, G.box(0.05, 0.06, 0.06), hot, [sd * 0.12, 0, 0.22]); head.userData['j' + sd] = j; });
    eyes(head, [[0.08, 0.12, 0.1], [-0.08, 0.12, 0.1]], 0.035, '#e0e8ff'); halo(head, [0, 0.1, 0.25], 0.6, '#c0d0ff', 0.4);
    return { segs };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, rear = an === 'cast' ? p : Math.max(0, -k);
    s.segs.forEach((sg, i) => { const f = i / 10; sg.position.set(Math.sin(f * 5 - p * TAU * sp) * 0.18, 0.3 + Math.max(0, 0.4 - f) * rear * 2.2, 1.0 - i * 0.24 + Math.max(0, k) * (1 - f) * 0.6); sg.rotation.set(-Math.max(0, 0.4 - f) * rear * 1.5, Math.cos(f * 5 - p * TAU * sp) * 0.5, 0);
      sg.userData.legs.forEach((l, j) => l.rotation.x = wave(p, 2 * sp, i * 0.15 + j * 0.5) * (an === 'run' ? 0.6 : 0.15)); });
    const h = s.segs[0].userData, o = an === 'swing' ? (k < 0 ? -k : Math.max(0, 0.5 - k)) : 0.2 + wave(p) * 0.1; h['j-1'].rotation.y = -o; h['j1'].rotation.y = o;
  }
};

/* The Lampless: a tall grey shape in rags with an empty, cracked lantern where its head should be */
DEF.a11_lampless = {
  h: 116, R: 2.2, cy: 1.3,
  build(r) {
    const rag = m('#5a5a60', { kind: 'cloth', rough: 1, side: 1 }), grey = M.flesh('#7a7a80'), iron = M.dark(), glass = m('#9aa0a8', { op: 0.4, rough: 0.1, side: 1 });
    return biped(r, {
      hip: 1.15, shW: 0.45, shY: 1.15, ua: 0.75, fa: 0.75, lean: 0.25, armOut: 0.08, th: 0.55, sh: 0.55,
      pelvis: h => add(h, G.lathe([[0.25, 0.25], [0.45, -0.3], [0.62, -1.05], [0.5, -1.1], [0.35, -0.5], [0.2, 0.2]], 14), rag),
      torso: t => { add(t, G.lathe([[0.15, 1.3], [0.42, 1.15], [0.38, 0.5], [0.3, 0]], 14), rag); for (let i = 0; i < 9; i++) add(t, G.box(0.05, 0.5 + (i % 3) * 0.2, 0.01), rag, [Math.sin(i * 0.7) * 0.4, 0.3, Math.cos(i * 0.7) * 0.3], [0.1, i * 0.7, 0.1]); },
      neck: [0, 1.38, 0.12],
      head: h => { add(h, G.cyl(0.18, 0.24, 0.1, 6), iron, [0, 0.02, 0]); add(h, G.cyl(0.2, 0.17, 0.42, 6, 1, true), glass, [0, 0.28, 0]); for (let i = 0; i < 6; i++) add(h, G.box(0.03, 0.44, 0.03), iron, [Math.cos(i * PI / 3) * 0.19, 0.28, Math.sin(i * PI / 3) * 0.19]);
        add(h, G.cone(0.26, 0.22, 6), iron, [0, 0.6, 0]); add(h, G.tor(0.06, 0.015, 4, 8), iron, [0, 0.74, 0]); add(h, G.cyl(0.03, 0.03, 0.12, 6), m('#2a2a2a'), [0, 0.15, 0]); halo(h, [0, 0.3, 0], 1.6, '#000000', 0.0); },
      arm: (a, sd) => { add(a.sh, G.cap(0.07, 0.6, 6), grey, [0, -0.38, 0]); add(a.sh, G.lathe([[0.1, 0.05], [0.2, -0.3], [0.24, -0.7], [0.15, -0.72]], 10), rag, [0, 0, 0]); add(a.el, G.cap(0.055, 0.65, 6), grey, [0, -0.38, 0]);
        for (let i = 0; i < 4; i++) add(a.hand, G.cap(0.018, 0.28, 4), grey, [(i - 1.5) * 0.035, -0.15, 0], [0.2, 0, (i - 1.5) * 0.15]); },
      leg: (L, sd) => { add(L.root, G.cap(0.07, 0.45, 6), grey, [0, -0.28, 0]); add(L.knee, G.cap(0.06, 0.45, 6), grey, [0, -0.28, 0]); add(L.foot, G.box(0.09, 0.05, 0.22), grey, [0, -0.02, 0.06]); },
    });
  },
  pose(s, an, p) { bipedPose(s, an, p, { bob: 2 }); }
};

/* The First Drinker: a brass horn-mouth on a pipe tripod, the stolen light sloshing in a glass belly tank */
DEF.a11_drinker = {
  h: 114, R: 2.2, cy: 1.3,
  build(r) {
    const brass = M.brass(), iron = M.iron(), glass = m('#c8f0ff', { op: 0.35, rough: 0.05, side: 1 }), lightM = glowM('#a8f0ff');
    const legs = []; for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + PI / 6; const L = limb(r, [Math.sin(a) * 0.3, 1.1, Math.cos(a) * 0.3], 0.65, 0.62, 0.07, 0.06, iron, G.cyl(0.12, 0.16, 0.08, 8)); L.root.rotation.order = 'YXZ'; L.root.rotation.y = a; L.root.rotation.x = -0.5; L.knee.rotation.x = 0.6; legs.push(L); }
    const body = grp(r, [0, 1.15, 0]);
    add(body, G.cyl(0.42, 0.42, 0.65, 18, 1, true), glass, [0, 0.35, 0]); add(body, G.cyl(0.44, 0.44, 0.08, 18), brass, [0, 0.02, 0]); add(body, G.cyl(0.44, 0.44, 0.08, 18), brass, [0, 0.68, 0]);
    const liq = add(body, G.cyl(0.38, 0.38, 0.45, 18), lightM, [0, 0.26, 0]); halo(body, [0, 0.3, 0], 1.8, '#80e8ff', 0.4);
    for (let i = 0; i < 4; i++) add(body, G.box(0.04, 0.62, 0.04), brass, [Math.cos(i * PI / 2 + 0.78) * 0.43, 0.35, Math.sin(i * PI / 2 + 0.78) * 0.43]);
    const neck = grp(body, [0, 0.72, 0]); add(neck, G.tube([[0, 0, 0], [0, 0.4, 0.05], [0, 0.6, 0.3], [0, 0.55, 0.6]], 0.1, 20, 10), brass);
    const horn = grp(neck, [0, 0.55, 0.62]); add(horn, G.lathe([[0.1, -0.05], [0.14, 0.2], [0.25, 0.4], [0.55, 0.6], [0.6, 0.62], [0.001, 0.4]], 24), m('#c89c4a', { metal: 0.95, rough: 0.3, side: 1 }), [0, 0, 0], [PI / 2, 0, 0]);
    add(horn, G.cyl(0.5, 0.5, 0.02, 24), glowM('#0a1418'), [0, 0, 0.4], [PI / 2, 0, 0]);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; add(horn, G.cone(0.03, 0.18, 4), m('#e8e4d4'), [Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.5], [Math.sin(a) * 1.4 + PI / 2, 0, -Math.cos(a) * 1.4]); }
    [-1, 1].forEach(sd => add(body, G.tube([[sd * 0.44, 0.5, 0], [sd * 0.7, 0.3, 0.1], [sd * 0.75, -0.5, 0.2], [sd * 0.9, -1.1, 0.3]], 0.05, 16, 6), iron));
    return { body, legs, neck, horn, liq };
  },
  pose(s, an, p) {
    s.legs.forEach((L, i) => { L.root.rotation.x = -0.5; L.knee.rotation.x = 0.6; });
    let y = 1.15; s.neck.rotation.set(0, 0, 0); s.liq.scale.set(1, 1, 1);
    if (an === 'stance') { y += wave(p) * 0.02; s.liq.scale.y = 1 + wave(p) * 0.06; s.neck.rotation.x = wave(p) * 0.05; }
    if (an === 'run') s.legs.forEach((L, i) => { L.root.rotation.x = -0.5 + wave(p, 1, i / 3) * 0.35; L.knee.rotation.x = 0.6 + Math.max(0, wave(p, 1, i / 3 + 0.2)) * 0.4; });
    if (an === 'swing') { const k = strike(p); s.neck.rotation.x = k * 0.7; s.horn.rotation.x = k * 0.3; }
    if (an === 'cast') { s.liq.scale.y = 1 + p * 0.4; s.neck.rotation.x = -p * 0.5; s.horn.scale.setScalar(1 + p * 0.25); } else s.horn.scale.setScalar(1);
    s.body.position.y = y;
  }
};

/* The Shaft Warden: a hulking miner-knight in shaft plate, a huge lamp in its helmet, a pick-hammer in both hands */
DEF.a11_warden = {
  h: 112, R: 2.2, cy: 1.2,
  build(r) {
    const plate = M.iron(), rust = M.rust(), leather = M.cloth('#3a2a20'), brass = M.brass();
    const s = biped(r, {
      hip: 1.0, shW: 0.68, shY: 1.0, ua: 0.5, fa: 0.5, lean: 0.12, armOut: 0.2, legW: 0.3,
      pelvis: h => { add(h, G.cyl(0.42, 0.5, 0.35, 8), leather); for (let i = 0; i < 5; i++) add(h, G.box(0.22, 0.4, 0.04), plate, [Math.sin(i * 0.6 - 1.2) * 0.45, -0.2, Math.cos(i * 0.6 - 1.2) * 0.45], [0.15, i * 0.6 - 1.2, 0]); },
      torso: t => { add(t, lump(G.box(1.0, 0.95, 0.7, 3), 0.03, 2, 60), rust, [0, 0.6, 0]); add(t, G.box(0.85, 0.6, 0.1), plate, [0, 0.7, 0.38]);
        for (let i = 0; i < 4; i++) add(t, G.sph(0.03, 6, 4), brass, [-0.3 + i * 0.2, 0.95, 0.44]);
        [-1, 1].forEach(sd => add(t, G.sph(0.32, 14, 10, 0), plate, [sd * 0.62, 1.0, 0], [0, 0, 0], [1, 0.75, 1]));
        add(t, G.box(0.5, 0.45, 0.25), leather, [0, 0.7, -0.45]); add(t, G.cyl(0.12, 0.12, 0.5, 10), brass, [0, 0.72, -0.6], [0, 0, PI / 2]); },
      neck: [0, 1.25, 0.1],
      head: h => { add(h, G.sph(0.3, 16, 12), plate, [0, 0.12, 0], [0, 0, 0], [1, 0.95, 1.05]); add(h, G.box(0.5, 0.06, 0.06), m('#0a0a0a'), [0, 0.08, 0.28]);
        add(h, G.cyl(0.13, 0.15, 0.15, 12), brass, [0, 0.32, 0.18], [PI / 2 - 0.3, 0, 0]); add(h, G.cyl(0.12, 0.12, 0.02, 12), glowM('#fff4c8'), [0, 0.35, 0.27], [PI / 2 - 0.3, 0, 0]); halo(h, [0, 0.36, 0.32], 1.2, '#ffe8a0', 0.7);
        eyes(h, [[0.08, 0.08, 0.3], [-0.08, 0.08, 0.3]], 0.025, '#ffd070'); },
      arm: (a, sd) => { add(a.sh, G.cap(0.15, 0.35, 8), leather, [0, -0.25, 0]); add(a.el, G.cyl(0.17, 0.2, 0.42, 8), plate, [0, -0.22, 0]); add(a.hand, G.box(0.22, 0.2, 0.22), plate, [0, -0.05, 0]);
        if (sd > 0) { const w = grp(a.hand, [0, -0.08, 0]); add(w, G.cyl(0.04, 0.04, 1.4, 8), M.wood(), [0, 0, 0.35], [PI / 2, 0, 0]); add(w, G.box(0.18, 0.25, 0.22), plate, [0, 0, 1.05]); add(w, G.cone(0.08, 0.5, 4), plate, [0, 0.35, 1.05]); add(w, G.box(0.14, 0.2, 0.1), plate, [0, -0.2, 1.05]); } },
      leg: (L, sd) => { add(L.root, G.cyl(0.2, 0.17, 0.48, 8), leather, [0, -0.24, 0]); add(L.knee, G.cyl(0.18, 0.2, 0.45, 8), plate, [0, -0.22, 0]); add(L.knee, G.sph(0.14, 8, 6), plate, [0, 0, 0.08]); add(L.foot, G.box(0.28, 0.14, 0.42), plate, [0, -0.02, 0.06]); },
    });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); }
};

/* The Gilded Guard: a gold-plated wall of a soldier, tower shield, and a heavy weight swung on a chain */
DEF.a11_gilded = {
  h: 108, R: 2.1, cy: 1.15,
  build(r) {
    const gold = M.gold(), dark = M.dark(), cloth = M.cloth('#5a1a1a'), iron = M.iron();
    const s = biped(r, {
      hip: 0.95, shW: 0.52, shY: 1.0, ua: 0.45, fa: 0.45, lean: 0.06, armOut: 0.2,
      pelvis: h => { add(h, G.cyl(0.32, 0.4, 0.3, 10), gold); add(h, G.box(0.35, 0.55, 0.05), cloth, [0, -0.35, 0.3]); },
      torso: t => { add(t, G.lathe([[0.3, 0], [0.38, 0.4], [0.48, 0.85], [0.3, 1.05], [0.001, 1.08]], 16), gold); add(t, G.box(0.06, 0.6, 0.06), dark, [0, 0.55, 0.45]);
        [-1, 1].forEach(sd => { add(t, G.sph(0.24, 12, 10), gold, [sd * 0.5, 0.95, 0], [0, 0, 0], [1.2, 0.7, 1]); for (let i = 0; i < 3; i++) add(t, G.cone(0.04, 0.18, 4), gold, [sd * (0.5 + i * 0.08), 1.12, -0.05 + i * 0.05]); });
        add(t, G.box(0.9, 1.0, 0.05), cloth, [0, 0.5, -0.38], [0.15, 0, 0]); },
      neck: [0, 1.15, 0.03],
      head: h => { add(h, G.lathe([[0.001, 0.55], [0.12, 0.5], [0.24, 0.32], [0.24, 0.0], [0.2, -0.05]], 16), gold); add(h, G.box(0.36, 0.04, 0.05), m('#080808'), [0, 0.2, 0.22]); add(h, G.box(0.04, 0.25, 0.05), m('#080808'), [0, 0.1, 0.23]);
        add(h, G.box(0.04, 0.22, 0.4), cloth, [0, 0.62, -0.05]); eyes(h, [[0.07, 0.2, 0.22], [-0.07, 0.2, 0.22]], 0.02, '#ffe8a0'); },
      arm: (a, sd) => { add(a.sh, G.cap(0.12, 0.3, 8), gold, [0, -0.22, 0]); add(a.el, G.cap(0.11, 0.3, 8), gold, [0, -0.22, 0]); add(a.hand, G.sph(0.12, 8, 6), gold);
        if (sd < 0) { add(a.hand, G.box(0.9, 1.3, 0.08), gold, [-0.08, 0.15, 0.25], [0, 0.4, 0]); add(a.hand, G.cyl(0.22, 0.22, 0.04, 20), dark, [-0.1, 0.25, 0.32], [PI / 2, 0, 0.4]); add(a.hand, G.cyl(0.14, 0.14, 0.05, 6), gold, [-0.1, 0.25, 0.34], [PI / 2, 0, 0.4]); }
        else { a.hand.userData.flail = grp(a.hand, [0, -0.1, 0]); } },
      leg: (L, sd) => { add(L.root, G.cap(0.14, 0.33, 8), dark, [0, -0.24, 0]); add(L.knee, G.cyl(0.14, 0.17, 0.45, 10), gold, [0, -0.22, 0]); add(L.foot, G.box(0.22, 0.12, 0.36), gold, [0, -0.02, 0.06]); },
    });
    s.wpn = 'right'; s.iron = iron; s.gold = gold; return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const f = s.arms[1].hand.userData.flail, k = an === 'swing' ? strike(p) : 0;
    rebuild(f, g => { const sw = an === 'stance' ? wave(p) * 0.2 : an === 'run' ? 0.8 : an === 'swing' ? -k * 2.2 : an === 'cast' ? p * 3 : 0; const L = 0.9;
      const pts = [[0, 0, 0], [0, -L * 0.5, Math.sin(sw) * L * 0.3], [0, -L * Math.cos(sw), Math.sin(sw) * L]]; chain(g, pts, 0.08, s.iron);
      add(g, G.lathe([[0.001, -0.18], [0.18, -0.16], [0.2, 0.06], [0.1, 0.16], [0.001, 0.18]], 14), s.gold, pts[2]); });
  }
};

/* The Harbour Chain: Calder's great harbour chain come alive, an anchor for a head, links as big as doors */
DEF.a11_harbour = {
  h: 62, R: 2.4, cy: 0.9,
  build(r) {
    const iron = M.rust(), dark = M.dark(), weed = m('#2a4a30', { rough: 0.8 });
    const body = grp(r), head = grp(r);
    const an = grp(head); add(an, G.cyl(0.07, 0.07, 1.0, 8), dark, [0, 0, 0.4], [PI / 2, 0, 0]); add(an, G.tor(0.45, 0.07, 8, 24, PI), dark, [0, 0, 0.85], [0, 0, PI]);
    [-1, 1].forEach(sd => add(an, G.cone(0.12, 0.3, 4), dark, [sd * 0.45, -0.05, 0.75], [0, 0, sd * 2.4]));
    add(an, G.box(0.6, 0.08, 0.08), dark, [0, 0, 0.12]); add(an, G.tor(0.12, 0.04, 6, 12), dark, [0, 0, -0.08], [0, PI / 2, 0]);
    eyes(an, [[0.12, 0.08, 0.15], [-0.12, 0.08, 0.15]], 0.05, '#c0d0e0'); halo(an, [0, 0.1, 0.2], 0.8, '#b0c8e0', 0.4);
    for (let i = 0; i < 5; i++) add(an, G.tube([[Math.sin(i) * 0.3, 0, 0.5 + i * 0.08], [Math.sin(i) * 0.35, -0.25, 0.55 + i * 0.08], [Math.sin(i) * 0.3, -0.45, 0.6]], 0.015, 8, 4), weed);
    return { body, head, iron, weed };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, up = an === 'cast' ? p * 0.5 : 0;
    const pts = []; for (let j = 0; j <= 12; j++) { const f = j / 12; pts.push([Math.sin(f * 6 - p * TAU * sp) * 0.45 * (1 - f * 0.6), 0.2 + f * f * (1.2 + up + Math.max(0, -k) * 0.6) - Math.max(0, k) * f * f * 0.6, -1.9 + f * 2.4 + Math.max(0, k) * f * 0.7]); }
    rebuild(s.body, g => chain(g, pts, 0.28, s.iron));
    const cu = curve(pts); s.head.position.copy(cu.getPointAt(1)); s.head.quaternion.setFromUnitVectors(V3(0, 0, 1), cu.getTangentAt(1));
  }
};

/* The Hunter: a bat-winged drake in an iron harness, a leash-chain hanging from its collar, eyes like coals */
DEF.a11_hunter = {
  h: 104, R: 2.4, cy: 1.1,
  build(r) {
    const hide = m('#6a3a32', { kind: 'scale', rough: 0.5, seed: 61 }), mem = m('#4a2a2a', { op: 0.9, side: 1, rough: 0.6 }), iron = M.iron(), bone = m('#d8ccb0');
    const body = grp(r, [0, 0.95, 0]);
    add(body, lump(G.cap(0.33, 0.8, 12), 0.03, 3, 62), hide, [0, 0, 0], [PI / 2 - 0.2, 0, 0]);
    add(body, G.tor(0.36, 0.04, 6, 16), iron, [0, 0.05, 0.2]); add(body, G.box(0.5, 0.05, 0.6), iron, [0, 0.32, 0]);
    const neck = grp(body, [0, 0.25, 0.5]); add(neck, G.tube([[0, 0, 0], [0, 0.25, 0.15], [0, 0.4, 0.35]], 0.14, 12, 8, f => 1 - f * 0.3), hide);
    add(neck, G.tor(0.15, 0.04, 6, 14), iron, [0, 0.2, 0.12], [1.0, 0, 0]);
    chain(neck, [[0, 0.12, 0.25], [0.15, -0.3, 0.45], [0.2, -0.8, 0.3]], 0.07, iron);
    const head = grp(neck, [0, 0.42, 0.4]); add(head, lump(G.cone(0.17, 0.55, 8), 0.02, 4, 63), hide, [0, 0, 0.2], [PI / 2, 0, 0]);
    const jaw = grp(head, [0, -0.07, 0]); add(jaw, G.cone(0.1, 0.45, 6), hide, [0, -0.03, 0.18], [PI / 2, 0, 0], [1, 0.5, 1]);
    [-1, 1].forEach(sd => add(head, G.cone(0.04, 0.35, 5), bone, [sd * 0.1, 0.12, -0.1], [-1.2, 0, sd * 0.2]));
    eyes(head, [[0.1, 0.06, 0.12], [-0.1, 0.06, 0.12]], 0.035, '#ff6a20');
    const wings = [-1, 1].map(sd => { const w = grp(body, [sd * 0.25, 0.25, 0.15]); const arm = grp(w); add(arm, G.cyl(0.035, 0.03, 0.9, 6), hide, [sd * 0.45, 0.1, 0], [0, 0, sd * -1.3]);
      const tip = grp(arm, [sd * 0.88, 0.3, 0]); for (let i = 0; i < 3; i++) add(tip, G.cyl(0.02, 0.01, 0.9 - i * 0.15, 4), bone, [sd * (0.25 + i * 0.05), -0.35 - i * 0.05, -0.1 - i * 0.12], [0.2 + i * 0.3, 0, sd * (0.6 - i * 0.3)]);
      add(w, G.ext([[0, 0], [sd * 0.9, 0.38], [sd * 1.4, -0.1], [sd * 1.2, -0.6], [sd * 0.8, -0.45], [sd * 0.4, -0.4]], 0.01, 0), mem, [0, 0, -0.05], [PI / 2 - 0.2, 0, 0]);
      return w; });
    const legs = [[0.2, 0.3], [-0.2, 0.3], [0.22, -0.35], [-0.22, -0.35]].map(([x, z]) => limb(body, [x, -0.15, z], 0.4, 0.4, 0.08, 0.06, hide, G.cone(0.08, 0.15, 4)));
    const tail = grp(body, [0, -0.05, -0.5]); add(tail, G.tube([[0, 0, 0], [0, -0.15, -0.4], [0.2, -0.35, -0.8], [0.35, -0.5, -1.0]], 0.1, 16, 6, f => 1 - f * 0.85), hide);
    return { body, neck, head, jaw, wings, legs, tail };
  },
  pose(s, an, p) {
    quadPose(s.legs, an, p); let y = 0.95, flap = 0.3, pitch = 0;
    if (an === 'stance') { flap = 0.2 + wave(p) * 0.15; y += wave(p) * 0.02; s.jaw.rotation.x = 0.1; }
    if (an === 'run') { flap = wave(p, 2) * 0.8; y += 0.25 + wave(p, 2) * 0.1; pitch = 0.2; s.legs.forEach(L => { L.root.rotation.x = -0.9; L.knee.rotation.x = 1.2; }); }
    if (an === 'swing') { const k = strike(p); pitch = Math.max(0, k) * 0.3; s.neck.rotation.x = k * 0.6; s.jaw.rotation.x = k < 0 ? -k : 0.1; flap = -k * 0.6; } else s.neck.rotation.x = 0;
    if (an === 'cast') { flap = 0.8 * p; s.neck.rotation.x = -p * 0.5; s.jaw.rotation.x = p * 0.7; pitch = -p * 0.2; }
    s.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * flap); s.body.position.y = y; s.body.rotation.x = pitch; s.tail.rotation.y = wave(p) * 0.3;
  }
};

/* ================= Act XII · Home Fires ================= */
/* Grell's Lamp: a brand-new street lamp gone wrong, bent like a heron, its glass head blazing, cable arms, pipe roots */
DEF.a12_newlamp = {
  h: 118, R: 2.2, cy: 1.35,
  build(r) {
    const iron = m('#2a3a34', { kind: 'metal', metal: 0.7, rough: 0.4 }), brass = M.brass(), glass = m('#fff8e0', { glow: '#ffd890', gi: 2, op: 0.7 }), cable = m('#1a1a1a', { rough: 0.6 });
    const g = grp(r);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(g, G.tube([[0, 0.25, 0], [Math.cos(a) * 0.4, 0.1, Math.sin(a) * 0.4], [Math.cos(a) * 0.75, 0.02, Math.sin(a) * 0.75]], 0.05, 10, 6, f => 1 - f * 0.4), iron); }
    add(g, G.cyl(0.3, 0.38, 0.35, 8), iron, [0, 0.18, 0]); add(g, G.tor(0.3, 0.04, 6, 8), brass, [0, 0.36, 0], [PI / 2, 0, 0]);
    const post = grp(g, [0, 0.35, 0]); add(post, G.cyl(0.08, 0.11, 1.3, 10), iron, [0, 0.65, 0]); for (let i = 0; i < 3; i++) add(post, G.tor(0.11, 0.025, 6, 12), brass, [0, 0.3 + i * 0.4, 0], [PI / 2, 0, 0]);
    const neck = grp(post, [0, 1.3, 0]); add(neck, G.tube([[0, 0, 0], [0, 0.35, 0.1], [0, 0.45, 0.45]], 0.07, 14, 8), iron);
    const head = grp(neck, [0, 0.42, 0.5]); add(head, G.cyl(0.18, 0.28, 0.4, 6, 1, true), glass, [0, -0.15, 0]); add(head, G.sph(0.12, 10, 8), glowM('#fffbe8'), [0, -0.15, 0]);
    for (let i = 0; i < 6; i++) add(head, G.box(0.025, 0.42, 0.025), iron, [Math.cos(i * PI / 3) * 0.23, -0.15, Math.sin(i * PI / 3) * 0.23]);
    add(head, G.cone(0.34, 0.22, 6), iron, [0, 0.12, 0]); add(head, G.cone(0.05, 0.2, 6), brass, [0, 0.3, 0]); halo(head, [0, -0.15, 0], 2.4, '#ffd080', 0.5);
    const arms = [-1, 1].map(sd => { const a = grp(post, [sd * 0.09, 1.0, 0]); a.userData.sd = sd; return a; });
    return { g, post, neck, head, arms, cable, brass };
  },
  pose(s, an, p) {
    let bend = 0.15; s.neck.rotation.x = 0;
    if (an === 'stance') { bend += wave(p) * 0.04; s.head.rotation.z = wave(p) * 0.1; }
    if (an === 'run') { bend = 0.35; s.g.position.y = Math.abs(wave(p, 2)) * 0.12; s.g.rotation.z = wave(p) * 0.08; } else { s.g.position.y = 0; s.g.rotation.z = 0; }
    if (an === 'swing') { const k = strike(p); bend = 0.15 + k * 0.6; s.neck.rotation.x = k * 0.7; }
    if (an === 'cast') { s.head.scale.setScalar(1 + p * 0.35); bend = -p * 0.15; } else s.head.scale.setScalar(1);
    s.post.rotation.x = bend;
    s.arms.forEach(a => rebuild(a, g => { const sd = a.userData.sd, k = an === 'swing' ? strike(p) : 0, lift = an === 'cast' ? p : 0, sw = wave(p, an === 'run' ? 2 : 1, sd * 0.25) * 0.15;
      const pts = [[0, 0, 0], [sd * 0.45, 0.05 + lift * 0.4, 0.1 + sw], [sd * 0.7, -0.35 + lift * 0.9 - Math.max(0, -k) * -0.4, 0.3 + sw + Math.max(0, k) * 0.6], [sd * 0.65, -0.8 + lift * 1.3, 0.35 + Math.max(0, k) * 0.9]];
      add(g, G.tube(pts, 0.03, 16, 5), s.cable); [-1, 1].forEach(q => add(g, G.cone(0.025, 0.12, 4), s.brass, [pts[3][0] + q * 0.03, pts[3][1] - 0.05, pts[3][2]], [PI, 0, q * 0.4])); add(g, G.sph(0.04, 6, 5), glowM('#80d0ff'), pts[3]); }));
  }
};

/* The Market Seam: a crab knitted from a market — crates for a shell, an awning for a back, seam-light in every gap */
DEF.a12_seam = {
  h: 92, R: 2.1, cy: 0.8,
  build(r) {
    const wood = M.wood('#7a5434'), awn = [M.cloth('#c84a3a'), M.cloth('#f0e8d8')], seam = glowM('#8fe9ff'), stone = M.stone('#6a6670', 70);
    const body = grp(r, [0, 0.75, 0]);
    for (let i = 0; i < 5; i++) add(body, G.box(0.4, 0.32, 0.4), wood, [((i * 3) % 5 - 2) * 0.22, (i % 2) * 0.2, (i % 3 - 1) * 0.3], [0, i * 0.6, 0.1 * i]);
    for (let i = 0; i < 6; i++) add(body, G.box(0.2, 0.02, 1.0), awn[i % 2], [-0.5 + i * 0.2, 0.48 + Math.sin(i / 5 * PI) * 0.15, -0.05], [0.15, 0, 0]);
    for (let i = 0; i < 8; i++) add(body, G.box(0.02, 0.25, 0.3), seam, [Math.sin(i * 1.7) * 0.45, 0.1 + (i % 3) * 0.08, Math.cos(i * 2.1) * 0.3], [0, i, 0]);
    halo(body, [0, 0.2, 0], 1.8, '#7fe0ff', 0.3);
    for (let i = 0; i < 6; i++) add(body, G.sph(0.06, 8, 6), m(['#d84a3a', '#e8a030', '#6a9a3a'][i % 3]), [Math.sin(i) * 0.35, 0.36, Math.cos(i * 1.3) * 0.25]);
    eyes(body, [[0.15, 0.25, 0.48], [-0.15, 0.25, 0.48]], 0.05, '#c8f8ff');
    const claws = [-1, 1].map(sd => { const c = grp(body, [sd * 0.5, 0.1, 0.35]); add(c, G.box(0.1, 0.1, 0.5), wood, [sd * 0.1, 0, 0.25], [0, sd * 0.4, 0]);
      const top = grp(c, [sd * 0.2, 0, 0.5]); add(top, lump(G.box(0.25, 0.12, 0.38), 0.02, 4, 71), stone, [0, 0.06, 0.15]); const bot = grp(c, [sd * 0.2, 0, 0.5]); add(bot, lump(G.box(0.22, 0.1, 0.32), 0.02, 4, 72), stone, [0, -0.06, 0.13]); add(c, G.box(0.02, 0.12, 0.2), seam, [sd * 0.2, 0, 0.6]); return { c, top, bot }; });
    const legs = []; for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = 0.2 - Math.floor(i / 2) * 0.25; const L = limb(body, [sd * 0.4, -0.1, z], 0.4, 0.5, 0.04, 0.03, wood, G.cone(0.04, 0.1, 4)); L.root.rotation.z = sd * -1.0; L.knee.rotation.z = sd * 1.6; legs.push(L); }
    return { body, claws, legs };
  },
  pose(s, an, p) {
    let y = 0.75; s.legs.forEach((L, i) => { L.root.rotation.y = an === 'run' ? wave(p, 2, i * 0.33) * 0.4 : 0; });
    s.claws.forEach(c => { c.c.rotation.x = 0; c.top.rotation.x = -0.15; c.bot.rotation.x = 0.15; });
    if (an === 'stance') { y += wave(p) * 0.03; s.claws.forEach((c, i) => c.c.rotation.x = wave(p, 1, i * 0.5) * 0.15); }
    if (an === 'run') { y += Math.abs(wave(p, 4)) * 0.03; s.body.rotation.y = wave(p, 2) * 0.05; } else s.body.rotation.y = 0;
    if (an === 'swing') { const k = strike(p); s.claws.forEach(c => { c.c.rotation.x = -k * 0.9; const o = k < 0 ? -k : Math.max(0, 0.3 - k); c.top.rotation.x = -0.15 - o; c.bot.rotation.x = 0.15 + o; }); }
    if (an === 'cast') { y += p * 0.15; s.claws.forEach((c, i) => { c.c.rotation.x = -p * 1.2; c.c.rotation.z = (i ? -1 : 1) * p * 0.4; }); } else s.claws.forEach(c => c.c.rotation.z = 0);
    s.body.position.y = y;
  }
};

/* The Chain Layer: an armoured beetle-machine, a drill for a nose and a spool of chain on its back */
DEF.a12_layer = {
  h: 88, R: 2.1, cy: 0.7,
  build(r) {
    const shell = m('#3a3e48', { kind: 'metal', metal: 0.8, rough: 0.35, seed: 73 }), brass = M.brass(), iron = M.iron(), rust = M.rust();
    const body = grp(r, [0, 0.6, 0]);
    add(body, G.sph(0.6, 24, 16), shell, [0, 0.1, -0.1], [0, 0, 0], [0.9, 0.55, 1.3]); add(body, G.box(0.04, 0.32, 1.4), brass, [0, 0.28, -0.1]);
    for (let i = 0; i < 4; i++) add(body, G.tor(0.52 - Math.abs(i - 1.5) * 0.06, 0.02, 4, 24, PI), brass, [0, 0.0, -0.5 + i * 0.3], [0, PI / 2, 0], [1, 0.65, 1]);
    const spool = grp(body, [0, 0.5, -0.25]); add(spool, G.cyl(0.25, 0.25, 0.5, 16), rust, [0, 0, 0], [0, 0, PI / 2]); [-1, 1].forEach(sd => add(spool, G.cyl(0.35, 0.35, 0.04, 16), iron, [sd * 0.27, 0, 0], [0, 0, PI / 2]));
    for (let i = 0; i < 6; i++) add(spool, G.tor(0.26, 0.04, 6, 20), iron, [-0.2 + i * 0.08, 0, 0], [0, PI / 2, 0]);
    chain(body, [[0, 0.3, -0.45], [0, -0.1, -0.8], [0.1, -0.45, -1.1]], 0.08, iron);
    const drill = grp(body, [0, 0.0, 0.7]); add(drill, G.cone(0.22, 0.75, 16), m('#a8acb8', { metal: 0.9, rough: 0.25 }), [0, 0, 0.38], [PI / 2, 0, 0]);
    for (let i = 0; i < 4; i++) add(drill, G.tor(0.18 - i * 0.04, 0.02, 4, 16), iron, [0, 0, 0.12 + i * 0.15], [0, 0, i]);
    eyes(body, [[0.25, 0.18, 0.55], [-0.25, 0.18, 0.55]], 0.05, '#ffb040');
    const legs = []; for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = 0.35 - Math.floor(i / 2) * 0.35; const L = limb(body, [sd * 0.45, -0.05, z], 0.35, 0.45, 0.04, 0.035, shell, G.cone(0.04, 0.1, 4)); L.root.rotation.z = sd * -1.1; L.knee.rotation.z = sd * 1.7; legs.push(L); }
    return { body, drill, spool, legs };
  },
  pose(s, an, p) {
    s.drill.rotation.z = p * TAU * (an === 'swing' || an === 'cast' ? 3 : 1); s.spool.rotation.x = p * TAU * 0.25;
    s.legs.forEach((L, i) => L.root.rotation.y = an === 'run' ? wave(p, 2, i * 0.33) * 0.4 : an === 'stance' ? wave(p, 1, i * 0.2) * 0.05 : 0);
    let y = 0.6, pitch = 0;
    if (an === 'swing') { const k = strike(p); pitch = k * 0.3; s.body.position.z = Math.max(0, k) * 0.4; } else s.body.position.z = 0;
    if (an === 'cast') { pitch = -p * 0.35; y += p * 0.1; }
    s.body.position.y = y + (an === 'run' ? Math.abs(wave(p, 4)) * 0.02 : 0); s.body.rotation.x = pitch;
  }
};

/* The Ram: the flagship's bronze ram-nose torn off with a chunk of hull, walking on its own broken oars */
DEF.a12_ram = {
  h: 100, R: 2.4, cy: 0.9,
  build(r) {
    const bronze = m('#8a6a3a', { kind: 'metal', metal: 0.9, rough: 0.35, seed: 75 }), wood = M.wood('#8a6440'), tar = m('#1a1612', { rough: 0.7 }), gold = M.gold();
    const body = grp(r, [0, 0.95, 0]);
    add(body, G.lathe([[0.001, -1.0], [0.45, -0.85], [0.6, -0.3], [0.58, 0.3], [0.4, 0.75], [0.001, 0.9]], 16), wood, [0, 0, 0], [PI / 2, 0, 0], [1, 1, 0.7]);
    for (let i = 0; i < 5; i++) add(body, G.box(1.18, 0.03, 0.03), tar, [0, -0.15 + i * 0.1, -0.6 + i * 0.15]);
    add(body, G.box(1.0, 0.06, 1.4), wood, [0, 0.42, -0.25]);
    for (let i = 0; i < 5; i++) add(body, G.box(0.1, 0.25 + (i % 2) * 0.2, 0.06), wood, [-0.4 + i * 0.2, 0.55, -0.95], [0.3, 0, (i - 2) * 0.2]);
    const ram = grp(body, [0, -0.05, 0.85]); add(ram, G.cone(0.35, 1.0, 4), bronze, [0, 0, 0.45], [PI / 2, PI / 4, 0], [1, 1, 0.65]);
    for (let i = 0; i < 3; i++) add(ram, G.box(0.06, 0.4 - i * 0.08, 0.6 - i * 0.1), bronze, [0, 0, 0.3 + i * 0.25], [0, 0, 0]);
    add(ram, G.tor(0.4, 0.05, 6, 20), gold, [0, 0, 0]);
    eyes(ram, [[0.18, 0.12, 0.25], [-0.18, 0.12, 0.25]], 0.05, '#ff8030'); halo(ram, [0, 0.12, 0.3], 0.9, '#ff7030', 0.4);
    const oars = []; for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = 0.45 - Math.floor(i / 2) * 0.45, o = grp(body, [sd * 0.55, 0.0, z]); add(o, G.cyl(0.035, 0.035, 1.3, 6), wood, [sd * 0.3, -0.5, 0], [0, 0, sd * 0.5]); add(o, G.box(0.04, 0.35, 0.15), wood, [sd * 0.6, -1.05, 0], [0, 0, sd * 0.5]); oars.push({ o, sd, i }); }
    add(body, G.cyl(0.06, 0.07, 1.2, 8), wood, [0, 0.95, -0.4], [-0.3, 0, 0.2]); add(body, G.ext([[0, 0], [0.5, -0.3], [0.45, -0.75], [0, -0.7]], 0.01, 0), m('#b8a888', { kind: 'cloth', side: 1 }), [0.05, 1.45, -0.5], [0, PI / 2 - 0.2, 0.2]);
    return { body, ram, oars };
  },
  pose(s, an, p) {
    let y = 0.95, pitch = 0; s.oars.forEach(o => { o.o.rotation.set(0, 0, 0); });
    if (an === 'stance') { y += wave(p) * 0.03; pitch = wave(p) * 0.03; }
    if (an === 'run') { s.oars.forEach(o => { o.o.rotation.x = wave(p, 1, (Math.floor(o.i / 2) % 2) * 0.5) * 0.55; o.o.rotation.z = Math.max(0, wave(p, 1, 0.25 + (Math.floor(o.i / 2) % 2) * 0.5)) * o.sd * 0.25; }); y += Math.abs(wave(p, 2)) * 0.06; pitch = 0.08; }
    if (an === 'swing') { const k = strike(p); pitch = k * 0.3; s.body.position.z = Math.max(0, k) * 0.5 - Math.max(0, -k) * 0.2; } else s.body.position.z = 0;
    if (an === 'cast') { pitch = -p * 0.3; y += p * 0.15; s.oars.forEach(o => o.o.rotation.z = o.sd * -p * 0.4); }
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* ================= Act XIII · The Siege ================= */
/* Taker Prime: a walking brass birdcage with a whirlpool of stolen light inside, grabbing claws on long arms */
DEF.a13_taker = {
  h: 112, R: 2.2, cy: 1.3,
  build(r) {
    const brass = M.brass(), dark = M.dark(), lightM = glowM('#b8f4ff', 0.8);
    const g = grp(r, [0, 0.9, 0]);
    add(g, G.cyl(0.6, 0.5, 0.15, 16), brass, [0, 0, 0]); add(g, G.cyl(0.62, 0.62, 0.05, 16), dark, [0, 1.3, 0]);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; add(g, G.tube([[Math.cos(a) * 0.55, 0.05, Math.sin(a) * 0.55], [Math.cos(a) * 0.62, 0.7, Math.sin(a) * 0.62], [Math.cos(a) * 0.35, 1.45, Math.sin(a) * 0.35], [0, 1.6, 0]], 0.018, 16, 4), brass); }
    add(g, G.tor(0.6, 0.03, 6, 32), brass, [0, 0.65, 0], [PI / 2, 0, 0]); add(g, G.tor(0.1, 0.03, 6, 12), brass, [0, 1.68, 0]);
    const vort = grp(g, [0, 0.65, 0]); for (let i = 0; i < 4; i++) add(vort, G.tor(0.15 + i * 0.09, 0.025, 6, 24, PI * 1.4), lightM, [0, -0.25 + i * 0.15, 0], [PI / 2, 0, i * 1.3]);
    add(vort, G.sph(0.12, 12, 10), glowM('#ffffff')); halo(vort, [0, 0, 0], 2.0, '#8ae6ff', 0.45);
    const legs = []; for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; const L = limb(g, [Math.cos(a) * 0.4, -0.02, Math.sin(a) * 0.4], 0.5, 0.5, 0.05, 0.04, dark, G.cone(0.06, 0.15, 4)); L.root.rotation.order = 'YXZ'; L.root.rotation.y = -a + PI / 2; L.root.rotation.x = -0.6; L.knee.rotation.x = 0.9; legs.push(L); }
    const arms = [-1, 1].map(sd => { const sh = grp(g, [sd * 0.62, 0.9, 0.1]); add(sh, G.sph(0.08, 8, 6), brass); add(sh, G.cyl(0.035, 0.03, 0.7, 6), dark, [0, -0.35, 0]);
      const el = grp(sh, [0, -0.7, 0]); add(el, G.cyl(0.03, 0.03, 0.6, 6), dark, [0, -0.3, 0]); const cl = grp(el, [0, -0.6, 0]);
      for (let k = 0; k < 3; k++) add(cl, G.tor(0.12, 0.018, 4, 10, PI * 0.8), brass, [0, -0.08, 0], [0, k * TAU / 3, PI / 2]); return { sh, el, cl, sd }; });
    return { g, vort, legs, arms };
  },
  pose(s, an, p) {
    s.vort.rotation.y = p * TAU * (an === 'cast' ? 2 : 1); s.legs.forEach(L => { L.root.rotation.x = -0.6; L.knee.rotation.x = 0.9; });
    s.arms.forEach(A => { A.sh.rotation.set(0.3, 0, A.sd * 0.5); A.el.rotation.set(-0.6, 0, 0); A.cl.scale.setScalar(1); });
    if (an === 'stance') s.g.position.y = 0.9 + wave(p) * 0.03;
    if (an === 'run') { s.legs.forEach((L, i) => { L.root.rotation.x = -0.6 + wave(p, 1, i * 0.25 + (i % 2) * 0.5) * 0.35; }); s.g.position.y = 0.9 + Math.abs(wave(p, 2)) * 0.05; }
    if (an === 'swing') { const k = strike(p); s.arms.forEach(A => { A.sh.rotation.x = -1.6 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k)) + 0.3; A.el.rotation.x = -0.3; A.cl.scale.setScalar(k > 0.5 ? 0.7 : 1.2); }); }
    if (an === 'cast') { s.arms.forEach(A => { A.sh.rotation.z = A.sd * (0.5 + p * 1.0); A.sh.rotation.x = -p * 0.8; }); s.vort.scale.setScalar(1 + p * 0.4); } else s.vort.scale.setScalar(1);
  }
};

/* The Siege Tower: thirty feet of wood and brass plate on wheels, its drawbridge a jaw, a lit brazier inside */
DEF.a13_tower = {
  h: 124, R: 2.3, cy: 1.4,
  build(r) {
    const wood = M.wood('#8a6440'), plate = M.brass(), iron = M.iron(), hide = M.cloth('#6a5040');
    const g = grp(r);
    [-1, 1].forEach(sd => [-1, 1].forEach(fz => add(g, G.cyl(0.28, 0.28, 0.12, 12), wood, [sd * 0.62, 0.28, fz * 0.5], [0, 0, PI / 2])));
    const body = grp(g, [0, 0.35, 0]);
    add(body, G.box(1.1, 0.12, 1.2), wood, [0, 0.05, 0]);
    for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) add(body, G.box(0.1, 2.4, 0.1), wood, [x * 0.9, 1.25, z * 0.9], [z * 0.05, 0, -x * 0.08]);
    for (let i = 0; i < 4; i++) { const y = 0.4 + i * 0.6, w = 1.0 - i * 0.08; add(body, G.box(w, 0.5, 0.04), hide, [0, y, -0.45 + i * 0.02]); [-1, 1].forEach(sd => add(body, G.box(0.04, 0.5, w), hide, [sd * (w / 2), y, 0])); add(body, G.box(w + 0.05, 0.06, w + 0.05), wood, [0, y + 0.27, 0]); }
    for (let i = 0; i < 6; i++) add(body, G.box(0.28, 0.3, 0.03), plate, [-0.3 + (i % 3) * 0.3, 0.6 + Math.floor(i / 3) * 1.1, 0.47]);
    add(body, G.box(1.0, 0.25, 1.0), wood, [0, 2.6, 0]); for (let i = 0; i < 4; i++) add(body, G.box(0.18, 0.2, 0.08), wood, [-0.36 + i * 0.24, 2.8, 0.46]);
    const fire = grp(body, [0, 2.0, 0.3]); add(fire, G.cone(0.15, 0.35, 6), glowM('#ff9030', 0.9)); halo(fire, [0, 0.05, 0.1], 1.3, '#ff7020', 0.6);
    const jaw = grp(body, [0, 1.55, 0.5]); add(jaw, G.box(0.75, 0.9, 0.06), wood, [0, -0.45, 0.03]); for (let i = 0; i < 6; i++) add(jaw, G.cone(0.04, 0.18, 4), iron, [-0.3 + i * 0.12, -0.92, 0.03], [PI, 0, 0]);
    chain(body, [[-0.35, 2.3, 0.45], [-0.36, 1.9, 0.65], [-0.37, 1.55, 0.5 + 0.9]], 0.05, iron); chain(body, [[0.35, 2.3, 0.45], [0.36, 1.9, 0.65], [0.37, 1.55, 0.5 + 0.9]], 0.05, iron);
    eyes(body, [[0.2, 2.2, 0.48], [-0.2, 2.2, 0.48]], 0.05, '#ffb040');
    return { g, body, jaw, fire };
  },
  pose(s, an, p) {
    let rock = 0, j = 0.05; s.fire.scale.setScalar(1 + wave(p, 3) * 0.15);
    if (an === 'stance') rock = wave(p) * 0.015;
    if (an === 'run') { rock = wave(p, 2) * 0.04; s.body.position.y = 0.35 + Math.abs(wave(p, 2)) * 0.03; } else s.body.position.y = 0.35;
    if (an === 'swing') { const k = strike(p); j = k < 0 ? 0.05 : Math.min(1.5, k * 1.4); rock = Math.max(0, k) * 0.08; }
    if (an === 'cast') { j = p * 0.4; s.fire.scale.setScalar(1 + p); }
    s.jaw.rotation.x = j; s.body.rotation.x = rock; s.body.rotation.z = an === 'run' ? wave(p, 1) * 0.03 : 0;
  }
};

/* The Flagship Taker: a crane on a slab of deck, its arm swinging a great brass cage on a chain, gears grinding */
DEF.a13_flagtaker = {
  h: 124, R: 2.5, cy: 1.4,
  build(r) {
    const brass = M.brass(), iron = M.iron(), wood = M.wood('#7a5a3a'), dark = M.dark(), lightM = glowM('#a8f0ff');
    const g = grp(r);
    add(g, G.box(1.6, 0.25, 1.6), wood, [0, 0.4, 0]); for (let i = 0; i < 8; i++) add(g, G.box(0.02, 0.26, 1.6), dark, [-0.7 + i * 0.2, 0.4, 0]);
    const feet = []; for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; const L = limb(g, [Math.cos(a) * 0.7, 0.3, Math.sin(a) * 0.7], 0.25, 0.3, 0.07, 0.06, iron, G.cyl(0.12, 0.15, 0.08, 8)); L.root.rotation.order = 'YXZ'; L.root.rotation.y = -a + PI / 2; L.root.rotation.x = -0.4; L.knee.rotation.x = 0.5; feet.push(L); }
    const turret = grp(g, [0, 0.55, 0]); add(turret, G.cyl(0.5, 0.6, 0.5, 12), iron, [0, 0.25, 0]);
    const gear = grp(turret, [0.52, 0.3, 0]); add(gear, G.cyl(0.25, 0.25, 0.08, 12), brass, [0, 0, 0], [0, 0, PI / 2]); for (let i = 0; i < 10; i++) add(gear, G.box(0.08, 0.06, 0.06), brass, [0, Math.cos(i / 10 * TAU) * 0.28, Math.sin(i / 10 * TAU) * 0.28], [i / 10 * TAU, 0, 0]);
    add(turret, G.box(0.3, 0.3, 0.3), dark, [0, 0.6, -0.3]); eyes(turret, [[0.12, 0.55, 0.52], [-0.12, 0.55, 0.52]], 0.05, '#ff9030');
    const boom = grp(turret, [0, 0.6, 0]); add(boom, G.box(0.12, 0.12, 1.8), iron, [0, 0.35, 0.75], [-0.4, 0, 0]); add(boom, G.box(0.06, 0.06, 1.8), brass, [0, 0.55, 0.7], [-0.4, 0, 0]);
    const tip = grp(boom, [0, 1.05, 1.55]); add(tip, G.cyl(0.08, 0.08, 0.15, 10), brass, [0, 0, 0], [0, 0, PI / 2]);
    const cage = grp(tip); cage.userData = { iron, brass, lightM };
    return { g, turret, gear, boom, tip, cage, feet };
  },
  pose(s, an, p) {
    s.gear.rotation.x = p * TAU; let sw = 0, turn = 0, lift = 0;
    s.feet.forEach(L => L.root.rotation.x = -0.4);
    if (an === 'stance') { sw = wave(p) * 0.25; turn = wave(p) * 0.1; }
    if (an === 'run') { sw = wave(p, 2) * 0.4; s.feet.forEach((L, i) => L.root.rotation.x = -0.4 + wave(p, 2, i * 0.25) * 0.3); s.g.position.y = Math.abs(wave(p, 2)) * 0.05; } else s.g.position.y = 0;
    if (an === 'swing') { const k = strike(p); turn = k * 0.9; sw = -k * 0.8; lift = Math.max(0, -k) * 0.3; }
    if (an === 'cast') { lift = p * 0.5; sw = 0; }
    s.turret.rotation.y = turn; s.boom.rotation.x = -lift;
    const c = s.cage, u = c.userData; rebuild(c, g => { const L = 1.0, x = Math.sin(sw) * L, y = -Math.cos(sw) * L; chain(g, [[0, 0, 0], [x * 0.5, y * 0.5, 0.0], [x, y, 0]], 0.07, u.iron);
      const cg = grp(g, [x, y - 0.45, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; add(cg, G.box(0.025, 0.8, 0.025), u.brass, [Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35]); }
      add(cg, G.cyl(0.38, 0.38, 0.05, 16), u.brass, [0, 0.4, 0]); add(cg, G.cyl(0.38, 0.38, 0.05, 16), u.brass, [0, -0.4, 0]); add(cg, G.ico(0.16, 1), u.lightM); halo(cg, [0, 0, 0], 1.4, '#9ae8ff', 0.4); });
  }
};

/* The Gold Hunters: a gold-masked rider high on a two-legged brass strider, a harpoon gun on its arm */
DEF.a13_gold = {
  h: 120, R: 2.3, cy: 1.4,
  build(r) {
    const brass = M.brass(), gold = M.gold(), dark = M.dark(), cloth = M.cloth('#5a1a24'), iron = M.iron();
    const body = grp(r, [0, 1.55, 0]);
    add(body, G.cyl(0.35, 0.28, 0.35, 10), brass, [0, 0, 0]); add(body, G.cyl(0.37, 0.37, 0.05, 10), dark, [0, 0.18, 0]); add(body, G.cone(0.1, 0.35, 6), brass, [0, -0.3, 0], [PI, 0, 0]);
    add(body, G.tube([[0, 0, -0.3], [0, 0.1, -0.7], [0, 0.05, -1.0]], 0.05, 12, 6, f => 1 - f * 0.7), brass);
    const legs = [-1, 1].map(sd => { const L = limb(body, [sd * 0.3, -0.05, 0], 0.75, 0.75, 0.06, 0.05, brass, G.ext([[0, 0.2], [0.12, -0.15], [-0.12, -0.15]], 0.05, 0)); L.base = 0; return L; });
    legs.forEach(L => { L.knee.rotation.x = 0; });
    const rider = grp(body, [0, 0.2, 0]); add(rider, G.lathe([[0.2, 0], [0.24, 0.35], [0.17, 0.55], [0.001, 0.6]], 12), gold);
    add(rider, G.box(0.5, 0.5, 0.04), cloth, [0, 0.3, -0.22], [0.2, 0, 0]);
    const head = grp(rider, [0, 0.72, 0]); add(head, G.sph(0.14, 12, 10), gold); add(head, G.box(0.22, 0.04, 0.02), m('#000'), [0, 0, 0.13]); add(head, G.cone(0.04, 0.3, 4), gold, [0, 0.2, -0.05], [-0.4, 0, 0]);
    eyes(head, [[0.05, 0.0, 0.14], [-0.05, 0.0, 0.14]], 0.018, '#ffe8a0');
    const arm = grp(rider, [0.22, 0.45, 0]); add(arm, G.cyl(0.05, 0.05, 0.4, 6), gold, [0, -0.15, 0.1], [0.7, 0, 0]); add(arm, G.cyl(0.07, 0.07, 0.85, 10), iron, [0, -0.25, 0.45], [PI / 2, 0, 0]);
    const harp = grp(arm, [0, -0.25, 0.9]); add(harp, G.cyl(0.02, 0.02, 0.5, 6), m('#d8d0c0'), [0, 0, 0.2], [PI / 2, 0, 0]); add(harp, G.cone(0.06, 0.18, 4), M.gold(), [0, 0, 0.5], [PI / 2, 0, 0]);
    const off = grp(rider, [-0.22, 0.45, 0]); add(off, G.cyl(0.05, 0.05, 0.4, 6), gold, [0, -0.2, 0]); add(off, G.lathe([[0.001, -0.12], [0.08, -0.1], [0.09, 0.08], [0.001, 0.1]], 10), gold, [0, -0.45, 0]);
    return { body, legs, rider, arm, harp };
  },
  pose(s, an, p) {
    let y = 1.55, pitch = 0; s.legs.forEach(L => { L.root.rotation.x = -0.35; L.knee.rotation.x = 0.7; }); s.arm.rotation.set(0, 0, 0); s.harp.position.z = 0.9;
    if (an === 'stance') { y += wave(p) * 0.02; s.rider.rotation.y = wave(p) * 0.15; }
    if (an === 'run') { s.legs.forEach((L, i) => { const w = wave(p, 1, i * 0.5); L.root.rotation.x = -0.35 + w * 0.7; L.knee.rotation.x = 0.7 + Math.max(0, wave(p, 1, i * 0.5 + 0.25)) * 0.6; }); y += Math.abs(wave(p, 2)) * 0.08 - 0.05; pitch = 0.15; s.rider.rotation.y = 0; }
    if (an === 'swing') { const k = strike(p); s.arm.rotation.x = -Math.max(0, -k) * 0.4; s.harp.position.z = 0.9 + Math.max(0, k) * 1.2; pitch = Math.max(0, k) * 0.1; }
    if (an === 'cast') { s.arm.rotation.x = -p * 1.0; s.rider.rotation.x = -p * 0.2; } else s.rider.rotation.x = 0;
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* The Admiral's Hound: a ship's mastiff the size of a cart, armoured in hull plate, a snapped deck chain on its collar */
DEF.a13_hound = {
  h: 92, R: 2.1, cy: 0.8,
  build(r) {
    const hide = M.flesh('#6a5040'), plate = M.iron(), brass = M.brass(), tooth = m('#e8e0c8'), iron = M.rust();
    const body = grp(r, [0, 0.95, 0]);
    add(body, lump(G.sph(0.5, 20, 14), 0.04, 3, 81), hide, [0, 0, 0], [0, 0, 0], [1, 0.9, 1.5]);
    add(body, lump(G.sph(0.52, 20, 14), 0.04, 3, 82), hide, [0, 0.12, 0.45], [0, 0, 0], [1.1, 1, 0.9]);
    for (let i = 0; i < 4; i++) add(body, G.cyl(0.55, 0.55, 0.22, 12, 1, true, ), plate, [0, 0.15, 0.1 - i * 0.24], [PI / 2, 0, 0], [1, 1, 0.75]).scale.set(1.0, 1, 0.8);
    for (let i = 0; i < 8; i++) add(body, G.sph(0.03, 6, 4), brass, [Math.sin(i) * 0.5, 0.45, Math.cos(i * 1.3) * 0.4]);
    add(body, G.tor(0.38, 0.08, 8, 20), plate, [0, 0.2, 0.72], [0.3, 0, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(body, G.cone(0.04, 0.15, 4), brass, [Math.cos(a) * 0.45, 0.2 + Math.sin(a) * 0.4, 0.72], [0, 0, a - PI / 2]); }
    chain(body, [[0, -0.15, 0.85], [0.3, -0.6, 0.9], [0.5, -0.9, 0.5], [0.7, -0.95, 0.1]], 0.09, iron);
    const head = grp(body, [0, 0.3, 0.9]); add(head, lump(G.sph(0.32, 16, 12), 0.03, 3, 83), hide, [0, 0, 0.05], [0, 0, 0], [1.1, 0.9, 1]);
    add(head, lump(G.box(0.36, 0.2, 0.3), 0.03, 4, 84), hide, [0, -0.08, 0.32]); add(head, G.sph(0.06, 8, 6), m('#1a1010'), [0, 0, 0.47]);
    const jaw = grp(head, [0, -0.15, 0.15]); add(jaw, lump(G.box(0.32, 0.1, 0.32), 0.02, 4, 85), hide, [0, -0.04, 0.15]); for (let i = 0; i < 4; i++) add(jaw, G.cone(0.025, 0.1, 4), tooth, [(i - 1.5) * 0.08, 0.04, 0.28]);
    [-1, 1].forEach(sd => { add(head, G.cone(0.025, 0.14, 4), tooth, [sd * 0.12, -0.2, 0.42], [PI, 0, 0]); add(head, G.box(0.15, 0.2, 0.05), hide, [sd * 0.28, 0.12, -0.05], [0, 0, sd * 0.6]); });
    eyes(head, [[0.12, 0.08, 0.28], [-0.12, 0.08, 0.28]], 0.035, '#ff5a20');
    const legs = [[0.32, 0.5], [-0.32, 0.5], [0.3, -0.5], [-0.3, -0.5]].map(([x, z]) => limb(body, [x, -0.25, z], 0.38, 0.38, 0.12, 0.1, hide, G.sph(0.13, 8, 6)));
    return { body, head, jaw, legs };
  },
  pose(s, an, p) {
    quadPose(s.legs, an, p); let y = 0.95, pitch = 0; s.jaw.rotation.x = 0.1;
    if (an === 'stance') { y += wave(p, 2) * 0.015; s.head.rotation.y = wave(p) * 0.1; }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.07; pitch = wave(p, 1, 0.25) * 0.08; s.jaw.rotation.x = 0.3; }
    if (an === 'swing') { const k = strike(p); s.jaw.rotation.x = k < 0 ? -k * 1.2 : Math.max(0, 0.7 - k); pitch = Math.max(0, k) * 0.25; s.body.position.z = Math.max(0, k) * 0.3; } else s.body.position.z = 0;
    if (an === 'cast') { s.head.rotation.x = -p * 0.7; s.jaw.rotation.x = p * 0.8; } else s.head.rotation.x = 0;
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* ================= Act XIV · One Mote ================= */
/* Tallow, Again: a melting giant of candle fat, wicks for hair, dozens of candles burning down its back */
DEF.a14_tallow = {
  h: 108, R: 2.2, cy: 1.1,
  build(r) {
    const wax = m('#e8d8a8', { kind: 'flesh', rough: 0.45, seed: 90, glow: '#a86020', gi: 0.12 }), old = m('#b8a070', { kind: 'flesh', rough: 0.5, seed: 91 }), wick = m('#1a1410'), flame = glowM('#ffb040');
    const g = grp(r, [0, 0, 0]);
    const blob = grp(g); add(blob, lump(G.sph(0.85, 28, 20), 0.12, 2, 92), wax, [0, 0.75, 0], [0, 0, 0], [1, 0.95, 0.9]);
    add(blob, lump(G.sph(0.55, 20, 14), 0.1, 2.5, 93), old, [0, 1.5, 0.1]); add(blob, lump(G.cyl(0.9, 1.1, 0.25, 20, 2), 0.1, 3, 94), old, [0, 0.12, 0]);
    for (let i = 0; i < 9; i++) add(blob, G.cap(0.05, 0.3 + (i % 3) * 0.15, 6), wax, [Math.sin(i * 0.9) * 0.75, 0.45 - (i % 3) * 0.08, Math.cos(i * 0.9) * 0.7]);
    eyes(blob, [[0.17, 1.55, 0.5], [-0.17, 1.55, 0.5]], 0.06, '#ff8a20'); add(blob, G.box(0.3, 0.06, 0.05), glowM('#5a2a10'), [0, 1.35, 0.6]);
    const fl = []; for (let i = 0; i < 12; i++) { const a = i * 2.4, y = 0.9 + (i % 4) * 0.22, rr = 0.75 - (i % 4) * 0.12, c = grp(blob, [Math.sin(a) * rr * 0.9, y, Math.cos(a) * rr * 0.8 - 0.1]);
      add(c, G.cyl(0.04, 0.045, 0.2 + (i % 3) * 0.1, 8), wax, [0, 0.1, 0]); add(c, G.cyl(0.006, 0.006, 0.05, 3), wick, [0, 0.22 + (i % 3) * 0.05, 0]); const f = add(c, G.cone(0.03, 0.09, 6), flame, [0, 0.28 + (i % 3) * 0.05, 0]); fl.push(f); }
    for (let i = 0; i < 7; i++) add(blob, G.tube([[Math.sin(i) * 0.2, 1.95, Math.cos(i) * 0.2], [Math.sin(i) * 0.35, 2.15, Math.cos(i) * 0.3], [Math.sin(i) * 0.45, 2.05 + (i % 2) * 0.1, Math.cos(i) * 0.4]], 0.015, 8, 3), wick);
    halo(blob, [0, 1.3, 0], 2.2, '#ffa040', 0.25);
    const arms = [-1, 1].map(sd => { const a = grp(blob, [sd * 0.75, 1.15, 0.1]); add(a, lump(G.cap(0.2, 0.6, 10), 0.06, 4, 95 + sd), wax, [sd * 0.2, -0.35, 0.05], [0, 0, sd * 0.3]); add(a, lump(G.sph(0.24, 12, 10), 0.08, 4, 97 + sd), old, [sd * 0.3, -0.78, 0.1]); return { a, sd }; });
    return { g, blob, fl, arms };
  },
  pose(s, an, p) {
    let sq = 1, lean = 0; s.fl.forEach((f, i) => f.scale.set(1, 1 + wave(p, 2, i * 0.3) * 0.25, 1)); s.arms.forEach(A => A.a.rotation.set(0, 0, 0));
    if (an === 'stance') sq = 1 + wave(p) * 0.03;
    if (an === 'run') { sq = 1 + wave(p, 2) * 0.06; lean = 0.15; s.blob.position.z = 0; s.arms.forEach(A => A.a.rotation.x = wave(p, 1, A.sd * 0.25) * 0.4); }
    if (an === 'swing') { const k = strike(p); s.arms.forEach(A => A.a.rotation.x = -2.0 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k))); lean = Math.max(0, k) * 0.25; sq = 1 - Math.max(0, k) * 0.08; }
    if (an === 'cast') { sq = 1 + p * 0.08; s.arms.forEach(A => A.a.rotation.z = A.sd * p * 1.2); s.fl.forEach(f => f.scale.setScalar(1 + p * 1.5)); }
    s.blob.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); s.blob.rotation.x = lean;
  }
};

/* The Wide Seam: a standing tear in the world, lips of split stone, Deep-light pouring out and reaching hands of it */
DEF.a14_seam = {
  h: 120, R: 2.3, cy: 1.35,
  build(r) {
    const rock = M.stone('#3a3e48', 100), lightM = m('#c8f8ff', { glow: '#7fe8ff', gi: 2.2, op: 0.85 }), core = glowM('#ffffff');
    const g = grp(r);
    for (let i = 0; i < 16; i++) { const f = i / 15, y = 0.1 + f * 2.5, w = Math.sin(f * PI) * 0.45 + 0.05; [-1, 1].forEach(sd => add(g, lump(G.dod(0.22 + Math.sin(f * PI) * 0.12), 0.04, 5, 101 + i + sd), rock, [sd * (w + 0.18), y, 0], [i, sd, i * 0.5])); }
    const rift = grp(g, [0, 1.35, 0]); add(rift, G.sph(1, 16, 16), core, [0, 0, 0], [0, 0, 0], [0.35, 1.25, 0.08]); add(rift, G.sph(1, 16, 16), lightM, [0, 0, 0], [0, 0, 0], [0.5, 1.35, 0.15]);
    halo(rift, [0, 0, 0.1], 3.2, '#7fe0ff', 0.4); halo(rift, [0, 0, 0.2], 1.4, '#ffffff', 0.6);
    const hands = []; for (let i = 0; i < 5; i++) { const h = grp(rift, [0, -0.8 + i * 0.4, 0.05]); h.userData = { i, sd: i % 2 ? 1 : -1 }; hands.push(h); }
    const chips = []; for (let i = 0; i < 10; i++) chips.push(add(g, lump(G.dod(0.06 + (i % 3) * 0.03), 0.01, 8, 120 + i), rock));
    return { g, rift, hands, chips, lightM };
  },
  pose(s, an, p) {
    const reach = an === 'swing' ? Math.max(0, strike(p)) * 1.2 + 0.3 : an === 'cast' ? 0.5 + p * 0.5 : 0.3 + wave(p) * 0.1, sp = an === 'run' ? 2 : 1;
    s.rift.scale.set(1 + (an === 'cast' ? p * 0.4 : wave(p) * 0.05), 1, 1);
    s.hands.forEach(h => rebuild(h, g => { const { i, sd } = h.userData, w = Math.sin(p * TAU * sp + i); const L = 0.4 + reach * (0.6 + (i % 3) * 0.2);
      const pts = [[0, 0, 0], [sd * L * 0.4, w * 0.08, L * 0.5], [sd * L * 0.7, 0.1 + w * 0.12, L], [sd * L * 0.8, 0.05, L * 1.15]]; add(g, G.tube(pts, 0.06, 14, 6, f => 1 - f * 0.6), s.lightM);
      for (let k = 0; k < 3; k++) add(g, G.cap(0.015, 0.12, 4), s.lightM, [pts[3][0] + (k - 1) * 0.04, pts[3][1], pts[3][2] + 0.08], [PI / 2, 0, (k - 1) * 0.3]); }));
    s.chips.forEach((c, i) => { const f = ((i / 10) + p * 0.5 * sp) % 1, a = i * 2.1; c.position.set(Math.cos(a) * (0.6 + f * 0.6), 0.3 + f * 2.4, Math.sin(a) * (0.4 + f * 0.6)); c.rotation.set(f * 5, i, f * 3); });
    s.g.rotation.x = an === 'run' ? 0.12 : 0;
  }
};

/* The Quarry Stone: the bottom of the pond, risen; a squat stone toad with a weed beard, moss on its back, a mouth like a cave */
DEF.a14_quarry = {
  h: 96, R: 2.2, cy: 0.9,
  build(r) {
    const stone = M.stone('#6e6a5e', 130), moss = m('#4a6a32', { kind: 'flesh', rough: 1, seed: 131 }), weed = m('#3a5a2a', { rough: 0.8 }), water = m('#4a7a8a', { op: 0.7, rough: 0.05 });
    const body = grp(r, [0, 0.8, 0]);
    add(body, lump(G.sph(0.85, 26, 18), 0.12, 1.8, 132), stone, [0, 0, -0.1], [0, 0, 0], [1.15, 0.75, 1.1]);
    add(body, lump(G.sph(0.7, 20, 14), 0.1, 2.5, 133), moss, [0, 0.35, -0.2], [0, 0, 0], [1.1, 0.4, 1]);
    for (let i = 0; i < 6; i++) add(body, lump(G.dod(0.18 + (i % 3) * 0.06), 0.04, 4, 134 + i), stone, [Math.sin(i * 1.9) * 0.6, 0.45, -0.3 + Math.cos(i * 1.9) * 0.4]);
    const head = grp(body, [0, 0.05, 0.75]); add(head, lump(G.sph(0.55, 20, 14), 0.08, 2.5, 140), stone, [0, 0.1, 0], [0, 0, 0], [1.3, 0.6, 0.9]);
    [-1, 1].forEach(sd => { add(head, lump(G.sph(0.15, 10, 8), 0.03, 5, 141 + sd), stone, [sd * 0.4, 0.35, 0.05]); add(head, G.sph(0.08, 10, 8), glowM('#e8ff90'), [sd * 0.4, 0.38, 0.15]); });
    const jaw = grp(head, [0, -0.05, -0.15]); add(jaw, lump(G.sph(0.5, 18, 10), 0.06, 3, 143), stone, [0, -0.08, 0.15], [0, 0, 0], [1.25, 0.35, 0.9]);
    add(head, G.sph(0.4, 14, 10), glowM('#0a1208'), [0, -0.05, 0.12], [0, 0, 0], [1.1, 0.25, 0.8]);
    for (let i = 0; i < 9; i++) add(jaw, G.tube([[(i - 4) * 0.09, -0.15, 0.4], [(i - 4) * 0.1, -0.35, 0.45], [(i - 4) * 0.11, -0.55 - (i % 3) * 0.08, 0.4]], 0.018, 8, 3), weed);
    const legs = [[0.65, 0.5], [-0.65, 0.5], [0.7, -0.5], [-0.7, -0.5]].map(([x, z]) => { const L = limb(body, [x, -0.2, z], 0.35, 0.4, 0.16, 0.13, stone, lump(G.box(0.3, 0.1, 0.35), 0.03, 4, 150)); L.root.rotation.z = x > 0 ? -0.6 : 0.6; L.knee.rotation.z = x > 0 ? 0.8 : -0.8; return L; });
    return { body, head, jaw, legs };
  },
  pose(s, an, p) {
    let y = 0.8, pitch = 0; s.jaw.rotation.x = 0.1; s.legs.forEach(L => L.root.rotation.x = 0);
    if (an === 'stance') { y += wave(p) * 0.02; s.head.scale.set(1, 1 + wave(p) * 0.04, 1); }
    if (an === 'run') { y += Math.max(0, wave(p)) * 0.35; pitch = -wave(p) * 0.15; s.legs.forEach((L, i) => L.root.rotation.x = (i < 2 ? -1 : 1) * Math.max(0, wave(p)) * 0.6); }
    if (an === 'swing') { const k = strike(p); s.jaw.rotation.x = k < 0 ? -k * 1.2 : Math.max(0, 0.7 - k); pitch = Math.max(0, k) * 0.2 - Math.max(0, -k) * 0.2; y += Math.max(0, -k) * 0.2; }
    if (an === 'cast') { s.jaw.rotation.x = p * 0.5; s.head.scale.set(1 + p * 0.1, 1 + p * 0.3, 1); pitch = -p * 0.2; }
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* The Deep's Fist: a giant arm of sea water rising out of a ring of foam, its fist closing, light deep inside */
DEF.a14_fist = {
  h: 124, R: 2.3, cy: 1.35, env: 0.9,
  build(r) {
    const water = m('#2a6a88', { rough: 0.05, op: 0.85, glow: '#0a3a5a', gi: 0.6 }), foam = m('#e8f4f4', { rough: 0.6 }), core = glowM('#a8f0ff');
    const g = grp(r);
    add(g, lump(G.tor(0.75, 0.22, 10, 28), 0.08, 4, 160), foam, [0, 0.12, 0], [PI / 2, 0, 0]); add(g, lump(G.cyl(0.85, 1.0, 0.15, 24, 2), 0.06, 3, 161), water, [0, 0.07, 0]);
    const arm = grp(g, [0, 0.2, 0]); add(arm, lump(G.cyl(0.4, 0.55, 1.4, 18, 6), 0.06, 3, 162), water, [0, 0.7, 0]); add(arm, G.cap(0.12, 1.0, 8), core, [0, 0.6, 0]);
    const wrist = grp(arm, [0, 1.4, 0]); add(wrist, lump(G.sph(0.5, 18, 14), 0.05, 3, 163), water, [0, 0.35, 0], [0, 0, 0], [1, 0.9, 0.85]);
    const fingers = []; for (let i = 0; i < 4; i++) { const f = grp(wrist, [(i - 1.5) * 0.2, 0.7, 0.05]); add(f, G.cap(0.1, 0.25, 8), water, [0, 0.15, 0]); const t = grp(f, [0, 0.32, 0]); add(t, G.cap(0.09, 0.2, 8), water, [0, 0.12, 0]); fingers.push({ f, t }); }
    const thumb = grp(wrist, [0.45, 0.35, 0.15]); add(thumb, G.cap(0.11, 0.3, 8), water, [0, 0.15, 0]); thumb.rotation.z = -0.8;
    halo(wrist, [0, 0.4, 0], 1.6, '#6ad0ff', 0.35); halo(arm, [0, 0.5, 0], 1.4, '#6ad0ff', 0.25);
    const spray = []; for (let i = 0; i < 14; i++) spray.push(add(g, G.sph(0.05 + (i % 3) * 0.02, 6, 5), foam));
    return { g, arm, wrist, fingers, thumb, spray };
  },
  pose(s, an, p) {
    let curl = 1.3, bend = 0, rise = 1;
    if (an === 'stance') { bend = wave(p) * 0.08; curl = 1.3 + wave(p) * 0.1; }
    if (an === 'run') { bend = 0.35 + wave(p, 2) * 0.1; rise = 0.85; }
    if (an === 'swing') { const k = strike(p); bend = k * 0.9; curl = 1.5; rise = 1 + Math.max(0, -k) * 0.15; }
    if (an === 'cast') { curl = 1.3 - p * 1.4; rise = 1 + p * 0.15; bend = -p * 0.1; }
    s.fingers.forEach(F => { F.f.rotation.x = curl * 0.9; F.t.rotation.x = curl; }); s.arm.rotation.x = bend; s.arm.scale.set(1, rise, 1);
    s.spray.forEach((d, i) => { const f = ((i / 14) + p) % 1, a = i * 2.3; d.position.set(Math.cos(a) * (0.75 + f * 0.4), 0.2 + Math.sin(f * PI) * 0.6, Math.sin(a) * (0.75 + f * 0.4)); });
  }
};

/* ================= Act XV · Undertow ================= */
/* The Gold Vanguard: a lancer in fluted gold plate, a tall banner on its back, a long lance and a round shield */
DEF.a15_vanguard = {
  h: 112, R: 2.3, cy: 1.2,
  build(r) {
    const gold = M.gold(), dark = M.dark(), cloth = M.cloth('#e8d8a0'), red = M.cloth('#7a1a20');
    const s = biped(r, {
      hip: 1.0, shW: 0.45, shY: 1.0, ua: 0.45, fa: 0.42, lean: 0.06, armOut: 0.15,
      pelvis: h => { add(h, G.cyl(0.26, 0.36, 0.3, 12), gold); for (let i = 0; i < 6; i++) add(h, G.box(0.14, 0.45, 0.03), i % 2 ? red : gold, [Math.sin(i * 0.5 - 1.25) * 0.36, -0.3, Math.cos(i * 0.5 - 1.25) * 0.36], [0.1, i * 0.5 - 1.25, 0]); },
      torso: t => { add(t, G.lathe([[0.25, 0], [0.33, 0.35], [0.42, 0.8], [0.26, 1.0], [0.001, 1.02]], 16), gold); for (let i = 0; i < 5; i++) add(t, G.box(0.02, 0.7, 0.02), dark, [-0.16 + i * 0.08, 0.5, 0.38], [-0.1, 0, 0]);
        [-1, 1].forEach(sd => add(t, G.sph(0.2, 12, 10), gold, [sd * 0.42, 0.95, 0], [0, 0, sd * 0.3], [1.3, 0.6, 1.1]));
        const pole = grp(t, [0, 0.9, -0.32]); add(pole, G.cyl(0.02, 0.02, 1.4, 6), dark, [0, 0.5, 0]); add(pole, G.box(0.5, 0.75, 0.01), red, [0.26, 0.8, 0]); add(pole, G.cyl(0.05, 0.05, 0.02, 12), gold, [0.26, 0.85, 0.01], [PI / 2, 0, 0]); add(pole, G.cone(0.04, 0.12, 4), gold, [0, 1.25, 0]); t.userData.pole = pole; },
      neck: [0, 1.12, 0.02],
      head: h => { add(h, G.lathe([[0.001, 0.42], [0.16, 0.38], [0.21, 0.2], [0.2, -0.02]], 16), gold); add(h, G.box(0.03, 0.3, 0.32), red, [0, 0.5, -0.05]); add(h, G.box(0.28, 0.03, 0.04), m('#000'), [0, 0.15, 0.19]); eyes(h, [[0.06, 0.15, 0.2], [-0.06, 0.15, 0.2]], 0.018, '#fff0b0'); },
      arm: (a, sd) => { add(a.sh, G.cap(0.1, 0.3, 8), gold, [0, -0.22, 0]); add(a.el, G.cap(0.09, 0.28, 8), gold, [0, -0.2, 0]); add(a.hand, G.sph(0.1, 8, 6), gold);
        if (sd > 0) { add(a.hand, G.cyl(0.03, 0.03, 2.0, 8), cloth, [0, 0, 0.5], [PI / 2, 0, 0]); add(a.hand, G.cone(0.08, 0.5, 6), gold, [0, 0, 1.6], [PI / 2, 0, 0]); add(a.hand, G.cone(0.12, 0.3, 10), gold, [0, 0, -0.05], [-PI / 2, 0, 0]); }
        else { add(a.hand, G.cyl(0.38, 0.38, 0.05, 24), gold, [-0.05, 0, 0.12], [0, 0, PI / 2]); add(a.hand, G.cyl(0.18, 0.18, 0.06, 24), red, [-0.08, 0, 0.12], [0, 0, PI / 2]); } },
      leg: (L, sd) => { add(L.root, G.cap(0.12, 0.32, 8), dark, [0, -0.24, 0]); add(L.knee, G.cyl(0.12, 0.15, 0.45, 10), gold, [0, -0.22, 0]); add(L.knee, G.sph(0.1, 8, 6), gold, [0, 0, 0.06]); add(L.foot, G.box(0.18, 0.1, 0.32), gold, [0, -0.02, 0.06]); },
    });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); if (an === 'swing') { const k = strike(p); s.arms[1].sh.rotation.x = -1.4 + Math.max(0, k) * 0.2; s.arms[1].el.rotation.x = 0; s.hip.position.z = Math.max(0, k) * 0.35; } else s.hip.position.z = 0; s.torso.userData.pole.rotation.z = wave(p, an === 'run' ? 2 : 1) * 0.06; }
};

/* The Surge: the Deep boiling up the shaft — a spinning column of bright water, Deep-fish and broken steps caught in it */
DEF.a15_surge = {
  h: 124, R: 2.3, cy: 1.4,
  build(r) {
    const water = m('#3a8ab0', { rough: 0.05, op: 0.6, glow: '#2a8ac0', gi: 0.9, side: 1 }), stone = M.stone('#6a6670', 170), fish = m('#c8fff0', { glow: '#70f0d0', gi: 1.4 });
    const g = grp(r); const col = grp(g); for (let i = 0; i < 5; i++) add(col, G.cyl(0.3 + i * 0.12, 0.7 - i * 0.05, 2.6, 18, 8, true), water, [0, 1.3, 0], [0, i, 0]);
    add(col, G.cyl(0.2, 0.15, 2.6, 10), glowM('#dffbff'), [0, 1.3, 0]); halo(g, [0, 1.3, 0], 3.8, '#5ad0ff', 0.35);
    add(g, lump(G.tor(0.9, 0.18, 8, 24), 0.07, 4, 171), m('#e8f6f8', { rough: 0.6 }), [0, 0.1, 0], [PI / 2, 0, 0]);
    const bits = []; for (let i = 0; i < 18; i++) { const b = i % 3 ? add(g, G.cap(0.04, 0.16, 6), fish) : add(g, G.box(0.25, 0.08, 0.14), stone); if (i % 3) add(b, G.cone(0.04, 0.07, 4), fish, [0, -0.12, 0], [PI, 0, 0]); bits.push(b); }
    return { g, col, bits };
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 1.5 : an === 'cast' ? 1 + p : 1, swell = an === 'swing' ? 1 + Math.max(0, strike(p)) * 0.35 : an === 'cast' ? 1 + p * 0.25 : 1 + wave(p) * 0.04;
    s.col.rotation.y = p * TAU * 0.25 * sp; s.col.scale.set(swell, 1, swell);
    s.bits.forEach((b, i) => { const f = ((i / 18) + p * sp * 0.5) % 1, a = i * 2.4 + p * TAU * sp; b.position.set(Math.cos(a) * (0.6 + f * 0.25) * swell, 0.2 + f * 2.5, Math.sin(a) * (0.6 + f * 0.25) * swell); b.rotation.set(0.4, -a, PI / 2 * 0.8); });
    s.g.rotation.x = an === 'run' ? 0.15 : 0;
  }
};

/* The Gold Council: nine old gold weights circling a high-backed brass seat, an empty robe sitting in it */
DEF.a15_council = {
  h: 120, R: 2.4, cy: 1.3,
  build(r) {
    const gold = M.gold(), brass = M.brass(), robe = m('#c8a040', { kind: 'cloth', rough: 0.9, side: 1 }), marble = M.marble(), dark = M.dark();
    const g = grp(r);
    add(g, G.cyl(0.75, 0.9, 0.3, 12), marble, [0, 0.15, 0]); add(g, G.cyl(0.6, 0.7, 0.2, 12), marble, [0, 0.4, 0]);
    const seat = grp(g, [0, 0.5, 0]); add(seat, G.box(0.8, 0.15, 0.7), brass, [0, 0.35, 0]); add(seat, G.box(0.85, 1.6, 0.12), brass, [0, 1.1, -0.35]);
    add(seat, G.cyl(0.4, 0.4, 0.1, 20, 1, false, ), gold, [0, 1.95, -0.35], [PI / 2, 0, 0]); [-1, 1].forEach(sd => add(seat, G.box(0.1, 0.5, 0.7), brass, [sd * 0.42, 0.6, 0]));
    add(seat, G.lathe([[0.001, 1.25], [0.18, 1.2], [0.25, 0.9], [0.35, 0.45], [0.42, 0.4]], 16), robe); add(seat, G.box(0.6, 0.08, 0.5), robe, [0, 0.45, 0.2]);
    add(seat, G.sph(0.16, 12, 10), glowM('#0a0806'), [0, 1.15, 0.05]); eyes(seat, [[0.05, 1.16, 0.18], [-0.05, 1.16, 0.18]], 0.02, '#ffe080');
    const wts = []; for (let i = 0; i < 9; i++) { const w = grp(g); add(w, G.lathe([[0.001, -0.2], [0.16, -0.19], [0.18, -0.1], [0.13, 0.12], [0.06, 0.16], [0.06, 0.2], [0.001, 0.21]], 14), gold); add(w, G.tor(0.04, 0.012, 4, 8), gold, [0, 0.25, 0]);
      add(w, G.box(0.14, 0.02, 0.005), dark, [0, 0, 0.165]); w.scale.setScalar(0.85 + (i % 3) * 0.15); wts.push(w); }
    halo(g, [0, 1.6, 0], 2.6, '#ffd070', 0.25);
    return { g, seat, wts };
  },
  pose(s, an, p) {
    const rr = an === 'swing' ? 1.2 + Math.max(0, strike(p)) * 0.6 : an === 'cast' ? 1.2 - p * 0.3 : 1.2, sp = an === 'run' ? 2 : an === 'cast' ? 1 + p * 2 : 1;
    s.wts.forEach((w, i) => { const a = i / 9 * TAU + p * TAU / 9 * sp; w.position.set(Math.cos(a) * rr, 1.2 + Math.sin(a * 2 + i) * 0.25 + (an === 'cast' ? p * 0.4 : 0), Math.sin(a) * rr); w.rotation.y = -a; });
    s.g.position.y = an === 'run' ? Math.abs(wave(p, 2)) * 0.06 : 0; s.g.rotation.x = an === 'run' ? 0.1 : 0;
  }
};

/* The Stair Wyrm: a long stone-scaled wyrm whose back plates are broken stair steps, coiled where step 912 used to be */
DEF.a15_wyrm = {
  h: 108, R: 2.4, cy: 1.0,
  build(r) {
    const scale = m('#5a5e58', { kind: 'scale', rough: 0.6, seed: 180 }), step = M.stone('#8a8478', 181), tooth = m('#e8e0c8'), lamp = glowM('#ffd080');
    const s = serpent(r, { r0: 0.3, mat: scale, taper: f => 0.3 + 0.7 * Math.sin(Math.min(1, f * 1.15) * PI * 0.5),
      head: h => { add(h, lump(G.cone(0.32, 0.8, 8), 0.03, 4, 182), scale, [0, 0, 0.3], [PI / 2, 0, 0], [1, 0.75, 1]);
        const jaw = grp(h, [0, -0.15, 0.05]); add(jaw, G.cone(0.22, 0.65, 8), scale, [0, -0.02, 0.28], [PI / 2, 0, 0], [1, 0.4, 1]); for (let i = 0; i < 6; i++) add(jaw, G.cone(0.025, 0.1, 4), tooth, [(i % 2 ? 1 : -1) * 0.1, 0.05, 0.1 + i * 0.07]);
        [-1, 1].forEach(sd => { add(h, G.cone(0.07, 0.5, 5), step, [sd * 0.18, 0.2, -0.15], [-1.1, 0, sd * 0.3]); add(h, G.sph(0.05, 8, 6), lamp, [sd * 0.17, 0.1, 0.28]); });
        h.userData.jaw = jaw; },
      extra: (g, cu) => { for (let i = 0; i < 12; i++) { const t = 0.1 + i * 0.07, q = cu.getPointAt(t), tg = cu.getTangentAt(t), sc = 0.4 + 0.6 * Math.sin(Math.min(1, t * 1.15) * PI * 0.5);
        const st = add(g, G.box(0.55 * sc, 0.12, 0.25), step, [q.x, q.y + 0.28 * sc, q.z]); st.rotation.y = Math.atan2(tg.x, tg.z); st.rotation.z = (i % 2 ? 0.1 : -0.1); if (i % 4 === 0) { add(g, G.sph(0.05, 6, 5), lamp, [q.x + 0.2 * sc, q.y + 0.4 * sc, q.z]); } } } });
    return s;
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, rear = an === 'cast' ? p * 0.6 : Math.max(0, -k);
    const pts = []; for (let j = 0; j <= 10; j++) { const f = j / 10; if (f < 0.5) { const a = f / 0.5 * TAU * 0.9 + p * TAU * 0.15 * sp; pts.push([Math.cos(a) * 0.75, 0.25 + f * 0.2, Math.sin(a) * 0.75 - 0.3]); } else { const q = (f - 0.5) / 0.5; pts.push([0.75 * (1 - q) + Math.sin(q * 3 - p * TAU * sp) * 0.1, 0.35 + q * (1.1 + rear) - Math.max(0, k) * q * q * 0.6, -0.3 + q * (0.7 + Math.max(0, k) * 0.8)]); } }
    serpentPose(s, pts); s.head.userData.jaw.rotation.x = an === 'swing' ? (k < 0 ? -k : 0.1) : an === 'cast' ? p * 0.7 : 0.1 + wave(p) * 0.05;
  }
};

/* The Dark Tide: an oily black wave where the light has already gone; white pinprick eyes, tendrils dripping upward */
DEF.a15_dark = {
  h: 116, R: 2.3, cy: 1.2,
  build(r) {
    const oil = m('#1a1824', { metal: 0.85, rough: 0.12, glow: '#24143a', gi: 0.5 }), sheen = m('#1a1a2a', { metal: 1, rough: 0.05, op: 0.7 });
    const g = grp(r); const body = grp(g);
    const eyesG = grp(g); for (let i = 0; i < 14; i++) add(eyesG, G.sph(0.025 + (i % 3) * 0.01, 6, 5), glowM('#ffffff'), [Math.sin(i * 2.7) * 0.6, 0.6 + (i * 0.13) % 1.3, 0.55 + Math.cos(i * 1.3) * 0.15]);
    return { g, body, eyesG, oil, sheen };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, rear = an === 'cast' ? p * 0.5 : Math.max(0, -k) * 0.6, sp = an === 'run' ? 2 : 1;
    rebuild(s.body, g => { add(g, lump(G.sph(1, 24, 18), 0.15, 2, 190 + Math.floor(p * 8)), s.oil, [0, 0.55, 0], [0, 0, 0], [1.1, 0.6 + rear * 0.4, 1]);
      add(g, lump(G.sph(0.7, 20, 14), 0.15, 2.5, 200 + Math.floor(p * 8)), s.oil, [0, 1.15 + rear * 0.6, -0.1 + Math.max(0, k) * 0.5], [0.3, 0, 0], [1.1, 1, 0.9]);
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, w = Math.sin(p * TAU * sp + i); const pts = [[Math.cos(a) * 0.6, 0.9, Math.sin(a) * 0.5], [Math.cos(a) * 0.8 + w * 0.1, 1.5 + rear, Math.sin(a) * 0.6], [Math.cos(a) * 0.7 + w * 0.2, 2.0 + rear + (i % 3) * 0.15, Math.sin(a) * 0.5 + Math.max(0, k) * 0.8]]; add(g, G.tube(pts, 0.07, 12, 6, f => 1 - f * 0.9), s.oil); }
      add(g, lump(G.cyl(1.2, 1.3, 0.12, 24, 2), 0.08, 3, 210), s.sheen, [0, 0.06, 0]); });
    s.eyesG.position.y = rear * 0.5; s.eyesG.position.z = Math.max(0, k) * 0.4;
  }
};

/* ================= Act XVI · Measured ================= */
/* The Hollow: a human shape of grey ash with nothing in its chest; ash falls off it and floats back */
DEF.a16_hollow = {
  h: 116, R: 2.2, cy: 1.25,
  build(r) {
    const ash = m('#8a8884', { kind: 'stone', rough: 1, seed: 220 }), dark = glowM('#000000'), ember = glowM('#c8c8d0');
    const s = biped(r, {
      hip: 1.05, shW: 0.5, shY: 1.0, ua: 0.55, fa: 0.55, lean: 0.1, armOut: 0.12,
      pelvis: h => add(h, lump(G.sph(0.28, 14, 10), 0.05, 4, 221), ash, [0, 0, 0], [0, 0, 0], [1.1, 0.8, 0.8]),
      torso: t => { add(t, lump(G.tor(0.32, 0.17, 10, 18), 0.06, 4, 222), ash, [0, 0.65, 0], [0, 0, 0], [1, 1.35, 0.9]); add(t, G.sph(0.24, 14, 10), dark, [0, 0.65, 0], [0, 0, 0], [1, 1.25, 0.4]);
        add(t, lump(G.sph(0.32, 14, 10), 0.05, 4, 223), ash, [0, 1.0, 0], [0, 0, 0], [1.4, 0.55, 0.85]); add(t, lump(G.sph(0.22, 12, 8), 0.05, 4, 224), ash, [0, 0.2, 0], [0, 0, 0], [1.1, 0.8, 0.8]); halo(t, [0, 0.65, 0.2], 1.0, '#000000', 0); },
      neck: [0, 1.18, 0.05],
      head: h => { add(h, lump(G.sph(0.2, 14, 10), 0.04, 5, 225), ash, [0, 0.1, 0], [0, 0, 0], [0.9, 1.1, 1]); add(h, G.sph(0.045, 6, 5), dark, [0.07, 0.12, 0.17]); add(h, G.sph(0.045, 6, 5), dark, [-0.07, 0.12, 0.17]); },
      arm: (a, sd) => { add(a.sh, lump(G.cap(0.08, 0.42, 8), 0.03, 5, 226 + sd), ash, [0, -0.28, 0]); add(a.el, lump(G.cap(0.07, 0.42, 8), 0.03, 5, 228 + sd), ash, [0, -0.26, 0]); for (let i = 0; i < 4; i++) add(a.hand, G.cap(0.02, 0.16, 4), ash, [(i - 1.5) * 0.035, -0.1, 0], [0, 0, (i - 1.5) * 0.15]); },
      leg: (L, sd) => { add(L.root, lump(G.cap(0.1, 0.35, 8), 0.03, 5, 230 + sd), ash, [0, -0.24, 0]); add(L.knee, lump(G.cap(0.08, 0.35, 8), 0.03, 5, 232 + sd), ash, [0, -0.22, 0]); add(L.foot, G.box(0.12, 0.06, 0.24), ash, [0, -0.02, 0.06]); },
    });
    s.flakes = []; for (let i = 0; i < 24; i++) s.flakes.push(add(r, G.box(0.05, 0.005, 0.04), i % 4 ? ash : ember));
    return s;
  },
  pose(s, an, p) { bipedPose(s, an, p, { bob: 2 });
    s.flakes.forEach((f, i) => { const q = ((i / 24) + p * 0.5) % 1, a = i * 2.4; f.position.set(Math.cos(a) * (0.3 + q * 0.6), 0.4 + q * 1.8 + (an === 'cast' ? p * 0.5 : 0), Math.sin(a) * (0.3 + q * 0.5) - (an === 'run' ? q * 0.8 : 0)); f.rotation.set(q * 6, i, q * 4); }); }
};

/* The Hollow Maw: a grey tube-worm bursting up out of the ground, its whole end a ring of teeth, rubble round its base */
DEF.a16_maw = {
  h: 124, R: 2.3, cy: 1.35,
  build(r) {
    const skin = m('#7a7670', { kind: 'flesh', rough: 0.55, seed: 240 }), gum = M.flesh('#4a3a3a'), tooth = m('#e8e4d8', { rough: 0.3 }), rock = M.stone('#5a5650', 241);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; add(r, lump(G.dod(0.2 + (i % 3) * 0.08), 0.04, 5, 242 + i), rock, [Math.cos(a) * 0.75, 0.1, Math.sin(a) * 0.75], [i, i * 2, 0]); }
    const s = serpent(r, { r0: 0.48, mat: skin, seg: 40, taper: f => 0.85 + 0.15 * f,
      head: h => { add(h, G.cyl(0.55, 0.48, 0.3, 24), skin, [0, 0, 0.1], [PI / 2, 0, 0]); add(h, G.cyl(0.42, 0.42, 0.05, 24), gum, [0, 0, 0.25], [PI / 2, 0, 0]); add(h, G.cyl(0.25, 0.25, 0.06, 20), glowM('#050404'), [0, 0, 0.26], [PI / 2, 0, 0]);
        for (let k = 0; k < 3; k++) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + k * 0.2, rr = 0.45 - k * 0.08; add(h, G.cone(0.035, 0.18 - k * 0.03, 4), tooth, [Math.cos(a) * rr, Math.sin(a) * rr, 0.28 - k * 0.02], [Math.sin(a) * -1.0, Math.cos(a) * 1.0, 0]); }
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const lip = grp(h, [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.2]); add(lip, G.cone(0.14, 0.45, 4), skin, [0, 0, 0.18], [PI / 2, 0, 0]); lip.rotation.set(-Math.sin(a) * 0.5, Math.cos(a) * 0.5, 0); } },
      extra: (g, cu) => { for (let i = 0; i < 8; i++) { const t = 0.12 + i * 0.1, q = cu.getPointAt(t), tg = cu.getTangentAt(t); const rg = add(g, G.tor(0.5, 0.04, 6, 24), skin, [q.x, q.y, q.z]); rg.quaternion.setFromUnitVectors(V3(0, 0, 1), tg); } } });
    return s;
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, sw = an === 'run' ? wave(p, 2) * 0.2 : wave(p) * 0.08, up = an === 'cast' ? p * 0.4 : 0;
    const pts = []; for (let j = 0; j <= 6; j++) { const f = j / 6; pts.push([Math.sin(f * 2 + p * TAU) * sw, -0.3 + f * (2.3 + up) - Math.max(0, k) * f * f * 0.9, f * f * (0.2 + Math.max(0, k) * 1.4 - Math.max(0, -k) * 0.5)]); }
    serpentPose(s, pts); s.head.scale.setScalar(an === 'swing' && k < 0 ? 1 - k * 0.4 : an === 'cast' ? 1 + p * 0.2 : 1);
  }
};

/* Orrel's Chain-Ship: a black hull walking on its own anchor chains, a torn sail, the Hollow leaking grey out of its gunports */
DEF.a16_chainship = {
  h: 124, R: 2.5, cy: 1.3,
  build(r) {
    const hull = m('#5a5260', { kind: 'wood', rough: 0.6, seed: 250 }), gold = M.gold(), iron = M.iron(), sail = m('#3a3640', { kind: 'cloth', rough: 1, side: 1 }), hol = glowM('#b8b8c8', 0.7);
    const body = grp(r, [0, 1.2, 0]);
    add(body, G.lathe([[0.001, -1.2], [0.45, -1.05], [0.62, -0.4], [0.6, 0.4], [0.45, 0.95], [0.001, 1.15]], 16), hull, [0, 0, 0], [PI / 2, 0, 0], [1, 1, 0.65]);
    add(body, G.box(1.1, 0.06, 1.9), hull, [0, 0.38, -0.05]); [-1, 1].forEach(sd => add(body, G.box(0.05, 0.06, 2.0), gold, [sd * 0.57, 0.42, -0.05]));
    for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => { add(body, G.box(0.04, 0.12, 0.16), glowM('#0a0a0a'), [sd * 0.59, 0.05, -0.6 + i * 0.4]); add(body, G.sph(0.1, 8, 6), hol, [sd * 0.62, 0.05, -0.6 + i * 0.4]); });
    halo(body, [0, 0, 0], 2.8, '#9a9ab0', 0.2);
    const mast = grp(body, [0, 0.42, 0.1]); add(mast, G.cyl(0.05, 0.06, 1.8, 8), hull, [0, 0.9, 0]); add(mast, G.cyl(0.03, 0.03, 1.2, 6), hull, [0, 1.5, 0], [0, 0, PI / 2]);
    add(mast, G.ext([[-0.55, 0], [0.55, 0], [0.45, -0.9], [0.1, -0.7], [-0.2, -1.0], [-0.5, -0.8]], 0.01, 0), sail, [0, 1.5, 0.02]);
    add(mast, G.box(0.25, 0.18, 0.01), gold, [0, 1.75, 0.03]); add(body, G.cone(0.22, 0.6, 6), gold, [0, 0.05, 1.3], [PI / 2, 0, 0]);
    eyes(body, [[0.2, 0.15, 1.1], [-0.2, 0.15, 1.1]], 0.05, '#e8e8ff');
    const legs = []; for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, z = 0.6 - Math.floor(i / 2) * 0.6, L = grp(body, [sd * 0.5, -0.2, z]); L.userData = { sd, i }; legs.push(L); }
    return { body, mast, legs, iron, gold };
  },
  pose(s, an, p) {
    let y = 1.2, roll = 0, pitch = 0;
    if (an === 'stance') { roll = wave(p) * 0.04; y += wave(p) * 0.03; }
    if (an === 'run') { roll = wave(p) * 0.06; pitch = 0.06; y += Math.abs(wave(p, 2)) * 0.06; }
    if (an === 'swing') { const k = strike(p); pitch = k * 0.25; s.body.position.z = Math.max(0, k) * 0.35; } else s.body.position.z = 0;
    if (an === 'cast') { y += p * 0.25; roll = 0; }
    s.body.position.y = y; s.body.rotation.z = roll; s.body.rotation.x = pitch; s.mast.rotation.z = -roll;
    s.legs.forEach(L => rebuild(L, g => { const { sd, i } = L.userData, ph = (Math.floor(i / 2) % 2 ? 0.5 : 0) + (sd > 0 ? 0.25 : 0), st = an === 'run' ? wave(p, 1, ph) : 0, lift = an === 'run' ? Math.max(0, wave(p, 1, ph + 0.25)) * 0.3 : 0;
      const end = [sd * 0.7, -y + 0.25 + lift, st * 0.35 - (an === 'cast' ? 0 : 0)]; chain(g, [[0, 0, 0], [sd * 0.55, 0.15, st * 0.1], end], 0.1, s.iron);
      const a = grp(g, end); add(a, G.cyl(0.03, 0.03, 0.4, 6), s.iron, [0, -0.05, 0]); add(a, G.tor(0.17, 0.035, 6, 14, PI), s.iron, [0, -0.2, 0], [0, PI / 2, PI]); }));
  }
};

/* The Lamp Eater: a tall grey wading bird of a thing, beak like shears, the lamps it swallowed glowing down its long throat */
DEF.a16_lampeater = {
  h: 124, R: 2.3, cy: 1.4,
  build(r) {
    const skin = m('#8a8a90', { kind: 'flesh', rough: 0.7, seed: 260 }), feath = m('#5a5a64', { kind: 'cloth', rough: 1, side: 1 }), beak = m('#2a2a2e', { metal: 0.6, rough: 0.3 }), lampG = glowM('#ffd080');
    const body = grp(r, [0, 1.45, 0]);
    add(body, lump(G.sph(0.45, 18, 14), 0.04, 3, 261), skin, [0, 0, -0.1], [0, 0, 0], [0.9, 0.85, 1.35]);
    for (let i = 0; i < 10; i++) add(body, G.box(0.12, 0.01, 0.55), feath, [Math.sin(i * 0.6 - 2.7) * 0.4, 0.1 + Math.cos(i * 0.6) * 0.05, -0.55], [0.4, Math.sin(i * 0.6 - 2.7) * 0.4, 0]);
    const neck = grp(body, [0, 0.2, 0.4]); const nk = []; let cur = neck;
    for (let i = 0; i < 4; i++) { add(cur, G.cap(0.1 - i * 0.012, 0.25, 8), skin, [0, 0.15, 0]); add(cur, G.sph(0.06, 8, 6), lampG, [0, 0.13, 0.06]); const nx = grp(cur, [0, 0.3, 0]); nk.push(cur); cur = nx; }
    halo(neck, [0, 0.5, 0.1], 1.6, '#ffc060', 0.3);
    const head = grp(cur); add(head, lump(G.sph(0.13, 12, 10), 0.02, 5, 262), skin, [0, 0.05, 0]); eyes(head, [[0.08, 0.08, 0.05], [-0.08, 0.08, 0.05]], 0.02, '#e8f0ff');
    const up = grp(head, [0, 0.05, 0.1]); add(up, G.cone(0.06, 0.7, 6), beak, [0, 0, 0.35], [PI / 2, 0, 0], [1, 0.6, 1]); const lo = grp(head, [0, 0.0, 0.1]); add(lo, G.cone(0.05, 0.6, 6), beak, [0, 0, 0.3], [PI / 2, 0, 0], [1, 0.5, 1]);
    const legs = [-1, 1].map(sd => { const L = limb(body, [sd * 0.2, -0.25, 0], 0.65, 0.75, 0.04, 0.03, beak, G.ext([[0, 0.15], [0.1, -0.15], [-0.1, -0.15]], 0.02, 0)); return L; });
    const wings = [-1, 1].map(sd => { const w = grp(body, [sd * 0.38, 0.15, 0]); for (let i = 0; i < 6; i++) add(w, G.box(0.1, 0.01, 0.6 - i * 0.04), feath, [sd * (0.1 + i * 0.1), -i * 0.05, -0.1], [0.1, 0, sd * 0.2]); return w; });
    return { body, neck, nk, head, up, lo, legs, wings };
  },
  pose(s, an, p) {
    let y = 1.45, pitch = 0, jaw = 0.1; s.legs.forEach(L => { L.root.rotation.x = 0.3; L.knee.rotation.x = -0.6; }); s.nk.forEach((n, i) => n.rotation.x = [0.2, -0.3, -0.2, 0.6][i]);
    if (an === 'stance') { y += wave(p) * 0.02; s.neck.rotation.y = wave(p) * 0.25; jaw = wave(p, 2) > 0.7 ? 0.3 : 0.08; }
    if (an === 'run') { s.legs.forEach((L, i) => { L.root.rotation.x = 0.3 + wave(p, 1, i * 0.5) * 0.7; L.knee.rotation.x = -0.6 - Math.max(0, wave(p, 1, i * 0.5 + 0.25)) * 0.7; }); pitch = 0.25; y += Math.abs(wave(p, 2)) * 0.06; s.neck.rotation.y = 0; }
    if (an === 'swing') { const k = strike(p); s.nk[0].rotation.x = 0.2 + k * 0.8; s.nk[3].rotation.x = 0.6 + Math.max(0, k) * 0.5; jaw = k < 0 ? -k * 0.8 : Math.max(0, 0.4 - k); }
    if (an === 'cast') { s.nk[0].rotation.x = -0.4 * p; jaw = p * 0.6; s.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * p * 1.0); } else s.wings.forEach(w => w.rotation.z = 0);
    s.up.rotation.x = -jaw / 2; s.lo.rotation.x = jaw / 2; s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* The Empty Scale: the last enemy. A colossal black-and-gold scale with arms; its pans hold holes where things should be */
DEF.a16_scale = {
  h: 132, R: 2.6, cy: 1.55,
  build(r) {
    const gold = M.gold(), black = m('#16141c', { metal: 0.9, rough: 0.25 }), voidM = glowM('#000000'), rim = glowM('#e8e0ff');
    const g = grp(r);
    add(g, G.cyl(0.55, 0.85, 0.35, 8), black, [0, 0.4, 0]); add(g, G.tor(0.7, 0.04, 6, 8), gold, [0, 0.55, 0], [PI / 2, 0, PI / 8]);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(g, G.cone(0.05, 0.5, 4), gold, [Math.cos(a) * 0.75, 0.25, Math.sin(a) * 0.75], [PI, 0, 0]); }
    const post = grp(g, [0, 0.6, 0]); add(post, G.cyl(0.13, 0.2, 1.6, 8), black, [0, 0.8, 0]); for (let i = 0; i < 4; i++) add(post, G.tor(0.18, 0.03, 6, 8), gold, [0, 0.2 + i * 0.4, 0], [PI / 2, 0, 0]);
    const top = grp(post, [0, 1.65, 0]); add(top, G.sph(0.3, 18, 14), black); add(top, G.sph(0.18, 14, 10), voidM, [0, 0, 0.18], [0, 0, 0], [1, 1, 0.5]); add(top, G.tor(0.2, 0.02, 6, 20), rim, [0, 0, 0.21]);
    halo(top, [0, 0, 0.3], 1.4, '#c8b8ff', 0.45); add(top, G.cone(0.14, 0.5, 6), gold, [0, 0.45, 0]);
    const beam = grp(top, [0, 0.1, 0]); add(beam, G.box(2.6, 0.1, 0.12), gold); [-1, 1].forEach(sd => add(beam, G.cone(0.07, 0.25, 6), gold, [sd * 1.35, 0, 0], [0, 0, -sd * PI / 2]));
    const pans = [-1, 1].map(sd => { const h = grp(beam, [sd * 1.15, 0, 0]); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; add(h, G.cyl(0.008, 0.008, 0.9, 3), gold, [Math.cos(a) * 0.18, -0.45, Math.sin(a) * 0.18], [Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]); }
      add(h, G.lathe([[0.001, -1.0], [0.38, -0.94], [0.45, -0.84]], 24), m('#16141c', { metal: 0.9, rough: 0.25, side: 1 })); add(h, G.cyl(0.32, 0.32, 0.01, 20), voidM, [0, -0.9, 0]); add(h, G.tor(0.33, 0.015, 4, 24), rim, [0, -0.9, 0], [PI / 2, 0, 0]); return h; });
    const arms = [-1, 1].map(sd => { const sh = grp(post, [sd * 0.2, 1.2, 0]); add(sh, G.cyl(0.05, 0.04, 0.8, 6), black, [sd * 0.38, -0.05, 0], [0, 0, sd * 1.3]); const el = grp(sh, [sd * 0.78, -0.15, 0]); add(el, G.sph(0.06, 8, 6), gold); add(el, G.cyl(0.04, 0.03, 0.7, 6), black, [0, -0.35, 0]);
      const hand = grp(el, [0, -0.72, 0]); for (let i = 0; i < 3; i++) add(hand, G.cone(0.025, 0.25, 4), gold, [(i - 1) * 0.05, -0.1, 0], [PI, 0, (i - 1) * 0.3]); return { sh, el, sd }; });
    return { g, post, beam, pans, arms, top };
  },
  pose(s, an, p) {
    let tip = 0, y = 0.6; s.arms.forEach(A => { A.sh.rotation.set(0, 0, 0); A.el.rotation.set(0.3, 0, 0); });
    if (an === 'stance') { tip = wave(p) * 0.08; y += wave(p) * 0.03; }
    if (an === 'run') { tip = wave(p, 2) * 0.15; s.g.position.y = Math.abs(wave(p, 2)) * 0.05; s.arms.forEach(A => A.sh.rotation.x = 0.4); } else s.g.position.y = 0;
    if (an === 'swing') { const k = strike(p); tip = k * 0.5; s.arms.forEach(A => { A.sh.rotation.x = -1.6 * (k < 0 ? -k / 0.6 : Math.max(0, 1 - k)); A.el.rotation.x = 0.1; }); }
    if (an === 'cast') { s.arms.forEach(A => { A.sh.rotation.z = A.sd * p * 0.9; A.el.rotation.x = -p * 0.6; }); y += p * 0.2; s.top.scale.setScalar(1 + p * 0.25); } else s.top.scale.setScalar(1);
    s.post.position.y = y; s.beam.rotation.z = tip; s.pans.forEach(h => h.rotation.z = -tip);
  }
};

/* ================= late-game enemies (ids e_<type>, go to ASC.ENB) ================= */
/* Gold guard: Calder soldier in gold half-plate, a brass weight on a chain */
DEF.e_goldguard = {
  h: 66, R: 1.5, cy: 0.9,
  build(r) {
    const gold = M.gold(), cloth = M.cloth('#6a1a24'), dark = M.dark(), skin = M.flesh('#c89878');
    const s = biped(r, { hip: 0.82, shW: 0.3, shY: 0.78, ua: 0.33, fa: 0.3, th: 0.38, sh: 0.38, lean: 0.06, armOut: 0.18, legW: 0.14,
      pelvis: h => { add(h, G.cyl(0.18, 0.24, 0.22, 10), cloth); add(h, G.box(0.22, 0.35, 0.03), cloth, [0, -0.22, 0.16]); },
      torso: t => { add(t, G.lathe([[0.18, 0], [0.22, 0.3], [0.27, 0.62], [0.15, 0.75], [0.001, 0.77]], 12), gold); [-1, 1].forEach(sd => add(t, G.sph(0.13, 10, 8), gold, [sd * 0.3, 0.7, 0], [0, 0, 0], [1.2, 0.6, 1])); add(t, G.box(0.03, 0.4, 0.02), dark, [0, 0.38, 0.25]); },
      neck: [0, 0.82, 0.02],
      head: h => { add(h, G.sph(0.11, 12, 10), skin, [0, 0.08, 0.01]); add(h, G.lathe([[0.001, 0.26], [0.1, 0.24], [0.14, 0.12], [0.14, 0.04]], 12), gold); add(h, G.box(0.02, 0.12, 0.25), cloth, [0, 0.3, -0.02]); },
      arm: (a, sd) => { add(a.sh, G.cap(0.06, 0.2, 6), gold, [0, -0.15, 0]); add(a.el, G.cap(0.055, 0.18, 6), skin, [0, -0.14, 0]); add(a.hand, G.sph(0.06, 6, 5), dark); if (sd > 0) a.hand.userData.f = grp(a.hand); else add(a.hand, G.cyl(0.18, 0.18, 0.03, 16), gold, [-0.03, 0, 0.06], [0, 0, PI / 2]); },
      leg: (L, sd) => { add(L.root, G.cap(0.07, 0.24, 6), cloth, [0, -0.18, 0]); add(L.knee, G.cyl(0.07, 0.09, 0.3, 8), gold, [0, -0.15, 0]); add(L.foot, G.box(0.11, 0.06, 0.2), dark, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; s.iron = M.iron(); s.gold = gold; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); const f = s.arms[1].hand.userData.f, k = an === 'swing' ? strike(p) : 0;
    rebuild(f, g => { const sw = an === 'stance' ? wave(p) * 0.25 : an === 'run' ? 0.6 + wave(p, 2) * 0.2 : an === 'swing' ? -k * 2.4 : an === 'cast' ? p * TAU : 0, L = 0.5, end = [Math.sin(an === 'cast' ? sw : 0) * L, -L * Math.cos(sw), Math.sin(an === 'cast' ? 0 : sw) * L];
      chain(g, [[0, 0, 0], [end[0] * 0.5, end[1] * 0.5, end[2] * 0.5], end], 0.05, s.iron); add(g, G.lathe([[0.001, -0.1], [0.1, -0.09], [0.11, 0.04], [0.05, 0.1], [0.001, 0.11]], 12), s.gold, end); }); }
};

/* Chainbound sailor: hunched, iron collar, broken chain wrapped round one fist, a hook on the end */
DEF.e_chainbound = {
  h: 70, R: 1.6, cy: 0.85,
  build(r) {
    const skin = M.flesh('#9a7458'), rag = M.cloth('#4a4a50'), iron = M.iron(), rust = M.rust();
    const s = biped(r, { hip: 0.78, shW: 0.38, shY: 0.72, ua: 0.4, fa: 0.36, th: 0.36, sh: 0.38, lean: 0.35, armOut: 0.25, legW: 0.17,
      pelvis: h => add(h, G.cyl(0.2, 0.26, 0.25, 10), rag),
      torso: t => { add(t, lump(G.sph(0.34, 16, 12), 0.03, 3, 300), skin, [0, 0.45, 0], [0, 0, 0], [1.2, 1.1, 0.95]); add(t, G.box(0.5, 0.3, 0.4), rag, [0, 0.2, 0]); add(t, G.tor(0.17, 0.05, 6, 14), iron, [0, 0.76, 0.06], [PI / 2 - 0.3, 0, 0]); chain(t, [[0.1, 0.74, 0.2], [0.3, 0.5, 0.35], [0.1, 0.25, 0.38]], 0.06, rust); },
      neck: [0, 0.8, 0.14],
      head: h => { add(h, lump(G.sph(0.14, 12, 10), 0.02, 5, 301), skin, [0, 0.06, 0]); add(h, G.cyl(0.15, 0.15, 0.05, 12, 1, true), rag, [0, 0.13, 0]); eyes(h, [[0.05, 0.08, 0.12], [-0.05, 0.08, 0.12]], 0.018, '#e8d0a0'); },
      arm: (a, sd) => { add(a.sh, lump(G.cap(0.1, 0.28, 8), 0.02, 4, 302 + sd), skin, [0, -0.2, 0]); add(a.el, lump(G.cap(0.09, 0.26, 8), 0.02, 4, 304 + sd), skin, [0, -0.18, 0]); add(a.el, G.cyl(0.12, 0.12, 0.12, 10), iron, [0, -0.26, 0]); add(a.hand, G.sph(0.09, 8, 6), skin);
        if (sd > 0) { const c = grp(a.hand); chain(c, [[0, 0, 0], [0.05, -0.2, 0.1], [0, -0.42, 0.15]], 0.05, rust); add(c, G.tor(0.09, 0.02, 4, 10, PI * 1.3), iron, [0, -0.52, 0.15], [0, PI / 2, 0]); } },
      leg: (L, sd) => { add(L.root, G.cap(0.1, 0.22, 8), rag, [0, -0.18, 0]); add(L.knee, G.cap(0.08, 0.24, 8), skin, [0, -0.17, 0]); add(L.knee, G.cyl(0.09, 0.09, 0.08, 8), iron, [0, -0.32, 0]); add(L.foot, G.box(0.12, 0.06, 0.2), skin, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); }
};

/* Weigher: a robed scale-mage, hood and veil, a small brass scale held up in one hand, weights hanging at the belt */
DEF.e_weigher = {
  h: 70, R: 1.5, cy: 0.9,
  build(r) {
    const robe = m('#a89468', { kind: 'cloth', rough: 0.95, side: 1 }), trim = M.gold(), dark = M.dark(), brass = M.brass();
    const s = biped(r, { hip: 0.8, shW: 0.24, shY: 0.75, ua: 0.33, fa: 0.3, th: 0.38, sh: 0.38, lean: 0.04, armOut: 0.2, legW: 0.1,
      pelvis: h => { add(h, G.lathe([[0.15, 0.1], [0.28, -0.4], [0.36, -0.78], [0.33, -0.8], [0.12, 0.08]], 14), robe); add(h, G.tor(0.34, 0.015, 4, 20), trim, [0, -0.76, 0], [PI / 2, 0, 0]);
        for (let i = 0; i < 3; i++) add(h, G.lathe([[0.001, -0.05], [0.04, -0.045], [0.045, 0.02], [0.02, 0.05], [0.001, 0.05]], 8), brass, [Math.sin(i * 0.8 - 0.8) * 0.19, -0.08 - i * 0.03, Math.cos(i * 0.8 - 0.8) * 0.19]); },
      torso: t => { add(t, G.lathe([[0.14, 0], [0.19, 0.4], [0.2, 0.68], [0.08, 0.8], [0.001, 0.8]], 12), robe); add(t, G.box(0.05, 0.6, 0.02), trim, [0, 0.36, 0.18]); },
      neck: [0, 0.8, 0.02],
      head: h => { add(h, G.lathe([[0.001, 0.32], [0.08, 0.3], [0.15, 0.15], [0.15, -0.02], [0.13, -0.04]], 12), robe); add(h, G.sph(0.09, 10, 8), m('#0a0806'), [0, 0.1, 0.06]); add(h, G.box(0.16, 0.12, 0.01), m('#e8e0c8', { op: 0.6, side: 1 }), [0, 0.05, 0.15]); eyes(h, [[0.035, 0.12, 0.13], [-0.035, 0.12, 0.13]], 0.014, '#ffe090'); },
      arm: (a, sd) => { add(a.sh, G.lathe([[0.04, 0], [0.08, -0.2], [0.1, -0.34]], 10), robe); add(a.el, G.cap(0.035, 0.2, 6), robe, [0, -0.12, 0]); add(a.hand, G.sph(0.04, 6, 5), m('#c8a888'));
        if (sd > 0) { const sc = grp(a.hand, [0, 0.02, 0.05]); add(sc, G.cyl(0.008, 0.008, 0.3, 4), brass, [0, 0.15, 0]); const bm = grp(sc, [0, 0.3, 0]); add(bm, G.box(0.3, 0.015, 0.015), brass); [-1, 1].forEach(k => { add(bm, G.cyl(0.004, 0.004, 0.15, 3), dark, [k * 0.14, -0.075, 0]); add(bm, G.cyl(0.05, 0.04, 0.012, 10), brass, [k * 0.14, -0.15, 0]); }); add(sc, G.sph(0.025, 6, 5), glowM('#ffe090'), [0, 0.3, 0.02]); a.hand.userData.bm = bm; } },
      leg: (L, sd) => { add(L.foot, G.box(0.08, 0.04, 0.14), dark, [0, 0.02, 0.06]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p, { bob: 1.5 }); const bm = s.arms[1].hand.userData.bm; bm.rotation.z = an === 'cast' ? wave(p, 2) * 0.4 : wave(p) * 0.2;
    if (an === 'cast') { s.arms[1].sh.rotation.x = -1.6 - p * 0.6; s.arms[1].el.rotation.x = -0.3; } }
};

/* Lampless: a crawling grey thing from the dark, long arms, a round mouth that glows faintly when it eats light */
DEF.e_lampless = {
  h: 60, R: 1.5, cy: 0.6,
  build(r) {
    const skin = m('#6a6a72', { kind: 'flesh', rough: 0.7, seed: 310 }), dark = glowM('#0a0a0e');
    const body = grp(r, [0, 0.5, 0]);
    add(body, lump(G.cap(0.18, 0.5, 10), 0.03, 4, 311), skin, [0, 0.1, 0], [PI / 2 - 0.4, 0, 0]);
    for (let i = 0; i < 5; i++) add(body, G.sph(0.04, 6, 5), skin, [0, 0.27 - i * 0.02, -0.15 + i * 0.1]);
    const head = grp(body, [0, 0.3, 0.4]); add(head, lump(G.sph(0.15, 12, 10), 0.02, 5, 312), skin, [0, 0, 0], [0, 0, 0], [0.9, 0.9, 1.1]);
    add(head, G.cyl(0.08, 0.08, 0.03, 12), dark, [0, -0.02, 0.15], [PI / 2, 0, 0]); add(head, G.tor(0.08, 0.015, 4, 12), glowM('#a8b0d0'), [0, -0.02, 0.16]);
    for (let i = 0; i < 6; i++) add(head, G.sph(0.012, 4, 3), glowM('#e8ecff'), [Math.sin(i * 1.1) * 0.08, 0.08 + (i % 2) * 0.02, 0.12]);
    const limbs = []; [[0.15, 0.25, 0.6], [-0.15, 0.25, 0.6], [0.14, 0.0, 0.45], [-0.14, 0.0, 0.45]].forEach(([x, z, l], i) => { const L = limb(body, [x, 0.05, z - 0.1], l, l * 0.9, 0.04, 0.03, skin, G.box(0.06, 0.02, 0.12)); L.root.rotation.z = x > 0 ? 1.2 : -1.2; L.knee.rotation.z = x > 0 ? -1.3 : 1.3; L.base = i < 2 ? -0.6 : 0.6; limbs.push(L); });
    return { body, head, limbs };
  },
  pose(s, an, p) {
    s.limbs.forEach((L, i) => { L.root.rotation.x = L.base; L.knee.rotation.x = 0; }); let y = 0.5, pitch = 0;
    if (an === 'stance') { y += wave(p) * 0.02; s.head.rotation.y = wave(p) * 0.3; }
    if (an === 'run') { s.limbs.forEach((L, i) => L.root.rotation.x = L.base + wave(p, 1, (i % 2) * 0.5 + (i < 2 ? 0 : 0.25)) * 0.7); y += Math.abs(wave(p, 2)) * 0.04; }
    if (an === 'swing') { const k = strike(p); pitch = k * 0.4; s.limbs[0].root.rotation.x = s.limbs[1].root.rotation.x = -0.6 - Math.max(0, -k) * 1.5 + Math.max(0, k) * 1.2; s.head.scale.setScalar(1 + Math.max(0, k) * 0.2); } else s.head.scale.setScalar(1);
    if (an === 'cast') { pitch = -p * 0.5; y += p * 0.1; }
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* Deep eel: a long glowing eel that swims through the air, frilled fins, light running down its sides */
DEF.e_deepeel = {
  h: 54, R: 1.6, cy: 0.6,
  build(r) {
    const skin = m('#2a4a6a', { kind: 'scale', rough: 0.3, seed: 320, glow: '#1a4a7a', gi: 0.5 }), lite = m('#a8f4ff', { glow: '#60e0ff', gi: 2 }), fin = m('#4ab0e0', { op: 0.6, side: 1, glow: '#2a90c0', gi: 0.8 });
    const s = serpent(r, { r0: 0.1, mat: skin, seg: 40, taper: f => 0.3 + 0.7 * Math.sin(Math.min(1, f * 1.2) * PI * 0.5),
      head: h => { add(h, lump(G.sph(0.14, 12, 10), 0.01, 5, 321), skin, [0, 0, 0.06], [0, 0, 0], [0.85, 0.7, 1.4]); eyes(h, [[0.07, 0.04, 0.12], [-0.07, 0.04, 0.12]], 0.025, '#e8ffff');
        const jaw = grp(h, [0, -0.04, 0.05]); add(jaw, G.cone(0.08, 0.2, 8), skin, [0, -0.01, 0.1], [PI / 2, 0, 0], [1, 0.4, 1]); h.userData.jaw = jaw; halo(h, [0, 0, 0], 0.6, '#70e0ff', 0.4); },
      extra: (g, cu) => { for (let i = 0; i < 14; i++) { const t = 0.08 + i * 0.065, q = cu.getPointAt(t); add(g, G.sph(0.02, 5, 4), lite, [q.x, q.y + 0.06, q.z]); }
        for (let i = 0; i < 5; i++) { const t = 0.2 + i * 0.14, q = cu.getPointAt(t), tg = cu.getTangentAt(t); const f = add(g, G.ext([[0, 0], [0.12, 0.05], [0.05, -0.1]], 0.005, 0), fin, [q.x, q.y + 0.08, q.z]); f.rotation.y = Math.atan2(tg.x, tg.z) + PI / 2; } } });
    return s;
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, lift = an === 'cast' ? p * 0.3 : 0;
    const pts = []; for (let j = 0; j <= 8; j++) { const f = j / 8; pts.push([Math.sin(f * 5 - p * TAU * sp) * 0.22 * (1.1 - f * 0.6) * (an === 'swing' && k > 0 ? 0.3 : 1), 0.45 + Math.sin(p * TAU + f) * 0.05 + f * lift, -0.8 + f * 1.2 + Math.max(0, k) * f * 0.5 - Math.max(0, -k) * f * 0.2]); }
    serpentPose(s, pts); s.head.userData.jaw.rotation.x = an === 'swing' ? Math.max(0, -k) * 0.9 : 0.1;
  }
};

/* Hollowling: a small grey person-shape with nothing inside, ash drifting off it, a hole where the heart should be */
DEF.e_hollowling = {
  h: 58, R: 1.3, cy: 0.7,
  build(r) {
    const ash = m('#9a9894', { kind: 'stone', rough: 1, seed: 330 }), hole = glowM('#000000');
    const s = biped(r, { hip: 0.62, shW: 0.2, shY: 0.6, ua: 0.28, fa: 0.26, th: 0.3, sh: 0.3, lean: 0.12, armOut: 0.15, legW: 0.08,
      pelvis: h => add(h, lump(G.sph(0.13, 10, 8), 0.02, 5, 331), ash, [0, 0, 0], [0, 0, 0], [1.1, 0.8, 0.8]),
      torso: t => { add(t, lump(G.tor(0.13, 0.08, 8, 14), 0.02, 5, 332), ash, [0, 0.35, 0], [0, 0, 0], [1, 1.3, 0.9]); add(t, G.sph(0.1, 10, 8), hole, [0, 0.35, 0], [0, 0, 0], [1, 1.2, 0.4]); add(t, lump(G.sph(0.15, 10, 8), 0.02, 5, 333), ash, [0, 0.55, 0], [0, 0, 0], [1.4, 0.5, 0.8]); },
      neck: [0, 0.64, 0.02],
      head: h => { add(h, lump(G.sph(0.11, 10, 8), 0.015, 6, 334), ash, [0, 0.07, 0], [0, 0, 0], [0.9, 1.1, 1]); add(h, G.sph(0.025, 5, 4), hole, [0.04, 0.08, 0.09]); add(h, G.sph(0.025, 5, 4), hole, [-0.04, 0.08, 0.09]); },
      arm: (a) => { add(a.sh, G.cap(0.035, 0.2, 6), ash, [0, -0.14, 0]); add(a.el, G.cap(0.03, 0.2, 6), ash, [0, -0.13, 0]); },
      leg: (L) => { add(L.root, G.cap(0.045, 0.2, 6), ash, [0, -0.15, 0]); add(L.knee, G.cap(0.04, 0.2, 6), ash, [0, -0.14, 0]); } });
    s.fl = []; for (let i = 0; i < 10; i++) s.fl.push(add(r, G.box(0.03, 0.003, 0.025), ash));
    return s;
  },
  pose(s, an, p) { bipedPose(s, an, p, { bob: 2 }); if (an === 'swing') { s.arms.forEach(a => { a.sh.rotation.z = a.sd * (0.3 + Math.max(0, strike(p)) * 1.4); a.sh.rotation.x = 0; }); }
    s.fl.forEach((f, i) => { const q = ((i / 10) + p * 0.5) % 1, a = i * 2.4; f.position.set(Math.cos(a) * (0.15 + q * 0.3), 0.3 + q * 0.9, Math.sin(a) * (0.15 + q * 0.3)); f.rotation.set(q * 5, i, 0); }); }
};

/* Siege marine: a fleet boarder in a black coat and gold-trimmed helm, grapple hook in one hand, cutlass in the other */
DEF.e_siegemarine = {
  h: 68, R: 1.5, cy: 0.9,
  build(r) {
    const coat = M.cloth('#22242c'), gold = M.gold(), steel = m('#c8ccd4', { metal: 0.9, rough: 0.25 }), skin = M.flesh('#b88868'), leather = M.cloth('#4a3424'), iron = M.iron();
    const s = biped(r, { hip: 0.82, shW: 0.27, shY: 0.75, ua: 0.33, fa: 0.3, th: 0.38, sh: 0.38, lean: 0.1, armOut: 0.2, legW: 0.12,
      pelvis: h => { add(h, G.lathe([[0.17, 0.05], [0.22, -0.2], [0.26, -0.4], [0.15, 0.05]], 12), coat); add(h, G.tor(0.18, 0.02, 4, 16), leather, [0, 0, 0], [PI / 2, 0, 0]); },
      torso: t => { add(t, G.lathe([[0.17, 0], [0.2, 0.35], [0.23, 0.62], [0.12, 0.75], [0.001, 0.76]], 12), coat); add(t, G.box(0.02, 0.6, 0.02), gold, [0.06, 0.35, 0.21]); for (let i = 0; i < 4; i++) add(t, G.sph(0.015, 5, 4), gold, [-0.04, 0.2 + i * 0.13, 0.21]);
        add(t, G.tube([[-0.2, 0.68, 0.05], [0.05, 0.4, 0.22], [0.2, 0.05, 0.12]], 0.025, 10, 4), leather); },
      neck: [0, 0.8, 0.02],
      head: h => { add(h, G.sph(0.1, 10, 8), skin, [0, 0.07, 0.01]); add(h, G.lathe([[0.001, 0.22], [0.1, 0.2], [0.13, 0.1], [0.17, 0.06], [0.17, 0.04]], 14), iron, [0, 0, 0]); add(h, G.tor(0.13, 0.012, 4, 16), gold, [0, 0.08, 0], [PI / 2, 0, 0]); add(h, G.box(0.12, 0.02, 0.02), m('#3a2a20'), [0, 0.02, 0.09]); },
      arm: (a, sd) => { add(a.sh, G.cap(0.055, 0.2, 6), coat, [0, -0.15, 0]); add(a.el, G.cap(0.05, 0.18, 6), coat, [0, -0.14, 0]); add(a.hand, G.sph(0.05, 6, 5), skin);
        if (sd > 0) { add(a.hand, G.box(0.03, 0.04, 0.5), steel, [0, 0, 0.27], [0, 0, 0]); add(a.hand, G.box(0.12, 0.03, 0.03), gold, [0, 0, 0.03]); }
        else { add(a.hand, G.cyl(0.01, 0.01, 0.25, 4), leather, [0, -0.12, 0]); [0, 1, 2].forEach(k => add(a.hand, G.tor(0.06, 0.012, 4, 8, PI), iron, [0, -0.26, 0], [0, k * TAU / 3, PI])); } },
      leg: (L) => { add(L.root, G.cap(0.06, 0.24, 6), m('#3a3a44', { kind: 'cloth' }), [0, -0.18, 0]); add(L.knee, G.cyl(0.06, 0.07, 0.32, 8), leather, [0, -0.15, 0]); add(L.foot, G.box(0.1, 0.06, 0.18), leather, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); if (an === 'cast') { s.hip.position.y += Math.sin(p * PI) * 0.35; s.legs.forEach(L => { L.root.rotation.x = -0.8; L.knee.rotation.x = 1.2; }); s.arms[0].sh.rotation.x = -2.4; } }
};

/* Taker: a small brass machine on three legs, a glass globe full of drunk light, a nozzle that drinks */
DEF.e_taker = {
  h: 66, R: 1.5, cy: 0.75,
  build(r) {
    const brass = M.brass(), iron = M.iron(), glass = m('#d8f8ff', { op: 0.35, rough: 0.05, side: 1 }), lite = glowM('#a8f0ff');
    const legs = []; for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; const L = limb(r, [Math.sin(a) * 0.15, 0.62, Math.cos(a) * 0.15], 0.38, 0.38, 0.035, 0.03, iron, G.cyl(0.06, 0.08, 0.03, 6)); L.root.rotation.order = 'YXZ'; L.root.rotation.y = a; L.root.rotation.x = -0.55; L.knee.rotation.x = 0.75; legs.push(L); }
    const body = grp(r, [0, 0.65, 0]); add(body, G.cyl(0.24, 0.2, 0.12, 12), brass, [0, 0, 0]);
    add(body, G.sph(0.24, 16, 12), glass, [0, 0.28, 0]); const core = add(body, G.sph(0.14, 12, 10), lite, [0, 0.26, 0]); halo(body, [0, 0.27, 0], 0.9, '#8ae8ff', 0.45);
    add(body, G.tor(0.24, 0.02, 4, 18), brass, [0, 0.28, 0], [PI / 2, 0, 0]); add(body, G.cyl(0.05, 0.08, 0.06, 8), brass, [0, 0.53, 0]);
    const noz = grp(body, [0, 0.15, 0.2]); add(noz, G.tube([[0, 0, 0], [0, 0.0, 0.15], [0, -0.05, 0.3]], 0.04, 10, 6), brass); add(noz, G.lathe([[0.03, 0], [0.05, 0.04], [0.09, 0.1]], 12), brass, [0, -0.05, 0.32], [PI / 2, 0, 0]);
    return { body, legs, core, noz };
  },
  pose(s, an, p) {
    s.legs.forEach(L => { L.root.rotation.x = -0.55; L.knee.rotation.x = 0.75; }); s.core.scale.setScalar(1 + wave(p, 2) * 0.1); s.noz.rotation.x = 0;
    if (an === 'run') { s.legs.forEach((L, i) => L.root.rotation.x = -0.55 + wave(p, 1, i / 3) * 0.4); s.body.position.y = 0.65 + Math.abs(wave(p, 3)) * 0.03; } else s.body.position.y = 0.65;
    if (an === 'swing' || an === 'cast') { const q = an === 'cast' ? p : Math.max(0, strike(p)); s.core.scale.setScalar(1 + q * 0.5); s.noz.rotation.x = -q * 0.4; }
  }
};

/* The Gold Commodore: the last gold officer of the fleet, long gold-braided coat, tricorne, swinging the flagship's spare Taker cage on a chain */
DEF.a13_commodore = {
  h: 112, R: 2.3, cy: 1.2,
  build(r) {
    const coat = m('#2a1e3a', { kind: 'cloth', rough: 0.85, side: 1 }), gold = M.gold(), skin = M.flesh('#c89878'), boot = M.cloth('#1a1414'), brass = M.brass(), white = M.cloth('#e8e0d0');
    const s = biped(r, { hip: 1.0, shW: 0.42, shY: 0.95, ua: 0.45, fa: 0.42, th: 0.48, sh: 0.48, lean: 0.06, armOut: 0.18, legW: 0.17,
      pelvis: h => { add(h, G.lathe([[0.25, 0.1], [0.34, -0.3], [0.44, -0.7], [0.4, -0.72], [0.22, 0.1]], 16), coat); add(h, G.tor(0.27, 0.035, 4, 16), gold, [0, 0.05, 0], [PI / 2, 0, 0]); },
      torso: t => { add(t, G.lathe([[0.25, 0], [0.3, 0.45], [0.34, 0.85], [0.18, 1.0], [0.001, 1.02]], 14), coat); add(t, G.box(0.2, 0.7, 0.04), white, [0, 0.45, 0.28]);
        for (let i = 0; i < 6; i++) [-1, 1].forEach(sd => add(t, G.sph(0.025, 6, 4), gold, [sd * 0.14, 0.2 + i * 0.12, 0.3]));
        [-1, 1].forEach(sd => { add(t, G.cyl(0.2, 0.22, 0.06, 14), gold, [sd * 0.38, 0.95, 0], [0, 0, sd * 0.3]); for (let i = 0; i < 6; i++) add(t, G.cyl(0.008, 0.008, 0.14, 3), gold, [sd * (0.28 + i * 0.04), 0.86, 0.12]); });
        add(t, G.tube([[-0.3, 0.92, 0.18], [0, 0.55, 0.32], [0.3, 0.2, 0.25]], 0.03, 12, 4), m('#a81a2a', { kind: 'cloth' })); halo(t, [0, 0.5, 0.35], 0.8, '#ffd060', 0.15); },
      neck: [0, 1.06, 0.03],
      head: h => { add(h, G.sph(0.16, 14, 10), skin, [0, 0.08, 0.01]); add(h, G.box(0.18, 0.05, 0.04), m('#d8d0c0'), [0, -0.02, 0.13]);
        const hat = grp(h, [0, 0.22, 0]); add(hat, G.cyl(0.13, 0.15, 0.14, 12), coat, [0, 0.05, 0]); for (let i = 0; i < 3; i++) add(hat, G.box(0.42, 0.12, 0.03), coat, [Math.sin(i * TAU / 3) * 0.12, 0.04, Math.cos(i * TAU / 3) * 0.12], [0.3, i * TAU / 3, 0]);
        add(hat, G.tor(0.2, 0.012, 4, 3), gold, [0, 0.0, 0], [PI / 2, 0, 0]); add(hat, G.sph(0.04, 6, 5), gold, [0, 0.13, 0.12]); eyes(h, [[0.055, 0.1, 0.14], [-0.055, 0.1, 0.14]], 0.02, '#ffe8a0'); },
      arm: (a, sd) => { add(a.sh, G.cap(0.09, 0.3, 8), coat, [0, -0.2, 0]); add(a.el, G.cap(0.085, 0.28, 8), coat, [0, -0.19, 0]); add(a.el, G.cyl(0.1, 0.1, 0.08, 10), gold, [0, -0.34, 0]); add(a.hand, G.sph(0.07, 8, 6), m('#e8e0d0'));
        if (sd > 0) a.hand.userData.f = grp(a.hand); else { add(a.hand, G.cyl(0.02, 0.02, 0.5, 6), gold, [0, 0, 0.2], [PI / 2, 0, 0]); } },
      leg: (L) => { add(L.root, G.cap(0.09, 0.3, 8), white, [0, -0.22, 0]); add(L.knee, G.cyl(0.09, 0.1, 0.45, 10), boot, [0, -0.2, 0]); add(L.foot, G.box(0.13, 0.08, 0.26), boot, [0, -0.01, 0.05]); } });
    s.wpn = 'right'; s.iron = M.iron(); s.brass = brass; s.lite = glowM('#a8f0ff'); return s;
  },
  pose(s, an, p) { bipedPose(s, an, p); const f = s.arms[1].hand.userData.f, k = an === 'swing' ? strike(p) : 0;
    rebuild(f, g => { const sw = an === 'stance' ? wave(p) * 0.2 : an === 'run' ? 0.7 : an === 'swing' ? -k * 2.0 : an === 'cast' ? p * 2.5 : 0, L = 0.8, end = [0, -L * Math.cos(sw), Math.sin(sw) * L];
      chain(g, [[0, 0, 0], [0, end[1] * 0.5, end[2] * 0.5], end], 0.06, s.iron);
      const cg = grp(g, [end[0], end[1] - 0.25, end[2]]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(cg, G.box(0.018, 0.42, 0.018), s.brass, [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2]); }
      add(cg, G.cyl(0.22, 0.22, 0.03, 12), s.brass, [0, 0.21, 0]); add(cg, G.cone(0.22, 0.15, 12), s.brass, [0, 0.3, 0]); add(cg, G.cyl(0.22, 0.22, 0.03, 12), s.brass, [0, -0.21, 0]); add(cg, G.ico(0.09, 1), s.lite); halo(cg, [0, 0, 0], 0.9, '#9ae8ff', 0.5); }); }
};

// ===== PART TWO bodies, group A (acts XVII-XIX, enemies pruner, keeper, ledgerling). Only the group A job edits between these lines. =====
{ /* group A helpers live in this block so they never clash with groups B and C */
/* white enamel plate, steel, cold glow */
const wPlate = (s = 401) => m('#e4e2da', { kind: 'metal', metal: 0.3, rough: 0.36, seed: s });
const wSteel = () => m('#cfd4dc', { kind: 'metal', metal: 0.92, rough: 0.24, seed: 402 });
const dSteel = () => m('#2a2c34', { kind: 'metal', metal: 0.7, rough: 0.4, seed: 403 });
/* lathe that always faces out: three.js wants the profile bottom-to-top, so flip a top-down list */
const lth = (pts, seg) => G.lathe(pts[0][1] > pts[pts.length - 1][1] ? pts.slice().reverse() : pts, seg);
/* swing timing for every group A body: frames ease into the wind-up (0.45, 0.85, 1) and the last frame is the hit.
   k matches kit strike() (negative while winding, 1.3 on the hit) so poses can use either. */
const swg = p => { const hit = p >= 0.99 ? 1 : 0, up = hit ? 0 : Math.min(1, 0.45 + p * 1.65); return { k: hit ? 1.3 : -0.6 * up, up, hit }; };
const bp = (s, an, p) => bipedPose(s, an, an === 'swing' ? (p >= 0.99 ? 1 : swg(p).up / 2) : p);
let RS = 7; const rnd = () => { RS = (RS * 16807) % 2147483647; return RS / 2147483647; };
/* a hook: origin at the eye, the shank hangs down (-y), the bend opens toward +x; L shank, r bend, t thickness */
function hookG(par, mat, o = {}) {
  const L = o.L ?? 0.5, r = o.r ?? 0.18, t = o.t ?? 0.04, g = grp(par, o.p || [0, 0, 0], o.rot || [0, 0, 0]);
  add(g, G.cyl(t, t * 1.1, L, 8), mat, [0, -L / 2, 0]);
  add(g, G.tor(r, t, 8, 22, PI * 1.3), mat, [r, -L, 0], [0, 0, PI]);
  const a = 2.3 * PI, tx = r + r * Cc(a), ty = -L + r * S(a), h = t * 5;
  add(g, G.cone(t * 1.3, h, 8), mat, [tx - 0.809 * h / 2, ty + 0.588 * h / 2, 0], [0, 0, 0.94]);
  add(g, G.tor(t * 1.8, t * 0.55, 6, 12), mat, [0, t, 0], [0, PI / 2, 0]);
  if (o.s) g.scale.setScalar(o.s);
  return g;
}
/* paper with lines of ink, and the striped edge of a page block */
let PAPT, EDGT;
function paperTex() {
  if (PAPT) return PAPT; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#c9b48a'; g.fillRect(0, 0, 256, 256); RS = 11;
  for (let i = 0; i < 400; i++) { g.fillStyle = 'rgba(120,90,50,' + (rnd() * 0.12) + ')'; g.fillRect(rnd() * 256, rnd() * 256, 6 + rnd() * 30, 6 + rnd() * 30); }
  g.fillStyle = 'rgba(160,40,40,.5)'; g.fillRect(16, 0, 2, 256);
  g.fillStyle = 'rgba(24,18,26,.92)';
  for (let y = 10; y < 250; y += 12) { let x = 24; while (x < 240) { const w = 3 + rnd() * 20; g.fillRect(x, y + rnd(), w, 3); x += w + 3 + rnd() * 5; } }
  PAPT = new T.CanvasTexture(c); PAPT.colorSpace = T.SRGBColorSpace; PAPT.wrapS = PAPT.wrapT = T.RepeatWrapping; return PAPT;
}
function edgeTex() {
  if (EDGT) return EDGT; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#cdbb92'; g.fillRect(0, 0, 64, 64); for (let y = 0; y < 64; y += 3) { g.fillStyle = 'rgba(90,66,40,.45)'; g.fillRect(0, y, 64, 1); }
  EDGT = new T.CanvasTexture(c); EDGT.colorSpace = T.SRGBColorSpace; return EDGT;
}
/* vertical folds pressed into a lathe (robes, cloaks): n folds, depth grows downward from y0 */
function folds(geo, n, amt, y0 = 0) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), k = 1 + Math.sin(a * n) * amt * Math.min(1, Math.max(0, (y0 - y) * 1.5)); p.setXYZ(i, x * k, y, z * k); } geo.computeVertexNormals(); return geo; }
const paperM = (o = {}) => new T.MeshStandardMaterial(Object.assign({ map: paperTex(), roughness: 0.92, side: T.DoubleSide }, o));
const edgeM = () => new T.MeshStandardMaterial({ map: edgeTex(), roughness: 0.95 });
/* a closed book: spine on -x, covers top and bottom */
function book(par, w, h, d, cov, pages, trim, pos, rot) {
  const g = grp(par, pos, rot), ct = Math.max(0.03, h * 0.14);
  add(g, G.box(w, ct, d), cov, [0, h / 2 - ct / 2, 0]); add(g, G.box(w, ct, d), cov, [0, -h / 2 + ct / 2, 0]);
  add(g, G.box(w * 0.95, h - ct * 1.6, d * 0.93), pages, [w * 0.02, 0, 0]);
  add(g, G.cyl(h / 2, h / 2, d, 12, 1, false, 0), cov, [-w / 2, 0, 0], [PI / 2, 0, 0], [0.45, 1, 1]);
  if (trim) { add(g, G.box(0.03, h * 1.02, d * 0.08), trim, [-w / 2 - h * 0.2, 0, d * 0.3]); add(g, G.box(0.03, h * 1.02, d * 0.08), trim, [-w / 2 - h * 0.2, 0, -d * 0.3]);
    add(g, G.box(w * 0.18, ct * 1.1, d * 0.18), trim, [w * 0.41, h / 2 - ct / 2, d * 0.41]); add(g, G.box(w * 0.18, ct * 1.1, d * 0.18), trim, [w * 0.41, h / 2 - ct / 2, -d * 0.41]); }
  return g;
}
/* a cloth strip hanging from (0,0,0): rebuilt each pose so it can wave */
function strip(g, len, w, mat, sway, back, n = 5) {
  const pts = []; for (let j = 0; j <= n; j++) { const f = j / n; pts.push([Math.sin(sway + f * 2.2) * 0.06 * f, -f * len, -back * f * f]); }
  const cu = curve(pts), geo = new T.PlaneGeometry(w, 1, 1, n * 2), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const f = 0.5 - pos.getY(i), q = cu.getPointAt(Math.min(1, Math.max(0, f))); pos.setXYZ(i, pos.getX(i) * (1 - f * 0.4) + q.x, q.y, q.z); }
  geo.computeVertexNormals(); return add(g, geo, mat);
}

/* ---------------- Pruner: a white-hooded hook soldier in a grey coat, a gaff hook on a pole, a rope coil at the belt ---------------- */
DEF.e_pruner = {
  h: 66, R: 1.75, cy: 0.95,
  build(r) {
    const hood = M.cloth('#e6e2d8'), grey = M.cloth('#8a8e98'), plate = wPlate(), steel = wSteel(), dark = M.dark(), wood = M.wood('#4a3a2c'), rope = m('#7a6440', { kind: 'cloth', rough: 1, seed: 404 }), eye = '#bff4ff';
    const s = biped(r, { hip: 0.8, shW: 0.27, shY: 0.7, ua: 0.3, fa: 0.28, th: 0.37, sh: 0.38, lean: 0.1, armOut: 0.16, legW: 0.13,
      pelvis: h => { add(h, G.cyl(0.17, 0.22, 0.22, 12), grey); add(h, G.box(0.2, 0.42, 0.03), hood, [0, -0.2, 0.17]); add(h, G.box(0.05, 0.42, 0.035), grey, [0, -0.2, 0.18]); add(h, G.box(0.24, 0.42, 0.03), hood, [0, -0.2, -0.16]);
        add(h, G.tor(0.2, 0.025, 6, 20), dark, [0, 0.08, 0], [PI / 2, 0, 0]); add(h, G.tor(0.065, 0.022, 6, 14), rope, [-0.21, -0.02, 0.02], [0, PI / 2, 0]); add(h, G.tor(0.05, 0.022, 6, 14), rope, [-0.22, -0.04, 0.02], [0, PI / 2, 0]); },
      torso: t => { add(t, lth([[0.17, 0], [0.2, 0.3], [0.24, 0.58], [0.13, 0.72], [0.001, 0.74]], 14), grey);
        add(t, G.sph(0.2, 14, 10), plate, [0, 0.42, 0.06], [0, 0, 0], [1.05, 1.15, 0.7]); add(t, G.box(0.03, 0.26, 0.02), dark, [0, 0.42, 0.2]);
        add(t, lth([[0.09, 0.8], [0.2, 0.74], [0.31, 0.62], [0.33, 0.52], [0.001, 0.5]], 16), hood); },
      neck: [0, 0.8, 0.02],
      head: h => { add(h, G.sph(0.165, 16, 12), hood, [0, 0.09, -0.01], [0, 0, 0], [1, 1.12, 1.15]); add(h, G.sph(0.15, 12, 10), hood, [0, 0.0, -0.08], [0, 0, 0], [1.05, 1.2, 1]); add(h, G.cone(0.08, 0.26, 10), hood, [0, 0.16, -0.2], [-1.35, 0, 0]);
        add(h, G.sph(0.11, 12, 10), dark, [0, 0.06, 0.15], [0, 0, 0], [1, 1.3, 0.45]); add(h, G.tor(0.115, 0.026, 6, 18), hood, [0, 0.06, 0.165], [0, 0, 0], [1, 1.3, 1]);
        eyes(h, [[0.04, 0.09, 0.19], [-0.04, 0.09, 0.19]], 0.016, eye); },
      arm: (a, sd) => { add(a.sh, G.sph(0.09, 10, 8), plate, [0, -0.01, 0], [0, 0, 0], [1.25, 0.75, 1.15]); add(a.sh, G.cap(0.055, 0.18, 6), grey, [0, -0.15, 0]);
        add(a.el, G.cap(0.05, 0.16, 6), grey, [0, -0.13, 0]); add(a.el, G.cyl(0.06, 0.055, 0.12, 8), plate, [0, -0.18, 0]); add(a.hand, G.sph(0.055, 8, 6), hood);
        if (sd > 0) { const w = grp(a.hand, [0, -0.02, 0]); add(w, G.cyl(0.018, 0.018, 0.75, 6), wood, [0, 0, 0.2], [PI / 2, 0, 0]); hookG(w, steel, { L: 0.05, r: 0.085, t: 0.022, p: [0, 0, 0.57], rot: [-PI / 2, PI / 2, 0] }); a.hand.userData.w = w; } },
      leg: (L, sd) => { add(L.root, G.cap(0.065, 0.24, 6), grey, [0, -0.18, 0]); add(L.knee, G.cyl(0.06, 0.075, 0.3, 8), plate, [0, -0.15, 0]); add(L.foot, G.box(0.1, 0.07, 0.2), hood, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) {
    bp(s, an, p); const [A, B] = s.arms;
    if (an === 'cast') { /* throw the hook: wind it back over the head, then fling it forward */
      const k = p < 0.6 ? p / 0.6 : 1 - (p - 0.6) / 0.4 * 0.55; B.sh.rotation.set(-2.7 * k + (p >= 0.6 ? -0.3 : 0), 0, 0.2); B.el.rotation.x = p < 0.6 ? -1.2 * k : -0.1;
      A.sh.rotation.set(-1.1, 0, -0.3); A.el.rotation.x = -0.2; s.torso.rotation.y = p < 0.6 ? 0.4 * k : -0.35; s.head.rotation.x = 0; }
    if (an === 'stance') B.sh.rotation.x = -0.25 + wave(p) * 0.04;
  }
};

/* ---------------- Keeper: a pale-eyed holder in white robes, both hands cupped round a light it holds still ---------------- */
DEF.e_keeper = {
  h: 64, R: 1.6, cy: 0.85,
  build(r) {
    const robe = M.cloth('#d6d4cc'), trim = M.cloth('#6e7888'), skin = M.flesh('#d2c4b8'), grey = m('#7e8288', { rough: 0.8 }), sash = M.cloth('#b9c2cc');
    const body = grp(r, [0, 0, 0]), skirt = grp(body, [0, 0.95, 0]);
    add(skirt, folds(lth([[0.001, 0.05], [0.17, 0.02], [0.22, -0.3], [0.31, -0.66], [0.4, -0.92], [0.385, -0.95], [0.001, -0.95]], 48), 9, 0.07, 0), robe);
    add(skirt, G.tor(0.39, 0.024, 6, 32), trim, [0, -0.92, 0], [PI / 2, 0, 0]); add(skirt, folds(lth([[0.001, 0.08], [0.2, 0.06], [0.27, -0.1], [0.3, -0.3], [0.26, -0.28], [0.001, -0.2]], 40), 7, 0.08, 0), trim, [0, 0, 0]); add(skirt, G.box(0.07, 0.9, 0.02), sash, [0, -0.45, 0.25], [-0.15, 0, 0]);
    const feet = [-1, 1].map(sd => { const f = grp(body, [sd * 0.1, 0.02, 0.26]); add(f, G.sph(0.06, 8, 6), trim, [0, 0, 0], [0, 0, 0], [1, 0.6, 1.4]); return f; });
    const torso = grp(body, [0, 0.95, 0]);
    add(torso, lth([[0.17, 0], [0.2, 0.25], [0.22, 0.44], [0.12, 0.58], [0.001, 0.6]], 16), robe);
    [-1, 1].forEach(sd => add(torso, G.box(0.06, 0.6, 0.02), sash, [sd * 0.08, 0.28, 0.19], [-0.08, 0, sd * 0.06]));
    add(torso, G.cyl(0.09, 0.13, 0.1, 14, 1, true), robe, [0, 0.6, 0]); add(torso, G.tor(0.2, 0.05, 6, 18, PI), robe, [0, 0.55, -0.04], [PI / 2 - 0.4, 0, PI]);
    const head = grp(torso, [0, 0.69, 0.03]);
    add(head, G.sph(0.13, 14, 12), skin, [0, 0.03, 0]); add(head, folds(new T.LatheGeometry([[0.001, 0.21], [0.12, 0.18], [0.17, 0.06], [0.175, -0.1], [0.22, -0.17]].map(q => new T.Vector2(q[0], q[1])), 30, 0.95, TAU - 1.9), 6, 0.05, 0.1), m('#6e7888', { kind: 'cloth', rough: 0.95, seed: 9, side: 1 }), [0, 0.0, -0.02], [-0.15, 0, 0], [1, 1, 0.95]); 
    eyes(head, [[0.046, 0.04, 0.115], [-0.046, 0.04, 0.115]], 0.024, '#f2fbff'); halo(head, [0, 0.04, 0.12], 0.28, '#d8f4ff', 0.5);
    const arms = [-1, 1].map(sd => { const sh = grp(torso, [sd * 0.2, 0.5, 0]); add(sh, lth([[0.06, 0], [0.07, -0.2], [0.1, -0.3], [0.001, -0.3]], 10), robe, [0, 0, 0]);
      const el = grp(sh, [0, -0.28, 0]); add(el, lth([[0.07, 0.02], [0.1, -0.12], [0.13, -0.24], [0.11, -0.25], [0.001, -0.2]], 12), robe); add(el, G.tor(0.12, 0.015, 5, 16), trim, [0, -0.24, 0], [PI / 2, 0, 0]);
      const hand = grp(el, [0, -0.28, 0]); add(hand, G.sph(0.05, 8, 6), skin, [0, 0, 0], [0, 0, 0], [1, 1.2, 0.8]); add(hand, G.sph(0.035, 6, 5), grey, [0, -0.045, 0.01]);
      return { sh, el, hand, sd }; });
    const orb = grp(torso, [0, 0.2, 0.32]); add(orb, G.sph(0.11, 14, 10), glowM('#f4fdff')); const s0 = halo(orb, [0, 0, 0], 1.0, '#90e0ff', 0.75); halo(orb, [0, 0, 0], 0.3, '#ffffff', 0.8);
    const ring = grp(orb); add(ring, G.tor(0.19, 0.01, 4, 30), glowM('#cff6ff')); add(ring, G.tor(0.16, 0.008, 4, 30), glowM('#cff6ff'), [0, 0, 0], [PI / 2, 0.4, 0]);
    return { root: r, body, skirt, torso, head, arms, orb, ring, feet, glow: s0 };
  },
  pose(s, an, p) {
    let y = 0, lean = 0.04, sx = -0.75, ex = -0.95, oz = 1, hx = 0.18;
    s.feet.forEach(f => f.position.z = 0.18); s.skirt.rotation.set(0, 0, 0);
    if (an === 'stance') { y = wave(p) * 0.012; oz = 1 + wave(p) * 0.1; }
    if (an === 'run') { y = Math.abs(wave(p, 2)) * 0.02; lean = 0.14; s.feet.forEach((f, i) => f.position.z = 0.15 + wave(p, 1, i * 0.5) * 0.12); s.skirt.rotation.z = wave(p) * 0.05; s.skirt.rotation.x = -0.06; }
    if (an === 'swing') { const { k, up, hit } = swg(p); sx = -0.75 + Math.min(0, k) * 0.4 - Math.max(0, k) * 0.8; ex = -0.95 - Math.min(0, k) * 0.3 + Math.max(0, k) * 0.8; lean = 0.04 + k * 0.15; oz = 1 + Math.max(0, k) * 0.6; }
    if (an === 'cast') { sx = -0.75 - p * 1.9; ex = -0.95 + p * 0.75; lean = -p * 0.12; oz = 1 + p * 0.9; hx = 0.18 - p * 0.5; }
    s.body.position.y = y; s.torso.rotation.set(lean, 0, 0); s.head.rotation.x = hx;
    s.arms.forEach(a => { a.sh.rotation.set(sx, 0, -a.sd * 0.32); a.el.rotation.set(ex, 0, -a.sd * 0.35); });
    s.root.updateMatrixWorld(true); const v = new T.Vector3(), w = new T.Vector3();
    s.arms[0].hand.getWorldPosition(v); s.arms[1].hand.getWorldPosition(w); v.add(w).multiplyScalar(0.5); s.torso.worldToLocal(v); s.orb.position.set(v.x, v.y + 0.09, v.z + 0.04);
    s.orb.scale.setScalar(oz); s.ring.rotation.set(p * PI * 0.5, p * TAU * 0.25, 0);
  }
};

/* ---------------- Ledgerling: a crab folded out of ledger paper, a book for a shell, paper pincers, ink-drop eyes ---------------- */
DEF.e_ledgerling = {
  h: 50, R: 1.3, cy: 0.5,
  build(r) {
    const pap = paperM(), edge = edgeM(), fold = paperM({ flatShading: true }), ink = m('#14121a', { metal: 0.3, rough: 0.2 }), wax = m('#a8202a', { rough: 0.45 }), cov = m('#8a2a22', { kind: 'cloth', rough: 0.7, seed: 420 });
    const body = grp(r, [0, 0.42, 0]);
    add(body, G.box(0.46, 0.14, 0.4), edge, [0, -0.02, 0]); add(body, G.box(0.5, 0.03, 0.44), cov, [0, -0.1, 0]);
    const covers = [-1, 1].map(sd => { const c = grp(body, [0, 0.07, 0], [0, 0, 0]); add(c, G.box(0.31, 0.025, 0.47), cov, [sd * 0.155, 0.02, 0]); add(c, G.box(0.29, 0.02, 0.44), pap, [sd * 0.15, 0, 0]); add(c, G.box(0.05, 0.03, 0.47), m('#c89c4a', { metal: 0.9, rough: 0.3 }), [sd * 0.29, 0.02, 0]); c.userData.sd = sd; return c; });
    const fan = grp(body, [0, 0.07, 0]); for (let i = 0; i < 7; i++) { const pg = grp(fan); add(pg, new T.PlaneGeometry(0.42, 0.3), pap, [0, 0.13, 0], [0, PI / 2, 0]); pg.userData.i = i; }
    add(body, G.cyl(0.055, 0.055, 0.02, 14), wax, [0.0, 0.0, -0.21], [PI / 2, 0, 0]);
    const eyesG = [-1, 1].map(sd => { const e = grp(body, [sd * 0.1, 0.06, 0.18]); add(e, G.cyl(0.018, 0.022, 0.16, 5), fold, [0, 0.08, 0]); add(e, G.sph(0.05, 10, 8), ink, [0, 0.17, 0]); add(e, G.sph(0.016, 6, 5), glowM('#9fe8ff'), [0, 0.18, 0.045]); return e; });
    const legs = []; for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) {
      const root = grp(body, [sd * 0.22, -0.04, 0.12 - i * 0.12]); const up = grp(root); add(up, G.cyl(0.03, 0.022, 0.26, 3), fold, [sd * 0.12, 0.06, 0], [0, 0, sd * -1.1]);
      const knee = grp(root, [sd * 0.23, 0.12, 0]); add(knee, G.cyl(0.022, 0.006, 0.42, 3), fold, [sd * 0.06, -0.2, 0], [0, 0, sd * 0.3]); legs.push({ root, knee, sd, i }); }
    const claws = [-1, 1].map(sd => { const sh = grp(body, [sd * 0.2, 0.0, 0.2]); add(sh, G.cyl(0.03, 0.025, 0.2, 3), fold, [0, 0, 0.09], [PI / 2, 0, 0]);
      const el = grp(sh, [0, 0, 0.18], [0, -sd * 0.5, 0]); add(el, G.cyl(0.03, 0.03, 0.14, 3), fold, [0, 0, 0.06], [PI / 2, 0, 0]);
      const j1 = grp(el, [0, 0, 0.13]), j2 = grp(el, [0, 0, 0.13]);
      add(j1, G.ext([[0, 0], [0.05, 0.03], [0.02, 0.18], [-0.02, 0.04]], 0.03, 0.004), fold, [0, 0.01, 0], [PI / 2, 0, 0]);
      add(j2, G.ext([[0, 0], [0.05, -0.02], [0.03, 0.15], [-0.02, 0.03]], 0.03, 0.004), fold, [0, -0.01, 0], [PI / 2, 0, 0], [1, 1, -1]);
      return { sh, el, j1, j2, sd }; });
    const gl = halo(body, [0, 0.15, 0], 0.9, '#9fe8ff', 0.0);
    return { body, covers, fan, eyesG, legs, claws, gl };
  },
  pose(s, an, p) {
    let y = 0.42, open = 0.25, fanA = 0.12, tilt = 0, glow = 0;
    s.legs.forEach(L => { L.root.rotation.set(0, 0, 0); L.knee.rotation.set(0, 0, 0); });
    s.claws.forEach(c => { c.sh.rotation.set(0, 0, 0); c.j1.rotation.set(0, 0, 0); c.j2.rotation.set(0, 0, 0); });
    if (an === 'stance') { y += wave(p) * 0.01; fanA = 0.12 + wave(p) * 0.05; s.claws.forEach(c => { c.sh.rotation.x = wave(p, 1, c.sd * 0.25) * 0.1; c.j1.rotation.y = -0.15 - wave(p) * 0.1; }); }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.03; tilt = wave(p, 2) * 0.05;
      s.legs.forEach(L => { const ph = ((L.i + (L.sd > 0 ? 1 : 0)) % 2) * 0.5; L.root.rotation.y = wave(p, 1, ph) * 0.45; L.root.rotation.z = -L.sd * Math.max(0, wave(p, 1, ph + 0.25)) * 0.35; });
      s.claws.forEach(c => c.sh.rotation.x = -0.25 + wave(p, 2, c.sd * 0.25) * 0.1); fanA = 0.2 + wave(p, 2) * 0.08; }
    if (an === 'swing') { const { k, up, hit } = swg(p); s.claws.forEach(c => { c.sh.rotation.x = -0.9 * Math.max(0, -k) / 0.6 + Math.max(0, k) * 0.3; c.sh.rotation.y = c.sd * (k < 0 ? 0.4 : -0.2 * k);
      const o = k < 0 ? 0.6 : Math.max(0, 0.6 - k * 0.8); c.j1.rotation.y = -o; c.j2.rotation.y = o; }); tilt = -k * 0.08; y -= Math.max(0, k) * 0.03; }
    if (an === 'cast') { open = 0.25 + p * 0.9; fanA = 0.12 + p * 0.5; y += p * 0.06; glow = p * 0.7; s.claws.forEach(c => { c.sh.rotation.x = -0.6 * p; c.sh.rotation.y = c.sd * 0.5 * p; c.j1.rotation.y = -0.5 * p; c.j2.rotation.y = 0.5 * p; }); }
    s.body.position.y = y; s.body.rotation.x = tilt;
    s.covers.forEach(c => c.rotation.z = c.userData.sd * open);
    s.fan.children.forEach(pg => pg.rotation.z = (pg.userData.i - 3) * fanA);
    s.gl.material.opacity = glow;
  }
};

/* ---------------- The Ledger: a tottering tower of bound ledgers, a brass plate for a face, brass clasp-arms, an open book for a crown ---------------- */
DEF.a17_ledger = {
  h: 112, R: 2.5, cy: 1.3,
  build(r) {
    const pages = edgeM(), pap = paperM(), brass = M.brass(), gold = M.gold(), dark = dSteel(), rib = M.cloth('#9a1e26');
    const covs = ['#9a2a24', '#2a6a48', '#2e4a8e', '#8a5a2c', '#6a2e6a', '#3e4a52'].map((c, i) => m(c, { kind: 'cloth', rough: 0.8, seed: 410 + i }));
    const tower = grp(r, [0, 0, 0]), books = [];
    const dims = [[1.3, 0.34, 1.0], [1.2, 0.26, 0.95], [1.16, 0.3, 0.9], [1.06, 0.22, 0.86], [1.1, 0.28, 0.84], [0.98, 0.24, 0.8], [0.94, 0.3, 0.78]];
    let y = 0; let par = tower;
    dims.forEach((d, i) => { const g = grp(par, [0, i ? (dims[i - 1][1] / 2 + d[1] / 2) : d[1] / 2, 0]); const b = book(g, d[0], d[1], d[2], covs[i % covs.length], pages, i % 2 ? gold : null, [(i % 3 - 1) * 0.04, 0, 0], [0, (i % 2 ? 1 : -1) * (0.12 + (i % 3) * 0.05) + (i % 2 ? PI : 0), 0]);
      if (i % 2 === 0) { const rb = grp(b, [d[0] * 0.3, -d[1] / 2, d[2] * 0.47]); add(rb, G.box(0.06, 0.34 + i * 0.03, 0.01), rib, [0, -0.15, 0], [0.1, 0, 0.05]); }
      books.push(g); par = g; y += d[1]; });
    /* brass face plate on the top book */
    const top = books[books.length - 1], face = grp(books[5], [0, -0.02, 0.47], [0, 0, 0]); face.scale.setScalar(1.35);
    add(face, G.ext([[-0.34, -0.06], [0.34, -0.06], [0.38, 0.3], [0.2, 0.46], [-0.2, 0.46], [-0.38, 0.3]], 0.05, 0.02), brass, [0, 0, 0]);
    add(face, G.box(0.56, 0.05, 0.03), dark, [0, 0.0, 0.04]); for (let i = 0; i < 6; i++) add(face, G.sph(0.022, 6, 5), gold, [Math.sin(i / 6 * TAU) * 0.3, 0.2 + Math.cos(i / 6 * TAU) * 0.2, 0.04]);
    const eyeM = glowM('#ffb24a'); [-1, 1].forEach(sd => { add(face, G.box(0.16, 0.035, 0.03), dark, [sd * 0.14, 0.24, 0.035], [0, 0, sd * 0.15]); add(face, G.box(0.12, 0.022, 0.035), eyeM, [sd * 0.14, 0.24, 0.04], [0, 0, sd * 0.15]); });
    halo(face, [0, 0.24, 0.1], 0.7, '#ffa040', 0.45); add(face, G.box(0.18, 0.03, 0.04), dark, [0, 0.08, 0.035]); add(face, G.box(0.12, 0.012, 0.045), eyeM, [0, 0.08, 0.04]);
    /* crown: a big open book, its pages fanned */
    const crown = grp(top, [0, 0.18, -0.05], [-0.25, 0, 0]); const cv = [-1, 1].map(sd => { const c = grp(crown, [0, 0, 0]); add(c, G.box(0.45, 0.03, 0.7), covs[0], [sd * 0.22, 0, 0]); add(c, G.box(0.42, 0.03, 0.66), pap, [sd * 0.21, 0.025, 0]); c.userData.sd = sd; return c; });
    const fan = grp(crown, [0, 0.03, 0]); for (let i = 0; i < 6; i++) { const pg = grp(fan); add(pg, new T.PlaneGeometry(0.4, 0.64), pap, [0.2, 0, 0], [PI / 2, 0, 0]); pg.userData.i = i; }
    const sparks = grp(crown, [0, 0.3, 0]); for (let i = 0; i < 6; i++) { const q = grp(sparks); add(q, new T.PlaneGeometry(0.16, 0.2), m('#fff2cc', { glow: '#ffc860', gi: 1.4, side: 1 }), [Math.sin(i * 2.1) * 0.35, 0.1 + i * 0.12, Math.cos(i * 1.7) * 0.2], [i, i * 2, 0]); }
    /* brass strap-hinge arms with clasp claws */
    const arms = [-1, 1].map(sd => { const sh = grp(books[4], [sd * 0.58, 0.0, 0.05]); add(sh, G.cyl(0.09, 0.09, 0.12, 12), brass, [0, 0, 0], [0, 0, PI / 2]);
      add(sh, G.box(0.1, 0.6, 0.06), brass, [0, -0.3, 0]); add(sh, G.box(0.05, 0.5, 0.07), dark, [0, -0.3, 0]); for (let i = 0; i < 3; i++) add(sh, G.sph(0.025, 6, 5), gold, [0, -0.1 - i * 0.2, 0.04]);
      const el = grp(sh, [0, -0.6, 0]); add(el, G.cyl(0.08, 0.08, 0.14, 12), gold, [0, 0, 0], [0, 0, PI / 2]); add(el, G.box(0.09, 0.55, 0.06), brass, [0, -0.27, 0]); add(el, G.box(0.04, 0.45, 0.07), dark, [0, -0.27, 0]);
      const hand = grp(el, [0, -0.56, 0]); add(hand, G.box(0.22, 0.1, 0.12), brass); const f1 = grp(hand, [0, -0.04, 0.05]), f2 = grp(hand, [0, -0.04, -0.05]);
      [f1, f2].forEach((f, i) => { add(f, G.box(0.18, 0.22, 0.035), brass, [0, -0.11, 0]); add(f, G.box(0.18, 0.04, 0.08), gold, [0, -0.22, i ? 0.03 : -0.03]); });
      return { sh, el, hand, f1, f2, sd }; });
    return { tower, books, crown, cv, fan, sparks, arms, face };
  },
  pose(s, an, p) {
    let sway = 0, lean = 0, hop = 0, open = 0.35, fanA = 0.12, sp = 0;
    const B = s.books; s.arms.forEach(a => { a.sh.rotation.set(0, 0, a.sd * 0.35); a.el.rotation.set(-0.5, 0, -a.sd * 0.25); a.f1.rotation.x = -0.15; a.f2.rotation.x = 0.15; });
    if (an === 'stance') { sway = wave(p) * 0.03; fanA = 0.12 + wave(p) * 0.05; s.arms.forEach(a => a.sh.rotation.x = wave(p, 1, a.sd * 0.25) * 0.08); }
    if (an === 'run') { sway = wave(p) * 0.1; hop = Math.abs(wave(p, 2)) * 0.12; lean = 0.12; s.arms.forEach(a => { a.sh.rotation.x = -wave(p, 1, a.sd > 0 ? 0 : 0.5) * 0.5; }); fanA = 0.2 + wave(p, 2) * 0.1; }
    if (an === 'swing') { const { k, up, hit } = swg(p); const a = s.arms[1]; a.sh.rotation.x = -2.6 * up + Math.max(0, k) * 0.2; a.sh.rotation.z = 0.2; a.el.rotation.x = -0.3 - Math.max(0, k) * 0.4;
      a.f1.rotation.x = k < 0 ? -0.6 : -0.05; a.f2.rotation.x = k < 0 ? 0.6 : 0.05; lean = -0.08 * up + Math.max(0, k) * 0.25; s.arms[0].sh.rotation.x = 0.3 * up; }
    if (an === 'cast') { open = 0.35 + p * 0.9; fanA = 0.12 + p * 0.45; sp = p; lean = -p * 0.1; s.arms.forEach(a => { a.sh.rotation.z = a.sd * (0.35 + p * 0.9); a.sh.rotation.x = -p * 0.5; a.f1.rotation.x = -0.15 - p * 0.5; a.f2.rotation.x = 0.15 + p * 0.5; }); }
    s.tower.position.y = hop; s.tower.rotation.x = lean * 0.3;
    B.forEach((b, i) => { if (!i) return; b.rotation.z = sway * (0.4 + i * 0.12) * (i % 2 ? 1 : 0.8); b.rotation.x = lean * 0.12; b.rotation.y = an === 'stance' ? wave(p, 1, i * 0.15) * 0.02 : an === 'run' ? wave(p, 1, i * 0.12) * 0.05 : 0; });
    s.cv.forEach(c => c.rotation.z = c.userData.sd * open); s.fan.children.forEach(pg => pg.rotation.z = (pg.userData.i - 2.5) * fanA);
    s.sparks.visible = sp > 0.05; s.sparks.position.y = 0.2 + sp * 0.5; s.sparks.rotation.y = sp * 2; s.sparks.scale.setScalar(0.5 + sp);
  }
};

/* ---------------- The Tidecalf: a young sea beast the size of a whale calf, barnacled hide, gills glowing down its neck ---------------- */
DEF.a17_tidecalf = {
  h: 92, R: 2.65, cy: 0.75,
  build(r) {
    const hide = m('#3e5a6e', { kind: 'flesh', rough: 0.62, seed: 430 }), belly = m('#d6d0bc', { kind: 'flesh', rough: 0.55, seed: 431 }), barn = M.stone('#b8b4a2', 432), dk = m('#1a2228', { rough: 0.6 }),
      gill = glowM('#7ff6ff'), lite = m('#9ff0ff', { glow: '#4ad8ff', gi: 1.6 }), fin = m('#34505f', { kind: 'flesh', rough: 0.5, seed: 433, side: 1 });
    const body = grp(r, [0, 0.62, 0]);
    /* chest and belly */
    add(body, lump(G.sph(0.62, 26, 18), 0.03, 2.5, 434), hide, [0, 0.05, 0], [0, 0, 0], [1.0, 0.9, 1.3]);
    add(body, G.sph(0.6, 24, 14), belly, [0, -0.12, 0.05], [0, 0, 0], [0.92, 0.72, 1.25]);
    add(body, lump(G.cap(0.5, 1.0, 20), 0.02, 2.5, 437), hide, [0, 0.03, -0.35], [PI / 2, 0, 0], [1.0, 1, 0.86]); add(body, G.cap(0.46, 0.9, 16), belly, [0, -0.1, -0.35], [PI / 2, 0, 0], [0.9, 1, 0.66]);
    for (let i = 0; i < 6; i++) add(body, G.tor(0.5 - Math.abs(i - 2.5) * 0.04, 0.012, 4, 24, PI * 0.7), dk, [0, -0.2, -0.1 + i * 0.1], [PI / 2, 0, PI * 1.15], [0.95, 1, 0.75]);
    const barns = (par, pts, sd) => pts.forEach((q, i) => { add(par, lump(G.cyl(0.035 + (i % 3) * 0.012, 0.06 + (i % 3) * 0.015, 0.06, 7), 0.01, 9, sd + i), barn, q, [(i % 2) * 0.3, 0, (i % 3) * 0.2]); add(par, G.cone(0.02 + (i % 3) * 0.008, 0.05, 5), dk, [q[0], q[1] + 0.03, q[2]]); });
    barns(body, [[0.25, 0.55, 0.1], [0.12, 0.6, -0.2], [-0.2, 0.56, 0.0], [-0.32, 0.45, -0.35], [0.35, 0.4, -0.4], [0.0, 0.6, 0.25], [-0.08, 0.58, -0.45], [0.42, 0.25, 0.2]], 440);
    /* head */
    const head = grp(body, [0, 0.08, 0.62]);
    add(head, lump(G.sph(0.5, 24, 16), 0.02, 3, 435), hide, [0, 0.02, 0.22], [0, 0, 0], [0.92, 0.78, 1.15]);
    add(head, G.sph(0.32, 16, 10), hide, [0, 0.12, 0.62], [0, 0, 0], [1.0, 0.6, 0.6]);
    const jaw = grp(head, [0, -0.1, 0.15]); add(jaw, G.sph(0.42, 20, 12), belly, [0, -0.06, 0.2], [0, 0, 0], [0.88, 0.42, 1.15]); add(jaw, G.box(0.5, 0.02, 0.5), dk, [0, 0.03, 0.25], [0, 0, 0]);
    add(head, G.sph(0.4, 18, 10), m('#5a1e2a', { rough: 0.5 }), [0, -0.08, 0.32], [0, 0, 0], [0.8, 0.22, 0.95]);
    [-1, 1].forEach(sd => { add(head, G.sph(0.075, 10, 8), dk, [sd * 0.36, 0.1, 0.35]); add(head, G.sph(0.045, 8, 6), lite, [sd * 0.39, 0.12, 0.38]); add(head, G.tor(0.08, 0.015, 5, 14), barn, [sd * 0.35, 0.1, 0.34], [0, sd * 1.3, 0]); });
    add(head, G.cyl(0.05, 0.07, 0.05, 10), dk, [0, 0.36, -0.05]);
    barns(head, [[0.18, 0.32, 0.35], [0.24, 0.26, 0.1], [-0.15, 0.33, 0.25], [0.05, 0.3, 0.55]], 450);
    /* glowing gill slits down both sides of the neck */
    const gills = grp(body); [-1, 1].forEach(sd => { for (let i = 0; i < 4; i++) { const gs = grp(gills, [sd * 0.58, 0.08 - i * 0.03, 0.42 - i * 0.14], [0, sd * 0.25, 0]); add(gs, G.cap(0.022, 0.3 - i * 0.03, 6), gill); halo(gs, [sd * 0.05, 0, 0], 0.35, '#5ae0ff', 0.55); } });
    /* front flippers */
    const flips = [-1, 1].map(sd => { const f = grp(body, [sd * 0.5, -0.32, 0.35]); add(f, lump(G.sph(0.34, 16, 10), 0.02, 5, 439), fin, [sd * 0.32, 0, -0.04], [0, sd * 0.35, 0], [1.1, 0.14, 0.42]); f.rotation.z = sd * -0.5; return f; });
    /* tail: two segments and the fluke */
    const t1 = grp(body, [0, 0.06, -0.7]); add(t1, lump(G.sph(0.42, 18, 12), 0.02, 3, 436), hide, [0, 0, -0.28], [0, 0, 0], [0.95, 0.85, 1.3]); add(t1, G.sph(0.38, 14, 10), belly, [0, -0.1, -0.25], [0, 0, 0], [0.85, 0.6, 1.2]);
    barns(t1, [[0.15, 0.33, -0.2], [-0.2, 0.3, -0.4], [0.05, 0.36, -0.55]], 460);
    add(t1, lump(G.cap(0.33, 0.5, 16), 0.02, 3, 438), hide, [0, 0, -0.55], [PI / 2, 0, 0], [1, 1, 0.85]);
    const t2 = grp(t1, [0, 0.0, -0.62]); add(t2, G.cone(0.3, 0.9, 16), hide, [0, 0, -0.38], [-PI / 2, 0, 0], [1, 1, 0.8]);
    const fl = grp(t2, [0, 0, -0.82]); [-1, 1].forEach(sd => add(fl, lump(G.sph(0.4, 16, 10), 0.02, 5, 441 + sd), fin, [sd * 0.36, 0, -0.12], [0, sd * 0.55, 0], [1.05, 0.12, 0.38]));
    const spout = grp(head, [0, 0.4, -0.05]); { const wm = m('#e6fbff', { op: 0.75, glow: '#7ae0ff', gi: 0.9, rough: 0.1 }); for (let i = 0; i < 14; i++) { const t = i / 13, a = i * 2.4; add(spout, G.sph(0.05 + t * 0.05, 8, 6), wm, [Math.sin(a) * t * 0.28, 0.1 + t * 0.9 - t * t * 0.25, Math.cos(a) * t * 0.22]); } halo(spout, [0, 0.6, 0], 1.1, '#8ae8ff', 0.5); }
    halo(body, [0, 0.1, 0.5], 1.5, '#40c8ff', 0.18);
    return { body, head, jaw, t1, t2, fl, flips, gills, spout };
  },
  pose(s, an, p) {
    let y = 0.62, pitch = 0, hp = 0, ja = 0.05, b1 = 0, b2 = 0, bf = 0, fz = 0, fx = 0, gl = 1, sp = 0, z = 0;
    if (an === 'stance') { y += wave(p) * 0.02; b1 = wave(p) * 0.08; b2 = wave(p, 1, -0.15) * 0.14; bf = wave(p, 1, -0.3) * 0.2; gl = 1 + wave(p) * 0.25; ja = 0.05 + Math.max(0, wave(p)) * 0.06; fz = wave(p) * 0.08; }
    if (an === 'run') { const w = wave(p); pitch = w * 0.12; y += Math.max(0, w) * 0.14; b1 = -w * 0.25; b2 = wave(p, 1, -0.2) * 0.4; bf = wave(p, 1, -0.4) * 0.5; hp = -w * 0.15; fx = wave(p, 1, 0.25) * 0.8; fz = -Math.max(0, wave(p, 1, 0.1)) * 0.4; gl = 1.2; }
    if (an === 'swing') { const { k, up, hit } = swg(p); pitch = -0.5 * up + Math.max(0, k) * 0.35; y += up * 0.25; hp = -0.2 * up + Math.max(0, k) * 0.2; ja = 0.05 + up * 0.5; b1 = 0.3 * up - Math.max(0, k) * 0.2; b2 = 0.4 * up; bf = 0.5 * up; fz = -0.6 * up; z = Math.max(0, k) * 0.35; gl = 1 + up * 0.5; }
    if (an === 'cast') { pitch = -0.32 * p; y += p * 0.18; hp = -0.35 * p; ja = 0.05 + p * 0.55; b1 = 0.3 * p; b2 = 0.45 * p; bf = 0.6 * p; fz = -0.5 * p; gl = 1 + p * 1.0; sp = p; }
    s.body.position.set(0, y, z); s.body.rotation.x = pitch; s.head.rotation.x = hp; s.jaw.rotation.x = ja;
    s.t1.rotation.x = b1; s.t2.rotation.x = b2; s.fl.rotation.x = bf;
    s.flips.forEach((f, i) => { const sd = i ? 1 : -1; f.rotation.set(fx, 0, sd * (-0.5 + fz)); });
    s.gills.scale.set(1, gl, gl); s.spout.visible = sp > 0.1; s.spout.scale.set(1, 0.3 + sp, 1);
  }
};

/* ---------------- The Wild Tide: a tumbling knot of drowned spirits, pale arms reaching out of a whirl of sea-mist, faces in it ---------------- */
DEF.a18_wildtide = {
  h: 108, R: 2.2, cy: 1.15, ghost: 1,
  build(r) {
    const mist = m('#cfeee6', { glow: '#6fd8c6', gi: 0.55, op: 0.5, rough: 0.3 }), pale = m('#e4f6f0', { glow: '#8ae8d8', gi: 0.7, op: 0.85, rough: 0.4 }), hole = m('#06141a', { rough: 1 }), weed = m('#3a6a4a', { op: 0.8, side: 1 });
    const core = grp(r, [0, 1.25, 0]), spin = grp(core);
    for (let i = 0; i < 5; i++) add(spin, G.tor(0.45 + i * 0.06, 0.07 - i * 0.008, 8, 36), mist, [0, 0, 0], [i * 1.1, i * 0.7, i * 0.4]);
    add(core, lump(G.sph(0.42, 20, 14), 0.08, 2, 470), m('#9adcd0', { glow: '#3ab8a8', gi: 0.8, op: 0.55 }));
    halo(core, [0, 0, 0], 1.6, '#7ff0e0', 0.35); halo(core, [0, 0, 0], 1.0, '#e8fff8', 0.4);
    const faces = []; [[0, 0.12, 0.4, 0.2], [-0.32, -0.15, 0.3, 0.16], [0.34, 0.2, 0.25, 0.15], [0.1, -0.3, 0.35, 0.13]].forEach(([x, y, z, rr], i) => {
      const f = grp(core, [x, y, z]); f.lookAt(x * 3, y * 3, z * 3 + 1);
      add(f, G.sph(rr, 14, 10), pale, [0, 0, 0], [0, 0, 0], [0.85, 1.05, 0.8]);
      [-1, 1].forEach(sd => add(f, G.sph(rr * 0.22, 8, 6), hole, [sd * rr * 0.32, rr * 0.15, rr * 0.62]));
      const mo = add(f, G.sph(rr * 0.24, 8, 6), hole, [0, -rr * 0.4, rr * 0.6], [0, 0, 0], [0.8, 1.4, 0.6]); faces.push({ f, mo, i }); });
    /* arms: rebuilt each pose */
    const armsG = grp(core); const arms = [];
    for (let i = 0; i < 13; i++) { const u = (i + 0.5) / 13, el = Math.acos(1 - 2 * u) - PI / 2, az = i * 2.4; arms.push({ az, el, len: 0.75 + (i % 3) * 0.18, ph: i * 0.37 }); }
    /* a mist skirt trailing to the floor, and drifting weed */
    const tail = grp(r, [0, 0, 0]); add(tail, lth([[0.001, 1.0], [0.3, 0.9], [0.24, 0.5], [0.12, 0.15], [0.001, 0.0]], 18), mist); halo(tail, [0, 0.12, 0], 1.0, '#7ff0e0', 0.25);
    for (let i = 0; i < 4; i++) add(spin, G.tube([[0, 0, 0], [0.3, 0.2, 0.2], [0.55, 0.1, 0.5]].map(q => [q[0] * Math.cos(i * 1.6) - q[2] * Math.sin(i * 1.6), q[1] - i * 0.1, q[0] * Math.sin(i * 1.6) + q[2] * Math.cos(i * 1.6)]), 0.02, 12, 4, f => 1 - f * 0.7), weed);
    return { core, spin, faces, armsG, arms, tail, pale };
  },
  pose(s, an, p) {
    let lean = 0, y = 1.25, reach = 0, up = 0, fwd = 0, sc = 1, sp = 0.15;
    if (an === 'stance') { y += wave(p) * 0.05; reach = 0.15 + wave(p) * 0.1; }
    if (an === 'run') { lean = 0.45; y += wave(p, 2) * 0.04; reach = -0.2; sp = 0.5; }
    if (an === 'swing') { const { k, up, hit } = swg(p); lean = -k * 0.25; fwd = k < 0 ? -k / 0.6 * -0.3 : k; reach = 0.2; }
    if (an === 'cast') { up = p; sc = 1 + p * 0.25; reach = 0.4 * p; y += p * 0.2; }
    s.core.position.y = y; s.core.rotation.x = lean; s.core.scale.setScalar(sc); s.spin.rotation.set(p * TAU * sp * 0.3, p * TAU * sp, 0);
    s.tail.rotation.x = lean * 0.5; s.tail.scale.set(1, (y - 0.25) / 1.0, 1);
    s.faces.forEach(f => { f.mo.scale.set(0.8, 1.2 + Math.max(0, wave(p, 1, f.i * 0.3)) * 0.8 + up, 0.6); });
    rebuild(s.armsG, g => s.arms.forEach((a, i) => {
      const flail = Math.sin(p * TAU + a.ph * 5) * 0.35, az = a.az + flail * 0.4, el = a.el + flail * 0.3 + up * (0.6 - a.el * 0.5);
      let dx = Math.cos(el) * Math.sin(az), dy = Math.sin(el), dz = Math.cos(el) * Math.cos(az);
      const front = Math.max(0, dz); dz += fwd * (0.4 + front * 1.4); dy += fwd * front * -0.2 + reach * 0.2;
      if (an === 'run') { dz -= 0.8 * (1 - front); }
      const n = Math.hypot(dx, dy, dz); dx /= n; dy /= n; dz /= n; const L = a.len * (1 + front * fwd * 0.5 + reach * 0.3);
      const side = [-dz, 0, dx], wig = Math.sin(p * TAU * 2 + a.ph * 7) * 0.12;
      const pts = [[dx * 0.3, dy * 0.3, dz * 0.3], [dx * L * 0.55 + side[0] * wig, dy * L * 0.55 + 0.06, dz * L * 0.55 + side[2] * wig], [dx * L, dy * L, dz * L]];
      add(g, G.tube(pts, 0.055, 14, 6, f => 1 - f * 0.35), s.pale);
      const h = grp(g, pts[2]); h.lookAt(new T.Vector3(dx * 9, dy * 9, dz * 9).add(s.core.position)); /* point the hand outward */
      h.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(dx, dy, dz));
      add(h, G.box(0.1, 0.035, 0.11), s.pale, [0, 0, 0.04]); for (let f = 0; f < 4; f++) add(h, G.cap(0.013, 0.08, 4), s.pale, [(f - 1.5) * 0.026, 0, 0.13], [PI / 2 + Math.sin(p * TAU + f + i) * 0.4, 0, 0]);
      add(h, G.cap(0.014, 0.06, 4), s.pale, [0.06, 0, 0.06], [PI / 2, 0, -0.8]);
    }));
  }
};

/* ---------------- The Memory: a tall thin ghost hook soldier in rotten white, a rusted bill-hook on a pole, a white weight on a chain ---------------- */
DEF.a18_memory = {
  h: 110, R: 2.8, cy: 1.35, ghost: 1,
  build(r) {
    const rot = m('#cfc4a0', { kind: 'rust', rough: 0.95, seed: 480 }), rotD = m('#9a9478', { kind: 'rust', rough: 1, seed: 481, side: 1 }), bone = m('#b8b2a0', { rough: 0.7 }), void_ = m('#050608'), rust = M.rust(), wood = M.wood('#3a3026'),
      weight = m('#f0ece0', { rough: 0.3, glow: '#ffe8a8', gi: 0.5 }), ghostEdge = '#ffd890';
    const body = grp(r, [0, 0.35, 0]);
    const robe = grp(body); add(robe, folds(lth([[0.001, 1.75], [0.2, 1.7], [0.27, 1.45], [0.24, 1.0], [0.3, 0.5], [0.38, 0.12], [0.001, 0.12]], 40), 8, 0.08, 1.4), rot);
    add(robe, lth([[0.001, 1.95], [0.14, 1.9], [0.32, 1.75], [0.42, 1.5], [0.4, 1.42], [0.001, 1.5]], 24), rotD);
    add(robe, G.cyl(0.13, 0.17, 0.25, 14, 1, true), rot, [0, 1.98, -0.02]);
    const strips = grp(body, [0, 0.14, 0]); const st = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2, g = grp(strips, [Math.sin(a) * 0.34, 0, Math.cos(a) * 0.34], [0, a, 0]); st.push({ g, a, len: 0.3 + (i * 7 % 5) * 0.06, w: 0.12 }); }
    /* hood, a void, two old-gold eyes */
    const head = grp(body, [0, 2.0, 0.04]);
    add(head, lth([[0.001, 0.36], [0.1, 0.33], [0.19, 0.2], [0.21, 0.0], [0.2, -0.12]], 20), rot, [0, 0, 0], [-0.18, 0, 0], [1, 1, 1.1]);
    add(head, G.cone(0.1, 0.4, 10), rot, [0, 0.3, -0.2], [-1.1, 0, 0]);
    add(head, G.sph(0.15, 12, 10), void_, [0, 0.06, 0.1], [0, 0, 0], [0.9, 1.15, 0.7]);
    eyes(head, [[0.055, 0.08, 0.2], [-0.055, 0.08, 0.2]], 0.024, '#ffe6a0'); halo(head, [0, 0.08, 0.22], 0.45, ghostEdge, 0.5);
    halo(body, [0, 1.2, 0], 2.6, ghostEdge, 0.12);
    /* arms */
    const mkArm = (sd) => { const sh = grp(body, [sd * 0.3, 1.66, 0]); add(sh, lth([[0.07, 0], [0.09, -0.3], [0.14, -0.5], [0.001, -0.5]], 10), rot);
      const el = grp(sh, [0, -0.48, 0]); add(el, lth([[0.08, 0.02], [0.12, -0.2], [0.17, -0.38], [0.001, -0.3]], 10), rotD); const hand = grp(el, [0, -0.42, 0]);
      add(hand, G.sph(0.055, 8, 6), bone, [0, 0, 0], [0, 0, 0], [1, 1.3, 0.8]); for (let f = 0; f < 3; f++) add(hand, G.cap(0.012, 0.09, 4), bone, [(f - 1) * 0.025, -0.08, 0.02]);
      return { sh, el, hand, sd }; };
    const A = mkArm(-1), B = mkArm(1);
    /* the pole and its bill-hook blade */
    const pole = grp(B.hand, [0, -0.02, 0]); add(pole, G.cyl(0.025, 0.025, 2.1, 8), wood, [0, 0.4, 0]);
    const bill = grp(pole, [0, 1.45, 0]); add(bill, G.ext([[0, 0], [0.06, 0.1], [0.08, 0.35], [0.0, 0.55], [-0.2, 0.6], [-0.32, 0.5], [-0.12, 0.48], [-0.03, 0.32], [-0.05, 0.08]], 0.03, 0.01), rust, [0, 0, 0], [0, PI / 2, 0]);
    add(bill, G.cone(0.035, 0.18, 6), rust, [0, 0.62, -0.04], [0.5, 0, 0]); add(bill, G.cyl(0.04, 0.04, 0.12, 8), rust, [0, -0.02, 0]);
    /* the white weight on its chain */
    const wt = grp(A.hand, [0, -0.04, 0]); chain(wt, [[0, 0, 0], [0, -0.2, 0.02], [0, -0.4, 0]], 0.045, rust);
    add(wt, lth([[0.001, 0.0], [0.11, 0.02], [0.14, -0.1], [0.12, -0.2], [0.001, -0.21]], 14), weight, [0, -0.45, 0]); add(wt, G.tor(0.035, 0.012, 5, 10), weight, [0, -0.43, 0]);
    const wglow = halo(wt, [0, -0.55, 0], 0.6, '#fff0c0', 0.3);
    return { body, robe, strips, st, head, A, B, pole, wt, wglow, rotD };
  },
  pose(s, an, p) {
    let y = 0.35, lean = 0.05, trail = 0.05, sway = p * TAU;
    const { A, B } = s;
    A.sh.rotation.set(-0.35, 0, -0.2); A.el.rotation.set(-0.6, 0, 0); B.sh.rotation.set(-0.15, 0, 0.18); B.el.rotation.set(-1.1, 0, 0); s.pole.rotation.set(1.05, 0, -0.1); s.wt.rotation.set(0.6, 0, 0); s.head.rotation.set(0.1, 0, 0); s.wglow.material.opacity = 0.3;
    if (an === 'stance') { y += wave(p) * 0.05; s.wt.rotation.z = wave(p) * 0.15; }
    if (an === 'run') { lean = 0.32; trail = 0.4; y += wave(p, 2) * 0.03 + 0.05; A.sh.rotation.x = 0.4; B.sh.rotation.x = 0.1; s.wt.rotation.x = 1.3; }
    if (an === 'swing') { const { k, up, hit } = swg(p); B.sh.rotation.set(-2.6 * up - 0.2 + Math.max(0, k) * 0.3, 0, 0.18 + Math.max(0, k) * 0.2); B.el.rotation.x = -0.4 - Math.max(0, k) * 0.2;
      s.pole.rotation.x = 1.05 - 0.6 * up + hit * 0.35; lean = 0.05 - up * 0.12 + Math.max(0, k) * 0.35; trail = 0.15; }
    if (an === 'cast') { A.sh.rotation.set(-0.35 - p * 2.3, 0, -0.2 - p * 0.3); A.el.rotation.x = -0.6 + p * 0.5; s.wt.rotation.x = 0.6 - p * 0.5; s.wglow.material.opacity = 0.3 + p * 0.6; s.wglow.scale.setScalar(0.6 + p * 1.2); s.head.rotation.x = -0.25 * p; lean = -0.1 * p; y += p * 0.15; }
    s.body.position.y = y; s.body.rotation.x = lean;
    s.st.forEach((q, i) => rebuild(q.g, g => strip(g, q.len + (an === 'run' ? 0.15 : 0), q.w, s.rotD, sway + i * 1.7, trail * (0.6 + Math.max(0, -Math.cos(q.a)) * 0.8))));
  }
};

/* ---------------- The Hook Captain: a hook-soldier captain, huge, in white plate with dark-steel edges, a grey hood and cape, a great hook in each fist ---------------- */
DEF.a18_hookcaptain = {
  h: 122, R: 2.6, cy: 1.45,
  build(r) {
    const plate = wPlate(490), edge = dSteel(), hood = M.cloth('#7c808a'), cape = m('#6c707a', { kind: 'cloth', rough: 0.95, seed: 491, side: 1 }), steel = wSteel(), dark = M.dark(), eye = '#9fe8ff', leather = M.cloth('#3a3430');
    const trimT = (par, rr, y, sx = 1, sz = 1) => add(par, G.tor(rr, 0.025, 6, 28), edge, [0, y, 0], [PI / 2, 0, 0], [sx, sz, 1]);
    const s = biped(r, { hip: 1.15, shW: 0.6, shY: 0.95, ua: 0.5, fa: 0.46, th: 0.55, sh: 0.55, lean: 0.06, armOut: 0.28, legW: 0.24,
      pelvis: h => { add(h, G.cyl(0.32, 0.38, 0.3, 16), plate); trimT(h, 0.385, -0.15, 1, 0.9);
        for (let i = 0; i < 3; i++) { add(h, G.cyl(0.4 + i * 0.03, 0.44 + i * 0.03, 0.14, 18, 1, true), plate, [0, -0.2 - i * 0.12, 0]); trimT(h, 0.44 + i * 0.03, -0.27 - i * 0.12); }
        add(h, G.box(0.36, 0.7, 0.04), hood, [0, -0.45, 0.4]); add(h, G.box(0.08, 0.7, 0.045), edge, [0, -0.45, 0.41]); },
      torso: t => { add(t, lth([[0.32, 0], [0.38, 0.3], [0.48, 0.65], [0.44, 0.9], [0.2, 1.02], [0.001, 1.04]], 22), plate, [0, 0, 0], [0, 0, 0], [1, 1, 0.82]);
        add(t, G.sph(0.42, 18, 12), plate, [0, 0.62, 0.1], [0, 0, 0], [1.05, 0.85, 0.75]); add(t, G.box(0.05, 0.6, 0.05), edge, [0, 0.55, 0.42]); add(t, G.box(0.5, 0.05, 0.05), edge, [0, 0.7, 0.4]);
        add(t, G.tor(0.36, 0.04, 6, 24), leather, [0, 0.05, 0], [PI / 2, 0, 0], [1, 0.82, 1]); add(t, G.box(0.14, 0.14, 0.06), steel, [0, 0.05, 0.32]);
        /* a white weight at the belt */
        const wt = grp(t, [0.3, 0.0, 0.24]); chain(wt, [[0, 0, 0], [0, -0.15, 0], [0, -0.3, 0.02]], 0.04, steel); add(wt, lth([[0.001, 0], [0.09, 0.02], [0.11, -0.09], [0.001, -0.18]], 12), m('#f6f4ee', { rough: 0.3 }), [0, -0.34, 0.02]);
        add(t, lth([[0.001, 1.25], [0.22, 1.18], [0.5, 0.96], [0.56, 0.82], [0.001, 0.84]], 22), hood, [0, 0, -0.03]);
        const cp = grp(t, [0, 0.95, -0.35]); t.userData.cape = cp; },
      neck: [0, 1.1, 0.05],
      head: h => { add(h, G.cyl(0.2, 0.22, 0.38, 16), plate, [0, 0.12, 0]); add(h, G.sph(0.2, 16, 10), plate, [0, 0.31, 0], [0, 0, 0], [1, 0.55, 1]); trimT(h, 0.215, -0.04);
        add(h, G.box(0.3, 0.035, 0.06), dark, [0, 0.17, 0.19]); add(h, G.box(0.035, 0.22, 0.06), dark, [0, 0.09, 0.2]);
        add(h, G.box(0.24, 0.018, 0.07), glowM(eye), [0, 0.17, 0.19]); halo(h, [0, 0.17, 0.25], 0.5, eye, 0.5);
        add(h, lth([[0.001, 0.48], [0.18, 0.44], [0.27, 0.28], [0.28, 0.05], [0.26, -0.05]], 22), hood, [0, 0, -0.06], [-0.12, 0, 0]); add(h, G.cone(0.12, 0.42, 10), hood, [0, 0.42, -0.25], [-1.25, 0, 0]); },
      arm: (a, sd) => { add(a.sh, G.sph(0.26, 16, 10, 0), plate, [sd * 0.04, 0.02, 0], [0, 0, 0], [1.1, 0.8, 1.05]); for (let i = 0; i < 2; i++) { add(a.sh, G.sph(0.25 - i * 0.03, 14, 8), plate, [sd * 0.07, -0.12 - i * 0.12, 0], [0, 0, sd * 0.25], [1.05, 0.45, 1]); }
        add(a.sh, G.tor(0.255, 0.022, 6, 22), edge, [sd * 0.04, -0.05, 0], [PI / 2, 0, 0]); add(a.sh, G.cap(0.12, 0.35, 8), hood, [0, -0.28, 0]);
        add(a.el, G.sph(0.13, 10, 8), plate); add(a.el, G.cyl(0.12, 0.15, 0.38, 12), plate, [0, -0.24, 0]); trimT(a.el, 0.15, -0.42);
        add(a.hand, G.sph(0.12, 10, 8), edge, [0, 0, 0], [0, 0, 0], [1, 1.1, 1.1]);
        const w = grp(a.hand, [0, -0.02, 0.02]); add(w, G.cyl(0.04, 0.04, 0.5, 8), leather, [0, 0, 0.15], [PI / 2, 0, 0]); chain(w, [[0, 0.05, 0.05], [0.04, 0.02, 0.2], [0, 0.04, 0.38]], 0.035, edge);
        hookG(w, steel, { L: 0.22, r: 0.24, t: 0.055, p: [0, 0, 0.4], rot: [-PI / 2, PI / 2 + sd * 0.0, 0] }); a.hand.userData.w = w; },
      leg: (L, sd) => { add(L.root, G.cap(0.15, 0.4, 10), hood, [0, -0.28, 0]); add(L.root, G.cyl(0.16, 0.14, 0.36, 12), plate, [0, -0.3, 0.03]);
        add(L.knee, G.sph(0.14, 12, 8), plate, [0, 0, 0.05]); add(L.knee, G.cyl(0.14, 0.12, 0.48, 12), plate, [0, -0.27, 0]); trimT(L.knee, 0.14, -0.05);
        add(L.foot, G.box(0.24, 0.13, 0.42), plate, [0, -0.02, 0.08]); add(L.foot, G.box(0.25, 0.04, 0.43), edge, [0, -0.08, 0.08]); } });
    const cp = s.torso.userData.cape; s.cape = cp; s.capeM = cape; s.wpn = 'both'; return s;
  },
  pose(s, an, p) {
    bp(s, an, p); const [A, B] = s.arms; let trail = 0.12;
    if (an === 'stance') { A.sh.rotation.z = -0.35; B.sh.rotation.z = 0.35; }
    if (an === 'run') trail = 0.55;
    if (an === 'swing') { /* the right hook hacks down across the body while the left draws back */
      const { k, up, hit } = swg(p);
      B.sh.rotation.set(-2.5 * up + Math.max(0, k) * 0.2, 0, 0.3 - Math.max(0, k) * 0.5); B.el.rotation.x = -0.6 * up - 0.3;
      A.sh.rotation.set(0.4 * up - Math.max(0, k) * 1.2, 0, -0.5); A.el.rotation.x = -1.0; s.torso.rotation.y = up * 0.35 - Math.max(0, k) * 0.45; trail = 0.25; }
    if (an === 'cast') { A.sh.rotation.set(-2.6 * p, 0, -0.3 - p * 0.3); B.sh.rotation.set(-2.6 * p, 0, 0.3 + p * 0.3); A.el.rotation.x = B.el.rotation.x = -0.3 - p * 0.5; s.head.rotation.x = -p * 0.3; trail = 0.2; }
    rebuild(s.cape, g => { for (let i = 0; i < 3; i++) { const q = grp(g, [(i - 1) * 0.3, 0, -i % 2 * 0.02], [0, (i - 1) * -0.25, 0]); strip(q, 1.45, 0.42, s.capeM, p * TAU + i * 1.4, trail, 6); } });
  }
};

/* hang a thing from a moving joint: ax swings it forward (+z), az to the side; obj and chainG sit straight under the root.
   n parallel chains, spaced along the thing's own x. Returns the hang point in root space. */
function hang(root, from, obj, chainG, len, ax, az, link, mat, spin = 0, n = 1, gap = 0.07) {
  root.updateMatrixWorld(true); const a = from.getWorldPosition(new T.Vector3()); root.worldToLocal(a);
  const d = new T.Vector3(Math.sin(az) * Math.cos(ax), -Math.cos(ax) * Math.cos(az), Math.sin(ax)).normalize(), b = a.clone().addScaledVector(d, len);
  obj.position.copy(b); obj.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().negate()); obj.rotateY(spin);
  if (chainG) rebuild(chainG, g => { const sx = new T.Vector3(1, 0, 0).applyQuaternion(obj.quaternion);
    for (let i = 0; i < n; i++) { const o = sx.clone().multiplyScalar((i - (n - 1) / 2) * gap), a2 = a.clone().add(o), b2 = b.clone().add(o), mid = a2.clone().add(b2).multiplyScalar(0.5); mid.y -= 0.03;
      chain(g, [[a2.x, a2.y, a2.z], [mid.x, mid.y, mid.z], [b2.x, b2.y, b2.z]], link, mat, i * 0.4); } });
  return b;
}
/* a straight bar from a to b */
function beam(par, a, b, t, mat, round) {
  const A = V3(...a), B = V3(...b), d = B.clone().sub(A), o = add(par, round ? G.cyl(t, t, d.length(), 6) : G.box(t, d.length(), t), mat);
  o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o;
}
/* turn a child so its +y points straight up in root space, whatever its parents do */
function upright(root, o) { root.updateMatrixWorld(true); const q = new T.Quaternion(), qr = new T.Quaternion(); o.parent.getWorldQuaternion(q); root.getWorldQuaternion(qr); o.quaternion.copy(qr.invert().multiply(q).invert()); }
/* a flattened plate stuck on a round surface: centre c, radius rr, outward dir */
function plateOn(par, c, rr, dir, sz, mat, flat = 0.4, spin = 0) { const d = V3(...dir).normalize(), o = add(par, G.dod(sz), mat); o.position.set(c[0] + d.x * rr, c[1] + d.y * rr, c[2] + d.z * rr); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d); o.rotateY(spin); o.scale.set(1.25, flat, 1.05); return o; }

/* ---------------- The White Hook: a walking crane of white iron on four outrigger legs, a lattice jib, two chains and a hook as big as a door ---------------- */
DEF.a18_whitehook = {
  h: 132, R: 3.2, cy: 1.75,
  build(r) {
    const plate = wPlate(500), steel = wSteel(), dk = dSteel(), chM = m('#9aa0aa', { kind: 'metal', metal: 0.85, rough: 0.35, seed: 501 }),
      glass = m('#0a1216', { metal: 0.6, rough: 0.08 }), eyeM = glowM('#bff6ff'), stain = m('#9a7a5a', { kind: 'rust', metal: 0.4, rough: 0.8, seed: 502 }), weightM = m('#f2f0ea', { rough: 0.3, metal: 0.15 });
    const base = grp(r, [0, 0.95, 0]);
    add(base, G.cyl(0.5, 0.58, 0.3, 8), plate, [0, 0, 0], [0, PI / 8, 0]); add(base, G.cyl(0.6, 0.6, 0.06, 8), dk, [0, -0.15, 0], [0, PI / 8, 0]);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; add(base, G.sph(0.025, 6, 4), steel, [Math.sin(a) * 0.53, 0.08, Math.cos(a) * 0.53]); }
    add(base, G.cyl(0.2, 0.1, 0.32, 10), dk, [0, -0.3, 0]);
    /* four outrigger legs, each a white girder thigh and a long shin on a pad foot */
    const legs = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sz], i) => {
      const az = Math.atan2(sz, sx), L = grp(base, [sx * 0.34, -0.05, sz * 0.34], [0, -az, 0]), hip = grp(L);
      add(hip, G.sph(0.13, 10, 8), dk); add(hip, G.box(0.85, 0.17, 0.19), plate, [0.45, 0, 0]); add(hip, G.box(0.85, 0.05, 0.2), dk, [0.45, -0.085, 0]);
      add(hip, G.cyl(0.028, 0.028, 0.55, 6), steel, [0.42, 0.14, 0], [0, 0, PI / 2]); add(hip, G.cyl(0.05, 0.05, 0.3, 8), dk, [0.18, 0.14, 0], [0, 0, PI / 2]);
      for (let k = 0; k < 4; k++) add(hip, G.sph(0.02, 5, 4), steel, [0.15 + k * 0.2, 0.0, 0.1]);
      const knee = grp(hip, [0.85, 0, 0]); add(knee, G.cyl(0.12, 0.12, 0.24, 12), dk, [0, 0, 0], [PI / 2, 0, 0]); add(knee, G.cyl(0.05, 0.05, 0.27, 8), steel, [0, 0, 0], [PI / 2, 0, 0]);
      add(knee, G.box(1.4, 0.14, 0.15), plate, [0.7, 0, 0]); add(knee, G.box(0.9, 0.02, 0.155), dk, [0.5, 0.07, 0]); for (let k = 0; k < 4; k++) add(knee, G.sph(0.018, 5, 4), steel, [0.2 + k * 0.28, 0, 0.08]); add(knee, G.box(0.28, 0.18, 0.18), dk, [1.22, 0, 0]);
      const foot = grp(knee, [1.4, 0, 0]); add(foot, G.cyl(0.13, 0.2, 0.08, 10), dk, [0, -0.03, 0]); add(foot, G.cone(0.05, 0.18, 6), steel, [0.14, -0.04, 0], [0, 0, -PI / 2]);
      return { L, hip, knee, foot, sx, sz, az, i };
    });
    /* the turning cab */
    const cab = grp(base, [0, 0.17, 0]); cab.scale.setScalar(1.15);
    add(cab, G.cyl(0.44, 0.44, 0.08, 24), dk); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; add(cab, G.box(0.05, 0.07, 0.05), dk, [Math.sin(a) * 0.46, 0, Math.cos(a) * 0.46], [0, a, 0]); }
    add(cab, G.ext([[-0.5, 0.04], [0.42, 0.04], [0.52, 0.32], [0.32, 0.78], [-0.32, 0.78], [-0.52, 0.5]], 0.72, 0.03), plate, [0, 0, 0], [0, -PI / 2, 0]);
    [-1, 1].forEach(sd => { add(cab, G.box(0.02, 0.03, 0.8), dk, [sd * 0.37, 0.58, -0.05]); add(cab, G.box(0.02, 0.5, 0.03), dk, [sd * 0.37, 0.4, 0.05]); for (let k = 0; k < 5; k++) add(cab, G.sph(0.022, 5, 4), steel, [sd * 0.39, 0.15 + (k % 2) * 0.45, -0.35 + Math.floor(k / 2) * 0.3]); });
    add(cab, G.box(0.76, 0.03, 0.96), dk, [0, 0.36, 0]);
    add(cab, G.box(0.54, 0.34, 0.03), glass, [0, 0.55, 0.43], [-0.41, 0, 0]); [-1, 1].forEach(sd => add(cab, G.box(0.05, 0.4, 0.05), dk, [sd * 0.29, 0.55, 0.44], [-0.41, 0, 0]));
    const eyeG = grp(cab, [0, 0.56, 0.455], [-0.41, 0, 0]); add(eyeG, G.box(0.4, 0.045, 0.035), eyeM); const eyeH = halo(eyeG, [0, 0, 0.08], 0.9, '#9ae8ff', 0.5);
    add(cab, G.box(0.56, 0.06, 0.52), dk, [0, 0.81, -0.05]); add(cab, G.cyl(0.06, 0.07, 0.1, 10), dk, [0.22, 0.88, 0.12]); add(cab, G.sph(0.045, 8, 6), eyeM, [0.22, 0.95, 0.12]); halo(cab, [0.22, 0.95, 0.12], 0.4, '#bff6ff', 0.5);
    add(cab, G.cyl(0.06, 0.07, 0.42, 10), dk, [-0.22, 0.98, -0.28]); add(cab, G.tor(0.065, 0.015, 5, 12), steel, [-0.22, 1.19, -0.28], [PI / 2, 0, 0]);
    /* the counterweight: a huge white weight slung at the back */
    const cw = grp(cab, [0, 0.42, -0.68]); add(cw, lth([[0.001, -0.42], [0.34, -0.4], [0.42, -0.2], [0.36, 0.12], [0.18, 0.26], [0.001, 0.28]], 28), weightM);
    add(cw, G.tor(0.43, 0.025, 6, 28), dk, [0, -0.2, 0], [PI / 2, 0, 0]); add(cw, G.tor(0.1, 0.03, 6, 14), steel, [0, 0.35, 0]); add(cw, G.box(0.08, 0.14, 0.3), dk, [0, 0.12, 0.3]);
    /* A-frame for the luffing cables */
    const aTop = grp(cab, [0, 1.25, -0.3]); [-1, 1].forEach(sd => { beam(cab, [sd * 0.25, 0.8, -0.05], [sd * 0.04, 1.25, -0.3], 0.05, plate); beam(cab, [sd * 0.25, 0.8, -0.5], [sd * 0.04, 1.25, -0.3], 0.05, plate); });
    add(aTop, G.cyl(0.07, 0.07, 0.14, 12), dk, [0, 0, 0], [0, 0, PI / 2]);
    /* the lattice jib */
    const jib = grp(cab, [0, 0.66, 0.22]), JL = 2.05, cw0 = 0.14, cw1 = 0.06, cp = (y, sx, sz) => { const w = cw0 + (cw1 - cw0) * y / JL; return [sx * w, y, sz * w]; };
    add(jib, G.cyl(0.07, 0.07, 0.42, 12), dk, [0, 0, 0], [0, 0, PI / 2]);
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz]) => beam(jib, cp(0, sx, sz), cp(JL, sx, sz), 0.045, plate));
    for (let k = 0; k < 9; k++) { const y0 = k * JL / 9, y1 = (k + 1) * JL / 9, C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
      for (let f = 0; f < 4; f++) { const [ax, az] = C[f], [bx, bz] = C[(f + 1) % 4]; beam(jib, cp(y0, ax, az), cp(y1, bx, bz), 0.018, dk, 1); beam(jib, cp(y1, ax, az), cp(y1, bx, bz), 0.016, steel, 1); } }
    const tip = grp(jib, [0, JL, 0]); add(tip, G.cyl(0.13, 0.13, 0.07, 18), dk, [0, 0, 0.02], [0, 0, PI / 2]); add(tip, G.tor(0.13, 0.02, 6, 18), steel, [0, 0, 0.02], [0, PI / 2, 0]);
    add(tip, G.sph(0.04, 8, 6), glowM('#ff5a3a'), [0, 0.12, 0]); halo(tip, [0, 0.12, 0], 0.35, '#ff6040', 0.5);
    /* the hook block and the hook */
    const hb = grp(r); add(hb, G.box(0.36, 0.32, 0.2), plate, [0, -0.17, 0]); add(hb, G.box(0.38, 0.05, 0.22), dk, [0, -0.02, 0]); add(hb, G.box(0.38, 0.05, 0.22), dk, [0, -0.32, 0]);
    add(hb, G.cyl(0.11, 0.11, 0.04, 16), steel, [0, -0.17, 0.11], [PI / 2, 0, 0]); add(hb, G.cyl(0.04, 0.04, 0.06, 8), dk, [0, -0.17, 0.13], [PI / 2, 0, 0]);
    add(hb, G.cyl(0.05, 0.07, 0.12, 10), dk, [0, -0.4, 0]);
    hookG(hb, steel, { L: 0.24, r: 0.32, t: 0.08, p: [0, -0.46, 0], rot: [0, -PI / 2, 0] });
    const chG = grp(r), luff = grp(r);
    return { root: r, base, legs, cab, jib, tip, hb, chG, luff, aTop, chM, dk, eyeH };
  },
  pose(s, an, p) {
    let y = 0.95, pitch = 0, yaw = 0, jx = 0.42, hx = 0.12, hz = 0, len = 1.0, eye = 1; const lift = [0, 0, 0, 0], swy = [0, 0, 0, 0];
    if (an === 'stance') { y += wave(p) * 0.02; hx = 0.1 + wave(p) * 0.12; hz = wave(p, 1, 0.25) * 0.07; jx = 0.42 + wave(p) * 0.02; yaw = wave(p) * 0.05; eye = 1 + wave(p) * 0.2; }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.05; pitch = 0.07; hx = -0.4 + wave(p, 2) * 0.12; hz = wave(p) * 0.18; yaw = wave(p) * 0.06;
      s.legs.forEach(L => { const ph = (L.sx * L.sz > 0) ? 0 : 0.5; lift[L.i] = Math.max(0, wave(p, 1, ph + 0.25)) * 0.32; swy[L.i] = -L.sx * L.sz * wave(p, 1, ph) * 0.3; }); }
    if (an === 'swing') { const { k, up, hit } = swg(p);
      jx = 0.42 - 0.25 * up + hit * 0.22; hx = -1.0 * up - hit * 0.2; pitch = -0.08 * up + hit * 0.1; len = 1.0 + hit * 0.75; y -= hit * 0.08; yaw = 0.25 * up - hit * 0.1;
      lift[0] = lift[1] = 0.15 * up; eye = 1 + up * 0.8 + hit; }
    if (an === 'cast') { const ph = p * TAU * 0.85, a = 0.15 + p * 0.8; jx = 0.42 - p * 0.2; hx = a * Math.cos(ph); hz = a * Math.sin(ph); yaw = -p * 0.7; len = 1.0 + p * 0.15; eye = 1 + p * 1.6; y += p * 0.05; }
    s.base.position.y = y; s.base.rotation.x = pitch; s.cab.rotation.y = yaw; s.jib.rotation.x = jx;
    s.legs.forEach(L => { L.L.rotation.y = -L.az + swy[L.i]; L.hip.rotation.z = 0.62 + lift[L.i]; L.knee.rotation.z = -1.9 - lift[L.i] * 0.5; L.foot.rotation.z = -(L.hip.rotation.z + L.knee.rotation.z); });
    s.eyeH.material.opacity = Math.min(1, 0.5 * eye); s.eyeH.scale.setScalar(0.9 * (0.8 + eye * 0.25));
    hang(s.root, s.tip, s.hb, s.chG, len, hx, hz, 0.05, s.chM, yaw, 2, 0.12);
    s.root.updateMatrixWorld(true); const a = s.aTop.getWorldPosition(new T.Vector3()), b = s.tip.getWorldPosition(new T.Vector3()); s.root.worldToLocal(a); s.root.worldToLocal(b);
    rebuild(s.luff, g => [-1, 1].forEach(sd => { const o = new T.Vector3(sd * 0.05, 0, 0).applyAxisAngle(V3(0, 1, 0), yaw); add(g, G.tube([[a.x + o.x, a.y, a.z + o.z], [(a.x + b.x) / 2 + o.x, (a.y + b.y) / 2 - 0.03, (a.z + b.z) / 2 + o.z], [b.x + o.x, b.y, b.z + o.z]], 0.012, 12, 4), s.dk); }));
  }
};

/* ---------------- The Weighed Again: a champion in old gold, armour stacked like weights, a weight-shaped helm burning inside, a brazier-mace ---------------- */
DEF.a19_weighedagain = {
  h: 118, R: 2.9, cy: 1.95,
  build(r) {
    const gold = m('#e8c868', { kind: 'metal', metal: 1, rough: 0.3, seed: 510 }), goldD = m('#5e4218', { kind: 'metal', metal: 0.9, rough: 0.45, seed: 511 }),
      soot = m('#2a221e', { kind: 'metal', metal: 0.5, rough: 0.65, seed: 512 }), sootS = m('#2a221e', { kind: 'metal', metal: 0.5, rough: 0.65, seed: 512, side: 1 }), red = M.cloth('#7c1a1e'), redS = m('#6e161a', { kind: 'cloth', rough: 0.95, seed: 513, side: 1 }),
      mail = m('#4a4038', { kind: 'metal', metal: 0.7, rough: 0.5, seed: 514 }), fireO = glowM('#ff7418', 0.8), fireY = glowM('#ffcc50', 0.85), fireW = glowM('#fff2c8'), coal = m('#3a1a10', { glow: '#ff4a10', gi: 1.4, rough: 0.9 });
    const ring = (par, rr, y, mat = goldD, t = 0.028) => add(par, G.tor(rr, t, 6, 30), mat, [0, y, 0], [PI / 2, 0, 0]);
    const flames = (par, sc, list) => { const g = grp(par); [[0, 0, 0, 1, fireO], [0.07, 0, 0.04, 0.75, fireO], [-0.06, 0, -0.05, 0.8, fireO], [0.02, 0, -0.07, 0.7, fireO], [-0.04, 0, 0.06, 0.65, fireO], [0, 0.02, 0, 0.7, fireY], [0.03, 0.02, -0.02, 0.5, fireY], [0, 0.03, 0, 0.4, fireW]]
      .forEach(([x, y, z, k, mt], i) => { const c = grp(g, [x * sc, y * sc, z * sc]); add(c, G.cone(0.1 * sc * (0.6 + k * 0.4), 0.55 * sc * k, 8), mt, [0, 0.27 * sc * k, 0]); c.userData = { k, i }; list.push(c); }); return g; };
    const hf = [], mf = [];
    const s = biped(r, { hip: 1.12, shW: 0.56, shY: 0.93, ua: 0.48, fa: 0.44, th: 0.52, sh: 0.52, lean: 0.05, armOut: 0.24, legW: 0.22,
      pelvis: h => { add(h, G.cyl(0.3, 0.36, 0.28, 18), goldD);
        for (let i = 0; i < 3; i++) { add(h, G.cyl(0.38 + i * 0.035, 0.42 + i * 0.035, 0.12, 22, 1, true), gold, [0, -0.16 - i * 0.11, 0]); ring(h, 0.42 + i * 0.035, -0.22 - i * 0.11); }
        const tf = grp(h, [0, -0.06, 0.47]), tb = grp(h, [0, -0.06, -0.46]); add(tf, G.box(0.46, 0.8, 0.035), red, [0, -0.4, 0]); add(tf, G.box(0.48, 0.05, 0.045), gold, [0, -0.8, 0]); add(tf, G.box(0.03, 0.7, 0.045), gold, [0, -0.4, 0]);
        add(tb, G.box(0.42, 0.82, 0.035), red, [0, -0.41, 0]); add(tb, G.box(0.44, 0.05, 0.045), gold, [0, -0.82, 0]); h.userData.tf = tf; h.userData.tb = tb; },
      torso: t => { add(t, lth([[0.3, 0], [0.36, 0.25], [0.47, 0.6], [0.45, 0.86], [0.24, 1.0], [0.001, 1.02]], 24), gold, [0, 0, 0], [0, 0, 0], [1, 1, 0.8]);
        ring(t, 0.385, 0.3); ring(t, 0.45, 0.62); add(t, G.tor(0.33, 0.045, 6, 22), soot, [0, 0.06, 0], [PI / 2, 0, 0], [1, 0.82, 1]); add(t, G.box(0.16, 0.14, 0.05), gold, [0, 0.06, 0.29]);
        /* the balance on the chest, dark gold */
        add(t, G.box(0.42, 0.035, 0.03), goldD, [0, 0.74, 0.37]); add(t, G.box(0.035, 0.26, 0.03), goldD, [0, 0.62, 0.375]); add(t, G.cone(0.05, 0.06, 3), goldD, [0, 0.78, 0.37]);
        [-1, 1].forEach(sd => { add(t, G.box(0.008, 0.1, 0.02), goldD, [sd * 0.2, 0.69, 0.375]); add(t, G.cyl(0.07, 0.04, 0.03, 12), goldD, [sd * 0.2, 0.63, 0.37]); });
        add(t, G.cyl(0.24, 0.3, 0.1, 18), gold, [0, 0.96, 0]); add(t, G.cyl(0.2, 0.25, 0.08, 18), goldD, [0, 1.04, 0]);
        t.userData.cape = grp(t, [0, 0.95, -0.3]); },
      neck: [0, 1.08, 0.03],
      head: h => { add(h, lth([[0.001, 0.6], [0.09, 0.58], [0.13, 0.5], [0.17, 0.46], [0.25, 0.34], [0.27, 0.1], [0.255, -0.04], [0.2, -0.08], [0.001, -0.06]], 26), gold);
        ring(h, 0.25, 0.36, goldD, 0.022); ring(h, 0.268, 0.1, goldD, 0.022); add(h, G.tor(0.085, 0.03, 8, 18), gold, [0, 0.67, 0]);
        add(h, G.box(0.34, 0.07, 0.06), soot, [0, 0.22, 0.24]); add(h, G.box(0.08, 0.24, 0.06), soot, [0, 0.12, 0.25]);
        add(h, G.box(0.3, 0.035, 0.065), fireY, [0, 0.22, 0.245]); add(h, G.box(0.04, 0.2, 0.065), fireY, [0, 0.12, 0.255]); halo(h, [0, 0.2, 0.32], 0.7, '#ffa040', 0.55);
        const top = flames(h, 0.55, hf); top.position.set(0, 0.6, -0.02); },
      arm: (a, sd) => { const pa = grp(a.sh, [sd * 0.08, 0.02, 0], [0, 0, sd * 0.5]); for (let i = 0; i < 3; i++) { add(pa, G.cyl(0.27 - i * 0.045, 0.28 - i * 0.045, 0.08, 22), i % 2 ? goldD : gold, [0, 0.02 + i * 0.075, 0]); add(pa, G.tor(0.28 - i * 0.045, 0.018, 5, 22), goldD, [0, -0.02 + i * 0.075, 0], [PI / 2, 0, 0]); }
        add(pa, G.tor(0.05, 0.016, 5, 10), gold, [0, 0.28, 0]);
        add(a.sh, G.cap(0.11, 0.3, 8), mail, [0, -0.26, 0]); add(a.el, G.sph(0.12, 10, 8), gold); add(a.el, G.cone(0.06, 0.12, 6), goldD, [sd * 0.08, 0, -0.06], [0, 0, -sd * 1.2]);
        add(a.el, G.cyl(0.12, 0.145, 0.36, 14), gold, [0, -0.23, 0]); ring(a.el, 0.145, -0.4); add(a.hand, G.sph(0.11, 10, 8), goldD, [0, 0, 0.01], [0, 0, 0], [1, 1.15, 1.1]); add(a.hand, G.box(0.16, 0.05, 0.14), gold, [0, 0.06, 0.02]);
        if (sd > 0) { const w = grp(a.hand, [0, -0.02, 0.02], [0.5, 0, 0]); add(w, G.cyl(0.035, 0.035, 1.3, 8), soot, [0, 0, 0.3], [PI / 2, 0, 0]); add(w, G.sph(0.06, 8, 6), gold, [0, 0, -0.36]);
          [-0.18, 0.1, 0.5, 0.78].forEach(z => add(w, G.cyl(0.045, 0.045, 0.05, 10), gold, [0, 0, z], [PI / 2, 0, 0]));
          const hd = grp(w, [0, 0, 0.96], [PI / 2, 0, 0]); add(hd, lth([[0.001, -0.14], [0.12, -0.12], [0.2, -0.02], [0.22, 0.08]], 18), sootS); add(hd, G.tor(0.215, 0.025, 6, 20), gold, [0, 0.08, 0], [PI / 2, 0, 0]);
          for (let i = 0; i < 7; i++) { const q = i / 7 * TAU, c = Math.cos(q), sn = Math.sin(q); add(hd, G.tube([[c * 0.21, 0.08, sn * 0.21], [c * 0.25, 0.25, sn * 0.25], [c * 0.13, 0.44, sn * 0.13]], 0.018, 10, 5), soot); add(hd, G.cone(0.025, 0.12, 5), gold, [c * 0.25, 0.25, sn * 0.25], [sn * 1.4, 0, -c * 1.4]); }
          add(hd, G.tor(0.13, 0.022, 6, 16), gold, [0, 0.44, 0], [PI / 2, 0, 0]); add(hd, lump(G.sph(0.15, 12, 8), 0.04, 6, 515), coal, [0, 0.04, 0], [0, 0, 0], [1, 0.5, 1]);
          const fl = flames(hd, 1.0, mf); fl.position.set(0, 0.06, 0); a.hand.userData.fl = fl; a.hand.userData.fh = halo(fl, [0, 0.25, 0], 0.9, '#ff8a2a', 0.6);
          const emb = grp(fl); for (let i = 0; i < 8; i++) add(emb, G.sph(0.022, 5, 4), fireY, [Math.sin(i * 2.3) * 0.2, 0.5 + i * 0.09, Math.cos(i * 1.9) * 0.18]); a.hand.userData.emb = emb; } },
      leg: (L, sd) => { add(L.root, G.cap(0.15, 0.36, 10), mail, [0, -0.26, 0]); add(L.root, G.cyl(0.17, 0.15, 0.36, 14), gold, [0, -0.26, 0.03]); ring(L.root, 0.17, -0.1);
        add(L.knee, G.sph(0.13, 12, 8), gold, [0, 0, 0.05]); add(L.knee, G.cyl(0.1, 0.02, 0.05, 10), goldD, [0, 0, 0.17], [PI / 2, 0, 0]); add(L.knee, G.cyl(0.14, 0.12, 0.46, 14), gold, [0, -0.27, 0]);
        add(L.foot, G.box(0.22, 0.12, 0.38), gold, [0, -0.02, 0.07]); for (let i = 0; i < 3; i++) add(L.foot, G.box(0.23, 0.04, 0.06), goldD, [0, 0.03, 0.12 + i * 0.07]); } });
    s.cape = s.torso.userData.cape; s.capeM = redS; s.hf = hf; s.mf = mf; s.tf = s.hip.userData.tf; s.tb = s.hip.userData.tb; s.wpn = 'right'; s.root = r; return s;
  },
  pose(s, an, p) {
    bp(s, an, p); const [A, B] = s.arms, H = B.hand.userData; let trail = 0.12, fire = 1, emb = 0; B.hand.rotation.set(0, 0, 0);
    if (an === 'stance') { B.sh.rotation.set(-0.25 + wave(p) * 0.03, 0, 0.3); B.el.rotation.x = -0.35; B.hand.rotation.y = 0.95; A.sh.rotation.z = -0.32; fire = 1 + wave(p, 2) * 0.12; emb = p; }
    if (an === 'run') { B.sh.rotation.set(-0.15 + wave(p) * 0.2, 0, 0.35); B.el.rotation.x = -0.6; B.hand.rotation.y = 0.7; trail = 0.6; emb = p; }
    if (an === 'swing') { const { k, up, hit } = swg(p);
      B.sh.rotation.set(-2.8 * up + hit * 0.2, 0, 0.2 - hit * 0.1); B.el.rotation.x = -0.4 * up - 0.15; A.sh.rotation.set(-2.2 * up - hit * 0.6, 0, -0.1); A.el.rotation.x = -0.6;
      s.torso.rotation.x += -0.15 * up + hit * 0.35; s.head.rotation.x = 0.15 * hit; fire = 1 + up * 0.3 + hit * 0.6; trail = 0.3; emb = hit; }
    if (an === 'cast') { B.sh.rotation.set(-2.4 * p, 0, 0.1); B.el.rotation.x = -0.4 * p; A.sh.rotation.set(-0.4 * p, 0, -0.3 - p * 1.0); A.el.rotation.x = -0.3; s.head.rotation.x = -0.35 * p; fire = 1 + p * 0.7; emb = p; trail = 0.2; }
    const lr = Math.min(s.legs[0].root.rotation.x, s.legs[1].root.rotation.x), hr = Math.max(s.legs[0].root.rotation.x, s.legs[1].root.rotation.x);
    s.tf.rotation.x = Math.min(0, lr) * 0.95; s.tb.rotation.x = Math.max(0, hr) * 0.9 + (an === 'run' ? 0.2 : 0);
    const flick = (list, f) => list.forEach(c => { const w = 1 + 0.22 * Math.sin(p * TAU * 2 + c.userData.i * 1.7) * (an === 'swing' || an === 'cast' ? 1 : 0.8); c.scale.set(f * (2 - w) * 0.6 + 0.4, f * w, f * (2 - w) * 0.6 + 0.4); c.rotation.z = Math.sin(p * TAU + c.userData.i) * 0.12; });
    flick(s.hf, an === 'cast' ? 1 + p * 0.8 : 1); flick(s.mf, fire);
    upright(s.root, H.fl); H.fh.scale.setScalar(0.9 * fire); H.fh.material.opacity = Math.min(0.9, 0.5 + (fire - 1) * 0.3);
    H.emb.children.forEach((e, i) => { const t = (emb + i / 8) % 1; e.position.set(Math.sin(i * 2.3 + t * 3) * (0.15 + t * 0.15), 0.35 + t * 0.6 * fire, Math.cos(i * 1.9 + t * 2) * (0.12 + t * 0.12)); e.scale.setScalar(1.2 - t); });
    rebuild(s.cape, g => { for (let i = 0; i < 3; i++) { const q = grp(g, [(i - 1) * 0.26, 0, 0], [0, (i - 1) * -0.3, 0]); strip(q, 1.35, 0.36, s.capeM, p * TAU + i * 1.3, trail, 6); } });
  }
};

/* ---------------- The Root-Serpent: a long eel braided from living roots, light running in the gaps, a head like a knot of roots with a glowing throat ---------------- */
DEF.a19_rootserpent = {
  h: 86, R: 2.5, cy: 0.95,
  build(r) {
    const bark = m('#5a4430', { kind: 'wood', rough: 0.85, seed: 520 }), barkD = m('#33261b', { kind: 'wood', rough: 0.9, seed: 521 }), pale = m('#d8c8a0', { kind: 'wood', rough: 0.6, seed: 522 }),
      core = glowM('#e2ff8a'), knot = m('#f0ffc0', { glow: '#b8f060', gi: 2.0 }), throat = glowM('#f4ffb0');
    const body = grp(r), head = grp(r), hd = grp(head); hd.scale.setScalar(1.3);
    add(hd, lump(G.sph(0.3, 22, 16), 0.05, 4, 523), bark, [0, 0.05, 0.02], [0, 0, 0], [0.95, 0.72, 1.3]);
    [-1, 1].forEach(sd => { add(hd, G.tube([[sd * 0.04, 0.2, 0.36], [sd * 0.19, 0.24, 0.14], [sd * 0.22, 0.15, -0.18], [sd * 0.14, 0.02, -0.42]], 0.05, 18, 6, f => 1 - f * 0.55), barkD);
      add(hd, G.tube([[sd * 0.1, 0.18, 0.0], [sd * 0.18, 0.32, -0.2], [sd * 0.12, 0.42, -0.5], [sd * 0.05, 0.36, -0.75]], 0.035, 16, 5, f => 1 - f * 0.85), barkD);
      add(hd, G.tube([[sd * 0.2, -0.04, 0.0], [sd * 0.3, -0.04, -0.2], [sd * 0.24, 0.02, -0.45]], 0.04, 12, 5, f => 1 - f * 0.7), bark);
      for (let i = 0; i < 3; i++) add(hd, G.sph(0.034 - i * 0.006, 8, 6), knot, [sd * (0.22 - i * 0.01), 0.14 - i * 0.012, 0.2 - i * 0.085]);
      add(hd, G.tube([[sd * 0.17, -0.08, 0.16], [sd * 0.33, -0.2, 0.0], [sd * 0.38, -0.36, -0.25], [sd * 0.3, -0.5, -0.48]], 0.02, 14, 4, f => 1 - f * 0.8), barkD); });
    add(hd, G.tube([[0, 0.24, 0.2], [0, 0.4, -0.05], [0, 0.48, -0.35], [0, 0.42, -0.65]], 0.04, 14, 5, f => 1 - f * 0.85), bark);
    halo(hd, [0.2, 0.13, 0.15], 0.35, '#c8ff70', 0.6); halo(hd, [-0.2, 0.13, 0.15], 0.35, '#c8ff70', 0.6);
    const uj = grp(hd, [0, 0.02, 0.22]), lj = grp(hd, [0, -0.08, 0.16]);
    add(uj, lump(G.cone(0.2, 0.52, 12), 0.025, 5, 524), bark, [0, 0.03, 0.24], [PI / 2, 0, 0], [1, 1, 0.55]);
    add(lj, lump(G.cone(0.17, 0.46, 12), 0.02, 5, 525), barkD, [0, -0.02, 0.22], [PI / 2, 0, 0], [1, 1, 0.42]);
    [-1, 1].forEach(sd => { for (let i = 0; i < 6; i++) { const f = i / 6; add(uj, G.cone(0.024, 0.13 - f * 0.04, 5), pale, [sd * 0.15 * (1 - f * 0.8), -0.06, 0.06 + f * 0.36], [PI + 0.15, 0, sd * 0.15]);
      add(lj, G.cone(0.02, 0.1 - f * 0.03, 5), pale, [sd * 0.13 * (1 - f * 0.8), 0.04, 0.06 + f * 0.3], [-0.1, 0, -sd * 0.15]); } });
    add(hd, G.sph(0.13, 12, 10), throat, [0, -0.04, 0.2]); const th = halo(hd, [0, -0.03, 0.34], 0.7, '#c8ff70', 0.6);
    return { root: r, body, head, hd, uj, lj, bark, barkD, core, knot, th };
  },
  pose(s, an, p) {
    const N = 16, pts = []; let ph = p * TAU, amp = 0.32, rear = 1.1, fwd = 0, jaw = 0.12, glow = 1, tilt = 0, yaw = 0;
    if (an === 'stance') { rear = 1.1 + wave(p) * 0.06; jaw = 0.12 + Math.max(0, wave(p)) * 0.18; glow = 1 + wave(p, 2) * 0.12; tilt = wave(p) * 0.05; }
    if (an === 'run') { amp = 0.5; rear = 0.85 + wave(p, 2) * 0.04; ph = p * TAU; jaw = 0.2; tilt = 0.25; }
    if (an === 'swing') { const { k, up, hit } = swg(p); ph = 0.4;
      rear = 1.2 + up * 0.35 - hit * 0.65; fwd = -up * 0.35 + hit * 0.85; jaw = k < 0 ? 0.12 + up * 0.75 : Math.max(0.04, 0.85 - hit * 1.1); tilt = -up * 0.35 + hit * 0.45; glow = 1 + up * 0.5; }
    if (an === 'cast') { ph = 0.4 + p * 0.6; rear = 1.2 + p * 0.55; jaw = 0.15 + p * 0.75; glow = 1 + p * 1.3; amp = 0.26 + p * 0.12; tilt = -p * 0.75; }
    for (let i = 0; i <= N; i++) { const f = i / N, nk = Math.max(0, (f - 0.5) / 0.5), z = -1.75 + f * 2.45 + fwd * nk * nk,
      x = Math.sin(f * PI * 2.4 - ph) * amp * (0.5 + 0.5 * (1 - f)) * (1 - nk * 0.85), y = 0.2 + (3 * nk * nk - 2 * nk * nk * nk) * rear + (1 - f) * 0.02;
      pts.push([x, y, z]); }
    const cu = curve(pts), Lc = cu.getLength(), rad = t => 0.05 + 0.25 * Math.pow(Math.sin(Math.min(t, 1) * PI * 0.6), 0.8);
    rebuild(s.body, g => {
      const up = V3(0, 1, 0);
      for (let j = 0; j < 3; j++) { const sp = [];
        for (let i = 0; i <= 56; i++) { const t = i / 56, P = cu.getPointAt(t), Tg = cu.getTangentAt(t), n = new T.Vector3().crossVectors(Tg, up).normalize(), b = new T.Vector3().crossVectors(n, Tg), a = t * Lc * 3.4 + j * TAU / 3, rr = rad(t) * 0.6;
          sp.push([P.x + (Math.cos(a) * n.x + Math.sin(a) * b.x) * rr, P.y + (Math.cos(a) * n.y + Math.sin(a) * b.y) * rr, P.z + (Math.cos(a) * n.z + Math.sin(a) * b.z) * rr]); }
        add(g, G.tube(sp, 1, 90, 7, f => rad(f) * 0.44), j === 1 ? s.barkD : s.bark); }
      for (let j = 0; j < 2; j++) { const sp = []; for (let i = 0; i <= 56; i++) { const t = i / 56, P = cu.getPointAt(t), Tg = cu.getTangentAt(t), n = new T.Vector3().crossVectors(Tg, up).normalize(), b = new T.Vector3().crossVectors(n, Tg), a = -t * Lc * 2.6 + j * PI + 0.5, rr = rad(t) * 0.92;
          sp.push([P.x + (Math.cos(a) * n.x + Math.sin(a) * b.x) * rr, P.y + (Math.cos(a) * n.y + Math.sin(a) * b.y) * rr, P.z + (Math.cos(a) * n.z + Math.sin(a) * b.z) * rr]); }
        add(g, G.tube(sp, 0.024, 90, 5, f => 0.4 + Math.sin(Math.min(1, f * 1.1) * PI) * 0.8), s.core); }
      add(g, G.tube(pts, 1, 60, 8, f => rad(f) * 0.5), s.core);
      [0.25, 0.42, 0.58, 0.74, 0.88].forEach((t, i) => { const P = cu.getPointAt(t); halo(g, [P.x, P.y + 0.05, P.z], rad(t) * 3.2 * (0.8 + glow * 0.3), '#c8ff60', 0.4 * glow); });
      for (let i = 0; i < 9; i++) { const t = 0.1 + i * 0.085, sd = i % 2 ? 1 : -1, P = cu.getPointAt(t), Tg = cu.getTangentAt(t), n = new T.Vector3().crossVectors(Tg, up).normalize().multiplyScalar(sd), rr = rad(t), w = Math.sin(p * TAU + i) * 0.04;
        const q = [0, 0.4, 0.75, 1].map(f => [P.x + n.x * (rr * 0.8 + f * 0.32) - Tg.x * f * 0.18, P.y + rr * 0.3 - f * f * (P.y + 0.02) + w * f, P.z + n.z * (rr * 0.8 + f * 0.32) - Tg.z * f * 0.18]);
        add(g, G.tube(q, 0.022, 10, 4, f => 1 - f * 0.85), s.barkD); }
      for (let i = 0; i < 3; i++) { const P = cu.getPointAt(0), a = (i - 1) * 0.5 + Math.sin(p * TAU + i) * 0.1; add(g, G.tube([[P.x, P.y, P.z], [P.x + Math.sin(a) * 0.2, P.y - 0.05, P.z - 0.2], [P.x + Math.sin(a) * 0.35, 0.02, P.z - 0.42]], 0.02, 8, 4, f => 1 - f * 0.8), s.barkD); }
    });
    const e = cu.getPointAt(1), tg = cu.getTangentAt(1); s.head.position.copy(e); s.head.quaternion.setFromUnitVectors(V3(0, 0, 1), tg);
    s.hd.rotation.set(tilt + Math.asin(Math.max(-1, Math.min(1, tg.y))) * 0.8, yaw, 0);
    s.uj.rotation.x = -jaw * 0.45; s.lj.rotation.x = jaw * 0.8; s.th.scale.setScalar(0.55 + glow * 0.25); s.th.material.opacity = Math.min(0.95, 0.45 + glow * 0.2);
  }
};

/* ---------------- The Storm of Teeth: a dark waterspout under a thundercloud, shark jaws whirling in it, snapping as they pass ---------------- */
DEF.a19_stormteeth = {
  h: 120, R: 2.5, cy: 1.45,
  build(r) {
    const water = m('#3e6466', { op: 0.72, rough: 0.12, metal: 0.25, glow: '#12302e', gi: 0.5, side: 1 }), waterI = m('#1a2c32', { op: 0.85, rough: 0.3 }), foam = m('#e6f2f0', { op: 0.72, rough: 0.5, glow: '#9ec0c0', gi: 0.35, side: 1 }),
      cloud = m('#4a525e', { kind: 'flesh', rough: 1, seed: 530 }), cloudL = m('#6a7482', { kind: 'flesh', rough: 1, seed: 531 }), gum = m('#a8343e', { kind: 'flesh', rough: 0.45, seed: 532 }),
      skin = m('#8e9aa6', { kind: 'flesh', rough: 0.4, seed: 533 }), tooth = m('#f4f0e4', { rough: 0.25, metal: 0.05 }), gullet = m('#14080a', { rough: 1 }), bolt = glowM('#e4f6ff');
    const col = grp(r), spin = grp(col), H = 2.45, rad = y => 0.2 + 0.95 * Math.pow(Math.max(0, y) / H, 1.7);
    const twist = (geo, amt) => { const ps = geo.attributes.position; for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i), a = Math.atan2(x, z), k = 1 + amt * Math.sin(a * 5 + y * 3.2); ps.setXYZ(i, x * k, y, z * k); } geo.computeVertexNormals(); return geo; };
    const prof = []; for (let i = 0; i <= 14; i++) { const y = i / 14 * H; prof.push([rad(y), y]); }
    add(spin, twist(G.lathe(prof, 40), 0.1), water); add(spin, twist(G.lathe(prof.map(([x, y]) => [x * 0.5, y]), 20), 0.15), waterI);
    for (let i = 0; i < 5; i++) { const sp = []; for (let k = 0; k <= 12; k++) { const y = 0.1 + k / 12 * (H - 0.2), a = i / 5 * TAU + y * 1.6; sp.push([Math.sin(a) * rad(y) * 1.06, y, Math.cos(a) * rad(y) * 1.06]); } add(spin, G.tube(sp, 0.028, 40, 5, f => 0.5 + Math.sin(f * PI) * 0.7), foam); }
    add(spin, G.tor(rad(H) * 1.02, 0.07, 6, 40), foam, [0, H, 0], [PI / 2, 0, 0]);
    const base = grp(col); add(base, G.cyl(0.95, 0.95, 0.02, 40), m('#3e5a60', { op: 0.35, rough: 0.1 }), [0, 0.01, 0]);
    add(base, lth([[0.85, 0.02], [0.55, 0.14], [0.28, 0.36]], 30), m('#dceeee', { op: 0.4, rough: 0.5, side: 1 })); add(base, G.tor(0.5, 0.06, 6, 30), foam, [0, 0.12, 0], [PI / 2, 0, 0]);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, rr = 0.7 + (i % 3) * 0.12; add(base, G.cone(0.05, 0.22 + (i % 2) * 0.12, 6), foam, [Math.sin(a) * rr, 0.1, Math.cos(a) * rr], [Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5]); }
    const cl = grp(col, [0, H + 0.16, 0]), mist = m('#7c8694', { kind: 'flesh', rough: 1, seed: 536, op: 0.82 }), mistD = m('#3a404a', { kind: 'flesh', rough: 1, seed: 537, op: 0.9 });
    add(cl, lump(G.tor(1.05, 0.26, 12, 40), 0.07, 2.5, 538), mistD, [0, -0.06, 0], [PI / 2, 0, 0], [1, 1, 0.55]);
    add(cl, lump(G.tor(1.0, 0.22, 12, 40), 0.08, 3, 539), mist, [0, 0.06, 0], [PI / 2, 0, 0], [1, 1, 0.5]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3; add(cl, G.tube([[Math.sin(a) * 0.8, 0.05, Math.cos(a) * 0.8], [Math.sin(a + 0.6) * 1.25, 0.12, Math.cos(a + 0.6) * 1.25], [Math.sin(a + 1.1) * 1.45, 0.02, Math.cos(a + 1.1) * 1.45]], 0.07, 14, 6, f => 1 - f * 0.8), mist); }
    const flash = halo(cl, [0, -0.1, 0], 2.0, '#b8dcff', 0.0);
    const bolts = grp(col); [[0.9, 0.3], [-0.8, -0.4]].forEach(([x, z], j) => { let P = [x, H + 0.1, z]; const q = [P]; for (let k = 0; k < 6; k++) { P = [P[0] * 0.98 + Math.sin(k * 3.1 + j) * 0.18, P[1] - 0.42, P[2] + Math.cos(k * 2.3 + j) * 0.14]; q.push(P); } const bg = grp(bolts);
      for (let k = 0; k < q.length - 1; k++) beam(bg, q[k], q[k + 1], 0.03, bolt, 1); halo(bg, q[3], 1.0, '#cfe8ff', 0.6); });
    const jaws = []; for (let i = 0; i < 5; i++) { const j = grp(col), up = grp(j), dn = grp(j), R0 = 0.46;
      [up, dn].forEach((h, hi) => { const g = grp(h, [0, 0, 0], [0, 0, hi ? PI : 0]); add(g, G.tor(R0, 0.045, 8, 20, PI), gum); add(g, G.tor(R0 + 0.04, 0.05, 8, 20, PI), skin, [0, 0, -0.05]);
        for (let k = 0; k < 7; k++) { const a = 0.2 + k / 6 * (PI - 0.4); add(g, G.cone(0.065, 0.22, 4), tooth, [Math.cos(a) * (R0 - 0.03), Math.sin(a) * (R0 - 0.03), 0.03], [0, 0, a + PI / 2], [1, 1, 0.4]); add(g, G.cone(0.04, 0.13, 4), tooth, [Math.cos(a + 0.12) * (R0 - 0.02), Math.sin(a + 0.12) * (R0 - 0.02), -0.04], [0, 0, a + 0.12 + PI / 2], [1, 1, 0.4]); } });
      [-1, 1].forEach(sd => { add(up, G.sph(0.04, 8, 6), gullet, [sd * (R0 + 0.06), 0.1, -0.02]); add(up, G.sph(0.012, 5, 4), glowM('#e8f8ff'), [sd * (R0 + 0.07), 0.11, 0.015]); });
      add(j, G.cyl(R0 * 0.9, R0 * 0.9, 0.02, 18), gullet, [0, 0, -0.1], [PI / 2, 0, 0]); jaws.push({ j, up, dn, i }); }
    return { col, spin, cl, flash, bolts, jaws, rad, H };
  },
  pose(s, an, p) {
    let lean = 0, rot = p * TAU / 5, sc = 1, fl = 0, out = 0, gap = 0, front = 0, bolt = false; const ji = [];
    if (an === 'stance') { lean = wave(p) * 0.03; bolt = p === 0.5; fl = p === 0.5 ? 0.55 : 0; }
    if (an === 'run') { lean = 0.28; rot = p * TAU * 2 / 5; }
    if (an === 'swing') { const { k, up, hit } = swg(p); rot = 0.3 + p * 0.5; lean = -0.1 * up + 0.4 * hit; front = hit; gap = up; }
    if (an === 'cast') { rot = p * 1.6; sc = 1 + p * 0.15; fl = p; out = p * 0.35; bolt = p > 0.2; gap = p; }
    s.col.rotation.x = lean; s.col.scale.setScalar(sc); s.spin.rotation.y = rot; s.bolts.visible = bolt; s.flash.material.opacity = fl * 0.7;
    s.bolts.children.forEach((b, i) => b.visible = an !== 'cast' ? i === 0 : true);
    s.jaws.forEach(J => { const a = J.i / 5 * TAU + rot, y = 1.3 + 0.62 * Math.sin(2 * a + 0.7), fz = Math.max(0, Math.cos(a)), R = s.rad(y) * 1.02 + 0.22 + out + front * fz * 0.65;
      J.j.position.set(Math.sin(a) * R, y - front * fz * 0.25, Math.cos(a) * R); J.j.rotation.set(front * fz * 0.4 - 0.25, a + 0.3, 0); J.j.scale.setScalar(0.95 + fz * 0.2);
      let o = 0.12 + 0.42 * Math.max(0, Math.sin(3 * a + 1.1)); if (an === 'swing') o = fz > 0.3 ? (gap > 0.01 ? 0.15 + gap * 0.65 : 0.02) : o; if (an === 'cast') o = 0.2 + gap * 0.55;
      J.up.rotation.x = -o * 0.6; J.dn.rotation.x = o * 0.6; });
  }
};

/* ---------------- The Rimewalker: a hunched frost giant on long knuckling arms, plated in blue ice, icicles down its back, cold light for eyes ---------------- */
DEF.a19_rimewalker = {
  h: 122, R: 2.65, cy: 1.25,
  build(r) {
    const hide = m('#6e7f96', { kind: 'flesh', rough: 0.7, seed: 540 }), frost = m('#c8d8e8', { kind: 'flesh', rough: 0.9, seed: 541 }),
      ice = m('#c8ecff', { op: 0.88, rough: 0.08, metal: 0.1, glow: '#4aa8ff', gi: 0.55, flat: true }), iceD = m('#7ab4e4', { op: 0.92, rough: 0.18, metal: 0.2, glow: '#1e5ab8', gi: 0.3, flat: true }),
      claw = m('#eef8ff', { rough: 0.08, op: 0.92, flat: true }), dark = m('#0e1420', { rough: 0.8 });
    const shard = (par, p, rot, s, mat = ice) => add(par, G.cone(0.1, 0.42, 5), mat, p, rot, s);
    const hips = grp(r, [0, 0.8, -0.3]);
    add(hips, lump(G.sph(0.42, 18, 12), 0.04, 3, 542), hide, [0, 0, 0], [0, 0, 0], [1.1, 0.82, 0.95]);
    const legs = [-1, 1].map(sd => { const L = limb(hips, [sd * 0.32, -0.12, 0.02], 0.36, 0.36, 0.17, 0.14, hide, null);
      add(L.root, lump(G.sph(0.21, 12, 10), 0.03, 4, 543 + sd), hide, [0, -0.15, 0], [0, 0, 0], [1, 1.25, 1]); plateOn(L.root, [0, -0.18, 0], 0.2, [sd, 0.2, 0.5], 0.13, ice, 0.45);
      add(L.foot, G.sph(0.17, 12, 8), frost, [0, -0.04, 0.08], [0, 0, 0], [1, 0.45, 1.4]); for (let k = 0; k < 3; k++) add(L.foot, G.cone(0.035, 0.14, 5), claw, [(k - 1) * 0.08, -0.06, 0.3], [PI / 2, 0, 0]); return L; });
    const torso = grp(hips, [0, 0.12, 0.05]);
    add(torso, lump(G.sph(0.6, 24, 18), 0.05, 2.5, 545), hide, [0, 0.55, 0.05], [0, 0, 0], [1.2, 1.0, 0.95]);
    add(torso, lump(G.sph(0.48, 18, 12), 0.04, 3, 546), frost, [0, 0.42, 0.26], [0, 0, 0], [1.05, 0.95, 0.7]);
    const C = [0, 0.55, 0.05];
    [[0, 0.5, -1], [0.45, 0.4, -0.8], [-0.45, 0.42, -0.8], [0.2, 0.0, -1], [-0.22, 0.05, -1], [0.6, 0.0, -0.6], [-0.6, -0.05, -0.6], [0.35, -0.4, -0.9], [-0.35, -0.38, -0.9], [0, -0.35, -1], [0.85, 0.3, 0], [-0.85, 0.3, 0]]
      .forEach((d, i) => plateOn(torso, C, 0.56, d, 0.24 + (i % 3) * 0.04, i % 2 ? iceD : ice, 0.5, i));
    for (let i = 0; i < 6; i++) { const f = i / 5, d = V3(0, Math.cos(0.2 + f * 2.1), -Math.sin(0.2 + f * 2.1)), L = 0.8 - f * 0.35; const o = add(torso, G.cone(0.12 - f * 0.03, L, 5), ice); o.position.set(d.x * 0.58, C[1] + d.y * 0.58, C[2] + d.z * 0.58 * 0.95); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().add(V3(0, 0.4, -0.6)).normalize()); o.translateY(L / 2);
      [-1, 1].forEach(sd => { const o2 = add(torso, G.cone(0.05, L * 0.6, 5), iceD); o2.position.set(sd * 0.16, C[1] + d.y * 0.56, C[2] + d.z * 0.52); o2.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(sd * 0.5, d.y + 0.3, d.z - 0.4).normalize()); o2.translateY(L * 0.3); }); }
    const head = grp(torso, [0, 1.02, 0.6]); head.scale.setScalar(1.3);
    add(head, lump(G.sph(0.22, 16, 12), 0.03, 5, 547), hide, [0, 0, 0], [0, 0, 0], [1.1, 0.85, 1.1]); add(head, G.box(0.36, 0.08, 0.14), frost, [0, 0.08, 0.14], [0.2, 0, 0]);
    [-1, 1].forEach(sd => { add(head, G.sph(0.045, 10, 8), dark, [sd * 0.09, 0.03, 0.19]); add(head, G.sph(0.03, 8, 6), glowM('#d8fcff'), [sd * 0.09, 0.03, 0.215]); halo(head, [sd * 0.09, 0.03, 0.24], 0.32, '#a8f0ff', 0.6);
      shard(head, [sd * 0.13, 0.17, -0.05], [-0.5, 0, -sd * 0.6], [0.6, 0.7, 0.6]); });
    shard(head, [0, 0.2, -0.08], [-0.7, 0, 0], [0.7, 0.8, 0.7], iceD);
    const jaw = grp(head, [0, -0.08, 0.04]); add(jaw, lump(G.sph(0.18, 12, 10), 0.02, 5, 548), frost, [0, -0.04, 0.08], [0, 0, 0], [1.15, 0.55, 1.05]);
    [-1, 1].forEach(sd => { add(jaw, G.cone(0.03, 0.16, 5), claw, [sd * 0.12, 0.06, 0.18], [0.1, 0, sd * 0.2]); for (let k = 0; k < 3; k++) add(jaw, G.cone(0.016, 0.06, 4), claw, [sd * (0.03 + k * 0.03), 0.02, 0.21], [0.1, 0, 0]); });
    for (let k = 0; k < 5; k++) add(jaw, G.cone(0.025, 0.14 + (k % 2) * 0.06, 5), frost, [(k - 2) * 0.06, -0.12, 0.1], [PI, 0, 0]);
    const breath = halo(head, [0, -0.08, 0.35], 0.6, '#d8f4ff', 0.25);
    const arms = [-1, 1].map(sd => { const sh = grp(torso, [sd * 0.62, 0.78, 0.08]);
      add(sh, lump(G.sph(0.25, 14, 10), 0.03, 4, 549 + sd), hide); shard(sh, [sd * 0.12, 0.2, -0.05], [-0.4, 0, -sd * 0.7], [1.8, 1.8, 1.8]); shard(sh, [sd * 0.22, 0.08, 0.1], [0.2, 0, -sd * 1.1], [1.4, 1.4, 1.4], iceD); shard(sh, [sd * 0.05, 0.22, -0.2], [-0.9, 0, -sd * 0.3], [1.4, 1.6, 1.4]); shard(sh, [sd * 0.2, 0.16, -0.15], [-0.6, 0, -sd * 1.0], [1.2, 1.3, 1.2], iceD);
      add(sh, G.cap(0.15, 0.6, 10), hide, [0, -0.42, 0]); plateOn(sh, [0, -0.4, 0], 0.13, [sd, 0, 0.3], 0.14, iceD, 0.4);
      const el = grp(sh, [0, -0.82, 0]); add(el, G.sph(0.17, 10, 8), hide); add(el, lump(G.cap(0.19, 0.5, 10), 0.03, 4, 551 + sd), hide, [0, -0.4, 0]);
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; const o = add(el, G.cone(0.11, 0.5 - (k % 3) * 0.1, 5), k % 2 ? ice : iceD); o.position.set(Math.cos(a) * 0.17, -0.25 - (k % 3) * 0.12, Math.sin(a) * 0.17); o.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(Math.cos(a) * 0.8, 0.75, Math.sin(a) * 0.8 - 0.2).normalize()); }
      const hand = grp(el, [0, -0.82, 0]); add(hand, lump(G.sph(0.21, 12, 10), 0.03, 5, 553 + sd), frost, [0, 0, 0.03], [0, 0, 0], [1.05, 0.9, 1.1]);
      for (let k = 0; k < 4; k++) add(hand, G.cone(0.04, 0.18, 5), claw, [(k - 1.5) * 0.08, -0.12, 0.18], [PI * 0.75, 0, 0]);
      return { sh, el, hand, sd }; });
    const aura = grp(r, [0, 1.2, 0]); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; shard(aura, [Math.sin(a) * 1.1, Math.sin(i * 2.1) * 0.25, Math.cos(a) * 1.1], [Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5 + 0.3], [1.1, 1.3, 1.1], i % 2 ? ice : iceD); } halo(aura, [0, 0, 0], 3.0, '#8ad0ff', 0.25);
    return { root: r, hips, torso, head, jaw, arms, legs, aura, breath };
  },
  pose(s, an, p) {
    let y = 0.8, pitch = 0.72, sx = -1.22, ex = 0.22, sz = 0.18, jw = 0.05, hx = -0.5, br = 0.25, au = 0; const lg = [[-0.25, 0.4], [-0.25, 0.4]];
    if (an === 'stance') { y += wave(p) * 0.02; pitch = 0.72 + wave(p) * 0.03; sx = -1.22 - wave(p) * 0.03; jw = 0.05 + Math.max(0, wave(p)) * 0.1; br = 0.2 + Math.max(0, wave(p)) * 0.3; hx = -0.5 + wave(p, 1, 0.2) * 0.05; }
    if (an === 'run') { const w = wave(p), w2 = wave(p, 1, 0.5); pitch = 0.82 + w * 0.12; y += Math.max(0, w2) * 0.12; sx = -1.3 - w * 0.65; ex = 0.2 + Math.max(0, w) * 0.4;
      lg[0] = lg[1] = [-0.3 + w2 * 0.55, 0.5 + Math.max(0, -w2) * 0.5]; hx = -0.6; }
    let sxs = null;
    if (an === 'swing') { const { k, up, hit } = swg(p);
      pitch = 0.72 - 0.55 * up + hit * 0.35; sx = -1.22 - 1.9 * up + hit * 0.15; ex = 0.22 - up * 0.6 + hit * 0.1; sz = 0.18 - up * 0.08; y += up * 0.1 - hit * 0.12; jw = 0.05 + up * 0.35; hx = -0.5 + up * 0.15 - hit * 0.2;
      lg[0] = [-0.25 - hit * 0.3, 0.4 + hit * 0.4]; lg[1] = [-0.25 + hit * 0.2, 0.4]; }
    if (an === 'cast') { pitch = 0.72 - p * 0.62; sx = -1.22 + p * 0.5; sz = 0.18 + p * 1.35; ex = 0.22 - p * 0.5; y += p * 0.12; jw = 0.05 + p * 0.5; hx = -0.5 - p * 0.25; br = 0.25 + p * 0.6; au = p; lg[0] = lg[1] = [-0.25 + p * 0.25, 0.4 - p * 0.2]; }
    s.hips.position.y = y; s.torso.rotation.x = pitch; s.head.rotation.x = hx - (pitch - 0.72) * 0.6; s.jaw.rotation.x = jw;
    s.arms.forEach((a, i) => { const ph = an === 'stance' ? wave(p, 1, i * 0.5) * 0.03 : 0; a.sh.rotation.set(sx + ph, 0, -a.sd * sz); a.el.rotation.set(ex, 0, a.sd * 0.05); a.hand.rotation.x = an === 'cast' ? 0 : 0.5; });
    s.legs.forEach((L, i) => { L.root.rotation.set(lg[i][0], 0, (i ? -1 : 1) * -0.08); L.knee.rotation.x = lg[i][1]; L.foot.rotation.x = -(lg[i][0] + lg[i][1]) + (an === 'run' ? 0 : 0); });
    s.breath.material.opacity = br; s.breath.scale.setScalar(0.5 + br * 0.9);
    s.aura.visible = au > 0.05; s.aura.scale.setScalar(0.4 + au * 0.7); s.aura.rotation.y = au * 1.2; s.aura.position.y = 0.8 + au * 0.5;
  }
};

/* ---------------- The Outpost Warden: a hooded hook-soldier giant in a snow-crusted greatcoat, a white mask with one slit, an iron lantern-cage with a caught light on a chain ---------------- */
DEF.a19_outpost = {
  h: 132, R: 2.75, cy: 1.62,
  build(r) {
    const coat = m('#5e626c', { kind: 'cloth', rough: 0.95, seed: 550, side: 1 }), coatD = m('#454852', { kind: 'cloth', rough: 0.95, seed: 556 }), snow = m('#eef2f6', { kind: 'flesh', rough: 0.9, seed: 551 }),
      plate = wPlate(552), dk = dSteel(), iron = M.iron(), steel = wSteel(), leather = M.cloth('#3a3430'), fur = m('#8a8478', { kind: 'flesh', rough: 1, seed: 553 }), void_ = m('#06070a', { rough: 1 }),
      lightM = glowM('#effcff'), brassL = M.brass();
    const body = grp(r), sk = grp(body, [0, 1.22, 0]);
    add(sk, folds(lth([[0.001, 0.04], [0.42, 0.02], [0.47, -0.35], [0.6, -0.8], [0.7, -1.08], [0.69, -1.1]], 48), 9, 0.07, 0.0), coat);
    add(sk, G.box(0.12, 1.08, 0.04), coatD, [0, -0.55, 0.56], [-0.15, 0, 0]); for (let i = 0; i < 4; i++) add(sk, G.sph(0.03, 6, 5), steel, [0.09, -0.15 - i * 0.24, 0.49 + i * 0.035]);
    add(sk, lump(G.tor(0.69, 0.06, 8, 48), 0.035, 7, 560), snow, [0, -1.08, 0], [PI / 2, 0, 0], [1, 1, 0.7]);
    const feet = [-1, 1].map(sd => { const f = grp(body, [sd * 0.22, 0.07, 0.18]); add(f, G.box(0.2, 0.14, 0.34), leather, [0, 0, 0.04]); add(f, G.box(0.21, 0.05, 0.12), dk, [0, -0.05, 0.16]); add(f, G.cyl(0.11, 0.12, 0.16, 10), leather, [0, 0.12, -0.02]); return f; });
    const torso = grp(body, [0, 1.22, 0]);
    add(torso, lth([[0.4, 0], [0.47, 0.3], [0.6, 0.7], [0.58, 0.95], [0.3, 1.1], [0.001, 1.12]], 22), coat, [0, 0, 0], [0, 0, 0], [1, 1, 0.82]);
    add(torso, lump(G.sph(0.46, 16, 12), 0.03, 3, 557), coat, [0, 0.82, -0.18], [0, 0, 0], [1.15, 0.8, 0.8]);
    add(torso, G.sph(0.3, 16, 12), plate, [0, 0.6, 0.27], [0, 0, 0], [1.0, 1.05, 0.5]); add(torso, G.box(0.03, 0.5, 0.04), dk, [0, 0.6, 0.42]); add(torso, G.box(0.3, 0.03, 0.04), dk, [0, 0.72, 0.4]);
    add(torso, G.tor(0.45, 0.035, 6, 24), leather, [0, 0.06, 0], [PI / 2, 0, 0], [1, 0.82, 1]); add(torso, G.box(0.14, 0.12, 0.05), steel, [0, 0.06, 0.37]);
    add(torso, G.box(0.07, 1.1, 0.03), leather, [0, 0.55, 0.38], [0, 0, 0.6]); for (let i = 0; i < 3; i++) hookG(torso, steel, { L: 0.04, r: 0.05, t: 0.014, p: [-0.15 + i * 0.15, 0.36 + i * 0.2, 0.42], rot: [0, -PI / 2, 0] });
    add(torso, lth([[0.001, 1.22], [0.3, 1.18], [0.68, 0.98], [0.75, 0.84], [0.001, 0.88]], 26), fur);
    add(torso, lump(G.tor(0.45, 0.11, 8, 36), 0.05, 5, 570), snow, [0, 1.1, -0.02], [PI / 2, 0, 0], [1, 0.9, 0.45]);
    const head = grp(torso, [0, 1.12, 0.22]);
    add(head, new T.LatheGeometry([[0.29, -0.1], [0.32, 0.06], [0.31, 0.34], [0.2, 0.52], [0.001, 0.56]].map(q => new T.Vector2(q[0], q[1])), 26, 0.75, TAU - 1.5), coat, [0, 0, -0.04], [-0.22, 0, 0]);
    add(head, G.cone(0.13, 0.42, 10), coat, [0, 0.42, -0.3], [-1.25, 0, 0]); add(head, lump(G.sph(0.2, 10, 8), 0.04, 6, 580), snow, [0, 0.5, -0.12], [0, 0, 0], [1.2, 0.35, 1.1]);
    add(head, G.sph(0.24, 14, 10), void_, [0, 0.16, 0.06], [0, 0, 0], [0.95, 1.1, 0.75]);
    add(head, G.sph(0.2, 16, 12), plate, [0, 0.16, 0.2], [0, 0, 0], [0.85, 1.15, 0.42]); add(head, G.box(0.035, 0.24, 0.06), void_, [0, 0.17, 0.27]);
    add(head, G.box(0.018, 0.2, 0.065), glowM('#b8f4ff'), [0, 0.17, 0.28]); halo(head, [0, 0.17, 0.34], 0.55, '#9ae8ff', 0.55);
    const arms = [-1, 1].map(sd => { const sh = grp(torso, [sd * 0.6, 0.92, 0]); add(sh, lth([[0.13, 0.05], [0.15, -0.3], [0.17, -0.55], [0.001, -0.55]], 12), coat); add(sh, lump(G.sph(0.2, 10, 8), 0.03, 6, 590 + sd), snow, [sd * 0.04, 0.12, 0], [0, 0, 0], [1.2, 0.5, 1.1]);
      const el = grp(sh, [0, -0.55, 0]); add(el, lth([[0.15, 0.02], [0.17, -0.25], [0.2, -0.42], [0.001, -0.42]], 12), coat); add(el, G.tor(0.19, 0.05, 6, 16), fur, [0, -0.42, 0], [PI / 2, 0, 0]);
      const hand = grp(el, [0, -0.5, 0]); add(hand, G.sph(0.11, 10, 8), leather, [0, 0, 0], [0, 0, 0], [1, 1.15, 1.1]); add(hand, G.box(0.18, 0.06, 0.16), dk, [0, 0.05, 0.02]);
      if (sd > 0) { const w = grp(hand, [0, -0.04, 0.02]); add(w, G.cyl(0.04, 0.04, 0.3, 8), leather, [0, 0, 0]); hookG(w, steel, { L: 0.3, r: 0.22, t: 0.06, p: [0, -0.12, 0], rot: [0, -PI / 2, 0] }); }
      return { sh, el, hand, sd }; });
    const cage = grp(r); add(cage, G.tor(0.06, 0.018, 6, 12), iron, [0, -0.02, 0]); add(cage, G.cone(0.32, 0.24, 8), dk, [0, -0.18, 0]); add(cage, G.cyl(0.32, 0.32, 0.04, 8), iron, [0, -0.3, 0]);
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TAU, c = Math.cos(a), n = Math.sin(a); add(cage, G.tube([[c * 0.29, -0.3, n * 0.29], [c * 0.34, -0.55, n * 0.34], [c * 0.28, -0.8, n * 0.28]], 0.016, 10, 4), iron); add(cage, lump(G.sph(0.035, 6, 5), 0.01, 9, 600 + i), snow, [c * 0.335, -0.48 - (i % 3) * 0.07, n * 0.335]); }
    add(cage, G.tor(0.34, 0.02, 6, 24), iron, [0, -0.55, 0], [PI / 2, 0, 0]); add(cage, G.cyl(0.29, 0.26, 0.05, 8), dk, [0, -0.82, 0]); add(cage, G.cone(0.06, 0.14, 6), dk, [0, -0.91, 0], [PI, 0, 0]);
    add(cage, G.box(0.08, 0.1, 0.05), brassL, [0, -0.6, 0.35]); add(cage, G.tor(0.03, 0.01, 4, 10, PI), brassL, [0, -0.54, 0.35]);
    const lt = grp(cage, [0, -0.55, 0]); add(lt, lump(G.ico(0.15, 2), 0.04, 7, 610), lightM); const lh = halo(lt, [0, 0, 0], 1.6, '#7fd8ff', 0.8); halo(lt, [0, 0, 0], 0.45, '#ffffff', 0.85);
    const chG = grp(r);
    return { root: r, body, sk, torso, head, arms, feet, cage, lt, lh, chG, iron };
  },
  pose(s, an, p) {
    let lean = 0.25, y = 0, sway = 0, ax = 0.08, az = 0, len = 0.55, lf = 1, hx = 0.1; const [A, B] = s.arms;
    A.sh.rotation.set(-0.55, 0, -0.28); A.el.rotation.set(-0.5, 0, 0); B.sh.rotation.set(-0.2, 0, 0.3); B.el.rotation.set(-0.5, 0, 0); s.feet.forEach(f => f.position.z = 0.18);
    if (an === 'stance') { y = wave(p) * 0.012; lean = 0.25 + wave(p) * 0.02; ax = 0.06 + wave(p) * 0.12; az = wave(p, 1, 0.25) * 0.1; lf = 1 + wave(p, 2) * 0.1; }
    if (an === 'run') { lean = 0.42; y = Math.abs(wave(p, 2)) * 0.035; sway = wave(p) * 0.06; s.feet.forEach((f, i) => f.position.z = 0.15 + wave(p, 1, i * 0.5) * 0.18); ax = -0.55 + wave(p, 2) * 0.12; az = wave(p) * 0.15; A.sh.rotation.x = -0.2; B.sh.rotation.x = -0.1 + wave(p) * 0.3; }
    if (an === 'swing') { const { k, up, hit } = swg(p);
      A.sh.rotation.set(-0.55 - 1.9 * up + hit * 0.2, 0, -0.28 + up * 0.1); A.el.rotation.x = -0.5 + up * 0.3; ax = 0.08 - 2.1 * up + hit * 1.9; len = 0.55 + hit * 0.35; lean = 0.25 - 0.15 * up + 0.3 * hit; B.sh.rotation.x = -0.2 + up * 0.4; lf = 1 + hit * 0.5; hx = 0.1 - up * 0.2; }
    if (an === 'cast') { A.sh.rotation.set(-0.55 - 2.25 * p, 0, -0.28 + p * 0.1); A.el.rotation.x = -0.5 + p * 0.35; ax = 0.06 - p * 0.1; lean = 0.25 - 0.3 * p; lf = 1 + p * 1.4; hx = 0.1 - p * 0.45; B.sh.rotation.set(-0.2 - p * 0.4, 0, 0.3 + p * 0.6); }
    s.body.position.y = y; s.torso.rotation.set(lean, 0, sway); s.sk.rotation.set(lean * 0.25, 0, -sway * 0.6); s.head.rotation.x = hx;
    hang(s.root, A.hand, s.cage, s.chG, len, ax, az, 0.045, s.iron, 0);
    s.lt.scale.setScalar(0.85 + lf * 0.2); s.lh.scale.setScalar(1.2 * lf); s.lh.material.opacity = Math.min(0.95, 0.45 + lf * 0.2); s.lt.rotation.y = p * TAU * 0.25;
  }
};

} /* end of group A helpers block */
// ===== end of group A =====

// (spacer: keep these lines so the two groups merge cleanly)
// (spacer)
// (spacer)
// (spacer)

// ===== PART TWO bodies, group B (acts XX-XXIII, enemies rooteel, frostthing, unlit). Only the group B job edits between these lines. =====
/* ---- group B shared bits (names start gb so they never clash with groups A and C) ---- */
const gbM = {
  snow: (s = 401) => m('#eef3f8', { kind: 'stone', rough: 0.95, seed: s }),
  ice: () => m('#9fd6ee', { rough: 0.06, metal: 0.15, op: 0.74, glow: '#3a9ccc', gi: 0.45 }),
  bark: (c = '#4a3828', s = 402) => m(c, { kind: 'wood', rough: 0.85, seed: s }),
  root: () => m('#d8f89a', { glow: '#9ee05a', gi: 1.7, rough: 0.4 }),
};
/* turn an object so its +y (aim 'y') or +z (aim 'z') points along dir */
function gbAim(o, dir, ax = 'y') { o.quaternion.setFromUnitVectors(ax === 'y' ? V3(0, 1, 0) : V3(0, 0, 1), V3(...dir).normalize()); return o; }
/* a straight tapered bone from a to b (r0 at a, r1 at b) */
function gbBone(g, a, b, r0, r1, mat, seg = 7) {
  const A = a.isVector3 ? a.clone() : V3(...a), Bv = b.isVector3 ? b.clone() : V3(...b), d = Bv.clone().sub(A), L = Math.max(0.001, d.length());
  const o = add(g, G.cyl(r1, r0, L, seg), mat); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o;
}
/* a point given in the local space of o, written in the space of r (o is somewhere below r) */
function gbIn(r, o, p) { r.updateMatrixWorld(true); return r.worldToLocal(o.localToWorld(V3(...p))); }
const gbA = v => [v.x, v.y, v.z];
/* a braided root: n strands twisted round a curve, a glowing core between them */
function gbBraid(g, pts, rad, taper, bark, core, n = 3, turns = 7, sw = 0.8, cw = 0.75) {
  const cu = curve(pts), N = 40, fr = cu.computeFrenetFrames(N, false);
  for (let s = 0; s < n; s++) { const q = []; for (let i = 0; i <= N; i++) { const t = i / N, c = cu.getPointAt(t), ph = t * turns * TAU + s * TAU / n, k = rad * taper(t);
    q.push([c.x + (fr.normals[i].x * Math.cos(ph) + fr.binormals[i].x * Math.sin(ph)) * k, c.y + (fr.normals[i].y * Math.cos(ph) + fr.binormals[i].y * Math.sin(ph)) * k, c.z + (fr.normals[i].z * Math.cos(ph) + fr.binormals[i].z * Math.sin(ph)) * k]); }
    add(g, G.tube(q, 1, 60, 6, t => rad * sw * taper(t)), bark); }
  if (core) add(g, G.tube(pts, 1, 40, 8, t => rad * cw * taper(t)), core);
  return cu;
}

/* ================= Act XX · Kell ================= */
/* The Ice Wyrm: a blue-grey wyrm swimming through snow, humps breaking the drift, a shovel-snouted eyeless head lined with cold pits */
DEF.a20_icewyrm = {
  h: 118, R: 2.4, cy: 1.05,
  build(r) {
    const hide = m('#4e6c88', { kind: 'scale', rough: 0.45, metal: 0.15, seed: 410 }), belly = m('#dfe9ee', { kind: 'flesh', rough: 0.6, seed: 411 }),
      ice = gbM.ice(), snow = gbM.snow(), pit = glowM('#a8f6ff'), tooth = m('#eefcff', { rough: 0.15, glow: '#bfefff', gi: 0.5 });
    const g = grp(r, [0, 0, 0.3]);
    [[-1.75, 0.6], [-1.0, 0.8], [-0.22, 0.95]].forEach(([z, s], i) => {
      add(g, lump(G.sph(0.5, 20, 10), 0.08, 3, 412 + i), snow, [0, -0.06, z], [0, i, 0], [s * 1.15, s * 0.42, s * 0.95]);
      for (let j = 0; j < 6; j++) add(g, lump(G.dod(0.07 + (j % 3) * 0.04), 0.02, 6, 420 + i * 6 + j), snow, [Math.cos(j * 1.1 + i) * 0.55 * s, 0.01, z + Math.sin(j * 1.1 + i) * 0.42 * s], [j, i, 0]);
    });
    const body = grp(g), head = grp(g), skull = grp(head);
    add(skull, lump(G.sph(0.25, 20, 14), 0.025, 4, 430), hide, [0, 0.06, -0.02], [0, 0, 0], [1.05, 0.66, 1.2]);
    add(skull, lump(G.cone(0.21, 0.72, 12, 1), 0.02, 5, 431), hide, [0, 0.03, 0.38], [PI / 2, 0, 0], [1.15, 1, 0.5]);
    add(skull, G.cone(0.05, 0.3, 5), ice, [0, 0.1, 0.62], [1.1, 0, 0]);
    [-1, 1].forEach(sd => { for (let i = 0; i < 4; i++) add(skull, G.sph(0.028, 6, 5), pit, [sd * (0.19 - i * 0.035), 0.07, 0.1 + i * 0.12]);
      add(skull, G.tube([[sd * 0.12, 0.12, -0.08], [sd * 0.3, 0.24, -0.38], [sd * 0.36, 0.42, -0.72]], 0.045, 12, 6, f => 1 - f * 0.85), ice); });
    for (let i = 0; i < 7; i++) { const a = (i - 3) / 3; add(skull, G.cone(0.04, 0.42 - Math.abs(a) * 0.14, 5), ice, [a * 0.17, 0.2, -0.18], [-1.0 + Math.abs(a) * 0.25, 0, -a * 0.5]); }
    for (let i = 0; i < 6; i++) [-1, 1].forEach(sd => add(skull, G.cone(0.02, 0.12, 4), tooth, [sd * (0.17 - i * 0.026), -0.06, 0.12 + i * 0.085], [PI, 0, 0]));
    const jaw = grp(head, [0, -0.06, -0.02]);
    add(jaw, lump(G.cone(0.17, 0.66, 10, 1), 0.015, 5, 432), hide, [0, -0.03, 0.34], [PI / 2, 0, 0], [1.1, 1, 0.38]);
    add(jaw, G.cone(0.12, 0.5, 10, 1), belly, [0, -0.07, 0.3], [PI / 2, 0, 0], [1.1, 1, 0.25]);
    for (let i = 0; i < 6; i++) [-1, 1].forEach(sd => add(jaw, G.cone(0.018, 0.1, 4), tooth, [sd * (0.15 - i * 0.024), 0.03, 0.1 + i * 0.08]));
    const breath = halo(head, [0, -0.05, 0.85], 1.2, '#9ff0ff', 0);
    return { g, body, head, jaw, breath, hide, belly, ice, snow };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, sp = an === 'run' ? 2 : 1, w = o => Math.sin((p * sp + o) * TAU), run = an === 'run';
    let hx = w(0) * 0.12, hy = 1.42 + w(0.25) * 0.05, hz = 0.38, jaw = 0.12 + Math.max(0, w(0.1)) * 0.08, dir = [0, -0.2, 1];
    if (run) { hx = w(0) * 0.08; hy = 1.2 + w(0.25) * 0.06; hz = 0.6; dir = [0, -0.1, 1]; }
    if (an === 'swing') { if (k < 0) { hy = 1.45 - k * 0.7; hz = 0.35 + k * 0.6; jaw = -k * 1.1; dir = [0, 0.4, 1]; } else { hy = 1.87 - k * 1.05; hz = -0.01 + k * 0.95; jaw = Math.max(0.05, 0.66 - k * 0.6); dir = [0, -0.9, 1]; } hx = 0; }
    if (an === 'cast') { hy = 1.55 + p * 0.45; hz = 0.3 - p * 0.1; jaw = p * 0.85; dir = [0, 0.15 + p * 0.5, 1]; hx = 0; }
    rebuild(s.body, b => {
      const arc = (z0, z1, h, r0, r1, ph, n) => { const pts = []; for (let j = 0; j <= 10; j++) { const f = j / 10; pts.push([Math.sin(f * PI * 2 + ph) * 0.07, -0.18 + Math.sin(f * PI) * (h + 0.18), z0 + (z1 - z0) * f]); }
        add(b, G.tube(pts, 1, 32, 10, f => lerp(r0, r1, f)), s.hide); add(b, G.tube(pts.map(q => [q[0], q[1] - 0.08, q[2]]), 1, 32, 8, f => lerp(r0, r1, f) * 0.8), s.belly);
        const cu = curve(pts); for (let i = 1; i < n; i++) { const t = i / n, q = cu.getPointAt(t), rr = lerp(r0, r1, t); add(b, G.cone(0.05, 0.26 * Math.sin(t * PI) + 0.06, 5), s.ice, [q.x, q.y + rr + 0.07, q.z], [-0.45, 0, 0]); } };
      arc(-1.72, -1.06, 0.4 + (run ? w(0) * 0.2 : w(0) * 0.04), 0.12, 0.16, p * TAU, 5);
      arc(-0.96, -0.3, 0.56 + (run ? w(0.3) * 0.22 : w(0.2) * 0.05), 0.17, 0.21, p * TAU + 1, 6);
      const tw = run ? w(0.5) * 0.25 : w(0.5) * 0.12, tail = [[0, -0.15, -1.8], [0, 0.15, -1.98], [tw, 0.45, -2.12]];
      add(b, G.tube(tail, 1, 16, 8, f => 0.11 - f * 0.07), s.hide);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.35; add(b, G.cone(0.05, 0.4 - Math.abs(i - 2) * 0.08, 4), s.ice, [tw + Math.sin(a) * 0.15, 0.62 + Math.cos(a) * 0.12, -2.14], [-0.5, 0, -a]); }
      const nk = [[0, -0.2, -0.24], [0, 0.35, -0.16], [hx * 0.5, lerp(0.35, hy, 0.65), lerp(-0.16, hz, 0.4)], [hx, hy, hz - 0.15]];
      add(b, G.tube(nk, 1, 32, 12, f => 0.24 - f * 0.08), s.hide); add(b, G.tube(nk.map(q => [q[0], q[1], q[2] + 0.07]), 1, 32, 8, f => 0.2 - f * 0.07), s.belly);
      const cu = curve(nk); for (let i = 1; i < 7; i++) { const t = i / 7, q = cu.getPointAt(t), tg = cu.getTangentAt(t); const o = add(b, G.cone(0.05, 0.28 - t * 0.12, 5), s.ice, [q.x, q.y, q.z]); gbAim(o, [0, tg.z * 0.8, -tg.y - 0.4]); o.translateY(0.25 - t * 0.06); }
      if (run || an === 'swing' && k > 0.6) for (let i = 0; i < 10; i++) { const q = (i / 10 + p * 2) % 1, z = [-1.72, -0.96, -0.3][i % 3]; add(b, G.sph(0.045 + (i % 3) * 0.02, 6, 5), s.snow, [Math.sin(i * 2.3) * (0.3 + q * 0.4), 0.1 + Math.sin(q * PI) * 0.45, z - q * 0.4]); }
    });
    s.head.position.set(hx, hy, hz); gbAim(s.head, dir, 'z'); s.jaw.rotation.x = jaw;
    s.breath.material.opacity = an === 'cast' ? 0.25 + p * 0.55 : 0; s.breath.scale.setScalar(an === 'cast' ? 0.6 + p * 1.4 : 1);
  }
};

/* The Tithe-Post Guardian: a fluted white pillar with a rook-helm, cold tally marks cut in it, stone arms held on by blue light, hopping on its snowy plinth */
DEF.a20_postguard = {
  h: 126, R: 2.3, cy: 1.35,
  build(r) {
    const st = m('#c9c4bb', { kind: 'stone', rough: 0.85, seed: 440 }), st2 = m('#8c8884', { kind: 'stone', rough: 0.9, seed: 441 }), snow = gbM.snow(442), ice = gbM.ice(), iron = M.dark(),
      rune = m('#c8f4ff', { glow: '#6fd4ff', gi: 2.4 }), joint = glowM('#9fe8ff');
    const body = grp(r);
    add(body, lump(G.box(1.0, 0.36, 0.9, 3), 0.02, 3, 443), st2, [0, 0.18, 0]);
    add(body, lump(G.box(1.08, 0.1, 0.98, 4), 0.03, 4, 444), snow, [0, 0.38, 0]);
    [-1, 1].forEach(sd => { add(body, G.box(1.03, 0.06, 0.05), iron, [0, 0.12, sd * 0.46]); add(body, G.box(0.05, 0.06, 0.93), iron, [sd * 0.51, 0.12, 0]); });
    for (let i = 0; i < 9; i++) add(body, G.cone(0.025, 0.1 + (i % 3) * 0.06, 5), ice, [-0.44 + i * 0.11, 0.3 - (0.05 + (i % 3) * 0.03), 0.47], [PI, 0, 0]);
    const torso = grp(body, [0, 0.43, 0]);
    add(torso, G.cyl(0.3, 0.34, 1.12, 24), st, [0, 0.56, 0]);
    add(torso, G.tor(0.35, 0.05, 6, 24), st2, [0, 0.04, 0], [PI / 2, 0, 0]); add(torso, G.tor(0.31, 0.04, 6, 24), st2, [0, 1.08, 0], [PI / 2, 0, 0]);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.55) continue; add(torso, G.box(0.04, 0.98, 0.03), st2, [Math.sin(a) * 0.32, 0.56, Math.cos(a) * 0.32], [0, a, 0]); }
    for (let row = 0; row < 3; row++) for (let gI = 0; gI < 2; gI++) { const y = 0.3 + row * 0.25, x0 = -0.15 + gI * 0.17;
      for (let i = 0; i < 4; i++) { const x = x0 + i * 0.03; add(torso, G.box(0.012, 0.14, 0.02), rune, [x, y, Math.sqrt(0.105 - x * x)]); }
      add(torso, G.box(0.15, 0.014, 0.02), rune, [x0 + 0.045, y, Math.sqrt(0.105 - (x0 + 0.045) ** 2) + 0.01], [0, 0, 0.6]); }
    const sp = []; for (let i = 0; i <= 14; i++) { const a = i * 0.75 + 1.8; sp.push([Math.sin(a) * 0.36, 0.15 + i * 0.06, Math.cos(a) * 0.36]); } chain(torso, sp, 0.07, iron);
    add(torso, lump(G.box(1.02, 0.17, 0.62, 2), 0.015, 4, 445), st, [0, 1.18, 0]);
    [-1, 1].forEach(sd => { add(torso, G.tor(0.1, 0.045, 8, 16), st, [sd * 0.5, 1.12, 0.2], [0, 0, 0]); add(torso, G.tor(0.1, 0.045, 8, 16), st, [sd * 0.5, 1.12, -0.2], [0, 0, 0]); });
    add(torso, lump(G.box(1.12, 0.08, 0.7, 2), 0.01, 4, 446), st2, [0, 1.3, 0]); add(torso, lump(G.box(1.1, 0.06, 0.66, 3), 0.025, 4, 447), snow, [0, 1.36, 0]);
    [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) add(torso, lump(G.box(0.42 - i * 0.06, 0.08, 0.5 - i * 0.04, 2), 0.012, 4, 448 + sd * 3 + i), i % 2 ? st2 : st, [sd * (0.56 + i * 0.07), 1.42 - i * 0.1, 0], [0, 0, -sd * (0.25 + i * 0.2)]); });
    add(torso, lump(G.box(0.86, 1.05, 0.08, 4), 0.03, 3, 449), st2, [0, 0.82, -0.36], [-0.1, 0, 0]); for (let i = 0; i < 5; i++) add(torso, lump(G.box(0.16, 0.22 + (i % 2) * 0.12, 0.07, 2), 0.02, 4, 480 + i), st2, [-0.34 + i * 0.17, 0.2 - (i % 2) * 0.06, -0.42], [-0.12, 0, 0]);
    const head = grp(torso, [0, 1.4, 0.02]);
    add(head, lump(G.tor(0.24, 0.07, 8, 16), 0.015, 4, 459), st2, [0, 0.03, 0], [PI / 2, 0, 0]);
    add(head, G.cyl(0.23, 0.26, 0.46, 16), st, [0, 0.25, 0]); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.26; add(head, G.box(0.14, 0.13, 0.09), st, [Math.sin(a) * 0.21, 0.54, Math.cos(a) * 0.21], [0, a, 0]); }
    add(head, G.box(0.04, 0.3, 0.42), st2, [0, 0.66, -0.04]);
    add(head, G.box(0.34, 0.045, 0.06), rune, [0, 0.3, 0.235]); add(head, G.box(0.045, 0.16, 0.06), rune, [0, 0.21, 0.245]);
    const eyeH = halo(head, [0, 0.3, 0.33], 0.8, '#8fe0ff', 0.55);
    const arms = [-1, 1].map(sd => {
      const sh = grp(torso, [sd * 0.66, 1.18, 0]), el = grp(sh, [0, -0.62, 0]), hand = grp(el, [0, -0.56, 0]);
      add(sh, lump(G.box(0.2, 0.42, 0.22, 2), 0.02, 4, 450 + sd), st, [0, -0.29, 0]); add(sh, G.sph(0.06, 8, 6), joint, [0, -0.56, 0]);
      add(el, lump(G.box(0.19, 0.38, 0.21, 2), 0.02, 4, 452 + sd), st, [0, -0.24, 0]); add(el, G.sph(0.055, 8, 6), joint, [0, -0.49, 0]);
      add(hand, lump(G.box(0.17, 0.17, 0.19, 2), 0.02, 5, 454 + sd), st2, [0, -0.04, 0]);
      if (sd > 0) { const sw = grp(hand, [0, -0.05, 0.05]); add(sw, G.cyl(0.035, 0.035, 0.26, 8), iron, [0, 0.05, 0]); add(sw, G.sph(0.06, 8, 6), st2, [0, 0.2, 0]); add(sw, G.box(0.08, 0.07, 0.5), st2, [0, -0.1, 0]);
        add(sw, lump(G.box(0.06, 1.35, 0.19, 6), 0.012, 6, 456), st, [0, -0.8, 0]); add(sw, G.cone(0.095, 0.2, 4), st, [0, -1.57, 0], [PI, PI / 4, 0], [0.4, 1, 1]); add(sw, G.box(0.07, 1.1, 0.018), rune, [0, -0.75, 0]); }
      else { const sl = grp(hand, [-0.12, -0.12, 0.08]); add(sl, lump(G.box(0.09, 0.92, 0.62, 3), 0.015, 5, 457), st2, [0, 0, 0]); add(sl, lump(G.box(0.1, 0.05, 0.6, 3), 0.02, 5, 458), snow, [0, 0.47, 0]);
        for (let i = 0; i < 5; i++) add(sl, G.box(0.02, 0.2, 0.025), rune, [-0.05, 0.1, -0.12 + i * 0.06]); add(sl, G.box(0.02, 0.025, 0.3), rune, [-0.055, 0.1, 0], [0.6, 0, 0]); add(sl, G.tor(0.12, 0.02, 6, 16), rune, [-0.05, -0.22, 0], [0, PI / 2, 0]); }
      return { sh, el, hand, sd };
    });
    const shards = []; for (let i = 0; i < 9; i++) shards.push(add(r, lump(G.dod(0.06 + (i % 3) * 0.03), 0.01, 6, 460 + i), i % 3 ? st : ice));
    const glow = halo(torso, [0, 0.5, 0.4], 1.4, '#7fd8ff', 0.2);
    return { body, torso, head, arms, shards, glow, eyeH, puffs: [0, 1, 2, 3, 4, 5].map(i => add(r, lump(G.sph(0.09, 8, 6), 0.02, 4, 470 + i), snow)) };
  },
  pose(s, an, p) {
    const [L, Rr] = s.arms; let y = 0, tilt = 0, tw = 0, puff = 0;
    s.arms.forEach(a => { a.sh.rotation.set(0, 0, a.sd * 0.12); a.el.rotation.set(0, 0, 0); a.hand.rotation.set(0, 0, 0); });
    Rr.sh.rotation.x = -0.25; Rr.el.rotation.x = -1.15; L.sh.rotation.x = -0.35; L.el.rotation.x = -0.95; L.hand.rotation.y = 0.2;
    if (an === 'stance') { y = wave(p) * 0.015; Rr.sh.rotation.x += wave(p) * 0.04; L.sh.rotation.x -= wave(p) * 0.04; }
    if (an === 'run') { const h = Math.abs(wave(p, 2)); y = h * 0.26; tilt = 0.1 + (1 - h) * 0.06; Rr.sh.rotation.x = -0.1 - h * 0.25; L.sh.rotation.x = -0.45 - h * 0.15; puff = 1 - h; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.9);
      Rr.sh.rotation.x = -2.7 * up + (k > 0 ? 0.25 : 0); Rr.el.rotation.x = -0.35 - (k > 0 ? 0 : 0.3); Rr.sh.rotation.z = 0.12 - up * 0.2;
      tw = k * 0.3; tilt = Math.max(0, k) * 0.2 - up * 0.08; y = Math.max(0, -k) * 0.06; puff = k > 0.9 ? 1 : 0; L.sh.rotation.x = -0.2; }
    if (an === 'cast') { L.sh.rotation.x = -0.35 - p * 1.4; L.el.rotation.x = -0.5 - p * 0.6; L.sh.rotation.z = -0.12 - p * 0.2; Rr.sh.rotation.x = -0.1; Rr.el.rotation.x = -0.6; tilt = -p * 0.1; y = p * 0.12; }
    s.body.position.y = y; s.body.rotation.x = tilt; s.torso.rotation.y = tw;
    s.glow.material.opacity = an === 'cast' ? 0.15 + p * 0.6 : 0.07 + (an === 'stance' ? wave(p) * 0.03 : 0); s.glow.scale.setScalar(an === 'cast' ? 1.4 + p * 1.2 : 1.4);
    s.shards.forEach((o, i) => { const on = an === 'cast', a = i / 9 * TAU + p * 2.5, rr = 0.75 + (i % 3) * 0.15; o.visible = on; o.position.set(Math.cos(a) * rr, 0.3 + (i % 4) * 0.35 + p * 0.5, Math.sin(a) * rr); o.rotation.set(i + p * 4, i * 2, 0); });
    s.puffs.forEach((o, i) => { const a = i / 6 * TAU; o.visible = puff > 0.55; o.position.set(Math.cos(a) * (0.55 + puff * 0.3), 0.04, Math.sin(a) * (0.5 + puff * 0.3)); o.scale.set(0.8 + puff, 0.45, 0.8 + puff); });
  }
};

/* ================= Act XXI · Hush ================= */
/* The Unlit matriarch: a long, starved, eyeless thing on spider-high elbows; huge ear-fans for hunting by sound, a mouth that opens sideways */
DEF.a21_stalker = {
  h: 124, R: 2.4, cy: 1.15,
  build(r) {
    const skin = m('#2c2734', { kind: 'flesh', rough: 0.4, metal: 0.25, seed: 460 }), bone = m('#cfc6d6', { rough: 0.45 }), memb = m('#5a3a78', { op: 0.85, side: 1, rough: 0.5, glow: '#4a2070', gi: 0.7 }),
      vio = glowM('#d8c0ff'), mouthG = glowM('#a070ff'), s_rib = m('#7a6e88', { rough: 0.5 });
    const body = grp(r, [0, 1.25, 0]);
    add(body, lump(G.cap(0.21, 0.85, 12), 0.03, 4, 461), skin, [0, -0.15, -0.45], [PI / 2 - 0.33, 0, 0], [1.05, 1, 0.82]);
    for (let i = 0; i < 6; i++) { const f = i / 5; add(body, G.tor(0.215 - f * 0.03, 0.014, 6, 18), s_rib, [0, lerp(0.0, -0.28, f), lerp(-0.05, -0.8, f)], [-0.33, 0, 0], [1.05, 1, 1]); }
    [-1, 1].forEach(sd => add(body, lump(G.sph(0.2, 14, 10), 0.03, 4, 466 + sd), skin, [sd * 0.17, 0.08, 0.02], [0, 0, 0], [0.9, 0.8, 1.3]));
    add(body, lump(G.sph(0.24, 14, 10), 0.03, 4, 468), skin, [0, -0.06, 0.12], [0, 0, 0], [1, 1, 0.9]);
    add(body, lump(G.sph(0.26, 14, 10), 0.03, 4, 462), skin, [0, -0.33, -0.95], [0, 0, 0], [1, 0.9, 1.1]);
    for (let i = 0; i < 11; i++) { const f = i / 10; add(body, G.cone(0.035, 0.26 + Math.sin(f * PI) * 0.34, 5), bone, [0, lerp(0.26, -0.06, f), lerp(0.05, -1.05, f)], [-0.8, 0, 0]); }
    const neckG = grp(body, [0, 0.04, 0.15]);
    add(neckG, G.tube([[0, 0, 0], [0, 0.0, 0.3], [0, -0.12, 0.55]], 0.09, 12, 8, f => 1 - f * 0.3), skin);
    const head = grp(neckG, [0, -0.14, 0.6]);
    head.scale.setScalar(1.3); add(head, lump(G.sph(0.19, 18, 12), 0.015, 5, 463), skin, [0, 0.03, 0.12], [0.15, 0, 0], [0.72, 0.8, 1.7]);
    add(head, G.sph(0.035, 8, 6), mouthG, [0, -0.04, 0.32]); const mh = halo(head, [0, -0.04, 0.36], 0.7, '#9a60ff', 0.25);
    const flaps = [-1, 1].map(sd => { const f = grp(head, [sd * 0.04, -0.06, 0.12]); add(f, lump(G.sph(0.12, 12, 8), 0.01, 6, 464 + sd), skin, [sd * 0.03, 0, 0.13], [0, 0, 0], [0.4, 0.65, 1.4]);
      for (let i = 0; i < 6; i++) add(f, G.cone(0.008, 0.07, 4), bone, [-sd * 0.0, -0.02 + (i % 2) * 0.03, 0.04 + i * 0.045], [0, 0, sd * PI / 2]); return f; });
    const ears = [-1, 1].map(sd => { const e = grp(head, [sd * 0.11, 0.08, 0.0]), fan = grp(e, [0, 0, 0], [0, -PI / 2, 0]), pts = [[0, 0]];
      for (let i = 0; i <= 10; i++) { const a = -0.3 + i * 0.25, rr = i % 2 ? 0.42 : 0.52; pts.push([-Math.sin(a) * rr, Math.cos(a) * rr]); }
      add(fan, G.ext(pts, 0.008, 0), memb); for (let i = 0; i <= 10; i += 2) { const a = -0.3 + i * 0.25; add(fan, G.tube([[0, 0, 0], [-Math.sin(a) * 0.3, Math.cos(a) * 0.3, 0.01], [-Math.sin(a) * 0.53, Math.cos(a) * 0.53, 0]], 0.012, 8, 4, f => 1 - f * 0.7), bone); }
      add(fan, G.tube([[0, 0, 0.012], [-0.15, 0.25, 0.012], [-0.42, 0.3, 0.012]], 0.006, 10, 4), vio); e.rotation.z = -sd * 0.35; e.rotation.y = sd * 0.25; return e; });
    const legs = grp(r), rings = [0, 1, 2].map(i => add(r, G.tor(0.3, 0.018, 6, 32), glowM('#b890ff', 0.5)));
    return { body, neckG, head, flaps, ears, legs, rings, mh, skin, bone, vio };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.8);
    let y = 1.25, pitch = 0, neck = 0.1, turn = 0, mouth = 0.05, ear = 0; const feet = [];
    const fr = (sd, z, lift) => [sd * 0.62, lift, 0.78 + z], hi = (sd, z, lift) => [sd * 0.52, lift, -1.05 + z];
    if (an === 'stance') { y += wave(p) * 0.03; turn = wave(p) * 0.35; neck = 0.1 + wave(p, 1, 0.25) * 0.08; ear = Math.max(0, wave(p, 2)) * 0.25;
      feet.push(fr(-1, 0, 0), fr(1, 0, 0), hi(-1, 0, 0), hi(1, 0, 0)); }
    if (an === 'run') { const a = wave(p), b = wave(p, 1, 0.5), la = Math.max(0, wave(p, 1, 0.25)), lb = Math.max(0, wave(p, 1, 0.75));
      y += la * 0.12 - 0.05; pitch = 0.1 + a * 0.08; neck = 0.25; ear = -0.3;
      feet.push(fr(-1, a * 0.45, la * 0.35), fr(1, a * 0.45 + 0.08, la * 0.35), hi(-1, b * 0.4, lb * 0.3), hi(1, b * 0.4 - 0.08, lb * 0.3)); }
    if (an === 'swing') { pitch = -0.55 * up + Math.max(0, k) * 0.25; y += up * 0.35; neck = -0.2 * up + 0.2; mouth = up * 0.6;
      const t = Math.max(0, k) / 1.3, fy = lerp(1.6, 0.05, t), fz = lerp(0.55, 1.45, t) - up * 0.1;
      feet.push([-0.5, k < 0 ? 0.3 + up * 1.2 : fy, k < 0 ? 0.6 : fz], [0.5, k < 0 ? 0.3 + up * 1.35 : fy + 0.08, k < 0 ? 0.55 : fz - 0.05], hi(-1, 0.25 * up, 0), hi(1, 0.25 * up, 0)); }
    if (an === 'cast') { neck = 0.1 - p * 0.9; mouth = 0.1 + p * 0.9; ear = p * 0.9; pitch = -p * 0.18; y += p * 0.12; feet.push(fr(-1, 0.1, 0), fr(1, 0.1, 0), hi(-1, 0, 0), hi(1, 0, 0)); }
    s.body.position.y = y; s.body.rotation.x = pitch; s.neckG.rotation.set(neck, turn, 0);
    s.flaps.forEach((f, i) => f.rotation.y = (i ? 1 : -1) * mouth * 0.7); s.ears.forEach((e, i) => { const sd = i ? 1 : -1; e.rotation.z = -sd * (0.35 + ear * 0.5); e.rotation.x = -ear * 0.3; });
    s.mh.material.opacity = 0.2 + mouth * 0.6; s.mh.scale.setScalar(0.5 + mouth * 1.2);
    s.rings.forEach((o, i) => { const q = (p + i / 3) % 1, on = an === 'cast' && p > 0.2; o.visible = on; const c = gbIn(s.body.parent, s.head, [0, -0.04, 0.4 + q * 1.4]); o.position.copy(c); o.scale.setScalar(0.4 + q * 1.5); o.material.opacity = 0.6 * (1 - q); gbAim(o, [0, 0.6 * p, 1], 'z'); });
    const hips = [[-0.2, -0.05, 0.1], [0.2, -0.05, 0.1], [-0.17, -0.36, -0.95], [0.17, -0.36, -0.95]];
    rebuild(s.legs, g => {
      hips.forEach((h, i) => { const sd = h[0] < 0 ? -1 : 1, H = gbIn(s.body.parent, s.body, h), F = V3(...feet[i]), front = i < 2;
        const K = H.clone().lerp(F, front ? 0.35 : 0.5).add(V3(sd * (front ? 0.38 : 0.28), front ? 0.72 : 0.5, front ? 0 : -0.3));
        gbBone(g, H, K, 0.1, 0.06, s.skin); add(g, G.sph(0.065, 8, 6), s.skin, gbA(K)); add(g, G.cone(0.04, 0.16, 5), s.bone, [K.x, K.y + 0.1, K.z]); gbBone(g, K, F, 0.06, 0.025, s.skin);
        const d = F.clone().sub(K).normalize(); for (let c = -1; c <= 1; c++) { if (!front && c === 0) continue; const tip = F.clone().add(V3(d.x * 0.1 + c * 0.07, -0.02, d.z * 0.1 + 0.16)); gbBone(g, F, tip, 0.022, 0.004, s.bone, 5); } });
      const T0 = gbIn(s.body.parent, s.body, [0, -0.35, -1.15]), tw = wave(p, an === 'run' ? 2 : 1) * 0.25;
      add(g, G.tube([gbA(T0), [T0.x + tw * 0.3, T0.y - 0.25, T0.z - 0.35], [tw, 0.35, T0.z - 0.85], [tw * 1.6, 0.18, T0.z - 1.25]], 1, 24, 6, f => 0.07 - f * 0.06), s.skin);
    });
  }
};

/* The Cartwarden: a shaggy cart-ox in white Pruner plate, a prison cage on its back, hook-horns, spiked wheels at its flanks, hooks swinging on chains */
DEF.a21_cartwarden = {
  h: 124, R: 2.4, cy: 1.05,
  build(r) {
    const hide = m('#4a4038', { kind: 'flesh', rough: 0.8, seed: 490 }), fur = m('#3a322c', { kind: 'cloth', rough: 1, seed: 491 }), wi = m('#dcd8d0', { kind: 'metal', metal: 0.55, rough: 0.35, seed: 492 }),
      grey = m('#7a7a80', { kind: 'metal', metal: 0.6, rough: 0.45, seed: 493 }), cord = M.cloth('#8a1e22'), iron = M.dark(), lamp = glowM('#ffcf7a'), horn = m('#e8e4da', { metal: 0.7, rough: 0.25 });
    const body = grp(r, [0, 1.2, 0]);
    add(body, lump(G.sph(0.6, 22, 16), 0.05, 3, 494), hide, [0, 0, 0], [0, 0, 0], [1.0, 0.85, 1.45]);
    add(body, lump(G.sph(0.5, 16, 12), 0.08, 4, 495), fur, [0, 0.05, 0.6], [0, 0, 0], [1.15, 1.0, 0.8]);
    add(body, new T.SphereGeometry(0.64, 24, 10, 0, TAU, 0, 1.15), wi, [0, 0.02, 0], [0, 0, 0], [1.02, 0.88, 1.48]);
    for (let i = 0; i < 3; i++) add(body, G.tor(0.58, 0.022, 6, 28, PI * 0.9), grey, [0, 0.02, -0.45 + i * 0.45], [0, PI / 2, PI * 0.05], [1, 0.9, 1]);
    add(body, G.tor(0.61, 0.03, 6, 32), cord, [0, -0.22, 0], [PI / 2, 0, 0], [1.02, 1.45, 1]);
    const cage = grp(body, [0, 0.5, -0.3]); cage.scale.setScalar(0.82);
    add(cage, G.box(0.95, 0.07, 1.05), grey, [0, 0, 0]);
    add(cage, new T.CylinderGeometry(0.62, 0.62, 1.12, 20, 1, false, PI / 2, PI), m('#dcd8d0', { kind: 'metal', metal: 0.55, rough: 0.35, seed: 492, side: 1 }), [0, 0.74, 0], [PI / 2, 0, 0], [0.8, 1, 0.5]);
    for (let i = 0; i < 4; i++) add(cage, G.box(0.08, 0.76, 0.08), wi, [i % 2 ? 0.46 : -0.46, 0.38, i > 1 ? 0.5 : -0.5]);
    for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => { add(cage, G.cyl(0.022, 0.022, 0.72, 6), iron, [sd * 0.46, 0.38, -0.3 + i * 0.2]); add(cage, G.cyl(0.022, 0.022, 0.72, 6), iron, [-0.3 + i * 0.2, 0.38, sd * 0.5]); });
    add(cage, G.box(0.9, 0.04, 1.0), iron, [0, 0.74, 0]); halo(cage, [0, 0.35, 0], 1.1, '#ffb050', 0.35);
    [[-0.18, 0.1], [0.15, -0.15], [0.02, 0.22]].forEach(([x, z], i) => { add(cage, G.cap(0.07, 0.16, 6), M.cloth('#d8d4cc'), [x, 0.2, z]); add(cage, G.sph(0.065, 8, 6), M.cloth('#d8d4cc'), [x, 0.38, z]); });
    const lan = grp(cage, [0, 0.98, 0.62]); add(lan, G.cyl(0.015, 0.015, 0.4, 5), iron, [0, -0.05, 0]); const lb = grp(lan, [0, -0.3, 0]);
    add(lb, G.cyl(0.08, 0.1, 0.18, 6, 1, true), iron); add(lb, G.sph(0.06, 8, 6), lamp); add(lb, G.cone(0.1, 0.08, 6), iron, [0, 0.12, 0]); halo(lb, [0, 0, 0], 0.8, '#ffc060', 0.55);
    const head = grp(body, [0, -0.08, 0.98]); head.scale.setScalar(1.3);
    add(head, lump(G.sph(0.33, 16, 12), 0.03, 4, 496), hide, [0, 0, 0.05], [0, 0, 0], [0.85, 0.75, 1.1]); add(head, lump(G.box(0.34, 0.3, 0.3, 2), 0.02, 4, 497), hide, [0, -0.1, 0.32]);
    add(head, lump(G.box(0.46, 0.34, 0.36, 2), 0.01, 4, 498), wi, [0, 0.06, 0.2]); add(head, G.box(0.06, 0.3, 0.38), cord, [0, 0.14, 0.2]);
    [-1, 1].forEach(sd => { add(head, G.box(0.1, 0.035, 0.03), lamp, [sd * 0.12, 0.08, 0.39]);
      add(head, G.tube([[sd * 0.2, 0.12, 0.1], [sd * 0.55, 0.3, 0.2], [sd * 0.62, 0.58, 0.48], [sd * 0.45, 0.58, 0.72], [sd * 0.36, 0.42, 0.72]], 0.06, 24, 8, f => 1 - f * 0.85), horn);
      add(head, G.tor(0.07, 0.025, 6, 12), grey, [sd * 0.3, 0.17, 0.12], [0, PI / 2, 0]); });
    const legs = [[0.38, 0.5], [-0.38, 0.5], [0.38, -0.55], [-0.38, -0.55]].map(([x, z]) => {
      const L = limb(body, [x, -0.32, z], 0.45, 0.45, 0.14, 0.11, hide, G.cyl(0.12, 0.15, 0.12, 10)); add(L.knee, G.cyl(0.13, 0.14, 0.3, 10), wi, [0, -0.22, 0]); add(L.root, lump(G.sph(0.17, 10, 8), 0.04, 4, 499), fur, [0, -0.1, 0]); return L; });
    const wheels = [-1, 1].map(sd => { const w = grp(body, [sd * 0.78, -0.65, -0.45]), sp = grp(w); add(sp, G.tor(0.47, 0.05, 8, 28), wi, [0, 0, 0], [0, PI / 2, 0]); add(sp, G.tor(0.43, 0.025, 6, 28), iron, [0, 0, 0], [0, PI / 2, 0]);
      for (let i = 0; i < 8; i++) add(sp, G.box(0.04, 0.86, 0.05), grey, [0, 0, 0], [i / 8 * PI, 0, 0]); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; add(sp, G.cone(0.035, 0.12, 4), grey, [0, Math.sin(a) * 0.53, Math.cos(a) * 0.53], [a, 0, 0]); }
      add(w, G.cyl(0.1, 0.1, 0.12, 10), wi, [sd * 0.02, 0, 0], [0, 0, PI / 2]); add(w, G.cone(0.08, 0.3, 6), horn, [sd * 0.2, 0, 0], [0, 0, -sd * PI / 2]); add(body, G.cyl(0.05, 0.05, 1.5, 8), iron, [0, -0.65, -0.45], [0, 0, PI / 2]); return sp; });
    const hooks = grp(body);
    return { body, head, legs, wheels, hooks, lb, grey, horn, iron };
  },
  pose(s, an, p) {
    let y = 1.2, pitch = 0, z = 0, hp = 0, spin = 0, fling = 0, sw = wave(p) * 0.15;
    if (an === 'stance') { y += wave(p) * 0.02; hp = wave(p, 1, 0.3) * 0.06; }
    quadPose(s.legs, an, p);
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.07; pitch = 0.08; hp = 0.15; spin = -p * TAU; sw = -0.7 + wave(p, 2) * 0.2; }
    if (an === 'swing') { const k = strike(p); pitch = k < 0 ? -k * 0.25 : 0.15 - k * 0.12; hp = k < 0 ? -k * 0.6 : -k * 0.55; z = Math.max(0, k) * 0.45; sw = -k * 0.6; s.legs[2].root.rotation.x = s.legs[3].root.rotation.x = -0.25 - Math.max(0, k) * 0.2; }
    if (an === 'cast') { pitch = -p * 0.5; y += p * 0.35; z = -p * 0.25; hp = -p * 0.4; fling = p; s.legs[0].root.rotation.x = s.legs[1].root.rotation.x = -p * 0.9; s.legs[0].knee.rotation.x = s.legs[1].knee.rotation.x = p * 1.4; s.legs[2].root.rotation.x = s.legs[3].root.rotation.x = p * 0.5; s.legs[2].knee.rotation.x = s.legs[3].knee.rotation.x = -p * 0.2; }
    s.body.position.set(0, y, z); s.body.rotation.x = pitch; s.head.rotation.x = hp; s.wheels.forEach(w => w.rotation.x = spin); s.lb.rotation.x = -pitch + sw * 0.5;
    rebuild(s.hooks, g => { [[0.5, 0.55, 0.45], [-0.5, 0.55, 0.45], [0.5, 0.55, -0.6], [-0.5, 0.55, -0.6]].forEach((a, i) => { const sd = a[0] > 0 ? 1 : -1, L = 0.75 + (i > 1 ? 0.1 : 0);
      const ang = sw + (i % 2 ? 0.2 : -0.2) * (an === 'stance' ? wave(p, 1, i * 0.2) : 0), out = 0.15 + fling * 1.1;
      const end = [a[0] + sd * Math.sin(out) * L, a[1] - Math.cos(out) * L * Math.cos(ang), a[2] + Math.sin(ang) * L * Math.cos(out)];
      chain(g, [a, [lerp(a[0], end[0], 0.5) + sd * 0.05, lerp(a[1], end[1], 0.5), lerp(a[2], end[2], 0.5)], end], 0.055, s.grey);
      const h = grp(g, end); add(h, G.tor(0.11, 0.028, 6, 14, PI * 1.3), s.horn, [0, -0.12, 0], [0, PI / 2, PI * 0.35]); add(h, G.cone(0.035, 0.12, 5), s.horn, [0, -0.08, 0.11], [0.5, 0, 0]); h.rotation.z = sd * out * 0.6; }); });
  }
};

/* Unlit: a thin hunched hunter of Hush in layered black rags, eyes bound with a strip of cloth, a pale bone hook-knife */
DEF.e_unlit = {
  h: 68, R: 1.5, cy: 0.82,
  build(r) {
    const rag = m('#24212a', { kind: 'cloth', rough: 1, seed: 510, side: 1 }), rag2 = m('#3a3442', { kind: 'cloth', rough: 1, seed: 511, side: 1 }), skin = M.flesh('#bdb4c6'), bone = m('#eee6f8', { rough: 0.35, glow: '#b8a0ff', gi: 0.45 }), band = m('#e4dcf4', { kind: 'cloth', rough: 0.9, seed: 512, glow: '#7a60b0', gi: 0.55 }), wrap = m('#5a5260', { kind: 'cloth', rough: 1, seed: 513 });
    const s = biped(r, { hip: 0.74, shW: 0.22, shY: 0.66, ua: 0.34, fa: 0.33, th: 0.36, sh: 0.36, lean: 0.38, armOut: 0.22, legW: 0.11,
      pelvis: h => { add(h, G.cyl(0.13, 0.17, 0.18, 10), rag); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; add(h, G.box(0.08, 0.3 + (i % 3) * 0.08, 0.012), i % 2 ? rag : rag2, [Math.sin(a) * 0.16, -0.18 - (i % 3) * 0.04, Math.cos(a) * 0.16], [Math.cos(a) * 0.15, a, -Math.sin(a) * 0.15]); } },
      torso: t => { add(t, lump(G.cap(0.13, 0.36, 10), 0.015, 5, 514), rag, [0, 0.36, -0.02], [0, 0, 0], [1.15, 1, 0.8]); add(t, G.tube([[0.14, 0.62, 0.05], [0.02, 0.4, 0.13], [-0.14, 0.12, 0.08]], 0.03, 12, 6), wrap);
        add(t, G.lathe([[0.0, 0.7], [0.17, 0.62], [0.26, 0.3], [0.3, -0.05], [0.34, -0.3]], 14), rag2, [0, 0, -0.06], [0.1, PI, 0], [1, 1, 0.55]); for (let i = 0; i < 5; i++) add(t, G.box(0.06, 0.34 + i * 0.05, 0.01), rag2, [-0.12 + i * 0.06, 0.38 - i * 0.03, -0.14], [0.2, 0, 0]); },
      neck: [0, 0.68, 0.06],
      head: h => { add(h, lump(G.sph(0.1, 12, 10), 0.01, 6, 515), skin, [0, 0.08, 0.02], [0, 0, 0], [0.88, 1.05, 1]); add(h, G.cyl(0.105, 0.105, 0.05, 14), band, [0, 0.1, 0.02]);
        add(h, G.tube([[-0.08, 0.1, -0.08], [-0.1, 0.06, -0.2], [-0.05, -0.02, -0.3]], 0.016, 8, 4), band); add(h, G.tube([[0.0, 0.1, -0.1], [0.05, 0.03, -0.22], [0.1, -0.06, -0.28]], 0.016, 8, 4), band);
        add(h, new T.SphereGeometry(0.13, 14, 8, 0, TAU, 0, 1.5), rag, [0, 0.08, -0.025], [-0.25, 0, 0], [1, 1.1, 1.05]); add(h, G.cone(0.1, 0.18, 8), rag, [0, -0.02, -0.12], [-2.4, 0, 0]); },
      arm: (a, sd) => { add(a.sh, G.cap(0.052, 0.24, 8), rag, [0, -0.16, 0]); add(a.sh, G.sph(0.07, 8, 6), rag2, [0, -0.02, 0]); add(a.el, G.cap(0.04, 0.26, 8), skin, [0, -0.15, 0]); for (let i = 0; i < 3; i++) add(a.el, G.tor(0.045, 0.012, 4, 10), wrap, [0, -0.06 - i * 0.07, 0], [PI / 2, 0, 0]);
        add(a.hand, G.sph(0.04, 8, 6), skin, [0, -0.01, 0]); for (let i = 0; i < 4; i++) add(a.hand, G.cap(0.013, 0.12, 4), skin, [(i - 1.5) * 0.02, -0.06, 0.01], [0.2, 0, (i - 1.5) * 0.25]);
        if (sd > 0) { const k = grp(a.hand, [0, -0.04, 0.02]); add(k, G.cyl(0.018, 0.018, 0.1, 6), wrap, [0, 0, 0]); add(k, G.tube([[0, -0.05, 0], [0, -0.2, 0.05], [0, -0.33, 0.14], [0, -0.33, 0.24], [0, -0.27, 0.27]], 0.022, 20, 6, f => 1 - f * 0.85), bone); } },
      leg: (L) => { add(L.root, G.cap(0.065, 0.24, 8), rag, [0, -0.17, 0]); add(L.knee, G.cap(0.048, 0.27, 8), wrap, [0, -0.16, 0]); add(L.knee, G.sph(0.055, 8, 6), rag2); add(L.foot, G.box(0.07, 0.04, 0.16), skin, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; s.tails = [0, 1, 2].map(i => add(s.torso, G.box(0.05, 0.4, 0.008), i % 2 ? rag2 : rag, [-0.06 + i * 0.06, 0.55, -0.15])); return s;
  },
  pose(s, an, p) { bipedPose(s, an, p);
    if (an === 'run') { s.hip.position.y -= 0.06; s.torso.rotation.x += 0.15; s.arms.forEach(a => { a.sh.rotation.x = 0.6 + wave(p, 1, a.sd > 0 ? 0 : 0.5) * 0.3; a.sh.rotation.z = a.sd * 0.35; }); }
    if (an === 'swing') { const k = strike(p); s.arms[0].sh.rotation.set(-0.6, 0, -0.6); s.hip.position.z = Math.max(0, k) * 0.25; }
    if (an === 'cast') { s.head.rotation.z = p * 0.35; s.head.rotation.x = 0.1; s.torso.rotation.x -= 0.15; } else s.hip.position.z = an === 'swing' ? s.hip.position.z : 0;
    s.tails.forEach((t, i) => { t.rotation.x = -0.6 - (an === 'run' ? 0.6 : 0) + wave(p, an === 'run' ? 2 : 1, i * 0.3) * 0.15; t.position.y = 0.55 - 0.2; });
  }
};

/* a part placed on a curve: y along the curve, z toward the sky side, x to the side (no twist, unlike onCurve) */
function gbOn(g, cu, t, geo, mat, s = 1) {
  const p = cu.getPointAt(t), tg = cu.getTangentAt(t); let sd = V3().crossVectors(tg, V3(0, 1, 0)); if (sd.lengthSq() < 1e-4) sd.set(1, 0, 0); sd.normalize();
  const n = V3().crossVectors(sd, tg).normalize(), o = add(g, geo, mat); o.position.copy(p); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(sd, tg, n));
  if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s); return o;
}
/* a flat card (double-sided) for pages, leaves and fins */
const gbCard = (w, h) => new T.PlaneGeometry(w, h);

/* ================= Act XXII · The Press ================= */
/* The Ledger Wyrm: a serpent built of bound page-blocks between brass plates, a head made of two heavy book-covers that bite, ribbons trailing, loose pages flying */
DEF.a22_ledgerwyrm = {
  h: 126, R: 2.35, cy: 1.05,
  build(r) {
    const paper = m('#efe4c6', { kind: 'wood', rough: 0.92, seed: 520 }), leather = m('#5a2a22', { kind: 'flesh', rough: 0.55, metal: 0.1, seed: 521 }), brass = M.brass(),
      ink = m('#1a1620', { rough: 0.3, metal: 0.4 }), eyeM = glowM('#ffb84a'), ribbon = m('#b0202c', { kind: 'cloth', rough: 0.8, seed: 522, side: 1 }),
      leaf = m('#f4ead0', { rough: 0.9, side: 1, glow: '#6a5a30', gi: 0.25 }), tooth = m('#fbf4e0', { rough: 0.6, side: 1 });
    const body = grp(r), head = grp(r), skull = grp(head);
    /* upper cover: a thick bound book, spine at the back, brass corners and a brass face plate */
    add(skull, G.box(0.52, 0.1, 0.62), leather, [0, 0.1, 0.27]); add(skull, G.box(0.46, 0.1, 0.58), paper, [0, 0.02, 0.27]);
    add(skull, G.cyl(0.1, 0.1, 0.52, 12, 1, false), leather, [0, 0.06, -0.04], [0, 0, PI / 2]);
    [-1, 1].forEach(sd => { add(skull, G.box(0.1, 0.12, 0.1), brass, [sd * 0.24, 0.1, 0.55]); add(skull, G.cyl(0.03, 0.03, 0.08, 8), brass, [sd * 0.18, 0.17, -0.02], [0, 0, 0]); });
    const plate = add(skull, G.ext([[-0.2, 0], [-0.22, 0.3], [-0.1, 0.46], [0.1, 0.46], [0.22, 0.3], [0.2, 0]], 0.04, 0.01), brass, [0, 0.17, 0.04], [-PI / 2, 0, 0]);
    for (let i = 0; i < 4; i++) add(skull, G.box(0.3 - i * 0.05, 0.012, 0.012), ink, [0, 0.2, 0.16 + i * 0.07]);
    [-1, 1].forEach(sd => { add(skull, G.sph(0.06, 12, 8), eyeM, [sd * 0.17, 0.19, 0.05]); add(skull, G.box(0.13, 0.03, 0.09), brass, [sd * 0.17, 0.24, 0.07], [0.3, 0, -sd * 0.3]);
      add(skull, G.cone(0.05, 0.36, 4), brass, [sd * 0.2, 0.28, -0.16], [-1.0, 0, sd * 0.35]); });
    for (let i = 0; i < 7; i++) add(skull, G.cone(0.03, 0.1, 3), tooth, [-0.2 + i * 0.066, -0.06, 0.52], [PI, 0, 0], [1, 1, 0.3]);
    const halos = [-1, 1].map(sd => halo(skull, [sd * 0.17, 0.2, 0.09], 0.45, '#ffa030', 0.45));
    const jaw = grp(head, [0, -0.02, -0.04]);
    add(jaw, G.box(0.5, 0.08, 0.58), leather, [0, -0.07, 0.29]); add(jaw, G.box(0.44, 0.08, 0.54), paper, [0, -0.0, 0.29]);
    [-1, 1].forEach(sd => add(jaw, G.box(0.09, 0.1, 0.09), brass, [sd * 0.23, -0.07, 0.56]));
    for (let i = 0; i < 6; i++) add(jaw, G.cone(0.03, 0.09, 3), tooth, [-0.17 + i * 0.068, 0.07, 0.5], [0, 0, 0], [1, 1, 0.3]);
    const mouthG = halo(head, [0, 0.0, 0.4], 0.8, '#ffc060', 0);
    const flies = []; for (let i = 0; i < 9; i++) flies.push(add(r, gbCard(0.16, 0.21), leaf));
    return { body, head, jaw, halos, mouthG, flies, paper, leather, brass, ribbon, ink };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, sp = an === 'run' ? 2 : 1, w = o => Math.sin((p * sp + o) * TAU);
    let hx = w(0) * 0.12, hy = 1.6 + w(0.25) * 0.06, hz = 0.45, jaw = 0.15 + Math.max(0, w(0.1)) * 0.1, dir = [0, -0.3, 1], rise = 1, ph = p * TAU * (an === 'run' ? 1 : 0.25);
    if (an === 'run') { hy = 1.38 + w(0.25) * 0.06; hz = 0.8; dir = [w(0.2) * 0.3, -0.15, 1]; rise = 0.75; }
    if (an === 'swing') { hx = 0; if (k < 0) { const u = -k / 0.6; hy = 1.6 + u * 0.35; hz = 0.45 - u * 0.45; jaw = 0.15 + u * 0.75; dir = [0, 0.35 * u, 1]; } else { const u = k / 1.3; hy = 1.95 - u * 1.35; hz = 0.0 + u * 1.35; jaw = Math.max(0.03, 0.9 - u * 0.9); dir = [0, -0.4 - u * 0.5, 1]; } }
    if (an === 'cast') { hx = 0; hy = 1.75 + p * 0.3; hz = 0.3; jaw = 0.2 + p * 0.7; dir = [0, 0.2 + p * 0.35, 1]; }
    const pts = []; for (let j = 0; j < 6; j++) { const a = j * 0.95 + ph * 0.5 + 2.2; pts.push([Math.cos(a) * (0.62 - j * 0.03), 0.13, Math.sin(a) * 0.5 - 0.35]); }
    pts.reverse(); pts.push([hx * 0.2 + 0.1, 0.45 * rise, -0.05], [hx * 0.5, lerp(0.45, hy, 0.6), lerp(-0.05, hz, 0.35) - 0.15], [hx, hy - 0.05, hz - 0.32]);
    const cu = curve(pts), n = 30;
    rebuild(s.body, g => {
      add(g, G.tube(pts, 1, 60, 10, f => 0.04 + 0.13 * Math.min(1, f * 1.6)), s.leather);
      for (let i = 1; i < n; i++) { const t = i / n, rr = 0.06 + 0.17 * Math.min(1, t * 1.6) * (1 - t * 0.15);
        const blk = gbOn(g, cu, t, G.box(2, 1, 2), s.paper, [rr * 1.15, 0.05, rr * 1.0]); blk.rotateY((i % 3 - 1) * 0.12);
        if (i % 2 === 0) { gbOn(g, cu, t, G.box(2, 1, 2), s.brass, [rr * 1.28, 0.025, rr * 1.12]); const pl = gbOn(g, cu, t, G.box(1, 1, 1), s.brass, [rr * 1.0, 0.09, 0.05]); pl.translateZ(rr * 1.05); }
        if (i % 4 === 1) { const c = gbOn(g, cu, t, G.cone(0.04, 0.16, 4), s.brass); c.translateZ(rr * 1.1); c.rotateX(PI / 2 + 0.6); }
      }
      const e = gbIn(s.body.parent, s.head, [0, 0.1, -0.12]);
      [-1, 1].forEach((sd, i) => { const sw = w(0.3 + i * 0.2) * 0.12 - (an === 'run' ? 0.25 : 0); add(g, G.tube([gbA(e), [e.x + sd * 0.12, e.y - 0.2, e.z - 0.25], [e.x + sd * (0.2 + sw), e.y - 0.55, e.z - 0.35 + sw]], 1, 16, 4, f => 0.035 * (1 - f * 0.4)), s.ribbon, [0, 0, 0], [0, 0, 0], [1, 1, 1]).scale.set(1, 1, 1); });
    });
    s.head.position.set(hx, hy, hz); gbAim(s.head, dir, 'z'); s.jaw.rotation.x = jaw;
    s.mouthG.material.opacity = an === 'cast' ? 0.2 + p * 0.6 : 0; s.halos.forEach(h => h.material.opacity = an === 'cast' ? 0.45 + p * 0.5 : 0.4);
    s.flies.forEach((o, i) => { const on = an === 'cast' || an === 'stance' && i < 2 || an === 'swing' && k > 0.5 && i < 5; o.visible = on;
      const a = i / 9 * TAU + p * (an === 'cast' ? 3 : 1), rr = an === 'cast' ? 0.5 + p * 0.6 + (i % 3) * 0.12 : 0.75 + (i % 3) * 0.12;
      o.position.set(Math.cos(a) * rr, (an === 'cast' ? 0.5 + p * 0.9 : 1.2) + (i % 4) * 0.25 + Math.sin(p * TAU + i) * 0.08, Math.sin(a) * rr * 0.8); o.rotation.set(i * 0.7 + p * 3, a, i * 1.3 + p * 2); });
  }
};

/* The Press Arm: a white enamel machine arm on a stomping four-piston base, hydraulic rams, glass light-pipes running full of trapped gold, a brass stamp for a fist */
DEF.a22_pressarm = {
  h: 130, R: 2.6, cy: 1.45,
  build(r) {
    const enamel = m('#e6e2da', { kind: 'metal', metal: 0.3, rough: 0.3, seed: 530 }), seam = m('#3a3840', { metal: 0.5, rough: 0.5 }), brass = M.brass(), chrome = m('#d8dde6', { metal: 1, rough: 0.12 }),
      ram = m('#2a2c34', { kind: 'metal', metal: 0.7, rough: 0.4, seed: 531 }), glass = m('#d8ecff', { op: 0.34, rough: 0.04, metal: 0.1 }), lite = m('#fff6d0', { glow: '#ffcc40', gi: 2.6 }), seal = m('#fff0b0', { glow: '#ffc840', gi: 2.6 });
    const base = grp(r), hull = grp(base, [0, 0.42, 0]);
    add(hull, G.lathe([[0.001, -0.22], [0.5, -0.22], [0.62, -0.12], [0.64, 0.1], [0.55, 0.26], [0.36, 0.32], [0.001, 0.32]], 28), enamel);
    add(hull, G.tor(0.635, 0.03, 6, 32), brass, [0, 0.0, 0], [PI / 2, 0, 0]); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; add(hull, G.sph(0.025, 6, 4), brass, [Math.sin(a) * 0.645, 0.08, Math.cos(a) * 0.645]); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.5; add(hull, G.box(0.02, 0.3, 0.02), seam, [Math.sin(a) * 0.63, 0.0, Math.cos(a) * 0.63]); }
    [0.17, -0.1].forEach((y, i) => { const rr = i ? 0.66 : 0.6; add(hull, G.tor(rr, 0.04, 8, 40), glass, [0, y, 0], [PI / 2, 0, 0]); add(hull, G.tor(rr, 0.02, 6, 40), lite, [0, y, 0], [PI / 2, 0, 0]); });
    [[0.4, 0.42], [-0.4, 0.42]].forEach(([x, z]) => { add(hull, G.cyl(0.07, 0.09, 0.12, 10), seam, [x * 0.9, 0.3, -z * 0.9]); halo(hull, [x * 0.9, 0.42, -z * 0.9], 0.2, '#ffffff', 0.0); });
    const feet = [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]].map(([x, z], i) => { const f = grp(base, [x, 0, z]); add(f, G.cyl(0.2, 0.24, 0.08, 12), ram, [0, 0.04, 0]); add(f, G.cyl(0.07, 0.07, 0.3, 10), chrome, [0, 0.22, 0]); add(f, G.cyl(0.1, 0.1, 0.16, 10), ram, [0, 0.36, 0]); return f; });
    const turret = grp(hull, [0, 0.32, 0]);
    add(turret, G.cyl(0.36, 0.4, 0.22, 20), enamel, [0, 0.11, 0]); add(turret, G.tor(0.38, 0.025, 6, 24), brass, [0, 0.0, 0], [PI / 2, 0, 0]);
    [-1, 1].forEach(sd => add(turret, G.box(0.1, 0.42, 0.34), enamel, [sd * 0.26, 0.36, -0.02]));
    add(turret, G.box(0.34, 0.24, 0.3), seam, [0, 0.27, -0.3]); for (let i = 0; i < 4; i++) add(turret, G.box(0.3, 0.02, 0.02), brass, [0, 0.18 + i * 0.05, -0.455]);
    const sh = grp(turret, [0, 0.52, 0]);
    add(sh, G.cyl(0.19, 0.19, 0.42, 20), enamel, [0, 0, 0], [0, 0, PI / 2]); [-1, 1].forEach(sd => add(sh, G.cyl(0.13, 0.13, 0.05, 16), brass, [sd * 0.23, 0, 0], [0, 0, PI / 2]));
    const boom = grp(sh), L1 = 1.0;
    add(boom, G.box(0.28, L1, 0.24), enamel, [0, L1 / 2, 0]); add(boom, G.box(0.3, 0.04, 0.26), seam, [0, L1 * 0.3, 0]); add(boom, G.box(0.3, 0.04, 0.26), seam, [0, L1 * 0.72, 0]);
    [-1, 1].forEach(sd => { add(boom, G.tube([[sd * 0.17, 0.08, 0.1], [sd * 0.21, 0.5, 0.13], [sd * 0.17, 0.92, 0.1]], 0.06, 16, 8), glass); add(boom, G.tube([[sd * 0.17, 0.08, 0.1], [sd * 0.21, 0.5, 0.13], [sd * 0.17, 0.92, 0.1]], 0.032, 16, 6), lite); });
    const el = grp(boom, [0, L1, 0]);
    add(el, G.cyl(0.16, 0.16, 0.36, 18), enamel, [0, 0, 0], [0, 0, PI / 2]); [-1, 1].forEach(sd => add(el, G.cyl(0.1, 0.1, 0.05, 14), brass, [sd * 0.2, 0, 0], [0, 0, PI / 2]));
    const fore = grp(el), L2 = 0.85;
    add(fore, G.box(0.22, L2, 0.2), enamel, [0, L2 / 2, 0]); add(fore, G.box(0.24, 0.04, 0.22), seam, [0, L2 * 0.5, 0]);
    [-1, 1].forEach(sd => { add(fore, G.tube([[sd * 0.08, 0.1, -0.12], [sd * 0.1, 0.42, -0.16], [sd * 0.08, 0.78, -0.12]], 0.05, 12, 8), glass); add(fore, G.tube([[sd * 0.08, 0.1, -0.12], [sd * 0.1, 0.42, -0.16], [sd * 0.08, 0.78, -0.12]], 0.027, 12, 6), lite); });
    const pressH = grp(fore, [0, L2, 0]);
    add(pressH, G.cyl(0.12, 0.16, 0.16, 12), ram, [0, 0.06, 0]); add(pressH, G.box(0.5, 0.18, 0.5), brass, [0, 0.22, 0]); add(pressH, G.box(0.54, 0.05, 0.54), seam, [0, 0.33, 0]);
    add(pressH, G.cyl(0.19, 0.19, 0.03, 24), seal, [0, 0.36, 0]); add(pressH, G.tor(0.14, 0.012, 4, 20), seam, [0, 0.38, 0], [PI / 2, 0, 0]); add(pressH, G.box(0.22, 0.02, 0.02), seam, [0, 0.38, 0]); add(pressH, G.box(0.02, 0.02, 0.22), seam, [0, 0.38, 0]);
    const claws = [-1, 1].map(sd => { const c = grp(pressH, [sd * 0.28, 0.22, 0]); add(c, G.box(0.06, 0.32, 0.18), enamel, [sd * 0.02, 0.18, 0]); add(c, G.cone(0.05, 0.14, 4), chrome, [sd * 0.0, 0.4, 0], [0, 0, sd * 0.6]); return c; });
    const shine = halo(pressH, [0, 0.42, 0], 1.0, '#ffd060', 0.3), rams = grp(r), steam = [0, 1, 2, 3, 4, 5].map(i => add(r, lump(G.sph(0.12, 8, 6), 0.03, 4, 540 + i), m('#f2f2f4', { op: 0.55, rough: 1 })));
    const pipes = grp(r);
    return { base, hull, feet, turret, sh, boom, el, fore, pressH, claws, shine, rams, steam, pipes, ram, chrome, glass, lite, seal, L1, L2 };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0; let shx = 0.35 + wave(p) * 0.05, elx = 1.6 + wave(p, 1, 0.2) * 0.06, yaw = wave(p) * 0.15, by = 0, tilt = 0, open = 0.15, glow = 2.2, puff = 0;
    s.feet.forEach(f => { f.position.y = 0; });
    if (an === 'run') { const a = Math.max(0, wave(p, 2)), b = Math.max(0, -wave(p, 2)); s.feet[0].position.y = s.feet[3].position.y = a * 0.18; s.feet[1].position.y = s.feet[2].position.y = b * 0.18; by = Math.abs(wave(p, 2)) * 0.06; tilt = 0.08; shx = 0.15; elx = 2.3; yaw = 0; }
    if (an === 'swing') { yaw = 0; if (k < 0) { const u = -k / 0.6; shx = 0.35 - u * 0.5; elx = 1.6 - u * 1.0; open = 0.15 + u * 0.5; } else { const u = Math.min(1, k / 1.3); shx = -0.15 + u * 1.5; elx = 0.6 + u * 0.55; open = 0.65 - u * 0.6; tilt = u * 0.08; puff = u > 0.85 ? 1 : 0; } }
    if (an === 'cast') { yaw = 0; shx = 0.35 - p * 0.4; elx = 1.6 - p * 1.0; open = 0.15 + p * 0.9; glow = 2.2 + p * 3; puff = p > 0.3 ? p : 0; by = -p * 0.04; }
    s.hull.position.y = 0.42 + by; s.hull.rotation.x = tilt; s.turret.rotation.y = yaw; s.sh.rotation.x = shx; s.el.rotation.x = elx; s.claws.forEach((c, i) => c.rotation.z = (i ? -1 : 1) * open);
    s.lite.emissiveIntensity = glow; s.seal.emissiveIntensity = 2.6 + (an === 'cast' ? p * 3 : 0);
    s.shine.material.opacity = an === 'cast' ? 0.3 + p * 0.6 : an === 'swing' && k > 1 ? 0.7 : 0.25; s.shine.scale.setScalar(an === 'cast' ? 1 + p * 0.9 : 1);
    rebuild(s.rams, g => { [-1, 1].forEach(sd => { const A = gbIn(g.parent, s.turret, [sd * 0.26, 0.2, 0.12]), Bp = gbIn(g.parent, s.boom, [sd * 0.17, 0.55, -0.05]), M = A.clone().lerp(Bp, 0.55);
      gbBone(g, A, M, 0.075, 0.075, s.ram, 10); gbBone(g, M.clone().lerp(A, 0.1), Bp, 0.04, 0.04, s.chrome, 8); add(g, G.sph(0.05, 8, 6), s.ram, gbA(Bp)); });
      const C = gbIn(g.parent, s.boom, [0, 0.62, 0.14]), D = gbIn(g.parent, s.fore, [0, 0.3, 0.12]), Mm = C.clone().lerp(D, 0.5); gbBone(g, C, Mm, 0.055, 0.055, s.ram, 10); gbBone(g, Mm, D, 0.03, 0.03, s.chrome, 8); });
    rebuild(s.pipes, g => { const a = gbIn(g.parent, s.turret, [0.18, 0.15, -0.3]), b = gbIn(g.parent, s.boom, [0.16, 0.08, 0.1]), c = gbIn(g.parent, s.boom, [0.0, 0.95, -0.1]), d = gbIn(g.parent, s.fore, [0, 0.1, -0.12]);
      [[a, b, [0.35, -0.1, -0.1]], [c, d, [0, 0.1, -0.25]]].forEach(([u, v, o]) => { const mid = u.clone().lerp(v, 0.5).add(V3(...o)); const q = [gbA(u), gbA(mid), gbA(v)]; add(g, G.tube(q, 0.06, 16, 8), s.glass); add(g, G.tube(q, 0.032, 16, 6), s.lite); }); });
    s.steam.forEach((o, i) => { const a = i / 6 * TAU, q = (p + i / 6) % 1; o.visible = puff > 0; const c = an === 'swing' ? gbIn(o.parent, s.pressH, [0, 0.4, 0]) : V3(0, 0.75, 0);
      if (an === 'swing') o.position.set(c.x + Math.cos(a) * (0.35 + puff * 0.2), 0.12, c.z + Math.sin(a) * (0.3 + puff * 0.2)); else o.position.set(Math.cos(a) * 0.3 * (i % 2 ? 1 : -1) * 0.9 - (i % 2 ? 0 : 0), c.y + q * 0.6, -0.27 - q * 0.2); o.scale.setScalar(0.7 + puff * 0.8 + q * 0.4); });
  }
};

/* The Surge: a cresting wave that stands up like a beast, seawater you can see through, a skeleton of glowing roots inside, foam for a mane */
DEF.a22_surge = {
  h: 126, R: 2.4, cy: 1.15,
  build(r) {
    const water = m('#14607e', { op: 0.5, rough: 0.04, metal: 0.25, glow: '#06384e', gi: 0.6 }), deep = m('#0f4a64', { op: 0.82, rough: 0.08, metal: 0.2, glow: '#042a3c', gi: 0.5 }),
      foam = m('#e4f4f8', { kind: 'stone', rough: 0.85, seed: 550, glow: '#5aa8c8', gi: 0.15 }), root = gbM.root(), bark = gbM.bark('#3e3a2a', 551), eyeM = glowM('#f4ffc8'); root.emissive.set('#b8ff50');
    const body = grp(r), bones = grp(r), foamG = grp(r), drops = []; for (let i = 0; i < 8; i++) drops.push(add(r, G.sph(0.05 + (i % 3) * 0.02, 8, 6), water));
    return { body, bones, foamG, drops, water, deep, foam, root, bark, eyeM };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, run = an === 'run', w = (o, f = 1) => Math.sin((p * f + o) * TAU);
    let rise = 1, lean = 0.0, curl = 0, arm = 0, spread = 0, glow = 1.7;
    if (an === 'stance') { rise = 1 + w(0) * 0.03; curl = w(0.25) * 0.05; arm = w(0.1) * 0.08; }
    if (run) { rise = 0.9 + w(0, 2) * 0.03; lean = 0.25; curl = 0.1; arm = 0.35 + w(0, 2) * 0.1; }
    if (an === 'swing') { if (k < 0) { const u = -k / 0.6; rise = 1 + u * 0.15; lean = -u * 0.35; curl = -u * 0.25; arm = -u * 0.6; } else { const u = Math.min(1, k / 1.3); rise = 1.15 - u * 0.45; lean = -0.35 + u * 1.15; curl = u * 0.7; arm = -0.6 + u * 1.6; } }
    if (an === 'cast') { rise = 1 + p * 0.25; curl = -p * 0.2; spread = p; glow = 1.7 + p * 2.5; arm = -p * 0.5; }
    s.root.emissiveIntensity = glow;
    /* the wave spine: from the trailing swell up to the crest that curls over the face */
    const L = (y, z) => [0, y * rise, z + lean * y * 0.45];
    const sp = [L(0.1, -1.0), L(0.55, -0.6), L(1.15, -0.25), L(1.65, 0.15), L(1.85 - curl * 0.3, 0.6 + curl * 0.3), L(1.55 - curl * 0.9, 0.95 + curl * 0.15)];
    const cu = curve(sp), rad = f => 0.62 - f * 0.48;
    rebuild(s.body, g => {
      add(g, lump(G.sph(0.95, 26, 14), 0.1, 2.5, 552 + (p * 4 | 0)), s.deep, [0, 0.1, -0.4 + lean * 0.2], [0, p * 0.5, 0], [1.0, 0.3, 1.1]);
      add(g, G.tube(sp, 1, 48, 16, rad), s.water);
      [-1, 1].forEach(sd => { const sh = cu.getPointAt(0.45), a = arm, ap = [[sd * 0.3, sh.y, sh.z], [sd * 0.75, sh.y - 0.15 + a * 0.2, sh.z + 0.25 + a * 0.2], [sd * 0.85, sh.y - 0.5 + a * 0.55, sh.z + 0.6 + a * 0.35], [sd * (0.7 - a * 0.1), Math.max(0.15, sh.y - 1.0 + a * 1.0), sh.z + 0.95 + a * 0.3]];
        add(g, G.tube(ap, 1, 24, 10, f => 0.26 - f * 0.15), s.water);
        s._arms = s._arms || {}; s._arms[sd] = ap; });
    });
    rebuild(s.bones, g => {
      const bp = sp.map((q, i) => [q[0], q[1] - (i > 3 ? 0.08 : 0), q[2] - 0.05]); gbBraid(g, bp, 0.09, f => 1 - f * 0.5, s.bark, s.root, 3, 5, 0.45, 0.7);
      for (let i = 1; i < 6; i++) { const t = 0.18 + i * 0.09, c = cu.getPointAt(t), rr = rad(t) * 0.82; [-1, 1].forEach(sd => add(g, G.tube([[c.x, c.y, c.z], [sd * rr * 0.8, c.y - 0.05, c.z + rr * 0.45], [sd * rr * 0.6, c.y - 0.22, c.z + rr * 0.85]], 1, 10, 5, f => 0.035 * (1 - f * 0.6)), s.root)); }
      [-1, 1].forEach(sd => { const ap = s._arms[sd]; add(g, G.tube(ap.map(q => [q[0] * 0.95, q[1], q[2]]), 1, 20, 5, f => 0.05 * (1 - f * 0.5)), s.root); const q = V3(...ap[3]);
        for (let i = 0; i < 4; i++) { const c = (i - 1.5) * 0.1; gbBone(g, q, [q.x + sd * 0.04 + c, q.y - 0.14, q.z + 0.3], 0.03, 0.006, s.root, 5); } });
      const f = cu.getPointAt(0.84), tg = cu.getTangentAt(0.84);
      [-1, 1].forEach(sd => { add(g, G.sph(0.09, 10, 8), s.eyeM, [sd * 0.18, f.y - 0.22, f.z + 0.2]); add(g, G.tor(0.11, 0.025, 5, 12), s.root, [sd * 0.18, f.y - 0.22, f.z + 0.18]); halo(g, [sd * 0.18, f.y - 0.22, f.z + 0.3], 0.5, '#d8ff80', 0.5); });
      for (let i = 0; i < 7; i++) { const t = 0.88 + i * 0.016, q = cu.getPointAt(t), c = (i - 3) * 0.075; add(g, G.cone(0.03, 0.22 + (3 - Math.abs(i - 3)) * 0.03, 4), s.root, [c, q.y - rad(t) * 0.8, q.z + 0.02], [0.35, 0, 0]); }
      void tg;
    });
    rebuild(s.foamG, g => {
      for (let i = 0; i < 16; i++) { const t = 0.5 + i / 16 * 0.5, q = cu.getPointAt(t), rr = rad(t); add(g, lump(G.sph(0.1 + (i % 3) * 0.04, 10, 6), 0.06, 4, 560 + i), s.foam, [Math.sin(i * 2.1) * rr * 0.55, q.y + rr * 0.8, q.z - rr * 0.25], [0.4, i, 0], [1.5, 0.55, 1.1]); }
      for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + Math.sin(i * 3.7) * 0.2 + p * (run ? 4 : 1) * TAU / 14, rr = 0.88 + Math.sin(i * 2.3) * 0.12; add(g, lump(G.sph(0.1 + (i * 7 % 4) * 0.035, 10, 6), 0.05, 4, 580 + i), s.foam, [Math.cos(a) * rr, 0.06, Math.sin(a) * rr * 1.1 - 0.4], [0, -a, 0], [1.25, 0.5, 1.0]); }
    });
    s.drops.forEach((o, i) => { const on = run || an === 'cast' || an === 'swing' && k > 0.8; o.visible = on; const q = (i / 8 + p * 1.5) % 1, a = i * 2.4;
      if (an === 'cast') o.position.set(Math.cos(a) * (0.5 + q * 0.6), 0.8 + q * 1.3 + spread * 0.2, Math.sin(a) * (0.5 + q * 0.5));
      else o.position.set(Math.cos(a) * (0.7 + q * 0.3), 0.1 + Math.sin(q * PI) * 0.6, Math.sin(a) * 0.4 + 0.4 + q * 0.3); });
  }
};

/* ================= Act XXIII · Flood Year ================= */
/* The Root Mother: a swollen bulb carried on eight gnarled root legs, green light pulsing through its veins, a crown of shoots and a bud on top, young bulbs hanging beneath */
DEF.a23_rootmother = {
  h: 128, R: 2.4, cy: 1.1,
  build(r) {
    const skin = m('#6a4a5a', { kind: 'flesh', rough: 0.45, metal: 0.05, seed: 600 }), skin2 = m('#8a6a6a', { kind: 'flesh', rough: 0.5, seed: 601 }), vein = gbM.root(), bark = gbM.bark('#4a3a2a', 602),
      leafM = m('#3f6a32', { kind: 'flesh', rough: 0.6, seed: 603, side: 1 }), bud = m('#f4ffd0', { glow: '#c8ff70', gi: 2.2 }), sac = m('#b8d890', { op: 0.75, rough: 0.2, glow: '#6aa030', gi: 0.9 }), maw = glowM('#d8ff90');
    const body = grp(r, [0, 1.15, 0]), bulb = grp(body);
    const prof = []; for (let i = 0; i <= 16; i++) { const t = i / 16, y = -0.62 + t * 1.5, rr = Math.sin(Math.pow(t, 0.75) * PI) * 0.78 * (1 - t * 0.25) + (t > 0.9 ? 0.06 : 0); prof.push([Math.max(0.001, rr), y]); }
    add(bulb, lump(G.lathe(prof, 30), 0.03, 3, 604), skin, [0, 0, 0], [0, 0, 0], [1, 1, 0.92]);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, q = []; for (let j = 0; j <= 8; j++) { const t = 0.05 + j / 8 * 0.85, y = -0.62 + t * 1.5, rr = Math.sin(Math.pow(t, 0.75) * PI) * 0.78 * (1 - t * 0.25) + 0.01; q.push([Math.sin(a + Math.sin(j) * 0.08) * rr, y, Math.cos(a + Math.sin(j) * 0.08) * rr * 0.92]); }
      add(bulb, G.tube(q, 1, 30, 5, f => 0.022 * Math.sin(f * PI) + 0.004), vein); }
    add(bulb, G.cyl(0.12, 0.2, 0.3, 12), skin2, [0, 0.95, 0]);
    const crown = grp(bulb, [0, 1.05, 0]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, l = grp(crown, [0, 0, 0], [0, a, 0]); add(l, G.ext([[0, 0], [0.09, 0.25], [0.05, 0.6], [0, 0.72], [-0.05, 0.6], [-0.09, 0.25]], 0.01, 0.005), leafM, [0, 0, 0.02], [0.5 + (i % 2) * 0.25, 0, 0]); }
    const budG = grp(crown, [0, 0.12, 0]); add(budG, G.sph(0.11, 12, 10), bud, [0, 0.06, 0], [0, 0, 0], [1, 1.4, 1]);
    const petals = [0, 1, 2, 3].map(i => { const pg = grp(budG, [0, 0, 0], [0, i * PI / 2, 0]); add(pg, G.sph(0.08, 10, 8), leafM, [0, 0.12, 0.05], [0.2, 0, 0], [0.8, 1.9, 0.35]); return pg; });
    const budH = halo(budG, [0, 0.12, 0], 0.7, '#d0ff80', 0.4);
    const mouth = grp(bulb, [0, -0.15, 0.68]); add(mouth, G.sph(0.16, 14, 10), maw, [0, 0, -0.04], [0, 0, 0], [1.2, 0.8, 0.5]);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; add(mouth, G.cone(0.03, 0.15, 4), bark, [Math.cos(a) * 0.2, Math.sin(a) * 0.14, 0.02], [0, 0, a - PI / 2]).rotateX(-0.4); }
    const mH = halo(mouth, [0, 0, 0.1], 0.8, '#c8ff70', 0.3);
    [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) add(bulb, G.sph(0.03, 6, 5), maw, [sd * (0.18 + i * 0.07), 0.15 + i * 0.05, 0.6 - i * 0.06]); });
    const sacs = [[-0.25, 0.1], [0.22, 0.2], [0.02, -0.25]].map(([x, z], i) => { const sg = grp(body, [x, -0.62, z]); add(sg, G.cyl(0.015, 0.015, 0.25, 5), bark, [0, -0.1, 0]); add(sg, G.sph(0.13, 12, 10), sac, [0, -0.3, 0], [0, 0, 0], [1, 1.2, 1]); add(sg, G.sph(0.05, 8, 6), maw, [0, -0.3, 0]); return sg; });
    const legs = grp(r), spores = []; for (let i = 0; i < 10; i++) spores.push(add(r, G.sph(0.035, 6, 5), maw));
    return { body, bulb, crown, budG, petals, budH, mouth, mH, sacs, legs, spores, bark, vein };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.8); let y = 1.15, pitch = 0, puls = 1, bloom = 0, stab = 0, lift = [0, 0];
    if (an === 'stance') { y += wave(p) * 0.04; puls = 1 + wave(p) * 0.025; bloom = 0.1; }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.08 - 0.05; pitch = 0.12; lift = [Math.max(0, wave(p)), Math.max(0, -wave(p))]; }
    if (an === 'swing') { pitch = k < 0 ? -0.35 * up : -0.35 + Math.min(1, k / 1.3) * 0.65; y += up * 0.2; stab = k; }
    if (an === 'cast') { puls = 1 + p * 0.12; bloom = p; y += p * 0.1; }
    s.body.position.y = y; s.body.rotation.x = pitch; s.bulb.scale.set(puls, 1 / Math.sqrt(puls), puls);
    s.petals.forEach(pg => pg.children[0].rotation.x = 0.2 + bloom * 1.1); s.budH.material.opacity = 0.35 + bloom * 0.6; s.budH.scale.setScalar(0.7 + bloom * 1.3);
    s.mH.material.opacity = an === 'cast' ? 0.3 + p * 0.5 : an === 'swing' ? 0.3 + up * 0.4 : 0.25; s.mouth.scale.setScalar(an === 'swing' ? 1 + up * 0.3 : 1);
    s.sacs.forEach((sg, i) => { sg.rotation.x = (an === 'run' ? -0.4 : 0) + wave(p, 1, i * 0.3) * 0.12; sg.rotation.z = wave(p, 1, i * 0.3 + 0.25) * 0.1; });
    rebuild(s.legs, g => {
      for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TAU, sx = Math.sin(a), sz = Math.cos(a), grpI = i % 2, front = sz > 0.5;
        const H = gbIn(g.parent, s.body, [sx * 0.55, -0.1, sz * 0.5]);
        let F = V3(sx * 1.45, 0, sz * 1.3 + 0.05), Kz = 0;
        if (an === 'run') { const ph = wave(p, 1, grpI * 0.5); F.z += ph * 0.35; F.y = lift[grpI] * 0.3; }
        if (an === 'stance') F.y = 0;
        if (an === 'swing' && front) { if (stab < 0) { F = V3(sx * 1.0, 1.2 + up * 0.9, sz * 0.8 + 0.2); } else { const u = Math.min(1, stab / 1.3); F = V3(sx * 0.9, lerp(2.0, 0.0, u), lerp(1.0, 1.75, u)); } }
        if (an === 'cast') F.y = 0;
        const Kn = H.clone().lerp(F, 0.45).add(V3(sx * 0.25, 0.75 + Kz, sz * 0.2)); if (an === 'swing' && front) Kn.y = Math.max(Kn.y, F.y + 0.3);
        const q = [gbA(H), [lerp(H.x, Kn.x, 0.6), lerp(H.y, Kn.y, 0.8), lerp(H.z, Kn.z, 0.6)], gbA(Kn), [lerp(Kn.x, F.x, 0.55) + sx * 0.06, lerp(Kn.y, F.y, 0.5), lerp(Kn.z, F.z, 0.55) + sz * 0.06], gbA(F)];
        add(g, G.tube(q, 1, 24, 7, f => 0.1 * (1 - f * 0.82) + 0.008), s.bark);
        add(g, G.tube(q.map(v => [v[0] * 1.0, v[1] + 0.03, v[2]]), 1, 20, 4, f => 0.035 * (1 - f * 0.8)), s.vein);
        for (let j = 0; j < 2; j++) { const c = curve(q).getPointAt(0.3 + j * 0.3); add(g, G.cone(0.03, 0.12, 4), s.bark, [c.x, c.y + 0.07, c.z], [0, 0, (j ? 1 : -1) * 0.6]); }
        [-1, 1].forEach(c => gbBone(g, F, [F.x + c * 0.08 + sx * 0.06, Math.max(0, F.y - 0.04), F.z + sz * 0.06 + 0.05], 0.025, 0.004, s.bark, 4)); }
    });
    s.spores.forEach((o, i) => { const q = (p + i / 10) % 1, a = i * 2.39; o.visible = an === 'cast' || an === 'stance' && i < 3; o.position.set(Math.cos(a) * (0.2 + q * 0.7), 2.3 + q * 0.9 + (an === 'cast' ? p * 0.2 : 0), Math.sin(a) * (0.2 + q * 0.6)); o.scale.setScalar(1 - q * 0.6); });
  }
};

/* The Sluice Beast: a great crab of wet mud and knotted roots, a broken sluice gate still wedged on its back, one crusher claw like a mill-stone, eyes on stalks */
DEF.a23_sluicebeast = {
  h: 120, R: 2.4, cy: 0.95,
  build(r) {
    const mud = m('#8a6a46', { kind: 'stone', rough: 0.42, metal: 0.0, seed: 620 }), mud2 = m('#a4845c', { kind: 'stone', rough: 0.55, metal: 0.0, seed: 621 }), wet = m('#4a3826', { rough: 0.25, metal: 0.05 }),
      bark = gbM.bark('#3e3020', 622), vein = gbM.root(), plank = m('#7a5a38', { kind: 'wood', rough: 0.85, seed: 623 }), iron = M.rust(), moss = m('#4a6a2a', { kind: 'flesh', rough: 0.9, seed: 624 }),
      eyeM = glowM('#ffd27a'), water = m('#6ab4d0', { op: 0.55, rough: 0.05, metal: 0.1 });
    const body = grp(r, [0, 0.72, 0]);
    add(body, lump(G.sph(0.8, 28, 18), 0.09, 2.2, 625), mud, [0, 0, -0.05], [0, 0, 0], [1.25, 0.5, 1.0]);
    add(body, lump(G.sph(0.7, 20, 12), 0.05, 3, 626), mud2, [0, -0.15, 0], [0, 0, 0], [1.15, 0.32, 0.9]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * PI + 0.2, q = []; for (let j = 0; j <= 6; j++) { const b = -1.3 + j / 6 * 2.6; q.push([Math.cos(b) * Math.cos(a) * 1.0, 0.36 * Math.sin(a) * Math.cos(b * 0.6) + 0.02, Math.sin(b) * 0.82 - 0.05]); }
      add(body, G.tube(q, 1, 24, 6, f => 0.05 * (0.6 + 0.4 * Math.sin(f * PI))), bark); if (i % 2) add(body, G.tube(q.map(v => [v[0], v[1] + 0.035, v[2]]), 1, 20, 4, f => 0.016), vein); }
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; add(body, G.cone(0.04 + (i % 3) * 0.01, 0.16 + (i % 2) * 0.1, 5), wet, [Math.cos(a) * 0.95, -0.2, Math.sin(a) * 0.78 - 0.05], [PI, 0, 0]); }
    for (let i = 0; i < 6; i++) add(body, lump(G.sph(0.12, 8, 6), 0.04, 5, 630 + i), moss, [Math.cos(i * 1.7) * 0.6, 0.3, Math.sin(i * 1.7) * 0.45 - 0.1], [0, 0, 0], [1.3, 0.4, 1.1]);
    const gate = grp(body, [0.05, 0.38, -0.15], [0.1, 0.35, -0.42]);
    for (let i = 0; i < 4; i++) { const len = [1.05, 0.8, 1.15, 0.6][i]; add(gate, G.box(0.2, 0.07, len), plank, [-0.33 + i * 0.22, 0, (i % 2 ? -0.08 : 0.05)], [0, 0, (i - 1.5) * 0.05]);
      add(gate, G.cone(0.1, 0.2, 4), plank, [-0.33 + i * 0.22, 0, (i % 2 ? -0.08 : 0.05) + len / 2 + 0.08], [PI / 2, PI / 4, 0], [1, 1, 0.35]); }
    [-0.22, 0.22].forEach(z => { add(gate, G.box(0.92, 0.04, 0.09), iron, [0, 0.05, z]); for (let i = 0; i < 4; i++) add(gate, G.cyl(0.025, 0.025, 0.03, 6), iron, [-0.33 + i * 0.22, 0.08, z]); });
    add(gate, G.cyl(0.03, 0.03, 0.7, 6), iron, [0.5, 0.18, 0.1], [0.4, 0, 0.9]);
    const face = grp(body, [0, 0.02, 0.78]);
    for (let i = 0; i < 4; i++) add(face, G.box(0.08, 0.16, 0.05), wet, [(i - 1.5) * 0.09, -0.1, 0.02], [0.3, 0, 0]);
    const eyesG = [-1, 1].map(sd => { const st = grp(face, [sd * 0.2, 0.12, -0.05]); add(st, G.cyl(0.035, 0.045, 0.36, 8), bark, [0, 0.18, 0]); add(st, G.sph(0.075, 12, 10), mud2, [0, 0.38, 0]); add(st, G.sph(0.05, 10, 8), eyeM, [0, 0.4, 0.04]); halo(st, [0, 0.4, 0.06], 0.35, '#ffc060', 0.4); return st; });
    const claws = [[1, 1.25], [-1, 0.75]].map(([sd, sz]) => { const sh = grp(body, [sd * 0.75, -0.05, 0.55]), arm = grp(sh), el = grp(arm, [0, 0, 0.6 * sz]);
      add(arm, lump(G.cap(0.12 * sz + 0.03, 0.5 * sz, 10), 0.02, 4, 640 + sd), mud2, [0, 0, 0.3 * sz], [PI / 2, 0, 0]);
      add(arm, G.tube([[0, 0.1, 0.0], [sd * 0.04, 0.16, 0.3 * sz], [0, 0.1, 0.6 * sz]], 1, 12, 5, f => 0.03), bark);
      const palm = grp(el); add(palm, lump(G.sph(0.32 * sz, 16, 12), 0.04, 3, 642 + sd), mud, [0, 0, 0.28 * sz], [0, 0, 0], [0.85, 0.75, 1.25]);
      add(palm, G.tor(0.26 * sz, 0.03, 6, 20), bark, [0, 0, 0.2 * sz], [0, 0, 0], [1, 0.8, 1]);
      add(palm, lump(G.cone(0.2 * sz, 0.6 * sz, 10), 0.03, 4, 644 + sd), mud2, [0, 0.07, 0.75 * sz], [PI / 2, 0, 0], [1, 1, 0.6]); add(palm, G.cone(0.07 * sz, 0.2 * sz, 6), wet, [0, 0.07, 1.1 * sz], [PI / 2, 0, 0]);
      const fin = grp(palm, [0, -0.1 * sz, 0.4 * sz]); add(fin, lump(G.cone(0.16 * sz, 0.55 * sz, 10), 0.02, 4, 646 + sd), mud2, [0, -0.03, 0.27 * sz], [PI / 2, 0, 0], [1, 1, 0.6]); add(fin, G.cone(0.05 * sz, 0.16 * sz, 6), wet, [0, -0.03, 0.6 * sz], [PI / 2, 0, 0]);
      for (let i = 0; i < 3; i++) add(fin, G.cone(0.03, 0.08, 4), mud2, [0, 0.05, 0.1 + i * 0.12 * sz], [0, 0, 0]);
      return { sh, arm, el, fin, sd, sz }; });
    const legs = grp(r), drips = []; for (let i = 0; i < 12; i++) drips.push(add(r, G.sph(0.04 + (i % 3) * 0.015, 8, 6), water));
    return { body, gate, face, eyesG, claws, legs, drips, mud2, bark, wet };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.8); let y = 0.72, pitch = 0, roll = 0, rear = 0;
    const [C, c2] = s.claws; C.sh.rotation.set(-0.25, -0.35, 0); C.el.rotation.set(0, 0.7, 0); C.fin.rotation.x = -0.15; c2.sh.rotation.set(-0.2, 0.45, 0); c2.el.rotation.set(0, -0.8, 0); c2.fin.rotation.x = -0.2;
    if (an === 'stance') { y += wave(p) * 0.025; C.fin.rotation.x = -0.15 - Math.max(0, wave(p)) * 0.25; c2.sh.rotation.x = -0.2 + wave(p, 1, 0.3) * 0.08; s.eyesG.forEach((e, i) => e.rotation.z = wave(p, 1, i * 0.4) * 0.15); }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.05; roll = wave(p) * 0.06; pitch = 0.06; C.sh.rotation.x = -0.45; c2.sh.rotation.x = -0.4; s.eyesG.forEach(e => e.rotation.x = -0.4); }
    if (an === 'swing') { const u = Math.min(1, Math.max(0, k) / 1.3); C.sh.rotation.x = k < 0 ? -0.25 - up * 1.2 : -1.45 + u * 1.75; C.sh.rotation.y = -0.35 + (k < 0 ? 0 : u * 0.3); C.el.rotation.y = 0.7 - (k < 0 ? up * 0.3 : u * 0.1);
      C.fin.rotation.x = k < 0 ? -0.15 - up * 0.6 : -0.75 + u * 0.75; pitch = k < 0 ? -up * 0.2 : u * 0.12; rear = k < 0 ? up * 0.12 : 0; }
    if (an === 'cast') { rear = p * 0.25; pitch = -p * 0.35; C.sh.rotation.x = -0.25 - p * 1.3; c2.sh.rotation.x = -0.2 - p * 1.3; C.fin.rotation.x = -0.15 - p * 0.6; c2.fin.rotation.x = -0.2 - p * 0.6; s.eyesG.forEach((e, i) => e.rotation.z = (i ? -1 : 1) * p * 0.4); }
    if (an !== 'stance') s.eyesG.forEach((e, i) => { if (an !== 'cast') e.rotation.z = 0; if (an !== 'run') e.rotation.x = 0; });
    s.body.position.y = y + rear; s.body.rotation.set(pitch, 0, roll);
    rebuild(s.legs, g => {
      for (let i = 0; i < 6; i++) { const sd = i < 3 ? -1 : 1, j = i % 3, z = 0.35 - j * 0.38, grpI = (i + j) % 2;
        const H = gbIn(g.parent, s.body, [sd * 0.85, -0.12, z]); let F = V3(sd * 1.6, 0, z * 1.45 - 0.05);
        if (an === 'run') { F.z += wave(p, 1, grpI * 0.5) * 0.28; F.y = Math.max(0, wave(p, 1, grpI * 0.5 + 0.25)) * 0.22; }
        if (an === 'cast' && j === 0) F.z += 0.1;
        const K = H.clone().lerp(F, 0.45).add(V3(sd * 0.2, 0.55, 0));
        const K2 = K.clone().lerp(F, 0.5).add(V3(sd * 0.05, 0.08, 0)); gbBone(g, H, K, 0.1, 0.08, s.mud2); add(g, G.sph(0.09, 8, 6), s.bark, gbA(K)); gbBone(g, K, K2, 0.08, 0.06, s.mud2); add(g, G.sph(0.065, 8, 6), s.bark, gbA(K2)); gbBone(g, K2, F, 0.06, 0.012, s.wet); add(g, G.cone(0.03, 0.14, 4), s.mud2, [K.x, K.y + 0.08, K.z], [0, 0, -sd * 0.4]); }
    });
    s.drips.forEach((o, i) => { const q = (p * (an === 'run' ? 2 : 1) + i / 12) % 1, a = i / 12 * TAU; o.visible = (an !== 'swing' || k > 0.8) && (an !== 'run' || i % 2 === 0);
      if (an === 'swing') o.position.set(0.85 + Math.cos(a) * (0.3 + q * 0.5), 0.1 + Math.sin(q * PI) * 0.5, 1.5 + Math.sin(a) * (0.3 + q * 0.4));
      else o.position.set(Math.cos(a) * 1.0, s.body.position.y - 0.25 - q * (s.body.position.y - 0.2), Math.sin(a) * 0.8 - 0.05); o.scale.set(1, 1 + q, 1); });
  }
};

/* ---------------- group B enemies ---------------- */
/* Root Eel: a braided eel of root strands with green light between them, a blunt bark head with a ring mouth, fins of glowing filaments; swims through the air */
DEF.e_rooteel = {
  h: 62, R: 1.5, cy: 0.62,
  build(r) {
    const bark = gbM.bark('#7a5a3a', 660), core = m('#86d848', { glow: '#58c020', gi: 1.3, rough: 0.4 }), fil = m('#e8ffb0', { glow: '#a8f060', gi: 1.6, op: 0.8, side: 1 }), ring = glowM('#eaffb8');
    const body = grp(r), head = grp(r);
    head.scale.setScalar(1.3); add(head, lump(G.sph(0.13, 14, 10), 0.015, 5, 661), bark, [0, 0, 0], [0, 0, 0], [1, 0.85, 1.35]);
    add(head, G.tor(0.07, 0.022, 6, 16), bark, [0, -0.01, 0.17]); add(head, G.cyl(0.055, 0.055, 0.02, 14), ring, [0, -0.01, 0.17], [PI / 2, 0, 0]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(head, G.cone(0.012, 0.05, 3), m('#f4f0d8', { rough: 0.5 }), [Math.cos(a) * 0.055, Math.sin(a) * 0.055 - 0.01, 0.17], [-PI / 2, 0, 0]); }
    [-1, 1].forEach(sd => { add(head, G.box(0.05, 0.012, 0.012), ring, [sd * 0.08, 0.05, 0.09], [0, sd * 0.5, 0]);
      for (let i = 0; i < 4; i++) add(head, G.tube([[sd * 0.08, 0.02, -0.02], [sd * (0.18 + i * 0.02), 0.06 + i * 0.03, -0.1], [sd * (0.24 + i * 0.03), 0.04 + i * 0.05, -0.22]], 0.006, 8, 3), fil); });
    const mh = halo(head, [0, 0, 0.2], 0.4, '#c8ff70', 0.35);
    return { body, head, mh, bark, core, fil };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, sp = an === 'run' ? 2 : 1; let amp = 0.16, hy = 0.72, hz = 0.55, dir = [0, -0.1, 1], y0 = 0.5;
    if (an === 'stance') { hy += wave(p) * 0.06; }
    if (an === 'run') { amp = 0.24; hy = 0.6 + wave(p, 2) * 0.05; hz = 0.75; y0 = 0.45; }
    if (an === 'swing') { if (k < 0) { const u = -k / 0.6; hy = 0.75 + u * 0.25; hz = 0.4 - u * 0.35; amp = 0.16 + u * 0.12; dir = [0, 0.3, 1]; } else { const u = Math.min(1, k / 1.3); hy = 1.0 - u * 0.65; hz = 0.05 + u * 0.95; amp = 0.1; dir = [0, -0.45, 1]; } }
    if (an === 'cast') { hy = 0.8 + p * 0.35; hz = 0.35; amp = 0.1 + p * 0.1; dir = [0, 0.5 * p, 1]; s.core.emissiveIntensity = 1.3 + p * 1.6; } else s.core.emissiveIntensity = 1.3;
    const pts = []; for (let i = 0; i <= 6; i++) { const f = i / 6; pts.push([Math.sin((f * 1.3 - p * sp) * TAU) * amp * (1 - f * 0.6), lerp(y0 + 0.1, hy, f * f), lerp(-0.85, hz - 0.12, f)]); }
    rebuild(s.body, g => { gbBraid(g, pts, 0.085, f => 0.35 + 0.65 * Math.sin(Math.min(1, f * 1.4 + 0.1) * PI * 0.5), s.bark, s.core, 3, 4, 0.42, 0.72);
      const cu = curve(pts); for (let i = 1; i < 6; i++) { const t = i / 6, q = cu.getPointAt(t), fl = (an === 'cast' ? 0.12 + p * 0.1 : 0.1) * (1 - t * 0.4);
        [-1, 1].forEach(sd => add(g, G.tube([[q.x, q.y + 0.03, q.z], [q.x + sd * fl * 0.6, q.y + fl * 0.9, q.z - 0.05], [q.x + sd * fl, q.y + fl * 1.2 + wave(p, sp, t) * 0.03, q.z - 0.15]], 0.006, 8, 3), s.fil)); }
      const t0 = pts[0]; add(g, G.tube([t0, [t0[0], t0[1] - 0.05, t0[2] - 0.15], [t0[0] + wave(p, sp) * 0.08, t0[1] + 0.05, t0[2] - 0.28]], 0.012, 10, 4, f => 1 - f * 0.8), s.core); });
    s.head.position.set(pts[6][0], hy, hz); gbAim(s.head, dir, 'z');
    s.mh.material.opacity = an === 'cast' ? 0.35 + p * 0.5 : an === 'swing' && k > 0 ? 0.6 : 0.3;
  }
};

/* Frost-thing: a low ice crawler, dark chitin rimed white, a back of clear ice crystals, short spiked legs, four pale eyes and hooked mandibles */
DEF.e_frostthing = {
  h: 54, R: 1.3, cy: 0.45,
  build(r) {
    const shell = m('#4f7698', { kind: 'scale', rough: 0.45, metal: 0.05, seed: 680 }), rime = m('#e8f4fb', { kind: 'stone', rough: 0.8, seed: 681 }), ice = gbM.ice(),
      crys = m('#9ad8f8', { op: 0.62, rough: 0.03, metal: 0.1, glow: '#2a98e0', gi: 1.1 }), eyeM = glowM('#e4fbff'), claw = m('#dff4ff', { rough: 0.2, metal: 0.3 });
    const body = grp(r, [0, 0.32, 0]);
    add(body, lump(G.sph(0.27, 18, 12), 0.02, 4, 682), shell, [0, 0.02, -0.25], [0, 0, 0], [1.05, 0.62, 1.25]);
    add(body, lump(G.sph(0.21, 16, 12), 0.015, 4, 683), shell, [0, 0.04, 0.08], [0, 0, 0], [1.1, 0.65, 0.9]);
    add(body, lump(G.sph(0.27, 14, 10), 0.05, 5, 684), rime, [0, 0.05, -0.22], [0, 0, 0], [0.75, 0.36, 1.0]);
    for (let i = 0; i < 4; i++) add(body, G.tor(0.25 - Math.abs(i - 1.5) * 0.03, 0.012, 5, 18, PI), rime, [0, 0.02, -0.1 - i * 0.12], [0, PI / 2, 0], [1, 0.6, 1.05]);
    const crystals = grp(body);
    [[0, 0.17, -0.12, 0.22, 0], [0.1, 0.15, -0.28, 0.17, 0.35], [-0.11, 0.15, -0.25, 0.19, -0.4], [0.03, 0.13, -0.42, 0.14, 0.15], [-0.05, 0.16, 0.02, 0.12, -0.2], [0.14, 0.11, -0.05, 0.1, 0.6], [-0.15, 0.1, -0.08, 0.11, -0.65]].forEach(([x, y, z, h, tz], i) => {
      const c = grp(crystals, [x, y, z], [-0.3, 0, tz]); c.scale.setScalar(1.35); add(c, G.cyl(h * 0.22, h * 0.26, h, 6), crys, [0, h / 2, 0]); add(c, G.cone(h * 0.22, h * 0.45, 6), crys, [0, h + h * 0.22, 0]); });
    const head = grp(body, [0, 0.02, 0.27]);
    add(head, lump(G.sph(0.13, 14, 10), 0.012, 5, 685), shell, [0, 0, 0], [0, 0, 0], [1.15, 0.7, 1]); add(head, G.sph(0.1, 10, 8), rime, [0, 0.05, -0.02], [0, 0, 0], [1.1, 0.4, 1]);
    [[-0.06, 0.06], [0.06, 0.06], [-0.1, 0.03], [0.1, 0.03]].forEach(([x, y], i) => add(head, G.sph(i < 2 ? 0.022 : 0.016, 8, 6), eyeM, [x, y, 0.1]));
    const eh = halo(head, [0, 0.05, 0.14], 0.35, '#bfefff', 0.25);
    const mand = [-1, 1].map(sd => { const mg = grp(head, [sd * 0.06, -0.03, 0.1]); add(mg, G.tube([[0, 0, 0], [sd * 0.05, -0.01, 0.07], [sd * 0.01, -0.02, 0.14], [-sd * 0.03, -0.02, 0.15]], 0.016, 12, 5, f => 1 - f * 0.8), claw); return mg; });
    const legs = [0, 1, 2].flatMap(j => [-1, 1].map(sd => { const L = limb(body, [sd * 0.22, -0.04, 0.1 - j * 0.2], 0.22, 0.26, 0.045, 0.034, shell, G.cone(0.035, 0.1, 4)); L.foot.children[0].rotation.x = PI; L.foot.children[0].material = claw;
      add(L.knee, G.cone(0.02, 0.07, 4), ice, [0, 0.02, 0], [0, 0, -sd * 0.9]); L.sd = sd; L.j = j; return L; }));
    const breath = halo(head, [0, -0.02, 0.3], 0.45, '#bff4ff', 0);
    return { body, head, crystals, mand, legs, eh, breath, crys };
  },
  pose(s, an, p) {
    const k = an === 'swing' ? strike(p) : 0, up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k * 0.8); let y = 0.32, pitch = 0, z = 0, bite = 0.1, hp = 0;
    s.legs.forEach(L => { L.root.rotation.set(0, (1 - L.j) * 0.45 * L.sd, -L.sd * 1.05); L.knee.rotation.set(0, 0, L.sd * 1.75); });
    if (an === 'stance') { y += wave(p) * 0.012; bite = 0.1 + Math.max(0, wave(p, 2)) * 0.2; }
    if (an === 'run') { y += Math.abs(wave(p, 2)) * 0.025; s.legs.forEach(L => { const ph = ((L.j + (L.sd > 0 ? 1 : 0)) % 2) * 0.5; L.root.rotation.y += wave(p, 2, ph) * 0.45 * L.sd; L.root.rotation.z -= L.sd * Math.max(0, wave(p, 2, ph + 0.25)) * 0.35; }); pitch = 0.05; }
    if (an === 'swing') { pitch = k < 0 ? -0.3 * up : -0.3 + Math.min(1, k / 1.3) * 0.5; z = Math.max(0, k) * 0.18; y += up * 0.05; bite = k < 0 ? 0.1 + up * 0.6 : Math.max(0, 0.7 - k * 0.6); hp = k < 0 ? -up * 0.2 : 0.15; }
    if (an === 'cast') { pitch = -p * 0.25; y += p * 0.05; bite = p * 0.6; hp = -p * 0.25; }
    s.body.position.set(0, y, z); s.body.rotation.x = pitch; s.head.rotation.x = hp; s.mand.forEach((mg, i) => mg.rotation.y = (i ? -1 : 1) * bite);
    s.crys.emissiveIntensity = an === 'cast' ? 0.9 + p * 2 : 0.9; s.breath.material.opacity = an === 'cast' ? p * 0.6 : 0; s.breath.scale.setScalar(an === 'cast' ? 0.35 + p * 0.6 : 1);
  }
};
// ===== end of group B =====

// (spacer: keep these lines so the groups merge cleanly)
// (spacer)
// (spacer)
// (spacer)

// ===== PART TWO bodies, group C (acts XXIV-XXVIII, enemies rootspawn, whitemarine, petalguard). Only the group C job edits between these lines. =====
{ /* group C: helpers live in this block so they can't clash with other groups */
/* a petal / leaf / page: length L along +y, width W, cup bends the edges toward -z, curl bends the tip toward +z.
   o.cA/o.cB: colour from base to tip (vertex colours), o.cE: colour toward the edges */
const gcPetal = (L, W, o = {}) => {
  const seg = o.seg || 10, sv = o.sv || 6, cup = o.cup ?? 0.35, curl = o.curl ?? 0.15, base = o.base ?? 0.08, tip = o.tip ?? 1, wav = o.wav || 0;
  const pos = [], col = [], uv = [], idx = [], cA = o.cA && new T.Color(o.cA), cB = new T.Color(o.cB || o.cA || '#fff'), cE = o.cE && new T.Color(o.cE);
  for (let i = 0; i <= seg; i++) { const u = i / seg, w = W * Math.pow(Math.max(0, Math.sin(PI * (base + (1 - base) * u))), tip);
    for (let j = 0; j <= sv; j++) { const v = j / sv * 2 - 1;
      pos.push(v * w, u * L, -cup * w * v * v + curl * L * u * u + wav * Math.sin(v * 5 + u * 7) * w * 0.15); uv.push(j / sv, u);
      if (cA) { const c = cA.clone().lerp(cB, Math.pow(u, o.cp || 1)); if (cE) c.lerp(cE, Math.pow(Math.abs(v), 3) * Math.min(1, u * 1.6) * 0.75); col.push(c.r, c.g, c.b); } } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < sv; j++) { const a = i * (sv + 1) + j, b = a + sv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  if (cA) g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
/* materials for vertex-coloured petals: lit (std) or self-lit (lit:false) */
const gcVC = (o = {}) => o.basic ? new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: o.op != null, opacity: o.op ?? 1 })
  : new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: o.rough ?? 0.45, metalness: o.metal ?? 0, emissive: new T.Color(o.glow || '#000'), emissiveIntensity: o.gi ?? 0.5, transparent: o.op != null, opacity: o.op ?? 1 });
/* old paper with lines of writing */
const gcPaperTex = (seed, base = '#ece2c6', ink = 'rgba(40,28,20,.5)', burn = 0.5) => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); let a = seed * 7919 + 13; const R = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  g.fillStyle = base; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,60,30,${R() * 0.07})`; g.fillRect(R() * 128, R() * 128, 2 + R() * 4, 2 + R() * 4); }
  g.fillStyle = ink; for (let y = 14; y < 116; y += 8) { let x = 14; while (x < 110) { const w = 3 + R() * 13; if (x + w > 114) break; g.fillRect(x, y, w, 1.6); x += w + 3 + R() * 3; } }
  const gr = g.createRadialGradient(64, 64, 34, 64, 64, 94); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(80,45,15,${burn})`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
};
const gcStd = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: 0.8, side: T.DoubleSide }, o));
/* lathe with cloth folds: n folds, amp grows toward the bottom */
const gcRobe = (pts, n, amp, seg = 32, ph = 0) => {
  const geo = G.lathe(pts, seg), P = geo.attributes.position; let y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < P.count; i++) { y0 = Math.min(y0, P.getY(i)); y1 = Math.max(y1, P.getY(i)); }
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = P.getY(i), a = Math.atan2(x, z), t = (y1 - y) / (y1 - y0 || 1), k = 1 + amp * t * (Math.sin(n * a + ph) + 0.45 * Math.sin(2 * n * a + 1 + ph)); P.setXYZ(i, x * k, y, z * k); }
  geo.computeVertexNormals(); return geo;
};
/* a tapered tube along points (hooks, roots, horns): r at the start, tip fraction at the end */
const gcHorn = (par, pts, r, mat, tip = 0.12, seg = 24, p = [0, 0, 0]) => add(par, G.tube(pts, r, seg, 8, f => 1 - (1 - tip) * f), mat, p);
/* face a group along a tangent, keeping world up */
const gcFrame = (o, pt, tg) => { const z = tg.clone().normalize(), x = V3(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); o.position.copy(pt); };
/* a quill feather along +y */
const gcFeather = (par, L, W, mat, shaft, p = [0, 0, 0], r = [0, 0, 0]) => { const f = grp(par, p, r);
  add(f, G.cyl(W * 0.06, W * 0.1, L, 6), shaft, [0, L / 2, 0]);
  [-1, 1].forEach(sd => add(f, gcPetal(L * 0.88, W, { cup: 0.04, curl: 0.04, base: 0.18, sv: 3, seg: 8 }), mat, [sd * W * 0.45, L * 0.1, 0], [0, 0, -sd * 0.06], [0.5, 1, 1]));
  return f; };
/* a spear-thrust for a biped's weapon arm: arm reaches forward, weapon group kept level */
const gcThrust = (s, p, arm, wg) => { const k = strike(p), back = k < 0 ? -k / 0.6 : 0, th = k > 0 ? Math.min(1, k / 1.3) : 0;
  arm.sh.rotation.x = 0.35 * back - 1.45 * th; arm.el.rotation.x = -1.1 * back - 0.08 * th; arm.sh.rotation.z = arm.sd * 0.12;
  s.torso.rotation.y = arm.sd * (0.4 * back - 0.45 * th); s.hip.position.z = th * 0.22 - back * 0.08;
  if (wg) wg.rotation.x = -(arm.sh.rotation.x + arm.el.rotation.x); return { back, th }; };
const gcStep = (s) => { s.hip.position.z = 0; };
/* a fresnel rim glow (orthographic camera: view along z). Add over a mesh with gcRim(mesh, colour) */
const gcRimM = (c, k = 2.5, a = 1) => new T.ShaderMaterial({ transparent: true, blending: T.AdditiveBlending, depthWrite: false, uniforms: { c: { value: new T.Color(c) } },
  vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 c; varying vec3 vN; void main(){ float f = pow(1.0 - abs(normalize(vN).z), ' + k.toFixed(2) + ') * ' + a.toFixed(2) + '; gl_FragColor = vec4(c * f, f); }' });
const gcRim = (root, matTest, rimM) => { const L = []; root.traverse(o => { if (o.isMesh && matTest(o.material)) L.push(o); }); L.forEach(o => o.add(new T.Mesh(o.geometry, rimM))); };

/* ---------------- a24_quietwarden: a tall robed warden of the Archive. Its head is a bronze bell, its mouth bound shut with linen; it carries a long snuffer ---------------- */
DEF.a24_quietwarden = {
  h: 124, R: 2.35, cy: 1.35,
  build(r) {
    const robe = m('#474c7e', { kind: 'cloth', rough: 0.85, side: 1, seed: 401 }), robe2 = m('#262844', { kind: 'cloth', rough: 0.95, side: 1, seed: 402 }),
      linen = m('#e6dec6', { kind: 'cloth', rough: 1, side: 1, seed: 403 }), bronze = m('#a57c44', { kind: 'metal', metal: 0.9, rough: 0.36, seed: 404 }),
      pat = m('#6fae94', { metal: 0.2, rough: 0.8 }), bone = m('#e8e2d4', { rough: 0.5 }), brass = M.brass(), cold = glowM('#cfe6ff'),
      parch = gcStd({ map: gcPaperTex(3, '#e2d6b2'), roughness: 0.9 }), gold = M.gold();
    const s0 = {};
    const s = biped(r, {
      hip: 1.18, shW: 0.43, shY: 0.8, ua: 0.48, fa: 0.44, lean: 0.05, armOut: 0.16,
      pelvis: h => { s0.skirt = grp(h); const sk = s0.skirt;
        add(sk, gcRobe([[0.25, 0.14], [0.3, -0.2], [0.42, -0.6], [0.6, -0.98], [0.64, -1.05]], 9, 0.1), robe);
        add(sk, gcRobe([[0.22, 0.1], [0.27, -0.2], [0.38, -0.6], [0.55, -1.0]], 9, 0.1, 32, 0.3), robe2, [0, -0.02, 0]);
        for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = 0.62 + (i % 2) * 0.04; add(sk, gcPetal(0.22 + (i % 3) * 0.05, 0.07, { cup: 0.1, curl: 0 }), robe, [Math.sin(a) * rr, -1.0, Math.cos(a) * rr], [PI - 0.25, a, 0]); }
        add(sk, G.box(0.27, 0.95, 0.012), parch, [0, -0.5, 0.47], [-0.36, 0, 0]);
        for (let i = 0; i < 3; i++) add(sk, G.box(0.29, 0.02, 0.016), gold, [0, -0.08 - i * 0.42, 0.33 + i * 0.16], [-0.36, 0, 0]);
        add(h, G.tor(0.29, 0.03, 6, 20), brass, [0, 0.12, 0], [PI / 2, 0, 0]);
        for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.32, k = grp(h, [Math.sin(a) * 0.31, 0.08, Math.cos(a) * 0.31], [0, a, 0.1 * (i - 2)]);
          add(k, G.tor(0.035, 0.008, 4, 10), brass, [0, -0.04, 0]); add(k, G.cyl(0.01, 0.01, 0.16, 5), brass, [0, -0.15, 0]); add(k, G.box(0.04, 0.03, 0.01), brass, [0.02, -0.21, 0]); } },
      torso: t => { add(t, gcRobe([[0.27, 0], [0.31, 0.35], [0.36, 0.68], [0.2, 0.86], [0.001, 0.88]], 6, 0.04), robe);
        add(t, gcRobe([[0.18, 0.96], [0.42, 0.82], [0.56, 0.56], [0.58, 0.42]], 7, 0.07), robe2);
        add(t, G.lathe([[0.17, 0.86], [0.21, 1.02], [0.26, 1.12]], 20), robe2, [0, 0, 0.02]);
        [-1, 1].forEach(sd => add(t, G.box(0.07, 0.95, 0.015), linen, [sd * 0.09, 0.45, 0.33], [-0.12, 0, sd * 0.04])); },
      neck: [0, 0.98, 0.03],
      head: h => { const B = grp(h, [0, 0.02, 0]); B.scale.setScalar(1.32); s0.bell = B;
        add(B, G.lathe([[0.001, 0.74], [0.09, 0.73], [0.15, 0.68], [0.19, 0.57], [0.21, 0.42], [0.235, 0.27], [0.28, 0.14], [0.34, 0.05], [0.38, 0.0], [0.36, -0.02], [0.33, 0.02]], 30), m('#a57c44', { kind: 'metal', metal: 0.9, rough: 0.36, seed: 404, side: 1 }));
        add(B, G.cyl(0.33, 0.33, 0.01, 24), glowM('#050508'), [0, 0.03, 0]);
        add(B, G.tor(0.215, 0.018, 6, 28), bronze, [0, 0.42, 0], [PI / 2, 0, 0]); add(B, G.tor(0.15, 0.015, 6, 24), bronze, [0, 0.68, 0], [PI / 2, 0, 0]);
        add(B, G.tor(0.08, 0.025, 8, 16), bronze, [0, 0.8, 0]); add(B, G.cyl(0.05, 0.06, 0.05, 10), bronze, [0, 0.75, 0]);
        for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.4, rr = 0.2 + (i % 3) * 0.02; add(B, G.cap(0.012, 0.14 + (i % 2) * 0.1, 4), pat, [Math.sin(a) * rr, 0.48 - (i % 2) * 0.08, Math.cos(a) * rr], [Math.cos(a) * 0.15, 0, -Math.sin(a) * 0.15]); }
        [[0.075, 0.03, 0.36, 0.06], [0.06, 0.1, 0.32, -0.08], [0.055, 0.17, 0.3, 0.05]].forEach(([tt, y, rr, tz]) => add(B, G.tor(rr, tt * 0.6, 6, 28), linen, [0, y, 0], [PI / 2 + tz, 0, tz * 0.6], [1, 1, 0.55]));
        const knot = grp(B, [0.22, 0.1, 0.24]); add(knot, G.sph(0.05, 8, 6), linen); s0.ties = [0, 1].map(i => { const tg = grp(knot, [0, 0, 0], [0, 0, 0]); add(tg, gcPetal(0.42 - i * 0.1, 0.06, { cup: 0.2, curl: 0.1, seg: 8 }), linen, [0, 0, 0], [PI - 0.3, 0.6 + i * 0.5, 0]); return tg; });
        [-1, 1].forEach(sd => { add(B, G.box(0.09, 0.024, 0.03), cold, [sd * 0.09, 0.34, 0.215], [0, sd * 0.35, sd * 0.14]); halo(B, [sd * 0.09, 0.34, 0.25], 0.22, '#d8ecff', 0.8); });
        halo(B, [0, 0.34, 0.25], 0.5, '#bfe0ff', 0.45);
        [-1, 1].forEach(sd => add(B, G.box(0.05, 0.5, 0.012), linen, [0, 0.12, 0.31], [-0.55, 0, sd * 0.75]));
        add(B, G.cyl(0.006, 0.006, 0.12, 4), bronze, [0, 0.0, 0]); add(B, G.sph(0.07, 10, 8), linen, [0, -0.08, 0], [0, 0, 0], [1, 1.2, 1]); },
      arm: (a, sd) => { add(a.sh, G.lathe([[0.1, 0.02], [0.115, -0.25], [0.14, -0.5]], 14), robe);
        add(a.el, gcRobe([[0.11, 0.02], [0.16, -0.25], [0.23, -0.46], [0.24, -0.5]], 5, 0.08, 18), robe);
        add(a.el, G.cap(0.04, 0.3, 6), bone, [0, -0.25, 0]);
        add(a.hand, G.sph(0.06, 10, 8), bone, [0, -0.02, 0], [0, 0, 0], [0.8, 1.1, 0.5]);
        for (let i = 0; i < 4; i++) add(a.hand, G.cap(0.015, 0.17 - Math.abs(i - 1.5) * 0.03, 4), bone, [(i - 1.5) * 0.028, -0.14, 0.01], [0.1, 0, (i - 1.5) * 0.08]);
        add(a.hand, G.cap(0.016, 0.1, 4), bone, [sd * 0.06, -0.06, 0.03], [0.4, 0, sd * 0.6]);
        if (sd > 0) { const P = grp(a.hand, [0, -0.04, 0]); a.hand.userData.pole = P;
          add(P, G.cyl(0.024, 0.024, 2.3, 8), brass, [0, 0.45, 0]); add(P, G.cyl(0.04, 0.04, 0.08, 8), gold, [0, -0.7, 0]); add(P, G.cone(0.035, 0.12, 8), brass, [0, -0.78, 0], [PI, 0, 0]);
          for (let i = 0; i < 3; i++) add(P, G.tor(0.032, 0.008, 4, 10), gold, [0, 0.1 + i * 0.5, 0], [PI / 2, 0, 0]);
          const sn = grp(P, [0, 1.6, 0]); add(sn, G.tube([[0, 0, 0], [0.05, 0.12, 0], [0.18, 0.12, 0], [0.24, 0.02, 0]], 0.014, 12, 5), brass);
          add(sn, G.cyl(0.004, 0.11, 0.2, 14, 1, true), m('#a57c44', { kind: 'metal', metal: 0.9, rough: 0.36, seed: 404, side: 1 }), [0.24, -0.08, 0]); add(sn, G.sph(0.02, 6, 5), gold, [0.24, 0.03, 0]);
          add(P, G.cone(0.05, 0.16, 6), brass, [0, 1.65, 0]); } },
      leg: () => {},
    });
    s.wpn = 'right';
    s.rings = [0, 1, 2].map(i => { const mt = new T.MeshBasicMaterial({ color: '#b8d8ff', transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
      const o = add(r, G.tor(1, 0.025, 6, 48), mt, [0, 1.95, 0.05], [PI / 2, 0, 0]); o.userData.mt = mt; return o; });
    s.motes = []; for (let i = 0; i < 6; i++) s.motes.push(add(r, G.box(0.08, 0.004, 0.1), parch));
    Object.assign(s, s0); return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p, { bob: 0 });
    const [A, B] = s.arms, pole = B.hand.userData.pole; let y = s.hipY + wave(p, an === 'run' ? 2 : 1) * 0.05;
    s.skirt.rotation.x = an === 'run' ? 0.38 + wave(p, 2) * 0.05 : 0.03 * wave(p);
    s.ties.forEach((t, i) => t.rotation.set(wave(p, an === 'run' ? 2 : 1, i * 0.3) * 0.25 + (an === 'run' ? 0.6 : 0), 0, wave(p, 1, 0.2 + i * 0.2) * 0.2));
    if (an === 'stance') { A.sh.rotation.set(-0.75, 0, -0.25); A.el.rotation.set(-1.75, 0, 0); s.head.rotation.y = wave(p) * 0.12; }
    if (an === 'run') { s.torso.rotation.y = 0; A.sh.rotation.x = 0.5; B.sh.rotation.x = 0.35; }
    if (an === 'swing') { pole.rotation.set(PI / 2 + 0.2, 0, 0); A.sh.rotation.x = -0.4; }
    else if (an === 'cast') { pole.rotation.set(-(B.sh.rotation.x + B.el.rotation.x), 0, -B.sh.rotation.z - 0.2); y += p * 0.2; s.bell.rotation.x = -p * 0.25; }
    else pole.rotation.set(-(B.sh.rotation.x + B.el.rotation.x), 0, -B.sh.rotation.z - 0.05);
    if (an !== 'cast') s.bell.rotation.x = an === 'swing' ? Math.max(0, strike(p)) * 0.25 : 0;
    s.rings.forEach((o, i) => { if (an !== 'cast') { o.visible = false; return; } o.visible = true; const q = p; o.scale.setScalar(0.3 + q * (0.75 + i * 0.32)); o.userData.mt.opacity = 0.6 * (1 - i * 0.22) * Math.min(1, q * 3 + 0.2); o.position.y = 1.95 + y - s.hipY; });
    s.motes.forEach((f, i) => { const q = ((i / 6) + p * 0.35) % 1, a = i * 2.2 + p * TAU * 0.3, rr = an === 'cast' ? 0.6 + p * 0.6 : 0.65;
      f.position.set(Math.cos(a) * rr, 0.5 + q * 1.8, Math.sin(a) * rr * 0.8 - (an === 'run' ? q * 0.6 : 0)); f.rotation.set(q * 4, i, q * 3); });
    s.hip.position.y = y;
  }
};

/* ---------------- a24_bookwyrm: a flying worm of stacked books, moth wings of fanned pages with ink eye-spots, an open-book head that bites ---------------- */
DEF.a24_bookwyrm = {
  h: 120, R: 2.5, cy: 1.15,
  build(r) {
    const paper = gcStd({ map: gcPaperTex(7), roughness: 0.85 }), paperD = gcStd({ map: gcPaperTex(8, '#d6c094', 'rgba(40,28,20,.45)', 0.75), roughness: 0.9 }),
      edge = m('#ece2c8', { kind: 'wood', rough: 0.9, seed: 411 }), gold = M.gold(), ink = glowM('#5ab8ff'), inkD = glowM('#0a1430'), dark = m('#2a1a1c', { kind: 'cloth', rough: 0.6, seed: 418 }),
      covers = ['#7a2226', '#24503a', '#2a3266', '#6a4420', '#4a2050', '#7a2226'].map((c, i) => m(c, { kind: 'cloth', rough: 0.55, seed: 412 + i })), ribbon = [m('#b81e2e', { side: 1, rough: 0.5 }), m('#d8a830', { side: 1, rough: 0.4, metal: 0.4 })];
    const book = (par, sc, ci, tilt) => { const b = grp(par, [0, 0, 0], [0, 0, tilt]); b.scale.setScalar(sc); const cv = covers[ci % covers.length];
      add(b, G.box(0.4, 0.3, 0.14), edge); [-1, 1].forEach(sd => add(b, G.box(0.02, 0.33, 0.17), cv, [sd * 0.21, 0, 0]));
      add(b, G.box(0.44, 0.05, 0.17), cv, [0, 0.17, 0]); add(b, G.box(0.45, 0.012, 0.03), gold, [0, 0.196, 0.05]); add(b, G.box(0.45, 0.012, 0.03), gold, [0, 0.196, -0.05]);
      add(b, G.box(0.1, 0.008, 0.06), gold, [0, 0.198, 0]); return b; };
    const s = serpent(r, { r0: 0.07, mat: dark, seg: 40, taper: f => 0.5 + 0.5 * f,
      head: h => { const hd = grp(h, [0, 0, 0.05]); hd.scale.setScalar(1.25);
        const up = grp(hd, [0, 0.02, -0.18]), lo = grp(hd, [0, -0.02, -0.18]);
        add(up, G.box(0.56, 0.035, 0.5), covers[0], [0, 0.1, 0.25]); add(up, G.box(0.5, 0.08, 0.46), edge, [0, 0.045, 0.24]); add(up, G.box(0.57, 0.04, 0.06), covers[0], [0, 0.08, 0.0]);
        add(up, G.box(0.4, 0.008, 0.04), gold, [0, 0.12, 0.12]); add(up, G.box(0.4, 0.008, 0.04), gold, [0, 0.12, 0.42]);
        add(lo, G.box(0.56, 0.035, 0.5), covers[0], [0, -0.1, 0.25]); add(lo, G.box(0.5, 0.08, 0.46), edge, [0, -0.045, 0.24]);
        for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.075; add(up, G.cone(0.03, 0.12, 4), edge, [x, -0.04, 0.44 - Math.abs(i - 3) * 0.015], [PI, 0, 0]); add(lo, G.cone(0.03, 0.1, 4), edge, [x + 0.035, 0.03, 0.44], [0, 0, 0]); }
        for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => { add(up, G.cone(0.025, 0.1, 4), edge, [sd * 0.24, -0.04, 0.32 - i * 0.08], [PI, 0, 0]); });
        add(hd, G.box(0.42, 0.12, 0.06), inkD, [0, 0, -0.06]); halo(hd, [0, 0, 0.1], 0.7, '#4a90ff', 0.55);
        [-1, 1].forEach(sd => { add(up, G.sph(0.075, 12, 10), ink, [sd * 0.19, 0.15, 0.34]); add(up, G.sph(0.03, 8, 6), glowM('#ffffff'), [sd * 0.2, 0.18, 0.39]); halo(up, [sd * 0.19, 0.16, 0.36], 0.35, '#6ac0ff', 0.6);
          gcFeather(up, 0.7, 0.09, paper, gold, [sd * 0.12, 0.13, 0.05], [-1.1, sd * 0.45, -sd * 0.35]); });
        h.userData.up = up; h.userData.lo = lo; },
      extra: (g, cu) => { const n = 11;
        for (let i = 0; i < n; i++) { const t = 0.06 + 0.86 * i / (n - 1), o = grp(g); gcFrame(o, cu.getPointAt(t), cu.getTangentAt(t)); book(o, 0.6 + 0.5 * t, i, ((i * 37) % 7 - 3) * 0.05); }
        const p0 = cu.getPointAt(0), t0 = cu.getTangentAt(0); [0, 1].forEach(i => { const sw = s.ph || 0, pts = []; for (let j = 0; j <= 5; j++) pts.push([p0.x - t0.x * j * 0.13 + (i - 0.5) * 0.12 + Math.sin(sw * TAU + j * 0.9 + i) * 0.04 * j, p0.y - j * 0.05 - t0.y * j * 0.13, p0.z - t0.z * j * 0.13]);
          add(g, G.tube(pts, 0.03, 14, 4), ribbon[i]).scale.set(1, 1, 1); });
      } });
    const wr = grp(r); s.wroot = wr; s.wings = [-1, 1].map(sd => { const S0 = grp(wr, [sd * 0.18, 0.12, 0]);
      const fan = (n, L0, L1, W, a0, a1, mats, spot) => { for (let k = 0; k < n; k++) { const f = k / (n - 1), a = sd * (a0 + (a1 - a0) * f), pg = grp(S0, [0, 0, 0], [0, a, 0]);
        const L = L0 + (L1 - L0) * Math.sin(f * PI) + (f < 0.5 ? 0.12 * (1 - f) : 0), msh = add(pg, gcPetal(L, W, { cup: 0.05, curl: -0.04, base: 0.15, sv: 4, seg: 8 }), mats[k % mats.length], [0, 0, 0], [PI / 2, 0, -sd * PI / 2]);
        if (spot && k === Math.floor(n / 2)) { add(msh, G.cyl(0.13, 0.13, 0.012, 20), m('#2a1a14', { rough: 0.6 }), [0, L * 0.62, 0.012], [PI / 2, 0, 0]); add(msh, G.cyl(0.085, 0.085, 0.016, 18), m('#c89a4a', { rough: 0.5 }), [0, L * 0.62, 0.014], [PI / 2, 0, 0]);
          add(msh, G.cyl(0.05, 0.05, 0.02, 16), ink, [0, L * 0.62, 0.016], [PI / 2, 0, 0]); halo(msh, [0, L * 0.62, 0.05], 0.4, '#5ab0ff', 0.5); } } };
      fan(7, 0.7, 1.05, 0.16, -0.75, 0.25, [paper, paper, paperD], true);
      const H0 = grp(S0, [0, -0.02, -0.12]); const S1 = S0; fan.call(null, 0, 0, 0, 0, 0, 0, []);
      for (let k = 0; k < 5; k++) { const f = k / 4, a = sd * (0.45 + 0.75 * f), pg = grp(H0, [0, 0, 0], [0, a, 0]); add(pg, gcPetal(0.62 - Math.abs(f - 0.4) * 0.3, 0.14, { cup: 0.05, curl: -0.04, base: 0.15, sv: 4, seg: 8 }), k % 2 ? paperD : paper, [0, 0, 0], [PI / 2, 0, -sd * PI / 2]); }
      return S0; });
    s.loose = []; for (let i = 0; i < 9; i++) s.loose.push(add(r, gcPetal(0.2, 0.09, { cup: 0.15, curl: 0.25, base: 0.5, seg: 4, sv: 3 }), i % 2 ? paper : paperD));
    return s;
  },
  pose(s, an, p) {
    const sp = an === 'run' ? 2 : 1, k = an === 'swing' ? strike(p) : 0, rise = an === 'cast' ? p * 0.3 : 0; s.ph = p * sp;
    const run = an === 'run', K = Math.max(0, k), Kb = Math.max(0, -k), pts = [];
    for (let j = 0; j <= 9; j++) { const f = j / 9, w = Math.sin(f * 5.2 - p * TAU * sp) * (1 - f * 0.6);
      pts.push(run ? [w * 0.3, 0.55 + f * 0.85 + Math.sin(f * 4 + p * TAU * sp) * 0.12, -1.5 + f * 2.1]
        : [w * 0.42, 0.22 + f * 1.75 + rise * f * f + Kb * f * f * 0.3 - K * f * f * 1.0, -0.55 * Math.sin(f * PI) + 0.15 * f + K * f * f * 1.3 - Kb * f * f * 0.55]); }
    const cu = serpentPose(s, pts); s.wroot.position.copy(cu.getPointAt(0.74)); s.wroot.position.z -= 0.08; s.wroot.rotation.set(run ? -0.45 : -1.15 + K * 0.5, 0, 0); s.wroot.scale.setScalar(1.3);
    const flap = an === 'run' ? wave(p, 2) * 0.65 : an === 'stance' ? 0.1 + wave(p) * 0.3 : an === 'swing' ? 0.2 - k * 0.45 : 0.9 - p * 1.1;
    s.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * flap; w.rotation.y = 0; });
    const up = s.head.userData.up, lo = s.head.userData.lo, open = an === 'swing' ? (k < 0 ? -k * 1.1 : Math.max(0, 0.5 - k * 0.5)) : an === 'cast' ? 0.35 + p * 0.3 : 0.18 + wave(p, 2) * 0.06;
    up.rotation.x = -open * 0.6; lo.rotation.x = open * 0.4;
    s.loose.forEach((f, i) => { const q = ((i / 9) + p * 0.5) % 1, a = i * 2.4 + p * TAU * (an === 'cast' ? 1 : 0.4), rr = an === 'cast' ? 0.7 + p * 0.8 : 0.9;
      f.position.set(Math.cos(a) * rr, 0.4 + q * 1.5 + (an === 'cast' ? p * 0.3 : 0), Math.sin(a) * rr - (an === 'run' ? 0.4 + q * 0.6 : 0)); f.rotation.set(q * 5 + i, a, q * 3); f.visible = an === 'cast' || i < 4; });
  }
};

/* ---------------- a24_archon: the Archive's chief guard. A white marble knight cracked with ink light, a quill-lance with a gold nib, a stone ledger for a shield ---------------- */
DEF.a24_archon = {
  h: 134, R: 2.5, cy: 1.35,
  build(r) {
    const marble = m('#ece8e0', { kind: 'stone', rough: 0.3, seed: 421 }), marbleD = m('#b4aea4', { kind: 'stone', rough: 0.45, seed: 422 }), gold = M.gold(), ink = glowM('#4aa8ff'),
      dark = m('#1c1c26', { rough: 0.5 }), drape = m('#d4cfc4', { kind: 'stone', rough: 0.4, seed: 423, side: 1 }), vane = m('#f4f0e6', { side: 1, rough: 0.7 });
    const crack = (par, pts, rr = 0.012) => add(par, G.tube(pts, rr, 10, 4), ink);
    const s = biped(r, { hip: 1.22, shW: 0.6, shY: 1.0, ua: 0.5, fa: 0.48, th: 0.6, sh: 0.58, lean: 0.03, armOut: 0.2, legW: 0.25,
      pelvis: h => { add(h, G.cyl(0.33, 0.37, 0.3, 14), marbleD);
        for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, pl = grp(h, [Math.sin(a) * 0.37, -0.1, Math.cos(a) * 0.37], [0, a, 0]); add(pl, G.box(0.26, 0.46, 0.05), marble, [0, -0.22, 0], [-0.2, 0, 0]); add(pl, G.box(0.27, 0.035, 0.06), gold, [0, -0.44, 0.045], [-0.2, 0, 0]); }
        add(h, G.tor(0.36, 0.04, 6, 24), gold, [0, 0.1, 0], [PI / 2, 0, 0]); },
      torso: t => { add(t, G.lathe([[0.32, 0], [0.36, 0.3], [0.47, 0.7], [0.45, 0.95], [0.24, 1.08], [0.001, 1.1]], 22), marble, [0, 0, 0], [0, 0, 0], [1, 1, 0.82]);
        for (let i = 0; i < 3; i++) add(t, G.tor(0.33 + i * 0.012, 0.03, 6, 22), marbleD, [0, 0.06 + i * 0.1, 0], [PI / 2, 0, 0], [1, 0.82, 1]);
        add(t, G.box(0.04, 0.75, 0.04), gold, [0, 0.62, 0.37], [-0.12, 0, 0]);
        add(t, G.lathe([[0.26, 0.98], [0.3, 1.08], [0.2, 1.18]], 18), marbleD);
        add(t, G.tor(0.15, 0.022, 6, 24), ink, [0, 0.72, 0.38], [-0.12, 0, 0]); halo(t, [0, 0.72, 0.42], 0.55, '#4aa8ff', 0.45);
        add(t, gcPetal(0.32, 0.05, { cup: 0.05, curl: 0.05 }), gold, [-0.08, 0.6, 0.4], [-0.1, 0, -0.6]);
        add(t, gcPetal(1.75, 0.62, { cup: 0.55, curl: -0.12, base: 0.62, sv: 8 }), drape, [0, 1.06, -0.3], [0.12, PI, PI]);
        crack(t, [[0.3, 0.5, 0.25], [0.22, 0.38, 0.3], [0.26, 0.24, 0.29], [0.18, 0.12, 0.28]]); crack(t, [[-0.38, 0.85, 0.15], [-0.3, 0.7, 0.26], [-0.33, 0.55, 0.26]]); },
      neck: [0, 1.12, 0.02],
      head: h => { add(h, G.lathe([[0.001, 0.47], [0.14, 0.45], [0.21, 0.35], [0.225, 0.16], [0.205, 0.0], [0.17, -0.07]], 22), marble, [0, 0, 0], [0, 0, 0], [1, 1, 1.06]);
        add(h, G.box(0.3, 0.03, 0.08), ink, [0, 0.2, 0.19]); halo(h, [0, 0.2, 0.25], 0.5, '#6ab8ff', 0.6); add(h, G.box(0.03, 0.2, 0.04), gold, [0, 0.18, 0.225]);
        add(h, G.tor(0.215, 0.022, 6, 26), gold, [0, 0.3, 0], [PI / 2, 0, 0]);
        gcFeather(h, 1.05, 0.15, vane, gold, [0, 0.42, 0.06], [-1.05, 0, 0]);
        crack(h, [[0.1, 0.42, 0.12], [0.14, 0.33, 0.17], [0.12, 0.26, 0.2]], 0.008); },
      arm: (a, sd) => { const pd = grp(a.sh, [0, 0.05, 0]);
        for (let i = 0; i < 3; i++) { add(pd, G.sph(0.27 + i * 0.02, 18, 10, 0), marble, [sd * 0.02 * i, -i * 0.09, 0], [0, 0, sd * 0.15], [1.15, 0.5, 1.05]); add(pd, G.tor(0.29 + i * 0.02, 0.016, 4, 22), gold, [sd * 0.02 * i, -i * 0.09 - 0.02, 0], [PI / 2, 0, -sd * 0.15], [1.1, 1, 1]); }
        add(a.sh, G.cap(0.12, 0.32, 10), marbleD, [0, -0.25, 0]);
        add(a.el, G.lathe([[0.1, 0.02], [0.13, -0.2], [0.11, -0.44]], 14), marble); add(a.el, G.tor(0.12, 0.02, 4, 16), gold, [0, -0.42, 0], [PI / 2, 0, 0]);
        add(a.hand, G.box(0.17, 0.16, 0.17), marbleD, [0, -0.04, 0.02]); crack(a.el, [[sd * 0.1, -0.05, 0.06], [sd * 0.12, -0.2, 0.04], [sd * 0.1, -0.32, 0.07]], 0.009);
        if (sd > 0) { const L = grp(a.hand, [0, -0.04, 0]); a.hand.userData.w = L;
          add(L, G.cyl(0.045, 0.05, 2.5, 10), marble, [0, 0, 0.35], [PI / 2, 0, 0]); for (let i = 0; i < 4; i++) add(L, G.tor(0.052, 0.012, 4, 12), gold, [0, 0, -0.6 + i * 0.6], [0, 0, 0]);
          gcFeather(L, 1.15, 0.2, vane, gold, [0, 0, -0.85], [-PI / 2, 0, PI / 2]);
          add(L, G.cyl(0.07, 0.05, 0.14, 10), gold, [0, 0, 1.62], [PI / 2, 0, 0]);
          const nib = grp(L, [0, 0, 1.66], [PI / 2, 0, 0]); add(nib, G.ext([[-0.1, 0], [0.1, 0], [0.085, 0.3], [0.0, 0.62], [-0.085, 0.3]], 0.035, 0.01), gold);
          add(nib, G.box(0.012, 0.32, 0.05), dark, [0, 0.42, 0]); add(nib, G.cyl(0.03, 0.03, 0.05, 10), dark, [0, 0.26, 0], [PI / 2, 0, 0]);
          add(nib, G.sph(0.055, 10, 8), ink, [0, 0.66, 0]); halo(nib, [0, 0.66, 0], 0.55, '#5ab0ff', 0.7); L.userData.nib = nib; }
        else { const S = grp(a.hand, [-0.14, -0.05, 0.08], [0, -1.05, 0]);
          const arch = [[-0.36, -0.6], [0.36, -0.6]]; for (let i = 0; i <= 10; i++) { const q = i / 10 * PI; arch.push([0.36 * Math.cos(q), 0.32 + 0.36 * Math.sin(q)]); }
          add(S, G.ext(arch, 0.09, 0.015), marble); add(S, G.ext(arch, 0.05, 0), gold, [0, 0, -0.03], [0, 0, 0], [1.09, 1.06, 1]);
          for (let i = 0; i < 6; i++) add(S, G.box(0.42 - (i % 2) * 0.1, 0.018, 0.02), marbleD, [-(i % 2) * 0.05, -0.45 + i * 0.1, 0.055]);
          add(S, G.tor(0.13, 0.016, 6, 24), ink, [0, 0.36, 0.06]); add(S, G.box(0.02, 0.18, 0.02), ink, [0, 0.36, 0.06], [0, 0, 0.6]); add(S, G.box(0.02, 0.18, 0.02), ink, [0, 0.36, 0.06], [0, 0, -0.6]);
          halo(S, [0, 0.36, 0.1], 0.6, '#4aa8ff', 0.4); } },
      leg: (L, sd) => { add(L.root, G.cap(0.15, 0.4, 10), marbleD, [0, -0.3, 0]); add(L.knee, G.sph(0.14, 12, 8), marble, [0, 0, 0.06], [0, 0, 0], [1, 1, 1.15]);
        add(L.knee, G.lathe([[0.12, 0], [0.15, -0.2], [0.11, -0.52]], 14), marble); add(L.foot, G.box(0.2, 0.1, 0.36), marble, [0, -0.02, 0.07]); add(L.foot, G.box(0.21, 0.02, 0.05), gold, [0, 0.03, 0.24]); } });
    s.wpn = 'right'; s.sig = add(r, G.tor(0.5, 0.03, 6, 40), glowM('#7ac8ff', 0.8), [0, 3.1, 0.3], [PI / 2, 0, 0]); s.sigH = halo(r, [0, 3.1, 0.3], 1.6, '#4aa8ff', 0.45);
    return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); gcStep(s); const [A, B] = s.arms, L = B.hand.userData.w; s.sig.visible = s.sigH.visible = an === 'cast';
    const lev = () => -(B.sh.rotation.x + B.el.rotation.x);
    if (an === 'stance') { B.sh.rotation.set(-0.15, 0, 0.22); B.el.rotation.set(-0.7, 0, 0); L.rotation.set(lev() - PI / 2 + 0.05, 0, 0); L.position.set(0, 0, -0.35); A.sh.rotation.x = -0.35; A.el.rotation.x = -0.6; }
    else if (an === 'run') { B.sh.rotation.x = -0.2; L.rotation.set(lev() - 0.5, 0, 0); L.position.set(0, 0, 0); A.sh.rotation.x = -0.5; A.el.rotation.x = -0.7; }
    else if (an === 'swing') { L.position.set(0, 0, 0); const q = gcThrust(s, p, B, L); A.sh.rotation.x = -0.7 - q.back * 0.3; A.el.rotation.x = -0.6; s.torso.rotation.x += q.th * 0.15; }
    else { L.position.set(0, 0, 0); B.sh.rotation.set(-2.6 * p - 0.2, 0, 0.25); B.el.rotation.set(-0.2, 0, 0); L.rotation.set(lev() - PI / 2, 0, 0); s.sig.scale.setScalar(0.4 + p * 0.8); s.sigH.scale.setScalar((0.6 + p) * 1.6); s.sig.rotation.z = p * 2; }
  }
};

/* ---------------- a25_cutter: a white war-cutter's hook-platform at speed. A white-hulled fore-deck with an iron ram, a crane boom swinging a huge iron hook on a chain, the hooded captain on deck with a hook-glaive ---------------- */
DEF.a25_cutter = {
  h: 128, R: 2.7, cy: 1.4,
  build(r) {
    const hull = m('#e9e6de', { kind: 'wood', rough: 0.7, seed: 431 }), hullD = m('#3a3c46', { kind: 'wood', rough: 0.8, seed: 432 }), wiron = m('#dcdcd8', { kind: 'metal', metal: 0.7, rough: 0.35, seed: 433 }),
      iron = M.iron(), rust = M.rust(), brass = M.brass(), plate = m('#f0efea', { kind: 'metal', metal: 0.55, rough: 0.3, seed: 434 }), hood = m('#6c6e78', { kind: 'cloth', rough: 0.95, seed: 435, side: 1 }),
      hoodD = m('#30323a', { kind: 'cloth', rough: 1, seed: 436, side: 1 }), red = m('#b0202a', { kind: 'cloth', rough: 0.7, seed: 437, side: 1 }), rope = m('#b89a6a', { kind: 'cloth', rough: 1, seed: 438 }),
      sea = m('#1e5a70', { op: 0.45, rough: 0.05, metal: 0.3, glow: '#0e3a4a', gi: 0.4, side: 1 }), foam = m('#f4fbff', { rough: 0.6, glow: '#c8e8f0', gi: 0.35 }), shade = glowM('#06060a');
    const boat = grp(r, [0, 0.42, 0]);
    /* hull: a pointed fore-deck, white planks over a dark keel, iron ram at the bow */
    const top = [[0, 1.05], [0.42, 0.62], [0.62, 0.05], [0.6, -0.75], [-0.6, -0.75], [-0.62, 0.05], [-0.42, 0.62]];
    add(boat, G.ext(top, 0.12, 0.02), hull, [0, 0.0, 0], [PI / 2, 0, 0]);
    add(boat, G.ext(top.map(([x, z]) => [x * 0.88, z * 0.92 - 0.04]), 0.36, 0.03), hullD, [0, -0.22, 0], [PI / 2, 0, 0]);
    add(boat, G.ext(top.map(([x, z]) => [x * 0.6, z * 0.75 - 0.1]), 0.2, 0.02), hullD, [0, -0.46, 0], [PI / 2, 0, 0]);
    for (let i = 0; i < 6; i++) add(boat, G.box(1.1 - Math.max(0, i - 3) * 0.25, 0.008, 0.012), hullD, [0, 0.065, 0.55 - i * 0.22]);
    for (let i = 0; i < top.length; i++) { const a = top[i], b = top[(i + 1) % top.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      if (i === 3) continue; add(boat, G.box(L, 0.05, 0.05), brass, [(a[0] + b[0]) / 2, 0.2, (a[1] + b[1]) / 2], [0, -Math.atan2(dz, dx), 0]);
      add(boat, G.cyl(0.02, 0.02, 0.15, 5), brass, [a[0], 0.12, a[1]]); }
    add(boat, G.box(1.2, 0.04, 0.03), M.gold(), [0, -0.06, 0.0]);
    const ram = grp(boat, [0, -0.2, 1.0]); add(ram, G.cone(0.13, 0.75, 8), iron, [0, 0, 0.3], [PI / 2, 0, 0]); add(ram, G.tor(0.14, 0.03, 6, 14), rust, [0, 0, 0]);
    for (let i = -1; i <= 1; i += 2) add(ram, G.cone(0.04, 0.3, 4), iron, [i * 0.15, 0.05, 0.1], [PI / 2, 0, -i * 0.6]);
    add(boat, G.cyl(0.11, 0.11, 0.12, 12), rope, [0.38, 0.12, -0.5]); add(boat, G.tor(0.11, 0.03, 4, 12), rope, [0.38, 0.19, -0.5], [PI / 2, 0, 0]);
    add(boat, G.cyl(0.07, 0.09, 0.2, 8), iron, [-0.4, 0.15, 0.45]); add(boat, G.cyl(0.11, 0.11, 0.03, 8), iron, [-0.4, 0.26, 0.45]);
    /* water and spray, kept level while the boat rocks */
    const wake = grp(r, [0, 0.2, 0]); add(wake, lump(G.tor(0.95, 0.09, 8, 40), 0.05, 4, 449), foam, [0, 0, 0.05], [PI / 2, 0, 0], [0.85, 1.25, 0.5]); add(wake, G.cyl(0.9, 0.95, 0.04, 32), sea, [0, -0.03, 0.05], [0, 0, 0], [0.85, 1, 1.25]);
    const spray = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; spray.push(add(wake, lump(G.cone(0.1, 0.32, 6), 0.03, 6, 440 + i), foam, [Math.sin(a) * 0.82, 0.05, 0.05 + Math.cos(a) * 0.82 * 1.25], [Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5])); }
    /* crane: a white-iron post at the stern, a boom out over the bow, a giant hook on a chain */
    const post = grp(boat, [-0.42, 0.1, -0.55]); add(post, G.cyl(0.07, 0.1, 2.7, 10), wiron, [0, 1.35, 0]);
    for (let i = 0; i < 5; i++) add(post, G.tor(0.09, 0.02, 4, 12), brass, [0, 0.4 + i * 0.5, 0], [PI / 2, 0, 0]);
    add(post, G.cyl(0.16, 0.16, 0.12, 12), iron, [0, 2.6, 0]); add(post, G.sph(0.08, 10, 8), brass, [0, 2.82, 0]);
    const flag = grp(post, [0, 2.75, 0]); add(flag, gcPetal(0.55, 0.16, { cup: 0.05, curl: 0, base: 0.0, tip: 0.6, wav: 0.4, seg: 10, sv: 3 }), red, [0.03, 0, 0], [0, 0, -PI / 2]);
    const boom = grp(post, [0, 2.45, 0]); add(boom, G.cyl(0.05, 0.07, 2.0, 8), wiron, [0, 0.36, 0.88], [1.15, 0, 0]);
    add(boom, G.tube([[0, -1.2, 0], [0, -0.4, 0.5], [0, 0.78, 1.74]], 0.012, 12, 4), rope);
    add(boom, G.tor(0.12, 0.03, 6, 14), iron, [0, 0.78, 1.76], [0, PI / 2, 0]);
    const tip = grp(boom, [0, 0.76, 1.8]), pend = grp(tip);
    chain(pend, [[0, 0, 0], [0, -0.45, 0], [0, -0.9, 0]], 0.07, iron);
    const hk = grp(pend, [0, -1.02, 0]); add(hk, G.tor(0.07, 0.025, 6, 14), iron, [0, 0.02, 0], [0, PI / 2, 0]);
    add(hk, G.cyl(0.05, 0.06, 0.32, 8), wiron, [0, -0.18, 0]);
    add(hk, G.tor(0.26, 0.07, 8, 28, PI * 1.2), wiron, [0, -0.6, 0], [0, PI / 2, PI * 0.42]);
    add(hk, G.tor(0.26, 0.03, 6, 28, PI * 1.1), rust, [0, -0.6, 0.0], [0, PI / 2, PI * 0.45], [1.04, 1.04, 1.4]);
    add(hk, G.cone(0.08, 0.26, 6), wiron, [0, -0.44, 0.27], [0.3, 0, 0]); add(hk, G.cone(0.035, 0.14, 4), wiron, [0, -0.5, 0.19], [-1.6, 0, 0]);
    /* the captain */
    const s = biped(boat, { hip: 0.98, shW: 0.36, shY: 0.78, ua: 0.4, fa: 0.38, th: 0.45, sh: 0.44, lean: 0.06, armOut: 0.2, legW: 0.17,
      pelvis: h => { add(h, G.cyl(0.22, 0.26, 0.22, 12), plate); add(h, G.tor(0.24, 0.03, 6, 18), red, [0, 0.07, 0], [PI / 2, 0, 0]);
        add(h, G.tube([[0.2, 0.06, 0.12], [0.24, -0.15, 0.16], [0.22, -0.4, 0.14]], 0.018, 10, 4), red); add(h, G.sph(0.04, 6, 5), red, [0.22, -0.42, 0.14]);
        [-1, 1].forEach(sd => add(h, gcPetal(0.55, 0.2, { cup: 0.3, curl: -0.05, base: 0.4 }), hoodD, [sd * 0.12, 0.02, 0.17], [PI, 0, sd * 0.1]));
        add(h, gcPetal(0.62, 0.36, { cup: 0.5, curl: -0.15, base: 0.45 }), hood, [0, 0.04, -0.12], [PI, PI, 0]); },
      torso: t => { add(t, G.lathe([[0.22, 0], [0.25, 0.25], [0.32, 0.56], [0.3, 0.72], [0.12, 0.84], [0.001, 0.85]], 18), plate, [0, 0, 0], [0, 0, 0], [1, 1, 0.8]);
        add(t, G.box(0.03, 0.55, 0.02), brass, [0, 0.4, 0.26], [-0.12, 0, 0]); for (let i = 0; i < 3; i++) add(t, G.tor(0.24 + i * 0.02, 0.018, 4, 18), brass, [0, 0.1 + i * 0.18, 0], [PI / 2, 0, 0], [1, 0.8, 1]);
        add(t, gcPetal(1.25, 0.42, { cup: 0.5, curl: -0.25, base: 0.55, wav: 0.3 }), hood, [0, 0.82, -0.2], [0.15, PI, PI]);
        add(t, G.lathe([[0.3, 0.6], [0.36, 0.74], [0.2, 0.9], [0.06, 0.95]], 18), hood); },
      neck: [0, 0.86, 0.03],
      head: h => { add(h, G.lathe([[0.001, 0.42], [0.06, 0.41], [0.15, 0.32], [0.19, 0.16], [0.2, 0.0], [0.17, -0.06]], 18), hood, [0, 0, -0.02]);
        add(h, G.sph(0.15, 14, 10), shade, [0, 0.12, 0.03], [0, 0, 0], [1, 1.05, 0.9]); add(h, G.tor(0.17, 0.02, 4, 16, PI), hoodD, [0, 0.14, 0.07], [0, 0, 0]);
        eyes(h, [[0.055, 0.15, 0.15], [-0.055, 0.15, 0.15]], 0.02, '#e8f4ff'); halo(h, [0, 0.15, 0.16], 0.4, '#bfe0ff', 0.4);
        add(h, G.box(0.2, 0.05, 0.02), plate, [0, 0.03, 0.16]); },
      arm: (a, sd) => { add(a.sh, G.sph(0.15, 12, 8), plate, [sd * 0.03, 0.0, 0], [0, 0, 0], [1.1, 0.8, 1]); add(a.sh, G.tor(0.13, 0.02, 4, 14), brass, [sd * 0.03, -0.04, 0], [PI / 2, 0, 0]);
        add(a.sh, G.cap(0.07, 0.25, 8), hood, [0, -0.2, 0]); add(a.el, G.cyl(0.075, 0.065, 0.3, 10), plate, [0, -0.18, 0]); add(a.hand, G.sph(0.06, 8, 6), hoodD);
        if (sd > 0) { const W = grp(a.hand, [0, -0.02, 0]); a.hand.userData.w = W;
          add(W, G.cyl(0.024, 0.024, 2.0, 8), m('#4a3424', { kind: 'wood', seed: 439 }), [0, 0.35, 0]); add(W, G.cone(0.04, 0.14, 6), iron, [0, -0.72, 0], [PI, 0, 0]);
          for (let i = 0; i < 4; i++) add(W, G.tor(0.03, 0.01, 4, 10), brass, [0, -0.3 + i * 0.4, 0], [PI / 2, 0, 0]);
          add(W, G.ext([[0, 0], [0.08, 0.05], [0.12, 0.35], [0.05, 0.62], [-0.06, 0.66], [0.02, 0.5], [0.04, 0.28], [-0.02, 0.1]], 0.02, 0.008), wiron, [0, 1.3, 0], [0, PI / 2, 0]);
          add(W, G.tor(0.14, 0.022, 6, 18, PI * 1.25), wiron, [0, 1.42, -0.15], [0, PI / 2, -0.6]); add(W, G.tube([[0, 1.3, 0], [0, 1.22, 0.05]], 0.03, 4, 6), red); } },
      leg: (L, sd) => { add(L.root, G.cap(0.09, 0.3, 8), hoodD, [0, -0.22, 0]); add(L.knee, G.sph(0.08, 8, 6), plate); add(L.knee, G.cyl(0.08, 0.1, 0.4, 10), plate, [0, -0.2, 0]); add(L.foot, G.box(0.14, 0.08, 0.26), hullD, [0, -0.01, 0.05]); } });
    s.wpn = 'right'; Object.assign(s, { boat, wake, spray, boom, pend, flag, post, hk });
    s.flare = halo(post, [0, 2.9, 0], 1.2, '#ff5040', 0.8); s.flareC = add(post, G.sph(0.09, 10, 8), glowM('#ffb0a0'), [0, 2.95, 0]);
    s.drops = []; for (let i = 0; i < 12; i++) s.drops.push(add(r, G.sph(0.03 + (i % 3) * 0.012, 6, 4), foam));
    return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w; let pitch = 0, roll = 0, by = 0.42, pend = 0, boomY = 0;
    s.legs[0].root.rotation.set(0.25, 0, -0.12); s.legs[1].root.rotation.set(-0.3, 0, 0.12); s.legs[1].knee.rotation.x = 0.25; s.legs[0].knee.rotation.x = 0.2;
    const lev = () => -(B.sh.rotation.x + B.el.rotation.x);
    if (an === 'stance') { pitch = wave(p) * 0.05; roll = wave(p, 1, 0.25) * 0.06; by += wave(p) * 0.03; pend = wave(p, 1, 0.1) * 0.25; W.rotation.set(lev() - 1.35, 0, 0); A.sh.rotation.set(-0.3, 0, -0.35); A.el.rotation.x = -1.1; }
    if (an === 'run') { pitch = -0.1 + wave(p, 2) * 0.06; roll = wave(p) * 0.05; by += Math.abs(wave(p, 2)) * 0.06; pend = -0.55 + wave(p, 2) * 0.12; s.torso.rotation.x = 0.28; s.torso.rotation.y = 0;
      B.sh.rotation.set(-0.5, 0, 0.25); B.el.rotation.x = -0.6; W.rotation.set(lev() - 1.0, 0, 0); A.sh.rotation.set(-0.9, 0, -0.5); A.el.rotation.x = -0.4; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      B.sh.rotation.set(-2.7 * up - 1.4 * hit + 0.3 * hit * hit, 0, 0.15); B.el.rotation.x = -0.4 * up - 0.2; W.rotation.set(-0.2 - 0.5 * hit, 0, 0); pend = -0.6 * up + 1.35 * hit; boomY = 0; pitch = 0.1 * hit - 0.05 * up;
      A.sh.rotation.set(-0.6, 0, -0.4); A.el.rotation.x = -0.8; }
    if (an === 'cast') { B.sh.rotation.set(-0.3, 0, 0.3); W.rotation.set(lev() - 1.3, 0, 0); A.sh.rotation.set(-2.8 * Math.min(1, p * 1.5), 0, -0.2); A.el.rotation.x = -0.1; pend = Math.sin(p * TAU * 1.5) * 0.6; boomY = p * 0.5; roll = Math.sin(p * PI) * 0.06; }
    s.boat.position.y = by; s.boat.rotation.set(pitch, 0, roll); s.pend.rotation.set(pend - s.boom.rotation.x - pitch, 0, 0); s.boom.rotation.set(0, 0.6 + boomY, 0);
    s.flag.rotation.set(0, (an === 'run' ? PI : PI * 0.85) + wave(p, 2) * 0.2, 0);
    const fl = an === 'cast' ? Math.min(1, p * 2) : 0; s.flare.visible = s.flareC.visible = fl > 0; s.flare.scale.setScalar(0.4 + fl * 1.6);
    s.spray.forEach((o, i) => { const q = an === 'run' ? (i < 6 || i > 12 ? 1.6 + wave(p, 2, i * 0.13) * 0.5 : 0.7) : 0.8 + wave(p, 1, i * 0.19) * 0.25; o.scale.set(q, q * (an === 'run' && (i < 4 || i > 13) ? 2.4 : 1), q); });
    s.drops.forEach((d, i) => { const q = ((i / 12) + p * (an === 'run' ? 2 : 1)) % 1, sd = i % 2 ? 1 : -1; d.visible = an === 'run' || (an === 'swing' && p > 0.6);
      d.position.set(sd * (0.4 + q * 0.6), 0.3 + Math.sin(q * PI) * 0.7, 1.1 - q * 0.9 + (an === 'swing' ? 0.6 : 0)); });
  }
};

/* ---------------- a25_keepers: the Keeper engine at Lamp Zero. A white-enamel boiler on six piston legs; glass tanks round it hold the pale, wired faces of Keepers; a brass drain horn drinks the pale gold of the dead ---------------- */
DEF.a25_keepers = {
  h: 132, R: 2.7, cy: 1.45,
  build(r) {
    const enamel = m('#cfcac0', { kind: 'metal', metal: 0.4, rough: 0.38, seed: 451 }), enD = m('#9a9890', { kind: 'metal', metal: 0.5, rough: 0.45, seed: 452 }), brass = M.brass(), iron = M.iron(), dark = M.dark(),
      glass = new T.MeshPhysicalMaterial({ color: '#d8efe6', transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0, clearcoat: 1, side: T.DoubleSide, depthWrite: false }),
      fluid = m('#1e5a50', { op: 0.75, glow: '#0a2a24', gi: 0.6, rough: 0.2 }), face = m('#e8e6de', { rough: 0.5, glow: '#c8e0d4', gi: 0.55 }), hair = m('#d8d4cc', { rough: 0.8 }),
      wire = m('#3a3a40', { metal: 0.6, rough: 0.4 }), pale = glowM('#f4fff8'), ghost = m('#ff9a20', { glow: '#ff7a00', gi: 1.1, op: 0.8, side: 1 }), pipeG = glowM('#fff0c0');
    const g = grp(r, [0, 1.15, 0]);
    /* the boiler */
    add(g, G.lathe([[0.001, -0.55], [0.5, -0.52], [0.62, -0.3], [0.66, 0.2], [0.6, 0.85], [0.44, 1.18], [0.28, 1.32], [0.001, 1.36]], 28), enamel);
    for (let i = 0; i < 4; i++) add(g, G.tor([0.6, 0.665, 0.65, 0.56][i], 0.035, 6, 32), brass, [0, -0.35 + i * 0.4, 0], [PI / 2, 0, 0]);
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; add(g, G.sph(0.022, 5, 4), brass, [Math.sin(a) * 0.665, 0.05, Math.cos(a) * 0.665]); }
    add(g, G.cyl(0.62, 0.55, 0.16, 24), enD, [0, -0.6, 0]);
    /* Lamp Zero's cage on top, its light dimmed and pulled downward */
    const cage = grp(g, [0, 1.36, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(cage, G.tube([[Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24], [Math.sin(a) * 0.3, 0.3, Math.cos(a) * 0.3], [Math.sin(a) * 0.12, 0.62, Math.cos(a) * 0.12]], 0.015, 10, 4), brass); }
    add(cage, G.tor(0.29, 0.02, 4, 24), brass, [0, 0.3, 0], [PI / 2, 0, 0]); add(cage, G.cone(0.1, 0.22, 8), brass, [0, 0.72, 0]); add(cage, G.tor(0.05, 0.015, 4, 10), brass, [0, 0.86, 0]);
    const lamp = add(cage, G.sph(0.15, 14, 10), glowM('#fff4d0'), [0, 0.28, 0]); const lampH = halo(cage, [0, 0.28, 0], 1.1, '#ffe0a0', 0.5);
    /* glass tanks with Keepers' faces, wired in */
    const tanks = [];
    for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.62, tk = grp(g, [Math.sin(a) * 0.86, 0.3, Math.cos(a) * 0.86], [0, a, 0]); tk.rotation.order = 'YXZ'; tk.rotation.x = 0.22;
      add(tk, G.cyl(0.24, 0.24, 0.85, 20, 1, true), glass); add(tk, G.cyl(0.2, 0.2, 0.7, 18, 1, false), fluid, [0, -0.04, -0.06], [0, 0, 0], [1, 1, 0.6]);
      add(tk, G.cyl(0.26, 0.26, 0.05, 18), enD, [0, 0.45, 0]); add(tk, G.tor(0.27, 0.015, 4, 20), brass, [0, 0.51, 0], [PI / 2, 0, 0]); add(tk, G.cyl(0.27, 0.29, 0.12, 18), dark, [0, -0.46, 0]);
      for (let j = 0; j < 4; j++) { const b = j / 4 * TAU + 0.4; add(tk, G.cyl(0.012, 0.012, 0.85, 4), brass, [Math.sin(b) * 0.245, 0, Math.cos(b) * 0.245]); }
      const hd = grp(tk, [0, 0.04, 0.08], [-0.1, 0, 0]); hd.scale.setScalar(1.2); add(hd, G.sph(0.13, 16, 12), face, [0, 0, 0], [0, 0, 0], [0.82, 1.08, 0.78]);
      add(hd, G.sph(0.05, 8, 6), face, [0, -0.01, 0.1], [0, 0, 0], [0.5, 0.9, 0.7]);
      [-1, 1].forEach(sd => { add(hd, G.sph(0.034, 8, 6), m('#4a5450', { rough: 0.8 }), [sd * 0.045, 0.03, 0.08], [0, 0, 0], [1.2, 0.8, 0.6]); add(hd, G.sph(0.02, 8, 6), pale, [sd * 0.045, 0.03, 0.1]); add(hd, G.box(0.05, 0.008, 0.01), m('#8a8680'), [sd * 0.045, 0.056, 0.1], [0, 0, -sd * 0.15]); });
      add(hd, G.box(0.05, 0.007, 0.01), m('#7a6a68'), [0, -0.07, 0.1]);
      for (let j = 0; j < 5; j++) add(hd, G.tube([[(j - 2) * 0.04, 0.1, -0.03], [(j - 2) * 0.07, 0.2, -0.08 + (j % 2) * 0.04], [(j - 2) * 0.09 + 0.02, 0.28, -0.04]], 0.008, 8, 3), hair);
      add(hd, G.tube([[0, 0.02, -0.1], [0.02, 0.2, -0.14], [0, 0.42, -0.06]], 0.012, 10, 4), wire); add(hd, G.tube([[0.06, 0, -0.08], [0.1, 0.22, -0.1], [0.08, 0.42, -0.02]], 0.009, 10, 4), wire);
      add(tk, G.tube([[0, 0.5, 0], [0, 0.72, -0.1], [0, 0.82, -0.42]], 0.035, 12, 6), enD);
      tanks.push({ tk, hd, a }); }
    /* pipes: bundles that run down the sides and across the back */
    const pipes = grp(g);
    for (let i = 0; i < 7; i++) { const a = PI + (i - 3) * 0.35, x = Math.sin(a), z = Math.cos(a);
      add(pipes, G.tube([[x * 0.5, 1.0, z * 0.5], [x * 0.85, 0.9 - i * 0.03, z * 0.85], [x * 0.95, 0.2, z * 0.95], [x * 0.9, -0.5, z * 0.9]], 0.045 - (i % 3) * 0.008, 24, 6), i % 2 ? brass : enD); }
    const glowPipe = add(pipes, G.tube([[0, -0.2, 0.55], [0, -0.45, 0.85], [0, 0.1, 1.05], [0, 0.85, 0.75], [0, 1.15, 0.3]], 0.03, 30, 6), pipeG);
    /* the drain horn: drinks pale gold wisps from below */
    const horn = grp(g, [0, -0.3, 0.68], [0.55, 0, 0]); add(horn, G.lathe([[0.06, 0.0], [0.09, 0.25], [0.18, 0.45], [0.38, 0.6], [0.42, 0.62]], 22), m('#c89c4a', { kind: 'metal', metal: 0.95, rough: 0.3, seed: 5, side: 1 }), [0, 0, 0], [PI, 0, 0]);
    add(horn, G.tor(0.4, 0.025, 6, 24), brass, [0, -0.61, 0], [PI / 2, 0, 0]); add(horn, G.cyl(0.36, 0.36, 0.01, 20), glowM('#2a1e08'), [0, -0.55, 0]);
    const wisps = []; for (let i = 0; i < 9; i++) { const w = grp(r); add(w, gcPetal(0.45, 0.12, { cup: 0.4, curl: 0.5, base: 0.3, seg: 8, sv: 4 }), ghost); add(w, G.sph(0.05, 8, 6), glowM('#fff2c0'), [0, 0.05, 0]); wisps.push(w); }
    halo(horn, [0, -0.62, 0], 0.9, '#ffd070', 0.45);
    /* pistons: two big stamps at the front corners */
    const pist = [-1, 1].map(sd => { const P = grp(g, [sd * 0.72, 0.95, 0.35]); add(P, G.cyl(0.12, 0.12, 0.22, 12), enD, [0, 0, 0], [0, 0, PI / 2]); add(P, G.sph(0.08, 8, 6), brass, [sd * 0.13, 0, 0]);
      const arm = grp(P, [sd * 0.08, 0, 0]); add(arm, G.cyl(0.1, 0.1, 0.65, 12), enamel, [0, -0.32, 0]); add(arm, G.tor(0.105, 0.02, 4, 14), brass, [0, -0.05, 0], [PI / 2, 0, 0]);
      const rod = grp(arm, [0, -0.62, 0]); add(rod, G.cyl(0.05, 0.05, 0.6, 10), m('#d8dce4', { metal: 0.95, rough: 0.15 }), [0, -0.25, 0]);
      add(rod, G.cyl(0.24, 0.26, 0.12, 16), iron, [0, -0.6, 0]); add(rod, G.cyl(0.18, 0.24, 0.05, 16), brass, [0, -0.52, 0]);
      for (let k = 0; k < 6; k++) { const b = k / 6 * TAU; add(rod, G.cone(0.03, 0.08, 4), iron, [Math.sin(b) * 0.2, -0.7, Math.cos(b) * 0.2], [PI, 0, 0]); }
      return { P, arm, rod, sd }; });
    /* six piston legs */
    const legs = [];
    [[0.62, 0.45], [-0.62, 0.45], [0.72, -0.05], [-0.72, -0.05], [0.58, -0.55], [-0.58, -0.55]].forEach(([x, z], i) => {
      const L = limb(g, [x, -0.5, z], 0.6, 0.72, 0.06, 0.05, enD, G.cyl(0.13, 0.17, 0.08, 10)); const sd = Math.sign(x);
      add(L.root, G.cyl(0.1, 0.1, 0.32, 10), enamel, [0, -0.26, 0]); add(L.root, G.sph(0.09, 8, 6), brass); add(L.knee, G.cyl(0.08, 0.06, 0.4, 10), enamel, [0, -0.2, 0]);
      add(L.knee, G.cyl(0.03, 0.03, 0.5, 6), m('#d8dce4', { metal: 0.95, rough: 0.15 }), [0, -0.5, 0]);
      L.root.rotation.z = sd * -0.9; L.knee.rotation.z = sd * 1.3; L.z0 = z; L.sd = sd; legs.push(L); });
    const steam = []; for (let i = 0; i < 6; i++) steam.push(add(g, G.sph(0.14, 10, 8), m('#f4f4f0', { op: 0.45, rough: 1 }), [0, 0, 0]));
    return { g, cage, lamp, lampH, tanks, pist, legs, wisps, glowPipe, steam, horn };
  },
  pose(s, an, p) {
    let y = 1.15, pitch = 0, yaw = 0, glow = 0.35, suck = 1;
    s.legs.forEach((L, i) => { L.root.rotation.x = 0; L.knee.rotation.x = 0; });
    s.pist.forEach(P => { P.arm.rotation.set(0.25, 0, 0); P.rod.position.y = -0.62; });
    if (an === 'stance') { y += wave(p, 2) * 0.025; s.pist.forEach((P, i) => P.rod.position.y = -0.62 + Math.max(0, wave(p, 1, i * 0.5)) * 0.12); s.tanks.forEach((t, i) => t.hd.position.y = 0.02 + wave(p, 1, i * 0.2) * 0.03); }
    if (an === 'run') { pitch = 0.1; y += Math.abs(wave(p, 3)) * 0.04;
      s.legs.forEach((L, i) => { const ph = (i % 2 === (i >> 1) % 2) ? 0 : 0.5; L.root.rotation.x = wave(p, 1, ph) * 0.5; L.knee.rotation.x = -Math.max(0, wave(p, 1, ph + 0.25)) * 0.5; });
      s.pist.forEach((P, i) => P.arm.rotation.x = 0.6 + wave(p, 1, i * 0.5) * 0.2); suck = 2; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      s.pist.forEach(P => { P.arm.rotation.x = 0.25 - 1.2 * up + 0.35 * hit; P.rod.position.y = -0.62 - hit * 0.45; }); pitch = -0.12 * up + 0.2 * hit; y += -0.12 * hit + 0.08 * up;
      s.legs.forEach((L, i) => { if (i < 2) { L.root.rotation.x = -0.4 * up + 0.2 * hit; } }); }
    if (an === 'cast') { glow = 0.35 + p * 1.2; y += p * 0.12; suck = 3; s.tanks.forEach((t, i) => t.hd.position.y = 0.02 + Math.sin(p * PI * 3 + i) * 0.05); s.pist.forEach((P, i) => P.rod.position.y = -0.62 + (i ? 1 : -1) * Math.sin(p * PI * 4) * 0.08 - 0.06); }
    s.g.position.y = y; s.g.rotation.set(pitch, yaw, 0);
    s.tanks.forEach(t => { t.hd.children.forEach(o => { if (o.material && o.material.isMeshBasicMaterial) o.scale.setScalar(1 + (glow - 0.35) * 0.6); }); });
    s.lamp.scale.setScalar(an === 'cast' ? 1 - p * 0.45 : 0.9 + wave(p, 2) * 0.05); s.lampH.material.opacity = an === 'cast' ? 0.5 - p * 0.35 : 0.5;
    s.wisps.forEach((w, i) => { const q = ((i / 9) + p * suck * (an === 'run' ? 0.5 : 1)) % 1, a = i * 2.1 + q * 3, rr = 0.9 * (1 - q) + 0.1;
      w.position.set(Math.cos(a) * rr, 0.05 + (1 - q) * 0.15 + q * 0.4, 1.25 + Math.sin(a) * rr * 0.5 - q * 0.2); w.rotation.set(-1.2 + q, a, q * 2); w.scale.setScalar(0.6 + (1 - q) * 0.8); });
    s.steam.forEach((o, i) => { const q = ((i / 6) + p * (an === 'cast' ? 1.5 : 0.6)) % 1, sd = i % 2 ? 1 : -1; o.visible = an !== 'run' || i < 3;
      o.position.set(sd * (0.35 + q * 0.4), 1.25 + q * 0.9, -0.3 - q * 0.2); o.scale.setScalar(0.4 + q * (an === 'cast' ? 2.2 : 1.3)); o.material.opacity = 0.5 * (1 - q); });
  }
};

/* ---------------- a26_whiteadmiral: the flagship's marine-champion. A towering knight in white enamel plate with a red cord, a crested admiral's helm with one pale slit, a sailcloth cape, a prow-shaped tower shield and a great anchor on a haft ---------------- */
DEF.a26_whiteadmiral = {
  h: 136, R: 2.6, cy: 1.45,
  build(r) {
    const plate = m('#f2f0ea', { kind: 'metal', metal: 0.5, rough: 0.28, seed: 461 }), plateD = m('#c4c2bc', { kind: 'metal', metal: 0.6, rough: 0.35, seed: 462 }), gold = M.gold(), iron = M.iron(),
      navy = m('#232a44', { kind: 'cloth', rough: 0.9, seed: 463, side: 1 }), red = m('#b81c26', { kind: 'cloth', rough: 0.65, seed: 464, side: 1 }), sail = m('#ebe6da', { kind: 'cloth', rough: 0.95, seed: 465, side: 1 }),
      plume = gcVC({ rough: 0.8 }), slit = glowM('#dff2ff'), black = glowM('#07070b'), wood = m('#4a3424', { kind: 'wood', seed: 466 });
    const s = biped(r, { hip: 1.28, shW: 0.6, shY: 0.98, ua: 0.5, fa: 0.48, th: 0.62, sh: 0.6, lean: 0.06, armOut: 0.24, legW: 0.27,
      pelvis: h => { add(h, G.cyl(0.36, 0.4, 0.32, 16), navy); add(h, G.tor(0.39, 0.045, 6, 24), red, [0, 0.12, 0], [PI / 2, 0, 0]);
        for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.42, f = grp(h, [Math.sin(a) * 0.4, -0.04, Math.cos(a) * 0.4], [0, a, 0]); add(f, G.box(0.26, 0.5, 0.04), plate, [0, -0.25, 0], [-0.16, 0, 0]); add(f, G.box(0.27, 0.03, 0.05), gold, [0, -0.49, 0.04], [-0.16, 0, 0]); }
        [-1, 1].forEach(sd => add(h, G.tube([[sd * 0.3, 0.12, 0.26], [sd * 0.36, -0.2, 0.3], [sd * 0.3, -0.55, 0.26]], 0.022, 10, 4), red)); [-1, 1].forEach(sd => add(h, G.cone(0.06, 0.14, 8), red, [sd * 0.3, -0.62, 0.26], [PI, 0, 0])); },
      torso: t => { add(t, G.lathe([[0.36, 0], [0.4, 0.3], [0.55, 0.7], [0.56, 0.92], [0.3, 1.08], [0.001, 1.1]], 24), plate, [0, 0, 0], [0, 0, 0], [1, 1, 0.78]);
        add(t, G.box(0.06, 0.8, 0.05), gold, [0, 0.55, 0.42], [-0.15, 0, 0]); for (let i = 0; i < 4; i++) add(t, G.box(0.5 - i * 0.04, 0.035, 0.03), gold, [0, 0.3 + i * 0.16, 0.38 + i * 0.012], [-0.15, 0, 0]);
        add(t, G.tube([[-0.45, 0.9, 0.22], [-0.1, 0.62, 0.46], [0.28, 0.3, 0.38], [0.4, 0.1, 0.2]], 0.03, 16, 5), red);
        for (let i = 0; i < 3; i++) add(t, G.cyl(0.04, 0.04, 0.012, 12), gold, [-0.28 + i * 0.07, 0.82 - i * 0.02, 0.36], [PI / 2 - 0.3, 0, 0]);
        add(t, G.lathe([[0.32, 0.95], [0.36, 1.08], [0.22, 1.2]], 20), plateD);
        const cape = grp(t, [0, 1.0, -0.3]); t.userData.cape = cape;
        add(cape, gcPetal(2.0, 0.7, { cup: 0.6, curl: -0.18, base: 0.5, sv: 8, wav: 0.25 }), sail, [0, 0, 0], [0.1, PI, PI]);
        [-1, 1].forEach(sd => add(cape, gcPetal(1.9, 0.04, { cup: 0, curl: -0.18, base: 0.5, sv: 2 }), red, [sd * 0.5, -0.02, -0.05], [0.1, PI, PI + sd * 0.06])); },
      neck: [0, 1.12, 0.03],
      head: h => { add(h, G.lathe([[0.001, 0.48], [0.14, 0.46], [0.22, 0.36], [0.24, 0.18], [0.23, 0.0], [0.2, -0.08]], 22), plate, [0, 0, 0]);
        add(h, G.box(0.36, 0.035, 0.04), black, [0, 0.2, 0.22]); add(h, G.box(0.3, 0.016, 0.02), slit, [0, 0.2, 0.235]); halo(h, [0, 0.2, 0.26], 0.5, '#cfe8ff', 0.45);
        add(h, G.box(0.03, 0.3, 0.04), gold, [0, 0.27, 0.22], [0.12, 0, 0]); add(h, G.tor(0.235, 0.02, 4, 24), gold, [0, 0.06, 0], [PI / 2, 0, 0]);
        /* the bicorne crest: a fan of white and red plumes running side to side */
        const cr = grp(h, [0, 0.44, -0.02]); h.userData.crest = cr; add(cr, G.ext([[-0.42, 0], [-0.3, 0.12], [0, 0.2], [0.3, 0.12], [0.42, 0], [0, 0.06]], 0.1, 0.02), plateD, [0, 0, 0]);
        add(cr, G.box(0.86, 0.03, 0.12), gold, [0, 0.01, 0]);
        for (let i = 0; i < 17; i++) { const f = i / 16 - 0.5, hh = 0.1 + 0.16 * Math.cos(f * PI); add(cr, G.box(0.045, hh, 0.07), red, [f * 0.74, 0.06 + hh / 2 + Math.cos(f * PI) * 0.1, 0], [0, 0, -f * 0.9]); }
        [-1, 1].forEach(sd => { add(cr, G.cone(0.05, 0.16, 6), gold, [sd * 0.46, 0.02, 0], [0, 0, -sd * PI / 2]); }); },
      arm: (a, sd) => { const pd = grp(a.sh, [sd * 0.05, 0.04, 0]); for (let i = 0; i < 3; i++) add(pd, G.sph(0.25 - i * 0.03, 16, 10, 0), i ? plateD : plate, [sd * i * 0.05, -i * 0.1, 0], [0, 0, sd * 0.2], [1.1, 0.55, 1.05]);
        add(pd, G.tor(0.24, 0.02, 4, 20), gold, [0, -0.02, 0], [PI / 2, 0, sd * 0.2], [1.1, 1.05, 1]);
        for (let i = 0; i < 6; i++) add(pd, G.cyl(0.012, 0.008, 0.16, 4), gold, [sd * (0.12 + i * 0.03), -0.2, 0.12 - i * 0.05], [0, 0, 0]);
        add(a.sh, G.cap(0.1, 0.32, 8), navy, [0, -0.25, 0]); add(a.el, G.cyl(0.12, 0.1, 0.42, 12), plate, [0, -0.22, 0]); add(a.el, G.tor(0.12, 0.018, 4, 16), gold, [0, -0.04, 0], [PI / 2, 0, 0]);
        add(a.hand, G.sph(0.1, 10, 8), plateD);
        if (sd > 0) { const W = grp(a.hand, [0, -0.03, 0]); a.hand.userData.w = W;
          add(W, G.cyl(0.035, 0.035, 2.2, 8), wood, [0, 0.5, 0]); add(W, G.sph(0.06, 8, 6), gold, [0, -0.62, 0]); for (let i = 0; i < 3; i++) add(W, G.tor(0.04, 0.012, 4, 10), gold, [0, -0.3 + i * 0.6, 0], [PI / 2, 0, 0]);
          const an = grp(W, [0, 1.6, 0]); add(an, G.cyl(0.07, 0.08, 0.5, 10), iron, [0, 0.1, 0]); add(an, G.tor(0.13, 0.04, 6, 16), iron, [0, 0.42, 0]);
          add(an, G.box(0.6, 0.06, 0.06), iron, [0, 0.25, 0]); [-1, 1].forEach(k => add(an, G.sph(0.05, 8, 6), iron, [k * 0.3, 0.25, 0]));
          add(an, G.tor(0.42, 0.07, 8, 28, PI), plateD, [0, -0.1, 0], [0, 0, PI]);
          [-1, 1].forEach(k => { add(an, G.ext([[0, 0], [0.16, 0.08], [0.24, 0.3], [0.06, 0.16]], 0.05, 0.01), plateD, [k * 0.4, -0.12, 0], [0, k < 0 ? PI : 0, 0]); add(an, G.cone(0.05, 0.16, 4), gold, [k * 0.58, 0.14, 0], [0, 0, -k * 0.6]); });
          add(an, G.cone(0.1, 0.3, 6), plateD, [0, -0.6, 0], [PI, 0, 0]); add(an, G.tor(0.2, 0.03, 6, 20, PI * 1.2), gold, [0, -0.15, 0.0], [0, 0, PI * 1.4]);
          chain(an, [[0.1, 0.42, 0], [0.3, 0.0, 0.1], [0.24, -0.4, 0.08]], 0.05, iron); }
        else { const Sh = grp(a.hand, [-0.06, -0.05, 0.2]); a.hand.userData.sh = Sh;
          add(Sh, G.ext([[0, 0.75], [0.28, 0.5], [0.34, 0.0], [0.22, -0.55], [0, -0.85], [-0.22, -0.55], [-0.34, 0.0], [-0.28, 0.5]], 0.08, 0.03), plate);
          add(Sh, G.box(0.04, 1.5, 0.1), gold, [0, -0.05, 0.03]); add(Sh, G.ext([[-0.16, -0.14], [0.16, -0.14], [0.1, 0.1], [-0.1, 0.1]], 0.06, 0.01), gold, [0, -0.2, 0.06]); add(Sh, G.tor(0.05, 0.015, 4, 10), gold, [0, -0.05, 0.08]);
          add(Sh, G.ext([[0, 0.75], [0.28, 0.5], [0.34, 0.0], [0.22, -0.55], [0, -0.85], [-0.22, -0.55], [-0.34, 0.0], [-0.28, 0.5]], 0.02, 0), red, [0, 0, -0.04], [0, 0, 0], [1.08, 1.06, 1]);
          add(Sh, G.cyl(0.11, 0.11, 0.04, 16), gold, [0, 0.25, 0.08], [PI / 2, 0, 0]); add(Sh, G.box(0.18, 0.025, 0.02), plateD, [0, 0.25, 0.11]); add(Sh, G.cone(0.04, 0.08, 4), plateD, [0, 0.18, 0.11], [0, 0, PI]); } },
      leg: (L, sd) => { add(L.root, G.cap(0.15, 0.4, 10), navy, [0, -0.3, 0]); add(L.root, G.box(0.3, 0.42, 0.3), plate, [0, -0.26, 0.04]); add(L.knee, G.sph(0.14, 12, 8), plate, [0, 0, 0.06], [0, 0, 0], [1, 1, 1.2]);
        add(L.knee, G.cyl(0.13, 0.11, 0.52, 12), plate, [0, -0.28, 0]); add(L.knee, G.tor(0.125, 0.015, 4, 16), gold, [0, -0.06, 0], [PI / 2, 0, 0]);
        add(L.foot, G.box(0.24, 0.12, 0.42), plateD, [0, -0.01, 0.07]); add(L.foot, G.box(0.25, 0.03, 0.08), gold, [0, 0.05, 0.25]); } });
    s.wpn = 'right'; s.rings = [0, 1].map(i => { const mt = new T.MeshBasicMaterial({ color: '#ffe8c8', transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
      const o = add(r, G.tor(1, 0.03, 6, 48), mt, [0, 0.06, 0.3], [PI / 2, 0, 0]); o.userData.mt = mt; return o; });
    return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w, Sh = A.hand.userData.sh, cape = s.torso.userData.cape, crest = s.head.userData.crest;
    const lev = () => -(B.sh.rotation.x + B.el.rotation.x); let capeX = 0.05 + wave(p) * 0.03;
    Sh.rotation.set(-(A.sh.rotation.x + A.el.rotation.x) + 0.05, 0.3, -A.sh.rotation.z);
    if (an === 'stance') { B.sh.rotation.set(0.05, 0, 0.3); B.el.rotation.x = -0.35; W.rotation.set(lev() + 0.1, 0, -0.3); A.sh.rotation.set(-0.45, 0, -0.18); A.el.rotation.x = -0.8; Sh.rotation.set(-(A.sh.rotation.x + A.el.rotation.x), 0.45, 0.18); }
    if (an === 'run') { capeX = 0.55 + wave(p, 2) * 0.08; W.rotation.set(lev() - 0.9, 0, 0); A.sh.rotation.x = -0.6; A.el.rotation.x = -0.7; Sh.rotation.set(-(A.sh.rotation.x + A.el.rotation.x), 0.45, 0.18); }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      B.sh.rotation.set(-2.9 * up - 1.2 * hit, 0, 0.2 - 0.1 * hit); B.el.rotation.x = -0.6 * up - 0.15; W.rotation.set(-0.25 - 0.9 * hit, 0, 0);
      A.sh.rotation.set(-0.5 + 0.3 * hit, 0, -0.25); A.el.rotation.x = -0.9; Sh.rotation.set(-(A.sh.rotation.x + A.el.rotation.x), 0.5, 0.2); capeX = 0.1 + up * 0.15 + hit * 0.3; }
    if (an === 'cast') { B.sh.rotation.set(-2.9 * Math.min(1, p * 1.6), 0, 0.15); B.el.rotation.x = -0.05; W.rotation.set(0, 0, 0); A.sh.rotation.set(-0.45, 0, -0.18 - p * 0.5); A.el.rotation.x = -0.6;
      Sh.rotation.set(-(A.sh.rotation.x + A.el.rotation.x), 0.45, 0.18); s.hip.position.y += Math.sin(p * PI) * 0.1; capeX = 0.2 + p * 0.3; }
    cape.rotation.x = capeX; crest.rotation.z = an === 'run' ? wave(p, 2) * 0.05 : 0;
    s.rings.forEach((o, i) => { const q = an === 'cast' ? Math.max(0, p * 1.3 - i * 0.25) : 0; o.visible = q > 0.05; o.scale.setScalar(0.3 + q * 1.6); o.userData.mt.opacity = 0.65 * (1 - Math.min(1, q) * 0.6); });
  }
};

/* ---------------- a26_ironclad: the white ironclad's boarding beast. A hulking knuckle-walker bolted into white riveted hull plates, an iron ram for a brow, grapple-hook claws, two smoking stacks and a spiked boarding ramp on its back ---------------- */
DEF.a26_ironclad = {
  h: 128, R: 2.7, cy: 1.2,
  build(r) {
    const hullP = m('#e6e4de', { kind: 'metal', metal: 0.55, rough: 0.35, seed: 471 }), rust = M.rust(), iron = M.iron(), dark = M.dark(), skin = m('#4a4e58', { kind: 'flesh', rough: 0.7, seed: 472 }),
      skinL = m('#6e6470', { kind: 'flesh', rough: 0.6, seed: 473 }), tusk = m('#e8dcc0', { rough: 0.4 }), eyeG = glowM('#ffa030'), soot = m('#2a2a2e', { op: 0.55, rough: 1 }), ember = glowM('#ff7020'),
      red = m('#a81c24', { kind: 'cloth', rough: 0.7, seed: 474 }), wood = m('#5a4430', { kind: 'wood', seed: 475 }), brass = M.brass();
    const rivets = (par, w, h, z, n = 5) => { for (let i = 0; i < n; i++) { add(par, G.sph(0.022, 5, 4), iron, [-w / 2 + 0.05 + i * (w - 0.1) / (n - 1), h / 2 - 0.04, z]); add(par, G.sph(0.022, 5, 4), iron, [-w / 2 + 0.05 + i * (w - 0.1) / (n - 1), -h / 2 + 0.04, z]); } };
    const body = grp(r, [0, 1.25, 0]);
    add(body, lump(G.sph(0.75, 26, 18), 0.06, 2.5, 476), skin, [0, 0.05, -0.1], [0, 0, 0], [1.2, 0.95, 1.25]);
    add(body, lump(G.sph(0.55, 20, 14), 0.05, 3, 477), skinL, [0, -0.25, 0.25], [0, 0, 0], [1.1, 0.8, 0.9]);
    /* hull plates bolted over the back and shoulders */
    const shell = grp(body, [0, 0.0, -0.1]); add(shell, new T.SphereGeometry(0.86, 30, 12, 0, TAU, 0, 1.05), hullP, [0, 0, 0], [0, 0, 0], [1.12, 1.0, 1.32]);
    add(shell, G.tor(0.75, 0.05, 6, 36), rust, [0, 0.42, 0], [PI / 2, 0, 0], [1.12, 1.32, 1]);
    for (let k = 0; k < 3; k++) { const ph = 0.35 + k * 0.3, rr = 0.86 * Math.sin(ph), yy = 0.86 * Math.cos(ph), n = 10 + k * 6; for (let i = 0; i < n; i++) { const a = i / n * TAU; add(shell, G.sph(0.026, 5, 4), iron, [Math.sin(a) * rr * 1.12, yy + 0.01, Math.cos(a) * rr * 1.32]); } }
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.4; add(shell, G.box(0.05 + (i % 3) * 0.02, 0.02, 0.3 + (i % 2) * 0.25), rust, [Math.sin(a) * 0.62, 0.62, Math.cos(a) * 0.75], [0, a, 0]); }
    /* stacks */
    const stacks = [-1, 1].map(sd => { const st = grp(body, [sd * 0.32, 0.72, -0.5], [-0.25, 0, sd * 0.15]); add(st, G.cyl(0.11, 0.13, 0.75, 12), hullP, [0, 0.35, 0]); add(st, G.cyl(0.13, 0.13, 0.1, 12), dark, [0, 0.74, 0]);
      add(st, G.tor(0.12, 0.02, 4, 14), red, [0, 0.55, 0], [PI / 2, 0, 0]); add(st, G.cyl(0.09, 0.09, 0.01, 10), ember, [0, 0.8, 0]); return st; });
    const smoke = []; for (let i = 0; i < 10; i++) smoke.push(add(body, lump(G.ico(0.14, 1), 0.04, 5, 480 + i), soot.clone()));
    /* boarding ramp folded on the back, spiked */
    const ramp = grp(body, [0, 0.86, 0.05], [-0.1, 0, 0]); add(ramp, G.box(0.42, 0.05, 1.1), wood, [0, 0.05, 0]); for (let i = 0; i < 6; i++) add(ramp, G.box(0.44, 0.02, 0.03), iron, [0, 0.085, -0.45 + i * 0.18]);
    for (let i = 0; i < 4; i++) add(ramp, G.cone(0.04, 0.22, 5), iron, [(i % 2 ? 1 : -1) * 0.14, 0.18, 0.5 - i * 0.05], [0.3, 0, 0]);
    add(ramp, G.box(0.42, 0.05, 0.25), iron, [0, 0.06, 0.62], [0.5, 0, 0]); chain(ramp, [[-0.2, 0.08, 0.4], [-0.3, 0.3, 0.1], [-0.2, 0.08, -0.3]], 0.05, iron);
    /* head: low, a ram-prow brow, tusks, four ember eyes */
    const head = grp(body, [0, 0.0, 1.18]); head.scale.setScalar(1.65); const jaw = grp(head, [0, -0.08, -0.05]);
    add(head, lump(G.sph(0.34, 18, 12), 0.03, 4, 478), skin, [0, 0, 0.05], [0, 0, 0], [1.1, 0.8, 1]);
    add(head, G.ext([[0, 0.5], [0.34, 0.2], [0.38, -0.08], [0, 0.02], [-0.38, -0.08], [-0.34, 0.2]], 0.1, 0.02), hullP, [0, 0.2, 0.08], [PI / 2 - 0.55, 0, 0]);
    add(head, G.cone(0.08, 0.45, 8), iron, [0, 0.12, 0.62], [PI / 2 - 0.15, 0, 0]); add(head, G.tor(0.1, 0.025, 6, 14), brass, [0, 0.11, 0.42], [-0.15, 0, 0]);
    [[0.15, 0.02], [0.24, -0.02]].forEach(([x, y]) => [-1, 1].forEach(sd => { add(head, G.sph(0.05, 8, 6), eyeG, [sd * x, y + 0.04, 0.33]); }));
    halo(head, [0, 0.04, 0.4], 0.8, '#ff9030', 0.55);
    add(jaw, lump(G.sph(0.3, 16, 10), 0.03, 4, 479), skinL, [0, -0.05, 0.12], [0, 0, 0], [1.1, 0.5, 1]);
    [-1, 1].forEach(sd => { gcHorn(jaw, [[sd * 0.22, -0.02, 0.28], [sd * 0.3, 0.12, 0.42], [sd * 0.26, 0.3, 0.44]], 0.05, tusk, 0.15, 10); });
    for (let i = 0; i < 6; i++) add(jaw, G.cone(0.025, 0.08, 4), tusk, [(i - 2.5) * 0.06, 0.05, 0.36]);
    add(head, G.tor(0.36, 0.05, 6, 22), iron, [0, -0.05, -0.18], [PI / 2 - 0.2, 0, 0]); chain(head, [[0.3, -0.05, -0.18], [0.45, -0.4, -0.3], [0.42, -0.75, -0.25]], 0.07, rust);
    /* arms: huge, knuckle-walking, grapple claws */
    const arms = [-1, 1].map(sd => { const L = limb(body, [sd * 0.72, 0.25, 0.42], 0.75, 0.8, 0.2, 0.18, skin, null);
      add(L.root, new T.SphereGeometry(0.34, 18, 10, 0, TAU, 0, 1.4), hullP, [0, 0.02, 0], [0, 0, sd * 0.3], [1, 0.9, 1]); add(L.root, G.tor(0.3, 0.03, 6, 20), rust, [sd * 0.02, -0.04, 0], [PI / 2, 0, sd * 0.3]);
      for (let i = 0; i < 4; i++) add(L.root, G.sph(0.025, 5, 4), iron, [sd * 0.21, -0.1 - i * 0.12, 0.1]);
      add(L.knee, G.cyl(0.24, 0.26, 0.4, 14), hullP, [0, -0.45, 0]); add(L.knee, G.tor(0.25, 0.03, 6, 18), rust, [0, -0.25, 0], [PI / 2, 0, 0]); add(L.knee, G.tor(0.26, 0.03, 6, 18), rust, [0, -0.65, 0], [PI / 2, 0, 0]);
      const fist = grp(L.foot); add(fist, lump(G.sph(0.2, 12, 10), 0.02, 4, 490 + sd), skinL, [0, 0, 0.05], [0, 0, 0], [1.1, 0.8, 1.2]);
      for (let i = 0; i < 3; i++) gcHorn(fist, [[(i - 1) * 0.11, 0, 0.12], [(i - 1) * 0.14, -0.05, 0.38], [(i - 1) * 0.12, -0.26, 0.45], [(i - 1) * 0.1, -0.33, 0.3]], 0.05, iron, 0.12, 14);
      L.sd = sd; L.fist = fist; return L; });
    const legs = [-1, 1].map(sd => { const L = limb(body, [sd * 0.5, -0.35, -0.6], 0.5, 0.5, 0.2, 0.16, skin, G.box(0.32, 0.12, 0.42)); add(L.root, new T.SphereGeometry(0.26, 14, 8, 0, TAU, 0, 1.4), hullP, [0, -0.02, 0]); add(L.knee, G.cyl(0.18, 0.2, 0.3, 10), hullP, [0, -0.25, 0]); L.sd = sd; return L; });
    return { body, head, jaw, arms, legs, smoke, stacks, ramp };
  },
  pose(s, an, p) {
    let y = 1.25, pitch = 0.15, jaw = 0.1, roll = 0;
    s.arms.forEach(L => { L.root.rotation.set(0.25, 0, -L.sd * 0.12); L.knee.rotation.set(-0.55, 0, 0); L.fist.rotation.set(0.3, 0, 0); });
    s.legs.forEach(L => { L.root.rotation.set(-0.35, 0, 0); L.knee.rotation.set(0.75, 0, 0); });
    if (an === 'stance') { y += wave(p) * 0.04; pitch += wave(p) * 0.03; jaw = 0.15 + wave(p, 2) * 0.06; s.head.rotation.y = wave(p, 1, 0.2) * 0.15; }
    if (an === 'run') { pitch = 0.32 + wave(p, 2) * 0.06; y += Math.abs(wave(p, 2)) * 0.12 - 0.08;
      s.arms.forEach((L, i) => { const w = wave(p, 1, i * 0.12); L.root.rotation.x = 0.1 + w * 0.8; L.knee.rotation.x = -0.4 - Math.max(0, -w) * 0.6; });
      s.legs.forEach((L, i) => { const w = wave(p, 1, 0.5 + i * 0.12); L.root.rotation.x = -0.35 + w * 0.6; L.knee.rotation.x = 0.75 + Math.max(0, w) * 0.4; }); jaw = 0.25; s.head.rotation.y = 0; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      pitch = 0.12 - 0.55 * up + 0.4 * hit; y += 0.35 * up - 0.12 * hit;
      s.arms.forEach(L => { L.root.rotation.x = 0.25 - 2.3 * up - 0.4 * hit; L.knee.rotation.x = -0.55 - 0.6 * up + 0.3 * hit; L.root.rotation.z = -L.sd * (0.12 + 0.3 * up); L.fist.rotation.x = 0.3 + 0.6 * hit; });
      s.legs.forEach(L => { L.root.rotation.x = -0.35 + 0.6 * up; L.knee.rotation.x = 0.75 - 0.3 * up; }); jaw = 0.2 + 0.5 * up; s.head.rotation.y = 0; }
    if (an === 'cast') { pitch = 0.05 - p * 0.25; y += p * 0.12; jaw = 0.2 + p * 0.65; roll = Math.sin(p * PI * 4) * 0.03 * p;
      s.arms.forEach(L => { L.root.rotation.z = -L.sd * (0.12 + p * 0.6); L.root.rotation.x = 0.25 - p * 0.5; }); s.head.rotation.y = 0; }
    s.body.position.y = y; s.body.rotation.set(pitch, 0, roll); s.jaw.rotation.x = jaw; s.head.rotation.x = -pitch * 0.6;
    const blow = an === 'cast' ? 1 + p * 1.5 : an === 'run' ? 1.3 : 1;
    s.smoke.forEach((o, i) => { const q = ((i / 10) + p * (an === 'run' ? 2 : 1)) % 1, sd = i % 2 ? 1 : -1;
      o.position.set(sd * (0.36 + q * 0.2), 1.4 + q * 0.9 * blow, -0.65 - q * (an === 'run' ? 1.2 : 0.4)); o.scale.setScalar((0.5 + q * 1.4) * (an === 'cast' ? 1.2 : 1)); o.material.opacity = 0.6 * (1 - q); });
  }
};

/* ---------------- a27_colossus: a tide colossus. A giant of see-through seawater rising from its own breaking wave; drowned wreckage inside it (planks, a ship's wheel, barrels); a broken mast across its shoulders; one arm ends in a ship's bow, the other drags an anchor ---------------- */
DEF.a27_colossus = {
  h: 140, R: 3.35, cy: 1.95, env: 0.4,
  build(r) {
    const water = m('#062c42', { op: 0.76, rough: 0.12, metal: 0.15, glow: '#022030', gi: 0.5, side: 1 }); water.depthWrite = true;
    const deep = m('#0a2c44', { op: 0.8, rough: 0.1, metal: 0.2, glow: '#03141e', gi: 0.6 }), foam = m('#f2fbff', { rough: 0.7, glow: '#b8e4f0', gi: 0.45 }),
      wood = m('#6a4a2e', { kind: 'wood', rough: 0.85, seed: 501 }), woodD = m('#3e2c1e', { kind: 'wood', rough: 0.9, seed: 502 }), white = m('#d8d4c8', { kind: 'wood', rough: 0.8, seed: 503 }),
      iron = M.iron(), rust = M.rust(), brass = M.brass(), rope = m('#a88a5a', { kind: 'cloth', rough: 1, seed: 504 }), rag = m('#cfc6b0', { kind: 'cloth', rough: 1, seed: 505, side: 1 }),
      kelp = m('#2e6a3a', { rough: 0.7, side: 1 }), eyeG = glowM('#d8fbff');
    const body = grp(r, [0, 0, 0]);
    /* the wave it stands in */
    const base = grp(body); add(base, lump(G.lathe([[0.98, -0.05], [0.92, 0.12], [0.7, 0.36], [0.55, 0.7], [0.6, 1.05], [0.001, 1.15]], 30), 0.12, 2.2, 506), water);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + Math.sin(i * 7) * 0.2, rr = 0.85 + Math.sin(i * 3.1) * 0.08; add(base, lump(G.ico(0.1 + (i * 37 % 5) * 0.025, 1), 0.04, 5, 507 + i), foam, [Math.sin(a) * rr, 0.06 + (i % 3) * 0.05, Math.cos(a) * rr], [i, i * 2, 0], [1.4, 0.6, 1]); }
    const crests = []; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3, c = grp(base, [Math.sin(a) * 0.95, 0.15, Math.cos(a) * 0.95], [0, a, 0]);
      add(c, G.tube([[0, 0, -0.1], [0, 0.25, 0.0], [0, 0.32, 0.2], [0, 0.2, 0.3]], 0.07, 12, 6, f => 1 - f * 0.7), foam); crests.push(c); }
    /* torso */
    const tor = grp(body, [0, 1.55, 0]);
    add(tor, G.box(0.9, 0.06, 0.12), wood, [0.05, 0.25, 0.05], [0.3, 0.5, 0.4]); add(tor, G.box(0.75, 0.05, 0.12), woodD, [-0.1, -0.05, 0.1], [-0.2, -0.3, -0.6]); add(tor, G.box(0.6, 0.05, 0.1), white, [0.1, -0.35, -0.05], [0.1, 0.9, 0.2]);
    add(tor, G.cyl(0.14, 0.14, 0.34, 12), woodD, [-0.28, 0.32, -0.1], [0.4, 0, 0.9]); for (let i = 0; i < 2; i++) add(tor, G.tor(0.145, 0.015, 4, 14), iron, [-0.28 + (i - 0.5) * 0.18, 0.32 + (i - 0.5) * 0.2, -0.1], [0.4 + PI / 2, 0, 0.9 + PI / 2]);
    const wheel = grp(tor, [0.12, 0.15, 0.38], [0.2, 0.25, 0.3]); add(wheel, G.tor(0.26, 0.03, 6, 24), wood); add(wheel, G.cyl(0.06, 0.06, 0.08, 10), brass, [0, 0, 0], [PI / 2, 0, 0]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; add(wheel, G.cyl(0.015, 0.02, 0.66, 5), wood, [Math.cos(a) * 0.18, Math.sin(a) * 0.18, 0], [0, 0, a - PI / 2]); }
    add(tor, lump(G.sph(0.72, 30, 20), 0.14, 3.2, 508), water, [0, 0.12, 0], [0, 0, 0], [1.38, 1.0, 0.95]);
    for (let i = 0; i < 8; i++) { const a = (i - 3.5) * 0.4; add(tor, G.tube([[Math.sin(a) * 0.9, 0.55 + Math.cos(a * 2) * 0.05, Math.cos(a) * 0.45], [Math.sin(a) * 0.98, 0.35, Math.cos(a) * 0.55], [Math.sin(a) * 0.95, 0.12 - (i % 3) * 0.08, Math.cos(a) * 0.6]], 0.025, 8, 4, f => 1 - f * 0.8), foam); }
    add(tor, lump(G.sph(0.5, 18, 12), 0.08, 2, 509), deep, [0, -0.1, -0.15], [0, 0, 0], [1.2, 1, 0.8]);
    /* a broken mast across the shoulders, a torn sail rag, rope */
    const mast = grp(tor, [0, 0.62, -0.1], [0, 0, 0.18]); add(mast, G.cyl(0.08, 0.1, 2.6, 10), wood, [0.1, 0, 0], [0, 0, PI / 2]);
    add(mast, G.cone(0.1, 0.3, 6), wood, [1.48, 0, 0], [0, 0, -PI / 2]); add(mast, G.tor(0.1, 0.02, 4, 12), iron, [0.8, 0, 0], [0, PI / 2, 0]);
    add(mast, gcPetal(1.0, 0.36, { cup: 0.1, curl: -0.2, base: 0.0, tip: 0.6, wav: 0.6 }), rag, [-0.95, 0, -0.05], [0, 0, PI + 0.2]);
    add(mast, G.tube([[1.1, 0, 0], [0.9, -0.6, 0.2], [0.3, -0.9, 0.35], [-0.3, -0.5, 0.4]], 0.02, 16, 4), rope);
    /* head: a hollow of darker water with two deep lights, a crown of splintered planks */
    const head = grp(tor, [0, 0.82, 0.3]); head.scale.setScalar(1.2); add(head, lump(G.sph(0.32, 18, 12), 0.05, 3, 510), water, [0, 0, 0], [0, 0, 0], [1, 1.1, 0.95]);
    add(head, G.sph(0.2, 12, 10), deep, [0, -0.02, 0.06]); [-1, 1].forEach(sd => { add(head, G.sph(0.06, 10, 8), eyeG, [sd * 0.11, 0.04, 0.24]); halo(head, [sd * 0.11, 0.04, 0.28], 0.45, '#a8f0ff', 0.6); });
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.35; add(head, G.box(0.06, 0.32 + (i % 3) * 0.12, 0.03), i % 2 ? woodD : white, [Math.sin(a) * 0.24, 0.3, Math.cos(a) * 0.1 - 0.05], [0.1, a, a * 0.5]); }
    for (let i = 0; i < 5; i++) add(head, gcPetal(0.45 + i * 0.08, 0.05, { cup: 0.1, curl: -0.3, seg: 8, sv: 2 }), kelp, [(i - 2) * 0.1, 0.1, -0.2], [PI - 0.3, 0, (i - 2) * 0.2]);
    /* arms of water. Right: ends in a ship's bow. Left: a fist clutching an anchor chain */
    const arm = (sd) => { const sh = grp(tor, [sd * 0.98, 0.5, 0]); add(sh, lump(G.sph(0.36, 16, 12), 0.1, 3.5, 511 + sd), water, [sd * -0.05, 0.02, 0], [0, 0, 0], [1.1, 0.9, 1]);
      add(sh, lump(G.cap(0.24, 0.75, 12), 0.09, 3.5, 513 + sd), water, [0, -0.45, 0]); const el = grp(sh, [0, -0.85, 0]);
      add(el, lump(G.cap(0.27, 0.62, 12), 0.1, 3.5, 517 + sd), water, [0, -0.38, 0]); const hand = grp(el, [0, -0.78, 0]); return { sh, el, hand, sd }; };
    const R_ = arm(1), L_ = arm(-1);
    const bow = grp(R_.hand, [0, -0.1, 0]); add(bow, lump(G.sph(0.3, 14, 10), 0.05, 3, 520), water);
    add(bow, G.ext([[0, 0.0], [0.28, 0.35], [0.3, 0.9], [-0.3, 0.9], [-0.28, 0.35]], 0.5, 0.03), white, [0, -0.7, 0.0], [PI, 0, 0]);
    add(bow, G.box(0.06, 0.95, 0.56), m('#b01c26', { rough: 0.6 }), [0, -0.68, 0], [0, 0, 0], [1, 1, 1]); add(bow, G.box(0.66, 0.04, 0.54), M.gold(), [0, -0.3, 0]); bow.scale.setScalar(1.25);
    for (let i = 0; i < 4; i++) add(bow, G.box(0.62 - i * 0.12, 0.02, 0.52), wood, [0, -0.15 - i * 0.18, 0]);
    add(bow, G.cone(0.05, 0.4, 6), iron, [0, -1.2, 0.0], [PI, 0, 0]); add(bow, G.tor(0.08, 0.02, 4, 12), brass, [0, -0.92, 0], [PI / 2, 0, 0]);
    const fist = grp(L_.hand, [0, -0.05, 0]); add(fist, lump(G.sph(0.32, 14, 10), 0.06, 3, 521), water); add(fist, G.box(0.4, 0.04, 0.08), woodD, [0, 0, 0.1], [0.4, 0.5, 0.2]);
    const anc = grp(fist, [0, -0.2, 0.1]); chain(anc, [[0, 0, 0], [0.05, -0.35, 0.1], [0, -0.7, 0.05]], 0.08, rust);
    const ah = grp(anc, [0, -0.78, 0.05]); add(ah, G.cyl(0.05, 0.05, 0.6, 8), rust, [0, -0.25, 0]); add(ah, G.box(0.45, 0.05, 0.05), rust, [0, -0.06, 0]);
    add(ah, G.tor(0.3, 0.05, 6, 20, PI), rust, [0, -0.3, 0], [0, 0, PI]); [-1, 1].forEach(k => add(ah, G.cone(0.07, 0.18, 4), rust, [k * 0.31, -0.24, 0], [0, 0, -k * 0.5]));
    /* drops and spouts */
    const drops = []; for (let i = 0; i < 16; i++) drops.push(add(r, G.sph(0.04 + (i % 4) * 0.015, 6, 5), i % 3 ? foam : water));
    const spouts = []; for (let i = 0; i < 4; i++) { const sp = grp(r); add(sp, lump(G.cone(0.22, 1.4, 12, 1), 0.05, 3, 530 + i), water, [0, 0.7, 0], [PI, 0, 0]); add(sp, lump(G.ico(0.22, 1), 0.06, 4, 540 + i), foam, [0, 1.42, 0]); spouts.push(sp); }
    gcRim(r, mt => mt === water || mt === deep, gcRimM('#58dcff', 2.2, 0.9));
    return { body, base, crests, tor, head, arms: [L_, R_], bow, anc, drops, spouts };
  },
  pose(s, an, p) {
    let lean = 0, y = 0, twist = 0; const [L, R] = s.arms;
    L.sh.rotation.set(0, 0, -0.35); L.el.rotation.set(-0.35, 0, 0); R.sh.rotation.set(-0.2, 0, 0.35); R.el.rotation.set(-0.95, 0, 0); s.anc.rotation.set(0, 0, 0);
    s.base.scale.set(1, 1, 1); s.base.rotation.set(0, 0, 0); s.head.rotation.set(0, 0, 0);
    if (an === 'stance') { y = wave(p) * 0.05; lean = wave(p, 1, 0.25) * 0.04; L.sh.rotation.x = wave(p) * 0.08; R.sh.rotation.x = -0.2 - wave(p) * 0.08; s.anc.rotation.x = wave(p, 1, 0.3) * 0.15; s.base.scale.set(1 + wave(p, 2) * 0.03, 1 - wave(p, 2) * 0.04, 1 + wave(p, 2) * 0.03); }
    if (an === 'run') { lean = 0.3; y = Math.abs(wave(p, 2)) * 0.06; s.base.rotation.x = 0.25; s.base.scale.set(1.05, 0.9, 1.2 + wave(p, 2) * 0.05);
      L.sh.rotation.x = -wave(p) * 0.5 + 0.2; R.sh.rotation.x = wave(p) * 0.4 - 0.1; L.el.rotation.x = -0.6; R.el.rotation.x = -1.0; s.anc.rotation.x = 0.9; twist = wave(p) * 0.12; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      R.sh.rotation.set(-3.0 * up - 1.25 * hit, 0, 0.35 - 0.2 * up); R.el.rotation.x = -0.6 * up - 0.1; lean = -0.12 * up + 0.38 * hit; twist = 0.25 * up - 0.35 * hit; y = 0.1 * up - 0.12 * hit;
      L.sh.rotation.set(-0.5 * up + 0.4 * hit, 0, -0.5); s.anc.rotation.x = -0.6 * up + 0.8 * hit; s.base.scale.set(1 + hit * 0.15, 1 - hit * 0.15, 1 + hit * 0.2); }
    if (an === 'cast') { L.sh.rotation.set(-0.6 * p, 0, -0.35 - 1.6 * p); R.sh.rotation.set(-0.6 * p, 0, 0.35 + 1.6 * p); L.el.rotation.x = R.el.rotation.x = -0.3 - 0.4 * p; lean = -0.15 * p; y = 0.15 * p; s.head.rotation.x = -0.35 * p; s.anc.rotation.z = p * 0.8; }
    s.tor.position.y = 1.55 + y; s.tor.rotation.set(lean, twist, 0);
    s.crests.forEach((c, i) => { c.rotation.x = (an === 'run' ? 0.6 : 0) + wave(p, an === 'run' ? 2 : 1, i * 0.14) * 0.25; c.scale.setScalar(an === 'swing' && p > 0.6 ? 1.4 : 1); });
    s.drops.forEach((d, i) => { const q = ((i / 16) + p * (an === 'run' ? 2 : 1)) % 1, a = i * 2.39; d.visible = an === 'cast' || an === 'swing' ? i < 10 : i < 5;
      const rr = an === 'swing' ? 0.8 + q * 1.2 : 1.0 + q * 0.3; d.position.set(Math.cos(a) * rr, an === 'cast' ? 0.3 + q * 2.4 : 0.15 + Math.sin(q * PI) * (an === 'run' ? 0.7 : 0.5), Math.sin(a) * rr - (an === 'run' ? q * 1.2 : 0) + (an === 'swing' ? 0.6 : 0)); });
    s.spouts.forEach((sp, i) => { const a = i / 4 * TAU + 0.8, q = an === 'cast' ? Math.max(0, Math.min(1, p * 1.6 - i * 0.12)) : 0; sp.visible = q > 0.02; sp.position.set(Math.cos(a) * 1.5, 0, Math.sin(a) * 1.0 + 0.2); sp.scale.set(0.6 + q * 0.4, q, 0.6 + q * 0.4); });
  }
};

/* ---------------- a27_petal: a petal guard of the Flower. A tall knight whose armour is petals of living light (white at the heart, rose and gold at the edges), a closed bud for a helm, a halo of open petals at its back, a thorn-blade and a leaf shield ---------------- */
DEF.a27_petal = {
  h: 138, R: 2.55, cy: 1.45, env: 0.45,
  build(r) {
    const pet = gcVC({ glow: '#ff4a8a', gi: 0.12, rough: 0.55 }), pet2 = gcVC({ glow: '#ff9a30', gi: 0.12, rough: 0.55 }), leafM = gcVC({ glow: '#3a7a20', gi: 0.25, rough: 0.5 }),
      core = glowM('#fff1dc'), stem = m('#8ab84a', { rough: 0.4, metal: 0.2, glow: '#3a6a18', gi: 0.4 }), gold = m('#ffd37a', { metal: 0.8, rough: 0.25, glow: '#c88a20', gi: 0.5 }),
      blade = m('#fff4d8', { rough: 0.2, glow: '#ffd890', gi: 1.4 }), dark = m('#2a1830', { rough: 0.5 });
    const P = (L, W, o = {}) => gcPetal(L, W, Object.assign({ cA: '#ffc8dc', cB: '#a80c52', cE: '#ff9a10', cp: 0.6 }, o));
    const s = biped(r, { hip: 1.3, shW: 0.42, shY: 0.86, ua: 0.46, fa: 0.44, th: 0.64, sh: 0.62, lean: 0.02, armOut: 0.2, legW: 0.17,
      pelvis: h => { add(h, G.cyl(0.18, 0.22, 0.2, 14), stem); add(h, G.tor(0.21, 0.03, 6, 20), gold, [0, 0.08, 0], [PI / 2, 0, 0]);
        const sk = grp(h); h.userData.skirt = sk;
        for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const a = (i + k * 0.5) / 9 * TAU; add(sk, P(0.78 - k * 0.18, 0.2, { cup: 0.4, curl: 0.12, cB: k ? '#ffc040' : '#e8407a' }), k ? pet2 : pet, [Math.sin(a) * 0.2, 0.02 - k * 0.02, Math.cos(a) * 0.2], [PI - 0.35 - k * 0.12, a, 0]); } },
      torso: t => { add(t, G.cap(0.17, 0.4, 12), core, [0, 0.42, 0]);
        for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.42; add(t, P(0.62, 0.2, { cup: 0.5, curl: -0.05 }), pet, [Math.sin(a) * 0.17, 0.08, Math.cos(a) * 0.17], [-0.18, a, 0]); }
        for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.5; add(t, P(0.45, 0.17, { cup: 0.45, curl: -0.1, cB: '#ffe0a0' }), pet2, [Math.sin(a) * 0.15, 0.5, Math.cos(a) * 0.15], [-0.35, a, 0]); }
        add(t, G.tor(0.15, 0.025, 6, 18), gold, [0, 0.8, 0], [PI / 2, 0, 0]);
        const cor = grp(t, [0, 0.95, -0.22]); t.userData.cor = cor;
        for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) { const a = (i + k * 0.5) / 12 * TAU; add(cor, P(0.75 - k * 0.22, 0.2 - k * 0.04, { cup: 0.25, curl: -0.1, cB: k ? '#ffc040' : '#e0306e' }), k ? pet2 : pet, [0, 0, -k * 0.02], [0, 0, a]); }
        add(cor, G.tor(0.2, 0.02, 6, 28), gold); halo(cor, [0, 0, -0.05], 1.6, '#ff8ab8', 0.22); },
      neck: [0, 0.95, 0.03],
      head: h => { add(h, G.sph(0.13, 14, 10), core, [0, 0.16, 0]); halo(h, [0, 0.16, 0.1], 0.5, '#fff0d0', 0.4);
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.26; add(h, P(0.44, 0.16, { cup: 0.55, curl: -0.25, base: 0.12 }), pet, [Math.sin(a) * 0.1, -0.02, Math.cos(a) * 0.1], [0.42, a, 0]); }
        add(h, G.cyl(0.08, 0.1, 0.06, 12), stem, [0, -0.02, 0]); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; add(h, P(0.18, 0.07, { cA: '#4a8a28', cB: '#a8d860', cE: '#d8f0a0', cup: 0.3 }), leafM, [Math.sin(a) * 0.09, -0.04, Math.cos(a) * 0.09], [PI - 0.6, a, 0]); } },
      arm: (a, sd) => { for (let i = 0; i < 3; i++) add(a.sh, P(0.36 - i * 0.05, 0.15, { cup: 0.5, curl: 0.1 }), pet, [sd * 0.02, 0.06 - i * 0.07, 0], [PI - 0.4, 0, -sd * (0.6 + i * 0.25)]);
        add(a.sh, G.cyl(0.05, 0.045, 0.42, 8), stem, [0, -0.22, 0]); add(a.el, G.cyl(0.045, 0.04, 0.4, 8), stem, [0, -0.2, 0]);
        add(a.el, P(0.42, 0.13, { cA: '#5a9a30', cB: '#c8e880', cE: '#f0ffd0', cup: 0.6, curl: 0.05 }), leafM, [0, -0.02, 0.02], [PI, 0, 0]); add(a.hand, G.sph(0.06, 10, 8), core);
        if (sd > 0) { const W = grp(a.hand, [0, -0.02, 0]); a.hand.userData.w = W;
          add(W, G.cyl(0.025, 0.03, 0.3, 8), stem, [0, 0, 0]); [-1, 1].forEach(k => add(W, P(0.2, 0.08, { cA: '#5a9a30', cB: '#c8e880', cE: '#f0ffd0', cup: 0.4 }), leafM, [0, 0.14, 0], [0, 0, k * 1.2]));
          add(W, G.ext([[0, 0], [0.06, 0.12], [0.07, 0.7], [0.04, 1.25], [0, 1.45], [-0.03, 1.2], [-0.06, 0.7], [-0.05, 0.12]], 0.03, 0.01), blade, [0, 0.16, 0]);
          for (let i = 0; i < 5; i++) add(W, G.cone(0.02, 0.09, 4), stem, [(i % 2 ? 1 : -1) * 0.065, 0.35 + i * 0.18, 0], [0, 0, (i % 2 ? -1 : 1) * 1.1]);
          halo(W, [0, 0.9, 0], 0.9, '#ffe8b0', 0.4); }
        else { const Sh = grp(a.el, [-0.12, -0.28, 0.14], [0, -0.5, 0]); a.hand.userData.sh = Sh;
          add(Sh, gcPetal(1.0, 0.36, { cA: '#2e6a1c', cB: '#8ac84a', cE: '#d8f0a0', cup: 0.35, curl: 0.12, base: 0.1, sv: 8, seg: 12 }), leafM, [0, -0.5, 0], [0, 0, 0]);
          add(Sh, G.tube([[0, -0.5, 0.01], [0, 0, 0.04], [0, 0.45, 0.06]], 0.012, 12, 4), gold); for (let i = 0; i < 4; i++) [-1, 1].forEach(k => add(Sh, G.tube([[0, -0.3 + i * 0.2, 0.02], [k * 0.15, -0.2 + i * 0.2, 0.03], [k * 0.26, -0.1 + i * 0.18, 0.02]], 0.007, 6, 3), gold)); } },
      leg: (L, sd) => { add(L.root, G.cyl(0.08, 0.06, 0.6, 10), stem, [0, -0.3, 0]); add(L.knee, P(0.3, 0.12, { cup: 0.5, curl: 0.1 }), pet, [0, 0.06, 0.06], [-0.1, 0, 0]);
        add(L.knee, G.lathe([[0.06, 0], [0.075, -0.3], [0.05, -0.58]], 10), stem); add(L.foot, P(0.3, 0.1, { cup: 0.5, curl: -0.1, cB: '#ffe0a0' }), pet2, [0, -0.02, -0.05], [PI / 2 + 0.1, 0, 0]);
        add(L.foot, G.sph(0.06, 8, 6), stem, [0, 0, 0.02]); } });
    s.wpn = 'right';
    s.motes = []; for (let i = 0; i < 12; i++) s.motes.push(add(r, P(0.18, 0.07, { cup: 0.3, curl: 0.3 }), i % 2 ? pet : pet2));
    return s;
  },
  pose(s, an, p, k0) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w, cor = s.torso.userData.cor, sk = s.hip.userData.skirt;
    const lev = () => -(B.sh.rotation.x + B.el.rotation.x); let open = 1, spin = 0;
    if (an === 'stance') { const tr = Math.sin(p * TAU * 6) * 0.012; s.hip.position.x = tr; s.head.rotation.set(0.22, wave(p) * 0.2, 0); s.torso.rotation.x += 0.08;
      A.sh.rotation.set(-0.9, 0, -0.25); A.el.rotation.x = -0.9; B.sh.rotation.set(-0.15, 0, 0.3); B.el.rotation.x = -0.6; W.rotation.set(lev() - 1.0, 0, -0.35); open = 0.9 + wave(p) * 0.08; }
    else s.hip.position.x = 0;
    if (an === 'run') { W.rotation.set(lev() - 0.4, 0, 0); A.sh.rotation.x = -0.8; A.el.rotation.x = -0.8; sk.rotation.x = 0.3; open = 0.8; } else sk.rotation.x = 0;
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0;
      B.sh.rotation.set(-2.6 * up - 0.9 * hit, 0, 0.3 + 0.6 * up - 0.5 * hit); B.el.rotation.x = -0.9 * up - 0.1; W.rotation.set(-0.3 - 0.6 * hit, 0, 0.2 * up - 0.4 * hit);
      A.sh.rotation.set(-0.8, 0, -0.3); A.el.rotation.x = -0.9; s.torso.rotation.y = 0.35 * up - 0.5 * hit; open = 1 + hit * 0.3; }
    if (an === 'cast') { B.sh.rotation.set(-0.4, 0, 0.3); W.rotation.set(lev() - 1.2, 0, 0); A.sh.rotation.set(-1.6 * p, 0, -0.2 - 0.8 * p); A.el.rotation.x = -0.2; open = 1 + p * 0.6; spin = p * 1.2; s.hip.position.y += Math.sin(p * PI) * 0.15; }
    cor.scale.setScalar(open); cor.rotation.z = spin + (an === 'stance' ? wave(p) * 0.06 : 0);
    s.motes.forEach((f, i) => { const q = ((i / 12) + p * (an === 'cast' ? 1 : 0.3)) % 1, a = i * 2.4 + p * TAU * 0.4, rr = an === 'cast' ? 0.5 + p * 1.4 : 0.8 + (i % 3) * 0.15;
      f.visible = an === 'cast' || i < 6; f.position.set(Math.cos(a) * rr, 0.4 + q * 2.0, Math.sin(a) * rr * 0.8 - (an === 'run' ? q * 0.8 : 0)); f.rotation.set(q * 5 + i, a, q * 3); });
  }
};

/* ---------------- a28_bloom: the Bloom, the Flower's heart wild with fear. A colossal flower of light on a crawl of glowing roots: three rings of petals (violet, rose, gold), a burning seed-heart with a fear-slit like an eye, stamens of light, thorned vines that lash ---------------- */
DEF.a28_bloom = {
  h: 150, R: 3.65, cy: 1.85, env: 0.4,
  build(r) {
    const bark = m('#2e2030', { kind: 'wood', rough: 0.75, seed: 551, glow: '#5a2a10', gi: 0.35 }), vein = glowM('#ffc860'), veinR = glowM('#ff7ab0'),
      vine = m('#2c4a1e', { kind: 'flesh', rough: 0.5, metal: 0.1, glow: '#1a3a08', gi: 0.4, seed: 552 }), thorn = m('#ff5a6a', { rough: 0.35, glow: '#c01030', gi: 0.8 }),
      petM = gcVC({ glow: '#7a1070', gi: 0.12, rough: 0.6 }), petM2 = gcVC({ glow: '#ff3a70', gi: 0.12, rough: 0.6 }), petM3 = gcVC({ glow: '#ffb040', gi: 0.35, rough: 0.45 }), sepM = gcVC({ glow: '#3a6a10', gi: 0.3, rough: 0.5 }),
      shell = m('#ffb24a', { op: 0.5, rough: 0.15, glow: '#ff9420', gi: 1.3 }), coreM = glowM('#fff8e6'), slitM = m('#3a0a2a', { rough: 0.4, glow: '#200010', gi: 0.5 }), anth = glowM('#fff0a0');
    const body = grp(r, [0, 0, 0]);
    /* stem: a twisted trunk of root-ropes rising from the crawl */
    const stem = grp(body, [0, 0.35, 0]);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; add(stem, G.tube([[Math.sin(a) * 0.32, 0, Math.cos(a) * 0.32], [Math.sin(a + 0.8) * 0.2, 0.45, Math.cos(a + 0.8) * 0.2], [Math.sin(a + 1.6) * 0.16, 0.9, Math.cos(a + 1.6) * 0.16], [Math.sin(a + 2.2) * 0.2, 1.2, Math.cos(a + 2.2) * 0.2]], 0.1, 24, 8, f => 1 - f * 0.35), bark);
      add(stem, G.tube([[Math.sin(a + 0.15) * 0.36, 0, Math.cos(a + 0.15) * 0.36], [Math.sin(a + 0.95) * 0.25, 0.45, Math.cos(a + 0.95) * 0.25], [Math.sin(a + 1.75) * 0.21, 0.9, Math.cos(a + 1.75) * 0.21], [Math.sin(a + 2.35) * 0.25, 1.2, Math.cos(a + 2.35) * 0.25]], 0.018, 24, 4), vein); }
    halo(stem, [0, 0.6, 0], 1.4, '#ff9a40', 0.25);
    /* the head */
    const head = grp(body, [0, 1.6, 0]); const hd = grp(head);
    const ring = (n, L, W, R0, opts, mat, list, ph = 0, y = 0) => { for (let i = 0; i < n; i++) { const a = (i + ph) / n * TAU, pv = grp(hd, [Math.sin(a) * R0, y, Math.cos(a) * R0]); pv.rotation.order = 'YXZ'; pv.rotation.y = a;
      const lw = 1 + ((i * 7) % 3 - 1) * 0.06; add(pv, gcPetal(L * lw, W, Object.assign({ seg: 12, sv: 7 }, opts)), mat); list.push({ pv, a, i }); } };
    const sep = [], back = [], outer = [], mid = [], inner = [];
    ring(7, 0.95, 0.18, 0.3, { cA: '#2a5a1a', cB: '#a8d060', cE: '#d8f090', cup: 0.3, curl: -0.1, base: 0.05 }, sepM, sep, 0.5, -0.12);
    ring(10, 2.15, 0.5, 0.4, { cA: '#d04a9a', cB: '#1a0238', cE: '#7a2aa8', cp: 0.45, cup: 0.3, curl: -0.08, wav: 0.4, base: 0.05 }, gcVC({ glow: '#40104a', gi: 0.15, rough: 0.6 }), back, 0.5, -0.1);
    ring(9, 1.75, 0.56, 0.36, { cA: '#ff6aa8', cB: '#30045a', cE: '#ff2a7a', cp: 0.5, cup: 0.42, curl: 0.12, wav: 0.35, base: 0.06 }, petM, outer, 0, -0.04);
    ring(8, 1.3, 0.46, 0.3, { cA: '#ffd2a8', cB: '#b0104e', cE: '#ffa020', cp: 0.6, cup: 0.5, curl: 0.18, wav: 0.2, base: 0.06 }, petM2, mid, 0.5, 0.02);
    ring(6, 0.8, 0.34, 0.22, { cA: '#fffaf0', cB: '#ffc050', cE: '#ffffff', cp: 0.9, cup: 0.6, curl: 0.25, base: 0.08 }, petM3, inner, 0.25, 0.06);
    /* the seed-heart */
    const heart = grp(hd, [0, 0.42, 0]); heart.scale.setScalar(1.2); add(heart, G.sph(0.24, 20, 16), coreM); add(heart, G.sph(0.36, 24, 18), shell);
    for (let i = 0; i < 6; i++) add(heart, G.tor(0.365, 0.008, 4, 40), vein, [0, 0, 0], [0, i / 6 * PI, 0]);
    const slit = add(heart, G.sph(0.05, 12, 10), slitM, [0, 0.0, 0.33], [0, 0, 0], [0.6, 3.2, 0.5]); add(heart, G.tor(0.17, 0.012, 6, 30), veinR, [0, 0, 0.31]);
    const hH = halo(heart, [0, 0, 0.1], 2.6, '#ffc070', 0.6), hH2 = halo(heart, [0, 0, 0], 3.0, '#ff70b0', 0.25);
    const orb = [0, 1].map(i => { const o = add(heart, G.tor(0.52 + i * 0.12, 0.012, 4, 48), glowM('#ffe0a0'), [0, 0, 0], [PI / 2 + (i ? 0.5 : -0.4), i ? 0.3 : -0.2, 0]); return o; });
    const stamens = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.13, st = grp(hd, [0, 0.3, 0], [0, a, 0]), L = 0.65 + (i % 3) * 0.12;
      add(st, G.tube([[0, 0, 0.12], [0, L * 0.5, 0.3], [0, L * 0.85, 0.42 + (i % 2) * 0.1], [0, L, 0.5 + (i % 2) * 0.1]], 0.012, 12, 4), vein);
      add(st, G.cap(0.035, 0.06, 6), anth, [0, L, 0.5 + (i % 2) * 0.1], [0.6, 0, 0]); stamens.push(st); }
    /* thorned vines that lash */
    const vines = []; for (let i = 0; i < 6; i++) vines.push({ g: grp(body), a: (i + 0.5) / 6 * TAU, i });
    const budGeo = gcPetal(0.42, 0.16, { cA: '#3a6a1a', cB: '#ff4a8a', cE: '#ffd060', cup: 0.6, curl: -0.3, seg: 8, sv: 4 }), thornGeo = G.cone(0.035, 0.14, 5);
    /* roots that crawl */
    const roots = []; for (let i = 0; i < 8; i++) roots.push({ g: grp(body), a: (i + 0.25) / 8 * TAU, i });
    const motes = []; for (let i = 0; i < 18; i++) motes.push(add(r, G.sph(0.035 + (i % 3) * 0.015, 6, 5), i % 3 ? anth : veinR));
    const seeds = []; for (let i = 0; i < 5; i++) { const sd = grp(r); add(sd, lump(G.sph(0.1, 12, 10), 0.02, 6, 560 + i), shell); add(sd, G.sph(0.05, 8, 6), coreM); halo(sd, [0, 0, 0], 0.5, '#ffc070', 0.5); seeds.push(sd); }
    const rings = [0, 1, 2].map(i => { const mt = new T.MeshBasicMaterial({ color: i % 2 ? '#ff80c0' : '#ffd890', transparent: true, opacity: 0.5, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
      const o = add(r, G.tor(1, 0.03, 6, 60), mt, [0, 2.0, 0], [PI / 2, 0, 0]); o.userData.mt = mt; return o; });
    return { body, stem, head, hd, sep, back, outer, mid, inner, heart, slit, hH, hH2, orb, stamens, vines, roots, motes, seeds, rings, bark, vein, vine, thorn, budGeo, thornGeo, petM3 };
  },
  pose(s, an, p) {
    const sw = an === 'swing' ? strike(p) : 0, up = sw < 0 ? -sw / 0.6 : 0, hit = sw > 0 ? Math.min(1, sw / 1.3) : 0, run = an === 'run', cast = an === 'cast';
    let open = 1, pitch = 0, yaw = 0, hy = 1.6, pulse = 1 + 0.06 * wave(p, 2), trem = 0.06, slitW = 1;
    if (an === 'stance') { pitch = 0.08 + wave(p) * 0.05; yaw = wave(p, 1, 0.3) * 0.12; hy += wave(p) * 0.05; open = 0.95 + wave(p, 1, 0.1) * 0.06; slitW = 0.5 + Math.abs(wave(p, 2)) * 0.6; }
    if (run) { pitch = 0.32; hy += Math.abs(wave(p, 2)) * 0.06 - 0.06; open = 0.72; trem = 0.04; slitW = 0.4; }
    if (an === 'swing') { open = 1 - 0.55 * up + 0.3 * hit; pitch = -0.2 * up + 0.5 * hit; hy += 0.2 * up - 0.15 * hit; pulse = 1 + 0.25 * hit; trem = 0.02; slitW = 0.3 + hit * 1.2; }
    if (cast) { open = 1 + 0.3 * p; pitch = -0.15 * p; hy += 0.25 * p; pulse = 1 + 0.45 * p; slitW = 0.4 + p * 1.6; yaw = p * 0.4; }
    s.head.position.set(0, hy, run ? 0.25 : hit * 0.35); s.head.rotation.set(pitch, yaw, 0); s.stem.rotation.x = pitch * 0.35;
    const jit = (i, k) => Math.sin(p * TAU * (an === 'stance' ? 3 : 2) + i * 1.7 + k) * trem;
    s.sep.forEach(o => o.pv.rotation.x = 1.9 + jit(o.i, 3) * 0.5);
    s.back.forEach(o => { o.pv.rotation.x = Math.min(2.0, 1.62 * (0.75 + open * 0.25)) + jit(o.i, 6) * 0.7; });
    s.outer.forEach(o => { o.pv.rotation.x = Math.min(1.75, 1.22 * open) + jit(o.i, 0); o.pv.rotation.z = jit(o.i, 2) * 0.6; });
    s.mid.forEach(o => { o.pv.rotation.x = 0.86 * open + jit(o.i, 1); });
    s.inner.forEach(o => { o.pv.rotation.x = 0.36 * open + 0.05 + jit(o.i, 4) * 0.6; });
    s.heart.scale.setScalar(1.2 * pulse); s.slit.scale.set(0.6 * slitW, 3.2, 0.5); s.hH.scale.setScalar(2.6 * pulse); s.hH2.scale.setScalar(3.0 * (cast ? 1 + p * 0.3 : 1));
    s.orb.forEach((o, i) => { o.rotation.z = p * TAU * (i ? -1 : 1) * (cast ? 2 : 1); o.scale.setScalar(cast ? 1 + p * 0.8 : 1); });
    s.stamens.forEach((st, i) => { st.rotation.x = -0.1 + (open - 1) * 0.6 + jit(i, 5) * 0.8; });
    /* vines */
    s.vines.forEach(v => rebuild(v.g, g => { const a = v.a + yaw, ca = Math.cos(a), sa = Math.sin(a), pts = [], ph = p * TAU * (run ? 2 : 1) + v.i * 1.3;
      const reach = an === 'swing' ? (v.i % 2 ? 1 : 0.6) : 0;
      for (let j = 0; j <= 7; j++) { const f = j / 7, rr = 0.4 + f * (1.9 + (cast ? 0.5 * p : 0)), lift = Math.sin(f * PI) * 0.6 + f * 0.4;
        let x = sa * rr + Math.sin(ph + f * 4) * 0.18 * f, z = ca * rr + Math.cos(ph + f * 3) * 0.18 * f, y = hy - 0.3 + lift - f * 0.6;
        if (run) z -= f * f * 1.0; if (reach) { z += reach * (1.8 * hit - 0.8 * up) * f * f; y += reach * (0.9 * up - 0.7 * hit) * f * f; x *= 1 - reach * hit * 0.4 * f; }
        if (cast) y += f * f * 0.8 * p; pts.push([x, y, z]); }
      add(g, G.tube(pts, 0.095, 28, 7, f => 1 - f * 0.8), s.vine); const cu = curve(pts);
      for (let k = 0; k < 6; k++) { const t = 0.15 + k * 0.13, o = onCurve(g, cu, t, s.thornGeo, s.thorn, 1.5 - t); o.userData.keep = 1; o.rotateX(PI / 2); o.translateY(0.05); o.rotateY(k * 2.1); }
      const tp = cu.getPointAt(1), tg = cu.getTangentAt(1); const bud = grp(g); bud.position.copy(tp); bud.quaternion.setFromUnitVectors(V3(0, 1, 0), tg);
      for (let k = 0; k < 4; k++) { const b = grp(bud, [0, 0, 0], [0, k * PI / 2, 0]); add(b, s.budGeo, s.petM3, [0, 0, 0.02], [cast ? 0.9 * p : 0.15, 0, 0]).userData.keep = 1; } }));
    /* roots: eight crawling legs; on the run they step in two sets */
    s.roots.forEach(R => rebuild(R.g, g => { const a = R.a, ca = Math.cos(a), sa = Math.sin(a); let lift = 0, swingA = 0;
      if (run) { const w = wave(p, 1, R.i % 2 ? 0 : 0.5); lift = Math.max(0, w) * 0.45; swingA = -w * 0.25 * ca; }
      if (an === 'swing') lift = (R.i % 4 === 0 ? 0.25 * up : 0); if (an === 'stance') lift = Math.max(0, wave(p, 1, R.i / 8)) * 0.05;
      const aa = a + swingA, c2 = Math.cos(aa), s2 = Math.sin(aa), out = 1.55 + (R.i % 2) * 0.25;
      const pts = [[sa * 0.25, 0.55, ca * 0.25], [sa * 0.7, 0.75 + lift * 0.6, ca * 0.7], [s2 * 1.15, 0.55 + lift, c2 * 1.15], [s2 * out, 0.02 + lift * 0.7, c2 * out], [s2 * (out + 0.25), 0.0 + lift * 0.4, c2 * (out + 0.25)]];
      add(g, G.tube(pts, 0.13, 24, 7, f => 1 - f * 0.85), s.bark); add(g, G.tube(pts.map(q => [q[0], q[1] + 0.06, q[2]]), 0.02, 24, 4, f => 1 - f * 0.7), s.vein); }));
    s.motes.forEach((o, i) => { const q = ((i / 18) + p * (cast ? 1.2 : 0.35)) % 1, a = i * 2.4 + p * TAU * (cast ? 0.6 : 0.2), rr = cast ? 0.6 + p * 1.3 : 0.9 + (i % 4) * 0.15;
      o.position.set(Math.cos(a) * rr, hy - 0.6 + q * 2.2, Math.sin(a) * rr * 0.8 - (run ? q * 1.2 : 0)); });
    s.seeds.forEach((o, i) => { const a = i / 5 * TAU + p * TAU * (an === 'stance' ? 0.25 : 0.5); o.position.set(Math.cos(a) * 1.45, hy + 0.7 + Math.sin(a * 2 + i) * 0.25, Math.sin(a) * 1.1); o.visible = !run; });
    s.rings.forEach((o, i) => { const q = cast ? Math.max(0, p * 1.4 - i * 0.2) : an === 'swing' && hit > 0 ? hit * (1 - i * 0.3) : 0; o.visible = q > 0.03; o.position.y = hy + 0.4; o.scale.setScalar(0.4 + q * (1.5 + i * 0.35)); o.userData.mt.opacity = 0.6 * Math.max(0, 1 - q * 0.55); });
  }
};

/* ---------------- e_rootspawn: a root bulb crawler. A glossy onion-bulb split with glowing seams, a sprout of curled shoots on top, a ring of fibre-teeth below, six skittering root legs ---------------- */
DEF.e_rootspawn = {
  h: 58, R: 1.45, cy: 0.62,
  build(r) {
    const skin = m('#8a3048', { kind: 'flesh', rough: 0.3, metal: 0.1, seed: 601 }), skinD = m('#3a1820', { kind: 'flesh', rough: 0.5, seed: 602 }), seam = glowM('#7affd8'),
      root = m('#4a3024', { kind: 'wood', rough: 0.8, seed: 603 }), shoot = m('#8ac850', { rough: 0.4, glow: '#3a7a10', gi: 0.5 }), fib = m('#d8c8a0', { rough: 0.6 }), eyeG = glowM('#c8fff0');
    const body = grp(r, [0, 0.55, 0]), bulb = grp(body);
    add(bulb, G.lathe([[0.001, -0.3], [0.2, -0.27], [0.34, -0.12], [0.37, 0.06], [0.3, 0.24], [0.15, 0.38], [0.05, 0.5], [0.001, 0.56]], 26), skin);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, pts = []; for (let j = 0; j <= 8; j++) { const t = j / 8, yy = -0.24 + t * 0.72, rr = [0.2, 0.3, 0.36, 0.37, 0.33, 0.26, 0.16, 0.08, 0.03][j] + 0.005; pts.push([Math.sin(a + t * 0.4) * rr, yy, Math.cos(a + t * 0.4) * rr]); }
      add(bulb, G.tube(pts, 0.02, 16, 4), seam); }
    halo(bulb, [0, 0.05, 0.25], 0.7, '#6affd0', 0.35);
    [[0.08, 0.12], [-0.08, 0.12], [0, 0.2]].forEach(([x, y], i) => add(bulb, G.sph(i === 2 ? 0.035 : 0.045, 8, 6), eyeG, [x, y, 0.33 - (i === 2 ? 0.04 : 0)]));
    const shoots = grp(bulb, [0, 0.52, 0]); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; gcHorn(shoots, [[0, 0, 0], [Math.sin(a) * 0.08, 0.18, Math.cos(a) * 0.08], [Math.sin(a) * 0.2, 0.26, Math.cos(a) * 0.2], [Math.sin(a) * 0.22, 0.18, Math.cos(a) * 0.22]], 0.025, shoot, 0.2, 12);
      add(shoots, gcPetal(0.16, 0.06, { cup: 0.3 }), shoot, [Math.sin(a) * 0.08, 0.16, Math.cos(a) * 0.08], [0.8, a, 0]); }
    const mouth = grp(bulb, [0, -0.26, 0.06]); add(mouth, G.cyl(0.16, 0.2, 0.06, 18), skinD);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; add(mouth, G.cone(0.018, 0.14, 4), fib, [Math.sin(a) * 0.15, -0.07, Math.cos(a) * 0.15], [PI - Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4]); }
    const legs = []; for (let i = 0; i < 6; i++) { const a = (i < 3 ? 1 : -1) * (0.55 + (i % 3) * 0.95), L = limb(body, [Math.sin(a) * 0.26, -0.12, Math.cos(a) * 0.26], 0.36, 0.42, 0.045, 0.03, root, null);
      L.root.rotation.order = 'YXZ'; L.a = a; L.i = i; add(L.foot, G.cone(0.03, 0.12, 5), root, [0, -0.03, 0], [PI, 0, 0]); legs.push(L); }
    const spores = []; for (let i = 0; i < 8; i++) spores.push(add(r, G.sph(0.025, 6, 4), seam));
    return { body, bulb, shoots, mouth, legs, spores };
  },
  pose(s, an, p) {
    let y = 0.55, pitch = 0, sq = 1, lunge = 0;
    s.legs.forEach(L => { L.root.rotation.set(-0.9, L.a, 0); L.knee.rotation.set(1.6, 0, 0); });
    if (an === 'stance') { y += wave(p, 2) * 0.02; sq = 1 + wave(p, 2) * 0.04; s.shoots.rotation.z = wave(p) * 0.15; s.legs.forEach((L, i) => L.knee.rotation.x = 1.6 + wave(p, 1, i / 6) * 0.08); }
    if (an === 'run') { pitch = 0.25; y += Math.abs(wave(p, 3)) * 0.04; s.legs.forEach((L, i) => { const w = wave(p, 2, i % 2 ? 0 : 0.5); L.root.rotation.x = -0.9 + Math.max(0, w) * 0.5; L.root.rotation.y = L.a + w * 0.3 * Math.sign(L.a); }); s.shoots.rotation.x = -0.5; }
    else s.shoots.rotation.x = 0;
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : 0, hit = k > 0 ? Math.min(1, k / 1.3) : 0; pitch = -0.5 * up + 0.6 * hit; lunge = hit * 0.3 - up * 0.08; y += 0.12 * up; sq = 1 - 0.1 * up + 0.12 * hit;
      s.legs.forEach((L, i) => { if (Math.cos(L.a) > 0) { L.root.rotation.x = -0.9 - 0.7 * up + 0.3 * hit; } }); }
    if (an === 'cast') { sq = 1 + p * 0.25; y += p * 0.05; s.shoots.scale.setScalar(1 + p * 0.5); } else s.shoots.scale.setScalar(1);
    s.body.position.set(0, y, lunge); s.body.rotation.x = pitch; s.bulb.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); s.mouth.scale.setScalar(an === 'swing' ? 1 + Math.max(0, strike(p)) * 0.3 : 1);
    s.spores.forEach((o, i) => { const q = ((i / 8) + p) % 1, a = i * 2.3; o.visible = an === 'cast'; o.position.set(Math.cos(a) * (0.2 + q * 0.7), 0.9 + q * 0.8, Math.sin(a) * (0.2 + q * 0.7)); });
  }
};

/* ---------------- e_whitemarine: an Assessor marine. White enamel plate over a grey coat, a sallet helm with a narrow visor and a short white crest, a boarding pike with a hook, a round buckler with a weight on it ---------------- */
DEF.e_whitemarine = {
  h: 70, R: 1.6, cy: 0.92,
  build(r) {
    const plate = m('#eeede8', { kind: 'metal', metal: 0.5, rough: 0.3, seed: 611 }), plateD = m('#b8b6b0', { kind: 'metal', metal: 0.6, rough: 0.35, seed: 612 }), coat = m('#55596a', { kind: 'cloth', rough: 0.95, seed: 613, side: 1 }),
      leather = m('#3a2a20', { kind: 'cloth', rough: 0.8, seed: 614 }), brass = M.brass(), iron = M.iron(), red = m('#a81c24', { rough: 0.7 }), slit = glowM('#0a0a10'), wood = m('#5a4030', { kind: 'wood', seed: 615 });
    const s = biped(r, { hip: 0.84, shW: 0.27, shY: 0.72, ua: 0.32, fa: 0.3, th: 0.4, sh: 0.4, lean: 0.06, armOut: 0.16, legW: 0.13,
      pelvis: h => { add(h, G.lathe([[0.17, 0.06], [0.2, -0.1], [0.25, -0.34], [0.12, 0.06]], 14), coat); add(h, G.tor(0.18, 0.022, 4, 16), leather, [0, 0.02, 0], [PI / 2, 0, 0]);
        add(h, G.box(0.05, 0.05, 0.02), brass, [0, 0.02, 0.18]); for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.5; add(h, G.box(0.13, 0.2, 0.025), plate, [Math.sin(a) * 0.2, -0.1, Math.cos(a) * 0.2], [-0.15, a, 0]); } },
      torso: t => { add(t, G.lathe([[0.17, 0], [0.2, 0.28], [0.25, 0.56], [0.2, 0.68], [0.08, 0.74], [0.001, 0.75]], 16), plate, [0, 0, 0], [0, 0, 0], [1, 1, 0.82]);
        add(t, G.box(0.02, 0.45, 0.02), plateD, [0, 0.38, 0.2], [-0.1, 0, 0]); add(t, G.tor(0.19, 0.015, 4, 16), red, [0, 0.06, 0], [PI / 2, 0, 0], [1, 0.82, 1]);
        add(t, G.box(0.22, 0.3, 0.06), leather, [0, 0.4, -0.2]); add(t, G.cyl(0.04, 0.04, 0.24, 8), brass, [0.06, 0.45, -0.25], [0, 0, PI / 2]); },
      neck: [0, 0.76, 0.02],
      head: h => { add(h, G.sph(0.1, 10, 8), m('#c4977a', { kind: 'flesh' }), [0, 0.07, 0]);
        add(h, G.lathe([[0.001, 0.25], [0.09, 0.24], [0.14, 0.16], [0.145, 0.04], [0.2, -0.02], [0.17, -0.04]], 18), plate, [0, 0, -0.01]);
        add(h, G.box(0.2, 0.09, 0.05), plate, [0, 0.03, 0.12]); add(h, G.box(0.17, 0.018, 0.02), slit, [0, 0.085, 0.13]);
        add(h, G.box(0.025, 0.1, 0.22), plate, [0, 0.29, -0.02]); add(h, G.box(0.02, 0.06, 0.2), red, [0, 0.36, -0.02]); },
      arm: (a, sd) => { add(a.sh, G.sph(0.1, 10, 8), plate, [sd * 0.02, 0, 0], [0, 0, 0], [1.1, 0.75, 1]); add(a.sh, G.cap(0.05, 0.2, 6), coat, [0, -0.15, 0]); add(a.el, G.cyl(0.055, 0.045, 0.24, 8), plate, [0, -0.14, 0]); add(a.hand, G.sph(0.045, 6, 5), leather);
        if (sd > 0) { const W = grp(a.hand); a.hand.userData.w = W; add(W, G.cyl(0.016, 0.016, 1.4, 6), wood, [0, 0.3, 0]); add(W, G.cone(0.035, 0.2, 6), plate, [0, 1.08, 0]);
          add(W, G.tor(0.06, 0.012, 4, 12, PI * 1.2), plateD, [0.05, 0.92, 0], [0, 0, -0.5]); add(W, G.tor(0.022, 0.008, 4, 8), brass, [0, 0.95, 0], [PI / 2, 0, 0]); }
        else { const Bk = grp(a.hand, [-0.04, -0.02, 0.06], [0, -0.6, 0]); add(Bk, G.cyl(0.17, 0.17, 0.03, 20), plate, [0, 0, 0], [PI / 2, 0, PI / 2]); add(Bk, G.tor(0.17, 0.015, 4, 20), brass, [0, 0, 0], [0, PI / 2, 0]);
          add(Bk, G.ext([[-0.06, -0.05], [0.06, -0.05], [0.04, 0.04], [-0.04, 0.04]], 0.02, 0.005), brass, [-0.02, 0, 0], [0, -PI / 2, 0]); } },
      leg: (L) => { add(L.root, G.cap(0.065, 0.25, 6), coat, [0, -0.19, 0]); add(L.knee, G.sph(0.06, 8, 6), plate, [0, 0, 0.03]); add(L.knee, G.cyl(0.065, 0.06, 0.3, 8), plate, [0, -0.16, 0]); add(L.foot, G.box(0.1, 0.06, 0.18), leather, [0, -0.01, 0.04]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w, lev = () => -(B.sh.rotation.x + B.el.rotation.x);
    if (an === 'stance') { B.sh.rotation.set(-0.3, 0, 0.2); B.el.rotation.x = -0.8; W.rotation.set(lev() + 0.2, 0, 0); A.sh.rotation.set(-0.5, 0, -0.2); A.el.rotation.x = -1.0; }
    else if (an === 'run') { W.rotation.set(lev() + 0.7, 0, 0); A.sh.rotation.x = -0.6; A.el.rotation.x = -1.0; }
    else if (an === 'swing') { const q = gcThrust(s, p, B, W); W.rotation.x = lev() + 1.5; A.sh.rotation.set(-0.6 - q.back * 0.2, 0, -0.25); A.el.rotation.x = -1.0; }
    else { B.sh.rotation.set(-0.3, 0, 0.2); B.el.rotation.x = -0.7; W.rotation.set(lev(), 0, 0); A.sh.rotation.set(-1.2 * p - 0.3, 0, -0.3); A.el.rotation.x = -1.0 + p * 0.5; s.hip.position.y -= p * 0.06; s.legs[1].knee.rotation.x = p * 0.5; s.legs[0].root.rotation.x = -p * 0.4; }
  }
};

/* ---------------- e_petalguard: a small light-flower knight. A tulip-cup helm glowing from inside, a coat of coral and amber petals, a thorn spear and a round leaf buckler ---------------- */
DEF.e_petalguard = {
  h: 62, R: 1.5, cy: 0.88, env: 0.45,
  build(r) {
    const pet = gcVC({ glow: '#ff6a30', gi: 0.18, rough: 0.5 }), leafM = gcVC({ glow: '#2a6a10', gi: 0.2, rough: 0.5 }), core = glowM('#fff2d0'), stem = m('#3e6a22', { rough: 0.45, glow: '#183a08', gi: 0.35 }),
      thornM = m('#fff0c8', { rough: 0.2, glow: '#ffc060', gi: 1.2 });
    const P = (L, W, o = {}) => gcPetal(L, W, Object.assign({ cA: '#ffa060', cB: '#b8140e', cE: '#ffc030', cp: 0.5 }, o));
    const s = biped(r, { hip: 0.8, shW: 0.24, shY: 0.6, ua: 0.28, fa: 0.27, th: 0.4, sh: 0.38, lean: 0.04, armOut: 0.18, legW: 0.11,
      pelvis: h => { add(h, G.cyl(0.11, 0.13, 0.12, 10), stem); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(h, P(0.4, 0.15, { cup: 0.5, curl: 0.15 }), pet, [Math.sin(a) * 0.11, 0.02, Math.cos(a) * 0.11], [PI - 0.4, a, 0]); } },
      torso: t => { add(t, G.cap(0.1, 0.3, 10), core, [0, 0.32, 0]); for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.5; add(t, P(0.42, 0.15, { cup: 0.55 }), pet, [Math.sin(a) * 0.1, 0.06, Math.cos(a) * 0.1], [-0.15, a, 0]); }
        for (let i = 0; i < 3; i++) add(t, P(0.36, 0.16, { cup: 0.4, curl: -0.1 }), pet, [(i - 1) * 0.1, 0.55, -0.1], [0.3 + Math.abs(i - 1) * 0.2, PI, (i - 1) * 0.4]); },
      neck: [0, 0.66, 0.02],
      head: h => { add(h, G.sph(0.09, 12, 10), core, [0, 0.12, 0]); halo(h, [0, 0.14, 0.06], 0.45, '#ffd8a0', 0.5);
        for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; add(h, P(0.3, 0.14, { cup: 0.6, curl: -0.12, base: 0.1 }), pet, [Math.sin(a) * 0.07, 0.0, Math.cos(a) * 0.07], [0.22, a, 0]); }
        add(h, G.cyl(0.05, 0.06, 0.05, 10), stem, [0, -0.01, 0]); },
      arm: (a, sd) => { add(a.sh, P(0.22, 0.1, { cup: 0.5 }), pet, [sd * 0.02, 0.04, 0], [PI - 0.5, 0, -sd * 0.7]); add(a.sh, G.cyl(0.035, 0.03, 0.26, 8), stem, [0, -0.13, 0]); add(a.el, G.cyl(0.03, 0.028, 0.26, 8), stem, [0, -0.13, 0]); add(a.hand, G.sph(0.04, 8, 6), core);
        if (sd > 0) { const W = grp(a.hand); a.hand.userData.w = W; add(W, G.cyl(0.015, 0.018, 1.1, 6), stem, [0, 0.25, 0]); add(W, G.cone(0.04, 0.26, 6), thornM, [0, 0.9, 0]);
          for (let i = 0; i < 4; i++) add(W, G.cone(0.012, 0.06, 4), thornM, [(i % 2 ? 1 : -1) * 0.02, 0.1 + i * 0.16, 0], [0, 0, (i % 2 ? -1 : 1) * 1.1]); halo(W, [0, 0.88, 0], 0.35, '#ffd080', 0.5); }
        else { const Bk = grp(a.hand, [-0.04, -0.02, 0.06], [0, -0.6, 0]); add(Bk, gcPetal(0.42, 0.21, { cA: '#2e6a1c', cB: '#8ac84a', cE: '#d8f0a0', cup: 0.3, base: 0.12, sv: 6 }), leafM, [0, -0.2, 0], [0, PI / 2, 0]); } },
      leg: (L) => { add(L.root, G.cyl(0.045, 0.035, 0.38, 8), stem, [0, -0.19, 0]); add(L.knee, G.cyl(0.035, 0.03, 0.36, 8), stem, [0, -0.18, 0]); add(L.foot, P(0.18, 0.08, { cup: 0.5 }), pet, [0, -0.02, -0.03], [PI / 2 + 0.1, 0, 0]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w, lev = () => -(B.sh.rotation.x + B.el.rotation.x);
    if (an === 'stance') { B.sh.rotation.set(-0.2, 0, 0.2); B.el.rotation.x = -0.6; W.rotation.set(lev() - 0.25, 0, -0.1); A.sh.rotation.set(-0.7, 0, -0.2); A.el.rotation.x = -0.9; s.head.rotation.x = 0.15 + Math.sin(p * TAU * 5) * 0.03; }
    else if (an === 'run') { W.rotation.set(lev() + 0.7, 0, 0); A.sh.rotation.x = -0.7; A.el.rotation.x = -0.9; }
    else if (an === 'swing') { gcThrust(s, p, B, W); W.rotation.x = lev() + 1.5; A.sh.rotation.set(-0.7, 0, -0.25); A.el.rotation.x = -0.9; }
    else { B.sh.rotation.set(-0.3, 0, 0.2); W.rotation.set(lev() - 0.3, 0, 0); A.sh.rotation.set(-2.2 * p, 0, -0.2); A.el.rotation.x = -0.2; s.hip.position.y += Math.sin(p * PI) * 0.08; }
  }
};
} /* end of group C block */
// ===== end of group C =====

/* ===== academy opening (ka_*), lead writer ===== */
{
/* Mother Scrape: an old pen beast kept under the drill yard. Hunched, hairless, scarred grey hide, an iron collar with a snapped chain, knuckle-walking on long arms, tusks */
DEF.ka_scrape = {
  h: 100, R: 2.1, cy: 1.0,
  build(r) {
    const hide = M.flesh('#8c8070'), scar = M.flesh('#b8907a'), iron = M.iron(), rust = M.rust(), sack = M.cloth('#6a5638'), tusk = m('#e6dcc0', { rough: 0.4 }), nail = m('#3a3028', { rough: 0.5 });
    const hip = grp(r, [0, 0.95, 0]);
    add(hip, lump(G.sph(0.44, 18, 12), 0.05, 3, 71), hide, [0, 0, -0.05], [0, 0, 0], [1.1, 0.8, 1]);
    add(hip, lump(G.cyl(0.42, 0.55, 0.45, 14, 1, true), 0.04, 4, 72), sack, [0, -0.2, 0]);
    const torso = grp(hip, [0, 0.12, 0.05]);
    add(torso, lump(G.sph(0.62, 22, 16), 0.06, 2.4, 73), hide, [0, 0.45, 0.2], [0.5, 0, 0], [1.2, 0.95, 1.1]);
    add(torso, lump(G.sph(0.4, 16, 12), 0.05, 3, 74), hide, [0, 0.78, -0.05], [0, 0, 0], [1.5, 0.8, 1]);
    for (let i = 0; i < 6; i++) add(torso, G.box(0.03, 0.4 + (i % 3) * 0.1, 0.02), scar, [-0.35 + i * 0.14, 0.5 + (i % 2) * 0.1, 0.78 - Math.abs(i - 2.5) * 0.04], [0.6, 0, 0.5 - (i % 3) * 0.4]);
    add(torso, G.tor(0.3, 0.08, 8, 22), iron, [0, 0.82, 0.45], [PI / 2 - 0.6, 0, 0]);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; add(torso, G.cone(0.04, 0.12, 4), iron, [Math.sin(a) * 0.33, 0.82 + Math.cos(a) * 0.15, 0.45 + Math.cos(a) * 0.2], [0, 0, a]); }
    chain(torso, [[0, 0.75, 0.7], [0.15, 0.4, 0.85], [0.1, 0.05, 0.8]], 0.08, rust);
    const head = grp(torso, [0, 0.82, 0.68]);
    add(head, lump(G.sph(0.25, 16, 12), 0.04, 3, 75), hide, [0, 0, 0], [0, 0, 0], [1.1, 0.85, 1.15]);
    add(head, lump(G.sph(0.14, 12, 10), 0.03, 4, 76), hide, [0, 0.12, 0.08], [0, 0, 0], [1.6, 0.5, 1]);
    const jaw = grp(head, [0, -0.1, 0.05]); add(jaw, lump(G.sph(0.2, 14, 10), 0.03, 3, 77), hide, [0, -0.04, 0.1], [0, 0, 0], [1.25, 0.6, 1.1]);
    [-1, 1].forEach(sd => { add(jaw, G.cone(0.045, 0.22, 6), tusk, [sd * 0.15, 0.1, 0.22], [-0.3, 0, -sd * 0.25]); add(head, G.sph(0.05, 8, 6), hide, [sd * 0.24, 0.02, -0.02], [0, 0, 0], [0.6, 1.4, 0.5]); });
    eyes(head, [[0.09, 0.07, 0.22], [-0.09, 0.07, 0.22]], 0.035, '#f0c030');
    halo(head, [0, 0.07, 0.25], 0.35, '#ffcc40', 0.35);
    const arms = [-1, 1].map(sd => {
      const sh = grp(torso, [sd * 0.72, 0.72, 0.2]);
      add(sh, lump(G.sph(0.26, 12, 10), 0.04, 3, 80 + sd), hide);
      add(sh, lump(G.cap(0.17, 0.62, 10), 0.03, 3, 82 + sd), hide, [0, -0.42, 0]);
      const el = grp(sh, [0, -0.82, 0]); add(el, lump(G.cap(0.15, 0.55, 10), 0.03, 3, 84 + sd), hide, [0, -0.32, 0]);
      add(el, G.cyl(0.19, 0.19, 0.16, 12), rust, [0, -0.2, 0]);
      const hand = grp(el, [0, -0.66, 0]); add(hand, lump(G.sph(0.2, 12, 10), 0.03, 3, 86 + sd), hide, [0, 0, 0.04], [0, 0, 0], [1, 0.8, 1.2]);
      for (let i = 0; i < 4; i++) add(hand, G.cone(0.03, 0.12, 5), nail, [(i - 1.5) * 0.08, -0.12, 0.18], [PI / 2 + 0.6, 0, 0]);
      sh.rotation.z = sd * 0.2; return { sh, el, hand, sd };
    });
    const legs = [-1, 1].map(sd => {
      const L = limb(hip, [sd * 0.3, -0.15, -0.05], 0.42, 0.42, 0.2, 0.16, hide, G.box(0.28, 0.12, 0.42));
      add(L.knee, lump(G.sph(0.17, 10, 8), 0.03, 3, 90 + sd), scar, [0, 0, 0.06]);
      return L;
    });
    return { hip, torso, head, jaw, arms, legs };
  },
  pose(s, an, p) {
    const [A, B] = s.arms; let lean = 0.35, y = 0.95;
    s.legs.forEach(L => { L.root.rotation.x = -0.25; L.knee.rotation.x = 0.45; });
    s.arms.forEach(a => { a.sh.rotation.set(-0.35, 0, a.sd * 0.2); a.el.rotation.x = -0.25; });
    s.jaw.rotation.x = 0.1; s.head.rotation.set(-0.25, 0, 0);
    if (an === 'stance') { y += wave(p) * 0.025; lean += wave(p) * 0.03; s.jaw.rotation.x = 0.1 + Math.max(0, wave(p)) * 0.2; s.head.rotation.y = wave(p, 1, 0.3) * 0.15; }
    if (an === 'run') { lean = 0.6; y += Math.abs(wave(p, 2)) * 0.07 - 0.05;
      s.legs[0].root.rotation.x = -0.25 + wave(p) * 0.65; s.legs[1].root.rotation.x = -0.25 - wave(p) * 0.65;
      A.sh.rotation.x = -0.6 - wave(p) * 0.7; B.sh.rotation.x = -0.6 + wave(p) * 0.7; s.jaw.rotation.x = 0.35; }
    if (an === 'swing') { const k = strike(p), up = k < 0 ? -k / 0.6 : Math.max(0, 1 - k);
      A.sh.rotation.x = B.sh.rotation.x = -2.6 * up - (k > 0 ? 0.2 : 0); A.el.rotation.x = B.el.rotation.x = -0.6 * up - 0.2;
      lean = 0.3 + Math.max(0, k) * 0.45; y -= Math.max(0, k) * 0.15; s.jaw.rotation.x = 0.2 + up * 0.4; }
    if (an === 'cast') { s.head.rotation.x = -0.25 - p * 0.6; s.jaw.rotation.x = p * 0.9; lean = 0.35 - p * 0.4;
      A.sh.rotation.z = -0.2 - p * 0.9; B.sh.rotation.z = 0.2 + p * 0.9; A.sh.rotation.x = B.sh.rotation.x = -0.3 - p * 0.5; }
    s.hip.position.y = y; s.torso.rotation.x = lean;
  }
};

/* The Coal Wife: a soot-black crawler living under the kitchen chute. A coal-lump body with ember cracks, eight jointed legs, a ragged sack shawl, a cluster of hot eyes */
DEF.ka_coalwife = {
  h: 92, R: 2.1, cy: 0.75,
  build(r) {
    const soot = m('#1e1a1a', { kind: 'stone', rough: 0.85, seed: 61, glow: '#ff5a10', gi: 0.12 }), coal = M.stone('#2a2624', 62), leg = m('#241e1c', { rough: 0.55, seed: 63 }),
      ember = glowM('#ff8a30'), shawl = M.cloth('#5a4a36'), tip = m('#c8b8a0', { rough: 0.35 });
    const body = grp(r, [0, 0.8, 0]);
    const abd = grp(body, [0, 0.12, -0.55]);
    add(abd, lump(G.sph(0.6, 22, 16), 0.09, 2.2, 64), coal, [0, 0, 0], [0, 0, 0], [1, 0.85, 1.2]);
    for (let i = 0; i < 22; i++) { const a = i * 2.4, yy = Math.sin(i * 1.7) * 0.7, rr = Math.sqrt(1 - yy * yy) * 0.97; add(abd, G.sph(0.045 + (i % 3) * 0.015, 8, 6), ember, [Math.sin(a) * rr * 0.6, yy * 0.51, Math.cos(a) * rr * 0.72]); }
    halo(abd, [0, 0.1, 0], 1.1, '#ff7020', 0.32);
    add(body, lump(G.sph(0.36, 18, 14), 0.05, 3, 65), soot, [0, 0.05, 0.12], [0, 0, 0], [1.1, 0.8, 1.1]);
    add(body, lump(new T.SphereGeometry(0.42, 16, 12, 0, TAU, 0, 1.3), 0.06, 4, 66), shawl, [0, 0.16, -0.08], [-0.5, 0, 0], [1.15, 0.9, 1.05]);
    const head = grp(body, [0, 0.12, 0.46]);
    add(head, lump(G.sph(0.22, 14, 12), 0.03, 3, 67), soot, [0, 0, 0], [0, 0, 0], [1.15, 0.85, 1]);
    eyes(head, [[0.08, 0.08, 0.18], [-0.08, 0.08, 0.18], [0.14, 0.02, 0.15], [-0.14, 0.02, 0.15], [0.05, -0.02, 0.21], [-0.05, -0.02, 0.21]], 0.03, '#ffb040');
    halo(head, [0, 0.05, 0.22], 0.45, '#ffa040', 0.45);
    const fangs = [-1, 1].map(sd => { const f = grp(head, [sd * 0.07, -0.1, 0.15]); add(f, G.cone(0.035, 0.2, 6), tip, [0, -0.09, 0.02], [PI + 0.3, 0, 0]); return f; });
    const legs = [];
    for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) {
      const z = 0.3 - i * 0.2, root = grp(body, [sd * 0.3, 0.05, z]); root.rotation.y = sd * (0.6 - i * 0.45) + (sd < 0 ? PI : 0);
      const up = grp(root); add(up, G.cyl(0.075, 0.055, 0.7, 8), leg, [0.33, 0.2, 0], [0, 0, -1.0]);
      const kn = grp(up, [0.62, 0.42, 0]); add(kn, G.sph(0.085, 8, 6), soot);
      add(kn, G.cyl(0.06, 0.02, 0.95, 8), leg, [0.25, -0.43, 0], [0, 0, 0.5]); add(kn, G.cone(0.02, 0.1, 5), tip, [0.48, -0.88, 0], [0, 0, 0.5]);
      legs.push({ root, up, kn, i, sd });
    }
    return { body, head, abd, fangs, legs };
  },
  pose(s, an, p) {
    let y = 0.8, pitch = 0;
    s.legs.forEach(L => { L.up.rotation.set(0, 0, 0); L.kn.rotation.set(0, 0, 0); });
    s.fangs.forEach((f, j) => f.rotation.set(0, 0, 0));
    if (an === 'stance') { y += wave(p) * 0.02; s.abd.rotation.x = wave(p) * 0.05; s.legs.forEach(L => { L.up.rotation.z = wave(p, 1, L.i * 0.2) * 0.04; }); s.fangs.forEach((f, j) => f.rotation.z = (j ? 1 : -1) * Math.max(0, wave(p, 2)) * 0.3); }
    if (an === 'run') { y += Math.abs(wave(p, 4)) * 0.03;
      s.legs.forEach(L => { const ph = ((L.i + (L.sd > 0 ? 1 : 0)) % 2) * 0.5; L.up.rotation.y = wave(p, 1, ph) * 0.45; L.up.rotation.z = Math.max(0, wave(p, 1, ph + 0.25)) * 0.35; }); s.abd.rotation.y = wave(p) * 0.08; }
    if (an === 'swing') { const k = strike(p); pitch = -Math.max(0, -k) * 0.35 + Math.max(0, k) * 0.25; y += Math.max(0, -k) * 0.15;
      s.legs.filter(L => L.i === 0).forEach(L => { L.up.rotation.z = Math.max(0, -k) * 1.3 - Math.max(0, k) * 0.2; L.up.rotation.y = -L.sd * Math.max(0, k) * 0.4; });
      s.fangs.forEach((f, j) => f.rotation.z = (j ? 1 : -1) * Math.max(0, -k) * 0.6); s.body.position.z = Math.max(0, k) * 0.25; } else s.body.position.z = 0;
    if (an === 'cast') { s.abd.rotation.x = -p * 0.6; s.abd.scale.setScalar(1 + p * 0.12); pitch = p * 0.15; s.legs.forEach(L => { L.up.rotation.z = -p * 0.15; }); } else s.abd.scale.setScalar(1);
    s.body.position.y = y; s.body.rotation.x = pitch;
  }
};

/* Drill dummy: a training construct from the Collegium yard. A wooden post body with a straw sack chest and a painted ring, brass joints, a padded club and a board shield */
DEF.e_kadrill = {
  h: 64, R: 1.5, cy: 0.85,
  build(r) {
    const wood = M.wood('#7a5636'), dark = M.wood('#4a3220'), brass = M.brass(), sack = M.cloth('#b89a68'), paint = m('#a8261c', { rough: 0.8 }), white = m('#e8dcc0', { rough: 0.8 }), pad = M.cloth('#6a3a2a');
    const s = biped(r, { hip: 0.78, shW: 0.27, shY: 0.6, ua: 0.28, fa: 0.27, th: 0.37, sh: 0.36, lean: 0.03, armOut: 0.2, legW: 0.13,
      pelvis: h => { add(h, G.cyl(0.15, 0.17, 0.16, 10), dark); add(h, G.tor(0.16, 0.02, 4, 14), brass, [0, 0.06, 0], [PI / 2, 0, 0]); },
      torso: t => { add(t, G.cyl(0.07, 0.08, 0.75, 8), wood, [0, 0.35, 0]);
        add(t, lump(G.sph(0.26, 14, 12), 0.04, 3, 31), sack, [0, 0.38, 0.02], [0, 0, 0], [1, 1.1, 0.75]);
        add(t, G.tor(0.11, 0.025, 4, 18), paint, [0, 0.4, 0.2]); add(t, G.cyl(0.05, 0.05, 0.02, 12), paint, [0, 0.4, 0.2], [PI / 2, 0, 0]); add(t, G.tor(0.17, 0.012, 4, 20), white, [0, 0.4, 0.19]);
        for (const y of [0.18, 0.6]) add(t, G.tor(0.2, 0.018, 4, 16), M.cloth('#5a4630'), [0, y, 0], [PI / 2, 0, 0], [1, 0.75, 1]);
        add(t, G.box(0.5, 0.06, 0.08), dark, [0, 0.62, 0]); },
      neck: [0, 0.68, 0],
      head: h => { add(h, G.cyl(0.11, 0.12, 0.22, 10), wood, [0, 0.1, 0]); add(h, G.cyl(0.13, 0.13, 0.03, 12), brass, [0, 0.22, 0]);
        add(h, G.box(0.16, 0.02, 0.02), dark, [0, 0.12, 0.11]); eyes(h, [[0.045, 0.12, 0.12], [-0.045, 0.12, 0.12]], 0.018, '#ffd070'); },
      arm: (a, sd) => { add(a.sh, G.sph(0.06, 8, 6), brass); add(a.sh, G.cyl(0.04, 0.04, 0.26, 8), wood, [0, -0.14, 0]); add(a.el, G.sph(0.045, 8, 6), brass); add(a.el, G.cyl(0.035, 0.035, 0.24, 8), wood, [0, -0.13, 0]);
        if (sd > 0) { const W = grp(a.hand); a.hand.userData.w = W; add(W, G.cyl(0.025, 0.025, 0.5, 8), dark, [0, 0.18, 0]); add(W, lump(G.cap(0.07, 0.3, 8), 0.02, 4, 33), pad, [0, 0.5, 0]); add(W, G.tor(0.072, 0.012, 4, 12), brass, [0, 0.36, 0], [PI / 2, 0, 0]); }
        else { const Bk = grp(a.hand, [-0.03, -0.02, 0.06], [0, -0.6, 0]); add(Bk, G.box(0.04, 0.34, 0.26), wood, [0, 0, 0]); for (const y of [-0.1, 0.1]) add(Bk, G.box(0.05, 0.03, 0.27), dark, [0, y, 0]); add(Bk, G.sph(0.03, 6, 6), brass, [-0.03, 0, 0]); } },
      leg: L => { add(L.root, G.cyl(0.045, 0.04, 0.36, 8), wood, [0, -0.18, 0]); add(L.knee, G.sph(0.05, 8, 6), brass); add(L.knee, G.cyl(0.04, 0.035, 0.34, 8), wood, [0, -0.17, 0]); add(L.foot, G.box(0.1, 0.05, 0.18), dark, [0, -0.02, 0.03]); } });
    s.wpn = 'right'; return s;
  },
  pose(s, an, p) {
    bipedPose(s, an, p); const [A, B] = s.arms, W = B.hand.userData.w, lev = () => -(B.sh.rotation.x + B.el.rotation.x);
    if (an === 'stance') { B.sh.rotation.set(-0.3, 0, 0.25); B.el.rotation.x = -0.7; W.rotation.set(lev() - 0.2, 0, 0); A.sh.rotation.set(-0.6, 0, -0.2); A.el.rotation.x = -0.9; s.head.rotation.y = wave(p) * 0.12; }
    else if (an === 'run') { W.rotation.set(lev() + 0.4, 0, 0); A.sh.rotation.x = -0.6; A.el.rotation.x = -0.9; }
    else if (an === 'swing') { W.rotation.set(0.6, 0, 0); A.sh.rotation.set(-0.6, 0, -0.25); A.el.rotation.x = -0.9; }
    else { A.sh.rotation.set(-1.4 * p - 0.4, 0, -0.2); A.el.rotation.x = -0.6; W.rotation.set(lev(), 0, 0); s.torso.rotation.x -= p * 0.15; }
  }
};
} /* end of academy opening block */

// ===== academy b (second writer): kb_gristle, kb_brassback, kb_drowneel. Only the academy b job edits between these lines. =====
/* ---- academy b ---- */
{ /* academy b helpers live in this block so they can't clash with other groups */
const kbSwg = p => { const hit = p >= 0.99 ? 1 : 0, up = hit ? 0 : Math.min(1, 0.45 + p * 1.65); return { k: hit ? 1.3 : -0.6 * up, up, hit }; };
/* one overlapping shell plate: a squashed, lumpy half-dome */
const kbPlate = (par, mat, at, rx, ry, rz, rot, seed) => add(par, lump(G.sph(1, 18, 10), 0.06, 3, seed), mat, at, rot || [0, 0, 0], [rx, ry, rz]);

/* ---------------- Old Gristle: a bone-louse grown huge under the Pens. Eight grey shell plates, oar-long white legs,
   a mouth that opens sideways (two hooked mandibles), feelers. ---------------- */
DEF.kb_gristle = {
  h: 88, R: 2.55, cy: 0.55,
  build(r) {
    const shell = m('#8c867a', { kind: 'stone', rough: 0.6, seed: 901 }), shellD = m('#5e584e', { kind: 'stone', rough: 0.7, seed: 902 }), soft = m('#d8d0c0', { kind: 'flesh', rough: 0.55, seed: 903 }),
      leg = m('#ece6d8', { kind: 'flesh', rough: 0.5, seed: 904 }), dk = m('#1c1812', { rough: 0.6 }), eye = glowM('#ffe8a0');
    const body = grp(r, [0, 0.42, 0]), segs = [];
    /* eight segments front (+z) to back; each a pale underbelly and an overlapping plate on top */
    for (let i = 0; i < 8; i++) { const f = i / 7, w = 0.52 + Math.sin(f * PI) * 0.22 - f * 0.12, sg = grp(i ? segs[i - 1] : body, i ? [0, 0, -0.3] : [0, 0, 0.9]);
      add(sg, G.sph(1, 14, 8), soft, [0, -0.1, 0], [0, 0, 0], [w * 0.92, 0.2, 0.22]);
      kbPlate(sg, i % 2 ? shell : shellD, [0, 0.06, -0.02], w, 0.3 - f * 0.08, 0.24, [0.12, 0, 0], 905 + i);
      add(sg, G.tor(w * 0.95, 0.018, 4, 20, PI), dk, [0, 0.02, 0.18], [0, 0, 0], [1, 0.55, 1]);
      if (i % 2 === 0) [-1, 1].forEach(sd => add(sg, G.cone(0.05, 0.16, 6), shellD, [sd * w * 0.7, 0.24, 0], [0, 0, sd * -0.5]));
      segs.push(sg); }
    /* head: a blunt wedge with two hooked mandibles that open sideways */
    const head = grp(segs[0], [0, 0, 0.32]);
    kbPlate(head, shell, [0, 0.02, 0.02], 0.42, 0.22, 0.3, [0.2, 0, 0], 920); add(head, G.sph(0.3, 14, 10), soft, [0, -0.1, 0.1], [0, 0, 0], [1.1, 0.5, 0.9]);
    [-1, 1].forEach(sd => { eyes(head, [[sd * 0.26, 0.1, 0.22]], 0.04, '#ffe8a0'); halo(head, [sd * 0.26, 0.1, 0.24], 0.25, '#ffd070', 0.4); });
    const mand = [-1, 1].map(sd => { const md = grp(head, [sd * 0.18, -0.08, 0.3]); add(md, G.tube([[0, 0, 0], [sd * 0.16, 0, 0.16], [sd * 0.06, 0, 0.34], [-sd * 0.06, 0, 0.36]], 0.035, 16, 6, t => 1 - t * 0.8), leg); return md; });
    const feel = [-1, 1].map(sd => { const fe = grp(head, [sd * 0.14, 0.12, 0.24]); add(fe, G.tube([[0, 0, 0], [sd * 0.25, 0.2, 0.3], [sd * 0.5, 0.15, 0.7], [sd * 0.62, 0.0, 0.9]], 0.014, 20, 5, t => 1 - t * 0.7), leg); return fe; });
    /* six pairs of long oar legs on segments 1..6 */
    const legs = [];
    for (let i = 1; i <= 6; i++) [-1, 1].forEach(sd => { const w = 0.52 + Math.sin(i / 7 * PI) * 0.22 - i / 7 * 0.12, L = limb(segs[i], [sd * w * 0.85, -0.04, 0], 0.5, 0.62, 0.03, 0.022, leg, G.cone(0.025, 0.08, 5)); L.sd = sd; L.i = i; legs.push(L); });
    /* tail: two thin feelers out the back */
    const tail = grp(segs[7], [0, 0, -0.22]); [-1, 1].forEach(sd => add(tail, G.tube([[0, 0, 0], [sd * 0.15, 0.05, -0.3], [sd * 0.3, 0.02, -0.55]], 0.018, 12, 5, t => 1 - t * 0.7), leg));
    halo(body, [0, -0.3, 0], 2.2, '#000000', 0.0);
    return { body, segs, head, mand, feel, legs };
  },
  pose(s, an, p) {
    let y = 0.42, pitch = 0, und = 0, mo = 0.2, rear = 0, gait = 0, gs = 1, z = 0;
    if (an === 'stance') { y += wave(p) * 0.015; und = wave(p) * 0.05; mo = 0.2 + Math.max(0, wave(p)) * 0.25; gs = 0.15; gait = p; }
    if (an === 'run') { und = wave(p) * 0.12; gait = p * 2; gs = 1; y += Math.abs(wave(p, 2)) * 0.03; }
    if (an === 'swing') { const { k, up } = kbSwg(p); rear = 0.7 * up - Math.max(0, k) * 0.45; mo = 0.2 + up * 0.9; z = Math.max(0, k) * 0.35; gs = 0.3; gait = p; }
    if (an === 'cast') { rear = 0.35 * p; mo = 0.2 + p * 1.1; und = wave(p, 2) * 0.06 * p; gs = 0.4; gait = p * 2; }
    s.body.position.set(0, y, z); s.body.rotation.x = pitch;
    s.segs.forEach((sg, i) => { sg.rotation.y = (i ? 1 : 0) * Math.sin(i * 0.9 - (an === 'run' ? p * TAU * 2 : p * TAU)) * und; sg.rotation.x = i === 1 ? -rear : i === 2 ? -rear * 0.4 : i > 4 ? rear * 0.12 : 0; });
    s.head.rotation.x = -rear * 0.3;
    s.mand.forEach((md, i) => { md.rotation.y = (i ? -1 : 1) * (-0.2 + mo * 0.6); });
    s.feel.forEach((fe, i) => { fe.rotation.x = Math.sin(p * TAU + i) * 0.15 - rear * 0.5; fe.rotation.y = (i ? 1 : -1) * Math.sin(p * TAU * 2 + i) * 0.1; });
    s.legs.forEach(L => { const ph = gait * TAU + L.i * 0.9 + (L.sd > 0 ? PI : 0), sw = Math.sin(ph) * 0.45 * gs, lift = Math.max(0, Math.cos(ph)) * 0.35 * gs;
      L.root.rotation.set(sw, 0, L.sd * (1.25 - lift)); L.knee.rotation.set(0, 0, L.sd * -1.7 + L.sd * lift * 0.5); });
  }
};

/* ---------------- Brassback: a long, low beast kept under the Pens and fed old measuring plates. Its back is hundreds
   of brass plates gone green, some still stamped; a long jaw full of teeth; four thick legs; a broken chain collar;
   steam from between the plates. Plates light gold when it drinks magic (cast). ---------------- */
DEF.kb_brassback = {
  h: 100, R: 2.95, cy: 0.62,
  build(r) {
    const hide = m('#4a4232', { kind: 'flesh', rough: 0.7, seed: 931 }), belly = m('#9a8c6a', { kind: 'flesh', rough: 0.6, seed: 932 }),
      brass = m('#b08a40', { kind: 'metal', metal: 0.9, rough: 0.35, seed: 933 }), verd = m('#5a8a6a', { kind: 'rust', metal: 0.5, rough: 0.7, seed: 934 }),
      tooth = m('#ece2c8', { rough: 0.4 }), dk = m('#14110c', { rough: 0.6 }), iron = m('#5a5a62', { kind: 'metal', metal: 0.7, rough: 0.5, seed: 935 }),
      hot = m('#ffd070', { glow: '#ffb040', gi: 1.2 }), mouth = m('#5a1a14', { rough: 0.5 });
    const body = grp(r, [0, 0.46, 0]);
    add(body, lump(G.cap(0.42, 1.5, 20), 0.03, 2.4, 936), hide, [0, 0, 0], [PI / 2, 0, 0], [1.25, 1, 0.75]);
    add(body, G.cap(0.38, 1.4, 16), belly, [0, -0.14, 0], [PI / 2, 0, 0], [1.15, 1, 0.5]);
    /* the plates: rows of overlapping brass and verdigris scales along the back, a few glowing seams between */
    const plates = grp(body), glows = [];
    for (let row = 0; row < 9; row++) for (let col = -2; col <= 2; col++) { const zz = 0.85 - row * 0.21, xx = col * 0.17, yy = 0.36 - Math.abs(col) * 0.07 - Math.abs(zz) * 0.05;
      const pl = add(plates, G.cyl(0.11, 0.12, 0.025, 10), (row + col) % 3 ? brass : verd, [xx, yy, zz], [0.35 - Math.abs(col) * 0.0, 0, -col * 0.35]);
      if ((row * 5 + col) % 4 === 0) { add(pl, G.box(0.06, 0.03, 0.01), dk, [0, 0.014, 0.02]); } }
    for (let i = 0; i < 6; i++) { const g2 = add(plates, G.box(0.5, 0.012, 0.02), hot, [0, 0.33 - i * 0.004, 0.7 - i * 0.28], [0.3, 0, 0]); glows.push(g2); }
    /* head and the long jaw */
    const head = grp(body, [0, 0.06, 1.05]);
    add(head, lump(G.box(0.48, 0.22, 0.72, 2), 0.02, 3, 937), hide, [0, 0.04, 0.3]); add(head, G.box(0.44, 0.04, 0.6), brass, [0, 0.16, 0.3]);
    [-1, 1].forEach(sd => { add(head, G.sph(0.07, 10, 8), dk, [sd * 0.2, 0.18, 0.12]); add(head, G.sph(0.045, 8, 6), glowM('#ffd060'), [sd * 0.21, 0.19, 0.15]); halo(head, [sd * 0.21, 0.19, 0.16], 0.3, '#ffc040', 0.45); });
    for (let i = 0; i < 9; i++) [-1, 1].forEach(sd => add(head, G.cone(0.022, 0.08, 5), tooth, [sd * 0.21, -0.07, 0.05 + i * 0.075], [PI, 0, 0]));
    const jaw = grp(head, [0, -0.08, 0]); add(jaw, lump(G.box(0.44, 0.12, 0.7, 2), 0.02, 3, 938), belly, [0, -0.04, 0.32]); add(jaw, G.box(0.36, 0.02, 0.62), mouth, [0, 0.02, 0.3]);
    for (let i = 0; i < 9; i++) [-1, 1].forEach(sd => add(jaw, G.cone(0.02, 0.07, 5), tooth, [sd * 0.19, 0.04, 0.08 + i * 0.072]));
    /* a soft pale strip under the chin, where the plates stop */
    add(jaw, G.box(0.2, 0.02, 0.3), m('#e0d4b8', { kind: 'flesh', rough: 0.5, seed: 939 }), [0, -0.105, 0.1]);
    /* iron collar and the broken chains */
    const collar = grp(body, [0, 0.02, 0.86]); add(collar, G.tor(0.4, 0.05, 8, 24), iron, [0, 0, 0], [0, 0, 0], [1.15, 0.85, 1]);
    const chains = [-1, 1].map(sd => chain(collar, [[sd * 0.46, -0.05, 0], [sd * 0.75, -0.25, -0.2], [sd * 0.9, -0.42, -0.5]], 0.07, iron));
    /* legs */
    const legs = [[0.7, 1], [0.7, -1], [-0.6, 1], [-0.6, -1]].map(([zz, sd]) => { const L = limb(body, [sd * 0.42, -0.1, zz], 0.26, 0.26, 0.09, 0.075, hide, G.box(0.18, 0.06, 0.22)); L.sd = sd; L.front = zz > 0; return L; });
    /* tail: three segments with plate ridges */
    const t1 = grp(body, [0, 0, -1.0]); add(t1, G.cone(0.32, 0.8, 14), hide, [0, 0, -0.35], [-PI / 2, 0, 0], [1.2, 1, 0.7]);
    for (let i = 0; i < 4; i++) add(t1, G.cyl(0.07, 0.08, 0.02, 8), brass, [0, 0.17 - i * 0.03, -0.1 - i * 0.16], [0.4, 0, 0]);
    const t2 = grp(t1, [0, 0, -0.72]); add(t2, G.cone(0.18, 0.8, 12), hide, [0, 0, -0.35], [-PI / 2, 0, 0], [1.2, 1, 0.7]);
    /* steam from between the plates */
    const steam = grp(body); const sm = m('#f0f0ea', { op: 0.28, rough: 0.2 });
    for (let i = 0; i < 10; i++) add(steam, G.sph(0.045 + (i % 3) * 0.02, 8, 6), sm, [Math.sin(i * 2.3) * 0.25, 0.5 + (i % 4) * 0.12, 0.6 - i * 0.16]);
    halo(body, [0, 0.4, 0], 2.2, '#ffc050', 0.12);
    return { body, head, jaw, legs, t1, t2, plates, glows, steam, chains };
  },
  pose(s, an, p) {
    let y = 0.46, pitch = 0, hp = 0, ja = 0.08, b1 = 0, b2 = 0, gait = 0, gs = 0, gl = 0.4, st = 0.4, z = 0, roll = 0;
    if (an === 'stance') { y += wave(p) * 0.015; b1 = wave(p) * 0.15; b2 = wave(p, 1, -0.2) * 0.25; ja = 0.08 + Math.max(0, wave(p)) * 0.08; st = 0.4 + wave(p) * 0.15; gl = 0.5 + wave(p) * 0.2; }
    if (an === 'run') { gait = p; gs = 1; b1 = wave(p) * 0.35; b2 = wave(p, 1, -0.25) * 0.5; roll = wave(p) * 0.06; y += Math.abs(wave(p, 2)) * 0.03; hp = -wave(p) * 0.08; }
    if (an === 'swing') { const { k, up } = kbSwg(p); pitch = -0.25 * up + Math.max(0, k) * 0.2; hp = -0.15 * up; ja = 0.08 + up * 0.8 - Math.max(0, k) * 0.6; z = Math.max(0, k) * 0.4; b1 = 0.3 * up; st = 0.6; }
    if (an === 'cast') { pitch = -0.18 * p; ja = 0.08 + p * 0.55; hp = -0.3 * p; gl = 0.5 + p * 1.6; st = 0.5 + p * 1.2; b1 = -0.2 * p; b2 = 0.3 * p; }
    s.body.position.set(0, y, z); s.body.rotation.set(pitch, 0, roll); s.head.rotation.x = hp; s.jaw.rotation.x = ja;
    s.t1.rotation.y = b1; s.t2.rotation.y = b2;
    s.legs.forEach(L => { const ph = gait * TAU + (L.front ? 0 : PI) + (L.sd > 0 ? PI : 0), sw = Math.sin(ph) * 0.6 * gs, lift = Math.max(0, Math.cos(ph)) * 0.5 * gs;
      L.root.rotation.set(sw, 0, L.sd * 0.5); L.knee.rotation.set(-lift - 0.1, 0, L.sd * -0.6); L.foot.rotation.set(0, 0, L.sd * 0.1); });
    s.glows.forEach((g2, i) => { g2.scale.set(1, 1 + gl * 0.6, 1); g2.material.emissiveIntensity = 0.6 + gl * 1.5; });
    s.steam.scale.setScalar(0.6 + st * 0.6); s.steam.position.y = st * 0.15;
  }
};

/* ---------------- The Drain Eel: a drain eel grown to the length of the tunnel on what came down the pipe. Grey,
   bloated, glossy, scraps of green brass stuck in its sides; a mouth that is more teeth than mouth. It rides up out
   of the water in an S. ---------------- */
DEF.kb_drowneel = {
  h: 108, R: 2.7, cy: 1.25,
  build(r) {
    const skin = m('#71808c', { kind: 'flesh', rough: 0.3, metal: 0.15, seed: 961 }), belly = m('#c8ccc0', { kind: 'flesh', rough: 0.4, seed: 962 }),
      fin = m('#3a4650', { kind: 'flesh', rough: 0.4, seed: 963, side: 1, op: 0.85 }), brass = m('#6a9a72', { kind: 'rust', metal: 0.6, rough: 0.6, seed: 964 }),
      tooth = m('#f2ecd8', { rough: 0.35 }), mouth = m('#4a1418', { rough: 0.5 }), water = m('#8a90b8', { op: 0.55, rough: 0.1, glow: '#6a6aa0', gi: 0.25 });
    /* the water it comes up out of: a flat ripple ring */
    const pool = grp(r, [0, 0.02, 0]); add(pool, G.cyl(0.9, 0.9, 0.02, 28), water, [0, 0, -0.1], [0, 0, 0], [1.2, 1, 0.9]);
    const rings = [0, 1, 2].map(i => add(pool, G.tor(0.6 + i * 0.25, 0.012, 4, 30), m('#e0e4ff', { op: 0.5, rough: 0.1 }), [0, 0.02, -0.1], [PI / 2, 0, 0]));
    /* the body: a chain of segments rising from the water, each a slightly smaller ellipsoid with a pale belly stripe */
    const segs = []; let par = r;
    for (let i = 0; i < 11; i++) { const f = i / 10, rad = 0.3 - f * 0.08 + (i > 2 && i < 7 ? 0.04 : 0), sg = grp(par, i ? [0, 0.19, 0] : [0, 0.05, -0.1]);
      add(sg, G.sph(rad, 18, 12), skin, [0, 0.11, 0], [0, 0, 0], [1, 1.35, 0.95]); add(sg, G.sph(rad * 0.82, 14, 10), belly, [0, 0.11, rad * 0.32], [0, 0, 0], [0.85, 1.3, 0.6]);
      if (i % 2 === 1 && i < 9) [-1, 1].forEach(sd => add(sg, G.cyl(0.06, 0.07, 0.015, 8), brass, [sd * rad * 0.9, 0.12 + (i % 3) * 0.03, -0.02], [0.3, 0, sd * 1.3]));
      if (i > 1 && i < 9) add(sg, G.box(0.02, 0.16, rad * 0.9), fin, [0, 0.11, -rad * 0.95]);
      segs.push(sg); par = sg; }
    /* head */
    const head = grp(segs[10], [0, 0.26, 0.06], [0, 0, 0]); head.scale.setScalar(1.45);
    add(head, lump(G.sph(0.24, 18, 12), 0.015, 3, 965), skin, [0, 0, 0.12], [0, 0, 0], [1, 0.85, 1.35]);
    [-1, 1].forEach(sd => { add(head, G.sph(0.05, 10, 8), m('#0a0c10', { rough: 0.2 }), [sd * 0.17, 0.08, 0.2]); add(head, G.sph(0.022, 6, 6), glowM('#d8f8e0'), [sd * 0.18, 0.1, 0.23]); });
    const jaw = grp(head, [0, -0.06, 0.05]); add(jaw, G.sph(0.2, 14, 10), belly, [0, -0.04, 0.14], [0, 0, 0], [0.95, 0.45, 1.3]); add(jaw, G.sph(0.18, 12, 8), mouth, [0, 0.01, 0.15], [0, 0, 0], [0.85, 0.3, 1.2]);
    for (let i = 0; i < 11; i++) { const a = (i / 10 - 0.5) * 2.4; add(head, G.cone(0.018, 0.09, 5), tooth, [Math.sin(a) * 0.17, -0.05, 0.14 + Math.cos(a) * 0.17], [PI, 0, 0]); add(jaw, G.cone(0.016, 0.08, 5), tooth, [Math.sin(a) * 0.15, 0.03, 0.15 + Math.cos(a) * 0.15]); }
    halo(head, [0, 0, 0.25], 0.9, '#a0e0c0', 0.15);
    return { segs, head, jaw, rings, pool };
  },
  pose(s, an, p) {
    let sway = 0.25, lean = 0, ja = 0.15, ph = p * TAU, rise = 1, rp = 0;
    if (an === 'stance') { sway = 0.22; ja = 0.15 + Math.max(0, wave(p)) * 0.12; rp = p; }
    if (an === 'run') { sway = 0.38; ph = p * TAU * 2; lean = 0.25; rp = p * 2; rise = 0.88; }
    if (an === 'swing') { const { k, up } = kbSwg(p); lean = -0.35 * up + Math.max(0, k) * 0.9; ja = 0.15 + up * 0.85 - Math.max(0, k) * 0.7; sway = 0.12; rp = p; }
    if (an === 'cast') { lean = -0.25 * p; ja = 0.15 + p * 0.9; sway = 0.3; rise = 1 + p * 0.12; rp = p; }
    s.segs.forEach((sg, i) => { const f = i / 10; sg.rotation.z = Math.sin(ph - i * 0.55) * sway * (0.3 + f); sg.rotation.x = (i === 0 ? 0.25 : 0) + (i > 5 ? lean * 0.22 : -0.05) + (i === 9 || i === 10 ? 0.25 : 0); sg.scale.y = rise; });
    s.head.rotation.x = 0.35 - lean * 0.2; s.jaw.rotation.x = ja;
    s.rings.forEach((rg, i) => { const k = (rp + i / 3) % 1; rg.scale.setScalar(0.8 + k * 0.7); rg.material.opacity = 0.5 * (1 - k); });
  }
};
} /* end of academy b block */
// ===== end of academy b =====
