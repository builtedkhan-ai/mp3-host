/* p3/play.js: Part 3, the first spark. The opening under the ground, then a quarter of Lowmeadow to roam.
   It runs on the same walking-area hooks as outings.js (B.out, q.out, HK.out*). B.p3 marks it; the old hooks step aside.
   Own lead, own save (msr.p3): Ren's save is never read or written while this runs.
   Almost no story words live here; the few there are carry no plot.
   Bots: ASC.p3 = {start, S, T, go, act, leave, finish(place), dbg}. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
const E=()=>ASC.eng,D=()=>ASC.dbg,OA=()=>ASC.outApi,LD=()=>ASC.p3L,H=()=>ASC.p3H,W=()=>ASC.wfx,$=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,TAU=6.2832,R=Math.random,GOLD='#ffd98a',HOT='#fff6dc';
const KEY='msr.p3';
let S=null,T=null,P0=null;
/* a timer that belongs to this visit only: if you leave (or start again) it never fires */
const later=(f,ms)=>{const t=T;return setTimeout(()=>{if(t&&T===t)f()},ms)};

/* ---------- save ---------- */
const fresh=()=>({v:1,step:0,lv:1,xp:0,wpn:null,own:[],spells:[],fin:0,cards:[],held:null,coin:0,ore:{cu:0,sn:0,co:0},edge:0,pick:0,fl:0,pot:0,places:{},seen:{},sec:{},ores:{},beasts:{},lit:{},due:0,safe:null,kills:0,falls:0,t:0,mark:null});
function load(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(_){}const f=fresh();if(!s||s.v!==1)return f;for(const k in f)if(s[k]===undefined||typeof s[k]!==typeof f[k]&&f[k]!==null)s[k]=f[k];return s}
function save(){if(!S)return;const p=E()&&E().P;if(T&&p)S.pot=p.pot|0;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}}

/* ---------- numbers ---------- */
const need=l=>30+22*l,maxhp=()=>110+10*(S.lv-1)+(S.trophy?0:0),brut=()=>OA().brutal();
const FOES={
  w_gnaw:{hp:42,dmg:9,spd:150,r:15,xp:6,gold:1,ai:'lunge',s:1,draw:'wolf',n:'Gnawer'},
  w_bat:{hp:28,dmg:8,spd:150,r:14,xp:5,gold:1,ai:'flit',s:1,draw:'bat',n:'Duskbat',lk:'moth'},
  w_roach:{hp:60,dmg:10,spd:95,r:17,xp:8,gold:2,ai:'melee',s:1,draw:'spider',n:'Glowroach',lk:'snuf'},
  w_straw:{hp:76,dmg:15,spd:88,r:18,xp:12,gold:3,ai:'lunge',s:1,draw:'knight',n:'Strawman',clo:1}};
const BEAST={
  brute:{id:'w_brute',name:'The Hill Brute',title:'It sleeps where the fire was',draw:'golem',spd:104,r:44,s:1,col:'#5a4a44',bh:1.35,bd:1.42,bul:'#ffae5a',pats:['chase','slam','lunge','rain'],hp:760,dmg:17,lv:3,xp:150},
  bearer:{id:'w_bearer',name:'The Treebearer',title:'Not a tree',draw:'golem',spd:82,r:50,s:1,col:'#5a6a3a',bul:'#c8e07a',pats:['chase','slam','ring','lunge','rain'],hp:2300,dmg:21,lv:7,bh:1.45,bd:2.2,xp:260}};
const PIC={w_gnaw:'gnawer',w_bat:'duskbat',w_roach:'glowroach',w_straw:'strawman',w_brute:'hillbrute',w_bearer:'treebearer'};
/* Brutal: tougher, quicker foes that hit far harder, and two more in every wave */
const BR9={hp:2.1,dmg:3.3,spd:1.35,rush:1.5},BR0={hp:1.6,dmg:2.7,spd:1.2,rush:.9};let BR=BR9; // the rooms under the ground teach, so they go easier
let reg=0;function init(){if(reg)return true;const e=E();if(!e||!LD()||!H()||!ASC.WORLDB||!ASC.WORLDP||!ASC.HERO)return false;reg=1;Object.assign(e.EN,FOES);ASC.ENB=ASC.ENB||{};ASC.BOSSB=ASC.BOSSB||{};
  for(const k in FOES)ASC.ENB[k]=ASC.WORLDB[PIC[k]];for(const k in BEAST){const b=BEAST[k];e.BOSS[b.id]=Object.assign({bid:b.id},b);ASC.BOSSB[b.id]=ASC.WORLDB[PIC[b.id]]}LD().init();return true}
function foe(type,x,y,lv,o){o=o||{};const e=OA().spawn(type,1,x,y,o.delay==null?.35:o.delay,false);if(!e)return null;const d=FOES[type],b=brut();BR=S.step<9?BR0:BR9;e.hp=e.max=d.hp*Math.pow(1.08,lv-1)*(b?BR.hp:1)*(o.hp||1);e.dmg=d.dmg*Math.pow(1.07,lv-1)*(b?BR.dmg:1);if(b)e.spd*=BR.spd;e.xp=0;e.gold=0;e.lv=lv;e.px=d.xp*(1+.12*(lv-1));e.clo=!!d.clo;e.elite=false;e.aff=null;e.affL=null;Object.assign(e,o.set||{});return e}
function beast(k,x,y){const e=E(),b=BEAST[k];OA().spawnBoss(b.id);const o=e.B.boss;if(!o)return null;o.x=x;o.y=y;o.hp=o.max=b.hp*(brut()?b.bh||1.3:1);o.dmg=b.dmg*(brut()?b.bd||1.45:1);o.xp=0;o.gold=0;o.hide=.35;o.bk=k;o.home=[x,y];T.beast=o;return o}

/* ---------- what the lead's kit asks ---------- */
const api={
  dmg:()=>13*Math.pow(1.07,S.lv-1)*(1+.12*S.edge),taken:d=>d,busy:()=>!!(T&&(T.lock||T.dead)),
  woke(x,y,m){if(!T)return;T.marks++;for(const s of T.snare||[])s(x,y);if(T.step)T.step.mark&&T.step.mark(x,y)},
  glass(){return T?T.glass.filter(q=>!q.on&&!q.off):[]},
  beam(pts){for(const q of T.glass){if(q.on||q.off)continue;if(pts.some(p=>p.m===q)){q.hit(q,pts)}}if(T.step&&T.step.beam)T.step.beam(pts)},
  canPick(){return !!(T.act&&T.act.pick&&!T.act.used&&!awake().length)},
  pick(){const a=T.act;if(!api.canPick())return false;chop(a);return true},
  struck(x,y,r){for(const s of T.hits)if(!s.off&&hyp(s.x-x,s.y-y)<r+s.r)s.f(s)},
  wake(e){if(e.pack)rouse(e.pack)},down(){fall()}};
const awake=()=>T?E().B.en.filter(e=>e.hp>0&&!e.sleep):[];

/* ---------- start and leave ---------- */
function start(o){o=o||{};if(!init()||ASC.p3.on)return false;const e=E();S=o.fresh?fresh():load();P0=D().P;const q=D().fresh('Lead');q.v=2;q.tier=0;q.pot=S.pot;q.nas=0;q.seenTut=1;q.flags=Object.assign({},P0&&P0.flags,{umT2:1,tutF:1,tutH:1,tutPot:1,tutAll:0});q.kit='blade';q.w=0;ASC.p3.on=true;D().P=q;try{D().gearDirty()}catch(_){}
  /* read every creature sheet now, so the first one you meet never makes the game skip */
  if(!start.pre){start.pre=1;const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');start.im=Object.values(ASC.WORLDB).map(b=>{const i=new Image();i.src=b.u;i.decode&&i.decode().then(()=>x.drawImage(i,0,0,1,1)).catch(()=>{});return i})}
  const L=LD().L;T={L,t:0,p3:1,obj:'',noMotes:0,glass:[],hits:[],acts:[],packs:[],marks:0,act:null,lock:0,dead:0,fx:[],say:null,D:{drain:{ic:'x'}},step:null,sign:null,birds:[]};L.hue=[];L.block=[];
  const Q={id:'p3_low',name:'',area:'forest',tier:1,out:{w:LD().AW,h:LD().H},waves:[],canLose:1,dark:.12,tip:' '};
  e.startBattle(Q,()=>{});const B=e.B;if(!B)return false;B.out=T;B.p3=1;B._noEl=1;B.banner=null;$('banner').style.opacity=0;B.p.max=maxhp();B.p.hp=B.p.max;document.body.classList.add('p3');H().start(S);hudOn();
  for(const k in S.lit)if(S.lit[k])L.hue.push({x:LD().L.places[k].x,y:LD().L.places[k].y,r:HUE});
  setup();if(S.step<9)cellar();else land(S.safe||HATCH);save();return true}
function leave(){if(T)E().toHub()} // the engine's toHub asks exit() first
/* leaving: Ren's own save goes back in his hands first, then the screen you came from (the title, or his street) opens */
let from='hub',DL=null;
function exit(){if(!ASC.p3.on)return false;save();H().stop();document.body.classList.remove('p3');hud&&hud.classList.add('hide');over(0);white(0);if(cd)cd.className='';if(bv)bv.className='';LD().drop();ASC.p3.on=false;T=null;D().P=P0;P0=null;try{D().gearDirty()}catch(_){}
  if(from==='title')E().toTitle();else E().toHub();return true}
/* the way in: a button on the title screen and one on the hub. Everything Part 3 needs is fetched the first time it opens (about 7 MB), never before */
const FILES=()=>[ASC.WORLDP.u,'cast/w_vista.webp'].concat(Object.values(ASC.WORLDB).map(b=>b.u),Object.values(ASC.HERO).map(b=>b.u),['grass','meadow','dry','path','farm','rock','bed','yard','cell','cwall'].map(k=>'cast/w_g_'+k+'.webp'));
function open(w){if(ASC.p3.on||DL)return;from=w;const l=FILES();let n=0,bad=0;const q=l.slice(),el=document.createElement('div');el.id='p3Load';el.innerHTML='<b>Part 3</b><div><i></i></div><p>Getting it ready</p><button class="btn hide">Back</button>';document.body.appendChild(el);DL=el;const done=()=>{el.remove();DL=null},t0=Date.now();const back=el.querySelector('button');back.onclick=()=>{done();E().au.sfx('ui')};setTimeout(()=>back.classList.remove('hide'),2500);
  const one=async u=>{for(let i=0;i<3&&DL===el;i++){try{const r=await fetch(u);if(r.ok){await r.arrayBuffer();n++;el.querySelector('i').style.width=Math.round(100*n/l.length)+'%';return}}catch(_){}await new Promise(r=>setTimeout(r,700))}bad++;q.length=0};
  const run=async()=>{while(q.length&&DL===el)await one(q.shift())};
  Promise.all([run(),run(),run(),run()]).then(()=>{if(DL!==el)return;if(bad){el.querySelector('p').textContent='Part 3 needs the internet the first time you open it. After that it plays offline.';back.classList.remove('hide');E().au.sfx('deny');return}done();start()})}
function button(){const title=E()&&document.querySelector('#title .row'),has=(()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return !!(s&&(s.step>0||s.kills>0))}catch(_){return false}})();
  if(title&&!$('tP3')){const b=document.createElement('button');b.id='tP3';b.className='btn p3go';b.addEventListener('click',()=>{const a=E().au;a.init();a.on();a.sfx('select');open('title')});title.appendChild(b)}
  const m=document.querySelector('#hub .menu');if(m&&!$('mP3')){const b=document.createElement('button');b.id='mP3';b.className='btn p3go';b.addEventListener('click',()=>{E().au.sfx('select');open('hub')});m.appendChild(b)}
  for(const id of['tP3','mP3']){const b=$(id);if(b)b.innerHTML='<b>'+(has?'Continue Part 3':'Part 3')+'</b><small>Open world, still being built</small>'}}
(function(){const o=HK.hub;HK.hub=function(){if(ASC.p3.on)return;if(o)o();button()}})();

/* ---------- small helpers: things you walk up to, things that shine, waves of foes ---------- */
const HATCH={x:4500,y:8250},HUE=3300;
function act(x,y,n,f,o){const a=Object.assign({x,y,n,f,R:78},o);T.acts.push(a);return a}
function hitSpot(x,y,r,f){const s={x,y,r,f};T.hits.push(s);return s}
function glass(x,y,o){const q=Object.assign({x,y,small:46,hit(){}},o);T.glass.push(q);return q}
function light(q){q.on=1;q.t=0;E().fxT(q.x,q.y-10,'light_01',GOLD,40,240,.5,1,0);E().fxT(q.x,q.y-10,'star_08',HOT,160,30,.35,1,0);E().au.sfx('orb')}
const wave=(list,lv,x,y,r,o)=>{const out=[];if(brut()&&S.step>8)list=list.concat(list[0],list[list.length-1]);list.forEach((k,i)=>{const a=i/list.length*TAU+R()*.6;let X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*.7;const q={x:X,y:Y};LD().push(q,18);const e=foe(k,q.x,q.y,lv,o);if(e)out.push(e)});return out};
const dead=l=>l.every(e=>!(e.hp>0));
function coin(n,x,y){S.coin+=n;E().addNum(x,y-40,'+'+n+' coin','#ffd86a')}
function xp(n,x,y){n=Math.round(n);if(n<=0)return;S.xp+=n;let up=0;while(S.lv<20&&S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;up=1;if(S.lv%2===0)S.due++}
  if(up){const B=E().B,p=B.p,m0=p.max;p.max=maxhp();p.hp=Math.min(p.max,p.hp+(p.max-m0)+p.max*.35);E().fxT(p.x,p.y-26,'light_03',GOLD,80,300,.8,.9,0);E().fxT(p.x,p.y-26,'star_08',HOT,260,60,.5,1,0);E().ring(p.x,p.y,GOLD,150);E().au.sfx('rankup');E().banner('Level '+S.lv,'',1.6)}paint()}
function reward(x,y,o){E().au.sfx('unlock');E().fxT(x,y-14,'light_01',GOLD,60,260,.6,.9,0);if(o.coin)coin(o.coin,x,y);if(o.xp)xp(o.xp,x,y);if(o.fl){S.fl+=o.fl;S.pot=E().P.pot=Math.max(E().P.pot,S.fl);E().banner('A healing flask','It fills again at every hearth',2.6)}if(o.spell)learn(o.spell);if(o.card)S.due++;if(o.edge){S.edge++;E().banner('A whetstone','Your weapons bite deeper',2.4)}save();paint()}
const SPN={lance:['Sunlance','A beam. It bends at every light you leave'],blink:['Blink','Jump to any light you left'],day:['Daybreak','Throw a small sun behind them']};
function learn(k){if(S.spells.includes(k))return;S.spells.push(k);H().gain(100);E().banner(SPN[k][0],SPN[k][1],3);E().au.sfx('awaken');pulse(k);save()}
function pulse(k,on){const b=$(k==='atk'?'kAtk':'p3_'+k);if(!b)return;b.classList.toggle('p3p',on!==0)}
function finish(id){if(S.places[id])return;S.places[id]=1;if(T.L.yd[id])later(()=>{if(T){north(id);E().au.sfx('unlock')}},500);const n=Object.keys(S.places).length,p=T.L.places[id];xp(60+15*n,p.x,p.y);E().banner(p.n,'Done. '+n+' of 8',2.4);if(!S.spells.includes('day')&&S.spells.includes('blink')&&(S.lit.hearth||n>=2))later(()=>{if(T)learn('day')},2600);T.sign=null;safe(E().B.p.x,E().B.p.y);save()}
function safe(x,y){S.safe={x:Math.round(x),y:Math.round(y)}}

/* ---------- under the ground (steps 0 to 8) ---------- */
function bars(i,shut){const b=T.L.block[i];if(!b||b.off===!shut)return;b.off=!shut;b.t=T.t;E().au.sfx(shut?'slam':'unlock');E().B.shake=Math.max(E().B.shake,.2)}
function cellar(){const B=E().B,L=T.L,p=B.p;L.block=[{x0:9950,x1:10050,y0:3440,y1:3490},{x0:9950,x1:10050,y0:2850,y1:2900},{x0:9950,x1:10050,y0:2220,y1:2270}].map(b=>Object.assign(b,{off:false}));
  T.under=1;B.q.dark=.93;const at={0:[10000,3800],1:[10000,3800],2:[10000,3300],3:[10000,2740],4:[10000,2130]},s=Math.min(4,S.step>>1);S.step=s*2;p.x=at[s][0];p.y=at[s][1];for(let i=0;i<s-0&&i<3;i++)if(i<s)L.block[i].off=true;B.cam.x=p.x;B.cam.y=p.y;p.lastMove=-Math.PI/2;p.rdir=2;
  if(s<1)over(1,'They put the lamps out.');
  T.step=UNDER[s]()}
/* each room is one small script: {tick(dt)}, going on to the next by itself */
const UNDER=[
 ()=>{const p=E().B.p;const sw=act(10000,3640,'Take the blade',()=>{S.own=['sword'];S.wpn='sword';sw.used=1;S.step=1;H().paintBtn();E().au.sfx('unlock');E().fxT(10000,3630,'star_08',HOT,40,190,.4,1,0);pulse('atk');later(()=>{if(T)T.w=wave(['w_gnaw'],1,10000,3600,60,{delay:.2})},700)},{prop:'sword',auto:60,glint:1});
   return{tick(){if(T.w&&dead(T.w)){pulse('atk',0);T.w=null;bars(0,0);S.step=2;T.step=UNDER[1]()}}}},
 ()=>{let on=0,t=0,e=null;return{tick(dt){const p=E().B.p;if(!on&&p.x>9600&&p.y<3330){on=1;bars(0,1);e=foe('w_straw',10000,3040,1,{hp:.8});T.w=[e];E().banner('','Your blade goes through it like smoke',2.6);return}
   if(!on)return;t+=dt;if(!S.spells.length&&(t>7||e.cloN>=2||t>3&&p.hp<p.max*.55)){T.lock=1;const B=E().B;B.slowF=.15;B.slowT=1.1;B.flashS=.5;B.flashC='#fff4d0';B.shake=.6;S.spells=['lance'];S.step=3;H().gain(100);T.lock=0;p.hp=Math.max(p.hp,p.max*.7);p.inv=1.2;for(const n of['light_01','star_09','light_03'])E().fxT(p.x,p.y-26,n,n==='star_09'?HOT:GOLD,60,420,.8,1,0);E().ring(p.x,p.y,GOLD,260);E().au.sfx('awaken');E().banner('Sunlance','',2);pulse('lance');H().cast('lance');save()}
   if(S.spells.length&&H().K.glow<25)H().gain(dt*22);if(e&&!(e.hp>0)&&!T.w2){pulse('lance',0);T.w2=wave(['w_gnaw','w_gnaw'],1,10000,3080,120,{delay:.5})}
   if(T.w2&&dead(T.w2)){T.w2=null;bars(1,0);bars(0,0);S.step=4;save();T.step=UNDER[2]()}}}},
 ()=>{let w=null,n=0;const pickUp=(k,x,pr,foes)=>{const a=act(x,2600,k==='bow'?'Take the bow':'Take the hammer',()=>{a.used=1;S.own.push(k);H().swap(k);n++;pulse('atk');later(()=>{if(T){pulse('atk',0);w=(w||[]).concat(wave(foes,1,10000,2470,150,{delay:.5}))}},500);save()},{prop:pr,auto:58,glint:1,need:()=>!w||dead(w)});return a};
   if(!S.own.includes('hammer'))pickUp('hammer',9880,'hammer',['w_gnaw','w_gnaw']);else n++;if(!S.own.includes('bow'))pickUp('bow',10120,'bowp',['w_bat','w_bat','w_bat']);else n++;S.fin=0;
   return{tick(){if(n>=2&&(!w||dead(w))){bars(2,0);S.step=6;S.fin=1;save();T.step=UNDER[3]()}}}},
 ()=>{let k=S.pick0?1:0;const a=act(9905,1985,'Take the pickaxe',()=>{a.used=1;S.pick0=1;wl.used=0;E().au.sfx('unlock');E().banner('An old pickaxe','',1.6)},{prop:'pick',auto:58,glint:1});if(k)a.used=1;
   const wl=act(10000,1905,'Break the wall',()=>{},{pick:1,used:!k,n0:0,R:70,wall:1,hp:3,done(){out()}});return{tick(){}}}];
UNDER.push(UNDER[3]);
function out(){const B=E().B;T.lock=1;S.step=9;B.shake=1;E().au.sfx('explode');white(1);later(()=>{if(!T)return;T.acts=[];T.glass=[];T.hits=[];setup();land(HATCH);T.lock=0;white(0);E().banner('Lowmeadow','',3.4);save()},620)}
function land(at){const B=E().B,p=B.p;T.under=0;T.step=null;T.L.block=[];p.x=at.x;p.y=at.y;p.vx=p.vy=0;p.lastMove=-Math.PI/2;p.rdir=2;B.cam.x=p.x;B.cam.y=p.y-30;if(!S.safe)safe(HATCH.x,HATCH.y);LD().vista();packs();fxHue()}

/* ---------- the land: places, secrets, ore ---------- */
function setup(){T.snare=[];T.birds=[];const L=T.L;
  for(const id in L.yd){const Y=L.yd[id];Y.shut=0;Y.g.hide=1;if(!Y.w){Y.w=[];for(let i=-1;i<=1;i++)Y.w.push(L.wall(Y.gx+i*44,Y.gy,24,null))}Y.w.forEach(c=>c.off=1)}
  if(S.step<9)return;
  for(const id of['fold','farm','gate'])yard(id);hearth();mill();wheat();ring();crater();secrets()}
/* a finished place has a second way out, next to nothing you must walk back through */
function north(id){const Y=T.L.yd[id];if(!Y)return;const o=!!S.places[id];Y.nd.forEach(c=>c.off=o);Y.np.forEach(e=>e.hide=o)}
function shut(id,on){const Y=T.L.yd[id];if(!!Y.shut===!!on)return;Y.shut=on?1:0;Y.g.hide=!on;Y.w.forEach(c=>c.off=!on);E().au.sfx(on?'slam':'unlock');E().B.shake=Math.max(E().B.shake,on?.35:.12);E().fxT(Y.gx,Y.gy,'dirt_01','#b8a88a',60,220,.5,.7)}
function chest(x,y,o,n){const a=act(x,y,n||'Open',()=>{a.used=1;a.k='chesto';o()},{prop:'chest',k:'chest',glow:1});return a}
/* the first yard you walk into teaches the jump; the others each do a thing of their own */
function yard(id){const Y=T.L.yd[id],mx=(Y.x0+Y.x1)/2;const done=S.places[id];north(id);const c=act(mx,Y.y0+78,'Open',()=>{c.used=1;reward(c.x,c.y,id==='farm'?{coin:14,fl:1}:id==='fold'?{coin:16,card:1}:{coin:18,edge:1});finish(id);shut(id,0)},{prop:'chest',glow:1,used:done,lock:!done});
  if(done)return;let st=0,w=null,w2=null,q=null,t=0,box=null;const inside=()=>{const p=E().B.p;return p.x>Y.x0+20&&p.x<Y.x1-20&&p.y>Y.y0&&p.y<Y.y1-34};
  T.L._y=T.L._y||{};const lamp=id==='farm'?{x:mx,y:Y.y0+190}:null;if(lamp)act(lamp.x,lamp.y+4,'',()=>{},{prop:'lamp',still:1});
  T.places=T.places||[];T.places.push({id,tick(dt){const B=E().B,p=B.p,K=H().K;
    if(st===0){if(!inside()||T.dead)return;if(!S.spells.includes('blink')){st=1;shut(id,1);q=glass(Y.gx,Y.gy+118,{lamp:1,hit(q){light(q);K.marks.forEach(m=>{if(!m.keep)m.L=Math.min(m.L,m.t+1)});q.m=H().mark(q.x,q.y+6,{keep:1});later(()=>{if(T){S.spells.push('blink');H().gain(100);E().banner('Blink','',2);pulse('blink');E().au.sfx('awaken')}},450)}});H().gain(60);pulse('lance');return}
      st=5;shut(id,1);w2=id==='fold'?['w_gnaw','w_gnaw','w_gnaw','w_straw']:['w_straw','w_gnaw','w_gnaw'];box=Object.assign([Y.x0+26,Y.y0+34,Y.x1-26,Y.y1-26],{yd:id});if(id==='fold')w=wave(['w_straw','w_straw','w_gnaw'],2,mx,Y.y0+150,95,{set:{box}});else if(id==='gate')w=wave(['w_bat','w_bat','w_bat','w_bat'],2,mx,Y.y0+120,110,{set:{box}});
      else{t=0;const m=H().mark(lamp.x,lamp.y,{keep:1});T.lampM=m;E().banner('','Something wants the lamp. Keep it lit',2.8);w=[]}return}
    if(st===1){if(!q.on){if(K.glow<30)H().gain(dt*14);return}pulse('lance',0);if(K.glow<20&&S.spells.includes('blink'))H().gain(dt*14);if(!inside()&&p.y>Y.gy+20){pulse('blink',0);st=2;w=wave(['w_gnaw','w_gnaw','w_gnaw'],1,Y.gx,Y.gy+300,70,{delay:.1,set:{stun:1.1}});save()}else if(S.spells.includes('blink')&&p.y<Y.gy)return;return}
    if(st===2){if(dead(w)&&!w2){w2=1;w=wave(['w_bat','w_bat','w_gnaw'],brut()?4:2,Y.gx,Y.gy+330,120,{delay:.6});return}if(dead(w)){st=3;q.m.off=1;q.off=1;shut(id,0);c.lock=0;E().addNum(p.x,p.y-90,'It opens',GOLD)}return}
    if(st===5){if(id==='farm'){t+=dt;const m=T.lampM;if(T.nx==null||(T.nx-=dt)<=0){T.nx=3.1;if(t<26&&awake().length<5)w=w.concat(wave([R()<.65?'w_roach':'w_gnaw'],brut()?4:2,lamp.x,lamp.y,215,{set:{lamp:1,box}}))}
        for(const e of w)if(e.hp>0&&e.d.lk==='snuf'){const d=hyp(e.x-lamp.x,e.y-lamp.y);if(e.stun<=0&&d>30){const a=Math.atan2(lamp.y-e.y,lamp.x-e.x);e.vx=Math.cos(a)*84;e.vy=Math.sin(a)*84}if(d<52){T.lampH=(T.lampH==null?1:T.lampH)-dt*.085}}
        T.lampV=clamp(T.lampH==null?1:T.lampH,0,1);if(T.lampV<=0){E().banner('','The lamp goes out',2);m.off=1;T.lampH=null;w.forEach(e=>{e.hp=0});st=0;shut(id,0);p.y=Y.y1+40;T.nx=null;return}if(t<26||!dead(w))return;m.off=1;T.lampV=null}else if(!dead(w))return;else if(w2){w=wave(w2,brut()?5:3,mx,Y.y0+170,120,{delay:.7,set:{box}});w2=null;E().au.sfx('bossRoar');return}
      st=6;c.lock=0;shut(id,0);E().addNum(c.x,c.y-50,'It opens',GOLD)}},reset(){if(st===5||st===1||st===2){if(q)q.off=1;if(q&&q.m)q.m.off=1;if(T.lampM)T.lampM.off=1;T.lampV=null;T.lampH=null;T.nx=null;if(st===2){c.lock=0;st=6}else st=0;shut(id,0)}}})}

/* the hearth and what sleeps on it */
function hearth(){const L=T.L,h=L.places.hearth;const a=act(h.x,h.y+44,'Light it',()=>{if(S.lit.hearth)return hearthMenu();lightUp()},{R:120,lock:!S.beasts.brute&&!S.lit.hearth});T.hearthA=a;if(S.lit.hearth)a.n='Rest';
  if(S.beasts.brute)return;let sl={x:h.x,y:h.y-20,sleeping:'hillbrute',k:1};T.sleeper=sl;
  T.places.push({id:'hearth',tick(){const p=E().B.p;if(T.beast&&T.beast.bk==='brute'){const b=T.beast;if(!(b.hp>0)){T.beast=null;S.beasts.brute=1;a.lock=0;xp(BEAST.brute.xp);S.trophy=1;save();return}if(hyp(p.x-h.x,p.y-h.y)>1350)calm();return}
    if(!S.beasts.brute&&!T.dead&&sl.k&&hyp(p.x-h.x,(p.y-h.y)*1.1)<250){sl.k=0;T.sleeper=null;beast('brute',h.x,h.y+30);safeIf()}},reset(){if(!S.beasts.brute){sl.k=1;T.sleeper=sl}}})}
function safeIf(){const p=E().B.p,h=T.L.places.hearth;safe(clamp(p.x,h.x-200,h.x+200),h.y+430)}
function calm(){const B=E().B,b=T.beast;if(!b)return;b.hp=0;B.en=B.en.filter(e=>e!==b);B.boss=null;B.tele=[];B.eb=[];$('boss').classList.add('hide');T.beast=null;for(const q of T.places)if(q.reset)q.reset();try{E().au.music(null)}catch(_){}}
function lightUp(){const h=T.L.places.hearth,B=E().B;T.lock=1;S.lit.hearth=1;T.hearthA.lock=1;safe(h.x,h.y+150);const w={x:h.x,y:h.y,r:0,to:HUE};T.L.hue=T.L.hue.filter(q=>q.x!==h.x);T.L.hue.push(w);T.wave={w,t:0};B.shake=.5;E().au.sfx('awaken');E().fxT(h.x,h.y-20,'light_01',GOLD,120,900,1.6,1,0);E().fxT(h.x,h.y-20,'star_09',HOT,700,100,.9,1,0);for(let i=0;i<3;i++)later(()=>{if(T)E().ring(h.x,h.y,GOLD,500+i*260)},i*380);try{E().au.music('hub')}catch(_){}
  B.en.forEach(e=>{if(!e.boss)e.hp=0});xp(90);save();later(()=>{if(T)bigView(()=>{T.lock=0;T.hearthA.lock=0;T.hearthA.n='Rest';finish('hearth')})},6200)}
/* the mill: three lamps that must all burn at once, then the sails turn */
function mill(){const P=T.L.places.mill;T.sails=S.places.mill?1:0;const pos=[[7130,5660],[7430,5800],[7740,5640]];const g=pos.map(([x,y])=>{act(x,y+4,'',()=>{},{prop:'lamp',still:1});return S.places.mill?null:glass(x,y-18,{hit(q){light(q);q.until=T.t+9}})});if(S.places.mill)return;
  let w=null,m2=0;const c=act(7420,5500,'Open',()=>{c.used=1;reward(c.x,c.y,{coin:22,card:1});finish('mill');later(()=>{if(T)bigView()},1800)},{prop:'chest',glow:1,lock:1});
  T.places.push({id:'mill',tick(dt){const p=E().B.p;if(!w&&hyp(p.x-P.x,p.y-P.y)<330)w=wave(['w_gnaw','w_gnaw','w_straw','w_bat','w_bat'],brut()?6:3,P.x,P.y+80,170);if(w&&!m2&&dead(w)){m2=1;w=wave(['w_roach','w_roach','w_straw','w_straw'],brut()?7:4,P.x,P.y+80,190,{delay:.8})}
    for(const q of g)if(q.on&&q.until&&T.t>q.until&&!T.sails){q.on=0;E().fxT(q.x,q.y,'smoke_07','#8a8f9c',30,90,.6,.6)}if(!T.sails&&g.every(q=>q.on)){T.sails=1;T.sv=0;g.forEach(q=>q.until=0);c.lock=0;E().B.shake=.5;E().au.sfx('unlock');E().banner('','The sails move',2.2)}},reset(){w=null;m2=0}});T.millG=g}
/* the wheat: paths, and strawmen that only move when you are not looking */
function wheat(){const P=T.L.places.wheat,spots=[[1480,5330],[1830,5340],[1960,5180],[1700,5050]];if(S.places.wheat)return;const men=spots.map(([x,y])=>({x,y,on:1}));T.men=men;let w=[];
  const c=act(1400,4985,'Open',()=>{c.used=1;reward(c.x,c.y,{coin:24,fl:1});T.men=[];finish('wheat')},{prop:'chest',glow:1});
  T.places.push({id:'wheat',tick(dt){const p=E().B.p;for(const m of men){if(!m.on)continue;const dx=m.x-p.x,dy=m.y-p.y,d=hyp(dx,dy);if(d>520)continue;const see=Math.cos(Math.atan2(dy,dx)-p.lastMove)>-.1;m.a=Math.atan2(-dy,-dx);if(!see&&d>50){const s=66*dt;m.x-=dx/d*s;m.y-=dy/d*s;m.mv=T.t}if(d<62){m.on=0;const e=foe('w_straw',m.x,m.y,brut()?6:3,{delay:0});if(e){w.push(e);E().au.sfx('bossRoar')}}}},reset(){men.forEach((m,i)=>{m.on=1;m.x=spots[i][0];m.y=spots[i][1]})}})}
/* the three stones: one beam has to touch them all */
function ring(){const st=T.L.grid&&[[2170,2260],[2590,2230],[2390,2050]];if(S.places.ring){return}const g=st.map(([x,y])=>glass(x,y-24,{hit(q,pts){}}));T.stones=g;const c=act(2470,2050,'Open',()=>{c.used=1;reward(c.x,c.y,{coin:26,card:1});finish('ring')},{prop:'chest',glow:1,lock:1});g[0].x=2060;g[0].y=2300;g[1].x=2720;g[1].y=2290;g[2].x=2392;g[2].y=2400;
  T.places.push({id:'ring',tick(){},beam(pts){if(g[0].on)return;const n=g.filter(q=>pts.some(p=>p.m===q));for(const q of n)E().fxT(q.x,q.y,'star_08',HOT,60,120,.2,.9,0);T.stoneN=n.length;T.stoneT=T.t;if(n.length===3){g.forEach(light);c.lock=0;E().B.shake=.5;E().au.sfx('unlock');E().banner('','The stones answer',2.2)}}})}
/* the split hill: ore in the open, and a tree that is not one */
const ORE={cu:['Copper','#e08a4a'],sn:['Tin','#cfd8e0'],co:['Coal','#5a5e68']},ONODE=[['cu',7150,1960],['cu',7230,1900],['cu',7390,1890],['cu',7470,1990],['cu',7180,2110],['sn',7300,1950],['sn',7430,2100],['sn',7120,2040],['co',7350,2030],['co',7260,2050],['co',7480,2080]];
function crater(){ONODE.forEach(([k,x,y],i)=>{if(S.ores[i])return;const a=act(x,y,ORE[k][0],()=>{},{pick:1,hp:3,ore:k,prop:'stone'+i%7,R:66,done(){a.used=1;S.ores[i]=1;const n=2+(R()*2|0);S.ore[k]+=n;E().addNum(x,y-40,'+'+n+' '+ORE[k][0],ORE[k][1]);xp(4);if(!S.beasts.bearer&&T.tree&&Object.keys(S.ores).length>=4)T.tree.up=1;save();paint()}})});
  if(S.beasts.bearer){return}const t={x:7560,y:1900,sleeping:'treebearer',k:1,up:0};T.tree=t;const h=T.L.places.crater;
  T.places.push({id:'crater',tick(){const p=E().B.p;if(T.beast&&T.beast.bk==='bearer'){const b=T.beast;if(!(b.hp>0)){T.beast=null;S.beasts.bearer=1;T.tree=null;xp(BEAST.bearer.xp);coin(40,p.x,p.y);S.due++;S.edge++;finish('crater');return}if(hyp(p.x-h.x,p.y-h.y)>1400)calm();return}
    if(t.k&&!T.dead&&!T.beast&&(t.up||hyp(p.x-t.x,p.y-t.y)<92)){t.k=0;T.tree=null;beast('bearer',t.x,t.y+20);safe(h.x-60,h.y+470)}},reset(){if(!S.beasts.bearer){t.k=1;t.up=0;T.tree=t}}})}
function chop(a){const B=E().B,p=B.p,K=H().K;if(K.sw>0)return;const an=Math.atan2(a.y-8-p.y,a.x-p.x);K.sw=.62;K.an={n:'swing',t:0,d:.58,a:an};K.pk={t:0,a:an};K.later.push({t:.32,f(){a.hp--;a.hitT=T.t;B.shake=Math.max(B.shake,.3);B.hitstop=.07;E().au.sfx('slam');E().fxT(a.x,a.y-16,'spark_05','#ffe2a0',30,120,.2,1);E().puff(a.x,a.y-14,a.ore?ORE[a.ore][1]:'#b8a890',10);if(a.hp<=0){a.used=1;E().au.sfx('explode');a.done&&a.done()}}})}

/* ---------- small secrets: nothing on the screen says they are there ---------- */
function secrets(){const get=(k,x,y,o)=>{if(S.sec[k])return;S.sec[k]=1;reward(x,y,Object.assign({coin:12,xp:28},o));const n=Object.keys(S.sec).length;later(()=>{if(T)E().banner('A secret',n+' of 6 here',2.2)},900);save()};
  if(!S.sec.birds){T.birds.push({x:3420,y:7980});const a=act(3420,7990,'Dig',()=>{a.used=1;T.birds=[];get('birds',3420,7980,{})},{quiet:1,R:60})}
  if(!S.sec.prints){const c=act(5985,5880,'Open',()=>{c.used=1;get('prints',5985,5880,{card:1})},{prop:'chest',glow:1,used:1});T.prints=1;T.snare.push((x,y)=>{if(c.used&&!S.sec.prints&&hyp(x-5985,y-5880)<130){c.used=0;T.prints=0;E().fxT(5985,5870,'star_08',HOT,40,200,.5,1,0);E().au.sfx('tele')}})}
  if(!S.sec.lamp){act(3330,5760,'',()=>{},{prop:'lamp',still:1});let t=0;T.places.push({id:'_l',tick(dt){if(S.sec.lamp)return;const p=E().B.p;if(hyp(p.x-3330,p.y-5760)<95&&!H().K.marks.length&&hyp(p.vx,p.vy)<12){t+=dt;if(t>2.6){H().mark(3330,5756,{keep:1});get('lamp',3330,5760,{edge:1})}}else t=0}})}
  if(!S.sec.gate){T.L.add&&!T.L.oddGate&&(T.L.oddGate=T.L.add('gate',6950,8030,0,{}));let side=0;T.places.push({id:'_g',tick(){if(S.sec.gate)return;const p=E().B.p;if(Math.abs(p.x-6950)<62){const s=p.y<8026?-1:1;if(side===-1&&s===1&&Math.abs(p.y-8026)<40)get('gate',6950,8060,{coin:30});side=s}else side=0}})}
  if(!S.sec.stump){T.L.oddStump||(T.L.oddStump=T.L.add('stump0',5620,8290,26,{}));hitSpot(5620,8280,30,s=>{if(S.wpn!=='hammer'&&!H().K.pk){E().addNum(5620,8250,'Hollow','#cbb890');return}s.off=1;E().fxT(5620,8270,'dirt_01','#b89a6a',50,200,.5,.9);get('stump',5620,8280,{})})}
  if(!S.sec.scare){const sc={x:3260,y:6330,dx:3010,dy:6010};T.scare=sc;const a=act(sc.dx,sc.dy,'Dig',()=>{a.used=1;get('scare',sc.dx,sc.dy,{card:1})},{quiet:1,R:54})}}

/* ---------- packs that live out there ---------- */
const MIX=[[['w_gnaw','w_gnaw','w_gnaw'],['w_gnaw','w_gnaw','w_bat','w_bat'],['w_bat','w_bat','w_bat']],[['w_straw','w_gnaw','w_gnaw'],['w_roach','w_roach','w_gnaw'],['w_bat','w_bat','w_bat','w_roach']],[['w_straw','w_straw','w_gnaw','w_gnaw'],['w_roach','w_roach','w_straw','w_bat'],['w_gnaw','w_gnaw','w_gnaw','w_gnaw','w_gnaw'],['w_straw','w_bat','w_bat','w_bat','w_roach']]];
function packs(){T.packs=[];const L=T.L;let s=77;const r=()=>{s=Math.imul(s,48271)%2147483647;return (s&0x7fffffff)/2147483647};for(let i=0,n=0;i<900&&n<46;i++){const x=300+r()*(LD().W-600),y=350+r()*(LD().H-650);if(hyp(x-HATCH.x,y-HATCH.y)<720||LD().riverD(x,y)<190||!LD().free(x,y,20)||T.packs.some(q=>hyp(q.x-x,q.y-y)<780))continue;let bad=0;for(const k in L.places)if(hyp(x-L.places[k].x,y-L.places[k].y)<L.places[k].r+260)bad=1;if(bad)continue;
    const d=hyp(x-HATCH.x,y-HATCH.y),lv=1+Math.floor(d/1050),b=MIX[lv<3?0:lv<5?1:2];T.packs.push({x,y,lv,l:b[(r()*b.length)|0],out:0,e:[],off:0});n++}}
function rouse(q){if(q.up)return;q.up=1;for(const e of q.e)e.sleep=0;E().au.sfx('enemyDie')}
function packTick(dt){const p=E().B.p,near=awake().length;for(const q of T.packs){const d=hyp(q.x-p.x,q.y-p.y);if(q.off){if((q.off-=dt)<=0)q.off=0;continue}
    if(!q.out){if(d<1150&&!T.beast){q.out=1;q.up=0;q.e=q.l.map((k,i)=>{const a=i/q.l.length*TAU,o={x:q.x+Math.cos(a)*52,y:q.y+Math.sin(a)*38};LD().push(o,16);return foe(k,o.x,o.y,q.lv,{delay:0,set:{sleep:1,home:[o.x,o.y],wa:R()*6}})}).filter(Boolean);q.e.forEach(e=>e.pack=q)}continue}
    if(dead(q.e)){q.off=300;q.out=0;continue}
    if(!q.up){const sense=T.hid?135:300;for(const e of q.e)if(hyp(e.x-p.x,e.y-p.y)<sense&&near<6){rouse(q);break}}
    const far=q.e.every(e=>hyp(e.x-p.x,e.y-p.y)>(q.up?1000:1500));if(far){q.e.forEach(e=>{e.hp=0;e.gone=1});E().B.en=E().B.en.filter(e=>e.pack!==q);q.out=0;q.up=0}}}
/* asleep: they wander a little and see nobody */
(function(){const o=HK.outFoe;HK.outFoe=function(e,dt){if(!E().B||!E().B.p3){if(o)o(e,dt);return}if(e.sleep){e.wa=(e.wa||0)+dt;const h=e.home,a=Math.sin(e.wa*.5+h[0])*3,m=Math.sin(e.wa*.9)>.35;e.vx=m?Math.cos(a)*26:0;e.vy=m?Math.sin(a)*20:0;if(hyp(e.x-h[0],e.y-h[1])>60){const b=Math.atan2(h[1]-e.y,h[0]-e.x);e.vx=Math.cos(b)*30;e.vy=Math.sin(b)*24}e.st='move';e.cd=Math.max(e.cd,.6);return}
  if(e.clo&&e.cloT!=null&&e.cloT!==e._c){e._c=e.cloT;e.cloN=(e.cloN||0)+1}if(!e.boss&&brut()){e.cd-=dt*BR.rush;if(e.st==='wind')e.t-=dt*BR.rush*.45}H().mind(e,dt)}})();

/* ---------- falling, and getting up ---------- */
function fall(){if(T.dead)return;T.dead=.001;S.falls++;const B=E().B;H().K.dead=0;H().K.beam=null;B.p.inv=9;E().au.sfx('defeat');B.slowF=.35;B.slowT=.8;later(()=>{if(T)over(1,'')},1100);later(()=>{if(!T)return;const b=T.beast;if(b)calm();for(const q of T.places||[])if(q.reset)q.reset();for(const q of T.packs)if(q.up){q.e.forEach(e=>{e.hp=0});q.out=0;q.up=0}B.en=[];B.live=[];B.eb=[];B.tele=[];B.haz=[];const p=B.p;p.hp=p.max;p.inv=1.5;E().P.pot=S.pot=Math.max(E().P.pot|0,S.fl);H().K.dead=null;H().K.marks=H().K.marks.filter(m=>m.keep&&!m.off);H().K.glow=60;T.dead=0;
    if(T.under){T.acts=[];T.w=T.w2=null;S.step=Math.min(S.step,8);const st=S.step;if(st===1||st===3){}cellar()}else{const s=S.safe||HATCH;p.x=s.x;p.y=s.y;B.cam.x=p.x;B.cam.y=p.y-30}over(0);save()},2300)}

/* a foe stays in the room or the shut yard it woke in, so a hard blow can never throw it where you can't follow */
function boxed(e){if(T.under&&!e.box){const r=LD().ROOMS.find(r=>r[2]-r[0]>150&&e.x>r[0]&&e.x<r[2]&&e.y>r[1]-30&&e.y<r[3]+30);if(r)e.box=[r[0]+16,r[1]+8,r[2]-16,r[3]-10]}const b=e.box;if(!b||b.yd&&!T.L.yd[b.yd].shut)return;e.x=clamp(e.x,b[0],b[2]);e.y=clamp(e.y,b[1],b[3])}

/* ---------- each frame ---------- */
function tick(dt){const B=E().B;if(!T||!B||B.out!==T)return;if(B.ended)return;const p=B.p,K=H().K;T.t+=dt;S.t+=dt;p.max=maxhp();
  if(T.dead){K.dead+=dt;p.vx=p.vy=0}if(T.lock){p.vx*=.6;p.vy*=.6}
  LD().push(p,14);for(const e of B.live){if(e.d&&e.d.ai==='flit'){e.fly=1}LD().push(e,e.boss?(e.r*.35):(e.r||16)*.6);boxed(e)}
  T.hid=false;if(!T.under){LD().near(T.L.grid,p.x-60,p.y-60,p.x+60,p.y+60,e=>{if(e.tall&&hyp(e.x-p.x,(e.y-p.y)*1.4)<58)T.hid=true})}
  if(T.under){if(T.step&&T.step.tick&&!T.dead)T.step.tick(dt)}else{for(const q of T.places||[])q.tick(dt);packTick(dt);seeTick(dt);hueTick(dt)}
  if(K&&K.beam&&K.beam.pts&&T.places)for(const q of T.places)if(q.beam)q.beam(K.beam.pts);if(K&&K.pk&&(K.pk.t+=dt)>.6)K.pk=null;
  if(T.fire){}T.act=null;let bd=1e9;if(!T.dead&&!T.lock)for(const a of T.acts){if(a.used||a.lock||a.still)continue;const d=hyp(a.x-p.x,(a.y-p.y)*1.2);if(d<a.R&&d<bd&&(!a.need||a.need())){bd=d;T.act=a}}
  if(T.act&&T.act.auto&&bd<T.act.auto){const a=T.act;T.act=null;a.f(a)}actUi();
  if(S.due>0&&!T.dead&&!T.lock&&!T.under&&!awake().length&&!T.beast&&!T.cardT)T.cardT=3;if(T.cardT&&(T.cardT-=dt)<=0){T.cardT=0;if(!awake().length&&!T.beast&&!T.lock)draw3();}
  H().tick(dt);if((T.pt=(T.pt||0)-dt)<=0){T.pt=.3;paint();if(S.t-(T.sv0||0)>20){T.sv0=S.t;save()}}
  if(T.beast&&T.beast.hp>0){const b=T.beast;if(H().lit(b)){b.hide=1;if(!b.lt){b.lt=1;b.stun=Math.max(b.stun||0,.9);E().addNum(b.x,b.y-b.r*2.4,'It hates the light',GOLD)}}else{b.hide=.35;b.lt=Math.max(0,(b.lt||0)-dt*.25)}}
  T.obj=''}
(function(){const o=HK.tick;HK.tick=function(a,b,c){if(E()&&E().B&&E().B.p3){try{tick(a)}catch(err){if((T.er=(T.er||0)+1)<6)console.warn('p3 tick',err)}return}if(o)o(a,b,c)}})();
(function(){const o=HK.kill;HK.kill=function(e){if(!E().B||!E().B.p3){if(o)o(e);return}S.kills++;if(e.px&&!e.gone){xp(e.px,e.x,e.y);if(R()<.4)coin(1+(R()*2|0),e.x,e.y)}}})();
(function(){const o=HK.pot;HK.pot=function(){if(ASC.p3.on){S.pot=E().P.pot|0;return}if(o)o()}})();
(function(){const o=HK.end;HK.end=function(a,b,c){if(E().B&&E().B.p3)return '';return o?o(a,b,c):''}})();
function seeTick(){const p=E().B.p;for(const id in T.L.places){const q=T.L.places[id];if(!S.seen[id]&&hyp(p.x-q.x,p.y-q.y)<q.r+110){S.seen[id]=1;if(id!=='hearth'||S.lit.hearth)E().banner(q.n,'',2.4);if(!awake().length)safe(p.x,p.y);save()}}
  /* one sign calls at a time: the nearest place not yet finished, from 1500 away */
  if((T.sgT=(T.sgT||0)-1/60)<=0){T.sgT=.5;let b=null,d0=1650;for(const id in T.L.places){if(S.places[id]||id==='hearth')continue;const q=T.L.places[id],d=hyp(q.x-p.x,q.y-p.y);if(d<d0){d0=d;b=id}}T.sign=b}}
function hueTick(dt){const w=T.wave;if(!w)return;w.t+=dt;const q=Math.min(1,w.t/6.4);w.w.r=Math.max(1,w.w.to*(q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2));E().B.zm=1-.3*Math.sin(Math.min(1,w.t/6.4)*Math.PI);if(q>=1){T.wave=null;E().B.zm=1}fxHue()}
function fxHue(){}

/* ---------- drawing ---------- */
const wrap=(k,f)=>{const o=HK[k];HK[k]=function(a,b,c){if(E()&&E().B&&E().B.p3)return T&&LD().ready()?f(a,b,c):undefined;return o?o(a,b,c):undefined}};
wrap('outGround',(g,k)=>{const B=E().B,vw=OA().W/k,vh=OA().H/k,x0=B.cam.x-vw/2-60,y0=B.cam.y-vh/2-60;g.fillStyle='#040507';g.fillRect(x0,y0,vw+120,vh+120);LD().ground(g,x0,y0,x0+vw+120,y0+vh+120);
  // evening and day: the light changes as you walk into the colour
  const p=B.p,inH=LD().inHue(p.x,p.y);T.day=(T.day==null?(inH?1:0):T.day+((inH?1:0)-T.day)*.03);B.q.dark=T.under?.93:.12-.1*T.day;
  // the river moves
  if(!T.under){const t=E().T,w=W();for(let i=0;i<26;i++){const u=((i/26+t*.004)%1)*9000,y=rv(u);if(Math.abs(u-B.cam.x)>vw/2+80||Math.abs(y-B.cam.y)>vh/2+80)continue;w.t(g,'light_01','#cfeaf2',u,y+Math.sin(i*7+t)*50,120,18,.05,.13)}
    if(T.prints){for(let i=0;i<9;i++){const x=5600+i*44,y=6290-i*47+(i%2)*16;w.t(g,'circle_05','#e8e2d0',x,y,15,9,.8,.34,null)}}
    for(const q of T.glass)if(q.lamp&&!q.off)LD().prop(g,'lamp',q.x,q.y+22,1.2,1,false)}
  else for(const b of T.L.block){const f=b.off?clamp((T.t-(b.t||-9))/.4,0,1):1-clamp((T.t-(b.t||-9))/.18,0,1);if(b.off&&f>=1)continue;const mx=(b.x0+b.x1)/2;g.save();g.beginPath();g.rect(b.x0-8,b.y0-90,b.x1-b.x0+16,b.y1-b.y0+92);g.clip();LD().prop(g,'gate',mx,b.y1-10-f*96,.74,1,false);g.restore()}});
const RV=[[-200,4350],[1200,4100],[2460,3740],[3900,3920],[5000,3950],[6200,3820],[7600,3420],[9200,3560]];function rv(x){for(let i=1;i<RV.length;i++)if(x<RV[i][0]){const a=RV[i-1],b=RV[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 3500}
const dirOf=a=>((4+Math.round(a/(Math.PI/4)))%8+8)%8;
const BI={};function bodyDraw(g,id,an,i,d,x,y,al,k){const D0=ASC.WORLDB[id];if(!D0)return;let o=BI[id];if(!o){o=BI[id]=new Image();o.src=D0.u}if(!o.complete||!o.naturalWidth)return;const F=D0.fr[an],f=F[i%F.length][d];k=(k||1)*D0.k;if(al!=null)g.globalAlpha=al;g.drawImage(o,f[0],f[1],f[2],f[3],x+f[4]*k,y+f[5]*k,f[2]*k,f[3]*k);g.globalAlpha=1}
wrap('outEnts',(ents,inView,g)=>{const B=E().B,k=OA().camK(),vw=OA().W/k,vh=OA().H/k,t=E().T;if(!T.under)LD().ents(ents,g,B.cam,vw,vh,B.p,t);
  for(const a of T.acts){if(a.used&&a.k!=='chesto'||!a.prop||Math.abs(a.x-B.cam.x)>vw||Math.abs(a.y-B.cam.y)>vh)continue;ents.push({x:a.x,y:a.y,p2d(){const j=a.hitT&&T.t-a.hitT<.15?(R()-.5)*7:0;if(a.prop==='bowp'){W().s(g,'wFlArrow',0,a.x,a.y-18,40,{rot:-.6,blend:null});if(H().sheet('bow')){}LD().prop(g,'crate',a.x,a.y+6,.8,1,false)}else{if(a.prop==='hammer')LD().prop(g,'crate',a.x,a.y+6,.8,1,false);LD().prop(g,a.prop,a.x+j,a.y+(a.prop==='hammer'?-14:0),1,a.lock?.8:1,a.under===undefined&&T.under?false:null)}
      if(a.ore)W().t(g,'star_06',ORE[a.ore][1],a.x+Math.sin(a.x)*9,a.y-14,20+8*Math.sin(t*3+a.x),20,t*.4,.9)}})}
  if(!T.under){const Mx=7420,My=5380;if(Math.abs(Mx-B.cam.x)<vw&&Math.abs(My-B.cam.y)<vh+300)ents.push({x:Mx,y:My+2,p2d(){if(T.sails)T.sv=Math.min(1,(T.sv==null?1:T.sv)+.004);T.sa=(T.sa||0)+(T.sails?(T.sv==null?1:T.sv)*.075:0);LD().prop(g,'sail'+(Math.floor(T.sa)%6),Mx,My,1,B.p.y<My-4&&B.p.y>My-330&&Math.abs(B.p.x-Mx)<150?.45:1,null)}});
    for(const s of[T.sleeper,T.tree])if(s&&s.k)ents.push({x:s.x,y:s.y,p2d(){bodyDraw(g,s.sleeping,'stance',Math.floor(t*1.1)%2,6,s.x,s.y,1)}});
    for(const m of T.men||[])if(m.on)ents.push({x:m.x,y:m.y,p2d(){bodyDraw(g,'strawman','stance',0,dirOf(m.a==null?1.57:m.a),m.x,m.y,1)}});
    if(T.scare){const s=T.scare,p=B.p;ents.push({x:s.x,y:s.y,p2d(){bodyDraw(g,'strawman','stance',0,dirOf(Math.atan2(s.dy-s.y,s.dx-s.x)),s.x,s.y,1)}})}}});
wrap('outLights',L=>{const t=E().T;H().lights(L);if(T.under&&T.step){}for(const a of T.acts)if(!a.used&&a.glint)L.push([a.x,a.y-16,110,.75,'#ffe2b0']);for(const q of T.glass)if(!q.off)L.push([q.x,q.y,q.on?240:60,q.on?1:.5,GOLD]);
  const h=T.L.places.hearth;if(S.lit.hearth)L.push([h.x,h.y-30,420*(1+.05*Math.sin(t*9)),1,'#ffb35a']);if(T.lampV!=null&&T.lampM)L.push([T.lampM.x,T.lampM.y,120+200*T.lampV,1,GOLD])});
wrap('outTop',g=>{const w=W(),t=E().T,B=E().B,p=B.p,K=H().K;
  for(const a of T.acts){if(a.used||a.lock)continue;if(a.glint)w.t(g,'star_08',HOT,a.x,a.y-30,40+22*Math.sin(t*4),40+22*Math.sin(t*4),t*.6,.85);else if(a.glow)w.t(g,'light_01',GOLD,a.x,a.y-14,90,60,0,.22+.1*Math.sin(t*3));else if(a.quiet&&hyp(a.x-p.x,a.y-p.y)<150)w.t(g,'star_06',HOT,a.x,a.y-4,16+6*Math.sin(t*5),16,t,.5)}
  for(const q of T.glass){if(q.off)continue;if(!q.on)w.t(g,'star_06',HOT,q.x,q.y,22+10*Math.sin(t*4+q.x),22+10*Math.sin(t*4+q.x),t*.5,.8);else{w.s(g,'wIcFlame1',w.at('wIcFlame1',t+q.x,1),q.x,q.y+2,22,{h:32});w.t(g,'light_01','#ffb34a',q.x,q.y,80,80,0,.5)}if(q.until&&T.t<q.until)w.arc(g,q.x,q.y,24,24,-1.57,-1.57+TAU*(q.until-T.t)/9,GOLD,.9)}
  const h=T.L.places.hearth;if(S.lit.hearth&&!T.under){for(const [dx,dy,z,o] of [[-34,-52,.8,.1],[32,-54,.85,.5],[-12,-60,1.15,.3],[14,-48,1,.8]])w.s(g,'wIcFlame1',w.at('wIcFlame1',t+o,1),h.x+dx,h.y+dy-44*z,70*z,{h:112*z});w.t(g,'light_01','#ffb34a',h.x,h.y-60,420,330,0,.4);w.t(g,'light_03',GOLD,h.x,h.y-260,130,520,0,.28+.06*Math.sin(t*2))}
  if(T.lampV!=null&&T.lampM){const m=T.lampM;w.arc(g,m.x,m.y-46,20,20,-1.57,-1.57+TAU*T.lampV,T.lampV<.35?'#ff7a5a':GOLD,1);w.s(g,'wIcFlame1',w.at('wIcFlame1',t,1),m.x,m.y-16,20,{h:30})}
  for(const b of T.birds)if(hyp(b.x-B.cam.x,b.y-B.cam.y)<900)for(let i=0;i<5;i++){const a=t*(.8+i*.07)+i*1.3,x=b.x+Math.cos(a)*(90+i*14),y=b.y-190+Math.sin(a)*(38+i*6);bodyDraw(g,'duskbat','run',Math.floor(t*9+i),dirOf(a+1.57),x,y,.95,.42)}
  // smoke over the farm, the dead hearth and the well-lit one: signs you can see from far
  for(const [x,y,c,a] of[[6350,6830,'#aab0bc',.32],S.lit.hearth?null:[h.x,h.y-70,'#3a3f50',.4]].filter(Boolean))if(Math.abs(x-B.cam.x)<900)for(let i=0;i<6;i++){const q=((t*.12+i/6)%1);w.t(g,'smoke_0'+(i%2?7:4),c,x+Math.sin(q*4+i)*22+q*60,y-30-q*360,70+190*q,70+190*q,i+q,a*(1-q),null)}
  if(K&&K.pk){const q=K.pk,u=clamp(q.t/.34,0,1),a=q.a+(-1.9+2.4*u*u)*(Math.cos(q.a)>=0?1:-1);g.save();g.translate(p.x+Math.cos(q.a)*12,p.y-34);g.rotate(a+Math.PI/2);LD().prop(g,'pick',0,22,.95,1,false);g.restore()}
  if(T.wave){const q=T.wave.w;w.ring(g,q.x,q.y,q.r,q.r,'#fff0c0',.8);for(let i=0;i<40;i++){const a=i/40*TAU+t*.1,x=q.x+Math.cos(a)*q.r,y=q.y+Math.sin(a)*q.r;if(Math.abs(x-B.cam.x)<900&&Math.abs(y-B.cam.y)<1200)w.t(g,'light_01',GOLD,x,y,170,170,0,.35)}}});
wrap('outScreen',(g,Wd,Hd)=>{const B=E().B,p=B.p,k=OA().camK(),t=E().T,w=W();
  if(T.hid&&!T.under){const gr=g.createRadialGradient(Wd/2,Hd/2,Math.min(Wd,Hd)*.36,Wd/2,Hd/2,Math.max(Wd,Hd)*.62);gr.addColorStop(0,'rgba(20,24,10,0)');gr.addColorStop(1,'rgba(20,24,10,.5)');g.fillStyle=gr;g.fillRect(0,0,Wd,Hd)}
  if(T.under||T.lock||T.dead||B.boss)return;const edge=(x,y,f)=>{const sx=(x-B.cam.x)*k+Wd/2,sy=(y-B.cam.y)*k+Hd/2;if(sx>30&&sx<Wd-30&&sy>90&&sy<Hd-60)return;const a=Math.atan2(sy-Hd/2,sx-Wd/2),c=Math.cos(a),s=Math.sin(a),m=Math.min((Wd/2-34)/Math.abs(c||1e-6),((s<0?Hd/2-118:Hd/2-250))/Math.abs(s||1e-6));f(Wd/2+c*m,Hd/2+s*m,a)};
  if(!S.lit.hearth&&S.spells.includes('blink')){const h=T.L.places.hearth;edge(h.x,h.y,(x,y,a)=>{w.t(g,'light_01',GOLD,x,y,54,54,0,.4+.12*Math.sin(t*2));w.t(g,'star_08',HOT,x,y,26,26,t*.4,.8)})}
  const id=S.mark||T.sign,q=id&&T.L.places[id];if(q&&!awake().length)edge(q.x,q.y,(x,y,a)=>{const s=q.sign,pu=1+.12*Math.sin(t*3);w.t(g,'light_01','#ffffff',x,y,60*pu,60*pu,0,.16);
    if(s==='smoke')for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;w.t(g,'smoke_07','#c8ccd6',x+Math.sin(u*5+i)*4,y+8-u*30,14+20*u,14+20*u,u,.8*(1-u),null)}
    else if(s==='birds')for(let i=0;i<3;i++)bodyDraw(g,'duskbat','run',Math.floor(t*9+i*2),dirOf(a),x+Math.cos(t*1.6+i*2.1)*14,y+20+Math.sin(t*1.6+i*2.1)*9,1,.3);
    else if(s==='spark')w.t(g,'star_08','#ffb36a',x,y,30*pu,30*pu,t*2,.95);else w.t(g,'star_08','#ffffff',x,y,34*pu,34*pu,.4,.6+.4*Math.sin(t*5))})});

/* ---------- what is on the screen besides the world (DOM) ---------- */
let hud=null;
const ic=n=>H().icon(n);
function hudOn(){if(!hud){hud=document.createElement('div');hud.id='p3Hud';hud.innerHTML='<div id="p3Top"><b id="p3Lv"></b><div class="p3x"><i id="p3Xp"></i></div><span id="p3Co"></span></div><button id="p3Map" aria-label="Map"></button><button id="p3Act" class="hide"></button>';document.body.appendChild(hud);$('p3Act').addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();doAct()});$('p3Map').style.setProperty('--ic',ic('treasure-map'));$('p3Map').addEventListener('click',()=>{if(T&&!T.under&&!T.lock&&!T.dead)bigView()});window.addEventListener('keydown',ev=>{if(T&&(ev.key==='e'||ev.key==='Enter')&&!ev.repeat)doAct()})}
  hud.classList.remove('hide');for(const k of['atk','lance','blink'])pulse(k,0);paint()}
function paint(){if(!hud||!S)return;$('p3Top').style.visibility=T&&T.beast?'hidden':'';const a=$('p3Lv'),h=S.lv+'|'+S.coin+'|'+(S.xp|0)+'|'+(T&&T.under);if(hud._h===h)return;hud._h=h;a.textContent=S.lv;$('p3Xp').style.width=Math.min(100,S.xp/need(S.lv)*100)+'%';$('p3Co').textContent=S.coin;$('p3Map').classList.toggle('hide',!!(T&&T.under))}
function actUi(){const b=$('p3Act'),a=T.act,on=a&&a.n&&!a.auto;const k=on?a.n:'';if(b._k===k)return;b._k=k;b.classList.toggle('hide',!on);b.textContent=k}
function doAct(){const a=T&&T.act;if(!a||T.dead||T.lock||E().B.paused)return false;if(a.pick)return api.pick();a.f(a);return true}
let ov=null;function over(on,txt){if(!ov){ov=document.createElement('div');ov.id='p3Over';ov.innerHTML='<p></p>';document.body.appendChild(ov)}ov.firstChild.textContent=txt||'';ov.className=on?'on':'';if(on&&txt){T.lock=1;later(()=>{if(T){T.lock=0;ov.className=''}},2600)}}
let wh=null;function white(on){if(!wh){wh=document.createElement('div');wh.id='p3White';document.body.appendChild(wh)}wh.className=on?'on':''}

/* the painted view: the whole quarter, with colour rolling over it */
let bv=null;
function bigView(done){const V=LD().vista(),L=T.L,B=E().B;T.lock=1;B.paused=true;if(!bv){bv=document.createElement('div');bv.id='p3View';bv.innerHTML='<canvas></canvas><div class="p3sky"></div><div class="p3cap"></div><button class="btn p">Go on</button>';document.body.appendChild(bv)}const c=bv.firstChild,x=c.getContext('2d'),N=900,Q=1.6;c.width=c.height=N*Q;x.scale(Q,Q);bv.className='on';let t0=performance.now(),rdy=0,grow=!!done;const cap=bv.querySelector('.p3cap');cap.textContent=grow?'':'Tap a place to follow it';
  const h=L.places.hearth,pts=[];const draw=()=>{if(bv.className!=='on')return;if(V.done&&!rdy){rdy=1;t0=performance.now()}const t=(performance.now()-t0)/1000;x.clearRect(0,0,N,N);if(!V.done){x.fillStyle='#10131a';x.fillRect(0,0,N,N);x.fillStyle='#c9a45e';x.fillRect(N*.3,N/2,N*.4*V.n,3)}else{x.drawImage(V.gr,0,0,N,N);const r=S.lit.hearth?HUE*V.s*(grow?clamp((t-.6)/3.4,0,1):1):0;if(r>1){x.save();x.beginPath();x.arc(h.x*V.s,h.y*V.s,r,0,TAU);x.clip();x.drawImage(V.cv,0,0,N,N);x.restore();x.strokeStyle='rgba(255,236,180,.7)';x.lineWidth=2;x.beginPath();x.arc(h.x*V.s,h.y*V.s,r,0,TAU);x.stroke()}
      const w=W();for(let i=0;i<16;i++)w.t(x,i%2?'smoke_07':'smoke_04','#07080d',((i*83+t*9)%(N+260))-130,-10+Math.sin(i*3+t*.2)*26,330,230,i+t*.03,.75,null);w.t(x,'light_01','#8a93c8',N*.62+Math.sin(t*.5)*90,34,150,40,0,.25+.2*Math.sin(t*1.7));
      pts.length=0;for(const id in L.places){const q=L.places[id],X=q.x*V.s,Y=q.y*V.s,d=S.places[id],sn=S.seen[id];if(!d&&!sn&&!grow&&hyp(q.x-B.p.x,q.y-B.p.y)>5200)continue;pts.push([id,X,Y]);w.t(x,'light_01',d?'#9adf8a':GOLD,X,Y,S.mark===id?90:46,S.mark===id?90:46,0,.55);w.t(x,'star_08',HOT,X,Y,S.mark===id?44:22,S.mark===id?44:22,t*.4,1);if(sn||d){x.font='600 19px "Barlow Condensed",sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.8)';x.strokeText(q.n,X,Y-16);x.fillStyle=d?'#bfe8b4':'#f3dca2';x.fillText(q.n,X,Y-16)}}
      const px=B.p.x*V.s,py=B.p.y*V.s;w.t(x,'light_01','#ffffff',px,py,50+10*Math.sin(t*4),50+10*Math.sin(t*4),0,.8);x.fillStyle='#fff';x.beginPath();x.arc(px,py,4,0,TAU);x.fill()}
    requestAnimationFrame(draw)};draw();
  c.onclick=ev=>{const r=c.getBoundingClientRect(),X=(ev.clientX-r.left)/r.width*N,Y=(ev.clientY-r.top)/r.height*N;let b=null,d0=60;for(const [id,a,q] of pts){const d=hyp(a-X,q-Y);if(d<d0){d0=d;b=id}}if(b){S.mark=S.mark===b?null:b;E().au.sfx('ui');cap.textContent=S.mark?'Following':'Tap a place to follow it';save()}};
  bv.querySelector('button').onclick=()=>{bv.className='';B.paused=false;T.lock=0;E().au.sfx('ui');if(done)done()}}

/* ---------- cards: three, keep one ---------- */
const CARDS={
  day_split:['Three small suns','Daybreak splits in three','sun',s=>s.spells.includes('day')],
  day_hang:['Long burn','Daybreak lands and keeps burning','burning-dot',s=>s.spells.includes('day')],
  lance_wide:['Wide beam','Sunlance is broad and ends in a burst','sunbeams',s=>s.spells.includes('lance')],
  lance_far:['Many turns','Sunlance bends two more times','focused-lightning',s=>s.spells.includes('lance')],
  blink_cut:['Clean pass','Blink cuts all you pass through','teleport',s=>s.spells.includes('blink')],
  blink_free:['First step','The first jump to each light is free','portal',s=>s.spells.includes('blink')],
  sword_free:['Fourth cut','Every fourth sword cut is quick and goes all round','sword-spin',s=>s.own.includes('sword')],
  hammer_quake:['Bright cracks','Every third hammer blow leaves a light','hammer-drop',s=>s.own.includes('hammer')],
  bow_twin:['Two strings','A full draw looses two arrows','arrow-cluster',s=>s.own.includes('bow')],
  stand_firm:['Stand in it','In your own light, harm is halved','embrassed-energy',()=>true],
  longmark:['Few and long','Lights last twice as long, but only two','sundial',()=>true],
  late_heal:['Close call','A last moment dodge heals you','heart-drop',()=>true]};
let cd=null;
function pool(){return Object.keys(CARDS).filter(k=>!S.cards.includes(k)&&CARDS[k][3](S)&&!(k==='day_split'&&S.cards.includes('day_hang'))&&!(k==='day_hang'&&S.cards.includes('day_split'))&&!(k==='lance_wide'&&S.cards.includes('lance_far'))&&!(k==='lance_far'&&S.cards.includes('lance_wide'))&&!(k==='blink_cut'&&S.cards.includes('blink_free'))&&!(k==='blink_free'&&S.cards.includes('blink_cut')))}
function draw3(){E().B.banner=null;$('banner').style.opacity=0;const B=E().B,l=pool();if(!l.length){S.due=0;return}for(let i=l.length-1;i>0;i--){const j=(R()*(i+1))|0;[l[i],l[j]]=[l[j],l[i]]}const a=l.slice(0,3);T.lock=1;B.paused=true;if(!cd){cd=document.createElement('div');cd.id='p3Cards';document.body.appendChild(cd)}
  cd.innerHTML='<h2>Keep one</h2><div class="p3cs">'+a.map((k,i)=>`<button data-k="${k}" style="animation-delay:${i*.09}s"><i style='--ic:${ic(CARDS[k][2])}'></i><b>${CARDS[k][0]}</b><span>${CARDS[k][1]}</span></button>`).join('')+'</div>';cd.className='on';E().au.sfx('orb');
  cd.querySelectorAll('button').forEach(b=>b.onclick=()=>take(b.dataset.k))}
function take(k){if(!cd||cd.className!=='on'||!CARDS[k])return;S.cards.push(k);S.due=Math.max(0,S.due-1);cd.className='';E().B.paused=false;T.lock=0;E().au.sfx('unlock');E().banner(CARDS[k][0],CARDS[k][1],2.4);save()}

/* ---------- at a lit hearth ---------- */
function heal(){const p=E().B.p;p.hp=p.max;S.pot=E().P.pot=S.fl;for(const q of T.packs)if(!q.out)q.off=0;safe(p.x,p.y);save()}
function hearthMenu(){heal();const e=E(),row=(id,n,d,c,ok)=>`<div class="p3r"><div><b>${n}</b><span>${d}</span></div><button class="btn${ok?' p':''}" data-f="${id}"${ok?'':' disabled'}>${c}</button></div>`,ed=4+S.edge*3;
  const html=`<p class="p3m">You are rested. Your flasks are full.</p><div class="p3o"><span>Copper <b>${S.ore.cu}</b></span><span>Tin <b>${S.ore.sn}</b></span><span>Coal <b>${S.ore.co}</b></span><span>Coin <b>${S.coin}</b></span></div>`+
   row('edge','Sharpen your weapons','All three hit 12% harder. Done '+S.edge+' times',ed+' coal',S.ore.co>=ed)+row('fl','A tin flask','One more healing flask. You have '+S.fl,'8 tin',S.ore.sn>=8&&S.fl<3)+row('pk',S.pick?'Copper pick':'Make a copper pick',S.pick?'Two swings break any stone here':'Breaks stone in two swings',S.pick?'Yours':'10 copper',!S.pick&&S.ore.cu>=10)+
   row('card','Trade a card','Give your last card back and draw again','20 coin',S.coin>=20&&S.cards.length>0&&pool().length>0)+
   `<div class="p3k">${S.cards.map(k=>`<span title="${CARDS[k][1]}"><i style='--ic:${ic(CARDS[k][2])}'></i>${CARDS[k][0]}</span>`).join('')}</div><button class="btn p" data-f="map" style="width:100%;margin-top:10px">Look out over the land</button>`;
  e.B.paused=true;e.sheet('The hearth',html,el=>{el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=b.dataset.f;if(f==='map'){e.closeSheet();e.B.paused=false;bigView();return}if(f==='edge'){S.ore.co-=ed;S.edge++}if(f==='fl'){S.ore.sn-=8;S.fl++;S.pot=E().P.pot=S.fl}if(f==='pk'){S.ore.cu-=10;S.pick=1}if(f==='card'){S.coin-=20;S.cards.pop();S.due++;e.closeSheet();e.B.paused=false;save();return}E().au.sfx('unlock');save();paint();hearthMenu()})});
  const t=setInterval(()=>{if(!T){clearInterval(t);return}if(!e.isOpen()){clearInterval(t);if(!T.lock)e.B.paused=false}},200)}

ASC.p3=Object.assign(api,{on:false,open,exit,button,
  /* Part 3 travels inside the save code and the backup file as one extra field */
  pack(sv){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)return Object.assign({},sv,{p3:s})}catch(_){}return sv},
  unpack(sv){if(sv&&sv.p3){try{if(sv.p3.v===1&&Array.isArray(sv.p3.own))localStorage.setItem(KEY,JSON.stringify(sv.p3))}catch(_){}delete sv.p3}return sv},start,leave,save,S:()=>S,T:()=>T,act:doAct,take,cards:()=>cd&&cd.className==='on'?[...cd.querySelectorAll('button')].map(b=>b.dataset.k):null,view:()=>bv&&bv.className==='on',closeView(){if(bv)bv.querySelector('button').onclick()},go(x,y){const B=E().B;B.p.x=x;B.p.y=y;B.cam.x=x;B.cam.y=y-30},CARDS,BEAST,FOES,finish,learn,xp,fresh,dbg:{land,packs,beast,foe,lightUp,out,setS(s){S=s}}});
(ASC.credits=ASC.credits||[]).push({t:'Lowmeadow',d:'All downloaded, only photographed and cut to size. The lead: Flare art by Clint Bellanger and the Flare team (CC BY-SA 3.0). Creatures: scarecrow by Lucian Pavel (CC BY 3.0), roach by Varkalandar (CC BY-SA 3.0), vampire bat by Danimal, squirrel and forest monster by Čestmír Dammer, giant by Ragnar Random (CC0). Buildings: windmill by Enetheru (CC BY-SA 3.0), ruins by Glitch Squirrel (CC BY 4.0), house by _Creature_, shack by AnyRPG, bridge by JamesWhite (CC0). Trees, rocks, plants and grounds: Poly Haven and ambientCG (CC0). Icons: game-icons.net by Lorc and Delapouite (CC BY 3.0).',s:'opengameart.org/content/scarecrow-character · /roach-game-ready-and-animated · /vampire-bat-animated · /undead-squirrel-animated · /forest-monster · /giant-mutant · /windmill-1 · /spring-ruins-lite · /psx-style-medieval-house · /medieval-shack · /stone-bridge-0 · flarerpg.org · polyhaven.com · ambientcg.com · game-icons.net'});
setTimeout(button,0);
})();
