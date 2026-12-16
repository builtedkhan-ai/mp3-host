/* PART TWO: battle-area tables for the places in art-p2b.js (acts XXV-XXVIII). Same pattern as 17c-part2-areas.js:
   Object.assign(AREA_DECOR,{...}); Object.assign(DARK,{...}); Object.assign(ATM,{...}); etc. Owned by the acts XXV-XXVIII writer.
   Areas: collegium (the quad on the hill), classroom (the tiered room), examhall (the long hall of desks). Lit props
   (p2bcandle, p2bplate) are listed in ASC.art.p2Lit and get their light from the lightPass wrapper in 17c. */
Object.assign(AREA_DECOR,{
  collegium:['p2bivy','p2bbanner','p2bivy','p2bcandle','p2bbanner','p2bivy'],
  classroom:['p2bdesk','p2bdesk','p2bboard','p2bcandle','p2bdesk'],
  examhall:['p2bdesk','p2bchair','p2bdesk','p2bplate','p2bcandle','p2bchair']});
Object.assign(DARK,{collegium:.3,classroom:.42,examhall:.5});
Object.assign(ATM,{
  collegium:{fog:'#e8d0a8',fa:.1,m:'#fff0c8',mk:'dust',mn:14},
  classroom:{fog:'#a08868',fa:.1,m:'#fff2d0',mk:'dust',mn:28},
  examhall:{fog:'#7a6048',fa:.12,m:'#ffe8c0',mk:'dust',mn:24}});
Object.assign(AREA_MUS,{collegium:'streets',classroom:'streets',examhall:'streets'});
