
/* ================= PART TWO: the twenty new battle areas =================
   Battle key `area` takes any of these ids (same ids as the Part Two dialogue backgrounds):
     harbourdusk whitesails countingroom saltmerelow lampzero rootway iceline kell tithepost hush
     unlitcamp pressout pressin floodcamp tithe p2archive charter shoresharbour flowerstem flowerheart
   The floors, arena edges and props are painted in art-p2.js (GT/DEC + a wrapper on art.ground).
   Here: which props stand in each area, how dark it is, its fog and motes, its music, light from its lit props,
   and snow or rain over the fight. Nothing older is edited; lightPass and atmosDraw are wrapped. */
Object.assign(AREA_DECOR,{
  harbourdusk:['p2bollard','p2lamp','p2coil','p2fishbox','p2bollard','p2coil'],
  whitesails:['p2capstan','p2coil','p2shiplamp','p2bucket','p2coil'],
  countingroom:['p2desk','p2ledgers','p2globelamp','p2chest','p2ledgers'],
  saltmerelow:['p2weed','p2slate','p2stub','p2bell','p2weed','p2slate'],
  lampzero:['p2brazier','p2plinth','p2gear','p2plinth'],
  rootway:['p2coral','p2reefrock','p2shell','p2reefrock','p2coral'],
  iceline:['p2ice','p2drift','p2ice','p2drift','p2snowlamp'],
  kell:['p2drift','p2snowlamp','p2sled','p2woodpile','p2drift'],
  tithepost:['p2post','p2drift','p2cairn','p2post','p2drift'],
  hush:['p2timber','p2pale','p2pale','p2timber','p2lantern'],
  unlitcamp:['p2bedroll','p2stack','p2stalag','p2shells','p2stalag','p2stack'],
  pressout:['p2vent','p2pylon','p2pipe','p2housing'],
  pressin:['p2housing','p2pylon','p2pipe','p2housing'],
  floodcamp:['p2tent','p2fire','p2crate','p2reeds','p2tent','p2reeds'],
  tithe:['p2papers','p2scale','p2column','p2papers','p2desk'],
  p2archive:['p2shelf','p2chainlamp','p2papers','p2stool','p2shelf'],
  charter:['p2lamp','p2notice','p2handcart','p2crate','p2notice'],
  shoresharbour:['p2crate','p2bollard','p2coil','p2flagpole','p2amphora','p2crate','p2lamp'],
  flowerstem:['p2petal','p2bud','p2petal','p2bud'],
  flowerheart:['p2stamen','p2petal','p2pollen','p2stamen']});
/* readable first: the bright places stay bright, the night places stay dark but never so dark a bullet hides */
Object.assign(DARK,{harbourdusk:.6,whitesails:.38,countingroom:.58,saltmerelow:.48,lampzero:.62,rootway:.6,iceline:.36,kell:.56,
  tithepost:.34,hush:.6,unlitcamp:.66,pressout:.34,pressin:.3,floodcamp:.56,tithe:.32,p2archive:.66,charter:.66,shoresharbour:.38,flowerstem:.52,flowerheart:.46});
Object.assign(ATM,{
  harbourdusk:{fog:'#8a6a7a',fa:.16,m:'#ffd0a0',mk:'dust',mn:18},whitesails:{fog:'#c8d0dc',fa:.12,m:'#ffffff',mk:'dust',mn:16},
  countingroom:{fog:'#6a5040',fa:.1,m:'#ffe6b0',mk:'dust',mn:30},saltmerelow:{fog:'#a0a098',fa:.22,m:'#e8eef0',mk:'dust',mn:16},
  lampzero:{fog:'#6a4a2a',fa:.14,m:'#ffc070',mk:'ember',mn:26},rootway:{fog:'#2a5a6a',fa:.2,m:'#8affe0',mk:'spark',mn:34},
  iceline:{fog:'#d0d8f0',fa:.18,m:'#ffffff',mk:'dust',mn:10},kell:{fog:'#8a94b0',fa:.16,m:'#ffd890',mk:'dust',mn:8},
  tithepost:{fog:'#e0e4ec',fa:.24,m:'#ffffff',mk:'dust',mn:8},hush:{fog:'#5a6070',fa:.2,m:'#d0d8e8',mk:'dust',mn:12},
  unlitcamp:{fog:'#4a4a60',fa:.18,m:'#b8b8d8',mk:'dust',mn:22},pressout:{fog:'#e8f0f8',fa:.2,m:'#9af0ff',mk:'spark',mn:16},
  pressin:{fog:'#e0eaf4',fa:.1,m:'#9af0ff',mk:'spark',mn:18},floodcamp:{fog:'#7a7468',fa:.2,m:'#ffb060',mk:'ember',mn:14},
  tithe:{fog:'#f0ece0',fa:.12,m:'#ffe8a0',mk:'dust',mn:20},p2archive:{fog:'#5a4a38',fa:.14,m:'#ffe0b0',mk:'dust',mn:32},
  charter:{fog:'#4a5a78',fa:.2,m:'#c8d8ff',mk:'dust',mn:10},shoresharbour:{fog:'#d8b890',fa:.1,m:'#fff0c0',mk:'dust',mn:18},
  flowerstem:{fog:'#a06aa8',fa:.18,m:'#ffd0f0',mk:'spore',mn:30},flowerheart:{fog:'#e0a0c0',fa:.16,m:'#ffe890',mk:'spore',mn:36}});
Object.assign(AREA_MUS,{harbourdusk:'streets',whitesails:'streets',countingroom:'streets',kell:'streets',tithe:'streets',p2archive:'streets',charter:'streets',shoresharbour:'streets',
  lampzero:'under',rootway:'under',unlitcamp:'under',pressin:'under',hush:'under',flowerheart:'under'});
/* weather over the fight, drawn in view space above the light: snow (soft flakes, drifting) or rain (fine streaks) */
const P2WX={iceline:{k:'snow',n:46,v:26},kell:{k:'snow',n:70,v:34},tithepost:{k:'snow',n:110,v:70,wind:150},charter:{k:'rain',n:70},floodcamp:{k:'rain',n:56},hush:{k:'snow',n:22,v:14,col:'#c8ccd8'}};
/* light from the lit Part Two props: borrowed lamp/torch entries, there only while the light pass runs */
lightPass=(function(o){return function(k,sx,sy){
  const LT=(window.ASC&&ASC.art&&ASC.art.p2Lit)||null;let add=null;
  if(B&&LT&&B.decor){add=[];for(const d of B.decor){const l=LT[d.t];if(!l)continue;const s2=d.s*l[1];add.push({t:l[2],x:d.x,y:d.y-l[0]*d.s+50*s2,s:s2})}
    for(const a of add)B.decor.push(a)}
  try{return o(k,sx,sy)}finally{if(add&&add.length)B.decor.splice(B.decor.length-add.length,add.length)}}})(lightPass);
atmosDraw=(function(o){return function(k,top){o(k,top);if(top!==1||!B||!B.q)return;const w=P2WX[B.q.area];if(!w)return;
  const A=B.atm;if(!A)return;if(!A.p2w){A.p2w=[];for(let i=0;i<w.n;i++)A.p2w.push({x:Math.random(),y:Math.random(),z:.5+Math.random()*.9,ph:Math.random()*6.283})}
  const dt=A.dt||0,vw=W/k,vh=H/k,x0=B.cam.x-vw/2,y0=B.cam.y-vh/2;g.save();
  if(w.k==='snow'){g.fillStyle=w.col||'#ffffff';for(const p of A.p2w){p.x+=((w.wind||12)*p.z+Math.sin(T*.8+p.ph)*10)*dt/vw;p.y+=(w.v*p.z)*dt/vh;p.x-=Math.floor(p.x);p.y-=Math.floor(p.y);
      g.globalAlpha=.45+.4*p.z/1.4;const r=(1.1+p.z*1.4);g.beginPath();g.arc(x0+p.x*vw,y0+p.y*vh,r,0,6.283);g.fill()}}
  else{g.strokeStyle='#b8c8e8';g.lineWidth=1;for(const p of A.p2w){p.x+=40*dt/vw;p.y+=(420*p.z)*dt/vh;p.x-=Math.floor(p.x);p.y-=Math.floor(p.y);const x=x0+p.x*vw,y=y0+p.y*vh;
      g.globalAlpha=.18+.2*p.z;g.beginPath();g.moveTo(x,y);g.lineTo(x+2*p.z,y+14*p.z);g.stroke()}}
  g.restore()}})(atmosDraw);
