/* p3/land.js: the ground Part 3 is walked on. Lowmeadow's first quarter: layout, trees, water, walls, and the two
   pictures of every piece of ground (grey and in colour) that make the colour wave cheap.
   Art: photographs of downloaded 3D models (tools/world-art). No story in here.
   ASC.p3L = {L, init, ready, ground, ents, push, prop, vista, hue, gone} ; L is built once. Units are battle units. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},hyp=Math.hypot,TAU=6.2832,clamp=(v,a,b)=>v<a?a:v>b?b:v;
function rng(s){s=(s|0)||1;return function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const W=9000,H=9000,RX=9500,AW=11300,CELL=400;
const G={};['grass','meadow','dry','path','farm','rock','bed','yard','cell','cwall'].forEach(k=>G[k]=null);
G.grass='@asset:img/world/g_grass.webp';G.meadow='@asset:img/world/g_meadow.webp';G.dry='@asset:img/world/g_dry.webp';G.path='@asset:img/world/g_path.webp';G.farm='@asset:img/world/g_farm.webp';
G.rock='@asset:img/world/g_rock.webp';G.bed='@asset:img/world/g_bed.webp';G.yard='@asset:img/world/g_yard.webp';G.cell='@asset:img/world/g_cell.webp';G.cwall='@asset:img/world/g_cwall.webp';

/* ---------- the layout ---------- */
const ROADS=[
  [[4500,8180],[4480,7600],[4590,6900],[4380,6250],[4600,5380]],
  [[4600,5000],[4880,4500],[5000,3960],[4820,3100],[5150,2050],[5080,700]],
  [[4480,7600],[3700,7330],[2950,7240],[2250,6350],[1850,5450],[2380,4400],[2460,3750],[2250,3000],[2350,2420]],
  [[4480,7600],[5350,7480],[6250,7360],[7150,6450],[7400,5450],[6100,5050],[4850,5180]],
  [[7420,5200],[7580,4300],[7600,3420],[7250,2350]],[[4820,3100],[3500,2750],[2520,2380]],[[4900,2700],[6200,2500],[7100,2250]]];
const RIVER=[[-200,4350],[1200,4100],[2460,3740],[3900,3920],[5000,3950],[6200,3820],[7600,3420],[9200,3560]],RW=96;
const BRIDGES=[[2460,3745],[5000,3950],[7600,3425]];
/* what stands where. id: key in the save. sign: how it calls from off the screen */
const PLACES={
  hearth:{n:'The dead hearth',x:4600,y:5150,r:330,ic:'campfire',sign:'smoke'},
  fold:{n:'The old fold',x:2950,y:7020,r:300,ic:'gate',sign:'glint'},
  farm:{n:'The smoking farm',x:6250,y:7080,r:340,ic:'barn',sign:'smoke'},
  gate:{n:'The road gate',x:4580,y:6650,r:240,ic:'hill-fort',sign:'glint'},
  mill:{n:'The still mill',x:7420,y:5560,r:360,ic:'windmill',sign:'birds'},
  wheat:{n:'The tall wheat',x:1750,y:5250,r:520,ic:'wheat',sign:'birds'},
  ring:{n:'The three stones',x:2380,y:2180,r:330,ic:'stone-tower',sign:'glint'},
  crater:{n:'The split hill',x:7300,y:2050,r:420,ic:'war-pick',sign:'spark'}};
/* yards that can shut behind you: [x0,y0,x1,y1], the way in is in the middle of the south side */
const YARD={fold:[2720,6840,3180,7180],farm:[6010,6900,6490,7260],gate:[4390,6500,4770,6790]};
/* under the ground: rooms joined by passages, bottom to top */
const ROOMS=[[9800,3560,10200,3860],[9950,3400,10050,3570],[9720,2960,10280,3410],[9950,2800,10050,2970],[9700,2330,10300,2810],[9950,2170,10050,2340],[9850,1880,10150,2180]];

const pd=(px,py,P)=>{let b=1e9;for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],vx=c[0]-a[0],vy=c[1]-a[1],l=vx*vx+vy*vy||1,t=clamp(((px-a[0])*vx+(py-a[1])*vy)/l,0,1),d=hyp(px-a[0]-vx*t,py-a[1]-vy*t);if(d<b)b=d}return b};
const roadD=(x,y)=>{let b=1e9;for(const R of ROADS){const d=pd(x,y,R);if(d<b)b=d}return b},riverD=(x,y)=>pd(x,y,RIVER);
/* smooth noise 0..1: where the grass is long, dry or thick with trees */
const NV=(()=>{const r=rng(4117),a=new Float32Array(1024);for(let i=0;i<1024;i++)a[i]=r();return a})();
function noise(x,y,s,o){x=x/s+(o||0);y=y/s+(o||0)*1.7;const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,h=(a,b)=>NV[((a*73+b*179)%1024+1024)%1024],u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return (h(xi,yi)*(1-u)+h(xi+1,yi)*u)*(1-v)+(h(xi,yi+1)*(1-u)+h(xi+1,yi+1)*u)*v}

let L=null;
function build(){if(L)return L;const PR=ASC.WORLDP.S,r=rng(20261);L={w:W,h:H,AW,RX,cell:CELL,grid:new Map(),flat:[],col:new Map(),places:PLACES,yard:YARD,rooms:ROOMS,bridges:BRIDGES,tall:[]};
  const key=(x,y)=>Math.floor(x/CELL)*1000+Math.floor(y/CELL),put=(m,k,v)=>{const a=m.get(k);if(a)a.push(v);else m.set(k,[v])};
  /* k: picture, r: how wide it blocks (0 = walk through), o: {s size, flat: painted on the ground, tall: hides you} */
  const add=(k,x,y,rad,o)=>{o=o||{};if(!PR[k]){console.warn('no picture',k);return null}const e=Object.assign({k,x,y,r:rad||0,s:1,f:0},o);if(e.flat)put(L.flatG||(L.flatG=new Map()),key(x,y),e);else put(L.grid,key(x,y),e);if(rad)wall(x+(o.cx||0),y+(o.cy||0),rad,e);return e};
  const wall=(x,y,rad,e)=>{const c={x,y,r:rad,e};for(const k of new Set([key(x-rad,y-rad),key(x+rad,y-rad),key(x-rad,y+rad),key(x+rad,y+rad)]))put(L.col,k,c);return c};
  L.add=add;L.wall=wall;const pick=(a,n)=>a+((r()*n)|0);
  const line=(x0,y0,x1,y1,rad)=>{const d=hyp(x1-x0,y1-y0),n=Math.max(1,Math.round(d/(rad*1.3)));for(let i=0;i<=n;i++)wall(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,rad)};
  const near=(x,y,pad)=>{for(const k in PLACES){const p=PLACES[k];if(hyp(x-p.x,y-p.y)<p.r+pad)return true}return hyp(x-4500,y-8180)<230+pad||hyp(x-4600,y-5150)<430+pad};
  // the way out of the ground
  add('ruin2',4390,8130,0,{});line(4310,8130,4440,8130,20);add('ruin0',4590,8150,22);add('ruin1',4640,8230,30);add('ruin3',4250,8230,20);add('bucket',4560,8260,0);add('stick0',4400,8290,0,{flat:1});add('ladder',4500,8140,0,{});
  // the hearth on its rise
  L.hearth=add('hearth',4600,5110,86,{cy:-26});for(let i=0;i<9;i++){const a=i/9*TAU+.35;if(Math.abs(Math.cos(a))<.3||Math.abs(Math.sin(a))<.25)continue;add(i%2?'ruin0':'stone'+(i%7),4600+Math.cos(a)*330,5130+Math.sin(a)*235,24)}
  add('bench',4400,5060,24);add('statue',4800,4960,34);add('ruin1',4370,4960,30);
  // three yards
  const yardWalls=(id,side)=>{const Y=YARD[id],[a,b,c,d]=Y,m=(a+c)/2;line(a,b,m-62,b,20);line(m+62,b,c,b,20);const nd=[-44,0,44].map(i=>wall(m+i,b,24,null));line(a,b,a,d,20);line(c,b,c,d,20);line(a,d,m-72,d,18);line(m+72,d,c,d,18);side(a,b,c,d,m);
    L.yd=L.yd||{};L.yd[id]={x0:a,y0:b,x1:c,y1:d,gx:m,gy:d,shut:0,g:add('gate',m,d+2,0,{hide:1}),nd,np:L.np||[]};L.np=null};
  yardWalls('fold',(a,b,c,d,m)=>{L.np=[];for(let x=a+20;x<c;x+=70){const e=add('rock'+pick(0,6),x,b,0,{s:.86});if(Math.abs(x-m)<62)L.np.push(e)}for(let y=b+60;y<d;y+=62){add('rock'+pick(0,6),a,y,0,{s:.8});add('rock'+pick(0,6),c,y,0,{s:.8})}for(const x of[a+30,m-110,m+110,c-30])add('rock'+pick(0,6),x,d,0,{s:.8});add('oak1',a+60,b+30,18);add('tall1',c-90,b+70,0,{tall:1});add('tall3',c-50,b+120,0,{tall:1});add('cart',a+80,b+130,16)});
  yardWalls('farm',(a,b,c,d,m)=>{add('shack0',a+130,b+40,0);line(a+20,b+10,a+240,b+10,34);add('house0',c-110,b+20,0);line(c-200,b,c-20,b,40);L.np=[add('log2',m,b+8,0,{s:.8})];for(let y=b+70;y<d;y+=58){add('stone'+pick(0,7),a,y,0,{s:1.3});add('stone'+pick(0,7),c,y,0,{s:1.3})}for(let x=a+30;x<m-70;x+=62)add('stone'+pick(0,7),x,d,0,{s:1.25});for(let x=m+95;x<c;x+=62)add('stone'+pick(0,7),x,d,0,{s:1.25});
    add('table',c-110,b+190,42,{cy:-12});add('barrel',a+60,b+150,16);add('barr1',a+92,b+166,16);add('crate',a+70,b+215,22);add('bucket',c-190,b+120,0)});
  yardWalls('gate',(a,b,c,d,m)=>{add('wallA',a+66,b-20,0,{s:.5});add('wallB',c-66,b-20,0,{s:.5});add('wallC',m,b-20,0,{s:.78});L.np=[add('gate',m,b-6,0,{s:.62})];add('wallE',a,b+110,0);add('wallE',c,b+110,0);add('ruin0',a,d-50,0);add('ruin0',c,d-50,0);add('ruin1',a+50,d,0);add('ruin1',c-50,d,0);add('ruin3',c+60,b+90,16);add('statue',a+70,b+110,26,{s:.8})});
  // the mill
  L.mill=add('mill',7420,5380,92,{cy:-30});add('house1',7650,5480,70,{cy:-24});add('shack1',7170,5500,66,{cy:-20});for(const [x,y] of[[7330,5560],[7560,5650],[7300,5700]])add('crate',x,y,22);add('barrel',7530,5480,16);add('cart',7250,5640,14);
  // the three stones: two stand, the third only wants light
  add('tower',2380,1900,120,{cy:-50});for(const [i,x,y] of[[0,2170,2260],[1,2590,2230],[2,2390,2050]])add('ruin0',x,y,20,{stone:i});add('wallD',2120,1960,40,{s:.8});add('wallE',2660,1990,24);
  // the split hill
  for(let i=0;i<20;i++){const a=i/20*TAU;if(Math.sin(a)>.55&&Math.abs(Math.cos(a))<.62)continue;add(i%3?'rock'+(i%6):'boul'+(i%2),7300+Math.cos(a)*330,2020+Math.sin(a)*225,40,{s:i%3?1.15:1})}
  // wheat: tall dry rows with paths cut through them
  L.wheat={x0:1300,y0:4850,x1:2200,y1:5660};{const w=L.wheat;L.cut=[[1750,5700],[1750,5480],[1480,5480],[1480,5200],[1700,5200],[1700,5340],[1960,5340],[1960,5050],[1620,5050],[1620,4960],[1400,4960]];
    for(let y=w.y0;y<w.y1;y+=36)for(let x=w.x0;x<w.x1;x+=62){const X=x+r()*30-15+((y/36)&1)*30,Y=y+r()*16;if(pd(X,Y,L.cut)<46||hyp(X-1750,Y-5200)<0)continue;add('tall'+pick(0,6),X,Y,0,{tall:1,s:1.05+r()*.25})}}
  // water keeps you out except on the bridges
  for(const b of BRIDGES)for(const o of [4,98])add('bridge2',b[0],b[1]+o,0,{flat:1,top:1,s:1.15}); // two spans, so it reaches both banks
  // edge of what is open: plainly shut roads, thick trees
  add('boul0',5080,640,60,{s:1.3});add('rock1',4990,690,44,{s:1.3});add('rock4',5180,680,44,{s:1.3});add('log0',5080,760,30);
  for(let i=0;i<130;i++){for(const [x,y] of[[70+r()*90,i*70],[W-70-r()*90,i*70],[i*70,120+r()*120],[i*70,H-60-r()*70]])if(roadD(x,y)>90&&riverD(x,y)>150)add(['oak','ash','fir','bent'][pick(0,4)]+(pick(0,2)),x,y,18)}
  // copses, lone trees, bushes, rocks and long grass
  const T=[];for(let i=0;i<5200;i++){const x=180+r()*(W-360),y=260+r()*(H-420),n=noise(x,y,900),m=noise(x,y,420,3);if(roadD(x,y)<120||riverD(x,y)<165||near(x,y,30)||(x>1200&&x<2300&&y>4750&&y<5760))continue;
    if(T.some(t=>hyp(t[0]-x,(t[1]-y)*1.3)<t[2]))continue;let k=null,rad=0,gap=150,o={};const q=r();
    if(n>.62){k=q<.34?'oak'+pick(0,3):q<.6?'ash'+pick(0,3):q<.72?'bent'+pick(0,2):q<.76?'jac'+pick(0,2):q<.84?'fern'+pick(0,4):q<.93?'bush'+pick(0,4):'log'+pick(0,3);gap=k[0]==='f'||k[0]==='b'&&k[1]==='u'?70:105}
    else if(n<.3){k=q<.3?'rock'+pick(0,6):q<.5?'stone'+pick(0,7):q<.62?'fir'+pick(0,3):q<.7?'boul'+pick(0,3):q<.8?'stump'+pick(0,2):'bush'+pick(0,4);gap=170}
    else{if(m>.56){k='tall'+pick(0,6);o.tall=1;gap=46}else if(q<.1)k='oak'+pick(0,3);else if(q<.14)k='jac'+pick(0,2);else if(q<.24)k='bush'+pick(0,4);else if(q<.3)k='stone'+pick(0,7);else if(q<.33)k='log'+pick(0,3);else continue;if(!o.tall)gap=250}
    const t=k.replace(/\d/,'');rad={oak:17,ash:13,bent:20,jac:20,fir:15,rock:36,stone:20,boul:44,log:26,stump:28}[t]||0;T.push([x,y,gap]);add(k,x,y,rad,o)}
  L.addN=T.length;
  // little flat things are painted into the ground and cost nothing
  for(let i=0;i<9500;i++){const x=40+r()*(W-80),y=60+r()*(H-90),n=noise(x,y,700,7),d=roadD(x,y);if(d<62||riverD(x,y)<120)continue;if(x>1300&&x<2200&&y>4850&&y<5660&&r()<.8)continue;const q=r();
    const k=d<100?(q<.5?'tuft'+pick(0,5):q<.7?'stick'+pick(0,3):q<.85?'weed'+pick(0,2):'stone'+pick(0,7)):q<.5?'grass'+pick(0,5):q<.72?'tuft'+pick(0,5):n>.6?(q<.86?'peri'+pick(0,3):'dand'+pick(0,3)):n<.35?(q<.9?'cela'+pick(0,2):'weed'+pick(0,2)):(q<.84?'dand'+pick(0,3):q<.92?'nett'+pick(0,2):'weed'+pick(0,2));
    add(k,x,y,0,{flat:1,s:k.startsWith('stone')?.4:.8+r()*.5})}
  L.flatG.forEach(a=>a.sort((p,q)=>(p.top||0)-(q.top||0)||p.y-q.y));
  return L}

/* ---------- pictures ---------- */
const TEX={};let ATL=null,GREY=null;
function init(){build();if(!ATL){ATL=new Image();ATL.decoding='async';ATL.src=ASC.WORLDP.u;ATL.onerror=()=>{setTimeout(()=>{ATL.src=ASC.WORLDP.u+'?'+Date.now()},2500)};for(const k in G){const im=TEX[k]=new Image();im.src=G[k]}}}
const ok=im=>im&&im.complete&&im.naturalWidth>0;
function ready(){return ok(ATL)&&Object.keys(TEX).every(k=>ok(TEX[k]))}
/* the grey land is not black and white: a cold, tired copy of the same picture, made once */
function greyOf(im,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);x.globalCompositeOperation='saturation';x.fillStyle='hsl(0,0%,50%)';x.globalAlpha=.82;x.fillRect(0,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='multiply';x.fillStyle='#dcdfeb';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0,w,h);return c}
function sheet(grey){if(!grey)return ATL;if(!GREY)GREY=greyOf(ATL,ATL.naturalWidth,ATL.naturalHeight);return GREY}
const inHue=(x,y)=>{const a=L.hue;if(!a)return false;for(const h of a)if(hyp(x-h.x,y-h.y)<h.r)return true;return false};
function prop(g,k,x,y,s,al,grey,sk){const S=ASC.WORLDP.S[k];if(!S||!ok(ATL))return;const q=(s||1)/ASC.WORLDP.res;if(al!=null&&al<1)g.globalAlpha=al;const im=sheet(grey==null?!inHue(x,y):grey);
  if(sk){g.save();g.transform(1,0,sk,1,x,y);g.drawImage(im,S[0],S[1],S[2],S[3],-S[4]*q,-S[5]*q,S[2]*q,S[3]*q);g.restore()}else g.drawImage(im,S[0],S[1],S[2],S[3],x-S[4]*q,y-S[5]*q,S[2]*q,S[3]*q);if(al!=null&&al<1)g.globalAlpha=1}

/* ---------- ground pieces ---------- */
const CH=480,MG=2,RES=1.25,CHK=new Map();let TMP=null;const MAX=26;
function pat(c,k){return ok(TEX[k])?c.createPattern(TEX[k],'repeat'):null}
function chunk(cx,cy,grey){const key=cx+':'+cy;let c=CHK.get(key);if(c){CHK.delete(key);CHK.set(key,c)}else{const cv=document.createElement('canvas');cv.width=cv.height=Math.ceil((CH+2*MG)*RES);paint(cv,cx*CH-MG,cy*CH-MG,CH+2*MG);CHK.set(key,c={cv,gr:null});if(CHK.size>MAX){const k0=CHK.keys().next().value,o=CHK.get(k0);o.cv.width=o.cv.height=0;if(o.gr)o.gr.width=o.gr.height=0;CHK.delete(k0)}}
  if(!grey)return c.cv;if(!c.gr)c.gr=greyOf(c.cv,c.cv.width,c.cv.height);return c.gr}
function paint(cv,x0,y0,S){const x=cv.getContext('2d');x.save();x.scale(RES,RES);x.translate(-x0,-y0);
  if(x0>=RX-CH){x.fillStyle='#040507';x.fillRect(x0,y0,S,S);cellar(x);x.restore();return}
  x.fillStyle=pat(x,'grass');x.fillRect(x0,y0,S,S);
  if(!TMP){TMP=document.createElement('canvas');TMP.width=TMP.height=cv.width}const t=TMP.getContext('2d');
  const layer=(k,mask)=>{t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,TMP.width,TMP.height);t.setTransform(RES,0,0,RES,-x0*RES,-y0*RES);mask(t);t.globalCompositeOperation='source-in';t.fillStyle=pat(t,k);t.fillRect(x0,y0,S,S);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(TMP,0,0);x.restore()};
  const blob=(c,X,Y,R,a)=>{const gr=c.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.55,'rgba(0,0,0,'+a*.7+')');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(X-R,Y-R,R*2,R*2)};
  const field=(fn,R)=>c=>{const st=90;for(let Y=Math.floor((y0-R)/st)*st;Y<y0+S+R;Y+=st)for(let X=Math.floor((x0-R)/st)*st;X<x0+S+R;X+=st){const a=fn(X,Y);if(a>.03)blob(c,X+(NV[(X+Y*3)&1023]-.5)*60,Y+(NV[(X*5+Y)&1023]-.5)*60,R,Math.min(.6,a))}};
  layer('meadow',field((X,Y)=>(noise(X,Y,700,7)-.38)*1.6,130));
  layer('dry',field((X,Y)=>{const w=L.wheat;return X>w.x0-60&&X<w.x1+60&&Y>w.y0-60&&Y<w.y1+60?.6:(noise(X,Y,420,3)-.5)*1.9},120));
  layer('rock',field((X,Y)=>hyp(X-7300,(Y-2020)*1.4)<330?.6:(.3-noise(X,Y,900))*2.4,120));
  /* old ploughed fields: a crooked, worn edge and soft furrows, so they never look like a hole in the ground */
  if(Math.abs(x0+240-7400)<900&&Math.abs(y0+240-6050)<700)FIELDS.forEach(([X,Y,w,h,rot],n)=>{const at=c=>{c.translate(X,Y);c.rotate(rot)};
    layer('farm',c=>{c.save();at(c);for(let i=0;i<150;i++){const u=NV[(i*31+n*97)&1023]*2-1,v=NV[(i*57+n*41)&1023]*2-1;blob(c,u*w*.94,v*h*.9,46+NV[(i*13+n)&1023]*34,.6)}c.restore()});
    x.save();at(x);x.filter='blur(3px)';x.lineCap='round';for(let q=-h+14;q<h;q+=25){for(const [o,col] of [[0,'rgba(20,12,4,.22)'],[9,'rgba(255,236,200,.10)']]){x.strokeStyle=col;x.lineWidth=o?6:9;x.beginPath();const e=w*(.86+.1*NV[(q*7+n*19)&1023]);for(let u=-e;u<=e;u+=40){const y=q+o+(NV[((u|0)*3+q*11)&1023]-.5)*5;u===-e?x.moveTo(u,y):x.lineTo(u,y)}x.stroke()}}x.restore()});
  layer('path',c=>{c.lineCap=c.lineJoin='round';for(const [wd,al] of [[126,.16],[104,.22],[84,.34],[62,.5]]){c.strokeStyle='rgba(0,0,0,'+al+')';c.lineWidth=wd;for(const R of ROADS){c.beginPath();R.forEach((p,i)=>{if(!i)return c.moveTo(p[0],p[1]);const q=R[i-1];c.quadraticCurveTo(q[0]+(p[0]-q[0])*.5+(NV[(i*37+q[0])&1023]-.5)*130,q[1]+(p[1]-q[1])*.5+(NV[(i*61+q[1])&1023]-.5)*130,p[0],p[1])});c.stroke()}}
    for(const k in YARD){const Y=YARD[k];if(k!=='gate')blob(c,(Y[0]+Y[2])/2,(Y[1]+Y[3])/2,230,.7)}blob(c,4500,8230,170,.8)});
  layer('yard',c=>{blob(c,4600,5130,360,1);blob(c,4600,5130,240,1);blob(c,4580,6650,230,.95);blob(c,7430,5600,250,.8);blob(c,2380,2160,290,.95)});
  if(riverD(x0+S/2,y0+S/2)<S+RW)river(x,layer);
  // long shade under the trees that line the edge
  for(let gy=Math.floor((y0-260)/CELL);gy<=Math.floor((y0+S+200)/CELL);gy++)for(let gx=Math.floor((x0-200)/CELL);gx<=Math.floor((x0+S+200)/CELL);gx++)for(const f of L.flatG.get(gx*1000+gy)||[])prop(x,f.k,f.x,f.y,f.s,1,false);
  x.restore()}
function river(x,layer){const path=c=>{c.beginPath();RIVER.forEach((p,i)=>{if(!i)return c.moveTo(p[0],p[1]);c.lineTo(p[0],p[1])})};
  layer('path',c=>{c.lineJoin=c.lineCap='round';for(const [w,a] of [[RW*2+74,.3],[RW*2+44,.5],[RW*2+22,.8]]){c.strokeStyle='rgba(0,0,0,'+a+')';c.lineWidth=w;path(c);c.stroke()}});
  layer('bed',c=>{c.lineJoin=c.lineCap='round';for(const [w,a] of [[RW*2+10,.6],[RW*2-8,1]]){c.strokeStyle='rgba(0,0,0,'+a+')';c.lineWidth=w;path(c);c.stroke()}});
  x.save();x.lineJoin=x.lineCap='round';for(const [w,c] of [[RW*2,'rgba(16,44,52,.34)'],[RW*1.62,'rgba(14,48,60,.4)'],[RW*1.1,'rgba(10,40,58,.42)'],[RW*.6,'rgba(8,30,50,.4)']]){x.strokeStyle=c;x.lineWidth=w;path(x);x.stroke()}x.restore()}
const WH=92,FIELDS=[[7000,6050,185,120,-.06],[7760,6030,190,125,.08],[7590,6320,175,110,-.03]];
function cellar(x){x.fillStyle=pat(x,'cell');for(const r of ROOMS)x.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1]);
  const open=(px,py)=>ROOMS.some(r=>px>r[0]&&px<r[2]&&py>r[1]&&py<r[3]);
  for(const r of ROOMS){if(r[2]-r[0]<150)continue;x.save();x.beginPath();for(let X=r[0];X<r[2];X+=10)if(!open(X+5,r[1]-6))x.rect(X,r[1]-WH,10.5,WH);x.clip();x.translate(0,r[1]);x.scale(.55,.55);x.fillStyle=pat(x,'cwall');x.fillRect(r[0]/.55,-WH/.55,(r[2]-r[0])/.55,WH/.55);x.restore();
    const g1=x.createLinearGradient(0,r[1]-WH,0,r[1]);g1.addColorStop(0,'rgba(0,0,0,.75)');g1.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=g1;for(let X=r[0];X<r[2];X+=10)if(!open(X+5,r[1]-6))x.fillRect(X,r[1]-WH,10.5,WH)}
  x.save();x.beginPath();for(const r of ROOMS)x.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);x.clip();
  for(const r of ROOMS){const w=r[2]-r[0],h=r[3]-r[1];for(const [a,b,c,d,gx,gy] of [[r[0],r[1],w,46,0,1]]){const g2=x.createLinearGradient(0,b,0,b+d);g2.addColorStop(0,'rgba(0,0,0,.6)');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(a,b,c,d)}if(w>150){for(const s of[0,1]){const X=s?r[2]:r[0],g3=x.createLinearGradient(X,0,X+(s?-34:34),0);g3.addColorStop(0,'rgba(0,0,0,.7)');g3.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g3;x.fillRect(s?X-34:X,r[1],34,h)}}}
  x.restore();for(const [k,X,Y,s] of [['stone2',9860,3700,.8],['barr2',10140,3640,1],['stick1',9900,3820,.8],['stone5',9790,3330,1],['barr2',10230,3060,1],['stick2',10190,3370,.8],['stone1',9770,2780,1]])prop(x,k,X,Y,s,1,false)}

/* the view: x0..y1 in world units. Colour shows inside L.hue circles, grey everywhere else */
function ground(g,x0,y0,x1,y1){const hs=(L.hue||[]).filter(h=>h.r>1);
  const each=f=>{for(let cy=Math.max(0,Math.floor(y0/CH));cy*CH<Math.min(H,y1);cy++)for(let cx=Math.max(0,Math.floor(x0/CH));cx*CH<Math.min(AW,x1);cx++)f(cx,cy)};
  const st=(cx,cy)=>{let s=0;const a=cx*CH,b=cy*CH;for(const h of hs){const fx=Math.max(Math.abs(a-h.x),Math.abs(a+CH-h.x)),fy=Math.max(Math.abs(b-h.y),Math.abs(b+CH-h.y));if(hyp(fx,fy)<h.r)return 2;const nx=clamp(h.x,a,a+CH),ny=clamp(h.y,b,b+CH);if(hyp(nx-h.x,ny-h.y)<h.r)s=1}return s};
  const mix=[];each((cx,cy)=>{const s=cx*CH>=RX-CH?2:st(cx,cy),im=chunk(cx,cy,s<2);g.drawImage(im,cx*CH-MG,cy*CH-MG,CH+2*MG,CH+2*MG);if(s===1)mix.push([cx,cy])});
  if(mix.length){g.save();g.beginPath();for(const h of hs){g.moveTo(h.x+h.r,h.y);g.arc(h.x,h.y,h.r,0,TAU)}g.clip();for(const [cx,cy] of mix)g.drawImage(chunk(cx,cy,false),cx*CH-MG,cy*CH-MG,CH+2*MG,CH+2*MG);g.restore()}}
function near(m,x0,y0,x1,y1,f){for(let gy=Math.floor(y0/CELL);gy<=Math.floor(y1/CELL);gy++)for(let gx=Math.floor(x0/CELL);gx<=Math.floor(x1/CELL);gx++){const a=m.get(gx*1000+gy);if(a)for(const e of a)f(e)}}

/* ---------- walls: circles, water, rooms ---------- */
const inRoom=(x,y,p)=>ROOMS.some(r=>x>r[0]+p&&x<r[2]-p&&y>r[1]+(r[2]-r[0]>150?4:-14)&&y<r[3]-(r[2]-r[0]>150?6:-14));
function push(o,R){if(o.x>RX-200){if(o.x<RX)o.x=RX;if(!inRoom(o.x,o.y,14)){let b=null,d0=1e9;for(const r of ROOMS){const nar=r[2]-r[0]<150,x=clamp(o.x,r[0]+15,r[2]-15),y=clamp(o.y,r[1]+(nar?-13:5),r[3]-(nar?-13:7)),d=hyp(x-o.x,y-o.y);if(d<d0){d0=d;b=[x,y]}}o.x=b[0];o.y=b[1]}
      if(L.block)for(const b of L.block)if(!b.off&&o.x>b.x0-12&&o.x<b.x1+12&&o.y>b.y0&&o.y<b.y1){o.y=o.y>(b.y0+b.y1)/2?b.y1:b.y0}return 0}
  if(o.x>W-40)o.x=W-40;let hit=0;const a=L.col.get(Math.floor(o.x/CELL)*1000+Math.floor(o.y/CELL));
  if(a)for(const c of a){if(c.off||c.e&&c.e.off)continue;const dx=o.x-c.x,dy=(o.y-c.y)*1.5,d=hyp(dx,dy)||.01,m=c.r+R;if(d<m){const k=(m-d)/d;o.x+=dx*k;o.y+=dy*k/1.5;hit=1}}
  if(!o.fly){const d=riverD(o.x,o.y);if(d<RW+8&&!BRIDGES.some(b=>Math.abs(o.x-b[0])<56&&Math.abs(o.y-b[1])<150)){const e=6,gx=riverD(o.x+e,o.y)-riverD(o.x-e,o.y),gy=riverD(o.x,o.y+e)-riverD(o.x,o.y-e),l=hyp(gx,gy)||1;o.x+=gx/l*(RW+8-d);o.y+=gy/l*(RW+8-d);hit=2}
    else for(const b of BRIDGES)if(Math.abs(o.y-b[1])<RW+4&&Math.abs(o.x-b[0])<90)o.x=clamp(o.x,b[0]-48,b[0]+48)}
  return hit}
const free=(x,y,R)=>{const o={x,y};push(o,R||14);return hyp(o.x-x,o.y-y)<3};

/* ---------- things that stand up ---------- */
function ents(out,g,cam,vw,vh,p,t){const x0=cam.x-vw/2-240,x1=cam.x+vw/2+240,y0=cam.y-vh/2-90,y1=cam.y+vh/2+420;
  near(L.grid,x0,y0,x1,y1,e=>{if(e.hide||e.x<x0||e.x>x1||e.y>y1)return;(e.d||(e.d={x:e.x,y:e.y,p2d(){drawE(g,e)}}));e._t=t;out.push(e.d)});L._p=p}
function drawE(g,e){const S=ASC.WORLDP.S[e.k],p=L._p,hh=S[7]*e.s;let al=1,sk=0;
  if(e.tall){const dx=e.x-p.x,dy=e.y-p.y,d=hyp(dx,dy*1.4);sk=Math.sin(e._t*1.3+e.x*.013+e.y*.008)*.05;if(d<62)sk-=(dx<0?-1:1)*(1-d/62)*.42*-1}
  else if(hh>90&&p.y<e.y-4&&p.y>e.y-hh*.95&&Math.abs(p.x-e.x)<S[6]*e.s*.46)al=.4;
  if(e.fade!=null)al*=e.fade;prop(g,e.k,e.x,e.y,e.s,al,null,sk)}

/* the whole quarter in one picture (map, and the big view when a hearth is lit) */
let VI=null;
/* the picture itself is made ahead by tools/world-art/vista.js, so opening it costs nothing; painting it here is only the spare way */
function vista(){if(VI)return VI;VI={cv:null,gr:null,s:.1,n:0,done:0};const i=new Image();i.onload=()=>{VI.cv=i;VI.gr=greyOf(i,i.naturalWidth,i.naturalHeight);VI.done=1};i.onerror=()=>{VI=null;paintVista(.1)};i.src='cast/w_vista.webp';return VI}
function paintVista(s,done){const c=document.createElement('canvas');c.width=W*s;c.height=H*s;const x=c.getContext('2d');const q=document.createElement('canvas');q.width=q.height=Math.ceil((CH+2*MG)*RES);
  VI={cv:c,gr:null,s:.1,n:0,done:0};const N=Math.ceil(W/CH),tot=N*N;let i=0;
  const step=()=>{const t0=performance.now();while(i<tot&&performance.now()-t0<7){const cx=i%N,cy=(i/N)|0;const cc=CHK.get(cx+':'+cy);let src=cc&&cc.cv;if(!src){paint(q,cx*CH-MG,cy*CH-MG,CH+2*MG);src=q}x.drawImage(src,(cx*CH-MG)*s,(cy*CH-MG)*s,(CH+2*MG)*s,(CH+2*MG)*s);i++}VI.n=i/tot;
    if(i<tot)return setTimeout(step,30);x.save();x.scale(s,s);const all=[];L.grid.forEach(a=>{for(const e of a)if(!e.hide&&!(e.tall&&(e.x|0)%3))all.push(e)});all.sort((a,b)=>a.y-b.y);x.imageSmoothingQuality='high';for(const e of all)prop(x,e.k,e.x,e.y,e.s*1.15,1,false);prop(x,'sail0',7420,5380,1.15,1,false);x.restore();VI.gr=greyOf(c,c.width,c.height);VI.done=1;if(done)done()};
  setTimeout(step,30);return VI}

ASC.p3L={get L(){return build()},ROOMS,init,ready,ground,ents,near,push,free,prop,vista,paintVista,riverD,roadD,inHue,noise,W,H,RX,AW,drop(){CHK.forEach(c=>{c.cv.width=c.cv.height=0;if(c.gr)c.gr.width=c.gr.height=0});CHK.clear()},chunks:()=>CHK.size};
})();
