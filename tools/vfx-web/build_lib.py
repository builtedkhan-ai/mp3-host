"""Builds the shared effect library (gear powers, Ren's magic, aegis/comet, hit effects) from downloaded art only.
It copies, crops, scales and lays out frames; it draws nothing (Z's rule, Dec 21 2026).

    sh tools/vfx-web/fetch.sh /tmp/vfx-src            # Kenney Particle Pack + Flare (see fetch.sh)
    sh tools/vfx-web/fetch_lib.sh /tmp/vfx-src        # EasyVFX's CC0 copies (Brackeys bundle: Iche, CodeManu; Kenney Smoke) + Picster
    python3 tools/vfx-web/build_lib.py /tmp/vfx-src [--all] [--out DIR]

Writes src/assets/img/vfx/w_*.webp (flipbook strips), src/assets/img/particles/<kenney or picster name>.png (single
textures) and src/js/sprites/vfx-lib.js (the table). Only the entries named in USED are written unless --all (used for
side-by-side candidate pictures). Sources and licences: README.md in this folder.
"""
import os, sys, json
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from flare_unpack import strip as flare_strip

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '/tmp/vfx-src'
ALL = '--all' in sys.argv
OUT = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else ROOT
VDIR = os.path.join(OUT, 'src/assets/img/vfx'); PDIR = os.path.join(OUT, 'src/assets/img/particles')
FL = os.path.join(SRC, 'flare-game/mods/fantasycore')
CC = os.path.join(SRC, 'EasyVFX/pack/cc0')
PK = os.path.join(SRC, 'picster')
KP = os.path.join(SRC, 'kenney-particle-pack')

# flipbooks: key -> (source, args). frame = output frame size (longest side), n = frames kept (evenly picked)
FLIP = {
  # Flare game spell art (CC-BY-SA 3.0)
  'wFlBlast': ('flare', 'blast', 150), 'wFlFireball': ('flare', 'fireball', 110), 'wFlFreeze': ('flare', 'freeze', 110),
  'wFlIce': ('flare', 'status_freeze', 110), 'wFlHeal': ('flare', 'heal', 130), 'wFlIcicle': ('flare', 'icicle', 120),
  'wFlImmune': ('flare', 'immunity', 150), 'wFlLight': ('flare', 'lightning', 100), 'wFlPlasma': ('flare', 'plasmaball', 100),
  'wFlQuake': ('flare', 'quake', 200), 'wFlRunes': ('flare', 'runes', 150), 'wFlRunesB': ('flare', 'runes_blue', 150),
  'wFlRupture': ('flare', 'rupture', 130), 'wFlShield': ('flare', 'shield', 170), 'wFlSparkle': ('flare', 'sparkle', 130),
  'wFlSparkR': ('flare', 'spark_red', 120), 'wFlSparkG': ('flare', 'spark_green', 120), 'wFlSparkO': ('flare', 'spark_orange', 120),
  'wFlThunder': ('flare', 'thunderstrike', 300), 'wFlMist': ('flare', 'dark_mist', 170), 'wFlChannel': ('flare', 'channel', 90),
  'wFlSpikes': ('flare', 'spikes', 150), 'wFlArrow': ('flare', 'arrows', 70),
  # Brackeys VFX Bundle, hand-drawn sheets by CodeManu (CC0), via EasyVFX's CC0 library
  'wCmHit': ('cc', 'cc0_cm_big_hit', 4, 16, 128), 'wCmCharge': ('cc', 'cc0_cm_charge', 4, 16, 128),
  'wCmERing': ('cc', 'cc0_cm_electric_ring', 4, 16, 128), 'wCmBoom': ('cc', 'cc0_cm_explosion', 4, 16, 128),
  'wCmFirePt': ('cc', 'cc0_cm_fire_point', 4, 16, 112), 'wCmFireRing': ('cc', 'cc0_cm_fire_ring', 4, 16, 160),
  'wCmImpact': ('cc', 'cc0_cm_impact_white', 4, 16, 128), 'wCmStar': ('cc', 'cc0_cm_star_explosion', 4, 16, 128),
  'wCmVortex': ('cc', 'cc0_cm_vortex', 4, 16, 128), 'wCmWavyB': ('cc', 'cc0_cm_wavy_blue', 4, 16, 112),
  'wCmWavyP': ('cc', 'cc0_cm_wavy_purple', 4, 16, 112), 'wCmBlood': ('cc', 'cc0_cm_blood_impact', 4, 16, 112),
  'wCmStreak': ('cc', 'cc0_cm_lightstreaks', 4, 16, 112),
  # Brackeys VFX Bundle, flipbooks by Thomas Iche (CC0)
  'wIcFire1': ('cc', 'cc0_fb_fire_01', 8, 16, 96), 'wIcFire2': ('cc', 'cc0_fb_fire_02', 8, 16, 96),
  'wIcFire3': ('cc', 'cc0_fb_fire_03', 8, 16, 96), 'wIcFire4': ('cc', 'cc0_fb_fire_04', 8, 16, 96),
  'wIcFlame1': ('cc', 'cc0_fb_flame_01', 8, 16, 96), 'wIcFlame2': ('cc', 'cc0_fb_flame_02', 8, 16, 96),
  'wIcCloud': ('cc', 'cc0_fb_cloud_01', 8, 16, 112), 'wIcWisp': ('cc', 'cc0_fb_wispy_smoke_01', 8, 16, 112),
  'wIcBoom': ('cc', 'cc0_fb_explosion_01', 8, 16, 128), 'wIcSmokeBoom': ('cc', 'cc0_fb_explosion_smoke_01', 8, 16, 128),
  # Kenney Smoke Particles (CC0)
  'wKsPuff': ('cc', 'cc0_ks_white_puff', 4, 16, 112), 'wKsGas': ('cc', 'cc0_ks_gas', 4, 16, 112),
  'wKsBlack': ('cc', 'cc0_ks_black_smoke', 4, 16, 112), 'wKsFlash': ('cc', 'cc0_ks_flash', 4, 16, 112),
  'wKsBoom': ('cc', 'cc0_ks_explosion', 4, 16, 128),
}
# single textures: name -> source file (white shapes tinted in code, like the Kenney ones already in particles/)
TEX = {}
for n in ['circle_01', 'circle_04', 'magic_01', 'magic_02', 'magic_04', 'light_03', 'spark_03', 'spark_04', 'star_01', 'star_02',
          'star_03', 'star_04', 'star_05', 'symbol_01', 'symbol_02', 'trace_02', 'trace_04', 'trace_05', 'flame_01', 'flame_03',
          'flame_04', 'flame_05', 'flame_06', 'fire_02', 'muzzle_01', 'muzzle_03', 'muzzle_05', 'scorch_02', 'dirt_01', 'dirt_02',
          'smoke_01', 'smoke_02', 'smoke_05', 'smoke_08', 'smoke_10', 'window_01']:
    TEX[n] = ('kenney', n)
for n in ['spotlight_1', 'spotlight_4', 'spotlight_5', 'spotlight_6', 'spotlight_8', 'effect_1', 'effect_2', 'effect_4']:
    TEX['pk_' + n] = ('picster', n)

# pieces cut from Flare's dungeon tileset (CC-BY-SA 3.0): a straight run of the hanging chain, laid flat
def extra_chain():
    import math
    im = Image.open(os.path.join(FL, 'images/tilesets/tileset_dungeon.png')).convert('RGBA').crop((1399, 0, 1671, 357)).crop((60, 105, 215, 275))
    r = im.rotate(math.degrees(math.atan2(160, -105)) - 180, expand=True, resample=Image.BICUBIC)
    a = r.split()[3].point(lambda v: 255 if v > 150 else 0); r = r.crop(a.getbbox())
    rows = [y for y in range(r.height) if sum(1 for x in range(r.width) if r.getpixel((x, y))[3] > 150) > r.width * .3]
    return r.crop((0, rows[0] - 1, r.width, rows[-1] + 2))
EXTRA = {'x_chain': extra_chain}

USED = None  # filled at the end of the work: the keys actually used by the game (see USED.json)
uf = os.path.join(os.path.dirname(__file__), 'USED.json')
if os.path.exists(uf): USED = set(json.load(open(uf)))

def pick(n_have, n_want):
    if n_have <= n_want: return list(range(n_have))
    return [round(i * (n_have - 1) / (n_want - 1)) for i in range(n_want)]

def from_grid(name, grid, n_want, size):
    im = Image.open(os.path.join(CC, name + '.png')).convert('RGBA'); cw = im.width // grid
    man = json.load(open(os.path.join(CC, 'manifest.json')))['textures'][name]; n = man['frames']
    fr = [im.crop(((i % grid) * cw, (i // grid) * cw, (i % grid + 1) * cw, (i // grid + 1) * cw)) for i in range(n)]
    fr = [fr[i] for i in pick(n, n_want)]
    fr = [f.resize((size, size), Image.LANCZOS) for f in fr]
    sh = Image.new('RGBA', (size * len(fr), size))
    for i, f in enumerate(fr): sh.paste(f, (i * size, 0))
    return sh, size, size, len(fr), size / 2, size / 2, 600, False

def from_flare(name, size):
    sh, W, H, n, ax, ay, meta = flare_strip(FL, os.path.join(FL, 'animations/powers', name + '.txt'))
    # trim empty margins shared by all frames
    bb = None
    for i in range(n):
        b = sh.crop((i * W, 0, (i + 1) * W, H)).getbbox()
        if b: bb = b if not bb else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    x0, y0, x1, y1 = bb; W2, H2 = x1 - x0, y1 - y0
    k = min(1.0, size / max(W2, H2)); w, h = max(1, round(W2 * k)), max(1, round(H2 * k))
    out = Image.new('RGBA', (w * n, h))
    for i in range(n):
        f = sh.crop((i * W + x0, y0, i * W + x1, y1)).resize((w, h), Image.LANCZOS); out.paste(f, (i * w, 0))
    ms = int(str(meta.get('duration', '400ms')).replace('ms', '').replace('s', '000') or 400)
    return out, w, h, n, (ax - x0) * k, (ay - y0) * k, ms, meta.get('type') == 'looped'

def main():
    os.makedirs(VDIR, exist_ok=True); os.makedirs(PDIR, exist_ok=True)
    table = {}; texmap = {}
    for k, v in FLIP.items():
        if USED is not None and not ALL and k not in USED: continue
        if v[0] == 'flare': sh, w, h, n, ax, ay, ms, loop = from_flare(v[1], v[2])
        else: sh, w, h, n, ax, ay, ms, loop = from_grid(v[1], v[2], v[3], v[4])
        fn = 'w_' + k[1:].lower() + '.webp'; sh.save(os.path.join(VDIR, fn), 'WEBP', quality=86, method=6)
        table[k] = {'d': '@asset:img/vfx/' + fn, 'fw': w, 'fh': h, 'n': n, 'ax': round(ax, 1), 'ay': round(ay, 1), 'ms': ms, 'loop': loop}
    for k, v in TEX.items():
        if USED is not None and not ALL and k not in USED: continue
        if v[0] == 'kenney':
            src = [os.path.join(r, f) for r, _, fs in os.walk(KP) for f in fs if f == v[1] + '.png'][0]
            im = Image.open(src).convert('RGBA')
            if im.getextrema()[3][0] == 255:  # black background copy: alpha from brightness
                L = im.convert('L'); im = Image.merge('RGBA', (L.point(lambda _: 255),) * 3 + (L,))
        else:
            src = [os.path.join(r, f) for r, _, fs in os.walk(os.path.join(PK, 'textures')) for f in fs if f == v[1] + '.png'][0]
            im = Image.open(src).convert('RGBA'); L = im.convert('L') if im.getextrema()[3][0] == 255 else im.split()[3]
            im = Image.merge('RGBA', (L.point(lambda _: 255),) * 3 + (L,))
        im.thumbnail((128, 128), Image.LANCZOS); im.save(os.path.join(PDIR, k + '.png'), optimize=True); texmap[k] = '@asset:img/particles/' + k + '.png'
    for k, fn in EXTRA.items():
        if USED is not None and not ALL and k not in USED: continue
        fn().save(os.path.join(PDIR, k + '.png'), optimize=True); texmap[k] = '@asset:img/particles/' + k + '.png'
    js = ('/* Shared effect library (tools/vfx-web/build_lib.py; nothing drawn by hand). Flipbooks: Flare game spell art by Clint\n'
          '   Bellanger and the Flare team (CC-BY-SA 3.0); Brackeys VFX Bundle sheets by CodeManu and flipbooks by Thomas Iche (CC0);\n'
          '   Kenney Smoke Particles (CC0). Textures: Kenney Particle Pack (CC0), Picster\'s Godot particle and VFX textures (CC0).\n'
          '   fw x fh per frame, n frames in a row, ax/ay = anchor inside a frame, ms = play time. */\n'
          '(function(){var A=window.ASC=window.ASC||{};A.VFX=A.VFX||{};A.FXP=A.FXP||{};var S=' + json.dumps(table, separators=(',', ':')) +
          ',P=' + json.dumps(texmap, separators=(',', ':')) + ';for(var k in S)A.VFX[k]=S[k];for(var q in P)A.FXP[q]=P[q];})();\n')
    open(os.path.join(OUT, 'src/js/sprites/vfx-lib.js'), 'w').write(js)
    print(len(table), 'flipbooks,', len(texmap), 'textures ->', OUT)

if __name__ == '__main__': main()
