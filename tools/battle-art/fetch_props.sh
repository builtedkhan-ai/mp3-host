#!/bin/sh
# Downloads the free prop packs the battle props are cut from into $PROP_SRC (default /tmp/oga) and the ambientCG
# decals into $DECAL_SRC (default /tmp/decals). Flare's tilesets come from a checkout of github.com/flareteam/flare-game
# ($FLARE_SRC, see tools/vfx-web/fetch.sh). Then: python3 -I tools/battle-art/build_props.py
set -e
P=${PROP_SRC:-/tmp/oga}; D=${DECAL_SRC:-/tmp/decals}; mkdir -p "$P" "$D"; cd "$P"
O=https://opengameart.org/sites/default/files
get(){ [ -s "$2" ] || curl -sfL -m 600 -o "$2" "$O/$1"; }
unz(){ mkdir -p "$2"; (cd "$2" && unzip -qo "../$1"); }
get medieval_props_single.zip medieval_props_single.zip; mkdir -p mp; (cd mp && unzip -qo ../medieval_props_single.zip)  # Snabisch, CC0
get props_tilesets.zip props_tilesets.zip; mkdir -p pt; (cd pt && unzip -qo ../props_tilesets.zip)                        # rubberduck, CC0
get isometric_crystals.zip isometric_crystals.zip; unz isometric_crystals.zip x_isometric_crystals                         # rubberduck, CC0
get isometric-cave-extras.zip isometric-cave-extras.zip; unz isometric-cave-extras.zip x_isometric-cave-extras            # rubberduck, CC0
get isometric-mugs-and-torches.zip isometric-mugs-and-torches.zip; unz isometric-mugs-and-torches.zip x_isometric-mugs-and-torches  # rubberduck, CC0
get isometric-parts-02.zip isometric-parts-02.zip; unz isometric-parts-02.zip x_isometric-parts-02                         # rubberduck, CC0
get isometric-parts-2.zip isometric-parts-2.zip; unz isometric-parts-2.zip x_isometric-parts-2                             # rubberduck & others, CC-BY-SA 3.0
get isometric-plant-pack.zip isometric-plant-pack.zip; unz isometric-plant-pack.zip x_isometric-plant-pack                 # rubberduck (Yughues models), CC0
get object_sprites.zip object_sprites.zip; unz object_sprites.zip x_evo                                                     # Brian Pressley (evo), CC-BY 3.0
get gaiola01.png gaiola01.png                                                                                              # Zelta, CC0
get street_lantern.png street_lantern.png                                                                                  # Snabisch, CC-BY 3.0
get hjm-weight_pieces_v3_0.png hjm-weight_pieces_v3_0.png; get hjm-weight_pieces_v3_block_0.png hjm-weight_pieces_v3_block_0.png  # Varkalandar, CC-BY 3.0
get 'Pirates%21_Ships_sprites%20and%20sources.zip' ships.zip; unz ships.zip x_ships                                         # City Building Game Art (shri), CC0
get 'Pirates%21_DefenseCannon_sprites_and_source.zip' cannon.zip; unz cannon.zip x_cannon                                   # City Building Game Art, CC0
cd "$D"; R=https://raw.githubusercontent.com/zuujis-cc0/ambientcg-decals/main
for n in ManholeCover001 ManholeCover006 ManholeCover007 ManholeCover010 ManholeCover011; do
  for k in Color Opacity AmbientOcclusion; do [ -s ${n}_$k.jpg ] || curl -sf "$R/$n/1K-JPG/${n}_1K-JPG_$k.jpg" -o ${n}_$k.jpg || true; done
done
echo done
