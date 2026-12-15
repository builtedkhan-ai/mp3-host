# Measured

A story-action game for phones, played in the browser and installable to the Home Screen.
It is a static site on GitHub Pages: a push to `main` goes live at
https://builtedkhan-ai.github.io/mp3-host/en/ in about a minute.

- `index.html` (root) is the language picker.
- `en/` is the English game, **built** from `src/`. Never edit it by hand.
- `ps/` is an old Pashto build with no source. It is not maintained.

For the full guide (rules, systems, tools, current state), read **[HANDOFF.md](HANDOFF.md)**.

## What is in the game

Part 1 of the story (100 chapters in 16 acts), side jobs and pit fights, bosses, loot with
eight gear slots and rarities up to Mythical and Unmeasured, sets and uniques, a level cap of 100
and Renown after it, a Brutal difficulty, cutscenes for big moments, a "story so far" recap,
save codes and backups, and offline play.

## Where the code lives

The English game ships as one self-contained file, `en/index.html` (about 10 MB, everything inlined
so it works offline). Edit the sources and rebuild.

```
src/
  index.html        page markup; <link data-inline> / <script data-inline> mark what gets inlined, in load order
  css/              main.css, phone.css, badge-space.css, recap.css
  js/
    engine/         the heart, in 18 numbered parts: saves, scenes, battles, loot hooks, menus, endgame
    art/            procedural canvas art, in parts; art-late.js has the late-game places
    story/          core.js (cast), a1.js ... a15.js (a2/ and a3/ are folders), extras.js
    sprites/        sprite tables: bodies, cast-bodies, boss-bodies, enemy-bodies, portraits, vfx ...
    gear-icons/     item icons, in parts
    cinema.js       cutscenes: big drops, boss finisher, act cards, low health, comic panels
    recap.js        the "story so far" screen
    world.js        crew, chapter stars, rematches, Journal, the growing town
    phone.js        Home Screen help, backup file, spare save
    spells.js, loot.js, people.js, icons.js, audio.js, offline.js, badge-space.js
  assets/           img/, audio/, music/ (streamed), cast/ (fighter sheets), app/ (icons, splash)
tools/
  build.js          src/ -> en/index.html (+ en/sw.js, en/cast, en/music, en/app)
  playtest/         phone-size bot that plays every chapter and logs layout problems
  balance-sim/      fight bot for balance checks
  boss3d/, cast-bodies/, portraits/   art bake tools (see HANDOFF.md section 8)
  extract.js        out of date, don't run it
```

A path that ends in `/` in `src/index.html` (like `js/engine/`) is a folder of parts: the build joins
its `.js` files in name order. A part alone is not valid JS. Each such folder has a README.md that
says which part holds what. Scripts share the global `window.ASC`.

## Assets

Inside a JS file, an asset is a string placeholder, relative to `src/assets/`:

- `"@asset:img/portraits/x.webp"` becomes a `data:` URL
- `"@b64:audio/sfx/hit.mp3"` becomes bare base64 text

Streamed music in `src/assets/music/` and fighter sheets in `src/assets/cast/` are copied, not inlined.
Credit any outside art or sound in Settings > Credits.

## Build and publish

Needs Node 16 or newer, no packages.

```sh
node tools/build.js           # writes en/index.html and updates en/sw.js
node tools/build.js --check   # exits 1 if en/index.html is out of date with src/
```

The build also sets the service worker's cache name and size in `en/sw.js`, so installed copies update.
Commit `src/`, `en/index.html`, `en/sw.js` and any new files under `en/` together. On a merge
conflict in `en/`, fix `src/` and rebuild; don't merge the built files by hand.

To play locally: `python3 -m http.server 8765` in the repo root, then open http://localhost:8765/en/.

## Testing

- `tools/playtest/` plays every chapter in portrait and landscape and saves screenshots; see its README.
- Add `?cx=off` to the address to turn cutscenes off for a bot run. While a cutscene plays,
  `<html data-cx="...">` is set and a tap or Space skips it.
- Check UI changes with phone-size screenshots, portrait and landscape.
