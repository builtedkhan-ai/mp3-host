#!/bin/sh
# Downloads the extra free effect art used by build_lib.py into the same scratch folder as fetch.sh (default /tmp/vfx-src).
#  - EasyVFX's CC0 library (github.com/VuxSussy/EasyVFX, pack/cc0, from its pull request 17): the Brackeys VFX Bundle's
#    flipbooks by Thomas Iche and sheets by CodeManu, and Kenney's Smoke Particles, each with its source and licence in
#    pack/cc0/manifest.json (all CC0). itch.io and kenney.nl can't be reached from the cloud computer; GitHub can.
#  - Picster's Godot particle and VFX textures (CC0): github.com/RPicster/Godot-particle-and-vfx-textures
#  - Flare's dungeon tileset (for the chain) comes with fetch.sh's Flare checkout (images/tilesets).
set -e
D=${1:-/tmp/vfx-src}; mkdir -p "$D"; cd "$D"
if [ ! -d EasyVFX ]; then git clone -q --depth 1 https://github.com/VuxSussy/EasyVFX.git && (cd EasyVFX && git fetch -q --depth 1 origin pull/17/head:pr17 && git checkout -q pr17); fi
[ -d picster ] || git clone -q --depth 1 https://github.com/RPicster/Godot-particle-and-vfx-textures.git picster
(cd flare-game && git checkout -q HEAD -- mods/fantasycore/images/tilesets mods/fantasycore/images/icons)
echo "easyvfx $(cd EasyVFX && git rev-parse --short HEAD)  picster $(cd picster && git rev-parse --short HEAD)"
