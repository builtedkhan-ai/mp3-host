// Battle-arena look-check: starts a fight in each named area, lets it settle, and saves one phone-size picture of the
// floor, props and lights around Ren, so floors and props can be compared before and after.
//   node tools/build.js
//   CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/battle-art/look.js <out dir> [por|lan] [area ...]
// No areas = every area in AREA_DECOR. An area may be area@style@rule to start a Part Two mission fight (camp, deck, cold,
// machine, vault@books, chase, rally ...). SRC=<older en/index.html> shoots an older build. OFF=x,y shifts the view.
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');const OUT=path.resolve(process.argv[2]||'/tmp/arena');const ORI=process.argv[3]||'por';let AREAS=process.argv.slice(4);
let h=fs.readFileSync(process.env.SRC||path.join(ROOT,'en/index.html'),'utf8');
h=h.replace(/<head[^>]*>/,m=>m+'<script>(function(){var a=11;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,EAF,tierMul,startBattle,maxHp,atk,kitPow,spawnAtEdge,usePotion,useNaswar,AD:()=>AREA_DECOR,step:(dt)=>{T+=dt;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle="#0e0f12";g.fillRect(0,0,W,H);if(mode==="battle"&&B){updateBattle(dt);if(B)drawBattle()}},');
rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'arena-'));fs.writeFileSync(path.join(TMP,'game.html'),h);
for(const d of ['cast','music','app'])try{fs.symlinkSync(path.join(ROOT,'en',d),path.join(TMP,d))}catch(e){}
const BOT=fs.readFileSync(path.join(ROOT,'tools/balance-sim/bot.js'),'utf8');
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const o={args:['--disable-gpu','--no-sandbox','--use-gl=swiftshader']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const vp=process.env.VW?{width:+process.env.VW,height:+process.env.VH}:ORI==='lan'?{width:844,height:390}:{width:390,height:844};
  const pg=await b.newPage({viewport:vp,deviceScaleFactor:+(process.env.DPR||2)});pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(TMP,'game.html')+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot&&ASC.spells,null,{timeout:120000});
  await pg.evaluate(BOT);await pg.addStyleTag({content:'#dlm{display:none!important}'});await pg.waitForTimeout(800);
  if(!AREAS.length)AREAS=await pg.evaluate(()=>Object.keys(ASC.dbg.AD()));
  const off=(process.env.OFF||'0,0').split(',').map(Number);
  for(const a of AREAS){
    await pg.evaluate((a)=>{const D=ASC.dbg;window.__noLoop=1;SIM._mk(40,'avg');
      const q=JSON.parse(JSON.stringify(SIM._battles(40)[0]));delete q.boss;const pa=a.split('@');q.area=pa[0];if(pa[1]){q.style=pa[1];if(pa[2])q.rule=pa[2];if(pa[1]==='rally')q.rally=['pia']}D.startBattle(q,()=>{},{story:0});D.B.p.max=D.B.p.hp=1e9;
      window.__park=()=>{for(const e of D.B.en){e.x=30;e.y=30;e.spd=0;e.dmg=0;e.hp=e.max=1e9}};__park();D.step(1/60)},a);
    await pg.waitForTimeout(400);// let the floor picture load
    const r=await pg.evaluate((off)=>{const D=ASC.dbg,B=D.B;
      for(let i=0;i<300;i++){D.step(1/60);__park()}const p=B.p;p.x=(ASC.eng.AW||1200)/2+off[0];p.y=(ASC.eng.AH||1200)/2+off[1];for(let i=0;i<30;i++){D.step(1/60);__park()}
      return (B.decor||[]).length},off);
    await pg.waitForTimeout(+(process.env.HOLD||3800));// the area title fades in real time
    await pg.screenshot({path:path.join(OUT,`${ORI}-${a.replace(/@/g,'_')}.png`)});console.log(a,r)}
  await b.close();fs.rmSync(TMP,{recursive:true,force:true});console.log('done',OUT)})();
