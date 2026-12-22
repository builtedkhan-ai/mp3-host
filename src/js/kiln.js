/* kiln.js: the Unkept Kiln tab (revamp job 6, Dec 2026). No story in here.
   - Crafting all 14 Unmeasured items: the 7 that drop and 7 craft-only ones (loot.js UM, powers in engine/06).
   - Unkept light: +3 for salvaging an Unmeasured item, +1 for the first Brutal win over each story boss, +1 for the
     weekly Open Tally, a small chance from a lord on a place's hardest level. Deep-touched spots belong to outings.
   - Wild Core, Fire again (reroll), Masterwork (+20% to a kiln-made item's power), station levels 1-3.
   - The Kiln opens once chapter c28 is finished (the story pass puts its scene there), or P.ws.open.kiln=1.
   Save: P.ws.kiln (open), P.ws.lv.kiln, P.ws.pat {umKey:1} patterns handed over, P.ws.ulb {bossId:1} Brutal lights paid.
   Items: it.kc = made at the Kiln, it.mw = Masterwork. Craft-only patterns are read from P.out.lords[lordId].
   Art: painted icons from "Painterly Spell Icons" by J. W. Bjerk (eleazzaar), CC-BY 3.0, opengameart.org. Nothing is drawn. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
const E=()=>ASC.eng,L=()=>ASC.loot,M=()=>ASC.mats,C=()=>ASC.craft;
const P=()=>{const e=E();return e&&e.P};
const W=()=>{const p=P();if(!p)return null;if(!p.ws||!p.ws.lv)C()&&C().known&&C().stOpen('bench');return p.ws||null};
const UC='#9ef3ff';
const es=s=>{const e=E();return e&&e.esc?e.esc(s):String(s)};
const fmt=n=>Math.round(n).toLocaleString('en-US');

/* which lord's trophy each item takes; for craft-only ones it is also where the pattern is hidden */
const LORD={sky:'shrike',hands:'clog',tithe:'lurker',clear:'bristle',tide:'pincer',beyond:'bristle',blank:'clog',
  root:'bristle',culvert:'clog',echo:'pincer',night:'shrike',mist:'lurker',thorn:'slag',rime:'rime'};
const ORDER=['sky','hands','tithe','clear','tide','beyond','blank','root','thorn','mist','night','culvert','rime','echo'];
const SLN={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',amulet:'Amulet'};
const isCo=k=>!!(L().UM[k]&&L().UM[k].co);

/* ---------- painted icons for the 7 craft-only items (one strip, same order as ICO) ---------- */
const ICO=['root','thorn','mist','night','culvert','rime','echo'];
const AT="@asset:img/kiln/um-icons.webp";
const art=new Image();art.src=AT;
function patchIcons(){const g=ASC.gi;if(!g||g._kiln)return;g._kiln=1;
  const st=document.createElement('style');st.textContent='.gt i.iak{width:100%;height:100%;border-radius:calc(var(--gs,46px)*.14);background-image:url("'+AT+'");background-repeat:no-repeat;background-size:700% 100%}';document.head.appendChild(st);
  const ix=it=>it&&it.um?ICO.indexOf(it.um):-1;
  const tile=g.tile,pic=g.pic,draw=g.draw;
  g.tile=(it,sz)=>{const i=ix(it);return i<0?tile(it,sz):tileUm(i,sz)};
  g.pic=it=>{const i=ix(it);return i<0?pic(it):{umk:i}};
  g.draw=(cx,h,x,y,s,al)=>{const i=h&&h.umk!=null?h.umk:ix(h);if(i<0)return draw(cx,h,x,y,s,al);
    if(!art.complete||!art.naturalWidth)return false;const a=cx.globalAlpha;if(al!=null)cx.globalAlpha=a*al;cx.drawImage(art,i*128,0,128,128,x-s/2,y-s/2,s,s);cx.globalAlpha=a;return true}}
const tileUm=(i,sz)=>'<span class="gt r6" style="--c:'+UC+';--c3:'+UC+'40;--c6:'+UC+'99'+(sz?';--gs:'+sz+'px':'')+'"><i class="iak" style="background-position:'+(i/6*100).toFixed(3)+'% 0"></i></span>';
function umTile(k,sz){const i=ICO.indexOf(k);if(i>=0)return tileUm(i,sz);const g=ASC.gi;return g?g.tile({um:k,s:L().UM[k].s,r:6,b:0,af:[]},sz):''}

/* ---------- materials: the Wild Core ---------- */
function addCore(){const m=M();if(m&&!m.M.wild_core)m.M.wild_core={id:'wild_core',n:'Wild Core',k:'trophy',g:5,pl:[],wh:'Made at the Unkept Kiln from the rare find of each of the 5 early places',tr:null,ic:'crystal-cluster',pr:0}}
const cnt=id=>M()?M().count(id):0;
const rares=()=>{const m=M();return m.EARLY5.map(l=>(m.PLMATS[m.LORDS[l].pl]||[]).find(id=>m.M[id].rare)).filter(Boolean)};

/* ---------- open, level, patterns ---------- */
const chIx=id=>{const e=E();return e&&e.CHAP?e.CHAP.findIndex(c=>c.id===id):-1};
function opened(){const p=P(),w=W();if(!p||!w)return false;if(w.kiln||(w.open&&w.open.kiln))return true;const i=chIx('c28');return i>=0&&(p.ch|0)>i}
function checkOpen(say){const w=W();if(!w||w.kiln||!opened())return;w.kiln=1;const e=E();e.save();if(say)e.toast('The Unkept Kiln is open. Find it in the Workshop.')}
const lvl=()=>{const w=W();return Math.max(1,Math.min(3,(w&&w.lv&&w.lv.kiln)|0||1))};
const UPG=[null,null,{need:[['b_brass',8],['b_mythril',4]],sh:1.5,t:'Makes Wild Cores and the 7 craft-only items.'},{need:[['b_adam',6],['o_heart',1]],sh:2.5,t:'Masterwork.'}];
function known(k){const p=P(),w=W();if(!p||!w)return false;if(w.pat&&w.pat[k])return true;
  /* craft-only: beat the lord of its place, or open the Unkept pattern in a hidden spot there (outings sets P.out.pat) */
  if(isCo(k))return !!(p.out&&((p.out.lords&&p.out.lords[LORD[k]])||(p.out.pat&&p.out.pat[M().LORDS[LORD[k]].pl])));
  return !!(p.found&&p.found['u_'+k])||((w.study&&w.study['u_'+k])|0)>=100}
function placeName(k){const m=M(),pl=m.LORDS[LORD[k]].pl;return m.PLACES[pl].later&&!m.placeSeen(pl)?'a later place':m.PLACES[pl].n}
const lordName=k=>{const m=M(),l=m.LORDS[LORD[k]];return m.PLACES[l.pl].later&&!m.placeSeen(l.pl)?'its lord':l.n};

/* ---------- Unkept light ---------- */
function light(n,why){const m=M();if(!m||!P())return 0;m.add('ul',n);if(why)E().toast('+'+n+' Unkept light · '+why);return n}
(ASC.onSalvage=ASC.onSalvage||[]).push(it=>{if(!it||!it.um)return '';light(3);return ' +3 Unkept light.'});
function wrapLords(){const m=M();if(!m||m._kiln)return;m._kiln=1;const old=m.lordDrop;
  m.lordDrop=(id,o)=>{const out=old(id,o);if(o&&o.hard&&opened()&&Math.random()<.1)out.push(['ul',1]);return out}}
/* first Brutal win over each story boss (a boss with a chase item): paid when the fight is won */
let brutalKills=[];
function chain(nm,f,join){const old=HK[nm];HK[nm]=function(a,b,c){let r1,r2;if(typeof old==='function'){try{r1=old(a,b,c)}catch(err){console.warn('hk',nm,err)}}
  try{r2=f(a,b,c)}catch(err){console.warn('kiln',nm,err)}return join?(r1||'')+(r2||''):(r1!==undefined?r1:r2)}}
chain('battle',()=>{brutalKills=[]});
chain('kill',e=>{const B=E().B,S=E().SET;if(!e||!e.boss||!e.id||!B||!B.ad||(B.q&&(B.q.uber||/^wk/.test(B.q.id||'')))||!S||S.ch!==2)return;
  if(L().BSIG&&L().BSIG[e.id])brutalKills.push(e.id)});
chain('end',won=>{const w=W(),list=brutalKills;brutalKills=[];if(!won||!w||!list.length||!opened())return '';w.ulb=w.ulb||{};
  let n=0;for(const id of list)if(!w.ulb[id]){w.ulb[id]=1;n++}if(!n)return '';light(n);
  return '<div class="mtres"><b>Unkept light</b> <span style="color:'+UC+'">×'+n+'</span><small>First Brutal win over this boss</small></div>'},true);
function tally(){if(opened())light(1,'Open Tally')}

/* ---------- crafting ---------- */
const cost=k=>({ul:isCo(k)?8:5,core:isCo(k)?1:0,sh:isCo(k)?4.6:4,tr:M().LORDS[LORD[k]].tr[0],trn:3});
const fee=sh=>C()?C().fee(sh):0;
const worn=()=>new Set(Object.values((P()&&P().eq)||{}));
const pieces=k=>{const sl=L().UM[k].s,w=worn();return P().inv.filter(it=>it&&it.s===sl&&it.r>=4&&!it.um&&!it.tr&&!it.lk&&!w.has(it.u)).sort((a,b)=>a.r-b.r||a.lv-b.lv)};
const INV_MAX=120;
function canMake(k,piece){const p=P(),c=cost(k);return known(k)&&(!c.core||lvl()>=2)&&cnt('ul')>=c.ul&&cnt(c.tr)>=c.trn&&cnt('wild_core')>=c.core&&p.gold>=fee(c.sh)&&!!piece&&p.inv.length<=INV_MAX}
function make(k,pieceU){const p=P(),l=L(),e=E(),piece=pieces(k).find(x=>x.u===pieceU);if(!canMake(k,piece))return null;const c=cost(k),m=M();
  p.gold-=fee(c.sh);m.take('ul',c.ul);m.take(c.tr,c.trn);if(c.core)m.take('wild_core',c.core);
  p.inv.splice(p.inv.indexOf(piece),1);
  const types=Object.keys(l.TAB),it=l.makeItem(types[Math.floor(Math.random()*types.length)],null,6,C().gl(),null,'u_'+k);it.kc=1;
  p.inv.push(it);l.seen(p,it);const w=W();w.made=(w.made|0)+1;e.save();e.refreshHub();return {it,piece}}
/* the moment: a comic page, then the Unmeasured drop cinematic */
function moment(it,piece,done){const X=ASC.cx,g=ASC.gi,l=L();const end=()=>{try{done&&done()}catch(err){console.warn(err)}};
  if(!X||X.off){end();return}
  try{const drop=()=>{X.drop({r:6,name:l.name(it),col:l.col(it),icon:g?g.pic(it):null,line:(SLN[it.s]||'Gear')+' · level '+it.lv});end()};
    X.panels([{bg:'hub',grade:'night',cap:'The old piece goes into the Kiln.',item:g?{icon:g.pic(piece),col:l.col(piece)}:null,col:'#c9a45e',cam:'in',fx:['dust','glow']},
      {bg:'hub',grade:'dark',cap:'Unkept light pours in.',fx:['burst','lines','glow'],col:UC,cam:'shake',sfxw:'FWOOM',sfxc:UC,px:.5,py:.55},
      {bg:'hub',grade:'night',cap:'Out comes something nobody measured.',item:g?{icon:g.pic(it),col:UC}:null,col:UC,ix:.5,iy:.5,cam:'out',fx:['light','sparks','glow'],px:.5,py:.5}],drop)}
  catch(err){console.warn('kiln cx',err);end()}}
function makeCore(){const p=P(),r=rares(),c=fee(.5);if(lvl()<2||!r.every(id=>cnt(id)>=1)||p.gold<c)return false;p.gold-=c;r.forEach(id=>M().take(id,1));M().add('wild_core',1);E().save();return true}
function reroll(u){const p=P(),it=p.inv.find(x=>x.u===u),l=L();if(!it||!it.um||!l.canCraft(it)||cnt('ul')<2)return false;M().take('ul',2);l.rerollNums(it);E().save();E().refreshHub();return true}
const MW_NEED=()=>[['o_heart',1],['wild_core',1],['ul',5]];
function master(u){const p=P(),it=p.inv.find(x=>x.u===u),c=fee(2);if(!it||!it.um||!it.kc||it.mw||lvl()<3||p.gold<c||!MW_NEED().every(([id,n])=>cnt(id)>=n))return false;
  p.gold-=c;MW_NEED().forEach(([id,n])=>M().take(id,n));it.mw=1;E().save();E().refreshHub();return true}
function levelUp(){const w=W(),n=lvl()+1,u=UPG[n],p=P();if(!u)return false;const c=fee(u.sh);if(p.gold<c||!u.need.every(([id,k])=>cnt(id)>=k))return false;
  p.gold-=c;u.need.forEach(([id,k])=>M().take(id,k));w.lv.kiln=n;E().save();return true}

/* ---------- the tab ---------- */
const S={sel:null,piece:null,arm:null};
const SRC='Unkept light comes from cyan spots deep in the places outside the city (bring a Lantern), breaking an Unmeasured item, your first Brutal win over a story boss, the weekly Open Tally and lords on their hardest level.';
const canGo=k=>!!(ASC.out&&ASC.out.open&&M().placeOpen(M().LORDS[LORD[k]].pl));
const ic=(id,c)=>'<i class="wsic" style="--mi:'+M().icon(M().icOf(id))+';--c:'+(c||M().col(id))+'"></i>';
const row=(icon,label,val,ok)=>'<div class="klrow">'+icon+'<span>'+label+'</span><b class="'+(ok?'ok':'no')+'">'+val+'</b></div>';
const matRow=(id,n)=>row(ic(id),es(M().name(id)),Math.min(cnt(id),999)+' / '+n,cnt(id)>=n);
const coinRow=c=>row('<i class="wsic" style="--mi:var(--gi-coin);--c:#e8c77a"></i>','Coin',fmt(c),P().gold>=c);
function itemRow(it,attr,on,sub){const l=L();return '<button class="klit'+(on?' on':'')+'" '+attr+'="'+es(it.u)+'">'+(ASC.gi?ASC.gi.tile(it,40):'')+'<span><b style="color:'+l.col(it)+'">'+es(l.name(it))+'</b><small>'+(sub||(l.rname(it)+' · level '+it.lv))+'</small></span></button>'}

function makeHtml(){const l=L();let h='<div class="klg">'+ORDER.map(k=>{const u=l.UM[k],kn=known(k);
    return '<button class="klt'+(S.sel===k?' on':'')+(kn?'':' lk')+'" data-klk="'+k+'">'+umTile(k,48)+(kn?'':'<em>?</em>')+'<small>'+es(u.n)+'</small></button>'}).join('')+'</div>';
  const k=S.sel;if(!k)return h+'<p class="wsdim">Tap an item to see what it takes. You can wear only one Unmeasured item.</p><p class="wsdim">'+SRC+'</p>';
  const u=l.UM[k],c=cost(k),kn=known(k),p=P(),list=pieces(k);
  if(S.piece&&!list.some(x=>x.u===S.piece))S.piece=null;
  const where=isCo(k)?(kn?'Pattern found in '+placeName(k):'Pattern hidden in '+placeName(k)):(kn?'Pattern learned':'Pattern not learned');
  h+='<div class="klcard"><div class="klring">'+umTile(k,104)+'</div><h3>'+es(u.n)+'</h3><small class="klsub">Unmeasured · '+SLN[u.s]+' · '+es(where)+'</small><p>'+es(u.d)+'</p>';
  if(!kn)return h+'<div class="note">'+(isCo(k)?'Beat '+es(lordName(k))+' in '+es(placeName(k))+', or find the Unkept pattern hidden there.':'Find one from a boss, or Study it at the Forge, to learn it.')+'</div></div>';
  h+='<div class="klreq">'+matRow('ul',c.ul)+row('<i class="wsic" style="--mi:var(--gi-bag);--c:#ffa53a"></i>','A Legendary or better '+SLN[u.s].toLowerCase()+' (used up)',S.piece?'Picked':list.length?'Pick one':'None',!!S.piece)+matRow(c.tr,c.trn)+(c.core?matRow('wild_core',1):'')+coinRow(fee(c.sh))+'</div>';
  if(list.length)h+='<div class="klpick">'+list.map(it=>itemRow(it,'data-klp',S.piece===it.u)).join('')+'</div>';
  const piece=list.find(x=>x.u===S.piece);
  let need='';
  if(c.core&&lvl()<2)need='Needs Kiln level 2';else if(cnt('ul')<c.ul)need='Need '+(c.ul-cnt('ul'))+' more Unkept light';
  else if(!list.length)need='No '+SLN[u.s].toLowerCase()+' to use';else if(!piece)need='Pick a '+SLN[u.s].toLowerCase();
  else if(cnt(c.tr)<c.trn)need='Need '+(c.trn-cnt(c.tr))+' more '+M().name(c.tr);else if(c.core&&!cnt('wild_core'))need='Need a Wild Core';
  else if(p.gold<fee(c.sh))need='Not enough coin';
  const armed=S.arm==='mk:'+k+':'+S.piece;
  h+='<button class="btn p klgo" data-klc="'+k+'"'+(need?' disabled':'')+'>'+es(need||(armed?'Tap again: '+l.name(piece)+' is used up':'Fire the Kiln'))+'</button>';
  if(need&&cnt(c.tr)<c.trn&&canGo(k))h+='<button class="btn klgo" data-klout="1">'+es(c.trn-cnt(c.tr))+' more from '+es(placeName(k))+' · go out of the city</button>';
  return h+'<p class="wsdim">You can wear only one Unmeasured item.</p></div>'}

function coreHtml(){if(lvl()<2)return '<div class="note">Kiln level 2 makes Wild Cores.</div>';const r=rares(),c=fee(.5),ok=r.every(id=>cnt(id)>=1)&&P().gold>=c;
  return '<div class="klcard"><div class="klring">'+'<i class="klbig" style="--mi:'+M().icon('crystal-cluster')+'"></i></div><h3>Wild Core</h3><small class="klsub">You have '+cnt('wild_core')+'</small><p>One rare find from each of the 5 early places. The craft-only items and Masterwork need it.</p><div class="klreq">'+
    r.map(id=>matRow(id,1)).join('')+coinRow(c)+'</div><button class="btn p klgo" data-klcore="1"'+(ok?'':' disabled')+'>Make a Wild Core</button></div>'}

const umItems=f=>P().inv.filter(it=>it&&it.um&&L().UM[it.um]&&f(it));
function againHtml(){const list=umItems(it=>L().canCraft(it));
  let h='<p class="wsdim">Spend 2 Unkept light to roll the numbers of an Unmeasured item again. The bonuses stay the same.</p><div class="klreq">'+matRow('ul',2)+'</div>';
  if(!list.length)return h+'<div class="note">No Unmeasured item in your satchel.</div>';
  return h+'<div class="klpick">'+list.map(it=>itemRow(it,'data-klr',false,S.arm==='rr:'+it.u?'Tap again to reroll: the old numbers are lost':L().statText(it))).join('')+'</div>'}
function masterHtml(){if(lvl()<3)return '<div class="note">Kiln level 3 makes a Masterwork.</div>';const list=umItems(it=>it.kc&&!it.mw),c=fee(2),ok=MW_NEED().every(([id,n])=>cnt(id)>=n)&&P().gold>=c;
  let h='<p class="wsdim">Raise one item you made here: its Unmeasured power gets 20% stronger. Once per item.</p><div class="klreq">'+MW_NEED().map(([id,n])=>matRow(id,n)).join('')+coinRow(c)+'</div>';
  if(!list.length)return h+'<div class="note">Make an Unmeasured item at the Kiln first.</div>';
  return h+'<div class="klpick">'+list.map(it=>itemRow(it,'data-klm',false,ok?(S.arm==='mw:'+it.u?'Tap again for Masterwork':'Tap to make it a Masterwork'):'Need the materials above')).join('')+'</div>'}
function upHtml(){const n=lvl()+1,u=UPG[n];if(!u)return '<div class="note">The Kiln is at level 3.</div>';const c=fee(u.sh),ok=u.need.every(([id,k])=>cnt(id)>=k)&&P().gold>=c;
  return '<div class="klcard"><h3>Level '+n+'</h3><p>'+es(u.t)+'</p><div class="klreq">'+u.need.map(([id,k])=>matRow(id,k)).join('')+coinRow(c)+'</div><button class="btn p klgo" data-klup="1"'+(ok?'':' disabled')+'>Level up the Kiln</button></div>'}

const sub=()=>{const c=C();return (c&&c._S.sub.kiln)||'make'};
function tab(){const t=sub();addCore();
  const h='<div class="kl"><div class="klchips"><span style="--c:'+UC+'">'+ic('ul',UC)+'<b>'+cnt('ul')+'</b> Unkept light</span><span style="--c:#ff4f7b">'+ic('wild_core','#ff4f7b')+'<b>'+cnt('wild_core')+'</b> Wild Core</span><span>Kiln level <b>'+lvl()+'</b></span></div>';
  return h+(t==='core'?coreHtml():t==='again'?againHtml():t==='master'?masterHtml():t==='up'?upHtml():makeHtml())+'</div>'}
function bind(b,re){const e=E(),on=(sel,f)=>b.querySelectorAll(sel).forEach(x=>x.addEventListener('click',ev=>{ev.stopPropagation();f(x)}));
  const done=(ok,msg)=>{if(ok){e.au.sfx('unlock');if(msg)e.toast(msg)}else e.au.sfx('deny');re()};
  on('[data-klk]',x=>{S.sel=S.sel===x.dataset.klk?null:x.dataset.klk;S.piece=null;S.arm=null;e.au.sfx('ui');re();
    const c=S.sel&&document.querySelector('#shB .klcard');if(c)c.scrollIntoView({block:'start',behavior:'smooth'})});
  on('[data-klp]',x=>{S.piece=x.dataset.klp;S.arm=null;e.au.sfx('select');re()});
  on('[data-klc]',x=>{const k=x.dataset.klc,a='mk:'+k+':'+S.piece;if(S.arm!==a){S.arm=a;e.au.sfx('select');re();return}S.arm=null;
    const r=make(k,S.piece);if(!r){done(false);return}S.piece=null;e.au.sfx('rankup');re();moment(r.it,r.piece,()=>e.toast('Made: '+L().name(r.it)+'. It\'s in your satchel.'))});
  on('[data-klcore]',()=>done(makeCore(),'Made a Wild Core'));
  on('[data-klr]',x=>{const u=x.dataset.klr,a='rr:'+u;if(cnt('ul')<2){done(false);return}if(S.arm!==a){S.arm=a;e.au.sfx('select');re();return}S.arm=null;done(reroll(u),'Fired again. New numbers.')});
  on('[data-klm]',x=>{const u=x.dataset.klm,a='mw:'+u;if(S.arm!==a){S.arm=a;e.au.sfx('select');re();return}S.arm=null;done(master(u),'Masterwork made')});
  on('[data-klup]',()=>done(levelUp(),'The Kiln is stronger'));
  on('[data-klout]',()=>{if(ASC.out&&ASC.out.open){e.closeSheet();ASC.out.open()}})}

/* ---------- wire-up ---------- */
addCore();
if(C())C().STN.kiln.sub=[['make','Craft'],['core','Wild Core'],['again','Fire again'],['master','Masterwork'],['up','Level up']];
function wire(){patchIcons();addCore();wrapLords()}
wire();
const prevHub=HK.hub;HK.hub=function(){if(prevHub)try{prevHub()}catch(err){console.warn(err)}try{wire();checkOpen(true)}catch(err){console.warn('kiln hub',err)}};
(ASC.saveClean=ASC.saveClean||[]).push(p=>{const w=p.ws;if(w){if(w.lv)w.lv.kiln=Math.max(1,Math.min(3,w.lv.kiln|0||1));for(const k of ['pat','ulb'])if(!w[k]||typeof w[k]!=='object')w[k]={}}
  if(Array.isArray(p.inv))for(const it of p.inv){if(!it||typeof it!=='object')continue;if(it.mw&&!(it.um&&it.kc))delete it.mw}});
(ASC.credits=ASC.credits||[]).push({t:'Unkept Kiln',d:'The Kiln item paintings are from "Painterly Spell Icons" by J. W. Bjerk (eleazzaar), CC BY 3.0. The bramble roots and thorns are from a sprite by Julien Jorge (Plee the Bear), CC BY-SA 3.0. Cropped and resized only.',s:'opengameart.org/content/painterly-spell-icons-part-1 · opengameart.org/content/bramble'});

ASC.kiln={tab,bind,opened,checkOpen,known,light,tally,learn:k=>{const w=W();if(w&&L().UM[k]){w.pat=w.pat||{};w.pat[k]=1;return true}return false},
  LORD,ORDER,cost,pieces,make,makeCore,reroll,master,levelUp,level:lvl,moment,_S:S};
})();
