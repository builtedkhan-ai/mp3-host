#!/bin/sh
# Downloads the art and sounds the mine is made from into $MINE_SRC (default /tmp/art). Authors and licences: README.md.
set -e
D=${MINE_SRC:-/tmp/art}; mkdir -p "$D"; cd "$D"; O=https://opengameart.org/sites/default/files
g(){ [ -s "$2" ] || curl -sfL -m 300 -o "$2" "$O/$1"; }
g free_mine_assets.zip mineassets.zip; g 3d_crystals_new.zip crystals.zip; g mines_asset_fbx_gltf_blend.zip loaf1.zip
g low_poly_tools_0.zip tools.zip; g kenney_survival-kit.zip survival.zip
g antlion_0.png antlion.png; g fire_ant.png fire_ant.png; g ice_ant.png ice_ant.png; g golem_6.png golem6.png
g Sheet_1.png crk1.png
g "Pick%20Hitting%20Rock.wav" pickhit.wav; g rock_break_0.ogg rock_break.ogg; g rock_breaking.flac rock_breaking.flac
for z in mineassets crystals loaf1 tools survival; do [ -d x_$z ] || { mkdir -p x_$z; unzip -qo $z.zip -d x_$z; }; done
echo done
