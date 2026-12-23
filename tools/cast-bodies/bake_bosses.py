#!/usr/bin/env python3
"""Bake the monster bosses' fight bodies from free 3D-rendered Flare-style monsters.

Sources (all CC-BY-SA; credits in Settings > Credits):
  - Flare (flarerpg.org) enemy art by Clint Bellanger and the Flare team: fantasycore + empyrean_campaign mods
    of https://github.com/flareteam/flare-game (images/enemies, animations/enemies).
  - "Wolf monsters animated" by Danimal, base model by Micket, fur textures by Poss (opengameart.org/content/wolf-monsters-animated).
  - Flare-format monsters from the Flare mod github.com/igorko/flare-mod-noname (CC-BY-SA 3.0): put its new_game_mod
    folder (or a link to it) inside the flare-game mods folder. The horse and werewolf are by Vwolfdog (opengameart.org).
Usage:
    python3 tools/cast-bodies/bake_bosses.py /path/to/flare-game /path/to/wolfs-folder [boss_id ...]
Reads bosses.json; writes src/assets/cast/b_<boss>.webp and src/js/sprites/boss-bodies.js."""
import sys, os, json
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
FG = os.path.join(sys.argv[1], 'mods') if len(sys.argv) > 1 else '/tmp/fg/mods'
WOLF = sys.argv[2] if len(sys.argv) > 2 else '/tmp/dl/wolf/x'
ONLY = set(sys.argv[3:])
MODS = ['fantasycore', 'empyrean_campaign', 'new_game_mod']
ANIMS = [('stance', 4), ('run', 8), ('swing', 4), ('cast', 4)]
FALLBACK = {'cast': ['shoot', 'swing', 'stance'], 'swing': ['stance'], 'run': ['stance']}

def find(rel, pref):
    for m in [pref] + MODS:
        p = os.path.join(FG, m, rel)
        if os.path.exists(p): return p
    raise FileNotFoundError(rel)

_c = {}
def load(src):
    """Returns (images, anims) where anims[name] = {'n': count, (i, d): ([x,y,w,h,ox,oy], key)}."""
    if src in _c: return _c[src]
    if src.startswith('wolf:'):
        name = src[5:]; im = Image.open(os.path.join(WOLF, name + '.png')).convert('RGBA'); an = {}; cur = None
        for ln in open(os.path.join(WOLF, name + '.txt')):
            ln = ln.strip()
            if ln.startswith('['): cur = ln[1:-1]; an[cur] = {}
            elif ln.startswith('position=') and cur: an[cur]['pos'] = int(ln[9:])
            elif ln.startswith('frames=') and cur: an[cur]['n'] = int(ln[7:])
        for a in an.values():
            for i in range(a.get('n', 0)):
                for d in range(8): a[(i, d)] = ([(a['pos'] + i) * 128, d * 128, 128, 128, 64, 96], '')
        _c[src] = ({'': im}, an); return _c[src]
    mod, name = src.split('/')
    imgs, an, cur, inc, rs, ro = {}, {}, None, None, None, (0, 0)
    for ln in open(os.path.join(FG, mod, 'animations', 'enemies', name + '.txt'), encoding='utf-8-sig'):
        ln = ln.strip()
        if ln.startswith('INCLUDE '): inc = ln[8:].strip()
        elif ln.startswith('render_size='): rs = tuple(map(int, ln[12:].split(',')))
        elif ln.startswith('render_offset='): ro = tuple(map(int, ln[14:].split(',')))
        elif ln.startswith('position=') and cur: an[cur]['pos'] = int(ln[9:])
        elif ln.startswith('image='):
            v = ln[6:].split(','); imgs[v[1] if len(v) > 1 else ''] = Image.open(find(v[0], mod)).convert('RGBA')
        elif ln.startswith('['): cur = ln[1:-1]; an[cur] = {}
        elif ln.startswith('frames=') and cur: an[cur]['n'] = int(ln[7:])
        elif ln.startswith('frame=') and cur:
            v = ln[6:].split(','); an[cur][(int(v[0]), int(v[1]))] = (list(map(int, v[2:8])), v[8] if len(v) > 8 else '')
    if rs:   # grid sheets (one cell per frame, a row per direction): frame = position + i
        for a in an.values():
            if 'pos' in a and not any(isinstance(k, tuple) for k in a):
                for i in range(a.get('n', 0)):
                    for d in range(8): a[(i, d)] = ([(a['pos'] + i) * rs[0], d * rs[1], rs[0], rs[1], ro[0], ro[1]], '')
    _c[src] = (imgs, an); return _c[src]

def get(src, anim, i, d):
    imgs, an = load(src)
    for a in [anim] + FALLBACK.get(anim, []):
        if a in an and an[a].get('n'):
            n = an[a]['n']; f = an[a].get((i % n, d))
            if not f: return None
            (x, y, w, h, ox, oy), key = f
            if w == 0: return None
            im = imgs.get(key) or imgs.get('') or list(imgs.values())[0]
            return im.crop((x, y, x + w, y + h)), ox, oy, n
    return None

def pick(n_src, n_want):
    if n_src <= n_want: return list(range(n_src))
    return [round(k * (n_src - 1) / (n_want - 1)) for k in range(n_want)]

def hexrgb(c):
    c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], float)

def lumref(im):
    a = np.asarray(im).astype(float); m = a[..., 3] > 200
    return float(np.median((a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11)[m])) if m.any() else 128.0

def tint(im, col, st, bright=1.0, ref=None):
    """Colourise toward col by strength st (0..1), keeping the model's light and shade."""
    a = np.asarray(im).astype(float)
    if st > 0:
        lum = (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11)
        vis = a[..., 3] > 0
        if ref is None: ref = np.median(lum[vis]) if vis.any() else 128
        c = hexrgb(col)
        tgt = np.clip(c[None, None, :] * (lum / max(ref, 1))[..., None] ** .95, 0, 255)
        a[..., :3] = a[..., :3] * (1 - st) + tgt * st
    if bright != 1: a[..., :3] = np.clip(a[..., :3] * bright, 0, 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')

def strip_shadow(im):
    a = np.asarray(im).copy(); sh = (a[..., 3] < 200) & (a[..., :3].max(-1) < 40); a[sh] = 0
    return Image.fromarray(a, 'RGBA')

def scaled(im, sc):
    w, h = max(1, round(im.width * sc)), max(1, round(im.height * sc))
    arr = np.asarray(im).astype(float); al = arr[..., 3:4] / 255.0; arr[..., :3] *= al
    pm = Image.fromarray(arr.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
    p = np.asarray(pm).astype(float); al = np.maximum(p[..., 3:4], 1) / 255.0
    p[..., :3] = np.clip(p[..., :3] / al, 0, 255); p[p[..., 3] < 3] = 0
    return Image.fromarray(p.astype(np.uint8), 'RGBA')

def bake(bid, b):
    src = b['src']
    # size: the standing pose (facing down) is scaled to b['h'] pixels on screen; the sheet is stored at bake = h * q
    r = get(src, 'stance', 0, 6); s0 = strip_shadow(r[0]); bb = s0.getbbox(); hgt = bb[3] - bb[1]
    q = b.get('q', .72); sc = b['h'] * q / hgt; ref = lumref(s0)
    frames = []
    for anim, want in ANIMS:
        r0 = get(src, anim, 0, 0); n = r0[3] if r0 else 1
        for k, i in enumerate(pick(n, want)):
            for d in range(8):
                r = get(src, anim, i, d)
                if not r: frames.append((anim, k, d, None)); continue
                im, ox, oy, _ = r
                im = tint(strip_shadow(im), b.get('col', '#888888'), b.get('st', 0), b.get('br', 1), ref)
                bx = im.getbbox()
                if not bx: frames.append((anim, k, d, None)); continue
                cr = scaled(im.crop(bx), sc)
                frames.append((anim, k, d, (cr, (bx[0] - ox) * sc, (bx[1] - oy) * sc)))
    area = sum(f[3][0].width * f[3][0].height for f in frames if f[3]); W = 1024 if area < 1.3e6 else 2048
    order = sorted(range(len(frames)), key=lambda k: -(frames[k][3][0].height if frames[k][3] else 0))
    pos, x, y, sh = {}, 0, 0, 0
    for k in order:
        r = frames[k][3]
        if not r: continue
        im = r[0]
        if x + im.width > W: x = 0; y += sh + 1; sh = 0
        pos[k] = (x, y); x += im.width + 1; sh = max(sh, im.height)
    atlas = Image.new('RGBA', (W, y + sh)); fr = {}
    for k, (anim, i, d, r) in enumerate(frames):
        fr.setdefault(anim, [])
        while len(fr[anim]) <= i: fr[anim].append([[0, 0, 1, 1, 0, 0]] * 8)
        if not r: continue
        im, ox, oy = r; px, py = pos[k]; atlas.alpha_composite(im, (px, py))
        row = list(fr[anim][i]); row[d] = [px, py, im.width, im.height, round(ox, 1), round(oy, 1)]; fr[anim][i] = row
    out = os.path.join(REPO, 'src', 'assets', 'cast', 'b_' + bid + '.webp')
    atlas.save(out, 'WEBP', quality=76, method=6, alpha_quality=80)
    print(bid, src, atlas.size, os.path.getsize(out) // 1024, 'KB')
    return {'u': 'cast/b_' + bid + '.webp', 'k': round(1 / q, 4), 'g': b.get('ghost', 0), 'fr': fr}

def main():
    bs = json.load(open(os.path.join(HERE, 'bosses.json')))
    jsf = os.path.join(REPO, 'src', 'js', 'sprites', 'boss-bodies.js'); old = {}
    if os.path.exists(jsf):
        t = open(jsf).read(); i = t.find('/*DATA*/') + 8; j = t.find('/*END*/')
        if i > 7 and j > i: old = json.loads(t[i:j])
    # keep bodies that other tools wrote into the same file (the three.js bosses from tools/boss3d/pack.py)
    data = {k: v for k, v in old.items() if k not in bs}
    for bid, b in bs.items():
        if bid.startswith('_'): continue
        if ONLY and bid not in ONLY and bid in old: data[bid] = old[bid]; continue
        data[bid] = bake(bid, b)
    with open(jsf, 'w') as f:
        f.write('/* Monster boss bodies: Flare (flarerpg.org) enemy art by Clint Bellanger and the Flare team, CC-BY-SA 3.0;\n'
                '   wolves: "Wolf monsters animated" by Danimal, Micket and Poss (OpenGameArt), CC-BY-SA 3.0/4.0.\n'
                '   Rime Stag (horse) and Examiner (steel armour): from github.com/igorko/flare-mod-noname (horse by Vwolfdog), CC-BY-SA 3.0.\n'
                '   Bosses from chapter 37 on (not in bosses.json) were modelled with three.js by tools/boss3d and are kept as they are.\n'
                '   Recoloured and baked per boss by tools/cast-bodies/bake_bosses.py. Sheets load on demand from en/cast/. */\n'
                '(function(){var A=window.ASC=window.ASC||{};A.BOSSB=/*DATA*/' + json.dumps(data, separators=(',', ':')) + '/*END*/;})();\n')

if __name__ == '__main__':
    main()
