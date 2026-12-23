/* ================= BATTLE ================= */
let B=null;
const keys={};
const joy={id:null,x0:0,y0:0,x:0,y:0};
let atkHeld=false;
/* Battle music by area: streets and docks, the dark places underground, the rest keep the game's own tracks. */
const AREA_MUS={docks:'streets',market:'streets',city:'streets',rooftop:'streets',office:'streets',court:'streets',archive:'streets',wall:'streets',
  sewer:'under',mine:'under',basin:'under',seam:'under',rift:'under',void:'under',swamp:'under'};
  Object.assign(AREA_MUS,{calder:'streets',ironrow:'streets',weighhouse:'streets',epilogue:'streets',shaft:'under',deep:'under',hollow:'under'});
function areaTrack(a){return AREA_MUS[a]||'battle'}
const MISSION_TXT={survive:'Survive',hold:'Hold the circle',escape:'Get out',protect:'Keep them alive',clear:'',boss:'',duel:''};
function startBattle(q,onEnd,opt){
  opt=opt||{};if(q&&q.out){AW=q.out.w;AH=q.out.h}else{AW=1000;AH=1300} // outings.js: a walking area is bigger
  const mh=maxHp();
  const mission=q.mission||(q.boss&&!(q.waves&&q.waves.length)?'boss':'clear');
  const cont=mission==='survive'||mission==='hold'||mission==='escape';
  B={q,onEnd,opt,mission,cont,t:0,en:[],live:[],eb:[],fx:[],loot:[],lootFx:[],tele:[],num:[],wave:-1,boss:null,ended:0,endT:0,slow:1,slowF:1,slowT:0,hitstop:0,shake:0,kills:0,xp:0,gold:0,maxCombo:0,combo:0,comboT:0,
    timer:cont?(q.time||60):0,susp:0,witness:q.witness||null,reason:'',hitSfx:0,spawnCd:0,
    p:{x:AW/2,y:mission==='escape'?AH-160:AH/2,vx:0,vy:0,hp:mh,max:mh,face:-Math.PI/2,dir:1,inv:0,castT:0,walk:0,slowT:0,lastMove:-Math.PI/2},
    cam:{x:AW/2,y:AH/2},decor:[],paused:false,banner:null,tipI:0,ad:{wt0:0,surge:0,pulls:0,spread:0,fast:0,hit:0,kt:0,k0:0,tt:[],pt:0,pw:(P&&P.adp&&P.adp.pw)?Math.min(1.4,Math.max(1,1+(P.adp.pw-1)*.6)):1}};
  if(mission==='hold')B.zone={x:AW/2,y:AH/2,r:190};
  if(mission==='escape')B.exit={x:AW/2,y:110,r:95};
  if(q.ally&&CAST[q.ally])B.helper={id:q.ally,x:B.p.x-60,y:B.p.y+30,vx:0,vy:0,face:1,cd:0,sw:-1,swT:0,walk:0};
  if(q.protect&&CAST[q.protect]){const hp=(400+(q.tier||1)*210)*(q.boss?2.5:1);B.prot={id:q.protect,x:AW/2+70,y:B.p.y+40,hp,max:hp,face:-1,walk:0,inv:0,wx:AW/2,wy:AH/2}}
  // load every new body this fight will need now, so nobody shows up as a loading shape
  cbPreQ(q);
  B.cam.x=B.p.x;B.cam.y=B.p.y;
  const rr=seeded((q.area||'x').length*977+(q.tier||1)*131);const types=AREA_DECOR[q.area]||['rock'];
  if(!q.out)for(let i=0;i<34;i++){const x=60+rr()*(AW-120),y=60+rr()*(AH-120);if(Math.hypot(x-AW/2,y-AH/2)<200||(B.exit&&Math.hypot(x-B.exit.x,y-B.exit.y)<140))continue;B.decor.push({x,y,t:types[Math.floor(rr()*types.length)],s:.8+rr()*.6})}
  B.decor.sort((a,b)=>a.y-b.y);
  setMode('battle');au.music(mission==='boss'||mission==='duel'?'bossEpic':areaTrack(q.area));
  $('boss').classList.add('hide');
  // spells
  const SP=ASC.spells&&typeof ASC.spells.create==='function'?ASC.spells:FBS;
  try{B.S=SP.create(spellApi())}catch(e){console.warn('spells',e);B.S=FBS.create(spellApi())}
  rlInit();B.kc=kitNew();kitBtn();
  for(const s of SPL()){const el=$('k_'+s.id);if(el)el.classList.toggle('locked',P.tier<s.tier)}
  if(B.witness&&(rmKnown()||(B.witness!=='crowd'&&(P.flags['seen_'+B.witness]||P.knows.includes(B.witness))))){B.seen=1;B.known=1;B.knew=!rmKnown();P.flags['seen_'+B.witness]=1;P.flags['seen_'+B.q.id]=1}
  show('susp',!!B.witness&&!B.known);show('prot',!!B.prot);
  {const rs=document.documentElement.style;rs.setProperty('--bars',((B.witness&&!B.known?1:0)+(B.prot?1:0))*40+'px');rs.setProperty('--bossh',(B.q.boss?44:0)+'px')}
  if(B.witness){$('suspL').textContent=(B.witness==='crowd'?'The crowd':(CAST[B.witness]?fillN(CAST[B.witness].name):'Someone'))+' is watching';}
  if(B.prot)$('protL').textContent=fillN(CAST[B.prot.id].name);
  atkHeld=false;joy.id=null;Object.keys(_dc).forEach(k=>{if(k!=='box')delete _dc[k]});
  const tips=[];
  if(!P.seenTut){tips.push('Drag on the left side to move','Hold CAST. The motes find targets on their own.');P.seenTut=1}
  if(B.known)tips.push(B.knew?fillN(CAST[B.witness].name)+' already saw what you can do. No need to hold back.':fillN(CAST[B.witness]?CAST[B.witness].name:'Everyone')+' has read your papers. No need to hold back.');else if(B.witness&&!P.flags._seenWit){tips.push('Someone is watching. Skills draw attention. If the bar fills, they see what you can really do.');P.flags._seenWit=1}
  if(mission==='hold')tips.push('Stay inside the circle. The clock only runs while you hold it.');
  if(mission==='escape')tips.push('Hold out until the way opens, then reach the exit.');
  if(mission==='protect'&&B.prot)tips.push('Keep '+fillN(CAST[B.prot.id].name)+' alive.');
  B.tips=tips;
  if(!q.out)setTimeout(()=>{if(B&&B.q===q)nextWave()},300);
  banner(fillN(q.name||'Fight'),fillN(q.tip||tips[0]||''),2.4);
  B.tipI=q.tip?-1:0;try{memTrim(120000)}catch(e){}hk('battle',q,opt);
}
function spellApi(){
  return{
    get p(){return B.p},
    tier:()=>P.tier,
    castTier:()=>B&&B.witness&&!B.seen?Math.min(P.tier,1):P.tier,
    skillLv:id=>skLv(id),
    asp:()=>asOn(),
    castMul:()=>(1+.1*(B&&B.qk||0))*(B&&B.nasT>0?1.15:1),
    noBasic:()=>!!rlOn().teth,
    cdRate:()=>(B&&B.rl&&B.rl.ovT>0?3:1)*kitCd(),
    cdMul:()=>(1-GB().cdr/100)*(1-dmv('cdr',0)),
    atk:()=>atk()*dmv('patk',1),
    enemies:()=>B?B.live:[],
    hit:(e,dmg,o)=>{if(!B||!e||e.hp<=0)return false;o=o||{};const kx=o.kx||0,ky=o.ky||0;const a=(kx||ky)?Math.atan2(ky,kx):angTo(B.p,e);hitEnemy(e,dmg,a,((kx||ky)?Math.min(260,Math.hypot(kx,ky)):8),o.crit);if(o.stun)e.stun=Math.max(e.stun||0,o.stun*(e.boss?.3:1));return e.hp<=0},
    bullets:()=>B?B.eb:[],
    mote:e=>{if(B&&e)umMote(e)},
    shake:a=>{if(B)B.shake=Math.max(B.shake,Math.min(1,a||0))},
    hitstop:s=>{if(B)B.hitstop=Math.max(B.hitstop,Math.min(.08,s||0))},
    slow:(f,s)=>{if(B){B.slowF=Math.min(B.slowT>0?B.slowF:1,f);B.slowT=Math.max(B.slowT,s||0)}},
    sfx:n=>au.sfx(n),
    teleport:(x,y)=>{if(B){B.p.x=clamp(x,30,AW-30);B.p.y=clamp(y,40,AH-20)}},
    bounds:{w:AW,h:AH},
    view:()=>{const k=camK();return{x:B.cam.x-W/2/k,y:B.cam.y-H/2/k,w:W/k,h:H/k}},
    quality:()=>lowFx()?.55:Q>=1.25?1:Q>=1?.75:.55,
    time:()=>B?B.t:0,
    suspicion:n=>suspAdd(n)
  };
}
function banner(b,s,dur){B.banner={b,s,t:dur||1.8};$('bnB').textContent=b;$('bnS').textContent=s||'';$('banner').style.opacity=1}
function waveList(){const ws=B.q.waves;return Array.isArray(ws)?ws:[]}
function spawnGroup(w){let delay=0,first=null;for(const it of (Array.isArray(w)?w:[])){if(!Array.isArray(it))continue;const [type,count,el]=it;if(!first&&EN[type])first=type;const big=el!=='elite'&&!B.cont,n=Math.round((big?Math.round((count|0)*1.5):(count|0))*(el==='elite'?1:dmv('count',1)*(adOn()?1+Math.min(.6,(adMul()-1)*.35):1)));for(let k=0;k<n;k++){const e=spawnAtEdge(type,B.q.tier,delay,el==='elite');if(e&&big&&!e.elite){e.hp*=.7;e.max=e.hp;e.xp*=.75;e.gold*=.75}delay+=.09}}
  if(first&&packOK()&&Math.random()<packP())spawnPack(first,B.q.tier,delay+.3)}
function nextWave(){
  if(!B||B.ended)return;
  const ws=waveList();
  if(B.cont){ // continuous missions: boss (if any) appears once, groups keep coming
    if(B.q.boss&&!B.bossSpawned){B.bossSpawned=1;spawnBoss(B.q.boss)}
    B.wave=Math.max(0,B.wave);return}
  B.wave++;let sg=false;
  if(adOn()&&B.wave>0){const dt=B.t-B.ad.wt0;if(dt<6){bkSay('fast');B.ad.surge=Math.min(.3,B.ad.surge+.1);B.ad.fast++;sg=true}}if(B.ad)B.ad.wt0=B.t;
  if(B.wave<ws.length){spawnGroup(ws[B.wave]);if(B.wave>0){if(sg&&B.ad.fast<=2)banner(ADX.surge,ADX.surgeD,1.5);else banner('Wave '+(B.wave+1)+' of '+ws.length,'',1.2)}au.sfx('summon')}
  else if(B.q.boss&&!B.boss&&!B.bossDone){spawnBoss(B.q.boss)}
  else win();
}
function contSpawn(dt){
  const ws=waveList();if(!ws.length)return;
  B.spawnCd-=dt;const alive=B.live.length;
  if(adOn()){B.ad.kt+=dt;if(B.ad.kt>=10){const kps=(B.kills-B.ad.k0)/B.ad.kt;if(kps>1.1&&B.ad.surge<.3){bkSay('fast');B.ad.surge=Math.min(.3,B.ad.surge+.1);B.ad.fast++;if(B.ad.fast===1)banner(ADX.surge,ADX.surgeD,1.5)}B.ad.kt=0;B.ad.k0=B.kills}}const cap=Math.min(18,6+Math.round((B.q.tier||1)*.8));
  if(B.spawnCd<=0&&alive<cap){B.wave=(B.wave+1)%ws.length;spawnGroup(ws[B.wave]);B.spawnCd=clamp(7-(B.q.tier||1)*.25,3,7);au.sfx('summon')}
}
function tierMul(t){t=Math.max(1,t||1);return{hp:(1+.75*(t-1))*1.5,dmg:(1+.3*(t-1))*1.6,xp:1+.55*(t-1),gold:1+.4*(t-1)}}
function spawnAtEdge(type,tier,delay,elite){
  const d=EN[type];if(!d)return;
  let x,y,tries=0;
  do{const side=Math.floor(rnd(0,4));x=side===0?rnd(60,AW-60):side===1?AW-60:side===2?rnd(60,AW-60):60;y=side===0?60:side===1?rnd(60,AH-60):side===2?AH-60:rnd(60,AH-60);tries++}while(B&&Math.hypot(x-B.p.x,y-B.p.y)<340&&tries<12);
  return spawn(type,tier,x,y,delay,elite);
}
function spawn(type,tier,x,y,delay,forceElite){
  const d=EN[type];if(!d)return null;const m=tierMul(tier);const elite=forceElite||!B._noEl&&(Math.random()<.03+dmv('eliteP',0)+(adOn()?Math.min(.12,(adMul()-1)*.08)+chal().el:0)&&(tier>1||(adOn()&&adMul()>=1.3)));
  const e={type,d,x,y,vx:0,vy:0,hp:d.hp*m.hp*(elite?2.6:1),max:0,dmg:d.dmg*m.dmg*(elite?1.3:1),spd:d.spd,r:d.r*(elite?1.25:1),s:d.s*(elite?1.25:1),xp:d.xp*m.xp*(elite?3:1),gold:d.gold*m.gold*(elite?3:1),
    st:'move',t:rnd(.2,1),cd:rnd(1,2.5),ph:rnd(0,6),face:1,flash:0,spawnT:delay||0,elite,alpha:1,tier,stun:0};
  if(elite){eliteAff(e,eliteAffN(tier));e.hp*=1.25*(1+.35*(e.aff.length-1))} // champions with more powers are tougher (2026-12-15: they died in 1-3s)
  if(B.prot&&Math.random()<(brutal()?(P.ch>=P2I?BRK.p2t:.45):.3))e.tg=B.prot;
  if(DM()){e.hp*=dmv('hp',1);e.dmg*=dmv('dmg',1);e.spd*=dmv('spd',1)}
  e.born=B.t+(delay||0);if(adOn()){const r=adMul(),C=chal();e.hp*=r*C.hp;e.dmg*=(1+(r-1)*.6)*C.dmg*(C.c===2?1-(1-BRK.lm)*brL():1);e.xp*=C.rw;e.gold*=C.rw;e.fl=(Math.random()<.5?-1:1)*rnd(.5,1.1);if(B.ad.spread)e.brace=1}
  e.max=e.hp;B.en.push(e);try{cbFor(e)}catch(_){}return e;
}
/* per-boss health tuning from bot playtests (2026-12-15): aim for a 30-60s fight with normal gear */
const BHPX={a1_deacon:1.6,a1_tallow:2,a1_lamp:2.5,a1_gannet:3.3,a1_lamb:2.8,a2_tally:3,a2_porter:2.2,a2_reference:2.9,a2_corin:1.8,a2_tidewalker:2.9,a2_breaker:3.5,a3_gallow:1.7,a3_bell:1.6,a3_corin:3.8,a3_hale_b:1.7,a3_lock:2,a3_canopy:1.4,a3_penhallow:2.2,a3_crest:1.1,a3_mirror_b:1.4,a4_nest:1.9,a4_lamp:1.2,a4_last:1.4,a5_choir:1.5,a5_index:1.2,a5_sea:1,a5_crowd:1.25,a6_sounding:1.1,a6_senn_b:1.8};
function spawnBoss(id){
  const d=BOSS[id];if(!d){B.bossDone=1;if(!B.cont)win();return}
  const tier=B.q.tier||1;const mul=Math.max(1,1+.66*(tier-3))*(B.q.duel?1.25:1)*(B.q.uber?1:2.2); // x2.2 (2026-12-15): bosses died in 1-15s to a full skill opener. Ubers keep their own tuning
  const b={boss:1,id,d,type:d.draw,x:AW/2,y:Math.max(160,B.p.y-420),vx:0,vy:0,hp:(d.hp||500)*mul*(B.q.uber?1:BHPX[id]||1),max:0,dmg:(d.dmg||12)*(1+.04*tier)*(B.q.uber?1:1.6),spd:d.spd||100,r:d.r||30,s:d.s||2,st:'idle',t:1.4,pi:0,pat:null,ps:0,pt:0,face:1,flash:0,ph:0,alpha:1,enr:0,sa:0,tier,xp:90*tier,gold:30*tier,spawnT:0,stun:0};
  if(DM()){b.hp*=dmv('hp',1);b.dmg*=dmv('dmg',1)}if(adOn()){const r=Math.min(2,adR()*(1+B.ad.surge)*Math.min(1.5,B.ad.pw||1)),C=chal();b.hp*=r*C.hp;b.dmg*=(1+(r-1)*.4)*C.dmg}if(B.q.uber){b.hp*=B.q.uber.hp;b.dmg*=B.q.uber.dmg;b.uber=1;b.uph=0;B.ubT=0}hk('boss',b);if(brutal())brBoss(b);b.max=b.hp;B.boss=b;B.en.push(b);try{cbFor(b)}catch(_){}
  $('bN').textContent=fillN(d.name||'?');$('bT').textContent=fillN(d.title||'')+(b.affL?' · '+b.affL:'');$('boss').classList.remove('hide');
  {const nm=fillN(d.name||'Boss'),fv=ASC.loot&&!B.p3?ASC.loot.bossFav(nm):[];P.bseen=P.bseen||{};const seen=!!P.bseen[nm];P.bseen[nm]=1;
    biStart(b,nm,fillN(d.title||''),fv.length?'Can drop: '+fv.map(ASC.loot.chaseName).join(', '):'',seen)}au.music('bossEpic');
}
function usePotion(){if(!B||B.ended||B.paused)return;if(dmv('noPot',0)){au.sfx('deny');toast(DT.dNoPot);return}if(P.pot<=0){au.sfx('deny');toast('No tonics left. The market sells them.');return}if(B.p.hp>=B.p.max||B.potCd>0){au.sfx('deny');return}
  /* tonic: 35% of max health over 1.5s, then a 5s cooldown (heal-over-time like PoE2 flasks, limited like D4 potions) */
  const tq=brutal()?.25:.35;P.pot--;hk('pot');save();B.potCd=brutal()?7:5;B.tonT=1.5;B.tonH=B.p.max*tq/1.5;au.sfx('heal');puff(B.p.x,B.p.y-20,'#a8e8a0',18);addNum(B.p.x,B.p.y-60,'+'+Math.round(B.p.max*tq),'#a8e8a0')}
function useNaswar(){if(!B||B.ended||B.paused)return;if(dmv('noPot',0)){au.sfx('deny');toast(DT.dNoPot);return}
  if(!(P.nas>0)){au.sfx('deny');toast(STX.nsNone);return}if(B.nasT>0){au.sfx('deny');toast(STX.nsBusy);return}
  P.nas--;hk('pot');save();B.nasT=6;B.nasH=B.p.max*(brutal()?.35:.45)/6;au.sfx('heal');puff(B.p.x,B.p.y-20,'#7fae4a',22);addNum(B.p.x,B.p.y-80,STX.nsPop,'#a8d86a',1)}
function useSkill(id){if(!B||B.ended||B.paused||!B.S)return;const s=SPL().find(k=>k.id===id);if(!s)return;if(P.tier<s.tier){au.sfx('deny');return}
  let ok=false;try{ok=B.S.use(id)}catch(e){console.warn(e)}if(!ok)au.sfx('deny');else{bty('skill');B.skId=id;abSeen(id);rlOnCast();asxOnCast();bkSkill(id==='starfall'||id==='thousand'||id==='needle'?1:0);if(DYN[id])setTimeout(()=>{if(B&&!B.ended)dynSay(id)},450);if(id==='skip'&&adOn()){B.ad.pulls++;if(B.ad.pulls>=2&&!B.ad.spread){B.ad.spread=1;for(const e of B.en)e.brace=1;banner(ADX.spread,ADX.spreadD,1.6)}}if(asOn().echo&&B.S.echo)try{B.S.echo()}catch(e){console.warn(e)}}}
function hurt(dmg){
  const p=B.p;if(p.inv>0||B.ended)return;if(B.p3&&hk('outHurt',dmg))return;if(rlHurtPre())return;if(B.ad)B.ad.hit+=dmg;
  if(asOn().ward&&!(B.awT>0)){B.awT=8;p.inv=.35;ring(p.x,p.y-30,'#ffa63a',70);addNum(p.x,p.y-80,FG.blocked,'#ffa63a',1);au.sfx('orb');return}
  dmg=Math.max(1,Math.round(dmg*(1-GB().armor/100)*dmv('taken',1)*asxTakenMul()*kitTaken()*(B.helper&&B.helper.gg?1-B.helper.gg:1)));if(brutal())dmg=Math.min(dmg,Math.round(p.max*BRK.cap));dmg=umCap(dmg);{const left=Math.round(guShield(dmg));if(left<=0){p.inv=.2;addNum(p.x,p.y-60,'0','#9fe6ff');return}dmg=left}p.hp-=dmg;guHurt(dmg);buzz(dmg>p.max*.15?60:30);p.inv=.35;p.hitT=.55;B.shake=Math.max(B.shake,.22);au.sfx('hurt');addNum(p.x,p.y-60,'-'+dmg,'#ff7a6a');rlHurtPost(dmg);
  B.combo=0;
  const ab=GB().ab||{};
  if(ab.thorns){const t=nearest(p,420);if(t){czProc('thorns');hitEnemy(t,dmg*1.5,Math.atan2(t.y-p.y,t.x-p.x),30,false);fxT(t.x,t.y-t.r,'scratch_01','#ff6a5a',70,80,.3,1);fxT(p.x,p.y-26,'star_04','#ff8a7a',60,30,.2,.8,0)}}
  if(p.hp<=0&&ab.phoenix&&!B.phx){B.phx=1;p.hp=Math.round(p.max*.5);p.inv=2;ring(p.x,p.y-30,'#ff9a3a',160);puff(p.x,p.y-30,'#ffb36a',30);fxT(p.x,p.y-60,'muzzle_02','#ff8a2a',90,220,.9,.9,0,0,1.6);fxT(p.x,p.y-30,'fire_01','#ffb04a',60,260,.8,.7);fxT(p.x,p.y-30,'star_09','#fff4d0',200,60,.35,1,0);fxT(p.x,p.y-10,'scorch_01','#ff7a2a',40,200,.6,.6);fxS('nova',p.x,p.y-40,{l:.9,sc:1.8,f0:3,a:.7});fxS('sigG',p.x,p.y,{l:1.2,sc:1.9,sy:.55,f0:1,vr:1.5,fi:.1,a:.5});addNum(p.x,p.y-80,ASC.loot.ABIL.phoenix.n,'#ffb36a',1);au.sfx('awaken');return}
  if(ab.ward&&p.hp>0&&p.hp<p.max*.3&&!(B.wardCd>0)){B.wardCd=20;p.inv=3;ring(p.x,p.y-30,'#bfe9ff',90);fxT(p.x,p.y-30,'light_01','#bfe9ff',40,130,3,.55,0,.8);fxT(p.x,p.y-30,'magic_03','#e8fbff',140,60,.4,1,0);addNum(p.x,p.y-80,ASC.loot.ABIL.ward.n,'#bfe9ff',1)}
  if(p.hp<=0){p.hp=0;B.reason='';lose()}
}
function wasSeen(){
  B.seen=1;const w=B.witness;P.flags['seen_'+w]=1;P.flags['seen_'+B.q.id]=1;P.flags.seenCount=(P.flags.seenCount||0)+1;
  if(w!=='crowd'&&CAST[w]&&!P.knows.includes(w)){P.knows.push(w);toast(fillN(CAST[w].name)+' knows.')}
  const who=w==='crowd'?'The crowd':(CAST[w]?fillN(CAST[w].name):'Someone');
  banner(who+' saw that.','Too late to hide it now. Finish the fight.',2.4);$('suspL').textContent=who+' saw everything';au.sfx('bossRoar');askMark();
  if(w!=='crowd'&&CAST[w]&&B.lastAb&&DYN[B.lastAb]){const ab=B.lastAb;setTimeout(()=>{if(B&&!B.ended){B.bk=B.bk||{};B.bk.last=0;dynSay(ab,w)}},1500)}save();
}
const INV_MAX=120;
/* Canal Tide (like D4's Helltide): the first 20 minutes of every hour. Enemies drop Tide pearls. */
function tideOn(){return new Date().getMinutes()<20}
function tideLeft(){const d=new Date(),m=d.getMinutes();return m<20?20-m:60-m}
/* auto-break filter: P.lf[rarity]=1 breaks that rarity into dust as it drops (Rares only when they are not an upgrade) */
function autoBreak(x){const L=ASC.loot,lf=P.lf||{};if(x.r>2||!lf[x.r]||x.tr)return false;if(x.r===2){const c=L.compare(x,P);if(c&&c.d>0)return false}return true}
function keepLoot(list){const got={items:[],mats:{},sold:0};if(!ASC.loot)return got;P.inv=P.inv||[];P.mat=P.mat||{};P.cm=P.cm||{};const L=ASC.loot;
  for(const x of list){if(x.cm){P.cm[x.cm]=(P.cm[x.cm]||0)+x.n;got.cm=got.cm||{};got.cm[x.cm]=(got.cm[x.cm]||0)+x.n;continue}
    if(x.af&&autoBreak(x)){const d=L.salvage(x);P.dust=(P.dust||0)+d;got.dust=(got.dust||0)+d;got.broke=(got.broke||0)+1;continue}
    if(x.af){L.seen(P,x);P.newN=(P.newN||0)+1}if(x.box){P.box=P.box||{};P.box[x.box]=(P.box[x.box]||0)+1;got.boxes=got.boxes||{};got.boxes[x.box]=(got.boxes[x.box]||0)+1;continue}if(x.mat){P.mat[x.mat]=(P.mat[x.mat]||0)+x.n;got.mats[x.mat]=(got.mats[x.mat]||0)+x.n;continue}
    if(P.inv.length>=INV_MAX&&x.r<2){got.sold+=ASC.loot.sell(x);continue}   // satchel full: plain items turn into coin
    P.inv.push(x);got.items.push(x)}
  got.items.sort((a,b)=>b.r-a.r);return got}
function lootHtml(got){if(!ASC.loot)return '';const L=ASC.loot;const it=got.items.slice(0,8).map(x=>{const c=L.compare(x,P),up=c&&!c.worn&&c.d>0;return `<div class="loot" style="color:${L.col(x)}">${ASC.gi?ASC.gi.tile(x,24):''}<b>${esc(L.rname(x))}</b> ${esc(L.name(x))}${up?` <span class="up">▲ ${c.empty?'new slot':'+'+c.d+'%'}</span>`:''}</div>`}).join('');
  const cmx=Object.keys(got.cm||{}).map(k=>`<span style="color:${L.CM[k].col}">${esc(L.CM[k].n)} ×${got.cm[k]}</span>`).join(' · ');
  const brk=got.broke?`<div class="loot" style="color:var(--dim)">Auto-broke ${got.broke} junk for ${got.dust} dust</div>`:'';
  const more=got.items.length>8?`<div class="loot">+${got.items.length-8} more</div>`:'';const m=Object.keys(got.mats).map(k=>`${esc(L.matInfo[k].name)} ×${got.mats[k]}`).join(' · ');
  const bx=Object.keys(got.boxes||{}).map(k=>`<div class="loot" style="color:${L.BOX[k].col}"><b>Cache</b> ${esc(L.BOX[k].name)} ×${got.boxes[k]}</div>`).join('');
  return (it||m||bx||cmx||brk)?`<div class="lootbox"><div class="sec">Loot</div>${bx}${it}${more}${cmx?`<div class="loot">${cmx}</div>`:''}${brk}${m?`<div class="loot" style="color:var(--dim)">${m}</div>`:''}${got.sold?`<div class="loot" style="color:var(--dim)">Satchel full: sold for ${got.sold} coin</div>`:''}</div>`:''}
/* escort damage: the game's ramp-up against Ren (adaptive difficulty) doesn't land on them, and no single hit takes more than a slice of their health */
function hurtProt(dmg){const t=B.prot;if(!t||t.inv>0||B.ended)return;const am=adOn()?1+(adMul()-1)*.6:1;dmg=Math.round(Math.min(dmg/am*(brutal()?BRK.pt*(P.ch>=P2I?BRK.p2:1):.6),t.max*(brutal()?BRK.pc*(P.ch>=P2I?BRK.p2c:1):.08)));t.hp-=dmg;t.inv=.4;t.hitT=B.t;addNum(t.x,t.y-60,'-'+dmg,'#ffb08a');if(t.hp<=0){t.hp=0;B.reason=fillN(CAST[t.id].name)+' went down.';lose()}}
function hurtT(t,dmg){if(t===B.prot)hurtProt(dmg);else hurt(dmg)}
function asOn(){return (B&&B.witness&&!B.seen)?{}:(GB().as||{})}
function hitEnemy(e,dmg,a,kb,crit){
  if(e.hp<=0||e.spawnT>0)return;dmg*=rlMul(e)*asxMul(e)*kitMul();
  const ab=GB().ab||{};if(e&&e.boss&&GB().boss)dmg*=1+GB().boss/100;if(GB().dmg)dmg*=1+GB().dmg/100;dmg*=guHitMul(e);if(ab.execute&&e.hp<e.max*.25){dmg*=3;if(e.hp-dmg<=0)czProc('execute')}if(ab.frenzy&&B.fz)dmg*=1+.08*B.fz;{const as=asOn();if(as.last&&B.p.hp<B.p.max*.5)dmg*=1.6;if(as.tally){dmg*=1+.05*(e.tl||0);e.tl=Math.min(10,(e.tl||0)+1)}}if(crit===undefined)crit=Math.random()<.12+GB().crit/100;dmg=Math.max(1,Math.round(dmg*(crit?1.8+(GB().crd||0)/100:1)*rnd(.92,1.08)));
  if(e.shOn>0){e.flash=.08;if(B.t-(e.shN||0)>.4){e.shN=B.t;addNum(e.x,e.y-e.r*1.6-14,UB.blocked,'#9fe6ff')}return}if(e.arm)dmg=Math.max(1,Math.round(dmg*.6));
  if(B.hexT>0)dmg=Math.max(1,Math.round(dmg*.75));
  if(e.aff){const A=e.aff;
    if(A.includes('farguard')&&dist(B.p,e)>200)dmg=Math.max(1,Math.round(dmg*.35));
    if(A.includes('sparking')&&B.t-(e.spT||0)>.9&&B.eb.length<200){e.spT=B.t;for(let i=0;i<3;i++)shoot(e.x,e.y-e.r,Math.random()*6.283,230,e.dmg*.45,'#cfefff',{r:6,l:1.8});fxS('zap',e.x,e.y-e.r,{l:.24,sc:.4,f0:3,a:.6})}
    if(e.bar>0){const ab0=Math.min(e.bar,dmg);e.bar-=ab0;dmg-=ab0;if(e.bar<=0){e.bar=0;ring(e.x,e.y-e.r,'#6ab8ff',e.r*2);puff(e.x,e.y-e.r,'#9fd0ff',10)}if(dmg<=0){e.flash=.08;addNum(e.x+rnd(-8,8),e.y-e.r*1.6-14,ab0,'#6ab8ff');return}}}
  const e0=Math.max(0,e.hp);e.hp-=dmg;e.flash=.12;B.lcr=crit;rlOnHit(e);asxOnHit(e);guOnHit(e,dmg);if(GB().leech&&B.p.hp>0){/* leech: no overkill, and at most 3% of max health per second (PoE-style leech rate cap) */const lh=Math.min(Math.min(dmg,e0)*GB().leech/100,B.lchB==null?B.p.max*.03:B.lchB);B.lchB=(B.lchB==null?B.p.max*.03:B.lchB)-lh;B.p.hp=Math.min(B.p.max,B.p.hp+lh)};
  const k=(e.boss?.12:1)*(e.aff&&e.aff.includes('unstoppable')?0:1)*(kb||60);e.vx+=Math.cos(a)*k;e.vy+=Math.sin(a)*k;
  addNum(e.x+rnd(-8,8),e.y-e.r*1.6-14,dmg,crit?'#ffe08a':'#ffffff',crit);
  hitFeel(e,dmg,a,crit);
  if(B.t-B.hitSfx>.05){B.hitSfx=B.t;au.sfx(crit?'crit':['hit','hit2','hit3'][(B.hsI=((B.hsI||0)+1)%3)])}if(crit)bty('crit');
  B.combo++;B.comboT=2.2;B.maxCombo=Math.max(B.maxCombo,B.combo);
  if(ab.still&&crit&&Math.random()<.15){B.slowF=.35;B.slowT=Math.max(B.slowT,.7);fxT(B.p.x,B.p.y-26,'circle_03','#bfd8ff',40,420,.7,.5,0);fxT(B.p.x,B.p.y-26,'light_01','#9fb8ff',60,160,.7,.4,0,1.5)}
  if(ab.chain&&!B._arc&&!B._gu&&Math.random()<.3){B._arc=1;czProc('chain');try{let from=e;const hit=[e];for(let i=0;i<2;i++){let nx=null,bd=230;for(const o of B.live){if(o.hp<=0||hit.includes(o))continue;const d=dist(from,o);if(d<bd){bd=d;nx=o}}if(!nx)break;hit.push(nx);B.fx.push({k:'ring',x:nx.x,y:nx.y,r:6,R:34,l:.3,m:.3,col:'#bfe9ff'});fxBolt(from.x,from.y-from.r,nx.x,nx.y-nx.r,'#dff6ff',.22);fxT(nx.x,nx.y-nx.r,'spark_02','#bfe9ff',50,70,.2,.9);fxS('zap',nx.x,nx.y-nx.r,{l:.26,sc:.38,f0:3,a:.55,rot:rnd(0,6.28)});hitEnemy(nx,dmg*.5,Math.atan2(nx.y-from.y,nx.x-from.x),20,false);from=nx}}finally{B._arc=0}}
  if(e.hp<=0)kill(e);
}
/* ---- hit feel (D4 / PoE2 style): white flash on the enemy, a spark burst pointing the way the hit went,
   a tiny camera kick along the hit, short hit-stop on heavy hits and crits. Rate-limited so fast bolts don't stutter. ---- */
/* loot on the ground: a light beam per rarity, D4-style. Epic purple beam, Legendary/Unique orange-gold beam + bell,
   Mythical pink pillar, screen pulse and choir. "▲" when it beats what you wear. */
/* ---- the big moments (cinema.js): Mythical / Unmeasured drops and the boss finisher ---- */
const CX_SLOT={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',amulet:'Amulet'};
function cxDrop(x){if(!cxOn()||ASC.cx.off)return false;try{const L=ASC.loot;ASC.cx.drop({r:x.r,name:L.name(x),col:L.col(x),icon:ASC.gi&&ASC.gi.pic?ASC.gi.pic(x):null,line:(CX_SLOT[x.s]||'Gear')+(x.lv?' · level '+x.lv:'')});return true}catch(err){console.warn('cx',err);return false}}
function cxFinish(e){try{const k=camK(),sx=W/2+(e.x-B.cam.x)*k,sy=H/2+(e.y-(e.r||30)*.8-B.cam.y)*k;
  const s=document.createElement('canvas');s.width=cv.width;s.height=cv.height;s.getContext('2d').drawImage(cv,0,0);
  ASC.cx.finisher({snap:s,sx,sy,name:fillN(e.d&&e.d.name||'Boss'),title:e.d&&e.d.title?fillN(e.d.title):'',col:(e.d&&e.d.bul)||'#ff5a3a',id:e.type||(e.d&&e.d.name),slain:!(e.d&&e.d.lives),blood:DCOL[deathKind(e)]})}catch(err){console.warn('cx',err)}}
function dropFx(e,x){const L=ASC.loot,col=L.col(x),cmp=L.compare(x,P),up=cmp&&!cmp.worn&&cmp.d>0&&x.r>=2;
  B.lootFx.push({x:e.x+rnd(-10,10),y:e.y-6,col,r:x.r,l:x.r>=6?6:x.r>=4?4.2:x.r>=3?3.2:2.4,m:x.r>=6?6:x.r>=4?4.2:x.r>=3?3.2:2.4,t:(up?'▲ ':'')+L.name(x),beam:x.r>=3,up,t0:B.t,it:x});
  if(x.r>=4)bkLoot(x);
  if(x.r>=6){B.shake=Math.max(B.shake,.9);B.hitstop=Math.max(B.hitstop,.22);B.flashS=.6;B.flashC='#ffffff';au.sfx('dropU');ring(e.x,e.y-10,'#9ef3ff',320);ring(e.x,e.y-10,'#ffd6fb',220);fxT(e.x,e.y-40,'star_09','#ffffff',260,60,.6,1,0);if(!cxDrop(x))banner('UNMEASURED',L.name(x),2.4)}
  else if(x.r>=5){B.shake=Math.max(B.shake,.6);B.hitstop=Math.max(B.hitstop,.12);B.flashS=.35;B.flashC='#ff4f7b';au.sfx('dropM');ring(e.x,e.y-10,'#ff4f7b',220);cxDrop(x)}
  else if(x.r>=4){B.shake=Math.max(B.shake,.35);B.flashS=Math.max(B.flashS||0,.12);B.flashC=col;au.sfx('dropL');ring(e.x,e.y-10,col,140)}
  else if(x.r>=3){B.shake=Math.max(B.shake,.2);au.sfx('dropE')}
  else au.sfx(up?'loot':'coin')}
function kick(a,f){if(!B)return;if(SET.shakeOff)return;B.kx=(B.kx||0)+Math.cos(a)*f;B.ky=(B.ky||0)+Math.sin(a)*f}
function hitFeel(e,dmg,a,crit){if(B._dot)return;const x=e.x,y=e.y-e.r*.9,heavy=dmg>=e.max*.12||e.hp<=0;e.hk=.09;
  if(B.fx.length<240){fxT(x,y,crit?'star_09':'star_06',crit?'#fff2c0':'#ffffff',crit?34:18,crit?150:70,crit?.18:.12,.95,0);
    fxT(x+Math.cos(a)*6,y+Math.sin(a)*6,'spark_05',crit?'#ffd27a':'#e8fbff',30,crit?130:80,.14,.9,a+1.5708,0,2.2);
    if(crit||heavy)fxT(x,y,'flare_01',crit?'#ffcf6a':'#cfe8ff',20,crit?120:70,.16,.7,0)}
  const now=B.t;if(now-(B.hfT||-9)<.07&&!crit)return;B.hfT=now;if(e.hp<=0&&(e.elite||e.boss))buzz(45);else if(crit)buzz(14);
  kick(a,crit?7:heavy?4.5:2.2);
  if(crit){B.hitstop=Math.max(B.hitstop,.045);B.shake=Math.max(B.shake,.16);B.flashS=Math.max(B.flashS||0,.07);B.flashC='#fff2d0'}
  else if(heavy){B.hitstop=Math.max(B.hitstop,.022);B.shake=Math.max(B.shake,.09)}}
function kill(e){
  // a timed bout against one boss and nothing else (no waves) is over the moment that boss goes down (never on an outing)
  const solo=!!e.boss&&!B.out&&B.mission==='survive'&&!waveList().length;
  if(e.boss&&(!B.cont||solo)&&!B.ended&&cxOn())cxFinish(e); // an outing's lord too (B.out: no win after it, see below)
  if(e.aff&&e.aff.includes('volatile'))tele({k:'circle',x:e.x,y:e.y,r:80+e.r,max:.9,dmg:e.dmg*2.2,col:'#ffb14a',ren:1});
  if(e.aff&&e.aff.includes('splitter')&&!B.ended)for(let i=0;i<2;i++){const m=spawnPlain(e.type,e.tier,e.x+(i?30:-30),e.y+rnd(-10,10),.05);if(m){m.hp*=.8;m.max=m.hp;m.xp*=.4;m.gold*=.3;m.s*=.85;m.r*=.85}}
  if(e.aff&&e.aff.includes('spiteful')&&!B.ended){shoot(e.x,e.y-e.r,Math.atan2(B.p.y-20-e.y,B.p.x-e.x),115,e.dmg*1.3,'#c9a8ff',{r:12,home:2.4,l:5,ghost:1,ren:1});puff(e.x,e.y-e.r,'#c9a8ff',14)}
  if(e.aff&&e.aff.includes('gilded')){puff(e.x,e.y-e.r,'#ffd86a',24);fxT(e.x,e.y-e.r,'star_06','#ffd86a',30,120,.5,.9)}
  e.hp=0;puff(e.x,e.y-e.r,e.boss?'#ffffff':'#d8f6ff',e.boss?24:4);gib(e);tryDraw(()=>deathFx(e));onKillFeel(e);au.sfx('enemyDie');
  B.kills++;hk('kill',e);rlOnKill(e);asxOnKill(e);guOnKill(e);kitKill(e);bkKill();if(B.witness&&!B.seen){const q=B.t-(B._lk||-9)<1;B._lk=B.t;suspAdd(q?6:3)}if(adOn()&&!e.boss&&e.born!=null)B.ad.tt.push(B.t-e.born);B.xp+=e.xp;const eg=Math.round(e.gold*dmv('goldM',1));B.gold+=eg;bty('kill');bty('coin',eg);if(e.elite)bty('elite');if(e.boss)bty('boss');
  if(dmv('volatile',0)&&!e.boss)tele({k:'circle',x:e.x,y:e.y,r:62+e.r,max:.85,dmg:e.dmg*1.1,col:'#ff9a3a',ren:1});
  if(ASC.loot&&!B.p3&&!(e.boss&&B.out))try{const ty=e.boss?(e.d.draw==='person'?'knight':e.d.draw):(!ASC.loot.TAB[e.type]&&EN[e.type]&&EN[e.type].draw)||e.type;
    P.pity=P.pity||{l:0,m:0};ASC.loot.ctx={pity:P.pity,tide:tideOn()};const dr=(ASC.loot.luckB=GB().luck+dmv('luck',0)+(B.q.depth?dmv('r',0)/2:0),ASC.loot.drops)(ty,e.boss?(B.q.tier||1):(e.tier||1),e.boss?'boss':(e.elite?'elite':'n'),e.boss?fillN(e.d.name||'Boss'):'');
    for(const x of dr){B.loot.push(x);if(x.box){const bx=ASC.loot.BOX[x.box]||{};B.lootFx.push({x:e.x,y:e.y-10,col:bx.col||'#ffffff',r:x.box==='reliq'?4:2,l:2.4,m:2.4,t:bx.name||'Cache',it:{box:x.box}});au.sfx('loot');continue}if(x.cm){const c=ASC.loot.CM[x.cm];B.lootFx.push({x:e.x+rnd(-14,14),y:e.y-6,col:c.col,r:1,l:1.8,m:1.8,t:c.n+(x.n>1?' ×'+x.n:'')});continue}if(!x.mat){if(x.r>=3)hk('loot',x);dropFx(e,x)}}}catch(err){console.warn('loot',err)}
  {const ab=GB().ab||{};
   if(ab.vamp&&B.p.hp>0){B.p.hp=Math.min(B.p.max,B.p.hp+B.p.max*.04);fxT(e.x,e.y-e.r,'twirl_01','#ff5a6a',50,20,.35,.6,0,-10);fxT(B.p.x,B.p.y-26,'magic_05','#ff8a9a',30,70,.4,.55,0)}
   if(ab.frenzy){if(!B.fz)czProc('frenzy');B.fz=Math.min(10,(B.fz||0)+1);B.fzT=4;fxT(B.p.x,B.p.y-24,'muzzle_02','#ff6a3a',30+B.fz*4,50+B.fz*5,.3,.5,0)}
   if(asOn().quick){B.qk=Math.min(5,(B.qk||0)+1);B.qkT=3}
   if(ab.midas){fxT(e.x+rnd(-10,10),e.y-e.r*1.5,'star_06','#ffd86a',30,10,.35,.9,0,3);B.gold+=Math.round((e.gold||0)*.5);if(Math.random()<(e.boss?0:e.elite?.18:.02))B.loot.push({box:'plain'})}
   if(ab.nova&&(B._nova||0)<3&&Math.random()<.3){B._nova=(B._nova||0)+1;czProc('nova');ring(e.x,e.y,'#ffd27a',120);puff(e.x,e.y-e.r,'#ffd27a',14);fxT(e.x,e.y-e.r,'scorch_01','#ffb04a',40,220,.45,.75);fxT(e.x,e.y-e.r,'star_09','#fff0c0',140,60,.22,1,0);fxT(e.x,e.y-e.r,'fire_01','#ff7a2a',60,180,.55,.6);fxS('boom',e.x,e.y-e.r,{l:.5,sc:1.15,f0:3,a:.75});fxS('sigG',e.x,e.y,{l:.5,sc:.9,sy:.55,f0:1,vr:2,a:.4});try{for(const o of B.live.slice())if(o!==e&&o.hp>0&&dist(e,o)<120)hitEnemy(o,atk()*1.2,Math.atan2(o.y-e.y,o.x-e.x),90,false)}finally{B._nova--}}}
  if(e.boss){B.slow=.25;B.shake=.8;B.bossDone=1;buzz([90,50,180]);au.sfx('explode');{const go=()=>{if(B&&!B.ended){if(ASC.cx&&ASC.cx.busy())return setTimeout(go,150);B.boss=null;$('boss').classList.add('hide');if((!B.cont||solo)&&!B.out)win()}};setTimeout(go,900)}}
}
function puff(x,y,col,n){for(let i=0;i<n&&B.fx.length<300;i++){const a=rnd(0,6.28),s=rnd(40,220);B.fx.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.3,.7),m:.7,col,s:rnd(2,4.5)})}}
function ring(x,y,col,r){B.fx.push({k:'ring',x,y,r:10,R:r,l:.4,m:.4,col})}
/* textured effect (Kenney particles): name, colour, start size, end size, life, alpha, rotation, spin, vertical stretch */
function fxT(x,y,n,col,s0,s1,l,a,rot,vr,sy){if(B.fx.length>=300)return null;const o={k:'tx',x,y,n,col,s0,s1,l,m:l,a:a==null?1:a,rot:rot==null?rnd(0,6.28):rot,vr:vr||0,sy:sy||1};B.fx.push(o);return o}
function fxS(k,x,y,o){const v=ASC.VFX&&ASC.VFX[k];if(!v||!B||B.fx.length>=300)return null;o=o||{};const l=o.l||.4,dl=o.dl||0;const f={k:'sa',s:k,x,y,l:l+dl,m:l,dl,sc:o.sc||1,sy:o.sy||1,rot:o.rot||0,vr:o.vr||0,a:o.a==null?1:o.a,flip:!!o.flip,gs:o.gs||0,f0:o.f0||0,f1:o.f1==null?v.n-1:o.f1,fi:o.fi||0,fo:o.fo==null?.3:o.fo,vx:o.vx||0,vy:o.vy||0,on:o.on};B.fx.push(f);return f}
/* Recipes: named stacks of sheet animations, Kenney textures, sparks, shake and hit-stop, each with its own delay, size and spin. */
const RCP={
 slashHit(x,y,o){const r=o.rot==null?rnd(0,6.28):o.rot,lite=o.n>2;const X=ASC.swfx||ASC.crisp;if(X){X.add(lite?'spark':'hit',x,y,lite?{m:.22,rot:r,s:1.1,n:5}:{m:.3,rot:r,big:!!o.big});return}const k=o.big?1.15:.8;fxS('xcut',x,y,{l:.24,sc:.55*k,rot:r,gs:.2,fo:.5,a:lite?.3:.5})},
 boltHit(x,y,o){const k=o.k||1;fxS('zap',x,y,{l:.26,sc:.34*k,rot:rnd(0,6.28),f0:3,a:.6});fxT(x,y,'star_06','#cfefff',14*k,44*k,.12,.6)},
 bladeNova(x,y,o){const X=ASC.swfx||ASC.crisp;if(X)X.add('nova',x,y+14,{m:.6,r:190});else{fxS('shock',x,y+6,{l:.55,sc:1.7,sy:.6,f0:4,a:.6});fxS('crack',x,y+12,{l:.65,sc:1.4,sy:.6,dl:.03,fo:.6,a:.85})}B.shake=Math.max(B.shake,.5);B.hitstop=Math.max(B.hitstop,.07)},
 waveHit(x,y,o){const X=ASC.swfx||ASC.crisp;if(X){X.add('spark',x,y,{m:.24,rot:rnd(0,6.28),s:1.2,n:6});return}fxS('zap',x,y,{l:.24,sc:.4,rot:rnd(0,6.28),f0:3,a:.5})},
 bladeCall(x,y,o){fxS('chg',x,y,{l:.36,sc:.9,a:.9});fxS('cring',x,y,{l:.36,sc:.7,f0:0,f1:3,vr:2})},
};
function fxR(n,x,y,o){const f=RCP[n];if(f&&B)try{f(x,y,o||{})}catch(e){}}
ASC.fxR=fxR;ASC.fxS=fxS;ASC.RCP=RCP;
function fxBolt(x1,y1,x2,y2,col,l){const d=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)-1.5708;fxT((x1+x2)/2,(y1+y2)/2,Math.random()<.5?'spark_05':'spark_06',col||'#e8fbff',90,90,l||.2,1,a,0,d/90*1.15)}
function addNum(x,y,t,col,big){if(typeof t==='number'&&!big){for(let i=B.num.length-1;i>=Math.max(0,B.num.length-14);i--){const q=B.num[i];if(q.n!=null&&!q.big&&q.col===col&&q.l>.45&&Math.abs(q.x-x)<38&&Math.abs(q.y-y)<38){q.n+=t;q.t=String(Math.round(q.n));q.l=Math.max(q.l,.7);return}}}
  if(B.num.length>50)B.num.shift();B.num.push({x,y,t:String(typeof t==='number'?Math.round(t):t),n:typeof t==='number'&&!big?t:null,col,l:.8,big})}
function tele(o){const q=Object.assign({t:0},o);const nm=umOn().night;if(nm&&q.max&&q.dmg)q.max+=.4*nm;B.tele.push(q)}
function shoot(x,y,a,spd,dmg,col,o){if(B.eb.length>260)return;if(brutal())spd*=1+.08*brF();B.eb.push(Object.assign({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,r:7,dmg,col:col||'#ff5a7a',l:4},o||{}))}
function nearest(from,maxD,exclude){let best=null,bd=maxD||1e9;for(const e of B.live){if(e.hp<=0||e===exclude)continue;const d=dist(from,e);if(d<bd){bd=d;best=e}}return best}

/* outings.js (revamp job 5) reaches these through ASC.outApi */
ASC.outApi={spawn:(...a)=>spawn(...a),spawnBoss:id=>spawnBoss(id),camK:()=>camK(),brutal:()=>brutal(),get W(){return W},get H(){return H}};
