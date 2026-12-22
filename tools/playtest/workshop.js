/* Workshop check: loads Z's chapter 42 save, runs every old Forge action from the Workshop's Forge tab, then smelting, crafting a
   base, Tools, an inlay, the Kitchen, a level up, a save and reload, with phone-size screenshots. Fails on any page error or failed check.
   usage: node tools/playtest/workshop.js por|lan [outDir]   (serve the repo on :8765 first; set PW_CHROMIUM=<chrome path> if needed)
   SAVE=<path> picks another save (default: project file measured-balance/z-save.json). */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const [,,VN='por',OUTD]=process.argv;const VP=VN==='lan'?{width:844,height:390}:{width:390,height:844};
const OUT=(OUTD||'/tmp/playtest')+'/workshop-'+VN;fs.mkdirSync(OUT,{recursive:true});const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SAVE=fs.readFileSync(process.env.SAVE||'/mnt/project-files/measured-balance/z-save.json','utf8');
const log=[];const L=s=>{log.push(s);console.log(s)};let bad=0;const ok=(c,m)=>{if(!c)bad++;L((c?'OK   ':'FAIL ')+m)};
(async()=>{const opt={args:(process.env.PW_ARGS||'--no-sandbox --disable-gpu').split(' ')};if(process.env.PW_CHROMIUM)opt.executablePath=process.env.PW_CHROMIUM;
 const b=await pw.chromium.launch(opt);const ctx=await b.newContext({viewport:VP,isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.addInitScript(s=>{if(!sessionStorage.getItem('wsInit')){localStorage.setItem('msr.save',s);sessionStorage.setItem('wsInit','1')}},SAVE);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 const shot=async n=>{await sleep(350);try{await p.screenshot({path:`${OUT}/${n}.jpg`,type:'jpeg',quality:70})}catch(e){L('SHOTFAIL '+n)}};
 const ev=(f,a)=>p.evaluate(f,a);const click=async sel=>{const n=await ev(s=>{const x=document.querySelector(s);if(!x||x.disabled)return 0;x.click();return 1},sel);await sleep(120);return n};
 await p.goto((process.env.URL||'http://localhost:8765/en/')+'?cx=off');await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.craft,null,{timeout:120000});await sleep(1500);
 await click('#tCont');await sleep(1200);
 const st=await ev(()=>{const P=ASC.dbg.P;return {mode:ASC.dbg.mode,lv:P.lv,ch:P.ch,inv:P.inv.length,gold:P.gold,ws:!!P.ws,work:!!document.getElementById('mWork'),cp:ASC.craft.CP(),gl:ASC.craft.gl()}});
 L('LOADED '+JSON.stringify(st));ok(st.mode==='hub'&&st.ws&&st.work,'old save loads into the hub with the Workshop tile');
 await shot('00-hub');
 /* ---- A. the old Forge, from the Satchel's Forge button ---- */
 await ev(()=>{const P=ASC.dbg.P;const it=P.inv.find(x=>!Object.values(P.eq).includes(x.u)&&x.r>=3&&!x.soak&&!x.tr)||P.inv.find(x=>!x.tr);window.__fu=it.u;P.gold+=200000;P.dust=(P.dust|0)+5000;ASC.dbg.openBag()});await sleep(300);
 await ev(()=>{const u=window.__fu;const t=document.querySelector(`[data-it="${u}"]`);t&&t.click()});await sleep(250);
 ok(await click(`[data-fg="${await ev(()=>window.__fu)}"]`),'Satchel Forge button is there');await sleep(250);
 ok(await ev(()=>!!document.querySelector('#shB .ws-forge .wsfg')&&document.getElementById('shT').textContent==='Workshop'),'it opens the Workshop Forge tab on that item');await shot('01-forge-item');
 const before=await ev(()=>{const P=ASC.dbg.P,it=P.inv.find(x=>x.u===window.__fu);return {gold:P.gold,dust:P.dust,af:JSON.stringify(it.af),as:it.as,pol:it.pol|0,upg:P.cm.upg,rrl:P.cm.rrl,soak:P.cm.soak,n:it.af.length}});
 await click('#shB [data-rr]:not([disabled])');await sleep(200);const rr=await ev(()=>!!document.querySelector('#shB [data-pk]'));ok(rr,'reroll a bonus shows the choices');
 await click('#shB [data-pk="0"]');await sleep(150);
 const a1=await ev(()=>{const P=ASC.dbg.P,it=P.inv.find(x=>x.u===window.__fu);return {gold:P.gold,af:JSON.stringify(it.af),en:it.en}});ok(a1.gold<before.gold&&a1.af!==before.af&&a1.en!=null,'reroll paid and changed a bonus');
 const im=await click('#shB [data-im]:not([disabled])');if(im){const a=await ev(()=>{const it=ASC.dbg.P.inv.find(x=>x.u===window.__fu);return it.as});ok(!!a,'imprint an aspect works')}else L('SKIP imprint (no learned aspect fits)');
 const po=await click('#shB [data-po]:not([disabled])');if(po){const a=await ev(()=>ASC.dbg.P.inv.find(x=>x.u===window.__fu).pol|0);ok(a===before.pol+1,'polish adds a rank')}else L('SKIP polish (needs Temper +10 or Legendary)');
 const up=await click('#shB [data-up]:not([disabled])');if(up){const a=await ev(()=>ASC.dbg.P.cm.upg);ok(a===before.upg-1,'upgrade stone used')}else L('SKIP upgrade stone (no room on this item)');
 ok(await click('#shB [data-rn]:not([disabled])')&&await ev(()=>ASC.dbg.P.cm.rrl)===before.rrl-1,'reroll stone used');
 await click('#shB [data-sk]:not([disabled])');await sleep(100);ok(await click('#shB [data-sk]:not([disabled])')&&await ev(()=>ASC.dbg.P.cm.soak)===before.soak-1,'canal water: two taps dunk it');
 await shot('02-forge-after');
 /* salvage */
 const su=await ev(()=>{const P=ASC.dbg.P,it=ASC.loot.makeItem('slime',0,4,40,null,'k_coat');P.inv.push(it);ASC.craft.forge(it.u);return P.dust});await sleep(200);await click('#shB [data-sv]');await sleep(120);await click('#shB [data-sv]');await sleep(250);
 ok(await ev(()=>ASC.dbg.P.dust)>su+30,'breaking a Legendary gives Seam dust, with the old Shine share in it');ok(await ev(()=>!!document.querySelector('#shB .ws-forge [data-wg]')),'after salvage it goes back to the gear list');
 /* the back button and closing */
 await ev(()=>ASC.craft.forge(ASC.dbg.P.inv[0].u));await sleep(150);ok(await click('#shB .wsfg [data-bk]')&&await ev(()=>!!document.querySelector('#shB [data-wg]')),'Back goes to the gear list');
 /* ---- B. materials for the rest ---- */
 await ev(()=>{const m=ASC.mats;[['o_copper',60],['o_tin',30],['o_iron',60],['o_coal',80],['g_timber',40],['g_hide',20],['c_rat',20],['x_thread',30],['x_oil',20],['g_moss',30],['c_lily',20],['g_trout',10],['t_salt',20],['t_rock',6],['c_glass',6],['g_stone',6],['b_silver',6],['b_ember',3],['k_brass',4],['l_bristle',3],['t_crab',4],['c_clay',20],['g_heart',3],['m_garlic',4],['k_thyme',6]].forEach(([id,n])=>m.add(id,n));ASC.dbg.save()});
 /* smelter */
 await ev(()=>ASC.craft.open('forge',{sub:'smelt'}));await sleep(200);await shot('03-smelter-empty');
 ok(await click('#shB [data-wsl="b_copper"]'),'copper bar row');await shot('04-smelt-row');ok(await click('#shB [data-wsn="5"]')&&await ev(()=>ASC.mats.count('b_copper'))===5&&await ev(()=>ASC.mats.count('o_copper'))===45,'smelting 5 copper bars is instant');
 await click('#shB [data-wr="st_upg"]');
 await ev(()=>{const m=ASC.mats;m.add('b_iron',30);m.add('b_bronze',10);ASC.dbg.save()});
 /* ---- C. craft a base ---- */
 await ev(()=>ASC.craft.open('forge',{sub:'craft'}));await sleep(200);await click('#shB [data-wcs="coat"]');await click('#shB [data-wcb="c_bark"]');
 for(const [i,id] of [[0,'g_heart'],[1,'l_bristle'],[2,'b_ember']]){await click(`#shB [data-wcm="${i}"]`);await sleep(100);ok(await click(`#shB [data-wpk="${id}"]`),'pick '+id+' for slot '+(i+1))}
 await shot('05-craft-preview');
 const pre=await ev(()=>({inv:ASC.dbg.P.inv.length,txt:(document.querySelector('#shB .wsprev')||{}).textContent||''}));ok(/Rare coat/.test(pre.txt),'preview says Rare coat: '+pre.txt.slice(0,40));
 ok(await click('#shB [data-wcraft]'),'Craft it');await sleep(250);
 const made=await ev(()=>{const P=ASC.dbg.P,it=P.inv[P.inv.length-1],Lo=ASC.loot;return {cr:it.cr,r:it.r,n:it.af.length,name:Lo.name(it),room:Lo.room(it),g:it.af.some(a=>a[4]),t4:it.af.some(a=>a[3]>=4),im:Lo.imText(it),lines:Lo.affLines(it).length,pw:Lo.power(it),u:it.u}});
 L('MADE '+JSON.stringify(made));ok(made.cr==='c_bark'&&made.r===2&&made.n===3&&made.room&&!made.g&&!made.t4&&made.name==='Ironbark coat'&&/less damage/.test(made.im),'crafted coat: Rare, 3 bonuses, room for a stone, no greater, no T4, base bonus');
 await shot('06-crafted');
 ok(await click(`#shB [data-wwear="${made.u}"]`)&&await ev(u=>ASC.dbg.P.eq.coat===u,made.u),'Wear it');
 await ev(u=>ASC.craft.forge(u),made.u);await sleep(150);ok(await click('#shB [data-up]:not([disabled])')&&await ev(u=>ASC.dbg.P.inv.find(x=>x.u===u).af.length,made.u)===4,'an upgrade stone fills the free room');
 /* ---- D. Bench ---- */
 await ev(()=>ASC.craft.open('forge',{sub:'tools'}));await sleep(150);await click('#shB [data-wr="pick1"]');await shot('07-bench');ok(await click('#shB [data-wm="pick1"]')&&await ev(()=>ASC.dbg.P.ws.pick)===1,'Copper pick made');
 const hb=await ev(()=>{const P=ASC.dbg.P;return ASC.loot.bonus(P).mhp});await ev(()=>ASC.craft.open('forge',{sub:'tools'}));await click('#shB [data-wr="h_bed"]');ok(await click('#shB [data-wm="h_bed"]'),'Proper bed made');
 ok(Math.abs(await ev(()=>ASC.loot.bonus(ASC.dbg.P).mhp)-hb-2)<.01,'bed adds 2% max health to the gear total');await shot('08-home');
 /* ---- E. Kitchen ---- */
 await ev(()=>ASC.craft.open('kitchen',{sub:'cook'}));await click('#shB [data-wr="m_trout"]');await shot('09-kitchen');ok(await click('#shB [data-wm="m_trout"]'),'cook a meal');
 await shot('10-kitchen-ready');const m0=await ev(()=>ASC.loot.bonus(ASC.dbg.P).mhp);ok(await click('#shB [data-weat="m_trout"]'),'eat it');
 ok(Math.abs(await ev(()=>ASC.loot.bonus(ASC.dbg.P).mhp)-m0-3)<.01,'meal adds its buff');
 const tn=await ev(()=>{const P=ASC.dbg.P;P.pot=0;return 0});await ev(()=>ASC.craft.open('kitchen',{sub:'cook'}));await click('#shB [data-wr="k_tonic"]');ok(await click('#shB [data-wm="k_tonic"]')&&await ev(()=>ASC.dbg.P.pot)===1,'herb tonic adds a Clinic tonic');
 const mn=await ev(()=>{const r=[];for(let i=0;i<3;i++){ASC.hk.end(true);r.push(ASC.dbg.P.ws.meal?ASC.dbg.P.ws.meal.n:0)}return r});ok(mn.join()==='2,1,0','meal runs down over 3 fights ('+mn+')');
 /* ---- F. an inlay, set straight from the stone ---- */
 const ring=await ev(()=>{const P=ASC.dbg.P;const r=P.inv.find(x=>x.u===P.eq.ring1)||P.inv.find(x=>x.s==='ring');if(r)delete r.inl;return r&&r.u});
 await ev(u=>ASC.craft.forge(u),ring);await sleep(150);await ev(()=>{const x=document.querySelector('#shB [data-wis]');x&&x.scrollIntoView({block:'center'})});await shot('12-set-inlay');
 const c0=await ev(()=>[ASC.loot.bonus(ASC.dbg.P).crit,ASC.mats.count('c_glass'),ASC.mats.count('o_tin')]);
 ok(await click('#shB [data-wis="c_glass"]')&&await ev(u=>!!ASC.dbg.P.inv.find(x=>x.u===u).inl,ring),'set the inlay');
 const c1=await ev(()=>[ASC.loot.bonus(ASC.dbg.P).crit,ASC.mats.count('c_glass'),ASC.mats.count('o_tin')]);const worn1=await ev(u=>Object.values(ASC.dbg.P.eq).includes(u),ring);ok(!worn1||c1[0]>c0[0]||c1[0]>=40,'inlay crit counts when worn ('+c0[0]+' -> '+c1[0]+')');ok(c1[1]===c0[1]-2&&c1[2]===c0[2]-2,'it used 2 Seam glass and 2 tin');
 ok(await ev(u=>ASC.loot.affLines(ASC.dbg.P.inv.find(x=>x.u===u)).some(l=>/Inlay/.test(l.t)),ring),'the item card shows the inlay');
 /* ---- I. level up, save and reload ---- */
 await ev(()=>{const m=ASC.mats;m.add('c_clay',10);m.add('b_iron',6);ASC.craft.open('forge',{sub:'up'})});await shot('15-levelup');ok(await click('#shB [data-wup="forge"]')&&await ev(()=>ASC.dbg.P.ws.lv.forge)===2,'Forge level 2');
 await ev(()=>ASC.craft.open('kiln'));await shot('16-kiln');await ev(()=>{document.querySelector('#shB [data-wbook]').click()});await sleep(200);await shot('17-recipe-book');
 const keep=await ev(()=>{ASC.dbg.save();const P=ASC.dbg.P;return {pick:P.ws.pick,bed:P.ws.home.bed,forge:P.ws.lv.forge,coat:P.eq.coat,inv:P.inv.length}});
 await p.reload();await p.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.craft,null,{timeout:120000});await sleep(1200);await click('#tCont');await sleep(1200);
 const back=await ev(()=>{const P=ASC.dbg.P;return {pick:P.ws.pick,bed:P.ws.home.bed,forge:P.ws.lv.forge,coat:P.eq.coat,inv:P.inv.length,name:ASC.loot.name(P.inv.find(x=>x.u===P.eq.coat))}});
 ok(back.pick===keep.pick&&back.bed===keep.bed&&back.forge===keep.forge&&back.coat===keep.coat&&back.inv===keep.inv&&back.name==='Ironbark coat','everything is still there after a reload');
 for(const t of ['bench','forge','kitchen','jewel','kiln']){await ev(t=>ASC.craft.open(t),t);await sleep(150);await shot('20-tab-'+t)}
 await ev(()=>ASC.craft.open('forge',{sub:'craft'}));await shot('21-craft-again');
 const e2=[...new Set(errs)];ok(!e2.length,'no page errors'+(e2.length?': '+e2.slice(0,4).join(' | '):''));
 L(bad?'RESULT '+bad+' failed':'RESULT all good');fs.writeFileSync(OUT+'/log.txt',log.join('\n'));await b.close();process.exit(bad?1:0)})().catch(e=>{L('FATAL '+e.message.slice(0,400));fs.writeFileSync(OUT+'/log.txt',log.join('\n'));process.exit(2)});
