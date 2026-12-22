/* Home extras check (revamp job 8): loads Z's chapter 42 save and runs the Lantern Row tabs (planters, Requests, boat trader,
   building projects, shopfronts), the Fish book and the Quiet work gathering and fishing jobs, then closes the game, opens it
   again nine hours later (planters must be ripe), and takes phone-size screenshots. Fails on any page error or check.
   usage: node tools/playtest/home.js por|lan [outDir]   (serve the repo on :8765 first; set PW_CHROMIUM=<chrome path> if needed)
   SAVE=<path> picks another save (default: project file measured-balance/z-save.json). */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/home-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SAVE=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');
const URL_=(process.env.URL||'http://localhost:8765/en/')+'?cx=off';
let bad=0;const L=s=>console.log(s);const ok=(c,m)=>{if(!c)bad++;L((c?'OK   ':'FAIL ')+m)};
(async()=>{const opt={args:(process.env.PW_ARGS||'--no-sandbox --disable-gpu').split(' ')};if(process.env.PW_CHROMIUM)opt.executablePath=process.env.PW_CHROMIUM;
 const b=await pw.chromium.launch(opt);const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.addInitScript(s=>{if(!localStorage.getItem('hmInit')){localStorage.setItem('msr.save',s);localStorage.setItem('hmInit','1')}},SAVE);
 const errs=[];let p;
 const boot=async(offset)=>{p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&/hk|jx|home|pq/.test(m.text()))errs.push(m.text().slice(0,200))});
   if(offset)await p.clock.setFixedTime(Date.now()+offset);
   await p.goto(URL_);await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.home,null,{timeout:120000});await sleep(1500);await click('#tCont');await sleep(1200)};
 const ev=(f,a)=>p.evaluate(f,a);const click=async sel=>{const n=await ev(s=>{const x=document.querySelector(s);if(!x||x.disabled)return 0;x.click();return 1},sel);await sleep(150);return n};
 const shot=async(n,full)=>{await sleep(full?2500:400);try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:72})}catch(e){L('SHOTFAIL '+n)}};
 const tabTo=async t=>{await ev(t=>ASC.home.open(t),t);await sleep(250)};
 const scroll=async y=>{await ev(y=>{document.getElementById('shB').scrollTop=y},y);await sleep(150)};

 await boot();
 const st=await ev(()=>{const P=ASC.dbg.P;return {mode:ASC.dbg.mode,ch:P.ch,gold:P.gold,home:P.home,mTown:!!document.getElementById('mTown')}});
 L('LOADED ch '+st.ch+' gold '+st.gold);ok(st.mode==='hub'&&st.mTown,'old save loads into the hub');
 ok(st.home&&Array.isArray(st.home.beds)&&st.home.seeds.sd_moss===2,'an old save gets six empty boxes and starter seeds: '+JSON.stringify(st.home&&st.home.seeds));
 ok(await click('#mTown')&&await ev(()=>document.querySelectorAll('#shB .hmtabs button').length===5),'Lantern Row button opens the sheet with 5 tabs');
 await shot('00-street',1);
 await click('#wdCol');ok(await ev(()=>!document.querySelector('#shB #wdCol')),'daily gifts still collect on the Street tab');
 await ev(()=>{const x=document.querySelector('#shB .hmsub');x&&x.scrollIntoView()});await shot('01-shopfronts');
 /* Z's save is at chapter 28: planters and projects are open, Requests and the trader open at chapter 30 */
 const gates=await ev(()=>({plant:ASC.home.planterOpen(),row:ASC.home.rowOpen(),ch:ASC.eng.CHAP[ASC.dbg.P.ch].id}));
 ok(gates.plant&&!gates.row,'at '+gates.ch+' planters are open, Requests and trader still closed');
 await click('#shB [data-row="req"]');ok(await ev(()=>/after chapter/.test(document.getElementById('shB').textContent)),'Requests shows when it opens');await shot('00b-locked');
 /* planters */
 await click('#shB [data-row="plant"]');ok(await ev(()=>document.querySelectorAll('#shB .hmbed').length===6),'six planter boxes');
 await click('#shB [data-hbed="0"]');await shot('02-pick-seed',1);
 for(const id of ['sd_moss','sd_moss','sd_lily','sd_lily','sd_flax']){await click(`#shB [data-plant="${id}"]`)}
 const pl=await ev(()=>({beds:ASC.dbg.P.home.beds.map(b=>b&&b.s),seeds:ASC.dbg.P.home.seeds,left:(document.querySelector('#shB [data-left]')||{}).textContent}));
 ok(pl.beds.filter(Boolean).length===5,'five boxes planted: '+JSON.stringify(pl.beds));ok(/h|m/.test(pl.left||''),'a timer shows: '+pl.left);
 await shot('03-planted');
 /* close the game and come back nine hours later */
 await ev(()=>ASC.dbg.save());await p.close();await boot(9*3600e3);
 ok(await ev(()=>ASC.home.readyCount())===5,'after closing the game for 9 hours all 5 boxes are ripe');
 ok(await ev(()=>{const d=document.getElementById('hmDot');return !!d&&+d.textContent>=5}),'the Lantern Row button shows the ripe boxes');
 await shot('04-hub-dot');
 await tabTo('plant');await shot('05-ripe',1);
 const m0=await ev(()=>({moss:ASC.mats.count('g_moss'),lily:ASC.mats.count('c_lily'),thread:ASC.mats.count('x_thread')}));
 await click('#shB [data-harv="0"]');ok(await ev(n=>ASC.mats.count('g_moss')>n,m0.moss),'harvest one box adds moss');
 await click('#shB [data-hall]');const m1=await ev(()=>({lily:ASC.mats.count('c_lily'),thread:ASC.mats.count('x_thread'),beds:ASC.dbg.P.home.beds.filter(Boolean).length}));
 ok(m1.beds===0&&m1.lily>m0.lily&&m1.thread>m0.thread,'harvest all empties the boxes and adds the plants');
 /* move on to chapter 46 for the rest */
 await ev(()=>{const P=ASC.dbg.P;P.ch=ASC.eng.CHAP.findIndex(c=>c.id==='c46');ASC.dbg.save()});
 await p.close();await boot();
 /* requests */
 await ev(()=>ASC.home.open('req'));await sleep(200);ok(await ev(()=>ASC.home.rowOpen()),'Requests, trader and shopfronts are open at chapter 46');const req=await ev(()=>ASC.dbg.P.home.req.list.map(r=>[r.who,r.k,r.id,r.n,r.coin]));
 ok(req.length===3,'three requests today: '+JSON.stringify(req));await shot('06-requests',1);
 await ev(()=>{const P=ASC.dbg.P;for(const r of P.home.req.list){if(r.k==='mat')ASC.mats.add(r.id,r.n);else if(r.k==='tonic')P.pot=Math.max(P.pot|0,1);else P.ws.bag[r.id]=(P.ws.bag[r.id]|0)+r.n}ASC.home.open('req')});await sleep(200);
 const g0=await ev(()=>ASC.dbg.P.gold);for(let i=0;i<3;i++)await click(`#shB [data-give="${i}"]`);
 const r1=await ev(()=>({g:ASC.dbg.P.gold,done:ASC.dbg.P.home.req.list.filter(r=>r.done).length}));ok(r1.done===3&&r1.g>g0,'all three delivered, coin paid (+'+(r1.g-g0)+')');
 await shot('07-requests-done');
 /* trader */
 await tabTo('trade');const off=await ev(()=>ASC.dbg.P.home.trader.list.map(o=>[o.t,o.id,o.price]));ok(off.length===3,'three offers: '+JSON.stringify(off));await shot('08-trader',1);
 const g1=await ev(()=>{ASC.dbg.P.gold+=1e6;ASC.home.open('trade');return ASC.dbg.P.gold});await sleep(150);
 for(let i=0;i<3;i++){await click(`#shB [data-buy="${i}"]`);await click(`#shB [data-buy="${i}"]`)}
 const b1=await ev(()=>({g:ASC.dbg.P.gold,sold:ASC.dbg.P.home.trader.list.filter(o=>o.sold).length,rec:Object.keys(ASC.dbg.P.ws.rec||{})}));
 ok(b1.sold===3&&b1.g<g1,'bought all three (spent '+(g1-b1.g)+'), blueprints: '+b1.rec.join(','));await shot('09-trader-sold');
 if(b1.rec.length){const c=await ev(id=>({known:ASC.craft.known(ASC.craft.RX[id])}),b1.rec[0]);ok(c.known,'the bought recipe is known at the Kitchen')}
 /* projects */
 await tabTo('build');await shot('10-projects',1);
 await ev(()=>{const m=ASC.mats;[['k_stone',12],['g_timber',15],['b_iron',6]].forEach(([i,n])=>m.add(i,n));ASC.home.open('build')});await sleep(150);
 ok(await click('#shB [data-fund="bridge"]'),'give materials to the footbridge');ok(await ev(()=>ASC.home.has('bridge')),'the footbridge is built');
 await ev(()=>{ASC.mats.add('c_clay',4);ASC.home.open('build')});await sleep(150);await click('#shB [data-fund="gutters"]');
 ok(await ev(()=>ASC.dbg.P.home.proj.gutters.g.c_clay===4),'partial gifts are kept');await shot('11-projects-built');
 const xp0=await ev(()=>ASC.loot.bonus(ASC.dbg.P).xp);await ev(()=>{const m=ASC.mats;[['b_brass',6],['x_oil',10],['k_brass',3]].forEach(([i,n])=>m.add(i,n));ASC.home.open('build')});await sleep(150);await click('#shB [data-fund="lanterns"]');
 ok(await ev(()=>ASC.loot.bonus(ASC.dbg.P).xp)===xp0+5,'street lamps add 5% XP');
 /* shopfronts */
 await tabTo('street');const shops=await ev(()=>ASC.home.SHOPS.filter(ASC.home.shopOpen).map(s=>s[0]));ok(shops.length>=2,'open shopfronts: '+shops.join(','));
 await ev(()=>{const m=ASC.mats;m.add('g_timber',30);m.add('o_copper',20);ASC.home.open('street')});await sleep(150);
 for(const k of shops){await click(`#shB [data-shop="${k}"]`);await sleep(120);await ev(k=>{const x=document.querySelector(`#shB [data-shop="${k}"]`);x&&x.scrollIntoView()},k);await shot('12-shop-'+k);
   if(k==='odile'){const g=await ev(()=>ASC.dbg.P.gold);await click('#shB [data-sell]');await click('#shB [data-sell]');ok(await ev(()=>ASC.dbg.P.gold)>g,'Odile buys spares')}
   if(k==='bran'){const c=await ev(()=>ASC.mats.count('o_coal'));await ev(()=>{ASC.mats.add('g_timber',6);ASC.home.open('street')});await sleep(150);await click('#shB [data-coal="g_timber"]');ok(await ev(()=>ASC.mats.count('o_coal'))===c+4,'Bran trades 6 for 4 coal')}
   if(k==='teo'){await click('#shB [data-sfrom="o_copper"]');const to=await ev(()=>{const x=document.querySelector('#shB [data-sto]');return x&&x.dataset.sto});if(to){const c=await ev(id=>ASC.mats.count(id),to);await click(`#shB [data-sto="${to}"]`);ok(await ev(id=>ASC.mats.count(id),to)===c+2,'Teo swaps ore for '+to)}else ok(false,'Teo has no swap')}
   if(k==='hanne'){const n=await ev(()=>Object.values(ASC.dbg.P.home.seeds).reduce((a,b)=>a+b,0));await click('#shB [data-sseed]');ok(await ev(()=>Object.values(ASC.dbg.P.home.seeds).reduce((a,b)=>a+b,0))===n+1,'Hanne sells one seed')}
   if(k==='corin'){const c=await ev(()=>ASC.mats.count('x_thread'));await click('#shB [data-supply="x_thread"]');ok(await ev(()=>ASC.mats.count('x_thread'))===c+5,'Corin sells thread')}
   await click(`#shB [data-shop="${k}"]`)}
 await ev(()=>ASC.dbg.closeSheet?ASC.dbg.closeSheet():ASC.eng.closeSheet());await sleep(200);
 /* quiet work: gathering and fishing */
 await click('#mQuiet');await sleep(250);const ql=await ev(()=>ASC.dbg.P.pz.q.list.map(x=>x.k));ok(ql.indexOf('gather')>=0&&ql.length===4,'Quiet work has a gathering job: '+ql.join(','));await shot('13-quiet');
 await click(`#shB [data-q="${ql.indexOf('gather')}"]`);await sleep(700);await shot('14-gather');
 await ev(()=>{const s=ASC.pz.state();s.st.pos=s.st.zc});await p.mouse.click(VP.width/2,VP.height*.45);await sleep(300);await shot('15-gather-strike');
 const before=await ev(()=>Object.assign({},ASC.dbg.P.ms));await ev(()=>ASC.pz.solve(true));await sleep(2600);await shot('16-gathered');
 const after=await ev(()=>Object.assign({},ASC.dbg.P.ms));ok(Object.keys(after).some(k=>after[k]>(before[k]||0)),'gathering pays materials');
 await ev(()=>ASC.pz.carry());await sleep(300);
 await ev(()=>ASC.dbg.closeSheet?ASC.dbg.closeSheet():ASC.eng.closeSheet());await click('#mQuiet');await sleep(250);
 await click(`#shB [data-q="${ql.indexOf('fish')}"]`);await sleep(700);await ev(()=>ASC.pz.solve(true));await sleep(600);await shot('17-caught');await sleep(2000);await shot('18-catch-card');
 ok(await ev(()=>Object.keys(ASC.dbg.P.home.fish).length===1),'fishing adds a species to the Fish book');await ev(()=>ASC.pz.carry());await sleep(300);
 /* Fish book */
 await ev(()=>{for(const pl of ['canal','grey','culv','tide','cliff'])for(let i=0;i<5;i++)ASC.home.catchFish(pl,i%2);ASC.world.openJournal('fish')});await sleep(1200);
 const f=await ev(()=>({tiles:document.querySelectorAll('#shB .hmf').length,seen:Object.keys(ASC.dbg.P.home.fish).length}));ok(f.tiles>=24,'Fish book tiles '+f.tiles+', caught '+f.seen);
 await ev(()=>{const id=Object.keys(ASC.dbg.P.home.fish)[0];const x=document.querySelector(`#shB [data-fs="${id}"]`);x&&x.click()});await sleep(500);await shot('19-fish-book');
 /* save and reload keeps everything */
 const snap=await ev(()=>{ASC.dbg.save();return JSON.stringify(ASC.dbg.P.home)});await p.close();await boot();
 ok(await ev(s=>{const a=JSON.parse(s),h=ASC.dbg.P.home;return JSON.stringify(h.proj)===JSON.stringify(a.proj)&&Object.keys(h.fish).length===Object.keys(a.fish).length&&h.trader.list.every(o=>o.sold)&&h.req.list.every(r=>r.done)},snap),'a reload keeps projects, fish, the trader and requests');
 ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,6).join(' | '):''));
 await b.close();L(bad?bad+' FAILED':'ALL OK');process.exit(bad?1:0)})();
