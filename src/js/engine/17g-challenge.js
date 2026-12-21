/* ---------- 17g: challenge rework (Dec 21, 2026) ----------
   Z at chapter 42: "too easy and repetitive ... I maul everything in one tap ... killing the same mobs over and over ... equipment abilities are legit shit".
   Bot test on Z's own save (Normal, before): normal monsters died in 0.3 s, bosses in 5-6 s, health never went under 94%,
   and the old adaptive push (ADX, part 08) was already at its 2.2 cap. Three fixes live here, all by wrapping (see engine/README):
   1. POWER MATCH (CZ). Each save learns how hard it hits and how much it shrugs off:
      P.adp.k  = monster health, P.adp.kb = boss health, P.adp.kd = monster damage.
      At the end of every fight they move toward targets: median time to kill a normal monster CZ.tt (by Challenge),
      boss fight length CZ.bt, and the lowest health you reached (too safe -> they hit harder).
      Inside a fight, if monsters still melt (median < half the target), the next ones (and the ones on the field) toughen at once.
      Losing a fight eases all three. Nothing is ever taken from the player: levels and items stay; the world catches up.
      Old saves start from the old ADX number (P.adp.r) so a strong save is not a walkover on its first fight after this update.
      Ubers keep their own tuning. The balance bot resets P.adp per fight, so its Brutal numbers start from 1.
   2. NEW ENEMIES (eight types, each a different job) and NEW MOVES for the old ones as the story goes on.
      Later (same day, Z: "Get new enemy sprites and add more"): four more kinds (mauler, leaper, maw, deserter), twelve in all.
      Art is all downloaded, nothing drawn: Flare (flarerpg.org) monster art no boss uses (imp = goblin, volley = hobgoblin archer,
      cart = goblin minecart; tools/cast-bodies/bake_enemies.py) and old-school FPS monster sheets by Nmn on opengameart.org, CC0
      (warden, chanter, cutpurse, sapper, brute, mauler, leaper, maw, deserter; tools/cast-bodies/bake_fps.py + fps_enemies.json).
      Credits in Settings > Credits.
      Fights in both parts (not escorts, bosses, depths or ubers) get one squad of an unlocked new type per wave,
      rotating so the next fight differs; the kinds unlock across Part One, and all twelve show up in Part Two.
   3. GEAR POWERS YOU CAN SEE: a short name pops over Ren when an aspect or relic fires, and the result screen lists what your gear did.
      (The bigger numbers for the powers themselves are in parts 04/06/11, spells.js and loot.js.) */
const CZ={tt:[1.9,2.3,2.9],bt:[40,46,52],kMx:[24,24,32],kbMax:22,kdMax:[4,5,8],kdMin:.6,df:[.025,.035,.065],bf:[.07,.09,0],hitCap:[.4,.45,1],
  /* unlock by old chapter number (LGC), squad size */
  NEW:[['imp',2,[4,6]],['sapper',4,[2,3]],['volley',7,[2,2]],['warden',10,[2,2]],['cutpurse',13,[2,3]],['chanter',16,[1,1]],['cart',19,[1,1]],['brute',22,[1,1]],['mauler',25,[2,2]],['leaper',28,[2,3]],['maw',31,[2,2]],['deserter',34,[2,2]]]};
const CZX={up:'They sized you up',upD:'You hit too hard for these. Tougher ones come now.',broke:'Guard broken',blk:'Blocked',gear:'Gear powers',
  fuse:'Fuse lit',heal:'Mended',latch:'Latched on',shake:'Shaken off'};
Object.assign(EN,{
 /* swarmer: comes in packs, circles you and darts in from the sides */
 imp:{hp:20,dmg:7,spd:170,r:12,xp:5,gold:1,ai:'czSwarm',s:.9},
 /* bomber: runs at you and blows up. Kill it near its friends and it takes them with it */
 sapper:{hp:40,dmg:30,spd:140,r:15,xp:12,gold:2,ai:'czBomb',s:1},
 /* artillery: lobs arrows that land where you stand, so stop standing there */
 volley:{hp:64,dmg:13,spd:80,r:16,xp:16,gold:3,ai:'czVolley',s:1},
 /* shield: blocks hits from the front. Hit it from the side or behind, or break the guard */
 warden:{hp:150,dmg:16,spd:85,r:18,xp:24,gold:4,ai:'czShield',s:1.05},
 /* lurker: nearly invisible, slips behind you and stabs, then vanishes */
 cutpurse:{hp:52,dmg:17,spd:150,r:14,xp:16,gold:4,ai:'czLurk',s:1},
 /* support: heals and wards the others. Kill it first */
 chanter:{hp:58,dmg:9,spd:75,r:15,xp:20,gold:4,ai:'czMend',s:1},
 /* charger: lines up and rams across the whole field. Dazed if it misses */
 cart:{hp:130,dmg:26,spd:70,r:22,xp:24,gold:4,ai:'czRam',s:1.15},
 /* heavy: three-swing combo, can't be pushed back, angrier when hurt */
 brute:{hp:240,dmg:24,spd:72,r:22,xp:32,gold:5,ai:'czCleave',s:1.15},
 /* biter: lunges, and if the bite lands it hangs on (you slow down and bleed). Hit it hard to shake it off */
 mauler:{hp:110,dmg:14,spd:120,r:19,xp:20,gold:3,ai:'czMaul',s:1.05},
 /* leaper: jumps into the air and lands where you stood. Move off the ring. It springs away when hurt */
 leaper:{hp:70,dmg:20,spd:110,r:16,xp:16,gold:3,ai:'czLeap',s:1},
 /* spitter: floats at range and spits a line of acid that stays on the floor; bursts into acid when it dies */
 maw:{hp:66,dmg:12,spd:90,r:17,xp:18,gold:3,ai:'czSpit',s:1},
 /* gunner: aims (thin red line), then a burst along it. Rolls away if you get close */
 deserter:{hp:80,dmg:9,spd:95,r:16,xp:18,gold:4,ai:'czBurst',s:1}
});
const CZT={imp:1,sapper:1,volley:1,warden:1,cutpurse:1,chanter:1,cart:1,brute:1,mauler:1,leaper:1,maw:1,deserter:1};
function czC(){return chal().c}
/* damage floor (Dec 21, later): a monster's hit is at least a set share of your health (CZ.df by Challenge, scaled by how hard
   that kind hits: EN dmg / 15, between half and double). Before this, late fights could not dent a strong save at all
   (bot on Part Two Brutal: biggest hit 2% of health even with damage x6). The floor is what lands after your armour and damage cuts
   (czMit), so armour still helps against every hit above it. The learning (kd, down to 0.6) still eases it after losses. */
function czMit(){try{return clamp((1-GB().armor/100)*dmv('taken',1)*asxTakenMul()*kitTaken(),.15,1)}catch(e){return 1}}
function czFloor(e){const d=EN[e.type];if(!d||!B.p.max)return 0;return B.p.max*CZ.df[czC()]*clamp((d.dmg||10)/15,.5,2)/czMit()}
function czOn(){return !!(B&&B.cz&&B.ad&&!(B.q&&B.q.uber))}
function czSeed(){const a=P.adp=P.adp||{r:1,n:0};if(!(a.k>=1)){const s=(a.r||1)>=1.6?1+((a.r||1)-1)*1.6:1;a.k=s;a.kb=s;a.kd=1+(s-1)*.25}if(!(a.kb>=1))a.kb=a.k;if(!(a.kd>=CZ.kdMin))a.kd=1;return a}
function czPart1(){return P&&(P.ch|0)<P2I}
function czPool(){const lg=LGC(P.ch|0);return CZ.NEW.filter(n=>lg>=n[1])}
/* ---- fight start ---- */
startBattle=(function(o){return function(q,onEnd,opt){const r=o(q,onEnd,opt);
  try{if(B&&B.q===q&&B.ad&&!q.uber){const a=czSeed();B.cz={k:a.k,kb:a.kb,kd:a.kd,k0:a.k,tt:[],win:[],chk:0,lv:1,dlv:1,minHp:1,lost:0,dchk:0,bossAt:0,bossT:0,sq:0,pc:{}};
    if(!q.protect)czPreload()}}catch(e){console.warn('cz',e)}return r}})(startBattle);
/* ---- every normal monster: power match + new moves for the old kinds ---- */
spawn=(function(o){return function(type,tier,x,y,delay,el){const e=o(type,tier,x,y,delay,el);
  if(e&&!e.boss&&czOn()&&!e.czk){const Z=B.cz;e.czk=1;e.hp*=Z.k;e.max=e.hp;e.dmg=Math.min(Math.max(e.dmg,czFloor(e))*Z.kd,B.p.max*.3);e.gold*=1+.3*Math.log2(Math.max(1,Z.k));e.vt=czVetLv(e)}
  return e}})(spawn);
spawnBoss=(function(o){return function(id){const r=o(id);try{const b=B&&B.boss;if(b&&czOn()&&!b.czk){b.czk=1;b.hp*=B.cz.kb;b.max=b.hp;b.dmg=Math.min(Math.max(b.dmg,B.p.max*CZ.bf[czC()]/czMit())*(1+(B.cz.kd-1)*.7),B.p.max*.5);B.cz.bossAt=B.t}}catch(e){console.warn('cz',e)}return r}})(spawnBoss);
/* ---- squads of new kinds, one per wave in Part One ---- */
function czSquad(){const Z=B.cz;if(!Z||B.prot||B.q.protect||B.q.boss||B.q.depth||B.q.uber)return;
  const pool=czPool();if(!pool.length)return;if(B.cont&&(Z.sq>=6||Math.random()<.35))return;
  P.cz=P.cz||{i:0};const n=pool[(P.cz.i++)%pool.length];const [lo,hi]=n[2],cnt=lo+Math.floor(Math.random()*(hi-lo+1));Z.sq++;
  let dl=.5;for(let i=0;i<cnt;i++){spawnAtEdge(n[0],B.q.tier||1,dl,false);dl+=.12}}
spawnGroup=(function(o){return function(w){const r=o(w);try{if(czOn())czSquad()}catch(e){console.warn('cz',e)}return r}})(spawnGroup);
/* ---- time to kill, boss time, damage taken ---- */
kill=(function(o){return function(e){const Z=B&&B.cz;if(Z&&e&&!e.czd){e.czd=1;if(e.boss){if(!Z.bossT&&Z.bossAt)Z.bossT=B.t-Z.bossAt}else if(e.born!=null&&!e.elite&&!e.czm){const t=Math.max(0,B.t-e.born);Z.tt.push(t);Z.win.push(t)}
    if(e.type==='sapper'&&!e.czb)czBoom(e,.35);if(e.type==='maw'&&!B.ended)tele({k:'circle',x:e.x,y:e.y,r:70,max:.4,col:'#9adf4a',pool:{r:70,l:3.5,dmg:e.dmg*.35,col:'#8acf3a',k:'pois'}});
    if(e.type==='mauler'&&e.lat>0)czUnlatch(e);if(e.type==='slime'&&e.vt>=1&&!e.czm&&!B.ended)czSplit(e)}
  return o(e)}})(kill);
hurt=(function(o){return function(){const Z=B&&B.cz,h0=B&&B.p?B.p.hp:0,a=[].slice.call(arguments);if(Z&&a[0]>0&&B.p.max){const cap=CZ.hitCap[czC()];if(cap<1)a[0]=Math.min(a[0],B.p.max*cap)}const r=o.apply(this,a);if(Z&&B.p)Z.lost+=Math.max(0,h0-B.p.hp);return r}})(hurt);
function czTick(){const Z=B&&B.cz;if(!Z||B.ended||!czOn())return;const p=B.p;if(p.max)Z.minHp=Math.min(Z.minHp,p.hp/p.max);const T=CZ.tt[czC()];
  if(B.t-Z.chk>=4&&Z.win.length>=5){Z.chk=B.t;const s=Z.win.slice(-12).sort((a,b)=>a-b),m=s[s.length>>1],A=Z.tt.slice().sort((a,b)=>a-b),ma=A[A.length>>1];Z.win=[];
    if(m<T*.45&&ma<T*.6&&Z.lv<4){const f=clamp(Math.pow(T*.75/Math.max(.05,m),.5),1.15,1.45);Z.k=Math.min(CZ.kMx[czC()],Z.k*f);Z.lv*=f;
      for(const e of B.live)if(!e.boss&&e.hp>0){e.hp*=f;e.max*=f}if(!Z.bn){Z.bn=1;banner(CZX.up,CZX.upD,1.6)}}}
  /* too safe: they hit harder. Checked every 12 s while there is something to fight */
  if(B.t-Z.dchk>=12){const rate=p.max?Z.lost/(p.max*Math.max(1,B.t-Z.dchk)):0;Z.dchk=B.t;Z.lost=0;
    if(B.live.length>=3&&rate<.008&&p.hp>p.max*.8&&Z.dlv<1.35){const f=1.15;Z.kd=Math.min(CZ.kdMax[czC()],Z.kd*f);Z.dlv*=f;for(const e of B.live)if(!e.boss&&e.hp>0)e.dmg=Math.min(e.dmg*f,p.max*.3)}
    else if(rate>.07&&Z.dlv>.7){const f=.88;Z.kd=Math.max(CZ.kdMin,Z.kd*f);Z.dlv*=f;for(const e of B.live)if(!e.boss)e.dmg*=f}}}
updateBattle=(function(o){return function(rdt){const r=o(rdt);try{czTick()}catch(e){console.warn('cz',e)}return r}})(updateBattle);
/* ---- end of fight: learn ---- */
function czEnd(won,lostOk){const Z=B&&B.cz;if(!Z||Z.done||!czOn())return;Z.done=1;const a=czSeed(),c=czC();
  /* Brutal (Z: "bot should struggle and win only 20%"): their damage takes a big step up after each win and only a small
     step down after a loss, so it settles where about one fight in five is won (0.2*ln(1.12) ~ 0.8*ln(1/0.97)).
     Their health still follows the time-to-kill target, so Brutal is dangerous, not a sponge. */
  if(!won){if(!lostOk){a.k=Math.max(1,(c===2?Z.k*.9:Z.k0*.8));a.kb=Math.max(1,a.kb*.8);a.kd=Math.max(CZ.kdMin,Math.min(a.kd,Z.kd)*(c===2?.95:.8))}return}
  if(Z.tt.length>=6){const L=Z.tt.slice(-Math.max(6,Z.tt.length>>1)).sort((x,y)=>x-y),m=L[L.length>>1];a.k=clamp(Z.k*clamp(Math.pow(CZ.tt[c]/Math.max(.05,m),.6),.75,1.8),1,CZ.kMx[czC()])}else a.k=clamp(Z.k,1,CZ.kMx[czC()]);
  if(Z.bossT>0)a.kb=clamp(a.kb*clamp(Math.pow(CZ.bt[c]/Z.bossT,.6),.7,1.8),1,CZ.kbMax);
  const mh=Z.minHp;a.kd=clamp(Z.kd*(mh>.85?1.15:mh>.65?1.06:mh<.15?.8:mh<.3?.9:1),CZ.kdMin,CZ.kdMax[c]);
  if(c===2)a.kd=clamp(a.kd*1.12,CZ.kdMin,CZ.kdMax[c]);
  for(const k of ['k','kb','kd'])a[k]=Math.round(a[k]*100)/100}
adUpdate=(function(o){return function(won,lostOk){const r=o(won,lostOk);try{czEnd(won,lostOk);if(r&&P.adp)r.r=Math.round(r.r*(P.adp.k||1)*100)/100}catch(e){console.warn('cz',e)}return r}})(adUpdate);
/* ---- the new kinds: hits ---- */
function czDf(a,b){let d=(a-b)%6.283;if(d>3.1416)d-=6.283;if(d<-3.1416)d+=6.283;return d}
function czAng(a,b){let d=(a-b)%6.283;if(d>3.1416)d-=6.283;if(d<-3.1416)d+=6.283;return Math.abs(d)}
hitEnemy=(function(o){return function(e,dmg,a,kb,crit){if(!e||e.hp<=0||e.spawnT>0||e.boss||!CZT[e.type])return o(e,dmg,a,kb,crit);
  const t=e.type;let m=1;
  if(t==='warden'){if(e.gbT>B.t)m=1.5;else if(!B._dot&&czAng(a+3.1416,e.sa||0)<1.25){m=.25;e.gb=(e.gb||0)+dmg*.75;
      if(e.gb>e.max*.55){e.gb=0;e.gbT=B.t+4;e.stun=Math.max(e.stun||0,1.2);addNum(e.x,e.y-e.r*2.4-12,CZX.broke,'#ffd27a',1);fxS('crack',e.x,e.y-e.r,{l:.4,sc:.6,a:.8});au.sfx('slam');B.shake=Math.max(B.shake,.2)}
      else if(B.t-(e.bkN||0)>.6){e.bkN=B.t;addNum(e.x,e.y-e.r*2.2-10,CZX.blk,'#9fe6ff');fxS('shield',e.x+Math.cos(e.sa||0)*e.r,e.y-e.r,{l:.25,sc:.45,a:.6})}}}
  if(t==='cutpurse'&&e.hid){m=.4;e.hid=0;e.alpha=1;e.st='rec';e.t=.5}
  if(t==='cart'&&e.st==='daze')m=1.6;
  if(t==='leaper'&&e.st==='air')m=.5;
  if(t==='mauler'&&e.lat>0){m=1.5;e.shk=(e.shk||0)+dmg;if(e.shk>e.max*.25)czUnlatch(e,a)}
  const vx=e.vx,vy=e.vy,r=o(e,dmg*m,a,kb,crit);if(t==='brute'||t==='warden'||t==='cart'){e.vx=vx;e.vy=vy}return r}})(hitEnemy);
function czBoom(e,delay){e.czb=1;const R=115;tele({k:'circle',x:e.x,y:e.y,r:R,max:delay,dmg:e.dmg,col:'#ff8a3a',boom:1,ren:1});
  setTimeout(()=>{if(!B||B.ended)return;fxT(e.x,e.y-10,'fire_01','#ff7a2a',60,200,.5,.8);fxT(e.x,e.y-10,'smoke_04','#5a4a40',80,220,.7,.5);
    for(const o of B.live)if(o!==e&&!o.boss&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<R+o.r){o.hp-=o.max*.35;o.flash=.15;addNum(o.x,o.y-o.r*2,Math.round(o.max*.35),'#ff9a5a');if(o.hp<=0)kill(o)}},delay*1000)}
function czUnlatch(e,a){e.lat=0;e.shk=0;e.st='rec';e.t=1;if(e.hp>0){const k=a!=null?a:Math.atan2(e.y-B.p.y,e.x-B.p.x);e.vx=Math.cos(k)*420;e.vy=Math.sin(k)*420;addNum(e.x,e.y-e.r*2.4,CZX.shake,'#ffd27a')}}
function czSplit(e){for(let i=0;i<2;i++){const m=spawnPlain('slime',e.tier,e.x+(i?26:-26),e.y+rnd(-10,10),.05);if(m){m.czm=1;m.hp=e.max*.3;m.max=m.hp;m.s*=.7;m.r*=.75;m.xp*=.3;m.gold*=.2;m.vt=0}}}
/* ---- the new kinds: what they do ---- */
Object.assign(LATEAI,{
 czSwarm(e,dt,p,dx,dy,d){if(e.fa==null)e.fa=rnd(.6,2.2)*(Math.random()<.5?-1:1);
  if(e.st==='move'){const a=Math.atan2(-dy,-dx)+e.fa,tx=p.x+Math.cos(a)*150,ty=p.y+Math.sin(a)*150,vx=tx-e.x,vy=ty-e.y,l=Math.hypot(vx,vy)||1;
   e.vx+=(vx/l*e.spd-e.vx)*Math.min(1,dt*4);e.vy+=(vy/l*e.spd-e.vy)*Math.min(1,dt*4);e.fa+=dt*.5*(e.fa>0?1:-1);
   if(e.cd<=0&&d<260){e.st='wind';e.t=.38;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:210,w:26,max:.38,vis:1})}}
  else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='attack';e.t=.28;e.hitA=0;e.vx=Math.cos(e.la)*e.spd*3.4;e.vy=Math.sin(e.la)*e.spd*3.4}}
  else if(e.st==='attack'){if(!e.hitA&&d<e.r+22){e.hitA=1;hurtT(p,e.dmg)}if(e.t<=0){e.st='rec';e.t=.45}}
  else rest(e,rnd(1.3,2.3))},
 czBomb(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(d<95){e.st='wind';e.t=.85;czBoom(e,.85);addNum(e.x,e.y-e.r*2.4,CZX.fuse,'#ff9a5a');au.sfx('sigil')}}
  else if(e.st==='wind'){e.vx*=.85;e.vy*=.85;if(e.t<=0&&e.hp>0){e.hp=0;e.xp*=.5;kill(e)}}},
 czVolley(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<280)away(e.spd);else if(d>420)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&d<620){e.st='wind';e.t=.7}}
  else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){const n=e.vt>=1?4:3;for(let i=0;i<n;i++){const a=rnd(0,6.28),r=i?rnd(50,120):0,x=clamp(p.x+(p.vx||0)*.35+Math.cos(a)*r,40,AW-40),y=clamp(p.y+(p.vy||0)*.35+Math.sin(a)*r,60,AH-30);
     tele({k:'circle',x,y,r:58,max:1.05+i*.12,dmg:e.dmg,col:'#ffd27a'})}au.sfx('shoot');e.st='rec';e.t=.5;e.cd=rnd(2.6,3.4)}}
  else rest(e,rnd(2.6,3.4))},
 czShield(e,dt,p,dx,dy,d,ux,uy,toward){const want=Math.atan2(dy,dx);let df=want-(e.sa==null?want:e.sa);while(df>Math.PI)df-=6.283;while(df<-Math.PI)df+=6.283;e.sa=(e.sa==null?want:e.sa)+clamp(df,-1.6*dt,1.6*dt);
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<150){e.st='wind';e.t=.6;e.la=want;tele({k:'line',x:e.x,y:e.y,a:e.la,len:170,w:e.r*2.4,max:.6,dmg:e.dmg*1.2,col:'#9fe6ff'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.25;e.vx=Math.cos(e.la)*e.spd*4;e.vy=Math.sin(e.la)*e.spd*4}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(2,2.8))},
 czLurk(e,dt,p,dx,dy,d){
  if(e.st==='move'||e.st==='hide'){if(e.st==='move'){e.st='hide';e.hid=1}e.alpha=Math.max(.1,e.alpha-dt*2);
   const back=(p.face!=null?p.face:Math.atan2(-dy,-dx))+3.1416,tx=p.x+Math.cos(back)*60,ty=p.y+Math.sin(back)*60,vx=tx-e.x,vy=ty-e.y,l=Math.hypot(vx,vy)||1;
   e.vx+=(vx/l*e.spd-e.vx)*Math.min(1,dt*3);e.vy+=(vy/l*e.spd-e.vy)*Math.min(1,dt*3);
   if(d<85&&e.cd<=0){e.st='wind';e.t=.32;e.hid=0;e.alpha=1;tele({k:'circle',x:p.x,y:p.y,r:46,max:.32,dmg:e.dmg*1.6,col:'#c0a0ff'})}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='rec';e.t=.5}}
  else{e.vx*=.9;e.vy*=.9;if(e.t<=0){const a=rnd(0,6.28);puff(e.x,e.y-20,'#3a3448',10);e.x=clamp(p.x+Math.cos(a)*320,40,AW-40);e.y=clamp(p.y+Math.sin(a)*320,60,AH-30);puff(e.x,e.y-20,'#3a3448',10);e.st='hide';e.hid=1;e.alpha=.5;e.cd=rnd(2.2,3.2);au.sfx('tele')}}},
 czMend(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<300)away(e.spd);else if(d>460)toward(e.spd*.7);else{e.vx*=.9;e.vy*=.9}if(e.cd<=0){e.st='cast';e.t=.8;fxS('sigG',e.x,e.y,{l:.8,sc:.9,sy:.55,f0:1,vr:2,a:.5})}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){let n=0;for(const o of B.live){if(o===e||o.boss||o.hp<=0||Math.hypot(o.x-e.x,o.y-e.y)>260)continue;o.hp=Math.min(o.max,o.hp+o.max*.15);o.bar=Math.min(o.max*.4,(o.bar||0)+o.max*.2);n++;fxT(o.x,o.y-o.r,'magic_05','#7ae0b0',20,60,.45,.7)}
     ring(e.x,e.y,'#7ae0b0',260);if(n)addNum(e.x,e.y-e.r*2.4,CZX.heal,'#7ae0b0');au.sfx('heal');e.st='rec';e.t=.5;e.cd=rnd(4,5)}}
  else rest(e,rnd(4,5))},
 czRam(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd*.6);if(e.cd<=0&&d<640){e.st='wind';e.t=.95;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:720,w:58,max:1.1,dmg:e.dmg,col:'#ffb04a'});au.sfx('dash')}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.55}}
  else if(e.st==='attack'){e.vx=Math.cos(e.la)*1250;e.vy=Math.sin(e.la)*1250;const wall=e.x<=45||e.x>=AW-45||e.y<=55||e.y>=AH-35;if(wall||e.t<=0){e.vx=0;e.vy=0;if(wall){B.shake=Math.max(B.shake,.25);au.sfx('slam');puff(e.x,e.y-10,'#c8a070',14)}e.st='daze';e.t=wall?1.6:.8}}
  else if(e.st==='daze'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='move';e.cd=rnd(1.6,2.4)}}
  else rest(e)},
 czMaul(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.lat>0){e.lat-=dt;e.x=p.x+Math.cos(e.la+3.1416)*24;e.y=p.y+Math.sin(e.la+3.1416)*24+1;e.vx=0;e.vy=0;if(p===B.p)B.slowT=Math.max(B.slowT,.25);
   e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=.45;hurtT(p,e.dmg*.4);puff(p.x,p.y-26,'#b0303a',5)}if(e.lat<=0||p.hp<=0)czUnlatch(e);return}
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<230){e.st='wind';e.t=.5;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:230,w:40,max:.5,vis:1,col:'#ff8a8a'});au.sfx('dash')}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.3;e.hitA=0;e.vx=Math.cos(e.la)*720;e.vy=Math.sin(e.la)*720}}
  else if(e.st==='attack'){if(!e.hitA&&d<e.r+26){e.hitA=1;hurtT(p,e.dmg);e.lat=e.vt>=1?2.4:1.8;e.bt=.45;e.shk=0;e.la=Math.atan2(dy,dx);addNum(p.x,p.y-70,CZX.latch,'#ff8a8a')}if(e.t<=0&&!e.lat){e.st='rec';e.t=.6}}
  else rest(e,rnd(2.2,3))},
 czLeap(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(!e.fled&&e.hp<e.max*.4&&e.st==='move'){e.fled=1;const a=Math.atan2(-dy,-dx)+rnd(-.6,.6);e.tx=clamp(e.x+Math.cos(a)*300,40,AW-40);e.ty=clamp(e.y+Math.sin(a)*300,60,AH-30);e.st='air';e.t=.6;e.vx=(e.tx-e.x)/.6;e.vy=(e.ty-e.y)/.6;e.nod=1;return}
  if(e.st==='move'){if(d<150)away(e.spd);else if(d>380)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&d<520){e.st='wind';e.t=.4;e.tx=clamp(p.x+(p.vx||0)*.3,40,AW-40);e.ty=clamp(p.y+(p.vy||0)*.3,60,AH-30)}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){const T=.85;e.st='air';e.t=T;e.nod=0;e.vx=(e.tx-e.x)/T;e.vy=(e.ty-e.y)/T;tele({k:'circle',x:e.tx,y:e.ty,r:74,max:T,dmg:e.dmg*1.3,col:'#ffa04a',boom:1});au.sfx('dash')}}
  else if(e.st==='air'){e.alpha=.75;if(e.t<=0){e.alpha=1;e.vx=0;e.vy=0;e.st='rec';e.t=e.nod?.3:.7;if(!e.nod){B.shake=Math.max(B.shake,.12);puff(e.x,e.y-8,'#c8a070',10);if(e.vt>=1)for(let i=0;i<6;i++)shoot(e.x,e.y-10,i/6*6.283,240,e.dmg*.5,'#c8a070',{r:6,l:1.2})}}}
  else rest(e,rnd(2.2,3))},
 czSpit(e,dt,p,dx,dy,d,ux,uy,toward,away){if(e.fa==null)e.fa=Math.random()<.5?-1:1;
  if(e.st==='move'){const a=Math.atan2(dy,dx);if(d<220)away(e.spd);else if(d>360)toward(e.spd);else{e.vx+=(Math.cos(a+1.5708*e.fa)*e.spd-e.vx)*Math.min(1,dt*2);e.vy+=(Math.sin(a+1.5708*e.fa)*e.spd-e.vy)*Math.min(1,dt*2)}
   if(e.cd<=0&&d<480){e.st='cast';e.t=.55;e.la=a;tele({k:'line',x:e.x,y:e.y,a,len:Math.min(560,d+140),w:30,max:.55,vis:1,col:'#9adf4a'})}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){const n=e.vt>=1?5:4,L=Math.min(560,d+140);for(let i=1;i<=n;i++){const r=L*i/n,x=clamp(e.x+Math.cos(e.la)*r,40,AW-40),y=clamp(e.y+Math.sin(e.la)*r,60,AH-30);
     tele({k:'circle',x,y,r:46,max:.3+i*.12,dmg:e.dmg,col:'#9adf4a',pool:{r:46,l:3.5,dmg:e.dmg*.3,col:'#8acf3a',k:'pois'}})}au.sfx('shoot');e.st='rec';e.t=.5;e.cd=rnd(3,3.8);e.fa*=-1}}
  else rest(e,rnd(3,3.8))},
 czBurst(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<170&&e.rl<=0||d<170&&e.rl==null){const a=Math.atan2(dy,dx)+(Math.random()<.5?1.6:-1.6);e.vx=Math.cos(a)*520;e.vy=Math.sin(a)*520;e.rl=2.5;e.st='roll';e.t=.35;puff(e.x,e.y-8,'#8a8a7a',6);return}
   if(d<300)away(e.spd);else if(d>440)toward(e.spd);else{e.vx*=.9;e.vy*=.9}e.rl=(e.rl||0)-dt;
   if(e.cd<=0&&d<620){e.st='wind';e.t=.6;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y-20,a:e.la,len:640,w:10,max:.6,vis:1,col:'#ff5a5a'})}}
  else if(e.st==='roll'){e.vx*=.92;e.vy*=.92;if(e.t<=0)e.st='move'}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;e.la+=clamp(czDf(Math.atan2(dy,dx),e.la),-.5*dt,.5*dt);if(e.t<=0){e.st='attack';e.t=.5;e.n=e.vt>=1?6:5;e.bt=0}}
  else if(e.st==='attack'){e.vx=0;e.vy=0;e.bt-=dt;if(e.bt<=0&&e.n>0){e.n--;e.bt=.09;shoot(e.x+Math.cos(e.la)*18,e.y-22,e.la+rnd(-.05,.05),560,e.dmg,'#ffe08a',{r:5,l:1.4});au.sfx('shoot')}
   if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(2.4,3.2))},
 czCleave(e,dt,p,dx,dy,d,ux,uy,toward){if(!e.enr&&e.hp<e.max*.5){e.enr=1;e.spd*=1.3}
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<170){e.k=0;e.st='wind';e.t=.6;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:180,w:120,max:.6,dmg:e.dmg,col:'#ff6a4a'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.22;e.vx=Math.cos(e.la)*e.spd*2.2;e.vy=Math.sin(e.la)*e.spd*2.2;au.sfx('slam')}}
  else if(e.st==='attack'){if(e.t<=0){e.k++;if(e.k<3){e.st='wind';e.t=e.enr?.42:.5;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:180+e.k*20,w:120,max:e.t,dmg:e.dmg*(e.k===2?1.4:1),col:'#ff6a4a'})}else{e.st='rec';e.t=1.1}}}
  else rest(e,rnd(1.8,2.4))}
});
/* ---- new moves for the old kinds, unlocked by the battle's tier (the story's danger level) ---- */
function czVetLv(e){const t=B.q.tier||1;const need={slime:4,bat:5,wolf:3,goblin:3,archer:4,golem:7,knight:9,mage:8,spider:8,wraith:10,ogre:6,drake:12,mauler:16,leaper:16,maw:16,deserter:16,werewolf:22,raider:22,drowned:24,occultist:24,troll:26,brood:26,warchief:28,werebear:28,captain:30,gargoyle:30,fiend:34}[e.type];return need&&t>=need?(t>=need+8?2:1):0}
enemyAI=(function(o){return function(e,dt){o(e,dt);if(e.vt&&czOn())try{czVet(e,dt)}catch(err){console.warn('cz',err)}}})(enemyAI);
function czVet(e,dt){const p=(e.tg&&e.tg.hp>0)?e.tg:B.p,dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1,t=e.type;e.vc=(e.vc==null?rnd(2,5):e.vc)-dt;
  if(t==='bat'){if(e.dv>0){e.dv-=dt;e.vx=Math.cos(e.la)*560;e.vy=Math.sin(e.la)*560;return}
   if(e.vc<=0&&d<340){e.vc=rnd(4,6);e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:330,w:22,max:.45,vis:1,col:'#d0b0ff'});setTimeout(()=>{if(e.hp>0)e.dv=.55},450)}}
  else if(t==='spider'){if(e.vc<=0&&d<420){e.vc=rnd(5,7);tele({k:'circle',x:p.x,y:p.y,r:72,max:.75,col:'#e9e9ff',pool:{r:72,l:4,dmg:e.dmg*.4,col:'#d8d8f0',k:'pois'}})}}
  else if(t==='wraith'){if(e.st==='rec'&&!e.dbl&&Math.random()<.5){e.dbl=1;e.st='move';e.cd=0}if(e.st==='move'&&e.cd>0)e.dbl=0}
  else if(t==='mage'){if(e.vc<=0&&d<520){e.vc=rnd(6,8);const n=e.vt>=2?10:8,R=250;for(let i=0;i<n;i++){const a=i/n*6.283,x=p.x+Math.cos(a)*R,y=p.y-20+Math.sin(a)*R;puff(x,y,'#c77dff',4);setTimeout(()=>{if(B&&!B.ended&&e.hp>0)shoot(x,y,a+3.1416,175,e.dmg*.7,'#c77dff',{r:8,l:2.2})},500)}au.sfx('sigil')}}
  else if(t==='knight'){if(e.st==='rec'&&!e.dbl&&Math.random()<.5){e.dbl=1;e.st='move';e.cd=0}if(e.st==='move'&&e.cd>0)e.dbl=0}
  else if(t==='golem'||t==='ogre'){if(e.st==='attack'&&!e.crk){e.crk=1;for(let k=0;k<3;k++){const a=Math.atan2(dy,dx)+(k-1)*.7;tele({k:'line',x:e.x,y:e.y,a,len:280,w:34,max:.55,dmg:e.dmg*.7,col:'#ffb08a'})}}if(e.st!=='attack')e.crk=0;
   if(t==='ogre'&&e.vc<=0&&d>260&&d<560){e.vc=rnd(4,6);tele({k:'circle',x:p.x,y:p.y,r:90,max:1.1,dmg:e.dmg,col:'#c8a070',boom:1})}}
  else if(t==='drake'){if(e.st==='attack')e.la+=dt*(e.sw||(e.sw=Math.random()<.5?-1.4:1.4))}
  else if(t==='wolf'){if(e.st==='wind'&&!e.howl){e.howl=1;for(const o of B.live)if(o!==e&&o.type==='wolf'&&o.st==='move'&&dist(o,e)<300)o.cd=Math.min(o.cd,.2)}if(e.st==='move')e.howl=0}
  else if(t==='archer'){if(e.st==='rec'&&!e.fan){e.fan=1;const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i+=2)shoot(e.x,e.y-20,a+i*.22,360,e.dmg*.8,'#ffe1a1',{r:5,arrow:1})}if(e.st==='move')e.fan=0}
  else if(t==='goblin'){if(e.vc<=0&&d>200&&d<480){e.vc=rnd(3,5);shoot(e.x,e.y-18,Math.atan2(dy,dx),330,e.dmg*.8,'#d8e0e8',{r:5,arrow:1});au.sfx('shoot')}}}
/* ---- gear powers you can see: a name over Ren when one fires, and a list on the result screen ---- */
function czName(k){const L=ASC.loot;if(!L)return null;const a=L.ASP&&L.ASP[k]||L.RELIC&&L.RELIC[k]||L.ABIL&&L.ABIL[k];return a?a.n.replace(/^Aspect of (the )?/,'').replace(/ Aspect$/,''):null}
rlC=(function(o){return function(k){o(k);try{const Z=B&&B.cz;if(!Z||B.ended)return;const n=czName(k);if(!n)return;if(B.t-(Z.pc[k]||-9)<6||B.t-(Z.pcA||-9)<1.1)return;Z.pc[k]=B.t;Z.pcA=B.t;addNum(B.p.x,B.p.y-96,n,'#ffd27a',1)}catch(e){}}})(rlC);
function czProc(k){if(!B||!B.rl)return;B.rl.n[k]=(B.rl.n[k]||0)+1;const Z=B.cz;if(!Z||B.ended)return;const n=czName(k);if(!n||B.t-(Z.pc[k]||-9)<6||B.t-(Z.pcA||-9)<1.1)return;Z.pc[k]=B.t;Z.pcA=B.t;addNum(B.p.x,B.p.y-96,n,'#ffd27a',1)}
showResult=(function(o){return function(){const r=o.apply(this,arguments);try{const n=B&&B.rl&&B.rl.n;if(n){const L=Object.keys(n).filter(k=>czName(k)&&n[k]>0).sort((a,b)=>n[b]-n[a]).slice(0,3);
  if(L.length){const el=$('rRows');if(el)el.insertAdjacentHTML('beforeend',`<div><span>${CZX.gear}</span><b>${L.map(k=>esc(czName(k))+' ×'+n[k]).join(', ')}</b></div>`)}}}catch(e){console.warn('cz',e)}return r}})(showResult);
