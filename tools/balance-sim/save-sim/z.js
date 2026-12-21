const D=ASC.dbg;
window.loadZ=function(){const p=JSON.parse(window.__ZSAVE);const c=D.cleanSave?D.cleanSave(p)||p:p;D.P=c;D.gearDirty();return D.P}
const sleep=()=>new Promise(r=>setTimeout(r,0));
window.zf=async function(q,opt){opt=opt||{};window.__noLoop=1;window.__fast=1;q=JSON.parse(JSON.stringify(q));
  const P=D.P;if(!opt.keep)P.adp=JSON.parse(JSON.stringify(opt.adp||{r:2.2,n:130,pw:1.6}));P.pot=4;P.nas=3;
  D.startBattle(q,()=>{},{story:0});const B=D.B;B.sd=1;B._aw=ASC.eng?ASC.eng.AW:1200;B._ah=ASC.eng?ASC.eng.AH:1200;
  const live=new Set(),ttk=[],types={};let dmg=0,lastHp=B.p.hp,minHp=1,big=0,sk={t:0},el=0;
  const bs=window.SIM?null:null;
  while(!B.ended&&B.t<(opt.max||240)){for(let i=0;i<6&&!B.ended;i++){window.__bs(B,sk);D.ub(1/30);
    const h=B.p.hp;if(h<lastHp){dmg+=lastHp-h;big=Math.max(big,(lastHp-h)/B.p.max)}lastHp=h;minHp=Math.min(minHp,h/B.p.max);
    const cur=new Set(B.en);for(const e of B.en)if(!live.has(e)&&e.hp>0&&B.t>=e.born)live.add(e);for(const e of [...live]){if(e.hp<=0||!cur.has(e)){live.delete(e);if(!e.boss){ttk.push(Math.max(0,B.t-e.born));types[e.type]=(types[e.type]||0)+1;if(e.elite)el++}else{ttk.boss=B.t}}}}await sleep()}
  for(const k of ['a','d','w','s'])D.keys[k]=false;D.setAtk(false);
  ttk.sort((a,b)=>a-b);const med=ttk.length?ttk[ttk.length>>1]:0;
  const W=B.won;try{if(B.ended&&!B._shown){ASC.dbg.adUpd&&0}}catch(e){};return {id:q.id,t:Math.round(B.t),won:B.won?1:0,kills:ttk.length,el,medTTK:+med.toFixed(2),p90:+(ttk[Math.floor(ttk.length*.9)]||0).toFixed(2),bossT:ttk.boss?Math.round(ttk.boss):null,dmgPct:+(dmg/B.p.max).toFixed(2),minHp:+minHp.toFixed(2),big:+big.toFixed(2),types,adp:P.adp.r}}
window.ZS={
 info(){const P=loadZ();const out=[`lv${P.lv} tier${P.tier} ch${P.ch} maxHp${D.maxHp()} atk${D.atk()} GB ${JSON.stringify(D.GB())}`];
  for(let c=P.ch-2;c<=P.ch+2;c++){const C=D.CHAP[c];const bs=(C.steps||[]).filter(s=>s.battle).map(s=>s.battle);out.push(`#${c} ${C.id} req${C.req} act${C.act} battles: `+bs.map(b=>`${b.id}[t${b.tier} ${b.mission||''} ${b.boss||''} w:${JSON.stringify(b.waves||[]).slice(0,120)}]`).join(' | '))}
  return out.join('\n')},
 async ch(c,reps){loadZ();c=+c;reps=+reps||2;const out=[];for(const s of D.CHAP[c].steps){if(!s.battle)continue;for(let r=0;r<reps;r++){loadZ();out.push(JSON.stringify(await zf(s.battle)))}}return out.join('\n')},
 async jobs(n,reps){const P=loadZ();const js=D.JOBS.filter(j=>!j.minCh||true);const out=[];const list=js.slice(0,+n||999);for(const j of list){const bs=(j.steps||[]).filter(s=>s.battle).map(s=>s.battle);if(j.battle)bs.push(j.battle);for(const q of bs.slice(0,1)){loadZ();out.push(j.id+' '+JSON.stringify(await zf(q)))}}return out.join('\n')}
};

window.ZS.avg=async function(c,gear,reps){c=+c;const out=[];for(const s of ASC.dbg.CHAP[c].steps){if(!s.battle)continue;for(let r=0;r<(+reps||1);r++){window.SIM._mk(c,gear||'avg');const P=ASC.dbg.P;const g=ASC.dbg.GB();out.push(`lv${P.lv} t${P.tier} hp${ASC.dbg.maxHp()} atk${ASC.dbg.atk()} crd${Math.round(g.crd||0)} knk${Math.round(g.knk||0)} `+JSON.stringify(await zf(s.battle,{adp:{r:1,n:0}})))}}return out.join('\n')};
window.ZS.zdps=function(){loadZ();const g=ASC.dbg.GB();return JSON.stringify({sk:ASC.dbg.P.sk,kit:ASC.dbg.P.kit})};
window.ZS.seq=async function(chs,rounds){loadZ();const P0=ASC.dbg.P;const ad={r:2.2,n:130,pw:1.6};P0.adp=ad;const out=[];chs=String(chs).split(',').map(Number);
 for(let r=0;r<(+rounds||3);r++)for(const c of chs)for(const s of ASC.dbg.CHAP[c].steps){if(!s.battle)continue;const keepAdp=JSON.parse(JSON.stringify(ASC.dbg.P.adp));loadZ();ASC.dbg.P.adp=keepAdp;
  const f=await zf(s.battle,{keep:1});ASC.dbg.adUpdate(f.won,false);out.push(`r${r} ${f.id} t${f.t} won${f.won} kills${f.kills} TTK ${f.medTTK}/${f.p90} boss ${f.bossT} minHp ${f.minHp} big ${f.big} | k ${ASC.dbg.P.adp.k} kb ${ASC.dbg.P.adp.kb} kd ${ASC.dbg.P.adp.kd} types ${Object.keys(f.types).join(',')}`)}
 return out.join('\n')};
window.ZS.src=async function(c,idx){loadZ();const q=ASC.dbg.CHAP[+c].steps.filter(s=>s.battle)[+idx||0].battle;const D=ASC.dbg;const acc={};let tot=0;
 const orig=window.__hitHook=function(e,before,after){const d=Math.max(0,before-after);tot+=d;Error.stackTraceLimit=40;let st=(new Error()).stack.split('\n').slice(2).map(l=>{const m=l.match(/game\.html:(\d+):(\d+)/);return m?m[1]+':'+m[2]:''}).filter(x=>x&&!/^(112796|113272|113279|11279\d):/.test(x)).slice(0,3).join('<');acc[st]=(acc[st]||0)+d};
 const f=await zf(q,{adp:{r:2.2,n:130,pw:1.6,k:1,kb:1,kd:1}});const L=Object.entries(acc).sort((a,b)=>b[1]-a[1]).slice(0,25).map(([k,v])=>(v/tot*100).toFixed(1)+'% '+k);return JSON.stringify(f)+'\n'+L.join('\n')};
window.ZS.base=async function(chs,gear){const out=[];for(const c of String(chs).split(',').map(Number)){const bs=ASC.dbg.CHAP[c].steps.filter(s=>s.battle).map(s=>s.battle);for(const q of bs){window.SIM._mk(c,gear||'avg');const f=await zf(q,{adp:{r:1,n:0}});out.push(`#${c} ${q.id} t${q.tier} ${q.mission||''}${q.boss?' boss':''} lv${ASC.dbg.P.lv} won${f.won} T${f.t} TTK ${f.medTTK}/${f.p90} minHp ${f.minHp} big ${f.big} kills ${f.kills} new ${['imp','sapper','volley','warden','cutpurse','chanter','cart','brute'].filter(k=>f.types[k]).join(',')}`)}}return out.join('\n')};
window.ZS.gear=async function(c,rls,ass){loadZ();const P=ASC.dbg.P;const rl=String(rls).split(','),as=String(ass).split(',');let i=0,j=0;for(const s in P.eq){const it=P.inv.find(x=>x.u===P.eq[s]);if(!it)continue;it.rl=null;it.um=null;it.ku=null;it.ab=null;it.as=as[j++%as.length]}
 const L=ASC.loot;for(const r of rl){const sl=L.RELIC[r].s;const slot=sl==='ring'?'ring1':sl;const it=P.inv.find(x=>x.u===P.eq[slot]);if(it)it.rl=r}ASC.dbg.gearDirty();
 const q=ASC.dbg.CHAP[+c].steps.filter(s=>s.battle)[0].battle;const f=await zf(q,{adp:{r:1,n:0}});return JSON.stringify(f)+'\n'+JSON.stringify(ASC.dbg.B.rl.n)+' '+JSON.stringify(ASC.dbg.GB().rl)+JSON.stringify(ASC.dbg.GB().as)};
window.ZS.run=async function(from,to,gear){let ad={r:1,n:0};const out=[];for(let c=+from;c<=+to;c++){for(const s of ASC.dbg.CHAP[c].steps){if(!s.battle)continue;window.SIM._mk(c,gear||'avg');ASC.dbg.P.adp=ad;
 const f=await zf(s.battle,{keep:1});ASC.dbg.adUpdate(f.won,!!s.battle.canLose);ad=ASC.dbg.P.adp;out.push(`#${c} ${s.battle.id} t${s.battle.tier} ${s.battle.mission||''} won${f.won} T${f.t} TTK ${f.medTTK} minHp ${f.minHp} big ${f.big} k ${ad.k} kb ${ad.kb} kd ${ad.kd} r ${ad.r}`)}}return out.join('\n')};
