/* Sword knack (blade) effects built only from downloaded sprites (Z's rule, Dec 21 2026: no effect art drawn in code;
   Z asked for the sword skill only, so the other knacks and Ren's spells still use sprites/vfx-crisp.js).
   Every picture here is a downloaded texture or flipbook: Kenney "Particle Pack" textures (CC0, white shapes tinted to
   the skill's colour), Flare game spell strips (CC-BY-SA 3.0, sprites/vfx-web.js) and the OpenGameArt sheets in
   sprites/vfx-sheets.js (Cethiel, Reactorcore, Sinestesia, 13rice; CC0). The code only places, turns, scales,
   tints, clips and fades them, the way a particle system does.
   Layering follows common action-game practice: a dark rim layer for contrast, a coloured body, a white-hot core,
   one sharp impact flipbook, then streaks and sparks that outlive the flash.
   Same calls as ASC.crisp (smear/glint/spikes/cut/shock/bolt/cracks/streak draw now on a 2D context; add(kind,x,y,o)
   queues a short battle effect of fx kind 'sw', drawn by the engine fx loop through ASC.swfx.draw). Helpers:
   tx(g,name,col,x,y,w,h,rot,al,blend) one tinted texture; sheet(g,key,frame,x,y,o) one flipbook frame (o.tint keeps the
   frame's shading and changes its colour); beam(g,name,col,x0,y0,x1,y1,w,al) a texture stretched between two points. */
(function(){
var A=window.ASC=window.ASC||{};var TAU=Math.PI*2;
var PAL={
  blue:{rim:'#0a1f5c',body:'#1f7dff',mid:'#62c8ff',hot:'#d8f7ff',edge:'#ffffff'},
  gold:{rim:'#4a1c00',body:'#ff8a1f',mid:'#ffc85a',hot:'#fff1cf',edge:'#ffffff'},
  pale:{rim:'#1a2a44',body:'#8fb8e8',mid:'#cfe6ff',hot:'#f4fbff',edge:'#ffffff'},
  violet:{rim:'#1e0f5a',body:'#6a5cff',mid:'#a99cff',hot:'#efeaff',edge:'#ffffff'}};
function pal(p){return typeof p==='string'?(PAL[p]||PAL.blue):(p||PAL.blue)}
function rgba(hex,a){var n=parseInt(hex.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+Math.max(0,Math.min(1,a)).toFixed(3)+')'}
function seeded(s){s=(s|0)%2147483647;if(s<=0)s+=2147483646;return function(){s=s*16807%2147483647;return (s-1)/2147483646}}
function T(n,col){return A.fxTex?A.fxTex(n,col):null}
/* one texture, centred on x,y, w wide and h tall (before rotation) */
function tx(g,n,col,x,y,w,h,rot,al,blend){if(al<=.01||w<=.5||h<=.5)return;var t=T(n,col);if(!t)return;g.save();if(blend)g.globalCompositeOperation=blend;g.globalAlpha=Math.min(1,al);g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(t,-w/2,-h/2,w,h);g.restore()}
/* a texture stretched from (x0,y0) to (x1,y1). Kenney's streak and lightning textures run up and down the image. */
function beam(g,n,col,x0,y0,x1,y1,w,al,blend,flip){var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);if(L<1||al<=.01)return;var t=T(n,col);if(!t)return;
  g.save();if(blend!==null)g.globalCompositeOperation=blend||'lighter';g.globalAlpha=Math.min(1,al);g.translate((x0+x1)/2,(y0+y1)/2);g.rotate(Math.atan2(dy,dx)+Math.PI/2);if(flip)g.scale(-1,1);g.drawImage(t,-w/2,-L*.62,w,L*1.24);g.restore()}
/* flipbooks */
var SI={};function sImg(k){var v=A.VFX&&A.VFX[k];if(!v)return null;var im=SI[k];if(!im){im=SI[k]=new Image();im.src=v.d}return im.complete&&im.naturalWidth?im:null}
var TF={};function tintF(k,im,v,fr,col){var key=k+'|'+fr+'|'+col,c=TF[key];if(c)return c;c=document.createElement('canvas');c.width=v.fw;c.height=v.fh;var x=c.getContext('2d');
  x.drawImage(im,fr*v.fw,0,v.fw,v.fh,0,0,v.fw,v.fh);x.globalCompositeOperation='color';x.fillStyle=col;x.fillRect(0,0,v.fw,v.fh);x.globalCompositeOperation='destination-in';x.drawImage(im,fr*v.fw,0,v.fw,v.fh,0,0,v.fw,v.fh);TF[key]=c;return c}
function sheet(g,k,fr,x,y,o){var v=A.VFX&&A.VFX[k],im=sImg(k);o=o||{};var al=o.al==null?1:o.al;if(!v||!im||al<=.01)return;fr=Math.max(0,Math.min(v.n-1,fr|0));var sc=o.sc||1;
  var ax=o.mid||v.ax==null?v.fw/2:v.ax,ay=o.mid||v.ay==null?v.fh/2:v.ay;
  g.save();g.globalCompositeOperation=o.blend||'lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(o.sy&&o.sy!==1)g.scale(1,o.sy);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-sc:sc,o.flipY?-sc:sc);
  if(o.tint)g.drawImage(tintF(k,im,v,fr,o.tint),-ax,-ay);else g.drawImage(im,fr*v.fw,(o.row||0)*v.fh,v.fw,v.fh,-ax,-ay,v.fw,v.fh);g.restore()}
/* clip to the wedge between two angles (sy = ground squash already applied by the caller) */
function wedge(g,cx,cy,R,a0,a1){var lo=Math.min(a0,a1),hi=Math.max(a0,a1);g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,lo,hi);g.closePath();g.clip()}

/* A sword smear: Kenney's "twirl" crescents (thick at one end, thin at the other) turned so the thick head sits on the
   blade, clipped to the swept arc, tinted in layers. aT = tail angle, aH = head angle. sy = ground squash.
   d = 0..1 how far it has broken up (it thins from the tail and fades). o.sym = a symmetric wave (Kenney slash_02). */
function smear(g,cx,cy,R,aT,aH,th,al,sy,P,d,o){if(al<=.01||Math.abs(aH-aT)<.03||R<2)return;P=pal(P);d=d||0;o=o||{};sy=sy||1;
  g.save();g.translate(cx,cy);g.scale(1,sy);
  if(o.sym){ // symmetric crescent: slash_02's outer edge sits at 0.32 of the texture, its middle points down (+90deg)
    var S=R/.32,mid=(aT+aH)/2,rot=mid-Math.PI/2,k=Math.max(.55,Math.min(1.4,Math.abs(aH-aT)/2.6));
    g.rotate(rot);g.scale(k,1);
    var a=al*(1-.5*d);
    g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,.45*a);var t=T('slash_02',P.rim);if(t)g.drawImage(t,-S*.53,-S*.53,S*1.06,S*1.06);
    g.globalCompositeOperation='lighter';
    t=T('slash_02',P.body);if(t){g.globalAlpha=Math.min(1,.95*a);g.drawImage(t,-S/2,-S/2,S,S)}
    t=T('slash_01_hd',P.mid);if(t){g.globalAlpha=Math.min(1,.9*a);g.drawImage(t,-S/2,-S/2,S,S)}
    t=T('slash_01_hd',P.edge);if(t){var S2=S*1.03;g.globalAlpha=Math.min(1,.8*a*(1-d));g.drawImage(t,-S2/2,-S2/2,S2,S2*.98)}
    g.restore();return}
  // twirl_01: outer edge at 0.48 of the texture; its bright sharp head is near +35deg, its soft tail runs back to -125deg
  var S0=R/.48,cw=aH>aT,spn=Math.abs(aH-aT),cut=d*spn*.75,a2=al*(1-.55*d),ft=Math.min(.45,spn*.3);
  // three clip bands so the tail fades in instead of ending on a straight edge
  for(var bnd=0;bnd<3;bnd++){var t0=cut+ft*bnd/3,t1=bnd<2?cut+ft*(bnd+1)/3:spn+.25,ab=a2*(bnd+1)/3;
    g.save();wedge(g,0,0,R*1.4,cw?aT+t0:aT-t1,cw?aT+t1:aT-t0);
    g.rotate(cw?aH-.61:aH+.61);if(!cw)g.scale(1,-1);
    g.globalCompositeOperation='source-over';var tr=T('twirl_01_hd',P.rim);if(tr){g.globalAlpha=Math.min(1,.65*ab);var Sr=S0*1.04;g.drawImage(tr,-Sr/2,-Sr/2,Sr,Sr)}
    g.globalCompositeOperation='lighter';
    var tb=T('twirl_01_hd',P.body);if(tb){g.globalAlpha=Math.min(1,.85*ab);g.drawImage(tb,-S0/2,-S0/2,S0,S0)}
    var tm=T('twirl_03',P.mid);if(tm){var Sm=S0*1.02;g.globalAlpha=Math.min(1,.7*ab);g.drawImage(tm,-Sm/2,-Sm/2,Sm,Sm)}
    var th2=T('twirl_02',P.hot);if(th2){g.globalAlpha=Math.min(1,ab*(1-d));g.drawImage(th2,-S0/2,-S0/2,S0,S0)}
    g.restore()}
  g.restore();
  // a glint riding the head of the blade
  if(o.glint!==false&&d<.5){var hx=cx+Math.cos(aH)*R*.9,hy=cy+Math.sin(aH)*R*.9*sy;glint(g,hx,hy,Math.max(18,th*2.4),aH+Math.PI/2,al*(1-2*d),P)}}
/* star glint: Kenney star_07 in the skill colour under a white one */
function glint(g,x,y,s,rot,al,P){if(al<=.01||s<1)return;P=pal(P);var w=s*2.6;tx(g,'star_07',P.mid,x,y,w,w,rot,al*.75,'lighter');tx(g,'star_07',P.edge,x,y,w*.62,w*.62,rot,al,'lighter')}
/* impact star: Kenney star_08 plus streak textures thrown out from the point */
function spikes(g,x,y,r0,r1,n,rot,w,al,P,seed,sy){if(al<=.01||r1<=r0)return;P=pal(P);sy=sy||1;var rr=seeded(seed||3);
  tx(g,'star_08',P.mid,x,y,r1*1.6,r1*1.6*sy,rot,al*.45,'lighter');
  for(var i=0;i<n;i++){var a=rot+i/n*TAU+(rr()-.5)*.5,l=r0+(r1-r0)*(.45+.55*rr()),c=Math.cos(a),s=Math.sin(a);
    beam(g,'trace_01',i%2?P.mid:P.hot,x+c*r0*.6,y+s*r0*.6*sy,x+c*l,y+s*l*sy,Math.max(4,w*5),al,'lighter')}}
/* a straight cut across a target: Kenney trace_07 streak, coloured under white */
function cut(g,x,y,len,ang,w,al,P){if(al<=.01||len<2)return;P=pal(P);var c=Math.cos(ang)*len/2,s=Math.sin(ang)*len/2;
  beam(g,'trace_07',P.body,x-c,y-s,x+c,y+s,w*9,al*.85,'lighter');beam(g,'trace_07',P.edge,x-c,y-s,x+c,y+s,w*4,al,'lighter')}
/* ground ring: Kenney circle_02 (ring at ~0.31 of the texture), squashed by sy */
function shock(g,x,y,r,w,al,P,sy,ticks,rot){if(al<=.01||r<1)return;P=pal(P);sy=sy||1;var S=r/.31;
  tx(g,'circle_02',P.body,x,y,S*1.04,S*1.04*sy,0,al*.8,'lighter');tx(g,'circle_02',P.hot,x,y,S,S*sy,0,al,'lighter');
  if(ticks)tx(g,'light_02',P.mid,x,y,S*1.2,S*1.2*sy,rot||0,al*.45,'lighter')}
/* lightning between two points: Kenney spark_05/spark_06 bolt textures stretched along the line */
function bolt(g,x0,y0,x1,y1,al,P,w,seed,amp){if(al<=.01)return;P=pal(P);w=w||2;var rr=seeded(seed||Math.random()*1e9),n=rr()<.5?'spark_05_hd':'spark_06_hd',fl=rr()<.5;
  var L=Math.hypot(x1-x0,y1-y0),ww=Math.max(14,Math.min(60,L*.28))*(w/1.6);
  beam(g,n,P.body,x0,y0,x1,y1,ww*1.25,al*.7,'lighter',fl);beam(g,n,P.hot,x0,y0,x1,y1,ww,al*.75,'lighter',fl);return null}
/* ground cracks: Cethiel "Earth Impact" crack flipbook for blue, Kenney scorch marks in the skill colour otherwise */
function cracks(g,x,y,R,n,al,P,sy,seed,grow){if(al<=.01)return;sy=sy||.45;grow=grow==null?1:grow;var Pp=pal(P);
  if(P==='blue'||!P){sheet(g,'crack',Math.min(4,grow*2.5),x,y,{sc:R*1.1/140,sy:sy*1.3,al:al*.6,rot:(seed||0)%6});return}
  tx(g,'scorch_02','#120804',x,y,R*2.2*grow,R*2.2*grow*sy,(seed||0)%6,al*.7,'source-over');
  tx(g,'scorch_03',Pp.body,x,y,R*2*grow,R*2*grow*sy,(seed||0)%5,al,'lighter');tx(g,'scorch_01',Pp.hot,x,y,R*1.1*grow,R*1.1*grow*sy,(seed||0)%4,al*.8,'lighter')}
/* a lunge streak from (x0,y0) to (x1,y1): Kenney trace textures in layers, plus side speed streaks */
function streak(g,x0,y0,x1,y1,w,al,P,seed){if(al<=.01)return;P=pal(P);var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);if(L<4)return;var nx=-dy/L,ny=dx/L,rr=seeded(seed||5);
  beam(g,'trace_07',P.body,x0,y0,x1,y1,w*7,al*.75,'lighter');beam(g,'trace_06',P.mid,x0,y0,x1,y1,w*4,al,'lighter');beam(g,'trace_07',P.edge,x0,y0,x1,y1,w*1.4,al*.6,'lighter');
  for(var i=0;i<5;i++){var off=(rr()*2-1)*w*1.6,f0=.1+rr()*.4,f1=Math.min(1,f0+.3+rr()*.3);beam(g,'trace_01',i%2?P.hot:P.mid,x0+dx*f0+nx*off,y0+dy*f0+ny*off,x0+dx*f1+nx*off,y0+dy*f1+ny*off,6,al*.85,'lighter')}}
/* Cethiel's "Weapon Slash Effect" (blue, CC0; ASC.VFX.sl, 6 frames x 5 rows of 126x150). Measured from the frames:
   row 0 = a crescent turning round (circle centre 60.6,68.2, r 31), row 2 = a swing arc whose head runs clockwise from the top
   (-90deg) to lower left (+120deg) round (70.3,78.7), r 29, row 3 = a thrust, row 4 = a cut line along 2.37 rad (centre 66,82).
   slf() draws one frame with a chosen anchor; dark=1 lays a normal-blend copy under the glow so it reads on bright floors. */
function slf(g,row,fr,x,y,o){var v=A.VFX&&A.VFX.sl,im=sImg('sl');if(!v||!im)return;o=o||{};var al=o.al==null?1:o.al;if(al<=.01)return;fr=Math.max(0,Math.min(5,fr|0));var sc=o.sc||1;
  g.save();g.translate(x,y);if(o.sy&&o.sy!==1)g.scale(1,o.sy);if(o.rot)g.rotate(o.rot);g.scale(sc,o.flipY?-sc:sc);
  if(o.dark){g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,al*o.dark);g.drawImage(im,fr*126,row*150,126,150,-o.ax,-o.ay,126,150)}
  g.globalCompositeOperation=o.blend||'lighter';g.globalAlpha=Math.min(1,al);g.drawImage(im,fr*126,row*150,126,150,-o.ax,-o.ay,126,150);g.restore()}
/* the hero swing arc for one cut: a0 = where the blade starts, a1 = where it ends (a1>a0 = clockwise), q = 0..1 of the cut */
function arc(g,cx,cy,R,a0,a1,q,al,sy){if(al<=.01||q<0)return;var cw=a1>a0,sc=R/29,fr=Math.min(5,q*7);
  slf(g,2,fr,cx,cy,{sy:sy,rot:cw?a0+Math.PI/2:a0-Math.PI/2,flipY:!cw,sc:sc,ax:70.3,ay:78.7,al:al,dark:.55});
  if(fr>=1)slf(g,2,fr-1,cx,cy,{sy:sy,rot:cw?a0+Math.PI/2:a0-Math.PI/2,flipY:!cw,sc:sc*.97,ax:70.3,ay:78.7,al:al*.45})}
/* the finisher whirlwind: two of Cethiel's turning crescents riding round Ren, half a turn apart */
function whirl(g,cx,cy,R,ang,q,al,sy,dir){if(al<=.01)return;var sc=R/31,fr=(q*14)%6;
  for(var i=0;i<2;i++)slf(g,0,fr,cx,cy,{sy:sy,rot:ang+i*Math.PI,flipY:dir<0,sc:sc,ax:60.6,ay:68.2,al:al*(i?.75:1),dark:.4})}
/* a flying sword wave: the full crescent frame (convex side measured at -3.07 rad), convex side forward */
function wave(g,x,y,a,w,al){if(al<=.01)return;var sc=w*1.35/96;
  slf(g,0,4,x,y,{rot:a+3.07,sc:sc,ax:47,ay:67.2,al:al,dark:.5});slf(g,1,3,x,y,{rot:a+3.07,sc:sc*.8,ax:47,ay:67.2,al:al*.5})}
/* ---- queued battle effects (drawn by the engine fx loop) ---- */
var eo=function(x){return 1-Math.pow(1-x,3)};
var K={
  /* sword hit: Cethiel cross-cut flipbook, a streak cut along the swing, Flare spark burst and a star glint */
  hit:function(g,f,q){var k=f.big?1.35:1,P=f.p||'blue',fade=q<.35?1:1-(q-.35)/.65;
    slf(g,4,q*6,f.x,f.y,{rot:f.rot-2.37,sc:(f.big?1.25:.95)*(1+.15*q),ax:66,ay:82,al:fade,dark:.6});
    if(f.big)cut(g,f.x,f.y,(60+30*eo(Math.min(1,q/.3)))*k,f.rot,2.4*(1-q*.7)*k,fade*.7,P);
    if(q<.45)spikes(g,f.x,f.y,5*k,(12+22*eo(q/.45))*k,f.big?6:4,f.rot+.3,2*k*(1-q),.8*(1-q/.45),P,f.seed);
    if(f.big&&q<.3)glint(g,f.x,f.y,22*(1-q),f.rot+Math.PI/2,.7*(1-q/.3),P)},
  /* small spark for bolts, chains and mote hits: star burst, streaks, glint */
  spark:function(g,f,q){var k=f.s||1,P=f.p||'blue';spikes(g,f.x,f.y,3*k,(8+16*eo(q))*k,f.n||5,f.rot||0,1.8*k*(1-q),1-q,P,f.seed);if(q<.5)glint(g,f.x,f.y,13*k*(1-q),f.rot||0,1-q*2,P)},
  /* sword finisher burst: Cethiel shock-ring flipbook on the ground, crack flipbook, Kenney ring, Flare dust ring */
  nova:function(g,f,q){var P=f.p||'blue',R=f.r||150,e=eo(q),sy=.55;
    cracks(g,f.x,f.y+6,R*.9,9,(q<.15?q/.15:1)*(1-q),P,.42,f.seed,Math.min(1,q*4));
    sheet(g,'shock',2+q*8,f.x,f.y,{sc:R*1.9/170,sy:sy,al:.7*(1-q)});
    shock(g,f.x,f.y,R*.25+R*.85*e,7*(1-q)+1,(1-q)*.55,P,sy,0,f.seed);
    sheet(g,'flQuake',1+q*3,f.x,f.y+8,{sc:R*2/186,al:(1-q)*.55,blend:'source-over'});
    }
};
function draw(g,f){var d=K[f.c];if(!d)return;var q=1-Math.max(0,f.l)/f.m;if(q<0||q>1)return;try{d(g,f,q)}catch(e){}}
function add(kind,x,y,o){var B=A.eng&&A.eng.B;if(!B||!B.fx||B.fx.length>=320)return null;var f={k:'sw',c:kind,x:x,y:y,l:0,m:.3,seed:(Math.random()*1e9)|0};for(var k in o)f[k]=o[k];f.l=f.m;B.fx.push(f);return f}
A.swfx={slf:slf,arc:arc,whirl:whirl,wave:wave,PAL:PAL,smear:smear,glint:glint,spikes:spikes,cut:cut,shock:shock,bolt:bolt,cracks:cracks,streak:streak,draw:draw,add:add,K:K,rgba:rgba,tx:tx,beam:beam,sheet:sheet,pal:pal};
})();
