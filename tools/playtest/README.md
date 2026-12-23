# Playtest bot

Plays the story chapters in a phone-size headless browser, takes screenshots and logs anything that looks wrong.

    node tools/build.js
    npx http-server -p 8765 -s -c-1 .            # serve the repo root
    node tools/playtest/play.js por 0 99 /tmp/pt  # portrait 390x844, chapters 1-100 (0-based range)
    node tools/playtest/play.js lan 0 99 /tmp/pt  # landscape 844x390

Needs Playwright with a Chromium. If Playwright's own browser is not installed, point it at one:
`PW_CHROMIUM=/path/to/chrome PW_ARGS="--no-sandbox ..."`. `CX=off` turns cutscenes off for a fast run
(the game reads `?cx=off`). Split the range across a few processes to go faster.

Output: `<out>/<por|lan>/` has a few screenshots per chapter (a line of dialogue, the first choice, the first
battle, the result box, any cutscene, act card or panel) and `log-FROM-TO.txt`.

## How it gets past things

- Dialogue, choices, cards, battles (Ren is shielded while the battle screenshot is taken, then the fight is won with the debug hook), growth screens and cutscenes have their own handlers.
- Puzzles and place searches (`src/js/puzzles.js`): `<html data-pz="kind">` is set; the bot screenshots it, calls `ASC.pz.solve(true)` (it solves itself with real moves), screenshots the reward card and calls `ASC.pz.carry()`. Logged as `PUZZLE`.
- Cutscenes: `<html data-cx="kind">` is set while one plays; the bot screenshots it, lets it run and presses Space if it hangs.
- **Watchdog:** if nothing on screen changes for 3 seconds, it looks at what is on top (cutscene, sheet, result box,
  card, or any visible Continue / OK / Skip / Close / Done button that is really on top) and taps it, then the screen
  centre. Each try is logged as `UNSTICK` with a screenshot. Only after 4 failed rounds does it log `STUCK` (a real bug)
  and move on. A chapter also gives up after 4 minutes (`TIMEOUT`). A battle that has already ended gets 6 seconds
  before the watchdog steps in, since the DONE banner lingers on a slow machine.
- The offline cache (service worker) is blocked, so the bot always tests the build on disk. If the page reloads anyway
  (a new build served mid-run), it logs `RELOAD`, starts a fresh run and redoes that chapter once.

## Log lines

| Line | Meaning |
|---|---|
| `OVERFLOW` | dialogue box off screen, or its text taller than the box |
| `BADTEXT` | `undefined`, `NaN`, `null` or a raw `{token}` in a line |
| `REPEAT` | the same line shown twice in one chapter |
| `CHOICE-OFF` / `CHOICE-LOOP` | a choice button off screen or cut off / the same choice asked 3+ times |
| `HUD-OFF` | a battle button or bar outside the screen |
| `SHEET` | a pop-up sheet opened during a chapter |
| `UNSTICK` / `STUCK` / `TIMEOUT` | see above |
| `NOADVANCE` | the chapter ended but the save did not move to the next one |
| `LOST-BEFORE-WIN` | Ren was down before the bot ended the fight |
| `ERRS` | page errors / console errors during that chapter |

Look at the screenshots too; numbers alone miss broken art.

## Menus

    node tools/playtest/menus.js por /tmp/pt   # or lan

Makes a late-game save with a full satchel, opens every hub button and the first two things inside each, then the
satchel and its first few slots and caches. Screenshots go to `<out>/menus-<por|lan>/`; `OFF` lines in `log.txt`
flag anything sticking out of the screen or cut off, `ERRS` lists page errors, `SKIP` a menu it could not finish.

## Invisible-foe check (play.js and endgame.js, Dec 21)

In every fight the bot freezes the game loop (the frame time stops), stands each foe and then the boss beside Ren, draws a frame,
takes it away, draws again, and counts the pixels that changed. `BOSSVIS c.. id pxN ok` is a boss that is really drawn;
`INVISIBLE ...` is a foe or boss that barely changes the picture (a missing body shows only as the dark "loading" smoke).
A ghost fading out (alpha under 0.5) is not counted. `VIS=off` skips it. `CH n = id` lines map the bot's 1-based index to the
chapter id (the academy opening shifts Part 1 numbers).

## Story checker and side content

    node tools/playtest/static.js /tmp/static.txt   # every chapter/job/pit without playing: speakers, backgrounds, portraits,
                                                    # unknown enemies/bosses, bosses or foes with no body, body sheets that 404, bad text
    node tools/playtest/endgame.js por /tmp/pt     # save code round trip (and a broken code refused), every job, every pit,
                                                    # the Ubers, Depths floors 1-25; each fight gets the invisible-foe check




a reload, and screenshots every tab into `<out>/workshop-<por|lan>/`. Prints OK/FAIL lines and exits 1 on any failure or page error.
- `outings.js por|lan grey|culv|tide [out] [lose]`: walks one outing place end to end (lamps, nodes, hidden rooms, lord, home or a loss, results, reload).
- `outings-workshop.js por|lan`: Workshop hookup for outings (tools, pouch, Map wall, meals, lures, bombs).

## Part 3 (not open to players)

    node tools/playtest/p3.js /tmp/p3bot              # plays it from the first room; SECS, ONLY=place, STATE=json, BRUTAL=1, PIC=0
    BRUTAL=1 ONLY=hearth,crater N=16 node tools/playtest/p3-trials.js   # win rate of single fights on a fast clock
    node tools/playtest/p3-look.js /tmp/out script.js   # pictures
