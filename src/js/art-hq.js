/* High-quality redraws of the most-seen story backdrops (Z, Dec 21 2026: "make them yourself but make it high quality",
   "use the remaining credits and make them higher quality"). Each scene is built in true one-point perspective from many
   layers: sky, far silhouettes, facades with windows, roofs and chimneys, a cobbled or planked floor, lamps, and wet
   reflections, all lit by the scene's own light sources. sprites/backdrops.js then adds bloom, grade, haze and moving air.
   Replaces BG.<name> from js/art/* for the scenes listed at the bottom. */
(function(){
var A=window.ASC,_=A&&A.art&&A.art._;if(!_)return;var BG=_.BG;
var sin=Math.sin,cos=Math.cos,PI=Math.PI,min=Math.min,max=Math.max,abs=Math.abs,floor=Math.floor;
function lerp(a,b,t){return a+(b-a)*t}
function hx(c){if(c.charAt(0)==='r')return c.replace(/[^0-9,]/g,'').split(',').slice(0,3).map(Number);c=c.replace('#','');if(c.length===3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
function mixc(a,b,t){var p=hx(a),q=hx(b);return 'rgb('+[0,1,2].map(function(i){return Math.round(p[i]+(q[i]-p[i])*t)}).join(',')+')'}
function rgba(c,a){var p=hx(c);return 'rgba('+p[0]+','+p[1]+','+p[2]+','+a+')'}
function poly(g,p){g.beginPath();g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()}
function quad(g,a,b,c2,d,fill){g.fillStyle=fill;poly(g,[a[0],a[1],b[0],b[1],c2[0],c2[1],d[0],d[1]]);g.fill()}
function glow(g,x,y,r,col,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,a));gr.addColorStop(.35,rgba(col,a*.35));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function vg(g,x0,y0,x1,y1,stops){var gr=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(function(s){gr.addColorStop(s[0],s[1])});return gr}
/* perspective: a world point (X right, Y down, D depth >= 1) seen from a vanishing point */
function P(V,X,Y,D){return [V.x+X/D,V.y+Y/D]}
/* a point on a facade quad: s along depth (0 near .. 1 far, interpolated in 1/D so it is true perspective), v up (0 floor .. 1 top) */
function onFace(V,X,D0,D1,Y0,Y1,s,v){var iz=lerp(1/D0,1/D1,s),D=1/iz;return P(V,X,lerp(Y0,Y1,v),D)}
function sky(g,W,H,hz,R,top,mid,low,u){g.fillStyle=vg(g,0,0,0,hz,[[0,top],[.55,mid],[1,low]]);g.fillRect(0,0,W,hz+2);
  for(var i=0;i<70;i++){var x=R()*W,y=R()*hz*.55,a=.3+R()*.6;g.fillStyle='rgba(255,240,230,'+a*(1-y/(hz*.55))+')';g.fillRect(x,y,(R()<.1?1.6:.9)*u,(R()<.1?1.6:.9)*u)}}
function clouds(g,W,H,y0,y1,R,col,hi,u,n){for(var i=0;i<n;i++){var cx=R()*W*1.2-W*.1,cy=lerp(y0,y1,R()),w=(90+R()*200)*u,h=w*(.12+R()*.08);
  for(var k=0;k<7;k++){var x=cx+(R()-.5)*w,y=cy+(R()-.5)*h*.6,rx=w*(.18+R()*.2),ry=h*(.4+R()*.4);
    var gr=g.createRadialGradient(x,y-ry*.3,0,x,y,rx);gr.addColorStop(0,rgba(hi,.22));gr.addColorStop(.6,rgba(col,.18));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI*2);g.fill()}}}

/* ================= LANTERN ROW (hub): a gaslit terraced street at dusk ================= */
function hubSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.47:.5)},S=max(W,H*.9),GY=H*.62,XL=-S*.52,XR=S*.52,DM=9,fogc='#c98a8a',data={lamps:[],wins:[]};
  // sky and far skyline
  sky(c,W,H,V.y+2,R,'#140a2a','#5a2a5a','#e88a6a',u);
  clouds(c,W,H,H*.06,V.y*.8,R,'#6a3a6a','#ffb090',u,7);
  var sun=c.createRadialGradient(V.x,V.y,0,V.x,V.y,S*.45);sun.addColorStop(0,'rgba(255,190,120,.55)');sun.addColorStop(1,'rgba(255,150,120,0)');c.fillStyle=sun;c.fillRect(0,0,W,V.y+4);
  // distant clock tower and roofs at the end of the street
  var fx=V.x,fs=u*1.0;c.fillStyle='#3a2140';
  for(var i=-6;i<=6;i++){var bw=(18+R()*22)*fs,bh=(14+R()*30)*fs,bx=fx+i*bw*.9;c.fillRect(bx-bw/2,V.y-bh,bw,bh+2);c.beginPath();c.moveTo(bx-bw/2-2*fs,V.y-bh);c.lineTo(bx,V.y-bh-10*fs);c.lineTo(bx+bw/2+2*fs,V.y-bh);c.fill()}
  c.fillStyle='#2e1a36';c.fillRect(fx-9*fs,V.y-92*fs,18*fs,92*fs);c.beginPath();c.moveTo(fx-12*fs,V.y-92*fs);c.lineTo(fx,V.y-122*fs);c.lineTo(fx+12*fs,V.y-92*fs);c.fill();
  c.fillStyle='#ffe2a8';c.beginPath();c.arc(fx,V.y-74*fs,5.5*fs,0,PI*2);c.fill();c.strokeStyle='#6a4020';c.lineWidth=.8*fs;c.beginPath();c.moveTo(fx,V.y-74*fs);c.lineTo(fx,V.y-78*fs);c.moveTo(fx,V.y-74*fs);c.lineTo(fx+3*fs,V.y-73*fs);c.stroke();
  // street (cobbles in perspective)
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#5a4048'],[.25,'#4a3438'],[1,'#2a1c20']]);c.fillRect(0,V.y,W,H-V.y);
  for(var r=0;r<70;r++){var D=1+Math.pow(r/70,2.2)*(DM-1)*1.2,y=V.y+GY/D,y2=V.y+GY/(D+.15);if(y>H+20)continue;var rh=max(.6,(y-y2));
    var xa=V.x+XL*.92/D,xb=V.x+XR*.92/D,n=floor((xb-xa)/(rh*2.2))+1,off=(r%2)*.5;
    for(var k=0;k<n;k++){var x=xa+(k+off)*(xb-xa)/n,w=(xb-xa)/n*.46,sh=R()*.18;
      c.fillStyle='rgba('+floor(70+sh*90)+','+floor(54+sh*70)+','+floor(60+sh*60)+','+(.55+R()*.3)+')';c.beginPath();c.ellipse(x,y-rh*.3,w,rh*.42,0,0,PI*2);c.fill();
      if(R()<.5){c.fillStyle='rgba(255,200,160,'+(.08+R()*.1)/max(1,D*.6)+')';c.beginPath();c.ellipse(x-w*.2,y-rh*.45,w*.5,rh*.16,0,0,PI*2);c.fill()}}}
  // gutters along both kerbs
  [XL*.92,XR*.92].forEach(function(X){c.strokeStyle='rgba(20,10,14,.6)';c.lineWidth=2*u;c.beginPath();var a=P(V,X,GY,1),b=P(V,X,GY,DM*1.3);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  // pavements
  [[XL,XL*.92],[XR,XR*.92]].forEach(function(p){quad(c,P(V,p[0],GY,1),P(V,p[1],GY,1),P(V,p[1],GY,DM*1.3),P(V,p[0],GY,DM*1.3),'#3e2c30');
    quad(c,P(V,p[1],GY,1),P(V,p[1],GY-6*u,1),P(V,p[1],GY-6*u,DM*1.3),P(V,p[1],GY,DM*1.3),'#6a5058')});
  // houses on both sides, far to near so near ones overlap
  var houses=[];[-1,1].forEach(function(side){var d=1;while(d<DM){var w=.55+R()*.75;houses.push({side:side,d0:d,d1:min(DM,d+w),h:H*(port?(.95+R()*.5):(.55+R()*.4)),col:['#6a4a52','#7a5040','#5a4a5e','#6e5a48','#4e4658','#7a5a5a'][floor(R()*6)],roof:['#2a1c28','#3a2226','#2c2430'][floor(R()*3)],k:R()});d+=w}});
  houses.sort(function(a,b){return b.d0-a.d0});
  houses.forEach(function(o){var X=o.side<0?XL:XR,Y0=GY-6*u,Y1=GY-o.h,D0=o.d0,D1=o.d1,depthT=min(1,(D0-1)/(DM-1)),
    base=mixc(o.col,fogc,depthT*.55),dark=mixc(o.col,'#120a14',.45+depthT*.1);
    var a=P(V,X,Y0,D0),b=P(V,X,Y0,D1),cc=P(V,X,Y1,D1),d=P(V,X,Y1,D0);
    var gr=c.createLinearGradient(0,d[1],0,a[1]);gr.addColorStop(0,dark);gr.addColorStop(.6,base);gr.addColorStop(1,mixc(base,'#ffb070',.15));quad(c,a,b,cc,d,gr);
    // timber framing / plaster lines
    c.strokeStyle=rgba('#1a0e10',.35);c.lineWidth=max(.5,1.4*u/D0);
    for(var f=1;f<4;f++){var p0=onFace(V,X,D0,D1,Y0,Y1,0,f/4),p1=onFace(V,X,D0,D1,Y0,Y1,1,f/4);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
    // windows: 2 columns x 3 floors, ground floor a shop window or door
    var cols=o.d1-o.d0>.9?3:2;
    for(var fl=0;fl<3;fl++)for(var cl=0;cl<cols;cl++){var s0=(cl+.28)/cols,s1=(cl+.72)/cols,v0=.12+fl*.29,v1=v0+(fl?.15:.2);
      var lit=o.k*7%1>.25?R()<.72:R()<.35,wc=lit?(R()<.5?'#ffc870':'#ffb060'):'#1a1426';
      var q0=onFace(V,X,D0,D1,Y0,Y1,s0,v0),q1=onFace(V,X,D0,D1,Y0,Y1,s1,v0),q2=onFace(V,X,D0,D1,Y0,Y1,s1,v1),q3=onFace(V,X,D0,D1,Y0,Y1,s0,v1);
      quad(c,[q0[0],q0[1]+1],[q1[0],q1[1]+1],[q2[0],q2[1]-1],[q3[0],q3[1]-1],'#1c1014');
      var ig=c.createLinearGradient(0,q3[1],0,q0[1]);ig.addColorStop(0,lit?mixc(wc,'#ffffff',.25):'#2a2440');ig.addColorStop(1,lit?mixc(wc,'#a04020',.35):'#120e1c');quad(c,q0,q1,q2,q3,ig);
      if(lit){var m0=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v0),m1=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v1);c.strokeStyle='#2a1810';c.lineWidth=max(.4,1.1*u/D0);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke();
        var mm=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,(v0+v1)/2);data.wins.push([mm[0],mm[1],(q1[0]-q0[0]),D0]);
        // light spilling onto the street below
        if(fl===0){var g0=P(V,X*.93,GY,lerp(D0,D1,(s0+s1)/2));c.save();c.globalCompositeOperation='lighter';c.fillStyle=vg(c,0,g0[1]-2,0,g0[1]+40*u/D0,[[0,rgba(wc,.28/D0)],[1,rgba(wc,0)]]);c.fillRect(g0[0]-abs(q1[0]-q0[0])*1.4,g0[1]-2,abs(q1[0]-q0[0])*2.8,40*u/D0);c.restore()}}
      // sill
      c.strokeStyle=rgba('#d8b0a0',.35);c.lineWidth=max(.4,1.2*u/D0);c.beginPath();c.moveTo(q0[0],q0[1]+1.5*u/D0);c.lineTo(q1[0],q1[1]+1.5*u/D0);c.stroke()}
    // eave and gable roof seen from the street: a dark band and a ridge rising behind
    var rTop=GY-o.h-H*(.08+o.k*.06),e0=P(V,X*1.03,Y1,D0),e1=P(V,X*1.03,Y1,D1),r0=P(V,X*1.15,rTop,lerp(D0,D1,.5));
    c.fillStyle=mixc(o.roof,fogc,depthT*.4);poly(c,[d[0],d[1],cc[0],cc[1],e1[0],e1[1],r0[0],r0[1],e0[0],e0[1]]);c.fill();
    c.strokeStyle=rgba('#ffb080',.25);c.lineWidth=max(.5,1.2*u/D0);c.beginPath();c.moveTo(d[0],d[1]);c.lineTo(cc[0],cc[1]);c.stroke();
    // chimney
    if(o.k>.35){var ch=P(V,X*1.12,rTop+H*.02,lerp(D0,D1,.7)),cw=10*u/D0,chh=28*u/D0;c.fillStyle=mixc('#3a2420',fogc,depthT*.4);c.fillRect(ch[0]-cw/2,ch[1]-chh,cw,chh);c.fillStyle=mixc('#5a3a30',fogc,depthT*.4);c.fillRect(ch[0]-cw*.65,ch[1]-chh,cw*1.3,cw*.35);data.smoke=data.smoke||[];data.smoke.push([ch[0],ch[1]-chh,u/D0])}
    // seam between houses
    c.strokeStyle='rgba(10,5,8,.5)';c.lineWidth=max(.6,2*u/D0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(d[0],d[1]);c.stroke()});
  // gas lamps along both kerbs
  [-1,1].forEach(function(side){for(var d=1.25;d<DM;d+=1.35){var X=(side<0?XL:XR)*.88,b=P(V,X,GY-6*u,d),t=P(V,X,GY-H*.42,d),s=1/d;
    c.strokeStyle='#120a0e';c.lineWidth=max(1,5*u*s);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.stroke();
    c.fillStyle='#120a0e';c.fillRect(t[0]-7*u*s,t[1]-2*u*s,14*u*s,3*u*s);
    var lx=t[0],ly=t[1]-10*u*s;c.fillStyle='#ffe6b0';poly(c,[lx-6*u*s,ly-8*u*s,lx+6*u*s,ly-8*u*s,lx+4*u*s,ly+8*u*s,lx-4*u*s,ly+8*u*s]);c.fill();
    c.fillStyle='#120a0e';poly(c,[lx-8*u*s,ly-8*u*s,lx+8*u*s,ly-8*u*s,lx,ly-15*u*s]);c.fill();
    c.save();c.globalCompositeOperation='lighter';glow(c,lx,ly,70*u*s,'#ffb860',.55);var gp=P(V,X*.9,GY,d);
    c.fillStyle=vg(c,gp[0],gp[1],gp[0],gp[1]+90*u*s,[[0,'rgba(255,190,110,'+.35*s+')'],[1,'rgba(255,170,90,0)']]);c.fillRect(gp[0]-6*u*s,gp[1],12*u*s,90*u*s);c.restore();
    data.lamps.push([lx,ly,u*s])}});
  // wet sheen: long reflections of the lamps on the cobbles
  // notice board near the front left
  var nb=P(V,XL*.8,GY,1.15),nbw=46*u,nbh=34*u;c.fillStyle='#24140e';c.fillRect(nb[0]-2*u,nb[1]-nbh-34*u,4*u,nbh+34*u);c.fillRect(nb[0]+nbw-2*u,nb[1]-nbh-34*u,4*u,nbh+34*u);
  c.fillStyle='#5a3a24';c.fillRect(nb[0]-4*u,nb[1]-nbh-36*u,nbw+8*u,nbh);c.fillStyle='#3a2416';c.fillRect(nb[0]-6*u,nb[1]-nbh-40*u,nbw+12*u,5*u);
  for(var p=0;p<5;p++){c.save();c.translate(nb[0]+5*u+p*8*u,nb[1]-nbh-30*u+(p%2)*8*u);c.rotate((R()-.5)*.2);c.fillStyle=['#e8dcc0','#d8c8a8','#f0e4cc'][p%3];c.fillRect(0,0,8*u,11*u);c.fillStyle='rgba(60,40,30,.45)';for(var l=0;l<3;l++)c.fillRect(1.5*u,2.5*u+l*2.6*u,5*u,.7*u);c.restore()}
  // near ground shadow so characters stand on something
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(10,4,8,0)'],[1,'rgba(10,4,8,.55)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function marketSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.47:.5)},S=max(W,H*.9),GY=H*.62,XL=-S*.52,XR=S*.52,DM=9,fogc='#b8c8d8',data={lamps:[],wins:[]};
  // sky and far skyline
  sky(c,W,H,V.y+2,R,'#4a7ab8','#8ab4d8','#f0e0c8',u);c.fillStyle=vg(c,0,0,0,V.y,[[0,'#4a7ab8'],[.6,'#9ac0e0'],[1,'#f4e6d0']]);c.fillRect(0,0,W,V.y+2);
  clouds(c,W,H,H*.05,V.y*.7,R,'#c8d4e4','#ffffff',u,9);clouds(c,W,H,H*.05,V.y*.7,R,'#c8d4e4','#ffffff',u,6);
  var sun=c.createRadialGradient(V.x,V.y,0,V.x,V.y,S*.45);sun.addColorStop(0,'rgba(255,245,220,.5)');sun.addColorStop(1,'rgba(255,240,220,0)');c.fillStyle=sun;c.fillRect(0,0,W,V.y+4);
  // distant clock tower and roofs at the end of the street
  var fx=V.x,fs=u*1.0;c.fillStyle='#8a94a8';
  for(var i=-6;i<=6;i++){var bw=(18+R()*22)*fs,bh=(14+R()*30)*fs,bx=fx+i*bw*.9;c.fillRect(bx-bw/2,V.y-bh,bw,bh+2);c.beginPath();c.moveTo(bx-bw/2-2*fs,V.y-bh);c.lineTo(bx,V.y-bh-10*fs);c.lineTo(bx+bw/2+2*fs,V.y-bh);c.fill()}
  c.fillStyle='#7a8498';c.fillRect(fx-9*fs,V.y-92*fs,18*fs,92*fs);c.beginPath();c.moveTo(fx-12*fs,V.y-92*fs);c.lineTo(fx,V.y-122*fs);c.lineTo(fx+12*fs,V.y-92*fs);c.fill();
  c.fillStyle='#ffe2a8';c.beginPath();c.arc(fx,V.y-74*fs,5.5*fs,0,PI*2);c.fill();c.strokeStyle='#6a4020';c.lineWidth=.8*fs;c.beginPath();c.moveTo(fx,V.y-74*fs);c.lineTo(fx,V.y-78*fs);c.moveTo(fx,V.y-74*fs);c.lineTo(fx+3*fs,V.y-73*fs);c.stroke();
  // street (cobbles in perspective)
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#a89a8a'],[.25,'#9a8a78'],[1,'#6a5a4a']]);c.fillRect(0,V.y,W,H-V.y);
  for(var r=0;r<70;r++){var D=1+Math.pow(r/70,2.2)*(DM-1)*1.2,y=V.y+GY/D,y2=V.y+GY/(D+.15);if(y>H+20)continue;var rh=max(.6,(y-y2));
    var xa=V.x+XL*.92/D,xb=V.x+XR*.92/D,n=floor((xb-xa)/(rh*2.2))+1,off=(r%2)*.5;
    for(var k=0;k<n;k++){var x=xa+(k+off)*(xb-xa)/n,w=(xb-xa)/n*.46,sh=R()*.18;
      c.fillStyle='rgba('+floor(130+sh*90)+','+floor(116+sh*70)+','+floor(100+sh*60)+','+(.55+R()*.3)+')';c.beginPath();c.ellipse(x,y-rh*.3,w,rh*.42,0,0,PI*2);c.fill();
      if(R()<.5){c.fillStyle='rgba(255,200,160,'+(.08+R()*.1)/max(1,D*.6)+')';c.beginPath();c.ellipse(x-w*.2,y-rh*.45,w*.5,rh*.16,0,0,PI*2);c.fill()}}}
  // gutters along both kerbs
  [XL*.92,XR*.92].forEach(function(X){c.strokeStyle='rgba(20,10,14,.6)';c.lineWidth=2*u;c.beginPath();var a=P(V,X,GY,1),b=P(V,X,GY,DM*1.3);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  // pavements
  [[XL,XL*.92],[XR,XR*.92]].forEach(function(p){quad(c,P(V,p[0],GY,1),P(V,p[1],GY,1),P(V,p[1],GY,DM*1.3),P(V,p[0],GY,DM*1.3),'#3e2c30');
    quad(c,P(V,p[1],GY,1),P(V,p[1],GY-6*u,1),P(V,p[1],GY-6*u,DM*1.3),P(V,p[1],GY,DM*1.3),'#6a5058')});
  // houses on both sides, far to near so near ones overlap
  var houses=[];[-1,1].forEach(function(side){var d=1;while(d<DM){var w=.55+R()*.75;houses.push({side:side,d0:d,d1:min(DM,d+w),h:H*(port?(.95+R()*.5):(.55+R()*.4)),col:['#d8b890','#c89878','#e0c8a0','#b8a088','#d0a888','#e8d0b0'][floor(R()*6)],roof:['#8a4a38','#7a3e30','#6a4a40'][floor(R()*3)],k:R()});d+=w}});
  houses.sort(function(a,b){return b.d0-a.d0});
  houses.forEach(function(o){var X=o.side<0?XL:XR,Y0=GY-6*u,Y1=GY-o.h,D0=o.d0,D1=o.d1,depthT=min(1,(D0-1)/(DM-1)),
    base=mixc(o.col,fogc,depthT*.55),dark=mixc(o.col,'#3a3040',.3+depthT*.1);
    var a=P(V,X,Y0,D0),b=P(V,X,Y0,D1),cc=P(V,X,Y1,D1),d=P(V,X,Y1,D0);
    var gr=c.createLinearGradient(0,d[1],0,a[1]);gr.addColorStop(0,dark);gr.addColorStop(.6,base);gr.addColorStop(1,mixc(base,'#ffb070',.15));quad(c,a,b,cc,d,gr);
    // timber framing / plaster lines
    c.strokeStyle=rgba('#1a0e10',.35);c.lineWidth=max(.5,1.4*u/D0);
    for(var f=1;f<4;f++){var p0=onFace(V,X,D0,D1,Y0,Y1,0,f/4),p1=onFace(V,X,D0,D1,Y0,Y1,1,f/4);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
    // windows: 2 columns x 3 floors, ground floor a shop window or door
    var cols=o.d1-o.d0>.9?3:2;
    for(var fl=0;fl<3;fl++)for(var cl=0;cl<cols;cl++){var s0=(cl+.28)/cols,s1=(cl+.72)/cols,v0=.12+fl*.29,v1=v0+(fl?.15:.2);
      var lit=false,wc='#2a3448';
      var q0=onFace(V,X,D0,D1,Y0,Y1,s0,v0),q1=onFace(V,X,D0,D1,Y0,Y1,s1,v0),q2=onFace(V,X,D0,D1,Y0,Y1,s1,v1),q3=onFace(V,X,D0,D1,Y0,Y1,s0,v1);
      quad(c,[q0[0],q0[1]+1],[q1[0],q1[1]+1],[q2[0],q2[1]-1],[q3[0],q3[1]-1],'#1c1014');
      var ig=c.createLinearGradient(0,q3[1],0,q0[1]);ig.addColorStop(0,'#8aa8c8');ig.addColorStop(1,'#2a3448');quad(c,q0,q1,q2,q3,ig);
      if(lit){var m0=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v0),m1=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v1);c.strokeStyle='#2a1810';c.lineWidth=max(.4,1.1*u/D0);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke();
        var mm=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,(v0+v1)/2);data.wins.push([mm[0],mm[1],(q1[0]-q0[0]),D0]);
        // light spilling onto the street below
        if(fl===0){var g0=P(V,X*.93,GY,lerp(D0,D1,(s0+s1)/2));c.save();c.globalCompositeOperation='lighter';c.fillStyle=vg(c,0,g0[1]-2,0,g0[1]+40*u/D0,[[0,rgba(wc,.28/D0)],[1,rgba(wc,0)]]);c.fillRect(g0[0]-abs(q1[0]-q0[0])*1.4,g0[1]-2,abs(q1[0]-q0[0])*2.8,40*u/D0);c.restore()}}
      // sill
      c.strokeStyle=rgba('#d8b0a0',.35);c.lineWidth=max(.4,1.2*u/D0);c.beginPath();c.moveTo(q0[0],q0[1]+1.5*u/D0);c.lineTo(q1[0],q1[1]+1.5*u/D0);c.stroke()}
    // eave and gable roof seen from the street: a dark band and a ridge rising behind
    var rTop=GY-o.h-H*(.08+o.k*.06),e0=P(V,X*1.03,Y1,D0),e1=P(V,X*1.03,Y1,D1),r0=P(V,X*1.15,rTop,lerp(D0,D1,.5));
    c.fillStyle=mixc(o.roof,fogc,depthT*.4);poly(c,[d[0],d[1],cc[0],cc[1],e1[0],e1[1],r0[0],r0[1],e0[0],e0[1]]);c.fill();
    c.strokeStyle=rgba('#ffb080',.25);c.lineWidth=max(.5,1.2*u/D0);c.beginPath();c.moveTo(d[0],d[1]);c.lineTo(cc[0],cc[1]);c.stroke();
    // chimney
    if(o.k>.35){var ch=P(V,X*1.12,rTop+H*.02,lerp(D0,D1,.7)),cw=10*u/D0,chh=28*u/D0;c.fillStyle=mixc('#3a2420',fogc,depthT*.4);c.fillRect(ch[0]-cw/2,ch[1]-chh,cw,chh);c.fillStyle=mixc('#5a3a30',fogc,depthT*.4);c.fillRect(ch[0]-cw*.65,ch[1]-chh,cw*1.3,cw*.35);data.smoke=data.smoke||[];data.smoke.push([ch[0],ch[1]-chh,u/D0])}
    // seam between houses
    c.strokeStyle='rgba(10,5,8,.5)';c.lineWidth=max(.6,2*u/D0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(d[0],d[1]);c.stroke()});
  // gas lamps along both kerbs
  [-1,1].forEach(function(side){for(var d=1.25;d<DM;d+=1.35){var X=(side<0?XL:XR)*.88,b=P(V,X,GY-6*u,d),t=P(V,X,GY-H*.42,d),s=1/d;
    c.strokeStyle='#120a0e';c.lineWidth=max(1,5*u*s);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.stroke();
    c.fillStyle='#120a0e';c.fillRect(t[0]-7*u*s,t[1]-2*u*s,14*u*s,3*u*s);
    var lx=t[0],ly=t[1]-10*u*s;c.fillStyle='#ffe6b0';poly(c,[lx-6*u*s,ly-8*u*s,lx+6*u*s,ly-8*u*s,lx+4*u*s,ly+8*u*s,lx-4*u*s,ly+8*u*s]);c.fill();
    c.fillStyle='#120a0e';poly(c,[lx-8*u*s,ly-8*u*s,lx+8*u*s,ly-8*u*s,lx,ly-15*u*s]);c.fill();
    c.save();var gp=P(V,X*.9,GY,d);c.globalAlpha=0;
    c.fillStyle=vg(c,gp[0],gp[1],gp[0],gp[1]+90*u*s,[[0,'rgba(255,190,110,'+.35*s+')'],[1,'rgba(255,170,90,0)']]);c.fillRect(gp[0]-6*u*s,gp[1],12*u*s,90*u*s);c.restore();
    data.lamps.push([lx,ly,u*s])}});
  // wet sheen: long reflections of the lamps on the cobbles
  // notice board near the front left
  var nb=P(V,XL*.8,GY,1.15),nbw=46*u,nbh=34*u;c.fillStyle='#24140e';c.fillRect(nb[0]-2*u,nb[1]-nbh-34*u,4*u,nbh+34*u);c.fillRect(nb[0]+nbw-2*u,nb[1]-nbh-34*u,4*u,nbh+34*u);
  c.fillStyle='#5a3a24';c.fillRect(nb[0]-4*u,nb[1]-nbh-36*u,nbw+8*u,nbh);c.fillStyle='#3a2416';c.fillRect(nb[0]-6*u,nb[1]-nbh-40*u,nbw+12*u,5*u);
  for(var p=0;p<5;p++){c.save();c.translate(nb[0]+5*u+p*8*u,nb[1]-nbh-30*u+(p%2)*8*u);c.rotate((R()-.5)*.2);c.fillStyle=['#e8dcc0','#d8c8a8','#f0e4cc'][p%3];c.fillRect(0,0,8*u,11*u);c.fillStyle='rgba(60,40,30,.45)';for(var l=0;l<3;l++)c.fillRect(1.5*u,2.5*u+l*2.6*u,5*u,.7*u);c.restore()}
  // near ground shadow so characters stand on something
  // market stalls with striped awnings and goods, along both sides of the square
  [-1,1].forEach(function(side){for(var d=1.15;d<6;d+=.9){var X=(side<0?XL:XR)*.78,X2=X*.62,b0=P(V,X,GY,d),b1=P(V,X2,GY,d),t0=P(V,X,GY-H*.2,d),t1=P(V,X2,GY-H*.2,d),b2=P(V,X,GY,d+.5),t2=P(V,X,GY-H*.2,d+.5),s=1/d,cols=[['#c83a3a','#f0e8d8'],['#2a6ab8','#f0e8d8'],['#e8a828','#f8f0e0'],['#3a8a4a','#f0e8d8']][floor(R()*4)];
    c.fillStyle='#5a3a22';c.fillRect(b0[0]-2*u*s,t0[1],4*u*s,b0[1]-t0[1]);c.fillRect(b1[0]-2*u*s,t1[1],4*u*s,b1[1]-t1[1]);
    var tb=P(V,X,GY-H*.09,d),tb2=P(V,X2,GY-H*.09,d);c.fillStyle='#7a5434';poly(c,[tb[0],tb[1],tb2[0],tb2[1],tb2[0],tb2[1]+10*u*s,tb[0],tb[1]+10*u*s]);c.fill();
    for(var g2=0;g2<6;g2++){var gx=lerp(tb[0],tb2[0],(g2+.5)/6),gy=lerp(tb[1],tb2[1],(g2+.5)/6);c.fillStyle=['#e84a2a','#f0c030','#8ac040','#d87a30','#c03050'][floor(R()*5)];c.beginPath();c.arc(gx,gy-3*u*s,4*u*s,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(gx-1.2*u*s,gy-4.2*u*s,1.3*u*s,0,PI*2);c.fill()}
    var n=8;for(var k=0;k<n;k++){var a0=[lerp(t0[0],t1[0],k/n),lerp(t0[1],t1[1],k/n)],a1=[lerp(t0[0],t1[0],(k+1)/n),lerp(t0[1],t1[1],(k+1)/n)],e=10*u*s;c.fillStyle=cols[k%2];poly(c,[a0[0],a0[1]-e*2,a1[0],a1[1]-e*2,a1[0],a1[1]+e,a0[0],a0[1]+e]);c.fill();
      c.beginPath();c.arc((a0[0]+a1[0])/2,(a0[1]+a1[1])/2+e,abs(a1[0]-a0[0])/2,0,PI);c.fill()}
    c.fillStyle='rgba(0,0,0,.18)';poly(c,[tb[0],tb[1]+10*u*s,tb2[0],tb2[1]+10*u*s,b1[0],b1[1],b0[0],b0[1]]);c.fill()}});
  // bunting across the square
  for(var bl=0;bl<3;bl++){var d5=1.6+bl*1.4,l0=P(V,XL*.95,GY-H*.55,d5),l1=P(V,XR*.95,GY-H*.55,d5),sg=26*u/d5*2;c.strokeStyle='rgba(60,40,30,.6)';c.lineWidth=max(.5,1*u/d5*2);c.beginPath();c.moveTo(l0[0],l0[1]);c.quadraticCurveTo((l0[0]+l1[0])/2,l0[1]+sg*2,l1[0],l1[1]);c.stroke();
    for(var f2=1;f2<18;f2++){var tt=f2/18,x=lerp(l0[0],l1[0],tt),y=l0[1]+sg*2*2*tt*(1-tt)*1,fw=(l1[0]-l0[0])/40;c.fillStyle=['#c83a3a','#2a6ab8','#e8a828','#3a8a4a','#9a4ab8'][f2%5];poly(c,[x-fw,y,x+fw,y,x,y+fw*2.2]);c.fill()}}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(20,14,10,0)'],[1,'rgba(20,14,10,.35)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function hubDyn(g,W,H,t,opt,d){if(!d||!d.lamps)return;g.save();g.globalCompositeOperation='lighter';
  d.lamps.forEach(function(l,i){var f=.75+.25*sin(t*7+i*3)*sin(t*2.3+i);glow(g,l[0],l[1],34*l[2]*f+10*l[2],'#ffcf80',.22*f)});
  d.wins.forEach(function(w,i){if(i%5)return;var f=.5+.5*sin(t*1.3+i*1.7);glow(g,w[0],w[1],abs(w[2])*1.6+3,'#ffb050',.08*f)});
  g.restore();
  if(d.smoke)d.smoke.forEach(function(s,i){for(var k=0;k<4;k++){var p=((t*.12+k*.25+i*.13)%1),x=s[0]+sin(t*.5+k+i)*8*s[2]+p*20*s[2],y=s[1]-p*70*s[2];
    g.fillStyle='rgba(60,40,60,'+.16*(1-p)+')';g.beginPath();g.arc(x,y,(6+p*14)*s[2],0,PI*2);g.fill()}})}
BG.hub={st:hubSt,dyn:hubDyn};
BG.market={st:marketSt,dyn:function(g,W,H,t,o,d){if(d&&d.smoke)d.smoke.forEach(function(s2,i){for(var k=0;k<4;k++){var q=((t*.12+k*.25+i*.13)%1);g.fillStyle='rgba(240,240,250,'+.2*(1-q)+')';g.beginPath();g.arc(s2[0]+q*20*s2[2],s2[1]-q*70*s2[2],(6+q*14)*s2[2],0,PI*2);g.fill()}})}};

/* ================= HOME ROOM (room): one rented attic room, one window, one stove, not enough beds ================= */
function roomSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*(port?.5:.5),y:H*(port?.44:.46)},S=max(W,H*.9),X0=-S*.5,X1=S*.5,GY=H*.6,CY=-H*.62,DB=2.7,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#160c08';c.fillRect(0,0,W,H);
  // back wall (plaster over brick)
  var b0=p(X0,GY,DB),b1=p(X1,GY,DB),b2=p(X1,CY,DB),b3=p(X0,CY,DB);
  quad(c,b0,b1,b2,b3,vg(c,0,b3[1],0,b0[1],[[0,'#2a1a18'],[.6,'#4a3026'],[1,'#3a241c']]));
  for(var i=0;i<140;i++){var bx=lerp(b0[0],b1[0],R()),by=lerp(b3[1],b0[1],R()),bw=14*u/DB*2,bh=6*u/DB*2;c.fillStyle='rgba('+(90+R()*40|0)+','+(50+R()*20|0)+','+(40+R()*15|0)+','+(.08+R()*.12)+')';c.fillRect(bx,by,bw,bh)}
  for(i=0;i<9;i++){var px=lerp(b0[0],b1[0],R()),py=lerp(b3[1],b0[1],.2+R()*.6),pr=(20+R()*40)*u;var pg=c.createRadialGradient(px,py,0,px,py,pr);pg.addColorStop(0,'rgba(120,90,70,.18)');pg.addColorStop(1,'rgba(120,90,70,0)');c.fillStyle=pg;c.fillRect(px-pr,py-pr,pr*2,pr*2)}
  // side walls
  quad(c,p(X0,GY,1),p(X0,GY,DB),p(X0,CY,DB),p(X0,CY,1),vg(c,0,0,b0[0],0,[[0,'#1e120e'],[1,'#3a2620']]));
  quad(c,p(X1,GY,DB),p(X1,GY,1),p(X1,CY,1),p(X1,CY,DB),vg(c,W,0,b1[0],0,[[0,'#1e120e'],[1,'#3a2620']]));
  // sloped ceiling with rafters
  var CL=CY*.35;quad(c,p(X0,CY,1),p(X0,CY,DB),p(X0*.2,CL,DB),p(X0*.2,CL,1),'#1a100c');quad(c,p(X1*.2,CL,1),p(X1*.2,CL,DB),p(X1,CY,DB),p(X1,CY,1),'#1e140e');
  quad(c,p(X0*.2,CL,1),p(X0*.2,CL,DB),p(X1*.2,CL,DB),p(X1*.2,CL,1),'#24160f');
  quad(c,b3,b2,p(X1*.2,CL,DB),p(X0*.2,CL,DB),'#2a1a12');
  for(var d=1.05;d<DB;d+=.42){c.fillStyle='#120a06';var a1=p(X0,CY,d),a2=p(X0*.2,CL,d),a3=p(X1*.2,CL,d),a4=p(X1,CY,d),t=7*u/d;
    poly(c,[a1[0],a1[1],a2[0],a2[1],a3[0],a3[1],a4[0],a4[1],a4[0],a4[1]+t,a3[0],a3[1]+t,a2[0],a2[1]+t,a1[0],a1[1]+t]);c.fill();
    c.strokeStyle='rgba(255,170,100,.12)';c.lineWidth=1*u/d;c.beginPath();c.moveTo(a1[0],a1[1]+t);c.lineTo(a2[0],a2[1]+t);c.lineTo(a3[0],a3[1]+t);c.lineTo(a4[0],a4[1]+t);c.stroke()}
  // floorboards in perspective
  quad(c,p(X0,GY,1),p(X1,GY,1),b1,b0,vg(c,0,b0[1],0,H,[[0,'#3a2618'],[1,'#1e120a']]));
  for(var k=0;k<=16;k++){var X=lerp(X0,X1,k/16),fa=p(X,GY,1),fb=p(X,GY,DB);c.strokeStyle='rgba(12,6,2,.65)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(fa[0],fa[1]);c.lineTo(fb[0],fb[1]);c.stroke();
    if(k<16){var tone=R();var fa2=p(lerp(X0,X1,(k+1)/16),GY,1),fb2=p(lerp(X0,X1,(k+1)/16),GY,DB);c.fillStyle='rgba('+(tone<.5?'255,200,150':'0,0,0')+','+(.03+R()*.05)+')';poly(c,[fa[0],fa[1],fa2[0],fa2[1],fb2[0],fb2[1],fb[0],fb[1]]);c.fill();
      for(var j=0;j<3;j++){var dj=1+R()*(DB-1),q=p(X,GY,dj),q2=p(lerp(X0,X1,(k+1)/16),GY,dj);c.strokeStyle='rgba(10,5,2,.5)';c.lineWidth=.8*u/dj;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q2[0],q2[1]);c.stroke()}}}
  // window in the back wall with the night city
  var wx0=X1*(port?.05:.15),wx1=X1*(port?.5:.48),wy0=CY*.68,wy1=CY*.1,w0=p(wx0,wy1,DB),w1=p(wx1,wy1,DB),w2=p(wx1,wy0,DB),w3=p(wx0,wy0,DB),ww=w1[0]-w0[0],wh=w0[1]-w3[1];
  c.fillStyle='#140a08';c.fillRect(w3[0]-6*u,w3[1]-6*u,ww+12*u,wh+12*u);
  c.fillStyle=vg(c,0,w3[1],0,w0[1],[[0,'#0a1030'],[.7,'#2a2a5a'],[1,'#5a4060']]);c.fillRect(w3[0],w3[1],ww,wh);
  c.fillStyle='#f4ecd8';c.beginPath();c.arc(w3[0]+ww*.75,w3[1]+wh*.22,wh*.08,0,PI*2);c.fill();
  for(i=0;i<14;i++){var bw2=ww*(.06+R()*.1),bh2=wh*(.15+R()*.4),bx2=w3[0]+R()*ww;c.fillStyle='#120c1e';c.fillRect(bx2,w0[1]-bh2,bw2,bh2);for(var m=0;m<4;m++)if(R()<.5){c.fillStyle=R()<.5?'#ffcc70':'#ff9a40';c.fillRect(bx2+bw2*R()*.8,w0[1]-bh2*R()*.9,1.6*u,2*u)}}
  c.fillStyle='#3a2416';c.fillRect(w3[0]+ww/2-2*u,w3[1],4*u,wh);c.fillRect(w3[0],w3[1]+wh*.5-2*u,ww,4*u);c.strokeStyle='#2a180e';c.lineWidth=3*u;c.strokeRect(w3[0],w3[1],ww,wh);
  c.fillStyle='rgba(200,215,255,.10)';poly(c,[w3[0]+ww*.06,w3[1]+2,w3[0]+ww*.22,w3[1]+2,w3[0]+ww*.06,w3[1]+wh*.4]);c.fill();
  c.fillStyle='#5a3a26';c.fillRect(w0[0]-8*u,w0[1]+3*u,ww+16*u,5*u);
  // moonlight falling from the window onto the floor
  c.save();c.globalCompositeOperation='screen';var f0=p(wx0,GY,DB*.55),f1=p(wx1,GY,DB*.62);c.fillStyle='rgba(150,170,230,.10)';poly(c,[w3[0],w3[1],w2[0],w2[1],f1[0]+ww*.4,f1[1],f0[0]-ww*.1,f0[1]]);c.fill();
  c.fillStyle='rgba(170,190,255,.13)';var q0=p(wx0*1.1,GY,DB*.6),q1=p(wx1*1.1,GY,DB*.6),q2=p(wx1,GY,DB*.9),q3=p(wx0,GY,DB*.9);poly(c,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]]);c.fill();c.restore();
  // iron stove against the left wall, with its pipe and fire
  var sx=X0*.62,sd=DB*.8,s0=p(sx-W*.06,GY,sd),s1=p(sx+W*.06,GY,sd),sh=H*.17/sd*1.6,sw=s1[0]-s0[0];
  c.fillStyle='#1a1414';c.fillRect(s0[0],s0[1]-sh,sw,sh);c.fillStyle='#2a2424';c.fillRect(s0[0]-3*u,s0[1]-sh-4*u,sw+6*u,6*u);
  c.fillStyle='#120e0e';c.fillRect(s0[0]+sw*.4,s0[1]-sh-H*.5,sw*.18,H*.5-4*u);
  var fw=sw*.5,fh=sh*.32,fxx=s0[0]+sw*.25,fyy=s0[1]-sh*.55;c.fillStyle='#ff7a20';c.fillRect(fxx,fyy,fw,fh);c.fillStyle=vg(c,0,fyy,0,fyy+fh,[[0,'#ffe090'],[1,'#ff5010']]);c.fillRect(fxx+2*u,fyy+2*u,fw-4*u,fh-4*u);
  c.fillStyle='#1a1414';for(i=1;i<4;i++)c.fillRect(fxx+fw*i/4-1*u,fyy,2*u,fh);
  c.fillStyle='#3a3434';c.beginPath();c.ellipse(s0[0]+sw*.75,s0[1]-sh-7*u,sw*.14,sw*.07,0,0,PI*2);c.fill();c.fillRect(s0[0]+sw*.62,s0[1]-sh-16*u,sw*.26,10*u);
  data.fire=[fxx+fw/2,fyy+fh/2,u];data.kettle=[s0[0]+sw*.75,s0[1]-sh-18*u,u];
  c.save();c.globalCompositeOperation='screen';glow(c,fxx+fw/2,s0[1]-2*u,W*.45,'#ff8a30',.35);c.restore();
  // cots along both side walls
  function cot(X,dA,dB2,col,blank){var a=p(X,GY-H*.06,dA),b=p(X,GY-H*.06,dB2),a2=p(X*.72,GY-H*.06,dA),b2=p(X*.72,GY-H*.06,dB2);
    quad(c,a,b,b2,a2,col);var a3=p(X*.72,GY,dA),b3b=p(X*.72,GY,dB2);quad(c,a2,b2,b3b,a3,mixc(col,'#000000',.45));
    c.fillStyle='rgba(255,230,200,.12)';var pl=p(X*.86,GY-H*.075,dB2-.18);c.beginPath();c.ellipse(pl[0],pl[1],22*u/dB2*1.3,7*u/dB2*1.3,0,0,PI*2);c.fill();
    c.fillStyle=blank;var k1=p(X,GY-H*.065,lerp(dA,dB2,.15)),k2=p(X,GY-H*.065,lerp(dA,dB2,.8)),k3=p(X*.7,GY-H*.03,lerp(dA,dB2,.8)),k4=p(X*.7,GY-H*.03,lerp(dA,dB2,.15));poly(c,[k1[0],k1[1],k2[0],k2[1],k3[0],k3[1],k4[0],k4[1]]);c.fill()}
  cot(X0,1.05,1.9,'#5a4a3a','#6a3a3a');cot(X1,1.15,2.1,'#5a4a3a','#3a4a5a');
  // table with a candle in the middle of the room
  var tx=X1*(port?.05:-.05),td=1.75,t0=p(tx-W*.1,GY-H*.12,td),t1=p(tx+W*.1,GY-H*.12,td),t2=p(tx+W*.08,GY-H*.12,td+.3),t3=p(tx-W*.08,GY-H*.12,td+.3);
  c.fillStyle='#4a2e1c';poly(c,[t0[0],t0[1],t1[0],t1[1],t2[0],t2[1],t3[0],t3[1]]);c.fill();c.fillStyle='#2a1a10';c.fillRect(t0[0],t0[1],t1[0]-t0[0],4*u);
  [[t0,1],[t1,-1]].forEach(function(e){c.fillRect(e[0][0]+(e[1]>0?3*u:-7*u),e[0][1]+4*u,4*u,H*.12/td*1.4)});
  var cx=(t0[0]+t1[0])/2,cyy=t0[1]-((t0[1]-t3[1])*.5);c.fillStyle='#e8dcc0';c.fillRect(cx-2.5*u,cyy-14*u,5*u,14*u);c.fillStyle='#ffd070';c.beginPath();c.ellipse(cx,cyy-18*u,2.4*u,5*u,0,0,PI*2);c.fill();
  c.save();c.globalCompositeOperation='screen';glow(c,cx,cyy-16*u,W*.35,'#ffb050',.45);c.restore();data.candle=[cx,cyy-18*u,u];
  // laundry line under the slope
  var l0=p(X0*.9,CY*.55,1.3),l1=p(X1*.2,CY*.45,2.2);c.strokeStyle='#1a120c';c.lineWidth=1*u;c.beginPath();c.moveTo(l0[0],l0[1]);c.quadraticCurveTo((l0[0]+l1[0])/2,(l0[1]+l1[1])/2+18*u,l1[0],l1[1]);c.stroke();
  [[.1,.32,'#8a8070'],[.4,.58,'#6a7078'],[.66,.88,'#7a6650']].forEach(function(sh2){var xa=lerp(l0[0],l1[0],sh2[0]),xb=lerp(l0[0],l1[0],sh2[1]),ya=lerp(l0[1],l1[1],sh2[0])+18*u*4*sh2[0]*(1-sh2[0]),yb=lerp(l0[1],l1[1],sh2[1])+18*u*4*sh2[1]*(1-sh2[1]),dh=H*.11*(1.4-sh2[0]*.5);
    var gr=c.createLinearGradient(xa,0,xb,0);gr.addColorStop(0,sh2[2]);gr.addColorStop(.5,mixc(sh2[2],'#000000',.25));gr.addColorStop(1,sh2[2]);c.fillStyle=gr;c.beginPath();c.moveTo(xa,ya);c.lineTo(xb,yb);c.lineTo(xb+2*u,yb+dh);for(var k2=1;k2<=6;k2++)c.lineTo(lerp(xb,xa,k2/6),lerp(yb,ya,k2/6)+dh+sin(k2*2.2)*3*u);c.closePath();c.fill();
    c.fillStyle='rgba(255,180,110,.12)';c.fillRect(xa,ya,(xb-xa)*.2,dh)});
  // warm pool around the stove and candle, darkness in the corners
  c.fillStyle=vg(c,0,H*.78,0,H,[[0,'rgba(8,4,2,0)'],[1,'rgba(8,4,2,.6)']]);c.fillRect(0,H*.78,W,H*.22);
  return data}
function roomDyn(g,W,H,t,opt,d){if(!d||!d.fire)return;g.save();g.globalCompositeOperation='lighter';
  var f=.7+.3*sin(t*9)*sin(t*3.7);glow(g,d.fire[0],d.fire[1],60*d.fire[2]*f+20*d.fire[2],'#ff8a30',.28*f);
  var cf=.8+.2*sin(t*11+1)*sin(t*4.3);glow(g,d.candle[0],d.candle[1],28*d.candle[2]*cf+8*d.candle[2],'#ffd080',.35*cf);g.restore();
  for(var k=0;k<5;k++){var q=((t*.25+k*.2)%1),x=d.kettle[0]+sin(t*1.5+k)*6*d.kettle[2]+q*10*d.kettle[2],y=d.kettle[1]-q*50*d.kettle[2];g.fillStyle='rgba(230,220,210,'+.14*(1-q)+')';g.beginPath();g.arc(x,y,(3+q*9)*d.kettle[2],0,PI*2);g.fill()}}
BG.room={st:roomSt,dyn:roomDyn};

/* ================= SEWER (sewer): a brick barrel vault over a green channel, walkways both sides ================= */
function sewerSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.47)},S=max(W,H*.9),RX=port?H*.62:S*.6,GY=H*.5,WY=H*.56,KX=S*.26,DM=14,data={drips:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0c1610';c.fillRect(0,0,W,H);
  // far glow at the end of the tunnel
  var fg=c.createRadialGradient(V.x,V.y,0,V.x,V.y,S*.35);fg.addColorStop(0,'rgba(120,255,170,.55)');fg.addColorStop(.25,'rgba(40,140,80,.25)');fg.addColorStop(1,'rgba(0,20,10,0)');c.fillStyle=fg;c.fillRect(0,0,W,H);
  // vault rings, far to near; each ring is a brick arch band, the spaces between are the curved brick barrel
  for(var d=DM;d>=(port?.4:.6);d-=.5){var r=RX/d,cy=V.y+(GY-RX*.15)/d,fog=max(0,min(1,(d-1)/(DM-1))),wall=mixc('#3a4a34','#0a160e',fog*.85),
    ring=(d%2===0);
    c.fillStyle=wall;c.beginPath();c.moveTo(V.x-r,V.y+GY/d);c.lineTo(V.x-r,cy);c.arc(V.x,cy,r,PI,0);c.lineTo(V.x+r,V.y+GY/d);c.lineTo(V.x+RX/(d+.5),V.y+GY/(d+.5));c.lineTo(V.x+RX/(d+.5),cy-(cy-(V.y+(GY-RX*.15)/(d+.5))));
    c.arc(V.x,V.y+(GY-RX*.15)/(d+.5),RX/(d+.5),0,PI,true);c.lineTo(V.x-RX/(d+.5),V.y+GY/(d+.5));c.closePath();c.fill();
    // brick courses on this band
    var nb=floor(26);c.strokeStyle='rgba(0,0,0,'+(.35-.2*fog)+')';c.lineWidth=max(.4,1.1*u/d);
    for(var k=0;k<=nb;k++){var a=PI+k*PI/nb,x1=V.x+cos(a)*r,y1=cy+sin(a)*r,x2=V.x+cos(a)*RX/(d+.5),y2=V.y+(GY-RX*.15)/(d+.5)+sin(a)*RX/(d+.5);if((k+(d*2%2))%2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}}
    c.beginPath();c.arc(V.x,(cy+V.y+(GY-RX*.15)/(d+.5))/2,(r+RX/(d+.5))/2,PI,0);c.stroke();
    // moss and damp streaks low on the walls
    for(k=0;k<3;k++){var side=R()<.5?-1:1,mx=V.x+side*r*(.9+R()*.08),my=V.y+GY/d-R()*r*.5;c.fillStyle='rgba(60,140,70,'+(.18*(1-fog))+')';c.beginPath();c.ellipse(mx,my,r*.05,r*.18,0,0,PI*2);c.fill()}
    if(ring){c.strokeStyle=mixc('#6a7a5a','#0a160e',fog*.85);c.lineWidth=max(1,7*u/d);c.beginPath();c.arc(V.x,cy,r,PI,0);c.lineTo(V.x+r,V.y+GY/d);c.moveTo(V.x-r,cy);c.lineTo(V.x-r,V.y+GY/d);c.stroke();
      c.strokeStyle='rgba(180,255,200,'+(.12*(1-fog))+')';c.lineWidth=max(.5,1.5*u/d);c.beginPath();c.arc(V.x,cy,r-4*u/d,PI*1.05,PI*1.95);c.stroke()}}
  // walkways on both sides with a stone kerb
  [-1,1].forEach(function(sd){var o=sd*RX,i2=sd*KX;quad(c,p(o,GY,1),p(i2,GY,1),p(i2,GY,DM),p(o,GY,DM),vg(c,0,V.y,0,H,[[0,'#16221a'],[1,'#2a3a2c']]));
    for(var d2=1;d2<DM;d2+=.35){var a=p(o,GY,d2),b=p(i2,GY,d2);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=max(.4,1*u/d2);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    quad(c,p(i2,GY,1),p(i2,WY,1),p(i2,WY,DM),p(i2,GY,DM),'#0e1812');var e1=p(i2,GY,1),e2=p(i2,GY,DM);c.strokeStyle='rgba(170,230,180,.25)';c.lineWidth=1.5*u;c.beginPath();c.moveTo(e1[0],e1[1]);c.lineTo(e2[0],e2[1]);c.stroke()});
  // the channel: dark green water with long reflections
  var w0=p(-KX,WY,1),w1=p(KX,WY,1);c.fillStyle=vg(c,0,V.y,0,H,[[0,'#2a7a4a'],[.15,'#0e3a22'],[1,'#03140a']]);poly(c,[w0[0],w0[1],w1[0],w1[1],V.x+KX/DM,V.y+WY/DM,V.x-KX/DM,V.y+WY/DM]);c.fill();
  c.save();c.globalCompositeOperation='screen';for(var k2=0;k2<60;k2++){var dd=1+R()*(DM-1),X=(R()-.5)*KX*1.8,q=p(X,WY,dd),ln=(6+R()*20)*u/dd;c.fillStyle='rgba(120,255,170,'+(.06+R()*.12)/max(1,dd*.4)+')';c.fillRect(q[0]-ln,q[1],ln*2,max(.6,1.2*u/dd))}
  var rf=c.createLinearGradient(0,V.y,0,H);rf.addColorStop(0,'rgba(140,255,180,.35)');rf.addColorStop(1,'rgba(140,255,180,0)');c.fillStyle=rf;poly(c,[V.x-4*u,V.y+WY/DM,V.x+4*u,V.y+WY/DM,V.x+W*.06,H,V.x-W*.06,H]);c.globalAlpha=.6;c.fill();c.restore();
  // a grate in the vault letting in a shaft of daylight, and pipes along the walls
  var gd=3.2,gp=p(0,-RX*.95+GY*0,gd),gy2=V.y+(GY-RX*.15)/gd-RX/gd*.98;c.fillStyle='#d8f0d0';c.fillRect(V.x-18*u/gd*2,gy2-2*u,36*u/gd*2,6*u);c.fillStyle='#0a120c';for(var b=0;b<6;b++)c.fillRect(V.x-18*u/gd*2+b*12*u/gd*1.2,gy2-2*u,2*u,6*u);
  c.save();c.globalCompositeOperation='screen';var sh=c.createLinearGradient(0,gy2,0,V.y+WY/gd);sh.addColorStop(0,'rgba(220,255,220,.28)');sh.addColorStop(1,'rgba(220,255,220,0)');c.fillStyle=sh;poly(c,[V.x-16*u/gd*2,gy2,V.x+16*u/gd*2,gy2,V.x+40*u/gd*2,V.y+WY/gd,V.x-40*u/gd*2,V.y+WY/gd]);c.fill();c.restore();
  data.shaft=[V.x,gy2,V.y+WY/gd,u/gd*2];
  [-1,1].forEach(function(sd){var a=p(sd*RX*.95,GY-RX*.55,1),b=p(sd*RX*.95,GY-RX*.55,DM);c.strokeStyle='#1e2a22';c.lineWidth=12*u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle='rgba(160,220,170,.18)';c.lineWidth=2*u;c.beginPath();c.moveTo(a[0],a[1]-4*u);c.lineTo(b[0],b[1]);c.stroke();
    for(var d3=1.6;d3<DM;d3+=2.3){var q=p(sd*RX*.95,GY-RX*.55,d3);data.drips.push([q[0],q[1]+6*u/d3,V.y+WY/d3,u/d3])}});
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(0,6,3,0)'],[1,'rgba(0,6,3,.6)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function sewerDyn(g,W,H,t,opt,d){if(!d||!d.drips)return;
  d.drips.forEach(function(q,i){var ph=((t*.7+i*.37)%1),y=lerp(q[1],q[2],ph*ph);g.fillStyle='rgba(170,255,200,'+(.7*(1-ph*.5))+')';g.beginPath();g.ellipse(q[0],y,1.4*q[3]*4,3*q[3]*4,0,0,PI*2);g.fill();
    if(ph>.92){g.strokeStyle='rgba(170,255,200,.35)';g.lineWidth=1;g.beginPath();g.ellipse(q[0],q[2],(ph-.92)*120*q[3]*4,(ph-.92)*30*q[3]*4,0,0,PI*2);g.stroke()}});
  var s=d.shaft;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.08+.04*sin(t*.7);g.fillStyle='rgba(220,255,220,1)';poly(g,[s[0]-12*s[3],s[1],s[0]+12*s[3],s[1],s[0]+36*s[3],s[2],s[0]-36*s[3],s[2]]);g.fill();g.restore()}
BG.sewer={st:sewerSt,dyn:sewerDyn};

/* ================= REGISTRY OFFICE (office): a tall records hall, drawer wall, long counter, daylight ================= */
function officeSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.52)},S=max(W,H*.9),X0=-S*.6,X1=S*.6,GY=H*.5,CY=-H*.95,DB=3,data={lamps:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#1a1c24';c.fillRect(0,0,W,H);
  // back wall
  var b0=p(X0,GY,DB),b1=p(X1,GY,DB),b3=p(X0,CY,DB);quad(c,b0,b1,p(X1,CY,DB),b3,vg(c,0,b3[1],0,b0[1],[[0,'#2a2e3a'],[1,'#4a4c58']]));
  // side walls with tall windows
  [-1,1].forEach(function(sd){var X=sd<0?X0:X1;quad(c,p(X,GY,.6),p(X,GY,DB),p(X,CY,DB),p(X,CY,.6),vg(c,sd<0?0:W,0,sd<0?b0[0]:b1[0],0,[[0,'#16181e'],[1,'#34363e']]));
    for(var d=.9;d<DB-.2;d+=.7){var w0=p(X,GY-H*.25,d),w1=p(X,GY-H*.25,d+.32),w2=p(X,CY*.75,d+.32),w3=p(X,CY*.75,d);
      quad(c,w0,w1,w2,w3,vg(c,0,w3[1],0,w0[1],[[0,'#e8f0ff'],[1,'#a8b8d0']]));c.strokeStyle='#22242c';c.lineWidth=max(1,4*u/d);c.beginPath();c.moveTo(w0[0],w0[1]);c.lineTo(w1[0],w1[1]);c.lineTo(w2[0],w2[1]);c.lineTo(w3[0],w3[1]);c.closePath();c.stroke();
      for(var k=1;k<5;k++){var a=onFace(V,X,d,d+.32,GY-H*.25,CY*.75,0,k/5),b=onFace(V,X,d,d+.32,GY-H*.25,CY*.75,1,k/5);c.lineWidth=max(.5,1.5*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
      var m0=onFace(V,X,d,d+.32,GY-H*.25,CY*.75,.5,0),m1=onFace(V,X,d,d+.32,GY-H*.25,CY*.75,.5,1);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke();
      // daylight shaft from this window across the floor
      c.save();c.globalCompositeOperation='screen';c.globalAlpha=.16;var f0=p(X*.2,GY,d+.1),f1=p(X*.2,GY,d+.42);c.fillStyle='#e8f0ff';poly(c,[w3[0],w3[1],w2[0],w2[1],f1[0],f1[1],f0[0],f0[1]]);c.fill();c.restore()}});
  // ceiling
  quad(c,p(X0,CY,.6),p(X1,CY,.6),p(X1,CY,DB),p(X0,CY,DB),'#121318');
  // drawer wall: hundreds of little drawers with brass pulls
  var dw0=X0*.55,dw1=X1*.55,dt=CY*.55,db=GY-H*.18,dA=p(dw0,db,DB),dB2=p(dw1,dt,DB);c.fillStyle='#3a2a1e';c.fillRect(dA[0],dB2[1],dB2[0]-dA[0],dA[1]-dB2[1]);
  var nx=port?14:22,ny=port?16:12,cw=(dB2[0]-dA[0])/nx,ch=(dA[1]-dB2[1])/ny;
  for(var i=0;i<nx;i++)for(var j=0;j<ny;j++){var x=dA[0]+i*cw,y=dB2[1]+j*ch,t=R();c.fillStyle='rgb('+(70+t*30|0)+','+(48+t*20|0)+','+(32+t*12|0)+')';c.fillRect(x+cw*.06,y+ch*.08,cw*.88,ch*.84);
    c.fillStyle='rgba(255,220,160,.12)';c.fillRect(x+cw*.06,y+ch*.08,cw*.88,ch*.12);c.fillStyle='#d8b060';c.fillRect(x+cw*.4,y+ch*.48,cw*.2,max(1,ch*.08));
    if(R()<.06){c.fillStyle='#e8dcc0';c.fillRect(x+cw*.2,y+ch*.08-ch*.25,cw*.6,ch*.3)}}
  // the emblem above: an eye in a ring of scales
  var ex=V.x,ey=dB2[1]-H*.07,er=min(W,H)*.075;c.fillStyle='#1a1c24';c.beginPath();c.arc(ex,ey,er*1.25,0,PI*2);c.fill();
  c.strokeStyle='#d8b060';c.lineWidth=3*u;c.beginPath();c.arc(ex,ey,er,0,PI*2);c.stroke();c.lineWidth=1.2*u;c.beginPath();c.arc(ex,ey,er*.82,0,PI*2);c.stroke();
  c.beginPath();c.moveTo(ex-er*.55,ey);c.quadraticCurveTo(ex,ey-er*.4,ex+er*.55,ey);c.quadraticCurveTo(ex,ey+er*.4,ex-er*.55,ey);c.stroke();c.fillStyle='#d8b060';c.beginPath();c.arc(ex,ey,er*.13,0,PI*2);c.fill();
  c.lineWidth=1.4*u;c.beginPath();c.moveTo(ex,ey+er*.25);c.lineTo(ex,ey+er*.62);c.moveTo(ex-er*.35,ey+er*.4);c.lineTo(ex+er*.35,ey+er*.4);c.stroke();
  // columns in front of the side walls
  [-1,1].forEach(function(sd){for(var d=1;d<DB;d+=.9){var X=(sd<0?X0:X1)*.86,a=p(X,GY,d),t=p(X,CY,d),cw2=26*u/d;c.fillStyle=vg(c,a[0]-cw2,0,a[0]+cw2,0,[[0,'#3a3c46'],[.4,'#8a8c98'],[1,'#2a2c34']]);c.fillRect(a[0]-cw2/2,t[1],cw2,a[1]-t[1]);
    c.fillStyle='#5a5c66';c.fillRect(a[0]-cw2*.7,a[1]-8*u/d,cw2*1.4,8*u/d);c.fillRect(a[0]-cw2*.7,t[1]+H*.02,cw2*1.4,6*u/d)}});
  // floor: polished stone tiles in perspective with reflections
  quad(c,p(X0,GY,.6),p(X1,GY,.6),b1,b0,'#2a2c34');
  for(var r=0;r<26;r++){var d0=DB*Math.pow(.6/DB,r/26),d1=DB*Math.pow(.6/DB,(r+1)/26);for(var k2=0;k2<12;k2++){if((r+k2)%2)continue;var xa=lerp(X0,X1,k2/12),xb=lerp(X0,X1,(k2+1)/12);
    var q0=p(xa,GY,d0),q1=p(xb,GY,d0),q2=p(xb,GY,d1),q3=p(xa,GY,d1);c.fillStyle='#3e404a';poly(c,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]]);c.fill()}}
  c.save();c.globalCompositeOperation='screen';c.globalAlpha=.25;c.scale(1,-1);c.drawImage(c.canvas,0,0,c.canvas.width,c.canvas.height,0,-(2*b0[1])+0,W,H);c.restore();
  c.fillStyle=vg(c,0,b0[1],0,H,[[0,'rgba(30,32,40,.4)'],[1,'rgba(20,20,26,.65)']]);c.fillRect(0,b0[1],W,H-b0[1]);
  // the long counter with a brass grille, papers and ledgers
  var cd=1.9,ct=GY-H*.17,c0=p(X0*.7,ct,cd),c1=p(X1*.7,ct,cd),c2=p(X1*.7,GY,cd),c3=p(X0*.7,GY,cd);
  c.fillStyle=vg(c,0,c0[1],0,c3[1],[[0,'#6a4a30'],[1,'#2a1a10']]);c.fillRect(c0[0],c0[1],c1[0]-c0[0],c3[1]-c0[1]);
  for(i=0;i<8;i++){var px=lerp(c0[0],c1[0],(i+.5)/8);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.2*u;c.strokeRect(px-(c1[0]-c0[0])/18,c0[1]+(c3[1]-c0[1])*.25,(c1[0]-c0[0])/9,(c3[1]-c0[1])*.6)}
  c.fillStyle='#8a6440';c.fillRect(c0[0]-6*u,c0[1]-5*u,c1[0]-c0[0]+12*u,6*u);
  var gh=H*.13/cd*1.4;c.strokeStyle='#c8a050';c.lineWidth=1.4*u;c.beginPath();c.moveTo(c0[0],c0[1]-gh);c.lineTo(c1[0],c0[1]-gh);c.stroke();for(i=0;i<=24;i++){var gx=lerp(c0[0],c1[0],i/24);c.beginPath();c.moveTo(gx,c0[1]-5*u);c.lineTo(gx,c0[1]-gh);c.stroke()}
  for(i=0;i<7;i++){var lx=lerp(c0[0],c1[0],.08+R()*.84);c.fillStyle=R()<.5?'#e8dcc0':'#5a3a2a';c.fillRect(lx,c0[1]-8*u-R()*6*u,14*u,4*u+R()*6*u)}
  // hanging lamps
  for(var d4=1.1;d4<DB;d4+=.8){[-.3,.3].forEach(function(f){var X=S*f,top=p(X,CY,d4),lp=p(X,CY*.35,d4),s=1/d4;c.strokeStyle='#0e0e12';c.lineWidth=max(.6,1.5*u*s);c.beginPath();c.moveTo(top[0],top[1]);c.lineTo(lp[0],lp[1]);c.stroke();
    c.fillStyle='#2a2a30';poly(c,[lp[0]-14*u*s,lp[1]+6*u*s,lp[0]+14*u*s,lp[1]+6*u*s,lp[0]+5*u*s,lp[1]-4*u*s,lp[0]-5*u*s,lp[1]-4*u*s]);c.fill();c.fillStyle='#fff0c8';c.beginPath();c.ellipse(lp[0],lp[1]+7*u*s,9*u*s,3*u*s,0,0,PI*2);c.fill();
    c.save();c.globalCompositeOperation='screen';glow(c,lp[0],lp[1]+10*u*s,90*u*s,'#ffd890',.35);c.restore();data.lamps.push([lp[0],lp[1]+8*u*s,u*s])})}
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(6,6,10,0)'],[1,'rgba(6,6,10,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function officeDyn(g,W,H,t,opt,d){if(!d||!d.lamps)return;g.save();g.globalCompositeOperation='lighter';d.lamps.forEach(function(l,i){var f=.85+.15*sin(t*1.7+i);glow(g,l[0],l[1],40*l[2]*f,'#ffe0a0',.12*f)});g.restore()}
BG.office={st:officeSt,dyn:officeDyn};

/* ================= DOCKS (docks): a night quay, moored ships, warehouses over the water ================= */
function docksSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.42:.46),qy=H*(port?.68:.72),data={lamps:[],ships:[]},M=max(W,H);
  c.fillStyle='#05070e';c.fillRect(0,0,W,H);
  sky(c,W,H,hz,R,'#03050e','#0e1630','#2a2c48',u);clouds(c,W,H,H*.05,hz*.7,R,'#1a2240','#5a6a9a',u,6);
  var mx=W*(port?.72:.78),my=hz*.32,mr=min(W,H)*.045;c.save();c.globalCompositeOperation='screen';glow(c,mx,my,mr*8,'#9ab0ff',.35);c.restore();
  c.fillStyle='#f2ead6';c.beginPath();c.arc(mx,my,mr,0,PI*2);c.fill();c.fillStyle='rgba(180,170,150,.35)';c.beginPath();c.arc(mx-mr*.3,my-mr*.2,mr*.25,0,PI*2);c.arc(mx+mr*.25,my+mr*.3,mr*.18,0,PI*2);c.fill();
  // far shore: warehouses, a church spire, a crane
  for(var x=-10;x<W+40;){var bw=(30+R()*60)*u,bh=(26+R()*50)*u;c.fillStyle='#0c1020';c.fillRect(x,hz-bh,bw,bh+1);c.beginPath();c.moveTo(x-2,hz-bh);c.lineTo(x+bw/2,hz-bh-bw*.25);c.lineTo(x+bw+2,hz-bh);c.fill();
    for(var i=0;i<bw/(9*u);i++)for(var j=0;j<bh/(11*u)-1;j++)if(R()<.25){c.fillStyle=R()<.6?'#ffc870':'#ff9a40';c.fillRect(x+4*u+i*9*u,hz-bh+6*u+j*11*u,3*u,4*u);data.lamps.push([x+5.5*u+i*9*u,hz-bh+8*u+j*11*u,u*.5])}
    x+=bw+R()*6*u}
  var sp=W*.28;c.fillStyle='#0a0e1c';c.fillRect(sp-6*u,hz-110*u,12*u,110*u);c.beginPath();c.moveTo(sp-8*u,hz-110*u);c.lineTo(sp,hz-150*u);c.lineTo(sp+8*u,hz-110*u);c.fill();
  var cx=W*(port?.1:.58);c.strokeStyle='#0a0e1c';c.lineWidth=3*u;c.beginPath();c.moveTo(cx,hz);c.lineTo(cx,hz-120*u);c.lineTo(cx+80*u,hz-112*u);c.moveTo(cx,hz-120*u);c.lineTo(cx-20*u,hz-100*u);c.stroke();c.lineWidth=1*u;c.beginPath();c.moveTo(cx+70*u,hz-113*u);c.lineTo(cx+70*u,hz-60*u);c.stroke();
  for(i=0;i<8;i++){c.strokeStyle='rgba(10,14,28,.9)';c.lineWidth=.8*u;c.beginPath();c.moveTo(cx+i*10*u,hz-118*u+i);c.lineTo(cx+i*10*u+10*u,hz-112*u);c.stroke()}
  // water with the moon's path and broken reflections of the lights
  c.fillStyle=vg(c,0,hz,0,qy,[[0,'#1a2240'],[.4,'#0c1428'],[1,'#060a16']]);c.fillRect(0,hz,W,qy-hz);
  c.save();c.globalCompositeOperation='screen';for(i=0;i<140;i++){var t=R(),y=lerp(hz+2,qy,Math.pow(t,1.6)),w=(8+R()*30)*u*(.4+t),xx=mx+(R()-.5)*W*(.05+t*.25);c.fillStyle='rgba(220,225,255,'+(.25*(1-t)+.05)+')';c.fillRect(xx-w/2,y,w,max(1,1.2*u*(.5+t)))}
  data.lamps.slice(0,60).forEach(function(l){for(var k=0;k<4;k++){var yy=hz+(hz-l[1])*(.2+k*.25),w2=(4+R()*6)*u;c.fillStyle='rgba(255,190,110,'+(.18-.035*k)+')';c.fillRect(l[0]-w2/2,yy,w2,1.2*u)}});c.restore();
  // moored ships: hulls, masts, yards and rigging
  function ship(x,y,sc,flip){c.save();c.translate(x,y);c.scale(flip?-sc:sc,sc);
    c.fillStyle='rgba(120,130,170,.12)';c.fillRect(-120,6,250,40);c.fillStyle='#22202a';c.beginPath();c.moveTo(-120,0);c.quadraticCurveTo(-125,-22,-110,-28);c.lineTo(110,-28);c.quadraticCurveTo(135,-26,140,-40);c.lineTo(132,-6);c.quadraticCurveTo(100,10,-100,8);c.closePath();c.fill();
    c.fillStyle='#8a90b0';c.fillRect(-110,-30,220,2.5);c.fillStyle='#3a2a20';c.fillRect(-110,-26,220,3);for(var k=0;k<9;k++){c.fillStyle=R()<.4?'#ffc060':'#141824';c.fillRect(-90+k*22,-20,6,5)}
    [-60,10,70].forEach(function(mx2,mi){var mh=150-mi*15;c.fillStyle='#2a2630';c.fillRect(mx2-2,-28-mh,4,mh);for(var y2=0;y2<3;y2++){var yw=46-y2*12;c.fillRect(mx2-yw,-28-mh*.35-y2*mh*.25,yw*2,2.5)}
      c.fillStyle='rgba(220,215,200,.55)';for(var y3=0;y3<3;y3++){var yw3=44-y3*12;c.fillRect(mx2-yw3,-28-mh*.35-y3*mh*.25+2.5,yw3*2,3)}c.strokeStyle='rgba(120,130,160,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(mx2,-28-mh);c.lineTo(-118,-30);c.moveTo(mx2,-28-mh);c.lineTo(136,-38);c.stroke();
      if(mi===1){c.fillStyle='rgba(200,190,170,.08)';c.fillRect(mx2-40,-28-mh*.8,80,mh*.3)}});
    c.restore()}
  ship(W*(port?.32:.3),qy-4*u,u*(port?.9:1.05),false);ship(W*(port?.95:.85),qy-30*u,u*.6,true);
  // the quay: big planks in perspective, an edge beam, bollards, rope, crates and barrels
  c.fillStyle=vg(c,0,qy,0,H,[[0,'#3a2a20'],[1,'#1a120c']]);c.fillRect(0,qy,W,H-qy);
  for(i=0;i<14;i++){var yy2=qy+(H-qy)*Math.pow(i/14,1.4);c.strokeStyle='rgba(8,5,3,.6)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(0,yy2);c.lineTo(W,yy2);c.stroke();
    for(var xx2=R()*80*u;xx2<W;xx2+=(80+R()*90)*u){c.beginPath();c.moveTo(xx2,yy2);c.lineTo(xx2,qy+(H-qy)*Math.pow((i+1)/14,1.4));c.stroke()}
    c.fillStyle='rgba(255,200,150,'+(.03+R()*.03)+')';c.fillRect(0,yy2+1,W,2*u)}
  c.fillStyle='#24180f';c.fillRect(0,qy-6*u,W,8*u);c.fillStyle='rgba(255,210,160,.2)';c.fillRect(0,qy-6*u,W,1.5*u);
  [[.12,1],[.5,1.2],[.88,1]].forEach(function(b){var bx=W*b[0],by=qy+18*u*b[1],bw=14*u*b[1];c.fillStyle='#12100e';c.fillRect(bx-bw/2,by-22*u*b[1],bw,22*u*b[1]);c.beginPath();c.ellipse(bx,by-22*u*b[1],bw*.75,bw*.3,0,0,PI*2);c.fill();
    c.strokeStyle='#6a5034';c.lineWidth=2*u;c.beginPath();c.ellipse(bx,by-12*u*b[1],bw*.6,bw*.25,0,0,PI*2);c.stroke()});
  c.strokeStyle='#6a5034';c.lineWidth=2*u;c.beginPath();c.moveTo(W*.5,qy+6*u);c.quadraticCurveTo(W*.42,qy-2*u,W*.36,qy-10*u);c.stroke();
  function crate(x,y,s){c.fillStyle='#5a3e24';c.fillRect(x,y-s,s,s);c.fillStyle='#3a2614';c.fillRect(x+s,y-s,s*.35,s);c.fillStyle='#6a4a2c';c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s*.35,y-s*1.25);c.lineTo(x+s*1.35,y-s*1.25);c.lineTo(x+s,y-s);c.fill();
    c.strokeStyle='rgba(20,10,4,.7)';c.lineWidth=1.2*u;c.strokeRect(x+s*.08,y-s*.92,s*.84,s*.84);c.beginPath();c.moveTo(x+s*.08,y-s*.08);c.lineTo(x+s*.92,y-s*.92);c.stroke()}
  var cxx=port?W*.04:W*.06;crate(cxx,H*.9,52*u);crate(cxx+60*u,H*.9,40*u);crate(cxx+20*u,H*.9-52*u,40*u);
  function barrel(x,y,s){c.fillStyle=vg(c,x-s/2,0,x+s/2,0,[[0,'#2a1a0e'],[.4,'#7a5232'],[1,'#22140a']]);c.beginPath();c.ellipse(x,y-s*.65,s*.42,s*.65,0,0,PI*2);c.fill();c.strokeStyle='#1a120a';c.lineWidth=2*u;[.3,.65,1].forEach(function(f){c.beginPath();c.ellipse(x,y-s*.65*f*1.3+s*.1,s*.4,s*.08,0,0,PI*2);c.stroke()})}
  barrel(W*(port?.82:.8),H*.88,44*u);barrel(W*(port?.92:.86),H*.9,40*u);
  // a lamp post on the quay
  var lpx=W*(port?.66:.68),lb=qy+10*u;c.fillStyle='#0c0a0a';c.fillRect(lpx-3*u,lb-H*.3,6*u,H*.3);c.fillRect(lpx-10*u,lb-4*u,20*u,6*u);var ly=lb-H*.3-10*u;
  c.fillStyle='#ffe6b0';poly(c,[lpx-8*u,ly-10*u,lpx+8*u,ly-10*u,lpx+5*u,ly+10*u,lpx-5*u,ly+10*u]);c.fill();c.fillStyle='#0c0a0a';poly(c,[lpx-11*u,ly-10*u,lpx+11*u,ly-10*u,lpx,ly-20*u]);c.fill();
  c.save();c.globalCompositeOperation='screen';glow(c,lpx,ly,M*.25,'#ffb860',.5);c.fillStyle=vg(c,0,qy,0,H,[[0,'rgba(255,190,110,.18)'],[1,'rgba(255,190,110,0)']]);poly(c,[lpx-20*u,qy,lpx+20*u,qy,lpx+90*u,H,lpx-90*u,H]);c.fill();c.restore();data.lamp=[lpx,ly,u];
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(4,3,2,0)'],[1,'rgba(4,3,2,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  data.hz=hz;data.qy=qy;data.mx=mx;return data}
function docksDyn(g,W,H,t,opt,d){if(!d||!d.lamp)return;g.save();g.globalCompositeOperation='lighter';var f=.8+.2*sin(t*6)*sin(t*2.1);glow(g,d.lamp[0],d.lamp[1],50*d.lamp[2]*f,'#ffd080',.3*f);
  for(var i=0;i<26;i++){var y=lerp(d.hz+4,d.qy-4,((i*.137+t*.02)%1)),x=d.mx+sin(t*.8+i*1.7)*W*.06*(y-d.hz)/(d.qy-d.hz),w=(6+((i*37)%10))*d.lamp[2]*(1+(y-d.hz)/(d.qy-d.hz));g.fillStyle='rgba(230,235,255,'+(.15+.1*sin(t*2+i))+')';g.fillRect(x-w,y,w*2,1.2*d.lamp[2])}
  g.restore()}
BG.docks={st:docksSt,dyn:docksDyn};

/* ================= THE WALL (wall): the wall walk on a stormy night, towers, searchlights, the city below ================= */
function wallSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*(port?.42:.4),y:H*(port?.42:.44)},S=max(W,H*.9),GY=H*.58,XL=-S*.2,XR=S*.8,DM=12,data={towers:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#04060c';c.fillRect(0,0,W,H);
  sky(c,W,H,V.y+4,R,'#020308','#0a1020','#1a2438',u);clouds(c,W,H,0,V.y*.9,R,'#141c2e','#4a5a7a',u,10);
  // the city spread out below, left of the wall, lights fading into the rain
  for(var i=0;i<260;i++){var t=R(),x=R()*W,y=lerp(V.y+2,V.y+H*.3,Math.pow(t,1.3));
    c.fillStyle=R()<.7?'rgba(255,190,110,'+(.2+t*.5)+')':'rgba(180,200,255,'+(.15+t*.3)+')';c.fillRect(x,y,(1+t*1.5)*u,(1+t*1.5)*u)}
  for(i=0;i<30;i++){var bx=R()*V.x,bh=(10+R()*40)*u,by=V.y+R()*H*.15;c.fillStyle='rgba(8,10,18,.7)';c.fillRect(bx,by-bh,(8+R()*16)*u,bh)}
  // the wall's outer face falling away on the left
  quad(c,p(XL,GY,1),p(XL,GY,DM),p(XL,GY+H*1.6,DM),p(XL,GY+H*1.6,1),vg(c,0,V.y,0,H,[[0,'#1a1e28'],[1,'#0a0c12']]));
  for(var d=1;d<DM;d+=.18){var a=p(XL,GY,d),b=p(XL,GY+H*1.6,d);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=max(.4,1*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // wall walk: wet flagstones
  quad(c,p(XL,GY,1),p(XR,GY,1),p(XR,GY,DM),p(XL,GY,DM),vg(c,0,V.y,0,H,[[0,'#2a3040'],[1,'#1a1e28']]));
  for(var r=0;r<40;r++){var d0=DM*Math.pow(1/DM,r/40),d1=DM*Math.pow(1/DM,(r+1)/40);for(var k=0;k<5;k++){var xa=lerp(XL,XR,(k+(r%2)*.5)/5),xb=lerp(XL,XR,(k+1+(r%2)*.5)/5);if(xb>XR)xb=XR;
    var q0=p(xa,GY,d0),q1=p(xb,GY,d0),q2=p(xb,GY,d1),q3=p(xa,GY,d1),tn=R();c.fillStyle='rgba('+(40+tn*30|0)+','+(46+tn*30|0)+','+(60+tn*30|0)+',.6)';poly(c,[q0[0]+.6,q0[1]-.6,q1[0]-.6,q1[1]-.6,q2[0]-.4,q2[1]+.4,q3[0]+.4,q3[1]+.4]);c.fill();
    if(R()<.12){c.fillStyle='rgba(170,190,230,'+(.06+R()*.1)+')';var cx=(q0[0]+q2[0])/2,cy=(q0[1]+q2[1])/2;c.beginPath();c.ellipse(cx,cy,abs(q1[0]-q0[0])*.2,abs(q0[1]-q3[1])*.15,0,0,PI*2);c.fill()}}}
  // parapet with crenellations on both edges
  function parapet(X,sd){var h1=H*.09,h2=H*.15;quad(c,p(X,GY,1),p(X,GY,DM),p(X,GY-h1,DM),p(X,GY-h1,1),sd<0?'#2a2e3a':'#343a48');
    c.fillStyle=sd<0?'#3a4050':'#4a5262';var top0=p(X,GY-h1,1),top1=p(X,GY-h1,DM);c.fillRect(0,0,0,0);
    for(var d=1;d<DM;d+=.55){var a=p(X,GY-h1,d),b=p(X,GY-h1,d+.3),cc=p(X,GY-h2,d+.3),e=p(X,GY-h2,d);quad(c,a,b,cc,e,sd<0?'#30343f':'#3e4452');c.strokeStyle='rgba(150,170,210,.25)';c.lineWidth=max(.4,1.2*u/d);c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(cc[0],cc[1]);c.stroke()}
    for(d=1;d<DM;d+=.12){var m0=p(X,GY,d),m1=p(X,GY-h1,d);c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=max(.3,.8*u/d);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke()}}
  quad(c,p(XR,GY-H*.09,1),p(XR,GY-H*.09,DM),p(XR*3,GY-H*.09,DM),p(XR*3,GY-H*.09,1),'#0e1018');
  parapet(XL,-1);parapet(XR,1);
  // towers along the wall with a lamp and a searchlight each
  for(var td=2.2;td<DM;td*=1.7){var X=XR*1.05,tb=p(X,GY,td),tt=p(X,GY-H*.7,td),tw=110*u/td;c.fillStyle=vg(c,tb[0]-tw/2,0,tb[0]+tw/2,0,[[0,'#2a2e3a'],[1,'#141820']]);c.fillRect(tb[0]-tw/2,tt[1],tw,tb[1]-tt[1]);
    for(var cr=0;cr<4;cr++)c.fillRect(tb[0]-tw/2+cr*tw/3.5,tt[1]-tw*.18,tw/7,tw*.18);
    c.fillStyle='#ffd890';c.fillRect(tb[0]-tw*.12,tt[1]+tw*.4,tw*.24,tw*.35);c.save();c.globalCompositeOperation='screen';glow(c,tb[0],tt[1]+tw*.55,tw*1.6,'#ffc070',.4);c.restore();
    data.towers.push([tb[0],tt[1]-tw*.05,1/td,td])}
  // a lamp on a post close by
  var lp=p(XL*.9,GY,1.4),lt=p(XL*.9,GY-H*.42,1.4);c.fillStyle='#0a0c12';c.fillRect(lp[0]-3*u,lt[1],6*u,lp[1]-lt[1]);c.fillStyle='#ffe0a0';c.fillRect(lt[0]-7*u,lt[1]-16*u,14*u,16*u);c.fillStyle='#0a0c12';poly(c,[lt[0]-10*u,lt[1]-16*u,lt[0]+10*u,lt[1]-16*u,lt[0],lt[1]-26*u]);c.fill();
  c.save();c.globalCompositeOperation='screen';glow(c,lt[0],lt[1]-8*u,S*.3,'#ffb860',.45);var rp=p(XL*.6,GY,1.25);c.fillStyle=vg(c,0,rp[1],0,H,[[0,'rgba(255,190,120,.22)'],[1,'rgba(255,190,120,0)']]);poly(c,[rp[0]-30*u,rp[1],rp[0]+30*u,rp[1],rp[0]+60*u,H,rp[0]-60*u,H]);c.fill();c.restore();data.lamp=[lt[0],lt[1]-8*u,u];
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,3,6,0)'],[1,'rgba(2,3,6,.6)']]);c.fillRect(0,H*.85,W,H*.15);
  data.V=V;return data}
function wallDyn(g,W,H,t,opt,d){if(!d||!d.towers)return;g.save();g.globalCompositeOperation='lighter';
  d.towers.forEach(function(tw,i){var a=-PI/2+sin(t*.35+i*1.9)*1.1-.3,L=max(W,H)*(1.2-i*.1)*tw[2]*2.5+H*.4,sp=.07;
    var gr=g.createLinearGradient(tw[0],tw[1],tw[0]+cos(a)*L,tw[1]+sin(a)*L);gr.addColorStop(0,'rgba(220,230,255,.35)');gr.addColorStop(1,'rgba(220,230,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(tw[0],tw[1]);g.lineTo(tw[0]+cos(a-sp)*L,tw[1]+sin(a-sp)*L);g.lineTo(tw[0]+cos(a+sp)*L,tw[1]+sin(a+sp)*L);g.closePath();g.fill();
    glow(g,tw[0],tw[1],30*tw[2]*4,'#e8f0ff',.4)});
  var f=.85+.15*sin(t*5)*sin(t*1.9);glow(g,d.lamp[0],d.lamp[1],50*d.lamp[2]*f,'#ffd080',.25*f);g.restore()}
BG.wall={st:wallSt,dyn:wallDyn};

/* ================= THE SEAM (seam): a mirror floor under an upside-down city, split by a line of light ================= */
function seamSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.52)},S=max(W,H*.9),GY=H*.5,M=max(W,H),data={shards:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle=vg(c,0,0,0,V.y,[[0,'#020a10'],[.6,'#06303a'],[1,'#3ac8c8']]);c.fillRect(0,0,W,V.y+1);
  // the hanging city: buildings pointing down from the top, windows lit pale cyan
  for(var row=0;row<3;row++){var dep=1+row*.8,a=.25+row*.25;for(var x=-20*u;x<W+20*u;){var bw=(16+R()*34)*u/dep*1.6,bh=(V.y*.25+R()*V.y*.45)/dep,col=mixc('#0a2a30','#3ac8c8',row*.22);
    c.fillStyle=col;c.fillRect(x,0,bw,bh);c.beginPath();c.moveTo(x-1,bh);c.lineTo(x+bw/2,bh+bw*.4);c.lineTo(x+bw+1,bh);c.fill();
    for(var i=0;i<bw/(6*u);i++)for(var j=0;j<bh/(9*u);j++)if(R()<.3){c.fillStyle='rgba(180,255,250,'+(.5-row*.12)+')';c.fillRect(x+2*u+i*6*u,4*u+j*9*u,2*u/dep*1.4,3*u/dep*1.4)}
    x+=bw+(1+R()*4)*u}}
  // the seam: a hard line of light across the horizon, and its glow
  c.save();c.globalCompositeOperation='screen';var sg=c.createLinearGradient(0,V.y-H*.12,0,V.y+H*.12);sg.addColorStop(0,'rgba(80,255,240,0)');sg.addColorStop(.5,'rgba(160,255,250,.75)');sg.addColorStop(1,'rgba(80,255,240,0)');c.fillStyle=sg;c.fillRect(0,V.y-H*.12,W,H*.24);
  c.fillStyle='#e8ffff';c.fillRect(0,V.y-1.2*u,W,2.4*u);glow(c,V.x,V.y,M*.35,'#9ffff6',.55);c.restore();
  // mirror floor: dark glass tiles in perspective, the city upside down again in the glass
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#1a7a80'],[.2,'#08343a'],[1,'#020c10']]);c.fillRect(0,V.y,W,H-V.y);
  c.save();c.globalAlpha=.35;c.translate(0,V.y*2);c.scale(1,-1);c.drawImage(c.canvas,0,0,c.canvas.width,c.canvas.height*V.y/H,0,0,W,V.y);c.restore();
  for(var k=-14;k<=14;k++){var a2=p(k*S*.12,GY,1),b2=p(k*S*.12,GY,40);c.strokeStyle='rgba(120,255,245,.18)';c.lineWidth=1*u;c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke()}
  for(var d=1;d<40;d*=1.18){var y=V.y+GY/d;c.strokeStyle='rgba(120,255,245,'+(.2/max(1,d*.3))+')';c.lineWidth=max(.4,1*u/d*2);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  // glowing cracks spreading through the glass
  c.save();c.globalCompositeOperation='screen';for(var n=0;n<7;n++){var x0=V.x+(R()-.5)*W*.9,y0=V.y+H*(.15+R()*.35);c.strokeStyle='rgba(150,255,250,.6)';c.lineWidth=1.3*u;c.beginPath();c.moveTo(x0,y0);
    var x1=x0,y1=y0;for(var m=0;m<6;m++){x1+=(R()-.5)*40*u;y1+=(R()-.3)*16*u;c.lineTo(x1,y1);if(R()<.4){c.moveTo(x1,y1);c.lineTo(x1+(R()-.5)*30*u,y1+(R()-.5)*14*u);c.moveTo(x1,y1)}}c.stroke()}
  // the bright point where the seam is thinnest
  glow(c,V.x,V.y+H*.03,M*.12,'#e0ffff',.8);c.restore();
  for(n=0;n<16;n++)data.shards.push([R()*W,V.y*(.3+R()*.6),(4+R()*10)*u,R()*PI]);
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(0,4,6,0)'],[1,'rgba(0,4,6,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  data.V=V;return data}
function seamDyn(g,W,H,t,opt,d){if(!d||!d.shards)return;g.save();g.globalCompositeOperation='lighter';
  d.shards.forEach(function(s2,i){var y=s2[1]+sin(t*.6+i)*8,r=s2[3]+t*.3*(i%2?1:-1);g.save();g.translate(s2[0],y);g.rotate(r);g.fillStyle='rgba(170,255,250,.35)';g.beginPath();g.moveTo(0,-s2[2]);g.lineTo(s2[2]*.4,0);g.lineTo(0,s2[2]*.8);g.lineTo(-s2[2]*.35,0);g.closePath();g.fill();g.restore()});
  var f=.8+.2*sin(t*2.2);glow(g,d.V.x,d.V.y+H*.03,max(W,H)*.06*f,'#ffffff',.35*f);g.restore()}
BG.seam={st:seamSt,dyn:seamDyn};

/* ================= THE HALL (hall): a tall vaulted nave, stained windows, banners, a crystal on a dais ================= */
function hallSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.52)},S=max(W,H*.9),X0=-S*.42,X1=S*.42,GY=H*.5,CY=-H*1.3,DB=6,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0a0814';c.fillRect(0,0,W,H);
  // apse wall at the far end with a rose window
  var b0=p(X0,GY,DB),b1=p(X1,GY,DB),b3=p(X0,CY,DB);quad(c,b0,b1,p(X1,CY,DB),b3,vg(c,0,b3[1],0,b0[1],[[0,'#120e22'],[1,'#2a2238']]));
  var rx=V.x,ry=V.y-H*.16,rr=min(W,H)*.09;c.fillStyle='#0a0814';c.beginPath();c.arc(rx,ry,rr*1.12,0,PI*2);c.fill();
  for(var k=0;k<12;k++){var a=k/12*PI*2;c.fillStyle=['#4a8aff','#c83a5a','#e8b840','#6ac8ff'][k%4];c.beginPath();c.moveTo(rx,ry);c.arc(rx,ry,rr,a,a+PI/6-.04);c.closePath();c.fill()}
  c.fillStyle='#bfe6ff';c.beginPath();c.arc(rx,ry,rr*.3,0,PI*2);c.fill();c.strokeStyle='#0a0814';c.lineWidth=2*u;for(k=0;k<12;k++){var a2=k/12*PI*2;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx+cos(a2)*rr,ry+sin(a2)*rr);c.stroke()}c.beginPath();c.arc(rx,ry,rr*.62,0,PI*2);c.stroke();
  // side walls with tall lancet windows of stained glass, columns between them
  [-1,1].forEach(function(sd){var X=sd<0?X0:X1;quad(c,p(X,GY,.5),p(X,GY,DB),p(X,CY,DB),p(X,CY,.5),vg(c,sd<0?0:W,0,sd<0?b0[0]:b1[0],0,[[0,'#08060e'],[1,'#1e1a2c']]));
    for(var d=1;d<DB;d+=.9){var w0=p(X,GY-H*.45,d+.15),w1=p(X,GY-H*.45,d+.55),w2=p(X,CY*.7,d+.55),w3=p(X,CY*.7,d+.15),tip=p(X,CY*.82,d+.35);
      var gr=c.createLinearGradient(0,tip[1],0,w0[1]);gr.addColorStop(0,'#8ac8ff');gr.addColorStop(.5,'#3a6ae8');gr.addColorStop(1,'#1a2a7a');c.fillStyle=gr;poly(c,[w0[0],w0[1],w1[0],w1[1],w2[0],w2[1],tip[0],tip[1],w3[0],w3[1]]);c.fill();
      for(var g2=0;g2<10;g2++){var ss=R(),vv=R();var q=onFace(V,X,d+.15,d+.55,GY-H*.45,CY*.7,ss,vv);c.fillStyle=['rgba(220,60,90,.7)','rgba(240,190,60,.7)','rgba(120,220,255,.6)'][g2%3];c.fillRect(q[0],q[1],max(1,4*u/d),max(1,5*u/d))}
      c.strokeStyle='#08060e';c.lineWidth=max(1,3*u/d);c.beginPath();c.moveTo(w0[0],w0[1]);c.lineTo(w1[0],w1[1]);c.lineTo(w2[0],w2[1]);c.lineTo(tip[0],tip[1]);c.lineTo(w3[0],w3[1]);c.closePath();c.stroke();
      var m0=onFace(V,X,d+.15,d+.55,GY-H*.45,CY*.7,.5,0),m1=onFace(V,X,d+.15,d+.55,GY-H*.45,CY*.7,.5,1);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke();
      c.save();c.globalCompositeOperation='screen';c.globalAlpha=.12;c.fillStyle='#7ab0ff';var f0=p(X*.1,GY,d+.4),f1=p(X*.1,GY,d+.9);poly(c,[w3[0],w3[1],w2[0],w2[1],f1[0],f1[1],f0[0],f0[1]]);c.fill();c.restore();
      // banner between windows
      var bn0=p(X*.94,CY*.6,d+.75),bn1=p(X*.94,CY*.6,d+.9),bl=H*.35/d;c.fillStyle='#8a1a24';poly(c,[bn0[0],bn0[1],bn1[0],bn1[1],bn1[0],bn1[1]+bl,(bn0[0]+bn1[0])/2,bn0[1]+bl*1.12,bn0[0],bn0[1]+bl]);c.fill();
      c.fillStyle='#e8b840';var cx2=(bn0[0]+bn1[0])/2;poly(c,[cx2,bn0[1]+bl*.3,cx2+abs(bn1[0]-bn0[0])*.3,bn0[1]+bl*.45,cx2,bn0[1]+bl*.6,cx2-abs(bn1[0]-bn0[0])*.3,bn0[1]+bl*.45]);c.fill()}
    for(d=.95;d<DB;d+=.9){var cb=p(X*.97,GY,d),ct=p(X*.97,CY,d),cw=40*u/d;c.fillStyle=vg(c,cb[0]-cw/2,0,cb[0]+cw/2,0,[[0,'#1a1626'],[.45,'#4a4462'],[1,'#120e1a']]);c.fillRect(cb[0]-cw/2,ct[1],cw,cb[1]-ct[1])}});
  // ribbed vault
  for(var d2=.8;d2<DB;d2+=.9){var l=p(X0,CY,d2),r=p(X1,CY,d2),tp=p(0,CY*1.25,d2);c.strokeStyle='#2a2438';c.lineWidth=max(1,6*u/d2);c.beginPath();c.moveTo(l[0],l[1]);c.quadraticCurveTo(V.x,tp[1]-(l[1]-tp[1])*.2,r[0],r[1]);c.stroke()}
  // floor: dark stone with the red carpet running up to the dais
  quad(c,p(X0,GY,.5),p(X1,GY,.5),b1,b0,vg(c,0,V.y,0,H,[[0,'#2a2434'],[1,'#141018']]));
  for(var r2=0;r2<30;r2++){var y=V.y+GY/(DB*Math.pow(.5/DB,r2/30));c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=1*u;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  var dd=DB*.75;quad(c,p(-S*.06,GY,.5),p(S*.06,GY,.5),p(S*.06,GY,dd),p(-S*.06,GY,dd),vg(c,0,V.y,0,H,[[0,'#a01a2a'],[1,'#5a0a14']]));
  [-1,1].forEach(function(sd){var a3=p(sd*S*.06,GY,.5),b3=p(sd*S*.06,GY,dd);c.strokeStyle='#e8b840';c.lineWidth=1.5*u;c.beginPath();c.moveTo(a3[0],a3[1]);c.lineTo(b3[0],b3[1]);c.stroke()});
  // the dais with steps and the crystal on its pedestal
  for(var st=0;st<3;st++){var sw=S*(.16-st*.035),sd2=dd+.05+st*.05,sy=GY-st*H*.02,a4=p(-sw,sy,sd2),b4=p(sw,sy,sd2),c4=p(sw,sy-H*.02,sd2),d4=p(-sw,sy-H*.02,sd2);quad(c,a4,b4,c4,d4,mixc('#4a4458','#8a84a0',st*.3));c.fillStyle='rgba(255,255,255,.12)';c.fillRect(d4[0],d4[1],c4[0]-d4[0],1.5*u)}
  var pd=p(0,GY-H*.06,dd+.2),pt=p(0,GY-H*.2,dd+.2),pw=22*u/(dd+.2)*3;c.fillStyle=vg(c,pd[0]-pw/2,0,pd[0]+pw/2,0,[[0,'#2a2438'],[.5,'#8a84a0'],[1,'#1a1626']]);c.fillRect(pd[0]-pw/2,pt[1],pw,pd[1]-pt[1]);c.fillRect(pd[0]-pw*.8,pt[1]-4*u,pw*1.6,5*u);
  var cy=pt[1]-pw*1.2,ch=pw*1.1;c.fillStyle='#bfe6ff';poly(c,[pd[0],cy-ch,pd[0]+ch*.45,cy,pd[0],cy+ch*.85,pd[0]-ch*.45,cy]);c.fill();c.fillStyle='#6ac8ff';poly(c,[pd[0],cy-ch,pd[0]+ch*.45,cy,pd[0],cy+ch*.85]);c.fill();c.fillStyle='#ffffff';poly(c,[pd[0]-ch*.1,cy-ch*.6,pd[0]+ch*.05,cy-ch*.7,pd[0]-ch*.2,cy]);c.fill();
  c.save();c.globalCompositeOperation='screen';glow(c,pd[0],cy,S*.35,'#8fd6ff',.55);c.restore();data.crystal=[pd[0],cy,ch];
  // rows of seated watchers in the foreground, as dark heads and shoulders
  for(var row=0;row<3;row++){var ry2=H*(.86+row*.05),hs=(14+row*4)*u;for(var hx=-hs*(row%2);hx<W+hs;hx+=hs*1.9){c.fillStyle=mixc('#0e0a14','#050308',row*.4);c.beginPath();c.arc(hx,ry2,hs*.55,0,PI*2);c.fill();c.fillRect(hx-hs*.95,ry2+hs*.4,hs*1.9,hs*1.4)}
    c.fillStyle='rgba(140,200,255,.08)';c.fillRect(0,ry2-hs*.6,W,2*u)}
  return data}
function hallDyn(g,W,H,t,opt,d){if(!d||!d.crystal)return;g.save();g.globalCompositeOperation='lighter';var f=.8+.2*sin(t*1.6);glow(g,d.crystal[0],d.crystal[1],d.crystal[2]*6*f,'#a8e0ff',.3*f);
  for(var i=0;i<5;i++){var a=t*.4+i*PI*2/5;if(A.wfx)A.wfx.b(g,'trace_07','#bfe6ff',d.crystal[0],d.crystal[1],d.crystal[0]+cos(a)*d.crystal[2]*5,d.crystal[1]+sin(a)*d.crystal[2]*5,d.crystal[2]*.4,.25)}g.restore()}
BG.hall={st:hallSt,dyn:hallDyn};

/* ================= ARCHIVE (archive): an aisle of tall bookshelves, ladders, a reading table, candlelight ================= */
function shelfWall(c,V,X,D0,D1,Y0,Y1,R,u,nsh,warm){var bookCols=['#7a2a22','#2a4a6a','#3a5a2a','#8a6a2a','#5a2a4a','#2a2a3a','#9a4a2a','#4a3a2a'];
  for(var sh=0;sh<nsh;sh++){var v0=sh/nsh,v1=(sh+.86)/nsh,n=60,s=0;
    while(s<1){var w=(.008+R()*.014),hgt=.72+R()*.26,col=bookCols[floor(R()*bookCols.length)],a=onFace(V,X,D0,D1,Y0,Y1,s,v0),b=onFace(V,X,D0,D1,Y0,Y1,min(1,s+w),v0),cc=onFace(V,X,D0,D1,Y0,Y1,min(1,s+w),lerp(v0,v1,hgt)),d=onFace(V,X,D0,D1,Y0,Y1,s,lerp(v0,v1,hgt));
      var D=lerp(D0,D1,s),dark=min(.8,(D-D0)/(D1-D0)*.7);quad(c,a,b,cc,d,mixc(col,'#05030a',dark+(warm?0:.1)));
      if(R()<.5){var m=onFace(V,X,D0,D1,Y0,Y1,s+w*.5,lerp(v0,v1,hgt*.7)),m2=onFace(V,X,D0,D1,Y0,Y1,s+w*.5,lerp(v0,v1,hgt*.6));c.strokeStyle='rgba(230,190,90,'+(.5-dark*.5)+')';c.lineWidth=max(.3,1.2*u/D);c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(m2[0],m2[1]);c.stroke()}
      s+=w+(R()<.05?.03:.001)}
    var p0=onFace(V,X,D0,D1,Y0,Y1,0,v0),p1=onFace(V,X,D0,D1,Y0,Y1,1,v0);c.strokeStyle='#2a1a0e';c.lineWidth=max(1,5*u/D0);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}}
function archiveSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.48:.5)},S=max(W,H*.9),X0=-S*.34,X1=S*.34,GY=H*.52,CY=-H*1.1,DB=5,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0c0806';c.fillRect(0,0,W,H);
  var b0=p(X0,GY,DB),b1=p(X1,GY,DB),b3=p(X0,CY,DB);quad(c,b0,b1,p(X1,CY,DB),b3,'#1e140c');
  // tall arched window at the far end, moonlit
  var w0=p(-S*.08,GY-H*.25,DB),w1=p(S*.08,CY*.55,DB);c.fillStyle=vg(c,0,w1[1],0,w0[1],[[0,'#4a5a8a'],[1,'#1a2240']]);c.fillRect(w0[0],w1[1],w1[0]-w0[0],w0[1]-w1[1]);c.beginPath();c.arc((w0[0]+w1[0])/2,w1[1],(w1[0]-w0[0])/2,PI,0);c.fill();
  c.strokeStyle='#1e140c';c.lineWidth=2*u;for(var k=1;k<3;k++){c.beginPath();c.moveTo(lerp(w0[0],w1[0],k/3),w1[1]-(w1[0]-w0[0])*.4);c.lineTo(lerp(w0[0],w1[0],k/3),w0[1]);c.stroke()}for(k=1;k<5;k++){c.beginPath();c.moveTo(w0[0],lerp(w1[1],w0[1],k/5));c.lineTo(w1[0],lerp(w1[1],w0[1],k/5));c.stroke()}
  c.save();c.globalCompositeOperation='screen';c.globalAlpha=.14;c.fillStyle='#9ab0ff';poly(c,[w0[0],w1[1],w1[0],w1[1],w1[0]+S*.1,H*.95,w0[0]-S*.1,H*.95]);c.fill();c.restore();
  // ceiling beams
  quad(c,p(X0,CY,.5),p(X1,CY,.5),p(X1,CY,DB),p(X0,CY,DB),'#140c08');for(var d=.7;d<DB;d+=.45){var l=p(X0,CY,d),r=p(X1,CY,d);c.fillStyle='#0a0604';c.fillRect(l[0],l[1],r[0]-l[0],8*u/d)}
  // the two shelf walls
  [X0,X1].forEach(function(X){quad(c,p(X,GY,.45),p(X,GY,DB),p(X,CY,DB),p(X,CY,.45),'#1a100a');shelfWall(c,V,X,.45,DB,GY-H*.02,CY*.92,R,u,port?9:7,1)});
  // a rolling ladder against the right shelves
  var la=p(X1*.96,GY,1.4),lb=p(X1*.96,CY*.8,1.9),la2=p(X1*.96,GY,1.6),lb2=p(X1*.96,CY*.8,2.1);c.strokeStyle='#6a4a2a';c.lineWidth=4*u;c.beginPath();c.moveTo(la[0],la[1]);c.lineTo(lb[0],lb[1]);c.moveTo(la2[0],la2[1]);c.lineTo(lb2[0],lb2[1]);c.stroke();
  for(k=1;k<14;k++){var t=k/14;c.lineWidth=2*u;c.beginPath();c.moveTo(lerp(la[0],lb[0],t),lerp(la[1],lb[1],t));c.lineTo(lerp(la2[0],lb2[0],t),lerp(la2[1],lb2[1],t));c.stroke()}
  // floor
  quad(c,p(X0,GY,.45),p(X1,GY,.45),b1,b0,vg(c,0,V.y,0,H,[[0,'#2a1a10'],[1,'#120a06']]));
  for(k=-8;k<=8;k++){var fa=p(k*S*.04,GY,.45),fb=p(k*S*.04,GY,DB);c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1*u;c.beginPath();c.moveTo(fa[0],fa[1]);c.lineTo(fb[0],fb[1]);c.stroke()}
  // the reading table with open books, papers and candles
  var td=1.25,t0=p(-S*.17,GY-H*.13,td),t1=p(S*.17,GY-H*.13,td),t2=p(S*.15,GY-H*.13,td+.35),t3=p(-S*.15,GY-H*.13,td+.35);c.fillStyle='#5a3a20';poly(c,[t0[0],t0[1],t1[0],t1[1],t2[0],t2[1],t3[0],t3[1]]);c.fill();c.fillStyle='#2a1a0c';c.fillRect(t0[0],t0[1],t1[0]-t0[0],7*u);
  c.fillRect(t0[0]+6*u,t0[1]+7*u,6*u,H*.13/td*1.3);c.fillRect(t1[0]-12*u,t1[1]+7*u,6*u,H*.13/td*1.3);
  var bx=lerp(t0[0],t1[0],.38),by=lerp(t0[1],t3[1],.5);c.fillStyle='#e8dcc0';poly(c,[bx-30*u,by,bx,by+4*u,bx,by-6*u,bx-28*u,by-9*u]);c.fill();poly(c,[bx,by+4*u,bx+30*u,by,bx+28*u,by-9*u,bx,by-6*u]);c.fill();c.fillStyle='rgba(60,40,30,.4)';for(k=0;k<5;k++){c.fillRect(bx-24*u,by-6*u+k*2*u,18*u,.7*u);c.fillRect(bx+6*u,by-6*u+k*2*u,18*u,.7*u)}
  var cands=[];[.2,.75,.85].forEach(function(f,i){var cx=lerp(t0[0],t1[0],f),cy=lerp(t0[1],t3[1],.45),ch=(14+i*4)*u;c.fillStyle='#e8dcc0';c.fillRect(cx-2.5*u,cy-ch,5*u,ch);c.fillStyle='#ffd070';c.beginPath();c.ellipse(cx,cy-ch-4*u,2.4*u,5*u,0,0,PI*2);c.fill();cands.push([cx,cy-ch-4*u,u])});
  c.save();c.globalCompositeOperation='screen';cands.forEach(function(q){glow(c,q[0],q[1],S*.22,'#ffb050',.35)});c.restore();data.cands=cands;
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(4,2,1,0)'],[1,'rgba(4,2,1,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function archiveDyn(g,W,H,t,o,d){if(!d||!d.cands)return;g.save();g.globalCompositeOperation='lighter';d.cands.forEach(function(q,i){var f=.8+.2*sin(t*10+i*2)*sin(t*3.3+i);glow(g,q[0],q[1],30*q[2]*f,'#ffd080',.3*f)});g.restore()}
BG.archive={st:archiveSt,dyn:archiveDyn};

/* ================= CLINIC (clinic): a long ward of iron beds, curtains, shelves of bottles, hanging lamps ================= */
function clinicSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.48)},S=max(W,H*.9),X0=-S*.42,X1=S*.42,GY=H*.56,CY=-H*.9,DB=5,data={lamps:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#10140f';c.fillRect(0,0,W,H);
  var b0=p(X0,GY,DB),b1=p(X1,GY,DB),b3=p(X0,CY,DB);quad(c,b0,b1,p(X1,CY,DB),b3,vg(c,0,b3[1],0,b0[1],[[0,'#4a5446'],[1,'#6a7660']]));
  var dw=p(-S*.07,GY,DB),dw2=p(S*.07,GY-H*.42,DB);c.fillStyle='#2a2218';c.fillRect(dw[0],dw2[1],dw2[0]-dw[0],dw[1]-dw2[1]);c.fillStyle='rgba(255,230,180,.35)';c.fillRect(dw[0]+3*u,dw2[1]+3*u,(dw2[0]-dw[0])*.45,(dw[1]-dw2[1])*.4);
  [-1,1].forEach(function(sd){var X=sd<0?X0:X1;quad(c,p(X,GY,.5),p(X,GY,DB),p(X,CY,DB),p(X,CY,.5),vg(c,sd<0?0:W,0,sd<0?b0[0]:b1[0],0,[[0,'#2a3228'],[1,'#56604e']]));
    // green tiles to waist height
    quad(c,p(X,GY,.5),p(X,GY,DB),p(X,GY-H*.2,DB),p(X,GY-H*.2,.5),sd<0?'#3a5244':'#344a3e');for(var d=.5;d<DB;d+=.08){var a=p(X,GY,d),b=p(X,GY-H*.2,d);c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=max(.3,.8*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    // high windows
    for(d=.9;d<DB;d+=1){var w0=p(X,GY-H*.55,d),w1=p(X,GY-H*.55,d+.45),w2=p(X,CY*.75,d+.45),w3=p(X,CY*.75,d);quad(c,w0,w1,w2,w3,vg(c,0,w3[1],0,w0[1],[[0,'#e8ecd8'],[1,'#b8c4a8']]));c.strokeStyle='#2a2a22';c.lineWidth=max(1,3*u/d);c.beginPath();c.moveTo(w0[0],w0[1]);c.lineTo(w1[0],w1[1]);c.lineTo(w2[0],w2[1]);c.lineTo(w3[0],w3[1]);c.closePath();c.stroke();
      c.save();c.globalCompositeOperation='screen';c.globalAlpha=.1;c.fillStyle='#fff8e0';var f0=p(X*.3,GY,d+.4),f1=p(X*.3,GY,d+.85);poly(c,[w3[0],w3[1],w2[0],w2[1],f1[0],f1[1],f0[0],f0[1]]);c.fill();c.restore()}
    // shelves with bottles above the beds
    for(d=.8;d<DB;d+=1){var s0=p(X,GY-H*.36,d),s1=p(X,GY-H*.36,d+.6);c.strokeStyle='#4a3420';c.lineWidth=max(1,4*u/d);c.beginPath();c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.stroke();
      for(var k=0;k<8;k++){var q=onFace(V,X,d,d+.6,GY-H*.36,GY-H*.36,(k+.5)/8,0),bh=(10+R()*8)*u/lerp(d,d+.6,(k+.5)/8),bw=bh*.45;c.fillStyle=['#6a8a7a','#8a6a3a','#5a6a8a','#a08a5a','#7a3a3a'][floor(R()*5)];c.fillRect(q[0]-bw/2,q[1]-bh,bw,bh);c.fillStyle='rgba(255,255,240,.35)';c.fillRect(q[0]-bw/2+bw*.15,q[1]-bh+1,bw*.2,bh*.7)}}
    // iron beds with white sheets and pillows, curtains on rails between them
    for(d=.85;d<DB-.4;d+=1){var X2=X*.55,bA=p(X,GY-H*.07,d),bB=p(X,GY-H*.07,d+.55),bC=p(X2,GY-H*.07,d+.55),bD=p(X2,GY-H*.07,d);quad(c,bA,bB,bC,bD,'#e8e4d8');
      quad(c,bD,bC,p(X2,GY-H*.025,d+.55),p(X2,GY-H*.025,d),'#c8c4b8');var pl=p(X*.85,GY-H*.085,d+.08);c.fillStyle='#ffffff';c.beginPath();c.ellipse(pl[0],pl[1],22*u/d,7*u/d,0,0,PI*2);c.fill();
      var bl=p(X*.72,GY-H*.075,d+.35);c.fillStyle='#8a9aa8';c.beginPath();c.ellipse(bl[0],bl[1],30*u/d,6*u/d,0,0,PI*2);c.fill();
      c.strokeStyle='#2a2a2a';c.lineWidth=max(1,2.5*u/d);[[X,d],[X2,d],[X2,d+.55]].forEach(function(e){var a=p(e[0],GY,e[1]),b=p(e[0],GY-H*.1,e[1]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
      var c0=p(X*.98,GY-H*.42,d+.72),c1=p(X*.8,GY-H*.42,d+.72),c2=p(X*.8,GY-H*.02,d+.72),c3=p(X*.98,GY-H*.02,d+.72);quad(c,c0,c1,c2,c3,'rgba(220,226,210,.5)');var rl0=p(X*.98,GY-H*.43,d+.72),rl1=p(X*.45,GY-H*.43,d+.72);c.strokeStyle='#3a3a30';c.lineWidth=max(.6,1.5*u/d);c.beginPath();c.moveTo(rl0[0],rl0[1]);c.lineTo(rl1[0],rl1[1]);c.stroke();for(k=1;k<7;k++){var cx=lerp(c0[0],c1[0],k/7);c.strokeStyle='rgba(120,110,90,.3)';c.lineWidth=max(.5,2*u/d);c.beginPath();c.moveTo(cx,lerp(c0[1],c1[1],k/7));c.lineTo(lerp(c3[0],c2[0],k/7),lerp(c3[1],c2[1],k/7));c.stroke()}}});
  quad(c,p(X0,CY,.5),p(X1,CY,.5),p(X1,CY,DB),p(X0,CY,DB),'#2a3026');
  quad(c,p(X0,GY,.5),p(X1,GY,.5),b1,b0,vg(c,0,V.y,0,H,[[0,'#5a6050'],[1,'#2a2e26']]));
  for(var r=0;r<24;r++){var d0=DB*Math.pow(.5/DB,r/24),d1=DB*Math.pow(.5/DB,(r+1)/24);for(k=0;k<10;k++){if((r+k)%2)continue;var q0=p(lerp(X0,X1,k/10),GY,d0),q1=p(lerp(X0,X1,(k+1)/10),GY,d0),q2=p(lerp(X0,X1,(k+1)/10),GY,d1),q3=p(lerp(X0,X1,k/10),GY,d1);c.fillStyle='rgba(230,230,210,.12)';poly(c,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]]);c.fill()}}
  for(var d2=1;d2<DB;d2+=1){var top=p(0,CY,d2),lp=p(0,CY*.4,d2),s=1/d2;c.strokeStyle='#1a1a16';c.lineWidth=max(.6,1.4*u*s);c.beginPath();c.moveTo(top[0],top[1]);c.lineTo(lp[0],lp[1]);c.stroke();c.fillStyle='#2a3a2a';poly(c,[lp[0]-16*u*s,lp[1]+8*u*s,lp[0]+16*u*s,lp[1]+8*u*s,lp[0]+4*u*s,lp[1]-2*u*s,lp[0]-4*u*s,lp[1]-2*u*s]);c.fill();
    c.fillStyle='#fff0c0';c.beginPath();c.ellipse(lp[0],lp[1]+9*u*s,10*u*s,3*u*s,0,0,PI*2);c.fill();c.save();c.globalCompositeOperation='screen';glow(c,lp[0],lp[1]+10*u*s,110*u*s,'#ffe8b0',.3);c.restore();data.lamps.push([lp[0],lp[1]+9*u*s,u*s])}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(4,6,4,0)'],[1,'rgba(4,6,4,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
BG.clinic={st:clinicSt,dyn:officeDyn};
/* ---------- CITY: an avenue of towers at night, a red tear in the sky ---------- */
var cityDyn0=BG.city&&BG.city.dyn;
function jagP(R,x0,y0,x1,y1,n,amp){var pts=[];for(var i=0;i<=n;i++){var f=i/n,j=(i===0||i===n)?0:(R()-.5)*amp,dx=x1-x0,dy=y1-y0,L=Math.sqrt(dx*dx+dy*dy)||1;pts.push(x0+dx*f-dy/L*j,y0+dy*f+dx/L*j)}return pts}
function citySt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.56:.6)},S=max(W,H*.9),GY=H*.62,XL=-S*.5,XR=S*.5,DM=10,
    gx=W*.5,gy=H*(port?.2:.17),gw=min(W*.7,300*u),data={ant:[],flick:[],gx:gx,gy:gy,gw:gw};
  c.fillStyle='#05040c';c.fillRect(0,0,W,H);
  sky(c,W,H,V.y+2,R,'#03030a','#170a26','#3a1022',u);
  c.save();c.globalCompositeOperation='screen';glow(c,gx,gy,S*.75,'#ff2a3a',.42);glow(c,gx,gy,S*.25,'#ff6a5a',.25);c.restore();
  for(var i=0;i<W*H/6000;i++){c.fillStyle='rgba(220,220,255,'+(.2+R()*.5)+')';var sx=R()*W,sy=R()*V.y*.7;c.fillRect(sx,sy,(R()<.1?1.6:1)*u*.7,(R()<.1?1.6:1)*u*.7)}
  clouds(c,W,H,gy-H*.05,V.y*.8,R,'#2a0e22','#ff5a6a',u,8);
  // far skyline at the end of the avenue, lit with tiny windows
  for(var L=0;L<2;L++){var x=-10*u;while(x<W){var bw=(14+R()*26)*u*(L?1.3:1),bh=(30+R()*110)*u*(L?1:.7);
    c.fillStyle=L?'#0e0a1a':'#1c1230';c.fillRect(x,V.y-bh,bw,bh+3);c.fillStyle='rgba(255,80,90,'+(L?.25:.15)+')';c.fillRect(x,V.y-bh,bw,1.2*u);
    for(var wy=V.y-bh+4*u;wy<V.y-2*u;wy+=4.5*u)for(var wx=x+2*u;wx<x+bw-3*u;wx+=3.6*u)if(R()<.22){c.fillStyle=R()<.7?'rgba(255,200,120,.7)':'rgba(160,210,255,.6)';c.fillRect(wx,wy,1.6*u,2*u)}
    if(R()<.25){var ax=x+bw/2;c.fillStyle='#120c1c';c.fillRect(ax-.6*u,V.y-bh-18*u,1.2*u,18*u);data.ant.push([ax,V.y-bh-18*u])}
    x+=bw+R()*3*u}}
  // the avenue: wet asphalt, pavements, painted lines
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#1e1420'],[.3,'#120e18'],[1,'#08070c']]);c.fillRect(0,V.y,W,H-V.y);
  [[XL,XL*.8],[XR,XR*.8]].forEach(function(q){quad(c,P(V,q[0],GY,1),P(V,q[1],GY,1),P(V,q[1],GY,DM*2),P(V,q[0],GY,DM*2),'#1c1824');
    quad(c,P(V,q[1],GY,1),P(V,q[1],GY-5*u,1),P(V,q[1],GY-5*u,DM*2),P(V,q[1],GY,DM*2),'#3a3448');
    for(var d=1;d<DM*2;d*=1.12){var a=P(V,q[0],GY,d),b=P(V,q[1],GY,d);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=max(.4,1*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}});
  for(var d=1.1;d<DM*2;d*=1.35){var a=P(V,-3*u,GY,d),b=P(V,3*u,GY,d),e=P(V,3*u,GY,d*1.16),f=P(V,-3*u,GY,d*1.16);quad(c,a,b,e,f,'rgba(240,200,90,.75)')}
  [-.55,.55].forEach(function(k){var a=P(V,XR*k-1.5*u,GY,1),b=P(V,XR*k+1.5*u,GY,1),e=P(V,XR*k+1.5*u,GY,DM*2),f=P(V,XR*k-1.5*u,GY,DM*2);quad(c,a,b,e,f,'rgba(220,220,240,.25)')});
  // towers along both sides, far to near
  var tw=[];[-1,1].forEach(function(sd){var d=1;while(d<DM){var w=.6+R()*1.1;tw.push({sd:sd,d0:d,d1:min(DM,d+w),h:H*(port?(1.3+R()*1.2):(.9+R()*.9)),k:R(),col:['#1a1830','#201a34','#161a2c','#241a2e'][floor(R()*4)],wc:R()});d+=w+(R()<.3?.15:0)}});
  tw.sort(function(a,b){return b.d0-a.d0});
  tw.forEach(function(o){var X=o.sd<0?XL:XR,Y0=GY-5*u,Y1=GY-o.h,D0=o.d0,D1=o.d1,dt=min(1,(D0-1)/(DM-1));
    var a=P(V,X,Y0,D0),b=P(V,X,Y0,D1),cc=P(V,X,Y1,D1),dd=P(V,X,Y1,D0);
    // front face of the tower seen across the gap
    var fw=S*.35,fa=P(V,X+o.sd*fw,Y0,D0),fd=P(V,X+o.sd*fw,Y1,D0);quad(c,a,fa,fd,dd,mixc(o.col,'#05040a',.35));
    var gr=c.createLinearGradient(0,dd[1],0,a[1]);gr.addColorStop(0,mixc(o.col,'#5a1a2a',.35));gr.addColorStop(.5,mixc(o.col,'#2a2440',dt*.4));gr.addColorStop(1,mixc(o.col,'#3a2a3a',.3));quad(c,a,b,cc,dd,gr);
    // floors and window grid
    var fl=max(10,floor(o.h/(H*.03))),cols=max(3,floor((D1-D0)*6)),lit=.14+o.wc*.3,warm=o.wc<.6;
    for(var r=0;r<fl;r++)for(var k=0;k<cols;k++){var s0=(k+.18)/cols,s1=(k+.82)/cols,v0=(r+.2)/fl*.97,v1=(r+.72)/fl*.97;
      var q0=onFace(V,X,D0,D1,Y0,Y1,s0,v0),q1=onFace(V,X,D0,D1,Y0,Y1,s1,v0),q2=onFace(V,X,D0,D1,Y0,Y1,s1,v1),q3=onFace(V,X,D0,D1,Y0,Y1,s0,v1);
      if(q2[1]>H+5||q0[1]<-5)continue;var on=R()<lit,wcol=on?(warm?(R()<.6?'#ffcc78':'#ffe2a8'):(R()<.6?'#a8d8ff':'#e0f0ff')):(R()<.5?'#141428':'#1c1a34');
      if(on){var ig=c.createLinearGradient(0,q3[1],0,q0[1]);ig.addColorStop(0,mixc(wcol,'#ffffff',.3));ig.addColorStop(1,mixc(wcol,'#a04030',.3));quad(c,q0,q1,q2,q3,ig);if(R()<.04&&D0<3)data.flick.push([q3[0],q3[1],abs(q1[0]-q0[0]),abs(q0[1]-q3[1])])}
      else quad(c,q0,q1,q2,q3,wcol)}
    // vertical piers between window columns and floor bands
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=max(.5,1.6*u/D0);for(k=0;k<=cols;k++){var m0=onFace(V,X,D0,D1,Y0,Y1,k/cols,0),m1=onFace(V,X,D0,D1,Y0,Y1,k/cols,1);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke()}
    // rift light catching the top edge
    c.strokeStyle='rgba(255,90,100,.55)';c.lineWidth=max(.6,2*u/D0);c.beginPath();c.moveTo(dd[0],dd[1]);c.lineTo(cc[0],cc[1]);c.stroke();
    // shop front: a lit band at street level with an awning
    var s0g=onFace(V,X,D0,D1,Y0,Y1,.06,0),s1g=onFace(V,X,D0,D1,Y0,Y1,.94,0),s1t=onFace(V,X,D0,D1,Y0,Y0-H*.09,.94,1),s0t=onFace(V,X,D0,D1,Y0,Y0-H*.09,.06,1);
    var sc=['#ff6a8a','#6ad8ff','#ffb860','#b48aff'][floor(o.k*4)];quad(c,s0g,s1g,s1t,s0t,rgba(sc,.55));
    c.save();c.globalCompositeOperation='lighter';var gp=P(V,X*.82,GY,(D0+D1)/2);c.fillStyle=vg(c,0,gp[1],0,gp[1]+60*u/D0,[[0,rgba(sc,.3/D0)],[1,rgba(sc,0)]]);c.fillRect(min(s0g[0],s1g[0]),gp[1],abs(s1g[0]-s0g[0]),60*u/D0);c.restore();
    // a vertical sign on some
    if(o.k>.55&&D0<6){var sa=onFace(V,X+o.sd*-6*u,D0,D1,Y0-H*.14,Y0-H*.5,.15,0),sb=onFace(V,X+o.sd*-6*u,D0,D1,Y0-H*.14,Y0-H*.5,.15,1),sw=14*u/D0;
      c.fillStyle='#0a0810';c.fillRect(sa[0]-sw/2,sb[1],sw,sa[1]-sb[1]);c.fillStyle=sc;for(var g2=0;g2<5;g2++)c.fillRect(sa[0]-sw*.3,lerp(sb[1],sa[1],(g2+.2)/5),sw*.6,(sa[1]-sb[1])/5*.55);
      c.save();c.globalCompositeOperation='screen';glow(c,sa[0],(sa[1]+sb[1])/2,(sa[1]-sb[1])*.6,sc,.35);c.restore()}
    if(o.k<.3){var an=P(V,X+o.sd*fw*.4,Y1,D0);c.fillStyle='#0a0810';c.fillRect(an[0]-u/D0,an[1]-40*u/D0,2*u/D0,40*u/D0);data.ant.push([an[0],an[1]-40*u/D0])}});
  // street lamps on both kerbs
  data.lamps=[];[-1,1].forEach(function(sd){for(var d=1.3;d<DM*1.5;d*=1.45){var X=(sd<0?XL:XR)*.83,b=P(V,X,GY-5*u,d),t=P(V,X,GY-H*.48,d),s=1/d,hx2=t[0]-sd*26*u*s;
    c.strokeStyle='#0a0810';c.lineWidth=max(1,4*u*s);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.quadraticCurveTo(t[0],t[1]-8*u*s,hx2,t[1]-6*u*s);c.stroke();
    c.fillStyle='#fff0d0';c.fillRect(hx2-6*u*s,t[1]-6*u*s,12*u*s,3*u*s);
    c.save();c.globalCompositeOperation='lighter';glow(c,hx2,t[1]-4*u*s,80*u*s,'#ffc890',.7);var gp=P(V,X*.95,GY,d);c.fillStyle=vg(c,0,gp[1],0,gp[1]+H*.3*s,[[0,'rgba(255,200,140,'+.3*s+')'],[1,'rgba(255,200,140,0)']]);c.fillRect(hx2-5*u*s,gp[1],10*u*s,H*.3*s);c.restore();
    data.lamps.push([hx2,t[1]-4*u*s,s])}});
  // the red sky shining on the wet road
  c.save();c.globalCompositeOperation='screen';var rr=P(V,0,GY,DM*2);c.fillStyle=vg(c,0,V.y,0,H,[[0,'rgba(255,60,80,.16)'],[.5,'rgba(255,60,80,.05)'],[1,'rgba(255,60,80,0)']]);poly(c,[V.x-30*u,V.y,V.x+30*u,V.y,V.x+W*.15,H,V.x-W*.15,H]);c.fill();c.restore();
  // the tear itself, drawn again each frame on top
  var top=[],bot=[],n=14;for(i=0;i<=n;i++){var fr=i/n,xx=gx-gw/2+gw*fr,op=sin(fr*PI)*(28*u)*(.6+R()*.6);top.push(xx,gy-op+(R()-.5)*6*u);bot.push(xx,gy+op*.8+(R()-.5)*6*u)}
  var br=[];for(i=0;i<7;i++){var ang=R()*PI*2,bx=gx+cos(ang)*gw*.35,by=gy+sin(ang)*20*u;br.push(jagP(R,bx,by,bx+cos(ang)*(40+R()*60)*u,by+sin(ang)*(30+R()*40)*u,5,14*u))}
  data.top=top;data.bot=bot;data.br=br;
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(4,2,8,0)'],[1,'rgba(4,2,8,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function cityDyn(g,W,H,t,opt,d){if(!d||!d.top)return;var fl=d.flick;d.flick=[];if(cityDyn0){g.save();cityDyn0(g,W,H,t,opt,d);g.restore()}d.flick=fl;
  g.save();fl.forEach(function(f,i){if(sin(t*(2+i%3)+i*5)>.3){g.fillStyle='#141428';g.fillRect(f[0],f[1],f[2],f[3])}});
  g.globalCompositeOperation='lighter';d.lamps.forEach(function(l,i){var k=.9+.1*sin(t*2+i);glow(g,l[0],l[1],40*l[2]*k,'#ffd0a0',.15)});g.restore()}
BG.city={st:citySt,dyn:cityDyn};

/* ---------- PIT: an underground fighting ring, ringside ---------- */
function pitSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,cx=W*.5,cy=H*(port?.74:.72),rx=max(W*.62,H*.4),ry=rx*(port?.26:.22),data={torch:[],crowd:[]};
  c.fillStyle='#0c0705';c.fillRect(0,0,W,H);
  // vaulted timber ceiling with beams radiating from the hanging ring
  var hy=H*(port?.12:.08);c.fillStyle=vg(c,0,0,0,cy,[[0,'#050302'],[.5,'#1a0e08'],[1,'#2a160a']]);c.fillRect(0,0,W,cy);
  for(var i=0;i<14;i++){var a=PI+(i+.5)/14*PI,x1=cx+cos(a)*rx*2.2,y1=hy+sin(a)*rx*.5;c.strokeStyle='#120a05';c.lineWidth=10*u;c.beginPath();c.moveTo(cx,hy+H*.02);c.lineTo(x1,y1+H*.35);c.stroke();c.strokeStyle='rgba(255,170,90,.12)';c.lineWidth=2*u;c.beginPath();c.moveTo(cx,hy+H*.02+4*u);c.lineTo(x1,y1+H*.35+4*u);c.stroke()}
  // stone wall behind the stands, brick courses
  var wt=cy-ry-H*(port?.38:.42);c.fillStyle=vg(c,0,wt-H*.1,0,cy,[[0,'#120a06'],[1,'#24160c']]);c.beginPath();c.ellipse(cx,cy-H*.3,rx*1.6,ry*1.6+H*.12,0,PI,PI*2);c.lineTo(cx+rx*1.6,cy);c.lineTo(cx-rx*1.6,cy);c.fill();
  // tiers of benches, back to front, each with a row of watchers
  var NT=port?7:6,tierH=H*(port?.045:.055);
  for(var k=NT-1;k>=0;k--){var tcy=cy-H*.06-(k+1)*tierH,trx=rx*(1.08+k*.09),try2=ry*(1.08+k*.09),dk=k/NT;
    c.fillStyle=mixc('#3a2414','#0e0806',dk*.6);c.beginPath();c.ellipse(cx,tcy,trx,try2,0,PI,PI*2);c.ellipse(cx,tcy+tierH,trx*.985,try2*.985,0,PI*2,PI,true);c.fill();
    c.strokeStyle=rgba('#ffb070',.25*(1-dk));c.lineWidth=1.5*u;c.beginPath();c.ellipse(cx,tcy,trx,try2,0,PI,PI*2);c.stroke();
    // watchers: dark heads and shoulders with warm rim light
    var n=floor(trx*PI/(9*u*(1-dk*.3)));for(var j=0;j<n;j++){var a=PI+(j+R()*.6)/n*PI,hx=cx+cos(a)*trx*.97,hy2=tcy+sin(a)*try2*.97,s=u*(1.15-dk*.45)*(.85+R()*.3);if(R()<.12)continue;
      var sh=mixc('#120a08','#2a1a12',R()*.5);c.fillStyle=sh;c.beginPath();c.ellipse(hx,hy2-1*s,6*s,5*s,0,PI,PI*2);c.fill();c.fillRect(hx-6*s,hy2-1*s,12*s,4*s);
      c.beginPath();c.arc(hx,hy2-9*s,3.6*s,0,PI*2);c.fill();c.fillStyle=rgba('#ffa860',.45);c.beginPath();c.arc(hx+.8*s*Math.sign(cos(a)||1)*-1,hy2-9.6*s,3.6*s,-PI*.9,-PI*.25);c.lineTo(hx,hy2-9*s);c.fill();
      if(R()<.08)data.crowd.push([hx,hy2-9*s,s,R()*6])}
  }
  // the upper stands fall away into the dark
  c.fillStyle=vg(c,0,0,0,cy-H*.12,[[0,'rgba(4,2,1,.85)'],[.6,'rgba(4,2,1,.35)'],[1,'rgba(4,2,1,0)']]);c.fillRect(0,0,W,cy-H*.12);
  // heavy posts holding up the roof
  for(i=0;i<7;i++){var a=PI+(i+.5)/7*PI,px=cx+cos(a)*rx*1.05,py=cy-H*.06+sin(a)*ry*1.05,pw=(9+abs(cos(a))*5)*u;c.fillStyle=vg(c,px-pw/2,0,px+pw/2,0,[[0,'#2a180c'],[.4,'#4a2e18'],[1,'#120a05']]);c.fillRect(px-pw/2,0,pw,py);c.fillStyle='#0c0604';c.fillRect(px-pw*.7,py-6*u,pw*1.4,6*u)}
  // torches on posts around the stands
  for(i=0;i<9;i++){var a=PI+(i+.5)/9*PI,tx=cx+cos(a)*rx*1.08,ty=cy-H*.06-tierH*.3+sin(a)*ry*1.08;c.fillStyle='#120a05';c.fillRect(tx-2*u,ty-26*u,4*u,26*u);c.fillStyle='#3a2210';c.fillRect(tx-4*u,ty-30*u,8*u,5*u);
    c.save();c.globalCompositeOperation='lighter';glow(c,tx,ty-34*u,60*u,'#ff9a40',.5);c.restore();data.torch.push([tx,ty-34*u])}
  // the barrier: planks round the ring
  c.fillStyle=vg(c,0,cy-H*.08,0,cy,[[0,'#4a2e18'],[.5,'#3a2212'],[1,'#1a0e06']]);c.beginPath();c.ellipse(cx,cy-H*.06,rx*1.02,ry*1.02,0,PI,PI*2);c.lineTo(cx+rx,cy);c.ellipse(cx,cy,rx,ry,0,0,PI,true);c.fill();
  for(i=0;i<60;i++){var a=PI+i/60*PI,x0=cx+cos(a)*rx,y0=cy+sin(a)*ry;c.strokeStyle='rgba(20,10,4,.45)';c.lineWidth=1*u;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0*1.0,y0-H*.06);c.stroke()}
  c.strokeStyle='#8a5a32';c.lineWidth=2.5*u;c.beginPath();c.ellipse(cx,cy-H*.06,rx*1.02,ry*1.02,0,PI,PI*2);c.stroke();
  [.35,.75].forEach(function(f){c.strokeStyle='rgba(20,16,14,.8)';c.lineWidth=2.5*u;c.beginPath();c.ellipse(cx,cy-H*.06*(1-f),rx*(1.02-f*.02),ry*(1.02-f*.02),0,PI,PI*2);c.stroke();c.strokeStyle='rgba(200,160,120,.2)';c.lineWidth=.8*u;c.beginPath();c.ellipse(cx,cy-H*.06*(1-f)-1.5*u,rx*(1.02-f*.02),ry*(1.02-f*.02),0,PI,PI*2);c.stroke()});
  // sand floor, the rest of the frame
  c.fillStyle=vg(c,0,cy-ry,0,H,[[0,'#5a3e20'],[.4,'#3e2a16'],[1,'#1a1008']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,PI,PI*2);c.lineTo(W*2,cy);c.lineTo(W*2,H);c.lineTo(-W,H);c.lineTo(-W,cy);c.fill();c.fillRect(0,cy,W,H-cy);
  var sl=c.createRadialGradient(cx,cy+ry*.3,0,cx,cy+ry*.3,rx);sl.addColorStop(0,'rgba(255,200,130,.4)');sl.addColorStop(.45,'rgba(255,180,110,.12)');sl.addColorStop(1,'rgba(255,200,130,0)');c.fillStyle=sl;c.save();c.scale(1,1);c.fillRect(0,cy-ry,W,H-cy+ry);c.restore();
  for(i=0;i<500;i++){var x=R()*W,y=lerp(cy-ry*.6,H,Math.pow(R(),.8));c.fillStyle=R()<.5?'rgba(40,24,10,.25)':'rgba(200,150,90,.18)';c.fillRect(x,y,(1+R()*2)*u,(.6+R())*u)}
  for(i=0;i<7;i++){c.strokeStyle='rgba(50,30,14,.35)';c.lineWidth=(1+R()*2)*u;var sx=R()*W,sy=lerp(cy,H,R());c.beginPath();c.ellipse(sx,sy,(20+R()*60)*u,(4+R()*8)*u,R()*.3,R()*PI,R()*PI+2);c.stroke()}
  c.strokeStyle='rgba(230,210,170,.35)';c.lineWidth=2*u;c.setLineDash([10*u,8*u]);c.beginPath();c.ellipse(cx,cy+ry*.55,rx*.55,ry*.55,0,0,PI*2);c.stroke();c.setLineDash([]);
  // hanging ring of lanterns over the middle
  var ly=cy-H*(port?.42:.48),lr=rx*.42;c.strokeStyle='#0c0604';c.lineWidth=2*u;for(i=0;i<4;i++){var a=i/4*PI*2+.4;c.beginPath();c.moveTo(cx,0);c.lineTo(cx+cos(a)*lr,ly+sin(a)*lr*.2);c.stroke()}
  c.lineWidth=5*u;c.beginPath();c.ellipse(cx,ly,lr,lr*.2,0,0,PI*2);c.stroke();data.lan=[];
  for(i=0;i<10;i++){var a=i/10*PI*2,x=cx+cos(a)*lr,y=ly+sin(a)*lr*.2+8*u;c.fillStyle='#ffd890';c.fillRect(x-3*u,y-4*u,6*u,8*u);c.fillStyle='#1a0e06';c.fillRect(x-4*u,y-6*u,8*u,2*u);c.save();c.globalCompositeOperation='lighter';glow(c,x,y,40*u,'#ffb060',.45);c.restore();data.lan.push([x,y])}
  // light falling on the sand from the ring
  c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,ly,0,cy+ry,[[0,'rgba(255,190,110,.08)'],[1,'rgba(255,190,110,.02)']]);poly(c,[cx-lr,ly,cx+lr,ly,cx+rx*.8,cy+ry,cx-rx*.8,cy+ry]);c.fill();c.restore();
  var sv=c.createRadialGradient(cx,cy+ry*.4,rx*.3,cx,cy+ry*.4,rx*1.1);sv.addColorStop(0,'rgba(8,4,2,0)');sv.addColorStop(1,'rgba(8,4,2,.6)');c.fillStyle=sv;c.fillRect(0,cy-ry,W,H-cy+ry);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(8,4,2,0)'],[1,'rgba(8,4,2,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function pitDyn(g,W,H,t,o,d){if(!d||!d.torch)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.torch.forEach(function(q,i){var f=.75+.25*sin(t*9+i*2)*sin(t*3.7+i);glow(g,q[0],q[1],34*u*f,'#ffb050',.45*f);g.fillStyle='rgba(255,220,150,'+.8*f+')';g.beginPath();g.ellipse(q[0],q[1]+2*u,3*u,6*u*f,0,0,PI*2);g.fill()});
  d.lan.forEach(function(q,i){var f=.85+.15*sin(t*4+i);glow(g,q[0],q[1],22*u*f,'#ffc070',.25)});
  g.globalCompositeOperation='source-over';d.crowd.forEach(function(q){var b=max(0,sin(t*3+q[3]))*3*q[2];g.fillStyle='#160c08';g.fillRect(q[0]+5*q[2],q[1]-b-6*q[2],2.4*q[2],10*q[2]);g.beginPath();g.arc(q[0]+6.2*q[2],q[1]-b-7*q[2],2.2*q[2],0,PI*2);g.fill()});g.restore()}
BG.pit={st:pitSt,dyn:pitDyn};

/* ---------- MINE: a timbered tunnel with rails and blue crystal ---------- */
function mineSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.48)},S=max(W,H*.9),GY=H*.5,XW=S*(port?.6:.42),HH=H*(port?.85:.95),DM=14,data={lamps:[],cry:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#06080c';c.fillRect(0,0,W,H);
  // faint blue glow from deep in the tunnel
  glow(c,V.x,V.y,S*.18,'#5ad8ff',.25);
  // rock walls, ceiling and floor as bands between timber sets
  var ds=[];for(var d=.45;d<DM;d*=1.22)ds.push(d);
  for(var i=ds.length-2;i>=0;i--){var d0=ds[i],d1=ds[i+1],fo=max(0,min(1,(d0-1)/(DM-1)));
    var wc=mixc('#2a2a34','#06080c',fo*.8),cc=mixc('#1a1a22','#06080c',fo*.8),fc=mixc('#2e261e','#06080c',fo*.8);
    quad(c,p(-XW,GY,d0),p(-XW,GY,d1),p(-XW*.9,GY-HH,d1),p(-XW*.9,GY-HH,d0),wc);
    quad(c,p(XW,GY,d0),p(XW,GY,d1),p(XW*.9,GY-HH,d1),p(XW*.9,GY-HH,d0),mixc(wc,'#000000',.15));
    quad(c,p(-XW*.9,GY-HH,d0),p(XW*.9,GY-HH,d0),p(XW*.9,GY-HH,d1),p(-XW*.9,GY-HH,d1),cc);
    quad(c,p(-XW,GY,d0),p(XW,GY,d0),p(XW,GY,d1),p(-XW,GY,d1),fc);
    // faceted rock on the walls
    [-1,1].forEach(function(sd){for(var k=0;k<9;k++){var s=R(),v=R(),q=onFace(V,sd*XW*lerp(1,.9,v),d0,d1,GY,GY-HH,s,v),r=(14+R()*30)*u/d0;
      c.fillStyle=rgba(R()<.5?'#5a5a6e':'#050508',.35*(1-fo));poly(c,[q[0],q[1]-r,q[0]+r*.8,q[1]-r*.2,q[0]+r*.3,q[1]+r*.7,q[0]-r*.7,q[1]+r*.3]);c.fill()}});
    // gravel
    for(k=0;k<14;k++){var g0=p(lerp(-XW,XW,R()),GY,lerp(d0,d1,R()));c.fillStyle=rgba(R()<.5?'#5a4a3a':'#120e0a',.4*(1-fo));c.fillRect(g0[0],g0[1],2*u/d0,1.2*u/d0)}}
  // rails and sleepers
  var RG=S*.07;for(i=0;i<ds.length;i++){var d=ds[i];for(var t=0;t<3;t++){var dd=d*(1+t*.07),a=p(-RG*1.7,GY,dd),b=p(RG*1.7,GY,dd),e=p(RG*1.7,GY,dd*1.035),f=p(-RG*1.7,GY,dd*1.035);if(dd<DM)quad(c,a,b,e,f,mixc('#4a3220','#06080c',min(1,(dd-1)/DM)*.8))}}
  [-RG,RG].forEach(function(X){var a=p(X,GY-3*u,.45),b=p(X,GY-3*u,DM);c.strokeStyle='#8a8a96';c.lineWidth=4*u;c.beginPath();c.moveTo(a[0],a[1]+4*u);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle='rgba(180,230,255,.55)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(a[0],a[1]+2*u);c.lineTo(b[0],b[1]);c.stroke()});
  // timber sets: two posts and a cap, with a lantern on every other one
  for(i=ds.length-1;i>=0;i--){var d=ds[i],fo=max(0,min(1,(d-1)/(DM-1))),s=1/d,pw=22*u*s,tc=mixc('#4a3018','#06080c',fo*.85);
    [-1,1].forEach(function(sd){var b=p(sd*XW*.97,GY,d),t2=p(sd*XW*.88,GY-HH,d);c.fillStyle=tc;poly(c,[b[0]-pw/2,b[1],b[0]+pw/2,b[1],t2[0]+pw/2,t2[1],t2[0]-pw/2,t2[1]]);c.fill();c.fillStyle=rgba('#ffc890',.18*(1-fo));poly(c,[b[0]-sd*pw/2,b[1],b[0]-sd*pw*.2,b[1],t2[0]-sd*pw*.2,t2[1],t2[0]-sd*pw/2,t2[1]]);c.fill();
      c.strokeStyle=rgba('#1a0e06',.5*(1-fo));c.lineWidth=max(.4,1*u*s);for(var gl=-1;gl<=1;gl++){c.beginPath();c.moveTo(b[0]+gl*pw*.25,b[1]);c.lineTo(t2[0]+gl*pw*.25,t2[1]);c.stroke()}});
    var l=p(-XW*.9,GY-HH,d),r=p(XW*.9,GY-HH,d);c.fillStyle=tc;c.fillRect(l[0]-pw/2,l[1]-pw*.4,r[0]-l[0]+pw,pw*1.2);c.fillStyle=rgba('#ffc890',.15*(1-fo));c.fillRect(l[0],l[1]+pw*.6,r[0]-l[0],pw*.2);
    if(i%2===0&&d<DM*.8){var lx=p(XW*.8,GY-HH*.82,d);c.strokeStyle='#1a120a';c.lineWidth=max(.5,1.5*u*s);c.beginPath();c.moveTo(lx[0],lx[1]-18*u*s);c.lineTo(lx[0],lx[1]-8*u*s);c.stroke();c.fillStyle='#ffd890';c.fillRect(lx[0]-5*u*s,lx[1]-8*u*s,10*u*s,12*u*s);c.fillStyle='#1a120a';c.fillRect(lx[0]-6*u*s,lx[1]-10*u*s,12*u*s,3*u*s);
      c.save();c.globalCompositeOperation='lighter';glow(c,lx[0],lx[1]-2*u*s,110*u*s,'#ffb060',.45);c.restore();data.lamps.push([lx[0],lx[1]-2*u*s,s])}}
  // blue crystal clusters growing out of the walls
  function cluster(x,y,s,ang){for(var k=0;k<6;k++){var a=ang+(R()-.5)*1.2,L=(16+R()*30)*s,w=(4+R()*4)*s,tx=x+cos(a)*L,ty=y+sin(a)*L;
      var gr=c.createLinearGradient(x,y,tx,ty);gr.addColorStop(0,'#1a5a7a');gr.addColorStop(.7,'#7ae8ff');gr.addColorStop(1,'#e8fcff');c.fillStyle=gr;
      poly(c,[x-sin(a)*w,y+cos(a)*w,tx-sin(a)*w*.6,ty+cos(a)*w*.6,tx+cos(a)*w,ty+sin(a)*w,tx+sin(a)*w*.6,ty-cos(a)*w*.6,x+sin(a)*w,y-cos(a)*w]);c.fill();
      c.strokeStyle='rgba(230,255,255,.6)';c.lineWidth=.8*s;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke()}
    c.save();c.globalCompositeOperation='lighter';glow(c,x,y,60*s,'#5ad8ff',.4);c.restore();data.cry.push([x,y,s])}
  [[-1,1.3,.3],[1,1.6,.55],[-1,2.6,.75],[1,3.4,.2],[-1,5,.45],[1,7,.7],[-1,9,.25]].forEach(function(q){var X=q[0]*XW*lerp(1,.9,q[2]),pt=p(X,GY-HH*q[2],q[1]);cluster(pt[0],pt[1],u*1.3/q[1],q[0]<0?-.3:PI+.3)});
  // a cart on the rails, loaded with crystal
  var cb=p(0,GY,1.7),cw=S*.17/1.7,ch=cw*.45;c.fillStyle='#3a3a44';poly(c,[cb[0]-cw/2,cb[1]-ch*1.25,cb[0]+cw/2,cb[1]-ch*1.25,cb[0]+cw*.42,cb[1]-ch*.3,cb[0]-cw*.42,cb[1]-ch*.3]);c.fill();
  c.fillStyle='#5a5a66';c.fillRect(cb[0]-cw/2,cb[1]-ch*1.3,cw,ch*.12);c.fillStyle='#16161c';[-.28,.28].forEach(function(k){c.beginPath();c.arc(cb[0]+cw*k,cb[1]-ch*.2,ch*.2,0,PI*2);c.fill()});
  cluster(cb[0],cb[1]-ch*1.3,u*.9,-PI/2);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,3,6,0)'],[1,'rgba(2,3,6,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function mineDyn(g,W,H,t,o,d){if(!d||!d.cry)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.cry.forEach(function(q,i){var f=.7+.3*sin(t*1.3+i*1.7);glow(g,q[0],q[1],40*q[2]*f,'#7ae8ff',.25*f)});
  d.lamps.forEach(function(l,i){var f=.85+.15*sin(t*7+i*3)*sin(t*2.3+i);glow(g,l[0],l[1],50*u*l[2]*f,'#ffc070',.2*f)});g.restore()}
BG.mine={st:mineSt,dyn:mineDyn};

/* ---------- SWAMP: dead trees in moonlit fog over black water ---------- */
function deadTree(c,R,x,y,h,w,col,u){function br(x0,y0,a,L,lw,dep){var x1=x0+cos(a)*L,y1=y0+sin(a)*L,mx=(x0+x1)/2+(R()-.5)*L*.25,my=(y0+y1)/2+(R()-.5)*L*.15;
    c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();
    if(dep<=0||lw<.6)return;var n=2+(R()<.4?1:0);for(var i=0;i<n;i++)br(x1,y1,a+(R()-.5)*1.3+(i-(n-1)/2)*.45,L*(.55+R()*.25),lw*.62,dep-1)}
  c.fillStyle=col;poly(c,[x-w*1.6,y,x-w*.5,y-h*.08,x-w*.45,y-h*.55,x+w*.45,y-h*.55,x+w*.5,y-h*.08,x+w*1.7,y]);c.fill();
  br(x,y-h*.5,-PI/2+(R()-.5)*.3,h*.5,w*.9,5);for(var k=0;k<2;k++)br(x,y-h*(.35+R()*.2),-PI/2+(k?1:-1)*(.6+R()*.5),h*.32,w*.5,4)}
function swampSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.52:.56),S=max(W,H),mx=W*(port?.62:.7),my=H*(port?.16:.14),data={fl:[],ripple:[]};
  c.fillStyle='#050a08';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#030806','#0e1e18','#2a4038',u);
  c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.5,'#a8d0b8',.25);glow(c,mx,my,S*.12,'#e8fff0',.4);c.restore();
  c.fillStyle='#eef8ec';c.beginPath();c.arc(mx,my,22*u,0,PI*2);c.fill();c.fillStyle='rgba(180,200,180,.35)';[[-6,-4,5],[5,6,4],[8,-8,3]].forEach(function(q){c.beginPath();c.arc(mx+q[0]*u,my+q[1]*u,q[2]*u,0,PI*2);c.fill()});
  clouds(c,W,H,my-H*.05,hz*.8,R,'#1a2a24','#c8e0d0',u,6);
  // water
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#2a3a34'],[.15,'#14201c'],[1,'#060a08']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,hz,0,H,[[0,'rgba(220,255,230,.35)'],[1,'rgba(220,255,230,0)']]);for(var i=0;i<60;i++){var y=hz+Math.pow(R(),1.5)*(H-hz)*.6,w=(6+(y-hz)/H*80)*u*(.4+R()*.8);c.globalAlpha=.3+R()*.7;c.fillRect(mx-w/2+(R()-.5)*(y-hz)*.25,y,w,max(1,u*.9))}c.globalAlpha=1;c.restore();
  // layers of trees fading into the fog, far to near
  for(var L=0;L<5;L++){var f=L/4,col=mixc('#3a524a','#050806',f*.92),yb=hz+H*.015*L,n=port?3:5;
    for(var k=0;k<n+(4-L);k++){var x=R()*W*1.1-W*.05,h=H*(.2+f*.55)*(.7+R()*.5);deadTree(c,R,x,yb+(R()*H*.01),h,(3+f*12)*u*(.7+R()*.5),col,u)}
    c.fillStyle=rgba('#4a6a5a',.12*(1-f));c.fillRect(0,0,W,hz+H*.03*L);
    // low fog bank in front of each layer
    for(k=0;k<8;k++){var fx=R()*W,fy=yb+R()*6*u,fw=(80+R()*200)*u;var gr=c.createRadialGradient(fx,fy,0,fx,fy,fw);gr.addColorStop(0,rgba('#a8c8b8',.16-.025*L));gr.addColorStop(1,rgba('#a8c8b8',0));c.fillStyle=gr;c.save();c.translate(fx,fy);c.scale(1,.22);c.translate(-fx,-fy);c.fillRect(fx-fw,fy-fw,fw*2,fw*2);c.restore()}}
  // reeds and cattails at the water's edge
  function reeds(x,y,s){for(var k=0;k<9;k++){var rx=x+(R()-.5)*30*s,h=(30+R()*50)*s,bend=(R()-.5)*14*s;c.strokeStyle=R()<.5?'#2a3a20':'#1a2614';c.lineWidth=1.4*s;c.beginPath();c.moveTo(rx,y);c.quadraticCurveTo(rx+bend*.3,y-h*.6,rx+bend,y-h);c.stroke();
    if(R()<.4){c.fillStyle='#3a2414';c.beginPath();c.ellipse(rx+bend*.9,y-h*.85,2.2*s,6*s,bend/h,0,PI*2);c.fill()}}}
  // lily pads on the water, smaller further off
  for(i=0;i<40;i++){var t=Math.pow(R(),1.4),y=lerp(hz+H*.04,H*.78,t),s=u*(.4+t*1.4),x=R()*W,r=(9+R()*8)*s;
    c.fillStyle=mixc('#2a5a2a','#0a140c',(1-t)*.6);c.beginPath();c.ellipse(x,y,r,r*.32,0,.25,PI*2-.1);c.lineTo(x,y);c.fill();c.strokeStyle='rgba(150,200,140,.25)';c.lineWidth=.6*s;c.beginPath();c.ellipse(x,y,r,r*.32,0,PI,PI*2);c.stroke();
    if(R()<.12){c.fillStyle='#f0b8d8';for(var pe=0;pe<5;pe++){c.beginPath();c.ellipse(x+cos(pe*1.25)*2.5*s,y-2*s,2*s,4.5*s,pe*1.25-PI/2,0,PI*2);c.fill()}c.fillStyle='#ffe890';c.beginPath();c.arc(x,y-2.5*s,1.5*s,0,PI*2);c.fill()}
    if(R()<.15)data.ripple.push([x,y,s])}
  // the near bank: mud and roots where the fight happens
  var by=H*(port?.8:.8);c.fillStyle=vg(c,0,by-H*.03,0,H,[[0,'#2a2a1a'],[.3,'#1a1a10'],[1,'#080806']]);c.beginPath();c.moveTo(0,by+H*.02);
  for(var x=0;x<=W;x+=W/16)c.lineTo(x,by+sin(x/W*7)*H*.012+(R()-.5)*H*.01);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  c.strokeStyle='rgba(200,230,190,.18)';c.lineWidth=1.2*u;c.beginPath();for(x=0;x<=W;x+=W/16)c.lineTo(x,by+sin(x/W*7)*H*.012-1*u);c.stroke();
  for(i=0;i<6;i++)reeds(R()*W,by+H*.01,u*(1+R()*.6));
  // two big dead trees framing the scene
  deadTree(c,R,W*(port?-.02:.06),H*.96,H*(port?.95:1.05),20*u,'#060806',u);deadTree(c,R,W*(port?1.02:.95),H*.98,H*(port?.85:.95),17*u,'#060806',u);
  // hanging moss on the near trees
  for(i=0;i<14;i++){var mxx=R()<.5?R()*W*.22:W-R()*W*.22,myy=R()*H*.35+H*.05,ml=(20+R()*60)*u;c.strokeStyle='rgba(40,60,40,.7)';c.lineWidth=1.5*u;c.beginPath();c.moveTo(mxx,myy);c.quadraticCurveTo(mxx+4*u,myy+ml*.5,mxx-2*u,myy+ml);c.stroke()}
  for(i=0;i<26;i++)data.fl.push([R()*W,lerp(hz-H*.15,H*.85,R()),R()*7]);
  c.fillStyle=vg(c,0,H*.86,0,H,[[0,'rgba(2,4,2,0)'],[1,'rgba(2,4,2,.5)']]);c.fillRect(0,H*.86,W,H*.14);
  return data}
function swampDyn(g,W,H,t,o,d){if(!d||!d.fl)return;var u=min(W,H)/400;g.save();
  d.ripple.forEach(function(q,i){var k=((t*.35+i*.37)%1);g.strokeStyle='rgba(200,240,210,'+.25*(1-k)+')';g.lineWidth=.8*u;g.beginPath();g.ellipse(q[0],q[1],(6+k*26)*q[2],(2+k*8)*q[2],0,0,PI*2);g.stroke()});
  g.globalCompositeOperation='lighter';d.fl.forEach(function(q,i){var x=q[0]+sin(t*.5+q[2])*20*u,y=q[1]+cos(t*.7+q[2]*1.3)*10*u,b=max(0,sin(t*2+q[2]*3));if(b>0){glow(g,x,y,10*u,'#d8ff90',.5*b);g.fillStyle='rgba(240,255,200,'+b+')';g.fillRect(x-u,y-u,2*u,2*u)}});g.restore()}
BG.swamp={st:swampSt,dyn:swampDyn};

/* ---------- BASIN: a canal basin ringed by houses, a whirlpool turning in it ---------- */
function basinSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.42:.4),S=max(W,H),wx=W*.5,wy=H*(port?.6:.585),wr=port?W*.46:min(W*.42,H*.38),data={wx:wx,wy:wy,wr:wr,lamps:[],qy:H*.8-36*u};
  c.fillStyle='#06080e';c.fillRect(0,0,W,H);
  sky(c,W,H,hz,R,'#04060e','#121e34','#2a3a54',u);clouds(c,W,H,H*.02,hz*.7,R,'#1a2438','#6a88b0',u,9);
  // houses on the far quay
  var x=-20*u;while(x<W+20*u){var bw=(34+R()*40)*u,bh=(50+R()*70)*u*(port?1.2:1),col=['#2a2a3e','#34303e','#262c3a','#3a3444'][floor(R()*4)];
    c.fillStyle=col;c.fillRect(x,hz-bh,bw,bh);c.fillStyle='#14141e';poly(c,[x-3*u,hz-bh,x+bw/2,hz-bh-(14+R()*16)*u,x+bw+3*u,hz-bh]);c.fill();
    if(R()<.5){c.fillStyle='#1a1820';c.fillRect(x+bw*.7,hz-bh-22*u,6*u,16*u)}
    for(var fl=0;fl<3;fl++)for(var k=0;k<3;k++){var wx2=x+bw*(.15+k*.27),wy2=hz-bh+bh*(.18+fl*.28);if(wy2>hz-8*u)continue;var lit=R()<.45;c.fillStyle=lit?(R()<.5?'#ffcc78':'#ffe0a0'):'#12121c';c.fillRect(wx2,wy2,bw*.14,bh*.14);
      if(lit){c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,hz,0,hz+H*.25,[[0,'rgba(255,200,120,.28)'],[1,'rgba(255,200,120,0)']]);c.fillRect(wx2,hz+(hz-wy2)*.15,bw*.14,H*.25);c.restore()}}
    x+=bw+R()*2*u}
  // far quay wall
  c.fillStyle='#1a1c26';c.fillRect(0,hz,W,H*.025);c.fillStyle='rgba(160,180,220,.25)';c.fillRect(0,hz,W,1.2*u);
  // the water of the basin
  c.fillStyle=vg(c,0,hz+H*.025,0,H,[[0,'#1a2a40'],[.4,'#0e1a2c'],[1,'#060a14']]);c.fillRect(0,hz+H*.025,W,H);
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<60;i++){var yy=lerp(hz+H*.03,H*.8,Math.pow(R(),1.3)),ww=(20+R()*80)*u;c.fillStyle='rgba(150,190,240,'+(.04+R()*.07)+')';c.fillRect(R()*W,yy,ww,max(1,u*.8))}c.restore();
  // two small boats tied up along the far quay
  [W*(port?.18:.12),W*(port?.8:.86)].forEach(function(bx,i){var by=hz+H*.06,bw=(port?50:70)*u;c.fillStyle='#2a1e18';poly(c,[bx-bw/2,by-6*u,bx+bw/2,by-8*u,bx+bw*.38,by+4*u,bx-bw*.4,by+4*u]);c.fill();c.fillStyle='rgba(255,210,150,.25)';c.fillRect(bx-bw/2,by-7*u,bw,1.2*u);
    c.fillStyle='rgba(10,10,20,.4)';c.beginPath();c.ellipse(bx,by+7*u,bw*.55,4*u,0,0,PI*2);c.fill();c.strokeStyle='#1a1410';c.lineWidth=1.5*u;c.beginPath();c.moveTo(bx+(i?-1:1)*bw*.1,by-7*u);c.lineTo(bx+(i?-1:1)*bw*.1,by-50*u);c.stroke()});
  // the whirlpool: a sunken funnel of dark water with foam rings
  var fl2=.32;for(i=8;i>=0;i--){var r=wr*(i+1)/9;c.fillStyle=mixc('#04060c','#1e3248',i/8);c.beginPath();c.ellipse(wx,wy+(1-i/8)*wr*.06,r,r*fl2,0,0,PI*2);c.fill()}
  c.save();c.globalCompositeOperation='screen';glow(c,wx,wy+wr*.05,wr*.25,'#6ae0ff',.35);c.restore();
  for(i=0;i<4;i++){c.strokeStyle='rgba(210,240,255,'+(.12+i*.05)+')';c.lineWidth=(1+i*.4)*u;var r=wr*(.35+i*.2);c.beginPath();c.ellipse(wx,wy+(1-r/wr)*wr*.05,r,r*fl2,0,R()*2,R()*2+4);c.stroke()}
  // the near quay: stone coping, iron rail and gas lamps
  var qy=H*(port?.8:.8);c.fillStyle=vg(c,0,qy,0,H,[[0,'#4a4a56'],[.06,'#3a3a46'],[.1,'#24242e'],[1,'#121218']]);c.fillRect(0,qy,W,H-qy);
  var sw=40*u;for(x=0;x<W;x+=sw){c.fillStyle=R()<.5?'#55555f':'#4a4a54';c.fillRect(x+1,qy,sw-2,H*.02);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=u;c.beginPath();c.moveTo(x,qy);c.lineTo(x,qy+H*.02);c.stroke()}
  for(var row=0;row<6;row++){var ry=qy+H*.03+row*H*.035,off=(row%2)*sw*.5;for(x=-off;x<W;x+=sw*1.4){c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=u;c.strokeRect(x,ry,sw*1.4,H*.035)}}
  c.fillStyle='rgba(180,200,240,.3)';c.fillRect(0,qy,W,1.2*u);
  for(x=W*.04;x<W;x+=W/(port?4:9)){c.fillStyle='#14141c';c.fillRect(x-2*u,qy-34*u,4*u,34*u);c.beginPath();c.arc(x,qy-35*u,3*u,0,PI*2);c.fill()}
  c.strokeStyle='#14141c';c.lineWidth=2.5*u;[22,32].forEach(function(o){c.beginPath();c.moveTo(0,qy-o*u);c.lineTo(W,qy-o*u);c.stroke()});
  [port?W*.12:W*.18,port?W*.88:W*.82].forEach(function(lx){var ty=qy-H*(port?.24:.32);c.fillStyle='#0e0e16';c.fillRect(lx-3*u,ty,6*u,qy-ty);c.fillRect(lx-8*u,qy-6*u,16*u,6*u);c.fillStyle='#ffe6b0';poly(c,[lx-7*u,ty-18*u,lx+7*u,ty-18*u,lx+5*u,ty,lx-5*u,ty]);c.fill();c.fillStyle='#0e0e16';poly(c,[lx-10*u,ty-18*u,lx+10*u,ty-18*u,lx,ty-27*u]);c.fill();
    c.save();c.globalCompositeOperation='lighter';glow(c,lx,ty-9*u,90*u,'#ffb860',.55);c.fillStyle=vg(c,0,qy,0,H,[[0,'rgba(255,190,110,.2)'],[1,'rgba(255,190,110,0)']]);c.fillRect(lx-40*u,qy,80*u,H-qy);c.restore();data.lamps.push([lx,ty-9*u])});
  c.fillStyle=vg(c,0,H*.88,0,H,[[0,'rgba(2,2,4,0)'],[1,'rgba(2,2,4,.5)']]);c.fillRect(0,H*.88,W,H*.12);
  return data}
function basinDyn(g,W,H,t,o,d){if(!d||!d.wr)return;var u=min(W,H)/400,fl=.32;g.save();g.beginPath();g.rect(0,0,W,d.qy);g.clip();
  for(var a=0;a<7;a++){g.strokeStyle='rgba(200,240,255,'+(.14+.06*(a%2))+')';g.lineWidth=(1.2+(a%3)*.5)*u;g.beginPath();
    for(var k=0;k<=40;k++){var f=k/40,r=d.wr*(1-f*.9),ang=a/7*PI*2+t*.9+f*5.5;var x=d.wx+cos(ang)*r,y=d.wy+sin(ang)*r*fl+(1-r/d.wr)*d.wr*.05;if(k)g.lineTo(x,y);else g.moveTo(x,y)}g.stroke()}
  g.globalCompositeOperation='lighter';for(var i=0;i<24;i++){var f=((t*.15+i/24)%1),ang=i*2.4+t*(1+f*3),r=d.wr*(1-f)*.95;glow(g,d.wx+cos(ang)*r,d.wy+sin(ang)*r*fl,4*u,'#c0f0ff',.5*(1-f))}
  glow(g,d.wx,d.wy+d.wr*.05,d.wr*.18*(.9+.1*sin(t*2)),'#6ae0ff',.25);g.restore();g.save();g.globalCompositeOperation='lighter';
  d.lamps.forEach(function(l,i){var f=.85+.15*sin(t*5+i)*sin(t*1.7);glow(g,l[0],l[1],40*u*f,'#ffd080',.2*f)});g.restore()}
BG.basin={st:basinSt,dyn:basinDyn};

/* ---------- FOREST: pines in blue moonlight, a path, eyes in the dark ---------- */
function pine(c,x,y,h,w,col,R,rim){var tiers=6;c.fillStyle=col;c.fillRect(x-w*.04,y-h*.15,w*.08,h*.15);
  for(var i=0;i<tiers;i++){var f=i/tiers,ty=y-h*.12-f*h*.82,tw=w*(1-f*.8)*(.9+R()*.2),th=h*.26;
    c.beginPath();c.moveTo(x,ty-th);c.lineTo(x+tw*.5,ty);c.lineTo(x+tw*.2,ty-th*.08);c.lineTo(x+tw*.35,ty+th*.05);c.lineTo(x-tw*.35,ty+th*.05);c.lineTo(x-tw*.2,ty-th*.08);c.lineTo(x-tw*.5,ty);c.closePath();c.fill();
    if(rim){c.fillStyle=rim;c.beginPath();c.moveTo(x,ty-th);c.lineTo(x-tw*.5,ty);c.lineTo(x-tw*.2,ty-th*.08);c.lineTo(x-tw*.35,ty+th*.05);c.lineTo(x-tw*.05,ty+th*.05);c.closePath();c.fill();c.fillStyle=col}}}
function forestSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.56:.6),S=max(W,H),mx=W*(port?.5:.52),my=H*(port?.13:.12),data={eyes:[],fl:[]};
  c.fillStyle='#04070c';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#020408','#0a1424','#1a2c44',u);
  for(var i=0;i<W*H/5000;i++){c.fillStyle='rgba(220,230,255,'+(.2+R()*.6)+')';c.fillRect(R()*W,R()*hz*.8,u*.8,u*.8)}
  c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.45,'#9ab8e0',.3);c.restore();c.fillStyle='#f4f6ff';c.beginPath();c.arc(mx,my,20*u,0,PI*2);c.fill();
  c.fillStyle='rgba(160,170,200,.35)';[[-5,-4,4],[6,5,5],[-2,8,3]].forEach(function(q){c.beginPath();c.arc(mx+q[0]*u,my+q[1]*u,q[2]*u,0,PI*2);c.fill()});
  clouds(c,W,H,my-H*.04,hz*.6,R,'#14203a','#9ab0d8',u,6);
  // ground
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#16222e'],[.3,'#0e1820'],[1,'#05080c']]);c.fillRect(0,hz,W,H-hz);
  // pine ridges, far to near, the path winding between them
  var px=W*.5;
  for(var L=0;L<6;L++){var f=L/5,col=mixc('#2e4660','#03060a',f*.92),yb=hz+H*.06*f*f*(port?1.6:1.2),hb=H*(.14+f*.6);
    var x=-40*u+R()*40*u;while(x<W+40*u){var h=hb*(.6+R()*.6),w=h*(.38+R()*.12);
      var dpath=abs(x-px)/(W*.5);if(!(L>=3&&dpath<.12+f*.2))pine(c,x,yb+R()*H*.01,h,w,col,R,rgba('#9ab8e0',.1+.08*(1-f)));x+=w*(.45+R()*.5)}
    // moonlit edge on the far ridges, mist between them
    if(L<4){for(var k=0;k<6;k++){var fx=R()*W,fy=yb+R()*4*u,fw=(90+R()*220)*u,gr=c.createRadialGradient(fx,fy,0,fx,fy,fw);gr.addColorStop(0,rgba('#8aa8d0',.14-.025*L));gr.addColorStop(1,rgba('#8aa8d0',0));c.save();c.translate(fx,fy);c.scale(1,.2);c.translate(-fx,-fy);c.fillStyle=gr;c.fillRect(fx-fw,fy-fw,fw*2,fw*2);c.restore()}}
    // eyes watching from between the middle trees
    if(L===3||L===4){for(k=0;k<(port?1:2);k++){var ex=R()<.5?R()*W*.35:W-R()*W*.35,ey=yb-hb*(.1+R()*.15);data.eyes.push([ex,ey,u*(.8+f*.6),R()*9])}}}
  // the path: pale earth running into the trees
  var p0=H*(port?.79:.78);c.fillStyle=vg(c,0,hz,0,H,[[0,'rgba(90,110,130,.1)'],[1,'rgba(90,110,130,.32)']]);poly(c,[px-6*u,hz+H*.08,px+6*u,hz+H*.08,px+W*.32,H,px-W*.32,H]);c.fill();
  // moonbeams through the trees
  if(0){for(i=0;i<4;i++){var bx=mx+(i-1)*W*.15,bw=(20+R()*40)*u;c.fillStyle=vg(c,0,0,0,H,[[0,'rgba(170,200,240,.035)'],[1,'rgba(170,200,240,0)']]);poly(c,[bx,0,bx+bw,0,bx+bw+W*.25,H,bx+W*.25-bw*.5,H]);c.fill()}}
  // near ground: grass tufts and ferns
  for(i=0;i<70;i++){var gx=R()*W,gy=lerp(p0,H,R()),s=u*(1+R()*1.5);c.strokeStyle=R()<.5?'#1a2a24':'#0e1814';c.lineWidth=1.1*s;for(var b=0;b<5;b++){c.beginPath();c.moveTo(gx,gy);c.quadraticCurveTo(gx+(b-2)*2*s,gy-6*s,gx+(b-2)*4*s,gy-(8+R()*8)*s);c.stroke()}}
  // two big near trunks framing the view
  [[port?-.05:.03,26],[port?1.04:.97,30]].forEach(function(q){var tx=W*q[0],tw=q[1]*u;c.fillStyle=vg(c,tx-tw,0,tx+tw,0,[[0,'#020306'],[.6,'#0a1018'],[1,'#020306']]);c.fillRect(tx-tw,0,tw*2,H);
    c.strokeStyle='rgba(140,170,210,.18)';c.lineWidth=1.5*u;c.beginPath();c.moveTo(tx-tw*.6,0);c.lineTo(tx-tw*.6,H);c.stroke()});
  for(i=0;i<22;i++)data.fl.push([R()*W,lerp(hz-H*.08,H*.85,R()),R()*7]);
  c.fillStyle=vg(c,0,H*.86,0,H,[[0,'rgba(1,2,4,0)'],[1,'rgba(1,2,4,.55)']]);c.fillRect(0,H*.86,W,H*.14);
  return data}
function forestDyn(g,W,H,t,o,d){if(!d||!d.eyes)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.eyes.forEach(function(e){var bl=(t*.4+e[3])%4,open=bl<3.85?1:0;if(open){[-1,1].forEach(function(s){glow(g,e[0]+s*4*e[2],e[1],8*e[2],'#ffd040',.6);g.fillStyle='#fff0a0';g.beginPath();g.ellipse(e[0]+s*4*e[2],e[1],1.6*e[2],1*e[2],0,0,PI*2);g.fill()})}});
  d.fl.forEach(function(q){var x=q[0]+sin(t*.4+q[2])*18*u,y=q[1]+cos(t*.6+q[2]*1.3)*9*u,b=max(0,sin(t*1.8+q[2]*3));if(b>0){glow(g,x,y,9*u,'#c8ff90',.45*b);g.fillStyle='rgba(240,255,200,'+b+')';g.fillRect(x-u*.8,y-u*.8,1.6*u,1.6*u)}});g.restore()}
BG.forest={st:forestSt,dyn:forestDyn};

/* ---------- COURT: a plaza before a columned hall, a beam of light from its tower ---------- */
function courtSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.52)},S=max(W,H*.9),GY=H*.5,DM=8,data={lamps:[],beam:null};
  c.fillStyle='#2a2018';c.fillRect(0,0,W,H);
  sky(c,W,H,V.y+2,R,'#3a4a6a','#c8a888','#f8dcb0',u);clouds(c,W,H,H*.03,V.y*.7,R,'#a88a80','#fff0d8',u,8);
  // factory chimneys far off on both sides, smoke leaning
  for(var i=0;i<10;i++){var x=R()<.5?R()*W*.3:W-R()*W*.3,h=(40+R()*60)*u;c.fillStyle='rgba(110,96,96,.6)';c.fillRect(x,V.y-h,6*u,h);for(var k=0;k<5;k++){c.fillStyle='rgba(150,140,140,'+(.2-k*.03)+')';c.beginPath();c.arc(x+3*u+k*10*u,V.y-h-k*8*u,(6+k*4)*u,0,PI*2);c.fill()}}
  c.fillStyle='rgba(140,120,110,.7)';for(x=0;x<W;x+=(20+R()*30)*u){var h=(8+R()*24)*u;c.fillRect(x,V.y-h,(18+R()*20)*u,h)}
  // plaza paving in perspective
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#b8a890'],[.4,'#9a8a74'],[1,'#5a4e42']]);c.fillRect(0,V.y,W,H-V.y);
  for(var d=1;d<DM*2;d*=1.1){var a=P(V,-S*3,GY,d),b=P(V,S*3,GY,d);c.strokeStyle='rgba(60,48,36,'+(.3/sqrtD(d))+')';c.lineWidth=max(.4,1.2*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(var X=-S*3;X<=S*3;X+=S*.12){var a=P(V,X,GY,.8),b=P(V,X,GY,DM*2);c.strokeStyle='rgba(60,48,36,.2)';c.lineWidth=.8*u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(i=0;i<60;i++){var d=1+R()*DM,X=(R()-.5)*S*2,q=P(V,X,GY,d);c.fillStyle=rgba(R()<.5?'#d8c8a8':'#6a5a48',.1);c.fillRect(q[0],q[1],S*.1/d,S*.02/d)}
  // the hall: steps, columns, pediment and a clock tower
  var hd=port?3.2:4.4,hw=S*.62,hb=P(V,0,GY,hd),sc=1/hd,top=hb[1]-H*(port?1.5:1.3)*sc*2.2;
  var hx0=hb[0]-hw*sc*1.6,hx1=hb[0]+hw*sc*1.6,colTop=hb[1]-S*.55*sc,pedTop=colTop-S*.16*sc;
  // wings
  [[-1],[1]].forEach(function(q){var s=q[0],x0=s<0?hx0-hw*sc*.9:hx1,x1=s<0?hx0:hx1+hw*sc*.9,wt=hb[1]-S*.42*sc;c.fillStyle='#d8ccb8';c.fillRect(x0,wt,x1-x0,hb[1]-wt);c.fillStyle='#c0b29c';c.fillRect(x0,wt,x1-x0,S*.03*sc);
    for(var r=0;r<2;r++)for(var k=0;k<4;k++){var wx=x0+(k+.3)/4*(x1-x0),wy=wt+S*(.08+r*.15)*sc;c.fillStyle='#4a4048';c.fillRect(wx,wy,(x1-x0)/4*.4,S*.09*sc);c.fillStyle='rgba(255,230,180,.25)';c.fillRect(wx,wy,(x1-x0)/4*.4,S*.02*sc)}});
  // tower
  var tw=S*.16*sc,tt=pedTop-S*(port?.75:.5)*sc;c.fillStyle=vg(c,hb[0]-tw,0,hb[0]+tw,0,[[0,'#c8bca8'],[.6,'#e8dcc8'],[1,'#a89c88']]);c.fillRect(hb[0]-tw/2,tt,tw,pedTop-tt);
  c.fillStyle='#8a7a68';poly(c,[hb[0]-tw*.65,tt,hb[0]+tw*.65,tt,hb[0],tt-S*.22*sc]);c.fill();c.fillStyle='#f8f0e0';c.beginPath();c.arc(hb[0],tt+tw*.7,tw*.3,0,PI*2);c.fill();c.strokeStyle='#3a3028';c.lineWidth=1.5*u*sc*3;c.beginPath();c.moveTo(hb[0],tt+tw*.7);c.lineTo(hb[0],tt+tw*.48);c.moveTo(hb[0],tt+tw*.7);c.lineTo(hb[0]+tw*.15,tt+tw*.75);c.stroke();
  c.fillStyle='#ffe8b0';c.fillRect(hb[0]-tw*.2,tt+tw*1.2,tw*.4,tw*.6);data.beam=[hb[0],tt+tw*1.5,tw];
  // main body and pediment
  c.fillStyle='#e0d4c0';c.fillRect(hx0,colTop,hx1-hx0,hb[1]-colTop);c.fillStyle='#4a3e38';c.fillRect(hx0+(hx1-hx0)*.08,colTop+S*.05*sc,(hx1-hx0)*.84,hb[1]-colTop-S*.05*sc);
  c.fillStyle='#f0e6d4';poly(c,[hx0-S*.02*sc,colTop,hx1+S*.02*sc,colTop,hb[0],pedTop]);c.fill();c.fillStyle='#c8baa4';c.fillRect(hx0-S*.03*sc,colTop-S*.01*sc,hx1-hx0+S*.06*sc,S*.03*sc);
  c.fillStyle='#3a5a8a';c.beginPath();c.ellipse(hb[0],colTop-S*.06*sc,S*.05*sc,S*.025*sc,0,0,PI*2);c.fill();c.fillStyle='#f0e6d4';c.beginPath();c.arc(hb[0],colTop-S*.06*sc,S*.012*sc,0,PI*2);c.fill();
  // door glow and banners
  c.fillStyle='#ffd890';c.fillRect(hb[0]-S*.05*sc,hb[1]-S*.24*sc,S*.1*sc,S*.2*sc);c.save();c.globalCompositeOperation='screen';glow(c,hb[0],hb[1]-S*.12*sc,S*.25*sc,'#ffc870',.4);c.restore();
  var nc=8;for(k=0;k<nc;k++){var cx2=lerp(hx0+(hx1-hx0)*.06,hx1-(hx1-hx0)*.06,k/(nc-1)),cw=(hx1-hx0)/nc*.42;
    c.fillStyle=vg(c,cx2-cw/2,0,cx2+cw/2,0,[[0,'#a89c88'],[.35,'#f8f0e0'],[1,'#b0a490']]);c.fillRect(cx2-cw/2,colTop+S*.02*sc,cw,hb[1]-colTop-S*.05*sc);
    c.fillStyle='#d8ccb8';c.fillRect(cx2-cw*.65,colTop,cw*1.3,S*.02*sc);c.fillRect(cx2-cw*.65,hb[1]-S*.05*sc,cw*1.3,S*.02*sc);
    if(k%2===1&&k<nc-1){c.fillStyle='#2a4a7a';var bx=cx2+(hx1-hx0)/nc*.5;poly(c,[bx-cw*.5,colTop+S*.05*sc,bx+cw*.5,colTop+S*.05*sc,bx+cw*.5,colTop+S*.3*sc,bx,colTop+S*.26*sc,bx-cw*.5,colTop+S*.3*sc]);c.fill();c.fillStyle='#e8c860';c.fillRect(bx-cw*.12,colTop+S*.12*sc,cw*.24,cw*.24)}}
  for(k=0;k<5;k++){var sy=hb[1]-S*.05*sc+k*S*.012*sc*1.2,ex=S*.04*sc*k;c.fillStyle=k%2?'#c8bca8':'#ded2be';c.fillRect(hx0-S*.03*sc-ex,sy,hx1-hx0+S*.06*sc+ex*2,S*.014*sc)}
  // a statue on a plinth to one side, lamps along the plaza
  var st=P(V,-S*.42,GY,1.6),ss=1/1.6;c.fillStyle='#8a8070';c.fillRect(st[0]-30*u*ss,st[1]-60*u*ss,60*u*ss,60*u*ss);c.fillStyle='#6a6458';c.fillRect(st[0]-36*u*ss,st[1]-66*u*ss,72*u*ss,8*u*ss);
  c.fillStyle='#4a4a48';c.beginPath();c.ellipse(st[0],st[1]-100*u*ss,12*u*ss,30*u*ss,0,0,PI*2);c.fill();c.beginPath();c.arc(st[0],st[1]-140*u*ss,9*u*ss,0,PI*2);c.fill();c.fillRect(st[0]+6*u*ss,st[1]-150*u*ss,4*u*ss,40*u*ss);
  [-1,1].forEach(function(s){for(var d=1.2;d<DM;d*=1.5){var X=s*S*.55,b=P(V,X,GY,d),t=P(V,X,GY-H*.38,d),sz=1/d;c.strokeStyle='#2a2420';c.lineWidth=max(1,4*u*sz);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.stroke();
    c.fillStyle='#fff0c8';c.beginPath();c.arc(t[0],t[1]-6*u*sz,6*u*sz,0,PI*2);c.fill();c.save();c.globalCompositeOperation='screen';glow(c,t[0],t[1]-6*u*sz,40*u*sz,'#ffe0a0',.35);c.restore();data.lamps.push([t[0],t[1]-6*u*sz,sz])}});
  // long morning shadows across the plaza
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(40,30,20,0)'],[1,'rgba(40,30,20,.45)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function sqrtD(d){return Math.sqrt(d)}
function courtDyn(g,W,H,t,o,d){if(!d||!d.beam)return;var b=d.beam,f=.85+.15*sin(t*.8);g.save();g.globalCompositeOperation='lighter';
  var L=max(W,H)*1.2,a=-PI/2+sin(t*.25)*.35;var gr=g.createLinearGradient(b[0],b[1],b[0]+cos(a)*L,b[1]+sin(a)*L);gr.addColorStop(0,'rgba(255,240,200,'+.35*f+')');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;
  g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(b[0]+cos(a-.12)*L,b[1]+sin(a-.12)*L);g.lineTo(b[0]+cos(a+.12)*L,b[1]+sin(a+.12)*L);g.fill();glow(g,b[0],b[1],b[2]*3*f,'#fff0c8',.5);g.restore()}
BG.court={st:courtSt,dyn:courtDyn};

/* ---------- ARENA: a fortress yard in the rain, torches on the walls ---------- */
function arenaSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.5)},S=max(W,H*.9),GY=H*.55,XL=-S*.65,XR=S*.65,DM=4.5,WH=H*(port?.7:.6),data={torch:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0a0c12';c.fillRect(0,0,W,H);sky(c,W,H,V.y,R,'#04060a','#141a26','#262e3e',u);clouds(c,W,H,0,V.y*.8,R,'#1a2030','#4a5468',u,12);
  // yard floor: wet flagstones
  quad(c,p(XL,GY,.6),p(XR,GY,.6),p(XR,GY,DM),p(XL,GY,DM),vg(c,0,V.y,0,H,[[0,'#2a2e38'],[1,'#14161c']]));
  for(var r=0;r<30;r++){var d0=.6*Math.pow(DM/.6,r/30),d1=.6*Math.pow(DM/.6,(r+1)/30);for(var k=0;k<10;k++){var xa=lerp(XL,XR,(k+(r%2)*.5)/10),xb=min(XR,lerp(XL,XR,(k+1+(r%2)*.5)/10)),q0=p(xa,GY,d0),q1=p(xb,GY,d0),q2=p(xb,GY,d1),q3=p(xa,GY,d1),tn=R();
    c.fillStyle='rgba('+(44+tn*24|0)+','+(48+tn*24|0)+','+(58+tn*24|0)+',.7)';poly(c,[q0[0]+.5,q0[1]-.5,q1[0]-.5,q1[1]-.5,q2[0]-.3,q2[1]+.3,q3[0]+.3,q3[1]+.3]);c.fill()}}
  // walls: back and both sides, battlements on top
  function wallFace(a,b,cc,dd,col){quad(c,a,b,cc,dd,col)}
  var bk=[p(XL,GY,DM),p(XR,GY,DM),p(XR,GY-WH,DM),p(XL,GY-WH,DM)];wallFace(bk[0],bk[1],bk[2],bk[3],vg(c,0,bk[2][1],0,bk[0][1],[[0,'#3a3e4a'],[1,'#22242c']]));
  for(var y=0;y<1;y+=.08){var a=p(XL,GY-WH*y,DM),b=p(XR,GY-WH*y,DM);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=u*.8;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  [XL,XR].forEach(function(X){wallFace(p(X,GY,.6),p(X,GY,DM),p(X,GY-WH,DM),p(X,GY-WH,.6),vg(c,0,0,0,H,[[0,'#2e323e'],[1,'#181a20']]));
    for(var y=0;y<1;y+=.07){var a=p(X,GY-WH*y,.6),b=p(X,GY-WH*y,DM);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    for(var d=.6;d<DM;d+=.3){var m0=p(X,GY-WH,d),m1=p(X,GY-WH-H*.06,d),m2=p(X,GY-WH-H*.06,d+.15),m3=p(X,GY-WH,d+.15);quad(c,m0,m3,m2,m1,'#2a2e3a')}});
  for(var x=0;x<1;x+=.06){var m0=p(lerp(XL,XR,x),GY-WH,DM),m1=p(lerp(XL,XR,x+.03),GY-WH-H*.06,DM);c.fillStyle='#363a46';c.fillRect(m0[0],m1[1],m1[0]-m0[0],m0[1]-m1[1])}
  // gate in the back wall
  var g0=p(-S*.1,GY,DM),g1=p(S*.1,GY-H*.28,DM);c.fillStyle='#0a0a0e';c.fillRect(g0[0],g1[1],g1[0]-g0[0],g0[1]-g1[1]);c.beginPath();c.arc((g0[0]+g1[0])/2,g1[1],(g1[0]-g0[0])/2,PI,0);c.fill();
  c.strokeStyle='#2a2a30';c.lineWidth=1.5*u;for(var k=1;k<6;k++){var gx=lerp(g0[0],g1[0],k/6);c.beginPath();c.moveTo(gx,g1[1]-(g1[0]-g0[0])*.4);c.lineTo(gx,g0[1]);c.stroke()}
  // tower rising at the back right with a numeral and a flag
  var tb=p(XR*.75,GY,DM),tt=p(XR*.75,GY-WH*1.9,DM),tw=S*.22/DM*1.4;c.fillStyle=vg(c,tb[0]-tw/2,0,tb[0]+tw/2,0,[[0,'#2a2e3a'],[.5,'#4a4e5a'],[1,'#22242c']]);c.fillRect(tb[0]-tw/2,tt[1],tw,tb[1]-tt[1]);
  for(k=0;k<4;k++)c.fillRect(tb[0]-tw/2+k*tw/3.5,tt[1]-tw*.15,tw/7,tw*.15);c.fillStyle='#c8c0a8';c.font='bold '+(tw*.35)+'px serif';c.textAlign='center';c.fillText('IV',tb[0],tt[1]+tw*.6);
  c.strokeStyle='#14141a';c.lineWidth=1.5*u;c.beginPath();c.moveTo(tb[0],tt[1]-tw*.15);c.lineTo(tb[0],tt[1]-tw*.7);c.stroke();data.flag=[tb[0],tt[1]-tw*.7,tw*.5];
  c.fillStyle='#ffc070';c.fillRect(tb[0]-tw*.1,tt[1]+tw*1.1,tw*.2,tw*.3);
  // torches on the walls
  [[XL,1.2],[XL,2.4],[XR,1.2],[XR,2.4]].forEach(function(q){var t=p(q[0]*.99,GY-WH*.55,q[1]),s=1/q[1];c.fillStyle='#1a1410';c.fillRect(t[0]-3*u*s,t[1],6*u*s,18*u*s);data.torch.push([t[0],t[1]-4*u*s,s])});
  [-.5,.5].forEach(function(f){var t=p(S*f*.6,GY-H*.3,DM);data.torch.push([t[0],t[1],1/DM])});
  data.torch.forEach(function(q){c.save();c.globalCompositeOperation='lighter';glow(c,q[0],q[1],120*u*q[2],'#ff9a40',.45);var fl=p(0,GY,1);c.restore();
    // reflection on the wet stones
    c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,V.y,0,H,[[0,'rgba(255,150,70,0)'],[.5,'rgba(255,150,70,.12)'],[1,'rgba(255,150,70,0)']]);var rw=40*u*q[2];c.fillStyle=vg(c,q[0]-rw,0,q[0]+rw,0,[[0,'rgba(255,150,70,0)'],[.5,'rgba(255,150,70,.14)'],[1,'rgba(255,150,70,0)']]);c.fillRect(q[0]-rw,GY*q[2]+V.y,rw*2,H*.3*q[2]);c.restore()});
  // puddles, a drain grate and a weapon rack
  for(var i=0;i<9;i++){var d=.8+R()*3,X=(R()-.5)*S*1.1,q=p(X,GY,d),rw=(40+R()*60)*u/d;c.fillStyle='rgba(120,140,170,.08)';c.beginPath();c.ellipse(q[0],q[1],rw,rw*.18,0,0,PI*2);c.fill();c.strokeStyle='rgba(200,210,230,.1)';c.lineWidth=.8*u;c.stroke()}
  var dg=p(S*.05,GY,1.6);c.fillStyle='#0c0c10';c.beginPath();c.ellipse(dg[0],dg[1],30*u,8*u,0,0,PI*2);c.fill();c.strokeStyle='#3a3e48';c.lineWidth=1.2*u;for(k=-3;k<=3;k++){c.beginPath();c.moveTo(dg[0]+k*7*u,dg[1]-7*u);c.lineTo(dg[0]+k*7*u,dg[1]+7*u);c.stroke()}
  var wr=p(XL*.9,GY,1.5),ws=1/1.5;c.fillStyle='#3a2818';c.fillRect(wr[0],wr[1]-70*u*ws,90*u*ws,5*u*ws);c.fillRect(wr[0],wr[1]-30*u*ws,90*u*ws,5*u*ws);c.fillRect(wr[0],wr[1]-75*u*ws,5*u*ws,75*u*ws);c.fillRect(wr[0]+85*u*ws,wr[1]-75*u*ws,5*u*ws,75*u*ws);
  c.strokeStyle='#8a8a96';c.lineWidth=2*u*ws;for(k=0;k<5;k++){var sx=wr[0]+(12+k*16)*u*ws;c.beginPath();c.moveTo(sx,wr[1]-95*u*ws);c.lineTo(sx+4*u*ws,wr[1]-5*u*ws);c.stroke()}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,3,6,0)'],[1,'rgba(2,3,6,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function arenaDyn(g,W,H,t,o,d){if(!d||!d.torch)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.torch.forEach(function(q,i){var f=.75+.25*sin(t*9+i*2)*sin(t*3.3+i);glow(g,q[0],q[1],40*u*q[2]*f,'#ffb050',.5*f);g.fillStyle='rgba(255,220,150,'+.85*f+')';g.beginPath();g.ellipse(q[0],q[1],4*u*q[2],9*u*q[2]*f,0,0,PI*2);g.fill()});
  g.globalCompositeOperation='source-over';var fl=d.flag;g.fillStyle='#8a1a1a';g.beginPath();g.moveTo(fl[0],fl[1]);for(var k=0;k<=8;k++){var x=fl[0]+k/8*fl[2]*1.6;g.lineTo(x,fl[1]+sin(t*4-k*.8)*fl[2]*.08*k/8)}for(k=8;k>=0;k--){var x=fl[0]+k/8*fl[2]*1.6;g.lineTo(x,fl[1]+fl[2]*.7+sin(t*4-k*.8)*fl[2]*.08*k/8)}g.fill();g.restore()}
BG.arena={st:arenaSt,dyn:arenaDyn};

/* ---------- ROOFTOP: on a flat roof above a sea of roofs at sunset ---------- */
function rooftopSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.46:.5),S=max(W,H),sx=W*(port?.3:.28),sy=hz-H*.04,data={birds:[],smoke:[],wash:[]};
  c.fillStyle='#2a1a1a';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#3a3a6a','#c88a8a','#ffd8a0',u);c.save();c.globalCompositeOperation='screen';glow(c,sx,sy,S*.6,'#ffb070',.5);c.restore();
  c.fillStyle='#fff4d8';c.beginPath();c.arc(sx,sy,24*u,0,PI*2);c.fill();clouds(c,W,H,H*.05,hz*.85,R,'#a87080','#ffe0b0',u,9);
  // the spire far off
  var spx=W*(port?.72:.66);c.fillStyle='#8a6a70';c.fillRect(spx-8*u,hz-H*.3,16*u,H*.3);poly(c,[spx-10*u,hz-H*.3,spx+10*u,hz-H*.3,spx,hz-H*.52]);c.fill();
  // layers of roofs, haze growing toward the horizon
  for(var L=0;L<5;L++){var f=L/4,base=hz+H*.06*f*f*(port?1.3:1.6)+H*.015*L,sz=(.45+f*1.0)*u,col=mixc('#c89090','#3a2628',f*.85),rcol=mixc('#b07a80','#2a1a1e',f*.85);
    var x=-30*u;while(x<W+30*u){var bw=(40+R()*50)*sz,bh=(20+R()*30)*sz,pk=(12+R()*20)*sz;c.fillStyle=col;c.fillRect(x,base-bh,bw,bh+H*.2);
      c.fillStyle=rcol;poly(c,[x-3*sz,base-bh,x+bw*.5,base-bh-pk,x+bw+3*sz,base-bh]);c.fill();c.fillStyle=rgba('#ffd0a0',.35*(1-f*.5));poly(c,[x-3*sz,base-bh,x+bw*.5,base-bh-pk,x+bw*.5,base-bh-pk+2*sz,x,base-bh+1*sz]);c.fill();
      for(var k=0;k<3;k++)for(var rr=0;rr<2;rr++)if(R()<.7){c.fillStyle=R()<.25?rgba('#ffd890',.75):mixc(col,'#000000',.3);c.fillRect(x+bw*(.14+k*.28),base-bh*(.8-rr*.4),bw*.12,bh*.18)}
      if(R()<.5){var cx2=x+bw*(.2+R()*.6),ch=(12+R()*14)*sz;c.fillStyle=mixc('#7a4a3a','#2a1a1e',f*.8);c.fillRect(cx2,base-bh-pk*.6-ch,6*sz,ch);if(R()<.35&&L>1)data.smoke.push([cx2+3*sz,base-bh-pk*.6-ch,sz])}
      x+=bw+R()*4*sz}
    c.fillStyle=rgba('#ffc8a0',.12*(1-f));c.fillRect(0,0,W,base)}
  // washing lines strung between near chimneys
  for(var i=0;i<2;i++){var x0=W*(i?.58:.06),x1=W*(i?.94:.4),y0=hz+H*(.1+i*.04),sag=H*.04;c.strokeStyle='#2a1a1a';c.lineWidth=1.2*u;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,y0+sag*2,x1,y0);c.stroke();
    for(var k=1;k<6;k++){var f=k/6,x=lerp(x0,x1,f),y=y0+sag*4*f*(1-f);data.wash.push([x,y,['#e8e0d0','#c86a6a','#6a8ac8','#e8c870','#8ac88a'][floor(R()*5)],(14+R()*8)*u,(18+R()*14)*u])}}
  // the roof we stand on: lead with seams, a low parapet and a skylight
  var ry=H*(port?.78:.76);c.fillStyle=vg(c,0,ry,0,H,[[0,'#5a4a50'],[.15,'#4a3c42'],[1,'#22181c']]);c.fillRect(0,ry,W,H-ry);
  for(var X=-S*2;X<S*2;X+=S*.09){c.strokeStyle='rgba(20,10,14,.35)';c.lineWidth=1.5*u;c.beginPath();c.moveTo(W*.5+X*.35,ry);c.lineTo(W*.5+X*1.4,H);c.stroke();c.strokeStyle='rgba(255,210,170,.12)';c.lineWidth=u;c.beginPath();c.moveTo(W*.5+X*.35+2*u,ry);c.lineTo(W*.5+X*1.4+2*u,H);c.stroke()}
  c.fillStyle='#6a5258';c.fillRect(0,ry-H*.025,W,H*.025);c.fillStyle='rgba(255,210,170,.35)';c.fillRect(0,ry-H*.025,W,1.5*u);
  var sk=W*(port?.75:.82);c.fillStyle='#3a2e34';poly(c,[sk-40*u,ry+H*.08,sk+40*u,ry+H*.08,sk+30*u,ry+H*.04,sk-30*u,ry+H*.04]);c.fill();c.fillStyle='rgba(255,220,160,.35)';poly(c,[sk-36*u,ry+H*.075,sk+36*u,ry+H*.075,sk+27*u,ry+H*.045,sk-27*u,ry+H*.045]);c.fill();
  // birds
  for(i=0;i<7;i++)data.birds.push([R()*W,H*(.08+R()*.25),R()*6,(.6+R()*.6)*u]);
  return data}
function rooftopDyn(g,W,H,t,o,d){if(!d||!d.birds)return;g.save();
  d.smoke.forEach(function(s,i){for(var k=0;k<4;k++){var q=((t*.1+k*.25+i*.17)%1);g.fillStyle='rgba(220,200,200,'+.18*(1-q)+')';g.beginPath();g.arc(s[0]+q*30*s[2],s[1]-q*50*s[2],(4+q*12)*s[2],0,PI*2);g.fill()}});
  d.wash.forEach(function(w,i){var sw=sin(t*2.2+i)*w[3]*.18;g.fillStyle=w[2];g.beginPath();g.moveTo(w[0]-w[3]/2,w[1]);g.lineTo(w[0]+w[3]/2,w[1]);g.lineTo(w[0]+w[3]/2+sw,w[1]+w[4]);g.lineTo(w[0]-w[3]/2+sw*.7,w[1]+w[4]*.95);g.fill();g.fillStyle='rgba(0,0,0,.15)';g.fillRect(w[0]-w[3]/2,w[1],w[3],w[4]*.12)});
  g.strokeStyle='#2a1a22';d.birds.forEach(function(b){var x=(b[0]+t*18*b[3]*3)%(W+40)-20,y=b[1]+sin(t+b[2])*6,fl=sin(t*8+b[2])*4*b[3];g.lineWidth=1.4*b[3];g.beginPath();g.moveTo(x-7*b[3],y-fl);g.quadraticCurveTo(x-3*b[3],y-2*b[3],x,y);g.quadraticCurveTo(x+3*b[3],y-2*b[3],x+7*b[3],y-fl);g.stroke()});g.restore()}
BG.rooftop={st:rooftopSt,dyn:rooftopDyn};

/* ---------- VOID: a throne of crystal on a ring of runes, out among the stars ---------- */
function voidSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,S=max(W,H),cx=W*.5,cy=H*(port?.72:.74),rx=min(W*.42,H*.5),ry=rx*.22,data={cx:cx,cy:cy,rx:rx,ry:ry,sh:[]};
  c.fillStyle=vg(c,0,0,0,H,[[0,'#06020e'],[.5,'#120624'],[1,'#08020e']]);c.fillRect(0,0,W,H);
  // nebula clouds
  for(var i=0;i<16;i++){var x=R()*W,y=R()*H*.8,r=(120+R()*260)*u,col=['#6a2aa8','#2a3aa8','#a82a8a','#3a1a6a'][floor(R()*4)],gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,.22));gr.addColorStop(1,rgba(col,0));c.fillStyle=gr;c.save();c.translate(x,y);c.rotate(R()*PI);c.scale(1,.45);c.translate(-x,-y);c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
  for(i=0;i<W*H/1800;i++){var s=R();c.fillStyle='rgba('+(220+R()*35|0)+','+(210+R()*45|0)+',255,'+(.3+s*.7)+')';c.fillRect(R()*W,R()*H,(s>.97?2:1)*u*.7,(s>.97?2:1)*u*.7)}
  // floating shards of rock, far and near
  for(i=0;i<9;i++){var x=R()*W,y=R()*H*.6,s=(6+R()*26)*u;c.fillStyle=mixc('#2a1a3e','#08040e',R()*.5);poly(c,[x-s,y,x-s*.3,y-s*.6,x+s*.8,y-s*.4,x+s,y+s*.1,x+s*.2,y+s*1.4]);c.fill();c.fillStyle='rgba(200,150,255,.3)';poly(c,[x-s,y,x-s*.3,y-s*.6,x+s*.8,y-s*.4,x+s*.6,y-s*.3,x-s*.3,y-s*.45]);c.fill();data.sh.push([x,y,s,R()*6])}
  // the platform: a stone disc with a rune ring and its underside
  c.fillStyle='#1a0e2a';c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,PI);c.lineTo(cx-rx*.5,cy+ry*3);c.lineTo(cx+rx*.3,cy+ry*4.5);c.lineTo(cx+rx*.7,cy+ry*2);c.closePath();c.fill();
  c.fillStyle=vg(c,0,cy-ry,0,cy+ry,[[0,'#3a2a5a'],[1,'#22163a']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,PI*2);c.fill();
  c.strokeStyle='rgba(200,150,255,.6)';c.lineWidth=2*u;c.beginPath();c.ellipse(cx,cy,rx*.92,ry*.92,0,0,PI*2);c.stroke();c.lineWidth=1*u;c.beginPath();c.ellipse(cx,cy,rx*.78,ry*.78,0,0,PI*2);c.stroke();
  // the throne and the crystals behind it
  var tb=cy-ry*.2,ts=rx*.22;
  for(i=0;i<11;i++){var k=i-5,h=ts*(2.2+(5-abs(k))*.55)*(.85+R()*.3),x=cx+k*ts*.28,w=ts*.18,lean=k*.05;var gr=c.createLinearGradient(x,tb,x,tb-h);gr.addColorStop(0,'#4a2a8a');gr.addColorStop(.6,'#b48aff');gr.addColorStop(1,'#f0e0ff');c.fillStyle=gr;
    poly(c,[x-w,tb,x-w*.7+lean*h,tb-h*.85,x+lean*h,tb-h,x+w*.7+lean*h,tb-h*.85,x+w,tb]);c.fill();c.fillStyle='rgba(255,240,255,.35)';poly(c,[x-w*.1,tb,x+lean*h,tb-h,x+w*.7+lean*h,tb-h*.85,x+w,tb]);c.fill()}
  c.fillStyle='#1a1028';poly(c,[cx-ts*.7,tb,cx+ts*.7,tb,cx+ts*.6,tb-ts*1.9,cx,tb-ts*2.5,cx-ts*.6,tb-ts*1.9]);c.fill();c.strokeStyle='rgba(200,150,255,.6)';c.lineWidth=1.5*u;c.stroke();
  c.fillStyle='#2a1a40';c.fillRect(cx-ts*.85,tb-ts*.75,ts*1.7,ts*.3);c.fillStyle='#d060ff';poly(c,[cx,tb-ts*1.8,cx+ts*.15,tb-ts*1.55,cx,tb-ts*1.3,cx-ts*.15,tb-ts*1.55]);c.fill();data.gem=[cx,tb-ts*1.55,ts];
  for(i=0;i<3;i++){c.fillStyle=i%2?'#2a1e42':'#34264e';c.fillRect(cx-ts*(1.2-i*.15),tb+i*ts*.12-ts*.05,ts*(2.4-i*.3),ts*.13)}
  c.save();c.globalCompositeOperation='screen';glow(c,cx,tb-ts*1.2,rx*1.1,'#a060ff',.35);c.restore();
  return data}
function voidDyn(g,W,H,t,o,d){if(!d||!d.gem)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  for(var i=0;i<24;i++){var a=i/24*PI*2+t*.25,x=d.cx+cos(a)*d.rx*.85,y=d.cy+sin(a)*d.ry*.85;g.fillStyle='rgba(220,170,255,'+(.4+.3*sin(t*2+i))+')';g.save();g.translate(x,y);g.scale(1,.35);g.fillRect(-3*u,-6*u,6*u,12*u);g.fillRect(-6*u,-1*u,12*u,2*u);g.restore()}
  var p2=.8+.2*sin(t*2.2);glow(g,d.gem[0],d.gem[1],d.gem[2]*2*p2,'#e080ff',.6*p2);
  for(i=0;i<20;i++){var q=((t*.12+i/20)%1),x=d.cx+sin(i*7.3)*d.rx*.8,y=d.cy-q*H*.5;g.fillStyle='rgba(230,200,255,'+(1-q)*.7+')';g.fillRect(x,y,1.6*u,1.6*u)}
  g.globalCompositeOperation='source-over';d.sh.forEach(function(s){var dy=sin(t*.6+s[3])*4*u;g.fillStyle='rgba(6,2,14,0)';g.fillRect(s[0],s[1]+dy,0,0)});g.restore()}
BG['void']={st:voidSt,dyn:voidDyn};

/* ---------- academy rooms: a helper for a box room seen from inside ---------- */
function roomBox(c,V,XL,XR,YF,YC,D0,D1,col){var p=function(X,Y,D){return P(V,X,Y,D)};
  quad(c,p(XL,YC,D1),p(XR,YC,D1),p(XR,YF,D1),p(XL,YF,D1),col.back);
  quad(c,p(XL,YF,D0),p(XR,YF,D0),p(XR,YF,D1),p(XL,YF,D1),col.floor);
  quad(c,p(XL,YC,D0),p(XR,YC,D0),p(XR,YC,D1),p(XL,YC,D1),col.ceil);
  quad(c,p(XL,YF,D0),p(XL,YF,D1),p(XL,YC,D1),p(XL,YC,D0),col.left);
  quad(c,p(XR,YF,D0),p(XR,YF,D1),p(XR,YC,D1),p(XR,YC,D0),col.right)}
function boxAt(c,V,x0,x1,y0,y1,d0,d1,top,front,side){var p=function(X,Y,D){return P(V,X,Y,D)};
  // side facing the middle
  var sx=(x0+x1)/2<0?x1:x0;quad(c,p(sx,y0,d0),p(sx,y0,d1),p(sx,y1,d1),p(sx,y1,d0),side);
  quad(c,p(x0,y1,d0),p(x1,y1,d0),p(x1,y1,d1),p(x0,y1,d1),top);quad(c,p(x0,y0,d0),p(x1,y0,d0),p(x1,y1,d0),p(x0,y1,d0),front)}

/* ---------- KACLASS: a classroom with tall windows and morning light ---------- */
function kaclassSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*(port?.56:.55),y:H*(port?.44:.42)},S=max(W,H*.9),XL=-S*.62,XR=S*.62,YF=H*(port?.5:.55),YC=-H*(port?.6:.7),D0=.5,D1=3.4,data={motes:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#2a2418';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#d8ccb0',floor:vg(c,0,V.y,0,H,[[0,'#6a4a2c'],[1,'#3a2614']]),ceil:'#b8ac94',left:vg(c,0,0,W*.4,0,[[0,'#a89c84'],[1,'#c8bca2']]),right:vg(c,W,0,W*.6,0,[[0,'#8a7e68'],[1,'#b8ac94']])});
  // floorboards running to the back wall
  for(var k=-12;k<=12;k++){var X=k/12*XR,a=p(X,YF,D0),b=p(X,YF,D1);c.strokeStyle='rgba(30,18,8,.4)';c.lineWidth=max(.5,1.2*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(var d=D0;d<D1;d+=.18){var a=p(XL,YF,d),b=p(XR,YF,d);c.strokeStyle='rgba(30,18,8,.15)';c.lineWidth=max(.4,.8*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // green wainscot on the back and right walls
  var wy=YF-H*.22;quad(c,p(XL,YF,D1),p(XR,YF,D1),p(XR,wy,D1),p(XL,wy,D1),'#4a6a4a');quad(c,p(XR,YF,D0),p(XR,YF,D1),p(XR,wy,D1),p(XR,wy,D0),'#3a5a3a');quad(c,p(XL,YF,D0),p(XL,YF,D1),p(XL,wy,D1),p(XL,wy,D0),'#4e6e4e');
  [[XL,1],[XR,1]].forEach(function(q){var a=p(q[0],wy,D0),b=p(q[0],wy,D1);c.strokeStyle='#5a3a1e';c.lineWidth=max(1,4*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  var a=p(XL,wy,D1),b=p(XR,wy,D1);c.strokeStyle='#5a3a1e';c.lineWidth=3*u/D1*2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  // tall windows on the left wall
  var wins=[];for(var i=0;i<3;i++){var d0=.8+i*.85,d1=d0+.5,y0=YF-H*.32,y1=YC+H*.12,q0=p(XL,y0,d0),q1=p(XL,y0,d1),q2=p(XL,y1,d1),q3=p(XL,y1,d0);
    quad(c,q0,q1,q2,q3,vg(c,0,q3[1],0,q0[1],[[0,'#e8f4ff'],[1,'#fff8e0']]));
    for(var m=1;m<3;m++){var s=m/3,t0=onFace(V,XL,d0,d1,y0,y1,s,0),t1=onFace(V,XL,d0,d1,y0,y1,s,1);c.strokeStyle='#6a5a44';c.lineWidth=max(1,3*u/d0);c.beginPath();c.moveTo(t0[0],t0[1]);c.lineTo(t1[0],t1[1]);c.stroke()}
    for(m=1;m<5;m++){var v=m/5,t0=onFace(V,XL,d0,d1,y0,y1,0,v),t1=onFace(V,XL,d0,d1,y0,y1,1,v);c.beginPath();c.moveTo(t0[0],t0[1]);c.lineTo(t1[0],t1[1]);c.stroke()}
    c.strokeStyle='#5a4a36';c.lineWidth=max(1.5,6*u/d0);poly(c,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]]);c.stroke();wins.push([d0,d1,y0,y1])}
  // sun falling through them onto the floor
  c.save();c.globalCompositeOperation='screen';wins.forEach(function(w){var sh=S*.55,f0=p(XL+sh*.35,YF,w[0]+.55),f1=p(XL+sh*.35,YF,w[1]+.55),f2=p(XL+sh,YF,w[1]+.85),f3=p(XL+sh,YF,w[0]+.85);quad(c,f0,f1,f2,f3,'rgba(255,230,170,.22)');
    var q0=p(XL,w[3],w[0]),q1=p(XL,w[3],w[1]);c.fillStyle=vg(c,q0[0],q0[1],f2[0],f2[1],[[0,'rgba(255,240,200,.16)'],[1,'rgba(255,240,200,0)']]);poly(c,[q0[0],q0[1],q1[0],q1[1],f1[0],f1[1],f2[0],f2[1],f3[0],f3[1],f0[0],f0[1]]);c.fill()});c.restore();
  // chalkboard, clock and map on the back wall
  var b0=p(-S*.3,YF-H*.5,D1),b1=p(S*.3,YF-H*.25,D1);c.fillStyle='#4a2e18';c.fillRect(b0[0]-4*u,b0[1]-4*u,b1[0]-b0[0]+8*u,b1[1]-b0[1]+8*u);c.fillStyle='#23362a';c.fillRect(b0[0],b0[1],b1[0]-b0[0],b1[1]-b0[1]);
  c.strokeStyle='rgba(230,240,230,.55)';c.lineWidth=1*u;var bw=b1[0]-b0[0],bh=b1[1]-b0[1];c.beginPath();c.arc(b0[0]+bw*.25,b0[1]+bh*.5,bh*.3,0,PI*2);c.stroke();c.beginPath();c.arc(b0[0]+bw*.25,b0[1]+bh*.5,bh*.12,0,PI*2);c.stroke();
  for(i=0;i<5;i++){c.beginPath();c.moveTo(b0[0]+bw*.5,b0[1]+bh*(.2+i*.14));c.lineTo(b0[0]+bw*(.6+R()*.3),b0[1]+bh*(.2+i*.14));c.stroke()}
  c.fillStyle='#6a4a2a';c.fillRect(b0[0],b1[1],bw,3*u);
  var ck=p(S*.42,YF-H*.55,D1);c.fillStyle='#f0e8d8';c.beginPath();c.arc(ck[0],ck[1],9*u,0,PI*2);c.fill();c.strokeStyle='#3a2a1a';c.lineWidth=1.5*u;c.stroke();c.beginPath();c.moveTo(ck[0],ck[1]);c.lineTo(ck[0],ck[1]-6*u);c.moveTo(ck[0],ck[1]);c.lineTo(ck[0]+4*u,ck[1]+2*u);c.stroke();
  // bookcase along the right wall
  shelfWall(c,V,XR,1.6,D1,YF-H*.02,YF-H*.55,R,u,4,true);
  // stove in the back corner, with a pipe
  var sv=p(XR*.82,YF,D1*.94),ss=1/(D1*.94);c.fillStyle='#1a1a1e';c.fillRect(sv[0]-18*u*ss*3,sv[1]-60*u*ss*3,36*u*ss*3,60*u*ss*3);c.fillStyle='#ff8a30';c.fillRect(sv[0]-8*u*ss*3,sv[1]-30*u*ss*3,16*u*ss*3,10*u*ss*3);
  c.fillStyle='#222';c.fillRect(sv[0]-3*u*ss*3,p(0,YC,D1)[1],6*u*ss*3,sv[1]-60*u*ss*3-p(0,YC,D1)[1]);c.save();c.globalCompositeOperation='lighter';glow(c,sv[0],sv[1]-25*u*ss*3,60*u*ss*3,'#ff8a30',.35);c.restore();data.stove=[sv[0],sv[1]-25*u*ss*3,ss*3];
  // teacher's desk and rows of pupils' desks
  boxAt(c,V,-S*.18,S*.18,YF,YF-H*.16,2.7,3.0,'#7a5432','#5a3a1e','#4a2e16');
  var cols=port?[-.32,.12]:[-.42,-.08,.26],rows=[1.1,1.5,1.95,2.4];
  for(var r=rows.length-1;r>=0;r--)cols.forEach(function(cx){var x0=S*cx,x1=x0+S*.22,d0=rows[r],d1=d0+.18,ty=YF-H*.14;
    // legs
    [[x0,d0],[x1,d0],[x0,d1],[x1,d1]].forEach(function(q){var a=p(q[0],YF,q[1]),b=p(q[0],ty,q[1]);c.strokeStyle='#2a1a0c';c.lineWidth=max(1,3*u/q[1]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
    boxAt(c,V,x0,x1,ty,ty-H*.015,d0,d1,'#8a6038','#5a3a1e','#4a2e16');
    // a slate and a book on the desk
    var sl=p(x0+S*.03,ty-H*.016,d0+.06),sl2=p(x0+S*.1,ty-H*.016,d0+.12);c.fillStyle='#2a3238';c.fillRect(sl[0],sl2[1],sl2[0]-sl[0],sl[1]-sl2[1]+1);
    // bench behind
    var bb0=p(x0,YF-H*.08,d1+.12),bb1=p(x1,YF-H*.08,d1+.12);c.strokeStyle='#4a2e16';c.lineWidth=max(1.5,7*u/(d1+.12));c.beginPath();c.moveTo(bb0[0],bb0[1]);c.lineTo(bb1[0],bb1[1]);c.stroke()});
  // two hanging lamps
  [1.3,2.3].forEach(function(d){var t=p(0,YC,d),l=p(0,YF-H*.62,d);c.strokeStyle='#2a2018';c.lineWidth=1*u;c.beginPath();c.moveTo(t[0],t[1]);c.lineTo(l[0],l[1]);c.stroke();c.fillStyle='#3a3020';poly(c,[l[0]-14*u/d,l[1]+6*u/d,l[0]+14*u/d,l[1]+6*u/d,l[0]+5*u/d,l[1]-4*u/d,l[0]-5*u/d,l[1]-4*u/d]);c.fill();
    c.save();c.globalCompositeOperation='lighter';glow(c,l[0],l[1]+8*u/d,60*u/d,'#ffd890',.35);c.restore()});
  for(i=0;i<40;i++)data.motes.push([R(),R(),R()*6]);data.win=wins.map(function(w){return [p(XL,w[3],w[0]),p(XL+S*.6,YF,w[1]+.7)]});
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(20,10,4,0)'],[1,'rgba(20,10,4,.45)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function kaclassDyn(g,W,H,t,o,d){if(!d||!d.motes)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.win.forEach(function(w,j){d.motes.forEach(function(m,i){if(i%3!==j)return;var f=(m[1]+t*.02)%1,x=lerp(w[0][0],w[1][0],f)+sin(t*.5+m[2])*12*u,y=lerp(w[0][1],w[1][1],f)+cos(t*.3+m[2])*8*u;g.fillStyle='rgba(255,240,200,'+(.25+.25*sin(t+m[2]))+')';g.fillRect(x,y,1.4*u,1.4*u)})});
  if(d.stove){var f=.8+.2*sin(t*7)*sin(t*2.3);glow(g,d.stove[0],d.stove[1],40*u*d.stove[2]*f,'#ff9a40',.3*f)}g.restore()}
BG.kaclass={st:kaclassSt,dyn:kaclassDyn};

/* ---------- KAYARD: the drill yard in morning sun, a gallery above ---------- */
function kayardSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.45:.42)},S=max(W,H*.9),XL=-S*.7,XR=S*.7,YF=H*(port?.4:.46),D0=.5,D1=3.6,WH=H*(port?.55:.62),data={banners:[],watch:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#8ab0d8';c.fillRect(0,0,W,H);sky(c,W,H,V.y,R,'#4a7ab8','#8ab4e0','#d8e8f4',u);clouds(c,W,H,0,V.y*.5,R,'#c8d8ec','#ffffff',u,8);
  // towers beyond the back wall
  for(var i=0;i<5;i++){var x=W*(.1+i*.2)+(R()-.5)*30*u,tw=(16+R()*10)*u,th=(70+R()*60)*u,b=p(0,YF-WH,D1)[1];c.fillStyle='#c8bca0';c.fillRect(x-tw/2,b-th,tw,th);c.fillStyle='#e0d4b8';c.fillRect(x-tw/2,b-th,tw*.35,th);c.fillStyle='#4a4a6a';poly(c,[x-tw*.65,b-th,x+tw*.65,b-th,x,b-th-tw*1.2]);c.fill()}
  // sand floor, raked
  quad(c,p(XL,YF,D0),p(XR,YF,D0),p(XR,YF,D1),p(XL,YF,D1),vg(c,0,V.y,0,H,[[0,'#d8c094'],[1,'#a88a5a']]));
  for(var d=D0;d<D1;d+=.05){var a=p(XL,YF,d),b=p(XR,YF,d);c.strokeStyle='rgba(120,90,50,'+(.18/d)+')';c.lineWidth=max(.4,1*u/d);c.beginPath();c.moveTo(a[0],a[1]+sin(d*30)*u);c.lineTo(b[0],b[1]);c.stroke()}
  // walls: an arcade of arches on three sides, a gallery rail above
  function arcade(X,isBack){var n=isBack?6:5;for(var k=0;k<n;k++){var s0=k/n,s1=(k+1)/n;
    if(isBack){var x0=lerp(XL,XR,s0),x1=lerp(XL,XR,s1),q0=p(x0,YF,D1),q1=p(x1,YF,D1),q2=p(x1,YF-WH,D1),q3=p(x0,YF-WH,D1);quad(c,q0,q1,q2,q3,'#d8ccb0');
      var aw=(q1[0]-q0[0])*.55,ah=(q0[1]-q2[1])*.45,ax=(q0[0]+q1[0])/2;c.fillStyle='#3a2e24';c.fillRect(ax-aw/2,q0[1]-ah,aw,ah);c.beginPath();c.arc(ax,q0[1]-ah,aw/2,PI,0);c.fill();c.fillStyle='rgba(255,220,160,.08)';c.fillRect(ax-aw/2,q0[1]-ah*.3,aw,ah*.3)}
    else{var da=lerp(D0,D1,s0),db=lerp(D0,D1,s1),q0=onFace(V,X,da,db,YF,YF-WH,0,0),q1=onFace(V,X,da,db,YF,YF-WH,1,0),q2=onFace(V,X,da,db,YF,YF-WH,1,1),q3=onFace(V,X,da,db,YF,YF-WH,0,1);quad(c,q0,q1,q2,q3,X<0?'#c8bca0':'#b8ac90');
      var a0=onFace(V,X,da,db,YF,YF-WH,.22,0),a1=onFace(V,X,da,db,YF,YF-WH,.78,0),a2=onFace(V,X,da,db,YF,YF-WH,.78,.45),a3=onFace(V,X,da,db,YF,YF-WH,.22,.45),am=onFace(V,X,da,db,YF,YF-WH,.5,.6);
      c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=max(1,2*u/da);c.beginPath();c.moveTo(q0[0],q0[1]);c.lineTo(q3[0],q3[1]);c.stroke();
      c.fillStyle='#3a2e24';poly(c,[a0[0],a0[1],a1[0],a1[1],a2[0],a2[1],am[0],am[1],a3[0],a3[1]]);c.fill()}}}
  arcade(0,true);arcade(XL,false);arcade(XR,false);
  // coping, gallery rail and watchers along the top of the walls
  var gy=YF-WH;[[XL,0],[XR,0]].forEach(function(q){var a=p(q[0],gy,D0),b=p(q[0],gy,D1);c.strokeStyle='#a89c80';c.lineWidth=max(2,8*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  var a=p(XL,gy,D1),b=p(XR,gy,D1);c.strokeStyle='#a89c80';c.lineWidth=4*u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  for(i=0;i<(port?14:22);i++){var s=R(),side=R()<.5?XL:(R()<.5?XR:0),pt=side===0?p(lerp(XL,XR,s),gy,D1):p(side,gy,lerp(.9,D1,s)),sc=side===0?1/D1:1/lerp(.9,D1,s),hs=11*u*sc*2;
    c.fillStyle=['#2a3a5a','#5a2a2a','#3a3a3a','#2a4a3a'][floor(R()*4)];c.beginPath();c.ellipse(pt[0],pt[1],hs*.9,hs*.8,0,PI,PI*2);c.fill();c.fillStyle='#e0b890';c.beginPath();c.arc(pt[0],pt[1]-hs*1.1,hs*.45,0,PI*2);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.arc(pt[0],pt[1]-hs*1.25,hs*.45,PI,0);c.fill()}
  // banners hanging from the gallery
  [-.45,0,.45].forEach(function(f,i){var t=p(S*f,gy,D1),w=34*u/D1*1.6,h=WH/D1*.55;data.banners.push([t[0],t[1],w,h,['#2a4a8a','#8a2a2a','#2a4a8a'][i]])});
  // long morning shadow from the left wall
  c.fillStyle='rgba(60,50,80,.22)';var s0=p(XL,YF,D0),s1=p(XL,YF,D1),s2=p(XL+S*.45,YF,D1),s3=p(XL+S*.45,YF,D0);poly(c,[s0[0],s0[1],s1[0],s1[1],s2[0],s2[1],s3[0],s3[1]]);c.fill();
  // brass rings set in the sand, practice posts and a weapon rack
  [[-S*.25,1.4],[S*.28,1.9]].forEach(function(q){var cc=p(q[0],YF,q[1]),rw=60*u/q[1];c.strokeStyle='#c8a040';c.lineWidth=max(1.5,5*u/q[1]);c.beginPath();c.ellipse(cc[0],cc[1],rw,rw*.22,0,0,PI*2);c.stroke();c.strokeStyle='rgba(255,240,180,.6)';c.lineWidth=1*u;c.beginPath();c.ellipse(cc[0],cc[1]-1*u,rw,rw*.22,0,PI,PI*2);c.stroke()});
  [[XL*.7,1.2],[XR*.72,2.6],[XL*.62,2.9]].forEach(function(q){var b=p(q[0],YF,q[1]),t=p(q[0],YF-H*.25,q[1]),s=1/q[1];c.fillStyle='#6a4a2a';c.fillRect(b[0]-4*u*s,t[1],8*u*s,b[1]-t[1]);c.fillStyle='#a88a5a';c.fillRect(b[0]-14*u*s,t[1]+12*u*s,28*u*s,24*u*s);c.beginPath();c.arc(b[0],t[1],10*u*s,0,PI*2);c.fill();c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(b[0]+12*u*s,b[1],20*u*s,4*u*s,0,0,PI*2);c.fill()});
  var rk=p(XR*.85,YF,1.5),rs=1/1.5;c.fillStyle='#5a3a1e';c.fillRect(rk[0]-50*u*rs,rk[1]-60*u*rs,100*u*rs,5*u*rs);c.fillRect(rk[0]-50*u*rs,rk[1]-60*u*rs,5*u*rs,60*u*rs);c.fillRect(rk[0]+45*u*rs,rk[1]-60*u*rs,5*u*rs,60*u*rs);
  c.strokeStyle='#8a6a40';c.lineWidth=3*u*rs;for(i=0;i<6;i++){c.beginPath();c.moveTo(rk[0]-40*u*rs+i*16*u*rs,rk[1]);c.lineTo(rk[0]-36*u*rs+i*16*u*rs,rk[1]-90*u*rs);c.stroke()}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(60,40,20,0)'],[1,'rgba(60,40,20,.35)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function kayardDyn(g,W,H,t,o,d){if(!d||!d.banners)return;g.save();d.banners.forEach(function(b,i){g.fillStyle=b[4];g.beginPath();g.moveTo(b[0]-b[2]/2,b[1]);g.lineTo(b[0]+b[2]/2,b[1]);
  for(var k=0;k<=6;k++){var f=k/6;g.lineTo(b[0]+b[2]/2+sin(t*1.5+f*3+i)*b[2]*.06*f,b[1]+b[3]*f)}g.lineTo(b[0],b[1]+b[3]*.85);for(k=6;k>=0;k--){var f=k/6;g.lineTo(b[0]-b[2]/2+sin(t*1.5+f*3+i)*b[2]*.06*f,b[1]+b[3]*f)}g.fill();
  g.fillStyle='#e8c860';g.beginPath();g.arc(b[0]+sin(t*1.5+1.5+i)*b[2]*.03,b[1]+b[3]*.4,b[2]*.18,0,PI*2);g.fill()});g.restore()}
BG.kayard={st:kayardSt,dyn:kayardDyn};

/* ---------- KAGATE: the academy gate at the top of long steps, early morning ---------- */
function kagateSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.5:.52)},S=max(W,H*.9),GY=H*.48,data={flags:[],lamps:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#c8d8e8';c.fillRect(0,0,W,H);sky(c,W,H,V.y+2,R,'#5a80b8','#a8c4e0','#f0e4d0',u);
  c.save();c.globalCompositeOperation='screen';glow(c,W*.85,V.y-H*.1,S*.5,'#ffe0b0',.5);c.restore();clouds(c,W,H,H*.02,V.y*.6,R,'#c0d0e4','#ffffff',u,8);
  // the city far below on both sides
  for(var L=0;L<2;L++){var x=0;while(x<W){var bw=(14+R()*20)*u,bh=(10+R()*30)*u*(L?1.2:.8),by=V.y-bh+L*6*u;c.fillStyle=L?'#8a98b0':'#a8b4c8';c.fillRect(x,by,bw,bh+H);c.fillStyle=L?'#6a7890':'#8a98b0';poly(c,[x-1,by,x+bw/2,by-bw*.35,x+bw+1,by]);c.fill();
    for(var wy=by+4*u;wy<V.y+20*u;wy+=6*u)for(var wx=x+3*u;wx<x+bw-3*u;wx+=5*u)if(R()<.3){c.fillStyle=L?'rgba(60,70,90,.5)':'rgba(255,240,210,.35)';c.fillRect(wx,wy,1.6*u,2.2*u)}x+=bw}}
  c.fillStyle=vg(c,0,V.y-H*.1,0,V.y+H*.1,[[0,'rgba(240,230,220,0)'],[1,'rgba(240,230,220,.45)']]);c.fillRect(0,V.y-H*.1,W,H*.2);
  // the hillside the steps climb, with trees and hedges
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#8a9a78'],[.4,'#6a7a58'],[1,'#3a4a2a']]);c.fillRect(0,V.y+4*u,W,H);
  for(var i=0;i<(port?30:60);i++){var t=Math.pow(R(),1.3),ty=lerp(V.y+6*u,H,t),tx=R()*W,ts=(4+t*20)*u;c.fillStyle=mixc('#3a5a2a','#8a9a78',(1-t)*.6);c.beginPath();c.arc(tx,ty-ts,ts,0,PI*2);c.fill();c.fillStyle=rgba('#c8d8a0',.25*(1-t*.5));c.beginPath();c.arc(tx-ts*.3,ty-ts*1.3,ts*.5,0,PI*2);c.fill()}
  // the steps: wide flights rising toward the gate
  var D1=3.4,sw=S*.5;for(var k=0;k<40;k++){var d0=lerp(.55,D1,k/40),d1=lerp(.55,D1,(k+1)/40),y0=GY-(k/40)*H*.18,y1=GY-((k+1)/40)*H*.18;
    var a=p(-sw,y0,d0),b=p(sw,y0,d0),cc=p(sw,y1,d0),e=p(-sw,y1,d0);quad(c,a,b,cc,e,'#b8aa90');var f=p(-sw,y1,d1),g2=p(sw,y1,d1);quad(c,e,cc,g2,f,k%2?'#e0d4bc':'#d8ccb4')}
  // low walls along the steps with urns
  [-1,1].forEach(function(s){var X=s*sw,a=p(X,GY,.55),b=p(X,GY-H*.18,D1),a2=p(X,GY-H*.08,.55),b2=p(X,GY-H*.24,D1);quad(c,a,b,b2,a2,s<0?'#c8bca4':'#a89c84');
    for(var d=.8;d<D1;d*=1.45){var t=p(X,GY-H*.08-H*.18*(d-.55)/(D1-.55),d),sz=1/d;c.fillStyle='#8a7e68';c.beginPath();c.ellipse(t[0],t[1]-10*u*sz*2,12*u*sz*2,10*u*sz*2,0,0,PI*2);c.fill();c.fillRect(t[0]-5*u*sz*2,t[1]-4*u*sz*2,10*u*sz*2,4*u*sz*2);c.fillStyle='#4a6a3a';c.beginPath();c.arc(t[0],t[1]-22*u*sz*2,11*u*sz*2,PI,0);c.fill()}});
  // the gatehouse: two towers, a wall with windows, the arch and its portcullis
  var gb=p(0,GY-H*.18,D1),sc=1/D1,gw=S*1.1*sc,gh=S*.42*sc*(port?1.3:.85),tw=S*.22*sc,th=gh*(port?1.55:1.3);
  c.fillStyle=vg(c,0,gb[1]-gh,0,gb[1],[[0,'#e8dcc4'],[1,'#c8bca4']]);c.fillRect(gb[0]-gw/2,gb[1]-gh,gw,gh);
  for(var x=gb[0]-gw/2;x<gb[0]+gw/2;x+=gw/24){c.fillStyle='#d8ccb4';c.fillRect(x,gb[1]-gh-gw/60,gw/48,gw/60)}
  for(var r=0;r<2;r++)for(var k=0;k<8;k++){if(k===3||k===4)continue;var wx=gb[0]-gw/2+(k+.35)*gw/8,wy=gb[1]-gh+gh*(.2+r*.35);c.fillStyle='#3a3448';c.fillRect(wx,wy,gw/8*.3,gh*.18);c.beginPath();c.arc(wx+gw/8*.15,wy,gw/8*.15,PI,0);c.fill();c.fillStyle='rgba(255,240,210,.25)';c.fillRect(wx,wy+gh*.15,gw/8*.3,gh*.03)}
  var aw=gw*.2,ah=gh*.62;c.fillStyle='#1a1620';c.fillRect(gb[0]-aw/2,gb[1]-ah,aw,ah);c.beginPath();c.arc(gb[0],gb[1]-ah,aw/2,PI,0);c.fill();
  c.strokeStyle='#5a5048';c.lineWidth=max(1,2*u);for(k=1;k<7;k++){var gx=gb[0]-aw/2+k*aw/7;c.beginPath();c.moveTo(gx,gb[1]-ah-aw*.35);c.lineTo(gx,gb[1]);c.stroke()}for(k=1;k<6;k++){var gy=gb[1]-ah*1.2+k*ah*.22;c.beginPath();c.moveTo(gb[0]-aw/2,gy);c.lineTo(gb[0]+aw/2,gy);c.stroke()}
  c.strokeStyle='#b8ac94';c.lineWidth=max(2,5*u);c.beginPath();c.arc(gb[0],gb[1]-ah,aw/2+3*u,PI,0);c.stroke();
  c.fillStyle='#c8a040';c.beginPath();c.arc(gb[0],gb[1]-ah-aw*.75,aw*.18,0,PI*2);c.fill();c.strokeStyle='#8a6a20';c.lineWidth=1.5*u;c.stroke();
  [-1,1].forEach(function(s){var tx=gb[0]+s*(gw/2-tw*.2);c.fillStyle=vg(c,tx-tw/2,0,tx+tw/2,0,s<0?[[0,'#f0e4cc'],[1,'#c8bca4']]:[[0,'#d8ccb4'],[1,'#b0a48c']]);c.fillRect(tx-tw/2,gb[1]-th,tw,th);
    for(k=0;k<4;k++)c.fillRect(tx-tw/2+k*tw/3.5,gb[1]-th-tw*.15,tw/7,tw*.15);c.fillStyle='#3a4a7a';poly(c,[tx-tw*.6,gb[1]-th-tw*.15,tx+tw*.6,gb[1]-th-tw*.15,tx,gb[1]-th-tw*1.1]);c.fill();
    for(k=0;k<3;k++){c.fillStyle='#3a3448';c.fillRect(tx-tw*.1,gb[1]-th+th*(.2+k*.25),tw*.2,th*.1)}
    c.strokeStyle='#2a2a30';c.lineWidth=1.2*u;c.beginPath();c.moveTo(tx,gb[1]-th-tw*1.1);c.lineTo(tx,gb[1]-th-tw*1.6);c.stroke();data.flags.push([tx,gb[1]-th-tw*1.6,tw*.5])});
  // lamps at the top of the steps
  [-1,1].forEach(function(s){var b=p(s*sw*.85,GY-H*.17,D1*.92),t=p(s*sw*.85,GY-H*.48,D1*.92),z=1/(D1*.92);c.strokeStyle='#2a2420';c.lineWidth=max(1,5*u*z);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.stroke();c.fillStyle='#fff0c8';c.fillRect(t[0]-6*u*z,t[1]-14*u*z,12*u*z,14*u*z);data.lamps.push([t[0],t[1]-7*u*z,z])});
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(60,50,40,0)'],[1,'rgba(60,50,40,.35)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function kagateDyn(g,W,H,t,o,d){if(!d||!d.flags)return;var u=min(W,H)/400;g.save();d.flags.forEach(function(f,i){g.fillStyle='#8a1a2a';g.beginPath();g.moveTo(f[0],f[1]);for(var k=0;k<=8;k++){var x=f[0]+k/8*f[2]*1.6;g.lineTo(x,f[1]+sin(t*3.5-k*.7+i)*f[2]*.1*k/8)}for(k=8;k>=0;k--){var x=f[0]+k/8*f[2]*1.6;g.lineTo(x,f[1]+f[2]*.7+sin(t*3.5-k*.7+i)*f[2]*.1*k/8)}g.fill()});
  g.globalCompositeOperation='lighter';d.lamps.forEach(function(l){glow(g,l[0],l[1],30*u*l[2]*2,'#fff0c8',.25)});g.restore()}
BG.kagate={st:kagateSt,dyn:kagateDyn};

/* ---------- KBCULVERT: an old brick culvert, pale water, a painted mark, the dark ahead ---------- */
function culvertBase(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.47)},S=max(W,H*.9),RX=port?H*.62:S*.6,GY=H*.5,WY=H*.56,KX=S*.26,DM=14,data={drips:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0c0a14';c.fillRect(0,0,W,H);
  // far glow at the end of the tunnel
  var fg=c.createRadialGradient(V.x,V.y,0,V.x,V.y,S*.35);fg.addColorStop(0,'rgba(170,150,255,.55)');fg.addColorStop(.25,'rgba(80,60,140,.25)');fg.addColorStop(1,'rgba(0,20,10,0)');c.fillStyle=fg;c.fillRect(0,0,W,H);
  // vault rings, far to near; each ring is a brick arch band, the spaces between are the curved brick barrel
  for(var d=DM;d>=(port?.4:.6);d-=.5){var r=RX/d,cy=V.y+(GY-RX*.15)/d,fog=max(0,min(1,(d-1)/(DM-1))),wall=mixc('#3e3848','#0a0812',fog*.85),
    ring=(d%2===0);
    c.fillStyle=wall;c.beginPath();c.moveTo(V.x-r,V.y+GY/d);c.lineTo(V.x-r,cy);c.arc(V.x,cy,r,PI,0);c.lineTo(V.x+r,V.y+GY/d);c.lineTo(V.x+RX/(d+.5),V.y+GY/(d+.5));c.lineTo(V.x+RX/(d+.5),cy-(cy-(V.y+(GY-RX*.15)/(d+.5))));
    c.arc(V.x,V.y+(GY-RX*.15)/(d+.5),RX/(d+.5),0,PI,true);c.lineTo(V.x-RX/(d+.5),V.y+GY/(d+.5));c.closePath();c.fill();
    // brick courses on this band
    var nb=floor(26);c.strokeStyle='rgba(0,0,0,'+(.35-.2*fog)+')';c.lineWidth=max(.4,1.1*u/d);
    for(var k=0;k<=nb;k++){var a=PI+k*PI/nb,x1=V.x+cos(a)*r,y1=cy+sin(a)*r,x2=V.x+cos(a)*RX/(d+.5),y2=V.y+(GY-RX*.15)/(d+.5)+sin(a)*RX/(d+.5);if((k+(d*2%2))%2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}}
    c.beginPath();c.arc(V.x,(cy+V.y+(GY-RX*.15)/(d+.5))/2,(r+RX/(d+.5))/2,PI,0);c.stroke();
    // moss and damp streaks low on the walls
    for(k=0;k<3;k++){var side=R()<.5?-1:1,mx=V.x+side*r*(.9+R()*.08),my=V.y+GY/d-R()*r*.5;c.fillStyle='rgba(110,90,150,'+(.06*(1-fog))+')';c.beginPath();c.ellipse(mx,my,r*.05,r*.18,0,0,PI*2);c.fill()}
    if(ring){c.strokeStyle=mixc('#6a6078','#0a0812',fog*.85);c.lineWidth=max(1,7*u/d);c.beginPath();c.arc(V.x,cy,r,PI,0);c.lineTo(V.x+r,V.y+GY/d);c.moveTo(V.x-r,cy);c.lineTo(V.x-r,V.y+GY/d);c.stroke();
      c.strokeStyle='rgba(210,200,255,'+(.12*(1-fog))+')';c.lineWidth=max(.5,1.5*u/d);c.beginPath();c.arc(V.x,cy,r-4*u/d,PI*1.05,PI*1.95);c.stroke()}}
  // walkways on both sides with a stone kerb
  [-1,1].forEach(function(sd){var o=sd*RX,i2=sd*KX;quad(c,p(o,GY,1),p(i2,GY,1),p(i2,GY,DM),p(o,GY,DM),vg(c,0,V.y,0,H,[[0,'#1c1824'],[1,'#302a3a']]));
    for(var d2=1;d2<DM;d2+=.35){var a=p(o,GY,d2),b=p(i2,GY,d2);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=max(.4,1*u/d2);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    quad(c,p(i2,GY,1),p(i2,WY,1),p(i2,WY,DM),p(i2,GY,DM),'#100e16');var e1=p(i2,GY,1),e2=p(i2,GY,DM);c.strokeStyle='rgba(200,190,240,.25)';c.lineWidth=1.5*u;c.beginPath();c.moveTo(e1[0],e1[1]);c.lineTo(e2[0],e2[1]);c.stroke()});
  // the channel: dark green water with long reflections
  var w0=p(-KX,WY,1),w1=p(KX,WY,1);c.fillStyle=vg(c,0,V.y,0,H,[[0,'#6a5aa8'],[.15,'#2a2248'],[1,'#08060e']]);poly(c,[w0[0],w0[1],w1[0],w1[1],V.x+KX/DM,V.y+WY/DM,V.x-KX/DM,V.y+WY/DM]);c.fill();
  c.save();c.globalCompositeOperation='screen';for(var k2=0;k2<60;k2++){var dd=1+R()*(DM-1),X=(R()-.5)*KX*1.8,q=p(X,WY,dd),ln=(6+R()*20)*u/dd;c.fillStyle='rgba(170,150,255,'+(.06+R()*.12)/max(1,dd*.4)+')';c.fillRect(q[0]-ln,q[1],ln*2,max(.6,1.2*u/dd))}
  var rf=c.createLinearGradient(0,V.y,0,H);rf.addColorStop(0,'rgba(200,180,255,.35)');rf.addColorStop(1,'rgba(200,180,255,0)');c.fillStyle=rf;poly(c,[V.x-4*u,V.y+WY/DM,V.x+4*u,V.y+WY/DM,V.x+W*.06,H,V.x-W*.06,H]);c.globalAlpha=.6;c.fill();c.restore();
  // a grate in the vault letting in a shaft of daylight, and pipes along the walls
  var gd=3.2,gp=p(0,-RX*.95+GY*0,gd),gy2=V.y+(GY-RX*.15)/gd-RX/gd*.98;c.fillStyle='#d8d0f0';c.fillRect(V.x-18*u/gd*2,gy2-2*u,36*u/gd*2,6*u);c.fillStyle='#0a0812';for(var b=0;b<6;b++)c.fillRect(V.x-18*u/gd*2+b*12*u/gd*1.2,gy2-2*u,2*u,6*u);
  c.save();c.globalCompositeOperation='screen';var sh=c.createLinearGradient(0,gy2,0,V.y+WY/gd);sh.addColorStop(0,'rgba(220,210,255,.28)');sh.addColorStop(1,'rgba(220,210,255,0)');c.fillStyle=sh;poly(c,[V.x-16*u/gd*2,gy2,V.x+16*u/gd*2,gy2,V.x+40*u/gd*2,V.y+WY/gd,V.x-40*u/gd*2,V.y+WY/gd]);c.fill();c.restore();
  data.shaft=[V.x,gy2,V.y+WY/gd,u/gd*2];
  [-1,1].forEach(function(sd){var a=p(sd*RX*.95,GY-RX*.55,1),b=p(sd*RX*.95,GY-RX*.55,DM);c.strokeStyle='#24202c';c.lineWidth=12*u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.strokeStyle='rgba(200,190,230,.18)';c.lineWidth=2*u;c.beginPath();c.moveTo(a[0],a[1]-4*u);c.lineTo(b[0],b[1]);c.stroke();
    for(var d3=1.6;d3<DM;d3+=2.3){var q=p(sd*RX*.95,GY-RX*.55,d3);data.drips.push([q[0],q[1]+6*u/d3,V.y+WY/d3,u/d3])}});
  // a white X painted on the right wall a way along, a lamp on the near left wall, the dark beyond
  var xp=p(RX*.98,GY-RX*.25,3.6),xs=40*u/3.6;c.strokeStyle='rgba(235,235,240,.85)';c.lineWidth=max(1.5,9*u/3.6);c.lineCap='round';c.beginPath();c.moveTo(xp[0]-xs*.35,xp[1]-xs);c.lineTo(xp[0]+xs*.35,xp[1]+xs);c.moveTo(xp[0]+xs*.35,xp[1]-xs);c.lineTo(xp[0]-xs*.35,xp[1]+xs);c.stroke();c.lineCap='butt';
  var lp=p(-RX*.97,GY-RX*.4,1.3),ls=1/1.3;c.fillStyle='#1a1610';c.fillRect(lp[0],lp[1]-2*u,16*u*ls,4*u*ls);c.fillStyle='#ffd890';c.fillRect(lp[0]+10*u*ls,lp[1]-14*u*ls,12*u*ls,16*u*ls);c.fillStyle='#1a1610';c.fillRect(lp[0]+8*u*ls,lp[1]-17*u*ls,16*u*ls,4*u*ls);
  c.save();c.globalCompositeOperation='lighter';glow(c,lp[0]+16*u*ls,lp[1]-6*u*ls,S*.3,'#ffb860',.45);c.restore();data.lamp=[lp[0]+16*u*ls,lp[1]-6*u*ls,ls];
  var dk=c.createRadialGradient(V.x,V.y,0,V.x,V.y,RX/DM*3);dk.addColorStop(0,'rgba(2,1,4,.95)');dk.addColorStop(.45,'rgba(2,1,4,.7)');dk.addColorStop(1,'rgba(2,1,4,0)');c.fillStyle=dk;c.fillRect(V.x-RX/DM*3,V.y-RX/DM*3,RX/DM*6,RX/DM*6);data.eyes=[V.x,V.y+GY/DM*.1,u/DM*4];
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(4,2,8,0)'],[1,'rgba(4,2,8,.6)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function culvertDrips(g,W,H,t,opt,d){if(!d||!d.drips)return;
  d.drips.forEach(function(q,i){var ph=((t*.7+i*.37)%1),y=lerp(q[1],q[2],ph*ph);g.fillStyle='rgba(210,200,255,'+(.7*(1-ph*.5))+')';g.beginPath();g.ellipse(q[0],y,1.4*q[3]*4,3*q[3]*4,0,0,PI*2);g.fill();
    if(ph>.92){g.strokeStyle='rgba(210,200,255,.35)';g.lineWidth=1;g.beginPath();g.ellipse(q[0],q[2],(ph-.92)*120*q[3]*4,(ph-.92)*30*q[3]*4,0,0,PI*2);g.stroke()}});
  var s=d.shaft;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.08+.04*sin(t*.7);g.fillStyle='rgba(220,210,255,1)';poly(g,[s[0]-12*s[3],s[1],s[0]+12*s[3],s[1],s[0]+36*s[3],s[2],s[0]-36*s[3],s[2]]);g.fill();g.restore()}
function kbculvertDyn(g,W,H,t,o,d){if(!d||!d.drips)return;culvertDrips(g,W,H,t,o,d);var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  var f=.8+.2*sin(t*6)*sin(t*1.7);glow(g,d.lamp[0],d.lamp[1],50*u*d.lamp[2]*f,'#ffc070',.25*f);
  var e=d.eyes,on=(t%9)>7.2&&(t%9)<8.6;if(on){[-1,1].forEach(function(s){glow(g,e[0]+s*6*e[2],e[1],5*e[2],'#c8c0ff',.6)})}g.restore()}
BG.kbculvert={st:culvertBase,dyn:kbculvertDyn};

/* ---------- KABOARD: the great hall and the tall board of names ---------- */
function kaboardSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.42:.4)},S=max(W,H*.9),XL=-S*.6,XR=S*.6,YF=H*(port?.55:.6),YC=-H*(port?.75:.9),D0=.5,D1=3.2,data={wheels:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#1a120a';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#4a3624',floor:'#2a1e14',ceil:'#1a120a',left:vg(c,0,0,W*.4,0,[[0,'#3a2a1a'],[1,'#5a4228']]),right:vg(c,W,0,W*.6,0,[[0,'#2e2014'],[1,'#4a3622']])});
  // checker floor
  for(var r=0;r<18;r++){var d0=D0*Math.pow(D1/D0,r/18),d1=D0*Math.pow(D1/D0,(r+1)/18);for(var k=0;k<12;k++){if((k+r)%2)continue;var x0=lerp(XL,XR,k/12),x1=lerp(XL,XR,(k+1)/12);quad(c,p(x0,YF,d0),p(x1,YF,d0),p(x1,YF,d1),p(x0,YF,d1),'rgba(220,200,170,.16)')}}
  // tall windows high on both walls, pale daylight
  [XL,XR].forEach(function(X,si){for(var i=0;i<3;i++){var d0=.8+i*.8,d1=d0+.35,y0=YF-H*.5,y1=YC+H*.15;var q0=p(X,y0,d0),q1=p(X,y0,d1),q2=p(X,y1,d1),q3=p(X,y1,d0);quad(c,q0,q1,q2,q3,'#c8d8e8');
    var mt=onFace(V,X,d0,d1,y0,y1,.5,0),mb=onFace(V,X,d0,d1,y0,y1,.5,1);c.strokeStyle='#2a1e14';c.lineWidth=max(1,3*u/d0);c.beginPath();c.moveTo(mt[0],mt[1]);c.lineTo(mb[0],mb[1]);c.stroke();
    c.save();c.globalCompositeOperation='screen';var f0=p(X*.4,YF,d0+.6),f1=p(X*.4,YF,d1+.6);c.fillStyle=vg(c,q3[0],q3[1],f0[0],f0[1],[[0,'rgba(220,230,255,.14)'],[1,'rgba(220,230,255,.02)']]);poly(c,[q3[0],q3[1],q2[0],q2[1],f1[0],f1[1],f0[0],f0[1]]);c.fill();c.restore()}});
  // hammerbeam roof: trusses across the hall
  for(var d=D1;d>=.9;d-=.55){var l=p(XL,YC+H*.25,d),r2=p(XR,YC+H*.25,d),top=p(0,YC,d),s=1/d;c.strokeStyle='#2a1a0c';c.lineWidth=max(2,10*u*s);c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(top[0],top[1]);c.lineTo(r2[0],r2[1]);c.stroke();c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(r2[0],r2[1]);c.stroke();
    c.strokeStyle='rgba(255,200,120,.12)';c.lineWidth=max(.5,2*u*s);c.beginPath();c.moveTo(l[0],l[1]+4*u*s);c.lineTo(r2[0],r2[1]+4*u*s);c.stroke()}
  // the board: dark wood, gilded strips in two columns
  var bt=p(-S*.24,YC+H*.32,D1),bb=p(S*.24,YF,D1),bw=bb[0]-bt[0],bh=bb[1]-bt[1];c.fillStyle='#2a1a0c';c.fillRect(bt[0]-6*u,bt[1]-14*u,bw+12*u,bh+14*u);c.fillStyle=vg(c,bt[0],0,bt[0]+bw,0,[[0,'#3a2412'],[.5,'#4a2e18'],[1,'#3a2412']]);c.fillRect(bt[0],bt[1],bw,bh);
  c.fillStyle='#c8a040';c.fillRect(bt[0]+bw*.3,bt[1]-12*u,bw*.4,8*u);
  for(var col=0;col<2;col++)for(var i=0;i<30;i++){var sx=bt[0]+bw*(.06+col*.48),sy=bt[1]+bh*.04+i*bh*.031,sw=bw*.42*(.6+R()*.4);c.fillStyle=rgba('#d8b050',.55+R()*.3);c.fillRect(sx,sy,sw,bh*.018);c.fillStyle='rgba(255,240,180,.25)';c.fillRect(sx,sy,sw,bh*.004)}
  c.save();c.globalCompositeOperation='screen';glow(c,bt[0]+bw/2,bt[1]+bh*.4,bw*.9,'#ffd890',.25);c.restore();
  // the painter's ladder leaning on the board
  var lb=p(S*.2,YF,D1*.93),lt=p(S*.12,YF-H*.85,D1*.98);c.strokeStyle='#6a4a2a';c.lineWidth=max(1.5,4*u/D1);[[0,0],[1,0]].forEach(function(q,j){c.beginPath();c.moveTo(lb[0]+j*14*u,lb[1]);c.lineTo(lt[0]+j*10*u,lt[1]);c.stroke()});for(i=1;i<12;i++){var f=i/12;c.beginPath();c.moveTo(lerp(lb[0],lt[0],f),lerp(lb[1],lt[1],f));c.lineTo(lerp(lb[0]+14*u,lt[0]+10*u,f),lerp(lb[1],lt[1],f));c.stroke()}
  // two iron candle wheels on chains
  [1.4,2.4].forEach(function(d){var t=p(0,YC,d),w=p(0,YC+H*.42,d),rr=S*.18/d;c.strokeStyle='#1a120a';c.lineWidth=1.2*u;c.beginPath();c.moveTo(t[0],t[1]);c.lineTo(w[0],w[1]);c.stroke();for(var k=0;k<3;k++){c.beginPath();c.moveTo(w[0],w[1]-rr*.6);c.lineTo(w[0]+cos(k*2.1)*rr,w[1]);c.stroke()}
    c.lineWidth=max(1.5,4*u/d);c.beginPath();c.ellipse(w[0],w[1],rr,rr*.22,0,0,PI*2);c.stroke();for(k=0;k<10;k++){var a=k/10*PI*2,cx=w[0]+cos(a)*rr,cy=w[1]+sin(a)*rr*.22;c.fillStyle='#f0e0c0';c.fillRect(cx-1.5*u/d,cy-8*u/d,3*u/d,8*u/d);data.wheels.push([cx,cy-9*u/d,1/d])}
    c.save();c.globalCompositeOperation='lighter';glow(c,w[0],w[1]-6*u/d,rr*2.5,'#ffc070',.35);c.restore()});
  // students gathered at the board, seen from behind
  var rows=3;for(r=rows-1;r>=0;r--){var d=2.0+r*.35,n=port?4+r:7+r*2;for(i=0;i<n;i++){var X=lerp(XL*.75,XR*.75,(i+.5+(R()-.5)*.6)/n),q=p(X,YF,d),hs=26*u/d;
    c.fillStyle=['#1e2638','#2a1e2a','#1e2a24','#2a2418'][floor(R()*4)];c.beginPath();c.ellipse(q[0],q[1]-hs*1.2,hs*.95,hs*1.25,0,PI,PI*2);c.lineTo(q[0]+hs*.95,q[1]);c.lineTo(q[0]-hs*.95,q[1]);c.fill();c.fillRect(q[0]-hs*.95,q[1]-hs*1.2,hs*1.9,hs*1.2);
    c.fillStyle=['#3a2414','#1a1008','#6a4a2a','#2a1a10'][floor(R()*4)];c.beginPath();c.arc(q[0],q[1]-hs*2.75,hs*.5,0,PI*2);c.fill();c.fillStyle='rgba(255,210,150,.18)';c.beginPath();c.arc(q[0],q[1]-hs*2.9,hs*.45,PI*1.1,PI*1.9);c.fill()}}
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(10,6,2,0)'],[1,'rgba(10,6,2,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function kaboardDyn(g,W,H,t,o,d){if(!d||!d.wheels)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';d.wheels.forEach(function(q,i){var f=.7+.3*sin(t*8+i*1.7)*sin(t*2.9+i);glow(g,q[0],q[1],8*u*q[2]*2*f,'#ffd080',.5*f)});g.restore()}
BG.kaboard={st:kaboardSt,dyn:kaboardDyn};

/* ---------- KAPENS: the pens under the yard, cages in a vault, daylight through a grate ---------- */
function kapensSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.45)},S=max(W,H*.9),XL=-S*.55,XR=S*.55,YF=H*(port?.42:.46),YC=-H*(port?.55:.6),D0=.5,D1=6,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#08090c';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#020203',floor:vg(c,0,V.y,0,H,[[0,'#1a1c20'],[1,'#2a2a2c']]),ceil:'#121418',left:'#1a1c22',right:'#16181e'});
  // vault ribs
  for(var d=D1;d>=.7;d-=.5){var l=p(XL,YC+H*.2,d),r=p(XR,YC+H*.2,d),cy2=p(0,YC,d),f=min(1,(d-.7)/(D1-.7));c.strokeStyle=mixc('#3a3c44','#08090c',f*.8);c.lineWidth=max(1.5,9*u/d);c.beginPath();c.moveTo(l[0],p(XL,YF,d)[1]);c.lineTo(l[0],l[1]);c.quadraticCurveTo(cy2[0],cy2[1]-(r[0]-l[0])*.15,r[0],r[1]);c.lineTo(r[0],p(XR,YF,d)[1]);c.stroke()}
  // cells along both walls: dark cells with bars toward us, straw on the floor
  [XL,XR].forEach(function(X,si){for(var z=.9;z<D1-.6;z+=.9){var z1=z+.75,Y1=YF-H*.55;var a=p(X,YF,z),b=p(X,YF,z1),cc=p(X,Y1,z1),e=p(X,Y1,z);quad(c,a,b,cc,e,'#050608');
    var f=min(1,(z-.9)/(D1-1.5));for(var k=0;k<=8;k++){var s=k/8,t0=onFace(V,X*.97,z,z1,YF,Y1,s,0),t1=onFace(V,X*.97,z,z1,YF,Y1,s,1);c.strokeStyle=mixc('#6a6a72','#08090c',f*.7);c.lineWidth=max(.8,3.5*u/z);c.beginPath();c.moveTo(t0[0],t0[1]);c.lineTo(t1[0],t1[1]);c.stroke()}
    var h0=onFace(V,X*.97,z,z1,YF,Y1,0,.85),h1=onFace(V,X*.97,z,z1,YF,Y1,1,.85);c.lineWidth=max(1,4*u/z);c.beginPath();c.moveTo(h0[0],h0[1]);c.lineTo(h1[0],h1[1]);c.stroke();
    for(k=0;k<6;k++){var st=p(X*(.9+R()*.08),YF,lerp(z,z1,R()));c.strokeStyle=rgba('#c8a860',.35*(1-f));c.lineWidth=max(.4,1*u/z);c.beginPath();c.moveTo(st[0],st[1]);c.lineTo(st[0]+(R()-.5)*20*u/z,st[1]-3*u/z);c.stroke()}}});
  // the big back pen, gate hanging open
  var gb0=p(-S*.22,YF,D1),gb1=p(S*.22,YF-H*.45,D1);c.fillStyle='#000';c.fillRect(gb0[0],gb1[1],gb1[0]-gb0[0],gb0[1]-gb1[1]);c.save();c.translate(gb1[0],gb1[1]);c.rotate(.35);c.strokeStyle='#4a4a52';c.lineWidth=2*u;for(var k=0;k<6;k++){c.beginPath();c.moveTo(k*6*u,0);c.lineTo(k*6*u,(gb0[1]-gb1[1])*.8);c.stroke()}c.restore();
  // daylight through a grate in the vault
  var gd=2.6,gc=p(0,YC+H*.05,gd),gw=S*.22/gd;c.fillStyle='#e8f0ff';c.fillRect(gc[0]-gw/2,gc[1]-gw*.12,gw,gw*.24);c.fillStyle='#14161a';for(k=0;k<7;k++)c.fillRect(gc[0]-gw/2+k*gw/6.2,gc[1]-gw*.12,gw*.03,gw*.24);
  var fl=p(0,YF,gd+.4);c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,gc[1],0,fl[1],[[0,'rgba(220,230,255,.35)'],[1,'rgba(220,230,255,.08)']]);poly(c,[gc[0]-gw/2,gc[1],gc[0]+gw/2,gc[1],fl[0]+gw*1.3,fl[1],fl[0]-gw*1.3,fl[1]]);c.fill();
  c.fillStyle='rgba(220,230,255,.12)';c.beginPath();c.ellipse(fl[0],fl[1],gw*1.4,gw*.25,0,0,PI*2);c.fill();c.restore();data.shaft=[gc[0],gc[1],fl[0],fl[1],gw];
  // claw marks and a gutter of dark water
  for(k=0;k<4;k++){var cm=p(S*(.05+k*.025),YF,1.6);c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2*u;c.beginPath();c.moveTo(cm[0],cm[1]);c.lineTo(cm[0]+30*u,cm[1]+10*u);c.stroke()}
  var w0=p(-8*u,YF,D0),w1=p(8*u,YF,D0),w2=p(8*u,YF,D1),w3=p(-8*u,YF,D1);quad(c,w0,w1,w2,w3,'rgba(10,14,20,.8)');c.strokeStyle='rgba(200,220,255,.12)';c.lineWidth=u;c.beginPath();c.moveTo(w0[0],w0[1]);c.lineTo(w3[0],w3[1]);c.stroke();
  // a lantern on the near left wall
  var lp=p(XL*.97,YF-H*.42,1.1);c.fillStyle='#ffd890';c.fillRect(lp[0],lp[1]-12*u,12*u,16*u);c.save();c.globalCompositeOperation='lighter';glow(c,lp[0]+6*u,lp[1]-4*u,S*.28,'#ffb060',.4);c.restore();data.lamp=[lp[0]+6*u,lp[1]-4*u];
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(2,2,4,0)'],[1,'rgba(2,2,4,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function kapensDyn(g,W,H,t,o,d){if(!d||!d.shaft)return;var u=min(W,H)/400,s=d.shaft;g.save();g.globalCompositeOperation='lighter';
  for(var i=0;i<20;i++){var f=((t*.03+i*.05)%1),x=lerp(s[0],s[2],f)+sin(t*.4+i)*s[4]*.6,y=lerp(s[1],s[3],f);g.fillStyle='rgba(230,240,255,'+(.2+.2*sin(t+i))+')';g.fillRect(x,y,1.3*u,1.3*u)}
  var fl=.85+.15*sin(t*6)*sin(t*1.9);glow(g,d.lamp[0],d.lamp[1],40*u*fl,'#ffc070',.25*fl);g.restore()}
BG.kapens={st:kapensSt,dyn:kapensDyn};

/* ---------- KBPROVING: the proving court, a ring of stands under a bright sky ---------- */
function kbprovingSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,cx=W*.5,cy=H*(port?.7:.72),rx=port?max(W*.75,H*.5):W*.6,ry=rx*(port?.24:.16),data={pen:[],bell:null};
  c.fillStyle='#8ab4e0';c.fillRect(0,0,W,H);sky(c,W,H,cy-ry,R,'#3a6ab0','#8ab8e8','#e0eef8',u);clouds(c,W,H,0,(cy-ry)*.6,R,'#d0e0f0','#ffffff',u,7);
  // ring of stands, back half, tiers of people as dabs of colour
  var NT=port?8:5,th=H*.035;c.fillStyle='#7a6040';c.beginPath();c.ellipse(cx,cy-H*.08-(NT+1)*th,rx*(1.05+NT*.07),ry*(1.05+NT*.07),0,PI,PI*2);c.lineTo(cx+rx*1.6,cy);c.lineTo(cx-rx*1.6,cy);c.fill();for(var k=NT-1;k>=0;k--){var tcy=cy-H*.08-(k+1)*th,trx=rx*(1.05+k*.07),tr=ry*(1.05+k*.07),f=k/NT;
    c.fillStyle=mixc('#b89868','#7a6040',f*.5);c.beginPath();c.ellipse(cx,tcy,trx,tr,0,PI,PI*2);c.ellipse(cx,tcy+th,trx*.985,tr*.985,0,PI*2,PI,true);c.fill();
    var n=floor(trx*PI/(5*u));for(var j=0;j<n;j++){if(R()<.15)continue;var a=PI+(j+R()*.5)/n*PI,x=cx+cos(a)*trx*.975,y=tcy+sin(a)*tr*.975,s=u*(1.1-f*.4);c.fillStyle=['#c84a3a','#3a6ab8','#e8c860','#5a8a4a','#e8e0d0','#6a3a6a','#2a2a3a'][floor(R()*7)];c.fillRect(x-1.6*s,y-6*s,3.2*s,5*s);c.fillStyle='#e0b890';c.beginPath();c.arc(x,y-7.5*s,1.5*s,0,PI*2);c.fill()}}
  // pennants on poles round the top of the stands
  var topY=cy-H*.08-(NT+1)*th,trx2=rx*(1.05+NT*.07),tr2=ry*(1.05+NT*.07);for(k=0;k<(port?6:11);k++){var a=PI+(k+.5)/(port?6:11)*PI,px=cx+cos(a)*trx2,py=topY+th+sin(a)*tr2;c.strokeStyle='#4a3a2a';c.lineWidth=1.5*u;c.beginPath();c.moveTo(px,py);c.lineTo(px,py-40*u);c.stroke();data.pen.push([px,py-40*u,['#c83a3a','#3a5ab8','#e8b840'][k%3]])}
  // the striped tent at one side of the stands
  var tx=cx+rx*(port?.45:.55),ty=cy-H*.1-NT*th*.6;c.fillStyle='#f0e8d8';poly(c,[tx-50*u,ty,tx+50*u,ty,tx,ty-46*u]);c.fill();c.fillStyle='#3a5ab8';for(k=0;k<5;k++){var x0=lerp(tx-50*u,tx+50*u,k/5),x1=lerp(tx-50*u,tx+50*u,(k+.5)/5);poly(c,[x0,ty,x1,ty,tx,ty-46*u]);c.fill()}
  // the barrier wall round the court
  c.fillStyle=vg(c,0,cy-H*.08,0,cy,[[0,'#8a6a40'],[1,'#5a4428']]);c.beginPath();c.ellipse(cx,cy-H*.07,rx*1.02,ry*1.02,0,PI,PI*2);c.lineTo(cx+rx,cy);c.ellipse(cx,cy,rx,ry,0,0,PI,true);c.fill();
  c.strokeStyle='#c8a868';c.lineWidth=2*u;c.beginPath();c.ellipse(cx,cy-H*.07,rx*1.02,ry*1.02,0,PI,PI*2);c.stroke();
  // the court: warm sandstone, a chalk ring, an iron square and a trapdoor
  c.fillStyle=vg(c,0,cy-ry,0,H,[[0,'#e0c494'],[.5,'#c8a470'],[1,'#9a7a48']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,PI,PI*2);c.lineTo(W*2,cy);c.lineTo(W*2,H);c.lineTo(-W,H);c.lineTo(-W,cy);c.fill();c.fillRect(0,cy,W,H-cy);
  for(var i=0;i<14;i++){var y=lerp(cy-ry*.6,H,Math.pow(i/14,.8));c.strokeStyle='rgba(120,90,50,.18)';c.lineWidth=u;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  for(i=0;i<300;i++){c.fillStyle=R()<.5?'rgba(150,110,60,.2)':'rgba(255,240,200,.18)';c.fillRect(R()*W,lerp(cy-ry*.5,H,R()),(1+R()*2)*u,u)}
  c.strokeStyle='rgba(255,255,250,.75)';c.lineWidth=2.5*u;c.beginPath();c.ellipse(cx,cy+ry*.7,rx*.6,ry*.6,0,0,PI*2);c.stroke();
  var sq=[cx+rx*.22,cy+ry*.9];c.fillStyle='#3a3a40';poly(c,[sq[0]-40*u,sq[1],sq[0]+40*u,sq[1],sq[0]+52*u,sq[1]+22*u,sq[0]-52*u,sq[1]+22*u]);c.fill();c.strokeStyle='#6a6a72';c.lineWidth=1.2*u;for(i=1;i<6;i++){var x=lerp(sq[0]-40*u,sq[0]+40*u,i/6);c.beginPath();c.moveTo(x,sq[1]);c.lineTo(x+(i/6-.5)*24*u,sq[1]+22*u);c.stroke()}
  // the brass bell on its post
  var bx=cx-rx*(port?.45:.5),by=cy+ry*.6;c.fillStyle='#4a3a2a';c.fillRect(bx-3*u,by-110*u,6*u,110*u);c.fillRect(bx-24*u,by-110*u,48*u,6*u);c.fillStyle=vg(c,bx-14*u,0,bx+14*u,0,[[0,'#8a6a20'],[.4,'#f0d070'],[1,'#7a5a18']]);poly(c,[bx-6*u,by-104*u,bx+6*u,by-104*u,bx+15*u,by-76*u,bx-15*u,by-76*u]);c.fill();data.bell=[bx,by-90*u];
  c.fillStyle='rgba(80,60,30,.25)';c.beginPath();c.ellipse(bx+20*u,by,34*u,6*u,0,0,PI*2);c.fill();
  c.fillStyle=vg(c,0,H*.86,0,H,[[0,'rgba(60,40,20,0)'],[1,'rgba(60,40,20,.3)']]);c.fillRect(0,H*.86,W,H*.14);
  return data}
function kbprovingDyn(g,W,H,t,o,d){if(!d||!d.pen)return;var u=min(W,H)/400;g.save();d.pen.forEach(function(q,i){g.fillStyle=q[2];g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0]+22*u,q[1]+5*u+sin(t*4+i)*3*u);g.lineTo(q[0],q[1]+11*u);g.fill()});
  g.globalCompositeOperation='lighter';glow(g,d.bell[0],d.bell[1],20*u,'#fff0a0',.15+.1*sin(t*2));g.restore()}
BG.kbproving={st:kbprovingSt,dyn:kbprovingDyn};

/* ---------- helpers: brick courses on a wall face ---------- */
function brickFace(c,V,X,D0,D1,Y0,Y1,rows,cols,base,R,u,dark){for(var r=0;r<rows;r++)for(var k=0;k<cols;k++){var off=(r%2)*.5/cols,s0=max(0,k/cols+off),s1=min(1,(k+1)/cols+off),v0=r/rows,v1=(r+1)/rows;if(s0>=1)continue;
  var a=onFace(V,X,D0,D1,Y0,Y1,s0,v0),b=onFace(V,X,D0,D1,Y0,Y1,s1,v0),cc=onFace(V,X,D0,D1,Y0,Y1,s1,v1),d=onFace(V,X,D0,D1,Y0,Y1,s0,v1),D=1/lerp(1/D0,1/D1,(s0+s1)/2),f=min(1,(D-D0)/(D1-D0));
  var col=mixc(base,dark,f*.75+R()*.12);quad(c,[a[0]+.6,a[1]-.6],[b[0]-.6,b[1]-.6],[cc[0]-.6,cc[1]+.6],[d[0]+.6,d[1]+.6],col)}}

/* ---------- KACELLAR: the kitchen cellar, brick vaults and a coal glow ---------- */
function kacellarSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.45)},S=max(W,H*.9),XL=-S*.55,XR=S*.55,YF=H*(port?.42:.48),YS=-H*(port?.15:.1),D0=.5,D1=3,data={fire:null,onion:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#140a06';c.fillRect(0,0,W,H);
  // barrel vault: arched ribs from the springing line, far to near
  for(var d=D1;d>=D0;d-=.08){var l=p(XL,YS,d),r=p(XR,YS,d),rr=(r[0]-l[0])/2,f=min(1,(d-D0)/(D1-D0));c.fillStyle=mixc(((d*12|0)%2)?'#6a3a24':'#5a3220','#140a06',f*.8);c.beginPath();c.ellipse((l[0]+r[0])/2,l[1],rr,rr*.55,0,PI,PI*2);c.fill();
    if(((d*100|0)%40)<8){c.strokeStyle=mixc('#3a1e12','#140a06',f*.7);c.lineWidth=max(1,5*u/d);c.beginPath();c.ellipse((l[0]+r[0])/2,l[1],rr,rr*.55,0,PI,PI*2);c.stroke()}}
  // side walls of brick, floor of worn flags
  brickFace(c,V,XL,D0,D1,YF,YS,9,14,'#7a4428',R,u,'#140a06');brickFace(c,V,XR,D0,D1,YF,YS,9,14,'#6a3a22',R,u,'#140a06');
  quad(c,p(XL,YF,D0),p(XR,YF,D0),p(XR,YF,D1),p(XL,YF,D1),vg(c,0,V.y,0,H,[[0,'#2a1a10'],[1,'#3a2414']]));
  for(var r2=0;r2<12;r2++){var d0=D0*Math.pow(D1/D0,r2/12),d1=D0*Math.pow(D1/D0,(r2+1)/12);for(var k=0;k<6;k++){var x0=lerp(XL,XR,(k+(r2%2)*.5)/6),x1=min(XR,lerp(XL,XR,(k+1+(r2%2)*.5)/6));quad(c,p(x0+4*u,YF,d0),p(x1-4*u,YF,d0),p(x1-4*u,YF,d1*.98),p(x0+4*u,YF,d1*.98),rgba(R()<.5?'#4a3020':'#3a2416',.8))}}
  // back wall: brick with the hearth and coal glowing in it
  var bl=p(XL,YF,D1),br=p(XR,YF,D1),bt=p(XL,YS,D1),bw=br[0]-bl[0];c.fillStyle='#4a2818';c.fillRect(bl[0],bt[1]-bw*.28,bw,bl[1]-bt[1]+bw*.28);
  for(var y=bt[1]-bw*.28;y<bl[1];y+=bw*.04)for(var x=bl[0]+((y/(bw*.04)|0)%2)*bw*.04;x<br[0];x+=bw*.08){c.fillStyle=mixc('#6a3a22','#2a160c',R()*.5);c.fillRect(x+1,y+1,bw*.08-2,bw*.04-2)}
  var hx=bl[0]+bw*.5,hy=bl[1],hw=bw*.36,hh=bw*.3;c.fillStyle='#120804';c.fillRect(hx-hw/2,hy-hh,hw,hh);c.beginPath();c.arc(hx,hy-hh,hw/2,PI,0);c.fill();c.fillStyle='#3a2014';c.fillRect(hx-hw*.62,hy-hh-hw*.5-6*u,hw*1.24,8*u);
  for(var i=0;i<14;i++){c.fillStyle=R()<.5?'#ff8a30':'#ffcc60';c.beginPath();c.arc(hx+(R()-.5)*hw*.7,hy-R()*hh*.18,(2+R()*5)*u/D1*1.5,0,PI*2);c.fill()}
  c.save();c.globalCompositeOperation='lighter';glow(c,hx,hy-hh*.15,S*.45,'#ff8a30',.5);c.restore();data.fire=[hx,hy-hh*.15,hw];
  // a big pot on a hook over the coals
  c.fillStyle='#1a1410';c.beginPath();c.ellipse(hx,hy-hh*.45,hw*.22,hw*.17,0,0,PI*2);c.fill();c.strokeStyle='#1a1410';c.lineWidth=2*u;c.beginPath();c.moveTo(hx,hy-hh*.6);c.lineTo(hx,hy-hh-hw*.3);c.stroke();
  // barrels along the left, sacks along the right
  function barrel(X,D){var b=p(X,YF,D),s=S*.09/D;c.fillStyle=vg(c,b[0]-s,0,b[0]+s,0,[[0,'#2a160a'],[.4,'#8a5a30'],[1,'#2a160a']]);c.beginPath();c.moveTo(b[0]-s*.62,b[1]);c.quadraticCurveTo(b[0]-s*.95,b[1]-s*1.2,b[0]-s*.62,b[1]-s*2.4);c.lineTo(b[0]+s*.62,b[1]-s*2.4);c.quadraticCurveTo(b[0]+s*.95,b[1]-s*1.2,b[0]+s*.62,b[1]);c.closePath();c.fill();
    c.fillStyle='#5a3a1e';c.beginPath();c.ellipse(b[0],b[1]-s*2.4,s*.62,s*.14,0,0,PI*2);c.fill();
    c.strokeStyle='#1a1008';c.lineWidth=max(1,3*u/D);[.3,.7,1.7,2.1].forEach(function(f){var w=s*(.62+.22*sin(f/2.4*PI));c.beginPath();c.ellipse(b[0],b[1]-s*f,w,s*.1,0,0,PI);c.stroke()});c.fillStyle='rgba(255,170,90,.12)';c.fillRect(b[0]+s*.2,b[1]-s*2.1,s*.12,s*1.8)}
  [[XL*.85,1],[XL*.82,1.5],[XL*.62,1.2],[XL*.84,2.1],[XL*.84,2.6]].sort(function(a,b){return b[1]-a[1]}).forEach(function(q){barrel(q[0],q[1])});
  function sack(X,D){var b=p(X,YF,D),s=S*.07/D;c.fillStyle=vg(c,b[0]-s,0,b[0]+s,0,[[0,mixc('#8a6a44','#2a1810',min(.7,(D-1)*.3))],[.4,mixc('#b8986a','#3a2414',min(.7,(D-1)*.3))],[1,mixc('#5a4028','#1a0e08',min(.7,(D-1)*.3))]]);c.beginPath();c.moveTo(b[0]-s,b[1]);c.quadraticCurveTo(b[0]-s*1.1,b[1]-s*1.4,b[0]-s*.3,b[1]-s*1.6);c.lineTo(b[0]+s*.3,b[1]-s*1.6);c.quadraticCurveTo(b[0]+s*1.1,b[1]-s*1.4,b[0]+s,b[1]);c.fill();c.strokeStyle='rgba(60,40,20,.5)';c.lineWidth=max(.6,1.5*u/D);c.beginPath();c.moveTo(b[0]-s*.3,b[1]-s*1.5);c.lineTo(b[0]+s*.3,b[1]-s*1.5);c.stroke()}
  [[XR*.84,2.4],[XR*.7,2.2],[XR*.82,1.8],[XR*.84,1.25],[XR*.66,1.1]].sort(function(a,b){return b[1]-a[1]}).forEach(function(q){sack(q[0],q[1])});
  // strings of onions and herbs hanging from the vault
  [[-S*.25,1.3],[S*.2,1.6],[-S*.05,2.1],[S*.35,1.1]].forEach(function(q){var t=p(q[0],YS-H*.05,q[1]),b=p(q[0],YS+H*.22,q[1]),s=1/q[1];c.strokeStyle='#3a2a14';c.lineWidth=max(.6,1.5*u*s);c.beginPath();c.moveTo(t[0],t[1]);c.lineTo(b[0],b[1]);c.stroke();
    for(var k=0;k<7;k++){var y=lerp(t[1],b[1],.3+k/9),x=b[0]+(k%2?1:-1)*5*u*s;c.fillStyle=R()<.7?'#c88a40':'#a8603a';c.beginPath();c.arc(x,y,5*u*s,0,PI*2);c.fill();c.fillStyle='rgba(255,220,160,.3)';c.beginPath();c.arc(x-1.5*u*s,y-1.5*u*s,2*u*s,0,PI*2);c.fill()}data.onion.push([b[0],t[1],b[1]])});
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(10,4,2,0)'],[1,'rgba(10,4,2,.55)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function kacellarDyn(g,W,H,t,o,d){if(!d||!d.fire)return;var u=min(W,H)/400,f=d.fire,k=.75+.25*sin(t*7)*sin(t*2.6);g.save();g.globalCompositeOperation='lighter';glow(g,f[0],f[1],f[2]*1.6*k,'#ff9a40',.35*k);
  for(var i=0;i<8;i++){var q=((t*.5+i/8)%1);g.fillStyle='rgba(255,180,90,'+(1-q)*.8+')';g.fillRect(f[0]+sin(i*3+t)*f[2]*.3,f[1]-q*f[2]*1.2,1.5*u,1.5*u)}g.restore()}
BG.kacellar={st:kacellarSt,dyn:kacellarDyn};

/* ---------- KBUNDER: a low hall of old blocks and a round iron door with a brass hand ---------- */
function kbunderSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.44:.43)},S=max(W,H*.9),XL=-S*.45,XR=S*.45,YF=H*(port?.4:.44),YC=-H*(port?.38:.42),D0=.5,D1=4,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0c0806';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#2a2018',floor:vg(c,0,V.y,0,H,[[0,'#2a2018'],[1,'#3a2e22']]),ceil:'#1a140e',left:'#3a2e22',right:'#30261c'});
  // big blocks on walls and ceiling
  [XL,XR].forEach(function(X){brickFace(c,V,X,D0,D1,YF,YC,5,8,X<0?'#5a4a38':'#4a3c2e',R,u,'#0c0806');
    // tally marks scratched along the wall
    for(var g2=0;g2<10;g2++){var s0=.3+g2*.06,v=.45+R()*.1;for(var m=0;m<5;m++){var a=onFace(V,X*.99,D0,D1,YF,YC,s0+m*.008,v),b=onFace(V,X*.99,D0,D1,YF,YC,s0+m*.008+(m===4?-.03:0),v+.12);c.strokeStyle='rgba(220,200,170,.35)';c.lineWidth=max(.5,1.2*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}});
  for(var r=0;r<14;r++){var d0=D0*Math.pow(D1/D0,r/14),d1=D0*Math.pow(D1/D0,(r+1)/14);for(var k=0;k<4;k++){var x0=lerp(XL,XR,(k+(r%2)*.5)/4),x1=min(XR,lerp(XL,XR,(k+1+(r%2)*.5)/4));quad(c,p(x0+4*u,YF,d0),p(x1-4*u,YF,d0),p(x1-4*u,YF,d1*.97),p(x0+4*u,YF,d1*.97),rgba(R()<.5?'#4a3c2c':'#3a2e22',.8));quad(c,p(x0+4*u,YC,d0),p(x1-4*u,YC,d0),p(x1-4*u,YC,d1*.97),p(x0+4*u,YC,d1*.97),rgba('#2a2018',.8))}}
  // the round iron door in the back wall, the brass hand at its middle
  var dc=p(0,(YF+YC)/2+H*.04,D1),dr=min(XR*.85,(YF-YC)*.42)/D1;c.fillStyle='#1a1614';c.beginPath();c.arc(dc[0],dc[1],dr*1.12,0,PI*2);c.fill();
  c.fillStyle=vg(c,dc[0]-dr,dc[1]-dr,dc[0]+dr,dc[1]+dr,[[0,'#5a5a60'],[.5,'#3a3a40'],[1,'#1e1e22']]);c.beginPath();c.arc(dc[0],dc[1],dr,0,PI*2);c.fill();
  c.strokeStyle='#6a6a72';c.lineWidth=max(1,3*u/D1*2);[.92,.62].forEach(function(f){c.beginPath();c.arc(dc[0],dc[1],dr*f,0,PI*2);c.stroke()});
  for(var i=0;i<16;i++){var a=i/16*PI*2;c.fillStyle='#8a8a92';c.beginPath();c.arc(dc[0]+cos(a)*dr*.78,dc[1]+sin(a)*dr*.78,dr*.035,0,PI*2);c.fill()}
  var hs=dr*.32;c.save();c.translate(dc[0],dc[1]);c.fillStyle=vg(c,-hs,-hs,hs,hs,[[0,'#f0d070'],[1,'#8a6020']]);c.beginPath();c.ellipse(0,hs*.35,hs*.55,hs*.55,0,0,PI*2);c.fill();
  [[-.45,-.35,.5],[-.18,-.75,.55],[.1,-.8,.55],[.36,-.65,.5],[.62,.05,.45]].forEach(function(f){c.save();c.translate(f[0]*hs,f[1]*hs*.2);c.rotate(f[0]*.5);c.beginPath();c.ellipse(0,-hs*f[2]*.5,hs*.11,hs*f[2]*.55,0,0,PI*2);c.fill();c.restore()});c.restore();
  data.door=[dc[0],dc[1],dr,hs];
  // broken cages and straw near the front, a drain hole bottom-left
  [[XR*.75,1.1],[XL*.72,1.6]].forEach(function(q){var b=p(q[0],YF,q[1]),s=S*.12/q[1];c.strokeStyle='#3a3a40';c.lineWidth=max(1,3*u/q[1]);for(var k=0;k<6;k++){c.beginPath();c.moveTo(b[0]-s+k*s*.4,b[1]);c.lineTo(b[0]-s+k*s*.4+(k===3?s*.3:0),b[1]-s*(k===3?1.1:1.6));c.stroke()}c.beginPath();c.moveTo(b[0]-s,b[1]-s*1.6);c.lineTo(b[0]+s,b[1]-s*1.6);c.stroke()});
  for(i=0;i<60;i++){var st=p(lerp(XL,XR,R()),YF,lerp(.7,2.5,R())),sd=1;c.strokeStyle=rgba('#c8a860',.35);c.lineWidth=max(.4,1*u);c.beginPath();c.moveTo(st[0],st[1]);c.lineTo(st[0]+(R()-.5)*20*u,st[1]-(R()*4)*u);c.stroke()}
  var dh=p(XL*.6,YF,.9);c.fillStyle='#050403';c.beginPath();c.ellipse(dh[0],dh[1],34*u,9*u,0,0,PI*2);c.fill();c.strokeStyle='#3a3a40';c.lineWidth=1.5*u;for(i=-3;i<=3;i++){c.beginPath();c.moveTo(dh[0]+i*9*u,dh[1]-8*u);c.lineTo(dh[0]+i*9*u,dh[1]+8*u);c.stroke()}
  // the lamp carried low in front lights the walls warm
  c.save();c.globalCompositeOperation='screen';var lg=c.createRadialGradient(W*.5,H*1.05,0,W*.5,H*1.05,S*.7);lg.addColorStop(0,'rgba(255,190,110,.4)');lg.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=lg;c.fillRect(0,0,W,H);c.restore();
  return data}
function kbunderDyn(g,W,H,t,o,d){if(!d||!d.door)return;var u=min(W,H)/400,q=d.door,b=.7+.3*sin(t*1.2);g.save();g.globalCompositeOperation='lighter';glow(g,q[0],q[1],q[3]*2.2*b,'#ffc850',.4*b);
  for(var i=0;i<3;i++){var f=((t*.25+i/3)%1);g.strokeStyle='rgba(255,210,120,'+(.3*(1-f))+')';g.lineWidth=2*u;g.beginPath();g.arc(q[0],q[1],q[2]*(1+f*.8),0,PI*2);g.stroke()}g.restore()}
BG.kbunder={st:kbunderSt,dyn:kbunderDyn};

/* ---------- KBSTAIR: inside the old bell tower, a stair winding up the wall ---------- */
function kbstairSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,cx=W*.5,S=max(W,H),rw=W*(port?.62:.55),data={shafts:[],eyes:null};
  c.fillStyle='#0a0a0e';c.fillRect(0,0,W,H);
  // the round tower wall seen from inside, stone courses curving at both sides
  var bg=c.createLinearGradient(0,0,W,0);bg.addColorStop(0,'#0c0c10');bg.addColorStop(.25,'#2a2a30');bg.addColorStop(.5,'#34343a');bg.addColorStop(.75,'#2a2a30');bg.addColorStop(1,'#0c0c10');c.fillStyle=bg;c.fillRect(0,0,W,H);
  for(var y=0;y<H;y+=14*u){var row=(y/(14*u))|0;for(var a=-1;a<1;a+=.08){var a2=a+((row%2)*.04),x0=cx+Math.sin(a2*PI/2)*rw,x1=cx+Math.sin((a2+.08)*PI/2)*rw;if(x1<x0)continue;c.fillStyle=mixc('#3a3a42','#0a0a0e',abs(a2)*.85+R()*.1);c.fillRect(x0+.8,y+.8,x1-x0-1.6,14*u-1.6)}}
  // slit windows with shafts of gold light falling across
  [[.28,.2],[.72,.45],[.35,.7]].forEach(function(q){var wx=W*q[0],wy=H*q[1],ww=8*u,wh=50*u;c.fillStyle='#fff0c8';c.fillRect(wx-ww/2,wy,ww,wh);c.beginPath();c.arc(wx,wy,ww/2,PI,0);c.fill();
    c.save();c.globalCompositeOperation='screen';var dir=q[0]<.5?1:-1;c.fillStyle=vg(c,wx,wy,wx+dir*W*.5,wy+H*.4,[[0,'rgba(255,220,150,.3)'],[1,'rgba(255,220,150,0)']]);poly(c,[wx-ww/2,wy,wx+ww/2,wy+wh,wx+dir*W*.55,wy+H*.45+wh,wx+dir*W*.5,wy+H*.3]);c.fill();glow(c,wx,wy+wh/2,40*u,'#ffd890',.4);c.restore();data.shafts.push([wx,wy,dir])});
  // the stair: wedge steps climbing from bottom left around to top right
  var n=port?26:22;for(var i=0;i<n;i++){var f=i/n,ang=-1+f*2,x=cx+Math.sin(ang*PI/2*.95)*rw*.98,y=H*.92-f*H*.95,sw=(26+18*cos(ang*PI/2))*u,sh=9*u,depth=cos(ang*PI/2);
    if(y<-20*u)continue;c.fillStyle=mixc('#5a5a62','#1a1a20',1-depth*.8);poly(c,[x-sw*.6,y,x+sw*.6,y,x+sw*.6,y+sh,x-sw*.6,y+sh]);c.fill();c.fillStyle=mixc('#8a8a92','#2a2a30',1-depth*.8);c.fillRect(x-sw*.6,y,sw*1.2,2*u);
    c.fillStyle=mixc('#24242a','#0a0a0e',1-depth*.6);poly(c,[x-sw*.6,y+sh,x+sw*.6,y+sh,x+sw*.4,y+sh+H*.05,x-sw*.4,y+sh+H*.05]);c.fill()}
  // a stone warden in a niche: a hooded figure, hands on a sword point-down
  var nx=W*(port?.68:.62),ny=H*.62,nw=60*u,nh=120*u;c.fillStyle='#0c0c10';c.fillRect(nx-nw/2,ny-nh,nw,nh);c.beginPath();c.arc(nx,ny-nh,nw/2,PI,0);c.fill();
  c.fillStyle='#4a4a52';c.beginPath();c.moveTo(nx-nw*.38,ny);c.lineTo(nx-nw*.3,ny-nh*.65);c.quadraticCurveTo(nx,ny-nh*1.12,nx+nw*.3,ny-nh*.65);c.lineTo(nx+nw*.38,ny);c.fill();
  c.fillStyle='#14141a';c.beginPath();c.ellipse(nx,ny-nh*.7,nw*.16,nw*.2,0,0,PI*2);c.fill();c.fillStyle='#6a6a72';c.fillRect(nx-1.5*u,ny-nh*.45,3*u,nh*.45);c.fillRect(nx-nw*.18,ny-nh*.45,nw*.36,3*u);c.fillStyle='#5a5a62';c.beginPath();c.arc(nx,ny-nh*.48,nw*.1,0,PI*2);c.fill();
  data.eyes=[nx,ny-nh*.72,nw*.06];
  // the bell above, a dark mouth, and its rope hanging down the middle
  c.fillStyle='#1a140a';c.beginPath();c.ellipse(cx,-H*.02,W*.16,H*.08,0,0,PI*2);c.fill();c.fillStyle='#6a4a20';c.beginPath();c.ellipse(cx,H*.05,W*.15,H*.02,0,0,PI*2);c.fill();c.fillStyle='#050403';c.beginPath();c.ellipse(cx,H*.055,W*.12,H*.014,0,0,PI*2);c.fill();
  data.rope=[cx,H*.06,H*.8];
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(2,2,4,0)'],[1,'rgba(2,2,4,.6)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function kbstairDyn(g,W,H,t,o,d){if(!d||!d.rope)return;var u=min(W,H)/400,r=d.rope;g.save();g.strokeStyle='#8a6a40';g.lineWidth=3*u;g.beginPath();g.moveTo(r[0],r[1]);g.quadraticCurveTo(r[0]+sin(t*.8)*10*u,r[1]+(r[2]-r[1])*.5,r[0]+sin(t*.8-.6)*16*u,r[2]);g.stroke();
  g.fillStyle='#6a4a20';g.beginPath();g.ellipse(r[0]+sin(t*.8-.6)*16*u,r[2],4*u,9*u,0,0,PI*2);g.fill();
  g.globalCompositeOperation='lighter';var e=d.eyes,b=.6+.4*sin(t*1.5);[-1,1].forEach(function(s){glow(g,e[0]+s*e[2]*1.4,e[1],e[2]*3,'#ff6a20',.6*b)});
  d.shafts.forEach(function(s,i){for(var k=0;k<6;k++){var f=((t*.04+k/6+i*.3)%1);g.fillStyle='rgba(255,230,170,'+(.3*sin(f*PI))+')';g.fillRect(s[0]+s[2]*f*W*.45,s[1]+f*H*.35+sin(t+k)*6*u,1.4*u,1.4*u)}});g.restore()}
BG.kbstair={st:kbstairSt,dyn:kbstairDyn};

/* ---------- TITLE: the canal city at night from high up, the tower's light far off ---------- */
function titleSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.42:.46),S=max(W,H),tx=W*(port?.68:.7),data={wins:[],tower:null,clouds:[]};
  c.fillStyle='#04060e';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#02030a','#0a1028','#1e2848',u);
  for(var i=0;i<W*H/2500;i++){var s=R();c.fillStyle='rgba(220,230,255,'+(.2+s*.7)+')';c.fillRect(R()*W,R()*hz*.85,(s>.97?1.6:.9)*u*.7,(s>.97?1.6:.9)*u*.7)}
  var mx=W*(port?.26:.2),my=H*(port?.14:.16);c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.35,'#8aa0d8',.3);c.restore();c.fillStyle='#f0f2ff';c.beginPath();c.arc(mx,my,18*u,0,PI*2);c.fill();c.fillStyle='rgba(150,160,200,.3)';[[-5,-3,4],[5,5,4]].forEach(function(q){c.beginPath();c.arc(mx+q[0]*u,my+q[1]*u,q[2]*u,0,PI*2);c.fill()});
  clouds(c,W,H,my-H*.04,hz*.75,R,'#141a34','#7a8ac0',u,8);
  // far hills on the horizon
  c.fillStyle='#0c1022';c.beginPath();c.moveTo(0,hz);for(var x=0;x<=W;x+=W/20)c.lineTo(x,hz-(6+R()*14)*u*(1+sin(x/W*5)));c.lineTo(W,hz+2);c.fill();
  // the city below in bands, far to near: roofs, lit windows, canals between
  for(var L=0;L<7;L++){var f=L/6,base=hz+(H-hz)*(.04+Math.pow(f,1.5)*.9),sz=(.35+f*1.3)*u,col=mixc('#1a2038','#070810',f*.6);
    var x=-20*u;while(x<W+20*u){var bw=(24+R()*36)*sz,bh=(16+R()*30)*sz*(R()<.08?2.4:1),pk=(8+R()*14)*sz;c.fillStyle=col;c.fillRect(x,base-bh,bw,bh+(H-base));poly(c,[x-2*sz,base-bh,x+bw/2,base-bh-pk,x+bw+2*sz,base-bh]);c.fill();
      c.fillStyle=rgba('#8a9ad0',.18*(1-f*.6));poly(c,[x+bw/2,base-bh-pk,x+bw+2*sz,base-bh,x+bw,base-bh+1*sz,x+bw/2,base-bh-pk+1.5*sz]);c.fill();
      for(var wy=base-bh+5*sz;wy<base-3*sz;wy+=7*sz)for(var wx=x+4*sz;wx<x+bw-5*sz;wx+=7*sz)if(R()<.28){var wc=R()<.85?'#ffc870':'#ffe8b0';c.fillStyle=wc;c.fillRect(wx,wy,3*sz,4*sz);if(R()<.15)data.wins.push([wx,wy,3*sz,4*sz])}
      x+=bw+R()*2*sz}
    // a canal running across in front of this band, with reflections
    if(L%2===1){var cy=base+2*sz,ch=8*sz;c.fillStyle='#0a1430';c.fillRect(0,cy,W,ch);c.save();c.globalCompositeOperation='screen';for(var k=0;k<40;k++){c.fillStyle='rgba(255,200,120,'+(.1+R()*.25)+')';c.fillRect(R()*W,cy+R()*ch,(4+R()*14)*sz,.8*sz)}c.restore()}
    c.fillStyle=rgba('#2a3460',.1*(1-f));c.fillRect(0,0,W,base)}
  // the tower far off, its light on top
  var tb=hz+H*.03,th=H*(port?.36:.42),tw=12*u;c.fillStyle='#0a0c1a';poly(c,[tx-tw,tb,tx+tw,tb,tx+tw*.6,tb-th,tx-tw*.6,tb-th]);c.fill();c.fillRect(tx-tw*1.1,tb-th-6*u,tw*2.2,6*u);poly(c,[tx-tw*.6,tb-th-6*u,tx+tw*.6,tb-th-6*u,tx,tb-th-30*u]);c.fill();
  for(i=0;i<8;i++){c.fillStyle='rgba(255,210,140,.6)';c.fillRect(tx-1.5*u,tb-th*(.15+i*.1),3*u,4*u)}
  data.tower=[tx,tb-th-14*u];c.save();c.globalCompositeOperation='screen';glow(c,tx,tb-th-14*u,S*.25,'#ffe0a0',.45);c.restore();
  // mist lying over the city
  for(i=0;i<10;i++){var fx=R()*W,fy=lerp(hz,H*.85,R()),fw=(120+R()*240)*u,gr=c.createRadialGradient(fx,fy,0,fx,fy,fw);gr.addColorStop(0,'rgba(120,140,200,.12)');gr.addColorStop(1,'rgba(120,140,200,0)');c.save();c.translate(fx,fy);c.scale(1,.2);c.translate(-fx,-fy);c.fillStyle=gr;c.fillRect(fx-fw,fy-fw,fw*2,fw*2);c.restore()}
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(2,3,8,0)'],[1,'rgba(2,3,8,.55)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function titleDyn(g,W,H,t,o,d){if(!d||!d.tower)return;var u=min(W,H)/400,T=d.tower;g.save();
  d.wins.forEach(function(w,i){if(sin(t*.7+i*2.3)>.92){g.fillStyle='#0a0c18';g.fillRect(w[0],w[1],w[2],w[3])}});
  g.globalCompositeOperation='lighter';var p=.7+.3*sin(t*1.4);glow(g,T[0],T[1],40*u*p,'#fff0c0',.7*p);var a=t*.6,L=max(W,H)*.6;
  [a,a+PI].forEach(function(an){var gr=g.createLinearGradient(T[0],T[1],T[0]+cos(an)*L,T[1]+sin(an)*L*.15);gr.addColorStop(0,'rgba(255,240,200,.3)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.beginPath();g.moveTo(T[0],T[1]);g.lineTo(T[0]+cos(an)*L,T[1]+sin(an)*L*.15-L*.03);g.lineTo(T[0]+cos(an)*L,T[1]+sin(an)*L*.15+L*.03);g.fill()});g.restore()}
BG.title={st:titleSt,dyn:titleDyn};

/* ---------- RIFT: a torn red sky, broken land floating, cracks of fire ---------- */
function riftSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.58:.6),S=max(W,H),data={rocks:[],bolts:[]};
  c.fillStyle='#1a0404';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#140202','#6a1608','#ff7a30',u);
  c.save();c.globalCompositeOperation='screen';glow(c,W*.5,hz,S*.6,'#ff6a20',.45);c.restore();
  // heavy rolling clouds, lit from below
  for(var i=0;i<26;i++){var x=R()*W*1.2-W*.1,y=R()*hz*.55,w=(80+R()*200)*u,h=w*(.25+R()*.15);var gr=c.createLinearGradient(0,y-h,0,y+h);gr.addColorStop(0,'rgba(40,6,4,.85)');gr.addColorStop(.7,'rgba(110,24,10,.8)');gr.addColorStop(1,'rgba(255,120,50,.55)');c.fillStyle=gr;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()}
  // dark spires on the horizon
  for(i=0;i<(port?10:18);i++){var x=R()*W,h=(30+R()*120)*u,w=(5+R()*10)*u;c.fillStyle='#120404';poly(c,[x-w,hz+4*u,x+w,hz+4*u,x+w*.2,hz-h,x-w*.1,hz-h-6*u]);c.fill()}
  c.fillStyle='#160404';c.beginPath();c.moveTo(0,hz);for(var x=0;x<=W;x+=W/24)c.lineTo(x,hz-(R()*10)*u);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  // broken land: dark plates with glowing cracks running between them
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#2a0806'],[1,'#120202']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';function crack(x,y,a,len,w,dep){var px=x,py=y;c.strokeStyle='rgba(255,110,30,.8)';c.lineWidth=w;c.beginPath();c.moveTo(px,py);for(var k=0;k<6;k++){a+=(R()-.5)*.9;px+=cos(a)*len/6;py+=sin(a)*len/6*.45;c.lineTo(px,py)}c.stroke();c.strokeStyle='rgba(255,230,150,.7)';c.lineWidth=w*.3;c.stroke();
    if(dep>0)for(var b2=0;b2<2;b2++)crack(lerp(x,px,.3+R()*.5),lerp(y,py,.3+R()*.5),a+(R()-.5)*2,len*.5,w*.6,dep-1)}
  for(i=0;i<16;i++){var y0=lerp(hz+5*u,H,Math.pow(R(),.7)),dp=(y0-hz)/(H-hz);crack(R()*W,y0,(R()-.5)*PI,(30+R()*120)*u*(.3+dp),(1+dp*3.5)*u,2)}c.restore();
  // plates of dark rock raised along the cracks
  for(i=0;i<20;i++){var y0=lerp(hz+8*u,H,Math.pow(R(),.7)),dp=(y0-hz)/(H-hz),pw=(20+R()*60)*u*(.3+dp);c.fillStyle=R()<.5?'#2a0a06':'#200604';poly(c,[R()*W-pw,y0,0,0,0,0]);var x0=R()*W;poly(c,[x0-pw,y0,x0-pw*.6,y0-pw*.12,x0+pw*.7,y0-pw*.1,x0+pw,y0,x0+pw*.4,y0+pw*.08]);c.fill();c.fillStyle='rgba(255,120,50,.18)';c.fillRect(x0-pw*.6,y0-pw*.12,pw*1.3,1.2*u)}
  // rocks floating above the land: flat broken tops, jagged roots hanging under, lit from below
  for(i=0;i<(port?6:9);i++){var rx=R()*W,ry=lerp(H*.12,hz-H*.08,R()),rs=(14+R()*40)*u;data.rocks.push([rx,ry,rs,R()*6]);
    var top=[],bot=[],n=7;for(var k=0;k<=n;k++){var f=k/n,x=rx-rs+f*rs*2;top.push([x,ry-rs*.18*sin(f*PI)-(R()-.5)*rs*.12]);bot.push([x,ry+rs*(.2+1.1*sin(f*PI)*(.5+R()*.6))])}
    c.fillStyle='#2a0a06';c.beginPath();c.moveTo(top[0][0],top[0][1]);top.forEach(function(q){c.lineTo(q[0],q[1])});for(k=n;k>=0;k--)c.lineTo(bot[k][0],bot[k][1]);c.fill();
    var lg=c.createLinearGradient(0,ry,0,ry+rs*1.2);lg.addColorStop(0,'rgba(255,120,50,0)');lg.addColorStop(1,'rgba(255,140,60,.55)');c.fillStyle=lg;c.fill();
    c.fillStyle='#4a1a10';c.beginPath();c.moveTo(top[0][0],top[0][1]);top.forEach(function(q){c.lineTo(q[0],q[1])});for(k=n;k>=0;k--)c.lineTo(top[k][0],top[k][1]+rs*.14);c.fill();
    c.strokeStyle='rgba(255,170,110,.35)';c.lineWidth=u;c.beginPath();top.forEach(function(q,k){if(k)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});c.stroke()}
  for(i=0;i<5;i++)data.bolts.push([R()*W,R()*hz*.4,R()*10]);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(10,0,0,0)'],[1,'rgba(10,0,0,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function riftDyn(g,W,H,t,o,d){if(!d||!d.bolts)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  d.bolts.forEach(function(b,i){var ph=(t*.5+b[2])%5;if(ph<.25){var R2=RNGl(floor(t*4)+i),x=b[0],y=b[1];g.strokeStyle='rgba(255,220,180,'+(1-ph*4)+')';g.lineWidth=2*u;g.beginPath();g.moveTo(x,y);for(var k=0;k<8;k++){x+=(R2()-.5)*30*u;y+=(10+R2()*20)*u;g.lineTo(x,y)}g.stroke();glow(g,b[0],b[1],80*u,'#ffb080',.3*(1-ph*4))}});
  d.rocks.forEach(function(r,i){glow(g,r[0],r[1]+r[2]*.6+sin(t+r[3])*3*u,r[2]*1.6,'#ff7030',.18+.06*sin(t*2+i))});g.restore()}
function RNGl(s){var x=(s*9301+49297)%233280;return function(){x=(x*9301+49297)%233280;return x/233280}}
BG.rift={st:riftSt,dyn:riftDyn};

/* ---------- TOWER: the top of a tower above the clouds at sunset ---------- */
function towerSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.42:.45),S=max(W,H),sx=W*.5,sy=hz-H*.03,cx=W*.5,cy=H*(port?.78:.78),rx=max(W*.62,H*.45),ry=rx*(port?.24:.2),data={};
  c.fillStyle='#2a1838';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#1a1040','#8a4a8a','#ffc090',u);for(var i=0;i<W*H/9000;i++){c.fillStyle='rgba(255,240,255,'+(.2+R()*.5)+')';c.fillRect(R()*W,R()*hz*.4,u*.8,u*.8)}
  c.save();c.globalCompositeOperation='screen';glow(c,sx,sy,S*.6,'#ffb070',.55);c.restore();c.fillStyle='#fff4d8';c.beginPath();c.arc(sx,sy,26*u,PI,0);c.fill();
  // a sea of clouds below the horizon, banks rolling toward us
  c.fillStyle='#c88a9a';c.fillRect(0,hz,W,H-hz);
  for(var L=0;L<7;L++){var f=L/6,y=hz+(H-hz)*Math.pow(f,1.3)*.9,col=mixc('#ffd0b0','#8a5a8a',f*.7),sh=mixc('#c88a9a','#4a2a5a',f*.7);
    for(var k=0;k<(10+L*2);k++){var x=R()*W*1.2-W*.1,r=(30+f*120)*u*(.7+R()*.6);c.fillStyle=sh;c.beginPath();c.arc(x,y+r*.25,r,PI,0);c.fill();c.fillStyle=col;c.beginPath();c.arc(x-r*.1,y+r*.15,r*.92,PI*1.05,PI*1.75);c.lineTo(x,y+r*.15);c.fill()}}
  // spires poking through the clouds far off
  [[.12,60],[.86,90],[.3,40]].forEach(function(q){var x=W*q[0],h=q[1]*u;c.fillStyle='#4a2a5a';poly(c,[x-6*u,hz+8*u,x+6*u,hz+8*u,x+2*u,hz-h,x-2*u,hz-h]);c.fill();c.fillStyle='rgba(255,200,150,.4)';c.fillRect(x-1*u,hz-h,2*u,h*.8)});
  // the platform: stone disc with a carved ring, broken columns at the edges
  c.fillStyle='#2a1a2a';c.beginPath();c.ellipse(cx,cy+ry*.18,rx,ry,0,0,PI);c.lineTo(cx-rx,H);c.lineTo(cx+rx,H);c.fill();
  c.fillStyle=vg(c,0,cy-ry,0,cy+ry,[[0,'#b8a0a8'],[1,'#8a7080']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,PI*2);c.fill();
  for(i=0;i<16;i++){var a=i/16*PI*2;c.strokeStyle='rgba(60,40,60,.35)';c.lineWidth=u;c.beginPath();c.moveTo(cx+cos(a)*rx*.3,cy+sin(a)*ry*.3);c.lineTo(cx+cos(a)*rx,cy+sin(a)*ry);c.stroke()}
  [.95,.7,.3].forEach(function(f,j){c.strokeStyle=j===1?'rgba(255,220,180,.55)':'rgba(60,40,60,.35)';c.lineWidth=(j===1?2:1)*u;c.beginPath();c.ellipse(cx,cy,rx*f,ry*f,0,0,PI*2);c.stroke()});
  c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,cy-ry,0,cy,[[0,'rgba(255,190,130,.35)'],[1,'rgba(255,190,130,0)']]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,PI,PI*2);c.fill();c.restore();
  [[-.85,1],[.88,.55],[-.5,.4],[.55,1.1]].forEach(function(q){var a=q[0]<0?PI+.25+(q[0]+1)*.5:-.25-(1-q[0])*.5,px=cx+q[0]*rx*.95,py=cy-ry*.55*(1-abs(q[0])*.4),ch=H*.22*q[1],cw=16*u;
    c.fillStyle=vg(c,px-cw,0,px+cw,0,[[0,'#8a7080'],[.4,'#e0d0d0'],[1,'#7a6070']]);c.fillRect(px-cw/2,py-ch,cw,ch);c.fillStyle='#d8c8c8';poly(c,[px-cw*.6,py-ch,px+cw*.6,py-ch-4*u,px+cw*.3,py-ch+4*u]);c.fill();c.fillStyle='#c8b8b8';c.fillRect(px-cw*.7,py-5*u,cw*1.4,5*u)});
  return data}
BG.tower={st:towerSt,dyn:function(g,W,H,t,o,d){}};

/* ---------- IRONSHIP: night at sea from the deck of an iron steamship ---------- */
function ironshipSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.46:.5),S=max(W,H*.9),V={x:W*.5,y:hz},mx=W*(port?.75:.78),my=H*(port?.15:.17),data={smoke:null,lamp:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#060a14';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#03050c','#0e1830','#24345a',u);
  for(var i=0;i<W*H/4000;i++){c.fillStyle='rgba(220,230,255,'+(.2+R()*.6)+')';c.fillRect(R()*W,R()*hz*.8,u*.8,u*.8)}
  c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.35,'#a8b8e0',.35);c.restore();c.fillStyle='#f2f4ff';c.beginPath();c.arc(mx,my,18*u,0,PI*2);c.fill();
  clouds(c,W,H,my-H*.06,hz*.75,R,'#141c34','#c8d4f0',u,9);
  // far headland and its two shore lights
  c.fillStyle='#0a0e1a';c.beginPath();c.moveTo(-10,hz+1);c.quadraticCurveTo(W*.15,hz-18*u,W*.32,hz-6*u);c.lineTo(W*.4,hz+1);c.fill();[[W*.1,hz-10*u],[W*.26,hz-7*u]].forEach(function(q){c.save();c.globalCompositeOperation='lighter';glow(c,q[0],q[1],14*u,'#ffd080',.7);c.restore();data.lamp.push(q)});
  // sea with the moon's path
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#1a2848'],[.3,'#0c1630'],[1,'#040814']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';for(i=0;i<80;i++){var y=hz+Math.pow(R(),1.4)*(H-hz)*.55,w=(4+(y-hz)/H*120)*u*(.3+R()*.8);c.fillStyle='rgba(220,230,255,'+(.15+R()*.45)+')';c.fillRect(mx-w/2+(R()-.5)*(y-hz)*.3,y,w,max(1,.8*u))}
  for(i=0;i<50;i++){var y=hz+R()*(H-hz)*.6;c.fillStyle='rgba(120,150,220,.08)';c.fillRect(R()*W,y,(20+R()*60)*u,.8*u)}c.restore();
  // the deck: iron plates running toward the bow, rivets
  var DK=H*(port?.62:.58),XL=-S*.45,XR=S*.45,D1=4,D0=(DK-hz)/(H*1.08-hz);
  quad(c,p(XL,DK-hz+hz*0,D0),p(XR,DK-hz,D0),p(XR*.3,DK-hz,D1),p(XL*.3,DK-hz,D1),vg(c,0,hz,0,H,[[0,'#3a3e48'],[1,'#22262e']]));
  var Y=DK-hz;for(var r=0;r<14;r++){var d=D0*Math.pow(D1/D0,r/14),k=lerp(1,.3,(d-D0)/(D1-D0)),a=p(XL*k,Y,d),b=p(XR*k,Y,d);c.strokeStyle='rgba(10,12,16,.6)';c.lineWidth=max(.6,1.5*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
    for(var q=0;q<10;q++){var rv=p(lerp(XL*k,XR*k,q/10),Y,d);var rz=min(2.2*u,1.6*u/d);c.fillStyle='rgba(180,190,210,.3)';c.beginPath();c.arc(rv[0],rv[1],rz,0,PI*2);c.fill()}}
  for(q=-4;q<=4;q++){var a=p(XR*q/4,Y,D0),b=p(XR*.3*q/4,Y,D1);c.strokeStyle='rgba(10,12,16,.45)';c.lineWidth=max(.6,1.2*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // bulwarks converging to the bow
  [-1,1].forEach(function(s){var X0=s===-1?XL:XR,X1=X0*.3,a=p(X0,Y,D0),b=p(X1,Y,D1),a2=p(X0,Y-H*.12,D0),b2=p(X1,Y-H*.12,D1);quad(c,a,b,b2,a2,s<0?'#2a2e38':'#20242c');c.strokeStyle='#8a8070';c.lineWidth=max(1.5,5*u);c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke();
    for(var d=D0+.3;d<D1;d*=1.35){var k=lerp(X0,X1,(1/D0-1/d)/(1/D0-1/D1)),s0=p(k,Y,d),s1=p(k,Y-H*.12,d);c.strokeStyle='#14161c';c.lineWidth=max(1,4*u/d);c.beginPath();c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.stroke()}});
  // the funnel behind the mast
  var fx=W*(port?.3:.36),fb=p(0,Y,2.6)[1],fw=26*u,fh=H*(port?.4:.42);c.fillStyle=vg(c,fx-fw,0,fx+fw,0,[[0,'#14161c'],[.4,'#3a3e48'],[1,'#101216']]);c.fillRect(fx-fw/2,fb-fh,fw,fh);c.fillStyle='#8a2020';c.fillRect(fx-fw/2,fb-fh,fw,fh*.12);c.fillStyle='#0a0a0e';c.fillRect(fx-fw*.55,fb-fh-3*u,fw*1.1,4*u);data.smoke=[fx,fb-fh,u];
  // mast with shrouds and sails
  var mb=p(0,Y,2),mt=[mb[0],H*.02],mw=7*u;c.fillStyle='#5a4a3a';c.fillRect(mb[0]-mw/2,mt[1],mw,mb[1]-mt[1]);
  [-1,1].forEach(function(s){for(var k=0;k<4;k++){var a=p(s*S*.4*(1-k*.08),Y-H*.12,1.6+k*.15);c.strokeStyle='rgba(30,30,36,.8)';c.lineWidth=u;c.beginPath();c.moveTo(mb[0],mt[1]+H*.08);c.lineTo(a[0],a[1]);c.stroke()}});
  var ys=[H*.1,H*.3];ys.forEach(function(y,j){var w=(j?140:100)*u,h=(j?H*.2:H*.13);c.fillStyle='#5a4a3a';c.fillRect(mb[0]-w*.55,y-3*u,w*1.1,4*u);
    var gr=c.createLinearGradient(mb[0]-w/2,0,mb[0]+w/2,0);gr.addColorStop(0,'#8a8ca0');gr.addColorStop(.5,'#d8dcec');gr.addColorStop(1,'#6a6c80');c.fillStyle=gr;c.beginPath();c.moveTo(mb[0]-w/2,y);c.lineTo(mb[0]+w/2,y);c.quadraticCurveTo(mb[0]+w*.62,y+h*.5,mb[0]+w*.48,y+h);c.quadraticCurveTo(mb[0],y+h*1.12,mb[0]-w*.48,y+h);c.quadraticCurveTo(mb[0]-w*.62,y+h*.5,mb[0]-w/2,y);c.fill();
    c.strokeStyle='rgba(60,60,80,.35)';c.lineWidth=u;for(var k=1;k<4;k++){c.beginPath();c.moveTo(mb[0]-w/2+w*k/4,y);c.quadraticCurveTo(mb[0]-w/2+w*k/4+(k-2)*4*u,y+h*.6,mb[0]-w*.48+w*.96*k/4,y+h*1.05);c.stroke()}});
  // deck gear: a ventilator cowl, coiled chain, the capstan
  var vc=p(XR*.55,Y,1.2),vs=1/1.2;c.fillStyle='#2a2e38';c.fillRect(vc[0]-6*u*vs,vc[1]-50*u*vs,12*u*vs,50*u*vs);c.fillStyle='#8a2020';c.beginPath();c.ellipse(vc[0]-4*u*vs,vc[1]-54*u*vs,14*u*vs,12*u*vs,-.4,0,PI*2);c.fill();c.fillStyle='#14161c';c.beginPath();c.ellipse(vc[0]-8*u*vs,vc[1]-54*u*vs,8*u*vs,8*u*vs,-.4,0,PI*2);c.fill();
  var cp=p(XL*.4,Y,1.5),cs=1/1.5;c.fillStyle='#3a3e48';c.beginPath();c.ellipse(cp[0],cp[1]-24*u*cs,22*u*cs,7*u*cs,0,0,PI*2);c.fill();c.fillRect(cp[0]-16*u*cs,cp[1]-24*u*cs,32*u*cs,24*u*cs);c.fillStyle='#5a5e68';c.beginPath();c.ellipse(cp[0],cp[1]-24*u*cs,16*u*cs,5*u*cs,0,0,PI*2);c.fill();
  var ch=p(XR*.2,Y,1.1);c.strokeStyle='#5a5a62';c.lineWidth=3*u;for(var k=0;k<4;k++){c.beginPath();c.ellipse(ch[0],ch[1]-k*3*u,(26-k*4)*u,(7-k)*u,0,0,PI*2);c.stroke()}
  // a lamp on the bulwark
  var lp=p(XL*.95,Y-H*.12,1.1);c.fillStyle='#ffd890';c.fillRect(lp[0]-5*u,lp[1]-16*u,10*u,14*u);c.save();c.globalCompositeOperation='lighter';glow(c,lp[0],lp[1]-9*u,S*.2,'#ffc070',.45);c.restore();data.lamp.push([lp[0],lp[1]-9*u,1]);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,3,6,0)'],[1,'rgba(2,3,6,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function ironshipDyn(g,W,H,t,o,d){if(!d||!d.smoke)return;var s=d.smoke,u=s[2];g.save();for(var k=0;k<8;k++){var q=((t*.08+k/8)%1);g.fillStyle='rgba(40,44,54,'+.5*(1-q)+')';g.beginPath();g.arc(s[0]-q*160*u,s[1]-q*80*u-sin(q*3)*10*u,(10+q*40)*u,0,PI*2);g.fill()}
  g.globalCompositeOperation='lighter';var l=d.lamp[d.lamp.length-1],f=.85+.15*sin(t*6)*sin(t*1.7);glow(g,l[0],l[1],40*u*f,'#ffc070',.25*f);g.restore()}
BG.ironship={st:ironshipSt,dyn:ironshipDyn};

/* ---------- CALDER: a gold city on a cliff at sunset, white stairs cut into the rock ---------- */
function calderSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,S=max(W,H),cl=H*(port?.34:.36),pl=H*(port?.74:.72),data={lamps:[],bell:null};
  c.fillStyle='#3a2018';c.fillRect(0,0,W,H);sky(c,W,H,cl,R,'#2a2050','#c86a58','#ffc070',u);
  c.save();c.globalCompositeOperation='screen';glow(c,W*.8,cl,S*.5,'#ffb060',.5);c.restore();
  for(var i=0;i<8;i++){var y=R()*cl*.8,x=R()*W,w=(100+R()*200)*u;c.fillStyle='rgba(120,60,80,.5)';c.fillRect(x-w/2,y,w,3*u+R()*4*u);c.fillStyle='rgba(255,200,120,.6)';c.fillRect(x-w/2+10*u,y+3*u,w-20*u,1.5*u)}
  // the city along the cliff edge: domes and towers, hazy row behind
  var x=-10*u;while(x<W){var bw=(20+R()*26)*u,bh=(14+R()*30)*u;c.fillStyle='#c89a6a';c.fillRect(x,cl-bh,bw,bh+4*u);if(R()<.3){c.fillStyle='#d8aa6a';c.beginPath();c.arc(x+bw/2,cl-bh,bw*.4,PI,0);c.fill()}x+=bw}
  x=-20*u;while(x<W){var bw=(26+R()*36)*u,bh=(20+R()*36)*u;var col=['#e8c088','#f0d098','#d8b078'][floor(R()*3)];c.fillStyle=col;c.fillRect(x,cl-bh+10*u,bw,bh);
    if(R()<.35){c.fillStyle='#e8b850';c.beginPath();c.arc(x+bw/2,cl-bh+10*u,bw*.35,PI,0);c.fill();c.fillStyle='#fff0c0';c.fillRect(x+bw/2-1*u,cl-bh+10*u-bw*.35-8*u,2*u,8*u)}
    for(var k=0;k<3;k++){c.fillStyle=R()<.5?'#ffe8a8':'#6a4a3a';c.fillRect(x+bw*(.15+k*.28),cl-bh*.6+10*u,bw*.12,bh*.2)}x+=bw}
  var bx=W*(port?.2:.15);c.fillStyle='#d8a868';c.fillRect(bx-9*u,cl-90*u,18*u,90*u);c.fillStyle='#b87840';poly(c,[bx-12*u,cl-90*u,bx+12*u,cl-90*u,bx,cl-115*u]);c.fill();c.fillStyle='#3a2414';c.fillRect(bx-5*u,cl-80*u,10*u,12*u);data.bell=[bx,cl-74*u];
  // the cliff: layered rock lit gold on its ledges, ivy hanging
  c.fillStyle=vg(c,0,cl,0,pl,[[0,'#8a5a3a'],[.5,'#6a4028'],[1,'#3a2416']]);c.fillRect(0,cl+4*u,W,pl-cl);
  for(i=0;i<9;i++){var y=lerp(cl+8*u,pl-10*u,i/9)+R()*6*u;c.fillStyle='rgba(30,16,8,.35)';c.beginPath();c.moveTo(0,y);for(var xx=0;xx<=W;xx+=W/14)c.lineTo(xx,y+(R()-.5)*8*u);c.lineTo(W,y+5*u);c.lineTo(0,y+5*u);c.fill();c.fillStyle='rgba(255,190,110,.25)';c.fillRect(0,y-1.5*u,W,1.5*u)}
  for(i=0;i<16;i++){var ix=R()*W,iy=cl+4*u,il=(20+R()*80)*u;c.strokeStyle='rgba(60,90,40,.7)';c.lineWidth=(2+R()*3)*u;c.beginPath();c.moveTo(ix,iy);c.quadraticCurveTo(ix+(R()-.5)*20*u,iy+il*.5,ix+(R()-.5)*10*u,iy+il);c.stroke()}
  // the white switchback stair with a lamp at every turn
  var sx0=W*(port?.62:.6),sw=W*(port?.25:.16),fl=6,fh=(pl-cl)/fl;for(var f=0;f<fl;f++){var y0=pl-f*fh,y1=y0-fh,dir=f%2?-1:1,xa=sx0-sw/2*dir,xb=sx0+sw/2*dir;
    c.fillStyle='#f0e8d8';poly(c,[xa,y0,xb,y1+6*u,xb,y1,xa,y0-6*u]);c.fill();c.fillStyle='#b8a890';poly(c,[xa,y0,xb,y1+6*u,xb,y1+10*u,xa,y0+4*u]);c.fill();
    for(var k=1;k<12;k++){var sx=lerp(xa,xb,k/12),sy=lerp(y0,y1+6*u,k/12);c.fillStyle='rgba(120,100,80,.35)';c.fillRect(sx,sy-6*u,1*u,6*u)}
    c.fillStyle='#2a1a10';c.fillRect(xb-1*u,y1-18*u,2*u,18*u);c.fillStyle='#ffe0a0';c.fillRect(xb-3*u,y1-22*u,6*u,6*u);data.lamps.push([xb,y1-19*u])}
  // the plaza in front: white stone with a gold inlay ring
  c.fillStyle=vg(c,0,pl,0,H,[[0,'#f0e4d0'],[1,'#c8b8a0']]);c.fillRect(0,pl,W,H-pl);c.fillStyle='rgba(255,220,160,.5)';c.fillRect(0,pl,W,2*u);
  for(i=1;i<8;i++){var y=pl+(H-pl)*Math.pow(i/8,1.4);c.strokeStyle='rgba(140,120,90,.25)';c.lineWidth=u;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  for(i=-8;i<=8;i++){c.strokeStyle='rgba(140,120,90,.2)';c.beginPath();c.moveTo(W/2+i*W*.06,pl);c.lineTo(W/2+i*W*.2,H);c.stroke()}
  c.strokeStyle='#d8a840';c.lineWidth=3*u;c.beginPath();c.ellipse(W*.5,pl+(H-pl)*.55,W*.32,(H-pl)*.25,0,0,PI*2);c.stroke();
  c.fillStyle=vg(c,0,H*.88,0,H,[[0,'rgba(60,30,10,0)'],[1,'rgba(60,30,10,.3)']]);c.fillRect(0,H*.88,W,H*.12);
  return data}
function calderDyn(g,W,H,t,o,d){if(!d||!d.lamps)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';d.lamps.forEach(function(l,i){var f=.8+.2*sin(t*5+i*2);glow(g,l[0],l[1],16*u*f,'#ffd080',.5*f)});g.restore()}
BG.calder={st:calderSt,dyn:calderDyn};

/* ---------- IRONROW: a narrow street of iron houses under a cliff at night ---------- */
function ironrowSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.48:.5)},S=max(W,H*.9),GY=H*.48,XL=-S*.45,XR=S*.45,DM=7,data={fire:null,wins:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0a0a0e';c.fillRect(0,0,W,H);
  // a strip of night sky high above between the cliff walls
  var sg=c.createLinearGradient(0,0,0,H*.4);sg.addColorStop(0,'#14203a');sg.addColorStop(1,'#0a0e18');c.fillStyle=sg;c.fillRect(0,0,W,H*.4);for(var i=0;i<60;i++){c.fillStyle='rgba(220,230,255,.6)';c.fillRect(W*.3+R()*W*.4,R()*H*.25,u*.8,u*.8)}
  c.fillStyle='#16161c';c.beginPath();c.moveTo(0,0);c.lineTo(W*.32,0);for(var y=0;y<H*.5;y+=H*.05)c.lineTo(W*(.32+(R()-.5)*.04)+y*.1,y);c.lineTo(0,H*.5);c.fill();c.beginPath();c.moveTo(W,0);c.lineTo(W*.68,0);for(y=0;y<H*.5;y+=H*.05)c.lineTo(W*(.68+(R()-.5)*.04)-y*.1,y);c.lineTo(W,H*.5);c.fill();
  // street: wet cobbles
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#1a1a22'],[1,'#2a2a30']]);c.fillRect(0,V.y,W,H-V.y);
  for(var r=0;r<50;r++){var D=1+Math.pow(r/50,2)*(DM-1)*1.2,y=V.y+GY/D,rh=max(.6,GY/D-GY/(D+.15));if(y>H+10)continue;var xa=V.x+XL/D,xb=V.x+XR/D,n=floor((xb-xa)/(rh*2.2))+1;for(var k=0;k<n;k++){var x=xa+(k+(r%2)*.5)*(xb-xa)/n;var tn=R()*30|0;c.fillStyle='rgba('+(46+tn)+','+(48+tn)+','+(58+tn)+',.65)';c.beginPath();c.ellipse(x,y-rh*.3,(xb-xa)/n*.45,rh*.42,0,0,PI*2);c.fill()}}
  // iron houses stacked on both sides, riveted, with lit windows
  [-1,1].forEach(function(sd){var X=sd<0?XL:XR,d=1;while(d<DM){var w=.5+R()*.6,d1=min(DM,d+w),h=H*(port?1.1:.8)*(.7+R()*.5),Y0=GY,Y1=GY-h,col=['#3a3a44','#2e3240','#40363a'][floor(R()*3)],f=min(1,(d-1)/(DM-1));
    var a=p(X,Y0,d),b=p(X,Y0,d1),cc=p(X,Y1,d1),e=p(X,Y1,d);quad(c,a,b,cc,e,vg(c,0,e[1],0,a[1],[[0,mixc(col,'#0a0a0e',.5+f*.3)],[1,mixc(col,'#0a0a0e',f*.5)]]));
    for(var fl=1;fl<6;fl++){var q0=onFace(V,X,d,d1,Y0,Y1,0,fl/6),q1=onFace(V,X,d,d1,Y0,Y1,1,fl/6);c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=max(.6,2*u/d);c.beginPath();c.moveTo(q0[0],q0[1]);c.lineTo(q1[0],q1[1]);c.stroke();
      for(var k=0;k<2;k++){var s0=(k+.25)/2,s1=(k+.65)/2,v0=(fl-.8)/6,v1=(fl-.35)/6,lit=R()<.45;var w0=onFace(V,X,d,d1,Y0,Y1,s0,v0),w1=onFace(V,X,d,d1,Y0,Y1,s1,v0),w2=onFace(V,X,d,d1,Y0,Y1,s1,v1),w3=onFace(V,X,d,d1,Y0,Y1,s0,v1);quad(c,w0,w1,w2,w3,lit?(R()<.5?'#ffb860':'#ffd890'):'#141418');
        if(lit&&R()<.3){var m=onFace(V,X,d,d1,Y0,Y1,(s0+s1)/2,(v0+v1)/2);data.wins.push([m[0],m[1],1/d])}}}
    c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=max(1,3*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.stroke();d=d1}});
  // chains strung across overhead
  for(var d=1.4;d<DM;d*=1.4){var a=p(XL,GY-H*.55,d),b=p(XR,GY-H*.55,d);c.strokeStyle='rgba(80,80,90,.8)';c.lineWidth=max(1,3*u/d);c.setLineDash([4*u/d,3*u/d]);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,a[1]+H*.08/d,b[0],b[1]);c.stroke();c.setLineDash([])}
  // barricade of chain and crates, and a soup pot over a fire pit
  var bc=p(XR*.55,GY,1.6),bs=1/1.6;for(var k=0;k<5;k++){var cx=bc[0]+(k-2)*40*u*bs,cy=bc[1]-(k%2)*36*u*bs;c.fillStyle='#4a3420';c.fillRect(cx-18*u*bs,cy-36*u*bs,36*u*bs,36*u*bs);c.strokeStyle='#2a1a10';c.lineWidth=1.5*u*bs;c.strokeRect(cx-18*u*bs,cy-36*u*bs,36*u*bs,36*u*bs);c.beginPath();c.moveTo(cx-18*u*bs,cy-36*u*bs);c.lineTo(cx+18*u*bs,cy);c.stroke()}
  var fp=p(XL*.45,GY,1.4),fs=1/1.4;c.fillStyle='#2a2a30';c.beginPath();c.ellipse(fp[0],fp[1],34*u*fs,10*u*fs,0,0,PI*2);c.fill();c.fillStyle='#1a1a1e';c.beginPath();c.ellipse(fp[0],fp[1]-34*u*fs,26*u*fs,22*u*fs,0,0,PI*2);c.fill();c.fillStyle='#3a3a40';c.fillRect(fp[0]-28*u*fs,fp[1]-52*u*fs,56*u*fs,5*u*fs);
  c.strokeStyle='#14141a';c.lineWidth=2*u*fs;c.beginPath();c.moveTo(fp[0]-40*u*fs,fp[1]);c.lineTo(fp[0],fp[1]-80*u*fs);c.lineTo(fp[0]+40*u*fs,fp[1]);c.stroke();
  c.save();c.globalCompositeOperation='lighter';glow(c,fp[0],fp[1]-6*u*fs,S*.3,'#ff8a30',.55);c.restore();data.fire=[fp[0],fp[1]-6*u*fs,fs];
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,2,4,0)'],[1,'rgba(2,2,4,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function ironrowDyn(g,W,H,t,o,d){if(!d||!d.fire)return;var u=min(W,H)/400,f=d.fire;g.save();g.globalCompositeOperation='lighter';var k=.75+.25*sin(t*8)*sin(t*2.7);glow(g,f[0],f[1],60*u*f[2]*k,'#ff9a40',.4*k);
  for(var i=0;i<6;i++){var q=((t*.3+i/6)%1);g.fillStyle='rgba(220,220,230,'+.12*(1-q)+')';g.beginPath();g.arc(f[0]+sin(i+t)*10*u,f[1]-40*u*f[2]-q*60*u,(6+q*14)*u,0,PI*2);g.fill()}
  d.wins.forEach(function(w,i){glow(g,w[0],w[1],18*u*w[2],'#ffb860',.12+.05*sin(t+i))});g.restore()}
BG.ironrow={st:ironrowSt,dyn:ironrowDyn};

/* ---------- WEIGHHOUSE: a hall of columns and gold drapes around a great scale ---------- */
function weighhouseSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.46:.45)},S=max(W,H*.9),XL=-S*.55,XR=S*.55,YF=H*(port?.46:.5),YC=-H*(port?.7:.8),D0=.5,D1=3.6,data={};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#1a1620';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#d8d0c8',floor:'#e8e4dc',ceil:'#4a4048',left:'#b8b0a8',right:'#a8a098'});
  // polished black and white marble floor with reflections
  for(var r=0;r<20;r++){var d0=D0*Math.pow(D1/D0,r/20),d1=D0*Math.pow(D1/D0,(r+1)/20);for(var k=0;k<10;k++){if((k+r)%2)continue;var x0=lerp(XL,XR,k/10),x1=lerp(XL,XR,(k+1)/10);quad(c,p(x0,YF,d0),p(x1,YF,d0),p(x1,YF,d1),p(x0,YF,d1),'#1e1a20')}}
  c.save();c.globalCompositeOperation='screen';var fr=p(0,YF,D1);c.fillStyle=vg(c,0,fr[1],0,H,[[0,'rgba(255,240,200,.25)'],[1,'rgba(255,240,200,0)']]);poly(c,[fr[0]-W*.05,fr[1],fr[0]+W*.05,fr[1],fr[0]+W*.25,H,fr[0]-W*.25,H]);c.fill();c.restore();
  // high windows: shafts of light down into the hall
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<3;i++){var wd=.9+i*.9,w0=p(XL,YC+H*.1,wd),w1=p(XL,YC+H*.1,wd+.3),f0=p(XL*.1,YF,wd+.9),f1=p(XL*.1,YF,wd+1.3);c.fillStyle=vg(c,w0[0],w0[1],f0[0],f0[1],[[0,'rgba(255,245,220,.25)'],[1,'rgba(255,245,220,.03)']]);poly(c,[w0[0],w0[1],w1[0],w1[1],f1[0],f1[1],f0[0],f0[1]]);c.fill()}c.restore();
  // the great scale on the back wall
  var sb=p(0,YF,D1),sc=1/D1,bh=H*1.2*sc*(port?1.2:1),bw=S*.9*sc;c.fillStyle='#4a4048';c.fillRect(sb[0]-bw*.4,sb[1]-bh*.06,bw*.8,bh*.06);
  var pole=vg(c,sb[0]-8*u,0,sb[0]+8*u,0,[[0,'#8a6a20'],[.4,'#f0d070'],[1,'#7a5a18']]);c.fillStyle=pole;c.fillRect(sb[0]-6*u,sb[1]-bh,12*u,bh-bh*.06);c.beginPath();poly(c,[sb[0]-16*u,sb[1]-bh,sb[0]+16*u,sb[1]-bh,sb[0],sb[1]-bh-34*u]);c.fill();
  var by=sb[1]-bh*.88;c.fillStyle=pole;c.fillRect(sb[0]-bw/2,by,bw,6*u);[-1,1].forEach(function(s2){var px=sb[0]+s2*bw*.47;c.strokeStyle='#c8a040';c.lineWidth=1.2*u;[-.12,.12].forEach(function(o){c.beginPath();c.moveTo(px,by+6*u);c.lineTo(px+o*bw,by+bh*.38);c.stroke()});
    c.fillStyle=vg(c,px-bw*.15,0,px+bw*.15,0,[[0,'#8a6a20'],[.5,'#f0d070'],[1,'#7a5a18']]);c.beginPath();c.ellipse(px,by+bh*.38,bw*.14,bw*.035,0,0,PI);c.fill()});
  c.save();c.globalCompositeOperation='screen';glow(c,sb[0],by,bw*.6,'#ffd890',.3);c.restore();
  // columns with gold capitals and gold drapes between them
  [XL*.85,XR*.85].forEach(function(X){for(var d=D1-.3;d>=.75;d-=.55){var b=p(X,YF,d),t=p(X,YC+H*.08,d),cw=S*.06/d;c.fillStyle=vg(c,b[0]-cw,0,b[0]+cw,0,[[0,'#a8a098'],[.35,'#f8f4ec'],[1,'#8a8278']]);c.fillRect(b[0]-cw/2,t[1],cw,b[1]-t[1]);
    c.fillStyle='#d8b050';c.fillRect(b[0]-cw*.75,t[1]-cw*.3,cw*1.5,cw*.35);c.fillRect(b[0]-cw*.7,b[1]-cw*.25,cw*1.4,cw*.25);
    var nb=p(X,YC+H*.08,d-.55);if(d-.55>=.6){c.fillStyle='rgba(200,150,40,.85)';c.beginPath();c.moveTo(t[0],t[1]);c.quadraticCurveTo((t[0]+nb[0])/2,(t[1]+nb[1])/2+H*.12/d,nb[0],nb[1]);c.lineTo(nb[0],nb[1]+H*.02/d);c.quadraticCurveTo((t[0]+nb[0])/2,(t[1]+nb[1])/2+H*.15/d,t[0],t[1]+H*.02/d);c.fill()}}});
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(20,16,20,0)'],[1,'rgba(20,16,20,.4)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
BG.weighhouse={st:weighhouseSt,dyn:function(){}};

/* ---------- SCALETOWER: a round room high in a tower, a great round window over the sea ---------- */
function scaletowerSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,S=max(W,H),cx=W*.5,fy=H*(port?.66:.66),data={};
  c.fillStyle='#14101c';c.fillRect(0,0,W,H);
  // curved back wall with stone courses
  var bg=c.createLinearGradient(0,0,W,0);bg.addColorStop(0,'#0c0a12');bg.addColorStop(.5,'#2e2838');bg.addColorStop(1,'#0c0a12');c.fillStyle=bg;c.fillRect(0,0,W,fy);
  var rw=W*.62;for(var y=0;y<fy;y+=12*u){var row=(y/(12*u))|0;for(var a=-1;a<1;a+=.07){var a2=a+(row%2)*.035,x0=cx+Math.sin(a2*PI/2)*rw,x1=cx+Math.sin((a2+.07)*PI/2)*rw;if(x1<x0)continue;c.fillStyle=mixc('#3a3444','#0c0a12',abs(a2)*.9+R()*.08);c.fillRect(x0+.7,y+.7,x1-x0-1.4,12*u-1.4)}}
  // the big round window: dusk sky and the sea far below
  var wr=min(W*.3,H*.24),wy=H*(port?.3:.32);c.save();c.beginPath();c.arc(cx,wy,wr,0,PI*2);c.clip();var sk=c.createLinearGradient(0,wy-wr,0,wy+wr);sk.addColorStop(0,'#2a3a6a');sk.addColorStop(.55,'#ff9a60');sk.addColorStop(.56,'#3a4a7a');sk.addColorStop(1,'#1a2448');c.fillStyle=sk;c.fillRect(cx-wr,wy-wr,wr*2,wr*2);
  c.fillStyle='#fff0c0';c.beginPath();c.arc(cx+wr*.2,wy+wr*.1,wr*.12,PI,0);c.fill();c.fillStyle='rgba(255,200,140,.6)';for(var i=0;i<10;i++)c.fillRect(cx+wr*.2-wr*.12+R()*wr*.24,wy+wr*.13+i*wr*.06,wr*.1*(1-i/10),1.2*u);c.restore();
  c.strokeStyle='#c8a040';c.lineWidth=7*u;c.beginPath();c.arc(cx,wy,wr,0,PI*2);c.stroke();c.lineWidth=2.5*u;for(i=0;i<12;i++){var a=i/12*PI*2;c.beginPath();c.moveTo(cx+cos(a)*wr*.18,wy+sin(a)*wr*.18);c.lineTo(cx+cos(a)*wr,wy+sin(a)*wr);c.stroke()}c.beginPath();c.arc(cx,wy,wr*.18,0,PI*2);c.stroke();
  c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,wy,0,fy+H*.1,[[0,'rgba(255,190,130,.22)'],[1,'rgba(255,190,130,0)']]);poly(c,[cx-wr*.8,wy,cx+wr*.8,wy,cx+wr*1.6,fy+H*.15,cx-wr*1.6,fy+H*.15]);c.fill();c.restore();
  c.fillStyle='#d8b050';c.font='bold '+(wr*.28)+'px serif';c.textAlign='center';c.fillText('VII',cx,wy-wr-10*u);
  // a stair spiralling up along the wall on both sides
  [-1,1].forEach(function(s){for(var k=0;k<12;k++){var f=k/12,x=cx+s*rw*(.98-f*.3),y=fy-f*fy*.95,sw=(22-f*10)*u;c.fillStyle=mixc('#5a5466','#14101c',f*.6);c.fillRect(x-sw/2,y-6*u,sw,6*u);c.fillStyle=mixc('#24202c','#0c0a12',f*.5);c.fillRect(x-sw/2,y,sw,H*.03)}});
  // brass scales on stands either side of the window
  [-1,1].forEach(function(s){var px=cx+s*wr*1.55,py=fy-H*.02;c.fillStyle='#8a6a20';c.fillRect(px-2*u,py-H*.32,4*u,H*.32);c.fillRect(px-wr*.35,py-H*.32,wr*.7,3*u);[-1,1].forEach(function(t2){var qx=px+t2*wr*.32;c.strokeStyle='#c8a040';c.lineWidth=u;c.beginPath();c.moveTo(qx,py-H*.32);c.lineTo(qx,py-H*.2);c.stroke();c.fillStyle='#e8c060';c.beginPath();c.ellipse(qx,py-H*.2,wr*.12,wr*.03,0,0,PI);c.fill()})});
  // the floor: dark stone with a brass ring inlay
  c.fillStyle=vg(c,0,fy,0,H,[[0,'#2a2432'],[1,'#14101c']]);c.fillRect(0,fy,W,H-fy);c.fillStyle='rgba(255,210,150,.25)';c.fillRect(0,fy,W,1.5*u);
  [.42,.32].forEach(function(f,j){c.strokeStyle=j?'rgba(200,160,60,.6)':'#c8a040';c.lineWidth=(j?1.5:3)*u;c.beginPath();c.ellipse(cx,fy+(H-fy)*.5,W*f,(H-fy)*f*.9,0,0,PI*2);c.stroke()});
  c.save();c.globalCompositeOperation='screen';c.fillStyle='rgba(255,190,130,.12)';c.beginPath();c.ellipse(cx,fy+(H-fy)*.35,wr*1.5,(H-fy)*.2,0,0,PI*2);c.fill();c.restore();
  return data}
BG.scaletower={st:scaletowerSt,dyn:function(){}};

/* ---------- SHAFT: a deep round shaft going down to a glow, a stair round the wall ---------- */
function shaftSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,S=max(W,H),cx=W*.5,vy=H*(port?.36:.34),ny=H*(port?.78:.82),data={cx:cx,cy:vy,lamps:[]};
  c.fillStyle='#04080e';c.fillRect(0,0,W,H);
  function ring(k){var q=Math.pow(.84,k);return {r:S*.95*q,y:lerp(vy,ny,q),ry:S*.95*q*.42,f:1-q}}
  // rings of the shaft going down, near to far, each smaller and darker; their lower lips catch the glow from below
  for(var k=0;k<30;k++){var g2=ring(k),f=g2.f,col=mixc('#34404e','#04080e',Math.pow(f,.6)),rg=c.createRadialGradient(cx,vy,0,cx,vy,g2.r*1.2);rg.addColorStop(0,mixc('#2a6a88',col,.3+.5*(1-f)));rg.addColorStop(.5,col);rg.addColorStop(1,mixc(col,'#000000',.4));c.fillStyle=rg;c.beginPath();c.ellipse(cx,g2.y,g2.r,g2.ry,0,0,PI*2);c.fill();
    for(var b=0;b<28;b++){var a=b/28*PI*2+(k%2)*.11,g3=ring(k+1);c.strokeStyle='rgba(0,0,0,'+(.35*(1-f))+')';c.lineWidth=max(.4,1.2*u*(1-f));c.beginPath();c.moveTo(cx+cos(a)*g2.r,g2.y+sin(a)*g2.ry);c.lineTo(cx+cos(a)*g3.r,g3.y+sin(a)*g3.ry);c.stroke()}
    c.strokeStyle=rgba('#7ad0f0',.08+.4*f*(1-f)*2);c.lineWidth=max(.6,2.5*u*(1-f*.7));c.beginPath();c.ellipse(cx,g2.y,g2.r*.995,g2.ry*.995,0,.15,PI-.15);c.stroke();
    c.strokeStyle=rgba('#8ac8e0',.1+.35*f);c.lineWidth=max(.6,2*u*(1-f*.6));c.beginPath();c.ellipse(cx,g2.y,g2.r*.995,g2.ry*.995,0,PI+.1,PI*2-.1);c.stroke();
    if(k%4===2&&k<20){var a=PI*(.62+(k%8)*.05),lx=cx+cos(a)*g2.r*.97,ly=g2.y+sin(a)*g2.ry*.97;data.lamps.push([lx,ly,1-f])}}
  // the glow at the bottom
  c.save();c.globalCompositeOperation='screen';glow(c,cx,vy,S*.1,'#a8f0ff',.8);glow(c,cx,vy,S*.3,'#2a8ac8',.35);c.restore();
  data.lamps.forEach(function(l){var z=l[2];c.fillStyle='#ffd890';c.fillRect(l[0]-4*u*z,l[1]-10*u*z,8*u*z,10*u*z);c.save();c.globalCompositeOperation='lighter';glow(c,l[0],l[1]-5*u*z,60*u*z,'#ffc070',.4);c.restore()});
  // the near stair: wedge steps curling round the bottom of the picture
  var r0=ring(.2),r1=ring(1.1);for(var s2=0;s2<14;s2++){var a0=PI*(.08+s2*.06),a1=a0+PI*.055,dn=s2*H*.012,col=mixc('#6a7a88','#1a2630',s2/16);
    var p0=[cx+cos(a0)*r0.r,r0.y+sin(a0)*r0.ry-dn],p1=[cx+cos(a1)*r0.r,r0.y+sin(a1)*r0.ry-dn],p2=[cx+cos(a1)*r1.r,r1.y+sin(a1)*r1.ry-dn],p3=[cx+cos(a0)*r1.r,r1.y+sin(a0)*r1.ry-dn];
    quad(c,p0,p1,p2,p3,col);c.fillStyle=mixc('#1a2630','#04080e',s2/16);poly(c,[p0[0],p0[1],p1[0],p1[1],p1[0],p1[1]+H*.03,p0[0],p0[1]+H*.03]);c.fill();c.strokeStyle='rgba(170,220,240,.35)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p3[0],p3[1]);c.stroke()}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,4,8,0)'],[1,'rgba(2,4,8,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function shaftDyn(g,W,H,t,o,d){if(!d||!d.lamps)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';glow(g,d.cx,d.cy,max(W,H)*.08*(.9+.1*sin(t*1.3)),'#a8f0ff',.35);
  for(var i=0;i<24;i++){var f=((t*.06+i/24)%1),a=i*2.4+t*.2,r=max(W,H)*.5*(1-f);g.fillStyle='rgba(170,230,255,'+(f*.6)+')';g.fillRect(d.cx+cos(a)*r,d.cy+sin(a)*r*.55,1.5*u,1.5*u)}
  d.lamps.forEach(function(l,i){glow(g,l[0],l[1],30*u*l[2],'#ffc070',.25+.08*sin(t*5+i))});g.restore()}
BG.shaft={st:shaftSt,dyn:shaftDyn};

/* ---------- DEEP: a hall of light far under the sea, great shapes passing ---------- */
function deepSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.56:.6),S=max(W,H),data={kin:[],cur:[]};
  c.fillStyle='#02101a';c.fillRect(0,0,W,H);var bg=c.createLinearGradient(0,0,0,hz);bg.addColorStop(0,'#0a3a5a');bg.addColorStop(.6,'#06263e');bg.addColorStop(1,'#04182a');c.fillStyle=bg;c.fillRect(0,0,W,hz+2);
  // shafts of light from far above
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<9;i++){var x=R()*W,w=(20+R()*70)*u,lean=(R()-.5)*W*.2;c.fillStyle=vg(c,0,0,0,hz,[[0,'rgba(170,240,255,.22)'],[1,'rgba(170,240,255,0)']]);poly(c,[x-w/2,0,x+w/2,0,x+w*1.5+lean,hz,x-w*1.5+lean,hz]);c.fill()}c.restore();
  // hanging folds of light: tall translucent curtains with wavy edges
  for(i=0;i<(port?5:8);i++){var x=lerp(-.05,1.05,(i+.5)/(port?5:8))*W+(R()-.5)*40*u,w=(30+R()*50)*u,h=hz*(.7+R()*.3),gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(120,220,255,.25)');gr.addColorStop(1,'rgba(120,220,255,0)');c.fillStyle=gr;
    c.beginPath();c.moveTo(x-w/2,0);for(var k=0;k<=10;k++){var f=k/10;c.lineTo(x-w/2+sin(f*6+i)*8*u,f*h)}for(k=10;k>=0;k--){var f=k/10;c.lineTo(x+w/2+sin(f*6+i+1)*8*u,f*h)}c.fill();data.cur.push([x,w,h])}
  // the glass floor: lines of light running to the far side, reflections of the curtains
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#0a4a6a'],[.3,'#06304a'],[1,'#021420']]);c.fillRect(0,hz,W,H-hz);
  var V={x:W*.5,y:hz};for(var k=-14;k<=14;k++){var a=P(V,k*S*.08,H*.4,.6),b=P(V,k*S*.08,H*.4,12);c.strokeStyle='rgba(120,220,255,.18)';c.lineWidth=u;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(var d=.6;d<12;d*=1.25){var a=P(V,-S*3,H*.4,d),b=P(V,S*3,H*.4,d);c.strokeStyle='rgba(120,220,255,'+(.25/sqrtD(d))+')';c.lineWidth=max(.4,1*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  c.save();c.globalCompositeOperation='screen';data.cur.forEach(function(q){c.fillStyle=vg(c,0,hz,0,hz+(H-hz)*.6,[[0,'rgba(120,220,255,.16)'],[1,'rgba(120,220,255,0)']]);c.fillRect(q[0]-q[1]/2,hz,q[1],(H-hz)*.6)});c.fillStyle='rgba(170,240,255,.25)';c.fillRect(0,hz-1*u,W,2*u);glow(c,W*.5,hz,S*.3,'#5ad0ff',.25);c.restore();
  for(i=0;i<3;i++)data.kin.push([R(),lerp(.12,.45,R()),(.6+R()*.8),R()*6]);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(0,4,8,0)'],[1,'rgba(0,4,8,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function deepDyn(g,W,H,t,o,d){if(!d||!d.kin)return;var u=min(W,H)/400;g.save();
  d.kin.forEach(function(k,i){var x=((k[0]+t*.008*(i%2?1:-1)+5)%1.6-.3)*W,y=k[1]*H+sin(t*.2+k[3])*10*u,s=k[2]*90*u,dir=i%2?1:-1;g.fillStyle='rgba(2,14,24,.55)';g.beginPath();g.ellipse(x,y,s*1.8,s*.45,0,0,PI*2);g.fill();
    g.beginPath();g.moveTo(x-dir*s*1.6,y);g.lineTo(x-dir*s*2.6,y-s*.5+sin(t*.8+i)*s*.15);g.lineTo(x-dir*s*2.4,y+s*.5+sin(t*.8+i)*s*.15);g.fill();g.beginPath();g.moveTo(x,y+s*.3);g.lineTo(x+dir*s*.4,y+s*.9);g.lineTo(x-dir*s*.4,y+s*.4);g.fill()});
  g.globalCompositeOperation='lighter';d.cur.forEach(function(q,i){g.fillStyle='rgba(150,230,255,'+(.03+.03*sin(t*.6+i))+')';g.fillRect(q[0]-q[1]/2,0,q[1],q[2])});g.restore()}
BG.deep={st:deepSt,dyn:deepDyn};

/* ---------- SIEGEWALL: a burning wall-top at dusk, a fleet with gold sails below ---------- */
function siegewallSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.4:.36),S=max(W,H),wt=H*(port?.62:.7),data={fires:[],smoke:[]};
  c.fillStyle='#1a0806';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#120406','#5a1a10','#ff8a40',u);
  c.save();c.globalCompositeOperation='screen';glow(c,W*.3,hz,S*.5,'#ff7030',.45);c.restore();
  // drifting smoke across the sky
  for(var i=0;i<14;i++){var x=R()*W,y=R()*hz*.8,w=(80+R()*160)*u;c.fillStyle='rgba(30,10,8,'+(.35+R()*.3)+')';c.beginPath();c.ellipse(x,y,w,w*.25,R()*.2,0,PI*2);c.fill()}
  // the sea and the fleet: dark hulls with gold sails, far to near
  c.fillStyle=vg(c,0,hz,0,wt,[[0,'#8a3a1a'],[.3,'#4a1a10'],[1,'#180808']]);c.fillRect(0,hz,W,wt-hz);c.save();c.globalCompositeOperation='screen';for(i=0;i<40;i++){c.fillStyle='rgba(255,140,60,'+(.08+R()*.15)+')';c.fillRect(R()*W,lerp(hz,wt,R()),(10+R()*30)*u,.8*u)}c.restore();
  for(var L=0;L<3;L++)for(i=0;i<(port?3:6)-L;i++){var sx=R()*W,sy=lerp(hz+4*u,wt-H*.04,L/2.5+R()*.08),s=(.3+L*.22)*u;c.fillStyle='#120606';poly(c,[sx-40*s,sy,sx+40*s,sy,sx+30*s,sy+10*s,sx-32*s,sy+10*s]);c.fill();c.fillRect(sx-1*s,sy-60*s,2*s,60*s);
    c.fillStyle=vg(c,sx-30*s,0,sx+30*s,0,[[0,mixc('#a87020','#3a2010',.4-L*.1)],[.5,mixc('#f0c050','#5a3020',.3-L*.1)],[1,mixc('#8a5a18','#3a2010',.4-L*.1)]]);[[0,-56,22,18],[0,-34,30,24]].forEach(function(q){c.beginPath();c.moveTo(sx-q[2]*s,sy+q[1]*s);c.lineTo(sx+q[2]*s,sy+q[1]*s);c.quadraticCurveTo(sx+q[2]*1.15*s,sy+(q[1]+q[3]/2)*s,sx+q[2]*s,sy+(q[1]+q[3])*s);c.lineTo(sx-q[2]*s,sy+(q[1]+q[3])*s);c.quadraticCurveTo(sx-q[2]*.85*s,sy+(q[1]+q[3]/2)*s,sx-q[2]*s,sy+q[1]*s);c.fill()});
    if(R()<.4)data.smoke.push([sx,sy-30*s,s])}
  // the wall-top in the foreground: crenellations along the front, scorched paving
  c.fillStyle='#3a2a24';c.fillRect(0,wt,W,H-wt);var mw=40*u;for(var x=0;x<W;x+=mw*1.6){c.fillStyle='#4a3a32';c.fillRect(x,wt-mw*.9,mw,mw*.9);c.fillStyle='rgba(255,140,80,.25)';c.fillRect(x,wt-mw*.9,mw,2*u)}c.fillStyle='#2a1e1a';c.fillRect(0,wt-4*u,W,8*u);
  var V={x:W*.5,y:wt-H*.25};for(var k=-10;k<=10;k++){c.strokeStyle='rgba(20,10,8,.4)';c.lineWidth=u;c.beginPath();c.moveTo(W*.5+k*W*.06,wt+4*u);c.lineTo(W*.5+k*W*.2,H);c.stroke()}
  for(i=1;i<8;i++){var y=wt+4*u+(H-wt)*Math.pow(i/8,1.5);c.strokeStyle='rgba(20,10,8,.35)';c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  for(i=0;i<10;i++){var bx=R()*W,by=lerp(wt+10*u,H,R()),br=(20+R()*50)*u;var gr=c.createRadialGradient(bx,by,0,bx,by,br);gr.addColorStop(0,'rgba(10,4,2,.6)');gr.addColorStop(1,'rgba(10,4,2,0)');c.fillStyle=gr;c.save();c.translate(bx,by);c.scale(1,.35);c.translate(-bx,-by);c.fillRect(bx-br,by-br,br*2,br*2);c.restore()}
  // fires burning on the wall, and rubble
  [[.12,1],[.55,.8],[.88,1.2]].forEach(function(q){var fx=W*q[0],fy=lerp(wt+8*u,H*.95,q[1]*.4),s=q[1]*u;for(var k=0;k<6;k++){c.fillStyle='#2a1a14';c.beginPath();c.arc(fx+(R()-.5)*40*s,fy-R()*8*s,(4+R()*8)*s,0,PI*2);c.fill()}c.save();c.globalCompositeOperation='lighter';glow(c,fx,fy-10*s,80*s,'#ff7a30',.5);c.restore();data.fires.push([fx,fy-6*s,s])});
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(10,4,2,0)'],[1,'rgba(10,4,2,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function siegewallDyn(g,W,H,t,o,d){if(!d||!d.fires)return;var u=min(W,H)/400;g.save();
  d.smoke.forEach(function(s,i){for(var k=0;k<5;k++){var q=((t*.06+k/5+i*.2)%1);g.fillStyle='rgba(30,14,10,'+.4*(1-q)+')';g.beginPath();g.arc(s[0]-q*40*s[2],s[1]-q*120*s[2],(8+q*30)*s[2],0,PI*2);g.fill()}});
  g.globalCompositeOperation='lighter';d.fires.forEach(function(f,i){for(var k=0;k<5;k++){var fl=.6+.4*sin(t*10+k*2+i),fx=f[0]+(k-2)*8*f[2],h=(18+k%2*10)*f[2]*fl,w=6*f[2],sw=sin(t*6+k)*4*f[2];g.fillStyle='rgba(255,'+(120+k*25)+',50,'+.75*fl+')';g.beginPath();g.moveTo(fx-w,f[1]);g.quadraticCurveTo(fx-w*1.2,f[1]-h*.5,fx+sw,f[1]-h);g.quadraticCurveTo(fx+w*1.2,f[1]-h*.5,fx+w,f[1]);g.fill()}glow(g,f[0],f[1]-10*f[2],60*f[2],'#ff9a40',.3)});
  for(var i=0;i<30;i++){var q=((t*.15+i/30)%1);g.fillStyle='rgba(255,160,80,'+(1-q)+')';g.fillRect((i*137%W)+sin(t+i)*20*u,H*(1-q*.9),1.5*u,1.5*u)}g.restore()}
BG.siegewall={st:siegewallSt,dyn:siegewallDyn};

/* ---------- HOLLOW: a drained grey land, a giant empty scale far off, ash falling ---------- */
function hollowSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.56:.58),S=max(W,H),V={x:W*.5,y:hz},data={};
  c.fillStyle='#3a3a40';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#2a2a30','#5a5a62','#8a8a92',u);
  // the giant empty scale far off, ghostly through the haze
  var sx=W*.5,sb=hz,sh=H*(port?.42:.48),sw=W*(port?.85:.6);c.fillStyle='rgba(40,40,46,.55)';c.fillRect(sx-5*u,sb-sh,10*u,sh);poly(c,[sx-14*u,sb-sh,sx+14*u,sb-sh,sx,sb-sh-26*u]);c.fill();c.fillRect(sx-sw/2,sb-sh*.9,sw,5*u);
  [-1,1].forEach(function(s){var px=sx+s*sw*.47;c.strokeStyle='rgba(40,40,46,.5)';c.lineWidth=1.2*u;[-.08,.08].forEach(function(o){c.beginPath();c.moveTo(px,sb-sh*.9);c.lineTo(px+o*sw,sb-sh*.5);c.stroke()});c.fillStyle='rgba(30,30,36,.55)';c.beginPath();c.ellipse(px,sb-sh*.5,sw*.1,sw*.02,0,0,PI);c.fill()});
  for(var L=0;L<3;L++){c.fillStyle='rgba(120,120,128,'+(.25-L*.05)+')';c.fillRect(0,hz-H*(.05+L*.08),W,H*(.05+L*.08))}
  // cracked grey ground in perspective, ash drifts
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#6a6a70'],[.3,'#4a4a52'],[1,'#2a2a30']]);c.fillRect(0,hz,W,H-hz);
  function crack(x,y,a,len,w,dep){var px=x,py=y;c.strokeStyle='rgba(20,20,24,.7)';c.lineWidth=w;c.beginPath();c.moveTo(px,py);for(var k=0;k<5;k++){a+=(R()-.5)*1;px+=cos(a)*len/5;py+=sin(a)*len/5*.35;c.lineTo(px,py)}c.stroke();if(dep>0)crack(lerp(x,px,.5),lerp(y,py,.5),a+(R()-.5)*2,len*.5,w*.6,dep-1)}
  for(var i=0;i<26;i++){var y0=lerp(hz+4*u,H,Math.pow(R(),.75)),dp=(y0-hz)/(H-hz);crack(R()*W,y0,(R()-.5)*PI,(30+R()*100)*u*(.3+dp),(.6+dp*2.5)*u,2)}
  for(i=0;i<18;i++){var y0=lerp(hz+4*u,H,Math.pow(R(),.75)),dp=(y0-hz)/(H-hz),w=(30+R()*90)*u*(.3+dp);c.fillStyle='rgba(170,170,176,.18)';c.beginPath();c.ellipse(R()*W,y0,w,w*.12,0,0,PI*2);c.fill()}
  // dead lamp posts leaning in two rows into the haze
  [-1,1].forEach(function(s){for(var d=1.1;d<9;d*=1.4){var b=P(V,s*S*.3,H*.4,d),sc=1/d,lean=(R()-.5)*.35,h=H*.45*sc;c.save();c.translate(b[0],b[1]);c.rotate(lean);c.strokeStyle=mixc('#1a1a1e','#6a6a70',min(1,(d-1)/8));c.lineWidth=max(1,5*u*sc);c.beginPath();c.moveTo(0,0);c.lineTo(0,-h);c.stroke();
    c.fillStyle=c.strokeStyle;c.fillRect(-8*u*sc,-h-14*u*sc,16*u*sc,14*u*sc);c.fillStyle='rgba(120,120,128,.4)';c.fillRect(-5*u*sc,-h-11*u*sc,10*u*sc,9*u*sc);c.restore()}});
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(20,20,24,0)'],[1,'rgba(20,20,24,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function hollowDyn(g,W,H,t,o,d){var u=min(W,H)/400;g.save();for(var i=0;i<60;i++){var x=((i*97.3)%W+t*(6+i%5*3)*u)%W,y=((i*53.7)%H+t*(10+i%4*4)*u)%H;g.fillStyle='rgba(210,210,215,'+(.25+.2*sin(i))+')';g.fillRect(x,y,(1+i%3*.6)*u,(1+i%3*.6)*u)}g.restore()}
BG.hollow={st:hollowSt,dyn:hollowDyn};

/* ---------- EPILOGUE: a long sea wall at sunset, lamps lit, ships of both shores at anchor ---------- */
function epilogueSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.48:.5),S=max(W,H),sx=W*(port?.4:.42),data={lamps:[],ships:[]};
  c.fillStyle='#2a1828';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#2a2258','#c87a88','#ffc880',u);
  c.save();c.globalCompositeOperation='screen';glow(c,sx,hz,S*.55,'#ffb070',.5);c.restore();c.fillStyle='#fff0d0';c.beginPath();c.arc(sx,hz,26*u,PI,0);c.fill();
  clouds(c,W,H,H*.04,hz*.75,R,'#a8708a','#ffd8b0',u,9);
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#7a5a7a'],[.3,'#4a3a5a'],[1,'#2a2238']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<80;i++){var y=hz+Math.pow(R(),1.4)*(H-hz)*.6,w=(4+(y-hz)/H*100)*u*(.3+R()*.8);c.fillStyle='rgba(255,210,150,'+(.15+R()*.4)+')';c.fillRect(sx-w/2+(R()-.5)*(y-hz)*.4,y,w,max(1,.8*u))}c.restore();
  // ships at anchor, gold sails and plain ones
  for(i=0;i<(port?5:9);i++){var x=R()*W,y=lerp(hz+3*u,hz+H*.12,R()),s=(.4+(y-hz)/(H*.12)*.8)*u,gold=R()<.5;c.fillStyle='#2a1a24';poly(c,[x-30*s,y,x+30*s,y,x+22*s,y+8*s,x-24*s,y+8*s]);c.fill();c.fillRect(x-1*s,y-50*s,2*s,50*s);
    c.fillStyle=gold?'#e8b850':'#f0e8e0';poly(c,[x-2*s,y-48*s,x+24*s,y-30*s,x-2*s,y-8*s]);c.fill();c.fillStyle=gold?'rgba(255,230,160,.6)':'rgba(255,240,230,.6)';poly(c,[x-2*s,y-48*s,x+6*s,y-40*s,x-2*s,y-30*s]);c.fill();
    c.fillStyle='rgba(30,20,40,.35)';c.fillRect(x-28*s,y+9*s,56*s,10*s);c.fillStyle='#ffd890';c.fillRect(x+20*s,y-4*s,3*s,3*s);data.ships.push([x+21*s,y-3*s,s])}
  // the wall itself, curving away to the right, a lamp every twenty steps
  var pts=[];for(var k=0;k<=30;k++){var f=k/30,x=lerp(-W*.1,W*1.05,Math.pow(f,.7)),y=lerp(H*1.02,hz+H*.03,Math.pow(f,.5));pts.push([x,y,1-f*.9])}
  c.fillStyle='#5a4a5a';c.beginPath();c.moveTo(pts[0][0],pts[0][1]);pts.forEach(function(q){c.lineTo(q[0],q[1]-H*.06*q[2])});c.lineTo(W*1.1,H);c.lineTo(-W*.1,H);c.fill();
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#8a7a8a'],[1,'#5a4a5a']]);c.beginPath();c.moveTo(pts[0][0],pts[0][1]-H*.06*pts[0][2]);pts.forEach(function(q){c.lineTo(q[0],q[1]-H*.06*q[2])});for(k=30;k>=0;k--){var q=pts[k];c.lineTo(q[0]+W*.4*q[2],q[1]-H*.06*q[2]+H*.4*q[2])}c.fill();
  pts.forEach(function(q,k){if(k%3)return;var lx=q[0]+W*.02*q[2],ly=q[1]-H*.06*q[2],lh=H*.2*q[2];c.strokeStyle='#2a1e2a';c.lineWidth=max(1,4*u*q[2]);c.beginPath();c.moveTo(lx,ly);c.lineTo(lx,ly-lh);c.stroke();c.fillStyle='#ffe0a0';c.fillRect(lx-4*u*q[2],ly-lh-9*u*q[2],8*u*q[2],9*u*q[2]);data.lamps.push([lx,ly-lh-5*u*q[2],q[2]])});
  c.strokeStyle='rgba(255,210,160,.5)';c.lineWidth=1.5*u;c.beginPath();pts.forEach(function(q,k){var y=q[1]-H*.06*q[2];if(k)c.lineTo(q[0],y);else c.moveTo(q[0],y)});c.stroke();
  for(k=0;k<30;k++){var q=pts[k],a2=[q[0],q[1]-H*.06*q[2]],b2=[q[0]+W*.4*q[2],q[1]-H*.06*q[2]+H*.4*q[2]];c.strokeStyle='rgba(40,30,50,'+(.3*q[2]+.05)+')';c.lineWidth=max(.5,1.5*u*q[2]);c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke()}
  for(var f2=.2;f2<1;f2+=.2){c.strokeStyle='rgba(40,30,50,.18)';c.lineWidth=u;c.beginPath();pts.forEach(function(q,k){var x=q[0]+W*.4*q[2]*f2,y=q[1]-H*.06*q[2]+H*.4*q[2]*f2;if(k)c.lineTo(x,y);else c.moveTo(x,y)});c.stroke()}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(20,10,20,0)'],[1,'rgba(20,10,20,.4)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function epilogueDyn(g,W,H,t,o,d){if(!d||!d.lamps)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';d.lamps.forEach(function(l,i){var f=.85+.15*sin(t*4+i);glow(g,l[0],l[1],40*u*l[2]*f,'#ffd080',.45*f)});d.ships.forEach(function(s,i){glow(g,s[0],s[1],10*s[2]*u,'#ffd080',.4+.1*sin(t*2+i))});g.restore()}
BG.epilogue={st:epilogueSt,dyn:epilogueDyn};

/* ---------- BLACKSHIP: night on a dark ship with black sails, gold rings painted on them ---------- */
function blackshipSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.46:.5),S=max(W,H*.9),V={x:W*.5,y:hz},mx=W*(port?.75:.78),my=H*(port?.15:.17),data={smoke:null,lamp:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#060a14';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#03050c','#0e1830','#24345a',u);
  for(var i=0;i<W*H/4000;i++){c.fillStyle='rgba(220,230,255,'+(.2+R()*.6)+')';c.fillRect(R()*W,R()*hz*.8,u*.8,u*.8)}
  c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.35,'#a8b8e0',.35);c.restore();c.fillStyle='rgba(230,232,245,.35)';c.beginPath();c.arc(mx,my,22*u,0,PI*2);c.fill();
  clouds(c,W,H,my-H*.06,hz*.75,R,'#141c34','#c8d4f0',u,9);
  // far headland and its two shore lights
  c.fillStyle='#0a0e1a';c.beginPath();c.moveTo(-10,hz+1);c.quadraticCurveTo(W*.15,hz-18*u,W*.32,hz-6*u);c.lineTo(W*.4,hz+1);c.fill();[[W*.1,hz-10*u],[W*.26,hz-7*u]].forEach(function(q){c.save();c.globalCompositeOperation='lighter';glow(c,q[0],q[1],14*u,'#ffd080',.7);c.restore();data.lamp.push(q)});
  // sea with the moon's path
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#1a2848'],[.3,'#0c1630'],[1,'#040814']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';for(i=0;i<80;i++){var y=hz+Math.pow(R(),1.4)*(H-hz)*.55,w=(4+(y-hz)/H*120)*u*(.3+R()*.8);c.fillStyle='rgba(220,230,255,'+(.15+R()*.45)+')';c.fillRect(mx-w/2+(R()-.5)*(y-hz)*.3,y,w,max(1,.8*u))}
  for(i=0;i<50;i++){var y=hz+R()*(H-hz)*.6;c.fillStyle='rgba(120,150,220,.08)';c.fillRect(R()*W,y,(20+R()*60)*u,.8*u)}c.restore();
  // the deck: iron plates running toward the bow, rivets
  var DK=H*(port?.62:.58),XL=-S*.45,XR=S*.45,D1=4,D0=(DK-hz)/(H*1.08-hz);
  quad(c,p(XL,DK-hz+hz*0,D0),p(XR,DK-hz,D0),p(XR*.3,DK-hz,D1),p(XL*.3,DK-hz,D1),vg(c,0,hz,0,H,[[0,'#2a2018'],[1,'#141008']]));
  var Y=DK-hz;for(var r=0;r<14;r++){var d=D0*Math.pow(D1/D0,r/14),k=lerp(1,.3,(d-D0)/(D1-D0)),a=p(XL*k,Y,d),b=p(XR*k,Y,d);c.strokeStyle='rgba(10,12,16,.6)';c.lineWidth=max(.6,1.5*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
    for(var q=0;q<10;q++){var rv=p(lerp(XL*k,XR*k,q/10),Y,d);}}
  for(q=-4;q<=4;q++){var a=p(XR*q/4,Y,D0),b=p(XR*.3*q/4,Y,D1);c.strokeStyle='rgba(10,12,16,.45)';c.lineWidth=max(.6,1.2*u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  var gw2=S*.0016,gi0=p(-gw2,Y,D0),gi1=p(gw2,Y,D0),gi2=p(gw2,Y,D1),gi3=p(-gw2,Y,D1);quad(c,gi0,gi1,gi2,gi3,'#c8a040');
  // bulwarks converging to the bow
  [-1,1].forEach(function(s){var X0=s===-1?XL:XR,X1=X0*.3,a=p(X0,Y,D0),b=p(X1,Y,D1),a2=p(X0,Y-H*.12,D0),b2=p(X1,Y-H*.12,D1);quad(c,a,b,b2,a2,s<0?'#1e1812':'#16120c');c.strokeStyle='#c8a040';c.lineWidth=max(1.5,4*u);c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke();
    for(var d=D0+.3;d<D1;d*=1.35){var k=lerp(X0,X1,(1/D0-1/d)/(1/D0-1/D1)),s0=p(k,Y,d),s1=p(k,Y-H*.12,d);c.strokeStyle='#14161c';c.lineWidth=max(1,4*u/d);c.beginPath();c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.stroke()}});
  data.smoke=null;
  // mast with shrouds and sails
  var mb=p(0,Y,2),mt=[mb[0],H*.02],mw=7*u;c.fillStyle='#5a4a3a';c.fillRect(mb[0]-mw/2,mt[1],mw,mb[1]-mt[1]);
  [-1,1].forEach(function(s){for(var k=0;k<4;k++){var a=p(s*S*.4*(1-k*.08),Y-H*.12,1.6+k*.15);c.strokeStyle='rgba(30,30,36,.8)';c.lineWidth=u;c.beginPath();c.moveTo(mb[0],mt[1]+H*.08);c.lineTo(a[0],a[1]);c.stroke()}});
  var ys=[H*.1,H*.3];ys.forEach(function(y,j){var w=(j?140:100)*u,h=(j?H*.2:H*.13);c.fillStyle='#5a4a3a';c.fillRect(mb[0]-w*.55,y-3*u,w*1.1,4*u);
    var gr=c.createLinearGradient(mb[0]-w/2,0,mb[0]+w/2,0);gr.addColorStop(0,'#0a0a0e');gr.addColorStop(.5,'#26262e');gr.addColorStop(1,'#08080c');c.fillStyle=gr;c.beginPath();c.moveTo(mb[0]-w/2,y);c.lineTo(mb[0]+w/2,y);c.quadraticCurveTo(mb[0]+w*.62,y+h*.5,mb[0]+w*.48,y+h);c.quadraticCurveTo(mb[0],y+h*1.12,mb[0]-w*.48,y+h);c.quadraticCurveTo(mb[0]-w*.62,y+h*.5,mb[0]-w/2,y);c.fill();
    c.strokeStyle='#c8a040';c.lineWidth=1.5*u;c.stroke();c.strokeStyle='#d8b050';c.lineWidth=2*u;c.beginPath();c.ellipse(mb[0],y+h*.55,w*.18,h*.3,0,0,PI*2);c.stroke();c.strokeStyle='rgba(200,160,64,.15)';c.lineWidth=u;for(var k=1;k<4;k++){c.beginPath();c.moveTo(mb[0]-w/2+w*k/4,y);c.quadraticCurveTo(mb[0]-w/2+w*k/4+(k-2)*4*u,y+h*.6,mb[0]-w*.48+w*.96*k/4,y+h*1.05);c.stroke()}});
  // deck gear: a ventilator cowl, coiled chain, the capstan
  var vc=p(XR*.55,Y,1.2),vs=1/1.2;c.fillStyle='#2a2e38';c.fillRect(vc[0]-6*u*vs,vc[1]-50*u*vs,12*u*vs,50*u*vs);c.fillStyle='#c8a040';c.beginPath();c.ellipse(vc[0]-4*u*vs,vc[1]-54*u*vs,14*u*vs,12*u*vs,-.4,0,PI*2);c.fill();c.fillStyle='#14161c';c.beginPath();c.ellipse(vc[0]-8*u*vs,vc[1]-54*u*vs,8*u*vs,8*u*vs,-.4,0,PI*2);c.fill();
  var cp=p(XL*.4,Y,1.5),cs=1/1.5;c.fillStyle='#3a3e48';c.beginPath();c.ellipse(cp[0],cp[1]-24*u*cs,22*u*cs,7*u*cs,0,0,PI*2);c.fill();c.fillRect(cp[0]-16*u*cs,cp[1]-24*u*cs,32*u*cs,24*u*cs);c.fillStyle='#5a5e68';c.beginPath();c.ellipse(cp[0],cp[1]-24*u*cs,16*u*cs,5*u*cs,0,0,PI*2);c.fill();
  var ch=p(XR*.2,Y,1.1);c.strokeStyle='#5a5a62';c.lineWidth=3*u;for(var k=0;k<4;k++){c.beginPath();c.ellipse(ch[0],ch[1]-k*3*u,(26-k*4)*u,(7-k)*u,0,0,PI*2);c.stroke()}
  [[XL*.6,1.3],[XR*.6,1.7]].forEach(function(q){var b=p(q[0],Y-H*.3,q[1]),z=1/q[1];c.strokeStyle='#c8a040';c.lineWidth=max(1,2*u*z);c.beginPath();c.moveTo(b[0],0);c.lineTo(b[0],b[1]-30*u*z);c.stroke();for(var k=0;k<6;k++){c.beginPath();c.moveTo(b[0]-14*u*z+k*5.6*u*z,b[1]-30*u*z);c.lineTo(b[0]-14*u*z+k*5.6*u*z,b[1]+10*u*z);c.stroke()}c.beginPath();c.ellipse(b[0],b[1]-30*u*z,14*u*z,4*u*z,0,0,PI*2);c.stroke();c.beginPath();c.ellipse(b[0],b[1]+10*u*z,14*u*z,4*u*z,0,0,PI*2);c.stroke()});
  // a lamp on the bulwark
  var lp=p(XL*.95,Y-H*.12,1.1);c.fillStyle='#ffd890';c.fillRect(lp[0]-5*u,lp[1]-16*u,10*u,14*u);c.save();c.globalCompositeOperation='lighter';glow(c,lp[0],lp[1]-9*u,S*.2,'#ffc070',.45);c.restore();data.lamp.push([lp[0],lp[1]-9*u,1]);
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,3,6,0)'],[1,'rgba(2,3,6,.55)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function blackshipDyn(g,W,H,t,o,d){if(!d||!d.lamp)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';var l=d.lamp[d.lamp.length-1],f=.85+.15*sin(t*6)*sin(t*1.7);glow(g,l[0],l[1],40*u*f,'#ffc070',.25*f);g.restore()}
BG.blackship={st:blackshipSt,dyn:blackshipDyn};

/* ---------- HUSH: a still black shore at night, one light on the far headland ---------- */
function hushSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.44:.46),S=max(W,H),lx=W*(port?.72:.74),data={foam:[],light:null};
  c.fillStyle='#0a0c12';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#06080c','#141820','#2a303c',u);clouds(c,W,H,H*.05,hz*.8,R,'#14161e','#4a5060',u,10);
  // the far headland and its one light
  c.fillStyle='#08090e';c.beginPath();c.moveTo(W*.42,hz+1);c.quadraticCurveTo(W*.6,hz-10*u,lx,hz-16*u);c.lineTo(lx+20*u,hz-14*u);c.quadraticCurveTo(W*.9,hz-6*u,W*1.05,hz+1);c.fill();
  c.fillStyle='#08090e';c.fillRect(lx-2*u,hz-30*u,4*u,16*u);data.light=[lx,hz-31*u];c.save();c.globalCompositeOperation='lighter';glow(c,lx,hz-31*u,30*u,'#ffe0a0',.7);c.restore();
  // black water, very still, the light laid across it
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#1a1e28'],[.3,'#0c0e14'],[1,'#040508']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<50;i++){var y=hz+Math.pow(R(),1.3)*(H-hz)*.5,w=(2+(y-hz)/H*40)*u*(.4+R());c.fillStyle='rgba(255,220,150,'+(.1+R()*.35)+')';c.fillRect(lx-w/2+(R()-.5)*(y-hz)*.15,y,w,max(1,.7*u))}c.restore();
  for(i=0;i<30;i++){var y=hz+R()*(H-hz)*.5;c.fillStyle='rgba(120,130,150,.06)';c.fillRect(R()*W,y,(30+R()*80)*u,.7*u)}
  // the black sand shore curving in from the left, lace of foam at its edge
  var sh=[];for(var k=0;k<=24;k++){var f=k/24,x=lerp(-W*.05,W*1.05,f),y=lerp(H*(port?.6:.62),H*(port?.9:.94),Math.pow(f,1.6))+sin(f*9)*4*u;sh.push([x,y])}
  c.fillStyle=vg(c,0,H*.6,0,H,[[0,'#1a1a1e'],[1,'#0a0a0c']]);c.beginPath();c.moveTo(sh[0][0],sh[0][1]);sh.forEach(function(q){c.lineTo(q[0],q[1])});c.lineTo(W*1.05,H);c.lineTo(-W*.05,H);c.fill();
  c.strokeStyle='rgba(220,225,235,.55)';c.lineWidth=1.5*u;c.beginPath();sh.forEach(function(q,k){if(k)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});c.stroke();data.foam=sh;
  c.strokeStyle='rgba(200,205,220,.15)';c.lineWidth=u;c.beginPath();sh.forEach(function(q,k){if(k)c.lineTo(q[0],q[1]+8*u);else c.moveTo(q[0],q[1]+8*u)});c.stroke();
  for(i=0;i<200;i++){var t2=R(),q=sh[floor(t2*24)],y=lerp(q[1]+4*u,H,R());c.fillStyle=R()<.5?'rgba(60,60,70,.3)':'rgba(0,0,0,.3)';c.fillRect(lerp(-W*.05,W*1.05,t2)+(R()-.5)*20*u,y,1.5*u,u)}
  // a stranded timber and a few stones
  var tx=W*(port?.3:.25),ty=H*(port?.82:.84);c.save();c.translate(tx,ty);c.rotate(-.12);c.fillStyle='#3a3228';c.fillRect(-70*u,-8*u,140*u,14*u);c.fillStyle='rgba(200,190,170,.15)';c.fillRect(-70*u,-8*u,140*u,2*u);c.fillStyle='#2a241c';c.beginPath();c.arc(70*u,-1*u,7*u,0,PI*2);c.fill();c.restore();
  for(i=0;i<9;i++){var sx=R()*W,sy=lerp(H*.75,H*.98,R()),sr=(4+R()*12)*u;c.fillStyle='#16161a';c.beginPath();c.ellipse(sx,sy,sr*1.3,sr*.7,0,0,PI*2);c.fill();c.fillStyle='rgba(160,170,190,.12)';c.beginPath();c.ellipse(sx-sr*.3,sy-sr*.3,sr*.5,sr*.2,0,0,PI*2);c.fill()}
  // dune grass at the near edge
  for(i=0;i<40;i++){var gx=R()*W,gy=H-R()*H*.05,s=u*(1+R());c.strokeStyle='rgba(30,32,36,.9)';c.lineWidth=1.2*s;for(var b=0;b<4;b++){c.beginPath();c.moveTo(gx,gy);c.quadraticCurveTo(gx+(b-1.5)*3*s,gy-10*s,gx+(b-1.5)*7*s,gy-(16+R()*12)*s);c.stroke()}}
  return data}
function hushDyn(g,W,H,t,o,d){if(!d||!d.foam)return;var u=min(W,H)/400,sh=d.foam;g.save();var k=(sin(t*.5)+1)/2;g.strokeStyle='rgba(230,235,245,'+(.15+.25*k)+')';g.lineWidth=1.2*u;g.beginPath();sh.forEach(function(q,i){var y=q[1]-k*6*u+sin(i*1.7+t)*u;if(i)g.lineTo(q[0],y);else g.moveTo(q[0],y)});g.stroke();
  g.globalCompositeOperation='lighter';var l=d.light,p=.6+.4*sin(t*1.1);glow(g,l[0],l[1],24*u*p,'#fff0c0',.5*p);g.restore()}
BG.hush={st:hushSt,dyn:hushDyn};

/* ---------- UNLITCAMP: a camp in a cave with no fire, hide tents, a crack of daylight ---------- */
function unlitcampSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,S=max(W,H),fy=H*(port?.58:.6),data={bells:[]};
  c.fillStyle='#060608';c.fillRect(0,0,W,H);
  // the cave: dark rock with a crack of daylight high in the roof
  var cg=c.createRadialGradient(W*.5,H*.3,0,W*.5,H*.3,S*.7);cg.addColorStop(0,'#24242c');cg.addColorStop(1,'#060608');c.fillStyle=cg;c.fillRect(0,0,W,fy);
  for(var i=0;i<40;i++){var x=R()*W,y=R()*fy,r=(20+R()*80)*u;c.fillStyle=rgba(R()<.5?'#2a2a32':'#0a0a0e',.25);poly(c,[x-r,y,x-r*.3,y-r*.5,x+r*.7,y-r*.3,x+r,y+r*.2,x,y+r*.5]);c.fill()}
  var cx2=W*.55;c.fillStyle='#e8f0ff';poly(c,[cx2-3*u,0,cx2+6*u,0,cx2+2*u,H*.06,cx2-5*u,H*.04]);c.fill();
  c.save();c.globalCompositeOperation='screen';c.fillStyle=vg(c,0,0,0,fy+H*.1,[[0,'rgba(210,225,255,.28)'],[1,'rgba(210,225,255,.02)']]);poly(c,[cx2-5*u,H*.04,cx2+6*u,0,cx2+W*.12,fy+H*.08,cx2-W*.06,fy+H*.08]);c.fill();c.restore();
  // stalactites hanging from the roof
  for(i=0;i<(port?14:24);i++){var x=R()*W,l=(20+R()*90)*u,w=(5+R()*12)*u;c.fillStyle=mixc('#1a1a20','#2e2e36',R());poly(c,[x-w,0,x+w,0,x+w*.2,l,x,l+6*u]);c.fill()}
  // floor of the camp
  c.fillStyle=vg(c,0,fy,0,H,[[0,'#24242a'],[1,'#121216']]);c.fillRect(0,fy,W,H-fy);for(i=0;i<300;i++){c.fillStyle=R()<.5?'rgba(60,60,70,.3)':'rgba(0,0,0,.3)';c.fillRect(R()*W,lerp(fy,H,R()),(1+R()*3)*u,u)}
  // stalagmites and posts carrying the sound lines, with small bells strung on them
  var posts=[];for(i=0;i<(port?5:8);i++){var x=lerp(.05,.95,(i+.5)/(port?5:8))*W+(R()-.5)*30*u,y=fy+(R()*.4+.05)*(H-fy),h=(60+R()*80)*u*(.6+(y-fy)/(H-fy));c.fillStyle='#2a2a32';poly(c,[x-10*u,y,x+10*u,y,x+2*u,y-h,x-2*u,y-h]);c.fill();posts.push([x,y-h*.9])}
  posts.sort(function(a,b){return a[0]-b[0]});for(i=0;i<posts.length-1;i++){var a=posts[i],b=posts[i+1];c.strokeStyle='rgba(200,190,160,.45)';c.lineWidth=u;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+20*u,b[0],b[1]);c.stroke();
    for(var k=1;k<4;k++){var f=k/4,x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f)+20*u*4*f*(1-f)*.5;data.bells.push([x,y,R()*6]);c.fillStyle='#5a4a30';c.beginPath();c.arc(x,y+5*u,2.6*u,0,PI*2);c.fill()}}
  // low tents of hides over bone frames, no fire
  [[.22,.72,1],[.5,.66,.8],[.78,.74,1.1],[.38,.86,1.3]].forEach(function(q){var x=W*q[0],y=H*q[1],s=q[2]*u;c.fillStyle='#5a4a3a';c.beginPath();c.moveTo(x-60*s,y);c.quadraticCurveTo(x-50*s,y-55*s,x,y-62*s);c.quadraticCurveTo(x+50*s,y-55*s,x+60*s,y);c.fill();c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.moveTo(x,y-62*s);c.quadraticCurveTo(x+50*s,y-55*s,x+60*s,y);c.lineTo(x+10*s,y);c.fill();
    c.strokeStyle='#d8d0c0';c.lineWidth=2.5*s;for(var k=-1;k<=1;k++){c.beginPath();c.moveTo(x+k*40*s,y);c.quadraticCurveTo(x+k*30*s,y-60*s,x+k*5*s,y-70*s);c.stroke()}c.fillStyle='#14100c';c.beginPath();c.ellipse(x-15*s,y-12*s,12*s,14*s,0,0,PI*2);c.fill();
    c.fillStyle='#6a5a48';c.fillRect(x+30*s,y-6*s,40*s,8*s)});
  // stacked stones and tally scratches on the near wall
  for(i=0;i<3;i++){var sx=W*(.1+i*.35)+R()*30*u,sy=H*.95;for(var k=0;k<4;k++){c.fillStyle='#3a3a42';c.beginPath();c.ellipse(sx,sy-k*10*u,(14-k*2)*u,5*u,0,0,PI*2);c.fill()}}
  for(i=0;i<5;i++){var tx=W*.04+i*14*u,ty=fy-60*u;for(k=0;k<5;k++){c.strokeStyle='rgba(200,200,210,.3)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(tx+k*2.5*u,ty);c.lineTo(tx+k*2.5*u+(k===4?-10*u:0),ty+16*u);c.stroke()}}
  c.fillStyle=vg(c,0,H*.85,0,H,[[0,'rgba(2,2,4,0)'],[1,'rgba(2,2,4,.5)']]);c.fillRect(0,H*.85,W,H*.15);
  return data}
function unlitcampDyn(g,W,H,t,o,d){if(!d||!d.bells)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';d.bells.forEach(function(b){var s=sin(t*.8+b[2]);if(s>.9)glow(g,b[0],b[1]+5*u,8*u,'#fff0c0',(s-.9)*4)});g.restore()}
BG.unlitcamp={st:unlitcampSt,dyn:unlitcampDyn};

/* ---------- FLOODCAMP: a camp on a cliff edge over a flooded valley at dusk ---------- */
function floodcampSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.34:.36),S=max(W,H),ce=H*(port?.5:.52),data={fires:[],wash:[]};
  c.fillStyle='#2a2a34';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#2a2e48','#8a7a8a','#f0c090',u);
  c.save();c.globalCompositeOperation='screen';glow(c,W*.3,hz,S*.45,'#ffb070',.35);c.restore();clouds(c,W,H,H*.03,hz*.8,R,'#4a4458','#e8c0a0',u,10);
  // the flooded valley: brown water filling the land, roofs and trees standing out of it
  c.fillStyle='#3a4a3a';c.beginPath();c.moveTo(0,hz);for(var x=0;x<=W;x+=W/12)c.lineTo(x,hz-(8+R()*18)*u);c.lineTo(W,hz+4*u);c.fill();
  c.fillStyle=vg(c,0,hz,0,ce,[[0,'#a89070'],[1,'#6a5440']]);c.fillRect(0,hz+2*u,W,ce-hz);
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<60;i++){c.fillStyle='rgba(255,220,170,'+(.05+R()*.15)+')';c.fillRect(R()*W,lerp(hz,ce,R()),(10+R()*40)*u,.8*u)}c.restore();
  for(i=0;i<(port?10:18);i++){var x=R()*W,y=lerp(hz+6*u,ce-6*u,R()),s=(.4+(y-hz)/(ce-hz)*.8)*u;if(R()<.6){c.fillStyle='#4a3a30';poly(c,[x-14*s,y,x,y-12*s,x+14*s,y]);c.fill();c.fillStyle='rgba(255,210,160,.3)';poly(c,[x,y-12*s,x+14*s,y,x+10*s,y]);c.fill()}else{c.fillStyle='#2a3a2a';c.beginPath();c.arc(x,y-8*s,9*s,0,PI*2);c.fill();c.fillRect(x-1*s,y-4*s,2*s,6*s)}
    c.fillStyle='rgba(90,70,50,.35)';c.fillRect(x-16*s,y+1*s,32*s,2*s)}
  // the cliff edge and the camp on top of it
  c.fillStyle='#4a4a3a';c.beginPath();c.moveTo(0,ce);for(x=0;x<=W;x+=W/16)c.lineTo(x,ce+sin(x/W*6)*4*u+(R()-.5)*4*u);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  c.fillStyle=vg(c,0,ce,0,H,[[0,'#4a5038'],[.2,'#3a4030'],[1,'#22261c']]);c.fillRect(0,ce+6*u,W,H-ce);
  // plank walkways over the mud, puddles holding the sky
  for(i=0;i<9;i++){var y=lerp(ce+10*u,H*.98,Math.pow(i/9,.9)),x=W*.5+sin(i*.9)*W*.12,s=(.5+(y-ce)/(H-ce))*u;c.fillStyle='#7a5a3a';c.fillRect(x-30*s,y,60*s,8*s);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-30*s,y+8*s,60*s,2*s)}
  for(i=0;i<10;i++){var x=R()*W,y=lerp(ce+10*u,H,R()),w=(20+R()*60)*u*(.5+(y-ce)/(H-ce));c.fillStyle='rgba(200,180,190,.25)';c.beginPath();c.ellipse(x,y,w,w*.15,0,0,PI*2);c.fill()}
  // tents of patched canvas with guy ropes, a lamp in some; cookfires; washing on a line
  [[.14,.66,.8],[.34,.6,.6],[.7,.62,.7],[.86,.72,1],[.24,.82,1.2],[.62,.86,1.3]].forEach(function(q){var x=W*q[0],y=H*q[1],s=q[2]*u;c.fillStyle='#c8b898';poly(c,[x-50*s,y,x,y-50*s,x+50*s,y]);c.fill();c.fillStyle='rgba(0,0,0,.2)';poly(c,[x,y-50*s,x+50*s,y,x+8*s,y]);c.fill();
    c.fillStyle='#a89878';c.fillRect(x-20*s,y-22*s,14*s,12*s);c.strokeStyle='rgba(60,50,40,.7)';c.lineWidth=s;c.beginPath();c.moveTo(x,y-50*s);c.lineTo(x-70*s,y+4*s);c.moveTo(x,y-50*s);c.lineTo(x+70*s,y+4*s);c.stroke();
    if(q[2]>.9){c.fillStyle='#ffd080';c.beginPath();c.moveTo(x-8*s,y);c.lineTo(x,y-30*s);c.lineTo(x+8*s,y);c.fill();c.save();c.globalCompositeOperation='lighter';glow(c,x,y-12*s,40*s,'#ffb860',.4);c.restore()}});
  [[.48,.72],[.8,.9]].forEach(function(q){var x=W*q[0],y=H*q[1];for(var k=0;k<6;k++){c.fillStyle='#3a3a40';c.beginPath();c.arc(x+cos(k)*12*u,y+sin(k)*4*u,4*u,0,PI*2);c.fill()}data.fires.push([x,y-4*u])});
  var l0=[W*.05,H*.62],l1=[W*.3,H*.58];c.strokeStyle='#3a3028';c.lineWidth=u;c.beginPath();c.moveTo(l0[0],l0[1]);c.quadraticCurveTo((l0[0]+l1[0])/2,l0[1]+16*u,l1[0],l1[1]);c.stroke();for(i=1;i<6;i++){var f=i/6;data.wash.push([lerp(l0[0],l1[0],f),lerp(l0[1],l1[1],f)+16*u*4*f*(1-f)*.5,['#d8c8a8','#8a6a6a','#6a7a8a','#c8a070'][i%4]])}
  c.fillStyle=vg(c,0,H*.86,0,H,[[0,'rgba(20,20,14,0)'],[1,'rgba(20,20,14,.45)']]);c.fillRect(0,H*.86,W,H*.14);
  return data}
function floodcampDyn(g,W,H,t,o,d){if(!d||!d.fires)return;var u=min(W,H)/400;g.save();d.wash.forEach(function(w,i){var sw=sin(t*2+i)*3*u;g.fillStyle=w[2];poly(g,[w[0]-7*u,w[1],w[0]+7*u,w[1],w[0]+7*u+sw,w[1]+14*u,w[0]-7*u+sw,w[1]+13*u]);g.fill()});
  d.fires.forEach(function(f,i){for(var k=0;k<5;k++){var q=((t*.2+k/5+i*.3)%1);g.fillStyle='rgba(200,200,210,'+.15*(1-q)+')';g.beginPath();g.arc(f[0]+sin(t+k)*6*u,f[1]-q*60*u,(4+q*12)*u,0,PI*2);g.fill()}});
  g.globalCompositeOperation='lighter';d.fires.forEach(function(f,i){var k=.7+.3*sin(t*9+i)*sin(t*2.3);glow(g,f[0],f[1],30*u*k,'#ff9a40',.5*k);g.fillStyle='rgba(255,200,120,'+.8*k+')';g.beginPath();g.moveTo(f[0]-5*u,f[1]);g.quadraticCurveTo(f[0],f[1]-16*u*k,f[0]+5*u,f[1]);g.fill()});g.restore()}
BG.floodcamp={st:floodcampSt,dyn:floodcampDyn};

/* ---------- PRESSOUT: a white city crowding the top of a grey sea cliff, outfall pipes down its face ---------- */
function pressoutSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.5:.52),S=max(W,H),cx0=W*(port?.25:.4),ct=H*(port?.3:.32),data={drips:[]};
  c.fillStyle='#8a94a4';c.fillRect(0,0,W,H);sky(c,W,H,hz+2,R,'#6a7a94','#b8c4d4','#e8eef4',u);clouds(c,W,H,H*.02,hz*.6,R,'#a8b4c8','#ffffff',u,10);
  // the sea
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#7a8aa0'],[.4,'#4a5a74'],[1,'#2a3448']]);c.fillRect(0,hz,W,H-hz);
  c.save();c.globalCompositeOperation='screen';for(var i=0;i<60;i++){c.fillStyle='rgba(240,250,255,'+(.05+R()*.15)+')';c.fillRect(R()*W,lerp(hz,H,Math.pow(R(),1.5)),(10+R()*40)*u,.8*u)}c.restore();
  // the city: a hazy back row, then white blocks, domes and towers stepping up
  var x=cx0;while(x<W+20*u){var bw=(18+R()*30)*u,bh=(30+R()*80)*u;c.fillStyle='#c8d0dc';c.fillRect(x,ct-bh-20*u,bw,bh+20*u);x+=bw+R()*4*u}
  x=cx0-10*u;while(x<W+20*u){var bw=(20+R()*34)*u,bh=(16+R()*50)*u,col=['#f4f6fa','#e8ecf2','#dce2ea'][floor(R()*3)];c.fillStyle=col;c.fillRect(x,ct-bh,bw,bh+4*u);c.fillStyle='rgba(120,140,170,.35)';c.fillRect(x+bw*.75,ct-bh,bw*.25,bh+4*u);
    if(R()<.3){c.fillStyle='#f8faff';c.beginPath();c.arc(x+bw/2,ct-bh,bw*.42,PI,0);c.fill();c.fillStyle='rgba(120,140,170,.3)';c.beginPath();c.arc(x+bw/2,ct-bh,bw*.42,-PI/2,0);c.lineTo(x+bw/2,ct-bh);c.fill()}
    if(R()<.2){c.fillStyle='#e8ecf2';c.fillRect(x+bw*.4,ct-bh-40*u,bw*.2,40*u)}
    for(var k=0;k<3;k++)if(R()<.6){c.fillStyle='rgba(80,100,130,.5)';c.fillRect(x+bw*(.15+k*.25),ct-bh*.6,bw*.1,bh*.2)}x+=bw}
  // the cliff: grey rock face with strata, from the city down to the sea
  c.fillStyle=vg(c,cx0,0,W,0,[[0,'#6a7080'],[.3,'#8a909c'],[1,'#5a606c']]);c.beginPath();c.moveTo(cx0-20*u,ct);c.lineTo(W,ct);c.lineTo(W,H*1.02);c.lineTo(cx0-60*u,H*1.02);for(var y=H;y>ct;y-=H*.04)c.lineTo(cx0-20*u-(R()*30+((H-y)/H)*30)*u,y);c.closePath();c.fill();
  for(i=0;i<14;i++){var y=lerp(ct+6*u,H,i/14)+R()*6*u;c.strokeStyle='rgba(40,44,56,.35)';c.lineWidth=(1+R()*2)*u;c.beginPath();c.moveTo(cx0-40*u,y);for(x=cx0;x<=W;x+=W/12)c.lineTo(x,y+(R()-.5)*8*u);c.stroke();c.strokeStyle='rgba(230,236,245,.18)';c.lineWidth=u;c.beginPath();c.moveTo(cx0-40*u,y-2*u);c.lineTo(W,y-2*u);c.stroke()}
  // outfall pipes bending down the face, white and clean
  [.25,.55,.82].forEach(function(f,j){var px=lerp(cx0,W,f),pw=(port?10:14)*u;c.strokeStyle='#f0f4f8';c.lineWidth=pw;c.lineCap='round';c.beginPath();c.moveTo(px,ct);c.lineTo(px,ct+H*.12);c.quadraticCurveTo(px,ct+H*.18,px-30*u*(j%2?1:-1),ct+H*.2);c.lineTo(px-30*u*(j%2?1:-1),H*.9);c.stroke();
    c.strokeStyle='rgba(120,140,170,.45)';c.lineWidth=pw*.3;c.beginPath();c.moveTo(px+pw*.3,ct);c.lineTo(px+pw*.3,ct+H*.12);c.stroke();c.lineCap='butt';data.drips.push([px-30*u*(j%2?1:-1),H*.9,pw])});
  // a white causeway road climbing the cliff to the gate
  c.fillStyle='#e8ecf2';poly(c,[W*(port?.0:.15),H,W*(port?.2:.3),H,cx0+20*u,ct+H*.05,cx0+4*u,ct+H*.05]);c.fill();c.fillStyle='rgba(100,110,130,.3)';poly(c,[W*(port?.2:.3),H,W*(port?.24:.33),H,cx0+24*u,ct+H*.05,cx0+20*u,ct+H*.05]);c.fill();
  c.fillStyle=vg(c,0,H*.86,0,H,[[0,'rgba(20,24,34,0)'],[1,'rgba(20,24,34,.35)']]);c.fillRect(0,H*.86,W,H*.14);
  return data}
function pressoutDyn(g,W,H,t,o,d){if(!d||!d.drips)return;var u=min(W,H)/400;g.save();d.drips.forEach(function(p2,i){for(var k=0;k<4;k++){var q=((t*.4+k/4+i*.2)%1);g.strokeStyle='rgba(240,248,255,'+.4*(1-q)+')';g.lineWidth=u;g.beginPath();g.ellipse(p2[0],min(H*.98,p2[1]+H*.05),(4+q*30)*u,(1+q*6)*u,0,0,PI*2);g.stroke()}});g.restore()}
BG.pressout={st:pressoutSt,dyn:pressoutDyn};


/* ---------- CITY: an old stone city at night under the red tear ---------- */
function oldCitySt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.47:.5)},S=max(W,H*.9),GY=H*.62,XL=-S*.52,XR=S*.52,DM=9,fogc='#4a2030',data={lamps:[],wins:[]};
  // sky and far skyline
  sky(c,W,H,V.y+2,R,'#040208','#1a0814','#4a1420',u);for(var st=0;st<W*H/6000;st++){c.fillStyle='rgba(230,220,255,'+(.2+R()*.5)+')';c.fillRect(R()*W,R()*V.y*.6,u*.8,u*.8)}
  var gx=W*.5,gy=H*(port?.16:.14),gw=min(W*.7,300*u);c.save();c.globalCompositeOperation='screen';glow(c,gx,gy,S*.75,'#ff2a3a',.4);glow(c,gx,gy,S*.22,'#ff6a5a',.25);c.restore();clouds(c,W,H,gy-H*.04,V.y*.8,R,'#2a0c18','#ff5a5a',u,8);
  var sun=c.createRadialGradient(V.x,V.y,0,V.x,V.y,S*.45);sun.addColorStop(0,'rgba(255,110,90,.3)');sun.addColorStop(1,'rgba(255,80,80,0)');c.fillStyle=sun;c.fillRect(0,0,W,V.y+4);
  // distant clock tower and roofs at the end of the street
  var fx=V.x,fs=u*1.0;c.fillStyle='#1c0c18';
  for(var i=-6;i<=6;i++){var bw=(18+R()*22)*fs,bh=(14+R()*30)*fs,bx=fx+i*bw*.9;c.fillRect(bx-bw/2,V.y-bh,bw,bh+2);c.beginPath();c.moveTo(bx-bw/2-2*fs,V.y-bh);c.lineTo(bx,V.y-bh-10*fs);c.lineTo(bx+bw/2+2*fs,V.y-bh);c.fill()}
  c.fillStyle='#140812';c.fillRect(fx-9*fs,V.y-92*fs,18*fs,92*fs);c.beginPath();c.moveTo(fx-12*fs,V.y-92*fs);c.lineTo(fx,V.y-122*fs);c.lineTo(fx+12*fs,V.y-92*fs);c.fill();
  c.fillStyle='#ffe2a8';c.beginPath();c.arc(fx,V.y-74*fs,5.5*fs,0,PI*2);c.fill();c.strokeStyle='#6a4020';c.lineWidth=.8*fs;c.beginPath();c.moveTo(fx,V.y-74*fs);c.lineTo(fx,V.y-78*fs);c.moveTo(fx,V.y-74*fs);c.lineTo(fx+3*fs,V.y-73*fs);c.stroke();
  // street (cobbles in perspective)
  c.fillStyle=vg(c,0,V.y,0,H,[[0,'#5a4048'],[.25,'#4a3438'],[1,'#2a1c20']]);c.fillRect(0,V.y,W,H-V.y);
  for(var r=0;r<70;r++){var D=1+Math.pow(r/70,2.2)*(DM-1)*1.2,y=V.y+GY/D,y2=V.y+GY/(D+.15);if(y>H+20)continue;var rh=max(.6,(y-y2));
    var xa=V.x+XL*.92/D,xb=V.x+XR*.92/D,n=floor((xb-xa)/(rh*2.2))+1,off=(r%2)*.5;
    for(var k=0;k<n;k++){var x=xa+(k+off)*(xb-xa)/n,w=(xb-xa)/n*.46,sh=R()*.18;
      c.fillStyle='rgba('+floor(70+sh*90)+','+floor(54+sh*70)+','+floor(60+sh*60)+','+(.55+R()*.3)+')';c.beginPath();c.ellipse(x,y-rh*.3,w,rh*.42,0,0,PI*2);c.fill();
      if(R()<.5){c.fillStyle='rgba(255,200,160,'+(.08+R()*.1)/max(1,D*.6)+')';c.beginPath();c.ellipse(x-w*.2,y-rh*.45,w*.5,rh*.16,0,0,PI*2);c.fill()}}}
  // gutters along both kerbs
  [XL*.92,XR*.92].forEach(function(X){c.strokeStyle='rgba(20,10,14,.6)';c.lineWidth=2*u;c.beginPath();var a=P(V,X,GY,1),b=P(V,X,GY,DM*1.3);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  // pavements
  [[XL,XL*.92],[XR,XR*.92]].forEach(function(p){quad(c,P(V,p[0],GY,1),P(V,p[1],GY,1),P(V,p[1],GY,DM*1.3),P(V,p[0],GY,DM*1.3),'#3e2c30');
    quad(c,P(V,p[1],GY,1),P(V,p[1],GY-6*u,1),P(V,p[1],GY-6*u,DM*1.3),P(V,p[1],GY,DM*1.3),'#6a5058')});
  // houses on both sides, far to near so near ones overlap
  var houses=[];[-1,1].forEach(function(side){var d=1;while(d<DM){var w=.55+R()*.75;houses.push({side:side,d0:d,d1:min(DM,d+w),h:H*(port?(1.3+R()*.6):(.8+R()*.5)),col:['#4a3a42','#4e3c36','#3e3848','#4a4038','#38323e','#523e40'][floor(R()*6)],roof:['#2a1c28','#3a2226','#2c2430'][floor(R()*3)],k:R()});d+=w}});
  houses.sort(function(a,b){return b.d0-a.d0});
  houses.forEach(function(o){var X=o.side<0?XL:XR,Y0=GY-6*u,Y1=GY-o.h,D0=o.d0,D1=o.d1,depthT=min(1,(D0-1)/(DM-1)),
    base=mixc(o.col,fogc,depthT*.55),dark=mixc(o.col,'#120a14',.45+depthT*.1);
    var a=P(V,X,Y0,D0),b=P(V,X,Y0,D1),cc=P(V,X,Y1,D1),d=P(V,X,Y1,D0);
    var gr=c.createLinearGradient(0,d[1],0,a[1]);gr.addColorStop(0,dark);gr.addColorStop(.6,base);gr.addColorStop(1,mixc(base,'#ffb070',.15));quad(c,a,b,cc,d,gr);
    // timber framing / plaster lines
    c.strokeStyle=rgba('#1a0e10',.35);c.lineWidth=max(.5,1.4*u/D0);
    for(var f=1;f<4;f++){var p0=onFace(V,X,D0,D1,Y0,Y1,0,f/4),p1=onFace(V,X,D0,D1,Y0,Y1,1,f/4);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
    // windows: 2 columns x 3 floors, ground floor a shop window or door
    var cols=o.d1-o.d0>.9?3:2;
    for(var fl=0;fl<3;fl++)for(var cl=0;cl<cols;cl++){var s0=(cl+.28)/cols,s1=(cl+.72)/cols,v0=.12+fl*.29,v1=v0+(fl?.15:.2);
      var lit=o.k*7%1>.25?R()<.72:R()<.35,wc=lit?(R()<.5?'#ffc870':'#ffb060'):'#1a1426';
      var q0=onFace(V,X,D0,D1,Y0,Y1,s0,v0),q1=onFace(V,X,D0,D1,Y0,Y1,s1,v0),q2=onFace(V,X,D0,D1,Y0,Y1,s1,v1),q3=onFace(V,X,D0,D1,Y0,Y1,s0,v1);
      quad(c,[q0[0],q0[1]+1],[q1[0],q1[1]+1],[q2[0],q2[1]-1],[q3[0],q3[1]-1],'#1c1014');
      var ig=c.createLinearGradient(0,q3[1],0,q0[1]);ig.addColorStop(0,lit?mixc(wc,'#ffffff',.25):'#2a2440');ig.addColorStop(1,lit?mixc(wc,'#a04020',.35):'#120e1c');quad(c,q0,q1,q2,q3,ig);
      if(lit){var m0=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v0),m1=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,v1);c.strokeStyle='#2a1810';c.lineWidth=max(.4,1.1*u/D0);c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.stroke();
        var mm=onFace(V,X,D0,D1,Y0,Y1,(s0+s1)/2,(v0+v1)/2);data.wins.push([mm[0],mm[1],(q1[0]-q0[0]),D0]);
        // light spilling onto the street below
        if(fl===0){var g0=P(V,X*.93,GY,lerp(D0,D1,(s0+s1)/2));c.save();c.globalCompositeOperation='lighter';c.fillStyle=vg(c,0,g0[1]-2,0,g0[1]+40*u/D0,[[0,rgba(wc,.28/D0)],[1,rgba(wc,0)]]);c.fillRect(g0[0]-abs(q1[0]-q0[0])*1.4,g0[1]-2,abs(q1[0]-q0[0])*2.8,40*u/D0);c.restore()}}
      // sill
      c.strokeStyle=rgba('#d8b0a0',.35);c.lineWidth=max(.4,1.2*u/D0);c.beginPath();c.moveTo(q0[0],q0[1]+1.5*u/D0);c.lineTo(q1[0],q1[1]+1.5*u/D0);c.stroke()}
    // eave and gable roof seen from the street: a dark band and a ridge rising behind
    var rTop=GY-o.h-H*(.08+o.k*.06),e0=P(V,X*1.03,Y1,D0),e1=P(V,X*1.03,Y1,D1),r0=P(V,X*1.15,rTop,lerp(D0,D1,.5));
    c.fillStyle=mixc(o.roof,fogc,depthT*.4);poly(c,[d[0],d[1],cc[0],cc[1],e1[0],e1[1],r0[0],r0[1],e0[0],e0[1]]);c.fill();
    c.strokeStyle=rgba('#ff5a6a',.45);c.lineWidth=max(.5,1.4*u/D0);c.beginPath();c.moveTo(d[0],d[1]);c.lineTo(cc[0],cc[1]);c.stroke();
    // chimney
    if(o.k>.35){var ch=P(V,X*1.12,rTop+H*.02,lerp(D0,D1,.7)),cw=10*u/D0,chh=28*u/D0;c.fillStyle=mixc('#3a2420',fogc,depthT*.4);c.fillRect(ch[0]-cw/2,ch[1]-chh,cw,chh);c.fillStyle=mixc('#5a3a30',fogc,depthT*.4);c.fillRect(ch[0]-cw*.65,ch[1]-chh,cw*1.3,cw*.35);data.smoke=data.smoke||[];data.smoke.push([ch[0],ch[1]-chh,u/D0])}
    // seam between houses
    c.strokeStyle='rgba(10,5,8,.5)';c.lineWidth=max(.6,2*u/D0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(d[0],d[1]);c.stroke()});
  // gas lamps along both kerbs
  [-1,1].forEach(function(side){for(var d=1.25;d<DM;d+=1.35){var X=(side<0?XL:XR)*.88,b=P(V,X,GY-6*u,d),t=P(V,X,GY-H*.42,d),s=1/d;
    c.strokeStyle='#120a0e';c.lineWidth=max(1,5*u*s);c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(t[0],t[1]);c.stroke();
    c.fillStyle='#120a0e';c.fillRect(t[0]-7*u*s,t[1]-2*u*s,14*u*s,3*u*s);
    var lx=t[0],ly=t[1]-10*u*s;c.fillStyle='#ffe6b0';poly(c,[lx-6*u*s,ly-8*u*s,lx+6*u*s,ly-8*u*s,lx+4*u*s,ly+8*u*s,lx-4*u*s,ly+8*u*s]);c.fill();
    c.fillStyle='#120a0e';poly(c,[lx-8*u*s,ly-8*u*s,lx+8*u*s,ly-8*u*s,lx,ly-15*u*s]);c.fill();
    c.save();c.globalCompositeOperation='lighter';glow(c,lx,ly,70*u*s,'#ffb860',.55);var gp=P(V,X*.9,GY,d);
    c.fillStyle=vg(c,gp[0],gp[1],gp[0],gp[1]+90*u*s,[[0,'rgba(255,190,110,'+.35*s+')'],[1,'rgba(255,170,90,0)']]);c.fillRect(gp[0]-6*u*s,gp[1],12*u*s,90*u*s);c.restore();
    data.lamps.push([lx,ly,u*s])}});
  // wet sheen: long reflections of the lamps on the cobbles
  // near ground shadow so characters stand on something
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(10,4,8,0)'],[1,'rgba(10,4,8,.55)']]);c.fillRect(0,H*.8,W,H*.2);
  var top=[],bot=[],n=14;for(var q=0;q<=n;q++){var fr=q/n,xx=gx-gw/2+gw*fr,op=sin(fr*PI)*(28*u)*(.6+R()*.6);top.push(xx,gy-op+(R()-.5)*6*u);bot.push(xx,gy+op*.8+(R()-.5)*6*u)}
  var br=[];for(q=0;q<7;q++){var ang=R()*PI*2,bx=gx+cos(ang)*gw*.35,by=gy+sin(ang)*20*u;br.push(jagP(R,bx,by,bx+cos(ang)*(40+R()*60)*u,by+sin(ang)*(30+R()*40)*u,5,14*u))}
  data.gx=gx;data.gy=gy;data.gw=gw;data.top=top;data.bot=bot;data.br=br;
  return data}
function riftTear(g,W,H,t,d){var u=min(W,H)/400,p=.75+.25*sin(t*2.3)+.08*sin(t*7.1),i,T=d.top,B=d.bot;g.save();g.globalCompositeOperation='lighter';
  g.save();g.translate(d.gx,d.gy);g.scale(1,(70*u*p)/(d.gw*.75));glow(g,0,0,d.gw*.75,'#ff2030',.45*p);g.restore();g.globalCompositeOperation='source-over';
  g.beginPath();g.moveTo(T[0],T[1]);for(i=2;i<T.length;i+=2)g.lineTo(T[i],T[i+1]-sin(t*3+i)*1.5*u);for(i=B.length-2;i>=0;i-=2)g.lineTo(B[i],B[i+1]+sin(t*3+i)*1.5*u);g.closePath();
  var rg=g.createRadialGradient(d.gx,d.gy,0,d.gx,d.gy,d.gw*.5);rg.addColorStop(0,'#000000');rg.addColorStop(.6,'#1a0010');rg.addColorStop(1,'#5a0018');g.fillStyle=rg;g.fill();
  g.save();g.clip();g.globalCompositeOperation='lighter';for(i=0;i<10;i++){var sa=t*.6+i*.63,sr=((t*.15+i/10)%1)*d.gw*.4;glow(g,d.gx+cos(sa)*sr,d.gy+sin(sa)*sr*.3,10*u,'#ff4a6a',.5)}g.restore();
  g.globalCompositeOperation='lighter';g.lineJoin='round';g.strokeStyle='rgba(255,40,60,'+(.35*p).toFixed(3)+')';g.lineWidth=9*u*p;g.stroke();g.strokeStyle='rgba(255,120,110,'+(.7*p).toFixed(3)+')';g.lineWidth=3*u;g.stroke();g.strokeStyle='rgba(255,230,220,.9)';g.lineWidth=1.2*u;g.stroke();
  d.br.forEach(function(b){g.beginPath();g.moveTo(b[0],b[1]);for(var k=2;k<b.length;k+=2)g.lineTo(b[k],b[k+1]);g.strokeStyle='rgba(255,60,70,'+(.4*p).toFixed(3)+')';g.lineWidth=4*u;g.stroke();g.strokeStyle='rgba(255,190,180,'+(.7*p).toFixed(3)+')';g.lineWidth=u;g.stroke()});
  for(i=0;i<30;i++){var q=((t*(.08+(i%5)*.015)+i*.37)%1),ex=d.gx+(((i*.618)%1)-.5)*d.gw+sin(t+i)*15*u,ey=d.gy+q*H*.6;g.fillStyle=i%2?'#ff6a4a':'#ff2a4a';g.globalAlpha=(1-q)*.8;g.fillRect(ex,ey,2*u,2*u)}g.globalAlpha=1;g.restore()}
function oldCityDyn(g,W,H,t,o,d){if(!d||!d.top)return;hubDyn(g,W,H,t,o,d);riftTear(g,W,H,t,d)}
BG.city={st:oldCitySt,dyn:oldCityDyn};
/* ================= Dec 22 revamp: new Collegium rooms (drawn in code, Z's backdrop exception) =================
   karef refectory, kaforge Artificing workshop, kadorm first-year dormitory, karoof the Collegium roofs at night,
   kgwood a snowy charcoal-burners' camp in the Greywood. Same one-point perspective kit as the rooms above. */

/* ---------- KAREF: the refectory, long tables under high windows, a hearth at the far end ---------- */
function karefSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.42:.4)},S=max(W,H*.9),XL=-S*.6,XR=S*.6,YF=H*(port?.52:.58),YC=-H*(port?.72:.8),D0=.5,D1=4.2,data={cands:[],fire:null};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#1a120c';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#7a6450',floor:vg(c,0,V.y,0,H,[[0,'#5a4434'],[1,'#2a1c12']]),ceil:'#3a2a1e',left:vg(c,0,0,W*.4,0,[[0,'#5a4636'],[1,'#7a6450']]),right:vg(c,W,0,W*.6,0,[[0,'#4a3a2c'],[1,'#6a5644']])});
  // flagstone floor
  for(var d=D0;d<D1;d+=.22){var a=p(XL,YF,d),b=p(XR,YF,d);c.strokeStyle='rgba(20,12,6,.35)';c.lineWidth=max(.5,1.2*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(var k=-8;k<=8;k++){var X=k/8*XR,a=p(X,YF,D0),b=p(X,YF,D1);c.strokeStyle='rgba(20,12,6,.25)';c.lineWidth=max(.5,u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // roof beams crossing the hall
  for(d=.9;d<D1;d+=.55){var a=p(XL,YC*.92,d),b=p(XR,YC*.92,d),a2=p(XL,YC*.86,d),b2=p(XR,YC*.86,d);quad(c,a,b,b2,a2,'#2a1c12');c.fillStyle=rgba('#ffcf8a',.08);c.fillRect(a2[0],a2[1],b2[0]-a2[0],max(1,u/d))}
  // tall arched windows high on both side walls, winter light
  [XL,XR].forEach(function(X,si){for(var i=0;i<4;i++){var d0=.8+i*.85,d1=d0+.42,y0=YF-H*.42,y1=YC*.62;
    var q0=onFace(V,X,d0,d1,y0,y1,0,0),q1=onFace(V,X,d0,d1,y0,y1,1,0),q2=onFace(V,X,d0,d1,y0,y1,1,1),q3=onFace(V,X,d0,d1,y0,y1,0,1);
    quad(c,q0,q1,q2,q3,vg(c,0,q3[1],0,q0[1],[[0,'#c8d8f0'],[1,'#e8eef8']]));
    for(var m=1;m<4;m++){var t0=onFace(V,X,d0,d1,y0,y1,0,m/4),t1=onFace(V,X,d0,d1,y0,y1,1,m/4);c.strokeStyle='#3a2a1e';c.lineWidth=max(1,2.4*u/d0);c.beginPath();c.moveTo(t0[0],t0[1]);c.lineTo(t1[0],t1[1]);c.stroke()}
    var mm0=onFace(V,X,d0,d1,y0,y1,.5,0),mm1=onFace(V,X,d0,d1,y0,y1,.5,1);c.beginPath();c.moveTo(mm0[0],mm0[1]);c.lineTo(mm1[0],mm1[1]);c.stroke();
    c.strokeStyle='#4a3626';c.lineWidth=max(1.5,5*u/d0);poly(c,[q0[0],q0[1],q1[0],q1[1],q2[0],q2[1],q3[0],q3[1]]);c.stroke();
    c.save();c.globalCompositeOperation='screen';var f0=p(X*.4,YF,d0+.3),f1=p(X*.4,YF,d1+.3);c.fillStyle=vg(c,q3[0],q3[1],f0[0],f0[1],[[0,'rgba(210,225,255,.13)'],[1,'rgba(210,225,255,0)']]);poly(c,[q3[0],q3[1],q2[0],q2[1],f1[0],f1[1],f0[0],f0[1]]);c.fill();c.restore()}});
  // the great hearth in the back wall, with a crest above
  var h0=p(-S*.16,YF,D1),h1=p(S*.16,YF-H*.3,D1);c.fillStyle='#4a3a30';c.fillRect(h0[0]-6*u,h1[1]-8*u,h1[0]-h0[0]+12*u,h0[1]-h1[1]+8*u);
  c.fillStyle='#120804';var hw=h1[0]-h0[0],hh=h0[1]-h1[1];c.beginPath();c.moveTo(h0[0]+hw*.12,h0[1]);c.lineTo(h0[0]+hw*.12,h1[1]+hh*.35);c.quadraticCurveTo(h0[0]+hw*.5,h1[1]+hh*.05,h0[0]+hw*.88,h1[1]+hh*.35);c.lineTo(h0[0]+hw*.88,h0[1]);c.fill();
  var fx=h0[0]+hw*.5,fy=h0[1]-hh*.12;c.fillStyle='#ff9a3a';for(k=0;k<7;k++){c.beginPath();c.ellipse(fx+(k-3)*hw*.06,fy,hw*.035,hh*(.1+R()*.08),0,0,PI*2);c.fill()}
  c.save();c.globalCompositeOperation='lighter';glow(c,fx,fy,S*.22,'#ff8a30',.45);c.restore();data.fire=[fx,fy,hw];
  var cr=p(0,YF-H*.42,D1);c.fillStyle='#8a2a2a';poly(c,[cr[0]-14*u,cr[1]-16*u,cr[0]+14*u,cr[1]-16*u,cr[0]+14*u,cr[1]+4*u,cr[0],cr[1]+16*u,cr[0]-14*u,cr[1]+4*u]);c.fill();c.strokeStyle='#d8b060';c.lineWidth=1.6*u;c.stroke();
  c.fillStyle='#d8b060';c.beginPath();c.arc(cr[0],cr[1]-2*u,5*u,0,PI*2);c.fill();
  // two long tables with benches, running away from us, plates, jugs and candles
  var tabs=port?[-.24,.24]:[-.3,.3];
  tabs.forEach(function(tx){var x0=S*(tx-.09),x1=S*(tx+.09),ty=YF-H*.11,d0=.85,d1=D1*.86;
    [-1,1].forEach(function(s){var bx0=s<0?x0-S*.055:x1+S*.015,bx1=bx0+S*.04;boxAt(c,V,bx0,bx1,YF,YF-H*.06,d0,d1,'#5a3a22','#3a2412','#2e1c0e')});
    for(var dd=d0+.1;dd<d1;dd+=.9){[x0+S*.02,x1-S*.02].forEach(function(lx){var a=p(lx,YF,dd),b=p(lx,ty,dd);c.strokeStyle='#22140a';c.lineWidth=max(1,4*u/dd);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()})}
    boxAt(c,V,x0,x1,ty,ty-H*.018,d0,d1,'#7a5434','#4a2e18','#3a2412');
    for(dd=d0+.15;dd<d1-.1;dd+=.32){var pl=p(tx*S-S*.045,ty-H*.02,dd),pr=p(tx*S+S*.045,ty-H*.02,dd);[pl,pr].forEach(function(q){c.fillStyle='#d8d0c0';c.beginPath();c.ellipse(q[0],q[1],7*u/dd,2.4*u/dd,0,0,PI*2);c.fill();c.fillStyle='#8a6a3a';c.beginPath();c.ellipse(q[0],q[1]-.6*u/dd,3.5*u/dd,1.1*u/dd,0,0,PI*2);c.fill()});
      if(R()<.55){var cd=p(tx*S,ty-H*.02,dd+.08);c.fillStyle='#efe4c8';c.fillRect(cd[0]-1.2*u/dd,cd[1]-9*u/dd,2.4*u/dd,9*u/dd);data.cands.push([cd[0],cd[1]-10*u/dd,1/dd])}
      else{var jg=p(tx*S,ty-H*.02,dd+.08);c.fillStyle='#6a7a8a';c.fillRect(jg[0]-3*u/dd,jg[1]-8*u/dd,6*u/dd,8*u/dd)}}});
  // banners hanging from the beams
  for(var i=0;i<3;i++){var bd=1.4+i*.9,bx=(i%2?1:-1)*S*.42,b0=p(bx,YC*.86,bd),b1=p(bx+S*.06,YC*.86+H*.36,bd);c.fillStyle=['#3a4a7a','#7a2a2a','#2a5a3a'][i];poly(c,[b0[0],b0[1],b1[0],b0[1],b1[0],b1[1],(b0[0]+b1[0])/2,b1[1]-H*.03/bd,b0[0],b1[1]]);c.fill();c.fillStyle=rgba('#d8b060',.8);c.fillRect(b0[0],b0[1],b1[0]-b0[0],2*u/bd)}
  c.fillStyle=vg(c,0,H*.8,0,H,[[0,'rgba(10,6,2,0)'],[1,'rgba(10,6,2,.55)']]);c.fillRect(0,H*.8,W,H*.2);
  return data}
function karefDyn(g,W,H,t,o,d){if(!d||!d.fire)return;var u=min(W,H)/400;g.save();g.globalCompositeOperation='lighter';
  var f=.8+.2*sin(t*6)*sin(t*1.7);glow(g,d.fire[0],d.fire[1],d.fire[2]*1.4,'#ff8a30',.28*f);
  d.cands.forEach(function(q,i){var k=.75+.25*sin(t*9+i*1.7);glow(g,q[0],q[1],14*u*q[2],'#ffc870',.5*k);g.fillStyle='rgba(255,240,190,'+k+')';g.beginPath();g.ellipse(q[0],q[1],1.4*u*q[2],2.6*u*q[2],0,0,PI*2);g.fill()});g.restore()}
BG.karef={st:karefSt,dyn:karefDyn};

/* ---------- KAFORGE: Artificing, benches and a forge, brass and tools on pegboards ---------- */
function kaforgeSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*(port?.46:.44),y:H*(port?.44:.43)},S=max(W,H*.9),XL=-S*.55,XR=S*.6,YF=H*(port?.5:.55),YC=-H*(port?.62:.7),D0=.5,D1=3.2,data={forge:null,sparks:[],lamps:[]};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#140c08';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#5a4436',floor:vg(c,0,V.y,0,H,[[0,'#4a3a30'],[1,'#1e1410']]),ceil:'#2a1c14',left:vg(c,0,0,W*.4,0,[[0,'#3e2e24'],[1,'#5a4436']]),right:vg(c,W,0,W*.6,0,[[0,'#3a2a20'],[1,'#544032']])});
  brickFace(c,V,XL,D0,D1,YF,YC,16,22,'#6a4a3a',R,u,'#2a1a12');
  // sawdust and scorch marks on the floor
  for(var i=0;i<120;i++){var x=R()*W,y=lerp(V.y+H*.06,H,R());c.fillStyle=R()<.5?'rgba(200,160,100,.12)':'rgba(10,6,2,.18)';c.beginPath();c.ellipse(x,y,(2+R()*5)*u,(1+R()*2)*u,0,0,PI*2);c.fill()}
  // the forge in the back-left corner: brick hood, coals, bellows, an anvil in front
  var fb=p(XL*.68,YF,D1*.92),fs=1/(D1*.92)*3;c.fillStyle='#5a3426';c.fillRect(fb[0]-30*u*fs,fb[1]-34*u*fs,60*u*fs,34*u*fs);
  c.fillStyle='#3a2018';poly(c,[fb[0]-34*u*fs,fb[1]-34*u*fs,fb[0]+34*u*fs,fb[1]-34*u*fs,fb[0]+14*u*fs,fb[1]-70*u*fs,fb[0]-14*u*fs,fb[1]-70*u*fs]);c.fill();c.fillRect(fb[0]-8*u*fs,p(0,YC,D1)[1],16*u*fs,fb[1]-70*u*fs-p(0,YC,D1)[1]);
  c.fillStyle='#1a0a04';c.fillRect(fb[0]-22*u*fs,fb[1]-30*u*fs,44*u*fs,10*u*fs);for(i=0;i<14;i++){c.fillStyle=R()<.5?'#ff6a20':'#ffb040';c.beginPath();c.arc(fb[0]+(R()-.5)*40*u*fs,fb[1]-24*u*fs+(R()-.5)*4*u*fs,(1.5+R()*2)*u*fs,0,PI*2);c.fill()}
  c.save();c.globalCompositeOperation='lighter';glow(c,fb[0],fb[1]-26*u*fs,90*u*fs,'#ff7020',.55);c.restore();data.forge=[fb[0],fb[1]-26*u*fs,fs];
  c.fillStyle='#6a4a30';poly(c,[fb[0]+34*u*fs,fb[1]-20*u*fs,fb[0]+56*u*fs,fb[1]-30*u*fs,fb[0]+56*u*fs,fb[1]-14*u*fs]);c.fill();
  var an=p(XL*.3,YF,1.6),as=1/1.6*3;c.fillStyle='#2a2a30';c.fillRect(an[0]-6*u*as,an[1]-16*u*as,12*u*as,16*u*as);c.fillStyle='#3a3a44';poly(c,[an[0]-20*u*as,an[1]-16*u*as,an[0]+14*u*as,an[1]-16*u*as,an[0]+24*u*as,an[1]-20*u*as,an[0]+14*u*as,an[1]-24*u*as,an[0]-20*u*as,an[1]-24*u*as]);c.fill();
  c.fillStyle=rgba('#ffb070',.35);c.fillRect(an[0]-20*u*as,an[1]-24*u*as,34*u*as,1.4*u*as);
  // pegboard of tools on the back wall
  var pb0=p(-S*.05,YF-H*.5,D1),pb1=p(S*.42,YF-H*.22,D1);c.fillStyle='#7a5a3a';c.fillRect(pb0[0],pb0[1],pb1[0]-pb0[0],pb1[1]-pb0[1]);
  for(var r=0;r<6;r++)for(var k=0;k<14;k++){c.fillStyle='rgba(30,18,8,.55)';c.fillRect(pb0[0]+(k+.5)*(pb1[0]-pb0[0])/14,pb0[1]+(r+.5)*(pb1[1]-pb0[1])/6,1.2*u,1.2*u)}
  var tw=pb1[0]-pb0[0],th=pb1[1]-pb0[1];for(i=0;i<9;i++){var tx=pb0[0]+tw*(.06+i*.105),ty=pb0[1]+th*(.12+(i%3)*.28);c.strokeStyle=['#8a8a92','#b08a3a','#6a6a72'][i%3];c.lineWidth=1.6*u;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+(R()-.5)*4*u,ty+th*.2);c.stroke();c.fillStyle='#4a2a1a';c.fillRect(tx-1.5*u,ty+th*.16,3*u,th*.1)}
  // gears and brass rings hung on nails
  for(i=0;i<4;i++){var gx=pb1[0]+(8+i*14)*u,gy=pb0[1]+(10+(i%2)*20)*u,gr=(5+R()*4)*u;c.strokeStyle='#c89a40';c.lineWidth=2*u;c.beginPath();c.arc(gx,gy,gr,0,PI*2);c.stroke();for(var tt=0;tt<8;tt++){var aa=tt/8*PI*2;c.beginPath();c.moveTo(gx+cos(aa)*gr,gy+sin(aa)*gr);c.lineTo(gx+cos(aa)*(gr+2*u),gy+sin(aa)*(gr+2*u));c.stroke()}}
  // a window over the right bench, snow outside
  var w0=onFace(V,XR,1.3,2.2,YF-H*.36,YC*.45,0,0),w2=onFace(V,XR,1.3,2.2,YF-H*.36,YC*.45,1,1),w1=onFace(V,XR,1.3,2.2,YF-H*.36,YC*.45,1,0),w3=onFace(V,XR,1.3,2.2,YF-H*.36,YC*.45,0,1);
  quad(c,w0,w1,w2,w3,vg(c,0,w3[1],0,w0[1],[[0,'#2a3448'],[1,'#7a8aa8']]));c.strokeStyle='#2a1a10';c.lineWidth=4*u;poly(c,[w0[0],w0[1],w1[0],w1[1],w2[0],w2[1],w3[0],w3[1]]);c.stroke();
  // long workbenches with vices, brass, glass rings and a lamp each
  var benches=port?[[XR*.4,1.0,2.4]]:[[XR*.45,.95,2.4],[-S*.05,1.1,1.7]];
  benches.forEach(function(bq,bi){var x0=bq[0],x1=x0+S*.16,ty=YF-H*.12,d0=bq[1],d1=bq[2];
    [[x0,d0],[x1,d0],[x0,d1],[x1,d1]].forEach(function(q){var a=p(q[0],YF,q[1]),b=p(q[0],ty,q[1]);c.strokeStyle='#1e120a';c.lineWidth=max(1,4*u/q[1]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
    boxAt(c,V,x0,x1,ty,ty-H*.025,d0,d1,'#8a6440','#5a3a20','#4a2e18');
    for(var dd=d0+.15;dd<d1;dd+=.3){var q=p(x0+S*(.03+R()*.1),ty-H*.026,dd),s=1/dd;
      var kind=floor(R()*4);if(kind===0){c.strokeStyle='#d8b060';c.lineWidth=2*u*s;c.beginPath();c.arc(q[0],q[1]-4*u*s,4*u*s,0,PI*2);c.stroke();c.fillStyle='rgba(200,230,255,.5)';c.beginPath();c.arc(q[0],q[1]-4*u*s,3*u*s,0,PI*2);c.fill()}
      else if(kind===1){c.fillStyle='#4a4a52';c.fillRect(q[0]-5*u*s,q[1]-6*u*s,10*u*s,6*u*s);c.fillStyle='#6a6a72';c.fillRect(q[0]-1*u*s,q[1]-12*u*s,2*u*s,6*u*s)}
      else if(kind===2){c.fillStyle='#b08a3a';c.fillRect(q[0]-6*u*s,q[1]-2*u*s,12*u*s,2*u*s)}
      else{c.fillStyle='#e8e0d0';c.fillRect(q[0]-5*u*s,q[1]-1.2*u*s,10*u*s,1.2*u*s)}}
    var lp=p(x0+S*.12,ty-H*.03,d0+.25),ls=1/(d0+.25);c.fillStyle='#3a2a1a';c.fillRect(lp[0]-1*u*ls,lp[1]-22*u*ls,2*u*ls,22*u*ls);c.fillStyle='#ffd890';c.beginPath();c.arc(lp[0],lp[1]-24*u*ls,4*u*ls,0,PI*2);c.fill();data.lamps.push([lp[0],lp[1]-24*u*ls,ls])});
  for(i=0;i<16;i++)data.sparks.push([R()*7,R()]);
  c.fillStyle=vg(c,0,H*.82,0,H,[[0,'rgba(8,4,2,0)'],[1,'rgba(8,4,2,.6)']]);c.fillRect(0,H*.82,W,H*.18);
  return data}
function kaforgeDyn(g,W,H,t,o,d){if(!d||!d.forge)return;var u=min(W,H)/400,f=d.forge,k=.75+.25*sin(t*5)*sin(t*1.9);g.save();g.globalCompositeOperation='lighter';
  glow(g,f[0],f[1],110*u*f[2]*.5,'#ff6a20',.35*k);
  d.sparks.forEach(function(s){var q=((t*.5+s[1])%1);g.fillStyle='rgba(255,'+floor(180+70*(1-q))+',90,'+(1-q)+')';g.fillRect(f[0]+sin(s[0]+q*3)*20*u*f[2]*.3,f[1]-q*90*u*f[2]*.3,1.6*u,1.6*u)});
  d.lamps.forEach(function(l,i){glow(g,l[0],l[1],30*u*l[2],'#ffd890',.35*(.9+.1*sin(t*3+i)))});g.restore()}
BG.kaforge={st:kaforgeSt,dyn:kaforgeDyn};

/* ---------- KADORM: the first-year dormitory, iron beds in a row, trunks, a frosted window, one lamp ---------- */
function kadormSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,V={x:W*.5,y:H*(port?.44:.43)},S=max(W,H*.9),XL=-S*.5,XR=S*.5,YF=H*(port?.5:.54),YC=-H*(port?.5:.56),D0=.5,D1=3.6,data={lamp:null,frost:null};
  function p(X,Y,D){return P(V,X,Y,D)}
  c.fillStyle='#0c0e16';c.fillRect(0,0,W,H);
  roomBox(c,V,XL,XR,YF,YC,D0,D1,{back:'#3a3e52',floor:vg(c,0,V.y,0,H,[[0,'#3a2e26'],[1,'#16100c']]),ceil:'#24263a',left:vg(c,0,0,W*.4,0,[[0,'#2a2e40'],[1,'#3a3e52']]),right:vg(c,W,0,W*.6,0,[[0,'#262a3a'],[1,'#363a4e']])});
  for(var k=-10;k<=10;k++){var X=k/10*XR,a=p(X,YF,D0),b=p(X,YF,D1);c.strokeStyle='rgba(10,6,4,.4)';c.lineWidth=max(.5,u);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // sloped attic ceiling with rafters
  for(var d=.8;d<D1;d+=.4){var a=p(XL,YC,d),b=p(XR,YC,d);c.strokeStyle='#14141e';c.lineWidth=max(1,5*u/d);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  // the window at the far end: moonlight, frost creeping in from the corners
  var w0=p(-S*.12,YF-H*.42,D1),w1=p(S*.12,YF-H*.12,D1),ww=w1[0]-w0[0],wh=w1[1]-w0[1];
  c.fillStyle=vg(c,0,w0[1],0,w1[1],[[0,'#1a2a4a'],[1,'#3a5070']]);c.fillRect(w0[0],w0[1],ww,wh);
  for(var i=0;i<30;i++){c.fillStyle='rgba(230,240,255,'+(.3+R()*.6)+')';c.fillRect(w0[0]+R()*ww,w0[1]+R()*wh*.6,u*.8,u*.8)}
  c.fillStyle='#e8eef8';c.beginPath();c.arc(w0[0]+ww*.7,w0[1]+wh*.25,6*u,0,PI*2);c.fill();
  data.frost=[w0[0],w0[1],ww,wh];
  for(i=0;i<4;i++){var cx=i<2?w0[0]:w0[0]+ww,cy=i%2?w0[1]+wh:w0[1];for(var f=0;f<14;f++){var a=R()*PI*2,L=(6+R()*20)*u;c.strokeStyle='rgba(230,240,255,'+(.25+R()*.35)+')';c.lineWidth=.8*u;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+cos(a)*L*(i<2?1:-1)*.6,cy+sin(a)*L*(i%2?-1:1)*.6);c.stroke()}}
  c.strokeStyle='#1a1410';c.lineWidth=3*u;c.strokeRect(w0[0],w0[1],ww,wh);c.beginPath();c.moveTo(w0[0]+ww/2,w0[1]);c.lineTo(w0[0]+ww/2,w1[1]);c.moveTo(w0[0],w0[1]+wh/2);c.lineTo(w1[0],w0[1]+wh/2);c.stroke();
  c.save();c.globalCompositeOperation='screen';var m0=p(-S*.18,YF,D1*.7),m1=p(S*.18,YF,D1*.7),m2=p(S*.3,YF,1.2),m3=p(-S*.3,YF,1.2);quad(c,m0,m1,m2,m3,'rgba(150,180,230,.08)');c.restore();
  // iron beds down both sides, grey blankets, a trunk at each foot
  [-1,1].forEach(function(side){for(var j=4;j>=0;j--){var d0=.8+j*.58,d1=d0+.42,x0=side<0?XL+S*.02:XR-S*.26,x1=x0+S*.24,by=YF-H*.07;
    boxAt(c,V,x0,x1,by,by-H*.03,d0,d1,j%2?'#6a6e7a':'#5a5e6a','#3a3e4a','#2e323e');
    var pw=p(side<0?x0+S*.03:x1-S*.07,by-H*.03,d0+.06);c.fillStyle='#d8d4c8';c.beginPath();c.ellipse(pw[0]+S*.02/d0,pw[1],10*u/d0,3*u/d0,0,0,PI*2);c.fill();
    var hb=side<0?x0:x1;var a=p(hb,YF,d0),b=p(hb,by-H*.1,d0),a2=p(hb,YF,d1),b2=p(hb,by-H*.1,d1);c.strokeStyle='#1a1a20';c.lineWidth=max(1,3*u/d0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(b2[0],b2[1]);c.lineTo(a2[0],a2[1]);c.stroke();
    var tx0=side<0?x1+S*.01:x0-S*.07;boxAt(c,V,tx0,tx0+S*.06,YF,YF-H*.05,d0+.05,d1-.05,'#5a3a22','#3a2412','#2e1c0e');
    var cl=p(tx0+S*.03,YF-H*.03,d0+.05);c.fillStyle='#b08a3a';c.fillRect(cl[0]-1.5*u/d0,cl[1]-1.5*u/d0,3*u/d0,3*u/d0)}});
  // one oil lamp on a stool in the aisle, left burning low
  var lp=p(-S*.02,YF-H*.08,1.3),ls=1/1.3;c.fillStyle='#3a2a1a';c.fillRect(lp[0]-6*u*ls,lp[1],12*u*ls,(YF-H*.08)*0+H*.08*ls);c.fillStyle='#d8c890';c.fillRect(lp[0]-3*u*ls,lp[1]-9*u*ls,6*u*ls,9*u*ls);
  c.save();c.globalCompositeOperation='lighter';glow(c,lp[0],lp[1]-6*u*ls,120*u*ls,'#ffb860',.35);c.restore();data.lamp=[lp[0],lp[1]-6*u*ls,ls];
  c.fillStyle=vg(c,0,0,0,H,[[0,'rgba(4,4,10,.35)'],[.4,'rgba(4,4,10,0)'],[1,'rgba(4,4,10,.5)']]);c.fillRect(0,0,W,H);
  return data}
function kadormDyn(g,W,H,t,o,d){if(!d||!d.lamp)return;var u=min(W,H)/400,l=d.lamp,k=.8+.2*sin(t*4)*sin(t*1.3);g.save();g.globalCompositeOperation='lighter';
  glow(g,l[0],l[1],70*u*l[2],'#ffb860',.3*k);g.fillStyle='rgba(255,230,170,'+k+')';g.beginPath();g.ellipse(l[0],l[1]-2*u*l[2],1.6*u*l[2],3*u*l[2],0,0,PI*2);g.fill();g.restore()}
BG.kadorm={st:kadormSt,dyn:kadormDyn};

/* ---------- KAROOF: the Collegium roofs at night: slate pitches, chimneys, the bell tower, the city far below ---------- */
function karoofSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.5:.54),S=max(W,H),data={lamps:[],smoke:[],stars:[]};
  c.fillStyle='#060814';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#03050e','#101a34','#2a3a5a',u);
  for(var i=0;i<W*H/2600;i++){var x=R()*W,y=R()*hz*.85;data.stars.push([x,y,R()*6]);c.fillStyle='rgba(230,236,255,'+(.25+R()*.6)+')';c.fillRect(x,y,u*.9,u*.9)}
  var mx=W*(port?.78:.82),my=H*.14;c.save();c.globalCompositeOperation='screen';glow(c,mx,my,S*.35,'#9ab0e0',.28);c.restore();c.fillStyle='#eef2ff';c.beginPath();c.arc(mx,my,14*u,0,PI*2);c.fill();
  clouds(c,W,H,H*.05,hz*.7,R,'#141e36','#7a8ab8',u,5);
  // the city far below: a scatter of warm windows in a blue haze, the canals catching the moon
  c.fillStyle=vg(c,0,hz,0,hz+H*.12,[[0,'#1a2440'],[1,'#0c1226']]);c.fillRect(0,hz,W,H*.14);
  for(i=0;i<180;i++){var x=R()*W,y=hz+R()*H*.1;c.fillStyle=R()<.2?'rgba(255,210,140,.85)':'rgba(255,190,120,.35)';c.fillRect(x,y,(R()<.1?1.6:.9)*u,.9*u)}
  for(i=0;i<3;i++){var cy=hz+H*(.03+i*.03);c.strokeStyle='rgba(170,190,240,.25)';c.lineWidth=u;c.beginPath();c.moveTo(0,cy+R()*4*u);c.bezierCurveTo(W*.3,cy-6*u,W*.6,cy+8*u,W,cy+R()*4*u);c.stroke()}
  // the bell tower rising on the left
  var bx=W*(port?.18:.2),bw=40*u,bt=H*.12;c.fillStyle='#141624';c.fillRect(bx-bw/2,bt,bw,H);poly(c,[bx-bw*.65,bt,bx+bw*.65,bt,bx,bt-H*.12]);c.fill();
  c.fillStyle='#2a2a3a';c.fillRect(bx-bw*.32,bt+H*.04,bw*.64,H*.06);c.fillStyle='#0a0a12';c.beginPath();c.moveTo(bx-bw*.25,bt+H*.1);c.lineTo(bx-bw*.25,bt+H*.06);c.quadraticCurveTo(bx,bt+H*.035,bx+bw*.25,bt+H*.06);c.lineTo(bx+bw*.25,bt+H*.1);c.fill();
  c.fillStyle='#8a7040';c.beginPath();c.arc(bx,bt+H*.085,bw*.14,PI,0);c.fill();c.strokeStyle=rgba('#9ab0e0',.35);c.lineWidth=1.2*u;c.beginPath();c.moveTo(bx+bw/2,bt);c.lineTo(bx+bw/2,H);c.stroke();
  // ranks of steep slate roofs, near ones big, with chimneys and dormers
  for(var L=0;L<4;L++){var f=L/3,base=hz+H*(.08+f*f*.32),sz=(.6+f*1.3)*u,col=mixc('#262a40','#0a0c16',f*.6),ridge=mixc('#5a6a9a','#2a3048',f*.5);
    var x=-40*u+R()*30*u;while(x<W+40*u){var rw=(60+R()*70)*sz,pk=(30+R()*30)*sz;
      c.fillStyle=col;poly(c,[x,base,x+rw*.5,base-pk,x+rw,base,x+rw,H,x,H]);c.fill();
      for(var s=1;s<6;s++){var yy=base-pk+pk*s/6;c.strokeStyle=rgba('#000008',.35);c.lineWidth=.8*sz;c.beginPath();c.moveTo(x+rw*.5-rw*.5*s/6,yy);c.lineTo(x+rw*.5+rw*.5*s/6,yy);c.stroke()}
      c.strokeStyle=ridge;c.lineWidth=1.4*sz;c.beginPath();c.moveTo(x,base);c.lineTo(x+rw*.5,base-pk);c.lineTo(x+rw,base);c.stroke();
      // snow along the ridges
      c.fillStyle=rgba('#dce6ff',.6);poly(c,[x+rw*.5,base-pk-1.5*sz,x+rw*.5+rw*.18,base-pk+pk*.36,x+rw*.5+rw*.16,base-pk+pk*.4,x+rw*.5,base-pk+1.5*sz]);c.fill();
      if(R()<.6){var chx=x+rw*(.2+R()*.6),chh=(16+R()*16)*sz;c.fillStyle=mixc('#3a2a2a','#0a0a12',f*.5);c.fillRect(chx,base-pk*.6-chh,8*sz,chh+pk*.3);c.fillStyle=rgba('#dce6ff',.5);c.fillRect(chx-1*sz,base-pk*.6-chh,10*sz,2*sz);if(R()<.5)data.smoke.push([chx+4*sz,base-pk*.6-chh,sz])}
      if(L>=1&&R()<.4){var dx=x+rw*(.3+R()*.3),dy=base-pk*.35;c.fillStyle=mixc('#1a1c2a','#05060c',f*.4);poly(c,[dx,dy,dx+12*sz,dy-10*sz,dx+24*sz,dy,dx+24*sz,dy+10*sz,dx,dy+10*sz]);c.fill();
        var lit=R()<.5;c.fillStyle=lit?'#ffcf80':'#10121c';c.fillRect(dx+7*sz,dy+1*sz,10*sz,8*sz);if(lit)data.lamps.push([dx+12*sz,dy+5*sz,sz])}
      x+=rw*(.82+R()*.2)}}
  // the lead walkway we stand on, a rail, a hooded watch lamp on a post
  var ry=H*(port?.82:.8);c.fillStyle=vg(c,0,ry,0,H,[[0,'#2a2e40'],[1,'#0c0e16']]);c.fillRect(0,ry,W,H-ry);
  for(i=0;i<9;i++){var gx=W*(i/8);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.2*u;c.beginPath();c.moveTo(W*.5+(gx-W*.5)*.4,ry);c.lineTo(gx,H);c.stroke()}
  c.strokeStyle='#1a1c26';c.lineWidth=3*u;c.beginPath();c.moveTo(0,ry-H*.05);c.lineTo(W,ry-H*.05);c.stroke();for(i=0;i<12;i++){var px=i*W/11;c.lineWidth=2*u;c.beginPath();c.moveTo(px,ry-H*.05);c.lineTo(px,ry);c.stroke()}
  c.fillStyle=rgba('#dce6ff',.55);c.fillRect(0,ry-H*.05-1.5*u,W,1.5*u);
  var lx=W*(port?.82:.86);c.fillStyle='#1a1c26';c.fillRect(lx-2*u,ry-H*.2,4*u,H*.2);c.fillStyle='#2a2a34';poly(c,[lx-9*u,ry-H*.2,lx+9*u,ry-H*.2,lx+6*u,ry-H*.2-14*u,lx-6*u,ry-H*.2-14*u]);c.fill();
  c.fillStyle='#ffd890';c.fillRect(lx-5*u,ry-H*.2-11*u,10*u,9*u);data.watch=[lx,ry-H*.2-7*u];c.save();c.globalCompositeOperation='lighter';glow(c,lx,ry-H*.2-7*u,90*u,'#ffc870',.4);c.restore();
  return data}
function karoofDyn(g,W,H,t,o,d){if(!d||!d.watch)return;var u=min(W,H)/400;g.save();
  d.smoke.forEach(function(s,i){for(var k=0;k<4;k++){var q=((t*.08+k*.25+i*.21)%1);g.fillStyle='rgba(170,180,210,'+.14*(1-q)+')';g.beginPath();g.arc(s[0]+q*24*s[2],s[1]-q*46*s[2],(3+q*11)*s[2],0,PI*2);g.fill()}});
  g.globalCompositeOperation='lighter';d.stars.forEach(function(s,i){if(i%9)return;var b=max(0,sin(t*1.3+s[2]));if(b>.6){g.fillStyle='rgba(240,244,255,'+(b-.6)*2+')';g.fillRect(s[0]-u,s[1],2*u,.6*u);g.fillRect(s[0],s[1]-u,.6*u,2*u)}});
  var k=.85+.15*sin(t*3.1)*sin(t*1.1);glow(g,d.watch[0],d.watch[1],60*u,'#ffc870',.22*k);d.lamps.forEach(function(l,i){glow(g,l[0],l[1],18*l[2],'#ffcf80',.3*(.8+.2*sin(t*2+i)))});g.restore()}
BG.karoof={st:karoofSt,dyn:karoofDyn};

/* ---------- KGWOOD: the Greywood in snow, a charcoal-burners' hut and a camp fire between bare trees ---------- */
function kgwoodSt(c,W,H,R,dpr){
  var port=H>W,u=min(W,H)/400,hz=H*(port?.52:.55),S=max(W,H),data={fire:null,snow:[]};
  c.fillStyle='#0a0e16';c.fillRect(0,0,W,H);
  sky(c,W,H,hz+2,R,'#0e1424','#2a3450','#6a6a80',u);clouds(c,W,H,H*.04,hz*.7,R,'#2a3048','#8a90a8',u,8);
  // the ground under snow
  c.fillStyle=vg(c,0,hz,0,H,[[0,'#9aa4b8'],[.4,'#c8d0dc'],[1,'#8a92a6']]);c.fillRect(0,hz,W,H-hz);
  for(var i=0;i<60;i++){var x=R()*W,y=lerp(hz+H*.02,H,R());c.fillStyle=rgba('#ffffff',.25+R()*.2);c.beginPath();c.ellipse(x,y,(10+R()*40)*u,(2+R()*4)*u,0,0,PI*2);c.fill()}
  // ranks of bare grey trees and dark pines, far to near
  for(var L=0;L<5;L++){var f=L/4,col=mixc('#5a6274','#14161e',f*.9),yb=hz+H*.05*f*f*(port?1.8:1.4),hb=H*(.18+f*.55);
    var x=-30*u+R()*30*u;while(x<W+30*u){var h=hb*(.55+R()*.6);
      if(R()<.45)pine(c,x,yb+R()*H*.01,h,h*(.36+R()*.1),mixc(col,'#1a2a24',.25),R,rgba('#e8eef8',.35-f*.15));
      else deadTree(c,R,x,yb+R()*H*.01,h,max(2,(3+f*8)*u),col,u);
      x+=(26+R()*40)*u*(.6+f)}
    c.fillStyle=rgba('#c8d0e0',.16-.025*L);c.fillRect(0,yb-hb*.4,W,hb*.4)}
  // the charcoal-burners' hut on the right: turf roof heavy with snow, a dark doorway, a mark cut in the lintel
  var hx0=W*(port?.56:.62),hy=hz+H*(port?.17:.15),hw=W*(port?.36:.26),hh=H*.16;
  c.fillStyle='#3a2c24';c.fillRect(hx0,hy-hh,hw,hh);for(var r=0;r<6;r++){c.fillStyle=r%2?'#2e221a':'#42322a';c.fillRect(hx0,hy-hh+r*hh/6,hw,hh/6-1*u)}
  c.fillStyle='#e8eef6';poly(c,[hx0-hw*.08,hy-hh,hx0+hw*.5,hy-hh-H*.1,hx0+hw*1.08,hy-hh,hx0+hw*1.08,hy-hh+6*u,hx0-hw*.08,hy-hh+6*u]);c.fill();
  c.fillStyle=rgba('#8a96b0',.5);poly(c,[hx0+hw*.5,hy-hh-H*.1,hx0+hw*1.08,hy-hh,hx0+hw*1.08,hy-hh+6*u,hx0+hw*.5,hy-hh-H*.1+6*u]);c.fill();
  var dx=hx0+hw*.36,dw=hw*.22;c.fillStyle='#08060a';c.fillRect(dx,hy-hh*.78,dw,hh*.78);c.fillStyle='#5a4434';c.fillRect(dx-3*u,hy-hh*.82,dw+6*u,4*u);
  c.strokeStyle='rgba(20,12,8,.9)';c.lineWidth=1.2*u;var mxl=dx+dw/2,myl=hy-hh*.8;c.beginPath();c.moveTo(mxl-4*u,myl-.5*u);c.lineTo(mxl-3*u,myl+2*u);c.lineTo(mxl+3*u,myl+2*u);c.lineTo(mxl+4*u,myl-.5*u);c.moveTo(mxl-5*u,myl-.5*u);c.lineTo(mxl+5*u,myl-.5*u);c.stroke();
  // the burners' mound beside it, smoking under its snow cap
  var mdx=hx0-hw*.32,mdy=hy;c.fillStyle='#2a221e';c.beginPath();c.ellipse(mdx,mdy,hw*.28,H*.07,0,PI,0);c.fill();c.fillStyle='#d8e0ec';c.beginPath();c.ellipse(mdx,mdy-H*.055,hw*.18,H*.022,0,PI,0);c.fill();data.mound=[mdx,mdy-H*.07,u];
  // the camp: a ring of stones, a fire, a log to sit on, a pack
  var cx=W*(port?.34:.38),cy=H*(port?.8:.78);c.fillStyle=rgba('#3a3028',.5);c.beginPath();c.ellipse(cx,cy+6*u,60*u,16*u,0,0,PI*2);c.fill();
  for(i=0;i<9;i++){var a=i/9*PI*2;c.fillStyle='#5a5a64';c.beginPath();c.ellipse(cx+cos(a)*30*u,cy+sin(a)*9*u,6*u,4*u,0,0,PI*2);c.fill();c.fillStyle=rgba('#ffffff',.5);c.beginPath();c.ellipse(cx+cos(a)*30*u,cy+sin(a)*9*u-2*u,4*u,1.5*u,0,0,PI*2);c.fill()}
  c.strokeStyle='#3a2414';c.lineWidth=5*u;c.beginPath();c.moveTo(cx-18*u,cy+3*u);c.lineTo(cx+14*u,cy-5*u);c.moveTo(cx+18*u,cy+3*u);c.lineTo(cx-14*u,cy-5*u);c.stroke();
  data.fire=[cx,cy-8*u,u];c.save();c.globalCompositeOperation='lighter';glow(c,cx,cy-8*u,150*u,'#ff8a30',.45);c.restore();
  c.fillStyle='#4a3020';c.save();c.translate(cx-70*u,cy+22*u);c.rotate(-.08);c.fillRect(-40*u,-8*u,80*u,16*u);c.fillStyle=rgba('#ffffff',.6);c.fillRect(-40*u,-8*u,80*u,4*u);c.restore();
  c.fillStyle='#5a4a2a';c.fillRect(cx+48*u,cy+6*u,22*u,18*u);c.fillStyle='#3a2a1a';c.fillRect(cx+48*u,cy+6*u,22*u,5*u);
  // footprints across the snow toward the hut
  for(i=0;i<9;i++){var t2=i/9,fx=lerp(cx+60*u,dx+dw/2,t2),fy=lerp(cy+4*u,hy,t2)+(i%2?3:-3)*u;c.fillStyle=rgba('#5a6478',.45);c.beginPath();c.ellipse(fx,fy,3.5*u*(1-t2*.5),1.6*u*(1-t2*.5),.3,0,PI*2);c.fill()}
  for(i=0;i<70;i++)data.snow.push([R()*W,R()*H,.5+R()*1.2,R()*6]);
  c.fillStyle=vg(c,0,0,0,H,[[0,'rgba(6,8,14,.25)'],[.5,'rgba(6,8,14,0)'],[1,'rgba(6,8,14,.35)']]);c.fillRect(0,0,W,H);
  return data}
function kgwoodDyn(g,W,H,t,o,d){if(!d||!d.fire)return;var u=d.fire[2];g.save();
  var m=d.mound;for(var k=0;k<5;k++){var q=((t*.06+k*.2)%1);g.fillStyle='rgba(120,120,130,'+.22*(1-q)+')';g.beginPath();g.arc(m[0]+sin(q*4+k)*10*u+q*20*u,m[1]-q*90*u,(5+q*18)*u,0,PI*2);g.fill()}
  g.globalCompositeOperation='lighter';var f=d.fire,fl=.8+.2*sin(t*8)*sin(t*2.3);glow(g,f[0],f[1],90*u,'#ff8a30',.35*fl);
  for(k=0;k<6;k++){var h=(10+6*sin(t*9+k))*u;g.fillStyle=k%2?'rgba(255,200,80,.8)':'rgba(255,120,40,.7)';g.beginPath();g.ellipse(f[0]+(k-2.5)*4*u,f[1]-h*.4,3*u,h*.6,0,0,PI*2);g.fill()}
  g.globalCompositeOperation='source-over';g.fillStyle='rgba(240,244,255,.8)';d.snow.forEach(function(s){var y=(s[1]+t*20*s[2])%H,x=s[0]+sin(t*.8+s[3])*10*u;g.fillRect(x,y,1.6*u*s[2],1.6*u*s[2])});g.restore()}
BG.kgwood={st:kgwoodSt,dyn:kgwoodDyn};

A.artHQ={list:['hub','room','sewer','office','docks','wall','seam','market','hall','archive','clinic','city','pit','mine','swamp','basin','forest','court','arena','rooftop','void','kaclass','kayard','kagate','kbculvert','kaboard','kapens','kbproving','kacellar','kbunder','kbstair','title','rift','tower','ironship','calder','ironrow','weighhouse','scaletower','shaft','deep','siegewall','hollow','epilogue','blackship','hush','unlitcamp','floodcamp','pressout','karef','kaforge','kadorm','karoof','kgwood']};
})();
