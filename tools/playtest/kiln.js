/* Unkept Kiln check (revamp job 6): loads Z's save, then checks the Kiln tab, crafting a dropped kind and a craft-only
   one, the used-up piece, the one-worn rule, each craft-only power in a real fight, Wild Core, Fire again, Masterwork,
   station levels, the Unkept light sources, the test coffer, and a reload. Screenshots at phone size.
   usage: node tools/playtest/kiln.js por|lan [outDir]   (serve the repo on :8765 first; set PW_CHROMIUM=<chrome> if needed)
   SAVE=<path> picks another save (default: project file measured-balance/z-save.json). FAST=1 skips the fights. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/kiln-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SAVE=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');
let bad=0;const L=s=>console.log(s);const ok=(c,m)=>{if(!c)bad++;L((c?'OK   ':'FAIL ')+m)};
(async()=>{const opt={args:['--no-sandbox','--disable-gpu']};if(process.env.PW_CHROMIUM)opt.executablePath=process.env.PW_CHROMIUM;
 const b=await pw.chromium.launch(opt);const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block',deviceScaleFactor:2});
 await ctx.addInitScript(s=>{if(!sessionStorage.getItem('wsInit')){localStorage.setItem('msr.save',s);sessionStorage.setItem('wsInit','1')}},SAVE);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'||/kiln|hk /i.test(m.text()))errs.push(m.text().slice(0,200))});
 const shot=async n=>{await sleep(400);await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:75})};
 const ev=(f,a)=>p.evaluate(f,a);const click=async sel=>{const n=await ev(s=>{const x=document.querySelector(s);if(!x||x.disabled)return 0;x.click();return 1},sel);await sleep(150);return n};
 const URL=(process.env.URL||'http://localhost:8765/en/')+'?cx=off';
 /* test hooks, as tools/vfx-look does: step the fight by hand, hold the attack button, press keys */
 let html=fs.readFileSync(__dirname+'/../../en/index.html','utf8');const rep=(a,b)=>{if(!html.includes(a))throw new Error('missing '+a);html=html.replace(a,()=>b)};
 rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,usePotion,useNaswar,EAF,tierMul,maxHp,atk,GB,kitPow,spawnAtEdge,setAtk:v=>{atkHeld=v},startBattle,step:dt=>{T+=dt;g.setTransform(DPR,0,0,DPR,0,0);if(mode==="battle"&&B){updateBattle(dt);if(B)drawBattle()}},');
 rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
 await p.route(/\/en\/(\?.*)?$/,r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 await p.goto(URL);await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.kiln,null,{timeout:120000});await sleep(1500);
 await click('#tCont');await sleep(1500);
 const st=await ev(()=>{const P=ASC.dbg.P;return {mode:ASC.dbg.mode,ch:P.ch,c28:ASC.eng.CHAP.findIndex(c=>c.id==='c28'),open:!!P.ws.kiln,um:P.inv.filter(i=>i.um).map(i=>i.um)}});
 L('LOADED '+JSON.stringify(st));ok(st.mode==='hub','old save loads');ok(st.open===(st.ch>st.c28),'the Kiln is open exactly when chapter c28 is done');
 if(!st.open)await ev(()=>{ASC.dbg.P.ws.open.kiln=1});
 await ev(()=>ASC.craft.open('kiln'));await sleep(300);await shot('00-kiln');
 ok(await ev(()=>document.querySelectorAll('#shB .klt').length)===14,'14 Unmeasured items listed');
 await click('#shB [data-klk="root"]');await shot('01-root-locked');
 ok(await ev(()=>/Beat/.test(document.querySelector('#shB .klcard .note')?.textContent||'')),'a craft-only pattern is locked until its lord is beaten');
 /* give what two crafts need */
 await ev(()=>{const P=ASC.dbg.P,m=ASC.mats,Lo=ASC.loot;P.out.lords={bristle:1,clog:1,pincer:1,shrike:1,lurker:1,slag:1,rime:1};P.found.u_sky=1;P.gold+=3e6;
   m.add('ul',40);m.add('l_bristle',10);m.add('l_pincer',6);for(const l of m.EARLY5)for(const id of m.PLMATS[m.LORDS[l].pl])if(m.M[id].rare)m.add(id,3);
   m.add('b_brass',8);m.add('b_mythril',4);m.add('b_adam',6);m.add('o_heart',2);
   for(const s of ['focus','focus','gloves']){const it=Lo.makeItem('slime',0,4,40);it.s=s;P.inv.push(it)}P.inv.push(Lo.makeItem('slime',0,4,40,null,'k_coat'))});
 /* dropped kind: the Open Sky */
 await ev(()=>ASC.craft.open('kiln'));await sleep(200);if(!await ev(()=>!!document.querySelector('#shB .klcard')))await click('#shB [data-klk="sky"]');else{await click('#shB [data-klk="sky"]')}
 await click('#shB [data-klp]');await shot('02-sky-ready');
 let n0=await ev(()=>({inv:ASC.dbg.P.inv.length,ul:ASC.mats.count('ul'),tr:ASC.mats.count('l_pincer'),g:ASC.dbg.P.gold}));
 ok(await click('#shB [data-klc="sky"]'),'first tap arms');ok(await click('#shB [data-klc="sky"]'),'second tap fires');await sleep(300);
 let n1=await ev(()=>{const P=ASC.dbg.P;const it=P.inv.find(i=>i.um==='sky'&&i.kc);return {inv:P.inv.length,ul:ASC.mats.count('ul'),tr:ASC.mats.count('l_pincer'),g:P.gold,it:it&&{r:it.r,s:it.s,lv:it.lv}}});
 ok(n1.it&&n1.it.r===6&&n1.it.s==='focus'&&n1.inv===n0.inv&&n1.ul===n0.ul-5&&n1.tr===n0.tr-3&&n1.g<n0.g,'made The Open Sky: piece used up, 5 light, 3 claws, coin '+JSON.stringify(n1.it));
 /* craft-only needs Kiln 2 and a Wild Core */
 await click('#shB [data-klk="root"]');ok(await ev(()=>/Forge level 4/.test(document.querySelector('#shB [data-klc="root"]').textContent)),'craft-only needs Forge level 4');
 await ev(()=>{ASC.dbg.P.ws.lv.forge=4});ok(await ev(()=>ASC.kiln.level())===2,'Forge level 4 opens it');
 await ev(()=>{ASC.kiln._S.tab='core';ASC.craft.open('kiln')});await sleep(150);await shot('03-wildcore');ok(await click('#shB [data-klcore]'),'make a Wild Core');await click('#shB [data-klcore]');
 ok(await ev(()=>ASC.mats.count('wild_core'))===2,'two Wild Cores in hand');
 await ev(()=>{ASC.kiln._S.tab='make';ASC.craft.open('kiln')});await sleep(150);if(!await ev(()=>/Rootbound/.test(document.querySelector('#shB .klcard h3')?.textContent||'')))await click('#shB [data-klk="root"]');
 await click('#shB [data-klp]');await shot('04-root-ready');await click('#shB [data-klc="root"]');await click('#shB [data-klc="root"]');await sleep(300);
 ok(await ev(()=>ASC.dbg.P.inv.some(i=>i.um==='root'&&i.kc&&i.s==='focus')&&ASC.mats.count('wild_core')===1),'made the Rootbound Lamp with a Wild Core');
 /* one-worn rule, through the Satchel */
 const worn=await ev(()=>{const P=ASC.dbg.P,sky=P.inv.find(i=>i.um==='sky'),root=P.inv.find(i=>i.um==='root'),th=ASC.loot.makeItem('slime',0,6,40,null,'u_thorn');P.inv.push(th);
   P.eq.focus=sky.u;P.eq.gloves=th.u;ASC.dbg.save();window.__ids={sky:sky.u,root:root.u,th:th.u};return true});
 await ev(()=>{ASC.eng.closeSheet();ASC.dbg.openBag()});await sleep(300);await ev(()=>{const t=document.querySelector(`[data-it="${window.__ids.root}"]`);t&&t.click()});await sleep(250);
 ok(await click(`[data-eq="${await ev(()=>window.__ids.root)}"]`),'equip the Rootbound Lamp from the Satchel');
 ok(await ev(()=>Object.values(ASC.dbg.P.eq).filter(u=>{const i=ASC.dbg.P.inv.find(x=>x.u===u);return i&&i.um}).length===1&&Object.keys(ASC.loot.bonus(ASC.dbg.P).um).join()==='root'),'only one Unmeasured item stays worn');
 await shot('05-satchel');
 /* Fire again and Masterwork */
 await ev(()=>{ASC.eng.closeSheet();ASC.kiln._S.tab='again';ASC.craft.open('kiln')});await sleep(200);const sky=await ev(()=>window.__ids.sky);
 const af0=await ev(u=>JSON.stringify(ASC.dbg.P.inv.find(i=>i.u===u).af),sky);const u0=await ev(()=>ASC.mats.count('ul'));await click(`#shB [data-klr="${sky}"]`);await shot('06-again');await click(`#shB [data-klr="${sky}"]`);
 ok(await ev(u=>JSON.stringify(ASC.dbg.P.inv.find(i=>i.u===u).af),sky)!==af0&&await ev(()=>ASC.mats.count('ul'))===u0-2,'Fire again rerolls for 2 light');
 await ev(()=>{ASC.dbg.P.ws.lv.forge=5});ok(await ev(()=>ASC.kiln.level())===3,'Forge level 5 opens Masterwork');
 await ev(()=>{ASC.kiln._S.tab='master';ASC.craft.open('kiln')});await sleep(150);ok(!await ev(()=>!!document.querySelector(`#shB [data-klm="${window.__ids.th}"]`)),'a dropped item cannot be a Masterwork');
 await click(`#shB [data-klm="${sky}"]`);await shot('07-master');await click(`#shB [data-klm="${sky}"]`);
 ok(await ev(u=>{const it=ASC.dbg.P.inv.find(i=>i.u===u);const e=Object.assign({},ASC.dbg.P.eq);ASC.dbg.P.eq={focus:u};const v=ASC.loot.bonus(ASC.dbg.P).um.sky;ASC.dbg.P.eq=e;return it.mw===1&&v===1.2&&/Masterwork/.test(ASC.loot.umText(it))},sky),'Masterwork: the power counts 1.2 times');
 /* Unkept light: salvage +3, lord on hardest, Open Tally */
 const s0=await ev(()=>ASC.mats.count('ul'));await ev(()=>ASC.craft.forge(window.__ids.th));await sleep(200);await click('#shB [data-sv]');await click('#shB [data-sv]');
 ok(await ev(()=>ASC.mats.count('ul'))===s0+3,'salvaging an Unmeasured item gives 3 light');
 ok(await ev(()=>{let n=0;for(let i=0;i<300;i++)if(ASC.mats.lordDrop('bristle',{hard:1}).some(d=>d[0]==='ul'))n++;return n>5&&n<70&&!ASC.mats.lordDrop('bristle',{}).some(d=>d[0]==='ul')}),'a lord on the hardest level can drop light (about 1 in 10)');
 const t0=await ev(()=>ASC.mats.count('ul'));await ev(()=>ASC.kiln.tally());ok(await ev(()=>ASC.mats.count('ul'))===t0+1,'Open Tally pays 1 light');
 /* test coffer still works */
 const cof=await ev(()=>{const Lo=ASC.loot;let seen=new Set();for(let i=0;i<200;i++){const it=Lo.openBox('umt',40)[0];if(it.r!==6||!it.um||Lo.UM[it.um].co)return 'bad '+it.um;seen.add(it.um)}return seen.size});
 ok(cof===7,'the test coffer gives the 7 dropped kinds, never a craft-only one ('+cof+')');
 /* drops never give a craft-only item */
 ok(await ev(()=>{const Lo=ASC.loot;for(let i=0;i<400;i++){const it=Lo.makeItem('slime',0,6,40);if(Lo.UM[it.um].co)return false}return true}),'random Unmeasured drops never pick a craft-only one');
 /* reload keeps it all */
 await ev(()=>ASC.dbg.save());await sleep(300);const keep=await ev(()=>JSON.stringify({pat:ASC.dbg.P.ws.lv.forge,mw:ASC.dbg.P.inv.filter(i=>i.mw).length,kc:ASC.dbg.P.inv.filter(i=>i.kc).map(i=>i.um).sort(),wc:ASC.mats.count('wild_core'),ul:ASC.mats.count('ul'),open:ASC.dbg.P.ws.kiln}));
 await p.reload();await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.kiln,null,{timeout:120000});await sleep(1200);await click('#tCont');await sleep(1200);
 const after=await ev(()=>JSON.stringify({pat:ASC.dbg.P.ws.lv.forge,mw:ASC.dbg.P.inv.filter(i=>i.mw).length,kc:ASC.dbg.P.inv.filter(i=>i.kc).map(i=>i.um).sort(),wc:ASC.mats.count('wild_core'),ul:ASC.mats.count('ul'),open:ASC.dbg.P.ws.kiln}));
 ok(keep===after,'reload keeps the Kiln, the items and the light: '+after);
 /* ---- the craft-only powers in a real fight: each one does its thing ---- */
 if(!process.env.FAST){const BOT=fs.readFileSync(__dirname+'/../balance-sim/bot.js','utf8');await ev(BOT);
  for(const k of ['root','thorn','mist','night','culvert','rime','echo']){
   const r=await ev(k=>{const D=ASC.dbg;window.__noLoop=1;const pr=SIM._mk(30,'avg');pr.P.kit='blade';pr.P.tier=8;for(const s of ASC.spells.list)pr.P.sk[s.id]=8;const Lo=ASC.loot,it=Lo.makeItem('slime',0,6,40,null,'u_'+k);pr.P.inv.push(it);
      for(const s in pr.P.eq){const w=pr.P.inv.find(x=>x.u===pr.P.eq[s]);if(w&&w.um)delete pr.P.eq[s]}pr.P.eq[it.s==='ring'?'ring1':it.s]=it.u;D.gearDirty();
      const q=JSON.parse(JSON.stringify(SIM._battles(30)[0]));delete q.boss;D.startBattle(q,()=>{},{story:0});const B=D.B;B.p.max=B.p.hp=1e8;
      const seen={};const step=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);D.step(1/60);const U=B.um;if(U){if(U.roots.length)seen.root=1;if(U.th.length)seen.thorn=1;if(U.mist>0)seen.mist=1;if(U.trail.length>3)seen.trail=1;if(U.wet)seen.wet=1;if(U.ecd>0)seen.echo=1}
        for(const e of B.live){if(e._rt)seen.rooted=1;if(e._wet)seen.foeWet=1;if(e.rimeT>B.t)seen.frozen=1;if(e._nw)seen.nightWind=1}}};
      step(200);const keys=D.keys;D.setAtk(true);B.en.length=0;
      const ty=Object.keys(ASC.eng.EN)[0];const tough=()=>{while(B.en.filter(e=>e.hp>0).length<7)D.spawn(ty,1,B.p.x+120+Math.random()*140,B.p.y+Math.random()*120-60,0);for(const e of B.live){if(e.hp<1e6)e.hp=e.max=1e7;const d=Math.hypot(e.x-B.p.x,e.y-B.p.y);if(d>260){e.x=B.p.x+160+Math.random()*60;e.y=B.p.y+Math.random()*80-40}}};
      step(600,i=>{tough();keys.d=(i%120)<60;keys.a=(i%120)>=60});keys.d=keys.a=false;
      if(k==='mist'){B.p.max=1000;B.p.hp=300;step(3);B.p.max=B.p.hp=1e8;step(10)}
      if(k==='echo'){ASC.dbg.P.tier=8;D.useSkill('volley');step(30,tough);for(let j=0;j<6;j++){const e=B.live[0];if(e){e.hp=1;e.max=1e7}step(60,i=>{if(i===0&&e)e.hp=1})}}
      if(k==='night'){ /* a golem's ground slam warns for 0.7 s without the hood */
        B.en.length=0;B.tele.length=0;D.spawn('golem',1,B.p.x+90,B.p.y,0);for(const e of B.en)e.hp=e.max=1e7;let longest=0;
        step(600,i=>{for(const e of B.en){e.hp=1e7;e.x=B.p.x+90;e.y=B.p.y;e.stun=0}for(const t of B.tele)longest=Math.max(longest,t.max)});seen.tele=+longest.toFixed(2);
        /* dodge: stand in a warning, step out before it lands, the knack's wait drops by 1 */
        B.en.length=0;B.tele.length=0;D.setAtk(false);B.kc=B.kc||{};B.kc.cd=8;const x=B.p.x,y=B.p.y;B.tele.push({k:'circle',x,y,r:60,t:0,max:.5,dmg:1,col:'#fff'});step(5);B.p.x=x+200;const c0=B.kc.cd;step(40);seen.dodge=+(c0-B.kc.cd).toFixed(2);D.setAtk(true)}
      if(k==='culvert'){keys.d=true;step(60,tough);keys.d=false;const q=B.um.trail[0],e=B.live[0];if(q&&e)step(3,()=>{e.x=q.x;e.y=q.y;e.hp=1e7;if(e._wet)seen.foeWet=1})}
      D.setAtk(false);seen.info=[B.live.length,B.ended];return seen},k);
   const need={root:['root','rooted'],thorn:['thorn'],mist:['mist'],night:['nightWind','tele','dodge'],culvert:['trail','foeWet'],rime:['frozen'],echo:['echo']}[k];
   ok(need.every(x=>r[x])&&(k!=='night'||(r.tele>=1.05&&r.dodge>=1.5)),'power '+k+' works '+JSON.stringify(r));
   await ev(k=>{const D=ASC.dbg,B=D.B;if(!B)return;window.__noLoop=0;B.p.max=B.p.hp=1e8;D.setAtk(true);if(k==='echo'){D.useSkill('halo')}if(k==='mist'){B.p.max=1000;B.p.hp=300}},k);
   await sleep(k==='mist'?150:900);await shot('p-'+k);await ev(()=>{ASC.dbg.setAtk(false);ASC.dbg.toHub&&ASC.dbg.toHub()});await sleep(500);}
 }
 ok(!errs.length,'no page errors'+(errs.length?': '+[...new Set(errs)].slice(0,6).join(' | '):''));
 await b.close();L(bad?bad+' FAILED':'ALL PASS');process.exit(bad?1:0)})();
