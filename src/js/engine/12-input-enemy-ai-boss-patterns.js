/* --- input --- */
const JR=58;
function joyVec(){if(TR&&TR.mv)return TR.mv;if(joy.id==null)return{x:0,y:0,m:0};const dx=joy.x-joy.x0,dy=joy.y-joy.y0,m=Math.hypot(dx,dy),D=5;if(m<D)return{x:0,y:0,m:0};
  // gentle start, full speed well before the edge: small thumb moves give fine control, a push gives full run
  const r=Math.min(1,(m-D)/(JR*.82-D)),k=Math.min(1,.18+.82*Math.pow(r,1.25));return{x:dx/m*k,y:dy/m*k,m:k}}
cv.addEventListener('pointerdown',e=>{
  if(mode==='cine'){if(CN){if(CN.ready){au.sfx('ui');cineEnd()}else cineSkip()}return}
  if(mode==='growth'){if(GR&&GR.ready){au.sfx('ui');const d=GR.done;GR=null;d&&d()}else grSkip();return}
  if(mode==='scene'){tapScene();return}
  if(mode!=='battle'||!B||B.paused)return;
  if(B.intro){if(B.intro.t>.6)biEnd();return}
  if(joy.id==null&&e.clientX<W*.6){joy.id=e.pointerId;joy.x0=joy.x=e.clientX;joy.y0=joy.y=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}}
});
cv.addEventListener('pointermove',e=>{if(e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY;
  // the base follows the thumb when it slides past the ring, so you never lose control mid-fight
  const dx=joy.x-joy.x0,dy=joy.y-joy.y0,m=Math.hypot(dx,dy),F=JR*1.35;if(m>F){joy.x0+=dx/m*(m-F);joy.y0+=dy/m*(m-F)}}});
const endJoy=e=>{if(e.pointerId===joy.id){joy.id=null;joy.lx=joy.x0;joy.ly=joy.y0}};
cv.addEventListener('pointerup',endJoy);cv.addEventListener('pointercancel',endJoy);
const ka=$('kAtk');
ka.addEventListener('pointerdown',e=>{e.preventDefault();if(B&&B.intro){if(B.intro.t>.6)biEnd();return}atkHeld=true;ka.classList.add('on')});
['pointerup','pointercancel','pointerleave'].forEach(ev=>ka.addEventListener(ev,()=>{atkHeld=false;ka.classList.remove('on')}));
['skip','volley','needle','halo','starfall','thousand'].forEach(id=>{const el=$('k_'+id);if(el)el.addEventListener('pointerdown',e=>{e.preventDefault();useSkill(id)})});
$('potB').addEventListener('pointerdown',e=>{e.preventDefault();usePotion()});
$('nasB').addEventListener('pointerdown',e=>{e.preventDefault();useNaswar()});
$('pzB').addEventListener('click',()=>pause(true));
$('pzR').addEventListener('click',()=>pause(false));
$('pzQ').addEventListener('click',()=>{if(!B)return;pause(false);B.ended=1;try{B.S&&B.S.destroy()}catch(e){}B=null;toHub('Back on Lantern Row. You can pick it up again from the story button.')});
function pause(on){if(!B||B.ended)return;$('pzQ').textContent=B.p3?'Save and leave':'Back to Lantern Row';B.paused=on;show('pause',on);atkHeld=false;joy.id=null;au.sfx('ui')}
addEventListener('keydown',e=>{
  if(e.target&&e.target.tagName==='INPUT')return;
  keys[e.key.length===1?e.key.toLowerCase():e.key]=true;
  if(mode==='battle'){const k=e.key.toLowerCase();
    if(k===' '||k==='j')atkHeld=true;
    const map={k:'skip',shift:'skip',l:'volley',u:'needle',i:'halo',o:'starfall',y:'thousand'};if(map[k])useSkill(map[k]);
    if(k==='p')usePotion();if(e.key==='Escape')pause(!(B&&B.paused));
    if(k===' ')e.preventDefault();}
  else if(mode==='scene'&&(e.key===' '||e.key==='Enter')){if(SC&&SC.wait==='card')$('card').click();else tapScene()}
  else if(mode==='cine'&&(e.key===' '||e.key==='Enter')&&CN){if(CN.ready)cineEnd();else cineSkip()}
  else if(mode==='growth'&&(e.key===' '||e.key==='Enter')&&GR&&GR.ready){const d=GR.done;GR=null;d&&d()}
});
addEventListener('keyup',e=>{keys[e.key.length===1?e.key.toLowerCase():e.key]=false;const k=e.key.toLowerCase();if(k===' '||k==='j')atkHeld=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='battle'&&B&&!B.paused&&!B.ended)pause(true)});

/* --- late-game enemy AI (chapters 37-100): each type has its own attack --- */
const segD=(px,py,x1,y1,x2,y2)=>{const vx=x2-x1,vy=y2-y1,l=vx*vx+vy*vy||1;let t=((px-x1)*vx+(py-y1)*vy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(px-x1-t*vx,py-y1-t*vy)};
const rest=(e,t)=>{e.vx*=.9;e.vy*=.9;if(e.t<=0){e.st='move';e.cd=t||rnd(1.6,2.4)}};
const LATEAI={
 /* gold guard: swings the weight round in a circle, or throws it straight at you */
 flail(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d<150){e.st='wind';e.t=.7;e.k=0;tele({k:'circle',x:e.x,y:e.y,r:105,max:.7,dmg:e.dmg,col:'#ffd060'})}
   else if(e.cd<=0&&d<300){e.st='wind';e.t=.6;e.k=1;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:290,w:38,max:.6,dmg:e.dmg*1.1,col:'#ffd060'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;e.tx=e.x;e.ty=e.y;if(e.t<=0){e.st='attack';e.t=.4;au.sfx(e.k?'shoot':'slam')}}
  else if(e.st==='attack'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.5}}
  else rest(e,rnd(1.8,2.6))},
 /* chainbound: throws its chain; if it catches you it drags you in, then slams */
 hook(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d>110&&d<380){e.st='wind';e.t=.65;e.la=Math.atan2(dy,dx);e.len=Math.min(400,d+50);tele({k:'line',x:e.x,y:e.y,a:e.la,len:e.len,w:34,max:.65,vis:1,col:'#c8c8d0'})}
   else if(e.cd<=0&&d<=110){e.st='cast';e.t=.55;tele({k:'circle',x:e.x,y:e.y,r:85,max:.55,dmg:e.dmg,col:'#ff7a5a'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){const x2=e.x+Math.cos(e.la)*e.len,y2=e.y+Math.sin(e.la)*e.len;B.fx.push({k:'beam',x:e.x,y:e.y,a:e.la,len:e.len,w:10,l:.25,m:.25,col:'#c8c8d0'});au.sfx('shoot');
    if(segD(p.x,p.y-10,e.x,e.y,x2,y2)<30){hurtT(p,e.dmg*.6);if(p===B.p){const k=.6;p.x+=(e.x-p.x)*k;p.y+=(e.y-p.y)*k;B.slowT=Math.max(B.slowT,.6)}e.st='cast';e.t=.5;tele({k:'circle',x:e.x,y:e.y,r:85,max:.5,dmg:e.dmg,col:'#ff7a5a'})}else{e.st='rec';e.t=.6}}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.5;B.shake=Math.max(B.shake,.15)}}
  else rest(e,rnd(2,3))},
 /* weigher: keeps away and drops a heavy weight where you stand (slows you), or sends two brass weights */
 weigh(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d<230)away(e.spd);else if(d>330)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&d<520){e.st='cast';e.t=.9;e.n=(e.n||0)+1;if(e.n%2){tele({k:'circle',x:p.x,y:p.y,r:80,max:.9,dmg:e.dmg*1.2,chill:1,col:'#ffd890'})}else e.st='wind'}}
  else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=.4){const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i+=2)shoot(e.x,e.y-26,a+i*.22,190,e.dmg*.8,'#ffd27a',{r:10,home:.9});au.sfx('shoot');e.st='rec';e.t=.5;e.cd=rnd(2.2,3)}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.4;e.cd=rnd(2.2,3)}}
  else{e.vx*=.9;e.vy*=.9;if(e.t<=0)e.st='move'}},
 /* lampless: fast and flickering; it bites, eats some of your light (slows you) and heals itself */
 drain(e,dt,p,dx,dy,d,ux,uy,toward){
  e.alpha=.84+.14*Math.sin(e.ph*1.5); // flickers, but never fades enough to vanish on dark ground (was .45-.95)
  if(e.st==='move'){toward(e.spd*(d<200?1.35:1));if(d<58&&e.cd<=0){e.st='wind';e.t=.35}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.25;if(d<72){hurtT(p,e.dmg);e.hp=Math.min(e.max,e.hp+e.dmg*.8);if(p===B.p)B.slowT=Math.max(B.slowT,.9);puff(p.x,p.y-24,'#3a3a44',8)}B.fx.push({k:'arc',x:e.x,y:e.y-18,a:Math.atan2(dy,dx),r:38,l:.18,m:.18,col:'#9a9aa8'})}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.45}}
  else rest(e,rnd(1.2,1.8))},
 /* deep eel: swims in S-curves, then shoots forward in a line, throwing sparks out to the sides */
 eel(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){const a=Math.atan2(dy,dx)+Math.sin(e.ph*.9)*1.0;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*3;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*3;
   if(d<240&&e.cd<=0){e.st='wind';e.t=.45;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:270,w:e.r*1.8,max:.45,vis:1,col:'#7fe8ff'})}}
  else if(e.st==='wind'){e.vx*=.75;e.vy*=.75;if(e.t<=0){e.st='attack';e.t=.3;e.vx=Math.cos(e.la)*e.spd*5;e.vy=Math.sin(e.la)*e.spd*5;for(let i=-1;i<=1;i+=2)shoot(e.x,e.y-10,e.la+i*1.5,170,e.dmg*.5,'#9af0ff',{r:6});au.sfx('dash')}}
  else if(e.st==='attack'){if(d<e.r+20)hurtT(p,e.dmg);if(e.t<=0){e.st='rec';e.t=.45}}
  else rest(e,rnd(1.5,2.2))},
 /* hollowling: walks up slowly and bursts into ash; the burst costs it a third of its health */
 hollow(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(d<95&&e.cd<=0){e.st='wind';e.t=.8;tele({k:'circle',x:e.x,y:e.y,r:90,max:.8,dmg:e.dmg*1.3,col:'#b8b8c4',boom:1})}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.35;puff(e.x,e.y-20,'#8a8a94',14);e.hp=Math.max(1,e.hp-e.max*.33)}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(2,2.8))},
 /* siege marine: leaps in from range and lands on you, then fights hand to hand */
 board(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(e.cd<=0&&d>150&&d<430){e.st='cast';e.t=.7;e.jx=p.x;e.jy=p.y;e.sx=e.x;e.sy=e.y;tele({k:'circle',x:p.x,y:p.y,r:62,max:.7,dmg:e.dmg*1.2,col:'#ff9a5a'})}else if(d<54){e.st='wind';e.t=.4}}
  else if(e.st==='cast'){const f=1-Math.max(0,e.t)/.7;e.vx=0;e.vy=0;e.x=e.sx+(e.jx-e.sx)*f;e.y=e.sy+(e.jy-e.sy)*f;e.alpha=1;if(e.t<=0){e.st='rec';e.t=.5;e.cd=rnd(3,4);B.shake=Math.max(B.shake,.12)}}
  else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='attack';e.t=.2;if(d<68)hurtT(p,e.dmg);B.fx.push({k:'arc',x:e.x,y:e.y-18,a:Math.atan2(dy,dx),r:40,l:.18,m:.18,col:'#ffcf9a'})}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.5}}
  else{e.vx*=.9;e.vy*=.9;if(e.t<=0)e.st='move'}},
 /* taker: a slow brass machine that drinks light down a long beam */
 beam(e,dt,p,dx,dy,d,ux,uy,toward,away){
  if(e.st==='move'){if(d>260)toward(e.spd);else if(d<160)away(e.spd*.6);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&d<460){e.st='wind';e.t=.95;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y-20,a:e.la,len:440,w:46,max:.95,dmg:e.dmg*1.4,col:'#9ae8ff'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.4;e.hp=Math.min(e.max,e.hp+e.max*.05)}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(2.4,3.2))}
};
/* --- enemy AI --- */
function enemyAI(e,dt){
  const p=(e.tg&&e.tg.hp>0)?e.tg:B.p,dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;let ux=dx/d,uy=dy/d;
  if(B.ad&&B.ad.spread&&e.fl&&d>110){const a=Math.atan2(uy,ux)+e.fl*Math.min(1,(d-110)/220);ux=Math.cos(a);uy=Math.sin(a)}
  e.face=dx>=0?1:-1;e.ph+=dt*6;
  const toward=(sp)=>{e.vx+=(ux*sp-e.vx)*Math.min(1,dt*4);e.vy+=(uy*sp-e.vy)*Math.min(1,dt*4)};
  const away=(sp)=>{e.vx+=(-ux*sp-e.vx)*Math.min(1,dt*3);e.vy+=(-uy*sp-e.vy)*Math.min(1,dt*3)};
  e.t-=dt;e.cd-=dt*(brutal()?1+.2*brF():1);
  const ai=e.d.ai;
  if(ai==='hop'){e.vx*=1-dt*3.5;e.vy*=1-dt*3.5;if(e.t<=0){e.vx=ux*e.spd*2.8;e.vy=uy*e.spd*2.8;e.t=rnd(.8,1.2);e.st='attack'}else if(e.t<.3)e.st='wind';else e.st='move'}
  else if(ai==='flit'){const a=Math.atan2(dy,dx)+Math.sin(e.ph*.5)*.9;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*3;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*3;e.st='move'}
  else if(ai==='lunge'||ai==='knight'){
    if(e.st==='move'){toward(e.spd);if(d<190&&e.cd<=0){if(ai==='knight'&&Math.random()<.5){e.st='cast';e.t=.5}else{e.st='wind';e.t=.55;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:240,w:e.r*1.6,max:.55,vis:1})}}}
    else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='attack';e.t=.33;e.vx=Math.cos(e.la)*e.spd*4.3;e.vy=Math.sin(e.la)*e.spd*4.3}}
    else if(e.st==='attack'){if(d<e.r+20)hurtT(p,e.dmg);if(e.t<=0){e.st='rec';e.t=.5}}
    else if(e.st==='cast'){e.vx*=.85;e.vy*=.85;if(e.t<=0){const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i++)shoot(e.x,e.y-20,a+i*.25,250,e.dmg*.8,'#b46bff');au.sfx('shoot');e.st='rec';e.t=.6}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0){e.st='move';e.cd=rnd(1.4,2.2)}}
  }
  else if(ai==='melee'){
    if(e.st==='move'){toward(e.spd);if(d<52){e.st='wind';e.t=.42}}
    else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='attack';e.t=.2;if(d<66)hurtT(p,e.dmg);B.fx.push({k:'arc',x:e.x,y:e.y-18,a:Math.atan2(dy,dx),r:40,l:.18,m:.18,col:'#ffcf9a'})}}
    else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.5}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0)e.st='move'}
  }
  else if(ai==='archer'||ai==='mage'){
    const keep=ai==='mage'?260:240;
    if(e.st==='move'){if(d<keep-50)away(e.spd);else if(d>keep+70)toward(e.spd);else{e.vx*=.9;e.vy*=.9}
      if(e.cd<=0&&d<520){e.st='wind';e.t=ai==='mage'?.6:.5}
      if(ai==='mage'&&e.t<=0&&Math.random()<.004){const a=rnd(0,6.28);puff(e.x,e.y-20,'#b46bff',8);e.x=clamp(p.x+Math.cos(a)*keep,50,AW-50);e.y=clamp(p.y+Math.sin(a)*keep,50,AH-50);puff(e.x,e.y-20,'#b46bff',8);au.sfx('tele')}}
    else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){const a=Math.atan2(dy,dx);
      if(ai==='archer')shoot(e.x,e.y-20,a,360,e.dmg,'#ffe1a1',{r:5,arrow:1});else for(let i=-1;i<=1;i++)shoot(e.x,e.y-24,a+i*.3,210,e.dmg,'#c77dff',{home:1.4,r:8});
      au.sfx('shoot');e.st='rec';e.t=.4;e.cd=rnd(1.8,2.6)}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0)e.st='move'}
  }
  else if(ai==='slammer'||ai==='ogre'){
    const R=ai==='ogre'?130:95,wt=ai==='ogre'?1:.9;
    if(e.st==='move'){toward(e.spd);if(d<R+20&&e.cd<=0){e.st='wind';e.t=wt;tele({k:'circle',x:e.x,y:e.y,r:R,max:wt,dmg:e.dmg,col:'#ff5a3a'})}}
    else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.4;au.sfx('slam');B.shake=Math.max(B.shake,.25);ring(e.x,e.y,'#ffb08a',R)}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0){e.st='move';e.cd=rnd(2.6,3.6)}}
  }
  else if(ai==='spider'){
    if(e.st==='move'){const a=Math.atan2(dy,dx)+Math.sin(e.ph*1.3)*.8;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*4;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*4;
      if(e.cd<=0&&d<360&&d>120){e.st='wind';e.t=.35}}
    else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){shoot(e.x,e.y-12,Math.atan2(dy,dx),280,e.dmg*.6,'#e9e9ff',{web:1,r:9});au.sfx('shoot');e.st='move';e.cd=rnd(2.5,3.5)}}
  }
  else if(ai==='wraith'){
    if(e.st==='move'){toward(e.spd*.6);e.alpha=.55+.25*Math.sin(e.ph);if(e.cd<=0){e.st='fade';e.t=.4}}
    else if(e.st==='fade'){e.alpha=Math.max(0,e.t/.4);if(e.t<=0){const a=rnd(0,6.28);e.x=clamp(p.x+Math.cos(a)*75,40,AW-40);e.y=clamp(p.y+Math.sin(a)*75,40,AH-40);e.st='wind';e.t=.45;e.alpha=1;au.sfx('tele');tele({k:'circle',x:e.x,y:e.y,r:70,max:.45,dmg:e.dmg,col:'#b9a7ff'})}}
    else if(e.st==='wind'){if(e.t<=0){e.st='rec';e.t=.6}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0){e.st='move';e.cd=rnd(2.6,3.6)}}
  }
  else if(ai==='drake'){
    if(e.st==='move'){if(d>230)toward(e.spd);else if(d<150)away(e.spd*.7);else{e.vx*=.92;e.vy*=.92}if(e.cd<=0&&d<380){e.st='wind';e.t=.5;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y,a:e.la,len:300,w:70,max:.5,vis:1})}}
    else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='attack';e.t=.6;e.bt=0}}
    else if(e.st==='attack'){e.bt-=dt;if(e.bt<=0){e.bt=.07;shoot(e.x,e.y-26,e.la+rnd(-.28,.28),300,e.dmg*.45,'#ff8a3a',{r:8,fire:1});if(Math.random()<.3)au.sfx('shoot')}if(e.t<=0){e.st='rec';e.t=.5}}
    else{e.vx*=.9;e.vy*=.9;if(e.t<=0){e.st='move';e.cd=rnd(2.6,3.4)}}
  }
  else if(LATEAI[ai])LATEAI[ai](e,dt,p,dx,dy,d,ux,uy,toward,away);
  if(e.d.touch&&d<e.r+18)hurtT(p,e.dmg);
}
/* --- boss patterns --- */
function bossAI(b,dt){
  const p=B.p,dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy)||1;
  b.face=dx>=0?1:-1;b.ph+=dt*5;
  const sp=b.enr?1.3:1;const col=b.d.bul||'#ff5a7a';const bs=230+b.tier*9;
  if(!b.enr&&b.hp<b.max*.5){b.enr=1;banner('Enraged','',1.2);au.sfx('bossRoar');B.shake=.4}
  if(d<b.r+18)hurt(b.dmg*.6,b);
  const BR=brutal();if(BR&&brTick(b,dt))return;
  b.t-=dt*sp;
  if(!b.pat){b.vx*=.9;b.vy*=.9;b.vx+=dx/d*30*dt;b.vy+=dy/d*30*dt;b.st='idle';if(b.t<=0){const pats=b.d.pats&&b.d.pats.length?b.d.pats:['chase','fan'];b.pat=BR?brNext(b,pats):pats[b.pi%pats.length];b.pi++;b.ps=0;b.t=0;startPat(b)}return}
  const pat=b.pat,done=()=>{b.pat=null;b.t=BR?(b.enr?.1:.22)+BRK.gp*brL():b.enr?.25:.45;b.st='idle';b.alpha=1};
  if(pat==='chase'){b.st='move';b.vx+=(dx/d*b.spd*1.15-b.vx)*dt*4;b.vy+=(dy/d*b.spd*1.15-b.vy)*dt*4;if(b.t<=-2.1)done()}
  else if(pat==='lunge'){if(b.ps===0){b.st='wind';b.vx*=.8;b.vy*=.8;if(b.t<=-.6){b.ps=1;b.t=0;b.vx=Math.cos(b.la)*b.spd*4.6;b.vy=Math.sin(b.la)*b.spd*4.6;b.st='attack'}}
    else if(b.ps===1){if(b.t<=-.45){b.ps=2;b.t=0}}else{b.vx*=.85;b.vy*=.85;if(b.t<=-.35){if(b.enr&&!b.l2){b.l2=1;b.ps=0;b.t=0;startPat(b)}else{b.l2=0;done()}}}}
  else if(pat==='slam'){b.vx*=.8;b.vy*=.8;b.st='wind';if(b.ps===0&&b.t<=-.95){b.ps=1;b.st='attack';au.sfx('slam');B.shake=.45;ring(b.x,b.y,col,b.slR)}if(b.t<=-1.35)done()}
  else if(pat==='fan'){b.vx*=.85;b.vy*=.85;b.st=b.t>-.45?'wind':'attack';const vol=b.enr?3:2;
    if(b.t<=-.45-b.ps*.38&&b.ps<vol){const a=Math.atan2(dy,dx),n=b.enr?9:7;for(let i=0;i<n;i++)shoot(b.x,b.y-b.r,a+(i-(n-1)/2)*.17,bs,b.dmg*.7,col);au.sfx('shoot');b.ps++}
    if(b.ps>=vol&&b.t<=-.45-vol*.38-.2)done()}
  else if(pat==='spiral'){b.vx*=.9;b.vy*=.9;b.st='attack';b.bt=(b.bt||0)-dt;if(b.bt<=0){b.bt=b.enr?.06:.085;const k=b.enr?3:2;for(let i=0;i<k;i++)shoot(b.x,b.y-b.r,b.sa+i*Math.PI*2/k,bs*.8,b.dmg*.55,col);b.sa+=.31;if(Math.random()<.2)au.sfx('shoot')}if(b.t<=-2.6)done()}
  else if(pat.startsWith('summon')){b.st='wind';b.vx*=.85;b.vy*=.85;if(b.ps===0&&b.t<=-.7){b.ps=1;const tp=pat.split(':')[1]||'slime';const n=b.enr?4:3;const alive=B.en.filter(e=>e.hp>0&&!e.boss).length;
      for(let i=0;i<n&&alive+i<12;i++){const a=i/n*6.28+rnd(0,.5);const e=spawn(tp,b.tier,clamp(b.x+Math.cos(a)*110,50,AW-50),clamp(b.y+Math.sin(a)*110,50,AH-50),.3);if(e)puff(e.x,e.y-10,'#c77dff',10)}au.sfx('summon')}
    if(b.t<=-1.1)done()}
  else if(BRP.includes(pat))brPat(b,dt,done,col,bs);
  else if(pat==='teleport'){if(b.ps===0){b.alpha=Math.max(0,1+b.t/.35);b.st='wind';if(b.t<=-.35){b.ps=1;const a=rnd(0,6.28);puff(b.x,b.y-b.r,col,16);b.x=clamp(p.x+Math.cos(a)*150,60,AW-60);b.y=clamp(p.y+Math.sin(a)*150,60,AH-60);b.alpha=1;au.sfx('tele');tele({k:'circle',x:b.x,y:b.y,r:110,max:.6,dmg:b.dmg,col})}}
    else{b.st='attack';if(b.t<=-1.05)done()}}
  else if(pat==='rain'){b.vx*=.9;b.vy*=.9;b.st='wind';if(b.ps===0){b.ps=1;const n=b.enr?7:5;tele({k:'circle',x:p.x,y:p.y,r:70,max:1,dmg:b.dmg*.9,col});for(let i=0;i<n;i++){const a=rnd(0,6.28),r=rnd(60,200);tele({k:'circle',x:clamp(p.x+Math.cos(a)*r,30,AW-30),y:clamp(p.y+Math.sin(a)*r,30,AH-30),r:70,max:1+i*.08,dmg:b.dmg*.9,col})}}if(b.t<=-1.6)done()}
  else if(pat==='beam'){b.vx*=.85;b.vy*=.85;b.st='wind';if(b.ps===0){b.ps=1;const a=Math.atan2(dy,dx);const n=b.enr?3:1;for(let i=0;i<n;i++)tele({k:'line',x:b.x,y:b.y-b.r*.6,a:a+(i-(n-1)/2)*.45,len:1100,w:46,max:.85,dmg:b.dmg*1.1,col,beam:1})}if(b.t<=-1.2)done()}
  else if(pat==='ring'){b.vx*=.85;b.vy*=.85;b.st=b.t>-.5?'wind':'attack';if(b.ps<2&&b.t<=-.5-b.ps*.4){const n=b.enr?22:16,off=b.ps*.5;for(let i=0;i<n;i++)shoot(b.x,b.y-b.r,i/n*6.28+off,bs*.85,b.dmg*.6,col);au.sfx('shoot');b.ps++}if(b.t<=-1.4)done()}
  else done();
}
