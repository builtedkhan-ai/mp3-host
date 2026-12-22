"""Mine floor and rock textures (CC0, Poly Haven / ambientCG through the zuujis-cc0 GitHub mirror, like tools/outing-art).
python3 -I tools/mine-art/grounds.py  -> src/assets/img/mine/t_<key>.webp (colour x ambient occlusion, 256 px)"""
import json, os, re, subprocess, urllib.request, io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops, ImageEnhance
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../src/assets/img/mine'); D = os.environ.get('MINE_TEX', '/tmp/mine-tex')
T = {'rock_a': 'Rock Face 03', 'floor_a': 'Dry Ground Rocks', 'rock_b': 'Rock 015', 'floor_b': 'Brown Mud Rocks 01', 'rock_c': 'Rock 058',
     'floor_c': 'Gravel Floor 03', 'rock_d': 'Dark Rock 02', 'floor_d': 'Gray Rocks', 'lava': 'Lava 001', 'bed': 'Gravel 022'}
os.makedirs(D, exist_ok=True); os.makedirs(OUT, exist_ok=True)
CAT = 'https://raw.githubusercontent.com/zuujis-cc0/cc0-catalog/HEAD/topics/'
def page(n):
    try: return urllib.request.urlopen(CAT + n + '.md', timeout=30).read().decode()
    except Exception: return ''
cat = {}
with ThreadPoolExecutor(8) as ex:
    for s in ex.map(page, [t + n for t in ('stone', 'ground', 'other-surfaces', 'walls') for n in [''] + ['-%d' % i for i in range(2, 8)]]):
        for m in re.finditer(r'<a href="([^"]+)"><img src="[^"]+"[^>]*alt="([^"]*)"', s): cat[m.group(2)] = m.group(1)
def get(u, p):
    if not os.path.exists(p): subprocess.run(['curl', '-sfL', '-m', '120', '-o', p, u], check=True)
    return p
def one(kv):
    key, name = kv; repo, aid = re.match(r'https://github.com/zuujis-cc0/([^/]+)/tree/main/(.+)', cat[name]).groups()
    raw = 'https://raw.githubusercontent.com/zuujis-cc0/%s/main/' % repo
    fs = [l.split('\t')[0] for l in urllib.request.urlopen(raw + 'MANIFEST.tsv', timeout=40).read().decode().splitlines() if l.startswith(aid + '/')]
    fs = [f for f in fs if re.search(r'/(1k|1K-JPG)/', f)] or fs
    col = [f for f in fs if re.search(r'(_Color\.|_diff(use)?_|_col_|_albedo)', f, re.I) and f.endswith(('.jpg', '.png'))]
    ao = [f for f in fs if re.search(r'(AmbientOcclusion|_ao_)', f) and f.endswith(('.jpg', '.png'))]
    im = Image.open(get(raw + col[0], os.path.join(D, key + '_c'))).convert('RGB')
    if ao: im = ImageChops.multiply(im, Image.open(get(raw + ao[0], os.path.join(D, key + '_ao'))).convert('RGB').resize(im.size))
    im = im.resize((256, 256), Image.LANCZOS)  # the mine is dark: lift the pictures so rock still reads by lamp light
    m = sum(im.convert('L').resize((1, 1)).getpixel((0, 0)) for _ in [0]); k = {'lava': 150, 'rock_d': 84}.get(key, 128 if key.startswith('rock') else 88) / max(m, 1)
    im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(k)).enhance(1.12)
    im.save(os.path.join(OUT, 't_%s.webp' % key), quality=82, method=6); return key, aid
with ThreadPoolExecutor(5) as ex: print(list(ex.map(one, T.items())))
