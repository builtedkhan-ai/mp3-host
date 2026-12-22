/* ================= GROWTH (private, quiet) ================= */
/* Growth / new-knack reveal, staged like a short film:
   letterbox + dark, Ren's painted portrait rises out of the dark, motes pour in from the edges,
   they ignite (flash, shockwave, lightning, slow sigil), then circle him in 3D while the title lands.
   Particle textures: Kenney Particle Pack (CC0), via ASC.fxTex. */
let GR=null,GRS=null;
const GRPAL=[['#8fe9ff','143,233,255'],['#8fe9ff','143,233,255'],['#7fd8ff','127,216,255'],['#7fd8ff','127,216,255'],['#a99bff','169,155,255'],['#a99bff','169,155,255'],['#b9a8ff','185,168,255'],['#c6b4ff','198,180,255'],['#d8c8ff','216,200,255']];
const GR_IGN=2.1,GR_RDY=3.6;
function grSprites(){if(GRS)return GRS;const mk=(sz,f)=>{const c=document.createElement('canvas');c.width=c.height=sz;f(c.getContext('2d'),sz/2);return c};
  // the glow: Kenney's soft round light (circle_05), a white core inside a tinted one (no drawn gradients)
  const glow=rgb=>{const a=ASC.fxTex&&ASC.fxTex('circle_05','rgb('+rgb+')'),b=ASC.fxTex&&ASC.fxTex('circle_05','#ffffff');if(!a||!b)return null;return mk(128,(x,r)=>{x.globalCompositeOperation='lighter';x.drawImage(a,-r*.3,-r*.3,r*2.6,r*2.6);x.globalAlpha=.9;x.drawImage(b,r*.45,r*.45,r*1.1,r*1.1)})};
  const blank=mk(4,()=>{});
  GRS={glow:{},sil:{},get(rgb){return this.glow[rgb]||(this.glow[rgb]=glow(rgb))||blank}};return GRS}
// a flat-colour copy of Ren's portrait, used as a rim light behind him
function grSil(o,col){const k=col;if(GRS.sil[k]&&GRS.sil[k].src===o.c)return GRS.sil[k].c;const c=document.createElement('canvas');c.width=o.c.width;c.height=o.c.height;const x=c.getContext('2d');x.drawImage(o.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);GRS.sil[k]={src:o.c,c};return c}
function startGrowth(tier,done){const n=[1,2,3,4,5,7,8,10,12][tier]||3,ms=[],ds=[];
  for(let i=0;i<n;i++){const a=Math.random()*6.283;ms.push({a0:a,d:.55+Math.random()*.55,sp:(Math.random()<.5?-1:1)*(2.2+Math.random()*1.6),ph:i/n*6.283,tr:[]})}
  for(let i=0;i<70;i++)ds.push({x:Math.random(),y:Math.random(),v:.02+Math.random()*.06,s:.5+Math.random()*1.6,w:Math.random()*6.283});
  GR={t:0,tier,done,ready:false,motes:ms,dust:ds,boom:0,bolts:[],bt:0};try{portImg('me')}catch(e){}
  grSprites();setMode('growth');au.music(null);au.sfx('awaken')}
function grSkip(){if(!GR)return false;if(GR.t<GR_IGN+.25){GR.t=GR_IGN+.25;return true}if(!GR.ready){GR.t=GR_RDY;GR.ready=true;return true}return false}
function updateGrowth(dt){const sl=GR.t>GR_IGN&&GR.t<GR_IGN+.35?.35:1;GR.t+=dt*sl;if(GR.t>=GR_RDY)GR.ready=true;
  if(!GR.boom&&GR.t>=GR_IGN){GR.boom=1;buzz([25,50,40]);try{au.sfx('unlock');au.sfx('lancet')}catch(e){}}
  GR.bt-=dt;if(GR.t>GR_IGN&&GR.bt<=0){GR.bt=GR.t<GR_IGN+1?.05:.35+Math.random()*.6;GR.bolts.push({life:.18+Math.random()*.12,a:(Math.random()<.5?0:3.1416)+(Math.random()-.5)*1.4,seed:Math.random()*1e4})}
  for(const b of GR.bolts)b.life-=dt;GR.bolts=GR.bolts.filter(b=>b.life>0)}
function grLines(t,mw){const out=[];let line='';for(const w of String(t).split(' ')){const tt=line?line+' '+w:w;if(g.measureText(tt).width>mw&&line){out.push(line);line=w}else line=tt}if(line)out.push(line);return out}
const grE=x=>1-Math.pow(1-clamp(x,0,1),3),grB=x=>{x=clamp(x,0,1);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function grTx(n,col,x,y,s,rot,al){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return false;g.globalAlpha=Math.min(1,al);if(rot){g.save();g.translate(x,y);g.rotate(rot);g.drawImage(t,-s/2,-s/2,s,s);g.restore()}else g.drawImage(t,x-s/2,y-s/2,s,s);g.globalAlpha=1;return true}
/* lightning: Kenney's lightning textures stretched between the two points (ASC.wfx.bolt) */
function grBolt(x1,y1,x2,y2,seed,rgb,al){try{ASC.wfx.bolt(g,x1,y1,x2,y2,'rgb('+rgb+')',al,1,seed|0)}catch(e){}}
function drawGrowth(){
  const t=GR.t,S=grSprites(),[col,rgb]=GRPAL[GR.tier]||GRPAL[0],gl=S.get(rgb),ign=t-GR_IGN,lit=ign>0;
  const land=W>H*1.1;
  // shake on ignition
  const sh=lit&&ign<.6&&!SET.shakeOff?(1-ign/.6)*10:0;g.save();if(sh)g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
  g.fillStyle='#020306';g.fillRect(-20,-20,W+40,H+40);
  // faint world behind, almost gone
  g.globalAlpha=Math.max(0,.22-t*.08);tryDraw(()=>art.bg(SC?SC.bg:'room',g,W,H,T,{}));g.globalAlpha=1;
  // Ren's place on screen
  const sz=land?Math.min(H*.98,W*.48):Math.min(W*1.0,H*.58);const bx=land?W*.26:W/2,bot=H+sz*.04;
  const push=1+.06*grE(t/4.5),rise=(1-grE((t-.3)/1.6))*sz*.06;const cy=bot-sz*.5;
  const core={x:bx+sz*.02,y:bot-sz*.2};// chest
  // god rays from above
  g.globalCompositeOperation='lighter';
  const ra=clamp((t-.4)/1.2,0,1)*(lit?1.25:.7);for(let i=0;i<5;i++){const a=-.18+i*.09+Math.sin(T*.3+i)*.03;g.save();g.translate(bx+(i-2)*sz*.12,-H*.1);g.rotate(a);g.restore();const ax=bx+(i-2)*sz*.12,ay=-H*.1;wB('pk_spotlight_5','rgb('+rgb+')',ax,ay,ax-Math.sin(a)*H*1.1,ay+Math.cos(a)*H*1.1,sz*.22,ra*(.22+.1*Math.sin(T*.8+i*2)))}
  g.globalAlpha=1;
  // halo + big turning sigil behind him
  const ha=clamp((t-.5)/1.3,0,1);g.globalAlpha=ha*.65;g.drawImage(gl,bx-sz*.65,cy-sz*.75,sz*1.3,sz*1.3);g.globalAlpha=1;
  if(lit){const sa=grE(ign/.8);grTx('magic_03',col,bx,cy-sz*.08,sz*(.55+.5*sa),T*.25,sa*.55);grTx('magic_05',col,bx,cy-sz*.08,sz*(.9+.3*sa),-T*.15,sa*.28)}
  g.globalCompositeOperation='source-over';
  // motes: positions now (orbit is 3D: back half drawn behind Ren)
  const pos=[];const oc={x:bx,y:bot-sz*.36},orR=sz*.5,orRy=sz*.1;
  for(let i=0;i<GR.motes.length;i++){const m=GR.motes[i];let x,y,dz=1;
    if(!lit){const q=clamp((t-.2)/(GR_IGN-.2),0,1),e=Math.pow(q,1.6),a=m.a0+e*m.sp,r=(1-e)*Math.max(W,H)*.75*m.d+e*6;x=core.x+Math.cos(a)*r;y=core.y+Math.sin(a)*r*.75}
    else{const s=grE(ign/.9),a=T*1.4+m.ph;dz=Math.sin(a);x=core.x*(1-s)+(oc.x+Math.cos(a)*orR)*s;y=core.y*(1-s)+(oc.y+dz*orRy-Math.sin(a*2+T)*sz*.03)*s;dz=s<1?1:dz}
    m.tr.push(x,y);if(m.tr.length>36)m.tr.splice(0,2);pos.push({m,x,y,dz,i})}
  const drawMote=(o)=>{const m=o.m,k=.62+.38*(o.dz+1)/2;g.globalCompositeOperation='lighter';
    for(let j=2;j<m.tr.length;j+=2){const f=j/m.tr.length;wB('trace_02','rgb('+rgb+')',m.tr[j-2],m.tr[j-1],m.tr[j],m.tr[j+1],f*16*k,f*.7*k)}
    const pul=(1+.2*Math.sin(T*7+o.i*1.3))*k*sz/420,s=26*pul;g.drawImage(gl,o.x-s*2,o.y-s*2,s*4,s*4);
    grTx('star_08','#ffffff',o.x,o.y,48*pul,T*.9+o.i,.8*k);grTx('flare_01',col,o.x,o.y,70*pul,0,.35*k);
    grTx('circle_05','#ffffff',o.x,o.y,14*pul,0,1);g.globalCompositeOperation='source-over'};
  for(const o of pos)if(o.dz<0)drawMote(o);
  // Ren: painted portrait, rising out of the dark, rim-lit
  const o=hasPort('me')?portImg('me'):null;const ra2=clamp((t-.3)/1.3,0,1);
  if(o){const ps=grPose(t,ign,lit);g.save();g.translate(bx+ps.jx,bot+rise+ps.jy);g.scale(push*ps.sx,push*ps.sy);
    g.globalCompositeOperation='lighter';const sil=grSil(o,col);g.globalAlpha=ra2*(lit?.16:.1)*(1+ps.hurt*2);for(let k=0;k<8;k++){const a=k/8*6.283,r=k%2?3:6;grStrips(sil,sz,ps,Math.cos(a)*r,Math.sin(a)*r-2)}
    g.globalCompositeOperation='source-over';g.globalAlpha=ra2;grStrips(o.c,sz,ps,0,0);
    // strain: he is darker and redder while the power hurts, then light floods him
    if(ps.hurt>0){g.globalAlpha=ps.hurt*.45;grStrips(grSil(o,'#06080c'),sz,ps,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=ps.hurt*.12*(.6+.4*Math.sin(T*13));grStrips(grSil(o,'#ff6a3a'),sz,ps,0,0);g.globalCompositeOperation='source-over'}
    const sg=g.createLinearGradient(0,-sz*.35,0,0);sg.addColorStop(0,'rgba(2,3,6,0)');sg.addColorStop(1,'rgba(2,3,6,.95)');g.globalAlpha=1;g.fillStyle=sg;g.fillRect(-sz/2,-sz*.35,sz,sz*.36);
    if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.35-ign*.9);grStrips(sil,sz,ps,0,0);g.globalCompositeOperation='source-over'}
    // eyes catch the light when the power takes hold
    if(lit){const ea=ign<.15?ign/.15:Math.max(.35,1-(ign-.15)*.9);g.globalCompositeOperation='lighter';
      for(const [nx,ny] of [[.403,.392],[.559,.392]]){const w=Math.pow(1-ny,1.4),ex=(nx-.5)*sz+ps.lean*w*sz,ey=-sz+ny*sz+ps.drop*w*sz;g.globalAlpha=ea;g.drawImage(gl,ex-sz*.05,ey-sz*.05,sz*.1,sz*.1);grTx('star_08','#ffffff',ex,ey,sz*.09*(1+.15*Math.sin(T*8)),T,ea*.8)}
      g.globalCompositeOperation='source-over'}
    g.globalAlpha=1;
    // surprise: little shock lines pop around his head
    if(lit&&ign>.3&&ign<1.3){const q=(ign-.3)/1,al=Math.sin(q*3.14),hx0=ps.lean*.6*sz,hy0=-sz*.78+ps.drop*.6*sz;g.strokeStyle=`rgba(255,255,255,${al*.9})`;g.lineCap='round';g.lineWidth=Math.max(2,sz*.008);
      for(const sd of [-1,1])for(let k=0;k<3;k++){const a=(sd<0?3.1416:0)+sd*(-.55+k*.42)*-1,r1=sz*(.27+.03*q),r2=r1+sz*(.06+.03*Math.sin(q*3.14));wB('trace_01','#ffffff',hx0+Math.cos(a)*r1,hy0+Math.sin(a)*r1*.9,hx0+Math.cos(a)*r2,hy0+Math.sin(a)*r2*.9,Math.max(5,sz*.022),al*.95)}g.lineCap='butt'}
    g.restore()}
  else{const hs=sz/130;drawStill('me',bx,bot-sz*.05,hs,3,{an:'cast',fr:5})}
  for(const o of pos)if(o.dz>=0)drawMote(o);
  g.globalCompositeOperation='lighter';
  // rising embers
  for(const d of GR.dust){const yy=((d.y-t*d.v)%1+1)%1,x=d.x*W+Math.sin(T*.7+d.w)*12,y=yy*H,al=Math.sin(yy*3.14)*clamp(t-.3,0,1)*(lit?.9:.45);g.globalAlpha=al*.8;g.drawImage(gl,x-5*d.s,y-5*d.s,10*d.s,10*d.s);g.globalAlpha=1}
  // charge: the core brightens as motes arrive
  if(!lit){const q=clamp((t-1.2)/(GR_IGN-1.2),0,1);if(q>0){const s=sz*(.05+.25*q*q);g.globalAlpha=q;g.drawImage(gl,core.x-s,core.y-s,s*2,s*2);grTx('star_09','#ffffff',core.x,core.y,s*2.2,T*3,q*.7);g.globalAlpha=1}}
  // ignition: flash, shockwave, lightning
  if(lit){if(ign<1.4){const e=ign;grTx('twirl_01',col,core.x,core.y,sz*2.4*grE(e/1.2),e*2,1-e/1.4);grTx('circle_05','#ffffff',core.x,core.y,sz*2*grE(e/.7),0,Math.max(0,1-e/.7)*.35);
      const rr=grE(e/1)*Math.max(W,H)*.7;wR(core.x,core.y,rr,rr*.55,'rgb('+rgb+')',Math.max(0,1-e/1),'circle_02')}
    for(const b of GR.bolts){const L=sz*(.25+.35*((b.seed%7)/7));grBolt(core.x,core.y,core.x+Math.cos(b.a)*L,core.y+Math.sin(b.a)*L*.8,b.seed,rgb,clamp(b.life/.15,0,1))}
    const s=sz*.12*(1+.1*Math.sin(T*9));g.globalAlpha=.85;g.drawImage(gl,core.x-s,core.y-s,s*2,s*2);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';
  // vignette
  const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  g.restore();
  // white flash over everything
  if(lit&&ign<.35){g.fillStyle=`rgba(${rgb},${(1-ign/.35)*.3})`;g.fillRect(0,0,W,H);g.fillStyle=`rgba(255,255,255,${Math.max(0,1-ign/.12)*.85})`;g.fillRect(0,0,W,H)}
  // letterbox bars
  const bh=H*.085*grE(t/.6);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  // titles
  if(lit)grText(ign,land,col,rgb,bx,sz);
  $('tapc').style.opacity=GR.ready?1:0;
}
/* Ren's body language on the growth screen. The painting is drawn in thin rows that bend (top rows move most),
   so his head and shoulders can hunch, shake, snap back and do a double-take while the bottom stays put. */
function grPose(t,ign,lit){let drop=0,lean=0,sx=1,sy=1,jx=0,jy=0,hurt=0;
  if(!lit){const k=clamp((t-.4)/1.6,0,1);hurt=k*.9;
    drop=.045*k+.012*Math.sin(T*2.6)*k;lean=.018*Math.sin(t*1.7)*k;sy=1-.012*k-.006*Math.sin(T*2.6)*k;sx=1+.006*k;
    const tr=(.002+.01*k*k);jx=(Math.random()-.5)*tr*900;jy=(Math.random()-.5)*tr*300;
    for(const f of [1.15,1.55,1.85]){const d=t-f;if(d>0&&d<.18){const e=Math.sin(d/.18*3.14);drop+=.025*e;lean+=(f===1.55?-.02:.02)*e}}}
  else{const e=ign;hurt=Math.max(0,.9-e*5);
    // snap upright and back (spring), then a double-take, then calm breathing
    const sp=Math.exp(-e*4)*Math.cos(e*11);drop=-.05*sp-.02*Math.exp(-e*1.5);sy=1+.03*Math.exp(-e*3);sx=1-.01*Math.exp(-e*3);
    if(e>.45&&e<1.5){const q=(e-.45)/1.05;lean=.022*Math.sin(q*6.283*1.5)*(1-q)}
    drop+=.006*Math.sin(T*1.6)*Math.min(1,e);
    if(e<.25){jx=(Math.random()-.5)*12*(1-e/.25);jy=(Math.random()-.5)*6*(1-e/.25)}}
  return {drop,lean,sx,sy,jx,jy,hurt}}
const GRB={};
function grStrips(img,sz,ps,ox,oy){const N=40,iw=img.width,ih=img.height,pad=Math.ceil(sz*.12),S=Math.ceil(sz)+pad*2;
  // bend into an offscreen canvas at full alpha (no seams), then draw it once with the caller's alpha/blend
  let c=GRB[img.width+'_'+(img._k||(img._k=Math.random()))];if(!c){c=document.createElement('canvas');GRB[img.width+'_'+img._k]=c}
  if(c.width!==S){c.width=c.height=S}const x=c.getContext('2d');x.clearRect(0,0,S,S);
  for(let i=N-1;i>=0;i--){const v=i/N,w=Math.pow(1-v,1.4),dx=ps.lean*w*sz,dy=ps.drop*w*sz,y0=Math.round(pad+v*sz+dy),y1=Math.round(pad+(i+1)/N*sz+dy);
    x.drawImage(img,0,ih*v,iw,ih/N,Math.round(pad+dx),y0,Math.ceil(sz),Math.max(1,y1-y0)+2)}
  g.drawImage(c,-sz/2-pad+ox,-sz-pad+oy)}
function grText(e,land,col,rgb,bx,sz){
  const tx=land?W*.7:W/2,mw=land?Math.min(W*.5,480):Math.min(W*.88,500);const sk=SPL().find(s=>s.tier===GR.tier);
  const ts=Math.min(36,(land?W*.52:W)*.08);g.font=`600 ${ts}px "Barlow Condensed",sans-serif`;const tl=grLines(GROWTH[GR.tier]||'',mw);
  g.font='15px Spectral,Georgia,serif';const dl=sk?grLines(sk.desc||'',mw*.94):[];
  const hgt=22+tl.length*(ts+6)+22+(sk?56+dl.length*21:0);
  let y=land?Math.max(H*.14,H*.48-hgt/2):H*.13;
  g.textAlign='center';g.textBaseline='alphabetic';
  // kicker
  const a1=grE((e-.15)/.5);g.globalAlpha=a1;g.fillStyle=col;g.font='600 13px "Barlow Condensed",sans-serif';try{g.letterSpacing=(4+10*(1-a1))+'px'}catch(_){}g.fillText('SOMETHING CHANGED',tx,y);try{g.letterSpacing='0px'}catch(_){}
  // title slams in
  const a2=clamp((e-.35)/.35,0,1);y+=12+ts;if(a2>0){const sc=1+.35*(1-grB((e-.35)/.5));g.save();g.globalAlpha=a2;g.translate(tx,y-ts*.3);g.scale(sc,sc);g.font=`600 ${ts}px "Barlow Condensed",sans-serif`;g.shadowColor=col;g.shadowBlur=18*(1-a2*.6);g.fillStyle='#f6efe0';let yy=0;for(const l of tl){g.fillText(l,0,yy+ts*.3);yy+=ts+6}g.restore()}
  y+=(tl.length-1)*(ts+6)+18;
  // divider draws out from the middle
  const a3=grE((e-.7)/.5);if(a3>0){g.globalAlpha=1;const lg=g.createLinearGradient(tx-mw/2,0,tx+mw/2,0);lg.addColorStop(0,`rgba(${rgb},0)`);lg.addColorStop(.5,`rgba(${rgb},.9)`);lg.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=lg;const w=mw*.8*a3;g.fillRect(tx-w/2,y,w,1.2);g.save();g.translate(tx,y);g.rotate(.785+e);g.fillStyle=col;g.fillRect(-3.5,-3.5,7,7);g.restore()}
  if(sk){y+=40;const a4=clamp((e-.85)/.4,0,1);if(a4>0){g.globalAlpha=a4;g.font='600 12px "Barlow Condensed",sans-serif';const lab='NEW KNACK',lw=g.measureText(lab).width+16;
      g.font='600 28px "Barlow Condensed",sans-serif';const nm=sk.name.toUpperCase(),nw=g.measureText(nm).width,tot=lw+12+nw,x0=tx-tot/2;
      g.fillStyle=`rgba(${rgb},.2)`;g.strokeStyle=`rgba(${rgb},.8)`;g.lineWidth=1;g.beginPath();g.roundRect?g.roundRect(x0,y-16,lw,20,10):g.rect(x0,y-16,lw,20);g.fill();g.stroke();
      g.textAlign='left';g.fillStyle=col;g.font='600 12px "Barlow Condensed",sans-serif';g.fillText(lab,x0+8,y-1.5);
      // name types in, with a light sweep
      const nch=Math.ceil(nm.length*clamp((e-.85)/.45,0,1));g.font='600 28px "Barlow Condensed",sans-serif';g.shadowColor=col;g.shadowBlur=16;g.fillStyle='#eafcff';g.fillText(nm.slice(0,nch),x0+lw+12,y+3);g.shadowBlur=0;
      const sw=((e-1)*.6)%1.6;if(sw>0&&sw<1){g.save();g.globalCompositeOperation='lighter';const sx=x0+lw+12+nw*sw;const sgr=g.createLinearGradient(sx-30,0,sx+30,0);sgr.addColorStop(0,'rgba(255,255,255,0)');sgr.addColorStop(.5,'rgba(255,255,255,.5)');sgr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sgr;g.fillRect(sx-30,y-26,60,34);g.restore()}
      g.textAlign='center'}
    y+=32;const a5=grE((e-1.2)/.6);if(a5>0){g.globalAlpha=a5;g.fillStyle='#d9d0be';g.font='15px Spectral,Georgia,serif';for(const l of dl){g.fillText(l,tx,y+(1-a5)*8);y+=21}}}
  g.globalAlpha=1}
function wrapText(t,x,y,mw,lh){const words=String(t).split(' ');let line='',yy=y;for(const w of words){const test=line?line+' '+w:w;if(g.measureText(test).width>mw&&line){g.fillText(line,x,yy);line=w;yy+=lh}else line=test}if(line)g.fillText(line,x,yy)}

/* ================= FLOWS ================= */
function startChapter(i,resume){
  const c=CHAP[i];if(!c){toHub();return}
  if(i>P.ch){toHub();return}
  if(i===P.ch&&P.lv<chReq(c)){toHub('Needs level '+chReq(c)+'. Take jobs from the board.');return}
  const cur=i===P.ch;const cp=cur&&resume&&P.cp&&P.cp.ch===i?P.cp:null;hk('chStart',i,cur,!!cp);
  const prev=CHAP[i-1];
  if(!cp&&c.act&&(!prev||prev.act!==c.act)&&ASC.cx&&!ASC.cx.off&&!ASC.cx.busy()){const nm=String(ACTS[c.act]||'Act '+c.act).split(' · '),fb=(c.steps||[]).find(s=>s&&!Array.isArray(s)&&s.bg);
    au.music('story');ASC.cx.act({n:c.act,num:nm[0].replace(/^Act\s*/,''),name:nm[1]||'',bg:fb?fb.bg:'room',sub:'Chapter '+chLbl(c),replay:!cur},()=>startChapter2(i,c,cur,cp));return}
  startChapter2(i,c,cur,cp);
}
function startChapter2(i,c,cur,cp){
  // ka7's bout got a second outcome (Dec 22): a checkpoint saved before that, past the fight, goes back to the fight
  if(c.id==='ka7'&&!P.flags.ka7v2){if(cp){const at=compile(c.steps).findIndex(s=>s.op==='battle'&&s.cfg.id==='ka7b1');
      if(cp.pc>at)cp=P.cp={ch:i,pc:at,bg:'kayard',L:'me',R:'ka_coyle',music:'tense'}}
    P.flags.ka7v2=1;save()}
  cbWarm(cbFights(c.steps));
  playScript(c.steps,{kind:'story',chap:i,start:cp?cp.pc:0,bg:cp?cp.bg:'room',L:cp?cp.L:null,R:cp?cp.R:null,music:cp&&cp.music||'story',done:()=>{
    const xs=hk('chDone',i,cur)||'';if(cur){P.ch=i+1;P.cp=null;save();toHub('Chapter '+chLbl(c)+' done'+xs)}else toHub('Chapter replayed'+xs)}});
  if(cur&&!cp){P.cp={ch:i,pc:0,bg:'room',L:null,R:null};save()}
}
function sceneBattle(cfg){
  const sc=SC;const story=sc.kind==='story'&&sc.chap===P.ch;
  if(story){P.cp={ch:sc.chap,pc:sc.pc,bg:sc.bg,L:sc.L,R:sc.R,music:sc.music};save()}
  const go=()=>startBattle(cfg,(won,lostOk,bossDown)=>{
    if(!won&&!lostOk){return 'retry'}
    if(!won&&lostOk&&cfg.id){P.flags['lost_'+cfg.id]=1}
    if(won&&cfg.id)P.flags['won_'+cfg.id]=1;
    if(won&&cfg.id&&bossDown!=null){if(bossDown)P.flags['downed_'+cfg.id]=1;else delete P.flags['downed_'+cfg.id]}
    SC=sc;if(story){P.cp={ch:sc.chap,pc:sc.pc+1,bg:sc.bg,L:sc.L,R:sc.R,music:sc.music}}save();
    setMode('scene');au.music(sc.music);if(won&&hk('pzPost',sc,cfg,()=>{if(SC===sc)run()}))return;run(); // pzPost: puzzles.js may show a place search
  },{retry:go,story:true});
  go();
}
function startJob(j){
  if(!j)return;
  cbWarm([j]);
  const fight=()=>startBattle(Object.assign({},j,{name:j.name}),(won)=>{
    if(!won){toHub('The job went badly. Half pay for the trouble.');return}
    const rw=j.reward||{};const first=!P.jd[j.id];bty('job');P.jd[j.id]=(P.jd[j.id]||0)+1;const gm=(first?1:.6)*(P.rk?1+.05*rkIdx(P.rk):1);
    P.gold+=Math.round((rw.gold||0)*gm);const ups=gainXP(Math.round((rw.xp||0)*gm));save();
    const msg='Paid '+Math.round((rw.gold||0)*gm)+' coin · +'+XPL+' XP'+(ups.length?' · Level '+P.lv:'');
    if(first&&j.outro&&j.outro.length)playScript(j.outro,{kind:'job',bg:j.bg||'hub',done:()=>toHub(msg)});else toHub(msg);
  },{retry:fight});
  if(j.intro&&j.intro.length&&!P.jd[j.id])playScript(j.intro,{kind:'job',bg:j.bg||'hub',done:fight});else fight();
}
function startPit(i){
  const t=PITS[i];if(!t)return;
  if(P.gold<(t.entry||0)){toast('Not enough coin');return}
  P.gold-=t.entry||0;save();
  const tt=P.pw[t.id]?pitRe(t):t;
  playScript(tt.intro,{kind:'pit',bg:'pit',music:'tourney',done:()=>bracket(tt,0)});
}
/* a card you've already won: the fighters you killed stay dead, so strangers fight under their names */
function pitRe(t){const nm=r=>fillN((r.opp&&CAST[r.opp]?CAST[r.opp].name:(BOSS[r.boss]||{}).name)||'Someone');
  return Object.assign({},t,{
    intro:[{bg:'pit'},{L:'me',R:null},['nar',"Same card, new faces. Down here the dead don't keep their names. Somebody new picks each one up and fights under it."]],
    rounds:(t.rounds||[]).map(r=>{if((BOSS[r.boss]||{}).lives)return r;const n=nm(r);
      return Object.assign({},r,{taunt:[{L:'me',R:null},['nar',n+" is dead. Tonight a stranger fights under the name. The crowd chants it anyway."]],
        win:[['nar',"The new "+n+" goes down and doesn't get up. They drag the body out the back before the next bout."]]})}),
    outro:[{L:'me',R:null},['nar',"The purse is smaller than the first night. The crowd is louder."]]})}
function bracket(t,ri){
  SC=null;setMode('hub');refreshHub();
  const rs=t.rounds||[];
  const quit=()=>toHub('You left the card. The entry fee stays with the house.');
  sheet(t.name,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">Bout ${ri+1} of ${rs.length}. Patched up between bouts. Lose once and you're done for the night.</p>`+rs.map((r,i)=>{const o=r.opp&&CAST[r.opp]?CAST[r.opp]:(BOSS[r.boss]||{});return `<div class="card ${i>ri?'lock':''}"><div class="tx"><b>${i===rs.length-1?'Main bout':'Bout '+(i+1)}: ${esc(fillN(o.name||'?'))}</b><small>${esc(fillN(o.title||''))}${i<ri?' · <span class="tagp">Won</span>':''}</small></div>${i===ri?'<button class="btn g" id="bkGo">Fight</button>':''}</div>`}).join(''),
  ()=>{$('bkGo').addEventListener('click',()=>{sheetLock=null;closeSheet();const r=rs[ri];
    playScript(r.taunt,{kind:'pit',bg:'pit',music:'tourney',L:'me',R:r.opp||null,done:()=>{
      const fight=()=>startBattle({name:(ri===rs.length-1?'Main bout':'Bout '+(ri+1)),area:'pit',tier:t.tier||Math.max(3,Math.round((t.req||8)*.38)),mission:'duel',boss:r.boss,duel:1},won=>{
        if(!won){toHub('Out on the '+(ri===rs.length-1?'main bout':'bout '+(ri+1))+'. Ice and a long walk home.');return}
        playScript(r.win,{kind:'pit',bg:'pit',music:'tourney',L:'me',R:r.opp||null,done:()=>{if(ri+1<rs.length)bracket(t,ri+1);else playScript(t.outro,{kind:'pit',bg:'pit',music:'victory',done:()=>{
          const pz=t.prize||{};const first=!P.pw[t.id];P.gold+=Math.round((pz.gold||0)*(first?1:.6));const ups=gainXP(Math.round((pz.xp||0)*(first?1:.6)));P.pw[t.id]=(P.pw[t.id]||0)+1;if(first&&/^wk/.test(t.id)&&ASC.kiln)ASC.kiln.tally();if(pz.title&&!P.titles.includes(pz.title))P.titles.push(pz.title);if(pz.box&&first){P.box=P.box||{};P.box[pz.box]=(P.box[pz.box]||0)+1}save();
          toHub(t.name+': won. Purse '+Math.round((pz.gold||0)*(first?1:.6))+(ups.length?' · Level '+P.lv:''));au.sfx('victory')}})}});
      },{retry:null});fight()}});
  })},quit);
}

/* ================= SPELL FALLBACK (used only if spells.js is missing) ================= */
const FBS={list:[{id:'skip',name:'Undertow',tier:1,cd:4.5,desc:'Pulls a crowd in, then bursts.'},{id:'volley',name:'Hornet Ring',tier:2,cd:7,desc:'A ring of darts.'},{id:'needle',name:'Lancet',tier:3,cd:6,desc:'A piercing lance.'},{id:'halo',name:'Wasp Crown',tier:4,cd:14,desc:'Orbiting motes.'},{id:'starfall',name:'Downpour',tier:5,cd:12,desc:'Motes rain down.'},{id:'thousand',name:'Domain Expansion: Unmeasured Sky',tier:7,cd:40,desc:'Everything is hit.'}],
 create(api){const pb=[];let cast=0;const cds={};
  const fire=(a,dmg,o)=>{const p=api.p;pb.push(Object.assign({x:p.x,y:p.y-22,vx:Math.cos(a)*520,vy:Math.sin(a)*520,dmg,r:5,life:1.4,hit:[]},o||{}))};
  const near=()=>{let b=null,bd=1e9;for(const e of api.enemies()){if(e.hp<=0)continue;const d=Math.hypot(e.x-api.p.x,e.y-api.p.y);if(d<bd){bd=d;b=e}}return b};
  return{update(dt,casting){cast-=dt;for(const k in cds)cds[k]=Math.max(0,cds[k]-dt);
     if(casting&&cast<=0){const t=api.castTier(),n=1+Math.min(4,t),e=near(),a=e?Math.atan2(e.y-e.r-api.p.y+22,e.x-api.p.x):api.p.lastMove;for(let i=0;i<n;i++)fire(a+(i-(n-1)/2)*.15,api.atk()*(1.6+.5*t)*.35/n);cast=.35;api.p.castT=.18;api.sfx('bolt')}
     for(const m of pb){m.life-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;for(const e of api.enemies()){if(e.hp<=0||m.hit.includes(e))continue;if(Math.hypot(e.x-m.x,e.y-e.r-m.y)<e.r+m.r){m.hit.push(e);api.hit(e,m.dmg,{kx:m.vx*.1,ky:m.vy*.1});m.life=0;break}}}
     for(let i=pb.length-1;i>=0;i--)if(pb[i].life<=0)pb.splice(i,1)},
   use(id){const s=FBS.list.find(k=>k.id===id);if(!s||api.tier()<s.tier||(cds[id]||0)>0)return false;cds[id]=s.cd;for(let i=0;i<16;i++)fire(i/16*6.283,api.atk()*.8);api.suspicion(15);return true},
   cd(id){const s=FBS.list.find(k=>k.id===id);return s?(cds[id]||0)/s.cd:0},busy(){return false},
   drawUnder(){},drawWorld(g){for(const m of pb){try{ASC.wfx.b(g,'trace_02','#bff3ff',m.x-m.vx*.04,m.y-m.vy*.04,m.x,m.y,m.r*3,.8);ASC.wfx.t(g,'circle_05','#bff3ff',m.x,m.y,m.r*7,m.r*7,0,.9)}catch(e){}}},drawScreen(){},destroy(){}}}};

