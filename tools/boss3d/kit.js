/* Measured: 3D kit for building boss and enemy bodies out of shapes (three.js, rendered by bake.js).
   Everything here is made from scratch: shapes, procedural textures, poses. */
import * as THREE from 'three';
export const T = THREE;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export { V3 };

/* ---------- seeded noise ---------- */
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash3(x, y, z, s) { let h = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function noise3(x, y, z, s = 1) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t, H = (i, j, k) => hash3(xi + i, yi + j, zi + k, s);
  return L(L(L(H(0, 0, 0), H(1, 0, 0), u), L(H(0, 1, 0), H(1, 1, 0), u), v), L(L(H(0, 0, 1), H(1, 0, 1), u), L(H(0, 1, 1), H(1, 1, 1), u), v), w) * 2 - 1;
}
export const fbm = (x, y, z, s = 1, o = 3) => { let a = 0, f = 1, m = 0.5; for (let i = 0; i < o; i++) { a += noise3(x * f, y * f, z * f, s + i) * m; f *= 2.1; m *= 0.5; } return a; };

/* ---------- procedural textures (canvas) ---------- */
const TEXC = {};
function hex(c) { c = new THREE.Color(c); return [c.r * 255, c.g * 255, c.b * 255]; }
/* kinds: grain (fine speckle), stone (blotches + cracks), metal (brushed + scratches), rust (patches), cloth (weave), flesh (mottled), wood (rings), scale */
export function tex(kind, base, seed = 1, rep = 1) {
  const key = kind + base + seed + rep; if (TEXC[key]) return TEXC[key];
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  const R = rng(seed * 97 + kind.length), b = hex(base);
  const im = g.createImageData(N, N), d = im.data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const nx = x / N * 6, ny = y / N * 6; let v = 0;
    const tile = (fx, fy, s, o) => { // tileable fbm
      const a = fbm(fx, fy, 0, s, o), b2 = fbm(fx - 6, fy, 0, s, o), c2 = fbm(fx, fy - 6, 0, s, o), d2 = fbm(fx - 6, fy - 6, 0, s, o);
      const u = x / N, w = y / N; return a * (1 - u) * (1 - w) + b2 * u * (1 - w) + c2 * (1 - u) * w + d2 * u * w; };
    if (kind === 'stone') v = tile(nx, ny, seed, 4) * 0.55 + (R() - 0.5) * 0.12;
    else if (kind === 'metal') v = tile(nx * 0.4, ny * 3, seed, 3) * 0.25 + (R() - 0.5) * 0.08;
    else if (kind === 'rust') { const r = tile(nx, ny, seed, 4); v = r * 0.5 + (R() - 0.5) * 0.1; }
    else if (kind === 'cloth') v = (((x >> 1) + (y >> 1)) % 2 ? 0.06 : -0.06) + tile(nx, ny, seed, 2) * 0.3;
    else if (kind === 'flesh') v = tile(nx * 1.5, ny * 1.5, seed, 4) * 0.45;
    else if (kind === 'wood') v = Math.sin((y / N * 40 + tile(nx, ny * 0.3, seed, 3) * 6)) * 0.18 + (R() - 0.5) * 0.06;
    else if (kind === 'scale') { const sx = (x % 16) - 8, sy = ((y + ((x >> 4) % 2) * 8) % 16) - 8; v = -Math.hypot(sx, sy * 1.3) / 20 + 0.2 + tile(nx, ny, seed, 2) * 0.2; }
    else v = (R() - 0.5) * 0.15 + tile(nx, ny, seed, 2) * 0.2;
    const i = (y * N + x) * 4, k = 1 + v;
    let r = b[0] * k, gg = b[1] * k, bb = b[2] * k;
    if (kind === 'rust') { const t = Math.max(0, v) * 1.4; r = r * (1 - t) + 120 * t; gg = gg * (1 - t) + 60 * t; bb = bb * (1 - t) + 30 * t; }
    d[i] = Math.max(0, Math.min(255, r)); d[i + 1] = Math.max(0, Math.min(255, gg)); d[i + 2] = Math.max(0, Math.min(255, bb)); d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  if (kind === 'stone' || kind === 'metal' || kind === 'rust') { // cracks / scratches
    g.globalAlpha = kind === 'stone' ? 0.35 : 0.18; g.strokeStyle = kind === 'stone' ? '#000' : '#fff'; g.lineWidth = kind === 'stone' ? 1.4 : 0.7;
    for (let k = 0; k < (kind === 'stone' ? 9 : 26); k++) { let x = R() * N, y = R() * N; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (R() - 0.5) * 40; y += (R() - 0.5) * (kind === 'metal' ? 8 : 40); g.lineTo(x, y); } g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (TEXC[key] = t);
}

/* ---------- materials ---------- */
/* m(color, opts): metal 0..1, rough 0..1, glow (emissive colour), gi (emissive strength), kind (texture), rep, flat, op (opacity) */
export function m(color, o = {}) {
  const p = { color: o.kind ? 0xffffff : color, metalness: o.metal ?? 0.1, roughness: o.rough ?? 0.75, flatShading: !!o.flat };
  if (o.kind) p.map = tex(o.kind, color, o.seed || 1, o.rep || 1);
  if (o.glow) { p.emissive = new THREE.Color(o.glow); p.emissiveIntensity = o.gi ?? 1.5; }
  if (o.op != null) { p.transparent = true; p.opacity = o.op; p.depthWrite = o.op > 0.6; }
  if (o.side) p.side = THREE.DoubleSide;
  return new THREE.MeshStandardMaterial(p);
}
export const glowM = (col, a = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: a < 1, opacity: a, blending: a < 1 ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: a >= 1 });

/* ---------- geometry ---------- */
export const G = {
  box: (w, h, d, s = 1) => new THREE.BoxGeometry(w, h, d, s, s, s),
  cyl: (rt, rb, h, seg = 16, hs = 1, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, hs, open),
  sph: (r, ws = 20, hs = 14) => new THREE.SphereGeometry(r, ws, hs),
  cap: (r, len, seg = 12) => new THREE.CapsuleGeometry(r, len, 6, seg),
  cone: (r, h, seg = 12) => new THREE.ConeGeometry(r, h, seg),
  tor: (r, t, rs = 8, ts = 18, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, rs, ts, arc),
  ico: (r, d = 1) => new THREE.IcosahedronGeometry(r, d),
  dod: (r) => new THREE.DodecahedronGeometry(r, 0),
  lathe: (pts, seg = 20) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg),
  tube: (pts, r, seg = 40, rs = 10, taper) => {
    const cu = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), g = new THREE.TubeGeometry(cu, seg, r, rs, false);
    if (taper) { const pos = g.attributes.position, n = new THREE.Vector3(); for (let i = 0; i <= seg; i++) { const f = taper(i / seg), c = cu.getPointAt(i / seg); for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j; n.fromBufferAttribute(pos, k).sub(c).multiplyScalar(f).add(c); pos.setXYZ(k, n.x, n.y, n.z); } } g.computeVertexNormals(); }
    return g; },
  ext: (shape2d, depth, bevel = 0.02) => { const s = new THREE.Shape(); shape2d.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1 }); g.translate(0, 0, -depth / 2); return g; },
};
/* push vertices along their normals by noise: rocks, flesh, wax, rubble */
export function lump(geo, amt, freq = 2, seed = 1) {
  geo = geo.index ? geo.toNonIndexed() : geo; geo = mergeV(geo);
  const p = geo.attributes.position, n = geo.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = fbm(v.x * freq, v.y * freq, v.z * freq, seed, 3) * amt; p.setXYZ(i, v.x + n.getX(i) * k, v.y + n.getY(i) * k, v.z + n.getZ(i) * k); }
  geo.computeVertexNormals(); return geo;
}
function mergeV(g) { // weld so lumps don't tear
  const p = g.attributes.position, map = new Map(), idx = [], np = [];
  for (let i = 0; i < p.count; i++) { const k = p.getX(i).toFixed(4) + ',' + p.getY(i).toFixed(4) + ',' + p.getZ(i).toFixed(4); let j = map.get(k); if (j == null) { j = np.length / 3; map.set(k, j); np.push(p.getX(i), p.getY(i), p.getZ(i)); } idx.push(j); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); o.setIndex(idx); o.computeVertexNormals(); return o;
}

/* ---------- scene graph helpers ---------- */
/* add(parent, geo, mat, [x,y,z], [rx,ry,rz], [sx,sy,sz]|s) */
export function add(par, geo, mat, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
  const o = new THREE.Mesh(geo, mat); o.position.set(...p); o.rotation.set(...r);
  if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s); par.add(o); return o;
}
export function grp(par, p = [0, 0, 0], r = [0, 0, 0]) { const o = new THREE.Group(); o.position.set(...p); o.rotation.set(...r); par.add(o); return o; }
/* a chain of torus links along points */
export function chain(par, pts, link, mat, twist = 0) {
  const cu = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), L = cu.getLength(), n = Math.max(2, Math.floor(L / (link * 1.55)));
  const g = grp(par), geo = G.tor(link * 0.55, link * 0.16, 6, 14);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, p = cu.getPointAt(t), tg = cu.getTangentAt(t), o = new THREE.Mesh(geo, mat);
    o.position.copy(p); o.scale.set(1, 1.45, 1);
    o.quaternion.setFromUnitVectors(V3(0, 1, 0), tg); o.rotateY((i % 2) * Math.PI / 2 + twist); g.add(o);
  }
  return g;
}
/* legs: a 2-bone limb; returns {root, knee, foot} joints to animate */
export function limb(par, at, len1, len2, r1, r2, mat, footGeo) {
  const root = grp(par, at); add(root, G.cap(r1, len1, 8), mat, [0, -len1 / 2, 0]);
  const knee = grp(root, [0, -len1, 0]); add(knee, G.sph(r1 * 1.05, 10, 8), mat);
  add(knee, G.cap(r2, len2, 8), mat, [0, -len2 / 2, 0]);
  const foot = grp(knee, [0, -len2, 0]); if (footGeo) add(foot, footGeo, mat);
  return { root, knee, foot };
}
export function eyes(par, pts, r, col) { const g = glowM(col); pts.forEach(p => add(par, G.sph(r, 10, 8), g, p)); }
/* additive halo card that always faces the camera (sprite) */
export function halo(par, p, size, col, a = 0.6) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color: col, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.position.set(...p); s.scale.setScalar(size); par.add(s); return s;
}
export const S = Math.sin, Cc = Math.cos, PI = Math.PI, TAU = Math.PI * 2;
/* helpers for poses: p = phase 0..1 of the animation; w = 2*PI*p */
export const wave = (p, k = 1, o = 0) => Math.sin((p * k + o) * TAU);
