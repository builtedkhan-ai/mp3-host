# Outing art (revamp job 5)

Everything the outing places are drawn with is downloaded art; nothing is drawn by the game. The game side is
`src/js/outings.js` (places a trip, draws the ground in cached chunks, the props sorted with the fighters, lamps,
water glints) and `src/js/outings-places.js` (the place numbers and the `ART` block this folder writes).

## Steps
```sh
sh tools/outing-art/fetch.sh             # grounds (zuujis-cc0 mirror), rubberduck packs and the beasts (OpenGameArt)
# Flare tilesets: a folder with mods/fantasycore and mods/empyrean_campaign (github.com/flareteam/flare-game)
# and mods/new_game_mod (github.com/igorko/flare-mod-noname), e.g. sparse checkouts linked under /tmp/flmods/mods
FLARE_SRC=/tmp/flmods PROP_SRC=/tmp/oga python3 -I tools/outing-art/build.py
node tools/outing-art/icons.js <@iconify-json/game-icons>/icons.json   # the icons outings.js uses
node tools/build.js
```

- `grounds.py`: ground key -> CC0 texture name (none of them are used by the battle floors). `build.py` writes
  `src/assets/img/outings/g_<key>.webp` (colour x ambient occlusion, 256 px, one repeat is 230 battle units).
- `props.py`: prop kind -> sprites, same spec as `tools/battle-art/props.py` (cut by its code), 1.2 px per battle unit,
  packed into `src/assets/img/outings/props.webp`. Only tiles the battles do not use.
- `bodies.py`: foe and lord bodies. 4-turn LPC sheets (rows N, W, S, E) become the game's 8 turns (diagonals use the
  side views); top-down sheets use one row for every turn. Written to `src/assets/cast/o_<id>.webp` (loaded on demand)
  and registered at start-up as `ASC.ENB` (foes) and `ASC.BOSSB` (lords).

## Sources and licences
| What | Author | Licence |
|---|---|---|
| Ground textures (Forest Ground 01/03, Leaves Forest Ground, Grass Path 2, Grass 004, Mossy Rock, Concrete Moss, Mossy Brick Floor, Damaged Concrete Floor 02, Concrete Pavers 02, Brown Mud 03, Brick Moss 001, Damp Beach Sand, Coast Land Rocks 01, Coral Ground 02, Dense Sand, Seaside Rock, Seaworn Stone Tiles, River Small Rocks) | ambientCG; Poly Haven (via github.com/zuujis-cc0) | CC0 |
| Flare tilesets (grassland, cave, dungeon) | Clint Bellanger & the Flare team | CC-BY-SA 3.0 |
| Flare-format desert tileset | flare-mod-noname (Igor Paliychuk and others) | CC-BY-SA 3.0 |
| Isometric mugs and torches, isometric parts | rubberduck (OpenGameArt) | CC0 |
| LPC Wild Boar (boar, Bristleback with its spikes) | Benjamin K. Smith (BenCreating), Daniel Eddeland (daneeklu), Lanea Zimmerman (Sharm); commissioned by Castelonia | CC-BY-SA 3.0 / GPL 3.0 |
| [LPC] Monsters (snake, big worm, slime as the Clog) | Charles Sanchez (CharlesGabriel), bagzie, bluecarrot16 | CC-BY-SA 3.0 / GPL 3.0 |
| Rodents (Rat Rework) | AntumDeluge, from Reemax's rat | CC-BY 3.0 / CC-BY-SA 3.0 |
| Crab (crab, Old Pincer) | malekith97 | CC0 |
| Icons | game-icons.net (Lorc, Delapouite and others), Iconify copy | CC BY 3.0 |
