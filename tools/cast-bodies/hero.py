#!/usr/bin/env python3
"""Bake Part 3's lead, once per weapon, from Flare's avatar layers (flarerpg.org, CC-BY-SA 3.0, Clint Bellanger and the Flare team).
    python3 tools/cast-bodies/hero.py /path/to/flare-game          write src/assets/cast/h_<weapon>.webp and src/js/sprites/hero-bodies.js
    python3 tools/cast-bodies/hero.py /path/to/flare-game preview  write /tmp/hero-preview.png only
One sheet per weapon look: only the two he carries are loaded, and hands, sleeves and grips always overlap right.
Same frame layout as bake.py. A weapon is a found Flare layer, never a recolour of another."""
import sys, os, json
import bake as B
from PIL import Image
B.SCALE = 0.62
B.ANIMS = [('stance', 4), ('run', 8), ('swing', 4), ('block', 2), ('hit', 2), ('cast', 4), ('shoot', 4), ('die', 6)]
LOOK = {"sex": "male", "skin": "#c08a63", "hair": "#8a6236", "head": ["head_short"],
        "chest": ["mage_vest_alt2", {}], "legs": ["cloth_pants", {"cloth": "#4a4238"}],
        "feet": ["leather_boots", {"cloth": "#4a3423"}], "hands": ["leather_gloves", {"cloth": "#4a3423"}]}
WEAPONS = {'sword': {'main': 'shortsword', 'off': 'buckler'}, 'hammer': {'main': 'war_hammer'}, 'bow': {'main': 'longbow'}, 'bare': {}}
def fit(w): return dict(LOOK, **WEAPONS[w])
if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[2] == 'preview':
        looks = [LOOK, dict(LOOK, chest=["mage_vest", {"cloth": "#8a5a2a"}], hands=["cloth_gloves", {}]), dict(LOOK, chest=["cloth_shirt", {"cloth": "#d8ccb0"}]), dict(LOOK, chest=["mage_vest_alt1", {}]), dict(LOOK, chest=["mage_vest_alt2", {}])]
        cells = [(l, w, a, i, d) for l in looks for (w, a, i, d) in [('sword', 'stance', 0, 7), ('sword', 'swing', 2, 6), ('hammer', 'stance', 0, 6), ('hammer', 'swing', 2, 5), ('bow', 'shoot', 2, 7), ('bow', 'run', 3, 1), ('sword', 'cast', 2, 6)]]
        o = Image.new('RGBA', (7 * 170, len(looks) * 170), (70, 84, 58, 255))
        for n, (l, w, a, i, d) in enumerate(cells):
            f = dict(l, **WEAPONS[w]); im, ox, oy = B.compose(f, a, i, d, B.layers_of(f), {}); x, y = n % 7 * 170 + 85, n // 7 * 170 + 130
            o.alpha_composite(im, (max(0, round(x + ox)), max(0, round(y + oy))))
        o.save('/tmp/hero-preview.png'); sys.exit()
    data = {}
    for w in WEAPONS:
        f = fit(w); data['h_' + w] = {'u': 'cast/h_' + w + '.webp', 'k': 1, 'w': w, 'fr': B.bake('h_' + w, f)}
    with open(os.path.join(B.REPO, 'src', 'js', 'sprites', 'hero-bodies.js'), 'w') as f:
        f.write("/* Part 3's lead: Flare (flarerpg.org) avatar art by Clint Bellanger and the Flare team, CC-BY-SA 3.0. Dressed and baked by tools/cast-bodies/hero.py. Sheets load on demand from en/cast/. */\n"
                '(function(){var A=window.ASC=window.ASC||{};A.HERO=/*DATA*/' + json.dumps(data, separators=(',', ':')) + '/*END*/;})();\n')
