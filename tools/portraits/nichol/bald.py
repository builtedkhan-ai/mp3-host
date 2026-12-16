"""Paint Joni (Justin Nichol, 'Joni, the drunkard', CC-BY-SA 3.0) bald for Drill Master Coyle.
Usage: python -I bald.py <joni_500x625.png> <out.png>
Cuts the grey background, removes the top hair, paints a shaded scalp, greys the beard a little,
then crops square with the head near the top and scales to 576."""
import sys, numpy as np
from collections import deque
from PIL import Image, ImageFilter, ImageEnhance
src, dst = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB'), np.float32); H, W, _ = a.shape
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
# --- background (flat grey joined to the top/side edges)
border = np.concatenate([a[0], a[:, 0], a[:, -1]]); bg = np.median(border[border.mean(1) > 180], 0)
dist = np.sqrt(((a - bg) ** 2).sum(2)); near = dist < 22
seen = np.zeros((H, W), bool); q = deque()
for y in range(H):
    for x in (0, W - 1):
        if near[y, x]: seen[y, x] = True; q.append((y, x))
for x in range(W):
    if near[0, x] and not seen[0, x]: seen[0, x] = True; q.append((0, x))
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        yy, xx = y + dy, x + dx
        if 0 <= yy < H and 0 <= xx < W and near[yy, xx] and not seen[yy, xx]: seen[yy, xx] = True; q.append((yy, xx))
fg = (~seen).astype(np.float32)
# --- skull: ellipse through forehead and ear
cx, cy, rx, ry = 248.0, 230.0, 107.0, 128.0
ex, ey = (X - cx) / rx, (Y - cy) / ry
pw = np.where(ey < 0, 2.35, 2.0)  # a little squarer on top, like a real crown
r2 = (np.abs(ex) ** pw + np.abs(ey) ** pw) ** (2 / pw)
inside = r2 <= 1
# hair cut: everything outside the skull above the ears goes; low side hair trimmed close to the skull
grow = np.sqrt(np.clip(r2, 0, None))
keep_out = (Y > 238) & (grow < 1.10)
fg = np.where(inside | keep_out | (Y > 300), fg, 0)
# grey pockets that were walled in by the removed hair are background too
q = deque(zip(*np.where(fg == 0)))
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        yy, xx = y + dy, x + dx
        if 0 <= yy < H and 0 <= xx < W and fg[yy, xx] > 0 and dist[yy, xx] < 32 and grow[yy, xx] > 1.0:
            fg[yy, xx] = 0; q.append((yy, xx))
# --- region to repaint: top of the skull, down to the old hairline
lum = a.mean(2)
hairline = 186 + 22 * np.clip(1 - np.abs(X - 262) / 70, 0, 1)   # hair dips lower mid-forehead
paint = inside & ((Y < hairline) | ((lum < 95) & (Y < 214) & (X > 205)) | ((lum < 95) & (Y < 236) & (X > 318)))
# never repaint the eyebrows (left brow ~x150-205, y193-212)
paint &= ~((Y > 188) & (X < 205))
paint_ext = paint | (~inside & (Y < 236))  # outside is cut away anyway; keeps the old grey out of the skull edge
pm = Image.fromarray((paint_ext * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(6))
w = np.asarray(pm, np.float32)[..., None] / 255
# skin colours sampled from the lit and shaded forehead
lit = np.median(a[165:188, 165:215].reshape(-1, 3), 0)
shd = np.median(a[255:290, 300:325].reshape(-1, 3), 0)
nz = np.sqrt(np.clip(1 - r2, 0, 1))
L = np.array([-0.55, -0.55, 0.63]); L /= np.linalg.norm(L)
d = np.clip(ex * L[0] + ey * L[1] + nz * L[2], 0, 1)
shade = np.clip((d - 0.15) / 0.75, 0, 1) ** 1.2
col = shd + (lit - shd) * shade[..., None]
spec = np.exp(-(((X - (cx - 42)) / 30) ** 2 + ((Y - (cy - 105)) / 16) ** 2))[..., None] * 38
col = col + spec
# rim darkening toward the skull edge, like the painting's outlines
rim = np.clip((np.sqrt(np.clip(r2, 0, 1)) - 0.86) / 0.14, 0, 1)[..., None]
col = col * (1 - 0.45 * rim) + np.array([60, 36, 26]) * 0.45 * rim
# brush texture: soft streaks along the skull curve
rng = np.random.default_rng(7)
n = rng.normal(0, 1, (H, W)).astype(np.float32)
n = np.asarray(Image.fromarray(((n * 40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2)), np.float32) - 128
n2 = rng.normal(0, 1, (H // 6 + 1, W // 6 + 1)).astype(np.float32)
n2 = np.asarray(Image.fromarray(((n2 * 40) + 128).clip(0, 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3)), np.float32)[:H, :W] - 128
col = col + n[..., None] * 0.45 + n2[..., None] * np.array([0.16, 0.12, 0.10])
# a faint stubble shadow where the hair was
stub = np.clip(1 - np.abs(Y - hairline) / 30, 0, 1) * paint
col = col * (1 - 0.10 * stub[..., None])
a = a * (1 - w) + col * w
# --- grey the beard and the remaining side hair a little (salt and pepper)
s = a.max(2) - a.min(2)
hairpx = (lum < 90) & (fg > 0) & ~paint & (Y > 180) & (a[..., 0] > a[..., 2] + 6)
g = np.asarray(Image.fromarray((hairpx * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5)), np.float32)[..., None] / 255
# salt and pepper: lift the strands' own light and dark into grey, streaked so it reads as hair
streak = np.asarray(Image.fromarray(((rng.normal(0, 1, (H, W)) * 50) + 128).clip(0, 255).astype(np.uint8)).resize((W, H // 3)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(0.8)), np.float32)[..., None] / 255
grey = a.mean(2, keepdims=True) * np.array([1.0, 0.99, 0.98]) * 2.0 + 30 + (streak - 0.5) * 45
a = a * (1 - 0.7 * g) + grey * 0.7 * g
a = a.clip(0, 255)
# --- soft alpha edge and un-blend from grey
fgi = Image.fromarray((fg * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
hard = np.asarray(fgi) > 127
band = (np.asarray(fgi.filter(ImageFilter.MaxFilter(5))) > 127) & ~(np.asarray(fgi.filter(ImageFilter.MinFilter(13))) > 127) & ~inside
# edge pixels: colour = nearby solid paint, alpha = how far the pixel sits from the grey toward it
m = (hard & ~band).astype(np.float32)
k = np.exp(-np.arange(-12, 13) ** 2 / (2 * 5.0 ** 2)); k /= k.sum()
def gblur(v):
    v = np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 0, v)
    return np.apply_along_axis(lambda r: np.convolve(r, k, 'same'), 1, v)
num = np.stack([gblur(a[..., i] * m) for i in range(3)], -1)
den = gblur(m)[..., None]
C = num / np.maximum(den, 1e-4)
v = C - bg; pv = a - bg
proj = np.clip((pv * v).sum(2) / np.maximum((v * v).sum(2), 1), 0, 1)
alpha = hard.astype(np.float32)
soft = band & (proj < 0.95)
alpha[soft] = proj[soft]; alpha[band & ~soft] = 1
a = np.where(soft[..., None], np.clip(C, 0, 255), a)
alpha = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5)), np.float32) / 255
alpha[hard & ~band] = 1
out = Image.fromarray(a.astype(np.uint8))
out = ImageEnhance.Color(out).enhance(0.9); out = ImageEnhance.Contrast(out).enhance(1.05)
o = np.asarray(out, np.float32) * 0.9 + 4
out = Image.fromarray(o.clip(0, 255).astype(np.uint8)).convert('RGBA'); out.putalpha(Image.fromarray((alpha * 255).astype(np.uint8)))
x0, y0, size = 38, 64, 420  # head near the top, as close as the Part 1 faces
c = Image.new('RGBA', (size, size), (0, 0, 0, 0)); c.alpha_composite(out, (-x0, -y0))
c = c.resize((576, 576), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.0, percent=30, threshold=2))
c.save(dst)
