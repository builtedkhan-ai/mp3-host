/* ================= Battle floors and props: downloaded art only =================
   Every fight's floor is a free photo texture (ASC.floorLib, made by tools/battle-art/build_floors.py) and every prop
   standing in it is a pre-rendered sprite cut from free packs (ASC.propLib, tools/battle-art/build_props.py; the
   decor type -> sprite list is tools/battle-art/props.py). These replace the drawn ground and decor (art.ground,
   art.decor) and the Part Two / academy arena paintings that wrapped them. Lights: each lit sprite carries its own
   light point, fed to the light pass below in place of the old lamp/torch and p2Lit lights. */
(function(){
  const PL=window.ASC&&ASC.propLib,FLB=window.ASC&&ASC.floorLib,A=window.ASC&&ASC.art;if(!PL||!FLB||!A)return;
  const AT=new Image();AT.decoding='async';AT.src=PL.at;
  const FI={},TILEU=120;// battle units covered by one floor texture
  const floorImg=a=>{const k=FLB[a]?a:'city';if(!FI[k]){const im=new Image();im.decoding='async';im.src=FLB[k];FI[k]=im}return FI[k]};
  const PAT=new WeakMap(),EDGE=96;
  A.ground=function(g,area,x0,y0,w,h){
    x0=+x0||0;y0=+y0||0;w=+w||0;h=+h||0;const im=floorImg(area);
    g.save();
    if(!im.complete||!im.naturalWidth){g.fillStyle='#16171b';g.fillRect(x0,y0,w,h)}
    else{let m=PAT.get(g);if(!m){m={};PAT.set(g,m)}let p=m[area];
      if(!p){p=g.createPattern(im,'repeat');try{p.setTransform(new DOMMatrix([TILEU/im.naturalWidth,0,0,TILEU/im.naturalHeight,0,0]))}catch(e){}m[area]=p}
      g.fillStyle=p;g.fillRect(x0,y0,w,h)}
    // the arena's edge falls into shade, so its bounds read without a drawn wall
    const sh=(ax,ay,bx,by,rx,ry,rw,rh)=>{const gr=g.createLinearGradient(ax,ay,bx,by);gr.addColorStop(0,'rgba(0,0,0,.62)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(rx,ry,rw,rh)};
    sh(x0,0,x0+EDGE,0,x0,y0,EDGE,h);sh(x0+w,0,x0+w-EDGE,0,x0+w-EDGE,y0,EDGE,h);sh(0,y0,0,y0+EDGE,x0,y0,w,EDGE);sh(0,y0+h,0,y0+h-EDGE,x0,y0+h-EDGE,w,EDGE);
    g.restore()};
  // one sprite per spot, picked from the type's list by the spot itself, so a prop never changes between frames
  const pick=(t,x,y)=>{const L=PL.L[t]||PL.L.rock;if(!L||!L.length)return null;const hsh=(Math.imul(Math.round(x)|0,73856093)^Math.imul(Math.round(y)|0,19349663))>>>0;return PL.S[L[hsh%L.length]]};
  A.decor=function(g,t,x,y,s){
    const sp=pick(t,+x||0,+y||0);if(!sp||!AT.complete||!AT.naturalWidth)return;
    const k=(+s||1)/PL.res;g.drawImage(AT,sp[0],sp[1],sp[2],sp[3],x-sp[4]*k,y-sp[5]*k,sp[2]*k,sp[3]*k)};
  ASC.propPick=pick;
  let SHIP=null;ASC.propShip=()=>{if(!PL.ship)return null;if(!SHIP){SHIP=new Image();SHIP.src=PL.ship.src}return SHIP.complete&&SHIP.naturalWidth?SHIP:null};
  // one named sprite (type t, choice i) at x,y; s = size, rot = turn about its base, al = alpha
  ASC.propDraw=function(g,t,i,x,y,s,rot,al){const L=PL.L[t];if(!L||!AT.complete||!AT.naturalWidth)return;const sp=PL.S[L[((i|0)%L.length+L.length)%L.length]];
    const k=(s||1)/PL.res;g.save();if(al!=null)g.globalAlpha*=al;g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(AT,sp[0],sp[1],sp[2],sp[3],-sp[4]*k,-sp[5]*k,sp[2]*k,sp[3]*k);g.restore()};
  // lights: swap the decor list for the lit sprites' own light points while the light pass runs
  lightPass=(function(o){return function(k,sx,sy){
    if(!B||!B.decor)return o(k,sx,sy);
    const keep=B.decor,L=[];
    for(const d of keep){const sp=pick(d.t,d.x,d.y),l=sp&&sp[7];if(!l)continue;const s2=d.s*l[1];L.push({t:l[2],x:d.x,y:d.y-l[0]*d.s+50*s2,s:s2})}
    B.decor=L;try{return o(k,sx,sy)}finally{B.decor=keep}}})(lightPass);
})();
