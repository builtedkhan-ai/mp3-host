// Draws every battle prop type (old drawn ones, or the new sprites) side by side at the same scale, with a Ren-sized
// marker, so props can be checked for size and look.  CHROME=/tmp/chromium NODE_PATH=$(npm root -g) node tools/battle-art/decor_gallery.js <out.png> [SRC]
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const OUT=process.argv[2]||'/tmp/decor.png';const SRC=process.argv[3]||path.join(ROOT,'en/index.html');
(async()=>{const o={args:['--disable-gpu','--no-sandbox']};if(process.env.CHROME)o.executablePath=process.env.CHROME;
  const b=await chromium.launch(o);const pg=await b.newPage({viewport:{width:1400,height:900}});if(process.env.TYPES)await pg.addInitScript('window.__types='+fs.readFileSync(process.env.TYPES,'utf8'));
  await pg.goto('file://'+SRC+'?cx=off');await pg.waitForFunction(()=>window.ASC&&ASC.art&&ASC.art.decor,null,{timeout:120000});await pg.waitForTimeout(1500);
  const url=await pg.evaluate(()=>{const types=[...new Set(Object.values(ASC.eng&&ASC.eng.AREA_DECOR||{}).flat())];
    const L=window.__types||types;const cols=12,cw=110,ch=150;const c=document.createElement('canvas');c.width=cols*cw;c.height=Math.ceil(L.length/cols)*ch;
    const g=c.getContext('2d');g.fillStyle='#3a3a40';g.fillRect(0,0,c.width,c.height);
    L.forEach((t,i)=>{const x=(i%cols)*cw+cw/2,y=Math.floor(i/cols)*ch+ch-22;g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+40,y-75,4,75);
      try{ASC.art.decor(g,t,x,y,1.1,0)}catch(e){}g.fillStyle='#ffe';g.font='11px sans-serif';g.fillText(t,x-cw/2+3,y+16)});return c.toDataURL()});
  fs.writeFileSync(OUT,Buffer.from(url.split(',')[1],'base64'));await b.close();console.log(OUT)})();
