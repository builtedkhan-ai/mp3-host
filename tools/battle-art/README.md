# Battle floors and props (downloaded art only)

Every fight's floor and every prop standing in it is downloaded art; nothing is drawn by the game. The game side is
`src/js/engine/17i-battle-art.js` (replaces `art.ground` / `art.decor`, feeds each lit prop's light to the light pass)
plus the mission objects in `src/js/engine/17b-part2.js` (tents, braziers, shelves, beacons, plates, harpoon mounts,
the cutter), which call `ASC.propDraw`.

## Floors
- `floors.py`: area -> texture name in the zuujis-cc0 catalogue (ambientCG / Poly Haven, CC0).
- `fetch_floors.py`: downloads colour + AO maps (1K) into `$FLOOR_SRC` (default /tmp/floor-src).
- `build_floors.py`: colour x AO, 256 px, graded toward each area's old mean colour (`floor_colours.json`),
  writes `src/assets/img/floors/<area>.webp` and `src/js/sprites/floors-lib.js`.

## Props
- `props.py`: decor type -> list of sprites (a fight picks one per spot by its position). The header lists every
  source, its author and licence. Options: `h:` height in battle units (Ren is about 72), `w:` width for floor decals,
  `hue:`, `flip`, `kill:` (drop a baked black shadow), `light:height:radius:lamp|torch`.
- `fetch_props.sh`: downloads the packs into `$PROP_SRC` (default /tmp/oga) and the ambientCG decals into `$DECAL_SRC`.
  Flare's tilesets come from a flare-game checkout (`$FLARE_SRC`).
- `build_props.py` (run with `python3 -I`): cuts, scales and packs them into `src/assets/img/props/atlas.webp` and
  `src/js/sprites/props-lib.js`.

## Checks
- `decor_gallery.js`: every prop type side by side with a Ren-height mark.
- `look.js <out> [por|lan] [area ...]`: one phone-size picture of each arena; `SRC=<older en/index.html>` for before.

## Sources and licences
| Pack | Author | Licence |
|---|---|---|
| Flare tilesets (dungeon, cave, grassland, snowplains) and Empyrean ruins | Clint Bellanger & the Flare team | CC-BY-SA 3.0 |
| Isometric medieval props | Snabisch | CC0 |
| Street lamp | Snabisch | CC-BY 3.0 (also BY-SA / GPL) |
| Isometric props and tents, Isometric crystals, Cave extras, Mugs and torches, Isometric parts (1), Plants pack | rubberduck | CC0 |
| Isometric parts 2 | rubberduck (models by Charlie and others) | CC-BY-SA 3.0 |
| Evoeon interior objects (2d isometric rendered objects) | Brian Pressley (evo) | CC-BY 3.0 |
| Weight pieces for a mechanical scale | Varkalandar | CC-BY 3.0 |
| Isometric cage | Zelta | CC0 |
| Pirate ships, Pirate defense cannon | City Building Game Art | CC0 |
| Manhole cover decals, floor textures | ambientCG; Poly Haven | CC0 |
