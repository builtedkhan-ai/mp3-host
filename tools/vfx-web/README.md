# tools/vfx-web: downloaded effect art for the sword knack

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
