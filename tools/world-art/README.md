# Part 3 art: where every picture comes from

Nothing here is drawn or modelled by us. Downloaded models are photographed in Blender (`bodies.py`, `props.py`), downloaded photo textures are cut to size (`grounds.py`), and the lead is dressed from Flare's own layers (`tools/cast-bodies/hero.py`). Colours are only lifted a little so plants read on a phone.

Needs Blender's Python (`pip install bpy pillow numpy` in a fresh venv). Put downloads in `$WORLD_SRC` under the names each script lists.

## Creatures (`w_*.webp`, OpenGameArt)
| Picture | Model | By | Licence |
| --- | --- | --- | --- |
| w_gnawer | [Undead squirrel (animated)](https://opengameart.org/content/undead-squirrel-animated) | Čestmír Dammer (Alopex) | CC0 |
| w_duskbat | [Vampire bat (animated)](https://opengameart.org/content/vampire-bat-animated) | Danimal | CC0 |
| w_strawman | [Scarecrow character](https://opengameart.org/content/scarecrow-character) | Lucian Pavel | CC BY 3.0 |
| w_glowroach | [Roach, game ready and animated](https://opengameart.org/content/roach-game-ready-and-animated) | Varkalandar | CC BY-SA 3.0 |
| w_treebearer | [Forest Monster](https://opengameart.org/content/forest-monster) | Čestmír Dammer (Alopex) | CC0 |
| w_hillbrute | [Giant Mutant](https://opengameart.org/content/giant-mutant) | Ragnar Random | CC0 |

## Buildings (in `w_props.webp`, OpenGameArt)
| Piece | Model | By | Licence |
| --- | --- | --- | --- |
| Windmill and its sails | [Windmill](https://opengameart.org/content/windmill-1) | Enetheru | CC BY-SA 3.0 |
| Farm houses | [PSX style medieval house](https://opengameart.org/content/psx-style-medieval-house) | _Creature_ | CC0 |
| Shacks | [Medieval Shack](https://opengameart.org/content/medieval-shack) | AnyRPG | CC0 |
| Bridges | [Stone Bridge](https://opengameart.org/content/stone-bridge-0) | JamesWhite | CC0 |
| Ruins, walls and stones | [Spring Ruins Lite](https://opengameart.org/content/spring-ruins-lite) | Glitch Squirrel | CC BY 4.0 |

## Trees, rocks, plants, small things and grounds
Poly Haven scans and textures and ambientCG textures, CC0, fetched through the `zuujis-cc0` GitHub mirror. The names are the `ph('...')` calls in `props.py` and the table `G` in `grounds.py`.

## The lead (`h_*.webp`)
[Flare](https://github.com/flareteam/flare-game) avatar layers, Clint Bellanger and the Flare team, CC BY-SA 3.0. The baked sheets keep that licence, as do the windmill and the roach.

## Button and card icons (`src/js/p3/icons.js`)
[game-icons.net](https://game-icons.net), Lorc and Delapouite, CC BY 3.0.
