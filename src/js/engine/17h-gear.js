/* ---------- 17h: new Mythicals and aspects (Dec 21, 2026) ----------
   Z: "game needs more mythics more items more variety more aspects". Researched how other action RPGs make gear matter
   (Path of Exile / Diablo 4 / Last Epoch uniques, Hades boons): a good power changes HOW you fight, not just a number.
   Tables are in loot.js (RELIC4: shade, debt, lowtide, match, hollow, coin; ASP: wire, cut, quake, bulwark, hunt, step, nest, pit).
   Everything they deal is a proc (B._gu), so procs never set off more procs (see the strike fix in part 04).
   Effects use the game's existing downloaded effect textures (fxT/fxS); nothing new is drawn. */
function ghS(){if(!B)return null;return B.gh||(B.gh={sh:[],wasps:[],coins:[],fire:[],pool:null,still:0,mk:null,mkT:0,bar:0,barT:0,barCd:0,stepCd:0,hrCd:0,cast:0,ft:0,pt:0,bt:0})}
function ghHit(e,dmg,a){if(!e||e.hp<=0)return;const g0=B._gu;B._gu=1;try{hitEnemy(e,dmg,a==null?angTo(B.p,e):a,20,false)}finally{B._gu=g0}}
function ghDebt(e,d,n){const t=nearest(e,320,e);if(!t)return;fxBolt(e.x,e.y-e.r,t.x,t.y-t.r,'#ffd27a',.2);ghHit(t,d,angTo(e,t));czProc('debt');if(t.hp<=0&&n>1)ghDebt(t,d,n-1)}
hitEnemy=(function(o){return function(e,dmg,a,kb,crit){if(!e||e.hp<=0||e.spawnT>0||!B)return o(e,dmg,a,kb,crit);
  const as=asOn(),on=rlOn(),real=!B._dot&&!B._gu&&!B._arc;let m=1;const G=ghS();
  if(as.hunt&&G.mk===e)m*=1.4;
  if(as.pit&&dist(B.p,e)<130+e.r)m*=1.4;
  const h0=e.hp,r=o(e,dmg*m,a,kb,crit);
  if(real){
    if(as.wire&&e.hp>0){e.stc=(e.stc||0)+1;if(e.stc>=8){e.stc=0;czProc('wire');const D=rlDps()*.6;fxS('zap',e.x,e.y-e.r,{l:.3,sc:.7,f0:2,a:.7});ring(e.x,e.y-e.r,'#9fe0ff',120);
      for(const o2 of B.live.slice())if(o2.hp>0&&dist(o2,e)<120+o2.r){ghHit(o2,D,angTo(e,o2));o2.stun=Math.max(o2.stun||0,o2.boss?.25:.7)}}}
    if(as.cut&&B.lcr&&e.hp>0){const lost=Math.max(0,h0-e.hp);e.bld=(e.bld||0)+lost*1.2;e.bldP=e.bld/6;czProc('cut')}
    if(on.debt&&h0>0&&e.hp<=0)ghDebt(e,dmg*.5,3)}
  return r}})(hitEnemy);
kill=(function(o){return function(e){const r=o(e);try{if(!B||B.ended||!e)return r;const as=asOn(),on=rlOn(),G=ghS();
  if(on.shade&&!e.boss){if(G.sh.length>=3)G.sh.shift();G.sh.push({x:e.x,y:e.y,t:6,cd:.2});czProc('shade');puff(e.x,e.y-20,'#8a7aff',10)}
  if(on.coin&&Math.random()<.25){G.coins.push({x:e.x,y:e.y-e.r,n:6,t:0,hit:[]});czProc('coin')}
  if(as.quake&&!e.boss){const d=Math.min(e.max*.3,rlDps()*2);let n=0;for(const o2 of B.live.slice())if(o2!==e&&o2.hp>0&&dist(o2,e)<130+o2.r){ghHit(o2,d,angTo(e,o2));n++}if(n){czProc('quake');fxS('crack',e.x,e.y,{l:.45,sc:.9,sy:.6,a:.6});B.shake=Math.max(B.shake,.12)}}
  if(as.hunt&&G.mk===e){G.mk=null;const p=B.p;if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.05);czProc('hunt');fxT(p.x,p.y-26,'magic_05','#ff8a7a',30,80,.4,.6,0)}
  }catch(err){console.warn('gh',err)}return r}})(kill);
asxOnCast=(function(o){return function(){o();try{if(!B||B.ended)return;const as=asOn(),on=rlOn(),G=ghS(),p=B.p;
  if(as.bulwark&&G.barCd<=0){G.bar=p.max*.12;G.barT=4;G.barCd=6;czProc('bulwark');fxS('shield',p.x,p.y-26,{l:.5,sc:.9,a:.6})}
  if(as.nest){for(let i=0;i<4&&G.wasps.length<16;i++)G.wasps.push({x:p.x,y:p.y-30,a:rnd(0,6.28),t:4,n:3,tg:null,cd:0});czProc('nest')}
  if(on.match&&++G.cast%4===0){let far=null,fd=0;for(const e of B.live){if(e.hp<=0)continue;const d=dist(e,p);if(d>fd&&d<620){fd=d;far=e}}
    if(far){G.fire.push({x0:p.x,y0:p.y,x1:far.x,y1:far.y,t:4,k:0});czProc('match');au.sfx('explode')}}
  }catch(err){console.warn('gh',err)}}})(asxOnCast);
hurt=(function(o){return function(dmg){const a=[].slice.call(arguments);let G=null,h0=0;
  try{if(B&&!B.ended&&B.p.hp>0&&a[0]>0){G=ghS();const p=B.p;h0=p.hp;
    if(G.pool&&Math.hypot(p.x-G.pool.x,(p.y-G.pool.y)*1.5)<G.pool.r)a[0]*=.7;
    if(G.bar>0){const ab=Math.min(G.bar,a[0]);G.bar-=ab;a[0]-=ab;if(a[0]<=0){if(B.t-(G.abN||0)>.5){G.abN=B.t;addNum(p.x,p.y-70,'Absorbed','#9fe6ff')}return}}}}catch(err){console.warn('gh',err)}
  const r=o.apply(this,a);
  try{const p=B&&B.p;if(G&&p&&p.hp<h0&&!B.ended){const on=rlOn(),as=asOn();
    if(as.step&&G.stepCd<=0&&p.hp>0){G.stepCd=4;const t=nearest(p,400),ang=t?angTo(t,p):rnd(0,6.28),ox=p.x,oy=p.y;p.x=clamp(p.x+Math.cos(ang)*140,40,AW-40);p.y=clamp(p.y+Math.sin(ang)*140,60,AH-30);p.inv=Math.max(p.inv||0,.35);
      fxS('vort',ox,oy-20,{l:.4,sc:.6,vr:-6,f0:2,a:.5});fxS('boom',ox,oy-10,{l:.4,sc:.8,f0:3,a:.6});for(const e of B.live.slice())if(e.hp>0&&Math.hypot(e.x-ox,e.y-oy)<110+e.r)ghHit(e,rlDps()*.8);czProc('step');au.sfx('tele')}
    if(on.hollow&&G.hrCd<=0&&p.hp>0&&p.hp<p.max*.35){G.hrCd=25;B.slowF=.35;B.slowT=Math.max(B.slowT||0,3);czProc('hollow');fxT(p.x,p.y-26,'circle_03','#cfe6ff',40,420,.8,.5,0)}}}catch(err){console.warn('gh',err)}
  return r}})(hurt);
function ghTick(dt){if(!B||B.ended||!B.gh&&!(Object.keys(rlOn()).length||Object.keys(asOn()).length))return;const G=ghS(),p=B.p,on=rlOn(),as=asOn();
  for(const k of ['barCd','stepCd','hrCd'])if(G[k]>0)G[k]-=dt;if(G.barT>0){G.barT-=dt;if(G.barT<=0)G.bar=0}
  G.ft+=dt;const fx=G.ft>=.06;if(fx)G.ft=0;
  /* shades */
  for(let i=G.sh.length-1;i>=0;i--){const s=G.sh[i];s.t-=dt;if(s.t<=0){G.sh.splice(i,1);continue}const tg=nearest(s,420);if(tg){const d=dist(s,tg),a=angTo(s,tg);if(d>36){s.x+=Math.cos(a)*270*dt;s.y+=Math.sin(a)*270*dt}else if((s.cd-=dt)<=0){s.cd=.5;ghHit(tg,rlDps()*.35,a)}}
    if(fx)fxT(s.x,s.y-26,'smoke_04','#8a7aff',22,30,.18,.55)}
  /* wasps */
  for(let i=G.wasps.length-1;i>=0;i--){const w=G.wasps[i];w.t-=dt;if(w.t<=0||w.n<=0){G.wasps.splice(i,1);continue}if(!w.tg||w.tg.hp<=0)w.tg=nearest(w,520);
    if(w.tg){const a=angTo(w,{x:w.tg.x,y:w.tg.y-w.tg.r}),d=Math.hypot(w.tg.x-w.x,w.tg.y-w.tg.r-w.y);w.a+=clamp(((a-w.a+9.42)%6.283)-3.14,-8*dt,8*dt);if(d<18&&(w.cd-=dt)<=0){w.cd=.35;w.n--;ghHit(w.tg,rlDps()*.3,a)}}
    w.x+=Math.cos(w.a)*430*dt;w.y+=Math.sin(w.a)*430*dt;if(fx)fxT(w.x,w.y,'spark_02','#ffd24a',10,4,.12,.9)}
  /* coins */
  for(let i=G.coins.length-1;i>=0;i--){const c=G.coins[i];c.t-=dt;if(c.t>0)continue;c.t=.12;let best=null,bd=280;for(const e of B.live){if(e.hp<=0||c.hit.includes(e))continue;const d=Math.hypot(e.x-c.x,e.y-e.r-c.y);if(d<bd){bd=d;best=e}}
    if(!best||c.n<=0){G.coins.splice(i,1);continue}fxBolt(c.x,c.y,best.x,best.y-best.r,'#ffd86a',.15);fxT(best.x,best.y-best.r,'star_06','#ffd86a',24,40,.25,.9);c.hit.push(best);c.n--;c.x=best.x;c.y=best.y-best.r;ghHit(best,rlDps()*.6);au.sfx('coin')}
  /* lines of fire */
  for(let i=G.fire.length-1;i>=0;i--){const f=G.fire[i];f.t-=dt;if(f.t<=0){G.fire.splice(i,1);continue}if(fx){const u=Math.random();fxT(f.x0+(f.x1-f.x0)*u,f.y0+(f.y1-f.y0)*u-6,'fire_01','#ff8a3a',16,34,.4,.7,0,0,1.4)}
    if((f.k-=dt)<=0){f.k=.5;for(const e of B.live.slice())if(e.hp>0&&segDist(e.x,e.y,f.x0,f.y0,f.x1,f.y1)<34+e.r){ghHit(e,rlDps()*.25);e.brn=Math.max(e.brn||0,1)}}}
  /* tide pool: stand still for a second */
  if(on.lowtide){const mv=(B.mvIn||0)>.15;G.still=mv?0:G.still+dt;if(G.still>=1&&!G.pool){G.pool={x:p.x,y:p.y,r:150};czProc('lowtide')}if(mv&&G.pool&&Math.hypot(p.x-G.pool.x,p.y-G.pool.y)>60)G.pool=null;
    if(G.pool){const P0=G.pool;if(fx&&Math.random()<.4)fxT(P0.x+rnd(-P0.r,P0.r)*.7,P0.y+rnd(-P0.r,P0.r)*.4,'circle_05','#5ab8e0',10,60,.6,.35,0,0,.5);
      if((G.pt-=dt)<=0){G.pt=.5;for(const e of B.live.slice())if(e.hp>0&&Math.hypot(e.x-P0.x,(e.y-P0.y)*1.5)<P0.r+e.r){e.slw=Math.max(e.slw||0,.6);ghHit(e,rlDps()*.15)}}}}else G.pool=null;
  /* the marked hunt */
  if(as.hunt){if((G.mkT-=dt)<=0){G.mkT=.5;if(!G.mk||G.mk.hp<=0||dist(G.mk,p)>520){let best=null;for(const e of B.live)if(e.hp>0&&dist(e,p)<480&&(!best||e.max>best.max))best=e;G.mk=best}
    if(G.mk)fxT(G.mk.x,G.mk.y-G.mk.r*2.6,'circle_03','#ff6a5a',18,22,.5,.8,0)}}
  /* bleeding */
  if((G.bt-=dt)<=0){G.bt=.5;for(const e of B.live)if(e.bld>0&&e.hp>0){const d=Math.min(e.bld,Math.max(1,e.bldP||e.bld));e.bld-=d;e.hp-=d;addNum(e.x+rnd(-6,6),e.y-e.r*1.6-10,Math.round(d),'#c0303a');if(e.hp<=0)kill(e)}}}
updateBattle=(function(o){return function(rdt){const r=o(rdt);try{ghTick(B&&B.paused?0:Math.min(.05,rdt||0))}catch(err){console.warn('gh',err)}return r}})(updateBattle);
