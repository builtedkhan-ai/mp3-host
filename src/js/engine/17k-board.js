/* ---- the expedition board (five cuts, Dec 22 2026) ----
   One hub button and one sheet for every fight outside the story: jobs, the Depths, the Pit (with the weekly Open Tally) and Ubers,
   with the three daily notices (bounties) on top of the first tab. The fights, rewards and saved progress are the old ones
   (P.jd, P.pw, P.dp, P.ub, P.bt). New: Depths floors and Ubers pay ore (materials.js DORE, UBORE below). */
const BDT=[['now','Today','--ic-bty'],['jobs','Jobs','--ic-jobs'],['depth','Depths','--ic-depth'],['pit','The Pit','--ic-pit'],['uber','Ubers','--ic-uber']];
const BDBG={now:'market',jobs:'hub',depth:'sewer',pit:'pit',uber:'tower'};
let bdTab='now';
/* ore each Uber pays on every kill: [ore, how many] */
const UBORE=[[['o_star',4]],[['o_storm',3]],[['o_adam',5],['o_drown',5]],[['o_deep',4]]];
const bdG=k=>`<i class="gico"><b class="gim" style="--ic:var(${k})"></b></i>`;
const bdOre=l=>ASC.mats?l.map(([id,n])=>`<span class="rc bdo"><i class="wsic" style="--mi:${ASC.mats.icon(ASC.mats.icOf(id))};--c:${ASC.mats.col(id)}"></i>${esc(ASC.mats.name(id))}${n?' ×'+n:''}</span>`).join(''):'';
const bdDim=t=>`<p class="bdp">${t}</p>`;
/* --- jobs --- */
function bdJob(j){const lock=jobLock(j),n=P.jd[j.id]||0,giver=j.giver&&CAST[j.giver]?CAST[j.giver].name:'';
  return `<div class="card gc ${lock?'lock':''}">${lock?uiIco('lock'):bdG('--ic-jobs')}<div class="tx"><b>${esc(j.name)}</b><small>${n?`<span class="tagp">Done ×${n}</span>`:''}${[giver?esc(giver):'',lock?lock:esc(fillN(j.desc||j.blurb||''))].filter(Boolean).join(' · ')}</small><span class="rch">${uiChip('coins',((j.reward&&j.reward.gold)||0)+' coin')}${uiChip('xp',((j.reward&&j.reward.xp)||0)+' XP')}</span></div>${lock?'':`<button class="btn p" data-j="${esc(j.id)}">Take it</button>`}</div>`}
/* the best paid first, new ones before ones already done, locked ones last */
const bdPay=j=>(j.reward&&j.reward.gold)||0,bdSort=l=>l.slice().sort((a,b)=>(!!jobLock(a)-!!jobLock(b))||(!!P.jd[a.id]-!!P.jd[b.id])||bdPay(b)-bdPay(a));
function bdJobs(){const list=bdSort(JOBS.filter(jobOpen));
  return bdDim('<i>Odile pins work up by the door. Repeatable. The pay is what it is.</i>')+(adR()>=1.4?bdDim(ADX.board):'')+(list.map(bdJob).join('')||'<p>Nothing on the board yet.</p>')+(LGC(P.ch)<14?bdDim('<i>More work goes up as the story moves on.</i>'):'')}
/* --- the Depths --- */
function bdLand(f){const o=ASC.mats?ASC.mats.depthOres(f).slice().reverse().map(id=>[id]):[];
  return `<div class="card gc">${bdG('--ic-depth')}<div class="tx"><b>${esc(fmt(DT.dStart,{n:f}))}</b><span class="rch">${bdOre(o)}</span></div><button class="btn p" data-df="${f}">${esc(DT.dTake)}</button></div>`}
function bdLands(){const s=dState(),l=[1];for(let f=6;f<=s.best+1;f+=5)l.push(f);return l.reverse()}
function bdDepth(){if(!dOpen())return bdDim('<i>'+esc(DT.dLocked)+'</i>');const s=dState(),m=ASC.mats,nx=m&&m.DORE.find(x=>x[1]>s.best&&!m.found(x[0])&&(x[0]!=='o_unkept'||(P.ws&&P.ws.kiln)));
  return bdDim('<i>'+esc(DT.dIntro)+'</i>')+`<div class="card"><div class="tx"><b>${esc(fmt(DT.dBest,{n:s.best}))}</b><small>${esc(fmt(DT.dRuns,{n:s.runs}))} · ${esc(DT.dCkpt)} Every floor pays ore, and a warden floor pays double.${nx?`<br>Next new ore: <span style="color:${m.col(nx[0])}">${esc(m.name(nx[0]))}</span> on floor ${nx[1]}.`:''}<br>${esc(fmt(DT.dPot,{n:P.pot}))}</small></div></div>`+bdLands().slice(0,8).map(bdLand).join('')}
/* --- the Pit and the Open Tally --- */
function bdTally(){if(LGC(P.ch)<8||P.lv<10)return '';const t=weeklyTally(),wins=P.pw[t.id]||0;
  return `<div class="card gc bdw">${bdG('--ic-pit')}<div class="tx"><b>${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${esc(t.blurb)}<br>${t.rounds.map(r=>esc(fillN(BOSS[r.boss].name))).join(' · ')}</small></div><button class="btn p" data-wk="1">${esc(DT.tEnter)}</button></div>`}
function bdPitCard(t,i){const lock=LGC(P.ch)<pitMinCh(t)||P.lv<(t.req||1),wins=P.pw[t.id]||0;
  return `<div class="card gc ${lock?'lock':''}">${lock?uiIco('lock'):bdG('--ic-pit')}<div class="tx"><b>${esc(t.name)}</b><small>${wins?`<span class="tagp">Won ×${wins}</span>`:''}${lock?(LGC(P.ch)<pitMinCh(t)?'Not yet.':'Needs level '+t.req):esc(fillN(t.blurb||''))}<br>${(t.rounds||[]).length} bouts · Entry ${t.entry||0} · Purse ${(t.prize&&t.prize.gold)||0}</small></div>${lock?'':`<button class="btn p" data-t="${i}" ${P.gold<(t.entry||0)?'disabled':''}>Enter</button>`}</div>`}
function bdPit(){if(LGC(P.ch)<6)return bdDim('<i>Wex keeps mentioning a place under the old tannery. You haven\'t gone. Yet.</i>');
  return bdDim('<i>Under the old tannery. Masks on, no papers, no witnesses that matter. You can fight properly here.</i>')+bdTally()+(PITS.map(bdPitCard).join('')||'<p>No cards tonight.</p>')}
/* --- Ubers --- */
function bdUb(u,i){const d=BOSS[u.id];if(!d)return '';if(!ubSeen(u.id))return `<div class="card gc lock">${uiIco('lock')}<div class="tx"><b>???</b><small>${esc(UB.hidden)}</small></div></div>`;
  const r=(P.ub&&P.ub[u.id])||{k:0,best:0},ok=P.lv>=u.lv;
  return `<div class="card gc">${bdG('--ic-uber')}<div class="tx"><b>${esc(fillN(d.name||'?'))}</b><small>${esc(fmt(UB.tier,{n:ubTier(u)}))} · ${r.k?esc(fmt(UB.kills,{n:r.k}))+' · '+esc(fmt(UB.best,{t:fmtT(r.best)})):esc(UB.never)}</small><span class="rch">${bdOre(UBORE[i])}</span></div>${ok?`<button class="btn p" data-ub="${i}">${esc(UB.fight)}</button>`:`<span class="tagp">${esc(fmt(UB.need,{n:u.lv}))}</span>`}</div>`}
function bdUber(){if(P.lv<30)return bdDim('<i>'+esc(UB.locked)+'</i>');return bdDim('<i>'+esc(UB.intro)+'</i>')+UBL.map(bdUb).join('')}
/* --- today: the notices, then the best next thing of each kind --- */
function bdNotices(){const s=bState(),hrs=Math.ceil(((s.day+1)*864e5+new Date().getTimezoneOffset()*6e4-Date.now())/36e5);
  return `<div class="sec">Notices · new in ${hrs}h</div><div class="bdn">`+s.l.map((b,i)=>{const p=Math.min(1,b.n/b.g);
    return `<div class="card ${b.c?'did':''}"><div class="tx"><b>${esc(fmt(DT['bk_'+b.k],{g:b.g}))}</b><small>${b.n} / ${b.g} · ${esc(fmt(DT.bGot,{g:120+P.lv*25}))}</small><div class="xpb" style="margin-top:6px"><i style="width:${p*100}%"></i></div></div>${b.c?`<span class="tagp">${esc(DT.bDone)}</span>`:p<1?'':`<button class="btn p" data-b="${i}">${esc(DT.bClaim)}</button>`}</div>`}).join('')+`</div>${bdDim(esc(s.all?DT.bAll.replace(/:.*/,'.'):DT.bAll))}`}
function bdNow(){const job=bdSort(JOBS.filter(j=>jobOpen(j)&&!jobLock(j)))[0];
  const ub=P.lv>=30?UBL.map((u,i)=>[u,i]).filter(([u])=>ubSeen(u.id)&&P.lv>=u.lv):[],u=ub.find(([x])=>!(P.ub&&P.ub[x.id]&&P.ub[x.id].k))||ub[ub.length-1];
  const wk=LGC(P.ch)>=8&&P.lv>=10&&!P.pw[weeklyTally().id]?bdTally():'';
  const l=[job?bdJob(job):'',dOpen()?bdLand(bdLands()[0]):'',wk,u?bdUb(u[0],u[1]):''].filter(Boolean);
  return bdNotices()+`<div class="sec">Good for you now</div>`+(l.join('')||'<p>Nothing on the board yet.</p>')}
/* --- the sheet --- */
const bdHtml=()=>`<div class="hmtabs bdt">${BDT.map(t=>`<button class="${bdTab===t[0]?'on':''}" data-bd="${t[0]}"><i class="hmic" style="--mi:var(${t[2]})"></i><span>${t[1]}</span>${t[0]==='now'&&bReady()?`<em>${bReady()}</em>`:''}</button>`).join('')}</div><div class="hmban"><canvas width="600" height="150"></canvas></div><div class="bdb">${({now:bdNow,jobs:bdJobs,depth:bdDepth,pit:bdPit,uber:bdUber})[bdTab]()}</div>`;
function bdBan(el){const cv=el.querySelector('.hmban canvas');if(!cv)return;let k=0;const nm=BDBG[bdTab];
  const draw=()=>{if(!cv.isConnected)return;const g=cv.getContext('2d');try{art.bg(nm,g,cv.width,cv.height,T||k,{})}catch(_){}
    const gr=g.createLinearGradient(0,cv.height*.45,0,cv.height);gr.addColorStop(0,'rgba(11,14,20,0)');gr.addColorStop(1,'rgba(11,14,20,.85)');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);if(++k<14)setTimeout(draw,k<6?150:500)};draw()}
function bdBind(b){bdBan(b);const on=(q,f)=>b.querySelectorAll(q).forEach(x=>x.addEventListener('click',()=>f(x))),go=f=>{sheetLock=null;closeSheet();f()};
  on('[data-bd]',x=>{au.sfx('ui');openBoard(x.dataset.bd)});
  on('[data-j]',x=>go(()=>startJob(JOBS.find(j=>j.id===x.dataset.j))));
  on('[data-t]',x=>go(()=>startPit(+x.dataset.t)));
  on('[data-wk]',()=>go(()=>{const t=weeklyTally();playScript(t.intro,{kind:'pit',bg:'pit',music:'tourney',done:()=>bracket(t,0)})}));
  on('[data-df]',x=>go(()=>{const s=dState();s.runs++;save();dChoose(+x.dataset.df)}));
  on('[data-ub]',x=>go(()=>ubFight(UBL[+x.dataset.ub])));
  on('[data-b]',x=>{const s=bState(),it=s.l[+x.dataset.b];if(!it||it.c||it.n<it.g)return;it.c=1;P.gold+=120+P.lv*25;P.box=P.box||{};P.box.lock=(P.box.lock||0)+1;
    if(!s.all&&s.l.every(z=>z.c)){s.all=1;P.box.reliq=(P.box.reliq||0)+1;au.sfx('rankup')}else au.sfx('loot');save();refreshHub();openBoard()})}
function openBoard(t){if(BDT.some(x=>x[0]===t))bdTab=t;sheet('Expedition board',bdHtml(),bdBind)}
/* the old names, still used by the test bots */
const openDepths=()=>openBoard('depth'),openUbers=()=>openBoard('uber'),openBounties=()=>openBoard('now');
$('mBoard').addEventListener('click',()=>{au.sfx('ui');openBoard('now')});
ASC.board={open:openBoard,UBORE};
