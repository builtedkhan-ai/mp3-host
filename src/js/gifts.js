/* MEASURED — giving gear away (Dec 16, 2026).
   A "Give" button on any gear in the satchel (not worn, not locked, not Unmeasured).
   - Crew (world.js CREW: Bran, Teo, Marrow, Corin, Hanne, Isolde, once met): they WEAR it. Each has three spots:
     Hands (focus, gloves) = their hits do more damage, Body (coat, hood, boots) = Ren takes less damage while they
     fight next to him, Charm (ring, amulet) = their special comes back faster. A new piece in a filled spot sends the
     old piece back to the satchel (a swap, so the satchel never overflows). Crew > Gear can take a piece back.
     Power per piece by rarity (Common..Mythical) RV below, times how fresh it is (item level vs gearLv(), 40%..100%).
     Body counts half. So the most an ally can get: +15% their damage, 7.5% less damage to Ren, special 15% sooner.
     Allies only fight in jobs, Depths, rematches, replays and street fights (never a first-time story fight),
     so the story Brutal numbers do not move.
   - Home (Pia, Mom, Odile, Wex): they KEEP it (gone for good) and say thanks with a little coin (and Seam dust for
     Epic or better). Always less than selling or salvaging it, so there is nothing to farm.
   - Everyone reacts. Common to Rare: one line on a small card. Epic: one comic panel. Legendary: two panels.
     Mythical: a full three-panel comic page, over the top. Lines rotate so repeats are rare. Uses ASC.cx.panels
     (cinema.js), so it is skippable and works in both phone layouts; with cutscenes off it shows the card only.
   - Who is gone from the story (GONE) can't be given anything after that chapter. Add new deaths there.
   New allies: add them to CREW in world.js and they get gear spots for free. Give them lines in RX below
   (copy a short crew block); without lines they use the plain fallback.
   Save data lives on the player: P.wd.ag = {crewId:{h,b,t: item}}, P.wd.gv = {n:{who:gifts}, k:{'who.tier':next line}}.
   Old saves: both start empty. Save codes carry them (they are part of P). */
(function(){
'use strict';
const ASC=window.ASC||{},E=ASC.eng;
if(!E)return;
const esc=E.esc,L=()=>ASC.loot,Wd=()=>ASC.world;
const INV_MAX=120;

function WDg(){const P=E.P;if(!P)return null;const w=P.wd||(P.wd={});
  if(!w.ag||typeof w.ag!=='object'||Array.isArray(w.ag))w.ag={};if(!w.gv||typeof w.gv!=='object')w.gv={};
  if(!w.gv.n||typeof w.gv.n!=='object')w.gv.n={};if(!w.gv.k||typeof w.gv.k!=='object')w.gv.k={};return w}

/* ---------- ally gear ---------- */
const GRP={focus:'h',gloves:'h',coat:'b',hood:'b',boots:'b',ring:'t',ring1:'t',ring2:'t',amulet:'t',charm:'t'};
const GRN={h:'Hands',b:'Body',t:'Charm'};
const GRD={h:'hits harder',b:'you take less damage',t:'special comes sooner'};
const RV=[.03,.05,.07,.09,.12,.15];
function grpOf(it){let s=it&&it.s;try{s=L().slotOf(s)}catch(e){}return GRP[s]||'t'}
function val(it,g){if(!it||typeof it!=='object')return 0;const r=Math.max(0,Math.min(5,it.r|0)),lvF=Math.max(.4,Math.min(1,(+it.lv||1)/Math.max(1,E.gearLv())));return RV[r]*lvF*(g==='b'?.5:1)}
const pct=v=>Math.round(v*100);
function agOf(id){const w=WDg();if(!w)return {};const a=w.ag[id];return a&&typeof a==='object'?a:{}}
/* called by world.js when a crew helper joins a fight */
function arm(h){if(!h||!h.id)return;const a=agOf(h.id);h.gm=1+val(a.h,'h');h.gg=val(a.b,'b');h.gc=1-val(a.t,'t')}
function itName(it){try{return L().name(it)}catch(e){return 'gear'}}
function itCol(it){try{return L().col(it)}catch(e){return '#ccc'}}
function itRn(it){try{return L().rname(it)}catch(e){return ''}}
function crewLine(id){const a=agOf(id),parts=['h','b','t'].filter(g=>a[g]).map(g=>`${GRN[g]}: <b class="gvn" style="color:${itCol(a[g])}">${esc(itName(a[g]))}</b> (${g==='b'?pct(val(a[g],g))+'% less damage to you':g==='t'?'special '+pct(val(a[g],g))+'% sooner':'+'+pct(val(a[g],g))+'% damage'})`);
  return `<br><span class="gvw">${parts.length?parts.join(' · '):'Wearing nothing from you yet. Give gear from your satchel.'}</span>${parts.length?` <button class="btn fgb gvg" data-agv="${id}">Gear</button>`:''}`}
function bindCrew(el){el.querySelectorAll('[data-agv]').forEach(x=>x.addEventListener('click',()=>{E.au.sfx('ui');allySheet(x.dataset.agv)}))}
function allySheet(id){const P=E.P,a=agOf(id),nm=name(id);
  const rows=['h','b','t'].map(g=>{const it=a[g];return it?`<div class="card" style="border-left:3px solid ${itCol(it)}">${ASC.gi?ASC.gi.tile(it):''}<div class="tx"><b style="color:${itCol(it)}">${esc(itName(it))}</b><small>${esc(itRn(it))} · Lv ${it.lv|0} · ${GRN[g]}: ${GRD[g]} (${g==='h'?'+':''}${pct(val(it,g))}%)</small></div><button class="btn" data-tb="${g}">Take back</button></div>`
    :`<div class="card"><div class="tx"><b>${GRN[g]}</b><small>Empty. ${GRD[g][0].toUpperCase()+GRD[g].slice(1)} when filled.</small></div></div>`}).join('');
  E.sheet(nm+"'s gear",`<p class="gvd">${esc(nm)} wears what you give them in every fight they join with you. Old gear counts for less as you get stronger.</p>${rows}<button class="btn wide" data-bk="1" style="margin-top:8px">Back to crew</button>`,el=>{
    el.querySelectorAll('[data-tb]').forEach(x=>x.addEventListener('click',()=>{const g=x.dataset.tb,it=agOf(id)[g];if(!it)return;if(P.inv.length>=INV_MAX){E.toast('Your satchel is full.');return}
      delete WDg().ag[id][g];P.inv.push(it);E.au.sfx('eqCloth');E.toast(nm+' hands it back.');E.save();E.refreshHub();allySheet(id)}));
    el.querySelector('[data-bk]').addEventListener('click',()=>{E.au.sfx('ui');if(Wd()&&Wd().openCrew)Wd().openCrew();else E.closeSheet()})})}

/* ---------- who can get gifts ---------- */
/* people who leave the story for good, by the chapter id that takes them: no gifts once that chapter is done */
const GONE={pia:'c108',marrow:'c65',penhallow:'c77',a9_orrel:'c158',a6_grell:'c175',a8_aran:'c190'};
function gone(id){const c=GONE[id];if(!c)return false;const i=E.CHAP.findIndex(x=>x.id===c);return i>=0&&E.P.ch>i}
const HOME=[['pia','Your sister'],['maren','Your mom'],['odile','The landlady'],['wex','Runs the stall']];
function name(id){if(id==='maren')return 'Mom';try{return Wd().castName(id)}catch(e){return E.fillN((E.CAST[id]||{}).name||id)}}
function crewList(){const W=Wd();if(!W||!W.CREW)return [];return Object.keys(W.CREW).filter(id=>E.CAST[id]&&W.crewOpen(id)&&!gone(id))}
function homeList(){const P=E.P;return HOME.filter(([id])=>E.CAST[id]&&!gone(id)&&(id!=='wex'||E.LGC(P.ch)>=2))}
function thanks(it){const Lo=L();const coin=Math.max(1,Math.round(Lo.sell(it)*.25)),dust=it.r>=3?Math.max(1,Math.round(Lo.salvage(it)*.25)):0;return {coin,dust}}
function thanksTxt(t){return t.coin+' coin'+(t.dust?' + '+t.dust+' Seam dust':'')}

/* ---------- portraits for the cards ---------- */
const PURL={};
function pUrl(id){if(PURL[id])return PURL[id];try{const o=E.portImg(id);if(o&&o.c){PURL[id]=o.c.toDataURL('image/webp',.85);return PURL[id]}}catch(e){}return ''}
function face(id,cls){const u=pUrl(id);if(!u)fillFaces();return u?`<img class="gvf ${cls||''}" src="${u}" alt="">`:`<span class="gvf gvx ${cls||''}" data-gvp="${id}">${esc(name(id)[0])}</span>`}
/* portraits load in the background: swap the letter for the face once it is ready */
let ffT=0;function fillFaces(n){clearTimeout(ffT);n=n||0;ffT=setTimeout(()=>{let left=0;document.querySelectorAll('[data-gvp]').forEach(el=>{const u=pUrl(el.dataset.gvp);if(!u){left++;return}
  const im=document.createElement('img');im.className=el.className.replace('gvx','');im.src=u;im.alt='';el.replaceWith(im)});if(left&&n<20)fillFaces(n+1)},250)}

/* ---------- the give sheet ---------- */
let armed=null;
function open(u){const P=E.P;if(!P)return;const it=(P.inv||[]).find(x=>x.u===u);if(!it){E.toast('That piece is gone.');return}
  if(it.r>=6){E.toast('The Unmeasured piece won\'t leave your hand.');return}
  if(Object.values(P.eq||{}).includes(u)){E.toast('Take it off first.');return}
  if(it.lk){E.toast('It is locked. Unlock it first.');return}
  const cl=crewList(),hl=homeList(),g=grpOf(it);
  for(const id of cl.concat(hl.map(h=>h[0])))pUrl(id);
  const big=it.r>=3,ar=w=>armed&&armed.u===u&&armed.w===w;
  const cr=cl.map(id=>{const a=agOf(id),old=a[g],nv=val(it,g),ov=val(old,g),d=nv-ov;
    return `<div class="card gvr">${face(id)}<div class="tx"><b>${esc(name(id))} <span class="gvd">· wears it</span></b><small>${GRN[g]}: ${old?`<span style="color:${itCol(old)}">${esc(itName(old))}</span> (comes back to you)`:'empty'}<br>${g==='b'?'You take '+pct(nv)+'% less damage':g==='t'?'Special '+pct(nv)+'% sooner':'+'+pct(nv)+'% damage'} <span class="${d>0?'up':d<0?'dn':'dim'}">${d>0?'▲ better':d<0?'▼ worse than now':'= same'}</span></small></div><button class="btn ${ar(id)?'r':'p'}" data-gw="${id}">${ar(id)?'Sure?':'Give'}</button></div>`}).join('');
  const t=thanks(it),gv=WDg().gv.n;
  const hm=hl.map(([id,tag])=>`<div class="card gvr">${face(id)}<div class="tx"><b>${esc(name(id))} <span class="gvd">· ${esc(tag)}</span></b><small>Keeps it. Says thanks with ${esc(thanksTxt(t))}.${gv[id]?' Gifts so far: '+gv[id]+'.':''}</small></div><button class="btn ${ar(id)?'r':'p'}" data-gw="${id}">${ar(id)?'Sure?':'Give'}</button></div>`).join('');
  const head=`<div class="card" style="border-left:3px solid ${itCol(it)}">${ASC.gi?ASC.gi.tile(it):''}<div class="tx"><b style="color:${itCol(it)}">${esc(itName(it))}</b><small><span style="color:${itCol(it)}">${esc(itRn(it))}</span> · Lv ${it.lv|0} · Sell ${L().sell(it)} coin</small></div></div>`;
  E.sheet('Give',`${head}<p class="gvd">Who gets it? Giving can't be undone${big?'. Tap Give twice for good gear':''}.</p>`+
    (cr?`<div class="sec">Crew · they wear it in fights with you</div>${cr}`:'')+
    (hm?`<div class="sec">Home · they keep it</div>${hm}`:'')+
    (!cr&&!hm?'<div class="note">Nobody to give it to yet.</div>':'')+
    `<button class="btn wide" data-bk="1" style="margin-top:8px">Back to satchel</button>`,el=>{
    el.querySelectorAll('[data-gw]').forEach(x=>x.addEventListener('click',()=>{const w=x.dataset.gw;
      if(big&&!(armed&&armed.u===u&&armed.w===w)){armed={u,w};E.au.sfx('ui');open(u);return}
      armed=null;give(u,w)}));
    el.querySelector('[data-bk]').addEventListener('click',()=>{armed=null;E.au.sfx('ui');back()})})}
function back(){const d=ASC.dbg;if(d&&d.openBag)d.openBag();else E.closeSheet()}

function give(u,who){const P=E.P,w=WDg(),i=P.inv.findIndex(x=>x.u===u);if(i<0||!w)return;const it=P.inv[i];
  if(it.r>=6||it.lk||Object.values(P.eq||{}).includes(u))return;
  const crew=crewList().includes(who),home=homeList().some(h=>h[0]===who);if(!crew&&!home)return;
  P.inv.splice(i,1);let res={who,crew};
  if(crew){const g=grpOf(it),a=w.ag[who]&&typeof w.ag[who]==='object'?w.ag[who]:(w.ag[who]={});if(a[g]){P.inv.push(a[g]);res.back=a[g]}a[g]=it;res.g=g}
  else{const t=thanks(it);P.gold+=t.coin;if(t.dust)P.dust=(P.dust||0)+t.dust;res.t=t}
  w.gv.n[who]=(w.gv.n[who]||0)+1;
  E.save();E.refreshHub();react(who,it,res)}

/* ---------- reactions ---------- */
function tierOf(it){return it.r>=5?'my':it.r===4?'lg':it.r===3?'ep':'lo'}
function pick(who,tier,list){const w=WDg(),k=who+'.'+tier,n=w.gv.k[k]|0;w.gv.k[k]=n+1;return list[n%list.length]}
const fill=(s,it)=>{const n=itName(it);let t=E.fillN(String(s));if(/^the /i.test(n))t=t.split('the {item}').join(n);return t.split('{item}').join(n)};
function panelsFor(who,it,tier,line){const R=RX[who]||RX._,bg=R.bg||'hub',icon=ASC.gi&&ASC.gi.pic?ASC.gi.pic(it):null,item={icon,col:itCol(it)};
  const mk=q=>{const p=Object.assign({bg,who},q);if(p.say)p.say=fill(p.say,it);if(p.cap)p.cap=fill(p.cap,it);
    if(p.who==='me'){p.side=p.side||'l';if(p.item){p.item=item;p.ix=.72;p.iy=.42}}
    else if(p.item){p.item=item;p.side=p.side||'r';p.ix=.27;p.iy=.58}
    if(p.who==='-')delete p.who;
    /* keep the sound word off the speech bubble (bubbles sit high in the panel) */
    if(p.say&&p.sfxw&&p.sfxpos!=='b')p.sfxpos='bl';return p};
  if(tier==='ep')return [mk({say:line,item:1,move:'bounce',fx:['sparks'],sfxw:R.ew||'OH!',sfxc:'#ffd36a',sfxpos:'tl',cam:'in'})];
  return line.map(mk)}
function lastLine(tier,line){if(tier==='lo'||tier==='ep')return line;for(let i=line.length-1;i>=0;i--)if(line[i].say&&line[i].say!=='...')return line[i].say;return ''}
function react(who,it,res){const R=RX[who]||RX._,tier=tierOf(it),line=pick(who,tier,R[tier]||RX._[tier]);
  const fin=()=>result(who,it,res,tier,fill(lastLine(tier,line),it));
  E.au.sfx(tier==='my'?'dropM':tier==='lg'?'dropL':tier==='ep'?'dropE':'coin');
  if(tier!=='lo'&&ASC.cx&&!ASC.cx.off&&ASC.cx.panels){E.closeSheet();setTimeout(()=>ASC.cx.panels(panelsFor(who,it,tier,line),fin),tier==='my'?380:200)}else fin()}
function result(who,it,res,tier,said){const nm=name(who);
  const what=res.crew?`${esc(nm)} is wearing it now. ${res.g?GRN[res.g]+': '+(res.g==='b'?'you take '+pct(val(it,res.g))+'% less damage':res.g==='t'?'special '+pct(val(it,res.g))+'% sooner':'+'+pct(val(it,res.g))+'% damage')+'.':''}${res.back?`<br>${esc(itName(res.back))} is back in your satchel.`:''}`
    :`Thank-you: <span class="gold">+${res.t.coin} coin</span>${res.t.dust?` · <span style="color:#bfe9ff">+${res.t.dust} Seam dust</span>`:''}`;
  E.sheet('Given',`<div class="gvres gv-${tier}"><div class="gvfx">${face(who,'gvbig')}<span class="gvsp"></span></div><div class="gvq">“${esc(said)}”</div><div class="gvby">${esc(nm)}</div>
    <div class="card" style="border-left:3px solid ${itCol(it)};margin-top:12px">${ASC.gi?ASC.gi.tile(it):''}<div class="tx"><b style="color:${itCol(it)}">${esc(itName(it))}</b><small>${what}</small></div></div></div>
    <button class="btn p wide" data-bk="1" style="margin-top:8px">Back to satchel</button>`,el=>el.querySelector('[data-bk]').addEventListener('click',()=>{E.au.sfx('ui');back()}))}

/* ---------- the lines. Simple words. {N} = Ren's name, {item} = the gift's name.
   lo: Common-Rare, one line each. ep: Epic, one line on one panel. lg: Legendary, two panels. my: Mythical, three.
   A panel: say (speech), cap (a caption box), who ('me' = Ren, '-' = nobody; default the receiver), item:1 shows the gift,
   move (bounce shake faint zoom), fx, sfxw (sound word), cam (in out shake), see cinema.js panel kit. ---------- */
const RX={
  _:{bg:'hub',lo:['Thanks!','Oh, nice. Thank you.'],ep:['This is great. Thank you!'],
    lg:[[{say:'For me? Really?',cam:'in',item:1},{say:'Thank you. I mean it.',move:'bounce',fx:['gold']}]],
    my:[[{who:'me',item:1,cap:'{N} hands over the {item}.'},{say:'WHAT?!',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'WHAT'},{say:'Best. Day. Ever.',move:'bounce',fx:['confetti','gold']}]]},
  odile:{bg:'office',ew:'OH?',
    lo:['Is this rent? This isn\'t rent. ...I\'ll take it.','Thanks. I\'ll put it with the other things tenants "gave" me.','A gift. Huh. Your mother raised you right. Mostly.'],
    ep:['That\'s nice. That\'s actually nice. Don\'t tell anyone I said nice.','I\'m going to sell this. Not now. After a respectful amount of time.'],
    lg:[[{say:'Wait. Is this real? Bite it. No, I\'ll bite it.',cam:'shake',move:'shake',item:1,sfxw:'WAIT'},{say:'I\'m raising everyone\'s rent. Except yours. Yours goes DOWN.',move:'bounce',fx:['gold'],sfxw:'HA!',sfxpos:'tl'}],
        [{say:'You found this in a sewer? And you\'re giving it to ME?',cam:'in',item:1},{say:'I\'m not crying. The building is damp. It\'s the Canal Board\'s fault.',move:'bounce',fx:['hearts'],sfxw:'SNIFF',sfxc:'#7fc8ff'}]],
    my:[[{who:'me',item:1,cap:'{N} hands Odile the {item}.'},{say:'That\'s a MYTHICAL. In my OFFICE. Near my PAPERS.',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'WHAAAT'},{say:'...',move:'faint',fx:['stars','gold'],sfxw:'THUD',sfxpos:'b',cap:'Odile faints. Neatly. Onto her money box.'}],
        [{say:'How much is this worth? Don\'t answer. I\'ll faint.',cam:'in',item:1},{say:'New rule from the boss! Rent is FREE! For ONE day! Today! It\'s almost over!',cam:'shake',move:'bounce',fx:['burst','confetti'],sfxw:'YESSS'},{say:'I\'m framing it. Over the door. With a lock. And a smaller lock on that lock.',move:'zoom',fx:['gold']}]]},
  wex:{bg:'market',ew:'OOH!',
    lo:['Thanks! I\'ll sell it. To you. Tomorrow. Two pence.','Is this for me or for the shop? ...It\'s for the shop.','"Worn by the Masked Caster." That\'s worth double now.'],
    ep:['This goes in the window. Not for sale. Unless someone asks.','Epic? EPIC? I\'m writing EPIC on the sign. Big letters.'],
    lg:[[{say:'No. NO. You can\'t just GIVE people this!',cam:'shake',move:'shake',item:1,sfxw:'GASP'},{say:'I\'m selling little wooden copies. Ten pence. You get a cut. A small one.',move:'bounce',fx:['gold'],sfxw:'KA-CHING',sfxc:'#ffd36a'}],
        [{say:'Can I touch it? I\'m touching it. I touched it.',cam:'in',item:1},{say:'Line forms HERE! One penny to LOOK at it! Two to breathe near it!',move:'bounce',fx:['confetti'],sfxw:'STEP UP',sfxpos:'tl'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Wex the {item}.'},{say:'A MYTHICAL?! For FREE?! What\'s the catch? There\'s no catch?! WHAT\'S THE CATCH?!',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'WHAAAT'},{say:'I\'m rich. I\'m RICH. I\'m buying a hat. A hat for my hat.',move:'bounce',fx:['gold','confetti'],sfxw:'KA-CHING',sfxc:'#ffd36a'}],
        [{say:'Okay. Okay. Stay calm. Business face.',cam:'in',item:1},{say:'EEEEEEEEE!',cam:'shake',move:'shake',fx:['lines'],sfxw:'EEEEE',sfxc:'#ff7ab8',cap:'Business face lasts one second.'},{say:'Deluxe edition! Glows in the dark! Seven feet tall! I don\'t know how yet!',move:'bounce',fx:['burst','gold']}]]},
  pia:{bg:'room',ew:'HUH',
    lo:['Thanks. Is this a bribe? It feels like a bribe.','I\'ll use it as a bookmark. A very heavy bookmark.','Mom will ask where it came from. I\'m saying you.'],
    ep:['Okay, this is actually cool. Don\'t look at me while I say that.','Chapter nine says gifts make people owe you. I don\'t owe you. Thanks though.'],
    lg:[[{say:'Where did you get this? Tell me exactly. With numbers.',cam:'in',item:1},{say:'I\'m wearing it to school. Everyone will ask. I\'ll say "it\'s nothing."',move:'bounce',fx:['sparks'],sfxw:'HMPH',sfxc:'#ff7ab8'}],
        [{say:'This is worth more than our whole flat.',cam:'shake',move:'shake',item:1,sfxw:'HUH'},{say:'I did the math. Twice. It\'s worth more than our STREET.',cam:'in',fx:['gold'],move:'zoom'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Pia the {item}.'},{say:'Is this a MYTHICAL? Is my brother a SECRET LORD?',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'WHAT'},{say:'I\'m never doing homework again. I\'m going to be a DUCHESS.',move:'bounce',fx:['confetti','gold'],sfxw:'HMPH',sfxc:'#ff7ab8'}],
        [{say:'Okay. I\'m calm. I\'m very calm.',cam:'in',item:1},{say:'I\'m not calm. I\'M NOT CALM.',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'AAAAH'},{say:'...Thanks. You\'re the best brother. That never leaves this room.',move:'bounce',fx:['hearts']}]]},
  maren:{bg:'room',ew:'OH!',
    lo:['That\'s sweet, love. Did you pay for it? ...Good.','Thank you. It can go next to the drawing you made when you were six.','Put it on the shelf. No, the other shelf. The good shelf.'],
    ep:['Oh, that\'s lovely. Where did you... no. I don\'t want to know.','This is more than drain money. Are you eating? You look thin.'],
    lg:[[{say:'Is this stolen? Look at me. Is it stolen?',cam:'in',move:'shake',item:1},{say:'It\'s not stolen. Oh. OH. Come here. Hug. Now.',move:'bounce',fx:['hearts'],sfxw:'SQUEEZE',sfxc:'#ff7ab8'}],
        [{say:'I\'m wearing this to work.',cam:'in',item:1},{say:'And I\'m NOT saying where it\'s from. Let them wonder.',move:'bounce',fx:['gold','sparks'],sfxw:'HA!'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Mom the {item}.'},{say:'{N}. Where. Did. You. Get. This.',cam:'shake',move:'shake',fx:['lines'],sfxw:'WHAT'},{say:'You EARNED it? My baby EARNED a Mythical?! I\'m making the good soup!',move:'bounce',fx:['confetti','hearts'],sfxw:'MY BABY',sfxc:'#ff7ab8'}],
        [{say:'I need to sit down.',cam:'in',move:'faint',fx:['stars'],item:1},{say:'I\'m on the floor. That\'s fine. The floor is fine.',cam:'shake',fx:['burst'],sfxw:'BUMP'},{say:'Help me up. Then I\'m telling EVERY neighbour. Twice.',move:'bounce',fx:['gold','hearts']}]]},
  bran:{bg:'hub',ew:'HM.',
    lo:['Hm. Thanks.','I\'ll wear it. Don\'t make it a thing.','Fits. Ish. Onion?'],
    ep:['Good. That\'s a good one. My cut stays the same.','Huh. Nobody gives me things. I don\'t know where to look.'],
    lg:[[{say:'For me?',cam:'in',item:1},{say:'...I\'ll take ONE percent less of your cut. One. Don\'t push it.',move:'bounce',fx:['gold'],sfxw:'HMPH'}],
        [{say:'Hold my onions.',cam:'in',item:1},{say:'I\'m going to hit something with this. Something big. Today.',cam:'shake',move:'shake',fx:['lines','burst'],sfxw:'CRACK'}]],
    my:[[{who:'me',item:1,cap:'{N} hands Bran the {item}.'},{say:'...',cam:'in',move:'shake',cap:'Bran says nothing for a very long time.'},{say:'I\'M GOING TO PUNCH THE CANAL.',cam:'shake',move:'bounce',fx:['burst','lines'],sfxw:'BWOOM'}],
        [{say:'Is this a joke? The onion man gets a Mythical?',cam:'shake',move:'shake',item:1,sfxw:'WHAT'},{say:'I\'m crying. It\'s the onions. I don\'t have onions right now. Shut up.',cam:'in',fx:['hearts'],sfxw:'SNIFF',sfxc:'#7fc8ff'},{say:'New deal. Fifty fifty. For one week. Then we go back.',move:'bounce',fx:['gold','confetti'],sfxw:'DEAL'}]]},
  teo:{bg:'wall',ew:'OH!',
    lo:['Oh! I\'ll grow a tomato in it. You can\'t? We\'ll see.','Thanks! Gift for a gift. I\'ll find you a plant.'],
    ep:['This is great. I\'m wearing it. Also I\'m putting a flower on it.'],
    lg:[[{say:'For me? Nobody gives ME things. I give THEM things.',cam:'in',item:1},{say:'Hanne! HANNE! Write this down! Someone gave ME a thing!',cam:'shake',move:'bounce',fx:['confetti'],sfxw:'HANNE!'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Teo the {item}.'},{say:'A MYTHICAL. I have to sit. I\'m sitting on a tomato. Worth it.',cam:'shake',move:'faint',fx:['burst','stars'],sfxw:'SPLAT',sfxc:'#ff4a3a'},{say:'I\'m naming it Gerald. Gerald and I are going to fight now.',move:'bounce',fx:['gold','hearts']}]]},
  marrow:{bg:'wall',ew:'HM!',
    lo:['Noted. Good.','Kit check passed. Barely.'],
    ep:['Fine work. That goes in the book.'],
    lg:[[{say:'Is this regulation?',cam:'in',item:1},{say:'It is NOW. Write it down. Marrow approves.',move:'bounce',fx:['gold'],sfxw:'SALUTE'}]],
    my:[[{who:'me',item:1,cap:'{N} hands the Sergeant the {item}.'},{say:'Line up. Everyone. LINE UP. Look what I got.',cam:'shake',move:'shake',fx:['lines'],sfxw:'ATTENTION!'},{say:'Double soup for the whole wall. Tonight. Sergeant\'s orders.',move:'bounce',fx:['confetti','gold'],sfxw:'SOUP!'}]]},
  corin:{bg:'office',ew:'OH.',
    lo:['Thank you, Vey. I\'ll log it.','Acceptable. More than.'],
    ep:['A fine piece. I\'m writing a report about how fine it is.'],
    lg:[[{say:'I need to measure this.',cam:'in',item:1},{say:'I measured it. It broke the measure. I need a new measure.',cam:'shake',move:'shake',fx:['sparks'],sfxw:'TWANG'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Lt. Vasse the {item}.'},{say:'This is not in any book. I\'ve read ALL the books.',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'WHAT'},{say:'I\'ll write it up. Forty pages. With drawings. Some of me, holding it.',move:'bounce',fx:['gold','sparks']}]]},
  hanne:{bg:'office',ew:'OOH',
    lo:['Writing that down. New column: gifts.','Filed. Under "nice".'],
    ep:['Good numbers on this one. I\'m making a chart.'],
    lg:[[{say:'Nine years of notes. Nobody ever gave me anything.',cam:'in',item:1},{say:'New column! "Things Vey gave me." It has ONE thing! I love it!',move:'bounce',fx:['confetti'],sfxw:'SCRIBBLE'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Hanne the {item}.'},{say:'I need a bigger notebook. I need a bigger DRAWER.',cam:'shake',move:'shake',fx:['lines'],sfxw:'WHAT'},{say:'Everybody OUT of the office! This drawer is for the Mythical now!',move:'bounce',fx:['burst','gold'],sfxw:'SLAM'}]]},
  isolde:{bg:'wall',ew:'HM.',
    lo:['One. Noted.','Cute. I\'ll keep it.'],
    ep:['Not bad. You\'ve got taste. Some.'],
    lg:[[{say:'You\'re giving this away? Who taught you that?',cam:'in',item:1},{say:'Fine. I\'m impressed. That\'s one. Don\'t expect two.',move:'bounce',fx:['sparks'],sfxw:'ONE'}]],
    my:[[{who:'me',item:1,cap:'{N} gives Isolde the {item}.'},{say:'Nobody\'s surprised me in four years. Do that again and I\'ll fall over.',cam:'shake',move:'shake',fx:['burst','lines'],sfxw:'OH'},{say:'...I fell over. Help me up. I\'m counting this as a win for me.',move:'faint',fx:['stars','gold'],sfxw:'THUD',sfxpos:'b'}]]}
};

ASC.gifts={open,give,arm,crewLine,bindCrew,allySheet,val,thanks,crewList,homeList,RX,GONE,RV,
  /* for test bots and the balance sim: put gear on an ally, e.g. ASC.gifts.dress('bran',5) */
  dress(id,r,lv){const w=WDg();if(!w)return;lv=lv||E.gearLv();w.ag[id]={h:{r,lv,s:'gloves',u:'t1'},b:{r,lv,s:'coat',u:'t2'},t:{r,lv,s:'amulet',u:'t3'}}}};
})();
