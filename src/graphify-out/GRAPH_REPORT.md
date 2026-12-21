# Graph Report - src  (2026-12-21)

## Corpus Check
- 137 files · ~638,935 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1800 nodes · 3907 edges · 130 communities (45 shown, 85 thin omitted)
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 484 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e60e6230`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- art-hq.js
- makeInst
- cinema.js
- 04-boss-intro-relics-aspects.js
- 17b-part2.js
- loot.js
- 01-helpers.js
- 15-sprites-bodies-portraits.js
- puzzles.js
- 06-loot-powers.js
- 11-battle-start-spawns-hits-kills.js
- audio.js
- dev.js
- 08-ranks-mark-adx-credits-savecode.js
- 17-elites-bounties-tally-renown.js
- 17g-challenge.js
- 01-setup-save-ui.js
- 05-knack-skills.js
- gifts.js
- world.js
- phone.js
- 13-brutal-helpers-update-win-lose.js
- engine/ (was engine.js)
- 10-growth-flows.js
- 09-script-scenes-cine.js
- backdrops.js
- vfx-sword.js
- 04-kessel-title-room.js
- art-late.js
- 16-hub-title-draw-depths.js
- 17j-foes.js
- people.js
- art-academy.js
- 03-satchel-forge-notebook-settings.js
- 07-bg-loader-person.js
- 07-reactions.js
- art-p2b.js
- 02-title-hub.js
- recap.js
- 08-enemies.js
- art-academy-b.js
- 18-trailer-loop.js
- wfx.js
- 05-kessel-docks-office-pit-clinic.js
- 03-code.js
- Part Two (`17b-part2.js`) works by wrapping
- 03-places-arena-to-tower.js
- offline.js
- blob
- 17h-gear.js
- addL
- quad
- gear-icons/README.md
- a2/README.md
- a3/README.md
- rootF
- rootTree

## God Nodes (most connected - your core abstractions)
1. `glow()` - 83 edges
2. `makeInst()` - 73 edges
3. `vg()` - 55 edges
4. `lerp()` - 54 edges
5. `poly()` - 51 edges
6. `quad()` - 36 edges
7. `mixc()` - 35 edges
8. `P()` - 33 edges
9. `sky()` - 29 edges
10. `clouds()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `engine/ (was engine.js)` --references--> `affTag()`  [INFERRED]
  src/js/engine/README.md → src/js/engine/17-elites-bounties-tally-renown.js
- `engine/ (was engine.js)` --references--> `decor()`  [INFERRED]
  src/js/engine/README.md → src/js/art/09-decor-ground-badge-exports.js
- `engine/ (was engine.js)` --references--> `ground()`  [INFERRED]
  src/js/engine/README.md → src/js/art/09-decor-ground-badge-exports.js
- `engine/ (was engine.js)` --references--> `cleanSave()`  [INFERRED]
  src/js/engine/README.md → src/js/engine/01-setup-save-ui.js
- `engine/ (was engine.js)` --references--> `load()`  [INFERRED]
  src/js/engine/README.md → src/js/engine/01-setup-save-ui.js

## Import Cycles
- None detected.

## Communities (130 total, 85 thin omitted)

### Community 0 - "art-hq.js"
Cohesion: 0.05
Nodes (147): archiveDyn(), archiveSt(), p(), arenaDyn(), arenaSt(), p(), wallFace(), basinDyn() (+139 more)

### Community 1 - "makeInst"
Cohesion: 0.08
Nodes (84): clamp(), cnv(), eBack(), eOut(), eOut3(), initSprites(), later(), lerp() (+76 more)

### Community 2 - "cinema.js"
Cohesion: 0.07
Nodes (71): act(), actMask(), bars(), bgLayer(), bubble(), camOf(), caption(), chest() (+63 more)

### Community 3 - "04-boss-intro-relics-aspects.js"
Cohesion: 0.06
Nodes (59): asxDrawTop(), asxDrawUnder(), asxMul(), asxOnCast(), asxOnHit(), asxOnKill(), asxTick(), axDot() (+51 more)

### Community 4 - "17b-part2.js"
Cohesion: 0.05
Nodes (55): atTgt(), drawBeacon(), drawBrazier(), drawCoil(), drawGiver(), drawMast(), drawRallyAlly(), drawShelf() (+47 more)

### Community 5 - "loot.js"
Cohesion: 0.06
Nodes (53): addAff(), affBase(), affCount(), affLines(), affMul(), affQ(), affRange(), affT() (+45 more)

### Community 6 - "01-helpers.js"
Cohesion: 0.07
Nodes (50): C(), circ(), clamp01(), cloudBank(), deadTree(), dprOf(), easeInOut(), easeOut() (+42 more)

### Community 7 - "15-sprites-bodies-portraits.js"
Cohesion: 0.07
Nodes (51): bodyIcon(), bustCanvas(), cbBusy(), cbBusyE(), cbDef(), cbDraw(), cbFights(), cbFor() (+43 more)

### Community 8 - "puzzles.js"
Cohesion: 0.09
Nodes (49): auto(), carry(), check(), close(), day(), dom(), done(), draw() (+41 more)

### Community 9 - "06-loot-powers.js"
Cohesion: 0.11
Nodes (44): guDraw(), guHitMul(), guHurt(), guKit(), guOn(), guOnHit(), guOnKill(), guS() (+36 more)

### Community 10 - "11-battle-start-spawns-hits-kills.js"
Cohesion: 0.10
Nodes (42): addNum(), AREA_MUS, areaTrack(), asOn(), autoBreak(), banner(), BHPX, contSpawn() (+34 more)

### Community 11 - "audio.js"
Cohesion: 0.09
Nodes (34): b64(), bgBuild(), buildSfx(), buildTrack(), clap(), crash(), drive(), finish() (+26 more)

### Community 12 - "dev.js"
Cohesion: 0.08
Nodes (29): all(), askFlag(), chapter(), ensureP(), find(), flagUses(), forget(), go() (+21 more)

### Community 13 - "08-ranks-mark-adx-credits-savecode.js"
Cohesion: 0.08
Nodes (39): adMul(), adOn(), adR(), adTick(), adUpdate(), ADX, CRT, MK (+31 more)

### Community 14 - "17-elites-bounties-tally-renown.js"
Cohesion: 0.08
Nodes (34): affTag(), affTeach(), affTick(), BK, bReady(), bState(), bty(), dayKey() (+26 more)

### Community 16 - "17g-challenge.js"
Cohesion: 0.08
Nodes (20): CZ, czBomb(), czBoom(), czBurst(), czC(), czDf(), czEnd(), czFloor() (+12 more)

### Community 17 - "01-setup-save-ui.js"
Cohesion: 0.09
Nodes (17): cleanSave(), closeSheet(), fresh(), gainXP(), gearDirty(), hk(), load(), migCh() (+9 more)

### Community 18 - "05-knack-skills.js"
Cohesion: 0.11
Nodes (27): BKX, kitAim(), kitBtn(), KITCD, kitChain(), kitDense(), KITI, KITK (+19 more)

### Community 19 - "gifts.js"
Cohesion: 0.19
Nodes (30): agOf(), allySheet(), arm(), back(), bindCrew(), crewLine(), crewList(), dress() (+22 more)

### Community 20 - "world.js"
Cohesion: 0.17
Nodes (28): chBattles(), checkFeats(), collect(), crewNow(), crewSpecial(), crewTick(), curTier(), evFight() (+20 more)

### Community 21 - "phone.js"
Cohesion: 0.14
Nodes (24): backupIn(), backupOut(), bindBackup(), bringSave(), bubble(), coachOff(), coachStep(), curSave() (+16 more)

### Community 22 - "13-brutal-helpers-update-win-lose.js"
Cohesion: 0.11
Nodes (22): BRA, brAdd(), brBoss(), brDm(), BRK, brL(), BRP, brPat() (+14 more)

### Community 23 - "engine/ (was engine.js)"
Cohesion: 0.10
Nodes (19): decor(), toTitle(), biStart(), bossAI(), enemyAI(), ka, LATEAI, chLockTxt() (+11 more)

### Community 24 - "10-growth-flows.js"
Cohesion: 0.12
Nodes (21): bracket(), drawGrowth(), FBS, grB(), GRB, grBolt(), grE(), grLines() (+13 more)

### Community 25 - "09-script-scenes-cine.js"
Cohesion: 0.15
Nodes (23): addLog(), CINE, cineBlade(), cineBreak(), cineP(), cineShow(), cineShowFx(), cineSkip() (+15 more)

### Community 26 - "backdrops.js"
Cohesion: 0.21
Nodes (22): air(), bubbles(), cfg(), drips(), embers(), finish(), flies(), fog() (+14 more)

### Community 27 - "vfx-sword.js"
Cohesion: 0.18
Nodes (21): arc(), beam(), bolt(), cracks(), cut(), glint(), pal(), seeded() (+13 more)

### Community 28 - "04-kessel-title-room.js"
Cohesion: 0.10
Nodes (5): glowEF(), glowF(), nightView(), snapPx(), tenement()

### Community 30 - "16-hub-title-draw-depths.js"
Cohesion: 0.15
Nodes (22): D_AREAS, D_POOL, dBosses(), dChoose(), dFloor(), DM(), dMakeMods(), dModHtml() (+14 more)

### Community 31 - "17j-foes.js"
Cohesion: 0.13
Nodes (14): CZA, czBleed(), czBrood(), czCall(), CZH, czKids(), czList(), czPick() (+6 more)

### Community 32 - "people.js"
Cohesion: 0.31
Nodes (19): C(), chain(), dark(), draw(), earDraw(), ell(), faceDraw(), fillOut() (+11 more)

### Community 33 - "art-academy.js"
Cohesion: 0.12
Nodes (4): beam(), quad(), side(), wall()

### Community 34 - "03-satchel-forge-notebook-settings.js"
Cohesion: 0.19
Nodes (19): bagHtml(), card(), eqSfx(), forgeHtml(), isApp(), isJunk(), itemLines(), openBag() (+11 more)

### Community 35 - "07-bg-loader-person.js"
Cohesion: 0.20
Nodes (18): auraFx(), bg(), buildLayer(), capPath(), drawEye(), dropLayer(), freeCanvases(), getLayer() (+10 more)

### Community 36 - "07-reactions.js"
Cohesion: 0.21
Nodes (17): abSeen(), ASK, ASKK, askMark(), bark(), bkHub(), bkKill(), bkLoot() (+9 more)

### Community 38 - "02-title-hub.js"
Cohesion: 0.22
Nodes (12): bagDot(), boxPrice(), fsOn(), fsToggle(), gearLv(), minChForPart, openShop(), refreshHub() (+4 more)

### Community 39 - "recap.js"
Cohesion: 0.26
Nodes (15): actParts(), build(), close(), firstBg(), head(), html(), nbButton(), off() (+7 more)

### Community 40 - "08-enemies.js"
Cohesion: 0.17
Nodes (7): crownAt(), enemy(), enemyLive(), goblinBase(), impact(), trailArc(), art/ (was art.js)

### Community 42 - "18-trailer-loop.js"
Cohesion: 0.18
Nodes (10): toHub(), umOffer(), drawTrailer(), endTrailer(), last, loop(), TR_CUE, TR_Q (+2 more)

### Community 43 - "wfx.js"
Cohesion: 0.27
Nodes (10): arc(), b(), bolt(), chain(), img(), preload(), ring(), s() (+2 more)

### Community 45 - "03-code.js"
Cohesion: 0.29
Nodes (7): a2(), draw(), idOf(), pos(), sheet(), slotOf(), tileId()

### Community 46 - "Part Two (`17b-part2.js`) works by wrapping"
Cohesion: 0.28
Nodes (9): spawn(), spawnAtEdge(), spawnGroup(), tierMul(), helperAI(), hazDraw(), p2Ents(), rnMaxT() (+1 more)

### Community 48 - "offline.js"
Cohesion: 0.52
Nodes (6): dlShow(), dlToast(), dlWatch(), go(), onTitle(), safe()

### Community 49 - "blob"
Cohesion: 0.33
Nodes (6): blob(), cloudBank(), house(), row(), snowCap(), wash()

### Community 51 - "17h-gear.js"
Cohesion: 0.70
Nodes (4): ghDebt(), ghHit(), ghS(), ghTick()

## Knowledge Gaps
- **85 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `engine/ (was engine.js)` connect `engine/ (was engine.js)` to `04-boss-intro-relics-aspects.js`, `17b-part2.js`, `01-helpers.js`, `15-sprites-bodies-portraits.js`, `06-loot-powers.js`, `11-battle-start-spawns-hits-kills.js`, `08-ranks-mark-adx-credits-savecode.js`, `17-elites-bounties-tally-renown.js`, `17g-challenge.js`, `01-setup-save-ui.js`, `13-brutal-helpers-update-win-lose.js`, `10-growth-flows.js`, `09-script-scenes-cine.js`, `16-hub-title-draw-depths.js`, `17j-foes.js`, `03-satchel-forge-notebook-settings.js`, `02-title-hub.js`, `18-trailer-loop.js`, `Part Two (`17b-part2.js`) works by wrapping`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 53 inferred relationships involving `engine/ (was engine.js)` (e.g. with `decor()` and `ground()`) actually correct?**
  _`engine/ (was engine.js)` has 53 INFERRED edges - model-reasoned connections that need verification._
- **Should `art-hq.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0500413564929694 - nodes in this community are weakly interconnected._
- **Why does `askSteps()` connect `dev.js` to `07-reactions.js`, `18-trailer-loop.js`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `makeInst` be split into smaller, more focused modules?**
  _Cohesion score 0.07667525773195877 - nodes in this community are weakly interconnected._
- **Should `cinema.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07027027027027027 - nodes in this community are weakly interconnected._
- **Should `04-boss-intro-relics-aspects.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05593607305936073 - nodes in this community are weakly interconnected._