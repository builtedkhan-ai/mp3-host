/* spark.js: the light kit for Part 3, first trial (Dec 22, 2026). No story in here.
   Plan: /mnt/project-files/measured-world/plan.md section 3. NOT open to players: only ?spark=1 turns it on, and then
   nothing is saved. It borrows the Greywood, its foes and Ren's body as stand-ins until the lead and Lowmeadow exist.
   One rule: light stays where you put it. A mark is {x,y,t}. A mark strips cloaks, bounces the beam and can be jumped to.
   Bots: ASC.spark = {start, S, cast, mark, path, blinkTo, swing, finish, dodge, hit}. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
if(!/[?&]spark=1/.test(location.search))return;
const E=()=>ASC.eng,OA=()=>ASC.outApi,$=id=>document.getElementById(id),W=()=>ASC.wfx;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,TAU=6.2832;
const MR=84,ML=12,MN=4;            // a mark: size, seconds, how many at once
const COST={lance:25,day:25,blink:15,fin:50};
const GOLD='#ffd98a',HOT='#fff6dc';
let K=null;                        // the kit's state for this trip
const adf=(a,b)=>{let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return Math.abs(d)};
const live=()=>E().B.live.filter(e=>e.hp>0);
const body=e=>({x:e.x,y:e.y-e.r*.6});

/* ---------- marks ---------- */
function mark(x,y){const m={x,y,t:0};K.marks.push(m);while(K.marks.length>MN)K.marks.shift();E().ring(x,y,GOLD,MR);return m}
const markAt=(x,y,pad)=>K.marks.find(m=>hyp(m.x-x,(m.y-y)*1.5)<MR+(pad||0));
const lit=e=>!!markAt(e.x,e.y,e.r*.5);

/* ---------- hits ---------- */
function gain(n){K.glow=clamp(K.glow+n,0,100)}
function hit(e,mul,o){o=o||{};if(!e||e.hp<=0||e.spawnT>0)return false;const L=lit(e);
  if(e.clo&&!L&&!o.light){if(K.t-(e.cloT||-9)>.5){e.cloT=K.t;E().addNum(e.x,e.y-e.r*2-10,'Cloaked','#9aa3c8')}return false}
  if(K.open>0){mul*=2;K.open=0;E().fxT(e.x,e.y-e.r,'star_08',HOT,120,40,.25,1)}
  E().hitEnemy(e,E().atk()*mul,o.a!=null?o.a:Math.atan2(e.y-E().B.p.y,e.x-E().B.p.x),o.kb==null?90:o.kb,false);
  if(o.stun){const n=e.ccN=(e.ccN||0)+1;e.stun=Math.max(e.stun||0,o.stun/n*(e.boss?.3:1))} // each hold is shorter than the last
  if(o.gain)gain(o.gain*(L?2:1));return true}

/* ---------- weapon ---------- */
function near(R){const p=E().B.p;let b=null,d0=R;for(const e of live()){const d=hyp(e.x-p.x,e.y-p.y)-e.r;if(d<d0){d0=d;b=e}}return b}
function swing(){const B=E().B,p=B.p;if(K.sw>0||K.beam||B.ended)return false;const t=near(150),a=t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove;
  K.combo=K.comboT>0?(K.combo+1)%3:0;K.comboT=.9;const big=K.combo===2;K.sw=big?.5:.33;K.swA=a;K.swT=0;K.swD=big?.5:.33;
  if(t&&hyp(t.x-p.x,t.y-p.y)>60){p.vx+=Math.cos(a)*260;p.vy+=Math.sin(a)*260}
  p.dir=Math.cos(a)>=0?1:-1;p.aimA=a;p.castT=.2;E().au.sfx('bolt');
  const R=big?96:82,arc=big?1.5:1.1;for(const e of live()){const q=Math.atan2(e.y-p.y,e.x-p.x);if(hyp(e.x-p.x,e.y-p.y)<R+e.r&&adf(q,a)<arc)hit(e,big?2.1:1.15,{a:q,kb:big?210:90,gain:big?9:6})}
  return true}
function finish(){if(K.glow<COST.fin||K.beam)return false;const B=E().B,p=B.p;K.glow-=COST.fin;const t=near(260),a=t?Math.atan2(t.y-p.y,t.x-p.x):p.lastMove;
  for(const e of live()){const q=Math.atan2(e.y-p.y,e.x-p.x);if(hyp(e.x-p.x,e.y-p.y)<230&&adf(q,a)<1)hit(e,2.6,{a:q,kb:260,stun:1.4,light:1})}
  B.fx.push({k:'arc',x:p.x,y:p.y-20,a,r:210,l:.35,m:.35,col:HOT});B.shake=Math.max(B.shake,.4);mark(p.x+Math.cos(a)*110,p.y+Math.sin(a)*80);E().au.sfx('explode');return true}

/* ---------- dodge and blink ---------- */
function dodge(){const B=E().B,p=B.p;if(K.dg>0||B.ended)return false;const mv=hyp(B.mvX||0,B.mvY||0)>.1,a=mv?Math.atan2(B.mvY,B.mvX):p.lastMove;
  K.dg=.55;K.dash={t:.17,a};p.inv=Math.max(p.inv,.3);K.beam=null;
  // last moment: something was about to land on him
  const hot=B.eb.some(b=>hyp(b.x-p.x,b.y-p.y+20)<70)||B.tele.some(t=>t.max-t.t<.35&&t.t<t.max&&(t.k==='circle'?hyp(t.x-p.x,t.y-p.y)<t.r+20:hyp(t.x-p.x,t.y-p.y)<t.len))||live().some(e=>(e.st==='wind'||e.st==='attack')&&hyp(e.x-p.x,e.y-p.y)<e.r+75);
  if(hot){gain(25);mark(p.x,p.y);K.late++;B.slowF=.4;B.slowT=.25;E().addNum(p.x,p.y-80,'Just in time',GOLD)}return hot?2:1}
/* the mark nearest the way the stick is pushed; with no mark, a short hop */
function blinkTo(){const B=E().B,p=B.p,a=hyp(B.mvX||0,B.mvY||0)>.1?Math.atan2(B.mvY,B.mvX):null;let b=null,s0=1e9;
  for(const m of K.marks){const d=hyp(m.x-p.x,m.y-p.y);if(d<50||d>620)continue;const s=a==null?-m.t*-1:adf(Math.atan2(m.y-p.y,m.x-p.x),a)*300+d*.2;if(s<s0){s0=s;b=m}}
  if(b)return{x:b.x,y:b.y,m:b};const q=a==null?p.lastMove:a;return{x:p.x+Math.cos(q)*190,y:p.y+Math.sin(q)*150}}
function blink(){if(K.glow<COST.blink)return false;const B=E().B,p=B.p,to=blinkTo();K.glow-=COST.blink;E().fxT(p.x,p.y-26,'light_03',GOLD,60,170,.35,.9,0);if(!to.m)mark(p.x,p.y);
  p.x=clamp(to.x,30,OA2().w-30);p.y=clamp(to.y,40,OA2().h-20);p.vx=p.vy=0;p.inv=Math.max(p.inv,.35);K.open=1.2;E().fxT(p.x,p.y-26,'star_09',HOT,190,40,.3,1,0);E().au.sfx('tele');return true}
const OA2=()=>{const q=E().B.q.out;return{w:q.w,h:q.h}};

/* ---------- Daybreak: a small sun goes up and lands behind the crowd ---------- */
function dayAim(){const p=E().B.p;let b=null,s0=0;for(const e of live()){const d=hyp(e.x-p.x,e.y-p.y);if(d>420)continue;let n=1;for(const o of live())if(o!==e&&hyp(o.x-e.x,o.y-e.y)<120)n++;const s=n*100+d*.2;if(s>s0){s0=s;b=e}}
  if(!b)return{x:p.x+Math.cos(p.lastMove)*220,y:p.y+Math.sin(p.lastMove)*170};const a=Math.atan2(b.y-p.y,b.x-p.x);return{x:b.x+Math.cos(a)*38,y:b.y+Math.sin(a)*28}}
function day(at){if(K.glow<COST.day)return false;const p=E().B.p,q=at||dayAim();K.glow-=COST.day;K.suns.push({x0:p.x,y0:p.y,x:clamp(q.x,40,OA2().w-40),y:clamp(q.y,60,OA2().h-30),t:0,m:.75});p.castT=.25;E().au.sfx('orb');return true}
function land(s){const B=E().B;mark(s.x,s.y);for(const e of live())if(hyp(e.x-s.x,(e.y-s.y)*1.3)<115+e.r)hit(e,2.4,{light:1,a:Math.atan2(e.y-s.y,e.x-s.x),kb:160});
  E().fxT(s.x,s.y-10,'light_01',GOLD,60,330,.5,.9,0);E().fxT(s.x,s.y-10,'star_08',HOT,240,60,.35,1,0);B.shake=Math.max(B.shake,.35);E().au.sfx('explode')}

/* ---------- Sunlance: from him to a mark, from mark to mark, at most 3 pieces ---------- */
const LEN=430;
function path(a){const p=E().B.p,pts=[{x:p.x,y:p.y-22}],used=[];let x=p.x,y=p.y-22,dir=a;
  for(let i=0;i<3;i++){let m=null,d0=LEN;if(i===0){for(const q of K.marks){const dx=q.x-x,dy=q.y-y,d=dx*Math.cos(dir)+dy*Math.sin(dir),off=Math.abs(dy*Math.cos(dir)-dx*Math.sin(dir));if(d>70&&d<d0&&off<MR*.75){d0=d;m=q}}}
    else{let best=null,b0=1e9;for(const q of K.marks){if(used.includes(q))continue;const d=hyp(q.x-x,q.y-y);if(d>40&&d<LEN&&d<b0){b0=d;best=q}}m=best;
      if(!m){let t=null,t0=LEN;for(const e of live()){const d=hyp(e.x-x,e.y-y);if(d>30&&d<t0){t0=d;t=e}}if(t)dir=Math.atan2(t.y-t.r*.6-y,t.x-x)}else dir=Math.atan2(m.y-y,m.x-x)}
    if(m){used.push(m);x=m.x;y=m.y;pts.push({x,y,m})}else{x+=Math.cos(dir)*LEN*(i?.6:1);y+=Math.sin(dir)*LEN*(i?.6:1);pts.push({x,y});break}}
  return pts}
function segD(px,py,a,b){const vx=b.x-a.x,vy=b.y-a.y,l=vx*vx+vy*vy||1,t=clamp(((px-a.x)*vx+(py-a.y)*vy)/l,0,1);return hyp(px-a.x-vx*t,py-a.y-vy*t)}
function touched(pts){const m=new Map();for(let i=1;i<pts.length;i++)for(const e of live()){const b=body(e);if(segD(b.x,b.y,pts[i-1],pts[i])<e.r*.7+16)m.set(e,(m.get(e)||0)+1)}return m}
function lanceAim(){const p=E().B.p;let best=p.lastMove,s0=-1;const tr=a=>{let s=0;touched(path(a)).forEach(n=>s+=1+.4*(n-1));if(s>s0+.01){s0=s;best=a}};
  const t=near(420);if(t)tr(Math.atan2(t.y-t.r*.6-p.y+22,t.x-p.x));for(const e of live())if(hyp(e.x-p.x,e.y-p.y)<LEN)tr(Math.atan2(e.y-e.r*.6-p.y+22,e.x-p.x));for(const m of K.marks)tr(Math.atan2(m.y-p.y+22,m.x-p.x));return best}
function lance(a){if(K.glow<COST.lance||K.beam)return false;K.glow-=COST.lance;K.beam={t:0,m:.95,a:a!=null?a:lanceAim(),tk:0,pts:null,free:a==null};E().au.sfx('explode');return true}
function beamTick(dt){const b=K.beam;if(!b)return;const p=E().B.p;b.t+=dt;if(b.free&&b.t-(b.re||0)>.15){b.re=b.t;b.a=lanceAim()}b.pts=path(b.a);p.aimA=b.a;p.castT=.1;p.slowT=Math.max(p.slowT,.05);
  if((b.tk-=dt)<=0){b.tk=.12;touched(b.pts).forEach((n,e)=>{let mul=0;for(let i=0;i<n;i++)mul+=.42/(1+i);hit(e,mul,{light:1,kb:14})})}
  if(b.t>=b.m){const q=b.pts[1];if(!q.m)mark(p.x+Math.cos(b.a)*170,p.y+Math.sin(b.a)*130);K.beam=null}}

/* ---------- foes and light: some are cloaked, some run at light, some eat it ---------- */
const KIND=['clo','','moth','','snuf',''];let kN=0;
function mind(e,dt){if(e.boss||e.spawnT>0)return;if(e.lk===undefined){e.lk=KIND[kN++%KIND.length];e.clo=e.lk==='clo'}
  if(e.stun>0||!K.marks.length)return;let m=null,d0=380;for(const q of K.marks){const d=hyp(q.x-e.x,q.y-e.y);if(d<d0){d0=d;m=q}}if(!m)return;
  if(e.lk==='moth'||e.lk==='snuf'){const a=Math.atan2(m.y-e.y,m.x-e.x),s=e.lk==='moth'?165:95;if(d0>18){e.vx=Math.cos(a)*s;e.vy=Math.sin(a)*s}
    if(e.lk==='snuf'&&d0<46){m.t+=dt*4;e.fed=(e.fed||0)+dt;if(e.fed>3.2){e.fed=0;E().addNum(e.x,e.y-e.r*2,'Overfed',GOLD);hit(e,6,{light:1})}}}}

/* ---------- each frame ---------- */
function tick(dt){const B=E().B;if(!K||!B||B.S!==K.S)return;const p=B.p;K.t+=dt;for(const k of ['sw','dg','comboT','open'])K[k]=Math.max(0,K[k]-dt);K.swT+=dt;gain(dt*2);
  for(const m of K.marks)m.t+=dt;K.marks=K.marks.filter(m=>m.t<ML);
  for(const s of K.suns){s.t+=dt;if(s.t>=s.m&&!s.d){s.d=1;land(s)}}K.suns=K.suns.filter(s=>!s.d);
  if(K.dash){K.dash.t-=dt;p.vx=Math.cos(K.dash.a)*820;p.vy=Math.sin(K.dash.a)*820;if(K.dash.t<=0){K.dash=null;p.vx*=.3;p.vy*=.3}}
  beamTick(dt);hud()}
function kit(){return{update(dt,held){if(held)swing()},use(){return false},cd(){return 0},busy(){return !!(K&&K.beam)},destroy(){},drawScreen(){},
  lights(add){},
  drawUnder(g){const w=W();for(const m of K.marks){const a=clamp((ML-m.t)/2,0,1)*(m.t<.15?m.t/.15:1),pu=1+.04*Math.sin(K.t*4+m.x);
      g.globalAlpha=.32*a;g.fillStyle='#2a1c08';g.beginPath();g.ellipse(m.x,m.y,MR*1.06,MR*.7,0,0,TAU);g.fill();g.globalAlpha=1; // dark rim: keeps it clear on sand and snow
      w.t(g,'light_01',GOLD,m.x,m.y,MR*2.7*pu,MR*1.8*pu,0,.75*a);w.t(g,'circle_05',HOT,m.x,m.y,MR*1.5,MR,0,.5*a);w.ring(g,m.x,m.y,MR,MR*.66,GOLD,.9*a)}},
  drawWorld(g){const w=W(),p=E().B.p;
    if(K.swD&&K.swT<K.swD){const q=K.swT/K.swD,big=K.combo===2;g.save();g.translate(p.x+Math.cos(K.swA)*34,p.y-20+Math.sin(K.swA)*26);g.rotate(K.swA+Math.PI/2+(K.combo%2?-1:1)*(q-.5)*1.2);w.t(g,'slash_02',K.glow>=COST.fin?HOT:'#e8e2d0',0,0,big?190:150,big?190:150,0,1-q);g.restore()}
    for(const s of K.suns){const q=s.t/s.m,x=s.x0+(s.x-s.x0)*q,y=s.y0+(s.y-s.y0)*q-Math.sin(q*Math.PI)*190;w.t(g,'light_01',GOLD,x,y,130,130,0,.9);w.t(g,'circle_05',HOT,x,y,44,44,0,1);w.ring(g,s.x,s.y,MR*(1-q*.4),MR*.66*(1-q*.4),GOLD,.7)}
    const b=K.beam;if(b&&b.pts){const f=Math.min(1,b.t*9)*Math.min(1,(b.m-b.t)*9);for(let i=1;i<b.pts.length;i++){const u=b.pts[i-1],v=b.pts[i];w.b(g,'trace_06',GOLD,u.x,u.y,v.x,v.y,74*f,.85);w.b(g,'trace_07',HOT,u.x,u.y,v.x,v.y,30*f,1);w.t(g,'star_08',HOT,v.x,v.y,90*f,90*f,K.t*5,.9)}}
    for(const e of E().B.en){if(!(e.hp>0)||e.spawnT>0)continue;if(e.clo&&!lit(e))w.t(g,'smoke_07','#1a1c2c',e.x,e.y-e.r,e.r*5,e.r*5,K.t*.5,.85,null);else if(e.lk==='snuf')w.ring(g,e.x,e.y,e.r*1.2,e.r*.6,'#7a5ad0',.6)}}}}
(function(){const o=HK.outLights;HK.outLights=function(L){if(o)o(L);if(!K||!E().B||E().B.S!==K.S)return;for(const m of K.marks)L.push([m.x,m.y,230*clamp((ML-m.t)/2,.05,1),1,GOLD]);if(K.beam&&K.beam.pts)for(let i=1;i<K.beam.pts.length;i++){const u=K.beam.pts[i-1],v=K.beam.pts[i];for(const q of [.35,.85])L.push([u.x+(v.x-u.x)*q,u.y+(v.y-u.y)*q,170,.9,GOLD])}}})();
(function(){const o=HK.tick;HK.tick=function(a,b,c){if(o)o(a,b,c);try{tick(a)}catch(err){console.warn('spark tick',err)}}})();
(function(){const o=HK.outFoe;HK.outFoe=function(e,dt){if(o)o(e,dt);if(K&&E().B&&E().B.S===K.S)mind(e,dt)}})();

/* ---------- buttons: tap aims by itself ---------- */
const BT=[['fin','Finish','✺',2,150],['blink','Blink','➶',94,104],['day','Daybreak','☀',142,22],['lance','Sunlance','╱',150,96],['dodge','Dodge','⇄',94,-4]];
const DO={fin:finish,blink,day:()=>day(),lance:()=>lance(),dodge};
function cast(k){const B=E().B;if(!K||!B||B.ended||B.paused)return false;const r=DO[k]();if(!r)E().au.sfx('deny');return r}
function hud(){for(const [k] of BT){const el=$('sp_'+k),c=COST[k]||0,on=k==='dodge'?K.dg<=0:K.glow>=c;if(el&&el._on!==on){el._on=on;el.style.opacity=on?1:.4}}const f=$('spGlow');if(f)f.style.transform='scaleX('+(K.glow/100).toFixed(2)+')'}
function pad(){if($('sp_fin'))return;const css=document.createElement('style');css.textContent='body.spark #pad .sk:not(.atk):not(.sp){display:none!important}body.spark .sp i{background:none!important;-webkit-mask:none!important;mask:none!important;color:#ffe9b8;font-size:24px!important;font-style:normal;text-align:center}#spBar{position:fixed;right:18px;bottom:calc(222px + var(--sab,0px));width:150px;height:8px;border:1px solid #6b5426;background:rgba(8,8,10,.7);z-index:5}#spGlow{height:100%;background:linear-gradient(90deg,#c98a2a,#fff0c0);transform-origin:left}body:not(.spark) #spBar,body:not(.spark) .sp{display:none!important}';document.head.appendChild(css);
  for(const [k,n,ic,r,b] of BT){const el=document.createElement('button');el.className='sk sp';el.id='sp_'+k;el.style.cssText='right:'+r+'px;bottom:'+b+'px';el.innerHTML='<span><i>'+ic+'</i>'+n+'</span>';el.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();cast(k)});$('pad').appendChild(el)}
  const bar=document.createElement('div');bar.id='spBar';bar.innerHTML='<div id="spGlow"></div>';document.body.appendChild(bar);
  window.addEventListener('keydown',ev=>{const k={1:'lance',2:'day',3:'blink',4:'fin',Shift:'dodge'}[ev.key];if(k&&!ev.repeat)cast(k)})}
function start(){const e=E(),set=Storage.prototype.setItem;if(!ASC._spNoSave){ASC._spNoSave=1;Storage.prototype.setItem=function(k,v){if(/^msr\./.test(k))return;return set.call(this,k,v)}} // a trial never touches the real save
  const D=ASC.dbg,cp=JSON.parse(JSON.stringify(D.P));cp.eq={};cp.kit=null;D.P=cp;try{D.gearDirty()}catch(_){} // his old gear and its powers stay out of the trial
  ASC.out.start('grey',{meal:null});const B=e.B;if(!B||!B.out)return false;pad();document.body.classList.add('spark');kN=0;
  K={t:0,glow:50,marks:[],suns:[],beam:null,sw:0,swT:9,swD:0,swA:0,combo:0,comboT:0,dg:0,dash:null,open:0,late:0};try{B.S.destroy()}catch(_){}B.S=K.S=kit();return true}
(function(){const o=HK.hub;HK.hub=function(){if(o)o();document.body.classList.remove('spark');K=null}})();
ASC.spark={start,S:()=>K,cast,mark,path,blinkTo,swing,finish,dodge,hit,lit};
})();
