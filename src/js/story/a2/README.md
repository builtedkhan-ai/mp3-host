# story/a2/ (was story/a2.js)

Story part a2: Act II "Below the Line" (c7-c12) and the start of Act III (c13-c14), side jobs, pit circuit p2.
`tools/build.js` joins the `.js` files here in name order, with nothing between them, byte-for-byte the old
`a2.js`. It is ONE object literal pushed onto `ASC.parts`, split by chapter: a part alone is not valid JS.
Keep each chapter `{...},` whole inside one part. `01` opens the object (cast, bosses); `06` closes it.

`01-cast-bosses` · `02-c7-c8` (opens `chapters:[`) · `03-c9-c10` · `04-c11-c12` · `05-c13-c14` · `06-jobs-pits`
