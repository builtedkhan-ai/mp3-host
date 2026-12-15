# art/ (was art.js)

Procedural canvas art (backgrounds, people, enemies, props, ground tiles, rank badge), split into parts.
`tools/build.js` joins the `.js` files here **in name order, with nothing between them**, into one
`<script>` block, byte-for-byte the old `art.js`. The parts share ONE `(function () { ... })()` wrapper
(opens in `01`, closes in `09`), so a part alone is not valid JS and every helper is visible to every part.

| Part | What's in it |
|---|---|
| `01-helpers.js` | colour/maths/path helpers, glow sprites, background helpers (trees, clouds, stars) |
| `02-places-hall-to-city.js` | backgrounds: hall, archive, sewer, forest, court, city |
| `03-places-arena-to-tower.js` | backgrounds: arena, mine, rift, void, hub, swamp, tower |
| `04-kessel-title-room.js` | Kessel Reach helpers (fog, towers, tenements, ripples), title screen, the Veys' room |
| `05-kessel-docks-office-pit-clinic.js` | docks, Registry office, the pit, the clinic |
| `06-kessel-wall-seam-market-basin-rooftop.js` | the Breakwater, inside a seam, market, basin, rooftop |
| `07-bg-loader-person.js` | `bg()` layer cache, person drawing (hair, eyes, weapons) |
| `08-enemies.js` | enemy drawing (`enemy`, `enemyLive`, goblins etc.) |
| `09-decor-ground-badge-exports.js` | decor props, ground tiles, Kessel props, rank badge, and `ASC.art` exports (closes the wrapper) |

Late-game places live in `src/js/art-late.js` (separate file, uses the internals exported at the end of `09`).
