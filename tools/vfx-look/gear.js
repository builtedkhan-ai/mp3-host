// Gear-power look-check: turns on chosen gear powers (relics, aspects, uniques, Unmeasured), fights a crowd for a few
// seconds and saves phone-size pictures, so gear-power effects can be checked before and after a change.
//   node tools/build.js
//   CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/vfx-look/gear.js <out dir> [por|lan] "rl:wake,teth as:ember ku:gate um:sky" ...
// Each quoted group is one fight. Env: SEC (seconds per fight, default 6), EVERY (seconds between pictures, .5),
// SRC (another build, for before/after), SEED (same random numbers), KIT (blade|aegis|comet), CHN (chapter index).
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');
const OUT=path.resolve(process.argv[2]||'/tmp/gear');const ORI=process.argv[3]||'por';
const NOSK=!!process.env.NOSK;const GROUPS=process.argv.slice(4);const SEC=+(process.env.SEC||6),EVERY=+(process.env.EVERY||.5),CH=+(process.env.CHN||40);
let h=fs.readFileSync(process.env.SRC||path.join(ROOT,'en/index.html'),'utf8');
if(process.env.SEED)h=h.replace(/<head[^>]*>/,m=>m+'<script>(function(){var a='+(+process.env.SEED)+';Math.random=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,setAtk:v=>{atkHeld=v},usePotion,useNaswar,EAF,tierMul,startBattle,maxHp,atk,GB,kitPow,spawnAtEdge,gbReset:()=>{GBc=null},step:(dt)=>{T+=dt;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle="#0e0f12";g.fillRect(0,0,W,H);if(mode==="battle"&&B){updateBattle(dt);if(B)drawBattle()}},');
rep('GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);','GBc=(ASC.loot&&P)?ASC.loot.bonus(P):Object.assign({},NOG);if(window.__GBX)for(const k of ["rl","as","ku","um","set"])GBc[k]=Object.assign({},__GBX[k]);');
rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'gear-'));fs.writeFileSync(path.join(TMP,'game.html'),h);
for(const d of ['cast','music','app'])try{fs.symlinkSync(path.join(ROOT,'en',d),path.join(TMP,d))}catch(e){}
const BOT=fs.readFileSync(path.join(ROOT,'tools/balance-sim/bot.js'),'utf8');
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const o={args:['--disable-gpu','--no-sandbox','--use-gl=swiftshader']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const vp=ORI==='lan'?{width:844,height:390}:{width:390,height:844};
  const pg=await b.newPage({viewport:vp,deviceScaleFactor:+(process.env.DPR||2)});pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(TMP,'game.html')+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot&&ASC.spells,null,{timeout:120000});
  await pg.evaluate(BOT);await pg.addStyleTag({content:'#dlm{display:none!important}'});await pg.waitForTimeout(500);
  let gi=0;for(const grp of GROUPS){gi++;const X={rl:{},as:{},ku:{},um:{},set:{},noatk:!!process.env.NOATK};for(const part of grp.trim().split(/\s+/)){const [k,v]=part.split(':');for(const id of v.split(','))X[k][id]=k==='set'?4:1}
    const r=await pg.evaluate(([ch,X,KIT])=>{const D=ASC.dbg;window.__noLoop=1;window.__GBX=X;const pr=SIM._mk(ch,'avg');pr.P.kit=KIT||'blade';pr.P.tier=8;for(const s of ASC.spells.list)pr.P.sk[s.id]=Math.max(pr.P.sk[s.id]||1,8);D.gearDirty();D.gbReset();
      const q=JSON.parse(JSON.stringify(SIM._battles(ch)[0]));delete q.boss;D.startBattle(q,()=>{},{story:0});const B=D.B;B.p.max=B.p.hp=1e9;
      for(let i=0;i<200;i++)D.step(1/60);const p=B.p;p.x=(ASC.eng.AW||1200)/2;p.y=(ASC.eng.AH||1200)/2;
      const ty=(B.en[0]&&B.en[0].type)||Object.keys(ASC.eng.EN)[0];for(let i=B.en.length;i<10;i++)try{D.spawn(ty,1,p.x+200,p.y,0)}catch(e){}
      B.en.slice(0,10).forEach((e,i)=>{const a=-1.2+i*.27,rr=110+(i%3)*50;e.x=p.x+Math.cos(a)*rr;e.y=p.y+Math.sin(a)*rr*.8;e.hp=e.max=e.max*6;e.spd*=.3;e.dmg=0;e.spawnT=0});
      D.setAtk(!X.noatk);return Object.keys(D.GB().rl).join(',')+'|'+Object.keys(D.GB().as).join(',')},[CH,X,process.env.KIT]);
    console.log('group',gi,grp,'->',r);
    const steps=Math.round(EVERY*60);let t=0,f=0;
    while(t<SEC){await pg.evaluate(([n,f,NOSK,NOKIT])=>{const D=ASC.dbg;for(let i=0;i<n;i++){D.step(1/60);D.B.p.hp=D.B.p.max}
        if(f%4===1&&!NOKIT)try{D.useKit&&(D.B.kc=null,D.useKit())}catch(e){}if(f%3===2&&!NOSK)try{const L=ASC.spells.list.filter(s=>s.id!=='thousand');D.useSkill&&D.useSkill(L[f%L.length].id)}catch(e){}
        if(f%5===4){const B=D.B,p=B.p;for(const e of B.live.slice(0,2))try{e.hp=1}catch(e){}}},[steps,f,NOSK,!!process.env.NOKIT]);
      t+=EVERY;f++;const nm=`${ORI}-g${gi}-${String(f).padStart(2,'0')}.png`;
      const c=await pg.evaluate(()=>{const D=ASC.dbg,B=D.B,p=B.p,k=D.camK(),W=innerWidth,H=innerHeight;return {x:W/2+(p.x-B.cam.x)*k,y:H/2+(p.y-40-B.cam.y)*k,W,H}});
      const CW=Math.min(c.W,+(process.env.CW||390)),CHh=Math.min(c.H,+(process.env.CHH||520));const cx=Math.max(0,Math.min(c.W-CW,c.x-CW/2)),cy=Math.max(0,Math.min(c.H-CHh,c.y-CHh/2));
      await pg.screenshot({path:path.join(OUT,nm),clip:{x:cx,y:cy,width:CW,height:CHh}})}
    await pg.evaluate(()=>{ASC.dbg.setAtk(false);window.__GBX=null})}
  await b.close();fs.rmSync(TMP,{recursive:true,force:true});console.log('done',OUT)})();
