/* ================= HUB / TITLE DRAW ================= */
function drawHub(){
  tryDraw(()=>art.bg('hub',g,W,H,T,{}));
  if(!P)return;tryDraw(()=>hk('hubDraw',g,W,H));
  if(!_dc.hubT||T-_dc.hubT>.5){const pr=document.querySelector('#hub .prof'),mn=document.querySelector('#hub .menu');_dc.hubTop=pr?pr.getBoundingClientRect().bottom:90;_dc.hubBot=mn?mn.getBoundingClientRect().top:H*.66;_dc.hubT=T}
  if(W>H*1.25){ // landscape: panels sit on the right, Ren stands on the open left side
    const pw=Math.min(470,W*.6)+24,lw=W-pw;drawHubRen(lw/2,H*.1,H,lw*.98);return}
  drawHubRen(W/2,_dc.hubTop,_dc.hubBot);
}
/* Hub: Ren as his painted portrait (the same art as the story scenes), backlit, with his motes drifting up. */
function drawHubRen(x,top,bot,maxW){
  if(!hasPort('me'))return false;const o=portImg('me');if(!o)return true;
  const room=Math.max(90,bot-top);
  const sz=Math.min(maxW||W*.96,room*1.06,640),bottom=bot+sz*.08,br=1+Math.sin(T*1.3)*.005,cy=bottom-sz*.5;
  g.save();
  let gr=g.createRadialGradient(x,cy,0,x,cy,sz*.62);gr.addColorStop(0,'rgba(143,233,255,.16)');gr.addColorStop(.5,'rgba(90,150,200,.07)');gr.addColorStop(1,'rgba(90,150,200,0)');
  g.fillStyle=gr;g.fillRect(x-sz,cy-sz*.7,sz*2,sz*1.4);
  g.translate(x,bottom);g.scale(br,br);
  g.globalAlpha=.4;g.drawImage(o.d,-sz/2+sz*.014,-sz+sz*.01,sz,sz);g.globalAlpha=1;
  g.drawImage(o.c,-sz/2,-sz,sz,sz);
  g.restore();
  // his motes: small, slow, rising past him
  const t=ASC.fxTex&&ASC.fxTex('circle_05','#8fe9ff');
  if(t){g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const sp=.5+((i*37)%11)/11,q=(T*.07*sp+i/14)%1,px=x+Math.sin(i*2.3+T*.4*sp)*sz*.36+(i%2?1:-1)*sz*.1*q,py=bottom-q*sz*.95,r=(5+(i%4)*2.5)*(1-q*.4);
      g.globalAlpha=Math.min(1,q*5)*(1-q)*.75;g.drawImage(t,px-r,py-r,r*2,r*2)}
    g.restore()}
  // let the bottom of the portrait sink into the menu panel
  gr=g.createLinearGradient(0,bot-sz*.12,0,bot+4);gr.addColorStop(0,'rgba(14,15,18,0)');gr.addColorStop(1,'rgba(14,15,18,.85)');g.fillStyle=gr;g.fillRect(0,bot-sz*.12,W,sz*.12+4);
  return true}
function drawTitle(){tryDraw(()=>art.bg('title',g,W,H,T,{}))}


/* ================= ENDGAME: the Depths, Bounties, the Open Tally, Renown =================
   Long-term play. The Depths is an endless descent with risk you choose; bounties refresh daily;
   the Open Tally is a weekly gauntlet; Renown keeps growing after level 100. */
/*STX*/const STX={smT:'Smooth mode',smD:'Less detail and fewer sparks, so fights stay smooth on older or busy phones.',auto:'Detail lowered so the fight runs smoothly. Smooth mode is in Settings.',
  scT:'Save code',scD:'Move your progress to another copy of the game, like the Home Screen app.',scCopy:'Copy',scLoad:'Load',
  scCopyN:'This code is your whole save. Copy it, open the other copy of the game, go to Settings, Save code, Load, and paste it.',
  scCopied:'Copied. Now paste it in the other copy of the game.',scSel:'Press and hold the code, then Select All and Copy.',
  scLoadN:'Paste a save code here. It replaces the progress in this copy of the game.',scLoadB:'Load this save',
  scBad:'That code did not work. Copy the whole code and try again.',scOk:n=>`Save loaded: ${n}. Welcome back.`,scSure:'Tap again to replace this save.',
  scNone:'No save yet. Start a game first.',
  nsT:'Naswar tin',nsD:'A pinch under the lip. Heals 60% of your health over 6 seconds, and you cast 15% faster while it kicks in.',nsCarry:(n,m)=>`Carrying ${n}/${m}.`,
  nsNone:'No naswar left. The market sells it.',nsBusy:'Still working on the last pinch.',nsPop:'Naswar!'};/*STX_END*/
/*FG*/const FG={forge:'Forge',coin:'Coin',dust:'Seam dust',codex:'Codex of Aspects',atk:'attack',hp:'health',
  reroll:'Re-roll a bonus',rerollN:'Pick one bonus to change. You get two new choices, and you can still keep the old one. After the first re-roll, only that same bonus can be re-rolled on this item.',
  cost:(g,d)=>`Cost: ${g} coin + ${d} Seam dust`,fixed:'fixed',great:'great roll',keepOld:'Keep',pick:'Pick one:',
  aspect:'Aspect',noAsp:'No aspect on this item.',lowR:'Only Epic or better gear can hold an aspect.',
  imprintN:'Imprint an aspect from your Codex. It replaces the one this item has.',
  codexEmpty:'Your Codex is empty. Salvage a Legendary or Mythical item to learn its aspect.',
  salvage:'Salvage',salvageFor:n=>`Salvage for ${n} Seam dust`,learns:n=>`Salvaging this teaches you: ${n}`,
  salvageAll:n=>`Salvage all Common and Uncommon (${n})`,learned:n=>`Aspect learned: ${n}`,got:n=>`+${n} Seam dust`,
  unknown:'Not found yet. Look for it on Legendary or Mythical gear.',
  codexN:'Legendary and Mythical gear rolls an aspect: a power that changes how your bolts work. Salvage the item to keep its aspect here forever, then imprint it onto any Epic or better gear in the Forge. The same aspect twice does not stack. While someone is watching you, you hold your aspects back.',
  blocked:'Warded',sure:'Tap again to salvage. It is gone for good.',worn:'worn',back:'Back'};/*FG_END*/
/*DT*/const DT={
 depths:'The Depths',bounties:'Bounties',
 dIntro:'Under Culvert Nine the seam keeps going down. Nobody measures anything down here. Each floor, you choose how dangerous the next one is. The deeper you go, the better it pays.',
 dLocked:'Odile says the old culverts go further down than the maps do. Not yet.',
 dBest:'Deepest floor: {n}',dRuns:'Descents: {n}',dStart:'Start at floor {n}',dFloor:'Floor {n}',dBossFl:'Floor {n} · a warden of the deep waits here',
 dChoose:'Three cuts lead down. Pick one.',dLeave:'Climb out',dTake:'Go down',dCalm:'Quiet cut. No changes.',
 dReward:'+{n}% XP and coin · +{l}% loot luck',dCleared:'Floor {n} cleared · +{g} coin',dOver:'The Depths spat you out on floor {n}. Deepest ever: {b}.',
 dOut:'You climbed out at floor {n}. Deepest ever: {b}.',dNew:'New deepest floor: {n}',dCkpt:'Every fifth floor is a landing. You can start from any landing you have reached.',
 dNoPot:'Dry Throat: no tonics down here.',dPot:'Tonics carried: {n}. They do not refill between floors.',
 bIntro:'Odile keeps a second board for regulars. Three notices a day. They come down at midnight whether you did them or not.',
 bClaim:'Claim',bDone:'Claimed',bAll:'All three done today: a Reliquary cache.',bNew:'New notices in {h}h',bToast:'Bounty done: {t}',bGot:'+{g} coin and a cache',
 bk_kill:'Put down {g} creatures',bk_elite:'Put down {g} champions',bk_boss:'Beat {g} bosses',bk_streak:'Reach a {g}-kill streak',bk_floor:'Clear {g} floors of the Depths',
 bk_job:'Finish {g} jobs',bk_cache:'Open {g} caches',bk_coin:'Earn {g} coin from fights',bk_crit:'Land {g} critical hits',bk_skill:'Use skills {g} times',
 tName:'The Open Tally · week of {n}',tBlurb:'A new card every week. Five bouts, no rest between rounds that matters. Purse, a Reliquary cache, and a name the crowd will shout.',
 tIntro:'The caller reads the card twice, because nobody believes it the first time.',tTitle:'Open Tally champion',tEnter:'Enter',
 rn:'Renown {n}',rnNote:'Past level 100, experience turns into Renown. Each Renown gives +0.5% attack and health, and 1 point to spend below.',rnUp:'Renown {n}! You have points to spend in the Notebook.',
 m_swarm:['Swarming','50% more enemies'],m_brutal:['Brutal','Enemies hit 40% harder'],m_thick:['Ironhide','Enemies have 50% more health'],
 m_hasty:['Frenzied','Enemies move 30% faster'],m_elite:['Champions','Far more champions'],m_dark:['Lightless','The dark presses in'],
 m_blood:['Bloodless','No health orbs'],m_volatile:['Volatile','Enemies burst when they die'],m_glass:['Glass','You deal 40% more and take 60% more'],
 m_dry:['Dry Throat','Tonics cannot be used'],m_bounty:['Gilded','Coin from kills doubled'],m_fortune:['Fortune','+60% loot luck'],m_haste:['Quickened','Your skills recharge 30% faster']
}/*DT_END*/;
const fmt=(s,o)=>String(s).replace(/\{(\w+)\}/g,(_,k)=>o&&o[k]!=null?o[k]:'');
const DMODS={
 swarm:{r:25,count:1.5},brutal:{r:30,dmg:1.4},thick:{r:30,hp:1.5},hasty:{r:25,spd:1.3},elite:{r:35,eliteP:.22},dark:{r:15,dark:.1},
 blood:{r:20,noOrbs:1},volatile:{r:30,volatile:1},glass:{r:20,patk:1.4,taken:1.6},dry:{r:20,noPot:1},
 bounty:{r:0,goldM:2,good:1},fortune:{r:0,luck:60,good:1},haste:{r:0,cdr:.3,good:1}};
const DM=()=>(B&&B.q&&B.q.mods)||null;
const dmv=(k,d)=>{const m=DM();return m&&m[k]!=null?m[k]:d};
const D_AREAS=['sewer','mine','city','swamp','hall','tower','rift'];
const D_POOL=[['slime','bat','spider','goblin'],['bat','spider','wolf','goblin','archer'],['wolf','goblin','archer','wraith','golem','spider'],['wraith','knight','mage','golem','spider','ogre'],['wraith','knight','mage','drake','ogre','golem','archer']];
const dTier=f=>1.4+.42*f;
function dState(){P.dp=P.dp||{best:0,runs:0};return P.dp}
const dOpen=()=>LGC(P.ch)>=4||P.lv>=8;
function dBosses(f){const ids=Object.keys(BOSS);const a=f<=10?'a1_':f<=25?'a2_':'a3_';const l=ids.filter(k=>k.startsWith(a)&&!/_b$/.test(k));return l.length?l:ids}
function dMakeMods(keys){const m={keys,hp:1,dmg:1,spd:1,count:1,eliteP:0,r:0};for(const k of keys){const d=DMODS[k];for(const x in d){if(x==='r'||x==='good')continue;if(typeof d[x]==='number'&&['hp','dmg','spd','count','patk','taken','goldM'].includes(x))m[x]=(m[x]||1)*d[x];else m[x]=(m[x]||0)+d[x]}m.r+=d.r}return m}
function dOptions(f){
  const bad=Object.keys(DMODS).filter(k=>!DMODS[k].good),good=Object.keys(DMODS).filter(k=>DMODS[k].good);
  const base=1+(f>=8?1:0)+(f>=20?1:0)+(f>=40?1:0);
  const pick=(n)=>{const l=bad.slice().sort(()=>Math.random()-.5).slice(0,n);if(Math.random()<.35)l.push(good[Math.floor(Math.random()*good.length)]);return l};
  const ns=f<5?[0,1,2]:[Math.max(1,base-1),base,base+1];
  return ns.map(n=>dMakeMods(n?pick(n):[]));
}
function dWaves(f){
  const pool=D_POOL[Math.min(D_POOL.length-1,Math.floor(f/8))],nw=Math.min(5,3+Math.floor(f/12)),ws=[];
  for(let i=0;i<nw;i++){const g=[],nt=1+(Math.random()<.6?1:0)+(f>15&&Math.random()<.4?1:0);
    for(let j=0;j<nt;j++)g.push([pool[Math.floor(Math.random()*pool.length)],Math.min(12,3+Math.round(f*.12)+i)]);
    if(i===nw-1&&f>=3)g.push([pool[Math.floor(Math.random()*pool.length)],1,'elite']);ws.push(g)}
  return ws;
}
function openDepths(){
  if(!dOpen()){sheet(DT.depths,`<p style="font-style:italic;color:var(--dim)">${esc(DT.dLocked)}</p>`);return}
  const s=dState(),lands=[1];for(let f=6;f<=s.best+1;f+=5)lands.push(f);
  sheet(DT.depths,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(DT.dIntro)}</p>
   <div class="card"><div class="tx"><b>${esc(fmt(DT.dBest,{n:s.best}))}</b><small>${esc(fmt(DT.dRuns,{n:s.runs}))} · ${esc(DT.dCkpt)}</small></div></div>`+
   lands.slice().reverse().slice(0,6).map(f=>`<div class="card"><div class="tx"><b>${esc(fmt(DT.dStart,{n:f}))}</b><small>${esc(fmt(DT.dPot,{n:P.pot}))}</small></div><button class="btn p" data-df="${f}">${esc(DT.dTake)}</button></div>`).join(''),
   b=>b.querySelectorAll('[data-df]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();s.runs++;save();dChoose(+x.dataset.df)})));
}
function dModHtml(m){if(!m.keys.length)return `<small>${esc(DT.dCalm)}</small>`;
  return m.keys.map(k=>{const t=DT['m_'+k];return `<small style="display:block;color:${DMODS[k].good?'#9be58a':'#ffb08a'}"><span style="font-weight:700">${DMODS[k].good?'▲':'▼'} ${esc(t[0])}</span> · ${esc(t[1])}</small>`}).join('')}
function dChoose(f){
  SC=null;if(mode!=='hub'){setMode('hub');au.music('hub')}refreshHub();
  const opts=dOptions(f),boss=f%5===0;
  const leave=()=>{const s=dState();toHub(fmt(DT.dOut,{n:f-1,b:s.best}))};
  sheet(fmt(DT.dFloor,{n:f}),`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(boss?fmt(DT.dBossFl,{n:f}):DT.dChoose)}</p>`+
    opts.map((m,i)=>`<div class="card"><div class="tx">${dModHtml(m)}<small style="color:#ffd27a;margin-top:4px;display:block">${esc(fmt(DT.dReward,{n:m.r,l:Math.round(m.r/2+(m.luck||0))}))}</small></div><button class="btn p" data-o="${i}">${esc(DT.dTake)}</button></div>`).join('')+
    `<div class="bcol" style="margin-top:10px"><button class="btn" id="dLeave">${esc(DT.dLeave)}</button></div>`,
    b=>{b.querySelectorAll('[data-o]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();dFloor(f,opts[+x.dataset.o])}));b.querySelector('#dLeave').addEventListener('click',()=>{sheetLock=null;leave()})},leave);
}
function dFloor(f,m){
  const boss=f%5===0,area=D_AREAS[Math.floor((f-1)/3)%D_AREAS.length],bl=dBosses(f);
  const q={name:fmt(DT.dFloor,{n:f}),depth:f,area,tier:dTier(f),mission:boss?'boss':'clear',canLose:1,mods:m,
    waves:boss?[dWaves(f)[0]]:dWaves(f),boss:boss?bl[Math.floor(Math.random()*bl.length)]:null,tip:m.keys.map(k=>DT['m_'+k][0]).join(' · ')};
  startBattle(q,won=>{
    const s=dState();
    if(!won){s.best=Math.max(s.best,f-1);save();toHub(fmt(DT.dOver,{n:f,b:s.best}));return}
    const nb=f>s.best;s.best=Math.max(s.best,f);
    const g=Math.round((30+f*14)*(1+m.r/100));P.gold+=g;bty('floor');
    if(boss){P.box=P.box||{};const bx=f%25===0?'gild':f>=15?'reliq':'lock';P.box[bx]=(P.box[bx]||0)+1}
    save();au.sfx(nb?'rankup':'coin');toast(nb?fmt(DT.dNew,{n:f}):fmt(DT.dCleared,{n:f,g}));
    dChoose(f+1);
  },{retry:null});
}

