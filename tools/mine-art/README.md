# Mine art (Dec 22, 2026)

Everything you see in the mine is downloaded. 3D models are only placed, lit and photographed by Blender (`bpy`); nothing is modelled or drawn here.
The game side is `src/js/mine.js` (draws it), `src/js/mine-places.js` (which art a mine uses) and `src/js/mine-art.js` (written by `pack.py`, never edit).

    sh tools/mine-art/fetch.sh                                   # packs from OpenGameArt into $MINE_SRC (default /tmp/art)
    python3 -m venv /tmp/bv && /tmp/bv/bin/pip install bpy       # Blender as a Python module (official, about 300 MB)
    for g in ore0 ore1 ore2 ore3 props0 props1 props2; do /tmp/bv/bin/python tools/mine-art/props.py /tmp/bake/sp $g; done   # 1 min each, run 4 at a time
    for t in 0 1 2 3 4 5 6; do /tmp/bv/bin/python tools/mine-art/pick.py /tmp/bake/pick $t; done
    python3 -I tools/mine-art/grounds.py                         # rock and floor textures
    python3 -I tools/mine-art/pack.py /tmp/bake/sp /tmp/bake/pick
    node tools/build.js

- `pick.py` is what makes the swing real: ren-body.js already knows where Ren's hands are and where a held weapon points in all 6 swing
  frames and 8 turns. The script fits the swing's 3D angle to those numbers and renders the pickaxe at it, once per pick metal.
- `props.py`: all 21 ores as 3 wall clusters, 1 loose nugget and 1 big piece each; boulders, rubble, stalagmites and chips in 4 rock colours;
  carts, rails, timber, chests, kegs, the shaft, the anvil, the camp.
- `pack.py`: atlases, the ant and golem bodies (8-turn Flare-format sheets) and the crack stages. The dark golem and rock ant sheets are lifted in brightness.
- A new mine look needs: `rock_<k>` and `floor_<k>` in grounds.py and a colour `<k>` in props.py `ROCK`.

| What | Author | Licence |
|---|---|---|
| Free mine assets pack (timber, chest, coins, cart, rocks, stalagmites, lamps) | rubberduck | CC0 |
| Simple 3D crystals | rubberduck | CC0 |
| Mines and Cave Set (rails, barrel, jar, bucket, dynamite, winch) | loafbrr_1 | CC0 |
| Stylized Low Poly Tools (the pickaxe) | zisongbr | CC0 |
| Survival Kit (anvil bench, campfire, bedroll) | Kenney | CC0 |
| Craking block (crack stages) | Xavier4321 | CC0 |
| Antlion, fire ant, ice ant | Clint Bellanger | CC-BY 3.0 |
| Golem | m7600 | CC-BY 3.0 |
| Rock Face 03, Dry Ground Rocks, Brown Mud Rocks 01, Gravel Floor 03, Dark Rock 02, Gray Rocks (Poly Haven); Rock 015, Rock 058, Lava 001, Gravel 022 (ambientCG) | via github.com/zuujis-cc0 | CC0 |
| Mining Pick (sound) | spookymodem | CC-BY 3.0 |
| Breaking Rock (sound) | themightyglider | CC0 |
| Rockbreaking (sound) | Lamoot | CC-BY 3.0 |
