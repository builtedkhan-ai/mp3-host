/* PART TWO: battle-area tables for the places in art-p2b.js (acts XXV-XXVIII). Same pattern as 17c-part2-areas.js:
   Object.assign(AREA_DECOR,{...}); Object.assign(DARK,{...}); Object.assign(ATM,{...}); etc. Owned by the acts XXV-XXVIII writer.
   Areas: kagate (the flags inside the Collegium gate; the academy's own place, its battle floor is drawn in art-p2b.js),
   examhall (the new exam hall, the long hall of desks). The classroom and yard scenes use the academy's kaclass/kayard.
   Lit props (p2bcandle, p2bplate) are listed in ASC.art.p2Lit and get their light from the lightPass wrapper in 17c. */
Object.assign(AREA_DECOR,{
  kagate:['p2bivy','p2bbanner','p2bivy','p2bcandle','p2bbanner','p2bivy'],
  examhall:['p2bdesk','p2bchair','p2bdesk','p2bplate','p2bcandle','p2bchair']});
Object.assign(DARK,{kagate:.3,examhall:.5});
Object.assign(ATM,{
  kagate:{fog:'#e8d0a8',fa:.1,m:'#fff0c8',mk:'dust',mn:14},
  examhall:{fog:'#7a6048',fa:.12,m:'#ffe8c0',mk:'dust',mn:24}});
Object.assign(AREA_MUS,{kagate:'streets',examhall:'streets'});
