/* Render downloaded SVGs to transparent PNGs with headless Chromium.
   usage: node render_svg.js jobs.json   (jobs: [{src, out, h, strip:true}])
   strip: drop game-icons.net's black square background so only the white shape is left.
   (layers to hide are switched off beforehand by build_panels.py) */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const jobs=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const b=await chromium.launch({executablePath:process.env.CHROME||'/tmp/chromium',args:['--no-sandbox']});const p=await b.newPage();
for(const j of jobs){let s=fs.readFileSync(j.src,'utf8');
  if(j.strip)s=s.replace(/<path d="M0 0h512v512H0z"\/>/,'');
  await p.setContent(`<body style="margin:0;background:transparent">${s}</body>`);
  const box=await p.evaluate(h=>{const v=document.querySelector('svg');const vb=v.viewBox.baseVal;if(!(vb&&vb.width))v.setAttribute('viewBox',`0 0 ${v.width.baseVal.value} ${v.height.baseVal.value}`);const w=vb&&vb.width?vb.width:v.width.baseVal.value,hh=vb&&vb.height?vb.height:v.height.baseVal.value;v.setAttribute('width',Math.round(w*h/hh));v.setAttribute('height',h);v.style.display='block';return {w:Math.round(w*h/hh),h}},j.h);
  await p.setViewportSize({width:box.w,height:box.h});const el=await p.$('svg');await el.screenshot({path:j.out,omitBackground:true});console.log('rendered',j.out,box.w,box.h)}
await b.close()})();
