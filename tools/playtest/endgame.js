/* Measured side-content check: every job, every pit, the Ubers, Depths floors 1-10, and a save code round trip.
   usage: node tools/playtest/endgame.js por|lan [outDir]   (serve the repo on :8765 first, same setup as play.js)
   Each fight: screenshot, then the invisible-foe check from play.js (foes and the boss are drawn beside Ren with the
   game frozen; if taking one away changes almost no pixels, it is invisible). Logs STUCK / ERRS / INVISIBLE like play.js. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/endgame-'+VN;fs.mkdirSync(OUT,{recursive:true});
const BASE=process.env.URL||'http://localhost:8765/en/';const sleep=ms=>new Promise(r=>setTimeout(r,ms));const log=[];const L=(...a)=>{const s=a.join(' ');log.push(s);console.log(s)};
const VIS=eval(fs.readFileSync(__dirname+'/play.js','utf8').match(/const VIS=(`[\s\S]*?`);/)[1]);
(async()=>{const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox').split(' ')}
 const b=await pw.chromium.launch(opt);
 const mk=async url=>{const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'});const p=await ctx.newPage();p.errs=[];
   p.on('pageerror',e=>p.errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text().slice(0,200))});
   p.on('requestfailed',r=>{if(!/^blob:|sw\.js|favicon/.test(r.url()))p.errs.push('ASSETFAIL '+r.url().slice(-80))});await p.goto(url);await sleep(3000);return p};
 const shot=async(p,n)=>{try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:60})}catch(e){}};
 const openSet=async(p,id)=>{for(let i=0;i<3;i++){await p.evaluate(()=>{const x=document.querySelector('#shX');if(x&&!document.querySelector('#sheet').classList.contains('hide'))x.click();if(ASC.dbg.mode!=='hub')ASC.dbg.toHub()});await sleep(700);
   await p.evaluate(()=>document.querySelector('#mSet').click());for(let k=0;k<10;k++){await sleep(300);if(await p.evaluate(id=>!!document.querySelector(id),id)){await p.evaluate(id=>document.querySelector(id).click(),id);await sleep(700);return true}}}return false};
 const flushErr=(p,tag)=>{if(p.errs.length){L(`ERRS ${tag}`,[...new Set(p.errs)].slice(0,6).join(' | '));p.errs.length=0}};
 const vis=async(p,tag,kind)=>{await p.evaluate(VIS);const r=await p.evaluate(k=>window.__vis(k),kind);
   for(const v of r){if(v.off)continue;const bad=(v.alpha==null||v.alpha>=.5)&&v.px<(v.boss?150:25)&&(v.nat==null||v.nat<40);if(kind==='boss')L(`BOSSVIS ${tag} ${v.id} px${v.px} ${bad?'<<INVISIBLE':'ok'}`);if(bad){L(`INVISIBLE ${tag} ${kind} ${JSON.stringify(v)}`);await shot(p,`invisible-${tag}-${v.id}`)}}};
 // play whatever was started until back at the hub; checks every fight on the way
 const play=async(p,tag,ms=150000)=>{const t0=Date.now();let lastB=null,fights=0,last='',still=Date.now();
   while(Date.now()-t0<ms){const s=await p.evaluate(()=>{const D=ASC.dbg,B=D.B,q=x=>document.querySelector(x);const vis=e=>e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none';
       return {m:D.mode,w:D.SC&&D.SC.wait,pc:D.SC&&D.SC.pc,cx:document.documentElement.dataset.cx||null,res:vis(q('#res')),sh:vis(q('#sheet'))?q('#shT').textContent:null,bt:B?+B.t.toFixed(1):null,end:B?!!B.ended:null,boss:!!(B&&B.q&&B.q.boss),bs:!!(B&&B.boss&&B.boss.hp>0&&!(B.boss.spawnT>0)&&!B.intro)}});
     const sig=JSON.stringify(s);if(sig!==last){last=sig;still=Date.now()}else if(Date.now()-still>8000){L(`STUCK ${tag} ${sig}`);await shot(p,`stuck-${tag}`);return false}
     if(s.m==='hub'&&!s.cx&&(fights||Date.now()-t0>3000)){if(s.sh)await p.evaluate(()=>{const x=document.querySelector('#shX');x&&x.click()});return true}
     if(s.cx){await p.keyboard.press('Space');await sleep(300);continue}
     if(s.res){await p.evaluate(()=>document.querySelector('#rOk').click());await sleep(300);continue}
     if(s.m==='battle'&&s.end===false){
       if(lastB!==s.bt&&s.bt>2&&!p._checked){p._checked=1;fights++;await p.evaluate(()=>{ASC.dbg.B.p.inv=1e9});await shot(p,`${tag}-f${fights}`);await vis(p,tag,'foe');
         if(s.boss){const tb=Date.now();while(Date.now()-tb<25000){const z=await p.evaluate(()=>{const B=ASC.dbg.B;if(!B||B.ended)return 'end';if(B.boss&&B.boss.hp>0&&!(B.boss.spawnT>0)&&!B.intro)return 'boss';if(!B.boss&&!B.waiting)for(const e of B.en)if(e.hp>0&&!e.boss)e.hp=0;B.p.inv=1e9;return 'w'});
             if(z==='end')break;if(z==='boss'){await sleep(700);await vis(p,tag,'boss');await shot(p,`${tag}-boss`);break}await sleep(400)}}
         await p.evaluate(()=>{const B=ASC.dbg.B;if(B&&!B.ended){B.p.inv=0;ASC.dbg.win();B.endT=Math.min(B.endT,.3)}});continue}
       if(s.bt<=2){await sleep(400);continue}await p.evaluate(()=>{const B=ASC.dbg.B;if(B&&!B.ended){ASC.dbg.win();B.endT=Math.min(B.endT,.3)}});await sleep(300);continue}
     if(s.m==='battle'){p._checked=0;await sleep(300);continue}
     if(s.sh&&s.m!=='hub'){await p.evaluate(()=>{const x=document.querySelector('#shX');x&&x.click()});await sleep(200);continue}
     if(s.m==='scene'&&s.w==='choice'){await p.evaluate(()=>{const b=document.querySelectorAll('#choice button.ch');b.length&&b[0].click()});await sleep(100);continue}
     if(s.m==='scene'&&s.w==='panel'){await p.keyboard.press('Space');await sleep(300);continue}
     await p.evaluate(()=>{const D=ASC.dbg;if(D.mode==='scene'||D.mode==='growth'||D.mode==='cine')D.next()});await sleep(80)}
   L(`TIMEOUT ${tag}`);await shot(p,`timeout-${tag}`);return false};
 const late=()=>{const D=ASC.dbg,P=D.P;P.ch=D.CHAP.length;P.lv=100;P.rn=50;P.tier=8;P.gold=9999999;P.pot=9;P.seenTut=1;P.flags.seenTut=1;P.kit=P.kit||'blade';D.save();D.toHub()};

 // 1. save code round trip (normal page, real storage)
 {const p=await mk(BASE+'?cx=off');await p.tap('#tNew');await sleep(500);await p.tap('#nmGo');await sleep(800);await p.evaluate(late);await sleep(800);
  const before=await p.evaluate(()=>{const P=ASC.dbg.P;P.gold=123457;ASC.dbg.save();return {gold:P.gold,lv:P.lv,ch:P.ch,inv:P.inv.length,name:P.name}});
  await openSet(p,'#stSC');await shot(p,'savecode-menu');
  const btns=await p.evaluate(()=>[...document.querySelectorAll('#sheet button')].map(b=>(b.id||'')+':'+b.textContent.trim().slice(0,30)));L('SAVECODE buttons '+JSON.stringify(btns));
    const code=await p.evaluate(()=>{const t=document.querySelector('#scTx');return t?t.value:null});await shot(p,'savecode-out');
  if(!code||!/^MSR2:/.test(code))L('SAVECODE-FAIL no code shown');else{
   await p.evaluate(()=>{const P=ASC.dbg.P;P.gold=1;ASC.dbg.save()});await openSet(p,'#stSL');
   const ok=await p.evaluate(c=>{const t=document.querySelector('#scIn');if(!t)return false;t.value=c;const b=document.querySelector('#scLd');b.click();b.click();return true},code);await sleep(1500);await shot(p,'savecode-in');
   if(!ok)L('SAVECODE-FAIL no paste box');else{
    // continue from the title
    await p.evaluate(()=>{const c=document.querySelector('#tCont')||[...document.querySelectorAll('button')].find(b=>/continue/i.test(b.textContent));c&&c.click()});await sleep(2500);
    await p.keyboard.press('Space');await sleep(800);
    const after=await p.evaluate(()=>{const P=ASC.dbg.P;return P&&{gold:P.gold,lv:P.lv,ch:P.ch,inv:P.inv.length,name:P.name,mode:ASC.dbg.mode}});
    const same=after&&after.gold===before.gold&&after.lv===before.lv&&after.ch===before.ch&&after.inv===before.inv;
    L(`SAVECODE ${same?'ok':'MISMATCH'} before=${JSON.stringify(before)} after=${JSON.stringify(after)} codeLen=${code.length}`);
    // a broken code must be refused, not crash
    await openSet(p,'#stSL');
    const msg=await p.evaluate(c=>{const t=document.querySelector('#scIn');if(!t)return 'no box';t.value=c.slice(0,-3)+'zzz';document.querySelector('#scLd').click();return (document.querySelector('#scMsg')||{}).textContent},code);
    L(`SAVECODE-BAD refused with "${msg}"`)}}
  flushErr(p,'savecode');await p.context().close()}

 // 2. jobs, pits, ubers, depths (dev mode: sandboxed storage)
 const p=await mk(BASE+'?dev=1&cx=off&devhud=0');await p.evaluate(()=>ASC.dev.newGame());await sleep(800);await p.evaluate(late);await sleep(500);
 const n=await p.evaluate(()=>({jobs:ASC.dbg.JOBS.length,pits:ASC.dbg.PITS.length,ub:ASC.dbg.UBL.length}));L('COUNTS '+JSON.stringify(n));
 const lim=+(process.env.JOBS||n.jobs);
 for(let i=0;i<Math.min(lim,n.jobs);i++){const id=await p.evaluate(i=>{const j=ASC.dbg.JOBS[i];ASC.dbg.startJob(j);return j.id},i);const ok=await play(p,'job-'+id);if(ok)L(`OK job ${id}`);flushErr(p,'job-'+id);await p.evaluate(()=>{if(ASC.dbg.mode!=='hub')ASC.dbg.toHub()})}
 for(let i=0;i<n.pits;i++){await p.evaluate(i=>{ASC.dbg.P.gold=9999999;ASC.dbg.startPit(i)},i);const ok=await play(p,'pit'+i,300000);if(ok)L(`OK pit ${i}`);flushErr(p,'pit'+i);await p.evaluate(()=>{if(ASC.dbg.mode!=='hub')ASC.dbg.toHub()})}
 for(let i=0;i<n.ub;i++){await p.evaluate(i=>ASC.dbg.ubFight(ASC.dbg.UBL[i]),i);const ok=await play(p,'uber'+i);if(ok)L(`OK uber ${i}`);flushErr(p,'uber'+i);await p.evaluate(()=>{if(ASC.dbg.mode!=='hub')ASC.dbg.toHub()})}
 for(const f of [1,2,3,4,5,10,15,20,25]){await p.evaluate(f=>{const D=ASC.dbg;D.dFloor(f,D.dMakeMods([]))},f);const ok=await play(p,'depth'+f);if(ok)L(`OK depth ${f}`);flushErr(p,'depth'+f);await p.evaluate(()=>{const x=document.querySelector('#shX');x&&x.click();if(ASC.dbg.mode!=='hub')ASC.dbg.toHub()});await sleep(300)}
 fs.writeFileSync(OUT+'/log.txt',log.join('\n'));await b.close()})().catch(e=>{console.log('FATAL',e.message.slice(0,400));fs.writeFileSync(OUT+'/log.txt',log.join('\n'));process.exit(1)});
