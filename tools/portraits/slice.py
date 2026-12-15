"""Cut a 3x3 portrait grid into game portraits.
python3 tools/portraits/slice.py grid.png [--ids a,b,...] [--out src/assets/img/portraits] [--tol 26]
Each cell: trim gaps, flood-fill the flat background from the edges to transparent
(soft edge), scale to 576x576 with the head near the top like the old portraits, save webp."""
import sys, argparse
from PIL import Image, ImageFilter, ImageChops
import numpy as np
from collections import deque

IDS = "marrow,a9_sabe,a8_lio,pia,calloway,ama,a1_tilda,a1_clerk,a4_ashe"

def find_cells(im, n=3):
    g = np.asarray(im.convert('L'), dtype=np.float32)
    H, W = g.shape
    def bands(prof, L):
        # gap lines are dark rows/cols: look near each expected 1/3 line for the darkest band
        cuts = [0]
        for k in range(1, n):
            c = int(L * k / n); w = max(4, L // 25)
            seg = prof[c - w:c + w]; m = seg.min()
            idx = np.where(seg <= m + 6)[0] + c - w
            cuts.append((idx.min(), idx.max() + 1))
        cuts.append(L)
        out = []; prev = 0
        for k in range(1, n):
            a, b = cuts[k]; out.append((prev, a)); prev = b
        out.append((prev, L)); return out
    return bands(g.mean(0), W), bands(g.mean(1), H)

def key_bg(cell, tol):
    a = np.asarray(cell.convert('RGB'), dtype=np.int16); H, W, _ = a.shape
    border = np.concatenate([a[2, :], a[-3, :], a[:, 2], a[:, -3]])
    bg = np.median(border, axis=0)
    d = np.abs(a - bg).sum(2)
    near = d < tol
    mask = np.zeros((H, W), bool); q = deque()
    for x in range(W):
        for y in (0, H - 1):
            if near[y, x] and not mask[y, x]: mask[y, x] = True; q.append((y, x))
    for y in range(H):
        for x in (0, W - 1):
            if near[y, x] and not mask[y, x]: mask[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy, xx = y+dy, x+dx
            if 0 <= yy < H and 0 <= xx < W and not mask[yy, xx] and near[yy, xx]:
                mask[yy, xx] = True; q.append((yy, xx))
    alpha = Image.fromarray(np.where(mask, 0, 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    out = cell.convert('RGBA'); out.putalpha(alpha); return out

def fit(p, S=576):
    bb = p.split()[3].point(lambda v: 255 if v > 40 else 0).getbbox()
    if not bb: return p.resize((S, S))
    x0, y0, x1, y1 = bb
    side = max(x1 - x0, (p.height - y0)) * 1.06
    cx = (x0 + x1) / 2; top = y0 - side * 0.05
    box = (int(cx - side / 2), int(top), int(cx + side / 2), int(top + side))
    canvas = Image.new('RGBA', (box[2]-box[0], box[3]-box[1]), (0,0,0,0))
    canvas.alpha_composite(p, (-box[0], -box[1]))
    return canvas.resize((S, S), Image.LANCZOS)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('grid'); ap.add_argument('--ids', default=IDS)
    ap.add_argument('--out', default='src/assets/img/portraits'); ap.add_argument('--tol', type=int, default=26)
    ap.add_argument('--pad', type=int, default=6)
    a = ap.parse_args(); im = Image.open(a.grid).convert('RGB'); ids = a.ids.split(',')
    cols, rows = find_cells(im)
    i = 0
    for (y0, y1) in rows:
        for (x0, x1) in cols:
            cell = im.crop((x0 + a.pad, y0 + a.pad, x1 - a.pad, y1 - a.pad))
            fit(key_bg(cell, a.tol)).save(f"{a.out}/{ids[i]}.webp", 'WEBP', quality=88, method=6)
            print('wrote', ids[i], (x0, y0, x1, y1)); i += 1
