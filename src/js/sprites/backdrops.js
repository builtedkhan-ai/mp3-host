/* Story backdrops (Z's rule, Dec 21 2026: no art drawn in code, only pictures from the web).
   Each scene is one public-domain painting or print from The Met Open Access (CC0), prepared by
   tools/backdrops/build_backdrops.py (credits: tools/backdrops/README.md and Settings > Credits). The picture fills the
   screen around its focus point and drifts very slowly; the moving air on top (dust, embers, fog, rain, snow ...) is made
   only from the downloaded particle textures (ASC.wfx). Pictures are separate files (bg/<scene>.webp), fetched the first
   time a scene is needed and then kept by the offline helper; the rest load quietly in the background. */
(function(){
var A=window.ASC=window.ASC||{};var L=A.bgLib||{},IM={},sin=Math.sin,cos=Math.cos,PI=Math.PI;
function now(){return (window.performance&&performance.now())||Date.now()}
function load(n){var o=IM[n];if(!o){o=IM[n]={ok:0,n:0}}else if(!(o.ok===-1&&o.n<8&&now()-o.ft>2500))return o;
  var im=new Image();im.decoding='async';o.im=im;o.ok=0;
  im.onload=function(){if(o.im===im){o.ok=1;o.t=now()}};im.onerror=function(){if(o.im===im){o.ok=-1;o.ft=now();o.n++}};
  im.src='bg/'+n+'.webp';return o}
function h(i,k){var x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
function T(g,n,col,x,y,w,hh,rot,al,bl){if(A.wfx)A.wfx.t(g,n,col,x,y,w,hh,rot,al,bl)}
var VG={};
function vignette(g,W,H){var k=W+'x'+H,c=VG[k];if(!c){c=document.createElement('canvas');c.width=Math.max(8,Math.round(W/4));c.height=Math.max(8,Math.round(H/4));
  var x=c.getContext('2d'),r=Math.hypot(c.width,c.height)/2,gr=x.createRadialGradient(c.width/2,c.height*.46,r*.35,c.width/2,c.height*.46,r*1.02);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);VG={};VG[k]=c}
  g.drawImage(c,0,0,W,H)}
var COL={motes:'#ffe2b0',motes_gold:'#ffc45c',motes_blue:'#8fd2ff',motes_teal:'#7fffe0',motes_purple:'#c592ff'};
function motes(g,W,H,t,m,col,n,sp){for(var i=0;i<n;i++){var y=H*(1-((h(i,1)+t*sp*(.5+h(i,2)))%1)),x=W*h(i,3)+sin(t*.4+i)*18*m,
  s=(3+h(i,4)*5)*m,a=(.12+.28*h(i,5))*(.6+.4*sin(t*1.3+i*2.1))*Math.min(1,(H-y)/(H*.15),y/(H*.2));T(g,'circle_05',col,x,y,s*2.4,s*2.4,0,a)}}
function embers(g,W,H,t,m,n,sp){for(var i=0;i<n;i++){var p=(h(i,1)+t*sp*(.6+h(i,2)))%1,y=H*(1.02-p*1.1),x=W*h(i,3)+sin(t*1.7+i*3)*22*m*p,
  s=(2+h(i,4)*3.5)*m,a=(.35+.5*h(i,5))*(1-p)*(.7+.3*sin(t*9+i));T(g,'circle_05','#ff8a3a',x,y,s*3,s*3,0,a*.6);T(g,'circle_05','#ffe0a0',x,y,s,s,0,a)}}
function fog(g,W,H,t,m,n,col,al){for(var i=0;i<n;i++){var w=W*(.9+h(i,1)*.8),x=((h(i,2)*1.6+t*.012*(.5+h(i,3)))%1.6-.3)*W,y=H*(.55+h(i,4)*.4);
  T(g,i%2?'smoke_07':'smoke_04',col,x,y,w,w*.45,0,al*(.7+.3*sin(t*.2+i)),null)}}
function rain(g,W,H,t,m){var n=70;for(var i=0;i<n;i++){var p=(h(i,1)+t*(1.4+h(i,2)*.6))%1,x=W*h(i,3)+p*H*.18,y=p*H*1.1-H*.05,l=(26+h(i,4)*20)*m;
  if(A.wfx)A.wfx.b(g,'trace_07','#c8d6ea',x,y,x+l*.17,y+l,1.6*m,.22+.15*h(i,5))}}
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
function swirl(g,W,H,t,m){var s=Math.min(W,H)*.8;g.save();g.translate(W*.5,H*.62);g.scale(1,.32);T(g,'twirl_02','#6fe8ff',0,0,s,s,-t*.25,.22);T(g,'twirl_02','#bff8ff',0,0,s*.55,s*.55,-t*.4,.18);g.restore()}
function glow(g,W,H,t,m,col){var s=Math.min(W,H)*(.55+.05*sin(t*.9));T(g,'circle_05',col,W*.5,H*.5,s,s,0,.16+.05*sin(t*1.3))}
function atmos(g,W,H,t,list){var m=Math.max(.6,Math.min(W,H)/420);
  for(var i=0;i<list.length;i++){var k=list[i];
    if(COL[k])motes(g,W,H,t,m,COL[k],18,.02);else if(k==='embers')embers(g,W,H,t,m,26,.09);else if(k==='embers_soft')embers(g,W,H,t,m,10,.05);
    else if(k==='fog')fog(g,W,H,t,m,4,'#a7b1bd',.10);else if(k==='fog_light')fog(g,W,H,t,m,3,'#ffe6f0',.07);else if(k==='rain')rain(g,W,H,t,m);
    else if(k==='snow')snow(g,W,H,t,m);else if(k==='fireflies')flies(g,W,H,t,m,'#c9ff7a');else if(k==='stars')stars(g,W,H,t,m);
    else if(k==='bubbles')bubbles(g,W,H,t,m);else if(k==='petals')petals(g,W,H,t,m);else if(k==='lanterns')lanterns(g,W,H,t,m);
    else if(k==='swirl')swirl(g,W,H,t,m);else if(k==='glow')glow(g,W,H,t,m,'#ffc45c');else if(k==='glow_pink')glow(g,W,H,t,m,'#ff8fc8');
    else if(k==='dust')motes(g,W,H,t,m,'#e8d2a0',14,.012)}}
var FX={};
function bg(name,g,W,H,t){if(!g)return;W=+W||1;H=+H||1;t=+t||0;if(!L.hasOwnProperty(name))name=L.title?'title':Object.keys(L)[0];
  var d=L[name],o=load(name);g.save();
  try{g.fillStyle='#07080b';g.fillRect(0,0,W,H);
    if(o.ok===1){var a=Math.min(1,(now()-o.t)/450),iw=d[0],ih=d[1],z=1.06+.015*sin(t*.05),s=Math.max(W/iw,H/ih)*z,dw=iw*s,dh=ih*s,
      x=W/2-d[2]*dw+sin(t*.031)*W*.01,y=H/2-d[3]*dh+cos(t*.023)*H*.008;x=Math.min(0,Math.max(W-dw,x));y=Math.min(0,Math.max(H-dh,y));
      g.globalAlpha=a;g.drawImage(o.im,x,y,dw,dh);g.globalAlpha=1;
      atmos(g,W,H,t,FX[name]||(FX[name]=(d[4]||'').split(' ').filter(Boolean)));vignette(g,W,H)}
  }catch(e){}
  g.restore()}
A.bgLoad=function(names){(names||[]).forEach(function(n){if(L[n])load(n)})};
function install(){if(A.art)A.art.bg=bg}
install();
// the title and home pictures first, then every other scene one at a time in the background (skipped on Save-Data)
load('title');load('hub');load('room');
setTimeout(function(){var c=navigator.connection;if(c&&c.saveData)return;var ks=Object.keys(L),i=0;
  (function next(){while(i<ks.length&&IM[ks[i]])i++;if(i>=ks.length)return;var o=load(ks[i++]);var w=setInterval(function(){if(o.ok!==0){clearInterval(w);setTimeout(next,400)}},300)})()},12000);
})();
