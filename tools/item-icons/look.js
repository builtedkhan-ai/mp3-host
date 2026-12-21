// Item-icon look-check: every item icon as a phone-size tile (grid pages), plus the real Satchel with gear in it.
//   node tools/build.js
//   CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/item-icons/look.js <out dir> [por|lan]
// Env: SRC (another build, for before/after), DPR (default 3).
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.resolve(__dirname,'../..');const OUT=path.resolve(process.argv[2]||'/tmp/icons');const ORI=process.argv[3]||'por';
let h=fs.readFileSync(process.env.SRC||path.join(ROOT,'en/index.html'),'utf8');
const rep=(a,b)=>{if(!h.includes(a))throw 'missing '+a;h=h.replace(a,b)};
rep('ASC.dbg={','ASC.dbg={getP:()=>P,openBag,usePotion,useNaswar,EAF,tierMul,maxHp,atk,kitPow,spawnAtEdge,');
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'icons-'));fs.writeFileSync(path.join(TMP,'game.html'),h);
for(const d of ['cast','music','app'])try{fs.symlinkSync(path.join(ROOT,'en',d),path.join(TMP,d))}catch(e){}
const BOT=fs.readFileSync(path.join(ROOT,'tools/balance-sim/bot.js'),'utf8');
(async()=>{fs.mkdirSync(OUT,{recursive:true});
  const o={args:['--disable-gpu','--no-sandbox','--use-gl=swiftshader']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const vp=ORI==='lan'?{width:844,height:390}:{width:390,height:844};
  const pg=await b.newPage({viewport:vp,deviceScaleFactor:+(process.env.DPR||3)});pg.on('pageerror',e=>console.log('ERR',e.message));
  await pg.goto('file://'+path.join(TMP,'game.html')+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.dbg&&ASC.loot&&ASC.gi,null,{timeout:120000});
  await pg.evaluate(BOT);await pg.addStyleTag({content:'#dlm{display:none!important}'});await pg.waitForTimeout(1500);
  // every item, built from the loot tables
  const items=await pg.evaluate(()=>{const L=ASC.loot,out=[],SL=['focus','gloves','coat','hood','boots','ring','amulet'];
    const mk=(o,r,n)=>out.push({it:Object.assign({lv:40,r:r},o),n});
    for(const s of SL){for(let i=0;i<10;i++)mk({s,b:i,k:'slime',p:0},[0,1,2,3,4,5][i%6],L.BASE[s][i]);for(let i=0;i<6;i++)mk({s,lb:i},3,L.LBASE[s][i][0])}
    L.UNIQ.forEach((u,i)=>mk({s:u[1],q:i},4,u[0]));for(const k in L.KU)mk({s:L.KU[k].s,ku:k},4,L.KU[k].n);
    for(const k in L.RELIC)mk({s:L.RELIC[k].s,rl:k},5,L.RELIC[k].n);for(const k in L.SETS)L.SETS[k].p.forEach((p,i)=>mk({s:p.s,st:k,sp:i},4,p.n));
    for(const k in L.UM)mk({s:L.UM[k].s,um:k},6,L.UM[k].n);return out});
  console.log(items.length,'items');
  const per=ORI==='lan'?60:42;
  for(let p=0;p*per<items.length;p++){
    await pg.evaluate(([its,ORI])=>{const L=ASC.loot,esc=s=>String(s).replace(/[<&]/g,'');let d=document.getElementById('__ig');if(!d){d=document.createElement('div');d.id='__ig';document.body.appendChild(d)}
      d.style.cssText='position:fixed;inset:0;z-index:99999;background:#14110d;padding:8px;display:grid;grid-template-columns:repeat('+(ORI==='lan'?10:6)+',1fr);gap:6px 4px;align-content:start;overflow:hidden';
      d.innerHTML=its.map(x=>'<div style="display:flex;flex-direction:column;align-items:center;gap:2px;font:10px/1.1 system-ui;color:'+L.col(x.it)+';text-align:center">'+ASC.gi.tile(x.it,46)+'<span style="max-width:62px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">'+esc(x.n)+'</span></div>').join('')},[items.slice(p*per,p*per+per),ORI]);
    await pg.waitForTimeout(400);await pg.screenshot({path:path.join(OUT,`${ORI}-grid-${p+1}.png`)});
  }
  await pg.evaluate(()=>{const d=document.getElementById('__ig');if(d)d.remove()});
  // the Satchel with gear worn and in the bag
  await pg.evaluate(()=>{SIM._mk(40,'avg');const D=ASC.dbg,P=D.getP(),L=ASC.loot;if(!P)return;P.inv=[];P.eq={};let u=1;const add=(o,r)=>{const it=Object.assign({u:u++,lv:44,r,af:[],t:0},o);P.inv.push(it);return it};
    const w=[add({s:'focus',ku:'gavel'},4),add({s:'gloves',lb:5},3),add({s:'coat',rl:'brk'},5),add({s:'hood',b:8,k:'slime',p:0},4),add({s:'boots',st:'diver',sp:2},4),add({s:'ring',q:11},4),add({s:'ring',b:3,k:'slime',p:0},2),add({s:'amulet',um:'beyond'},6)];
    ['focus','gloves','coat','hood','boots','ring1','ring2','amulet'].forEach((s,i)=>P.eq[s]=w[i].u);
    [['ring',0,1],['amulet',2,2],['hood',4,3],['coat',2,0],['boots',3,2],['focus',8,4],['gloves',7,3],['hood',6,1]].forEach(a=>add({s:a[0],b:a[1],k:'slime',p:0},a[2]));
    try{L.migrate(P)}catch(e){}D.openBag()});
  await pg.waitForTimeout(1200);await pg.screenshot({path:path.join(OUT,`${ORI}-satchel-1.png`)});
  await pg.evaluate(()=>{const s=document.getElementById('shB');if(s)s.scrollTop=520});await pg.waitForTimeout(500);await pg.screenshot({path:path.join(OUT,`${ORI}-satchel-2.png`)});
  await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
