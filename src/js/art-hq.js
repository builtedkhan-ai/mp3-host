/* High-quality redraws of the most-seen story backdrops (Z, Dec 21 2026: "make them yourself but make it high quality",
   "use the remaining credits and make them higher quality"). Each scene is built in true one-point perspective from many
   layers: sky, far silhouettes, facades with windows, roofs and chimneys, a cobbled or planked floor, lamps, and wet
   reflections, all lit by the scene's own light sources. sprites/backdrops.js then adds bloom, grade, haze and moving air.
   Replaces BG.<name> from js/art/* for the scenes listed at the bottom. */
(function(){
var A=window.ASC,_=A&&A.art&&A.art._;if(!_)return;var BG=_.BG;
var sin=Math.sin,cos=Math.cos,PI=Math.PI,min=Math.min,max=Math.max,abs=Math.abs,floor=Math.floor;
function lerp(a,b,t){return a+(b-a)*t}
function hx(c){if(c.charAt(0)==='r')return c.replace(/[^0-9,]/g,'').split(',').slice(0,3).map(Number);c=c.replace('#','');return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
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
function hubDyn(g,W,H,t,opt,d){if(!d||!d.lamps)return;g.save();g.globalCompositeOperation='lighter';
  d.lamps.forEach(function(l,i){var f=.75+.25*sin(t*7+i*3)*sin(t*2.3+i);glow(g,l[0],l[1],34*l[2]*f+10*l[2],'#ffcf80',.22*f)});
  d.wins.forEach(function(w,i){if(i%5)return;var f=.5+.5*sin(t*1.3+i*1.7);glow(g,w[0],w[1],abs(w[2])*1.6+3,'#ffb050',.08*f)});
  g.restore();
  if(d.smoke)d.smoke.forEach(function(s,i){for(var k=0;k<4;k++){var p=((t*.12+k*.25+i*.13)%1),x=s[0]+sin(t*.5+k+i)*8*s[2]+p*20*s[2],y=s[1]-p*70*s[2];
    g.fillStyle='rgba(60,40,60,'+.16*(1-p)+')';g.beginPath();g.arc(x,y,(6+p*14)*s[2],0,PI*2);g.fill()}})}
BG.hub={st:hubSt,dyn:hubDyn};
A.artHQ={list:['hub']};
})();
