# item-icons

Builds every item, material and cache icon from downloaded painted art (nothing drawn by hand):

    tools/item-icons/fetch.sh            # sources into /tmp/item-icons-src (GitHub only)
    python3 tools/item-icons/build.py    # cuts out, recolours, packs -> src/assets/img/items/atlas.webp + src/js/gear-icons/02-icon-map.js
    node tools/build.js && CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/item-icons/look.js /tmp/icons por

`map.py` says which picture each item uses: `F:n` Flare icons.png cell (CC-BY-SA 3.0), `G:n` RPG Icons Set by System G6 (CC0),
`E:`/`C:` Flare Empyrean icons, `W:name` Wesnoth attack icons by fmunoz.geo (CC0), `S:a_b` Magic Staffs Set 1 by Cethiel (CC0),
`H` Beating Heart by Darsycho (CC0), `Y:name` Wyrmsun item icons (CC0, collected by Drummyfish). Options after `|`:
`mat:gold|brass|iron|dark|bone|teal|blood|jade|pearl|violet` (material recolour), `hue:deg`, `flip`, `rot:deg`.
`cut.py` removes each icon's own background (pure black for Flare, flood fill for the others). `review.py` makes a contact sheet.
