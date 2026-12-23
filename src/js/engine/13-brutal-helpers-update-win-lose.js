/*BRUTAL*/ /* Brutal challenge (2026-12-15, user: "the game on brutal is easy"). Like D4 Torment / PoE2 late maps, it is not only bigger numbers:
   bosses get 1-3 champion powers, can't be stun-locked, chain moves faster, use extra Brutal moves (cage, cross, hunt, comet),
   get furious at 66% and 33% health and call a champion, and lose patience after 80s (hit harder every second).
   Monsters attack and shoot faster, more of them are champions with one more power. Ren: shorter hit grace, tonics heal less, slower leech. */
/* 1 up to tier 25, fading to 0 by tier 45: the late game is already crowded, so the generic Brutal boosts fade out */
function brF(){const t=(B&&B.q&&B.q.tier)||1;return t<=25?1:t>=45?0:(45-t)/20}
function brutal(){return !!(B&&B.ad&&!(B.q&&B.q.uber)&&chal().c===2)}
/* Brutal tuning (Z, 2026-12-15: "brutal should be brutal", the bot should win only about 20%). Checked with tools/balance-sim: every chapter band and escorts land near 20% bot wins.
   dm: boss damage (col 1) and health (col 2) by tier. ld/lh/lm/gp: from tier t0 to t1 bosses get a short readable rest between moves and the raw boosts ease, so the table above sets the real strength.
   cap: no single hit takes more than 45% of Ren's health, so a death is always two mistakes, never one. pt: how hard hits land on the person you protect in escorts. */
const BRK={p2:3.2,p2c:2.8,p2t:.45,pc:.28,cap:.45,ld:.56,lh:.8,lm:.88,pt:2.3,gp:.12,t0:30,t1:44,dm:[[1,2.3,1.4],[21,2.4,1.4],[26,1.55,1.12],[34,1.65,1.12],[44,1.95,1.15],[100,1.95,1.15]]};
/* Brutal boss hit strength and health by tier (Z, 2026-12-15: "brutal should be brutal", bot should win only ~20%). Tuned with the balance bot; moves stay telegraphed,
   and no single hit takes more than 45% of Ren's health (cap), so a death is always two mistakes, never one. */
function brDm(t,k){k=k||1;const D=BRK.dm;if(t<=D[0][0])return D[0][k];for(let i=1;i<D.length;i++)if(t<=D[i][0]){const a=D[i-1],b=D[i];return a[k]+(b[k]-a[k])*(t-a[0])/(b[0]-a[0])}return D[D.length-1][k]}
function brL(){const t=(B&&B.q&&B.q.tier)||1;return t<=BRK.t0?0:t>=BRK.t1?1:(t-BRK.t0)/(BRK.t1-BRK.t0)}
const BRA=['frost','mortar','burning','toxic','sparking','blazing','saw','hexer','gilded','berserk']; // champion powers that work on a boss
const BRP=['cage','cross','hunt','comet','wrath'];
const BRX={pat:'Out of patience',patD:'It hits harder every second now. Finish it.',wr:'{n} is furious',wrD:'It calls for help.'};
function brBoss(b){const t=b.tier||1;eliteAff(b,t>=10&&t<30?2:1,BRA);b.xp*=1.5;b.gold*=1.5;if(t>=30)b.dmg*=.78;{const l=brL();b.dmg*=(1-(1-BRK.ld)*l)*brDm(t);b.hp*=(1-(1-BRK.lh)*l)*brDm(t,2)}b.brW=t>=4?[.66,.33]:[.5];b.brI=Math.floor(Math.random()*4)}
/* bosses and champions: a short stun, then 3s (champions 1.5s) where nothing stuns them again */
function brStun(e){if(B.t<(e.stE||0)){e.stun=Math.min(e.stun,e.stE-B.t);return}if(B.t<(e.stI||0)){e.stun=0;return}
  e.stun=Math.min(e.stun,e.boss?.3:.8);e.stE=B.t+e.stun;e.stI=e.stE+(e.boss?3:1.5)}
function brTick(b,dt){b.age=(b.age||0)+dt;
  if(b.brW&&b.brW.length&&b.hp<b.max*b.brW[0]&&b.pat!=='wrath'){b.brW.shift();b.pat='wrath';b.ps=0;b.t=0;b.alpha=1;b.l2=0}
  if(b.age>95){if(!b.brP){b.brP=1;banner(BRX.pat,BRX.patD,1.6);au.sfx('bossRoar')}b.dmg*=1+.012*dt}
  return false}
function brNext(b,pats){b.brN=(b.brN||0)+1;if(b.brN%(b.tier>=20?2:3))return pats[b.pi%pats.length];
  const L=b.tier>=6?BRP.slice(0,4):['comet','hunt'];b.brI=(b.brI||0)+1;return L[b.brI%L.length]}
function brAdd(){const w=[];for(const wv of (B.q.waves||[]))for(const x of (wv||[]))if(x&&EN[x[0]])w.push(x[0]);return w.length?w[Math.floor(Math.random()*w.length)]:'wraith'}
function brPat(b,dt,done,col,bs){const p=B.p,E=b.enr,pat=b.pat;
  if(pat==='cage'){b.vx*=.85;b.vy*=.85;b.st='wind';  // a ring of blasts around Ren with one gap, and one in the middle: run out through the gap
    if(b.ps===0||(E&&b.ps===1&&b.t<=-1.15)){const n=11,R=165,g=Math.floor(Math.random()*n);
      for(let i=0;i<n;i++){if(i===g||i===(g+1)%n)continue;const a=i/n*6.283;tele({k:'circle',x:clamp(p.x+Math.cos(a)*R,30,AW-30),y:clamp(p.y+Math.sin(a)*R,40,AH-20),r:58,max:1.25,dmg:b.dmg*.8,col})}
      tele({k:'circle',x:p.x,y:p.y,r:95,max:1.25,dmg:b.dmg*.9,col});b.ps++;au.sfx('summon')}
    if(b.t<=(E?-2.5:-1.4))done()}
  else if(pat==='cross'){b.vx*=.85;b.vy*=.85;b.st=b.t>-.4?'wind':'attack';  // four beams, then four more turned 45 degrees
    const fire=off=>{for(let i=0;i<4;i++)tele({k:'line',x:b.x,y:b.y-b.r*.6,a:off+i*1.5708,len:1300,w:52,max:.85,dmg:b.dmg*1.05,col,beam:1})};
    if(b.ps===0){b.ps=1;b.ca=angTo(b,p);fire(b.ca)}
    if(b.ps===1&&b.t<=-.7){b.ps=2;fire(b.ca+.785)}
    if(E&&b.ps===2&&b.t<=-1.4){b.ps=3;fire(b.ca+.39)}
    if(b.t<=(E?-2.3:-1.6))done()}
  else if(pat==='hunt'){b.vx*=.88;b.vy*=.88;b.st='attack';  // slow orbs that turn to follow Ren
    if(b.ps===0&&b.t<=-.35){b.ps=1;const n=E?5:3,a=angTo(b,p);for(let i=0;i<n;i++)shoot(b.x,b.y-b.r,a+(i-(n-1)/2)*.6,bs*.62,b.dmg*.75,col,{r:11,l:4.5,home:1.5});au.sfx('bolt')}
    if(b.t<=-1)done()}
  else if(pat==='comet'){b.vx*=.9;b.vy*=.9;b.st='wind';b.bt=(b.bt||0)-dt;  // blasts land where Ren is going: keep moving
    if(b.bt<=0&&b.t>-2.4){b.bt=E?.22:.3;tele({k:'circle',x:clamp(p.x+p.vx*.25,30,AW-30),y:clamp(p.y+p.vy*.25,40,AH-20),r:62,max:.8,dmg:b.dmg*.75,col,boom:1})}
    if(b.t<=-2.7){b.bt=0;done()}}
  else if(pat==='wrath'){b.vx*=.8;b.vy*=.8;b.st='wind';  // at 66% and 33%: roar, a champion joins, two rings of shots
    if(b.ps===0){b.ps=1;b.dmg*=1.08;banner(fmt(BRX.wr,{n:fillN(b.d.name||'It')}),BRX.wrD,1.4);au.sfx('bossRoar');B.shake=.5;ring(b.x,b.y,col,260);
      const n=1;for(let i=0;i<n;i++){const a=rnd(0,6.28),e=spawn(brAdd(),b.tier,clamp(b.x+Math.cos(a)*140,50,AW-50),clamp(b.y+Math.sin(a)*140,50,AH-50),.6,true);if(e){e.hp*=.45;e.max=e.hp;e.dmg*=.75}}}
    if(b.ps===1&&b.t<=-.6){b.ps=2;const n=E?24:18;for(let k=0;k<2;k++)for(let i=0;i<n;i++)shoot(b.x,b.y-b.r,i/n*6.283+k*.17,bs*(.7+k*.25),b.dmg*.6,col);au.sfx('shoot')}
    if(b.t<=-1.3)done()}
  else done()}
function startPat(b){
  const p=B.p;b.la=angTo(b,p);
  if(b.pat==='lunge')tele({k:'line',x:b.x,y:b.y,a:b.la,len:Math.min(560,b.spd*4.6*.45+60),w:b.r*1.8,max:.6,vis:1});
  if(b.pat==='slam'){b.slR=b.r*2.4+60;tele({k:'circle',x:b.x,y:b.y,r:b.slR,max:.95,dmg:b.dmg*1.25,col:b.d.bul||'#ff5a3a'})}
}

function helperAI(h,dt){
  const p=B.p;let tgt=null,bd=1e9;
  for(const e of B.live){const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<bd&&Math.hypot(e.x-p.x,e.y-p.y)<420){bd=d;tgt=e}}
  let gx,gy,sp=240;
  if(tgt&&bd>54){gx=tgt.x;gy=tgt.y}else if(!tgt){gx=p.x-60*p.dir;gy=p.y+26;sp=Math.hypot(gx-h.x,gy-h.y)>30?250:0}else{gx=h.x;gy=h.y;sp=0}
  const dx=gx-h.x,dy=gy-h.y,d=Math.hypot(dx,dy)||1;
  h.vx+=((sp?dx/d*sp:0)-h.vx)*Math.min(1,dt*8);h.vy+=((sp?dy/d*sp:0)-h.vy)*Math.min(1,dt*8);
  h.x=clamp(h.x+h.vx*dt,30,AW-30);h.y=clamp(h.y+h.vy*dt,40,AH-20);
  if(Math.abs(h.vx)>15)h.face=h.vx>0?1:-1;h.walk=Math.hypot(h.vx,h.vy)>30?h.walk+dt*12:0;
  h.cd-=dt;h.swT=Math.max(0,h.swT-dt);
  if(tgt&&bd<62&&h.cd<=0){h.cd=.75;h.swT=.28;h.face=tgt.x>=h.x?1:-1;h.fa=angTo(h,tgt);hitEnemy(tgt,atk()*1.05*(h.gm||1),angTo(h,tgt),150,false);ring(tgt.x,tgt.y-tgt.r,'#e8d8b0',36)}
}
function protAI(t,dt){
  t.inv=Math.max(0,t.inv-dt);
  // catches their breath: left alone for 4 seconds, they slowly heal (not on Brutal)
  if(!B.ended&&t.hp>0&&B.t-(t.hitT==null?-9:t.hitT)>4){if(!brutal())t.hp=Math.min(t.max,t.hp+t.max*.03*dt)}
  // drifts toward a safe point behind the player, slowly
  const p=B.p;const gx=clamp(p.x+(p.x<AW/2?60:-60),60,AW-60),gy=clamp(p.y+50,60,AH-40);
  const dx=gx-t.x,dy=gy-t.y,d=Math.hypot(dx,dy);const sp=d>120?90:0;
  t.x+=d?dx/d*sp*dt:0;t.y+=d?dy/d*sp*dt:0;t.walk=sp?t.walk+dt*9:0;if(Math.abs(dx)>4)t.face=dx>0?1:-1;
}
ASC.cxRelease=()=>{atkHeld=false;joy.id=null;try{$('kAtk').classList.remove('on')}catch(e){}};
const cxOn=()=>!!(ASC.cx&&!TR);
function updateBattle(rdt){
  if(B.paused)return;
  if(ASC.cx&&ASC.cx.busy())return;
  if(B.intro){biTick(rdt);return}
  if(B.hitstop>0){B.hitstop-=rdt;return}
  if(B.slowT>0)B.slowT-=rdt;
  const dt=rdt*(B.slowT>0?B.slowF:B.slow);B.t+=dt;
  if(B.slow<1)B.slow=Math.min(1,B.slow+rdt*.6);
  const p=B.p;
  if(B.banner){B.banner.t-=rdt;if(B.banner.t<=0){B.banner=null;$('banner').style.opacity=0;if(!B.ended&&B.tips&&B.tipI<B.tips.length-1){B.tipI++;banner('',B.tips[B.tipI],2.8)}}}
  B.live=B.en.filter(e=>e.hp>0&&e.spawnT<=0);
  if(B.ended){B.endT-=rdt;updateFx(dt);try{B.S.update(dt,false)}catch(e){}if(B.endT<=0&&!B.shown){B.shown=1;showResult()}return}
  // movement
  const jv=joyVec();let mx=jv.x,my=jv.y;
  if(keys.ArrowLeft||keys.a)mx-=1;if(keys.ArrowRight||keys.d)mx+=1;if(keys.ArrowUp||keys.w)my-=1;if(keys.ArrowDown||keys.s)my+=1;
  const mm=Math.hypot(mx,my);if(mm>1){mx/=mm;my/=mm}B.mvIn=Math.min(1,mm);B.mvX=mx;B.mvY=my;
  let busy=false;try{busy=B.S.busy()}catch(e){}
  const spd=235*(1+(GB().mvs||0)/100)*(p.slowT>0?.55:1)*(busy?.35:1)*umSpd();
  p.vx+=(mx*spd-p.vx)*Math.min(1,dt*12);p.vy+=(my*spd-p.vy)*Math.min(1,dt*12);
  if(mm>.1){p.lastMove=Math.atan2(my,mx);p.walk+=dt*12;if(Math.abs(mx)>.15)p.dir=mx>0?1:-1}else p.walk=0;
  p.x=clamp(p.x+p.vx*dt,30,AW-30);p.y=clamp(p.y+p.vy*dt,40,AH-20);
  p.inv=Math.max(0,p.inv-dt);p.hitT=Math.max(0,(p.hitT||0)-dt);p.slowT=Math.max(0,p.slowT-dt);p.castT=Math.max(0,p.castT-dt);
  guTick(dt);
  // spells
  try{B.S.update(dt,atkHeld)}catch(e){if(warned++<5)console.warn('spells',e)}
  if(p.castT>0){const tgt=nearest(p,560);if(tgt){p.dir=tgt.x>=p.x?1:-1;p.aimA=Math.atan2(tgt.y-p.y,tgt.x-p.x)}}
  // allies
  if(B.helper)helperAI(B.helper,dt);hk('tick',dt);
  if(B.prot)protAI(B.prot,dt);
  // enemies
  if(B.q.uber)uberTick(dt);
  for(const e of B.en){if(e.aff&&e.hp>0&&e.spawnT<=0)affTick(e,dt);
    if(e.hp<=0)continue;
    if(e.spawnT>0){e.spawnT-=dt;continue}
    e.flash=Math.max(0,e.flash-dt);
    if(e.stun>0&&(e.boss||e.elite)&&brutal())brStun(e);
    if(e.stun>0){e.stun-=dt;e.vx*=.85;e.vy*=.85}
    else if(e.boss)bossAI(e,dt);else enemyAI(e,dt);
    if(B.out)hk('outFoe',e,dt); // mine.js: foes walk round walls
    let sf=1;if(e.slw>0){e.slw-=dt;sf=e.boss?.75:.45}if(e.rt>0){e.rt-=dt;sf*=.7}if(e.rlT>0){e.rlT-=dt;sf*=1.35}
    e.x=clamp(e.x+e.vx*dt*sf,30,AW-30);e.y=clamp(e.y+e.vy*dt*sf,40,AH-20);
  }
  // separation
  const live=B.live;
  for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],b=live[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,sp=B.ad&&B.ad.spread&&!a.boss&&!b.boss,m=(a.r+b.r)*(sp?2.8:1);if(d<m){const k=(m-d)/d*(sp&&d>a.r+b.r?.06:.5);if(!a.boss){a.x-=dx*k;a.y-=dy*k}if(!b.boss){b.x+=dx*k;b.y+=dy*k}}}
  // enemy bullets
  const pr=B.prot;
  for(const b of B.eb){b.l-=dt;if(b.l<=0)continue;
    if(b.home){const want=Math.atan2(p.y-20-b.y,p.x-b.x),cur=Math.atan2(b.vy,b.vx);let df=want-cur;while(df>Math.PI)df-=6.283;while(df<-Math.PI)df+=6.283;const sp=Math.hypot(b.vx,b.vy),na=cur+clamp(df,-b.home*dt,b.home*dt);b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<-20||b.x>AW+20||b.y<-20||b.y>AH+20)b.l=0;
    if(b.l>0&&Math.hypot(b.x-p.x,b.y-(p.y-20))<b.r+13){if(p.inv<=0){hurt(b.dmg);if(b.web)p.slowT=1.8}b.l=0}
    if(b.l>0&&pr&&!b.ren&&Math.hypot(b.x-pr.x,b.y-(pr.y-20))<b.r+14){hurtProt(b.dmg);b.l=0}}
  B.eb=B.eb.filter(b=>b.l>0);
  // telegraphs
  for(const t of B.tele){t.t+=dt;if(t.t>=t.max&&!t.fired){t.fired=1;
    if(t.pool)hazAdd(Object.assign({x:t.x,y:t.y},t.pool));
    if(t.dmg){const inT=o=>t.k==='circle'?Math.hypot(o.x-t.x,o.y-t.y)<t.r+8:segDist(o.x,o.y-10,t.x,t.y,t.x+Math.cos(t.a)*t.len,t.y+Math.sin(t.a)*t.len)<t.w/2+8;
      if(inT(p)){hurt(t.dmg);if(t.chill)p.slowT=Math.max(p.slowT,1.8)}if(pr&&!t.ren&&inT(pr))hurtProt(t.dmg);if(t.chill){puff(t.x,t.y,'#dff8ff',8);fxT(t.x,t.y-6,'star_06','#cff4ff',20,80,.35,.8)}if(t.boom){fxS('boom',t.x,t.y-10,{l:.45,sc:.7,f0:3,a:.7});B.shake=Math.max(B.shake,.15)}
      if(t.k==='circle'){ring(t.x,t.y,t.col||'#ff7a5a',t.r);if(t.r>90)au.sfx('slam')}else{B.fx.push({k:'beam',x:t.x,y:t.y,a:t.a,len:t.len,w:t.w,l:.3,m:.3,col:t.col||'#ff7a5a'});au.sfx('explode')}}}}
  B.tele=B.tele.filter(t=>t.t<t.max+.05);
  hazTick(dt);
  updateFx(dt);
  B.comboT-=rdt;if(B.comboT<=0)B.combo=0;
  // suspicion cools slowly
  updateFeel(dt);adTick(dt);rlTick(dt);asxTick(dt);kitTick(dt);
  if(B.fzT>0){B.fzT-=dt;if(B.fzT<=0)B.fz=0}if(B.wardCd>0)B.wardCd-=dt;if(B.nasT>0){B.nasT-=dt;if(B.p.hp>0)B.p.hp=Math.min(B.p.max,B.p.hp+B.nasH*dt);if(Math.random()<dt*4)puff(B.p.x+rnd(-14,14),B.p.y-30,'#8fbf5a',2)}if(B.qkT>0){B.qkT-=dt;if(B.qkT<=0)B.qk=0}if(B.awT>0)B.awT-=dt;if(B.potCd>0)B.potCd-=dt;if(B.lchB!=null){const lr=brutal()?.02:.03;B.lchB=Math.min(B.p.max*lr,B.lchB+B.p.max*lr*dt)}if(B.tonT>0){B.tonT-=dt;if(B.p.hp>0)B.p.hp=Math.min(B.p.max,B.p.hp+B.tonH*dt)}
  if(GB().regen&&B.p.hp>0&&!B.ended)B.p.hp=Math.min(B.p.max,B.p.hp+GB().regen*dt);
  if(B.witness&&!B.seen&&B.susp>0)B.susp=Math.max(0,B.susp-dt*2.2);
  // mission logic (an outing ends only when Ren heads home or goes down: outings.js)
  if(B.out){}
  else if(B.cont){
    contSpawn(dt);
    let run=true;
    if(B.mission==='hold'){run=Math.hypot(p.x-B.zone.x,p.y-B.zone.y)<B.zone.r}
    if(B.mission==='escape'){if(B.timer>0)B.timer-=dt;else if(!B.open){B.open=1;banner('The way is open','Get to the exit',1.6);au.sfx('tele')}
      if(B.open&&Math.hypot(p.x-B.exit.x,p.y-B.exit.y)<B.exit.r){win()}}
    else if(run){B.timer-=dt;if(B.timer<=0){B.timer=0;win()}}
    B.holding=run;
  }else{
    if(!B.ended&&B.wave>=0&&!B.boss&&B.en.every(e=>e.hp<=0)&&!B.waiting){B.waiting=1;setTimeout(()=>{if(B&&!B.ended){B.waiting=0;B.en=B.en.filter(e=>e.hp>0);nextWave()}},700)}
  }
  B.en=B.en.filter(e=>e.hp>0||(e.boss&&B.boss===e));
  // camera
  const k=camK();const vw=W/k,vh=H/k;
  const tx=clamp(p.x,Math.min(AW/2,vw/2-40),Math.max(AW/2,AW-vw/2+40)),ty=clamp(p.y-30,Math.min(AH/2,vh/2-40),Math.max(AH/2,AH-vh/2+40));
  B.cam.x+=(tx-B.cam.x)*Math.min(1,rdt*6);B.cam.y+=(ty-B.cam.y)*Math.min(1,rdt*6);
  B.shake=Math.max(0,B.shake-rdt*1.6);{const kd=Math.exp(-rdt*22);B.kx=(B.kx||0)*kd;B.ky=(B.ky||0)*kd}if(B.flashS>0)B.flashS-=rdt;for(const e of B.en)if(e.hk>0)e.hk-=rdt;
  hudUpdate();
}
function updateFx(dt){
  for(const f of B.fx){f.l-=dt;if(f.k==='c'){f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.y>f.fy){f.y=f.fy;f.vy*=-.35;f.vx*=.6;f.vr*=.5}}else if(f.k==='w'){f.y-=dt*70}else if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-dt*3;f.vy*=1-dt*3}else if(f.k==='ring'){f.r+=(f.R-f.r)*Math.min(1,dt*12)}else if(f.k==='bl')bloodTick(f,dt)}
  B.fx=B.fx.filter(f=>f.l>0);
  for(const n of B.num){n.l-=dt;n.y-=dt*50}B.num=B.num.filter(n=>n.l>0);
  if(B.lootFx.length){for(const f of B.lootFx)f.l-=dt;B.lootFx=B.lootFx.filter(f=>f.l>0)}
}
const camK=()=>clamp(Math.min(W,H)/430,.72,1.5)*(B&&B.zm||1);
const _dc={};function setW(id,v){v=Math.round(v*2)/2;if(_dc[id]!==v){_dc[id]=v;$(id).style.width=v+'%'}}
function setT(id,v){if(_dc[id]!==v){_dc[id]=v;$(id).textContent=v}}
function hudUpdate(){
  const p=B.p;const hp=p.hp/p.max*100;setW('hpF',hp);setW('hpG',hp);setT('hpT',Math.ceil(p.hp)+' / '+p.max);
  const ws=waveList();let obj='';
  if(B.out)obj=B.out.obj||'';
  else if(B.cont){if(B.mission==='escape')obj=B.open?'Get to the exit':'Hold out '+fmtT(Math.max(0,B.timer));else obj=(MISSION_TXT[B.mission]||'')+' '+fmtT(Math.max(0,B.timer))+(B.mission==='hold'&&!B.holding?' · get back in':'')}
  else if(B.boss)obj=B.prot?'Keep them alive':(B.q.uber&&B.boss.hp>0?(B.boss.enr2?UB.enrNow:fmt(UB.enrIn,{t:fmtT(Math.max(0,B.q.uber.enrage-(B.ubT||0)))})):'');
  else if(ws.length)obj='Wave '+Math.min(ws.length,B.wave+1)+' of '+ws.length;
  setT('wav',obj);
  if(B.boss){const bh=Math.max(0,B.boss.hp/B.boss.max*100);setW('bF',bh);setW('bG',bh)}
  if(B.witness)setW('suspF',B.susp);
  if(B.prot)setW('protF',B.prot.hp/B.prot.max*100);
  kitHud();for(const s of SPL()){const k='k_'+s.id;if(!$(k))continue;let v=0;try{v=P.tier>=s.tier?Math.ceil(B.S.cd(s.id)*40)/40:0}catch(e){}if(_dc[k]!==v){_dc[k]=v;$(k).style.setProperty('--p',v)}}
  setT('potN',P.pot);setT('nasN',P.nas||0);
  const cv2=B.combo>=8?B.combo:0;if(_dc.combo!==cv2){_dc.combo=cv2;const c=$('combo');if(cv2){c.style.opacity=1;c.innerHTML=cv2+'<small>hits</small>'}else c.style.opacity=0}
}
function win(){if(!B||B.ended)return;B.ended=1;B.won=1;if(B.kitN&&P&&P.kit&&MK.where[P.kit]&&mkLeft(P.kit).length&&Math.random()<.35)P.flags.mkPend=1;B.endT=1.6;banner('Done','',1.6);au.sfx('victory');au.music(null);
  B.eb=[];B.tele=[];B.haz=[];for(const e of B.en)if(!e.boss&&e.hp>0){e.hp=0;puff(e.x,e.y-e.r,'#fff',8)}}
function lose(){if(!B||B.ended)return;B.ended=1;B.won=0;B.endT=1.8;B.slow=.3;banner(B.reason?'Caught':'Down',B.reason||'',1.8);au.sfx('defeat');au.music(null)}
function showResult(){
  const won=B.won,q=B.q,lostOk=!won&&q.canLose;const xh=hk('end',won)||'';
  const gb=GB(),rm=1+(q.depth?dmv('r',0)/100:0),xp=Math.round((B.xp)*(won?1:.5)*(1+gb.xp/100)*rm*(P.lv<MAXLV?XP_FIGHT:1)),gold=Math.round(B.gold*(won?1:.5)*(1+gb.gold/100)*rm);
  const got=keepLoot(B.loot);
  const before=P.lv;P.gold+=gold+got.sold;const ups=gainXP(xp);const adx=B.out?null:adUpdate(won,lostOk); // an outing is not a fight: it leaves the threat level alonesave();
  $('rH').textContent=won?'Done':(B.reason?'Caught':'Down');$('rH').style.color='';
  $('rSub').textContent=won?fillN(q.name||''):(lostOk?'That one was always going to hurt.':(B.reason||'Half the pay kept.'));
  /* round summary (Gilt Ledger): three big stat tiles, then a row of reward chips */
  const rT=(ic,v,l,i)=>`<div class="rt" style="--d:${.12+i*.07}s"><i style="--ic:var(--gi-${ic})"></i><b>${v}</b><small>${l}</small></div>`,rC=(ic,v,l,cl)=>`<span class="rc ${cl||''}"><i style="--ic:var(--gi-${ic})"></i><b>${v}</b> ${l}</span>`;
  $('rRows').innerHTML=`<div class="rst">${rT('kill',B.kills,'Taken down',0)}${rT('chain',B.maxCombo,'Longest chain',1)}${rT('time',fmtT(B.t),'Time',2)}</div><div class="rrw">${rC('xp','+'+XPL,'XP')}${rC('coin','+'+gold,'Coin','cg')}${adx?rC('threat','×'+(adx.r*Math.max(1,P.adp.pw||1)).toFixed(2)+(adx.d>0?' ▲':adx.d<0?' ▼':''),esc(ADX.thr),'ct'):''}</div>`;
  $('res').classList.toggle('lost',!won);
  $('rLv').innerHTML=(adx&&adx.kind?`<div class="note" style="text-align:left"><b>${adx.kind==='fast'?ADX.up:ADX.down}.</b> ${adx.kind==='fast'?ADX.upD:ADX.downD}${adx.line?`<br><i>${esc(adx.line)}</i>`:''}</div>`:'')+(ups.length?`<div class="lvup">Level ${before} → ${P.lv} · +${ups.length} point${ups.length>1?'s':''} for the notebook</div>`:'')+xh+lootHtml(got);
  if(ups.length)setTimeout(()=>au.sfx('levelup'),400);
  const retry=!won&&!lostOk&&B.opt&&B.opt.retry;
  $('rOk').textContent=won||lostOk?'Continue':'Back to Lantern Row';show('rRetry',!!retry);
  show('res',true);
  const cb=B.onEnd,w=won,S=B.S,bd=B.cont&&q.boss?!!B.bossDone:null; // bd: did the boss go down in a timed bout (the story reads it)
  let used=0;const end=()=>{show('res',false);try{S&&S.destroy()}catch(e){}B=null};
  $('rOk').onclick=()=>{if(used++)return;au.sfx('ui');end();if(won||lostOk)cb&&cb(w,lostOk,bd);else toHub('Patched up. The story picks up from this fight.')};
  $('rRetry').onclick=()=>{if(used++)return;au.sfx('select');end();retry()};
}

