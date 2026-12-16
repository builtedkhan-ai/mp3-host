
/* ================= PART TWO (chapters 101-200, acts XVII-XXVIII) =================
   Everything Part Two needs from the engine, in one place:
   1. Renown gates for chapters and jobs, Renown cost past 50, the per-track cap, the Part Two card.
   2. Story Gifts: three pairs, earned in the story ({"gift":"hearth"} step or a p2_gift_<name> flag). Locked once chosen (Z's rule): no swapping.
   3. Nine new enemy types (EN + their own AI in LATEAI). Their 3D bodies use the id e_<type> (ASC.ENB[type]) and
      show the old `draw` body until the sheet lands.
   4. Fight styles, battle key `style` (see P2_STYLE_KEYS below for every key a writer can use).
   Most of this WRAPS older functions (startBattle, updateBattle, hitEnemy, kill, hurt, hurtT, win, spawn, ...)
   instead of editing them, so the older parts stay as they were. The only hook lines in other parts:
   01 ACTS, 02 chapter/job lock text, 09 the gift step, 14 drawing style props in depth order, 17 Renown cap/cost, 18 debug. */

/* ---------- 1. Renown gates ---------- */
const P2_FIRST=P2I; // CHAP index of chapter 101 (c101); old rules count 100 old chapters before it
const p2ChN=c=>chNum(c)||(CHAP.indexOf(c)+1);
/* Renown a Part Two chapter needs: c101 0, c102 1 ... c150 40, c200 80 */
function chRn(c){const n=p2ChN(c);return n>100?Math.floor((n-100)*.8):0}
function chOK(c){return !!c&&P.lv>=chReq(c)&&(P.rn||0)>=chRn(c)}
function chLockTxt(c){const a=[];if(P.lv<chReq(c))a.push('Needs level '+chReq(c));const r=chRn(c);if((P.rn||0)<r)a.push('Needs Renown '+r);return a.join(' · ')}
/* Part Two jobs (story parts a16-a27, ids j_a16_... to j_a27_..., or p2:1): `req` is the Renown they need */
const P2PART=/^a(1[6-9]|2[0-7])$/;
function jobP2(j){return !!(j&&(j.p2||P2PART.test(j._part||'')||/^j_a(1[6-9]|2[0-7])(_|$)/.test(j.id||'')))}
function jobLock(j){if(jobP2(j)){const a=[];if(P.lv<MAXLV)a.push('Needs level '+MAXLV);if((P.rn||0)<(j.req||0))a.push('Needs Renown '+j.req);return a.join(' · ')}
  return P.lv<(j.req||1)?'Needs level '+j.req:''}
for(let i=16;i<=27;i++)minChForPart['a'+i]=100;
JOBS.sort((a,b)=>(jobP2(a)-jobP2(b))||((a.req||0)-(b.req||0)));
/* Renown points per track: 50 in Part One, 100 once chapter 101 is reached */
function rnMaxT(){return P&&P.ch>=P2_FIRST?100:50}
/* the Part Two card before the Act XVII card; act cards for acts 17-28 carry a "Part Two" line */
let p2CardBusy=0;
function p2CxPatch(){const X=ASC.cx;if(!X||X._p2)return;X._p2=1;const oa=X.act;
  X.act=(d,done)=>{if(d&&typeof d.n==='number'&&d.n>=17&&d.n<=28&&!d.top)d=Object.assign({},d,{top:'Part Two'});return oa(d,done)}}
startChapter=(function(o){return function(i,resume){const c=CHAP[i];p2CxPatch();
  if(c&&P&&i===P.ch&&!chOK(c)){toHub(chLockTxt(c)+'. Take jobs from the board.');return}
  const cur=P&&i===P.ch,cp=cur&&resume&&P.cp&&P.cp.ch===i;
  if(c&&P&&i===P2_FIRST&&i<=P.ch&&!cp&&!p2CardBusy&&ASC.cx&&!ASC.cx.off&&!ASC.cx.busy()){
    const fb=(c.steps||[]).find(s=>s&&!Array.isArray(s)&&s.bg);p2CardBusy=1;au.music('story');
    ASC.cx.act({n:'p2',label:'PART',num:'II',name:'Balance Owing',bg:fb?fb.bg:'harbourdusk',sub:'Chapters 1 to 100',replay:!cur},()=>{
      p2CardBusy=0;const X=ASC.cx,ob=X.busy;X.busy=()=>false;try{o(i,resume)}finally{X.busy=ob}});return}
  return o(i,resume)}})(startChapter);
/* a row above the first chapter of each part in the chapter list */
function p2PartHead(i){if(i===0&&CHAP.length>P2_FIRST)return '<div class="parthd"><span>Part One</span></div>';
  if(i===P2_FIRST)return '<div class="parthd p2"><span>Part Two · Balance Owing</span></div>';return ''}

/* ---------- 2. Story Gifts ---------- */
const GIFT={hearth:{p:'kell',n:'Hearth',d:'Friends near you heal a little every second. You heal a little too while one is close.'},
  frostbite:{p:'kell',n:'Frostbite',d:'Your critical hits slow the enemy for a moment.'},
  lantern:{p:'hush',n:'Lantern',d:'Your light reaches 40% further in the dark, and you can see the outline of hidden enemies. A little more damage to the Unlit.'},
  handtalk:{p:'hush',n:'Hand-talk',d:'Your friends attack 25% more often.'},
  opendoor:{p:'shore',n:'Open Door',d:'Your friends hit 25% harder.'},
  hold:{p:'shore',n:'Hold',d:'Your hits sometimes freeze an enemy for a moment. Big foes only slow down.'}};
const GPAIR={kell:{n:'Gift of Kell',k:['hearth','frostbite']},hush:{n:'Gift of Hush',k:['lantern','handtalk']},shore:{n:'Gift of Every Shore',k:['opendoor','hold']}};
const gfFlag=k=>!!(P&&P.flags&&P.flags['p2_gift_'+k]);
function giftEarned(p){const g=GPAIR[p];return !!g&&(gfFlag(g.k[0])||gfFlag(g.k[1]))}
function giftAct(p){const g=GPAIR[p];if(!g||!giftEarned(p))return null;const s=P.gift&&P.gift[p];if(g.k.includes(s))return s;const k=gfFlag(g.k[0])?g.k[0]:g.k[1];P.gift=P.gift||{};P.gift[p]=k;return k}
function giftOn(k){const d=GIFT[k];return !!d&&giftAct(d.p)===k}
/* the story step {"gift":"hearth"}: earns the gift, makes it the active side, shows a short card */
function p2Gift(k,quiet){const d=GIFT[k];if(!d)return false;P.gift=P.gift||{};const had=P.gift[d.p];if(had&&had!==k&&GPAIR[d.p].k.includes(had))return false;/* locked: the first pick stands */
  P.flags=P.flags||{};P.flags['p2_gift_'+k]=1;P.gift[d.p]=k;save();
  if(quiet)return false;const c=$('card');let s=$('cardS');if(!s){s=document.createElement('small');s.id='cardS';c.appendChild(s)}
  $('cardT').textContent=d.n;s.innerHTML=esc(d.d)+'<em>This gift is yours for good. It can not be changed.</em>';c.classList.add('gift');
  c.addEventListener('click',()=>{c.classList.remove('gift');s.innerHTML=''},{once:true,capture:true});
  SC.wait='card';show('card',true);au.sfx('awaken');return true}
function giftHtml(){if(!P)return '';const ps=Object.keys(GPAIR).filter(giftEarned);if(!ps.length)return '';
  return `<div class="sec">Story Gifts</div><p style="color:var(--dim);font-size:14px;margin:-4px 0 6px">Gifts from the story. Each one was a choice between two, and the choice is final.</p>`+
    ps.map(p=>{const k=giftAct(p);return `<div class="gfpair"><small>${esc(GPAIR[p].n)}</small><div class="card gfon"><div class="tx"><b>${esc(GIFT[k].n)} <span class="tagp">Chosen</span></b><small>${esc(GIFT[k].d)}</small></div></div></div>`}).join('')}
function giftBind(b,re){/* gifts are locked once chosen: nothing to bind */}
rnHtml=(function(o){return function(){return o()+giftHtml()}})(rnHtml);
rnBind=(function(o){return function(b,re){o(b,re);giftBind(b,re)}})(rnBind);

/* ---------- 3. new enemy types ---------- */
Object.assign(EN,{
 pruner:{hp:95,dmg:15,spd:95,r:17,xp:22,gold:4,ai:'p2hook',s:1.05,draw:'knight'},
 keeper:{hp:165,dmg:17,spd:52,r:20,xp:26,gold:4,ai:'p2keep',s:1.15,draw:'mage'},
 ledgerling:{hp:70,dmg:12,spd:105,r:15,xp:18,gold:3,ai:'p2ledger',s:.95,draw:'wraith'},
 rooteel:{hp:62,dmg:13,spd:150,r:15,xp:17,gold:3,ai:'p2eel',s:1,draw:'wolf'},
 frostthing:{hp:48,dmg:10,spd:120,r:13,xp:14,gold:2,ai:'p2frost',s:.85,draw:'spider'},
 unlit:{hp:88,dmg:16,spd:118,r:17,xp:22,gold:3,ai:'p2unlit',s:1,draw:'wraith'},
 rootspawn:{hp:110,dmg:14,spd:68,r:19,xp:20,gold:3,ai:'p2root',s:1.1,draw:'slime'},
 whitemarine:{hp:140,dmg:17,spd:82,r:18,xp:26,gold:4,ai:'p2marine',s:1.1,draw:'knight'},
 petalguard:{hp:120,dmg:15,spd:88,r:17,xp:24,gold:4,ai:'p2petal',s:1.05,draw:'knight'}
});
const P2EN=['pruner','keeper','ledgerling','rooteel','frostthing','unlit','rootspawn','whitemarine','petalguard'];
const p2S=()=>B&&B.p2;
const atTgt=(p,dmg)=>hurtT(p,dmg);
Object.assign(LATEAI,{
 /* pruner: aims (white dashed line, 0.6s), throws a hook down that line; a hit drags Ren to it with little damage. Only one pull every 1.6s across all pruners. */
 p2hook(e,dt,p,dx,dy,d,ux,uy,toward,away){const S=p2S();
  if(e.st==='move'){if(d>300)toward(e.spd);else if(d<150)away(e.spd*.8);else{e.vx*=.9;e.vy*=.9}
   if(e.cd<=0&&d>130&&d<400&&S&&B.t>=(S.hookT||0)){e.st='wind';e.t=.6;e.la=Math.atan2(dy,dx);e.len=Math.min(430,d+60);S.hookT=B.t+.9;au.sfx('trise');
    tele({k:'line',x:e.x,y:e.y-18,a:e.la,len:e.len,w:22,max:.6,vis:1,col:'#f4f1ea'})}
   else if(e.cd<=0&&d<=70){e.st='cast';e.t=.4;e.la=Math.atan2(dy,dx)}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.hkp={x:e.x,y:e.y-18,d:0,out:1,a:e.la,len:e.len};au.sfx('dash')}}
  else if(e.st==='attack'){e.vx*=.6;e.vy*=.6;const h=e.hkp;if(!h){e.st='rec';e.t=.5;return}
   if(h.out){h.d=Math.min(h.len,h.d+980*dt);const hx=e.x+Math.cos(h.a)*h.d,hy=e.y-18+Math.sin(h.a)*h.d;h.x=hx;h.y=hy;
    const tg=p===B.p&&!(B.p.inv>5);if(Math.hypot(hx-p.x,hy-(p.y-16))<30&&S&&!S.pull){h.out=0;h.got=1;atTgt(p,e.dmg*.35);if(p===B.p&&!(B.p.inv>5)&&B.p.hp>0){S.pull={e,t:.38};S.hookT=B.t+1.6}au.sfx('kthud');puff(hx,hy,'#ffffff',8)}
    else if(h.d>=h.len)h.out=0}
   else{h.d=Math.max(0,h.d-(h.got?380:1300)*dt);h.x=e.x+Math.cos(h.a)*h.d;h.y=e.y-18+Math.sin(h.a)*h.d;if(h.d<=0){const got=h.got;e.hkp=null;if(got&&d<110){e.st='cast';e.t=.35;e.la=Math.atan2(dy,dx)}else{e.st='rec';e.t=.6;e.cd=rnd(3.4,4.4)}}}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){e.st='rec';e.t=.5;e.cd=rnd(3.2,4.2);if(d<78)atTgt(p,e.dmg);B.fx.push({k:'arc',x:e.x,y:e.y-18,a:e.la,r:42,l:.18,m:.18,col:'#f4f1ea'})}}
  else rest(e,rnd(3,4))},
 /* keeper: slow; holds a pale ring around itself that slows Ren inside. A hard hit (or enough damage) breaks the ring. */
 p2keep(e,dt,p,dx,dy,d,ux,uy,toward){e.rcd=(e.rcd||0)-dt;
  if(e.ring){e.ring.t+=dt;e.ring.r=Math.min(e.ring.R,e.ring.r+dt*260);if(e.ring.t>6.5){e.ring=null;e.rcd=3}}
  if(e.st==='move'){toward(e.spd*(d<120?.4:1));
   if(!e.ring&&e.rcd<=0&&d<300){e.st='cast';e.t=.8;e.rdmg=0;tele({k:'circle',x:e.x,y:e.y,r:155,max:.8,vis:1,col:'#cfe9ff'});au.sfx('sigil')}
   else if(e.cd<=0&&d<92){e.st='wind';e.t=.7;tele({k:'circle',x:e.x,y:e.y,r:84,max:.7,dmg:e.dmg*1.15,col:'#bfe0ff'})}}
  else if(e.st==='cast'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.ring={r:40,R:155,t:0};e.dmg0=0;e.st='rec';e.t=.4;ring(e.x,e.y,'#e6f4ff',155)}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.3;au.sfx('slam')}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.6}}
  else rest(e,rnd(2.2,3))},
 /* ledgerling: a paper construct; keeps away and flicks three paper slips. Splits into two fast pages once when it dies. Pages rush in. */
 p2ledger(e,dt,p,dx,dy,d,ux,uy,toward,away){e.alpha=1;
  if(e.pg){const a=Math.atan2(dy,dx)+Math.sin(e.ph*1.4)*.7;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*4;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*4;e.st='move';
   if(d<e.r+18&&e.cd<=0){atTgt(p,e.dmg*.7);e.cd=.8;B.fx.push({k:'arc',x:e.x,y:e.y-12,a:Math.atan2(dy,dx),r:22,l:.15,m:.15,col:'#f3ead2'})}return}
  if(e.st==='move'){if(d<200)away(e.spd);else if(d>310)toward(e.spd);else{const a=Math.atan2(dy,dx)+1.57;e.vx+=(Math.cos(a)*e.spd*.5-e.vx)*dt*2;e.vy+=(Math.sin(a)*e.spd*.5-e.vy)*dt*2}
   if(e.cd<=0&&d<480){e.st='wind';e.t=.5;e.la=Math.atan2(dy,dx);tele({k:'line',x:e.x,y:e.y-20,a:e.la,len:260,w:40,max:.5,vis:1,col:'#f3ead2'})}}
  else if(e.st==='wind'){e.vx*=.8;e.vy*=.8;if(e.t<=0){for(let i=-1;i<=1;i++)shoot(e.x,e.y-20,e.la+i*.22,300,e.dmg*.7,'#f3ead2',{r:6,page:1,l:2.6});au.sfx('page');e.st='rec';e.t=.4;e.cd=rnd(2.2,3)}}
  else{e.vx*=.9;e.vy*=.9;if(e.t<=0)e.st='move'}},
 /* root eel: weaves in, then lunges along a glowing line. Leaves a short glowing trail. Faster in water. */
 p2eel(e,dt,p,dx,dy,d,ux,uy,toward){e.trT=(e.trT||0)-dt;if(e.trT<=0){e.trT=.04;(e.trl=e.trl||[]).push([e.x,e.y]);if(e.trl.length>12)e.trl.shift()}
  if(e.st==='move'){const a=Math.atan2(dy,dx)+Math.sin(e.ph*.8)*1.1;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*3;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*3;
   if(d<260&&e.cd<=0){e.st='wind';e.t=.45;e.la=Math.atan2(dy,dx);e.bit=0;tele({k:'line',x:e.x,y:e.y,a:e.la,len:300,w:e.r*2,max:.45,vis:1,col:'#9dffb0'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.3;e.vx=Math.cos(e.la)*e.spd*5;e.vy=Math.sin(e.la)*e.spd*5;au.sfx('dash')}}
  else if(e.st==='attack'){if(!e.bit&&d<e.r+22){e.bit=1;atTgt(p,e.dmg)}if(e.t<=0){e.st='rec';e.t=.5}}
  else rest(e,rnd(1.6,2.3))},
 /* frost thing: skitters in a zigzag, crouches (small frost ring), hops on you. Its touch leaves a chill that slows Ren. */
 p2frost(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){const a=Math.atan2(dy,dx)+Math.sin(e.ph*1.7)*.9;e.vx+=(Math.cos(a)*e.spd-e.vx)*dt*5;e.vy+=(Math.sin(a)*e.spd-e.vy)*dt*5;
   if(d<150&&e.cd<=0){e.st='wind';e.t=.4;e.jx=p.x;e.jy=p.y;e.sx=e.x;e.sy=e.y;tele({k:'circle',x:p.x,y:p.y,r:44,max:.4+.25,vis:1,col:'#cff4ff'})}}
  else if(e.st==='wind'){e.vx*=.5;e.vy*=.5;if(e.t<=0){e.st='cast';e.t=.25;e.sx=e.x;e.sy=e.y}}
  else if(e.st==='cast'){const f=1-Math.max(0,e.t)/.25;e.vx=0;e.vy=0;e.x=e.sx+(e.jx-e.sx)*f;e.y=e.sy+(e.jy-e.sy)*f;
   if(e.t<=0){e.st='rec';e.t=.55;e.cd=rnd(1.8,2.6);puff(e.x,e.y-6,'#dff8ff',8);if(Math.hypot(p.x-e.x,p.y-e.y)<46){atTgt(p,e.dmg);if(p===B.p&&p2S())p2S().chill=Math.max(p2S().chill||0,1.8)}}}
  else rest(e,rnd(1.4,2))},
 /* unlit: stalks at the edge of the light, then lunges in from the dark along a short line */
 p2unlit(e,dt,p,dx,dy,d,ux,uy,toward,away){const S=p2S(),L=S&&S.light?S.light+40:250;
  if(e.st==='move'){if(d>L+60)toward(e.spd);else if(d<L-30)away(e.spd*.8);else{const a=Math.atan2(dy,dx)+1.57*(e.fl0||(e.fl0=Math.random()<.5?-1:1));e.vx+=(Math.cos(a)*e.spd*.6-e.vx)*dt*3;e.vy+=(Math.sin(a)*e.spd*.6-e.vy)*dt*3}
   if(e.cd<=0&&d<L+120){e.st='wind';e.t=.5;e.la=Math.atan2(dy,dx);e.bit=0;tele({k:'line',x:e.x,y:e.y,a:e.la,len:Math.min(460,d+60),w:e.r*1.9,max:.5,vis:1,col:'#b9b0ff'})}}
  else if(e.st==='wind'){e.vx*=.6;e.vy*=.6;if(e.t<=0){e.st='attack';e.t=.32;e.vx=Math.cos(e.la)*e.spd*5.4;e.vy=Math.sin(e.la)*e.spd*5.4;au.sfx('dash')}}
  else if(e.st==='attack'){if(!e.bit&&d<e.r+22){e.bit=1;atTgt(p,e.dmg)}if(e.t<=0){e.st='rec';e.t=.8}}
  else{away(e.spd*.9);if(e.t<=0){e.st='move';e.cd=rnd(2.4,3.4)}}},
 /* root spawn: a slow bulb that bites. It bursts into three tiny roots when it dies. Tiny roots are quick and weak. */
 p2root(e,dt,p,dx,dy,d,ux,uy,toward){
  if(e.st==='move'){toward(e.spd);if(d<e.r+40&&e.cd<=0){e.st='wind';e.t=e.tiny?.3:.5}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.2;if(d<e.r+52)atTgt(p,e.dmg);B.fx.push({k:'arc',x:e.x,y:e.y-12,a:Math.atan2(dy,dx),r:e.r+14,l:.16,m:.16,col:'#c6ff8a'})}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.45}}
  else rest(e,e.tiny?rnd(.7,1.1):rnd(1.2,1.8))},
 /* white marine: a shield in front (blocks half of what hits it from the front until it breaks), shield bash up close, javelin from range */
 p2marine(e,dt,p,dx,dy,d,ux,uy,toward){const wa=Math.atan2(dy,dx);if(e.sa==null)e.sa=wa;{let df=wa-e.sa;while(df>Math.PI)df-=6.283;while(df<-Math.PI)df+=6.283;e.sa+=clamp(df,-3*dt,3*dt)}
  if(e.sg==null){e.sg=e.max*.4;e.sgM=e.sg}if(e.shB>0){e.shB-=dt;if(e.shB<=0){e.sg=e.sgM;ring(e.x,e.y-20,'#f4f7ff',40)}}
  if(e.st==='move'){toward(e.spd);
   if(e.cd<=0&&d<84){e.st='wind';e.t=.5;e.la=wa;tele({k:'line',x:e.x,y:e.y,a:e.la,len:120,w:56,max:.5,dmg:e.dmg*1.1,col:'#eef2ff'})}
   else if(e.cd<=0&&d>180&&d<430&&Math.random()<dt*1.2){e.st='cast';e.t=.6;e.la=wa;tele({k:'line',x:e.x,y:e.y-22,a:e.la,len:440,w:18,max:.6,vis:1,col:'#eef2ff'})}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.22;e.vx=Math.cos(e.la)*e.spd*2.6;e.vy=Math.sin(e.la)*e.spd*2.6;au.sfx('slam');
    if(d<96&&p===B.p&&!(B.p.inv>5)){B.p.x=clamp(B.p.x+Math.cos(e.la)*36,30,AW-30);B.p.y=clamp(B.p.y+Math.sin(e.la)*36,40,AH-20)}}}
  else if(e.st==='cast'){e.vx*=.8;e.vy*=.8;if(e.t<=0){shoot(e.x,e.y-22,e.la,430,e.dmg*.9,'#eef2ff',{r:5,arrow:1});au.sfx('shoot');e.st='rec';e.t=.5;e.cd=rnd(2,2.8)}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.5}}
  else rest(e,rnd(1.8,2.6))},
 /* petal guard: a flower-knight of light. Every few seconds it gathers petals (gold ring) and heals foes near it. Hit it hard while it gathers to stop it. */
 p2petal(e,dt,p,dx,dy,d,ux,uy,toward){e.hcd=(e.hcd==null?rnd(2,4):e.hcd)-dt;
  if(e.st==='move'){toward(e.spd*(d<70?.3:1));
   if(e.hcd<=0&&B.live.some(o=>o!==e&&o.hp<o.max*.95&&dist(o,e)<190)){e.st='cast';e.t=.75;e.hdm=0;tele({k:'circle',x:e.x,y:e.y,r:190,max:.75,vis:1,col:'#ffe9a8'});au.sfx('halo')}
   else if(e.cd<=0&&d<80){e.st='wind';e.t=.45;tele({k:'circle',x:e.x,y:e.y,r:76,max:.45,dmg:e.dmg,col:'#ffe9a8'})}}
  else if(e.st==='cast'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.hcd=rnd(4,5);e.st='rec';e.t=.4;ring(e.x,e.y,'#fff1b8',190);
    for(const o of B.live)if(dist(o,e)<190&&o.hp>0){const h=o.max*(o.boss?.01:.04);o.hp=Math.min(o.max,o.hp+h);addNum(o.x,o.y-o.r*2-10,'+'+Math.round(h),'#c8ffb0')}}}
  else if(e.st==='wind'){e.vx*=.7;e.vy*=.7;if(e.t<=0){e.st='attack';e.t=.25;B.fx.push({k:'arc',x:e.x,y:e.y-18,a:Math.atan2(dy,dx),r:46,l:.2,m:.2,col:'#fff1b8'})}}
  else if(e.st==='attack'){if(e.t<=0){e.st='rec';e.t=.5}}
  else rest(e,rnd(1.6,2.2))}
});

/* ---------- 4. fight styles ---------- */
/* Battle config keys each style reads (all optional except `style`):
   hooks   : -                                  (adds pruners to groups that have none)
   givers  : givers:3-6 (default 4)
   deck    : roll:seconds between rolls (6), push:strength (150)
   cold    : braziers:3-4 (4), chill:cold per second away from fire (4)
   dark    : light:radius (230)
   machine : beams:2-3 (3), switches:2-3 (3)
   camp    : tents:2-5 (3)
   vault   : rule:'quiet'|'books'|'page', noise:per skill (25), guards:[wave group] (default first wave), shelves:6-10 (8);
             'page' = your own page as the boss (set boss, e.g. a24_page): each skill you use comes back at that spot
   chase   : harpoon:hull per shot (0.15-0.2)
   rally   : rally:[cast ids] (only ONE friend ever joins: Z, Dec 16 "Cap it at one". Extra beacons heal Ren instead)
   flood   : rise:seconds until the water is highest (80, or `time`), dryMin:radius (220), dryX/dryY: centre of the dry ground
   given   : -                                                            */
const P2_STYLE_KEYS={hooks:[],givers:['givers'],deck:['roll','push'],cold:['braziers','chill'],dark:['light'],machine:['beams','switches'],camp:['tents'],
  vault:['rule','noise','guards','shelves'],chase:['harpoon'],rally:['rally'],flood:['rise','dryMin','dryX','dryY'],given:[]};
const P2TIP={hooks:'Pruners throw white hooks. Watch the white line and step aside, or get dragged in.',
  givers:'Keep the givers alive. Enemies go for them. If they all go down, you lose.',
  deck:'The deck rolls. When it creaks, get ready to slide. Masts and rope coils block the way.',
  cold:'Cold fills up away from the fires. Past halfway you slow down. Full, it hurts. Stand by a brazier to warm up.',
  dark:'It is dark. You only see as far as your light. Watch for eyes.',
  machine:'Light beams sweep the floor and burn everyone. Step on a floor switch to shut one off for a while.',
  camp:'Protect the tents. Enemies go for them. If every tent falls, you lose.',
  quiet:'Quiet! Skills make noise. If the noise bar fills, more guards come. Your motes are silent.',
  books:'Don\'t break the shelves. Skills that hit foes near a shelf smash it. Pull foes away first. Five broken and you\'re out.',
  chase:'A white cutter is alongside. Stand on a harpoon mount to fire it. Sink the cutter and clear the boarders.',
  rally:'Stand in a beacon to light it. The first light calls a friend to fight with you. The rest heal you.',
  page:'Your page answers you. Every skill you use comes back where you stood. Cast, then move.',
  flood:'The water is rising. It slows you and hurts. Stay on the dry ground.',
  given:'Pick up the given sparks. The Count fills and your hits grow stronger. Getting hit loses some.'};
const P2NAMES=['Ada','Bram','Cass','Dov','Effie','Garr','Hal','Ines','Jory','Kit','Lem','Mags','Nell','Oswin','Pell','Rook'];
const P2CLOAK=['#7a3a2a','#2f5a6a','#5a6a2e','#6a4a7a','#8a6a2a','#3a4a7a','#7a2f4a','#2e6a52'];
const P2SKIN=['#f0c8a8','#d8a07a','#b8805a','#8a5a3a','#e8b890','#6a4430'];
const P2HAIR=['#2a1e18','#5a3a22','#9a6a3a','#1a1a1e','#c8b8a0','#7a2a1a'];
/* hidden cast entries for townsfolk (not enumerable, so lists and the journal never see them) */
function p2Folk(k,seed){const id='p2g'+k;if(!CAST[id]){const r=seeded(seed*7919+k*104729);const f=r()<.5;
  Object.defineProperty(CAST,id,{value:{name:'',look:{female:f,skin:P2SKIN[Math.floor(r()*P2SKIN.length)],hair:P2HAIR[Math.floor(r()*P2HAIR.length)],hairStyle:r()<.3?'hood':'short',top:P2CLOAK[k%P2CLOAK.length],top2:'#c8b89a',pants:'#3a3430',boots:'#3a2c22'}},enumerable:false,configurable:true,writable:true})}
  else CAST[id].look.top=P2CLOAK[k%P2CLOAK.length];return id}
const p2Spots=(list,n)=>list.slice(0,n).map(a=>({x:a[0],y:a[1]}));
function p2Clear(x,y,r){B.decor=B.decor.filter(d=>Math.hypot(d.x-x,d.y-y)>r)}
function p2Start(q){
  const st=q.style||null,tier=q.tier||1,S=B.p2={style:st,t:0,hookT:0,chill:0,ents:[],solids:[],tg:null,bars:[],allies:[]};
  if(st==='vault')S.rule=q.rule||'quiet';
  if(st==='givers'){const n=clamp(q.givers|0||4,3,6),seed=(q.id||'g').length+tier;S.tg=[];
    for(let k=0;k<n;k++){const a=-Math.PI/2+k/n*6.283+.4,x=AW/2+Math.cos(a)*215,y=AH/2+40+Math.sin(a)*190,hp=Math.round((200+tier*110)*(q.boss?1.6:1));
      const o={p2t:1,kind:'giver',id:p2Folk(k,seed),name:P2NAMES[(k+seed)%P2NAMES.length],x,y,hx:x,hy:y,hp,max:hp,inv:0,vx:0,vy:0,face:Math.cos(a)>0?-1:1,walk:0,ph:k,p2d:drawGiver};
      S.tg.push(o);S.ents.push(o);p2Clear(x,y,70)}
    S.bars.push({l:'Givers',c:'#ffd77a',f:()=>{const L=S.tg.filter(o=>o.hp>0);return [L.reduce((a,o)=>a+o.hp,0)/S.tg.reduce((a,o)=>a+o.max,0),L.length+' of '+S.tg.length]}})}
  if(st==='camp'){const n=clamp(q.tents|0||3,2,5);S.tg=[];
    for(let k=0;k<n;k++){const a=-Math.PI/2+k/n*6.283+.6,x=AW/2+Math.cos(a)*240,y=AH/2+30+Math.sin(a)*230,hp=Math.round((360+tier*170)*(q.boss?1.5:1));
      const o={p2t:1,kind:'tent',x,y,hp,max:hp,inv:0,ph:k*1.7,p2d:drawTent,col:P2CLOAK[(k*3+1)%P2CLOAK.length]};S.tg.push(o);S.ents.push(o);S.solids.push({x,y:y-6,r:40,o});p2Clear(x,y,110)}
    S.bars.push({l:'Camp',c:'#e8b070',f:()=>{const L=S.tg.filter(o=>o.hp>0);return [L.reduce((a,o)=>a+o.hp,0)/S.tg.reduce((a,o)=>a+o.max,0),L.length+' of '+S.tg.length+' tents']}})}
  if(st==='deck'){S.dk={ph:'calm',t:(q.roll||6)*.7,dir:1,a:0};
    for(const m of [[250,390],[750,930]]){const o={x:m[0],y:m[1],p2d:drawMast,kind:'mast'};S.ents.push(o);S.solids.push({x:m[0],y:m[1],r:34});p2Clear(m[0],m[1],90)}
    for(const m of [[730,360],[280,960],[520,240],[470,1090]]){const o={x:m[0],y:m[1],p2d:drawCoil,kind:'coil'};S.ents.push(o);S.solids.push({x:m[0],y:m[1],r:24});p2Clear(m[0],m[1],60)}}
  if(st==='cold'){S.cold=0;S.br=p2Spots([[250,380],[750,410],[730,940],[270,960]],clamp(q.braziers|0||4,3,4)).map(o=>Object.assign(o,{p2d:drawBrazier,kind:'brazier',ph:Math.random()*6}));
    for(const o of S.br){S.ents.push(o);S.solids.push({x:o.x,y:o.y,r:18});p2Clear(o.x,o.y,140)}
    S.bars.push({l:'Cold',c:'#9fdcff',f:()=>[S.cold/100,S.cold>=100?'Freezing':S.cold>60?'Slowing':'']})}
  if(st==='dark')S.light=(+q.light||230)*(giftOn('lantern')?1.4:1);
  if(st==='machine'){const nb=clamp(q.beams|0||3,2,3),ns=clamp(q.switches|0||3,2,3);
    const BD=[{x:-10,y:330,a0:-.05,a1:.95,per:9.5},{x:AW+10,y:1000,a0:Math.PI-.95,a1:Math.PI+.05,per:10.5},{x:AW/2,y:-10,a0:Math.PI/2-.75,a1:Math.PI/2+.75,per:12}];
    S.beams=BD.slice(0,nb).map((b,i)=>Object.assign({},b,{ph:i*1.9,off:0,a:b.a0,hitT:{}}));
    S.sw=p2Spots([[270,560],[730,760],[500,1080]],ns).map(o=>Object.assign(o,{cd:0,k:'sw'}));for(const o of S.sw)p2Clear(o.x,o.y,60)}
  if(st==='vault'&&S.rule==='quiet'){S.noise=0;S.bars.push({l:'Noise',c:'#ff9a7a',f:()=>[S.noise/100,S.noise>75?'Too loud soon':'']})}
  if(st==='vault'&&S.rule==='books'){const n=clamp(q.shelves|0||8,6,10),L=[[230,400],[500,330],[770,400],[230,900],[500,980],[770,900],[130,650],[870,650],[360,1160],[640,1160]];S.broken=0;S.shelf=[];
    for(let k=0;k<n;k++){const o={x:L[k][0],y:L[k][1],hp:4,hitT:0,p2d:drawShelf,kind:'shelf',seed:k};S.shelf.push(o);S.ents.push(o);S.solids.push({x:o.x,y:o.y,r:34,o});p2Clear(o.x,o.y,90)}
    S.bars.push({l:'Shelves broken',c:'#e07a5a',f:()=>[S.broken/5,S.broken+' of 5']})}
  if(st==='chase'){S.hull=1;S.mt=p2Spots([[AW-175,380],[AW-175,660],[AW-175,940]],3).map(o=>Object.assign(o,{ch:0,cd:0,k:'mt'}));S.hp2=[];
    for(const o of S.mt)p2Clear(o.x,o.y,80);B.decor=B.decor.filter(d=>d.x<AW-110);
    S.bars.push({l:'Cutter hull',c:'#e8eef8',f:()=>[S.hull,S.hull<=0?'Sinking':Math.round(S.hull*100)+'%']})}
  if(st==='rally'){S.rl=(Array.isArray(q.rally)?q.rally:[]).filter(id=>CAST[id]&&id!==q.ally);S.ri=0;
    const n=clamp(Math.max(2,Math.min(3,S.rl.length||2)),2,3);S.bc=p2Spots([[250,420],[750,450],[500,1040]],n).map(o=>Object.assign(o,{ch:0,lit:0,p2d:drawBeacon,kind:'beacon',ph:Math.random()*6}));
    for(const o of S.bc){S.ents.push(o);p2Clear(o.x,o.y,90)}}
  if(st==='flood'){S.dry={x:+q.dryX||AW/2,y:+q.dryY||AH/2};S.R0=900;S.Rmin=Math.max(220,+q.dryMin||220);S.rise=+q.rise||(B.cont?(q.time||60):80);S.R=S.R0}
  if(st==='given'){S.count=0;S.sp=[];S.spT=1;S.bars.push({l:'Count',c:'#fff0b0',f:()=>[S.count,Math.round(S.count*100)+'%']})}
  /* first time each style shows up: a one-line tip after the fight's own banner */
  const tk=st==='vault'?S.rule:st;if(tk&&P2TIP[tk]&&P&&P.flags&&!P.flags['p2tip_'+tk]){P.flags['p2tip_'+tk]=1;B.tips=B.tips||[];if(B.tipI==null)B.tipI=0;B.tips.splice(Math.max(0,B.tipI+1),0,P2TIP[tk])}
  p2Bars(S);
}
/* HUD bars under the health bar, same look as the "being watched" bar */
function p2Bars(S){const host=$('hpT')&&$('hpT').closest('.hpw');if(!host)return;
  for(let i=0;i<2;i++){let el=$('p2b'+i);if(!el){el=document.createElement('div');el.className='susp hide p2bar';el.id='p2b'+i;el.innerHTML=`<small><span id="p2l${i}"></span><em id="p2v${i}"></em></small><div class="hpb"><i id="p2f${i}"></i></div>`;host.appendChild(el)}
    const b=S&&S.bars[i];el.classList.toggle('hide',!b);if(b){$('p2l'+i).textContent=b.l;$('p2f'+i).style.background=`linear-gradient(180deg,#fff,${b.c} 45%,${hexA(b.c,.6)})`}}
  const rs=document.documentElement.style,n0=((B&&B.witness&&!B.known?1:0)+(B&&B.prot?1:0)),n=n0+(S?Math.min(2,S.bars.length):0);rs.setProperty('--bars',n*40+'px')}
function p2Hud(S){for(let i=0;i<S.bars.length&&i<2;i++){const v=S.bars[i].f();setW('p2f'+i,clamp(v[0],0,1)*100);setT('p2v'+i,v[1]||'')}}
startBattle=(function(o){return function(q,onEnd,opt){const r=o(q,onEnd,opt);if(B&&B.q===q&&(q.style||Object.keys(GPAIR).some(giftEarned))){try{p2Start(q)}catch(e){console.warn('p2',e);B.p2={style:null,ents:[],solids:[],bars:[],allies:[],t:0}}}else p2Bars(null);return r}})(startBattle);
/* hooks: groups with no pruner get a few */
spawnGroup=(function(o){return function(w){const r=o(w);const S=p2S();if(S&&S.style==='hooks'&&Array.isArray(w)&&!w.some(x=>x&&x[0]==='pruner')){let n=0;for(const x of w)if(Array.isArray(x))n+=x[1]|0;
  const k=Math.max(1,Math.round(n*.18));for(let i=0;i<k;i++)spawnAtEdge('pruner',B.q.tier,.3+i*.12,false)}return r}})(spawnGroup);
spawn=(function(o){return function(type,tier,x,y,delay,el){const e=o(type,tier,x,y,delay,el);const S=p2S();if(e&&S){
    if(S.tg&&Math.random()<.5){const L=S.tg.filter(t=>t.hp>0);if(L.length)e.tg=L[Math.floor(Math.random()*L.length)]}
    if(S.style==='dark'&&type==='unlit')e.dmg*=1.2}return e}})(spawn);
spawnAtEdge=(function(o){return function(type,tier,delay,el){const e=o(type,tier,delay,el);const S=p2S();
  if(e&&S&&S.style==='chase'&&S.hull>0&&Math.random()<.65){e.x=AW-70;e.y=rnd(160,AH-160);e.jump=1}return e}})(spawnAtEdge);
/* enemies hurting givers and tents */
function p2HurtT(t,dmg){if(!B||B.ended||t.hp<=0||t.inv>0)return;dmg=Math.round(dmg*(brutal()?BRK.pt:.8));t.hp-=dmg;t.inv=.3;t.hitT=.4;addNum(t.x,t.y-(t.kind==='tent'?96:66),'-'+dmg,'#ffb08a');
  if(t.hp<=0){t.hp=0;t.downT=B.t;const S=B.p2;if(t.kind==='tent'){puff(t.x,t.y-40,'#ffb04a',24);B.shake=Math.max(B.shake,.3);au.sfx('explode');banner('A tent fell','',1.2)}else{puff(t.x,t.y-30,'#ffe7a8',18);au.sfx('defeat');banner(t.name+' is down','',1.2)}
    if(S&&S.tg&&S.tg.every(o=>o.hp<=0)){B.reason=t.kind==='tent'?'The camp fell.':'The givers are all down.';lose()}}}
hurtT=(function(o){return function(t,dmg){if(t&&t.p2t)return p2HurtT(t,dmg);return o(t,dmg)}})(hurtT);
hurt=(function(o){return function(dmg,src){const p=B&&B.p;if(B&&B._p2safe&&p){dmg=Math.min(dmg,p.max*.3);if(p.hp<p.max*.4)p.hp=p.max}const h0=p?p.hp:0;const r=o(dmg,src);const S=p2S();if(S&&S.count!=null&&p&&p.hp<h0)S.count=Math.max(0,S.count-.05);return r}})(hurt);
/* Ren's hits: the Count, gifts, the marine's shield, the keeper's ring, the archive shelves */
hitEnemy=(function(o){return function(e,dmg,a,kb,crit){const S=p2S();if(!S||!e||e.hp<=0||e.spawnT>0)return o(e,dmg,a,kb,crit);
  const ally=!!S._ally;
  if(S.count!=null&&!ally)dmg*=1+S.count*.6;
  if(B._p2pow&&!ally)dmg*=B._p2pow;
  if(ally&&giftOn('opendoor'))dmg*=1.25;
  if(e.type==='unlit'&&giftOn('lantern'))dmg*=1.05;
  if(e.type==='whitemarine'&&!(e.shB>0)&&e.sa!=null&&a!=null&&Math.cos(a-(e.sa+Math.PI))>.35){const big=dmg>=e.max*.06;dmg*=.5;e.sg=(e.sg||0)-dmg*(big?2:1);
    if(B.t-(e.blT||0)>.45){e.blT=B.t;addNum(e.x,e.y-e.r*2-16,'Blocked','#dfe8ff')}
    if(e.sg<=0){e.shB=6;e.sg=0;ring(e.x,e.y-20,'#ffffff',70);puff(e.x+Math.cos(e.sa)*20,e.y-24+Math.sin(e.sa)*20,'#f4f7ff',16);au.sfx('kthud');addNum(e.x,e.y-e.r*2-30,'Shield broken','#ffffff',1)}}
  const h0=e.hp,lc0=B.lcr;const r=o(e,dmg,a,kb,crit);const done=h0-Math.max(0,e.hp);
  if(done>0&&!ally&&!B._dot){
    if(B.lcr&&giftOn('frostbite')&&e.hp>0){e.p2sl=Math.max(e.p2sl||0,1.5);e.p2sf=.7;if(B.t-(e.fbT||0)>.5){e.fbT=B.t;puff(e.x,e.y-e.r,'#cff4ff',5)}}
    if(giftOn('hold')&&e.hp>0&&!(e.hdT>B.t)&&Math.random()<.12){e.hdT=B.t+2;if(e.boss){e.p2sl=Math.max(e.p2sl||0,.25);e.p2sf=.7}else{e.stun=Math.max(e.stun||0,.8);ring(e.x,e.y-e.r,'#bfe9ff',e.r*2.2)}}
    if(S.shelf&&B.t-(B._p2skT||-9)<1.2)p2ShelfNear(S,e.x,e.y,70)}
  if(done>0&&e.type==='keeper'&&e.ring){e.dmg0=(e.dmg0||0)+done;if(done>=e.max*.07||e.dmg0>=e.max*.18){e.ring=null;e.rcd=5;e.stun=Math.max(e.stun||0,.7);ring(e.x,e.y,'#e6f4ff',160);puff(e.x,e.y-20,'#e6f4ff',20);au.sfx('kthud');addNum(e.x,e.y-e.r*2-24,'Ring broken','#e6f4ff',1)}}
  if(done>0&&e.type==='petalguard'&&e.st==='cast'){e.hdm=(e.hdm||0)+done;if(e.hdm>=e.max*.05){e.st='rec';e.t=.6;e.hcd=3;B.tele=B.tele.filter(t=>!(t.vis&&t.col==='#ffe9a8'&&Math.hypot(t.x-e.x,t.y-e.y)<5));addNum(e.x,e.y-e.r*2-24,'Stopped','#fff1b8')}}
  return r}})(hitEnemy);
helperAI=(function(o){return function(h,dt){const S=p2S();if(S)S._ally=1;try{o(h,dt)}finally{if(S)S._ally=0}if(S&&giftOn('handtalk')&&h.cd>0)h.cd-=dt*.333}})(helperAI);
kill=(function(o){return function(e){const r=o(e);try{p2OnKill(e)}catch(err){console.warn('p2',err)}return r}})(kill);
function p2OnKill(e){const S=p2S();if(!S||!B)return;
  if(e.type==='ledgerling'&&!e.pg&&!B.ended)for(let i=0;i<2;i++){const m=spawnPlain('ledgerling',e.tier,e.x+(i?24:-24),e.y+rnd(-10,10),.05);if(m){m.pg=1;m.hp*=.3;m.max=m.hp;m.r*=.62;m.s*=.62;m.spd*=1.7;m.dmg*=.7;m.xp*=.3;m.gold*=.3;m.cd=.4}}
  if(e.type==='rootspawn'&&!e.tiny&&!B.ended){ring(e.x,e.y,'#c6ff8a',60);for(let i=0;i<3;i++){const a=i/3*6.283+rnd(0,1);const m=spawnPlain('rootspawn',e.tier,e.x+Math.cos(a)*26,e.y+Math.sin(a)*20,.08);if(m){m.tiny=1;m.hp*=.18;m.max=m.hp;m.r*=.5;m.s*=.5;m.spd*=1.6;m.dmg*=.45;m.xp*=.2;m.gold*=.2;m.cd=.5}}}
  if(S.count!=null&&!B.ended){const n=e.boss?6:e.elite?3:Math.random()<.4?1:0;for(let i=0;i<n;i++)S.sp.push({x:e.x+rnd(-20,20),y:e.y-10+rnd(-14,14),vx:rnd(-60,60),vy:rnd(-60,60),l:12,big:e.boss||e.elite?1:0})}}
/* chase: the fight is not over while the cutter floats; givers and tents kept add a bonus */
win=(function(o){return function(){const S=p2S();if(S&&B&&!B.ended&&!B._p2force&&S.style==='chase'&&!B.cont&&S.hull>0){p2Board(S);return}
  if(S&&B&&!B.ended)p2Bonus(S);return o()}})(win);
function p2Board(S){if(B.t-(S.bdT||-9)<1)return;S.bdT=B.t;const ws=waveList();if(!ws.length){spawnGroup([['whitemarine',4],['pruner',3]]);}else spawnGroup(ws[(S.bw=(S.bw||0)+1)%ws.length]);B.waiting=0;banner('More boarders','Sink the cutter to end this.',1.4);au.sfx('summon')}
function p2Bonus(S){if(S.tg){const k=S.tg.filter(o=>o.hp>0).length;if(k){const m=k*(S.style==='camp'?.05:.06);B.xp+=B.xp*m;B.gold+=B.gold*m;S.bonus=[S.style==='camp'?'Tents standing':'Givers kept',k+' of '+S.tg.length+' · +'+Math.round(m*100)+'%']}}
  if(S.shelf&&S.broken){const m=Math.max(0,1-.08*S.broken);B.xp*=m;B.gold*=m;S.bonus=['Shelves broken',S.broken+' · -'+Math.round((1-m)*100)+'%']}
  if(S.style==='chase'&&S.hull<=0)S.bonus=['Cutter','Sunk']}
showResult=(function(o){return function(){const S=p2S();const r=o();try{if(S&&S.bonus){const d=document.createElement('div');d.innerHTML=`<span>${esc(S.bonus[0])}</span><b>${esc(S.bonus[1])}</b>`;$('rRows').appendChild(d)}}catch(e){}return r}})(showResult);
/* quiet vault: skills make noise */
useSkill=(function(o){return function(id){const S=p2S(),c0=B&&B.skId;if(B)B.skId=null;const r=o(id);if(B&&B.skId==null)B.skId=c0;if(S&&B&&B.skId===id&&B._p2sk!==B.t){B._p2sk=B.t;B._p2skT=B.t;if(S.noise!=null)p2Noise(S,+B.q.noise||25);if(S.rule==='page')p2Echo(S)}return r}})(useSkill);
useKit=(function(o){return function(){const S=p2S(),n0=B&&B.kitN;const r=o.apply(this,arguments);if(S&&B&&B.kitN!==n0){B._p2skT=B.t;if(S.noise!=null)p2Noise(S,(+B.q.noise||25)*.6);if(S.rule==='page')p2Echo(S)}return r}})(useKit);
/* page vault: your page answers each skill at the spot you used it */
function p2Echo(S){if(B.ended)return;const p=B.p;tele({k:'circle',x:p.x,y:p.y,r:105,max:1.1,dmg:18*tierMul(B.q.tier||1).dmg*(brutal()?1.15:1),col:'#f3ead2'});au.sfx('page')}
function p2Noise(S,n){if(B.ended)return;S.noise+=n;if(S.noise>=100){S.noise=0;const g=Array.isArray(B.q.guards)?B.q.guards:(waveList()[0]||[['keeper',2]]);
  spawnGroup(g.map(x=>Array.isArray(x)?[x[0],Math.max(1,Math.round((x[1]|0)*.6)),x[2]]:x));banner('Too loud!','Guards are coming.',1.4);au.sfx('bossRoar');B.shake=Math.max(B.shake,.3)}}
function p2ShelfNear(S,x,y,r){for(const o of S.shelf)if(o.hp>0&&Math.hypot(o.x-x,o.y-y)<r)p2ShelfHit(S,o)}
function p2ShelfHit(S,o){if(B.t-o.hitT<.6||o.hp<=0||B.ended)return;o.hitT=B.t;o.hp--;o.sh=.25;puff(o.x,o.y-40,'#f3ead2',6);au.sfx('page');
  if(o.hp<=0){S.broken++;puff(o.x,o.y-30,'#f3ead2',22);B.shake=Math.max(B.shake,.2);au.sfx('kthud');banner('A shelf broke',S.broken+' of 5',1.1);if(S.broken>=5){B.reason='Too many shelves broken.';lose()}}}

/* ---- per-frame style logic (runs after the game's own update, with the same time step) ---- */
function p2InWater(S,o){return S.R!=null&&Math.hypot(o.x-S.dry.x,o.y-S.dry.y)>S.R}
function p2Dot(d,why){const p=B.p;if(p.inv>5||B.ended||d<=0)return;if(p.hp-d<=0){B.reason=why||'';hurt(d+1);if(B.p.hp<=0&&!B.ended)lose();return}p.hp-=d;B.p2._dn=(B.p2._dn||0)+d;if(B.t-(B.p2._dnT||0)>.6){B.p2._dnT=B.t;addNum(p.x,p.y-60,'-'+Math.round(B.p2._dn),'#9fd8ff');B.p2._dn=0}}
function p2EnvHit(e,d){if(e.hp<=0||e.spawnT>0)return;e.hp-=d;e.flash=Math.max(e.flash||0,.06);if(e.hp<=0)kill(e)}
function p2Tick(S,dt,px,py){const p=B.p;S.t+=dt;
  // Ren's pace
  let f=1;if(S.cold!=null&&S.cold>60)f*=.75;S.wet=p2InWater(S,p);if(S.wet)f*=.7;if(S.chill>0){S.chill-=dt;f*=.7}
  S.kr=0;for(const e of B.live)if(e.ring&&Math.hypot(p.x-e.x,p.y-e.y)<e.ring.r){S.kr=1;break}if(S.kr)f*=.55;
  if(f<1){p.x=px+(p.x-px)*f;p.y=py+(p.y-py)*f}
  // enemies: slows from gifts and water
  for(const e of B.en){if(e.hp<=0||e._p2x==null)continue;let ef=1;if(e.p2sl>0){e.p2sl-=dt;ef*=e.p2sf||.7}
    if(S.R!=null&&p2InWater(S,e)){if(e.type==='rooteel')ef*=1.15;else{ef*=.7;p2EnvHit(e,e.max*(e.boss?.002:.01)*dt)}}
    if(ef!==1){e.x=clamp(e._p2x+(e.x-e._p2x)*ef,30,AW-30);e.y=clamp(e._p2y+(e.y-e._p2y)*ef,40,AH-20)}}
  // a pruner's hook drags Ren in
  if(S.pull){const pl=S.pull,e=pl.e;pl.t-=dt;if(e.hp<=0||pl.t<=0)S.pull=null;else{const a=Math.atan2(p.y-e.y,p.x-e.x),tx=e.x+Math.cos(a)*58,ty=e.y+Math.sin(a)*58,k=Math.min(1,dt*10);p.x=clamp(p.x+(tx-p.x)*k,30,AW-30);p.y=clamp(p.y+(ty-p.y)*k,40,AH-20)}}
  const st=S.style;
  if(st==='deck')p2Deck(S,dt);
  if(st==='cold'){let warm=false;for(const o of S.br)if(Math.hypot(p.x-o.x,p.y-o.y)<125){warm=true;break}S.warm=warm;S.cold=clamp(S.cold+(warm?-28:(+B.q.chill||4))*dt,0,100);if(S.cold>=100)p2Dot(p.max*.012*dt,'The cold got in.')}
  if(st==='machine')p2Machine(S,dt);
  if(st==='vault'&&S.noise!=null)S.noise=Math.max(0,S.noise-4*dt);
  if(st==='chase')p2Chase(S,dt);
  if(st==='rally')p2Rally(S,dt);
  if(st==='flood'){const k=clamp(S.t/S.rise,0,1),e=1-Math.pow(1-k,1.4);S.R=S.R0-(S.R0-S.Rmin)*e+Math.sin(S.t*1.3)*8;if(S.wet)p2Dot(p.max*.008*dt,'The water took you.')}
  if(st==='given')p2Given(S,dt);
  // targets: givers huddle, enemy shots and blasts hit them too
  if(S.tg){for(const t of S.tg){t.inv=Math.max(0,t.inv-dt);t.hitT=Math.max(0,(t.hitT||0)-dt);if(t.kind!=='giver'||t.hp<=0)continue;let ax=0,ay=0;
      for(const e of B.live){const d=Math.hypot(t.x-e.x,t.y-e.y);if(d<100){ax+=(t.x-e.x)/(d||1);ay+=(t.y-e.y)/(d||1)}}
      const hx=t.hx-t.x,hy=t.hy-t.y;ax+=hx/40;ay+=hy/40;const m=Math.hypot(ax,ay);const sp=m>.3?70:0;t.vx=m?ax/m*sp:0;t.vy=m?ay/m*sp:0;
      t.x=clamp(t.x+t.vx*dt,40,AW-40);t.y=clamp(t.y+t.vy*dt,50,AH-30);if(Math.abs(t.vx)>8)t.face=t.vx>0?1:-1;t.walk=sp?t.walk+dt*10:0}
    for(const b of B.eb){if(b.l<=0)continue;for(const t of S.tg)if(t.hp>0&&Math.hypot(b.x-t.x,b.y-(t.y-(t.kind==='tent'?40:20)))<b.r+(t.kind==='tent'?44:14)){p2HurtT(t,b.dmg);b.l=0;break}}
    for(const tl of B.tele){if(!tl.fired||tl._p2||!tl.dmg)continue;tl._p2=1;for(const t of S.tg){if(t.hp<=0)continue;const inT=tl.k==='circle'?Math.hypot(t.x-tl.x,t.y-tl.y)<tl.r+10:segDist(t.x,t.y-10,tl.x,tl.y,tl.x+Math.cos(tl.a)*tl.len,tl.y+Math.sin(tl.a)*tl.len)<tl.w/2+10;if(inT)p2HurtT(t,tl.dmg)}}
    if((S.rtT=(S.rtT||0)-dt)<=0){S.rtT=3;const L=S.tg.filter(t=>t.hp>0);if(L.length)for(const e of B.live)if(!e.boss&&!(e.tg&&e.tg.hp>0)&&Math.random()<.3)e.tg=L[Math.floor(Math.random()*L.length)]}}
  // gifts that need time
  if(giftOn('hearth')){let near=false;const heal=o=>{if(o&&o.hp>0&&o.max&&Math.hypot(o.x-p.x,o.y-p.y)<240){near=true;o.hp=Math.min(o.max,o.hp+o.max*.015*dt)}};
    heal(B.prot);if(S.tg)for(const t of S.tg)if(t.kind==='giver')heal(t);if(B.helper&&Math.hypot(B.helper.x-p.x,B.helper.y-p.y)<240)near=true;for(const a of S.allies)if(Math.hypot(a.x-p.x,a.y-p.y)<240)near=true;
    if(near&&p.hp>0)p.hp=Math.min(p.max,p.hp+p.max*.005*dt)}
  for(const a of S.allies)helperAI(a,dt);
  // solid props: masts, coils, tents, shelves, braziers
  if(S.solids.length){const push=(o,rr)=>{for(const s of S.solids){if(s.o&&s.o.hp<=0)continue;const dx=o.x-s.x,dy=o.y-s.y,d=Math.hypot(dx,dy)||1,m=s.r+rr;if(d<m){o.x+=dx/d*(m-d);o.y+=dy/d*(m-d)}}};
    push(p,14);for(const e of B.live)if(!e.boss)push(e,e.r*.5);if(B.helper)push(B.helper,12);if(B.prot)push(B.prot,12);for(const a of S.allies)push(a,12)}
  // clean up hooks on dead pruners
  for(const e of B.en)if(e.hkp&&e.hp<=0)e.hkp=null;
}
function p2Deck(S,dt){const K=S.dk,p=B.p,per=+B.q.roll||6,pw=+B.q.push||150;K.t-=dt;
  if(K.ph==='calm'&&K.t<=0){K.ph='warn';K.t=1;K.dir=Math.random()<.5?-1:1;au.sfx('trise')}
  else if(K.ph==='warn'&&K.t<=0){K.ph='roll';K.t=2;au.sfx('kthud');B.shake=Math.max(B.shake,.18)}
  else if(K.ph==='roll'&&K.t<=0){K.ph='calm';K.t=per-3}
  const want=K.ph==='roll'?K.dir:K.ph==='warn'?K.dir*.35:0;K.a+=(want-K.a)*Math.min(1,dt*3);
  if(K.ph==='roll'){const env=Math.sin(Math.PI*(1-K.t/2)),v=pw*env*K.dir*dt;
    p.x=clamp(p.x+v,30,AW-30);for(const e of B.live)e.x=clamp(e.x+v*(e.boss?.35:1),30,AW-30);if(B.helper)B.helper.x=clamp(B.helper.x+v,30,AW-30);if(B.prot)B.prot.x=clamp(B.prot.x+v*.6,30,AW-30);for(const a of S.allies)a.x=clamp(a.x+v,30,AW-30);
    for(const b of B.eb)b.x+=v*.5}
  B.kx=(B.kx||0)+K.a*7}
function p2Machine(S,dt){const p=B.p,tier=B.q.tier||1,dm=15*tierMul(tier).dmg*(brutal()?1.2:1);
  for(const b of S.beams){b.off=Math.max(0,b.off-dt);const k=(Math.sin((S.t+b.ph)*6.283/b.per)+1)/2;b.a=b.a0+(b.a1-b.a0)*k;b.on=b.off<=0&&S.t>1.2;
    if(!b.on)continue;const x2=b.x+Math.cos(b.a)*1500,y2=b.y+Math.sin(b.a)*1500;
    if(segDist(p.x,p.y-12,b.x,b.y,x2,y2)<26&&!(p.inv>0)&&B.t-(S.bmT||-9)>.6){S.bmT=B.t;hurt(dm);puff(p.x,p.y-20,'#fff3c8',6)}
    for(const e of B.live){if(segDist(e.x,e.y-e.r,b.x,b.y,x2,y2)<e.r+16&&B.t-(b.hitT[e.ph]||-9)>.5){b.hitT[e.ph]=B.t;p2EnvHit(e,e.max*(e.boss?.01:.08));puff(e.x,e.y-e.r,'#fff3c8',3)}}}
  for(const s of S.sw){s.cd=Math.max(0,s.cd-dt);s.on=Math.hypot(p.x-s.x,p.y-s.y)<46;if(s.on&&s.cd<=0){let best=null,bd=1e9;for(const b of S.beams){if(b.off>0)continue;const d=segDist(p.x,p.y,b.x,b.y,b.x+Math.cos(b.a)*1500,b.y+Math.sin(b.a)*1500);if(d<bd){bd=d;best=b}}
      if(best){best.off=8;s.cd=8;au.sfx('unlock');ring(s.x,s.y,'#ffe7a0',70);banner('Beam off','8 seconds',.9)}}}}
function p2Chase(S,dt){const p=B.p;
  for(const m of S.mt){m.cd=Math.max(0,m.cd-dt);const on=Math.hypot(p.x-m.x,p.y-m.y)<48&&S.hull>0;m.on=on;if(on&&m.cd<=0){m.ch+=dt;if(m.ch>=2){m.ch=0;m.cd=6;S.hp2.push({x:m.x+20,y:m.y-30,t:0,ty:m.y});au.sfx('shoot');B.shake=Math.max(B.shake,.15)}}else m.ch=Math.max(0,m.ch-dt*1.5)}
  for(const h of S.hp2){h.t+=dt;if(h.t>=.35&&!h.hit){h.hit=1;const dmg=+B.q.harpoon||rnd(.15,.2);S.hull=Math.max(0,S.hull-dmg);B.shake=Math.max(B.shake,.35);au.sfx('explode');puff(AW-20,h.ty-40,'#ffffff',18);
    if(S.hull<=0){banner('The cutter is sinking','Clear the deck to finish it.',1.8);au.sfx('bossRoar')}}}
  S.hp2=S.hp2.filter(h=>h.t<.7);
  if(S.hull<=0&&!B.cont&&!B.ended&&B.en.every(e=>e.hp<=0)&&!B.boss){B._p2force=1;win()}}
function p2Rally(S,dt){const p=B.p;
  for(const b of S.bc){if(b.lit)continue;const on=Math.hypot(p.x-b.x,p.y-b.y)<56;b.on=on;b.ch=on?b.ch+dt:Math.max(0,b.ch-dt*1.5);
    if(b.ch>=2.5){b.lit=1;b.litT=B.t;ring(b.x,b.y,'#ffe7a0',160);puff(b.x,b.y-60,'#fff0c0',26);au.sfx('awaken');B.shake=Math.max(B.shake,.25);
      const id=!B.helper&&!S.allies.length?S.rl[S.ri++]:null;if(id){const a={id,x:b.x,y:b.y+10,vx:0,vy:0,face:1,cd:.4,sw:-1,swT:0,walk:0,p2d:drawRallyAlly,kind:'ally',inT:B.t};S.allies.push(a);S.ents.push(a);banner(fillN(CAST[id].name)+' answers the light','',1.6)}
      else{p.hp=Math.min(p.max,p.hp+p.max*.12);banner('The beacon burns','',1.2)}}}}
function p2Given(S,dt){const p=B.p;S.spT-=dt;if(S.spT<=0&&S.sp.length<30){S.spT=1.6;const side=Math.floor(Math.random()*4),x=side===1?AW-30:side===3?30:rnd(60,AW-60),y=side===0?40:side===2?AH-30:rnd(60,AH-60);
    const a=Math.atan2(AH/2-y,AW/2-x)+rnd(-.5,.5);S.sp.push({x,y,vx:Math.cos(a)*42,vy:Math.sin(a)*42,l:14})}
  for(const s of S.sp){s.l-=dt;const d=Math.hypot(p.x-s.x,p.y-20-s.y);if(d<120){const a=Math.atan2(p.y-20-s.y,p.x-s.x);s.vx+=(Math.cos(a)*260-s.vx)*Math.min(1,dt*6);s.vy+=(Math.sin(a)*260-s.vy)*Math.min(1,dt*6)}else{s.vx*=1-dt*.4;s.vy*=1-dt*.4}
    s.x+=s.vx*dt;s.y+=s.vy*dt;if(d<34&&s.l>0){s.l=0;S.count=Math.min(1,S.count+(s.big?.06:.035));au.sfx('coin');fxT(p.x,p.y-30,'star_06','#fff0b0',14,50,.3,.9)}}
  S.sp=S.sp.filter(s=>s.l>0)}
updateBattle=(function(o){return function(rdt){const S=B&&B.p2;if(!S)return o(rdt);
  const p=B.p,t0=B.t,px=p.x,py=p.y;for(const e of B.en){e._p2x=e.x;e._p2y=e.y}
  const r=o(rdt);
  if(B&&B.p2===S){const dt=B.t-t0;if(dt>0&&!B.ended&&!B.paused)try{p2Tick(S,dt,px,py)}catch(e){if(warned++<5)console.warn('p2',e)}if(!B.ended&&S.bars.length)p2Hud(S)}
  return r}})(updateBattle);

/* ---- drawing ---- */
function p2View(){const k=camK();return{x0:B.cam.x-W/2/k-100,x1:B.cam.x+W/2/k+100,y0:B.cam.y-H/2/k-100,y1:B.cam.y+H/2/k+160}}
/* add style props, givers, tents and called friends to the depth-sorted draw list (engine/14) */
function p2Ents(ents,inView){const S=B.p2;if(!S)return;for(const o of S.ents)if(inView(o))ents.push(o)}
function shadow(x,y,rx,ry,a){g.fillStyle=`rgba(0,0,0,${a||.3})`;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
function folkBody(id,h,hurt){if(drawCastAlly(id,h,hurt))return;if(drawAllyBody(id,h,hurt))return;const L=lookOf(id)||{};g.fillStyle=L.top||'#555';g.beginPath();g.ellipse(h.x,h.y-22,11,20,0,0,6.283);g.fill();g.fillStyle=L.skin||'#d8b090';g.beginPath();g.arc(h.x,h.y-46,8,0,6.283);g.fill()}
function drawGiver(o){if(o.hp<=0){const a=Math.max(.35,1-(B.t-(o.downT||0))*.4);g.save();g.globalAlpha=a;shadow(o.x,o.y,22,7,.35);g.translate(o.x,o.y-6);g.rotate(o.face>0?1.45:-1.45);g.fillStyle=(lookOf(o.id)||{}).top||'#555';g.beginPath();g.ellipse(0,-18,9,19,0,0,6.283);g.fill();g.fillStyle=(lookOf(o.id)||{}).skin||'#d8b090';g.beginPath();g.arc(0,-40,7,0,6.283);g.fill();g.restore();return}
  shadow(o.x,o.y,15,6);folkBody(o.id,o,o.hitT>0);
  // their spark: a small glow at the chest and a bar over the head
  const pul=.6+.4*Math.sin(T*3+o.ph),fr=o.hp/o.max;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(o.x,o.y-34,0,o.x,o.y-34,16);gr.addColorStop(0,hexA('#ffe7a0',.55*pul*(.4+.6*fr)));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(o.x-16,o.y-50,32,32);g.restore();
  const w=40,y=o.y-74;g.fillStyle='rgba(0,0,0,.65)';g.fillRect(o.x-w/2-1,y-1,w+2,7);g.fillStyle=fr>.35?'#ffd77a':'#ff8a5a';g.fillRect(o.x-w/2,y,w*fr,5);
  g.font='600 12px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(o.name,o.x,y-4);g.fillStyle='#f3e7cc';g.fillText(o.name,o.x,y-4)}
function drawRallyAlly(o){shadow(o.x,o.y,15,6);const k=Math.min(1,(B.t-(o.inT||0))*2.5);g.save();g.globalAlpha=k;folkBody(o.id,o,0);g.restore();
  if(k<1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-k;g.fillStyle='#fff0c0';g.fillRect(o.x-14,o.y-80,28,80);g.restore()}}
function drawTent(o){const x=o.x,y=o.y,c=o.col,fr=o.hp/o.max,sh=o.hitT>0?Math.sin(T*60)*2:0;g.save();g.translate(sh,0);
  if(o.hp<=0){shadow(x,y,58,16,.4);g.fillStyle=hexA(c,.8);g.beginPath();g.moveTo(x-56,y);g.quadraticCurveTo(x-10,y-26,x+20,y-14);g.lineTo(x+58,y-4);g.lineTo(x+40,y+8);g.lineTo(x-48,y+8);g.closePath();g.fill();
    g.strokeStyle='#3a2a1a';g.lineWidth=3;g.beginPath();g.moveTo(x-30,y-4);g.lineTo(x+16,y-30);g.stroke();
    if(B.t-(o.downT||0)<14){g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const fx=x-20+i*20,fh=14+8*Math.sin(T*9+i*2);const gr=g.createRadialGradient(fx,y-6,0,fx,y-6,fh);gr.addColorStop(0,'rgba(255,200,120,.8)');gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.beginPath();g.arc(fx,y-6,fh,0,6.283);g.fill()}}
    g.restore();return}
  shadow(x,y+2,62,16,.35);
  // back panel, lit doorway, front flaps, ridge pole, guy ropes
  g.fillStyle=hexA(c,1);g.beginPath();g.moveTo(x-58,y);g.lineTo(x,y-88);g.lineTo(x+58,y);g.closePath();g.fill();
  const gr=g.createLinearGradient(x-58,0,x+58,0);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=gr;g.fill();
  g.fillStyle='rgba(255,196,110,'+(.55+.15*Math.sin(T*4+o.ph))+')';g.beginPath();g.moveTo(x-16,y);g.lineTo(x,y-46);g.lineTo(x+16,y);g.closePath();g.fill();
  g.fillStyle=hexA(c,1);g.beginPath();g.moveTo(x-20,y);g.lineTo(x,y-50);g.lineTo(x-6,y);g.closePath();g.fill();g.beginPath();g.moveTo(x+20,y);g.lineTo(x,y-50);g.lineTo(x+7,y);g.closePath();g.fill();
  g.strokeStyle='rgba(30,20,12,.7)';g.lineWidth=2;g.beginPath();g.moveTo(x-58,y);g.lineTo(x,y-88);g.lineTo(x+58,y);g.stroke();
  g.strokeStyle='rgba(220,200,160,.45)';g.lineWidth=1;g.beginPath();g.moveTo(x,y-88);g.lineTo(x-78,y+6);g.moveTo(x,y-88);g.lineTo(x+78,y+6);g.stroke();
  g.strokeStyle='#4a3420';g.lineWidth=3;g.beginPath();g.moveTo(x,y-96);g.lineTo(x,y-84);g.stroke();
  if(fr<.66){g.strokeStyle='rgba(20,12,8,.8)';g.lineWidth=2;g.beginPath();g.moveTo(x-30,y-20);g.lineTo(x-18,y-34);g.lineTo(x-24,y-44);if(fr<.33){g.moveTo(x+26,y-10);g.lineTo(x+34,y-30)}g.stroke()}
  const w=60;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-w/2-1,y-108,w+2,7);g.fillStyle=fr>.35?'#e8b070':'#ff6a4a';g.fillRect(x-w/2,y-107,w*fr,5);g.restore()}
function drawMast(o){const x=o.x,y=o.y;shadow(x+6,y+4,40,14,.4);
  g.strokeStyle='rgba(200,184,150,.35)';g.lineWidth=1.5;g.beginPath();for(const dx of [-70,-36,36,70]){g.moveTo(x,y-160);g.lineTo(x+dx,y+20)}g.stroke();
  const gr=g.createLinearGradient(x-16,0,x+16,0);gr.addColorStop(0,'#3a2818');gr.addColorStop(.45,'#8a6a44');gr.addColorStop(1,'#2a1c10');g.fillStyle=gr;g.fillRect(x-15,y-190,30,190);
  g.fillStyle='#22201e';for(const yy of [y-40,y-120])g.fillRect(x-17,yy,34,7);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x-9,y-190,3,190);
  g.fillStyle='#5a4228';g.beginPath();g.ellipse(x,y,22,8,0,0,6.283);g.fill();g.strokeStyle='#2a1c10';g.lineWidth=2;g.stroke()}
function drawCoil(o){const x=o.x,y=o.y;shadow(x,y+2,26,9,.35);g.strokeStyle='#8a7048';g.lineWidth=5;for(let i=0;i<4;i++){g.beginPath();g.ellipse(x,y-4-i*3,22-i*4,8-i*1.4,0,0,6.283);g.stroke()}
  g.strokeStyle='rgba(255,236,190,.25)';g.lineWidth=1.5;for(let i=0;i<4;i++){g.beginPath();g.ellipse(x,y-5-i*3,22-i*4,8-i*1.4,0,3.4,5.8);g.stroke()}}
function drawBrazier(o){const x=o.x,y=o.y;shadow(x,y+2,24,8,.4);g.strokeStyle='#2a2420';g.lineWidth=4;g.beginPath();g.moveTo(x-16,y);g.lineTo(x-6,y-30);g.moveTo(x+16,y);g.lineTo(x+6,y-30);g.moveTo(x,y+2);g.lineTo(x,y-30);g.stroke();
  const gr=g.createLinearGradient(0,y-46,0,y-28);gr.addColorStop(0,'#6a5a4a');gr.addColorStop(1,'#2a221c');g.fillStyle=gr;g.beginPath();g.moveTo(x-24,y-44);g.lineTo(x+24,y-44);g.lineTo(x+16,y-28);g.lineTo(x-16,y-28);g.closePath();g.fill();
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const fx=x-14+i*7,fh=18+10*Math.sin(T*8+o.ph+i*1.7);const fg=g.createRadialGradient(fx,y-46,0,fx,y-46-fh*.4,fh);fg.addColorStop(0,'rgba(255,230,160,.95)');fg.addColorStop(.4,'rgba(255,140,50,.7)');fg.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=fg;g.beginPath();g.ellipse(fx,y-48-fh*.35,6,fh*.7,0,0,6.283);g.fill()}g.restore()}
function drawShelf(o){const x=o.x,y=o.y;const r=seeded(o.seed*31+7);if(o.hp<=0){shadow(x,y,52,12,.35);g.fillStyle='#4a3220';g.save();g.translate(x,y-8);g.rotate(.25);g.fillRect(-46,-8,92,16);g.restore();
    for(let i=0;i<9;i++){g.fillStyle=['#f3ead2','#e8dcc0','#d8c8a8'][i%3];g.save();g.translate(x-40+r()*80,y-6+r()*16);g.rotate(r()*3);g.fillRect(-6,-4,12,8);g.restore()}return}
  const sh=o.sh>0?(o.sh-=1/60,Math.sin(T*70)*2):0;g.save();g.translate(sh,0);shadow(x,y+2,50,10,.35);
  g.fillStyle='#3a2618';g.fillRect(x-46,y-78,92,80);g.fillStyle='#5a3c24';g.fillRect(x-42,y-74,84,72);
  const col=['#7a2a2a','#2a4a6a','#5a6a2a','#6a4a1a','#4a2a5a','#2a5a4a','#8a6a3a'];for(let row=0;row<3;row++){let bx=x-40;const by=y-72+row*24;while(bx<x+38){const w=5+Math.floor(r()*5),h=14+Math.floor(r()*6);g.fillStyle=col[Math.floor(r()*col.length)];g.fillRect(bx,by+20-h,w,h);bx+=w+1}g.fillStyle='#2a1a10';g.fillRect(x-42,by+20,84,3)}
  if(o.hp<3){g.strokeStyle='rgba(10,6,4,.85)';g.lineWidth=2;g.beginPath();g.moveTo(x-10,y-78);g.lineTo(x+4,y-50);g.lineTo(x-6,y-30);if(o.hp<2){g.moveTo(x+30,y-70);g.lineTo(x+20,y-40)}g.stroke()}
  g.restore()}
function drawBeacon(o){const x=o.x,y=o.y;shadow(x,y+2,30,10,.4);g.fillStyle='#4a4a52';for(const s of [[-18,0,14],[16,-2,13],[0,-14,15],[-8,-26,11],[9,-24,11]]){g.beginPath();g.ellipse(x+s[0],y+s[1]-8,s[2],s[2]*.7,0,0,6.283);g.fill()}
  g.fillStyle='#2a2a30';g.fillRect(x-14,y-46,28,10);const lit=o.lit,k=lit?1:o.ch/2.5;
  g.save();g.globalCompositeOperation='lighter';const fh=(lit?30:12+14*k)+6*Math.sin(T*7+o.ph);const fg=g.createRadialGradient(x,y-50,0,x,y-56,fh);fg.addColorStop(0,lit?'rgba(255,240,190,.95)':'rgba(200,230,255,.8)');fg.addColorStop(.5,lit?'rgba(255,170,60,.7)':'rgba(120,170,255,.5)');fg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=fg;g.beginPath();g.ellipse(x,y-56,fh*.5,fh,0,0,6.283);g.fill();
  if(lit){g.globalAlpha=.25+.08*Math.sin(T*3);const bg=g.createLinearGradient(0,y-560,0,y-50);bg.addColorStop(0,'rgba(255,220,150,0)');bg.addColorStop(1,'rgba(255,220,150,.7)');g.fillStyle=bg;g.fillRect(x-10,y-560,20,510)}g.restore()}
/* floor layer (under everyone): warm circles, water, switches, beams, keeper rings, eel trails, harpoon mounts, the cutter */
function p2DrawUnder(){const S=B&&B.p2;if(!S)return;const V=p2View();
  if(S.R!=null){g.save();g.beginPath();g.rect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0);g.arc(S.dry.x,S.dry.y,Math.max(0,S.R),0,6.283,true);g.clip('evenodd');
    const gr=g.createRadialGradient(S.dry.x,S.dry.y,S.R,S.dry.x,S.dry.y,S.R+520);gr.addColorStop(0,'rgba(30,90,100,.55)');gr.addColorStop(1,'rgba(8,30,44,.82)');g.fillStyle=gr;g.fillRect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0);
    g.strokeStyle='rgba(170,235,240,.18)';g.lineWidth=2;for(let i=0;i<9;i++){const rr=S.R+30+i*55+(T*22%55);g.beginPath();g.arc(S.dry.x,S.dry.y,rr,0,6.283);g.stroke()}g.restore();
    g.save();g.strokeStyle='rgba(225,250,255,.7)';g.lineWidth=4;g.setLineDash([18,12]);g.lineDashOffset=-T*25;g.beginPath();g.arc(S.dry.x,S.dry.y,Math.max(0,S.R),0,6.283);g.stroke();g.setLineDash([]);
    const fo=[B.p].concat(B.live);g.strokeStyle='rgba(200,245,255,.5)';g.lineWidth=1.5;for(const o of fo)if(p2InWater(S,o)){const k=(T*1.4+(o.x%3))%1;g.globalAlpha=1-k;g.beginPath();g.ellipse(o.x,o.y,14+k*16,5+k*6,0,0,6.283);g.stroke()}g.restore()}
  if(S.br)for(const o of S.br){g.save();const gr=g.createRadialGradient(o.x,o.y,10,o.x,o.y,125);gr.addColorStop(0,'rgba(255,170,80,.22)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.beginPath();g.arc(o.x,o.y,125,0,6.283);g.fill();
    g.strokeStyle='rgba(255,190,110,.35)';g.setLineDash([8,10]);g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,125,0,6.283);g.stroke();g.restore()}
  if(S.sw)for(const s of S.sw){g.save();const r=34;g.fillStyle='#2a2622';g.beginPath();g.arc(s.x,s.y,r+6,0,6.283);g.fill();const gr=g.createRadialGradient(s.x,s.y-6,2,s.x,s.y,r);gr.addColorStop(0,s.cd>0?'#8a7a5a':'#e8c87a');gr.addColorStop(1,s.cd>0?'#4a4232':'#8a6a2a');g.fillStyle=gr;g.beginPath();g.arc(s.x,s.y+(s.on?2:0),r,0,6.283);g.fill();
    g.strokeStyle=s.cd>0?'rgba(255,230,160,.35)':'rgba(255,236,170,'+(.6+.3*Math.sin(T*5))+')';g.lineWidth=3;g.beginPath();g.arc(s.x,s.y,r-8,-1.57,-1.57+6.283*(s.cd>0?1-s.cd/8:1));g.stroke();
    g.fillStyle='rgba(30,22,10,.8)';g.beginPath();g.moveTo(s.x,s.y-12);g.lineTo(s.x+10,s.y+6);g.lineTo(s.x-10,s.y+6);g.closePath();g.fill();g.restore()}
  if(S.beams)for(const b of S.beams){const x2=b.x+Math.cos(b.a)*1500,y2=b.y+Math.sin(b.a)*1500;g.save();
    const warn=b.off>0&&b.off<1,al=b.on?1:warn?(Math.sin(T*30)>0?.6:.15):.12;g.globalAlpha=al;g.strokeStyle='rgba(255,236,180,.25)';g.lineWidth=60;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(x2,y2);g.stroke();
    g.strokeStyle='rgba(255,246,210,.9)';g.lineWidth=b.on?18:6;g.stroke();g.strokeStyle='#ffffff';g.lineWidth=b.on?6:2;g.stroke();g.restore();
    g.fillStyle='#3a3228';g.beginPath();g.arc(b.x,b.y,30,0,6.283);g.fill();g.fillStyle=b.on?'#fff2c0':'#6a5a40';g.beginPath();g.arc(b.x+Math.cos(b.a)*14,b.y+Math.sin(b.a)*14,11,0,6.283);g.fill()}
  for(const e of B.live){if(e.ring){const r=e.ring.r;g.save();const gr=g.createRadialGradient(e.x,e.y,r*.6,e.x,e.y,r);gr.addColorStop(0,'rgba(220,240,255,0)');gr.addColorStop(1,'rgba(220,240,255,.16)');g.fillStyle=gr;g.beginPath();g.arc(e.x,e.y,r,0,6.283);g.fill();
      g.strokeStyle='rgba(235,246,255,.75)';g.lineWidth=3;g.setLineDash([4,9]);g.lineDashOffset=T*20;g.beginPath();g.arc(e.x,e.y,r,0,6.283);g.stroke();g.setLineDash([]);g.restore()}
    if(e.trl&&e.trl.length>1){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=1;i<e.trl.length;i++){const k=i/e.trl.length;g.strokeStyle=`rgba(150,255,170,${.35*k})`;g.lineWidth=2+8*k;g.beginPath();g.moveTo(e.trl[i-1][0],e.trl[i-1][1]-6);g.lineTo(e.trl[i][0],e.trl[i][1]-6);g.stroke()}g.restore()}}
  if(S.mt){for(const m of S.mt){g.save();shadow(m.x,m.y,30,10,.4);g.fillStyle='#4a4038';g.beginPath();g.arc(m.x,m.y,26,0,6.283);g.fill();g.strokeStyle='#2a2420';g.lineWidth=3;g.stroke();
      g.translate(m.x,m.y-14);g.strokeStyle='#6a5030';g.lineWidth=6;g.beginPath();g.moveTo(-6,10);g.lineTo(32,-10);g.stroke();g.strokeStyle='#3a2a1a';g.lineWidth=3;g.beginPath();g.moveTo(14,-22);g.quadraticCurveTo(4,0,14,18);g.stroke();
      g.strokeStyle=m.cd>0?'#7a7a7a':'#e8eef8';g.lineWidth=2;g.beginPath();g.moveTo(0,6);g.lineTo(40,-14);g.stroke();g.restore();
      if(m.ch>0||m.cd>0){g.save();g.lineWidth=5;g.strokeStyle=m.cd>0?'rgba(160,160,170,.6)':'#fff0b0';g.beginPath();g.arc(m.x,m.y,38,-1.57,-1.57+6.283*(m.cd>0?1-m.cd/6:m.ch/2));g.stroke();g.restore()}
      else{g.save();g.strokeStyle='rgba(255,240,176,'+(.35+.25*Math.sin(T*4))+')';g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();g.arc(m.x,m.y,46,0,6.283);g.stroke();g.restore()}}
    p2DrawCutter(S)}}
function p2DrawCutter(S){const x=AW-30,sink=S.hull<=0?Math.min(1,(B.t-(S.sinkT||(S.sinkT=B.t)))/4):0;g.save();g.translate(sink*40,0);g.globalAlpha=1-sink*.6;
  const gr=g.createLinearGradient(x,0,x+180,0);gr.addColorStop(0,'#f2f4f8');gr.addColorStop(.3,'#c8ccd6');gr.addColorStop(1,'#6a7080');g.fillStyle=gr;g.beginPath();g.moveTo(x,90);g.quadraticCurveTo(x-30,AH/2,x,AH-90);g.lineTo(x+200,AH-60);g.lineTo(x+200,60);g.closePath();g.fill();
  g.strokeStyle='rgba(60,70,90,.5)';g.lineWidth=2;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x-10+i*6,110);g.quadraticCurveTo(x-30+i*10,AH/2,x-10+i*6,AH-110);g.stroke()}
  g.fillStyle='#2a3040';for(let i=0;i<8;i++){const yy=180+i*(AH-360)/7;g.beginPath();g.arc(x+18,yy,7,0,6.283);g.fill()}
  g.strokeStyle='#c8a050';g.lineWidth=4;g.beginPath();g.moveTo(x-6,96);g.quadraticCurveTo(x-36,AH/2,x-6,AH-96);g.stroke();
  const dmg=1-S.hull;if(dmg>0){g.strokeStyle='rgba(20,20,26,.9)';g.lineWidth=3;const r=seeded(99);for(let i=0;i<Math.ceil(dmg*7);i++){const yy=150+r()*(AH-300);g.beginPath();g.moveTo(x-4,yy);g.lineTo(x+16+r()*20,yy+r()*30-15);g.lineTo(x+30,yy+r()*40-20);g.stroke()}}
  g.restore()}
/* above everyone (before the light pass): hooks, marine shields, harpoons, sparks, frost on Ren */
function p2DrawTop(){const S=B&&B.p2;if(!S)return;
  for(const e of B.live){if(e.hkp){const h=e.hkp;g.save();g.strokeStyle='rgba(30,30,36,.6)';g.lineWidth=5;g.beginPath();g.moveTo(e.x,e.y-18);g.lineTo(h.x,h.y);g.stroke();g.strokeStyle='#f4f1ea';g.lineWidth=2.5;g.setLineDash([7,4]);g.stroke();g.setLineDash([]);
      g.translate(h.x,h.y);g.rotate(h.a);g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.arc(-4,0,11,-1.9,1.6);g.stroke();g.beginPath();g.moveTo(-4,-11);g.lineTo(-12,-6);g.stroke();g.restore()}
    if(e.type==='whitemarine'&&e.sa!=null&&!(e.shB>0)){g.save();g.translate(e.x,e.y-e.r*1.3);const a=e.sa;g.strokeStyle='rgba(30,34,44,.7)';g.lineWidth=9;g.beginPath();g.arc(0,0,e.r*1.45,a-.75,a+.75);g.stroke();
      g.strokeStyle='#eef2ff';g.lineWidth=5;g.stroke();g.strokeStyle='#d8b060';g.lineWidth=1.5;g.beginPath();g.arc(0,0,e.r*1.45+3,a-.7,a+.7);g.stroke();g.restore()}
    if(e.type==='petalguard'&&e.st==='cast'){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const an=i/10*6.283+T*2,rr=60+40*Math.sin(T*3+i);g.fillStyle='rgba(255,240,170,.6)';g.beginPath();g.ellipse(e.x+Math.cos(an)*rr,e.y-20+Math.sin(an)*rr*.6,6,3,an,0,6.283);g.fill()}g.restore()}}
  if(S.hp2)for(const h of S.hp2){const k=Math.min(1,h.t/.35),x=h.x+(AW-10-h.x)*k,y=h.y+(h.ty-40-h.y)*k;g.save();g.strokeStyle='#c8ccd6';g.lineWidth=2;g.beginPath();g.moveTo(h.x,h.y);g.lineTo(x,y);g.stroke();g.translate(x,y);g.fillStyle='#e8eef8';g.beginPath();g.moveTo(10,0);g.lineTo(-8,-5);g.lineTo(-8,5);g.closePath();g.fill();g.restore()}
  if(S.sp&&S.sp.length){g.save();g.globalCompositeOperation='lighter';for(const s of S.sp){const a=Math.min(1,s.l),r=(s.big?11:8)*(1+.15*Math.sin(T*8+s.x));const gr=g.createRadialGradient(s.x,s.y,0,s.x,s.y,r*2.4);gr.addColorStop(0,`rgba(255,250,220,${a})`);gr.addColorStop(.35,`rgba(255,220,130,${.6*a})`);gr.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=gr;g.beginPath();g.arc(s.x,s.y,r*2.4,0,6.283);g.fill()}g.restore()}
  if(S.chill>0||(S.cold!=null&&S.cold>60)){const p=B.p,k=Math.max(Math.min(1,S.chill),S.cold!=null?(S.cold-60)/40:0);g.save();g.globalAlpha=.6*k;g.strokeStyle='#dff8ff';g.lineWidth=2;for(let i=0;i<6;i++){const an=i/6*6.283+T*.5,x=p.x+Math.cos(an)*18,y=p.y-4+Math.sin(an)*6;g.beginPath();g.moveTo(x-4,y);g.lineTo(x+4,y);g.moveTo(x,y-4);g.lineTo(x,y+4);g.stroke()}g.restore()}
  if(S.pull){const e=S.pull.e,p=B.p;g.save();g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.moveTo(e.x,e.y-18);g.lineTo(p.x,p.y-22);g.stroke();g.restore()}
  // progress rings over Ren on beacons and mounts
  const p=B.p;const ch=(S.bc||[]).find(b=>b.on&&!b.lit)||(S.mt||[]).find(m=>m.on&&m.cd<=0);if(ch){const k=ch.lit!=null?ch.ch/2.5:ch.ch/2;g.save();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=7;g.beginPath();g.arc(p.x,p.y-90,14,0,6.283);g.stroke();g.strokeStyle='#fff0b0';g.lineWidth=4;g.beginPath();g.arc(p.x,p.y-90,14,-1.57,-1.57+6.283*k);g.stroke();g.restore()}}
/* after the light pass: warm light from fires and beacons, beam glow, the dark */
function p2DrawLit(k){const S=B&&B.p2;if(!S)return;const V=p2View();g.save();g.globalCompositeOperation='lighter';
  const glow=(x,y,r,c,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,hexA(c,a));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
  if(S.br)for(const o of S.br)glow(o.x,o.y-40,200+10*Math.sin(T*9+o.ph),'#ff9a4a',.3);
  if(S.bc)for(const o of S.bc)glow(o.x,o.y-50,o.lit?220:90,o.lit?'#ffd890':'#9ab8ff',o.lit?.3:.15);
  if(S.beams)for(const b of S.beams)if(b.on){g.strokeStyle='rgba(255,236,170,.12)';g.lineWidth=90;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x+Math.cos(b.a)*1500,b.y+Math.sin(b.a)*1500);g.stroke()}
  if(S.sp)for(const s of S.sp)glow(s.x,s.y,40,'#ffe7a0',.25);
  g.restore();
  if(S.light){const p=B.p,L=S.light,x=p.x,y=p.y-20;g.save();const gr=g.createRadialGradient(x,y,L*.55,x,y,L);gr.addColorStop(0,'rgba(2,2,6,0)');gr.addColorStop(.7,'rgba(2,2,6,.8)');gr.addColorStop(1,'rgba(2,2,6,.97)');g.fillStyle=gr;g.fillRect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0);g.restore();
    // eyes in the dark, outlines with the Lantern, and every warning stays readable
    const lan=giftOn('lantern');g.save();for(const e of B.live){const d=Math.hypot(e.x-x,e.y-y);if(d<L*.8)continue;const hy=e.y-e.r*2.2;
      if(lan){g.strokeStyle='rgba(190,200,255,.35)';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y-e.r*1.2,e.r*.9,e.r*1.6,0,0,6.283);g.stroke()}
      const bl=(T*.7+(e.ph||0)*.37)%3;if(bl<.35||e.st==='wind'){const a=e.st==='wind'?.9:Math.sin(bl/.35*Math.PI);g.fillStyle=e.type==='unlit'?`rgba(200,190,255,${a})`:`rgba(255,220,150,${a*.8})`;for(const s of [-1,1]){g.beginPath();g.arc(e.x+s*e.r*.28,hy,2.2,0,6.283);g.fill()}}}
    for(const t of B.tele){const f=Math.min(1,t.t/t.max);g.globalAlpha=.55;if(t.k==='circle'){g.strokeStyle=hexA(t.col||'#ff5a3a',.8);g.lineWidth=2;g.beginPath();g.arc(t.x,t.y,t.r,0,6.283);g.stroke()}else{g.save();g.translate(t.x,t.y);g.rotate(t.a);g.fillStyle=hexA(t.col||'#ff5a3a',.15+.25*f);g.fillRect(0,-t.w/2,t.len,t.w);g.restore()}}
    g.globalAlpha=1;for(const b of B.eb){g.fillStyle=b.col;g.beginPath();g.arc(b.x,b.y,b.r*.8,0,6.283);g.fill()}g.restore()}}
/* screen layer: cold frost, the deck's horizon */
function p2DrawScreen(){const S=B&&B.p2;if(!S||B.ended)return;
  if(S.cold!=null&&S.cold>20){const k=(S.cold-20)/80;g.save();const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(200,235,255,0)');gr.addColorStop(1,`rgba(200,235,255,${.45*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
  if(S.dk){const K=S.dk;if(Math.abs(K.a)>.02||K.ph!=='calm'){const a=K.a*.1;g.save();g.translate(W/2,Math.max(64,H*.12));g.rotate(a);g.strokeStyle='rgba(200,230,255,.55)';g.lineWidth=2;g.beginPath();g.moveTo(-W*.6,0);g.lineTo(W*.6,0);g.stroke();
    g.fillStyle='rgba(120,170,210,.12)';g.fillRect(-W*.6,0,W*1.2,10);g.restore();
    if(K.ph!=='calm'){g.save();g.globalAlpha=K.ph==='warn'?.35+.35*Math.sin(T*16):.5;g.fillStyle='#e8f4ff';g.font='700 34px "Barlow Condensed",sans-serif';g.textAlign='center';g.fillText(K.dir>0?'»  »  »':'«  «  «',W/2,H*.5+12);
      if(K.ph==='warn'){g.font='600 15px "Barlow Condensed",sans-serif';g.fillText('THE DECK ROLLS',W/2,H*.5-22)}g.restore()}}}}
hazDraw=(function(o){return function(gc){const r=o(gc);try{p2DrawUnder()}catch(e){if(warned++<5)console.warn('p2 draw',e)}return r}})(hazDraw);
guDraw=(function(o){return function(){const r=o();try{p2DrawTop()}catch(e){if(warned++<5)console.warn('p2 draw',e)}return r}})(guDraw);
drawStreak=(function(o){return function(){try{p2DrawScreen()}catch(e){if(warned++<5)console.warn('p2 draw',e)}return o()}})(drawStreak);

/* ---------- bots and debug ---------- */
/* where a bot should go for a style (switches, beacons, mounts, fires, dry ground, sparks) and what to keep away from */
function p2Bot(){const S=B&&B.p2;if(!S)return null;const p=B.p,out={avoid:[],lines:[]};let best=null,bw=0;const want=(x,y,w)=>{if(w>bw){bw=w;best={x,y}}};
  const crowd=B.live.filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<220).length;
  if(S.sw){const act=S.beams.filter(b=>b.on);const near=act.some(b=>segDist(p.x,p.y,b.x,b.y,b.x+Math.cos(b.a)*1500,b.y+Math.sin(b.a)*1500)<220);if(act.length&&near)for(const s of S.sw)if(s.cd<=0)want(s.x,s.y,2.2-Math.hypot(s.x-p.x,s.y-p.y)/600)}
  if(S.beams)for(const b of S.beams)if(b.on||b.off<1.2)out.lines.push({x:b.x,y:b.y,a:b.a,len:1500,w:40});
  if(S.br&&S.cold>50){let o=null,bd=1e9;for(const b of S.br){const d=Math.hypot(b.x-p.x,b.y-p.y);if(d<bd){bd=d;o=b}}if(o)want(o.x+(o.x<AW/2?40:-40),o.y+30,S.cold>80?4:2.5)}
  if(S.mt&&S.hull>0&&crowd<5)for(const m of S.mt)if(m.cd<=0)want(m.x,m.y,2-Math.hypot(m.x-p.x,m.y-p.y)/700);
  if(S.bc&&crowd<6)for(const b of S.bc)if(!b.lit)want(b.x,b.y,2.2-Math.hypot(b.x-p.x,b.y-p.y)/700);
  if(S.R!=null){const d=Math.hypot(p.x-S.dry.x,p.y-S.dry.y);if(d>S.R-60)want(S.dry.x,S.dry.y,3)}
  if(S.sp)for(const s of S.sp){const d=Math.hypot(s.x-p.x,s.y-p.y);if(d<320)want(s.x,s.y,1.2-d/400)}
  if(S.shelf)for(const o of S.shelf)if(o.hp>0)out.avoid.push({x:o.x,y:o.y-30,r:90});
  for(const e of B.live)if(e.ring)out.avoid.push({x:e.x,y:e.y,r:e.ring.r});
  if(S.tg){const L=S.tg.filter(t=>t.hp>0);if(L.length&&!best){let w=null,lo=2;for(const t of L)if(t.hp/t.max<lo){lo=t.hp/t.max;w=t}if(w&&Math.hypot(w.x-p.x,w.y-p.y)>200)want(w.x,w.y,1)}}
  if(S.noise!=null&&S.noise>45)out.quiet=1;
  if(S.shelf&&B.live.some(e=>S.shelf.some(o=>o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<100)))out.quiet=1;
  if(best){out.x=best.x;out.y=best.y;out.w=bw}return out}
/* ASC.dbg.p2fight({style:'cold',tier:60}): a quick test fight with that style. Any battle key works (rule, givers, boss:true, mission...).
   Ren can't die unless safe:false. pow:N multiplies Ren's damage (fresh test saves have weak gear). */
const P2TEST={hooks:[['pruner',5],['whitemarine',3]],givers:[['pruner',4],['ledgerling',5]],deck:[['whitemarine',4],['pruner',4]],cold:[['frostthing',8],['keeper',2]],dark:[['unlit',6],['rootspawn',3]],
  machine:[['ledgerling',5],['keeper',2]],camp:[['rootspawn',5],['rooteel',4]],vault:[['ledgerling',5],['keeper',3]],chase:[['whitemarine',4],['pruner',3]],rally:[['whitemarine',4],['petalguard',2]],
  flood:[['rooteel',5],['rootspawn',4]],given:[['petalguard',2],['unlit',4],['pruner',3]]};
function p2fight(o){o=Object.assign({},o||{});const st=o.style||'hooks';if(!P){P=fresh('Ren');P.flags.seenTut=1;P.seenTut=1}
  P.lv=Math.max(P.lv,MAXLV);P.tier=Math.max(P.tier,8);P.pot=Math.max(P.pot,3);if(P.ch<P2_FIRST)P.ch=P2_FIRST;if(!P.rn)P.rn=Math.floor(((o.tier||60)-50)*1.6);gearDirty();
  const w=P2TEST[st]||P2TEST.hooks,cfg=Object.assign({id:'p2test_'+st,name:'Test · '+st,area:'docks',tier:60,mission:'clear',style:st,waves:[w,w,w]},o);
  if(st==='rally'&&!cfg.rally)cfg.rally=Object.keys(CAST).filter(k=>k!=='me'&&CAST[k].look).slice(0,3);
  if(o.boss===true)cfg.boss=Object.keys(BOSS).slice(-1)[0];delete cfg.safe;delete cfg.pow;closeSheet();show('res',false);startBattle(cfg,()=>toHub('Test fight over'),{retry:()=>p2fight(o)});if(B&&o.safe!==false)B._p2safe=1;if(B&&o.pow)B._p2pow=+o.pow;return cfg}
function p2Dbg(){return{p2fight,p2Bot,chRn,chOK,giftOn,P2_STYLE_KEYS,
  win:()=>{if(B)B._p2force=1;win()},
  p2gift:k=>{p2Gift(k,true);return giftOn(k)},
  /* fake Part Two chapters in memory only (to look at the chapter list): ASC.dbg.p2fake(3) */
  p2fake:n=>{for(let i=0;i<(n||1);i++){const k=CHAP.length+1;CHAP.push({id:'c'+k,act:17+Math.floor((k-101)/8),title:'Test chapter '+k,blurb:'A test row.',steps:[['nar','Test.']]})}return CHAP.length}}}
