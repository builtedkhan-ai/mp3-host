/* Lantern Row check: the Street and the boat trader, shopfronts, Quiet work fishing, the Fish book and a reload, on Z's save moved to
   chapter 46. usage: node tools/playtest/home.js por|lan [outDir] (serve the repo on :8765 first; PW_CHROMIUM=<chrome path> if needed) */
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
 ok(await click('#mTown')&&await ev(()=>document.querySelectorAll('#shB .hmtabs button').length===2),'Lantern Row opens with 2 tabs');
 await shot('00-street',1);
 await click('#wdCol');ok(await ev(()=>!document.querySelector('#shB #wdCol')),'daily gifts still collect on the Street tab');
 await click('#shB [data-row="trade"]');ok(await ev(()=>/after chapter/.test(document.getElementById('shB').textContent)),'the trader shows when it opens');await shot('00b-locked');
 /* move on to chapter 46 for the rest */
 await ev(()=>{const P=ASC.dbg.P;P.ch=ASC.eng.CHAP.findIndex(c=>c.id==='c46');ASC.dbg.save()});
 await p.close();await boot();
 /* trader */
 await tabTo('trade');const off=await ev(()=>ASC.home.trader().list.map(o=>[o.t,o.id,o.price]));ok(off.length===4&&off.some(o=>o[0]==='ore'),'four offers, one is ore: '+JSON.stringify(off));await shot('08-trader',1);
 const g1=await ev(()=>{ASC.dbg.P.gold+=1e6;ASC.home.open('trade');return ASC.dbg.P.gold});await sleep(150);
 for(let i=0;i<4;i++){await click(`#shB [data-buy="${i}"]`);await click(`#shB [data-buy="${i}"]`)}
 const b1=await ev(()=>({g:ASC.dbg.P.gold,sold:ASC.dbg.P.home.trader.list.filter(o=>o.sold).length,rec:Object.keys(ASC.dbg.P.ws.rec||{})}));
 ok(b1.sold===4&&b1.g<g1,'bought all four (spent '+(g1-b1.g)+'), blueprints: '+b1.rec.join(','));await shot('09-trader-sold');
 if(b1.rec.length){const c=await ev(id=>({known:ASC.craft.known(ASC.craft.RX[id])}),b1.rec[0]);ok(c.known,'the bought recipe is known at the Kitchen')}
 /* shopfronts */
 await tabTo('street');const shops=await ev(()=>ASC.home.SHOPS.filter(ASC.home.shopOpen).map(s=>s[0]));ok(shops.length>=2,'open shopfronts: '+shops.join(','));
 await ev(()=>{const m=ASC.mats;m.add('g_timber',30);m.add('o_copper',20);ASC.home.open('street')});await sleep(150);
 for(const k of shops){await click(`#shB [data-shop="${k}"]`);await sleep(120);await ev(k=>{const x=document.querySelector(`#shB [data-shop="${k}"]`);x&&x.scrollIntoView()},k);await shot('12-shop-'+k);
   if(k==='odile'){const g=await ev(()=>ASC.dbg.P.gold);await click('#shB [data-sell]');await click('#shB [data-sell]');ok(await ev(()=>ASC.dbg.P.gold)>g,'Odile buys spares')}
   if(k==='bran'){const c=await ev(()=>ASC.mats.count('o_coal'));await ev(()=>{ASC.mats.add('g_timber',6);ASC.home.open('street')});await sleep(150);await click('#shB [data-coal="g_timber"]');ok(await ev(()=>ASC.mats.count('o_coal'))===c+4,'Bran trades 6 for 4 coal')}
   if(k==='teo'){await click('#shB [data-sfrom="o_copper"]');const to=await ev(()=>{const x=document.querySelector('#shB [data-sto]');return x&&x.dataset.sto});if(to){const c=await ev(id=>ASC.mats.count(id),to);await click(`#shB [data-sto="${to}"]`);ok(await ev(id=>ASC.mats.count(id),to)===c+2,'Teo swaps ore for '+to)}else ok(false,'Teo has no swap')}
   if(k==='hanne'){const id=await ev(()=>document.querySelector('#shB [data-sherb]').dataset.sherb),n=await ev(id=>ASC.mats.count(id),id);await click(`#shB [data-sherb="${id}"]`);ok(await ev(id=>ASC.mats.count(id),id)===n+3,'Hanne sells 3 of a herb')}
   if(k==='corin'){const c=await ev(()=>ASC.mats.count('x_thread'));await click('#shB [data-supply="x_thread"]');ok(await ev(()=>ASC.mats.count('x_thread'))===c+5,'Corin sells thread')}
   await click(`#shB [data-shop="${k}"]`)}
 await ev(()=>ASC.dbg.closeSheet?ASC.dbg.closeSheet():ASC.eng.closeSheet());await sleep(200);
 /* quiet work: fishing */
 await click('#mQuiet');await sleep(250);const ql=await ev(()=>ASC.dbg.P.pz.q.list.map(x=>x.k));ok(ql.indexOf('gather')<0&&ql.length===3,'Quiet work has 3 jobs and no gathering: '+ql.join(','));await shot('13-quiet');
 await click(`#shB [data-q="${ql.indexOf('fish')}"]`);await sleep(700);await ev(()=>ASC.pz.solve(true));await sleep(600);await shot('17-caught');await sleep(2000);await shot('18-catch-card');
 ok(await ev(()=>Object.keys(ASC.dbg.P.home.fish).length===1),'fishing adds a species to the Fish book');await ev(()=>ASC.pz.carry());await sleep(300);
 /* Fish book */
 await ev(()=>{for(const pl of ['canal','grey','culv','tide','cliff'])for(let i=0;i<5;i++)ASC.home.catchFish(pl,i%2);ASC.world.openJournal('fish')});await sleep(1200);
 const f=await ev(()=>({tiles:document.querySelectorAll('#shB .hmf').length,seen:Object.keys(ASC.dbg.P.home.fish).length}));ok(f.tiles>=24,'Fish book tiles '+f.tiles+', caught '+f.seen);
 await ev(()=>{const id=Object.keys(ASC.dbg.P.home.fish)[0];const x=document.querySelector(`#shB [data-fs="${id}"]`);x&&x.click()});await sleep(500);await shot('19-fish-book');
 /* save and reload keeps everything */
 const snap=await ev(()=>{ASC.dbg.save();return JSON.stringify(ASC.dbg.P.home)});await p.close();await boot();
 ok(await ev(s=>{const a=JSON.parse(s),h=ASC.dbg.P.home;return Object.keys(h.fish).length===Object.keys(a.fish).length&&h.trader.list.every(o=>o.sold)},snap),'a reload keeps fish and the trader');
 ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,6).join(' | '):''));
 await b.close();L(bad?bad+' FAILED':'ALL OK');process.exit(bad?1:0)})();
