# Measured

A story-action game for phones, played in the browser. The site is static (GitHub Pages):
`index.html` is the language picker, `en/` is the English game, `ps/` is an older Pashto build.

## Where the code lives

The English game ships as one self-contained file, `en/index.html` (about 10 MB, everything inlined so
it works offline from the home screen). **Do not edit that file by hand.** Edit the sources in `src/`
and rebuild.

```
src/
  index.html            page markup; <link data-inline> / <script data-inline> mark what gets inlined
  css/                  main.css (all UI styles), badge-space.css
  js/
    engine.js           scenes, missions, jobs, the pit, notebook, battles
    art.js              procedural canvas art (backgrounds, people, enemies, decor)
    people.js           people renderer
    spells.js           Ren's mote, skills and their VFX
    loot.js             loot tables, rarities, gear slots
    audio.js            sound + music system
    icons.js            game-icons.net SVG icons (CSS variables)
    story/              core.js (cast, growth), a1-a5.js (acts), extras.js (witness scenes)
    sprites/            sprite sheet tables: lpc, vfx, ren-body, bodies, particles, portraits
    sfx-recorded.js, music-recorded.js   tables of recorded audio
    offline.js          service worker registration and update prompt
  assets/
    img/                png/webp sprite sheets, portraits, particles, VFX
    audio/              sfx/*.mp3, music/*.m4a
tools/
  build.js              src/ -> en/index.html, and refreshes en/sw.js
  extract.js            en/index.html -> src/ (only to recover hand edits to the built file)
```

Scripts are loaded in the order they appear in `src/index.html`; they share the global `window.ASC`.

## Assets

Inside a JS file, an asset is written as a string placeholder:

- `"@asset:img/portraits/pia.webp"` becomes `"data:image/webp;base64,..."`
- `"@b64:audio/sfx/hit.mp3"` becomes the bare base64 text (used by the recorded-audio tables)

Paths are relative to `src/assets/`.

Streamed music lives in `src/assets/music/` (not inlined). The build copies it to `en/music/`; `audio.js` (STREAM) fetches a track the first time it plays and falls back to a built-in track when offline. Credits are in Settings > Credits (MUSCR in engine.js). To swap a picture or sound, replace the file and rebuild.
To add one, drop the file in `src/assets/...` and reference it the same way.

## Build

Needs Node 16 or newer, no packages.

```sh
node tools/build.js           # writes en/index.html and updates en/sw.js
node tools/build.js --check   # exits 1 if en/index.html is out of date with src/
```

The build also sets the service worker cache name (`V`, a hash of the built page) and `TOTAL`
(its size, for the download bar) in `en/sw.js`, so every change reaches installed copies.
Commit `src/`, `en/index.html` and `en/sw.js` together.

If someone did edit `en/index.html` directly, run `node tools/extract.js` to pull those edits back
into `src/` (it rewrites `src/` from the built file), review the diff, then build again.

## Cast fight bodies
Everyone who fights next to Ren, everyone he protects, and every boss who is a person has a dressed 8-direction body
(src/js/sprites/cast-bodies.js + src/assets/cast/*.webp, copied to en/cast/ by the build and loaded on demand).
They are baked from Flare's avatar art (CC-BY-SA 3.0) by `python3 tools/cast-bodies/bake.py <flare-game checkout> [id ...]`;
outfits and colours live in tools/cast-bodies/outfits.json. Needs Python 3 with numpy and Pillow.
The 22 monster bosses work the same way: `python3 tools/cast-bodies/bake_bosses.py <flare-game> <wolf pack folder> [boss ...]`
with tools/cast-bodies/bosses.json (Flare fantasycore/empyrean_campaign enemies; wolves from opengameart.org/content/wolf-monsters-animated).
A boss with no sheet falls back to the old drawing.
