/* --- battle drawing --- */
/* ================= FEEL: lighting, impact, gibs, orbs, kill streaks ================= */
const DARK={sewer:.86,mine:.85,rift:.8,void:.82,hall:.72,tower:.7,arena:.62,docks:.7,swamp:.72,forest:.62,city:.66,court:.6,basin:.84,seam:.86,pit:.72,wall:.66,market:.58};
  Object.assign(DARK,{ironship:.68,calder:.5,ironrow:.78,weighhouse:.6,scaletower:.66,shaft:.84,deep:.72,siegewall:.7,blackship:.8,hollow:.62,epilogue:.55});
let LC=null,LG=null;
function glowDot(c,x,y,r,a){const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.45,`rgba(0,0,0,${a*.8})`);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
function lightPass(k,sx,sy){
  const D=3,w=Math.max(1,Math.ceil(W/D)),h=Math.max(1,Math.ceil(H/D));
  if(!LC||LC.width!==w||LC.height!==h){if(LC){LC.width=LC.height=0}LC=document.createElement('canvas');LC.width=w;LC.height=h;LG=LC.getContext('2d')}
  const dark=Math.min(.93,(B.q.dark!=null?B.q.dark:DARK[B.q.area]!=null?DARK[B.q.area]:.68)+(B.boss?.05:0)+dmv('dark',0));
  const toS=(x,y)=>[((x-B.cam.x)*k+W/2+sx)/D,((y-B.cam.y)*k+H/2+sy)/D],kk=k/D;
  const L=[];// [x,y,r,strength,color]
  const fl=1+.05*Math.sin(T*11)+.04*Math.sin(T*23.7);
  L.push([B.p.x,B.p.y-30,260*fl,1,'#ffe2b0']);
  try{B.S.lights&&B.S.lights((x,y)=>L.push([x,y,70,.85,'#9ff3ff']))}catch(err){}
  for(const b of B.eb)if(L.length<150)L.push([b.x,b.y,46,.7,b.col]);
  if(B.out)hk('outLights',L);
  for(const d of B.decor)if(d.t==='lamp'||d.t==='torch')L.push([d.x,d.y-50*d.s,190*d.s*(1+.06*Math.sin(T*9+d.x)),.95,d.t==='torch'?'#ff9a4a':'#ffd98a']);
  for(const f of B.fx)if(f.k==='ring'&&L.length<190)L.push([f.x,f.y,f.r*1.4+30,.8,f.col]);else if(f.k==='beam')L.push([f.x+Math.cos(f.a)*f.len/2,f.y+Math.sin(f.a)*f.len/2,f.len*.6,.8,f.col]);
  for(const f of B.lootFx)L.push([f.x,f.y-30,90+f.r*20,.9,f.col]);
  for(const o of (B.orbs||[]))L.push([o.x,o.y,70,.9,'#ff4a5a']);
  for(const e of B.live)if(e.boss||e.elite)L.push([e.x,e.y-e.r,e.r*3,.45,e.boss?(e.d.bul||'#ff6a4a'):'#ffcf4a']);
  LG.globalCompositeOperation='source-over';LG.clearRect(0,0,w,h);LG.fillStyle=`rgba(4,5,10,${dark})`;LG.fillRect(0,0,w,h);
  LG.globalCompositeOperation='destination-out';
  for(const l of L){const [x,y]=toS(l[0],l[1]),r=l[2]*kk;if(x<-r||y<-r||x>w+r||y>h+r)continue;glowDot(LG,x,y,r,l[3])}
  LG.globalCompositeOperation='source-over';
  g.save();g.setTransform(DPR,0,0,DPR,0,0);g.drawImage(LC,0,0,W,H);
  // coloured light on top, additive
  g.globalCompositeOperation='lighter';
  for(const l of L){if(l===L[0])continue;const x=(l[0]-B.cam.x)*k+W/2+sx,y=(l[1]-B.cam.y)*k+H/2+sy,r=l[2]*k*.55;if(x<-r||y<-r||x>W+r||y>H+r)continue;
    const c=hexA(l[4]||'#ffffff',.16*l[3]),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  g.restore();
}
/* Atmosphere, per area: slow fog banks lying on the floor (drawn under the light pass, so they only show
   where there is light, the way fog does), and things hanging in the air above it (drawn after, glowing). */
const ATM={sewer:{fog:'#5a6e58',fa:.2,m:'#a8e07a',mk:'spore',mn:26},mine:{fog:'#6a5a48',fa:.16,m:'#ffc070',mk:'dust',mn:30},
  docks:{fog:'#7a8ca0',fa:.17,m:'#d8e6f4',mk:'dust',mn:18},swamp:{fog:'#4a6a4a',fa:.26,m:'#d8ff7a',mk:'fly',mn:20},
  seam:{fog:'#4a6a8a',fa:.2,m:'#8fe9ff',mk:'spark',mn:30},rift:{fog:'#6a2a2a',fa:.2,m:'#ff8a4a',mk:'ember',mn:34},
  void:{fog:'#4a2a6a',fa:.22,m:'#c89aff',mk:'spark',mn:30},wall:{fog:'#6a6e78',fa:.2,m:'#ffb060',mk:'ember',mn:22},
  city:{fog:'#5a5a68',fa:.18,m:'#ffb060',mk:'ember',mn:18},market:{fog:'#6a6258',fa:.14,m:'#ffe0a0',mk:'dust',mn:22},
  basin:{fog:'#4a6a7a',fa:.19,m:'#a8e8ff',mk:'dust',mn:22},pit:{fog:'#6a5a4a',fa:.15,m:'#ffd08a',mk:'dust',mn:26},
  archive:{fog:'#6a6050',fa:.12,m:'#ffe6b0',mk:'dust',mn:32},office:{fog:'#5a5a60',fa:.1,m:'#ffe6b0',mk:'dust',mn:20},
  court:{fog:'#8a8070',fa:.1,m:'#ffe6b0',mk:'dust',mn:24},rooftop:{fog:'#6a6e7a',fa:.2,m:'#ffb060',mk:'ember',mn:16},
  forest:{fog:'#4a5a4a',fa:.22,m:'#d8ff7a',mk:'fly',mn:20},hall:{fog:'#5a5468',fa:.12,m:'#c8e8ff',mk:'dust',mn:24},
  tower:{fog:'#5a5468',fa:.16,m:'#c8e8ff',mk:'spark',mn:22},arena:{fog:'#6a6e78',fa:.16,m:'#ffb060',mk:'ember',mn:18}};
  Object.assign(ATM,{ironship:{fog:'#7a8ca0',fa:.18,m:'#d8e6f4',mk:'dust',mn:18},calder:{fog:'#c8a070',fa:.1,m:'#ffe6a0',mk:'dust',mn:24},ironrow:{fog:'#5a4a40',fa:.2,m:'#ffa050',mk:'ember',mn:30},weighhouse:{fog:'#b0a890',fa:.1,m:'#fff2d0',mk:'dust',mn:26},scaletower:{fog:'#6a5a70',fa:.14,m:'#ffe0b0',mk:'dust',mn:22},shaft:{fog:'#3a5a70',fa:.2,m:'#8fe9ff',mk:'spark',mn:26},deep:{fog:'#3a9ab8',fa:.2,m:'#c8f8ff',mk:'spark',mn:40},siegewall:{fog:'#6a3a2a',fa:.22,m:'#ff9a40',mk:'ember',mn:36},blackship:{fog:'#8a8a98',fa:.24,m:'#b8b8c8',mk:'dust',mn:24},hollow:{fog:'#9a9aa0',fa:.28,m:'#d0d0d4',mk:'dust',mn:44},epilogue:{fog:'#c88a6a',fa:.1,m:'#ffe0a0',mk:'dust',mn:18}});
function mixHex(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function atmosInit(){const a=ATM[B.q.area]||{fog:'#5a5a64',fa:.16,m:'#ffe6b0',mk:'dust',mn:22};
  const fog=[],tx=['smoke_04','smoke_07','smoke_09'];
  for(let i=0;i<26;i++)fog.push({x:rnd(-150,AW+150),y:rnd(-100,AH+100),s:rnd(380,720),t:tx[i%3],r:rnd(0,6.283),vr:rnd(-.03,.03),vx:rnd(6,16)*(i%2?1:-1),vy:rnd(-3,3),a:rnd(.6,1)});
  const m=[];for(let i=0;i<a.mn;i++)m.push({x:rnd(0,1),y:rnd(0,1),z:rnd(.5,1.4),ph:rnd(0,6.283),sp:rnd(.6,1.4)});
  B.atm={c:a,fog,m};return B.atm}
function atmosDraw(k,top){if(!B)return;const A=B.atm||atmosInit(),c=A.c;if(top===0){A.dt=Math.min(.05,T-(A.lt||T));A.lt=T}const dt=A.dt||0;
  const vw=W/k,vh=H/k,x0=B.cam.x-vw/2,y0=B.cam.y-vh/2;
  if(top!==1){ // fog banks (0: under the light, 2: a faint veil over it), world space, wrapping around the arena
    const veil=top===2,fc=veil?mixHex(c.fog,'#c8ccd4',.35):c.fog,fm=veil?.42:1.5;
    for(const f of A.fog){if(!veil){f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt}if(f.x>AW+250)f.x=-250;if(f.x<-250)f.x=AW+250;
      if(f.x+f.s<x0||f.x-f.s>x0+vw||f.y+f.s<y0||f.y-f.s>y0+vh)continue;
      const t=ASC.fxTex&&ASC.fxTex(f.t,fc);if(!t)continue;g.save();g.globalAlpha=Math.min(1,c.fa*fm)*f.a*(.75+.25*Math.sin(T*.3+f.r));g.translate(f.x,f.y);g.rotate(f.r);g.scale(1,.55);g.drawImage(t,-f.s/2,-f.s/2,f.s,f.s);g.restore()}
    g.globalAlpha=1;return}
  // motes in the air: they live in view space and wrap, so there are always a few around
  const gt=ASC.fxTex&&ASC.fxTex('circle_05',c.m);if(!gt)return;g.save();g.globalCompositeOperation='lighter';
  for(const p of A.m){let vx=0,vy=0;
    if(c.mk==='ember'){vx=12;vy=-34}else if(c.mk==='spore'){vx=Math.sin(T*.5+p.ph)*8;vy=-10}else if(c.mk==='fly'){vx=Math.cos(T*1.3*p.sp+p.ph)*30;vy=Math.sin(T*1.7*p.sp+p.ph*2)*22}else if(c.mk==='spark'){vx=Math.sin(T+p.ph)*10;vy=-22}else{vx=6+Math.sin(T*.4+p.ph)*6;vy=Math.cos(T*.3+p.ph)*5}
    p.x+=vx*p.sp*dt/vw;p.y+=vy*p.sp*dt/vh;p.x-=Math.floor(p.x);p.y-=Math.floor(p.y);
    const wx=x0+p.x*vw,wy=y0+p.y*vh,fl=c.mk==='fly'?Math.max(0,Math.sin(T*2.2*p.sp+p.ph)):c.mk==='spark'?.5+.5*Math.sin(T*6*p.sp+p.ph):.6+.4*Math.sin(T*1.5*p.sp+p.ph);
    const r=(c.mk==='dust'?3:c.mk==='ember'?3.6:4.4)*p.z;g.globalAlpha=(c.mk==='dust'?.32:.6)*fl;g.drawImage(gt,wx-r*2,wy-r*2,r*4,r*4);
    if(c.mk!=='dust'){g.globalAlpha=.8*fl;g.fillStyle=c.m;g.fillRect(wx-.9*p.z,wy-.9*p.z,1.8*p.z,1.8*p.z)}}
  g.restore()}
function gib(e){
  const col=(e.d&&e.d.col)||(e.elite?'#ffcf4a':'#b8c4cc'),n=e.boss?36:e.elite?16:9;
  for(let i=0;i<n&&B.fx.length<340;i++){const a=rnd(0,6.283),s=rnd(80,260)*(e.boss?1.5:1);B.fx.push({k:'c',x:e.x,y:e.y-e.r,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6-rnd(120,260),fy:e.y+rnd(-6,8),l:rnd(.7,1.3),m:1.3,col:i%3?col:'#2a1d1d',s:rnd(3,7)*(e.boss?1.6:1),r:rnd(0,6),vr:rnd(-12,12)})}
  B.fx.push({k:'ring',x:e.x,y:e.y-e.r*.6,r:e.r*.5,R:e.r*2.6,l:.25,m:.25,col:'#ffffff'});
  B.fx.push({k:'w',x:e.x,y:e.y-e.r,l:.9,m:.9,col:e.elite?'#ffe28a':'#d8f6ff',s:e.r*.9});
}
function onKillFeel(e){
  B.shake=Math.max(B.shake,e.boss?.9:e.elite?.38:.14);B.hitstop=Math.max(B.hitstop,e.boss?.18:e.elite?.08:.03);
  if(e.elite||e.boss){au.sfx('kthud');B.flashS=Math.max(B.flashS||0,e.boss?.25:.1);B.flashC=e.boss?'#ffffff':'#ffe9b0';fxT(e.x,e.y-e.r,'light_01',e.boss?'#ffffff':'#ffe28a',40,e.boss?520:240,e.boss?.6:.35,.8,0);fxS('boom',e.x,e.y-e.r,{l:.5,sc:e.boss?2:1.2,f0:3,a:.6})}
  if(e.boss){B.slowF=.25;B.slowT=Math.max(B.slowT,.9)}
  // health orbs
  B.orbs=B.orbs||[];const n=dmv('noOrbs',0)?0:e.boss?3:(Math.random()<(e.elite?.6:.07)?1:0);
  for(let i=0;i<n;i++)B.orbs.push({x:e.x+rnd(-20,20),y:e.y+rnd(-10,10),t:0,l:20});
  // kill streak
  if(B.t-(B.stT||-9)<1.8){B.st=(B.st||0)+1;for(const s of STREAK)if(B.st===s[0]){au.sfx('streak');B.shake=Math.max(B.shake,.35)}}else{streakEnd();B.st=1}B.stT=B.t;bty('streak',B.st,true);
}
/* ---- death: beaten foes fall and stay down. Minor foes bleed out (blood, ink, ichor or dust by body type);
   story bosses marked lives:true are only knocked flat, with no blood. Corpses fade after a few seconds, splats after ~12s. */
const DK={person:'flesh',knight:'flesh',archer:'flesh',goblin:'flesh',wolf:'flesh',ogre:'flesh',drake:'flesh',mage:'flesh',spider:'bug',slime:'bug',bat:'bug',wraith:'ink',golem:'stone'};
const DCOL={flesh:['#5e0409','#a10d16','#d6202a'],bug:['#26380a','#4f6a12','#93b02c'],ink:['#0c0614','#22113a','#4c2e7a'],stone:['#2b2622','#5a5048','#9a8e80']};
const CAN_FIL=typeof CanvasRenderingContext2D!=='undefined'&&'filter' in CanvasRenderingContext2D.prototype;
function deathKind(e){const d=e.boss?(e.d&&e.d.draw):((EN[e.type]&&EN[e.type].draw)||e.type);return DK[d]||'flesh'}
function deathFx(e){B.dead=B.dead||[];B.splat=B.splat||[];
  const spared=!!(e.boss&&e.d&&e.d.lives),kd=deathKind(e),c=DCOL[kd],ang=Math.atan2(e.y-B.p.y,e.x-B.p.x),side=Math.cos(ang)>=0?1:-1;
  e.vx=e.vy=0;e.stun=0;e.flash=0;e.hk=0;e.st='dead';
  B.dead.push({e,t0:B.t,kd,spared,side,hold:e.boss?1e9:2.4+Math.random()*.9});
  if(B.dead.length>24)B.dead.splice(0,B.dead.length-24);
  if(spared){puff(e.x,e.y-4,'#b8ab98',12);return}
  const big=e.boss?1.7:e.elite?1.25:1,n=Math.round((e.boss?80:e.elite?34:16)*(kd==='stone'?.6:1));
  for(let i=0;i<n&&B.fx.length<420;i++){const back=Math.random()<.18,a=ang+(back?Math.PI:0)+rnd(-.85,.85),s=rnd(80,360)*big;
    B.fx.push({k:'bl',x:e.x+rnd(-5,5),y:e.y-e.r*rnd(.5,1.5),vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5-rnd(80,240),fy:e.y+rnd(-10,16)+Math.sin(a)*s*.06,l:2.2,m:2.2,col:c[i%3],s:rnd(2.2,5.5)*big,kd,c0:c[0],c1:c[1]})}
  addSplat(e.x+side*e.r*.9,e.y+3,e.r*(e.boss?2.4:e.elite?1.9:1.6),c,1);
  if(kd==='stone'){fxT(e.x,e.y-e.r,'smoke_04','#6a6058',e.r*1.5,e.r*6,1.1,.35)}
  if(kd==='ink'){for(let i=0;i<6;i++)B.fx.push({k:'c',x:e.x+rnd(-8,8),y:e.y-e.r,vx:rnd(-60,60),vy:-rnd(120,260),fy:e.y+rnd(-4,8),l:rnd(.6,1),m:1,col:c[i%2],s:rnd(4,8),r:rnd(0,6),vr:rnd(-8,8)})}}
function addSplat(x,y,r,c,pool){if(!B.splat)B.splat=[];const sd=Math.random()*1e4,dr=[];const m=pool?7:2;
  for(let i=0;i<m;i++){const a=rnd(0,6.283),d=r*rnd(.7,1.5);dr.push([Math.cos(a)*d,Math.sin(a)*d*.45,r*rnd(.08,.22)])}
  B.splat.push({x,y,r,c0:c[0],c1:c[1],t0:B.t,l:pool?13:9,rot:rnd(-.4,.4),sq:rnd(.38,.5),dr,sd});if(B.splat.length>80)B.splat.splice(0,B.splat.length-80)}
function bloodTick(f,dt){f.vy+=980*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
  if(f.vy>0&&f.y>=f.fy){f.l=0;if((B.splat||[]).length<80&&Math.random()<.55)addSplat(f.x,f.fy,f.s*rnd(1,1.9),[f.c0,f.c1],0)}}
function drawSplats(){const S=B.splat;if(!S||!S.length)return;const now=B.t;g.save();
  for(const s of S){const age=now-s.t0;if(age>s.l)continue;const grow=Math.min(1,age*7),al=age>s.l-3?(s.l-age)/3:1;
    g.save();g.translate(s.x,s.y);g.rotate(s.rot);wS('wCmBlood',8+((s.sd||0)*7|0)%4,0,0,s.r*3.4*grow,{sy:s.sq*1.6,al:.95*al,blend:null,tint:s.c0});wT('circle_05',s.c1,-s.r*.15,-s.r*.06,s.r*1.3*grow,s.r*s.sq*1.2*grow,0,.45*al,null);g.restore()}
  g.restore();B.splat=S.filter(s=>now-s.t0<s.l)}
function drawDead(inView){const D=B.dead;if(!D||!D.length)return;const now=B.t;
  for(const d of D){const e=d.e,t=now-d.t0;if(e.hp>0||!inView(e))continue;
    const ft=d.spared?.55:.34,k=Math.min(1,t/ft),ek=1-Math.pow(1-k,3),bo=k>=1?Math.sin((t-ft)*22)*Math.exp(-(t-ft)*10)*.09:0,
      al=t>d.hold?Math.max(0,1-(t-d.hold)/.8):1;if(al<=0)continue;
    g.save();g.globalAlpha=al;
    if(CAN_FIL&&!d.spared)g.filter=`brightness(${(1-.42*ek).toFixed(2)}) saturate(${(1-.45*ek).toFixed(2)})`;
    const kd=d.spared?'flesh':d.kd,h=e.r*1.1;
    if(kd==='ink'){const q=Math.min(1,t/1.2);g.globalAlpha=al*(1-q);g.translate(e.x,e.y);g.scale(1+ek*.5,1-ek*.7);g.translate(-e.x,-e.y)}
    else if(kd==='stone'){g.translate(e.x,e.y);g.rotate(d.side*ek*.3);g.scale(1+ek*.3,1-ek*.62);g.translate(-e.x,-e.y)}
    else if(kd==='bug'){g.translate(e.x,e.y-h);g.scale(1,1-2*ek);g.translate(-e.x,-(e.y-h))}
    else{g.translate(e.x,e.y);g.rotate(d.side*1.5708*(ek+bo));g.translate(-e.x,-e.y)}
    const el=e.elite,en=e.enr;e.elite=0;e.enr=0;e._lt=T;e.st='dead';e.vx=e.vy=0;e.flash=0;e.hk=0;
    const cbb=cbFor(e),sid=!cbb&&sprEnemyId(e),ss=sid&&sprGet(sid);
    if(cbb)drawCastBoss(e);else if(ss)drawEnemySpr(e,ss);else drawWaiting(e);
    e.elite=el;e.enr=en;g.restore()}
  B.dead=D.filter(d=>now-d.t0<d.hold+.8)}
const STREAK=[[50,'Annihilation'],[30,'Carnage'],[15,'Massacre'],[6,'Slaughter']];
const streakName=n=>{for(const s of STREAK)if(n>=s[0])return s[1];return ''};
function streakEnd(){const n=B.st||0;if(n>=6){const xp=Math.round(n*3*tierMul(B.q.tier).xp);B.xp+=xp;addNum(B.p.x,B.p.y-96,streakName(n)+' ×'+n+'  +'+xp+' XP','#ffd27a',1);au.sfx('streak')}B.st=0}
function updateFeel(dt){
  if(B.st>0&&B.t-B.stT>1.8)streakEnd();
  if(B.orbs&&B.orbs.length){const p=B.p;for(const o of B.orbs){o.t+=dt;o.l-=dt;const d=Math.hypot(p.x-o.x,p.y-o.y);
    if(d<140){const s=Math.min(1,dt*7);o.x+=(p.x-o.x)*s;o.y+=(p.y-15-o.y)*s}
    if(d<34&&p.hp>0){o.l=0;const h=Math.round(p.max*.15);p.hp=Math.min(p.max,p.hp+h);addNum(p.x,p.y-70,'+'+h,'#7dff8a');au.sfx('orb');B.fx.push({k:'ring',x:p.x,y:p.y-30,r:10,R:60,l:.3,m:.3,col:'#ff6a7a'})}}
    B.orbs=B.orbs.filter(o=>o.l>0)}
}
function drawFeelWorld(){
  for(const o of (B.orbs||[])){const y=o.y-18+Math.sin(o.t*4)*4,a=Math.min(1,o.l);g.globalAlpha=a;
    wT('light_01','#ff3a4e',o.x,y,58,58,0,.9*a);wT('pk_spotlight_6','#ff7884',o.x,y,30,30,0,a);wT('star_06','#ffe6e6',o.x-2,y-2,12,12,T*2,a)}
  g.globalAlpha=1;
}
function drawStreak(){const n=B.st||0;if(n<6||B.ended||(TR&&TR.dom))return;const nm=streakName(n),since=B.t-B.stT,pulse=1+Math.max(0,.25-since)*1.6,left=Math.max(0,1-since/1.8);
  g.save();g.textAlign='center';g.translate(W/2,Math.min(150,H*.2));g.scale(pulse,pulse);
  g.font='700 30px "Barlow Condensed",Impact,sans-serif';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';const t=nm.toUpperCase()+'  ×'+n;g.strokeText(t,0,0);
  const gr=g.createLinearGradient(0,-26,0,4);gr.addColorStop(0,'#fff3c4');gr.addColorStop(1,n>=30?'#ff5a3a':'#ffb13a');g.fillStyle=gr;g.fillText(t,0,0);
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-70,10,140,4);g.fillStyle='#ffb13a';g.fillRect(-70,10,140*left,4);g.restore()}
function drawBattle(){
  const k=camK();
  g.fillStyle='#08090b';g.fillRect(0,0,W,H);
  g.save();
  const tr=SET.shakeOff?0:Math.min(1,B.shake),tq=tr*tr*(2-tr),ts=T*38,sx=tq*(Math.sin(ts*1.13)+Math.sin(ts*2.71+1.3)*.6)*11+(B.kx||0),sy=tq*(Math.sin(ts*1.37+2.1)+Math.sin(ts*2.29+.7)*.6)*11+(B.ky||0);
  g.translate(W/2+sx,H/2+sy);g.scale(k,k);g.translate(-B.cam.x,-B.cam.y);
  tryDraw(()=>B.out?hk('outGround',g,k):art.ground(g,B.q.area,0,0,AW,AH,T));
  g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=24;g.strokeRect(-12,-12,AW+24,AH+24);
  g.strokeStyle='rgba(220,200,160,.18)';g.lineWidth=2;g.strokeRect(0,0,AW,AH);
  const vx0=B.cam.x-W/2/k-80,vx1=B.cam.x+W/2/k+80,vy0=B.cam.y-H/2/k-80,vy1=B.cam.y+H/2/k+120;
  const inView=o=>o.x>vx0&&o.x<vx1&&o.y>vy0&&o.y<vy1;
  for(const d of B.decor)if(inView(d))tryDraw(()=>art.decor(g,d.t,d.x,d.y,d.s,T));
  // mission markers
  if(B.zone){const z=B.zone,c=B.holding?'#8fe9ff':'#e0b45a';wT('light_01',c,z.x,z.y,z.r*2.4,z.r*2.4,0,.22);wR(z.x,z.y,z.r,z.r,c,.7);wS(B.holding?'sig':'sigG',4,z.x,z.y,z.r*2.1,{rot:T*.3,al:.3})}
  if(B.exit){const z=B.exit,c=B.open?'#a0f0aa':'#9a9a9a';wT('light_01',c,z.x,z.y,z.r*2.4,z.r*2.4,0,B.open?.3:.15);wR(z.x,z.y,z.r,z.r,c,B.open?.85:.45);
    g.fillStyle=B.open?'#c8f8c8':'#aaa';g.font='600 22px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText(B.open?'EXIT':'LOCKED',z.x,z.y+8)}
  tryDraw(()=>hazDraw(g));
  // telegraphs
  for(const t of B.tele){const f=Math.max(0,Math.min(1,t.t/t.max));g.save(); // a delayed warning starts below 0
    const tc=t.col||'#ff5a3a';if(t.k==='circle'){wT('circle_05',tc,t.x,t.y,t.r*2.3,t.r*2.3,0,.35+.4*f,null);wR(t.x,t.y,t.r,t.r,tc,.95);wT('circle_05',tc,t.x,t.y,t.r*2.3*f,t.r*2.3*f,0,.5,null)}
    else{const x2=t.x+Math.cos(t.a)*t.len,y2=t.y+Math.sin(t.a)*t.len;wB('trace_06',tc,t.x,t.y,x2,y2,t.w*2.6,t.beam?.35+.45*f:.5);if(t.beam)wB('trace_06',tc,t.x,t.y,x2,y2,t.w*1.5*f,.7)}
    g.restore()}
  const noMo=B.out&&(B.out.noMotes||B.p.mine); // mine.js: nothing to fight, or both hands on the pick
  if(!noMo)try{B.S.drawUnder(g)}catch(e){if(warned++<5)console.warn(e)}
  tryDraw(rlDrawUnder);tryDraw(asxDrawUnder);tryDraw(umUnder);
  // blood on the ground, then the dead, under everyone still standing
  tryDraw(drawSplats);tryDraw(()=>drawDead(inView));
  // entities sorted by y
  const ents=B.en.filter(e=>e.hp>0&&inView(e));ents.push(B.p);if(B.helper)ents.push(B.helper);if(B.prot)ents.push(B.prot);if(B.p2)p2Ents(ents,inView);if(B.out)hk('outEnts',ents,inView,g);ents.sort((a,b)=>a.y-b.y);
  for(const e of ents){
    if(e.p2d){tryDraw(()=>e.p2d(e));continue}
    if(e===B.p){drawPlayer();continue}
    if(e===B.helper){const h=e;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(h.x,h.y,15,6,0,0,6.283);g.fill();if(!drawCastAlly(h.id,h,0))drawAllyBody(h.id,h,0);continue}
    if(e===B.prot){const t=e;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(t.x,t.y,15,6,0,0,6.283);g.fill();if(!drawCastAlly(t.id,t,t.inv>0))drawAllyBody(t.id,t,t.inv>0);
      const w=40;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(t.x-w/2,t.y-70,w,5);g.fillStyle='#9ad88a';g.fillRect(t.x-w/2,t.y-70,w*t.hp/t.max,5);continue}
    if(e.spawnT>0){g.strokeStyle='rgba(220,200,255,.6)';g.lineWidth=2;g.beginPath();g.arc(e.x,e.y,Math.max(1,e.r*(1-Math.min(1,e.spawnT))),0,6.283);g.stroke();continue}
    g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(e.x,e.y,e.r*1.05,e.r*.35,0,0,6.283);g.fill();
    const o={t:T,face:e.face,phase:e.ph,state:e.stun>0?'idle':e.st==='wind'||e.st==='cast'||e.st==='fade'?'wind':e.st==='attack'?'attack':(Math.hypot(e.vx,e.vy)>20?'move':'idle'),hurt:e.flash>0?.5:0,alpha:e.alpha,col:e.elite?'#ffcf4a':(e.boss?e.d.col:undefined),crown:!!(e.elite||(e.boss&&e.d.draw!=='person'))};
    const cbb=cbFor(e),sid=!cbb&&sprEnemyId(e),ss=sid&&sprGet(sid);
    if(cbb)drawCastBoss(e);
    else if(ss)drawEnemySpr(e,ss);
    else drawWaiting(e);
    const topY=cbb&&e._cbTop!=null?e._cbTop+e.r*2.4:!ss?e.y:ss.t.mon?e.y-(ss.t.walk[4]*.7*ss.t.k+(ss.t.lift||0))*e.s+e.r*2.4:e.y-50*SPK*e.s+e.r*2.4;
    if(!e.boss&&e.hp<e.max){const w=e.r*2;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(e.x-w/2,topY-e.r*2.4-12,w,4);g.fillStyle=e.elite?'#ffcf4a':'#e8645a';g.fillRect(e.x-w/2,topY-e.r*2.4-12,w*e.hp/e.max,4)}
    if(e.affL)affTag(e,topY);
    if(e.aff)tryDraw(()=>affDraw(g,e,topY));
    if(e.shOn>0){const hw=ss?24*SPK*e.s:e.r*1.7,hh=ss?33*SPK*e.s:e.r*1.9,cy=ss?e.y-25*SPK*e.s:e.y-e.r;wS('wFlShield',wAt('wFlShield',T,1),e.x,cy,hw*2.6,{h:hh*2.6,tint:'#9fe6ff',al:.75+.25*Math.sin(T*12)})}
  }
  if(!noMo)try{B.S.drawWorld(g)}catch(e){if(warned++<5)console.warn(e)}
  tryDraw(rlDrawTop);tryDraw(asxDrawTop);tryDraw(kitDraw);
  // enemy bullets
  for(const b of B.eb){if(b.arrow){wS('wFlArrow',0,b.x,b.y,30,{rot:Math.atan2(b.vy,b.vx)+Math.PI,blend:null});continue}
    wT('light_01',b.col,b.x,b.y,b.r*5,b.r*5,0,.7);wT('pk_spotlight_6',b.col,b.x,b.y,b.r*3,b.r*3,0,1);wT('circle_05','#ffffff',b.x,b.y,b.r*1.4,b.r*1.4,0,.95)}
  // fx
  for(const f of B.fx){const a=Math.max(0,f.l/f.m);
    if(f.k==='p'&&f.tex){const pt=ASC.fxTex&&ASC.fxTex(f.tex,f.col);if(pt){const ps=f.s*7;g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(pt,f.x-ps/2,f.y-ps/2,ps,ps);g.globalCompositeOperation='source-over'}}
    else if(f.k==='p'){const pt=ASC.fxTex&&ASC.fxTex('star_06',f.col);if(pt){g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(pt,f.x-f.s*1.1,f.y-f.s*1.1,f.s*2.2,f.s*2.2);g.globalCompositeOperation='source-over'}const gt=ASC.fxTex&&ASC.fxTex('circle_05',f.col);if(gt){const gs=f.s*4;g.globalCompositeOperation='lighter';g.globalAlpha=a*.45;g.drawImage(gt,f.x-gs/2,f.y-gs/2,gs,gs);g.globalCompositeOperation='source-over'}}
    else if(f.k==='c'){wT('dirt_01',f.col,f.x,f.y,f.s*2.4,f.s*1.8,f.r,Math.min(1,a*2),null)}
    else if(f.k==='w'){g.globalAlpha=1;wT('light_01',f.col,f.x,f.y,f.s*2.2,f.s*2.2,0,a*.8)}
    else if(f.k==='ring'){const rt=ASC.fxTex&&ASC.fxTex('circle_02',f.col);if(rt){const rs=f.r/.36;g.globalCompositeOperation='lighter';g.globalAlpha=a*.85;g.drawImage(rt,f.x-rs/2,f.y-rs/2,rs,rs);if(f.l>f.m*.7){const st=ASC.fxTex('star_08',f.col);if(st){const ss=f.R*.9*(f.l/f.m);g.globalAlpha=a;g.drawImage(st,f.x-ss/2,f.y-ss/2,ss,ss)}}g.globalCompositeOperation='source-over'}else{g.globalAlpha=a;g.strokeStyle=f.col;g.lineWidth=4*a+1;g.beginPath();g.arc(f.x,f.y,f.r,0,6.283);g.stroke()}}
    else if(f.k==='tx'){const t=ASC.fxTex&&ASC.fxTex(f.n,f.col);if(t){const k=1-f.l/f.m,e=1-Math.pow(1-k,3),sz=f.s0+(f.s1-f.s0)*e,al=f.a*(k<.12?k/.12:1-(k-.12)/.88);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,al);g.translate(f.x,f.y);g.rotate(f.rot+f.vr*(f.m-f.l));g.drawImage(t,-sz/2,-sz*f.sy/2,sz,sz*f.sy);g.restore()}}
    else if(f.k==='sa'){const t=f.m+f.dl-f.l-f.dl;if(t>=0){const q=Math.min(1,t/f.m),n=f.f1-f.f0+1,fr=f.f0+Math.min(n-1,Math.floor(q*n)),x=f.on?f.on.x+f.x:f.x+f.vx*t,y=f.on?f.on.y+f.y:f.y+f.vy*t,sc=f.sc*(1+f.gs*q),al=f.a*(f.fi&&q<f.fi?q/f.fi:1)*(q>1-f.fo?(1-q)/f.fo:1);if(f.sy!==1){g.save();g.translate(x,y);g.scale(1,f.sy);vfxDraw(f.s,0,fr,0,0,f.rot+f.vr*t,sc,al,f.flip);g.restore()}else vfxDraw(f.s,0,fr,x,y,f.rot+f.vr*t,sc,al,f.flip)}}
    else if(f.k==='cr'){if(ASC.crisp)ASC.crisp.draw(g,f)}
    else if(f.k==='sw'){if(ASC.swfx)ASC.swfx.draw(g,f)}
    else if(f.k==='bl'){const sp=Math.hypot(f.vx,f.vy),ln=Math.min(14,1+sp*.018)*f.s*.35;g.globalAlpha=1;wT('circle_05',f.col,f.x,f.y,(f.s*.55+ln)*2.6,f.s*1.3,Math.atan2(f.vy,f.vx),Math.min(1,a*3),null)}
    else if(f.k==='arc'){g.globalAlpha=1;g.save();g.translate(f.x,f.y);g.rotate(f.a+Math.PI/2);wT('twirl_02',f.col,0,0,f.r*2.6,f.r*2.6,0,a);g.restore()}
    else if(f.k==='beam'){g.globalAlpha=1;const x2=f.x+Math.cos(f.a)*f.len,y2=f.y+Math.sin(f.a)*f.len;wB('trace_06',f.col,f.x,f.y,x2,y2,f.w*2.2,a);wB('trace_07','#ffffff',f.x,f.y,x2,y2,f.w*.9,a)}}
  g.globalAlpha=1;
  if(B.out)hk('outTop',g);
  drawFeelWorld();tryDraw(guDraw);
  if(!SET.smooth)tryDraw(()=>atmosDraw(k,0));
  if(SET.light!==false&&!lowFx())tryDraw(()=>lightPass(k,sx,sy));
  if(!SET.smooth)tryDraw(()=>atmosDraw(k,1));
  if(B.p2)tryDraw(()=>p2DrawLit(k));
  // numbers
  g.textAlign='center';
  for(const f of B.lootFx){const k=f.l/f.m,a=Math.min(1,f.l*1.5),h=60+f.r*40;
    if(f.beam){const age=B.t-(f.t0||0),grow=Math.min(1,age*5),bh=(f.r>=6?760:f.r>=5?520:f.r>=4?360:220)*grow,bw=f.r>=6?22:f.r>=5?16:f.r>=4?11:7,pul=.75+.25*Math.sin(T*6);
      wT('light_03',f.col,f.x,f.y-bh*.5,bw*3.2,bh*1.1,0,a*.8*pul);wT('trace_07','#ffffff',f.x,f.y-bh*.5,bw*.9,bh*1.05,0,a*.7*pul);wT('light_01',f.col,f.x,f.y,bw*7+Math.sin(T*5)*6,bw*2.6,0,a*.7)}
    if(f.r>=6){const age=B.t-(f.t0||0),H=ASC.wfx.hue,bh2=760*Math.min(1,age*5),bw2=10+4*Math.sin(T*5);for(let i=0;i<10;i++){const an=i/10*6.283+T*.6,len=60+28*Math.sin(T*3+i*1.7);wB('trace_02',H(T,i*36),f.x+Math.cos(an)*14,f.y-24+Math.sin(an)*14*.6,f.x+Math.cos(an)*len,f.y-24+Math.sin(an)*len*.6,10,a*.6)}
      wT('light_03',H(T,0),f.x-bw2*.4,f.y-bh2*.5,bw2*2.4,bh2,0,a*.6);wT('light_03',H(T,170),f.x+bw2*.4,f.y-bh2*.5,bw2*2.4,bh2,0,a*.6);wT('trace_07','#ffffff',f.x,f.y-bh2*.5,bw2,bh2,0,a*.7)}
    wT('light_03',f.col,f.x,f.y-h*.5,(6+f.r*2)*2.2,h*1.1,0,a*.6);wT('pk_spotlight_6',f.col,f.x,f.y,(4+f.r)*4,(4+f.r)*4,0,a);g.globalAlpha=a;
    /* name tag (Gilt Ledger look): a dark plate with a rarity-coloured edge and the name in the rarity colour.
       The fill colour is set every time (it used to be left over from whatever drew last, so tags came out black or red and flickered). */
    const fs=Math.round(13+f.r*1.5),ty=Math.round(f.y-h-8+(1-k)*-14),tc=f.r>=6?umHue():f.col;g.font=`600 ${fs}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';
    {const tw=(f.tw&&f.tf===fs)?f.tw:(f.tw=g.measureText(f.t).width,f.tf=fs,f.tw),pw=Math.round(tw+18),ph=fs+8,px=Math.round(f.x-pw/2),py=ty-fs+1-4;
      g.fillStyle='rgba(9,11,16,.82)';g.beginPath();if(g.roundRect)g.roundRect(px,py,pw,ph,4);else g.rect(px,py,pw,ph);g.fill();
      g.lineWidth=1;g.strokeStyle=tc;g.globalAlpha=a*.85;g.stroke();g.globalAlpha=a;g.fillStyle=tc;g.fillRect(px+3,py+ph-2,pw-6,1.5);
      g.fillStyle=tc;g.fillText(f.t,f.x,ty)}
    if(f.it&&ASC.gi&&ASC.gi.draw){const sz=24+f.r*3,iy=ty-13-f.r*1.5-sz,bob=Math.sin(T*3+f.x)*1.5;g.save();g.shadowColor=f.col;g.shadowBlur=7;ASC.gi.draw(g,f.it,f.x,iy+bob+sz/2,sz);g.restore()}}
  g.globalAlpha=1;
  for(const n of B.num){g.globalAlpha=Math.min(1,n.l*2);const pop=1+Math.max(0,n.l-.62)*(n.big?5:2.5);g.font=`700 ${Math.round((n.big?28:19)*pop)}px "Barlow Condensed",Impact,sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(n.t,n.x,n.y);g.fillStyle=n.col;g.fillText(n.t,n.x,n.y)}
  g.globalAlpha=1;
  g.restore();
  try{B.S.drawScreen(g,W,H)}catch(e){if(warned++<5)console.warn(e)}
  if(B.out)hk('outScreen',g,W,H);
  drawStreak();
  if(B.intro)biDraw();
  if(ASC.cx&&ASC.cx.low&&!TR){if(!B.ended)try{ASC.cx.low(g,W,H,B.p.hp/B.p.max)}catch(e){}}
  else if(B.p.hp<B.p.max*.3){if(!_dc.vig||_dc.vigW!==W||_dc.vigH!==H){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W/4));c.height=Math.max(1,Math.round(H/4));const x=c.getContext('2d');const gr=x.createRadialGradient(c.width/2,c.height/2,Math.min(c.width,c.height)*.3,c.width/2,c.height/2,Math.max(c.width,c.height)*.7);gr.addColorStop(0,'rgba(200,0,30,0)');gr.addColorStop(1,'rgba(200,0,30,1)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);_dc.vig=c;_dc.vigW=W;_dc.vigH=H}
    g.globalAlpha=.25+.12*Math.sin(T*6);g.drawImage(_dc.vig,0,0,W,H);g.globalAlpha=1}
  if(joy.id!=null){const v=joyVec(),x0=joy.x0,y0=joy.y0,kx=x0+v.x*JR,ky=y0+v.y*JR;g.save();
    let gr=g.createRadialGradient(x0,y0,30,x0,y0,60);gr.addColorStop(0,'rgba(10,20,28,.15)');gr.addColorStop(.85,'rgba(10,20,28,.45)');gr.addColorStop(1,'rgba(10,20,28,0)');g.fillStyle=gr;g.beginPath();g.arc(x0,y0,60,0,6.283);g.fill();
    g.strokeStyle='rgba(201,164,98,.75)';g.lineWidth=2.5;g.beginPath();g.arc(x0,y0,54,0,6.283);g.stroke();g.strokeStyle='rgba(232,246,250,.25)';g.lineWidth=1;g.beginPath();g.arc(x0,y0,49,0,6.283);g.stroke();
    for(let i=0;i<4;i++){const a=i*1.5708;g.fillStyle='rgba(232,220,190,.55)';g.beginPath();g.moveTo(x0+Math.cos(a)*44,y0+Math.sin(a)*44);g.lineTo(x0+Math.cos(a+.12)*38,y0+Math.sin(a+.12)*38);g.lineTo(x0+Math.cos(a-.12)*38,y0+Math.sin(a-.12)*38);g.fill()}
    if(Math.hypot(v.x,v.y)>.2){const a=Math.atan2(v.y,v.x);g.strokeStyle='rgba(143,233,255,.85)';g.lineWidth=4;g.beginPath();g.arc(x0,y0,54,a-.5,a+.5);g.stroke()}
    gr=g.createRadialGradient(kx-6,ky-8,2,kx,ky,24);gr.addColorStop(0,'rgba(240,252,255,.95)');gr.addColorStop(.5,'rgba(120,200,230,.85)');gr.addColorStop(1,'rgba(20,60,80,.9)');g.fillStyle=gr;g.beginPath();g.arc(kx,ky,23,0,6.283);g.fill();g.strokeStyle='rgba(255,236,190,.9)';g.lineWidth=2;g.stroke();g.restore()}
  else if(!B.ended&&!B.intro){const hx=joy.lx||90,hy=joy.ly||H-150;g.globalAlpha=B.t<6?.25+.1*Math.sin(T*4):.09;g.strokeStyle='#e8f6fa';g.lineWidth=2;g.beginPath();g.arc(hx,hy,JR-6,0,6.283);g.stroke();g.globalAlpha=B.t<6?.3:.12;g.fillStyle='#e8f6fa';g.beginPath();g.arc(hx,hy,7,0,6.283);g.fill();g.globalAlpha=1}
  // impact flash over the whole screen (crits, elite and boss kills, mythical drops)
  if(B.flashS>0){g.save();g.setTransform(DPR,0,0,DPR,0,0);g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,hexA(B.flashC||'#ffffff',0));gr.addColorStop(1,hexA(B.flashC||'#ffffff',Math.min(.55,B.flashS*2.2)));g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
}
