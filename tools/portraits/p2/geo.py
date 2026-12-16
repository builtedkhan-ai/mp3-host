"""Geometry helpers in MakeHuman space (decimetres, y up, face toward +z).
Clothes are offset shells of the body; hair, brows, beards and fur are grown strands."""
import numpy as np
from scipy.spatial import cKDTree

def tris(F):
    T = []
    for f in F:
        for k in range(1, len(f) - 1): T.append((f[0], f[k], f[k + 1]))
    return np.array(T)

def vnormals(V, F):
    T = tris(F); n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
    N = np.zeros_like(V)
    for k in range(3): np.add.at(N, T[:, k], n)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)

def nz(p, seed, octv=((1.3, 1), (2.9, .5), (6.1, .25)), aniso=(1, 1, 1)):
    """cheap smooth noise: sum of random plane waves"""
    rs = np.random.RandomState(seed); out = 0
    for f, a in octv:
        for _ in range(4):
            k = rs.randn(3) * np.array(aniso); k = k / np.linalg.norm(k) * f
            out = out + a * np.sin(p @ k + rs.rand() * 6.283)
    return out / 2.5

class Body:
    def __init__(self, V, F):
        self.V, self.F = V, F
        self.N = vnormals(V, F)
        used = np.unique(np.concatenate([np.array(f) for f in F]))
        self.used = used
        self.tree = cKDTree(V[used])
        self.colliders = [(self.tree, V[used], self.N[used])]

    def add_collider(self, V, N):
        self.colliders.append((cKDTree(V), V, N))

    def push_out(self, P, off):
        """keep points at least `off` outside every collider surface (nearest-vertex normal test)"""
        for tree, CV, CN in self.colliders:
            d, i = tree.query(P)
            q, n = CV[i], CN[i]
            h = ((P - q) * n).sum(1)
            near = d < 0.8
            m = near & (h < off)
            P[m] += n[m] * (off - h[m])[:, None]
        return P

    def sample(self, mask, n, seed=1, F=None, V=None, N=None):
        """random points on the surface where mask(points, normals) > random"""
        V = self.V if V is None else V; F = self.F if F is None else F; NN = self.N if N is None else N
        T = tris(F); a, b, c = V[T[:, 0]], V[T[:, 1]], V[T[:, 2]]
        area = np.linalg.norm(np.cross(b - a, c - a), axis=1) / 2
        cen = (a + b + c) / 3; cn = NN[T].mean(1); cn /= np.linalg.norm(cn, axis=1, keepdims=True)
        w = np.clip(mask(cen, cn), 0, 1) * area
        if w.sum() <= 0: return np.zeros((0, 3)), np.zeros((0, 3))
        rs = np.random.RandomState(seed)
        k = rs.choice(len(T), n, p=w / w.sum())
        u, v = rs.rand(n), rs.rand(n); f = u + v > 1; u[f], v[f] = 1 - u[f], 1 - v[f]
        P = a[k] + (b[k] - a[k]) * u[:, None] + (c[k] - a[k]) * v[:, None]
        Nn = NN[T[k, 0]] * (1 - u - v)[:, None] + NN[T[k, 1]] * u[:, None] + NN[T[k, 2]] * v[:, None]
        return P, Nn / np.linalg.norm(Nn, axis=1, keepdims=True)

def grow(body, roots, nrm, length, steps, flow, lift=1.0, off=.03, seed=2, jitter=.15, curl=0):
    """grow strands; flow(P, t, roots) -> wanted direction. Returns (S, steps+1, 3)."""
    rs = np.random.RandomState(seed)
    L = np.broadcast_to(np.asarray(length, float), (len(roots),)).copy()
    P = roots + nrm * .005; d = nrm.copy(); out = [roots.copy()]
    ph = rs.rand(len(roots)) * 6.283
    for s in range(steps):
        t = (s + 1) / steps
        f = flow(P, t, roots)
        w = lift * (1 - t) ** 2
        d = d * .35 + f * .65 + nrm * w + rs.randn(*d.shape) * jitter * .2
        if curl:
            side = np.cross(d, nrm); side /= np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-6)
            d = d + side * np.sin(ph + t * 9) [:, None] * curl
        d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-9)
        P = P + d * (L / steps)[:, None]
        P = body.push_out(P, off)
        out.append(P.copy())
    return np.stack(out, 1)

def laplace(V, F, it=10, lam=.5, fixed=None):
    nb = [set() for _ in range(len(V))]
    for f in F:
        for k in range(len(f)):
            nb[f[k]].add(f[k - 1]); nb[f[k]].add(f[(k + 1) % len(f)])
    idx = np.array([j for i, s in enumerate(nb) for j in s]); row = np.array([i for i, s in enumerate(nb) for j in s])
    cnt = np.bincount(row, minlength=len(V)).astype(float)
    V = V.copy()
    for _ in range(it):
        acc = np.zeros_like(V); np.add.at(acc, row, V[idx])
        m = cnt > 0; avg = V.copy(); avg[m] = acc[m] / cnt[m, None]
        nv = V + lam * (avg - V)
        if fixed is not None: nv[fixed] = V[fixed]
        V = nv
    return V

def shell(body, facemask, offset, smooth=8, folds=0, seed=3, fold_aniso=(1, .15, 1)):
    """offset shell over body faces where facemask(centroids)>0. offset: f(P)->array"""
    V, F, N = body.V, body.F, body.N
    cen = np.array([V[f].mean(0) for f in F])
    keep = [f for f, m in zip(F, facemask(cen)) if m]
    used = np.unique(np.concatenate([np.array(f) for f in keep]))
    remap = -np.ones(len(V), int); remap[used] = np.arange(len(used))
    SF = [[remap[i] for i in f] for f in keep]
    P = V[used]; n = N[used]
    S = P + n * offset(P)[:, None]
    S = laplace(S, SF, it=smooth)
    SN = vnormals(S, SF)
    if folds:
        S = S + SN * (folds * nz(S, seed, octv=((2.2, 1), (4.7, .45), (9.0, .2)), aniso=fold_aniso))[:, None]
        SN = vnormals(S, SF)
    return S, SF, SN

def boundary_loops(F):
    from collections import defaultdict
    cnt = defaultdict(int)
    for f in F:
        for k in range(len(f)):
            e = tuple(sorted((f[k], f[(k + 1) % len(f)]))); cnt[e] += 1
    return [e for e, c in cnt.items() if c == 1]
