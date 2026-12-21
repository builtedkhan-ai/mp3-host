# tide-chest

Cuts the Tide chest art into `src/assets/img/tide/`.

Needs two checkouts (blobless clones are enough; check out only the files named in prep.py):
- github.com/flareteam/flare-game (CC-BY-SA 3.0): `tiled/tilesheets/boss_chest.png`, `mods/fantasycore/images/powers/sparkle.png`, `mods/fantasycore/animations/powers/sparkle.txt`
- github.com/0ad/0ad (art CC-BY-SA 3.0, Wildfire Games): `binaries/data/mods/public/art/textures/particles/{light_ray,water_splash,raindrop,shore_wave_a,sparkle}.png`

    python3 -I tools/tide-chest/prep.py <flare-game> <0ad> src/assets/img/tide

Z asked (Dec 21): draw nothing for the chest; all art is downloaded and credited (Settings > Credits).
