#!/usr/bin/env python3
"""Pack baked frames into one webp sheet per body and update the sprite tables.
Usage: python3 tools/boss3d/pack.py <outdir> id [id ...]
Boss ids go to src/js/sprites/boss-bodies.js (ASC.BOSSB); ids starting with e_ go to src/js/sprites/enemy-bodies.js (ASC.ENB)."""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT, IDS = sys.argv[1], sys.argv[2:]
ANIMS = [('stance', 4), ('run', 8), ('swing', 4), ('cast', 4)]
Q = 0.85

def scaled(im, sc):
    w, h = max(1, round(im.width * sc)), max(1, round(im.height * sc))
    a = np.asarray(im).astype(np.float32); al = a[..., 3:4] / 255.0; a[..., :3] *= al
    p = np.asarray(Image.fromarray(a.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)).astype(np.float32)
    al = np.maximum(p[..., 3:4], 1) / 255.0; p[..., :3] = np.clip(p[..., :3] / al, 0, 255); p[p[..., 3] < 4] = 0
    im = Image.fromarray(p.astype(np.uint8), 'RGBA')
    return im.filter(ImageFilter.UnsharpMask(radius=1, percent=60, threshold=2))

def table(path, var):
    if os.path.exists(path):
        s = open(path).read(); i = s.index('/*DATA*/') + 8; d, end = json.JSONDecoder().raw_decode(s[i:]); return s[:i], d, s[i + end:]
    return ('/* Late-game enemy bodies: modelled and rendered for Measured (tools/boss3d). Sheets load on demand from en/cast/. */\n'
            '(function(){var A=window.ASC=window.ASC||{};A.' + var + '=/*DATA*/'), {}, ';})();\n'

def pack(bid):
    d = os.path.join(OUT, bid); meta = json.load(open(os.path.join(d, 'meta.json'))); fx, fy = meta['fx'], meta['fy']
    s0 = Image.open(os.path.join(d, 'stance_0_6.png')); bb = s0.getbbox(); sc = meta['h'] * Q / max(bb[3] - bb[1], 0.7 * (bb[2] - bb[0]))
    frames = []
    for an, n in ANIMS:
        for k in range(n):
            for dd in range(8):
                im = Image.open(os.path.join(d, '%s_%d_%d.png' % (an, k, dd))).convert('RGBA'); bx = im.getbbox()
                if not bx: frames.append((an, k, dd, None)); continue
                cr = scaled(im.crop(bx), sc); frames.append((an, k, dd, (cr, (bx[0] - fx) * sc, (bx[1] - fy) * sc)))
    area = sum(f[3][0].width * f[3][0].height for f in frames if f[3]); W = 1024 if area < 0.75e6 else 2048
    order = sorted(range(len(frames)), key=lambda k: -(frames[k][3][0].height if frames[k][3] else 0))
    pos, x, y, sh = {}, 0, 0, 0
    for k in order:
        r = frames[k][3]
        if not r: continue
        im = r[0]
        if x + im.width > W: x, y, sh = 0, y + sh + 1, 0
        pos[k] = (x, y); x += im.width + 1; sh = max(sh, im.height)
    H = y + sh; atlas = Image.new('RGBA', (W, H)); fr = {an: [[[0, 0, 0, 0, 0, 0]] * 8 for _ in range(n)] for an, n in ANIMS}
    for k, (an, i, dd, r) in enumerate(frames):
        if not r: continue
        im, ox, oy = r; px, py = pos[k]; atlas.alpha_composite(im, (px, py))
        row = list(fr[an][i]); row[dd] = [px, py, im.width, im.height, round(ox, 1), round(oy, 1)]; fr[an][i] = row
    name = ('b_' + bid) if not bid.startswith('e_') else bid
    out = os.path.join(REPO, 'src', 'assets', 'cast', name + '.webp'); atlas.save(out, 'WEBP', quality=80, method=6, alpha_quality=85)
    print(bid, W, 'x', H, os.path.getsize(out) // 1024, 'KB')
    return {'u': 'cast/' + name + '.webp', 'k': round(1 / Q, 4), 'g': meta.get('g', 0), 'fr': fr}

for var, fn, pick in (('BOSSB', 'boss-bodies.js', lambda i: not i.startswith('e_')), ('ENB', 'enemy-bodies.js', lambda i: i.startswith('e_'))):
    ids = [i for i in IDS if pick(i)]
    if not ids: continue
    p = os.path.join(REPO, 'src', 'js', 'sprites', fn); pre, data, post = table(p, var)
    for i in ids: data[i[2:] if i.startswith('e_') else i] = pack(i)
    open(p, 'w').write(pre + json.dumps(data, separators=(',', ':')) + post)
