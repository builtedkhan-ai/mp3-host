# story/a3/ (was story/a3.js)

Story part a3: chapters c15-c24 (Act III end, Act IV), side jobs, pit circuit p3 "Unmasked".
`tools/build.js` joins the `.js` files here in name order, with nothing between them, byte-for-byte the old
`a3.js`. It is ONE object literal pushed onto `ASC.parts`, split by chapter: a part alone is not valid JS.
Keep each chapter `{...},` whole inside one part. `01` opens the object (cast, bosses); `07` closes it.

`01-cast-bosses` · `02-c15-c16` (opens `chapters:[`) · `03-c17-c18` · `04-c19-c20` · `05-c21-c22` · `06-c23-c24` · `07-jobs-pits`
