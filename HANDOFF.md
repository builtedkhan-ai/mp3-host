# Measured: full handoff guide

Written Dec 15, 2026, against `main` at commit `fb18d99`. Everything marked **[checked]** was read or run in the repo while writing this. Anything marked **[unverified]** came from project notes or memory and I could not confirm it in the code. Where the older README disagrees with the code, trust this guide (see "Known issues").

## 1. What this is

"Measured" is a mobile story-action web game. The hero is Ren. It is set in a canal city, and Ren has a "knack" (a power). The user (called Z) wants it to feel like Diablo 4 and Path of Exile 2: deep loot, careful balance.

- Repo: https://github.com/builtedkhan-ai/mp3-host (the repo name is old; the old MP3 files were replaced Dec 12, 2026).
- Live game: https://builtedkhan-ai.github.io/mp3-host/en/ . It is GitHub Pages (a `.nojekyll` file is in the root). A push to `main` goes live in about a minute. **[checked]** the files; the 1 minute is from project notes.
- The root `index.html` is a language picker. `en/` is the English game. `ps/` is an old Pashto build with no source. Z said Pashto is not needed. Ignore `ps/`.
- The whole English game is ONE built file, `en/index.html` (about 10 MB, everything inlined so it works offline).

## 2. The golden rules

1. **Never hand-edit `en/index.html`.** Edit `src/`, then run `node tools/build.js`.
2. Commit `src/`, `en/index.html`, `en/sw.js`, `en/version.json` and any new files in `en/cast`, `en/music`, `en/app` together.
3. Z has said more than once: push to `main` whenever, no need to ask. (If your tool blocks it, you can cite that.)
4. After you push, send Z the link.

## 3. Z's rules (follow all of them)

- In-game text is simple, casual English. Z finds advanced English tiring. The story must still be deep (plot, themes), but the words stay simple.
- **NO skill trees.** Renown uses four simple tracks only.
- **No endgame dungeons yet.** Z plans about 100 story chapters per part first. (Note: the code already has "the Depths", Bounties and the Open Tally. Those were built before this rule. Do not add more endgame dungeons.)
- Everything new must be NEW art. No reskins, no recolors. No old chibi / hand-drawn sprites anywhere (they were removed).
- Visuals matter more than music. Z usually plays muted.
- Z wants polished "masterpiece" work. Use free web assets (game-icons.net, OpenGameArt CC0, Flare art CC-BY-SA). Credit them in Settings > Credits.
- **Keep the hub "Unmeasured coffer" test offer.** Do not remove it. It replaced the old Mythical "Sealed coffer" (Z asked, Dec 16). `BOX.umt` in `src/js/loot.js` (min rarity 6: one random Unmeasured item, then `loot.maxItem`: all bonus lines, T4, top roll, greater, Temper +10, Polish 12/12, at the highest item level 8 + last chapter/4; Z, Dec 21). One per save (Z, Dec 16): flag `P.flags.umT2` is set on claim; `umOffer` (`engine/08`) pops once and the hub button `mUm` (`refreshHub`, `engine/02-title-hub.js`) shows only until it is claimed. Opening it in the satchel (`openCache`) plays the Unmeasured drop cinematic (Z, Dec 16: random item, not a pick). An old `P.box.myth` turns into `P.box.umt` on the hub.
- Check changes with phone-size screenshots, portrait AND landscape, not just numbers.
- Keep work economical. Z's usage is limited. Do not load the 10 MB bundle whole; grep it. Prefer a default smaller model; use a big one only for heavy work (chapter writing, big art, tricky balance).
- Z wants ONE summary when a batch of work finishes, not many small updates.
- Z said "surprise me": if you have a cool idea for the game, start it and tell Z afterwards.
- The saga is 5 parts. Chapter 100 ends Part 1.
- **Beaten foes die.** Z (Dec 16): "when I beat bosses or characters they NEED to die a brutal death not 'sitting in the middle' etc unless they are important characters." And: "Characters need to die... this isn't some sunshine and rainbow game where characters get knocked down and back up." So every minor boss or named foe dies on screen and stays dead; no surrendering, sitting down, walking off or swimming away after a fight. Important story characters' fates follow the story. Part 2 must follow this too. Deaths are permanent: no knocked-down-and-back-up revivals.

## 4. Repo map **[checked]**

```
index.html            language picker (root)
en/                   BUILT English game. index.html, sw.js, manifest.webmanifest, fonts.css,
                      cast/ (123 body sheets, copied from src), music/, app/ (icons + iPhone splash)
ps/                   old Pashto build, ignore
fonts/                woff2 fonts used by en/fonts.css
src/                  ALL the real source (big files are split into folders of parts: js/engine/, js/art/,
                      js/story/a2/, js/story/a3/, js/gear-icons/; each has a README.md map)
tools/                build.js, lines.js (dialogue finder), extract.js (out of date), boss3d/, cast-bodies/, balance-sim/, playtest/, portraits/, vfx-look/; tools/README.md maps them
README.md             short readme for the repo (updated Dec 15, 2026)
```

### src/index.html
Page markup. `<link data-inline>` and `<script data-inline>` tags are replaced by the file contents at build time. Script order matters (they share the global `window.ASC`). Order: dev-early (helper dev mode, does nothing without `?dev=1`), sfx-recorded, music-recorded, audio, art, art-late, people, spells, story/core, story/a1..a15, story/extras, loot, gear-icons, sprites/(lpc, vfx-slash, vfx-sheets, ren-body, ... particles), icons, sprites/portraits, **engine, cinema, world, phone**, recap, dev (helper dev mode), badge-space, offline. Use the exact tag forms; the build throws on an unknown `data-inline`.

### src/css
- `main.css` all UI styles. `phone.css` phone layout. `badge-space.css` makes room for an outer badge frame.

### src/js (what each file does)
| File | Role |
|---|---|
| `engine/` (18 parts, ~390 KB total; was `engine.js`) | The heart: save/load, settings, scenes and the step compiler, battles, enemies, bosses, skills hooks, loot hooks, jobs, pits, notebook/menus, mark system, cinematics, Renown, endgame (Depths, Bounties, Open Tally). Exposes `ASC.eng`, `ASC.dbg`. **`src/js/engine/README.md` lists what each part holds.** |
| `world.js` | Companions (crew), chapter stars, boss rematches, Journal (beasts, bosses, people, lore, feats), "Lantern Row" town that grows with the story, Ren's own short lines, street events. Talks to engine only through `ASC.eng` and `ASC.hk` hooks. |
| `gifts.js` | Giving gear away (Dec 16, 2026): Give button on satchel cards, crew wear gifts (three spots), home characters keep them and say thanks, tiered funny reaction panels. See section 7, "Gifts". |
| `phone.js` | Install-to-Home-Screen help, backup file (Settings > Backup), IndexedDB spare save, persistent storage request. |
| `art/` (9 parts; was `art.js`) | Procedural canvas art: helpers, backgrounds by place, person, enemies, decor, ground, rank badge. See `src/js/art/README.md`. |
| `art-late.js` | Late-game painted backgrounds and props (ch 37-100). Uses `ASC.art._`. |
| `people.js` | Person renderer (`ASC.art.person(...)`). |
| `spells.js` | Ren's mote (basic attack, 9 visible tiers), 6 skills, VFX. Pooled particles with caps. |
| `loot.js` | Loot tables, rarities, slots, uniques, sets, Unmeasured (section 7). |
| `gear-icons/` (3 parts; was `gear-icons.js`) | Item icons from game-icons.net (`ASC.gi.tile`, `ASC.gi.p2d`). The code is `03-code.js`; `02-icon-paths.js` is one ~330 KB line of SVG data, don't read it. |
| `icons.js` | UI icons as CSS variables (game-icons.net, CC BY 3.0). |
| `audio.js` | Synthesized sound + music system; streams music from `en/music/` with a built-in fallback. |
| `sfx-recorded.js`, `music-recorded.js` | Tables of recorded audio (base64). |
| `offline.js` | Registers the service worker; reloads into a new version only from title or hub, and checks `version.json` for a newer build (auto on title, Update card in hub). The "Saving for offline" pill shows only on the title screen; elsewhere its done/failed message goes through the game toast so it never covers the HUD. |
| `badge-space.js` | Tiny helper for the outer badge frame. |
| `story/core.js` | Main cast and the mote growth text. |
| `story/a1.js ... a15.js` | The 15 story parts (chapters, jobs, pits, bosses, cast). `a2` and `a3` are folders (`story/a2/`, `story/a3/`), split two chapters per file; see their README.md. |
| `story/extras.js` | Extra witness scenes. |
| `sprites/*.js` | Sprite tables: `lpc`, `ren-body`, `bodies`, `cast-bodies` (123 dressed fighters), `boss-bodies` (`ASC.BOSSB`), `enemy-bodies` (`ASC.ENB`), `portraits`, `particles`, `vfx-sheets`, `vfx-slash`. |

### src/assets
`img/` (bodies, lpc, particles, portraits, ren, vfx), `audio/sfx` (45 files), `audio/music` (8 inlined tracks), `music/` (3 streamed tracks), `cast/` (123 lazy body sheets), `app/` (22 icons/splash files). Reference an asset in JS as `"@asset:img/x.webp"` (becomes a data URL) or `"@b64:audio/sfx/x.mp3"` (bare base64). Paths are relative to `src/assets/`.

## 5. Build and publish **[checked]**

Needs Node 16+, no packages.

```sh
node tools/build.js           # src/ -> en/index.html; copies cast/music/app to en/; updates en/sw.js
node tools/build.js --check   # exit 1 if en/index.html is out of date (it passes on main right now)
node tools/extract.js         # OUT OF DATE: made before many files and the split folders existed. Don't run it.
```

**Split folders (Dec 15, 2026).** A `<script data-inline src="js/engine/">` (src ends in `/`) means a folder of parts: the build joins its `.js` files in name order with nothing in between, so the page still gets one block, byte-for-byte what the old single file gave. The split changed no game code: after it, `node tools/build.js --check` said en/index.html matched the old build exactly. Split folders: `js/engine/`, `js/art/`, `js/story/a2/`, `js/story/a3/`, `js/gear-icons/`. Parts share one wrapper, so a part alone is not valid JS; each folder's README.md maps it. To find code: `grep -n "function name" src/js/engine/*.js`. Left whole on purpose: `sprites/boss-bodies.js`, `cast-bodies.js`, `enemy-bodies.js` (one line of image data each, rewritten by the bake tools in section 8; don't read them whole).

The build also sets `V` (cache name, a hash) and `TOTAL` (page size for the download bar) in `en/sw.js`, so installed copies update. `en/sw.js` is hand-written apart from those two values. Its page rule (Dec 21, replaces the Dec 16 4-second rule, which left the Home Screen app stuck on an old version: the ~20 MB page never finished downloading in the background before iOS closed the app, and `activate` copied the old page into the new cache): the kept page lives in its own cache `measured-page-en` (older helpers delete only `measured-en-*`), tagged with its build number. The build writes that number into the page (`<meta name="measured-build">`, placeholder `@build` in src/index.html) and into `en/version.json` (`{v, size}`). On each open the helper asks for version.json (2.5 s at most): same build, offline or slow, the kept page opens at once; a newer build serves a small "Getting the new version" screen (inside sw.js, `updater()`) that downloads `index.html?get=...` in the open app with a progress bar, keeps it, and starts the game ("Play the old version" opens `./?old=1`). offline.js also checks version.json when the game comes back to the front: on the title screen it saves and reloads at once, in the hub it shows an Update / Later card, in a scene or fight it waits for the hub. Test harness used: local server with a speed limit + headless Chromium (old build -> new build, offline, closed midway). It also writes `LZ` in `en/sw.js`: a content hash for every file in `en/cast` and `en/music`. The offline helper keeps those files under that hash, so a new version keeps the fight bodies that did not change (Dec 21: wiping them on every update, plus one failed download at fight start, made bosses show as the dark loading shape on a slow phone). The game asks the helper to download the next fights' bodies at chapter start and in town (`cbWarm` in engine/15), and retries a failed body download (`cbGet`). It fails if an asset file is missing, if a script contains `</script`, or if `sw.js` has merge-conflict markers.

Publish: commit and push to `main`. Merge conflicts almost always hit `en/index.html` and `en/sw.js`: resolve `src/` first, then rebuild; do not merge those two by hand.

To run locally: `python3 -m http.server 8765` in the repo root, then open `http://localhost:8765/en/`. **[checked]** this works (the test scripts expect that port).

## 6. The story: data format **[checked]**

Each `src/js/story/aN.js` calls `A.parts.push({...})`. In a4/a5 and later parts the object is plain JSON, so edit by loading the JSON and re-dumping (do not regex). Keys: `id`, `cast`, `bosses`, `chapters`, `jobs`, `pits`.

- **There are 100 chapters** in 15 parts. Counts per part: a1 6, a2 8, a3 10, a4 4, a5 8, a6 6, a7 6, a8 6, a9 7, a10 7, a11 6, a12 7, a13 6, a14 7, a15 6. Plus 43 jobs, 3 pits, 108 bosses, 63 cast members (read from the running game).
- Acts are named in `ACTS[]` in `engine/01-setup-save-ui.js` (Act I Negligible ... Act XVI Measured).
- A chapter: `{id:'c49', act, title, blurb, req (level needed), steps:[...]}`.
- A `steps` list holds:
  - `["who","text"]` is a line (`nar`, `think`, `log`, `crowd`, `me` are special speakers; others are cast ids). `{N}` is the player's name.
  - `{bg, L, R, music}` stage change (background, left and right portrait, music).
  - `{title}` title card, `{push}`, `{pop}`, `{set}`, `{add}`, `{knows}`, `{gain}`, `{growth}`, `{cine}`, `{battle:cfg}`.
  - `{ask:...}`, `{choice:[{t, set, add, note, need, steps}]}`, `{if, then, else}`.
- `compile(steps)` in `engine/09-script-scenes-cine.js` turns these into ops; the player runs them in `playScript`.
- Boss entries: `{name,title,draw,hp,dmg,spd,r,s,col,bul,pat:[moves],cast}`. Add `lives:true` (JSON: `"lives": true`) to a boss who is an important story character and survives that fight (23 in Part 1). Every boss WITHOUT it dies: the after-fight lines must say so, the in-battle body falls and bleeds, the finisher stamps SLAIN instead of FALLEN, the Journal says "Slain", and the dead never show up later in the story. A foe counts as important if it appears or matters later. Pits: a card you've already won replays with strangers fighting under the dead fighters' names (`pitRe` in `engine/10-growth-flows.js`); jobs only play their outro once. Pit p3 opens after chapter 24 (`minCh:24`) because its fighters appear alive up to then. Moves seen: lunge, rain, summon:X, beam, spiral, slam, chase, ring, teleport, fan.
- Chapter level need: `chReq` in `engine/01-setup-save-ui.js`. From the 37th chapter on it is at least `min(100, 50 + round((i-35)*0.8))`.
- Canon notes for chapters 37-100: `/mnt/project-files/notes/story-bible-act7.md` (project files, not in the repo; copy it in if the other Claude has no access).
- Part 2 (chapters 101-200, "Balance Owing") is written and live (Dec 16). See section 16.
- Rewrite rules used so far: full depth (about 1,440 words per chapter), simple English, third person, "Mom". Canon points: Bran's cut was 60/40 then 70/30 after chapter 4; "Ninth Company"; green scarf.

## 7. Key systems

### Progression **[checked]**
- Level cap **100** (`MAXLV`). XP needed: `need(lv)` in `engine/01-setup-save-ui.js`.
- Past 100, XP becomes **Renown** (max 50 per `RNMAX`; each Renown gives +0.5% attack and health plus 1 point). Points go into four tracks: Might (+1% damage), Grit (+1% max health), Edge (+0.2% crit), Fortune (+1% coin and loot). No tree.
- Related notes: `/channel_private/game-progression.md` (memory only), summarised here.
- **XP follows the story (Dec 16, 2026).** Z hit level 66 by chapter 10 (gate 14): fights paid about 10x the XP the levels need, and the kill streak bonus grew with the square of the streak (one streak could pay millions). Now, all in `engine/01`: fight XP is multiplied by `XP_FIGHT` (0.13) below level 100; every gain goes through `xpGap`, which compares your level with the level the NEXT chapter needs (`xpGoal`): under it ×1.1 to ×1.7 (catch-up), at it ×0.4, one over ×0.2, more ×0.06. Past 100 the same brake runs on Renown against the next Part Two chapter's Renown gate plus 2 (`rnGoal`). `gainXP` checks the brake again after each level, so a big payout can't jump past it. Streak bonus is now `n*3*tier xp` (`streakEnd`, `engine/14`). `XPL` holds the XP actually gained (shown on the result screen, job and story toasts; `ASC.eng.xpLast()` for world.js). Old saves keep their level and just gain very little until the story catches up. Bot check: a normal player ends each chapter 0 to 3 levels over the next gate, with a few jobs needed late in Part One.
- **Escorts (Dec 16, 2026).** `hurtProt` in `engine/11`: adaptive difficulty doesn't land on them, max 8% of their health per hit (Brutal `BRK.pc`), damage ×0.6 (Brutal `BRK.pt`), more health (400+210×tier), they heal 3%/s after 4 s untouched (not on Brutal), 30% of foes go for them (45% on Brutal). Blasts and bolts that Ren's kills set off (volatile, spiteful) carry `ren:1` and never hit them.

### Knack and skills
Ren picks a starting knack (blade, aegis, comet; `kit`). Power grows with tier and level. Six skills plus the mote basic attack live in `spells.js`; skill use hooks are in `engine/05-knack-skills.js` and `engine/11-battle-start-spawns-hits-kills.js` (`useSkill`). A cinematic plays when a new skill is learned (`cine`, `cineTL`, `cineSkip`).

### Loot (src/js/loot.js plus power code in engine/06-loot-powers.js and engine/04-boss-intro-relics-aspects.js) **[checked]**
- Eight slots: focus, coat, hood, gloves, boots, two rings, amulet.
- Rarities: Common, Uncommon, Rare, Epic, Legendary, **Mythical** (#ff4f7b, x2.7), **Unmeasured** (#9ef3ff, x3.3, weight 0).
- Items roll affixes `[key, value, count, tier 1-4, greater]`.
- **Uniques**: `KU` (knack uniques, powers in `engine/06-loot-powers.js` `gu*` functions) and `KU3` (31 boss uniques, level 21+, powers in `xu*` functions, state `B.xu`).
- **Mythicals**: 6 late ones in `RELIC3`.
- **Sets**: `SETS`, 4 sets of 4 pieces. 2-piece gives stats, 4-piece gives a power. Colours in `SETCOL`.
- **Unmeasured** (7 items, one per slot, `UM`): its own roll `umChance` (boss 0.6%, elite 0.06%, item level 20+, doubled during the Canal Tide, pity counter `P.pity.u` at 90). Only ONE can be worn. Powers in `engine/06-loot-powers.js` `um*` functions (state `B.um`).
- Late bases `LBASE`; boss-to-chase-item map `BSIG`. **A new boss must be added to `BSIG`** to have a signature drop.
- Other: caches, polish/soak/pearl, lock `it.lk`, pity, `P.found` chase list, "Canal Tide" (first 20 minutes of each hour) doubles some chances.
- Design plan: `/mnt/project-files/plans/loot-system-plan.md`. Skipped from that plan: the prefix/suffix split.

### Combat feel
`hitFeel()`, `kick()`, `dropFx()` in `engine/11-battle-start-spawns-hits-kills.js`: trauma shake, kick, screen flash. Hit sounds are CC0 packs from OpenGameArt. kenney.nl downloads are blocked from the cloud sandbox; OpenGameArt works.

### Deaths **[checked]**
`deathFx()`, `drawDead()`, `drawSplats()` and `bloodTick()` in `engine/14-battle-drawing.js` (called from `kill()` in engine/11). Every killed foe leaves a body that falls and darkens: people and beasts topple over and bleed red, spiders/slimes/bats flip and leak dark green, wraiths melt into ink, golems and machines slump into dust. Blood drops fly, land and leave splats (cap 80, fade after ~12 s); bodies fade after ~3 s (bosses stay). Bosses with `lives:true` are knocked flat with no blood. The finisher in `cinema.js` (`finisher`/`drawFin`/`finBlood`) stamps SLAIN in red with blood bursting out of the cut for bosses without `lives`. Colours by body type: `DK`/`DCOL`.

### Difficulty
Settings-style modifiers exist for endgame runs (swarm, brutal +40% damage, ironhide +50% health, hasty, elite, dark). An adaptive system `ADX` ("Harder from here" / "Easing off") adjusts waves. The separate "Brutal difficulty rework" is a WIP branch (section 11).

### NPC mark system **[checked]**
`MK` and `mkAfter()` in `engine/08-ranks-mark-adx-credits-savecode.js`. After a fight where the knack was used, there is a chance (35%) ONE person at home (Pia, Maren, Odile, Wex, Bran, list `MKW`) notices the knack's mark. Ren answers truth, lie or dodge. That person never asks again. Allies and others also react to every skill. Flag: `P.flags.mkPend`.

### Gifts (giving gear away) **[checked]**
`src/js/gifts.js` (`ASC.gifts`). A **Give** button sits on every unworn, unlocked satchel card (engine/03), except Unmeasured.
- **Crew** (everyone in `CREW` in world.js once met): they wear the piece in one of three spots by slot. Hands (focus, gloves) = `h.gm` their hit and special damage (engine/13 `helperAI`, world.js `crewSpecial`). Body (coat, hood, boots) = `h.gg` Ren takes less damage while they fight (engine/11 `hurt`). Charm (rings, amulet) = `h.gc` special cooldown (world.js `crewTick`). Power per piece `RV` by rarity, max +15% (body half), scaled down for old gear (item lv vs `gearLv()`, floor 40%). A new piece in a filled spot sends the old one back to the satchel. Crew > Gear has Take back. `arm(B.helper)` is called when the helper spawns.
- **Home** (`HOME`: Pia, Mom, Odile, Wex): they keep it. Thank-you = 25% of sell price in coin + 25% of salvage in Seam dust for Epic+ (always less than selling, so nothing to farm). Epic+ needs a second tap.
- **Reactions** (`RX`): Common-Rare one line on a card; Epic 1 comic panel; Legendary 2; Mythical 3, all via `ASC.cx.panels` (skippable; with `?cx=off` only the card). Lines rotate per person and tier. cinema.js panel kit gained `item` (the gift's icon with rays), `move` (bounce/shake/faint/zoom) and fx `confetti hearts stars`.
- **New allies:** add them to `CREW` in world.js and they can take gear at once. Give them a short block in `RX` (lo/ep/lg/my) or they use the plain `RX._` lines. A character who leaves the story for good goes in `GONE` (id -> chapter id), and can't be given gifts after that chapter.
- **Save:** `P.wd.ag` (worn gifts per ally) and `P.wd.gv` (counts, line rotation). Old saves start empty; save codes carry them.
- **Balance:** crew only fight in jobs, Depths, rematches, replays and street fights, never in a first-time story fight. `AG=0..5` in tools/balance-sim dresses the sim's crew friend (`ASC.gifts.dress`).

### Saves **[checked]**
- Local save: `localStorage` key `msr.save` (whole player object `P`); settings in `msr.set`. Save code (copy/paste) lives in Settings > Save code. Backup file and IndexedDB spare copy are in `phone.js`.
- `cleanSave` sanitises values on load. A cloud copy is also kept in the player's slot on the artifact host (`pushCloud`; newer copy wins on start). **[unverified]** whether the cloud copy still works on plain GitHub Pages; it only does something if the host provides `db`.

### Cinematics
Done: skill cinematic (`cine`), and five cutscene moments in `src/js/cinema.js` (live Dec 15, 2026):
1. **Mythical / Unmeasured drop**: falling star, gauge ring (Unmeasured breaks it), item icon and name. Fires from `dropFx` (engine/11) for rank 5+ drops.
2. **Boss finisher**: the screen splits along a white cut, "SLAIN" with blood out of the cut (or "FALLEN" for `lives:true` bosses), boss name and title. Fires from `kill()` for story bosses; the win screen waits for it.
3. **Act title cards**: ink-wipe of the act's place, big act numeral and name. Fires in `startChapter` when a chapter starts a new act.
4. **Low health**: grey-out, heartbeat red edges and cracks under 30% health. VISUAL ONLY, no stat change. Drawn inside the battle canvas.
5. **Comic panels**: painted 3-panel pages, from a story step `{"panel":[{bg,who,side,cap,say,fx}, ...]}` (14 pages across Part 1: grep `{"panel":` in src/js/story). Extra keys, all drawn in code in cinema.js's "panel kit": `cam` (in, out, up, down, shake) and `tilt`; `foe` (big ink shapes: giant, wave, gate, rubble, scale + `beam` text, hollow, taker, fleet, chains, ghost); `fx` can be a list (seam, rain, blood, sparks, burst, ash, gold, fish, plus the old ones); `grade` (dark, storm, night, gold, cold, blood); `sfxw` a sound word that sits on top of the page, with `sfxc` colour and `sfxpos` (tl tr bl br c b) or `sfxx`/`sfxy`. A panel with cam shake or blood plays a hit sound and buzz once.

**Art and references:** all cutscene art is drawn in code (new art, no sprites). Ideas taken from: loot beams in Diablo (a pillar of light in the drop's colour), hit-stop and punch-in on killing blows (Sekiro deathblows, Doom glory kills: the kill must read clearly and be a reward, and repeats are shorter). Free asset sites (kenney.nl, opengameart.org) could not be reached from the cloud computer on Dec 15, 2026, so no outside files are used; if one is added later, list its source and licence here.

**Portraits in comic panels:** drawn at their own square shape, never mirrored, whole head inside the panel, and never blown up past about 1.6x their pixels (blown-up or mirrored faces look deformed). Some portrait paintings themselves have odd faces (for example marrow, a9_sabe, a1_tilda, a8_lio); fixing those means repainting them.

**For people and test bots:**
- Every cutscene ends by itself (about 2 to 5 seconds; shorter after the first time) and a tap or Space / Enter / Escape skips it. Comic panels wait for taps (one per panel), like dialogue.
- While one plays, `<html data-cx="act|drop|fin|panel">` is set, and the overlay `#cx` is a button named "Cutscene playing...". A bot should tap it (or press Space) and carry on.
- Battles pause underneath while a drop or finisher plays, so a bot's fight timer will see a few seconds with no action.
- Turn cutscenes off for a bot run with `?cx=off` in the address, `localStorage['measured.cxoff']='1'`, or `ASC.cx.off=true` (low health still draws; it never blocks input).
- The old `?cxdemo=` look-check pictures were removed (Dec 15, 2026). To see a cutscene, play to it or call it from the console, e.g. `ASC.cx.act({...})`.

### Endgame **[checked]**
The Depths are in `engine/16-hub-title-draw-depths.js`; daily Bounties, the weekly Open Tally and Renown in `engine/17-elites-bounties-tally-renown.js`.

## 8. Art pipelines

1. **Procedural canvas art** (`art/`, `art-late.js`, `people.js`): backgrounds, props, people drawn in code.
2. **Cast fighter bodies** (`tools/cast-bodies/`): `python3 tools/cast-bodies/bake.py <flare-game checkout> [id ...]` bakes dressed 8-direction bodies from Flare avatar art (CC-BY-SA 3.0); outfits in `outfits.json`. Monster bosses: `bake_bosses.py <flare-game> <wolf pack> [boss ...]` with `bosses.json`. Needs Python 3, numpy, Pillow. Output goes to `src/assets/cast/*.webp` and `src/js/sprites/cast-bodies.js`.
3. **3D-modelled bosses and enemies** (`tools/boss3d/`) **[checked]**: `kit.js` (shape kit, three.js, everything procedural), `bodies.js` (one definition per id: `build`, `pose`), `bake.html` + `bake.js` (renders frames in headless Chromium), `pack.py` (packs frames to one webp sheet and updates tables).
   ```sh
   node tools/boss3d/bake.js <three/build dir> <outdir> id [id ...]    # needs Playwright and a three.js checkout
   python3 tools/boss3d/pack.py <outdir> id [id ...]
   ```
   Boss ids go to `src/js/sprites/boss-bodies.js` (`ASC.BOSSB`). Ids starting `e_` are ordinary enemies and go to `enemy-bodies.js` (`ASC.ENB`). Sheets land in `src/assets/cast/b_<id>.webp`. Rendering uses swiftshader (software GL), so it is slow but needs no GPU. Do not run it on every id at once without need.
4. **Icons**: game-icons.net (CC BY 3.0) in `icons.js` and `gear-icons/`. A previous bug cropped item icons; it was fixed (commit 2ca9995, all 182 paths restored).
5. **Late backgrounds**: painted in `art-late.js`; many new place ids were added for ch 37-100.
   Dec 16: `ironship`, `calder`, `ironrow` and `blackship` were repainted (proper sails, stone switchback stairs, planked crates, soft smoke). Shared helpers sit near the top of `art-late.js` under "ships, sails and stairs": `sail`, `yardFurled`, `shrouds`, `mast`, `stairs` (returns lamp spots), `rockFace`. Reuse them for new ship or cliff scenes.
6. **Portraits**: `sprites/portraits.js` plus `src/assets/img/portraits` (63 files).
7. **Battle effects are downloaded art only (Dec 21, 2026, Z: "do not build your own sprites and only use ones from the web").**
   The sword knack: `sprites/vfx-sword.js` (`ASC.swfx`, fx kind `'sw'`).
   **Stormblade pass (Dec 21, 2026, plan in project files `measured-sword-skill/plan.md`).** The hero shapes are Cethiel's
   "Weapon Slash Effect" blue frames (`ASC.VFX.sl`, CC0): `swfx.arc` (row 2, the swing arc of each cut), `swfx.whirl` (row 0,
   two turning crescents on the finisher), `swfx.wave` (row 0 frame 4, the flying wave) and the per-enemy cut line in `K.hit`
   (row 4). `swfx.slf` draws one frame with measured anchors (see the comment above it) and a normal-blend copy under the glow
   so nothing washes out to white. Rhythm: draw, lunge, cut, backhand, a 0.12 s gather (`S.ph==='gath'`, glint at the tip),
   then the whirlwind; hit-stop 0.035 s on cuts that land, 0.09 s on the finisher; the finisher flash is a soft blue wash.
   Recorded sounds `swDraw swGath swW1 swW2 swW3 swHit swFin` (artisticdude swishes, StarNinjas sword sounds, CC0) in
   `sfx-recorded.js`. Damage, ranges and cooldown are unchanged. Everything else (gear powers in `engine/04` and `engine/06`:
   relics, aspects, knack uniques, Unmeasured powers, late uniques; the aegis and comet knacks in `kitDraw`; Ren's mote and six
   skills in `spells.js`; hits, blood, loot beams, telegraphs, hazards, enemy shots, mission rings and the shared fx kinds in
   `engine/14` and `engine/17`) goes through `sprites/wfx.js` (`ASC.wfx`; engine short names `wT wB wS wR wArc wBolt wChain wAt`
   at the top of `engine/04`). It only places, stretches, tints and clips downloaded textures and flipbooks; no shapes are
   drawn. New effects must do the same. Library: `tools/vfx-web/build_lib.py` -> `sprites/vfx-lib.js` + `assets/img/vfx/w_*.webp`
   (Flare spells, Brackeys VFX Bundle by Thomas Iché and CodeManu, Kenney Smoke and Particle Packs, Picster, Flare's chain);
   see `tools/vfx-web/README.md`. The old drawn `vfx-crisp.js` was removed. Look-check: `tools/vfx-look/gallery.js` (one picture
   per effect, `SRC=` for before/after) and `tools/vfx-look/gear.js` (a fight with chosen gear powers on).
8. Wanted but not present in the repo: a list of every art credit beyond Settings > Credits. Check `MUSCR`/`CRT` in `engine/08-ranks-mark-adx-credits-savecode.js` when adding assets.

## 9. Tools and tests

In the repo: the build tools above and `tools/balance-sim/` (bot.js, sim.js; `CH=2 node tools/balance-sim/sim.js bossall 0 99 avg 4`, `... prot 0 99 avg 4`, set CHROME=path if Playwright has no browser). Other test tools live in the project files folder (`/mnt/project-files/tools/`, NOT in the repo). Copy them somewhere outside the repo first.

- `tools/balance-sim/` (`bot.js`, `sim.js`, `sim-brutal.js`, README). Headless Playwright bot that plays fights at 30 fps. Build first, then e.g. `node sim.js story 2,8,13,22 avg 3`, `node sim.js bossall 0 47 avg 3`. The bot is better than a human; aim for results a bit easier than the target feel. Details in its README.
- `tools/vfx-look/shots.js`: frame-by-frame pictures of a knack or skill in a fight, cropped around Ren, for checking effects. `node tools/build.js`, then `CHROME=/tmp/chromium NODE_PATH=$(npm root -g) CHN=60 NF=12 FR=3 CW=390 CHH=560 node tools/vfx-look/shots.js /tmp/out por kit:blade mote`. `SRC=<older en/index.html>` shoots an older build, `SEED=7` keeps the random numbers the same between runs (good for before/after), `REAL=1` lets the enemies die.
- `tools/playtest/static.js` is the **story checker**: loads `http://localhost:8765/en/` and checks every chapter and job for missing backgrounds, portraits, unknown speakers, unknown areas, and broken text ("undefined", "NaN", double spaces). **[checked]** I ran it on `main`: no missing backgrounds, portraits or speakers, no bad text, 100 chapters. It lists 8 enemy ids (deepeel, goldguard, taker, chainbound, lampless, weigher, siegemarine, hollowling) as "not in EN table". I confirmed these are real enemies from the 3D enemy bodies (`enemy-bodies.js`), so that is a harmless warning from an out-of-date check. **[unverified]** for the other five; only deepeel, goldguard and hollowling were grepped.
- `tools/playtest/play.js`: `node play.js por|lan startCh endCh` walks chapters in portrait (390x844) or landscape (844x390) and takes screenshots into `/tmp/pt/`. Use it for the visual playtest.
- Run these with Playwright (preinstalled in cloud sessions, `NODE_PATH=$(npm root -g)` may be needed).
- Cutscenes: see section 7, Cinematics, "For people and test bots" (tap `#cx` or press Space to skip; `?cx=off` turns them off).
- **Story so far recap** (`src/js/recap.js`, `src/css/recap.css`): shows after Continue on the title screen, and from the Notebook ("The story so far"). While it is up, `<html data-cx="recap">` is set; tap **Carry on** (`#rcGo`) or press Space / Enter / Escape. It is off with `?cx=off` or `measured.cxoff`, like cutscenes. Players can turn it off from the screen (`measured.recapOff`). **When you change or add chapters, update its words:** one line per act in `ACT`, one per chapter id in `CH`.
- **Dev mode and dialogue finder (Dec 16, 2026). Use these instead of playing through to find or test a scene.** Full guide: `tools/README.md`.
  - `node tools/lines.js find <words>` (or `chapter c49`, `flag <name>`, `who`, `tables`, `check`) lists every line with speaker, chapter, pc and the conditions that gate it (if / else / choice / needs / ask-about-move), plus the engine and world talk tables (battle barks, watcher asks, the home NPC mark questions, street events). No browser, no build needed. Each hit prints a jump like `ASC.dev.go('c12',21)`.
  - Open the game with `?dev=1` (`&cx=off` skips cutscenes, `&devhud=0` hides the readout) to get `ASC.dev`: `go(ch, pc|words|{battle:id})`, `newGame`, `set`/`unset` flags, `know`/`forget`, `askFlag(who,move)`, `mark(who,answer)`, `win`, `run({to})`, `find`, `state()`; a small readout top-left shows chapter, pc, speaker and flags. `ASC.dev.help()` lists all.
  - Dev mode is for helpers only: off without `?dev=1`, no UI or settings for players, and all storage is sandboxed (`dev:` keys) so a real save is never touched. Code: `src/js/dev-early.js` (sandbox) and `src/js/dev.js` (the API, and the line walker that lines.js shares). If `compile()` in engine/09 changes, update `LINES.walk` in dev.js; `node tools/lines.js check` tells you.
- Handy console API: `ASC.dbg` (P, B, SC, CHAP, JOBS, BOSS, CAST, startChapter, startJob, startPit, toHub, gainXP, save, spawn, win, kill, ...).

## 10. Rules of thumb for changes

- After any edit to `src/`, run `node tools/build.js` then `--check`.
- Test story edits with the story checker and a play-through of the changed chapters.
- Check UI with portrait and landscape screenshots.
- Adding a boss: add to the part's `bosses`, add its chase drop to `BSIG`, give it a body (section 8).
- Adding a chapter: story files are JSON; edit by load/dump.
- Keep text simple.

## 11. Current state of all work (Dec 15, 2026)

**Live on main:** 100 chapters at full length (Part 1 complete), level cap 100 with Renown, Loot 2.0 and 3.0 (uniques, sets, Mythicals, Unmeasured), hit feel, skill cinematic, NPC mark system, elite powers, boss intros and area music, 123 fighter bodies and 3D monster bosses, old sprites removed, simple English throughout.

**Paused now (Z said: pause everything except this handoff):**
1. **Brutal difficulty rework.** DONE and on `main` (Dec 15). Z's target: "brutal should be brutal", the bot wins only about 20%. All knobs live in `BRK` in `engine/13-brutal-helpers-update-win-lose.js`: `dm` (boss damage and health by tier), `cap` (no single hit takes more than 45% of Ren's health, so no one-shots), `pt` (escort damage), plus the tier 30-44 rest gap between boss moves. Bot results on Brutal, avg gear, 4 runs per boss: ch 1-12 19%, ch 13-38 20%, ch 39-61 17%, ch 62-79 22%, ch 80-100 15%; escorts about 20%. Rerun with `CH=2 node tools/balance-sim/sim.js bossall 0 99 avg 4` (or `prot` for escorts); `BRK='{"pt":1}'` overrides knobs for a test. Champion name tags no longer pile up (`affTag`).
2. **Five new cinematics**: DONE and live on main (Dec 15, 2026). See section 7, Cinematics.
3. **Full visual playtest** of all 100 chapters, hub, menus, loot and cinematics at phone sizes, with screenshots; fix overlapping text, broken icons, old sprites, stuck bars, repeated story prompts. Free for the other Claude.

**Part 2 (ch 101-200):** live, see section 16.

**Which can the other Claude take?** The playtest (3) is free. Brutal (1) and cinematics (2) are also paused and may be taken, but they both edit the engine (`src/js/engine/`), so **only one person works on engine features at a time**. Whoever starts something should say so (to Z), and the other must not start the same or an overlapping task. Do not start Part 2 writing without Z's go-ahead.

## 12. Known issues

- Late bosses (chapters 49+) were not fully battle-tested; the balance bot has only spot checks.
- `tools/cast-bodies/__pycache__/*.pyc` is committed by mistake. Harmless; remove it.
- `ps/` is stale and not maintained. Do not port to it.
- Story checker warns on 8 enemy ids that have 3D bodies (see section 9).
- Many old `claude/project-thread-*` branches remain on the remote. All except `bfsvgk` are merged into main **[checked]** with `git branch -r --no-merged`.
- Cloud-save behaviour off the original host is untested **[unverified]**.
- Depths/Bounties/Open Tally exist even though Z said "no endgame dungeons yet"; leave as is unless Z asks.

## 13. Hand-off checklist for the new Claude

1. Clone the repo, run `node tools/build.js --check` (should say it matches).
2. Copy `tools/` from the project files into a scratch folder; run the story checker.
3. Read sections 3, 11 before touching anything. Tell Z what you take.
4. Work in `src/`, build, check with phone screenshots, push to `main`, send Z the link.

## 14. Reference files (project files; not in the repo unless copied)

`notes/handoff.md` (short version), `notes/story-bible-act7.md`, `notes/part2-plan.md`, `notes/cinematics-plan.md`, `notes/fun-and-simple-text-plan.md`, `plans/loot-system-plan.md`, `tools/balance-sim/*`, `tools/playtest/*`. The repo copy of this guide is `HANDOFF.md` on main.

## 15. Academy opening (Dec 16)

- 14 new chapters live: `src/js/story/academy-a.js` (ka2-ka8, ord 1.2-1.8, after c1) and `academy-b.js` (kb9-kb15, ord 6.1-6.7, after c6). Shown numbers come from `chLbl`; old chapter thresholds must use `E.LGC(i)` (count of old `c` chapters before index i), Part Two start is `E.P2I`.
- Save migration `migCh` (chv:2): old ch 1-5 restart at ka2; ch 6+ go to the same old chapter, flag `ka_new` shows "New" on the academy chapters in the chapter list.
- New boss bodies (ka_scrape, ka_coalwife, kb_*) in `tools/boss3d/bodies.js`; fighter bodies ka_thorne, ka_haddow in `tools/cast-bodies/outfits.json`. Faces of ka_* people use the drawn look (no portraits yet).
- Brutal: all six new bosses tuned to about 3/16 bot wins, biggest hit 0.45. Drops in `loot.js` BSIG.
- Balance bot `mkP` now uses LGC/P2I, so it gives the right level/tier/shop for any chapter index.
- Part 2 writers must use LGC/P2I too; see measured-part2/split/paused-state.md (Dec 16 ~12:55Z) for Part 2 lines that now clash.

## 16. Part Two "Balance Owing" (Dec 16)

No plot here on purpose (Z: no spoilers). Writers' story bible: project file `measured-part2/SPOILERS-part2-bible.md`; notes `measured-part2/split/`.
- Files: `src/js/story/a16.js` ... `a27.js` (acts XVII-XXVIII, chapters c101-c200, `act` 17-28). a16.js defines the Part Two cast. Recap lines for every act and chapter are in `recap.js`.
- Engine: `engine/17b-part2.js` (fight styles, Story Gifts, Part Two gating), `17c-part2-areas.js` and `17d-part2-areas-b.js` (battle tables for the new places). Art: `art-p2.js`, `art-p2b.js`. New 3D bodies in `tools/boss3d/bodies.js`; portraits `assets/img/portraits/p2_*.webp` (MakeHuman CC0 base + paint-over).
- Fight styles are set per battle with `style` (keys in the 17b header). `rally` lets only ONE friend join (Z: "Cap it at one").
- Story Gifts lock once chosen (Z's rule). The engine ignores a second gift from the same pair; choice notes end "This choice is permanent."
- Only Part Two enemy types in Part Two fights (pruner, keeper, ledgerling, rooteel, frostthing, unlit, rootspawn, whitemarine, petalguard).
- Chapter indexes: Part Two starts at `E.P2I` (the academy opening moved it). Playtest/balance tools take 0-based indexes, so c101 is P2I (114 now), c200 is P2I+99.
- Brutal: Part Two bosses tuned per boss (`hp`/`dmg` in each story file's `bosses`): bot wins about 21% overall (28/136), biggest hit 45% (`BRK.cap`). Part Two escorts on Brutal use `BRK.p2` (escort damage x), `BRK.p2c` (per-hit cap x) and `BRK.p2t` (share of foes that go for the escort); bot wins about 42% (was 82%). More damage stops helping past this; getting escorts to 20% needs wave changes per fight.
- Checks used: `tools/playtest/play.js` por + lan over every Part Two chapter; reuse check against Part One (8-word runs); words 1,350-1,700 per chapter.
- Part Three: school life is meant to be a big strand (Z, Dec 16). Part Two ends with Ren's school place open.


## 17. Puzzles, place searches and quiet work (Dec 21)

> The gathering run is gone from Quiet work (section 27): three jobs again.

Z asked for things to do that are not fights ("where's the puzzles"). All in `src/js/puzzles.js` + `src/css/puzzles.css`; icons in `src/js/pz-icons.js` (`ASC.PZI`, game-icons.net, CC BY 3.0, downloaded from github.com/game-icons/icons; no drawn sprites). No story text was changed.
- **One puzzle per chapter**, just before the chapter's first fight (hook `hk('pzPre')` in `engine/09` run(), case `battle`). Every odd chapter index also gets a **place search** right after that first fight is won (`hk('pzPost')` in `engine/10` sceneBattle). Shown the first time (and on replays); the reward is paid once per chapter (`P.pz.d`, `P.pz.s`).
- **Six kinds**, all using Ren's mote or the "measured" theme: `lamps` (lights-out), `memory` (stones light in order), `scale` (weigh it level; from mid game weights can go on either pan), `lock` (wheel lock, later wheels joined by gears), `drain` (turn pipes, valve to drain), `mirror` (bounce the mote into a crystal). Chapters 1-14 teach each kind (`OPEN`), then the kind follows the place (`SETS`: the background at the fight picks water/dark/street/vault/weigh) without repeating the last two. Size grows with the chapter and Ren's growth tier (`lvlFor`).
- Every puzzle has **Hint** (rings the next good move; costs the clean bonus), **Reset**, **Skip** (tap twice; no reward). Each puzzle is generated from a seed by scrambling a solved board, so it is always solvable and the hint/auto-solve knows a real answer.
- **Quiet work** (hub button after Job board): three calm jobs a day (fishing plus two puzzles), paid in coin, Tide pearls and Seam dust (`P.pz.q`).
- **Rewards**: coin (about a third of a chapter's coin), Tide pearls, Seam dust, potions, plain caches. See `payFor`, `qPay` and the search rewards in `HK.pzPost`.
- **Bots**: `<html data-pz="kind">` while one is open; `ASC.pz.solve(true)` solves it with its own moves (fast), `ASC.pz.carry()` closes the reward card, `ASC.pz.skip()` skips. `tools/playtest/play.js` does this. `?pz=off` or `localStorage['measured.pzoff']='1'` turns story puzzles off. `ASC.pz.open(kind,{lvl,seed})` opens any kind from the console.

## 18. Story rewrite (Dec 21)

All 214 chapters (Part One with the academy opening, and Part Two) were rewritten from a new plan because Z found the story circling and clichéd. No plot here (Z: no spoilers). Writers' material, all in project files under `measured-rewrite/` (names start with SPOILERS): the plan (`SPOILERS-bible-00-rules.md` rules, `-01-world.md` canon and cast, `-10/-11/-12` Part One acts, `-20` Part Two), `CONTINUITY.md` (facts every later chapter must keep), `flags/` (every story flag, where set and read), `new/<id>.json` (the chapters as written) and `tools/` (`check.js` checks a chapter against the old mechanics, `merge.js` writes `new/` into `src/js/story/`, `oldch.js`, `dead.js`).
- Same chapter ids, acts, level gates, battles, gains, growth and gift steps. Battle changes: c101b1 and c164b1 protect other people, c192b1 is a survive fight, c165b1 is new; bosses a9_yourweight, a14_took and a24_page are no longer used (they were fights against copies of Ren).
- Engine: the Hall re-reading at the hub is off (`rmOpen` returns false; Z finds the rank re-measure trope cliché); Pia stops asking/barking after c108; `gifts.js` GONE lists who leaves the story and when.
- The recap (`recap.js`), side jobs, Journal and extra scenes were updated to match. Rules for future story work: see `SPOILERS-bible-00-rules.md` (every chapter changes the situation, each reveal once, Ren drives, duos not crews, deaths brutal and final, never re-rank Ren).

## 19. Screens: the "Gilt Ledger" look (Dec 21)

Z found the Satchel and home screens ugly, so the main screens were redesigned. Style notes and references (Diablo IV, Path of Exile 2, Solo Leveling: Arise, Star Rail) are in project file `measured-revamp/ui-style.md`; follow them for new screens.
- `src/css/ui-gilt.css` (loaded last, wins over main.css) and `src/js/ui-gilt.js` (`ASC.ui.gem(col)`, `ASC.ui.port()`; sets `--ren-port` for the battle medal and CSS variables `--ui-frame`, `--ui-gem`, `--ui-swirl`, `--gi-*` icons). Art in `src/assets/img/ui/`: JellyCat "Ruby & Gold UI Pack" (CC0), toned to old gold; icons from game-icons.net (CC BY 3.0). Credits: Settings > Credits, first card. Nothing is drawn.
- Home: tiles are ordered with CSS `order` in ui-gilt.css; Settings is the gear on the papers card (`#mSet` is still inside `.menu`, positioned absolutely, because world.js inserts buttons before it). Room is kept for two more tiles (4 wide upright, 7 wide sideways).
- Satchel (`bagHtml` in engine/03): paperdoll (`.dollw`, Ren's portrait, gear power = sum of worn `L.power`), top stats + "All stats" fold, jump bar (`data-jp`), item tiles (`data-it`, state `bagIt`); a tapped tile shows its full card (same buttons as before) with "Worn now" beside it (`#bagPick`). All the old `data-*` buttons and handlers are unchanged.
- Round summary (`showResult` in engine/13): three stat tiles (`.rst/.rt`) and reward chips (`.rrw/.rc`); lines that 17b/17g append to `#rRows` still show as label/value rows. `#res.lost` turns the title red.
- Loot name tags in fights (engine/14): dark plate with rarity edge and rarity-coloured name. The old code never set the text colour, so tags came out black or red and flickered.
- Pass 2 (Dec 21, Z: "Redo the rest now"): story dialogue box (name plaque with gem, tap hint), choices, chapter title cards (swirls), title screen, puzzles and quiet work panels (`.pqc`, reward card `.pqwc`), story recap card, skip/tap chips. Puzzle board tiles draw the same gold frame on canvas through `ASC.ui.frame(g,x,y,w,h,border)` (`tileBg` in puzzles.js). Every sheet (Market, Notebook, Journal, Crew, Lantern Row, Forge, Codex, Settings, Credits, Depths, Bounties, Ubers, Pit, Job board, Quiet work, Gifts) uses the gilt panel, header and section style from pass 1.

## 20. Materials, ores and drops (revamp job 2, Dec 21)

> Keepsakes are gone and every ore now has a Depths floor (section 27).

The first build job of the revamp (plan: project file `measured-revamp/plan.md`, "Crafting and materials" and "Build order"). No story in here.
- **`src/js/materials.js`** (`ASC.mats`): every material in one table `M`. 57 gathered materials (6 per early place, 6 per later place, plus thread and lamp oil), the 21-ore ladder (`ORES`, with pick tier, what opens it, what it makes), 15 bars for the smelter (`BARS`, ore counts, coal, real minutes), 9 lord trophies (`LORDS`) plus the Lord's heart, Unkept light (id `ul`), and boss keepsakes (id `k:<bossId>`, built on the fly from `BOSS`). Grades 0 Common to 5 Mythical (gear colours), 6 Unkept (cyan). Uncommon and up carry one trait, which is a normal gear bonus key from `loot.js` `AFF` (so crafting can add it as a bonus line); its size is `AFF[key].v x TRV[grade]` (`trait(id)`). Each kind has one job (`KINDS[k].job`), as the plan's cleanup section says.
- **Names.** The plan's "boss trophy" is called a **keepsake** here, because bosses already drop a gear item named "Trophy: <boss>". Only bosses with a chase item in `BSIG` drop one (first kill always, then half the time). `keepFor(itemKey)` lists the bosses whose keepsake can Study an item. The four later places and their lords have working names (`PLACES.iron/salt/ice/hush`, `LORDS.slag/saltmaw/rime/heron`); the outing jobs may rename them.
- **Places.** `PLACES` has the 9 places, a regex that maps a battle's `area` to a place, and a default opening chapter (`o`) until the story or outing job sets `P.out.open[place]=1`. `placeOpen`, `placeSeen` (the Field guide hides a later place's name until something from it is found), `open(oreId)` and `openText` read `P.out.lords[lordId]` (beaten lords), `P.ws.pick` (best pick tier) and `P.ws.kiln`: **the outing and crafting jobs should set those fields.**
- **Drops from every fight**, with no engine change: materials.js chains onto the `battle`, `kill` and `end` hooks after world.js (`HK` holds one function per name, so it wraps the old one). A kill rolls materials of the fight's place (normal 10%, at most 8 per fight; elite 60% for 1-2; boss 2-3 plus 25% the place's rare and the keepsake). The Canal Tide doubles the rare chance. City fights (no place) use the latest early place that is open and drop only beast parts and curios. Fish, rarer ores, trophies and Unkept light never drop from fights. A floating tag shows each drop; the round summary gets a Materials line (`.mtres`) and "New in your Field guide". Like loot, they are kept win or lose.
- **For later jobs:** `add(id,n)`, `take(id,n)`, `count`, `has`, `found`, `lordDrop(lordId,{elder,hard})` (a lord's drop as `[id,n]` pairs; commit with `add`), `icon(name)`/`icOf(id)` (mask image URLs), `card(id)` (the detail card HTML).
- **Satchel:** the Materials section (`#bs_mat`, already in the jump bar) now starts with `ASC.mats.bagHtml()` (tiles by kind, tap for the card with trait, use, where found, Sell 1), then the old monster parts for Temper (unchanged, button renamed "Sell all monster parts"). Hooked in `bagHtml`/`openBag` (engine/03), two short lines.
- **Journal > Field guide:** world.js now reads extra Journal pages from `ASC.jx` (`{id, n, html(), bind(el, reopen)}`) and `ASC.world.openJournal(tab)` opens a page. The Field guide has Places (each place's materials and lord trophy, ??? until found), Ores (the ladder, pick and what opens it) and Keepsakes. Job 8 can add the Fish book and Recipe book the same way.
- **Credits:** engine/08 now also lists `ASC.credits` (`{t, d, s}`), so later jobs add their credits from their own files. Icons: game-icons.net (CC BY 3.0) path data from the Iconify copy (npm `@iconify-json/game-icons`), written into materials.js by `node tools/mat-icons.js <package/icons.json>` (game-icons.net itself is blocked from the cloud computer). Nothing is drawn.
- **Saves** (`fresh` and `cleanSave`, engine/01): new fields `P.ms` (counts) and `P.msf` (first finds) are cleaned like `P.mat`; `P.ws` (workshop), `P.out` (outings), `P.home` (home extras) and `P.kp` (keep-once boosts) are made plain objects for their jobs. A job can add its own checks with `ASC.saveClean.push(p=>{...})` in its own file; they run at the end of `cleanSave`. Z's chapter 42 save (project file `measured-balance/z-save.json`) loads with them all empty, and reloads keep materials.
- **Empty files for later jobs** are already in `src/index.html` (so no job needs to touch it again): `js/crafting.js`, `js/outings.js`, `js/outings-places.js`, `js/outings-places-2.js`, `js/kiln.js`, `js/home.js` (after materials.js, after world.js and gifts.js), and `css/materials.css`, `css/crafting.css`, `css/outings.css` (before ui-gilt.css, which stays last).
- **Bot check:** `node tools/balance-sim/sim.js mats 0,20,45 avg` plays each fight of those chapters and lists the materials dropped (new `SIM.mats` in bot.js). No fight numbers changed, so Brutal is untouched.
- **Context Mode** (the plan asked job 2 to try it): it is a Claude Code plugin (hooks plus an MCP server) that has to be installed before a session starts, and it needs Node 24.15+ (the cloud computer has Node 22), so a helper can't switch it on mid-run. Later jobs: skip it; keep long build and bot logs in files and read only their last lines or a grep. RTK was not tried (the install check was refused in this session).

## 21. Look pass, revamp job 3 (Dec 21)

The rest of the screens now use the Gilt Ledger style (`measured-revamp/ui-style.md`). Markup changes only; every `data-*` button and handler is the same as before.
- Shared pieces in `src/js/ui-gilt.js`: `ASC.ui.gi(name,cls)` (framed 44 px icon box), `ASC.ui.chip(name,text)` (reward chip), `ASC.ui.ico(name)`. Names come from `ASC.PZI` (pz-icons.js) or five extra game-icons (CC BY 3.0, from github.com/game-icons/icons): `work` anvil, `out` treasure map, `bag` powder bag, `book` open book, `house`. Each is also a CSS variable `--gi-<name>`.
- Framed cards (`.card.gc`): icon, text, reward chips (`.rch`), one action. Used by Job board and chapter list (engine/02), Quiet work (puzzles.js, icons per kind in `QI`), Crew and Lantern Row (world.js). Lantern Row spots show a progress bar (`.gbar`); the next spot fills as chapters go by.
- Market (`shopHtml`/`stallHtml` in engine/02): tiles (`.mkg` grid of `.mk`) with the price on a gold plate (`.mkp`); supplies and caches are wide tiles (`.mkg2`). Base gear owned shows an "Owned" stamp.
- Cache opening: rarity tiles in a grid, CSS only (`.cache`, `.cflip`).
- Title screen: small papers card for the saved game (`tPapers` in engine/02, `#tPap`); bottom-left corner when sideways.
- Sideways, sheets made of `.card.gc` lists show two columns (`#shB:has(>.card.gc)`).
- Tap targets: sheet close button and the home gear are 44 px.
- Home: tiles 13 and 14 are ready. Give the Workshop button `id="mWork"` and the Out of the city button `id="mOut"`, `class="btn"`, inside `#hub .menu`; ui-gilt.css already sets their icon and order. Upright 4 wide (a 4th row), sideways 7 wide (two full rows).
- Checks: `tools/playtest/menus.js` por/lan (no OFF lines, no errors), `tools/playtest/puzzles.js` (40 puzzles, Quiet work paid once).


## 22. Crafting: the Workshop (revamp job 4, Dec 22)

> Partly out of date: the Workshop has two stations now, with no Binding, Study, oils or smelting timers. Read section 27 first.

Built from the revamp plan (project file `measured-revamp/plan.md`, "Crafting and materials" and "Cleanup pass"). No story in here.
- **`src/js/crafting.js`** (`ASC.craft`) and **`src/css/crafting.css`**. Home tile `#mWork` "Workshop" (tile 13, added from the `hub` hook like Quiet work; a dot counts finished smelter batches). One sheet with 5 station tabs (Bench, Forge, Kitchen, Jeweller, Kiln), a sub bar per station, a Recipe book button (also a Journal page through `ASC.jx`). Gilt style; sideways it is two columns (stations and sub bar on the left, sticky).
- **Forge, "Your gear":** the old per-item Forge (reroll a bonus, aspects, Polish, stones, canal water, salvage) is unchanged. Its code stays in `engine/03` because it uses engine locals; `openForge` was split into `forgeBind(b,it,u,re,back)` and the sheet now opens inside the Workshop. `ASC.forge = {html, bind, sync, dirty, lines}`; `openForge(u)` (the Satchel's Forge button) calls `ASC.craft.forge(u)`. Salvage also runs every function in `ASC.onSalvage` (Study uses it; the Kiln job can add Unkept light there). Temper stays on the Satchel card.
- **Smelter:** bars from `ASC.mats.BARS` plus Heartsteel; ore + coal per bar; real-time batches in `P.ws.sm` (`{b,n,end}`), time = bar minutes x (1 + 0.2 per extra bar). Slots: 1, 2 at Forge level 2, 3 at level 4. Bar grade needs Forge level `SMG` (Common/Uncommon 1, Rare 2, Epic 3, Legendary and Mythical 4).
- **Craft a piece:** 21 bases (`CB`, 3 per slot, each with a fixed base bonus shown as the item's `◇ base` line: `it.cr`, `it.lb=2+index`, `it.im`). 3 material slots take bars, wood, beast parts or lord trophies (2 of a Common/Uncommon, 1 of Rare+). Rarity = average grade rounded down, capped by Forge level (`RCAP`: 1 Rare, 2-3 Epic, 4 Legendary, 5 Mythical but only with Heartsteel in a slot). Lines = rarity+1 (max 5), so one fewer than a drop and an upgrade stone always fits. Each material trait (a bar uses its ore's) becomes a line at T1-T3 (`GMAP`), never T4 and never ★ greater; the rest are random slot bonuses. Item level = the drop level (`gl()`, same as `gearLv`). The preview shows rarity, main stat, every range and the room left before you pay.
- **Binding:** uniques (`q`, `ku`, `st`) have 0-3 bind slots: `it.bs` if set, else from the item id (`bindSlots`, so old saves get them too). Feed in an unlocked, unworn Rare+ plain piece of the same slot; picked lines (no duplicates, max 7 lines) are copied over, `it.bd` counts them, the other piece is used up.
- **Study:** salvaging a unique, set piece, relic or Unmeasured item at the Forge adds 25% to `P.ws.study[chaseKey]`. At 100% the Study tab crafts it with `loot.makeItem(..., key)` for its boss keepsake (`k:<bossId>`, from `BSIG`) + coin + dust; relics also need Heartsteel; items no boss carries take a Bristleback tusk. The bar stays full (it's a pattern). Unmeasured bars say "craft it at the Kiln" (job 6).
- **Bench:** picks 1-6 (`P.ws.pick`, which materials.js reads), hatchet/rod/lantern 1-4 (`P.ws.tools`), pouches 1-3 (`P.ws.pouch`, +5 trip space each), 8 home upgrades (`P.ws.home`: bed +2% max health, lamp +3% XP, rug +0.3 health/s go into the gear total; shelf, table (-5% Workshop fees), stove (+1 meal fight), barrel, maps are flags for the outing and home jobs), lures for each lord whose trophy you've found (`P.ws.bag.lure_<lord>`).
- **Kitchen:** 10 meals (cooked into `P.ws.bag`, eaten from Pantry: `P.ws.meal={id,n}`, 3 fights, 4 with the stove; `dr` names the drain it slows on trips; `ASC.craft.meal()`), herb/strong tonic and Naswar (add to `P.pot`/`P.nas` up to the caps), 5 oils (`P.ws.oil`, next fight), 3 bombs (trips only). Meals and oils are plain stat buffs for now (fire +10% damage, frost close damage, silver elites and bosses, storm knack, shade crit damage); job 6/9 can turn oils into real effects. The `end` hook runs them down.
- **Jeweller:** 12 inlays cut from curios and gems (the stone's own trait), set one per ring or amulet (`it.inl=[materialId]`), smash out to remove (stone breaks). Value = trait key's step x grade size x the item's level scaling.
- **Buffs go through `ASC.loot.bonus`** (wrapped in crafting.js): meal, oil, home upgrades and worn inlays are added, then the same caps as loot.js are applied again (armor 45 etc.). `loot.name` (crafted names), `loot.affLines` (an "◈ Inlay" line, locked) and `loot.kuText` ("⚒ Crafted") are wrapped too. Nothing in loot.js changed.
- **Level ups** (`UPG`): Bench 4, Forge 5, Kitchen 3, Jeweller 3, each needs bars/materials + a fee. Stations open at once except the Jeweller (when the tide pools open, `ASC.mats.placeOpen('tide')`) and the Kiln (`P.ws.kiln`, job 6). The story can open any early with `P.ws.open[station]=1`; blueprints: `ASC.craft.learn(recipeId)` (only the ghost carp meal needs one so far).
- **Cost rule:** every coin fee is a share of `CP()` = what one chapter pays now (`280 x gearLevel^1.3`; about 8,700 at Z's chapter 42 save). Shares are in the recipes (`sh`) and in `fee()` calls; job 9 can tune `CP_A`, `CP_B`.
- **Kiln tab:** shows `ASC.kiln.tab()` (HTML string) if job 6 defines it, else a locked note. Job 6: add its sub bar and binds inside that function's HTML, or ask to add a `kilnBind` hook.
- **For other jobs:** `ASC.craft = {open(tab,{sub,gear}), forge(u), learn(id), bag(id), use(id), meal(), REC, RX, CB, STN, INL, fee, CP, gl, known, stOpen, inlVal, bindSlots, craftPlan, makeBase, ckey, smCollect}`. Outings read `P.ws.pick`, `P.ws.tools`, `P.ws.pouch`, `P.ws.home.shelf/maps`, and use bombs, lures and packed meals with `ASC.craft.use(id)`.
- **Saves:** `ASC.saveClean` checks `P.ws` and the crafted fields on gear (`cr`, `inl`, `bs`, `bd`). Z's chapter 42 save loads with an empty Workshop.
- **Icons:** game-icons.net (CC BY 3.0), Iconify copy; `node tools/craft-icons.js <icons.json>` writes the ones materials.js doesn't already have into crafting.js. Credit card in Settings > Credits ("Workshop and Recipe book"). Nothing drawn.
- **Checks:** `node tools/playtest/workshop.js por|lan [out]` (serve on :8765): loads Z's save, runs every old Forge action from the Workshop, then smelting, crafting, Binding, Study, Bench, Kitchen, Jeweller, a level up, a reload, and screenshots every tab. Balance: `CH=2 node tools/balance-sim/sim.js bossall <from> <to> avgc 4` is `avg` gear plus every Workshop extra at once (home upgrades, a meal, an oil, three inlays).
- **Brutal check (Dec 22, CH=2 bossall, 4 runs per boss):** chapters 8-60: `avg` 18% bot wins, `avgc` (every Workshop extra at once) 24%; chapters 90-150: 25% and 30%. No hit over 45% of health in any run. The first numbers were much higher (35% and 38%), so meals and oils were halved, inlays set to 0.6 of a material trait (`INLF`), the bed to +2% and the rug to +0.3. One at a time (chapters 8-60, before the cut): home 26%, meal 26%, inlays 23%, oil 22%. Job 9 should fold `avgc` into its mixed kit when it tunes BRK.

## 23. Home extras (revamp job 8, Dec 22)

> Partly out of date: planters, Requests, building projects and the gathering job are gone. Read section 27 first.

Built from the revamp plan (project file `measured-revamp/plan.md`, "More content around the hub" and "Planter boxes"). No story in here.
- **`src/js/home.js`** (`ASC.home`) and **`src/css/home.css`**. Lantern Row is now one sheet with 5 tabs: Street (the old spots and daily gifts, now `ASC.world.street.{html,bind}` in world.js, plus 5 shopfronts), Planters, Requests, Trader, Build. Each tab has a painted banner (`E.art.bg`). The home button's dot also counts ripe boxes and requests you can deliver (`#hmDot`).
- **Opening:** planters and building projects with the tide pools (`placeOpen('tide')`, after c1); Requests, shopfronts and the boat trader with the cliffs (`placeOpen('cliff')`, after c30, shown to Z as chapter 44).
- **Planters:** 6 boxes, 10 seeds (`SEEDS`; each grows a herb, reed or thread that already exists), real-time (`P.home.beds[i] = {s,t,end,rain,roll}`), 2 to 8 hours, 10% faster with the Rain barrel (job 4) and the gutters project. A rare Glimmer bloom (double yield, a little coin) is likelier on rain days, in the Canal Tide and with the gutters. 65% of harvests give the seed back. Starter seeds once.
- **Requests:** 3 a day (4 with the Requests board) from people at home (gifts.js `homeList`/`crewList`, so nobody who has left asks): a meal or oil you know, a tonic, bars, or common finds. Paid in coin (a share of `ASC.craft.CP()`), 2 materials and sometimes a seed.
- **Boat trader:** 3 offers a day (4 with the footbridge): a blueprint, a rare material, a seed. Coin only. Its 3 blueprints are new Kitchen meals (`BPS`: coin, XP, luck only), plus Ghost carp once the reeds are open.
- **Shopfronts:** Odile (sell spare materials), Bran (6 common for 4 coal), Teo (swap ore), Hanne (seeds), Corin (thread and lamp oil). Each opens when its lord is beaten (`P.out.lords`) or at logical chapter 30/32/36/40/48.
- **Building projects:** 6, funded bit by bit with materials. Perks: trader +1, +5% XP (street lamps), faster planters, +1 request, +15% request coin, double fish.
- **Fish book** (Journal tab, `ASC.jx`): 40 species (4 per place plus 4 canal ones), weights, rare Glimmer ones. A catch adds that place's fish material (canal counts as Canal eel).
- **Quiet work** has a 4th job, the gathering run (`K.gather` in puzzles.js): five timed strikes for herbs, wood or ore from open places, sometimes a seed. Fishing there now names the species and fills the Fish book.
- **For the outing jobs:** `ASC.home.seedsFor(place)`, `addSeed(id,n)`, `catchFish(place)` (records it and adds the fish; don't also add the material), `rain(ms)` (the game's one rain calendar, about 3 days in 10) and `has(projectId)`.
- **Balance (job 9):** nothing here adds fight power. Economy to check: Requests pay about 500 to 1,200 coin each at Z's level; street lamps add 5% XP.
- **Art:** crops from josehzz "Farming crops 16x16" (CC0), fish, rocks and soil from Kenney "Fish Pack 2.0" (CC0), in `src/assets/img/home/`; icons from game-icons.net via `node tools/home-icons.js <icons.json>`. Credits card "Planters, Fish book and Lantern Row". Nothing drawn.
- **Checks:** `node tools/playtest/home.js por|lan [out]` (Z's save: every tab, planting, closing the game and coming back 9 hours later, harvest, requests, trader, projects, shops, gathering, fishing, Fish book, reload). `puzzles.js` now runs the gather kind and all 4 quiet jobs.

## 24. Timed bouts that end early, and a second story outcome (Dec 22)

- **Stall fix:** a `survive` fight that has a boss and no `waves` now ends when the boss goes down (finisher included), not when the clock runs out (`kill`, `engine/11`). Only `ka7b1` is like that today.
- **Outcome flag:** after a won timed fight with a boss, `P.flags['downed_<battle id>']` is set if the boss went down and cleared if the player only lasted the clock (`showResult` passes it to `sceneBattle`, `engine/10`). Scripts read it with `{"if":"downed_ka7b1",...}`. The recap has a matching line (`CH.ka7w`).
- **Old checkpoints:** a save stopped inside `ka7` after that fight, from before this change, goes back to the fight once (`P.flags.ka7v2`, `startChapter2`). Adding or removing script steps shifts every later checkpoint in that chapter, so do the same kind of thing if you edit a chapter that players may be in the middle of.
- Story lines were changed in `ka7`, `ka8`, `kb13` and `kb14`. Details (spoilers) are in the project file `measured-revamp/ch7-SPOILERS-note.md`.


## 25. Outings: Out of the city (revamp job 5, Dec 22)

Built from the revamp plan (project file `measured-revamp/plan.md`, "Going out"). No story in here.
- **Files:** `src/js/outings.js` (`ASC.out`, all the logic, HUD, sheet, bot API), `src/js/outings-places.js` (`ASC.outPl`: art block, foes, lords, places, blueprints), `src/css/outings.css`. Home tile `#mOut` "Out of the city" (added from the `hub` hook; ui-gilt sets its icon).
- **Engine hooks (small):** `engine/01` `AW,AH` are `let`; `engine/11` `startBattle` takes `q.out={w,h}` for a big arena (no decor, no waves), lords drop no gear and don't end the fight (`B.out`), `ASC.outApi` (spawn, spawnBoss, camK, brutal, W, H); `engine/13` no wave/mission text and no threat (ADX) change on an outing; `engine/14` draw hooks `outGround`, `outLights`, `outEnts`, `outTop`, `outScreen` and `q.dark`.
- **A trip:** the place is a seeded layout (`layout(pid)`: trail, water, 3 bands Edge/Deep/Heart, 3 rest lamps, map stone, 2 hidden spots, the lord's den). Gather by holding (let go in the gold part of the ring for +1), packs of foes wake when you come near, the drain meter (cold, bad air, sea chill) empties over time and then hurts. Lamps bank what you carry and can be a start point next time. Going down or leaving early drops half of what was gathered since the last lamp. Results land on the normal results screen (`HK.end`).
- **Lords:** Bristleback (Greywood), The Clog (Culverts), Old Pincer (Tide pools). Stats copy 0.9x the last story boss reached (`lordStats`), so Brutal tuning carries over; a lure from the Bench calls the Elder form (x1.5 health, x1.25 damage, more trophies). They die on screen with the boss finisher, stay dead for the day (`P.out.lords`, `P.out.den`), and a new one moves in the next day. Trophies come from `ASC.mats.lordDrop`.
- **Workshop (job 4):** tools from `P.ws.pick` and `P.ws.tools` (faster gathering, rod makes fishing easier, a lantern shows Unkept nodes), pouch space 12 + 5 per `P.ws.pouch` + 5 for the tool shelf, the Map wall shows the trail and lamps at the start, meals packed from `P.ws.bag` (a meal whose `dr` fits the place slows the drain 60%, `any` 50%, others 15%; the packed lunch is free once a day), lures `lure_<lord>`, bombs (`bm_*`: crack every ore vein in reach, any pick, a third of the ore breaks; button and key B). All taken with `ASC.craft.use(id)`.
- **Home extras (job 8):** rain comes from `ASC.home.rain()`; the fish on the line comes from that place (`ASC.home.pickFish(place)` swapped into the fishing puzzle) and is recorded with `recordFish` (Fish book, kept at once, not at risk); herbs sometimes give a seed for that place (`seedsFor`, `addSeed`). Shopfronts read `P.out.lords`.
- **Deep-touched spots (job 6):** one cyan seal node in each Heart shows on about 1 trip in 12 once `ASC.mats.open('o_unkept')` is true (`start(pid,{touched:1})` forces it); a lantern gathers 1 `ul` into the trip pouch.
- **Save (`P.out`):** open, lords, den, lamps, start, map (walked cells), sk (map stone read), hid, bp (blueprints found; a BP entry with `rec` calls `ASC.craft.learn`), pat (Unkept patterns, job 6 reads), lunch, trips, fish. `saveClean` fixes bad fields; old saves with no `P.out` load.
- **Art (all downloaded, nothing drawn):** `tools/outing-art/` (README lists every source and licence): ground textures (CC0), props from Flare and OpenGameArt sets, foe and lord bodies baked like `tools/cast-bodies`, game-icons. `python3 tools/outing-art/build.py` (with the source folders it names) writes `src/assets/img/outings/*` and `src/assets/cast/o_*.webp` and the art block in outings-places.js. Credits in Settings > Credits (4 cards).
- **For job 7 (next places):** push into `ASC.outPl.PLACES` and `ORDER` from a new `outings-places-2.js` (same fields as the first three; `noise:{decay,add,ore,foe,n,txt}` turns on the noise meter), foes into `FOES`, lords into `LORDB`; map node positions are `POS` in outings.js (cliff and marsh already placed). Places open with `ASC.mats.placeOpen(pid)`.
- **Bots:** `ASC.out` = {open, start(pid,{meal,lamp,lure}), trip, layout, mealInfo, leave, go(x,y), near, act, gatherNow(clean), nodes, lord, dbg}. `node tools/playtest/outings.js por|lan grey|culv|tide [out] [lose]` walks a place (lamps, every node, hidden rooms, the lord, home or a loss), `node tools/playtest/outings-workshop.js por|lan` checks the Workshop hookup.
- **Known limits:** Brutal tuning of lords and foe packs is left to job 9 (Z's chapter 42 gear stun-locks the lords, same as story bosses). Fishing uses the Quiet work fishing puzzle.

## 26. The Unkept Kiln (revamp job 6, Dec 22)

> The Kiln is now the Forge's Unmeasured tab, its levels come from the Forge level, and trophies come only from the three lords that exist. Read section 27.

Built from the revamp plan (project file `measured-revamp/plan.md`, "Unmeasured crafting at the Unkept Kiln"). No story in here.
- **`src/js/kiln.js`** (`ASC.kiln`), styles at the end of `css/crafting.css`. It fills the Workshop's Kiln tab (`ASC.craft.STN.kiln.sub`: Craft, Wild Core, Fire again, Masterwork, Level up; `crafting.js` bind() now calls `ASC.kiln.bind`).
- **Opens** once chapter `c28` is finished (the story plan puts its Kiln scene there; no story flag needed), or with `P.ws.open.kiln=1`. Sets `P.ws.kiln`, which also unlocks the Unkept vein and outings' cyan seal nodes.
- **Items:** `loot.js` `UM` has 14. The 7 new ones carry `co:1`: they never drop and are not in the test coffer (`UMK` stays the 7 droppable, `UMKC` the craft-only). Keys root, thorn, mist, night, culvert, rime, echo.
- **Cost:** 5 Unkept light (8 for craft-only), a Legendary or better unworn, unlocked piece of the same slot (used up), 3 trophies of the item's lord (`ASC.kiln.LORD`), coin (`fee(4)` / `fee(4.6)`), plus a Wild Core for craft-only. Dropped kinds are known once found (`P.found.u_<k>`) or Studied to 100%; craft-only once that lord is beaten (`P.out.lords`) or the place's hidden Unkept pattern is opened (`P.out.pat[place]`).
- **Levels** (`P.ws.lv.kiln`): 1 the 7 dropped kinds, 2 Wild Core and craft-only, 3 Masterwork. **Wild Core** = the rare find of each of the 5 early places (`ASC.mats.M.wild_core`). **Fire again:** 2 light rerolls the numbers of any Unmeasured item. **Masterwork** (kiln-made only, `it.kc` then `it.mw`): Heartsteel + Wild Core + 5 light; `loot.bonus().um[k]` becomes 1.2 and every power scales by it.
- **Unkept light:** salvaging an Unmeasured item +3, first Brutal win over each story boss with a chase item +1 (`P.ws.ulb`), weekly Open Tally +1 (`engine/10`), a lord on the hardest level about 1 in 10 (`mats.lordDrop` wrapped), outings' cyan seals.
- **Powers** are in `engine/06` (`umTickCraft`, `umUnder` ground layer called from `engine/14`, `umDrawCraft`, `umMote`, `umSpd`). Hooks: `spells.js` `api.mote` and `inst.echoId(id,mul)`; `engine/11` `tele()` lengthens warnings for Night Shift; `engine/13` roots slow (`e.rt`) and water speed.
- **Art (downloaded):** `src/assets/img/kiln/`: item paintings from "Painterly Spell Icons" by J. W. Bjerk (CC-BY 3.0), bramble and thorn from a sprite by Julien Jorge (CC-BY-SA 3.0), opengameart.org. Other effects reuse the shared `wfx` library. Credits card "Unkept Kiln".
- **Checks:** `node tools/playtest/kiln.js por|lan [out]` (serve on :8765; 14 items, crafting, one-worn, coffer, drops, light sources, reload, each new power in a fight).
- **For job 9 (balance):** Brutal bot, chapters 31-45, `CH=2 node tools/balance-sim/sim.js bossall 30 45 um_<key> 3` (`um_plain` = an Unmeasured item with no power). See the numbers below; wearing any Unmeasured item already lifts the bot well over 20%.
  Brutal bot wins (3 runs x 11 bosses each, noisy): plain 52%, root 67%, thorn 64%, rime 52%, culvert 45%, mist 39%, echo 33%, night 30%. No hit over 45% of health. Root and thorn add the most.

## 27. The five cuts (Dec 22)

Z asked for less clutter: "cut the other five", "Keep all 21" ores, and "MAKE SURE that there's tons of content". No fight, reward or progress was removed.
- **Workshop: Forge and Kitchen only** (`crafting.js`). Forge tabs: Your gear, Make gear, Smelt (at once, with the two stones), Tools (picks, tools, pouches, bombs, lures, home upgrades), Unmeasured (`kiln.js`), Level up. Kitchen: Cook (what is ready to eat is on top) and Level up. Gone: Bench and Jeweller as stations, Binding, Study, oils, the smelter queue, the Rain barrel. An inlay is set straight from the stone on a ring or amulet's card in Your gear (`inlayHtml`). `ASC.craft.open('bench'|'jewel'|'kiln')` still works and lands on the right Forge tab. `ASC.craft.smelt(id,n)` is new; `bindSlots`, `smCollect` and `ASC.home.SEED/addSeed/seedsFor/has` are gone.
- **Kiln:** `lvl()` = 2 at Forge level 4, 3 at Forge level 5 (an old `P.ws.lv.kiln` stays as a floor). Patterns: found once, or the lord beaten, or the hidden pattern. `LORD` now names only Bristleback, The Clog and Old Pincer, because the other lords' places were never built. Same for picks 5 and 6.
- **Quiet work:** no gathering run; `K.gather` is deleted.
- **Expedition board** (`engine/17k-board.js`, `ASC.board.open('now'|'jobs'|'depth'|'pit'|'uber')`): one hub tile `#mBoard` ("Expeditions") in place of Job board, Pit, Depths, Bounties and Ubers. Today = the three notices plus the best next thing of each kind. Same saves as before (`P.jd`, `P.pw`, `P.dp`, `P.ub`, `P.bt`). `openDepths`, `openUbers`, `openBounties` open the right tab. A new kind of trip can join by adding a tab to `BDT`.
- **Lantern Row:** Street (with the five shopfronts) and Boat trader. The trader always has 4 offers, one of them ore. Hanne sells herbs in place of seeds. Thread and lamp oil are in the Market (`SUPM`, engine/02).
- **One dust:** Shine is gone. Breaking Epic or better gear gives 15 dust per old Shine on top of its normal dust; each polish costs 50 dust per old Shine on top.
- **Where every ore comes from** (`DORE` and `depthDrop` in `materials.js`, `UBORE` in 17k): every cleared Depths floor pays one of the three deepest ores reached, double on warden floors, no pick needed. First floors: copper, tin, coal 1; iron 2; silver 5; gold 7; brassvein 9; sea prism 11; diamond 13; cinder 15; mythril 17; zephyr 19; rimesilver 21; bloomroot 23; starmetal 25; stormglass 27; adamantium 29; drownstone 32; deepglass 35; Unkept vein 40 (pays Unkept light once the Kiln is open). Heartsteel is smelted from 3 Deepglass and a Lord's heart. Also: Ubers (starmetal, stormglass, adamantium and drownstone, deepglass, in order), trips for the ones their place has, the trader, Teo's swap, and common ores in fights. Before this, 9 of the 21 had no reachable source at all, because they belonged to places that were never built. An ore found once anywhere counts as open for trips (the pick is still needed).
- **Old saves** (`cuts.js`): converted once in `ASC.saveClean`, before the other files clean the save, then marked `P.cut5`. Bars in the smelter are finished; oils, cut inlays, project materials, planted boxes and the barrel come back as materials (plus their fees); seeds, Study bars and keepsakes become coin; a full Study of an Unmeasured item becomes its pattern; the best of the Forge, Bench and Jeweller levels becomes the Forge level and the other two are paid back; Shine becomes 50 dust each. Bonuses already bound stay on the item. A "Tidied up" card shows what was given, once, only if something was. **Don't remove `cuts.js`:** save codes and spare copies from before Dec 22 still need it.
- **For the story job, chapters that mention a removed or changed feature:** no chapter mentions Binding, Study, oils, planters, Requests, building projects, keepsakes, Shine, the Workshop or the gathering run. Odile's job board is in c1, c9, c19, c22, c24, c32, c37, c70, c84, c110 and c117: still true (it is the board's Jobs tab, and her notices are on Today), so nothing has to change. The Pit and the Depths are places and are still there. If the rewrite adds the Kiln scene, it is "at the Forge" now.
- **For job 9 (balance), what changed:** oils are gone (one less buff, bot kit `avgcO` removed). Polish needs only dust, so a player with a lot of dust can polish at once: a full 12 ranks on a Legendary costs 1,866 dust, and Z's save holds 10,990. Inlays need the Forge level (1, 2, 3) in place of the Jeweller's. High ores are reachable from the Depths and Ubers, so Legendary crafting can come earlier. Street lamps' +5% XP and Requests' coin are gone. No numbers in BRK were touched.
- **Known gap, older than this:** the three trip blueprints (Woodsman's, Drain-runner's, Tide-coat) still have no recipe behind them, because the crafted-only sets were never built.
- **Checks:** `node tools/playtest/cuts.js por|lan [out]` (Z's save as it is, and a copy with something in every removed part; the board starting each kind of fight; a source for all 21 ores and for every recipe). `workshop.js`, `home.js`, `kiln.js` and `puzzles.js` were updated to match.

## 28. The Deepcut: a mine to dig and explore (Dec 22)

Z asked for a real mine: Ren walks in, explores, and physically swings a pickaxe. This is the first one, and the test of whether an exploration game is fun. No story in here.
- **Files:** `src/js/mine.js` (`ASC.mine`, all the logic, drawing, HUD, bot API), `src/js/mine-places.js` (`ASC.minePl`: the mines as data, ore strength, pick costs, foes, boss, credits), `src/js/mine-art.js` (written by `tools/mine-art/pack.py`), `src/css/mine.css`, art in `src/assets/img/mine` and `src/assets/cast/m_*.webp`.
- **How to get there:** Out of the city > The Deepcut > Walk in, or on foot through the pit head near the way into the Greywood (`PLACES.grey.mine`, `L.mine` in outings.js; what was gathered in the wood is kept).
- **A trip:** 12 levels in 4 looks (Old Cut, Wet Galleries, Crystal Halls, Hot Seams). Each level is a fresh 30x34 grid of 58-unit blocks (`gen`, seeded): caves, tunnels, some caves fully closed until Ren breaks in, 22 ore veins, carts, jars, powder kegs, chests, a boarded-up shaft. **Every block can be dug.** Closed caves are drawn as plain rock (`L.seen`), and a wall near one "sounds hollow". Dust drifts toward the shaft every few seconds. From level 4 loose rock can fall (always shown on the ground first) and things can burst out of a wall.
- **The swing:** hold or tap the Dig button, or just lean on a wall with the stick. Ren's own two-handed swing frames with a 3D pickaxe rendered for each frame and turn (`p.mine` in engine/15 `drawRen`). Tapping on the glint right after a bite makes the next swing a true swing (faster, +55% power, up to x3); holding never needs it. Ore gives a chunk per blow and a few more when it breaks; the pick also hits foes.
- **Ore and picks:** all 21 ores are in `ORE` (pick tier, strength). In a mine an ore opens by depth and pick only, not by beaten lords (`ASC.mats.open` is not asked). A pick that is too weak rings off and says which one is needed. The **anvil** at each camp makes the next pick from one raw ore plus coal (`PICKUP`) and writes the Workshop's own `P.ws.pick`; the Workshop's recipes are unchanged.
- **Camps** at levels 1, 4, 7, 10: start there next time, lamp refilled, 40% health back, the lift banks the haul. **Lamp oil** runs down (`oil` percent a second), the light shrinks with it, and at 0 the dark hurts. Going home (ladder, shaft or lift, with a "Climb out?" question) keeps everything; going down or quitting drops half of what was dug since the last camp.
- **The Groaner** sleeps on level 12, shakes rocks loose while it fights, breaks blocks when it charges, dies on screen, and is back the next day. Its numbers copy the last story boss (`bossStats`, like the outing lords; `BR(a,b)` = normal, Brutal).
- **When nothing is awake near Ren** the spell buttons fade out and Dig takes the thumb's place (`body.mcalm`, `T.noMotes` also hides the orbs, engine/14).
- **Engine hooks added:** engine/13 `hk('outFoe',e,dt)` after a foe picks its way (they walk round walls, `flow`), engine/14 `noMo`, engine/15 `p.mine`. mine.js wraps the outing draw hooks and only acts when `B.out.mine`.
- **Save (`P.mine`):** `{deepcut:{best,camps,boss,day,trips}}`, cleaned in `ASC.saveClean`; old saves load without it.
- **Adding a mine or crater:** one entry in `MINES` (levels, themes, ores per level, boss) plus, for a new look, two textures and a rock colour (`tools/mine-art/README.md`). **For the open world:** `ASC.mine.start(id,{lvl,seed,back})` opens it from anywhere and `back(won)` runs when the trip ends; `ASC.mine.mouth(g,x,y)` draws the pit head.
- **Bots:** `node tools/playtest/mine.js por|lan <out>` (22 checks with real taps); `node tools/playtest/mine-look.js por|lan <level> <out>` (pictures); `CH=2 node tools/balance-sim/sim.js mine 5,41,80 avg 10` (boss; add a level number for that level's caves); `CH=0 node tools/balance-sim/sim.js minewalk 41 avg 1 1 12` (walks and digs the levels like a thumb would).
- **Balance (Brutal, avg gear, 10 fights each at chapters 7, 11, 13, 16, 23, 29, 34, 42, 46, 66, 91):** the bot beats the Groaner 18 of 110 times (about 16%, 1 to 3 wins of 10 everywhere), no hit over 45% of health. `BM` in mine.js corrects chapters where the copied story boss is weak; the borders (13, 20, 26) are steep, so resample both sides when BRK changes. Caves on the way are lighter: the bot clears a level's caves most times.
- **Left alone on purpose:** the Workshop's own pick recipes, and mining in the outings.

## 29. Story revamp, revamp job 1 (Dec 23)

Parts One and Two were rewritten again around Z's new premise. No plot here (Z: no spoilers). Writers' material is in project files under `measured-revamp/` (names with SPOILERS hold plot): `SPOILERS-story-plan.md` (premise and canon), `story/SPOILERS-lead-plan.md` (chapter plan and order), `story/CONTINUITY-revamp.md`, `story/flags/`, `story/new/<id>.json` (every chapter as written), `story/newspec.json` (battles, gains and stats of the new chapters, cast and bosses) and `story/tools/` (`check.js` checks chapters, `merge.js` writes old-id chapters into `src/js/story/`, `parts.js` regenerates `academy-w.js` and `academy-s.js`, `text.js` prints a chapter as plain text).
- **New chapters:** 18 more academy chapters, woven between the old ones: `kw1`-`kw10` (Act II, now "Winter Term", file `story/academy-w.js`) and `ks1`-`ks8` (Act III, now "Spring Draft", `story/academy-s.js`). Both files are generated: edit `story/new/` and `newspec.json`, then `node <project files>/measured-revamp/story/tools/parts.js src/`. The hub "New" tag reads `/^k[abws]\d/`.
- **Saves:** `fresh()` now writes `chv:3`. `migCh3` (engine/01) moves a chv-2 save to the same chapter by id (skipping the new ones, sets `flags.ka_new`) and drops a mid-chapter checkpoint, because the rewritten chapters have different steps, so that chapter starts again from its top.
- **New cast and bosses:** `ka_corbel`, `ka_nell`, `ka_cass`, `ka_quietman` (PEOPLE in `world.js`, open from `kw1`). Bosses `kw_rimestag`, `kw_quietman`, `kw_sexton`, `kw_examiner`, `ks_charcoal`, `ks_cass`. Bodies are downloaded and baked like the others (`tools/cast-bodies`, credits in engine/08); portraits are CC0 Velázquez crops (`tools/portraits/vel`). Boss drops in `loot.js` BSIG reuse the academy uniques.
- **Brutal:** the six new bosses, CH=2 `bossall` on chapters 23, 25, 31, 34, 38 and 40 (0-based), `avg` gear: bot wins about 1 in 4 over 60 runs, noisy per boss; biggest hit 45%. Job 9's retune should include them.
- **Other text:** `extras.js` rebuilt (23 extra scenes; flags `wexBought`, `paidOdile`, `vargaTea`, `bran_doubt`, `bran_quiet`, `varga_bold`, `varga_fooled`, `wex_quiet`, `wex_sold` are no longer set), `recap.js` (new act and chapter lines; the `ka7w` outcome line stays), LORE and PEOPLE in `world.js`, titles in `core.js`, Hanne's barks (engine/05). Five academy room backdrops were added to `art-hq.js` (drawn in code, Z's exception for story backdrops).
- **Part Three:** Part Two ends the way the plan says; Part Three has a new lead and is the world plan's job. The bridge between them is not written here.
- **Tools:** see `/mnt/project-files/measured-tools/README.md` (setup, Graphify, Defuddle, playtests). Context Mode does not load in helper sessions.

## 30. Part 3, first piece: the opening and a quarter of Lowmeadow (Dec 23). Open from the menu

- **Way in (Z, Dec 23: "On the menu add a button to go to part 3"):** a Part 3 button on the title screen (`#tP3`) and on the hub (`#mP3`), both made by `button()` in `play.js`. `open()` fetches Part 3's 22 files (7.3 MB, `cast/w_*`, `cast/h_*`) the first time, with a bar, then starts; after that it plays offline. Nobody who leaves the button alone downloads them. The page itself grew by about 0.4 MB of code.
- **Way out:** pause, "Save and leave". The engine's `toHub` asks `ASC.p3.exit()` first, which puts Ren's P back and opens the title or the hub, whichever he came from. `tools/playtest/p3-door.js` checks all of it (his save unchanged, save code, no save at all, sideways, offline, no internet).
- **Save code and backup file** carry Part 3 as one extra field `p3` (`ASC.p3.pack` / `unpack`); old codes load as before and leave Part 3 alone.
- **Plan:** `/mnt/project-files/measured-world/plan.md`, sections 3, 8, 12 and 13 (build job 1). Names no story here; plot is only in the SPOILERS file.
- **Files:** `src/js/p3/land.js` (map, ground, props, walls), `hero.js` (weapons, light, dodge, his body), `play.js` (save, foes, rooms, places, secrets, cards, hearth, drawing), `icons.js`, `src/css/p3.css`. Every hook is wrapped and returns early unless `B.p3`.
- **Save:** its own key `msr.p3`. Ren's save is swapped out while playing and put back in `HK.hub`; the bot checks it is untouched.
- **Timers:** inside `play.js` use `later()`, never `setTimeout`: it dies when the visit ends. A bare timer once opened the land inside the first room.
- **Foes stay where you can reach them:** `boxed()` keeps them in their room or shut yard.
- **Light comes back fast (14 a second) when nobody is awake near you**, slow in a fight, so a puzzle never makes you wait.
- **Brutal numbers:** `BR9` (land), `BR0` (rooms under the ground), `bh`/`bd` on each beast; waves get two more foes. No hit over 45% of health (`HK.outHurt`).
- **Bots:** `tools/playtest/p3.js` (plays it from the start), `p3-trials.js` (win rate of one fight, fast clock: `BRUTAL=1 ONLY=hearth,crater N=16`), `p3-look.js` (pictures).
- **Win rates, Dec 23, 16 tries each, Brutal:** first yard 69%, fold about 50%, mill 31%, wheat 25%, farm 25%, the two beasts 13%, the rooms underground about 50%. Normal: 94 to 100%.
- **Art:** `tools/world-art/README.md` names every source and licence. After moving anything in `land.js`, run `node tools/world-art/vista.js` again: it makes the map picture.
- **Frame time:** at 4x slowed a frame costs about half of an old fight with 14 foes. A real iPhone is untested.
- **Not built:** the rest of Lowmeadow, the bridge from Part 2, voices and music of its own, road cards.
