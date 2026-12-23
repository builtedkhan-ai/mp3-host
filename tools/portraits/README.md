# Portrait fixes (Dec 15, 2026)

The 63 portraits in `src/assets/img/portraits` came from the Flare Portrait Packs (Justin Nichol, CC-BY-SA 3.0), blended and relit. Several came out deformed or too alike.

## Flagged
Deformed: marrow, a9_sabe, a8_lio, a1_tilda (odd faces).
Wrong for the story: pia (story says 12, portrait looks adult), ama (circlet and armour copy a10_seren; story: healer in a hood).
Look-alike groups (same face and/or same clothes):
- calloway, odile, a2_sal, a4_ashe (white hair, same black fur collar and kimono)
- a1_clerk, a1_coat, a3_ottie (same young woman)
- a1_ambery, a2_clerk, a1_pit_marl, a7_daws (same face, same green robe)
- a1_pit_cinder, marrow, a9_sabe (same undercut face)
- a10_seren, ama (same circlet)
- a2_kettle, varga, a1_pit_pennies (same fur collar)
- a3_pit_hask, a4_tuck (same face and outfit)
- a2_driver, a2_warden (same armour)
- a2_mosse, a4_haig, a3_pit_gant (long grey hair and beard)
- a2_lamp, a3_pit_liesl, a9_orrel, pia (long black hair)

Batch 1 (grid-prompt-1.txt, 3x3, read left to right, top to bottom):
marrow, a9_sabe, a8_lio, pia, calloway, ama, a1_tilda, a1_clerk, a4_ashe.

## Image generator
No image model could be reached from the cloud computer on Dec 15, 2026 (Hugging Face, the free image APIs and model download sites are blocked by its network). New art comes from Z generating the grid in an image app. Record the app and its terms here when a picture is used.

## Cutting a grid in
`python3 tools/portraits/slice.py grid.png [--ids ...] [--tol 26]` splits the 3x3 grid on its dark gaps, turns the flat background transparent, places the head like the old portraits and writes 576x576 webp files into `src/assets/img/portraits`. Then `node tools/build.js` and check dialogue and comic panels at phone size.

## Touch-up pass, Dec 15, 2026 (what went live)
The image-app route gave generic AI faces, so Z chose "just touch up". The game's portraits were all blended from the 35 Flare portraits (flare-game repo, mods/fantasycore/images/portraits, Justin Nichol, CC-BY-SA 3.0), which is why so many share a face. Seven of those paintings had never been used, so the worst faces were remade from them, same artist and style:
- marrow <- female14, hair painted white-grey (marrow_hair.py), cropped closer
- a9_sabe <- female13
- a8_lio <- male04 (a young boy, fits the interpreter)
- pia <- female11 (a kid with goggles and a green scarf, her canon scarf)
- ama <- female12 (white robes and staff; no longer shares Seren's circlet)
- a1_tilda <- female04, elf ears painted out (tilda_ears.py)
- a4_ashe <- female15 (scholar with a light in her hand)
- a1_coat <- female10 (girl in a fur coat; no longer a copy of Mrs. Fenn)
remake.py rebuilds them (mild colour grade, 576px). All 35 Flare portraits are now used, so the remaining look-alike groups need hand edits to hair, clothes and features.

## Touch-up pass 2 (look-alike groups)
- calloway: hair made grey, black fur collar removed (calloway_grey.py), so she no longer matches Odile and Sal.
- a2_warden: mirrored, blue gear made brown leather, so he no longer matches the driver (Ruddock).
- a3_ottie: mirrored, top made plum, so she no longer matches Mrs. Fenn.
- a3_hale: mirrored, silver plate made bronze, so he no longer matches Penhallow.
- a2_clerk: mirrored, green coat made slate blue, so he no longer matches Mr. Ambery.
- Script: clothes_recolor.py (colour change only inside a clothing mask; face and hair kept).
- Not changed: Slake (his base painting has a faint second eye on one cheek; recolours came out patchy), Sal, Fenn hair (recolours looked muddy), Mirror/Me and Senn (meant to look alike).
- Checked: JustinNichol/questquest and fiveheroes on GitHub (CC-BY 4.0) are chibi/full-body art, not a style match; Flare devlab portraits are photos of real people, not usable.
- a1_tilda: the cut-off ear on the left was filled with hair mirrored from her right side (tilda_ear_fill.py).

## Part Two (Dec 16, 2026): twelve new faces, built from scratch
All 35 Flare paintings were already used, no image model can be reached here, and the free painted portrait sets found on GitHub did not fit (Naev's are cartoon sci-fi composites, Wesnoth's are GPL only, Grumbel's Adonthell set is the same cartoon base). So the twelve Part Two faces (`p2_tamsin`, `p2_mercer`, `p2_sallow`, `p2_crane`, `p2_ulla`, `p2_brannoch`, `p2_oke`, `p2_fen`, `p2_maud`, `p2_hester`, `p2_pruner`, `p2_keeper`) are new pictures made for this game:

1. **Bodies and faces**: MakeHuman base mesh, modifier targets (age, sex, weight, face shape, expressions) and the high-poly eyes with their iris texture, from github.com/makehumancommunity/makehuman (`makehuman/data`), released **CC0** by Data Collection AB, Joel Palmius and Jonas Hauquier (see LICENSE.ASSETS.md there). Lips, eyelid, ear and face masks for the skin shader: github.com/makehumancommunity/mpfb2 (`src/mpfb/data/textures`), **CC0** (LICENSE.ASSETS.md there).
2. **Hair, brows, lashes, beards, fur, clothes, props**: made in code (`p2/specs.py`, `p2/geo.py`): strands grown over the scalp and clothes as offset shells of the body. Nothing outside is used.
3. **Render**: Blender 5.3 as the pypi package `bpy` (GPL software; its output is ours), Cycles, three area lights (`p2/render.py`).
4. **Paint-over** (`p2/paint.py`): colour grade, painter's accents (eye sockets, cheeks, lips, scars), Gaussian Kuwahara strokes (pypi `pykuwahara`, MIT) finer on the face, brush marks along the form (OpenCV), soft painted edge, 576x576 webp.

Rebuild: a Python venv with `bpy numpy scipy pillow pykuwahara opencv-contrib-python-headless`, a checkout of makehuman (set `MHDATA` to its `makehuman/data`) and of mpfb2 (set `MPFBTEX` to `src/mpfb/data/textures`), then
`python tools/portraits/p2/render.py <rdir> [id ...]` (RES=1152 SAMPLES=32 by env) and
`python -I tools/portraits/p2/paint.py <rdir> src/assets/img/portraits [id ...]`.
Looks follow the `cast` block of `src/js/story/a16.js`. Credits: the game's Credits sheet (portraits card) and the header of `src/js/sprites/portraits.js`.

Fight bodies for six of them (`p2_tamsin`, `p2_mercer`, `p2_crane`, `p2_ulla`, `p2_brannoch`, `p2_oke`) are baked by `tools/cast-bodies/bake.py` from Flare's avatar layers (flarerpg.org, github.com/flareteam/flare-game, **CC-BY-SA 3.0**, Clint Bellanger and the Flare team, already in the credits), with new outfit, weapon and colour combinations listed at the end of `tools/cast-bodies/outfits.json`.


## Academy opening (Dec 16, 2026): five more faces
`ka_kestrel`, `ka_coyle`, `ka_thorne`, `ka_haddow`, `ka_langley`, made the same way as the Part Two faces (MakeHuman CC0 mesh, Blender render, painted in code). Specs are at the end of `p2/specs.py`; looks follow the `cast` block of `src/js/story/academy-a.js`. Nothing outside is used beyond the sources listed above.

## Academy faces repainted (Dec 16, 2026): public-domain oil paintings
Z found the five MakeHuman academy faces looked like clay dolls. They were replaced with real oil portraits from the National Gallery of Art, Washington, open access (released CC0, so free for a published game; credited anyway). Chosen from the NGA open data (github.com/NationalGalleryOfArt/opendata, `objects.csv` + `published_images.csv`, open-access paintings searched by their written descriptions), images taken from the NGA IIIF server (`api.nga.gov/iiif/<uuid>/...`).
- ka_kestrel <- Thomas Eakins, *Annie C. Lochrey Husson*, c. 1905 (object 43674)
- ka_coyle <- Thomas Eakins, *Rear Admiral George W. Melville*, 1905 (object 72164)
- ka_thorne <- Pieter Claesz Soutman, *A Young Man Holding a Staff*, 1640 (object 151105)
- ka_haddow <- Anthony van Dyck, *Head of a Young Man*, c. 1617/1618 (object 42394)
- ka_langley <- Giuseppe Ghislandi, *Portrait of a Young Man*, after 1720 (object 243)

`nga/` holds the scripts: `cut.py` (background colour model), `mask2.py` with `poly.json` (hand-traced outline per painting; hair edges decided by colour against the background), `final.py` (drop stray flecks, calm worn paint low on the van Dyck coat, mild grade like `remake.py`, square crop with the head near the top like Part 1, 576px). Not mirrored. The old MakeHuman specs for these five stay in `p2/specs.py` but are no longer used.

## Langley and Coyle from Justin Nichol's free art (Dec 16, 2026)
Z wanted the academy faces closer to Part 1's painted look. All 35 Flare paintings are already in use, so Justin Nichol's other free work on OpenGameArt was checked, and Z picked two (both **CC-BY-SA 3.0**, same licence as the Flare packs):
- `ka_langley` <- *Prince/Warrior Graphic* (Haldric), opengameart.org/content/princewarrior-graphic. Kept as painted, not recoloured.
- `ka_coyle` <- *Joni, the drunkard*, opengameart.org/content/joni-the-drunkard (Drunkard-1.png, 500x625). Coyle is bald with a grey beard, so `nichol/bald.py` removes the top hair, paints a shaded scalp (colours sampled from the forehead, light from the upper left, brush noise), keeps short side hair, greys the beard salt-and-pepper, then crops 420px square at (38, 64) and scales to 576.

The other three academy faces stay NGA paintings (below).
- Source: haldric.png (1500x1500, plain light-grey background).
- `nichol/cut.py <source.png> <out.png> x0 y0 size`: flood-fills the grey from the edges, un-blends it from edge pixels (no light halo), mild grade like the other faces, 576px. Langley used crop `411 71 540` on a 0.8-scale copy of the source (1193px wide, the painting's left edge at x=161), so the head sits near the top like Part 1.

## Later academy faces (Dec 23, 2026)
ka_corbel, ka_nell, ka_cass and ka_quietman come from "30 painted portraits" by Snabisch on OpenGameArt (opengameart.org/content/30-painted-portraits, CC0): 256px crops of public-domain Diego Velázquez paintings (female_02, female_05, female_01, male_09). `vel/cut.py src out [copper]` cuts them out with OpenCV GrabCut (pip opencv-python-headless), fades the clothing at the bottom, regrades and places them at 576px like the other academy faces; `RBG=x,y` marks a top-right patch as background when the cut keeps some. The NGA and Wikimedia hosts could not be reached from the cloud computer that day.
