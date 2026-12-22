#!/usr/bin/env python3
"""Outing art: ground textures, the prop atlas and the foe / lord bodies, all from downloaded files (fetch.sh).
Run with python3 -I (it reads downloaded files):
    FLARE_SRC=<dir with mods/fantasycore, mods/empyrean_campaign, mods/new_game_mod> python3 -I tools/outing-art/build.py
Writes src/assets/img/outings/*.webp, src/assets/cast/o_*.webp and the data block between /*ART*/ and /*ART-END*/
in src/js/outings-places.js."""
import os, sys, json, re
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.append(os.path.join(ROOT, 'tools', 'battle-art')); sys.path.insert(0, HERE)
from grounds import GROUNDS
from bodies import BODIES
import importlib.util as _iu
_s = _iu.spec_from_file_location('outing_props', os.path.join(HERE, 'props.py')); _m = _iu.module_from_spec(_s); _s.loader.exec_module(_m); PROPS = _m.PROPS
import build_props as bp
GS = os.environ.get('GROUND_SRC', '/tmp/outing-ground'); BS = os.environ.get('BEAST_SRC', '/tmp/beasts')
OUT = os.path.join(ROOT, 'src/assets/img/outings'); os.makedirs(OUT, exist_ok=True)
bp.RES = 1.2   # a bit softer than the battles: outing props are big and many
bp.DEFS['desert'] = 'new_game_mod/tilesetdefs/tileset_desert.txt'

def grounds():
    res = {}
    for key in GROUNDS:
        c = [f for f in os.listdir(GS) if f.startswith(key + '_c.')][0]
        im = Image.open(os.path.join(GS, c)).convert('RGB'); a = np.asarray(im).astype(np.float32)
        ao = [f for f in os.listdir(GS) if f.startswith(key + '_ao.')]
        if ao: a *= np.asarray(Image.open(os.path.join(GS, ao[0])).convert('L').resize(im.size))[..., None] / 255 * .55 + .45
        t = Image.fromarray(a.clip(0, 255).astype(np.uint8)).resize((256, 256), Image.LANCZOS)
        t.save(os.path.join(OUT, 'g_' + key + '.webp'), 'WEBP', quality=80, method=6)
        res[key] = '@asset:img/outings/g_' + key + '.webp'
    return res

def props():
    defs = {k: bp.load_defs(k) for k in bp.DEFS}
    sprites, lib, cache = [], {}, {}
    for typ, specs in PROPS.items():
        lib[typ] = []
        for sp in specs:
            if sp not in cache: cache[sp] = len(sprites); sprites.append(bp.cut(sp, defs))
            lib[typ].append(cache[sp])
    order = sorted(range(len(sprites)), key=lambda i: -sprites[i][0].height)
    W = 1024; x = y = sh = 0; pos = {}
    for i in order:
        t = sprites[i][0]
        if x + t.width + 2 > W: x = 0; y += sh + 2; sh = 0
        pos[i] = (x, y); x += t.width + 2; sh = max(sh, t.height)
    at = Image.new('RGBA', (W, y + sh))
    for i, (px, py) in pos.items(): at.paste(sprites[i][0], (px, py))
    at.save(os.path.join(OUT, 'props.webp'), 'WEBP', quality=82, method=6)
    S = [[int(pos[i][0]), int(pos[i][1]), s[0].width, s[0].height, round(float(s[1]), 1), round(float(s[2]), 1)] for i, s in enumerate(sprites)]
    print('props', len(sprites), W, 'x', at.height, os.path.getsize(os.path.join(OUT, 'props.webp')) // 1024, 'KB')
    return {'at': '@asset:img/outings/props.webp', 'res': bp.RES, 'S': S, 'L': lib}

DIRMAP = [1, 1, 0, 3, 3, 3, 2, 1]   # game turn -> source turn (0 N, 1 W, 2 S, 3 E): diagonals use the side views
def body(bid, d):
    up = d.get('up', 2); cell = d['cell']
    sheets = {}
    for k, layers in d['files'].items():
        base = None
        for f in layers:
            im = Image.open(os.path.join(BS, f)).convert('RGBA')
            base = im if base is None else Image.alpha_composite(base, im)
        sheets[k] = base
    def frame(k, how, col, turn):
        im = sheets[k]; st = DIRMAP[turn]
        if how == 'col=dir': r, c = 0, st
        elif how == 'row=dir': r, c = st, col
        else: r, c = int(how.split('=')[1]), col
        return im.crop((c * cell, r * cell, c * cell + cell, r * cell + cell))
    # foot line: the lowest solid row of the stand frame facing the camera
    f0 = frame(*d['stance'][:2], d['stance'][2][0], 6); a = np.asarray(f0)[..., 3] > 40
    ys = np.nonzero(a.any(1))[0]; foot = int(ys.max() if len(ys) else cell - 4) + 1; top = int(ys.min() if len(ys) else 0)
    tiles, fr = [], {}
    for mv in ('stance', 'run', 'swing', 'cast'):
        k, how, cols = d[mv]; fr[mv] = []
        for col in cols:
            row = []
            for turn in range(8):
                t = frame(k, how, col, turn)
                if d.get('top'):   # top-down art: turn the drawing toward the facing
                    pass
                bb = t.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
                if not bb: row.append(None); continue
                c = t.crop(bb).resize(((bb[2] - bb[0]) * up, (bb[3] - bb[1]) * up), Image.LANCZOS)
                row.append((c, (bb[0] - cell / 2) * up, (bb[1] - foot) * up)); tiles.append(c)
            fr[mv].append(row)
    # pack
    uniq = {}
    allt = []
    for mv in fr:
        for row in fr[mv]:
            for e in row:
                if e is None: continue
                key = e[0].tobytes() + bytes(str(e[0].size), 'ascii')
                if key not in uniq: uniq[key] = len(allt); allt.append(e[0])
    order = sorted(range(len(allt)), key=lambda i: -allt[i].height); Wd = 1024; x = y = sh = 0; pos = {}
    for i in order:
        t = allt[i]
        if x + t.width + 1 > Wd: x = 0; y += sh + 1; sh = 0
        pos[i] = (x, y); x += t.width + 1; sh = max(sh, t.height)
    W2 = max(pos[i][0] + allt[i].width for i in pos); sheet = Image.new('RGBA', (W2, y + sh))
    for i, (px, py) in pos.items(): sheet.paste(allt[i], (px, py))
    name = 'o_' + bid if not bid.startswith('o_') else bid
    sheet.save(os.path.join(ROOT, 'src/assets/cast', name + '.webp'), 'WEBP', quality=88, method=6)
    out = {}
    for mv in fr:
        out[mv] = []
        for row in fr[mv]:
            rr = []
            for e in row:
                if e is None: rr.append([0, 0, 0, 0, 0, 0]); continue
                i = uniq[e[0].tobytes() + bytes(str(e[0].size), 'ascii')]
                rr.append([int(pos[i][0]), int(pos[i][1]), e[0].width, e[0].height, round(float(e[1]), 1), round(float(e[2]), 1)])
            out[mv].append(rr)
    k = d['h'] / ((foot - top) * up)
    print('body', bid, sheet.size, os.path.getsize(os.path.join(ROOT, 'src/assets/cast', name + '.webp')) // 1024, 'KB k', round(k, 3))
    return {'u': 'cast/' + name + '.webp', 'k': round(k, 4), 'g': 0, 'fr': out}

def main():
    data = {'g': grounds(), 'p': props(), 'b': {bid: body(bid, d) for bid, d in BODIES.items()}}
    js = os.path.join(ROOT, 'src/js/outings-places.js'); t = open(js).read()
    i = t.find('/*ART*/'); j = t.find('/*ART-END*/')
    blk = '/*ART*/' + json.dumps(data, separators=(',', ':')) + '/*ART-END*/'
    t = t[:i] + blk + t[j + 11:] if i >= 0 and j > i else t + '\n' + blk + '\n'
    open(js, 'w').write(t); print('wrote', js, len(blk) // 1024, 'KB of data')

if __name__ == '__main__': main()
