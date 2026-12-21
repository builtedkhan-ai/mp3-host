#!/usr/bin/env python3
"""Turn downloaded free effect art into game files. Nothing here draws art: it only copies, crops, scales and
lays out frames from the downloaded packs (see fetch.sh and README.md).

  sh tools/vfx-web/fetch.sh /tmp/vfx-src
  python3 tools/vfx-web/build.py /tmp/vfx-src

Writes src/assets/img/particles/*.png (Kenney textures), src/assets/img/vfx/fl_*.webp (Flare spell strips),
src/js/sprites/particles.js (texture table) and src/js/sprites/vfx-web.js (strip table)."""
import sys, os, json, glob
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from flare_unpack import load, strip

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/vfx-src'
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
KEN = os.path.join(SRC, 'kenney-particle-pack/addons/kenney_particle_pack')
FL = os.path.join(SRC, 'flare-game/mods/fantasycore')
PDIR = os.path.join(REPO, 'src/assets/img/particles'); VDIR = os.path.join(REPO, 'src/assets/img/vfx')

# Kenney textures: name -> pixel size (white shapes, tinted in the game)
# Only what the sword knack uses (Z, Dec 21 2026: "Focus on the sword skill only")
BIG = ['slash_01', 'slash_02', 'twirl_01', 'twirl_02', 'twirl_03', 'circle_02', 'spark_05', 'spark_06', 'trace_07', 'light_01']
SMALL = ['light_02', 'star_07', 'star_08', 'trace_01', 'trace_06']
SIZE = {n: 256 for n in BIG}
MADE = set(BIG + SMALL) - {'slash_01', 'twirl_01', 'spark_05', 'spark_06', 'light_01', 'star_08'}  # files this tool owns
for n in SMALL: SIZE.setdefault(n, 128)

# Flare spell strips: id -> (animation, direction, scale, centre each frame on itself)
FLARE = {
    'flCleave': ('cleave', 4, 1.0, True),
    'flQuake': ('quake', 0, 0.46, False),
    'flSpark': ('spark_blue', 0, 0.75, False),
}

def bbox_union(sh, W, n):
    box = None
    for i in range(n):
        b = sh.crop((i * W, 0, (i + 1) * W, sh.height)).getbbox()
        if b: box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    return box

def flare(id_, anim, d, sc, centre):
    sh, W, H, n, ax, ay, meta = strip(FL, os.path.join(FL, 'animations/powers/%s.txt' % anim), d=d)
    frames = [sh.crop((i * W, 0, (i + 1) * W, H)) for i in range(n)]
    if centre:  # each frame centred on its own shape (the game moves it)
        bs = [f.getbbox() or (0, 0, 1, 1) for f in frames]
        cw = max(b[2] - b[0] for b in bs) + 4; ch = max(b[3] - b[1] for b in bs) + 4
        out = []
        for f, b in zip(frames, bs):
            c = Image.new('RGBA', (cw, ch)); p = f.crop(b); c.paste(p, ((cw - p.width) // 2, (ch - p.height) // 2)); out.append(c)
        frames, ax, ay = out, cw / 2, ch / 2
    else:  # keep Flare's anchor (the caster's feet / the impact point) and crop to the union of all frames
        b = bbox_union(sh, W, n); b = (max(0, b[0] - 2), max(0, b[1] - 2), min(W, b[2] + 2), min(H, b[3] + 2))
        frames = [f.crop(b) for f in frames]; ax, ay = ax - b[0], ay - b[1]
    fw, fh = max(1, round(frames[0].width * sc)), max(1, round(frames[0].height * sc))
    sheet = Image.new('RGBA', (fw * len(frames), fh))
    for i, f in enumerate(frames): sheet.paste(f.resize((fw, fh), Image.LANCZOS), (i * fw, 0))
    fn = 'fl_%s.webp' % id_[2:].lower()
    sheet.save(os.path.join(VDIR, fn), 'WEBP', quality=82, method=6)
    ms = meta.get('duration', '400ms'); ms = int(float(ms[:-2])) if ms.endswith('ms') else int(float(ms[:-1]) * 1000)
    return {'d': '@asset:img/vfx/' + fn, 'fw': fw, 'fh': fh, 'n': len(frames), 'ax': round(ax * sc, 1), 'ay': round(ay * sc, 1),
            'ms': ms, 'loop': meta.get('type') != 'play_once'}

def sword():  # the longsword from Flare's loot art, frame 2 (lying almost flat), turned to point right
    sh, W, H, n, ax, ay, meta = strip(FL, os.path.join(FL, 'animations/loot/longsword.txt'), d=0)
    f = sh.crop((1 * W, 0, 2 * W, H))
    al = f.getchannel('A').point(lambda v: 0 if v < 70 else v); f.putalpha(al)  # drop the soft ground shadow
    f = f.crop(f.getbbox())
    # find the blade's angle from its pixels and turn it flat
    import numpy as np
    a = np.array(f)[:, :, 3]; ys, xs = np.nonzero(a > 60); A = np.polyfit(xs, ys, 1)[0]
    import math; f = f.rotate(math.degrees(math.atan(A)), resample=Image.BICUBIC, expand=True); f = f.crop(f.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox())
    f.save(os.path.join(VDIR, 'fl_sword.webp'), 'WEBP', quality=90, method=6)
    return {'d': '@asset:img/vfx/fl_sword.webp', 'fw': f.width, 'fh': f.height, 'n': 1, 'ax': 0, 'ay': f.height / 2, 'ms': 0, 'loop': False}

def main():
    fxp = {}
    for n, s in SIZE.items():
        im = Image.open(os.path.join(KEN, n + '.png')).convert('RGBA').resize((s, s), Image.LANCZOS)
        if os.path.exists(os.path.join(PDIR, n + '.png')) and n not in MADE:
            if s <= 128: continue  # the game already has this texture; leave it as it is
            n = n + '_hd'  # a sharper copy for big sword effects; the older small file stays for other effects
        # keep only the alpha (the game tints the texture), stored as white
        w = Image.new('RGBA', im.size, (255, 255, 255, 0)); w.putalpha(im.getchannel('A')); w.save(os.path.join(PDIR, n + '.png'), optimize=True)
        fxp[n] = '@asset:img/particles/%s.png' % n
    # keep any older texture files that the game still names
    for f in glob.glob(os.path.join(PDIR, '*.png')):
        n = os.path.basename(f)[:-4]; fxp.setdefault(n, '@asset:img/particles/%s.png' % n)
    fxp = dict(sorted(fxp.items()))
    pj = os.path.join(REPO, 'src/js/sprites/particles.js'); old = open(pj).read()
    i = old.index('A.FXP=') + len('A.FXP='); j = old.index('};', i) + 1
    open(pj, 'w').write(old[:i] + json.dumps(fxp) + old[j:])
    tab = {k: flare(k, *v) for k, v in FLARE.items()}; tab['flSword'] = sword()
    js = ('/* Downloaded spell effects (built by tools/vfx-web/build.py, nothing drawn by hand): Flare game spell art by Clint Bellanger\n'
          '   and the Flare team (github.com/flareteam/flare-game), CC-BY-SA 3.0. Strips of n frames, fw x fh each; ax,ay = the\n'
          '   anchor point inside a frame (impact point or caster feet); ms = Flare\'s own play time; loop = loops in Flare. */\n'
          '(function(){var A=window.ASC=window.ASC||{};A.VFX=A.VFX||{};var S=' + json.dumps(tab) + ';for(var k in S)A.VFX[k]=S[k];})();\n')
    open(os.path.join(REPO, 'src/js/sprites/vfx-web.js'), 'w').write(js)
    for k, v in tab.items(): print(k, v['fw'], v['fh'], v['n'], os.path.getsize(os.path.join(REPO, 'src/assets', v['d'][7:])) // 1024, 'KB')
    print(len(fxp), 'textures')

if __name__ == '__main__': main()
