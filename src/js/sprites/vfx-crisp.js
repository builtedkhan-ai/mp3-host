/* Crisp effects: sword smears, cut lines, hit sparks, glints, shock rings and lightning, drawn as clean vector
   shapes at the screen's own resolution (no blown-up bitmaps, no blur). New art for Measured, drawn in code.
   Look rules taken from action-game VFX: a slash is a crescent "flag" (widest near the head, thin tail), with a
   hard bright cutting edge, a strong mid colour and a deep rim for contrast; the hit is one sharp frame (a cut line
   and a spike star), then it breaks into thin streaks instead of fading as a blur.
   ASC.crisp.smear/wave/... draw now on a 2D context. ASC.crisp.add(kind,x,y,o) queues a short effect in the
   battle (drawn by the engine's fx loop through ASC.crisp.draw). */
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
/* thickness along a slash, u=0 tail .. 1 head: thin tail, widest near the head, then a sharp rounded point */
function wSlash(u){var w=Math.pow(u,1.15);if(u>.8){var k=(u-.8)/.2;w*=Math.sqrt(Math.max(0,1-k*k))*.85+.15*(1-k)}return w}
function wWave(u){return Math.pow(Math.sin(Math.PI*u),.85)}
/* fill the band between radius R (outer, the cutting edge) and R - th*w(u)*k */
function band(g,cx,cy,R,aT,aH,th,k,sy,wf,out,n){var sp=aH-aT,i,u,an,r;g.beginPath();
  for(i=0;i<=n;i++){u=i/n;an=aT+sp*u;r=R+out;g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}
  for(i=n;i>=0;i--){u=i/n;an=aT+sp*u;r=R-th*wf(u)*k;g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}
  g.closePath();g.fill()}
/* A sword smear. aT = tail angle, aH = head angle (the blade is at the head). th = thickness, al = alpha,
   sy = vertical squash (ground perspective), d = 0..1 how far it has broken up (thins to the edge, leaves streaks). */
function smear(g,cx,cy,R,aT,aH,th,al,sy,P,d,o){if(al<=.01||Math.abs(aH-aT)<.03||th<.5)return;P=pal(P);d=d||0;o=o||{};sy=sy||1;
  var wf=o.sym?wWave:wSlash,n=o.n||30,tk=th*(1-.65*d);
  g.save();
  // cel-style layers: deep rim, solid body and mid drawn normally so the colour stays strong on any floor,
  // then the hot core added on top so it glows
  g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,.55*al*(1-d));g.fillStyle=P.rim;band(g,cx,cy,R,aT,aH,tk*1.14,1,sy,wf,1.6,n);
  g.globalAlpha=Math.min(1,.92*al*(1-.4*d));g.fillStyle=P.body;band(g,cx,cy,R,aT,aH,tk,1,sy,wf,0,n);
  g.globalAlpha=Math.min(1,.95*al);g.fillStyle=P.mid;band(g,cx,cy,R,aT,aH,tk,.5,sy,wf,0,n);
  g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,.9*al);g.fillStyle=P.hot;band(g,cx,cy,R,aT,aH,tk,.17,sy,wf,0,n);
  g.globalCompositeOperation='source-over';
  // the cutting edge: a hard white line along the outer arc, from a little after the tail to the head
  var sp=aH-aT,i,u,an,r,rr=seeded(o.seed||7);
  g.strokeStyle=P.edge;g.lineCap='round';g.lineWidth=o.edge||1.6;g.globalAlpha=Math.min(1,al);g.beginPath();
  for(i=6;i<=n;i++){u=i/n;an=aT+sp*u;g.lineTo(cx+Math.cos(an)*R,cy+Math.sin(an)*R*sy)}g.stroke();
  // speed streaks inside the body; they outlive the body so the smear breaks into lines instead of blurring
  var ns=o.streaks==null?4:o.streaks;g.lineWidth=1;
  for(var s=0;s<ns;s++){var kk=.18+.7*(s+rr()*.5)/ns,u0=.08+rr()*.35+d*.35,u1=Math.min(.97,u0+.3+rr()*.4);if(u1<=u0)continue;
    g.globalAlpha=Math.min(1,al*(.55+.45*d)*(1-kk*.4));g.strokeStyle=s%2?P.hot:P.mid;g.beginPath();
    for(i=0;i<=12;i++){u=u0+(u1-u0)*i/12;an=aT+sp*u;r=R-th*wf(u)*kk*(1+.2*d);g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}g.stroke()}
  // a hot glint riding the head of the blade
  if(o.glint!==false&&d<.5){an=aH;var hx=cx+Math.cos(an)*(R-th*.15),hy=cy+Math.sin(an)*(R-th*.15)*sy;g.globalCompositeOperation='lighter';glint(g,hx,hy,th*1.05,an+Math.PI/2,al*(1-2*d),P)}
  g.restore()}
/* 4-point star glint: long thin cross with a bright pin */
function glint(g,x,y,s,rot,al,P){if(al<=.01||s<1)return;P=pal(P);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(rot||0);
  var L=s,Sv=s*.42,w=Math.max(.9,s*.07);
  g.globalAlpha=Math.min(1,al*.7);g.fillStyle=P.mid;g.beginPath();g.moveTo(-L*1.1,0);g.lineTo(0,-w*2.2);g.lineTo(L*1.1,0);g.lineTo(0,w*2.2);g.closePath();g.fill();
  g.beginPath();g.moveTo(0,-Sv*1.1);g.lineTo(w*2,0);g.lineTo(0,Sv*1.1);g.lineTo(-w*2,0);g.closePath();g.fill();
  g.globalAlpha=Math.min(1,al);g.fillStyle=P.edge;g.beginPath();g.moveTo(-L,0);g.lineTo(0,-w);g.lineTo(L,0);g.lineTo(0,w);g.closePath();g.fill();
  g.beginPath();g.moveTo(0,-Sv);g.lineTo(w,0);g.lineTo(0,Sv);g.lineTo(-w,0);g.closePath();g.fill();
  g.beginPath();g.arc(0,0,w*1.6,0,TAU);g.fill();g.restore()}
/* a burst of needle spikes (an impact star) */
function spikes(g,x,y,r0,r1,n,rot,w,al,P,seed,sy){if(al<=.01||r1<=r0)return;P=pal(P);var rr=seeded(seed||3);sy=sy||1;g.save();g.globalCompositeOperation='lighter';
  for(var pass=0;pass<2;pass++){g.fillStyle=pass?P.edge:P.mid;g.globalAlpha=Math.min(1,al*(pass?1:.8));var ww=pass?w*.3:w;
    var r2=seeded(seed||3);for(var i=0;i<n;i++){var a=rot+i/n*TAU+(r2()-.5)*.5,l=r0+(r1-r0)*(.45+.55*r2()),b=r0*.6,c=Math.cos(a),s=Math.sin(a),nx=-s,ny=c;
      g.beginPath();g.moveTo(x+c*b+nx*ww,y+(s*b+ny*ww)*sy);g.lineTo(x+c*l,y+s*l*sy);g.lineTo(x+c*b-nx*ww,y+(s*b-ny*ww)*sy);g.closePath();g.fill()}}
  g.restore();void rr}
/* a straight cut across a target: a lens-shaped line, white core, coloured edge */
function cut(g,x,y,len,ang,w,al,P){if(al<=.01||len<2)return;P=pal(P);g.save();g.translate(x,y);g.rotate(ang);g.globalCompositeOperation='lighter';
  var h=len/2;var lens=function(ww){g.beginPath();g.moveTo(-h,0);g.quadraticCurveTo(0,-ww*2,h,0);g.quadraticCurveTo(0,ww*2,-h,0);g.closePath();g.fill()};
  g.globalAlpha=Math.min(1,.75*al);g.fillStyle=P.body;lens(w*1.6);g.globalAlpha=Math.min(1,al);g.fillStyle=P.hot;lens(w*.8);g.fillStyle=P.edge;lens(w*.35);g.restore()}
/* crisp ring (ground shockwave when sy<1), with radial ticks */
function shock(g,x,y,r,w,al,P,sy,ticks,rot){if(al<=.01||r<1)return;P=pal(P);sy=sy||1;g.save();g.globalCompositeOperation='lighter';
  g.lineWidth=w;g.strokeStyle=P.body;g.globalAlpha=Math.min(1,.7*al);g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke();
  g.lineWidth=Math.max(1,w*.35);g.strokeStyle=P.hot;g.globalAlpha=Math.min(1,al);g.beginPath();g.ellipse(x,y,r+w*.3,(r+w*.3)*sy,0,0,TAU);g.stroke();
  if(ticks){g.lineWidth=1.2;g.strokeStyle=P.edge;g.beginPath();for(var i=0;i<ticks;i++){var a=(rot||0)+i/ticks*TAU,c=Math.cos(a),s=Math.sin(a);g.moveTo(x+c*(r+w),y+s*(r+w)*sy);g.lineTo(x+c*(r+w+r*.22),y+s*(r+w+r*.22)*sy)}g.stroke()}
  g.restore()}
/* jagged lightning, three passes (wide colour, mid, white core) */
function bolt(g,x0,y0,x1,y1,al,P,w,seed,amp){if(al<=.01)return;P=pal(P);w=w||2;var rr=seeded(seed||Math.random()*1e9),dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,n=Math.max(3,Math.round(L/14)),pts=[];amp=amp==null?Math.min(16,L*.12):amp;
  for(var i=0;i<=n;i++){var f=i/n,o=(i&&i<n)?(rr()*2-1)*amp:0;pts.push([x0+dx*f+nx*o,y0+dy*f+ny*o])}
  g.save();g.globalCompositeOperation='lighter';g.lineJoin='miter';g.lineCap='round';
  var pass=[[w*2.6,P.body,.45],[w*1.2,P.mid,.85],[Math.max(.8,w*.45),P.edge,1]];
  for(var p=0;p<3;p++){g.lineWidth=pass[p][0];g.strokeStyle=pass[p][1];g.globalAlpha=Math.min(1,al*pass[p][2]);g.beginPath();for(i=0;i<pts.length;i++)i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]);g.stroke()}
  g.restore();return pts}
/* jagged ground cracks from a point (seeded so they stay put while fading) */
function cracks(g,x,y,R,n,al,P,sy,seed,grow){if(al<=.01)return;P=pal(P);var rr=seeded(seed||11);sy=sy||.45;g.save();g.globalCompositeOperation='lighter';g.lineJoin='miter';
  var lines=[];for(var i=0;i<n;i++){var a=i/n*TAU+(rr()-.5)*.6,r=0,pts=[[x,y]],L=R*(.55+.45*rr())*(grow==null?1:grow);while(r<L){r+=8+rr()*14;var aa=a+(rr()-.5)*.5;pts.push([x+Math.cos(aa)*r,y+Math.sin(aa)*r*sy])}lines.push(pts)}
  var pass=[[3.2,P.body,.55],[1.3,P.hot,1]];for(var p=0;p<2;p++){g.lineWidth=pass[p][0];g.strokeStyle=pass[p][1];g.globalAlpha=Math.min(1,al*pass[p][2]);g.beginPath();
    for(i=0;i<lines.length;i++){var q=lines[i];g.moveTo(q[0][0],q[0][1]);for(var j=1;j<q.length;j++)g.lineTo(q[j][0],q[j][1])}g.stroke()}
  g.restore()}
/* a lunge streak from (x0,y0) to (x1,y1): thin tail, wide head, white core, side speed lines */
function streak(g,x0,y0,x1,y1,w,al,P,seed){if(al<=.01)return;P=pal(P);var dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);if(L<4)return;var c=dx/L,s=dy/L,nx=-s,ny=c,rr=seeded(seed||5);
  g.save();g.globalCompositeOperation='lighter';
  var shape=function(ww){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+dx*.75+nx*ww,y0+dy*.75+ny*ww,x1,y1);g.quadraticCurveTo(x0+dx*.75-nx*ww,y0+dy*.75-ny*ww,x0,y0);g.closePath();g.fill()};
  g.globalAlpha=Math.min(1,.7*al);g.fillStyle=P.body;shape(w);g.globalAlpha=Math.min(1,al);g.fillStyle=P.mid;shape(w*.55);g.fillStyle=P.edge;shape(w*.2);
  g.lineWidth=1.1;for(var i=0;i<5;i++){var off=(rr()*2-1)*w*1.6,f0=.1+rr()*.4,f1=f0+.3+rr()*.3;g.strokeStyle=i%2?P.hot:P.mid;g.globalAlpha=Math.min(1,al*.85);g.beginPath();g.moveTo(x0+dx*f0+nx*off,y0+dy*f0+ny*off);g.lineTo(x0+dx*Math.min(1,f1)+nx*off,y0+dy*Math.min(1,f1)+ny*off);g.stroke()}
  g.restore()}
/* a comet tail along points (oldest first): thin at the end, wide at the head, layered colour, white core */
function tail(g,pts,w,al,P){if(al<=.01||!pts||pts.length<3)return;P=pal(P);var n=pts.length,L=[],R=[],i;
  for(i=0;i<n;i++){var a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,q=i/(n-1),ww=w*Math.pow(q,.8);L.push([pts[i].x-dy/l*ww,pts[i].y+dx/l*ww]);R.push([pts[i].x+dy/l*ww,pts[i].y-dx/l*ww])}
  var fill=function(k){g.beginPath();var hx=pts[n-1].x,hy=pts[n-1].y;for(i=0;i<n;i++){var x=pts[i].x+(L[i][0]-pts[i].x)*k,y=pts[i].y+(L[i][1]-pts[i].y)*k;i?g.lineTo(x,y):g.moveTo(x,y)}g.arc(hx,hy,w*k,Math.atan2(L[n-1][1]-hy,L[n-1][0]-hx),Math.atan2(R[n-1][1]-hy,R[n-1][0]-hx),true);for(i=n-1;i>=0;i--)g.lineTo(pts[i].x+(R[i][0]-pts[i].x)*k,pts[i].y+(R[i][1]-pts[i].y)*k);g.closePath();g.fill()};
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,.5*al);g.fillStyle=P.rim;fill(1.15);g.globalAlpha=Math.min(1,.9*al);g.fillStyle=P.body;fill(1);g.fillStyle=P.mid;fill(.62);
  g.globalCompositeOperation='lighter';g.fillStyle=P.hot;g.globalAlpha=Math.min(1,al);fill(.3);g.restore()}
/* ---- queued battle effects (drawn by the engine fx loop) ---- */
var eo=function(x){return 1-Math.pow(1-x,3)};
var K={
  /* sword hit: cut line through the target along the swing, spike star, glint; o.rot = cut angle, o.big */
  hit:function(g,f,q){var k=f.big?1.35:1,P=f.p||'blue',grow=eo(Math.min(1,q/.3)),fade=q<.35?1:1-(q-.35)/.65;
    cut(g,f.x,f.y,(70+40*grow)*k,f.rot,(3.2*(1-q*.7))*k,fade,P);
    if(q<.55)spikes(g,f.x,f.y,6*k,(16+30*eo(q/.55))*k,f.n||7,f.rot+.3,2.6*k*(1-q),1-q/.55,P,f.seed);
    if(q<.4)glint(g,f.x,f.y,(26+16*k)*(1-q*.8),f.rot+Math.PI/2,1-q/.4,P);
    if(q<.6)shock(g,f.x,f.y,(8+34*eo(q/.6))*k,2.2*(1-q),.8*(1-q/.6),P,.75)},
  /* small spark for bolts and chains */
  spark:function(g,f,q){var k=f.s||1,P=f.p||'blue';spikes(g,f.x,f.y,3*k,(8+16*eo(q))*k,f.n||6,f.rot||0,1.8*k*(1-q),1-q,P,f.seed);if(q<.5)glint(g,f.x,f.y,16*k*(1-q),f.rot||0,1-q*2,P)},
  /* sword finisher burst on the ground: two crisp rings, ticks, cracks that glow then cool */
  nova:function(g,f,q){var P=f.p||'blue',R=f.r||150,e=eo(q),sy=.55;
    cracks(g,f.x,f.y+6,R*.9,9,(q<.15?q/.15:1)*(1-q),P,.42,f.seed,Math.min(1,q*4));
    shock(g,f.x,f.y,R*.25+R*.85*e,7*(1-q)+1,(1-q)*1,P,sy,q<.5?24:0,f.seed);
    if(q>.08){var q2=(q-.08)/.92;shock(g,f.x,f.y,R*.15+R*.55*eo(q2),4*(1-q2)+1,(1-q2)*.8,P,sy,0)}
    if(q<.3)spikes(g,f.x,f.y-24,16,40+40*eo(q/.3),10,f.seed||0,3.5*(1-q/.3),1-q/.3,P,f.seed,.8)},
  /* comet crash: same kit in gold, plus spikes thrown upward */
  boom:function(g,f,q){var P=f.p||'gold',R=f.r||170,e=eo(q);
    cracks(g,f.x,f.y+6,R,11,(q<.12?q/.12:1)*(1-q*q),P,.42,f.seed,Math.min(1,q*5));
    shock(g,f.x,f.y,R*.2+R*.9*e,9*(1-q)+1,1-q,P,.5,q<.45?28:0,f.seed);
    if(q<.35){spikes(g,f.x,f.y-30,24,110+70*eo(q/.35),14,-Math.PI/2,5*(1-q/.35),1-q/.35,P,f.seed,1);glint(g,f.x,f.y-24,90*(1-q/.35),0,1-q/.35,P)}}
};
function draw(g,f){var d=K[f.c];if(!d)return;var q=1-Math.max(0,f.l)/f.m;if(q<0||q>1)return;try{d(g,f,q)}catch(e){}}
function add(kind,x,y,o){var B=A.eng&&A.eng.B;if(!B||!B.fx||B.fx.length>=320)return null;var f={k:'cr',c:kind,x:x,y:y,l:0,m:.3,seed:(Math.random()*1e9)|0};for(var k in o)f[k]=o[k];f.l=f.m;B.fx.push(f);return f}
A.crisp={PAL:PAL,smear:smear,glint:glint,spikes:spikes,cut:cut,shock:shock,bolt:bolt,cracks:cracks,streak:streak,tail:tail,draw:draw,add:add,K:K,rgba:rgba};
})();
