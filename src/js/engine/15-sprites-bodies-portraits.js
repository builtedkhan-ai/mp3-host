/* ---- character sprites (Universal LPC art, baked per character in sprites.js) ----
   Sheet rows face up, left, down, right. Feet sit at y=62 of each 64px cell (94 in the 128px sword cells). */
const SPR=ASC.SPR||{},SPK=1.4;
function sprGet(id){const s=SPR[id];if(!s)return null;if(!s.img){s.img=new Image();s.img.decoding='async';s.img.src=s.d}return s.img.complete&&s.img.naturalWidth?s:null}
for(const k in SPR)sprGet(k);
const sprTmp=document.createElement('canvas');sprTmp.width=sprTmp.height=128;const sprTx=sprTmp.getContext('2d');
function dir4(vx,vy){return Math.abs(vx)>=Math.abs(vy)*.9?(vx<0?1:3):(vy<0?0:2)}
function drawSpr(s,x,y,k,an,fr,dir,o){
  const tb=s.t[an]||s.t.walk,cw=tb[2],n=tb[1],ch=tb[3]||cw,ay=tb[4]!=null?tb[4]:(cw===128?94:62);fr=Math.max(0,Math.min(n-1,fr|0));
  const rot=s.t.rot,sx=fr*cw,sy=tb[0]+(an==='hurt'||rot?0:dir)*ch,ax=cw/2,dw=cw*k,dh=ch*k;
  g.save();g.imageSmoothingEnabled=false;if(o&&o.alpha!=null&&o.alpha<1)g.globalAlpha*=Math.max(0,o.alpha);
  let dx=x-ax*k,dy=y-ay*k;if(rot){g.translate(x,y);g.rotate((o&&o.ang||0)+Math.PI/2);dx=-ax*k;dy=-ay*k}
  if(o&&o.tint){sprTx.globalCompositeOperation='source-over';sprTx.globalAlpha=1;sprTx.clearRect(0,0,128,128);sprTx.drawImage(s.img,sx,sy,cw,ch,0,0,cw,ch);
    sprTx.globalCompositeOperation='source-atop';sprTx.globalAlpha=o.tintA||.6;sprTx.fillStyle=o.tint;sprTx.fillRect(0,0,cw,ch);sprTx.globalCompositeOperation='source-over';sprTx.globalAlpha=1;
    g.drawImage(sprTmp,0,0,cw,ch,dx,dy,dw,dh)}
  else g.drawImage(s.img,sx,sy,cw,ch,dx,dy,dw,dh);
  g.restore()}
/* a small picture of a beast from its new body (journal cards). Waits for the sheet to load. */
function bodyIcon(c,type,cx,feetY,maxH,n){n=n||0;const ids=[];if(ASC.ENB&&ASC.ENB[type])ids.push([type,2]);if(ASC.CASTB&&ASC.CASTB['en_'+type])ids.push(['en_'+type,0]);
  for(const r of ids){const o=cbGet(r[0],r[1]);if(!o){if(n<40)setTimeout(()=>bodyIcon(c,type,cx,feetY,maxH,n+1),250);return}
    const f=o.D.fr.stance[0][3];const k=Math.min(1.5,maxH/f[3]);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(o.im,f[0],f[1],f[2],f[3],cx+f[4]*k,feetY+f[5]*k,f[2]*k,f[3]*k);return}
  const s=SPR['e_'+type];if(!s)return;if(!sprGet('e_'+type)){if(n<40)setTimeout(()=>bodyIcon(c,type,cx,feetY,maxH,n+1),250);return}
  const tb=s.t.walk,cw=tb[2],ch=tb[3]||cw,ay=tb[4]!=null?tb[4]:(cw===128?94:62),dir=s.t.rot?0:2,k=Math.min(2,maxH/(ch*.8));
  c.save();c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(s.img,0,tb[0]+dir*ch,cw,ch,cx-cw/2*k,feetY-ay*k,cw*k,ch*k);c.restore()}
/* walk cycle: frame 0 is standing, 1-8 are steps */
const walkFr=w=>w>0?1+(Math.floor(w*.75)%8):0;
/* human enemies drawn with the people renderer so they match the cast */
const ENLOOK={knight:{hair:'#3a3430',hairStyle:'short',skin:'#d8b090',top:'#5a6270',top2:'#b89850',pants:'#2a2a34',eye:'#5a4a3a',beard:true,weapon:'sword',weaponCol:'#d8e0e8',cape:'#6a2a2a'},
  archer:{hair:'#2a2a20',hairStyle:'hood',skin:'#c89870',top:'#3a4a30',top2:'#8a6a40',pants:'#2a2a22',eye:'#6a5a3a',weapon:'bow',weaponCol:'#a87a48'},
  mage:{hair:'#1a1420',hairStyle:'hood',skin:'#c8a8a0',top:'#4a2a5a',top2:'#c0a0e0',pants:'#1e1626',eye:'#c080ff',glowEyes:true,weapon:'staff',weaponCol:'#c890ff'}};
function sprEnemyId(e){if(e.boss&&e.d.draw==='person')return SPR[e.d.cast]?e.d.cast:null;const t=e.d.draw||e.type;return SPR['e_'+t]?'e_'+t:null}
function drawEnemySpr(e,s){
  if(e._st!==e.st){e._st=e.st;e._sT=T}const age=T-(e._sT||0),mon=s.t.mon,k=(mon?s.t.k:SPK)*e.s,mv=Math.hypot(e.vx,e.vy);
  let dir=mv>30&&e.st!=='attack'&&e.st!=='wind'?dir4(e.vx,e.vy):dir4(B.p.x-e.x,B.p.y-e.y),an='walk',fr=0;
  if(e.st==='attack'){an='atk';fr=Math.floor(age*16)}
  else if(e.st==='wind'){an=s.t.atk===s.t.cast?'cast':'atk';fr=an==='cast'?Math.min(3,Math.floor(age*10)):Math.min(1,Math.floor(age*6))}
  else if(e.st==='cast'||e.st==='fade'){an='cast';fr=Math.min(6,Math.floor(age*10))}
  else if(mon){if(an==='cast')an='atk';e._wk=(e._wk||e.ph||0)+Math.min(.1,T-(e._lt||T))*(mv>20?7+mv*.02:6);fr=Math.floor(e._wk)%s.t.walk[1]}
  else if(mv>20&&!(e.stun>0)){e._wk=(e._wk||0)+mv*.0032;fr=walkFr(e._wk)}
  if(e.elite||e.enr){const c=e.enr?(e.d.bul||'#ff3a5a'):'#ffcf4a';g.save();g.globalAlpha=.35+.15*Math.sin(T*5+e.ph);g.fillStyle=c;g.beginPath();g.ellipse(e.x,e.y,e.r*1.35,e.r*.5,0,0,6.283);g.fill();g.restore()}
  if(mon&&an==='cast')an='atk';e._lt=T;
  if(s.t.rot){if(mv>15)e._ang=Math.atan2(e.vy,e.vx);else if(e._ang==null||e.st==='wind'||e.st==='attack'||e.st==='cast')e._ang=Math.atan2(B.p.y-e.y,B.p.x-e.x)}
  drawSpr(s,e.x,e.y-(s.t.lift||0)*e.s,k*(1+(e.hk>0?e.hk*1.4:0)),an,fr,dir,{ang:e._ang,alpha:(e.alpha==null?1:e.alpha)*(e.type==='wraith'||e.d.draw==='wraith'?.85:1),tint:e.flash>0?(e.flash>.07?'#ffffff':'#e8fbff'):e.elite?'#ffd75a':(e.boss&&e.d.draw!=='person'&&e.d.col)||null,tintA:e.flash>0?(e.flash>.07?.85:.45):e.elite?.14:.24})}
/* ALLY BODIES: the same Flare bodies as Ren, grey layers tinted from each character's look. Five directions; the other three are mirrored. */
const FLB_M={0:[0,0],1:[1,0],2:[2,0],3:[1,1],4:[0,1],5:[4,1],6:[3,0],7:[4,0]};
const flbImg={},flbBody={};
function flbSex(sx){const F=ASC.FLB&&ASC.FLB[sx];if(!F)return null;let o=flbImg[sx];
  if(!o){o=flbImg[sx]={n:0,L:{}};for(const k in F.L){const im=new Image();im.onload=()=>o.n++;im.src=F.L[k];o.L[k]=im}}
  return o.n>=Object.keys(F.L).length?o:null}
function flbHex(c,m){c=String(c||'#888');if(c[0]!=='#')return '#888';if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];
  const v=[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(c.substr(i,2),16)*m))));return 'rgb('+v.join(',')+')'}
function flbBuild(id){if(flbBody[id]!==undefined){if(flbBody[id])flbBody[id].lu=performance.now();return flbBody[id]}const L=lookOf(id)||{};const sx=L.female?'female':'male',S=flbSex(sx);if(!S)return null;
  const any=S.L.boots,W=any.naturalWidth,H=any.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const t=document.createElement('canvas');t.width=W;t.height=H;const y=t.getContext('2d');
  const bald=L.hairStyle==='bald'&&S.L.baldSkin,skin=L.skin||'#e0b48e',pants=L.pants||'#2a2a30';
  const lay=[['boots',L.boots||'#3a2c22',1.15],['pants',pants,1.25],L.female?['skirt',pants,1.25]:null,['hands',skin,1.05],['shirt',L.top2||'#a0a0a0',1.12],['vest',L.top||'#4a4a52',1.25],
    [bald?'baldSkin':'headSkin',skin,1.08],[bald?'baldHair':'headHair',L.hairStyle==='hood'?(L.top||L.hair):(L.hair||'#3a2a20'),1.3]];
  for(const r of lay){if(!r||!S.L[r[0]])continue;y.globalCompositeOperation='source-over';y.clearRect(0,0,W,H);y.drawImage(S.L[r[0]],0,0);
    y.globalCompositeOperation='multiply';y.fillStyle=flbHex(r[1],r[2]);y.fillRect(0,0,W,H);y.globalCompositeOperation='destination-in';y.drawImage(S.L[r[0]],0,0);x.drawImage(t,0,0)}
  const red=document.createElement('canvas');red.width=W;red.height=H;const rx=red.getContext('2d');rx.drawImage(c,0,0);rx.globalCompositeOperation='source-atop';rx.fillStyle='#ff5a4a';rx.fillRect(0,0,W,H);
  return flbBody[id]={c,red,fr:ASC.FLB[sx].fr,lu:performance.now()}}
function drawAllyBody(id,h,hurt){const b=flbBuild(id);if(!b)return false;const mv=Math.hypot(h.vx||0,h.vy||0)>30;let an,i,a=null;
  if(h.swT>0){an='swing';a=h.fa!=null?h.fa:(h.face<0?Math.PI:0);i=Math.min(3,Math.floor((1-h.swT/.28)*4.5))}
  else if(mv){an='run';a=Math.atan2(h.vy,h.vx);i=Math.floor((h.walk||T*12)*1.1)%8}
  else{an='stance';const q=Math.floor((T+(h.x%7)*.13)*5)%6;i=q<4?q:6-q}
  if(a!=null)h.bdir=renDir(a);if(h.bdir==null)h.bdir=h.face<0?7:5;
  // the frame number can come out negative (a body left of x=0, a negative walk counter): wrap it, never skip the frame
  const FR=b.fr[an]||b.fr.stance,nF=FR.length;i=(((i|0)%nF)+nF)%nF;const m=FLB_M[h.bdir],f=FR[i]&&FR[i][m[0]],k=1.04;if(!f)return false;let dx=f[4]*k;const dy=h.y+f[5]*k,w=f[2]*k,hh=f[3]*k;
  g.save();if(m[1]){g.translate(h.x,0);g.scale(-1,1);g.translate(-h.x,0)}
  g.drawImage(b.c,f[0],f[1],f[2],f[3],h.x+dx,dy,w,hh);
  if(hurt){g.globalAlpha=.4;g.drawImage(b.red,f[0],f[1],f[2],f[3],h.x+dx,dy,w,hh)}
  g.restore();
  const L=lookOf(id)||{},wp=L.weapon;if(h.swT>0&&wp&&wp!=='none'&&wp!=='fists'&&wp!=='bow'){const p=1-h.swT/.28,aa=a+(-1.2+2.4*Math.min(1,p*1.6)),len=wp==='spear'||wp==='staff'?40:30,hx=h.x+Math.cos(a)*7,hy=h.y-34;
    g.save();g.lineCap='round';g.strokeStyle='rgba(20,18,24,.85)';g.lineWidth=4;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+Math.cos(aa)*len,hy+Math.sin(aa)*len*.7);g.stroke();
    g.strokeStyle=L.weaponCol||'#d8e0f0';g.lineWidth=2;g.stroke();if(p<.75){g.globalAlpha=.35*(1-p);crescent(hx,hy,len*.95,a-1.2,aa,5,1,.7,0)}g.restore()}
  return true}
/* CAST BODIES: Flare bodies dressed and baked per character (sprites/cast-bodies.js, tools/cast-bodies/), 8 directions like Ren.
   Sheets are separate files (cast/<id>.webp), fetched the first time someone is needed; until then the old body is drawn. */
const CBS={};
/* A sheet that fails to load (slow or no connection) is tried again every few seconds, up to 8 times; before this
   one failed download left the body (often a boss) as a dark shape for the whole fight. */
let REN_CB=null;
function cbDef(id,mon){const T0=mon===2?ASC.ENB:mon?ASC.BOSSB:ASC.CASTB;let D=T0&&T0[id];
  // "me": a fight against Ren's own reflection uses Ren's body, paper-pale (drawCastBoss reads tint)
  if(!D&&id==='me'&&!mon&&ASC.REN){const R=ASC.REN.fr;D=REN_CB||(REN_CB={u:ASC.REN.d,k:1,w:'sword',g:1,tint:'#f3ead2',tintA:.5,fr:{stance:R.stance,run:R.run,swing:R.swing,cast:R.shoot||R.swing}})}
  return D||null}
function cbLoad(o){const im=new Image();im.decoding='async';o.im=im;o.ok=0;im.onload=()=>{if(o.im===im)o.ok=1};im.onerror=()=>{if(o.im===im){o.ok=-1;o.ft=performance.now();o.n=(o.n||0)+1}};im.src=o.D.u}
function cbGet(id,mon){const D=cbDef(id,mon);if(!D)return null;const ck=(mon===2?'e:':mon?'b:':'')+id;let o=CBS[ck];
  if(!o){o=CBS[ck]={D,ok:0,t:{}};cbLoad(o)}
  else if(o.ok===-1&&o.n<8&&performance.now()-o.ft>2500)cbLoad(o);
  o.lu=performance.now();return o.ok===1?o:null}
function cbBusy(id,mon){const o=CBS[(mon===2?'e:':mon?'b:':'')+id];return !!o&&(o.ok===0||o.ok===-1&&o.n<8)}
function cbBusyE(e){const r=cbIdFor(e);return !!r&&cbBusy(r[0],r[1])}
function cbPreload(ids){for(const id of ids)if(id)cbGet(id)}
/* every body one fight needs (boss, its friends, enemy kinds), loaded now */
function cbPreQ(q){if(!q)return;try{const bq=q.boss&&BOSS[q.boss];cbPreload([q.ally,q.protect,bq&&bq.draw==='person'?bq.cast:null]);if(bq&&bq.draw!=='person')cbGet(bq.bid||q.boss,1);
  const qs=JSON.stringify(q);for(const t in EN)if(qs.indexOf('"'+t+'"')>=0)cbFor({type:t,d:EN[t]})}catch(_){}}
/* the fights inside a script (chapter, job), with then/else and choice branches */
function cbFights(st,out){out=out||[];for(const s of st||[]){if(!s||Array.isArray(s))continue;if(s.battle)out.push(s.battle);
  for(const k of ['then','else','steps'])if(Array.isArray(s[k]))cbFights(s[k],out);if(Array.isArray(s.choice))for(const c of s.choice)cbFights(c&&c.steps,out)}return out}
/* sheet addresses for those fights, without loading them into memory */
function cbUrls(qs){const u=new Set(),add=(id,mon)=>{const D=cbDef(id,mon);if(D&&D.u&&!/^data:/.test(D.u))u.add(D.u)};
  for(const q of qs){try{const bq=q.boss&&BOSS[q.boss];add(q.ally,0);add(q.protect,0);if(bq)bq.draw==='person'?add(bq.cast,0):add(bq.bid||q.boss,1);
    const s=JSON.stringify(q);for(const t in EN)if(s.indexOf('"'+t+'"')>=0){if(ASC.ENB&&ASC.ENB[t])add(t,2);else add('en_'+(EN[t].draw||t),0)}}catch(_){}}
  return [...u]}
/* ask the offline helper to download (and keep) the bodies of the next chapter's fights while the player is in town */
function cbWarm(qs){try{const u=cbUrls(qs);const sw=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!u.length)return;
  if(sw)sw.postMessage({t:'warm',u});else for(const x of u.slice(0,12))fetch(x).catch(()=>{})}catch(_){}}
function cbTintC(o,col){let c=o.t[col];if(!c){const im=o.im;c=o.t[col]=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height)}return c}
/* draw one frame: an = stance|run|swing|cast, i = frame, a = facing angle (null keeps the last), k = size */
function cbDraw(o,h,an,i,a,k,fx){const F=o.D.fr[an]||o.D.fr.stance;i=Math.max(0,Math.min(F.length-1,i|0));if(a!=null)h.cbd=renDir(a);if(h.cbd==null)h.cbd=h.face<0?0:4;
  const f=F[i][h.cbd];if(!f||f[2]<2)return;k*=o.D.k||1;const dx=h.x+f[4]*k,dy=h.y+f[5]*k,w=f[2]*k,hh=f[3]*k;h._cbTop=dy;
  g.save();if(fx&&fx.alpha!=null&&fx.alpha<1)g.globalAlpha*=Math.max(0,fx.alpha);
  if(fx&&fx.aura){g.save();g.globalAlpha*=.4+.2*Math.sin(T*6);g.drawImage(cbTintC(o,fx.aura),f[0],f[1],f[2],f[3],dx-1.5,dy-1.5,w+3,hh+3);g.restore()}
  g.drawImage(o.im,f[0],f[1],f[2],f[3],dx,dy,w,hh);
  if(fx&&fx.tint){g.globalAlpha*=fx.tintA||.5;g.drawImage(cbTintC(o,fx.tint),f[0],f[1],f[2],f[3],dx,dy,w,hh)}
  g.restore()}
const CB_K=.93,cbStance=(h)=>{const q=Math.floor((T+(h.ph||((h.x||0)%7)*.13))*5)%6;return q<4?q:6-q};
/* allies and protected people */
function drawCastAlly(id,h,hurt){const o=cbGet(id);if(!o)return false;const mv=Math.hypot(h.vx||0,h.vy||0)>30;let an,i,a=null;
  if(h.swT>0){an=o.D.w==='bow'||o.D.w==='staff'&&h.cast?'cast':'swing';a=h.fa!=null?h.fa:(h.face<0?Math.PI:0);i=Math.floor((1-h.swT/.28)*4)}
  else if(mv){an='run';a=Math.atan2(h.vy,h.vx);i=Math.floor((h.walk||T*12)*1.1)%8}
  else{an='stance';i=cbStance(h)}
  cbDraw(o,h,an,i,a,CB_K,hurt?{tint:'#ff5a4a',tintA:.45}:null);
  if(h.swT>0&&o.D.w!=='none'&&o.D.w!=='bow'){const p=1-h.swT/.28;if(p<.75){const aa=a+(-1.2+2.4*Math.min(1,p*1.6)),len=o.D.w==='staff'?40:o.D.w==='fist'?22:32;g.save();g.globalAlpha=.35*(1-p);crescent(h.x+Math.cos(a)*7,h.y-34,len*.95,a-1.2,aa,5,1,.7,0);g.restore()}}
  return true}
/* bosses who are people */
/* which new body an enemy uses: its own baked body, else the Flare body of its kind (knight/archer/mage) */
function cbIdFor(e){if(e.boss)return e.d.draw==='person'?[e.d.cast,0]:[e.d.bid||e.id,1];
  if(ASC.ENB&&ASC.ENB[e.type])return [e.type,2];const k='en_'+(e.d.draw||e.type);return ASC.CASTB&&ASC.CASTB[k]?[k,0]:null}
function cbFor(e){const r=cbIdFor(e);if(!r)return null;const o=cbGet(r[0],r[1]);if(o||e.boss||r[1]!==2)return o;const k='en_'+(e.d.draw||'');return ASC.CASTB&&ASC.CASTB[k]?cbGet(k):null}
/* the new body is still loading: a dark shape in the smoke, never the old drawings */
function drawWaiting(e){g.save();const r=e.r||16,h=r*3.2;g.globalAlpha=(e.alpha==null?1:e.alpha)*(.5+.12*Math.sin(T*4+(e.ph||0)));
  const gr=g.createRadialGradient(e.x,e.y-h*.45,0,e.x,e.y-h*.45,h*.7);gr.addColorStop(0,'rgba(12,10,16,.9)');gr.addColorStop(.6,'rgba(12,10,16,.45)');gr.addColorStop(1,'rgba(12,10,16,0)');
  g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y-h*.45,r*1.2,h*.6,0,0,6.283);g.fill();
  if(e.boss||e.elite){g.globalAlpha*=.8;g.fillStyle=e.boss?((e.d&&e.d.bul)||'#ff5a3a'):'#ffcf4a';for(const sx of[-1,1]){g.beginPath();g.arc(e.x+sx*r*.28,e.y-h*.78,Math.max(1.5,r*.08),0,6.283);g.fill()}}
  g.restore()}
function drawCastBoss(e){const mon=!e.boss||e.d.draw!=='person',o=cbFor(e);if(!o)return false;if(e._st!==e.st){e._st=e.st;e._sT=T}const age=T-(e._sT||0),mv=Math.hypot(e.vx,e.vy);
  let an='stance',i=cbStance(e),a=null;const toP=Math.atan2(B.p.y-e.y,B.p.x-e.x);
  if(e.stun>0){a=toP}
  else if(e.st==='attack'){an=o.D.w==='bow'?'cast':'swing';i=Math.min(3,Math.floor(age*12));a=toP}
  else if(e.st==='wind'){an=o.D.w==='bow'||o.D.w==='staff'?'cast':'swing';i=Math.min(1,Math.floor(age*6));a=toP}
  else if(e.st==='cast'||e.st==='fade'){an='cast';i=Math.min(3,Math.floor(age*9));a=toP}
  else if(mv>25){an='run';e._wk=(e._wk||0)+Math.min(.1,T-(e._lt||T))*(9+mv*.02);i=Math.floor(e._wk)%8;a=Math.atan2(e.vy,e.vx)}
  else a=toP;
  e._lt=T;const fl=e.flash>0;
  cbDraw(o,e,an,i,a,(mon?e.s/(e.d.s||e.s):CB_K*(1+(e.s-1)*.7))*(1+(e.hk>0?e.hk*1.4:0)),{alpha:(e.alpha==null?1:e.alpha)*(o.D.g?.8:1),aura:e.enr?(e.d.bul||'#ff3a5a'):e.elite?'#ffcf4a':(e.d.rim||null),tint:fl?(e.flash>.07?'#ffffff':'#e8fbff'):(o.D.tint||null),tintA:fl?(e.flash>.07?.8:.4):(o.D.tintA||0)});
  return true}
function drawPersonSpr(id,h,dirHint,hurt){const s=sprGet(id);if(!s)return false;
  const mv=Math.hypot(h.vx||0,h.vy||0);const dir=mv>25?dir4(h.vx,h.vy):dirHint;
  if(h.swT>0){drawSpr(s,h.x,h.y,SPK*.95/.95,'atk',Math.floor((1-h.swT/.28)*(s.t.atk[1])),dir,{})}
  else drawSpr(s,h.x,h.y,SPK,'walk',mv>25||h.walk?walkFr(h.walk||T*10):0,dir,{tint:hurt?'#ff6a5a':null,tintA:.55});return true}
/* story scenes, hub, growth: the same sprites, large. A person drawn at scale s stands about 76*s tall; a sprite is 49px. */
const STILL_K=1.55;
/*PORTRAITS*/
const PIMG={};
function hasPort(id){return !!(ASC.PORT&&ASC.PORT[id])}
function portImg(id){if(!hasPort(id))return null;let o=PIMG[id];
  if(!o){const im=new Image();o=PIMG[id]={im,c:null,d:null};im.onload=()=>{o.c=bustCanvas(im,0);o.d=bustCanvas(im,1)};im.src=ASC.PORT[id]}
  o.lu=performance.now();return o.c?o:null}
/* PHONE MEMORY: portraits, ally bodies and cast sheets are big pictures kept in memory once used. iPhone Safari
   closes the tab when pictures use too much memory, so anything not drawn for a while is let go (it reloads when needed). */
function memTrim(age){const now=performance.now(),old=o=>o&&now-(o.lu||0)>(age==null?90000:age),free=c=>{if(c){c.width=c.height=0}};let n=0;
  for(const k in PIMG){const o=PIMG[k];if(o.c&&old(o)){free(o.c);free(o.d);delete PIMG[k];n++}}
  for(const k in flbBody){const o=flbBody[k];if(o&&old(o)){free(o.c);free(o.red);delete flbBody[k];n++}}
  for(const k in CBS){const o=CBS[k];if(o.ok&&old(o)){for(const c in o.t)free(o.t[c]);delete CBS[k];n++}}
  return n}
function bustCanvas(im,dim){const n=im.naturalWidth||448,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.drawImage(im,0,0,n,n);
  x.globalCompositeOperation='destination-in';const gr=x.createLinearGradient(0,n*.8,0,n);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,n,n);
  if(dim){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(10,12,20,.5)';x.fillRect(0,0,n,n)}
  x.globalCompositeOperation='source-over';return c}
function preloadPorts(ids){for(const id of ids)if(id)portImg(id)}
function drawBust(id,x,boxTop,flip,dim,talk,two){const o=portImg(id);if(!o)return false;
  const sz=Math.min(two?W*.6:W*.7,boxTop*.66,620)*(dim?.93:1);const bob=talk?Math.sin(T*7)*sz*.004:Math.sin(T*1.6+x)*sz*.003;
  const bottom=boxTop+sz*.06;g.save();g.translate(x,bottom+bob);if(flip)g.scale(-1,1);
  if(!dim){g.globalAlpha=.35;g.drawImage(o.d,-sz/2+sz*.012,-sz+sz*.012,sz,sz);g.globalAlpha=1}
  g.drawImage(dim?o.d:o.c,-sz/2,-sz,sz,sz);g.restore();return true}
/* any painted portrait at a given spot: x = centre, bottom = where the bust ends, sz = its size. o: flip, dim, alpha, glow */
function drawPortAt(id,x,bottom,sz,o){const P0=portImg(id);if(!P0)return hasPort(id);o=o||{};g.save();if(o.alpha!=null)g.globalAlpha=o.alpha;g.translate(x,bottom);if(o.flip)g.scale(-1,1);
  if(!o.dim){const a0=g.globalAlpha;g.globalAlpha=a0*.35;g.drawImage(P0.d,-sz/2+sz*.012,-sz+sz*.012,sz,sz);g.globalAlpha=a0}
  g.drawImage(o.dim?P0.d:P0.c,-sz/2,-sz,sz,sz);g.restore();return true}
function drawStill(id,x,feetY,s,dir,o){const sp=sprGet(id);if(!sp)return false;o=o||{};const k=Math.min(s*STILL_K,o.kmax||99);if(o.boxTop)feetY=Math.min(feetY,o.boxTop+11*k);
  const bob=o.talk?(Math.floor(T*7)%2)*k:0;
  g.save();g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,feetY,15*k,4.5*k,0,0,6.283);g.fill();g.restore();
  drawSpr(sp,x,feetY+bob,k,o.an||'walk',o.fr||0,dir,{tint:o.dim?'#0d0a14':null,tintA:.42,alpha:o.alpha});return true}
/* Ren's body: Flare avatar art (ren.js), 8 directions, baked at final size. */
let renImg=null,renRed=null;
function renGet(){const R=ASC.REN;if(!R)return null;if(!renImg){renImg=new Image();renImg.src=R.d}return renImg.complete&&renImg.naturalWidth?renImg:null}
function renDir(a){return ((4+Math.round(a/(Math.PI/4)))%8+8)%8}
function drawRen(p,hurt){const im=renGet();if(!im)return false;const R=ASC.REN.fr,K=B.kc,S=K&&K.sw;let an,i,a=null;const mv=Math.hypot(p.vx,p.vy)>25,MN=p.mine; // mine.js: a pickaxe swing
  if(MN){an='swing';a=MN.a;i=MN.f}
  else if(S&&S.ph==='swing'){an='swing';if(S.big){a=S.ang;i=renSpinI()}else{a=S.a;i=Math.max(0,Math.min(renSwN()-1,Math.round(renSwFi(S))))}}
  else if(S){an='swing';a=S.a;i=renHoldI(S)}
  else if((p.castT>0||atkHeld&&!mv&&p.aimA!=null)&&R.shoot){an='shoot';a=p.aimA;p.rcT=(p.rcT||0)+1/60;i=p.rcT<.06?1:2}
  else if(mv){an='run';a=Math.atan2(p.vy,p.vx);i=Math.floor(T*15)%8}
  else{an='stance';const q=Math.floor(T*5)%6;i=q<4?q:6-q}
  if(a!=null)p.rdir=renDir(a);const d=p.rdir!=null?p.rdir:6,f=R[an][i][d];
  if(an!=='shoot')p.rcT=0;if(an==='shoot'&&d===0){const f2=R.shoot[i][4],k=REN_K;g.save();g.translate(p.x,0);g.scale(-1,1);g.translate(-p.x,0);g.drawImage(im,f2[0],f2[1],f2[2],f2[3],p.x+f2[4]*k,p.y+f2[5]*k,f2[2]*k,f2[3]*k);if(hurt&&renRed){g.globalAlpha=.55;g.drawImage(renRed,f2[0],f2[1],f2[2],f2[3],p.x+f2[4]*k,p.y+f2[5]*k,f2[2]*k,f2[3]*k)}g.restore();return true}
  const k=REN_K,dx=p.x+f[4]*k,dy=p.y+f[5]*k,w=f[2]*k,h=f[3]*k;
  if(MN)MN.pre(g);g.drawImage(im,f[0],f[1],f[2],f[3],dx,dy,w,h);if(MN)MN.post(g);
  if(hurt){if(!renRed){renRed=document.createElement('canvas');renRed.width=im.naturalWidth;renRed.height=im.naturalHeight;const c=renRed.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#ff5a4a';c.fillRect(0,0,renRed.width,renRed.height)}g.save();g.globalAlpha=.55;g.drawImage(renRed,f[0],f[1],f[2],f[3],dx,dy,w,h);g.restore()}
  return true}
let renDark=null;
function drawRenStill(x,feetY,s,dir,o){const im=renGet(),R=ASC.REN.fr;const k=Math.min(s*1.1,(o.kmax||99)*.84*STILL_K/Math.max(.001,STILL_K));if(o.boxTop)feetY=Math.min(feetY,o.boxTop+14*k);
  const d=[3,0,7,6][dir]!=null?[3,0,7,6][dir]:6;let an='stance',i;if(o.an==='cast'){an='shoot';i=Math.max(0,Math.min(3,Math.floor((o.fr||0)*4/6)))}else{const q=Math.floor(T*5)%6;i=q<4?q:6-q}
  const f=R[an][i][d],dx=x+f[4]*k,dy=feetY+f[5]*k,w=f[2]*k,h=f[3]*k;
  g.save();if(o.alpha!=null)g.globalAlpha=o.alpha;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,feetY,15*k,4.5*k,0,0,6.283);g.fill();g.drawImage(im,f[0],f[1],f[2],f[3],dx,dy,w,h);
  if(o.dim){if(!renDark){renDark=document.createElement('canvas');renDark.width=im.naturalWidth;renDark.height=im.naturalHeight;const c=renDark.getContext('2d');c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#0d0a14';c.fillRect(0,0,renDark.width,renDark.height)}g.globalAlpha=(o.alpha!=null?o.alpha:1)*.42;g.drawImage(renDark,f[0],f[1],f[2],f[3],dx,dy,w,h)}
  g.restore();return true}
function drawPlayer(){
  const p=B.p;
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(p.x,p.y,16,6,0,0,6.283);g.fill();
  if(asOn().ward&&!(B.awT>0)){g.strokeStyle='rgba(255,166,58,.5)';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y,24,9,0,0,6.283);g.stroke()}
  const s=sprGet('me'),hurt=p.hitT>0&&Math.floor(p.hitT*20)%2;
  const lft=kitLift();if(lft){g.save();g.translate(0,-lft)}try{
  if(B.heroDraw&&B.heroDraw(g,p,hurt))return; // Part 3's lead
  if(drawRen(p,hurt))return;
  if(s){const mv=Math.hypot(p.vx,p.vy)>25;let dir;
    if(p.castT>0&&p.aimA!=null)dir=dir4(Math.cos(p.aimA),Math.sin(p.aimA));else if(mv)dir=dir4(p.vx,p.vy);else dir=p.sdir!=null?p.sdir:2;p.sdir=dir;
    if(p.castT>0){p.cT=(p.cT||0)+1/60;drawSpr(s,p.x,p.y,SPK,'cast',p.cT<.1?3:4+(Math.floor(T*10)%2)*2,dir,{tint:hurt?'#ff5a4a':null,tintA:.55})}
    else{p.cT=0;drawSpr(s,p.x,p.y,SPK,'walk',mv?walkFr(p.walk):0,dir,{tint:hurt?'#ff5a4a':null,tintA:.55})}
    return}
  }finally{if(lft)g.restore()}
}
const hexCache={};
function hexA(h,a){if(!h||h[0]!=='#')return `rgba(255,90,60,${a})`;let c=hexCache[h];if(!c){let s=h.slice(1);if(s.length===3)s=s.split('').map(x=>x+x).join('');c=hexCache[h]=[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]}return `rgba(${c[0]},${c[1]},${c[2]},${a})`}

