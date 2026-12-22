/* Outings + Workshop check (revamp job 5): tools, pouch space, Map wall, packed meals, lures and bombs.
   usage: node tools/playtest/outings-workshop.js por|lan   (serve the repo on :8765 first; PW_CHROMIUM=<chrome path> if needed) */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}const fs=require('fs');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const VN=process.argv[2]||'por';const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
(async()=>{const b=await pw.chromium.launch(Object.assign({args:(process.env.PW_ARGS||'--no-sandbox --disable-gpu').split(' ')},process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{}));
 const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const s=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');
 await ctx.addInitScript(s=>{localStorage.setItem('msr.save',s);localStorage.setItem('measured.cxoff','1');localStorage.setItem('measured.recapOff','1');localStorage.setItem('measured.pzoff','1')},s);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text().slice(0,200))});
 await p.goto('http://localhost:8765/en/?cx=off');await p.waitForFunction(()=>window.ASC&&ASC.out&&ASC.craft,{timeout:60000});await sleep(1200);await p.click('#tCont');await sleep(1500);
 await p.evaluate(()=>{if(ASC.eng.mode!=='hub')ASC.dbg.toHub()});await sleep(600);
 await p.evaluate(()=>{const P=ASC.eng.P;ASC.craft.open&&0;const w=P.ws;w.pick=3;w.tools.hatchet=2;w.tools.rod=1;w.tools.lantern=1;w.pouch=2;w.home=w.home||{};w.home.shelf=1;w.home.maps=1;
   w.bag.m_trout=2;w.bag.m_eel=1;w.bag.lure_bristle=1;w.bag.bm_blast=2;w.bag.bm_deep=1;ASC.eng.save()});
 await p.evaluate(()=>ASC.out.open());await sleep(700);await p.evaluate(()=>{const n=document.querySelector('[data-op="grey"]');n&&n.click()});await sleep(400);
 await p.evaluate(()=>{const n=document.querySelector('[data-ov="pack"]');n&&n.click()});await sleep(500);
 await p.screenshot({path:'/tmp/playtest/outings-ws-pack-'+VN+'.png'});
 console.log('pack text',await p.evaluate(()=>(document.querySelector('.sheet')||document.body).innerText.replace(/\s+/g,' ').slice(0,900)));
 await p.evaluate(()=>{ASC.eng.closeSheet&&ASC.eng.closeSheet()});
 await p.evaluate(()=>ASC.out.start('grey',{meal:'m_trout',lure:1}));await sleep(1500);
 console.log('grey trip',await p.evaluate(()=>{const T=ASC.out.trip(),w=ASC.eng.P.ws;let rv=0;for(const v of T.mapBits)rv+=v;return JSON.stringify({meal:T.meal,elder:T.elder||T.lordTier,bagTrout:w.bag.m_trout,lure:w.bag.lure_bristle|0,revealed:rv,of:T.mapBits.length,bagTxt:document.getElementById('oBag').innerText,mi:ASC.out.mealInfo('m_trout','cold')})}));
 await p.evaluate(()=>ASC.out.leave&&ASC.out.leave());await sleep(3500);await p.evaluate(()=>{const b=document.getElementById('rOk');b&&b.click()});await sleep(1000);
 // bombs at an ore vein
 for(const pid of ['culv','tide','grey']){await p.evaluate(pid=>{ASC.eng.closeSheet&&ASC.eng.closeSheet();if(ASC.eng.mode!=='hub')ASC.dbg.toHub();ASC.out.start(pid,{})},pid);await sleep(1500);
  const r=await p.evaluate(()=>{const T=ASC.out.trip();T.packs.forEach(k=>k.left=0);const ores=ASC.out.nodes().filter(n=>(n.k||n.n.kind)==='ore'&&!n.used);return ores.length?{x:ores[0].x,y:ores[0].y,n:ores.length}:null});
  console.log(pid,'ore nodes',r&&r.n);if(!r){await p.evaluate(()=>ASC.out.leave());await sleep(1200);await p.evaluate(()=>{const b=document.getElementById('rOk');b&&b.click()});await sleep(800);continue}
  await p.evaluate(r=>ASC.out.go(r.x,r.y+14),r);await sleep(500);
  console.log('bomb btn',await p.evaluate(()=>{const b=document.getElementById('oBomb');return b.className+' '+b.innerText.replace(/\s+/g,' ')}));
  await p.screenshot({path:'/tmp/playtest/outings-ws-bomb-'+pid+'-'+VN+'.png'});
  const before=await p.evaluate(()=>JSON.stringify(ASC.out.trip().bag));
  await p.keyboard.press('b');await sleep(600);
  console.log('after bomb',before,'->',await p.evaluate(()=>JSON.stringify(ASC.out.trip().bag)+' bombs left '+JSON.stringify([ASC.eng.P.ws.bag.bm_blast|0,ASC.eng.P.ws.bag.bm_deep|0])+' used ores '+ASC.out.nodes().filter(n=>(n.k||n.n.kind)==='ore'&&n.used).length+' noise '+Math.round(ASC.out.trip().noise)));
  await p.screenshot({path:'/tmp/playtest/outings-ws-bomb2-'+pid+'-'+VN+'.png'});break}
 // a deep-touched spot (job 6 Kiln opens the Unkept vein)
 await p.evaluate(()=>{ASC.eng.closeSheet&&ASC.eng.closeSheet();if(ASC.eng.B&&ASC.eng.B.out)ASC.out.leave()});await sleep(3500);await p.evaluate(()=>{const b=document.getElementById('rOk');b&&b.click()});await sleep(800);
 await p.evaluate(()=>{ASC.eng.closeSheet&&ASC.eng.closeSheet();if(ASC.eng.mode!=='hub')ASC.dbg.toHub();const w=ASC.eng.P.ws;w.kiln=1;w.tools.lantern=1});
 console.log('unkept vein open',await p.evaluate(()=>ASC.mats.open('o_unkept')));
 await p.evaluate(()=>ASC.out.start('grey',{touched:1}));await sleep(1500);
 const u=await p.evaluate(()=>{const T=ASC.out.trip();T.packs.forEach(k=>k.left=0);const n=ASC.out.nodes().find(n=>n.k==='unkept');return n&&{x:n.x,y:n.y}});console.log('deep-touched spot',!!u);
 if(u){await p.evaluate(u=>ASC.out.go(u.x,u.y+14),u);await sleep(400);console.log('near',JSON.stringify(await p.evaluate(()=>ASC.out.near())));await p.evaluate(()=>ASC.out.gatherNow(1));await sleep(400);
  console.log('pouch ul',await p.evaluate(()=>ASC.out.trip().bag.ul|0));await p.screenshot({path:'/tmp/playtest/outings-ws-unkept-'+VN+'.png'})}
 console.log(errs.join('\n'));await b.close()})();
