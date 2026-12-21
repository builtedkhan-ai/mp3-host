"""Cut the Tide chest art out of the downloaded packs (Flare + 0 A.D., both CC BY-SA 3.0)."""
import sys, re
from PIL import Image
FL, AD, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def save(im, name, q=90):
    im.save(f'{OUT}/{name}.webp', 'WEBP', quality=q, method=6); print(name, im.size)
# 1. the chest: Flare boss chest sheet, 4 frames of 192: shut, open (facing left), shut, open (facing right)
sh = Image.open(f'{FL}/tiled/tilesheets/boss_chest.png').convert('RGBA')
for i, n in enumerate(['chest_shut', 'chest_open']):
    save(sh.crop((i*192, 0, i*192+192, 192)).crop((28, 5, 192, 186)), n, 92)  # same box for both, so the frames line up
# 2. Flare sparkle power: 20 frames packed in an atlas, put them on a strip of equal cells by their offsets
at = Image.open(f'{FL}/mods/fantasycore/images/powers/sparkle.png').convert('RGBA')
fr = []
for l in open(f'{FL}/mods/fantasycore/animations/powers/sparkle.txt'):
    m = re.match(r'frame=(\d+),0,(\d+),(\d+),(\d+),(\d+),(-?\d+),(-?\d+)', l.strip())
    if m: fr.append(tuple(map(int, m.groups())))
C = 180; strip = Image.new('RGBA', (C*len(fr), C))
for k, (i, x, y, w, h, ox, oy) in enumerate(fr):
    strip.alpha_composite(at.crop((x, y, x+w, y+h)), (k*C + C//2 - ox, C - 30 - oy))
save(strip, 'sparkle', 88)
# 3. 0 A.D. particles: god ray, water splash, raindrop, shore foam, star sparkle
P = f'{AD}/binaries/data/mods/public/art/textures/particles/'
save(Image.open(P+'light_ray.png').convert('RGBA').resize((256, 256), Image.LANCZOS), 'ray', 85)
save(Image.open(P+'water_splash.png').convert('RGBA'), 'splash', 88)
save(Image.open(P+'raindrop.png').convert('RGBA').resize((64, 64), Image.LANCZOS), 'drop', 88)
save(Image.open(P+'shore_wave_a.png').convert('RGBA'), 'foam', 85)
save(Image.open(P+'sparkle.png').convert('RGBA'), 'star', 95)
