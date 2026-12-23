/* A bot that plays Part 3's first spark with the same buttons a person has. node tools/playtest/p3.js <outDir> [from]
   from: open (the start, default) | land (skip the rooms under the ground). BRUTAL=1 for Brutal. Serve the repo on :8765 first.
   It only looks at what is on the screen: where foes, bars, glints and signs are. It goes for the nearest unfinished place. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}const fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'/tmp/p3bot',FROM=process.argv[3]||'open',SECS=+process.env.SECS||95,SPEED=+process.env.SPEED||1;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pw.chromium.launch({args:['--no-sandbox','--disable-gpu'],executablePath:process.env.PW_CHROMIUM||'/tmp/chromium'});const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'});
 const save=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');await ctx.addInitScript(s=>{localStorage.setItem('msr.save',s);localStorage.setItem('measured.cxoff','1');localStorage.setItem('measured.recapOff','1')},save);
 const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')/Service Worker/.test(m.text())||errs.push(m.text().slice(0,300))});
 await p.goto('http://localhost:8765/en/?cx=off&p3=1');await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.p3,{timeout:60000});await sleep(700);await p.click('#tCont');await sleep(900);await p.evaluate(()=>ASC.dbg.toHub());await sleep(300);
 const saved=await p.evaluate(()=>localStorage.getItem('msr.save'));
 await p.evaluate(({from,brutal,resume,state,only})=>{ASC.eng.SET.ch=brutal?2:1;if(resume)localStorage.setItem('msr.p3',resume);if(state)localStorage.setItem('msr.p3',JSON.stringify(Object.assign(ASC.p3.fresh(),state)));ASC.p3.start({fresh:!resume&&!state});if(from==='land'&&!state&&!resume){const S=ASC.p3.S();Object.assign(S,{step:9,own:['sword','hammer','bow'],wpn:'sword',spells:['lance'],fin:1});ASC.p3.dbg.out()}
  const K=(k,d)=>window.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{key:k,bubbles:true})),held={};const key=(k,on)=>{if(!!held[k]===on)return;held[k]=on;K(k,on)};const go=(dx,dy)=>{const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;key('d',dx>.38);key('a',dx<-.38);key('s',dy>.38);key('w',dy<-.38)},stop=()=>['w','a','s','d'].forEach(k=>key(k,false));
  const R=window.BOT={log:[],t0:performance.now(),deaths:0,stuck:0,n:0,shots:[]};let last=[0,0],lt=0,way=null,detour=0,dA=0,prev='';
  const say=m=>{const s=ASC.p3.S();R.log.push(((s.t)|0)+'s '+m)};let last2={};
  R.iv=setInterval(()=>{const P=ASC.p3,T=P.T(),S=P.S(),B=ASC.eng.B;if(!T||!B)return;R.n++;const p=B.p,H=ASC.p3H,Kt=H.K;
   for(const k of ['lv','step','wpn','falls'])if(last2[k]!==S[k]){last2[k]=S[k];say(k+' '+S[k])}for(const o of ['places','sec','lit','beasts'])for(const k in S[o])if(!last2[o+k]){last2[o+k]=1;say(o+' '+k+' hp '+(p.hp|0)+'/'+(p.max|0))}const sp=S.spells.join();if(last2.sp!==sp){last2.sp=sp;say('spells '+sp)}
   const c=P.cards();if(c){const pick=c[(Math.random()*c.length)|0];say('card '+pick);P.take(pick);return}if(P.view()){if(!R.vw){R.vw=1;setTimeout(()=>{R.vw=0;P.closeView()},R.fast?200:5200)}return}
   if(B.intro){document.getElementById('kAtk').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.getElementById('kAtk').dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));return}if(B.paused||T.lock||T.dead){stop();key('j',false);return}
   const fo=B.en.filter(e=>e.hp>0&&!e.sleep&&e.spawnT<=0),near=fo.map(e=>[Math.hypot(e.x-p.x,e.y-p.y),e]).sort((a,b)=>a[0]-b[0])[0];
   if(p.hp<p.max*.4&&S.pot>0&&R.n%20===0){const b=document.getElementById('potB');b&&b.click()}
   // dodge what is about to land
   const hot=B.tele.some(t=>t.max-t.t<.3&&(t.k==='circle'?Math.hypot(t.x-p.x,t.y-p.y)<t.r+14:0))||B.eb.some(b=>Math.hypot(b.x-p.x,b.y-p.y+20)<60)||fo.some(e=>(e.st==='attack')&&Math.hypot(e.x-p.x,e.y-p.y)<e.r+60);if(hot&&Math.random()<.35&&Kt.dg<=0){go(Math.random()-.5,Math.random()-.5);P3cast('dodge')}
   if(near&&near[0]<520){const [d,e]=near,L=H.lit(e);const need=(e.clo||e.hide!=null)&&!L;
     if(need&&Kt.glow>=25&&d<400&&!Kt.beam)P3cast(S.spells.includes('day')&&Math.random()<.5?'day':'lance');else if(Kt.glow>=70&&S.fin&&d<200&&Math.random()<.2)P3cast('fin');else if(Kt.glow>=60&&fo.length>2&&Math.random()<.06)P3cast('lance');
     const bow=S.wpn==='bow';if(S.own.length>1&&R.n%260===0)P3cast('wpn');const want=bow?230:52+e.r;
     if(need&&Kt.glow<25)go(p.x-e.x+Math.sin(R.n*.05)*60,p.y-e.y);else if(d>want+20)go(e.x-p.x,e.y-p.y);else if(bow&&d<150)go(p.x-e.x,p.y-e.y);else stop();
     if(d<(bow?460:e.r+110)&&!need){if(bow)key('j',(R.n%22)<17);else key('j',R.n%6<3)}else key('j',false);return}
   key('j',false);
   // something to do right here
   if(T.act&&!T.act.auto&&T.act.n!=='Rest'){if(R.n%8===0){stop();P.act()}return}
   let g=null;if(T.under){const a=T.acts.find(a=>!a.used&&!a.still&&(!a.need||a.need()));g=a?[a.x,a.y+(a.wall?26:6)]:(()=>{for(const b of T.L.block)if(!b.off)return [10000,b.y1+30];return [10000,2000]})();const b=T.L.block.find(b=>!b.off&&b.y0>g[1]&&p.y>b.y1);if(S.step===2)g=[10000,3200]}
   else{const Y=T.L.yd,q=T.glass.find(q=>q.lamp&&!q.on&&!q.off);const y=Object.keys(Y).find(k=>Y[k].shut);
     if(y&&q&&q.lamp){stop();if(R.n%30===0)P3cast('lance');return}if(y&&S.spells.includes('blink')&&Kt.marks.some(m=>m.keep&&m.y>Y[y].y1)&&p.y<Y[y].y1){stop();key('s',true);if(R.n%20===0)P3cast('blink');return}
     const L=T.L.places;if(R.tgt&&(S.places[R.tgt]))R.tgt=null;if(!R.tgt){const l=Object.keys(L).filter(k=>!S.places[k]&&(!only||only.includes(k))&&!(R.skip||[]).includes(k)&&(k!=='hearth'||S.lv>=2&&S.spells.includes('blink'))).map(k=>[Math.hypot(L[k].x-p.x,L[k].y-p.y)*(k==='crater'?2:k==='hearth'&&S.lv>2?.4:1),k]).sort((a,b)=>a[0]-b[0]);if(!l.length){R.done=1;stop();return}R.tgt=l[0][1];R.tt=S.t;say('going to '+R.tgt)}
     if(S.t-R.tt>110){say('gave up on '+R.tgt);(R.skip=R.skip||[]).push(R.tgt);R.tgt=null;return}
     const k=R.tgt,q2=L[k],inY=Y[k];if(inY&&R.n%240===0)say('at '+(p.x|0)+','+(p.y|0)+' yard '+[inY.x0,inY.y0,inY.x1,inY.y1]+' shut '+!!inY.shut);const near2=Math.hypot(p.x-q2.x,p.y-q2.y);
     const acts=T.acts.filter(a=>!a.used&&!a.lock&&!a.still&&!a.quiet&&Math.hypot(a.x-q2.x,a.y-q2.y)<q2.r+250&&!a.ore);
     if(inY){const m=(inY.x0+inY.x1)/2;if(p.x>inY.x1+50&&p.y<inY.y1+90&&p.x<inY.x1+130)g=[inY.x1+90,inY.y1+115];else if(p.y<inY.y0&&p.y>inY.y0-60)g=[inY.x1+90,inY.y0-40];else if(p.y>inY.y1-40)g=Math.abs(p.x-m)>24||p.y>inY.y1+130?[m,Math.max(inY.y1+110,p.y>inY.y1+130?inY.y1+110:p.y)]:[m,inY.y1-90];else g=acts.length?[acts[0].x,acts[0].y+30]:[m,inY.y0+190]}
     else if(k==='hearth')g=[q2.x,q2.y+62];
     else if(k==='mill'){const un=T.glass.filter(q=>!q.on&&!q.off&&q.y>5000&&q.x>7000);if(R.n%150===0)say('mill '+un.length+' glow '+(Kt.glow|0)+' beam '+!!Kt.beam+' near '+(near2|0));if(un.length&&near2<520){const t=[7430,5700];if(Math.hypot(p.x-t[0],p.y-t[1])>30)g=t;else{stop();if(Kt.glow>=100&&!Kt.beam||un.length<3&&Kt.glow>=25&&!Kt.beam)P3cast('lance');return}}else g=acts.length?[acts[0].x,acts[0].y+24]:[q2.x,q2.y+130]}
     else if(k==='ring'){if(T.stones&&!T.stones[0].on&&near2<560){const t=[2380,2330];if(Math.hypot(p.x-t[0],p.y-t[1])>26)g=t;else{stop();if(!Kt.marks.length){if(Kt.glow>=40)H.K.glow-=0;H.K&&P3cast('blink');return}if(Kt.glow>=25)P3cast('lance');return}}else g=acts.length?[acts[0].x,acts[0].y+20]:[q2.x,q2.y+170]}
     else if(k==='wheat'){const C=[[1750,5700],[1750,5480],[1480,5480],[1480,5200],[1700,5200],[1700,5340],[1960,5340],[1960,5050],[1620,5050],[1620,4960],[1400,4990]];if(near2>620&&!R.wi)g=C[0];else{R.wi=R.wi||0;if(Math.hypot(p.x-C[R.wi][0],p.y-C[R.wi][1])<34&&R.wi<C.length-1)R.wi++;g=C[R.wi]}}
     else if(k==='crater'){const o=T.acts.filter(a=>!a.used&&a.ore).map(a=>[Math.hypot(a.x-p.x,a.y-p.y),a]).sort((a,b)=>a[0]-b[0])[0];g=near2>520?[q2.x,q2.y+430]:o?[o[1].x,o[1].y+34]:[7560,1960]}
     for(const id in Y){const r=Y[id];if(id!==k&&p.x>r.x0-10&&p.x<r.x1+10&&p.y>r.y0-10&&p.y<r.y1+70){const m=(r.x0+r.x1)/2;g=Math.abs(p.x-m)>20&&p.y<r.y1-20?[m,Math.min(p.y,r.y1-50)]:[m,r.y1+100]}} // out by the gate first
     // round the river by the bridges
     const RV=x=>{const V=[[-200,4350],[1200,4100],[2460,3740],[3900,3920],[5000,3950],[6200,3820],[7600,3420],[9200,3560]];for(let i=1;i<V.length;i++)if(x<V[i][0]){const a=V[i-1],b=V[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 3500};
     if(g){const s1=p.y>RV(p.x),s2=g[1]>RV(g[0]);const B2=T.L.bridges.map(b=>[Math.hypot(b[0]-p.x,b[1]-p.y)+Math.hypot(b[0]-g[0],b[1]-g[1]),b]).sort((a,b)=>a[0]-b[0])[0][1];if(s1!==s2||R.br){if(s1!==s2)R.br=1;if(Math.abs(p.x-B2[0])>16&&Math.abs(p.y-B2[1])>120&&s1!==s2)g=[B2[0],B2[1]+(s1?190:-190)];else if(s1!==s2)g=[B2[0],B2[1]+(s1?-230:230)];else R.br=0}}}
   if(!g){stop();return}
   if(R.n%12===0){if(Math.hypot(p.x-last[0],p.y-last[1])<9&&Math.hypot(g[0]-p.x,g[1]-p.y)>30){detour=14+Math.random()*20;dA=Math.atan2(g[1]-p.y,g[0]-p.x)+(Math.random()<.5?1.4:-1.4);R.stuck++}last=[p.x,p.y]}
   if(detour>0){detour--;go(Math.cos(dA),Math.sin(dA))}else if(Math.hypot(g[0]-p.x,g[1]-p.y)>8)go(g[0]-p.x,g[1]-p.y);else stop()},33);
  function P3cast(k){ASC.p3H.cast(k)}
 },{state:process.env.STATE?JSON.parse(process.env.STATE):null,only:process.env.ONLY?process.env.ONLY.split(','):null,from:FROM,brutal:!!process.env.BRUTAL,resume:process.env.RESUME&&fs.existsSync(process.env.RESUME)?fs.readFileSync(process.env.RESUME,'utf8'):null});
 const t0=Date.now();let i=0;while(Date.now()-t0<SECS*1000){await sleep(4000);if(process.env.PIC!=='0')await p.screenshot({path:path.join(OUT,'t'+String(i).padStart(2,'0')+'.png')});i++;if(await p.evaluate(()=>BOT.done))break}
 const r=await p.evaluate(()=>{const S=ASC.p3.S(),p=ASC.eng.B&&ASC.eng.B.p;ASC.p3.save();return{log:BOT.log,stuck:BOT.stuck,at:p&&[p.x|0,p.y|0,p.hp|0],s:JSON.stringify(S),en:ASC.eng.B.en.slice(0,6).map(e=>[e.type,e.hp|0,e.x|0,e.y|0,!!e.sleep])}});
 console.log(r.log.join('\n'));console.log('stuck',r.stuck,'at',r.at,JSON.stringify(r.en));console.log(r.s);if(process.env.RESUME)fs.writeFileSync(process.env.RESUME,r.s);
 console.log("Ren's save untouched:",await p.evaluate(s=>localStorage.getItem('msr.save')===s,saved),'errors',errs.length,errs.slice(0,5));await b.close();process.exit(0)})();
