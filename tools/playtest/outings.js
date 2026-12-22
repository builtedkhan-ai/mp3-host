/* Outings bot (revamp job 5): loads Z's save, walks one place: lights the lamps, gathers every node, clears both hidden
   rooms, fights the lord, then heads home (or goes down with "lose"), checks the results and a reload.
   usage: node tools/playtest/outings.js por|lan grey|culv|tide [outDir] [lose]   (serve the repo on :8765 first;
   set PW_CHROMIUM=<chrome path> if needed; SAVE=<path> picks another save) */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}const fs=require('fs');
const [,,VN='por',PLACE='grey',OUT='/tmp/playtest/outings',LOSE='']=process.argv;fs.mkdirSync(OUT,{recursive:true});
const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pw.chromium.launch(Object.assign({args:(process.env.PW_ARGS||'--no-sandbox --disable-gpu').split(' ')},process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{}));
 const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'});
 const save=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');
 await ctx.addInitScript(s=>{if(!localStorage.getItem('msr.save'))localStorage.setItem('msr.save',s);localStorage.setItem('measured.cxoff','1');localStorage.setItem('measured.recapOff','1');localStorage.setItem('measured.pzoff','1')},save);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push('console '+m.text().slice(0,300))});
 await p.goto('http://localhost:8765/en/?cx=off');await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.out,{timeout:60000});await sleep(1500);
 await p.click('#tCont');await sleep(1500);for(let i=0;i<8;i++){if(await p.evaluate(()=>ASC.eng.mode)==='hub')break;await p.evaluate(()=>{const r=document.querySelector('#rcGo');if(r)r.click();if(ASC.dbg.next)ASC.dbg.next()});await sleep(500)}
 if(await p.evaluate(()=>ASC.eng.mode)!=='hub')await p.evaluate(()=>ASC.dbg.toHub());await sleep(600);
 const before=await p.evaluate(()=>JSON.stringify(ASC.eng.P.ms||{}));
 await p.evaluate(pl=>{ASC.out.start(pl,{meal:'m_lunch'})},PLACE);await sleep(2500);
 const L=await p.evaluate(()=>{const L=ASC.out.trip().L;return {w:L.w,h:L.h,ent:L.ent,lamps:L.lamps,den:L.den,stone:L.stone,hidden:L.hidden.map(h=>({x:h.x,y:h.y,id:h.id}))}});
 const atk=await p.$('#kAtk');const box=atk&&await atk.boundingBox();
 const hold=async on=>{if(!box)return;if(on){await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down()}else await p.mouse.up()};
 const fightAround=async(ms)=>{await hold(true);const t0=Date.now();while(Date.now()-t0<ms){const n=await p.evaluate(()=>ASC.eng.B&&ASC.eng.B.live.filter(e=>e.hp>0).length);if(!n)break;
   await p.evaluate(()=>{const B=ASC.eng.B;if(!B)return;const e=B.live.find(e=>e.hp>0);if(e&&Math.hypot(e.x-B.p.x,e.y-B.p.y)>220){B.p.x+=(e.x-B.p.x)*.3;B.p.y+=(e.y-B.p.y)*.3}if(B.p.hp<B.p.max*.35)B.p.hp=B.p.max*.8});await sleep(300)}await hold(false)};
 const log=[];
 // light the lamps and read the stone
 for(const l of L.lamps){await p.evaluate(l=>ASC.out.go(l.x,l.y+30),l);await sleep(400);await fightAround(8000);await p.evaluate(l=>ASC.out.go(l.x,l.y+30),l);await sleep(150);await p.evaluate(()=>{const n=ASC.out.near();if(n&&/Light/.test(n.t))ASC.out.act()});await sleep(300)}
 // gather everything reachable
 let got=0,need=0;const nodes=await p.evaluate(()=>ASC.out.nodes());
 for(const n of nodes){await p.evaluate(n=>ASC.out.go(n.x,n.y+14),n);await sleep(250);await fightAround(12000);await p.evaluate(n=>ASC.out.go(n.x,n.y+14),n);await sleep(150);
   const r=await p.evaluate(()=>{const a=ASC.out.near();if(!a)return 'none';if(a.need)return 'need:'+a.need;const ok=ASC.out.gatherNow(Math.random()<.5);return ok?'ok':'no'});
   if(/^ok/.test(r)){got++;if(await p.evaluate(()=>!!document.documentElement.dataset.pz)){await p.evaluate(()=>ASC.pz.solve(true));await sleep(2500);await p.evaluate(()=>{ASC.pz.carry&&ASC.pz.carry()});await sleep(600)}}else if(/^need/.test(r))need++;else log.push('node '+n.k+' '+r)}
 log.push('gathered '+got+'/'+nodes.length+' (tool too low: '+need+')');
 await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-gathered.png'});
 // hidden spots
 for(const h of L.hidden){await p.evaluate(h=>ASC.out.go(h.x,h.y+30),h);await sleep(300);await fightAround(10000);
   let a=await p.evaluate(()=>ASC.out.near());if(a&&!/Go down/.test(a.t)){await p.evaluate(()=>ASC.out.act());await sleep(400)}
   a=await p.evaluate(()=>ASC.out.near());log.push('hidden '+h.id+' near: '+(a&&a.t));await p.evaluate(()=>ASC.out.act());await sleep(1500);
   await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-room-'+h.id+'.png'});await fightAround(40000);
   const ch=await p.evaluate(()=>{const T=ASC.out.trip(),H=T.L.hidden[T.room];if(!H)return 'no room';ASC.out.go(H.chest.x,H.chest.y+40);return 'ok'});await sleep(400);
   a=await p.evaluate(()=>ASC.out.near());log.push('  chest: '+(a&&a.t));await p.evaluate(()=>ASC.out.act());await sleep(1200);
   await p.evaluate(()=>{const T=ASC.out.trip(),H=T.L.hidden[T.room];if(H)ASC.out.go(H.stair.x,H.stair.y)});await sleep(300);log.push('  stair near: '+JSON.stringify(await p.evaluate(()=>[ASC.out.near(),ASC.out.trip().room,ASC.eng.B.live.filter(e=>e.hp>0).length])));await p.evaluate(()=>ASC.out.act());await sleep(500);log.push('  after climb room '+await p.evaluate(()=>ASC.out.trip().room))}
 // the lord
 await p.evaluate(d=>ASC.out.go(d.x,d.y+260),L.den);await sleep(300);await fightAround(6000);await p.evaluate(d=>ASC.out.go(d.x,d.y+120),L.den);await sleep(2500);
 await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-lord.png'});
 const t0=Date.now();await hold(true);while(Date.now()-t0<90000){const s=await p.evaluate(()=>{const B=ASC.eng.B,b=B&&B.boss;if(B&&B.intro){ASC.dbg.next&&0}if(B.p.hp<B.p.max*.4)B.p.hp=B.p.max;return b?b.hp/b.max:-1});if(s<=0&&s!==-1)break;if(s===-1&&await p.evaluate(()=>ASC.out.lord().alive===false))break;await sleep(500)}await hold(false);
 const lt=Date.now()-t0;const la=await p.evaluate(()=>ASC.out.lord());log.push('lord fight '+(lt/1000).toFixed(0)+'s alive='+la.alive);
 if(la.alive){await p.evaluate(()=>{const b=ASC.eng.B.boss;if(b)ASC.dbg.kill(b)});log.push('  (killed by the bot)')}
 await sleep(1500);await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-lorddead.png'});await sleep(2500);
 const tr=await p.evaluate(()=>({trophy:ASC.out.trip().trophy,bag:ASC.out.trip().bag}));log.push('trophy '+JSON.stringify(tr.trophy)+' bag '+JSON.stringify(tr.bag));
 // home
 if(LOSE){await p.evaluate(()=>ASC.dbg.lose())}else{await p.evaluate(e=>ASC.out.go(e.x,e.y-20),L.ent);await sleep(400);await fightAround(10000);await p.evaluate(()=>{const n=ASC.out.near();if(n&&/home/.test(n.t))ASC.out.act();else ASC.out.leave()})}
 await sleep(3500);await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-result.png'});
 await p.evaluate(()=>{const b=document.getElementById('rOk');b&&b.click()});await sleep(1500);
 const after=await p.evaluate(()=>({mode:ASC.eng.mode,ms:ASC.eng.P.ms,out:ASC.eng.P.out}));
 const bm=JSON.parse(before);const diff={};for(const k in after.ms){const d=(after.ms[k]|0)-(bm[k]|0);if(d)diff[k]=d}
 log.push('mode '+after.mode+' gained '+JSON.stringify(diff));log.push('P.out '+JSON.stringify({lords:after.out.lords,den:after.out.den,lamps:after.out.lamps,hid:after.out.hid,bp:after.out.bp,pat:after.out.pat,trips:after.out.trips}));
 await p.screenshot({path:OUT+'/'+VN+'-'+PLACE+'-after.png'});
 // reload: the save keeps it
 await p.reload();await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.out,{timeout:60000});await sleep(1200);await p.click('#tCont');await sleep(1500);
 const re=await p.evaluate(()=>{const P=ASC.eng.P;return P?{lords:P.out.lords,ms:Object.keys(P.ms||{}).length}:null});log.push('after reload '+JSON.stringify(re));
 console.log(log.join('\n'));console.log(errs.filter(e=>!/favicon/.test(e)).slice(0,20).join('\n'));await b.close()})();
