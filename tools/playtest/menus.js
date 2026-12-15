/* Measured menu check: late-game save with a full satchel, opens every hub button and the first items,
   screenshots each in portrait or landscape and logs anything sticking out of the screen.
   usage: node tools/playtest/menus.js por|lan [outDir]   (same setup as play.js) */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/menus-'+VN;fs.mkdirSync(OUT,{recursive:true});
const URL=(process.env.URL||'http://localhost:8765/en/')+'?cx=off';const sleep=ms=>new Promise(r=>setTimeout(r,ms));const log=[];const L=s=>{log.push(s);console.log(s)};
(async()=>{const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox').split(' ')}
 const b=await pw.chromium.launch(opt);const p=await (await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 await p.goto(URL);await sleep(2500);await p.tap('#tNew');await sleep(400);await p.tap('#nmGo');await sleep(800);
 await p.evaluate(()=>{const D=ASC.dbg,P=D.P,L=ASC.loot;P.ch=D.CHAP.length;P.lv=100;P.tier=8;P.gold=99999;P.seenTut=1;P.flags.seenTut=1;
   for(let i=0;i<40;i++)for(const x of L.drops(['thug','wisp','rat','slime'][i%4],8,i%5?'elite':'boss','Boss'+i))if(x&&x.s){x.u='m'+i+Math.random();P.inv.push(x)}
   D.gearDirty();D.save();D.toHub()});
 await sleep(1500);
 const shot=async n=>{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:60,timeout:90000})};
 const check=async n=>{const r=await p.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('#sheet *, #hub *')){const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden')continue;
     const r=e.getBoundingClientRect();if(r.width<3||r.height<3)continue;if(r.right>innerWidth+2||r.left<-2)out.push((e.id||e.tagName+'.'+(e.className||'').toString().slice(0,20))+' x'+[r.left|0,r.right|0]);
     if((e.tagName==='BUTTON'||e.tagName==='B'||e.tagName==='SMALL')&&e.scrollWidth>e.clientWidth+3&&c.overflow!=='visible'&&c.textOverflow!=='ellipsis')out.push('clipped '+(e.id||e.tagName)+' "'+e.textContent.slice(0,30)+'"')}return [...new Set(out)].slice(0,8)});
   if(r.length)L(`OFF ${n}: ${r.join(' | ')}`)};
 await shot('hub');await check('hub');
 const ids=await p.evaluate(()=>[...document.querySelectorAll('#hub button')].filter(b=>b.offsetParent!==null).map((b,i)=>{b.dataset.pt=i;return [i,(b.id||'')+' '+b.textContent.trim().slice(0,24)]}));
 for(const [i,name] of ids){try{
   if(!await p.evaluate(()=>typeof ASC!=='undefined')){L('page reloaded (new build served), waiting');await p.waitForFunction(()=>typeof ASC!=='undefined'&&ASC.dbg,null,{timeout:30000});await sleep(1500)}
   await p.evaluate(()=>{if(ASC.dbg.mode!=='hub')ASC.dbg.toHub();const x=document.querySelector('#shX');if(x&&!document.querySelector('#sheet').classList.contains('hide'))x.click()});await sleep(300);
   await p.evaluate(i=>{const b=document.querySelector(`#hub button[data-pt="${i}"]`);b&&b.click()},i);await sleep(900);
   const st=await p.evaluate(()=>({mode:ASC.dbg.mode,sheet:!document.querySelector('#sheet').classList.contains('hide')&&document.querySelector('#shT').textContent}));
   const nm=name.replace(/[^\w]+/g,'_').slice(0,30);await shot(`btn${i}-${nm}`);await check(name);L(`BTN ${name} -> ${JSON.stringify(st)}`);
   if(st.mode!=='hub'){await p.evaluate(()=>ASC.dbg.toHub());await sleep(600);continue}
   // one level deeper: first two buttons/cards inside the sheet
   if(st.sheet){const inner=await p.evaluate(()=>[...document.querySelectorAll('#shB button, #shB .it, #shB .card')].filter(b=>b.offsetParent!==null).slice(0,2).map((b,k)=>{b.dataset.pt2=k;return (b.textContent||'').trim().slice(0,20)}));
     for(let k=0;k<inner.length;k++){await p.evaluate(k=>{const b=document.querySelector(`[data-pt2="${k}"]`);b&&b.click()},k);await sleep(700);
       const m=await p.evaluate(()=>ASC.dbg.mode);if(m!=='hub'){L(`  inner "${inner[k]}" left hub (${m})`);await p.evaluate(()=>ASC.dbg.toHub());await sleep(500);break}
       await shot(`btn${i}-in${k}`);await check(name+' > '+inner[k])}}
 }catch(e){L(`SKIP ${name}: ${e.message.slice(0,120)}`)}}
 await p.evaluate(()=>ASC.dbg.openBag());await sleep(800);await shot('bag');await check('bag');
 const items=await p.evaluate(()=>[...document.querySelectorAll('#shB [data-tp], #shB [data-sl], #shB [data-cdx], #shB [data-ob]')].filter(e=>e.offsetParent!==null).slice(0,6).map((e,k)=>{e.dataset.pt3=k;return k}));
 for(const k of items){await p.evaluate(()=>ASC.dbg.openBag());await sleep(500);await p.evaluate(k=>{const e=document.querySelector(`[data-pt3="${k}"]`)||document.querySelectorAll('#shB [data-tp], #shB [data-sl], #shB [data-cdx], #shB [data-ob]')[k];e&&e.click()},k);await sleep(700);await shot(`item${k}`);await check('item'+k)}
 if(errs.length)L('ERRS '+[...new Set(errs)].slice(0,8).join(' | '));
 fs.writeFileSync(OUT+'/log.txt',log.join('\n'));await b.close()})().catch(e=>{console.log('FATAL',e.message.slice(0,300));process.exit(1)});
