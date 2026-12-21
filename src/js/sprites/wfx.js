/* Shared effect helpers for gear powers, knacks, spells and hits (Z's rule, Dec 21 2026: no art drawn in code, only
   sprites from the web). Every picture comes from a downloaded texture (ASC.FXP: Kenney Particle Pack, Picster, pieces of
   Flare art) or flipbook (ASC.VFX: Flare spell art, Cethiel, Reactorcore, Sinestesia, Brackeys VFX Bundle by CodeManu and
   Thomas Iche, Kenney Smoke Particles). These helpers only place, turn, scale, stretch, tint, clip and fade them, the way a
   particle system does. Credits: Settings > Credits. Library: tools/vfx-web/build_lib.py.
   t(g,name,col,x,y,w,h,rot,al,blend)       one texture centred on x,y (blend defaults to 'lighter'; null = normal)
   b(g,name,col,x0,y0,x1,y1,w,al,blend)     a texture stretched from one point to another (Kenney streaks run up/down)
   s(g,key,frame,x,y,w,o)                   one flipbook frame, w wide; o: h, sy, rot, al, blend, tint, flip, own (own anchor)
   at(key,sec,loop)                         the frame for a time in seconds, at the sheet's own speed
   ring(g,x,y,rx,ry,col,al,name)            a ring texture squashed to an ellipse with radii rx, ry
   arc(g,x,y,rx,ry,a0,a1,col,al)            part of a ring (a meter), clipped to the wedge a0..a1
   bolt(g,x0,y0,x1,y1,col,al,w,seed)        Kenney lightning textures stretched between two points
   chain(g,x0,y0,x1,y1,al,sag)              Flare's painted chain repeated along a sagging line
   hue(sec,off)                             a rainbow colour that changes with time, in 24 fixed steps (keeps caches small) */
(function(){
var A=window.ASC=window.ASC||{};
function T(n,col){return A.fxTex?A.fxTex(n,col):null}
function t(g,n,col,x,y,w,h,rot,al,blend){if(!(al>.01)||!(w>.5)||!(h>.5))return;var tx=T(n,col);if(!tx)return;g.save();if(blend!==null)g.globalCompositeOperation=blend||'lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(tx,-w/2,-h/2,w,h);g.restore()}
function b(g,n,col,x0,y0,x1,y1,w,al,blend){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);if(L<1||!(al>.01))return;var tx=T(n,col);if(!tx)return;
  g.save();if(blend!==null)g.globalCompositeOperation=blend||'lighter';g.globalAlpha=Math.min(1,al);g.translate((x0+x1)/2,(y0+y1)/2);g.rotate(Math.atan2(dy,dx)+Math.PI/2);g.drawImage(tx,-w/2,-L*.6,w,L*1.2);g.restore()}
var SI={};function img(k){var v=A.VFX&&A.VFX[k];if(!v)return null;var im=SI[k];if(!im){im=SI[k]=new Image();im.src=v.d}return im.complete&&im.naturalWidth?im:null}
var TF={},TFn=0;function tf(k,im,v,fr,col){var key=k+'|'+fr+'|'+col,c=TF[key];if(c)return c;if(TFn>900){TF={};TFn=0}c=document.createElement('canvas');c.width=v.fw;c.height=v.fh;var x=c.getContext('2d');
  x.drawImage(im,fr*v.fw,0,v.fw,v.fh,0,0,v.fw,v.fh);x.globalCompositeOperation='color';x.fillStyle=col;x.fillRect(0,0,v.fw,v.fh);x.globalCompositeOperation='destination-in';x.drawImage(im,fr*v.fw,0,v.fw,v.fh,0,0,v.fw,v.fh);TF[key]=c;TFn++;return c}
function s(g,k,fr,x,y,w,o){var v=A.VFX&&A.VFX[k],im=img(k);o=o||{};var al=o.al==null?1:o.al;if(!v||!im||!(al>.01)||!(w>.5))return;fr=Math.max(0,Math.min(v.n-1,fr|0));
  var sc=w/v.fw,sy=(o.h?o.h/(v.fh*sc):1)*(o.sy||1),ax=o.own&&v.ax!=null?v.ax:v.fw/2,ay=o.own&&v.ay!=null?v.ay:v.fh/2;
  g.save();if(o.blend!==null)g.globalCompositeOperation=o.blend||'lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(sy!==1)g.scale(1,sy);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-sc:sc,sc);
  if(o.tint)g.drawImage(tf(k,im,v,fr,o.tint),-ax,-ay);else g.drawImage(im,fr*v.fw,0,v.fw,v.fh,-ax,-ay,v.fw,v.fh);g.restore()}
function at(k,sec,loop){var v=A.VFX&&A.VFX[k];if(!v)return 0;var f=Math.floor(Math.max(0,sec)*1000/(v.ms||400)*v.n);return loop?f%v.n:Math.min(v.n-1,f)}
function ring(g,x,y,rx,ry,col,al,n){t(g,n||'circle_02',col,x,y,rx/.36,ry/.36,0,al)}
function arc(g,x,y,rx,ry,a0,a1,col,al){if(!(al>.01)||a1-a0<.02)return;g.save();g.beginPath();g.moveTo(x,y);g.ellipse(x,y,rx*1.6,ry*1.6,0,a0,a1);g.closePath();g.clip();ring(g,x,y,rx,ry,col,al,'circle_02');g.restore()}
function bolt(g,x0,y0,x1,y1,col,al,w,seed){if(!(al>.01))return;var k=seed==null?(Math.random()*4|0):seed|0;w=w||1;
  b(g,k%2?'spark_06':'spark_05',col||'#cfefff',x0,y0,x1,y1,28*w,al);b(g,k&2?'spark_05':'spark_06','#ffffff',x0,y0,x1,y1,12*w,al*.9)}
function chain(g,x0,y0,x1,y1,al,sag){var tx=T('x_chain');if(!tx||!(al>.01))return;var d=Math.hypot(x1-x0,y1-y0);if(d<4)return;sag=sag||0;
  var seg=tx.width*.6,n=Math.max(1,Math.ceil(d/seg)),h=tx.height*.6;b(g,'trace_07','#c9d2da',x0,y0+sag*.5,x1,y1,h*2.2,al*.35);g.save();g.globalAlpha=Math.min(1,al);
  for(var i=0;i<n;i++){var f0=i/n,f1=(i+1)/n,ax=x0+(x1-x0)*f0,ay=y0+(y1-y0)*f0+Math.sin(f0*Math.PI)*sag,bx=x0+(x1-x0)*f1,by=y0+(y1-y0)*f1+Math.sin(f1*Math.PI)*sag,L=Math.hypot(bx-ax,by-ay);
    g.save();g.translate(ax,ay);g.rotate(Math.atan2(by-ay,bx-ax));g.drawImage(tx,0,0,tx.width*Math.min(1,L/seg),tx.height,0,-h/2,L+.5,h);g.restore()}g.restore()}
var HUE=[];(function(){for(var i=0;i<24;i++){var h=i/24*6,c=1,x=1-Math.abs(h%2-1),r=0,gg=0,bb=0;if(h<1){r=c;gg=x}else if(h<2){r=x;gg=c}else if(h<3){gg=c;bb=x}else if(h<4){gg=x;bb=c}else if(h<5){r=x;bb=c}else{r=c;bb=x}
  var m=function(v){return Math.round(140+115*v).toString(16).padStart(2,'0')};HUE.push('#'+m(r)+m(gg)+m(bb))}})();
function hue(sec,off){return HUE[Math.floor(((sec*140+(off||0))%360+360)%360/15)%24]}
/* decode every library picture shortly after the page opens, so an effect never shows blank the first time it plays */
function preload(){var k;for(k in (A.VFX||{}))img(k);var L=['circle_04','light_01','light_01_hd','light_03','trace_01','trace_02','trace_03','trace_06','trace_07','spark_05','spark_06','spark_07','star_04','star_06','star_08','star_09','circle_02','circle_03','circle_05','twirl_01','twirl_02','smoke_04','smoke_07','scorch_01','scorch_02','scorch_03','dirt_01','dirt_03','flare_01','magic_03','fire_01','spark_02','pk_spotlight_1','pk_spotlight_5','pk_spotlight_6','x_chain'];for(var i=0;i<L.length;i++)T(L[i])}
A.wfx={t:t,b:b,s:s,at:at,ring:ring,arc:arc,bolt:bolt,chain:chain,hue:hue,preload:preload};
setTimeout(preload,1200);
})();
