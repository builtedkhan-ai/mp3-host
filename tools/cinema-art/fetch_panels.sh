#!/bin/bash
# Downloads the free art that build_brushes.py and build_panels.py cut up (into /tmp; nothing here is committed but the results).
set -e
O=https://opengameart.org/sites/default/files; R=https://raw.githubusercontent.com/game-icons/icons/master
mkdir -p /tmp/pan/dl /tmp/gi /tmp/oga/x_grunge; cd /tmp/pan/dl
curl -sL -o g_golem.svg  $O/golem.svg                         # GuieA_7, CC-BY-SA 3.0  (opengameart.org/content/golem)
curl -sL -o ship.png     $O/ship_parallax_complete.png        # KokoroReflections, CC-BY 4.0 (old-fashioned-pirate-ship)
curl -sL -o chain.7z     $O/chain_0.7z                        # Pavel Kutejnikov, CC0 (chain-0); unpack with py7zr into chain/
curl -sL -o fish.zip     $O/Fish.zip && unzip -oq fish.zip -d fish   # ryan.dansie, CC0 (fish-pack)
curl -sL -o confetti.png $O/confetti_spritesheet.png           # davididev, CC-BY 3.0 (confetti-particle)
curl -sL -o /tmp/oga/grunge_brushes.zip $O/grunge_brushes.zip  # Dino0040, CC0 (100-grunge-brushstrokes-and-splatters-set)
mkdir -p /tmp/pan/ms && cd /tmp/pan/ms
curl -sL -o furn.zip "$O/Furniture%20Pack.zip" && unzip -oq furn.zip -d furn   # F0x0ne, CC-BY 4.0 (2d-furniture-pack)
curl -sL -o parch.png $O/parchment_alpha.png                    # cron, CC0 (old-parchment-paper)
curl -sL -o wax.7z $O/Letters-WaxStamp.7z                        # Nia Mi, CC0 (medieval-wax-stamp-letters); unpack with py7zr into wax/
# ambientCG Fabric 030 and Wood 020 colour maps (CC0) into /tmp/pan/tex as Fabric_030.jpg, Wood_020.jpg (zuujis-cc0 mirror, see tools/battle-art/fetch_floors.py)
cd /tmp/gi   # game-icons.net, Lorc and Delapouite, CC-BY 3.0
for n in lorc/big-wave delapouite/village delapouite/castle delapouite/closed-doors lorc/scales delapouite/stone-pile delapouite/brick-pile \
         delapouite/broken-wall delapouite/i-beam lorc/gears delapouite/person delapouite/walk lorc/broadsword lorc/glass-heart delapouite/stamper lorc/fishing-hook lorc/harpoon-chain; do
  curl -s -o "$(echo $n | tr / _).svg" $R/$n.svg; done
