/* MEASURED — the big moments. All art here is drawn in code, made new for these scenes (no sprites, no reskins).
   1. drop(d)      Mythical / Unmeasured drop: the fight freezes, a star falls, a gauge ring (gold, or breaking apart
                   for Unmeasured), light rays, the item's icon and its name.
   2. finisher(d)  boss death: one white cut across the frozen frame, the two halves slide apart, "FALLEN" is stamped on an ink stroke.
   3. act(d)       act title card at the first chapter of each act: the act's place painted in with an ink wipe, slow camera, big numeral.
   4. low(...)     low health: colour drains, the screen edges crack and beat like a heart. Visual only, it never changes a number.
   5. panels(l,cb) comic page: two or three painted panels with captions and speech bubbles, tap to turn.
   Everything draws on its own canvas on top of the game. Tap (or Space / Enter) skips. Shorter after you've seen one a few times.
   ASC.cx.off = true turns 1, 2, 3 and 5 off (for test bots). */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{};
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const ez=x=>1-Math.pow(1-clamp(x,0,1),3),ein=x=>{x=clamp(x,0,1);return x*x},sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const back=x=>{x=clamp(x,0,1)-1;const c=1.7;return 1+(c+1)*x*x*x+c*x*x};
function rng(s){s=s>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
const hexC={};function rgb(h){let c=hexC[h];if(c)return c;let s=String(h||'#ffffff').replace('#','');if(s.length===3)s=s.split('').map(x=>x+x).join('');c=hexC[h]=[parseInt(s.slice(0,2),16)||0,parseInt(s.slice(2,4),16)||0,parseInt(s.slice(4,6),16)||0];return c}
function rgba(h,a){const c=rgb(h);return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a,0,1)})`}
const hue=(o,l)=>`hsl(${Math.round(((TT*120+(o||0))%360+360)%360)},100%,${l||74}%)`;
const eng=()=>ASC.eng||{};
const sfx=n=>{try{const a=eng().au;a&&a.sfx(n)}catch(e){}};
const vib=p=>{try{const b=eng().buzz;b&&b(p)}catch(e){}};

/* ---- memory: how many times each moment has been seen (shorter after that) ---- */
const KEY='measured.cx';let ST=null;
function st(){if(!ST){try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){ST={}}}return ST}
function seen(k){const s=st();const n=s[k]|0;s[k]=n+1;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}return n}
const fast=()=>{try{return !!(eng().SET&&eng().SET.fast)}catch(e){return false}};

/* ---- the overlay canvas ---- */
let cv=null,g=null,W=0,H=0,DPR=1,cur=null,queue=[],raf=0,last=0,TT=0;
function ensure(){if(cv)return true;if(!document.body)return false;
  cv=document.createElement('canvas');cv.id='cx';cv.setAttribute('role','button');cv.setAttribute('aria-label','Cutscene playing. It ends by itself in a few seconds. Tap or press Space to skip.');
  cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147480000;display:none;touch-action:none;-webkit-user-select:none;user-select:none';
  document.body.appendChild(cv);g=cv.getContext('2d');
  cv.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tap()},{passive:false});
  addEventListener('keydown',e=>{if(!cur)return;if(e.key===' '||e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)tap()}else e.stopImmediatePropagation()},true);
  return true}
function size(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;const w=Math.round(W*DPR),h=Math.round(H*DPR);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;if(cur&&cur.resize)try{cur.resize(cur)}catch(e){}}}
function start(o){if(!ensure()){o.done&&o.done();return}
  if(cur){queue.push(o);return}
  cur=o;o.t=0;o.fired=false;cv.style.display='block';try{document.documentElement.dataset.cx=o.kind||'on'}catch(e){}size();
  try{o.init&&o.init(o)}catch(e){console.warn('cx init',e)}
  if(o.hold)try{ASC.cxRelease&&ASC.cxRelease()}catch(e){}
  last=performance.now();if(!raf)raf=requestAnimationFrame(frame)}
function fire(o){if(o.fired)return;o.fired=true;try{o.done&&o.done()}catch(e){console.warn('cx done',e)}}
function end(){const o=cur;cur=null;fire(o);
  if(cur)return; // done() started another one
  if(queue.length){start(queue.shift());return}
  cv.style.display='none';try{delete document.documentElement.dataset.cx}catch(e){}g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
  if(o&&o.free)try{o.free(o)}catch(e){}}
function frame(now){raf=0;const o=cur;if(!o)return;
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;TT+=dt;o.t+=dt;size();
  g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  try{o.draw(o,dt)}catch(e){console.warn('cx draw',e);o.L=o.t}
  if(o.doneAt!=null&&o.L!=null&&o.t>=o.L-o.doneAt)fire(o);if(o.L!=null&&o.t>=o.L)end();
  if(cur&&!raf)raf=requestAnimationFrame(frame)}
/* tap: jump to the next beat of the moment, then to its fade-out */
function tap(){const o=cur;if(!o||o.t<.2)return;if(o.tap){o.tap(o);return}
  const out=o.out||.35;for(const b of (o.beats||[]))if(o.t<b-.05){o.t=b;return}
  if(o.L!=null&&o.t<o.L-out)o.t=o.L-out}

/* ---- shared drawing bits ---- */
const R=()=>Math.min(W,H);
function bars(a,h){const bh=Math.round((h||Math.min(H*.12,86))*a);if(bh<1)return 0;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);return bh}
function spacing(px){try{g.letterSpacing=px+'px'}catch(e){}}
function fitFont(txt,weight,fs,family,maxW){for(let i=0;i<12;i++){g.font=`${weight} ${fs}px ${family}`;if(g.measureText(txt).width<=maxW||fs<=12)break;fs=Math.floor(fs*.9)}return fs}
const SERIF='Spectral,Georgia,serif',COND='"Barlow Condensed","Arial Narrow",sans-serif';
function goldText(txt,x,y,fs,o){o=o||{};g.lineJoin='round';g.lineWidth=o.lw||Math.max(3,fs*.09);g.strokeStyle=o.stroke||'rgba(0,0,0,.85)';g.strokeText(txt,x,y);
  const gr=g.createLinearGradient(0,y-fs*.85,0,y+fs*.1);const c=o.cols||['#fff6dc','#f2cb7c','#a8641f'];gr.addColorStop(0,c[0]);gr.addColorStop(.55,c[1]);gr.addColorStop(1,c[2]);g.fillStyle=gr;g.fillText(txt,x,y)}
function rule(x,y,w,col,a){if(w<1)return;const gr=g.createLinearGradient(x-w,0,x+w,0);gr.addColorStop(0,rgba(col,0));gr.addColorStop(.5,rgba(col,.95*a));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(x-w,y,w*2,1.5)}
function diamond(x,y,s,col){g.fillStyle=col;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s,y);g.lineTo(x,y+s);g.lineTo(x-s,y);g.closePath();g.fill()}
let _grain=null;function grain(a){if(!_grain){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),d=x.createImageData(128,128),r=rng(7);for(let i=0;i<d.data.length;i+=4){const v=(r()*255)|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);_grain=g.createPattern(c,'repeat')}
  g.save();g.globalAlpha=a;g.globalCompositeOperation='overlay';g.fillStyle=_grain;g.translate((TT*61)%128|0,(TT*37)%128|0);g.fillRect(-128,-128,W+256,H+256);g.restore()}
function vignette(a,col){const gr=g.createRadialGradient(W/2,H/2,R()*.35,W/2,H/2,Math.hypot(W,H)*.62);gr.addColorStop(0,rgba(col||'#000000',0));gr.addColorStop(1,rgba(col||'#000000',a));g.fillStyle=gr;g.fillRect(0,0,W,H)}
function hint(txt,a,bh){if(a<=0)return;g.save();g.globalAlpha=a*(.45+.2*Math.sin(TT*4));g.font=`500 13px ${COND}`;g.textAlign='right';g.textBaseline='alphabetic';g.fillStyle='#e8e0cc';spacing(2);g.fillText(txt,W-16,H-(bh||0)-12);spacing(0);g.restore()}
function wrap(txt,maxW){const words=String(txt).split(/\s+/),out=[];let ln='';for(const w of words){const t=ln?ln+' '+w:w;if(g.measureText(t).width>maxW&&ln){out.push(ln);ln=w}else ln=t}if(ln)out.push(ln);return out}
function bgLayer(name,w,h,dpr){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
  try{const a=ASC.art;if(a&&a.bg)a.bg(name||'title',x,w,h,3,{});else{x.fillStyle='#1a1c22';x.fillRect(0,0,w,h)}}catch(e){x.fillStyle='#1a1c22';x.fillRect(0,0,w,h)}return c}
function portrait(id){try{const f=eng().portImg;const o=f&&id?f(id):null;return o&&o.c||null}catch(e){return null}}

/* ---- particles (sparks fly with gravity and leave a streak, embers float up) ---- */
function sparkBurst(arr,x,y,n,sp,cols,r){r=r||Math.random;for(let i=0;i<n;i++){const a=r()*TAU,s=sp*(.25+r()*.9);arr.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-sp*.25,l:.5+r()*.9,m:1.4,c:cols[i%cols.length],w:1+r()*2.2})}}
function sparkTick(arr,dt,grav){for(let i=arr.length-1;i>=0;i--){const p=arr[i];p.l-=dt;if(p.l<=0){arr.splice(i,1);continue}p.vx*=1-dt*1.6;p.vy=p.vy*(1-dt*1.6)+grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}
function sparkDraw(arr,a){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const p of arr){const k=clamp(p.l/.6,0,1);g.globalAlpha=a*k;g.strokeStyle=typeof p.c==='function'?p.c(p):p.c;g.lineWidth=p.w;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);g.stroke()}g.restore()}
function emberTick(arr,dt,n,x0,x1,y,cols,r){r=r||Math.random;while(arr.length<n)arr.push({x:x0+r()*(x1-x0),y:y+r()*40,v:20+r()*50,ph:r()*TAU,s:.8+r()*2,l:2+r()*3,m:5,c:cols[(r()*cols.length)|0]});
  for(let i=arr.length-1;i>=0;i--){const p=arr[i];p.l-=dt;p.y-=p.v*dt;p.x+=Math.sin(TT*1.7+p.ph)*12*dt;if(p.l<=0)arr.splice(i,1)}}
function emberDraw(arr,a){g.save();g.globalCompositeOperation='lighter';for(const p of arr){const k=Math.min(1,p.l/1.2)*Math.min(1,(p.m-p.l)/.6);g.globalAlpha=a*k*.85;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill();g.globalAlpha=a*k*.18;g.beginPath();g.arc(p.x,p.y,p.s*4,0,TAU);g.fill()}g.restore()}

/* =========================================================================================
   1. MYTHICAL / UNMEASURED DROP
   ========================================================================================= */
const SLOTN={focus:'Focus',gloves:'Gloves',coat:'Coat',hood:'Hood',boots:'Boots',ring:'Ring',ring1:'Ring',ring2:'Ring',amulet:'Amulet'};
function drop(d){if(ASC.cx.off)return;const um=d.r>=6;
  // two big drops at once: only the best gets the moment
  for(const q of queue)if(q.kind==='drop'){if(d.r>q.d.r)q.d=d;return}
  if(cur&&cur.kind==='drop'&&cur.t<.4&&d.r>cur.d.r){cur.d=d;return}
  const n=seen(um?'dropU':'dropM'),f=fast();
  const L=um?(n&&f?2.6:n?3.6:4.6):(f?1.8:n<2?3.6:n<6?2.6:1.9);
  const IMP=L<3?.32:.62;
  start({kind:'drop',hold:1,d,L,IMP,beats:[IMP+.05,IMP+1.05],sp:[],em:[],sh:[],init(o){sfx('tele')},draw:drawDrop});
}
function drawDrop(o,dt){const d=o.d,um=d.r>=6,t=o.t,L=o.L,IMP=o.IMP,r=R();
  const out=clamp((L-t)/.4,0,1),a=Math.min(ez(t/.3),out),land=W>H*1.15,cx=land?W*.33:W/2,cy=H*(land?.5:.39),tx=land?W*.69:W/2;
  const col=um?'#bdf6ff':(d.col||'#ff4f7b'),col2=um?'#ffd6fb':'#ffb0c4';
  // backdrop: the frozen fight darkens, a soft coloured glow in the middle
  g.fillStyle=`rgba(5,3,9,${.9*a})`;g.fillRect(0,0,W,H);
  const it=t-IMP,lit=it>0?Math.min(1,it/.25):0;
  if(lit>0){const gr=g.createRadialGradient(cx,cy,0,cx,cy,r*.85);gr.addColorStop(0,um?hue(0,70).replace('hsl','hsla').replace('%)','%,'+(.30*a*lit)+')'):rgba(col,.30*a*lit));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,W,H)}
  const bh=bars(a);
  // the falling star
  if(it<0){const k=ein(t/IMP),y=-80+(cy+80)*k,len=80+r*.55*k;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;
    const gr=g.createLinearGradient(0,y-len,0,y);gr.addColorStop(0,rgba(col,0));gr.addColorStop(.8,rgba(col,.6));gr.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=gr;g.fillRect(cx-3,y-len,6,len);g.fillRect(cx-1,y-len*1.2,2,len*1.2);
    const hg=g.createRadialGradient(cx,y,0,cx,y,30);hg.addColorStop(0,'rgba(255,255,255,1)');hg.addColorStop(.3,rgba(col,.7));hg.addColorStop(1,rgba(col,0));g.fillStyle=hg;g.beginPath();g.arc(cx,y,30,0,TAU);g.fill();g.restore();
    // the gauge ring fades in, waiting for it
    gauge(o,cx,cy,r,a*k*.6,0,um)}
  else{
    if(!o.hit){o.hit=1;sfx(um?'dropU':'dropM');vib(um?[60,40,160]:[50,30,90]);const cs=um?[p=>hue(p.x*.7),'#ffffff']:[col,col2,'#ffffff'];sparkBurst(o.sp,cx,cy,um?110:80,r*1.25,cs);
      if(um){const rr=rng(9);for(let i=0;i<22;i++){const an=i/22*TAU+rr()*.2,s=r*(.35+rr()*.7);o.sh.push({x:cx+Math.cos(an)*r*.27,y:cy+Math.sin(an)*r*.27,vx:Math.cos(an)*s,vy:Math.sin(an)*s,rot:rr()*TAU,vr:(rr()-.5)*9,s:6+rr()*14,h:rr()*360})}}}
    // a pillar of light in the drop's colour shoots up through the item, then thins (the loot beam)
    {const up=ez(seg(it,0,.18)),thin=1-.6*ez(seg(it,.18,1.4)),bw=r*(.05+.1*(1-up*.4))*thin,top=cy-(cy+40)*up,a2=a*(.85-.45*seg(it,.4,2.2));if(a2>0&&up>0){g.save();g.globalCompositeOperation='lighter';
      const pg=g.createLinearGradient(cx-bw,0,cx+bw,0);pg.addColorStop(0,rgba(um?'#9fe8ff':col,0));pg.addColorStop(.42,rgba(um?'#9fe8ff':col,.35*a2));pg.addColorStop(.5,rgba('#ffffff',.8*a2));pg.addColorStop(.58,rgba(um?'#ffc8f4':col,.35*a2));pg.addColorStop(1,rgba(um?'#ffc8f4':col,0));
      g.fillStyle=pg;g.fillRect(cx-bw,top,bw*2,H-top);const vg=g.createLinearGradient(0,top,0,top+r*.3);vg.addColorStop(0,'rgba(0,0,0,1)');vg.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-out';g.globalAlpha=.85;g.fillStyle=vg;g.fillRect(cx-bw,top,bw*2,r*.3);g.restore()}}
    // a hit-stop flash on the impact frame
    if(it<.09){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*.55*(1-it/.09);g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.restore()}
    // rays turning behind the item
    rays(cx,cy,r,a*Math.min(1,it/.35),um,col);
    // shock rings
    g.save();g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const k=seg(it,i*.09,.75+i*.09);if(k<=0||k>=1)continue;g.globalAlpha=a*(1-k)*.9;g.strokeStyle=i===1?'#ffffff':(um?hue(i*120):col);g.lineWidth=(1-k)*10+1;g.beginPath();g.ellipse(cx,cy,r*(.1+k*.95),r*(.1+k*.95)*.92,0,0,TAU);g.stroke()}g.restore();
    gauge(o,cx,cy,r,a,it,um);
    // glass shards of the broken gauge (Unmeasured)
    if(o.sh.length){g.save();g.globalCompositeOperation='lighter';for(const s of o.sh){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=1-dt*1.3;s.vy=s.vy*(1-dt*1.3)+r*.25*dt;s.rot+=s.vr*dt;const k=clamp(1-it/2.2,0,1);if(k<=0)continue;g.globalAlpha=a*k;g.save();g.translate(s.x,s.y);g.rotate(s.rot);g.beginPath();g.moveTo(0,-s.s);g.lineTo(s.s*.55,s.s*.6);g.lineTo(-s.s*.5,s.s*.35);g.closePath();g.fillStyle='rgba(220,250,255,.16)';g.fill();g.strokeStyle=hue(s.h);g.lineWidth=1.5;g.stroke();g.restore()}g.restore()}
    sparkTick(o.sp,dt,r*.9);sparkDraw(o.sp,a);
    emberTick(o.em,dt,26,cx-r*.45,cx+r*.45,cy+r*.35,um?['#bdf6ff','#ffd6fb','#fff6c0']:[col,col2,'#ffe2b0']);emberDraw(o.em,a*Math.min(1,it/.5));
    // the item
    const S=clamp(r*.3,96,210),pop=back(it/.45),bob=Math.sin(TT*2.2)*r*.008,sc=(.35+.65*pop)*(1+Math.max(0,.25-it)*.8);
    g.save();g.globalAlpha=a;g.translate(cx,cy+bob);g.scale(sc,sc);
    const gl=g.createRadialGradient(0,0,0,0,0,S*.95);gl.addColorStop(0,'rgba(255,255,255,.55)');gl.addColorStop(.35,rgba(col,.35));gl.addColorStop(1,rgba(col,0));g.globalCompositeOperation='lighter';g.fillStyle=gl;g.beginPath();g.arc(0,0,S*.95,0,TAU);g.fill();g.globalCompositeOperation='source-over';
    const ip=d.icon;if(ip){g.save();g.translate(-S/2,-S/2);g.scale(S/512,S/512);g.lineJoin='round';
      g.lineWidth=40;g.strokeStyle='rgba(8,4,10,.92)';g.stroke(ip);
      let fill;if(um){fill=g.createLinearGradient(0,0,512,512);for(let i=0;i<=5;i++)fill.addColorStop(i/5,hue(i*60,i%2?84:72))}else{fill=g.createLinearGradient(0,0,0,512);fill.addColorStop(0,'#fff0f3');fill.addColorStop(.45,col);fill.addColorStop(1,'#7a0f2c')}
      g.fillStyle=fill;g.fill(ip);
      // a bright edge that sweeps across the icon
      g.save();g.clip(ip);const sw=((TT*.6)%1.6)*900-200;const sg=g.createLinearGradient(sw-120,0,sw+120,512);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.75)');sg.addColorStop(1,'rgba(255,255,255,0)');g.globalCompositeOperation='lighter';g.fillStyle=sg;g.fillRect(0,0,512,512);g.restore();
      g.lineWidth=7;g.strokeStyle='rgba(255,255,255,.55)';g.stroke(ip);g.restore()}
    else{diamond(0,0,S*.35,col)}
    g.restore();
    // words
    const ty=land?cy-clamp(r*.02,0,14):cy+Math.max(S*.5,r*.27+8)+clamp(r*.1,40,70);
    {const k=ez(seg(it,.3,.75));if(k>0){g.save();g.globalAlpha=a*k;g.textAlign='center';g.textBaseline='alphabetic';const fs=Math.round(clamp(r*.045,13,19));g.font=`600 ${fs}px ${COND}`;spacing(clamp(3+k*6,3,9));const lab=um?'UNMEASURED':'MYTHICAL';
      if(um){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,60,120,.7)';g.fillText(lab,tx-2,ty-fs*1.6);g.fillStyle='rgba(60,200,255,.7)';g.fillText(lab,tx+2,ty-fs*1.6);g.globalCompositeOperation='source-over';g.fillStyle='#ffffff'}else g.fillStyle=col2;
      g.fillText(lab,tx,ty-fs*1.6);spacing(0);rule(tx,ty-fs*1.6+8,Math.min(land?W*.22:W*.36,210)*k,um?'#bdf6ff':col,1);g.restore()}}
    {const k=ez(seg(it,.45,.95));if(k>0){g.save();g.globalAlpha=a*k;g.textAlign='center';const nm=d.name||'Unknown';const fs=fitFont(nm,600,Math.round(clamp(r*.085,26,50)),SERIF,(land?W*.56:W*.9));g.font=`600 ${fs}px ${SERIF}`;const y=ty+fs*.85+(1-k)*14;
      goldText(nm,tx,y,fs,{cols:um?['#ffffff',hue(0,82),hue(200,70)]:['#fff4f6','#ffc3d1','#d23a62']});
      diamond(tx,y+16,4,um?'#ffffff':'#ffd2dc');
      if(d.line){const k2=ez(seg(it,.75,1.15));g.globalAlpha=a*k2;g.font=`italic 400 ${Math.round(clamp(r*.04,13,18))}px ${SERIF}`;g.fillStyle='#e6dccb';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(d.line,tx,y+42);g.fillText(d.line,tx,y+42)}
      g.restore()}}
    if(lit>.2)grain(.06*a);
    hint('TAP TO CONTINUE',a*seg(it,1,1.4),bh);
    // the impact flash
    if(it<.3){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-it/.3)*.85;g.fillStyle=um?'#e8fdff':'#fff0f4';g.fillRect(0,0,W,H);g.restore()}
  }
}
function rays(cx,cy,r,a,um,col){if(a<=0)return;const N=um?18:14;g.save();g.translate(cx,cy);g.rotate(TT*.22);g.globalCompositeOperation='lighter';
  for(let i=0;i<N;i++){const a0=i/N*TAU,w=TAU/N*(i%2?.18:.3),len=r*(.75+.28*Math.sin(i*2.7+TT*1.6));const c=um?hue(i*(360/N),72):col;
    const gr=g.createRadialGradient(0,0,r*.04,0,0,len);gr.addColorStop(0,rgba('#ffffff',0));gr.addColorStop(.15,um?c.replace('hsl','hsla').replace('%)','%,.45)'):rgba(c,.42));gr.addColorStop(1,'rgba(0,0,0,0)');
    g.globalAlpha=a*(i%2?.55:.9);g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.arc(0,0,len,a0-w,a0+w);g.closePath();g.fill()}g.restore()}
/* the gauge: a measuring ring with tick marks. Mythical: it locks, gold. Unmeasured: the needle runs past the top and it breaks. */
function gauge(o,cx,cy,r,a,it,um){if(a<=0)return;const rr=r*.27,N=72;g.save();g.translate(cx,cy);
  const spin=it>0?(um?TT*.1:-TT*.12):-(1-a)*1.4;g.rotate(spin);
  const broken=um&&it>.05;
  for(let i=0;i<N;i++){const an=i/N*TAU;if(broken&&((i*7)%5)<3)continue;const big=i%6===0,len=big?rr*.13:rr*.06;
    g.globalAlpha=a*(big?.95:.55);g.strokeStyle=um?hue(i*5,80):(big?'#ffe2a0':'#d9b46a');g.lineWidth=big?2.2:1.2;
    g.beginPath();g.moveTo(Math.cos(an)*rr,Math.sin(an)*rr);g.lineTo(Math.cos(an)*(rr-len),Math.sin(an)*(rr-len));g.stroke()}
  g.globalAlpha=a*.8;g.strokeStyle=um?'rgba(220,250,255,.7)':'#e9c37a';g.lineWidth=1.5;
  if(!broken){g.beginPath();g.arc(0,0,rr+3,0,TAU);g.stroke();g.globalAlpha=a*.35;g.beginPath();g.arc(0,0,rr+9,0,TAU);g.stroke()}
  else for(let i=0;i<6;i++){const s=i/6*TAU+.2;g.beginPath();g.arc(0,0,rr+3+i%2*6,s,s+.45);g.stroke()}
  // needle
  const sweep=um?Math.min(1,Math.max(0,(it+o.IMP)/o.IMP))*TAU*1.35:Math.min(1,(it+o.IMP)/o.IMP)*TAU*.92;g.rotate(-spin-Math.PI/2+sweep);
  g.globalAlpha=a*(broken?Math.max(0,1-it*2):1);g.fillStyle=um?'#ffffff':'#fff0c8';g.beginPath();g.moveTo(rr*1.02,0);g.lineTo(rr*.62,-3);g.lineTo(rr*.62,3);g.closePath();g.fill();
  g.restore()}

/* =========================================================================================
   2. BOSS FINISHER
   ========================================================================================= */
function finisher(d){if(ASC.cx.off)return;const n=seen('boss:'+(d.id||d.name||'x')),f=fast();const L=f||n?1.9:2.9;
  start({kind:'fin',hold:1,d,L,beats:[.62],sp:[],em:[],out:.45,init:finInit,draw:drawFin,free(o){if(o.a){o.a.width=o.a.height=0}if(o.b){o.b.width=o.b.height=0}o.d.snap=null}});
  sfx('slam');vib([30,30,200])}
function finInit(o){const d=o.d,s=d.snap;
  // two pictures of the frozen frame: one as it is, one drained of colour and stained red
  if(s&&s.width){const b=document.createElement('canvas');b.width=s.width;b.height=s.height;const x=b.getContext('2d');x.drawImage(s,0,0);
    x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,b.width,b.height);
    x.globalCompositeOperation='multiply';x.fillStyle='#e0a2a2';x.fillRect(0,0,b.width,b.height);
    x.globalCompositeOperation='source-over';o.b=b;o.a=s}
  const r=rng((d.name||'').length*977+13);o.ang=(r()<.5?-1:1)*(.32+r()*.22);
  o.px=clamp(d.sx==null?W/2:d.sx,W*.2,W*.8);o.py=clamp(d.sy==null?H/2:d.sy,H*.25,H*.75);
  // a dry ink brush stroke for the text to sit on
  const bw=Math.round(Math.max(W,H)*1.1),bhh=Math.round(clamp(R()*.3,90,190)),c=document.createElement('canvas');c.width=bw;c.height=bhh;const x=c.getContext('2d'),rr=rng(31);
  for(let i=0;i<90;i++){const y=bhh*(.18+rr()*.64),h=bhh*(.04+rr()*.16),x0=-20+rr()*bw*.08,x1=bw*(.82+rr()*.2);x.globalAlpha=.18+rr()*.3;x.fillStyle=rr()<.12?'#3a0508':'#050203';x.beginPath();x.moveTo(x0,y);x.bezierCurveTo(bw*.3,y-h*rr(),bw*.7,y+h*rr(),x1,y+(rr()-.5)*h);x.lineTo(x1,y+h);x.bezierCurveTo(bw*.7,y+h*1.2,bw*.3,y+h*.8,x0,y+h);x.fill()}
  for(let i=0;i<260;i++){x.globalAlpha=.25+rr()*.4;x.fillStyle='#050203';x.fillRect(bw*(.8+rr()*.2),bhh*(.2+rr()*.6),1+rr()*6,1+rr()*2)}
  o.brush=c}
function drawFin(o,dt){const d=o.d,t=o.t,L=o.L,r=R(),col=d.slain?((d.blood&&d.blood[2])||'#d6202a'):(d.col||'#ff5a3a'),WORD=d.slain?'SLAIN':'FALLEN';
  const out=clamp((L-t)/.45,0,1),SL=.06,SE=.2,SP=.24,ux=Math.cos(o.ang),uy=Math.sin(o.ang),nx=-uy,ny=ux,px=o.px,py=o.py,BIG=Math.hypot(W,H)*2;
  g.globalAlpha=out;g.fillStyle='#000';g.fillRect(0,0,W,H);
  // hit-stop: the frozen frame punches in on the boss, holds, then the cut lands with a short shake and eases back
  const zin=t<SP?.07*ez(t/SP):.07*(1-ez(seg(t,SP,SP+.6))),shk=t>=SP&&t<SP+.18?(1-(t-SP)/.18)*r*.012:0;
  const pic=(c)=>{g.save();g.translate(px+(Math.random()-.5)*shk,py+(Math.random()-.5)*shk);g.scale(1+zin,1+zin);g.translate(-px,-py);if(c)g.drawImage(c,0,0,W,H);else{g.fillStyle='#1a1416';g.fillRect(0,0,W,H)}g.restore()};
  if(t<SP){pic(o.a)}
  else{const k=ez(seg(t,SP,SP+.45)),gap=k*r*.03+(t-SP)*r*.012;
    for(const s of [1,-1]){g.save();g.beginPath();g.moveTo(px-ux*BIG,py-uy*BIG);g.lineTo(px+ux*BIG,py+uy*BIG);g.lineTo(px+ux*BIG+nx*BIG*s,py+uy*BIG+ny*BIG*s);g.lineTo(px-ux*BIG+nx*BIG*s,py-uy*BIG+ny*BIG*s);g.closePath();g.clip();
      g.translate(nx*gap*s+ux*gap*.7*s,ny*gap*s+uy*gap*.7*s);pic(o.b||o.a);g.restore()}
    vignette(.55,'#120002');
    // the glowing seam
    const sa=clamp(1-(t-SP)/1.4,.15,1);g.save();g.globalCompositeOperation='lighter';g.translate(px,py);g.rotate(o.ang);const w=6+r*.03*k;
    const gr=g.createLinearGradient(0,-w*2.2,0,w*2.2);gr.addColorStop(0,rgba(col,0));gr.addColorStop(.35,rgba(col,.55*sa));gr.addColorStop(.5,rgba('#ffffff',.95*sa));gr.addColorStop(.65,rgba(col,.55*sa));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(-BIG,-w*2.2,BIG*2,w*4.4);g.restore();
    if(dt>0&&Math.random()<.9&&t<1.6)for(let i=0;i<3;i++){const s=(Math.random()-.5)*Math.max(W,H)*1.2;o.sp.push({x:px+ux*s,y:py+uy*s,vx:nx*(Math.random()-.5)*r*1.4,vy:ny*(Math.random()-.5)*r*1.4-r*.2,l:.3+Math.random()*.5,c:Math.random()<.4?'#ffffff':col,w:1+Math.random()*2})}
    sparkTick(o.sp,dt,r*1.2);sparkDraw(o.sp,1);
    if(d.slain)finBlood(o,dt,px,py,ux,uy,nx,ny,r)}
  // the cut itself: a white line that races across
  {const k=seg(t,SL,SE);if(k>0&&t<SP+.25){const fade=1-seg(t,SP,SP+.25),from=-Math.max(W,H),len=(Math.max(W,H)*2)*ez(k);g.save();g.translate(px,py);g.rotate(o.ang);g.globalCompositeOperation='lighter';
    g.globalAlpha=fade;g.fillStyle=rgba(col,.6);g.fillRect(from,-9,len,18);g.fillStyle='#ffffff';g.fillRect(from,-2.5,len,5);
    const hx=from+len,hg=g.createRadialGradient(hx,0,0,hx,0,60);hg.addColorStop(0,'rgba(255,255,255,1)');hg.addColorStop(1,rgba(col,0));g.fillStyle=hg;g.fillRect(hx-60,-60,120,120);g.restore()}}
  // flash on the hit
  if(t<.16){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-t/.16)*.8;g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.restore()}
  if(t>=SP&&!o.cutSnd){o.cutSnd=1;sfx('explode')}
  // ink stroke + FALLEN
  const ty=H*(W>H*1.1?.5:.52);
  {const k=ez(seg(t,.42,.7));if(k>0&&o.brush){const bw=o.brush.width,bhh=o.brush.height,bx=(W-bw)/2;g.save();g.beginPath();g.rect(bx,ty-bhh*.62,bw*k,bhh);g.clip();g.globalAlpha=.92;g.drawImage(o.brush,bx,ty-bhh*.62);g.restore()}}
  {const k=seg(t,.52,.78);if(k>0){const s=1+(1-ez(k))*1.6,fs=Math.round(clamp(r*.17,46,104));g.save();g.textAlign='center';g.textBaseline='alphabetic';g.globalAlpha=Math.min(1,k*3);
    const sh=k>=1?0:(1-k)*8;g.translate(W/2+(Math.random()-.5)*sh,ty+(Math.random()-.5)*sh);g.scale(s,s);spacing(Math.round(fs*.08+Math.min(1,(t-.78)/1.5)*fs*.05));g.font=`700 ${fs}px ${SERIF}`;
    goldText(WORD,0,0,fs,{cols:d.slain?['#ffe0d8','#e0303a','#3a0006']:['#fff6dc','#f0c070','#8a3a12'],lw:fs*.1});spacing(0);g.restore();
    if(!o.stamp&&k>=1){o.stamp=1;vib(60);sfx('slam')}}}
  {const k=ez(seg(t,.78,1.15));if(k>0){g.save();g.globalAlpha=k;g.textAlign='center';const nm=String(d.name||'').toUpperCase(),fs=fitFont(nm,600,Math.round(clamp(r*.045,14,22)),COND,W*.85);g.font=`600 ${fs}px ${COND}`;spacing(4);g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.85)';const y=ty+clamp(r*.07,26,44);g.strokeText(nm,W/2,y);g.fillStyle='#efe3c8';g.fillText(nm,W/2,y);spacing(0);
    rule(W/2,y+10,Math.min(W*.34,220)*k,col,1);diamond(W/2,y+10.5,4,'#ffe2a8');
    if(d.title){g.font=`italic 400 ${Math.round(fs*.85)}px ${SERIF}`;g.fillStyle='#c9b99a';g.strokeText(d.title,W/2,y+32);g.fillText(d.title,W/2,y+32)}g.restore()}}
  // a red seal pressed beside the word
  {const k=seg(t,.95,1.15);if(k>0){const fs=Math.round(clamp(r*.17,46,104)),rad=clamp(r*.05,16,30);g.font=`700 ${fs}px ${SERIF}`;spacing(Math.round(fs*.13));const tw=g.measureText(WORD).width;spacing(0);let sx=W/2+tw/2+rad*1.1,sy=ty-fs*.62;if(sx+rad>W-6){sx=W/2+tw*.36;sy=ty-fs*1.02-rad}g.save();g.globalAlpha=Math.min(1,k*2)*.92;g.translate(sx,sy);g.rotate(-.2);g.scale(1+(1-ez(k))*.8,1+(1-ez(k))*.8);
    g.fillStyle='#b3141f';g.beginPath();for(let i=0;i<=28;i++){const an=i/28*TAU,w=rad*(1+Math.sin(i*5.3)*.06);g.lineTo(Math.cos(an)*w,Math.sin(an)*w)}g.fill();g.strokeStyle='#ffd9c0';g.globalAlpha*=.75;g.lineWidth=1.5;g.beginPath();g.arc(0,0,rad*.72,0,TAU);g.stroke();diamond(0,0,rad*.32,'#ffd9c0');g.restore()}}
  grain(.07);hint('TAP TO SKIP',seg(t,.5,.8)*out,0);g.globalAlpha=1}

/* blood (or ink, ichor, dust) bursting out of the cut on a kill; drops hit the frozen frame, stick, and run */
function finBlood(o,dt,px,py,ux,uy,nx,ny,r){const C=o.d.blood||['#5e0409','#a10d16','#d6202a'];o.bl=o.bl||[];o.st=o.st||[];
  if(!o.blBurst){o.blBurst=1;for(let i=0;i<70;i++){const s=(Math.random()-.5)*r*.5,side=Math.random()<.5?1:-1,sp=r*(.4+Math.random()*1.6);
    o.bl.push({x:px+ux*s,y:py+uy*s,vx:nx*side*sp+ux*(Math.random()-.5)*sp*.6,vy:ny*side*sp-r*.5*Math.random(),l:.5+Math.random()*.7,w:2+Math.random()*r*.012,c:C[i%3]})}}
  if(dt>0&&o.t<1.1)for(let i=0;i<2;i++){const s=(Math.random()-.5)*r*.6;o.bl.push({x:px+ux*s,y:py+uy*s,vx:(Math.random()-.5)*r*.3,vy:-r*.25*Math.random(),l:.4,w:1.5+Math.random()*3,c:C[1+(i&1)]})}
  for(const b of o.bl){b.l-=dt;b.vy+=r*2.2*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.l<=0&&o.st.length<90){o.st.push({x:b.x,y:b.y,w:b.w*1.6,run:0,max:r*(.02+Math.random()*.09),c:b.c})}}
  o.bl=o.bl.filter(b=>b.l>0);
  g.save();for(const s of o.st){s.run=Math.min(s.max,s.run+dt*r*.05);g.fillStyle=s.c;g.globalAlpha=.92;g.beginPath();g.arc(s.x,s.y,s.w,0,TAU);g.fill();g.fillRect(s.x-s.w*.35,s.y,s.w*.7,s.run);g.beginPath();g.arc(s.x,s.y+s.run,s.w*.42,0,TAU);g.fill()}
  for(const b of o.bl){g.globalAlpha=Math.min(1,b.l*3);g.strokeStyle=b.c;g.lineWidth=b.w;g.lineCap='round';g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx*.025,b.y-b.vy*.025);g.stroke()}
  g.restore()}

/* =========================================================================================
   3. ACT TITLE CARD
   ========================================================================================= */
function act(d,done){if(ASC.cx.off){done&&done();return}const n=seen('act'+d.n),f=fast();const L=d.replay||f||n?2.4:4.2;
  start({kind:'act',hold:1,d,L,done,doneAt:.5,out:.55,beats:[L*.4],mo:[],init(o){o.layer=bgLayer(d.bg,W*1.14,H*1.14,Math.min(DPR,1.5));o.lw=W;o.lh=H;sfx('page')},
    resize(o){o.layer=bgLayer(d.bg,W*1.14,H*1.14,Math.min(DPR,1.5))},free(o){if(o.layer)o.layer.width=o.layer.height=0},draw:drawAct})}
function drawAct(o,dt){const d=o.d,t=o.t,L=o.L,r=R(),p=t/L;
  const out=clamp((L-t)/.55,0,1);
  g.globalAlpha=out;g.fillStyle='#000';g.fillRect(0,0,W,H);
  // the place, painted in with an ink wipe from the left
  const wk=ez(seg(t,.05,L*.42));if(wk>0&&o.layer){g.save();g.beginPath();const edge=-W*.15+wk*W*1.35;g.moveTo(-10,-10);for(let i=0;i<=24;i++){const y=i/24*H,j=Math.sin(i*1.9+3)*W*.035+Math.sin(i*4.3)*W*.015;g.lineTo(edge+j-(i%2)*W*.01,y)}g.lineTo(-10,H+10);g.closePath();g.clip();
    const s=1.08-.08*sm(p),dx=-W*.07+W*.05*p,dy=-H*.07+H*.02*p;g.translate(W/2,H/2);g.scale(s,s);g.translate(-W/2+dx,-H/2+dy);g.drawImage(o.layer,0,0,W*1.14,H*1.14);g.restore();
    // colour grade: deep shadows, a warm band of light
    g.save();g.globalAlpha=out*.6;let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(4,6,12,.7)');gr.addColorStop(.38,'rgba(4,6,12,0)');gr.addColorStop(.62,'rgba(4,6,12,.3)');gr.addColorStop(1,'rgba(4,6,12,.9)');g.fillStyle=gr;g.fillRect(0,0,W,H);
    g.globalCompositeOperation='lighter';g.globalAlpha=out*.3*wk;const lx=W*(-.3+p*1.4);gr=g.createLinearGradient(lx-W*.25,0,lx+W*.25,H*.4);gr.addColorStop(0,'rgba(255,210,140,0)');gr.addColorStop(.5,'rgba(255,210,140,.8)');gr.addColorStop(1,'rgba(255,210,140,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();
    vignette(.6*out)}
  // dust in the light
  emberTick(o.mo,dt,40,0,W,H*.9,['#ffe6b8','#fff4dc','#d8c4a0'],null);emberDraw(o.mo,out*.55*wk);
  const bh=bars(out,Math.min(H*.1,70));
  // ACT  /  numeral  /  name
  const cy=H*(W>H*1.1?.5:.47),fsN=fitFont(String(d.num),600,Math.round(clamp(r*.24,64,160)),SERIF,W*.78);{const k=ez(seg(t,.3,1));if(k>0){g.save();g.globalAlpha=out*k*.75;const pg=g.createRadialGradient(W/2,cy,0,W/2,cy,Math.max(W*.55,fsN*2.2));pg.addColorStop(0,'rgba(4,4,8,.8)');pg.addColorStop(.6,'rgba(4,4,8,.35)');pg.addColorStop(1,'rgba(4,4,8,0)');g.fillStyle=pg;g.fillRect(0,0,W,H);g.restore()}}g.save();g.textAlign='center';g.textBaseline='alphabetic';
  {const k=ez(seg(t,.35,.9));g.globalAlpha=out*k;g.font=`600 ${Math.round(clamp(r*.04,13,18))}px ${COND}`;spacing(Math.round(6+k*6));g.fillStyle='#d9bd85';g.fillText(d.label||'ACT',W/2,cy-fsN*.92);spacing(0);
    if(d.top){g.globalAlpha=out*k*.85;g.font=`italic 400 ${Math.round(clamp(r*.036,13,17))}px ${SERIF}`;g.fillStyle='#bfae8a';g.fillText(d.top,W/2,cy-fsN*.92-Math.round(clamp(r*.05,20,30)))}}
  {const k=ez(seg(t,.45,1.15));if(k>0){g.globalAlpha=out*k;g.font=`600 ${fsN}px ${SERIF}`;spacing(Math.round(fsN*.04));const y=cy+(1-k)*fsN*.18;
    g.save();g.shadowColor='rgba(255,190,90,.45)';g.shadowBlur=30*k;goldText(d.num,W/2,y,fsN,{lw:fsN*.06});g.restore();spacing(0);
    const lw=Math.min(W*.4,280)*ez(seg(t,.8,1.5));rule(W/2,y+18,lw,'#e8b866',out);diamond(W/2,y+18.5,5,'#ffe2a8')}}
  {const k=ez(seg(t,.9,1.6));if(k>0){g.globalAlpha=out*k;const fs=fitFont(d.name,400,Math.round(clamp(r*.075,22,44)),SERIF,W*.86);g.font=`italic 400 ${fs}px ${SERIF}`;spacing(Math.round((1-k)*10));g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.6)';const y=cy+18+fs*1.45;g.strokeText(d.name,W/2,y);g.fillStyle='#f3e8d0';g.fillText(d.name,W/2,y);spacing(0)}}
  {const k=ez(seg(t,1.3,1.9));if(k>0&&d.sub){g.globalAlpha=out*k*.8;g.font=`500 ${Math.round(clamp(r*.032,12,15))}px ${COND}`;spacing(3);g.fillStyle='#bfae8a';g.fillText(d.sub.toUpperCase(),W/2,H-bh-Math.max(18,H*.05));spacing(0)}}
  g.restore();grain(.07*out);hint('TAP TO SKIP',out*seg(t,.6,1),bh);g.globalAlpha=1}

/* =========================================================================================
   4. LOW HEALTH (visual only, drawn into the game's own canvas by the engine)
   ========================================================================================= */
const LOW={armed:true,t0:-9,ck:null,cw:0,chh:0};
function crackSet(w,h){const r=rng(4242),out=[],m=Math.min(w,h),starts=[[0,0],[w,0],[0,h],[w,h],[w*.5,0],[0,h*.5],[w,h*.45],[w*.3,h],[w*.75,h],[w*.18,0]];
  for(const s of starts){let x=s[0],y=s[1],an=Math.atan2(h/2-y,w/2-x)+(r()-.5)*.8;const pts=[[x,y]],steps=10+((r()*8)|0);
    for(let i=0;i<steps;i++){an+=(r()-.5)*.9;const l=m*(.012+r()*.016);x+=Math.cos(an)*l;y+=Math.sin(an)*l;pts.push([x,y]);
      if(r()<.22){let bx=x,by=y,ba=an+(r()<.5?-1:1)*(.6+r()*.6);const br=[[bx,by]];for(let j=0;j<3+((r()*3)|0);j++){ba+=(r()-.5)*.8;const l2=m*(.01+r()*.012);bx+=Math.cos(ba)*l2;by+=Math.sin(ba)*l2;br.push([bx,by])}out.push({pts:br,at:i/steps})}}
    out.push({pts,at:0})}
  return out}
function low(gx,w,h,f){if(!gx||!(w>0))return;const now=performance.now()/1000;
  if(!(f>0)){LOW.armed=true;return}
  if(f>.4)LOW.armed=true;
  if(f<.3&&LOW.armed){LOW.armed=false;LOW.t0=now;vib([25,70,25])}
  const on=now-LOW.t0;if(f>=.3&&on>1)return;
  const sev=clamp((.3-f)/.24,0,1),sv=Math.max(sev,f<.3?.15:0);
  if(!LOW.ck||LOW.cw!==w||LOW.chh!==h){LOW.ck=crackSet(w,h);LOW.cw=w;LOW.chh=h}
  const per=1.05-.45*sev,ph=(now%per)/per,sq=x=>x*x,beat=Math.exp(-sq(ph/.055))+Math.exp(-sq((1-ph)/.055))+.6*Math.exp(-sq((ph-.19)/.055));
  gx.save();
  // colour drains away
  if(f<.3){gx.globalCompositeOperation='saturation';gx.fillStyle=`rgba(128,128,128,${(.3+.55*sv)})`;gx.fillRect(0,0,w,h);gx.globalCompositeOperation='source-over'}
  // heartbeat red at the edges
  const big=Math.hypot(w,h)*.55,gr=gx.createRadialGradient(w/2,h/2,Math.min(w,h)*(.42-.08*beat),w/2,h/2,big);gr.addColorStop(0,'rgba(120,0,14,0)');gr.addColorStop(.7,`rgba(120,0,14,${(.18+.25*sv)*(f<.3?1:0)+.22*beat*sv})`);gr.addColorStop(1,`rgba(40,0,6,${(.55+.3*sv)*(f<.3?1:0)})`);gx.fillStyle=gr;gx.fillRect(0,0,w,h);
  // cracks creep in from the edges as health falls
  if(f<.3){const reach=.3+.7*sv;gx.lineCap='round';gx.lineJoin='round';
    for(const c of LOW.ck){if(c.at>reach)continue;const n=Math.max(2,Math.round(c.pts.length*clamp((reach-c.at)/(1-c.at||1),0,1)));
      gx.beginPath();gx.moveTo(c.pts[0][0],c.pts[0][1]);for(let i=1;i<n;i++)gx.lineTo(c.pts[i][0],c.pts[i][1]);
      gx.strokeStyle='rgba(10,0,3,.75)';gx.lineWidth=c.at?1.8:3.4;gx.stroke();
      gx.globalCompositeOperation='lighter';gx.strokeStyle=`rgba(255,40,60,${.18+.45*beat})`;gx.lineWidth=c.at?.8:1.2;gx.stroke();gx.globalCompositeOperation='source-over'}}
  // the moment it starts: a red ring closes in and a flash
  if(on<1){const k=on/1;gx.globalCompositeOperation='lighter';gx.globalAlpha=(1-k)*.35;gx.fillStyle='#ff2030';gx.fillRect(0,0,w,h);
    gx.globalAlpha=(1-k)*.9;gx.strokeStyle='#ff4050';gx.lineWidth=14*(1-k)+2;gx.beginPath();gx.arc(w/2,h/2,Math.hypot(w,h)*.6*(1-ez(k))+Math.min(w,h)*.12,0,TAU);gx.stroke();gx.globalAlpha=1}
  gx.restore()}

/* =========================================================================================
   5. COMIC PANELS
   step format in a story file: {"panel":[{"bg":"room","who":"me","side":"r","cap":"...","say":"...","fx":"glow"}, ...]}
   more keys (camera, ink shapes, sound words): see the panel kit below.
   shot: wide (no one in it) is the default when there is no "who".
   ========================================================================================= */
function panels(list,done){list=(Array.isArray(list)?list:[]).slice(0,3).filter(Boolean);if(ASC.cx.off||!list.length){done&&done();return}
  start({kind:'panel',hold:1,list,done,doneAt:.38,L:null,shown:0,ts:[],lay:null,init(o){for(const p of o.list)p._hit=0;o.lay=panelLayout(o.list.length);o.ts[0]=.25;o.shown=1;sfx('page')},resize(o){o.lay=panelLayout(o.list.length);for(const p of o.list)p._c=null},
    free(o){for(const p of o.list){if(p._c)p._c.width=p._c.height=0;p._c=null}},tap:panelTap,draw:drawPanels})}
function panelTap(o){if(o.L!=null)return;const i=o.shown-1,age=o.t-(o.ts[i]||0);
  if(age<.5){o.ts[i]=o.t-.5;return}
  if(o.shown<o.list.length){o.ts[o.shown]=o.t;o.shown++;sfx('page');return}
  o.L=o.t+.38;sfx('ui')}
/* panels: stacked rows on a tall screen, columns on a wide one, with slanted gutters like a comic page */
function panelLayout(n){const m=clamp(R()*.035,10,22),gut=clamp(R()*.018,6,12),land=W>H*1.05;const x0=m,y0=m+(land?0:H*.04),x1=W-m,y1=H-m-(land?0:H*.04);const out=[];
  const sl=land?(x1-x0)*.04:(y1-y0)*.035;
  for(let i=0;i<n;i++){
    if(land){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,ta=i?a+gut/2+(i%2?sl:-sl):a,ba=i?a+gut/2-(i%2?sl:-sl):a,tb=i<n-1?b-gut/2+((i+1)%2?sl:-sl):b,bb=i<n-1?b-gut/2-((i+1)%2?sl:-sl):b;out.push([[ta,y0],[tb,y0],[bb,y1],[ba,y1]])}
    else{const a=y0+(y1-y0)*i/n,b=y0+(y1-y0)*(i+1)/n,la=i?a+gut/2+(i%2?sl:-sl):a,ra=i?a+gut/2-(i%2?sl:-sl):a,lb=i<n-1?b-gut/2+((i+1)%2?sl:-sl):b,rb=i<n-1?b-gut/2-((i+1)%2?sl:-sl):b;out.push([[x0,la],[x1,ra],[x1,rb],[x0,lb]])}}
  return out.map(q=>{const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);return{q,x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)}})}
let _dots=null;function dots(){if(!_dots){const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,8,8);x.fillStyle='#000';x.beginPath();x.arc(4,4,1.5,0,TAU);x.fill();_dots=g.createPattern(c,'repeat')}return _dots}
function panelArt(p,b){if(p._c&&p._cw===b.w&&p._ch===b.h)return p._c;const dpr=Math.min(DPR,1.5),c=bgLayer(p.bg,b.w*1.1,b.h*1.1,dpr),x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
  // a printed, painted look: warm tone, dots in the shadows, deep edges
  x.globalCompositeOperation='soft-light';x.fillStyle='rgba(255,200,140,.55)';x.fillRect(0,0,b.w*1.1,b.h*1.1);
  const GR={dark:['multiply','rgba(70,62,78,.75)'],storm:['multiply','rgba(70,92,115,.85)'],night:['multiply','rgba(45,55,90,.8)'],gold:['soft-light','rgba(255,170,60,.85)'],cold:['multiply','rgba(130,160,190,.7)'],blood:['multiply','rgba(150,45,45,.6)']}[p.grade];
  if(GR){x.globalCompositeOperation=GR[0];x.fillStyle=GR[1];x.fillRect(0,0,b.w*1.1,b.h*1.1)}
  x.globalCompositeOperation='multiply';x.globalAlpha=.16;x.fillStyle=dots();x.fillRect(0,0,b.w*1.1,b.h*1.1);x.globalAlpha=1;
  const gr=x.createRadialGradient(b.w*.55,b.h*.5,Math.min(b.w,b.h)*.2,b.w*.55,b.h*.5,Math.hypot(b.w,b.h)*.7);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(10,6,4,.75)');x.globalCompositeOperation='source-over';x.fillStyle=gr;x.fillRect(0,0,b.w*1.1,b.h*1.1);
  p._c=c;p._cw=b.w;p._ch=b.h;return c}
function drawPanels(o,dt){const t=o.t,r=R(),out=o.L!=null?clamp((o.L-t)/.38,0,1):1,inA=ez(t/.3),A=Math.min(inA,out);
  g.globalAlpha=A;g.fillStyle='#0b0908';g.fillRect(0,0,W,H);
  // paper behind the panels
  g.fillStyle='#e6dcc5';g.globalAlpha=A*.06;g.fillRect(0,0,W,H);g.globalAlpha=A;
  for(let i=0;i<o.shown;i++){const p=o.list[i],b=o.lay[i];if(!b)continue;const age=t-(o.ts[i]||0),k=ez(age/.5);if(k<=0)continue;
    const dir=i%2?1:-1,ox=(1-k)*b.w*.06*dir,oy=(1-k)*12,sc=1+(1-k)*.05;
    g.save();g.globalAlpha=A*Math.min(1,k*1.6);g.translate(b.x+b.w/2+ox,b.y+b.h/2+oy);g.scale(sc,sc);g.translate(-(b.x+b.w/2),-(b.y+b.h/2));
    const path=()=>{g.beginPath();g.moveTo(b.q[0][0],b.q[0][1]);for(let j=1;j<4;j++)g.lineTo(b.q[j][0],b.q[j][1]);g.closePath()};
    // shadow under the panel
    g.save();g.translate(5,6);path();g.fillStyle='rgba(0,0,0,.5)';g.fill();g.restore();
    path();g.save();g.clip();
    const cm=camOf(p,age),pcx=b.x+b.w/2,pcy=b.y+b.h/2;g.save();g.translate(pcx+cm.sx,pcy+cm.sy+cm.dy*b.h);g.rotate(cm.rot);g.scale(cm.z*(cm.rot?1.08:1),cm.z*(cm.rot?1.08:1));g.translate(-pcx,-pcy);
    const art=panelArt(p,b),drift=age*b.w*.006,z=p.zoom||[1,1.3,1.15][i%3],fx=[.5,.25,.75][i%3],aw=b.w*1.1*z,ah=b.h*1.1*z;g.drawImage(art,b.x-(aw-b.w)*fx-drift,b.y-(ah-b.h)*.4,aw,ah);
    for(const f of fxList(p))if(f!=='blood')panelFx(p,b,age,f);
    panelFoe(p,b,age);if(fxList(p).includes('blood'))panelFx(p,b,age,'blood');
    g.restore();if(age>=0&&!p._hit){p._hit=1;revealHit(p)}
    // people
    const who=p.who?[p.who]:[],two=p.L&&p.R;
    if(two){panelPerson(p.L,b,'l',age,false);panelPerson(p.R,b,'r',age,true)}
    else if(who.length)panelPerson(p.who,b,p.side||'c',age,p.side==='r',p);
    if(p.item)panelItem(p,b,age);
    // ink speed lines for action panels
    if(fxList(p).includes('lines')){g.save();g.globalAlpha=.5;g.strokeStyle='#0a0606';const cx=b.x+b.w/2,cy=b.y+b.h/2;for(let j=0;j<40;j++){const an=j/40*TAU,r0=Math.max(b.w,b.h)*.42,r1=Math.max(b.w,b.h)*.9;g.lineWidth=1+(j%3);g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);g.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);g.stroke()}g.restore()}
    if(p.cam==='shake'&&age<.3){g.fillStyle=`rgba(255,250,240,${.75*(1-age/.3)})`;g.fillRect(b.x-20,b.y-20,b.w+40,b.h+40)}
    g.restore();
    // ink border
    path();g.lineJoin='miter';g.lineWidth=clamp(r*.008,3,5);g.strokeStyle='#0a0706';g.stroke();g.lineWidth=1;g.strokeStyle='rgba(255,240,215,.25)';g.stroke();
    // words
    if(p.cap)caption(p.cap,b,age,i);
    if(p.say)bubble(p.say,b,age,p.side==='l'?'l':p.L&&p.R?'r':p.side==='r'?'r':'c');
    g.restore()}
  // sound words last, so a later panel never covers them
  for(let i=0;i<o.shown;i++){const p=o.list[i],b=o.lay[i];if(!b||!p.sfxw)continue;const age=t-(o.ts[i]||0);if(age<=0)continue;g.save();g.globalAlpha=A;sfxWord(p,b,age,i);g.restore()}
  grain(.08*A);
  const all=o.shown>=o.list.length&&t-(o.ts[o.shown-1]||0)>.6;
  {g.save();g.globalAlpha=A*(.5+.3*Math.sin(TT*4));g.fillStyle='#f3e8d0';const x=W-22,y=H-20;g.beginPath();g.moveTo(x-7,y-6);g.lineTo(x+3,y);g.lineTo(x-7,y+6);g.closePath();g.fill();g.font=`600 12px ${COND}`;g.textAlign='right';spacing(2);g.fillText(all?'TAP':'NEXT',x-12,y+4);spacing(0);g.restore()}
  g.globalAlpha=1}
function panelPerson(id,b,side,age,flip,p){const im=portrait(id);if(!im)return;
  // keep the whole head inside the panel, never stretch, never mirror (a mirrored face reads as a different, lopsided face),
  // and never blow the painting up past about 1.6x its own pixels
  const sz=Math.min(b.h*.96,b.w*(side==='c'?.8:.56),(im.width||576)/Math.max(1,DPR)*1.6),cx=side==='l'?b.x+b.w*.27:side==='r'?b.x+b.w*.73:b.x+b.w*.5,bottom=b.y+b.h+(1-ez(age/.6))*sz*.05;
  g.save();g.imageSmoothingEnabled=true;try{g.imageSmoothingQuality='high'}catch(e){}g.translate(Math.round(cx),Math.round(bottom));if(p&&p.move)moveOf(p.move,age,sz);g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetX=0;g.shadowOffsetY=0;g.shadowBlur=Math.round(sz*.05);g.drawImage(im,-sz/2,-sz,sz,sz);g.restore()}
/* gift reactions (Dec 2026): a person can move in a panel, and a panel can show an item.
     move: "bounce" hops for joy | "shake" trembles | "faint" tips over and drops | "zoom" pops up big
     item: {icon (a Path2D from ASC.gi.p2d), col}, ix / iy: where it floats (0..1 inside the panel) */
function moveOf(m,age,sz){if(m==='bounce'){const h=Math.abs(Math.sin(age*8.5))*sz*.08*Math.max(.35,1-age/3),sq=1+Math.max(0,Math.cos(age*17))*.035;g.translate(0,-h);g.scale(1/sq,sq)}
  else if(m==='shake'){const s=sz*.018*(.55+.45*Math.max(0,1-age/2.5));g.translate(Math.sin(age*63)*s,Math.cos(age*51)*s*.5)}
  else if(m==='faint'){const k=sm((age-.55)/.7);g.rotate(k*1.25);g.translate(0,k*sz*.22)}
  else if(m==='zoom'){const k=back(age/.45);g.scale(.8+.2*k+.06*Math.sin(age*3),.8+.2*k+.06*Math.sin(age*3))}}
function panelItem(p,b,age){const it=p.item,m=Math.min(b.w,b.h),s=m*.34*back(seg(age,.15,.55)),x=b.x+b.w*(p.ix!=null?+p.ix:.72),y=b.y+b.h*(p.iy!=null?+p.iy:.46)+Math.sin(age*2.4)*m*.015;if(s<=1)return;const col=it.col||'#ffd36a';
  g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(age*.5);for(let i=0;i<12;i++){g.rotate(TAU/12);const gr=g.createLinearGradient(0,0,s*1.5,0);gr.addColorStop(0,rgba(col,.55));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(s*1.5,-s*.09);g.lineTo(s*1.5,s*.09);g.closePath();g.fill()}g.restore();
  glowDot(x,y,s*.2,col,.7);
  if(it.icon){g.save();g.translate(x-s/2,y-s/2);g.scale(s/512,s/512);g.lineJoin='round';g.lineWidth=40;g.strokeStyle='rgba(0,0,0,.9)';g.stroke(it.icon);g.fillStyle=col;g.fill(it.icon);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.25*Math.sin(age*5);g.fillStyle='#ffffff';g.fill(it.icon);g.restore()}
  else diamond(x,y,s*.3,col)}
function heart(x,y,s){g.beginPath();g.moveTo(x,y+s*.35);g.bezierCurveTo(x-s*.9,y-s*.25,x-s*.35,y-s*.95,x,y-s*.35);g.bezierCurveTo(x+s*.35,y-s*.95,x+s*.9,y-s*.25,x,y+s*.35);g.fill()}
function panelFx(p,b,age,fx){if(!fx)return;if(!/^(glow|light|dust|sea|white)$/.test(fx)){panelFx2(fx,p,b,age);return}g.save();
  if(fx==='glow'){g.globalCompositeOperation='lighter';const pul=.75+.25*Math.sin(TT*2.3),gr=g.createRadialGradient(b.x+b.w*.5,b.y+b.h*.45,0,b.x+b.w*.5,b.y+b.h*.45,Math.max(b.w,b.h)*.7);gr.addColorStop(0,`rgba(255,170,70,${.32*pul})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
    const r=rng(5);for(let i=0;i<14;i++){const x=b.x+r()*b.w,y=b.y+r()*b.h*.7;g.globalAlpha=.4+.3*Math.sin(TT*3+i);g.fillStyle='#ffcf7a';g.beginPath();g.arc(x,y,2+r()*3,0,TAU);g.fill();g.globalAlpha*=.25;g.beginPath();g.arc(x,y,12+r()*10,0,TAU);g.fill()}}
  else if(fx==='light'){g.globalCompositeOperation='lighter';const k=ez(age/.8),x=b.x+b.w*.5;const gr=g.createLinearGradient(x-b.w*.2,0,x+b.w*.2,0);gr.addColorStop(0,'rgba(220,240,255,0)');gr.addColorStop(.5,`rgba(235,248,255,${.75*k})`);gr.addColorStop(1,'rgba(220,240,255,0)');g.fillStyle=gr;g.fillRect(x-b.w*.2,b.y,b.w*.4,b.h);
    const gr2=g.createRadialGradient(x,b.y+b.h*.5,0,x,b.y+b.h*.5,Math.max(b.w,b.h)*.6);gr2.addColorStop(0,`rgba(230,246,255,${.4*k})`);gr2.addColorStop(1,'rgba(230,246,255,0)');g.fillStyle=gr2;g.fillRect(b.x,b.y,b.w,b.h)}
  else if(fx==='dust'){const k=ez(age/1.2);g.fillStyle=`rgba(20,14,10,${.45*k})`;g.fillRect(b.x,b.y,b.w,b.h);const r=rng(11);for(let i=0;i<70;i++){const x=b.x+r()*b.w,sp=40+r()*120,y=b.y+((r()*b.h+age*sp)%b.h),s=1+r()*3.5;g.fillStyle=i%5?'rgba(150,130,110,.8)':'rgba(60,45,35,.9)';g.fillRect(x,y,s,s*(1.2+r()))}
    for(let i=0;i<5;i++){const x=b.x+r()*b.w,y=b.y-40+((age*(160+r()*90)+r()*b.h)%(b.h+80)),s=6+r()*14;g.fillStyle='#2a2018';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*.4);g.lineTo(x+s*.3,y+s);g.closePath();g.fill()}}
  else if(fx==='sea'){g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const y=b.y+b.h*(.55+i/22*.45),x=b.x+((i*97+age*30*(i%3+1))%b.w);g.globalAlpha=.25+.25*Math.sin(TT*2+i);g.fillStyle='#ffd9a0';g.fillRect(x,y,b.w*.08*(1+i%3),1.5)}}
  else if(fx==='white'){g.globalCompositeOperation='lighter';const k=ez(age/1);const gr=g.createRadialGradient(b.x+b.w*.5,b.y+b.h*.4,0,b.x+b.w*.5,b.y+b.h*.4,Math.max(b.w,b.h)*.6);gr.addColorStop(0,`rgba(255,255,255,${.35*k})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h)}
  g.restore()}
/* ---- panel kit (Dec 2026): camera moves, ink silhouettes, more effects and sound words.
   Extra keys on a panel (all optional):
     cam:  "in" slow push in | "out" slow pull back | "up" / "down" slow tilt | "shake" hits on reveal (flash, slam, buzz)
     tilt: a Dutch angle in degrees (about -8 to 8)
     foe:  an ink shape drawn into the scene: giant, wave, gate, rubble, scale, hollow, taker, fleet, chains, ghost
           fpos: where it stands (0 left .. 1 right, default .5), col: its rim light colour, beam: words carved on a scale beam
     fx:   one name or a list: glow light dust sea white lines + seam rain blood sparks burst ash gold fish confetti hearts stars
           (seam: sx; blood: bx, by; sparks and burst: px, py, all 0..1 inside the panel)
     grade: colour the painting: dark, storm, night, gold, cold, blood
     sfxw: a big sound word ("BOOM") that breaks the panel border; sfxc: its colour
   Shots follow the usual manhwa beat: wide (establish) -> close (reaction) -> impact or a quiet beat. */
const fxList=p=>[].concat(p.fx||[]);
function camOf(p,age){const c={z:1,dx:0,dy:0,rot:(+p.tilt||0)*Math.PI/180,sx:0,sy:0};const k=sm(age/4.5);
  if(p.cam==='in')c.z=1+.14*k;else if(p.cam==='out')c.z=1.14-.14*k;else if(p.cam==='up')c.dy=.05*(1-k);else if(p.cam==='down')c.dy=-.05*(1-k);
  if(p.cam==='shake'){const s=Math.max(0,1-age/.55);c.sx=Math.sin(age*90)*14*s*s;c.sy=Math.cos(age*77)*10*s*s;c.z=1.06-.06*ez(age/.5)}
  return c}
function revealHit(p){if(p.cam==='shake'){sfx('slam');vib([25,20,60])}else if(fxList(p).includes('blood')){sfx('explode');vib(50)}}
let RIMD=null;/* light side for the next ink shapes: [x0,y0,x1,y1], brightest at the first point */
function inkFill(path,top,bot,rim,y0,y1,blur){blur=blur||16;g.save();path();const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fill();
  if(rim){g.save();path();g.clip();g.globalCompositeOperation='lighter';const d=RIMD||[0,y0,0,y0+(y1-y0)*.8],rg=g.createLinearGradient(d[0],d[1],d[2],d[3]);rg.addColorStop(0,rgba(rim,.5));rg.addColorStop(1,rgba(rim,.02));g.strokeStyle=rg;g.globalAlpha*=.24;for(let q=0;q<7;q++){g.lineWidth=Math.max(1.5,blur*1.1*(1-q/7));path();g.stroke()}g.restore();
    g.globalCompositeOperation='lighter';g.strokeStyle=rgba(rim,.08);g.lineWidth=1;path();g.stroke()}g.restore()}
function glowDot(x,y,r,col,a){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,r*4);gr.addColorStop(0,rgba(col,a));gr.addColorStop(.25,rgba(col,a*.45));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r*4,0,TAU);g.fill();g.fillStyle=rgba('#ffffff',a);g.beginPath();g.arc(x,y,r*.6,0,TAU);g.fill();g.restore()}
function tinyMan(x,y,h,pose){g.save();g.fillStyle='#050405';g.strokeStyle='#050405';g.translate(x,y);const s=h/100;g.scale(s,s);g.beginPath();
  g.arc(0,-88,9,0,TAU);g.fill();g.beginPath();g.moveTo(-14,-76);g.lineTo(14,-76);g.lineTo(17,-36);g.lineTo(pose?34:24,0);g.lineTo(pose?20:8,0);g.lineTo(0,-30);g.lineTo(pose?-20:-8,0);g.lineTo(pose?-34:-24,0);g.lineTo(-17,-36);g.closePath();g.fill();
  g.lineWidth=8;g.lineCap='round';g.beginPath();if(pose){g.moveTo(-12,-70);g.lineTo(-48,-80);g.moveTo(12,-70);g.lineTo(48,-80)}else{g.moveTo(-14,-72);g.lineTo(-20,-38);g.moveTo(14,-72);g.lineTo(20,-38)}g.stroke();g.restore()}
function stoneFace(fx,fy,fr,lit,rot){g.save();g.translate(fx,fy);g.rotate(rot);const gr=g.createRadialGradient(-fr*.3,-fr*.4,fr*.1,0,0,fr*1.1);gr.addColorStop(0,'#8c8172');gr.addColorStop(1,'#2c2620');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,fr*.78,fr,0,0,TAU);g.fill();
  g.fillStyle='#120e0b';g.beginPath();g.ellipse(-fr*.3,-fr*.18,fr*.17,fr*.11,-.2,0,TAU);g.ellipse(fr*.3,-fr*.18,fr*.17,fr*.11,.2,0,TAU);g.fill();g.beginPath();g.ellipse(0,fr*.45,fr*.18,fr*.1,0,0,TAU);g.fill();
  g.strokeStyle='rgba(20,15,10,.8)';g.lineWidth=1;g.beginPath();g.moveTo(fr*.5,-fr*.7);g.lineTo(fr*.2,-fr*.2);g.lineTo(fr*.35,fr*.2);g.stroke();
  if(lit){glowDot(-fr*.3,-fr*.18,fr*.08,'#ffe7a0',.9);glowDot(fr*.3,-fr*.18,fr*.08,'#ffe7a0',.9)}g.restore()}
function panelFoe(p,b,age){const f=p.foe;if(!f)return;const X=u=>b.x+u*b.w,Y=v=>b.y+v*b.h,cx=X(p.fpos!=null?+p.fpos:.5),bot=b.y+b.h*1.02,rim=p.col||'#ffcc66',r=rng(23),m=Math.min(b.w,b.h);g.save();RIMD=null;
  if(f==='giant'){const Hh=Math.min(b.h*.8,b.w*1.1),Ww=Math.min(b.w*.7,Hh*.82),rise=(1-ez(age/1.2))*Hh*.08,by=bot+rise,breath=Math.sin(TT*1.6)*Hh*.006;
    const body=()=>{g.beginPath();g.moveTo(cx-Ww*.46,by);g.bezierCurveTo(cx-Ww*.58,by-Hh*.25,cx-Ww*.52,by-Hh*.5,cx-Ww*.47,by-Hh*.58);g.bezierCurveTo(cx-Ww*.42,by-Hh*.7,cx-Ww*.3,by-Hh*.74,cx-Ww*.15,by-Hh*.76);
      g.bezierCurveTo(cx-Ww*.17,by-Hh*.9-breath,cx-Ww*.08,by-Hh*.99,cx+Ww*.03,by-Hh*.98);g.bezierCurveTo(cx+Ww*.14,by-Hh*.97,cx+Ww*.19,by-Hh*.88,cx+Ww*.15,by-Hh*.76);
      g.bezierCurveTo(cx+Ww*.33,by-Hh*.75,cx+Ww*.46,by-Hh*.68,cx+Ww*.5,by-Hh*.55);g.bezierCurveTo(cx+Ww*.56,by-Hh*.4,cx+Ww*.6,by-Hh*.2,cx+Ww*.45,by);g.closePath()};
    const arm=s=>()=>{g.beginPath();g.moveTo(cx+s*Ww*.42,by-Hh*.66);g.bezierCurveTo(cx+s*Ww*.7,by-Hh*.6,cx+s*Ww*.74,by-Hh*.3,cx+s*Ww*.68,by-Hh*.1);g.lineTo(cx+s*Ww*.6,by-Hh*.04);g.lineTo(cx+s*Ww*.52,by-Hh*.1);g.bezierCurveTo(cx+s*Ww*.56,by-Hh*.3,cx+s*Ww*.5,by-Hh*.45,cx+s*Ww*.38,by-Hh*.5);g.closePath()};
    {const lx=X(p.sx!=null?+p.sx:.85),sd=lx>cx?1:-1;RIMD=[cx+sd*Ww*.6,by-Hh*.8,cx-sd*Ww*.15,by-Hh*.35]}for(const s of [-1,1])inkFill(arm(s),'#3c2c1a','#060504',rim,by-Hh,by,14);inkFill(body,'#45331e','#060504',rim,by-Hh,by,22);RIMD=null;
    g.save();body();g.clip();const lx=X(p.sx!=null?+p.sx:.85);const gl=g.createRadialGradient(lx,by-Hh*.6,0,lx,by-Hh*.6,Ww*.9);gl.addColorStop(0,'rgba(255,190,100,.42)');gl.addColorStop(.6,'rgba(255,170,80,.08)');gl.addColorStop(1,'rgba(255,200,110,0)');g.globalCompositeOperation='lighter';g.fillStyle=gl;g.fillRect(b.x,b.y,b.w,b.h);g.globalCompositeOperation='source-over';
      for(let i=0;i<7;i++){const fx=cx+(r()-.5)*Ww*.65,fy=by-Hh*(.15+r()*.5),fr=m*(.032+r()*.022);stoneFace(fx,fy,fr,i===2,(r()-.5)*.8)}
      for(let i=0;i<5;i++){g.fillStyle=`rgba(${40+r()*30|0},${30+r()*20|0},20,.9)`;const x=cx+(r()-.5)*Ww*.7,y=by-Hh*(.1+r()*.5),w=m*(.03+r()*.03);g.save();g.translate(x,y);g.rotate(r()-.5);g.fillRect(-w,-w*.45,w*2,w*.9);g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(-w,-w*.45,w*2,w*.9);g.restore()}
      g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const x=cx+(r()-.5)*Ww*.9,y0=by-Hh*(.3+r()*.62),l=Hh*(.05+r()*.12),w=1.5+r()*3;g.fillStyle=rgba(rim,.08+r()*.1);g.beginPath();g.moveTo(x-w,y0);g.lineTo(x+w,y0);g.lineTo(x+w*.5,y0+l);g.arc(x,y0+l,w*.9,0,Math.PI);g.closePath();g.fill()}g.restore();
    for(let i=0;i<8;i++){const s=r()<.5?-1:1,x=cx+s*Ww*(.58+r()*.1),y=by-Hh*.08+((age*(60+r()*80)+r()*200)%(Hh*.12));g.fillStyle=rgba(rim,.6);g.beginPath();g.ellipse(x,y,1.8,3.6,0,0,TAU);g.fill()}
    const ey=by-Hh*.87;glowDot(cx-Ww*.05,ey,m*.011,rim,.85+.15*Math.sin(TT*5));glowDot(cx+Ww*.07,ey+2,m*.011,rim,.85+.15*Math.sin(TT*5+1))}
  else if(f==='wave'){const rise=(1-ez(age/2.4))*b.h*.22,cr=Y(.04)+rise,shp=()=>{g.beginPath();g.moveTo(b.x-6,bot);g.lineTo(b.x-6,cr+b.h*.14);
      g.bezierCurveTo(X(.25),cr-b.h*.02,X(.6),cr-b.h*.06,X(.86),cr+b.h*.04);g.bezierCurveTo(X(1),cr+b.h*.12,X(.98),cr+b.h*.3,X(.84),cr+b.h*.3);g.bezierCurveTo(X(.78),cr+b.h*.3,X(.77),cr+b.h*.24,X(.82),cr+b.h*.2);
      g.bezierCurveTo(X(.86),cr+b.h*.4,X(.95),cr+b.h*.6,b.x+b.w+6,cr+b.h*.75);g.lineTo(b.x+b.w+6,bot);g.closePath()};
    inkFill(shp,'#4c6170','#06090c',p.col||'#b9d4e4',cr,bot,14);
    g.save();shp();g.clip();g.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const x=b.x+r()*b.w,y0=cr+b.h*(.1+r()*.5),l=b.h*(.1+r()*.25),sh=(age*(40+r()*40))%(b.h*.3);g.strokeStyle=`rgba(170,205,225,${.05+r()*.1})`;g.lineWidth=1+r()*2;g.beginPath();g.moveTo(x,y0+sh);g.quadraticCurveTo(x+6,y0+sh+l*.5,x,y0+sh+l);g.stroke()}g.restore();
    for(let i=0;i<80;i++){const u=r(),x=X(.05+u*.9),y=cr+b.h*(.02+Math.sin(u*3)*.03)+((age*(20+r()*50))%30)-r()*24;g.fillStyle=`rgba(235,245,250,${.35+r()*.5})`;g.beginPath();g.arc(x,y,.8+r()*2.4,0,TAU);g.fill()}
    g.fillStyle='#030304';g.beginPath();g.moveTo(b.x-4,bot);let x=b.x-4;while(x<b.x+b.w+4){const w=b.w*(.08+r()*.1),h=b.h*(.12+r()*.1);g.lineTo(x,bot-h);g.lineTo(x+w*.5,bot-h-b.h*.06);g.lineTo(x+w,bot-h);if(r()<.4){g.lineTo(x+w*.8,bot-h);g.lineTo(x+w*.8,bot-h-b.h*.06);g.lineTo(x+w*.9,bot-h-b.h*.06);g.lineTo(x+w*.9,bot-h)}x+=w}g.lineTo(b.x+b.w+4,bot);g.closePath();g.fill();
    for(let i=0;i<9;i++){g.fillStyle=`rgba(255,190,90,${.5+.3*Math.sin(TT*3+i)})`;g.fillRect(b.x+r()*b.w,bot-b.h*(.04+r()*.07),3,4)}}
  else if(f==='gate'){const lean=.045+.012*Math.sin(age*7)*Math.max(0,1-age/3),gx=cx,gw=b.w*.46,top=Y(.02),half=s=>()=>{g.beginPath();g.moveTo(gx+s*gw,bot);g.lineTo(gx+s*b.w*.035,bot);g.lineTo(gx+s*b.w*.02-s*b.h*lean,top+b.h*.03);g.lineTo(gx+s*gw-s*b.h*lean*1.4,top);g.closePath()};
    g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(gx-40,0,gx+40,0);gr.addColorStop(0,'rgba(255,210,150,0)');gr.addColorStop(.5,'rgba(255,225,180,.75)');gr.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=gr;g.fillRect(gx-40,b.y,80,b.h);g.restore();
    for(const s of [-1,1]){inkFill(half(s),'#3a2616','#0a0605',p.col||'#ffb066',top,bot,16);
      g.save();half(s)();g.clip();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;for(let k=1;k<6;k++){const x=gx+s*gw*k/6;g.beginPath();g.moveTo(x,top);g.lineTo(x-s*b.h*lean,bot);g.stroke()}
        for(let j=1;j<5;j++){const y=top+(bot-top)*j/5;g.fillStyle='#0d0a09';g.fillRect(b.x,y-6,b.w,12);g.fillStyle='rgba(255,170,100,.22)';g.fillRect(b.x,y-6,b.w,1.5);g.fillStyle='rgba(255,190,120,.5)';for(let k=0;k<7;k++){const x=gx+s*gw*(k+.5)/7;g.beginPath();g.arc(x,y,2.4,0,TAU);g.fill()}}g.restore()}
    g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,205,130,.85)';g.shadowColor='#ffb060';g.shadowBlur=12;g.lineWidth=1.6;g.beginPath();let px=gx+gw*.55,py=top+b.h*.08;g.moveTo(px,py);for(let i=0;i<7;i++){px+=(r()-.5)*b.w*.07;py+=b.h*.09;g.lineTo(px,py)}g.stroke();g.restore();
    tinyMan(gx,bot-b.h*.02,b.h*.34,1)}
  else if(f==='rubble'){const k=ez(age/.8);g.save();for(let i=0;i<10;i++){const x=b.x+r()*b.w,y=Y(.45+r()*.4),rr=m*(.12+r()*.2)*(.6+.4*k),a=.25+r()*.2;const gr=g.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,`rgba(120,100,80,${a})`);gr.addColorStop(1,'rgba(120,100,80,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y-age*6,rr,0,TAU);g.fill()}g.restore();
    const mound=()=>{g.beginPath();g.moveTo(b.x-6,bot);let x=b.x-6;while(x<b.x+b.w+6){const w=m*(.06+r()*.12);g.lineTo(x+w*.3,Y(.62+.25*Math.abs(Math.sin((x-b.x)/b.w*Math.PI*1.1))*(r()*.4+.6)-.12));x+=w}g.lineTo(b.x+b.w+6,bot);g.closePath()};
    inkFill(mound,'#2c2218','#060505',p.col||'#ffb066',Y(.5),bot,12);
    for(let i=0;i<14;i++){const x=b.x+r()*b.w,y=Y(.6+r()*.3),w=m*(.03+r()*.05),h=w*(.4+r()*.5);g.save();g.translate(x,y);g.rotate((r()-.5)*1.2);g.fillStyle='#16110d';g.fillRect(-w,-h,w*2,h*2);g.strokeStyle='rgba(255,180,110,.22)';g.strokeRect(-w,-h,w*2,h*2);g.restore()}
    for(let i=0;i<3;i++){const x=b.x+b.w*(.2+i*.3),y=Y(.55+r()*.15);g.save();g.translate(x,y);g.rotate((r()-.5)*1.4);g.fillStyle='#22160d';g.fillRect(-m*.2,-m*.018,m*.4,m*.036);g.fillStyle='rgba(255,190,120,.45)';g.beginPath();g.arc(-m*.15,0,2,0,TAU);g.arc(m*.15,0,2,0,TAU);g.fill();g.restore()}}
  else if(f==='scale'){const sway=Math.sin(TT*.6)*.012,col=p.col||'#ffcf6a',top=Y(.36),pw=b.w*.045;
    const base=()=>{g.beginPath();g.moveTo(cx-b.w*.28,bot);g.lineTo(cx-b.w*.24,bot-b.h*.05);g.lineTo(cx-b.w*.17,bot-b.h*.05);g.lineTo(cx-b.w*.14,bot-b.h*.1);g.lineTo(cx+b.w*.14,bot-b.h*.1);g.lineTo(cx+b.w*.17,bot-b.h*.05);g.lineTo(cx+b.w*.24,bot-b.h*.05);g.lineTo(cx+b.w*.28,bot);g.closePath()};
    const pil=()=>{g.beginPath();g.moveTo(cx-pw,bot-b.h*.1);g.lineTo(cx-pw*.6,top+8);g.lineTo(cx+pw*.6,top+8);g.lineTo(cx+pw,bot-b.h*.1);g.closePath()};
    inkFill(base,'#6a5026','#0d0905',col,bot-b.h*.1,bot,12);inkFill(pil,'#7a5c2a','#120c06',col,top,bot,16);
    for(let j=0;j<4;j++){const y=top+20+(bot-b.h*.1-top-20)*j/4;g.fillStyle='rgba(10,7,4,.85)';g.fillRect(cx-pw*1.1,y,pw*2.2,5);g.fillStyle=rgba(col,.35);g.fillRect(cx-pw*1.1,y,pw*2.2,1)}
    glowDot(cx,top-2,m*.016,col,.9);g.save();g.translate(cx,top);g.rotate(sway);const bw=b.w*.43,bh=Math.max(20,m*.08);
    for(const s of [-1,1]){const ax=s*bw*.9,py=b.h*.3;g.strokeStyle=rgba(col,.6);g.lineWidth=2;g.beginPath();g.moveTo(ax,bh*.4);g.lineTo(ax-b.w*.11,py);g.moveTo(ax,bh*.4);g.lineTo(ax,py);g.moveTo(ax,bh*.4);g.lineTo(ax+b.w*.11,py);g.stroke();
      const pan=()=>{g.beginPath();g.moveTo(ax-b.w*.14,py);g.lineTo(ax+b.w*.14,py);g.bezierCurveTo(ax+b.w*.12,py+b.h*.08,ax-b.w*.12,py+b.h*.08,ax-b.w*.14,py);g.closePath()};inkFill(pan,'#8a6a30','#140d05',col,py,py+b.h*.08,14)}
    const beam=()=>{g.beginPath();g.moveTo(-bw,-bh*.3);g.quadraticCurveTo(0,-bh*.9,bw,-bh*.3);g.lineTo(bw*1.03,bh*.5);g.lineTo(bw*.95,bh*.6);g.quadraticCurveTo(0,bh*.1,-bw*.95,bh*.6);g.lineTo(-bw*1.03,bh*.5);g.closePath()};inkFill(beam,'#c39a4a','#4a3412',col,-bh,bh,14);
    if(p.beam){g.save();const fs=Math.round(clamp(bh*.5,11,18));g.font=`800 ${fs}px ${SERIF}`;g.textAlign='center';g.textBaseline='middle';spacing(2);g.fillStyle=rgba(col,.55);g.fillText(p.beam,0,-bh*.1+1.2,bw*1.6);g.fillStyle='#160d04';g.fillText(p.beam,0,-bh*.1,bw*1.6);spacing(0);g.restore()}
    g.restore();tinyMan(cx-b.w*.36,bot-2,b.h*.1,0);tinyMan(cx+b.w*.38,bot-2,b.h*.09,0)}
  else if(f==='hollow'){g.save();for(let row=2;row>=0;row--){const n=6+row*3,sc=1-row*.22,a=.9-row*.25;for(let i=0;i<n;i++){const x=b.x+(i+.5+(r()-.5)*.7)/n*b.w,h=b.h*(.5+r()*.15)*sc,y=bot+b.h*.06*row-((age*(6+r()*10))%(b.h*.08)),w=h*.3,hr=w*.17,sway=Math.sin(TT*1.2+i*1.7)*w*.06;
      const ghost=()=>{g.beginPath();g.arc(x+sway,y-h+hr,hr,0,TAU);g.moveTo(x+sway-hr*1.1,y-h+hr*2.3);g.quadraticCurveTo(x-w*.55,y-h+hr*2.6,x-w*.48,y-h*.55);g.quadraticCurveTo(x-w*.6,y-h*.2,x-w*.3,y);
        for(let q=0;q<5;q++)g.lineTo(x-w*.3+w*.6*(q+.5)/5,y-h*.04*(q%2?2:0));g.lineTo(x+w*.3,y);g.quadraticCurveTo(x+w*.6,y-h*.2,x+w*.48,y-h*.55);g.quadraticCurveTo(x+w*.55,y-h+hr*2.6,x+sway+hr*1.1,y-h+hr*2.3);g.closePath()};
      g.save();g.globalAlpha*=a*(.75+.25*Math.sin(TT*1.5+i));g.shadowColor='rgba(150,150,160,.6)';g.shadowBlur=14;ghost();const gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,row?'#5e6068':'#9a9ca6');gr.addColorStop(1,'rgba(30,30,36,.2)');g.fillStyle=gr;g.fill();g.restore()}
      const fg=g.createLinearGradient(0,Y(.55),0,bot);fg.addColorStop(0,'rgba(60,60,68,0)');fg.addColorStop(1,'rgba(60,60,68,.35)');g.fillStyle=fg;g.fillRect(b.x,Y(.55),b.w,b.h*.47)}g.restore()}
  else if(f==='taker'){const k=ez(age/.3),drop=(1-k)*-b.h*.7,hx=X(.27),hy=Y(.8);
    const wreck=()=>{g.beginPath();g.moveTo(X(.34),Y(1.04)+drop);g.lineTo(X(.25),Y(.82)+drop);g.lineTo(X(.46),Y(.56)+drop);g.lineTo(X(.64),Y(.14)+drop);g.lineTo(X(.73),Y(-.04)+drop);g.lineTo(X(1.06),Y(.06)+drop);g.lineTo(X(1.02),Y(.3)+drop);g.lineTo(X(.85),Y(.38)+drop);g.lineTo(X(.66),Y(.72)+drop);g.lineTo(X(.6),Y(1.04)+drop);g.closePath()};
    RIMD=[X(.98),Y(.05),X(.5),Y(.7)];inkFill(wreck,'#5a473c','#0c0907',p.col||'#ff8a4a',Y(-.05),bot,20);RIMD=null;
    g.save();wreck();g.clip();g.translate(0,drop);for(let j=0;j<5;j++){const t0=.1+j*.18,x0=X(.28+t0*.42),y0=Y(.96-t0*.95),x1=x0+b.w*.36,y1=y0+b.h*.1;g.strokeStyle='rgba(0,0,0,.65)';g.lineWidth=4;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
      g.fillStyle='rgba(255,170,110,.5)';for(let q=0;q<6;q++){g.beginPath();g.arc(x0+(x1-x0)*q/5,y0+(y1-y0)*q/5-5,1.8,0,TAU);g.fill()}}
      const gxp=X(.87),gyp=Y(.17),gr0=m*.2;g.fillStyle='#140e0b';g.beginPath();for(let i=0;i<24;i++){const a=i/24*TAU+.2,rr=i%2?gr0:gr0*1.16;g.lineTo(gxp+Math.cos(a)*rr,gyp+Math.sin(a)*rr)}g.closePath();g.fill();g.strokeStyle='rgba(255,140,80,.4)';g.lineWidth=1.5;g.stroke();g.fillStyle='#2e2019';g.beginPath();g.arc(gxp,gyp,gr0*.38,0,TAU);g.fill();g.restore();
    g.save();g.strokeStyle='#1a1311';g.lineWidth=m*.03;g.lineCap='round';g.beginPath();g.moveTo(X(.68),Y(.68)+drop);g.lineTo(X(.8),Y(.82)+drop);g.lineTo(X(.78),Y(.97)+drop);g.stroke();g.restore();
    const pool=ez(Math.min(1,age/2.6));g.save();g.fillStyle='#4a0408';g.beginPath();g.ellipse(hx-b.w*.04*pool,hy+b.h*.02,b.w*(.05+.18*pool),b.h*(.02+.04*pool),-.04,0,TAU);g.fill();g.beginPath();g.ellipse(hx-b.w*.13*pool,hy+b.h*.04,b.w*.06*pool,b.h*.015*pool,.1,0,TAU);g.fill();g.fillStyle='rgba(255,150,150,.22)';g.beginPath();g.ellipse(hx-b.w*.08*pool,hy+b.h*.008,b.w*.07*pool,b.h*.007,0,0,TAU);g.fill();g.restore();
    g.save();g.translate(X(.04),Y(.86));g.rotate(-.22);g.fillStyle='#d8dfe4';g.beginPath();g.moveTo(0,-2.5);g.lineTo(b.w*.19,-2.2);g.lineTo(b.w*.19,2.2);g.lineTo(0,2.5);g.lineTo(-7,0);g.closePath();g.fill();g.fillStyle='#d4a640';g.fillRect(b.w*.19,-8,5,16);g.fillRect(b.w*.19+5,-2.5,14,5);g.restore();
    if(k<1){g.save();g.globalAlpha=.5*(1-k);g.strokeStyle='#fff';for(let i=0;i<10;i++){const x=X(.3+r()*.7);g.lineWidth=1+r()*3;g.beginPath();g.moveTo(x,Y(.1));g.lineTo(x,Y(-.5));g.stroke()}g.restore()}}
  else if(f==='fleet'){const hz=Y(.5),sky=g.createLinearGradient(0,b.y,0,hz);sky.addColorStop(0,'rgba(20,22,30,.55)');sky.addColorStop(1,'rgba(90,70,60,.35)');g.fillStyle=sky;g.fillRect(b.x,b.y,b.w,hz-b.y);
    const sea=g.createLinearGradient(0,hz,0,bot);sea.addColorStop(0,'#1d2630');sea.addColorStop(1,'#05070a');g.fillStyle=sea;g.fillRect(b.x,hz,b.w,bot-hz);
    g.save();g.globalCompositeOperation='lighter';for(let i=0;i<30;i++){g.fillStyle=`rgba(255,200,140,${.08+r()*.12})`;g.fillRect(b.x+r()*b.w,hz+r()*(bot-hz),b.w*(.03+r()*.08),1.2)}g.restore();
    for(let i=0;i<7;i++){const d=r(),s=m*(.05+.08*(1-d)),x=b.x+b.w*(.06+i*.14+(r()-.5)*.05),y=hz+s*.25+d*b.h*.05+Math.sin(TT*.8+i)*1.5;g.fillStyle=`rgba(5,5,7,${.65+.35*(1-d)})`;
      g.beginPath();g.moveTo(x-s,y-s*.25);g.lineTo(x+s,y-s*.25);g.lineTo(x+s*.75,y+s*.1);g.lineTo(x-s*.8,y+s*.1);g.closePath();g.fill();
      for(let q=-1;q<=1;q++){const mx=x+q*s*.5,mh=s*(1.6-Math.abs(q)*.4);g.fillRect(mx-1,y-s*.25-mh,2,mh);g.beginPath();g.moveTo(mx,y-s*.25-mh*.95);g.quadraticCurveTo(mx+s*.35,y-s*.25-mh*.6,mx,y-s*.3);g.closePath();g.fill()}
      glowDot(x+s*.6,y-s*.3,1.4,'#ffb070',.6)}}
  else if(f==='chains'){const shake=Math.min(1,age/1.2);for(let i=0;i<5;i++){const x0=X(.1+i*.2+(r()-.5)*.06),lw=m*(.03+r()*.014),len=lw*3,n=Math.ceil(b.h*1.1/len)+1;g.save();
      for(let j=0;j<n;j++){const y=b.y-len+j*len*.92,sw=Math.sin(TT*(9+i)+j*.3)*shake*(2+j*.3),x=x0+sw;g.lineWidth=lw*.5;g.strokeStyle='#0e1114';g.beginPath();if(j%2)g.ellipse(x,y,lw*.42,len*.6,0,0,TAU);else g.ellipse(x,y,lw*.12,len*.6,0,0,TAU);g.stroke();
        g.save();g.globalCompositeOperation='lighter';g.strokeStyle=rgba(p.col||'#7fb4d8',.4);g.lineWidth=1.2;g.beginPath();g.ellipse(x-lw*.1,y,j%2?lw*.38:lw*.1,len*.56,0,Math.PI*.7,Math.PI*1.3);g.stroke();g.restore()}g.restore()}}
  else if(f==='ghost'){const fade=1-.55*ez(age/3),hx=X(p.fpos!=null?+p.fpos:.62),hh=b.h*.86,top=bot-hh,w=hh*.4;
    const body=()=>{g.beginPath();g.arc(hx,top+w*.36,w*.25,0,TAU);g.moveTo(hx-w*.3,top+w*.72);g.quadraticCurveTo(hx-w*.66,top+w*.8,hx-w*.62,top+hh*.5);g.lineTo(hx-w*.8,bot);g.lineTo(hx+w*.8,bot);g.lineTo(hx+w*.62,top+hh*.5);g.quadraticCurveTo(hx+w*.66,top+w*.8,hx+w*.3,top+w*.72);g.closePath()};
    g.save();g.globalAlpha*=fade;g.shadowColor='rgba(220,240,255,.9)';g.shadowBlur=32;body();const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'rgba(234,244,252,.75)');gr.addColorStop(1,'rgba(120,145,160,.12)');g.fillStyle=gr;g.fill();g.restore();
    for(let i=0;i<70;i++){const sy=top+hh*(.12+r()*.72),ph=(age*(.22+r()*.22)+r())%1,ex=b.x-10,x=hx-w*.3-(hx-w*.3-ex)*ph,y=sy+Math.sin(ph*5+i)*b.h*.05;glowDot(x,y,1+r()*1.8,'#d9f1ff',.7*(1-ph)*Math.min(1,ph/.08))}}
  g.restore()}
function panelFx2(fx,p,b,age){const r=rng(41),X=u=>b.x+u*b.w,Y=v=>b.y+v*b.h,m=Math.min(b.w,b.h);g.save();
  if(fx==='seam'){const sx=X(p.sx!=null?+p.sx:.5),k=ez(age/.9);g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(sx,Y(.5),0,sx,Y(.5),m*.6);gr.addColorStop(0,`rgba(255,236,170,${.4*k})`);gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
    g.strokeStyle=`rgba(255,246,210,${.95*k})`;g.shadowColor='#ffd27a';g.shadowBlur=18;g.lineWidth=3;g.beginPath();let x=sx,y=Y(-.02);g.moveTo(x,y);const rr=rng(9);while(y<Y(1.02)){x=sx+(rr()-.5)*m*.08;y+=b.h*(.05+rr()*.06);g.lineTo(x,y)}g.stroke();g.shadowBlur=0;
    for(let i=0;i<26;i++){const up=i%3===0,sp=30+r()*60,ph=(age*sp/ (b.h*.5)+r())%1,dx=sx+(r()-.5)*m*.12,dy=up?Y(.55)-ph*b.h*.5:Y(.45)+ph*b.h*.5;g.fillStyle=`rgba(255,236,180,${(1-ph)*.85*k})`;g.beginPath();g.ellipse(dx,dy,1.6,3.5+r()*3,0,0,TAU);g.fill()}}
  else if(fx==='rain'){g.strokeStyle='rgba(190,210,225,.35)';g.lineWidth=1.2;for(let i=0;i<90;i++){const x=b.x+r()*b.w*1.3-b.w*.15,sp=500+r()*300,y=b.y+((r()*b.h+age*sp)%(b.h+40))-20;g.beginPath();g.moveTo(x+(y-b.y)*.18,y);g.lineTo(x+(y-b.y)*.18-4,y-18);g.stroke()}}
  else if(fx==='blood'){const ox=X(p.bx!=null?+p.bx:.4),oy=Y(p.by!=null?+p.by:.72),t=Math.min(age,1.1),k=ez(age/.25);
    g.fillStyle='#5a0309';for(let i=0;i<9;i++){const a=r()*TAU,d=m*(.04+r()*.16)*k,rr=m*(.008+r()*.022)*k;g.beginPath();g.ellipse(ox+Math.cos(a)*d,oy+Math.sin(a)*d*.45,rr*1.6,rr*.7,a*.2,0,TAU);g.fill()}
    for(let i=0;i<60;i++){const a=-Math.PI*(.05+r()*.9)+(r()<.2?Math.PI:0),v=m*(.6+r()*1.6),x=ox+Math.cos(a)*v*t,y=oy+Math.sin(a)*v*t+m*1.4*t*t,s=1.2+r()*3.5;g.fillStyle=r()<.5?'#9a0b16':'#c4121f';g.beginPath();g.ellipse(x,Math.min(y,b.y+b.h-2),s,s*(t<1?1.6:.7),a,0,TAU);g.fill()}
    g.globalCompositeOperation='multiply';g.fillStyle=`rgba(150,20,25,${.25*Math.max(0,1-age/1.4)})`;g.fillRect(b.x,b.y,b.w,b.h)}
  else if(fx==='sparks'){const px=X(p.px!=null?+p.px:.5),py=Y(p.py!=null?+p.py:.55),k=ez(age/2.5);g.globalCompositeOperation='lighter';
    for(let i=0;i<70;i++){const a0=r()*TAU,d0=m*(.25+r()*.6),ph=(age*(.2+r()*.25)+r())%1,a=a0+ph*2.2,d=d0*(1-ph);glowDot(px+Math.cos(a)*d,py+Math.sin(a)*d*.8,1+r()*1.5,r()<.7?'#bfe6ff':'#ffe9a8',.25+.6*ph)}
    glowDot(px,py,m*(.012+.02*k),'#e8f6ff',.95)}
  else if(fx==='burst'){const k=ez(age/.6),cx=X(p.px!=null?+p.px:.5),cy=Y(p.py!=null?+p.py:.5),D=Math.hypot(b.w,b.h);g.globalCompositeOperation='lighter';g.save();g.translate(cx,cy);g.rotate(age*.05);
    for(let i=0;i<40;i++){const a=r()*TAU,w=.006+r()*.03,L=D*(.25+r()*.6)*k;const gr=g.createLinearGradient(0,0,Math.cos(a)*L,Math.sin(a)*L);gr.addColorStop(0,'rgba(255,250,235,.55)');gr.addColorStop(1,'rgba(255,220,160,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*L,Math.sin(a-w)*L);g.lineTo(Math.cos(a+w)*L,Math.sin(a+w)*L);g.closePath();g.fill()}g.restore();
    const cols=['#ffd36a','#c9ccd6','#ffffff','#9fd8ff'];for(let i=0;i<90;i++){const a=r()*TAU,v=D*(.15+r()*.7),d=((age*.35+r())%1),x=cx+Math.cos(a)*v*d,y=cy+Math.sin(a)*v*d,l=6+r()*16;g.strokeStyle=rgba(cols[i%4],.75*(1-d));g.lineWidth=1+r()*1.8;g.beginPath();g.moveTo(x,y);g.lineTo(x-Math.cos(a)*l,y-Math.sin(a)*l);g.stroke()}
    glowDot(cx,cy,Math.min(b.w,b.h)*.05,'#fff6e0',.95);g.globalAlpha=Math.max(0,.8-age*1.2);g.fillStyle='#fff';g.fillRect(b.x,b.y,b.w,b.h)}
  else if(fx==='fish'){for(let i=0;i<26;i++){const x=b.x+r()*b.w,sp=120+r()*160,y=b.y-20+((r()*b.h*.5+age*sp)%(b.h+40)),s=5+r()*6,rot=age*(3+r()*5)+i;g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=`rgba(${200+r()*40|0},${210+r()*30|0},225,.9)`;g.beginPath();g.ellipse(0,0,s,s*.4,0,0,TAU);g.fill();g.beginPath();g.moveTo(-s*.8,0);g.lineTo(-s*1.5,-s*.45);g.lineTo(-s*1.5,s*.45);g.closePath();g.fill();g.fillStyle='#223';g.beginPath();g.arc(s*.55,-s*.08,.9,0,TAU);g.fill();g.restore()}}
  else if(fx==='ash'){g.fillStyle=`rgba(20,20,24,${.3*ez(age/1.5)})`;g.fillRect(b.x,b.y,b.w,b.h);for(let i=0;i<60;i++){const x=b.x+r()*b.w+Math.sin(age+i)*10,sp=15+r()*35,y=b.y+b.h-((r()*b.h+age*sp)%b.h),s=1+r()*2.5;g.fillStyle=`rgba(170,170,178,${.3+r()*.45})`;g.fillRect(x,y,s,s*.6)}}
  else if(fx==='confetti'){const cols=['#ff4f7b','#ffd36a','#6ae0ff','#8cff8a','#c58bff','#ffffff'];for(let i=0;i<70;i++){const x=b.x+r()*b.w+Math.sin(age*2+i)*m*.04,sp=60+r()*110,y=b.y-20+((r()*b.h*.6+age*sp)%(b.h+40)),w=3+r()*5,ro=age*(2+r()*6)+i;g.save();g.translate(x,y);g.rotate(ro);g.scale(1,Math.cos(age*(4+r()*4)+i));g.fillStyle=cols[i%cols.length];g.fillRect(-w/2,-w*.3,w,w*.6);g.restore()}}
  else if(fx==='hearts'){const cx=X(p.side==='l'?.27:p.side==='r'?.73:.5);for(let i=0;i<14;i++){const ph=(age*.45+r())%1,x=cx+(r()-.5)*m*.7+Math.sin(age*3+i)*m*.03,y=b.y+b.h*(.85-ph*.8),s=m*(.03+r()*.035)*(1-ph*.3);g.globalAlpha=Math.min(1,ph*4)*(1-ph)*.95;g.fillStyle=i%3?'#ff5d8f':'#ffb3c9';heart(x,y,s)}g.globalAlpha=1}
  else if(fx==='stars'){const cx=X(p.side==='l'?.27:p.side==='r'?.73:.5),cy=Y(.32);for(let i=0;i<5;i++){const a=age*3.2+i*TAU/5,x=cx+Math.cos(a)*m*.16,y=cy+Math.sin(a)*m*.05;g.save();g.translate(x,y);g.rotate(age*4+i);g.fillStyle=i%2?'#ffe36a':'#fff6c8';g.beginPath();for(let k=0;k<10;k++){const rr=k%2?m*.012:m*.03,aa=k*TAU/10;g.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}g.closePath();g.fill();g.strokeStyle='#1a1208';g.lineWidth=1.5;g.stroke();g.restore()}}
  else if(fx==='gold'){g.globalCompositeOperation='lighter';const k=ez(age/2.2),gr=g.createLinearGradient(0,b.y+b.h,0,b.y);gr.addColorStop(0,`rgba(255,190,80,${.45*k})`);gr.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
    for(let i=0;i<30;i++){const x=b.x+r()*b.w,y=b.y+b.h-((r()*b.h+age*(10+r()*25))%b.h);glowDot(x,y,1+r()*1.6,'#ffd88a',.35+.3*Math.sin(TT*2+i))}}
  g.restore()}
function sfxWord(p,b,age,i){const k=back(seg(age,.3,.6));if(k<=0)return;let fs=Math.round(clamp(Math.min(b.w,b.h)*.24,34,92));const pos=p.sfxpos||'tr';g.save();g.font=`italic 900 ${fs}px ${COND}`;spacing(2);
  let tw=g.measureText(p.sfxw).width;if(tw>b.w*.9){fs=Math.floor(fs*b.w*.9/tw);g.font=`italic 900 ${fs}px ${COND}`;tw=g.measureText(p.sfxw).width}
  let x=pos==='tl'||pos==='bl'?b.x+b.w*.3:pos==='c'||pos==='b'?b.x+b.w*.5:b.x+b.w*.7;const y=pos==='b'||pos==='bl'||pos==='br'?b.y+b.h*.8:pos==='c'?b.y+b.h*.55:b.y+b.h*.26+fs*.4;if(p.sfxx!=null)x=b.x+b.w*p.sfxx;const yy=p.sfxy!=null?b.y+b.h*p.sfxy:y;x=clamp(x,tw/2+fs*.25+6,W-tw/2-fs*.25-6);
  g.translate(x,yy);g.rotate(-.13+(i%2)*.06);g.scale(k,k);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  g.lineWidth=fs*.22;g.strokeStyle='#fbf3e0';g.strokeText(p.sfxw,0,0);g.lineWidth=fs*.11;g.strokeStyle='#0a0706';g.strokeText(p.sfxw,0,0);
  const gr=g.createLinearGradient(0,-fs*.5,0,fs*.5),c=p.sfxc||'#ff3b30';gr.addColorStop(0,'#fff4d6');gr.addColorStop(.45,c);gr.addColorStop(1,rgba(c,1));g.fillStyle=gr;g.fillText(p.sfxw,0,0);spacing(0);g.restore()}

function caption(txt,b,age,i){const k=ez(seg(age,.25,.7));if(k<=0)return;const r=R(),fs=Math.round(clamp(r*.038,13,18));g.save();g.globalAlpha*=k;g.font=`italic 500 ${fs}px ${SERIF}`;
  const maxW=Math.min(b.w*.72,380),lines=wrap(txt,maxW-20),lh=fs*1.25,w=Math.min(maxW,Math.max(...lines.map(l=>g.measureText(l).width))+22),h=lines.length*lh+14;
  const x=b.x+clamp(r*.03,10,18)+(i%2&&W>H?b.w*.05:0),y=b.y+clamp(r*.03,10,18);g.translate(x,y);g.rotate(-.012);
  g.fillStyle='rgba(0,0,0,.45)';g.fillRect(3,4,w,h);g.fillStyle='#f1dfae';g.fillRect(0,0,w,h);g.strokeStyle='#120a05';g.lineWidth=2;g.strokeRect(0,0,w,h);
  g.fillStyle='#1c120a';g.textAlign='left';g.textBaseline='alphabetic';lines.forEach((l,j)=>g.fillText(l,11,7+fs+j*lh));g.restore()}
function bubble(txt,b,age,side){const k=back(seg(age,.45,.8));if(k<=0)return;const r=R(),fs=Math.round(clamp(r*.042,14,20));g.save();g.font=`600 ${fs}px ${COND}`;
  const maxW=Math.min(b.w*.6,300),lines=wrap(txt,maxW-28),lh=fs*1.15,w=Math.min(maxW,Math.max(...lines.map(l=>g.measureText(l).width))+30),h=lines.length*lh+18;
  const cx=side==='l'?b.x+b.w*.62:side==='r'?b.x+b.w*.34:b.x+b.w*.5+Math.min(b.w*.22,w*.6),cy=b.y+b.h*.2+h/2+clamp(r*.05,22,40),tx=side==='l'?b.x+b.w*.36:side==='r'?b.x+b.w*.62:b.x+b.w*.5,ty=b.y+b.h*.5;
  g.translate(cx,cy);g.scale(k,k);g.translate(-cx,-cy);
  const draw=()=>{g.beginPath();g.ellipse(cx,cy,w/2+6,h/2+4,0,0,TAU);g.moveTo(cx+(tx-cx)*.15-8,cy+h*.3);g.lineTo(tx,Math.min(ty,cy+h*.5+clamp(r*.06,20,46)));g.lineTo(cx+(tx-cx)*.15+8,cy+h*.3)};
  g.fillStyle='rgba(0,0,0,.35)';g.save();g.translate(3,4);draw();g.fill();g.restore();
  draw();g.fillStyle='#fbf7ee';g.fill();g.lineWidth=2.4;g.strokeStyle='#0d0907';g.stroke();g.beginPath();g.ellipse(cx,cy,w/2+4.6,h/2+2.6,0,0,TAU);g.fillStyle='#fbf7ee';g.fill();
  g.fillStyle='#120c08';g.textAlign='center';g.textBaseline='middle';lines.forEach((l,j)=>g.fillText(l,cx,cy+(j-(lines.length-1)/2)*lh));g.restore()}

/* =========================================================================================
   6. TIDE CHEST: the chest drops in on a splash, shakes while light leaks out, bursts open with water and light,
      and the item flies out of it. Only downloaded sprites (ASC.TIDE, ASC.FXP); this code moves and tints them.
   ========================================================================================= */
const TIMG={};function timg(k){const src=(ASC.TIDE&&ASC.TIDE[k])||(ASC.FXP&&ASC.FXP[k]);if(!src)return null;let im=TIMG[k];if(!im){im=TIMG[k]=new Image();im.src=src}return im.complete&&im.naturalWidth?im:null}
const TINT={};function tinted(k,col){const im=timg(k);if(!im)return null;const key=k+col;if(TINT[key])return TINT[key];
  const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);
  x.globalCompositeOperation='multiply';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);return TINT[key]=c}
function sprite(im,x,y,s,a,rot,add){if(!im||a<=0)return;const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight,k=s/Math.max(w,h);g.save();g.globalAlpha=clamp(a,0,1);if(add)g.globalCompositeOperation='lighter';g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(im,-w*k/2,-h*k/2,w*k,h*k);g.restore()}
function chest(d){if(ASC.cx.off){d.done&&d.done();return}
  ['shut','open','ray','splash','drop','foam','sparkle','star','light_01','flare_01'].forEach(timg);
  const n=seen('tchest'),f=fast(),L=f?2.6:n<2?4.4:n<6?3.6:3;const IMP=L<3?.85:L<4?1.15:1.45;
  start({kind:'chest',d,L,IMP,beats:[IMP,IMP+.95],out:.4,wet:[],spk:[],init(o){sfx('tele')},draw:drawChest,done:d.done});}
function wetBurst(o,x,y,n,sp,up,r){for(let i=0;i<n;i++){const an=-Math.PI/2+(Math.random()-.5)*(up?1.7:3.1),s=sp*(.35+Math.random()*.8);
  o.wet.push({k:Math.random()<.5?'drop':'splash',x:x+(Math.random()-.5)*r*.25,y,vx:Math.cos(an)*s,vy:Math.sin(an)*s*(up?1:.55),l:.7+Math.random()*.8,m:1.5,s:(Math.random()<.5?r*.05:r*.09)*(.6+Math.random()*.8),rot:Math.random()*TAU})}}
function drawChest(o,dt){const d=o.d,t=o.t,L=o.L,IMP=o.IMP,r=R(),it=t-IMP,col=d.col||'#a46bff';
  const out=clamp((L-t)/.4,0,1),a=Math.min(ez(t/.3),out),land=W>H*1.15;
  const cx=land?W*.3:W/2,cy=land?H*.55:H*.66,Cs=clamp(r*(land?.6:.62),150,320);
  const tx=land?W*.68:W/2,ty=land?H*.3:H*.22,S=clamp(r*.34,96,200);
  // backdrop: the satchel goes dark, a cold canal-green glow comes up from the bottom
  g.fillStyle=`rgba(3,8,12,${.92*a})`;g.fillRect(0,0,W,H);
  {const gr=g.createLinearGradient(0,H,0,H*.35);gr.addColorStop(0,rgba('#1d6f78',.55*a));gr.addColorStop(1,rgba('#1d6f78',0));g.fillStyle=gr;g.fillRect(0,0,W,H)}
  // the tide rising: 0 A.D. shore foam strips rolling in along the bottom
  const foam=tinted('foam','#9fe9f0');if(foam){const rise=ez(seg(t,0,IMP))*.6+(it>0?.4*ez(seg(it,0,.5)):0),fh=clamp(r*(land?.2:.28),70,160),fw=fh*2;
    for(let row=0;row<3;row++){const y=H-fh*(.15+row*.32)*rise-fh*.2,sh=((TT*(18+row*9))%fw)*(row%2?-1:1);g.save();g.globalAlpha=a*(.55-row*.15);g.globalCompositeOperation='lighter';
      for(let x=-fw+sh;x<W+fw;x+=fw)g.drawImage(foam,x,y,fw,fh);g.restore()}}
  // landing: the chest falls in and hits the water
  const fall=seg(t,0,.42),land0=t>=.42;let y=cy,sx=1,sy=1,rot=0,jx=0;
  if(!land0){y=-Cs+(cy+Cs)*ein(fall)}
  else{if(!o.landed){o.landed=1;sfx('chest');vib([40,30,40]);wetBurst(o,cx,cy+Cs*.4,40,r*1.2,0,Cs)}
    const b=t-.42;if(b<.35){const k=Math.sin(b/.35*Math.PI);sy=1-.12*k;sx=1+.1*k}
    if(it<0){const sh=Math.pow(seg(t,.8,IMP),1.6);rot=Math.sin(TT*38)*.07*sh;jx=Math.sin(TT*51)*Cs*.025*sh;if(sh>.05&&!o.rk){o.rk=1;sfx('ui')}}}
  // light leaking out from behind the lid before it opens, bursting after
  const leak=it<0?Math.pow(seg(t,.7,IMP),2)*.85:Math.max(0,1-it/1.6)*1+.35;
  {const ray=tinted('ray',col),ray2=timg('ray');for(let i=0;i<6;i++){const ang=-Math.PI/2+(i-2.5)*.33+Math.sin(TT*.8+i)*.05,len=Cs*(it<0?1.3:1.8+.6*ez(seg(it,0,.4)));
      g.save();g.translate(cx,cy-Cs*.12);g.rotate(ang+Math.PI/2);g.globalCompositeOperation='lighter';g.globalAlpha=a*leak*(i%2?.55:.9);
      const im=i%2?ray2:ray;if(im)g.drawImage(im,-len*.35,-len,len*.7,len);g.restore()}}
  {const lg=tinted('light_01',col);sprite(lg,cx,cy-Cs*.1,Cs*(1.2+leak*.8+.05*Math.sin(TT*6)),a*leak*.8,0,1)}
  // the chest (Flare's boss chest: shut, then open)
  const ch=timg(it<0?'shut':'open');if(ch){const h=Cs*.94,w=h*ch.naturalWidth/ch.naturalHeight;g.save();g.globalAlpha=a;g.translate(cx+jx,y+Cs*.45);g.rotate(rot);g.scale(sx,sy);g.drawImage(ch,-w/2,-h,w,h);g.restore()}
  // twinkles around it (Flare sparkle frames)
  {const sp=timg('sparkle');if(sp){const N=ASC.TIDE.SPK||20,fw=sp.naturalWidth/N,fh=sp.naturalHeight,fr=Math.floor(TT*20)%N,ss=Cs*1.1;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*clamp(.3+leak,0,1);
      g.drawImage(sp,fr*fw,0,fw,fh,cx-ss/2,cy-ss*.7,ss,ss*fh/fw);if(it>0)g.drawImage(sp,((fr+7)%N)*fw,0,fw,fh,tx-ss*.55,ty-ss*.55,ss*1.1,ss*1.1*fh/fw);g.restore()}}
  // the burst
  if(it>=0&&!o.hit){o.hit=1;sfx('open');setTimeout(()=>sfx(d.r>=6?'dropU':d.r>=5?'dropM':d.r>=4?'dropL':'dropE'),120);vib(d.r>=5?[60,40,140]:[50,30,80]);wetBurst(o,cx,cy-Cs*.15,90,r*1.7,1,Cs);wetBurst(o,cx,cy+Cs*.3,30,r*.9,0,Cs);
    for(let i=0;i<26;i++){const an=Math.random()*TAU,s=r*(.4+Math.random()*1.1);o.spk.push({x:cx,y:cy-Cs*.15,vx:Math.cos(an)*s,vy:Math.sin(an)*s-r*.3,l:.6+Math.random()*.9,s:8+Math.random()*16,rot:Math.random()*TAU})}}
  // water and stars flying
  for(let i=o.wet.length-1;i>=0;i--){const p=o.wet[i];p.l-=dt;if(p.l<=0){o.wet.splice(i,1);continue}p.vy+=r*1.9*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const im=p.k==='drop'?tinted('drop','#d8fbff'):tinted('splash','#c9f6ff');if(!im)continue;const k=clamp(p.l/.5,0,1);if(p.k==='drop')sprite(im,p.x,p.y,p.s*2.4,a*k,Math.atan2(p.vy,p.vx)-Math.PI/2,1);else sprite(im,p.x,p.y,p.s*1.8,a*k,p.rot+p.l,1)}
  {const st=tinted('star','#ffffff');for(let i=o.spk.length-1;i>=0;i--){const p=o.spk[i];p.l-=dt;if(p.l<=0){o.spk.splice(i,1);continue}p.vx*=1-dt*1.5;p.vy=p.vy*(1-dt*1.5)+r*.5*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=dt*4;sprite(st||timg('star'),p.x,p.y,p.s,a*clamp(p.l/.4,0,1),p.rot,1)}}
  // the item flies up out of the chest
  if(it>0){const k=ez(seg(it,0,.55)),pop=back(seg(it,.35,.8)),ix=cx+(tx-cx)*k,iy=(cy-Cs*.2)+(ty-(cy-Cs*.2))*k-Math.sin(k*Math.PI)*r*.18,sc=(.25+.75*k)*(1+.12*(pop-1)),spin=(1-k)*TAU;
    {const fl=tinted('flare_01',col);sprite(fl,ix,iy,S*2.6*(.7+.1*Math.sin(TT*3)),a*(.75*k),TT*.4,1);const lg=tinted('light_01',col);sprite(lg,ix,iy,S*2,a*k*.9,0,1)}
    g.save();g.globalAlpha=a;g.translate(ix,iy+Math.sin(TT*2.2)*r*.008*k);g.rotate(spin);g.scale(sc,sc);
    const ip=d.icon;if(ip){g.save();g.translate(-S/2,-S/2);g.scale(S/512,S/512);g.lineJoin='round';g.lineWidth=40;g.strokeStyle='rgba(6,8,10,.92)';g.stroke(ip);
      const fill=g.createLinearGradient(0,0,0,512);fill.addColorStop(0,'#ffffff');fill.addColorStop(.45,col);fill.addColorStop(1,rgba(col,.7));g.fillStyle=fill;g.fill(ip);
      g.save();g.clip(ip);const sw=((TT*.6)%1.6)*900-200,sg=g.createLinearGradient(sw-120,0,sw+120,512);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.7)');sg.addColorStop(1,'rgba(255,255,255,0)');g.globalCompositeOperation='lighter';g.fillStyle=sg;g.fillRect(0,0,512,512);g.restore();
      g.lineWidth=7;g.strokeStyle='rgba(255,255,255,.5)';g.stroke(ip);g.restore()}
    g.restore();
    // words: rarity, name, slot and level
    const wy=ty+S*.7+clamp(r*.07,26,44);
    {const k2=ez(seg(it,.45,.85));if(k2>0){g.save();g.globalAlpha=a*k2;g.textAlign='center';g.textBaseline='alphabetic';const fs=Math.round(clamp(r*.042,13,18));g.font=`600 ${fs}px ${COND}`;spacing(clamp(3+k2*5,3,8));g.fillStyle=col;g.fillText((d.rname||'').toUpperCase(),tx,wy);spacing(0);rule(tx,wy+8,Math.min(land?W*.2:W*.34,200)*k2,col,1);g.restore()}}
    {const k3=ez(seg(it,.6,1.05));if(k3>0){g.save();g.globalAlpha=a*k3;g.textAlign='center';const nm=d.name||'';const fs=fitFont(nm,600,Math.round(clamp(r*.075,22,44)),SERIF,land?W*.56:W*.9);g.font=`600 ${fs}px ${SERIF}`;const y2=wy+fs*1.05+(1-k3)*12;
      goldText(nm,tx,y2,fs,{cols:['#ffffff',rgba(col,1),rgba(col,.75)]});
      if(d.line){g.font=`italic 400 ${Math.round(clamp(r*.038,13,17))}px ${SERIF}`;g.fillStyle='#e6dccb';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(d.line,tx,y2+30);g.fillText(d.line,tx,y2+30)}g.restore()}}
  }
  if(it>=0&&it<.28){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-it/.28)*.9;g.fillStyle='#effcff';g.fillRect(0,0,W,H);g.restore()}
  const bh=bars(a*.8);
  if(it<0)hint('TAP TO OPEN',a*seg(t,.6,.9),bh);else hint('TAP TO CONTINUE',a*seg(it,1,1.3),bh);
  grain(.05*a)}

/* test bots: ?cx=off in the address, or localStorage 'measured.cxoff'='1', turns the cutscenes off.
   While one plays, <html data-cx="kind"> is set and #cx is a button named "Cutscene playing...". */
let OFF=false;try{OFF=/^(off|0|no)$/i.test(new URLSearchParams(location.search).get('cx')||'')||localStorage.getItem('measured.cxoff')==='1'}catch(e){}
ASC.cx={off:OFF,drop,finisher,act,panels,low,chest,busy:()=>!!(cur&&cur.hold),get kind(){return cur&&cur.kind}};
})();
