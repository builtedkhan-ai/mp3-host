#!/usr/bin/env python3
"""Watercolour brush strokes and splatters for the cutscenes: '100 grunge brushstrokes and splatters set' by Dino0040
(opengameart.org/content/100-grunge-brushstrokes-and-splatters-set, CC0). Copies the chosen ones as white-on-alpha PNGs
(longest side 400, webp) to src/assets/img/brush/ and adds them to the texture table (ASC.FXP) in src/js/sprites/brush-tex.js,
so ASC.wfx can tint and place them like the Kenney particles. Run with python3 -I; GRUNGE_SRC = the unzipped pack."""
import os, json
from PIL import Image
SRC = os.environ.get('GRUNGE_SRC', '/tmp/oga/x_grunge/grunge_brushes/increased_opacity')
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PICK = ['001', '011', '020', '026', '027', '028', '029', '030', '031', '039', '041', '043',   # strokes and scratches
        '048', '050', '051', '053', '054', '079', '080', '081', '085', '086', '092',            # splatters
        '084', '089', '094', '096', '097']                                                     # drips and runs
OUT = os.path.join(ROOT, 'src/assets/img/brush'); os.makedirs(OUT, exist_ok=True)
tab = {}
for n in PICK:
    im = Image.open(os.path.join(SRC, 'brush%s.png' % n)).convert('RGBA')
    im = im.crop(im.getchannel('A').getbbox()); im.thumbnail((400, 400), Image.LANCZOS)
    w = Image.new('RGBA', im.size, (255, 255, 255, 0)); w.putalpha(im.getchannel('A'))
    w.save(os.path.join(OUT, 'gr_%s.webp' % n), 'WEBP', quality=80, alpha_quality=70, method=6); tab['gr_' + n] = '@asset:img/brush/gr_%s.webp' % n
js = ('/* Watercolour brush strokes and splatters (built by tools/cinema-art/build_brushes.py): "100 grunge brushstrokes and\n'
      '   splatters set" by Dino0040, opengameart.org, CC0. White shapes, tinted in code like the Kenney particles. */\n'
      '(function(){var A=window.ASC=window.ASC||{};A.FXP=A.FXP||{};var S=' + json.dumps(tab) + ';for(var k in S)A.FXP[k]=S[k];})();\n')
open(os.path.join(ROOT, 'src/js/sprites/brush-tex.js'), 'w').write(js)
print(len(tab), 'brushes', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'KB')
