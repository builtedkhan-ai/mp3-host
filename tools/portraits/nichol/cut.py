"""Cut a Justin Nichol painting off its flat light background into a 576px game portrait.
Usage: python -I cut.py <source.png> <out.png> x0 y0 size [bg_tol]
The source is the painting with its plain studio-grey background (OpenGameArt originals).
Background = pixels joined to the image border whose colour is near the border's grey.
Edge pixels are un-blended from the grey so no light halo shows on dark game panels."""
import sys, numpy as np
from collections import deque
from PIL import Image, ImageFilter, ImageEnhance
src, dst, x0, y0, size = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6])
tol = float(sys.argv[6]) if len(sys.argv) > 6 else 22
im = Image.open(src).convert('RGB').crop((x0, y0, x0 + size, y0 + size))
a = np.asarray(im, np.float32); H, W, _ = a.shape
border = np.concatenate([a[0], a[:, 0], a[:, -1]])  # bottom edge is body, not background
bg = np.median(border[border.mean(1) > 180], 0)
dist = np.sqrt(((a - bg) ** 2).sum(2))
near = dist < tol
seen = np.zeros((H, W), bool); q = deque()
for y in range(H):
    for x in (0, W - 1):
        if near[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
for x in range(W):
    if near[0, x] and not seen[0, x]: seen[0, x] = True; q.append((0, x))
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        yy, xx = y + dy, x + dx
        if 0 <= yy < H and 0 <= xx < W and near[yy, xx] and not seen[yy, xx]:
            seen[yy, xx] = True; q.append((yy, xx))
fg = Image.fromarray((~seen * 255).astype(np.uint8))
# drop specks: keep only the big shape (close small holes, remove islands)
fg = fg.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
fg = fg.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
hard = np.asarray(fg) > 127
# edge pixels: colour = nearby solid paint, alpha = how far the pixel sits from the grey toward it
band = (np.asarray(fg.filter(ImageFilter.MaxFilter(5))) > 127) & ~(np.asarray(fg.filter(ImageFilter.MinFilter(9))) > 127)
m = (hard & ~band).astype(np.float32)
k = np.exp(-np.arange(-12, 13) ** 2 / (2 * 4.0 ** 2)); k /= k.sum()
def gblur(v):
    v = np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 0, v)
    return np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 1, v)
C = np.stack([gblur(a[..., i] * m) for i in range(3)], -1) / np.maximum(gblur(m), 1e-4)[..., None]
v = C - bg; pv = a - bg
proj = np.clip((pv * v).sum(2) / np.maximum((v * v).sum(2), 1), 0, 1)
soft = band & (proj < 0.95)
alpha = hard.astype(np.float32); alpha[soft] = proj[soft]; alpha[band & ~soft] = 1
rgb = np.where(soft[..., None], np.clip(C, 0, 255), a)
alpha = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5)), np.float32) / 255
alpha[hard & ~band] = 1
out = Image.fromarray(rgb.astype(np.uint8))
# mild grade towards the Part 1 Flare portraits (a touch less saturated and bright)
out = ImageEnhance.Color(out).enhance(0.88); out = ImageEnhance.Contrast(out).enhance(1.04)
o = np.asarray(out, np.float32) * 0.93 + 4
out = Image.fromarray(o.clip(0, 255).astype(np.uint8)).convert('RGBA')
out.putalpha(Image.fromarray((alpha * 255).astype(np.uint8)))
out = out.resize((576, 576), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.0, percent=30, threshold=2))
out.save(dst)
