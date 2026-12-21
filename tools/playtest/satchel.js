/* Satchel + Tide chest stress check: full (INV_MAX) and near-full satchel, open the Tide chest over and over, flip
   filters, open items. Watches for a page crash, page errors, stuck sheets and memory growth.
   usage: node tools/playtest/satchel.js por|lan [outDir] [rounds]   (serve the repo on :8765 first) */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD,RN='30']=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/satchel-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));const log=[];const L=s=>{log.push(s);console.log(s)};
(async()=>{const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox').split(' ')}
 const b=await pw.chromium.launch(opt);const p=await (await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();
 const errs=[];let crashed=false;p.on('crash',()=>{crashed=true;L('CRASH page crashed')});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 await p.goto((process.env.URL||'http://localhost:8765/en/')+'?cx=off');await sleep(2500);await p.tap('#tNew');await sleep(400);await p.tap('#nmGo');await sleep(800);
 const shot=async n=>{try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:60,timeout:60000})}catch(e){L('SHOTFAIL '+n+' '+e.message.slice(0,80))}};
 const fill=n=>p.evaluate(n=>{const D=ASC.dbg,P=D.P,Lo=ASC.loot;P.ch=D.CHAP.length;P.lv=100;P.tier=8;P.gold=99999;P.seenTut=1;P.flags.seenTut=1;P.flags.umT2=1;P.inv=[];P.cm=P.cm||{};
   let i=0;while(P.inv.length<n&&i<400){for(const x of Lo.drops(['thug','wisp','rat','slime'][i%4],8,i%5?'elite':'boss','Boss'+i))if(x&&x.s&&P.inv.length<n){x.u='m'+i+Math.random();P.inv.push(x)}i++}
   D.gearDirty();D.save();D.toHub();return {inv:P.inv.length,cost:Lo.TIDE_COST}},n);
 const mem=()=>p.evaluate(()=>performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):-1);
 const max=await p.evaluate(()=>{try{return ASC.dbg.P&&120}catch(e){return 120}});
 for(const [label,n] of [['full',120],['near-full',118]]){
   const f=await fill(n);L(`SETUP ${label} inv=${f.inv} cost=${f.cost}`);await sleep(600);
   for(let r=0;r<+RN&&!crashed;r++){
     const res=await p.evaluate(async()=>{const D=ASC.dbg,P=D.P,Lo=ASC.loot,w=ms=>new Promise(r=>setTimeout(r,ms));P.cm.pearl=Lo.TIDE_COST*2;
       const x=document.querySelector('#shX');if(x&&!document.querySelector('#sheet').classList.contains('hide'))x.click();await w(150);D.openBag();await w(400);
       const tc=document.querySelector('[data-tc]');if(!tc)return {err:'no chest'};tc.click();await w(400);
       const msg=(document.querySelector('[data-tc] .tcmsg')||{}).textContent||'';const slots=[...document.querySelectorAll('[data-td]')];
       const before=P.inv.length;if(slots.length){slots[Math.floor(Math.random()*slots.length)].click();await w(2500)}
       // let any opening cinematic finish
       for(let k=0;k<20&&document.documentElement.dataset.cx;k++){const c=document.querySelector('#cx');c&&c.click();await w(300)}
       // flip filters, open a few items
       for(const b of [...document.querySelectorAll('#shB [data-f], #shB .fl button')].slice(0,4)){b.click();await w(120)}
       const its=[...document.querySelectorAll('#shB [data-tp]')].slice(0,3);for(const it of its){it.click();await w(200);const bk=[...document.querySelectorAll('#sheet button')].find(b=>/back/i.test(b.textContent));bk&&bk.click();await w(150)}
       // near-full: sell one to make room again
       return {msg:msg.slice(0,60),slots:slots.length,before,after:P.inv.length,sheet:!document.querySelector('#sheet').classList.contains('hide'),mode:D.mode}});
     if(res.err){L(`ERR ${label} r${r} ${res.err}`);await shot(`err-${label}-${r}`);break}
     if(r<2||r%10===9){L(`ROUND ${label} r${r} ${JSON.stringify(res)} heap=${await mem()}MB`);await shot(`${label}-r${r}`)}
     if(label==='near-full'&&res.after>=120)await p.evaluate(()=>{const P=ASC.dbg.P;P.inv.splice(0,3);ASC.dbg.gearDirty();ASC.dbg.save()});
     if(errs.length){L(`ERRS ${label} r${r} `+[...new Set(errs)].slice(0,5).join(' | '));errs.length=0}}
 }
 L(crashed?'RESULT crashed':'RESULT no crash');fs.writeFileSync(OUT+'/log.txt',log.join('\n'));await b.close()})().catch(e=>{L('FATAL '+e.message.slice(0,300));fs.writeFileSync(OUT+'/log.txt',log.join('\n'));process.exit(1)});
