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
  for(const G of S.gates){const a=Math.min(1,(G.l-G.t)*2)*.8;g.save();g.globalAlpha=a;g.strokeStyle='#e8c77a';g.lineWidth=3;g.setLineDash([10,6]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(G.x,G.y,72,40,0,0,6.283);g.stroke();g.setLineDash([]);g.fillStyle='rgba(201,162,90,.12)';g.fill();g.restore()}
  if(S.sh>0){const a=Math.min(.7,.25+S.sh/p.max);g.save();g.globalAlpha=a;g.strokeStyle='#9fe6ff';g.lineWidth=2.5;g.beginPath();g.ellipse(p.x,p.y-28,30+Math.sin(T*6)*2,40,0,0,6.283);g.stroke();g.restore()}
  if(S.mv>.2){const f=S.mv/1.6;g.save();g.globalAlpha=.35+f*.5;g.strokeStyle='#e8c77a';g.lineWidth=3;g.beginPath();g.arc(p.x,p.y-2,26,-1.57,-1.57+6.283*f);g.stroke();g.restore()}
  if(B.fmT>0){g.save();g.globalAlpha=.5+.3*Math.sin(T*10);g.fillStyle='#ffd86a';g.font='700 16px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText('x2.5',p.x,p.y-82);g.restore()}}
/* ---- Unmeasured: the rarity above Mythical (text in loot.js UM). One power per item. State in B.um. ---- */
function umOn(){return (B&&B.witness&&!B.seen)?{}:(GB().um||{})}
function umS(){if(!B)return null;return B.um||(B.um={n:0,stk:0,tide:7,bl:6,blR:0,pil:[],cap:0})}
const umHue=(o)=>`hsl(${Math.round((T*140+(o||0))%360)},100%,78%)`;
function umSay(x,y,t){addNum(x,y,t,umHue(),1)}
function umHitMul(e){const U=umS();if(!U)return 1;const u=umOn(),real=!B._gu&&!B._dot&&!B._arc;let m=1;
  if(u.beyond&&U.stk)m*=1+.02*U.stk;
  if(u.blank&&U.blR&&real){U.blR=0;U.bl=6;m*=6;B.lcr=1;umSay(e.x,e.y-e.r*2-30,'UNWRITTEN ×6');fxT(e.x,e.y-e.r,'star_09','#ffffff',160,40,.35,1,0);ring(e.x,e.y-e.r,'#9ef3ff',110);B.flashS=Math.max(B.flashS||0,.12);B.flashC='#9ef3ff';B.hitstop=Math.max(B.hitstop,.08);au.sfx('crit')}
  return m}
function umOnHit(e,dmg){const U=umS();if(!U)return;const u=umOn(),p=B.p;U.n++;
  if(u.sky&&U.n%6===0){U.pil.push({x:e.x,y:e.y,t:0,l:.7});xuBurst(e.x,e.y,150,atk()*2.6,'#9ef3ff',.4,80);B.shake=Math.max(B.shake,.3);B.hitstop=Math.max(B.hitstop,.05);umSay(e.x,e.y-e.r*2-30,'Open Sky');au.sfx('halo')}
  if(u.hands&&e.hp>0&&Math.random()<.25){xuHit(e,dmg*.7,null,30);fxT(e.x,e.y-e.r,'scratch_01','#cfffff',70,90,.25,1);}}
function umOnKill(e){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  if(u.beyond&&U.stk<25){U.stk++;if(U.stk%5===0)umSay(p.x,p.y-100,'Beyond '+U.stk+'/25');}
  if(u.beyond&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.01);
  if(u.clear&&B.kc&&B.kc.cd>0)B.kc.cd=Math.max(0,B.kc.cd-.6)}
function umTick(dt){const U=umS();if(!U)return;const u=umOn(),p=B.p;
  for(let i=U.pil.length-1;i>=0;i--){U.pil[i].t+=dt;if(U.pil[i].t>U.pil[i].l)U.pil.splice(i,1)}
  if(U.cap>0)U.cap-=dt;
  if(u.blank&&!U.blR&&(U.bl-=dt)<=0){U.blR=1;ring(p.x,p.y-30,'#9ef3ff',60)}
  if(u.tide&&p.hp>0&&(U.tide-=dt)<=0){U.tide=7;xuBurst(p.x,p.y,230,atk()*2.2,'#9ef3ff',.3,320);U.pil.push({x:p.x,y:p.y,t:0,l:.8,w:1});B.shake=Math.max(B.shake,.3);umSay(p.x,p.y-100,'Free Tide');au.sfx('slam')}}
function umCap(dmg){const u=umOn(),p=B.p;if(!u.tithe)return dmg;const c=Math.max(1,Math.round(p.max*.18));if(dmg<=c)return dmg;const U=umS();if(U&&!(U.cap>0)){U.cap=.6;umSay(p.x,p.y-100,'Tithe refused');ring(p.x,p.y-30,'#9ef3ff',80)}return c}
function umDraw(){const U=B&&B.um,p=B&&B.p;if(!U||!p)return;const u=umOn();g.save();g.globalCompositeOperation='lighter';
  for(const q of U.pil){const k=q.t/q.l,a=1-k;
    if(q.w){g.globalAlpha=a*.8;g.lineWidth=6*a+2;g.strokeStyle=umHue(0);g.beginPath();g.ellipse(q.x,q.y,40+230*k,(40+230*k)*.55,0,0,6.283);g.stroke();g.strokeStyle=umHue(120);g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,20+200*k,(20+200*k)*.55,0,0,6.283);g.stroke();continue}
    const w=34*(1-k*.6),gr=g.createLinearGradient(q.x-w,0,q.x+w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.3,umHue(0));gr.addColorStop(.5,'#ffffff');gr.addColorStop(.7,umHue(180));gr.addColorStop(1,'rgba(0,0,0,0)');
    g.globalAlpha=a*.85;g.fillStyle=gr;g.fillRect(q.x-w,q.y-700,w*2,700);g.globalAlpha=a*.6;g.fillStyle=umHue(60);g.beginPath();g.ellipse(q.x,q.y,w*3,w*1.1,0,0,6.283);g.fill()}
  g.globalCompositeOperation='source-over';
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
  if(as.mote&&!e._mt){m*=1.8;if(real)e._mt=1}
  if(as.heavy&&(e.stun>0||e.frz>B.t))m*=1.25;
  if(as.crowd)m*=1+.04*Math.min(8,xuNear(250));
  if(as.giver&&p.hp>=p.max*.99)m*=1.08;
  if(X.brim>0){m*=1.6;if(real)X.brim--}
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
  if(as.iron)m*=1-.03*Math.min(5,xuNear(220));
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
  if(as.linked){const o=nearest(e,160,e);if(o){fxBolt(e.x,e.y-e.r,o.x,o.y-o.r,'#c8c4bc',.15);xuHit(o,dmg*.25,null,10)}}}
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
  if(as.undert&&(X.und-=dt)<=0){X.und=7;for(const e of B.live)if(e.hp>0&&!e.boss&&dist(e,p)<320){const a=angTo(e,p),d=dist(e,p);e.x+=Math.cos(a)*(d-60)*.6;e.y+=Math.sin(a)*(d-60)*.6;e.slw=Math.max(e.slw||0,2)}fxS('vort',p.x,p.y,{l:.9,sc:1.4,sy:.6,vr:-5,f0:2,a:.45});au.sfx('tele')}
  if(as.orbit){X.orb+=dt;if((X.obT=(X.obT||0)+dt)>=.25){X.obT=0;for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI,ox=p.x+Math.cos(a)*90,oy=p.y-26+Math.sin(a)*55;for(const e of B.live)if(e.hp>0&&Math.hypot(e.x-ox,e.y-e.r-oy)<e.r+24){xuHit(e,atk()*.4,null,10);break}}}}
  // shadow echoes (What She Took)
  for(let i=X.echo.length-1;i>=0;i--){const q=X.echo[i];q.t-=dt;if(q.t<=0){X.echo.splice(i,1);if(q.e.hp>0){xuHit(q.e,q.d,null,10);fxT(q.e.x,q.e.y-q.e.r,'scratch_01','#6a5a8a',60,70,.25,.8)}}}
  // seeking motes and sparks
  const seek=(arr,dmg,col)=>{for(let i=arr.length-1;i>=0;i--){const m=arr[i];m.t+=dt;if(!m.tg||m.tg.hp<=0)m.tg=nearest(m,700);if(m.tg){const a=Math.atan2(m.tg.y-m.tg.r-m.y,m.tg.x-m.x),sp=m.t<.25?0:900*dt;m.vx+=Math.cos(a)*sp*2;m.vy+=Math.sin(a)*sp*2;const v=Math.hypot(m.vx,m.vy),mx=620;if(v>mx){m.vx*=mx/v;m.vy*=mx/v}}m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.tg&&Math.hypot(m.x-m.tg.x,m.y-m.tg.y+m.tg.r)<m.tg.r+10){xuHit(m.tg,dmg,null,20);fxT(m.x,m.y,'spark_02',col,30,60,.2,.9);arr.splice(i,1);continue}if(m.t>3)arr.splice(i,1)}};
  seek(X.motes,D*.3,'#9fe6ff');seek(X.bolts,atk()*.6,'#ffd86a');
  if(X.beam){X.beam.t-=dt;if(X.beam.t<=0)X.beam=null}}
function xuDraw(){const X=B&&B.xu,p=B&&B.p;if(!X||!p)return;umDraw();const u=guOn();g.save();
  for(const q of X.pools){const a=Math.min(1,(q.l-q.t))*.5;g.globalAlpha=a;g.fillStyle='rgba(159,230,255,.18)';g.strokeStyle='#9fe6ff';g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y,q.r,q.r*.7,0,0,6.283);g.fill();g.stroke()}
  g.globalAlpha=1;
  if(u.tether&&X.tg&&X.tg.hp>0){g.strokeStyle='rgba(201,162,90,.75)';g.lineWidth=2;g.setLineDash([8,5]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(p.x,p.y-30);g.lineTo(X.tg.x,X.tg.y-X.tg.r);g.stroke();g.setLineDash([])}
  if(u.lure){const ly=p.y-90+Math.sin(T*3)*4;g.globalAlpha=.25;g.fillStyle='#9fe6ff';g.beginPath();g.arc(p.x,ly,26,0,6.283);g.fill();g.globalAlpha=.95;g.fillStyle='#e8fbff';g.beginPath();g.arc(p.x,ly,5,0,6.283);g.fill();g.strokeStyle='rgba(232,251,255,.4)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y-48);g.quadraticCurveTo(p.x+10,ly+20,p.x,ly);g.stroke()}
  if(X.hb>0){g.globalAlpha=Math.min(.75,.3+X.hb/p.max);g.strokeStyle='#e8e4ff';g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y-28,34+Math.sin(T*5)*2,44,0,0,6.283);g.stroke()}
  if(X.lightT>0){g.globalAlpha=.35+.2*Math.sin(T*14);g.fillStyle='#ffffff';g.beginPath();g.ellipse(p.x,p.y-28,40,52,0,0,6.283);g.fill()}
  if(asOn().orbit)for(let k=0;k<2;k++){const a=X.orb*3+k*Math.PI;g.globalAlpha=.9;g.fillStyle='#ffd86a';g.beginPath();g.arc(p.x+Math.cos(a)*90,p.y-26+Math.sin(a)*55,6,0,6.283);g.fill();g.globalAlpha=.25;g.beginPath();g.arc(p.x+Math.cos(a)*90,p.y-26+Math.sin(a)*55,16,0,6.283);g.fill()}
  g.globalAlpha=1;
  for(const m of X.motes){g.fillStyle='#9fe6ff';g.beginPath();g.arc(m.x,m.y,4,0,6.283);g.fill()}
  for(const m of X.bolts){g.fillStyle='#ffd86a';g.beginPath();g.arc(m.x,m.y,3,0,6.283);g.fill()}
  for(const f of X.fx)if(f.t<f.l&&f.t>-0.01){const k=f.t/f.l;g.globalAlpha=.4+.4*k;g.strokeStyle='#ffb35a';g.lineWidth=2;g.beginPath();g.ellipse(f.x,f.y,70*(1-k)+20,40*(1-k)+12,0,0,6.283);g.stroke();g.fillStyle='#ffcf8a';g.beginPath();g.arc(f.x,f.y-400*(1-k),6,0,6.283);g.fill()}
  if(X.beam){g.globalAlpha=Math.min(1,X.beam.t*3);g.fillStyle='rgba(255,159,192,.5)';g.fillRect(X.beam.x-18,X.beam.y-600,36,600);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(X.beam.x-5,X.beam.y-600,10,600)}
  // small counters over Ren
  const tags=[];if(u.fist&&X.fist)tags.push(['FIST','#fff4c0']);if(u.stair&&X.st3>0)tags.push(['x2.5 ×'+X.st3,'#e8d2a0']);if(u.council&&X.cn4)tags.push(['◆'.repeat(X.cn4),'#ffd86a']);if(u.weight&&X.wt)tags.push([X.wt+'⚖','#ffd86a']);if(X.hk.length)tags.push(['⚓'+X.hk.length,'#ffd86a']);if(u.hunt&&X.hunt>=3)tags.push(['HUNT','#c9a25a']);if(u.wyrm&&X.wy)tags.push(['◈'+X.wy,'#9fd8a0']);if(rlOn().forty&&X.fs)tags.push([X.fs+'/40','#ffd86a']);if(X.brim>0)tags.push(['+60% ×'+X.brim,'#ffa63a']);
  if(tags.length){g.globalAlpha=.9;g.font='700 13px "Barlow Condensed",sans-serif';g.textAlign='center';tags.forEach((t,i)=>{g.fillStyle=t[1];g.fillText(t[0],p.x+(i-(tags.length-1)/2)*44,p.y-96)})}
  g.restore()}
function kitMul(){return 1}
function kitCd(){return 1}
function kitKill(e){}
function kitLift(){return B&&B.kc&&B.kc.lift||0}
function kitFx(x,y,col,n,sp){for(let i=0;i<n&&B.fx.length<320;i++){const a=rnd(0,6.283),s=rnd(sp*.4,sp);B.fx.push({k:'p',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.25,.55),m:.55,col,s:rnd(1.5,3.5)})}}
function kitBlade(hx,hy,ba,len,al,sc){if(len<4||al<=0)return;if(sc&&sc!==1){g.save();g.translate(hx,hy);g.scale(sc,sc);kitBlade(0,0,ba,len/sc,al,1);g.restore();return}const c=Math.cos(ba),s=Math.sin(ba),nx=-s,ny=c,P=(d,w)=>[hx+c*d+nx*w,hy+s*d+ny*w];
  const shape=(w,ex)=>{const b0=10,tipS=len*.82;const q=[P(b0-ex,w),P(tipS,w),P(len+ex*1.2,0),P(tipS,-w),P(b0-ex,-w)];g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)g.lineTo(q[i][0],q[i][1]);g.closePath()};
  for(const [w,ex,col,a] of [[16,10,'#1a5cff',.16],[10,6,'#3aa8ff',.3],[6,2,'#8fd8ff',.65]]){g.fillStyle=hexA(col,a*al);shape(w,ex);g.fill()}
  g.fillStyle=hexA('#eaf8ff',.95*al);shape(3.6,0);g.fill();g.strokeStyle=hexA('#ffffff',al);g.lineWidth=1.2;g.beginPath();const f0=P(12,0),f1=P(len*.8,0);g.moveTo(f0[0],f0[1]);g.lineTo(f1[0],f1[1]);g.stroke();
  // guard, grip, pommel
  const ga=P(9,-11),gb=P(9,11);g.strokeStyle=hexA('#ffe9a8',al);g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(ga[0],ga[1]);g.lineTo(gb[0],gb[1]);g.stroke();
  const h0=P(-9,0),h1=P(8,0);g.strokeStyle=hexA('#9fe0ff',.8*al);g.lineWidth=3;g.beginPath();g.moveTo(h0[0],h0[1]);g.lineTo(h1[0],h1[1]);g.stroke();g.fillStyle=hexA('#ffe9a8',al);g.beginPath();g.arc(h0[0],h0[1],2.6,0,6.283);g.fill();
  if(Math.random()<.35){const d=rnd(20,len*.8),a0=P(d,0);g.strokeStyle=hexA('#e8fbff',.8*al);g.lineWidth=1.2;rlZig(a0[0],a0[1],a0[0]+nx*rnd(-24,24)+c*rnd(4,16),a0[1]+ny*rnd(-24,24)+s*rnd(4,16),4,3)}}
function kitRune(x,y,r,rot,col,al,fl){if(al<=0||r<2)return;g.save();g.translate(x,y);g.scale(1,fl);g.rotate(rot);g.strokeStyle=hexA(col,al);
  g.lineWidth=2.2;g.beginPath();g.arc(0,0,r,0,6.283);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,r*.82,0,6.283);g.stroke();g.beginPath();g.arc(0,0,r*.38,0,6.283);g.stroke();
  for(let i=0;i<16;i++){const a=i*.3927,c=Math.cos(a),s2=Math.sin(a),m=r*.91;g.beginPath();if(i%2){g.moveTo(c*m-s2*3,s2*m+c*3);g.lineTo(c*m+s2*3,s2*m-c*3);g.moveTo(c*(m-3),s2*(m-3));g.lineTo(c*(m+3),s2*(m+3))}else{g.arc(c*m,s2*m,2,0,6.283)}g.stroke()}
  g.lineWidth=1.5;for(const o of [0,Math.PI]){g.beginPath();for(let i=0;i<3;i++){const a=o+i*2.094-1.5708;i?g.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8):g.moveTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8)}g.closePath();g.stroke()}
  const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,hexA(col,.18*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,6.283);g.fill();g.restore()}
function kitCirc(o){const K=B.kc;(K.circ=K.circ||[]).push(Object.assign({t:0,l:.4,rot:0,spd:5,fl:1,col:'#9fe0ff',follow:0,dx:0,dy:0},o))}
function kitDraw(){const K=B&&B.kc;if(!K||K.falls)return;const p=B.p;g.save();
  // impact frame: one dark beat on a finisher so the cut reads (the slash and sparks are drawn bright over it)
  if(K.ifr>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(.6,K.ifr*8);g.fillStyle='#02040c';g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()}
  const C=K.crater;if(C){const a=Math.min(1,C.t/.6),k=Math.min(1,(3.2-C.t)/.25);if(!C.cr){C.cr=[];for(let i=0;i<9;i++){const an=i*.7+rnd(-.2,.2),pts=[[0,0]];let r=0;while(r<150){r+=rnd(18,30);pts.push([Math.cos(an+rnd(-.25,.25))*r,Math.sin(an+rnd(-.25,.25))*r*.4])}C.cr.push(pts)}}
    g.fillStyle=hexA('#120804',.6*a);g.beginPath();g.ellipse(C.x,C.y,150*k,60*k,0,0,6.283);g.fill();g.fillStyle=hexA('#2a1208',.7*a);g.beginPath();g.ellipse(C.x,C.y,70*k,28*k,0,0,6.283);g.fill();
    g.globalCompositeOperation='lighter';const pu=.75+.25*Math.sin(T*7);
    for(const pts of C.cr){for(const [w,col,al] of [[6,'#ff5a1a',.35],[2.2,'#ffd08a',.9]]){g.strokeStyle=hexA(col,al*a*pu);g.lineWidth=w;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(C.x+q[0]*k,C.y+q[1]*k):g.moveTo(C.x,C.y));g.stroke()}}
    const gr=g.createRadialGradient(C.x,C.y,0,C.x,C.y,130);gr.addColorStop(0,hexA('#ff9a3a',.35*a*pu));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(C.x,C.y,130,52,0,0,6.283);g.fill();
    if(Math.random()<.5)B.fx.length<320&&B.fx.push({k:'p',x:C.x+rnd(-110,110),y:C.y+rnd(-35,35),vx:rnd(-10,10),vy:rnd(-90,-40),l:rnd(.4,.8),m:.8,col:Math.random()<.5?'#ffb35a':'#ff6a1a',s:rnd(1.5,3)});
    g.globalCompositeOperation='source-over'}
  g.globalCompositeOperation='lighter';
  if(K.circ)for(const c of K.circ){const f=Math.min(1,c.t/c.l),r=c.r0+(c.r1-c.r0)*(1-Math.pow(1-f,3)),al=(f<.15?f/.15:1)*(f>.7?(1-f)/.3:1)*(c.a||1);const x=c.follow?p.x+c.dx:c.x,y=c.follow?p.y+c.dy-kitLift()*0:c.y;kitRune(x,y,r,c.rot+c.t*c.spd,c.col,al,c.fl)}
  if(K.aeT>0){kitRune(p.x,p.y,78,T*1.4,'#ffe9a8',.45*Math.min(1,K.aeT/.4),.38)}
  // Stormblade: dash streak
  if(K.dash){const d=K.dash,a=Math.min(1,d.t/.25);if(ASC.crisp){const C=ASC.crisp,L=Math.hypot(d.x1-d.x0,d.y1-d.y0),ux=L?(d.x1-d.x0)/L:Math.cos(p.face||0),uy=L?(d.y1-d.y0)/L:0,ex=d.x1+ux*30,ey=d.y1+uy*30-30;C.streak(g,d.x0-ux*20,d.y0-30,ex,ey,9*a+3,a,'blue',d.sd);if(a>.5)C.bolt(g,d.x0,d.y0-30,ex,ey,(a-.5)*2,'blue',1.4,d.sd+(T*30|0),9)}
    else{const gr=g.createLinearGradient(d.x0,d.y0,d.x1,d.y1);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,hexA('#8fd8ff',.55*a));g.strokeStyle=gr;g.lineWidth=30*a+4;g.lineCap='round';g.beginPath();g.moveTo(d.x0,d.y0-26);g.lineTo(d.x1,d.y1-26);g.stroke();g.strokeStyle=hexA('#ffffff',a);g.lineWidth=2;rlZig(d.x0,d.y0-26,d.x1,d.y1-26,14,10)}}
  // Stormblade: swing smear + blade
  if(K.sw&&K.sw.ph==='sum'){const S=K.sw,hx=p.x+Math.cos(S.a)*16,hy=p.y-30+Math.sin(S.a)*16;g.fillStyle=hexA('#9fe0ff',.35*(1-S.t/S.l));g.beginPath();g.arc(hx,hy,26,0,6.283);g.fill()}
  if(K.vfx)for(const v of K.vfx){const f=v.t/v.l,n=(ASC.VFX&&ASC.VFX[v.k]||{n:6}).n,fr=v.still?v.fr0:Math.floor(f*n),x=v.follow?p.x+v.dx:v.x,y=v.follow?p.y+v.dy:v.y,sc=v.still?v.sc*(.7+.5*f):v.sc,al=v.still?1-f:(f>.8?(1-f)/.2:1);vfxDraw(v.k,v.row,fr,x,y,v.rot,sc,al,v.flip);
    if(v.k==='sl'&&!v.still){vfxDraw(v.k,v.row,fr,x,y,v.rot,sc*(v.hit?1:.86),al*.75,v.flip);
      if(!v.hit&&f<.5&&(v.row===1||v.row===2)){const R=sc*38,b=v.rot+1.5708,sp=1.0;g.strokeStyle=hexA('#f2fdff',.7*(1-f/.5));g.lineWidth=1.2;for(let q=0;q<1;q++){g.beginPath();for(let i=0;i<=16;i++){const an=b-sp+2*sp*i/16,rr=R*(.95+Math.random()*.1);const px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr*.9;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}}}}
  if(K.slc)for(const c of K.slc){const t=c.t-(c.dl||0);if(t<0)continue;const q=t/c.l,eo=x=>1-Math.pow(1-x,3),h=eo(Math.min(1,q/.5)),tl=eo(Math.max(0,(q-.2)/.8)),al=(c.al||1)*(q>.6?1-(q-.6)/.4:1);crescent(p.x,p.y-36,c.R*(1+.06*q),c.a0+(c.a1-c.a0)*tl,c.a0+(c.a1-c.a0)*h,c.th*(1-.2*q),al,c.sy,0,q>.4?(q-.4)/.6:0)}
  if(K.sw&&K.sw.ph!=='sum'||K.sw&&K.sw.t>K.sw.l*.4){const S=K.sw,Q=renSword(p,S),hx=Q?Q.x:p.x+Math.cos(S.ang)*9,hy=Q?Q.y:p.y-36+Math.sin(S.ang)*5,L=Math.min(35,S.len*.32),al=S.al==null?1:S.al;
    for(let i=0;i<S.hist.length;i++){const h=S.hist[i],k=1-h.t/.11;kitBlade(hx,hy,h.a,L,al*.2*k,.58)}
    kitBlade(hx,hy,S.ang,L,al,.58);const tx=hx+Math.cos(S.ang)*L,ty=hy+Math.sin(S.ang)*L,gr=g.createRadialGradient(tx,ty,0,tx,ty,10);gr.addColorStop(0,hexA('#ffffff',.5*al));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(tx,ty,10,0,6.283);g.fill();
    if(Math.random()<.5){g.strokeStyle=hexA('#e8fbff',.8*al);g.lineWidth=1.3;rlZig(hx,hy,tx,ty,5,6)}}
  // Stormblade: crescent waves
  for(const w of K.waves){const al=Math.max(0,1-w.d/w.max),Rw=w.w*.72,sp=w.big?.95:.85,th=w.big?15:11;for(let j=2;j>=0;j--){const o=j*22,cx=w.x-Math.cos(w.a)*(Rw+o),cy=w.y-Math.sin(w.a)*(Rw+o);crescent(cx,cy,Rw,w.a-sp*(1-j*.12),w.a+sp*(1-j*.12),th*(1-j*.3),(j?.35/j:1)*(.9*al+.1),1,1,j?.5+.2*j:Math.max(0,1-al*1.6))}}
  // Aegis
  if(K.aeT>0&&K.sp){const a=Math.min(1,K.aeT/.4,(K.aeM-K.aeT)/.25+.2);
    const gr=g.createRadialGradient(p.x,p.y-26,10,p.x,p.y-26,92);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.8,hexA('#ffe9a8',.08*a));gr.addColorStop(1,hexA('#ffe9a8',.22*a));g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y-26,92,66,0,0,6.283);g.fill();
    g.strokeStyle=hexA('#fff4c0',.35*a);g.lineWidth=1.5;g.setLineDash([4,7]);g.lineDashOffset=-T*40;g.beginPath();g.ellipse(p.x,p.y-26,64,44,0,0,6.283);g.stroke();g.setLineDash([]);
    K.sp.forEach((s,i)=>{const an=T*4.2+i*1.5708;g.strokeStyle=hexA('#ffe9a8',.45*a);g.lineWidth=6;g.beginPath();g.ellipse(p.x,p.y-26,64,44,0,an-.7,an);g.stroke();
      const sx=.55+.45*Math.abs(Math.cos(an)),h=22;g.save();g.translate(s.x,s.y);g.scale(sx,1);
      const sg=g.createLinearGradient(0,-h,0,h);sg.addColorStop(0,hexA('#ffffff',.95*a));sg.addColorStop(.5,hexA('#ffe08a',.75*a));sg.addColorStop(1,hexA('#c88a2a',.6*a));g.fillStyle=sg;
      g.beginPath();g.moveTo(0,-h);g.lineTo(15,-h*.55);g.lineTo(13,h*.35);g.lineTo(0,h);g.lineTo(-13,h*.35);g.lineTo(-15,-h*.55);g.closePath();g.fill();g.strokeStyle=hexA('#ffffff',a);g.lineWidth=2;g.stroke();
      g.strokeStyle=hexA('#8a5a10',.7*a);g.lineWidth=2;g.beginPath();g.moveTo(0,-h*.55);g.lineTo(0,h*.6);g.moveTo(-7,-h*.1);g.lineTo(7,-h*.1);g.stroke();g.restore()});
    g.fillStyle=hexA('#ffe9a8',.6*a);g.fillRect(p.x-26,p.y+12,52*(K.aeT/K.aeM),3)}
  if(K.bfx)for(const b of K.bfx){const f=1-b.t/.3;g.strokeStyle=hexA('#fff4c0',1-f);g.lineWidth=3*(1-f)+1;g.beginPath();for(let i=0;i<6;i++){const an=i*1.047+.5,r=8+22*f;i?g.lineTo(b.x+Math.cos(an)*r,b.y+Math.sin(an)*r):g.moveTo(b.x+Math.cos(an)*r,b.y+Math.sin(an)*r)}g.closePath();g.stroke()}
  if(K.fly)for(const f of K.fly){const al=f.t/.45;g.save();g.translate(f.x,f.y);g.rotate(f.r);g.fillStyle=hexA('#ffe08a',.8*al);g.beginPath();g.moveTo(0,-20);g.lineTo(14,-11);g.lineTo(12,8);g.lineTo(0,20);g.lineTo(-12,8);g.lineTo(-14,-11);g.closePath();g.fill();g.strokeStyle=hexA('#ffffff',al);g.lineWidth=2;g.stroke();g.restore();
    g.strokeStyle=hexA('#ffe9a8',.4*al);g.lineWidth=8;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x-f.vx*.06,f.y-f.vy*.06);g.stroke()}
  // Comet
  if(K.leap){const L=K.leap,f=Math.min(1,L.t/L.l),pu=.6+.4*Math.sin(T*20),rr=215*(1-.35*f);
    g.strokeStyle=hexA('#ff8a3a',.55*pu);g.lineWidth=3;g.beginPath();g.ellipse(L.x1,L.y1,rr,rr*.4,0,0,6.283);g.stroke();g.fillStyle=hexA('#ff6a1a',.10+.12*f);g.beginPath();g.ellipse(L.x1,L.y1,rr,rr*.4,0,0,6.283);g.fill();
    g.strokeStyle=hexA('#ffd08a',.8);g.lineWidth=2;for(let i=0;i<4;i++){const an=i*1.5708+T*2;g.beginPath();g.moveTo(L.x1+Math.cos(an)*rr*.55,L.y1+Math.sin(an)*rr*.22);g.lineTo(L.x1+Math.cos(an)*rr*.85,L.y1+Math.sin(an)*rr*.34);g.stroke()}
    K.tr=K.tr||[];K.tr.push({x:p.x,y:p.y-30-K.lift});if(K.tr.length>14)K.tr.shift();
    const cx=p.x,cy=p.y-30-K.lift;if(ASC.crisp){ASC.crisp.tail(g,K.tr,17,1,'gold');g.globalCompositeOperation='lighter';ASC.crisp.glint(g,cx,cy,44,T*3,.9,'gold')}else for(let i=1;i<K.tr.length;i++){const a0=K.tr[i-1],a1=K.tr[i],q=i/K.tr.length;g.strokeStyle=hexA(f>.5?'#ffffff':'#ffb35a',.5*q);g.lineWidth=34*q;g.lineCap='round';g.beginPath();g.moveTo(a0.x,a0.y);g.lineTo(a1.x,a1.y);g.stroke()}
    const gr=g.createRadialGradient(cx,cy,0,cx,cy,30);gr.addColorStop(0,hexA('#ffffff',.9));gr.addColorStop(.35,hexA('#ffcf6a',.5));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,30,0,6.283);g.fill();
    if(Math.random()<.8)kitFx(cx,cy,Math.random()<.5?'#ffcf6a':'#ff6a1a',2,120)}else if(K.tr)K.tr=null;
  if(K.flash>0){g.fillStyle=hexA('#fff6e0',.45*K.flash/.25);g.fillRect(0,0,AW,AH)}
  if(ASC.crisp)for(const z of K.arcs)ASC.crisp.bolt(g,z.x0,z.y0,z.x,z.y,Math.min(1,z.t/.16),'blue',1.6,null,11);else for(const z of K.arcs){g.strokeStyle=hexA('#5fc8ff',.5*Math.min(1,z.t/.16));g.lineWidth=6;rlZig(z.x0,z.y0,z.x,z.y,12,7);g.strokeStyle=hexA('#ffffff',Math.min(1,z.t/.16));g.lineWidth=2;rlZig(z.x0,z.y0,z.x,z.y,12,7)}
  g.globalCompositeOperation='source-over';g.restore()}
function kitHud(){const el=$('k_kit');if(!el||!B)return;const K=B.kc,v=K&&K.cd>0&&K.max?Math.ceil(K.cd/K.max*40)/40:0;if(_dc.k_kit!==v){_dc.k_kit=v;el.style.setProperty('--p',v)}}
