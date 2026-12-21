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
function rlZig(x1,y1,x2,y2,amp,n){const nx=-(y2-y1),ny=x2-x1,l=Math.hypot(nx,ny)||1;g.beginPath();g.moveTo(x1,y1);for(let i=1;i<n;i++){const f=i/n,o=(Math.random()*2-1)*amp*Math.sin(f*Math.PI);g.lineTo(x1+(x2-x1)*f+nx/l*o,y1+(y2-y1)*f+ny/l*o)}g.lineTo(x2,y2);g.stroke()}
function rlTx(n,col,x,y,w,h,rot,al,add){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;g.save();if(add!==false)g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(t,-w/2,-h/2,w,h);g.restore()}
/* a stretched texture from (x1,y1) to (x2,y2), h thick */
function rlTxLine(n,col,x1,y1,x2,y2,h,al){const t=ASC.fxTex&&ASC.fxTex(n,col);if(!t||al<=0)return;const d=Math.hypot(x2-x1,y2-y1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));g.drawImage(t,0,-h/2,d,h);g.restore()}
function rlDrawUnder(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // wake: charged water rings on the ground
  for(const w of R.wake){const f=w.t/2,a=(1-f)*.85;g.fillStyle=hexA('#2aa8d8',a*.4);g.beginPath();g.ellipse(w.x,w.y,30+f*16,12+f*7,0,0,6.283);g.fill();g.strokeStyle=hexA('#8ff0ff',a);g.lineWidth=2.5;g.stroke();g.strokeStyle=hexA('#e8fbff',a*.6);g.lineWidth=1.2;g.beginPath();g.ellipse(w.x,w.y,16+f*10,6+f*4,0,0,6.283);g.stroke();
    if(Math.random()<.05){g.strokeStyle=hexA('#e8fbff',a);g.lineWidth=1.2;rlZig(w.x-14,w.y,w.x+14,w.y+rnd(-4,4),5,4)}
    rlTx('circle_05','#2aa8d8',w.x,w.y,70,28,0,a*.5);if(((T*12+w.a*5)|0)%3===0)rlTx('spark_07','#bff3ff',w.x,w.y-2,60,22,w.a*.3,a*.8)}
  // whirlpools
  for(const w of R.pools){const f=Math.min(1,w.t/.3),sh=w.t>w.l-.25?(w.l-w.t)/.25:1;g.save();g.translate(w.x,w.y);g.scale(1,.5);
    g.fillStyle=hexA('#0b3550',.45*f*sh);g.beginPath();g.arc(0,0,w.r*f,0,6.283);g.fill();
    g.lineWidth=3;for(let k=0;k<4;k++){g.strokeStyle=hexA(k%2?'#6ad8ff':'#d8f6ff',.55*f*sh);g.beginPath();const r0=w.r*f*(1-k*.2),a0=-w.t*(5+k*1.5)+k*1.6;g.arc(0,0,r0,a0,a0+3.4);g.stroke()}
    g.fillStyle=hexA('#020a10',.7*f);g.beginPath();g.arc(0,0,22+8*Math.sin(w.t*9),0,6.283);g.fill();
    rlTx('twirl_01','#6ad8ff',0,0,w.r*2.3*f,w.r*2.3*f,-w.t*6,.7*f*sh);rlTx('twirl_01','#e8fbff',0,0,w.r*1.4*f,w.r*1.4*f,-w.t*9+2,.45*f*sh);g.restore()}
  // fog clouds
  for(const c of R.clouds){const a=Math.min(1,c.t/.25)*Math.min(1,(c.l-c.t)/.6);for(let k=0;k<4;k++){const an=k*1.57+c.t*.3;rlTx(k%2?'smoke_04':'smoke_07',k%2?'#cfe2ee':'#9fb8c8',c.x+Math.cos(an)*c.r*.35,c.y-10+Math.sin(an)*c.r*.15,c.r*1.5,c.r*1.0,an,.35*a,false)}for(let k=0;k<6;k++){const an=k*1.05+c.t*.4;g.fillStyle=hexA(k%2?'#cfe2ee':'#9fb8c8',.16*a);g.beginPath();g.ellipse(c.x+Math.cos(an)*c.r*.45,c.y+Math.sin(an)*c.r*.22,c.r*.55,c.r*.3,0,0,6.283);g.fill()}}
  // ground waves (slams, splashes)
  for(const w of R.waves){const f=w.t/w.l,r=w.r*(.2+.8*Math.sqrt(f));g.save();g.translate(w.x,w.y);g.scale(1,.5);g.strokeStyle=hexA(w.col,(1-f)*.9);g.lineWidth=10*(1-f)+2;g.beginPath();g.arc(0,0,r,0,6.283);g.stroke();g.strokeStyle=hexA('#ffffff',(1-f)*.6);g.lineWidth=2;g.beginPath();g.arc(0,0,r*.82,0,6.283);g.stroke();
    if(w.k==='slam'&&f<.5){rlTx('scorch_01',w.col,0,0,w.r*1.6*Math.sqrt(f*2),w.r*1.6*Math.sqrt(f*2),0,(1-f*2)*.6);rlTx('dirt_03','#d8c8a8',0,-10,w.r*1.2*Math.sqrt(f*2),w.r*1.2*Math.sqrt(f*2),f*2,(1-f*2)*.5,false)}
    if(w.k==='slam'){g.strokeStyle=hexA(w.col,(1-f)*.7);g.lineWidth=3;for(let k=0;k<8;k++){const a=k*.785+.3;g.beginPath();g.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);g.lineTo(Math.cos(a+.1)*r*.6,Math.sin(a+.1)*r*.6);g.lineTo(Math.cos(a-.05)*r*.9,Math.sin(a-.05)*r*.9);g.stroke()}}g.restore()}
  // bell ripples
  for(const b of R.bells){const f=b.t/b.l;if(f<.35)rlTx('star_08','#e8fbff',b.x,b.y-30,90*(1-f*2),90*(1-f*2),0,1-f/.35);g.save();g.translate(b.x,b.y);g.scale(1,.5);for(let k=0;k<3;k++){const ff=f-k*.15;if(ff>0)rlTx('circle_02','#bfe9ff',0,0,150*ff/.36*2,150*ff/.36*2,0,(1-ff)*.6)}g.restore();for(let k=0;k<3;k++){const ff=f-k*.15;if(ff<=0)continue;g.save();g.translate(b.x,b.y);g.scale(1,.5);g.strokeStyle=hexA('#bfe9ff',(1-ff)*.7);g.lineWidth=2;g.beginPath();g.arc(0,0,150*ff,0,6.283);g.stroke();g.restore()}}
  // furnace: heat gauge at the feet, burning ring while hot
  if(on.furn){g.save();g.translate(p.x,p.y);g.scale(1,.42);
    if(R.ovT>0){const fl=.75+.25*Math.sin(T*22);rlTx('fire_01','#ff6a1a',0,0,300,300,T*.8,.35*fl);for(let k=0;k<10;k++){const a=k*.628+T*.6;g.save();g.scale(1,1/.42);rlTx('flame_02',k%2?'#ffb04a':'#ff7a2a',Math.cos(a)*135,Math.sin(a)*135*.42-18,34,46+10*Math.sin(T*18+k),0,.85*fl);g.restore()}g.fillStyle=hexA('#ff6a1a',.14*fl);g.beginPath();g.arc(0,0,135,0,6.283);g.fill();g.strokeStyle=hexA('#ffb35a',.75*fl);g.lineWidth=4;g.setLineDash([18,10]);g.lineDashOffset=-T*80;g.beginPath();g.arc(0,0,135,0,6.283);g.stroke();g.setLineDash([])}
    else if(R.heat>0){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=7;g.beginPath();g.arc(0,0,40,0,6.283);g.stroke();g.strokeStyle=R.heat>75?'#ff6a1a':'#ffb35a';g.lineWidth=5;g.beginPath();g.arc(0,0,40,-1.57,-1.57+6.283*R.heat/100);g.stroke()}
    g.restore()}
  // breakwater: charge mark
  if(on.brk&&R.bw>=4.5){g.save();g.translate(p.x,p.y);g.scale(1,.42);g.strokeStyle=hexA('#d8ecff',.25+.25*Math.sin(T*10));g.lineWidth=3;g.beginPath();g.arc(0,0,48,0,6.283);g.stroke();g.restore()}
  g.restore()}
function rlDrawTop(){const R=B&&B.rl;if(!R)return;const on=rlOn(),p=B.p;g.save();
  // frozen enemies
  for(const e of B.live)if(e.frz>B.t&&e.hp>0){const a=Math.min(1,(e.frz-B.t)*2);g.fillStyle=hexA('#aee4ff',.32*a);g.strokeStyle=hexA('#e8fbff',.8*a);g.lineWidth=1.5;g.beginPath();const h=e.r*2.6,w=e.r*1.25;g.moveTo(e.x,e.y-h);g.lineTo(e.x+w,e.y-h*.62);g.lineTo(e.x+w*.8,e.y);g.lineTo(e.x-w*.8,e.y);g.lineTo(e.x-w,e.y-h*.55);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(e.x-w*.4,e.y-h*.8);g.lineTo(e.x+w*.2,e.y-h*.3);g.stroke()}
  // chains: links from Ren to each hooked enemy
  if(R.ch.length){g.lineWidth=2.2;for(const e of R.ch){if(e.hp<=0)continue;const x1=p.x,y1=p.y-26,x2=e.x,y2=e.y-e.r,d=Math.hypot(x2-x1,y2-y1),n=Math.max(3,Math.floor(d/16)),a=Math.atan2(y2-y1,x2-x1),sag=Math.min(40,d*.12);
    rlTx('flare_01','#e8eef4',x2,y2,40,40,0,.7);for(let i=0;i<n;i++){const f=(i+.5)/n,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f+Math.sin(f*Math.PI)*sag;g.strokeStyle=i%2?'rgba(200,210,220,.85)':'rgba(140,150,160,.85)';g.save();g.translate(x,y);g.rotate(a+(i%2?1.57:0)*.0);g.beginPath();g.ellipse(0,0,i%2?6:5,i%2?2.5:3.5,0,0,6.283);g.stroke();g.restore()}}}
  if(R.snap){const s=R.snap,f=s.t/.45;g.strokeStyle=hexA('#e8eef4',1-f);g.lineWidth=4;for(const q of s.pts){g.beginPath();g.moveTo(q.x+(s.cx-q.x)*Math.min(1,f*3),q.y+(s.cy-q.y)*Math.min(1,f*3));g.lineTo(s.cx,s.cy);g.stroke()}}
  // tether beam
  if(on.teth&&R.tg&&R.tg.hp>0&&atkHeld){const t=R.tg,x1=p.x,y1=p.y-24,x2=t.x,y2=t.y-t.r,m=Math.min(1,R.tr/3.3);g.globalCompositeOperation='lighter';
    g.strokeStyle=hexA('#5fc8ff',.4);g.lineWidth=14+12*m;rlZig(x1,y1,x2,y2,4,6);g.strokeStyle=hexA('#bff0ff',.85);g.lineWidth=4+3*m;rlZig(x1,y1,x2,y2,9+6*m,9);g.strokeStyle='#ffffff';g.lineWidth=1.4;rlZig(x1,y1,x2,y2,5,9);
    g.fillStyle=hexA('#bff0ff',.5);g.beginPath();g.arc(x2,y2,10+8*m+Math.random()*4,0,6.283);g.fill();
    rlTxLine('trace_03','#5fc8ff',x1,y1,x2,y2,40+30*m,.55);rlTxLine('spark_07',(T*30|0)%2?'#e8fbff':'#bff0ff',x1,y1,x2,y2,34+26*m,1);rlTxLine('spark_07','#7fe6ff',x2,y2,x1,y1,24+14*m,.6);
    rlTx('star_08','#ffffff',x2,y2,60+40*m,60+40*m,T*3,.9);rlTx('spark_02','#bff3ff',x2,y2,70+30*m,70+30*m,(T*20|0)*1.3,.8);rlTx('flare_01','#bff0ff',x1,y1,50,50,0,.8);
    const t2=R.tg2;if(t2&&t2.hp>0){g.strokeStyle=hexA('#9fefff',.7);g.lineWidth=2;rlZig(x2,y2,t2.x,t2.y-t2.r,10,7);rlTxLine('spark_07','#9fefff',x2,y2,t2.x,t2.y-t2.r,26,.8);rlTx('star_06','#e8fbff',t2.x,t2.y-t2.r,44,44,0,.8)}g.globalCompositeOperation='source-over'}
  // lanterns
  if(on.choir){const n=3+R.lant.length;for(let i=0;i<n;i++){const a=R.la+i/n*6.283,x=p.x+Math.cos(a)*80,y=p.y-20+Math.sin(a)*50-18,fl=.8+.2*Math.sin(T*13+i*2);
    g.globalCompositeOperation='lighter';g.fillStyle=hexA('#ff9a3a',.22*fl);g.beginPath();g.arc(x,y,18,0,6.283);g.fill();g.globalCompositeOperation='source-over';rlTx('flare_01','#ffb04a',x,y,70*fl,70*fl,0,.8);rlTx('flame_02','#ffd27a',x,y-14,14,22*fl,0,.7);
    g.fillStyle='#3a2a1a';g.fillRect(x-5,y-9,10,2);g.fillRect(x-4,y+6,8,2);g.fillStyle=hexA('#ffd27a',.9*fl);g.fillRect(x-4,y-7,8,13);g.fillStyle='#fff4d0';g.beginPath();g.ellipse(x,y,2,3.5*fl,0,0,6.283);g.fill();
    g.strokeStyle='rgba(60,40,20,.8)';g.lineWidth=1;g.strokeRect(x-4,y-7,8,13)}}
  // lightning strikes from the sky
  for(const s of R.strikes){if(s.d>0||!s.done)continue;const f=s.t/.4;g.globalCompositeOperation='lighter';g.strokeStyle=hexA('#8fd8ff',.5*(1-f));g.lineWidth=12;rlZig(s.x,s.y-640,s.x,s.y-10,22,10);g.strokeStyle=hexA('#ffffff',1-f);g.lineWidth=3;rlZig(s.x,s.y-640,s.x,s.y-10,26,12);
    g.fillStyle=hexA('#cfefff',.45*(1-f));g.beginPath();g.ellipse(s.x,s.y,60*(1-f*.5),22*(1-f*.5),0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    rlTx(s.x%2<1?'spark_05':'spark_06','#e8fbff',s.x,s.y-320,140,660,0,1-f);rlTx('spark_06','#5fc8ff',s.x,s.y-320,240,660,0,.5*(1-f));rlTx('scorch_03','#9fe8ff',s.x,s.y-8,150*(.5+f),70*(.5+f),0,.7*(1-f));rlTx('star_09','#ffffff',s.x,s.y-20,120*(1-f),120*(1-f),0,1-f)}
  // seam tears
  for(const t of R.tears){const f=t.t/.8,h=80*(f<.2?f/.2:1),w=(f<.2?f/.2:1-((f-.2)/.8))*9;g.globalCompositeOperation='lighter';g.fillStyle=hexA('#b28cff',.35*(1-f));g.beginPath();g.ellipse(t.x,t.y-40,w*2.4+4,h*.6,0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    g.fillStyle=hexA('#14062a',.9*(1-f));g.beginPath();g.ellipse(t.x,t.y-40,w,h*.5,0,0,6.283);g.fill();g.strokeStyle=hexA('#e2d2ff',1-f);g.lineWidth=1.5;g.stroke();rlTx('trace_03','#b28cff',t.x,t.y-40,40,h*1.3,0,.8*(1-f));if(f<.3)rlTx('magic_03','#e2d2ff',t.x,t.y-40,100*(1-f),100*(1-f),f*4,1-f/.3)}
  // the path time ran back along
  if(R.ghost){const q=R.ghost.pts,a=R.ghost.t/.9;g.strokeStyle=hexA('#ffe9a8',.7*a);g.lineWidth=3;g.setLineDash([6,8]);g.beginPath();q.forEach((o,i)=>i?g.lineTo(o.x,o.y-20):g.moveTo(o.x,o.y-20));g.stroke();g.setLineDash([]);
    for(let i=0;i<q.length;i+=4){g.fillStyle=hexA('#ffe9a8',.25*a*(i/q.length));g.beginPath();g.ellipse(q[i].x,q[i].y-30,12,26,0,0,6.283);g.fill()}
    rlTx('twirl_01','#ffe9a8',p.x,p.y-30,120,120,a*14,.6*a);rlTx('light_01','#ffe9a8',p.x,p.y-30,150*(1.5-a),150*(1.5-a),0,.45*a);
    g.save();g.translate(p.x,p.y-90);g.strokeStyle=hexA('#ffe9a8',a);g.lineWidth=2.5;g.beginPath();g.arc(0,0,16,0,6.283);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(0,-11);g.moveTo(0,0);const ha=-a*12;g.lineTo(Math.cos(ha)*9,Math.sin(ha)*9);g.stroke();g.restore()}
  // fog form
  if(R.fogT>0){const a=Math.min(1,R.fogT/.4);rlTx('smoke_07','#dfeaf2',p.x,p.y-30,90,100,T*.7,.45*a,false);rlTx('smoke_04','#ffffff',p.x,p.y-34,70,80,-T,.3*a,false);for(let k=0;k<5;k++){const an=T*2+k*1.25;g.fillStyle=hexA('#dfeaf2',.22*a);g.beginPath();g.ellipse(p.x+Math.cos(an)*18,p.y-30+Math.sin(an)*22,22,16,0,0,6.283);g.fill()}}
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
  for(const c of X.rot){const a=Math.min(1,c.t/.3)*Math.min(1,(c.l-c.t)/.5);for(let k=0;k<5;k++){const an=k*1.26+c.t*.5;g.fillStyle=hexA(k%2?'#7fbf3a':'#4f8a2a',.2*a);g.beginPath();g.ellipse(c.x+Math.cos(an)*c.r*.4,c.y+Math.sin(an)*c.r*.2,c.r*.5,c.r*.26,0,0,6.283);g.fill()}}
  for(const h of X.holes){const f=h.t/h.l,a=Math.min(1,h.t/.2)*Math.min(1,(h.l-h.t)/.3);g.save();g.translate(h.x,h.y);g.scale(1,.5);g.fillStyle=hexA('#05020a',.85*a);g.beginPath();g.arc(0,0,26,0,6.283);g.fill();g.strokeStyle=hexA('#a77bff',.7*a);g.lineWidth=2;for(let k=0;k<3;k++){const r=40+k*28,a0=-h.t*(4+k)+k*2;g.beginPath();g.arc(0,0,r*(1-f*.3),a0,a0+2.2);g.stroke()}g.restore()}
  if(as.still&&X.stillT>0){const m=Math.min(1,X.stillT/3);g.save();g.translate(p.x,p.y);g.scale(1,.42);g.strokeStyle=hexA('#ffe28a',.3+.6*m);g.lineWidth=2+4*m;g.beginPath();g.arc(0,0,34+12*m,0,6.283);g.stroke();g.restore()}
  for(const e of B.live)if(e.chl>0&&e.hp>0&&!(e.frz>B.t)){g.save();g.translate(e.x,e.y);g.scale(1,.4);g.strokeStyle=hexA('#aee4ff',.25+.12*e.chl);g.lineWidth=3;g.beginPath();g.arc(0,0,e.r*1.3,0,6.283);g.stroke();g.restore()}
  g.restore()}
function asxDrawTop(){const X=axS();if(!X)return;const as=asOn(),p=B.p;g.save();
  // burning and rotting enemies
  for(const e of B.live){if(e.hp<=0)continue;const top=e.y-e.r*2.2;
    if(e.brn>0){g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const x=e.x+(k-1)*e.r*.55,fl=.7+.3*Math.sin(T*18+k*2+e.ph),h=e.r*(1.2+.6*fl);g.fillStyle=hexA(k===1?'#ffd27a':'#ff7a2a',.85*fl);g.beginPath();g.moveTo(x-8,top+e.r*.9);g.quadraticCurveTo(x-5,top+e.r*.9-h*.6,x,top+e.r*.9-h);g.quadraticCurveTo(x+6,top+e.r*.9-h*.6,x+8,top+e.r*.9);g.closePath();g.fill()}g.globalCompositeOperation='source-over'}
    if(e.psn>0){for(let k=0;k<Math.min(4,1+(e.psn>>2));k++){const t=(T*.8+k*.27+e.ph)%1;g.fillStyle=hexA('#9fe05a',.75*(1-t));g.beginPath();g.arc(e.x+Math.sin(k*2.1+e.ph)*e.r*.6,top-t*26,3+k%2,0,6.283);g.fill()}if(e.psn>=5){g.fillStyle='#bff07a';g.font='600 13px sans-serif';g.textAlign='center';g.fillText(e.psn,e.x+e.r+8,top)}}}
  // storm charge and its ring
  if(as.storm&&X.sc>=1){for(let k=0;k<3;k++){const a=T*7+k*2.1;g.strokeStyle=hexA('#cfefff',.8);g.lineWidth=1.5;rlZig(p.x+Math.cos(a)*20,p.y-30+Math.sin(a)*24,p.x+Math.cos(a+.9)*26,p.y-30+Math.sin(a+.9)*28,5,3)}}
  if(X.zap){g.globalCompositeOperation='lighter';g.strokeStyle=hexA('#cfefff',X.zap.t/.3);g.lineWidth=2.5;for(const q of X.zap.pts)rlZig(p.x,p.y-28,q.x,q.y,10,6);g.globalCompositeOperation='source-over'}
  // blood price aura
  if(as.blood&&X.bloodT>0){const a=Math.min(1,X.bloodT);g.strokeStyle=hexA('#d0384a',.5*a);g.lineWidth=3;g.beginPath();g.ellipse(p.x,p.y-30,24+3*Math.sin(T*9),40,0,0,6.283);g.stroke()}
  // the lamp-hound
  const h=X.hound;if(h){const s=h.face,k=h.run*.09,bob=Math.sin(k)*2,bt=h.bite>0?1:0;g.save();g.translate(h.x,h.y);g.scale(s*1.35,1.35);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,2,26,7,0,0,6.283);g.fill();
    g.globalCompositeOperation='lighter';g.fillStyle=hexA('#ffb35a',.22);g.beginPath();g.ellipse(0,-18,34,22,0,0,6.283);g.fill();g.globalCompositeOperation='source-over';
    g.strokeStyle='#ffd27a';g.lineWidth=3.2;g.lineCap='round';for(let i=0;i<4;i++){const lx=(i<2?14:-12)+(i%2)*5,sw=Math.sin(k+i*Math.PI*.5)*7;g.beginPath();g.moveTo(lx,-14+bob);g.lineTo(lx+sw,0);g.stroke()}
    g.fillStyle='#ffd27a';g.beginPath();g.ellipse(0,-17+bob,20,8.5,0,0,6.283);g.fill();
    g.beginPath();g.moveTo(-18,-19+bob);g.quadraticCurveTo(-32,-30+bob+Math.sin(T*10)*3,-34,-24+bob);g.lineWidth=3;g.stroke();
    g.save();g.translate(20,-24+bob);g.rotate(bt?-.35:0);g.beginPath();g.ellipse(0,0,9,7,0,0,6.283);g.fill();g.beginPath();g.moveTo(5,-2);g.lineTo(16,0+bt*3);g.lineTo(5,4);g.fill();
    g.beginPath();g.moveTo(-4,-5);g.lineTo(-1,-15);g.lineTo(3,-5);g.fill();g.fillStyle='#fff8e0';g.beginPath();g.arc(4,-1.5,1.8,0,6.283);g.fill();g.restore();
    g.fillStyle='#fff4d0';g.globalAlpha=.6;g.beginPath();g.ellipse(2,-19+bob,10,3,0,0,6.283);g.fill();g.globalAlpha=1;g.restore()}
  g.restore()}
/*ASXEND*/
