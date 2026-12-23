/* ================= TRAILER =================
   A cinematic cut from real gameplay: a throwaway copy of the save, an autopilot, captions and letterbox.
   Nothing is saved while it runs; the real save is put back when it ends. */
let TR=null;
const TR_Q={name:'',area:'mine',tier:4,mission:'survive',time:9999,boss:null,tip:' ',
  waves:[[['bat',5]],[['bat',6],['spider',3]],[['wraith',6],['bat',8]],[['spider',10],['golem',1]],[['wraith',10],['bat',10]],[['spider',12],['ogre',1]],[['bat',14],['wraith',8]]]};
const TR_CUE=[
  [0,'card','Everyone in Kessel Reach is measured once.',''],
  [3.2,'card','At sixteen.',''],
  [5.4,'stamp','E-MINUS','Negligible.'],
  [8.6,'fight',0],
  [9.2,'cap','One mote. That is what the papers say.'],
  [13.4,'tier',1],[13.4,'cap','It did not stay one.'],
  [16.4,'tier',3],[16.6,'skill','volley'],[16.4,'cap','It kept counting.'],
  [19.6,'tier',5],[19.8,'skill','needle'],[21,'skill','skip'],
  [22.6,'quote','ama','That was not one mote.'],
  [25,'tier',6],[25.2,'skill','halo'],[25,'quote','varga','You threw two. Answer carefully.'],
  [27.6,'skill','starfall'],[27.4,'quote','isolde','You are not getting better. You are getting more.'],
  [30.4,'tier',8],[30.4,'cap','The Registry would like a word.'],
  [33.6,'domain'],
  [40.5,'end'],
  [48,'quit']];
function playTrailer(){
  if(TR)return;au.init();au.on();
  const real=P,c=JSON.parse(JSON.stringify(P||fresh('Ren')));
  Object.assign(c,{lv:40,tier:0,seenTut:1,pot:0});c.flags=Object.assign({},c.flags,{_seenWit:1});c.sk=c.sk||{};
  for(const k of ['skip','volley','needle','halo','starfall','thousand'])c.sk[k]=Math.max(c.sk[k]||1,4);
  TR={t:0,i:0,real,card:null,cap:null,quote:null,stamp:null,fade:1,mv:null,title:0,dom:0};
  P=c;setMode('trailer');au.music('tense');document.body.classList.add('trailer');show('trSkip',true);
}
function trEvent(e){
  const k=e[1];
  if(k==='card'){TR.card={a:e[2],b:e[3],t:0};au.sfx('tdrum')}
  else if(k==='stamp'){TR.card=null;TR.stamp={a:e[2],b:e[3],t:0};au.sfx('tslam')}
  else if(k==='fight'){TR.stamp=null;P.tier=0;startBattle(Object.assign({},TR_Q),()=>{},{});show('banner',false);B.banner=null;$('banner').style.opacity=0;au.music('battle');TR.fade=1}
  else if(k==='tier'){P.tier=e[2];au.sfx('rankup');if(B){B.shake=Math.max(B.shake,.5);B.fx.push({k:'ring',x:B.p.x,y:B.p.y-30,r:10,R:260,l:.5,m:.5,col:'#8fe9ff'})}TR.flash=1}
  else if(k==='skill'){try{useSkill(e[2])}catch(_){}}
  else if(k==='cap'){TR.cap={a:e[2],t:0};TR.quote=null}
  else if(k==='quote'){TR.quote={who:e[2],a:e[3],t:0};TR.cap=null}
  else if(k==='domain'){TR.cap=null;TR.quote=null;TR.dom=1;au.music('boss');au.sfx('trise');setTimeout(()=>{if(TR&&B){try{useSkill('thousand')}catch(_){}}},900)}
  else if(k==='end'){TR.title=0.001;au.sfx('tslam');TR.mv={x:0,y:0,m:0};atkHeld=false}
  else if(k==='quit')endTrailer();
}
function updTrailer(dt){
  TR.t+=dt;while(TR.i<TR_CUE.length&&TR.t>=TR_CUE[TR.i][0])trEvent(TR_CUE[TR.i++]);
  if(!TR)return;
  for(const o of [TR.card,TR.cap,TR.quote,TR.stamp])if(o)o.t+=dt;
  if(TR.flash)TR.flash=Math.max(0,TR.flash-dt*2.5);
  if(TR.title)TR.title+=dt;
  if(B&&mode==='battle'&&!TR.title){
    B.p.hp=B.p.max;B.susp=0;atkHeld=true;
    // autopilot: drift on a slow figure-eight around the middle, away from the thickest crowd
    const a=TR.t*.55,tx=AW/2+Math.sin(a)*260,ty=AH/2+Math.sin(a*2)*150;let dx=tx-B.p.x,dy=ty-B.p.y;
    for(const e of B.live){const ex=B.p.x-e.x,ey=B.p.y-e.y,d=Math.hypot(ex,ey);if(d<120&&d>1){dx+=ex/d*90;dy+=ey/d*90}}
    const m=Math.hypot(dx,dy);TR.mv=m<20?{x:0,y:0,m:0}:{x:dx/m*.8,y:dy/m*.8,m:.8};
    if(B.live.length<10&&B.spawnCd!=null)B.spawnCd=0;
  }
}
function drawTrailer(){
  const bar=Math.round(H*.11),cx=W/2;
  g.save();g.setTransform(DPR,0,0,DPR,0,0);
  if(mode==='trailer'){g.fillStyle='rgba(5,6,8,.86)';g.fillRect(0,0,W,H)}
  // letterbox
  g.fillStyle='#000';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);
  g.textAlign='center';g.textBaseline='middle';
  const fadeIO=(t,len)=>Math.min(1,t/.5)*Math.min(1,Math.max(0,(len-t)/.5));
  if(TR.card){const a=fadeIO(TR.card.t,3);g.globalAlpha=a;g.fillStyle='#efe6d4';g.font=`italic 400 ${Math.min(30,W*.065)}px "Cormorant Garamond",Georgia,serif`;wrapText(TR.card.a,cx,H*.47,Math.min(W*.84,560),36)}
  if(TR.stamp){const t=TR.stamp.t,k=t<.18?2.6-8.9*t:1,a=Math.min(1,(3.2-t)/.4);g.globalAlpha=Math.max(0,a);g.translate(cx,H*.45);g.rotate(-.12);g.scale(k,k);
    g.strokeStyle='#d9543c';g.lineWidth=4;const w=Math.min(W*.7,330);g.strokeRect(-w/2,-38,w,76);g.fillStyle='#d9543c';g.font=`700 ${Math.min(54,W*.12)}px "Barlow Condensed",Impact,sans-serif`;g.fillText(TR.stamp.a,0,2);
    g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#efe6d4';g.font=`italic ${Math.min(24,W*.055)}px "Cormorant Garamond",Georgia,serif`;g.globalAlpha=Math.max(0,a)*Math.min(1,Math.max(0,t-.6)/.4);g.fillText(TR.stamp.b,cx,H*.45+80)}
  const capY=H-bar/2;
  if(TR.cap){g.globalAlpha=fadeIO(TR.cap.t,3.2);g.fillStyle='#f3ead8';g.font=`600 ${Math.min(24,W*.055)}px "Barlow Condensed",sans-serif`;g.fillText(TR.cap.a.toUpperCase(),cx,capY)}
  if(TR.quote){const a=fadeIO(TR.quote.t,2.6);g.globalAlpha=a;g.fillStyle='#f3ead8';g.font=`italic ${Math.min(22,W*.05)}px "Cormorant Garamond",Georgia,serif`;g.fillText('"'+TR.quote.a+'"',cx,capY-8);
    g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(14,W*.035)}px "Barlow Condensed",sans-serif`;g.fillText('— '+(CAST[TR.quote.who]?fillN(CAST[TR.quote.who].name):'').toUpperCase(),cx,capY+18)}
  if(TR.dom&&!TR.title){const t=TR.t-33.6;if(t>0&&t<6.5){const a=Math.min(1,t/.4)*Math.min(1,(6.5-t)/.6);g.globalAlpha=a;
    g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(16,W*.04)}px "Barlow Condensed",sans-serif`;g.fillText('D O M A I N   E X P A N S I O N',cx,bar+34);
    g.fillStyle='#ffffff';g.font=`700 ${Math.min(36,W*.08)}px "Barlow Condensed",Impact,sans-serif`;g.fillText('UNMEASURED SKY',cx,bar+70)}}
  if(TR.flash){g.globalAlpha=TR.flash*.55;g.fillStyle='#d8f6ff';g.fillRect(0,bar,W,H-bar*2)}
  if(TR.fade>0){TR.fade=Math.max(0,TR.fade-.05);g.globalAlpha=TR.fade;g.fillStyle='#000';g.fillRect(0,0,W,H)}
  if(TR.title){const t=TR.title,a=Math.min(1,t/.35);g.globalAlpha=Math.min(1,t/.6);g.fillStyle='#000';g.fillRect(0,0,W,H);
    g.globalAlpha=a;g.fillStyle='#f3ead8';const sc=1+Math.max(0,.4-t)*.6;g.save();g.translate(cx,H*.44);g.scale(sc,sc);g.font=`700 ${Math.min(76,W*.17)}px "Barlow Condensed",Impact,sans-serif`;g.fillText('MEASURED',0,0);g.restore();
    g.globalAlpha=Math.min(1,Math.max(0,t-1.2)/.6);g.fillStyle='#b9b0a0';g.font=`italic ${Math.min(22,W*.05)}px "Cormorant Garamond",Georgia,serif`;g.fillText('Your papers say negligible.',cx,H*.44+58);
    g.globalAlpha=Math.min(1,Math.max(0,t-2.6)/.6);g.fillStyle='#8fe9ff';g.font=`600 ${Math.min(18,W*.042)}px "Barlow Condensed",sans-serif`;g.fillText('PROVE THEM RIGHT. OR DON\'T.',cx,H*.44+100)}
  g.restore();g.globalAlpha=1;
}
function endTrailer(){
  if(!TR)return;const real=TR.real;TR=null;atkHeld=false;joy.id=null;
  try{if(B&&B.S&&B.S.destroy)B.S.destroy()}catch(_){}
  B=null;P=real;document.body.classList.remove('trailer');show('trSkip',false);toTitle();
}
$('tTrl').addEventListener('click',()=>{au.init();au.sfx('select');playTrailer()});
$('trSkip').addEventListener('click',e=>{e.stopPropagation();endTrailer()});

/* ================= LOOP ================= */
let last=performance.now();
let tgFr=0;function loop(now){tgFr++;
  /* battery: menus and the title only need 30 frames a second (fights and story keep full speed) */
  if((mode==='hub'||mode==='title')&&now-last<30&&now>=last){requestAnimationFrame(loop);return}
  const raw=(now-last)/1000;const dt=Math.min(.05,raw);last=now;T+=dt;
  /* full detail always: the game never lowers quality on its own (Smooth mode in Settings is the player's choice only) */
  if(Q!==qTop()){Q=qTop();resize()}
  g.setTransform(DPR,0,0,DPR,0,0);
  g.fillStyle='#0e0f12';g.fillRect(0,0,W,H); // wipe every frame so an old frame can never show through
  try{
    if(mode==='title')drawTitle();
    else if(mode==='hub')drawHub();
    else if(mode==='scene'&&SC){updateScene(dt);drawScene()}
    else if(mode==='growth'&&GR){updateGrowth(dt);drawGrowth()}
    else if(mode==='cine'&&CN){updateCine(dt);drawCine()}
    else if(mode==='battle'&&B){updateBattle(dt);if(B)drawBattle()}
    if(mode==='trailer'&&TR)drawTitle();
    if(TR){updTrailer(dt);if(TR)drawTrailer()}
  }catch(e){if(warned++<8)console.error(e)}
  requestAnimationFrame(loop);
}
padSize();
toTitle();
requestAnimationFrame(loop);
ASC.eng={portImg,buzz,xpLast:()=>XPL,get SET(){return SET},bodyIcon,get P(){return P},get B(){return B},get SC(){return SC},get mode(){return mode},get T(){return T},CHAP,JOBS,CAST,BOSS,EN,ACTS,art,au,sheet,closeSheet,toast,esc,fillN,fmtT,chNum,chLbl,lgLbl,LGC,get P2I(){return P2I},startBattle,toHub,toTitle,save,refreshHub,gainXP,bark,hitEnemy,ring,puff,fxT,addNum,banner,atk,maxHp,gearLv,lookOf,drawStill,hexA,POT_MAX,NAS_MAX,AW,AH,isOpen:()=>!$('sheet').classList.contains('hide')};hk('ready');
ASC.dbg={memTrim,fresh,startGrowth,openBag,get P(){return P},camK:()=>camK(),spawn,openCache,adR,umOffer,gearDirty,useKit,kitPick,bark,hurt,asxMul,set P(v){P=v},get B(){return B},get SC(){return SC},get mode(){return mode},CHAP,JOBS,PITS,BOSS,CAST,dFloor,dMakeMods,bty,startChapter,startJob,startPit,toHub,gainXP,save,useSkill,win,compile,hitEnemy,kill,openUbers,ubFight,spawnPack,UBL,
  next:()=>{if(SC&&SC.wait==='line'){SC.typing=false;SC.shown=SC.full.length;tapScene()}else if(SC&&SC.wait==='card')$('card').click();else if(mode==='growth'&&GR){GR.ready=true;const d=GR.done;GR=null;d&&d()}else if(mode==='cine'&&CN)cineEnd()},trueRank,rmRun,rmSheet,rmOpen,cine:k=>{startCine(CINE[k]||k,()=>setMode('hub'))},cn:()=>CN&&{t:CN.t,ready:CN.ready}};
Object.assign(ASC.dbg,p2Dbg());
/* for the helper dev mode (js/dev.js, ?dev=1 only) and tools; no effect on play */
Object.assign(ASC.dbg,{playScript,flag,addFlags,chReq,askSteps,setMode,lose,MKW,mkLeft,ACTS});
})();


