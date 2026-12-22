/* ===== Satchel: loot from monsters ===== */
const SLOTN={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',ring1:'Ring',ring2:'Ring',amulet:'Amulet',charm:'Amulet'};
const SLOTI={focus:'✦',gloves:'✋',coat:'⛨',hood:'◓',boots:'▙',ring1:'◯',ring2:'◯',amulet:'❖'};
let bagF='all',bagSel=null,bagRg=false,tcPick=false,bagIt=null,bagGo=null;
/* junk = not worn, not locked, Rare or lower, and not an upgrade */
function isJunk(x,worn){if(worn.has(x.u)||x.lk||x.r>2||x.tr)return false;const c=ASC.loot.compare(x,P);return !(c&&c.d>0)}
const wornIn=sl=>P.inv.find(i=>i.u===P.eq[sl]);
function bagHtml(){const L=ASC.loot;if(!L)return '<p>No loot yet.</p>';P.inv=P.inv||[];P.eq=P.eq||{};P.mat=P.mat||{};P.box=P.box||{};L.migrate(P);
  const g=GB(),worn=new Set(Object.values(P.eq));
  const totA=[g.atk?['+'+g.atk,'attack']:null,g.hp?['+'+g.hp,'health']:null].concat(Object.keys(L.AFF).map(k=>g[k]?['+'+(+g[k].toFixed(1))+L.AFF[k].u,L.AFF[k].n]:null)).filter(Boolean),tot=totA.map(a=>a.join(' ')).join(' · ');
  const UI=ASC.ui||{gem:()=>''},gp=L.EQS.reduce((a,sl)=>{const x=wornIn(sl);return a+(x?L.power(x):0)},0),pic=UI.port?UI.port():'';
  const slotB=sl=>{const x=wornIn(sl),c=x&&L.col(x);return `<button class="slot ${bagSel===sl?'on':''}${x?' has':''}" data-sl="${sl}" style="${x?`--c:${c}`:''}">${x&&ASC.gi?ASC.gi.tile(x,34):`<span class="si">${SLOTI[sl]}</span>`}${x?`<em class="sp">${x.t?'+'+x.t:''}</em>`:''}<small>${x?esc(L.name(x)):SLOTN[sl]}</small></button>`};
  const grid=`<div class="dollw"><div class="dcol">${L.EQS.slice(0,4).map(slotB).join('')}</div><div class="dport">${pic?`<img src="${pic}" alt="">`:''}<div class="gpw"><small>Gear power</small><b>${gp}</b></div></div><div class="dcol">${L.EQS.slice(4).map(slotB).join('')}</div></div>`;
  let det='';if(bagSel){const x=wornIn(bagSel);det=x?card(x,1):`<div class="note">${SLOTN[bagSel]}: empty. Pick one below.</div>`}
  function card(x,eq){const r={name:L.rname(x),col:L.col(x)},tc=L.temperCost(x),have=P.mat[tc.mat]||0,cmp=eq?null:L.compare(x,P);
    const cl=cmp&&!cmp.worn?(cmp.empty?`<span class="up">▲ Empty slot. Wear it!</span>`:cmp.d>0?`<span class="up">▲ Better! +${cmp.d}% power</span>`:cmp.d<0?`<span class="dn">▼ ${cmp.d}% power</span>`:`<span class="dim">= Same power</span>`):'';
    const tags=[x.pol?`Polish ${x.pol}/12`:'',x.soak?'<span style="color:#4fd2c2">Soaked</span>':''].filter(Boolean).join(' · ');
    return `<div class="card${x.lk?' lk':''}" style="border-left:3px solid ${r.col}">${(ASC.gi?ASC.gi.tile(x):'')}<div class="tx"><b style="color:${r.col}">${x.lk?'🔒 ':''}${esc(L.name(x))}</b><small><span style="color:${r.col}">${r.name}</span> · ${SLOTN[x.s]} · Lv ${x.lv} · Power ${L.power(x)}${tags?' · '+tags:''}${cl?'<br>'+cl:''}<br>${itemLines(x)}${L.umText(x)?`<br><b class="umt">${esc(L.umText(x))}</b>`:''}${L.kuText(x)?`<br><b style="color:${L.UCOL}">${esc(L.kuText(x))}</b>`:''}${L.asText(x)?`<br><b style="color:#ffa63a">${esc(L.asText(x))}</b>`:''}${L.abText(x)?`<br><b style="color:#ff4f7b">${esc(L.abText(x))}</b>`:''}${L.lore(x)?`<br><i>${esc(L.lore(x))}</i>`:''}${eq&&x.t<10?`<br>Temper +${x.t+1}: ${tc.gold} coin + ${tc.n} ${esc(L.matInfo[tc.mat].name)} (you have ${have})`:''}</small></div>
    ${eq?`<div class="bcol">${x.t<10?`<button class="btn g" data-tp="${x.u}" ${P.gold<tc.gold||have<tc.n?'disabled':''}>Temper</button>`:''}<button class="btn" data-off="${x.u}">Take off</button><button class="btn fgb" data-fg="${x.u}">${FG.forge}</button><button class="btn fgb" data-lk="${x.u}">${x.lk?'Unlock':'Lock'}</button></div>`:`<div class="bcol"><button class="btn p" data-eq="${x.u}">Wear</button><button class="btn" data-sell="${x.u}" ${x.lk?'disabled':''}>Sell · ${L.sell(x)}</button><button class="btn fgb" data-fg="${x.u}">${FG.forge}</button>${x.r<6?`<button class="btn fgb gvb" data-gv="${x.u}" ${x.lk?'disabled':''}>Give</button>`:''}<button class="btn fgb" data-lk="${x.u}">${x.lk?'Unlock':'Lock'}</button></div>`}</div>`}
  const want=bagSel?L.slotOf(bagSel):bagF;
  const rest=P.inv.filter(x=>!worn.has(x.u)&&(want==='all'||x.s===want)).sort((a,b)=>b.r-a.r||b.lv-a.lv);
  if(bagIt&&!rest.some(x=>x.u===bagIt))bagIt=null;
  const tileB=x=>{const c=L.col(x),cm=L.compare(x,P),up=cm&&!cm.worn&&(cm.empty||cm.d>0);return `<button class="itl${bagIt===x.u?' on':''}${x.lk?' lk':''}" data-it="${x.u}" style="--c:${c}" aria-label="${esc(L.name(x))}">${ASC.gi?ASC.gi.tile(x,40):''}<em>${L.power(x)}</em>${up?'<i class="iup">▲</i>':''}${x.lk?'<i class="ilk">🔒</i>':''}</button>`};
  const pick=bagIt&&rest.find(x=>x.u===bagIt);
  const pickHtml=pick?(()=>{const cm=L.compare(pick,P),w=cm&&cm.cur;return `<div class="ipick" id="bagPick">${card(pick,0)}${w?`<div class="iwas"><div class="iwh">Worn now</div>${card(w,1).replace(/<div class="bcol">[\s\S]*<\/div><\/div>$/,'</div>')}</div>`:''}</div>`})():'';
  const cheap=P.inv.filter(x=>x.r===0&&!worn.has(x.u)&&!x.lk).length,low=P.inv.filter(x=>isJunk(x,worn)).length,cdxN=Object.keys(P.codex||{}).filter(k=>L.ASP[k]).length;
  const chips=['all','focus','gloves','coat','hood','boots','ring','amulet'].map(f=>`<button class="chip ${want===f?'on':''}" data-f="${f}">${f==='all'?'All':SLOTN[f]}</button>`).join('');
  const boxes=Object.keys(L.BOX).filter(k=>P.box[k]>0).map(k=>{const b=L.BOX[k];return `<div class="card" style="border-left:3px solid ${b.col}">${ASC.gi?ASC.gi.box(k,b.col,k==='plain'?1:k==='lock'?2:4):''}<div class="tx"><b style="color:${b.col}">${esc(b.name)} ×${P.box[k]}</b><small>${b.min>=6?'One random Unmeasured item':b.odds?b.n+' pieces: Epic, Legendary or Mythical':b.n+(b.n===1?' piece':' pieces')+' of gear'+(b.min?', at least '+L.RAR[b.min].name:'')}.</small></div><button class="btn p" data-ob="${k}">Open</button></div>`}).join('');
  const mats=Object.keys(P.mat).filter(k=>P.mat[k]>0).map(k=>{const m=L.matInfo[k];return `<div class="card">${ASC.gi?ASC.gi.mat(k,L.RAR[m.r].col,m.r):''}<div class="tx"><b style="color:${L.RAR[m.r].col}">${esc(m.name)} ×${P.mat[k]}</b><small>${m.price} coin each. Used to temper gear from the same monster.</small></div><div class="msb"><button class="btn" data-ms="${k}">Sell 1</button>${P.mat[k]>1?`<button class="btn" data-msa="${k}">Sell all</button>`:''}</div></div>`}).join('');
  const matN=Object.keys(P.mat).reduce((a,k)=>a+(P.mat[k]>0?P.mat[k]:0),0),matC=Object.keys(P.mat).reduce((a,k)=>a+(P.mat[k]>0?P.mat[k]*L.matInfo[k].price:0),0);
  P.cm=P.cm||{};P.lf=P.lf||{0:1};
  const lfRow=`<div class="chips"><span class="lfl">Auto-break:</span>${[0,1,2].map(i=>`<button class="chip ${P.lf[i]?'on':''}" data-lf="${i}">${L.RAR[i].name}${i===2?' (if not better)':''}</button>`).join('')}<button class="chip ${bagRg?'on':''}" data-rg="1">Show ranges</button></div>`;
  const cms=Object.keys(L.CM).filter(k=>P.cm[k]>0).map(k=>`<div class="card"><div class="tx"><b style="color:${L.CM[k].col}">${esc(L.CM[k].n)} ×${P.cm[k]}</b><small>${esc(L.CM[k].d)}</small></div></div>`).join('');
  const tOn=tideOn(),pearls=P.cm.pearl||0;
  const tReady=pearls>=L.TIDE_COST,tPct=Math.min(100,Math.round(pearls/L.TIDE_COST*100));if(!tReady)tcPick=false;
  const tMsg=tReady?`<b style="color:#9ff3e6">Full! Tap the chest to open it.</b> Pick a slot, get Epic or better.`:tOn?`<b style="color:#7fe8dc">The Canal Tide is in!</b> Enemies drop Tide pearls for ${tideLeft()} more min.`:`The Canal Tide comes in at the top of every hour (next in ${tideLeft()} min). Enemies drop Tide pearls then.`;
  const tPick=tcPick?`<div class="tcpick"><div class="note">Pick a slot. You get Epic or better for it.</div><div class="tcgrid">${['focus','gloves','coat','hood','boots','ring','amulet'].map(f=>`<button class="tcs" data-td="${f}">${ASC.gi&&ASC.gi.slot?ASC.gi.slot(f,L.RAR[3].col,3,46):''}<small>${SLOTN[f]}</small></button>`).join('')}</div><button class="btn wide" data-tcx="1">Not now</button></div>`:'';
  const tide=`<div class="tchest${tOn?' in':''}${tReady?' ready':''}" data-tc="1" role="button" tabindex="0" aria-label="Tide chest: ${pearls} of ${L.TIDE_COST} pearls"><div class="tcst"><i class="tcray"></i><i class="tcbox"></i><i class="tcspk"></i><i class="tcfoam"></i></div><div class="tx"><b>Tide chest</b><small class="tcmsg">${tMsg}</small><div class="tcbar"><span style="width:${tPct}%"></span><em>${pearls} / ${L.TIDE_COST} pearls</em></div></div></div>${tPick}`;
  const top=totA.slice(0,6).map(a=>`<span><b>${a[0]}</b>${esc(a[1])}</span>`).join('');
  return `<div class="bagL"><div class="bagA"><div class="bhd"><span class="bc"><i style="--ic:var(--gi-coin)"></i>${P.gold}</span><span class="bc"><i style="--ic:var(--ic-bag)"></i>${P.inv.length}/${INV_MAX}</span><span class="bc"><i style="--ic:var(--gi-gem)"></i>${P.dust||0} ${FG.dust}</span><span class="bc tq"><i style="--ic:var(--gi-quiet)"></i>${pearls} pearls</span></div>
  ${grid}${det}
  ${top?`<div class="tstat">${top}</div><details class="allst"><summary>All stats</summary><p>${tot}</p></details>`:'<p class="bnone">Wear gear to get stronger. Rarer gear rolls more bonuses.</p>'}
  <button class="btn wide cdxb" data-cdx="1">◆ ${FG.codex} (${cdxN}/${L.ASK.length}) · Uniques ${Object.keys(P.found||{}).length}/${L.chaseList().length}</button></div><div class="bagB">
  <div class="jump"><button data-jp="gear">Gear</button>${boxes?'<button data-jp="cache">Caches</button>':''}<button data-jp="tide">Tide chest</button><button data-jp="mat">Materials</button></div>
  <div class="sec" id="bs_gear">${UI.gem('#c9a45e')}Satchel</div><div class="chips">${chips}</div>${lfRow}${cheap||low?`<div class="bsell">${cheap?`<button class="btn" data-sellc="1">Sell all Common (${cheap})</button>`:''}${low?`<button class="btn" data-svl="1">Break all junk (${low}) for dust</button>`:''}</div>`:''}${pickHtml}${rest.length?`<div class="igrid">${rest.map(tileB).join('')}</div><p class="ihint">Tap an item to see it. ▲ means it beats what you wear.</p>`:'<div class="note">Nothing here yet. Every monster has its own loot.</div>'}
  ${boxes?`<div class="sec" id="bs_cache">${UI.gem('#c9a45e')}Caches</div>${boxes}`:''}
  <div class="sec" id="bs_tide">${UI.gem('#c9a45e')}Canal Tide</div>${tide}
  <div class="sec" id="bs_craft">${UI.gem('#c9a45e')}Crafting stuff</div>${cms||'<div class="note">Break Epic+ gear for Shine. Bosses drop stones.</div>'}
  <div class="sec" id="bs_mat">${UI.gem('#c9a45e')}Materials</div>${ASC.mats?ASC.mats.bagHtml():''}${mats&&ASC.mats?'<div class="mtsub">Monster parts for Temper</div>':''}${matN>1?`<button class="btn wide" data-msall="1" style="margin-bottom:8px">Sell all monster parts (${matN}) for ${matC} coin</button>`:''}${mats||'<div class="note">None yet.</div>'}
  <div class="sec" id="bs_rar">${UI.gem('#c9a45e')}Rarities</div><div class="note">${(R=>R.slice(0,5).concat([`<span style="color:${L.UCOL}">Unique</span>`,`<span style="color:${L.SETCOL}">Set</span>`],R.slice(5)))(L.RAR.map(r=>`<span style="color:${r.col}">${r.name}</span>`)).join(' · ')}<br><small>Uniques are special Legendaries with their own power. Set pieces get stronger when you wear more of the same set.</small></div></div></div>`}
/* wearing gear makes the sound of what it is: mail, plate, cloth, a ring, beads, a humming focus (RPG Sound Pack, CC0) */
function eqSfx(it){const s=ASC.loot.slotOf(it.s),b=ASC.loot.BASE[s]&&ASC.loot.BASE[s][it.b|0]||'';if(s==='focus')return 'eqFocus';if(s==='ring')return 'eqRing';if(s==='amulet')return /chain|torc|medallion/.test(b)?'eqRing':'eqBead';if(/mail|breastplate|gauntlets|greaves|helm|visor|crown|knuckles|handguards/.test(b))return 'eqMail';if(s==='coat'&&/robe|cloak|duster|oilskin/.test(b))return 'eqCloth';return 'eqArmor'}
function openBag(){if(P&&P.newN){P.newN=0;bagDot()}const sc=$('shB').scrollTop,again=$('sheet')&&!$('sheet').classList.contains('hide')&&$('shT').textContent==='Satchel';
  sheet('Satchel',bagHtml(),b=>{
    const L=ASC.loot,find=u=>P.inv.findIndex(x=>x.u===u),done=s=>{gearDirty();au.sfx(s||'coin');save();refreshHub();openBag()};
    b.querySelectorAll('[data-sl]').forEach(x=>x.addEventListener('click',()=>{bagSel=bagSel===x.dataset.sl?null:x.dataset.sl;done('ui')}));
    b.querySelectorAll('[data-f]').forEach(x=>x.addEventListener('click',()=>{bagF=x.dataset.f;bagSel=null;done('ui')}));
    b.querySelectorAll('[data-it]').forEach(x=>x.addEventListener('click',()=>{bagIt=bagIt===x.dataset.it?null:x.dataset.it;bagGo=bagIt?'pick':null;done('ui')}));
    b.querySelectorAll('[data-jp]').forEach(x=>x.addEventListener('click',()=>{au.sfx('ui');const t=b.querySelector('#bs_'+x.dataset.jp);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}));if(ASC.mats)ASC.mats.bagBind(b,done);
    b.querySelectorAll('[data-eq]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.eq);if(i<0)return;const it=P.inv[i];let sl=it.s;
      if(sl==='ring'){sl=bagSel==='ring1'||bagSel==='ring2'?bagSel:(!P.eq.ring1?'ring1':!P.eq.ring2?'ring2':(L.RAR[(wornIn('ring1')||{r:0}).r]&&(wornIn('ring1')||{r:0}).r<=(wornIn('ring2')||{r:0}).r?'ring1':'ring2'))}
      if(it.r>=6)for(const k in P.eq){if(k===sl)continue;const w=wornIn(k);if(w&&w.r>=6){delete P.eq[k];toast('Only one Unmeasured item at a time. '+L.name(w)+' came off.')}}
      P.eq[sl]=it.u;done(eqSfx(it))}));
    b.querySelectorAll('[data-off]').forEach(x=>x.addEventListener('click',()=>{for(const k in P.eq)if(P.eq[k]===x.dataset.off)delete P.eq[k];done('eqCloth')}));
    b.querySelectorAll('[data-sell]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.sell);if(i<0||P.inv[i].lk)return;P.gold+=L.sell(P.inv[i]);P.inv.splice(i,1);done()}));
    b.querySelectorAll('[data-lk]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.lk);if(i<0)return;P.inv[i].lk=P.inv[i].lk?0:1;done('lockC')}));
    b.querySelectorAll('[data-lf]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.lf;P.lf[k]=P.lf[k]?0:1;done('ui')}));
    b.querySelectorAll('[data-rg]').forEach(x=>x.addEventListener('click',()=>{bagRg=!bagRg;done('ui')}));
    b.querySelectorAll('[data-tc]').forEach(x=>{const go=()=>{const n=P.cm.pearl||0,nope=m=>{x.classList.remove('nope');void x.offsetWidth;x.classList.add('nope');const e=x.querySelector('.tcmsg');if(e)e.innerHTML=m;au.sfx('ui');buzz&&buzz(30)};
        if(n<L.TIDE_COST){nope(`<b style="color:#ffd27a">You need ${L.TIDE_COST-n} more pearl${L.TIDE_COST-n===1?'':'s'}.</b> ${tideOn()?`The tide is in for ${tideLeft()} more min. Go fight!`:`The tide comes in ${tideLeft()} min from now.`}`);return}
        if(P.inv.length>=INV_MAX){nope('<b style="color:#ffd27a">Your satchel is full.</b> Make room first.');return}
        tcPick=!tcPick;done('ui')};
      x.addEventListener('click',go);x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
    b.querySelectorAll('[data-tcx]').forEach(x=>x.addEventListener('click',()=>{tcPick=false;done('ui')}));
    b.querySelectorAll('[data-td]').forEach(x=>x.addEventListener('click',()=>{if((P.cm.pearl||0)<L.TIDE_COST)return;if(P.inv.length>=INV_MAX){toast('Your satchel is full.');return}
      P.cm.pearl-=L.TIDE_COST;tcPick=false;const it=L.tideItem(x.dataset.td,gearLv());P.inv.push(it);L.seen(P,it);gearDirty();save();refreshHub();
      const fin=()=>{bagSel=null;bagF=L.slotOf(it.s);openBag()},snd=it.r>=6?'dropU':it.r>=5?'dropM':it.r>=4?'dropL':'dropE';
      if(cxOn()&&ASC.cx.chest&&!ASC.cx.off){try{ASC.cx.chest({r:it.r,name:L.name(it),rname:L.rname(it),col:L.col(it),icon:ASC.gi&&ASC.gi.pic?ASC.gi.pic(it):null,line:SLOTN[it.s]+' · level '+it.lv,done:fin});return}catch(err){console.warn('cx',err)}}
      toast(L.rname(it)+': '+L.name(it));fin();au.sfx(snd)}));
    b.querySelectorAll('[data-sellc]').forEach(x=>x.addEventListener('click',()=>{const worn=new Set(Object.values(P.eq));let c=0;P.inv=P.inv.filter(it=>{if(it.r===0&&!worn.has(it.u)&&!it.lk){c+=L.sell(it);return false}return true});P.gold+=c;done()}));
    b.querySelectorAll('[data-ms]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.ms;if(P.mat[k]>0){P.mat[k]--;P.gold+=L.matInfo[k].price}done()}));
    b.querySelectorAll('[data-msa]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.msa,n=P.mat[k]|0;if(n>0){P.gold+=n*L.matInfo[k].price;P.mat[k]=0}done()}));
    b.querySelectorAll('[data-msall]').forEach(x=>x.addEventListener('click',()=>{if(!x.dataset.ok){x.dataset.ok=1;x.textContent='Tap again to sell them all';x.style.background='#5a2a1c';setTimeout(()=>{if(x.isConnected){delete x.dataset.ok;x.textContent=x.dataset.t}},3000);return}let c=0;for(const k of Object.keys(P.mat)){const n=P.mat[k]|0;if(n>0){c+=n*L.matInfo[k].price;P.mat[k]=0}}P.gold+=c;done()}));
    b.querySelectorAll('[data-msall]').forEach(x=>{x.dataset.t=x.textContent});
    b.querySelectorAll('[data-ob]').forEach(x=>x.addEventListener('click',()=>openCache(x.dataset.ob)));
    b.querySelectorAll('[data-tp]').forEach(x=>x.addEventListener('click',()=>{const i=find(x.dataset.tp);if(i<0)return;const it=P.inv[i],tc=L.temperCost(it);if(P.gold<tc.gold||(P.mat[tc.mat]||0)<tc.n||it.t>=10)return;P.gold-=tc.gold;P.mat[tc.mat]-=tc.n;it.t++;au.sfx('anvil');done('levelup')}));
    b.querySelectorAll('[data-fg]').forEach(x=>x.addEventListener('click',()=>openForge(x.dataset.fg)));
    b.querySelectorAll('[data-cdx]').forEach(x=>x.addEventListener('click',()=>openCodex()));
    b.querySelectorAll('[data-gv]').forEach(x=>x.addEventListener('click',()=>{au.sfx('ui');if(ASC.gifts)ASC.gifts.open(x.dataset.gv)}));
    b.querySelectorAll('[data-svl]').forEach(x=>x.addEventListener('click',()=>{const worn=new Set(Object.values(P.eq));let d=0;const junk=P.inv.filter(it=>isJunk(it,worn));P.inv=P.inv.filter(it=>{if(junk.includes(it)){d+=L.salvage(it);return false}return true});P.dust=(P.dust||0)+d;toast(FG.got(d));done('salvage')}));
    if(again)b.scrollTop=sc;if(bagGo==='pick'){bagGo=null;const t=b.querySelector('#bagPick');if(t){const r=t.getBoundingClientRect(),br=b.getBoundingClientRect();if(r.top<br.top+40||r.top>br.bottom-120)b.scrollTop+=r.top-br.top-60}}});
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
/* The Forge sheet now lives in the Workshop's Forge tab (crafting.js, revamp job 4). The actions below are the old ones,
   unchanged; only where they go back to changed: re() redraws, back() leaves (the Workshop's gear list, or the Satchel). */
function fgSync(u){if(!fgPend||fgPend.u!==u)fgPend=null;if(fgArm!==u)fgArm=null;if(fgSoak!==u)fgSoak=null}
function openForge(u){if(ASC.craft&&ASC.craft.forge){ASC.craft.forge(u);return}const it=P.inv.find(x=>x.u===u);if(!it){openBag();return}fgSync(u);
  sheet(FG.forge,forgeHtml(it),b=>forgeBind(b,it,u,()=>openForge(u),()=>openBag()))}
function forgeBind(b,it,u,re,back){const L=ASC.loot;{
    const again=s=>{gearDirty();if(s)au.sfx(s);save();refreshHub();re()};
    b.querySelectorAll('[data-rr]').forEach(x=>x.addEventListener('click',()=>{const i=+x.dataset.rr,ec=L.enchantCost(it);if(P.gold<ec.gold||(P.dust||0)<ec.dust)return;if(it.en!=null&&it.en!==i)return;if(it.q!=null&&i===0)return;
      const opts=L.rerollOpts(it,i);if(!opts.length)return;P.gold-=ec.gold;P.dust-=ec.dust;it.rr=(it.rr||0)+1;it.en=i;fgPend={u,i,opts};again('orb')}));
    b.querySelectorAll('[data-pk]').forEach(x=>x.addEventListener('click',()=>{if(!fgPend)return;const j=+x.dataset.pk;if(j>=0&&fgPend.opts[j])it.af[fgPend.i]=fgPend.opts[j];fgPend=null;again(j>=0?'unlock':'ui')}));
    b.querySelectorAll('[data-im]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.im,ic=L.imprintCost(it);if(it.r<3||!L.ASP[k]||!(P.codex||{})[k]||P.gold<ic.gold||(P.dust||0)<ic.dust)return;P.gold-=ic.gold;P.dust-=ic.dust;it.as=k;toast(L.ASP[k].n);again('rankup')}));
    b.querySelectorAll('[data-sv]').forEach(x=>x.addEventListener('click',()=>{if(it.lk){toast('It is locked. Unlock it in the satchel first.');return}const worn=Object.values(P.eq).includes(u);if((it.r>=3||worn)&&fgArm!==u){fgArm=u;re();return}
      fgArm=null;fgPend=null;const i=P.inv.indexOf(it);if(i<0)return;for(const k in P.eq)if(P.eq[k]===u)delete P.eq[k];P.inv.splice(i,1);const d=L.salvage(it),sh=L.shine(it);P.dust=(P.dust||0)+d;P.codex=P.codex||{};if(sh){P.cm=P.cm||{};P.cm.shine=(P.cm.shine||0)+sh}
      let msg=FG.got(d)+(sh?' + '+sh+' Shine':'');if(it.as&&L.ASP[it.as]&&!P.codex[it.as]){P.codex[it.as]=1;msg=FG.learned(L.ASP[it.as].n)+' · '+msg}for(const f of (ASC.onSalvage||[]))try{const m=f(it);if(m)msg+=' · '+m}catch(e){console.warn('onSalvage',e)}toast(msg,3200);gearDirty();au.sfx('salvage');save();refreshHub();back(1)}));
    b.querySelectorAll('[data-po]').forEach(x=>x.addEventListener('click',()=>{const pc=L.polishCost(it);P.cm=P.cm||{};if(!L.canPolish(it)||(P.dust||0)<pc.dust||(P.cm.shine||0)<pc.shine)return;P.dust-=pc.dust;P.cm.shine-=pc.shine;const k=L.polish(it);toast(k>=0?'Big polish! '+L.affText(it.af[k],it):'Polished: rank '+it.pol+'/12');again(k>=0?'dropE':'select')}));
    b.querySelectorAll('[data-up]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.upg>0))return;const a=L.upgrade(it);if(!a)return;P.cm.upg--;toast('New bonus: '+L.affText(a,it));again('rankup')}));
    b.querySelectorAll('[data-rn]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.rrl>0))return;if(!L.rerollNums(it))return;P.cm.rrl--;toast('New numbers!');again('orb')}));
    b.querySelectorAll('[data-sk]').forEach(x=>x.addEventListener('click',()=>{P.cm=P.cm||{};if(!(P.cm.soak>0))return;if(fgSoak!==u){fgSoak=u;re();return}fgSoak=null;const r=L.soak(it);if(!r)return;P.cm.soak--;
      toast({greater:'Lucky! One bonus became ★ greater.',extra:'Nice! It got an extra bonus.',none:'Nothing happened. It\'s soaked now.',hurt:'Ouch. One bonus got weaker.'}[r]);again(r==='hurt'?'deny':r==='none'?'ui':'dropL')}));
    b.querySelectorAll('[data-bk]').forEach(x=>x.addEventListener('click',()=>{fgPend=null;fgArm=null;fgSoak=null;back()}));
  }
}
ASC.forge={html:forgeHtml,bind:forgeBind,sync:fgSync,dirty:gearDirty,lines:itemLines};
function openCodex(){const L=ASC.loot,cx=P.codex||{},fd=P.found||{},bs=Object.keys(P.bseen||{});const favBy={};for(const b of bs)for(const id of L.bossFav(b))(favBy[id]=favBy[id]||[]).push(b);
  const chase=L.chaseList(),nF=chase.filter(c=>fd[c.id]).length;
  const ch=`<div class="sec">Chase list · ${nF}/${chase.length} found</div><div class="note">Every unique and mythical item. Bosses each like two of them.</div>${chase.map(c=>{const h=!!fd[c.id],fb=favBy[c.id];return `<div class="card" style="border-left:3px solid ${h?c.col:'#444'};${h?'':'opacity:.6'}"><div class="tx"><b style="color:${h?c.col:'#999'}">${h?'':'? '}${esc(c.n)}</b><small>${c.kind} · ${SLOTN[c.s]||c.s}${h?'<br>'+esc(c.d):''}${fb?'<br><span class="gr">Drops more from: '+fb.map(esc).join(', ')+'</span>':''}</small></div></div>`}).join('')}<div class="sec">Aspects</div>`;
  sheet(FG.codex,`${ch}<div class="note">${FG.codexN}</div>${L.ASK.map(k=>{const a=L.ASP[k],h=!!cx[k];return `<div class="card" style="border-left:3px solid ${h?'#ffa63a':'#555'};${h?'':'opacity:.55'}"><div class="tx"><b style="color:${h?'#ffa63a':'#aaa'}">◆ ${esc(a.n)}</b><small>${esc(a.d)}${h?'':'<br><i>'+FG.unknown+'</i>'}</small></div></div>`}).join('')}<button class="btn wide" data-bk="1" style="margin-top:12px">${FG.back}</button>`,
    b=>b.querySelector('[data-bk]').addEventListener('click',()=>openBag()));
}
/* opening a cache: items flip in one by one, rarest last */
function openCache(k,pick){const L=ASC.loot;if(!L.BOX[k]||!(P.box[k]>0))return;if(P.inv.length+L.BOX[k].n>INV_MAX){toast('Make room in your satchel first.');return}
  P.box[k]--;bty('cache');const tk=Object.keys(L.TAB),items=(pick?[L.makeItem(tk[Math.floor(Math.random()*tk.length)],null,6,gearLv(),null,'u_'+pick)]:(k==='umt'?L.openBox(k,8+Math.floor(LGA[LGA.length-1]/4)).map(L.maxItem):L.openBox(k,gearLv()))).sort((a,b)=>a.r-b.r);items.forEach(x=>{P.inv.push(x);L.seen(P,x)});gearDirty();save();refreshHub();
  const best=items[items.length-1].r;
  sheet(L.BOX[k].name,`<div class="cache">${items.map((x,i)=>{const r=L.RAR[x.r];return `<div class="cflip" style="--c:${r.col};animation-delay:${.35+i*.55}s"><div class="cfh">${(ASC.gi?ASC.gi.tile(x,44):'')}<div><b style="color:${r.col}">${r.name}</b><span>${esc(L.name(x))}</span></div></div><small>${SLOTN[x.s]} · ${esc(L.statText(x))}${L.asText(x)?`<br><b style="color:#ffa63a">${esc(L.asText(x))}</b>`:''}${L.abText(x)?`<br><b style="color:#ff4f7b">${esc(L.abText(x))}</b>`:''}${x.um?`<br><b style="color:${L.UMC}">${esc(L.umText(x))}</b>`:''}${L.lore(x)?`<br><i>${esc(L.lore(x))}</i>`:''}</small></div>`}).join('')}</div>
  <div class="bcol" style="flex-direction:row;margin-top:12px">${P.box[k]>0?`<button class="btn p" id="cAgain">Open another (${P.box[k]})</button>`:''}<button class="btn" id="cBack">Satchel</button></div>`,
  b=>{const a=b.querySelector('#cAgain');if(a)a.addEventListener('click',()=>openCache(k));b.querySelector('#cBack').addEventListener('click',()=>openBag())});
  au.sfx('chest');setTimeout(()=>au.sfx('open'),260);items.forEach((x,i)=>setTimeout(()=>au.sfx(x.r>=6?'dropU':x.r>=3&&i===items.length-1?(x.r>=4?'loot':'levelup'):'coin'),350+i*550));
  if(best>=6)cxDrop(items[items.length-1]);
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


