#!/bin/sh
# Downloads everything the outing art is cut from (see README.md for authors and licences).
#   $GROUND_SRC (default /tmp/outing-ground): CC0 textures from the zuujis-cc0 mirror of ambientCG / Poly Haven
#   $PROP_SRC   (default /tmp/oga): rubberduck isometric packs (OpenGameArt, CC0)
#   $BEAST_SRC  (default /tmp/beasts): LPC Wild Boar, LPC Monsters, Rodents (rat), Crab
#   Flare tilesets: a checkout of github.com/flareteam/flare-game ($FLARE_SRC) and github.com/igorko/flare-mod-noname ($MOD_SRC)
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
GROUND_SRC=${GROUND_SRC:-/tmp/outing-ground} python3 -I "$HERE/fetch_grounds.py"
P=${PROP_SRC:-/tmp/oga}; mkdir -p "$P"; cd "$P"; O=https://opengameart.org/sites/default/files
for f in isometric-mugs-and-torches isometric-parts-02; do [ -s $f.zip ] || curl -sfL -m 600 -o $f.zip "$O/$f.zip"; mkdir -p x_$f; (cd x_$f && unzip -qo ../$f.zip); done
Bz=${BEAST_SRC:-/tmp/beasts}; mkdir -p "$Bz"; cd "$Bz"
for f in wild_boar.zip lpc-monsters.zip Crab.zip; do [ -s $f ] || curl -sfL -m 300 -o $f "$O/$f"; d=${f%.zip}; mkdir -p $d; (cd $d && unzip -qo ../$f); done
[ -s rat_1.png ] || curl -sfL -m 120 -o rat_1.png "$O/rat_1.png"
echo done
