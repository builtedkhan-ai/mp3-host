/* p3/hero.js: how the Part 3 lead fights. Three weapons, light, dodge. No story in here.
   One rule: light stays where you put it. A mark is {x,y,t}. A mark strips cloaks, bounces the beam, can be jumped to and
   wakes things in the world (ASC.p3.woke). Body pictures: ASC.HERO (tools/cast-bodies/hero.py).
   ASC.p3H = {start(state), stop, K, cast, swap, mark, path, press, release, hit, lit} */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
const E=()=>ASC.eng,$=id=>document.getElementById(id),W=()=>ASC.wfx,P3=()=>ASC.p3,LD=()=>ASC.p3L;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,TAU=6.2832;
const MR=84,COST={lance:25,day:25,blink:15,fin:50},GOLD='#ffd98a',HOT='#fff6dc';
const icon=n=>'url(data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path fill='white' d='"+(ASC.P3I[n]||'')+"'/></svg>").replace(/[()'!*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase())+')';
/* t: seconds a blow takes, at: when in it the blow lands, mul: harm, R: reach, arc: half width, kb: push, g: glow for each foe hit */
const WP={
  sword:{n:'Sword and shield',ic:'broadsword',t:[.3,.3,.44],at:.34,mul:[1,1,1.9],R:[88,88,106],arc:[1.15,1.15,1.6],kb:[90,90,220],g:[7,7,11],len:.62},
  hammer:{n:'Hammer',ic:'warhammer',t:[.66,.66,.8],at:.52,mul:[2.5,2.5,3.6],R:[104,104,126],arc:[1.35,1.35,2.2],kb:[240,240,360],g:[15,15,22],stun:.55,shake:.28},
  bow:{n:'Bow',ic:'pocket-bow',g:[9,9,9]}};
let K=null;
const S=()=>K.s,has=c=>S().cards.indexOf(c)>=0;
const ml=()=>has('longmark')?24:12,mn=()=>has('longmark')?2:4;
const adf=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return Math.abs(d)};
const live=()=>E().B.live.filter(e=>e.hp>0&&!e.sleep);
const body=e=>({x:e.x,y:e.y-e.r*.6}),on=()=>K&&E().B&&E().B.S===K.S;

/* ---------- marks ---------- */
function mark(x,y,o){const m=Object.assign({x,y,t:0,L:ml()},o);K.marks.push(m);let n=K.marks.filter(q=>!q.keep).length;while(n>mn()){const i=K.marks.findIndex(q=>!q.keep);K.marks.splice(i,1);n--}E().ring(x,y,GOLD,MR);if(P3()&&P3().woke)P3().woke(x,y,m);return m}
const markAt=(x,y,pad)=>K.marks.find(m=>hyp(m.x-x,(m.y-y)*1.5)<MR+(pad||0));
const lit=e=>!!markAt(e.x,e.y,e.r*.5);
const gain=n=>{K.glow=clamp(K.glow+n,0,100)};
const base=()=>P3().dmg();

/* ---------- hits ---------- */
function hit(e,mul,o){o=o||{};if(!e||e.hp<=0||e.spawnT>0)return false;const L=lit(e);
  if(e.clo&&!L&&!o.light){if(K.t-(e.cloT||-9)>.5){e.cloT=K.t;E().addNum(e.x,e.y-e.r*2-10,'Cloaked','#9aa3c8');E().au.sfx('deny')}return false}
  if(e.hide!=null&&!L&&!o.light)mul*=e.hide; // a beast that shrugs off blows in the dark
  if(K.open>0){mul*=2;K.open=0;E().fxT(e.x,e.y-e.r,'star_08',HOT,120,40,.25,1)}
  if(e.sleep)P3().wake&&P3().wake(e);
  E().hitEnemy(e,base()*mul*(.94+Math.random()*.12),o.a!=null?o.a:Math.atan2(e.y-E().B.p.y,e.x-E().B.p.x),(o.kb==null?90:o.kb)*(e.boss?.15:1),false);
  if(o.stun&&e.hp>0){const n=e.ccN=(e.ccN||0)+1;e.stun=Math.max(e.stun||0,o.stun/n*(e.boss?.3:1))} // each hold is shorter than the last
  if(o.gain)gain(o.gain*(L?2:1));return true}

/* ---------- weapons ---------- */
function near(R,x,y){const p=E().B.p;x=x==null?p.x:x;y=y==null?p.y:y;let b=null,d0=R;for(const e of live()){const d=hyp(e.x-x,e.y-y)-e.r;if(d<d0){d0=d;b=e}}return b}
const anim=(n,d,a)=>{K.an={n,t:0,d,a}};
function face(a){const p=E().B.p;p.dir=Math.cos(a)>=0?1:-1;p.aimA=a;K.a=a}
function swing(){const B=E().B,p=B.p,k=S().wpn,w=WP[k];if(K.sw>0||K.beam||B.ended||!k)return false;if(P3().pick&&P3().pick())return true;const t=near(k==='hammer'?170:150),a=t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove;
  K.combo=K.comboT>0?(K.combo+1)%3:0;const c=K.combo,d=w.t[c];K.sw=d;K.comboT=d+.55;K.n=(K.n||0)+1;face(a);anim('swing',d,a);K.swT=0;K.swD=d;K.swA=a;E().au.sfx('bolt');
  if(t&&hyp(t.x-p.x,t.y-p.y)>58){p.vx+=Math.cos(a)*(k==='hammer'?190:280);p.vy+=Math.sin(a)*(k==='hammer'?190:280)}
  const free=k==='sword'&&has('sword_free')&&K.n%4===0;K.later.push({t:d*w.at,f(){strike(w,c,a,free)}});if(free)K.sw=.16;return true}
function strike(w,c,a,free){const B=E().B,p=B.p;let n=0;const R=w.R[c]*(free?1.35:1),arc=free?Math.PI:w.arc[c];for(const e of live()){const q=Math.atan2(e.y-p.y,e.x-p.x);if(hyp(e.x-p.x,(e.y-p.y)*1.15)<R+e.r&&adf(q,a)<arc)n+=hit(e,w.mul[c],{a:q,kb:w.kb[c],gain:w.g[c],stun:w.stun})?1:0}
  if(P3().struck)P3().struck(p.x+Math.cos(a)*50,p.y+Math.sin(a)*40,R);if(w.shake){B.shake=Math.max(B.shake,n?w.shake:w.shake*.5);const x=p.x+Math.cos(a)*70,y=p.y+Math.sin(a)*52;E().fxT(x,y,'dirt_01','#b8a88a',40,130,.35,.7);E().ring(x,y,'#cbb890',46);E().au.sfx('slam');K.hq=(K.hq||0)+1;if(has('hammer_quake')&&K.hq%3===0)mark(x,y)}
  if(n)B.hitstop=Math.max(B.hitstop,w.shake?.07:c===2?.05:.025)}
function press(){const k=S().wpn;if(!k)return;K.held=0;K.down=1;if(k==='sword'||P3().canPick&&P3().canPick())swing();else if(k==='bow'&&K.sw<=0){K.draw=0;K.drawing=1}}
function release(){const k=S().wpn;if(!K.down)return;K.down=0;if(K.block){K.block=0}
  if(k==='hammer'){if(K.chg>.35)slam(K.chg);else swing();K.chg=0}else if(k==='bow'&&K.drawing){K.drawing=0;loose(K.draw)}}
function holdTick(dt){const B=E().B,p=B.p,k=S().wpn;if(!K.down)return;K.held+=dt;if(P3().canPick&&P3().canPick()){swing();return}
  if(k==='sword'){if(K.held>.26&&K.sw<=.05){if(!K.block)K.blkT=0;K.block=1}if(K.block){K.blkT+=dt;p.slowT=Math.max(p.slowT,.06);const t=near(260);face(t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove)}}
  else if(k==='hammer'&&K.sw<=0){K.chg=Math.min(1,K.held);if(K.chg>.2){p.slowT=Math.max(p.slowT,.06);const t=near(240);face(t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove)}}
  else if(k==='bow'){if(!K.drawing&&K.sw<=0){K.drawing=1;K.draw=0}if(K.drawing){K.draw=Math.min(1,K.draw+dt*1.25);p.slowT=Math.max(p.slowT,.06);const t=near(470);face(t?Math.atan2(t.y-t.r*.6-p.y+24,t.x-p.x):p.lastMove)}}}
function slam(c){const B=E().B,p=B.p,a=K.a||p.lastMove;anim('swing',.6,a);K.sw=.62;K.swA=a;K.swT=0;K.swD=.6;K.later.push({t:.26,f(){const x=p.x+Math.cos(a)*64,y=p.y+Math.sin(a)*48,R=80+70*c;for(const e of live())if(hyp(e.x-x,(e.y-y)*1.3)<R+e.r)hit(e,2+3*c,{a:Math.atan2(e.y-y,e.x-x),kb:300*c,stun:.4+c,gain:14});E().ring(x,y,'#e8cfa0',R);E().fxT(x,y,'scorch_01','#c9a46a',R,R*2.3,.5,.8);E().fxT(x,y,'dirt_01','#c8b899',60,R*2,.5,.8);B.shake=Math.max(B.shake,.3+.3*c);B.hitstop=Math.max(B.hitstop,.06);E().au.sfx('slam');if(P3().struck)P3().struck(x,y,R)}})}
function loose(d){const B=E().B,p=B.p,t=near(470),a=t?Math.atan2(t.y-t.r*.6-(p.y-24),t.x-p.x):p.lastMove,c=Math.max(.18,d);face(a);anim('shoot',.3,a);K.sw=.26;E().au.sfx('shoot');
  for(let i=0;i<(has('bow_twin')&&d>.8?2:1);i++)K.shots.push({x:p.x+Math.cos(a)*18,y:p.y-24,a:a+(i?.12:0),v:620+260*c,l:.75,m:.75+1.9*c*c,pc:c>.95?2:0,hs:[],g:7+7*c})}
function shotTick(dt){for(const s of K.shots){s.l-=dt;s.x+=Math.cos(s.a)*s.v*dt;s.y+=Math.sin(s.a)*s.v*dt;for(const e of live())if(!s.hs.includes(e)&&hyp(e.x-s.x,e.y-e.r*.7-s.y)<e.r+12){s.hs.push(e);const ok=hit(e,s.m,{a:s.a,kb:80,gain:s.g,light:s.fin});if(!s.fin&&(!ok||s.pc--<=0)){s.l=0;break}}
    if(s.fin&&s.l<=0){mark(s.x,s.y+18);E().fxT(s.x,s.y,'light_01',GOLD,60,260,.45,.9,0)}}K.shots=K.shots.filter(s=>s.l>0)}

/* the light finish: one for each weapon, each leaves a mark */
function finish(){if(K.glow<COST.fin||K.beam||!S().wpn)return false;const B=E().B,p=B.p,k=S().wpn;K.glow-=COST.fin;const t=near(300),a=t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove;face(a);
  if(k==='sword'){anim('block',.4,a);for(const e of live()){const q=Math.atan2(e.y-p.y,e.x-p.x);if(hyp(e.x-p.x,e.y-p.y)<250&&adf(q,a)<1.1)hit(e,2.2,{a:q,kb:200,stun:2,light:1})}B.fx.push({k:'arc',x:p.x,y:p.y-20,a,r:230,l:.4,m:.4,col:HOT});E().fxT(p.x+Math.cos(a)*40,p.y-30,'star_09',HOT,60,300,.35,1);mark(p.x+Math.cos(a)*115,p.y+Math.sin(a)*85)}
  else if(k==='hammer'){anim('swing',.6,a);for(let i=0;i<4;i++)K.later.push({t:.24+i*.1,f(){const x=p.x+Math.cos(a)*(70+i*78),y=p.y+Math.sin(a)*(55+i*62);E().fxT(x,y,'scorch_01','#ffb04a',60,170,.7,.9);E().fxT(x,y,'light_01',GOLD,40,210,.4,.9,0);E().ring(x,y,GOLD,70);for(const e of live())if(hyp(e.x-x,(e.y-y)*1.3)<78+e.r)hit(e,2,{light:1,a,kb:150,stun:.8});B.shake=Math.max(B.shake,.35);E().au.sfx('slam');if(i===3)mark(x,y)}})}
  else{anim('shoot',.4,a);K.shots.push({x:p.x,y:p.y-24,a,v:760,l:.52,m:4,hs:[],g:0,fin:1})}
  B.shake=Math.max(B.shake,.3);E().au.sfx('explode');return true}

/* ---------- being hit: block, throw it back ---------- */
HK.outHurt=function(d){if(!on())return false;const B=E().B,p=B.p;d=P3().taken(d);
  if(K.block){if(K.blkT<.24){gain(25);p.inv=.45;const a=K.a||0;E().addNum(p.x,p.y-84,'Thrown back',GOLD);E().fxT(p.x+Math.cos(a)*26,p.y-26,'star_09',HOT,40,170,.25,1);E().au.sfx('unlock');B.eb=B.eb.filter(b=>hyp(b.x-p.x,b.y-p.y)>90);for(const e of live())if(hyp(e.x-p.x,e.y-p.y)<e.r+100)hit(e,1.6,{kb:260,stun:1.1,light:1});B.hitstop=Math.max(B.hitstop,.09);return true}
    d*=.25;p.inv=.3;E().au.sfx('hurt');E().fxT(p.x+Math.cos(K.a||0)*22,p.y-26,'spark_05','#ffffff',30,90,.15,1)}
  else p.inv=.45;
  if(has('stand_firm')&&markAt(p.x,p.y))d*=.5;d=Math.max(1,Math.round(Math.min(d,p.max*.45)));p.hp-=d;p.hitT=.4;B.shake=Math.max(B.shake,.22);if(!K.block)E().au.sfx('hurt');E().addNum(p.x,p.y-60,'-'+d,'#ff7a6a');try{E().buzz(30)}catch(_){}
  if(p.hp<=0){p.hp=0;P3().down()}return true};

/* ---------- dodge and blink ---------- */
function dodge(){const B=E().B,p=B.p;if(K.dg>0||B.ended)return false;const mv=hyp(B.mvX||0,B.mvY||0)>.1,a=mv?Math.atan2(B.mvY,B.mvX):p.lastMove;
  K.dg=.55;K.dash={t:.17,a};p.inv=Math.max(p.inv,.3);K.beam=null;K.block=0;K.drawing=0;K.later=[];K.sw=0;K.an=null;
  const hot=B.eb.some(b=>hyp(b.x-p.x,b.y-p.y+20)<70)||B.tele.some(t=>t.max-t.t<.35&&t.t<t.max&&(t.k==='circle'?hyp(t.x-p.x,t.y-p.y)<t.r+20:hyp(t.x-p.x,t.y-p.y)<t.len))||live().some(e=>(e.st==='wind'||e.st==='attack')&&hyp(e.x-p.x,e.y-p.y)<e.r+75);
  if(hot){gain(25);mark(p.x,p.y);K.late++;B.slowF=.4;B.slowT=.25;E().addNum(p.x,p.y-80,'Just in time',GOLD);if(has('late_heal')&&p.hp<p.max){const h=Math.round(p.max*.07);p.hp=Math.min(p.max,p.hp+h);E().addNum(p.x,p.y-60,'+'+h,'#a8e8a0')}}return hot?2:1}
function blinkTo(){const B=E().B,p=B.p,a=hyp(B.mvX||0,B.mvY||0)>.1?Math.atan2(B.mvY,B.mvX):null;let b=null,s0=1e9;
  for(const m of K.marks){const d=hyp(m.x-p.x,m.y-p.y);if(d<50||d>620)continue;const s=a==null?m.t:adf(Math.atan2(m.y-p.y,m.x-p.x),a)*300+d*.2;if(s<s0){s0=s;b=m}}
  if(b)return{x:b.x,y:b.y,m:b};const q=a==null?p.lastMove:a;let x=p.x,y=p.y;for(let i=1;i<=9;i++){const nx=p.x+Math.cos(q)*21*i,ny=p.y+Math.sin(q)*17*i;if(!LD().free(nx,ny,13))break;x=nx;y=ny}return{x,y}} // no mark: a short hop, never through a wall
function blink(){const to=blinkTo(),free=to.m&&has('blink_free')&&!to.m.used,cost=free?0:COST.blink;if(K.glow<cost)return false;const B=E().B,p=B.p,x0=p.x,y0=p.y;K.glow-=cost;if(to.m)to.m.used=1;E().fxT(x0,y0-26,'light_03',GOLD,60,170,.35,.9,0);if(!to.m)mark(x0,y0);
  p.x=to.x;p.y=to.y;p.vx=p.vy=0;p.inv=Math.max(p.inv,.35);K.open=1.2;K.trail={x0,y0,x1:to.x,y1:to.y,t:0};if(has('blink_cut'))for(const e of live())if(segD(e.x,e.y,{x:x0,y:y0},to)<e.r+34)hit(e,2,{light:1});
  E().fxT(p.x,p.y-26,'star_09',HOT,190,40,.3,1,0);E().au.sfx('tele');K.blinks++;return true}

/* ---------- Daybreak: a small sun goes up and lands behind the crowd ---------- */
function dayAim(){const p=E().B.p;let b=null,s0=0;for(const e of live()){const d=hyp(e.x-p.x,e.y-p.y);if(d>420)continue;let n=1;for(const o of live())if(o!==e&&hyp(o.x-e.x,o.y-e.y)<120)n++;const s=n*100+d*.2;if(s>s0){s0=s;b=e}}
  if(!b)return{x:p.x+Math.cos(p.lastMove)*220,y:p.y+Math.sin(p.lastMove)*170};const a=Math.atan2(b.y-p.y,b.x-p.x);return{x:b.x+Math.cos(a)*38,y:b.y+Math.sin(a)*28}}
function day(at){if(K.glow<COST.day)return false;const p=E().B.p,q=at||dayAim();K.glow-=COST.day;const sp=has('day_split')?[[0,0],[-95,50],[95,50]]:[[0,0]];sp.forEach(([dx,dy],i)=>K.suns.push({x0:p.x,y0:p.y,x:q.x+dx,y:q.y+dy,t:-i*.12,m:.75,k:sp.length>1?.6:1}));anim('cast',.35,Math.atan2(q.y-p.y,q.x-p.x));face(Math.atan2(q.y-p.y,q.x-p.x));E().au.sfx('orb');return true}
function land(s){const B=E().B;mark(s.x,s.y,has('day_hang')?{burn:.4}:null);for(const e of live())if(hyp(e.x-s.x,(e.y-s.y)*1.3)<115+e.r)hit(e,2.6*s.k,{light:1,a:Math.atan2(e.y-s.y,e.x-s.x),kb:160});
  E().fxT(s.x,s.y-10,'light_01',GOLD,60,330,.5,.9,0);E().fxT(s.x,s.y-10,'star_08',HOT,240,60,.35,1,0);B.shake=Math.max(B.shake,.35);E().au.sfx('explode')}

/* ---------- Sunlance: from him to a mark, from mark to mark ---------- */
const LEN=430;
function path(a){const p=E().B.p,pts=[{x:p.x,y:p.y-22}],used=[],N=has('lance_far')?5:3;let x=p.x,y=p.y-22,dir=a;const targets=K.marks.concat(P3().glass?P3().glass():[]);
  for(let i=0;i<N;i++){let m=null,d0=LEN;if(i===0){for(const q of targets){const dx=q.x-x,dy=q.y-y,d=dx*Math.cos(dir)+dy*Math.sin(dir),off=Math.abs(dy*Math.cos(dir)-dx*Math.sin(dir));if(d>60&&d<d0&&off<(q.small||MR*.75)){d0=d;m=q}}}
    else{let best=null,b0=1e9;for(const q of targets){if(used.includes(q))continue;const d=hyp(q.x-x,q.y-y);if(d>40&&d<LEN&&d<b0){b0=d;best=q}}m=best;
      if(!m){let t=null,t0=LEN;for(const e of live()){const d=hyp(e.x-x,e.y-y);if(d>30&&d<t0){t0=d;t=e}}if(t)dir=Math.atan2(t.y-t.r*.6-y,t.x-x)}else dir=Math.atan2(m.y-y,m.x-x)}
    if(m){used.push(m);x=m.x;y=m.y;pts.push({x,y,m})}else{x+=Math.cos(dir)*LEN*(i?.6:1);y+=Math.sin(dir)*LEN*(i?.6:1);pts.push({x,y});break}}
  return pts}
function segD(px,py,a,b){const vx=b.x-a.x,vy=b.y-a.y,l=vx*vx+vy*vy||1,t=clamp(((px-a.x)*vx+(py-a.y)*vy)/l,0,1);return hyp(px-a.x-vx*t,py-a.y-vy*t)}
const bw=()=>has('lance_wide')?34:16;
function touched(pts){const m=new Map();for(let i=1;i<pts.length;i++)for(const e of live()){const b=body(e);if(segD(b.x,b.y,pts[i-1],pts[i])<e.r*.7+bw())m.set(e,(m.get(e)||0)+1)}return m}
function lanceAim(){const p=E().B.p;let best=p.lastMove,s0=-1;const tr=(a,k)=>{let s=k||0;touched(path(a)).forEach(n=>s+=1+.4*(n-1));if(s>s0+.01){s0=s;best=a}};
  for(const q of P3().glass?P3().glass():[])if(!q.on&&hyp(q.x-p.x,q.y-p.y)<LEN){const a=Math.atan2(q.y-p.y+22,q.x-p.x);tr(a,.5*path(a).filter(u=>u.m&&u.m.hit&&!u.m.on).length)}const t=near(420);if(t)tr(Math.atan2(t.y-t.r*.6-p.y+22,t.x-p.x));for(const e of live())if(hyp(e.x-p.x,e.y-p.y)<LEN)tr(Math.atan2(e.y-e.r*.6-p.y+22,e.x-p.x));for(const m of K.marks)tr(Math.atan2(m.y-p.y+22,m.x-p.x));return best}
function lance(a){if(K.glow<COST.lance||K.beam)return false;K.glow-=COST.lance;K.beam={t:0,m:.95,a:a!=null?a:lanceAim(),tk:0,pts:null,free:a==null};K.block=0;E().au.sfx('explode');return true}
function beamTick(dt){const b=K.beam;if(!b)return;const p=E().B.p;b.t+=dt;if(b.free&&b.t-(b.re||0)>.15&&near(420)){b.re=b.t;b.a=lanceAim()}b.pts=path(b.a);face(b.a);K.an={n:'cast',t:.2,d:.4,a:b.a,hold:1};p.slowT=Math.max(p.slowT,.05);
  if((b.tk-=dt)<=0){b.tk=.12;touched(b.pts).forEach((n,e)=>{let mul=0;for(let i=0;i<n;i++)mul+=.46/(1+i);hit(e,mul*(has('lance_wide')?1.2:1),{light:1,kb:14})});if(P3().beam)P3().beam(b.pts)}
  if(b.t>=b.m){const q=b.pts[1],z=b.pts[b.pts.length-1];if(!q.m){const d=Math.min(b.reach||360,LEN);mark(p.x+Math.cos(b.a)*d*.75,p.y+Math.sin(b.a)*d*.75)}if(has('lance_wide')){E().fxT(z.x,z.y,'light_01',GOLD,60,260,.35,.9,0);for(const e of live())if(hyp(e.x-z.x,e.y-z.y)<100+e.r)hit(e,1.4,{light:1})}K.beam=null;K.an=null}}

/* ---------- foes and light: some are cloaked, some run at light, some eat it ---------- */
function mind(e,dt){if(e.boss||e.spawnT>0||e.sleep)return;const k=e.d.lk;if(!k||e.stun>0||!K.marks.length)return;if(k!=='moth'&&k!=='snuf')return;let m=null,d0=400;for(const q of K.marks){if(q.keep)continue;const d=hyp(q.x-e.x,q.y-e.y);if(d<d0){d0=d;m=q}}if(!m)return;
  const a=Math.atan2(m.y-e.y,m.x-e.x),s=k==='moth'?190:105;if(d0>18){e.vx=Math.cos(a)*s;e.vy=Math.sin(a)*s}
  if(k==='snuf'&&d0<46){m.t+=dt*4;e.fed=(e.fed||0)+dt;e.fat=Math.min(1,(e.fed||0)/3.2);if(e.fed>3.2){e.fed=0;e.fat=0;E().addNum(e.x,e.y-e.r*2,'Overfed',GOLD);E().fxT(e.x,e.y-10,'light_01',GOLD,40,300,.4,1,0);for(const o of live())if(o!==e&&hyp(o.x-e.x,o.y-e.y)<120)hit(o,2,{light:1});hit(e,9,{light:1})}}}

/* ---------- each frame ---------- */
function tick(dt){if(!on())return;const B=E().B,p=B.p;K.t+=dt;for(const k of ['sw','dg','comboT','open'])K[k]=Math.max(0,K[k]-dt);K.swT+=dt;gain(dt*(live().length?(LD().inHue(p.x,p.y)?3.2:2):14)); // nobody awake near you: light comes back fast, so a puzzle never makes you wait
  for(const m of K.marks){m.t+=dt;if(m.burn&&(m.bt=(m.bt||0)-dt)<=0){m.bt=.4;for(const e of live())if(hyp(e.x-m.x,(e.y-m.y)*1.5)<MR+e.r*.4)hit(e,m.burn,{light:1,kb:0})}}K.marks=K.marks.filter(m=>m.keep?!m.off:m.t<m.L);
  for(const s of K.suns){s.t+=dt;if(s.t>=s.m&&!s.d){s.d=1;land(s)}}K.suns=K.suns.filter(s=>!s.d);
  const L=K.later;K.later=[];for(const q of L){q.t-=dt;if(q.t<=0)q.f();else K.later.push(q)}
  if(K.trail&&(K.trail.t+=dt)>.3)K.trail=null;if(K.an&&!K.an.hold&&(K.an.t+=dt)>K.an.d)K.an=null;
  if(K.dash){K.dash.t-=dt;p.vx=Math.cos(K.dash.a)*820;p.vy=Math.sin(K.dash.a)*820;if(K.dash.t<=0){K.dash=null;p.vx*=.3;p.vy*=.3}}
  shotTick(dt);beamTick(dt);hud()}
function kit(){return{update(dt,held){if(held&&!K.was)press();if(!held&&K.was)release();K.was=held;holdTick(dt)},use(){return false},cd(){return 0},busy(){return !!(K&&K.beam)},destroy(){},drawScreen(){},lights(){},
  drawUnder(g){const w=W();for(const m of K.marks){const a=(m.keep?1:clamp((m.L-m.t)/2,0,1))*(m.t<.15?m.t/.15:1),pu=1+.04*Math.sin(K.t*4+m.x);
      g.globalAlpha=.3*a;g.fillStyle='#2a1c08';g.beginPath();g.ellipse(m.x,m.y,MR*1.06,MR*.7,0,0,TAU);g.fill();g.globalAlpha=1; // dark rim: keeps it clear on sand and snow
      w.t(g,'light_01',GOLD,m.x,m.y,MR*2.7*pu,MR*1.8*pu,0,.75*a);w.t(g,'circle_05',HOT,m.x,m.y,MR*1.5,MR,0,.5*a);w.ring(g,m.x,m.y,MR,MR*.66,GOLD,.9*a)}},
  drawWorld(g){const w=W(),p=E().B.p,k=S().wpn;
    if(K.swD&&K.swT<K.swD&&k!=='bow'){const at=WP[k]&&WP[k].at||.4,q=K.swT/K.swD;if(q>at-.16&&q<at+.34){const z=(q-at+.16)/.5,big=K.combo===2,sz=(k==='hammer'?210:big?200:165);g.save();g.translate(p.x+Math.cos(K.swA)*(k==='hammer'?44:34),p.y-22+Math.sin(K.swA)*28);g.rotate(K.swA+Math.PI/2+(K.combo%2?-1:1)*(z-.5)*1.3);g.scale(K.combo%2?-1:1,1);w.t(g,'slash_02',K.glow>=COST.fin?HOT:'#e8e2d0',0,0,sz,sz,0,(1-z)*(k==='hammer'?.7:.95));g.restore()}}
    if(K.chg>.2){const c=K.chg;w.ring(g,p.x+Math.cos(K.a)*64,p.y+Math.sin(K.a)*48,80+70*c,(80+70*c)*.72,'#ffe2b0',.35+.4*c)}
    if(K.drawing&&K.draw>.1){const c=K.draw;w.b(g,'trace_06',c>.95?GOLD:'#ffffff',p.x+Math.cos(K.a)*24,p.y-24+Math.sin(K.a)*20,p.x+Math.cos(K.a)*(120+260*c),p.y-24+Math.sin(K.a)*(120+260*c),8+8*c,.16+.24*c)}
    for(const s of K.shots){if(s.fin){w.b(g,'trace_06',GOLD,s.x-Math.cos(s.a)*110,s.y-Math.sin(s.a)*110,s.x,s.y,52,.9);w.t(g,'star_08',HOT,s.x,s.y,70,70,K.t*6,1)}else w.s(g,'wFlArrow',0,s.x,s.y,34,{rot:s.a+Math.PI,blend:null})}
    if(K.trail){const q=K.trail,f=1-q.t/.3;w.b(g,'trace_06',GOLD,q.x0,q.y0-24,q.x1,q.y1-24,60*f,.8*f)}
    for(const s of K.suns){if(s.t<0)continue;const q=s.t/s.m,x=s.x0+(s.x-s.x0)*q,y=s.y0+(s.y-s.y0)*q-Math.sin(q*Math.PI)*190;w.t(g,'light_01',GOLD,x,y,130,130,0,.9);w.t(g,'circle_05',HOT,x,y,44,44,0,1);w.ring(g,s.x,s.y,MR*(1-q*.4),MR*.66*(1-q*.4),GOLD,.7)}
    const b=K.beam;if(b&&b.pts){const f=Math.min(1,b.t*9)*Math.min(1,(b.m-b.t)*9),z=has('lance_wide')?1.6:1;for(let i=1;i<b.pts.length;i++){const u=b.pts[i-1],v=b.pts[i];w.b(g,'trace_06',GOLD,u.x,u.y,v.x,v.y,74*f*z,.85);w.b(g,'trace_07',HOT,u.x,u.y,v.x,v.y,30*f*z,1);w.t(g,'star_08',HOT,v.x,v.y,90*f,90*f,K.t*5,.9)}}
    for(const e of E().B.en){if(!(e.hp>0)||e.spawnT>0||e.sleep)continue;if(e.clo&&!lit(e))w.t(g,'smoke_07','#1a1c2c',e.x,e.y-e.r*1.3,e.r*5.5,e.r*6,K.t*.5,.85,null);if(e.fat>0)w.t(g,'light_01',GOLD,e.x,e.y-12,60+140*e.fat,50+110*e.fat,0,.4+.5*e.fat)}}}}
/* the lead himself: one sheet for each weapon, so the picture always shows what he holds */
const IM={};function sheet(k){let o=IM[k];const D=ASC.HERO&&ASC.HERO['h_'+k];if(!D)return null;if(!o){o=IM[k]={im:new Image(),D};o.im.src=D.u;o.im.onerror=()=>setTimeout(()=>{o.im.src=D.u+'?'+Date.now()},2500)}return o.im.complete&&o.im.naturalWidth?o:null}
const dirOf=a=>((4+Math.round(a/(Math.PI/4)))%8+8)%8;let RED=null;
function draw(g,p,hurt){const o=sheet(S().wpn||'bare')||sheet('sword');if(!o)return false;const F=o.D.fr,T=E().T,mv=hyp(p.vx,p.vy)>30;let an='stance',i,a=null;
  if(K.dead!=null){an='die';i=Math.min(5,Math.floor(K.dead*7))}
  else if(K.an){an=K.an.n;a=K.an.a;i=Math.min(F[an].length-1,Math.floor(K.an.t/K.an.d*F[an].length))}
  else if(K.block){an='block';a=K.a;i=1}else if(K.drawing){an='shoot';a=K.a;i=Math.min(1,Math.floor(K.draw*4))}else if(K.chg>.2){an='swing';a=K.a;i=K.chg>.5?1:0}
  else if(p.hitT>.2&&!mv){an='hit';i=p.hitT>.3?0:1}
  else if(mv||K.dash){an='run';a=Math.atan2(p.vy,p.vx);i=Math.floor(T*15)%8}else{const q=Math.floor(T*4.4)%6;i=q<4?q:6-q}
  if(a!=null)p.rdir=dirOf(a);const f=(F[an][i]||F[an][0])[p.rdir!=null?p.rdir:6],k=(o.D.k||1)*.95,x=p.x+f[4]*k,y=p.y+f[5]*k;
  if(!S().wpn&&K.bare){g.globalAlpha=1}
  g.drawImage(o.im,f[0],f[1],f[2],f[3],x,y,f[2]*k,f[3]*k);
  if(hurt){if(!RED)RED=document.createElement('canvas');RED.width=f[2];RED.height=f[3];const c=RED.getContext('2d');c.drawImage(o.im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);c.globalCompositeOperation='source-atop';c.fillStyle='#ff5a4a';c.fillRect(0,0,f[2],f[3]);g.globalAlpha=.55;g.drawImage(RED,x,y,f[2]*k,f[3]*k);g.globalAlpha=1}
  if(K.glow>=COST.fin&&S().wpn){W().t(g,'light_01',GOLD,p.x+(p.dir||1)*12,p.y-30,46+6*Math.sin(T*5),46,0,.45)}
  return true}
function lights(L){if(!on())return;for(const m of K.marks)L.push([m.x,m.y,230*(m.keep?1:clamp((m.L-m.t)/2,.05,1)),1,GOLD]);if(K.beam&&K.beam.pts)for(let i=1;i<K.beam.pts.length;i++){const u=K.beam.pts[i-1],v=K.beam.pts[i];for(const q of [.35,.85])L.push([u.x+(v.x-u.x)*q,u.y+(v.y-u.y)*q,170,.9,GOLD])}for(const s of K.shots)if(s.fin)L.push([s.x,s.y,150,.9,GOLD])}

/* ---------- buttons: a tap aims by itself ---------- */
const BT=[['dodge','Dodge','sprint',104,-4],['lance','Sunlance','sunbeams',104,64],['blink','Blink','teleport',62,122],['day','Daybreak','sun',-2,110],['fin','Finish','bright-explosion',166,28],['wpn','Swap','broadsword',122,142]];
const DO={fin:finish,blink,day:()=>day(),lance:()=>lance(),dodge,wpn:()=>swap()};
function cast(k){const B=E().B;if(!on()||B.ended||B.paused||K.dead!=null||P3().busy())return false;if(k!=='dodge'&&k!=='wpn'&&k!=='fin'&&!S().spells.includes(k))return false;const r=DO[k]();if(!r)E().au.sfx('deny');return r}
function swap(to){const o=S().own;if(o.length<2&&!to)return false;S().wpn=to||o[(o.indexOf(S().wpn)+1)%o.length];K.combo=0;K.sw=Math.max(K.sw,.12);K.block=K.drawing=0;K.chg=0;K.down=0;K.later=[];K.an=null;sheet(S().wpn);E().au.sfx('ui');paintBtn();return true}
function hud(){const s=S();for(const [k] of BT){const el=$('p3_'+k);if(!el)continue;const show=k==='dodge'?true:k==='wpn'?s.own.length>1:k==='fin'?!!s.wpn&&s.fin&&K.glow>=COST.fin:s.spells.includes(k),lo=!(k==='dodge'?K.dg<=0:K.glow>=(COST[k]||0)),q=(show?1:0)+(lo?2:0);if(el._q!==q){el._q=q;el.style.display=show?'':'none';el.classList.toggle('low',lo)}}const f=$('p3Glow');if(f)f.style.transform='scaleX('+(K.glow/100).toFixed(2)+')'}
function paintBtn(){const w=WP[S().wpn]||WP.sword,a=$('kAtk');if(w&&a){a.style.setProperty('--ic',icon(w.ic));const i=a.querySelector('i');if(i)i.style.setProperty('--ic',icon(w.ic))}const o=S().own,n=WP[o[(o.indexOf(S().wpn)+1)%o.length]];if(n){const el=$('p3_wpn');if(el)el.querySelector('i').style.setProperty('--ic',icon(n.ic))}}
function pad(){if($('p3_fin'))return;for(const [k,n,ic,r,b] of BT){const el=document.createElement('button');el.className='sk p3b'+(k==='fin'?' p3f':'');el.id='p3_'+k;el.style.cssText='right:'+r+'px;bottom:'+b+'px';el.setAttribute('aria-label',n);el.innerHTML='<span><i></i>'+n+'</span>';el.querySelector('i').style.setProperty('--ic',icon(ic));el.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();cast(k)});$('pad').appendChild(el)}
  const bar=document.createElement('div');bar.id='p3Bar';bar.innerHTML='<i id="p3Glow"></i>';$('pad').appendChild(bar);
  window.addEventListener('keydown',ev=>{if(!on())return;const k={1:'lance',2:'blink',3:'day',4:'fin',Shift:'dodge',q:'wpn',Q:'wpn'}[ev.key];if(k&&!ev.repeat)cast(k)})}
function start(s){pad();for(const k of ['sword','hammer','bow'])if(s.own.includes(k)||k==='sword')sheet(k);if(!s.wpn)sheet('bare');K={s,t:0,glow:50,marks:[],suns:[],shots:[],later:[],beam:null,sw:0,swT:9,swD:0,swA:0,combo:0,comboT:0,dg:0,dash:null,open:0,late:0,blinks:0,chg:0,an:null,dead:null};
  const B=E().B;try{B.S.destroy()}catch(_){}B.S=K.S=kit();B.kc=null;B.heroDraw=draw;const a=$('kAtk');if(a){K.a0=a.querySelector('span').lastChild.textContent;a.querySelector('span').lastChild.textContent=''}paintBtn();return K}
function stop(){const a=$('kAtk');if(K&&a){a.querySelector('span').lastChild.textContent=K.a0||'Cast';a.querySelector('i').style.removeProperty('--ic');a.style.removeProperty('--ic')}K=null}
ASC.p3H={start,stop,get K(){return K},tick,mind,lights,cast,swap,mark,path,blinkTo,press,release,hit,lit,has:c=>has(c),paintBtn,icon,WP,MR,gain:n=>gain(n),sheet,on};
})();
