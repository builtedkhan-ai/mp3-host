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
  const dt=o.frozen?0:Math.min(.05,Math.max(0,(now-last)/1000));last=now;TT+=dt;o.t+=dt;size();
  g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  try{o.draw(o,dt)}catch(e){console.warn('cx draw',e);o.L=o.t}
  if(o.frozen||o.demo)frozenTag(o);
  if(!o.frozen){if(o.doneAt!=null&&o.L!=null&&o.t>=o.L-o.doneAt)fire(o);if(o.L!=null&&o.t>=o.L)end()}
  if(cur&&!raf)raf=requestAnimationFrame(frame)}
function frozenTag(o){g.save();g.setTransform(DPR,0,0,DPR,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.font='600 11px '+COND;spacing(1.5);const tx='LOOK CHECK \u00b7 '+(o.frozen?'FROZEN ON PURPOSE \u00b7 ':'')+'NOT THE GAME',tw=g.measureText(tx).width+16;g.fillStyle='rgba(0,0,0,.75)';g.fillRect(8,8,tw,20);g.fillStyle='#ffd27a';g.textBaseline='middle';g.textAlign='left';g.fillText(tx,16,18);spacing(0);g.restore()}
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
function drawFin(o,dt){const d=o.d,t=o.t,L=o.L,r=R(),col=d.col||'#ff5a3a';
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
    sparkTick(o.sp,dt,r*1.2);sparkDraw(o.sp,1)}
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
    goldText('FALLEN',0,0,fs,{cols:['#fff6dc','#f0c070','#8a3a12'],lw:fs*.1});spacing(0);g.restore();
    if(!o.stamp&&k>=1){o.stamp=1;vib(60);sfx('slam')}}}
  {const k=ez(seg(t,.78,1.15));if(k>0){g.save();g.globalAlpha=k;g.textAlign='center';const nm=String(d.name||'').toUpperCase(),fs=fitFont(nm,600,Math.round(clamp(r*.045,14,22)),COND,W*.85);g.font=`600 ${fs}px ${COND}`;spacing(4);g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.85)';const y=ty+clamp(r*.07,26,44);g.strokeText(nm,W/2,y);g.fillStyle='#efe3c8';g.fillText(nm,W/2,y);spacing(0);
    rule(W/2,y+10,Math.min(W*.34,220)*k,col,1);diamond(W/2,y+10.5,4,'#ffe2a8');
    if(d.title){g.font=`italic 400 ${Math.round(fs*.85)}px ${SERIF}`;g.fillStyle='#c9b99a';g.strokeText(d.title,W/2,y+32);g.fillText(d.title,W/2,y+32)}g.restore()}}
  // a red seal pressed beside the word
  {const k=seg(t,.95,1.15);if(k>0){const fs=Math.round(clamp(r*.17,46,104)),rad=clamp(r*.05,16,30);g.font=`700 ${fs}px ${SERIF}`;spacing(Math.round(fs*.13));const tw=g.measureText('FALLEN').width;spacing(0);let sx=W/2+tw/2+rad*1.1,sy=ty-fs*.62;if(sx+rad>W-6){sx=W/2+tw*.36;sy=ty-fs*1.02-rad}g.save();g.globalAlpha=Math.min(1,k*2)*.92;g.translate(sx,sy);g.rotate(-.2);g.scale(1+(1-ez(k))*.8,1+(1-ez(k))*.8);
    g.fillStyle='#b3141f';g.beginPath();for(let i=0;i<=28;i++){const an=i/28*TAU,w=rad*(1+Math.sin(i*5.3)*.06);g.lineTo(Math.cos(an)*w,Math.sin(an)*w)}g.fill();g.strokeStyle='#ffd9c0';g.globalAlpha*=.75;g.lineWidth=1.5;g.beginPath();g.arc(0,0,rad*.72,0,TAU);g.stroke();diamond(0,0,rad*.32,'#ffd9c0');g.restore()}}
  grain(.07);hint('TAP TO SKIP',seg(t,.5,.8)*out,0);g.globalAlpha=1}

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
  const cy=H*(W>H*1.1?.5:.47),fsN=Math.round(clamp(r*.24,64,160));{const k=ez(seg(t,.3,1));if(k>0){g.save();g.globalAlpha=out*k*.75;const pg=g.createRadialGradient(W/2,cy,0,W/2,cy,Math.max(W*.55,fsN*2.2));pg.addColorStop(0,'rgba(4,4,8,.8)');pg.addColorStop(.6,'rgba(4,4,8,.35)');pg.addColorStop(1,'rgba(4,4,8,0)');g.fillStyle=pg;g.fillRect(0,0,W,H);g.restore()}}g.save();g.textAlign='center';g.textBaseline='alphabetic';
  {const k=ez(seg(t,.35,.9));g.globalAlpha=out*k;g.font=`600 ${Math.round(clamp(r*.04,13,18))}px ${COND}`;spacing(Math.round(6+k*6));g.fillStyle='#d9bd85';g.fillText('ACT',W/2,cy-fsN*.92);spacing(0)}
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
   shot: wide (no one in it) is the default when there is no "who".
   ========================================================================================= */
function panels(list,done){list=(Array.isArray(list)?list:[]).slice(0,3).filter(Boolean);if(ASC.cx.off||!list.length){done&&done();return}
  start({kind:'panel',hold:1,list,done,doneAt:.38,L:null,shown:0,ts:[],lay:null,init(o){o.lay=panelLayout(o.list.length);o.ts[0]=.25;o.shown=1;sfx('page')},resize(o){o.lay=panelLayout(o.list.length);for(const p of o.list)p._c=null},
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
    const art=panelArt(p,b),drift=age*b.w*.006,z=p.zoom||[1,1.3,1.15][i%3],fx=[.5,.25,.75][i%3],aw=b.w*1.1*z,ah=b.h*1.1*z;g.drawImage(art,b.x-(aw-b.w)*fx-drift,b.y-(ah-b.h)*.4,aw,ah);
    panelFx(p,b,age);
    // people
    const who=p.who?[p.who]:[],two=p.L&&p.R;
    if(two){panelPerson(p.L,b,'l',age,false);panelPerson(p.R,b,'r',age,true)}
    else if(who.length)panelPerson(p.who,b,p.side||'c',age,p.side==='r');
    // ink speed lines for action panels
    if(p.fx==='lines'){g.save();g.globalAlpha=.5;g.strokeStyle='#0a0606';const cx=b.x+b.w/2,cy=b.y+b.h/2;for(let j=0;j<40;j++){const an=j/40*TAU,r0=Math.max(b.w,b.h)*.42,r1=Math.max(b.w,b.h)*.9;g.lineWidth=1+(j%3);g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);g.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);g.stroke()}g.restore()}
    g.restore();
    // ink border
    path();g.lineJoin='miter';g.lineWidth=clamp(r*.008,3,5);g.strokeStyle='#0a0706';g.stroke();g.lineWidth=1;g.strokeStyle='rgba(255,240,215,.25)';g.stroke();
    // words
    if(p.cap)caption(p.cap,b,age,i);
    if(p.say)bubble(p.say,b,age,p.side==='l'?'l':p.L&&p.R?'r':p.side==='r'?'r':'c');
    g.restore()}
  grain(.08*A);
  const all=o.shown>=o.list.length&&t-(o.ts[o.shown-1]||0)>.6;
  {g.save();g.globalAlpha=A*(.5+.3*Math.sin(TT*4));g.fillStyle='#f3e8d0';const x=W-22,y=H-20;g.beginPath();g.moveTo(x-7,y-6);g.lineTo(x+3,y);g.lineTo(x-7,y+6);g.closePath();g.fill();g.font=`600 12px ${COND}`;g.textAlign='right';spacing(2);g.fillText(all?'TAP':'NEXT',x-12,y+4);spacing(0);g.restore()}
  g.globalAlpha=1}
function panelPerson(id,b,side,age,flip){const im=portrait(id);if(!im)return;
  // keep the whole head inside the panel, never stretch, never mirror (a mirrored face reads as a different, lopsided face),
  // and never blow the painting up past about 1.6x its own pixels
  const sz=Math.min(b.h*.96,b.w*(side==='c'?.8:.56),(im.width||576)/Math.max(1,DPR)*1.6),cx=side==='l'?b.x+b.w*.27:side==='r'?b.x+b.w*.73:b.x+b.w*.5,bottom=b.y+b.h+(1-ez(age/.6))*sz*.05;
  g.save();g.imageSmoothingEnabled=true;try{g.imageSmoothingQuality='high'}catch(e){}g.translate(Math.round(cx),Math.round(bottom));g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetX=0;g.shadowOffsetY=0;g.shadowBlur=Math.round(sz*.05);g.drawImage(im,-sz/2,-sz,sz,sz);g.restore()}
function panelFx(p,b,age){const fx=p.fx;if(!fx)return;g.save();
  if(fx==='glow'){g.globalCompositeOperation='lighter';const pul=.75+.25*Math.sin(TT*2.3),gr=g.createRadialGradient(b.x+b.w*.5,b.y+b.h*.45,0,b.x+b.w*.5,b.y+b.h*.45,Math.max(b.w,b.h)*.7);gr.addColorStop(0,`rgba(255,170,70,${.32*pul})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h);
    const r=rng(5);for(let i=0;i<14;i++){const x=b.x+r()*b.w,y=b.y+r()*b.h*.7;g.globalAlpha=.4+.3*Math.sin(TT*3+i);g.fillStyle='#ffcf7a';g.beginPath();g.arc(x,y,2+r()*3,0,TAU);g.fill();g.globalAlpha*=.25;g.beginPath();g.arc(x,y,12+r()*10,0,TAU);g.fill()}}
  else if(fx==='light'){g.globalCompositeOperation='lighter';const k=ez(age/.8),x=b.x+b.w*.5;const gr=g.createLinearGradient(x-b.w*.2,0,x+b.w*.2,0);gr.addColorStop(0,'rgba(220,240,255,0)');gr.addColorStop(.5,`rgba(235,248,255,${.75*k})`);gr.addColorStop(1,'rgba(220,240,255,0)');g.fillStyle=gr;g.fillRect(x-b.w*.2,b.y,b.w*.4,b.h);
    const gr2=g.createRadialGradient(x,b.y+b.h*.5,0,x,b.y+b.h*.5,Math.max(b.w,b.h)*.6);gr2.addColorStop(0,`rgba(230,246,255,${.4*k})`);gr2.addColorStop(1,'rgba(230,246,255,0)');g.fillStyle=gr2;g.fillRect(b.x,b.y,b.w,b.h)}
  else if(fx==='dust'){const k=ez(age/1.2);g.fillStyle=`rgba(20,14,10,${.45*k})`;g.fillRect(b.x,b.y,b.w,b.h);const r=rng(11);for(let i=0;i<70;i++){const x=b.x+r()*b.w,sp=40+r()*120,y=b.y+((r()*b.h+age*sp)%b.h),s=1+r()*3.5;g.fillStyle=i%5?'rgba(150,130,110,.8)':'rgba(60,45,35,.9)';g.fillRect(x,y,s,s*(1.2+r()))}
    for(let i=0;i<5;i++){const x=b.x+r()*b.w,y=b.y-40+((age*(160+r()*90)+r()*b.h)%(b.h+80)),s=6+r()*14;g.fillStyle='#2a2018';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s*.4);g.lineTo(x+s*.3,y+s);g.closePath();g.fill()}}
  else if(fx==='sea'){g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const y=b.y+b.h*(.55+i/22*.45),x=b.x+((i*97+age*30*(i%3+1))%b.w);g.globalAlpha=.25+.25*Math.sin(TT*2+i);g.fillStyle='#ffd9a0';g.fillRect(x,y,b.w*.08*(1+i%3),1.5)}}
  else if(fx==='white'){g.globalCompositeOperation='lighter';const k=ez(age/1);const gr=g.createRadialGradient(b.x+b.w*.5,b.y+b.h*.4,0,b.x+b.w*.5,b.y+b.h*.4,Math.max(b.w,b.h)*.6);gr.addColorStop(0,`rgba(255,255,255,${.35*k})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(b.x,b.y,b.w,b.h)}
  g.restore()}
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

/* test bots: ?cx=off in the address, or localStorage 'measured.cxoff'='1', turns the cutscenes off.
   While one plays, <html data-cx="kind"> is set and #cx is a button named "Cutscene playing...". */
let OFF=false;try{OFF=/^(off|0|no)$/i.test(new URLSearchParams(location.search).get('cx')||'')||localStorage.getItem('measured.cxoff')==='1'}catch(e){}
ASC.cx={off:OFF,drop,finisher,act,panels,low,busy:()=>!!(cur&&cur.hold),get kind(){return cur&&cur.kind}};

/* ---- demo for checking the looks: ?cxdemo=drop|um|boss|act|panel|low  (&cxt=1.4 freezes at that second, &cxa=10 act, &cxp=0 panel page, &cxf=.12 health) ---- */
try{const q=new URLSearchParams(location.search),k=q.get('cxdemo');if(k){const T0=parseFloat(q.get('cxt')),num=+q.get('cxa')||10;
  const freeze=o=>{if(!(T0>=0)||!o)return;const step=1/60;o.frozen=false;while(o.t<T0){o.t+=step;TT+=step;g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);try{o.draw(o,step)}catch(e){}}o.frozen=true;last=performance.now();try{cv.setAttribute('aria-label','Look-check picture, frozen on purpose for screenshots. Not the game. Reload without cxdemo in the address to play.')}catch(e){}};
  const go=()=>{const E=eng();try{localStorage.removeItem(KEY)}catch(e){}ST=null;
    if(k==='drop'||k==='um'){let ic=null;try{ic=ASC.gi&&ASC.gi.p2d?ASC.gi.p2d({s:'gloves',r:k==='um'?6:5}):null}catch(e){}
      drop({r:k==='um'?6:5,name:k==='um'?'The Last Weight':"Grell's Burning Grip",col:k==='um'?'#bdf6ff':'#ff4f7b',icon:ic,line:'Gloves · new'});freeze(cur)}
    else if(k==='boss'){const s=bgLayer(q.get('cxbg')||'wall',W,H,1);finisher({snap:s,sx:W*.6,sy:H*.45,name:'The Shaft Warden',title:'It came to seal the shaft',col:'#ff6a4a',id:'demo'+Date.now()});freeze(cur)}
    else if(k==='act'){const a=(E.ACTS||[])[num]||'Act X · The First Shore',pp=a.split(' · ');act({n:num,num:pp[0].replace('Act ',''),name:pp[1]||'',bg:q.get('cxbg')||'room',sub:'Part One · Chapter 55',replay:false});freeze(cur)}
    else if(k==='panel'){const want=+q.get('cxp')||0;let found=[];for(const c of (E.CHAP||[]))for(const s of (c.steps||[]))if(s&&s.panel)found.push(s.panel);panels(found[want]||[{bg:'room',cap:'A room full of lamps. Every one lit.',fx:'glow'},{bg:'room',who:'me',say:'Dad.',side:'l'},{bg:'room',who:'a8_aran',cap:'Fourteen years.',fx:'glow',side:'r'}]);
      if(cur){cur.shown=cur.list.length;cur.ts=cur.list.map((_,i)=>.25+i*.3)}freeze(cur)}
    else if(k==='low'){const f=parseFloat(q.get('cxf'))||.12;const lay=bgLayer(q.get('cxbg')||'wall',W,H,1);try{ensure();cv.setAttribute('aria-label','Look-check picture for screenshots. Not the game. Reload without cxdemo in the address to play.')}catch(e){}start({kind:'lowdemo',demo:1,L:1e9,draw(o){g.drawImage(lay,0,0,W,H);if(o.t>.3&&!o.a){o.a=1;LOW.armed=true}low(g,W,H,o.t<.3?1:f)}})}};
  addEventListener('load',()=>setTimeout(go,1500))}}catch(e){}
})();
