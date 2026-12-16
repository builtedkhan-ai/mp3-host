/* ---- Elite packs and Uber bosses ----
   Elites (champions) roll powers you can read above their heads. Packs: a champion leader with
   minions of its kind. Ubers: story bosses fought again far stronger, with phases and an enrage timer. */
/*UB*/const UB={blocked:'Shielded',enrIn:'Enrage in {t}',enrNow:'ENRAGED',enr:'Enraged',enrS:'It hits much harder now. Finish it.',ph:'Phase {n}',phS:'Its champions answer the call.',
 menu:'Ubers',title:'Uber bosses',intro:'Bosses from the story, back much stronger. Phases, champions, and a timer: if it runs out, the boss goes berserk. Big rewards, every kill.',
 locked:'Reach level 30 to face the Ubers.',hidden:'??? Finish more of the story to unlock.',need:'Needs level {n}',fight:'Fight',kills:'Kills {n}',best:'Best {t}',never:'Not beaten yet',
 tier:'Uber · Tier {n}',tip:'Watch the timer. Break the champions fast.',won:'Uber down! +{g} coin, +{d} Seam Dust, {b}',first:'First kill bonus: an extra gilded cache!',lost:'The Uber won this time. Come back stronger.',
 gild:'gilded cache',gild2:'2 gilded caches',
 a_hasty:'Hasty',a_armored:'Armored',a_shielded:'Shielding',a_vampiric:'Vampiric',a_volatile:'Volatile',a_warping:'Warping',
 a_frost:'Frost',a_mortar:'Mortar',a_burning:'Fire Walker',a_toxic:'Toxic',a_sparking:'Sparking',a_blazing:'Fire Spinner',a_saw:'Saw Blade',a_summoner:'Summoner',a_splitter:'Splitter',
 a_berserk:'Berserker',a_barrier:'Barrier',a_farguard:'Far Guard',a_rally:'Rally',a_spiteful:'Spiteful',a_gilded:'Gilded',a_unstoppable:'Unstoppable',a_hexer:'Hexer',
 d_hasty:'Moves much faster.',d_armored:'Takes less damage.',d_shielded:'Sometimes turns on a shield. Wait it out.',d_vampiric:'Heals over time. Kill it fast.',d_volatile:'Blows up when it dies. Step away.',d_warping:'Jumps next to you if you run.',
 d_frost:'Drops ice on you. Ice slows you.',d_mortar:'Throws bombs at you. Watch the circles.',d_burning:'Leaves fire on the ground. Don\'t stand in it.',d_toxic:'Drops poison pools under you.',d_sparking:'Sparks fly out when you hit it.',
 d_blazing:'Spins out fireballs in a ring.',d_saw:'A saw blade spins around it.',d_summoner:'Keeps calling more monsters.',d_splitter:'Splits in two when it dies.',d_berserk:'Gets bigger and angrier at half health.',
 d_barrier:'Puts up a blue barrier you must break first.',d_farguard:'Takes little damage from far away. Get close.',d_rally:'Makes monsters near it faster.',d_spiteful:'When it dies, its ghost chases you.',
 d_gilded:'Drops gold traps. Drops lots of coin.',d_unstoppable:'Can\'t be stunned, slowed or pushed.',d_hexer:'Near it, you deal less damage.',newAff:'New champion power: {n}. {d}'};/*UBEND*/
/* Champion powers. Ideas from Diablo 4 elite affixes and Path of Exile 2 rare monster mods:
   ground hazards (Frost, Fire Walker, Toxic), bombs (Mortar, Gilded), bullet patterns (Fire Spinner, Sparking),
   bodies (Saw Blade, Summoner, Splitter), defenses (Barrier, Far Guard, Unstoppable) and auras (Rally, Hexer). */
const EAF=['hasty','armored','shielded','vampiric','volatile','warping','frost','mortar','burning','toxic','sparking','blazing','saw','summoner','splitter','berserk','barrier','farguard','rally','spiteful','gilded','unstoppable','hexer'];
const EAFX={hasty:['unstoppable'],unstoppable:['hasty'],shielded:['barrier'],barrier:['shielded'],burning:['toxic'],toxic:['burning'],mortar:['gilded'],gilded:['mortar']}; // pairs that feel the same, never on one champion
/* how many powers: 1 early, 2 from tier 3, 2-3 from tier 6, 3-4 from tier 10 (Diablo 4 elites have 2-4, PoE2 rares up to 4) */
function eliteAffN(t){const n=eliteAffN0(t);return brutal()&&t<8?Math.min(4,n+1):n}
function eliteAffN0(t){return t>=10?(Math.random()<.3?4:3):t>=6?(Math.random()<.45?3:2):t>=3?2:1}
function eliteAff(e,n,pool0){let pool=(pool0||EAF).slice();e.aff=[];while(e.aff.length<n&&pool.length){const a=pool.splice(Math.floor(Math.random()*pool.length),1)[0];e.aff.push(a);const x=EAFX[a];if(x)pool=pool.filter(k=>!x.includes(k))}
  const A=e.aff;if(A.includes('hasty'))e.spd*=1.45;if(A.includes('armored'))e.arm=1;e.shCd=rnd(2,5);e.wpCd=rnd(3,5);
  e.frCd=rnd(2,4);e.moCd=rnd(2,4);e.txCd=rnd(2,5);e.blCd=rnd(1,2.5);e.smCd=rnd(3,6);e.brCd=rnd(1,3);e.gdCd=rnd(3,6);e.fwT=0;e.sawA=Math.random()*6.283;e.blA=0;
  if(e.aff.length>1){const k=1+.25*(e.aff.length-1);e.xp*=k;e.gold*=k}if(A.includes('gilded'))e.gold*=2.5;
  e.affL=e.aff.map(a=>UB['a_'+a]).join(' · ');
  e.affL2=e.aff.length>2?[e.aff.slice(0,2).map(a=>UB['a_'+a]).join(' · '),e.aff.slice(2).map(a=>UB['a_'+a]).join(' · ')]:[e.affL];
  if(B&&!B.q.uber)affTeach(e)}
/* the first time a power shows up, say in one line what it does */
function affTeach(e){P.flags=P.flags||{};if(B._afT&&B.t-B._afT<4)return;for(const a of e.aff){if(P.flags['af_'+a])continue;P.flags['af_'+a]=1;B._afT=B.t;setTimeout(()=>{if(B&&!B.ended)toast(fmt(UB.newAff,{n:UB['a_'+a],d:UB['d_'+a]}),3600)},(e.spawnT||0)*1000+600);return}}
/* a monster spawned by a power never rolls champion itself */
function spawnPlain(type,tier,x,y,delay){B._noEl=1;try{return spawn(type,tier,clamp(x,30,AW-30),clamp(y,40,AH-20),delay||0,false)}finally{B._noEl=0}}
function affTick(e,dt){const a=e.aff,p=B.p,dP=Math.hypot(p.x-e.x,p.y-e.y),near=dP<560&&p.hp>0&&!B.ended;
  if(a.includes('shielded')){if(e.shOn>0)e.shOn-=dt;else if((e.shCd-=dt)<=0){e.shOn=2;e.shCd=7;ring(e.x,e.y-e.r,'#9fe6ff',e.r*2)}}
  if(a.includes('vampiric')&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.025*dt);
  if(a.includes('warping')&&(e.wpCd-=dt)<=0){e.wpCd=5;if(dP>190){puff(e.x,e.y-e.r,'#c9a8ff',10);const an=Math.random()*6.283;
    e.x=clamp(p.x+Math.cos(an)*120,30,AW-30);e.y=clamp(p.y+Math.sin(an)*120,30,AH-30);e.vx=e.vy=0;puff(e.x,e.y-e.r,'#c9a8ff',10);au.sfx('blink')}}
  if(a.includes('frost')&&(e.frCd-=dt)<=0){e.frCd=6.5;if(near){for(let i=0;i<3;i++){const an=i/3*6.283+Math.random(),r=i?rnd(50,90):0;tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:54,max:1.2+i*.15,dmg:e.dmg*.7,col:'#9fe6ff',chill:1})}puff(e.x,e.y-e.r,'#cff4ff',10);fxT(e.x,e.y-e.r,'star_06','#cff4ff',20,70,.3,.8)}}
  if(a.includes('mortar')&&(e.moCd-=dt)<=0){e.moCd=4.6;if(near){const n=B.q.tier>=8?4:3;for(let i=0;i<n;i++){const an=Math.random()*6.283,r=i?rnd(40,110):rnd(0,25);tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:46,max:1.05+i*.22,dmg:e.dmg*.85,col:'#ffb14a',boom:1})}fxT(e.x,e.y-e.r*2,'muzzle_02','#ffb14a',20,50,.25,.8,-1.57);au.sfx('shoot')}}
  if(a.includes('burning')&&Math.hypot(e.vx,e.vy)>15&&(e.fwT-=dt)<=0){e.fwT=.32;hazAdd({x:e.x,y:e.y,r:24+e.r*.4,l:4,dmg:e.dmg*.4,col:'#ff7a2a',k:'fire'})}
  if(a.includes('toxic')&&(e.txCd-=dt)<=0){e.txCd=5.5;if(near)tele({k:'circle',x:p.x,y:p.y,r:62,max:.9,col:'#8de05a',pool:{r:62,l:5,dmg:e.dmg*.45,col:'#7fd04a',k:'pois'}})}
  if(a.includes('blazing')&&(e.blCd-=dt)<=0){e.blCd=2.8;if(near){const n=B.q.tier>=8?6:4;e.blA+=.5;for(let i=0;i<n;i++)shoot(e.x,e.y-e.r,e.blA+i/n*6.283,165,e.dmg*.55,'#ff8a3a',{r:9,l:3.2,fire:1});au.sfx('bolt')}}
  if(a.includes('saw')){e.sawA+=dt*2.6;const R=e.r+44,sx=e.x+Math.cos(e.sawA)*R,sy=e.y-e.r*.6+Math.sin(e.sawA)*R*.6;e.sawX=sx;e.sawY=sy;if(Math.hypot(p.x-sx,p.y-20-sy)<26&&p.inv<=0)hurt(e.dmg*.6)}
  if(a.includes('summoner')&&(e.smCd-=dt)<=0){e.smCd=10;let c=0;for(const o of B.en)if(o.sumBy===e&&o.hp>0)c++;if(c<4&&near&&B.en.length<70){ring(e.x,e.y,'#c9a8ff',90);fxS('sig',e.x,e.y+6,{l:.8,sc:1,sy:.55,f0:1,vr:1.5,a:.6});au.sfx('summon');
    for(let i=0;i<2;i++){const an=Math.random()*6.283,m=spawnPlain(e.type,e.tier,e.x+Math.cos(an)*60,e.y+Math.sin(an)*60,.5+i*.2);if(m){m.sumBy=e;m.hp*=.6;m.max=m.hp;m.xp*=.3;m.gold*=.2}}}}
  if(a.includes('berserk')&&!e.bzk&&e.hp<e.max*.5){e.bzk=1;e.dmg*=1.4;e.spd*=1.25;e.s*=1.15;e.r*=1.1;ring(e.x,e.y-e.r,'#ff4a3a',e.r*2.6);puff(e.x,e.y-e.r,'#ff6a4a',16);addNum(e.x,e.y-e.r*2.6-20,UB.a_berserk+'!','#ff6a4a',1);au.sfx('bossRoar')}
  if(a.includes('barrier')&&!(e.bar>0)&&(e.brCd-=dt)<=0){e.brCd=10;e.bar=e.barM=e.max*.25;ring(e.x,e.y-e.r,'#6ab8ff',e.r*2.2);au.sfx('orb')}
  if(a.includes('rally')&&(e.raT=(e.raT||0)-dt)<=0){e.raT=.25;for(const o of B.live)if(o!==e&&!o.boss&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<230)o.rlT=.4}
  if(a.includes('gilded')&&(e.gdCd-=dt)<=0){e.gdCd=7;if(near){for(let i=0;i<2;i++){const an=Math.random()*6.283,r=rnd(30,100);tele({k:'circle',x:clamp(p.x+Math.cos(an)*r,30,AW-30),y:clamp(p.y+Math.sin(an)*r,40,AH-20),r:50,max:1.4,dmg:e.dmg*.9,col:'#ffd86a',boom:1})}}}
  if(a.includes('unstoppable')){e.stun=0;e.slw=0}
  if(a.includes('hexer')&&dP<240)B.hexT=.2}
/* ground hazards (burning ground, poison pools): hurt every half second while you stand in them */
function hazAdd(h){B.haz=B.haz||[];if(B.haz.length>=70)B.haz.shift();h.m=h.l;B.haz.push(h)}
function hazTick(dt){B.hzT=Math.max(0,(B.hzT||0)-dt);B.hexT=Math.max(0,(B.hexT||0)-dt);const H=B.haz;if(!H||!H.length)return;const p=B.p;
  for(const h of H){h.l-=dt;if(h.l>0&&B.hzT<=0&&p.hp>0&&Math.hypot(p.x-h.x,(p.y-h.y)*1.6)<h.r){B.hzT=.5;hurt(h.dmg*.5);if(h.k==='pois')p.slowT=Math.max(p.slowT,.6)}}
  B.haz=H.filter(h=>h.l>0)}
function hazDraw(g){const H=B.haz;if(!H||!H.length)return;g.save();for(const h of H){const f=Math.min(1,h.l/.6,(h.m-h.l)/.25+.3);g.globalAlpha=.42*f;
  const gr=g.createRadialGradient(h.x,h.y,h.r*.15,h.x,h.y,h.r);gr.addColorStop(0,h.col);gr.addColorStop(1,hexA(h.col,0));g.fillStyle=gr;g.beginPath();g.ellipse(h.x,h.y,h.r,h.r*.62,0,0,6.283);g.fill();
  if(h.k==='fire'&&Math.random()<.08&&B.fx.length<240)fxT(h.x+rnd(-h.r*.5,h.r*.5),h.y-6,'fire_01','#ff8a3a',14,30,.4,.6,0,0,1.4);
  if(h.k==='pois'&&Math.random()<.05&&B.fx.length<240)B.fx.push({k:'p',x:h.x+rnd(-h.r*.6,h.r*.6),y:h.y,vx:0,vy:-30,l:.6,m:.6,col:'#b8ff8a',s:3})}g.restore()}
/* power visuals drawn on the champion: saw blade, barrier bar, far-guard and hexer rings */
/* champion name tags: when champions bunch up their tags used to pile on top of each other (unreadable on phones).
   Each frame, tags are placed one by one; a tag that would overlap one already drawn moves up a step, and if there is still no room it shrinks to its first power, then to a small gold star. */
function affTag(e,topY){if(B._tgT!==tgFr){B._tgT=tgFr;B._tg=[]}const P=B._tg;g.save();g.font='600 12px "Barlow Condensed",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.fillStyle='#ffd27a';
  const base=topY-e.r*2.4-18,hit=r=>P.some(q=>r.x0<q.x1&&r.x1>q.x0&&r.y0<q.y1&&r.y1>q.y0);
  const box=(L,dy)=>{let w=0;for(const l of L)w=Math.max(w,g.measureText(l).width);const y1=base+dy+4,y0=y1-L.length*13-2;return{x0:e.x-w/2-3,x1:e.x+w/2+3,y0,y1,L,dy}};
  const full=e.affL2||[e.affL],short=[UB['a_'+e.aff[0]]||e.affL];let pick=null;
  for(const L of [full,short]){for(const dy of [0,-14,-28]){const r=box(L,dy);if(!hit(r)){pick=r;break}}if(pick)break}
  if(pick){P.push(pick);pick.L.forEach((ln,i)=>{const y=base+pick.dy-(pick.L.length-1-i)*13;g.strokeText(ln,e.x,y);g.fillText(ln,e.x,y)})}
  else{g.font='700 13px sans-serif';g.strokeText('★',e.x,base);g.fillText('★',e.x,base)}
  g.restore()}
function affDraw(g,e,topY){const a=e.aff;if(!a)return;
  if(a.includes('saw')&&e.sawX!=null){g.save();g.translate(e.sawX,e.sawY);g.rotate(T*14);g.fillStyle='#cfd6dc';g.strokeStyle='#5a646c';g.lineWidth=2;g.beginPath();for(let i=0;i<16;i++){const r=i%2?10:16,an=i/16*6.283;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.closePath();g.fill();g.stroke();g.fillStyle='#5a646c';g.beginPath();g.arc(0,0,4,0,6.283);g.fill();g.restore()}
  if(a.includes('farguard')){g.save();g.globalAlpha=.22;g.setLineDash([8,10]);g.lineDashOffset=-T*20;g.strokeStyle='#bfe9ff';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,200,124,0,0,6.283);g.stroke();g.restore()}
  if(a.includes('hexer')){g.save();g.globalAlpha=.07+.03*Math.sin(T*3);g.fillStyle='#a05aff';g.beginPath();g.ellipse(e.x,e.y,240,150,0,0,6.283);g.fill();g.globalAlpha=.35;g.strokeStyle='#b88aff';g.lineWidth=2;g.stroke();g.restore()}
  if(a.includes('rally')){g.save();g.globalAlpha=.25;g.strokeStyle='#ff6a4a';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,230*(.6+.4*((T*.8)%1)),142*(.6+.4*((T*.8)%1)),0,0,6.283);g.stroke();g.restore()}
  if(e.bar>0){const w=e.r*2;g.fillStyle='#6ab8ff';g.fillRect(e.x-w/2,topY-e.r*2.4-8,w*e.bar/e.barM,3)}}
const packOK=()=>B&&!B.q.duel&&!B.q.uber&&!TR&&(B.q.tier||1)>=2;
const packP=()=>Math.min(.8,.3+dmv('eliteP',0)*1.5+(brutal()?.1*brF():0));
function spawnPack(type,tier,delay){const L=spawnAtEdge(type,tier,delay,true);if(!L)return;
  if(L.aff.length<2&&tier>=5)eliteAff(L,2);
  const n=2+Math.floor(Math.random()*2)+(tier>=8?1:0);
  for(let i=0;i<n;i++){const m=spawn(type,tier,clamp(L.x+rnd(-50,50),30,AW-30),clamp(L.y+rnd(-50,50),30,AH-30),delay+.15+i*.08,false);if(m){m.hp*=1.3;m.max=m.hp;m.dmg*=1.15}}}
// hpm/enr tuned on a level-50 test build: about 1, 1.3, 1.7 and 2 minutes of flawless damage; real fights run longer
const UBL=[{id:'a1_copperjack',lv:30,t:0,hpm:19.5,enr:180},{id:'a2_breaker',lv:38,t:3,hpm:14,enr:200},{id:'a3_crest',lv:45,t:6,hpm:7.5,enr:220},{id:'a4_last',lv:50,t:9,hpm:6,enr:240}];
const UBADD=['wraith','golem','spider','knight','ogre'];
let _ubCh=null;
function ubChapter(id){if(!_ubCh){_ubCh={};CHAP.forEach((c,i)=>{let j='';try{j=JSON.stringify(c)}catch(e){}for(const u of UBL)if(_ubCh[u.id]==null&&j.includes('"'+u.id+'"'))_ubCh[u.id]=i})}return _ubCh[id]}
function ubSeen(id){const c=ubChapter(id);if(c!=null&&P.ch>c)return true;
  for(const j of JOBS)if(j&&j.boss===id&&P.jd&&P.jd[j.id])return true;return false} // story chapter finished, or the side job that has this boss done
function ubTier(u){return Math.max(8,Math.round(P.lv*.32)+u.t)}
function uberTick(dt){const b=B.boss;if(!b||b.hp<=0||!b.uber)return;B.ubT=(B.ubT||0)+dt;B.q.ubT=B.ubT;const f=b.hp/b.max;
  if(b.uph<2&&f<(b.uph?.33:.66)){b.uph++;banner(fmt(UB.ph,{n:b.uph+1}),UB.phS,1.8);au.sfx('bossRoar');B.shake=.5;
    for(let k=0;k<2;k++)spawnPack(UBADD[Math.floor(Math.random()*UBADD.length)],B.q.tier,.4+k*.6)}
  if(!b.enr2&&B.ubT>B.q.uber.enrage){b.enr2=1;b.dmg*=2.2;b.spd*=1.3;banner(UB.enr,UB.enrS,2);au.sfx('bossRoar');B.shake=.6}}
function openUbers(){
  if(P.lv<30){sheet(UB.title,`<p style="font-style:italic;color:var(--dim)">${esc(UB.locked)}</p>`);return}
  P.ub=P.ub||{};
  sheet(UB.title,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(UB.intro)}</p>`+UBL.map((u,i)=>{const d=BOSS[u.id];if(!d)return '';
    if(!ubSeen(u.id))return `<div class="card"><div class="tx"><b>???</b><small>${esc(UB.hidden)}</small></div></div>`;
    const r=P.ub[u.id]||{k:0,best:0},ok=P.lv>=u.lv;
    return `<div class="card"><div class="tx"><b>${esc(fillN(d.name||'?'))}</b><small>${esc(fmt(UB.tier,{n:ubTier(u)}))} · ${r.k?esc(fmt(UB.kills,{n:r.k}))+' · '+esc(fmt(UB.best,{t:fmtT(r.best)})):esc(UB.never)}</small></div>${ok?`<button class="btn p" data-ub="${i}">${esc(UB.fight)}</button>`:`<span class="tagp">${esc(fmt(UB.need,{n:u.lv}))}</span>`}</div>`}).join(''),
    b=>b.querySelectorAll('[data-ub]').forEach(x=>x.addEventListener('click',()=>{sheetLock=null;closeSheet();ubFight(UBL[+x.dataset.ub])})));
}
function ubFight(u){const d=BOSS[u.id];if(!d)return;
  SC=null;if(mode!=='hub'){setMode('hub');au.music('hub')}
  const q={name:fillN(d.name||'Uber'),area:D_AREAS[(UBL.indexOf(u)*2+4)%D_AREAS.length],tier:ubTier(u),mission:'boss',canLose:1,waves:[],boss:u.id,
    uber:{hp:u.hpm,dmg:1.6,enrage:u.enr},tip:UB.tip};
  startBattle(q,won=>{
    P.ub=P.ub||{};const r=P.ub[u.id]=P.ub[u.id]||{k:0,best:0};
    if(!won){save();toHub(UB.lost);return}
    const tm=Math.round(q.ubT||0),first=!r.k;r.k++;r.best=r.best?Math.min(r.best,tm):tm;
    const g=800+P.lv*60+UBL.indexOf(u)*400,dd=60+UBL.indexOf(u)*30,bx=first?2:1;
    P.gold+=g;P.dust=(P.dust||0)+dd;P.box=P.box||{};P.box.gild=(P.box.gild||0)+bx;bty('boss');
    save();au.sfx('rankup');toHub(fmt(UB.won,{g,d:dd,b:bx>1?UB.gild2:UB.gild}));if(first)setTimeout(()=>toast(UB.first),2600)
  },{retry:null});
}
$('mUber').addEventListener('click',()=>{au.sfx('ui');openUbers()});

/* ---- bounties ---- */
const BK=[['kill',l=>120+l*5,1],['elite',l=>5+Math.round(l/6),1],['boss',()=>2,1],['streak',l=>l<15?15:30,1],['floor',()=>5,0],['job',()=>3,1],['cache',()=>2,1],['coin',l=>300+l*40,1],['crit',l=>60+l*2,1],['skill',()=>25,1]];
const dayKey=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function bState(){const d=dayKey();/* only a later day brings new notices: turning the clock back keeps today's */if(!P.bt||d>P.bt.day){const r=seeded(d*7919+P.name.length*31),av=BK.filter(b=>b[0]!=='floor'||dOpen()),l=[];
  while(l.length<3){const b=av[Math.floor(r()*av.length)];if(!l.find(x=>x.k===b[0]))l.push({k:b[0],g:Math.round(b[1](P.lv)),n:0,c:0})}P.bt={day:d,l,all:0}}return P.bt}
function bty(k,n,isMax){if(!P||TR)return;const s=bState();for(const b of s.l)if(b.k===k&&b.n<b.g){b.n=isMax?Math.max(b.n,n||0):b.n+(n||1);if(b.n>=b.g){b.n=b.g;toast(fmt(DT.bToast,{t:fmt(DT['bk_'+k],{g:b.g})}));au.sfx('streak')}}}
const bReady=()=>{if(!P)return 0;const s=bState();return s.l.filter(b=>b.n>=b.g&&!b.c).length};
function openBounties(){
  const s=bState(),hrs=Math.ceil(((s.day+1)*864e5+new Date().getTimezoneOffset()*6e4-Date.now())/36e5);
  sheet(DT.bounties,`<p style="color:var(--dim);margin:0 0 10px;font-style:italic">${esc(DT.bIntro)}</p>`+s.l.map((b,i)=>{const p=Math.min(1,b.n/b.g);
    return `<div class="card"><div class="tx"><b>${esc(fmt(DT['bk_'+b.k],{g:b.g}))}</b><small>${b.n} / ${b.g} · ${esc(fmt(DT.bGot,{g:120+P.lv*25}))}</small><div class="xpb" style="margin-top:6px"><i style="width:${p*100}%"></i></div></div>${b.c?`<span class="tagp">${esc(DT.bDone)}</span>`:`<button class="btn p" data-b="${i}" ${p<1?'disabled':''}>${esc(DT.bClaim)}</button>`}</div>`}).join('')+
    `<p style="color:var(--dim);font-size:14px">${esc(DT.bAll)}<br>${esc(fmt(DT.bNew,{h:hrs}))}</p>`,
    b=>b.querySelectorAll('[data-b]').forEach(x=>x.addEventListener('click',()=>{const it=s.l[+x.dataset.b];if(!it||it.c||it.n<it.g)return;it.c=1;
      P.gold+=120+P.lv*25;P.box=P.box||{};P.box.lock=(P.box.lock||0)+1;
      if(!s.all&&s.l.every(z=>z.c)){s.all=1;P.box.reliq=(P.box.reliq||0)+1;au.sfx('rankup')}else au.sfx('loot');
      save();refreshHub();openBounties()})));
}

/* ---- the Open Tally: a weekly gauntlet ---- */
function weekKey(){return Math.floor((dayKey()+3)/7)}
function weeklyTally(){
  const w=weekKey(),r=seeded(w*104729),ids=Object.keys(BOSS).filter(k=>BOSS[k].draw==='person'),rounds=[];
  const pool=ids.slice();for(let i=0;i<5&&pool.length;i++)rounds.push({boss:pool.splice(Math.floor(r()*pool.length),1)[0],taunt:[],win:[]});
  return {id:'wk'+w,name:fmt(DT.tName,{n:new Date((w*7-3)*864e5).toLocaleDateString(undefined,{month:'short',day:'numeric'})}),blurb:DT.tBlurb,tier:Math.max(4,Math.round(P.lv<=50?P.lv*.5+2:27+(P.lv-50)*.4)),entry:0,req:10,minCh:8,rounds,
    intro:[{bg:'pit',L:'me'},['nar',DT.tIntro]],outro:[],prize:{gold:400+P.lv*40,xp:300+P.lv*30,title:DT.tTitle,box:'reliq'}};
}

/* ---- Renown: experience past the level cap ---- */
/* past Renown 50 each point costs 40% more per point over 49 (Part Two pays far more XP per fight) */
const rnNeed=()=>need(MAXLV-1)*(1+.4*Math.max(0,((P&&P.rn)||0)-49));
const rnMul=()=>1+.005*((P&&P.rn)||0);
/* Renown points: like a Paragon board, but just four simple tracks. One point per Renown. No tree. */
const RNT=[{k:'might',n:'Might',d:'+1% damage',st:'dmg',v:1},{k:'grit',n:'Grit',d:'+1% max health',st:'mhp',v:1},
  {k:'edge',n:'Edge',d:'+0.2% crit chance',st:'crit',v:.2},{k:'luck',n:'Fortune',d:'+1% coin and +1% better loot',st:'gold',v:1,st2:'luck'}];
/* points per track: rnMaxT() (50 in Part One, 100 in Part Two, see 17b) */
function rnSpent(){const b=(P&&P.rb)||{};let n=0;for(const t of RNT)n+=b[t.k]||0;return n}
function rnFree(){return Math.max(0,((P&&P.rn)||0)-rnSpent())}
function rnApply(o){const b=P&&P.rb;if(!b)return;for(const t of RNT){const v=(b[t.k]||0)*t.v;if(!v)continue;o[t.st]=(o[t.st]||0)+v;if(t.st2)o[t.st2]=(o[t.st2]||0)+v}}
function rnHtml(){if(!P||(P.lv<MAXLV&&!P.rn))return '';const b=P.rb||{},f=rnFree(),pc=Math.min(100,P.lv>=MAXLV?P.xp/rnNeed()*100:0);
  return `<div class="sec">Renown ${P.rn||0} · ${f} point${f===1?'':'s'} to spend</div><p style="color:var(--dim);font-size:14px;margin:-4px 0 6px">${esc(DT.rnNote)}</p>`+
  `<div style="height:6px;border-radius:3px;background:#0006;margin:0 0 8px;overflow:hidden"><div style="height:100%;width:${pc}%;background:linear-gradient(90deg,#c9a25a,#ffe7a0)"></div></div>`+
  RNT.map(t=>{const n=b[t.k]||0;return `<div class="card"><div class="tx"><b>${t.n} <span class="tagp">${n}/${rnMaxT()}</span></b><small>${t.d} per point${n?' · now '+(+(n*t.v).toFixed(1))+(t.st==='crit'?'%':'%'):''}</small></div>${n<rnMaxT()?`<button class="btn p" data-rn="${t.k}" ${f<1?'disabled':''}>+1</button>`:''}</div>`}).join('')}
function rnBind(b,re){b.querySelectorAll('[data-rn]').forEach(x=>x.addEventListener('click',()=>{if(rnFree()<1)return;P.rb=P.rb||{};const k=x.dataset.rn;if((P.rb[k]||0)>=rnMaxT())return;P.rb[k]=(P.rb[k]||0)+1;gearDirty();au.sfx('select');save();refreshHub();re()}))}
$('mDepth').addEventListener('click',()=>{au.sfx('ui');openDepths()});
$('mBty').addEventListener('click',()=>{au.sfx('ui');openBounties()});

