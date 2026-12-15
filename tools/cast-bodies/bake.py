#!/usr/bin/env python3
"""Bake fight bodies for the cast from Flare's avatar art (flarerpg.org, CC-BY-SA 3.0, Clint Bellanger and the Flare team).

Needs a checkout of https://github.com/flareteam/flare-game (only mods/fantasycore/images/avatar,
mods/fantasycore/animations/avatar). Usage:
    python3 tools/cast-bodies/bake.py /path/to/flare-game [id ...]
Reads outfits.json next to this file; writes src/assets/cast/<id>.webp and src/js/sprites/cast-bodies.js.
Each character: 8 directions, frames for stance/run/swing/cast, packed like Ren's sheet:
fr[anim][frame][dir] = [x, y, w, h, ox, oy] (draw at feet + (ox, oy))."""
import sys, os, json, colorsys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
FG = os.path.join(sys.argv[1], 'mods', 'fantasycore') if len(sys.argv) > 1 else '/tmp/fg/mods/fantasycore'
ONLY = set(sys.argv[2:])
SCALE = 0.56
ANIMS = [('stance', 4), ('run', 8), ('swing', 4), ('cast', 4)]
ORDER = {0: 'main feet legs hands chest off head', 1: 'main feet legs hands chest off head', 2: 'main feet legs hands chest off head',
         3: 'feet legs hands chest off head main', 4: 'feet legs hands chest off head main', 5: 'feet legs hands chest off head main',
         6: 'feet legs hands main chest head off', 7: 'main feet legs hands chest head off'}
DEFAULT = {'chest': 'default_chest', 'legs': 'default_legs', 'feet': 'default_feet', 'hands': 'default_hands'}
SKIN_LAYERS = ('default_', 'head_', 'cloth_sandals', 'cloth_shirt', 'leather_hood', 'mage_hood', 'chain_coif', 'plate_helm')
REF_SKIN = np.array([166, 111, 67], float)

_cache = {}
def sheet(sex, name):
    k = (sex, name)
    if k in _cache: return _cache[k]
    for sx in ([sex, 'female'] if sex == 'female_dark' else [sex]):
        p = os.path.join(FG, 'images', 'avatar', sx, name + '.png')
        if os.path.exists(p):
            img = Image.open(p).convert('RGBA')
            an, cur = {}, None
            for ln in open(os.path.join(FG, 'animations', 'avatar', sx, name + '.txt')):
                ln = ln.strip()
                if ln.startswith('['): cur = ln[1:-1]; an[cur] = {}
                elif ln.startswith('frame=') and cur:
                    v = list(map(int, ln[6:].split(','))); an[cur][(v[0], v[1])] = v[2:]
            _cache[k] = (img, an); return _cache[k]
    raise SystemExit('No Flare layer %s/%s' % (sex, name))

def hexrgb(c):
    c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], float)

def recolor(im, name, o):
    """o: skin, hair, cloth, metal, keepGold. Shading is kept; only the hue/value of each material moves."""
    if not o: return im
    a = np.asarray(im).astype(float); rgb = a[..., :3] / 255.0
    mx = rgb.max(-1); mn = rgb.min(-1); v = mx; s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6.0
    vis = a[..., 3] > 0
    skin = vis & (s > .5) & (h > .02) & (h < .12) & any(name.startswith(p) for p in SKIN_LAYERS)
    skin |= vis & (s > .54) & (s < .66) & (h > .05) & (h < .09) & (v > .22) & (o.get('noskin') is None) & (not name.startswith('mage_'))
    gold = vis & (h > .085) & (h < .18) & (s > .45) & (v > .38)
    out = a.copy()
    if 'skin' in o:
        k = hexrgb(o['skin']) / REF_SKIN
        out[skin, :3] = np.clip(a[skin, :3] * k, 0, 255)
    if 'hair' in o and name.startswith('head_'):
        m = vis & ~skin; t = v[m] / 0.17
        out[m, :3] = np.clip(hexrgb(o['hair'])[None, :] * np.clip(.3 + .7 * t, .15, 1.9)[:, None], 0, 255)
    rest = vis & ~skin & ~(gold if o.get('keepGold') else np.zeros_like(vis))
    if name.startswith('head_'): rest = np.zeros_like(vis)
    if 'cloth' in o:
        m = rest & (s > o.get('sat', .12))
        if m.any():
            ref = np.median(v[m]); t = v[m] / max(ref, .05)
            out[m, :3] = np.clip(hexrgb(o['cloth'])[None, :] * (np.clip(t, .12, 1.6) ** .9)[:, None], 0, 255)
    if 'metal' in o:
        m = rest & (s <= o.get('sat', .12))
        out[m, :3] = np.clip(a[m, :3] * (hexrgb(o['metal']) / 170.0)[None, :], 0, 255)
    if 'gold' in o:
        m = vis & gold & ~skin
        ref = np.median(v[m]) if m.any() else .6
        out[m, :3] = np.clip(hexrgb(o['gold'])[None, :] * np.clip(v[m] / ref, .2, 1.6)[:, None], 0, 255)
    return Image.fromarray(out.astype(np.uint8), 'RGBA')

def layers_of(fit):
    sex = fit['sex']; L = []
    for slot in ('head', 'chest', 'legs', 'feet', 'hands', 'main', 'off'):
        v = fit.get(slot)
        if v is None and slot in DEFAULT: v = [DEFAULT[slot], {}]
        if v is None: continue
        if isinstance(v, str): v = [v, {}]
        name, o = v[0], dict(v[1]) if len(v) > 1 else {}
        if 'skin' in fit and 'skin' not in o: o['skin'] = fit['skin']
        if slot == 'head' and 'hair' in fit and 'hair' not in o: o['hair'] = fit['hair']
        lsex = o.pop('sex', sex)
        L.append((slot, lsex, name, o, o.pop('dy', 0)))
    return L

def compose(fit, anim, i, d, L, rc):
    S = 360; c = Image.new('RGBA', (S, S)); ax, ay = S // 2, 290
    src_anim = fit.get('castAnim', 'cast') if anim == 'cast' else anim
    for slot in ORDER[d].split():
        for (sl, sex, name, o, dy) in L:
            if sl != slot: continue
            img, an = sheet(sex, name); f = an.get(src_anim, {}).get((i, d))
            if not f or f[2] == 0: continue
            x, y, w, h, ox, oy = f
            key = (sex, name, src_anim, i, d)
            if key not in rc: rc[key] = recolor(img.crop((x, y, x + w, y + h)), name, o)
            c.alpha_composite(rc[key], (ax - ox, ay - oy + dy))
    ca = np.asarray(c).copy(); sh = (ca[..., 3] < 200) & (ca[..., :3].max(-1) < 40); ca[sh] = 0
    c = Image.fromarray(ca, 'RGBA')
    bb = c.getbbox()
    if not bb: return None
    sc = SCALE * fit.get('scale', 1)
    x0, y0 = bb[0], bb[1]
    cr = c.crop(bb)
    w, h = max(1, round(cr.width * sc)), max(1, round(cr.height * sc))
    # premultiplied resize to avoid dark fringes
    arr = np.asarray(cr).astype(float); al = arr[..., 3:4] / 255.0; arr[..., :3] *= al
    pm = Image.fromarray(arr.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
    p = np.asarray(pm).astype(float); al = np.maximum(p[..., 3:4], 1) / 255.0
    p[..., :3] = np.clip(p[..., :3] / al, 0, 255); p[p[..., 3] < 3] = 0
    return Image.fromarray(p.astype(np.uint8), 'RGBA'), (x0 - ax) * sc, (y0 - ay) * sc

def bake(cid, fit):
    L = layers_of(fit); rc = {}; frames = []
    for anim, n in ANIMS:
        for i in range(n):
            for d in range(8):
                r = compose(fit, anim, i, d, L, rc)
                frames.append((anim, i, d, r))
    # shelf pack, tallest first
    W = 1024; order = sorted(range(len(frames)), key=lambda k: -(frames[k][3][0].height if frames[k][3] else 0))
    pos = {}; x = y = sh = 0
    for k in order:
        r = frames[k][3]
        if not r: continue
        im = r[0]
        if x + im.width > W: x = 0; y += sh + 1; sh = 0
        pos[k] = (x, y); x += im.width + 1; sh = max(sh, im.height)
    H = y + sh
    atlas = Image.new('RGBA', (W, H))
    fr = {}
    for k, (anim, i, d, r) in enumerate(frames):
        fr.setdefault(anim, [[None] * 8 for _ in range(dict(ANIMS)[anim])])
        if not r: fr[anim][i][d] = [0, 0, 1, 1, 0, 0]; continue
        im, ox, oy = r; px, py = pos[k]; atlas.alpha_composite(im, (px, py))
        fr[anim][i][d] = [px, py, im.width, im.height, round(ox, 1), round(oy, 1)]
    os.makedirs(os.path.join(REPO, 'src', 'assets', 'cast'), exist_ok=True)
    out = os.path.join(REPO, 'src', 'assets', 'cast', cid + '.webp')
    atlas.save(out, 'WEBP', quality=76, method=6, alpha_quality=80)
    print(cid, atlas.size, os.path.getsize(out) // 1024, 'KB')
    return fr

def main():
    fits = json.load(open(os.path.join(HERE, 'outfits.json')))
    jsf = os.path.join(REPO, 'src', 'js', 'sprites', 'cast-bodies.js')
    old = {}
    if os.path.exists(jsf):
        t = open(jsf).read(); i = t.find('/*DATA*/') + 8; j = t.find('/*END*/')
        if i > 7 and j > i: old = json.loads(t[i:j])
    data = {}
    for cid, fit in fits.items():
        if cid.startswith('_'): continue
        if ONLY and cid not in ONLY and cid in old: data[cid] = old[cid]; continue
        fr = bake(cid, fit)
        data[cid] = {'u': 'cast/' + cid + '.webp', 'k': round(fit.get('k', 1), 3), 'w': fit.get('w', 'none'), 'fr': fr}
    with open(jsf, 'w') as f:
        f.write('/* Cast fight bodies: Flare (flarerpg.org) avatar art by Clint Bellanger and the Flare team, CC-BY-SA 3.0.\n'
                '   Dressed, recoloured and baked per character by tools/cast-bodies/bake.py. Sheets load on demand from en/cast/. */\n'
                '(function(){var A=window.ASC=window.ASC||{};A.CASTB=/*DATA*/' + json.dumps(data, separators=(',', ':')) + '/*END*/;})();\n')

if __name__ == '__main__':
    main()
