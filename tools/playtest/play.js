/* Measured playtest bot: plays story chapters in a phone-size headless browser and logs what looks wrong.
   usage: node tools/playtest/play.js por|lan FROM TO [outDir]     (chapters are 0-based; serve the repo on :8765 first)
   Needs Playwright + a Chromium (PW_CHROMIUM=/path/to/chrome if Playwright's own browser is not installed).
   General rule: if nothing changes for a few seconds, it finds whatever is on top (cinematic, card, panel, sheet,
   result box, any "continue" button) and taps through it, logs it with a screenshot, and only calls it a bug (STUCK)
   if tapping does not move the game on. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');
const [,,VN='por',S0='0',S1='99',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/'+VN;fs.mkdirSync(OUT,{recursive:true});
const URL=(process.env.URL||'http://localhost:8765/en/')+(process.env.CX==='off'?'?cx=off':'');
const log=[];const L=(...a)=>{const s=a.join(' ');log.push(s);console.log(s)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox --disable-gpu --use-gl=swiftshader').split(' ')}
 const b=await pw.chromium.launch(opt);
 const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'})// no offline cache: always test the build on disk;
 const p=await ctx.newPage();let errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text().slice(0,200))});
 await p.goto(URL);await sleep(2500);
 await p.tap('#tNew');await sleep(500);await p.tap('#nmGo');await sleep(800);
 const s0=+S0,s1=+S1;
 await p.evaluate(s0=>{const D=ASC.dbg;D.P.flags.seenTut=1;D.P.seenTut=1;if(s0>0){D.P.ch=s0;const lg=ASC.eng&&ASC.eng.LGC?ASC.eng.LGC(s0):s0;D.P.tier=[1,3,5,7,9,13,15,19].filter(g=>g<=lg).length}},s0);
 const shot=async n=>{try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:60})}catch(e){}};
 // what is on screen right now
 const STATE=()=>p.evaluate(()=>{const D=ASC.dbg,SC=D.SC,B=D.B,q=s=>document.querySelector(s);
   const vis=e=>{if(!e)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.05&&!e.classList.contains('hide')&&e.getClientRects().length>0};
   const ov=['#cx','#sheet','#res','#card','#gr','#cine','#toast'].filter(s=>vis(q(s))).map(s=>s.slice(1));
   return {mode:D.mode,wait:SC&&SC.wait,pc:SC&&SC.pc,chap:SC&&SC.chap,ch:D.P.ch,cx:document.documentElement.dataset.cx||(ASC.cx&&ASC.cx.busy()?(ASC.cx.kind||'cx'):null),cxOn:!!(ASC.cx&&ASC.cx.kind),
     pz:document.documentElement.dataset.pz||null,pzWin:vis(q('#pqW')),ov,sheet:vis(q('#sheet'))?(q('#shT')||{}).textContent:null,res:vis(q('#res')),bt:B&&!B.ended?Math.round(B.t):null,ended:B?!!B.ended:null}});
 // tap through whatever is on top; returns a label of what it tried
 async function unstick(st,ch,round){
   const tried=[];
   if(st.cx||st.cxOn){await p.keyboard.press('Space');tried.push('cinematic:'+(st.cx||'cx'))}
   if(st.sheet!=null){await p.evaluate(()=>{const x=document.querySelector('#shX');x&&x.click()});tried.push('sheet:'+st.sheet)}
   if(st.res){await p.evaluate(()=>document.querySelector('#rOk').click());tried.push('result')}
   if(st.wait==='card'){await p.evaluate(()=>document.querySelector('#card').click());tried.push('card')}
   const btn=await p.evaluate(()=>{const re=/^(continue|ok|okay|next|skip|close|done|got it|tap|go|begin|carry on|back)\b/i;
     const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b);return r.width>4&&r.height>4&&c.visibility!=='hidden'&&b.offsetParent!==null||c.position==='fixed'}).filter(b=>re.test((b.textContent||'').trim()));
     const top=bs.map(b=>{const r=b.getBoundingClientRect();const at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [b,at&&(at===b||b.contains(at))]}).filter(x=>x[1]).map(x=>x[0]);
     if(top[0]){top[0].click();return top[0].id||top[0].textContent.trim().slice(0,20)}return null});
   if(btn)tried.push('button:'+btn);
   if(!tried.length||round>1){await p.touchscreen.tap(VP.width/2,VP.height/2);tried.push('tap-center')}
   L(`UNSTICK c${ch+1} round${round} ${JSON.stringify({mode:st.mode,wait:st.wait,pc:st.pc,ov:st.ov})} -> ${tried.join(', ')}`);
   await shot(`unstick-c${ch+1}-r${round}-${Date.now()%100000}`);
 }
 const retried=new Set();
 for(let ch=s0;ch<=s1;ch++){try{
  await p.evaluate(ch=>{const D=ASC.dbg,P=D.P,c=D.CHAP[ch],E=ASC.eng,lg=E&&E.LGC?E.LGC(ch):ch,p2=E&&E.P2I!=null?E.P2I:100;const req=c.req||1;const r2=lg>=36&&ch<p2?Math.max(req,Math.min(100,50+Math.round((lg-35)*.8))):req;
     if(P.lv<r2)P.lv=r2;if(ch>=p2){const rn=Math.floor((ch+1-p2)*.8);if((P.rn||0)<rn)P.rn=rn}P.pot=3;if(P.ch<ch)P.ch=ch;if(D.mode!=='hub')D.toHub();D.startChapter(ch,false)},ch);
  await sleep(200);
  const TM={};const t0=Date.now();let lastSig='',lastMove=Date.now(),round=0,started=false,shots={},choiceSeen=new Map(),lines=new Map();
  while(true){
   if(TM._k){TM[TM._k]=(TM[TM._k]||0)+Date.now()-TM._s}
   if(Date.now()-t0>240000){L(`TIMEOUT c${ch+1}`);await shot(`timeout-c${ch+1}`);break}
   const _t=Date.now();const st=await STATE();TM.state=(TM.state||0)+Date.now()-_t;const _k=st.mode+'/'+(st.wait||'')+(st.cx?'/cx':'')+(st.res?'/res':'');TM._k=_k;TM._s=Date.now();
   if(st.chap===ch&&st.mode!=='hub')started=true;
   const sig=JSON.stringify([st.mode,st.wait,st.pc,st.cx,st.ov,st.sheet,st.res,st.bt,st.ended,st.pz,st.pzWin]);
   if(sig!==lastSig){lastSig=sig;lastMove=Date.now();round=0}
   else if(Date.now()-lastMove>(st.ended?6000:3000)){round++;if(round>4){L(`STUCK c${ch+1} ${sig}`);await shot(`stuck-c${ch+1}`);break}await unstick(st,ch,round);lastMove=Date.now();await sleep(300);continue}
   if(st.mode==='hub'&&!st.cx&&st.sheet==null&&(started||st.ch>ch)){break}
   // puzzles and place searches (src/js/puzzles.js): picture it, let it solve itself with its own moves, picture the reward, carry on
   if(st.pz){const k='pz-'+st.pz;if(st.pzWin){if(!shots[k+'w']){shots[k+'w']=1;await sleep(700);await shot(`c${ch+1}-${k}-done`)}await p.evaluate(()=>ASC.pz.carry());await sleep(150);continue}
     if(!shots[k]){shots[k]=1;await sleep(900);await shot(`c${ch+1}-${k}`);L(`PUZZLE c${ch+1} ${st.pz}`)}
     await p.evaluate(()=>{const s=ASC.pz.state();if(s&&!s.auto&&!s.over)ASC.pz.solve(true)});await sleep(300);continue}
   if(st.cx){if(!shots['cx-'+st.cx]){shots['cx-'+st.cx]=1;await sleep(900);await shot(`c${ch+1}-cx-${st.cx}`)}await sleep(400);continue}  // let cinematics play; watchdog taps if they hang
   if(st.sheet!=null){L(`SHEET c${ch+1} "${st.sheet}"`);await shot(`sheet-c${ch+1}-${st.pc}`);await p.evaluate(()=>{const x=document.querySelector('#shX');x&&x.click()});await sleep(150);continue}
   if(st.mode==='scene'&&st.wait==='line'){
     if(!shots.line&&st.pc>3){shots.line=1;await p.evaluate(()=>ASC.dbg.next());await sleep(400);await shot(`c${ch+1}-line`)}
     const r=await p.evaluate(()=>{const D=ASC.dbg,q=s=>document.querySelector(s);const out=[];let k=0;
       while(D.mode==='scene'&&D.SC&&D.SC.wait==='line'&&k++<60){D.next();const SC=D.SC;if(!SC||SC.wait!=='line')break;
         const d=q('#dlg').getBoundingClientRect(),t=q('#dTxt'),wn=q('#dWho').textContent,tx=SC.full||'';
         if(d.top<0||d.bottom>innerHeight+1||d.left<0||d.right>innerWidth+1||t.scrollHeight>t.clientHeight+3)out.push(['OVERFLOW',SC.pc,JSON.stringify([d.top|0,d.bottom|0,t.scrollHeight,t.clientHeight]),tx.slice(0,70)]);
         if(/undefined|NaN|\{\w*\}|\bnull\b/.test(tx+wn))out.push(['BADTEXT',SC.pc,wn,tx.slice(0,100)]);
         out.push(['_line',SC.pc,tx]);D.next();if(!D.SC)break}
       return out});
     let ovf=0;for(const x of r){if(x[0]==='_line'){const k=x[2];if(k.length>14&&lines.has(k)&&lines.get(k)!==x[1])L(`REPEAT c${ch+1} pc${x[1]} (first pc${lines.get(k)})`,k.slice(0,80));lines.set(k,x[1]);continue}
       L(`${x[0]} c${ch+1} pc${x[1]}`,x.slice(2).join(' '));if(x[0]==='OVERFLOW')ovf=1}
     if(ovf&&!shots.ovf){shots.ovf=1;await shot(`ovf-c${ch+1}`)}
     await sleep(30);continue}
   if(st.mode==='scene'&&st.wait==='card'){if(!shots.card){shots.card=1;await sleep(300);await shot(`c${ch+1}-card`)}await p.evaluate(()=>ASC.dbg.next());await sleep(80);continue}
   if(st.mode==='scene'&&st.wait==='choice'){
     const c=await p.evaluate(()=>({ih:innerHeight,iw:innerWidth,b:[...document.querySelectorAll('#choice button.ch')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent,Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right),b.scrollWidth>b.clientWidth+2]})}));
     for(const bt of c.b){if(bt[1]<0||bt[2]>c.ih+1||bt[3]<0||bt[4]>c.iw+1||bt[5])L(`CHOICE-OFF c${ch+1} pc${st.pc}`,JSON.stringify(bt))}
     choiceSeen.set(st.pc,(choiceSeen.get(st.pc)||0)+1);if(choiceSeen.get(st.pc)>2)L(`CHOICE-LOOP c${ch+1} pc${st.pc}`);
     if(!shots.choice){shots.choice=1;await sleep(300);await shot(`c${ch+1}-choice`)}
     if(c.b.length){const i=(ch+st.pc)%c.b.length;await p.evaluate(i=>document.querySelectorAll('#choice button.ch')[i].click(),i)}
     await sleep(60);continue}
   if(st.mode==='scene'&&st.wait==='panel'){if(!shots.panel){shots.panel=1;await sleep(1200);await shot(`c${ch+1}-panel`)}await p.keyboard.press('Space');await sleep(400);continue}
   if(st.mode==='battle'){
     if(st.res){if(!shots.res){shots.res=1;await shot(`c${ch+1}-result`)}await p.evaluate(()=>document.querySelector('#rOk').click());await sleep(150);continue}
     if(st.ended===false){
       if(!shots.battle){shots.battle=1;await p.evaluate(()=>{const B=ASC.dbg.B;B.p.inv=1e9;if(B.prot)B.prot.inv=1e9});await sleep(2500);const isBoss=await p.evaluate(()=>!!(ASC.dbg.B&&ASC.dbg.B.boss));await shot(`c${ch+1}-battle${isBoss?'-boss':''}`);
         const off=await p.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('#hud *, #pad, #kAtk, [id^=k_], #potB, #nasB, #pause, #boss')){const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||e.classList.contains('hide'))continue;const r=e.getBoundingClientRect();if(r.width>2&&r.height>2&&(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1))out.push((e.id||e.className)+JSON.stringify([r.left|0,r.top|0,r.right|0,r.bottom|0]))}return out});
         if(off.length)L(`HUD-OFF c${ch+1}`,off.slice(0,8).join(' '))}
       const w=await p.evaluate(()=>{const B=ASC.dbg.B;B.p.inv=0;const pre={hp:Math.round(B.p.hp),max:Math.round(B.p.max),t:+B.t.toFixed(1),ended:B.ended,won:B.won,q:B.q&&B.q.id};ASC.dbg.win();if(B.endT>.3)B.endT=.3;return pre});
       if(w.ended&&!w.won)L(`LOST-BEFORE-WIN c${ch+1}`,JSON.stringify(w))}
     await sleep(250);continue}
   if(st.mode==='growth'||st.mode==='cine'){if(!shots[st.mode]){shots[st.mode]=1;await sleep(1500);await shot(`c${ch+1}-${st.mode}`)}await p.evaluate(()=>ASC.dbg.next());await sleep(100);continue}
   await sleep(200);
  }
  const after=await STATE();
  if(after.ch<=ch)L(`NOADVANCE c${ch+1}`,JSON.stringify(after));
  if(errs.length){L(`ERRS c${ch+1}`,[...new Set(errs)].slice(0,6).join(' | '));errs=[]}
  if(process.env.TIMING)console.error(JSON.stringify(TM));
  console.error(`done c${ch+1} ${Math.round((Date.now()-t0)/1000)}s`);
  fs.writeFileSync(OUT+`/log-${S0}-${S1}.txt`,log.join('\n'));
 }catch(e){
  // the game reloads itself when a new build is served; start a fresh run and redo this chapter once
  if(!/ASC is not defined|context was destroyed|navigat/i.test(e.message)||retried.has(ch))throw e;
  retried.add(ch);L(`RELOAD c${ch+1} (new build served), redoing it`);
  await p.waitForFunction(()=>typeof ASC!=='undefined'&&ASC.dbg,null,{timeout:30000});await sleep(1500);
  if(await p.$('#tNew')){await p.tap('#tNew');await sleep(500);await p.tap('#nmGo');await sleep(800)}
  await p.evaluate(c=>{const D=ASC.dbg;D.P.flags.seenTut=1;D.P.seenTut=1;D.P.ch=c;const lg=ASC.eng&&ASC.eng.LGC?ASC.eng.LGC(c):c;D.P.tier=[1,3,5,7,9,13,15,19].filter(g=>g<=lg).length},ch);
  ch--}}
 await shot(`end-hub-${S1}`);
 fs.writeFileSync(OUT+`/log-${S0}-${S1}.txt`,log.join('\n'));await b.close()})().catch(e=>{console.log('FATAL',e.message.slice(0,400));process.exit(1)});
