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
