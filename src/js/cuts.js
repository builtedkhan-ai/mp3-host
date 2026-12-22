/* cuts.js: the "five cuts" (Dec 22, 2026). No story in here.
   Once per save, turns everything owned from the removed parts into coin, materials, ore or Seam dust, and says so on one card.
   Removed: Bench and Jeweller stations (moved into the Forge), Binding, Study, oils, smelting timers, cut inlays, planter boxes and
   seeds, Requests, building projects, boss keepsakes, Shine, and the gathering run in Quiet work.
   It runs first in ASC.saveClean (this file loads before crafting.js and home.js), so nothing is dropped before it is paid for.
   Save: p.cut5 = {v:1, show:0|1, coin, dust, mats:{id:n}, why:[text]}. A save that has p.cut5 is never converted again.
   The tables below are the old prices, kept only for paying back. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};
const E=()=>ASC.eng,M=()=>ASC.mats;
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const num=(v,hi)=>{v=Math.floor(+v);return isFinite(v)&&v>0?Math.min(v,hi||1e6):0};
const SHINE=50;     /* dust for each Shine: what one Shine now costs in dust when you polish */
const UPG={forge:[[['b_iron',6],['c_clay',10],.5],[['b_brass',8],['k_stone',10],1],[['b_mythril',8],['b_ember',4],1.6],[['b_adam',10],['o_heart',1],2.5]],
  bench:[[['g_timber',10],['b_copper',4],.5],[['k_stone',10],['b_iron',6],1],[['b_brass',8],['m_peat',10],1.6]],
  jewel:[[['o_prism',2],['b_silver',4],.6],[['b_gold',6],['o_diamond',2],1.2]]};
const OIL={o_fire:['o_cinder',1],o_frost:['o_rime',1],o_silver:['b_silver',1],o_storm:['o_storm',1],o_shade:['m_wisp',1]};
const SEED={sd_moss:['g_moss',4],sd_lily:['c_lily',4],sd_flax:['x_thread',5],sd_reed:['m_reed',4],sd_thyme:['k_thyme',3],sd_garlic:['m_garlic',3],sd_lichen:['i_lichen',3],sd_wort:['s_wort',2],sd_snow:['f_lichen',2],sd_poppy:['h_poppy',2]};
function chapterPay(p){const e=E();let ch=p.ch|0;try{if(e&&e.LGC)ch=e.LGC(p.ch|0)}catch(_){}return 280*Math.pow(Math.max(1,(p.tier|0)+Math.floor(ch/4)),1.3)}

function convert(p){if(!p||p.cut5||!M())return;
  const w=obj(p.ws),h=obj(p.home),mats={},why=[];let coin=0,dust=0;const cp=chapterPay(p);
  const mat=(id,n)=>{n=num(n);if(n&&M().def(id))mats[id]=(mats[id]||0)+n};
  const pay=f=>{coin+=Math.round(cp*f)};
  const part=(txt,f)=>{const c0=coin,d0=dust,m0=JSON.stringify(mats);f();if(coin!==c0||dust!==d0||JSON.stringify(mats)!==m0)why.push(txt)};
  if(p.ws)part('Bars still in the smelter',()=>{if(Array.isArray(w.sm))w.sm.forEach(q=>q&&typeof q.b==='string'&&mat(q.b,num(q.n,999)));delete w.sm});
  part('Oils',()=>{const b=obj(w.bag);for(const id in OIL){const n=num(b[id],9999);if(n){mat(OIL[id][0],OIL[id][1]*n);mat('x_oil',2*n);pay(.04*n)}delete b[id]}
    if(w.oil&&OIL[w.oil.id]){mat(OIL[w.oil.id][0],OIL[w.oil.id][1]);mat('x_oil',2)}delete w.oil});
  part('Cut inlays',()=>{const b=obj(w.bag);for(const id of Object.keys(b))if(id.slice(0,3)==='in_'){const n=num(b[id],9999),s=id.slice(3),d=M().def(s);
    if(n&&d){mat(s,(d.g>=3?1:2)*n);if(d.g<=1)mat('o_tin',2*n);else mat(d.g<=2?'b_silver':'b_gold',n);pay(.06*(d.g+1)*n)}delete b[id]}});
  part('Study progress',()=>{const s=obj(w.study);for(const k in s){const v=Math.min(100,num(s[k]));if(v)pay(.1*Math.ceil(v/25));
    if(k.slice(0,2)==='u_'&&v>=100){w.pat=obj(w.pat);w.pat[k.slice(2)]=1}}delete w.study});
  part('Boss keepsakes',()=>{for(const o of [obj(p.ms),obj(p.msf)])for(const k of Object.keys(o))if(k.slice(0,2)==='k:'){if(o===p.ms)pay(.15*num(o[k]));delete o[k]}});
  /* stations: the best of the three levels becomes the Forge level, and the other two are paid back */
  part('Station levels you no longer need',()=>{if(!w.lv)return;const lv=obj(w.lv),t=['forge','bench','jewel'].map(k=>[k,Math.max(1,Math.min(UPG[k].length+1,num(lv[k])||1))]);
    const top=t.reduce((a,b)=>b[1]>a[1]?b:a);for(const [k,l] of t){if(k===top[0])continue;for(let i=0;i<l-1;i++){const u=UPG[k][i];mat(u[0][0],u[0][1]);mat(u[1][0],u[1][1]);pay(u[2])}}
    lv.forge=top[1];delete lv.bench;delete lv.jewel});
  part('Rain barrel',()=>{const o=obj(w.home);if(o.barrel){mat('g_timber',8);mat('b_iron',2);mat('t_kelp',4);pay(.75)}delete o.barrel});
  part('Planter boxes and seeds',()=>{if(Array.isArray(h.beds))h.beds.forEach(b=>{const s=b&&SEED[b.s];if(s)mat(s[0],s[1])});
    const s=obj(h.seeds);for(const k in s)if(SEED[k]){const d=M().def(SEED[k][0]);pay(.05*(1+(d?d.g:0))*num(s[k],999))}delete h.beds;delete h.seeds;delete h.got});
  part('Materials given to building projects',()=>{const o=obj(h.proj);for(const k in o){const g=obj(obj(o[k]).g);for(const id in g)mat(id,g[id])}delete h.proj;delete h.req;delete h.trader});
  part('Shine',()=>{const c=obj(p.cm);dust+=num(c.shine)*SHINE;delete c.shine});
  if(p.pz&&p.pz.q&&Array.isArray(p.pz.q.list)){const q=p.pz.q,keep=[],done=[];q.list.forEach((x,i)=>{if(!x||x.k==='gather')return;if(Array.isArray(q.done)&&q.done.indexOf(i)>=0)done.push(keep.length);keep.push(x)});q.list=keep;q.done=done}
  if(Array.isArray(p.inv))for(const it of p.inv)if(it&&typeof it==='object'){delete it.bs;delete it.bd}   /* bonuses already bound stay on the piece */
  p.ms=obj(p.ms);p.msf=obj(p.msf);for(const id in mats){p.ms[id]=Math.min(1e6,num(p.ms[id])+mats[id]);if(!p.msf[id])p.msf[id]=1+(p.ch|0)}
  p.gold=Math.min(1e9,num(p.gold,1e9)+coin);p.dust=Math.min(1e9,num(p.dust,1e9)+dust);
  p.cut5={v:1,show:why.length?1:0,coin,dust,mats,why}}
(ASC.saveClean=ASC.saveClean||[]).unshift(convert);

/* ---------- the card: once, in the hub, only if something was turned in ---------- */
function card(){const e=E(),p=e&&e.P,c=p&&p.cut5;if(!c||!c.show||e.mode!=='hub'||e.isOpen())return false;const m=M(),es=e.esc,ids=Object.keys(c.mats).sort((a,b)=>m.def(b).g-m.def(a).g);
  e.sheet('Tidied up',`<p style="margin:0 0 10px;color:var(--dim)">Some parts of the game are gone, so there is less to manage. Here is what you got for what you had in them.</p>
    <div class="cutgot">${c.coin?`<span><i class="wsic" style="--mi:var(--gi-coin);--c:#e8c77a"></i>${c.coin.toLocaleString('en-US')} coin</span>`:''}${c.dust?`<span><i class="wsic" style="--mi:var(--gi-gem);--c:#c9a7ff"></i>${c.dust.toLocaleString('en-US')} Seam dust</span>`:''}${ids.map(id=>`<span><i class="wsic" style="--mi:${m.icon(m.icOf(id))};--c:${m.col(id)}"></i>${es(m.name(id))} ×${c.mats[id]}</span>`).join('')}</div>
    <p style="margin:10px 0;color:var(--dim);font-size:14px">For: ${es(c.why.join(', ').toLowerCase())}.</p><button class="btn p wide" id="cutOk">Good</button>`,b=>b.querySelector('#cutOk').addEventListener('click',()=>e.closeSheet()));
  c.show=0;e.save();return true}
const old=HK.toHub;HK.toHub=function(m){const r=typeof old==='function'?old(m):undefined;let n=0;const t=()=>{const p=E()&&E().P;if(!p||!p.cut5||!p.cut5.show||n++>8)return;if(!card())setTimeout(t,2500)};setTimeout(t,1100);return r};
ASC.cuts={convert,card,SHINE};
})();
