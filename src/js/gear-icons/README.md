# gear-icons/

Item, material and cache icons: painted art downloaded from free packs (Flare CC-BY-SA 3.0; System G6, fmunoz.geo,
Cethiel, Darsycho and Wyrmsun CC0), cut out and recoloured by `tools/item-icons` into one sheet,
`src/assets/img/items/atlas.webp` (64 px cells). Nothing is drawn by hand. Joined in name order by `tools/build.js`.

- `01-setup.js`: header and licences, opens the wrapper.
- `02-icon-map.js`: `IM`, item key -> cell in the sheet (made by tools/item-icons/build.py; don't edit by hand).
  Keys: `b_<slot>_<n>` base gear, `l_<slot>_<n>` late bases, `q_<n>` named uniques, `k_` knack uniques, `r_` relics,
  `s_<set>_<n>` set pieces, `u_` Unmeasured, `m_` materials, `x_` caches.
- `03-code.js`: `ASC.gi` — `tile(item,size)` HTML tile, `mat`, `slot`, `box`, and for canvas `pic(item)` + `draw(g,pic or item,x,y,size,alpha)`.

To change an icon: edit `tools/item-icons/map.py`, run `tools/item-icons/fetch.sh` then `python3 tools/item-icons/build.py`,
which rewrites the sheet and `02-icon-map.js`. Check with `tools/item-icons/look.js`.
