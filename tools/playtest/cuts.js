/* The five cuts (Dec 22, 2026): old saves turned into coin and ore once, the expedition board, and a source for all 21 ores.
   usage: node tools/playtest/cuts.js por|lan [outDir]   (serve the repo on :8765 first; PW_CHROMIUM=<chrome path> if needed)
   Runs a copy of Z's save as it is, then the same save with something in every removed part. The save file is only read. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/cuts-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const Z=JSON.parse(fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8'));
let bad=0;const L=s=>console.log(s);const ok=(c,m)=>{if(!c)bad++;L((c?'OK   ':'FAIL ')+m)};
const now=Date.now();
const FULL=Object.assign({},Z,{cm:Object.assign({},Z.cm,{shine:12}),ms:{'k:a1_deacon':3,b_iron:2},msf:{'k:a1_deacon':1,b_iron:1},
  ws:{lv:{bench:3,forge:2,kitchen:2,jewel:2,kiln:1},pick:3,tools:{hatchet:2,rod:1,lantern:1},pouch:1,sm:[{b:'b_copper',n:5,end:now+9e6},{b:'b_iron',n:2,end:1}],
    bag:{o_fire:2,in_c_glass:1,in_o_diamond:1,m_trout:3,bm_blast:1,lure_bristle:1},meal:{id:'m_trout',n:2},oil:{id:'o_frost'},home:{bed:1,barrel:1},study:{q3:50,u_sky:100},rec:{m_bun:1},open:{},made:9},
  home:{beds:[{s:'sd_moss',t:1,end:2,rain:0,roll:1},null,{s:'sd_poppy',t:now,end:now+9e6,rain:0,roll:1},null,null,null],seeds:{sd_flax:4},got:1,req:{day:'x',list:[]},trader:{day:'x',list:[{t:'seed',id:'sd_moss',n:2,price:5}]},
    proj:{bridge:{g:{k_stone:12,g_timber:15,b_iron:6},done:1},gutters:{g:{c_clay:4},done:0}},fish:{g1:{n:2,best:1.1,g:0}},shop:null,st:{}},
  pz:Object.assign({},Z.pz||{d:{},s:{}},{q:{day:'x',list:[{k:'fish',seed:1},{k:'gather',seed:2},{k:'lock',seed:3}],done:[1,2]}})});
(async()=>{const opt={args:(process.env.PW_ARGS||'--no-sandbox --disable-gpu').split(' ')};if(process.env.PW_CHROMIUM)opt.executablePath=process.env.PW_CHROMIUM;
 const b=await pw.chromium.launch(opt);const errs=[];
 const boot=async(save)=>{const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'});
   await ctx.addInitScript(s=>{if(!localStorage.getItem('ctInit')){localStorage.setItem('msr.save',s);localStorage.setItem('ctInit','1')}},JSON.stringify(save));
   const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&/hk|jx|home|ws|mats|saveClean|kiln|out/.test(m.text()))errs.push(m.text().slice(0,200))});
   await p.goto((process.env.URL||'http://localhost:8765/en/')+'?cx=off');await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.home&&ASC.board,null,{timeout:120000});await sleep(1200);return p};
 const enter=async p=>{await p.evaluate(()=>document.querySelector('#tCont').click());await sleep(1000)};
 const shot=(p,n)=>sleep(400).then(()=>p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:72}));
 const click=(p,sel)=>p.evaluate(s=>{const x=document.querySelector(s);if(!x||x.disabled)return 0;x.click();return 1},sel).then(async r=>{await sleep(180);return r});
 /* ---- 1. Z's save as it is ---- */
 const plain=async()=>{const p=await boot(Z);await enter(p);const a=await p.evaluate(()=>{const P=ASC.dbg.P;return {gold:P.gold,dust:P.dust,inv:P.inv.length,lv:P.lv,ch:P.ch,cut:P.cut5,eq:JSON.stringify(P.eq),box:JSON.stringify(P.box),mat:JSON.stringify(P.mat),shine:P.cm.shine}});
   L('Z SAVE '+JSON.stringify(a.cut));ok(a.cut&&a.cut.v===1&&!a.cut.why.length,'nothing in Z\'s save belonged to a removed part');
   ok(a.gold===Z.gold&&a.dust===Z.dust&&a.inv===Z.inv.length&&a.lv===Z.lv&&a.ch===Z.ch&&a.eq===JSON.stringify(Z.eq)&&a.mat===JSON.stringify(Z.mat),'coin, dust, gear, level, chapter and monster parts are untouched');ok(a.shine===undefined,'no Shine left');
   await shot(p,'00-hub');const tiles=await p.evaluate(()=>[...document.querySelectorAll('#hub .menu .btn')].filter(x=>x.offsetParent).map(x=>x.textContent.trim()));L('TILES '+tiles.join(' | '));
   ok(tiles.some(t=>/Expeditions/.test(t))&&!tiles.some(t=>/Job board|The Pit|The Depths|Bounties|Ubers/.test(t)),'one Expeditions tile in place of five');
   /* the board */
   await click(p,'#mBoard');for(const t of ['now','jobs','depth','pit','uber']){await click(p,`#shB [data-bd="${t}"]`);await sleep(300);await shot(p,'1-board-'+t);
     const o=await p.evaluate(()=>{const s=document.getElementById('shB');return {go:s.querySelectorAll('[data-j],[data-df],[data-t],[data-wk],[data-ub],[data-b]').length,over:s.scrollWidth-s.clientWidth,bad:/undefined|NaN|null/.test(s.textContent)}});ok(o.over<=1&&!o.bad&&(t==='now'||o.go>0),'board '+t+': '+o.go+' buttons, fits the screen')}
   const n=await p.evaluate(()=>{const D=ASC.dbg,q=s=>{ASC.board.open(s);return document.querySelectorAll('#shB .card').length};return {jobs:q('jobs'),pit:q('pit'),uber:q('uber')}});L('CARDS '+JSON.stringify(n));
   /* a bounty can be claimed */
   const cl=await p.evaluate(()=>{const P=ASC.dbg.P;P.bt.l[0].n=P.bt.l[0].g;P.bt.l[0].c=0;const g=P.gold,x=P.box.lock|0;ASC.board.open('now');document.querySelector('#shB [data-b="0"]').click();return P.gold>g&&(P.box.lock|0)===x+1&&P.bt.l[0].c===1});ok(cl,'a finished notice pays coin and a cache');
   /* each kind of fight starts, and winning pays */
   const start=async(tab,sel,nm,after)=>{await p.evaluate(t=>ASC.board.open(t),tab);await sleep(150);const r=await click(p,'#shB '+sel);await sleep(500);if(after)await after();let on=0;
     for(let k=0;k<120&&!on;k++){on=await p.evaluate(()=>ASC.dbg.mode==='battle'&&!!ASC.dbg.B);if(!on){await p.evaluate(()=>{const k=document.getElementById('bkGo'),c=document.querySelector('#choice:not(.hide) button');if(k&&ASC.eng.isOpen())k.click();else if(c)c.click();else document.getElementById('dlg').click()});await sleep(120)}}
     ok(r&&on,nm+' starts from the board')};
   const home=async()=>{await p.evaluate(()=>{const D=ASC.dbg;D.toHub()});await sleep(400)};
   await start('depth','[data-df]','the Depths',async()=>{ok(await p.evaluate(()=>/Go down/.test(document.getElementById('shB').textContent)&&!!document.querySelector('#shB .bdo')),'the floor choice shows its ore');await shot(p,'2-floor');await click(p,'#shB [data-o="0"]');await sleep(400)});
   const ore0=await p.evaluate(()=>Object.assign({},ASC.dbg.P.ms));await p.evaluate(()=>ASC.dbg.win());
   for(let k=0;k<40;k++){await sleep(300);const s=await p.evaluate(()=>{const r=document.querySelector('#res:not(.hide) .btn:not(.hide)');if(r&&r.offsetParent){[...document.querySelectorAll('#res .btn')].filter(x=>x.offsetParent)[0].click();return 0}return /Floor/.test(document.getElementById('shT').textContent)&&ASC.eng.isOpen()&&ASC.dbg.mode==='hub'});if(s)break}
   await shot(p,'2b-floor-won');const got=await p.evaluate(a=>{const m=ASC.dbg.P.ms;return Object.keys(m).filter(k=>/^o_/.test(k)&&m[k]>(a[k]||0)).map(k=>k+' '+(m[k]-(a[k]||0)))},ore0);ok(got.length>0,'clearing a floor pays ore: '+got.join(', '));await home();
   await start('jobs','[data-j]','a job');await home();await start('pit','[data-t]','the Pit');await home();await start('pit','[data-wk]','the Open Tally');await home();
   await start('uber','[data-ub]','an Uber');await home();
   /* every ore: open every gate the way a player would, and check a real source */
   const src=await p.evaluate(()=>{const m=ASC.mats,P=ASC.dbg.P,out={};const depth={};for(const [id,f] of m.DORE)depth[id]=f;P.ws.kiln=1;
     for(const id of m.ORES){let n=0;const a=[];if(depth[id]){const f=depth[id];for(let i=0;i<400;i++)for(const [x,k] of m.depthDrop(f))if(x===id||id==='o_unkept'&&x==='ul')n+=k;a.push('Depths '+f+(n?'':' (NEVER DROPPED)'))}
       ASC.board.UBORE.forEach((l,i)=>{if(l.some(x=>x[0]===id))a.push('Uber '+(i+1))});const d=m.M[id];if(d.pick!=null&&id!=='o_star'&&id!=='o_storm')for(const pl of d.pl)if(ASC.outPl.PLACES[pl]||(ASC.outPl.PLACES.find&&ASC.outPl.PLACES.find(q=>q.id===pl)))a.push('trip '+pl+' ('+(d.pick==='L'?'lantern':'pick '+d.pick)+')');
       if(id==='o_heart'){a.push('smelt '+d.from.map(x=>x.join(' ')).join('+'));n=1}out[id]=[n,a.join(', ')]}return out});
   for(const id in src)L('  ORE '+id+': '+src[id][1]);ok(Object.keys(src).length===21&&Object.values(src).every(x=>x[0]>0),'all 21 ores have a source that works');
   /* every material a recipe asks for has a source: fights by place, fishing, the Market, Hanne, the Depths, lords that exist */
   const miss=await p.evaluate(()=>{const m=ASC.mats,C=ASC.craft,E=ASC.eng,ok={};m.DORE.forEach(x=>ok[x[0]]=1);['o_heart','x_thread','x_oil','lord_heart','ul','wild_core'].forEach(x=>ok[x]=1);
     const areas={};const walk=(st,o)=>{for(const s of st||[]){if(!s||Array.isArray(s))continue;if(s.battle){areas[s.battle.area||s.battle.bg]=1}for(const k of ['then','else','steps'])if(Array.isArray(s[k]))walk(s[k]);if(Array.isArray(s.choice))for(const c of s.choice)walk(c&&c.steps)}};E.CHAP.forEach(c=>walk(c.steps));E.JOBS.forEach(j=>{walk(j.steps);if(j.battle)areas[j.battle.area]=1});['sewer','mine','city','swamp','hall','tower','rift'].forEach(a=>areas[a]=1);
     const pls={};for(const a in areas){const pl=m.placeOf(a);if(pl)pls[pl]=1}
     for(const id in m.M){const d=m.M[id];if(d.k==='bar')ok[id]=1;else if(d.k==='fish')ok[id]=1;else if(['wood','herb','beast','curio'].includes(d.k)&&d.pl.some(x=>pls[x]))ok[id]=1}
     ['l_bristle','l_clog','l_pincer'].forEach(x=>ok[x]=1);const bad=[];const need=(n,l)=>l.forEach(([id])=>{if(!ok[id])bad.push(n+' needs '+id)});
     for(const r of C.REC){if(r.grp==='Lures'&&!['bristle','clog','pincer'].includes(r.lord))continue;need(r.id,typeof r.need==='function'?r.need():r.need)}
     for(const id in C.INL)need('inlay',C.inlInfo(id).need);for(const k of ASC.kiln.ORDER)need('kiln '+k,[[ASC.kiln.cost(k).tr,1]]);return {places:Object.keys(pls),bad}});
   L('FIGHT PLACES '+miss.places.join(','));ok(!miss.bad.length,'every recipe can be made from things you can find'+(miss.bad.length?': '+miss.bad.join('; '):''));
   await p.context().close()};
 /* ---- 2. the same save with something in every removed part ---- */
 const full=async()=>{const p=await boot(FULL);await enter(p);await sleep(1400);const card=await p.evaluate(()=>/Tidied up/.test(document.getElementById('shT').textContent)&&ASC.eng.isOpen());ok(card,'the "Tidied up" card shows once');await shot(p,'3-tidied');
   const a=await p.evaluate(()=>{const P=ASC.dbg.P;return {gold:P.gold,dust:P.dust,cut:P.cut5,ms:P.ms,ws:P.ws,home:P.home,q:P.pz.q,shine:P.cm.shine}});
   L('TURNED IN '+JSON.stringify(a.cut));const m=a.cut.mats;
   ok(a.dust===Z.dust+600,'12 Shine became 600 dust');ok(a.gold===Z.gold+a.cut.coin&&a.cut.coin>0,'coin added: '+a.cut.coin);
   ok(m.b_copper>=5&&m.b_iron>=8&&m.o_cinder===2&&m.o_rime===1&&m.c_glass===2&&m.o_diamond>=1&&m.k_stone>=12&&m.g_moss===4&&m.h_poppy===2&&m.c_clay>=14,'bars, ore, stones, plants and project materials came back');
   ok(a.ws.lv.forge===3&&a.ws.lv.kitchen===2&&!a.ws.lv.bench&&!a.ws.lv.jewel,'best station level (3) is now the Forge level');
   ok(a.ws.pick===3&&a.ws.tools.hatchet===2&&a.ws.pouch===1&&a.ws.home.bed===1&&!a.ws.home.barrel&&a.ws.rec.m_bun===1&&a.ws.meal.n===2,'picks, tools, pouch, bed, recipes and the eaten meal are kept');
   ok(a.ws.bag.m_trout===3&&a.ws.bag.bm_blast===1&&a.ws.bag.lure_bristle===1&&!a.ws.bag.o_fire&&!a.ws.bag.in_c_glass,'meals, bombs and lures are kept');ok(a.ws.pat.sky===1&&!a.ws.study,'a finished Unmeasured study is now a known pattern');
   ok(!Object.keys(a.ms).some(k=>/^k:/.test(k))&&!a.home.beds&&!a.home.seeds&&!a.home.proj&&a.home.fish.g1.n===2,'keepsakes and planters gone, Fish book kept');
   await click(p,'#cutOk');ok(await p.evaluate(()=>!ASC.eng.isOpen()),'the card closes');
   await p.evaluate(()=>{ASC.dbg.save()});await p.reload();await p.waitForFunction(()=>window.ASC&&ASC.board,null,{timeout:120000});await sleep(1000);await enter(p);await sleep(2500);
   const c=await p.evaluate(()=>{const P=ASC.dbg.P;return {gold:P.gold,dust:P.dust,ms:JSON.stringify(P.ms),open:ASC.eng.isOpen()&&/Tidied/.test(document.getElementById('shT').textContent)}});
   ok(c.gold===a.gold&&c.dust===a.dust&&c.ms===JSON.stringify(a.ms)&&!c.open,'a reload pays nothing twice and shows no card');
   for(const [t,s] of [['forge','gear'],['forge','craft'],['forge','smelt'],['forge','tools'],['forge','kiln'],['forge','up'],['kitchen','cook']]){await p.evaluate(([t,s])=>ASC.craft.open(t,{sub:s}),[t,s]);await shot(p,'4-'+t+'-'+s);const o=await p.evaluate(()=>{const s=document.getElementById('shB');return s.scrollWidth-s.clientWidth});ok(o<=1,t+' '+s+' fits the screen')}
   await p.evaluate(()=>{ASC.world.openJournal('guide')});await sleep(200);await click(p,'#shB [data-gt="ores"]');await click(p,'#shB [data-gm="o_brass"]');await shot(p,'5-ores');
   await p.evaluate(()=>{ASC.eng.closeSheet();document.querySelector('#mShop').click()});await shot(p,'6-market');const t0=await p.evaluate(()=>ASC.mats.count('x_thread'));await click(p,'#shB [data-id="x_thread"]');ok(await p.evaluate(()=>ASC.mats.count('x_thread'))===t0+5,'the Market sells thread');
   await p.context().close()};
 await Promise.all([plain(),full()]);
 const e2=[...new Set(errs)];ok(!e2.length,'no page errors'+(e2.length?': '+e2.slice(0,6).join(' | '):''));
 L(bad?bad+' FAILED':'ALL OK');await b.close();process.exit(bad?1:0)})().catch(e=>{L('FATAL '+e.message.slice(0,500));process.exit(2)});
