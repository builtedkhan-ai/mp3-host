/*BK*/const BKX={kitT:'His knack',kitD:'Before the Registry, before anyone measured anything, there was one thing he could always do. Pick it carefully. This choice is for good.',kitC:'Pick the knack you want. It changes the next time you fight.',pick:'Pick',set:'Knack',setD:'Your own skill, outside the story ones.',setB:'Change',
kit:{blade:{n:'Stormblade',s:'Blade',d:'A sword made of lightning. He lunges at the nearest enemy, then cuts three times. Every cut throws a crackling wave forward, and the last one makes lightning jump between them. Every 7 seconds.'},
aegis:{n:'Aegis',s:'Aegis',d:'Four shields of light circle him for a few seconds. They block enemy shots and send lightning back at the shooter, cut anything that gets close, then fly out in a burst. Every 15 seconds.'},
comet:{n:'Comet',s:'Comet',d:'He jumps high, and nothing can touch him while he is up. He crashes down on the biggest crowd. The blast slows everything nearby and leaves the ground burning. Every 10 seconds.'}},
f:{bran:{fast:["Slow down. I haven't hit anything yet.","Was that all of them? I was still warming up.","{t}. My tea takes longer than that."],big:["What was that.","I'm standing behind you from now on.","Do that again and warn me first."],loot:["That's worth more than my house. Don't drop it.","Put that somewhere safe. Somewhere that isn't your pocket."]},
corin:{fast:["That isn't in your file.","The Registry timed you wrong. Or someone did."],big:["E-minus. Your papers say E-minus.","I'm going to have to write that down. I don't want to."],loot:["Warden stores don't issue things like that.","Where did you get that? Don't answer."]},
hanne:{fast:["Done already? I had a plan for that.","Remind me never to bet against you."],big:["Fraud Company, they call us. Look at you.","Do that again where the Registry can't see."],loot:["Can I hold it? No? Fair.","That's going to make someone jealous. Probably me."]},
isolde:{fast:["{t}. I counted.","Faster than last time. I'm still counting."],big:["That was a lot of numbers at once.","I'll need a bigger ledger."],loot:["Write down where you found that. Someone will ask.","That one has a history. You can feel it."]},
marrow:{fast:["Good. Don't let it make you careless.","Clean. Do it like that every time."],big:["Keep that one for when it counts.","Nobody in this company saw that. Understood?"],loot:["Don't flash it around. People talk.","Wear it. Don't show it off."]},
teo:{fast:["Oh. That's it? Good.","I didn't even get scared that time."],big:["Can you teach me that? You can't, can you.","My papers say E too. Mine don't do that."],loot:["That's nicer than anything I own.","Is it heavy? It looks heavy."]},
maren:{fast:["You're breathing hard. Sit when we're home.","That fast? Who taught you that?"],big:["{N}. What was that.","We'll talk about this at home."],loot:["Don't bring that to the table until it's clean."]},
pia:{fast:["Show-off. Do it again.","I blinked and it was over."],big:["Okay. Nobody saw that. I'm nobody.","You've been practising without me."],loot:["That's shiny. That's suspicious. I love it."]}},
h:{wex:{leg:["Bring that to me before you show it to anyone else.","I could sell that twice. Don't tell me where it came from."],myth:["Put it away. Slowly. People are looking.","I've seen one of those once. In a locked case."]},
pia:{leg:["You came back with something shiny. And all your fingers. Good."],myth:["That thing hums. Why does it hum?","Is that real? Don't answer. It is."]},
odile:{leg:["That isn't culvert junk. Where were you really?"],myth:["I won't ask. Keep it out of my ledger."]},
maren:{leg:["Wipe it before you bring it to the table."],myth:["Where did you get that? ... Fine. Eat first."]}}};/*BKEND*/
/*BKX*/
/* Starting skill (Ren's knack), people who react in and after fights, and suspicion that follows real power. */
function suspAdd(n){if(B&&B.witness&&!B.ended&&!B.seen){B.susp+=n*(1+.2*Math.min(5,+(P.flags&&P.flags.heat)||0))*(P.rk?.5:1);if(B.susp>=100){B.susp=100;wasSeen()}}}
const KITK=['blade','aegis','comet'],KITCD={blade:7,aegis:15,comet:10};
function kitPick(after,change){const cards=KITK.map(k=>{const t=BKX.kit[k];return `<div class="card"><div class="tx"><b>${t.n}</b><small>${t.d}</small></div><button class="btn ${P.kit===k?'p':''}" data-kit="${k}">${BKX.pick}</button></div>`}).join('');
  sheet(BKX.kitT,`<p style="color:var(--dim);margin:0 0 8px">${change?BKX.kitC:BKX.kitD}</p>${cards}`,b=>{b.querySelectorAll('[data-kit]').forEach(x=>x.addEventListener('click',()=>{P.kit=x.dataset.kit;save();au.sfx('unlock');closeSheet();if(after)after()}))})}
function kitOffer(){if(mode!=='hub'||!P)return;if(P.kit&&KITK.indexOf(P.kit)<0)P.kit=null;if(P.kit)return;if(!$('sheet').classList.contains('hide'))return;kitPick(null)}
const KITI={blade:'⚔',aegis:'⛨',comet:'☄'};
function kitBtn(){if(P&&P.kit&&KITK.indexOf(P.kit)<0)P.kit=null;let el=$('k_kit');if(!el){el=document.createElement('button');el.className='sk';el.id='k_kit';el.style.cssText='right:186px;bottom:-4px;border-color:rgba(255,214,140,.7)';el.innerHTML='<span><i>✧</i><b style="font-weight:600"></b></span>';el.addEventListener('pointerdown',e=>{e.preventDefault();useKit()});const k=$('k_skip');(k&&k.parentNode||document.body).appendChild(el)}
  el.classList.toggle('locked',!P||!P.kit);if(P&&P.kit){el.dataset.k=P.kit;el.querySelector('i').textContent=KITI[P.kit];el.querySelector('b').textContent=BKX.kit[P.kit].s}return el}
/* knack power grows with tier and level */
function kitPow(){const g=GB();return rlDps()*(1+.012*(P.level||P.lv||1))*.75*(1+(g.knk||0)/100)*(1+.12*(g.kl||0))*(B&&B.fmT>0?2.5:1)}
function kitDense(r){let best=null,bn=-1e9;for(const e of B.live){if(e.hp<=0)continue;let n=(e.boss?3:0)-Math.hypot(e.x-B.p.x,e.y-B.p.y)/160;for(const o of B.live)if(o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<r)n++;if(n>bn){bn=n;best=e}}return best}
function kitNew(){return {cd:0,max:0,arcs:[],sl:null,waves:[],aeT:0,sh:0,leap:null,crater:null,lift:0}}
function kitAim(){const p=B.p;let dx=B.mvX||0,dy=B.mvY||0;const n=nearest(p,520);if(n){dx=n.x-p.x;dy=n.y-p.y}else if(Math.hypot(dx,dy)<.2){dx=Math.cos(p.face||0);dy=Math.sin(p.face||0)}return Math.atan2(dy,dx)}
function kitChain(e,n,dmg){const K=B.kc;let from=e;const hit=new Set([e]);for(let i=0;i<n;i++){let best=null,bd=230;for(const o of B.live){if(o.hp<=0||hit.has(o))continue;const d=Math.hypot(o.x-from.x,o.y-from.y);if(d<bd){bd=d;best=o}}if(!best)break;hit.add(best);K.arcs.push({x0:from.x,y0:from.y-from.r,x:best.x,y:best.y-best.r,t:.18});hitEnemy(best,dmg,Math.atan2(best.y-from.y,best.x-from.x),30,false);from=best}}
function useKit(){if(!B||B.ended||B.paused||!P.kit||KITK.indexOf(P.kit)<0)return;if(!B.kc||B.kc.falls)B.kc=kitNew();const K=B.kc;if(K.cd>0||K.leap||K.sw){au.sfx('deny');return}
  const p=B.p,k=P.kit,tr=P.tier||0;K.cd=KITCD[k]*(1-Math.min(.3,tr*.025))*(1-GB().cdr/100)*(1-dmv('cdr',0))*(1-(GB().kcd||0)/100)*(1-.04*(GB().kl||0))*(guOn().tide?.7:1)*(umOn().clear?1-.3*umOn().clear:1);K.max=K.cd;guKit();
  if(k==='blade'){const a=kitAim();const n=nearest(p,240);const lu=n?Math.max(0,Math.min(200,Math.hypot(n.x-p.x,n.y-p.y)-55)):50;const x0=p.x,y0=p.y,x1=clamp(p.x+Math.cos(a)*lu,40,AW-40),y1=clamp(p.y+Math.sin(a)*lu,60,AH-30);p.inv=Math.max(p.inv||0,.45);kitFx(x0,y0-26,'#9fe0ff',6,200,'star_07');
    for(const e of B.live.slice()){if(e.hp<=0)continue;if(segDist(e.x,e.y,x0,y0,x1,y1)<40+e.r)hitEnemy(e,kitPow()*1.2,a,60)}K.glide={x0,y0,x1,y1,t:0,l:.16};K.dash={x0,y0,x1,y1,t:.3,sd:(Math.random()*1e9)|0};
    K.sw={a,ang:a-2.2,from:a-2.2,to:a-1.5,ph:'sum',t:0,l:.2,len:0,dir:1,n:0,max:3+(tr>=5?1:0),hist:[],hit:false,big:false,al:1};const hx=Math.cos(a)*22,hy=-30+Math.sin(a)*22;{fxS('cring',hx,hy,{l:.42,sc:.6,f1:3,vr:2.4,on:p,a:.5})}kitCirc({follow:1,dx:hx,dy:hy,r0:70,r1:14,l:.38,spd:9,col:'#9fe0ff',a:.55});kitCirc({follow:1,dx:hx,dy:hy,r0:10,r1:58,l:.42,spd:-7,col:'#9fe0ff',a:.4});kitCirc({follow:1,dx:0,dy:0,r0:40,r1:95,l:.42,spd:3,fl:.38,col:'#5fc8ff',a:.45});au.sfx('blink');au.sfx('swDraw')}
  else if(k==='aegis'){K.aeT=6+tr*.3;K.aeM=K.aeT;K.zt=0;K.blk=0;kitCirc({follow:1,r0:20,r1:120,l:.5,spd:4,fl:.38,col:'#ffe9a8'});kitCirc({follow:1,dy:-30,r0:90,r1:30,l:.45,spd:-6,col:'#fff4c0'});au.sfx('halo');au.sfx('sigil');puff(p.x,p.y-30,'#ffe9a8',16)}
  else if(k==='comet'){let t=kitDense(150),x,y;if(t&&Math.hypot(t.x-p.x,t.y-p.y)<480){x=t.x;y=t.y}else{const a=kitAim();x=p.x+Math.cos(a)*260;y=p.y+Math.sin(a)*260}
    K.leap={x0:p.x,y0:p.y,x1:clamp(x,40,AW-40),y1:clamp(y,70,AH-30),t:0,l:.55};kitCirc({x:p.x,y:p.y,r0:30,r1:110,l:.5,spd:6,fl:.38,col:'#ffb35a'});kitCirc({x:p.x,y:p.y,r0:100,r1:20,l:.4,spd:-8,fl:.38,col:'#fff1c0'});kitCirc({x:K.leap.x1,y:K.leap.y1,r0:150,r1:150,l:.58,spd:2.5,fl:.4,col:'#ff8a3a',a:.8});au.sfx('dash');au.sfx('sigil')}
  bty('skill');B.skId='kit';rlOnCast();asxOnCast();suspAdd(28);abSeen(k);B.kitN=(B.kitN||0)+1;if(B.helper&&!B.mkA&&!(P.flags.mkAl&&P.flags.mkAl[B.helper.id+':'+k])&&P.flags.dynS&&P.flags.dynS[B.helper.id+':'+k]){B.mkA=1;const h=B.helper.id;(P.flags.mkAl=P.flags.mkAl||{})[h+':'+k]=1;setTimeout(()=>{if(B&&!B.ended)bark(h,MK.ally[k])},900)}else{bkSkill(1);setTimeout(()=>{if(B&&!B.ended)dynSay(k)},450)}}
const VFXI={};function vfxImg(k){const v=ASC.VFX&&ASC.VFX[k];if(!v)return null;let im=VFXI[k];if(!im){im=VFXI[k]=new Image();im.src=v.d}return im.complete&&im.naturalWidth?im:null}
function vfxDraw(k,row,fr,x,y,rot,sc,al,flip){const im=vfxImg(k),v=ASC.VFX&&ASC.VFX[k];if(!im||al<=0)return;fr=Math.max(0,Math.min(v.n-1,fr|0));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,al);g.translate(x,y);g.rotate(rot);g.scale(flip?-sc:sc,sc);g.drawImage(im,fr*v.fw,row*v.fh,v.fw,v.fh,-v.fw/2,-v.fh/2,v.fw,v.fh);g.restore()}
/* Sharp slash crescent: white-hot cutting edge, thin blue body, soft outer glow. aT = tail angle, aH = head angle. */
function crescent(cx,cy,R,aT,aH,th,al,sy,sym,d){if(al<=.01||Math.abs(aH-aT)<.02)return;const X=ASC.swfx||ASC.crisp;if(X){X.smear(g,cx,cy,R,aT,aH,th,al,sy,'blue',d||0,{sym:!!sym,glint:!sym,streaks:sym?2:4});return}const n=28,sp=aH-aT;
  const wd=u=>sym?Math.pow(Math.sin(Math.PI*u),1.1):Math.pow(u,1.25)*(u>.86?1-Math.pow((u-.86)/.14,2)*.92:1);
  const shape=(k,edge)=>{g.beginPath();for(let i=0;i<=n;i++){const u=i/n,an=aT+sp*u,r=R+th*k*.25;g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}for(let i=n;i>=0;i--){const u=i/n,an=aT+sp*u,r=R-th*wd(u)*(edge?.3:k);g.lineTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r*sy)}g.closePath();g.fill()};
  g.save();g.globalCompositeOperation='lighter';
  g.globalAlpha=Math.min(1,.2*al);g.fillStyle='#1f6cff';shape(2.2,0);
  g.globalAlpha=Math.min(1,.6*al);g.fillStyle='#4fb2ff';shape(1,0);
  g.globalAlpha=Math.min(1,.55*al);g.fillStyle='#bfeaff';shape(.6,0);
  g.globalAlpha=Math.min(1,al);g.fillStyle='#ffffff';shape(.3,1);
  g.restore()}
function vfxAdd(o){const K=B.kc;(K.vfx=K.vfx||[]).push(Object.assign({t:0,l:.22,sc:1,row:0,k:'sl',rot:0,al:1,fr0:0},o))}
function kitSlash(K,a,big,spin){const p=B.p,D=kitPow();let nH=0;
  for(const e of B.live.slice()){if(e.hp<=0)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);let da=Math.atan2(dy,dx)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(d<(big?215:180)+e.r&&(spin||Math.abs(da)<1.4)){hitEnemy(e,D*(big?2.6:1.7),Math.atan2(dy,dx),big?240:90);fxR('slashHit',e.x,e.y-e.r,{big,rot:(spin?Math.atan2(dy,dx):a)+1.5708+rnd(-.35,.35),n:nH++});kitFx(e.x,e.y-e.r,big?'#d8f4ff':'#9fe0ff',big?4:3,260,'star_07');e.stun=Math.max(e.stun||0,big?.6:.25);if(big)kitChain(e,3,D*.8)}}
  if(spin){for(let i=0;i<6;i++){const b=a+i*1.047;K.waves.push({x:p.x+Math.cos(b)*40,y:p.y-24+Math.sin(b)*40,a:b,v:800,d:0,max:380,w:105,hit:new Set(),big:true})}}
  else K.waves.push({x:p.x+Math.cos(a)*40,y:p.y-24+Math.sin(a)*40,a,v:950,d:0,max:540,w:big?120:85,hit:new Set(),big});
  B.shake=Math.max(B.shake,big?.45:.16);B.hitstop=Math.max(B.hitstop,big?.09:nH?.035:.02);if(big){K.flash=.12;K.ifr=.08}if(big)fxR('bladeNova',p.x,p.y-18);au.sfx(big?'tslam':'slash');if(big)au.sfx('swFin');else if(nH)au.sfx('swHit');au.sfx('bolt')}
const REN_K=.95;
function renHd(an,fi,d){const H=ASC.REN&&ASC.REN.hd&&ASC.REN.hd[an];if(!H)return null;const n=H.length,i0=Math.max(0,Math.min(n-1,Math.floor(fi))),i1=Math.min(n-1,i0+1),t=Math.max(0,Math.min(1,fi-i0)),a=H[i0][d],b=H[i1][d]||a;if(!a)return null;return a.map((v,j)=>v+(b[j]-v)*t)}
/* the sword hand while a normal swing plays: follows the body frames exactly; backhands play the cut in reverse */
function renSwN(){return ASC.REN&&ASC.REN.fr&&ASC.REN.fr.swing?ASC.REN.fr.swing.length:4}
function renSwFi(S){const n=renSwN()-1,f=Math.min(1,S.t/S.l),e=f<.12?0:Math.min(1,(f-.12)/.6),q=e*e*(3-2*e)*n;return S.dir<0?n-q:q}
/* between cuts both hands stay on the hilt: overhead while summoning, then wherever the last cut ended */
function renHoldI(S){const n=renSwN()-1;return S.ph==='sum'?0:(S.big||S.dir>=0?n:0)}
/* the finisher is a whirlwind: Ren turns with the blade, arms out level (the swing frame where the blade is horizontal), hilt in his hands */
function renSpinI(){return Math.min(3,renSwN()-1)}
function renSword(p,S){if(!ASC.REN||!ASC.REN.hd)return null;if(S.big&&S.ph==='swing'){const h=renHd('swing',renSpinI(),renDir(S.ang));return h?{x:p.x+h[0]*REN_K,y:p.y+h[1]*REN_K,ang:S.ang}:null}const d=renDir(S.a),h=renHd('swing',S.ph==='swing'?renSwFi(S):renHoldI(S),d);if(!h)return null;
  return {x:p.x+h[0]*REN_K,y:p.y+h[1]*REN_K,ang:Math.atan2(h[3]-h[1],h[2]-h[0])}}
function renSweep(a,dir){const H=ASC.REN&&ASC.REN.hd&&ASC.REN.hd.swing;if(!H)return null;const d=renDir(a),cy=-36/REN_K;let prev=null,acc=0,a0=null;
  for(let i=0,n=H.length;i<n;i++){const h=H[dir<0?n-1-i:i][d];if(!h)continue;const an=Math.atan2(h[3]-cy,h[2]);if(prev==null){a0=an}else{acc+=Math.atan2(Math.sin(an-prev),Math.cos(an-prev))}prev=an}
  if(a0==null)return null;if(Math.abs(acc)<1.6){const m=a0+acc/2,sg=acc<0?-1:1;a0=m-.8*sg;acc=1.6*sg}return [a0,a0+acc]}
ASC.renPalm=(p,aim)=>{if(!ASC.REN||!ASC.REN.hd||!ASC.REN.hd.shoot)return null;const d=renDir(aim),h=ASC.REN.hd.shoot[2][d===0?4:d];return h?{x:p.x+(d===0?-h[0]:h[0])*REN_K,y:p.y+h[1]*REN_K}:null};
function kitSwTick(K,dt){const S=K.sw,p=B.p;S.t+=dt;const f=Math.min(1,S.t/S.l);
  const ease=S.ph==='swing'?(f<.18?-.06*Math.sin(f/.18*Math.PI):1-Math.pow(1-(f-.18)/.82,3)):1-Math.pow(1-f,3);
  S.ang=S.from+(S.to-S.from)*ease;if(!(S.big&&S.ph==='swing')){const Q=renSword(p,S);if(Q)S.ang=Q.ang}
  if(S.ph==='sum')S.len=110*(1-Math.pow(1-f,2));
  if(S.ph==='swing'&&!S.hit&&f>=.42){S.hit=true;kitSlash(K,S.a,S.big,S.big);B.shake=Math.max(B.shake,S.big?.35:.14)}
  if(S.ph==='out'){S.al=1-f;S.len=110*(1-.3*f)}
  S.hist.push({a:S.ang,t:0});for(const h of S.hist)h.t+=dt;S.hist=S.hist.filter(h=>h.t<.11);
  if(f>=1){if(S.ph==='out'){K.sw=null;return}
    if(S.ph==='swing'){S.n++;if(S.n>=S.max){S.ph='out';S.t=0;S.l=.22;S.from=S.to=S.ang;return}S.ph='hold';S.t=0;S.l=.05;S.from=S.to=S.ang;return}
    // a short gather before the finisher
    if(S.ph==='hold'&&S.n===S.max-1&&!S.gd){S.gd=1;S.ph='gath';S.t=0;S.l=.12;S.from=S.to=S.ang;au.sfx('swGath');return}
    // start the next swing (summon, hold or gather finished)
    const big=S.n===S.max-1;S.big=big;S.hit=false;S.ph='swing';S.t=0;S.dir=S.n%2?-1:1;
    const n=nearest(p,320);if(n)S.a=Math.atan2(n.y-p.y,n.x-p.x);S.from=S.ang;
    if(big){S.to=S.from+S.dir*6.283*1.08;S.l=.34}else{S.to=S.a+1.45*S.dir;S.l=.17}
    p.castT=.18;p.aimA=S.a;p.dir=Math.cos(S.a)>=0?1:-1;au.sfx(big?'swW3':S.dir>0?'swW1':'swW2');
    K.slc=K.slc||[];if(big){K.slc.push({t:0,l:.44,R:124,th:26,a0:S.from,a1:S.from+S.dir*6.283*1.12,sy:.7,spin:S.dir},{t:0,dl:.05,l:.4,R:98,th:12,a0:S.from+S.dir*.6,a1:S.from+S.dir*6.283*1.05,sy:.7,al:.6})}
    else{const W=renSweep(S.a,S.dir),b0=W?W[0]:S.a-1.45*S.dir,b1=W?W[1]:S.a+1.4*S.dir,bm=(b1-b0)*.08;K.slc.push({t:0,dl:.03,l:.26,R:98,th:25,a0:b0,a1:b1,sy:.82,cut:1},{t:0,dl:.06,l:.21,R:70,th:8,a0:b0+bm,a1:b1-bm,sy:.82,al:.5})}
    const st=big?36:22,x1=clamp(p.x+Math.cos(S.a)*st,40,AW-40),y1=clamp(p.y+Math.sin(S.a)*st,60,AH-30);K.glide={x0:p.x,y0:p.y,x1,y1,t:0,l:.12}}}
function kitTick(dt){const K=B&&B.kc;if(!K||K.falls)return;const cr=B.rl&&B.rl.ovT>0?3:1;if(K.cd>0)K.cd-=dt*cr;const p=B.p,D=kitPow();
  for(let i=K.arcs.length-1;i>=0;i--){K.arcs[i].t-=dt;if(K.arcs[i].t<=0)K.arcs.splice(i,1)}
  if(K.flash>0)K.flash-=dt;if(K.ifr>0)K.ifr-=dt;if(K.vfx){for(const v of K.vfx)v.t+=dt;K.vfx=K.vfx.filter(v=>v.t<v.l)}if(K.slc){for(const c of K.slc)c.t+=dt;K.slc=K.slc.filter(c=>c.t<c.l+(c.dl||0))}if(K.circ){for(const c of K.circ)c.t+=dt;K.circ=K.circ.filter(c=>c.t<c.l)}if(K.bfx){for(const b of K.bfx)b.t-=dt;K.bfx=K.bfx.filter(b=>b.t>0)}if(K.fly){for(const f of K.fly){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=dt*14}K.fly=K.fly.filter(f=>f.t>0);if(!K.fly.length)K.fly=null}
  if(K.dash){K.dash.t-=dt;if(K.dash.t<=0)K.dash=null}if(K.glide){const G=K.glide;G.t+=dt;const f=Math.min(1,G.t/G.l),e2=1-Math.pow(1-f,3);p.x=G.x0+(G.x1-G.x0)*e2;p.y=G.y0+(G.y1-G.y0)*e2;p.vx=p.vy=0;if(f>=1)K.glide=null}
  if(K.sw)kitSwTick(K,dt);
  for(let i=K.waves.length-1;i>=0;i--){const w=K.waves[i],s=w.v*dt;w.x+=Math.cos(w.a)*s;w.y+=Math.sin(w.a)*s;w.d+=s;
    for(const e of B.live.slice()){if(e.hp<=0||w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.y-24-w.y+24)<w.w*.55+e.r){w.hit.add(e);hitEnemy(e,D*(w.big?1.6:1.0),w.a,70);fxR('waveHit',e.x,e.y-e.r);if(Math.random()<.5||w.big)kitChain(e,2,D*.5)}}
    if(w.d>=w.max||w.x<-50||w.x>AW+50||w.y<-50||w.y>AH+50)K.waves.splice(i,1)}
  if(K.aeT>0&&!B.ended){K.aeT-=dt;K.zt-=dt;const sp=[];for(let i=0;i<4;i++){const an=T*4.2+i*1.5708;sp.push({x:p.x+Math.cos(an)*64,y:p.y-26+Math.sin(an)*44})}K.sp=sp;
    for(const b of B.eb){if(b.l<=0)continue;const d=Math.hypot(b.x-p.x,b.y-(p.y-26));if(d<92){b.l=0;K.blk++;kitFx(b.x,b.y,'#fff4c0',5,160);(K.bfx=K.bfx||[]).push({x:b.x,y:b.y,t:.3});fxT(b.x,b.y,'star_08','#ffe9a8',60,26,.22,1,0);fxT(b.x,b.y,'circle_02','#fff4c0',10,46,.25,.8,0);fxS('shield',b.x,b.y,{l:.32,sc:.32,f0:4,f1:11,a:.7});if(K.blk%2===1){const n=nearest({x:b.x,y:b.y},420);if(n){K.arcs.push({x0:b.x,y0:b.y,x:n.x,y:n.y-n.r,t:.18});hitEnemy(n,D*.7,angTo(p,n),40,false)}}}}
    if(K.zt<=0){K.zt=.25;for(const e of B.live.slice()){if(e.hp<=0)continue;for(const s of sp)if(Math.hypot(e.x-s.x,e.y-e.r-s.y)<e.r+22){hitEnemy(e,D*.55,angTo(p,e),140,false);break}}}
    if(K.aeT<=0){rlHitAll(p.x,p.y,230,D*1.8,260,.5);B.rl.waves.push({x:p.x,y:p.y,t:0,l:.45,r:240,col:'#ffe9a8',k:'slam'});K.fly=sp.map(s=>{const a=Math.atan2(s.y-(p.y-26),s.x-p.x);return{x:s.x,y:s.y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,t:.45,r:0}});K.flash=.12;au.sfx('tslam');B.shake=Math.max(B.shake,.35)}}
  const L=K.leap;if(L){L.t+=dt;const f=Math.min(1,L.t/L.l),e2=f<.5?2*f*f:1-2*(1-f)*(1-f);p.x=L.x0+(L.x1-L.x0)*e2;p.y=L.y0+(L.y1-L.y0)*e2;p.vx=p.vy=0;p.inv=Math.max(p.inv||0,.15);K.lift=Math.sin(f*Math.PI)*150;if(Math.random()<.7){fxT(p.x+rnd(-6,6),p.y-26-K.lift,'flame_02','#ffb04a',34,14,.35,.8,(L.x1>=L.x0?-1:1)*.4+rnd(-.2,.2));if(f>.5)fxT(p.x,p.y-26-K.lift,'flare_01','#fff0c0',60,30,.15,.8,0)}
    if(f>=1){K.lift=0;K.leap=null;rlHitAll(p.x,p.y,215,D*4.5,340,1.2);for(const e of B.live)if(e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<290)e.slw=Math.max(e.slw||0,2.5);
      B.rl.waves.push({x:p.x,y:p.y,t:0,l:.55,r:240,col:'#ffb35a',k:'slam'});B.rl.waves.push({x:p.x,y:p.y,t:-.08,l:.5,r:150,col:'#ffffff',k:'slam'});puff(p.x,p.y-10,'#ffcf8a',30);fxT(p.x,p.y-20,'star_09','#fff4d0',260,80,.3,1,0);fxT(p.x,p.y-10,'scorch_01','#ff9a3a',60,380,.5,.75);fxT(p.x,p.y-30,'fire_01','#ff7a2a',80,300,.7,.6);fxT(p.x,p.y-40,'smoke_04','#a0502a',120,340,1.2,.35);if(ASC.crisp){ASC.crisp.add('boom',p.x,p.y,{m:.7,r:200})}fxS('boom',p.x,p.y-20,{l:.45,sc:.9,f0:3,a:.4,dl:.04});K.ifr=.07;for(let i=0;i<6;i++){const a=i*1.047+rnd(-.3,.3);fxT(p.x+Math.cos(a)*70,p.y-10+Math.sin(a)*30,'flame_02','#ffb04a',40,70,.6,.7,a+1.57)}K.crater={x:p.x,y:p.y,t:3+.1*(P.tier||0),zt:0};
      B.shake=Math.max(B.shake,.8);B.hitstop=Math.max(B.hitstop,.1);K.flash=.25;kitFx(p.x,p.y-10,'#8a5a3a',18,420);kitFx(p.x,p.y-10,'#ffcf6a',22,360);au.sfx('explode');au.sfx('tslam')}}
  const C=K.crater;if(C&&!B.ended){C.t-=dt;C.zt-=dt;if(C.zt<=0){C.zt=.3;for(const e of B.live.slice())if(e.hp>0&&Math.hypot(e.x-C.x,e.y-C.y)<140+e.r)hitEnemy(e,D*.35,angTo(C,e),0,false)}if(C.t<=0)K.crater=null}}
function kitTaken(){return (B&&B.kc&&B.kc.aeT>0?.8:1)*xuTaken()}
