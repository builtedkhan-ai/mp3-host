// VFX look-check: plays a knack or skill in a real fight, frame by frame, and saves phone-size pictures.
//   node tools/build.js
//   CHROME=/tmp/chromium node tools/vfx-look/shots.js <out dir> [por|lan] [what ...]
// what: kit:blade kit:aegis kit:comet sk:skip sk:volley sk:needle sk:halo sk:starfall sk:thousand mote hit
// Each "what" gives a strip of frames (every FR frames at 60 fps) cropped around Ren, plus one full screen.
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');
const OUT=path.resolve(process.argv[2]||'/tmp/vfx');const ORI=process.argv[3]||'por';
const WHAT=process.argv.slice(4).length?process.argv.slice(4):['kit:blade','kit:aegis','kit:comet','mote','sk:skip','sk:volley','sk:needle','sk:halo','sk:starfall'];
const CH=+(process.env.CHN||30),FR=+(process.env.FR||4),NF=+(process.env.NF||14);
let h=fs.readFileSync(process.env.SRC||path.join(ROOT,'en/index.html'),'utf8'); // SRC=another build, e.g. an older one for before/after
// SEED=n: same random numbers every run (same gear, same crits), so before/after pictures line up
if(process.env.SEED)h=h.replace(/<head[^>]*>/,m=>m+'<script>(function(){var a='+(+process.env.SEED)+';Math.random=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()</script>');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={ub:updateBattle,keys,SET,BRK,setAtk:v=>{atkHeld=v},usePotion,useNaswar,EAF,tierMul,startBattle,maxHp,atk,GB,kitPow,spawnAtEdge,step:(dt)=>{T+=dt;g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle="#0e0f12";g.fillRect(0,0,W,H);if(mode==="battle"&&B){updateBattle(dt);if(B)drawBattle()}},');
rep('function loop(now){','function loop(now){if(window.__noLoop){last=now;requestAnimationFrame(loop);return}');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'vfx-'));fs.writeFileSync(path.join(TMP,'game.html'),h);
for(const d of ['cast','music','app'])try{fs.symlinkSync(path.join(ROOT,'en',d),path.join(TMP,d))}catch(e){}
const BOT=fs.readFileSync(path.join(ROOT,'tools/balance-sim/bot.js'),'utf8');
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const o={args:['--disable-gpu','--no-sandbox','--use-gl=swiftshader']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const vp=ORI==='lan'?{width:844,height:390}:{width:390,height:844};
  const pg=await b.newPage({viewport:vp,deviceScaleFactor:+(process.env.DPR||2)});pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(TMP,'game.html')+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot&&ASC.spells,null,{timeout:120000});
  await pg.evaluate(BOT);await pg.addStyleTag({content:'#dlm{display:none!important}'});await pg.waitForTimeout(500);
  for(const w of WHAT){const [kind,id]=w.split(':');
    await pg.evaluate(([ch,kind,id,REAL])=>{const D=ASC.dbg;window.__noLoop=1;const pr=SIM._mk(ch,'avg');pr.P.kit=kind==='kit'?id:'blade';pr.P.tier=8;for(const s of ASC.spells.list)pr.P.sk[s.id]=Math.max(pr.P.sk[s.id]||1,8);D.gearDirty();
      const q=JSON.parse(JSON.stringify(SIM._battles(ch)[0]));delete q.boss;D.startBattle(q,()=>{},{story:0});const B=D.B;B.p.max=B.p.hp=1e9;
      for(let i=0;i<330;i++)D.step(1/60);
      // a crowd: put the first wave's enemies (or spawn some) in a ring in front of Ren
      const p=B.p;p.x=(ASC.eng.AW||1200)/2;p.y=(ASC.eng.AH||1200)/2;
      const ty=(B.en[0]&&B.en[0].type)||Object.keys(ASC.eng.EN)[0];for(let i=B.en.length;i<9;i++)try{D.spawn(ty,1,p.x+200,p.y,0)}catch(e){}
      B.en.slice(0,9).forEach((e,i)=>{const a=-0.9+i*.23,r=120+(i%3)*45;e.x=p.x+Math.cos(a)*r;e.y=p.y+Math.sin(a)*r*.8;if(!REAL)e.hp=e.max=1e9;e.spd=0;e.stun=99;e.dmg=0;e.spawnT=0});B.eb.length=0;
      for(let i=0;i<20;i++)D.step(1/60);return B.en.length+'/'+B.live.length+' live, ended '+B.ended+' p '+Math.round(p.x)+','+Math.round(p.y)+' e0 '+(B.live[0]&&Math.round(B.live[0].x)+','+Math.round(B.live[0].y))},[CH,kind,id,!!process.env.REAL]).then(r=>console.log(w,r));
    const fire=async()=>pg.evaluate(([kind,id])=>{const D=ASC.dbg;if(kind==='kit'){D.B.kc=null;D.useKit()}else if(kind==='sk')D.useSkill(id);else if(kind==='mote')D.setAtk(true)},[kind,id]);
    await fire();
    for(let f=0;f<NF;f++){await pg.evaluate(n=>{for(let i=0;i<n;i++)ASC.dbg.step(1/60)},f?FR:1);
      const c=await pg.evaluate(()=>{const D=ASC.dbg,B=D.B,p=B.p,k=D.camK(),W=innerWidth,H=innerHeight;return {x:W/2+(p.x-B.cam.x)*k,y:H/2+(p.y-40-B.cam.y)*k,W,H}});
      const nm=`${ORI}-${w.replace(':','-')}-${String(f).padStart(2,'0')}`;const CW=+(process.env.CW||300),CHh=+(process.env.CHH||300);
      const cx=Math.max(0,Math.min(c.W-CW,c.x-CW/2)),cy=Math.max(0,Math.min(c.H-CHh,c.y-CHh/2));
      await pg.screenshot({path:path.join(OUT,nm+'.png'),clip:{x:cx,y:cy,width:CW,height:CHh}});
      if(f===Math.floor(NF/2))await pg.screenshot({path:path.join(OUT,nm+'-full.png')});}
    await pg.evaluate(()=>ASC.dbg.setAtk(false));}
  await b.close();fs.rmSync(TMP,{recursive:true,force:true});console.log('done',OUT)})();
