#!/usr/bin/env python3
"""Part 3 grounds: CC0 photo textures (Poly Haven / ambientCG through the zuujis-cc0 GitHub mirror). None are used by the battles or the outings.
    python3 -I tools/world-art/grounds.py   needs pillow and numpy; writes src/assets/img/world/g_<key>.webp"""
import os, re, sys, json, subprocess, urllib.request, io
import numpy as np
from PIL import Image
G = {'grass': 'Grass 001', 'meadow': 'Ground 037', 'dry': 'Withered Grass', 'path': 'Park Dirt', 'farm': 'Farm Furrows', 'rock': 'Rocky Trail', 'bed': 'Ganges River Pebbles', 'yard': 'Grassy Cobblestone', 'cell': 'Cobblestone Floor 06', 'cwall': 'Castle Brick 01'}
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'src/assets/img/world'); D = os.path.join(os.environ.get('WORLD_SRC', '/home/user/art3'), 'gr'); RAW = 'https://raw.githubusercontent.com/zuujis-cc0/'
def url(u): return urllib.request.urlopen(u, timeout=60).read()
def cat():
    p = os.path.join(D, 'cat.json')
    if os.path.exists(p): return json.load(open(p))
    A = {}
    for t in ('ground', 'stone', 'brick', 'paving', 'walls', 'wood'):
        for n in ('', '-2', '-3', '-4'):
            try: s = url(RAW + 'cc0-catalog/HEAD/topics/' + t + n + '.md').decode()
            except Exception: break
            for m in re.finditer(r'<a href="([^"]+)"><img src="([^"]+)"[^>]*alt="([^"]*)"', s): A[m.group(3)] = m.group(1, 2)
    json.dump(A, open(p, 'w')); return A
def main():
    A = cat(); os.makedirs(OUT, exist_ok=True)
    for k, n in G.items():
        repo, aid = re.match(r'https://github.com/zuujis-cc0/([^/]+)/tree/main/(.+)', A[n][0]).groups(); fs = [l.split('\t')[0] for l in url(RAW + repo + '/main/MANIFEST.tsv').decode().split('\n') if l.startswith(aid + '/')]
        one = [f for f in fs if re.search(r'/(1k|1K-JPG)/', f)] or fs; c = [f for f in one if re.search(r'(_Color\.|_diff(use)?_|_col_|_albedo)', f, re.I) and f.endswith(('.jpg', '.png'))][0]; ao = [f for f in one if re.search(r'(AmbientOcclusion|_ao_)', f) and f.endswith(('.jpg', '.png'))]
        a = np.asarray(Image.open(io.BytesIO(url(RAW + repo + '/main/' + c))).convert('RGB').resize((1024, 1024))).astype(float)
        if ao: a *= np.asarray(Image.open(io.BytesIO(url(RAW + repo + '/main/' + ao[0]))).convert('L').resize((1024, 1024)))[..., None] / 255 * .5 + .5
        im = Image.fromarray(a.clip(0, 255).astype('uint8')).resize((512, 512), Image.LANCZOS); f = os.path.join(OUT, 'g_' + k + '.webp'); im.save(f, 'WEBP', quality=78, method=6); print(k, n, aid, os.path.getsize(f) // 1024, 'KB', flush=True)
if __name__ == '__main__': main()
