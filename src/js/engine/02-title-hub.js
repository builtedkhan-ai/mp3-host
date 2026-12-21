/* ================= TITLE ================= */
/* gilt look pass (job 3): framed icon box and reward chip from js/ui-gilt.js (ASC.ui); plain text if that file is missing */
const uiIco=(n,c)=>ASC.ui&&ASC.ui.gi?ASC.ui.gi(n,c):'',uiChip=(n,t,c)=>ASC.ui&&ASC.ui.chip?ASC.ui.chip(n,t,c):' '+t;
function toTitle(){setMode('title');const sv=load();$('tCont').classList.toggle('hide',!sv);tPapers(sv);au.music('title')}
/* title screen: a small papers card for the saved game, like the one on the home screen (job 3) */
function tPapers(sv){try{let e=$('tPap');const row=$('tCont')&&$('tCont').parentElement;if(!row)return;
  if(!e){e=document.createElement('div');e.id='tPap';e.className='tpap';row.parentElement.insertBefore(e,row)}
  if(!sv||!sv.name){e.classList.add('hide');return}e.classList.remove('hide');
  const c=CHAP[sv.ch];e.innerHTML=`<span class="st">Papers</span><b>${esc(sv.name)} Vey</b><small>Lv ${sv.lv|0} · ${c?'Chapter '+chLbl(c):'Story done for now'}</small>`}catch(err){}}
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
function toHub(msg){closeSheet();SC=null;setMode('hub');au.music('hub');refreshHub();save();setTimeout(()=>{try{const c=P&&CHAP[P.ch];if(c)cbWarm(cbFights(c.steps))}catch(_){}},2500);if(msg)toast(msg);if(P&&!(P.flags&&P.flags.umT2))setTimeout(umOffer,msg?1600:500);if(P&&(!P.kit||KITK.indexOf(P.kit)<0))setTimeout(kitOffer,msg?1700:600);setTimeout(bkHub,msg?2600:1300);if(P&&P.flags&&P.flags.mkPend)setTimeout(mkAfter,msg?4200:2600);setTimeout(()=>{try{memTrim()}catch(e){}},1200);hk('toHub',msg)}
function bagDot(){const b=$('mBag');if(b)b.classList.toggle('dot',!!(P&&P.newN))}
function refreshHub(){bagDot();
  $('hRk').textContent=rmOff();rmBtn();
  $('hName').textContent=P.name+' Vey';
  $('hTitle').textContent=(P.rn?fmt(DT.rn,{n:P.rn})+' · ':'')+(P.rk?rkWord(P.rk)+' on file · Projectile · '+RKD[rkIdx(P.rk)]+(P.titles.length?' · Ring-name "'+P.titles[P.titles.length-1]+'"':''):P.titles.length?'E-minus on paper · Ring-name "'+P.titles[P.titles.length-1]+'"':'E-minus · Projectile · Negligible');
  {const n=bReady();$('btDot').innerHTML=n?'<span class="dot">'+n+'</span>':'';$('mDepth').classList.toggle('lock',!dOpen());$('mUber').classList.toggle('lock',!P||P.lv<30)}
  $('hLv').textContent=P.lv;$('hHp').textContent=maxHp();$('hAtk').textContent=atk();$('hGold').textContent=P.gold;
  $('hXp').style.width=Math.min(100,P.xp/(P.lv>=MAXLV?rnNeed():need(P.lv))*100)+'%';$('hXp').classList.toggle('rn',P.lv>=MAXLV);
  {const n=P.sp+rnFree();$('spDot').innerHTML=n>0?'<span class="dot">'+n+'</span>':''}
  {if(P.box&&P.box.myth>0){P.box.umt=(P.box.umt||0)+P.box.myth;delete P.box.myth}const om=$('mMyth');if(om)om.remove();let m=$('mUm');const want=!!(ASC.loot&&ASC.loot.BOX.umt)&&!(P.flags&&P.flags.umT2);if(want&&!m){m=document.createElement('button');m.id='mUm';m.className='btn wide';m.style.cssText='border-color:#9ef3ff;color:#9ef3ff;font-weight:700';m.textContent=ADX.umT+' · '+ADX.umC;m.addEventListener('click',()=>{au.sfx('ui');umOffer()});$('mStory').before(m)}if(m)m.classList.toggle('hide',!want)}
  const c=CHAP[P.ch];
  if(c){const cp=P.cp&&P.cp.ch===P.ch&&P.cp.pc>0;
    $('msT').textContent=(cp?'Continue · ':'')+'Chapter '+chLbl(c)+': '+c.title;
    $('msS').textContent=chOK(c)?(cp?'Picks up where you left off.':(c.blurb||'')):chLockTxt(c)+'. Take work from the job board.'}
  else{$('msT').textContent=CHAP.length?'The end, for now':'No story loaded';$('msS').textContent='Replay chapters, take jobs, or fight in the Pit.'}
  hk('hub');
}
const minChForPart={a1:0,a2:6,a3:14,a5:28};
const jobOpen=j=>LGC(P.ch)>=(minChForPart[j._part]||0);
const pitMinCh=p=>p.minCh!=null?p.minCh:({p1:6,p2:8,p3:20}[p.id]!=null?{p1:6,p2:8,p3:20}[p.id]:6);
$('mStory').addEventListener('click',()=>{au.sfx('ui');
  const c=CHAP[P.ch];
  if(c&&chOK(c)){startChapter(P.ch,true);return}
  openChapters();
});
function openChapters(){
  let lastAct=0;
  const rows=CHAP.map((c,i)=>{const done=i<P.ch,cur=i===P.ch,lock=i>P.ch||(cur&&!chOK(c));
    const head=c.act&&c.act!==lastAct?`<div class="sec">${esc(ACTS[c.act]||('Act '+c.act))}</div>`:'';lastAct=c.act||lastAct;
    return p2PartHead(i)+head+`<div class="card gc ${lock&&!done?'lock':''} ${cur?'cur':''}">${uiIco(done?'book':lock?'lock':'scroll',done?'':cur?'cur':'')}<div class="tx"><b>${chLbl(c)}. ${esc(c.title)}</b><small>${done?'<span class="tagp">Done</span>':''}${done&&P.flags&&P.flags.ka_new&&/^k[ab]\d/.test(c.id)?'<span class="tagp">New</span>':''}${esc(fillN(c.blurb||''))}${cur&&!chOK(c)?' · '+chLockTxt(c):''}${hk('chRow',i,done)||''}</small></div>${(done||(cur&&!lock))?`<div class="bcol"><button class="btn ${cur?'p':''}" data-c="${i}">${done?'Replay':'Play'}</button>${hk('chBtn',i,done)||''}</div>`:''}</div>`}).join('');
  sheet('Chapters',(hk('chHead')||'')+(rows||'<p>No story found.</p>'),b=>{b.querySelectorAll('[data-c]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startChapter(+x.dataset.c,true)}));hk('chBind',b)});
}
$('mJobs').addEventListener('click',()=>{au.sfx('ui');
  const list=JOBS.filter(jobOpen);
  sheet('Job board',`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Odile pins work up by the door. Repeatable. The pay is what it is.</p>`+(adR()>=1.4?`<p style="color:var(--dim);margin:0 0 10px">${ADX.board}</p>`:'')+(list.map(j=>{const lock=jobLock(j),n=P.jd[j.id]||0;const giver=j.giver&&CAST[j.giver]?CAST[j.giver].name:'';
    return `<div class="card gc ${lock?'lock':''}">${uiIco(lock?'lock':'scroll')}<div class="tx"><b>${esc(j.name)}</b><small>${n?`<span class="tagp">Done ×${n}</span>`:''}${giver?esc(giver)+' · ':''}${lock?lock:esc(fillN(j.desc||j.blurb||''))}</small><span class="rch">${uiChip('coins',((j.reward&&j.reward.gold)||0)+' coin')}${uiChip('xp',((j.reward&&j.reward.xp)||0)+' XP')}</span></div>${lock?'':`<button class="btn p" data-j="${esc(j.id)}">Take it</button>`}</div>`}).join('')||'<p>Nothing on the board yet.</p>')+
    (LGC(P.ch)<14?'<p style="color:var(--dim);font-size:14px;font-style:italic">More work goes up as the story moves on.</p>':''),
  b=>b.querySelectorAll('[data-j]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startJob(JOBS.find(j=>j.id===x.dataset.j))})));
});
$('mPit').addEventListener('click',()=>{au.sfx('ui');
  if(LGC(P.ch)<6){sheet('The Pit','<p style="font-style:italic;color:var(--dim)">Wex keeps mentioning a place under the old tannery. You haven\'t gone. Yet.</p>');return}
  sheet('The Pit',`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Under the old tannery. Masks on, no papers, no witnesses that matter. You can fight properly here.</p>`+PITS.map((t,i)=>{const lock=LGC(P.ch)<pitMinCh(t)||P.lv<(t.req||1),wins=P.pw[t.id]||0;return `<div class="card ${lock?'lock':''}"><div class="tx"><b>${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${lock?(LGC(P.ch)<pitMinCh(t)?'Not yet.':'Needs level '+t.req):esc(fillN(t.blurb||''))}<br>${(t.rounds||[]).length} bouts · Entry ${t.entry||0} · Purse ${(t.prize&&t.prize.gold)||0}</small></div>${lock?'':`<button class="btn g" data-t="${i}" ${P.gold<(t.entry||0)?'disabled':''}>Enter</button>`}</div>`}).join('')+(()=>{if(LGC(P.ch)<8||P.lv<10)return '';const t=weeklyTally(),wins=P.pw[t.id]||0;return `<div class="card" style="border-color:#ffd27a"><div class="tx"><b style="color:#ffd27a">${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${esc(t.blurb)}<br>${t.rounds.map(r=>esc(fillN(BOSS[r.boss].name))).join(' · ')}</small></div><button class="btn p" id="wkGo">${esc(DT.tEnter)}</button></div>`})()||'<p>No cards tonight.</p>',
  b=>{b.querySelectorAll('[data-t]').forEach(x=>x.addEventListener('click',()=>{closeSheet();startPit(+x.dataset.t)}));const wb=b.querySelector('#wkGo');if(wb)wb.addEventListener('click',()=>{closeSheet();const t=weeklyTally();playScript(t.intro,{kind:'pit',bg:'pit',music:'tourney',done:()=>bracket(t,0)})})});
});
function shopHtml(){
  /* Market as tiles (job 3): each thing is a framed tile with its price on a gold plate; the data-k buttons are the same as before */
  const gs=(sl,i)=>ASC.gi?ASC.gi.slot(sl,'#c9a45e',Math.min(5,i>>1),44):'';
  const row=(list,k,cur,lab)=>'<div class="mkg">'+list.map((it,i)=>i===0?'':`<div class="mk ${i<=cur?'own':i===cur+1?'next':'far'}"><div class="mki">${gs(k==='w'?'focus':'coat',i)}</div><b>${esc(it.n)}</b><small>${lab(it)}</small>${i<=cur?'<span class="mkown">Owned</span>':`<button class="btn mkp" data-k="${k}" data-i="${i}" ${P.gold<it.c||i!==cur+1?'disabled':''}>${it.c}</button>`}</div>`).join('')+'</div>';
  return `<p class="gold mkhd">${uiChip('coins',P.gold+' coin','mkcoin')}</p>
  <div class="sec">Supplies</div><div class="mkg2">
  <div class="mk wide">${uiIco('potion')}<div class="mkt"><b>Clinic tonic</b><small>Sister Ama's. Restores 35% health over a moment in a fight. Carrying ${P.pot}/${POT_MAX}.</small></div><button class="btn mkp" data-k="pot" ${P.gold<POT_COST||P.pot>=POT_MAX?'disabled':''}>${POT_COST}</button></div>
  <div class="mk wide">${uiIco('bag')}<div class="mkt"><b>${STX.nsT}</b><small>${STX.nsD} ${STX.nsCarry(P.nas||0,NAS_MAX)}</small></div><button class="btn mkp" data-k="nas" ${P.gold<NAS_COST||(P.nas||0)>=NAS_MAX?'disabled':''}>${NAS_COST}</button></div></div>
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
const gearLv=()=>Math.max(1,P.tier+Math.floor(LGC(P.ch)/4));
function stall(){const d=Math.floor(Date.now()/864e5),key=d+'-'+P.ch,od=P.stall?parseInt(P.stall.key,10)||0:0;if(!P.stall||(P.stall.key!==key&&(d>od||P.stall.ch!==P.ch)))P.stall={key,ch:P.ch,items:ASC.loot.shopStock(gearLv())};return P.stall}
const restockCost=()=>60+gearLv()*40;
const boxPrice=k=>{const L=ASC.loot;return Math.max(Math.round(L.BOX[k].price*(1+P.tier*.35)),Math.ceil(L.boxValue(k,gearLv())*1.3/10)*10)};
function stallHtml(){const L=ASC.loot;if(!L)return '';const st=stall();
  return `<div class="sec">Gear stall · new stock daily</div><p style="color:var(--dim);font-size:14px;margin:-4px 0 8px">Mostly up to Rare. The front slot is sometimes Epic, and very rarely Legendary. Mythical gear only comes from monsters and coffers.</p>`+
  (st.items.length?'<div class="mkg">'+st.items.map((it,i)=>{const r=L.RAR[it.r],c=L.price(it);return `<div class="mk" style="--c:${r.col}"><div class="mki">${(ASC.gi?ASC.gi.tile(it,44):'')}</div><b style="color:${r.col}">${esc(L.name(it))}</b><small><span style="color:${r.col}">${r.name}</span> · ${SLOTN[it.s]} · Lv ${it.lv}<br>${esc(L.statText(it))}</small><button class="btn mkp" data-k="buy" data-i="${i}" ${P.gold<c?'disabled':''}>${c}</button></div>`}).join('')+'</div>':'<div class="note">Sold out. Come back tomorrow, or after the next chapter.</div>')+
  `<button class="btn wide" data-k="restock" style="margin:2px 0 8px" ${P.gold<restockCost()?'disabled':''}>Restock now · ${restockCost()}</button>
  <div class="sec">Caches</div><div class="mkg2">`+['plain','lock','gild'].map(k=>{const b=L.BOX[k];return `<div class="mk wide" style="--c:${b.col}"><div class="mki">${ASC.gi?ASC.gi.box(k,b.col,0,44):''}</div><div class="mkt"><b style="color:${b.col}">${esc(b.name)}</b><small>${b.odds?`${b.n} pieces: only Epic, Legendary or Mythical. Odds 80% / 17% / 3%`:`${b.n} random pieces of gear${b.min?', at least '+L.RAR[b.min].name:''}`}. You have ${P.box[k]||0}.</small></div><button class="btn mkp" data-k="box" data-b="${k}" ${P.gold<boxPrice(k)?'disabled':''}>${boxPrice(k)}</button></div>`}).join('')+
  `</div><div class="note">The ${esc(L.BOX.reliq.name)} is never sold. Only bosses carry it.</div>`}
$('mShop').addEventListener('click',()=>{au.sfx('ui');openShop()});
