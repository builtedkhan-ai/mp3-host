/* ================= BOSS INTRO =================
   Like D4: the fight freezes, the camera swings to the boss and zooms in, black bars slide in,
   and a big name card shows who this is. Tap to skip. Shorter the second time you meet them. */
function biStart(b,name,title,drops,seen){
  const L=SET.fast||seen?1.7:3.0;
  B.intro={b,name,title,drops,t:0,L,roar:0,cx:B.cam.x,cy:B.cam.y};
  B.banner=null;$('banner').style.opacity=0;atkHeld=false;joy.id=null;$('kAtk').classList.remove('on');
  document.body.classList.add('bintro');
}
function biEnd(){const I=B&&B.intro;if(!I)return;B.intro=null;B.zm=1;document.body.classList.remove('bintro');
  if(B.p){B.p.inv=Math.max(B.p.inv||0,.6)}if(I.b&&I.b.hp>0)I.b.t=Math.min(I.b.t,.9);B.shake=Math.max(B.shake,.35)}
function biTick(rdt){const I=B.intro,b=I.b;
  if(!cbFor(b)&&(I.w=(I.w||0)+rdt)<(cbBusyE(b)?10:3)){hudUpdate();return} // the reveal waits until the boss's real body has loaded (up to 10 s while it is still downloading)
  I.t+=rdt;const t=I.t,L=I.L;
  // camera: swing to the boss, hold, swing back to Ren for the last part
  const back=Math.max(0,(t-(L-.45))/.45),go=Math.min(1,t/.45),e=x=>x*x*(3-2*x);
  const fx=b.x,fy=b.y-(b.r||30)*1.2,px=B.p.x,py=B.p.y-30;
  const tx=px+(fx-px)*e(go)*(1-e(back)),ty=py+(fy-py)*e(go)*(1-e(back));
  B.cam.x+=(tx-B.cam.x)*Math.min(1,rdt*7);B.cam.y+=(ty-B.cam.y)*Math.min(1,rdt*7);
  B.zm=1+.32*e(go)*(1-e(back));
  if(!I.roar&&t>.35){I.roar=1;au.sfx('bossRoar');B.shake=.55;buzz([70,40,140]);ring(b.x,b.y-(b.r||30),(b.d&&b.d.bul)||'#ff6a4a',(b.r||30)*3)}
  b.flash=0;for(const f of B.fx){f.l-=rdt*.5}
  B.shake=Math.max(0,B.shake-rdt*1.6);
  if(t>=L)biEnd();
  hudUpdate();
}
function biDraw(){const I=B.intro;if(!I)return;const t=I.t,L=I.L,inA=Math.min(1,t/.35),outA=Math.min(1,Math.max(0,(L-t)/.35)),a=Math.min(inA,outA);
  g.save();g.setTransform(DPR,0,0,DPR,0,0);
  // letterbox bars
  const bh=Math.round(Math.min(H*.13,90)*a);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  // a person boss: their painted portrait slides in beside the name
  {const b=I.b,pid=b&&b.d&&b.d.draw==='person'&&b.d.cast;if(pid&&hasPort(pid)){const sl=1-Math.pow(1-Math.min(1,t/.5),3),land=W>H*1.1;
    const sz=land?Math.min(H*.86,W*.4,560):Math.min(W*.8,H*.38,560),px=land?W*.8+(1-sl)*W*.25:W/2+(1-sl)*W*.3,pb=land?H-bh+sz*.04:H*.68-Math.round(clamp(W*.11,34,64))-6;
    g.save();g.globalAlpha=a*sl;const gl=g.createRadialGradient(px,pb-sz*.5,0,px,pb-sz*.5,sz*.6);gl.addColorStop(0,hexA((b.d.bul)||'#ff5a3a',.22));gl.addColorStop(1,hexA((b.d.bul)||'#ff5a3a',0));g.fillStyle=gl;g.fillRect(px-sz,pb-sz*1.2,sz*2,sz*1.3);
    drawPortAt(pid,px,pb,sz,{flip:land});g.restore()}}
  // dark wash behind the card
  const cy=H*.68;let gr=g.createLinearGradient(0,cy-90,0,cy+70);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,`rgba(0,0,0,${.6*a})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,cy-90,W,160);
  // name: slides up and settles, letters spread out a little over time
  const ct=Math.max(0,t-.3),pop=Math.min(1,ct/.35),ease=1-Math.pow(1-pop,3);
  if(ct>0){
    const fs=Math.round(clamp(W*.11,34,64));g.textAlign='center';g.textBaseline='alphabetic';
    g.globalAlpha=a*ease;
    const sp=Math.min(6,1+ct*2.2);try{g.letterSpacing=sp+'px'}catch(_){}
    g.font=`600 ${fs}px Spectral,Georgia,serif`;const nm=I.name.toUpperCase(),y=cy+(1-ease)*18;
    {const wd=g.measureText(nm).width+sp*nm.length;if(wd>W*.92)g.font=`600 ${Math.max(16,Math.floor(fs*W*.92/wd))}px Spectral,Georgia,serif`}// long names shrink to fit a narrow phone
    g.lineWidth=6;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(nm,W/2,y);
    gr=g.createLinearGradient(0,y-fs,0,y);gr.addColorStop(0,'#fff4d6');gr.addColorStop(.6,'#f0c878');gr.addColorStop(1,'#b0702a');g.fillStyle=gr;g.fillText(nm,W/2,y);
    try{g.letterSpacing='0px'}catch(_){}
    // red lines that grow out from the middle
    const lw=Math.min(W*.42,260)*Math.min(1,ct/.5),ly=y+14,col=(I.b.d&&I.b.d.bul)||'#ff5a3a';
    gr=g.createLinearGradient(W/2-lw,0,W/2+lw,0);gr.addColorStop(0,hexA(col,0));gr.addColorStop(.5,hexA(col,.95));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(W/2-lw,ly,lw*2,2);g.fillRect(W/2-lw*.6,y-fs-10,lw*1.2,1);
    // diamond in the middle of the line
    g.fillStyle='#ffe2a8';g.beginPath();g.moveTo(W/2,ly-5);g.lineTo(W/2+5,ly+1);g.lineTo(W/2,ly+7);g.lineTo(W/2-5,ly+1);g.fill();
    if(I.title){g.globalAlpha=a*Math.min(1,Math.max(0,(ct-.2)/.35));g.font=`italic 400 ${Math.round(fs*.36)}px Spectral,Georgia,serif`;g.fillStyle='#e8dcc4';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(I.title,W/2,ly+30);g.fillText(I.title,W/2,ly+30)}
    if(I.drops){g.globalAlpha=a*Math.min(1,Math.max(0,(ct-.5)/.35));g.font=`600 ${Math.round(clamp(W*.035,12,15))}px "Barlow Condensed",sans-serif`;g.fillStyle='#ffb84a';g.strokeText(I.drops,W/2,ly+52);g.fillText(I.drops,W/2,ly+52)}
  }
  if(t>.6){g.globalAlpha=a*.55;g.font='500 12px "Barlow Condensed",sans-serif';g.textAlign='right';g.fillStyle='#ddd';g.fillText('Tap to skip',W-14,H-bh-10)}
  g.restore();g.globalAlpha=1;
}
/* ---- vibration on hits (phones that allow it; iPhone browsers don't) ---- */
let _bz=0;
function buzz(pat){try{if(SET.vib===false||!navigator.vibrate)return;const n=performance.now();if(n-_bz<70)return;_bz=n;navigator.vibrate(pat)}catch(e){}}
const vibOK=()=>typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
/* ---- button size for the fight pad (Settings) ---- */
const PADS=[1,1.1,1.22];
function padSize(){try{document.documentElement.style.setProperty('--padS',PADS[SET.btn==null?1:SET.btn]||1)}catch(e){}}
/* ---- credits: the character sprites are LPC art and their licences ask for the artists to be named ---- */
/*RELIC*/
/* Relic powers: every Mythical item carries one. State lives in B.rl for the current fight. */
/* effect art helpers (sprites/wfx.js): only downloaded textures and flipbooks, placed, scaled and tinted */
const wT=(...a)=>ASC.wfx.t(g,...a),wB=(...a)=>ASC.wfx.b(g,...a),wS=(...a)=>ASC.wfx.s(g,...a),wR=(...a)=>ASC.wfx.ring(g,...a),wArc=(...a)=>ASC.wfx.arc(g,...a),wBolt=(...a)=>ASC.wfx.bolt(g,...a),wChain=(...a)=>ASC.wfx.chain(g,...a),wAt=(k,t,l)=>ASC.wfx.at(k,t,l);
function rlOn(){return GB().rl||{}}
function rlInit(){if(!B)return;B.rl={n:{},hist:[],ht:0,wake:[],wx:-999,wy:-999,tick:0,tg:null,tg2:null,tr:0,th:0,bw:3,lant:[],la:0,anc:3,pools:[],casts:0,strikes:[],fogT:0,fogCd:0,clouds:[],clkCd:0,ghost:null,ch:[],chCd:0,snap:null,heat:0,ovT:0,ovK:0,bellCd:0,bells:[],keyCd:2,tears:[],waves:[]}}
function rlDps(){return atk()*dmv('patk',1)*(1.6+.5*Math.min(8,P.tier||0))}
function rlHitAll(x,y,r,dmg,kb,stun){const g0=B._gu;B._gu=1;try{rlHitAll0(x,y,r,dmg,kb,stun)}finally{B._gu=g0}}
function rlHitAll0(x,y,r,dmg,kb,stun){for(const e of B.live.slice()){if(e.hp<=0)continue;const d=Math.hypot(e.x-x,e.y-y);if(d<r+e.r){hitEnemy(e,dmg,Math.atan2(e.y-y,e.x-x),e.boss?Math.min(kb,40):kb);if(stun)e.stun=Math.max(e.stun||0,e.boss?Math.min(.35,stun):stun)}}}
function rlC(k){B.rl.n[k]=(B.rl.n[k]||0)+1}
function rlMul(e){return e.frz>B.t?2:1}
function rlTick(dt){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  for(const k of ['fogCd','fogT','clkCd','chCd','bellCd','keyCd','ovT'])if(R[k]>0)R[k]-=dt;
  for(const a of [R.waves,R.bells])for(let i=a.length-1;i>=0;i--){a[i].t+=dt;if(a[i].t>=(a[i].l||.7))a.splice(i,1)}
  for(let i=R.tears.length-1;i>=0;i--){R.tears[i].t+=dt;if(R.tears[i].t>.8)R.tears.splice(i,1)}
  if(R.ghost){R.ghost.t-=dt;if(R.ghost.t<=0)R.ghost=null}
  if(R.snap){R.snap.t+=dt;if(R.snap.t>.45)R.snap=null}
  if(B.ended||p.hp<=0)return;
  R.tick+=dt;const pulse=R.tick>=.5;if(pulse)R.tick-=.5;const D=rlDps();
  // Gannet's Clock: remember the last 2 seconds
  if(on.clock){R.ht+=dt;if(R.ht>=.1){R.ht=0;R.hist.push({x:p.x,y:p.y,hp:p.hp});if(R.hist.length>20)R.hist.shift()}}
  // Tidewalker's Wake
  if(on.wake&&Math.hypot(p.x-R.wx,p.y-R.wy)>20){R.wx=p.x;R.wy=p.y;R.wake.push({x:p.x,y:p.y,t:0,a:rnd(0,6.28)})}
  for(let i=R.wake.length-1;i>=0;i--){R.wake[i].t+=dt;if(R.wake[i].t>=2)R.wake.splice(i,1)}
  if(pulse&&R.wake.length)for(const e of B.live.slice()){if(e.hp<=0)continue;for(const w of R.wake)if(Math.hypot(e.x-w.x,e.y-w.y)<34+e.r){e.slw=.7;rlC('wake');hitEnemy(e,D*.3,0,.01,false);break}}
  // Lamplighter's Tether: the basic attack is a beam
  if(on.teth&&atkHeld){let t=R.tg;if(!t||t.hp<=0||dist(p,t)>440){const n=nearest(p,400);if(n!==t)R.tr=0;t=R.tg=n}
    if(t){R.tr+=dt;R.th-=dt;if(R.th<=0){R.th=.15;rlC('teth');const m=1+Math.min(1.5,R.tr*.45),d=D*.15*m;hitEnemy(t,d,angTo(p,t),10);let t2=null,bd=230;for(const o of B.live){if(o===t||o.hp<=0)continue;const dd=dist(t,o);if(dd<bd){bd=dd;t2=o}}R.tg2=t2;if(t2&&t2.hp>0)hitEnemy(t2,d*.5,angTo(t,t2),6,false);if(Math.random()<.12)au.sfx('bolt')}}}
  else if(on.teth){R.tg=null;R.tg2=null;R.tr=Math.max(0,R.tr-dt*2)}
  // Breakwater Plate
  if(on.brk){R.bw+=dt;if(R.bw>=6){let n=0;for(const e of B.live)if(e.hp>0&&dist(p,e)<170)n++;if(n){R.bw=0;rlC('brk');rlHitAll(p.x,p.y,180,D*2,260,1);R.waves.push({x:p.x,y:p.y,t:0,l:.6,r:190,col:'#d8ecff',k:'slam'});fxS('shock',p.x,p.y,{l:.55,sc:1.9,sy:.6,f0:3,a:.5});fxS('crack',p.x,p.y+6,{l:.6,sc:1.4,sy:.6,a:.6});B.shake=Math.max(B.shake,.5);B.hitstop=Math.max(B.hitstop,.06);puff(p.x,p.y,'#cfd8e0',22);au.sfx('slam')}}}
  // Lantern Choir
  if(on.choir){R.la+=dt*2.4;for(let i=R.lant.length-1;i>=0;i--){R.lant[i]-=dt;if(R.lant[i]<=0)R.lant.splice(i,1)}const n=3+R.lant.length;
    for(let i=0;i<n;i++){const a=R.la+i/n*6.283,lx=p.x+Math.cos(a)*80,ly=p.y-20+Math.sin(a)*50;for(const e of B.live.slice()){if(e.hp<=0||e._lc>B.t)continue;if(Math.hypot(e.x-lx,e.y-e.r-ly)<22+e.r){e._lc=B.t+.45;rlC('choir');hitEnemy(e,D*.38,Math.atan2(e.y-p.y,e.x-p.x),50,false);puff(e.x,e.y-e.r,'#ffb35a',4)}}}}
  // Undertow Anchor
  if(on.anch){R.anc-=dt;if(R.anc<=0){let best=null,bc=0;for(const e of B.live){if(e.hp<=0)continue;let c=0;for(const o of B.live)if(o.hp>0&&dist(e,o)<150)c++;if(c>bc){bc=c;best=e}}if(best){R.anc=8;rlC('anch');R.pools.push({x:best.x,y:best.y,t:0,l:2.6,r:210,tk:.5});fxS('sig',best.x,best.y,{l:2.6,sc:1.6,sy:.55,f0:2,vr:.8,fi:.08,fo:.2,a:.35});au.sfx('wave')}else R.anc=1}}
  for(let i=R.pools.length-1;i>=0;i--){const w=R.pools[i];w.t+=dt;w.tk-=dt;
    for(const e of B.live){if(e.hp<=0)continue;const dx=w.x-e.x,dy=w.y-e.y,d=Math.hypot(dx,dy);if(d<w.r&&d>10){const f=(e.boss?.2:1)*Math.min(240,70+d*1.3)*dt;e.x+=dx/d*f;e.y+=dy/d*f}}
    if(w.tk<=0){w.tk=.5;for(const e of B.live.slice())if(e.hp>0&&dist(e,w)<w.r)hitEnemy(e,D*.2,0,.01,false)}
    if(w.t>=w.l){rlHitAll(w.x,w.y,140,D*2.6,140,.9);R.waves.push({x:w.x,y:w.y,t:0,l:.7,r:170,col:'#6ad8ff',k:'splash'});fxS('shock',w.x,w.y,{l:.6,sc:1.4,sy:.6,f0:3,a:.5});puff(w.x,w.y,'#9fe6ff',26);B.shake=Math.max(B.shake,.4);au.sfx('explode');R.pools.splice(i,1)}}
  // Stormglass Crown strikes
  for(let i=R.strikes.length-1;i>=0;i--){const s=R.strikes[i];if(s.d>0){s.d-=dt;continue}if(!s.done){s.done=1;rlC(s.ax?'thunder':'crown');fxS('zap',s.e.hp>0?s.e.x:s.x,(s.e.hp>0?s.e.y:s.y)-30,{l:.32,sc:.7,f0:2,a:.6});B._gu=1;try{if(s.e.hp>0){s.x=s.e.x;s.y=s.e.y;hitEnemy(s.e,D*1.8,0,.01);s.e.stun=Math.max(s.e.stun||0,s.e.boss?.4:1.2)}if(s.ax)rlHitAll(s.x,s.y,90,D*.7,60,0)}finally{B._gu=0}/* strikes are procs: they don't feed other procs (Dec 21: thunder + linked looped into screen wipes) */puff(s.x,s.y,'#e8f6ff',10);B.shake=Math.max(B.shake,.3)}s.t+=dt;if(s.t>.4)R.strikes.splice(i,1)}
  // Fogwalker's Veil clouds
  for(let i=R.clouds.length-1;i>=0;i--){const c=R.clouds[i];c.t+=dt;if(c.t>=c.l){R.clouds.splice(i,1);continue}if(pulse)for(const e of B.live.slice())if(e.hp>0&&dist(e,c)<c.r+e.r){e.slw=.7;hitEnemy(e,D*.15,0,.01,false)}}
  // Warden's Chain: drop dead links
  if(R.ch.length)R.ch=R.ch.filter(o=>o.hp>0);
  // Saltgate Furnace
  if(on.furn){if(R.ovT>0){R.ovK-=dt;if(R.ovK<=0){R.ovK=.5;rlHitAll(p.x,p.y,135,D*.45,30,0)}if(Math.random()<dt*14)puff(p.x+rnd(-60,60),p.y+rnd(-20,10),'#ff8a3a',1)}else{if(atkHeld)R.heat+=dt*5;if(R.heat>=100){rlC('furn');R.heat=0;R.ovT=5;R.ovK=0;R.waves.push({x:p.x,y:p.y,t:0,l:.5,r:150,col:'#ff8a3a',k:'slam'});addNum(p.x,p.y-90,ASC.loot.RELIC.furn.n,'#ffb36a',1);au.sfx('awaken')}}}
  // Ninth Floor Key
  if(on.key&&!(R.keyCd>0)){let th=false;for(const e of B.live)if(e.hp>0&&dist(p,e)<70+e.r){th=true;break}if(!th)for(const b of B.eb)if(Math.hypot(b.x-p.x,b.y-(p.y-20))<60){th=true;break}
    if(th){let bx=p.x,by=p.y,bs=-1;for(let i=0;i<16;i++){const a=i/16*6.283,x=clamp(p.x+Math.cos(a)*240,60,AW-60),y=clamp(p.y+Math.sin(a)*200,80,AH-40);let m=1e9;for(const e of B.live)if(e.hp>0)m=Math.min(m,Math.hypot(e.x-x,e.y-y));for(const b of B.eb)m=Math.min(m,Math.hypot(b.x-x,b.y-y)*1.5);if(m>bs){bs=m;bx=x;by=y}}
      rlC('key');R.keyCd=5;fxS('vort',p.x,p.y-20,{l:.4,sc:.6,vr:-6,f0:2,a:.5});fxS('vort',bx,by-20,{l:.4,sc:.6,vr:6,f0:2,a:.5,dl:.05});R.tears.push({x:p.x,y:p.y,t:0},{x:bx,y:by,t:0});rlHitAll(p.x,p.y,120,D*1.4,160,.5);p.x=bx;p.y=by;p.inv=Math.max(p.inv||0,.35);au.sfx('blink')}}
}
function rlHurtPre(){const R=B&&B.rl;if(!R)return false;const on=rlOn(),p=B.p;
  if(on.fog&&!(R.fogCd>0)){rlC('fog');R.fogCd=8;R.fogT=1.2;p.inv=1.2;R.clouds.push({x:p.x,y:p.y,t:0,l:3.5,r:110});puff(p.x,p.y-30,'#cfe2ee',24);addNum(p.x,p.y-80,ASC.loot.RELIC.fog.n,'#cfe2ee',1);au.sfx('blink');return true}
  return false}
function rlHurtPost(dmg){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  if(on.brk)R.bw+=1.5;
  if(on.clock&&!(R.clkCd>0)&&R.hist.length>=10&&(dmg>=p.max*.12||p.hp<=p.max*.2)){const h=R.hist[0];R.clkCd=15;rlC('clock');R.ghost={pts:R.hist.map(o=>({x:o.x,y:o.y})).concat([{x:p.x,y:p.y}]),t:.9};p.x=h.x;p.y=h.y;p.hp=Math.max(p.hp,h.hp);p.inv=.9;R.hist=[];ring(p.x,p.y-30,'#ffe9a8',120);addNum(p.x,p.y-90,ASC.loot.RELIC.clock.n,'#ffe9a8',1);au.sfx('awaken')}}
function rlOnHit(e){const R=B&&B.rl;if(!R||R.busy)return;const on=rlOn();
  if(on.chain&&!e.chn&&!(R.chCd>0)&&e.hp>0){e.chn=1;R.ch.push(e);R.ch=R.ch.filter(o=>o.hp>0);
    if(R.ch.length>=4){rlC('chain');const L=R.ch;let cx=0,cy=0;for(const o of L){cx+=o.x;cy+=o.y}cx/=L.length;cy/=L.length;R.snap={pts:L.map(o=>({x:o.x,y:o.y-o.r})),cx,cy:cy-20,t:0};fxS('zap',cx,cy-20,{l:.34,sc:.8,f0:2,a:.55});R.busy=1;
      for(const o of L.slice()){o.chn=0;if(o.hp<=0)continue;if(!o.boss){o.x+=(cx-o.x)*.65;o.y+=(cy-o.y)*.65}hitEnemy(o,rlDps()*1.6,0,.01);o.stun=Math.max(o.stun||0,o.boss?.3:1)}
      R.busy=0;R.ch=[];R.chCd=1;ring(cx,cy,'#c9d2da',140);B.shake=Math.max(B.shake,.35);au.sfx('tslam')}}}
function rlOnKill(e){const R=B&&B.rl;if(!R)return;const on=rlOn();
  if(on.choir&&R.lant.length<3)R.lant.push(5);
  if(on.bell&&!(R.bellCd>0)){rlC('bell');R.bellCd=.5;fxS('pulse',e.x,e.y-e.r,{l:.5,sc:1.1,a:.45});R.bells.push({x:e.x,y:e.y,t:0,l:.8});for(const o of B.live){if(o.hp<=0||o===e)continue;if(dist(o,e)<150){const s=o.boss?.35:1.4;o.stun=Math.max(o.stun||0,s);o.frz=B.t+s}}au.sfx('orb')}}
function rlOnCast(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;
  if(on.furn&&!(R.ovT>0))R.heat+=20;
  if(on.crown){R.casts++;if(R.casts%3===0){const c=B.live.filter(e=>e.hp>0&&dist(p,e)<540).sort((a,b)=>dist(p,a)-dist(p,b)).slice(0,5);c.forEach((e,i)=>R.strikes.push({e,x:e.x,y:e.y,d:i*.09,t:0,done:0}));if(c.length)au.sfx('bolt')}}}
/* a jag of lightning between two points: Kenney's lightning textures (ASC.wfx.bolt), in the colour last set as the stroke */
function rlZig(x1,y1,x2,y2,amp,n){const c=typeof g.strokeStyle==='string'?g.strokeStyle:'#cfefff';try{ASC.wfx.bolt(g,x1,y1,x2,y2,c,1,Math.max(.35,(amp||6)/10))}catch(e){}}
function rlTx(n,col,x,y,w,h,rot,al,add){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;g.save();if(add!==false)g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(t,-w/2,-h/2,w,h);g.restore()}
/* a stretched texture from (x1,y1) to (x2,y2), h thick */
function rlTxLine(n,col,x1,y1,x2,y2,h,al){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;const d=Math.hypot(x2-x1,y2-y1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));g.drawImage(t,0,-h/2,d,h);g.restore()}
function rlDrawUnder(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // wake: charged water rings left on the ground (Kenney rings and sparks, Cethiel pulse)
  for(const w of R.wake){const f=w.t/2,a=(1-f)*.85;wR(w.x,w.y,30+f*16,12+f*7,'#2aa8d8',a*.75);wR(w.x,w.y,16+f*10,6+f*4,'#e8fbff',a*.45,'circle_05');
    wS('pulse',2+f*2.9,w.x,w.y,(62+f*32)*1.3,{sy:.4,al:a*.5,tint:'#5fd0ff'});if(((T*12+w.a*5)|0)%3===0)wT('spark_07','#bff3ff',w.x,w.y-2,60,22,w.a*.3,a*.8)}
  // whirlpools: Cethiel's vortex flipbook, spun and laid on the ground, with Kenney twirls over it
  for(const w of R.pools){const f=Math.min(1,w.t/.3),sh=w.t>w.l-.25?(w.l-w.t)/.25:1,al=f*sh;g.save();g.translate(w.x,w.y);g.scale(1,.5);
    wS('vort',2+((w.t*8)|0)%3,0,0,w.r*2.5*f,{rot:-w.t*5,al:.95*al,blend:null});wS('vort',2+((w.t*8+1)|0)%3,0,0,w.r*2.2*f,{rot:-w.t*7+1,al:.55*al});
    wT('twirl_01','#6ad8ff',0,0,w.r*2.3*f,w.r*2.3*f,-w.t*6,.6*al);wT('twirl_01','#e8fbff',0,0,w.r*1.4*f,w.r*1.4*f,-w.t*9+2,.4*al);g.restore()}
  // fog clouds: Thomas Iche's cloud flipbook and Kenney smoke, normal blending so they read as fog
  for(const c of R.clouds){const a=Math.min(1,c.t/.25)*Math.min(1,(c.l-c.t)/.6);for(let k=0;k<4;k++){const an=k*1.57+c.t*.3;wS('wIcCloud',wAt('wIcCloud',c.t*.6+k*.37,1),c.x+Math.cos(an)*c.r*.38,c.y-12+Math.sin(an)*c.r*.16,c.r*1.25,{sy:.62,al:.42*a,blend:null,tint:k%2?'#cfe2ee':'#9fb8c8'})}
    for(let k=0;k<3;k++){const an=k*2.1+c.t*.4;wT(k%2?'smoke_04':'smoke_07',k%2?'#cfe2ee':'#9fb8c8',c.x+Math.cos(an)*c.r*.45,c.y-8+Math.sin(an)*c.r*.2,c.r*1.3,c.r*.8,an,.28*a,null)}}
  // ground waves: slams are Flare's quake ring and Cethiel's ground crack; splashes are Cethiel's shock ring
  for(const w of R.waves){const f=w.t/w.l,r=w.r*(.2+.8*Math.sqrt(f));
    if(w.k==='slam'){wS('wFlQuake',Math.min(3,1+f*3.2),w.x,w.y,w.r*2.5,{sy:.95,al:1-f*.8,blend:null});if(f<.55)wS('crack',f*8,w.x,w.y,w.r*1.5,{sy:.5,al:(1-f/.55)*.9,tint:w.col});
      if(f<.5){wT('scorch_01',w.col,w.x,w.y,w.r*1.6*Math.sqrt(f*2),w.r*.8*Math.sqrt(f*2),0,(1-f*2)*.6);wT('dirt_03','#d8c8a8',w.x,w.y-10,w.r*1.2*Math.sqrt(f*2),w.r*1.2*Math.sqrt(f*2),f*2,(1-f*2)*.5,null)}}
    else{wS('shock',2+f*8,w.x,w.y,r*2.2,{sy:.5,al:(1-f)*.95,tint:w.col});wR(w.x,w.y,r*.82,r*.41,'#ffffff',(1-f)*.4)}}
  // bell ripples: Cethiel's shock ring three times, with a Kenney star on the ring
  for(const b of R.bells){const f=b.t/b.l;if(f<.35)wT('star_08','#e8fbff',b.x,b.y-30,90*(1-f*2),90*(1-f*2),0,1-f/.35);
    for(let k=0;k<3;k++){const ff=f-k*.15;if(ff>0)wS('shock',2+Math.min(8,ff*10),b.x,b.y,300*ff/.36*.72,{sy:.5,al:(1-ff)*.75,tint:'#bfe9ff'})}}
  // furnace: a ring of fire while overheated (CodeManu's fire ring, Iche's flames), a heat meter at the feet
  if(on.furn){
    if(R.ovT>0){const fl=.75+.25*Math.sin(T*22);wS('wCmFireRing',wAt('wCmFireRing',T,1),p.x,p.y,135*2/.86,{sy:.42,al:.9*fl});wT('fire_01','#ff6a1a',p.x,p.y,300,126,T*.8,.3*fl);
      for(let k=0;k<10;k++){const a=k*.628+T*.6;wS('wIcFlame1',wAt('wIcFlame1',T+k*.31,1),p.x+Math.cos(a)*135,p.y+Math.sin(a)*135*.42-20,40,{al:.95*fl})}}
    else if(R.heat>0){wR(p.x,p.y,40,17,'#000000',.5,'circle_02');wArc(p.x,p.y,40,17,-1.57,-1.57+6.283*R.heat/100,R.heat>75?'#ff6a1a':'#ffb35a',1)}}
  // breakwater: charge mark
  if(on.brk&&R.bw>=4.5)wR(p.x,p.y,48,20,'#d8ecff',.45+.35*Math.sin(T*10));
  g.restore()}
function rlDrawTop(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // frozen enemies: Flare's freeze crystals around the body
  for(const e of B.live)if(e.frz>B.t&&e.hp>0){const a=Math.min(1,(e.frz-B.t)*2),fr=((e.ph||0)*7|0)%3;wS('wFlIce',fr,e.x,e.y-e.r*.9,e.r*3.1,{al:.92*a,blend:null});wT('light_01','#aee4ff',e.x,e.y-e.r,e.r*3.4,e.r*3.4,0,.25*a)}
  // chains: Flare's painted chain from Ren to each hooked enemy
  if(R.ch.length)for(const e of R.ch){if(e.hp<=0)continue;const x1=p.x,y1=p.y-26,x2=e.x,y2=e.y-e.r,d=Math.hypot(x2-x1,y2-y1);wChain(x1,y1,x2,y2,.95,Math.min(40,d*.12));wT('flare_01','#e8eef4',x2,y2,40,40,0,.7)}
  if(R.snap){const s=R.snap,f=s.t/.45;for(const q of s.pts){const k=Math.min(1,f*3);wB('trace_07','#e8eef4',q.x+(s.cx-q.x)*k,q.y+(s.cy-q.y)*k,s.cx,s.cy,14,1-f)}wT('star_06','#ffffff',s.cx,s.cy,80*(1-f),80*(1-f),f*3,1-f)}
  // tether beam: Kenney streaks and lightning between Ren and the target
  if(on.teth&&R.tg&&R.tg.hp>0&&atkHeld){const t=R.tg,x1=p.x,y1=p.y-24,x2=t.x,y2=t.y-t.r,m=Math.min(1,R.tr/3.3),sd=(T*24)|0;
    wB('trace_03','#5fc8ff',x1,y1,x2,y2,40+30*m,.55);wBolt(x1,y1,x2,y2,'#7fe6ff',.9,1+.6*m,sd);wB('spark_07',sd%2?'#e8fbff':'#bff0ff',x1,y1,x2,y2,34+26*m,1);
    wT('star_08','#ffffff',x2,y2,60+40*m,60+40*m,T*3,.9);wT('spark_02','#bff3ff',x2,y2,70+30*m,70+30*m,sd*1.3,.8);wT('flare_01','#bff0ff',x1,y1,50,50,0,.8);wT('light_01','#bff0ff',x2,y2,50+30*m,50+30*m,0,.5);
    const t2=R.tg2;if(t2&&t2.hp>0){wBolt(x2,y2,t2.x,t2.y-t2.r,'#9fefff',.8,.8,sd+1);wT('star_06','#e8fbff',t2.x,t2.y-t2.r,44,44,0,.8)}}
  // lanterns: floating flames (Iche's flame flipbook in a Kenney glow)
  if(on.choir){const n=3+R.lant.length;for(let i=0;i<n;i++){const a=R.la+i/n*6.283,x=p.x+Math.cos(a)*80,y=p.y-20+Math.sin(a)*50-18,fl=.8+.2*Math.sin(T*13+i*2);
    wT('light_01','#ff9a3a',x,y,64*fl,64*fl,0,.55);wT('flare_01','#ffb04a',x,y,70*fl,70*fl,0,.6);wS('wIcFlame1',wAt('wIcFlame1',T+i*.27,1),x,y-6,34,{al:1});wT('star_06','#fff4d0',x,y+2,16,16,T*2+i,.8)}}
  // lightning strikes from the sky: Flare's thunderstrike, Reactorcore's zap where it lands
  for(const s of R.strikes){if(s.d>0||!s.done)continue;const f=s.t/.4;
    wS('wFlThunder',f*5.5,s.x,s.y,150,{own:1,h:660,al:1});wBolt(s.x,s.y-640,s.x,s.y-10,'#8fd8ff',(1-f)*.7,1.6,(s.x|0)%4);
    wS('zap',2+f*4.5,s.x,s.y-24,140*(1-f*.3),{al:1-f*.6});wT('scorch_03','#9fe8ff',s.x,s.y-8,150*(.5+f),70*(.5+f),0,.7*(1-f));wT('star_09','#ffffff',s.x,s.y-20,120*(1-f),120*(1-f),0,1-f)}
  // seam tears: a dark slit (Kenney streak, normal blending) with violet light round it
  for(const t of R.tears){const f=t.t/.8,h=80*(f<.2?f/.2:1),w=(f<.2?f/.2:1-((f-.2)/.8))*9;
    wT('light_01','#b28cff',t.x,t.y-40,w*6+12,h*1.4,0,.45*(1-f));wT('trace_03','#14062a',t.x,t.y-40,w*2.6+3,h*1.05,0,.95*(1-f),null);wT('trace_03','#e2d2ff',t.x,t.y-40,w*1.2+6,h*1.2,0,.9*(1-f));
    if(f<.3)wT('magic_03','#e2d2ff',t.x,t.y-40,100*(1-f),100*(1-f),f*4,1-f/.3)}
  // the path time ran back along: Kenney glints along it, Cethiel's gold dial over Ren
  if(R.ghost){const q=R.ghost.pts,a=R.ghost.t/.9;for(let i=0;i<q.length;i+=2){const k=i/q.length;wT('circle_05','#ffe9a8',q[i].x,q[i].y-20,10,10,0,.8*a);if(i%4===0)wT('smoke_07','#ffe9a8',q[i].x,q[i].y-30,26,52,0,.3*a*k,null)}
    wT('twirl_01','#ffe9a8',p.x,p.y-30,120,120,a*14,.6*a);wT('light_01','#ffe9a8',p.x,p.y-30,150*(1.5-a),150*(1.5-a),0,.45*a);wS('sigG',3,p.x,p.y-90,44,{rot:-a*12,al:a})}
  // fog form: Kenney smoke and Iche's cloud flipbook around Ren
  if(R.fogT>0){const a=Math.min(1,R.fogT/.4);wT('smoke_07','#dfeaf2',p.x,p.y-30,90,100,T*.7,.45*a,null);wT('smoke_04','#ffffff',p.x,p.y-34,70,80,-T,.3*a,null);
    for(let k=0;k<3;k++){const an=T*2+k*2.1;wS('wIcCloud',wAt('wIcCloud',T*.5+k*.4,1),p.x+Math.cos(an)*18,p.y-30+Math.sin(an)*22,56,{al:.4*a,blend:null,tint:'#dfeaf2'})}}
  g.restore()}
/*RELICEND*/
/*ASX*/
/* New aspects: status effects (fire, frost, rot), strikes, holes, a hound, and risk/reward damage. State in B.rl.ax. */
function axS(){const R=B&&B.rl;if(!R)return null;if(!R.ax)R.ax={holes:[],rot:[],hc:0,stillT:0,lx:B.p.x,ly:B.p.y,sc:0,bloodT:0,hound:null,pk:0};return R.ax}
function asxMul(e){const as=asOn(),X=axS();let m=1;if(as.glass)m*=1.5;if(X){if(as.still)m*=1+Math.min(.8,X.stillT*.27);if(as.blood&&X.bloodT>0)m*=1.6}return m}
function asxTakenMul(){return asOn().glass?1.35:1}
function axDot(e,d){B._dot=1;try{hitEnemy(e,d,0,.01,false)}finally{B._dot=0}}
function asxOnHit(e){if(B._dot)return;const as=asOn(),X=axS();if(!X)return;
  if(as.ember){if(!(e.brn>0))rlC('ember');e.brn=3}
  if(as.venom){rlC('venom');e.psn=Math.min(10,(e.psn||0)+1);e.psT=4}
  if(as.frost&&e.hp>0){e.slw=Math.max(e.slw||0,1.2);e.chl=(e.chl||0)+1;if(e.chl>=5){rlC('frost');e.chl=0;const s=e.boss?.4:1.5;e.stun=Math.max(e.stun||0,s);e.frz=B.t+s;puff(e.x,e.y-e.r,'#cfefff',8);fxS('cring',e.x,e.y-e.r,{l:.35,sc:.45,f0:1,a:.5})}}
  if(as.thunder&&!B._gu&&!B._arc){X.hc++;if(X.hc>=10){X.hc=0;B.rl.strikes.push({e,x:e.x,y:e.y,d:0,t:0,done:0,ax:1})}}
  if(as.storm&&X.sc>=1){rlC('storm');X.sc=0;const p=B.p;B._dot=1;try{rlHitAll(p.x,p.y,160,rlDps()*1.5,120,.4)}finally{B._dot=0}B.rl.waves.push({x:p.x,y:p.y,t:0,l:.5,r:170,col:'#9fe0ff',k:'storm'});fxS('zap',p.x,p.y-24,{l:.36,sc:1,f0:2,a:.5});fxS('cring',p.x,p.y,{l:.4,sc:1.2,sy:.6,a:.4});X.zap={t:.3,pts:B.live.filter(o=>o.hp>0&&dist(o,p)<180).slice(0,8).map(o=>({x:o.x,y:o.y-o.r}))};au.sfx('bolt');B.shake=Math.max(B.shake,.25)}
  if(as.cull&&!e.boss&&e.hp>0&&e.hp<e.max*.15){rlC('cull');e.hp=0;fxS('xcut',e.x,e.y-e.r,{l:.3,sc:.6,a:.7});addNum(e.x,e.y-e.r*2-20,'✕','#ff8a8a',1);const p=B.p;if(p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.01)}}
function asxOnKill(e){const as=asOn(),X=axS();if(!X)return;
  if(as.ember&&e.brn>0){let n=0;for(const o of B.live)if(o!==e&&o.hp>0&&dist(o,e)<120){o.brn=3;n++}puff(e.x,e.y-e.r,'#ff8a3a',10);if(n)B.rl.waves.push({x:e.x,y:e.y,t:0,l:.4,r:120,col:'#ff8a3a',k:'fire'})}
  if(as.venom&&(e.psn||0)>=3&&X.rot.length<8)X.rot.push({x:e.x,y:e.y,t:0,l:3,r:90});
  if(as.grav&&X.holes.length<6&&rlC('grav')!==1)(fxS('vort',e.x,e.y,{l:2,sc:.7,sy:.6,vr:-4,f0:2,fi:.1,fo:.2,a:.35}),X.holes.push({x:e.x,y:e.y,t:0,l:2}))}
function asxOnCast(){xuOnCast();const as=asOn(),X=axS();if(!X)return;if(as.blood){const p=B.p,c=Math.round(p.max*.06);if(p.hp>c+1){p.hp-=c;addNum(p.x,p.y-60,'-'+c,'#d0384a')}X.bloodT=3;rlC('blood')}}
function asxTick(dt){const X=axS();if(!X||B.ended)return;const as=asOn(),p=B.p,D=rlDps();
  X.pk+=dt;const pulse=X.pk>=.5;if(pulse)X.pk-=.5;if(X.bloodT>0)X.bloodT-=dt;if(X.zap){X.zap.t-=dt;if(X.zap.t<=0)X.zap=null}
  // fire and rot ticks (these run whatever is worn, so effects already on enemies finish)
  if(pulse)for(const e of B.live.slice()){if(e.hp<=0)continue;if(e.brn>0)axDot(e,D*.13);if(e.hp>0&&e.psn>0)axDot(e,D*.032*e.psn)}
  for(const e of B.live){if(e.brn>0)e.brn-=dt;if(e.psT>0){e.psT-=dt;if(e.psT<=0)e.psn=0}}
  for(let i=X.rot.length-1;i>=0;i--){const c=X.rot[i];c.t+=dt;if(c.t>=c.l){X.rot.splice(i,1);continue}if(pulse)for(const e of B.live)if(e.hp>0&&dist(e,c)<c.r+e.r){e.psn=Math.min(10,(e.psn||0)+2);e.psT=4}}
  for(let i=X.holes.length-1;i>=0;i--){const h=X.holes[i];h.t+=dt;if(h.t>=h.l){X.holes.splice(i,1);continue}for(const e of B.live){if(e.hp<=0||e.boss)continue;const dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy);if(d<140&&d>8){const f=Math.min(200,40+(140-d)*1.6)*dt;e.x+=dx/d*f;e.y+=dy/d*f}}}
  // standing still
  const mv=Math.hypot(p.x-X.lx,p.y-X.ly);X.lx=p.x;X.ly=p.y;
  if(as.still){if((B.mvIn||0)>.15||!atkHeld)X.stillT=0;else{X.stillT+=dt;if(X.stillT>2&&!X.sn){X.sn=1;rlC('still')}}}
  if(as.storm&&X.sc<1)X.sc=Math.min(1,X.sc+mv/650);
  // the hound
  if(as.hound){let h=X.hound;if(!h)h=X.hound={x:p.x-40,y:p.y+10,tg:null,cd:0,face:1,run:0,bite:0};h.cd-=dt;h.bite=Math.max(0,h.bite-dt);
    if(!h.tg||h.tg.hp<=0||dist(h.tg,p)>520){h.tg=null;let bd=420;for(const e of B.live){if(e.hp<=0||e.spawnT>0)continue;const d=dist(e,h);if(d<bd&&dist(e,p)<480){bd=d;h.tg=e}}}
    let tx=p.x-50*(h.face||1),ty=p.y+12;if(h.tg){tx=h.tg.x-(h.tg.x>h.x?1:-1)*(h.tg.r+14);ty=h.tg.y}
    const dx=tx-h.x,dy=ty-h.y,d=Math.hypot(dx,dy),sp=h.tg?380:300;if(d>4){const s=Math.min(d,sp*dt);h.x+=dx/d*s;h.y+=dy/d*s;h.run+=s;if(Math.abs(dx)>2)h.face=dx>0?1:-1}
    if(h.tg&&dist(h,h.tg)<h.tg.r+26&&h.cd<=0){h.cd=.55;h.bite=.18;rlC('hound');hitEnemy(h.tg,D*.55,Math.atan2(h.tg.y-h.y,h.tg.x-h.x),70);h.face=h.tg.x>h.x?1:-1}}
  else X.hound=null}
function asxDrawUnder(){const X=axS();if(!X)return;const as=asOn(),p=B.p;g.save();
  // rot clouds: Thomas Iche's wispy smoke, tinted green
  for(const c of X.rot){const a=Math.min(1,c.t/.3)*Math.min(1,(c.l-c.t)/.5);for(let k=0;k<3;k++){const an=k*2.1+c.t*.5;wS('wIcWisp',wAt('wIcWisp',c.t*.7+k*.3,1),c.x+Math.cos(an)*c.r*.35,c.y-8+Math.sin(an)*c.r*.16,c.r*1.25,{sy:.7,al:.6*a,blend:null,tint:k%2?'#7fbf3a':'#4f8a2a'})}}
  // holes: CodeManu's vortex, tinted violet, laid on the ground
  for(const h of X.holes){const f=h.t/h.l,a=Math.min(1,h.t/.2)*Math.min(1,(h.l-h.t)/.3);g.save();g.translate(h.x,h.y);g.scale(1,.5);
    wS('vort',3,0,0,110*(1-f*.3),{rot:-h.t*4,al:.9*a,blend:null,tint:'#4a2a8a'});wS('vort',2+((h.t*8)|0)%3,0,0,140*(1-f*.3),{rot:-h.t*6+1,al:.75*a,tint:'#a77bff'});wT('twirl_01','#c9a8ff',0,0,120*(1-f*.3),120*(1-f*.3),-h.t*8,.5*a);g.restore()}
  if(as.still&&X.stillT>0){const m=Math.min(1,X.stillT/3);wR(p.x,p.y,34+12*m,(34+12*m)*.42,'#ffe28a',.35+.6*m);if(m>=1)wT('light_01','#ffe28a',p.x,p.y,110,46,0,.35)}
  for(const e of B.live)if(e.chl>0&&e.hp>0&&!(e.frz>B.t))wR(e.x,e.y,e.r*1.3,e.r*.52,'#aee4ff',.3+.14*e.chl);
  g.restore()}
function asxDrawTop(){const X=axS();if(!X)return;const as=asOn(),p=B.p;g.save();
  // burning and rotting enemies: Iche's flames, Kenney bubbles
  for(const e of B.live){if(e.hp<=0)continue;const top=e.y-e.r*2.2;
    if(e.brn>0){wT('light_01','#ff7a2a',e.x,top+e.r*.6,e.r*3.6,e.r*3.6,0,.55);for(let k=0;k<3;k++)wS('wIcFlame1',wAt('wIcFlame1',T+k*.29+(e.ph||0),1),e.x+(k-1)*e.r*.6,top+e.r*.2,e.r*(k===1?3:2.3),{al:1})}
    if(e.psn>0){for(let k=0;k<Math.min(4,1+(e.psn>>2));k++){const t=(T*.8+k*.27+(e.ph||0))%1;wT('circle_03','#bff07a',e.x+Math.sin(k*2.1+(e.ph||0))*e.r*.6,top-t*26,12+4*(k%2),12+4*(k%2),0,1-t);wT('light_01','#9fe05a',e.x+Math.sin(k*2.1+(e.ph||0))*e.r*.6,top-t*26,22,22,0,.5*(1-t))}
      if(e.psn>=5){g.fillStyle='#bff07a';g.font='600 13px sans-serif';g.textAlign='center';g.fillText(e.psn,e.x+e.r+8,top)}}}
  // storm charge: Flare's crackling ball over Ren
  if(as.storm&&X.sc>=1)wS('wFlLight',wAt('wFlLight',T,1),p.x,p.y-32,64,{al:.85});
  if(X.zap){const a=X.zap.t/.3;for(const q of X.zap.pts)wBolt(p.x,p.y-28,q.x,q.y,'#cfefff',a,.7)}
  // blood price aura: CodeManu's wavy aura, tinted dark red
  if(as.blood&&X.bloodT>0){const a=Math.min(1,X.bloodT);wT('light_01','#d0384a',p.x,p.y-34,110,140,0,.5*a);wS('wFlSparkR',wAt('wFlSparkR',T,1),p.x,p.y-10,90,{al:a,own:1})}
  // the lamp-hound: the wolf from "Wolf monsters animated" (Danimal, Micket, Poss), lit gold
  const h=X.hound;if(h){wT('light_01','#ffb35a',h.x,h.y-18,96,60,0,.55);const o=cbGet('a1_deacon',1);
    if(o){const an=h.bite>0?'swing':'run',F=o.D.fr[an]||o.D.fr.stance;cbDraw(o,h,an,(h.run*.12|0)%F.length,h.face<0?Math.PI:0,.62,{tint:'#ffd27a',tintA:.55,aura:'#ffb35a'})}
    else wT('flare_01','#ffd27a',h.x,h.y-18,60,60,0,.8)}
  g.restore()}
/*ASXEND*/
