#!/bin/sh
# Downloads the icon sources tools/item-icons/build.py reads into $ITEM_SRC (default /tmp/item-icons-src). All from GitHub.
set -e
D=${ITEM_SRC:-/tmp/item-icons-src}; mkdir -p "$D/wes" "$D/staffs" "$D/wy"
R=https://raw.githubusercontent.com; Z=$R/zuujis-cc0/opengameart-2d-art
F=$R/flareteam/flare-game/master/mods
curl -sfL -o "$D/flare.png" $F/fantasycore/images/icons/icons.png
curl -sfL -o "$D/emp.png" $F/empyrean_campaign/images/icons/icons_empyrean.png
curl -sfL -o "$D/empc.png" $F/empyrean_campaign/images/icons/icons_crafting.png
curl -sfL -o "$D/g6.png" "$Z-16/HEAD/rpg-icons-set/rpg_icons_set/rpg_icons_set/rpg_icons_set.png"
curl -sfL -o "$D/heart.gif" "$Z-18/HEAD/previews/beating-heart-0.gif"
for n in brasslamp scepter scepterextra rammask ambernecklace chainmail whip fist_human; do
  curl -sfL -o "$D/wes/${n}_icon.png" "$Z-27/HEAD/wesnoth-attack-icons/icons_8/icons/${n}_icon.png" || echo "check path for $n in MANIFEST.tsv of repo 27"; done
for s in 1 2 3 4 5 6; do for c in 1 2 3; do
  curl -sfL -o "$D/staffs/s${s}_$c.png" "$Z-20/HEAD/magic-staffs-set-1/Magic%20Staffs%20-%20Set%201/Magic%20Staff%20$s/$c.png"; done; done
for n in crown magnifying_glass boots_fur; do
  p=$(curl -sfL "$Z-22/HEAD/MANIFEST.tsv" | cut -f1 | grep "^wyrmsun.*/$n\.png$" | head -1); curl -sfL -o "$D/wy/$n.png" "$Z-22/HEAD/$p"; done
echo "sources in $D"
