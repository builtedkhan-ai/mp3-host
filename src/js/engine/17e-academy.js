/* the academy opening (lead): the drill construct enemy and the battle-area tables for the places in art-academy.js.
   Same pattern as 17c-part2-areas.js. Areas: kayard (drill yard, bright), kapens (pens under the yard), kacellar (kitchen cellar).
   Lit props here (kabrazier, kawall, kacoal) add to ART.p2Lit, which the Part Two light pass already reads. */
Object.assign(EN,{
 /* a brass drill construct: wound up by the drill master, walks at you and swings a weighted arm. Early-game strength. */
 kadrill:{hp:42,dmg:8,spd:88,r:15,xp:8,gold:1,ai:'melee',s:.95,draw:'golem'}
});
Object.assign(AREA_DECOR,{
  kayard:['karing','karack','kabench','kapost','karing','kabrazier','kabench'],
  kapens:['kastraw','katrough','kachain','kabones','kastraw','kawall','kachain'],
  kacellar:['kabarrel','kasack','kacoal','kashelf','kabarrel','kasack','kawall']});
Object.assign(DARK,{kayard:.3,kapens:.7,kacellar:.64});
Object.assign(ATM,{
  kayard:{fog:'#e0d0b0',fa:.1,m:'#fff0d0',mk:'dust',mn:22},
  kapens:{fog:'#3a3a40',fa:.2,m:'#c8d4e0',mk:'dust',mn:20},
  kacellar:{fog:'#5a3020',fa:.16,m:'#ffa060',mk:'ember',mn:18}});
Object.assign(AREA_MUS,{kayard:'streets',kapens:'under',kacellar:'under'});
