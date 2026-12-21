# Cutscene and comic panel art (cinema.js)

Z's rule (Dec 21 2026): no art drawn in code, only pictures from the web. Every shape in the drop, boss finisher, act card,
low-health look and comic panels is a downloaded picture; the code places, tints, turns, scales, clips and fades them.

| What | Source | Licence | Built by |
|---|---|---|---|
| Ink brush strokes, splatters and drips (finisher stroke and seal, blood, act-card wipe, low-health scratches, panel blood and speed strokes) | "100 grunge brushstrokes and splatters set" by Dino0040, opengameart.org | CC0 | `build_brushes.py` → `src/assets/img/brush/`, `src/js/sprites/brush-tex.js` |
| Light, star, ring and streak textures | Kenney Particle Pack (already in the game, `sprites/particles.js`) | CC0 | — |
| Stone giant | "Golem" by GuieA_7 (SVG painting, backdrop layers switched off) | CC-BY-SA 3.0 | `build_panels.py` |
| Ships on the horizon | "Old-Fashioned Pirate Ship" by KokoroReflections | CC-BY 4.0 | `build_panels.py` |
| Chain links | "Chain" (hand-painted) by Pavel Kutejnikov | CC0 | `build_panels.py` |
| Falling fish | "Fish Pack" by ryan.dansie (clker.com public-domain clip art) | CC0 | `build_panels.py` |
| Confetti | "Confetti Particle" by davididev | CC-BY 3.0 | `build_panels.py` |
| Ghost, crowd | Flare avatar bodies by Clint Bellanger and the Flare team (the game's own `img/bodies`), layered into silhouettes | CC-BY-SA 3.0 | `build_panels.py` |
| Measuring hall: desk | "2D Furniture Pack" by F0x0ne (Desk2, side angle) | CC-BY 4.0 | `build_panels.py` |
| Measuring hall: rank card, wax seal, ornament | "Old Parchment Paper" by cron; "Medieval wax stamp, letters" by Nia Mi | CC0 | `build_panels.py` |
| Measuring hall: felt board | ambientCG Fabric 030 (dyed baize green) inside ambientCG Wood 020 | CC0 | `build_panels.py` |
| Measuring hall: brass weights | Varkalandar's weight pieces (battle props atlas) | CC-BY 3.0 | tools/battle-art |
| Wave, town, castle, doors, scale, rubble, girder, gears, small figures, sword, hearts, the proctor's stamp, the fishing hook and harpoon chain | game-icons.net by Lorc and Delapouite | CC-BY 3.0 | `build_panels.py` (`render_svg.js` renders the SVGs) |

Rebuild: `bash tools/cinema-art/fetch_panels.sh`, then `python3 -I tools/cinema-art/build_brushes.py` and
`python3 -I tools/cinema-art/build_panels.py` (needs headless Chromium at /tmp/chromium and Playwright), then `node tools/build.js`.
Credits are in Settings > Credits ("Cutscenes and comic panels", engine/08 `CRT.cx*`).
