#!/usr/bin/env python3
"""Bake ordinary enemy bodies (ASC.ENB) from old-school FPS sprite sheets (8 or 5 turns per row, cyan backdrop).
The art: OpenGameArt entries by Nmn, CC0 (see fps_enemies.json for each sheet and its page). Copies of the sheets
are in github.com/zuujis-cc0/opengameart-2d-art-15 and -16; fps_enemies.json gives the sha256 of each file.
Usage:
    python3 tools/cast-bodies/bake_fps.py /folder/with/the/sheets [type ...]
Writes src/assets/cast/e_<type>.webp and merges the types into src/js/sprites/enemy-bodies.js (other types kept).

How a sheet is read: each row of the sheet is one frame of one move; a row holds 8 turns (front, front-left, left,
back-left, back, back-right, right, front-right) or 5 turns (front to back, the other side is the mirror).
Game turns: 0 W, 1 NW, 2 N, 3 NE, 4 E, 5 SE, 6 S, 7 SW (renDir in engine/15)."""
import sys, os, json, hashlib
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fpsrc'; ONLY = set(sys.argv[2:])
Q = .72

def mask_of(a, bgc):
    rgb = a[..., :3].astype(int)
    cy = (rgb[..., 0] < 90) & (rgb[..., 1] > 175) & (rgb[..., 2] > 175)
    m = (a[..., 3] > 20) & ~cy
    if bgc is not None: m &= ~((np.abs(rgb - np.array(bgc[:3])).sum(-1) < 6))
    return m

def bands(m):
    r = m.sum(1); on = r > 0; out = []; y = 0; H = len(r)
    while y < H:
        if on[y]:
            y0 = y
            while y < H and on[y]: y += 1
            if y - y0 > 8: out.append([y0, y])
        y += 1
    med = float(np.median([b[1] - b[0] for b in out]))
    res = []
    for y0, y1 in out:   # rows that touch: split at the thinnest line
        n = int(round((y1 - y0) / med))
        if n < 2: res.append((y0, y1)); continue
        cuts = [y0]
        for k in range(1, n):
            c = y0 + (y1 - y0) * k // n; lo, hi = c - int(med * .3), c + int(med * .3)
            cuts.append(lo + int(np.argmin(r[lo:hi])))
        cuts.append(y1); res += [(cuts[k], cuts[k + 1]) for k in range(n)]
    return res

def segs(bm, want):
    cols = np.where(bm.any(0))[0]
    for gap in (6, 4, 3, 8, 12, 2):
        out = []; s = p = cols[0]
        for c in cols[1:]:
            if c - p > gap: out.append((s, p + 1)); s = c
            p = c
        out.append((s, p + 1))
        out = [o for o in out if o[1] - o[0] > 4 or bm[:, o[0]:o[1]].sum() > 30]
        if len(out) in want: return out
    # glued figures: merge the smallest gaps or split the widest piece until the count fits
    return None

def figure(a, m, y0, y1, x0, x1):
    sub = a[y0:y1, x0:x1].copy(); mm = m[y0:y1, x0:x1]
    ys, xs = np.where(mm)
    if len(ys) == 0: return None
    bx0, bx1, by0, by1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    sub[..., 3] = np.where(mm, 255, 0); sub[~mm] = 0
    im = Image.fromarray(sub[by0:by1, bx0:bx1], 'RGBA')
    # feet: bottom of the figure; across: middle of its lowest fifth (legs, not an arm thrown out)
    low = mm[by0 + int((by1 - by0) * .8):by1, bx0:bx1]; lx = np.where(low)[1]
    fx = float(np.median(lx)) if len(lx) else (bx1 - bx0) / 2
    return im, -fx, -(by1 - by0)

def scaled(im, sc):
    if abs(sc - 1) < .01: return im
    w, h = max(1, round(im.width * sc)), max(1, round(im.height * sc))
    arr = np.asarray(im).astype(float); al = arr[..., 3:4] / 255.0; arr[..., :3] *= al
    pm = Image.fromarray(arr.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
    p = np.asarray(pm).astype(float); al = np.maximum(p[..., 3:4], 1) / 255.0
    p[..., :3] = np.clip(p[..., :3] / al, 0, 255); p[p[..., 3] < 60] = 0; p[p[..., 3] >= 60, 3] = 255
    return Image.fromarray(p.astype(np.uint8), 'RGBA')

COL8 = [6, 7, 0, 1, 2, 3, 4, 5]          # sheet turn -> game turn
COL5 = {0: 6, 1: 7, 2: 0, 3: 1, 4: 2}    # mirrored: 7->5, 0->4, 1->3

def read_sheet(path):
    a = np.array(Image.open(path).convert('RGBA'))
    bgc = a[0, 0] if not (a[0, 0, 1] > 175 and a[0, 0, 2] > 175 and a[0, 0, 0] < 90) and a[0, 0, 3] > 20 else None
    m = mask_of(a, bgc); B = bands(m); rows = []
    for (y0, y1) in B:
        S = segs(m[y0:y1], (8, 5))
        if not S: rows.append(None); continue
        turns = [None] * 8
        for i, (x0, x1) in enumerate(S):
            f = figure(a, m, y0, y1, x0, x1)
            if not f: continue
            if len(S) == 8: turns[COL8[i]] = f
            else:
                turns[COL5[i]] = f
                if i in (1, 2, 3):
                    im, ox, oy = f; mi = im.transpose(Image.FLIP_LEFT_RIGHT)
                    turns[{1: 5, 2: 4, 3: 3}[i]] = (mi, -(im.width + ox), oy)
        rows.append(turns)
    return rows

def bake(tid, e):
    path = os.path.join(SRC, e['file'])
    if e.get('sha') and not hashlib.sha256(open(path, 'rb').read()).hexdigest().startswith(e['sha']):
        raise SystemExit('sheet changed: ' + path)
    rows = read_sheet(path)
    bad = [i for i, r in enumerate(rows) if r is None or any(t is None for t in r)]
    used = set(sum([e[k] for k in ('stance', 'run', 'swing', 'cast')], []))
    if bad and used & set(bad): raise SystemExit('%s: rows %s could not be read (%d rows)' % (tid, sorted(used & set(bad)), len(rows)))
    st = rows[e['stance'][0]][6]; hgt = st[0].height
    sc = min(1.0, e['h'] * Q / hgt); k = e['h'] / (hgt * sc)
    frames = []
    for anim in ('stance', 'run', 'swing', 'cast'):
        seq = e[anim]
        if anim == 'run' and len(seq) < 8: seq = (seq * 8)[:8]
        for i, ri in enumerate(seq):
            for d in range(8):
                im, ox, oy = rows[ri][d]
                frames.append((anim, i, d, (scaled(im, sc), ox * sc, oy * sc)))
    W = 1024 if sum(f[3][0].width * f[3][0].height for f in frames) < 1.1e6 else 2048
    order = sorted(range(len(frames)), key=lambda q: -frames[q][3][0].height)
    pos, x, y, sh, seen = {}, 0, 0, 0, {}
    for q in order:
        im = frames[q][3][0]; key = (frames[q][3][0].tobytes(), im.size)
        if key in seen: pos[q] = seen[key]; continue   # the same row used twice: store it once
        if x + im.width > W: x = 0; y += sh + 1; sh = 0
        pos[q] = seen[key] = (x, y); x += im.width + 1; sh = max(sh, im.height)
    atlas = Image.new('RGBA', (W, y + sh)); fr = {}; done = set()
    for q, (anim, i, d, (im, ox, oy)) in enumerate(frames):
        fr.setdefault(anim, [])
        while len(fr[anim]) <= i: fr[anim].append([[0, 0, 1, 1, 0, 0]] * 8)
        px, py = pos[q]
        if (px, py) not in done: atlas.alpha_composite(im, (px, py)); done.add((px, py))
        row = list(fr[anim][i]); row[d] = [px, py, im.width, im.height, round(ox, 1), round(oy, 1)]; fr[anim][i] = row
    out = os.path.join(REPO, 'src', 'assets', 'cast', 'e_' + tid + '.webp')
    atlas.save(out, 'WEBP', quality=80, method=6, alpha_quality=85)
    print(tid, e['file'], len(rows), 'rows', atlas.size, os.path.getsize(out) // 1024, 'KB', 'k', round(k, 3))
    return {'u': 'cast/e_' + tid + '.webp', 'k': round(k, 4), 'g': e.get('ghost', 0), 'fr': fr}

def main():
    es = json.load(open(os.path.join(HERE, 'fps_enemies.json')))
    jsf = os.path.join(REPO, 'src', 'js', 'sprites', 'enemy-bodies.js'); t = open(jsf).read()
    i = t.find('/*DATA*/') + 8; data, end = json.JSONDecoder().raw_decode(t[i:]); head = t[:i]; tail = t[i + end:]
    for tid, e in es.items():
        if tid.startswith('_') or (ONLY and tid not in ONLY): continue
        data[tid] = bake(tid, e)
    if 'bake_fps' not in head:
        head = head.replace('/* Enemy bodies.', '/* Enemy bodies. ' + es['_credit'] + ', baked by tools/cast-bodies/bake_fps.py.\n  ', 1)
    open(jsf, 'w').write(head + json.dumps(data, separators=(',', ':')) + tail)

if __name__ == '__main__':
    main()
