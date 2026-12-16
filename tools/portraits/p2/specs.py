"""Part Two cast for the portrait renders: body sliders, colours and a dress_<id>(X, R) per character.
X is render.Ctx (posed MakeHuman body, eye centre X.E, head top/chin), R is the render module."""
import numpy as np
import geo

# ---------- shared pieces
def _sc(X):
    s = (X.top - X.chin) / 2.05
    ch = (X.chin - X.E[1]) / s
    cl = (X.V[X.gv('joint-l-clavicle')].mean(0)[1] - X.E[1]) / s
    return s, ch, (-1.9 - ch) / (cl - ch)

def rel(X, P):
    """head-local coords: eye centre at 0, head top-to-chin = 2.05; below the chin the neck is
    rescaled so the collarbone always sits at y = -1.9 (garment lines then fit every body)"""
    s, ch, f = _sc(X)
    r = (np.asarray(P, float) - X.E) / s
    y = r[..., 1]; r[..., 1] = np.where(y < ch, ch + (y - ch) * f, y)
    return r

def ab(X, r):
    s, ch, f = _sc(X)
    r = np.array(r, float); y = r[..., 1]; r[..., 1] = np.where(y < ch, ch + (y - ch) / f, y)
    return X.E + r * s

def scalp_mask(X, front=.62, recede=.25, nape=-1.25, side=-.05, ear=True):
    def m(P, N):
        r = rel(X, P); x, y, z = r[:, 0], r[:, 1], r[:, 2]
        yth = np.interp(-z, [-.5, .3, .7, 1.0, 1.4, 1.6], [front, front, .2 + side, -.1 + side, nape + .35, nape])
        yth = yth + np.where(z > -.6, recede * (np.abs(x) / .7) ** 2, 0)
        ok = (y > yth).astype(float)
        if ear:
            e = (np.abs(x) > .62) & (y < .2) & (y > -.75) & (z < -.45) & (z > -1.45)
            ok[e] = 0
        return ok
    return m

def brows(X, R, col, thick=1.0, lift=0, seed=5, n=1100, ln=.12, arch=.0):
    def m(P, N):
        r = rel(X, P); x, y, z = np.abs(r[:, 0]), r[:, 1], r[:, 2]
        yc = .19 + lift + arch * np.exp(-((x - .3) / .12) ** 2) - .08 * ((x - .3) / .3) ** 2
        return ((x > .06) & (x < .5) & (np.abs(y - yc) < .045 * thick) & (z > -.25)).astype(float)
    P, N = X.body.sample(m, n, seed)
    def flow(Q, t, roots):
        s = np.sign(roots[:, 0]); d = np.stack([s * 1.0, .35 - np.abs(roots[:, 0] - X.E[0]) * .9, np.zeros(len(s))], 1)
        return d / np.linalg.norm(d, axis=1, keepdims=True)
    S = geo.grow(X.body, P, N, ln, 4, flow, lift=.1, off=.004, seed=seed, jitter=.1)
    R.strands('brows', S, .00016, .00006, R.m_hair(col, .5, .1))

def lashes(X, R, col, ln=.08, seed=6):
    k = (X.top - X.chin) / 2.05
    for side in ('l', 'r'):
        idx = X.gv('helper-%s-eye' % side); C = X.V[idx]; c = C.mean(0); Rr = np.linalg.norm(C - c, axis=1).max()
        def m(P, N, c=c, Rr=Rr):
            d = P - c; r = np.linalg.norm(d, axis=1)
            return ((r > Rr * .97) & (r < Rr * 1.12) & (d[:, 2] > Rr * .35) & (d[:, 1] > Rr * .05)).astype(float)
        P, N = X.body.sample(m, 170, seed)
        if not len(P): continue
        d = P - c; out = d / np.linalg.norm(d, axis=1, keepdims=True)
        def flow(Q, t, roots, out=out):
            f = out + np.array([0, .9, .5]) * t; return f / np.linalg.norm(f, axis=1, keepdims=True)
        S = geo.grow(X.body, P, out, ln * k, 4, flow, lift=0, off=.002, seed=seed, jitter=.05)
        R.strands('lash' + side, S, .00012, .00004, R.m_hair(col, .5, .05))

def scalp_roots(X, mask, n, seed=7):
    return X.body.sample(mask, n, seed)

def hair_flow_to(target_fn, along=.6):
    def flow(Q, t, roots):
        T = target_fn(Q, roots); d = T - Q
        return d / np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-6)
    return flow

def bun_hair(X, R, col, bun=(0, .55, -1.9), size=.42, n=11000, seed=11, rough=.3, loose=0, emit=0, front=.55, recede=.2):
    k = (X.top - X.chin) / 2.05
    B = ab(X, bun)
    P, N = X.body.sample(scalp_mask(X, front=front, recede=recede, nape=-1.2), n, seed)
    L = np.linalg.norm(P - B, axis=1) * 1.25
    flow = hair_flow_to(lambda Q, r: B + (r - B) * .0)
    S = geo.grow(X.body, P, N, L, 14, flow, lift=.5, off=.055 * k, seed=seed, jitter=.06 + loose)
    mat = R.m_hair(col, rough, .12, emit)
    R.strands('hair', S, .00045, .00025, mat)
    # the bun: wound strands on a squashed sphere
    rs = np.random.RandomState(seed + 1); m = 1800; K = 40
    th0 = rs.rand(m) * 6.283; ph = rs.rand(m) * 3.14; tt = np.linspace(0, 1, K)
    rad = size * k * (.75 + .25 * rs.rand(m))
    th = th0[:, None] + tt[None] * (2.5 + rs.rand(m)[:, None])
    phi = ph[:, None] + np.sin(tt[None] * 3 + th0[:, None]) * .5
    pts = np.stack([np.sin(phi) * np.cos(th), np.cos(phi) * .8, np.sin(phi) * np.sin(th) * .75], -1) * rad[:, None, None]
    pts = pts + B
    R.strands('bun', pts, .0005, .0004, mat)
    X.body.add_collider(pts.reshape(-1, 3), (pts - B).reshape(-1, 3) / np.maximum(np.linalg.norm((pts - B).reshape(-1, 3), axis=1, keepdims=True), 1e-6))
    return B

def short_hair(X, R, col, ln=.22, n=16000, seed=13, back=(0, -.4, -2.6), front=.62, recede=.3, rough=.4, lift=.5, off=.03, jit=.12):
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(scalp_mask(X, front=front, recede=recede, nape=-1.15), n, seed)
    T = ab(X, back)
    flow = hair_flow_to(lambda Q, r: T + (Q - X.E) * np.array([1.4, .4, 0]))
    S = geo.grow(X.body, P, N, ln * k, 6, flow, lift=lift, off=off * k, seed=seed, jitter=jit)
    R.strands('hair', S, .0005, .0002, R.m_hair(col, rough, .15))

def long_hair(X, R, col, ln=4.5, n=14000, seed=17, part=0.0, rough=.35, front=.62, fall=1.0, spread=.25, emit=0):
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(scalp_mask(X, front=front, recede=.15, nape=-1.25), n, seed)
    rs = np.random.RandomState(seed)
    L = ln * k * (.8 + .4 * rs.rand(n))
    def flow(Q, t, roots):
        r = rel(X, roots); s = np.where(r[:, 0] - part >= 0, 1, -1)
        q = rel(X, Q)
        infront = np.clip((q[:, 2] + .75) / .5, 0, 1)        # still in front of the ears
        high = np.clip((q[:, 1] - .2) / .8, 0, 1)
        back = infront * 1.2 + high * .3
        down = (1 - infront) * fall + .25
        d = np.stack([s * (.35 + .5 * infront) + q[:, 0] * spread, -down * 1.3 - .1, -back - .15], 1)
        return d / np.linalg.norm(d, axis=1, keepdims=True)
    S = geo.grow(X.body, P, N, L, 22, flow, lift=.35, off=.035 * k, seed=seed, jitter=.08)
    R.strands('hair', S, .0005, .0003, R.m_hair(col, rough, .15, emit))

def beard(X, R, col, ln=1.6, n=9000, seed=19, moust=True, rough=.4):
    k = (X.top - X.chin) / 2.05
    def m(P, N):
        r = rel(X, P); x, y, z = r[:, 0], r[:, 1], r[:, 2]
        jaw = (y < -.55) & (y > -1.55) & (z > -1.05) & (np.abs(x) < .72)
        cheek = (y < -.25) & (np.abs(x) > .42) & (z > -1.0) & (z < -.15) & (y > -1.4)
        lip = (y < -.62) & (y > -.82) & (np.abs(x) < .33) & (z > -.1) if moust else np.zeros_like(x, bool)
        mouth = (y < -.82) & (y > -1.02) & (np.abs(x) < .24) & (z > -.05)
        neck = (y < -1.4) & (z > -1.0) & (y > -2.0) & (np.abs(x) < .6)
        return ((jaw | cheek | lip | neck) & ~mouth).astype(float)
    P, N = X.body.sample(m, n, seed)
    rs = np.random.RandomState(seed); r = rel(X, P)
    L = ln * k * np.clip(.35 + (-.4 - r[:, 1]) * .6, .25, 1.2) * (.8 + .4 * rs.rand(n))
    def flow(Q, t, roots):
        rr = rel(X, roots); d = np.stack([-rr[:, 0] * .35, -1 + 0 * rr[:, 0], .35 + 0 * rr[:, 0]], 1)
        return d / np.linalg.norm(d, axis=1, keepdims=True)
    S = geo.grow(X.body, P, N, L, 14, flow, lift=.5, off=.02 * k, seed=seed, jitter=.12, curl=.15)
    R.strands('beard', S, .0005, .0002, R.m_hair(col, rough, .12))

def cloth(X, R, name, mask, off, col, smooth=8, folds=.04, thick=.06, mat=None, seed=3, aniso=(1, .15, 1), sub=1, collide=True):
    S, SF, SN = geo.shell(X.body, mask, off, smooth=smooth, folds=folds, seed=seed, fold_aniso=aniso)
    ob = R.mesh(name, S, SF, mat=mat or R.m_cloth(col), sub=sub)
    if thick: R.solidify(ob, thick * .1)
    if collide: X.body.add_collider(S, SN)
    return S, SF, SN

def m_rel(X, f):
    return lambda C: f(rel(X, C))

def fur(X, R, S, SF, SN, col, mask, n=20000, ln=.35, seed=23, down=.7, rough=.6):
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(mask, n, seed, F=SF, V=S, N=SN)
    def flow(Q, t, roots):
        d = np.zeros_like(Q); d[:, 1] = -1; return d
    S2 = geo.grow(X.body, P, N, ln * k, 5, flow, lift=1.2 - down, off=.01, seed=seed, jitter=.5, curl=.2)
    R.strands('fur', S2, .0009, .0002, R.m_hair(col, rough, .25))

# neck / garment line helpers (relative coords)
def below_neck(r, front=-2.0, back=-1.45, low=-6.5):
    x, y, z = r[:, 0], r[:, 1], r[:, 2]
    yl = np.where(z > -.9, front - .0 * x, back)
    return (y < yl + .25 * (np.abs(x) > 1.0)) & (y > low)

def neck_slice(X, y):
    V = X.body.V[X.body.used]
    s = V[(np.abs(V[:, 1] - y) < .06) & (np.abs(V[:, 0]) < 1.0) & (V[:, 2] > -1.2)]
    cx, cz = (s[:, 0].max() + s[:, 0].min()) / 2, (s[:, 2].max() + s[:, 2].min()) / 2
    return np.array([cx, y, cz]), (s[:, 0].max() - s[:, 0].min()) / 2, (s[:, 2].max() - s[:, 2].min()) / 2

def collar(X, R, ry0, ry1, col, off=.12, flare=(.6, .15), gap=0, rows=10, seg=72, thick=.05, mat=None, tilt=.25, name='collar', ry_front=None):
    """tube around the neck from rel height ry0 (low) to ry1 (high); flare = extra radius at bottom, top.
    gap: open angle (radians) at the front. tilt: front edge lower than back by this (rel)."""
    k = (X.top - X.chin) / 2.05
    Vt, Ft = [], []
    ang = np.linspace(gap / 2, 2 * np.pi - gap / 2, seg) if gap else np.linspace(0, 2 * np.pi, seg, endpoint=False)
    for i in range(rows):
        t = i / (rows - 1)
        ry = ry0 + (ry1 - ry0) * t
        c, rx, rz = neck_slice(X, ab(X, [0, ry, 0])[1])
        fl = flare[0] * (1 - t) ** 2 + flare[1] * t ** 2
        front = np.cos(ang)  # angle 0 = front (+z)
        yy = ab(X, np.stack([0 * front, ry - tilt * (1 + front) / 2 * (1 - .3 * t), 0 * front], 1))[:, 1]
        x = c[0] + np.sin(ang) * (rx + off + fl)
        z = c[2] + np.cos(ang) * (rz + off + fl)
        Vt.extend(np.stack([x, yy, z], 1))
    n = len(ang)
    for i in range(rows - 1):
        for j in range(n if not gap else n - 1):
            a, b = i * n + j, i * n + (j + 1) % n
            Ft.append([a, b, b + n, a + n])
    Vt = np.array(Vt)
    ob = R.mesh(name, Vt, Ft, mat=mat or R.m_cloth(col), sub=2)
    R.solidify(ob, thick * .1)
    N = geo.vnormals(Vt, Ft); X.body.add_collider(Vt, -N if (N[:, 2].mean() < 0 and False) else N)
    return Vt

def band(X, R, pts_rel, width, col, off=.04, thick=.04, mat=None, name='band', sub=2, twist_up=None):
    """ribbon lying on the surface through points given in rel coords"""
    k = (X.top - X.chin) / 2.05
    P = ab(X, pts_rel)
    # resample smoothly
    from scipy.interpolate import splprep, splev
    tck, _ = splprep(P.T, s=0, k=min(3, len(P) - 1)); P = np.array(splev(np.linspace(0, 1, 60), tck)).T
    for _ in range(3): P = X.body.push_out(P, off * k)
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    _, idx = X.body.tree.query(P); Nn = X.body.N[X.body.used][idx]
    for tr, CV, CN in X.body.colliders[1:]:
        d, i = tr.query(P); m = d < .3; Nn[m] = CN[i[m]]
    S = np.cross(T, Nn); S /= np.linalg.norm(S, axis=1, keepdims=True)
    w = width * k / 2
    V = np.concatenate([P - S * w, P + S * w]); n = len(P)
    F = [[i, i + 1, n + i + 1, n + i] for i in range(n - 1)]
    ob = R.mesh(name, V, F, mat=mat or R.m_cloth(col), sub=sub)
    if thick: R.solidify(ob, thick * .1)
    X.body.add_collider(P, Nn)
    return P

def tube(X, R, pts_rel, radius, col, mat=None, name='tube', off=0.0, n=40):
    k = (X.top - X.chin) / 2.05
    P = ab(X, pts_rel)
    from scipy.interpolate import splprep, splev
    tck, _ = splprep(P.T, s=0, k=min(3, len(P) - 1)); P = np.array(splev(np.linspace(0, 1, n), tck)).T
    if off:
        for _ in range(3): P = X.body.push_out(P, off * k)
    import bpy
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius * k * .1; cu.bevel_resolution = 3
    sp = cu.splines.new('POLY'); sp.points.add(len(P) - 1)
    B = R.bl(P)
    for i, p in enumerate(B): sp.points[i].co = (p[0], p[1], p[2], 1)
    cu.materials.append(mat or R.m_cloth(col))
    ob = bpy.data.objects.new(name, cu); bpy.context.scene.collection.objects.link(ob)
    return P


def hood(X, R, col, off=.28, peak=.3, rx=.66, ry=.98, cy=-.12, low=-3.6, mat=None, thick=.07, folds=.05, smooth=14, back=.25):
    k = (X.top - X.chin) / 2.05
    def fm(C):
        r = rel(X, C); x, y, z = r[:, 0], r[:, 1], r[:, 2]
        face = (z > -.85) & ((x / rx) ** 2 + ((y - cy) / ry) ** 2 < 1)
        return (y > low) & ~face & (np.abs(x) < 3.2)
    def offs(P):
        r = rel(X, P)
        return (off + peak * np.clip(r[:, 1] - .5, 0, 1) + back * np.clip(-r[:, 2] - 1.2, 0, 1) * np.clip(r[:, 1] + .5, 0, 1)) * k
    return cloth(X, R, 'hood', fm, offs, col, smooth=smooth, folds=folds, thick=thick, mat=mat)

def cloak(X, R, col, off=.26, top=-1.25, low=-6.5, openw=.55, mat=None, thick=.08, folds=.07, name='cloak'):
    k = (X.top - X.chin) / 2.05
    def fm(C):
        r = rel(X, C); x, y, z = r[:, 0], r[:, 1], r[:, 2]
        yl = np.where(z > -.8, top - .5, top)
        opening = (z > -.7) & (np.abs(x) < openw + .25 * np.clip(-y - 2.2, 0, 3)) & (y < top - .4)
        return (y < yl) & (y > low) & ~opening
    return cloth(X, R, name, fm, lambda P: np.full(len(P), off * k), col, folds=folds, thick=thick, mat=mat)

def top(X, R, col, off=.07, front=-1.9, back=-1.35, mat=None, folds=.03, name='top', thick=.04):
    k = (X.top - X.chin) / 2.05
    return cloth(X, R, name, m_rel(X, lambda r: below_neck(r, front, back)), lambda P: np.full(len(P), off * k), col,
                 folds=folds, thick=thick, mat=mat)

def box(X, R, center_rel, size, col, mat=None, name='box', rot=0, taper=.7):
    """small trapezoid block (a weight)"""
    k = (X.top - X.chin) / 2.05
    c = ab(X, center_rel); w, h, d = np.array(size) * k
    c = X.body.push_out(c[None].copy(), d * .6)[0]
    V = []; F = []
    for yy, s in ((-h / 2, 1), (h / 2, taper)):
        for xx, zz in ((-w, -d), (w, -d), (w, d), (-w, d)):
            V.append([xx * s / 2, yy, zz / 2])
    V = np.array(V) + c
    F = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]]
    ob = R.mesh(name, V, F, mat=mat or R.m_flat(col, .35), sub=0, smooth=False)
    m = ob.modifiers.new('bev', 'BEVEL'); m.width = .002; m.segments = 2
    return c

def chain(X, R, pts, col, name='chain'):
    return tube(X, R, pts, .03, col, mat=R.m_flat(col, .3, metal=.9), name=name, off=.02)

# ---------- the twelve
CAST = []
FEM = {'forehead/forehead-scale-vert-decr': .4, 'chin/chin-width-decr': .35, 'eyes/l-eye-scale-incr': .15, 'eyes/r-eye-scale-incr': .15,
       'nose/nose-scale-horiz-decr': .2, 'mouth/mouth-upperlip-volume-incr': .2, 'head/head-oval': .3, 'chin/chin-prominent-decr': .2}
def C(**k):
    t = {'neck/neck-scale-vert-decr': .6}; t.update(k['mh'].get('t', {})); k['mh']['t'] = t
    if k['mh'].get('gender', .5) < .3:
        t = dict(FEM); t.update(k['mh'].get('t', {})); k['mh']['t'] = t
        k.setdefault('lids', '#5e4038'); k.setdefault('lidAmt', .55); k.setdefault('fem', True)
    CAST.append(k); return k
OPEN = {'eye-left-opened-up': .3, 'eye-right-opened-up': .3}
def ex(**k): d = dict(OPEN); d.update(k); return d

C(id='p2_tamsin', mh={'gender': 0, 'years': 30, 'weight': .45, 'muscle': .45, 'race': {'caucasian': .9, 'asian': .1},
   't': {'forehead/forehead-scale-vert-decr': .5, 'nose/nose-scale-horiz-decr': .3, 'nose/nose-point-up': .2, 'chin/chin-width-decr': .3,
         'eyes/l-eye-height2-decr': .2, 'eyes/r-eye-height2-decr': .2, 'mouth/mouth-scale-horiz-decr': .2, 'cheek/l-cheek-bones-incr': .4, 'cheek/r-cheek-bones-incr': .4}},
  ex=ex(**{'mouth-compression': .1}), skin='#e8c9ae', eye='#8b939c', lips='#b97a6e', yaw=16, light={'side': 1})
def dress_p2_tamsin(X, R):
    brows(X, R, '#2a201c', thick=.5, arch=.04, n=650)
    bun_hair(X, R, '#2a1f1b', bun=(0, 1.2, -1.25), size=.42, front=.5, recede=.12, rough=.4, loose=.05)
    top(X, R, '#6f7278', front=-1.75, mat=R.m_cloth('#6a6d73', .8, .3))
    collar(X, R, -1.7, -1.3, '#f3f1ea', off=.05, flare=(.2, 0), tilt=.3, mat=R.m_cloth('#eeece5', .7, .2), name='band')
    cloak(X, R, '#7d8087', off=.42, top=-1.3, openw=.4, mat=R.m_cloth('#73767d', .85, .35), folds=.1)
    collar(X, R, -1.75, -1.2, '#7d8087', off=.3, flare=(.6, .25), gap=1.3, tilt=.3, mat=R.m_cloth('#6f7279', .85, .35), name='cloakcollar')
    chain(X, R, [[-.5, -1.5, -.8], [-.32, -2.0, -.1], [0, -2.35, .1], [.32, -2.0, -.1], [.5, -1.5, -.8]], '#c9c4b8')
    X.marks = {'weight': box(X, R, (0, -2.6, .2), (.36, .4, .2), '#f6f4ee', mat=R.m_flat('#f4f2ec', .45))}

C(id='p2_mercer', mh={'gender': 1, 'years': 42, 'muscle': .7, 'weight': .4, 'race': {'caucasian': 1},
   't': {'forehead/forehead-scale-vert-decr': .5, 'chin/chin-width-incr': .4, 'head/head-square': .5, 'cheek/l-cheek-bones-incr': .5, 'cheek/r-cheek-bones-incr': .5,
         'nose/nose-hump-incr': .4, 'eyes/l-eye-height2-decr': .3, 'eyes/r-eye-height2-decr': .3}},
  ex=ex(**{'mouth-compression': .3, 'eyebrows-left-down': .25, 'eyebrows-right-down': .25}),
  skin='#d2ab8b', eye='#aeb8c2', yaw=-18, wrinkle=.25, light={'side': -1})
def dress_p2_mercer(X, R):
    brows(X, R, '#4f4c49', thick=.7, n=900)
    short_hair(X, R, '#6f7073', ln=.16, front=.64)
    cloth(X, R, 'coat', m_rel(X, lambda r: below_neck(r, -1.55, -1.0)), lambda P: np.full(len(P), .16), '#55585f',
          folds=.05, thick=.08, mat=R.m_cloth('#4b4e55', .8, .25))
    collar(X, R, -1.6, -1.05, '#e9e8e2', off=.03, flare=(.25, .0), tilt=.2, name='shirt', mat=R.m_cloth('#ecebe5', .7, .2))
    collar(X, R, -1.75, -.85, '#4b4e55', off=.16, flare=(.55, .18), gap=1.1, tilt=.35, mat=R.m_cloth('#464950', .8, .25))
    # the white hook-sword's grip over his shoulder
    tube(X, R, [[1.55, -2.6, -1.6], [1.75, -1.2, -1.5], [1.9, .1, -1.4], [2.05, .55, -1.3], [1.75, .85, -1.25], [1.5, .6, -1.25]], .07, '#f2f1ec',
         mat=R.m_flat('#f2f1ec', .35), name='hook')

C(id='p2_sallow', mh={'gender': 0, 'years': 84, 'weight': .3, 'muscle': .2, 'height': .3, 'race': {'caucasian': 1},
   't': {'forehead/forehead-scale-vert-decr': .5, 'head/head-round': .5, 'nose/nose-scale-horiz-decr': .35, 'nose/nose-point-down': .3,
         'eyes/l-eye-scale-incr': .2, 'eyes/r-eye-scale-incr': .2, 'mouth/mouth-scale-horiz-decr': .25, 'cheek/l-cheek-volume-decr': .6, 'cheek/r-cheek-volume-decr': .6,
         'mouth/mouth-lowerlip-volume-decr': .5, 'mouth/mouth-upperlip-volume-decr': .5, 'eyes/l-eye-bag-incr': .6, 'eyes/r-eye-bag-incr': .6, 'chin/chin-width-decr': .3}},
  ex=ex(**{'mouth-depression': .2, 'eyebrows-left-inner-up': .3, 'eyebrows-right-inner-up': .3}),
  skin='#e0c3ab', eye='#6b7381', lips='#a5726a', yaw=-12, wrinkle=.6, light={'side': -1, 'keyCol': '#ffe6c4'},
  paint={'grade': {'sat': .85}})
def dress_p2_sallow(X, R):
    brows(X, R, '#d8d2c8', thick=.6, n=900)
    bun_hair(X, R, '#bdb8b0', bun=(0, 1.0, -1.35), size=.36, rough=.45, loose=.08)
    top(X, R, '#2b3b5c', front=-1.6, mat=R.m_cloth('#2b3b5c', .8, .3))
    collar(X, R, -1.65, -1.25, '#2b3b5c', off=.04, flare=(.15, 0), tilt=.2, mat=R.m_cloth('#283756', .8, .3), name='neck')
    cloak(X, R, '#7d6c59', off=.42, top=-1.25, openw=.12, mat=R.m_cloth('#7a6956', .95, .5, knit=170), folds=.07, name='shawl')
    collar(X, R, -1.8, -1.3, '#7d6c59', off=.35, flare=(.5, .2), gap=.7, tilt=.45, mat=R.m_cloth('#75644f', .95, .5, knit=170), name='shawlcollar')

C(id='p2_crane', mh={'gender': 1, 'years': 52, 'weight': .15, 'muscle': .35, 'height': .7, 'race': {'caucasian': 1},
   't': {'head/head-oval': .5, 'head/head-scale-horiz-decr': .3, 'cheek/l-cheek-volume-decr': .9, 'cheek/r-cheek-volume-decr': .9,
         'cheek/l-cheek-bones-incr': .7, 'cheek/r-cheek-bones-incr': .7, 'nose/nose-scale-vert-incr': .4, 'nose/nose-width1-decr': .5,
         'nose/nose-hump-incr': .6, 'mouth/mouth-scale-horiz-decr': .2, 'mouth/mouth-upperlip-volume-decr': .7, 'mouth/mouth-lowerlip-volume-decr': .6,
         'eyes/l-eye-height2-decr': .4, 'eyes/r-eye-height2-decr': .4, 'chin/chin-prominent-incr': .4}},
  ex=ex(**{'mouth-compression': .4, 'eyebrows-left-down': .4, 'eyebrows-right-down': .4, 'nose-compression': .2}),
  skin='#e6d2c0', eye='#cfe0e8', lips='#b08a80', yaw=22, wrinkle=.4, light={'side': 1, 'keyCol': '#f4f4ff', 'rim': 1.3},
  scalp=None, paint={'grade': {'sat': .85, 'high': [1.0, 1.0, 1.0]}})
def dress_p2_crane(X, R):
    brows(X, R, '#b8a690', thick=.5, n=800)
    top(X, R, '#f1efe9', front=-1.55, back=-1.1, mat=R.m_cloth('#eeece6', .75, .3), off=.12, folds=.05)
    collar(X, R, -1.6, -1.15, '#f1efe9', off=.1, flare=(.35, .05), gap=.9, tilt=.5, mat=R.m_cloth('#ebe9e3', .75, .3))
    # red trim down the robe's crossed front
    band(X, R, [[-1.0, -1.7, -.7], [-.55, -2.2, -.05], [.05, -2.9, .2], [.35, -3.6, .2], [.5, -4.6, .1]], .16, '#a3262a', off=.17,
         mat=R.m_cloth('#9e2328', .6, .3), name='trim')
    # the pole of his cutting-blade behind him
    tube(X, R, [[-1.9, -4.5, -1.7], [-1.95, -1.0, -1.7], [-2.0, 1.6, -1.7]], .07, '#8a7a66', mat=R.m_cloth('#5f5348', .6, .1), name='pole')
    tube(X, R, [[-2.0, 1.55, -1.7], [-1.9, 1.95, -1.68], [-1.6, 2.3, -1.66]], .09, '#e9f1f5', mat=R.m_flat('#e4ecf0', .2, .6), name='blade')

C(id='p2_ulla', mh={'gender': 0, 'years': 12, 'weight': .55, 'race': {'caucasian': .8, 'asian': .2},
   't': {'nose/nose-point-up': .4, 'nose/nose-scale-horiz-incr': .1, 'cheek/l-cheek-volume-incr': .4, 'cheek/r-cheek-volume-incr': .4,
         'chin/chin-width-incr': .2, 'mouth/mouth-scale-horiz-incr': .2}},
  ex=ex(**{'mouth-corner-puller': .55, 'eyebrows-left-down': .2, 'eyebrows-right-down': .2, 'eye-left-slit': .1, 'eye-right-slit': .1}),
  skin='#f0d2b8', eye='#4f86b5', lips='#c77f72', cheek='#e88f80', cheekAmt=.3, yaw=-16, light={'side': -1},
  paint={'grade': {'sat': 1.05}})
def dress_p2_ulla(X, R):
    brows(X, R, '#a8875a', thick=.55, lift=.02, n=650)
    # fringe peeking out of the hood
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(scalp_mask(X, front=.55, recede=.1), 5000, 31)
    r = rel(X, P); keep = (r[:, 2] > -.75) & (r[:, 1] < 1.0); P, N = P[keep], N[keep]
    S = geo.grow(X.body, P, N, .45 * k, 8, lambda Q, t, rr: np.tile([0, -1, .35], (len(Q), 1)) / 1.06, lift=.4, off=.03 * k, seed=3, jitter=.2)
    R.strands('fringe', S, .0005, .0002, R.m_hair('#e4c98e', .35, .2))
    top(X, R, '#8c6b47', front=-1.6, mat=R.m_cloth('#86663f', .9, .4), off=.2, folds=.07)
    S, SF, SN = hood(X, R, '#8c6b47', off=.32, peak=.25, rx=.7, ry=1.0, cy=-.1, mat=R.m_cloth('#86663f', .9, .4))
    def rim(C, Nn):
        r = rel(X, C); e = (r[:, 0] / .7) ** 2 + ((r[:, 1] + .1) / 1.0) ** 2
        return ((e < 2.6) & (r[:, 2] > -1.2)).astype(float)
    fur(X, R, S, SF, SN, '#e2d3b3', rim, n=26000, ln=.38, down=.4)

C(id='p2_brannoch', mh={'gender': 1, 'years': 70, 'weight': .6, 'muscle': .7, 'race': {'caucasian': 1},
   't': {'nose/nose-scale-horiz-incr': .4, 'nose/nose-volume-incr': .4, 'nose/nose-hump-incr': .3, 'head/head-square': .4,
         'eyes/l-eye-bag-incr': .5, 'eyes/r-eye-bag-incr': .5, 'forehead/forehead-scale-vert-decr': .3}},
  ex=ex(**{'eyebrows-left-down': .5, 'eyebrows-right-down': .5, 'mouth-compression': .2}),
  skin='#dcb79a', eye='#4b5b6b', yaw=13, wrinkle=.55, light={'side': 1, 'keyCol': '#ffe2bf'})
def dress_p2_brannoch(X, R):
    brows(X, R, '#e6e3dc', thick=1.2, n=2000, ln=.2)
    top(X, R, '#5c4130', front=-1.7, mat=R.m_cloth('#5a3f2e', .9, .3), off=.1)
    S, SF, SN = cloak(X, R, '#4b3121', off=.38, top=-1.2, openw=.6, mat=R.m_cloth('#3f2a1d', .95, .3), folds=.08)
    fur(X, R, S, SF, SN, '#4a301f', lambda C, Nn: np.ones(len(C)), n=60000, ln=.5, down=.6, rough=.7)
    long_hair(X, R, '#c9c7c2', ln=3.2, n=12000, part=0.0, front=.75, rough=.42)
    beard(X, R, '#cfcdc8', ln=1.9, n=12000)

C(id='p2_oke', mh={'gender': 0, 'years': 35, 'weight': .35, 'muscle': .55, 'race': {'african': 1},
   't': {'head/head-oval': .4, 'cheek/l-cheek-bones-incr': .8, 'cheek/r-cheek-bones-incr': .8, 'chin/chin-prominent-incr': .3,
         'eyes/l-eye-height2-decr': .2, 'eyes/r-eye-height2-decr': .2, 'mouth/mouth-lowerlip-volume-incr': .4, 'mouth/mouth-upperlip-volume-incr': .3,
         'nose/nose-scale-horiz-decr': .2, 'chin/chin-width-decr': .3}},
  ex=ex(**{'mouth-compression': .2, 'eyebrows-left-down': .12, 'eyebrows-right-down': .12}),
  skin='#6b4731', eye='#2b2521', lips='#5a3529', lids='#3d2a20', cheek='#7a4535', ears='#5a3428', yaw=-22, wrinkle=.15,
  sss=.1, scalp=(.15, .3, .3), scalpCol='#3a2a22', light={'side': -1, 'k': 1.25, 'rim': 1.6, 'rimCol': '#c8d4ff'},
  paint={'scars': [((.0, .62), (.22, .45)), ((.18, -.55), (.32, -.2))], 'grade': {'sat': .78}})
def dress_p2_oke(X, R):
    brows(X, R, '#151210', thick=.55, n=700)
    top(X, R, '#19191d', front=-1.7, mat=R.m_cloth('#1b1b20', .85, .4), off=.08, folds=.05)
    # wound neck wrap
    for i in range(5):
        collar(X, R, -1.75 + i * .13, -1.62 + i * .13, '#55555d', off=.06 + .015 * (i % 2), flare=(.12 - .02 * i, .05), tilt=.15 + .04 * (i % 3),
               mat=R.m_cloth('#4e4e57', .9, .4), rows=4, name='wrap%d' % i)
    band(X, R, [[1.0, -1.65, -1.3], [.8, -2.2, -.3], [.1, -3.0, .1], [-.7, -3.9, .0], [-1.2, -4.6, -.3]], .3, '#2a2420', off=.12,
         mat=R.m_cloth('#2b2420', .55, .1), name='strap')

C(id='p2_fen', mh={'gender': 1, 'years': 8, 'weight': .3, 'race': {'african': .45, 'caucasian': .3, 'asian': .25},
   't': {'nose/nose-point-up': .3, 'eyes/l-eye-scale-incr': .3, 'eyes/r-eye-scale-incr': .3, 'chin/chin-width-decr': .3}},
  ex=ex(**{'eye-left-opened-up': .6, 'eye-right-opened-up': .6, 'eyebrows-left-inner-up': .5, 'eyebrows-right-inner-up': .5, 'mouth-open': .08}),
  skin='#b38c6b', eye='#3b3531', lips='#9a6656', yaw=10, pitch=-4, light={'side': 1, 'k': .9, 'keyCol': '#fff4e6', 'fill': .6},
  paint={'pupils': 1.5})
def dress_p2_fen(X, R):
    brows(X, R, '#1f1b19', thick=.6, n=700)
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(scalp_mask(X, front=.55, recede=.2), 9000, 41)
    rs = np.random.RandomState(4)
    S = geo.grow(X.body, P, N, .3 * k * (.6 + .8 * rs.rand(len(P))), 6,
                 lambda Q, t, rr: (lambda d: d / np.linalg.norm(d, axis=1, keepdims=True))(rel(X, Q) - np.array([0, -.6, -.4]) + np.array([0, .5, -.35]) + rs.randn(len(Q), 3) * .2),
                 lift=.8, off=.03 * k, seed=4, jitter=.4)
    R.strands('hair', S, .0007, .0002, R.m_hair('#1f1b19', .45, .1))
    top(X, R, '#2b2b31', front=-1.8, mat=R.m_cloth('#2b2b31', .95, .4), off=.12, folds=.08)
    collar(X, R, -1.85, -1.45, '#4b4b53', off=.12, flare=(.3, .08), tilt=.25, mat=R.m_cloth('#45454d', .95, .4), rows=6)

C(id='p2_maud', mh={'gender': 0, 'years': 40, 'weight': .4, 'race': {'caucasian': 1},
   't': {'head/head-oval': .5, 'nose/nose-scale-horiz-decr': .3, 'nose/nose-greek-incr': .3, 'mouth/mouth-upperlip-volume-incr': .2,
         'eyes/l-eye-scale-incr': .15, 'eyes/r-eye-scale-incr': .15, 'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3}},
  ex=ex(**{'mouth-corner-puller': .25, 'eyebrows-left-inner-up': .15, 'eyebrows-right-inner-up': .15}),
  deflate=-1.65, skin='#ead6c6', eye='#dfe6ea', milky=.7, lips='#c09087', yaw=-7, wrinkle=.15,
  light={'side': -1, 'keyCol': '#f2f5ff', 'fillCol': '#e6ecff', 'fill': 1.6, 'rimCol': '#ffffff', 'rim': 1.4},
  paint={'grade': {'sat': .8, 'shadow': [.95, .98, 1.06], 'high': [1.02, 1.02, 1.02]}})
def dress_p2_maud(X, R):
    brows(X, R, '#9d958d', thick=.45, n=600)
    long_hair(X, R, '#a8a098', ln=3.8, n=15000, part=.08, front=.65, spread=.1, fall=1.3)
    top(X, R, '#f5f3ef', front=-1.6, mat=R.m_cloth('#f2f0ec', .8, .4), off=.1, folds=.06)
    collar(X, R, -1.7, -1.3, '#dfdbd3', off=.12, flare=(.25, .05), gap=1.4, tilt=.35, mat=R.m_cloth('#e2ded6', .8, .4))
    cloak(X, R, '#f5f3ef', off=.36, top=-1.5, openw=.7, mat=R.m_cloth('#ece9e3', .85, .45), folds=.1)

C(id='p2_hester', mh={'gender': 0, 'years': 34, 'weight': .55, 'muscle': .55, 'race': {'caucasian': 1},
   't': {'nose/nose-scale-horiz-incr': .2, 'nose/nose-point-width-incr': .3, 'cheek/l-cheek-volume-incr': .3, 'cheek/r-cheek-volume-incr': .3,
         'chin/chin-width-incr': .3, 'mouth/mouth-scale-horiz-incr': .15}},
  ex=ex(**{'mouth-corner-puller': .3, 'mouth-compression': .15, 'eyebrows-left-down': .1}),
  deflate=-1.8, skin='#f2daa9', eye='#ffe9a1', glowEyes=3.0, lips='#c99a6e', yaw=18, glow='#ffd98a', glowS=.25,
  light={'side': 1, 'keyCol': '#ffe7b0', 'fillCol': '#ffd98a', 'fill': 2, 'rimCol': '#ffe39a', 'rim': 1.8},
  paint={'glowFx': '#ffe7a6', 'grade': {'sat': .9}})
def dress_p2_hester(X, R):
    brows(X, R, '#6b5032', thick=.55, n=700)
    bun_hair(X, R, '#8b6b41', bun=(0, 1.2, -1.2), size=.4, loose=.12, emit=.15)
    top(X, R, '#d9c171', front=-1.75, mat=R.m_cloth('#d4bb6b', .85, .4, emit=.12), off=.08)
    collar(X, R, -1.85, -1.4, '#fff1b9', off=.1, flare=(.6, .1), gap=.9, tilt=.7, mat=R.m_cloth('#fbefc0', .8, .4, emit=.15), rows=6, name='kerchief')
    for sx in (1, -1):
        band(X, R, [[sx * .85, -2.0, -.7], [sx * .82, -2.4, -.3], [sx * .75, -3.2, -.1], [sx * .7, -4.3, -.1]], .3, '#fff1b9', off=.12,
             mat=R.m_cloth('#f7ecc4', .8, .4, emit=.12), name='strap%d' % sx)

C(id='p2_pruner', mh={'gender': 1, 'years': 38, 'weight': .5, 'muscle': .75, 'race': {'caucasian': .7, 'asian': .3},
   't': {'chin/chin-width-incr': .5, 'head/head-rectangular': .4, 'nose/nose-scale-horiz-incr': .2, 'nose/nose-flaring-incr': .3,
         'eyes/l-eye-height2-decr': .4, 'eyes/r-eye-height2-decr': .4, 'mouth/mouth-scale-horiz-incr': .1}},
  ex=ex(**{'eyebrows-left-down': .6, 'eyebrows-right-down': .6, 'mouth-compression': .3}),
  skin='#d3b395', eye='#7b8189', yaw=-24, wrinkle=.3, light={'side': -1, 'k': 1.1, 'rim': 1.2},
  paint={'grade': {'sat': .8}})
def dress_p2_pruner(X, R):
    brows(X, R, '#3a332e', thick=1.0)
    beard(X, R, '#4a4038', ln=.07, n=7000, moust=True)
    top(X, R, '#4b4d51', front=-1.6, mat=R.m_cloth('#4b4d51', .8, .3))
    hood(X, R, '#6b6d71', off=.3, peak=.45, rx=.62, ry=.95, cy=-.15, mat=R.m_cloth('#64666a', .85, .35), back=.4)
    tube(X, R, [[-1.35, -2.8, -1.7], [-1.55, -1.2, -1.7], [-1.75, -.1, -1.6], [-1.6, .35, -1.5], [-1.35, .15, -1.5]], .07, '#f5f5f1',
         mat=R.m_flat('#f3f3ef', .3), name='hook')

C(id='p2_keeper', mh={'gender': .5, 'years': 45, 'weight': .3, 'race': {'caucasian': .7, 'asian': .3},
   't': {'head/head-oval': .6, 'nose/nose-scale-horiz-decr': .4, 'nose/nose-scale-vert-incr': .2, 'mouth/mouth-scale-horiz-decr': .3,
         'mouth/mouth-lowerlip-volume-decr': .4, 'mouth/mouth-upperlip-volume-decr': .5, 'cheek/l-cheek-volume-decr': .5, 'cheek/r-cheek-volume-decr': .5,
         'eyes/l-eye-scale-incr': .2, 'eyes/r-eye-scale-incr': .2}},
  ex=ex(), skin='#e5d9d1', eye='#f3f7f9', glowEyes=4.0, milky=.4, lips='#c6aba3', yaw=0, sss=.3,
  light={'side': 1, 'keyCol': '#eef3ff', 'fillCol': '#dfe8ff', 'fill': 1.4, 'under': 25, 'underCol': '#cfe6ff', 'rim': .8},
  paint={'grade': {'sat': .6, 'shadow': [.92, .97, 1.1], 'high': [1.0, 1.02, 1.04]}})
def dress_p2_keeper(X, R):
    brows(X, R, '#d9d5cf', thick=.5, n=700)
    top(X, R, '#efefeb', front=-1.6, mat=R.m_cloth('#ebebe7', .8, .4))
    hood(X, R, '#efefeb', off=.26, peak=.55, rx=.6, ry=.95, cy=-.12, mat=R.m_cloth('#eeeeea', .85, .45), back=.5)
    collar(X, R, -1.9, -1.35, '#c9cdd1', off=.24, flare=(.4, .1), gap=0, tilt=.4, mat=R.m_cloth('#c5c9cd', .8, .35), rows=6)

# ---------- academy opening (Dec 16): five faces, same pipeline. Looks follow the cast block of src/js/story/academy-a.js
def _uniform(X, R, trim='#3a6ab0'):
    top(X, R, '#6a7280', front=-1.75, mat=R.m_cloth('#646b78', .85, .3), off=.08)
    collar(X, R, -1.75, -1.3, trim, off=.1, flare=(.3, .06), gap=1.2, tilt=.35, mat=R.m_cloth(trim, .8, .3), rows=6, name='trim')

C(id='ka_kestrel', mh={'gender': 0, 'years': 36, 'weight': .4, 'muscle': .35, 'race': {'caucasian': .85, 'asian': .15},
   't': {'nose/nose-scale-vert-incr': .2, 'nose/nose-width1-decr': .3, 'eyes/l-eye-height2-decr': .25, 'eyes/r-eye-height2-decr': .25,
         'mouth/mouth-scale-horiz-decr': .15, 'cheek/l-cheek-volume-decr': .3, 'cheek/r-cheek-volume-decr': .3, 'chin/chin-prominent-incr': .2}},
  ex=ex(**{'eyebrows-left-inner-up': .2, 'eyebrows-right-inner-up': .2, 'mouth-compression': .1}),
  skin='#e8c4a4', eye='#6a7a6a', lips='#b07a6c', yaw=-14, wrinkle=.12, light={'side': -1, 'keyCol': '#ffeccf'})
def dress_ka_kestrel(X, R):
    brows(X, R, '#4a3c32', thick=.5, n=650)
    bun_hair(X, R, '#3e3028', bun=(0, 1.15, -1.3), size=.42, front=.55, recede=.12, rough=.4, loose=.08)
    top(X, R, '#3a4250', front=-1.7, mat=R.m_cloth('#38404d', .85, .3))
    collar(X, R, -1.7, -1.25, '#c8b890', off=.05, flare=(.2, 0), tilt=.25, mat=R.m_cloth('#c4b48c', .75, .25), name='band')
    cloak(X, R, '#2f3540', off=.4, top=-1.3, openw=.5, mat=R.m_cloth('#2d333d', .9, .4), folds=.08)

C(id='ka_coyle', mh={'gender': 1, 'years': 55, 'weight': .6, 'muscle': .8, 'race': {'caucasian': .6, 'african': .25, 'asian': .15},
   't': {'head/head-square': .6, 'chin/chin-width-incr': .5, 'nose/nose-scale-horiz-incr': .3, 'nose/nose-flaring-incr': .2,
         'eyes/l-eye-height2-decr': .5, 'eyes/r-eye-height2-decr': .5, 'forehead/forehead-scale-vert-incr': .3, 'neck/neck-scale-horiz-incr': .5}},
  ex=ex(**{'eyebrows-left-down': .5, 'eyebrows-right-down': .5, 'mouth-compression': .4}),
  skin='#c89a78', eye='#4a5a6a', yaw=20, wrinkle=.45, scalp=None, light={'side': 1, 'k': 1.05, 'rim': 1.3},
  paint={'grade': {'sat': .85}})
def dress_ka_coyle(X, R):
    brows(X, R, '#3a3430', thick=1.1, n=1000)
    beard(X, R, '#2a2522', ln=.22, n=9000, moust=True)
    top(X, R, '#2e3a4a', front=-1.55, mat=R.m_cloth('#2b3646', .85, .3), off=.1)
    collar(X, R, -1.75, -.95, '#2e3a4a', off=.18, flare=(.5, .15), gap=1.0, tilt=.35, mat=R.m_cloth('#29333f', .85, .3), name='coatcollar')
    collar(X, R, -1.6, -1.35, '#b8a060', off=.05, flare=(.15, 0), tilt=.2, mat=R.m_cloth('#b09858', .6, .2), rows=4, name='braidband')

C(id='ka_thorne', mh={'gender': 1, 'years': 17, 'weight': .3, 'muscle': .45, 'height': .7, 'race': {'caucasian': 1},
   't': {'head/head-oval': .4, 'nose/nose-scale-vert-incr': .2, 'nose/nose-width1-decr': .4, 'chin/chin-prominent-incr': .3,
         'cheek/l-cheek-bones-incr': .5, 'cheek/r-cheek-bones-incr': .5, 'mouth/mouth-upperlip-volume-decr': .3, 'eyes/l-eye-height2-decr': .2, 'eyes/r-eye-height2-decr': .2}},
  ex=ex(**{'mouth-compression': .15, 'eyebrows-left-down': .1}),
  skin='#f2d6bc', eye='#8ab8e8', lips='#c08a80', yaw=-20, pitch=3, light={'side': -1, 'rimCol': '#cfe4ff', 'rim': 1.4},
  paint={'grade': {'sat': .9}})
def dress_ka_thorne(X, R):
    brows(X, R, '#b8a478', thick=.5, n=650)
    short_hair(X, R, '#b8a46e', ln=.28, front=.66, back=(.8, -.2, -2.6), lift=.6, jit=.1)
    _uniform(X, R)
    tube(X, R, [[1.15, -4.2, .1], [1.2, -2.0, 0], [1.25, .2, -.1], [1.28, 1.3, -.1]], .09, '#8a6a4a', mat=R.m_cloth('#7a5c40', .6, .2), name='staff')
    tube(X, R, [[1.28, 1.3, -.1], [1.3, 1.55, -.1]], .16, '#bfe0ff', mat=R.m_flat('#bfe0ff', .2), name='cap')

C(id='ka_haddow', mh={'gender': 1, 'years': 15, 'weight': .4, 'muscle': .3, 'race': {'caucasian': 1},
   't': {'head/head-round': .4, 'nose/nose-point-up': .4, 'nose/nose-scale-horiz-decr': .1, 'eyes/l-eye-scale-incr': .2, 'eyes/r-eye-scale-incr': .2,
         'mouth/mouth-scale-horiz-incr': .2, 'cheek/l-cheek-volume-incr': .3, 'cheek/r-cheek-volume-incr': .3, 'ears/l-ear-flap-incr': .4, 'ears/r-ear-flap-incr': .4}},
  ex=ex(**{'mouth-corner-puller': .45, 'eyebrows-left-inner-up': .25, 'eyebrows-right-inner-up': .25, 'eye-left-opened-up': .5, 'eye-right-opened-up': .5}),
  skin='#f0caa8', eye='#6a8a5a', lips='#c4857a', yaw=12, freckles=1, light={'side': 1, 'keyCol': '#fff0dc'},
  paint={'grade': {'sat': 1.0}})
def dress_ka_haddow(X, R):
    brows(X, R, '#6a3018', thick=.7, n=750, lift=.03)
    k = (X.top - X.chin) / 2.05
    P, N = X.body.sample(scalp_mask(X, front=.62, recede=.2), 11000, 43)
    rs = np.random.RandomState(9)
    S = geo.grow(X.body, P, N, .34 * k * (.6 + .8 * rs.rand(len(P))), 6,
                 lambda Q, t, rr: (lambda d: d / np.linalg.norm(d, axis=1, keepdims=True))(rel(X, Q) * np.array([.6, 0, .3]) + np.array([0, 1.0, .25]) + rs.randn(len(Q), 3) * .35),
                 lift=.9, off=.03 * k, seed=9, jitter=.45)
    R.strands('hair', S, .0007, .0002, R.m_hair('#7a3a22', .45, .12))
    _uniform(X, R)

C(id='ka_langley', mh={'gender': 1, 'years': 17, 'weight': .55, 'muscle': .6, 'race': {'caucasian': .6, 'asian': .2, 'african': .2},
   't': {'head/head-rectangular': .4, 'chin/chin-width-incr': .4, 'nose/nose-hump-incr': .3, 'eyes/l-eye-height2-decr': .4, 'eyes/r-eye-height2-decr': .4,
         'mouth/mouth-scale-horiz-incr': .1, 'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3}},
  ex=ex(**{'mouth-corner-puller': .2, 'eyebrows-left-down': .35, 'eyebrows-right-down': .1}),
  skin='#e6b896', eye='#7a5a3a', lips='#b07866', yaw=24, light={'side': 1, 'keyCol': '#ffeccc', 'rimCol': '#ffb070', 'rim': 1.3},
  paint={'grade': {'sat': .95}})
def dress_ka_langley(X, R):
    brows(X, R, '#2a1e18', thick=.9, n=900)
    short_hair(X, R, '#140e0b', ln=.2, front=.6, back=(-.6, -.4, -2.6), lift=.45)
    _uniform(X, R, trim='#3a6ab0')
