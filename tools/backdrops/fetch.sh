#!/bin/bash
# Downloads the original images and object records of every scene in scenes.json from The Met's Open Access API.
# usage: tools/backdrops/fetch.sh [/tmp/bgsrc]   then   python3 -I tools/backdrops/build_backdrops.py --src /tmp/bgsrc
D="${1:-/tmp/bgsrc}"; mkdir -p "$D/meta"; UA="art-fetch/1.0"
for i in $(python3 -c "import json,sys;print(' '.join(str(e['id']) for e in json.load(open(sys.argv[1])).values()))" "$(dirname "$0")/scenes.json"); do
  [ -s "$D/meta/$i.json" ] || curl -sf -A "$UA" -o "$D/meta/$i.json" "https://collectionapi.metmuseum.org/public/collection/v1/objects/$i"
  u=$(python3 -c "import json,sys;d=json.load(open(sys.argv[1]));assert d['isPublicDomain'];print(d['primaryImage'])" "$D/meta/$i.json") || { echo "not public domain: $i"; continue; }
  [ -s "$D/$i.jpg" ] || curl -sf -m 300 -A "$UA" -o "$D/$i.jpg" "$u"
done
