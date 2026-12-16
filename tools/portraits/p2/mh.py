"""MakeHuman base mesh + targets (CC0, makehumancommunity/makehuman) -> numpy arrays.
build(spec) returns verts (N,3, MakeHuman units: decimetres, y up, face toward +z), and the mesh topology."""
import os, numpy as np
MH = os.environ.get('MHDATA', '/home/user/w/faces-dl/mh/makehuman/data')
_base = None
def base():
    global _base
    if _base: return _base
    V, VT, F, FT, G = [], [], [], [], []; g = None
    for ln in open(os.path.join(MH, '3dobjs/base.obj')):
        if ln.startswith('v '): V.append([float(x) for x in ln.split()[1:4]])
        elif ln.startswith('vt '): VT.append([float(x) for x in ln.split()[1:3]])
        elif ln.startswith('g '): g = ln.split()[1]
        elif ln.startswith('f '):
            p = [w.split('/') for w in ln.split()[1:]]
            F.append([int(a[0]) - 1 for a in p]); FT.append([int(a[1]) - 1 for a in p]); G.append(g)
    _base = dict(v=np.array(V, np.float64), vt=np.array(VT), f=F, ft=FT, g=G)
    return _base
_tc = {}
def target(name):
    if name in _tc: return _tc[name]
    p = os.path.join(MH, 'targets', name + ('' if name.endswith('.target') else '.target'))
    idx, d = [], []
    for ln in open(p):
        if ln[0] in '#\n': continue
        s = ln.split(); idx.append(int(s[0])); d.append([float(x) for x in s[1:4]])
    _tc[name] = (np.array(idx, int), np.array(d).reshape(-1, 3))
    return _tc[name]
def tri(v, names):
    """slider 0..1 over 3 names (min, avg, max) -> weights"""
    if v < .5: return {names[0]: 1 - v / .5, names[1]: v / .5}
    return {names[1]: 1 - (v - .5) / .5, names[2]: (v - .5) / .5}
def agew(a):
    if a < .1875: return {'baby': 1 - a / .1875, 'child': a / .1875}
    if a < .5: return {'child': 1 - (a - .1875) / .3125, 'young': (a - .1875) / .3125}
    return {'young': 1 - (a - .5) / .5, 'old': (a - .5) / .5}
def years_to_age(y):
    return (y - 1) / 48 if y < 25 else .5 + (y - 25) / 130
def build(spec):
    B = base(); V = B['v'].copy()
    def add(name, w):
        if abs(w) < 1e-4: return
        try: i, d = target(name)
        except FileNotFoundError: return
        if len(i): V[i] += d * w
    gen = spec.get('gender', .5); G = {'female': 1 - gen, 'male': gen}
    A = agew(years_to_age(spec.get('years', 25)))
    M = tri(spec.get('muscle', .5), ['minmuscle', 'averagemuscle', 'maxmuscle'])
    W = tri(spec.get('weight', .5), ['minweight', 'averageweight', 'maxweight'])
    race = spec.get('race', {'caucasian': 1})
    for g, gw in G.items():
        for a, aw in A.items():
            for m, mw in M.items():
                for w, ww in W.items():
                    add('macrodetails/universal-%s-%s-%s-%s' % (g, a, m, w), gw * aw * mw * ww)
                    h = spec.get('height', .5)
                    if h != .5:
                        add('macrodetails/height/%s-%s-%s-%s-%s' % (g, a, m, w, 'maxheight' if h > .5 else 'minheight'), gw * aw * mw * ww * abs(h - .5) * 2)
                    pr = spec.get('proportions', .5)
                    add('macrodetails/proportions/%s-%s-%s-%s-idealproportions' % (g, a, m, w), gw * aw * mw * ww * pr)
            for r, rw in race.items():
                add('macrodetails/%s-%s-%s' % (r, g, a), rw * gw * aw)
    for name, w in spec.get('t', {}).items():
        add(name, w)
    ex = spec.get('ex', {})
    for name, w in ex.items():
        for r, rw in race.items():
            add('expression/units/%s/%s' % (r, name), w * rw)
    return V
