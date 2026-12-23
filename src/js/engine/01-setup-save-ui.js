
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
/* Dec 16 academy opening: new chapters (ids ka*, kb*) sit between the old ones; a chapter may set `ord` to say where.
   Old rules and old saves count only the old chapters (ids c1..c200): LGC(i) = how many old chapters come before index i.
   Players see chapter numbers by position inside their part (chLbl): Part One 1-114, Part Two starts again at 1. */
const ordOf=c=>c&&c.ord!=null?+c.ord:chNum(c);
CHAP.sort((a,b)=>ordOf(a)-ordOf(b));
const LGA=[];{let n=0;for(let i=0;i<=CHAP.length;i++){LGA.push(n);if(i<CHAP.length&&/^c\d+$/.test(CHAP[i].id))n++}}
const LGC=i=>LGA[Math.max(0,Math.min(LGA.length-1,i|0))];
const P2I=(()=>{const i=CHAP.findIndex(c=>c.id==='c101');return i<0?CHAP.length:i})();
const chLbl=c=>{const i=CHAP.indexOf(c);return i<0?chNum(c):i>=P2I?i-P2I+1:i+1};
/* label of old chapter n (c<n>) as players now see it */
const lgLbl=n=>{const c=CHAP.find(x=>x.id==='c'+n);return c?chLbl(c):n};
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
const ACTS=['','Act I · Negligible','Act II · Winter Term','Act III · Spring Draft','Act IV · Measured','Act V · Second Papers','Act VI · Walk-ins','Act VII · The Black Stone','Act VIII · Given','Act IX · Strangers','Act X · The First Shore','Act XI · The Deep','Act XII · Home Fires','Act XIII · The Siege','Act XIV · One Mote','Act XV · Undertow','Act XVI · Measured','Act XVII · White Sails','Act XVIII · The Audit','Act XIX · The White Road','Act XX · Kell','Act XXI · Hush','Act XXII · The Press','Act XXIII · Flood Year','Act XXIV · Tithe','Act XXV · Homeward','Act XXVI · Every Shore','Act XXVII · The Flower','Act XXVIII · The Asking'];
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
 lampless:{hp:90,dmg:15,spd:115,r:17,xp:22,gold:3,ai:'drain',s:1,draw:'wraith',rim:'#b8c2ff'},
 deepeel:{hp:60,dmg:12,spd:150,r:15,xp:16,gold:3,ai:'eel',s:1,draw:'wolf'},
 hollowling:{hp:70,dmg:13,spd:105,r:16,xp:18,gold:3,ai:'hollow',s:1,draw:'wraith'},
 siegemarine:{hp:110,dmg:16,spd:100,r:17,xp:22,gold:4,ai:'board',s:1.05,draw:'knight'},
 taker:{hp:200,dmg:22,spd:50,r:26,xp:32,gold:5,ai:'beam',s:1.3,draw:'golem'}
});
const AREA_DECOR={sewer:['puddle','crate','bones','lamp','pipe'],forest:['tree','grass','mushroom','rock'],court:['pillar','banner','grass','crate'],city:['lamp','crate','crack','barrel'],arena:['banner','torch','pillar'],mine:['rock','lamp','crate','puddle'],rift:['crack','rock','bones'],void:['crack','rock'],swamp:['lily','tree','mushroom','puddle'],tower:['pillar','chimney'],hall:['pillar','banner','torch'],
 docks:['barrel','rope','crate','lamp'],pit:['torch','cage','barrel'],office:['desk','ledger','pillar'],archive:['ledger','desk','pillar'],wall:['sandbag','torch','crack'],seam:['crack','rock','puddle'],market:['stall','crate','barrel','lamp'],basin:['puddle','crack','rock','barrel'],rooftop:['chimney','pipe','crate'],room:['crate','barrel'],clinic:['cot','crate']};
  Object.assign(AREA_DECOR,{ironship:['chains','barrel','rope','cagelamp'],calder:['weight','lamp','banner','pillar'],ironrow:['chains','crate','torch','barrel'],weighhouse:['pillar','weight','banner'],scaletower:['weight','pillar','cagelamp'],shaft:['cagelamp','rock','crack'],deep:['glass','puddle','glass'],siegewall:['sandbag','torch','crack','chains'],blackship:['chains','cage','cagelamp','rope'],hollow:['ash','crack','rock','ash'],epilogue:['lamp','sandbag','cagelamp']});
let AW=1000,AH=1300; // let: an outing makes the arena bigger for its trip (outings.js, startBattle q.out)

/* ---------- save / settings ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SKEY='msr.save';
const SET=Object.assign({sfx:true,mus:true,fast:false,light:true,smooth:false,ch:1},store.get('msr.set',{}));
/* full detail, always: no low-detail mode and no way to turn the lighting off (old saved settings are ignored) */
SET.smooth=false;SET.light=true;let LOWFX=0;const qTop=()=>QMAX,lowFx=()=>0;
let P=null;
/* world hooks: js/world.js (crew, chapter stars, rematches, journal, town, feats, Ren's lines, street events) */
const HK=ASC.hk=ASC.hk||{};function hk(n,a,b,c){const f=HK[n];if(typeof f==='function')try{return f(a,b,c)}catch(e){console.warn('hk',n,e)}}
function fresh(name){return{v:2,chv:3,name,lv:1,xp:0,tier:0,ch:0,cp:null,gold:0,sp:0,sk:{},w:0,a:0,pot:2,nas:1,nasGift:1,flags:{},knows:[],gd:{},gained:{},logs:[],pw:{},titles:[],jd:{},seenTut:0,inv:[],eq:{},mat:{},box:{},stall:null,ms:{},msf:{},ws:{},out:{},home:{},kp:{}}}
/* tidy a save: bad numbers, negative counts, broken or doubled items (a doubled item id is how dupes happen) */
/* saves from before the academy opening (no chv): P.ch counted old chapters only. Mid Act I (c1 done, c2-c6 not all
   done) starts again at the first academy chapter; later saves land right after the last old chapter they finished. */
/* chv 3 (Dec 22 story revamp): winter and spring term chapters (ids kw*, ks*) were added between the old ones. A chv 2 save's P.ch
   counted the chapter list without them; it moves to the same chapter by id, and the new ones before it show as "New". */
function migCh3(p){p.chv=3;const old=CHAP.filter(c=>!/^k[ws]\d/.test(c.id)),map=k=>{const c=old[k|0];return c?CHAP.indexOf(c):CHAP.length};
  const k=p.ch|0;if(k<=0)return;const was=p.ch;p.ch=map(k);if(p.ch!==was){p.flags=p.flags||{};p.flags.ka_new=1}/* chapters were rewritten, so a mid-chapter step number no longer points at the same moment: restart that chapter from its top */if(p.cp)p.cp=null}
function migCh(p){if(p.chv===3)return;if(p.chv===2){migCh3(p);return}const ix=id=>CHAP.findIndex(x=>x.id===id);if(ix('ka2')<0)return;p.chv=3;const k=p.ch|0;if(k<=0)return;
  if(k<=5){p.ch=ix('c1')+1;p.cp=null;return}
  let a=ix('c'+(k+1));if(a<0){a=ix('c'+k);if(a<0)return;a++}p.ch=a;p.flags=p.flags||{};p.flags.ka_new=1;
  if(p.cp){if(p.cp.ch===k&&ix('c'+(k+1))===p.ch)p.cp.ch=p.ch;else p.cp=null}}
function cleanSave(p){migCh(p);const n=(v,lo,hi)=>{v=+v;if(!isFinite(v))v=lo;return Math.min(hi,Math.max(lo,v))};
  p.gold=Math.floor(n(p.gold,0,1e9));p.xp=n(p.xp,0,1e12);p.lv=Math.floor(n(p.lv,1,MAXLV));p.tier=Math.floor(n(p.tier,0,99));p.ch=Math.floor(n(p.ch,0,9999));p.dust=Math.floor(n(p.dust,0,1e9));p.sp=Math.floor(n(p.sp,0,999));p.pot=Math.floor(n(p.pot,0,POT_MAX));p.nas=Math.floor(n(p.nas,0,NAS_MAX));
  /* revamp (Dec 2026): P.ms materials held and P.msf first finds (materials.js), P.ws workshop (crafting.js, kiln.js), P.out outings
     (outings.js), P.home home extras (home.js), P.kp keep-once boosts. Old saves start them empty. Their owners can add more
     checks with ASC.saveClean.push(function(p){...}); these run at the end of cleanSave. */
  for(const o of ['ws','out','home','kp']){const m=p[o];if(!m||typeof m!=='object'||Array.isArray(m))p[o]={}}
  for(const o of ['box','cm','mat','ms','msf']){const m=p[o];if(!m||typeof m!=='object'||Array.isArray(m)){p[o]={};continue}for(const k in m)m[k]=Math.floor(n(m[k],0,1e6))}
  // rarity runs 0-6 (6 = Unmeasured). Until Dec 21, 2026 this capped it at 5, so every reopen turned Unmeasured gear into
  // Mythical (the satchel then gave it a Mythical power, and the one-Unmeasured-worn rule no longer saw it). An item that
  // carries an Unmeasured power is always rarity 6, and loses the Mythical power that bug gave it.
  const seen=new Set(),byU={};p.inv=(Array.isArray(p.inv)?p.inv:[]).filter(x=>{if(!x||typeof x!=='object'||typeof x.u!=='string'||seen.has(x.u)||!Array.isArray(x.af))return false;seen.add(x.u);byU[x.u]=x;x.r=Math.floor(n(x.r,0,6));if(typeof x.um==='string'&&x.um){x.r=6;delete x.rl}x.lv=Math.floor(n(x.lv,1,999));x.t=Math.floor(n(x.t,0,10));return true});
  if(!p.eq||typeof p.eq!=='object')p.eq={};for(const k in p.eq)if(!seen.has(p.eq[k]))delete p.eq[k];
  // only one Unmeasured item worn: keep the first, the rest go back to the satchel
  let um=0;for(const k of Object.keys(p.eq)){const it=byU[p.eq[k]];if(it&&it.r>=6){if(um)delete p.eq[k];um=1}}
  for(const f of (ASC.saveClean||[]))try{f(p)}catch(e){console.warn('saveClean',e)}return p}
function load(){gearDirty();const s=store.get(SKEY,null);if(!s||typeof s!=='object'||!s.name)return null;const p=cleanSave(Object.assign(fresh(s.name),s,s.chv?{}:{chv:0}));if(p.eq&&p.eq.charm){if(!p.eq.amulet)p.eq.amulet=p.eq.charm;delete p.eq.charm}(p.inv||[]).forEach(x=>{if(x.s==='charm')x.s='amulet'});p.box=p.box||{};if(!s.nasGift){p.nasGift=1;p.nas=(s.nas||0)+2}if(ASC.loot&&ASC.loot.migrate)ASC.loot.migrate(p);return p}
function save(){if(TR)return;if(ASC.p3&&ASC.p3.on){ASC.p3.save();return} /* Part 3 (js/p3/) has its own lead and its own save */ if(P){P.at=Date.now();store.set(SKEY,P);pushCloud()}}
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
const chReq=c=>{const i=LGC(CHAP.indexOf(c)),r=(c&&c.req)||1;return /^c\d+$/.test(c&&c.id)&&i>=36?Math.max(r,Math.min(MAXLV,50+Math.round((i-35)*.8))):r};
let GBc=null,GBp=null;const NOG={atk:0,hp:0,crit:0,cdr:0,gold:0,xp:0,regen:0,boss:0};
const GB=()=>{if(GBc&&GBp===P)return GBc;GBp=P;GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);rnApply(GBc);return GBc};
function gearDirty(){GBc=null}
const maxHp=()=>Math.round((80+P.lv*12+P.tier*20+ARM[P.a].h+GB().hp)*(1+GB().mhp/100)*rnMul());
const atk=()=>Math.round((8+P.lv*1.6+P.tier*2+WEAP[P.w].a+GB().atk)*(P.flags&&P.flags.drills?1.05:1)*rnMul());
const skLv=id=>P.sk[id]||1;
/* XP follows the story (Dec 16, 2026). Fights pay about a tenth of what they used to (XP_FIGHT, below level 100),
   and every bit of XP slows down hard once you're at the level the NEXT chapter needs (xpGap). Under it you get a
   small catch-up boost. Past 100 the same brake runs on Renown, against the next Part Two chapter's Renown gate.
   Nobody loses levels: a save that is already ahead just gains very little until the story catches up. */
const XP_FIGHT=.13;let XPL=0;
function xpGoal(){const i=(P.ch|0)+1;return i<CHAP.length?chReq(CHAP[i]):MAXLV}
function rnGoal(){return Math.max(0,Math.floor((LGC(P.ch)+2-100)*.8))+2}
const xpGap=g=>g<=-4?1.7:g<=-2?1.35:g<0?1.1:g===0?.4:g===1?.2:.06;
function gainXP(n){const ups=[];let raw=Math.max(0,+n||0),got=0,r=0;
  /* the brake is checked again after every level (or Renown) gained, so one huge payout can't jump past the story */
  for(let k=0;k<500;k++){const lvl=P.lv<MAXLV,cost=lvl?need(P.lv):rnNeed();
    if(P.xp<cost){if(raw<=0)break;const f=lvl?xpGap(P.lv-xpGoal()):xpGap((P.rn||0)-rnGoal()),room=cost-P.xp;if(raw*f<room){P.xp+=raw*f;got+=raw*f;raw=0;break}raw-=room/f;got+=room;P.xp=cost}
    P.xp-=cost;if(lvl){P.lv++;P.sp++;ups.push(P.lv)}else{P.rn=(P.rn||0)+1;r++;gearDirty()}}
  P.xp=Math.round(P.xp);XPL=Math.round(got);
  if(ups.length)hk('lvup',ups);if(r){au.sfx('rankup');setTimeout(()=>toast(fmt(DT.rnUp,{n:P.rn})),ups.length?1600:200)}return ups}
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
const show=(id,on)=>{const r=$(id).classList.toggle('hide',!on);if(id==='choice')document.body.classList.toggle('choosing',!!on);return r};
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

