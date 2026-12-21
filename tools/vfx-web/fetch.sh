#!/bin/sh
# Download the free effect art used by tools/vfx-web/build.py into a scratch folder (default /tmp/vfx-src).
#  - Kenney "Particle Pack" (CC0), as packaged by Calinou: github.com/Calinou/kenney-particle-pack
#  - Flare game spell effects (CC-BY-SA 3.0, Clint Bellanger and the Flare team): github.com/flareteam/flare-game
set -e
D=${1:-/tmp/vfx-src}; mkdir -p "$D"; cd "$D"
[ -d kenney-particle-pack ] || git clone -q --depth 1 https://github.com/Calinou/kenney-particle-pack.git
if [ ! -d flare-game ]; then
  git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/flareteam/flare-game.git
  (cd flare-game && git checkout -q HEAD -- mods/fantasycore/images/powers mods/fantasycore/animations/powers \
     mods/fantasycore/images/loot mods/fantasycore/animations/loot CREDITS.txt LICENSE.txt)
fi
echo "kenney $(cd kenney-particle-pack && git rev-parse --short HEAD)  flare $(cd flare-game && git rev-parse --short HEAD)"
