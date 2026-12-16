# tools/

Helper tools for Measured. None of them ship to players except the dev-mode code, which is switched off unless the
address has `?dev=1`. Build first with `node tools/build.js` when a tool needs the built game.

| Tool | What it is for |
|---|---|
| `build.js` | `src/` to `en/index.html` (+ `en/sw.js`). `--check` says if `en/` is out of date. |
| `lines.js` | **Dialogue finder.** Search or list every line, with speaker, chapter, pc and what gates it. No browser needed. |
| dev mode (`?dev=1`) | **In-game helper switch.** Jump to any chapter / line / battle, set flags and who-knows, win fights, search lines. |
| `playtest/` | Story bot: plays chapters at phone size, screenshots, logs problems. See its README. |
| `balance-sim/` | Fight balance bot. See its README. |
| `vfx-look/` | Frame-by-frame pictures of skill effects. |
| `boss3d/`, `cast-bodies/`, `portraits/` | Art bakes (see HANDOFF.md section 8). |
| `extract.js` | Out of date. Don't run it. |

## lines.js: find any line of dialogue

Reads `src/` directly (story scripts from the script tags in `src/index.html`, plus the talk tables inside the engine,
world.js and recap.js), so new story files are picked up by themselves. Runs in a second.

```sh
node tools/lines.js find hand mark                 # words (case-insensitive) anywhere in a line
node tools/lines.js find '/\bwhere did\b/i' --who pia  # regex, one speaker
node tools/lines.js find --ch 101-120 --who me     # all of Ren's lines in chapters 101-120
node tools/lines.js find sword --src table         # only the engine/world talk tables
node tools/lines.js chapter c49                    # a whole chapter in order: lines, choices, battles, ifs, flag sets, with pc
node tools/lines.js flag saw_a2_sal                # every place a flag is set, added, checked or needed by a choice
node tools/lines.js who pia                        # cast ids and names (speaker ids are cast ids)
node tools/lines.js tables                         # list the talk tables; `tables ASK` prints one
node tools/lines.js stats
node tools/lines.js check                          # proves every pc matches the engine's real compile()
```

Add `--json` for machine output and `--limit N` for more hits (default 200).

Each story hit looks like:

```
c12 (act 2) pc21  WHEN if saw_x > choice "Tell her"  ASC.dev.go('c12',21)
   speaker: the line
```

- `pc` is the line's place in the compiled chapter (the same number `ASC.dbg.SC.pc` shows while it plays and the
  checkpoint `P.cp.pc` stores). Paste the `ASC.dev.go(...)` part into a dev-mode page to open the game on that line.
- `WHEN` lists what must be true for the line to show: `if flag`, `not(flag)` (the else side), `choice "..."`
  (the player picked that option), `[needs flag]` (the option only shows with that flag), `asks about move (who)`
  (a `{ask:who}` step: the watcher asks about the move they saw most, flag `ask_<who>_<move>`).
  Flag syntax is the engine's: `a&b`, `!a`, `n>=2`, `n<2`, `kit_blade` (the player's knack).
- Side scenes from `story/extras.js` are spliced into their chapters exactly as the engine does it.
- Tables (`--src table`) are lines that live outside story scripts: battle barks after skills (`DYN`, `DYNP`, `BKX`),
  watchers asking about a move (`ASK`), the home NPC mark questions and answers (`MK`, `MKA`, `MKR`),
  job-speed notes (`ADX`), Ren's barks (`REN`), street events (`EV`), Journal text (`PEOPLE`, `LORE`),
  town notes (`TOWN`), crew (`CREW`) and the "story so far" recap (`ACT`, `CH`; these are plot summaries).
  The key path shows where it sits, e.g. `MK.see.blade.pia`. To add a table, add a row to `TABLES` in lines.js.
- `{N}` in text is the player's name (Ren by default).
- If `check` ever fails, `compile()` in `src/js/engine/09-script-scenes-cine.js` changed: update `LINES.walk`
  in `src/js/dev.js` to match (both lines.js and the in-game dev mode use that walker).

**No spoilers for Z.** These tools print story text for you. Never paste lines, plot or chapter titles into messages,
reports or task notes for Z. Report what you checked, not what it says.

## Dev mode: `?dev=1`

Open `http://localhost:8765/en/?dev=1` (add `&cx=off` to skip cutscenes, `&devhud=0` to hide the readout for clean
screenshots). Live site works too: `https://builtedkhan-ai.github.io/mp3-host/en/?dev=1`.

**Safe by design:**
- Off unless the address says `dev=1`. Nothing in the game turns it on or remembers it. No menu, no settings row.
  A normal player runs one address test and nothing else (`src/js/dev-early.js`, `src/js/dev.js`).
- All storage is sandboxed while it is on: localStorage keys become `dev:<key>`, IndexedDB names `dev-<name>`, and the
  host cloud save is off. A real save on the same browser is never read or written (tested: a real save stayed
  byte-for-byte the same after a dev session that jumped chapters and changed flags).
- A small green readout sits top-left (mode, chapter, pc, what the scene waits on, speaker, background, flag and
  knows counts, battle time and health). It never takes taps.

**Commands** (`ASC.dev.help()` prints them):

| Command | Does |
|---|---|
| `state()` | where you are: mode, chapter, scene pc, wait, speaker, line, battle, level, flags, knows |
| `newGame(name?, kit?)` | fresh sandbox save, tutorial off (kit: blade, aegis, comet) |
| `go(ch, at?)` | play chapter `ch` (`'c49'` or `49`). `at`: a pc number, words from a line in it, or `{battle:'id'}`. Sets level, Renown and growth tier so the chapter is open; resumes at that pc with the right background and portraits |
| `job(id)`, `pit(id)` | start a job or a pit card |
| `level(n)`, `tier(n)`, `renown(n)`, `gold(n)`, `unlock(ch)` | stats and the chapter board |
| `set({flag:1})`, `unset('a','b')`, `flags(/re/)` | story flags |
| `know(id)`, `forget(id)`, `knows()` | who knows Ren's secret |
| `askFlag(who, move)` | as if `who` watched `move` (blade, aegis, comet, thousand, starfall, needle, halo, volley, skip) |
| `mark(who, 'truth'|'lie'|'dodge')`, `markReset()`, `markNow()` | the home NPC mark question: mark as asked/answered, clear all, or make one ask on the next hub |
| `next(n)`, `choose(i or text)`, `card()`, `win()`, `lose()`, `result()`, `skipCut()` | step the current scene or battle |
| `run({to, choose, ms})` | play forward (lines, cards, cutscenes, after-fight box; battles are won for you) until the pc or the line with that text. Returns a Promise. `choose`: option index, words, or `labels=>index` |
| `find(q, {who, ch, src})`, `lines(ch)`, `flagUses(name)` | the lines.js search, on the running build |
| `check()` | `[]` if the walker matches the engine's compile() |
| `hud(true/false)` | show or hide the readout |

Bot example (Playwright):

```js
await page.goto('http://localhost:8765/en/?dev=1&cx=off&devhud=0');
await page.waitForFunction(() => window.ASC && ASC.dev);
await page.evaluate(() => { ASC.dev.newGame('Ren', 'blade'); ASC.dev.askFlag('maren', 'blade'); });
await page.evaluate(() => ASC.dev.go('c12', 21));                       // open on that line
await page.evaluate(() => ASC.dev.run({ to: 'some words', choose: 0 })); // play on to a later line
console.log(await page.evaluate(() => ASC.dev.state()));
```

The plain debug object `ASC.dbg` (always there, used by the playtest and balance bots) also gained `playScript`,
`flag`, `addFlags`, `chReq`, `askSteps`, `setMode`, `lose`, `MKW`, `mkLeft` and `ACTS` for these tools.
