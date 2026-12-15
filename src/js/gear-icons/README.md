# gear-icons/ (was gear-icons.js)

Gear, material and cache icons from game-icons.net (CC BY 3.0). Joined in name order by `tools/build.js`,
byte-for-byte the old `gear-icons.js`. One shared `(function(){ ... })()` wrapper.

- `01-setup.js`: header and licence, opens the wrapper.
- `02-icon-paths.js`: `var P=[...]`, the 189 SVG path strings (one ~330 KB line). Pure data; don't read it whole.
  Icon numbers used below are indexes into this list.
- `03-code.js`: slot-to-icon tables (`GEAR`, `MAT`, `BOX`, `UQ`), CSS masks, and `ASC.gi` (tile, mat, box, p2d).
