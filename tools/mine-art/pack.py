"""Packs the mine art: python3 -I tools/mine-art/pack.py <props dir> <pick dir>
 -> src/assets/img/mine/props.webp, pick.webp, src/assets/cast/m_*.webp, src/js/mine-art.js"""
import sys, os, json, glob, re
from PIL import Image, ImageEnhance
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); IMG = os.path.join(ROOT, 'src/assets/img/mine'); CAST = os.path.join(ROOT, 'src/assets/cast'); ART = os.environ.get('MINE_SRC', '/tmp/art')
def shelf(items, W, pad=2):
    """items: [(key, image)] -> atlas, {key: (x, y)}"""
    items = sorted(items, key=lambda t: -t[1].height); x = y = row = 0; pos = {}
    for k, im in items:
        if x + im.width > W: x = 0; y += row + pad; row = 0
        pos[k] = (x, y); x += im.width + pad; row = max(row, im.height)
    at = Image.new('RGBA', (W, y + row), (0, 0, 0, 0))
    for k, im in items: at.paste(im, pos[k])
    return at, pos
def props(d):
    meta = {}
    for f in glob.glob(d + '/_*.json'): meta.update(json.load(open(f)))
    items, S = [], {}
    for k, (w, h, ax, ay, res) in meta.items():
        im = Image.open('%s/%s.png' % (d, k)).convert('RGBA')
        if k in ('anvil', 'fire', 'bedroll'):  # Kenney's set is very bright: bring it down to the mine's light
            a = im.getchannel('A'); im = ImageEnhance.Brightness(ImageEnhance.Color(im.convert('RGB')).enhance(.62)).enhance(.62); im.putalpha(a)
        if k == 'lamp':  # the lit lamp renders pure white: give it its warm glass back
            a = im.getchannel('A'); im = Image.merge('RGB', [c.point(lambda v, m=m: int(v * m)) for c, m in zip(im.convert('RGB').split(), (1, .8, .46))]); im.putalpha(a)
        b = im.getbbox(); im = im.crop(b); items.append((k, im)); S[k] = [im.width, im.height, round(ax - b[0], 1), round(ay - b[1], 1), res]
    at, pos = shelf(items, 1536); at.save(IMG + '/props.webp', quality=86, method=6); print('props', at.size, os.path.getsize(IMG + '/props.webp') // 1024, 'KB')
    return {k: [*pos[k], *v] for k, v in S.items()}
def pick(d):
    items, S = [], {}
    for f in sorted(glob.glob(d + '/p*_*.png')):
        k = os.path.basename(f)[1:-4]; im = Image.open(f).convert('RGBA'); c = im.width / 2; b = im.getbbox(); items.append((k, im.crop(b))); S[k] = [b[0] - c, b[1] - c]
    at, pos = shelf(items, 2048, 1); at.save(IMG + '/pick.webp', quality=84, method=6); print('pick', at.size, os.path.getsize(IMG + '/pick.webp') // 1024, 'KB')
    sz = {k: im.size for k, im in items}; T = sorted({k.split('_')[0] for k in S})
    return [[[[*pos['%s_%d_%d' % (t, f, dr)], *sz['%s_%d_%d' % (t, f, dr)], *S['%s_%d_%d' % (t, f, dr)]] for dr in range(8)] for f in range(6)] for t in T]
def flare(name, src, cell, foot, h, mv, lift=1):
    """A Flare-format sheet (8 rows: W NW N NE E SE S SW) -> the game's body format; foot: the ground point in a cell."""
    im = Image.open(os.path.join(ART, src)).convert('RGBA'); items, off = [], {}
    if lift != 1: a = im.getchannel('A'); im = ImageEnhance.Brightness(im.convert('RGB')).enhance(lift); im.putalpha(a)  # dark sheets: lift them for a lamp-lit mine
    # the sheets carry a flat black ground shadow: the game draws its own, so faint pixels go
    for r in range(8):
        for c in sorted({c for L in mv.values() for c in L}):
            q = im.crop((c * cell, r * cell, c * cell + cell, r * cell + cell)); a = q.getchannel('A').point(lambda v: 0 if v < 150 else v); q.putalpha(a); b = q.getbbox(); items.append(((r, c), q.crop(b))); off[r, c] = (b[0] - foot[0], b[1] - foot[1])
    at, pos = shelf(items, 1024, 1); at.save('%s/%s.webp' % (CAST, name), quality=88, method=6); sz = dict((k, i.size) for k, i in items); hh = max(i.height for (r, c), i in items if c == mv['stance'][0])
    print(name, at.size, os.path.getsize('%s/%s.webp' % (CAST, name)) // 1024, 'KB')
    return {'u': 'cast/%s.webp' % name, 'k': round(h / hh, 3), 'g': 0, 'fr': {a: [[[*pos[r, c], *sz[r, c], *off[r, c]] for r in range(8)] for c in L] for a, L in mv.items()}}
def cracks():
    im = Image.open(os.path.join(ART, 'crk1.png')).convert('RGBA'); o = Image.new('RGBA', (5 * 96, 96))
    for i, f in enumerate((0, 2, 4, 7, 8)): o.paste(im.crop((f % 4 * 128, f // 4 * 128, f % 4 * 128 + 128, f // 4 * 128 + 128)).resize((96, 96), Image.LANCZOS), (i * 96, 0))
    o.save(IMG + '/cracks.webp', quality=84, method=6)
cracks()
ANT = {'stance': [0, 1, 2, 3], 'run': list(range(4, 12)), 'swing': [12, 13, 14, 15], 'cast': [16, 17, 18, 19]}
GOL = {'stance': [0, 1, 2, 3], 'run': list(range(4, 12)), 'swing': [12, 13, 14, 15], 'cast': [18, 19, 13, 14]}
A = {'at': '@asset:img/mine/props.webp', 'S': props(sys.argv[1]), 'pk': '@asset:img/mine/pick.webp', 'P': pick(sys.argv[2]), 'pr': 1.8, 'ck': '@asset:img/mine/cracks.webp',
     'g': {os.path.basename(f)[2:-5]: '@asset:img/mine/' + os.path.basename(f) for f in sorted(glob.glob(IMG + '/t_*.webp'))},
     'b': {'m_ant': flare('m_ant', 'antlion.png', 128, (64, 86), 40, ANT, 2.1), 'm_frost': flare('m_frost', 'ice_ant.png', 128, (64, 86), 44, ANT), 'm_ember': flare('m_ember', 'fire_ant.png', 128, (64, 86), 48, ANT),
           'm_golem': flare('m_golem', 'golem6.png', 128, (64, 96), 76, GOL, 1.75), 'm_groaner': None}}
A['b']['m_groaner'] = {**A['b']['m_golem'], 'k': round(A['b']['m_golem']['k'] * 2.0, 3)}
open(ROOT + '/src/js/mine-art.js', 'w').write('/* mine-art.js: written by tools/mine-art/pack.py, never edit by hand. Sources, authors and licences: tools/mine-art/README.md\n   and Settings > Credits. S: prop -> [x,y,w,h,anchorX,anchorY,pixels per battle unit]; P[tier][swing frame][turn] -> [x,y,w,h,dx,dy] from Ren\'s hands. */\n(window.ASC=window.ASC||{}).mineArt=' + json.dumps(A, separators=(',', ':')) + ';\n')
print('mine-art.js', os.path.getsize(ROOT + '/src/js/mine-art.js') // 1024, 'KB')
