/* ---------- 17j: more enemy kinds, picked by place (Dec 21, 2026) ----------
   Z: "Get new enemy sprites and add more" and "don't be a cheapskate". Eleven more kinds on top of the twelve in 17g,
   each with one job nobody else does, all Flare-format monster art from the Flare mod github.com/igorko/flare-mod-noname
   (CC-BY-SA 3.0; artists in Settings > Credits), baked by tools/cast-bodies/bake_enemies.py (enemies.json).
     werewolf  zig-zags in, two quick claws that make you bleed, then backs off; faster with every hit it lands
     raider    throws an axe that flies out and comes back along the same line
     drowned   (ghost) slips into the floor: hits pass through it, then it rises next to you and strikes
     occultist raises one of the fallen; kill it before the room fills back up
     troll     heals itself whenever nobody has hit it for a moment; throws rocks; nothing pushes it back
     brood     a giant spider that lays spiders and spits webs that slow you
     warchief  war cry: everything near it hits harder and moves faster for a while; spins its axe up close
     werebear  roars (stand in the ring and you are slowed and hurt), then charges
     captain   (ghost) calls drowned up from the floor and throws cold lantern bolts
     gargoyle  a statue that never moves; stone-hard until it wakes, then fires turning rings of bolts
     fiend     a flying demon: swoops through you along a line, then rains fire around you
   Squads now come by place: each kind has the kinds of ground it lives on (CZH), and a fight picks among the kinds
   that live there (a quarter of the time any unlocked kind), never the same kind twice in a row.
   On Brutal each squad has one more member (Z: Brutal should be brutal).
   Only the next few picks load their sheets at the start of a fight (czPreload), not every kind. */
CZ.NEW.push(['werewolf',37,[2,3]],['raider',40,[2,3]],['drowned',43,[3,4]],['occultist',47,[1,1]],['troll',51,[1,1]],['brood',55,[1,1]],
  ['warchief',59,[1,1]],['werebear',63,[1,1]],['captain',67,[1,1]],['gargoyle',72,[1,2]],['fiend',78,[1,1]]);
Object.assign(CZX,{bleed:'Bleeding',through:'Passes through',raise:'Risen',regen:'Healing',cry:'War cry',roar:'Roar',woke:'Awake',web:'Webbed'});
Object.assign(EN,{
 werewolf:{hp:90,dmg:12,spd:150,r:16,xp:20,gold:3,ai:'czRend',s:1,rim:'#c8c8d8'},
 raider:{hp:95,dmg:13,spd:105,r:16,xp:18,gold:4,ai:'czAxe',s:1},
 drowned:{hp:60,dmg:14,spd:95,r:15,xp:14,gold:2,ai:'czPhase',s:1,rim:'#9fd8ff'},
 occultist:{hp:70,dmg:10,spd:80,r:15,xp:22,gold:4,ai:'czRaise',s:1},
 troll:{hp:320,dmg:26,spd:70,r:24,xp:40,gold:6,ai:'czTroll',s:1.1},
 brood:{hp:160,dmg:12,spd:70,r:22,xp:30,gold:5,ai:'czBrood',s:1},
 warchief:{hp:200,dmg:18,spd:90,r:18,xp:34,gold:6,ai:'czCry',s:1.05},
 werebear:{hp:280,dmg:24,spd:95,r:22,xp:38,gold:6,ai:'czRoar',s:1.05},
 captain:{hp:140,dmg:12,spd:80,r:17,xp:32,gold:6,ai:'czCall',s:1,rim:'#9fd8ff'},
 gargoyle:{hp:260,dmg:13,spd:0,r:22,xp:34,gold:5,ai:'czTurret',s:1},
 fiend:{hp:300,dmg:22,spd:130,r:22,xp:46,gold:8,ai:'czSwoop',s:1.05}
});
for(const k of ['werewolf','raider','drowned','occultist','troll','brood','warchief','werebear','captain','gargoyle','fiend'])CZT[k]=1;
/* ---- where each kind lives ---- */
const CZA={wet:/sewer|dock|basin|swamp|flood|harbour|ship|shore|sails|salt|culvert|deep/,street:/city|market|wall|court|roof|office|gate|charter|tithe|counting|ironrow|calder/,
  stone:/seam|mine|pit|shaft|root|under|cellar|stone|rift|arena|press|proving|stair|hollow/,lore:/archive|hall|tower|exam|yard|pens|lamp|flower|hush|unlit|void/,cold:/ice|kell|forest/};
const CZH={imp:'street cold',sapper:'wet stone street',volley:'street stone',warden:'street lore',cutpurse:'street lore wet',chanter:'lore street',cart:'stone',
  brute:'stone street',mauler:'wet stone',leaper:'stone cold',maw:'wet lore',deserter:'street',werewolf:'cold street',raider:'street cold stone',drowned:'wet',
  occultist:'lore stone',troll:'stone cold',brood:'wet stone',warchief:'street cold',werebear:'cold stone',captain:'wet',gargoyle:'lore street',fiend:'lore stone'};
function czZone(){const a=(B&&B.q&&B.q.area)||'';for(const k in CZA)if(CZA[k].test(a))return k;return ''}
function czList(any){const pool=czPool();const zn=czZone();let L=zn&&!any?pool.filter(n=>(CZH[n[0]]||'').includes(zn)):pool;if(L.length<2)L=pool;return L}
function czPick(adv,last,j0){P.cz=P.cz||{i:0};P.cz.z=P.cz.z||{};const any=adv&&Math.random()<.25,L=czList(any);if(!L.length)return null;const key=(czZone()||'_')+(any?'*':'');
  let j=j0!=null?j0:(P.cz.z[key]||0),n=L[j%L.length];if(L.length>1&&n[0]===last){j++;n=L[j%L.length]}if(adv)P.cz.z[key]=j+1;return {n,j:j+1}}
czSquad=function(){const Z=B.cz;if(!Z||B.prot||B.q.protect||B.q.boss||B.q.depth||B.q.uber)return;
  if(!czPool().length)return;if(B.cont&&(Z.sq>=6||Math.random()<.35))return;
  const r=czPick(true,Z.last);if(!r)return;const n=r.n;Z.last=n[0];const [lo,hi]=n[2],cnt=lo+Math.floor(Math.random()*(hi-lo+1))+(czC()===2?1:0);Z.sq++;
  let dl=.5;for(let i=0;i<cnt;i++){const e=spawnAtEdge(n[0],B.q.tier||1,dl,false);dl+=.12;
    if(e&&n[0]==='gargoyle'){let x,y,t=0;do{x=rnd(120,AW-120);y=rnd(130,AH-110);t++}while(Math.hypot(x-B.p.x,y-B.p.y)<260&&t<20);e.x=x;e.y=y}}};
function czPreload(){try{let last=null,j=null;const seen={};for(let k=0;k<4;k++){const r=czPick(false,last,j);if(!r)break;last=r.n[0];j=r.j;if(!seen[last]){seen[last]=1;cbFor({type:last,d:EN[last]})}}}catch(e){console.warn('cz',e)}}
/* ---- shared bits: bleeding, buffs, the fallen ---- */
function czBleed(dmg,dur){const Z=B&&B.cz;if(!Z)return;(Z.bl=Z.bl||[]).push({t:dur,d:dmg/dur,k:0});if(B.t-(Z.blN||-9)>2){Z.blN=B.t;addNum(B.p.x,B.p.y-80,CZX.bleed,'#ff6a6a')}}
function czTick2(){const Z=B&&B.cz;if(!Z||B.ended)return;const dt=Math.min(.1,B.t-(Z.t2||B.t));Z.t2=B.t;
  if(Z.bl&&Z.bl.length){for(const b of Z.bl){b.t-=dt;b.k+=dt;if(b.k>=.5){b.k-=.5;if(B.p.hp>0){hurtT(B.p,b.d*.5);puff(B.p.x,B.p.y-30,'#b0303a',3)}}}Z.bl=Z.bl.filter(b=>b.t>0)}
  for(const e of B.live)if(e.wcT&&B.t>e.wcT){e.wcT=0;e.dmg/=1.3;e.spd/=1.25}}
updateBattle=(function(o){return function(rdt){const r=o(rdt);try{czTick2()}catch(e){console.warn('cz',e)}return r}})(updateBattle);
kill=(function(o){return function(e){try{const Z=B&&B.cz;if(Z&&e&&!e.boss&&!e.czm&&!e.cz2&&e.type!=='sapper'&&e.type!=='gargoyle'&&EN[e.type]){e.cz2=1;(Z.dead=Z.dead||[]).push({type:e.type,tier:e.tier||B.q.tier||1,x:e.x,y:e.y});if(Z.dead.length>12)Z.dead.shift()}}catch(err){}
  return o(e)}})(kill);
function czSummon(type,x,y,hp){const m=spawnPlain(type,B.q.tier||1,x,y,.3);if(m){m.czm=1;if(hp){m.hp*=hp;m.max=m.hp}m.xp*=.3;m.gold*=.2;puff(m.x,m.y-16,'#5a6a7a',8)}return m}
function czKids(e){return B.live.filter(o=>o.par===e&&o.hp>0).length}
const CZSTILL={troll:1,werebear:1,gargoyle:1,brood:1};
hitEnemy=(function(o){return function(e,dmg,a,kb,crit){if(!e||e.hp<=0||e.spawnT>0||e.boss||!EN[e.type]||!CZSTILL[e.type]&&e.type!=='drowned'&&e.type!=='occultist')return o(e,dmg,a,kb,crit);
  const t=e.type;
  if(t==='drowned'&&e.phz>0){if(B.t-(e.thN||-9)>.8){e.thN=B.t;addNum(e.x,e.y-e.r*2.4,CZX.through,'#9fd8ff')}return}
  let m=1;e.lh=B.t;if(t==='gargoyle'&&e.dor){m=.3;e.dor=0;addNum(e.x,e.y-e.r*3,CZX.woke,'#d8d8e8',1);au.sfx('awaken')}
  const vx=e.vx,vy=e.vy,r=o(e,dmg*m,a,kb,crit);if(CZSTILL[t]){e.vx=vx;e.vy=vy}return r}})(hitEnemy);
/* ---- what they do ---- */
Object.assign(LATEAI,{
 czRend(e,dt,p,dx,dy,d){if(e.zz==null)e.zz=rnd(0,6);const sp=e.spd*(1+.12*(e.fr||0));
  if(e.st==='move'){const a=Math.atan2(dy,dx);e.zz+=dt*7;const s=Math.sin(e.zz)*.9;e.vx+=(Math.cos(a+s)*sp-e.vx)*Math.min(1,dt*5);e.vy+=(Math.sin(a+s)*sp-e.vy)*Math.min(1,dt*5);
   if(e.cd<=0&&d<130){e.st='wind';e.t=.3;e.k=0;e.la=a;tele({k:'line',x:e.x,y:e.y,a,len:130,w:70,max:.3,vis:1,col:'#ff6a6a'})}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.18;e.vx=Math.cos(e.la)*520;e.vy=Math.sin(e.la)*520;au.sfx('slash');
    if(d<e.r+70&&czAng(Math.atan2(dy,dx),e.la)<1.1){hurtT(p,e.dmg);if(p===B.p)czBleed(e.dmg*(e.vt>=1?.8:.5),3);e.fr=Math.min(5,(e.fr||0)+1)}}}
  else if(e.st==='attack'){if(e.t<=0){e.k++;if(e.k<2){e.st='wind';e.t=.22;e.la=Math.atan2(dy,dx)}else{e.st='rec';e.t=.45;const b=Math.atan2(-dy,-dx);e.vx=Math.cos(b)*480;e.vy=Math.sin(b)*480}}}
  else{e.vx*=.93;e.vy*=.93;if(e.t<=0){e.st='move';e.cd=rnd(1.6,2.4)}}},
 czAxe(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<190&&!e.out)away(e.spd*.8);else if(d>330)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&!e.out&&d<520){e.st='wind';e.t=.5;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y-18,a:e.la,len:330,w:22,max:.5,vis:1,col:'#e8dcc0'})}
   else if(e.mc<=0&&d<90){e.mc=1.6;e.st='cast';e.t=.35;tele({k:'circle',x:e.x+Math.cos(Math.atan2(dy,dx))*50,y:e.y+Math.sin(Math.atan2(dy,dx))*50,r:55,max:.35,dmg:e.dmg,col:'#ff9a6a'})}
   e.mc=(e.mc||0)-dt}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){const a=e.la,L=330,T=L/480;e.out=1;shoot(e.x,e.y-18,a,480,e.dmg,'#e8dcc0',{r:9,l:T});au.sfx('dash');
    const ex=e.x+Math.cos(a)*L,ey=e.y-18+Math.sin(a)*L;setTimeout(()=>{if(!B||B.ended)return;e.out=0;if(e.hp<=0)return;const b=Math.atan2(e.y-18-ey,e.x-ex),l=Math.hypot(e.x-ex,e.y-18-ey);shoot(ex,ey,b,480,e.dmg,'#e8dcc0',{r:9,l:l/480})},T*1000+120);
    e.st='rec';e.t=.5;e.cd=rnd(2.4,3)}}
  else if(e.st==='cast'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='rec';e.t=.4}}
  else rest(e,rnd(2.2,2.8))},
 czPhase(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.phz>0){e.phz-=dt;e.alpha=.28;toward(e.spd*1.7);if(e.phz<=0||d<60){e.phz=0;e.alpha=1;puff(e.x,e.y-10,'#9fd8ff',8);e.st='wind';e.t=.4;tele({k:'circle',x:e.x,y:e.y,r:66,max:.4,dmg:e.dmg,col:'#9fd8ff'});au.sfx('blink')}return}
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<420){e.phz=e.vt>=1?1.8:1.4;e.cd=9;puff(e.x,e.y-10,'#9fd8ff',8)}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(3,4))},
 czRaise(e,dt,p,dx,dy,d,ux,uy,toward,away){const Z=B.cz;
  if(e.st==='move'){if(d<280)away(e.spd);else if(d>440)toward(e.spd*.7);else{e.vx*=.9;e.vy*=.9}
   const C=Z&&Z.dead||[];let c=null,bd=560;for(const k of C){const q=Math.hypot(k.x-e.x,k.y-e.y);if(q<bd){bd=q;c=k}}
   if(e.cd<=0&&c&&(e.rz||0)<3){e.st='cast';e.t=1.2;e.cp=c;C.splice(C.indexOf(c),1);tele({k:'circle',x:c.x,y:c.y,r:40,max:1.2,col:'#b78aff'});fxS('sigG',c.x,c.y,{l:1.2,sc:.7,sy:.55,f0:1,vr:2,a:.6});au.sfx('summon')}
   else if(e.bc<=0&&d<560){e.bc=rnd(2.8,3.6);e.st='rec';e.t=.4;const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i++)shoot(e.x,e.y-26,a+i*.18,300,e.dmg,'#d8c8ff',{r:6,l:2.2})}
   e.bc=(e.bc||1)-dt}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){const c=e.cp;e.cp=null;if(c&&EN[c.type]){const m=czSummon(c.type,c.x,c.y,.5);if(m){e.rz=(e.rz||0)+1;addNum(m.x,m.y-m.r*2.4,CZX.raise,'#b78aff')}}e.st='rec';e.t=.5;e.cd=rnd(5,6.5)}}
  else rest(e,rnd(4,5.5))},
 czTroll(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.hp>0&&e.hp<e.max&&B.t-(e.lh||0)>2.5){e.hp=Math.min(e.max,e.hp+e.max*(e.vt>=1?.045:.03)*dt);e.rgN=(e.rgN||0)-dt;if(e.rgN<=0){e.rgN=1;fxT(e.x,e.y-e.r*1.4,'magic_05','#7ae07a',20,60,.45,.6);if(B.t-(e.rgS||-9)>6){e.rgS=B.t;addNum(e.x,e.y-e.r*2.6,CZX.regen,'#7ae07a')}}}
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<170){e.st='wind';e.t=.65;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:190,w:120,max:.65,dmg:e.dmg*1.2,col:'#ff8a4a'})}
   else if(e.rc<=0&&d>260&&d<620){e.rc=rnd(4,5.5);e.st='cast';e.t=.5;tele({k:'circle',x:p.x,y:p.y,r:88,max:1.15,dmg:e.dmg,col:'#c8a070',boom:1})}e.rc=(e.rc==null?2:e.rc)-dt}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.25;au.sfx('slam');B.shake=Math.max(B.shake,.15)}}
  else if(e.st==='attack'||e.st==='cast'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='rec';e.t=.8}}
  else rest(e,rnd(2,2.6))},
 czBrood(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<200)away(e.spd);else if(d>320)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&czKids(e)<5){e.st='cast';e.t=.8;fxS('sigG',e.x,e.y,{l:.8,sc:.6,sy:.55,f0:1,vr:2,a:.4})}
   else if(e.wc<=0&&d<520){e.wc=rnd(3.5,4.5);e.st='rec';e.t=.5;const x=p.x+(p.vx||0)*.3,y=p.y+(p.vy||0)*.3;tele({k:'circle',x,y,r:62,max:.8,col:'#e8e8f0'});
     setTimeout(()=>{if(!B||B.ended||e.hp<=0)return;puff(x,y-6,'#e8e8f0',10);if(Math.hypot(B.p.x-x,B.p.y-y)<62+(B.p.r||14)){B.slowF=Math.min(B.slowT>0?B.slowF:1,.45);B.slowT=Math.max(B.slowT,1.6);hurtT(B.p,e.dmg*.5);addNum(B.p.x,B.p.y-80,CZX.web,'#e8e8f0')}},800)}
   e.wc=(e.wc==null?1.5:e.wc)-dt}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){for(let i=0;i<(e.vt>=1?3:2);i++){const m=czSummon('spider',e.x+rnd(-40,40),e.y+rnd(-30,30),.6);if(m){m.par=e;m.s*=.8}}e.st='rec';e.t=.5;e.cd=rnd(6,7.5)}}
  else rest(e,rnd(5,6))},
 czCry(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(e.cc<=0){e.cc=rnd(8,10);e.st='cast';e.t=.6}else if(e.cd<=0&&d<130){e.st='wind';e.t=.55;tele({k:'circle',x:e.x,y:e.y,r:115,max:.55,dmg:e.dmg*1.2,col:'#ff6a4a'})}e.cc=(e.cc==null?2.5:e.cc)-dt}
  else if(e.st==='cast'){e.vx*=.7;e.vy*=.7;if(e.t<=0){let n=0;for(const o of B.live){if(o.boss||o.hp<=0||Math.hypot(o.x-e.x,o.y-e.y)>330)continue;if(!o.wcT){o.dmg*=1.3;o.spd*=1.25;n++}o.wcT=B.t+5;fxT(o.x,o.y-o.r,'flare_01','#ff6a4a',20,60,.4,.6)}
     ring(e.x,e.y,'#ff6a4a',330);addNum(e.x,e.y-e.r*2.6,CZX.cry,'#ff8a6a',1);au.sfx('slam');B.shake=Math.max(B.shake,.12);e.st='rec';e.t=.4}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.35;au.sfx('slash')}}
  else if(e.st==='attack'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(1.6,2.2))},
 czRoar(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(e.rr<=0&&d<240){e.rr=rnd(8,10);e.st='cast';e.t=.85;tele({k:'circle',x:e.x,y:e.y,r:220,max:.85,col:'#ffd27a'})}
   else if(e.cd<=0&&d<300){e.st='wind';e.t=.55;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:300,w:72,max:.55,vis:1,col:'#ff8a4a'});au.sfx('dash')}e.rr=(e.rr==null?1.5:e.rr)-dt}
  else if(e.st==='cast'){e.vx*=.6;e.vy*=.6;if(e.t<=0){ring(e.x,e.y,'#ffd27a',220);au.sfx('tslam');B.shake=Math.max(B.shake,.2);addNum(e.x,e.y-e.r*2.6,CZX.roar,'#ffd27a',1);
    if(d<220+(p.r||14)){hurtT(p,e.dmg*.5);if(p===B.p){B.slowF=Math.min(B.slowT>0?B.slowF:1,.35);B.slowT=Math.max(B.slowT,1.4)}}e.st='rec';e.t=.5}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.42;e.hitA=0}}
  else if(e.st==='attack'){e.vx=Math.cos(e.la)*720;e.vy=Math.sin(e.la)*720;if(!e.hitA&&d<e.r+30){e.hitA=1;hurtT(p,e.dmg*1.2);B.shake=Math.max(B.shake,.15)}if(e.t<=0){e.vx=0;e.vy=0;e.st='rec';e.t=.9}}
  else rest(e,rnd(1.8,2.4))},
 czCall(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<260)away(e.spd);else if(d>400)toward(e.spd*.7);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&czKids(e)<4){e.st='cast';e.t=1;fxS('sigG',e.x,e.y,{l:1,sc:.8,sy:.55,f0:1,vr:2,a:.5});au.sfx('summon')}
   else if(e.bc<=0&&d<600){e.bc=rnd(2.6,3.2);e.st='rec';e.t=.4;const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i++)shoot(e.x,e.y-30,a+i*.25,210,e.dmg,'#7fd0ff',{r:9,l:3.2})}
   e.bc=(e.bc==null?1.5:e.bc)-dt}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){for(let i=0;i<2;i++){const a=rnd(0,6.28),m=czSummon('drowned',e.x+Math.cos(a)*70,e.y+Math.sin(a)*50,.7);if(m)m.par=e}e.st='rec';e.t=.5;e.cd=rnd(7,8.5)}}
  else rest(e,rnd(6,7))},
 czTurret(e,dt,p,dx,dy,d){e.vx=0;e.vy=0;if(e.dor==null)e.dor=1;
  if(e.dor){e.alpha=1;if(d<300){e.dor=0;addNum(e.x,e.y-e.r*3,CZX.woke,'#d8d8e8',1);au.sfx('awaken');e.cd=.8}return}
  if(e.st==='move'){if(e.sw<=0&&d<120){e.sw=3;e.st='wind';e.t=.6;tele({k:'circle',x:e.x,y:e.y,r:125,max:.6,dmg:e.dmg*1.3,col:'#d8d8e8'})}
   else if(e.cd<=0){e.st='cast';e.t=.5}e.sw=(e.sw||0)-dt}
  else if(e.st==='cast'){if(e.t<=0){const n=e.vt>=1?12:8;e.ro=(e.ro||0)+.22;for(let i=0;i<n;i++)shoot(e.x,e.y-40,e.ro+i/n*6.283,190,e.dmg,'#c8c8ff',{r:7,l:3.4});au.sfx('bolt');e.st='rec';e.t=.4;e.cd=rnd(2.2,2.7)}}
  else if(e.st==='wind'){if(e.t<=0){e.st='attack';e.t=.3}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.5}}
  else{if(e.t<=0)e.st='move'}},
 czSwoop(e,dt,p,dx,dy,d,ux,uy,toward,away){if(e.fa==null)e.fa=Math.random()<.5?-1:1;
  if(e.st==='move'){const a=Math.atan2(dy,dx);if(d<230)away(e.spd);else if(d>400)toward(e.spd);else{e.vx+=(Math.cos(a+1.57*e.fa)*e.spd-e.vx)*Math.min(1,dt*2);e.vy+=(Math.sin(a+1.57*e.fa)*e.spd-e.vy)*Math.min(1,dt*2)}
   if(e.cd<=0&&d<620){e.mv=(e.mv||0)+1;if(e.mv%2){e.st='wind';e.t=.75;e.la=a;tele({k:'line',x:e.x,y:e.y,a,len:Math.min(760,d+260),w:64,max:.75,vis:1,col:'#ff5a3a'});au.sfx('dash')}
    else{e.st='cast';e.t=1;const n=e.vt>=1?7:5;for(let i=0;i<n;i++){const b=i/n*6.283+rnd(-.3,.3),r=i?rnd(70,150):0,x=clamp(p.x+Math.cos(b)*r,40,AW-40),y=clamp(p.y+Math.sin(b)*r,60,AH-30);tele({k:'circle',x,y,r:56,max:.9+i*.1,dmg:e.dmg*.8,col:'#ff7a2a',boom:1})}au.sfx('sigil')}}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=Math.min(760,d+260)/980;e.hitA=0}}
  else if(e.st==='attack'){e.vx=Math.cos(e.la)*980;e.vy=Math.sin(e.la)*980;if(!e.hitA&&d<e.r+34){e.hitA=1;hurtT(p,e.dmg*1.3);B.shake=Math.max(B.shake,.15)}
   if(e.t<=0||e.x<=40||e.x>=AW-40||e.y<=50||e.y>=AH-30){e.vx=0;e.vy=0;e.st='rec';e.t=.6;e.fa*=-1}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.5}}
  else rest(e,rnd(2.2,3))}
});
