"""Paint-over pass: turns a Blender render into a painted bust like the Part One faces.
grade -> anisotropic (gaussian) Kuwahara strokes, finer on the face -> brush-stroke texture along the form
-> soft painted edge -> 576x576 webp.
Usage: python paint.py renderdir outdir [id ...]   (needs numpy, opencv, pykuwahara, Pillow)"""
import sys, os, json, numpy as np, cv2
from pykuwahara import kuwahara
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def smooth(a, s): return cv2.GaussianBlur(a, (0, 0), s)

def fill_bg(rgb, al):
    """spread edge colours into transparent areas so filters don't pull in black"""
    out = rgb.copy(); m = al > .02
    acc = rgb * al[..., None]; w = al.copy()
    for s in (2, 4, 8, 16, 32):
        A = smooth(acc, s); W = smooth(w, s)
        f = ~m & (W > 1e-4); out[f] = A[f] / W[f, None]; m = m | f
    return out

def strokes(lum, seed, n_ang=12, length=19, amp=1.0):
    """noise smeared along the local form direction (structure tensor), like brush marks"""
    rs = np.random.RandomState(seed); h, w = lum.shape
    noise = smooth(rs.rand(h, w).astype(np.float32), 1.6)
    gx = cv2.Sobel(lum, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(lum, cv2.CV_32F, 0, 1, ksize=3)
    jxx, jyy, jxy = smooth(gx * gx, 6), smooth(gy * gy, 6), smooth(gx * gy, 6)
    ang = .5 * np.arctan2(2 * jxy, jxx - jyy) + np.pi / 2  # along the edges
    out = np.zeros_like(lum); wsum = np.zeros_like(lum)
    for i in range(n_ang):
        a = np.pi * i / n_ang
        k = np.zeros((length, length), np.float32); c = length // 2
        for t in np.linspace(-c, c, length * 2):
            x, y = int(round(c + np.cos(a) * t)), int(round(c + np.sin(a) * t)); k[y, x] = 1
        k /= k.sum(); b = cv2.filter2D(noise, -1, k)
        d = np.abs(np.angle(np.exp(2j * (ang - a)))) / 2
        wt = np.clip(1 - d / (np.pi / n_ang), 0, 1)
        out += b * wt; wsum += wt
    s = out / np.maximum(wsum, 1e-6)
    s = (s - s.mean()) / (s.std() + 1e-6)
    return s * amp

def paint(src, lm, P):
    a = np.asarray(Image.open(src).convert('RGBA')).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3]
    H = rgb.shape[0]
    rgb = fill_bg(rgb, al)
    # ---- grade
    g = P.get('grade', {})
    lum = rgb @ np.array([.3, .59, .11], np.float32)
    sat = g.get('sat', 1.0) * 1.28
    rgb = lum[..., None] + (rgb - lum[..., None]) * sat
    sh = np.array(g.get('shadow', [.86, .94, 1.04]), np.float32); hi = np.array(g.get('high', [1.07, 1.0, .88]), np.float32)
    t = np.clip(lum, 0, 1)[..., None]
    rgb = rgb * (sh * (1 - t) + hi * t)
    c = g.get('contrast', 1.32); piv = g.get('pivot', .36)
    rgb = np.clip((rgb - piv) * c + piv, 0, 1) ** g.get('gamma', 1.0)
    rgb = np.clip(rgb * g.get('gain', 1.0), 0, 1)
    # ---- colour variation, like layered paint (warm/cool blotches)
    rs0 = np.random.RandomState(P.get('seed', 1) + 5)
    n1 = smooth(rs0.randn(H, H).astype(np.float32), H / 40); n1 /= n1.std() + 1e-6
    n2 = smooth(rs0.randn(H, H).astype(np.float32), H / 90); n2 /= n2.std() + 1e-6
    cn = (n1 * .7 + n2 * .3)[..., None] * np.array([1.0, .1, -.9], np.float32)
    rgb = np.clip(rgb * (1 + cn * P.get('colVar', .04)), 0, 1)
    rgb = rgb ** P.get('shadowGamma', 1.16)
    # ---- light falloff: darker towards the bottom and the far side, like the Part One paintings
    yy, xx = np.mgrid[0:H, 0:H].astype(np.float32) / H
    ex, ey = lm['E']
    fall = 1 - P.get('bottomDark', .35) * np.clip((yy - .62) / .38, 0, 1) ** 1.3
    side = P.get('sideDark', .12) * np.clip((xx - ex) * (1 if P.get('lightFrom', 'left') == 'left' else -1) / .5, 0, 1)
    rgb = rgb * (fall - side)[..., None]
    # ---- painter's accents on the face (sockets, cheeks, lips, scars)
    fw = (lm['chin'][1] - lm['top'][1])
    def ell(cx, cy, rx, ry, soft=1.0):
        d = np.hypot((xx - cx) / rx, (yy - cy) / ry)
        return np.clip(1 - d, 0, 1) ** soft
    sock = P.get('socket', .34)
    for e in ('eyeL', 'eyeR'):
        x, y = lm[e]
        m = ell(x, y - .012 * fw, .075 * fw, .05 * fw, .8)[..., None]
        rgb = rgb * (1 - m * sock * np.array([.9, 1.0, 1.05], np.float32))
        mu = ell(x, y + .035 * fw, .06 * fw, .025 * fw, .9)[..., None]
        rgb = rgb * (1 - mu * .14 * np.array([.85, 1.0, 1.0], np.float32))
        m2 = ell(x + (x - ex) * .9, y + .14 * fw, .085 * fw, .06 * fw, 1.2)[..., None]
        rgb = rgb + m2 * P.get('blush', .09) * np.array([.9, .25, .2], np.float32)
    if 'mouth' in lm:
        mx_, my_ = lm['mouth']
        m = ell(mx_, my_, .07 * fw, .03 * fw, .9)[..., None]
        lipc = np.array(P.get('lipTint', [.62, .32, .3]), np.float32)
        rgb = rgb * (1 - m * P.get('lip', .25)) + m * P.get('lip', .25) * lipc * (rgb.mean(-1, keepdims=True) * 1.3 + .1)
        line = ell(mx_, my_ + .002 * fw, .055 * fw, .006 * fw, .6)[..., None]
        rgb = rgb * (1 - line * P.get('lipLine', .35))
    if 'nose' in lm:
        nx, ny = lm['nose']
        rgb = rgb + ell(nx, ny, .035 * fw, .03 * fw, 1.4)[..., None] * P.get('noseRed', .04) * np.array([.9, .2, .15], np.float32)
        rgb = rgb * (1 - ell(nx, ny + .035 * fw, .04 * fw, .012 * fw, .8)[..., None] * .25)
    for (a, b) in P.get('scars', []):
        # scar endpoints in face units from the eye centre
        p0 = np.array([ex + a[0] * fw, ey - a[1] * fw]) * H; p1 = np.array([ex + b[0] * fw, ey - b[1] * fw]) * H
        sc = np.zeros((H, H), np.float32)
        cv2.line(sc, tuple(int(v) for v in p0), tuple(int(v) for v in p1), 1.0, max(3, H // 220), cv2.LINE_AA)
        sc = smooth(sc, H / 900)[..., None]
        rgb = rgb * (1 - sc * .55) + sc * .55 * np.array([.6, .42, .38], np.float32)
        sh = smooth(np.roll(sc[..., 0], 3, 0), 2)[..., None]
        rgb = rgb * (1 - sh * .25)
    # ---- kuwahara: broad strokes, finer on the face
    gray = cv2.cvtColor(np.clip(rgb, 0, 1).astype(np.float32), cv2.COLOR_RGB2GRAY)
    R1, R2 = P.get('r', (7, 4))
    k1 = kuwahara(rgb.astype(np.float32), method='gaussian', radius=R1, sigma=R1 / 2.2, image_2d=gray)
    k2 = kuwahara(rgb.astype(np.float32), method='gaussian', radius=R2, sigma=R2 / 2.2, image_2d=gray)
    d = np.hypot((xx - ex) / (fw * .42), (yy - (ey + fw * .08)) / (fw * .55))
    fm = np.clip(1.6 - d, 0, 1)[..., None]
    out = k1 * (1 - fm) + k2 * fm
    # keep a touch of the crisp eyes
    for e in ('eyeL', 'eyeR'):
        x, y = lm[e]; de = np.hypot(xx - x, (yy - y) * 1.6) / (fw * .09)
        em = np.clip(1.3 - de, 0, 1)[..., None] * P.get('eyeKeep', .55)
        out = out * (1 - em) + (rgb * .7 + k2 * .3) * em
    # ---- brush texture
    L = cv2.cvtColor(np.clip(out, 0, 1).astype(np.float32), cv2.COLOR_RGB2GRAY)
    st = strokes(smooth(L, 4), P.get('seed', 1), length=31, amp=1.0)
    amt = P.get('tex', .03) * (1 - .75 * fm[..., 0])
    out = out * (1 + st[..., None] * amt[..., None])
    # canvas grain
    rs = np.random.RandomState(9)
    gr = smooth(rs.randn(H, H).astype(np.float32), 1.2)
    out = out * (1 + gr[..., None] * .012)
    # ---- painted edge
    al2 = smooth(al, 1.4)
    edge_n = smooth(rs.rand(H, H).astype(np.float32), 3) - .5
    al2 = np.clip((al2 - .5) * 2.2 + .5 + edge_n * .35 * (al2 > .02) * (al2 < .98), 0, 1)
    al2 = np.minimum(al2, smooth(al, 2.5) * 1.6)
    # soften anything that runs into the top or the upper sides of the frame (long hair, hoods), so no hard square edge shows in dialogue
    ed = P.get('edgeFade', .07)
    side = np.clip(np.minimum(xx, 1 - xx) / ed, 0, 1) ** .8
    side = side + (1 - side) * np.clip((yy - .62) / .2, 0, 1)
    al2 *= side * np.clip(yy / ed, 0, 1) ** .8
    if P.get('fadeBottom', 0):
        al2 *= 1 - P['fadeBottom'] * np.clip((yy - .82) / .18, 0, 1)
    img = np.dstack([np.clip(out, 0, 1), al2])
    im = Image.fromarray((img * 255).astype(np.uint8), 'RGBA')
    im = im.resize((576, 576), Image.LANCZOS)
    if P.get('glowFx'):
        im = glow(im, P['glowFx'])
    return im

def glow(im, col):
    a = np.asarray(im).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3]
    c = np.array([int(col[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32)
    halo = smooth(al, 18)
    lum = rgb.mean(-1, keepdims=True)
    rgb = rgb * .55 + (lum * .6 + .25) * c * .65
    rgb = np.clip(rgb + smooth(rgb * al[..., None], 6) * .25, 0, 1)
    out_al = np.clip(np.maximum(al * .92, halo * .55), 0, 1)
    rgb = rgb * (al[..., None]) + c * (1 - al[..., None])
    return Image.fromarray((np.dstack([rgb, out_al]) * 255).astype(np.uint8), 'RGBA')

if __name__ == '__main__':
    import specs
    rd, od = sys.argv[1], sys.argv[2]; only = sys.argv[3:]
    for c in specs.CAST:
        if only and c['id'] not in only: continue
        lm = json.load(open(os.path.join(rd, c['id'] + '.json')))
        im = paint(os.path.join(rd, c['id'] + '.png'), lm, c.get('paint', {}))
        p = os.path.join(od, c['id'] + '.webp'); im.save(p, 'WEBP', quality=86, method=6)
        print('painted', p, os.path.getsize(p))
