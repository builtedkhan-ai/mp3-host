/* Story backdrops, high-quality pass (Z, Dec 21 2026: "just make them yourself but make it high quality").
   The 66 story backdrops are drawn in code (js/art/*, art-late, art-p2*, art-academy*). This file finishes each one the
   way a painter or a film grade would, on top of the drawn scene:
   - once, when a scene's still layer is built: bloom (bright windows, lamps and fires glow into the air around them),
     a colour grade per place (cool shadows, warm lights), pools of light, a band of depth haze, a soft vignette and fine
     film grain;
   - every frame, over the scene's own moving parts: shafts of light that shimmer, lamp glows that breathe, and moving
     air (dust, embers, fog, rain, snow, fireflies) from the particle textures in ASC.wfx.
   Settings per place are in L below: g grade [shadow colour, light colour, strength], b bloom, p light pools
   [x, y, radius (share of the screen's long side), colour, strength], h haze [y, height, colour, strength],
   r light shafts [x, y, angle, spread, length (share of height), colour, strength], f moving air. x and y are shares of
   the screen's width and height. */
(function(){
var A=window.ASC=window.ASC||{},sin=Math.sin,cos=Math.cos,PI=Math.PI;
var D={g:['#0b1020','#ffb870',.35],b:.45,f:''};
var L={
 room:{g:['#120c18','#ffb35c',.45],b:.6,p:[[.5,.62,.55,'#ff9a40',.22]],r:[[.62,.0,.5,.22,1.1,'#ffd7a0',.10]],f:'motes'},
 hub:{g:['#140c26','#ffb060',.4],b:.65,p:[[.5,.55,.7,'#ff9a50',.18]],h:[.48,.18,'#ffc8a0',.12],f:'embers_soft'},
 sewer:{g:['#06120c','#7dffb0',.4],b:.55,p:[[.5,.45,.45,'#3aff8a',.14]],h:[.6,.25,'#5affa0',.10],f:'fog drips'},
 office:{g:['#0d1220','#ffe2b0',.35],b:.45,r:[[.22,.0,.45,.16,1.0,'#fff0d0',.10],[.78,.0,.6,.16,1.0,'#fff0d0',.10]],f:'motes'},
 hall:{g:['#120a24','#bfe6ff',.4],b:.7,p:[[.5,.5,.5,'#8fd6ff',.2]],r:[[.5,.0,.5,.3,1.0,'#cfeeff',.12]],f:'motes'},
 wall:{g:['#060a18','#9fc4ff',.4],b:.6,h:[.55,.2,'#8fb0e0',.10],f:'rain'},
 kaclass:{g:['#121018','#ffe6b0',.35],b:.45,r:[[.2,.0,.45,.2,1.1,'#fff2cc',.12]],f:'motes'},
 seam:{g:['#04141a','#8ff7ff',.45],b:.75,p:[[.5,.58,.5,'#5ff3ff',.2]],h:[.6,.2,'#8ff7ff',.12],f:'motes_teal'},
 kayard:{g:['#18120a','#ffe0a0',.3],b:.4,h:[.55,.2,'#fff0d0',.08],f:'dust'},
 market:{g:['#1a1020','#ffd090',.3],b:.4,f:'dust'},
 kagate:{g:['#141018','#ffe0b0',.3],b:.45,h:[.6,.2,'#ffffff',.08],f:''},
 kbculvert:{g:['#0a0816','#b8a8ff',.4],b:.55,p:[[.5,.5,.35,'#c8b8ff',.12]],h:[.62,.25,'#a898e0',.10],f:'fog drips'},
 docks:{g:['#060c1a','#ffc070',.42],b:.65,h:[.5,.2,'#8fa8d0',.12],f:'fog'},
 archive:{g:['#140c08','#ffc070',.45],b:.6,p:[[.5,.75,.4,'#ffb050',.2]],f:'motes'},
 clinic:{g:['#0c1410','#fff0c0',.35],b:.55,p:[[.3,.25,.25,'#ffe0a0',.14],[.7,.25,.25,'#ffe0a0',.14]],f:'motes'},
 city:{g:['#100616','#ff5a8a',.4],b:.75,h:[.62,.2,'#ff7aa0',.10],f:'fog'},
 kbproving:{g:['#1a1008','#ffe0a0',.3],b:.4,f:'dust'},
 kaboard:{g:['#120c08','#ffd890',.4],b:.5,r:[[.5,.0,.5,.25,1.0,'#ffe8b0',.10]],f:'motes'},
 kapens:{g:['#06070c','#c8d8ff',.45],b:.6,r:[[.5,.0,.5,.18,1.0,'#dce8ff',.14]],f:'fog'},
 pit:{g:['#140804','#ff9a40',.45],b:.65,p:[[.5,.7,.45,'#ff8a30',.2]],f:'embers'},
 mine:{g:['#06101a','#7fe8ff',.4],b:.75,f:'motes_blue'},
 swamp:{g:['#06100c','#b8ffb0',.4],b:.6,h:[.6,.22,'#a8d8b0',.14],f:'fog fireflies'},
 basin:{g:['#060c18','#6fe8ff',.4],b:.75,h:[.62,.2,'#8fd8ff',.10],f:'motes_teal'},
 court:{g:['#14100a','#ffe8b0',.35],b:.55,r:[[.5,.0,.5,.35,1.0,'#fff0c8',.10]],f:'motes'},
 kacellar:{g:['#120804','#ffa050',.45],b:.65,p:[[.45,.75,.4,'#ff8a30',.2]],f:'embers_soft'},
 kbunder:{g:['#100a06','#ffc860',.45],b:.7,p:[[.5,.45,.35,'#ffc050',.2]],f:'motes_gold'},
 forest:{g:['#040a10','#cfe8ff',.4],b:.6,h:[.6,.2,'#9fb8d0',.12],f:'fog fireflies'},
 arena:{g:['#0a0c14','#ffb860',.35],b:.6,h:[.6,.2,'#a0a8b8',.10],f:'rain'},
 rooftop:{g:['#1a1030','#ffd0a0',.35],b:.6,h:[.55,.2,'#ffd8c0',.12],f:''},
 void:{g:['#0a0418','#d08cff',.45],b:.8,f:'stars motes_purple'},
 kbstair:{g:['#08080c','#ffe0b0',.4],b:.6,r:[[.5,.0,.5,.12,1.0,'#fff0d0',.12]],f:'motes'},
 title:{g:['#060814','#ffd080',.4],b:.7,h:[.62,.2,'#8fa0c8',.12],f:'fog'},
 rift:{b:.8,g:['#180404','#ff7040',.35],f:'embers'},
 tower:{b:.6,g:['#201030','#ffd0e0',.3],f:''},
 iceline:{b:.6,g:['#0c1428','#fff0e0',.3],f:'snow'},kell:{b:.65,g:['#0a1028','#ffd890',.35],f:'snow'},tithepost:{b:.5,g:['#101420','#ffffff',.25],f:'snow'},
 lampzero:{b:.8,g:['#0c0804','#ffc860',.45],f:'motes_gold'},rootway:{b:.8,g:['#020a10','#6fffd0',.4],f:'motes_teal'},
 deep:{b:.75,g:['#021018','#7ff0ff',.45],f:'bubbles'},shaft:{b:.75,g:['#040810','#7fd8ff',.4],f:'motes_blue'},
 siegewall:{b:.7,g:['#140806','#ff8a40',.4],f:'embers'},calder:{b:.55,g:['#1a1008','#ffe0a0',.3],f:'motes_gold'},
 harbourdusk:{b:.6,g:['#180c20','#ffb870',.35],f:'motes_gold'},epilogue:{b:.65,g:['#180c20','#ffc880',.35],f:'lanterns'},
 flowerstem:{b:.75,g:['#100820','#ff9ad0',.4],f:'petals'},flowerheart:{b:.8,g:['#200818','#ffb0e0',.4],f:'petals'},
 hush:{b:.6,g:['#04060c','#ffe0a0',.4],f:'fog'},unlitcamp:{b:.65,g:['#08080c','#ffd090',.4],f:'embers_soft'},
 floodcamp:{b:.6,g:['#0c0c14','#ffb860',.35],f:'embers_soft fog'},ironship:{b:.6,g:['#080c14','#ffd090',.35],f:'fog'},
 blackship:{b:.6,g:['#060810','#ffd090',.4],f:'fog'},hollow:{b:.5,g:['#0c0c10','#e0e0e8',.3],f:'fog'},
 ironrow:{b:.6,g:['#0c0a08','#ffc070',.4],f:'motes'},scaletower:{b:.65,g:['#0c0818','#ffd890',.4],f:'motes_gold'},
 weighhouse:{b:.5,g:['#100c14','#fff0c0',.3],f:'motes'},countingroom:{b:.6,g:['#120c08','#ffd090',.4],f:'motes'},
 saltmerelow:{b:.45,g:['#0c1018','#e8f0ff',.3],f:'fog'},whitesails:{b:.45,g:['#101828','#fff8e8',.25],f:''},
 pressout:{b:.5,g:['#0c1018','#f0f8ff',.3],f:'fog'},pressin:{b:.6,g:['#0c1420','#bff4ff',.3],f:'motes'},
 tithe:{b:.5,g:['#0c1828','#fff4d8',.3],f:''},p2archive:{b:.6,g:['#120c08','#ffd090',.4],f:'motes'},
 charter:{b:.7,g:['#060a18','#e8f0ff',.4],f:'fog'},shoresharbour:{b:.45,g:['#14102a','#ffd8a0',.3],f:''},
 examhall:{b:.55,g:['#120c08','#ffe0a0',.4],f:'motes'}
};
function cfg(n){return L[n]||D}
/* ---------- still-layer finish (runs once per built layer) ---------- */
var SM=null,GR=null;
function small(w,h){if(!SM)SM=document.createElement('canvas');SM.width=w;SM.height=h;return SM}
function grain(){if(GR)return GR;GR=document.createElement('canvas');GR.width=GR.height=128;var x=GR.getContext('2d'),im=x.createImageData(128,128),d=im.data,s=1234567;
  for(var i=0;i<d.length;i+=4){s=(s*16807)%2147483647;var v=s%255;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}x.putImageData(im,0,0);return GR}
var NZ=null;
function noise(){if(NZ)return NZ;var N=256,c=document.createElement('canvas');c.width=c.height=N;var x=c.getContext('2d'),im=x.createImageData(N,N),d=im.data,s=97531;
  function r(){s=(s*16807)%2147483647;return s/2147483647}
  var oct=[[8,.5],[16,.25],[32,.15],[64,.1]],grid=oct.map(function(o){var g=[];for(var i=0;i<o[0]*o[0];i++)g.push(r());return g});
  function val(g,n,u,v){u*=n;v*=n;var i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j;fu=fu*fu*(3-2*fu);fv=fv*fv*(3-2*fv);
    function at(a,b){return g[((b%n+n)%n)*n+((a%n+n)%n)]}
    return (at(i,j)*(1-fu)+at(i+1,j)*fu)*(1-fv)+(at(i,j+1)*(1-fu)+at(i+1,j+1)*fu)*fv}
  for(var y=0;y<N;y++)for(var X=0;X<N;X++){var v=0;for(var o=0;o<oct.length;o++)v+=val(grid[o],oct[o][0],X/N,y/N)*oct[o][1];v=Math.max(0,Math.min(255,(v-.5)*2.2*128+128));var q=(y*N+X)*4;d[q]=d[q+1]=d[q+2]=v;d[q+3]=255}
  x.putImageData(im,0,0);NZ=c;return c}
function finish(c,W,H,name){var k=cfg(name),cv=c.canvas,M=Math.max(W,H);
  try{
  // depth and contrast: the picture laid over itself in soft light, then a painted surface (soft noise in several sizes)
  c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.45;c.drawImage(cv,0,0,W,H);c.globalAlpha=.22;c.fillStyle=c.createPattern(noise(),'repeat');c.fillRect(0,0,W,H);c.restore();
  // bloom: a tiny copy, darks pushed down by multiplying it with itself, scaled back up soft and added as light
  if(k.b){var sw=Math.max(8,Math.round(W/7)),sh=Math.max(8,Math.round(H/7)),s=small(sw,sh),x=s.getContext('2d');
    x.globalCompositeOperation='copy';x.drawImage(cv,0,0,sw,sh);x.globalCompositeOperation='multiply';x.drawImage(s,0,0);x.drawImage(s,0,0);
    c.save();c.globalCompositeOperation='screen';c.imageSmoothingEnabled=true;c.globalAlpha=k.b;c.drawImage(s,-W*.01,-H*.01,W*1.02,H*1.02);c.globalAlpha=k.b*.7;c.drawImage(s,-W*.06,-H*.06,W*1.12,H*1.12);c.globalAlpha=k.b*.5;c.drawImage(s,-W*.2,-H*.2,W*1.4,H*1.4);c.restore()}
  // colour grade: cool shadows from the top, warm light from the lower middle (soft-light keeps the drawing readable)
  if(k.g){c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=k.g[2];var gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,k.g[0]);gr.addColorStop(.55,k.g[0]);gr.addColorStop(1,k.g[1]);c.fillStyle=gr;c.fillRect(0,0,W,H);
    var rg=c.createRadialGradient(W*.5,H*.62,0,W*.5,H*.62,M*.6);rg.addColorStop(0,k.g[1]);rg.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=k.g[2]*.7;c.fillStyle=rg;c.fillRect(0,0,W,H);c.restore()}
  // pools of light
  (k.p||[]).forEach(function(p){var r=p[2]*M,x0=p[0]*W,y0=p[1]*H,g2=c.createRadialGradient(x0,y0,0,x0,y0,r);g2.addColorStop(0,p[3]);g2.addColorStop(1,'rgba(0,0,0,0)');
    c.save();c.globalCompositeOperation='screen';c.globalAlpha=p[4];c.fillStyle=g2;c.fillRect(x0-r,y0-r,r*2,r*2);c.restore()});
  // depth haze
  if(k.h){var y0=k.h[0]*H,hh=k.h[1]*H,g3=c.createLinearGradient(0,y0-hh,0,y0+hh);g3.addColorStop(0,'rgba(0,0,0,0)');g3.addColorStop(.5,k.h[2]);g3.addColorStop(1,'rgba(0,0,0,0)');
    c.save();c.globalCompositeOperation='screen';c.globalAlpha=k.h[3];c.fillStyle=g3;c.fillRect(0,y0-hh,W,hh*2);c.restore()}
  // vignette and grain
  c.save();var v=c.createRadialGradient(W/2,H*.48,M*.25,W/2,H*.48,M*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');c.fillStyle=v;c.fillRect(0,0,W,H);
  c.globalCompositeOperation='overlay';c.globalAlpha=.06;c.fillStyle=c.createPattern(grain(),'repeat');c.fillRect(0,0,W,H);c.restore();
  }catch(e){}
}
/* ---------- every frame: light shafts and moving air ---------- */
function h(i,k){var x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
function T(g,n,col,x,y,w,hh,rot,al,bl){if(A.wfx)A.wfx.t(g,n,col,x,y,w,hh,rot,al,bl)}
function rays(g,W,H,t,list){g.save();g.globalCompositeOperation='lighter';
  list.forEach(function(r,i){var x=r[0]*W,y=r[1]*H,len=r[4]*H,a=r[2]*PI+.0001,sp=r[3],al=r[6]*1.5*(.75+.25*sin(t*.6+i*2));
    for(var j=0;j<3;j++){var o=(j-1)*sp*.35+sin(t*.2+j+i)*.02,a0=a-sp/2+o*.5,a1=a+sp/2+o*.5,ex=cos(a),ey=sin(a),
      gr=g.createLinearGradient(x,y,x+ex*len,y+ey*len);gr.addColorStop(0,r[5]);gr.addColorStop(1,'rgba(0,0,0,0)');
      g.globalAlpha=al*(j===1?1:.5);g.fillStyle=gr;g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(a0)*len,y+sin(a0)*len);g.lineTo(x+cos(a1)*len,y+sin(a1)*len);g.closePath();g.fill()}});
  g.restore()}
var COL={motes:'#ffe2b0',motes_gold:'#ffc45c',motes_blue:'#8fd2ff',motes_teal:'#7fffe0',motes_purple:'#c592ff'};
function motes(g,W,H,t,m,col,n,sp){for(var i=0;i<n;i++){var y=H*(1-((h(i,1)+t*sp*(.5+h(i,2)))%1)),x=W*h(i,3)+sin(t*.4+i)*18*m,
  s=(3+h(i,4)*5)*m,a=(.12+.28*h(i,5))*(.6+.4*sin(t*1.3+i*2.1))*Math.min(1,(H-y)/(H*.15),y/(H*.2));T(g,'circle_05',col,x,y,s*2.4,s*2.4,0,a)}}
function embers(g,W,H,t,m,n,sp){for(var i=0;i<n;i++){var p=(h(i,1)+t*sp*(.6+h(i,2)))%1,y=H*(1.02-p*1.1),x=W*h(i,3)+sin(t*1.7+i*3)*22*m*p,
  s=(2+h(i,4)*3.5)*m,a=(.35+.5*h(i,5))*(1-p)*(.7+.3*sin(t*9+i));T(g,'circle_05','#ff8a3a',x,y,s*3,s*3,0,a*.6);T(g,'circle_05','#ffe0a0',x,y,s,s,0,a)}}
function fog(g,W,H,t,m,n,col,al){for(var i=0;i<n;i++){var w=W*(.9+h(i,1)*.8),x=((h(i,2)*1.6+t*.012*(.5+h(i,3)))%1.6-.3)*W,y=H*(.55+h(i,4)*.4);
  T(g,i%2?'smoke_07':'smoke_04',col,x,y,w,w*.45,0,al*(.7+.3*sin(t*.2+i)),null)}}
function rain(g,W,H,t,m){for(var i=0;i<70;i++){var p=(h(i,1)+t*(1.4+h(i,2)*.6))%1,x=W*h(i,3)+p*H*.18,y=p*H*1.1-H*.05,l=(26+h(i,4)*20)*m;
  if(A.wfx)A.wfx.b(g,'trace_07','#c8d6ea',x,y,x+l*.17,y+l,1.6*m,.22+.15*h(i,5))}}
function drips(g,W,H,t,m){for(var i=0;i<10;i++){var p=(h(i,1)+t*(.5+h(i,2)*.4))%1,x=W*h(i,3),y=H*(.1+p*.8),l=10*m;if(A.wfx)A.wfx.b(g,'trace_07','#b8ffd8',x,y,x,y+l,1.4*m,.3*(1-p))}}
function snow(g,W,H,t,m){for(var i=0;i<60;i++){var p=(h(i,1)+t*.05*(.6+h(i,2)))%1,y=p*H*1.1-H*.05,x=W*h(i,3)+sin(t*.8+i*1.7)*20*m,s=(2+h(i,4)*3.5)*m;
  T(g,'circle_05','#ffffff',x,y,s*2.2,s*2.2,0,.35+.35*h(i,5),null)}}
function flies(g,W,H,t,m,col){for(var i=0;i<14;i++){var x=W*(h(i,1)+.05*sin(t*.3+i*1.3)),y=H*(.45+.45*h(i,2)+.04*cos(t*.4+i)),a=Math.max(0,sin(t*1.1+i*2.3));
  T(g,'circle_05',col,x,y,14*m,14*m,0,a*.55);T(g,'circle_05','#ffffff',x,y,4*m,4*m,0,a*.6)}}
function stars(g,W,H,t,m){for(var i=0;i<30;i++){var x=W*h(i,1),y=H*.5*h(i,2),a=.25+.5*Math.max(0,sin(t*1.5+i*2.7));T(g,'star_06','#e8dcff',x,y,10*m,10*m,0,a)}}
function bubbles(g,W,H,t,m){for(var i=0;i<22;i++){var p=(h(i,1)+t*.06*(.6+h(i,2)))%1,y=H*(1.05-p*1.1),x=W*h(i,3)+sin(t+i)*10*m,s=(4+h(i,4)*8)*m;
  T(g,'circle_02','#9ff7ff',x,y,s,s,0,(.15+.25*h(i,5))*Math.min(1,(1-p)*4))}}
function petals(g,W,H,t,m){for(var i=0;i<18;i++){var p=(h(i,1)+t*.04*(.6+h(i,2)))%1,y=p*H*1.1-H*.05,x=W*h(i,3)+sin(t*.7+i*2)*30*m,s=(5+h(i,4)*5)*m;
  T(g,'circle_05','#ffb3d6',x,y,s*2,s*.9,t*.8+i,.35+.3*h(i,5))}}
function lanterns(g,W,H,t,m){for(var i=0;i<9;i++){var p=(h(i,1)+t*.012*(.6+h(i,2)))%1,y=H*(.9-p*.7),x=W*h(i,3)+sin(t*.3+i)*12*m,s=(10+h(i,4)*10)*m,a=(.5+.3*sin(t*2+i))*Math.min(1,(1-p)*3,p*6);
  T(g,'circle_05','#ffb257',x,y,s*3,s*3,0,a*.45);T(g,'circle_05','#fff0c8',x,y,s*.8,s*.8,0,a)}}
function air(g,W,H,t,list){var m=Math.max(.6,Math.min(W,H)/420);
  for(var i=0;i<list.length;i++){var k=list[i];
    if(COL[k])motes(g,W,H,t,m,COL[k],16,.02);else if(k==='embers')embers(g,W,H,t,m,24,.09);else if(k==='embers_soft')embers(g,W,H,t,m,10,.05);
    else if(k==='fog')fog(g,W,H,t,m,4,'#a7b1bd',.09);else if(k==='rain')rain(g,W,H,t,m);else if(k==='drips')drips(g,W,H,t,m);
    else if(k==='snow')snow(g,W,H,t,m);else if(k==='fireflies')flies(g,W,H,t,m,'#c9ff7a');else if(k==='stars')stars(g,W,H,t,m);
    else if(k==='bubbles')bubbles(g,W,H,t,m);else if(k==='petals')petals(g,W,H,t,m);else if(k==='lanterns')lanterns(g,W,H,t,m);
    else if(k==='dust')motes(g,W,H,t,m,'#e8d2a0',12,.012)}}
var FX={};
function install(){var BG=A.art&&A.art._&&A.art._.BG;if(!BG)return;
  Object.keys(BG).forEach(function(n){var B=BG[n];if(!B||B.__hq||typeof B.st!=="function")return;var st=B.st,dyn=B.dyn;B.__hq=1;
    B.st=function(c,W,H,rng,dpr){var r=st.apply(this,arguments);finish(c,W,H,n);return r};
    B.dyn=function(g,W,H,t,opt,data){var r=dyn?dyn.apply(this,arguments):0;var k=cfg(n);
      try{if(k.r)rays(g,W,H,t,k.r);air(g,W,H,t,FX[n]||(FX[n]=(k.f||'').split(' ').filter(Boolean)))}catch(e){}return r}})}
install();
A.bgHQ={L:L,install:install};
})();
