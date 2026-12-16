// Balance bot runner. Build the game first (node tools/build.js), then:
//   CH=2 node tools/balance-sim/sim.js bossall 79 99 avg 4     (CH: challenge 0 Normal, 1 Hard, 2 Brutal; chapters are 0-based)
//   CH=2 node tools/balance-sim/sim.js story 80,85 avg 3
// Needs Playwright. Set CHROME=/path/to/chrome to use a browser other than Playwright's own.
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');const SRC=path.join(ROOT,'en/index.html');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'sim-'));
let h=fs.readFileSync(SRC,'utf8');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,setAtk:v=>{atkHeld=v},usePotion,useNaswar,EAF,tierMul,startBattle,maxHp,atk,GB,kitPow,spawnAtEdge,');
rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
h=h.replace('<head>','<head><script>(function(){var st=window.setTimeout;window.setTimeout=function(f,d){var a=[].slice.call(arguments,2);return st(function(){f.apply(null,a)},window.__fast?(d||0)*0.02:d)}})();</script>');
fs.writeFileSync(path.join(TMP,'game.html'),h);
const BOT=fs.readFileSync(path.join(__dirname,'bot.js'),'utf8');
(async()=>{const o={args:['--disable-gpu','--no-sandbox']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const pg=await b.newPage({viewport:{width:420,height:860}});
  pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(TMP,'game.html'));await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot,null,{timeout:120000});
  await pg.evaluate(BOT);if(process.env.BRK)await pg.evaluate(o=>Object.assign(ASC.dbg.BRK,o),JSON.parse(process.env.BRK));if(process.env.AG!=null)await pg.evaluate(a=>{window.__AG=a},+process.env.AG);await pg.evaluate(c=>{ASC.dbg.SET.ch=c},+(process.env.CH==null?2:process.env.CH));
  const mode=process.argv[2],arg=process.argv.slice(3);
  const res=await pg.evaluate(([m,a])=>window.SIM[m](...a),[mode,arg]);
  console.log(typeof res==='string'?res:JSON.stringify(res,null,1));await b.close();fs.rmSync(TMP,{recursive:true,force:true})})();
