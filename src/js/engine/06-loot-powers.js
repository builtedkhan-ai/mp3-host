/* ---- Loot 2.0: knack uniques and new bonuses (powers live here, text in loot.js KU) ---- */
function guOn(){return (B&&B.witness&&!B.seen)?{}:(GB().ku||{})}
function guS(){if(!B)return null;return B.gu||(B.gu={n:0,fm:0,gates:[],mv:0,sh:0})}
function guKit(){xuKit();const u=guOn(),S=guS(),p=B.p;if(!S)return;
  if(u.tide){const c=Math.round(p.max*.06);if(p.hp>c+1){p.hp-=c;addNum(p.x,p.y-70,'-'+c,'#9fd8ff')}}
  if(u.ferry&&S.fm>=10){S.fm=0;B.fmT=3;ring(p.x,p.y-30,'#ffd86a',110);addNum(p.x,p.y-90,ASC.loot.KU.ferry.n,'#ffd86a',1);au.sfx('coin')}
  if(u.gate){S.gates.push({x:p.x,y:p.y,t:0,l:4,hit:new Set()});fxT(p.x,p.y-20,'circle_05','#c9a25a',30,140,.5,.7,0);au.sfx('tele')}}
function guHitMul(e){const g=GB(),p=B.p;let m=1;if(g.cls&&dist(e,p)<170)m*=1+g.cls/100;if(g.eli&&(e.elite||e.boss))m*=1+g.eli/100;if(g.ovr&&p.hp>=p.max*.95)m*=1+g.ovr/100;if(e.wm>B.t)m*=1.25;return m*xuHitMul(e)*umHitMul(e)}
function guOnHit(e,dmg){if(B._dot||B._gu)return;xuOnHit(e,dmg);const u=guOn(),S=guS();if(!S)return;
  if(u.match){if(!(e.wm>B.t))fxT(e.x,e.y-e.r,'fire_01','#ff8a2a',30,70,.35,.8);e.wm=B.t+3}
  if(u.brine&&++S.n%4===0){B._gu=1;try{ring(e.x,e.y-e.r*.5,'#4fd2c2',110);puff(e.x,e.y-e.r,'#9ff0e6',12);fxT(e.x,e.y-e.r,'circle_05','#7fe8dc',30,160,.35,.8,0);for(const o of B.live.slice())if(o!==e&&o.hp>0&&dist(e,o)<110)hitEnemy(o,dmg*.6,angTo(e,o),50,false)}finally{B._gu=0}}}
function guOnKill(e){xuOnKill(e);const g=GB(),u=guOn(),S=guS(),p=B.p;if(!S)return;
  if(g.shld){S.sh=Math.min(p.max*.25,S.sh+p.max*g.shld/100)}
  if(u.ferry&&S.fm<10){S.fm++;if(S.fm===10){addNum(p.x,p.y-90,'10 coins ready','#ffd86a',1);au.sfx('coin')}}}
/* shield soaks damage first. Returns what is left. */
function guShield(dmg){dmg=xuShield(dmg);const S=guS();if(!S||!(S.sh>0))return dmg;const a=Math.min(S.sh,dmg);S.sh-=a;if(a>0){fxT(B.p.x,B.p.y-28,'circle_03','#9fe6ff',40,70,.25,.6,0)}return dmg-a}
function guHurt(dmg){xuHurt(dmg||0);const u=guOn(),p=B.p;if(u.coat&&Math.random()<.2&&p.hp>0){const ox=p.x,oy=p.y,n=nearest(p,400),a=n?angTo(n,p):rnd(0,6.283);
  p.x=clamp(p.x+Math.cos(a)*150,40,AW-40);p.y=clamp(p.y+Math.sin(a)*150,60,AH-30);p.inv=Math.max(p.inv||0,.5);
  ring(ox,oy-20,'#c9a25a',120);puff(ox,oy-20,'#e8d2a0',16);fxS('boom',ox,oy-20,{l:.45,sc:1,f0:3,a:.7});B._gu=1;try{rlHitAll(ox,oy,110,atk()*1.5,90,.3)}finally{B._gu=0}au.sfx('blink')}}
function guTick(dt){xuTick(dt);const S=guS();if(!S)return;const u=guOn(),p=B.p;
  if(B.fmT>0)B.fmT-=dt;
  for(let i=S.gates.length-1;i>=0;i--){const G=S.gates[i];G.t+=dt;for(const e of B.live)if(!G.hit.has(e)&&e.hp>0&&Math.hypot(e.x-G.x,e.y-G.y)<70+e.r){G.hit.add(e);e.stun=Math.max(e.stun||0,e.boss?.5:2);puff(e.x,e.y-e.r,'#e8d2a0',6)}if(G.t>=G.l)S.gates.splice(i,1)}
  if(u.match&&(S.bt=(S.bt||0)+dt)>=.5){S.bt=0;B._dot=1;try{for(const e of B.live)if(e.wm>B.t&&e.hp>0){hitEnemy(e,atk()*.18,0,.01,false);if(Math.random()<.4)fxT(e.x+rnd(-6,6),e.y-e.r,'flame_02','#ff7a2a',20,40,.4,.7,0,-40)}}finally{B._dot=0}}
  if(u.toll){const mv=B.mvIn>.3;if(mv)S.mv=Math.min(1.6,S.mv+dt);else if(S.mv>=.6){const pw=S.mv/1.6;ring(p.x,p.y-10,'#c9a25a',150+90*pw);fxS('crack',p.x,p.y+6,{l:.5,sc:1+pw*.6,sy:.6,a:.6});B.shake=Math.max(B.shake,.25+pw*.3);B.hitstop=Math.max(B.hitstop,.04);B._gu=1;try{rlHitAll(p.x,p.y,140+80*pw,atk()*(1.2+1.8*pw),110,.4)}finally{B._gu=0}au.sfx('slam');S.mv=0}else S.mv=0}}
function guDraw(){xuDraw();const S=B&&B.gu,p=B&&B.p;if(!S||!p)return;
  // toll gates: Cethiel's gold rune circle on the ground (downloaded art only)
  for(const G of S.gates){const a=Math.min(1,(G.l-G.t)*2)*.8;wT('light_01','#c9a25a',G.x,G.y,200,110,0,.3*a);wS('sigG',4,G.x,G.y,170,{sy:.56,rot:T*.4,al:.75*a});wR(G.x,G.y,72,40,'#e8c77a',.55*a)}
  // ward shield: Flare's shield ring in pale blue
  if(S.sh>0){const a=Math.min(.8,.3+S.sh/p.max);wS('wFlShield',wAt('wFlShield',T,1),p.x,p.y-28,84,{h:104,tint:'#9fe6ff',al:a});wT('light_01','#9fe6ff',p.x,p.y-28,90,110,0,.18*a)}
  if(S.mv>.2){const f=S.mv/1.6;wArc(p.x,p.y-2,26,26,-1.57,-1.57+6.283*f,'#e8c77a',.45+f*.5)}
  if(B.fmT>0){g.save();g.globalAlpha=.5+.3*Math.sin(T*10);g.fillStyle='#ffd86a';g.font='700 16px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('x2.5',p.x,p.y-82);g.restore()}}
/* ---- Unmeasured: the rarity above Mythical (text in loot.js UM). One power per item. State in B.um. ---- */
function umOn(){return (B&&B.witness&&!B.seen)?{}:(GB().um||{})}
function umS(){if(!B)return null;return B.um||(B.um={n:0,stk:0,tide:7,bl:6,blR:0,pil:[],cap:0,tn:0,roots:[],th:[],trail:[],tt:0,wet:0,mist:0,mcd:0,ecd:0,pend:0})}
/* a Masterwork item's power value is 1.2 (loot.bonus), else 1: every power below scales by it */
const umHue=(o)=>`hsl(${Math.round((T*140+(o||0))%360)},100%,78%)`;
function umSay(x,y,t){addNum(x,y,t,umHue(),1)}
function umHitMul(e){const U=umS();if(!U)return 1;const u=umOn(),real=!B._gu&&!B._dot&&!B._arc;let m=1;
  if(u.beyond&&U.stk)m*=1+.02*u.beyond*U.stk;
  if(u.root&&e._rt)m*=1+.35*u.root;
  if(u.culvert&&e._wet)m*=1+.25*u.culvert;
  if(u.rime&&e.rimeC&&real){e.rimeC=0;m*=4*u.rime;B.lcr=1;umSay(e.x,e.y-e.r*2-30,'Shatter ×'+(+(4*u.rime).toFixed(1)));puff(e.x,e.y-e.r,'#dff6ff',14);fxT(e.x,e.y-e.r,'star_09','#cfefff',130,40,.3,1,0);au.sfx('crit')}
  if(u.blank&&U.blR&&real){U.blR=0;U.bl=6;m*=6*u.blank;B.lcr=1;umSay(e.x,e.y-e.r*2-30,'UNWRITTEN ×'+(+(6*u.blank).toFixed(1)));fxT(e.x,e.y-e.r,'star_09','#ffffff',160,40,.35,1,0);ring(e.x,e.y-e.r,'#9ef3ff',110);B.flashS=Math.max(B.flashS||0,.12);B.flashC='#9ef3ff';B.hitstop=Math.max(B.hitstop,.08);au.sfx('crit')}
  return m}
function umOnHit(e,dmg){const U=umS();if(!U)return;const u=umOn(),p=B.p;U.n++;
  if(u.thorn&&++U.tn%5===0){const a0=angTo(p,e);for(let i=0;i<3&&U.th.length<12;i++)U.th.push({x:p.x,y:p.y-34,a:a0+(i-1)*.9,tg:e,t:0,m:u.thorn});au.sfx('orb')}
  if(u.rime&&e.hp>0&&!(e.rimeT>B.t)){e.rs=(e.rs||0)+1;if(e.rs>=10){e.rs=0;const d=(e.boss?.75:1.5)*u.rime;e.stun=Math.max(e.stun||0,d);e.rimeT=B.t+d;e.rimeC=1;puff(e.x,e.y-e.r,'#dff8ff',12);ring(e.x,e.y-e.r,'#aee4ff',e.r*2.4);umSay(e.x,e.y-e.r*2-30,'Frozen');au.sfx('halo')}}
  if(u.sky&&U.n%6===0){U.pil.push({x:e.x,y:e.y,t:0,l:.7});xuBurst(e.x,e.y,150,atk()*2.6*u.sky,'#9ef3ff',.4,80);B.shake=Math.max(B.shake,.3);B.hitstop=Math.max(B.hitstop,.05);umSay(e.x,e.y-e.r*2-30,'Open Sky');au.sfx('halo')}
  if(u.hands&&e.hp>0&&Math.random()<.25*u.hands){xuHit(e,dmg*.7,null,30);fxT(e.x,e.y-e.r,'scratch_01','#cfffff',70,90,.25,1);}}
function umOnKill(e){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  if(u.beyond&&U.stk<25){U.stk++;if(U.stk%5===0)umSay(p.x,p.y-100,'Beyond '+U.stk+'/25');}
  if(u.beyond&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.01*u.beyond);
  if(u.clear&&B.kc&&B.kc.cd>0)B.kc.cd=Math.max(0,B.kc.cd-.6*u.clear);
  if(u.echo&&!(U.ecd>0)&&B.skId)U.pend=1}
/* Ren's mote landed (spells.js api.mote and the Tether beam) */
function umMote(e){const U=umS();if(!U||!e)return;const u=umOn();if(!u.root)return;
  for(const z of U.roots)if(Math.hypot(e.x-z.x,(e.y-z.y)*1.6)<60){z.t=Math.min(z.t,.4);return}
  U.roots.push({x:e.x,y:e.y,t:0,l:3,r:78,m:u.root});if(U.roots.length>5)U.roots.shift();puff(e.x,e.y,'#8aa84a',5)}
/* movement: 20% faster on your own canal water (engine/13 reads it) */
function umSpd(){const U=B&&B.um;return U&&U.wet?1+.2*U.wet:1}
/* the craft-only powers that live over time: roots, the water trail, mist, thorns, echoes and Night Shift dodges */
function umTickCraft(dt){const U=umS(),u=umOn(),p=B.p;
  for(let i=U.roots.length-1;i>=0;i--){const z=U.roots[i];z.t+=dt;if(z.t>z.l)U.roots.splice(i,1)}
  if(u.culvert){U.tt-=dt;if(B.mvIn>.3&&U.tt<=0){U.tt=.1;U.trail.push({x:p.x,y:p.y+4,t:0});if(U.trail.length>40)U.trail.shift()}}
  for(let i=U.trail.length-1;i>=0;i--){U.trail[i].t+=dt;if(U.trail[i].t>3.2)U.trail.splice(i,1)}
  U.wet=u.culvert&&U.trail.some(q=>q.t>.45&&Math.hypot(p.x-q.x,(p.y-q.y)*1.4)<40)?u.culvert:0;
  if(u.root||u.culvert)for(const e of B.live){e._rt=0;e._wet=0;if(e.hp<=0)continue;
    for(const z of U.roots)if(Math.hypot(e.x-z.x,(e.y-z.y)*1.6)<z.r+e.r*.5){e._rt=1;e.rt=.12;break}
    for(const q of U.trail)if(Math.hypot(e.x-q.x,(e.y-q.y)*1.4)<30+e.r){e._wet=1;break}}
  if(U.mcd>0)U.mcd-=dt;if(U.mist>0)U.mist-=dt;
  if(u.mist&&p.hp>0&&p.hp<p.max*.4&&!(U.mcd>0)){U.mcd=20;U.mist=2;p.inv=Math.max(p.inv||0,2);xuBurst(p.x,p.y,180,atk()*3*u.mist,'#d8e6f0',0,220);umSay(p.x,p.y-100,'Mist');puff(p.x,p.y-30,'#cfdde8',24);au.sfx('blink')}
  for(let i=U.th.length-1;i>=0;i--){const q=U.th[i];q.t+=dt;if(!q.tg||q.tg.hp<=0)q.tg=nearest(q,420);
    if(q.tg){const want=Math.atan2(q.tg.y-q.tg.r*.6-q.y,q.tg.x-q.x);let df=want-q.a;while(df>Math.PI)df-=6.283;while(df<-Math.PI)df+=6.283;q.a+=clamp(df,-(9+q.t*30)*dt,(9+q.t*30)*dt)}
    q.x+=Math.cos(q.a)*560*dt;q.y+=Math.sin(q.a)*560*dt;
    if(q.tg&&Math.hypot(q.tg.x-q.x,q.tg.y-q.tg.r*.6-q.y)<q.tg.r+22){xuHit(q.tg,atk()*.9*q.m,q.a,30);puff(q.x,q.y,'#a8c060',5);U.th.splice(i,1)}else if(q.t>1.6)U.th.splice(i,1)}
  if(u.night){
    for(const e of B.live){if(e.st==='wind'){if(!e._nw){e._nw=1;e.t+=.4*u.night}}else e._nw=0}
    for(const t of B.tele){if(!t.dmg||t._dg)continue;const inT=t.k==='circle'?Math.hypot(p.x-t.x,p.y-t.y)<t.r+8:segDist(p.x,p.y-10,t.x,t.y,t.x+Math.cos(t.a)*t.len,t.y+Math.sin(t.a)*t.len)<t.w/2+8;
      if(!t.fired){if(inT)t._in=1}else{t._dg=1;if(t._in&&!inT&&B.kc&&B.kc.cd>0){B.kc.cd=Math.max(0,B.kc.cd-u.night);addNum(p.x,p.y-90,'Dodged','#bfa8ff',1)}}}}
  if(U.ecd>0)U.ecd-=dt;
  if(U.pend){U.pend=0;if(u.echo&&!(U.ecd>0)&&B.S&&B.S.echoId&&B.skId){let ok=false;try{ok=B.S.echoId(B.skId,.6*u.echo)}catch(err){console.warn(err)}
    if(ok){U.ecd=3;umSay(p.x,p.y-100,'Echo');ring(p.x,p.y-30,'#9ef3ff',90);ring(p.x,p.y-30,'#ffd6fb',130)}}}}
/* ground layer, under everyone: roots and canal water (engine/14 calls it before the entities) */
const UMI={bramble:new Image(),thorn:new Image()};UMI.bramble.src="@asset:img/kiln/bramble.webp";UMI.thorn.src="@asset:img/kiln/thorn.webp";
function umUnder(){const U=B&&B.um;if(!U)return;
  for(const q of U.trail){const a=Math.min(1,q.t*6)*Math.min(1,(3.2-q.t)*1.4);wT('scorch_03','#1f7d86',q.x,q.y,74,40,(q.x*.07)%6.28,.55*a,null);wT('circle_05','#6fd8d0',q.x,q.y,60,32,0,.22*a)}
  for(const q of U.trail)if((q.t*1.3+q.x*.01)%1<.3){const k=((q.t*1.3+q.x*.01)%1)/.3;wR(q.x,q.y,8+k*26,4+k*13,'#bff6ee',.4*(1-k))}
  for(const z of U.roots){const a=Math.min(1,z.t*5)*Math.min(1,(z.l-z.t)*2.5),grow=.6+.4*Math.min(1,z.t*5);
    wT('light_01','#7aa040',z.x,z.y,z.r*2.4,z.r*1.3,0,.28*a);
    if(UMI.bramble.complete&&UMI.bramble.naturalWidth){const w=z.r*2.15*grow,h=w*.4;g.save();g.globalAlpha=.95*a;g.drawImage(UMI.bramble,z.x-w/2,z.y-h*.6,w,h);g.restore()}}}
function umDrawCraft(){const U=B.um,p=B.p,u=umOn();
  for(const q of U.th){if(!(UMI.thorn.complete&&UMI.thorn.naturalWidth))break;g.save();g.translate(q.x,q.y);g.rotate(q.a+.66);g.drawImage(UMI.thorn,-16,-6,32,12);g.restore();
    wB('trace_06','#9fc04a',q.x-Math.cos(q.a)*30,q.y-Math.sin(q.a)*30,q.x,q.y,7,.5)}
  if(u.rime)for(const e of B.live)if(e.hp>0){if(e.rimeT>B.t){const a=Math.min(1,(e.rimeT-B.t)*3);wS('wFlIce',((e.ph||0)*7|0)%3,e.x,e.y-e.r*.55,e.r*2.6,{al:.8*a,blend:null})}else if(e.rs>0)wArc(e.x,e.y,e.r*1.25,e.r*.5,-1.57,-1.57+6.283*e.rs/10,'#aee4ff',.75)}
  if(U.mist>0){const a=Math.min(1,U.mist*2,(2-U.mist)*5+.3);for(let i=0;i<5;i++){const an=T*1.6+i*1.256;wT(i%2?'smoke_07':'smoke_04','#dfeaf4',p.x+Math.cos(an)*24,p.y-32+Math.sin(an*1.3)*18,96,96,an,.55*a,null)}wT('light_01','#cfe4ff',p.x,p.y-30,150,160,0,.3*a)}}
function umTick(dt){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  umTickCraft(dt);
  for(let i=U.pil.length-1;i>=0;i--){U.pil[i].t+=dt;if(U.pil[i].t>U.pil[i].l)U.pil.splice(i,1)}
  if(U.cap>0)U.cap-=dt;
  if(u.blank&&!U.blR&&(U.bl-=dt)<=0){U.blR=1;ring(p.x,p.y-30,'#9ef3ff',60)}
  if(u.tide&&p.hp>0&&(U.tide-=dt)<=0){U.tide=7;xuBurst(p.x,p.y,230,atk()*2.2*u.tide,'#9ef3ff',.3,320);U.pil.push({x:p.x,y:p.y,t:0,l:.8,w:1});B.shake=Math.max(B.shake,.3);umSay(p.x,p.y-100,'Free Tide');au.sfx('slam')}}
function umCap(dmg){const u=umOn(),p=B.p;if(!u.tithe)return dmg;const c=Math.max(1,Math.round(p.max*.18/u.tithe));if(dmg<=c)return dmg;const U=umS();if(U&&!(U.cap>0)){U.cap=.6;umSay(p.x,p.y-100,'Tithe refused');ring(p.x,p.y-30,'#9ef3ff',80)}return c}
function umDraw(){const U=B&&B.um,p=B&&B.p;if(!U||!p)return;const u=umOn(),H=ASC.wfx.hue;umDrawCraft();g.save();
  // pillars of light in every colour: Kenney light and streak textures, Cethiel's shock ring for the wave
  for(const q of U.pil){const k=q.t/q.l,a=1-k;
    if(q.w){wS('shock',2+k*8,q.x,q.y,(40+230*k)*2.3,{sy:.55,al:a*.9,tint:H(T,0)});wS('shock',2+k*8,q.x,q.y,(20+200*k)*2.3,{sy:.55,al:a*.6,tint:H(T,120)});continue}
    const w=34*(1-k*.6);wT('light_03',H(T,0),q.x,q.y-350,w*3,720,0,a*.9);wT('trace_07','#ffffff',q.x,q.y-350,w*.9,720,0,a*.8);wT('light_03',H(T,180),q.x+w*.4,q.y-350,w*1.6,720,0,a*.5);
    wT('light_01',H(T,60),q.x,q.y,w*6,w*2.2,0,a*.7);wT('star_08','#ffffff',q.x,q.y-10,w*3,w*3,T*2,a*.8)}
  // small counters over Ren
  const tags=[];if(u.beyond&&U.stk)tags.push('∞'+U.stk);if(u.blank&&U.blR)tags.push('×6 READY');
  if(tags.length){g.globalAlpha=.9;g.font='700 14px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const t=tags.join('  ');g.strokeText(t,p.x,p.y-118);g.fillStyle=umHue();g.fillText(t,p.x,p.y-118)}
  g.restore()}
/* ---- Loot 3.0: late uniques, late Mythicals, set powers and new aspects (text in loot.js KU3/RELIC3/SETS/ASP). State in B.xu. ---- */
function xuS(){if(!B)return null;return B.xu||(B.xu={n:0,cn:0,arm:0,sn:0,kl:0,led:0,ledT:0,hw:0,nm:0,hk:[],tg:null,still:0,lx:0,ly:0,walk:0,st3:0,hunt:0,soup:0,wt:0,wy:0,wyT:0,fistCd:2,fist:0,echo:[],hb:0,hbT:0,lpT:0,lpN:0,sk:[],cn4:0,ping:6,lash:5,store:0,brCd:0,door:5,dk:0,fs:0,bolts:[],nine:0,sc:0,beam:null,heart:0,lightT:0,flr:0,irK:0,gun:8,pools:[],orb:0,und:7,brimT:0,brim:0,rv:0,motes:[],fx:[]})}
function xuSet(k){const s=GB().set;return s?(s[k]||0):0}
function xuNear(r){const p=B.p;let n=0;for(const e of B.live)if(e.hp>0&&dist(e,p)<r)n++;return n}
function xuBurst(x,y,r,dmg,col,stun,kb){B._gu=1;try{rlHitAll(x,y,r,dmg,kb==null?120:kb,stun||0)}finally{B._gu=0}B.rl&&B.rl.waves.push({x,y,t:0,l:.45,r,col,k:'slam'});ring(x,y-10,col,r);puff(x,y-16,col,14)}
function xuHit(e,dmg,a,kb){B._gu=1;try{hitEnemy(e,dmg,a==null?angTo(B.p,e):a,kb==null?40:kb,false)}finally{B._gu=0}}
/* damage multiplier (called from guHitMul). Charges are only used up by real hits, not by procs. */
function xuHitMul(e){const X=xuS();if(!X)return 1;const u=guOn(),as=asOn(),p=B.p,real=!B._gu&&!B._dot&&!B._arc;let m=1;
  if(u.third)m*=1+.4*Math.max(0,e.hp/e.max);
  if(u.spy&&dist(e,p)>300)m*=1.35;
  if(u.tether&&X.tg===e)m*=1.3;
  if(u.lure&&Math.hypot(e.x-p.x,e.y-p.y+90)<170)m*=1.2;
  if(e.snd>B.t)m*=1.2;
  if(u.hiwat)m*=1+.03*X.hw;
  if(u.names)m*=1+.03*Math.min(10,Math.floor(X.nm/10));
  if(X.hk.length)m*=1+.1*X.hk.length;
  if(u.weight)m*=1+.02*X.wt;
  if(X.ledT>0)m*=1.25;
  if(X.lpT>0)m*=1+.04*X.lpN;
  if(X.lightT>0)m*=2;
  if(e.flr>B.t)m*=1.3;
  for(const q of X.pools)if(Math.hypot(e.x-q.x,(e.y-q.y)*1.4)<q.r+e.r){m*=1.3;break}
  if(as.mote&&!e._mt){m*=2.5;if(real)e._mt=1}
  if(as.heavy&&(e.stun>0||e.frz>B.t))m*=1.6;
  if(as.crowd)m*=1+.06*Math.min(8,xuNear(250));
  if(as.giver&&p.hp>=p.max*.99)m*=1.25;
  if(X.brim>0){m*=2;if(real)X.brim--}
  if(u.stair&&X.st3>0){m*=2.5;if(real){X.st3--;fxT(e.x,e.y-e.r,'star_08','#e8d2a0',40,80,.3,.9)}}
  if(u.council&&X.cn4>=4&&real){m*=4;X.cn4=0;X.sk=[];fxS('xcut',e.x,e.y-e.r,{l:.35,sc:.9,a:.85});ring(e.x,e.y-e.r,'#ffd86a',120);addNum(e.x,e.y-e.r*2-30,'x4','#ffd86a',1);au.sfx('rankup')}
  if(u.hunt&&X.hunt>=3&&real){X.hunt=0;const ox=p.x,oy=p.y,a=angTo(e,p);p.x=clamp(e.x+Math.cos(a)*(e.r+26),40,AW-40);p.y=clamp(e.y+Math.sin(a)*(e.r+16),60,AH-30);p.inv=Math.max(p.inv||0,.3);m*=2;puff(ox,oy-20,'#c9a25a',10);fxT(e.x,e.y-e.r,'scratch_01','#ffd0a0',90,110,.3,1);au.sfx('blink')}
  return m}
/* damage taken multiplier (from kitTaken) */
function xuTaken(){const X=xuS();if(!X)return 1;const u=guOn(),as=asOn();let m=1;
  if(u.chainb)m*=.85;
  if(u.ballast&&X.still>=1)m*=.7;
  if(u.names)m*=1-.03*Math.min(10,Math.floor(X.nm/10));
  if(u.weight)m*=1+.01*X.wt;
  if(u.wyrm)m*=1-.05*X.wy;
  if(as.iron)m*=1-.05*Math.min(5,xuNear(220));
  return Math.max(.45,m)}
/* the Hollow Heart's light shield soaks first */
function xuShield(dmg){const X=xuS();if(!X)return dmg;X.hbT=4;if(!(X.hb>0))return dmg;const a=Math.min(X.hb,dmg);X.hb-=a;fxT(B.p.x,B.p.y-28,'circle_03','#e8e4ff',44,76,.25,.6,0);return dmg-a}
function xuOnHit(e,dmg){const X=xuS();if(!X||B._dot||B._gu)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,cr=!!B.lcr;X.n++;umOnHit(e,dmg);
  if(u.gavel&&X.n%4===0&&e.hp>0){xuHit(e,dmg*.8,null,60);if(!e.boss)e.stun=Math.max(e.stun||0,1);fxS('crack',e.x,e.y,{l:.4,sc:.6,sy:.6,a:.6});addNum(e.x,e.y-e.r*2-24,'Ruling','#c9a25a',1);au.sfx('slam')}
  if(u.crack&&cr){if(e.crk&&e.hp>0){e.crk=0;xuBurst(e.x,e.y,120,dmg*2,'#dff6ff',.3);fxS('boom',e.x,e.y-e.r,{l:.4,sc:.8,f0:3,a:.6});au.sfx('crit')}else e.crk=1}
  if(u.deepeye&&cr)e.dmk=1;
  if(u.tether&&(!X.tg||X.tg.hp<=0)&&e.hp>0){X.tg=e}
  if(u.tether&&X.tg===e)e.slw=Math.max(e.slw||0,.6);
  if(u.ballast&&X.still>=1&&!e.boss){const a=angTo(p,e);e.vx+=Math.cos(a)*260;e.vy+=Math.sin(a)*260}
  if(u.arm&&++X.arm%6===0){let far=null,fd=0;for(const o of B.live)if(o.hp>0&&!o.boss){const d=dist(o,p);if(d>fd&&d<520){fd=d;far=o}}if(far){const a=angTo(p,far);fxBolt(p.x,p.y-26,far.x,far.y-far.r,'#c9a25a',.25);far.x=clamp(p.x+Math.cos(a)*70,40,AW-40);far.y=clamp(p.y+Math.sin(a)*50,60,AH-30);far.stun=Math.max(far.stun||0,1.2);puff(far.x,far.y-far.r,'#e8d2a0',10);au.sfx('tele')}}
  if(u.snap){if(!e.boss){const a=angTo(e,p);e.x+=Math.cos(a)*8;e.y+=Math.sin(a)*8}e.snN=(e.snN||0)+1;if(e.snN>=6&&e.hp>0){e.snN=0;xuHit(e,dmg*2,null,90);if(!e.boss)e.stun=Math.max(e.stun||0,1);fxS('zap',e.x,e.y-e.r,{l:.3,sc:.5,f0:3,a:.7});addNum(e.x,e.y-e.r*2-24,'Snap','#9fe6ff',1)}}
  if(u.siege&&++X.sn%5===0){xuBurst(e.x,e.y,110,dmg*1.4,'#ffb35a',0,220);fxS('boom',e.x,e.y-e.r,{l:.45,sc:1,f0:3,a:.7});B.shake=Math.max(B.shake,.2);au.sfx('explode')}
  if(u.fist&&X.fist&&e.hp>=0){X.fist=0;X.fistCd=8;xuBurst(e.x,e.y,150,atk()*3,'#fff4c0',1);fxT(e.x,e.y-80,'light_01','#fff4c0',80,260,.5,.9,0);fxS('crack',e.x,e.y+4,{l:.7,sc:1.4,sy:.6,fo:.5,a:.6});B.shake=Math.max(B.shake,.45);B.hitstop=Math.max(B.hitstop,.06);au.sfx('tslam')}
  if(u.took&&X.echo.length<30)X.echo.push({e,d:dmg*.35,t:.25,x:p.x-20,y:p.y});
  if(xuSet('gold')>=4&&cr&&e.hp>0){e.gw=(e.gw||0)+1;if(e.gw>=7){e.gw=0;xuHit(e,dmg*2,null,60);ring(e.x,e.y-e.r,'#ffd86a',100);addNum(e.x,e.y-e.r*2-30,'Weighed','#ffd86a',1);p.hp=Math.min(p.max,p.hp+p.max*.03);au.sfx('coin')}}
  if(on.nine&&++X.nine%9===0&&e.hp>0){xuHit(e,e.max*(e.boss?.003:.04),null,30);fxT(e.x,e.y-e.r*1.6,'star_09','#ff4f7b',50,120,.35,1,0);addNum(e.x,e.y-e.r*2-34,'IX','#ff4f7b',1)}
  if(on.scale&&!X.beam){X.sc++;if(X.sc>=20){X.sc=0;let big=null;for(const o of B.live)if(o.hp>0&&(!big||o.hp>big.hp))big=o;if(big){X.beam={x:big.x,y:big.y,t:.5};xuHit(big,atk()*15,-1.57,20);big.stun=Math.max(big.stun||0,big.boss?.4:1);fxT(big.x,big.y-200,'light_01','#ff9fc0',60,360,.5,1,0);B.flashS=Math.max(B.flashS||0,.15);B.flashC='#ff4f7b';B.shake=Math.max(B.shake,.5);au.sfx('bolt')}}}
  if(as.rivet&&++X.rv%6===0){const a=angTo(p,e);B._gu=1;try{for(const o of B.live.slice()){if(o===e||o.hp<=0)continue;const dx=o.x-e.x,dy=o.y-e.y,al=dx*Math.cos(a)+dy*Math.sin(a),pe=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(al>0&&al<420&&pe<o.r+22)hitEnemy(o,dmg*1.5,a,60,false)}}finally{B._gu=0}fxBolt(e.x,e.y-e.r,e.x+Math.cos(a)*420,e.y-e.r+Math.sin(a)*420,'#ffb35a',.2)}
  if(as.linked){const o=nearest(e,180,e);if(o){fxBolt(e.x,e.y-e.r,o.x,o.y-o.r,'#c8c4bc',.15);xuHit(o,dmg*.4,null,10);rlC('linked')}}}
function xuOnKill(e){const X=xuS();if(!X)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,heal=f=>{if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*f)};umOnKill(e);
  if(u.ledger&&++X.led>=12){X.led=0;X.ledT=8;addNum(p.x,p.y-90,'+25% damage','#c9a25a',1);ring(p.x,p.y-30,'#c9a25a',100);au.sfx('rankup')}
  if(u.names){X.nm++;if(X.nm%10===0&&X.nm<=100)addNum(p.x,p.y-90,(X.nm/10)+' of 10','#e8d2a0',1)}
  if(u.hook&&e.elite){X.hk.push(B.t+20);if(X.hk.length>5)X.hk.shift();addNum(p.x,p.y-90,'Stolen x'+X.hk.length,'#ffd86a',1);au.sfx('coin')}
  if(u.drinker){if(p.hp>=p.max*.99){const S=guS();if(S)S.sh=Math.min(p.max*.2,S.sh+p.max*.03)}else heal(.02)}
  if(u.weight&&X.wt<15){X.wt++;if(X.wt===15)addNum(p.x,p.y-90,'Full weight','#ffd86a',1)}
  if(u.ladle&&++X.soup>=10){X.soup=0;heal(B.helper?.18:.12);addNum(p.x,p.y-90,'Soup!','#a8e8a0',1);puff(p.x,p.y-20,'#e8d2a0',16);au.sfx('heal')}
  if(u.deepeye&&e.dmk){for(let i=0;i<3;i++)X.motes.push({x:e.x,y:e.y-e.r,vx:rnd(-200,200),vy:rnd(-260,-80),t:0,tg:null})}
  if(on.forty){X.fs++;if(X.fs>=40){X.fs=0;const ts=B.live.filter(o=>o.hp>0);for(let i=0;i<40;i++)X.bolts.push({x:p.x,y:p.y-30,vx:Math.cos(i*.157)*420,vy:Math.sin(i*.157)*420,t:0,tg:ts.length?ts[i%ts.length]:null});addNum(p.x,p.y-100,'40 sparks','#ffd86a',1);B.flashS=Math.max(B.flashS||0,.12);B.flashC='#ffd86a';au.sfx('rankup')}}
  if(on.door)X.dk++;
  if(xuSet('ironrow')>=4&&++X.irK>=15){X.irK=0;const D=rlDps();B._gu=1;try{for(const o of B.live.slice())if(o.hp>0){o.stun=Math.max(o.stun||0,o.boss?.4:1.5);hitEnemy(o,atk()*2,angTo(p,o),0,false);fxBolt(clamp(o.x+rnd(-200,200),0,AW),AH,o.x,o.y-o.r,'#c8c4bc',.3)}}finally{B._gu=0}addNum(p.x,p.y-110,'Iron Row!','#e8d2a0',1);B.shake=Math.max(B.shake,.4);au.sfx('slam')}
  if(as.giver)heal(.01)}
function xuOnCast(){const X=xuS();if(!X)return;const u=guOn(),on=rlOn(),as=asOn(),p=B.p,id=B.skId||'?';
  X.brimT=0;
  if(u.council&&X.cn4<4){if(X.sk.indexOf(id)<0){X.sk.push(id);X.cn4=X.sk.length;if(X.cn4>=4){addNum(p.x,p.y-90,'Chain full','#ffd86a',1);au.sfx('coin')}}else{X.sk=[id];X.cn4=1}}
  if(on.flare&&++X.flr%3===0){let far=null,fd=0;for(const o of B.live)if(o.hp>0){const d=dist(o,p);if(d>fd){fd=d;far=o}}if(far){fxBolt(p.x,p.y-30,far.x,far.y-far.r,'#ff9fc0',.35);for(const o of B.live)if(o.hp>0&&dist(o,far)<170)o.flr=B.t+5;xuBurst(far.x,far.y,170,rlDps()*.8,'#ff9fc0',0);au.sfx('bolt')}}}
function xuKit(){const X=xuS();if(!X)return;const u=guOn(),p=B.p,K=B.kc;
  if(u.ninth&&K&&Math.random()<.35){K.cd=Math.min(K.cd,.4);addNum(p.x,p.y-90,'Ready again','#c9a25a',1)}
  if(u.wick){for(const e of B.live)if(e.hp>0&&dist(e,p)<300){e.brn=4;e.wk=1}ring(p.x,p.y-20,'#ff8a3a',300);fxT(p.x,p.y-20,'fire_01','#ff8a3a',60,300,.6,.7)}
  if(u.lampeat){let n=0;for(const e of B.live)if(e.hp>0&&dist(e,p)<340){n++;if(!e.boss){const a=angTo(e,p),d=dist(e,p);e.x+=Math.cos(a)*Math.max(0,d-70)*.8;e.y+=Math.sin(a)*Math.max(0,d-70)*.8}}X.lpN=Math.min(10,n);X.lpT=6;fxS('vort',p.x,p.y,{l:.8,sc:1.2,sy:.6,vr:-6,f0:2,a:.5});if(n)addNum(p.x,p.y-90,'+'+X.lpN*4+'%','#d0a0ff',1)}
  if(xuSet('diver')>=4)X.pools.push({x:p.x,y:p.y,t:0,l:5,r:130})}
function xuHurt(dmg){const X=xuS();if(!X)return;const u=guOn(),on=rlOn(),p=B.p;
  if(u.chainb)X.store+=dmg;
  if(u.hiwat&&X.hw<10)X.hw++;
  if(u.wyrm){X.wy=Math.min(6,X.wy+1);X.wyT=2}
  if(on.heart&&p.hp<=0&&!(X.heart>0)){X.heart=60;X.lightT=4;p.hp=Math.round(p.max*.4);p.inv=4;B.flashS=.4;B.flashC='#e8e4ff';ring(p.x,p.y-30,'#e8e4ff',220);fxT(p.x,p.y-40,'light_01','#ffffff',80,320,.8,.9,0);addNum(p.x,p.y-110,ASC.loot.RELIC.heart.n,'#ff4f7b',1);au.sfx('rankup')}
  if(u.breach&&p.hp>0&&p.hp<p.max*.4&&!(X.brCd>0)){X.brCd=20;p.hp=Math.min(p.max,p.hp+p.max*.15);B._gu=1;try{rlHitAll(p.x,p.y,220,rlDps()*.6,320,.6)}finally{B._gu=0}B.rl&&B.rl.waves.push({x:p.x,y:p.y,t:0,l:.6,r:230,col:'#4fd2c2',k:'slam'});puff(p.x,p.y-10,'#9ff0e6',24);addNum(p.x,p.y-90,'Breach!','#9ff0e6',1);au.sfx('slam')}}
function xuTick(dt){const X=xuS();if(!X||B.ended)return;const u=guOn(),as=asOn(),on=rlOn(),p=B.p,D=rlDps(),mv=B.mvIn>.3;umTick(dt);
  if(X.ledT>0)X.ledT-=dt;if(X.lpT>0)X.lpT-=dt;if(X.lightT>0)X.lightT-=dt;if(X.heart>0)X.heart-=dt;if(X.brCd>0)X.brCd-=dt;
  while(X.hk.length&&X.hk[0]<B.t)X.hk.shift();
  // standing still / walking / running
  if(mv){X.still=0;X.walk+=dt;if(u.hunt)X.hunt=Math.min(3,X.hunt+dt)}else{X.still+=dt;X.walk=0}
  if(u.stair&&X.walk>=5&&X.st3<=0){X.st3=3;X.walk=0;addNum(p.x,p.y-90,'Step 912','#e8d2a0',1);au.sfx('orb')}
  if(u.sound&&(X.ping-=dt)<=0){X.ping=6;B.rl&&B.rl.waves.push({x:p.x,y:p.y,t:0,l:.9,r:420,col:'#9fe6ff',k:'storm'});for(const e of B.live)if(e.hp>0&&dist(e,p)<420)e.snd=B.t+4;au.sfx('tele')}
  if(u.chainb&&(X.lash-=dt)<=0){X.lash=5;if(X.store>0){const t=nearest(p,520);if(t){fxBolt(p.x,p.y-26,t.x,t.y-t.r,'#c8c4bc',.3);xuHit(t,X.store*3,null,90);au.sfx('slam')}X.store=0}}
  if(u.wyrm&&X.wy>0&&(X.wyT-=dt)<=0){X.wy--;X.wyT=2}
  if(u.hiwat&&p.hp>=p.max*.99)X.hw=Math.max(0,X.hw-dt*2);
  if(u.lure)for(const e of B.live)if(e.hp>0&&!e.boss){const d=dist(e,p);if(d>60&&d<500){const a=angTo(e,p);e.x+=Math.cos(a)*28*dt;e.y+=Math.sin(a)*28*dt}}
  if(u.fist&&!X.fist&&(X.fistCd-=dt)<=0)X.fist=1;
  if(u.hollow){X.hbT-=dt;const cap=p.max*.6;if(X.hbT<=0&&X.hb<cap){X.hb=cap;ring(p.x,p.y-28,'#e8e4ff',60)}}else X.hb=0;
  if(u.wick&&(X.wkT=(X.wkT||0)+dt)>=1){X.wkT=0;for(const e of B.live)if(e.hp>0&&e.wk&&e.brn>0)for(const o of B.live)if(o!==e&&o.hp>0&&!(o.brn>0)&&dist(o,e)<110){o.brn=3;o.wk=1;fxT(o.x,o.y-o.r,'flame_02','#ff8a3a',20,50,.4,.8)}}
  if(on.door&&(X.door-=dt)<=0){X.door=5;const f=1+.4*Math.min(10,X.dk);X.dk=0;if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.04);xuBurst(p.x,p.y,200,atk()*3*f,'#fff4c0',0,90);fxT(p.x,p.y-30,'star_09','#fff4d0',120,60,.3,1,0);au.sfx('halo')}
  if(xuSet('wall')>=4&&(X.gun-=dt)<=0){X.gun=8;const ts=B.live.filter(o=>o.hp>0).sort(()=>Math.random()-.5).slice(0,3);ts.forEach((o,i)=>X.fx.push({k:'shell',x:o.x,y:o.y,t:-.25*i,l:.7}))}
  for(let i=X.fx.length-1;i>=0;i--){const f=X.fx[i];const t0=f.t;f.t+=dt;if(t0<f.l&&f.t>=f.l){xuBurst(f.x,f.y,120,atk()*3,'#ffb35a',.8,200);fxS('boom',f.x,f.y-20,{l:.45,sc:1.2,f0:3,a:.7});B.shake=Math.max(B.shake,.3);au.sfx('explode')}if(f.t>f.l+.3)X.fx.splice(i,1)}
  for(let i=X.pools.length-1;i>=0;i--){const q=X.pools[i];q.t+=dt;if(q.t>=q.l){X.pools.splice(i,1);continue}if(Math.hypot(p.x-q.x,(p.y-q.y)*1.4)<q.r&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.02*dt)}
  if(as.brim){X.brimT+=dt;if(X.brimT>=4&&X.brim<=0){X.brim=5;X.brimT=-99;ring(p.x,p.y-30,'#ffa63a',60)}}
  if(as.undert&&(X.und-=dt)<=0){X.und=5;const pl=[];for(const e of B.live)if(e.hp>0&&!e.boss&&dist(e,p)<340){const a=angTo(e,p),d=dist(e,p);e.x+=Math.cos(a)*(d-60)*.6;e.y+=Math.sin(a)*(d-60)*.6;e.slw=Math.max(e.slw||0,2);pl.push(e)}if(pl.length){rlC('undert');setTimeout(()=>{if(!B||B.ended)return;B._gu=1;try{for(const e of pl)if(e.hp>0)hitEnemy(e,rlDps()*1.2,angTo(p,e),40,false)}finally{B._gu=0}fxS('boom',p.x,p.y-10,{l:.4,sc:1.1,f0:3,a:.5})},450)}if(pl.length||!(B.out&&B.out.noMotes)){fxS('vort',p.x,p.y,{l:.9,sc:1.4,sy:.6,vr:-5,f0:2,a:.45});au.sfx('tele')}}
  if(as.orbit){X.orb+=dt;if((X.obT=(X.obT||0)+dt)>=.25){X.obT=0;for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI,ox=p.x+Math.cos(a)*90,oy=p.y-26+Math.sin(a)*55;for(const e of B.live)if(e.hp>0&&Math.hypot(e.x-ox,e.y-e.r-oy)<e.r+24){xuHit(e,atk()*.4,null,10);break}}}}
  // shadow echoes (What She Took)
  for(let i=X.echo.length-1;i>=0;i--){const q=X.echo[i];q.t-=dt;if(q.t<=0){X.echo.splice(i,1);if(q.e.hp>0){xuHit(q.e,q.d,null,10);fxT(q.e.x,q.e.y-q.e.r,'scratch_01','#6a5a8a',60,70,.25,.8)}}}
  // seeking motes and sparks
  const seek=(arr,dmg,col)=>{for(let i=arr.length-1;i>=0;i--){const m=arr[i];m.t+=dt;if(!m.tg||m.tg.hp<=0)m.tg=nearest(m,700);if(m.tg){const a=Math.atan2(m.tg.y-m.tg.r-m.y,m.tg.x-m.x),sp=m.t<.25?0:900*dt;m.vx+=Math.cos(a)*sp*2;m.vy+=Math.sin(a)*sp*2;const v=Math.hypot(m.vx,m.vy),mx=620;if(v>mx){m.vx*=mx/v;m.vy*=mx/v}}m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.tg&&Math.hypot(m.x-m.tg.x,m.y-m.tg.y+m.tg.r)<m.tg.r+10){xuHit(m.tg,dmg,null,20);fxT(m.x,m.y,'spark_02',col,30,60,.2,.9);arr.splice(i,1);continue}if(m.t>3)arr.splice(i,1)}};
  seek(X.motes,D*.3,'#9fe6ff');seek(X.bolts,atk()*.6,'#ffd86a');
  if(X.beam){X.beam.t-=dt;if(X.beam.t<=0)X.beam=null}}
function xuDraw(){const X=B&&B.xu,p=B&&B.p;if(!X||!p)return;umDraw();const u=guOn();g.save();
  // tide pools: Cethiel's swirl laid flat, pale blue
  for(const q of X.pools){const a=Math.min(1,(q.l-q.t))*.6;wS('swirl',2+((q.t*6)|0)%3,q.x,q.y,q.r*2.3,{sy:.7,al:a,tint:'#9fe6ff'});wR(q.x,q.y,q.r,q.r*.7,'#9fe6ff',a*.6)}
  if(u.tether&&X.tg&&X.tg.hp>0){const x2=X.tg.x,y2=X.tg.y-X.tg.r;wB('trace_06','#c9a25a',p.x,p.y-30,x2,y2,12,.75);for(let k=0;k<3;k++){const f=(T*1.2+k/3)%1;wT('star_06','#ffe9a8',p.x+(x2-p.x)*f,p.y-30+(y2-p.y+30)*f,14,14,T*4,.9)}}
  if(u.lure){const ly=p.y-90+Math.sin(T*3)*4;wB('trace_07','#e8fbff',p.x,p.y-48,p.x,ly,8,.45);wT('light_01','#9fe6ff',p.x,ly,60,60,0,.5);wT('pk_spotlight_5','#e8fbff',p.x,ly,36,36,T,.95)}
  if(X.hb>0)wS('wFlShield',wAt('wFlShield',T,1),p.x,p.y-28,96,{h:118,tint:'#e8e4ff',al:Math.min(.9,.35+X.hb/p.max)});
  if(X.lightT>0)wT('light_01','#ffffff',p.x,p.y-28,110,140,0,.45+.2*Math.sin(T*14));
  if(asOn().orbit)for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI,x=p.x+Math.cos(a)*90,y=p.y-26+Math.sin(a)*55;wT('light_01','#ffd86a',x,y,44,44,0,.5);wT('pk_spotlight_5','#ffd86a',x,y,26,26,T*2,1)}
  for(const m of X.motes)wT('pk_spotlight_6','#9fe6ff',m.x,m.y,18,18,0,1);
  for(const m of X.bolts)wT('star_06','#ffd86a',m.x,m.y,14,14,T*6,1);
  // falling stars: Flare's fireball dropping onto a shrinking Kenney ring
  for(const f of X.fx)if(f.t<f.l&&f.t>-0.01){const k=f.t/f.l;wR(f.x,f.y,70*(1-k)+20,40*(1-k)+12,'#ffb35a',.4+.4*k);wS('wFlFireball',wAt('wFlFireball',T,1),f.x,f.y-400*(1-k),70,{rot:-Math.PI/2,al:1})}
  if(X.beam){const a=Math.min(1,X.beam.t*3);wT('light_03','#ff9fc0',X.beam.x,X.beam.y-300,70,640,0,.8*a);wT('trace_07','#ffffff',X.beam.x,X.beam.y-300,20,640,0,.9*a);wT('light_01','#ff9fc0',X.beam.x,X.beam.y,150,56,0,.6*a)}
  // small counters over Ren
  const tags=[];if(u.fist&&X.fist)tags.push(['FIST','#fff4c0']);if(u.stair&&X.st3>0)tags.push(['x2.5 ×'+X.st3,'#e8d2a0']);if(u.council&&X.cn4)tags.push(['◆'.repeat(X.cn4),'#ffd86a']);if(u.weight&&X.wt)tags.push([X.wt+'⚖','#ffd86a']);if(X.hk.length)tags.push(['⚓'+X.hk.length,'#ffd86a']);if(u.hunt&&X.hunt>=3)tags.push(['HUNT','#c9a25a']);if(u.wyrm&&X.wy)tags.push(['◈'+X.wy,'#9fd8a0']);if(rlOn().forty&&X.fs)tags.push([X.fs+'/40','#ffd86a']);if(X.brim>0)tags.push(['+60% ×'+X.brim,'#ffa63a']);
  if(tags.length){g.globalAlpha=.9;g.font='700 13px "Barlow Condensed",sans-serif';g.textAlign='center';tags.forEach((t,i)=>{g.fillStyle=t[1];g.fillText(t[0],p.x+(i-(tags.length-1)/2)*44,p.y-96)})}
  g.restore()}
function kitMul(){return 1}
function kitCd(){return 1}
function kitKill(e){}
function kitLift(){return B&&B.kc&&B.kc.lift||0}
function kitFx(x,y,col,n,sp,tex){for(let i=0;i<n&&B.fx.length<320;i++){const a=rnd(0,6.283),s=rnd(sp*.4,sp);B.fx.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.25,.55),m:.55,col,s:rnd(1.5,3.5),tex})}}
function kitBlade(hx,hy,ba,len,al,sc){if(len<4||al<=0)return;const C=ASC.swfx,v=ASC.VFX&&ASC.VFX.flSword;if(!C||!v)return;const L=len*(sc||1),k=L/(v.fw*.8),c=Math.cos(ba),s=Math.sin(ba),bx=hx+c*L*.08,by=hy+s*L*.08,tx=hx+c*L,ty=hy+s*L;
  // the summoned sword: Flare's longsword (loot art) with Kenney streak glows along the blade in the knack's blue
  C.beam(g,'trace_07','#1a5cff',bx,by,tx,ty,30*k+8,.45*al);C.beam(g,'trace_06','#8fd8ff',bx,by,tx,ty,14*k+4,.8*al);
  C.sheet(g,'flSword',0,hx-c*v.fw*.22*k,hy-s*v.fw*.22*k,{rot:ba,sc:k,al:al,blend:'source-over'});
  C.beam(g,'trace_07','#eaf8ff',bx,by,tx,ty,6*k+2,.9*al)}
function kitRune(x,y,r,rot,col,al,fl){if(al<=0||r<2)return;
  // a knack's rune: Cethiel's rune-circle flipbook frame over a Kenney glow, tinted to the knack's colour (Z: sprites from the web only)
  if(ASC.swfx&&(col==='#9fe0ff'||col==='#5fc8ff')){ASC.swfx.tx(g,'light_01_hd',col,x,y,r*2.3,r*2.3*fl,rot,.35*al,'lighter');ASC.swfx.sheet(g,'sig',3,x,y,{sc:r*2.15/150,sy:fl,rot:rot,al:al});return}
  wT('light_01_hd',col,x,y,r*2.3,r*2.3*fl,rot,.35*al);wS('sigG',3,x,y,r*2.15,{sy:fl,rot:rot,al:al,tint:col})}
function kitCirc(o){const K=B.kc;(K.circ=K.circ||[]).push(Object.assign({t:0,l:.4,rot:0,spd:5,fl:1,col:'#9fe0ff',follow:0,dx:0,dy:0},o))}
function kitDraw(){const K=B&&B.kc;if(!K||K.falls)return;const p=B.p;g.save();
  // impact frame: one dark beat on a finisher so the cut reads (the slash and sparks are drawn bright over it)
  if(K.ifr>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(.6,K.ifr*8);g.fillStyle='#02040c';g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()}
  const C=K.crater;if(C){const a=Math.min(1,C.t/.6),k=Math.min(1,(3.2-C.t)/.25),pu=.75+.25*Math.sin(T*7);
    wT('scorch_02','#120804',C.x,C.y,300*k,120*k,0,.75*a,null);wS('wFlRupture',Math.min(5,(3.2-C.t)*12),C.x,C.y-30*k,250*k,{al:a,blend:null});
    wT('light_01','#ff9a3a',C.x,C.y,240,96,0,.3*a*pu);wS('wFlQuake',3,C.x,C.y,300*k,{al:.35*a,blend:null});
    if(Math.random()<.5)B.fx.length<320&&B.fx.push({k:'p',x:C.x+rnd(-110,110),y:C.y+rnd(-35,35),vx:rnd(-10,10),vy:rnd(-90,-40),l:rnd(.4,.8),m:.8,col:Math.random()<.5?'#ffb35a':'#ff6a1a',s:rnd(1.5,3)})}
  g.globalCompositeOperation='lighter';
  if(K.circ)for(const c of K.circ){const f=Math.min(1,c.t/c.l),r=c.r0+(c.r1-c.r0)*(1-Math.pow(1-f,3)),al=(f<.15?f/.15:1)*(f>.7?(1-f)/.3:1)*(c.a||1);const x=c.follow?p.x+c.dx:c.x,y=c.follow?p.y+c.dy-kitLift()*0:c.y;kitRune(x,y,r,c.rot+c.t*c.spd,c.col,al,c.fl)}
  if(K.aeT>0){kitRune(p.x,p.y,78,T*1.4,'#ffe9a8',.45*Math.min(1,K.aeT/.4),.38)}
  // Stormblade: dash streak
  if(K.dash){const d=K.dash,a=Math.min(1,d.t/.25);if(ASC.swfx){const C=ASC.swfx,L=Math.hypot(d.x1-d.x0,d.y1-d.y0),ux=L?(d.x1-d.x0)/L:Math.cos(p.face||0),uy=L?(d.y1-d.y0)/L:0,ex=d.x1+ux*30,ey=d.y1+uy*30-30;C.streak(g,d.x0-ux*20,d.y0-30,ex,ey,9*a+3,a,'blue',d.sd);if(a>.5)C.bolt(g,d.x0,d.y0-30,ex,ey,(a-.5)*2,'blue',1.4,d.sd+(T*30|0),9)}
    }
  // Stormblade: swing smear + blade
  if(K.sw&&K.sw.ph==='sum'){const S=K.sw,hx=p.x+Math.cos(S.a)*16,hy=p.y-30+Math.sin(S.a)*16;ASC.swfx&&ASC.swfx.tx(g,'light_01_hd','#9fe0ff',hx,hy,70,70,T*3,.3*(1-S.t/S.l),'lighter')}
  if(K.vfx)for(const v of K.vfx){const f=v.t/v.l,n=(ASC.VFX&&ASC.VFX[v.k]||{n:6}).n,fr=v.still?v.fr0:Math.floor(f*n),x=v.follow?p.x+v.dx:v.x,y=v.follow?p.y+v.dy:v.y,sc=v.still?v.sc*(.7+.5*f):v.sc,al=v.still?1-f:(f>.8?(1-f)/.2:1);vfxDraw(v.k,v.row,fr,x,y,v.rot,sc,al,v.flip);
    if(v.k==='sl'&&!v.still)vfxDraw(v.k,v.row,fr,x,y,v.rot,sc*(v.hit?1:.86),al*.75,v.flip)}
  if(K.slc)for(const c of K.slc){const t=c.t-(c.dl||0);if(t<0)continue;const q=t/c.l,eo=x=>1-Math.pow(1-x,3),h=eo(Math.min(1,q/.5)),tl=eo(Math.max(0,(q-.2)/.8)),al=(c.al||1)*(q>.6?1-(q-.6)/.4:1);const X=ASC.swfx;if(X&&c.cut)X.arc(g,p.x,p.y-36,c.R*1.02,c.a0,c.a1,q*1.15,al,c.sy);if(X&&c.spin)X.whirl(g,p.x,p.y-36,c.R,c.a0+(c.a1-c.a0)*h,q,al*.9,c.sy,c.spin);crescent(p.x,p.y-36,c.R*(1+.06*q),c.a0+(c.a1-c.a0)*tl,c.a0+(c.a1-c.a0)*h,c.th*(1-.2*q),al*(c.cut||c.spin?.5:1),c.sy,0,q>.4?(q-.4)/.6:0)}
  if(K.sw&&K.sw.ph!=='sum'||K.sw&&K.sw.t>K.sw.l*.4){const S=K.sw,Q=renSword(p,S),hx=Q?Q.x:p.x+Math.cos(S.ang)*9,hy=Q?Q.y:p.y-36+Math.sin(S.ang)*5,L=Math.min(50,S.len*.46),al=S.al==null?1:S.al;
    for(let i=0;i<S.hist.length;i++){const h=S.hist[i],k=1-h.t/.11;kitBlade(hx,hy,h.a,L,al*.2*k,.62)}
    kitBlade(hx,hy,S.ang,L,al,.62);const tx=hx+Math.cos(S.ang)*L*.62,ty=hy+Math.sin(S.ang)*L*.62;
    if(S.ph==='gath'&&ASC.swfx){const f=Math.min(1,S.t/S.l),C=ASC.swfx;C.tx(g,'light_01_hd','#5fc8ff',tx,ty,40+90*f,40+90*f,0,.5*f,'lighter');C.glint(g,tx,ty,10+26*f,T*4,.4+.6*f,'blue');kitRune(p.x,p.y,44+30*f,-T*3,'#9fe0ff',.5*f,.38)}if(ASC.swfx){ASC.swfx.tx(g,'star_07','#ffffff',tx,ty,26,26,T*9,.6*al,'lighter');if(Math.random()<.5)ASC.swfx.bolt(g,hx,hy,tx,ty,.8*al,'blue',.8)}}
  // Stormblade: crescent waves
  for(const w of K.waves){const al=Math.max(0,1-w.d/w.max),Rw=w.w*.72,sp=w.big?.95:.85,th=w.big?15:11;if(ASC.swfx)ASC.swfx.wave(g,w.x,w.y,w.a,w.w,Math.min(1,al*1.3));for(let j=2;j>=1;j--){const o=j*22,cx=w.x-Math.cos(w.a)*(Rw+o),cy=w.y-Math.sin(w.a)*(Rw+o);crescent(cx,cy,Rw,w.a-sp*(1-j*.12),w.a+sp*(1-j*.12),th*(1-j*.3),(j?.35/j:1)*(.9*al+.1),1,1,j?.5+.2*j:Math.max(0,1-al*1.6))}
    if(ASC.swfx)ASC.swfx.sheet(g,'flCleave',1+Math.min(3.9,(1-al)*4.5),w.x,w.y,{rot:w.a,sc:w.w*1.5/113,mid:1,al:.45*al})}
  // Aegis: Cethiel's "Angel Shield" frames for the four shields, Flare's shield ring, Kenney glow (no shapes drawn)
  if(K.aeT>0&&K.sp){const a=Math.min(1,K.aeT/.4,(K.aeM-K.aeT)/.25+.2);
    wT('light_01','#ffe9a8',p.x,p.y-26,240,170,0,.16*a);wS('wFlShield',wAt('wFlShield',T,1),p.x,p.y-26,150,{h:112,tint:'#ffe9a8',al:.95*a});
    K.sp.forEach((s,i)=>{const an=T*4.2+i*1.5708,sx=.55+.45*Math.abs(Math.cos(an));wT('light_01','#ffd86a',s.x,s.y,60,60,0,.3*a);
      wB('trace_07','#ffe9a8',p.x+Math.cos(an-.5)*64,p.y-26+Math.sin(an-.5)*44,s.x,s.y,16,.35*a);wS('shield',17,s.x,s.y,62,{sy:1,h:50,al:a,tint:'#ffd86a'});if(sx<1)wS('shield',17,s.x,s.y,62*sx,{h:50,al:.5*a})});
    g.fillStyle=hexA('#ffe9a8',.6*a);g.fillRect(p.x-26,p.y+12,52*(K.aeT/K.aeM),3)}
  if(K.bfx)for(const b of K.bfx){const f=1-b.t/.3;wS('wCmImpact',f*15,b.x,b.y,90,{al:1-f*.5,tint:'#fff4c0'});wT('star_08','#fff4c0',b.x,b.y,60*(1-f)+10,60*(1-f)+10,f*2,1-f)}
  if(K.fly)for(const f of K.fly){const al=f.t/.45;wB('trace_07','#ffe9a8',f.x-f.vx*.06,f.y-f.vy*.06,f.x,f.y,22,.5*al);wT('light_01','#ffd86a',f.x,f.y,60,60,0,.5*al);wS('shield',17,f.x,f.y,58,{rot:f.r,al:al,tint:'#ffd86a'})}
  // Comet: CodeManu's fire ring on the landing spot, Flare's fireball for Ren in the air, Iche's fire for the trail
  if(K.leap){const L=K.leap,f=Math.min(1,L.t/L.l),pu=.6+.4*Math.sin(T*20),rr=215*(1-.35*f);
    wT('light_01','#ff6a1a',L.x1,L.y1,rr*2.2,rr*.88,0,.22+.2*f);wS('wCmFireRing',wAt('wCmFireRing',T,1),L.x1,L.y1,rr*2/.86,{sy:.4,al:.75*pu});
    K.tr=K.tr||[];K.tr.push({x:p.x,y:p.y-30-K.lift});if(K.tr.length>14)K.tr.shift();
    const cx=p.x,cy=p.y-30-K.lift,q0=K.tr[Math.max(0,K.tr.length-4)],ang=Math.atan2(cy-q0.y,cx-q0.x);
    for(let i=1;i<K.tr.length;i++){const a1=K.tr[i],q=i/K.tr.length;wS('wIcFire3',wAt('wIcFire3',T+i*.13,1),a1.x,a1.y,46*q+10,{al:.75*q})}
    wT('light_01','#ffcf6a',cx,cy,110,110,0,.7);wS('wFlFireball',wAt('wFlFireball',T,1),cx,cy,130,{rot:ang+Math.PI,al:1});wT('star_08','#ffffff',cx,cy,50,50,T*3,.8);
    if(Math.random()<.8)kitFx(cx,cy,Math.random()<.5?'#ffcf6a':'#ff6a1a',2,120)}else if(K.tr)K.tr=null;
  if(K.flash>0){g.fillStyle=hexA('#9fd4ff',.22*K.flash/.25);g.fillRect(0,0,AW,AH)}
  if(ASC.swfx)for(const z of K.arcs)ASC.swfx.bolt(g,z.x0,z.y0,z.x,z.y,Math.min(1,z.t/.16),'blue',1.6,null,11);
  g.globalCompositeOperation='source-over';g.restore()}
function kitHud(){const el=$('k_kit');if(!el||!B)return;const K=B.kc,v=K&&K.cd>0&&K.max?Math.ceil(K.cd/K.max*40)/40:0;if(_dc.k_kit!==v){_dc.k_kit=v;el.style.setProperty('--p',v)}}
