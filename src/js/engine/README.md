# engine/ (was engine.js)

The game engine, split into parts so a job only has to read the part it needs.
`tools/build.js` joins the `.js` files here **in name order, with nothing between them**, into one
`<script>` block. The joined result is byte-for-byte the old `engine.js`.

Important: the parts share ONE `(function(){ ... })()` wrapper and its local names. The wrapper opens at
the top of `01` and closes at the end of `18`. A part on its own is not valid JS. Any function or
`const` here can be used from any other part (same as before the split). Do not add `'use strict'` or a
wrapper to a part. To add a new part, give it a number that puts it where it must run (e.g. `09b-...js`
runs between 09 and 10). Keep the old order: code near the top runs first.

| Part | What's in it (main names) |
|---|---|
| `01-setup-save-ui.js` | canvas setup, fallbacks, core data (`ACTS`, `CAST`, `EN`), save/settings (`P`, `cleanSave`, `load`, `save`, `pushCloud`), level cap and XP (`MAXLV`, `need`, `chReq`), utils, toast/sheet UI, `setMode` |
| `02-title-hub.js` | `toTitle`, `toHub`, `refreshHub`, chapter list, shop and gear stall |
| `03-satchel-forge-notebook-settings.js` | satchel (`openBag`, `isJunk`), forge, codex, caches, notebook, settings screen |
| `04-boss-intro-relics-aspects.js` | boss intro (`biStart`..), vibration, pad size, Mythical relic powers (`rl*`), new aspects (`asx*`) |
| `05-knack-skills.js` | knack text `BKX`, knack pick/power (`kit*`), slash VFX, Ren's sword hands |
| `06-loot-powers.js` | knack uniques (`gu*`), Unmeasured powers (`um*`), Loot 3.0 late uniques and sets (`xu*`), knack damage and drawing |
| `07-reactions.js` | allies' barks and reactions to skills, watchers asking about moves |
| `08-ranks-mark-adx-credits-savecode.js` | rank meter (`RKS`, `rm*`), NPC mark (`MK`, `mkAfter`), adaptive difficulty `ADX`, Unmeasured test coffer `umOffer`, credits `CRT`/`MUSCR`, save codes |
| `09-script-scenes-cine.js` | script compiler `compile`, scene player (`playScript`, dialogue, choices), measuring-stone cinematic (`cine*`) |
| `10-growth-flows.js` | growth / new-skill reveal (`GR`, `startGrowth`), `startChapter`, `startJob`, `startPit` |
| `11-battle-start-spawns-hits-kills.js` | battle state `B`, `startBattle`, waves and spawns, boss health `BHPX`, potions/skills, `hurt`, loot drops, `hitEnemy`, cinema hooks, `hitFeel`, `kill`, effects |
| `12-input-enemy-ai-boss-patterns.js` | joystick/keys input, late enemy AI, `enemyAI`, `bossAI` |
| `13-brutal-helpers-update-win-lose.js` | Brutal knobs `BRK` and boss patterns, ally/escort AI, `updateBattle`, HUD, `win`, `lose`, `showResult` |
| `14-battle-drawing.js` | lighting, atmosphere, gibs, kill streaks, `drawBattle` |
| `15-sprites-bodies-portraits.js` | character sprites, ally/cast/boss bodies, portraits and phone memory, Ren's body, `drawPlayer` |
| `16-hub-title-draw-depths.js` | `drawHub`, `drawTitle`, text tables `STX`/`FG`/`DT`, the Depths |
| `17-elites-bounties-tally-renown.js` | champion powers (`EAF`, `affTag`), hazards, Uber bosses, Bounties, Open Tally, Renown |
| `17b-part2.js` | Part Two (chapters 101-200): Renown gates (`chRn`, `chOK`, `chLockTxt`, `jobP2`, `jobLock`, `rnMaxT`), the Part Two card, Story Gifts (`GIFT`, `giftOn`, `p2Gift`), nine new enemy types and their AI, fight styles (battle key `style`, `p2Start`, `p2Tick`, `P2_STYLE_KEYS`), bot goals `p2Bot`, debug `p2Dbg` |
| `17i-battle-art.js` | battle floors and props from downloaded art: replaces `art.ground` / `art.decor` with the photo floors (`ASC.floorLib`) and the prop atlas (`ASC.propLib`, see tools/battle-art), `ASC.propDraw` / `ASC.propShip` for the Part Two mission objects, and a `lightPass` wrapper that lights each lit prop from its own light point |
| `17g-challenge.js` | Power match per save (`CZ`, `czEnd`: monster health/damage, boss health learn toward targets by Challenge), damage floor tied to your health (`czFloor`, `czMit`), hit cap, new-kind squads, veteran moves for old kinds, gear power popups |
| `17h-gear.js` | Six newer Mythical powers and eight aspects (wrappers on `hitEnemy`, `kill`, `hurt`, `updateBattle`) |
| `17j-foes.js` | Eleven more enemy kinds (werewolf to fiend), squads picked by place (`CZA`, `CZH`, `czPick`), bleeding, war cry buffs, corpses for the occultist |
| `18-trailer-loop.js` | trailer, the main loop, and the `ASC.dbg` / exports at the very end (closes the wrapper). The last export line adds a few names for the helper dev mode (`src/js/dev.js`) and `tools/lines.js` |

Quick find: `grep -n "function hitEnemy" src/js/engine/*.js`.

### Part Two (`17b-part2.js`) works by wrapping

To keep other parts untouched, `17b` re-assigns some functions with a wrapper that calls the old one:
`startChapter`, `startBattle`, `updateBattle`, `spawn`, `spawnAtEdge`, `spawnGroup`, `hitEnemy`, `hurt`, `hurtT`,
`kill`, `win`, `showResult`, `helperAI`, `useSkill`, `useKit`, `rnHtml`, `rnBind`, `hazDraw`, `guDraw`, `drawStreak`.
This only works for `function` names (not `const`), and only for calls made by name at run time.
If you change one of those functions, keep its name and arguments. The small hook lines in other parts:
`01` (`ACTS`), `02` (chapter/job lock text, part headers), `09` (`{"gift":...}` step), `14` (`p2Ents`, `e.p2d`, `p2DrawLit`),
`17` (`rnNeed` past 50, `rnMaxT()`), `18` (`Object.assign(ASC.dbg,p2Dbg())`).
Test a style from the console: `ASC.dbg.p2fight({style:'cold',tier:60})`.
