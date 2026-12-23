/* MEASURED — phone helpers.
   1. Install: a button on the title screen that shows how to put the game on the Home Screen (iPhone steps,
      or the real install prompt on Android), and how to bring a Safari save into the app.
   2. Backup: a save file the player keeps in iCloud Drive / Files / Google Drive (Settings > Backup), a quiet
      reminder after chapters, a spare copy of the save in IndexedDB, and asking the browser to keep storage.
   3. First-time tips: a short coach in the very first fight and a quick tour of Lantern Row.
   Talks to engine.js only through ASC.eng (read access), ASC.dbg (to clear the live save) and ASC.hk (hooks).
   Player-facing text: short, simple, casual. */
(function(){
'use strict';
const ASC=window.ASC||{},E=ASC.eng,HK=ASC.hk;
if(!E||!HK)return;
const $=id=>document.getElementById(id);
const esc=E.esc;
const SKEY='msr.save',PH='msr.phone';
const isApp=()=>{try{return !!(navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches)}catch(e){return false}};
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const ph=()=>ls.get(PH,{})||{};
const phSet=(k,v)=>{const o=ph();o[k]=v;ls.set(PH,o)};
const sfx=n=>{try{E.au.sfx(n)}catch(e){}};
/* add to a hook without replacing what world.js put there */
function on(n,f){const o=HK[n];HK[n]=function(a,b,c){const r=o?o(a,b,c):undefined;try{f(a,b,c)}catch(e){console.warn('phone',n,e)}return r}}

/* ===================== SAVE HELPERS ===================== */
const code=sv=>'MSR1:'+btoa(unescape(encodeURIComponent(JSON.stringify(sv))));
function parse(txt){txt=String(txt||'').trim();
  try{const i=txt.replace(/\s+/g,'').indexOf('MSR1:');if(i>=0){const raw=txt.replace(/\s+/g,'');return JSON.parse(decodeURIComponent(escape(atob(raw.slice(i+5)))))}}catch(e){return null}
  try{const o=JSON.parse(txt);if(o&&o.game==='measured'&&o.save)return o.save;return o}catch(e){return null}}
const valid=sv=>!!(sv&&typeof sv==='object'&&sv.name&&typeof sv.name==='string'&&Array.isArray(sv.inv||[]));
function curSave(){try{if(E.P)E.save()}catch(e){}return ls.get(SKEY,null)}
/* replace the save and restart the page on the title screen (the live game is cleared first so it can't save over it) */
function useSave(sv){sv.at=Date.now();try{ASC.dbg.P=null}catch(e){}
  if(!ls.set(SKEY,sv)){E.toast('Could not write the save. Phone storage is full?',3500);return}
  idbPut(sv);sfx('rankup');phSet('restored',sv.name);setTimeout(()=>location.reload(),350)}

/* spare copy in IndexedDB: survives a localStorage write failure (it has a much bigger limit) */
let idb=null;
function idbOpen(){if(idb)return idb;idb=new Promise((ok,no)=>{try{const r=indexedDB.open('measured',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});idb.catch(()=>{});return idb}
function idbPut(sv){idbOpen().then(db=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put({at:Date.now(),save:sv},'save')}).catch(()=>{})}
function idbGet(){return idbOpen().then(db=>new Promise(ok=>{const r=db.transaction('kv').objectStore('kv').get('save');r.onsuccess=()=>ok(r.result||null);r.onerror=()=>ok(null)})).catch(()=>null)}
function idbDel(){idbOpen().then(db=>{db.transaction('kv','readwrite').objectStore('kv').delete('save')}).catch(()=>{})}
/* Erase save in Settings must clear the spare copy too (second tap on the button is the real erase) */
document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('#stE');if(t&&t.dataset.s)idbDel()},true);
let lastIdb=0;
function spare(){const now=Date.now();if(now-lastIdb<60000)return;lastIdb=now;const sv=ls.get(SKEY,null);if(valid(sv))idbPut(sv)}
/* the browser may clear site storage when space is low; this asks it not to (Home Screen apps get it most easily) */
function persist(){try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist().catch(()=>{})}).catch(()=>{})}catch(e){}}

/* if the normal save is gone but the spare copy is still here, bring it back */
idbGet().then(r=>{const loc=ls.get(SKEY,null);if(!r||!valid(r.save))return;
  if(!valid(loc)){ls.set(SKEY,r.save);const c=$('tCont');if(c)c.classList.remove('hide');E.toast('Your save was brought back from the spare copy.',3500)}});
{const rs=ph().restored;if(rs){phSet('restored',0);setTimeout(()=>E.toast('Save loaded: '+rs+'. Tap Continue.',3500),600)}}

/* ===================== BACKUP FILE ===================== */
function fileName(sv){const d=new Date(),p=n=>String(n).padStart(2,'0');
  return 'measured-'+String(sv.name||'save').replace(/[^\w-]+/g,'')+'-lv'+(sv.lv||1)+'-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'.json'}
async function backupOut(msg){const sv=curSave();if(!valid(sv)){E.toast('No save yet. Start a game first.');return}
  const body=JSON.stringify({game:'measured',v:1,at:Date.now(),name:sv.name,lv:sv.lv,ch:sv.ch,save:ASC.p3?ASC.p3.pack(sv):sv});
  const name=fileName(sv);let f=null;try{f=new File([body],name,{type:'application/json'})}catch(e){}
  const done=()=>{phSet('bkAt',Date.now());if(msg)msg.textContent='Saved. Keep it in iCloud Drive or Files.';sfx('unlock')};
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f],title:'Measured save'});done();return}
    catch(e){if(e&&e.name==='AbortError'){if(msg)msg.textContent='Not saved. Try again when you are ready.';return}}}
  try{const u=URL.createObjectURL(new Blob([body],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done()}
  catch(e){if(msg)msg.textContent='This browser can\'t save files. Use Save code instead.'}}
function backupIn(msg,btn){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json,text/plain,.txt';
  inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();
    r.onload=()=>{const sv=parse(r.result);if(!valid(sv)){if(msg)msg.textContent='That file is not a Measured save.';sfx('deny');return}
      const cur=ls.get(SKEY,null);
      if(valid(cur)&&btn&&!btn.dataset.sure){btn.dataset.sure=1;btn.textContent='Replace?';if(msg)msg.textContent='This replaces '+esc(cur.name)+' (Lv '+(cur.lv||1)+') with '+esc(sv.name)+' (Lv '+(sv.lv||1)+'). Tap Replace, then pick the file again.';return}
      if(ASC.p3)ASC.p3.unpack(sv);useSave(sv)};
    r.readAsText(f)};
  inp.click()}
const ago=t=>{if(!t)return 'never';const d=Math.floor((Date.now()-t)/864e5);return d<1?'today':d===1?'yesterday':d+' days ago'};
function backupCard(){return `<div class="card" id="phBk"><div class="tx"><b>Backup</b><small>Keep a save file in iCloud Drive or Files. If the phone ever clears the game, load it back. Last backup: ${ago(ph().bkAt)}.</small><small id="phBkM" style="color:#9fe0ff"></small></div><div class="bcol"><button class="btn p" id="phBkS">Save file</button><button class="btn" id="phBkL">Load file</button></div></div>`+
  `<div class="card" id="phTips"><div class="tx"><b>Tips</b><small>See the first-time tips again.</small></div><button class="btn" id="phTipB">Show</button></div>`+
  (isApp()?'':`<div class="card"><div class="tx"><b>Install</b><small>Put the game on your Home Screen. Full screen, its own icon, works offline.</small></div><button class="btn" id="phInsB">How</button></div>`)}
function bindBackup(b){const m=b.querySelector('#phBkM');
  b.querySelector('#phBkS').addEventListener('click',()=>{sfx('ui');backupOut(m)});
  const l=b.querySelector('#phBkL');l.addEventListener('click',()=>{sfx('ui');backupIn(m,l)});
  b.querySelector('#phTipB').addEventListener('click',()=>{const P=E.P;if(P){P.flags=P.flags||{};P.flags.tutF=0;P.flags.tutH=0;P.flags.tutPot=0;P.flags.tutAll=1;E.save()}sfx('select');E.closeSheet();E.toast('Tips are back on.');if(E.mode==='hub')setTimeout(tourTry,800)});
  const i=b.querySelector('#phInsB');if(i)i.addEventListener('click',()=>{sfx('ui');installSheet()})}
/* put the Backup card into Settings, right under Save code */
new MutationObserver(()=>{if($('shT').textContent!=='Settings'||$('phBk'))return;const sc=$('stSC');const anchor=sc&&sc.closest('.card');
  const w=document.createElement('div');w.innerHTML=backupCard();const box=$('shB');
  const nodes=[...w.children];if(anchor)anchor.after(...nodes);else box.prepend(...nodes);bindBackup(box)}).observe($('shB'),{childList:true});

/* gentle reminder after a chapter, at most every 5 days */
on('chDone',()=>{const P=E.P;if(!P||P.ch<2)return;const t=ph().bkAt||0,r=ph().bkNag||0,now=Date.now();
  if(now-t>5*864e5&&now-r>5*864e5){phSet('bkNag',now);setTimeout(()=>{if(E.mode==='hub'&&!E.isOpen())E.toast('Tip: back up your save in Settings > Backup.',4200)},5200)}});

/* ===================== INSTALL ===================== */
let bip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;titleBtns()});
addEventListener('appinstalled',()=>{bip=null;titleBtns()});
const ICO={
  more:'<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>',
  share:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M7 11H5.5A1.5 1.5 0 0 0 4 12.5v7A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H17"/></svg>',
  add:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>'};
function installSheet(){
  const sv=ls.get(SKEY,null),has=valid(sv);
  const step=(n,ic,t,s)=>`<div class="phSt"><i>${n}</i><div><b>${ic?'<span class="phIc">'+ic+'</span>':''}${t}</b>${s?'<small>'+s+'</small>':''}</div></div>`;
  let h='';
  if(isIOS){
    h=`<p class="phLead">Get it on your Home Screen like a real app. Full screen, its own icon, and it works with no internet.</p>`+
      (has?`<div class="phSv"><b>Bring your save along</b><small>The Home Screen app has its own storage, so copy your save first.</small><button class="btn p wide" id="phCp">Copy my save</button><small id="phCpM"></small></div>`:'')+
      step(1,ICO.more,'Tap the ••• button','At the bottom of Safari, next to the address bar. (Older iPhones: skip this.)')+
      step(2,ICO.share,'Tap Share','The square with an arrow.')+
      step(3,ICO.add,'Tap "Add to Home Screen"','Scroll down the list if you don\'t see it.')+
      step(4,'','Keep "Open as Web App" on, then tap Add','Then open Measured from your Home Screen.')+
      (has?step(5,'','Open it and tap "Load my Safari save"','Your copied save comes right in.'):'')+
      `<p class="fcost">Using Chrome on iPhone? Same idea: Share, then "Add to Home Screen".</p>`;
  }else if(bip){
    h=`<p class="phLead">Install it like a real app. Full screen, its own icon, and it works with no internet.</p><button class="btn p wide" id="phGo">Install now</button>`;
  }else{
    h=`<p class="phLead">Open your browser menu and pick "Install app" or "Add to Home screen".</p><p class="fcost">If you don't see it, open this page in Chrome (Android) or Safari (iPhone).</p>`;
  }
  E.sheet('Install the game',h,b=>{
    const cp=b.querySelector('#phCp');if(cp)cp.addEventListener('click',()=>{const s=curSave();if(!valid(s))return;const c=code(s),m=b.querySelector('#phCpM');
      const ok=()=>{m.textContent='Copied! Now add the game to your Home Screen.';sfx('unlock');cp.textContent='Copied ✓'};
      const fail=()=>{m.textContent='Could not copy. Use Settings > Backup > Save file instead.'};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(ok,fail);else fail()});
    const go=b.querySelector('#phGo');if(go)go.addEventListener('click',async()=>{if(!bip)return;bip.prompt();try{await bip.userChoice}catch(e){}bip=null;E.closeSheet();titleBtns()});
  })}
/* in the Home Screen app with no save yet: pull the save that was copied in Safari */
function bringSave(){const fail=t=>{E.sheet('Load my Safari save',`<p class="phLead">${t}</p><div class="bcol"><button class="btn p" id="phRF">Load a backup file</button></div><p class="fcost" id="phRM"></p>`,b=>{b.querySelector('#phRF').addEventListener('click',()=>backupIn(b.querySelector('#phRM')))})};
  if(!(navigator.clipboard&&navigator.clipboard.readText)){fail('Open the game in Safari, tap Install, then Copy my save. Or load a backup file.');return}
  navigator.clipboard.readText().then(t=>{const sv=parse(t);if(valid(sv))useSave(sv);else fail('No save found on the clipboard. Open the game in Safari, tap Install, then "Copy my save", and come back.')},()=>fail('The phone didn\'t let the game read the clipboard. Tap Paste if it asks, or load a backup file.'))}

/* title screen buttons */
function titleBtns(){const t=$('title');if(!t)return;let w=$('phTB');
  if(!w){w=document.createElement('div');w.id='phTB';const tr=$('tTrl');if(tr)tr.after(w);else t.appendChild(w)}
  const app=isApp(),has=valid(ls.get(SKEY,null));let h='';
  if(!app&&(isIOS||bip||/Android/i.test(navigator.userAgent)))h+=`<button class="btn phT" id="phIns">${ICO.add}<span>Install on your phone</span></button>`;
  if(app&&!has&&isIOS)h+=`<button class="btn phT" id="phBring">${ICO.share}<span>Load my Safari save</span></button>`;
  if(w.dataset.h===h)return;w.dataset.h=h;w.innerHTML=h;
  const i=$('phIns');if(i)i.addEventListener('click',()=>{try{E.au.init()}catch(e){}sfx('ui');installSheet()});
  const g=$('phBring');if(g)g.addEventListener('click',()=>{sfx('ui');bringSave()})}
new MutationObserver(()=>{if(!$('title').classList.contains('hide'))titleBtns()}).observe($('title'),{attributes:true,attributeFilter:['class']});
titleBtns();

/* ===================== FIRST-TIME TIPS ===================== */
const flags=()=>{const P=E.P;if(!P)return null;return P.flags||(P.flags={})};
let lay=null;
function layer(){if(lay)return lay;lay=document.createElement('div');lay.id='phCo';lay.className='hide';lay.innerHTML='<div class="phRing"></div><div class="phThumb"><i></i></div><div class="phBub"></div>';document.body.appendChild(lay);return lay}
function ringOn(el,pad){const L=layer(),r=L.querySelector('.phRing');if(!el){r.style.display='none';return}const b=el.getBoundingClientRect();pad=pad||8;
  Object.assign(r.style,{display:'block',left:(b.left-pad)+'px',top:(b.top-pad)+'px',width:(b.width+pad*2)+'px',height:(b.height+pad*2)+'px',borderRadius:getComputedStyle(el).borderRadius==='50%'?'50%':'14px'})}
function bubble(t,x,y,anchor){const B=layer().querySelector('.phBub');B.innerHTML=t;B.dataset.a=anchor||'';B.style.display='block';B.style.top=y+'px';
  /* keep it on screen */const w=B.offsetWidth,W=innerWidth,m=8+(anchor==='l'?0:0);if(anchor==='l')x=Math.min(x,W-w-m);else if(anchor==='r')x=Math.max(w*.75+m,Math.min(x,W-w*.25-m));else x=Math.max(w/2+m,Math.min(x,W-w/2-m));B.style.left=x+'px'}
function coachOff(){if(lay){lay.className='hide';lay.querySelector('.phBub').style.display='none';lay.querySelector('.phRing').style.display='none';lay.querySelector('.phThumb').style.display='none'}CO=null}
let CO=null;
function coachStep(n){if(!CO)return;CO.s=n;CO.t=0;const L=layer();L.className='';const th=L.querySelector('.phThumb');th.style.display='none';ringOn(null);
  const W=innerWidth,H=innerHeight;
  if(n===0){th.style.display='block';th.style.left=Math.max(70,W*.2)+'px';th.style.top=(H*.62)+'px';bubble('Drag here to <b>move</b>',Math.max(70,W*.2),H*.62-74,'c')}
  else if(n===1){const k=$('kAtk');ringOn(k,10);const b=k.getBoundingClientRect();bubble('Hold <b>CAST</b> to shoot.<br>Your shots find targets.',Math.min(W-110,b.left+b.width/2),b.top-60,'r')}
  else if(n===2){bubble('Nice! You\'ve got it.',W/2,H*.3,'c')}
  else if(n===9){const k=$('potB');ringOn(k,8);const b=k.getBoundingClientRect();bubble('HP is low! Tap the <b>Tonic</b> to heal.',b.right+12,b.top+b.height/2,'l')}}
on('battle',()=>{coachOff();const f=flags(),P=E.P,B=E.B;if(!f||!B)return;
  if(!f.tutF&&(P.ch===0||f.tutAll)){CO={s:0,t:0,x:B.p.x,y:B.p.y,k:B.kills,first:1};setTimeout(()=>{if(CO&&E.B===B)coachStep(0)},2600)}});
on('tick',dt=>{const B=E.B,f=flags();if(!B||!f)return;
  if(CO&&CO.s!=null&&lay&&lay.className===''){CO.t+=dt;
    if(CO.s===0&&(Math.hypot(B.p.x-CO.x,B.p.y-CO.y)>110||CO.t>9)){coachStep(1);CO.k=B.kills}
    else if(CO.s===1&&(B.kills>=CO.k+2||CO.t>9))coachStep(2);
    else if(CO.s===2&&CO.t>1.8){f.tutF=1;coachOff()}
    else if(CO.s===9&&(CO.t>5||E.P.pot!==CO.pot)){coachOff()}}
  if(!CO&&!f.tutPot&&B.p.hp>0&&B.p.hp<B.p.max*.45&&E.P.pot>0&&!B.ended&&!$('potB').classList.contains('hide')){f.tutPot=1;CO={s:9,t:0,pot:E.P.pot};coachStep(9)}
  if(B.ended&&CO)coachOff()});
on('end',()=>coachOff());
setInterval(()=>{if(CO&&E.mode!=='battle')coachOff()},1000);
addEventListener('resize',()=>{if(CO&&CO.s!=null)coachStep(CO.s)});

/* Lantern Row tour: four stops, tap to go on */
const TOUR=[['mStory','<b>Story</b><br>Tap here to play the next chapter.'],['mBoard','<b>Expedition board</b><br>Need levels? Jobs give XP, coin and gear.'],['mBag','<b>Satchel</b><br>Your gear. Put on the best stuff you find.'],['mSet','<b>Settings</b><br>Back up your save here, so you never lose it.']];
let TO=null,tourN=0;
function tourShow(){const L=layer();L.className='tour';const s=TOUR[TO.i],el=$(s[0]);
  if(!el||el.offsetParent===null||el.classList.contains('hide')){TO.i++;if(TO.i>=TOUR.length)return tourEnd();return tourShow()}
  el.scrollIntoView({block:'nearest'});ringOn(el,6);const b=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,up=b.top>H*.5;
  bubble(s[1]+`<span class="phNx">${TO.i+1}/${TOUR.length} · tap to go on</span>`,Math.max(120,Math.min(W-120,b.left+b.width/2)),up?b.top-16:b.bottom+16,up?'u':'d');
  let sk=L.querySelector('.phSkip');if(!sk){sk=document.createElement('button');sk.className='btn phSkip';sk.textContent='Skip tips';L.appendChild(sk);sk.addEventListener('click',e=>{e.stopPropagation();tourEnd()})}sk.style.display='flex'}
function tourEnd(){const f=flags();if(f){f.tutH=1;f.tutAll=0;try{E.save()}catch(e){}}TO=null;if(lay){const sk=lay.querySelector('.phSkip');if(sk)sk.style.display='none'}coachOff()}
function tourTap(e){if(!TO)return;e.preventDefault();e.stopPropagation();sfx('ui');TO.i++;if(TO.i>=TOUR.length)tourEnd();else tourShow()}
layer().addEventListener('click',tourTap);
function tourTry(){const f=flags(),P=E.P;if(!f||f.tutH||TO||CO)return;if(!(f.tutAll||(P.ch>=1&&P.ch<=3)))return;
  if(E.mode!=='hub'){return}
  if(E.isOpen()||$('toast').classList.contains('on')){if(tourN++<12)setTimeout(tourTry,1500);return}
  tourN=0;TO={i:0};tourShow()}
on('toHub',()=>{tourN=0;setTimeout(tourTry,3200)});
on('chStart',()=>{if(TO)tourEnd()});

/* ===================== HOUSEKEEPING ===================== */
on('toHub',()=>{spare()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)setTimeout(spare,50)});
addEventListener('pointerdown',function once(){persist();removeEventListener('pointerdown',once)},{once:true});
if(isApp())persist();
})();
