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
