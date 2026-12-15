
/* MEASURED — game engine: scenes (with choices, flags, checkpoints), missions, jobs, the pit, notebook, battles. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{};
const $=id=>document.getElementById(id);
const cv=$('cv'),g=cv.getContext('2d',{alpha:false});
let W=0,H=0,DPR=1,QMAX=Math.min(1.5,window.devicePixelRatio||1),Q=QMAX;
function resize(){DPR=Q;W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px'}
let _rzT=0;addEventListener('resize',()=>{clearTimeout(_rzT);_rzT=setTimeout(resize,150)});resize();

/* ---------- fallbacks so a missing module never breaks the game ---------- */
const FB={
 bg(n,g,W,H){g.fillStyle='#14161a';g.fillRect(0,0,W,H)},
 person(g,x,y,s,l,o){l=l||{};g.save();g.translate(x,y);g.scale(s*((o&&o.face)||1),s);g.fillStyle=l.top||'#4a4f58';g.fillRect(-9,-30,18,22);g.fillStyle=l.skin||'#e6bf9c';g.beginPath();g.arc(0,-40,12,0,7);g.fill();g.fillStyle=l.hair||'#222';g.fillRect(-12,-54,24,9);g.restore()},
 enemy(g,t,x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=(o&&o.col)||'#7a8';g.beginPath();g.arc(0,-16,16,0,7);g.fill();g.restore()},
 decor(){},
 ground(g,a,x,y,w,h){g.fillStyle='#24262b';g.fillRect(x,y,w,h)},
 rankBadge(){}
};
const art=new Proxy({},{get(_,k){const a=ASC.art;return(a&&typeof a[k]==='function')?a[k]:FB[k]}});
const au={init(){try{ASC.audio&&ASC.audio.init()}catch(e){}},sfx(n){try{SET.sfx&&ASC.audio&&ASC.audio.sfx(n)}catch(e){}},music(n){try{ASC.audio&&ASC.audio.music(n)}catch(e){}},on(){try{ASC.audio&&ASC.audio.setOn(SET.sfx,SET.mus)}catch(e){}}};
let warned=0;const tryDraw=f=>{try{f()}catch(e){if(warned++<3)console.warn('draw',e)}};

/* ---------- data (core + story parts) ---------- */
const CORE=ASC.core||{cast:{},growth:[]};
const PARTS=(ASC.parts||[]).slice().sort((a,b)=>String(a.id).localeCompare(String(b.id)));
const CAST=Object.assign({},CORE.cast);const BOSS={};const CHAP=[];const JOBS=[];const PITS=[];
for(const pt of PARTS){try{Object.assign(CAST,pt.cast||{});Object.assign(BOSS,pt.bosses||{});(pt.chapters||[]).forEach(c=>CHAP.push(c));(pt.jobs||[]).forEach(j=>{j._part=pt.id;JOBS.push(j)});(pt.pits||[]).forEach(p=>{p._part=pt.id;PITS.push(p)})}catch(e){console.warn('part',e)}}
const chNum=c=>parseInt(String(c&&c.id).replace(/\D/g,''),10)||0;
CHAP.sort((a,b)=>chNum(a)-chNum(b));
for(const x of (ASC.extra||[])){try{const c=CHAP.find(c=>c.id===x.ch);if(!c||!Array.isArray(c.steps))continue;const st=c.steps;
  const body=[{push:1}].concat(x.steps,[{pop:1}]);let i;
  if(x.after==='end'){i=st.length;while(i>0&&Array.isArray(st[i-1])&&st[i-1][0]==='log')i--}
  else if(x.after==='start'){i=0;while(i<st.length&&!Array.isArray(st[i])&&!st[i].battle&&!st[i].choice)i++}
  else{i=st.findIndex(s=>s&&s.battle&&s.battle.id===x.after);if(i<0)continue;i++}
  st.splice(i,0,...body)}catch(e){console.warn('extra',e)}}JOBS.sort((a,b)=>(a.req||0)-(b.req||0));PITS.sort((a,b)=>(a.req||0)-(b.req||0));
for(const k in BOSS){const b=BOSS[k];b.bid=k;if(!b.pats)b.pats=b.pat||['chase','fan']}
const GROWTH=CORE.growth&&CORE.growth.length?CORE.growth:['One mote.','Two motes.','Darts.','Homing.','Five, piercing.','Shards.','Lances.','Sigils.','Chains.'];
const MLOOK={hair:'#1f1d1c',hairStyle:'short',skin:'#e6bf9c',top:'#4a4f58',top2:'#8a6a48',pants:'#2b2e35',eye:'#6fb6d8',weapon:'none',weaponCol:'#bff3ff'};
if(ASC.PORTLOOK)for(const k in ASC.PORTLOOK){const c=CAST[k];if(c&&c.look)Object.assign(c.look,ASC.PORTLOOK[k])}
const lookOf=id=>id==='me'?Object.assign({},MLOOK,(CAST.me&&CAST.me.look)||{},{weapon:'none'}):((CAST[id]&&CAST[id].look)||{});
const SPECIAL={nar:'',think:'',log:'Notebook',crowd:'Crowd'};
const nameOf=id=>id==='me'?P.name:(id in SPECIAL)?SPECIAL[id]:fillN((CAST[id]&&CAST[id].name)||id);
const fillN=s=>{s=String(s).split('{N}').join(P?P.name:'Ren');return s.indexOf('{RK}')<0?s:s.split('{RK}').join(P&&P.rk?rkWord(P.rk).toUpperCase():'E-MINUS')};
const ACTS=['','Act I · Negligible','Act II · Below the Line','Act III · Rank Fraud','Act IV · Measured','Act V · Second Papers','Act VI · Walk-ins','Act VII · The Black Stone','Act VIII · Given','Act IX · Strangers','Act X · The First Shore','Act XI · The Deep','Act XII · Home Fires','Act XIII · The Siege','Act XIV · One Mote','Act XV · Undertow','Act XVI · Measured'];
const SPL=()=>(ASC.spells&&ASC.spells.list&&ASC.spells.list.length?ASC.spells.list:FBS.list);

const WEAP=[{n:'Work gloves',a:0,c:0},{n:'Wire-wrapped ring',a:4,c:150},{n:"Clerk's brass ring",a:9,c:420},{n:'Warden-issue focus band',a:15,c:950},{n:'Old Collegium focus',a:22,c:1900},{n:'Seamglass ring',a:31,c:3400},{n:'Ledger-steel band',a:42,c:5800}];
const ARM=[{n:'Canvas jacket',h:0,c:0},{n:'Oilskin coat',h:30,c:150},{n:'Padded culvert coat',h:70,c:420},{n:'Dock-guard leathers',h:130,c:950},{n:'Warden surplus mail',h:210,c:1900},{n:'Breakwater storm coat',h:320,c:3400},{n:'Pit harness',h:460,c:5800}];
const POT_COST=40,POT_MAX=5,NAS_COST=60,NAS_MAX=3;
const EN={
 slime:{hp:26,dmg:7,spd:70,r:16,xp:6,gold:1,ai:'hop',s:1,touch:1},
 bat:{hp:16,dmg:6,spd:150,r:12,xp:5,gold:1,ai:'flit',s:.9,touch:1},
 wolf:{hp:44,dmg:11,spd:115,r:17,xp:10,gold:2,ai:'lunge',s:1},
 goblin:{hp:52,dmg:12,spd:90,r:16,xp:12,gold:2,ai:'melee',s:1},
 archer:{hp:38,dmg:10,spd:85,r:15,xp:12,gold:2,ai:'archer',s:1},
 golem:{hp:150,dmg:20,spd:45,r:26,xp:26,gold:4,ai:'slammer',s:1.3},
 knight:{hp:95,dmg:15,spd:100,r:17,xp:20,gold:3,ai:'knight',s:1.1},
 mage:{hp:60,dmg:13,spd:70,r:15,xp:18,gold:3,ai:'mage',s:1},
 spider:{hp:40,dmg:9,spd:160,r:15,xp:12,gold:2,ai:'spider',s:1,touch:1},
 wraith:{hp:70,dmg:14,spd:120,r:16,xp:20,gold:3,ai:'wraith',s:1},
 ogre:{hp:220,dmg:26,spd:55,r:30,xp:34,gold:5,ai:'ogre',s:1.5},
 drake:{hp:130,dmg:18,spd:95,r:22,xp:30,gold:5,ai:'drake',s:1.3}
};
/* late-game enemy types (chapters 37-100); 'draw' is what shows until their own body is loaded */
Object.assign(EN,{
 goldguard:{hp:120,dmg:17,spd:92,r:18,xp:24,gold:4,ai:'flail',s:1.1,draw:'knight'},
 chainbound:{hp:170,dmg:20,spd:70,r:22,xp:28,gold:4,ai:'hook',s:1.2,draw:'ogre'},
 weigher:{hp:80,dmg:15,spd:70,r:16,xp:22,gold:4,ai:'weigh',s:1,draw:'mage'},
 lampless:{hp:90,dmg:15,spd:115,r:17,xp:22,gold:3,ai:'drain',s:1,draw:'wraith'},
 deepeel:{hp:60,dmg:12,spd:150,r:15,xp:16,gold:3,ai:'eel',s:1,draw:'wolf'},
 hollowling:{hp:70,dmg:13,spd:105,r:16,xp:18,gold:3,ai:'hollow',s:1,draw:'wraith'},
 siegemarine:{hp:110,dmg:16,spd:100,r:17,xp:22,gold:4,ai:'board',s:1.05,draw:'knight'},
 taker:{hp:200,dmg:22,spd:50,r:26,xp:32,gold:5,ai:'beam',s:1.3,draw:'golem'}
});
const AREA_DECOR={sewer:['puddle','crate','bones','lamp','pipe'],forest:['tree','grass','mushroom','rock'],court:['pillar','banner','grass','crate'],city:['lamp','crate','crack','barrel'],arena:['banner','torch','pillar'],mine:['rock','lamp','crate','puddle'],rift:['crack','rock','bones'],void:['crack','rock'],swamp:['lily','tree','mushroom','puddle'],tower:['pillar','chimney'],hall:['pillar','banner','torch'],
 docks:['barrel','rope','crate','lamp'],pit:['torch','cage','barrel'],office:['desk','ledger','pillar'],archive:['ledger','desk','pillar'],wall:['sandbag','torch','crack'],seam:['crack','rock','puddle'],market:['stall','crate','barrel','lamp'],basin:['puddle','crack','rock','barrel'],rooftop:['chimney','pipe','crate'],room:['crate','barrel'],clinic:['cot','crate']};
  Object.assign(AREA_DECOR,{ironship:['chains','barrel','rope','cagelamp'],calder:['weight','lamp','banner','pillar'],ironrow:['chains','crate','torch','barrel'],weighhouse:['pillar','weight','banner'],scaletower:['weight','pillar','cagelamp'],shaft:['cagelamp','rock','crack'],deep:['glass','puddle','glass'],siegewall:['sandbag','torch','crack','chains'],blackship:['chains','cage','cagelamp','rope'],hollow:['ash','crack','rock','ash'],epilogue:['lamp','sandbag','cagelamp']});
const AW=1000,AH=1300;

/* ---------- save / settings ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SKEY='msr.save';
const SET=Object.assign({sfx:true,mus:true,fast:false,light:true,smooth:false,ch:1},store.get('msr.set',{}));
/* full detail, always: no low-detail mode and no way to turn the lighting off (old saved settings are ignored) */
SET.smooth=false;SET.light=true;let LOWFX=0;const qTop=()=>QMAX,lowFx=()=>0;
let P=null;
/* world hooks: js/world.js (crew, chapter stars, rematches, journal, town, feats, Ren's lines, street events) */
const HK=ASC.hk=ASC.hk||{};function hk(n,a,b,c){const f=HK[n];if(typeof f==='function')try{return f(a,b,c)}catch(e){console.warn('hk',n,e)}}
function fresh(name){return{v:2,name,lv:1,xp:0,tier:0,ch:0,cp:null,gold:0,sp:0,sk:{},w:0,a:0,pot:2,nas:1,nasGift:1,flags:{},knows:[],gd:{},gained:{},logs:[],pw:{},titles:[],jd:{},seenTut:0,inv:[],eq:{},mat:{},box:{},stall:null}}
/* tidy a save: bad numbers, negative counts, broken or doubled items (a doubled item id is how dupes happen) */
function cleanSave(p){const n=(v,lo,hi)=>{v=+v;if(!isFinite(v))v=lo;return Math.min(hi,Math.max(lo,v))};
  p.gold=Math.floor(n(p.gold,0,1e9));p.xp=n(p.xp,0,1e12);p.lv=Math.floor(n(p.lv,1,MAXLV));p.tier=Math.floor(n(p.tier,0,99));p.ch=Math.floor(n(p.ch,0,9999));p.dust=Math.floor(n(p.dust,0,1e9));p.sp=Math.floor(n(p.sp,0,999));p.pot=Math.floor(n(p.pot,0,POT_MAX));p.nas=Math.floor(n(p.nas,0,NAS_MAX));
  for(const o of ['box','cm','mat']){const m=p[o];if(!m||typeof m!=='object'||Array.isArray(m)){p[o]={};continue}for(const k in m)m[k]=Math.floor(n(m[k],0,1e6))}
  const seen=new Set();p.inv=(Array.isArray(p.inv)?p.inv:[]).filter(x=>{if(!x||typeof x!=='object'||typeof x.u!=='string'||seen.has(x.u)||!Array.isArray(x.af))return false;seen.add(x.u);x.r=Math.floor(n(x.r,0,5));x.lv=Math.floor(n(x.lv,1,999));x.t=Math.floor(n(x.t,0,10));return true});
  if(!p.eq||typeof p.eq!=='object')p.eq={};for(const k in p.eq)if(!seen.has(p.eq[k]))delete p.eq[k];return p}
function load(){gearDirty();const s=store.get(SKEY,null);if(!s||typeof s!=='object'||!s.name)return null;const p=cleanSave(Object.assign(fresh(s.name),s));if(p.eq&&p.eq.charm){if(!p.eq.amulet)p.eq.amulet=p.eq.charm;delete p.eq.charm}(p.inv||[]).forEach(x=>{if(x.s==='charm')x.s='amulet'});p.box=p.box||{};if(!s.nasGift){p.nasGift=1;p.nas=(s.nas||0)+2}if(ASC.loot&&ASC.loot.migrate)ASC.loot.migrate(p);return p}
function save(){if(TR)return;if(P){P.at=Date.now();store.set(SKEY,P);pushCloud()}}
/* cloud save: the phone's own storage can be wiped (app updates, iOS clean-ups), so each save is also kept
   in the player's private slot on the artifact's server. On start, whichever copy is newer wins. */
let cloud=null,cloudT=0,cloudPend=false,cloudState='off';
function pushCloud(){if(!cloud)return;const now=Date.now();
  if(now-cloudT<5000){if(!cloudPend){cloudPend=true;setTimeout(()=>{cloudPend=false;pushCloud()},5000)}return}
  cloudT=now;const sv=store.get(SKEY,null);if(!sv)return;
  cloud.set({save:JSON.stringify(sv),at:sv.at||now}).then(()=>{cloudState='ok'}).catch(e=>{cloudState='error';console.warn('cloud save',e)})}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&P){cloudT=0;save()}});
window.addEventListener('pagehide',()=>{if(P){cloudT=0;save()}});
(async()=>{try{
  if(!window.claude||typeof window.claude.use!=='function')return;
  const db=await window.claude.use('db'),user=await window.claude.use('user');if(!db||!user)return;
  const id=await user.id();if(!id)return;
  const doc=db.doc('data/users/'+id+'/'+SKEY.replace(/\W/g,'_'));
  const snap=await doc.get();cloud=doc;cloudState='ok';
  const loc=store.get(SKEY,null);let remote=null;
  if(snap.exists){try{remote=JSON.parse(snap.data().save)}catch(e){}}
  if(remote&&remote.name&&(!loc||(remote.at||0)>(loc.at||0))){
    store.set(SKEY,remote);
    if(mode==='title')toTitle();else if(!P||(P.at||0)<(remote.at||0))toast('A newer save was found. Open the title screen to load it.');
  }else if(loc&&!(snap.metadata&&snap.metadata.fromCache&&!snap.exists))pushCloud();
}catch(e){cloudState='error';console.warn('cloud',e)}})();
/* level cap 100 (was 50). Past 50 each level costs a little more, so level 100 lands near the end of the story. */
const need=lv=>{const b=40+lv*30+lv*lv*4;return lv<50?b:Math.round(b*(1+(lv-50)*.015))};
const MAXLV=100;
/* story chapters past 36 need a higher level, rising to 100 near chapter 98 */
const chReq=c=>{const i=CHAP.indexOf(c),r=(c&&c.req)||1;return i>=36?Math.max(r,Math.min(MAXLV,50+Math.round((i-35)*.8))):r};
let GBc=null,GBp=null;const NOG={atk:0,hp:0,crit:0,cdr:0,gold:0,xp:0,regen:0,boss:0};
const GB=()=>{if(GBc&&GBp===P)return GBc;GBp=P;GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);rnApply(GBc);return GBc};
function gearDirty(){GBc=null}
const maxHp=()=>Math.round((80+P.lv*12+P.tier*20+ARM[P.a].h+GB().hp)*(1+GB().mhp/100)*rnMul());
const atk=()=>Math.round((8+P.lv*1.6+P.tier*2+WEAP[P.w].a+GB().atk)*(P.flags&&P.flags.drills?1.05:1)*rnMul());
const skLv=id=>P.sk[id]||1;
function gainXP(n){const ups=[];P.xp+=Math.round(n);while(P.lv<MAXLV&&P.xp>=need(P.lv)){P.xp-=need(P.lv);P.lv++;P.sp++;ups.push(P.lv)}if(ups.length)hk('lvup',ups);if(P.lv>=MAXLV){let r=0;while(P.xp>=rnNeed()){P.xp-=rnNeed();P.rn=(P.rn||0)+1;r++;gearDirty()}if(r){au.sfx('rankup');setTimeout(()=>toast(fmt(DT.rnUp,{n:P.rn})),ups.length?1600:200)}}return ups}
const flag=c=>{c=String(c||'');if(c.includes('&'))return c.split('&').every(flag);const m=c.match(/^(\w+)(>=|<)(\d+)$/);if(m){const v=+(P.flags&&P.flags[m[1]])||0;return m[2]==='>='?v>=+m[3]:v<+m[3]}const neg=c[0]==='!';const k=neg?c.slice(1):c;const v=k.slice(0,4)==='kit_'?P.kit===k.slice(4):!!(P.flags&&P.flags[k]);return neg?!v:v};
const addFlags=a=>{if(!a)return;P.flags=P.flags||{};for(const k in a)P.flags[k]=(+P.flags[k]||0)+a[k]};

/* ---------- utils ---------- */
const rnd=(a=0,b=1)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angTo=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function segDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1;let t=((px-x1)*dx+(py-y1)*dy)/l;t=clamp(t,0,1);return Math.hypot(px-(x1+t*dx),py-(y1+t*dy))}
function seeded(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

/* ---------- UI helpers ---------- */
const show=(id,on)=>$(id).classList.toggle('hide',!on);
let toastT=0;
/* pop-ups sit low only where nothing reads down there: not over a fight's buttons, a story line or an open menu */
function toastSpot(){const e=$('toast'),sh=!$('sheet').classList.contains('hide');e.classList.toggle('low',mode!=='battle'&&mode!=='scene'&&!sh);e.classList.toggle('top',sh)}
function toast(t,ms){const e=$('toast');toastSpot();e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),ms||2400)}
function skipRecap(){if(!SC||!SC.recap)return;const r=SC.recap;SC.recap=null;const t=r.log||r.nar;if(t)toast((r.log?'📓 ':'')+fillN(t),5200)}
let sheetLock=null;
function sheet(title,html,bind,lock){sheetLock=lock||null;$('shT').textContent=title;$('shB').innerHTML=html;show('sheet',true);toastSpot();$('shB').scrollTop=0;if(bind)bind($('shB'))}
function closeSheet(){show('sheet',false);$('shB').innerHTML='';toastSpot()}
$('shX').addEventListener('click',()=>{au.sfx('ui');if(sheetLock){const f=sheetLock;sheetLock=null;closeSheet();f();return}closeSheet()});
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet'&&!sheetLock)closeSheet()});

/* ---------- mode machine ---------- */
let mode='title',T=0;
function setMode(m){
  mode=m;
  show('title',m==='title');show('hub',m==='hub');show('dlg',m==='scene');show('skip',m==='scene');
  show('hud',m==='battle');show('tapc',m==='growth'||m==='cine');
  if(m!=='scene'){show('choice',false);show('card',false)}
  if(m!=='battle'){show('pause',false)}
  toastSpot();
}

/* ================= TITLE ================= */
function toTitle(){setMode('title');$('tCont').classList.toggle('hide',!load());au.music('title')}
$('tNew').addEventListener('click',()=>{au.init();au.on();au.sfx('select');
  const has=!!load();
  sheet('His name',`<p style="color:var(--dim);margin:0;font-style:italic">He's sixteen. Tomorrow the Registry measures him.</p><input class="nm" id="nmI" maxlength="14" value="Ren" autocomplete="off" aria-label="Name">${has?'<p style="color:var(--red);font-size:14px;margin:0 0 10px">Starting over erases your current save.</p>':''}<button class="btn p" id="nmGo" style="width:100%">Begin</button>`,b=>{
    const i=$('nmI');
    const go=()=>{const n=(i.value||'').replace(/[^\p{L}\p{N} '\-]/gu,'').trim().slice(0,14)||'Ren';P=fresh(n);save();closeSheet();au.sfx('select');kitPick(()=>startChapter(0))};
    $('nmGo').addEventListener('click',go);i.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  });
});
$('tCont').addEventListener('click',()=>{au.init();au.on();au.sfx('select');P=load();if(!P){toTitle();return}if(!hk('cont',toHub))toHub()});

/* ================= HUB ================= */
function toHub(msg){closeSheet();SC=null;setMode('hub');au.music('hub');refreshHub();save();if(msg)toast(msg);if(P&&!(P.flags&&P.flags.mythT))setTimeout(mythOffer,msg?1600:500);if(P&&(!P.kit||KITK.indexOf(P.kit)<0))setTimeout(kitOffer,msg?1700:600);setTimeout(bkHub,msg?2600:1300);if(P&&P.flags&&P.flags.mkPend)setTimeout(mkAfter,msg?4200:2600);setTimeout(()=>{try{memTrim()}catch(e){}},1200);hk('toHub',msg)}
function bagDot(){const b=$('mBag');if(b)b.classList.toggle('dot',!!(P&&P.newN))}
function refreshHub(){bagDot();
  $('hRk').textContent=rmOff();rmBtn();
  $('hName').textContent=P.name+' Vey';
  $('hTitle').textContent=(P.rn?fmt(DT.rn,{n:P.rn})+' · ':'')+(P.rk?rkWord(P.rk)+' on file · Projectile · '+RKD[rkIdx(P.rk)]+(P.titles.length?' · Ring-name "'+P.titles[P.titles.length-1]+'"':''):P.titles.length?'E-minus on paper · Ring-name "'+P.titles[P.titles.length-1]+'"':'E-minus · Projectile · Negligible');
  {const n=bReady();$('btDot').innerHTML=n?'<span class="dot">'+n+'</span>':'';$('mDepth').classList.toggle('lock',!dOpen());$('mUber').classList.toggle('lock',!P||P.lv<30)}
  $('hLv').textContent=P.lv;$('hHp').textContent=maxHp();$('hAtk').textContent=atk();$('hGold').textContent=P.gold;
  $('hXp').style.width=Math.min(100,P.xp/(P.lv>=MAXLV?rnNeed():need(P.lv))*100)+'%';$('hXp').classList.toggle('rn',P.lv>=MAXLV);
  {const n=P.sp+rnFree();$('spDot').innerHTML=n>0?'<span class="dot">'+n+'</span>':''}
  {let m=$('mMyth');const want=!(P.flags&&P.flags.mythT)&&!!(ASC.loot&&ASC.loot.BOX.myth);if(want&&!m){m=document.createElement('button');m.id='mMyth';m.className='btn wide';m.style.cssText='border-color:#ff4f7b;color:#ff4f7b;font-weight:700';m.textContent=ADX.mythT+' · '+ADX.mythC;m.addEventListener('click',()=>{au.sfx('ui');mythOffer()});$('mStory').before(m)}if(m)m.classList.toggle('hide',!want)}
  const c=CHAP[P.ch];
  if(c){const cp=P.cp&&P.cp.ch===P.ch&&P.cp.pc>0;
    $('msT').textContent=(cp?'Continue · ':'')+'Chapter '+chNum(c)+': '+c.title;
    $('msS').textContent=P.lv>=chReq(c)?(cp?'Picks up where you left off.':(c.blurb||'')):'Needs level '+chReq(c)+'. Take work from the job board.'}
  else{$('msT').textContent=CHAP.length?'The end, for now':'No story loaded';$('msS').textContent='Replay chapters, take jobs, or fight in the Pit.'}
  hk('hub');
}
const minChForPart={a1:0,a2:6,a3:14,a5:28};
const jobOpen=j=>P.ch>=(minChForPart[j._part]||0);
const pitMinCh=p=>p.minCh!=null?p.minCh:({p1:6,p2:8,p3:20}[p.id]!=null?{p1:6,p2:8,p3:20}[p.id]:6);
$('mStory').addEventListener('click',()=>{au.sfx('ui');
  const c=CHAP[P.ch];
  if(c&&P.lv>=chReq(c)){startChapter(P.ch,true);return}
  openChapters();
});
function openChapters(){
  let lastAct=0;
  const rows=CHAP.map((c,i)=>{const done=i<P.ch,cur=i===P.ch,lock=i>P.ch||(cur&&P.lv<chReq(c));
    const head=c.act&&c.act!==lastAct?`<div class="sec">${esc(ACTS[c.act]||('Act '+c.act))}</div>`:'';lastAct=c.act||lastAct;
    return head+`<div class="card ${lock&&!done?'lock':''}"><div class="tx"><b>${chNum(c)}. ${esc(c.title)}</b><small>${done?'<span class="tagp">Done</span>':''}${esc(fillN(c.blurb||''))}${cur&&P.lv<chReq(c)?' · Needs level '+chReq(c):''}${hk('chRow',i,done)||''}</small></div>${(done||(cur&&!lock))?`<div class="bcol"><button class="btn ${cur?'p':''}" data-c="${i}">${done?'Replay':'Play'}</button>${hk('chBtn',i,done)||''}</div>`:''}</div>`}).join('');
  sheet('Chapters',(hk('chHead')||'')+(rows||'<p>No story found.</p>'),b=>{b.querySelectorAll('[data-c]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startChapter(+x.dataset.c,true)}));hk('chBind',b)});
}
$('mJobs').addEventListener('click',()=>{au.sfx('ui');
  const list=JOBS.filter(jobOpen);
  sheet('Job board',`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Odile pins work up by the door. Repeatable. The pay is what it is.</p>`+(adR()>=1.4?`<p style="color:var(--dim);margin:0 0 10px">${ADX.board}</p>`:'')+(list.map(j=>{const lock=P.lv<(j.req||1),n=P.jd[j.id]||0;const giver=j.giver&&CAST[j.giver]?CAST[j.giver].name:'';
    return `<div class="card ${lock?'lock':''}"><div class="tx"><b>${esc(j.name)}</b><small>${n?`<span class="tagp">Done ×${n}</span>`:''}${giver?esc(giver)+' · ':''}${lock?'Needs level '+j.req:esc(fillN(j.desc||j.blurb||''))}<br>${(j.reward&&j.reward.gold)||0} coin · ${(j.reward&&j.reward.xp)||0} XP</small></div>${lock?'':`<button class="btn p" data-j="${esc(j.id)}">Take it</button>`}</div>`}).join('')||'<p>Nothing on the board yet.</p>')+
    (P.ch<14?'<p style="color:var(--dim);font-size:14px;font-style:italic">More work goes up as the story moves on.</p>':''),
  b=>b.querySelectorAll('[data-j]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startJob(JOBS.find(j=>j.id===x.dataset.j))})));
});
$('mPit').addEventListener('click',()=>{au.sfx('ui');
  if(P.ch<6){sheet('The Pit','<p style="font-style:italic;color:var(--dim)">Wex keeps mentioning a place under the old tannery. You haven\'t gone. Yet.</p>');return}
  sheet('The Pit',`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Under the old tannery. Masks on, no papers, no witnesses that matter. You can fight properly here.</p>`+PITS.map((t,i)=>{const lock=P.ch<pitMinCh(t)||P.lv<(t.req||1),wins=P.pw[t.id]||0;return `<div class="card ${lock?'lock':''}"><div class="tx"><b>${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${lock?(P.ch<pitMinCh(t)?'Not yet.':'Needs level '+t.req):esc(fillN(t.blurb||''))}<br>${(t.rounds||[]).length} bouts · Entry ${t.entry||0} · Purse ${(t.prize&&t.prize.gold)||0}</small></div>${lock?'':`<button class="btn g" data-t="${i}" ${P.gold<(t.entry||0)?'disabled':''}>Enter</button>`}</div>`}).join('')+(()=>{if(P.ch<8||P.lv<10)return '';const t=weeklyTally(),wins=P.pw[t.id]||0;return `<div class="card" style="border-color:#ffd27a"><div class="tx"><b style="color:#ffd27a">${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${esc(t.blurb)}<br>${t.rounds.map(r=>esc(fillN(BOSS[r.boss].name))).join(' · ')}</small></div><button class="btn p" id="wkGo">${esc(DT.tEnter)}</button></div>`})()||'<p>No cards tonight.</p>',
  b=>{b.querySelectorAll('[data-t]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startPit(+x.dataset.t)}));const wb=b.querySelector('#wkGo');if(wb)wb.addEventListener('click',()=>{closeSheet();const t=weeklyTally();playScript(t.intro,{kind:'pit',bg:'pit',music:'tourney',done:()=>bracket(t,0)})})});
});
function shopHtml(){
  const row=(list,k,cur,lab)=>list.map((it,i)=>i===0?'':`<div class="card"><div class="tx"><b>${esc(it.n)}</b><small>${lab(it)}${i<=cur?' · <span class="tagp">Owned</span>':''}</small></div>${i<=cur?'':`<button class="btn g" data-k="${k}" data-i="${i}" ${P.gold<it.c||i!==cur+1?'disabled':''}>${it.c}</button>`}</div>`).join('');
  return `<p class="gold" style="margin:0 0 10px;font-weight:600">Coin: ${P.gold}</p>
  <div class="card"><div class="tx"><b>Clinic tonic</b><small>Sister Ama's. Restores 35% health over a moment in a fight. Carrying ${P.pot}/${POT_MAX}.</small></div><button class="btn g" data-k="pot" ${P.gold<POT_COST||P.pot>=POT_MAX?'disabled':''}>${POT_COST}</button></div>
  <div class="card"><div class="tx"><b>${STX.nsT}</b><small>${STX.nsD} ${STX.nsCarry(P.nas||0,NAS_MAX)}</small></div><button class="btn g" data-k="nas" ${P.gold<NAS_COST||(P.nas||0)>=NAS_MAX?'disabled':''}>${NAS_COST}</button></div>
  ${stallHtml()}
  <div class="sec">Base gear (attack)</div>${row(WEAP,'w',P.w,it=>'+'+it.a+' attack')}
  <div class="sec">Base gear (health)</div>${row(ARM,'a',P.a,it=>'+'+it.h+' health')}`;
}
function fsOK(){const d=document.documentElement;return !!(d.requestFullscreen||d.webkitRequestFullscreen)&&document.fullscreenEnabled!==false}
function fsOn(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function fsToggle(){const d=document.documentElement;try{if(fsOn())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{const r=(d.requestFullscreen||d.webkitRequestFullscreen).call(d);if(r&&r.catch)r.catch(()=>toast('Fullscreen was blocked here.'))}}catch(e){toast('Fullscreen was blocked here.')}}
document.addEventListener('fullscreenchange',()=>setTimeout(()=>window.dispatchEvent(new Event('resize')),100));
function openShop(){sheet('Market',shopHtml(),b=>b.querySelectorAll('[data-k]').forEach(x=>x.addEventListener('click',()=>{
  const k=x.dataset.k;
  if(k==='pot'){if(P.gold>=POT_COST&&P.pot<POT_MAX){P.gold-=POT_COST;P.pot++}}
  else if(k==='nas'){if(P.gold>=NAS_COST&&(P.nas||0)<NAS_MAX){P.gold-=NAS_COST;P.nas=(P.nas||0)+1}}
  else if(k==='buy'){const st=stall(),i=+x.dataset.i,it=st.items[i];if(!it)return;const c=ASC.loot.price(it);if(P.gold<c)return;if(P.inv.length>=INV_MAX){toast('Your satchel is full.');return}P.gold-=c;st.items.splice(i,1);P.inv.push(it);ASC.loot.seen(P,it);gearDirty();toast('Bought: '+ASC.loot.name(it))}
  else if(k==='box'){const b=ASC.loot.BOX[x.dataset.b],c=boxPrice(x.dataset.b);if(P.gold<c)return;P.gold-=c;P.box[x.dataset.b]=(P.box[x.dataset.b]||0)+1;toast(b.name+' added to your satchel')}
  else if(k==='restock'){const c=restockCost();if(P.gold<c)return;P.gold-=c;P.stall=null;stall()}
  else{const list=k==='w'?WEAP:ARM,i=+x.dataset.i;if(P.gold>=list[i].c&&i===P[k]+1){P.gold-=list[i].c;P[k]=i}}
  au.sfx('coin');save();refreshHub();const sc=$('shB').scrollTop;openShop();$('shB').scrollTop=sc;
})))}
/* gear stall: new stock every day and every chapter. Up to rare, one featured slot that is sometimes epic. */
const gearLv=()=>Math.max(1,P.tier+Math.floor(P.ch/4));
function stall(){const d=Math.floor(Date.now()/864e5),key=d+'-'+P.ch,od=P.stall?parseInt(P.stall.key,10)||0:0;if(!P.stall||(P.stall.key!==key&&(d>od||P.stall.ch!==P.ch)))P.stall={key,ch:P.ch,items:ASC.loot.shopStock(gearLv())};return P.stall}
const restockCost=()=>60+gearLv()*40;
const boxPrice=k=>{const L=ASC.loot;return Math.max(Math.round(L.BOX[k].price*(1+P.tier*.35)),Math.ceil(L.boxValue(k,gearLv())*1.3/10)*10)};
function stallHtml(){const L=ASC.loot;if(!L)return '';const st=stall();
  return `<div class="sec">Gear stall · new stock daily</div><p style="color:var(--dim);font-size:14px;margin:-4px 0 8px">Mostly up to Rare. The front slot is sometimes Epic, and very rarely Legendary. Mythical gear only comes from monsters and coffers.</p>`+
  (st.items.map((it,i)=>{const r=L.RAR[it.r],c=L.price(it);return `<div class="card">${(ASC.gi?ASC.gi.tile(it):'')}<div class="tx"><b style="color:${r.col}">${esc(L.name(it))}</b><small><span style="color:${r.col}">${r.name}</span> · ${SLOTN[it.s]} · Lv ${it.lv}<br>${esc(L.statText(it))}</small></div><button class="btn g" data-k="buy" data-i="${i}" ${P.gold<c?'disabled':''}>${c}</button></div>`}).join('')||'<div class="note">Sold out. Come back tomorrow, or after the next chapter.</div>')+
  `<button class="btn wide" data-k="restock" style="margin:2px 0 8px" ${P.gold<restockCost()?'disabled':''}>Restock now · ${restockCost()}</button>
  <div class="sec">Caches</div>`+['plain','lock','gild'].map(k=>{const b=L.BOX[k];return `<div class="card"><div class="tx"><b style="color:${b.col}">${esc(b.name)}</b><small>${b.odds?`${b.n} pieces: only Epic, Legendary or Mythical. Odds 80% / 17% / 3%`:`${b.n} random pieces of gear${b.min?', at least '+L.RAR[b.min].name:''}`}. You have ${P.box[k]||0}.</small></div><button class="btn g" data-k="box" data-b="${k}" ${P.gold<boxPrice(k)?'disabled':''}>${boxPrice(k)}</button></div>`}).join('')+
  `<div class="note">The ${esc(L.BOX.reliq.name)} is never sold. Only bosses carry it.</div>`}
$('mShop').addEventListener('click',()=>{au.sfx('ui');openShop()});
/* ===== Satchel: loot from monsters ===== */
const SLOTN={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',ring1:'Ring',ring2:'Ring',amulet:'Amulet',charm:'Amulet'};
const SLOTI={focus:'✦',gloves:'✋',coat:'⛨',hood:'◓',boots:'▙',ring1:'◯',ring2:'◯',amulet:'❖'};
let bagF='all',bagSel=null,bagRg=false;
/* junk = not worn, not locked, Rare or lower, and not an upgrade */
function isJunk(x,worn){if(worn.has(x.u)||x.lk||x.r>2||x.tr)return false;const c=ASC.loot.compare(x,P);return !(c&&c.d>0)}
const wornIn=sl=>P.inv.find(i=>i.u===P.eq[sl]);
function bagHtml(){const L=ASC.loot;if(!L)return '<p>No loot yet.</p>';P.inv=P.inv||[];P.eq=P.eq||{};P.mat=P.mat||{};P.box=P.box||{};L.migrate(P);
  const g=GB(),worn=new Set(Object.values(P.eq));
  const tot=[g.atk?'+'+g.atk+' attack':'',g.hp?'+'+g.hp+' health':''].concat(Object.keys(L.AFF).map(k=>g[k]?'+'+(+g[k].toFixed(1))+L.AFF[k].u+' '+L.AFF[k].n:'')).filter(Boolean).join(' · ');
  const grid=`<div class="doll">${L.EQS.map(sl=>{const x=wornIn(sl),r=x&&{col:L.col(x)};return `<button class="slot ${bagSel===sl?'on':''}" data-sl="${sl}" style="${x?`border-color:${r.col};box-shadow:inset 0 0 14px ${r.col}55`:''}">${x&&ASC.gi?ASC.gi.tile(x,30):`<span class="si">${SLOTI[sl]}</span>`}<small>${x?esc(L.name(x)):SLOTN[sl]}</small></button>`}).join('')}</div>`;
  let det='';if(bagSel){const x=wornIn(bagSel);det=x?card(x,1):`<div class="note">${SLOTN[bagSel]}: empty. Pick one below.</div>`}
  function card(x,eq){const r={name:L.rname(x),col:L.col(x)},tc=L.temperCost(x),have=P.mat[tc.mat]||0,cmp=eq?null:L.compare(x,P);
    const cl=cmp&&!cmp.worn?(cmp.empty?`<span class="up">▲ Empty slot. Wear it!</span>`:cmp.d>0?`<span class="up">▲ Better! +${cmp.d}% power</span>`:cmp.d<0?`<span class="dn">▼ ${cmp.d}% power</span>`:`<span class="dim">= Same power</span>`):'';
    const tags=[x.pol?`Polish ${x.pol}/12`:'',x.soak?'<span style="color:#4fd2c2">Soaked</span>':''].filter(Boolean).join(' · ');
    return `<div class="card${x.lk?' lk':''}" style="border-left:3px solid ${r.col}">${(ASC.gi?ASC.gi.tile(x):'')}<div class="tx"><b style="color:${r.col}">${x.lk?'🔒 ':''}${esc(L.name(x))}</b><small><span style="color:${r.col}">${r.name}</span> · ${SLOTN[x.s]} · Lv ${x.lv} · Power ${L.power(x)}${tags?' · '+tags:''}${cl?'<br>'+cl:''}<br>${itemLines(x)}${L.umText(x)?`<br><b class="umt">${esc(L.umText(x))}</b>`:''}${L.kuText(x)?`<br><b style="color:${L.UCOL}">${esc(L.kuText(x))}</b>`:''}${L.asText(x)?`<br><b style="color:#ffa63a">${esc(L.asText(x))}</b>`:''}${L.abText(x)?`<br><b style="color:#ff4f7b">${esc(L.abText(x))}</b>`:''}${L.lore(x)?`<br><i>${esc(L.lore(x))}</i>`:''}${eq&&x.t<10?`<br>Temper +${x.t+1}: ${tc.gold} coin + ${tc.n} ${esc(L.matInfo[tc.mat].name)} (you have ${have})`:''}</small></div>
    ${eq?`<div class="bcol">${x.t<10?`<button class="btn g" data-tp="${x.u}" ${P.gold<tc.gold||have<tc.n?'disabled':''}>Temper</button>`:''}<button class="btn" data-off="${x.u}">Take off</button><button class="btn fgb" data-fg="${x.u}">${FG.forge}</button><button class="btn fgb" data-lk="${x.u}">${x.lk?'Unlock':'Lock'}</button></div>`:`<div class="bcol"><button class="btn p" data-eq="${x.u}">Wear</button><button class="btn" data-sell="${x.u}" ${x.lk?'disabled':''}>${L.sell(x)}</button><button class="btn fgb" data-fg="${x.u}">${FG.forge}</button><button class="btn fgb" data-lk="${x.u}">${x.lk?'Unlock':'Lock'}</button></div>`}</div>`}
  const want=bagSel?L.slotOf(bagSel):bagF;
  const rest=P.inv.filter(x=>!worn.has(x.u)&&(want==='all'||x.s===want)).sort((a,b)=>b.r-a.r||b.lv-a.lv);
  const cheap=P.inv.filter(x=>x.r===0&&!worn.has(x.u)&&!x.lk).length,low=P.inv.filter(x=>isJunk(x,worn)).length,cdxN=Object.keys(P.codex||{}).filter(k=>L.ASP[k]).length;
  const chips=['all','focus','gloves','coat','hood','boots','ring','amulet'].map(f=>`<button class="chip ${want===f?'on':''}" data-f="${f}">${f==='all'?'All':SLOTN[f]}</button>`).join('');
  const boxes=Object.keys(L.BOX).filter(k=>P.box[k]>0).map(k=>{const b=L.BOX[k];return `<div class="card" style="border-left:3px solid ${b.col}">${ASC.gi?ASC.gi.box(k,b.col,k==='plain'?1:k==='lock'?2:4):''}<div class="tx"><b style="color:${b.col}">${esc(b.name)} ×${P.box[k]}</b><small>${b.odds?b.n+' pieces: Epic, Legendary or Mythical':b.n+(b.n===1?' piece':' pieces')+' of gear'+(b.min?', at least '+L.RAR[b.min].name:'')}.</small></div><button class="btn p" data-ob="${k}">Open</button></div>`}).join('');
  const mats=Object.keys(P.mat).filter(k=>P.mat[k]>0).map(k=>{const m=L.matInfo[k];return `<div class="card">${ASC.gi?ASC.gi.mat(k,L.RAR[m.r].col,m.r):''}<div class="tx"><b style="color:${L.RAR[m.r].col}">${esc(m.name)} ×${P.mat[k]}</b><small>${m.price} coin each. Used to temper gear from the same monster.</small></div><div class="msb"><button class="btn" data-ms="${k}">Sell 1</button>${P.mat[k]>1?`<button class="btn" data-msa="${k}">Sell all</button>`:''}</div></div>`}).join('');
  const matN=Object.keys(P.mat).reduce((a,k)=>a+(P.mat[k]>0?P.mat[k]:0),0),matC=Object.keys(P.mat).reduce((a,k)=>a+(P.mat[k]>0?P.mat[k]*L.matInfo[k].price:0),0);
  P.cm=P.cm||{};P.lf=P.lf||{0:1};
  const lfRow=`<div class="chips"><span class="lfl">Auto-break:</span>${[0,1,2].map(i=>`<button class="chip ${P.lf[i]?'on':''}" data-lf="${i}">${L.RAR[i].name}${i===2?' (if not better)':''}</button>`).join('')}<button class="chip ${bagRg?'on':''}" data-rg="1">Show ranges</button></div>`;
  const cms=Object.keys(L.CM).filter(k=>P.cm[k]>0).map(k=>`<div class="card"><div class="tx"><b style="color:${L.CM[k].col}">${esc(L.CM[k].n)} ×${P.cm[k]}</b><small>${esc(L.CM[k].d)}</small></div></div>`).join('');
  const tOn=tideOn(),pearls=P.cm.pearl||0;
  const tide=`<div class="card tidec"><div class="tx"><b style="color:#bfe9ff">🌊 Tide chest</b><small>${tOn?`<b style="color:#7fe8dc">The Canal Tide is in!</b> Enemies drop Tide pearls for ${tideLeft()} more min.`:`The Canal Tide comes in at the top of every hour (next in ${tideLeft()} min). Enemies drop Tide pearls then.`}<br>Spend ${L.TIDE_COST} pearls: pick a slot, get Epic or better. You have ${pearls}.</small></div></div>${pearls>=L.TIDE_COST?`<div class="chips">${['focus','gloves','coat','hood','boots','ring','amulet'].map(f=>`<button class="chip on" data-td="${f}">${SLOTN[f]}</button>`).join('')}</div>`:''}`;
  return `<p class="gold" style="margin:0 0 4px;font-weight:600">Coin: ${P.gold} · Satchel ${P.inv.length}/${INV_MAX}</p><p style="color:var(--dim);margin:0 0 10px;font-size:14px">${tot||'Wear gear to get stronger. Rarer gear rolls more bonuses.'}</p>
  ${grid}${det}
  <button class="btn wide cdxb" data-cdx="1">◆ ${FG.codex} (${cdxN}/${L.ASK.length}) · Uniques ${Object.keys(P.found||{}).length}/${L.chaseList().length} · ${FG.dust}: ${P.dust||0}</button>
  ${boxes?`<div class="sec">Caches</div>${boxes}`:''}
  <div class="sec">Satchel</div><div class="chips">${chips}</div>${lfRow}${cheap?`<button class="btn wide" data-sellc="1" style="margin-bottom:8px">Sell all Common (${cheap})</button>`:''}${low?`<button class="btn wide" data-svl="1" style="margin-bottom:8px">Break all junk (${low}) for dust</button>`:''}${rest.map(x=>card(x,0)).join('')||'<div class="note">Nothing here yet. Every monster has its own loot.</div>'}
  <div class="sec">Canal Tide</div>${tide}
  <div class="sec">Crafting stuff</div>${cms||'<div class="note">Break Epic+ gear for Shine. Bosses drop stones.</div>'}
  <div class="sec">Materials</div>${matN>1?`<button class="btn wide" data-msall="1" style="margin-bottom:8px">Sell all materials (${matN}) for ${matC} coin</button>`:''}${mats||'<div class="note">None yet.</div>'}
  <div class="sec">Rarities</div><div class="note">${(R=>R.slice(0,5).concat([`<span style="color:${L.UCOL}">Unique</span>`,`<span style="color:${L.SETCOL}">Set</span>`],R.slice(5)))(L.RAR.map(r=>`<span style="color:${r.col}">${r.name}</span>`)).join(' · ')}<br><small>Uniques are special Legendaries with their own power. Set pieces get stronger when you wear more of the same set.</small></div>`}
/* wearing gear makes the sound of what it is: mail, plate, cloth, a ring, beads, a humming focus (RPG Sound Pack, CC0) */
function eqSfx(it){const s=ASC.loot.slotOf(it.s),b=ASC.loot.BASE[s]&&ASC.loot.BASE[s][it.b|0]||'';if(s==='focus')return 'eqFocus';if(s==='ring')return 'eqRing';if(s==='amulet')return /chain|torc|medallion/.test(b)?'eqRing':'eqBead';if(/mail|breastplate|gauntlets|greaves|helm|visor|crown|knuckles|handguards/.test(b))return 'eqMail';if(s==='coat'&&/robe|cloak|duster|oilskin/.test(b))return 'eqCloth';return 'eqArmor'}
function openBag(){if(P&&P.newN){P.newN=0;bagDot()}const sc=$('shB').scrollTop,again=$('sheet')&&!$('sheet').classList.contains('hide')&&$('shT').textContent==='Satchel';
  sheet('Satchel',bagHtml(),b=>{
    const L=ASC.loot,find=u=>P.inv.findIndex(x=>x.u===u),done=s=>{gearDirty();au.sfx(s||'coin');save();refreshHub();openBag()};
    b.querySelectorAll('[data-sl]').forEach(x=>x.addEventListener('click',()=>{bagSel=bagSel===x.dataset.sl?null:x.dataset.sl;done('ui')}));
    b.querySelectorAll('[data-f]').forEach(x=>x.addEventListener('click',()=>{bagF=x.dataset.f;bagSel=null;done('ui')}));
    b.querySelectorAll('[data-eq]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.eq);if(i<0)return;const it=P.inv[i];let sl=it.s;
      if(sl==='ring'){sl=bagSel==='ring1'||bagSel==='ring2'?bagSel:(!P.eq.ring1?'ring1':!P.eq.ring2?'ring2':(L.RAR[(wornIn('ring1')||{r:0}).r]&&(wornIn('ring1')||{r:0}).r<=(wornIn('ring2')||{r:0}).r?'ring1':'ring2'))}
      if(it.r>=6)for(const k in P.eq){if(k===sl)continue;const w=wornIn(k);if(w&&w.r>=6){delete P.eq[k];toast('Only one Unmeasured item at a time. '+L.name(w)+' came off.')}}
      P.eq[sl]=it.u;done(eqSfx(it))}));
    b.querySelectorAll('[data-off]').forEach(x=>x.addEventListener('click',()=>{for(const k in P.eq)if(P.eq[k]===x.dataset.off)delete P.eq[k];done('eqCloth')}));
    b.querySelectorAll('[data-sell]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.sell);if(i<0||P.inv[i].lk)return;P.gold+=L.sell(P.inv[i]);P.inv.splice(i,1);done()}));
    b.querySelectorAll('[data-lk]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.lk);if(i<0)return;P.inv[i].lk=P.inv[i].lk?0:1;done('lockC')}));
    b.querySelectorAll('[data-lf]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.lf;P.lf[k]=P.lf[k]?0:1;done('ui')}));
    b.querySelectorAll('[data-rg]').forEach(x=>x.addEventListener('click',()=>{bagRg=!bagRg;done('ui')}));
    b.querySelectorAll('[data-td]').forEach(x=>x.addEventListener('click',()=>{if((P.cm.pearl||0)<L.TIDE_COST)return;if(P.inv.length>=INV_MAX){toast('Your satchel is full.');return}P.cm.pearl-=L.TIDE_COST;const it=L.tideItem(x.dataset.td,gearLv());P.inv.push(it);L.seen(P,it);toast(L.rname(it)+': '+L.name(it));gearDirty();save();refreshHub();openBag();au.sfx(it.r>=6?'dropU':it.r>=5?'dropM':it.r>=4?'dropL':'dropE')}));
    b.querySelectorAll('[data-sellc]').forEach(x=>x.addEventListener('click',()=>{const worn=new Set(Object.values(P.eq));let c=0;P.inv=P.inv.filter(it=>{if(it.r===0&&!worn.has(it.u)&&!it.lk){c+=L.sell(it);return false}return true});P.gold+=c;done()}));
    b.querySelectorAll('[data-ms]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.ms;if(P.mat[k]>0){P.mat[k]--;P.gold+=L.matInfo[k].price}done()}));
    b.querySelectorAll('[data-msa]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.msa,n=P.mat[k]|0;if(n>0){P.gold+=n*L.matInfo[k].price;P.mat[k]=0}done()}));
    b.querySelectorAll('[data-msall]').forEach(x=>x.addEventListener('click',()=>{if(!x.dataset.ok){x.dataset.ok=1;x.textContent='Tap again to sell them all';x.style.background='#5a2a1c';setTimeout(()=>{if(x.isConnected){delete x.dataset.ok;x.textContent=x.dataset.t}},3000);return}let c=0;for(const k of Object.keys(P.mat)){const n=P.mat[k]|0;if(n>0){c+=n*L.matInfo[k].price;P.mat[k]=0}}P.gold+=c;done()}));
    b.querySelectorAll('[data-msall]').forEach(x=>{x.dataset.t=x.textContent});
    b.querySelectorAll('[data-ob]').forEach(x=>x.addEventListener('click',()=>openCache(x.dataset.ob)));
    b.querySelectorAll('[data-tp]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.tp);if(i<0)return;const it=P.inv[i],tc=L.temperCost(it);if(P.gold<tc.gold||(P.mat[tc.mat]||0)<tc.n||it.t>=10)return;P.gold-=tc.gold;P.mat[tc.mat]-=tc.n;it.t++;au.sfx('anvil');done('levelup')}));
    b.querySelectorAll('[data-fg]').forEach(x=>x.addEventListener('click',()=>openForge(x.dataset.fg)));
    b.querySelectorAll('[data-cdx]').forEach(x=>x.addEventListener('click',()=>openCodex()));
    b.querySelectorAll('[data-svl]').forEach(x=>x.addEventListener('click',()=>{const worn=new Set(Object.values(P.eq));let d=0;const junk=P.inv.filter(it=>isJunk(it,worn));P.inv=P.inv.filter(it=>{if(junk.includes(it)){d+=L.salvage(it);return false}return true});P.dust=(P.dust||0)+d;toast(FG.got(d));done('salvage')}));
    if(again)b.scrollTop=sc});
}
/* ---- forge: re-roll a bonus, imprint an aspect, salvage ---- */
function itemLines(x){const L=ASC.loot,st=L.stats(x),p=[];if(st.atk)p.push('+'+st.atk+' '+FG.atk);if(st.hp)p.push('+'+st.hp+' '+FG.hp);{const im=L.imText&&L.imText(x);if(im)p.push('<span class="dim">◇ base:</span> '+esc(im))}
  for(const l of L.affLines(x))p.push((l.g?'<span class="gtr">★</span> ':'')+esc(l.t)+(l.tier?` <span class="tt t${l.tier}">T${l.tier}</span>`:'')+(l.pb?' <span class="gr">✚</span>':'')+(bagRg&&l.rg?` <span class="dim">(${l.rg[0]} to ${l.rg[1]})</span>`:'')+(l.q>=.85?' <span class="gr" title="'+FG.great+'">✦</span>':''));return p.join(' · ')}
let fgPend=null,fgArm=null,fgSoak=null;
function forgeHtml(it){const L=ASC.loot,r=L.RAR[it.r],ec=L.enchantCost(it),worn=Object.values(P.eq).includes(it.u),dust=P.dust||0;
  const canE=P.gold>=ec.gold&&dust>=ec.dust;
  const head=`<p class="gold" style="margin:0 0 8px;font-weight:600">${FG.coin}: ${P.gold} · ${FG.dust}: ${dust}</p><div class="card" style="border-left:3px solid ${r.col}">${ASC.gi?ASC.gi.tile(it):''}<div class="tx"><b style="color:${r.col}">${esc(L.name(it))}</b><small><span style="color:${r.col}">${r.name}</span> · ${SLOTN[it.s]} · Lv ${it.lv}${worn?' · '+FG.worn:''}<br>${itemLines(it)}${L.asText(it)?`<br><b style="color:#ffa63a">${esc(L.asText(it))}</b>`:''}${L.abText(it)?`<br><b style="color:#ff4f7b">${esc(L.abText(it))}</b>`:''}</small></div></div>`;
  let rr;
  if(fgPend&&fgPend.u===it.u){const old=it.af[fgPend.i];
    rr=`<div class="note">${FG.pick}</div><div class="bcol"><button class="btn fl" data-pk="-1">${FG.keepOld}: ${esc(L.affText(old,it))}</button>${fgPend.opts.map((o,j)=>`<button class="btn fl p" data-pk="${j}">${esc(L.affText(o,it))}</button>`).join('')}</div>`}
  else rr=`<div class="note">${FG.rerollN}</div><p class="fcost">${FG.cost(ec.gold,ec.dust)}</p><div class="bcol">${L.affLines(it).map(l=>`<button class="btn fl${l.en?' en':''}" data-rr="${l.i}" ${l.lock||!canE?'disabled':''}>${l.en?'↻ ':''}${esc(l.t)}${l.q>=.85?' <span class="gr">✦</span>':''}${l.fixed?' <small>('+FG.fixed+')</small>':''}</button>`).join('')}</div>`;
  let asp;
  if(it.r<3)asp=`<div class="note">${FG.lowR}</div>`;
  else{const ic=L.imprintCost(it),cx=Object.keys(P.codex||{}).filter(k=>L.ASP[k]),can=P.gold>=ic.gold&&dust>=ic.dust;
    asp=`<div class="note">${it.as&&L.ASP[it.as]?esc(L.asText(it)):FG.noAsp}</div>`+(cx.length?`<p class="fcost">${FG.imprintN}<br>${FG.cost(ic.gold,ic.dust)}</p><div class="bcol">${cx.map(k=>`<button class="btn fl" data-im="${k}" ${k===it.as||!can?'disabled':''}>◆ ${esc(L.ASP[k].n)}</button>`).join('')}</div>`:`<p class="fcost">${FG.codexEmpty}</p>`)}
  const sv=L.salvage(it),learn=it.as&&L.ASP[it.as]&&!(P.codex||{})[it.as];
  const svb=`<p class="fcost">${learn?FG.learns(esc(L.ASP[it.as].n)):''}</p><button class="btn wide ${fgArm===it.u?'p':''}" data-sv="1">${fgArm===it.u?FG.sure:FG.salvageFor(sv)}</button>`;
  const cm=P.cm||{},cc=L.canCraft(it);let cr='';
  if(!cc)cr=`<div class="note">${it.soak?'Soaked in canal water. It can\'t be changed any more.':'Trophies can\'t be changed.'}</div>`;
  else{const pc=L.polishCost(it),cp=L.canPolish(it),okP=cp&&dust>=pc.dust&&(cm.shine||0)>=pc.shine;
    cr=`<p class="fcost">${(it.pol||0)>=12?'Fully polished.':cp?`Polish it. Every 4th polish makes one bonus much stronger (+25%). Each polish adds +2% to all bonuses. Rank ${it.pol||0}/12.<br>Cost: ${pc.dust} dust + ${pc.shine} Shine (you have ${cm.shine||0})`:'Polish needs Temper +10, or a Legendary or better item.'}</p>${cp?`<button class="btn wide ${okP?'g':''}" data-po="1" ${okP?'':'disabled'}>✚ Polish</button>`:''}
    <p class="fcost" style="margin-top:8px">Upgrade stone: add one more bonus${L.room(it)?'':' (no room left)'}. You have ${cm.upg||0}.</p><button class="btn wide" data-up="1" ${(cm.upg||0)>0&&L.room(it)?'':'disabled'}>Add a bonus</button>
    <p class="fcost" style="margin-top:8px">Reroll stone: reroll the numbers, keep the bonuses. You have ${cm.rrl||0}.</p><button class="btn wide" data-rn="1" ${(cm.rrl||0)>0?'':'disabled'}>Reroll numbers</button>
    <p class="fcost" style="margin-top:8px">Canal water: dunk it in the canal. Could be great. Could hurt it. Can't change it after. You have ${cm.soak||0}.</p><button class="btn wide ${fgSoak===it.u?'p':''}" data-sk="1" ${(cm.soak||0)>0?'':'disabled'}>${fgSoak===it.u?'Sure? Tap again to dunk it':'Dunk it'}</button>`}
  return `${head}<div class="sec">${FG.reroll}</div>${rr}<div class="sec">${FG.aspect}</div>${asp}<div class="sec">Polish and stones</div>${cr}<div class="sec">${FG.salvage}</div>${svb}<button class="btn wide" data-bk="1" style="margin-top:12px">${FG.back}</button>`}
function openForge(u){const L=ASC.loot;const it=P.inv.find(x=>x.u===u);if(!it){openBag();return}if(!fgPend||fgPend.u!==u)fgPend=null;if(fgArm!==u)fgArm=null;if(fgSoak!==u)fgSoak=null;
  sheet(FG.forge,forgeHtml(it),b=>{
    const again=s=>{gearDirty();if(s)au.sfx(s);save();refreshHub();openForge(u)};
    b.querySelectorAll('[data-rr]').forEach(x=>x.addEventListener('click',()=>{const i=+x.dataset.rr,ec=L.enchantCost(it);if(P.gold<ec.gold||(P.dust||0)<ec.dust)return;if(it.en!=null&&it.en!==i)return;if(it.q!=null&&i===0)return;
      const opts=L.rerollOpts(it,i);if(!opts.length)return;P.gold-=ec.gold;P.dust-=ec.dust;it.rr=(it.rr||0)+1;it.en=i;fgPend={u,i,opts};again('orb')}));
    b.querySelectorAll('[data-pk]').forEach(x=>x.addEventListener('click',()=>{if(!fgPend)return;const j=+x.dataset.pk;if(j>=0&&fgPend.opts[j])it.af[fgPend.i]=fgPend.opts[j];fgPend=null;again(j>=0?'unlock':'ui')}));
    b.querySelectorAll('[data-im]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.im,ic=L.imprintCost(it);if(it.r<3||!L.ASP[k]||!(P.codex||{})[k]||P.gold<ic.gold||(P.dust||0)<ic.dust)return;P.gold-=ic.gold;P.dust-=ic.dust;it.as=k;toast(L.ASP[k].n);again('rankup')}));
    b.querySelectorAll('[data-sv]').forEach(x=>x.addEventListener('click',()=>{if(it.lk){toast('It is locked. Unlock it in the satchel first.');return}const worn=Object.values(P.eq).includes(u);if((it.r>=3||worn)&&fgArm!==u){fgArm=u;openForge(u);return}
      fgArm=null;fgPend=null;const i=P.inv.indexOf(it);if(i<0)return;for(const k in P.eq)if(P.eq[k]===u)delete P.eq[k];P.inv.splice(i,1);const d=L.salvage(it),sh=L.shine(it);P.dust=(P.dust||0)+d;P.codex=P.codex||{};if(sh){P.cm=P.cm||{};P.cm.shine=(P.cm.shine||0)+sh}
      let msg=FG.got(d)+(sh?' + '+sh+' Shine':'');if(it.as&&L.ASP[it.as]&&!P.codex[it.as]){P.codex[it.as]=1;msg=FG.learned(L.ASP[it.as].n)+' · '+msg}toast(msg);gearDirty();au.sfx('salvage');save();refreshHub();openBag()}));
    b.querySelectorAll('[data-po]').forEach(x=>x.addEventListener('click',()=>{const pc=L.polishCost(it);P.cm=P.cm||{};if(!L.canPolish(it)||(P.dust||0)<pc.dust||(P.cm.shine||0)<pc.shine)return;P.dust-=pc.dust;P.cm.shine-=pc.shine;const k=L.polish(it);toast(k>=0?'Big polish! '+L.affText(it.af[k],it):'Polished: rank '+it.pol+'/12');again(k>=0?'dropE':'select')}));
    b.querySelectorAll('[data-up]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.upg>0))return;const a=L.upgrade(it);if(!a)return;P.cm.upg--;toast('New bonus: '+L.affText(a,it));again('rankup')}));
    b.querySelectorAll('[data-rn]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.rrl>0))return;if(!L.rerollNums(it))return;P.cm.rrl--;toast('New numbers!');again('orb')}));
    b.querySelectorAll('[data-sk]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.soak>0))return;if(fgSoak!==u){fgSoak=u;openForge(u);return}fgSoak=null;const r=L.soak(it);if(!r)return;P.cm.soak--;
      toast({greater:'Lucky! One bonus became ★ greater.',extra:'Nice! It got an extra bonus.',none:'Nothing happened. It\'s soaked now.',hurt:'Ouch. One bonus got weaker.'}[r]);again(r==='hurt'?'deny':r==='none'?'ui':'dropL')}));
    b.querySelectorAll('[data-bk]').forEach(x=>x.addEventListener('click',()=>{fgPend=null;fgArm=null;fgSoak=null;openBag()}));
  });
}
function openCodex(){const L=ASC.loot,cx=P.codex||{},fd=P.found||{},bs=Object.keys(P.bseen||{});const favBy={};for(const b of bs)for(const id of L.bossFav(b))(favBy[id]=favBy[id]||[]).push(b);
  const chase=L.chaseList(),nF=chase.filter(c=>fd[c.id]).length;
  const ch=`<div class="sec">Chase list · ${nF}/${chase.length} found</div><div class="note">Every unique and mythical item. Bosses each like two of them.</div>${chase.map(c=>{const h=!!fd[c.id],fb=favBy[c.id];return `<div class="card" style="border-left:3px solid ${h?c.col:'#444'};${h?'':'opacity:.6'}"><div class="tx"><b style="color:${h?c.col:'#999'}">${h?'':'? '}${esc(c.n)}</b><small>${c.kind} · ${SLOTN[c.s]||c.s}${h?'<br>'+esc(c.d):''}${fb?'<br><span class="gr">Drops more from: '+fb.map(esc).join(', ')+'</span>':''}</small></div></div>`}).join('')}<div class="sec">Aspects</div>`;
  sheet(FG.codex,`${ch}<div class="note">${FG.codexN}</div>${L.ASK.map(k=>{const a=L.ASP[k],h=!!cx[k];return `<div class="card" style="border-left:3px solid ${h?'#ffa63a':'#555'};${h?'':'opacity:.55'}"><div class="tx"><b style="color:${h?'#ffa63a':'#aaa'}">◆ ${esc(a.n)}</b><small>${esc(a.d)}${h?'':'<br><i>'+FG.unknown+'</i>'}</small></div></div>`}).join('')}<button class="btn wide" data-bk="1" style="margin-top:12px">${FG.back}</button>`,
    b=>b.querySelector('[data-bk]').addEventListener('click',()=>openBag()));
}
/* opening a cache: items flip in one by one, rarest last */
function openCache(k){const L=ASC.loot;if(!(P.box[k]>0))return;if(P.inv.length+L.BOX[k].n>INV_MAX){toast('Make room in your satchel first.');return}
  P.box[k]--;bty('cache');const items=L.openBox(k,gearLv()).sort((a,b)=>a.r-b.r);items.forEach(x=>{P.inv.push(x);L.seen(P,x)});gearDirty();save();refreshHub();
  const best=items[items.length-1].r;
  sheet(L.BOX[k].name,`<div class="cache">${items.map((x,i)=>{const r=L.RAR[x.r];return `<div class="cflip" style="--c:${r.col};animation-delay:${.35+i*.55}s"><div class="cfh">${(ASC.gi?ASC.gi.tile(x,44):'')}<div><b style="color:${r.col}">${r.name}</b><span>${esc(L.name(x))}</span></div></div><small>${SLOTN[x.s]} · ${esc(L.statText(x))}${L.asText(x)?`<br><b style="color:#ffa63a">${esc(L.asText(x))}</b>`:''}${L.abText(x)?`<br><b style="color:#ff4f7b">${esc(L.abText(x))}</b>`:''}${L.lore(x)?`<br><i>${esc(L.lore(x))}</i>`:''}</small></div>`}).join('')}</div>
  <div class="bcol" style="flex-direction:row;margin-top:12px">${P.box[k]>0?`<button class="btn p" id="cAgain">Open another (${P.box[k]})</button>`:''}<button class="btn" id="cBack">Satchel</button></div>`,
  b=>{const a=b.querySelector('#cAgain');if(a)a.addEventListener('click',()=>openCache(k));b.querySelector('#cBack').addEventListener('click',()=>openBag())});
  au.sfx('chest');setTimeout(()=>au.sfx('open'),260);items.forEach((x,i)=>setTimeout(()=>au.sfx(x.r>=6?'dropU':x.r>=3&&i===items.length-1?(x.r>=4?'loot':'levelup'):'coin'),350+i*550));
  if(best>=4)setTimeout(()=>toast(L.RAR[best].name+'.'),350+items.length*550)}
$('mBag').addEventListener('click',()=>{au.sfx('ui');openBag()});
function openNotebook(){
  const sk=SPL();
  const knows=P.knows.map(id=>CAST[id]?fillN(CAST[id].name):id);
  const logs=P.logs.slice(-80).reverse();
  sheet('Notebook',`<div class="papers"><span class="st">REGISTRY</span><b>PAPERS</b><br>${esc(P.name)} Vey · Measured at sixteen<br>Rank: <b${P.rk?' style="text-decoration:line-through;opacity:.6"':''}>E-MINUS</b> · Spell: Projectile<br>Assessor's note: <i>Negligible.</i>${P.rk?`<br><br><span class="st">RE-MEASURED</span>Rank: <b>${rkWord(P.rk).toUpperCase()}</b> · Spell: Projectile<br>Assessor's note: <i>${RKD[rkIdx(P.rk)]}.</i><br><small>Jobs pay ${5*rkIdx(P.rk)}% more for a ranked caster.</small>`:''}<br><button class="btn" id="nbWatch" style="margin-top:8px">Watch the day you were measured</button></div>
  <div class="real"><b>What it actually does now</b><div class="note" style="margin-top:6px">${esc(GROWTH[P.tier]||'')}</div><small style="color:var(--dim)">Nobody else can see this page.</small></div>${(()=>{const f=P.flags||{},h=+f.heat||0,lv=['Unnoticed','Noticed','Talked about','Watched','Hunted'][Math.min(4,Math.ceil(h/1.5))],tr=[['t_bran','Bran'],['t_isolde','Isolde'],['t_pia','Pia'],['t_teo','Teo'],['varga_respect','Varga (fairly)'],['wex_paid','Wex (for a price)'],['seen_ama','Ama']].filter(x=>f[x[0]]).map(x=>x[1]),dt=[['bran_doubt','Bran'],['varga_lie','Varga'],['varga_fooled','Varga, for now'],['isolde_cold','Isolde'],['wex_sold','all of Lantern Row'],['teo_hurt','Teo']].filter(x=>f[x[0]]).map(x=>x[1]);
  return `<div class="real" style="margin-top:8px"><b>Attention: ${lv}</b><div class="note" style="margin-top:4px">${h?`Watchers notice you ${Math.round(Math.min(5,h)*20)}% faster.`:'Nobody is looking closely. Yet.'}${tr.length?`<br>Who knows, and keeps it: ${esc(tr.join(', '))}.`:''}${dt.length?`<br>Who suspects you lied: ${esc(dt.join(', '))}.`:''}${f.drills?'<br>Isolde\'s drills: +5% attack.':''}</div></div>`})()}
  <div class="sec">Things I can do · ${P.sp} point${P.sp===1?'':'s'} to spend</div>
  <p style="color:var(--dim);font-size:14px;margin:-4px 0 8px">One point per level. Each point: +20% power, shorter wait.</p>`+
  sk.map(s=>{const un=P.tier>=s.tier,l=skLv(s.id);return `<div class="card ${un?'':'lock'}"><div class="tx"><b>${un?esc(s.name):'???'} ${un?'<span class="tagp">'+l+'/5</span>':''}</b><small>${un?esc(s.desc||''):'Not yet.'}</small></div>${un&&l<5?`<button class="btn p" data-s="${s.id}" ${P.sp<1?'disabled':''}>+1</button>`:''}</div>`}).join('')+rnHtml()+
  `<div class="sec">Who knows</div>${knows.length?knows.map(n=>`<div class="note">${esc(n)}</div>`).join(''):'<div class="note">Nobody.</div>'}
  <div class="sec">Entries</div>${logs.length?logs.map(l=>`<div class="note">${esc(fillN(l))}</div>`).join(''):'<div class="note">Nothing written yet.</div>'}`,
  b=>{rnBind(b,()=>{const sc=b.scrollTop;openNotebook();const nb=$('shB');if(nb)nb.scrollTop=sc});b.querySelectorAll('[data-s]').forEach(x=>x.addEventListener('click',()=>{if(P.sp<1)return;P.sp--;P.sk[x.dataset.s]=skLv(x.dataset.s)+1;au.sfx('select');save();refreshHub();openNotebook()}));const w=b.querySelector('#nbWatch');if(w)w.addEventListener('click',()=>{au.sfx('ui');closeSheet();startCine(P.flags.c1_show?cineShow():CINE.measure,()=>toHub())})});
}
$('mNote').addEventListener('click',()=>{au.sfx('ui');openNotebook()});
$('mSet').addEventListener('click',()=>{au.sfx('ui');openSettings()});
function isApp(){try{return !!(navigator.standalone||matchMedia('(display-mode: standalone)').matches)}catch(e){return false}}
function openSettings(){
  const row=(k,t,d)=>`<div class="card"><div class="tx"><b>${t}</b><small>${d}</small></div><button class="btn ${SET[k]?'p':''}" data-k="${k}">${SET[k]?'On':'Off'}</button></div>`;
  sheet('Settings',row('sfx','Sound effects','Plays even with the silent switch on.')+row('mus','Music','Background tracks.')+row('fast','Fast text','Dialogue appears instantly.')+`<div class="card"><div class="tx"><b>Vibration</b><small>${vibOK()?'Short buzz when you land big hits or get hurt.':'This phone\'s browser does not allow it (iPhone blocks it).'}</small></div>${vibOK()?`<button class="btn ${SET.vib!==false?'p':''}" id="stV">${SET.vib!==false?'On':'Off'}</button>`:''}</div><div class="card"><div class="tx"><b>Fight buttons</b><small>Size of the buttons in fights.</small></div><div class="bcol">${['Normal','Big','Huge'].map((t,i)=>`<button class="btn ${(SET.btn==null?1:SET.btn)===i?'p':''}" data-bs="${i}">${t}</button>`).join('')}</div></div>`+`<div class="card"><div class="tx"><b>${BKX.set}${P&&P.kit?': '+BKX.kit[P.kit].n:''}</b><small>${P&&P.kit?'Chosen on the first day. It stays with him.':'You will pick it at the hub.'}</small></div></div><div class="card"><div class="tx"><b>${ADX.chT}</b><small>${ADX.chD}</small></div><div class="bcol">${ADX.chL.map((t,i)=>`<button class="btn ${chal().c===i?'p':''}" data-ch="${i}">${t}</button>`).join('')}</div></div>`+(isApp()?'':fsOK()?`<div class="card"><div class="tx"><b>Fullscreen</b><small>Hide the browser bars.</small></div><button class="btn ${fsOn()?'p':''}" id="stF">${fsOn()?'On':'Off'}</button></div>`:`<div class="card"><div class="tx"><b>Fullscreen</b><small>This phone doesn't let pages go fullscreen. Turning the phone sideways gives you more room.</small></div></div>`)+
  `<div class="card"><div class="tx"><b>${STX.scT}</b><small>${STX.scD}</small></div><div class="bcol"><button class="btn" id="stSC">${STX.scCopy}</button><button class="btn" id="stSL">${STX.scLoad}</button></div></div><div class="card"><div class="tx"><b>Chapters</b><small>Replay anything you've finished.</small></div><button class="btn" id="stC">Open</button></div><div class="card"><div class="tx"><b>Title screen</b><small>Your progress is saved.</small></div><button class="btn" id="stT">Go</button></div><div class="card"><div class="tx"><b>${CRT.t}</b><small>${CRT.d}</small></div><button class="btn" id="stCr">${CRT.b}</button></div><div class="card"><div class="tx"><b>Erase save</b><small>Starts over from nothing.</small></div><button class="btn" id="stE">Erase</button></div>`,
  b=>{b.querySelectorAll('[data-k]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.k;SET[k]=!SET[k];store.set('msr.set',SET);if(k==='smooth'){Q=SET.smooth?Math.min(Q,qTop()):QMAX;LOWFX=0;resize()}au.init();au.on();au.sfx('ui');openSettings()}));

    if($('stV'))$('stV').addEventListener('click',()=>{SET.vib=SET.vib===false;store.set('msr.set',SET);if(SET.vib)buzz(40);au.sfx('ui');openSettings()});
    b.querySelectorAll('[data-bs]').forEach(x=>x.addEventListener('click',()=>{SET.btn=+x.dataset.bs;store.set('msr.set',SET);padSize();au.sfx('ui');openSettings()}));
    b.querySelectorAll('[data-ch]').forEach(x=>x.addEventListener('click',()=>{SET.ch=+x.dataset.ch;store.set('msr.set',SET);au.sfx('ui');openSettings()}));
    $('stC').addEventListener('click',()=>{closeSheet();openChapters()});
    $('stSC').addEventListener('click',()=>saveCodeOut());$('stSL').addEventListener('click',()=>saveCodeIn());
    $('stT').addEventListener('click',()=>{closeSheet();toTitle()});
    $('stCr').addEventListener('click',()=>openCredits());
    if($('stF'))$('stF').addEventListener('click',()=>{fsToggle();setTimeout(()=>{closeSheet()},300)});
    $('stE').addEventListener('click',e=>{const t=e.currentTarget;if(t.dataset.s){store.del(SKEY);if(cloud)cloud.delete().catch(()=>{});P=null;closeSheet();toTitle()}else{t.dataset.s=1;t.textContent='Sure?'}});});
}


/* ================= BOSS INTRO =================
   Like D4: the fight freezes, the camera swings to the boss and zooms in, black bars slide in,
   and a big name card shows who this is. Tap to skip. Shorter the second time you meet them. */
function biStart(b,name,title,drops,seen){
  const L=SET.fast||seen?1.7:3.0;
  B.intro={b,name,title,drops,t:0,L,roar:0,cx:B.cam.x,cy:B.cam.y};
  B.banner=null;$('banner').style.opacity=0;atkHeld=false;joy.id=null;$('kAtk').classList.remove('on');
  document.body.classList.add('bintro');
}
function biEnd(){const I=B&&B.intro;if(!I)return;B.intro=null;B.zm=1;document.body.classList.remove('bintro');
  if(B.p){B.p.inv=Math.max(B.p.inv||0,.6)}if(I.b&&I.b.hp>0)I.b.t=Math.min(I.b.t,.9);B.shake=Math.max(B.shake,.35)}
function biTick(rdt){const I=B.intro,b=I.b;
  if(!cbFor(b)&&(I.w=(I.w||0)+rdt)<3){hudUpdate();return} // the reveal waits until the boss's real body has loaded
  I.t+=rdt;const t=I.t,L=I.L;
  // camera: swing to the boss, hold, swing back to Ren for the last part
  const back=Math.max(0,(t-(L-.45))/.45),go=Math.min(1,t/.45),e=x=>x*x*(3-2*x);
  const fx=b.x,fy=b.y-(b.r||30)*1.2,px=B.p.x,py=B.p.y-30;
  const tx=px+(fx-px)*e(go)*(1-e(back)),ty=py+(fy-py)*e(go)*(1-e(back));
  B.cam.x+=(tx-B.cam.x)*Math.min(1,rdt*7);B.cam.y+=(ty-B.cam.y)*Math.min(1,rdt*7);
  B.zm=1+.32*e(go)*(1-e(back));
  if(!I.roar&&t>.35){I.roar=1;au.sfx('bossRoar');B.shake=.55;buzz([70,40,140]);ring(b.x,b.y-(b.r||30),(b.d&&b.d.bul)||'#ff6a4a',(b.r||30)*3)}
  b.flash=0;for(const f of B.fx){f.l-=rdt*.5}
  B.shake=Math.max(0,B.shake-rdt*1.6);
  if(t>=L)biEnd();
  hudUpdate();
}
function biDraw(){const I=B.intro;if(!I)return;const t=I.t,L=I.L,inA=Math.min(1,t/.35),outA=Math.min(1,Math.max(0,(L-t)/.35)),a=Math.min(inA,outA);
  g.save();g.setTransform(DPR,0,0,DPR,0,0);
  // letterbox bars
  const bh=Math.round(Math.min(H*.13,90)*a);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  // a person boss: their painted portrait slides in beside the name
  {const b=I.b,pid=b&&b.d&&b.d.draw==='person'&&b.d.cast;if(pid&&hasPort(pid)){const sl=1-Math.pow(1-Math.min(1,t/.5),3),land=W>H*1.1;
    const sz=land?Math.min(H*.86,W*.4,560):Math.min(W*.8,H*.38,560),px=land?W*.8+(1-sl)*W*.25:W/2+(1-sl)*W*.3,pb=land?H-bh+sz*.04:H*.68-Math.round(clamp(W*.11,34,64))-6;
    g.save();g.globalAlpha=a*sl;const gl=g.createRadialGradient(px,pb-sz*.5,0,px,pb-sz*.5,sz*.6);gl.addColorStop(0,hexA((b.d.bul)||'#ff5a3a',.22));gl.addColorStop(1,hexA((b.d.bul)||'#ff5a3a',0));g.fillStyle=gl;g.fillRect(px-sz,pb-sz*1.2,sz*2,sz*1.3);
    drawPortAt(pid,px,pb,sz,{flip:land});g.restore()}}
  // dark wash behind the card
  const cy=H*.68;let gr=g.createLinearGradient(0,cy-90,0,cy+70);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,`rgba(0,0,0,${.6*a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,cy-90,W,160);
  // name: slides up and settles, letters spread out a little over time
  const ct=Math.max(0,t-.3),pop=Math.min(1,ct/.35),ease=1-Math.pow(1-pop,3);
  if(ct>0){
    const fs=Math.round(clamp(W*.11,34,64));g.textAlign='center';g.textBaseline='alphabetic';
    g.globalAlpha=a*ease;
    const sp=Math.min(6,1+ct*2.2);try{g.letterSpacing=sp+'px'}catch(_){}
    g.font=`600 ${fs}px Spectral,Georgia,serif`;const nm=I.name.toUpperCase(),y=cy+(1-ease)*18;
    {const wd=g.measureText(nm).width+sp*nm.length;if(wd>W*.92)g.font=`600 ${Math.max(16,Math.floor(fs*W*.92/wd))}px Spectral,Georgia,serif`}// long names shrink to fit a narrow phone
    g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(nm,W/2,y);
    gr=g.createLinearGradient(0,y-fs,0,y);gr.addColorStop(0,'#fff4d6');gr.addColorStop(.6,'#f0c878');gr.addColorStop(1,'#b0702a');g.fillStyle=gr;g.fillText(nm,W/2,y);
    try{g.letterSpacing='0px'}catch(_){}
    // red lines that grow out from the middle
    const lw=Math.min(W*.42,260)*Math.min(1,ct/.5),ly=y+14,col=(I.b.d&&I.b.d.bul)||'#ff5a3a';
    gr=g.createLinearGradient(W/2-lw,0,W/2+lw,0);gr.addColorStop(0,hexA(col,0));gr.addColorStop(.5,hexA(col,.95));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(W/2-lw,ly,lw*2,2);g.fillRect(W/2-lw*.6,y-fs-10,lw*1.2,1);
    // diamond in the middle of the line
    g.fillStyle='#ffe2a8';g.beginPath();g.moveTo(W/2,ly-5);g.lineTo(W/2+5,ly+1);g.lineTo(W/2,ly+7);g.lineTo(W/2-5,ly+1);g.fill();
    if(I.title){g.globalAlpha=a*Math.min(1,Math.max(0,(ct-.2)/.35));g.font=`italic 400 ${Math.round(fs*.36)}px Spectral,Georgia,serif`;g.fillStyle='#e8dcc4';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(I.title,W/2,ly+30);g.fillText(I.title,W/2,ly+30)}
    if(I.drops){g.globalAlpha=a*Math.min(1,Math.max(0,(ct-.5)/.35));g.font=`600 ${Math.round(clamp(W*.035,12,15))}px "Barlow Condensed",sans-serif`;g.fillStyle='#ffb84a';g.strokeText(I.drops,W/2,ly+52);g.fillText(I.drops,W/2,ly+52)}
  }
  if(t>.6){g.globalAlpha=a*.55;g.font='500 12px "Barlow Condensed",sans-serif';g.textAlign='right';g.fillStyle='#ddd';g.fillText('Tap to skip',W-14,H-bh-10)}
  g.restore();g.globalAlpha=1;
}
/* ---- vibration on hits (phones that allow it; iPhone browsers don't) ---- */
let _bz=0;
function buzz(pat){try{if(SET.vib===false||!navigator.vibrate)return;const n=performance.now();if(n-_bz<70)return;_bz=n;navigator.vibrate(pat)}catch(e){}}
const vibOK=()=>typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
/* ---- button size for the fight pad (Settings) ---- */
const PADS=[1,1.1,1.22];
function padSize(){try{document.documentElement.style.setProperty('--padS',PADS[SET.btn==null?1:SET.btn]||1)}catch(e){}}
/* ---- credits: the character sprites are LPC art and their licences ask for the artists to be named ---- */
/*RELIC*/
/* Relic powers: every Mythical item carries one. State lives in B.rl for the current fight. */
function rlOn(){return GB().rl||{}}
function rlInit(){if(!B)return;B.rl={n:{},hist:[],ht:0,wake:[],wx:-999,wy:-999,tick:0,tg:null,tg2:null,tr:0,th:0,bw:3,lant:[],la:0,anc:3,pools:[],casts:0,strikes:[],fogT:0,fogCd:0,clouds:[],clkCd:0,ghost:null,ch:[],chCd:0,snap:null,heat:0,ovT:0,ovK:0,bellCd:0,bells:[],keyCd:2,tears:[],waves:[]}}
function rlDps(){return atk()*dmv('patk',1)*(1.6+.5*Math.min(8,P.tier||0))}
function rlHitAll(x,y,r,dmg,kb,stun){for(const e of B.live.slice()){if(e.hp<=0)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<r+e.r){hitEnemy(e,dmg,Math.atan2(e.y-y,e.x-x),e.boss?Math.min(kb,40):kb);if(stun)e.stun=Math.max(e.stun||0,e.boss?Math.min(.35,stun):stun)}}}
function rlC(k){B.rl.n[k]=(B.rl.n[k]||0)+1}
function rlMul(e){return e.frz>B.t?2:1}
function rlTick(dt){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  for(const k of ['fogCd','fogT','clkCd','chCd','bellCd','keyCd','ovT'])if(R[k]>0)R[k]-=dt;
  for(const a of [R.waves,R.bells])for(let i=a.length-1;i>=0;i--){a[i].t+=dt;if(a[i].t>=(a[i].l||.7))a.splice(i,1)}
  for(let i=R.tears.length-1;i>=0;i--){R.tears[i].t+=dt;if(R.tears[i].t>.8)R.tears.splice(i,1)}
  if(R.ghost){R.ghost.t-=dt;if(R.ghost.t<=0)R.ghost=null}
  if(R.snap){R.snap.t+=dt;if(R.snap.t>.45)R.snap=null}
  if(B.ended||p.hp<=0)return;
  R.tick+=dt;const pulse=R.tick>=.5;if(pulse)R.tick-=.5;const D=rlDps();
  // Gannet's Clock: remember the last 2 seconds
  if(on.clock){R.ht+=dt;if(R.ht>=.1){R.ht=0;R.hist.push({x:p.x,y:p.y,hp:p.hp});if(R.hist.length>20)R.hist.shift()}}
  // Tidewalker's Wake
  if(on.wake&&Math.hypot(p.x-R.wx,p.y-R.wy)>20){R.wx=p.x;R.wy=p.y;R.wake.push({x:p.x,y:p.y,t:0,a:rnd(0,6.28)})}
  for(let i=R.wake.length-1;i>=0;i--){R.wake[i].t+=dt;if(R.wake[i].t>=2)R.wake.splice(i,1)}
  if(pulse&&R.wake.length)for(const e of B.live.slice()){if(e.hp<=0)continue;for(const w of R.wake)if(Math.hypot(e.x-w.x,e.y-w.y)<34+e.r){e.slw=.7;rlC('wake');hitEnemy(e,D*.3,0,.01,false);break}}
  // Lamplighter's Tether: the basic attack is a beam
  if(on.teth&&atkHeld){let t=R.tg;if(!t||t.hp<=0||dist(p,t)>440){const n=nearest(p,400);if(n!==t)R.tr=0;t=R.tg=n}
    if(t){R.tr+=dt;R.th-=dt;if(R.th<=0){R.th=.15;rlC('teth');const m=1+Math.min(1.5,R.tr*.45),d=D*.15*m;hitEnemy(t,d,angTo(p,t),10);let t2=null,bd=230;for(const o of B.live){if(o===t||o.hp<=0)continue;const dd=dist(t,o);if(dd<bd){bd=dd;t2=o}}R.tg2=t2;if(t2&&t2.hp>0)hitEnemy(t2,d*.5,angTo(t,t2),6,false);if(Math.random()<.12)au.sfx('bolt')}}}
  else if(on.teth){R.tg=null;R.tg2=null;R.tr=Math.max(0,R.tr-dt*2)}
  // Breakwater Plate
  if(on.brk){R.bw+=dt;if(R.bw>=6){let n=0;for(const e of B.live)if(e.hp>0&&dist(p,e)<170)n++;if(n){R.bw=0;rlC('brk');rlHitAll(p.x,p.y,180,D*2,260,1);R.waves.push({x:p.x,y:p.y,t:0,l:.6,r:190,col:'#d8ecff',k:'slam'});fxS('shock',p.x,p.y,{l:.55,sc:1.9,sy:.6,f0:3,a:.5});fxS('crack',p.x,p.y+6,{l:.6,sc:1.4,sy:.6,a:.6});B.shake=Math.max(B.shake,.5);B.hitstop=Math.max(B.hitstop,.06);puff(p.x,p.y,'#cfd8e0',22);au.sfx('slam')}}}
  // Lantern Choir
  if(on.choir){R.la+=dt*2.4;for(let i=R.lant.length-1;i>=0;i--){R.lant[i]-=dt;if(R.lant[i]<=0)R.lant.splice(i,1)}const n=3+R.lant.length;
    for(let i=0;i<n;i++){const a=R.la+i/n*6.283,lx=p.x+Math.cos(a)*80,ly=p.y-20+Math.sin(a)*50;for(const e of B.live.slice()){if(e.hp<=0||e._lc>B.t)continue;if(Math.hypot(e.x-lx,e.y-e.r-ly)<22+e.r){e._lc=B.t+.45;rlC('choir');hitEnemy(e,D*.38,Math.atan2(e.y-p.y,e.x-p.x),50,false);puff(e.x,e.y-e.r,'#ffb35a',4)}}}}
  // Undertow Anchor
  if(on.anch){R.anc-=dt;if(R.anc<=0){let best=null,bc=0;for(const e of B.live){if(e.hp<=0)continue;let c=0;for(const o of B.live)if(o.hp>0&&dist(e,o)<150)c++;if(c>bc){bc=c;best=e}}if(best){R.anc=8;rlC('anch');R.pools.push({x:best.x,y:best.y,t:0,l:2.6,r:210,tk:.5});fxS('sig',best.x,best.y,{l:2.6,sc:1.6,sy:.55,f0:2,vr:.8,fi:.08,fo:.2,a:.35});au.sfx('wave')}else R.anc=1}}
  for(let i=R.pools.length-1;i>=0;i--){const w=R.pools[i];w.t+=dt;w.tk-=dt;
    for(const e of B.live){if(e.hp<=0)continue;const dx=w.x-e.x,dy=w.y-e.y,d=Math.hypot(dx,dy);if(d<w.r&&d>10){const f=(e.boss?.2:1)*Math.min(240,70+d*1.3)*dt;e.x+=dx/d*f;e.y+=dy/d*f}}
    if(w.tk<=0){w.tk=.5;for(const e of B.live.slice())if(e.hp>0&&dist(e,w)<w.r)hitEnemy(e,D*.2,0,.01,false)}
    if(w.t>=w.l){rlHitAll(w.x,w.y,140,D*2.6,140,.9);R.waves.push({x:w.x,y:w.y,t:0,l:.7,r:170,col:'#6ad8ff',k:'splash'});fxS('shock',w.x,w.y,{l:.6,sc:1.4,sy:.6,f0:3,a:.5});puff(w.x,w.y,'#9fe6ff',26);B.shake=Math.max(B.shake,.4);au.sfx('explode');R.pools.splice(i,1)}}
  // Stormglass Crown strikes
  for(let i=R.strikes.length-1;i>=0;i--){const s=R.strikes[i];if(s.d>0){s.d-=dt;continue}if(!s.done){s.done=1;rlC(s.ax?'thunder':'crown');fxS('zap',s.e.hp>0?s.e.x:s.x,(s.e.hp>0?s.e.y:s.y)-30,{l:.32,sc:.7,f0:2,a:.6});if(s.e.hp>0){s.x=s.e.x;s.y=s.e.y;hitEnemy(s.e,D*1.8,0,.01);s.e.stun=Math.max(s.e.stun||0,s.e.boss?.4:1.2)}if(s.ax)rlHitAll(s.x,s.y,90,D*.7,60,0);puff(s.x,s.y,'#e8f6ff',10);B.shake=Math.max(B.shake,.3)}s.t+=dt;if(s.t>.4)R.strikes.splice(i,1)}
  // Fogwalker's Veil clouds
  for(let i=R.clouds.length-1;i>=0;i--){const c=R.clouds[i];c.t+=dt;if(c.t>=c.l){R.clouds.splice(i,1);continue}if(pulse)for(const e of B.live.slice())if(e.hp>0&&dist(e,c)<c.r+e.r){e.slw=.7;hitEnemy(e,D*.15,0,.01,false)}}
  // Warden's Chain: drop dead links
  if(R.ch.length)R.ch=R.ch.filter(o=>o.hp>0);
  // Saltgate Furnace
  if(on.furn){if(R.ovT>0){R.ovK-=dt;if(R.ovK<=0){R.ovK=.5;rlHitAll(p.x,p.y,135,D*.45,30,0)}if(Math.random()<dt*14)puff(p.x+rnd(-60,60),p.y+rnd(-20,10),'#ff8a3a',1)}else{if(atkHeld)R.heat+=dt*5;if(R.heat>=100){rlC('furn');R.heat=0;R.ovT=5;R.ovK=0;R.waves.push({x:p.x,y:p.y,t:0,l:.5,r:150,col:'#ff8a3a',k:'slam'});addNum(p.x,p.y-90,ASC.loot.RELIC.furn.n,'#ffb36a',1);au.sfx('awaken')}}}
  // Ninth Floor Key
  if(on.key&&!(R.keyCd>0)){let th=false;for(const e of B.live)if(e.hp>0&&dist(p,e)<70+e.r){th=true;break}if(!th)for(const b of B.eb)if(Math.hypot(b.x-p.x,b.y-(p.y-20))<60){th=true;break}
    if(th){let bx=p.x,by=p.y,bs=-1;for(let i=0;i<16;i++){const a=i/16*6.283,x=clamp(p.x+Math.cos(a)*240,60,AW-60),y=clamp(p.y+Math.sin(a)*200,80,AH-40);let m=1e9;for(const e of B.live)if(e.hp>0)m=Math.min(m,Math.hypot(e.x-x,e.y-y));for(const b of B.eb)m=Math.min(m,Math.hypot(b.x-x,b.y-y)*1.5);if(m>bs){bs=m;bx=x;by=y}}
      rlC('key');R.keyCd=5;fxS('vort',p.x,p.y-20,{l:.4,sc:.6,vr:-6,f0:2,a:.5});fxS('vort',bx,by-20,{l:.4,sc:.6,vr:6,f0:2,a:.5,dl:.05});R.tears.push({x:p.x,y:p.y,t:0},{x:bx,y:by,t:0});rlHitAll(p.x,p.y,120,D*1.4,160,.5);p.x=bx;p.y=by;p.inv=Math.max(p.inv||0,.35);au.sfx('blink')}}
}
function rlHurtPre(){const R=B&&B.rl;if(!R)return false;const on=rlOn(),p=B.p;
  if(on.fog&&!(R.fogCd>0)){rlC('fog');R.fogCd=8;R.fogT=1.2;p.inv=1.2;R.clouds.push({x:p.x,y:p.y,t:0,l:3.5,r:110});puff(p.x,p.y-30,'#cfe2ee',24);addNum(p.x,p.y-80,ASC.loot.RELIC.fog.n,'#cfe2ee',1);au.sfx('blink');return true}
  return false}
function rlHurtPost(dmg){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  if(on.brk)R.bw+=1.5;
  if(on.clock&&!(R.clkCd>0)&&R.hist.length>=10&&(dmg>=p.max*.12||p.hp<=p.max*.2)){const h=R.hist[0];R.clkCd=15;rlC('clock');R.ghost={pts:R.hist.map(o=>({x:o.x,y:o.y})).concat([{x:p.x,y:p.y}]),t:.9};p.x=h.x;p.y=h.y;p.hp=Math.max(p.hp,h.hp);p.inv=.9;R.hist=[];ring(p.x,p.y-30,'#ffe9a8',120);addNum(p.x,p.y-90,ASC.loot.RELIC.clock.n,'#ffe9a8',1);au.sfx('awaken')}}
function rlOnHit(e){const R=B&&B.rl;if(!R||R.busy)return;const on=rlOn();
  if(on.chain&&!e.chn&&!(R.chCd>0)&&e.hp>0){e.chn=1;R.ch.push(e);R.ch=R.ch.filter(o=>o.hp>0);
    if(R.ch.length>=4){rlC('chain');const L=R.ch;let cx=0,cy=0;for(const o of L){cx+=o.x;cy+=o.y}cx/=L.length;cy/=L.length;R.snap={pts:L.map(o=>({x:o.x,y:o.y-o.r})),cx,cy:cy-20,t:0};fxS('zap',cx,cy-20,{l:.34,sc:.8,f0:2,a:.55});R.busy=1;
      for(const o of L.slice()){o.chn=0;if(o.hp<=0)continue;if(!o.boss){o.x+=(cx-o.x)*.65;o.y+=(cy-o.y)*.65}hitEnemy(o,rlDps()*1.6,0,.01);o.stun=Math.max(o.stun||0,o.boss?.3:1)}
      R.busy=0;R.ch=[];R.chCd=1;ring(cx,cy,'#c9d2da',140);B.shake=Math.max(B.shake,.35);au.sfx('tslam')}}}
function rlOnKill(e){const R=B&&B.rl;if(!R)return;const on=rlOn();
  if(on.choir&&R.lant.length<3)R.lant.push(5);
  if(on.bell&&!(R.bellCd>0)){rlC('bell');R.bellCd=.5;fxS('pulse',e.x,e.y-e.r,{l:.5,sc:1.1,a:.45});R.bells.push({x:e.x,y:e.y,t:0,l:.8});for(const o of B.live){if(o.hp<=0||o===e)continue;if(dist(o,e)<150){const s=o.boss?.35:1.4;o.stun=Math.max(o.stun||0,s);o.frz=B.t+s}}au.sfx('orb')}}
function rlOnCast(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  if(on.furn&&!(R.ovT>0))R.heat+=20;
  if(on.crown){R.casts++;if(R.casts%3===0){const c=B.live.filter(e=>e.hp>0&&dist(p,e)<540).sort((a,b)=>dist(p,a)-dist(p,b)).slice(0,5);c.forEach((e,i)=>R.strikes.push({e,x:e.x,y:e.y,d:i*.09,t:0,done:0}));if(c.length)au.sfx('bolt')}}}
function rlZig(x1,y1,x2,y2,amp,n){const nx=-(y2-y1),ny=x2-x1,l=Math.hypot(nx,ny)||1;g.beginPath();g.moveTo(x1,y1);for(let i=1;i<n;i++){const f=i/n,o=(Math.random()*2-1)*amp*Math.sin(f*Math.PI);g.lineTo(x1+(x2-x1)*f+nx/l*o,y1+(y2-y1)*f+ny/l*o)}g.lineTo(x2,y2);g.stroke()}
function rlTx(n,col,x,y,w,h,rot,al,add){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;g.save();if(add!==false)g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(t,-w/2,-h/2,w,h);g.restore()}
/* a stretched texture from (x1,y1) to (x2,y2), h thick */
function rlTxLine(n,col,x1,y1,x2,y2,h,al){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;const d=Math.hypot(x2-x1,y2-y1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));g.drawImage(t,0,-h/2,d,h);g.restore()}
function rlDrawUnder(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // wake: charged water rings on the ground
  for(const w of R.wake){const f=w.t/2,a=(1-f)*.85;g.fillStyle=hexA('#2aa8d8',a*.4);g.beginPath();g.ellipse(w.x,w.y,30+f*16,12+f*7,0,0,6.283);g.fill();g.strokeStyle=hexA('#8ff0ff',a);g.lineWidth=2.5;g.stroke();g.strokeStyle=hexA('#e8fbff',a*.6);g.lineWidth=1.2;g.beginPath();g.ellipse(w.x,w.y,16+f*10,6+f*4,0,0,6.283);g.stroke();
    if(Math.random()<.05){g.strokeStyle=hexA('#e8fbff',a);g.lineWidth=1.2;rlZig(w.x-14,w.y,w.x+14,w.y+rnd(-4,4),5,4)}
    rlTx('circle_05','#2aa8d8',w.x,w.y,70,28,0,a*.5);if(((T*12+w.a*5)|0)%3===0)rlTx('spark_07','#bff3ff',w.x,w.y-2,60,22,w.a*.3,a*.8)}
  // whirlpools
  for(const w of R.pools){const f=Math.min(1,w.t/.3),sh=w.t>w.l-.25?(w.l-w.t)/.25:1;g.save();g.translate(w.x,w.y);g.scale(1,.5);
    g.fillStyle=hexA('#0b3550',.45*f*sh);g.beginPath();g.arc(0,0,w.r*f,0,6.283);g.fill();
    g.lineWidth=3;for(let k=0;k<4;k++){g.strokeStyle=hexA(k%2?'#6ad8ff':'#d8f6ff',.55*f*sh);g.beginPath();const r0=w.r*f*(1-k*.2),a0=-w.t*(5+k*1.5)+k*1.6;g.arc(0,0,r0,a0,a0+3.4);g.stroke()}
    g.fillStyle=hexA('#020a10',.7*f);g.beginPath();g.arc(0,0,22+8*Math.sin(w.t*9),0,6.283);g.fill();
    rlTx('twirl_01','#6ad8ff',0,0,w.r*2.3*f,w.r*2.3*f,-w.t*6,.7*f*sh);rlTx('twirl_01','#e8fbff',0,0,w.r*1.4*f,w.r*1.4*f,-w.t*9+2,.45*f*sh);g.restore()}
  // fog clouds
  for(const c of R.clouds){const a=Math.min(1,c.t/.25)*Math.min(1,(c.l-c.t)/.6);for(let k=0;k<4;k++){const an=k*1.57+c.t*.3;rlTx(k%2?'smoke_04':'smoke_07',k%2?'#cfe2ee':'#9fb8c8',c.x+Math.cos(an)*c.r*.35,c.y-10+Math.sin(an)*c.r*.15,c.r*1.5,c.r*1.0,an,.35*a,false)}for(let k=0;k<6;k++){const an=k*1.05+c.t*.4;g.fillStyle=hexA(k%2?'#cfe2ee':'#9fb8c8',.16*a);g.beginPath();g.ellipse(c.x+Math.cos(an)*c.r*.45,c.y+Math.sin(an)*c.r*.22,c.r*.55,c.r*.3,0,0,6.283);g.fill()}}
  // ground waves (slams, splashes)
  for(const w of R.waves){const f=w.t/w.l,r=w.r*(.2+.8*Math.sqrt(f));g.save();g.translate(w.x,w.y);g.scale(1,.5);g.strokeStyle=hexA(w.col,(1-f)*.9);g.lineWidth=10*(1-f)+2;g.beginPath();g.arc(0,0,r,0,6.283);g.stroke();g.strokeStyle=hexA('#ffffff',(1-f)*.6);g.lineWidth=2;g.beginPath();g.arc(0,0,r*.82,0,6.283);g.stroke();
    if(w.k==='slam'&&f<.5){rlTx('scorch_01',w.col,0,0,w.r*1.6*Math.sqrt(f*2),w.r*1.6*Math.sqrt(f*2),0,(1-f*2)*.6);rlTx('dirt_03','#d8c8a8',0,-10,w.r*1.2*Math.sqrt(f*2),w.r*1.2*Math.sqrt(f*2),f*2,(1-f*2)*.5,false)}
    if(w.k==='slam'){g.strokeStyle=hexA(w.col,(1-f)*.7);g.lineWidth=3;for(let k=0;k<8;k++){const a=k*.785+.3;g.beginPath();g.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);g.lineTo(Math.cos(a+.1)*r*.6,Math.sin(a+.1)*r*.6);g.lineTo(Math.cos(a-.05)*r*.9,Math.sin(a-.05)*r*.9);g.stroke()}}g.restore()}
  // bell ripples
  for(const b of R.bells){const f=b.t/b.l;if(f<.35)rlTx('star_08','#e8fbff',b.x,b.y-30,90*(1-f*2),90*(1-f*2),0,1-f/.35);g.save();g.translate(b.x,b.y);g.scale(1,.5);for(let k=0;k<3;k++){const ff=f-k*.15;if(ff>0)rlTx('circle_02','#bfe9ff',0,0,150*ff/.36*2,150*ff/.36*2,0,(1-ff)*.6)}g.restore();for(let k=0;k<3;k++){const ff=f-k*.15;if(ff<=0)continue;g.save();g.translate(b.x,b.y);g.scale(1,.5);g.strokeStyle=hexA('#bfe9ff',(1-ff)*.7);g.lineWidth=2;g.beginPath();g.arc(0,0,150*ff,0,6.283);g.stroke();g.restore()}}
  // furnace: heat gauge at the feet, burning ring while hot
  if(on.furn){g.save();g.translate(p.x,p.y);g.scale(1,.42);
    if(R.ovT>0){const fl=.75+.25*Math.sin(T*22);rlTx('fire_01','#ff6a1a',0,0,300,300,T*.8,.35*fl);for(let k=0;k<10;k++){const a=k*.628+T*.6;g.save();g.scale(1,1/.42);rlTx('flame_02',k%2?'#ffb04a':'#ff7a2a',Math.cos(a)*135,Math.sin(a)*135*.42-18,34,46+10*Math.sin(T*18+k),0,.85*fl);g.restore()}g.fillStyle=hexA('#ff6a1a',.14*fl);g.beginPath();g.arc(0,0,135,0,6.283);g.fill();g.strokeStyle=hexA('#ffb35a',.75*fl);g.lineWidth=4;g.setLineDash([18,10]);g.lineDashOffset=-T*80;g.beginPath();g.arc(0,0,135,0,6.283);g.stroke();g.setLineDash([])}
    else if(R.heat>0){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=7;g.beginPath();g.arc(0,0,40,0,6.283);g.stroke();g.strokeStyle=R.heat>75?'#ff6a1a':'#ffb35a';g.lineWidth=5;g.beginPath();g.arc(0,0,40,-1.57,-1.57+6.283*R.heat/100);g.stroke()}
    g.restore()}
  // breakwater: charge mark
  if(on.brk&&R.bw>=4.5){g.save();g.translate(p.x,p.y);g.scale(1,.42);g.strokeStyle=hexA('#d8ecff',.25+.25*Math.sin(T*10));g.lineWidth=3;g.beginPath();g.arc(0,0,48,0,6.283);g.stroke();g.restore()}
  g.restore()}
function rlDrawTop(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // frozen enemies
  for(const e of B.live)if(e.frz>B.t&&e.hp>0){const a=Math.min(1,(e.frz-B.t)*2);g.fillStyle=hexA('#aee4ff',.32*a);g.strokeStyle=hexA('#e8fbff',.8*a);g.lineWidth=1.5;g.beginPath();const h=e.r*2.6,w=e.r*1.25;g.moveTo(e.x,e.y-h);g.lineTo(e.x+w,e.y-h*.62);g.lineTo(e.x+w*.8,e.y);g.lineTo(e.x-w*.8,e.y);g.lineTo(e.x-w,e.y-h*.55);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(e.x-w*.4,e.y-h*.8);g.lineTo(e.x+w*.2,e.y-h*.3);g.stroke()}
  // chains: links from Ren to each hooked enemy
  if(R.ch.length){g.lineWidth=2.2;for(const e of R.ch){if(e.hp<=0)continue;const x1=p.x,y1=p.y-26,x2=e.x,y2=e.y-e.r,d=Math.hypot(x2-x1,y2-y1),n=Math.max(3,Math.floor(d/16)),a=Math.atan2(y2-y1,x2-x1),sag=Math.min(40,d*.12);
    rlTx('flare_01','#e8eef4',x2,y2,40,40,0,.7);for(let i=0;i<n;i++){const f=(i+.5)/n,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f+Math.sin(f*Math.PI)*sag;g.strokeStyle=i%2?'rgba(200,210,220,.85)':'rgba(140,150,160,.85)';g.save();g.translate(x,y);g.rotate(a+(i%2?1.57:0)*.0);g.beginPath();g.ellipse(0,0,i%2?6:5,i%2?2.5:3.5,0,0,6.283);g.stroke();g.restore()}}}
  if(R.snap){const s=R.snap,f=s.t/.45;g.strokeStyle=hexA('#e8eef4',1-f);g.lineWidth=4;for(const q of s.pts){g.beginPath();g.moveTo(q.x+(s.cx-q.x)*Math.min(1,f*3),q.y+(s.cy-q.y)*Math.min(1,f*3));g.lineTo(s.cx,s.cy);g.stroke()}}
  // tether beam
  if(on.teth&&R.tg&&R.tg.hp>0&&atkHeld){const t=R.tg,x1=p.x,y1=p.y-24,x2=t.x,y2=t.y-t.r,m=Math.min(1,R.tr/3.3);g.globalCompositeOperation='lighter';
    g.strokeStyle=hexA('#5fc8ff',.4);g.lineWidth=14+12*m;rlZig(x1,y1,x2,y2,4,6);g.strokeStyle=hexA('#bff0ff',.85);g.lineWidth=4+3*m;rlZig(x1,y1,x2,y2,9+6*m,9);g.strokeStyle='#ffffff';g.lineWidth=1.4;rlZig(x1,y1,x2,y2,5,9);
    g.fillStyle=hexA('#bff0ff',.5);g.beginPath();g.arc(x2,y2,10+8*m+Math.random()*4,0,6.283);g.fill();
    rlTxLine('trace_03','#5fc8ff',x1,y1,x2,y2,40+30*m,.55);rlTxLine('spark_07',(T*30|0)%2?'#e8fbff':'#bff0ff',x1,y1,x2,y2,34+26*m,1);rlTxLine('spark_07','#7fe6ff',x2,y2,x1,y1,24+14*m,.6);
    rlTx('star_08','#ffffff',x2,y2,60+40*m,60+40*m,T*3,.9);rlTx('spark_02','#bff3ff',x2,y2,70+30*m,70+30*m,(T*20|0)*1.3,.8);rlTx('flare_01','#bff0ff',x1,y1,50,50,0,.8);
    const t2=R.tg2;if(t2&&t2.hp>0){g.strokeStyle=hexA('#9fefff',.7);g.lineWidth=2;rlZig(x2,y2,t2.x,t2.y-t2.r,10,7);rlTxLine('spark_07','#9fefff',x2,y2,t2.x,t2.y-t2.r,26,.8);rlTx('star_06','#e8fbff',t2.x,t2.y-t2.r,44,44,0,.8)}g.globalCompositeOperation='source-over'}
  // lanterns
  if(on.choir){const n=3+R.lant.length;for(let i=0;i<n;i++){const a=R.la+i/n*6.283,x=p.x+Math.cos(a)*80,y=p.y-20+Math.sin(a)*50-18,fl=.8+.2*Math.sin(T*13+i*2);
    g.globalCompositeOperation='lighter';g.fillStyle=hexA('#ff9a3a',.22*fl);g.beginPath();g.arc(x,y,18,0,6.283);g.fill();g.globalCompositeOperation='source-over';rlTx('flare_01','#ffb04a',x,y,70*fl,70*fl,0,.8);rlTx('flame_02','#ffd27a',x,y-14,14,22*fl,0,.7);
    g.fillStyle='#3a2a1a';g.fillRect(x-5,y-9,10,2);g.fillRect(x-4,y+6,8,2);g.fillStyle=hexA('#ffd27a',.9*fl);g.fillRect(x-4,y-7,8,13);g.fillStyle='#fff4d0';g.beginPath();g.ellipse(x,y,2,3.5*fl,0,0,6.283);g.fill();
    g.strokeStyle='rgba(60,40,20,.8)';g.lineWidth=1;g.strokeRect(x-4,y-7,8,13)}}
  // lightning strikes from the sky
  for(const s of R.strikes){if(s.d>0||!s.done)continue;const f=s.t/.4;g.globalCompositeOperation='lighter';g.strokeStyle=hexA('#8fd8ff',.5*(1-f));g.lineWidth=12;rlZig(s.x,s.y-640,s.x,s.y-10,22,10);g.strokeStyle=hexA('#ffffff',1-f);g.lineWidth=3;rlZig(s.x,s.y-640,s.x,s.y-10,26,12);
    g.fillStyle=hexA('#cfefff',.45*(1-f));g.beginPath();g.ellipse(s.x,s.y,60*(1-f*.5),22*(1-f*.5),0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    rlTx(s.x%2<1?'spark_05':'spark_06','#e8fbff',s.x,s.y-320,140,660,0,1-f);rlTx('spark_06','#5fc8ff',s.x,s.y-320,240,660,0,.5*(1-f));rlTx('scorch_03','#9fe8ff',s.x,s.y-8,150*(.5+f),70*(.5+f),0,.7*(1-f));rlTx('star_09','#ffffff',s.x,s.y-20,120*(1-f),120*(1-f),0,1-f)}
  // seam tears
  for(const t of R.tears){const f=t.t/.8,h=80*(f<.2?f/.2:1),w=(f<.2?f/.2:1-((f-.2)/.8))*9;g.globalCompositeOperation='lighter';g.fillStyle=hexA('#b28cff',.35*(1-f));g.beginPath();g.ellipse(t.x,t.y-40,w*2.4+4,h*.6,0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    g.fillStyle=hexA('#14062a',.9*(1-f));g.beginPath();g.ellipse(t.x,t.y-40,w,h*.5,0,0,6.283);g.fill();g.strokeStyle=hexA('#e2d2ff',1-f);g.lineWidth=1.5;g.stroke();rlTx('trace_03','#b28cff',t.x,t.y-40,40,h*1.3,0,.8*(1-f));if(f<.3)rlTx('magic_03','#e2d2ff',t.x,t.y-40,100*(1-f),100*(1-f),f*4,1-f/.3)}
  // the path time ran back along
  if(R.ghost){const q=R.ghost.pts,a=R.ghost.t/.9;g.strokeStyle=hexA('#ffe9a8',.7*a);g.lineWidth=3;g.setLineDash([6,8]);g.beginPath();q.forEach((o,i)=>i?g.lineTo(o.x,o.y-20):g.moveTo(o.x,o.y-20));g.stroke();g.setLineDash([]);
    for(let i=0;i<q.length;i+=4){g.fillStyle=hexA('#ffe9a8',.25*a*(i/q.length));g.beginPath();g.ellipse(q[i].x,q[i].y-30,12,26,0,0,6.283);g.fill()}
    rlTx('twirl_01','#ffe9a8',p.x,p.y-30,120,120,a*14,.6*a);rlTx('light_01','#ffe9a8',p.x,p.y-30,150*(1.5-a),150*(1.5-a),0,.45*a);
    g.save();g.translate(p.x,p.y-90);g.strokeStyle=hexA('#ffe9a8',a);g.lineWidth=2.5;g.beginPath();g.arc(0,0,16,0,6.283);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(0,-11);g.moveTo(0,0);const ha=-a*12;g.lineTo(Math.cos(ha)*9,Math.sin(ha)*9);g.stroke();g.restore()}
  // fog form
  if(R.fogT>0){const a=Math.min(1,R.fogT/.4);rlTx('smoke_07','#dfeaf2',p.x,p.y-30,90,100,T*.7,.45*a,false);rlTx('smoke_04','#ffffff',p.x,p.y-34,70,80,-T,.3*a,false);for(let k=0;k<5;k++){const an=T*2+k*1.25;g.fillStyle=hexA('#dfeaf2',.22*a);g.beginPath();g.ellipse(p.x+Math.cos(an)*18,p.y-30+Math.sin(an)*22,22,16,0,0,6.283);g.fill()}}
  g.restore()}
/*RELICEND*/
/*ASX*/
/* New aspects: status effects (fire, frost, rot), strikes, holes, a hound, and risk/reward damage. State in B.rl.ax. */
function axS(){const R=B&&B.rl;if(!R)return null;if(!R.ax)R.ax={holes:[],rot:[],hc:0,stillT:0,lx:B.p.x,ly:B.p.y,sc:0,bloodT:0,hound:null,pk:0};return R.ax}
function asxMul(e){const as=asOn(),X=axS();let m=1;if(as.glass)m*=1.5;if(X){if(as.still)m*=1+Math.min(.8,X.stillT*.27);if(as.blood&&X.bloodT>0)m*=1.6}return m}
function asxTakenMul(){return asOn().glass?1.35:1}
function axDot(e,d){B._dot=1;try{hitEnemy(e,d,0,.01,false)}finally{B._dot=0}}
function asxOnHit(e){if(B._dot)return;const as=asOn(),X=axS();if(!X)return;
  if(as.ember){if(!(e.brn>0))rlC('ember');e.brn=3}
  if(as.venom){rlC('venom');e.psn=Math.min(10,(e.psn||0)+1);e.psT=4}
  if(as.frost&&e.hp>0){e.slw=Math.max(e.slw||0,1.2);e.chl=(e.chl||0)+1;if(e.chl>=5){rlC('frost');e.chl=0;const s=e.boss?.4:1.5;e.stun=Math.max(e.stun||0,s);e.frz=B.t+s;puff(e.x,e.y-e.r,'#cfefff',8);fxS('cring',e.x,e.y-e.r,{l:.35,sc:.45,f0:1,a:.5})}}
  if(as.thunder){X.hc++;if(X.hc>=10){X.hc=0;B.rl.strikes.push({e,x:e.x,y:e.y,d:0,t:0,done:0,ax:1})}}
  if(as.storm&&X.sc>=1){rlC('storm');X.sc=0;const p=B.p;B._dot=1;try{rlHitAll(p.x,p.y,160,rlDps()*1.5,120,.4)}finally{B._dot=0}B.rl.waves.push({x:p.x,y:p.y,t:0,l:.5,r:170,col:'#9fe0ff',k:'storm'});fxS('zap',p.x,p.y-24,{l:.36,sc:1,f0:2,a:.5});fxS('cring',p.x,p.y,{l:.4,sc:1.2,sy:.6,a:.4});X.zap={t:.3,pts:B.live.filter(o=>o.hp>0&&dist(o,p)<180).slice(0,8).map(o=>({x:o.x,y:o.y-o.r}))};au.sfx('bolt');B.shake=Math.max(B.shake,.25)}
  if(as.cull&&!e.boss&&e.hp>0&&e.hp<e.max*.15){rlC('cull');e.hp=0;fxS('xcut',e.x,e.y-e.r,{l:.3,sc:.6,a:.7});addNum(e.x,e.y-e.r*2-20,'✕','#ff8a8a',1);const p=B.p;if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.01)}}
function asxOnKill(e){const as=asOn(),X=axS();if(!X)return;
  if(as.ember&&e.brn>0){let n=0;for(const o of B.live)if(o!==e&&o.hp>0&&dist(o,e)<120){o.brn=3;n++}puff(e.x,e.y-e.r,'#ff8a3a',10);if(n)B.rl.waves.push({x:e.x,y:e.y,t:0,l:.4,r:120,col:'#ff8a3a',k:'fire'})}
  if(as.venom&&(e.psn||0)>=3&&X.rot.length<8)X.rot.push({x:e.x,y:e.y,t:0,l:3,r:90});
  if(as.grav&&X.holes.length<6&&rlC('grav')!==1)(fxS('vort',e.x,e.y,{l:2,sc:.7,sy:.6,vr:-4,f0:2,fi:.1,fo:.2,a:.35}),X.holes.push({x:e.x,y:e.y,t:0,l:2}))}
function asxOnCast(){xuOnCast();const as=asOn(),X=axS();if(!X)return;if(as.blood){const p=B.p,c=Math.round(p.max*.06);if(p.hp>c+1){p.hp-=c;addNum(p.x,p.y-60,'-'+c,'#d0384a')}X.bloodT=3;rlC('blood')}}
function asxTick(dt){const X=axS();if(!X||B.ended)return;const as=asOn(),p=B.p,D=rlDps();
  X.pk+=dt;const pulse=X.pk>=.5;if(pulse)X.pk-=.5;if(X.bloodT>0)X.bloodT-=dt;if(X.zap){X.zap.t-=dt;if(X.zap.t<=0)X.zap=null}
  // fire and rot ticks (these run whatever is worn, so effects already on enemies finish)
  if(pulse)for(const e of B.live.slice()){if(e.hp<=0)continue;if(e.brn>0)axDot(e,D*.13);if(e.hp>0&&e.psn>0)axDot(e,D*.032*e.psn)}
  for(const e of B.live){if(e.brn>0)e.brn-=dt;if(e.psT>0){e.psT-=dt;if(e.psT<=0)e.psn=0}}
  for(let i=X.rot.length-1;i>=0;i--){const c=X.rot[i];c.t+=dt;if(c.t>=c.l){X.rot.splice(i,1);continue}if(pulse)for(const e of B.live)if(e.hp>0&&dist(e,c)<c.r+e.r){e.psn=Math.min(10,(e.psn||0)+2);e.psT=4}}
  for(let i=X.holes.length-1;i>=0;i--){const h=X.holes[i];h.t+=dt;if(h.t>=h.l){X.holes.splice(i,1);continue}for(const e of B.live){if(e.hp<=0||e.boss)continue;const dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy);if(d<140&&d>8){const f=Math.min(200,40+(140-d)*1.6)*dt;e.x+=dx/d*f;e.y+=dy/d*f}}}
  // standing still
  const mv=Math.hypot(p.x-X.lx,p.y-X.ly);X.lx=p.x;X.ly=p.y;
  if(as.still){if((B.mvIn||0)>.15||!atkHeld)X.stillT=0;else{X.stillT+=dt;if(X.stillT>2&&!X.sn){X.sn=1;rlC('still')}}}
  if(as.storm&&X.sc<1)X.sc=Math.min(1,X.sc+mv/650);
  // the hound
  if(as.hound){let h=X.hound;if(!h)h=X.hound={x:p.x-40,y:p.y+10,tg:null,cd:0,face:1,run:0,bite:0};h.cd-=dt;h.bite=Math.max(0,h.bite-dt);
    if(!h.tg||h.tg.hp<=0||dist(h.tg,p)>520){h.tg=null;let bd=420;for(const e of B.live){if(e.hp<=0||e.spawnT>0)continue;const d=dist(e,h);if(d<bd&&dist(e,p)<480){bd=d;h.tg=e}}}
    let tx=p.x-50*(h.face||1),ty=p.y+12;if(h.tg){tx=h.tg.x-(h.tg.x>h.x?1:-1)*(h.tg.r+14);ty=h.tg.y}
    const dx=tx-h.x,dy=ty-h.y,d=Math.hypot(dx,dy),sp=h.tg?380:300;if(d>4){const s=Math.min(d,sp*dt);h.x+=dx/d*s;h.y+=dy/d*s;h.run+=s;if(Math.abs(dx)>2)h.face=dx>0?1:-1}
    if(h.tg&&dist(h,h.tg)<h.tg.r+26&&h.cd<=0){h.cd=.55;h.bite=.18;rlC('hound');hitEnemy(h.tg,D*.55,Math.atan2(h.tg.y-h.y,h.tg.x-h.x),70);h.face=h.tg.x>h.x?1:-1}}
  else X.hound=null}
function asxDrawUnder(){const X=axS();if(!X)return;const as=asOn(),p=B.p;g.save();
  for(const c of X.rot){const a=Math.min(1,c.t/.3)*Math.min(1,(c.l-c.t)/.5);for(let k=0;k<5;k++){const an=k*1.26+c.t*.5;g.fillStyle=hexA(k%2?'#7fbf3a':'#4f8a2a',.2*a);g.beginPath();g.ellipse(c.x+Math.cos(an)*c.r*.4,c.y+Math.sin(an)*c.r*.2,c.r*.5,c.r*.26,0,0,6.283);g.fill()}}
  for(const h of X.holes){const f=h.t/h.l,a=Math.min(1,h.t/.2)*Math.min(1,(h.l-h.t)/.3);g.save();g.translate(h.x,h.y);g.scale(1,.5);g.fillStyle=hexA('#05020a',.85*a);g.beginPath();g.arc(0,0,26,0,6.283);g.fill();g.strokeStyle=hexA('#a77bff',.7*a);g.lineWidth=2;for(let k=0;k<3;k++){const r=40+k*28,a0=-h.t*(4+k)+k*2;g.beginPath();g.arc(0,0,r*(1-f*.3),a0,a0+2.2);g.stroke()}g.restore()}
  if(as.still&&X.stillT>0){const m=Math.min(1,X.stillT/3);g.save();g.translate(p.x,p.y);g.scale(1,.42);g.strokeStyle=hexA('#ffe28a',.3+.6*m);g.lineWidth=2+4*m;g.beginPath();g.arc(0,0,34+12*m,0,6.283);g.stroke();g.restore()}
  for(const e of B.live)if(e.chl>0&&e.hp>0&&!(e.frz>B.t)){g.save();g.translate(e.x,e.y);g.scale(1,.4);g.strokeStyle=hexA('#aee4ff',.25+.12*e.chl);g.lineWidth=3;g.beginPath();g.arc(0,0,e.r*1.3,0,6.283);g.stroke();g.restore()}
  g.restore()}
function asxDrawTop(){const X=axS();if(!X)return;const as=asOn(),p=B.p;g.save();
  // burning and rotting enemies
  for(const e of B.live){if(e.hp<=0)continue;const top=e.y-e.r*2.2;
    if(e.brn>0){g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const x=e.x+(k-1)*e.r*.55,fl=.7+.3*Math.sin(T*18+k*2+e.ph),h=e.r*(1.2+.6*fl);g.fillStyle=hexA(k===1?'#ffd27a':'#ff7a2a',.85*fl);g.beginPath();g.moveTo(x-8,top+e.r*.9);g.quadraticCurveTo(x-5,top+e.r*.9-h*.6,x,top+e.r*.9-h);g.quadraticCurveTo(x+6,top+e.r*.9-h*.6,x+8,top+e.r*.9);g.closePath();g.fill()}g.globalCompositeOperation='source-over'}
    if(e.psn>0){for(let k=0;k<Math.min(4,1+(e.psn>>2));k++){const t=(T*.8+k*.27+e.ph)%1;g.fillStyle=hexA('#9fe05a',.75*(1-t));g.beginPath();g.arc(e.x+Math.sin(k*2.1+e.ph)*e.r*.6,top-t*26,3+k%2,0,6.283);g.fill()}if(e.psn>=5){g.fillStyle='#bff07a';g.font='600 13px sans-serif';g.textAlign='center';g.fillText(e.psn,e.x+e.r+8,top)}}}
  // storm charge and its ring
  if(as.storm&&X.sc>=1){for(let k=0;k<3;k++){const a=T*7+k*2.1;g.strokeStyle=hexA('#cfefff',.8);g.lineWidth=1.5;rlZig(p.x+Math.cos(a)*20,p.y-30+Math.sin(a)*24,p.x+Math.cos(a+.9)*26,p.y-30+Math.sin(a+.9)*28,5,3)}}
  if(X.zap){g.globalCompositeOperation='lighter';g.strokeStyle=hexA('#cfefff',X.zap.t/.3);g.lineWidth=2.5;for(const q of X.zap.pts)rlZig(p.x,p.y-28,q.x,q.y,10,6);g.globalCompositeOperation='source-over'}
  // blood price aura
  if(as.blood&&X.bloodT>0){const a=Math.min(1,X.bloodT);g.strokeStyle=hexA('#d0384a',.5*a);g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y-30,24+3*Math.sin(T*9),40,0,0,6.283);g.stroke()}
  // the lamp-hound
  const h=X.hound;if(h){const s=h.face,k=h.run*.09,bob=Math.sin(k)*2,bt=h.bite>0?1:0;g.save();g.translate(h.x,h.y);g.scale(s*1.35,1.35);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,2,26,7,0,0,6.283);g.fill();
    g.globalCompositeOperation='lighter';g.fillStyle=hexA('#ffb35a',.22);g.beginPath();g.ellipse(0,-18,34,22,0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    g.strokeStyle='#ffd27a';g.lineWidth=3.2;g.lineCap='round';for(let i=0;i<4;i++){const lx=(i<2?14:-12)+(i%2)*5,sw=Math.sin(k+i*Math.PI*.5)*7;g.beginPath();g.moveTo(lx,-14+bob);g.lineTo(lx+sw,0);g.stroke()}
    g.fillStyle='#ffd27a';g.beginPath();g.ellipse(0,-17+bob,20,8.5,0,0,6.283);g.fill();
    g.beginPath();g.moveTo(-18,-19+bob);g.quadraticCurveTo(-32,-30+bob+Math.sin(T*10)*3,-34,-24+bob);g.lineWidth=3;g.stroke();
    g.save();g.translate(20,-24+bob);g.rotate(bt?-.35:0);g.beginPath();g.ellipse(0,0,9,7,0,0,6.283);g.fill();g.beginPath();g.moveTo(5,-2);g.lineTo(16,0+bt*3);g.lineTo(5,4);g.fill();
    g.beginPath();g.moveTo(-4,-5);g.lineTo(-1,-15);g.lineTo(3,-5);g.fill();g.fillStyle='#fff8e0';g.beginPath();g.arc(4,-1.5,1.8,0,6.283);g.fill();g.restore();
    g.fillStyle='#fff4d0';g.globalAlpha=.6;g.beginPath();g.ellipse(2,-19+bob,10,3,0,0,6.283);g.fill();g.globalAlpha=1;g.restore()}
  g.restore()}
/*ASXEND*/
/*BK*/const BKX={kitT:'His knack',kitD:'Before the Registry, before anyone measured anything, there was one thing he could always do. Pick it carefully. This choice is for good.',kitC:'Pick the knack you want. It changes the next time you fight.',pick:'Pick',set:'Knack',setD:'Your own skill, outside the story ones.',setB:'Change',
kit:{blade:{n:'Stormblade',s:'Blade',d:'A sword made of lightning. He lunges at the nearest enemy, then cuts three times. Every cut throws a crackling wave forward, and the last one makes lightning jump between them. Every 7 seconds.'},
aegis:{n:'Aegis',s:'Aegis',d:'Four shields of light circle him for a few seconds. They block enemy shots and send lightning back at the shooter, cut anything that gets close, then fly out in a burst. Every 15 seconds.'},
comet:{n:'Comet',s:'Comet',d:'He jumps high, and nothing can touch him while he is up. He crashes down on the biggest crowd. The blast slows everything nearby and leaves the ground burning. Every 10 seconds.'}},
f:{bran:{fast:["Slow down. I haven't hit anything yet.","Was that all of them? I was still warming up.","{t}. My tea takes longer than that."],big:["What was that.","I'm standing behind you from now on.","Do that again and warn me first."],loot:["That's worth more than my house. Don't drop it.","Put that somewhere safe. Somewhere that isn't your pocket."]},
corin:{fast:["That isn't in your file.","The Registry timed you wrong. Or someone did."],big:["E-minus. Your papers say E-minus.","I'm going to have to write that down. I don't want to."],loot:["Warden stores don't issue things like that.","Where did you get that? Don't answer."]},
hanne:{fast:["Done already? I had a plan for that.","Remind me never to bet against you."],big:["Fraud Company, they call us. Look at you.","Do that again where the Registry can't see."],loot:["Can I hold it? No? Fair.","That's going to make someone jealous. Probably me."]},
isolde:{fast:["{t}. I counted.","Faster than last time. I'm still counting."],big:["That was a lot of numbers at once.","I'll need a bigger ledger."],loot:["Write down where you found that. Someone will ask.","That one has a history. You can feel it."]},
marrow:{fast:["Good. Don't let it make you careless.","Clean. Do it like that every time."],big:["Keep that one for when it counts.","Nobody in this company saw that. Understood?"],loot:["Don't flash it around. People talk.","Wear it. Don't show it off."]},
teo:{fast:["Oh. That's it? Good.","I didn't even get scared that time."],big:["Can you teach me that? You can't, can you.","My papers say E too. Mine don't do that."],loot:["That's nicer than anything I own.","Is it heavy? It looks heavy."]},
maren:{fast:["You're breathing hard. Sit when we're home.","That fast? Who taught you that?"],big:["{N}. What was that.","We'll talk about this at home."],loot:["Don't bring that to the table until it's clean."]},
pia:{fast:["Show-off. Do it again.","I blinked and it was over."],big:["Okay. Nobody saw that. I'm nobody.","You've been practising without me."],loot:["That's shiny. That's suspicious. I love it."]}},
h:{wex:{leg:["Bring that to me before you show it to anyone else.","I could sell that twice. Don't tell me where it came from."],myth:["Put it away. Slowly. People are looking.","I've seen one of those once. In a locked case."]},
pia:{leg:["You came back with something shiny. And all your fingers. Good."],myth:["That thing hums. Why does it hum?","Is that real? Don't answer. It is."]},
odile:{leg:["That isn't culvert junk. Where were you really?"],myth:["I won't ask. Keep it out of my ledger."]},
maren:{leg:["Wipe it before you bring it to the table."],myth:["Where did you get that? ... Fine. Eat first."]}}};/*BKEND*/
/*BKX*/
/* Starting skill (Ren's knack), people who react in and after fights, and suspicion that follows real power. */
function suspAdd(n){if(B&&B.witness&&!B.ended&&!B.seen){B.susp+=n*(1+.2*Math.min(5,+(P.flags&&P.flags.heat)||0))*(P.rk?.5:1);if(B.susp>=100){B.susp=100;wasSeen()}}}
const KITK=['blade','aegis','comet'],KITCD={blade:7,aegis:15,comet:10};
function kitPick(after,change){const cards=KITK.map(k=>{const t=BKX.kit[k];return `<div class="card"><div class="tx"><b>${t.n}</b><small>${t.d}</small></div><button class="btn ${P.kit===k?'p':''}" data-kit="${k}">${BKX.pick}</button></div>`}).join('');
  sheet(BKX.kitT,`<p style="color:var(--dim);margin:0 0 8px">${change?BKX.kitC:BKX.kitD}</p>${cards}`,b=>{b.querySelectorAll('[data-kit]').forEach(x=>x.addEventListener('click',()=>{P.kit=x.dataset.kit;save();au.sfx('unlock');closeSheet();if(after)after()}))})}
function kitOffer(){if(mode!=='hub'||!P)return;if(P.kit&&KITK.indexOf(P.kit)<0)P.kit=null;if(P.kit)return;if(!$('sheet').classList.contains('hide'))return;kitPick(null)}
const KITI={blade:'⚔',aegis:'⛨',comet:'☄'};
function kitBtn(){if(P&&P.kit&&KITK.indexOf(P.kit)<0)P.kit=null;let el=$('k_kit');if(!el){el=document.createElement('button');el.className='sk';el.id='k_kit';el.style.cssText='right:186px;bottom:-4px;border-color:rgba(255,214,140,.7)';el.innerHTML='<span><i>✧</i><b style="font-weight:600"></b></span>';el.addEventListener('pointerdown',e=>{e.preventDefault();useKit()});const k=$('k_skip');(k&&k.parentNode||document.body).appendChild(el)}
  el.classList.toggle('locked',!P||!P.kit);if(P&&P.kit){el.dataset.k=P.kit;el.querySelector('i').textContent=KITI[P.kit];el.querySelector('b').textContent=BKX.kit[P.kit].s}return el}
/* knack power grows with tier and level */
function kitPow(){const g=GB();return rlDps()*(1+.012*(P.level||P.lv||1))*.75*(1+(g.knk||0)/100)*(1+.12*(g.kl||0))*(B&&B.fmT>0?2.5:1)}
function kitDense(r){let best=null,bn=-1e9;for(const e of B.live){if(e.hp<=0)continue;let n=(e.boss?3:0)-Math.hypot(e.x-B.p.x,e.y-B.p.y)/160;for(const o of B.live)if(o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<r)n++;if(n>bn){bn=n;best=e}}return best}
function kitNew(){return {cd:0,max:0,arcs:[],sl:null,waves:[],aeT:0,sh:0,leap:null,crater:null,lift:0}}
function kitAim(){const p=B.p;let dx=B.mvX||0,dy=B.mvY||0;const n=nearest(p,520);if(n){dx=n.x-p.x;dy=n.y-p.y}else if(Math.hypot(dx,dy)<.2){dx=Math.cos(p.face||0);dy=Math.sin(p.face||0)}return Math.atan2(dy,dx)}
function kitChain(e,n,dmg){const K=B.kc;let from=e;const hit=new Set([e]);for(let i=0;i<n;i++){let best=null,bd=230;for(const o of B.live){if(o.hp<=0||hit.has(o))continue;const d=Math.hypot(o.x-from.x,o.y-from.y);if(d<bd){bd=d;best=o}}if(!best)break;hit.add(best);K.arcs.push({x0:from.x,y0:from.y-from.r,x:best.x,y:best.y-best.r,t:.18});hitEnemy(best,dmg,Math.atan2(best.y-from.y,best.x-from.x),30,false);from=best}}
function useKit(){if(!B||B.ended||B.paused||!P.kit||KITK.indexOf(P.kit)<0)return;if(!B.kc||B.kc.falls)B.kc=kitNew();const K=B.kc;if(K.cd>0||K.leap||K.sw){au.sfx('deny');return}
  const p=B.p,k=P.kit,tr=P.tier||0;K.cd=KITCD[k]*(1-Math.min(.3,tr*.025))*(1-GB().cdr/100)*(1-dmv('cdr',0))*(1-(GB().kcd||0)/100)*(1-.04*(GB().kl||0))*(guOn().tide?.7:1)*(umOn().clear?.7:1);K.max=K.cd;guKit();
  if(k==='blade'){const a=kitAim();const n=nearest(p,240);const lu=n?Math.max(0,Math.min(200,Math.hypot(n.x-p.x,n.y-p.y)-55)):50;const x0=p.x,y0=p.y,x1=clamp(p.x+Math.cos(a)*lu,40,AW-40),y1=clamp(p.y+Math.sin(a)*lu,60,AH-30);p.inv=Math.max(p.inv||0,.45);kitFx(x0,y0-26,'#9fe0ff',10,200);
    for(const e of B.live.slice()){if(e.hp<=0)continue;if(segDist(e.x,e.y,x0,y0,x1,y1)<40+e.r)hitEnemy(e,kitPow()*1.2,a,60)}K.glide={x0,y0,x1,y1,t:0,l:.16};K.dash={x0,y0,x1,y1,t:.3};vfxAdd({row:3,x:(x0+x1)/2,y:(y0+y1)/2-28,rot:a+.785,sc:2.3,l:.24});
    K.sw={a,ang:a-2.2,from:a-2.2,to:a-1.5,ph:'sum',t:0,l:.2,len:0,dir:1,n:0,max:3+(tr>=5?1:0),hist:[],hit:false,big:false,al:1};const hx=Math.cos(a)*22,hy=-30+Math.sin(a)*22;{fxS('cring',hx,hy,{l:.42,sc:.6,f1:3,vr:2.4,on:p,a:.5})}kitCirc({follow:1,dx:hx,dy:hy,r0:70,r1:14,l:.38,spd:9,col:'#9fe0ff',a:.55});kitCirc({follow:1,dx:hx,dy:hy,r0:10,r1:58,l:.42,spd:-7,col:'#9fe0ff',a:.4});kitCirc({follow:1,dx:0,dy:0,r0:40,r1:95,l:.5,spd:3,fl:.38,col:'#5fc8ff',a:.7});au.sfx('blink');au.sfx('sigil')}
  else if(k==='aegis'){K.aeT=6+tr*.3;K.aeM=K.aeT;K.zt=0;K.blk=0;kitCirc({follow:1,r0:20,r1:120,l:.5,spd:4,fl:.38,col:'#ffe9a8'});kitCirc({follow:1,dy:-30,r0:90,r1:30,l:.45,spd:-6,col:'#fff4c0'});au.sfx('halo');au.sfx('sigil');puff(p.x,p.y-30,'#ffe9a8',16)}
  else if(k==='comet'){let t=kitDense(150),x,y;if(t&&Math.hypot(t.x-p.x,t.y-p.y)<480){x=t.x;y=t.y}else{const a=kitAim();x=p.x+Math.cos(a)*260;y=p.y+Math.sin(a)*260}
    K.leap={x0:p.x,y0:p.y,x1:clamp(x,40,AW-40),y1:clamp(y,70,AH-30),t:0,l:.55};kitCirc({x:p.x,y:p.y,r0:30,r1:110,l:.5,spd:6,fl:.38,col:'#ffb35a'});kitCirc({x:p.x,y:p.y,r0:100,r1:20,l:.4,spd:-8,fl:.38,col:'#fff1c0'});kitCirc({x:K.leap.x1,y:K.leap.y1,r0:150,r1:150,l:.58,spd:2.5,fl:.4,col:'#ff8a3a',a:.8});au.sfx('dash');au.sfx('sigil')}
  bty('skill');B.skId='kit';rlOnCast();asxOnCast();suspAdd(28);abSeen(k);B.kitN=(B.kitN||0)+1;if(B.helper&&!B.mkA&&!(P.flags.mkAl&&P.flags.mkAl[B.helper.id+':'+k])&&P.flags.dynS&&P.flags.dynS[B.helper.id+':'+k]){B.mkA=1;const h=B.helper.id;(P.flags.mkAl=P.flags.mkAl||{})[h+':'+k]=1;setTimeout(()=>{if(B&&!B.ended)bark(h,MK.ally[k])},900)}else{bkSkill(1);setTimeout(()=>{if(B&&!B.ended)dynSay(k)},450)}}
const VFXI={};function vfxImg(k){const v=ASC.VFX&&ASC.VFX[k];if(!v)return null;let im=VFXI[k];if(!im){im=VFXI[k]=new Image();im.src=v.d}return im.complete&&im.naturalWidth?im:null}
function vfxDraw(k,row,fr,x,y,rot,sc,al,flip){const im=vfxImg(k),v=ASC.VFX&&ASC.VFX[k];if(!im||al<=0)return;fr=Math.max(0,Math.min(v.n-1,fr|0));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);g.rotate(rot);g.scale(flip?-sc:sc,sc);g.drawImage(im,fr*v.fw,row*v.fh,v.fw,v.fh,-v.fw/2,-v.fh/2,v.fw,v.fh);g.restore()}
/* Sharp slash crescent: white-hot cutting edge, thin blue body, soft outer glow. aT = tail angle, aH = head angle. */
function crescent(cx,cy,R,aT,aH,th,al,sy,sym){if(al<=.01||Math.abs(aH-aT)<.02)return;const n=28,sp=aH-aT;
  const wd=u=>sym?Math.pow(Math.sin(Math.PI*u),1.1):Math.pow(u,1.25)*(u>.86?1-Math.pow((u-.86)/.14,2)*.92:1);
  const shape=(k,edge)=>{g.beginPath();for(let i=0;i<=n;i++){const u=i/n,an=aT+sp*u,r=R+th*k*.25;g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}for(let i=n;i>=0;i--){const u=i/n,an=aT+sp*u,r=R-th*wd(u)*(edge?.3:k);g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}g.closePath();g.fill()};
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=Math.min(1,.2*al);g.fillStyle='#1f6cff';shape(2.2,0);
  g.globalAlpha=Math.min(1,.6*al);g.fillStyle='#4fb2ff';shape(1,0);
  g.globalAlpha=Math.min(1,.55*al);g.fillStyle='#bfeaff';shape(.6,0);
  g.globalAlpha=Math.min(1,al);g.fillStyle='#ffffff';shape(.3,1);
  g.restore()}
function vfxAdd(o){const K=B.kc;(K.vfx=K.vfx||[]).push(Object.assign({t:0,l:.22,sc:1,row:0,k:'sl',rot:0,al:1,fr0:0},o))}
function kitSlash(K,a,big,spin){const p=B.p,D=kitPow();let nH=0;
  for(const e of B.live.slice()){if(e.hp<=0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);let da=Math.atan2(dy,dx)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<(big?215:180)+e.r&&(spin||Math.abs(da)<1.4)){hitEnemy(e,D*(big?2.6:1.7),Math.atan2(dy,dx),big?240:90);fxR('slashHit',e.x,e.y-e.r,{big,rot:a+rnd(-.5,.5),n:nH++});kitFx(e.x,e.y-e.r,big?'#ffffff':'#bfeaff',big?8:4,260);e.stun=Math.max(e.stun||0,big?.6:.25);if(big)kitChain(e,3,D*.8)}}
  if(spin){for(let i=0;i<6;i++){const b=a+i*1.047;K.waves.push({x:p.x+Math.cos(b)*40,y:p.y-24+Math.sin(b)*40,a:b,v:800,d:0,max:380,w:105,hit:new Set(),big:true})}}
  else K.waves.push({x:p.x+Math.cos(a)*40,y:p.y-24+Math.sin(a)*40,a,v:950,d:0,max:540,w:big?120:85,hit:new Set(),big});
  B.shake=Math.max(B.shake,big?.45:.16);B.hitstop=Math.max(B.hitstop,big?.06:.02);if(big)K.flash=.12;if(big)fxR('bladeNova',p.x,p.y-18);au.sfx(big?'tslam':'slash');au.sfx('bolt')}
const REN_K=.95;
function renHd(an,fi,d){const H=ASC.REN&&ASC.REN.hd&&ASC.REN.hd[an];if(!H)return null;const n=H.length,i0=Math.max(0,Math.min(n-1,Math.floor(fi))),i1=Math.min(n-1,i0+1),t=Math.max(0,Math.min(1,fi-i0)),a=H[i0][d],b=H[i1][d]||a;if(!a)return null;return a.map((v,j)=>v+(b[j]-v)*t)}
/* the sword hand while a normal swing plays: follows the body frames exactly; backhands play the cut in reverse */
function renSwN(){return ASC.REN&&ASC.REN.fr&&ASC.REN.fr.swing?ASC.REN.fr.swing.length:4}
function renSwFi(S){const n=renSwN()-1,f=Math.min(1,S.t/S.l),e=f<.12?0:Math.min(1,(f-.12)/.6),q=e*e*(3-2*e)*n;return S.dir<0?n-q:q}
/* between cuts both hands stay on the hilt: overhead while summoning, then wherever the last cut ended */
function renHoldI(S){const n=renSwN()-1;return S.ph==='sum'?0:(S.big||S.dir>=0?n:0)}
/* the finisher is a whirlwind: Ren turns with the blade, arms out level (the swing frame where the blade is horizontal), hilt in his hands */
function renSpinI(){return Math.min(3,renSwN()-1)}
function renSword(p,S){if(!ASC.REN||!ASC.REN.hd)return null;if(S.big&&S.ph==='swing'){const h=renHd('swing',renSpinI(),renDir(S.ang));return h?{x:p.x+h[0]*REN_K,y:p.y+h[1]*REN_K,ang:S.ang}:null}const d=renDir(S.a),h=renHd('swing',S.ph==='swing'?renSwFi(S):renHoldI(S),d);if(!h)return null;
  return {x:p.x+h[0]*REN_K,y:p.y+h[1]*REN_K,ang:Math.atan2(h[3]-h[1],h[2]-h[0])}}
function renSweep(a,dir){const H=ASC.REN&&ASC.REN.hd&&ASC.REN.hd.swing;if(!H)return null;const d=renDir(a),cy=-36/REN_K;let prev=null,acc=0,a0=null;
  for(let i=0,n=H.length;i<n;i++){const h=H[dir<0?n-1-i:i][d];if(!h)continue;const an=Math.atan2(h[3]-cy,h[2]);if(prev==null){a0=an}else{acc+=Math.atan2(Math.sin(an-prev),Math.cos(an-prev))}prev=an}
  if(a0==null)return null;if(Math.abs(acc)<1.6){const m=a0+acc/2,sg=acc<0?-1:1;a0=m-.8*sg;acc=1.6*sg}return [a0,a0+acc]}
ASC.renPalm=(p,aim)=>{if(!ASC.REN||!ASC.REN.hd||!ASC.REN.hd.shoot)return null;const d=renDir(aim),h=ASC.REN.hd.shoot[2][d===0?4:d];return h?{x:p.x+(d===0?-h[0]:h[0])*REN_K,y:p.y+h[1]*REN_K}:null};
function kitSwTick(K,dt){const S=K.sw,p=B.p;S.t+=dt;const f=Math.min(1,S.t/S.l);
  const ease=S.ph==='swing'?(f<.18?-.06*Math.sin(f/.18*Math.PI):1-Math.pow(1-(f-.18)/.82,3)):1-Math.pow(1-f,3);
  S.ang=S.from+(S.to-S.from)*ease;if(!(S.big&&S.ph==='swing')){const Q=renSword(p,S);if(Q)S.ang=Q.ang}
  if(S.ph==='sum')S.len=110*(1-Math.pow(1-f,2));
  if(S.ph==='swing'&&!S.hit&&f>=.42){S.hit=true;kitSlash(K,S.a,S.big,S.big);B.shake=Math.max(B.shake,S.big?.35:.14)}
  if(S.ph==='out'){S.al=1-f;S.len=110*(1-.3*f)}
  S.hist.push({a:S.ang,t:0});for(const h of S.hist)h.t+=dt;S.hist=S.hist.filter(h=>h.t<.11);
  if(f>=1){if(S.ph==='out'){K.sw=null;return}
    if(S.ph==='swing'){S.n++;if(S.n>=S.max){S.ph='out';S.t=0;S.l=.22;S.from=S.to=S.ang;return}S.ph='hold';S.t=0;S.l=.05;S.from=S.to=S.ang;return}
    // start the next swing (summon or hold finished)
    const big=S.n===S.max-1;S.big=big;S.hit=false;S.ph='swing';S.t=0;S.dir=S.n%2?-1:1;
    const n=nearest(p,320);if(n)S.a=Math.atan2(n.y-p.y,n.x-p.x);S.from=S.ang;
    if(big){S.to=S.from+S.dir*6.283*1.08;S.l=.34}else{S.to=S.a+1.45*S.dir;S.l=.17}
    p.castT=.18;p.aimA=S.a;p.dir=Math.cos(S.a)>=0?1:-1;
    K.slc=K.slc||[];if(big){K.slc.push({t:0,l:.44,R:124,th:26,a0:S.from,a1:S.from+S.dir*6.283*1.12,sy:.7},{t:0,dl:.05,l:.4,R:98,th:12,a0:S.from+S.dir*.6,a1:S.from+S.dir*6.283*1.05,sy:.7,al:.6})}
    else{const W=renSweep(S.a,S.dir),b0=W?W[0]:S.a-1.45*S.dir,b1=W?W[1]:S.a+1.4*S.dir,bm=(b1-b0)*.08;K.slc.push({t:0,dl:.03,l:.24,R:84,th:19,a0:b0,a1:b1,sy:.82},{t:0,dl:.055,l:.21,R:66,th:7,a0:b0+bm,a1:b1-bm,sy:.82,al:.55})}
    const st=big?36:22,x1=clamp(p.x+Math.cos(S.a)*st,40,AW-40),y1=clamp(p.y+Math.sin(S.a)*st,60,AH-30);K.glide={x0:p.x,y0:p.y,x1,y1,t:0,l:.12}}}
function kitTick(dt){const K=B&&B.kc;if(!K||K.falls)return;const cr=B.rl&&B.rl.ovT>0?3:1;if(K.cd>0)K.cd-=dt*cr;const p=B.p,D=kitPow();
  for(let i=K.arcs.length-1;i>=0;i--){K.arcs[i].t-=dt;if(K.arcs[i].t<=0)K.arcs.splice(i,1)}
  if(K.flash>0)K.flash-=dt;if(K.vfx){for(const v of K.vfx)v.t+=dt;K.vfx=K.vfx.filter(v=>v.t<v.l)}if(K.slc){for(const c of K.slc)c.t+=dt;K.slc=K.slc.filter(c=>c.t<c.l+(c.dl||0))}if(K.circ){for(const c of K.circ)c.t+=dt;K.circ=K.circ.filter(c=>c.t<c.l)}if(K.bfx){for(const b of K.bfx)b.t-=dt;K.bfx=K.bfx.filter(b=>b.t>0)}if(K.fly){for(const f of K.fly){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=dt*14}K.fly=K.fly.filter(f=>f.t>0);if(!K.fly.length)K.fly=null}
  if(K.dash){K.dash.t-=dt;if(K.dash.t<=0)K.dash=null}if(K.glide){const G=K.glide;G.t+=dt;const f=Math.min(1,G.t/G.l),e2=1-Math.pow(1-f,3);p.x=G.x0+(G.x1-G.x0)*e2;p.y=G.y0+(G.y1-G.y0)*e2;p.vx=p.vy=0;if(f>=1)K.glide=null}
  if(K.sw)kitSwTick(K,dt);
  for(let i=K.waves.length-1;i>=0;i--){const w=K.waves[i],s=w.v*dt;w.x+=Math.cos(w.a)*s;w.y+=Math.sin(w.a)*s;w.d+=s;
    for(const e of B.live.slice()){if(e.hp<=0||w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.y-24-w.y+24)<w.w*.55+e.r){w.hit.add(e);hitEnemy(e,D*(w.big?1.6:1.0),w.a,70);fxR('waveHit',e.x,e.y-e.r);if(Math.random()<.5||w.big)kitChain(e,2,D*.5)}}
    if(w.d>=w.max||w.x<-50||w.x>AW+50||w.y<-50||w.y>AH+50)K.waves.splice(i,1)}
  if(K.aeT>0&&!B.ended){K.aeT-=dt;K.zt-=dt;const sp=[];for(let i=0;i<4;i++){const an=T*4.2+i*1.5708;sp.push({x:p.x+Math.cos(an)*64,y:p.y-26+Math.sin(an)*44})}K.sp=sp;
    for(const b of B.eb){if(b.l<=0)continue;const d=Math.hypot(b.x-p.x,b.y-(p.y-26));if(d<92){b.l=0;K.blk++;kitFx(b.x,b.y,'#fff4c0',5,160);(K.bfx=K.bfx||[]).push({x:b.x,y:b.y,t:.3});fxT(b.x,b.y,'star_08','#ffe9a8',60,26,.22,1,0);fxT(b.x,b.y,'circle_02','#fff4c0',10,46,.25,.8,0);fxS('shield',b.x,b.y,{l:.32,sc:.32,f0:4,f1:11,a:.7});if(K.blk%2===1){const n=nearest({x:b.x,y:b.y},420);if(n){K.arcs.push({x0:b.x,y0:b.y,x:n.x,y:n.y-n.r,t:.18});hitEnemy(n,D*.7,angTo(p,n),40,false)}}}}
    if(K.zt<=0){K.zt=.25;for(const e of B.live.slice()){if(e.hp<=0)continue;for(const s of sp)if(Math.hypot(e.x-s.x,e.y-e.r-s.y)<e.r+22){hitEnemy(e,D*.55,angTo(p,e),140,false);break}}}
    if(K.aeT<=0){rlHitAll(p.x,p.y,230,D*1.8,260,.5);B.rl.waves.push({x:p.x,y:p.y,t:0,l:.45,r:240,col:'#ffe9a8',k:'slam'});K.fly=sp.map(s=>{const a=Math.atan2(s.y-(p.y-26),s.x-p.x);return{x:s.x,y:s.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,t:.45,r:0}});K.flash=.12;au.sfx('tslam');B.shake=Math.max(B.shake,.35)}}
  const L=K.leap;if(L){L.t+=dt;const f=Math.min(1,L.t/L.l),e2=f<.5?2*f*f:1-2*(1-f)*(1-f);p.x=L.x0+(L.x1-L.x0)*e2;p.y=L.y0+(L.y1-L.y0)*e2;p.vx=p.vy=0;p.inv=Math.max(p.inv||0,.15);K.lift=Math.sin(f*Math.PI)*150;if(Math.random()<.7){fxT(p.x+rnd(-6,6),p.y-26-K.lift,'flame_02','#ffb04a',34,14,.35,.8,(L.x1>=L.x0?-1:1)*.4+rnd(-.2,.2));if(f>.5)fxT(p.x,p.y-26-K.lift,'flare_01','#fff0c0',60,30,.15,.8,0)}
    if(f>=1){K.lift=0;K.leap=null;rlHitAll(p.x,p.y,215,D*4.5,340,1.2);for(const e of B.live)if(e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<290)e.slw=Math.max(e.slw||0,2.5);
      B.rl.waves.push({x:p.x,y:p.y,t:0,l:.55,r:240,col:'#ffb35a',k:'slam'});B.rl.waves.push({x:p.x,y:p.y,t:-.08,l:.5,r:150,col:'#ffffff',k:'slam'});puff(p.x,p.y-10,'#ffcf8a',30);fxT(p.x,p.y-20,'star_09','#fff4d0',260,80,.3,1,0);fxT(p.x,p.y-10,'scorch_01','#ff9a3a',60,380,.5,.75);fxT(p.x,p.y-30,'fire_01','#ff7a2a',80,300,.7,.6);fxT(p.x,p.y-40,'smoke_04','#a0502a',120,340,1.2,.35);fxS('nova',p.x,p.y-30,{l:.75,sc:1.9,f0:3,a:.7});fxS('boom',p.x,p.y-20,{l:.5,sc:1.5,f0:3,a:.55,dl:.04});fxS('sigG',p.x,p.y,{l:.9,sc:2.1,sy:.55,f0:1,vr:1.2,fi:.1,fo:.5,a:.55});fxS('crack',p.x,p.y+4,{l:.7,sc:1.6,sy:.6,fo:.5,a:.5});fxT(p.x,p.y-10,'spark_02','#ffe0a0',200,260,.25,.8);for(let i=0;i<6;i++){const a=i*1.047+rnd(-.3,.3);fxT(p.x+Math.cos(a)*70,p.y-10+Math.sin(a)*30,'flame_02','#ffb04a',40,70,.6,.7,a+1.57)}K.crater={x:p.x,y:p.y,t:3+.1*(P.tier||0),zt:0};
      B.shake=Math.max(B.shake,.8);B.hitstop=Math.max(B.hitstop,.1);K.flash=.25;kitFx(p.x,p.y-10,'#8a5a3a',18,420);kitFx(p.x,p.y-10,'#ffcf6a',22,360);au.sfx('explode');au.sfx('tslam')}}
  const C=K.crater;if(C&&!B.ended){C.t-=dt;C.zt-=dt;if(C.zt<=0){C.zt=.3;for(const e of B.live.slice())if(e.hp>0&&Math.hypot(e.x-C.x,e.y-C.y)<140+e.r)hitEnemy(e,D*.35,angTo(C,e),0,false)}if(C.t<=0)K.crater=null}}
function kitTaken(){return (B&&B.kc&&B.kc.aeT>0?.8:1)*xuTaken()}
/* ---- Loot 2.0: knack uniques and new bonuses (powers live here, text in loot.js KU) ---- */
function guOn(){return (B&&B.witness&&!B.seen)?{}:(GB().ku||{})}
function guS(){if(!B)return null;return B.gu||(B.gu={n:0,fm:0,gates:[],mv:0,sh:0})}
function guKit(){xuKit();const u=guOn(),S=guS(),p=B.p;if(!S)return;
  if(u.tide){const c=Math.round(p.max*.06);if(p.hp>c+1){p.hp-=c;addNum(p.x,p.y-70,'-'+c,'#9fd8ff')}}
  if(u.ferry&&S.fm>=10){S.fm=0;B.fmT=3;ring(p.x,p.y-30,'#ffd86a',110);addNum(p.x,p.y-90,ASC.loot.KU.ferry.n,'#ffd86a',1);au.sfx('coin')}
  if(u.gate){S.gates.push({x:p.x,y:p.y,t:0,l:4,hit:new Set()});fxT(p.x,p.y-20,'circle_05','#c9a25a',30,140,.5,.7,0);au.sfx('tele')}}
function guHitMul(e){const g=GB(),p=B.p;let m=1;if(g.cls&&dist(e,p)<170)m*=1+g.cls/100;if(g.eli&&(e.elite||e.boss))m*=1+g.eli/100;if(g.ovr&&p.hp>=p.max*.95)m*=1+g.ovr/100;if(e.wm>B.t)m*=1.25;return m*xuHitMul(e)*umHitMul(e)}
function guOnHit(e,dmg){if(B._dot||B._gu)return;xuOnHit(e,dmg);const u=guOn(),S=guS();if(!S)return;
  if(u.match){if(!(e.wm>B.t))fxT(e.x,e.y-e.r,'fire_01','#ff8a2a',30,70,.35,.8);e.wm=B.t+3}
  if(u.brine&&++S.n%4===0){B._gu=1;try{ring(e.x,e.y-e.r*.5,'#4fd2c2',110);puff(e.x,e.y-e.r,'#9ff0e6',12);fxT(e.x,e.y-e.r,'circle_05','#7fe8dc',30,160,.35,.8,0);for(const o of B.live.slice())if(o!==e&&o.hp>0&&dist(e,o)<110)hitEnemy(o,dmg*.6,angTo(e,o),50,false)}finally{B._gu=0}}}
function guOnKill(e){xuOnKill(e);const g=GB(),u=guOn(),S=guS(),p=B.p;if(!S)return;
  if(g.shld){S.sh=Math.min(p.max*.25,S.sh+p.max*g.shld/100)}
  if(u.ferry&&S.fm<10){S.fm++;if(S.fm===10){addNum(p.x,p.y-90,'10 coins ready','#ffd86a',1);au.sfx('coin')}}}
/* shield soaks damage first. Returns what is left. */
function guShield(dmg){dmg=xuShield(dmg);const S=guS();if(!S||!(S.sh>0))return dmg;const a=Math.min(S.sh,dmg);S.sh-=a;if(a>0){fxT(B.p.x,B.p.y-28,'circle_03','#9fe6ff',40,70,.25,.6,0)}return dmg-a}
function guHurt(dmg){xuHurt(dmg||0);const u=guOn(),p=B.p;if(u.coat&&Math.random()<.2&&p.hp>0){const ox=p.x,oy=p.y,n=nearest(p,400),a=n?angTo(n,p):rnd(0,6.283);
  p.x=clamp(p.x+Math.cos(a)*150,40,AW-40);p.y=clamp(p.y+Math.sin(a)*150,60,AH-30);p.inv=Math.max(p.inv||0,.5);
  ring(ox,oy-20,'#c9a25a',120);puff(ox,oy-20,'#e8d2a0',16);fxS('boom',ox,oy-20,{l:.45,sc:1,f0:3,a:.7});B._gu=1;try{rlHitAll(ox,oy,110,atk()*1.5,90,.3)}finally{B._gu=0}au.sfx('blink')}}
function guTick(dt){xuTick(dt);const S=guS();if(!S)return;const u=guOn(),p=B.p;
  if(B.fmT>0)B.fmT-=dt;
  for(let i=S.gates.length-1;i>=0;i--){const G=S.gates[i];G.t+=dt;for(const e of B.live)if(!G.hit.has(e)&&e.hp>0&&Math.hypot(e.x-G.x,e.y-G.y)<70+e.r){G.hit.add(e);e.stun=Math.max(e.stun||0,e.boss?.5:2);puff(e.x,e.y-e.r,'#e8d2a0',6)}if(G.t>=G.l)S.gates.splice(i,1)}
  if(u.match&&(S.bt=(S.bt||0)+dt)>=.5){S.bt=0;B._dot=1;try{for(const e of B.live)if(e.wm>B.t&&e.hp>0){hitEnemy(e,atk()*.18,0,.01,false);if(Math.random()<.4)fxT(e.x+rnd(-6,6),e.y-e.r,'flame_02','#ff7a2a',20,40,.4,.7,0,-40)}}finally{B._dot=0}}
  if(u.toll){const mv=B.mvIn>.3;if(mv)S.mv=Math.min(1.6,S.mv+dt);else if(S.mv>=.6){const pw=S.mv/1.6;ring(p.x,p.y-10,'#c9a25a',150+90*pw);fxS('crack',p.x,p.y+6,{l:.5,sc:1+pw*.6,sy:.6,a:.6});B.shake=Math.max(B.shake,.25+pw*.3);B.hitstop=Math.max(B.hitstop,.04);B._gu=1;try{rlHitAll(p.x,p.y,140+80*pw,atk()*(1.2+1.8*pw),110,.4)}finally{B._gu=0}au.sfx('slam');S.mv=0}else S.mv=0}}
function guDraw(){xuDraw();const S=B&&B.gu,p=B&&B.p;if(!S||!p)return;
  for(const G of S.gates){const a=Math.min(1,(G.l-G.t)*2)*.8;g.save();g.globalAlpha=a;g.strokeStyle='#e8c77a';g.lineWidth=3;g.setLineDash([10,6]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(G.x,G.y,72,40,0,0,6.283);g.stroke();g.setLineDash([]);g.fillStyle='rgba(201,162,90,.12)';g.fill();g.restore()}
  if(S.sh>0){const a=Math.min(.7,.25+S.sh/p.max);g.save();g.globalAlpha=a;g.strokeStyle='#9fe6ff';g.lineWidth=2.5;g.beginPath();g.ellipse(p.x,p.y-28,30+Math.sin(T*6)*2,40,0,0,6.283);g.stroke();g.restore()}
  if(S.mv>.2){const f=S.mv/1.6;g.save();g.globalAlpha=.35+f*.5;g.strokeStyle='#e8c77a';g.lineWidth=3;g.beginPath();g.arc(p.x,p.y-2,26,-1.57,-1.57+6.283*f);g.stroke();g.restore()}
  if(B.fmT>0){g.save();g.globalAlpha=.5+.3*Math.sin(T*10);g.fillStyle='#ffd86a';g.font='700 16px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('x2.5',p.x,p.y-82);g.restore()}}
/* ---- Unmeasured: the rarity above Mythical (text in loot.js UM). One power per item. State in B.um. ---- */
function umOn(){return (B&&B.witness&&!B.seen)?{}:(GB().um||{})}
function umS(){if(!B)return null;return B.um||(B.um={n:0,stk:0,tide:7,bl:6,blR:0,pil:[],cap:0})}
const umHue=(o)=>`hsl(${Math.round((T*140+(o||0))%360)},100%,78%)`;
function umSay(x,y,t){addNum(x,y,t,umHue(),1)}
function umHitMul(e){const U=umS();if(!U)return 1;const u=umOn(),real=!B._gu&&!B._dot&&!B._arc;let m=1;
  if(u.beyond&&U.stk)m*=1+.02*U.stk;
  if(u.blank&&U.blR&&real){U.blR=0;U.bl=6;m*=6;B.lcr=1;umSay(e.x,e.y-e.r*2-30,'UNWRITTEN ×6');fxT(e.x,e.y-e.r,'star_09','#ffffff',160,40,.35,1,0);ring(e.x,e.y-e.r,'#9ef3ff',110);B.flashS=Math.max(B.flashS||0,.12);B.flashC='#9ef3ff';B.hitstop=Math.max(B.hitstop,.08);au.sfx('crit')}
  return m}
function umOnHit(e,dmg){const U=umS();if(!U)return;const u=umOn(),p=B.p;U.n++;
  if(u.sky&&U.n%6===0){U.pil.push({x:e.x,y:e.y,t:0,l:.7});xuBurst(e.x,e.y,150,atk()*2.6,'#9ef3ff',.4,80);B.shake=Math.max(B.shake,.3);B.hitstop=Math.max(B.hitstop,.05);umSay(e.x,e.y-e.r*2-30,'Open Sky');au.sfx('halo')}
  if(u.hands&&e.hp>0&&Math.random()<.25){xuHit(e,dmg*.7,null,30);fxT(e.x,e.y-e.r,'scratch_01','#cfffff',70,90,.25,1);}}
function umOnKill(e){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  if(u.beyond&&U.stk<25){U.stk++;if(U.stk%5===0)umSay(p.x,p.y-100,'Beyond '+U.stk+'/25');}
  if(u.beyond&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.01);
  if(u.clear&&B.kc&&B.kc.cd>0)B.kc.cd=Math.max(0,B.kc.cd-.6)}
function umTick(dt){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  for(let i=U.pil.length-1;i>=0;i--){U.pil[i].t+=dt;if(U.pil[i].t>U.pil[i].l)U.pil.splice(i,1)}
  if(U.cap>0)U.cap-=dt;
  if(u.blank&&!U.blR&&(U.bl-=dt)<=0){U.blR=1;ring(p.x,p.y-30,'#9ef3ff',60)}
  if(u.tide&&p.hp>0&&(U.tide-=dt)<=0){U.tide=7;xuBurst(p.x,p.y,230,atk()*2.2,'#9ef3ff',.3,320);U.pil.push({x:p.x,y:p.y,t:0,l:.8,w:1});B.shake=Math.max(B.shake,.3);umSay(p.x,p.y-100,'Free Tide');au.sfx('slam')}}
function umCap(dmg){const u=umOn(),p=B.p;if(!u.tithe)return dmg;const c=Math.max(1,Math.round(p.max*.18));if(dmg<=c)return dmg;const U=umS();if(U&&!(U.cap>0)){U.cap=.6;umSay(p.x,p.y-100,'Tithe refused');ring(p.x,p.y-30,'#9ef3ff',80)}return c}
function umDraw(){const U=B&&B.um,p=B&&B.p;if(!U||!p)return;const u=umOn();g.save();g.globalCompositeOperation='lighter';
  for(const q of U.pil){const k=q.t/q.l,a=1-k;
    if(q.w){g.globalAlpha=a*.8;g.lineWidth=6*a+2;g.strokeStyle=umHue(0);g.beginPath();g.ellipse(q.x,q.y,40+230*k,(40+230*k)*.55,0,0,6.283);g.stroke();g.strokeStyle=umHue(120);g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,20+200*k,(20+200*k)*.55,0,0,6.283);g.stroke();continue}
    const w=34*(1-k*.6),gr=g.createLinearGradient(q.x-w,0,q.x+w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.3,umHue(0));gr.addColorStop(.5,'#ffffff');gr.addColorStop(.7,umHue(180));gr.addColorStop(1,'rgba(0,0,0,0)');
    g.globalAlpha=a*.85;g.fillStyle=gr;g.fillRect(q.x-w,q.y-700,w*2,700);g.globalAlpha=a*.6;g.fillStyle=umHue(60);g.beginPath();g.ellipse(q.x,q.y,w*3,w*1.1,0,0,6.283);g.fill()}
  g.globalCompositeOperation='source-over';
  // small counters over Ren
  const tags=[];if(u.beyond&&U.stk)tags.push('∞'+U.stk);if(u.blank&&U.blR)tags.push('×6 READY');
  if(tags.length){g.globalAlpha=.9;g.font='700 14px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const t=tags.join('  ');g.strokeText(t,p.x,p.y-118);g.fillStyle=umHue();g.fillText(t,p.x,p.y-118)}
  g.restore()}
/* ---- Loot 3.0: late uniques, late Mythicals, set powers and new aspects (text in loot.js KU3/RELIC3/SETS/ASP). State in B.xu. ---- */
function xuS(){if(!B)return null;return B.xu||(B.xu={n:0,cn:0,arm:0,sn:0,kl:0,led:0,ledT:0,hw:0,nm:0,hk:[],tg:null,still:0,lx:0,ly:0,walk:0,st3:0,hunt:0,soup:0,wt:0,wy:0,wyT:0,fistCd:2,fist:0,echo:[],hb:0,hbT:0,lpT:0,lpN:0,sk:[],cn4:0,ping:6,lash:5,store:0,brCd:0,door:5,dk:0,fs:0,bolts:[],nine:0,sc:0,beam:null,heart:0,lightT:0,flr:0,irK:0,gun:8,pools:[],orb:0,und:7,brimT:0,brim:0,rv:0,motes:[],fx:[]})}
function xuSet(k){const s=GB().set;return s?(s[k]||0):0}
function xuNear(r){const p=B.p;let n=0;for(const e of B.live)if(e.hp>0&&dist(e,p)<r)n++;return n}
function xuBurst(x,y,r,dmg,col,stun,kb){B._gu=1;try{rlHitAll(x,y,r,dmg,kb==null?120:kb,stun||0)}finally{B._gu=0}B.rl&&B.rl.waves.push({x,y,t:0,l:.45,r,col,k:'slam'});ring(x,y-10,col,r);puff(x,y-16,col,14)}
function xuHit(e,dmg,a,kb){B._gu=1;try{hitEnemy(e,dmg,a==null?angTo(B.p,e):a,kb==null?40:kb,false)}finally{B._gu=0}}
/* damage multiplier (called from guHitMul). Charges are only used up by real hits, not by procs. */
function xuHitMul(e){const X=xuS();if(!X)return 1;const u=guOn(),as=asOn(),p=B.p,real=!B._gu&&!B._dot&&!B._arc;let m=1;
  if(u.third)m*=1+.4*Math.max(0,e.hp/e.max);
  if(u.spy&&dist(e,p)>300)m*=1.35;
  if(u.tether&&X.tg===e)m*=1.3;
  if(u.lure&&Math.hypot(e.x-p.x,e.y-p.y+90)<170)m*=1.2;
  if(e.snd>B.t)m*=1.2;
  if(u.hiwat)m*=1+.03*X.hw;
  if(u.names)m*=1+.03*Math.min(10,Math.floor(X.nm/10));
  if(X.hk.length)m*=1+.1*X.hk.length;
  if(u.weight)m*=1+.02*X.wt;
  if(X.ledT>0)m*=1.25;
  if(X.lpT>0)m*=1+.04*X.lpN;
  if(X.lightT>0)m*=2;
  if(e.flr>B.t)m*=1.3;
  for(const q of X.pools)if(Math.hypot(e.x-q.x,(e.y-q.y)*1.4)<q.r+e.r){m*=1.3;break}
  if(as.mote&&!e._mt){m*=1.8;if(real)e._mt=1}
  if(as.heavy&&(e.stun>0||e.frz>B.t))m*=1.25;
  if(as.crowd)m*=1+.04*Math.min(8,xuNear(250));
  if(as.giver&&p.hp>=p.max*.99)m*=1.08;
  if(X.brim>0){m*=1.6;if(real)X.brim--}
  if(u.stair&&X.st3>0){m*=2.5;if(real){X.st3--;fxT(e.x,e.y-e.r,'star_08','#e8d2a0',40,80,.3,.9)}}
  if(u.council&&X.cn4>=4&&real){m*=4;X.cn4=0;X.sk=[];fxS('xcut',e.x,e.y-e.r,{l:.35,sc:.9,a:.85});ring(e.x,e.y-e.r,'#ffd86a',120);addNum(e.x,e.y-e.r*2-30,'x4','#ffd86a',1);au.sfx('rankup')}
  if(u.hunt&&X.hunt>=3&&real){X.hunt=0;const ox=p.x,oy=p.y,a=angTo(e,p);p.x=clamp(e.x+Math.cos(a)*(e.r+26),40,AW-40);p.y=clamp(e.y+Math.sin(a)*(e.r+16),60,AH-30);p.inv=Math.max(p.inv||0,.3);m*=2;puff(ox,oy-20,'#c9a25a',10);fxT(e.x,e.y-e.r,'scratch_01','#ffd0a0',90,110,.3,1);au.sfx('blink')}
  return m}
/* damage taken multiplier (from kitTaken) */
function xuTaken(){const X=xuS();if(!X)return 1;const u=guOn(),as=asOn();let m=1;
  if(u.chainb)m*=.85;
  if(u.ballast&&X.still>=1)m*=.7;
  if(u.names)m*=1-.03*Math.min(10,Math.floor(X.nm/10));
  if(u.weight)m*=1+.01*X.wt;
  if(u.wyrm)m*=1-.05*X.wy;
  if(as.iron)m*=1-.03*Math.min(5,xuNear(220));
  return Math.max(.45,m)}
/* the Hollow Heart's light shield soaks first */
function xuShield(dmg){const X=xuS();if(!X)return dmg;X.hbT=4;if(!(X.hb>0))return dmg;const a=Math.min(X.hb,dmg);X.hb-=a;fxT(B.p.x,B.p.y-28,'circle_03','#e8e4ff',44,76,.25,.6,0);return dmg-a}
function xuOnHit(e,dmg){const X=xuS();if(!X||B._dot||B._gu)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,cr=!!B.lcr;X.n++;umOnHit(e,dmg);
  if(u.gavel&&X.n%4===0&&e.hp>0){xuHit(e,dmg*.8,null,60);if(!e.boss)e.stun=Math.max(e.stun||0,1);fxS('crack',e.x,e.y,{l:.4,sc:.6,sy:.6,a:.6});addNum(e.x,e.y-e.r*2-24,'Ruling','#c9a25a',1);au.sfx('slam')}
  if(u.crack&&cr){if(e.crk&&e.hp>0){e.crk=0;xuBurst(e.x,e.y,120,dmg*2,'#dff6ff',.3);fxS('boom',e.x,e.y-e.r,{l:.4,sc:.8,f0:3,a:.6});au.sfx('crit')}else e.crk=1}
  if(u.deepeye&&cr)e.dmk=1;
  if(u.tether&&(!X.tg||X.tg.hp<=0)&&e.hp>0){X.tg=e}
  if(u.tether&&X.tg===e)e.slw=Math.max(e.slw||0,.6);
  if(u.ballast&&X.still>=1&&!e.boss){const a=angTo(p,e);e.vx+=Math.cos(a)*260;e.vy+=Math.sin(a)*260}
  if(u.arm&&++X.arm%6===0){let far=null,fd=0;for(const o of B.live)if(o.hp>0&&!o.boss){const d=dist(o,p);if(d>fd&&d<520){fd=d;far=o}}if(far){const a=angTo(p,far);fxBolt(p.x,p.y-26,far.x,far.y-far.r,'#c9a25a',.25);far.x=clamp(p.x+Math.cos(a)*70,40,AW-40);far.y=clamp(p.y+Math.sin(a)*50,60,AH-30);far.stun=Math.max(far.stun||0,1.2);puff(far.x,far.y-far.r,'#e8d2a0',10);au.sfx('tele')}}
  if(u.snap){if(!e.boss){const a=angTo(e,p);e.x+=Math.cos(a)*8;e.y+=Math.sin(a)*8}e.snN=(e.snN||0)+1;if(e.snN>=6&&e.hp>0){e.snN=0;xuHit(e,dmg*2,null,90);if(!e.boss)e.stun=Math.max(e.stun||0,1);fxS('zap',e.x,e.y-e.r,{l:.3,sc:.5,f0:3,a:.7});addNum(e.x,e.y-e.r*2-24,'Snap','#9fe6ff',1)}}
  if(u.siege&&++X.sn%5===0){xuBurst(e.x,e.y,110,dmg*1.4,'#ffb35a',0,220);fxS('boom',e.x,e.y-e.r,{l:.45,sc:1,f0:3,a:.7});B.shake=Math.max(B.shake,.2);au.sfx('explode')}
  if(u.fist&&X.fist&&e.hp>=0){X.fist=0;X.fistCd=8;xuBurst(e.x,e.y,150,atk()*3,'#fff4c0',1);fxT(e.x,e.y-80,'light_01','#fff4c0',80,260,.5,.9,0);fxS('crack',e.x,e.y+4,{l:.7,sc:1.4,sy:.6,fo:.5,a:.6});B.shake=Math.max(B.shake,.45);B.hitstop=Math.max(B.hitstop,.06);au.sfx('tslam')}
  if(u.took&&X.echo.length<30)X.echo.push({e,d:dmg*.35,t:.25,x:p.x-20,y:p.y});
  if(xuSet('gold')>=4&&cr&&e.hp>0){e.gw=(e.gw||0)+1;if(e.gw>=7){e.gw=0;xuHit(e,dmg*2,null,60);ring(e.x,e.y-e.r,'#ffd86a',100);addNum(e.x,e.y-e.r*2-30,'Weighed','#ffd86a',1);p.hp=Math.min(p.max,p.hp+p.max*.03);au.sfx('coin')}}
  if(on.nine&&++X.nine%9===0&&e.hp>0){xuHit(e,e.max*(e.boss?.003:.04),null,30);fxT(e.x,e.y-e.r*1.6,'star_09','#ff4f7b',50,120,.35,1,0);addNum(e.x,e.y-e.r*2-34,'IX','#ff4f7b',1)}
  if(on.scale&&!X.beam){X.sc++;if(X.sc>=20){X.sc=0;let big=null;for(const o of B.live)if(o.hp>0&&(!big||o.hp>big.hp))big=o;if(big){X.beam={x:big.x,y:big.y,t:.5};xuHit(big,atk()*15,-1.57,20);big.stun=Math.max(big.stun||0,big.boss?.4:1);fxT(big.x,big.y-200,'light_01','#ff9fc0',60,360,.5,1,0);B.flashS=Math.max(B.flashS||0,.15);B.flashC='#ff4f7b';B.shake=Math.max(B.shake,.5);au.sfx('bolt')}}}
  if(as.rivet&&++X.rv%6===0){const a=angTo(p,e);B._gu=1;try{for(const o of B.live.slice()){if(o===e||o.hp<=0)continue;const dx=o.x-e.x,dy=o.y-e.y,al=dx*Math.cos(a)+dy*Math.sin(a),pe=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(al>0&&al<420&&pe<o.r+22)hitEnemy(o,dmg*1.5,a,60,false)}}finally{B._gu=0}fxBolt(e.x,e.y-e.r,e.x+Math.cos(a)*420,e.y-e.r+Math.sin(a)*420,'#ffb35a',.2)}
  if(as.linked){const o=nearest(e,160,e);if(o){fxBolt(e.x,e.y-e.r,o.x,o.y-o.r,'#c8c4bc',.15);xuHit(o,dmg*.25,null,10)}}}
function xuOnKill(e){const X=xuS();if(!X)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,heal=f=>{if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*f)};umOnKill(e);
  if(u.ledger&&++X.led>=12){X.led=0;X.ledT=8;addNum(p.x,p.y-90,'+25% damage','#c9a25a',1);ring(p.x,p.y-30,'#c9a25a',100);au.sfx('rankup')}
  if(u.names){X.nm++;if(X.nm%10===0&&X.nm<=100)addNum(p.x,p.y-90,(X.nm/10)+' of 10','#e8d2a0',1)}
  if(u.hook&&e.elite){X.hk.push(B.t+20);if(X.hk.length>5)X.hk.shift();addNum(p.x,p.y-90,'Stolen x'+X.hk.length,'#ffd86a',1);au.sfx('coin')}
  if(u.drinker){if(p.hp>=p.max*.99){const S=guS();if(S)S.sh=Math.min(p.max*.2,S.sh+p.max*.03)}else heal(.02)}
  if(u.weight&&X.wt<15){X.wt++;if(X.wt===15)addNum(p.x,p.y-90,'Full weight','#ffd86a',1)}
  if(u.ladle&&++X.soup>=10){X.soup=0;heal(B.helper?.18:.12);addNum(p.x,p.y-90,'Soup!','#a8e8a0',1);puff(p.x,p.y-20,'#e8d2a0',16);au.sfx('heal')}
  if(u.deepeye&&e.dmk){for(let i=0;i<3;i++)X.motes.push({x:e.x,y:e.y-e.r,vx:rnd(-200,200),vy:rnd(-260,-80),t:0,tg:null})}
  if(on.forty){X.fs++;if(X.fs>=40){X.fs=0;const ts=B.live.filter(o=>o.hp>0);for(let i=0;i<40;i++)X.bolts.push({x:p.x,y:p.y-30,vx:Math.cos(i*.157)*420,vy:Math.sin(i*.157)*420,t:0,tg:ts.length?ts[i%ts.length]:null});addNum(p.x,p.y-100,'40 sparks','#ffd86a',1);B.flashS=Math.max(B.flashS||0,.12);B.flashC='#ffd86a';au.sfx('rankup')}}
  if(on.door)X.dk++;
  if(xuSet('ironrow')>=4&&++X.irK>=15){X.irK=0;const D=rlDps();B._gu=1;try{for(const o of B.live.slice())if(o.hp>0){o.stun=Math.max(o.stun||0,o.boss?.4:1.5);hitEnemy(o,atk()*2,angTo(p,o),0,false);fxBolt(clamp(o.x+rnd(-200,200),0,AW),AH,o.x,o.y-o.r,'#c8c4bc',.3)}}finally{B._gu=0}addNum(p.x,p.y-110,'Iron Row!','#e8d2a0',1);B.shake=Math.max(B.shake,.4);au.sfx('slam')}
  if(as.giver)heal(.01)}
function xuOnCast(){const X=xuS();if(!X)return;const u=guOn(),on=rlOn(),as=asOn(),p=B.p,id=B.skId||'?';
  X.brimT=0;
  if(u.council&&X.cn4<4){if(X.sk.indexOf(id)<0){X.sk.push(id);X.cn4=X.sk.length;if(X.cn4>=4){addNum(p.x,p.y-90,'Chain full','#ffd86a',1);au.sfx('coin')}}else{X.sk=[id];X.cn4=1}}
  if(on.flare&&++X.flr%3===0){let far=null,fd=0;for(const o of B.live)if(o.hp>0){const d=dist(o,p);if(d>fd){fd=d;far=o}}if(far){fxBolt(p.x,p.y-30,far.x,far.y-far.r,'#ff9fc0',.35);for(const o of B.live)if(o.hp>0&&dist(o,far)<170)o.flr=B.t+5;xuBurst(far.x,far.y,170,rlDps()*.8,'#ff9fc0',0);au.sfx('bolt')}}}
function xuKit(){const X=xuS();if(!X)return;const u=guOn(),p=B.p,K=B.kc;
  if(u.ninth&&K&&Math.random()<.35){K.cd=Math.min(K.cd,.4);addNum(p.x,p.y-90,'Ready again','#c9a25a',1)}
  if(u.wick){for(const e of B.live)if(e.hp>0&&dist(e,p)<300){e.brn=4;e.wk=1}ring(p.x,p.y-20,'#ff8a3a',300);fxT(p.x,p.y-20,'fire_01','#ff8a3a',60,300,.6,.7)}
  if(u.lampeat){let n=0;for(const e of B.live)if(e.hp>0&&dist(e,p)<340){n++;if(!e.boss){const a=angTo(e,p),d=dist(e,p);e.x+=Math.cos(a)*Math.max(0,d-70)*.8;e.y+=Math.sin(a)*Math.max(0,d-70)*.8}}X.lpN=Math.min(10,n);X.lpT=6;fxS('vort',p.x,p.y,{l:.8,sc:1.2,sy:.6,vr:-6,f0:2,a:.5});if(n)addNum(p.x,p.y-90,'+'+X.lpN*4+'%','#d0a0ff',1)}
  if(xuSet('diver')>=4)X.pools.push({x:p.x,y:p.y,t:0,l:5,r:130})}
function xuHurt(dmg){const X=xuS();if(!X)return;const u=guOn(),on=rlOn(),p=B.p;
  if(u.chainb)X.store+=dmg;
  if(u.hiwat&&X.hw<10)X.hw++;
  if(u.wyrm){X.wy=Math.min(6,X.wy+1);X.wyT=2}
  if(on.heart&&p.hp<=0&&!(X.heart>0)){X.heart=60;X.lightT=4;p.hp=Math.round(p.max*.4);p.inv=4;B.flashS=.4;B.flashC='#e8e4ff';ring(p.x,p.y-30,'#e8e4ff',220);fxT(p.x,p.y-40,'light_01','#ffffff',80,320,.8,.9,0);addNum(p.x,p.y-110,ASC.loot.RELIC.heart.n,'#ff4f7b',1);au.sfx('rankup')}
  if(u.breach&&p.hp>0&&p.hp<p.max*.4&&!(X.brCd>0)){X.brCd=20;p.hp=Math.min(p.max,p.hp+p.max*.15);B._gu=1;try{rlHitAll(p.x,p.y,220,rlDps()*.6,320,.6)}finally{B._gu=0}B.rl&&B.rl.waves.push({x:p.x,y:p.y,t:0,l:.6,r:230,col:'#4fd2c2',k:'slam'});puff(p.x,p.y-10,'#9ff0e6',24);addNum(p.x,p.y-90,'Breach!','#9ff0e6',1);au.sfx('slam')}}
function xuTick(dt){const X=xuS();if(!X||B.ended)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,D=rlDps(),mv=B.mvIn>.3;umTick(dt);
  if(X.ledT>0)X.ledT-=dt;if(X.lpT>0)X.lpT-=dt;if(X.lightT>0)X.lightT-=dt;if(X.heart>0)X.heart-=dt;if(X.brCd>0)X.brCd-=dt;
  while(X.hk.length&&X.hk[0]<B.t)X.hk.shift();
  // standing still / walking / running
  if(mv){X.still=0;X.walk+=dt;if(u.hunt)X.hunt=Math.min(3,X.hunt+dt)}else{X.still+=dt;X.walk=0}
  if(u.stair&&X.walk>=5&&X.st3<=0){X.st3=3;X.walk=0;addNum(p.x,p.y-90,'Step 912','#e8d2a0',1);au.sfx('orb')}
  if(u.sound&&(X.ping-=dt)<=0){X.ping=6;B.rl&&B.rl.waves.push({x:p.x,y:p.y,t:0,l:.9,r:420,col:'#9fe6ff',k:'storm'});for(const e of B.live)if(e.hp>0&&dist(e,p)<420)e.snd=B.t+4;au.sfx('tele')}
  if(u.chainb&&(X.lash-=dt)<=0){X.lash=5;if(X.store>0){const t=nearest(p,520);if(t){fxBolt(p.x,p.y-26,t.x,t.y-t.r,'#c8c4bc',.3);xuHit(t,X.store*3,null,90);au.sfx('slam')}X.store=0}}
  if(u.wyrm&&X.wy>0&&(X.wyT-=dt)<=0){X.wy--;X.wyT=2}
  if(u.hiwat&&p.hp>=p.max*.99)X.hw=Math.max(0,X.hw-dt*2);
  if(u.lure)for(const e of B.live)if(e.hp>0&&!e.boss){const d=dist(e,p);if(d>60&&d<500){const a=angTo(e,p);e.x+=Math.cos(a)*28*dt;e.y+=Math.sin(a)*28*dt}}
  if(u.fist&&!X.fist&&(X.fistCd-=dt)<=0)X.fist=1;
  if(u.hollow){X.hbT-=dt;const cap=p.max*.6;if(X.hbT<=0&&X.hb<cap){X.hb=cap;ring(p.x,p.y-28,'#e8e4ff',60)}}else X.hb=0;
  if(u.wick&&(X.wkT=(X.wkT||0)+dt)>=1){X.wkT=0;for(const e of B.live)if(e.hp>0&&e.wk&&e.brn>0)for(const o of B.live)if(o!==e&&o.hp>0&&!(o.brn>0)&&dist(o,e)<110){o.brn=3;o.wk=1;fxT(o.x,o.y-o.r,'flame_02','#ff8a3a',20,50,.4,.8)}}
  if(on.door&&(X.door-=dt)<=0){X.door=5;const f=1+.4*Math.min(10,X.dk);X.dk=0;if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.04);xuBurst(p.x,p.y,200,atk()*3*f,'#fff4c0',0,90);fxT(p.x,p.y-30,'star_09','#fff4d0',120,60,.3,1,0);au.sfx('halo')}
  if(xuSet('wall')>=4&&(X.gun-=dt)<=0){X.gun=8;const ts=B.live.filter(o=>o.hp>0).sort(()=>Math.random()-.5).slice(0,3);ts.forEach((o,i)=>X.fx.push({k:'shell',x:o.x,y:o.y,t:-.25*i,l:.7}))}
  for(let i=X.fx.length-1;i>=0;i--){const f=X.fx[i];const t0=f.t;f.t+=dt;if(t0<f.l&&f.t>=f.l){xuBurst(f.x,f.y,120,atk()*3,'#ffb35a',.8,200);fxS('boom',f.x,f.y-20,{l:.45,sc:1.2,f0:3,a:.7});B.shake=Math.max(B.shake,.3);au.sfx('explode')}if(f.t>f.l+.3)X.fx.splice(i,1)}
  for(let i=X.pools.length-1;i>=0;i--){const q=X.pools[i];q.t+=dt;if(q.t>=q.l){X.pools.splice(i,1);continue}if(Math.hypot(p.x-q.x,(p.y-q.y)*1.4)<q.r&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.02*dt)}
  if(as.brim){X.brimT+=dt;if(X.brimT>=4&&X.brim<=0){X.brim=5;X.brimT=-99;ring(p.x,p.y-30,'#ffa63a',60)}}
  if(as.undert&&(X.und-=dt)<=0){X.und=7;for(const e of B.live)if(e.hp>0&&!e.boss&&dist(e,p)<320){const a=angTo(e,p),d=dist(e,p);e.x+=Math.cos(a)*(d-60)*.6;e.y+=Math.sin(a)*(d-60)*.6;e.slw=Math.max(e.slw||0,2)}fxS('vort',p.x,p.y,{l:.9,sc:1.4,sy:.6,vr:-5,f0:2,a:.45});au.sfx('tele')}
  if(as.orbit){X.orb+=dt;if((X.obT=(X.obT||0)+dt)>=.25){X.obT=0;for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI,ox=p.x+Math.cos(a)*90,oy=p.y-26+Math.sin(a)*55;for(const e of B.live)if(e.hp>0&&Math.hypot(e.x-ox,e.y-e.r-oy)<e.r+24){xuHit(e,atk()*.4,null,10);break}}}}
  // shadow echoes (What She Took)
  for(let i=X.echo.length-1;i>=0;i--){const q=X.echo[i];q.t-=dt;if(q.t<=0){X.echo.splice(i,1);if(q.e.hp>0){xuHit(q.e,q.d,null,10);fxT(q.e.x,q.e.y-q.e.r,'scratch_01','#6a5a8a',60,70,.25,.8)}}}
  // seeking motes and sparks
  const seek=(arr,dmg,col)=>{for(let i=arr.length-1;i>=0;i--){const m=arr[i];m.t+=dt;if(!m.tg||m.tg.hp<=0)m.tg=nearest(m,700);if(m.tg){const a=Math.atan2(m.tg.y-m.tg.r-m.y,m.tg.x-m.x),sp=m.t<.25?0:900*dt;m.vx+=Math.cos(a)*sp*2;m.vy+=Math.sin(a)*sp*2;const v=Math.hypot(m.vx,m.vy),mx=620;if(v>mx){m.vx*=mx/v;m.vy*=mx/v}}m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.tg&&Math.hypot(m.x-m.tg.x,m.y-m.tg.y+m.tg.r)<m.tg.r+10){xuHit(m.tg,dmg,null,20);fxT(m.x,m.y,'spark_02',col,30,60,.2,.9);arr.splice(i,1);continue}if(m.t>3)arr.splice(i,1)}};
  seek(X.motes,D*.3,'#9fe6ff');seek(X.bolts,atk()*.6,'#ffd86a');
  if(X.beam){X.beam.t-=dt;if(X.beam.t<=0)X.beam=null}}
function xuDraw(){const X=B&&B.xu,p=B&&B.p;if(!X||!p)return;umDraw();const u=guOn();g.save();
  for(const q of X.pools){const a=Math.min(1,(q.l-q.t))*.5;g.globalAlpha=a;g.fillStyle='rgba(159,230,255,.18)';g.strokeStyle='#9fe6ff';g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y,q.r,q.r*.7,0,0,6.283);g.fill();g.stroke()}
  g.globalAlpha=1;
  if(u.tether&&X.tg&&X.tg.hp>0){g.strokeStyle='rgba(201,162,90,.75)';g.lineWidth=2;g.setLineDash([8,5]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(p.x,p.y-30);g.lineTo(X.tg.x,X.tg.y-X.tg.r);g.stroke();g.setLineDash([])}
  if(u.lure){const ly=p.y-90+Math.sin(T*3)*4;g.globalAlpha=.25;g.fillStyle='#9fe6ff';g.beginPath();g.arc(p.x,ly,26,0,6.283);g.fill();g.globalAlpha=.95;g.fillStyle='#e8fbff';g.beginPath();g.arc(p.x,ly,5,0,6.283);g.fill();g.strokeStyle='rgba(232,251,255,.4)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y-48);g.quadraticCurveTo(p.x+10,ly+20,p.x,ly);g.stroke()}
  if(X.hb>0){g.globalAlpha=Math.min(.75,.3+X.hb/p.max);g.strokeStyle='#e8e4ff';g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y-28,34+Math.sin(T*5)*2,44,0,0,6.283);g.stroke()}
  if(X.lightT>0){g.globalAlpha=.35+.2*Math.sin(T*14);g.fillStyle='#ffffff';g.beginPath();g.ellipse(p.x,p.y-28,40,52,0,0,6.283);g.fill()}
  if(asOn().orbit)for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI;g.globalAlpha=.9;g.fillStyle='#ffd86a';g.beginPath();g.arc(p.x+Math.cos(a)*90,p.y-26+Math.sin(a)*55,6,0,6.283);g.fill();g.globalAlpha=.25;g.beginPath();g.arc(p.x+Math.cos(a)*90,p.y-26+Math.sin(a)*55,16,0,6.283);g.fill()}
  g.globalAlpha=1;
  for(const m of X.motes){g.fillStyle='#9fe6ff';g.beginPath();g.arc(m.x,m.y,4,0,6.283);g.fill()}
  for(const m of X.bolts){g.fillStyle='#ffd86a';g.beginPath();g.arc(m.x,m.y,3,0,6.283);g.fill()}
  for(const f of X.fx)if(f.t<f.l&&f.t>-0.01){const k=f.t/f.l;g.globalAlpha=.4+.4*k;g.strokeStyle='#ffb35a';g.lineWidth=2;g.beginPath();g.ellipse(f.x,f.y,70*(1-k)+20,40*(1-k)+12,0,0,6.283);g.stroke();g.fillStyle='#ffcf8a';g.beginPath();g.arc(f.x,f.y-400*(1-k),6,0,6.283);g.fill()}
  if(X.beam){g.globalAlpha=Math.min(1,X.beam.t*3);g.fillStyle='rgba(255,159,192,.5)';g.fillRect(X.beam.x-18,X.beam.y-600,36,600);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(X.beam.x-5,X.beam.y-600,10,600)}
  // small counters over Ren
  const tags=[];if(u.fist&&X.fist)tags.push(['FIST','#fff4c0']);if(u.stair&&X.st3>0)tags.push(['x2.5 ×'+X.st3,'#e8d2a0']);if(u.council&&X.cn4)tags.push(['◆'.repeat(X.cn4),'#ffd86a']);if(u.weight&&X.wt)tags.push([X.wt+'⚖','#ffd86a']);if(X.hk.length)tags.push(['⚓'+X.hk.length,'#ffd86a']);if(u.hunt&&X.hunt>=3)tags.push(['HUNT','#c9a25a']);if(u.wyrm&&X.wy)tags.push(['◈'+X.wy,'#9fd8a0']);if(rlOn().forty&&X.fs)tags.push([X.fs+'/40','#ffd86a']);if(X.brim>0)tags.push(['+60% ×'+X.brim,'#ffa63a']);
  if(tags.length){g.globalAlpha=.9;g.font='700 13px "Barlow Condensed",sans-serif';g.textAlign='center';tags.forEach((t,i)=>{g.fillStyle=t[1];g.fillText(t[0],p.x+(i-(tags.length-1)/2)*44,p.y-96)})}
  g.restore()}
function kitMul(){return 1}
function kitCd(){return 1}
function kitKill(e){}
function kitLift(){return B&&B.kc&&B.kc.lift||0}
function kitFx(x,y,col,n,sp){for(let i=0;i<n&&B.fx.length<320;i++){const a=rnd(0,6.283),s=rnd(sp*.4,sp);B.fx.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.25,.55),m:.55,col,s:rnd(1.5,3.5)})}}
function kitBlade(hx,hy,ba,len,al,sc){if(len<4||al<=0)return;if(sc&&sc!==1){g.save();g.translate(hx,hy);g.scale(sc,sc);kitBlade(0,0,ba,len/sc,al,1);g.restore();return}const c=Math.cos(ba),s=Math.sin(ba),nx=-s,ny=c,P=(d,w)=>[hx+c*d+nx*w,hy+s*d+ny*w];
  const shape=(w,ex)=>{const b0=10,tipS=len*.82;const q=[P(b0-ex,w),P(tipS,w),P(len+ex*1.2,0),P(tipS,-w),P(b0-ex,-w)];g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)g.lineTo(q[i][0],q[i][1]);g.closePath()};
  for(const [w,ex,col,a] of [[16,10,'#1a5cff',.16],[10,6,'#3aa8ff',.3],[6,2,'#8fd8ff',.65]]){g.fillStyle=hexA(col,a*al);shape(w,ex);g.fill()}
  g.fillStyle=hexA('#eaf8ff',.95*al);shape(3.6,0);g.fill();g.strokeStyle=hexA('#ffffff',al);g.lineWidth=1.2;g.beginPath();const f0=P(12,0),f1=P(len*.8,0);g.moveTo(f0[0],f0[1]);g.lineTo(f1[0],f1[1]);g.stroke();
  // guard, grip, pommel
  const ga=P(9,-11),gb=P(9,11);g.strokeStyle=hexA('#ffe9a8',al);g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(ga[0],ga[1]);g.lineTo(gb[0],gb[1]);g.stroke();
  const h0=P(-9,0),h1=P(8,0);g.strokeStyle=hexA('#9fe0ff',.8*al);g.lineWidth=3;g.beginPath();g.moveTo(h0[0],h0[1]);g.lineTo(h1[0],h1[1]);g.stroke();g.fillStyle=hexA('#ffe9a8',al);g.beginPath();g.arc(h0[0],h0[1],2.6,0,6.283);g.fill();
  if(Math.random()<.35){const d=rnd(20,len*.8),a0=P(d,0);g.strokeStyle=hexA('#e8fbff',.8*al);g.lineWidth=1.2;rlZig(a0[0],a0[1],a0[0]+nx*rnd(-24,24)+c*rnd(4,16),a0[1]+ny*rnd(-24,24)+s*rnd(4,16),4,3)}}
function kitRune(x,y,r,rot,col,al,fl){if(al<=0||r<2)return;g.save();g.translate(x,y);g.scale(1,fl);g.rotate(rot);g.strokeStyle=hexA(col,al);
  g.lineWidth=2.2;g.beginPath();g.arc(0,0,r,0,6.283);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,r*.82,0,6.283);g.stroke();g.beginPath();g.arc(0,0,r*.38,0,6.283);g.stroke();
  for(let i=0;i<16;i++){const a=i*.3927,c=Math.cos(a),s2=Math.sin(a),m=r*.91;g.beginPath();if(i%2){g.moveTo(c*m-s2*3,s2*m+c*3);g.lineTo(c*m+s2*3,s2*m-c*3);g.moveTo(c*(m-3),s2*(m-3));g.lineTo(c*(m+3),s2*(m+3))}else{g.arc(c*m,s2*m,2,0,6.283)}g.stroke()}
  g.lineWidth=1.5;for(const o of [0,Math.PI]){g.beginPath();for(let i=0;i<3;i++){const a=o+i*2.094-1.5708;i?g.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8):g.moveTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8)}g.closePath();g.stroke()}
  const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,hexA(col,.18*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,6.283);g.fill();g.restore()}
function kitCirc(o){const K=B.kc;(K.circ=K.circ||[]).push(Object.assign({t:0,l:.4,rot:0,spd:5,fl:1,col:'#9fe0ff',follow:0,dx:0,dy:0},o))}
function kitDraw(){const K=B&&B.kc;if(!K||K.falls)return;const p=B.p;g.save();
  const C=K.crater;if(C){const a=Math.min(1,C.t/.6),k=Math.min(1,(3.2-C.t)/.25);if(!C.cr){C.cr=[];for(let i=0;i<9;i++){const an=i*.7+rnd(-.2,.2),pts=[[0,0]];let r=0;while(r<150){r+=rnd(18,30);pts.push([Math.cos(an+rnd(-.25,.25))*r,Math.sin(an+rnd(-.25,.25))*r*.4])}C.cr.push(pts)}}
    g.fillStyle=hexA('#120804',.6*a);g.beginPath();g.ellipse(C.x,C.y,150*k,60*k,0,0,6.283);g.fill();g.fillStyle=hexA('#2a1208',.7*a);g.beginPath();g.ellipse(C.x,C.y,70*k,28*k,0,0,6.283);g.fill();
    g.globalCompositeOperation='lighter';const pu=.75+.25*Math.sin(T*7);
    for(const pts of C.cr){for(const [w,col,al] of [[6,'#ff5a1a',.35],[2.2,'#ffd08a',.9]]){g.strokeStyle=hexA(col,al*a*pu);g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(C.x+q[0]*k,C.y+q[1]*k):g.moveTo(C.x,C.y));g.stroke()}}
    const gr=g.createRadialGradient(C.x,C.y,0,C.x,C.y,130);gr.addColorStop(0,hexA('#ff9a3a',.35*a*pu));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(C.x,C.y,130,52,0,0,6.283);g.fill();
    if(Math.random()<.5)B.fx.length<320&&B.fx.push({k:'p',x:C.x+rnd(-110,110),y:C.y+rnd(-35,35),vx:rnd(-10,10),vy:rnd(-90,-40),l:rnd(.4,.8),m:.8,col:Math.random()<.5?'#ffb35a':'#ff6a1a',s:rnd(1.5,3)});
    g.globalCompositeOperation='source-over'}
  g.globalCompositeOperation='lighter';
  if(K.circ)for(const c of K.circ){const f=Math.min(1,c.t/c.l),r=c.r0+(c.r1-c.r0)*(1-Math.pow(1-f,3)),al=(f<.15?f/.15:1)*(f>.7?(1-f)/.3:1)*(c.a||1);const x=c.follow?p.x+c.dx:c.x,y=c.follow?p.y+c.dy-kitLift()*0:c.y;kitRune(x,y,r,c.rot+c.t*c.spd,c.col,al,c.fl)}
  if(K.aeT>0){kitRune(p.x,p.y,78,T*1.4,'#ffe9a8',.45*Math.min(1,K.aeT/.4),.38)}
  // Stormblade: dash streak
  if(K.dash){const d=K.dash,a=d.t/.25;const gr=g.createLinearGradient(d.x0,d.y0,d.x1,d.y1);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,hexA('#8fd8ff',.55*a));g.strokeStyle=gr;g.lineWidth=30*a+4;g.lineCap='round';g.beginPath();g.moveTo(d.x0,d.y0-26);g.lineTo(d.x1,d.y1-26);g.stroke();g.strokeStyle=hexA('#ffffff',a);g.lineWidth=2;rlZig(d.x0,d.y0-26,d.x1,d.y1-26,14,10)}
  // Stormblade: swing smear + blade
  if(K.sw&&K.sw.ph==='sum'){const S=K.sw,hx=p.x+Math.cos(S.a)*16,hy=p.y-30+Math.sin(S.a)*16;g.fillStyle=hexA('#9fe0ff',.35*(1-S.t/S.l));g.beginPath();g.arc(hx,hy,26,0,6.283);g.fill()}
  if(K.vfx)for(const v of K.vfx){const f=v.t/v.l,n=(ASC.VFX&&ASC.VFX[v.k]||{n:6}).n,fr=v.still?v.fr0:Math.floor(f*n),x=v.follow?p.x+v.dx:v.x,y=v.follow?p.y+v.dy:v.y,sc=v.still?v.sc*(.7+.5*f):v.sc,al=v.still?1-f:(f>.8?(1-f)/.2:1);vfxDraw(v.k,v.row,fr,x,y,v.rot,sc,al,v.flip);
    if(v.k==='sl'&&!v.still){vfxDraw(v.k,v.row,fr,x,y,v.rot,sc*(v.hit?1:.86),al*.75,v.flip);
      if(!v.hit&&f<.5&&(v.row===1||v.row===2)){const R=sc*38,b=v.rot+1.5708,sp=1.0;g.strokeStyle=hexA('#f2fdff',.7*(1-f/.5));g.lineWidth=1.2;for(let q=0;q<1;q++){g.beginPath();for(let i=0;i<=16;i++){const an=b-sp+2*sp*i/16,rr=R*(.95+Math.random()*.1);const px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr*.9;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}}}}
  if(K.slc)for(const c of K.slc){const t=c.t-(c.dl||0);if(t<0)continue;const q=t/c.l,eo=x=>1-Math.pow(1-x,3),h=eo(Math.min(1,q/.5)),tl=eo(Math.max(0,(q-.2)/.8)),al=(c.al||1)*(q>.6?1-(q-.6)/.4:1);crescent(p.x,p.y-36,c.R*(1+.08*q),c.a0+(c.a1-c.a0)*tl,c.a0+(c.a1-c.a0)*h,c.th*(1-.35*q),al,c.sy,0)}
  if(K.sw&&K.sw.ph!=='sum'||K.sw&&K.sw.t>K.sw.l*.4){const S=K.sw,Q=renSword(p,S),hx=Q?Q.x:p.x+Math.cos(S.ang)*9,hy=Q?Q.y:p.y-36+Math.sin(S.ang)*5,L=Math.min(35,S.len*.32),al=S.al==null?1:S.al;
    for(let i=0;i<S.hist.length;i++){const h=S.hist[i],k=1-h.t/.11;kitBlade(hx,hy,h.a,L,al*.2*k,.58)}
    kitBlade(hx,hy,S.ang,L,al,.58);const tx=hx+Math.cos(S.ang)*L,ty=hy+Math.sin(S.ang)*L,gr=g.createRadialGradient(tx,ty,0,tx,ty,10);gr.addColorStop(0,hexA('#ffffff',.5*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(tx,ty,10,0,6.283);g.fill();
    if(Math.random()<.5){g.strokeStyle=hexA('#e8fbff',.8*al);g.lineWidth=1.3;rlZig(hx,hy,tx,ty,5,6)}}
  // Stormblade: crescent waves
  for(const w of K.waves){const al=Math.max(0,1-w.d/w.max),Rw=w.w*.72,sp=w.big?.95:.85,th=w.big?15:11;for(let j=2;j>=0;j--){const o=j*20,cx=w.x-Math.cos(w.a)*(Rw+o),cy=w.y-Math.sin(w.a)*(Rw+o);crescent(cx,cy,Rw,w.a-sp*(1-j*.12),w.a+sp*(1-j*.12),th*(1-j*.3),(j?.3/j:1)*(.9*al+.1),1,1)}}
  // Aegis
  if(K.aeT>0&&K.sp){const a=Math.min(1,K.aeT/.4,(K.aeM-K.aeT)/.25+.2);
    const gr=g.createRadialGradient(p.x,p.y-26,10,p.x,p.y-26,92);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.8,hexA('#ffe9a8',.08*a));gr.addColorStop(1,hexA('#ffe9a8',.22*a));g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y-26,92,66,0,0,6.283);g.fill();
    g.strokeStyle=hexA('#fff4c0',.35*a);g.lineWidth=1.5;g.setLineDash([4,7]);g.lineDashOffset=-T*40;g.beginPath();g.ellipse(p.x,p.y-26,64,44,0,0,6.283);g.stroke();g.setLineDash([]);
    K.sp.forEach((s,i)=>{const an=T*4.2+i*1.5708;g.strokeStyle=hexA('#ffe9a8',.45*a);g.lineWidth=6;g.beginPath();g.ellipse(p.x,p.y-26,64,44,0,an-.7,an);g.stroke();
      const sx=.55+.45*Math.abs(Math.cos(an)),h=22;g.save();g.translate(s.x,s.y);g.scale(sx,1);
      const sg=g.createLinearGradient(0,-h,0,h);sg.addColorStop(0,hexA('#ffffff',.95*a));sg.addColorStop(.5,hexA('#ffe08a',.75*a));sg.addColorStop(1,hexA('#c88a2a',.6*a));g.fillStyle=sg;
      g.beginPath();g.moveTo(0,-h);g.lineTo(15,-h*.55);g.lineTo(13,h*.35);g.lineTo(0,h);g.lineTo(-13,h*.35);g.lineTo(-15,-h*.55);g.closePath();g.fill();g.strokeStyle=hexA('#ffffff',a);g.lineWidth=2;g.stroke();
      g.strokeStyle=hexA('#8a5a10',.7*a);g.lineWidth=2;g.beginPath();g.moveTo(0,-h*.55);g.lineTo(0,h*.6);g.moveTo(-7,-h*.1);g.lineTo(7,-h*.1);g.stroke();g.restore()});
    g.fillStyle=hexA('#ffe9a8',.6*a);g.fillRect(p.x-26,p.y+12,52*(K.aeT/K.aeM),3)}
  if(K.bfx)for(const b of K.bfx){const f=1-b.t/.3;g.strokeStyle=hexA('#fff4c0',1-f);g.lineWidth=3*(1-f)+1;g.beginPath();for(let i=0;i<6;i++){const an=i*1.047+.5,r=8+22*f;i?g.lineTo(b.x+Math.cos(an)*r,b.y+Math.sin(an)*r):g.moveTo(b.x+Math.cos(an)*r,b.y+Math.sin(an)*r)}g.closePath();g.stroke()}
  if(K.fly)for(const f of K.fly){const al=f.t/.45;g.save();g.translate(f.x,f.y);g.rotate(f.r);g.fillStyle=hexA('#ffe08a',.8*al);g.beginPath();g.moveTo(0,-20);g.lineTo(14,-11);g.lineTo(12,8);g.lineTo(0,20);g.lineTo(-12,8);g.lineTo(-14,-11);g.closePath();g.fill();g.strokeStyle=hexA('#ffffff',al);g.lineWidth=2;g.stroke();g.restore();
    g.strokeStyle=hexA('#ffe9a8',.4*al);g.lineWidth=8;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x-f.vx*.06,f.y-f.vy*.06);g.stroke()}
  // Comet
  if(K.leap){const L=K.leap,f=Math.min(1,L.t/L.l),pu=.6+.4*Math.sin(T*20),rr=215*(1-.35*f);
    g.strokeStyle=hexA('#ff8a3a',.55*pu);g.lineWidth=3;g.beginPath();g.ellipse(L.x1,L.y1,rr,rr*.4,0,0,6.283);g.stroke();g.fillStyle=hexA('#ff6a1a',.10+.12*f);g.beginPath();g.ellipse(L.x1,L.y1,rr,rr*.4,0,0,6.283);g.fill();
    g.strokeStyle=hexA('#ffd08a',.8);g.lineWidth=2;for(let i=0;i<4;i++){const an=i*1.5708+T*2;g.beginPath();g.moveTo(L.x1+Math.cos(an)*rr*.55,L.y1+Math.sin(an)*rr*.22);g.lineTo(L.x1+Math.cos(an)*rr*.85,L.y1+Math.sin(an)*rr*.34);g.stroke()}
    K.tr=K.tr||[];K.tr.push({x:p.x,y:p.y-30-K.lift});if(K.tr.length>14)K.tr.shift();
    for(let i=1;i<K.tr.length;i++){const a0=K.tr[i-1],a1=K.tr[i],q=i/K.tr.length;g.strokeStyle=hexA(f>.5?'#ffffff':'#ffb35a',.5*q);g.lineWidth=34*q;g.lineCap='round';g.beginPath();g.moveTo(a0.x,a0.y);g.lineTo(a1.x,a1.y);g.stroke();g.strokeStyle=hexA('#ff6a1a',.35*q);g.lineWidth=50*q;g.stroke()}
    const cx=p.x,cy=p.y-30-K.lift,gr=g.createRadialGradient(cx,cy,0,cx,cy,48);gr.addColorStop(0,hexA('#ffffff',.9));gr.addColorStop(.35,hexA('#ffcf6a',.6));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,48,0,6.283);g.fill();
    if(Math.random()<.8)kitFx(cx,cy,Math.random()<.5?'#ffcf6a':'#ff6a1a',2,120)}else if(K.tr)K.tr=null;
  if(K.flash>0){g.fillStyle=hexA('#fff6e0',.45*K.flash/.25);g.fillRect(0,0,AW,AH)}
  for(const z of K.arcs){g.strokeStyle=hexA('#5fc8ff',.5*Math.min(1,z.t/.16));g.lineWidth=6;rlZig(z.x0,z.y0,z.x,z.y,12,7);g.strokeStyle=hexA('#ffffff',Math.min(1,z.t/.16));g.lineWidth=2;rlZig(z.x0,z.y0,z.x,z.y,12,7)}
  g.globalCompositeOperation='source-over';g.restore()}
function kitHud(){const el=$('k_kit');if(!el||!B)return;const K=B.kc,v=K&&K.cd>0&&K.max?Math.ceil(K.cd/K.max*40)/40:0;if(_dc.k_kit!==v){_dc.k_kit=v;el.style.setProperty('--p',v)}}
/* reactions */
function bkWho(){if(!B)return null;if(B.helper&&BKX.f[B.helper.id])return B.helper.id;if(B.witness&&BKX.f[B.witness])return B.witness;if(B.prot&&BKX.f[B.prot.id])return B.prot.id;return null}
function bkPick(a){return a[Math.floor(Math.random()*a.length)]}
let bkEl=null,bkT=0;
function bark(id,line){if(!line)return;if(!bkEl){bkEl=document.createElement('div');bkEl.id='bark';bkEl.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 118px);transform:translateX(-50%);max-width:min(88vw,420px);background:rgba(12,14,18,.9);border:1px solid rgba(232,220,190,.35);border-left:3px solid #e8c37a;border-radius:10px;padding:8px 12px;font:15px/1.3 "Crimson Pro",Georgia,serif;color:#efe6d4;z-index:60;pointer-events:none;transition:opacity .3s;opacity:0';document.body.appendChild(bkEl)}
  const c=CAST[id],nm=c?fillN(c.name):'';bkEl.innerHTML=(nm?`<b style="color:#e8c37a;font-family:'Barlow Condensed',sans-serif;letter-spacing:.03em">${esc(nm)}</b> `:'')+esc(fillN(line).replace('{t}',B?fmtT(B.t):''));bkEl.style.opacity=1;clearTimeout(bkT);bkT=setTimeout(()=>{bkEl.style.opacity=0},3800)}
function bkSay(kind){if(!B||B.ended)return;B.bk=B.bk||{};const now=B.t;if(B.bk.last&&now-B.bk.last<7)return;if(B.bk[kind]&&now-B.bk[kind]<22)return;const who=bkWho();
  if(!who){B.bk.missed=B.bk.missed||kind;return}const L=BKX.f[who][kind];if(!L)return;B.bk.last=now;B.bk[kind]=now;bark(who,bkPick(L))}
/* Dynamic reactions: whoever is with him reacts to the move he just used. First sight is a question; after that the line depends on how strong he has become. */
const DYN={
 blade:{first:["It came out of your hand. The sword came out of your hand.","Where did that come from? You had nothing a second ago.","It's gone. Where did it go? It was right there."],
  lo:["Your papers say E-minus. That was not E-minus.","Careful. You nearly took my ear off.","Your hand's still glowing where you held it."],
  mid:["It came out quicker that time. I barely saw it.","It's longer than last time. I'm sure of it.","That cut went through the wall behind them too."],
  hi:["I don't think anything could stop that sword.","The air's still humming where you swung it.","I used to worry about you. Now I worry about them."]},
 aegis:{first:["What are those? Shields? Where are they coming from?","Things are bouncing off you. Why are things bouncing off you?","Those lights around you. Are they yours?"],
  lo:["Stay behind the lights. Got it.","That one should have hit you. It didn't.","I'm standing closer to you from now on."],
  mid:["They've stopped even trying to hit you.","More shields than last time. Four? Five?","You didn't even look. The shields did it for you."],
  hi:["Nothing gets through that. Nothing.","They're hitting it like rain on a window.","I've seen city walls with more gaps in them."]},
 comet:{first:["You jumped. You went up past the roofs. People don't do that.","Where did you go? Up? How far up?","Did you just fall out of the sky on purpose?"],
  lo:["My ears are still ringing.","The ground's still hot where you landed.","Warn me before you do that. Please."],
  mid:["That hole wasn't there before you landed.","You came down right on the biggest group. You aimed that.","I felt that through my boots."],
  hi:["That shook windows three streets away.","There's a crater. You made a crater.","I don't think you need the ground any more."]},
 starfall:{first:["Did the stars just fall on them? Was that you?","Lights came down out of the sky. Tell me that was you.","You pointed up. Then the sky answered."],
  lo:["One of those landed far too close to me.","Is it safe to look up now?","The ground's full of little burnt holes."],
  mid:["You're calling more down every time.","They hit exactly where you looked.","I'm getting used to the sky falling. I don't like that."],
  hi:["It's like a storm that does what it's told.","The whole street lit up. Every window.","Nobody stands under that and gets back up."]},
 thousand:{first:["How many was that? A hundred? More?","The air was full of them. All of them yours?","What did you just do? Everything went white."],
  lo:["I can't see. Give me a second. I can't see.","My hair's standing up. All of it.","That's not a mote. That's a lot of motes."],
  mid:["You did it again. The air still tastes of it.","They didn't even have time to turn round.","I counted to a hundred and gave up."],
  hi:["That wasn't a spell. That was weather.","There's nobody left to hit. You know that, right?","If the Registry saw that, they'd need a new letter."]},
 skip:{first:["They all got pulled in. Like water down a drain. Was that you?","You threw something and everything fell into it. What was that?","Where did they all go? They went into that little knot of light."],
  lo:["My boots slid towards it. Warn me next time.","It pulled the rubbish in too. Handy.","Everything just... went to one spot."],
  mid:["That pull is getting stronger.","You throw it and they line up for you. Neat.","Even the big one couldn't hold on."],
  hi:["It's like you pulled the plug out of the street.","Nothing can stand still near that.","I felt it in my teeth from here."]},
 volley:{first:["A whole ring of darts. They just waited in the air. Then they went. How?","They hung there. Like wasps. Then they all picked someone.","Where did that ring come from? It was all around you."],
  lo:["Some of them nearly picked me.","It's like a swarm that knows who to sting.","That's a lot of little holes."],
  mid:["More darts than last time. I counted.","They didn't miss once.","They wait for you to say go. Don't they?"],
  hi:["A wall of darts. Then no wall. Then no enemies.","They don't hang around now. They're gone before I blink.","I've seen fewer bees in a hive."]},
 halo:{first:["There's a crown of lights going round your head. Are you a king now?","Those lights are shooting by themselves. You're not even aiming.","They ate that arrow. The lights ate it."],
  lo:["Don't point that crown at me.","It shoots while you run. That's not fair. Good, but not fair.","Your hair's sticking up under it."],
  mid:["They catch everything thrown at you.","It lasts longer every time.","I stopped ducking. The crown does it for me."],
  hi:["Nothing gets near your head now. Nothing.","It's like a storm with a hat on.","Even their best shots just vanish into it."]},
 needle:{first:["That went straight through them. And the next one.","What was that line? It was so bright.","You held it, and then it just went. Like a nail."],
  lo:["Remind me never to stand in front of you.","There's a hole in the wall now. A neat one.","It went through three of them. Three."],
  mid:["You aimed that one. I watched you aim it.","Straighter than a ruler.","It's going further every time."],
  hi:["I think that went through the whole district.","I didn't even see it leave your hand.","You could hit a coin from across the river."]}
};
const DYNP={
 pia:{skip:"They all fell into the little ball! Do it to Bo's homework.",volley:"A RING of darts. They waited for you! Why do they wait for you?",halo:"You've got a CROWN. A light crown. I want one.",blade:"It came out of your HAND. A whole sword. Out of your HAND.",aegis:"Do it again. Can I stand in it? I'm standing in it.",comet:"You FLEW. Don't tell me you jumped. You flew.",starfall:"You made the sky fall down. I'm telling everyone. I'm not telling anyone.",thousand:"That was the best thing I've ever seen and I'm never sleeping again.",needle:"Teach me that one. I'll be careful. Mostly."},
 maren:{skip:"You pulled them all into one place. Like sweeping a floor. Who taught you to sweep like that?",volley:"All those little darts. In a ring. Around my son.",halo:"You've got a crown of lights. I don't know whether to be proud or scared.",blade:"Something came out of your hand. Was that a sword? Who taught you that?",aegis:"Those lights. Are they keeping you safe? Good. Keep them.",comet:"Get down from... oh. You're down. Don't do that again.",starfall:"That was you? The lights? Look at me. That was you?",thousand:"I'm your mother and I've never seen that. Why have I never seen that?",needle:"That's dangerous. Be careful where you point it."},
 ama:{blade:"A sword? Out of your hand? {N}, what is that?",aegis:"What are those lights going round you? Are they yours?",comet:"You went over the roof. People don't go over roofs!"},
 varga:{blade:"A sword. Your papers say projectile. Explain the sword.",aegis:"Shields. You don't have shields. And yet. Shields.",comet:"Mr Vey. Where are you going? Up? Why up?"},
 corin:{blade:"Where did that blade come from? That's not in your file.",aegis:"Those shields aren't Registry issue. What are they?",comet:"You left the ground. Nobody told me you could leave the ground."},
 penhallow:{blade:"A sword now. Where was the sword hiding?",aegis:"Shields that move on their own. Interesting.",comet:"Up and down like a siege stone. Very interesting."},
 bran:{skip:"Pulled them all into a heap. Saves walking.",volley:"Darts in a ring. Like wasps with manners.",halo:"Lights round your head. Don't let it go to your head.",blade:"Sword out of thin air. Right. Of course it is.",aegis:"Shields. Good. Means I don't have to be one.",comet:"Next time you go up, take me. No. Don't.",starfall:"Long time doing this job. Never seen the sky help.",thousand:"I've stood next to B-ranks. None of them did that.",needle:"Clean hole. I respect a clean hole."}
};
/* After the fight: the watcher asks about the move they saw, not just the sparks. W = the watcher. */
const ASK={
 _:{starfall:[['W',"And the lights that fell out of the sky. Right where you pointed. Was that you?"],['me',"Maybe a little."],['W',"There's no 'a little' with the sky."]],
  thousand:[['W',"And that last thing. The air went white. How many sparks was that? A hundred?"],['me',"I don't really count them."],['W',"Somebody will. Somebody always counts."]],
  skip:[['W',"And that thing you threw. Everything got sucked into it. Like a drain."],['me',"It pulls. Then it pops."],['W',"Pulls and pops. That's not a spell they teach at the Registry."]],
  volley:[['W',"And that ring of darts. They waited in the air. Then they all went at once."],['me',"They wait for me."],['W',"Darts don't wait for people. Yours do. Think about that."]],
  halo:[['W',"And the crown of lights. It shot by itself. It ate arrows."],['me',"It looks after my head."],['W',"Most people use a hat."]],
  needle:[['W',"And that line of light. It went through three of them, then the wall."],['me',"I aimed it."],['W',"That's what worries me. You aimed it."]]},
 ama:{blade:[['ama',"And the sword. Don't tell me there was no sword. It came out of your hand. Then it was gone."],['me',"It just comes when I need it."],['ama',"Give me your hand. ... It's hot. Of course it's hot. Does it burn after?"],['me',"A bit."],['ama',"Then that's one more thing for my notes."]],
  aegis:[['ama',"And those lights going round you. Things hit them and bounced off. What are they?"],['me',"Shields. I think. They just turn up."],['ama',"Good. I like anything that keeps you in one piece. I'd still like to know where they come from."]],
  comet:[['ama',"And you jumped. Over the roofs. Then you came down like a dropped anvil."],['me',"I landed okay."],['ama',"Knees, {N}. Nobody's knees do that. Sit. I'm looking at your knees."]]},
 varga:{blade:[['varga',"And then there's the sword."],['varga',"Your papers say projectile. A sword made of lightning is not a projectile, Mr Vey. I don't have a form for it."],['me',"Maybe it's a very short projectile."],['varga',"Don't be clever. It makes me want to write things down."]],
  aegis:[['varga',"And the shields. Four of them. They caught the shots and sent them back."],['varga',"Projectile casters throw things. They don't catch them. Who taught you to catch?"],['me',"Nobody. They just started."],['varga',"That is the worst answer you could give me. Thank you for it."]],
  comet:[['varga',"You also jumped about forty feet straight up."],['varga',"Then you came down on them like a bell off a tower. The floor is cracked. I checked."],['me',"I can pay for the floor."],['varga',"It's a sewer, Mr Vey. I'm not worried about the floor."]]},
 corin:{blade:[['corin',"And the blade. Where does a projectile caster get a blade?"],['me',"It's just light. Shaped a bit."],['corin',"Light doesn't cut through a shield. I'll have to write 'blade, origin unknown'. I hate writing 'unknown'."]],
  aegis:[['corin',"The shields too. One stopped a bolt at the back of your head. You never turned round."],['me',"They look out for me."],['corin',"Shields don't look. Unless yours do. Then that's another line in my report."]],
  comet:[['corin',"And you left the ground. Higher than the culvert roof. I watched you go up and come down."],['me',"Big jump."],['corin',"I've trained jumpers for ten years. That wasn't a jump. That was a fall you picked."]]},
 maren:{blade:[['maren',"And that sword. Out of your hand, like pulling a thread out of a sleeve."],['maren',"Does it hurt? Tell me the truth."],['me',"It tingles. Like when your foot goes to sleep."],['maren',"Then be careful with it. You only get two hands."]],
  aegis:[['maren',"The little lights going round you. They stopped every stone."],['me',"They keep me safe."],['maren',"Good. Then I'll stop holding my breath every time you go out. A little."]],
  comet:[['maren',"And you jumped over the washing lines. Over the roofs."],['me',"Sorry about the sheets."],['maren',"Forget the sheets. You flew, {N}. My son flew, and I was holding a peg."]]},
 penhallow:{blade:[['penhallow',"And a sword out of nowhere. Your file doesn't mention a sword."],['me',"It's new-ish."],['penhallow',"The army would pay a lot for new-ish."]],
  aegis:[['penhallow',"Shields that think for themselves. Do you know how many soldiers I'd trade for that?"],['me',"Please don't."],['penhallow',"I said 'would'. Listen to my words."]],
  comet:[['penhallow',"You dropped out of the sky like a siege stone. On a field, that breaks a line of men."],['me',"I don't want to break lines."],['penhallow',"Nobody does. Then one day they do."]]}
};
/* Which moves a watcher saw. The one he used most is saved as flag ask_<who>_<move>, so later scenes can ask about it ({ask:'who'} in a story step). */
const ASKK=['blade','aegis','comet','thousand','starfall','needle','halo','volley','skip'];
function abSeen(ab){if(!B||!B.witness||!DYN[ab])return;B.abN=B.abN||{};B.abN[ab]=(B.abN[ab]||0)+1;B.lastAb=ab;if(B.seen)askMark()}
function askMark(){const w=B&&B.witness;if(!w||w==='crowd'||!B.abN)return;let best=null,n=0;for(const k of ASKK){const c=(B.abN[k]||0)+(k===P.kit?.5:0);if(B.abN[k]&&c>n){n=c;best=k}}if(!best)return;for(const k of ASKK)delete P.flags['ask_'+w+'_'+k];P.flags['ask_'+w+'_'+best]=1}
function askSteps(w){const L=(ASK[w]||{}),out=[];let tail=out;for(const k of ASKK){const lines=L[k]||(ASK._[k]||[]).map(x=>[x[0]==='W'?w:x[0],x[1]]);if(!lines.length)continue;const node={if:'ask_'+w+'_'+k,then:lines,else:[]};tail.push(node);tail=node.else}return out}
function dynBand(){const t=+P.tier||0,r=P.rk?1:0;return t+r>=6?'hi':t+r>=3?'mid':'lo'}
function dynWho(){if(!B)return null;if(B.helper&&CAST[B.helper.id])return B.helper.id;if(B.prot&&CAST[B.prot.id])return B.prot.id;if(B.witness&&B.witness!=='crowd'&&B.seen&&CAST[B.witness])return B.witness;return null}
function dynSay(ab,force){if(!B||B.ended||!DYN[ab])return false;B.bk=B.bk||{};const now=B.t;if(B.bk.last&&now-B.bk.last<6)return false;const who=force&&CAST[force]?force:dynWho();if(!who)return false;
  P.flags.dynS=P.flags.dynS||{};const key=who+':'+ab,hall=P.flags.c1_show&&ab===P.kit&&['pia','quill','a1_coat'].includes(who),first=!P.flags.dynS[key]&&!hall;if(!first&&B.bk['d_'+ab]&&now-B.bk['d_'+ab]<25)return false;
  const line=first?((DYNP[who]&&DYNP[who][ab])||bkPick(DYN[ab].first)):bkPick(DYN[ab][dynBand()]);
  P.flags.dynS[key]=1;B.bk.last=now;B.bk['d_'+ab]=now;bark(who,line);
  if(first&&B.prot&&B.prot.id===who&&!P.knows.includes(who)){P.knows.push(who);P.flags['saw_'+who]=1;setTimeout(()=>{if(B)toast(fillN(CAST[who].name)+' knows.')},1400)}
  return true}
function bkSkill(big){if(!B)return;B.bk=B.bk||{};B.bk.sk=B.t;B.bk.sk0=B.kills;if(big)setTimeout(()=>bkSay('big'),600)}
function bkKill(){if(!B||!B.bk||B.bk.sk==null)return;if(B.t-B.bk.sk<1.3&&B.kills-B.bk.sk0>=4){B.bk.sk=null;bkSay('big')}}
function bkLoot(x){if(!B)return;if(x.r>=4){P.flags=P.flags||{};const best=P.flags.bkLoot;if(!best||x.r>best.r)P.flags.bkLoot={r:x.r,n:ASC.loot.name(x)};B.bk=B.bk||{};const who=bkWho();if(who&&BKX.f[who].loot&&!(B.bk.loot&&B.t-B.bk.loot<10)){B.bk.loot=B.t;B.bk.last=B.t;setTimeout(()=>bark(who,bkPick(BKX.f[who].loot)),900)}}}
function bkHub(){if(mode!=='hub'||!P||!P.flags||!P.flags.bkLoot)return;const L=P.flags.bkLoot;delete P.flags.bkLoot;save();const k=L.r>=5?'myth':'leg',pool=['pia','odile','maren'];if(P.ch>=2)pool.push('wex','wex');const who=bkPick(pool.filter(w=>BKX.h[w]&&BKX.h[w][k]));if(who)bark(who,bkPick(BKX.h[who][k]))}
/*BKXEND*/
/*RM*/const RKS=['E','D','C','B','A','S'],RKD=['Slight','Moderate','Considerable','Severe','Exceptional','Unclassified'];
function rkScore(){return (P.lv||1)+Math.min(20,(P.rn||0)/2)}
function trueRank(){const v=rkScore(),cut=[10,18,26,34,44,999];let i=0;while(v>=cut[i])i++;i=Math.min(5,i);const lo=i?cut[i-1]:1,hi=i<5?cut[i]:51,f=(v-lo)/(hi-lo);return RKS[i]+(f<1/3?'-':f<2/3?'':'+')}
function rkIdx(r){return RKS.indexOf(String(r||'E-')[0])}
function rkVal(r){r=String(r||'E-');return rkIdx(r)*3+(r[1]==='-'?0:r[1]==='+'?2:1)}
function rkWord(r){return ({'-':'-minus','+':'-plus'})[String(r)[1]]?String(r)[0]+({'-':'-minus','+':'-plus'})[String(r)[1]]:String(r)}
function rmOpen(){if(!P)return false;const i=CHAP.findIndex(c=>c.id==='c28');return i>=0&&P.ch>i}
function rmOff(){return P&&P.rk||'E-'}
function rmKnown(){return !!(P&&P.rk&&rkVal(P.rk)>=rkVal(trueRank()))}
function rmLines(old,nw){const up=rkVal(nw)-rkVal(old),hi=rkIdx(nw)>=4,first=!P.flags.rmN;
  if(up<=0)return [['Proctor Quill','Same as last time. Good. I hate paperwork.'],['A clerk','Shall I file it under "no change", sir?'],['Proctor Quill','File it under "Thursday".']];
  const L=[];if(first)L.push(['A boy with ticket twelve','He was the E-minus. Two springs ago. I was on the bench.']);
  if(hi)L.push(['A clerk, very quietly','I\'ll need a different form for that.']);else L.push(['A clerk','That\'s a jump. That\'s a real jump.']);
  L.push(['Somebody near the door','Run and tell the Inspectorate. No. Walk. Walk.']);
  if(hi)L.push(['A girl with ticket fourteen','Can you ask for the old one back?']);
  L.push(['Proctor Quill','Category: projectile. Descriptor: give me a moment.']);return L}
function rmSheet(){const o=rmOff(),seal=P.flags.a4_read&&!P.flags.rmSeal,n=P.flags.rmN||0;
  const body=`<p style="color:var(--dim);margin:0 0 8px;font-style:italic">The Hall of Measurement. Same benches, same green felt, a new scorch or two. Proctor Quill keeps a chair free for walk-ins now.</p>
  <div class="papers"><span class="st">REGISTRY</span><b>ON FILE</b><br>${esc(P.name)} Vey · Rank: <b>${rkWord(o).toUpperCase()}</b><br>Assessor's note: <i>${n?RKD[rkIdx(o)]:'Negligible'}.</i></div>
  <p style="margin:10px 0 6px">${seal?'The sealed papers from the second reading are still in your coat. Quill can open them with you, and read you again to check.':'Quill will read you again whenever you ask.'} Whatever the plates say goes in the Registry, and the Registry is not good at keeping secrets.</p>
  <p style="color:#ffb35a;margin:0 0 10px;font-size:14px">After this, everyone knows your real rank. No more hiding it in fights: watchers already know. If you grow past it later, they will start wondering again.</p>
  <button class="btn p wide" id="rmGo">Get measured</button><button class="btn wide" id="rmNo" style="margin-top:6px">Not today</button>`;
  sheet('Measurement Hall',body,b=>{b.querySelector('#rmNo').addEventListener('click',()=>{au.sfx('ui');closeSheet()});b.querySelector('#rmGo').addEventListener('click',()=>{au.sfx('select');closeSheet();rmRun()})})}
function rmRun(){const old=rmOff(),nw=trueRank(),up=rkVal(nw)>rkVal(old),idx=rkIdx(nw);const seal=P.flags.a4_read&&!P.flags.rmSeal;
  const o={rank:nw,sub:'PROJECTILE · '+RKD[idx].toUpperCase(),big:idx>=2,lines:rmLines(old,nw),
    caps:[['raise',0,seal?'He breaks the seal. Quill reads the papers, then the plates.':'Same table. Same felt. Same proctor, a little older.'],['fly',0,idx>=2?'This time the mote does not drift.':'It drifts. Not as slowly as it used to.'],['hit',0,idx>=2?'It goes through the felt, and the board behind it.':'It leaves a mark. A small one. A real one.'],['stamp',0,'Quill reaches for the stamp. The pad is full this time.']]};
  startCine(o,()=>{P.rk=up||!P.rk?nw:old;P.flags.rmN=(P.flags.rmN||0)+1;P.flags.official=1;P.flags['rk_'+RKS[rkIdx(P.rk)]]=1;if(seal)P.flags.rmSeal=1;
    P.flags.heat=Math.max(+P.flags.heat||0,3);for(const id of ['maren','pia','odile','bran','wex','quill','varga','isolde','corin','hanne','marrow','teo'])if(CAST[id]&&!P.knows.includes(id))P.knows.push(id);
    save();toHub(up?'On file: '+rkWord(P.rk)+'. Everyone knows by evening.':'No change. Still '+rkWord(P.rk)+'.');if(up)setTimeout(rmBark,2200)})}
const RMB={lo:[['maren','I heard it from the baker before I heard it from you.'],['pia','I told everyone at school. Twice. Some of them twice each.'],['odile','A new number. Same boy who forgets his scarf.'],['wex','Your price just went up. So did mine, for knowing you.']],
 hi:[['maren','The baker gave me a free loaf. I don\'t know what to do with that.'],['pia','Nobody at school believes I\'m related to you. I\'ve started charging for proof.'],['odile','Half the Row came by asking if you\'re still the same. I said ask him yourself.'],['wex','Four people offered to buy your old papers. I said I\'d think about it. I\'m thinking.'],['varga','It\'s on paper now. That makes my job simpler and yours harder.'],['bran','I\'d say I knew. I didn\'t know. I guessed.']]};
function rmBark(){if(mode!=='hub'||!P||!P.rk)return;const pool=RMB[rkIdx(P.rk)>=4?'hi':'lo'].filter(x=>CAST[x[0]]);const x=pool[Math.floor(Math.random()*pool.length)];if(x)bark(x[0],x[1])}
function rmBtn(){let m=$('mMeas');const want=rmOpen();if(want&&!m){m=document.createElement('button');m.id='mMeas';m.className='btn';m.style.cssText='border-color:#f2c46a;color:#f2c46a';m.textContent='Measurement Hall';m.addEventListener('click',()=>{au.sfx('ui');rmSheet()});const r=$('mNote');r.parentNode.insertBefore(m,r)}if(m)m.style.display=want?'':'none';
  if(m&&want){const t=trueRank();m.innerHTML='Measurement Hall'+(P.rk&&rkVal(t)<=rkVal(P.rk)?'':' <span class="dot">!</span>')}}
/*RMEND*/
/*MARK*/const MK={
 where:{blade:'A mark like the hilt of a sword is burned into his palm, faint and blue. It is fading. Not fast enough.',aegis:'A shield-shaped mark is glowing on his chest, under the shirt. You can see it through the cloth if you look.',comet:'Orange streaks run up his leg and side, like the tail of something that fell. His boots are still warm.'},
 opt:{blade:[['Wrap the hand in a rag',.8],['Keep it in his pocket',.6]],aegis:[['Button the coat up to the neck',.8],['Fold his arms and lean on the wall',.6]],comet:[['Coat on, trousers down over the boots',.8],['Sit on the step and keep still',.6]]},
 leave:'Don\'t bother hiding it',
 ok:{blade:'Nobody looks at his hand. He keeps it in there until the mark fades.',aegis:'Nobody looks twice. By supper the glow is gone.',comet:'Nobody notices. The streaks fade while he sits there.'},
 see:{blade:{pia:'Why is there a sword hilt on your hand? A blue one. Show me. SHOW me.',maren:'What\'s that on your palm? It looks like the handle of a sword. Don\'t say ink.',odile:'That burn on your hand is shaped like a sword hilt. Burns don\'t come in shapes.',wex:'A hilt. On your palm. People would pay to see that. I\'m only saying.',bran:'That\'s a hilt mark. I\'ve held enough swords to know one. Where\'s the sword?'},
  aegis:{bran:'Your shirt\'s glowing. Shield shape. I used to wear one of those. Mine didn\'t glow.',pia:'Something\'s glowing under your shirt. Are you a lamp now?',maren:'Your shirt\'s glowing, love. Through the cloth.',odile:'You\'ve got light coming out of your collar. I\'m not asking. I\'m noticing.',wex:'Your chest is glowing. That\'s either very good or very bad for business.'},
  comet:{bran:'Your boots are smoking. Did you land on something? From how high?',pia:'Your leg\'s all orange stripes. Like a tiger. A hot tiger.',maren:'There\'s light on your ankle. Sit down. Sit DOWN.',odile:'There\'s scorch on your trousers. From the inside.',wex:'Why are your boots smoking?'}},
 ally:{blade:'That mark on your hand. Since when?',aegis:'Your chest is lit up. You know that, right?',comet:'Your legs are smoking. Normal, is it?'}};
/* The mark: after a fight with the knack, ONE new person may notice it and ask. He answers (truth / lie / dodge) and that person never asks again.
   No hiding menu every time. When everyone at home has asked, it stops. */
const MKW=['pia','maren','odile','wex','bran'],
 MKA={blade:[['truth',"It's from my knack. A sword comes out of my hand. It leaves a mark."],['lie',"I grabbed a hot pan by the handle."],['dodge',"It's nothing. It fades by supper."]],
  aegis:[['truth',"It's my shields. They glow for a while after."],['lie',"Lamp oil rash. Odile's lamps leak."],['dodge',"Can we not? I'm tired."]],
  comet:[['truth',"I jumped. Really high. Then I landed. Hard."],['lie',"I kicked over a brazier at work."],['dodge',"Long day. Don't ask."]]},
 MKR={pia:{truth:"I KNEW it. I'm not telling anyone. I'm telling Bo. No. Nobody. Nobody!",lie:"That's the worst lie you've ever told. And you once told me the moon was cheese.",dodge:"Fine. But I'm watching you. Like a hawk. A small hawk."},
  maren:{truth:"Then you'll let me put salve on it. Every time. That's the deal.",lie:"Mm. Funny. We don't own that pan.",dodge:"Tired. All right. Eat first. Then we talk."},
  odile:{truth:"Keep it off my board. The board doesn't need to know.",lie:"Sure. Next time, burn it in a less interesting shape.",dodge:"I'm not asking. I'm writing it down, though."},
  wex:{truth:"Free advice. Never show that to anyone who sells things. Like me.",lie:"Ha. I sell lies. I wouldn't buy that one.",dodge:"Nothing's free. Not even nothing. I'll remember."},
  bran:{truth:"Hm. Wrap it before Odile sees. I'll say you burned it on my stove.",lie:"My stove. Right. I'll back you up.",dodge:"Good. Say less. Always say less."}};
function mkLeft(k){const n=(P.flags.mkN&&P.flags.mkN[k])||[];return MKW.filter(w=>CAST[w]&&!n.includes(w)&&(w!=='wex'||P.ch>=2)&&(w!=='bran'||P.ch>=1))}
function mkAfter(){if(mode!=='hub'||!P||!P.flags.mkPend||!P.kit||!MK.where[P.kit])return;if(!$('sheet').classList.contains('hide')){setTimeout(mkAfter,1500);return}P.flags.mkPend=0;const k=P.kit,left=mkLeft(k);if(!left.length){save();return}
  const w=left[Math.floor(Math.random()*left.length)],nm=w==='maren'?'Mom':fillN(CAST[w].name);
  sheet(nm+' noticed',`<p style="margin:0 0 10px;color:var(--dim);font-style:italic">${esc(MK.where[k])}</p><p style="margin:0 0 12px"><b>${esc(nm)}:</b> "${esc(fillN(MK.see[k][w]))}"</p>${MKA[k].map((o,i)=>`<button class="btn wide" data-mk="${i}" style="margin-top:6px;text-align:left;text-transform:none;letter-spacing:0;font-size:15px;line-height:1.3;height:auto;padding:10px 12px">"${esc(o[1])}"</button>`).join('')}`,
   b=>b.querySelectorAll('[data-mk]').forEach(x=>x.addEventListener('click',()=>{const a=MKA[k][+x.dataset.mk][0];closeSheet();au.sfx('ui');
     P.flags.mkN=P.flags.mkN||{};(P.flags.mkN[k]=P.flags.mkN[k]||[]).push(w);P.flags['mk_'+w]=a;P.flags.mkSeen=(P.flags.mkSeen||0)+1;
     if(a==='truth'){if(!P.knows.includes(w)){P.knows.push(w);setTimeout(()=>toast(nm+' knows.'),1800)}}else P.flags.heat=Math.min(6,(+P.flags.heat||0)+(a==='lie'?.25:.15));
     save();setTimeout(()=>bark(w,MKR[w][a]),250)})))}
/*MARKEND*//*ADX*/const ADX={up:'Harder from here',down:'Easing off',upD:'The next fights will send more of them, and tougher ones.',downD:'The next fights ease off a little.',surge:'They are adjusting',surgeD:'That wave went down too fast. The next one comes harder.',spread:'They learned the pull',spreadD:'They stay apart now and come at you from the sides.',thr:'Threat',chT:'Challenge',chD:'How hard monsters are from the start. Harder pays more XP and coin. The game still adjusts to you on top of this. Brutal is for strong builds: bosses get champion powers and new moves, monsters attack faster, and tonics heal less.',chL:['Normal','Hard','Brutal'],pw:'They noticed',pwD:'Things die too fast here. Stronger ones come now, and more of them are elites.',
mythT:'A sealed coffer',mythD:'Left at your door, no note. One Mythical piece inside. For testing.',mythC:'Claim',mythOk:'Coffer added. Open it from your satchel.',
board:'Odile has started giving you the harder jobs.',
fast:{odile:"Odile, at the board: 'A culvert crew takes an afternoon for that. You took {t}. I'm raising the pay. And the danger.'",pia:"Pia: 'People on Canal Street say it went quiet down there. Nobody thinks it was you. Keep it that way.'",maren:"Maren: 'You came home with dry boots. Nobody comes home from the culverts with dry boots.'",bran:"Bran: 'Slow down. Not for them. For whoever is counting.'",wex:"Wex: 'Someone asked me what you've been using. I said nothing. Then I raised my prices.'"},
slow:{odile:"Odile: 'Take the smaller jobs for a while. The board isn't going anywhere.'",pia:"Pia: 'You look terrible. Sit down before you fall down.'",bran:"Bran: 'You fought like you were on your own. You weren't.'"}};/*ADXEND*/
function adR(){return Math.min(2.2,(P&&P.adp&&P.adp.r)||1)}
/* balance 2026-12-15: total push capped at 2.6x. Bot tests showed it could reach 6x+ in one survive fight and wipe even well-geared players */
function adMul(){return Math.min(2.6,adR()*(1+((B&&B.ad&&B.ad.surge)||0))*((B&&B.ad&&B.ad.pw)||1))}
function chal(){const c=SET.ch==null?1:SET.ch;return{c,hp:[1,1.5,2.2][c]||1,dmg:[1,1.35,1.8][c]||1,el:[0,.05,.15][c]||0,rw:[1,1.15,1.5][c]||1}}
function adOn(){return !!(B&&B.ad&&!(B.q&&B.q.uber))}
/* live power check: time how long each normal monster lives; if they die too fast, new ones come stronger and more often elite */
function adTick(dt){if(!adOn()||B.ended)return;const a=B.ad;a.pt=(a.pt||0)+dt;const L=a.tt||[];if(a.pt>=8&&L.length<3){a.pt=0;a.tt=[];const ag=B.en.filter(e=>e.hp>0&&!e.boss).map(e=>B.t-e.born).sort((x,y)=>x-y);if(ag.length&&ag[ag.length>>1]>5)a.pw=clamp(Math.round((a.pw-.12)*100)/100,.85,3);return}if(!(L.length>=6||(a.pt>=4&&L.length>=4)))return;a.pt=0;const s=L.slice(-10).sort((x,y)=>x-y),m=s[s.length>>1];let d=0;if(m<1.2)d=.25;else if(m<2)d=.15;else if(m<3)d=.07;else if(m>6)d=-.08;a.tt=[];if(!d)return;const o=a.pw;a.pw=clamp(Math.round((a.pw+d)*100)/100,.85,1.6);if(a.pw>o&&a.pw>=1.25&&!a.pwB){a.pwB=1;banner(ADX.pw,ADX.pwD,1.6)}}
function adUpdate(won,lostOk){if(!B||!B.ad||(B.q&&B.q.uber))return null;P.adp=P.adp||{r:1,n:0};const hpf=B.p.max?B.p.hp/B.p.max:0;P.adp.pw=Math.round(((B.ad.pw||1)-(won?(hpf<.25?.25:0):.5))*100)/100;let d=0;
  if(won){const per=B.cont?(B.kills?B.t/(B.kills/5):99):B.t/Math.max(1,B.wave+1);
    if(per<5.5&&hpf>.5)d=.25;else if(per<9&&hpf>.55)d=.12;else if(per<14&&hpf>.4)d=.04;else if(hpf<.25)d=-.06}
  else if(!lostOk)d=-.15;
  if(won&&(B.ad.pw||1)>=1.3&&hpf>.35)d=Math.min(.35,Math.max(d,0)+.08);
  P.adp.r=clamp(Math.round((P.adp.r+d)*100)/100,.8,2.2);P.adp.n++;
  let who=null,kind=d>=.12?'fast':d<0?'slow':null;
  if(kind){const pool=ADX[kind],c=[];if(B.helper&&pool[B.helper.id])c.push(B.helper.id);else{for(const k of ['odile','pia','maren'])if(pool[k])c.push(k);if(P.ch>=2&&pool.wex)c.push('wex')}
    if(c.length)who=c[Math.floor(Math.random()*c.length)]}
  return{d,r:P.adp.r,kind,line:who?ADX[kind][who].replace('{t}',fmtT(B.t)):''}}
function mythOffer(){if(mode!=='hub'||!P||(P.flags&&P.flags.mythT))return;if(!$('sheet').classList.contains('hide'))return;const L=ASC.loot;if(!L||!L.BOX.myth)return;
  sheet(ADX.mythT,`<div class="card" style="border-left:3px solid #ff4f7b"><div class="tx"><b style="color:#ff4f7b">${esc(L.BOX.myth.name)}</b><small>${ADX.mythD}</small></div><button class="btn p" id="mythGo">${ADX.mythC}</button></div>`,
  b=>{b.querySelector('#mythGo').addEventListener('click',()=>{P.flags=P.flags||{};if(P.flags.mythT)return;P.flags.mythT=1;P.box.myth=(P.box.myth||0)+1;save();closeSheet();au.sfx('unlock');toast(ADX.mythOk);refreshHub()})})}
/*CRT*/const CRT={t:'Credits',d:'The people behind the art.',b:'Open',sprT:'Goblin, orc and skeleton sprites',sprD:'From the Liberated Pixel Cup (LPC) and the Universal LPC Spritesheet Character Generator. Ren\'s body, the cast\'s fight bodies and their animations: Flare avatar art by Clint Bellanger and the Flare team (flarerpg.org, github.com/flareteam/flare-game), CC-BY-SA 3.0. Dressed, recoloured and arranged for this game. Monster bosses: Flare enemy art by Clint Bellanger and the Flare team (CC-BY-SA 3.0); wolves from \'Wolf monsters animated\' by Danimal, Micket and Poss (opengameart.org/content/wolf-monsters-animated, CC-BY-SA). Recoloured per boss (chapters 1-36). Every monster boss from chapter 37 on, and the late enemies, were modelled and rendered from scratch for this game with three.js (MIT licence, threejs.org).',lic:'Licences',by:'Artists',src:'Source: github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator and opengameart.org',monT:'Monster sprites',monD:'Free art from OpenGameArt.org.',porT:'Character portraits',porD:'Made from the Flare Portrait Packs 1 to 5 by Justin Nichol. Faces were blended, recoloured and relit for this game. Licence: CC-BY-SA 3.0 (also GPL 2.0/3.0). Our changed portraits are shared under the same licence.',porS:'Source: opengameart.org/content/flare-portrait-pack-number-one (and packs two to five)',icT:'Icons',icD:'Skill, item, gear and menu icons by Lorc, Delapouite, Skoll, Lucas MS, DarkZaitzev, Cathelineau and Willdabeast, from game-icons.net. Licence: CC BY 3.0. Recoloured for this game.',icS:'Source: game-icons.net · creativecommons.org/licenses/by/3.0',vfxT:'Spell and sword effects',vfxD:'"Weapon Slash Effect", "Arcane Magic Effect", "Cosmic Time", "Earth Impact" and "Angel Shield Effect" by Cethiel; "Radial lightning effect" by 13rice; "Plasma Electric Effect Animations" by Reactorcore; "2D Explosion Animations" by Sinestesia (recoloured). Spell glows, sparks, fire and smoke from the "Particle Pack" by Kenney (kenney.nl). Licence: CC0 (public domain). Thank you.',vfxS:'Source: opengameart.org/content/weapon-slash-effect, opengameart.org/content/radial-lightning-effect and opengameart.org/content/particle-pack-80-sprites',sfxT:'Sounds',sfxD:'Hit, crit and heavy-kill sounds are mixed from the "Punch" and "Impact" packs by qubodup on OpenGameArt.org. Gear, chest and salvage sounds: "RPG Sound Pack" by artisticdude and "50 RPG sound effects" by Kenney. Temper hammer: "Hammer on Anvil" by themightyglider. Magic chime made with jsfxr. Other sounds: SFX Kit by Wyzowl. Licence: CC0 (public domain). Thank you.',sfxS:'Source: opengameart.org/content/punch, opengameart.org/content/impact, opengameart.org/content/rpg-sound-pack, opengameart.org/content/50-rpg-sound-effects and opengameart.org/content/hammer-on-anvil'};/*CRTEND*/
const MUSCR={t:'Music',d:'Free music from OpenGameArt.org, all CC0 (public domain). The other tracks were made for this game. Thank you.',
  l:[['Streets and docks','"Dark Alleys, Dark Times" by Section 31','opengameart.org/content/dark-alleys-dark-times'],
     ['Sewers, mines and the seam','"When the Shadows Gather" by Tsorthan Grove','opengameart.org/content/when-the-shadows-gather'],
     ['Boss fights','"Epic Boss Battle" by Juhani Junkala (SubspaceAudio)','opengameart.org/content/boss-battle-music']]};
function openCredits(){const c=ASC.SPR_CR||{authors:[],licenses:[]};
  sheet(CRT.t,`<div class="card"><div class="tx"><b>${CRT.porT}</b><small>${CRT.porD}</small></div></div><div class="note" style="word-break:break-all">${CRT.porS}</div><div class="card"><div class="tx"><b>${CRT.icT}</b><small>${CRT.icD}</small></div></div><div class="note" style="word-break:break-all">${CRT.icS}</div><div class="card"><div class="tx"><b>${CRT.vfxT}</b><small>${CRT.vfxD}</small></div></div><div class="note" style="word-break:break-all">${CRT.vfxS}</div><div class="card"><div class="tx"><b>${CRT.sfxT}</b><small>${CRT.sfxD}</small></div></div><div class="note" style="word-break:break-all">${CRT.sfxS}</div><div class="card"><div class="tx"><b>${MUSCR.t}</b><small>${MUSCR.d}</small></div></div>${MUSCR.l.map(m=>`<div class="note"><b>${esc(m[0])}:</b> ${esc(m[1])}. CC0. <span style="word-break:break-all">${esc(m[2])}</span></div>`).join('')}<div class="card"><div class="tx"><b>${CRT.sprT}</b><small>${CRT.sprD}</small></div></div><div class="note"><b>${CRT.by}:</b> ${c.authors.map(esc).join(', ')}</div><div class="note"><b>${CRT.lic}:</b> ${c.licenses.map(esc).join(', ')}</div><div class="note" style="word-break:break-all">${CRT.src}</div><div class="card"><div class="tx"><b>${CRT.monT}</b><small>${CRT.monD}</small></div></div>${(c.monsters||[]).map(m=>`<div class="note"><b>${esc(m.what)}:</b> ${esc(m.by)}. ${esc(m.lic)}. <span style="word-break:break-all">${esc(m.src)}</span></div>`).join('')}`,()=>{})}
/* ---- save code: move progress between copies of the game (the Home Screen app keeps its own storage) ---- */
/* save codes carry a check number, so an edited code is refused. Old MSR1 codes still load if they were made before MSR2 existed. */
function scSum(b){let h=0x811c9dc5;const t='ren|canal|'+b;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(36)}
function saveCodeOut(){if(P)save();const sv=store.get(SKEY,null);if(!sv){toast(STX.scNone);return}
  let code='';try{const b=btoa(unescape(encodeURIComponent(JSON.stringify(sv))));code='MSR2:'+b+'.'+scSum(b)}catch(e){toast(STX.scBad);return}
  sheet(STX.scT,`<div class="note">${STX.scCopyN}</div><textarea id="scTx" readonly style="width:100%;height:150px;font:12px monospace;background:#111;color:#ddd;border:1px solid var(--line);border-radius:5px;padding:8px;box-sizing:border-box">${code}</textarea><button class="btn p wide" id="scGo" style="margin-top:8px">${STX.scCopy}</button><p class="fcost" id="scMsg"></p>`,
  b=>{const t=b.querySelector('#scTx'),m=b.querySelector('#scMsg');b.querySelector('#scGo').addEventListener('click',()=>{t.focus();t.select();t.setSelectionRange(0,code.length);let ok=false;
    const done=()=>{m.textContent=STX.scCopied;au.sfx('unlock')},fail=()=>{try{ok=document.execCommand('copy')}catch(e){}if(ok)done();else m.textContent=STX.scSel};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,fail);else fail()})})}
function saveCodeIn(){let armed=false;
  sheet(STX.scT,`<div class="note">${STX.scLoadN}</div><textarea id="scIn" style="width:100%;height:150px;font:12px monospace;background:#111;color:#ddd;border:1px solid var(--line);border-radius:5px;padding:8px;box-sizing:border-box"></textarea><button class="btn p wide" id="scLd" style="margin-top:8px">${STX.scLoadB}</button><p class="fcost" id="scMsg"></p>`,
  b=>{const t=b.querySelector('#scIn'),m=b.querySelector('#scMsg'),btn=b.querySelector('#scLd');btn.addEventListener('click',()=>{
    let sv=null;try{const raw=t.value.replace(/\s+/g,''),i2=raw.indexOf('MSR2:'),i1=raw.indexOf('MSR1:');let b;
      if(i2>=0){const body=raw.slice(i2+5),d=body.lastIndexOf('.');if(d<0)throw 0;b=body.slice(0,d);if(scSum(b)!==body.slice(d+1))throw 0}else if(i1>=0)b=raw.slice(i1+5);else throw 0;
      sv=JSON.parse(decodeURIComponent(escape(atob(b))));if(i2<0&&!(sv&&sv.at<1797321600000))sv=null}catch(e){sv=null}
    if(!sv||typeof sv!=='object'||!sv.name||!Array.isArray(sv.inv||[])){m.textContent=STX.scBad;au.sfx('deny');return}
    if(store.get(SKEY,null)&&!armed){armed=true;btn.textContent=STX.scSure;return}
    sv.at=Date.now();try{cleanSave(sv)}catch(e){m.textContent=STX.scBad;return}store.set(SKEY,sv);P=null;closeSheet();toTitle();au.sfx('rankup');toast(STX.scOk(sv.name));setTimeout(()=>{try{pushCloud()}catch(e){}},500)})})}

/* ================= SCRIPT COMPILER ================= */
// nested story steps -> flat program with jumps, so progress can be checkpointed by index
const progCache=new WeakMap();
function compile(steps){
  if(!Array.isArray(steps))steps=[];
  if(progCache.has(steps))return progCache.get(steps);
  const out=[];
  const emit=list=>{for(const s of (Array.isArray(list)?list:[])){
    if(Array.isArray(s)){out.push({op:'line',who:s[0],text:s[1]||'',fx:s[2]});continue}
    if(!s||typeof s!=='object')continue;
    if(s.bg||'L' in s||'R' in s||'music' in s)out.push({op:'stage',bg:s.bg,L:s.L,R:s.R,hasL:'L' in s,hasR:'R' in s,music:s.music,hasM:'music' in s});
    if(s.title)out.push({op:'card',t:s.title});
    if(s.push)out.push({op:'push'});
    if(s.set)out.push({op:'set',v:s.set});
    if(s.add)out.push({op:'add',v:s.add});
    if(s.knows)out.push({op:'knows',id:s.knows});
    if(s.gain)out.push({op:'gain',v:s.gain});
    if(s.growth)out.push({op:'growth'});
    if(s.cine)out.push({op:'cine',k:s.cine});
    if(Array.isArray(s.panel))out.push({op:'panel',v:s.panel});
    if(s.battle)out.push({op:'battle',cfg:s.battle});
    if(s.pop)out.push({op:'pop'});
    if(s.ask)emit(askSteps(s.ask));
    if(Array.isArray(s.choice)){const ci=out.length;const c={op:'choice',opts:[]};out.push(c);const jumps=[];
      for(const o of s.choice){c.opts.push({t:o.t||o.text||'…',set:o.set,add:o.add,note:o.note,need:o.need,to:out.length});emit(o.steps);const j={op:'jmp',to:0};out.push(j);jumps.push(j)}
      for(const j of jumps)j.to=out.length}
    if(s.if!=null){const c={op:'if',cond:s.if,to:0};out.push(c);emit(s.then);const j={op:'jmp',to:0};out.push(j);c.to=out.length;emit(s.else);j.to=out.length}
  }};
  emit(steps);progCache.set(steps,out);return out;
}

/* ================= SCENES ================= */
let SC=null;
function playScript(steps,o){
  o=o||{};const prog=compile(steps);
  SC={prog,pc:(o.start||0)-1,kind:o.kind||'misc',chap:o.chap==null?null:o.chap,done:o.done,L:o.L!==undefined?o.L:null,R:o.R!==undefined?o.R:null,bg:o.bg||(SC&&SC.bg)||'hub',music:o.music||'story',who:null,full:'',shown:0,shake:0,flash:0,typing:false,skipping:false,wait:null};
  setMode('scene');au.music(SC.music);run();
}
function run(){
  if(!SC)return;
  const prog=SC.prog;
  while(true){
    SC.pc++;const s=prog[SC.pc];
    if(!s){const d=SC.done;SC.typing=false;SC.skipping=false;skipRecap();if(d)d();return}
    switch(s.op){
      case 'line':{if(SC.kind==='story'&&SC.chap===P.ch&&!SC.skipping){P.cp={ch:SC.chap,pc:SC.pc,bg:SC.bg,L:SC.L,R:SC.R,music:SC.music};save()}
        if(s.who==='log')addLog(s.text);
        if(SC.skipping){SC.recap=SC.recap||{};if(s.who==='log')SC.recap.log=s.text;else if(s.who==='nar'||s.who==='think')SC.recap.nar=s.text;continue}
        SC.who=s.who;SC.full=fillN(s.text);SC.shown=SET.fast?SC.full.length:0;SC.typing=!SET.fast;SC.wait='line';
        if(s.fx==='shake'){SC.shake=.45;au.sfx('slam')}if(s.fx==='flash'){SC.flash=1;au.sfx('tele')}
        if(s.who==='log')au.sfx('select');
        renderDlg();return}
      case 'stage':if(s.bg)SC.bg=s.bg;if(s.hasL)SC.L=s.L||null;if(s.hasR)SC.R=s.R||null;preloadPorts([SC.L,SC.R]);if(s.hasM&&s.music!==undefined){SC.music=s.music||'story';au.music(s.music)}continue;
      case 'set':Object.assign(P.flags,s.v||{});save();continue;
      case 'add':addFlags(s.v);save();continue;
      case 'push':SC.stack=SC.stack||[];SC.stack.push({bg:SC.bg,L:SC.L,R:SC.R,music:SC.music});continue;
      case 'pop':{const o=SC.stack&&SC.stack.pop();if(o){SC.bg=o.bg;SC.L=o.L;SC.R=o.R;if(o.music!==SC.music){SC.music=o.music;au.music(o.music)}}continue}
      case 'knows':if(s.id&&!P.knows.includes(s.id)){P.knows.push(s.id);save();if(!SC.skipping)toast((CAST[s.id]?fillN(CAST[s.id].name):s.id)+' knows.')}continue;
      case 'gain':{const key=(SC.kind==='story'?'c'+SC.chap:SC.kind)+':'+SC.pc;if(SC.kind==='story'&&!P.gained[key]){P.gained[key]=1;const v=s.v||{};P.gold+=v.gold|0;const ups=gainXP(v.xp|0);save();toast([v.gold?'+'+v.gold+' coin':'',v.xp?'+'+v.xp+' XP':'',ups.length?'Level '+P.lv:''].filter(Boolean).join(' · '))}continue}
      case 'cine':{if(SC.skipping)continue;const o=s.k==='measure_show'?cineShow():CINE[s.k];if(!o)continue;startCine(o,()=>{setMode('scene');au.music(SC.music);run()});return}
      case 'growth':{if(SC.kind==='story'&&SC.chap!=null&&!P.gd[SC.chap]&&P.tier<8){P.gd[SC.chap]=1;P.tier++;save();SC.skipping=false;startGrowth(P.tier,()=>{setMode('scene');au.music(SC.music);run()});return}continue}
      case 'panel':{if(SC.skipping||!ASC.cx||ASC.cx.off)continue;const sc=SC;SC.wait='panel';ASC.cx.panels(s.v,()=>{if(SC!==sc)return;SC.wait=null;run()});return}
      case 'jmp':SC.pc=s.to-1;continue;
      case 'if':if(!flag(s.cond))SC.pc=s.to-1;continue;
      case 'card':SC.skipping=false;skipRecap();SC.wait='card';$('cardT').textContent=fillN(s.t);show('card',true);au.sfx('ui');return;
      case 'choice':SC.skipping=false;skipRecap();SC.wait='choice';showChoice(s);return;
      case 'battle':SC.skipping=false;skipRecap();sceneBattle(s.cfg);return;
    }
  }
}
function addLog(t){t=String(t);if(!P.logs.includes(t)){P.logs.push(t);if(P.logs.length>400)P.logs.shift()}}
function showChoice(s){
  const c=$('choice');c.innerHTML='';
  s.opts.filter(o=>!o.need||flag(o.need)).forEach(o=>{const b=document.createElement('button');b.className='ch';b.textContent=fillN(o.t);b.addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='choice')return;au.sfx('unlock');show('choice',false);SC.wait=null;if(o.set){Object.assign(P.flags,o.set)}if(o.add)addFlags(o.add);if(o.set||o.add)save();if(o.note)setTimeout(()=>toast(fillN(o.note)),250);SC.pc=o.to-1;run()});c.appendChild(b)});
  show('choice',true);au.sfx('page');
}
$('card').addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='card')return;show('card',false);SC.wait=null;au.sfx('ui');run()});
function renderDlg(){
  const d=$('dlg');const w=SC.who;
  for(const k of ['nar','think','log','crowd'])d.classList.toggle(k,w===k);
  $('dWho').textContent=w==='think'?'':nameOf(w);
  const tx=SC.full.slice(0,Math.floor(SC.shown));if(_dc.dTxt!==tx||_dc.dTxtN!==SC){_dc.dTxt=tx;_dc.dTxtN=SC;$('dTxt').textContent=tx}
}
function tapScene(){
  if(mode!=='scene'||!SC||SC.wait!=='line')return;
  if(SC.typing&&SC.shown<SC.full.length){SC.shown=SC.full.length;SC.typing=false;renderDlg();return}
  SC.wait=null;au.sfx('ui');run();
}
$('dlg').addEventListener('click',tapScene);
$('skip').addEventListener('click',e=>{e.stopPropagation();if(!SC||SC.wait!=='line')return;au.sfx('ui');SC.skipping=true;SC.typing=false;SC.wait=null;run()});
function updateScene(dt){
  if(SC.typing){const before=Math.floor(SC.shown);SC.shown=Math.min(SC.full.length,SC.shown+dt*55);const now=Math.floor(SC.shown);if(now!==before){renderDlg();if(now%4===0)au.sfx('text')}if(SC.shown>=SC.full.length)SC.typing=false}
  SC.shake=Math.max(0,SC.shake-dt);SC.flash=Math.max(0,SC.flash-dt*2);
}
function drawScene(){
  g.save();
  if(SC.shake>0)g.translate(rnd(-8,8)*SC.shake,rnd(-8,8)*SC.shake);
  tryDraw(()=>art.bg(SC.bg,g,W,H,T,{}));
  if(!_dc.box||_dc.boxW!==W||_dc.boxH!==H||T-_dc.boxT>.5){_dc.box=$('dlg').getBoundingClientRect();_dc.boxW=W;_dc.boxH=H;_dc.boxT=T}const box=_dc.box;
  const feet=Math.min(H-box.height-10+Math.min(70,H*.08),H*.86);
  const s0=clamp(Math.min(W*.0105,(feet-40)/62),1.6,6);const feetY=feet+s0*6;const s=Math.max(1.2,Math.min(s0*1.32,(feetY-14)/76)); // keep heads on screen in landscape
  const sp=SC.who;
  const drawP=(id,x,face)=>{if(!id)return;const talk=sp===id&&SC.typing;const dim=!(sp===id)&&!(sp==='think'&&id==='me')&&!(sp==='log'&&id==='me')&&sp!=='nar'&&sp!=='crowd';
    if(hasPort(id)){drawBust(id,x,box.top,face<0,dim,talk,!!(SC.L&&SC.R));return}
    drawStill(id,x,feetY,s*(dim?.94:1),face<0?1:3,{talk,dim,kmax:W*.205/17*(dim?.94:1),boxTop:box.top})};
  const lx=W<600?W*.27:W*.3,rx=W<600?W*.73:W*.7;
  if(SC.L&&SC.R){if(sp===SC.L){drawP(SC.R,rx,-1);drawP(SC.L,lx,1)}else{drawP(SC.L,lx,1);drawP(SC.R,rx,-1)}}
  else{drawP(SC.L,SC.R?lx:(SC.L?lx:lx),1);drawP(SC.R,rx,-1)}
  g.restore();
  if(SC.flash>0){g.fillStyle=`rgba(255,255,255,${SC.flash*.8})`;g.fillRect(0,0,W,H)}
}

/* ================= CINE (measuring stone) ================= */
let CN=null;
function startCine(o,done){CN=Object.assign({t:0,done,ready:false,shk:0,stamped:false,sp:0,motes:[]},o);setMode('cine');au.music(null);au.sfx('crowd')}
function cineEnd(){const d=CN&&CN.done;CN=null;d&&d()}
function cineTL(){const big=!!CN.big,mv=big?1.1:CN.show?1.5:3;const a={raise:.9,fly:1.5,hit:1.5+mv};a.stamp=a.hit+(big?1.6:1.1);a.mark=a.stamp+.45;a.crowd=a.mark+1.3;a.end=a.crowd+(CN.lines||[]).length*1.35+.9;return a}
function cineSkip(){const a=cineTL(),t=CN.t;const ks=[a.fly,a.hit,a.stamp,a.mark,a.crowd];for(const k of ks)if(t<k-.05){CN.t=k;return}const L=(CN.lines||[]).length;for(let i=0;i<L;i++){const k=a.crowd+i*1.35+.05;if(t<k){CN.t=k;return}}CN.t=a.end;CN.ready=true}
function updateCine(dt){const a=cineTL(),p=CN.t;CN.t+=dt;const t=CN.t;if(CN.shk>0)CN.shk-=dt;
  if(p<a.raise&&t>=a.raise&&CN.show)au.sfx('sigil');if(p<a.fly&&t>=a.fly&&CN.show)au.sfx(CN.show==='comet'?'dash':CN.show==='aegis'?'halo':'blink');if(CN.show==='blade'&&p<a.fly+.9&&t>=a.fly+.9)au.sfx('streak');if(p<a.hit&&t>=a.hit){if(CN.big||CN.show){CN.shk=CN.show==='blade'?.75:CN.show?.45:.6;au.sfx(CN.show==='blade'?'tslam':'explode')}else au.sfx('mote')}
  if(p<a.mark&&t>=a.mark){CN.shk=Math.max(CN.shk,CN.big?.5:.25);au.sfx(CN.big?'rankup':'slam')}
  const L=CN.lines||[];for(let i=0;i<L.length;i++){const k=a.crowd+i*1.35;if(p<k&&t>=k)au.sfx('text')}
  if(t>=a.end)CN.ready=true}
function cineP(id,x,bottom,sz,o){o=o||{};const bob=o.talk?Math.sin(T*7)*sz*.004:Math.sin(T*1.6+x)*sz*.003;drawPortAt(id,x,bottom+bob,sz,o)}
function drawCine(){const C=CN,t=C.t,a=cineTL(),big=!!C.big;g.save();
  if(C.shk>0){const m=C.shk*(big?14:7);g.translate(rnd(-m,m),rnd(-m,m))}
  tryDraw(()=>art.bg('hall',g,W,H,T,{}));g.fillStyle='rgba(6,5,8,.38)';g.fillRect(0,0,W,H);
  const s=clamp(Math.min(W,H)/190,1.5,3.2),tY=H*.62,tX0=W*.06,tX1=W*.94,th=Math.max(14,H*.035);
  // Quill behind the table
  cineP('quill',W*.5,tY+th*.6,Math.min(H*.5,W*.46,520),{talk:t>a.mark&&t<a.mark+.9});
  // table, felt, plates
  g.fillStyle='#3b2a1d';g.fillRect(tX0,tY,tX1-tX0,th);g.fillStyle='#5a4130';g.fillRect(tX0,tY,tX1-tX0,4);g.fillStyle='#2c1f15';g.fillRect(tX0+W*.18,tY+th,tX1-tX0-W*.18,H*.1);g.fillStyle='#3a2a1c';for(let i=0;i<4;i++)g.fillRect(tX0+W*.2+i*(tX1-tX0-W*.22)/4,tY+th+H*.015,(tX1-tX0-W*.22)/4-10,H*.07);g.fillStyle='#24180f';g.fillRect(tX0+10,tY+th,8,H*.1);
  const fx=W*.84,fw=Math.max(46,W*.1),fh=H*.22,fyT=tY-fh;if(!(C.show==='blade'&&t>a.hit+.06)){g.fillStyle='#1f4a2c';g.fillRect(fx-fw/2,fyT,fw,fh);g.strokeStyle='#6b4a2a';g.lineWidth=4;g.strokeRect(fx-fw/2,fyT,fw,fh);
  g.fillStyle='rgba(10,10,8,.35)';for(let i=0;i<14;i++){const rx=fx-fw/2+((i*37)%100)/100*fw,ry=fyT+((i*53)%100)/100*fh;g.beginPath();g.arc(rx,ry,2+(i%3)*2,0,6.283);g.fill()}}
  for(let i=0;i<4;i++){const px=W*.33+i*W*.055,glow=t>a.raise&&t<a.hit?.5+.5*Math.sin(T*10+i):0;g.fillStyle='#b08a3e';g.fillRect(px-12,tY-5,24,6);if(glow||big&&t>a.fly){g.fillStyle=hexA(big?'#fff1b0':'#ffe39a',(big?.8:.35)*(glow||1));g.fillRect(px-14,tY-8,28,4)}}
  // the scorch a big mote leaves
  const mx0=W*.24,my0=tY-s*34,mx1=fx-fw*.1,my1=fyT+fh*.45;
  if(big&&t>a.hit){g.fillStyle='rgba(10,6,4,.9)';g.beginPath();g.ellipse(mx1,my1,fw*.36,fh*.24,0,0,6.283);g.fill();g.fillStyle=hexA('#ffb060',.6*Math.max(0,1-(t-a.hit)/2));g.beginPath();g.ellipse(mx1,my1,fw*.3,fh*.2,0,0,6.283);g.fill()}
  // Ren
  const fr=t<a.raise?0:t<a.fly?1+(t-a.raise)/(a.fly-a.raise)*4:5;const lift=C.show==='comet'&&t>a.fly&&t<a.hit?Math.sin(clamp((t-a.fly)/(a.hit-a.fly),0,1)*Math.PI)*H*.22:0;const rx=C.show==='comet'&&t>a.fly?W*.17+(W*.55-W*.17)*clamp((t-a.fly)/(a.hit-a.fly),0,1)*0:W*.17;
  {const rs=Math.min(H*.62,W>H?W*.42:W*.6,560);cineP('me',Math.max(rx,rs*.36),H*.93-lift,rs)}
  if(C.show)cineShowFx(C,t,a,s,mx0,my0,mx1,my1,tY,th,fx,fw,fh,fyT);
  // the mote
  if(!C.show&&t>a.raise+.2&&t<a.hit+.5){const k=clamp((t-a.fly)/(a.hit-a.fly),0,1),mx=t<a.fly?mx0:mx0+(mx1-mx0)*k,dip=big?0:Math.sin(clamp((k-.4)/.2,0,1)*Math.PI)*s*10,my=(t<a.fly?my0:my0+(my1-my0)*k)+dip;
    let r=big?s*9:s*2.2,al=1;if(t>a.hit){const f=(t-a.hit)/.5;al=1-f;r*=big?1+f*3:1-f}
    g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(mx,my,0,mx,my,r*4);gr.addColorStop(0,hexA(big?'#ffffff':'#fff2c8',.9*al));gr.addColorStop(.3,hexA(big?'#9fe0ff':'#ffd98a',.5*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(mx,my,r*4,0,6.283);g.fill();
    if(big&&t<a.hit){g.strokeStyle=hexA('#e8fbff',.8);g.lineWidth=2;for(let i=0;i<3;i++)rlZig(mx,my,mx+rnd(-40,40),my+rnd(-40,40),8,5)}
    g.globalCompositeOperation='source-over'}
  // benches of watchers in the foreground
  const bY=H*.9;g.fillStyle='#1a1412';g.fillRect(0,bY,W,H-bY);const heads=Math.max(7,Math.floor(W/70));
  for(let i=0;i<heads;i++){const hx=(i+.5)*W/heads,hy=bY-2+((i*7)%5),turn=t>a.mark?Math.sin(i*1.7)*3:0;g.fillStyle=i%3?'#120e0d':'#17110f';g.beginPath();g.ellipse(hx+turn,hy-s*10,s*7,s*8,0,0,6.283);g.fill();g.fillRect(hx-s*11,hy-s*4,s*22,H);}
  // the stamp
  if(t>a.stamp&&t<a.mark+.7){const k=t<a.mark?clamp((t-a.stamp)/(a.mark-a.stamp),0,1):1-clamp((t-a.mark-.2)/.5,0,1),sx=W*.5,sy=tY-H*.32*(1-k)-s*6;g.fillStyle='#4a3020';g.fillRect(sx-s*6,sy-s*24,s*12,s*18);g.fillStyle='#2b1c12';g.fillRect(sx-s*12,sy-s*7,s*24,s*7)}
  if(t>a.mark){const k=clamp((t-a.mark)/.25,0,1),sc=1+(1-k)*1.4,cx=W*.5,cy=W>H?H*.2:H*.3,col=big?'#f2c46a':'#c8463c';g.save();g.translate(cx,cy);g.rotate(-.08);g.scale(sc,sc);g.globalAlpha=k;
    const bw=Math.min(W*.62,360),bh=Math.min(H*.22,150);g.fillStyle='rgba(240,230,210,.92)';g.fillRect(-bw/2,-bh/2,bw,bh);g.strokeStyle=col;g.lineWidth=5;g.strokeRect(-bw/2+8,-bh/2+8,bw-16,bh-16);
    g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font=`700 ${Math.min(bh*.5,72)}px "Barlow Condensed",sans-serif`;g.fillText(C.rank,0,-bh*.1);g.font=`600 ${Math.min(bh*.15,18)}px "Barlow Condensed",sans-serif`;g.fillText(C.sub||'',0,bh*.3);g.restore()}
  // reactions from the benches
  const L=C.lines||[];g.textAlign='left';g.textBaseline='alphabetic';
  for(let i=0;i<L.length;i++){const k=a.crowd+i*1.35;if(t<k)break;const last=i===L.length-1,age=t-k,al=clamp(age/.2,0,1)*(last||age<2.5?1:clamp(1-(age-2.5)/.3,0,1));if(al<=0)continue;
    const left=i%2===0,mw=W*.44,fs=Math.min(16,W*.036);g.font=`500 ${fs}px Spectral,Georgia,serif`;const words=L[i][1].split(' '),ls=[];let ln='';for(const w of words){const tt=ln?ln+' '+w:w;if(g.measureText(tt).width>mw-20&&ln){ls.push(ln);ln=w}else ln=tt}ls.push(ln);
    let tw=0;for(const l of ls)tw=Math.max(tw,g.measureText(l).width);g.font=`600 ${Math.min(12,W*.028)}px "Barlow Condensed",sans-serif`;tw=Math.min(mw-20,Math.max(tw,g.measureText(L[i][0]).width));
    const pad=10,bw=tw+pad*2,bh=26+ls.length*(fs+4),bx=left?W*.04:W*.96-bw,by=bY-s*22-bh-(Math.floor(i/2)%2)*0,hx=bx+bw*(left?.3:.7);
    g.globalAlpha=al;g.fillStyle='rgba(18,14,20,.92)';g.strokeStyle='rgba(232,220,196,.35)';g.lineWidth=1;g.beginPath();g.rect(bx,by,bw,bh);g.fill();g.stroke();g.beginPath();g.moveTo(hx-6,by+bh);g.lineTo(hx,by+bh+9);g.lineTo(hx+6,by+bh);g.fill();
    g.fillStyle='#b9a98a';g.fillText(L[i][0],bx+pad,by+16);g.fillStyle='#efe6d4';g.font=`500 ${fs}px Spectral,Georgia,serif`;ls.forEach((l,j)=>g.fillText(l,bx+pad,by+20+(j+1)*(fs+4)));g.globalAlpha=1}
  // captions
  const cap=(C.caps||[]).map(c=>[a[c[0]]+c[1],c[2]]).filter(c=>t>=c[0]).pop();if(cap&&t<a.mark+.3){const al=clamp((t-cap[0])/.3,0,1);g.globalAlpha=al;g.fillStyle='rgba(6,5,8,.7)';g.fillRect(0,H*.06,W,46);g.fillStyle='#e8dcc4';g.textAlign='center';g.font=`italic ${Math.min(19,W*.042)}px Spectral,Georgia,serif`;g.fillText(cap[1],W/2,H*.06+29);g.globalAlpha=1}
  g.restore();if(t<.6){g.fillStyle=`rgba(0,0,0,${1-t/.6})`;g.fillRect(0,0,W,H)}$('tapc').style.opacity=C.ready?1:0}
/* the felt board does not survive the sword: it splits along the X, the pieces go, a stump is left */
function cineBreak(h,s,fx,fw,fh,fyT,hr){const h2=Math.max(0,h-.06),G=s*300,cy=fyT+fh/2,L=fx-fw/2,R=fx+fw/2,B=fyT+fh,C=[fx,cy],hot=Math.max(0,1-h/1.4),ember=Math.max(0,1-h/3.2);
  g.save();g.globalCompositeOperation='source-over';
  // dust rises off the table
  for(let i=0;i<7;i++){const k=h/2.6;if(k>=1)break;const px=fx+(hr(i+200)-.5)*fw*2.4+h*s*14*(hr(i+210)-.3),py=B-s*6-h*s*(8+14*hr(i+220)),r=s*(8+10*hr(i+230))*(1+h*1.4),gr=g.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,`rgba(150,140,125,${.32*(1-k)})`);gr.addColorStop(1,'rgba(150,140,125,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,r,0,6.283);g.fill()}
  // the stump: a jagged bit of frame left standing
  const sh=fh*.11;g.fillStyle='#1f4a2c';g.beginPath();g.moveTo(L,B);g.lineTo(L,B-sh);g.lineTo(L+fw*.22,B-sh*.45);g.lineTo(L+fw*.4,B-sh*1.1);g.lineTo(L+fw*.62,B-sh*.3);g.lineTo(L+fw*.8,B-sh*.8);g.lineTo(R,B-sh*.5);g.lineTo(R,B);g.closePath();g.fill();
  g.strokeStyle='#6b4a2a';g.lineWidth=4;g.beginPath();g.moveTo(L,B-sh);g.lineTo(L,B);g.lineTo(R,B);g.lineTo(R,B-sh*.5);g.stroke();
  g.strokeStyle=hot>.25?hexA('#bfeaff',hot):hexA('#ff9a40',.8*ember);g.lineWidth=2;g.beginPath();g.moveTo(L,B-sh);g.lineTo(L+fw*.22,B-sh*.45);g.lineTo(L+fw*.4,B-sh*1.1);g.lineTo(L+fw*.62,B-sh*.3);g.lineTo(L+fw*.8,B-sh*.8);g.lineTo(R,B-sh*.5);g.stroke();
  if(ember>0){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const px=L+fw*(.1+.2*i),py=B-sh*.6-((h*s*20+i*13)%(s*26)),a2=ember*(1-((h*s*20+i*13)%(s*26))/(s*26));g.fillStyle=hexA('#ffb060',a2*.9);g.fillRect(px+Math.sin(h*4+i)*3,py,2,2)}g.globalCompositeOperation='source-over'}
  // four big pieces, cut along the X
  const top=B-sh,cs=[[L,fyT],[R,fyT],[R,top],[L,top]],cc=[fx,(fyT+top)/2],V=[[.45,-.9,4.2],[1.25,-.35,-6.5],[.7,.1,3],[.25,-.55,-5.2]];
  for(let q=0;q<4;q++){const a1=cs[q],b1=cs[(q+1)%4],gx=(a1[0]+b1[0]+cc[0])/3,gy=(a1[1]+b1[1]+cc[1])/3,v=V[q],px=gx+v[0]*s*150*h2,py=gy+v[1]*s*150*h2+.5*G*h2*h2,rot=v[2]*h2;if(py>H+fh)continue;
    g.save();g.translate(px,py);g.rotate(rot);const P=[[a1[0]-gx,a1[1]-gy],[b1[0]-gx,b1[1]-gy],[cc[0]-gx,cc[1]-gy]];
    g.fillStyle='#1f4a2c';g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.closePath();g.fill();
    g.fillStyle='rgba(10,10,8,.35)';g.beginPath();g.arc((P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3,3,0,6.283);g.fill();
    g.strokeStyle='#6b4a2a';g.lineWidth=4;g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.stroke();
    g.strokeStyle=hot>.25?hexA('#dff6ff',hot):hexA('#ff9a40',.7*ember);g.lineWidth=2.5;g.beginPath();g.moveTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.lineTo(P[0][0],P[0][1]);g.stroke();g.restore()}
  // shards
  for(let i=0;i<26;i++){const ox=L+fw*hr(i+300),oy=fyT+(top-fyT)*hr(i+310),dx=ox-C[0],dy=oy-C[1],dl=Math.hypot(dx,dy)||1,sp=s*(90+220*hr(i+320)),vx=dx/dl*sp*.6+s*120*hr(i+330),vy=dy/dl*sp*.6-s*80*hr(i+340),px=ox+vx*h2,py=oy+vy*h2+.5*G*h2*h2,z=s*(1.2+2.6*hr(i+350));if(py>H+20)continue;
    g.save();g.translate(px,py);g.rotate(h2*(hr(i+360)-.5)*22);g.fillStyle=i%5===0?'#6b4a2a':i%7===0&&hot>.4?hexA('#dff6ff',hot):'#24502f';g.beginPath();g.moveTo(-z,-z*.6);g.lineTo(z,-z*.2);g.lineTo(-z*.2,z);g.closePath();g.fill();g.restore()}
  g.restore()}
/* the sword reveal on the measuring stage: circles fold into the hand, the sword forms, lightning climbs it, one swing, the wave splits the felt */
function cineBlade(t,a,s,sum,end,rx,feet,mx0,my0,mx1,my1,fx,fw,fh,fyT){const d=t-a.fly,hr=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)},A=Math.atan2(my1-my0,mx1-mx0),PI2=Math.PI/2,lerp=(x,y,f)=>x+(y-x)*f,eo=f=>1-Math.pow(1-f,3),SW=.9,WL=1.0,cy=fyT+fh*.5;
  if(t>a.raise&&end>0){
    // 1 · the circles turn at the hand, then fold into it
    if(d<.3){const fold=d>0?eo(d/.3):0,al=Math.min(1,sum*3)*(1-fold*.9),sc=1-fold;
      kitRune(mx0,my0,(s*30*(1-.6*sum)+8)*sc+2,T*8,'#9fe0ff',al,1);kitRune(mx0,my0,(s*6+s*22*sum)*sc+2,-T*6,'#e8fbff',al,1);kitRune(rx,feet,s*34,T*2,'#5fc8ff',.6*al,.38);
      if(sum>.15)vfxDraw('rad',0,(T*24|0)%2,mx0,my0,T*4,.12+.3*sum*(1-fold),.8*al);
      if(d>0&&d<.12){const f=d/.12,gr=g.createRadialGradient(mx0,my0,0,mx0,my0,s*30);gr.addColorStop(0,hexA('#ffffff',.9*(1-f)));gr.addColorStop(.35,hexA('#9fe0ff',.5*(1-f)));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(mx0,my0,s*30,0,6.283);g.fill()}}
    // 2 · the sword: forms, rises, charges, swings once, then breaks into light
    if(d>0){const grow=eo(clamp(d/.22,0,1)),rz=clamp((d-.18)/.45,0,1),er=1-Math.pow(1-rz,2),sw=clamp((d-SW)/.14,0,1),es=sw*sw*(3-2*sw),UP=-2.05,DN=A+1.05,
        ba=sw>0?lerp(UP,DN,es):lerp(-.55,UP,er),hx=rx+s*8+s*3*es,hy=feet-s*31-s*3*er*(1-es),len=s*42*grow,dis=d>1.2?clamp(1-(d-1.2)/.32,0,1):1,al=end*dis;
      if(sw>0&&sw<1)for(let j=4;j>=1;j--)kitBlade(hx,hy,lerp(UP,DN,Math.max(0,es-j*.09)),len,al*.22*(1-j/5));
      if(al>0)kitBlade(hx,hy,ba,len,al);
      const tx=hx+Math.cos(ba)*len,ty=hy+Math.sin(ba)*len;
      if(d>.3&&d<SW+.05){const ch=clamp((d-.3)/.5,0,1);g.strokeStyle=hexA('#e8fbff',.55+.4*ch);g.lineWidth=1.6;for(let n=0;n<1+(ch*3|0);n++)rlZig(hx,hy,tx+rnd(-6,6),ty+rnd(-6,6),6+8*ch,7);
        vfxDraw('rad',0,(T*28|0)%2,tx,ty,T*5,.14+.22*ch,.5+.5*ch);vfxDraw('chg',0,(T*14|0)%7,tx,ty,T*1.5,s*(.12+.2*ch),.35+.4*ch);if(ch>.4)vfxDraw('cring',0,1+((T*10|0)%3),hx,hy,-T*3,s*.22*ch,.5*ch);
        const gr=g.createRadialGradient(hx,hy,0,hx,hy,s*26*ch+4);gr.addColorStop(0,hexA('#bfeaff',.35*ch));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(hx,hy,s*26*ch+4,0,6.283);g.fill()}
      if(dis<1&&dis>0){const k2=1-dis;for(let i=0;i<18;i++){const u=hr(i),px=hx+Math.cos(ba)*len*u+(hr(i+40)-.5)*s*10*k2,py=hy+Math.sin(ba)*len*u-s*(10+26*hr(i+80))*k2;g.fillStyle=hexA(i%3?'#9fe0ff':'#ffffff',dis);g.fillRect(px-1.5,py-1.5,3,3)}}}
    // 3 · the swing itself, in slash art
    if(d>SW-.02&&d<SW+.34){const f=(d-SW+.02)/.36,fr=f*6,cx=rx+s*8+Math.cos(A)*s*22,cy2=feet-s*36+Math.sin(A)*s*22;
      const eo2=x=>1-Math.pow(1-x,3),UP=-2.05,DN=A+1.05,hd=eo2(Math.min(1,f/.45)),tl=eo2(Math.max(0,(f-.15)/.85)),fa=f>.55?1-(f-.55)/.45:1;crescent(rx+s*8,feet-s*31,s*44*(1+.06*f),UP+(DN-UP)*tl,UP+(DN-UP)*hd,s*9*(1-.3*f),fa,.9,0);crescent(rx+s*8,feet-s*31,s*34,UP+(DN-UP)*tl,UP+(DN-UP)*hd*.97,s*3.5,.5*fa,.9,0)}
    // 4 · the wave crosses the hall
    if(d>WL&&t<a.hit){const f=clamp((d-WL)/(a.hit-a.fly-WL),0,1),e=f*f*(1.6-.6*f),sx0=rx+s*22,sy0=feet-s*42,P2=u=>[sx0+(mx1-sx0)*u,sy0+(my1-sy0)*u],sc=s*(.55+.4*f);
      const [qx,qy]=P2(Math.max(0,e-.35)),[wx,wy]=P2(e),gl=g.createLinearGradient(qx,qy,wx,wy);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,hexA('#9fe0ff',.45));g.strokeStyle=gl;g.lineWidth=s*10;g.lineCap='round';g.beginPath();g.moveTo(qx,qy);g.lineTo(wx,wy);g.stroke();
      for(let j=4;j>=0;j--){const [gx,gy]=P2(Math.max(0,e-j*.04)),Rw=sc*30*(1-j*.05);crescent(gx-Math.cos(A)*Rw,gy-Math.sin(A)*Rw,Rw,A-.95*(1-j*.1),A+.95*(1-j*.1),sc*6.5*(1-j*.15),j?.35*(1-j/5):1,1,1)}
      vfxDraw('rad',0,(T*30|0)%2,wx+Math.cos(A)*s*8,wy,T*6,.25+.2*f,.7);
      g.strokeStyle=hexA('#ffffff',.85);g.lineWidth=1.6;for(let n=0;n<2;n++){const ra=A+PI2*(n?1:-1)+rnd(-.5,.5);rlZig(wx,wy,wx+Math.cos(ra)*s*rnd(14,26),wy+Math.sin(ra)*s*rnd(14,26),5,5)}
      for(let i=0;i<20;i++){const u=hr(i)*e,age=e-u;if(age>.3)continue;const [px,py]=P2(u),o=(hr(i+30)-.5)*s*22,dr=age*s*30;g.fillStyle=hexA(i%4?'#9fe0ff':'#ffffff',1-age/.3);g.fillRect(px-Math.sin(A)*o-1.5,py+Math.cos(A)*o+dr-1.5,3,3)}}}
  // 5 · the hit: flash, burst, an X through the felt, the cut stays
  if(t>a.hit){const h=t-a.hit;cineBreak(h,s,fx,fw,fh,fyT,hr);
    if(h<.35){const f=h/.35,wx=mx1+f*W*.5,Rw=s*30*(1+f*.4);crescent(wx-Math.cos(A)*Rw,my1+f*s*6-Math.sin(A)*Rw,Rw,A-.95,A+.95,s*6*(1-f*.5),1-f,1,1)}
    if(h<.25){g.fillStyle=hexA('#dff6ff',.32*(1-h/.25));g.fillRect(-60,-60,W+120,H+120)}
    if(h<.5){const f=h/.5;vfxDraw('zap',0,Math.min(6,3+f*4),mx1,my1,.4,s*(.38+.18*f),.6*(1-f*f));vfxDraw('xcut',0,f*5,fx,cy,-.2,fh/150*1.05,.85*(1-f*f))}
    if(h<.6){const f=h/.6;g.save();g.translate(mx1,my1+s*6);g.scale(1,.55);vfxDraw('shock',0,5+f*5.9,0,0,0,s*(.7+.5*f),.55*(1-f));g.restore();vfxDraw('blast',0,5+f*3.9,mx1,my1,0,s*.5,.25*(1-f))}
    if(h<.5){const k3=1-h/.5;vfxDraw('rad',0,(h*28|0)%2,mx1,my1,1.1,s*.26*(1+h*2.2),k3*.7);vfxDraw('rad',0,((h*28|0)+1)%2,mx1,my1,2.4,s*.2*(1+h*2.6),k3*.5)}
    if(h<.45){const f=h/.45,fr=f*6,sc=fh/150*1.15;vfxDraw('sl',4,fr,fx,cy,-.42,sc,1.3*(1-f*.6));vfxDraw('sl',4,Math.max(0,fr-.8),fx,cy,.42,sc,1.3*(1-f*.6),1)}
    if(h<.4){const f=h/.4,R=s*14+f*W*.45;g.strokeStyle=hexA('#bfeaff',.8*(1-f));g.lineWidth=3*(1-f)+1;g.beginPath();g.ellipse(mx1,my1,R,R*.55,0,0,6.283);g.stroke()}
    if(h<.9)for(let i=0;i<28;i++){const an=Math.PI+(hr(i)-.5)*3.6,v=s*(50+150*hr(i+60)),px=mx1+Math.cos(an)*v*h,py=my1+Math.sin(an)*v*h+s*90*h*h,al=1-h/.9;g.strokeStyle=hexA(i%3?'#9fe0ff':'#ffffff',al);g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(px-Math.cos(an)*6,py-Math.sin(an)*6-s*4*h);g.stroke()}
}}

function cineShow(){const k=KITK.indexOf(P&&P.kit)>=0?P.kit:'blade';const fly={blade:'Two circles of light turn at his hand, and a sword comes out of them.',aegis:'Four shields of light come up around him and start to turn.',comet:'He jumps. He goes up a lot higher than a person should.'}[k];
  return {rank:'E-',sub:'PROJECTILE · NEGLIGIBLE',show:k,caps:[['raise',0,'He does not send the mote.'],['fly',0,fly],['hit',0,'The plates hum, then go quiet. They only know how to read motes.'],['stamp',0,k==='blade'?'Quill looks at what is left of the felt for a long time. Then he stamps anyway.':'Quill looks at the felt for a long time. Then he stamps anyway.']],
   lines:[['Ticket ninety-three','That wasn\'t a mote.'],['Somewhere at the back','Is that allowed? Is anyone going to say if that\'s allowed?'],['Ticket eighty-eight','I got a D for lighting a candle.'],['The girl in the borrowed coat','…forty-one Cistern Street. Forty-one…'],['Proctor Quill','The plates read motes, Mr Vey. Only motes. Sit down.']]}}
function cineShowFx(C,t,a,s,mx0,my0,mx1,my1,tY,th,fx,fw,fh,fyT){const k=C.show,rx=W*.17,feet=tY+th+s*18;g.save();g.globalCompositeOperation='lighter';
  const sum=clamp((t-a.raise)/(a.fly-a.raise),0,1),end=t>a.stamp+.6?clamp(1-(t-a.stamp-.6)/.5,0,1):1;
  if(k==='blade')cineBlade(t,a,s,sum,end,rx,feet,mx0,my0,mx1,my1,fx,fw,fh,fyT);
  if(k==='aegis'&&t>a.raise&&end>0){const al=Math.min(1,sum*2.5)*end,cy=feet-s*30;kitRune(rx,feet,s*38,T*1.5,'#ffe9a8',.7*al,.38);if(t<a.fly+.4)kitRune(rx,cy,s*40*(1-.5*sum)+10,-T*5,'#fff4c0',al*(t>a.fly?1-(t-a.fly)/.4:1),1);
    const sp=clamp((t-a.fly)/.4,0,1);for(let i=0;i<4;i++){const an=T*3.6+i*1.5708,x=rx+Math.cos(an)*s*28*sp,y=cy+Math.sin(an)*s*18*sp,h=s*9,sx=.55+.45*Math.abs(Math.cos(an));if(sp<=0)break;g.save();g.translate(x,y);g.scale(sx,1);g.fillStyle=hexA('#ffe08a',.75*al);g.strokeStyle=hexA('#ffffff',al);g.lineWidth=2;g.beginPath();g.moveTo(0,-h);g.lineTo(h*.7,-h*.55);g.lineTo(h*.6,h*.35);g.lineTo(0,h);g.lineTo(-h*.6,h*.35);g.lineTo(-h*.7,-h*.55);g.closePath();g.fill();g.stroke();g.restore()}}
  if(k==='comet'&&t>a.raise){const al=Math.min(1,sum*2.5);if(t<a.hit)kitRune(rx,feet,s*36*(.4+.6*sum),T*6,'#ffb35a',al,.38);
    if(t>a.fly&&t<a.hit){const f=clamp((t-a.fly)/(a.hit-a.fly),0,1),ly=feet-s*30-Math.sin(f*Math.PI)*H*.22,gr=g.createRadialGradient(rx,ly,0,rx,ly,s*26);gr.addColorStop(0,hexA('#ffffff',.85));gr.addColorStop(.4,hexA('#ffcf6a',.5));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(rx,ly,s*26,0,6.283);g.fill();
      if(f>.5){g.strokeStyle=hexA('#ffb35a',.6);g.lineWidth=s*10;g.lineCap='round';g.beginPath();g.moveTo(rx,ly);g.lineTo(rx,ly-s*40);g.stroke()}}
    if(t>a.hit){const f=clamp((t-a.hit)/.7,0,1);if(f<1){g.strokeStyle=hexA('#ffcf8a',1-f);g.lineWidth=4;g.beginPath();g.ellipse(rx,feet,s*20+f*W*.5,(s*20+f*W*.5)*.38,0,0,6.283);g.stroke()}
      g.fillStyle=hexA('#ff7a2a',.25*Math.max(.3,1-(t-a.hit)/2));g.beginPath();g.ellipse(rx,feet,s*26,s*10,0,0,6.283);g.fill()}}
  g.restore()}
const CINE={measure:{rank:'E-',sub:'PROJECTILE · NEGLIGIBLE',caps:[['raise',0,'Same mote. Same pace.'],['fly',1.3,'Halfway across, it dips, as if it has remembered something.'],['hit',0,'It touches the felt. It goes out.'],['stamp',0,'Quill breathes on the dry pad, and stamps.']],
 lines:[['Ticket ninety-three','Was that the whole thing?'],['Somewhere at the back','My nan\'s kettle gives off more than that.'],['Ticket eighty-eight, not looking up','Bad luck, mate.'],['The girl in the borrowed coat','…forty-one Cistern Street. Forty-one Cistern Street…'],['Ticket ninety-two','Oh no. I\'m next.']]}};
/* ================= GROWTH (private, quiet) ================= */
/* Growth / new-knack reveal, staged like a short film:
   letterbox + dark, Ren's painted portrait rises out of the dark, motes pour in from the edges,
   they ignite (flash, shockwave, lightning, slow sigil), then circle him in 3D while the title lands.
   Particle textures: Kenney Particle Pack (CC0), via ASC.fxTex. */
let GR=null,GRS=null;
const GRPAL=[['#8fe9ff','143,233,255'],['#8fe9ff','143,233,255'],['#7fd8ff','127,216,255'],['#7fd8ff','127,216,255'],['#a99bff','169,155,255'],['#a99bff','169,155,255'],['#b9a8ff','185,168,255'],['#c6b4ff','198,180,255'],['#d8c8ff','216,200,255']];
const GR_IGN=2.1,GR_RDY=3.6;
function grSprites(){if(GRS)return GRS;const mk=(sz,f)=>{const c=document.createElement('canvas');c.width=c.height=sz;f(c.getContext('2d'),sz/2);return c};
  const glow=rgb=>mk(64,(x,r)=>{const gr=x.createRadialGradient(r,r,0,r,r,r);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.12,'rgba(245,253,255,.95)');gr.addColorStop(.3,`rgba(${rgb},.5)`);gr.addColorStop(.62,`rgba(${rgb},.12)`);gr.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64)});
  GRS={glow:{},sil:{},get(rgb){return this.glow[rgb]||(this.glow[rgb]=glow(rgb))}};return GRS}
// a flat-colour copy of Ren's portrait, used as a rim light behind him
function grSil(o,col){const k=col;if(GRS.sil[k]&&GRS.sil[k].src===o.c)return GRS.sil[k].c;const c=document.createElement('canvas');c.width=o.c.width;c.height=o.c.height;const x=c.getContext('2d');x.drawImage(o.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);GRS.sil[k]={src:o.c,c};return c}
function startGrowth(tier,done){const n=[1,2,3,4,5,7,8,10,12][tier]||3,ms=[],ds=[];
  for(let i=0;i<n;i++){const a=Math.random()*6.283;ms.push({a0:a,d:.55+Math.random()*.55,sp:(Math.random()<.5?-1:1)*(2.2+Math.random()*1.6),ph:i/n*6.283,tr:[]})}
  for(let i=0;i<70;i++)ds.push({x:Math.random(),y:Math.random(),v:.02+Math.random()*.06,s:.5+Math.random()*1.6,w:Math.random()*6.283});
  GR={t:0,tier,done,ready:false,motes:ms,dust:ds,boom:0,bolts:[],bt:0};try{portImg('me')}catch(e){}
  grSprites();setMode('growth');au.music(null);au.sfx('awaken')}
function grSkip(){if(!GR)return false;if(GR.t<GR_IGN+.25){GR.t=GR_IGN+.25;return true}if(!GR.ready){GR.t=GR_RDY;GR.ready=true;return true}return false}
function updateGrowth(dt){const sl=GR.t>GR_IGN&&GR.t<GR_IGN+.35?.35:1;GR.t+=dt*sl;if(GR.t>=GR_RDY)GR.ready=true;
  if(!GR.boom&&GR.t>=GR_IGN){GR.boom=1;buzz([25,50,40]);try{au.sfx('unlock');au.sfx('lancet')}catch(e){}}
  GR.bt-=dt;if(GR.t>GR_IGN&&GR.bt<=0){GR.bt=GR.t<GR_IGN+1?.05:.35+Math.random()*.6;GR.bolts.push({life:.18+Math.random()*.12,a:(Math.random()<.5?0:3.1416)+(Math.random()-.5)*1.4,seed:Math.random()*1e4})}
  for(const b of GR.bolts)b.life-=dt;GR.bolts=GR.bolts.filter(b=>b.life>0)}
function grLines(t,mw){const out=[];let line='';for(const w of String(t).split(' ')){const tt=line?line+' '+w:w;if(g.measureText(tt).width>mw&&line){out.push(line);line=w}else line=tt}if(line)out.push(line);return out}
const grE=x=>1-Math.pow(1-clamp(x,0,1),3),grB=x=>{x=clamp(x,0,1);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function grTx(n,col,x,y,s,rot,al){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return false;g.globalAlpha=Math.min(1,al);if(rot){g.save();g.translate(x,y);g.rotate(rot);g.drawImage(t,-s/2,-s/2,s,s);g.restore()}else g.drawImage(t,x-s/2,y-s/2,s,s);g.globalAlpha=1;return true}
function grBolt(x1,y1,x2,y2,seed,rgb,al){let r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280-.5};const n=9,px=[],py=[];const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
  for(let i=0;i<=n;i++){const f=i/n,o=(i&&i<n)?rnd()*L*.28*Math.sin(f*3.14):0;px.push(x1+dx*f+nx*o);py.push(y1+dy*f+ny*o)}
  for(const [w,c] of [[7,`rgba(${rgb},${.25*al})`],[2.6,`rgba(${rgb},${.8*al})`],[1.1,`rgba(255,255,255,${al})`]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(px[0],py[0]);for(let i=1;i<=n;i++)g.lineTo(px[i],py[i]);g.stroke()}}
function drawGrowth(){
  const t=GR.t,S=grSprites(),[col,rgb]=GRPAL[GR.tier]||GRPAL[0],gl=S.get(rgb),ign=t-GR_IGN,lit=ign>0;
  const land=W>H*1.1;
  // shake on ignition
  const sh=lit&&ign<.6&&!SET.shakeOff?(1-ign/.6)*10:0;g.save();if(sh)g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
  g.fillStyle='#020306';g.fillRect(-20,-20,W+40,H+40);
  // faint world behind, almost gone
  g.globalAlpha=Math.max(0,.22-t*.08);tryDraw(()=>art.bg(SC?SC.bg:'room',g,W,H,T,{}));g.globalAlpha=1;
  // Ren's place on screen
  const sz=land?Math.min(H*.98,W*.48):Math.min(W*1.0,H*.58);const bx=land?W*.26:W/2,bot=H+sz*.04;
  const push=1+.06*grE(t/4.5),rise=(1-grE((t-.3)/1.6))*sz*.06;const cy=bot-sz*.5;
  const core={x:bx+sz*.02,y:bot-sz*.2};// chest
  // god rays from above
  g.globalCompositeOperation='lighter';
  const ra=clamp((t-.4)/1.2,0,1)*(lit?1.25:.7);for(let i=0;i<5;i++){const a=-.18+i*.09+Math.sin(T*.3+i)*.03;g.save();g.translate(bx+(i-2)*sz*.12,-H*.1);g.rotate(a);g.globalAlpha=ra*(.1+.05*Math.sin(T*.8+i*2));const gr=g.createLinearGradient(0,0,0,H*1.1);gr.addColorStop(0,`rgba(${rgb},.9)`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(-sz*.05,0,sz*.1,H*1.1);g.restore()}
  g.globalAlpha=1;
  // halo + big turning sigil behind him
  const ha=clamp((t-.5)/1.3,0,1);g.globalAlpha=ha*.65;g.drawImage(gl,bx-sz*.65,cy-sz*.75,sz*1.3,sz*1.3);g.globalAlpha=1;
  if(lit){const sa=grE(ign/.8);grTx('magic_03',col,bx,cy-sz*.08,sz*(.55+.5*sa),T*.25,sa*.55);grTx('magic_05',col,bx,cy-sz*.08,sz*(.9+.3*sa),-T*.15,sa*.28)}
  g.globalCompositeOperation='source-over';
  // motes: positions now (orbit is 3D: back half drawn behind Ren)
  const pos=[];const oc={x:bx,y:bot-sz*.36},orR=sz*.5,orRy=sz*.1;
  for(let i=0;i<GR.motes.length;i++){const m=GR.motes[i];let x,y,dz=1;
    if(!lit){const q=clamp((t-.2)/(GR_IGN-.2),0,1),e=Math.pow(q,1.6),a=m.a0+e*m.sp,r=(1-e)*Math.max(W,H)*.75*m.d+e*6;x=core.x+Math.cos(a)*r;y=core.y+Math.sin(a)*r*.75}
    else{const s=grE(ign/.9),a=T*1.4+m.ph;dz=Math.sin(a);x=core.x*(1-s)+(oc.x+Math.cos(a)*orR)*s;y=core.y*(1-s)+(oc.y+dz*orRy-Math.sin(a*2+T)*sz*.03)*s;dz=s<1?1:dz}
    m.tr.push(x,y);if(m.tr.length>36)m.tr.splice(0,2);pos.push({m,x,y,dz,i})}
  const drawMote=(o)=>{const m=o.m,k=.62+.38*(o.dz+1)/2;g.globalCompositeOperation='lighter';
    for(let j=2;j<m.tr.length;j+=2){const f=j/m.tr.length;g.strokeStyle=`rgba(${rgb},${f*.6*k})`;g.lineWidth=f*9*k;g.beginPath();g.moveTo(m.tr[j-2],m.tr[j-1]);g.lineTo(m.tr[j],m.tr[j+1]);g.stroke()}
    const pul=(1+.2*Math.sin(T*7+o.i*1.3))*k*sz/420,s=26*pul;g.drawImage(gl,o.x-s*2,o.y-s*2,s*4,s*4);
    grTx('star_08','#ffffff',o.x,o.y,48*pul,T*.9+o.i,.8*k);grTx('flare_01',col,o.x,o.y,70*pul,0,.35*k);
    g.fillStyle='#fff';g.beginPath();g.arc(o.x,o.y,3.4*pul,0,6.283);g.fill();g.globalCompositeOperation='source-over'};
  for(const o of pos)if(o.dz<0)drawMote(o);
  // Ren: painted portrait, rising out of the dark, rim-lit
  const o=hasPort('me')?portImg('me'):null;const ra2=clamp((t-.3)/1.3,0,1);
  if(o){const ps=grPose(t,ign,lit);g.save();g.translate(bx+ps.jx,bot+rise+ps.jy);g.scale(push*ps.sx,push*ps.sy);
    g.globalCompositeOperation='lighter';const sil=grSil(o,col);g.globalAlpha=ra2*(lit?.16:.1)*(1+ps.hurt*2);for(let k=0;k<8;k++){const a=k/8*6.283,r=k%2?3:6;grStrips(sil,sz,ps,Math.cos(a)*r,Math.sin(a)*r-2)}
    g.globalCompositeOperation='source-over';g.globalAlpha=ra2;grStrips(o.c,sz,ps,0,0);
    // strain: he is darker and redder while the power hurts, then light floods him
    if(ps.hurt>0){g.globalAlpha=ps.hurt*.45;grStrips(grSil(o,'#06080c'),sz,ps,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=ps.hurt*.12*(.6+.4*Math.sin(T*13));grStrips(grSil(o,'#ff6a3a'),sz,ps,0,0);g.globalCompositeOperation='source-over'}
    const sg=g.createLinearGradient(0,-sz*.35,0,0);sg.addColorStop(0,'rgba(2,3,6,0)');sg.addColorStop(1,'rgba(2,3,6,.95)');g.globalAlpha=1;g.fillStyle=sg;g.fillRect(-sz/2,-sz*.35,sz,sz*.36);
    if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.35-ign*.9);grStrips(sil,sz,ps,0,0);g.globalCompositeOperation='source-over'}
    // eyes catch the light when the power takes hold
    if(lit){const ea=ign<.15?ign/.15:Math.max(.35,1-(ign-.15)*.9);g.globalCompositeOperation='lighter';
      for(const [nx,ny] of [[.403,.392],[.559,.392]]){const w=Math.pow(1-ny,1.4),ex=(nx-.5)*sz+ps.lean*w*sz,ey=-sz+ny*sz+ps.drop*w*sz;g.globalAlpha=ea;g.drawImage(gl,ex-sz*.05,ey-sz*.05,sz*.1,sz*.1);grTx('star_08','#ffffff',ex,ey,sz*.09*(1+.15*Math.sin(T*8)),T,ea*.8)}
      g.globalCompositeOperation='source-over'}
    g.globalAlpha=1;
    // surprise: little shock lines pop around his head
    if(lit&&ign>.3&&ign<1.3){const q=(ign-.3)/1,al=Math.sin(q*3.14),hx0=ps.lean*.6*sz,hy0=-sz*.78+ps.drop*.6*sz;g.strokeStyle=`rgba(255,255,255,${al*.9})`;g.lineCap='round';g.lineWidth=Math.max(2,sz*.008);
      for(const sd of [-1,1])for(let k=0;k<3;k++){const a=(sd<0?3.1416:0)+sd*(-.55+k*.42)*-1,r1=sz*(.27+.03*q),r2=r1+sz*(.06+.03*Math.sin(q*3.14));g.beginPath();g.moveTo(hx0+Math.cos(a)*r1,hy0+Math.sin(a)*r1*.9);g.lineTo(hx0+Math.cos(a)*r2,hy0+Math.sin(a)*r2*.9);g.stroke()}g.lineCap='butt'}
    g.restore()}
  else{const hs=sz/130;drawStill('me',bx,bot-sz*.05,hs,3,{an:'cast',fr:5})}
  for(const o of pos)if(o.dz>=0)drawMote(o);
  g.globalCompositeOperation='lighter';
  // rising embers
  for(const d of GR.dust){const yy=((d.y-t*d.v)%1+1)%1,x=d.x*W+Math.sin(T*.7+d.w)*12,y=yy*H,al=Math.sin(yy*3.14)*clamp(t-.3,0,1)*(lit?.9:.45);g.globalAlpha=al*.8;g.drawImage(gl,x-5*d.s,y-5*d.s,10*d.s,10*d.s);g.globalAlpha=1}
  // charge: the core brightens as motes arrive
  if(!lit){const q=clamp((t-1.2)/(GR_IGN-1.2),0,1);if(q>0){const s=sz*(.05+.25*q*q);g.globalAlpha=q;g.drawImage(gl,core.x-s,core.y-s,s*2,s*2);grTx('star_09','#ffffff',core.x,core.y,s*2.2,T*3,q*.7);g.globalAlpha=1}}
  // ignition: flash, shockwave, lightning
  if(lit){if(ign<1.4){const e=ign;grTx('twirl_01',col,core.x,core.y,sz*2.4*grE(e/1.2),e*2,1-e/1.4);grTx('circle_05','#ffffff',core.x,core.y,sz*2*grE(e/.7),0,Math.max(0,1-e/.7)*.35);
      g.strokeStyle=`rgba(${rgb},${Math.max(0,1-e/1)})`;g.lineWidth=8*(1-e/1.4)+1;const rr=grE(e/1)*Math.max(W,H)*.7;g.beginPath();g.ellipse(core.x,core.y,rr,rr*.55,0,0,6.283);g.stroke()}
    for(const b of GR.bolts){const L=sz*(.25+.35*((b.seed%7)/7));grBolt(core.x,core.y,core.x+Math.cos(b.a)*L,core.y+Math.sin(b.a)*L*.8,b.seed,rgb,clamp(b.life/.15,0,1))}
    const s=sz*.12*(1+.1*Math.sin(T*9));g.globalAlpha=.85;g.drawImage(gl,core.x-s,core.y-s,s*2,s*2);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';
  // vignette
  const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  g.restore();
  // white flash over everything
  if(lit&&ign<.35){g.fillStyle=`rgba(${rgb},${(1-ign/.35)*.3})`;g.fillRect(0,0,W,H);g.fillStyle=`rgba(255,255,255,${Math.max(0,1-ign/.12)*.85})`;g.fillRect(0,0,W,H)}
  // letterbox bars
  const bh=H*.085*grE(t/.6);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  // titles
  if(lit)grText(ign,land,col,rgb,bx,sz);
  $('tapc').style.opacity=GR.ready?1:0;
}
/* Ren's body language on the growth screen. The painting is drawn in thin rows that bend (top rows move most),
   so his head and shoulders can hunch, shake, snap back and do a double-take while the bottom stays put. */
function grPose(t,ign,lit){let drop=0,lean=0,sx=1,sy=1,jx=0,jy=0,hurt=0;
  if(!lit){const k=clamp((t-.4)/1.6,0,1);hurt=k*.9;
    drop=.045*k+.012*Math.sin(T*2.6)*k;lean=.018*Math.sin(t*1.7)*k;sy=1-.012*k-.006*Math.sin(T*2.6)*k;sx=1+.006*k;
    const tr=(.002+.01*k*k);jx=(Math.random()-.5)*tr*900;jy=(Math.random()-.5)*tr*300;
    for(const f of [1.15,1.55,1.85]){const d=t-f;if(d>0&&d<.18){const e=Math.sin(d/.18*3.14);drop+=.025*e;lean+=(f===1.55?-.02:.02)*e}}}
  else{const e=ign;hurt=Math.max(0,.9-e*5);
    // snap upright and back (spring), then a double-take, then calm breathing
    const sp=Math.exp(-e*4)*Math.cos(e*11);drop=-.05*sp-.02*Math.exp(-e*1.5);sy=1+.03*Math.exp(-e*3);sx=1-.01*Math.exp(-e*3);
    if(e>.45&&e<1.5){const q=(e-.45)/1.05;lean=.022*Math.sin(q*6.283*1.5)*(1-q)}
    drop+=.006*Math.sin(T*1.6)*Math.min(1,e);
    if(e<.25){jx=(Math.random()-.5)*12*(1-e/.25);jy=(Math.random()-.5)*6*(1-e/.25)}}
  return {drop,lean,sx,sy,jx,jy,hurt}}
const GRB={};
function grStrips(img,sz,ps,ox,oy){const N=40,iw=img.width,ih=img.height,pad=Math.ceil(sz*.12),S=Math.ceil(sz)+pad*2;
  // bend into an offscreen canvas at full alpha (no seams), then draw it once with the caller's alpha/blend
  let c=GRB[img.width+'_'+(img._k||(img._k=Math.random()))];if(!c){c=document.createElement('canvas');GRB[img.width+'_'+img._k]=c}
  if(c.width!==S){c.width=c.height=S}const x=c.getContext('2d');x.clearRect(0,0,S,S);
  for(let i=N-1;i>=0;i--){const v=i/N,w=Math.pow(1-v,1.4),dx=ps.lean*w*sz,dy=ps.drop*w*sz,y0=Math.round(pad+v*sz+dy),y1=Math.round(pad+(i+1)/N*sz+dy);
    x.drawImage(img,0,ih*v,iw,ih/N,Math.round(pad+dx),y0,Math.ceil(sz),Math.max(1,y1-y0)+2)}
  g.drawImage(c,-sz/2-pad+ox,-sz-pad+oy)}
function grText(e,land,col,rgb,bx,sz){
  const tx=land?W*.7:W/2,mw=land?Math.min(W*.5,480):Math.min(W*.88,500);const sk=SPL().find(s=>s.tier===GR.tier);
  const ts=Math.min(36,(land?W*.52:W)*.08);g.font=`600 ${ts}px "Barlow Condensed",sans-serif`;const tl=grLines(GROWTH[GR.tier]||'',mw);
  g.font='15px Spectral,Georgia,serif';const dl=sk?grLines(sk.desc||'',mw*.94):[];
  const hgt=22+tl.length*(ts+6)+22+(sk?56+dl.length*21:0);
  let y=land?Math.max(H*.14,H*.48-hgt/2):H*.13;
  g.textAlign='center';g.textBaseline='alphabetic';
  // kicker
  const a1=grE((e-.15)/.5);g.globalAlpha=a1;g.fillStyle=col;g.font='600 13px "Barlow Condensed",sans-serif';try{g.letterSpacing=(4+10*(1-a1))+'px'}catch(_){}g.fillText('SOMETHING CHANGED',tx,y);try{g.letterSpacing='0px'}catch(_){}
  // title slams in
  const a2=clamp((e-.35)/.35,0,1);y+=12+ts;if(a2>0){const sc=1+.35*(1-grB((e-.35)/.5));g.save();g.globalAlpha=a2;g.translate(tx,y-ts*.3);g.scale(sc,sc);g.font=`600 ${ts}px "Barlow Condensed",sans-serif`;g.shadowColor=col;g.shadowBlur=18*(1-a2*.6);g.fillStyle='#f6efe0';let yy=0;for(const l of tl){g.fillText(l,0,yy+ts*.3);yy+=ts+6}g.restore()}
  y+=(tl.length-1)*(ts+6)+18;
  // divider draws out from the middle
  const a3=grE((e-.7)/.5);if(a3>0){g.globalAlpha=1;const lg=g.createLinearGradient(tx-mw/2,0,tx+mw/2,0);lg.addColorStop(0,`rgba(${rgb},0)`);lg.addColorStop(.5,`rgba(${rgb},.9)`);lg.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=lg;const w=mw*.8*a3;g.fillRect(tx-w/2,y,w,1.2);g.save();g.translate(tx,y);g.rotate(.785+e);g.fillStyle=col;g.fillRect(-3.5,-3.5,7,7);g.restore()}
  if(sk){y+=40;const a4=clamp((e-.85)/.4,0,1);if(a4>0){g.globalAlpha=a4;g.font='600 12px "Barlow Condensed",sans-serif';const lab='NEW KNACK',lw=g.measureText(lab).width+16;
      g.font='600 28px "Barlow Condensed",sans-serif';const nm=sk.name.toUpperCase(),nw=g.measureText(nm).width,tot=lw+12+nw,x0=tx-tot/2;
      g.fillStyle=`rgba(${rgb},.2)`;g.strokeStyle=`rgba(${rgb},.8)`;g.lineWidth=1;g.beginPath();g.roundRect?g.roundRect(x0,y-16,lw,20,10):g.rect(x0,y-16,lw,20);g.fill();g.stroke();
      g.textAlign='left';g.fillStyle=col;g.font='600 12px "Barlow Condensed",sans-serif';g.fillText(lab,x0+8,y-1.5);
      // name types in, with a light sweep
      const nch=Math.ceil(nm.length*clamp((e-.85)/.45,0,1));g.font='600 28px "Barlow Condensed",sans-serif';g.shadowColor=col;g.shadowBlur=16;g.fillStyle='#eafcff';g.fillText(nm.slice(0,nch),x0+lw+12,y+3);g.shadowBlur=0;
      const sw=((e-1)*.6)%1.6;if(sw>0&&sw<1){g.save();g.globalCompositeOperation='lighter';const sx=x0+lw+12+nw*sw;const sgr=g.createLinearGradient(sx-30,0,sx+30,0);sgr.addColorStop(0,'rgba(255,255,255,0)');sgr.addColorStop(.5,'rgba(255,255,255,.5)');sgr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sgr;g.fillRect(sx-30,y-26,60,34);g.restore()}
      g.textAlign='center'}
    y+=32;const a5=grE((e-1.2)/.6);if(a5>0){g.globalAlpha=a5;g.fillStyle='#d9d0be';g.font='15px Spectral,Georgia,serif';for(const l of dl){g.fillText(l,tx,y+(1-a5)*8);y+=21}}}
  g.globalAlpha=1}
function wrapText(t,x,y,mw,lh){const words=String(t).split(' ');let line='',yy=y;for(const w of words){const test=line?line+' '+w:w;if(g.measureText(test).width>mw&&line){g.fillText(line,x,yy);line=w;yy+=lh}else line=test}if(line)g.fillText(line,x,yy)}

/* ================= FLOWS ================= */
function startChapter(i,resume){
  const c=CHAP[i];if(!c){toHub();return}
  if(i>P.ch){toHub();return}
  if(i===P.ch&&P.lv<chReq(c)){toHub('Needs level '+chReq(c)+'. Take jobs from the board.');return}
  const cur=i===P.ch;const cp=cur&&resume&&P.cp&&P.cp.ch===i?P.cp:null;hk('chStart',i,cur,!!cp);
  const prev=CHAP[i-1];
  if(!cp&&c.act&&(!prev||prev.act!==c.act)&&ASC.cx&&!ASC.cx.off&&!ASC.cx.busy()){const nm=String(ACTS[c.act]||'Act '+c.act).split(' · '),fb=(c.steps||[]).find(s=>s&&!Array.isArray(s)&&s.bg);
    au.music('story');ASC.cx.act({n:c.act,num:nm[0].replace(/^Act\s*/,''),name:nm[1]||'',bg:fb?fb.bg:'room',sub:'Chapter '+chNum(c),replay:!cur},()=>startChapter2(i,c,cur,cp));return}
  startChapter2(i,c,cur,cp);
}
function startChapter2(i,c,cur,cp){
  playScript(c.steps,{kind:'story',chap:i,start:cp?cp.pc:0,bg:cp?cp.bg:'room',L:cp?cp.L:null,R:cp?cp.R:null,music:cp&&cp.music||'story',done:()=>{
    const xs=hk('chDone',i,cur)||'';if(cur){P.ch=i+1;P.cp=null;save();toHub('Chapter '+chNum(c)+' done'+xs)}else toHub('Chapter replayed'+xs)}});
  if(cur&&!cp){P.cp={ch:i,pc:0,bg:'room',L:null,R:null};save()}
}
function sceneBattle(cfg){
  const sc=SC;const story=sc.kind==='story'&&sc.chap===P.ch;
  if(story){P.cp={ch:sc.chap,pc:sc.pc,bg:sc.bg,L:sc.L,R:sc.R,music:sc.music};save()}
  const go=()=>startBattle(cfg,(won,lostOk)=>{
    if(!won&&!lostOk){return 'retry'}
    if(!won&&lostOk&&cfg.id){P.flags['lost_'+cfg.id]=1}
    if(won&&cfg.id)P.flags['won_'+cfg.id]=1;
    SC=sc;if(story){P.cp={ch:sc.chap,pc:sc.pc+1,bg:sc.bg,L:sc.L,R:sc.R,music:sc.music}}save();
    setMode('scene');au.music(sc.music);run();
  },{retry:go,story:true});
  go();
}
function startJob(j){
  if(!j)return;
  const fight=()=>startBattle(Object.assign({},j,{name:j.name}),(won)=>{
    if(!won){toHub('The job went badly. Half pay for the trouble.');return}
    const rw=j.reward||{};const first=!P.jd[j.id];bty('job');P.jd[j.id]=(P.jd[j.id]||0)+1;const gm=(first?1:.6)*(P.rk?1+.05*rkIdx(P.rk):1);
    P.gold+=Math.round((rw.gold||0)*gm);const ups=gainXP(Math.round((rw.xp||0)*gm));save();
    const msg='Paid '+Math.round((rw.gold||0)*gm)+' coin · +'+Math.round((rw.xp||0)*gm)+' XP'+(ups.length?' · Level '+P.lv:'');
    if(first&&j.outro&&j.outro.length)playScript(j.outro,{kind:'job',bg:j.bg||'hub',done:()=>toHub(msg)});else toHub(msg);
  },{retry:fight});
  if(j.intro&&j.intro.length&&!P.jd[j.id])playScript(j.intro,{kind:'job',bg:j.bg||'hub',done:fight});else fight();
}
function startPit(i){
  const t=PITS[i];if(!t)return;
  if(P.gold<(t.entry||0)){toast('Not enough coin');return}
  P.gold-=t.entry||0;save();
  playScript(t.intro,{kind:'pit',bg:'pit',music:'tourney',done:()=>bracket(t,0)});
}
function bracket(t,ri){
  SC=null;setMode('hub');refreshHub();
  const rs=t.rounds||[];
  const quit=()=>toHub('You left the card. The entry fee stays with the house.');
  sheet(t.name,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Bout ${ri+1} of ${rs.length}. Patched up between bouts. Lose once and you're done for the night.</p>`+rs.map((r,i)=>{const o=r.opp&&CAST[r.opp]?CAST[r.opp]:(BOSS[r.boss]||{});return `<div class="card ${i>ri?'lock':''}"><div class="tx"><b>${i===rs.length-1?'Main bout':'Bout '+(i+1)}: ${esc(fillN(o.name||'?'))}</b><small>${esc(fillN(o.title||''))}${i<ri?' · <span class="tagp">Won</span>':''}</small></div>${i===ri?'<button class="btn g" id="bkGo">Fight</button>':''}</div>`}).join(''),
  ()=>{$('bkGo').addEventListener('click',()=>{sheetLock=null;closeSheet();const r=rs[ri];
    playScript(r.taunt,{kind:'pit',bg:'pit',music:'tourney',L:'me',R:r.opp||null,done:()=>{
      const fight=()=>startBattle({name:(ri===rs.length-1?'Main bout':'Bout '+(ri+1)),area:'pit',tier:t.tier||Math.max(3,Math.round((t.req||8)*.38)),mission:'duel',boss:r.boss,duel:1},won=>{
        if(!won){toHub('Out on the '+(ri===rs.length-1?'main bout':'bout '+(ri+1))+'. Ice and a long walk home.');return}
        playScript(r.win,{kind:'pit',bg:'pit',music:'tourney',L:'me',R:r.opp||null,done:()=>{if(ri+1<rs.length)bracket(t,ri+1);else playScript(t.outro,{kind:'pit',bg:'pit',music:'victory',done:()=>{
          const pz=t.prize||{};const first=!P.pw[t.id];P.gold+=Math.round((pz.gold||0)*(first?1:.6));const ups=gainXP(Math.round((pz.xp||0)*(first?1:.6)));P.pw[t.id]=(P.pw[t.id]||0)+1;if(pz.title&&!P.titles.includes(pz.title))P.titles.push(pz.title);if(pz.box&&first){P.box=P.box||{};P.box[pz.box]=(P.box[pz.box]||0)+1}save();
          toHub(t.name+': won. Purse '+Math.round((pz.gold||0)*(first?1:.6))+(ups.length?' · Level '+P.lv:''));au.sfx('victory')}})}});
      },{retry:null});fight()}});
  })},quit);
}

/* ================= SPELL FALLBACK (used only if spells.js is missing) ================= */
const FBS={list:[{id:'skip',name:'Undertow',tier:1,cd:4.5,desc:'Pulls a crowd in, then bursts.'},{id:'volley',name:'Hornet Ring',tier:2,cd:7,desc:'A ring of darts.'},{id:'needle',name:'Lancet',tier:3,cd:6,desc:'A piercing lance.'},{id:'halo',name:'Wasp Crown',tier:4,cd:14,desc:'Orbiting motes.'},{id:'starfall',name:'Downpour',tier:5,cd:12,desc:'Motes rain down.'},{id:'thousand',name:'Domain Expansion: Unmeasured Sky',tier:7,cd:40,desc:'Everything is hit.'}],
 create(api){const pb=[];let cast=0;const cds={};
  const fire=(a,dmg,o)=>{const p=api.p;pb.push(Object.assign({x:p.x,y:p.y-22,vx:Math.cos(a)*520,vy:Math.sin(a)*520,dmg,r:5,life:1.4,hit:[]},o||{}))};
  const near=()=>{let b=null,bd=1e9;for(const e of api.enemies()){if(e.hp<=0)continue;const d=Math.hypot(e.x-api.p.x,e.y-api.p.y);if(d<bd){bd=d;b=e}}return b};
  return{update(dt,casting){cast-=dt;for(const k in cds)cds[k]=Math.max(0,cds[k]-dt);
     if(casting&&cast<=0){const t=api.castTier(),n=1+Math.min(4,t),e=near(),a=e?Math.atan2(e.y-e.r-api.p.y+22,e.x-api.p.x):api.p.lastMove;for(let i=0;i<n;i++)fire(a+(i-(n-1)/2)*.15,api.atk()*(1.6+.5*t)*.35/n);cast=.35;api.p.castT=.18;api.sfx('bolt')}
     for(const m of pb){m.life-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;for(const e of api.enemies()){if(e.hp<=0||m.hit.includes(e))continue;if(Math.hypot(e.x-m.x,e.y-e.r-m.y)<e.r+m.r){m.hit.push(e);api.hit(e,m.dmg,{kx:m.vx*.1,ky:m.vy*.1});m.life=0;break}}}
     for(let i=pb.length-1;i>=0;i--)if(pb[i].life<=0)pb.splice(i,1)},
   use(id){const s=FBS.list.find(k=>k.id===id);if(!s||api.tier()<s.tier||(cds[id]||0)>0)return false;cds[id]=s.cd;for(let i=0;i<16;i++)fire(i/16*6.283,api.atk()*.8);api.suspicion(15);return true},
   cd(id){const s=FBS.list.find(k=>k.id===id);return s?(cds[id]||0)/s.cd:0},busy(){return false},
   drawUnder(){},drawWorld(g){g.fillStyle='#bff3ff';for(const m of pb){g.beginPath();g.arc(m.x,m.y,m.r,0,6.283);g.fill()}},drawScreen(){},destroy(){}}}};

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
  opt=opt||{};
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
  if(q.protect&&CAST[q.protect]){const hp=(260+(q.tier||1)*140)*(q.boss?2.5:1);B.prot={id:q.protect,x:AW/2+70,y:B.p.y+40,hp,max:hp,face:-1,walk:0,inv:0,wx:AW/2,wy:AH/2}}
  try{const bq=q.boss&&BOSS[q.boss];cbPreload([q.ally,q.protect,bq&&bq.draw==='person'?bq.cast:null]);if(bq&&bq.draw!=='person')cbGet(bq.bid||q.boss,1);
    // load every new body this fight will need now, so nobody shows up as a loading shape
    const qs=JSON.stringify(q);for(const t in EN)if(qs.indexOf('"'+t+'"')>=0)cbFor({type:t,d:EN[t]})}catch(_){}
  B.cam.x=B.p.x;B.cam.y=B.p.y;
  const rr=seeded((q.area||'x').length*977+(q.tier||1)*131);const types=AREA_DECOR[q.area]||['rock'];
  for(let i=0;i<34;i++){const x=60+rr()*(AW-120),y=60+rr()*(AH-120);if(Math.hypot(x-AW/2,y-AH/2)<200||(B.exit&&Math.hypot(x-B.exit.x,y-B.exit.y)<140))continue;B.decor.push({x,y,t:types[Math.floor(rr()*types.length)],s:.8+rr()*.6})}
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
  setTimeout(()=>{if(B&&B.q===q)nextWave()},300);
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
    castMul:()=>(1+.06*(B&&B.qk||0))*(B&&B.nasT>0?1.15:1),
    noBasic:()=>!!rlOn().teth,
    cdRate:()=>(B&&B.rl&&B.rl.ovT>0?3:1)*kitCd(),
    cdMul:()=>(1-GB().cdr/100)*(1-dmv('cdr',0)),
    atk:()=>atk()*dmv('patk',1),
    enemies:()=>B?B.live:[],
    hit:(e,dmg,o)=>{if(!B||!e||e.hp<=0)return false;o=o||{};const kx=o.kx||0,ky=o.ky||0;const a=(kx||ky)?Math.atan2(ky,kx):angTo(B.p,e);hitEnemy(e,dmg,a,((kx||ky)?Math.min(260,Math.hypot(kx,ky)):8),o.crit);if(o.stun)e.stun=Math.max(e.stun||0,o.stun*(e.boss?.3:1));return e.hp<=0},
    bullets:()=>B?B.eb:[],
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
  if(B.prot&&Math.random()<.45)e.tg=B.prot;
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
  {const nm=fillN(d.name||'Boss'),fv=ASC.loot?ASC.loot.bossFav(nm):[];P.bseen=P.bseen||{};const seen=!!P.bseen[nm];P.bseen[nm]=1;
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
  const p=B.p;if(p.inv>0||B.ended)return;if(rlHurtPre())return;if(B.ad)B.ad.hit+=dmg;
  if(asOn().ward&&!(B.awT>0)){B.awT=8;p.inv=.35;ring(p.x,p.y-30,'#ffa63a',70);addNum(p.x,p.y-80,FG.blocked,'#ffa63a',1);au.sfx('orb');return}
  dmg=Math.max(1,Math.round(dmg*(1-GB().armor/100)*dmv('taken',1)*asxTakenMul()*kitTaken()));if(brutal())dmg=Math.min(dmg,Math.round(p.max*BRK.cap));dmg=umCap(dmg);{const left=Math.round(guShield(dmg));if(left<=0){p.inv=.2;addNum(p.x,p.y-60,'0','#9fe6ff');return}dmg=left}p.hp-=dmg;guHurt(dmg);buzz(dmg>p.max*.15?60:30);p.inv=.35;p.hitT=.55;B.shake=Math.max(B.shake,.22);au.sfx('hurt');addNum(p.x,p.y-60,'-'+dmg,'#ff7a6a');rlHurtPost(dmg);
  B.combo=0;
  const ab=GB().ab||{};
  if(ab.thorns){const t=nearest(p,420);if(t){hitEnemy(t,dmg*.8,Math.atan2(t.y-p.y,t.x-p.x),30,false);fxT(t.x,t.y-t.r,'scratch_01','#ff6a5a',70,80,.3,1);fxT(p.x,p.y-26,'star_04','#ff8a7a',60,30,.2,.8,0)}}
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
function hurtProt(dmg){const t=B.prot;if(!t||t.inv>0||B.ended)return;dmg=Math.round(dmg*(brutal()?BRK.pt:.8));t.hp-=dmg;t.inv=.4;addNum(t.x,t.y-60,'-'+dmg,'#ffb08a');if(t.hp<=0){t.hp=0;B.reason=fillN(CAST[t.id].name)+' went down.';lose()}}
function hurtT(t,dmg){if(t===B.prot)hurtProt(dmg);else hurt(dmg)}
function asOn(){return (B&&B.witness&&!B.seen)?{}:(GB().as||{})}
function hitEnemy(e,dmg,a,kb,crit){
  if(e.hp<=0||e.spawnT>0)return;dmg*=rlMul(e)*asxMul(e)*kitMul();
  const ab=GB().ab||{};if(e&&e.boss&&GB().boss)dmg*=1+GB().boss/100;if(GB().dmg)dmg*=1+GB().dmg/100;dmg*=guHitMul(e);if(ab.execute&&e.hp<e.max*.2)dmg*=3;if(ab.frenzy&&B.fz)dmg*=1+.06*B.fz;{const as=asOn();if(as.last&&B.p.hp<B.p.max*.5)dmg*=1.35;if(as.tally){dmg*=1+.03*(e.tl||0);e.tl=Math.min(10,(e.tl||0)+1)}}if(crit===undefined)crit=Math.random()<.12+GB().crit/100;dmg=Math.max(1,Math.round(dmg*(crit?1.8+(GB().crd||0)/100:1)*rnd(.92,1.08)));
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
  if(ab.chain&&!B._arc&&Math.random()<.15){B._arc=1;try{let from=e;const hit=[e];for(let i=0;i<2;i++){let nx=null,bd=230;for(const o of B.live){if(o.hp<=0||hit.includes(o))continue;const d=dist(from,o);if(d<bd){bd=d;nx=o}}if(!nx)break;hit.push(nx);B.fx.push({k:'ring',x:nx.x,y:nx.y,r:6,R:34,l:.3,m:.3,col:'#bfe9ff'});fxBolt(from.x,from.y-from.r,nx.x,nx.y-nx.r,'#dff6ff',.22);fxT(nx.x,nx.y-nx.r,'spark_02','#bfe9ff',50,70,.2,.9);fxS('zap',nx.x,nx.y-nx.r,{l:.26,sc:.38,f0:3,a:.55,rot:rnd(0,6.28)});hitEnemy(nx,dmg*.5,Math.atan2(nx.y-from.y,nx.x-from.x),20,false);from=nx}}finally{B._arc=0}}
  if(e.hp<=0)kill(e);
}
/* ---- hit feel (D4 / PoE2 style): white flash on the enemy, a spark burst pointing the way the hit went,
   a tiny camera kick along the hit, short hit-stop on heavy hits and crits. Rate-limited so fast bolts don't stutter. ---- */
/* loot on the ground: a light beam per rarity, D4-style. Epic purple beam, Legendary/Unique orange-gold beam + bell,
   Mythical pink pillar, screen pulse and choir. "▲" when it beats what you wear. */
/* ---- the big moments (cinema.js): Mythical / Unmeasured drops and the boss finisher ---- */
const CX_SLOT={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',amulet:'Amulet'};
function cxDrop(x){if(!cxOn()||ASC.cx.off)return false;try{const L=ASC.loot;ASC.cx.drop({r:x.r,name:L.name(x),col:L.col(x),icon:ASC.gi&&ASC.gi.p2d?ASC.gi.p2d(x):null,line:(CX_SLOT[x.s]||'Gear')+(x.lv?' · level '+x.lv:'')});return true}catch(err){console.warn('cx',err);return false}}
function cxFinish(e){try{const k=camK(),sx=W/2+(e.x-B.cam.x)*k,sy=H/2+(e.y-(e.r||30)*.8-B.cam.y)*k;
  const s=document.createElement('canvas');s.width=cv.width;s.height=cv.height;s.getContext('2d').drawImage(cv,0,0);
  ASC.cx.finisher({snap:s,sx,sy,name:fillN(e.d&&e.d.name||'Boss'),title:e.d&&e.d.title?fillN(e.d.title):'',col:(e.d&&e.d.bul)||'#ff5a3a',id:e.type||(e.d&&e.d.name)})}catch(err){console.warn('cx',err)}}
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
  if(e.boss&&!B.cont&&!B.ended&&cxOn())cxFinish(e);
  if(e.aff&&e.aff.includes('volatile'))tele({k:'circle',x:e.x,y:e.y,r:80+e.r,max:.9,dmg:e.dmg*2.2,col:'#ffb14a'});
  if(e.aff&&e.aff.includes('splitter')&&!B.ended)for(let i=0;i<2;i++){const m=spawnPlain(e.type,e.tier,e.x+(i?30:-30),e.y+rnd(-10,10),.05);if(m){m.hp*=.8;m.max=m.hp;m.xp*=.4;m.gold*=.3;m.s*=.85;m.r*=.85}}
  if(e.aff&&e.aff.includes('spiteful')&&!B.ended){shoot(e.x,e.y-e.r,Math.atan2(B.p.y-20-e.y,B.p.x-e.x),115,e.dmg*1.3,'#c9a8ff',{r:12,home:2.4,l:5,ghost:1});puff(e.x,e.y-e.r,'#c9a8ff',14)}
  if(e.aff&&e.aff.includes('gilded')){puff(e.x,e.y-e.r,'#ffd86a',24);fxT(e.x,e.y-e.r,'star_06','#ffd86a',30,120,.5,.9)}
  e.hp=0;puff(e.x,e.y-e.r,e.boss?'#ffffff':'#d8f6ff',e.boss?24:4);gib(e);onKillFeel(e);au.sfx('enemyDie');
  B.kills++;hk('kill',e);rlOnKill(e);asxOnKill(e);guOnKill(e);kitKill(e);bkKill();if(B.witness&&!B.seen){const q=B.t-(B._lk||-9)<1;B._lk=B.t;suspAdd(q?6:3)}if(adOn()&&!e.boss&&e.born!=null)B.ad.tt.push(B.t-e.born);B.xp+=e.xp;const eg=Math.round(e.gold*dmv('goldM',1));B.gold+=eg;bty('kill');bty('coin',eg);if(e.elite)bty('elite');if(e.boss)bty('boss');
  if(dmv('volatile',0)&&!e.boss)tele({k:'circle',x:e.x,y:e.y,r:62+e.r,max:.85,dmg:e.dmg*1.1,col:'#ff9a3a'});
  if(ASC.loot)try{const ty=e.boss?(e.d.draw==='person'?'knight':e.d.draw):(!ASC.loot.TAB[e.type]&&EN[e.type]&&EN[e.type].draw)||e.type;
    P.pity=P.pity||{l:0,m:0};ASC.loot.ctx={pity:P.pity,tide:tideOn()};const dr=(ASC.loot.luckB=GB().luck+dmv('luck',0)+(B.q.depth?dmv('r',0)/2:0),ASC.loot.drops)(ty,e.boss?(B.q.tier||1):(e.tier||1),e.boss?'boss':(e.elite?'elite':'n'),e.boss?fillN(e.d.name||'Boss'):'');
    for(const x of dr){B.loot.push(x);if(x.box){const bx=ASC.loot.BOX[x.box]||{};B.lootFx.push({x:e.x,y:e.y-10,col:bx.col||'#ffffff',r:x.box==='reliq'?4:2,l:2.4,m:2.4,t:bx.name||'Cache',it:{box:x.box}});au.sfx('loot');continue}if(x.cm){const c=ASC.loot.CM[x.cm];B.lootFx.push({x:e.x+rnd(-14,14),y:e.y-6,col:c.col,r:1,l:1.8,m:1.8,t:c.n+(x.n>1?' ×'+x.n:'')});continue}if(!x.mat){if(x.r>=3)hk('loot',x);dropFx(e,x)}}}catch(err){console.warn('loot',err)}
  {const ab=GB().ab||{};
   if(ab.vamp&&B.p.hp>0){B.p.hp=Math.min(B.p.max,B.p.hp+B.p.max*.02);fxT(e.x,e.y-e.r,'twirl_01','#ff5a6a',50,20,.35,.6,0,-10);fxT(B.p.x,B.p.y-26,'magic_05','#ff8a9a',30,70,.4,.55,0)}
   if(ab.frenzy){B.fz=Math.min(10,(B.fz||0)+1);B.fzT=4;fxT(B.p.x,B.p.y-24,'muzzle_02','#ff6a3a',30+B.fz*4,50+B.fz*5,.3,.5,0)}
   if(asOn().quick){B.qk=Math.min(5,(B.qk||0)+1);B.qkT=3}
   if(ab.midas){fxT(e.x+rnd(-10,10),e.y-e.r*1.5,'star_06','#ffd86a',30,10,.35,.9,0,3);B.gold+=Math.round((e.gold||0)*.5);if(Math.random()<(e.boss?0:e.elite?.18:.02))B.loot.push({box:'plain'})}
   if(ab.nova&&(B._nova||0)<3&&Math.random()<.3){B._nova=(B._nova||0)+1;ring(e.x,e.y,'#ffd27a',120);puff(e.x,e.y-e.r,'#ffd27a',14);fxT(e.x,e.y-e.r,'scorch_01','#ffb04a',40,220,.45,.75);fxT(e.x,e.y-e.r,'star_09','#fff0c0',140,60,.22,1,0);fxT(e.x,e.y-e.r,'fire_01','#ff7a2a',60,180,.55,.6);fxS('boom',e.x,e.y-e.r,{l:.5,sc:1.15,f0:3,a:.75});fxS('sigG',e.x,e.y,{l:.5,sc:.9,sy:.55,f0:1,vr:2,a:.4});try{for(const o of B.live.slice())if(o!==e&&o.hp>0&&dist(e,o)<120)hitEnemy(o,atk()*1.2,Math.atan2(o.y-e.y,o.x-e.x),90,false)}finally{B._nova--}}}
  if(e.boss){B.slow=.25;B.shake=.8;B.bossDone=1;buzz([90,50,180]);au.sfx('explode');{const go=()=>{if(B&&!B.ended){if(ASC.cx&&ASC.cx.busy())return setTimeout(go,150);B.boss=null;$('boss').classList.add('hide');if(!B.cont)win()}};setTimeout(go,900)}}
}
function puff(x,y,col,n){for(let i=0;i<n&&B.fx.length<300;i++){const a=rnd(0,6.28),s=rnd(40,220);B.fx.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.3,.7),m:.7,col,s:rnd(2,4.5)})}}
function ring(x,y,col,r){B.fx.push({k:'ring',x,y,r:10,R:r,l:.4,m:.4,col})}
/* textured effect (Kenney particles): name, colour, start size, end size, life, alpha, rotation, spin, vertical stretch */
function fxT(x,y,n,col,s0,s1,l,a,rot,vr,sy){if(B.fx.length>=300)return null;const o={k:'tx',x,y,n,col,s0,s1,l,m:l,a:a==null?1:a,rot:rot==null?rnd(0,6.28):rot,vr:vr||0,sy:sy||1};B.fx.push(o);return o}
function fxS(k,x,y,o){const v=ASC.VFX&&ASC.VFX[k];if(!v||!B||B.fx.length>=300)return null;o=o||{};const l=o.l||.4,dl=o.dl||0;const f={k:'sa',s:k,x,y,l:l+dl,m:l,dl,sc:o.sc||1,sy:o.sy||1,rot:o.rot||0,vr:o.vr||0,a:o.a==null?1:o.a,flip:!!o.flip,gs:o.gs||0,f0:o.f0||0,f1:o.f1==null?v.n-1:o.f1,fi:o.fi||0,fo:o.fo==null?.3:o.fo,vx:o.vx||0,vy:o.vy||0,on:o.on};B.fx.push(f);return f}
/* Recipes: named stacks of sheet animations, Kenney textures, sparks, shake and hit-stop, each with its own delay, size and spin. */
const RCP={
 slashHit(x,y,o){const r=o.rot==null?rnd(0,6.28):o.rot,k=o.big?1.15:.8,lite=o.n>2;fxS('xcut',x,y,{l:.24,sc:.55*k,rot:r,gs:.2,fo:.5,a:lite?.3:.5});if(!lite){fxS('zap',x,y,{l:.24,sc:.3*k,rot:rnd(0,6.28),f0:3,dl:.03,a:.4});fxT(x,y,'slash_01','#9fdcff',40*k,110*k,.16,.45,r,0,.3)}},
 boltHit(x,y,o){const k=o.k||1;fxS('zap',x,y,{l:.26,sc:.34*k,rot:rnd(0,6.28),f0:3,a:.6});fxT(x,y,'star_06','#cfefff',14*k,44*k,.12,.6)},
 bladeNova(x,y,o){fxS('shock',x,y+6,{l:.55,sc:1.7,sy:.6,f0:4,a:.6});fxS('sig',x,y+8,{l:.8,sc:1.55,sy:.55,f0:1,vr:1.3,fo:.5,a:.6,fi:.15});fxS('crack',x,y+12,{l:.65,sc:1.4,sy:.6,dl:.03,fo:.6,a:.85});fxS('zap',x,y-22,{l:.36,sc:.95,f0:4,dl:.05,a:.3});fxT(x,y-10,'star_09','#bfeaff',60,200,.2,.3);B.shake=Math.max(B.shake,.5);B.hitstop=Math.max(B.hitstop,.07)},
 waveHit(x,y,o){fxS('zap',x,y,{l:.24,sc:.4,rot:rnd(0,6.28),f0:3,a:.5});fxS('cring',x,y,{l:.28,sc:.45,f0:1,a:.5})},
 bladeCall(x,y,o){fxS('chg',x,y,{l:.36,sc:.9,a:.9});fxS('cring',x,y,{l:.36,sc:.7,f0:0,f1:3,vr:2})},
};
function fxR(n,x,y,o){const f=RCP[n];if(f&&B)try{f(x,y,o||{})}catch(e){}}
ASC.fxR=fxR;ASC.fxS=fxS;ASC.RCP=RCP;
function fxBolt(x1,y1,x2,y2,col,l){const d=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)-1.5708;fxT((x1+x2)/2,(y1+y2)/2,Math.random()<.5?'spark_05':'spark_06',col||'#e8fbff',90,90,l||.2,1,a,0,d/90*1.15)}
function addNum(x,y,t,col,big){if(typeof t==='number'&&!big){for(let i=B.num.length-1;i>=Math.max(0,B.num.length-14);i--){const q=B.num[i];if(q.n!=null&&!q.big&&q.col===col&&q.l>.45&&Math.abs(q.x-x)<38&&Math.abs(q.y-y)<38){q.n+=t;q.t=String(Math.round(q.n));q.l=Math.max(q.l,.7);return}}}
  if(B.num.length>50)B.num.shift();B.num.push({x,y,t:String(typeof t==='number'?Math.round(t):t),n:typeof t==='number'&&!big?t:null,col,l:.8,big})}
function tele(o){B.tele.push(Object.assign({t:0},o))}
function shoot(x,y,a,spd,dmg,col,o){if(B.eb.length>260)return;if(brutal())spd*=1+.08*brF();B.eb.push(Object.assign({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,r:7,dmg,col:col||'#ff5a7a',l:4},o||{}))}
function nearest(from,maxD,exclude){let best=null,bd=maxD||1e9;for(const e of B.live){if(e.hp<=0||e===exclude)continue;const d=dist(from,e);if(d<bd){bd=d;best=e}}return best}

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
function pause(on){if(!B||B.ended)return;B.paused=on;show('pause',on);atkHeld=false;joy.id=null;au.sfx('ui')}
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
  e.alpha=.7+.25*Math.sin(e.ph*1.5);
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
const BRK={cap:.45,ld:.56,lh:.8,lm:.88,pt:1.1,gp:.12,t0:30,t1:44,dm:[[1,2.3,1.4],[21,2.4,1.4],[26,1.55,1.12],[34,1.65,1.12],[44,1.95,1.15],[100,1.95,1.15]]};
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
  if(tgt&&bd<62&&h.cd<=0){h.cd=.75;h.swT=.28;h.face=tgt.x>=h.x?1:-1;h.fa=angTo(h,tgt);hitEnemy(tgt,atk()*1.05,angTo(h,tgt),150,false);ring(tgt.x,tgt.y-tgt.r,'#e8d8b0',36)}
}
function protAI(t,dt){
  t.inv=Math.max(0,t.inv-dt);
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
  const spd=235*(1+(GB().mvs||0)/100)*(p.slowT>0?.55:1)*(busy?.35:1);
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
    let sf=1;if(e.slw>0){e.slw-=dt;sf=e.boss?.75:.45}if(e.rlT>0){e.rlT-=dt;sf*=1.35}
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
    if(b.l>0&&pr&&Math.hypot(b.x-pr.x,b.y-(pr.y-20))<b.r+14){hurtProt(b.dmg);b.l=0}}
  B.eb=B.eb.filter(b=>b.l>0);
  // telegraphs
  for(const t of B.tele){t.t+=dt;if(t.t>=t.max&&!t.fired){t.fired=1;
    if(t.pool)hazAdd(Object.assign({x:t.x,y:t.y},t.pool));
    if(t.dmg){const inT=o=>t.k==='circle'?Math.hypot(o.x-t.x,o.y-t.y)<t.r+8:segDist(o.x,o.y-10,t.x,t.y,t.x+Math.cos(t.a)*t.len,t.y+Math.sin(t.a)*t.len)<t.w/2+8;
      if(inT(p)){hurt(t.dmg);if(t.chill)p.slowT=Math.max(p.slowT,1.8)}if(pr&&inT(pr))hurtProt(t.dmg);if(t.chill){puff(t.x,t.y,'#dff8ff',8);fxT(t.x,t.y-6,'star_06','#cff4ff',20,80,.35,.8)}if(t.boom){fxS('boom',t.x,t.y-10,{l:.45,sc:.7,f0:3,a:.7});B.shake=Math.max(B.shake,.15)}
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
  // mission logic
  if(B.cont){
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
  for(const f of B.fx){f.l-=dt;if(f.k==='c'){f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;if(f.y>f.fy){f.y=f.fy;f.vy*=-.35;f.vx*=.6;f.vr*=.5}}else if(f.k==='w'){f.y-=dt*70}else if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-dt*3;f.vy*=1-dt*3}else if(f.k==='ring'){f.r+=(f.R-f.r)*Math.min(1,dt*12)}}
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
  if(B.cont){if(B.mission==='escape')obj=B.open?'Get to the exit':'Hold out '+fmtT(Math.max(0,B.timer));else obj=(MISSION_TXT[B.mission]||'')+' '+fmtT(Math.max(0,B.timer))+(B.mission==='hold'&&!B.holding?' · get back in':'')}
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
  const gb=GB(),rm=1+(q.depth?dmv('r',0)/100:0),xp=Math.round((B.xp)*(won?1:.5)*(1+gb.xp/100)*rm),gold=Math.round(B.gold*(won?1:.5)*(1+gb.gold/100)*rm);
  const got=keepLoot(B.loot);
  const before=P.lv;P.gold+=gold+got.sold;const ups=gainXP(xp);const adx=adUpdate(won,lostOk);save();
  $('rH').textContent=won?'Done':(B.reason?'Caught':'Down');$('rH').style.color=won?'#eee6d6':'var(--red)';
  $('rSub').textContent=won?fillN(q.name||''):(lostOk?'That one was always going to hurt.':(B.reason||'Half the pay kept.'));
  $('rRows').innerHTML=[['Taken down',B.kills],['Longest chain',B.maxCombo+' hits'],['Time',fmtT(B.t)],['XP','+'+xp],['Coin','+'+gold]].concat(adx?[[ADX.thr,'×'+(adx.r*Math.max(1,P.adp.pw||1)).toFixed(2)+(adx.d>0?' ▲':adx.d<0?' ▼':'')]]:[]).map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('');
  $('rLv').innerHTML=(adx&&adx.kind?`<div class="note" style="text-align:left"><b>${adx.kind==='fast'?ADX.up:ADX.down}.</b> ${adx.kind==='fast'?ADX.upD:ADX.downD}${adx.line?`<br><i>${esc(adx.line)}</i>`:''}</div>`:'')+(ups.length?`<div class="lvup">Level ${before} → ${P.lv} · +${ups.length} point${ups.length>1?'s':''} for the notebook</div>`:'')+xh+lootHtml(got);
  if(ups.length)setTimeout(()=>au.sfx('levelup'),400);
  const retry=!won&&!lostOk&&B.opt&&B.opt.retry;
  $('rOk').textContent=won||lostOk?'Continue':'Back to Lantern Row';show('rRetry',!!retry);
  show('res',true);
  const cb=B.onEnd,w=won,S=B.S;
  let used=0;const end=()=>{show('res',false);try{S&&S.destroy()}catch(e){}B=null};
  $('rOk').onclick=()=>{if(used++)return;au.sfx('ui');end();if(won||lostOk)cb&&cb(w,lostOk);else toHub('Patched up. The story picks up from this fight.')};
  $('rRetry').onclick=()=>{if(used++)return;au.sfx('select');end();retry()};
}

/* --- battle drawing --- */
/* ================= FEEL: lighting, impact, gibs, orbs, kill streaks ================= */
const DARK={sewer:.86,mine:.85,rift:.8,void:.82,hall:.72,tower:.7,arena:.62,docks:.7,swamp:.72,forest:.62,city:.66,court:.6,basin:.84,seam:.86,pit:.72,wall:.66,market:.58};
  Object.assign(DARK,{ironship:.68,calder:.5,ironrow:.78,weighhouse:.6,scaletower:.66,shaft:.84,deep:.72,siegewall:.7,blackship:.8,hollow:.62,epilogue:.55});
let LC=null,LG=null;
function glowDot(c,x,y,r,a){const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.45,`rgba(0,0,0,${a*.8})`);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
function lightPass(k,sx,sy){
  const D=3,w=Math.max(1,Math.ceil(W/D)),h=Math.max(1,Math.ceil(H/D));
  if(!LC||LC.width!==w||LC.height!==h){if(LC){LC.width=LC.height=0}LC=document.createElement('canvas');LC.width=w;LC.height=h;LG=LC.getContext('2d')}
  const dark=Math.min(.93,(DARK[B.q.area]!=null?DARK[B.q.area]:.68)+(B.boss?.05:0)+dmv('dark',0));
  const toS=(x,y)=>[((x-B.cam.x)*k+W/2+sx)/D,((y-B.cam.y)*k+H/2+sy)/D],kk=k/D;
  const L=[];// [x,y,r,strength,color]
  const fl=1+.05*Math.sin(T*11)+.04*Math.sin(T*23.7);
  L.push([B.p.x,B.p.y-30,260*fl,1,'#ffe2b0']);
  try{B.S.lights&&B.S.lights((x,y)=>L.push([x,y,70,.85,'#9ff3ff']))}catch(err){}
  for(const b of B.eb)if(L.length<150)L.push([b.x,b.y,46,.7,b.col]);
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
const STREAK=[[50,'Annihilation'],[30,'Carnage'],[15,'Massacre'],[6,'Slaughter']];
const streakName=n=>{for(const s of STREAK)if(n>=s[0])return s[1];return ''};
function streakEnd(){const n=B.st||0;if(n>=6){const xp=Math.round(n*n*.35*tierMul(B.q.tier).xp);B.xp+=xp;addNum(B.p.x,B.p.y-96,streakName(n)+' ×'+n+'  +'+xp+' XP','#ffd27a',1);au.sfx('streak')}B.st=0}
function updateFeel(dt){
  if(B.st>0&&B.t-B.stT>1.8)streakEnd();
  if(B.orbs&&B.orbs.length){const p=B.p;for(const o of B.orbs){o.t+=dt;o.l-=dt;const d=Math.hypot(p.x-o.x,p.y-o.y);
    if(d<140){const s=Math.min(1,dt*7);o.x+=(p.x-o.x)*s;o.y+=(p.y-15-o.y)*s}
    if(d<34&&p.hp>0){o.l=0;const h=Math.round(p.max*.15);p.hp=Math.min(p.max,p.hp+h);addNum(p.x,p.y-70,'+'+h,'#7dff8a');au.sfx('orb');B.fx.push({k:'ring',x:p.x,y:p.y-30,r:10,R:60,l:.3,m:.3,col:'#ff6a7a'})}}
    B.orbs=B.orbs.filter(o=>o.l>0)}
}
function drawFeelWorld(){
  for(const o of (B.orbs||[])){const y=o.y-18+Math.sin(o.t*4)*4,a=Math.min(1,o.l);g.globalAlpha=a;
    const gr=g.createRadialGradient(o.x,y,0,o.x,y,24);gr.addColorStop(0,'rgba(255,120,130,.9)');gr.addColorStop(.4,'rgba(220,30,50,.55)');gr.addColorStop(1,'rgba(160,0,20,0)');g.fillStyle=gr;g.beginPath();g.arc(o.x,y,24,0,6.283);g.fill();
    g.fillStyle='#ff3a4e';g.beginPath();g.arc(o.x,y,8,0,6.283);g.fill();g.fillStyle='rgba(255,230,230,.9)';g.beginPath();g.arc(o.x-2.5,y-2.5,2.6,0,6.283);g.fill()}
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
  tryDraw(()=>art.ground(g,B.q.area,0,0,AW,AH,T));
  g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=24;g.strokeRect(-12,-12,AW+24,AH+24);
  g.strokeStyle='rgba(220,200,160,.18)';g.lineWidth=2;g.strokeRect(0,0,AW,AH);
  const vx0=B.cam.x-W/2/k-80,vx1=B.cam.x+W/2/k+80,vy0=B.cam.y-H/2/k-80,vy1=B.cam.y+H/2/k+120;
  const inView=o=>o.x>vx0&&o.x<vx1&&o.y>vy0&&o.y<vy1;
  for(const d of B.decor)if(inView(d))tryDraw(()=>art.decor(g,d.t,d.x,d.y,d.s,T));
  // mission markers
  if(B.zone){const z=B.zone;g.fillStyle=B.holding?'rgba(143,233,255,.08)':'rgba(224,180,90,.08)';g.beginPath();g.arc(z.x,z.y,z.r,0,6.283);g.fill();g.setLineDash([14,10]);g.lineDashOffset=-T*30;g.strokeStyle=B.holding?'rgba(143,233,255,.6)':'rgba(224,180,90,.75)';g.lineWidth=3;g.stroke();g.setLineDash([])}
  if(B.exit){const z=B.exit;g.fillStyle=B.open?'rgba(160,240,170,.16)':'rgba(120,120,120,.12)';g.beginPath();g.arc(z.x,z.y,z.r,0,6.283);g.fill();g.strokeStyle=B.open?'rgba(160,240,170,.8)':'rgba(180,180,180,.4)';g.lineWidth=3;g.stroke();
    g.fillStyle=B.open?'#c8f8c8':'#aaa';g.font='600 22px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText(B.open?'EXIT':'LOCKED',z.x,z.y+8)}
  tryDraw(()=>hazDraw(g));
  // telegraphs
  for(const t of B.tele){const f=Math.min(1,t.t/t.max);g.save();
    if(t.k==='circle'){g.fillStyle=hexA(t.col||'#ff5a3a',.12+.22*f);g.beginPath();g.arc(t.x,t.y,t.r,0,6.283);g.fill();g.strokeStyle=hexA(t.col||'#ff5a3a',.8);g.lineWidth=2;g.stroke();g.fillStyle=hexA(t.col||'#ff5a3a',.35);g.beginPath();g.arc(t.x,t.y,t.r*f,0,6.283);g.fill()}
    else{g.translate(t.x,t.y);g.rotate(t.a);g.fillStyle=hexA(t.col||'#ff5a3a',t.beam?.1+.25*f:.18);g.fillRect(0,-t.w/2,t.len,t.w);if(t.beam){g.fillStyle=hexA(t.col,.4);g.fillRect(0,-t.w/2*f,t.len,t.w*f)}}
    g.restore()}
  try{B.S.drawUnder(g)}catch(e){if(warned++<5)console.warn(e)}
  tryDraw(rlDrawUnder);tryDraw(asxDrawUnder);
  // entities sorted by y
  const ents=B.en.filter(e=>(e.hp>0||(e.boss&&B.ended))&&inView(e));ents.push(B.p);if(B.helper)ents.push(B.helper);if(B.prot)ents.push(B.prot);ents.sort((a,b)=>a.y-b.y);
  for(const e of ents){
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
    if(e.shOn>0){g.save();g.globalAlpha=.55+.25*Math.sin(T*12);g.strokeStyle='#9fe6ff';g.lineWidth=3;g.beginPath();if(ss)g.ellipse(e.x,e.y-25*SPK*e.s,24*SPK*e.s,33*SPK*e.s,0,0,6.283);else g.ellipse(e.x,e.y-e.r,e.r*1.7,e.r*1.9,0,0,6.283);g.stroke();g.restore()}
  }
  try{B.S.drawWorld(g)}catch(e){if(warned++<5)console.warn(e)}
  tryDraw(rlDrawTop);tryDraw(asxDrawTop);tryDraw(kitDraw);
  // enemy bullets
  for(const b of B.eb){if(b.arrow){g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx));g.fillStyle=b.col;g.fillRect(-10,-1.5,16,3);g.beginPath();g.moveTo(9,-4);g.lineTo(14,0);g.lineTo(9,4);g.fill();g.restore();continue}
    g.fillStyle=hexA(b.col,.3);g.beginPath();g.arc(b.x,b.y,b.r*1.8,0,6.283);g.fill();g.fillStyle=b.col;g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,b.r*.45,0,6.283);g.fill()}
  // fx
  for(const f of B.fx){const a=Math.max(0,f.l/f.m);
    if(f.k==='p'){g.globalAlpha=a;g.fillStyle=f.col;g.fillRect(f.x-f.s/2,f.y-f.s/2,f.s,f.s);const gt=ASC.fxTex&&ASC.fxTex('circle_05',f.col);if(gt){const gs=f.s*4;g.globalCompositeOperation='lighter';g.globalAlpha=a*.45;g.drawImage(gt,f.x-gs/2,f.y-gs/2,gs,gs);g.globalCompositeOperation='source-over'}}
    else if(f.k==='c'){g.globalAlpha=Math.min(1,a*2);g.save();g.translate(f.x,f.y);g.rotate(f.r);g.fillStyle=f.col;g.fillRect(-f.s/2,-f.s/2,f.s,f.s*.7);g.restore()}
    else if(f.k==='w'){g.globalAlpha=a*.7;const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,f.s);gr.addColorStop(0,f.col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,f.s,0,6.283);g.fill()}
    else if(f.k==='ring'){const rt=ASC.fxTex&&ASC.fxTex('circle_02',f.col);if(rt){const rs=f.r/.36;g.globalCompositeOperation='lighter';g.globalAlpha=a*.85;g.drawImage(rt,f.x-rs/2,f.y-rs/2,rs,rs);if(f.l>f.m*.7){const st=ASC.fxTex('star_08',f.col);if(st){const ss=f.R*.9*(f.l/f.m);g.globalAlpha=a;g.drawImage(st,f.x-ss/2,f.y-ss/2,ss,ss)}}g.globalCompositeOperation='source-over'}else{g.globalAlpha=a;g.strokeStyle=f.col;g.lineWidth=4*a+1;g.beginPath();g.arc(f.x,f.y,f.r,0,6.283);g.stroke()}}
    else if(f.k==='tx'){const t=ASC.fxTex&&ASC.fxTex(f.n,f.col);if(t){const k=1-f.l/f.m,e=1-Math.pow(1-k,3),sz=f.s0+(f.s1-f.s0)*e,al=f.a*(k<.12?k/.12:1-(k-.12)/.88);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,al);g.translate(f.x,f.y);g.rotate(f.rot+f.vr*(f.m-f.l));g.drawImage(t,-sz/2,-sz*f.sy/2,sz,sz*f.sy);g.restore()}}
    else if(f.k==='sa'){const t=f.m+f.dl-f.l-f.dl;if(t>=0){const q=Math.min(1,t/f.m),n=f.f1-f.f0+1,fr=f.f0+Math.min(n-1,Math.floor(q*n)),x=f.on?f.on.x+f.x:f.x+f.vx*t,y=f.on?f.on.y+f.y:f.y+f.vy*t,sc=f.sc*(1+f.gs*q),al=f.a*(f.fi&&q<f.fi?q/f.fi:1)*(q>1-f.fo?(1-q)/f.fo:1);if(f.sy!==1){g.save();g.translate(x,y);g.scale(1,f.sy);vfxDraw(f.s,0,fr,0,0,f.rot+f.vr*t,sc,al,f.flip);g.restore()}else vfxDraw(f.s,0,fr,x,y,f.rot+f.vr*t,sc,al,f.flip)}}
    else if(f.k==='arc'){g.globalAlpha=a;g.strokeStyle=f.col;g.lineWidth=5;g.beginPath();g.arc(f.x,f.y,f.r,f.a-1,f.a+1);g.stroke()}
    else if(f.k==='beam'){g.save();g.globalAlpha=a;g.translate(f.x,f.y);g.rotate(f.a);g.fillStyle=f.col;g.fillRect(0,-f.w/2,f.len,f.w);g.fillStyle='#fff';g.fillRect(0,-f.w/6,f.len,f.w/3);g.restore()}}
  g.globalAlpha=1;
  drawFeelWorld();tryDraw(guDraw);
  if(!SET.smooth)tryDraw(()=>atmosDraw(k,0));
  if(SET.light!==false&&!lowFx())tryDraw(()=>lightPass(k,sx,sy));
  if(!SET.smooth)tryDraw(()=>atmosDraw(k,1));
  // numbers
  g.textAlign='center';
  for(const f of B.lootFx){const k=f.l/f.m,a=Math.min(1,f.l*1.5),h=60+f.r*40;
    if(f.beam){const age=B.t-(f.t0||0),grow=Math.min(1,age*5),bh=(f.r>=6?760:f.r>=5?520:f.r>=4?360:220)*grow,bw=f.r>=6?22:f.r>=5?16:f.r>=4?11:7,pul=.75+.25*Math.sin(T*6);
      g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.7*pul;const bg=g.createLinearGradient(0,f.y-bh,0,f.y);bg.addColorStop(0,hexA(f.col,0));bg.addColorStop(.7,hexA(f.col,.55));bg.addColorStop(1,hexA('#ffffff',.9));g.fillStyle=bg;g.fillRect(f.x-bw,f.y-bh,bw*2,bh);g.fillRect(f.x-bw*.3,f.y-bh,bw*.6,bh);
      g.globalAlpha=a*.6;g.fillStyle=hexA(f.col,.5);g.beginPath();g.ellipse(f.x,f.y,bw*3+Math.sin(T*5)*3,bw*1.2,0,0,6.283);g.fill();g.restore()}
    if(f.r>=6){g.save();g.globalCompositeOperation='lighter';const age=B.t-(f.t0||0);for(let i=0;i<10;i++){const an=i/10*6.283+T*.6,len=60+28*Math.sin(T*3+i*1.7);g.globalAlpha=a*.55;g.strokeStyle=umHue(i*36);g.lineWidth=3;g.beginPath();g.moveTo(f.x+Math.cos(an)*14,f.y-24+Math.sin(an)*14*.6);g.lineTo(f.x+Math.cos(an)*len,f.y-24+Math.sin(an)*len*.6);g.stroke()}
      const bw2=10+4*Math.sin(T*5),gr2=g.createLinearGradient(f.x-bw2,0,f.x+bw2,0);gr2.addColorStop(0,'rgba(0,0,0,0)');gr2.addColorStop(.25,umHue(0));gr2.addColorStop(.5,'#fff');gr2.addColorStop(.75,umHue(170));gr2.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a*.7;g.fillStyle=gr2;g.fillRect(f.x-bw2,f.y-760*Math.min(1,age*5),bw2*2,760*Math.min(1,age*5));g.restore()}
    g.globalAlpha=a*.55;const gr=g.createLinearGradient(0,f.y-h,0,f.y);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,f.col);g.fillStyle=gr;g.fillRect(f.x-3-f.r,f.y-h,6+f.r*2,h);
    g.globalAlpha=a;g.fillStyle=f.col;g.beginPath();g.arc(f.x,f.y,4+f.r,0,6.283);g.fill();
    g.font=`600 ${13+f.r*1.5}px "Barlow Condensed",sans-serif`;if(f.r>=6)g.fillStyle=umHue();g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const ty=f.y-h-8+(1-k)*-14;g.strokeText(f.t,f.x,ty);g.fillText(f.t,f.x,ty);
    const ip=f.it&&ASC.gi&&ASC.gi.p2d(f.it);if(ip){const sz=20+f.r*3,sc=sz/512,iy=ty-13-f.r*1.5-sz,bob=Math.sin(T*3+f.x)*1.5;g.save();g.translate(f.x-sz/2,iy+bob);g.scale(sc,sc);g.lineJoin='round';g.lineWidth=46;g.strokeStyle='rgba(0,0,0,.85)';g.stroke(ip);g.fillStyle=f.col;g.fill(ip);g.restore()}}
  g.globalAlpha=1;
  for(const n of B.num){g.globalAlpha=Math.min(1,n.l*2);const pop=1+Math.max(0,n.l-.62)*(n.big?5:2.5);g.font=`700 ${Math.round((n.big?28:19)*pop)}px "Barlow Condensed",Impact,sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(n.t,n.x,n.y);g.fillStyle=n.col;g.fillText(n.t,n.x,n.y)}
  g.globalAlpha=1;
  g.restore();
  try{B.S.drawScreen(g,W,H)}catch(e){if(warned++<5)console.warn(e)}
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
/* ---- character sprites (Universal LPC art, baked per character in sprites.js) ----
   Sheet rows face up, left, down, right. Feet sit at y=62 of each 64px cell (94 in the 128px sword cells). */
const SPR=ASC.SPR||{},SPK=1.4;
function sprGet(id){const s=SPR[id];if(!s)return null;if(!s.img){s.img=new Image();s.img.decoding='async';s.img.src=s.d}return s.img.complete&&s.img.naturalWidth?s:null}
for(const k in SPR)sprGet(k);
const sprTmp=document.createElement('canvas');sprTmp.width=sprTmp.height=128;const sprTx=sprTmp.getContext('2d');
function dir4(vx,vy){return Math.abs(vx)>=Math.abs(vy)*.9?(vx<0?1:3):(vy<0?0:2)}
function drawSpr(s,x,y,k,an,fr,dir,o){
  const tb=s.t[an]||s.t.walk,cw=tb[2],n=tb[1],ch=tb[3]||cw,ay=tb[4]!=null?tb[4]:(cw===128?94:62);fr=Math.max(0,Math.min(n-1,fr|0));
  const rot=s.t.rot,sx=fr*cw,sy=tb[0]+(an==='hurt'||rot?0:dir)*ch,ax=cw/2,dw=cw*k,dh=ch*k;
  g.save();g.imageSmoothingEnabled=false;if(o&&o.alpha!=null&&o.alpha<1)g.globalAlpha*=Math.max(0,o.alpha);
  let dx=x-ax*k,dy=y-ay*k;if(rot){g.translate(x,y);g.rotate((o&&o.ang||0)+Math.PI/2);dx=-ax*k;dy=-ay*k}
  if(o&&o.tint){sprTx.globalCompositeOperation='source-over';sprTx.globalAlpha=1;sprTx.clearRect(0,0,128,128);sprTx.drawImage(s.img,sx,sy,cw,ch,0,0,cw,ch);
    sprTx.globalCompositeOperation='source-atop';sprTx.globalAlpha=o.tintA||.6;sprTx.fillStyle=o.tint;sprTx.fillRect(0,0,cw,ch);sprTx.globalCompositeOperation='source-over';sprTx.globalAlpha=1;
    g.drawImage(sprTmp,0,0,cw,ch,dx,dy,dw,dh)}
  else g.drawImage(s.img,sx,sy,cw,ch,dx,dy,dw,dh);
  g.restore()}
/* a small picture of a beast from its new body (journal cards). Waits for the sheet to load. */
function bodyIcon(c,type,cx,feetY,maxH,n){n=n||0;const ids=[];if(ASC.ENB&&ASC.ENB[type])ids.push([type,2]);if(ASC.CASTB&&ASC.CASTB['en_'+type])ids.push(['en_'+type,0]);
  for(const r of ids){const o=cbGet(r[0],r[1]);if(!o){if(n<40)setTimeout(()=>bodyIcon(c,type,cx,feetY,maxH,n+1),250);return}
    const f=o.D.fr.stance[0][3];const k=Math.min(1.5,maxH/f[3]);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(o.im,f[0],f[1],f[2],f[3],cx+f[4]*k,feetY+f[5]*k,f[2]*k,f[3]*k);return}
  const s=SPR['e_'+type];if(!s)return;if(!sprGet('e_'+type)){if(n<40)setTimeout(()=>bodyIcon(c,type,cx,feetY,maxH,n+1),250);return}
  const tb=s.t.walk,cw=tb[2],ch=tb[3]||cw,ay=tb[4]!=null?tb[4]:(cw===128?94:62),dir=s.t.rot?0:2,k=Math.min(2,maxH/(ch*.8));
  c.save();c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(s.img,0,tb[0]+dir*ch,cw,ch,cx-cw/2*k,feetY-ay*k,cw*k,ch*k);c.restore()}
/* walk cycle: frame 0 is standing, 1-8 are steps */
const walkFr=w=>w>0?1+(Math.floor(w*.75)%8):0;
/* human enemies drawn with the people renderer so they match the cast */
const ENLOOK={knight:{hair:'#3a3430',hairStyle:'short',skin:'#d8b090',top:'#5a6270',top2:'#b89850',pants:'#2a2a34',eye:'#5a4a3a',beard:true,weapon:'sword',weaponCol:'#d8e0e8',cape:'#6a2a2a'},
  archer:{hair:'#2a2a20',hairStyle:'hood',skin:'#c89870',top:'#3a4a30',top2:'#8a6a40',pants:'#2a2a22',eye:'#6a5a3a',weapon:'bow',weaponCol:'#a87a48'},
  mage:{hair:'#1a1420',hairStyle:'hood',skin:'#c8a8a0',top:'#4a2a5a',top2:'#c0a0e0',pants:'#1e1626',eye:'#c080ff',glowEyes:true,weapon:'staff',weaponCol:'#c890ff'}};
function sprEnemyId(e){if(e.boss&&e.d.draw==='person')return SPR[e.d.cast]?e.d.cast:null;const t=e.d.draw||e.type;return SPR['e_'+t]?'e_'+t:null}
function drawEnemySpr(e,s){
  if(e._st!==e.st){e._st=e.st;e._sT=T}const age=T-(e._sT||0),mon=s.t.mon,k=(mon?s.t.k:SPK)*e.s,mv=Math.hypot(e.vx,e.vy);
  let dir=mv>30&&e.st!=='attack'&&e.st!=='wind'?dir4(e.vx,e.vy):dir4(B.p.x-e.x,B.p.y-e.y),an='walk',fr=0;
  if(e.st==='attack'){an='atk';fr=Math.floor(age*16)}
  else if(e.st==='wind'){an=s.t.atk===s.t.cast?'cast':'atk';fr=an==='cast'?Math.min(3,Math.floor(age*10)):Math.min(1,Math.floor(age*6))}
  else if(e.st==='cast'||e.st==='fade'){an='cast';fr=Math.min(6,Math.floor(age*10))}
  else if(mon){if(an==='cast')an='atk';e._wk=(e._wk||e.ph||0)+Math.min(.1,T-(e._lt||T))*(mv>20?7+mv*.02:6);fr=Math.floor(e._wk)%s.t.walk[1]}
  else if(mv>20&&!(e.stun>0)){e._wk=(e._wk||0)+mv*.0032;fr=walkFr(e._wk)}
  if(e.elite||e.enr){const c=e.enr?(e.d.bul||'#ff3a5a'):'#ffcf4a';g.save();g.globalAlpha=.35+.15*Math.sin(T*5+e.ph);g.fillStyle=c;g.beginPath();g.ellipse(e.x,e.y,e.r*1.35,e.r*.5,0,0,6.283);g.fill();g.restore()}
  if(mon&&an==='cast')an='atk';e._lt=T;
  if(s.t.rot){if(mv>15)e._ang=Math.atan2(e.vy,e.vx);else if(e._ang==null||e.st==='wind'||e.st==='attack'||e.st==='cast')e._ang=Math.atan2(B.p.y-e.y,B.p.x-e.x)}
  drawSpr(s,e.x,e.y-(s.t.lift||0)*e.s,k*(1+(e.hk>0?e.hk*1.4:0)),an,fr,dir,{ang:e._ang,alpha:(e.alpha==null?1:e.alpha)*(e.type==='wraith'||e.d.draw==='wraith'?.85:1),tint:e.flash>0?(e.flash>.07?'#ffffff':'#e8fbff'):e.elite?'#ffd75a':(e.boss&&e.d.draw!=='person'&&e.d.col)||null,tintA:e.flash>0?(e.flash>.07?.85:.45):e.elite?.14:.24})}
/* ALLY BODIES: the same Flare bodies as Ren, grey layers tinted from each character's look. Five directions; the other three are mirrored. */
const FLB_M={0:[0,0],1:[1,0],2:[2,0],3:[1,1],4:[0,1],5:[4,1],6:[3,0],7:[4,0]};
const flbImg={},flbBody={};
function flbSex(sx){const F=ASC.FLB&&ASC.FLB[sx];if(!F)return null;let o=flbImg[sx];
  if(!o){o=flbImg[sx]={n:0,L:{}};for(const k in F.L){const im=new Image();im.onload=()=>o.n++;im.src=F.L[k];o.L[k]=im}}
  return o.n>=Object.keys(F.L).length?o:null}
function flbHex(c,m){c=String(c||'#888');if(c[0]!=='#')return '#888';if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];
  const v=[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(c.substr(i,2),16)*m))));return 'rgb('+v.join(',')+')'}
function flbBuild(id){if(flbBody[id]!==undefined){if(flbBody[id])flbBody[id].lu=performance.now();return flbBody[id]}const L=lookOf(id)||{};const sx=L.female?'female':'male',S=flbSex(sx);if(!S)return null;
  const any=S.L.boots,W=any.naturalWidth,H=any.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const t=document.createElement('canvas');t.width=W;t.height=H;const y=t.getContext('2d');
  const bald=L.hairStyle==='bald'&&S.L.baldSkin,skin=L.skin||'#e0b48e',pants=L.pants||'#2a2a30';
  const lay=[['boots',L.boots||'#3a2c22',1.15],['pants',pants,1.25],L.female?['skirt',pants,1.25]:null,['hands',skin,1.05],['shirt',L.top2||'#a0a0a0',1.12],['vest',L.top||'#4a4a52',1.25],
    [bald?'baldSkin':'headSkin',skin,1.08],[bald?'baldHair':'headHair',L.hairStyle==='hood'?(L.top||L.hair):(L.hair||'#3a2a20'),1.3]];
  for(const r of lay){if(!r||!S.L[r[0]])continue;y.globalCompositeOperation='source-over';y.clearRect(0,0,W,H);y.drawImage(S.L[r[0]],0,0);
    y.globalCompositeOperation='multiply';y.fillStyle=flbHex(r[1],r[2]);y.fillRect(0,0,W,H);y.globalCompositeOperation='destination-in';y.drawImage(S.L[r[0]],0,0);x.drawImage(t,0,0)}
  const red=document.createElement('canvas');red.width=W;red.height=H;const rx=red.getContext('2d');rx.drawImage(c,0,0);rx.globalCompositeOperation='source-atop';rx.fillStyle='#ff5a4a';rx.fillRect(0,0,W,H);
  return flbBody[id]={c,red,fr:ASC.FLB[sx].fr,lu:performance.now()}}
function drawAllyBody(id,h,hurt){const b=flbBuild(id);if(!b)return false;const mv=Math.hypot(h.vx||0,h.vy||0)>30;let an,i,a=null;
  if(h.swT>0){an='swing';a=h.fa!=null?h.fa:(h.face<0?Math.PI:0);i=Math.min(3,Math.floor((1-h.swT/.28)*4.5))}
  else if(mv){an='run';a=Math.atan2(h.vy,h.vx);i=Math.floor((h.walk||T*12)*1.1)%8}
  else{an='stance';const q=Math.floor((T+(h.x%7)*.13)*5)%6;i=q<4?q:6-q}
  if(a!=null)h.bdir=renDir(a);if(h.bdir==null)h.bdir=h.face<0?7:5;
  const m=FLB_M[h.bdir],f=b.fr[an][i][m[0]],k=1.04;let dx=f[4]*k;const dy=h.y+f[5]*k,w=f[2]*k,hh=f[3]*k;
  g.save();if(m[1]){g.translate(h.x,0);g.scale(-1,1);g.translate(-h.x,0)}
  g.drawImage(b.c,f[0],f[1],f[2],f[3],h.x+dx,dy,w,hh);
  if(hurt){g.globalAlpha=.4;g.drawImage(b.red,f[0],f[1],f[2],f[3],h.x+dx,dy,w,hh)}
  g.restore();
  const L=lookOf(id)||{},wp=L.weapon;if(h.swT>0&&wp&&wp!=='none'&&wp!=='fists'&&wp!=='bow'){const p=1-h.swT/.28,aa=a+(-1.2+2.4*Math.min(1,p*1.6)),len=wp==='spear'||wp==='staff'?40:30,hx=h.x+Math.cos(a)*7,hy=h.y-34;
    g.save();g.lineCap='round';g.strokeStyle='rgba(20,18,24,.85)';g.lineWidth=4;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+Math.cos(aa)*len,hy+Math.sin(aa)*len*.7);g.stroke();
    g.strokeStyle=L.weaponCol||'#d8e0f0';g.lineWidth=2;g.stroke();if(p<.75){g.globalAlpha=.35*(1-p);crescent(hx,hy,len*.95,a-1.2,aa,5,1,.7,0)}g.restore()}
  return true}
/* CAST BODIES: Flare bodies dressed and baked per character (sprites/cast-bodies.js, tools/cast-bodies/), 8 directions like Ren.
   Sheets are separate files (cast/<id>.webp), fetched the first time someone is needed; until then the old body is drawn. */
const CBS={};
function cbGet(id,mon){const T0=mon===2?ASC.ENB:mon?ASC.BOSSB:ASC.CASTB,D=T0&&T0[id];if(!D)return null;const ck=(mon===2?'e:':mon?'b:':'')+id;let o=CBS[ck];
  if(!o){const im=new Image();im.decoding='async';o=CBS[ck]={im,D,ok:0,t:{}};im.onload=()=>{o.ok=1};im.onerror=()=>{o.ok=-1};im.src=D.u}
  o.lu=performance.now();return o.ok===1?o:null}
function cbPreload(ids){for(const id of ids)if(id)cbGet(id)}
function cbTintC(o,col){let c=o.t[col];if(!c){const im=o.im;c=o.t[col]=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height)}return c}
/* draw one frame: an = stance|run|swing|cast, i = frame, a = facing angle (null keeps the last), k = size */
function cbDraw(o,h,an,i,a,k,fx){const F=o.D.fr[an]||o.D.fr.stance;i=Math.max(0,Math.min(F.length-1,i|0));if(a!=null)h.cbd=renDir(a);if(h.cbd==null)h.cbd=h.face<0?0:4;
  const f=F[i][h.cbd];if(!f||f[2]<2)return;k*=o.D.k||1;const dx=h.x+f[4]*k,dy=h.y+f[5]*k,w=f[2]*k,hh=f[3]*k;h._cbTop=dy;
  g.save();if(fx&&fx.alpha!=null&&fx.alpha<1)g.globalAlpha*=Math.max(0,fx.alpha);
  if(fx&&fx.aura){g.save();g.globalAlpha*=.4+.2*Math.sin(T*6);g.drawImage(cbTintC(o,fx.aura),f[0],f[1],f[2],f[3],dx-1.5,dy-1.5,w+3,hh+3);g.restore()}
  g.drawImage(o.im,f[0],f[1],f[2],f[3],dx,dy,w,hh);
  if(fx&&fx.tint){g.globalAlpha*=fx.tintA||.5;g.drawImage(cbTintC(o,fx.tint),f[0],f[1],f[2],f[3],dx,dy,w,hh)}
  g.restore()}
const CB_K=.93,cbStance=(h)=>{const q=Math.floor((T+(h.ph||((h.x||0)%7)*.13))*5)%6;return q<4?q:6-q};
/* allies and protected people */
function drawCastAlly(id,h,hurt){const o=cbGet(id);if(!o)return false;const mv=Math.hypot(h.vx||0,h.vy||0)>30;let an,i,a=null;
  if(h.swT>0){an=o.D.w==='bow'||o.D.w==='staff'&&h.cast?'cast':'swing';a=h.fa!=null?h.fa:(h.face<0?Math.PI:0);i=Math.floor((1-h.swT/.28)*4)}
  else if(mv){an='run';a=Math.atan2(h.vy,h.vx);i=Math.floor((h.walk||T*12)*1.1)%8}
  else{an='stance';i=cbStance(h)}
  cbDraw(o,h,an,i,a,CB_K,hurt?{tint:'#ff5a4a',tintA:.45}:null);
  if(h.swT>0&&o.D.w!=='none'&&o.D.w!=='bow'){const p=1-h.swT/.28;if(p<.75){const aa=a+(-1.2+2.4*Math.min(1,p*1.6)),len=o.D.w==='staff'?40:o.D.w==='fist'?22:32;g.save();g.globalAlpha=.35*(1-p);crescent(h.x+Math.cos(a)*7,h.y-34,len*.95,a-1.2,aa,5,1,.7,0);g.restore()}}
  return true}
/* bosses who are people */
/* which new body an enemy uses: its own baked body, else the Flare body of its kind (knight/archer/mage) */
function cbIdFor(e){if(e.boss)return e.d.draw==='person'?[e.d.cast,0]:[e.d.bid||e.id,1];
  if(ASC.ENB&&ASC.ENB[e.type])return [e.type,2];const k='en_'+(e.d.draw||e.type);return ASC.CASTB&&ASC.CASTB[k]?[k,0]:null}
function cbFor(e){const r=cbIdFor(e);if(!r)return null;const o=cbGet(r[0],r[1]);if(o||e.boss||r[1]!==2)return o;const k='en_'+(e.d.draw||'');return ASC.CASTB&&ASC.CASTB[k]?cbGet(k):null}
/* the new body is still loading: a dark shape in the smoke, never the old drawings */
function drawWaiting(e){g.save();const r=e.r||16,h=r*3.2;g.globalAlpha=(e.alpha==null?1:e.alpha)*(.5+.12*Math.sin(T*4+(e.ph||0)));
  const gr=g.createRadialGradient(e.x,e.y-h*.45,0,e.x,e.y-h*.45,h*.7);gr.addColorStop(0,'rgba(12,10,16,.9)');gr.addColorStop(.6,'rgba(12,10,16,.45)');gr.addColorStop(1,'rgba(12,10,16,0)');
  g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y-h*.45,r*1.2,h*.6,0,0,6.283);g.fill();
  if(e.boss||e.elite){g.globalAlpha*=.8;g.fillStyle=e.boss?((e.d&&e.d.bul)||'#ff5a3a'):'#ffcf4a';for(const sx of[-1,1]){g.beginPath();g.arc(e.x+sx*r*.28,e.y-h*.78,Math.max(1.5,r*.08),0,6.283);g.fill()}}
  g.restore()}
function drawCastBoss(e){const mon=!e.boss||e.d.draw!=='person',o=cbFor(e);if(!o)return false;if(e._st!==e.st){e._st=e.st;e._sT=T}const age=T-(e._sT||0),mv=Math.hypot(e.vx,e.vy);
  let an='stance',i=cbStance(e),a=null;const toP=Math.atan2(B.p.y-e.y,B.p.x-e.x);
  if(e.stun>0){a=toP}
  else if(e.st==='attack'){an=o.D.w==='bow'?'cast':'swing';i=Math.min(3,Math.floor(age*12));a=toP}
  else if(e.st==='wind'){an=o.D.w==='bow'||o.D.w==='staff'?'cast':'swing';i=Math.min(1,Math.floor(age*6));a=toP}
  else if(e.st==='cast'||e.st==='fade'){an='cast';i=Math.min(3,Math.floor(age*9));a=toP}
  else if(mv>25){an='run';e._wk=(e._wk||0)+Math.min(.1,T-(e._lt||T))*(9+mv*.02);i=Math.floor(e._wk)%8;a=Math.atan2(e.vy,e.vx)}
  else a=toP;
  e._lt=T;const fl=e.flash>0;
  cbDraw(o,e,an,i,a,(mon?e.s/(e.d.s||e.s):CB_K*(1+(e.s-1)*.7))*(1+(e.hk>0?e.hk*1.4:0)),{alpha:(e.alpha==null?1:e.alpha)*(o.D.g?.8:1),aura:e.enr?(e.d.bul||'#ff3a5a'):e.elite?'#ffcf4a':null,tint:fl?(e.flash>.07?'#ffffff':'#e8fbff'):null,tintA:fl?(e.flash>.07?.8:.4):0});
  return true}
function drawPersonSpr(id,h,dirHint,hurt){const s=sprGet(id);if(!s)return false;
  const mv=Math.hypot(h.vx||0,h.vy||0);const dir=mv>25?dir4(h.vx,h.vy):dirHint;
  if(h.swT>0){drawSpr(s,h.x,h.y,SPK*.95/.95,'atk',Math.floor((1-h.swT/.28)*(s.t.atk[1])),dir,{})}
  else drawSpr(s,h.x,h.y,SPK,'walk',mv>25||h.walk?walkFr(h.walk||T*10):0,dir,{tint:hurt?'#ff6a5a':null,tintA:.55});return true}
/* story scenes, hub, growth: the same sprites, large. A person drawn at scale s stands about 76*s tall; a sprite is 49px. */
const STILL_K=1.55;
/*PORTRAITS*/
const PIMG={};
function hasPort(id){return !!(ASC.PORT&&ASC.PORT[id])}
function portImg(id){if(!hasPort(id))return null;let o=PIMG[id];
  if(!o){const im=new Image();o=PIMG[id]={im,c:null,d:null};im.onload=()=>{o.c=bustCanvas(im,0);o.d=bustCanvas(im,1)};im.src=ASC.PORT[id]}
  o.lu=performance.now();return o.c?o:null}
/* PHONE MEMORY: portraits, ally bodies and cast sheets are big pictures kept in memory once used. iPhone Safari
   closes the tab when pictures use too much memory, so anything not drawn for a while is let go (it reloads when needed). */
function memTrim(age){const now=performance.now(),old=o=>o&&now-(o.lu||0)>(age==null?90000:age),free=c=>{if(c){c.width=c.height=0}};let n=0;
  for(const k in PIMG){const o=PIMG[k];if(o.c&&old(o)){free(o.c);free(o.d);delete PIMG[k];n++}}
  for(const k in flbBody){const o=flbBody[k];if(o&&old(o)){free(o.c);free(o.red);delete flbBody[k];n++}}
  for(const k in CBS){const o=CBS[k];if(o.ok&&old(o)){for(const c in o.t)free(o.t[c]);delete CBS[k];n++}}
  return n}
function bustCanvas(im,dim){const n=im.naturalWidth||448,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.drawImage(im,0,0,n,n);
  x.globalCompositeOperation='destination-in';const gr=x.createLinearGradient(0,n*.8,0,n);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,n,n);
  if(dim){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(10,12,20,.5)';x.fillRect(0,0,n,n)}
  x.globalCompositeOperation='source-over';return c}
function preloadPorts(ids){for(const id of ids)if(id)portImg(id)}
function drawBust(id,x,boxTop,flip,dim,talk,two){const o=portImg(id);if(!o)return false;
  const sz=Math.min(two?W*.6:W*.7,boxTop*.66,620)*(dim?.93:1);const bob=talk?Math.sin(T*7)*sz*.004:Math.sin(T*1.6+x)*sz*.003;
  const bottom=boxTop+sz*.06;g.save();g.translate(x,bottom+bob);if(flip)g.scale(-1,1);
  if(!dim){g.globalAlpha=.35;g.drawImage(o.d,-sz/2+sz*.012,-sz+sz*.012,sz,sz);g.globalAlpha=1}
  g.drawImage(dim?o.d:o.c,-sz/2,-sz,sz,sz);g.restore();return true}
/* any painted portrait at a given spot: x = centre, bottom = where the bust ends, sz = its size. o: flip, dim, alpha, glow */
function drawPortAt(id,x,bottom,sz,o){const P0=portImg(id);if(!P0)return hasPort(id);o=o||{};g.save();if(o.alpha!=null)g.globalAlpha=o.alpha;g.translate(x,bottom);if(o.flip)g.scale(-1,1);
  if(!o.dim){const a0=g.globalAlpha;g.globalAlpha=a0*.35;g.drawImage(P0.d,-sz/2+sz*.012,-sz+sz*.012,sz,sz);g.globalAlpha=a0}
  g.drawImage(o.dim?P0.d:P0.c,-sz/2,-sz,sz,sz);g.restore();return true}
function drawStill(id,x,feetY,s,dir,o){const sp=sprGet(id);if(!sp)return false;o=o||{};const k=Math.min(s*STILL_K,o.kmax||99);if(o.boxTop)feetY=Math.min(feetY,o.boxTop+11*k);
  const bob=o.talk?(Math.floor(T*7)%2)*k:0;
  g.save();g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,feetY,15*k,4.5*k,0,0,6.283);g.fill();g.restore();
  drawSpr(sp,x,feetY+bob,k,o.an||'walk',o.fr||0,dir,{tint:o.dim?'#0d0a14':null,tintA:.42,alpha:o.alpha});return true}
/* Ren's body: Flare avatar art (ren.js), 8 directions, baked at final size. */
let renImg=null,renRed=null;
function renGet(){const R=ASC.REN;if(!R)return null;if(!renImg){renImg=new Image();renImg.src=R.d}return renImg.complete&&renImg.naturalWidth?renImg:null}
function renDir(a){return ((4+Math.round(a/(Math.PI/4)))%8+8)%8}
function drawRen(p,hurt){const im=renGet();if(!im)return false;const R=ASC.REN.fr,K=B.kc,S=K&&K.sw;let an,i,a=null;const mv=Math.hypot(p.vx,p.vy)>25;
  if(S&&S.ph==='swing'){an='swing';if(S.big){a=S.ang;i=renSpinI()}else{a=S.a;i=Math.max(0,Math.min(renSwN()-1,Math.round(renSwFi(S))))}}
  else if(S){an='swing';a=S.a;i=renHoldI(S)}
  else if((p.castT>0||atkHeld&&!mv&&p.aimA!=null)&&R.shoot){an='shoot';a=p.aimA;p.rcT=(p.rcT||0)+1/60;i=p.rcT<.06?1:2}
  else if(mv){an='run';a=Math.atan2(p.vy,p.vx);i=Math.floor(T*15)%8}
  else{an='stance';const q=Math.floor(T*5)%6;i=q<4?q:6-q}
  if(a!=null)p.rdir=renDir(a);const d=p.rdir!=null?p.rdir:6,f=R[an][i][d];
  if(an!=='shoot')p.rcT=0;if(an==='shoot'&&d===0){const f2=R.shoot[i][4],k=REN_K;g.save();g.translate(p.x,0);g.scale(-1,1);g.translate(-p.x,0);g.drawImage(im,f2[0],f2[1],f2[2],f2[3],p.x+f2[4]*k,p.y+f2[5]*k,f2[2]*k,f2[3]*k);if(hurt&&renRed){g.globalAlpha=.55;g.drawImage(renRed,f2[0],f2[1],f2[2],f2[3],p.x+f2[4]*k,p.y+f2[5]*k,f2[2]*k,f2[3]*k)}g.restore();return true}
  const k=REN_K,dx=p.x+f[4]*k,dy=p.y+f[5]*k,w=f[2]*k,h=f[3]*k;
  g.drawImage(im,f[0],f[1],f[2],f[3],dx,dy,w,h);
  if(hurt){if(!renRed){renRed=document.createElement('canvas');renRed.width=im.naturalWidth;renRed.height=im.naturalHeight;const c=renRed.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#ff5a4a';c.fillRect(0,0,renRed.width,renRed.height)}g.save();g.globalAlpha=.55;g.drawImage(renRed,f[0],f[1],f[2],f[3],dx,dy,w,h);g.restore()}
  return true}
let renDark=null;
function drawRenStill(x,feetY,s,dir,o){const im=renGet(),R=ASC.REN.fr;const k=Math.min(s*1.1,(o.kmax||99)*.84*STILL_K/Math.max(.001,STILL_K));if(o.boxTop)feetY=Math.min(feetY,o.boxTop+14*k);
  const d=[3,0,7,6][dir]!=null?[3,0,7,6][dir]:6;let an='stance',i;if(o.an==='cast'){an='shoot';i=Math.max(0,Math.min(3,Math.floor((o.fr||0)*4/6)))}else{const q=Math.floor(T*5)%6;i=q<4?q:6-q}
  const f=R[an][i][d],dx=x+f[4]*k,dy=feetY+f[5]*k,w=f[2]*k,h=f[3]*k;
  g.save();if(o.alpha!=null)g.globalAlpha=o.alpha;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,feetY,15*k,4.5*k,0,0,6.283);g.fill();g.drawImage(im,f[0],f[1],f[2],f[3],dx,dy,w,h);
  if(o.dim){if(!renDark){renDark=document.createElement('canvas');renDark.width=im.naturalWidth;renDark.height=im.naturalHeight;const c=renDark.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#0d0a14';c.fillRect(0,0,renDark.width,renDark.height)}g.globalAlpha=(o.alpha!=null?o.alpha:1)*.42;g.drawImage(renDark,f[0],f[1],f[2],f[3],dx,dy,w,h)}
  g.restore();return true}
function drawPlayer(){
  const p=B.p;
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(p.x,p.y,16,6,0,0,6.283);g.fill();
  if(asOn().ward&&!(B.awT>0)){g.strokeStyle='rgba(255,166,58,.5)';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y,24,9,0,0,6.283);g.stroke()}
  const s=sprGet('me'),hurt=p.hitT>0&&Math.floor(p.hitT*20)%2;
  const lft=kitLift();if(lft){g.save();g.translate(0,-lft)}try{
  if(drawRen(p,hurt))return;
  if(s){const mv=Math.hypot(p.vx,p.vy)>25;let dir;
    if(p.castT>0&&p.aimA!=null)dir=dir4(Math.cos(p.aimA),Math.sin(p.aimA));else if(mv)dir=dir4(p.vx,p.vy);else dir=p.sdir!=null?p.sdir:2;p.sdir=dir;
    if(p.castT>0){p.cT=(p.cT||0)+1/60;drawSpr(s,p.x,p.y,SPK,'cast',p.cT<.1?3:4+(Math.floor(T*10)%2)*2,dir,{tint:hurt?'#ff5a4a':null,tintA:.55})}
    else{p.cT=0;drawSpr(s,p.x,p.y,SPK,'walk',mv?walkFr(p.walk):0,dir,{tint:hurt?'#ff5a4a':null,tintA:.55})}
    return}
  }finally{if(lft)g.restore()}
}
const hexCache={};
function hexA(h,a){if(!h||h[0]!=='#')return `rgba(255,90,60,${a})`;let c=hexCache[h];if(!c){let s=h.slice(1);if(s.length===3)s=s.split('').map(x=>x+x).join('');c=hexCache[h]=[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]}return `rgba(${c[0]},${c[1]},${c[2]},${a})`}

/* ================= HUB / TITLE DRAW ================= */
function drawHub(){
  tryDraw(()=>art.bg('hub',g,W,H,T,{}));
  if(!P)return;tryDraw(()=>hk('hubDraw',g,W,H));
  if(!_dc.hubT||T-_dc.hubT>.5){const pr=document.querySelector('#hub .prof'),mn=document.querySelector('#hub .menu');_dc.hubTop=pr?pr.getBoundingClientRect().bottom:90;_dc.hubBot=mn?mn.getBoundingClientRect().top:H*.66;_dc.hubT=T}
  if(W>H*1.25){ // landscape: panels sit on the right, Ren stands on the open left side
    const pw=Math.min(470,W*.6)+24,lw=W-pw;drawHubRen(lw/2,H*.1,H,lw*.98);return}
  drawHubRen(W/2,_dc.hubTop,_dc.hubBot);
}
/* Hub: Ren as his painted portrait (the same art as the story scenes), backlit, with his motes drifting up. */
function drawHubRen(x,top,bot,maxW){
  if(!hasPort('me'))return false;const o=portImg('me');if(!o)return true;
  const room=Math.max(90,bot-top);
  const sz=Math.min(maxW||W*.96,room*1.06,640),bottom=bot+sz*.08,br=1+Math.sin(T*1.3)*.005,cy=bottom-sz*.5;
  g.save();
  let gr=g.createRadialGradient(x,cy,0,x,cy,sz*.62);gr.addColorStop(0,'rgba(143,233,255,.16)');gr.addColorStop(.5,'rgba(90,150,200,.07)');gr.addColorStop(1,'rgba(90,150,200,0)');
  g.fillStyle=gr;g.fillRect(x-sz,cy-sz*.7,sz*2,sz*1.4);
  g.translate(x,bottom);g.scale(br,br);
  g.globalAlpha=.4;g.drawImage(o.d,-sz/2+sz*.014,-sz+sz*.01,sz,sz);g.globalAlpha=1;
  g.drawImage(o.c,-sz/2,-sz,sz,sz);
  g.restore();
  // his motes: small, slow, rising past him
  const t=ASC.fxTex&&ASC.fxTex('circle_05','#8fe9ff');
  if(t){g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const sp=.5+((i*37)%11)/11,q=(T*.07*sp+i/14)%1,px=x+Math.sin(i*2.3+T*.4*sp)*sz*.36+(i%2?1:-1)*sz*.1*q,py=bottom-q*sz*.95,r=(5+(i%4)*2.5)*(1-q*.4);
      g.globalAlpha=Math.min(1,q*5)*(1-q)*.75;g.drawImage(t,px-r,py-r,r*2,r*2)}
    g.restore()}
  // let the bottom of the portrait sink into the menu panel
  gr=g.createLinearGradient(0,bot-sz*.12,0,bot+4);gr.addColorStop(0,'rgba(14,15,18,0)');gr.addColorStop(1,'rgba(14,15,18,.85)');g.fillStyle=gr;g.fillRect(0,bot-sz*.12,W,sz*.12+4);
  return true}
function drawTitle(){tryDraw(()=>art.bg('title',g,W,H,T,{}))}


/* ================= ENDGAME: the Depths, Bounties, the Open Tally, Renown =================
   Long-term play. The Depths is an endless descent with risk you choose; bounties refresh daily;
   the Open Tally is a weekly gauntlet; Renown keeps growing after level 100. */
/*STX*/const STX={smT:'Smooth mode',smD:'Less detail and fewer sparks, so fights stay smooth on older or busy phones.',auto:'Detail lowered so the fight runs smoothly. Smooth mode is in Settings.',
  scT:'Save code',scD:'Move your progress to another copy of the game, like the Home Screen app.',scCopy:'Copy',scLoad:'Load',
  scCopyN:'This code is your whole save. Copy it, open the other copy of the game, go to Settings, Save code, Load, and paste it.',
  scCopied:'Copied. Now paste it in the other copy of the game.',scSel:'Press and hold the code, then Select All and Copy.',
  scLoadN:'Paste a save code here. It replaces the progress in this copy of the game.',scLoadB:'Load this save',
  scBad:'That code did not work. Copy the whole code and try again.',scOk:n=>`Save loaded: ${n}. Welcome back.`,scSure:'Tap again to replace this save.',
  scNone:'No save yet. Start a game first.',
  nsT:'Naswar tin',nsD:'A pinch under the lip. Heals 60% of your health over 6 seconds, and you cast 15% faster while it kicks in.',nsCarry:(n,m)=>`Carrying ${n}/${m}.`,
  nsNone:'No naswar left. The market sells it.',nsBusy:'Still working on the last pinch.',nsPop:'Naswar!'};/*STX_END*/
/*FG*/const FG={forge:'Forge',coin:'Coin',dust:'Seam dust',codex:'Codex of Aspects',atk:'attack',hp:'health',
  reroll:'Re-roll a bonus',rerollN:'Pick one bonus to change. You get two new choices, and you can still keep the old one. After the first re-roll, only that same bonus can be re-rolled on this item.',
  cost:(g,d)=>`Cost: ${g} coin + ${d} Seam dust`,fixed:'fixed',great:'great roll',keepOld:'Keep',pick:'Pick one:',
  aspect:'Aspect',noAsp:'No aspect on this item.',lowR:'Only Epic or better gear can hold an aspect.',
  imprintN:'Imprint an aspect from your Codex. It replaces the one this item has.',
  codexEmpty:'Your Codex is empty. Salvage a Legendary or Mythical item to learn its aspect.',
  salvage:'Salvage',salvageFor:n=>`Salvage for ${n} Seam dust`,learns:n=>`Salvaging this teaches you: ${n}`,
  salvageAll:n=>`Salvage all Common and Uncommon (${n})`,learned:n=>`Aspect learned: ${n}`,got:n=>`+${n} Seam dust`,
  unknown:'Not found yet. Look for it on Legendary or Mythical gear.',
  codexN:'Legendary and Mythical gear rolls an aspect: a power that changes how your bolts work. Salvage the item to keep its aspect here forever, then imprint it onto any Epic or better gear in the Forge. The same aspect twice does not stack. While someone is watching you, you hold your aspects back.',
  blocked:'Warded',sure:'Tap again to salvage. It is gone for good.',worn:'worn',back:'Back'};/*FG_END*/
/*DT*/const DT={
 depths:'The Depths',bounties:'Bounties',
 dIntro:'Under Culvert Nine the seam keeps going down. Nobody measures anything down here. Each floor, you choose how dangerous the next one is. The deeper you go, the better it pays.',
 dLocked:'Odile says the old culverts go further down than the maps do. Not yet.',
 dBest:'Deepest floor: {n}',dRuns:'Descents: {n}',dStart:'Start at floor {n}',dFloor:'Floor {n}',dBossFl:'Floor {n} · a warden of the deep waits here',
 dChoose:'Three cuts lead down. Pick one.',dLeave:'Climb out',dTake:'Go down',dCalm:'Quiet cut. No changes.',
 dReward:'+{n}% XP and coin · +{l}% loot luck',dCleared:'Floor {n} cleared · +{g} coin',dOver:'The Depths spat you out on floor {n}. Deepest ever: {b}.',
 dOut:'You climbed out at floor {n}. Deepest ever: {b}.',dNew:'New deepest floor: {n}',dCkpt:'Every fifth floor is a landing. You can start from any landing you have reached.',
 dNoPot:'Dry Throat: no tonics down here.',dPot:'Tonics carried: {n}. They do not refill between floors.',
 bIntro:'Odile keeps a second board for regulars. Three notices a day. They come down at midnight whether you did them or not.',
 bClaim:'Claim',bDone:'Claimed',bAll:'All three done today: a Reliquary cache.',bNew:'New notices in {h}h',bToast:'Bounty done: {t}',bGot:'+{g} coin and a cache',
 bk_kill:'Put down {g} creatures',bk_elite:'Put down {g} champions',bk_boss:'Beat {g} bosses',bk_streak:'Reach a {g}-kill streak',bk_floor:'Clear {g} floors of the Depths',
 bk_job:'Finish {g} jobs',bk_cache:'Open {g} caches',bk_coin:'Earn {g} coin from fights',bk_crit:'Land {g} critical hits',bk_skill:'Use skills {g} times',
 tName:'The Open Tally · week of {n}',tBlurb:'A new card every week. Five bouts, no rest between rounds that matters. Purse, a Reliquary cache, and a name the crowd will shout.',
 tIntro:'The caller reads the card twice, because nobody believes it the first time.',tTitle:'Open Tally champion',tEnter:'Enter',
 rn:'Renown {n}',rnNote:'Past level 100, experience turns into Renown. Each Renown gives +0.5% attack and health, and 1 point to spend below.',rnUp:'Renown {n}! You have points to spend in the Notebook.',
 m_swarm:['Swarming','50% more enemies'],m_brutal:['Brutal','Enemies hit 40% harder'],m_thick:['Ironhide','Enemies have 50% more health'],
 m_hasty:['Frenzied','Enemies move 30% faster'],m_elite:['Champions','Far more champions'],m_dark:['Lightless','The dark presses in'],
 m_blood:['Bloodless','No health orbs'],m_volatile:['Volatile','Enemies burst when they die'],m_glass:['Glass','You deal 40% more and take 60% more'],
 m_dry:['Dry Throat','Tonics cannot be used'],m_bounty:['Gilded','Coin from kills doubled'],m_fortune:['Fortune','+60% loot luck'],m_haste:['Quickened','Your skills recharge 30% faster']
}/*DT_END*/;
const fmt=(s,o)=>String(s).replace(/\{(\w+)\}/g,(_,k)=>o&&o[k]!=null?o[k]:'');
const DMODS={
 swarm:{r:25,count:1.5},brutal:{r:30,dmg:1.4},thick:{r:30,hp:1.5},hasty:{r:25,spd:1.3},elite:{r:35,eliteP:.22},dark:{r:15,dark:.1},
 blood:{r:20,noOrbs:1},volatile:{r:30,volatile:1},glass:{r:20,patk:1.4,taken:1.6},dry:{r:20,noPot:1},
 bounty:{r:0,goldM:2,good:1},fortune:{r:0,luck:60,good:1},haste:{r:0,cdr:.3,good:1}};
const DM=()=>(B&&B.q&&B.q.mods)||null;
const dmv=(k,d)=>{const m=DM();return m&&m[k]!=null?m[k]:d};
const D_AREAS=['sewer','mine','city','swamp','hall','tower','rift'];
const D_POOL=[['slime','bat','spider','goblin'],['bat','spider','wolf','goblin','archer'],['wolf','goblin','archer','wraith','golem','spider'],['wraith','knight','mage','golem','spider','ogre'],['wraith','knight','mage','drake','ogre','golem','archer']];
const dTier=f=>1.4+.42*f;
function dState(){P.dp=P.dp||{best:0,runs:0};return P.dp}
const dOpen=()=>P.ch>=4||P.lv>=8;
function dBosses(f){const ids=Object.keys(BOSS);const a=f<=10?'a1_':f<=25?'a2_':'a3_';const l=ids.filter(k=>k.startsWith(a)&&!/_b$/.test(k));return l.length?l:ids}
function dMakeMods(keys){const m={keys,hp:1,dmg:1,spd:1,count:1,eliteP:0,r:0};for(const k of keys){const d=DMODS[k];for(const x in d){if(x==='r'||x==='good')continue;if(typeof d[x]==='number'&&['hp','dmg','spd','count','patk','taken','goldM'].includes(x))m[x]=(m[x]||1)*d[x];else m[x]=(m[x]||0)+d[x]}m.r+=d.r}return m}
function dOptions(f){
  const bad=Object.keys(DMODS).filter(k=>!DMODS[k].good),good=Object.keys(DMODS).filter(k=>DMODS[k].good);
  const base=1+(f>=8?1:0)+(f>=20?1:0)+(f>=40?1:0);
  const pick=(n)=>{const l=bad.slice().sort(()=>Math.random()-.5).slice(0,n);if(Math.random()<.35)l.push(good[Math.floor(Math.random()*good.length)]);return l};
  const ns=f<5?[0,1,2]:[Math.max(1,base-1),base,base+1];
  return ns.map(n=>dMakeMods(n?pick(n):[]));
}
function dWaves(f){
  const pool=D_POOL[Math.min(D_POOL.length-1,Math.floor(f/8))],nw=Math.min(5,3+Math.floor(f/12)),ws=[];
  for(let i=0;i<nw;i++){const g=[],nt=1+(Math.random()<.6?1:0)+(f>15&&Math.random()<.4?1:0);
    for(let j=0;j<nt;j++)g.push([pool[Math.floor(Math.random()*pool.length)],Math.min(12,3+Math.round(f*.12)+i)]);
    if(i===nw-1&&f>=3)g.push([pool[Math.floor(Math.random()*pool.length)],1,'elite']);ws.push(g)}
  return ws;
}
function openDepths(){
  if(!dOpen()){sheet(DT.depths,`<p style="font-style:italic;color:var(--dim)">${esc(DT.dLocked)}</p>`);return}
  const s=dState(),lands=[1];for(let f=6;f<=s.best+1;f+=5)lands.push(f);
  sheet(DT.depths,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(DT.dIntro)}</p>
   <div class="card"><div class="tx"><b>${esc(fmt(DT.dBest,{n:s.best}))}</b><small>${esc(fmt(DT.dRuns,{n:s.runs}))} · ${esc(DT.dCkpt)}</small></div></div>`+
   lands.slice().reverse().slice(0,6).map(f=>`<div class="card"><div class="tx"><b>${esc(fmt(DT.dStart,{n:f}))}</b><small>${esc(fmt(DT.dPot,{n:P.pot}))}</small></div><button class="btn p" data-df="${f}">${esc(DT.dTake)}</button></div>`).join(''),
   b=>b.querySelectorAll('[data-df]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();s.runs++;save();dChoose(+x.dataset.df)})));
}
function dModHtml(m){if(!m.keys.length)return `<small>${esc(DT.dCalm)}</small>`;
  return m.keys.map(k=>{const t=DT['m_'+k];return `<small style="display:block;color:${DMODS[k].good?'#9be58a':'#ffb08a'}"><span style="font-weight:700">${DMODS[k].good?'▲':'▼'} ${esc(t[0])}</span> · ${esc(t[1])}</small>`}).join('')}
function dChoose(f){
  SC=null;if(mode!=='hub'){setMode('hub');au.music('hub')}refreshHub();
  const opts=dOptions(f),boss=f%5===0;
  const leave=()=>{const s=dState();toHub(fmt(DT.dOut,{n:f-1,b:s.best}))};
  sheet(fmt(DT.dFloor,{n:f}),`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(boss?fmt(DT.dBossFl,{n:f}):DT.dChoose)}</p>`+
    opts.map((m,i)=>`<div class="card"><div class="tx">${dModHtml(m)}<small style="color:#ffd27a;margin-top:4px;display:block">${esc(fmt(DT.dReward,{n:m.r,l:Math.round(m.r/2+(m.luck||0))}))}</small></div><button class="btn p" data-o="${i}">${esc(DT.dTake)}</button></div>`).join('')+
    `<div class="bcol" style="margin-top:10px"><button class="btn" id="dLeave">${esc(DT.dLeave)}</button></div>`,
    b=>{b.querySelectorAll('[data-o]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();dFloor(f,opts[+x.dataset.o])}));b.querySelector('#dLeave').addEventListener('click',()=>{sheetLock=null;leave()})},leave);
}
function dFloor(f,m){
  const boss=f%5===0,area=D_AREAS[Math.floor((f-1)/3)%D_AREAS.length],bl=dBosses(f);
  const q={name:fmt(DT.dFloor,{n:f}),depth:f,area,tier:dTier(f),mission:boss?'boss':'clear',canLose:1,mods:m,
    waves:boss?[dWaves(f)[0]]:dWaves(f),boss:boss?bl[Math.floor(Math.random()*bl.length)]:null,tip:m.keys.map(k=>DT['m_'+k][0]).join(' · ')};
  startBattle(q,won=>{
    const s=dState();
    if(!won){s.best=Math.max(s.best,f-1);save();toHub(fmt(DT.dOver,{n:f,b:s.best}));return}
    const nb=f>s.best;s.best=Math.max(s.best,f);
    const g=Math.round((30+f*14)*(1+m.r/100));P.gold+=g;bty('floor');
    if(boss){P.box=P.box||{};const bx=f%25===0?'gild':f>=15?'reliq':'lock';P.box[bx]=(P.box[bx]||0)+1}
    save();au.sfx(nb?'rankup':'coin');toast(nb?fmt(DT.dNew,{n:f}):fmt(DT.dCleared,{n:f,g}));
    dChoose(f+1);
  },{retry:null});
}

/* ---- Elite packs and Uber bosses ----
   Elites (champions) roll powers you can read above their heads. Packs: a champion leader with
   minions of its kind. Ubers: story bosses fought again far stronger, with phases and an enrage timer. */
/*UB*/const UB={blocked:'Shielded',enrIn:'Enrage in {t}',enrNow:'ENRAGED',enr:'Enraged',enrS:'It hits much harder now. Finish it.',ph:'Phase {n}',phS:'Its champions answer the call.',
 menu:'Ubers',title:'Uber bosses',intro:'Bosses from the story, back much stronger. Phases, champions, and a timer: if it runs out, the boss goes berserk. Big rewards, every kill.',
 locked:'Reach level 30 to face the Ubers.',hidden:'??? Finish more of the story to unlock.',need:'Needs level {n}',fight:'Fight',kills:'Kills {n}',best:'Best {t}',never:'Not beaten yet',
 tier:'Uber · Tier {n}',tip:'Watch the timer. Break the champions fast.',won:'Uber down! +{g} coin, +{d} Seam Dust, {b}',first:'First kill bonus: an extra gilded cache!',lost:'The Uber won this time. Come back stronger.',
 gild:'gilded cache',gild2:'2 gilded caches',
 a_hasty:'Hasty',a_armored:'Armored',a_shielded:'Shielding',a_vampiric:'Vampiric',a_volatile:'Volatile',a_warping:'Warping',
 a_frost:'Frost',a_mortar:'Mortar',a_burning:'Fire Walker',a_toxic:'Toxic',a_sparking:'Sparking',a_blazing:'Fire Spinner',a_saw:'Saw Blade',a_summoner:'Summoner',a_splitter:'Splitter',
 a_berserk:'Berserker',a_barrier:'Barrier',a_farguard:'Far Guard',a_rally:'Rally',a_spiteful:'Spiteful',a_gilded:'Gilded',a_unstoppable:'Unstoppable',a_hexer:'Hexer',
 d_hasty:'Moves much faster.',d_armored:'Takes less damage.',d_shielded:'Sometimes turns on a shield. Wait it out.',d_vampiric:'Heals over time. Kill it fast.',d_volatile:'Blows up when it dies. Step away.',d_warping:'Jumps next to you if you run.',
 d_frost:'Drops ice on you. Ice slows you.',d_mortar:'Throws bombs at you. Watch the circles.',d_burning:'Leaves fire on the ground. Don\'t stand in it.',d_toxic:'Drops poison pools under you.',d_sparking:'Sparks fly out when you hit it.',
 d_blazing:'Spins out fireballs in a ring.',d_saw:'A saw blade spins around it.',d_summoner:'Keeps calling more monsters.',d_splitter:'Splits in two when it dies.',d_berserk:'Gets bigger and angrier at half health.',
 d_barrier:'Puts up a blue barrier you must break first.',d_farguard:'Takes little damage from far away. Get close.',d_rally:'Makes monsters near it faster.',d_spiteful:'When it dies, its ghost chases you.',
 d_gilded:'Drops gold traps. Drops lots of coin.',d_unstoppable:'Can\'t be stunned, slowed or pushed.',d_hexer:'Near it, you deal less damage.',newAff:'New champion power: {n}. {d}'};/*UBEND*/
/* Champion powers. Ideas from Diablo 4 elite affixes and Path of Exile 2 rare monster mods:
   ground hazards (Frost, Fire Walker, Toxic), bombs (Mortar, Gilded), bullet patterns (Fire Spinner, Sparking),
   bodies (Saw Blade, Summoner, Splitter), defenses (Barrier, Far Guard, Unstoppable) and auras (Rally, Hexer). */
const EAF=['hasty','armored','shielded','vampiric','volatile','warping','frost','mortar','burning','toxic','sparking','blazing','saw','summoner','splitter','berserk','barrier','farguard','rally','spiteful','gilded','unstoppable','hexer'];
const EAFX={hasty:['unstoppable'],unstoppable:['hasty'],shielded:['barrier'],barrier:['shielded'],burning:['toxic'],toxic:['burning'],mortar:['gilded'],gilded:['mortar']}; // pairs that feel the same, never on one champion
/* how many powers: 1 early, 2 from tier 3, 2-3 from tier 6, 3-4 from tier 10 (Diablo 4 elites have 2-4, PoE2 rares up to 4) */
function eliteAffN(t){const n=eliteAffN0(t);return brutal()&&t<8?Math.min(4,n+1):n}
function eliteAffN0(t){return t>=10?(Math.random()<.3?4:3):t>=6?(Math.random()<.45?3:2):t>=3?2:1}
function eliteAff(e,n,pool0){let pool=(pool0||EAF).slice();e.aff=[];while(e.aff.length<n&&pool.length){const a=pool.splice(Math.floor(Math.random()*pool.length),1)[0];e.aff.push(a);const x=EAFX[a];if(x)pool=pool.filter(k=>!x.includes(k))}
  const A=e.aff;if(A.includes('hasty'))e.spd*=1.45;if(A.includes('armored'))e.arm=1;e.shCd=rnd(2,5);e.wpCd=rnd(3,5);
  e.frCd=rnd(2,4);e.moCd=rnd(2,4);e.txCd=rnd(2,5);e.blCd=rnd(1,2.5);e.smCd=rnd(3,6);e.brCd=rnd(1,3);e.gdCd=rnd(3,6);e.fwT=0;e.sawA=Math.random()*6.283;e.blA=0;
  if(e.aff.length>1){const k=1+.25*(e.aff.length-1);e.xp*=k;e.gold*=k}if(A.includes('gilded'))e.gold*=2.5;
  e.affL=e.aff.map(a=>UB['a_'+a]).join(' · ');
  e.affL2=e.aff.length>2?[e.aff.slice(0,2).map(a=>UB['a_'+a]).join(' · '),e.aff.slice(2).map(a=>UB['a_'+a]).join(' · ')]:[e.affL];
  if(B&&!B.q.uber)affTeach(e)}
/* the first time a power shows up, say in one line what it does */
function affTeach(e){P.flags=P.flags||{};if(B._afT&&B.t-B._afT<4)return;for(const a of e.aff){if(P.flags['af_'+a])continue;P.flags['af_'+a]=1;B._afT=B.t;setTimeout(()=>{if(B&&!B.ended)toast(fmt(UB.newAff,{n:UB['a_'+a],d:UB['d_'+a]}),3600)},(e.spawnT||0)*1000+600);return}}
/* a monster spawned by a power never rolls champion itself */
function spawnPlain(type,tier,x,y,delay){B._noEl=1;try{return spawn(type,tier,clamp(x,30,AW-30),clamp(y,40,AH-20),delay||0,false)}finally{B._noEl=0}}
function affTick(e,dt){const a=e.aff,p=B.p,dP=Math.hypot(p.x-e.x,p.y-e.y),near=dP<560&&p.hp>0&&!B.ended;
  if(a.includes('shielded')){if(e.shOn>0)e.shOn-=dt;else if((e.shCd-=dt)<=0){e.shOn=2;e.shCd=7;ring(e.x,e.y-e.r,'#9fe6ff',e.r*2)}}
  if(a.includes('vampiric')&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.025*dt);
  if(a.includes('warping')&&(e.wpCd-=dt)<=0){e.wpCd=5;if(dP>190){puff(e.x,e.y-e.r,'#c9a8ff',10);const an=Math.random()*6.283;
    e.x=clamp(p.x+Math.cos(an)*120,30,AW-30);e.y=clamp(p.y+Math.sin(an)*120,30,AH-30);e.vx=e.vy=0;puff(e.x,e.y-e.r,'#c9a8ff',10);au.sfx('blink')}}
  if(a.includes('frost')&&(e.frCd-=dt)<=0){e.frCd=6.5;if(near){for(let i=0;i<3;i++){const an=i/3*6.283+Math.random(),r=i?rnd(50,90):0;tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:54,max:1.2+i*.15,dmg:e.dmg*.7,col:'#9fe6ff',chill:1})}puff(e.x,e.y-e.r,'#cff4ff',10);fxT(e.x,e.y-e.r,'star_06','#cff4ff',20,70,.3,.8)}}
  if(a.includes('mortar')&&(e.moCd-=dt)<=0){e.moCd=4.6;if(near){const n=B.q.tier>=8?4:3;for(let i=0;i<n;i++){const an=Math.random()*6.283,r=i?rnd(40,110):rnd(0,25);tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:46,max:1.05+i*.22,dmg:e.dmg*.85,col:'#ffb14a',boom:1})}fxT(e.x,e.y-e.r*2,'muzzle_02','#ffb14a',20,50,.25,.8,-1.57);au.sfx('shoot')}}
  if(a.includes('burning')&&Math.hypot(e.vx,e.vy)>15&&(e.fwT-=dt)<=0){e.fwT=.32;hazAdd({x:e.x,y:e.y,r:24+e.r*.4,l:4,dmg:e.dmg*.4,col:'#ff7a2a',k:'fire'})}
  if(a.includes('toxic')&&(e.txCd-=dt)<=0){e.txCd=5.5;if(near)tele({k:'circle',x:p.x,y:p.y,r:62,max:.9,col:'#8de05a',pool:{r:62,l:5,dmg:e.dmg*.45,col:'#7fd04a',k:'pois'}})}
  if(a.includes('blazing')&&(e.blCd-=dt)<=0){e.blCd=2.8;if(near){const n=B.q.tier>=8?6:4;e.blA+=.5;for(let i=0;i<n;i++)shoot(e.x,e.y-e.r,e.blA+i/n*6.283,165,e.dmg*.55,'#ff8a3a',{r:9,l:3.2,fire:1});au.sfx('bolt')}}
  if(a.includes('saw')){e.sawA+=dt*2.6;const R=e.r+44,sx=e.x+Math.cos(e.sawA)*R,sy=e.y-e.r*.6+Math.sin(e.sawA)*R*.6;e.sawX=sx;e.sawY=sy;if(Math.hypot(p.x-sx,p.y-20-sy)<26&&p.inv<=0)hurt(e.dmg*.6)}
  if(a.includes('summoner')&&(e.smCd-=dt)<=0){e.smCd=10;let c=0;for(const o of B.en)if(o.sumBy===e&&o.hp>0)c++;if(c<4&&near&&B.en.length<70){ring(e.x,e.y,'#c9a8ff',90);fxS('sig',e.x,e.y+6,{l:.8,sc:1,sy:.55,f0:1,vr:1.5,a:.6});au.sfx('summon');
    for(let i=0;i<2;i++){const an=Math.random()*6.283,m=spawnPlain(e.type,e.tier,e.x+Math.cos(an)*60,e.y+Math.sin(an)*60,.5+i*.2);if(m){m.sumBy=e;m.hp*=.6;m.max=m.hp;m.xp*=.3;m.gold*=.2}}}}
  if(a.includes('berserk')&&!e.bzk&&e.hp<e.max*.5){e.bzk=1;e.dmg*=1.4;e.spd*=1.25;e.s*=1.15;e.r*=1.1;ring(e.x,e.y-e.r,'#ff4a3a',e.r*2.6);puff(e.x,e.y-e.r,'#ff6a4a',16);addNum(e.x,e.y-e.r*2.6-20,UB.a_berserk+'!','#ff6a4a',1);au.sfx('bossRoar')}
  if(a.includes('barrier')&&!(e.bar>0)&&(e.brCd-=dt)<=0){e.brCd=10;e.bar=e.barM=e.max*.25;ring(e.x,e.y-e.r,'#6ab8ff',e.r*2.2);au.sfx('orb')}
  if(a.includes('rally')&&(e.raT=(e.raT||0)-dt)<=0){e.raT=.25;for(const o of B.live)if(o!==e&&!o.boss&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<230)o.rlT=.4}
  if(a.includes('gilded')&&(e.gdCd-=dt)<=0){e.gdCd=7;if(near){for(let i=0;i<2;i++){const an=Math.random()*6.283,r=rnd(30,100);tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:50,max:1.4,dmg:e.dmg*.9,col:'#ffd86a',boom:1})}}}
  if(a.includes('unstoppable')){e.stun=0;e.slw=0}
  if(a.includes('hexer')&&dP<240)B.hexT=.2}
/* ground hazards (burning ground, poison pools): hurt every half second while you stand in them */
function hazAdd(h){B.haz=B.haz||[];if(B.haz.length>=70)B.haz.shift();h.m=h.l;B.haz.push(h)}
function hazTick(dt){B.hzT=Math.max(0,(B.hzT||0)-dt);B.hexT=Math.max(0,(B.hexT||0)-dt);const H=B.haz;if(!H||!H.length)return;const p=B.p;
  for(const h of H){h.l-=dt;if(h.l>0&&B.hzT<=0&&p.hp>0&&Math.hypot(p.x-h.x,(p.y-h.y)*1.6)<h.r){B.hzT=.5;hurt(h.dmg*.5);if(h.k==='pois')p.slowT=Math.max(p.slowT,.6)}}
  B.haz=H.filter(h=>h.l>0)}
function hazDraw(g){const H=B.haz;if(!H||!H.length)return;g.save();for(const h of H){const f=Math.min(1,h.l/.6,(h.m-h.l)/.25+.3);g.globalAlpha=.42*f;
  const gr=g.createRadialGradient(h.x,h.y,h.r*.15,h.x,h.y,h.r);gr.addColorStop(0,h.col);gr.addColorStop(1,hexA(h.col,0));g.fillStyle=gr;g.beginPath();g.ellipse(h.x,h.y,h.r,h.r*.62,0,0,6.283);g.fill();
  if(h.k==='fire'&&Math.random()<.08&&B.fx.length<240)fxT(h.x+rnd(-h.r*.5,h.r*.5),h.y-6,'fire_01','#ff8a3a',14,30,.4,.6,0,0,1.4);
  if(h.k==='pois'&&Math.random()<.05&&B.fx.length<240)B.fx.push({k:'p',x:h.x+rnd(-h.r*.6,h.r*.6),y:h.y,vx:0,vy:-30,l:.6,m:.6,col:'#b8ff8a',s:3})}g.restore()}
/* power visuals drawn on the champion: saw blade, barrier bar, far-guard and hexer rings */
/* champion name tags: when champions bunch up their tags used to pile on top of each other (unreadable on phones).
   Each frame, tags are placed one by one; a tag that would overlap one already drawn moves up a step, and if there is still no room it shrinks to its first power, then to a small gold star. */
function affTag(e,topY){if(B._tgT!==tgFr){B._tgT=tgFr;B._tg=[]}const P=B._tg;g.save();g.font='600 12px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.fillStyle='#ffd27a';
  const base=topY-e.r*2.4-18,hit=r=>P.some(q=>r.x0<q.x1&&r.x1>q.x0&&r.y0<q.y1&&r.y1>q.y0);
  const box=(L,dy)=>{let w=0;for(const l of L)w=Math.max(w,g.measureText(l).width);const y1=base+dy+4,y0=y1-L.length*13-2;return{x0:e.x-w/2-3,x1:e.x+w/2+3,y0,y1,L,dy}};
  const full=e.affL2||[e.affL],short=[UB['a_'+e.aff[0]]||e.affL];let pick=null;
  for(const L of [full,short]){for(const dy of [0,-14,-28]){const r=box(L,dy);if(!hit(r)){pick=r;break}}if(pick)break}
  if(pick){P.push(pick);pick.L.forEach((ln,i)=>{const y=base+pick.dy-(pick.L.length-1-i)*13;g.strokeText(ln,e.x,y);g.fillText(ln,e.x,y)})}
  else{g.font='700 13px sans-serif';g.strokeText('★',e.x,base);g.fillText('★',e.x,base)}
  g.restore()}
function affDraw(g,e,topY){const a=e.aff;if(!a)return;
  if(a.includes('saw')&&e.sawX!=null){g.save();g.translate(e.sawX,e.sawY);g.rotate(T*14);g.fillStyle='#cfd6dc';g.strokeStyle='#5a646c';g.lineWidth=2;g.beginPath();for(let i=0;i<16;i++){const r=i%2?10:16,an=i/16*6.283;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.closePath();g.fill();g.stroke();g.fillStyle='#5a646c';g.beginPath();g.arc(0,0,4,0,6.283);g.fill();g.restore()}
  if(a.includes('farguard')){g.save();g.globalAlpha=.22;g.setLineDash([8,10]);g.lineDashOffset=-T*20;g.strokeStyle='#bfe9ff';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,200,124,0,0,6.283);g.stroke();g.restore()}
  if(a.includes('hexer')){g.save();g.globalAlpha=.07+.03*Math.sin(T*3);g.fillStyle='#a05aff';g.beginPath();g.ellipse(e.x,e.y,240,150,0,0,6.283);g.fill();g.globalAlpha=.35;g.strokeStyle='#b88aff';g.lineWidth=2;g.stroke();g.restore()}
  if(a.includes('rally')){g.save();g.globalAlpha=.25;g.strokeStyle='#ff6a4a';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,230*(.6+.4*((T*.8)%1)),142*(.6+.4*((T*.8)%1)),0,0,6.283);g.stroke();g.restore()}
  if(e.bar>0){const w=e.r*2;g.fillStyle='#6ab8ff';g.fillRect(e.x-w/2,topY-e.r*2.4-8,w*e.bar/e.barM,3)}}
const packOK=()=>B&&!B.q.duel&&!B.q.uber&&!TR&&(B.q.tier||1)>=2;
const packP=()=>Math.min(.8,.3+dmv('eliteP',0)*1.5+(brutal()?.1*brF():0));
function spawnPack(type,tier,delay){const L=spawnAtEdge(type,tier,delay,true);if(!L)return;
  if(L.aff.length<2&&tier>=5)eliteAff(L,2);
  const n=2+Math.floor(Math.random()*2)+(tier>=8?1:0);
  for(let i=0;i<n;i++){const m=spawn(type,tier,clamp(L.x+rnd(-50,50),30,AW-30),clamp(L.y+rnd(-50,50),30,AH-30),delay+.15+i*.08,false);if(m){m.hp*=1.3;m.max=m.hp;m.dmg*=1.15}}}
// hpm/enr tuned on a level-50 test build: about 1, 1.3, 1.7 and 2 minutes of flawless damage; real fights run longer
const UBL=[{id:'a1_copperjack',lv:30,t:0,hpm:19.5,enr:180},{id:'a2_breaker',lv:38,t:3,hpm:14,enr:200},{id:'a3_crest',lv:45,t:6,hpm:7.5,enr:220},{id:'a4_last',lv:50,t:9,hpm:6,enr:240}];
const UBADD=['wraith','golem','spider','knight','ogre'];
let _ubCh=null;
function ubChapter(id){if(!_ubCh){_ubCh={};CHAP.forEach((c,i)=>{let j='';try{j=JSON.stringify(c)}catch(e){}for(const u of UBL)if(_ubCh[u.id]==null&&j.includes('"'+u.id+'"'))_ubCh[u.id]=i})}return _ubCh[id]}
function ubSeen(id){const c=ubChapter(id);if(c!=null&&P.ch>c)return true;
  for(const j of JOBS)if(j&&j.boss===id&&P.jd&&P.jd[j.id])return true;return false} // story chapter finished, or the side job that has this boss done
function ubTier(u){return Math.max(8,Math.round(P.lv*.32)+u.t)}
function uberTick(dt){const b=B.boss;if(!b||b.hp<=0||!b.uber)return;B.ubT=(B.ubT||0)+dt;B.q.ubT=B.ubT;const f=b.hp/b.max;
  if(b.uph<2&&f<(b.uph?.33:.66)){b.uph++;banner(fmt(UB.ph,{n:b.uph+1}),UB.phS,1.8);au.sfx('bossRoar');B.shake=.5;
    for(let k=0;k<2;k++)spawnPack(UBADD[Math.floor(Math.random()*UBADD.length)],B.q.tier,.4+k*.6)}
  if(!b.enr2&&B.ubT>B.q.uber.enrage){b.enr2=1;b.dmg*=2.2;b.spd*=1.3;banner(UB.enr,UB.enrS,2);au.sfx('bossRoar');B.shake=.6}}
function openUbers(){
  if(P.lv<30){sheet(UB.title,`<p style="font-style:italic;color:var(--dim)">${esc(UB.locked)}</p>`);return}
  P.ub=P.ub||{};
  sheet(UB.title,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(UB.intro)}</p>`+UBL.map((u,i)=>{const d=BOSS[u.id];if(!d)return '';
    if(!ubSeen(u.id))return `<div class="card"><div class="tx"><b>???</b><small>${esc(UB.hidden)}</small></div></div>`;
    const r=P.ub[u.id]||{k:0,best:0},ok=P.lv>=u.lv;
    return `<div class="card"><div class="tx"><b>${esc(fillN(d.name||'?'))}</b><small>${esc(fmt(UB.tier,{n:ubTier(u)}))} · ${r.k?esc(fmt(UB.kills,{n:r.k}))+' · '+esc(fmt(UB.best,{t:fmtT(r.best)})):esc(UB.never)}</small></div>${ok?`<button class="btn p" data-ub="${i}">${esc(UB.fight)}</button>`:`<span class="tagp">${esc(fmt(UB.need,{n:u.lv}))}</span>`}</div>`}).join(''),
    b=>b.querySelectorAll('[data-ub]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();ubFight(UBL[+x.dataset.ub])})));
}
function ubFight(u){const d=BOSS[u.id];if(!d)return;
  SC=null;if(mode!=='hub'){setMode('hub');au.music('hub')}
  const q={name:fillN(d.name||'Uber'),area:D_AREAS[(UBL.indexOf(u)*2+4)%D_AREAS.length],tier:ubTier(u),mission:'boss',canLose:1,waves:[],boss:u.id,
    uber:{hp:u.hpm,dmg:1.6,enrage:u.enr},tip:UB.tip};
  startBattle(q,won=>{
    P.ub=P.ub||{};const r=P.ub[u.id]=P.ub[u.id]||{k:0,best:0};
    if(!won){save();toHub(UB.lost);return}
    const tm=Math.round(q.ubT||0),first=!r.k;r.k++;r.best=r.best?Math.min(r.best,tm):tm;
    const g=800+P.lv*60+UBL.indexOf(u)*400,dd=60+UBL.indexOf(u)*30,bx=first?2:1;
    P.gold+=g;P.dust=(P.dust||0)+dd;P.box=P.box||{};P.box.gild=(P.box.gild||0)+bx;bty('boss');
    save();au.sfx('rankup');toHub(fmt(UB.won,{g,d:dd,b:bx>1?UB.gild2:UB.gild}));if(first)setTimeout(()=>toast(UB.first),2600)
  },{retry:null});
}
$('mUber').addEventListener('click',()=>{au.sfx('ui');openUbers()});

/* ---- bounties ---- */
const BK=[['kill',l=>120+l*5,1],['elite',l=>5+Math.round(l/6),1],['boss',()=>2,1],['streak',l=>l<15?15:30,1],['floor',()=>5,0],['job',()=>3,1],['cache',()=>2,1],['coin',l=>300+l*40,1],['crit',l=>60+l*2,1],['skill',()=>25,1]];
const dayKey=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function bState(){const d=dayKey();/* only a later day brings new notices: turning the clock back keeps today's */if(!P.bt||d>P.bt.day){const r=seeded(d*7919+P.name.length*31),av=BK.filter(b=>b[0]!=='floor'||dOpen()),l=[];
  while(l.length<3){const b=av[Math.floor(r()*av.length)];if(!l.find(x=>x.k===b[0]))l.push({k:b[0],g:Math.round(b[1](P.lv)),n:0,c:0})}P.bt={day:d,l,all:0}}return P.bt}
function bty(k,n,isMax){if(!P||TR)return;const s=bState();for(const b of s.l)if(b.k===k&&b.n<b.g){b.n=isMax?Math.max(b.n,n||0):b.n+(n||1);if(b.n>=b.g){b.n=b.g;toast(fmt(DT.bToast,{t:fmt(DT['bk_'+k],{g:b.g})}));au.sfx('streak')}}}
const bReady=()=>{if(!P)return 0;const s=bState();return s.l.filter(b=>b.n>=b.g&&!b.c).length};
function openBounties(){
  const s=bState(),hrs=Math.ceil(((s.day+1)*864e5+new Date().getTimezoneOffset()*6e4-Date.now())/36e5);
  sheet(DT.bounties,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(DT.bIntro)}</p>`+s.l.map((b,i)=>{const p=Math.min(1,b.n/b.g);
    return `<div class="card"><div class="tx"><b>${esc(fmt(DT['bk_'+b.k],{g:b.g}))}</b><small>${b.n} / ${b.g} · ${esc(fmt(DT.bGot,{g:120+P.lv*25}))}</small><div class="xpb" style="margin-top:6px"><i style="width:${p*100}%"></i></div></div>${b.c?`<span class="tagp">${esc(DT.bDone)}</span>`:`<button class="btn p" data-b="${i}" ${p<1?'disabled':''}>${esc(DT.bClaim)}</button>`}</div>`}).join('')+
    `<p style="color:var(--dim);font-size:14px">${esc(DT.bAll)}<br>${esc(fmt(DT.bNew,{h:hrs}))}</p>`,
    b=>b.querySelectorAll('[data-b]').forEach(x=>x.addEventListener('click',()=>{const it=s.l[+x.dataset.b];if(!it||it.c||it.n<it.g)return;it.c=1;
      P.gold+=120+P.lv*25;P.box=P.box||{};P.box.lock=(P.box.lock||0)+1;
      if(!s.all&&s.l.every(z=>z.c)){s.all=1;P.box.reliq=(P.box.reliq||0)+1;au.sfx('rankup')}else au.sfx('loot');
      save();refreshHub();openBounties()})));
}

/* ---- the Open Tally: a weekly gauntlet ---- */
function weekKey(){return Math.floor((dayKey()+3)/7)}
function weeklyTally(){
  const w=weekKey(),r=seeded(w*104729),ids=Object.keys(BOSS).filter(k=>BOSS[k].draw==='person'),rounds=[];
  const pool=ids.slice();for(let i=0;i<5&&pool.length;i++)rounds.push({boss:pool.splice(Math.floor(r()*pool.length),1)[0],taunt:[],win:[]});
  return {id:'wk'+w,name:fmt(DT.tName,{n:new Date((w*7-3)*864e5).toLocaleDateString(undefined,{month:'short',day:'numeric'})}),blurb:DT.tBlurb,tier:Math.max(4,Math.round(P.lv<=50?P.lv*.5+2:27+(P.lv-50)*.4)),entry:0,req:10,minCh:8,rounds,
    intro:[{bg:'pit',L:'me'},['nar',DT.tIntro]],outro:[],prize:{gold:400+P.lv*40,xp:300+P.lv*30,title:DT.tTitle,box:'reliq'}};
}

/* ---- Renown: experience past the level cap ---- */
const rnNeed=()=>need(MAXLV-1);
const rnMul=()=>1+.005*((P&&P.rn)||0);
/* Renown points: like a Paragon board, but just four simple tracks. One point per Renown. No tree. */
const RNT=[{k:'might',n:'Might',d:'+1% damage',st:'dmg',v:1},{k:'grit',n:'Grit',d:'+1% max health',st:'mhp',v:1},
  {k:'edge',n:'Edge',d:'+0.2% crit chance',st:'crit',v:.2},{k:'luck',n:'Fortune',d:'+1% coin and +1% better loot',st:'gold',v:1,st2:'luck'}];
const RNMAX=50;
function rnSpent(){const b=(P&&P.rb)||{};let n=0;for(const t of RNT)n+=b[t.k]||0;return n}
function rnFree(){return Math.max(0,((P&&P.rn)||0)-rnSpent())}
function rnApply(o){const b=P&&P.rb;if(!b)return;for(const t of RNT){const v=(b[t.k]||0)*t.v;if(!v)continue;o[t.st]=(o[t.st]||0)+v;if(t.st2)o[t.st2]=(o[t.st2]||0)+v}}
function rnHtml(){if(!P||(P.lv<MAXLV&&!P.rn))return '';const b=P.rb||{},f=rnFree(),pc=Math.min(100,P.lv>=MAXLV?P.xp/rnNeed()*100:0);
  return `<div class="sec">Renown ${P.rn||0} · ${f} point${f===1?'':'s'} to spend</div><p style="color:var(--dim);font-size:14px;margin:-4px 0 6px">${esc(DT.rnNote)}</p>`+
  `<div style="height:6px;border-radius:3px;background:#0006;margin:0 0 8px;overflow:hidden"><div style="height:100%;width:${pc}%;background:linear-gradient(90deg,#c9a25a,#ffe7a0)"></div></div>`+
  RNT.map(t=>{const n=b[t.k]||0;return `<div class="card"><div class="tx"><b>${t.n} <span class="tagp">${n}/${RNMAX}</span></b><small>${t.d} per point${n?' · now '+(+(n*t.v).toFixed(1))+(t.st==='crit'?'%':'%'):''}</small></div>${n<RNMAX?`<button class="btn p" data-rn="${t.k}" ${f<1?'disabled':''}>+1</button>`:''}</div>`}).join('')}
function rnBind(b,re){b.querySelectorAll('[data-rn]').forEach(x=>x.addEventListener('click',()=>{if(rnFree()<1)return;P.rb=P.rb||{};const k=x.dataset.rn;if((P.rb[k]||0)>=RNMAX)return;P.rb[k]=(P.rb[k]||0)+1;gearDirty();au.sfx('select');save();refreshHub();re()}))}
$('mDepth').addEventListener('click',()=>{au.sfx('ui');openDepths()});
$('mBty').addEventListener('click',()=>{au.sfx('ui');openBounties()});

/* ================= TRAILER =================
   A cinematic cut from real gameplay: a throwaway copy of the save, an autopilot, captions and letterbox.
   Nothing is saved while it runs; the real save is put back when it ends. */
let TR=null;
const TR_Q={name:'',area:'mine',tier:4,mission:'survive',time:9999,boss:null,tip:' ',
  waves:[[['bat',5]],[['bat',6],['spider',3]],[['wraith',6],['bat',8]],[['spider',10],['golem',1]],[['wraith',10],['bat',10]],[['spider',12],['ogre',1]],[['bat',14],['wraith',8]]]};
const TR_CUE=[
  [0,'card','Everyone in Kessel Reach is measured once.',''],
  [3.2,'card','At sixteen.',''],
  [5.4,'stamp','E-MINUS','Negligible.'],
  [8.6,'fight',0],
  [9.2,'cap','One mote. That is what the papers say.'],
  [13.4,'tier',1],[13.4,'cap','It did not stay one.'],
  [16.4,'tier',3],[16.6,'skill','volley'],[16.4,'cap','It kept counting.'],
  [19.6,'tier',5],[19.8,'skill','needle'],[21,'skill','skip'],
  [22.6,'quote','ama','That was not one mote.'],
  [25,'tier',6],[25.2,'skill','halo'],[25,'quote','varga','You threw two. Answer carefully.'],
  [27.6,'skill','starfall'],[27.4,'quote','isolde','You are not getting better. You are getting more.'],
  [30.4,'tier',8],[30.4,'cap','The Registry would like a word.'],
  [33.6,'domain'],
  [40.5,'end'],
  [48,'quit']];
function playTrailer(){
  if(TR)return;au.init();au.on();
  const real=P,c=JSON.parse(JSON.stringify(P||fresh('Ren')));
  Object.assign(c,{lv:40,tier:0,seenTut:1,pot:0});c.flags=Object.assign({},c.flags,{_seenWit:1});c.sk=c.sk||{};
  for(const k of ['skip','volley','needle','halo','starfall','thousand'])c.sk[k]=Math.max(c.sk[k]||1,4);
  TR={t:0,i:0,real,card:null,cap:null,quote:null,stamp:null,fade:1,mv:null,title:0,dom:0};
  P=c;setMode('trailer');au.music('tense');document.body.classList.add('trailer');show('trSkip',true);
}
function trEvent(e){
  const k=e[1];
  if(k==='card'){TR.card={a:e[2],b:e[3],t:0};au.sfx('tdrum')}
  else if(k==='stamp'){TR.card=null;TR.stamp={a:e[2],b:e[3],t:0};au.sfx('tslam')}
  else if(k==='fight'){TR.stamp=null;P.tier=0;startBattle(Object.assign({},TR_Q),()=>{},{});show('banner',false);B.banner=null;$('banner').style.opacity=0;au.music('battle');TR.fade=1}
  else if(k==='tier'){P.tier=e[2];au.sfx('rankup');if(B){B.shake=Math.max(B.shake,.5);B.fx.push({k:'ring',x:B.p.x,y:B.p.y-30,r:10,R:260,l:.5,m:.5,col:'#8fe9ff'})}TR.flash=1}
  else if(k==='skill'){try{useSkill(e[2])}catch(_){}}
  else if(k==='cap'){TR.cap={a:e[2],t:0};TR.quote=null}
  else if(k==='quote'){TR.quote={who:e[2],a:e[3],t:0};TR.cap=null}
  else if(k==='domain'){TR.cap=null;TR.quote=null;TR.dom=1;au.music('boss');au.sfx('trise');setTimeout(()=>{if(TR&&B){try{useSkill('thousand')}catch(_){}}},900)}
  else if(k==='end'){TR.title=0.001;au.sfx('tslam');TR.mv={x:0,y:0,m:0};atkHeld=false}
  else if(k==='quit')endTrailer();
}
function updTrailer(dt){
  TR.t+=dt;while(TR.i<TR_CUE.length&&TR.t>=TR_CUE[TR.i][0])trEvent(TR_CUE[TR.i++]);
  if(!TR)return;
  for(const o of [TR.card,TR.cap,TR.quote,TR.stamp])if(o)o.t+=dt;
  if(TR.flash)TR.flash=Math.max(0,TR.flash-dt*2.5);
  if(TR.title)TR.title+=dt;
  if(B&&mode==='battle'&&!TR.title){
    B.p.hp=B.p.max;B.susp=0;atkHeld=true;
    // autopilot: drift on a slow figure-eight around the middle, away from the thickest crowd
    const a=TR.t*.55,tx=AW/2+Math.sin(a)*260,ty=AH/2+Math.sin(a*2)*150;let dx=tx-B.p.x,dy=ty-B.p.y;
    for(const e of B.live){const ex=B.p.x-e.x,ey=B.p.y-e.y,d=Math.hypot(ex,ey);if(d<120&&d>1){dx+=ex/d*90;dy+=ey/d*90}}
    const m=Math.hypot(dx,dy);TR.mv=m<20?{x:0,y:0,m:0}:{x:dx/m*.8,y:dy/m*.8,m:.8};
    if(B.live.length<10&&B.spawnCd!=null)B.spawnCd=0;
  }
}
function drawTrailer(){
  const bar=Math.round(H*.11),cx=W/2;
  g.save();g.setTransform(DPR,0,0,DPR,0,0);
  if(mode==='trailer'){g.fillStyle='rgba(5,6,8,.86)';g.fillRect(0,0,W,H)}
  // letterbox
  g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
  g.textAlign='center';g.textBaseline='middle';
  const fadeIO=(t,len)=>Math.min(1,t/.5)*Math.min(1,Math.max(0,(len-t)/.5));
  if(TR.card){const a=fadeIO(TR.card.t,3);g.globalAlpha=a;g.fillStyle='#efe6d4';g.font=`italic 400 ${Math.min(30,W*.065)}px "Cormorant Garamond",Georgia,serif`;wrapText(TR.card.a,cx,H*.47,Math.min(W*.84,560),36)}
  if(TR.stamp){const t=TR.stamp.t,k=t<.18?2.6-8.9*t:1,a=Math.min(1,(3.2-t)/.4);g.globalAlpha=Math.max(0,a);g.translate(cx,H*.45);g.rotate(-.12);g.scale(k,k);
    g.strokeStyle='#d9543c';g.lineWidth=4;const w=Math.min(W*.7,330);g.strokeRect(-w/2,-38,w,76);g.fillStyle='#d9543c';g.font=`700 ${Math.min(54,W*.12)}px "Barlow Condensed",Impact,sans-serif`;g.fillText(TR.stamp.a,0,2);
    g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#efe6d4';g.font=`italic ${Math.min(24,W*.055)}px "Cormorant Garamond",Georgia,serif`;g.globalAlpha=Math.max(0,a)*Math.min(1,Math.max(0,t-.6)/.4);g.fillText(TR.stamp.b,cx,H*.45+80)}
  const capY=H-bar/2;
  if(TR.cap){g.globalAlpha=fadeIO(TR.cap.t,3.2);g.fillStyle='#f3ead8';g.font=`600 ${Math.min(24,W*.055)}px "Barlow Condensed",sans-serif`;g.fillText(TR.cap.a.toUpperCase(),cx,capY)}
  if(TR.quote){const a=fadeIO(TR.quote.t,2.6);g.globalAlpha=a;g.fillStyle='#f3ead8';g.font=`italic ${Math.min(22,W*.05)}px "Cormorant Garamond",Georgia,serif`;g.fillText('"'+TR.quote.a+'"',cx,capY-8);
    g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(14,W*.035)}px "Barlow Condensed",sans-serif`;g.fillText('— '+(CAST[TR.quote.who]?fillN(CAST[TR.quote.who].name):'').toUpperCase(),cx,capY+18)}
  if(TR.dom&&!TR.title){const t=TR.t-33.6;if(t>0&&t<6.5){const a=Math.min(1,t/.4)*Math.min(1,(6.5-t)/.6);g.globalAlpha=a;
    g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(16,W*.04)}px "Barlow Condensed",sans-serif`;g.fillText('D O M A I N   E X P A N S I O N',cx,bar+34);
    g.fillStyle='#ffffff';g.font=`700 ${Math.min(36,W*.08)}px "Barlow Condensed",Impact,sans-serif`;g.fillText('UNMEASURED SKY',cx,bar+70)}}
  if(TR.flash){g.globalAlpha=TR.flash*.55;g.fillStyle='#d8f6ff';g.fillRect(0,bar,W,H-bar*2)}
  if(TR.fade>0){TR.fade=Math.max(0,TR.fade-.05);g.globalAlpha=TR.fade;g.fillStyle='#000';g.fillRect(0,0,W,H)}
  if(TR.title){const t=TR.title,a=Math.min(1,t/.35);g.globalAlpha=Math.min(1,t/.6);g.fillStyle='#000';g.fillRect(0,0,W,H);
    g.globalAlpha=a;g.fillStyle='#f3ead8';const sc=1+Math.max(0,.4-t)*.6;g.save();g.translate(cx,H*.44);g.scale(sc,sc);g.font=`700 ${Math.min(76,W*.17)}px "Barlow Condensed",Impact,sans-serif`;g.fillText('MEASURED',0,0);g.restore();
    g.globalAlpha=Math.min(1,Math.max(0,t-1.2)/.6);g.fillStyle='#b9b0a0';g.font=`italic ${Math.min(22,W*.05)}px "Cormorant Garamond",Georgia,serif`;g.fillText('Your papers say negligible.',cx,H*.44+58);
    g.globalAlpha=Math.min(1,Math.max(0,t-2.6)/.6);g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(18,W*.042)}px "Barlow Condensed",sans-serif`;g.fillText('PROVE THEM RIGHT. OR DON\'T.',cx,H*.44+100)}
  g.restore();g.globalAlpha=1;
}
function endTrailer(){
  if(!TR)return;const real=TR.real;TR=null;atkHeld=false;joy.id=null;
  try{if(B&&B.S&&B.S.destroy)B.S.destroy()}catch(_){}
  B=null;P=real;document.body.classList.remove('trailer');show('trSkip',false);toTitle();
}
$('tTrl').addEventListener('click',()=>{au.init();au.sfx('select');playTrailer()});
$('trSkip').addEventListener('click',e=>{e.stopPropagation();endTrailer()});

/* ================= LOOP ================= */
let last=performance.now();
let tgFr=0;function loop(now){tgFr++;
  /* battery: menus and the title only need 30 frames a second (fights and story keep full speed) */
  if((mode==='hub'||mode==='title')&&now-last<30&&now>=last){requestAnimationFrame(loop);return}
  const raw=(now-last)/1000;const dt=Math.min(.05,raw);last=now;T+=dt;
  /* full detail always: the game never lowers quality on its own (Smooth mode in Settings is the player's choice only) */
  if(Q!==qTop()){Q=qTop();resize()}
  g.setTransform(DPR,0,0,DPR,0,0);
  g.fillStyle='#0e0f12';g.fillRect(0,0,W,H); // wipe every frame so an old frame can never show through
  try{
    if(mode==='title')drawTitle();
    else if(mode==='hub')drawHub();
    else if(mode==='scene'&&SC){updateScene(dt);drawScene()}
    else if(mode==='growth'&&GR){updateGrowth(dt);drawGrowth()}
    else if(mode==='cine'&&CN){updateCine(dt);drawCine()}
    else if(mode==='battle'&&B){updateBattle(dt);if(B)drawBattle()}
    if(mode==='trailer'&&TR)drawTitle();
    if(TR){updTrailer(dt);if(TR)drawTrailer()}
  }catch(e){if(warned++<8)console.error(e)}
  requestAnimationFrame(loop);
}
padSize();
toTitle();
requestAnimationFrame(loop);
ASC.eng={portImg,buzz,get SET(){return SET},bodyIcon,get P(){return P},get B(){return B},get SC(){return SC},get mode(){return mode},get T(){return T},CHAP,JOBS,CAST,BOSS,EN,ACTS,art,au,sheet,closeSheet,toast,esc,fillN,fmtT,chNum,startBattle,toHub,save,refreshHub,gainXP,bark,hitEnemy,ring,puff,fxT,addNum,banner,atk,maxHp,gearLv,lookOf,drawStill,hexA,POT_MAX,NAS_MAX,AW,AH,isOpen:()=>!$('sheet').classList.contains('hide')};hk('ready');
ASC.dbg={memTrim,fresh,startGrowth,openBag,get P(){return P},camK:()=>camK(),spawn,openCache,adR,mythOffer,gearDirty,useKit,kitPick,bark,hurt,asxMul,set P(v){P=v},get B(){return B},get SC(){return SC},get mode(){return mode},CHAP,JOBS,PITS,BOSS,CAST,dFloor,dMakeMods,bty,startChapter,startJob,startPit,toHub,gainXP,save,useSkill,win,compile,hitEnemy,kill,openUbers,ubFight,spawnPack,UBL,
  next:()=>{if(SC&&SC.wait==='line'){SC.typing=false;SC.shown=SC.full.length;tapScene()}else if(SC&&SC.wait==='card')$('card').click();else if(mode==='growth'&&GR){GR.ready=true;const d=GR.done;GR=null;d&&d()}else if(mode==='cine'&&CN)cineEnd()},trueRank,rmRun,rmSheet,rmOpen,cine:k=>{startCine(CINE[k]||k,()=>setMode('hub'))},cn:()=>CN&&{t:CN.t,ready:CN.ready}};
})();


