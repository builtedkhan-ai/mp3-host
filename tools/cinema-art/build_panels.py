"""Comic panel art for cinema.js: packs the downloaded pictures the panels use into one atlas.

Run fetch_panels.sh first (downloads into /tmp/pan/dl and /tmp/gi), then:
  python3 -I tools/cinema-art/build_panels.py
It renders the SVGs (render_svg.js, headless Chromium), cuts the raster art, trims everything and writes
  src/assets/img/panels/atlas.webp   and   src/js/sprites/panel-lib.js  (ASC.panelLib = {at, S:{name:[x,y,w,h]}}).
Nothing here is drawn: every shape is a downloaded picture (sources and licences in README.md)."""
import json, os, subprocess, sys
import xml.etree.ElementTree as ET
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DL, GI, TMP = '/tmp/pan/dl', '/tmp/gi', '/tmp/pan/r'
os.makedirs(TMP, exist_ok=True)

# game-icons.net silhouettes (CC BY 3.0, Lorc and Delapouite) used as ink shapes
ICONS = {'wave': 'lorc_big-wave', 'village': 'delapouite_village', 'castle': 'delapouite_castle', 'doors': 'delapouite_closed-doors',
         'scales': 'lorc_scales', 'stones': 'delapouite_stone-pile', 'bricks': 'delapouite_brick-pile', 'wall': 'delapouite_broken-wall',
         'beam': 'delapouite_i-beam', 'gears': 'lorc_gears', 'person': 'delapouite_person', 'walk': 'delapouite_walk',
         'sword': 'lorc_broadsword', 'heart': 'lorc_glass-heart', 'stamper': 'delapouite_stamper', 'hook': 'lorc_fishing-hook', 'harpoon': 'lorc_harpoon-chain'}
SIZE = {'person': 300, 'walk': 300, 'heart': 96, 'sword': 300, 'stamper': 160, 'hook': 96, 'harpoon': 128}

def golem_svg():
    """GuieA_7's golem painting with its backdrop layers switched off."""
    for pre, uri in [('', 'http://www.w3.org/2000/svg'), ('inkscape', 'http://www.inkscape.org/namespaces/inkscape'),
                     ('sodipodi', 'http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd'), ('xlink', 'http://www.w3.org/1999/xlink'),
                     ('dc', 'http://purl.org/dc/elements/1.1/'), ('cc', 'http://creativecommons.org/ns#'), ('rdf', 'http://www.w3.org/1999/02/22-rdf-syntax-ns#')]:
        ET.register_namespace(pre, uri)
    t = ET.parse(os.path.join(DL, 'g_golem.svg'))
    for g in t.iter('{http://www.w3.org/2000/svg}g'):
        if g.get('{http://www.inkscape.org/namespaces/inkscape}label') in ('bg', 'bg fx', 'bg shadow'):
            g.set('style', 'display:none')
    out = os.path.join(TMP, 'golem_nobg.svg'); t.write(out); return out

def render():
    jobs = [{'src': golem_svg(), 'out': os.path.join(TMP, 'golem.png'), 'h': 1024}]
    for k, v in ICONS.items():
        jobs.append({'src': os.path.join(GI, v + '.svg'), 'out': os.path.join(TMP, k + '.png'), 'h': 512, 'strip': True})
    jf = os.path.join(TMP, 'jobs.json'); json.dump(jobs, open(jf, 'w'))
    env = dict(os.environ); env['NODE_PATH'] = subprocess.check_output(['npm', 'root', '-g'], text=True).strip()
    subprocess.check_call(['node', os.path.join(ROOT, 'tools/cinema-art/render_svg.js'), jf], env=env)

def trim(im, pad=2):
    b = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    im = im.crop(b); out = Image.new('RGBA', (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0)); out.paste(im, (pad, pad)); return out

def fit(im, m):
    s = m / max(im.size)
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS) if s < 1 else im

def pieces():
    P = {}
    P['golem'] = fit(trim(Image.open(os.path.join(TMP, 'golem.png')).convert('RGBA')), 640)
    for k in ICONS:
        P[k] = fit(trim(Image.open(os.path.join(TMP, k + '.png')).convert('RGBA')), SIZE.get(k, 380))
    # the wave as one solid mass: in each column, everything below the wave's top edge (its stripes sit on top of this)
    wv = Image.open(os.path.join(TMP, 'wave.png')).convert('RGBA'); A = wv.getchannel('A'); px = A.load(); solid = Image.new('RGBA', A.size, (255, 255, 255, 0)); sp = solid.load()
    for x in range(A.width):
        top = next((y for y in range(A.height) if px[x, y] > 128), None)
        if top is None: continue
        for y in range(A.height): sp[x, y] = (255, 255, 255, px[x, y] if y < top + 2 else 255)
    P['wave_solid'] = fit(trim(solid), SIZE.get('wave', 380))
    # people: Flare's avatar bodies (Clint Bellanger and the Flare team, CC BY-SA 3.0), the game's own body art, layered, smoothed into
    # clean silhouettes (alpha only: the colours are set in the game; the baked floor shadow is dropped by the threshold)
    import re as _re
    from PIL import ImageFilter
    FLB = json.loads(_re.search(r'A\.FLB=(\{.*?\});', open(os.path.join(ROOT, 'src/js/sprites/bodies.js')).read(), _re.S).group(1))
    for k, gen, d, layers in [('man', 'male', 3, ['boots', 'pants', 'shirt', 'vest', 'hands', 'headSkin', 'headHair']),
                              ('woman', 'female', 3, ['boots', 'pants', 'skirt', 'shirt', 'vest', 'hands', 'headSkin', 'headHair'])]:
        x, y, w, h = FLB[gen]['fr']['stance'][0][d][:4]; c = Image.new('RGBA', (w, h))
        for L in layers: c.alpha_composite(Image.open(os.path.join(ROOT, 'src/assets/img/bodies/%s-%s.webp' % (gen, L))).convert('RGBA').crop((x, y, x + w, y + h)))
        A = c.getchannel('A').point(lambda a: 255 if a > 200 else 0).resize((w * 5, h * 5), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)).point(lambda a: 255 if a > 120 else 0)
        sil = Image.new('RGBA', A.size, (255, 255, 255, 0)); sil.putalpha(A); P[k] = fit(trim(sil.filter(ImageFilter.SMOOTH_MORE)), 320)
    # the measuring scene (engine/09): F0x0ne's desk (2D Furniture Pack, CC BY 4.0), cron's old parchment (CC0),
    # Nia Mi's wax seal and ornament (CC0)
    MS = '/tmp/pan/ms'
    P['desk'] = fit(trim(Image.open(os.path.join(MS, 'furn/Furniture Pack/Side View Assets/Desk2_SideAngle.PNG')).convert('RGBA')), 560)
    P['parch'] = fit(trim(Image.open(os.path.join(MS, 'parch.png')).convert('RGBA')), 420)
    P['seal'] = fit(trim(Image.open(os.path.join(MS, 'wax/WaxStamps-Ornaments/WaxStamp2.png')).convert('RGBA')), 150)
    P['orn'] = fit(trim(Image.open(os.path.join(MS, 'wax/WaxStamps-Ornaments/Ornament1.png')).convert('RGBA')), 200)
    # KokoroReflections' pirate ship (CC BY 4.0)
    P['ship'] = fit(trim(Image.open(os.path.join(DL, 'ship.png')).convert('RGBA')), 420)
    # Pavel Kutejnikov's hand-painted chain (CC0): one front link and one side link
    ch = Image.open(os.path.join(DL, 'chain/chain/chain.png')).convert('RGBA')
    P['link_o'] = fit(trim(ch.crop((40, 40, 210, 320))), 120)
    P['link_i'] = fit(trim(ch.crop((90, 380, 175, 680))), 120)
    # fish from the CC0 Fish Pack (clker.com public domain clip art)
    for k, f in [('fish1', 'Fish/11954412511420549680molumen_Fish_.svg.med.png'), ('fish2', 'Fish/1322601728964270501Generic Fish.svg.med.png'),
                 ('fish3', 'Fish/1326827299709641255Red Aquarium Fish.svg.med.png')]:
        P[k] = fit(trim(Image.open(os.path.join(DL, 'fish', f)).convert('RGBA')), 80)
    # davididev's white confetti (CC BY 3.0): four tilts
    cf = Image.open(os.path.join(DL, 'confetti.png')).convert('RGBA'); cw = cf.width // 6
    for n, (cx, cy) in enumerate([(0, 0), (2, 0), (4, 1), (1, 3)]):
        P['conf%d' % n] = fit(trim(cf.crop((cx * cw, cy * cw, (cx + 1) * cw, (cy + 1) * cw))), 40)
    return P

def pack(P, W=1024):
    order = sorted(P, key=lambda k: -P[k].height); x = y = rowh = 0; pos = {}
    for k in order:
        im = P[k]
        if x + im.width > W: x = 0; y += rowh + 2; rowh = 0
        pos[k] = (x, y); x += im.width + 2; rowh = max(rowh, im.height)
    H = y + rowh; at = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for k, (px, py) in pos.items(): at.paste(P[k], (px, py))
    return at, {k: [pos[k][0], pos[k][1], P[k].width, P[k].height] for k in P}

if __name__ == '__main__':
    if '--no-render' not in sys.argv: render()
    at, S = pack(pieces())
    od = os.path.join(ROOT, 'src/assets/img/panels'); os.makedirs(od, exist_ok=True)
    at.save(os.path.join(od, 'atlas.webp'), 'WEBP', quality=88, method=6)
    # tiling textures for the measuring scene's felt board and its frame (ambientCG Fabric 030 dyed baize green, Wood 020; CC0)
    T = '/tmp/pan/tex'
    from PIL import ImageOps
    felt = ImageOps.autocontrast(Image.open(os.path.join(T, 'Fabric_030.jpg')).convert('L').resize((256, 256), Image.LANCZOS), cutoff=1)
    from PIL import ImageFilter as _F
    felt = ImageOps.colorize(felt.filter(_F.GaussianBlur(1.2)), black='#1c4a2a', white='#3e7a4c')
    felt.save(os.path.join(od, 'felt.webp'), 'WEBP', quality=86)
    Image.open(os.path.join(T, 'Wood_020.jpg')).convert('RGB').resize((256, 256), Image.LANCZOS).save(os.path.join(od, 'wood.webp'), 'WEBP', quality=86)
    js = ('/* Comic panel pictures (downloaded art, packed by tools/cinema-art/build_panels.py; credits in its README). */\n'
          '(function(){var A=window.ASC=window.ASC||{};A.panelLib={at:"@asset:img/panels/atlas.webp",tex:{felt:"@asset:img/panels/felt.webp",wood:"@asset:img/panels/wood.webp"},S:' + json.dumps(S, separators=(',', ':')) + '}})();\n')
    open(os.path.join(ROOT, 'src/js/sprites/panel-lib.js'), 'w').write(js)
    print('atlas', at.size, os.path.getsize(os.path.join(od, 'atlas.webp')), 'bytes,', len(S), 'pieces')
