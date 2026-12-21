// Effect gallery: puts each gear-power / battle effect on screen by itself (state set by hand, enemies frozen) and saves
// one phone-size picture per effect, so the same picture can be taken from an older build for before/after.
//   node tools/build.js
//   CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/vfx-look/gallery.js <out dir> [por|lan] [name ...]
// SRC=<older en/index.html> shoots an older build. STEP=seconds played after setting the state (default .12).
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');const OUT=path.resolve(process.argv[2]||'/tmp/gal');const ORI=process.argv[3]||'por';const ONLY=process.argv.slice(4);
let h=fs.readFileSync(process.env.SRC||path.join(ROOT,'en/index.html'),'utf8');
h=h.replace(/<head[^>]*>/,m=>m+'<script>(function(){var a=7;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,setAtk:v=>{atkHeld=v},usePotion,useNaswar,EAF,tierMul,startBattle,maxHp,atk,GB,kitPow,spawnAtEdge,gbReset:()=>{GBc=null},T:()=>T,step:(dt)=>{T+=dt;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle="#0e0f12";g.fillRect(0,0,W,H);if(mode==="battle"&&B){updateBattle(dt);if(B)drawBattle()}},draw:()=>{g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle="#0e0f12";g.fillRect(0,0,W,H);drawBattle()},');
rep('GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);','GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);if(window.__GBX)for(const k of ["rl","as","ku","um","set"])GBc[k]=Object.assign({},__GBX[k]);');
rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'gal-'));fs.writeFileSync(path.join(TMP,'game.html'),h);
for(const d of ['cast','music','app'])try{fs.symlinkSync(path.join(ROOT,'en',d),path.join(TMP,d))}catch(e){}
const BOT=fs.readFileSync(path.join(ROOT,'tools/balance-sim/bot.js'),'utf8');
// name: [gear powers, code run in the page with B, p (Ren), R (relic state), X (aspect state), U, XU, S, E (enemies)]
const G=[
 ['wake','rl:wake','R.wake=[{x:p.x-70,y:p.y+30,t:.3,a:1},{x:p.x+50,y:p.y+50,t:1,a:2},{x:p.x-10,y:p.y+90,t:1.5,a:3}]'],
 ['whirlpool','rl:wake','R.pools=[{x:p.x+90,y:p.y+10,t:1,l:3,r:80}]'],
 ['fog-cloud','rl:fog','R.clouds=[{x:p.x+70,y:p.y,t:1,l:3,r:100}]'],
 ['slam','rl:brk','R.waves=[{x:p.x,y:p.y,t:.14,l:.55,r:240,col:"#ffb35a",k:"slam"}]'],
 ['splash','rl:wake','R.waves=[{x:p.x,y:p.y,t:.18,l:.5,r:200,col:"#5fc8ff",k:"wave"}]'],
 ['bell','rl:bell','R.bells=[{x:p.x,y:p.y,t:.32,l:1}]'],
 ['furnace','rl:furn','R.ovT=2'],
 ['heat-meter','rl:furn','R.ovT=0;R.heat=65'],
 ['frozen','rl:frost','for(const e of E.slice(0,4))e.frz=B.t+3'],
 ['chains','rl:anch','R.ch=E.slice(0,3)'],
 ['tether','rl:teth','R.tg=E[0];R.tr=2.5;ASC.dbg.setAtk(true)'],
 ['lanterns','rl:choir',''],
 ['sky-strike','rl:thunder','R.strikes=[{x:p.x+70,y:p.y+10,t:.08,d:0,done:1}]'],
 ['seam-tear','rl:split','R.tears=[{x:p.x+60,y:p.y+10,t:.25}]'],
 ['time-ghost','rl:clock','R.ghost={pts:Array.from({length:30},(_,i)=>({x:p.x-150+i*5,y:p.y+40-Math.sin(i/5)*30})),t:.6}'],
 ['fog-form','rl:fog','R.fogT=1'],
 ['rot','as:venom','X.rot=[{x:p.x+70,y:p.y+10,t:1,l:3,r:90}]'],
 ['hole','as:grav','X.holes=[{x:p.x+80,y:p.y+10,t:.6,l:2}]'],
 ['stillness','as:still','X.stillT=3'],
 ['burn-poison','as:ember,venom','for(const e of E.slice(0,4)){e.brn=3;e.psn=7}'],
 ['storm-charge','as:storm','X.sc=2'],
 ['zap','as:storm','X.zap={t:.25,pts:E.slice(0,3).map(e=>({x:e.x,y:e.y-e.r}))}'],
 ['blood-aura','as:blood','X.bloodT=2'],
 ['lamp-hound','as:hound','X.hound={x:p.x+80,y:p.y+20,face:1,run:5,bite:0,t:0}'],
 ['toll-gate','ku:gate','S.gates=[{x:p.x,y:p.y,t:1,l:4,hit:new Set()}]'],
 ['ward','ku:coat','S.sh=p.max*.5'],
 ['um-pillar','um:sky','U.pil=[{x:p.x+70,y:p.y+10,t:.2,l:1}]'],
 ['um-wave','um:sky','U.pil=[{x:p.x,y:p.y,t:.3,l:1,w:1}]'],
 ['lure-orbit-ward','ku:lure as:orbit','XU.hb=p.max*.5;XU.pools=[{x:p.x+80,y:p.y+40,r:60,t:0,l:3}]'],
 ['falling-star','ku:gate','XU.fx=[{x:p.x+70,y:p.y+10,t:.55,l:1}]'],
 ['pink-beam','ku:gate','XU.beam={x:p.x+70,y:p.y+10,t:.5}'],
 ['loot-beam','','B.lootFx.push({x:p.x+70,y:p.y+20,t:"Mythical ring",col:"#ff8a3a",r:5,beam:1,l:2,m:2,t0:B.t-1});B.lootFx.push({x:p.x-60,y:p.y+40,t:"Unmeasured",col:"#ffffff",r:6,beam:1,l:2,m:2,t0:B.t-1})'],
 ['enemy-shield','','for(const e of E.slice(0,3))e.shOn=2'],
 ['telegraphs','','B.tele.push({k:"circle",x:p.x+80,y:p.y+20,r:80,t:.5,max:1,col:"#ff5a3a"});B.tele.push({k:"line",x:p.x-40,y:p.y+60,a:-.3,len:260,w:30,t:.5,max:1,beam:1,col:"#ff5a3a"})'],
 ['hazards','','B.haz=B.haz||[];B.haz.push({k:"fire",x:p.x+80,y:p.y+30,r:70,l:2,m:3,col:"#ff6a1a"},{k:"pois",x:p.x-80,y:p.y+40,r:70,l:2,m:3,col:"#8fd04a"})'],
 ['enemy-shots','','for(let i=0;i<5;i++)B.eb.push({x:p.x+60+i*20,y:p.y-20+i*12,vx:-120,vy:10,r:6,col:"#ff8a3a",l:3});B.eb.push({x:p.x+40,y:p.y+40,vx:-300,vy:0,r:4,col:"#d8c8a8",arrow:1,l:3})'],
 ['health-orbs','','B.orbs=B.orbs||[];B.orbs.push({x:p.x+60,y:p.y+30,t:0,l:3},{x:p.x-50,y:p.y+40,t:1,l:3})'],
 ['kit-aegis','KIT:aegis',''],
 ['kit-comet','KIT:comet',''],
];
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const o={args:['--disable-gpu','--no-sandbox','--use-gl=swiftshader']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const vp=ORI==='lan'?{width:844,height:390}:{width:390,height:844};
  const pg=await b.newPage({viewport:vp,deviceScaleFactor:2});pg.on('pageerror',e=>console.log('ERR',e.message));if(process.env.CONSOLE)pg.on('console',m=>console.log('CON',m.text().slice(0,300)));
  await pg.goto('file://'+path.join(TMP,'game.html')+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot&&ASC.spells,null,{timeout:120000});
  await pg.evaluate(BOT);await pg.addStyleTag({content:'#dlm,#banner,.toast,#toast{display:none!important}'});await pg.waitForTimeout(3000);await pg.evaluate(()=>ASC.wfx&&ASC.wfx.preload());await pg.waitForTimeout(1500);
  for(const [nm,gear,code] of G){if(ONLY.length&&!ONLY.includes(nm))continue;
    const X={rl:{},as:{},ku:{},um:{},set:{}};let kit='blade';for(const part of gear.split(/\s+/).filter(Boolean)){const [k,v]=part.split(':');if(k==='KIT'){kit=v;continue}for(const id of v.split(','))X[k][id]=1}
    const r=await pg.evaluate(([X,kit,code,STEP])=>{const D=ASC.dbg;window.__noLoop=1;window.__GBX=X;D.setAtk(false);const pr=SIM._mk(40,'avg');pr.P.kit=kit;pr.P.tier=8;D.gearDirty();D.gbReset();
      const q=JSON.parse(JSON.stringify(SIM._battles(40)[0]));delete q.boss;D.startBattle(q,()=>{},{story:0});const B=D.B;B.p.max=B.p.hp=1e9;
      for(let i=0;i<90;i++)D.step(1/60);const p=B.p;p.x=(ASC.eng.AW||1200)/2;p.y=(ASC.eng.AH||1200)/2;p.vx=p.vy=0;
      const ty=(B.en[0]&&B.en[0].type)||Object.keys(ASC.eng.EN)[0];for(let i=B.en.length;i<6;i++)try{D.spawn(ty,1,p.x+200,p.y,0)}catch(e){}
      const E=B.en.slice(0,6);E.forEach((e,i)=>{const a=-.9+i*.36;e.x=p.x+Math.cos(a)*(150+(i%2)*40);e.y=p.y+Math.sin(a)*120;e.hp=e.max=1e9;e.spd=0;e.stun=99;e.dmg=0;e.spawnT=0});B.eb.length=0;B.fx.length=0;
      for(let i=0;i<10;i++)D.step(1/60);
      const R=B.rl,XA=R&&(R.ax||(R.ax={holes:[],rot:[],hc:0,stillT:0,lx:p.x,ly:p.y,sc:0,bloodT:0,hound:null,pk:0})),U=B.um,XU=B.xu,S=B.gu;
      if(kit!=='blade'){B.kc=null;D.useKit()}
      try{(new Function('B','p','R','X','U','XU','S','E',code))(B,p,R,XA,U,XU,S,E)}catch(e){return 'code error '+e.message}
      const n=Math.round(STEP*60);for(let i=0;i<n;i++){D.step(1/60);for(const e of E){e.x=e.x;e.vx=e.vy=0}}
      return 'ok'},[X,kit,code,+(process.env.STEP||(kit!=='blade'?.5:.12))]);
    const c=await pg.evaluate(()=>{const D=ASC.dbg,B=D.B,p=B.p,k=D.camK(),W=innerWidth,H=innerHeight;return {x:W/2+(p.x-B.cam.x)*k,y:H/2+(p.y-40-B.cam.y)*k,W,H}});
    const CW=Math.min(c.W,390),CHh=Math.min(c.H,440);const cx=Math.max(0,Math.min(c.W-CW,c.x-CW/2)),cy=Math.max(0,Math.min(c.H-CHh,c.y-CHh/2));
    await pg.screenshot({path:path.join(OUT,`${ORI}-${nm}.png`),clip:{x:cx,y:cy,width:CW,height:CHh}});console.log(nm,r)}
  await b.close();fs.rmSync(TMP,{recursive:true,force:true});console.log('done',OUT)})();
