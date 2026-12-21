# tools/vfx-web: downloaded effect art (sword knack, gear powers, spells, knacks, hits)

Z's rule (Dec 21, 2026): no effect art drawn in code, only sprites from the web. This folder turns free, licensed
downloads into game files. It only copies, crops, scales and lays out frames; it draws nothing.

    sh tools/vfx-web/fetch.sh /tmp/vfx-src        # downloads from GitHub (opengameart.org and kenney.nl are blocked from the cloud computer)
    python3 tools/vfx-web/build.py /tmp/vfx-src   # writes the files below
    node tools/build.js

| Source | Licence | Used for |
|---|---|---|
| Kenney "Particle Pack" (kenney.nl), via github.com/Calinou/kenney-particle-pack | CC0 | twirl and slash crescents, streaks, lightning bolts, star glints, rings, glows (`src/assets/img/particles/*`, `*_hd` = 256 px copies) |
| Flare game spell + loot art, github.com/flareteam/flare-game (Clint Bellanger and the Flare team) | CC-BY-SA 3.0 | `fl_cleave` (sword wave), `fl_spark` (hit sparks), `fl_quake` (finisher dust ring), `fl_sword` (the summoned longsword) in `src/assets/img/vfx/` |

Code: `src/js/sprites/vfx-sword.js` (`ASC.swfx`, sword knack only; other knacks and spells still use `vfx-crisp.js`),
`src/js/sprites/vfx-web.js` (the Flare strip table, made by build.py). `flare_unpack.py` reads Flare's packed atlases
(`frame=index,dir,x,y,w,h,ox,oy`) and lays one direction out as a strip. Credits: Settings > Credits (`CRT.vfxD`).

## The shared effect library (Dec 21, 2026)

Gear powers (relics, aspects, uniques, Unmeasured), Ren's spells, the aegis and comet knacks, hits, blood, loot beams,
telegraphs, hazards and enemy shots draw only downloaded art through `src/js/sprites/wfx.js` (`ASC.wfx`; engine short
names `wT wB wS wR wArc wBolt wChain wAt`, defined at the top of `engine/04`). Nothing is drawn as shapes in code.

    sh tools/vfx-web/fetch.sh /tmp/vfx-src
    sh tools/vfx-web/fetch_lib.sh /tmp/vfx-src
    python3 tools/vfx-web/used.py                  # which library entries the code names -> USED.json
    python3 tools/vfx-web/build_lib.py /tmp/vfx-src  # writes src/assets/img/vfx/w_*.webp, particles/*.png, sprites/vfx-lib.js
    node tools/build.js

`build_lib.py --all --out /tmp/libout` writes every candidate (for side-by-side picks). Picks were made by comparing two or
three candidates per effect over a real fight at phone size (`tools/vfx-look/gallery.js` shoots each effect alone, also
from an older build with `SRC=`, for before/after).

| Source | Licence | Used for |
|---|---|---|
| Flare spell art (`images/powers`), Flare dungeon tileset chain | CC-BY-SA 3.0 | fireball (comet, falling stars), freeze crystals (frozen foes), thunderstrike, quake ring, rupture (comet crater), shield ring (wards, aegis, crown), lightning ball (storm), sparkles, red sparks, arrows, the painted chain (hooks) |
| Brackeys VFX Bundle: Thomas Iché flipbooks | CC0 | flames (burning foes, furnace, lanterns), fire, clouds and wispy smoke (fog, rot) |
| Brackeys VFX Bundle: CodeManu sheets | CC0 | white impact (spell hits, aegis blocks), star burst, charge (Lancet), fire ring (furnace, comet), blood impact (splats) |
| Kenney Smoke Particles | CC0 | poison gas |
| Picster, Godot particle and VFX textures | CC0 | spell cores and glows |
| Kenney Particle Pack | CC0 | rings, streaks, lightning, glows, stars, scorch, dirt (tinted) |
| Cethiel (OpenGameArt, already in `vfx-sheets.js`) | CC0 | vortex (whirlpools, holes), shock ring, swirl, rune circles, angel shield (aegis), ground crack |
