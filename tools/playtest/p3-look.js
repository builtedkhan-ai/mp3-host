/* Pictures of Part 3 (?p3=1) at chosen spots. node tools/playtest/p3-look.js <outDir> <script.js>
   The script gets {p, shot, ev, sleep}. Serve the repo on :8765 first. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}const fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'/tmp/p3';fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pw.chromium.launch({args:['--no-sandbox','--disable-gpu'],executablePath:process.env.PW_CHROMIUM||'/tmp/chromium'});const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:+process.env.DSF||2,serviceWorkers:'block'});
 const save=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');await ctx.addInitScript(s=>{if(!localStorage.getItem('msr.save'))localStorage.setItem('msr.save',s);localStorage.setItem('measured.cxoff','1');localStorage.setItem('measured.recapOff','1')},save);
 const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')/Service Worker/.test(m.text())||errs.push(m.text().slice(0,300))});
 await p.goto('http://localhost:8765/en/?cx=off&p3=1');await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.p3,{timeout:60000});await sleep(900);await p.click('#tCont');await sleep(900);await p.evaluate(()=>ASC.dbg.toHub());await sleep(400);
 const ev=(f,a)=>p.evaluate(f,a),shot=n=>p.screenshot({path:path.join(OUT,n+'.png')});
 try{await require(path.resolve(process.argv[3]))({p,shot,ev,sleep,ctx})}catch(e){console.log('script stopped:',e.message.slice(0,400))}
 console.log('errors',errs.length,errs.slice(0,6));await b.close();process.exit(0)})();
