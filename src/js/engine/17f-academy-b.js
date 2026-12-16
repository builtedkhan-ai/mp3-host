/* the academy opening (second writer): battle-area tables for the places in art-academy-b.js. Same pattern as 17c.
   Areas: kbunder (below the bottom stair), kbculvert (Culvert Five), kbproving (the Proving Court), kbstair (the bell tower).
   Props per area, how dark, fog and motes, music, and light from the lit props (ART.kbLit). Nothing older is edited. */
Object.assign(AREA_DECOR,{
  kbunder:['kbcage','kbstraw','kbbones','kbsconce','kbstraw','kbcage','kbbones'],
  kbculvert:['kbgrate','kbbricks','kbwalllamp','kbgrate','kbbricks','kbwalllamp'],
  kbproving:['kbpennant','kbbench','kbchain','kbpennant','kbbellpost','kbbench'],
  kbstair:['kbwarden','kbrubble','kbrope','kbrubble','kbwarden']});
Object.assign(DARK,{kbunder:.42,kbculvert:.4,kbproving:.12,kbstair:.46});
Object.assign(ATM,{
  kbunder:{fog:'#5a4030',fa:.16,m:'#ffd8a0',mk:'dust',mn:26},
  kbculvert:{fog:'#5a5478',fa:.18,m:'#e0d8ff',mk:'dust',mn:14},
  kbproving:{fog:'#f0dcb8',fa:.08,m:'#fff4d8',mk:'dust',mn:18},
  kbstair:{fog:'#6a645a',fa:.14,m:'#ffe6b0',mk:'dust',mn:30}});
Object.assign(AREA_MUS,{kbunder:'under',kbculvert:'under',kbstair:'under'});
/* light from the lit props in these places: borrowed lamp/torch entries, there only while the light pass runs */
lightPass=(function(o){return function(k,sx,sy){
  const LT=(window.ASC&&ASC.art&&ASC.art.kbLit)||null;let add=null;
  if(B&&LT&&B.decor&&B.q&&/^kb/.test(B.q.area||'')){add=[];for(const d of B.decor){const l=LT[d.t];if(!l)continue;const s2=d.s*l[1];add.push({t:l[2],x:d.x,y:d.y-l[0]*d.s+50*s2,s:s2})}
    for(const a of add)B.decor.push(a)}
  try{return o(k,sx,sy)}finally{if(add&&add.length)B.decor.splice(B.decor.length-add.length,add.length)}}})(lightPass);
