#!/usr/bin/env python3
"""Battle props: cuts every prop in props.py out of the downloaded packs and packs them into one atlas.
Reads FLARE_SRC (a checkout of github.com/flareteam/flare-game) and PROP_SRC (the opengameart / ambientCG
downloads, see fetch_props.sh), writes src/assets/img/props/atlas.webp and src/js/sprites/props-lib.js.
Run with python3 -I (it reads downloaded files)."""
import os, sys, json, re
from PIL import Image, ImageFilter
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from props import PROPS
FL = os.environ.get('FLARE_SRC', '/tmp/vfx-src/flare-game')
PS = os.environ.get('PROP_SRC', '/tmp/oga')
DEC = os.environ.get('DECAL_SRC', '/tmp/decals')
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
RES = 1.6   # atlas pixels per battle unit (sharp on a phone, where one unit is about 2 screen pixels)
DEFS = {'dun': 'fantasycore/tilesetdefs/tileset_dungeon.txt', 'cave': 'fantasycore/tilesetdefs/tileset_cave.txt',
        'grass': 'fantasycore/tilesetdefs/tileset_grassland.txt', 'snow': 'fantasycore/tilesetdefs/tileset_snowplains.txt',
        'ruins': 'empyrean_campaign/tilesetdefs/tileset_ruins.txt'}
DIRS = {'mp': 'mp/medieval_props_128x64_shaded', 'mp2': 'mp/medieval_props_2x2_128x64_shaded', 'mpw': 'mp/medieval_props_128x64_shaded_winter',
        'ce': 'x_isometric-cave-extras/isometric-parts', 'ip1': 'x_isometric-parts-02/isometric tiles', 'ip2': 'x_isometric-parts-2/isometric-parts',
        'mt': 'x_isometric-mugs-and-torches/images', 'pl': 'x_isometric-plant-pack/isometric tiles', 'cr': 'x_isometric_crystals/crystals_render_output/noglow'}
GRID = {'pt1': ('pt/props_1x1.png', 128), 'pt2': ('pt/props_2x2.png', 256), 'pt4': ('pt/props_4x4.png', 512)}
SHEETS = {'crb': 'x_isometric_crystals/crystals_128x64/crystals_128x64_bluegreen.png', 'cro': 'x_isometric_crystals/crystals_128x64/crystals_128x64_orange.png',
          'wt': 'hjm-weight_pieces_v3_0.png'}
WHOLE = {'cannon': 'x_cannon/Pirates!_DefenseCannon_sprites_and_source/Pirates!_DefenseCannon_sprites/Pirates!_DefenseCannon_rotation/Pirates!_DefenseCannon_sprite63.png', 'cage': 'gaiola01.png', 'lan': 'street_lantern.png', 'wtb': 'hjm-weight_pieces_v3_block_0.png'}

def load_defs(name):
    mod = DEFS[name].split('/')[0]; tiles, img = {}, None
    for line in open(os.path.join(FL, 'mods', DEFS[name])):
        line = line.strip()
        if line.startswith('img='): img = os.path.join(FL, 'mods', mod, line[4:])
        elif line.startswith('tile='):
            v = [int(x) for x in line[5:].split(',')[:7]]; tiles[v[0]] = (img, v[1:])
    return tiles

_imgs = {}
def img(path):
    if path not in _imgs: _imgs[path] = Image.open(path).convert('RGBA')
    return _imgs[path]

def comps(path, minpx=300, grow=3):
    """Connected pieces of a sheet, sorted in rows (same order as the review sheets)."""
    im = img(path); a = np.asarray(im)[..., 3] > 8
    m = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(grow * 2 + 1))) > 0
    H, W = m.shape; seen = np.zeros_like(m); out = []
    for y0, x0 in zip(*np.nonzero(m)):
        if seen[y0, x0]: continue
        st = [(y0, x0)]; seen[y0, x0] = 1; x1 = x2 = x0; y1 = y2 = y0
        while st:
            y, x = st.pop(); x1 = min(x1, x); x2 = max(x2, x); y1 = min(y1, y); y2 = max(y2, y)
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < H and 0 <= nx < W and m[ny, nx] and not seen[ny, nx]: seen[ny, nx] = 1; st.append((ny, nx))
        if a[y1:y2 + 1, x1:x2 + 1].sum() >= minpx: out.append((x1, y1, x2 + 1, y2 + 1))
    out.sort(key=lambda b: (b[1] // 40, b[0])); return out

def hue(im, deg):
    a = np.asarray(im).astype(np.float32) / 255; r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    th = np.radians(deg); c, s = np.cos(th), np.sin(th)
    y = .299*r + .587*g + .114*b; i = .596*r - .274*g - .322*b; q = .211*r - .523*g + .312*b
    i, q = i*c - q*s, i*s + q*c
    out = np.stack([y + .956*i + .621*q, y - .272*i - .647*q, y - 1.106*i + 1.703*q, al], -1).clip(0, 1)
    return Image.fromarray((out * 255).astype(np.uint8), 'RGBA')

def ground_point(t):
    """Where a render stands: the lowest solid (not shadow) row, centred on the solid pixels near it."""
    a = np.asarray(t)[..., 3]; solid = a > 200
    if not solid.any(): solid = a > 8
    ys, xs = np.nonzero(solid); yb = ys.max(); band = ys >= yb - max(2, (yb - ys.min()) * .12)
    return float(xs[band].mean()), float(yb)

def decal(name):
    c = Image.open(os.path.join(DEC, name + '_Color.jpg')).convert('RGB')
    o = Image.open(os.path.join(DEC, name + '_Opacity.jpg')).convert('L')
    ao = os.path.join(DEC, name + '_AmbientOcclusion.jpg')
    if os.path.exists(ao):  # shade the colour by its occlusion map, so bolts and holes read at a small size
        c = Image.fromarray((np.asarray(c).astype(np.float32) * (np.asarray(Image.open(ao).convert('L'))[..., None] / 255 * .7 + .3)).clip(0, 255).astype(np.uint8))
    c.putalpha(o); return c

def cut(spec, defs):
    parts = spec.split('|'); src = parts[0]; opt = {'light': None, 'h': None, 'w': None, 'flat': False}
    kind, _, key = src.partition(':')
    if kind in DEFS:
        path, (x, y, w, h, ox, oy) = defs[kind][int(key)]
        t = img(path).crop((x, y, x + w, y + h)); gp = (ox, oy)
    elif kind in DIRS:
        d = os.path.join(PS, DIRS[kind]); fs = sorted(os.listdir(d))
        if kind in ('mp', 'mp2', 'mpw'): f = [f for f in fs if f.endswith('_%s.png' % key)][0]
        else: f = [f for f in fs if f.endswith('.png')][int(key)] if kind != 'cr' else fs[int(key)]
        t = img(os.path.join(d, f)); gp = None
    elif kind in GRID:
        f, c = GRID[kind]; i, j = [int(v) for v in key.split(',')]; t = img(os.path.join(PS, f)).crop((i*c, j*c, i*c + c, j*c + c)); gp = None
    elif kind in SHEETS:
        p = os.path.join(PS, SHEETS[kind]); t = img(p).crop(comps(p)[int(key)]); gp = None
    elif kind == 'evo':
        sh, n = key.split(':'); p = os.path.join(PS, 'x_evo/Evoeon_interior_%s.png' % sh); t = img(p).crop(comps(p)[int(n)]); gp = None
    elif kind in WHOLE:
        t = img(os.path.join(PS, WHOLE[kind])); gp = None
    elif kind == 'dec':
        t = decal(key); opt['flat'] = True; gp = None
    else: raise SystemExit('unknown source ' + spec)
    for p in parts[1:]:
        k, _, v = p.partition(':')
        if k == 'hue': t = hue(t, float(v))
        elif k == 'flip':
            t = t.transpose(Image.FLIP_LEFT_RIGHT)
            if gp: gp = (t.width - gp[0], gp[1])
        elif k in ('h', 'w'): opt[k] = float(v)
        elif k == 'kill':  # drop a baked-in pure black shadow (the prop itself is never that dark)
            a = np.asarray(t).copy(); a[(a[..., :3].max(-1) < float(v)), 3] = 0; t = Image.fromarray(a, 'RGBA')
        elif k == 'light': hh, rr, kd = v.split(':'); opt['light'] = [float(hh), float(rr), kd]
    bb = t.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    if not bb: raise SystemExit('empty ' + spec)
    t = t.crop(bb)
    if opt['flat']:  # a decal lies on the floor: squash it to the view's slant, anchor at its middle
        tw = opt['w'] or 40; k = tw * RES / t.width
        t = t.resize((max(1, round(tw * RES)), max(1, round(t.height * k * .5))), Image.LANCZOS)
        return t, t.width / 2, t.height / 2, None, 1
    ax, ay = ground_point(t)
    th = opt['h'] or 40; k = th * RES / t.height
    t2 = t.resize((max(1, round(t.width * k)), max(1, round(t.height * k))), Image.LANCZOS)
    return t2, ax * k, ay * k, opt['light'], 0

def main():
    defs = {k: load_defs(k) for k in DEFS}
    sprites, lib, cache = [], {}, {}
    for typ, specs in PROPS.items():
        lib[typ] = []
        for sp in specs:
            if sp not in cache:
                cache[sp] = len(sprites); sprites.append(cut(sp, defs))
            lib[typ].append(cache[sp])
    order = sorted(range(len(sprites)), key=lambda i: -sprites[i][0].height)
    W = 1024; x = y = sh = 0; pos = {}
    for i in order:
        t = sprites[i][0]
        if x + t.width + 2 > W: x = 0; y += sh + 2; sh = 0
        pos[i] = (x, y); x += t.width + 2; sh = max(sh, t.height)
    at = Image.new('RGBA', (W, y + sh))
    for i, (px, py) in pos.items(): at.paste(sprites[i][0], (px, py))
    out = os.path.join(ROOT, 'src/assets/img/props'); os.makedirs(out, exist_ok=True)
    at.save(os.path.join(out, 'atlas.webp'), 'WEBP', quality=84, method=6)
    S = []
    for i, s in enumerate(sprites):
        e = [pos[i][0], pos[i][1], s[0].width, s[0].height, round(s[1], 1), round(s[2], 1), s[4]]
        if s[3]: e.append(s[3])
        S.append(e)
    # the cutter in the ship chase: one big render on its own (too big for the atlas), 0.8 px per battle unit
    sp = os.path.join(PS, 'x_ships/Pirates!_Ships_sprites and sources/Pirates!_ShipArcher/Pirates!_ShipArcher_sprites/Pirates!_ShipArcher_rotation/Pirates!_ShipArcher_rotation_angle02.png')
    sh = Image.open(sp).convert('RGBA'); sh = sh.crop(sh.getbbox()); SH = 1100; k = SH * .8 / sh.height
    sh = sh.resize((round(sh.width * k), round(sh.height * k)), Image.LANCZOS); sh.save(os.path.join(out, 'cutter.webp'), 'WEBP', quality=80, method=6)
    ship = {'src': '@asset:img/props/cutter.webp', 'w': round(sh.width / .8), 'h': SH}
    js = ('// Generated by tools/battle-art/build_props.py from tools/battle-art/props.py. Battle props, all downloaded art; authors and\n'
          '// licences in tools/battle-art/README.md and the credits. S: [x,y,w,h,anchorX,anchorY,flat,(light:[height,radius,kind])]\n'
          '// in atlas pixels (RES per battle unit); L: decor type -> sprites.\n'
          'window.ASC=window.ASC||{};ASC.propLib={at:"@asset:img/props/atlas.webp",res:%g,ship:%s,S:%s,L:%s};\n') % (RES, json.dumps(ship, separators=(',', ':')), json.dumps(S, separators=(',', ':')), json.dumps(lib, separators=(',', ':')))
    open(os.path.join(ROOT, 'src/js/sprites/props-lib.js'), 'w').write(js)
    print(len(sprites), 'sprites', W, 'x', at.height, os.path.getsize(os.path.join(out, 'atlas.webp')) // 1024, 'KB')

if __name__ == '__main__': main()
