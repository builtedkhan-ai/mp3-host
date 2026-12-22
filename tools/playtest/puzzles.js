/* Puzzle check: every puzzle kind at five sizes and several seeds, portrait or landscape.
   For each: the panel and its buttons fit the screen, a real tap on the board counts as a move, Hint rings something,
   Reset works, the auto-solver finishes it (so it is solvable), the reward card shows and closes, Skip (two taps) works.
   Then the hub "Quiet work" board: all four jobs done through the real buttons, paid once, board says done.
   usage: node tools/playtest/puzzles.js por|lan [outDir] [seedsPerSize]   (serve the repo on :8765 first) */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD,NS='3']=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/puzzles-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));const log=[];const L=s=>{log.push(s);console.log(s)};
(async()=>{const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox').split(' ')}
 const b=await pw.chromium.launch(opt);const p=await (await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'||/pq draw|pq hub/.test(m.text()))errs.push(m.text().slice(0,200))});
 await p.goto((process.env.URL||'http://localhost:8765/en/')+'?cx=off');await sleep(2500);await p.tap('#tNew');await sleep(400);await p.tap('#nmGo');await sleep(800);
 await p.evaluate(()=>{const D=ASC.dbg,P=D.P;P.ch=D.CHAP.length-1;P.lv=100;P.tier=8;P.seenTut=1;P.flags.seenTut=1;P.flags.umT2=1;D.save();D.toHub()});await sleep(800);
 const shot=async n=>{try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:60})}catch(e){}};
 const kinds=await p.evaluate(()=>Object.keys(ASC.pz.K));L('KINDS '+kinds.join(' '));let n=0,bad=0;
 const layout=()=>p.evaluate(()=>{const out=[];const q=s=>document.querySelector(s);const iw=innerWidth,ih=innerHeight;
   for(const s of ['#pq','#pqc','#pqT','#pqM','#pqH','#pqR','#pqK']){const e=q(s);if(!e)continue;const c=getComputedStyle(e);if(c.display==='none'||e.classList.contains('hide')||e.offsetParent===null&&c.position!=='fixed')continue;const r=e.getBoundingClientRect();
     if(r.width<2||r.height<2){if(s==='#pqc')out.push('canvas has no size');continue}
     if(r.left<-1||r.top<-1||r.right>iw+1||r.bottom>ih+1)out.push(s+' off screen '+[r.left|0,r.top|0,r.right|0,r.bottom|0]);
     if(/BUTTON/.test(e.tagName)&&e.scrollWidth>e.clientWidth+2)out.push(s+' text cut')}
   const cv=q('#pqc');if(cv){const r=cv.getBoundingClientRect();if(r.width<150||r.height<150)out.push('board small '+[r.width|0,r.height|0])}return out});
 for(const k of kinds){for(const lv of [0,.25,.5,.75,1])for(let sd=1;sd<=+NS;sd++){n++;const tag=`${k}-l${lv}-s${sd}`;
   try{
   await p.evaluate(([k,lv,sd])=>ASC.pz.open(k,{lvl:lv,seed:sd*7919+Math.round(lv*100),pay:()=>[['coins','#ffd37a','+1 coin']]}),[k,lv,sd]);await sleep(500);
   const lay=await layout();if(lay.length){bad++;L(`LAYOUT ${tag} ${lay.join(' | ')}`)}
   if(sd===1&&(lv===0||lv===1))await shot(`${k}-l${lv}`);
   // a real tap on the board
   const tapR=await p.evaluate(async k=>{const cv=document.querySelector('#pqc'),r=cv.getBoundingClientRect(),S=ASC.pz.state(),m0=S.moves;const w=ms=>new Promise(r=>setTimeout(r,ms));
     if(k==='fish'||k==='memory'||k==='search')return 'skip';
     for(let i=0;i<40&&S.moves===m0&&!S.over;i++){const x=r.left+r.width*(.15+.7*((i*37)%100)/100),y=r.top+r.height*(.15+.7*((i*61)%100)/100);
       cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true,pointerId:1}));cv.dispatchEvent(new PointerEvent('pointerup',{clientX:x,clientY:y,bubbles:true,pointerId:1}));await w(30)}
     return S.moves>m0||S.over?'ok':'no move'},k);
   if(tapR==='no move'){bad++;L(`TAP ${tag} 40 taps on the board did nothing`)}
   const h=await p.evaluate(k=>{const S=ASC.pz.state();if(S.over||k==='fish'||k==='gather')return 'skip';document.querySelector('#pqH').click();return S.hl!=null?'ok':'none:'+document.querySelector('#pqM').textContent.slice(0,50)},k);
   if(h.startsWith('none')&&k!=='memory'){L(`HINT ${tag} no ring (${h})`)}
   if(!['search','fish','memory'].includes(k))await p.evaluate(()=>{const S=ASC.pz.state();if(!S.over)document.querySelector('#pqR').click()});
   await p.evaluate(()=>ASC.pz.solve(true));const t0=Date.now();let st;
   while(Date.now()-t0<45000){st=await p.evaluate(()=>{const S=ASC.pz.state();const w=document.querySelector('#pqW');return {over:!!(S&&S.over),win:!!(w&&!w.classList.contains('hide')),open:!!document.documentElement.dataset.pz,auto:!!(S&&S.auto),moves:S&&S.moves}});
     if(st.win||!st.open)break;if(!st.auto&&!st.over)await p.evaluate(()=>ASC.pz.solve(true));await sleep(250)}
   if(!st.win){bad++;L(`SOLVE ${tag} not finished in 45s ${JSON.stringify(st)}`);await shot(`unsolved-${tag}`);await p.evaluate(()=>ASC.pz.skip());await sleep(300)}
   else{if(sd===1&&lv===1)await shot(`${k}-win`);await p.evaluate(()=>document.querySelector('#pqWG').click());await sleep(300);
     if(await p.evaluate(()=>!!document.documentElement.dataset.pz)){bad++;L(`CLOSE ${tag} reward card did not close`);await p.evaluate(()=>ASC.pz.carry())}}
   // Skip path (once per kind)
   if(lv===.5&&sd===1){await p.evaluate(([k])=>ASC.pz.open(k,{lvl:.5,seed:5}),[k]);await sleep(300);await p.evaluate(()=>{document.querySelector('#pqK').click()});await sleep(150);await p.evaluate(()=>{const b=document.querySelector('#pqK');b&&b.click()});await sleep(1200);
     const still=await p.evaluate(()=>!!document.documentElement.dataset.pz);if(still){await p.evaluate(()=>ASC.pz.carry());await sleep(300)}
     if(await p.evaluate(()=>!!document.documentElement.dataset.pz)){bad++;L(`SKIP ${k} skip did not close it`);await p.evaluate(()=>ASC.pz.skip())}}
   }catch(e){bad++;L(`FAIL ${tag} ${e.message.slice(0,150)}`)}
   if(errs.length){bad++;L(`ERRS ${tag} `+[...new Set(errs)].slice(0,4).join(' | '));errs.length=0}}}
 L(`PUZZLES ${n} opened, ${bad} problems`);
 // Quiet work board through the real buttons
 await p.evaluate(()=>{ASC.dbg.toHub()});await sleep(800);
 const has=await p.evaluate(()=>!!document.querySelector('#mQuiet'));if(!has)L('QUIET no hub button');else{
  const g0=await p.evaluate(()=>{const P=ASC.dbg.P;return {gold:P.gold,pearl:(P.cm&&P.cm.pearl)||0,dust:P.dust||0}});
  for(let i=0;i<4;i++){await p.evaluate(()=>document.querySelector('#mQuiet').click());await sleep(700);if(i===0)await shot('quiet-board');
    const ok=await p.evaluate(()=>{const b=[...document.querySelectorAll('#sheet [data-q]')].find(x=>!x.disabled&&!/done/i.test(x.textContent));if(!b)return false;b.click();return true});
    if(!ok){L(`QUIET job ${i} no open job button`);break}await sleep(600);await shot(`quiet-job${i}`);
    const k=await p.evaluate(()=>document.documentElement.dataset.pz);await p.evaluate(()=>ASC.pz.solve(true));
    const t0=Date.now();while(Date.now()-t0<60000){const w=await p.evaluate(()=>{const w=document.querySelector('#pqW');if(w&&!w.classList.contains('hide'))return 1;const S=ASC.pz.state();if(S&&!S.auto&&!S.over)ASC.pz.solve(true);return 0});if(w)break;await sleep(300)}
    await shot(`quiet-job${i}-done`);await p.evaluate(()=>{const g=document.querySelector('#pqWG');g&&g.click()});await sleep(600);L(`QUIET job ${i} (${k}) finished`)}
  const g1=await p.evaluate(()=>{const P=ASC.dbg.P;return {gold:P.gold,pearl:(P.cm&&P.cm.pearl)||0,dust:P.dust||0,label:document.querySelector('#mQuiet').textContent}});
  L(`QUIET paid ${JSON.stringify(g0)} -> ${JSON.stringify(g1)}`);
  await p.evaluate(()=>document.querySelector('#mQuiet').click());await sleep(700);await shot('quiet-after');
  const again=await p.evaluate(()=>{const b=[...document.querySelectorAll('#sheet [data-q]')].find(x=>!x.disabled);if(!b)return 'no buttons';const g=ASC.dbg.P.gold;b.click();return g});await sleep(600);
  if(typeof again==='number'){const st=await p.evaluate(()=>!!document.documentElement.dataset.pz);L(`QUIET after all done, a job button ${st?'OPENS A PUZZLE AGAIN':'does nothing'}`);if(st){await p.evaluate(()=>ASC.pz.skip());await sleep(300)}}}
 if(errs.length)L('ERRS quiet '+[...new Set(errs)].slice(0,4).join(' | '));
 fs.writeFileSync(OUT+'/log.txt',log.join('\n'));await b.close()})().catch(e=>{L('FATAL '+e.message.slice(0,300));fs.writeFileSync(OUT+'/log.txt',log.join('\n'));process.exit(1)});
