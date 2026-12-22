/* MEASURED — the world around the fights.
   Crew (companions you bring along), chapter stars, boss rematches, the Journal (beasts, bosses, people, lore, feats + titles),
   Lantern Row growing with the story, Ren's own short lines, and small street events between chapters.
   Talks to engine.js only through ASC.eng (read access) and ASC.hk (hooks). Player-facing text: short, simple, casual. */
(function(){
'use strict';
const ASC=window.ASC||{},E=ASC.eng,HK=ASC.hk;
if(!E||!HK)return;
const $=id=>document.getElementById(id);
const esc=E.esc,CH=E.CHAP;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const DAY=()=>Math.floor(Date.now()/864e5);
const ROMAN=['','I','II','III'];
/* gifts are ready only on a day AFTER the last one collected, so moving the phone clock back and forth can't repeat them */
const giftReady=w=>DAY()>(w.town.day||0);

/* ---------- save data (lives on the player, P.wd) ---------- */
function WD(){const p=E.P;if(!p)return null;const w=p.wd||(p.wd={});
  w.cs=w.cs||{};w.bond=w.bond||{};w.bst=w.bst||{};w.bss=w.bss||{};w.ach=w.ach||{};w.rm=w.rm||{};w.st=w.st||{};w.ev=w.ev||{seen:[]};w.town=w.town||{};
  if(w.csR==null)w.csR=0;return w}
const stat=(k,n)=>{const w=WD();if(!w)return 0;w.st[k]=(w.st[k]||0)+(n==null?1:n);return w.st[k]};
const statMax=(k,n)=>{const w=WD();if(w&&n>(w.st[k]||0))w.st[k]=n};

/* ---------- chapter helpers ---------- */
const chIdx=id=>CH.findIndex(c=>c.id===id);
function chBattles(i){const out=[],walk=a=>{for(const s of (a||[])){if(!s||typeof s!=='object')continue;if(s.battle)out.push(s.battle);if(Array.isArray(s.steps))walk(s.steps);if(Array.isArray(s.choice))for(const o of s.choice)if(o&&Array.isArray(o.steps))walk(o.steps)}};walk(CH[i]&&CH[i].steps);return out}
function curTier(){const P=E.P,i=Math.min(P.ch,CH.length-1);let t=1;for(const b of chBattles(i))t=Math.max(t,b.tier||1);return t}
const bossName=id=>E.fillN((E.BOSS[id]&&E.BOSS[id].name)||'?');
const castName=id=>E.fillN((E.CAST[id]&&E.CAST[id].name)||id);

/* =====================================================================
   CHAPTER STARS: three small goals per chapter. Replays count.
   ===================================================================== */
const CHAIN=25,BOSS_LIM=90;
function starDef(i){
  const bs=chBattles(i),boss=bs.filter(b=>b.boss&&E.BOSS[b.boss]).pop(),prot=bs.filter(b=>b.protect&&E.CAST[b.protect]).pop();
  let g3;
  if(boss)g3={k:'boss',id:boss.boss,t:'Beat '+bossName(boss.boss)+' in under '+E.fmtT(BOSS_LIM)};
  else if(prot)g3={k:'prot',bid:prot.id,t:'Keep '+castName(prot.protect)+' above half health'};
  else g3={k:'chain',t:'Get a '+CHAIN+'-hit chain'};
  return [{t:'Finish the chapter'},{t:'Use no tonics or naswar'},g3]}
const starMask=i=>{const w=WD();return (w&&CH[i]&&w.cs[CH[i].id])||0};
const starN=m=>(m&1)+(m>>1&1)+(m>>2&1);
const starStr=m=>[1,2,4].map(b=>m&b?'★':'☆').join('');
function starTotal(){const w=WD();let n=0;for(const k in w.cs)n+=starN(w.cs[k]);return n}
/* every 6 stars pays out */
const STAR_STEP=6;
function starPrize(k){/* k = 1,2,3... */const t=curTier();
  if(k%5===0)return {box:'lock',gold:120*t,txt:'Warden lockbox + '+(120*t)+' coin'};
  if(k%2===0)return {box:'plain',txt:'Plain cache'};
  return {gold:80*t,txt:(80*t)+' coin'}}
function payStars(){const w=WD(),P=E.P,out=[];const due=Math.floor(starTotal()/STAR_STEP);
  while(w.csR<due){w.csR++;const z=starPrize(w.csR);if(z.gold)P.gold+=z.gold;if(z.box){P.box=P.box||{};P.box[z.box]=(P.box[z.box]||0)+1}out.push(z.txt)}
  return out}

HK.chStart=(i,cur,resumed)=>{const w=WD();if(!w)return;if(!resumed||!w.run||w.run.i!==i)w.run={i,pot:0,g3:0}};
HK.chDone=(i,cur)=>{const w=WD();if(!w)return '';const r=w.run&&w.run.i===i?w.run:null;w.run=null;
  const m=1|(r&&r.pot===0?2:0)|(r&&r.g3?4:0),id=CH[i].id,old=w.cs[id]||0;w.cs[id]=old|m;
  if(cur){stat('chDone');if(E.LGC(E.P.ch)>=2&&Math.random()<(townHas('notice')?1:.6))w.ev.pend=1}
  const gain=starN(w.cs[id])-starN(old),pz=payStars();
  if(pz.length)setTimeout(()=>E.toast('Star prize: '+pz.join(', ')+'. Open your satchel.',4200),5200);
  checkFeats();
  return ' · '+starStr(w.cs[id])+(gain>0?' (+'+gain+')':'')};

/* chapter list: stars, goals, rematch button */
HK.chHead=()=>{const tot=starTotal(),max=CH.length*3,w=WD(),next=(w.csR+1)*STAR_STEP;
  return `<div class="wd-head"><b>★ ${tot} / ${max}</b><small>Each chapter has 3 star goals. Replays count. ${tot<max?`Next prize at ${next} stars: ${esc(starPrize(w.csR+1).txt)}.`:'All stars. Wow.'}</small></div>`};
HK.chRow=(i,done)=>{if(!done&&i!==E.P.ch)return '';const m=starMask(i),d=starDef(i);
  return `<span class="wd-stars" title="">${starStr(m)}</span><span class="wd-goals">${d.map((g,k)=>`<i class="${m&(1<<k)?'ok':''}">${m&(1<<k)?'✓':'•'} ${esc(g.t)}</i>`).join('')}</span>`};
HK.chBtn=(i,done)=>done&&chBattles(i).some(b=>b.boss&&E.BOSS[b.boss])?`<button class="btn r wd-rm" data-rm="${i}">Rematch</button>`:'';
HK.chBind=b=>b.querySelectorAll('[data-rm]').forEach(x=>x.addEventListener('click',()=>{E.au.sfx('ui');openRematch(+x.dataset.rm)}));

/* =====================================================================
   REMATCHES: done chapters' bosses, three harder levels, scaled to where you are now.
   ===================================================================== */
const RM={hp:[1,1.35,1.9,2.7],dmg:[1,1.12,1.3,1.55],spd:[1,1.05,1.1,1.18]};
function rmTier(b,L){return Math.max(b.tier||1,curTier())+L}
function openRematch(i){const w=WD(),c=CH[i];const bs=chBattles(i).filter(b=>b.boss&&E.BOSS[b.boss]);
  const rows=bs.map(b=>{const best=w.rm[b.boss]||0,bo=E.BOSS[b.boss];
    return `<div class="card"><div class="tx"><b>${esc(bossName(b.boss))}</b><small>${esc(E.fillN(bo.title||''))}<br>${best?`<span class="tagp">Best: Rematch ${ROMAN[best]}</span>`:'Not beaten in a rematch yet.'}</small></div><div class="bcol">${[1,2,3].map(L=>{const lock=L>best+1;return `<button class="btn ${L===3?'r':L===2?'g':''}" ${lock?'disabled':''} data-b="${esc(b.id)}" data-l="${L}">${ROMAN[L]}${L<=best?' ✓':''}</button>`}).join('')}</div></div>`}).join('');
  E.sheet('Rematch · '+c.title,`<p class="wd-dim">Fight a boss again, the way you remember it, but meaner. It scales to how far you are now. First win on each level pays well. Beat a level to open the next one.</p>`+rows,
    el=>el.querySelectorAll('[data-b]').forEach(x=>x.addEventListener('click',()=>{const b=bs.find(z=>z.id===x.dataset.b);if(b){E.closeSheet();rmFight(i,b,+x.dataset.l)}})))}
function rmFight(i,b,L){const tier=rmTier(b,L);
  const q={id:'rm_'+b.boss+'_'+L,name:bossName(b.boss)+' · Rematch '+ROMAN[L],area:b.area||'arena',tier,boss:b.boss,mission:'boss',rm:L,tip:((E.BOSS[b.boss]||{}).lives?['It remembers you.','Harder. Meaner. Same face.','Last level. No mercy.']:['A memory of the kill. It fights like it remembers.','Harder. Meaner. Same face.','Last level. No mercy.'])[L-1]};
  if(b.mission==='duel')q.duel=1;
  const go=()=>E.startBattle(q,won=>{if(!won){E.toHub('Not this time. Patch up and try again.');return}
    const w=WD(),P=E.P,first=(w.rm[b.boss]||0)<L;w.rm[b.boss]=Math.max(w.rm[b.boss]||0,L);stat('rmWin');
    const gold=Math.round((first?70:18)*tier*L),xp=Math.round((first?45:12)*tier*L);P.gold+=gold;const ups=E.gainXP(xp);let msg='Rematch '+ROMAN[L]+' won · '+gold+' coin · +'+E.xpLast()+' XP';
    if(first){const bx=['','plain','lock','reliq'][L];P.box=P.box||{};P.box[bx]=(P.box[bx]||0)+1;msg+=' · '+((ASC.loot&&ASC.loot.BOX[bx]||{}).name||'Cache')}
    if(ups.length)msg+=' · Level '+P.lv;checkFeats();E.save();E.toHub(msg)},{retry:()=>go()});
  go()}

/* =====================================================================
   CREW: friends you meet in the story fight next to you.
   ===================================================================== */
const CREW={
  bran:{ch:'c2',role:'Bruiser',sp:'Stone fist',d:'Slams the ground. Knocks everyone near him back.',cd:7,col:'#c8b08a',
    hi:['Onions are ready. Let\'s go.','Stay behind me. Or don\'t. Whatever.','Good. I was bored.'],win:['That\'s a night\'s pay.','Not bad, kid.','Onion break.'],cov:['Up you get. I\'ve got you.','Breathe. I\'m here.']},
  teo:{ch:'c14',role:'Brawler',sp:'Quick hands',d:'Four fast punches on whoever is closest.',cd:5,col:'#8acf6a',
    hi:['Ninth Company, reporting.','Point me at something.','Fun. Finally.'],win:['Easy. Ish.','Told you we\'re good.','Lunch?'],cov:['Hey, hey. Stay up.','Not on my watch.']},
  marrow:{ch:'c14',role:'Spear',sp:'Spear sweep',d:'Spins her spear and hits everything around her.',cd:8,col:'#c8d0b0',
    hi:['Line up. Keep it tidy.','On me.','Spears out.'],win:['Good work. Clean.','That\'s how a line holds.','Count off. Everyone here? Good.'],cov:['Back on your feet, soldier.','You\'re fine. Move.']},
  corin:{ch:'c15',role:'Sunline',sp:'Sunline',d:'Fires a beam of light that cuts through a whole line.',cd:9,col:'#fff1a8',
    hi:['I read the report. Twice.','Formation. Then go.','Let\'s be quick about this.'],win:['Efficient.','I\'ll write it up.','Acceptable. More than.'],cov:['Hold. Light coming.','On your feet, Vey.']},
  hanne:{ch:'c16',role:'Knives',sp:'Knife storm',d:'Throws five knives at random enemies.',cd:6,col:'#e8f0ff',
    hi:['Counting. Go.','I brought extra knives.','Six years of notes say: hit it.'],win:['Writing that down.','New column. "Easy."','Good numbers.'],cov:['Not yet. You\'re not done.','Pencil down. Hands up. Here.']},
  isolde:{ch:'c20',role:'The Tally',sp:'Tally mark',d:'Marks the toughest enemy for a big hit, and patches you up a bit.',cd:10,col:'#ffcf70',
    hi:['One. Two. I\'ll keep count.','Let\'s see what you cast today.','Front row seat.'],win:['I counted every one.','Still not bored of you.','Good total.'],cov:['That\'s a minus. Fixing it.','Don\'t make me count you out.']}
};
const BOND=[0,3,8,15,25,40];
const bondLv=id=>{const n=(WD().bond[id]||0);let l=0;while(l<5&&n>=BOND[l+1])l++;return l};
const crewOpen=id=>{const c=CREW[id],i=chIdx(c.ch);return i>=0&&E.P.ch>i};
function crewNow(){const w=WD();return w&&w.crew&&CREW[w.crew]&&crewOpen(w.crew)?w.crew:null}
function openCrew(){const w=WD(),now=crewNow();
  const rows=Object.keys(CREW).map(id=>{const c=CREW[id],open=crewOpen(id),bl=open?bondLv(id):0,n=w.bond[id]||0,nx=BOND[bl+1];
    return `<div class="card gc ${open?'':'lock'} ${id===now?'cur':''}" style="${id===now?'border-color:var(--amber)':''}">${ASC.ui&&ASC.ui.gi?ASC.ui.gi(open?'crew':'lock',id===now?'cur':''):''}<div class="tx"><b>${open?esc(castName(id)):'???'} <span class="wd-dim">· ${esc(c.role)}</span></b><small>${open?`<span class="tagp">${esc(c.sp)}</span>${esc(c.d)}<br>Bond ${bl}/5 <span class="wd-hearts">${'♥'.repeat(bl)}${'♡'.repeat(5-bl)}</span>${nx?` · ${n}/${nx} wins together`:' · Max bond'}${bl>=3?' · Saves you once a fight when you\'re low':''}${ASC.gifts?ASC.gifts.crewLine(id):''}`:'You meet them in chapter '+(chIdx(c.ch)+1)+'.'}</small></div>${open?`<button class="btn ${id===now?'g':'p'}" data-cr="${id}">${id===now?'With you':'Bring'}</button>`:''}</div>`}).join('');
  E.sheet('Crew',`<p class="wd-dim">Bring one friend along. They fight next to you on jobs, in the Depths, rematches, replays and street fights. Not in the Pit, and not in a story fight the first time. Winning together grows your bond. More bond = stronger special.</p>`+rows+(now?`<button class="btn wide" data-cr="none">Go alone</button>`:''),
    el=>{el.querySelectorAll('[data-cr]').forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.cr;w.crew=k==='none'||k===now?null:k;E.au.sfx('select');E.save();if(w.crew)E.bark(w.crew,rnd(CREW[w.crew].hi));openCrew();E.refreshHub()}));if(ASC.gifts)ASC.gifts.bindCrew(el)})}

/* specials */
function crewSpecial(h){const B=E.B,c=CREW[h.id],bl=bondLv(h.id),D=E.atk()*(1+.12*bl)*(h.gm||1),live=B.live.filter(e=>e.hp>0);if(!live.length)return false;
  const near=(x,y,r)=>live.filter(e=>Math.hypot(e.x-x,e.y-y)<r+e.r);
  const close=live.slice().sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y));
  if(Math.hypot(close[0].x-h.x,close[0].y-h.y)>520)return false;
  const hit=(e,m,kb)=>E.hitEnemy(e,D*m,Math.atan2(e.y-h.y,e.x-h.x),kb==null?80:kb,false);
  h.swT=.28;h.fa=Math.atan2(close[0].y-h.y,close[0].x-h.x);
  switch(h.id){
    case 'bran':{const t=near(h.x,h.y,140);if(!t.length)return false;E.ring(h.x,h.y,c.col,150);E.ring(h.x,h.y,'#fff',90);E.puff(h.x,h.y,c.col,22);E.fxT(h.x,h.y-6,'scorch_01','#ffb070',40,260,.5,.7);for(const e of t){hit(e,2.6,260);e.stun=Math.max(e.stun||0,e.boss?.2:.7)}B.shake=Math.max(B.shake||0,.3);E.au.sfx('explode');break}
    case 'teo':{let n=0;for(let k=0;k<4;k++){const e=close[k%Math.min(2,close.length)];if(!e)break;setTimeout(()=>{if(E.B===B&&!B.ended&&e.hp>0){hit(e,.9,60);E.puff(e.x,e.y-e.r,c.col,6)}},k*110);n++}E.au.sfx('hit');break}
    case 'marrow':{const t=near(h.x,h.y,165);if(!t.length)return false;E.ring(h.x,h.y,c.col,170);E.fxT(h.x,h.y-20,'twirl_01',c.col,60,320,.45,.8,0,9);for(const e of t)hit(e,2.1,140);E.au.sfx('slash');break}
    case 'corin':{const e=close[0],a=Math.atan2(e.y-h.y,e.x-h.x),L=700,x2=h.x+Math.cos(a)*L,y2=h.y+Math.sin(a)*L;
      for(const o of live){const dx=x2-h.x,dy=y2-h.y,l2=dx*dx+dy*dy;let t=((o.x-h.x)*dx+(o.y-h.y)*dy)/l2;t=Math.max(0,Math.min(1,t));if(Math.hypot(o.x-(h.x+t*dx),o.y-(h.y+t*dy))<o.r+26)hit(o,3.2,120)}
      const steps=10;for(let k=1;k<=steps;k++)E.fxT(h.x+(x2-h.x)*k/steps,h.y-20+(y2-h.y)*k/steps,'spark_05',c.col,70,30,.35,1,a+1.5708);E.ring(h.x,h.y-20,c.col,60);E.au.sfx('bolt');break}
    case 'hanne':{for(let k=0;k<5;k++){const e=rnd(close.slice(0,8));setTimeout(()=>{if(E.B===B&&!B.ended&&e.hp>0){hit(e,1.5,50);E.fxT(e.x,e.y-e.r,'spark_06',c.col,40,10,.25,1)}},k*90)}E.au.sfx('slash');break}
    case 'isolde':{const e=live.slice().sort((a,b)=>(b.boss?1e9:0)+(b.elite?1e6:0)+b.hp-((a.boss?1e9:0)+(a.elite?1e6:0)+a.hp))[0];E.fxT(e.x,e.y-e.r-20,'star_06',c.col,90,30,.5,1,0,4);E.ring(e.x,e.y,c.col,70);hit(e,5,90);
      const p=B.p,hp=Math.round(p.max*.06);p.hp=Math.min(p.max,p.hp+hp);E.addNum(p.x,p.y-70,'+'+hp,'#a8e8a0');E.au.sfx('heal');break}
  }
  return true}
function crewTick(dt){const B=E.B,h=B&&B.helper;if(!h||!h.crew||B.ended)return;
  h.scd-=dt;if(h.scd<=0){if(crewSpecial(h))h.scd=CREW[h.id].cd*(1-.06*bondLv(h.id))*(h.gc||1);else h.scd=.6}
  const p=B.p;if(!B._cov&&bondLv(h.id)>=3&&p.hp>0&&p.hp<p.max*.3){B._cov=1;const hp=Math.round(p.max*.15);p.hp=Math.min(p.max,p.hp+hp);E.addNum(p.x,p.y-70,'+'+hp,'#a8e8a0');E.puff(p.x,p.y-20,'#a8e8a0',16);E.bark(h.id,rnd(CREW[h.id].cov))}}

/* =====================================================================
   JOURNAL: beasts, bosses, people, lore, feats.
   ===================================================================== */
const BEAST={
  slime:['Drain slime','Green jelly from the drains. Slow. There are always more.'],
  bat:['Culvert bat','Comes in clouds. Small bites, lots of them.'],
  wolf:['Seam hound','Waits, then jumps at you. Move when it crouches.'],
  goblin:['Seam goblin','Small, mean, and good with a knife. Likes to gang up.'],
  archer:['Goblin archer','Stays back and shoots. Go to it, it won\'t come to you.'],
  golem:['Stone golem','Big and slow. Hits like a falling wall.'],
  knight:['Hollow guard','Old armor with something inside. Blocks, then hits back.'],
  mage:['Seam caster','Throws magic from far away. Kill it first.'],
  spider:['Culvert spider','Fast. Way too many legs. Way too many spiders.'],
  wraith:['Wraith','Floats through stuff. Cold to the touch. Hits hard.'],
  ogre:['Ogre','Huge. Angry. Takes forever to go down.'],
  drake:['Drake','A small dragon. Still a dragon. Watch the fire.'],
  imp:['Gutter imp','Comes in a pack. Circles you, then darts in from the side.'],
  sapper:['Sapper','Crawls at you with a barrel on its back and a lit fuse. Kill it near its friends.'],
  volley:['Hob archer','Shoots up, not at you. Move off the glowing rings.'],
  warden:['Warden','Armour plates up front, always facing you. Get round it, or hit it until the guard breaks.'],
  cutpurse:['Cutpurse','A rat in a yellow coat. Almost invisible. Gets behind you and strikes. Hit it first and it shows.'],
  chanter:['Chanter','Heals and shields the others. Kill it first.'],
  cart:['Rail cart','Lines up and rams the whole room. Step out of the line. Hit it while it is dazed.'],
  brute:['Brute','Three big swings of that iron arm in a row. Nothing pushes it back.'],
  mauler:['Mauler','Lunges and bites, then hangs on. Hit it hard to shake it off.'],
  leaper:['Leaper','Jumps high and lands where you were standing. Move off the ring.'],
  maw:['Maw','Floats out of reach and spits a line of acid that stays on the floor. Pops into acid when it dies.'],
  deserter:['Deserter','Aims first: a thin red line. Then a burst of shots down it. Step sideways.'],
  werewolf:['Werewolf','Weaves in, claws twice and makes you bleed, then backs off. Gets faster every time it lands one.'],
  raider:['Orc raider','Throws an axe that comes back the same way. Do not stand on its line twice.'],
  drowned:['Drowned','Sinks into the floor, where hits go right through, then rises next to you.'],
  occultist:['Occultist','Raises the fallen back up. Kill it before the room fills again.'],
  troll:['Troll','Heals whenever nobody is hitting it. Throws rocks. Keep the pressure on.'],
  brood:['Brood spider','Lays spiders and spits webs that slow you. Kill the mother, not the babies.'],
  warchief:['Orc warchief','War cry: everything near it hits harder and moves faster. Spins its axe up close.'],
  werebear:['Werebear','Roars: get out of the ring or be slowed and hurt. Then it charges.'],
  captain:['Drowned captain','Calls the drowned up from the floor and throws cold lantern light.'],
  gargoyle:['Gargoyle','A statue until you come close. Stone-hard while asleep, then fires turning rings of bolts. Never moves.'],
  fiend:['Fiend','A flying demon. Swoops through you along a line, then rains fire round you.']};
const MARKS=[10,50,200],MARK_GOLD=[40,150,500];
const PEOPLE=[['maren',0,'Ren\'s mom. Works at the Canal Street laundry. Says the cough is nothing.'],['pia',0,'Twelve. Has an opinion on everything, and is usually right.'],['odile',0,'The landlady. Pins jobs by the door. Raises the rent when she has to.'],
  ['bran',1,'Ren\'s sewer partner. Papers say C. Skin like stone. Eats raw onions.'],['wex',2,'Fourteen. Sells rumors and other stuff. Knows where nobody asks for papers.'],['ama',2,'A healer. Runs the free clinic by the docks. Papers say B. Owes nobody a lie but Ren.'],
  ['varga',4,'Registry inspector. She can read the history of anything written. Brings her own tea.'],['isolde',6,'The Tally. Sat in the front row at the Pit and counted every spell out loud.'],
  ['corin',8,'Registry lieutenant. Papers say A. Reads everything twice.'],['calloway',12,'Runs the Registry from the ninth floor. Nobody raises their voice near her.'],
  ['marrow',13,'Sergeant of the Ninth Company, on the Breakwater. Keeps the line tidy.'],['teo',13,'Ninth Company. Papers say E. Fights like they say A.'],['hanne',14,'Ninth Company. Six years of seam notes and one pencil.'],
  ['penhallow',20,'Papers say S. Stood in the Registry\'s doorways for forty years. Does sums with his lips moving.'],['quill',24,'Proctor at the Measurement Hall. Stamps what the plate says. Two hundred a day.'],
  ['ka_kestrel',0,'A tutor up at the Collegium. Papers say C. Listens more than she talks, and writes in a little book.','ka2'],['ka_coyle',0,'Drill Master on the hill. Papers say B. Shouts, then waits to see if you get up.','ka2'],
  ['ka_haddow',0,'Fifty-seventh on the rank board. Papers say D. Never stops talking. Makes walls out of Glass.','ka3'],['ka_thorne',0,'First on the rank board. Papers say A. Calls down storms like other people whistle for a dog.','ka3'],
  ['ka_langley',0,'Papers say B. Fire in his hands and a lot to say about bursary boys.','ka3'],
  ['ka_corbel',0,'Teaches Artificing. Burn scars on both hands. Says "good" when something breaks, because now she knows why.','kw1'],['ka_nell',0,'Fifth year. Captain of the roof watch. Laughs loud enough to wake the porters.','kw1'],
  ['ka_cass',0,'Second year. Runs the roof rota. Remembers everybody\'s birthday.','kw1']];
const LORE=[
  [0,'Papers','At sixteen everyone gets measured. The plates read how far your light will grow before it stops. The Registry writes that on your papers as a rank, from E-minus up to S. Your papers decide your job and your pay.'],
  [0,'E-minus','The lowest rank there is. It means you\'ll stop early, and low. The papers call it "negligible". That\'s what Ren got.'],
  [0,'Ceilings','Everybody\'s light grows with use, like a muscle. Everybody\'s stops somewhere. People call it your ceiling, and nobody grows past theirs.','ka3'],
  [0,'The sewers','Low-rank work. Clear out what crawls up from below. Forty coins a night.'],
  [1,'Motes','Ren\'s power. Little lights that sting. They were small at first. They didn\'t stay small.'],
  [2,'Lantern Row','Ren\'s street. Laundry, tea, gossip, and rent that only goes up.'],
  [3,'Seams','Cracks where the walls start to glow. Things come through them.'],
  [0,'The Collegium','The school on the hill. Four hundred and twelve steps up. Most seats cost money. One seat is free, and it\'s called the Bursary.','ka2'],
  [0,'The rank board','Sixty names in gold paint on a black slate in the great hall. Fall into the bottom ten at the First Sitting and you go home.','ka3'],
  [0,'Artificing','The Collegium class where you build things. Bench time is after supper. Wear gloves.','kw1'],
  [0,'The roof watch','Older students walk the Collegium roofs at night with lamps. First years carry the tea.','kw1'],
  [5,'The Pit','Fights under the old tannery. Masks on, no papers, no questions.'],
  [7,'Ranks are guesses','A fighter is more than a letter. Some people with low papers can do a lot more than they should.'],
  [11,'The draft office','Where the Registry keeps the Breakwater lists. Some names were moved in pencil.'],
  [13,'The Breakwater','The sea wall. Every seventeen-year-old serves a season on it. Some miles are worse than others.'],
  [14,'The Ninth Company','The Saltgate mile\'s draft company. Every one of them kept growing after their letter said they\'d stop.'],
  [21,'The Undertow','Twelve hours with the lamps shut. Everyone cast with all they had, any rank. The whole Row showed up.'],
  [24,'The lamp','The Measurement Hall had a lamp under the Proctor\'s table. It kept a little of everyone. On Measuring Day it split.'],
  [27,'Old papers','The lamps took a little of everyone. People know it now. A lot of old ranks stopped meaning much.'],
  [33,'The October Tide','Every autumn the sea comes for the wall. Every autumn the Row says no.']];
/* feats: each gives a title you can wear */
const FEATS=[
  ['k1','First one down','Take down your first enemy.','Sewer Rat',w=>w.st.k>=1],
  ['k100','Pest control','Take down 100 enemies.','Pest Control',w=>w.st.k>=100],
  ['k1000','Busy nights','Take down 1,000 enemies.','Exterminator',w=>w.st.k>=1000],
  ['k5000','The flood','Take down 5,000 enemies.','Floodgate',w=>w.st.k>=5000],
  ['b1','Big one','Beat your first boss.','Giant Killer',w=>w.st.bk>=1],
  ['b25','Boss habit','Beat 25 bosses.','Boss Habit',w=>w.st.bk>=25],
  ['e50','Elite hunter','Take down 50 elites.','Hunter',w=>w.st.el>=50],
  ['c25','Combo','Get a 25-hit chain.','Busy Hands',w=>w.st.chain>=25],
  ['c80','Storm','Get an 80-hit chain.','Stormcaller',w=>w.st.chain>=80],
  ['lv10','Getting there','Reach level 10.','Getting There',()=>E.P.lv>=10],
  ['lv30','Real papers?','Reach level 30.','Under-Measured',()=>E.P.lv>=30],
  ['lv50','Off the chart','Reach level 50.','Off the Chart',()=>E.P.lv>=50],
  ['lv75','Past the paper','Reach level 75.','Past the Paper',()=>E.P.lv>=75],
  ['lv100','Measured in full','Reach level 100.','Measured in Full',()=>E.P.lv>=100],
  ['rn10','Known by name','Reach Renown 10.','Known by Name',()=>(E.P.rn||0)>=10],
  ['ch6','Rent paid','Finish Act I.','Rent Payer',()=>E.LGC(E.P.ch)>=6&&(E.CHAP[E.P.ch]||{}).act!==1],
  ['ch24','Measured','Finish Act IV.','Measured',()=>E.LGC(E.P.ch)>=24],
  ['ch36','Present','Finish chapter '+E.lgLbl(36)+'.','Present',()=>E.LGC(E.P.ch)>=36],
  ['s10','Show-off','Get 10 chapter stars.','Show-off',()=>starTotal()>=10],
  ['s50','Perfectionist','Get 50 chapter stars.','Perfectionist',()=>starTotal()>=50],
  ['r1','Grudge','Win a boss rematch.','Grudge Holder',w=>w.st.rmWin>=1],
  ['r3','No mercy','Beat any boss on Rematch III.','No Mercy',w=>Object.values(w.rm).some(v=>v>=3)],
  ['bst','Know your enemy','Take down every kind of beast once.','Naturalist',w=>Object.keys(BEAST).every(k=>w.bst[k]>0)],
  ['bm','Hunter\'s notes','Get a beast to 200 kills.','Big Game',w=>Object.keys(BEAST).some(k=>(w.bst[k]||0)>=200)],
  ['crew','Friends','Win 10 fights with your crew.','Good Company',w=>Object.values(w.bond).reduce((a,b)=>a+b,0)>=10],
  ['bond5','Best friends','Max out a bond.','Best Friend',w=>Object.keys(CREW).some(k=>(w.bond[k]||0)>=BOND[5])],
  ['t6','Row builder','Open 6 spots on Lantern Row.','Row Builder',()=>townBuilt().length>=6],
  ['tall','Heart of the Row','Open every spot on Lantern Row.','Heart of the Row',()=>townBuilt().length>=TOWN.length],
  ['ev5','Good neighbor','Do 5 street events.','Good Neighbor',w=>w.st.ev>=5],
  ['tkt','Nineteen knots','Get a letter from the Canal Watch. Let Bran sort it out.','Nineteen Knots',w=>(w.st.tkt||0)>=1],
  ['ev25','Street legend','Do 25 street events.','Street Legend',w=>w.st.ev>=25],
  ['rich','Rent forever','Have 10,000 coin at once.','Landlord\'s Dream',()=>E.P.gold>=10000]];
let featQ=[];
function checkFeats(){const w=WD();if(!w)return [];const got=[];for(const f of FEATS){if(w.ach[f[0]])continue;let ok=false;try{ok=f[4](w)}catch(e){}if(ok){w.ach[f[0]]=Date.now();got.push(f)}}
  if(got.length){featQ=featQ.concat(got);if(!E.B)flushFeats()}return got}
function flushFeats(){if(!featQ.length)return;const f=featQ[0],n=featQ.length;featQ=[];E.toast('Feat: '+f[1]+' · New title "'+f[3]+'"'+(n>1?' (+'+(n-1)+' more)':''),3800);E.au.sfx('rankup')}

let jTab='beasts';
/* extra Journal pages from other files (materials.js Field guide, later the Fish and Recipe books): ASC.jx = [{id, n, html(), bind(el, reopen)}] */
const JX=()=>(ASC.jx||[]).filter(x=>x&&x.id&&typeof x.html==='function');
function journalHtml(){const w=WD();const tabs=[['beasts','Beasts'],['bosses','Bosses'],['people','People'],['lore','Lore'],['feats','Feats']].concat(JX().map(x=>[x.id,x.n]));
  let h=`<div class="wd-tabs">${tabs.map(t=>`<button class="btn ${jTab===t[0]?'p':''}" data-jt="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  const jx=JX().find(x=>x.id===jTab);if(jx){try{h+=jx.html()}catch(e){console.warn('jx',e)}return h}
  if(jTab==='beasts'){const seen=Object.keys(BEAST).filter(k=>w.bst[k]>0).length;
    h+=`<p class="wd-dim">${seen}/${Object.keys(BEAST).length} kinds seen. Hit ${MARKS.join(', ')} kills of one kind for a coin bonus.</p><div class="wd-grid">`+Object.keys(BEAST).map(k=>{const n=w.bst[k]||0,m=MARKS.filter(x=>n>=x).length,b=BEAST[k];
      return `<div class="wd-beast ${n?'':'lock'}"><canvas data-bc="${k}" width="120" height="96"></canvas><b>${n?esc(b[0]):'???'}</b><small>${n?esc(b[1]):'Not seen yet.'}</small><em>${n} down · ${'★'.repeat(m)}${'☆'.repeat(3-m)}</em></div>`}).join('')+'</div>'}
  else if(jTab==='bosses'){const ids=Object.keys(E.BOSS),seen=ids.filter(k=>w.bss[k]>0);
    h+=`<p class="wd-dim">${seen.length}/${ids.length} bosses beaten.</p>`+ids.map(k=>{const b=E.BOSS[k],n=w.bss[k]||0,rm=w.rm[k]||0;return `<div class="card ${n?'':'lock'}"><div class="tx"><b>${n?esc(E.fillN(b.name||'?')):'???'}</b><small>${n?esc(E.fillN(b.title||''))+(b.lives?` · Beaten ×${n}`:` · Slain`+(n>1?` · Fought ×${n}`:''))+(rm?` · <span class="tagp">Rematch ${ROMAN[rm]}</span>`:''):'Not beaten yet.'}</small></div></div>`}).join('')}
  else if(jTab==='people'){h+=PEOPLE.filter(x=>E.CAST[x[0]]).map(x=>{const open=x[3]?E.P.ch>E.CHAP.findIndex(c=>c.id===x[3]):E.LGC(E.P.ch)>x[1];return `<div class="card ${open?'':'lock'}"><div class="tx"><b>${open?esc(castName(x[0])):'???'}</b><small>${open?esc(E.fillN(E.CAST[x[0]].title||''))+'<br>'+esc(x[2]):'Keep playing the story.'}</small></div></div>`}).join('')}
  else if(jTab==='lore'){h+=LORE.map(x=>{const open=x[3]?E.P.ch>E.CHAP.findIndex(c=>c.id===x[3]):E.LGC(E.P.ch)>x[0];return `<div class="card ${open?'':'lock'}"><div class="tx"><b>${open?esc(x[1]):'???'}</b><small>${open?esc(x[2]):'Opens after chapter '+E.lgLbl(x[0]+1)+'.'}</small></div></div>`}).join('')}
  else{const n=FEATS.filter(f=>w.ach[f[0]]).length;
    h+=`<p class="wd-dim">${n}/${FEATS.length} feats. Each one gives a title. Wear one and it shows under your name.</p>`+(w.wt?`<button class="btn wide" data-wt="">Take off title "${esc(w.wt)}"</button>`:'')+FEATS.map(f=>{const ok=!!w.ach[f[0]];return `<div class="card ${ok?'':'lock'}"><div class="tx"><b>${esc(f[1])}</b><small>${esc(f[2])}<br>Title: "${esc(f[3])}"</small></div>${ok?`<button class="btn ${w.wt===f[3]?'g':''}" data-wt="${esc(f[3])}">${w.wt===f[3]?'Wearing':'Wear'}</button>`:''}</div>`}).join('')}
  return h}
function openJournal(tab){if(typeof tab==='string')jTab=tab;const w=WD();E.sheet('Journal',journalHtml(),el=>{
  {const jx=JX().find(x=>x.id===jTab);if(jx&&jx.bind)try{jx.bind(el,()=>openJournal())}catch(e){console.warn('jx',e)}}
  el.querySelectorAll('[data-jt]').forEach(x=>x.addEventListener('click',()=>{jTab=x.dataset.jt;E.au.sfx('ui');openJournal()}));
  el.querySelectorAll('[data-wt]').forEach(x=>x.addEventListener('click',()=>{w.wt=x.dataset.wt||null;E.au.sfx('select');E.save();E.refreshHub();openJournal()}));
  el.querySelectorAll('[data-bc]').forEach(cv=>{const k=cv.dataset.bc;if(!(w.bst[k]>0))return;try{E.bodyIcon(cv.getContext('2d'),k,60,90,80)}catch(e){}})})}

/* =====================================================================
   LANTERN ROW: the hub street grows with the story. Daily gifts + small perks.
   ===================================================================== */
const TOWN=[
  {k:'laundry',ch:0,n:'Mom\'s laundry',d:'A little coin every day.',g:'coin'},
  {k:'board',ch:0,n:'Odile\'s job board',d:'Odile slips you a tip each day. Some XP.',g:'xp'},
  {k:'tea',ch:3,n:'The tea stand',d:'Pia\'s old stand on the steps. A free tonic every day.',g:'pot'},
  {k:'clinic',ch:3,n:'Sister Ama\'s clinic',d:'A free naswar every day.',g:'nas'},
  {k:'lamps',ch:5,n:'Fixed lanterns',d:'The street is lit again. +5% XP from fights.'},
  {k:'stall',ch:6,n:'Wex\'s stall',d:'Wex finds you buyers. +5% coin from fights.'},
  {k:'yard',ch:9,n:'Bran\'s yard',d:'Spar every day. +1 bond with your crew.',g:'bond'},
  {k:'notice',ch:11,n:'Notice wall',d:'A street event after every chapter.'},
  {k:'watch',ch:15,n:'Breakwater post',d:'The wall crew sends a plain cache every day.',g:'cache'},
  {k:'hall',ch:20,n:'Row meeting hall',d:'The Row looks out for you. +5% XP and coin from fights.'},
  {k:'bridge',ch:25,n:'Tenpenny market',d:'A Warden lockbox every third day.',g:'lock'}];
const townBuilt=()=>TOWN.filter(s=>E.LGC(E.P.ch)>=s.ch);
const townHas=k=>{const s=TOWN.find(x=>x.k===k);return !!(s&&E.P&&E.LGC(E.P.ch)>=s.ch)};
function giftList(){const P=E.P,w=WD(),out=[];for(const s of townBuilt()){switch(s.g){
  case 'coin':out.push(['coin',40+12*E.LGC(P.ch)]);break;case 'xp':out.push(['xp',25+P.lv*6]);break;
  case 'pot':if(P.pot<E.POT_MAX)out.push(['pot',1]);break;case 'nas':if((P.nas||0)<E.NAS_MAX)out.push(['nas',1]);break;
  case 'bond':if(crewNow())out.push(['bond',1]);break;case 'cache':out.push(['plain',1]);break;case 'lock':if(DAY()%3===0)out.push(['lock',1]);break}}return out}
function giftText(g){return g.map(([k,n])=>({coin:n+' coin',xp:'+'+n+' XP',pot:'+1 tonic',nas:'+1 naswar',bond:'+1 bond with '+castName(crewNow()||'bran'),plain:'Plain cache',lock:'Warden lockbox'})[k]).join(' · ')}
function collect(){const P=E.P,w=WD();if(!giftReady(w))return;const gl=giftList();w.town.day=DAY();
  for(const [k,n] of gl){if(k==='coin')P.gold+=n;else if(k==='xp')E.gainXP(n);else if(k==='pot')P.pot=Math.min(E.POT_MAX,P.pot+1);else if(k==='nas')P.nas=Math.min(E.NAS_MAX,(P.nas||0)+1);else if(k==='bond'){const c=crewNow();if(c)w.bond[c]=(w.bond[c]||0)+1}else{P.box=P.box||{};P.box[k]=(P.box[k]||0)+1}}
  E.au.sfx('coin');E.toast('Collected: '+giftText(gl),3600);checkFeats();E.save();E.refreshHub()}
/* the street (spots and daily gifts). home.js (job 8) puts it on the first tab of its Lantern Row sheet with
   the boat trader beside it; without home.js it is the whole sheet. */
function streetHtml(){const w=WD(),built=townBuilt(),ready=giftReady(w);
  return `<p class="wd-dim">Your street. It grows as the story goes on. ${built.length}/${TOWN.length} spots open.</p>`+
    (ready?`<button class="btn p wide" id="wdCol" style="width:100%;margin-bottom:10px">Collect today's gifts<small>${esc(giftText(giftList()))}</small></button>`:`<p class="note">Gifts collected. Come back tomorrow.</p>`)+
    TOWN.map((s,ix)=>{const c=E.LGC(E.P.ch),on=c>=s.ch,nx=!on&&(ix===0||c>=TOWN[ix-1].ch),from=ix?TOWN[ix-1].ch:0,pc=on?100:nx?Math.max(4,Math.min(96,Math.round((c-from)/Math.max(1,s.ch-from)*100))):0;
      /* building projects as cards with a progress bar (job 3): built spots are full, the next one fills as the story goes on */
      return `<div class="card gc tw ${on?'':nx?'build':'lock'}">${ASC.ui&&ASC.ui.gi?ASC.ui.gi(on?'house':nx?'work':'lock',on?'':nx?'cur':''):''}<div class="tx"><b>${on?esc(s.n):nx?'Being built':'???'}</b><small>${on?esc(s.d):'Opens after chapter '+E.lgLbl(s.ch)+'.'}</small>${on||nx?`<span class="gbar"><i style="width:${pc}%"></i></span>`:''}</div>${on?'<span class="tagp">Open</span>':nx?`<span class="tagp tw">${pc}%</span>`:''}</div>`}).join('')}
function streetBind(el,re){const b=el.querySelector('#wdCol');if(b)b.addEventListener('click',()=>{collect();re()})}
function openTown(){if(ASC.home&&ASC.home.open){ASC.home.open('street');return}
  E.sheet('Lantern Row',streetHtml(),el=>streetBind(el,openTown))}
function townPerk(){let xp=0,gold=0;if(townHas('lamps'))xp+=.05;if(townHas('stall'))gold+=.05;if(townHas('hall')){xp+=.05;gold+=.05}return {xp,gold}}

/* hub street: lanterns strung across the top. More spots open = more lanterns, then bunting. */
let hubY=0,hubYT=-9;
HK.hubDraw=(g,W,H)=>{const P=E.P;if(!P||!P.wd&&!P.ch)return;const T=E.T,n=townBuilt().length;
  if(T-hubYT>1){hubYT=T;const pr=document.querySelector('#hub .prof');hubY=pr?pr.getBoundingClientRect().bottom:90}
  const rows=n>=7?2:1;
  for(let r=0;r<rows;r++){const y0=hubY+26+r*46,sag=22+r*6,cnt=r?Math.max(3,(n-6)*2+3):Math.min(14,3+n*2);
    const yAt=x=>y0+sag*(1-Math.pow((x/W)*2-1,2))+Math.sin(T*.8+r)*2;
    // the cord: Flare's painted chain, sagging between the eaves; paper flags: davididev's confetti squares, dyed;
    // lanterns: Brian Pressley's Evoeon lantern (battle props atlas) with a Kenney glow (no drawn shapes)
    g.save();try{for(let k=0;k<12;k++){const x0=k*W/12,x1=(k+1)*W/12;ASC.wfx.chain(g,x0,yAt(x0),x1,yAt(x1),.9,0)}}catch(e){}
    if(n>=6&&r===0&&ASC.pnl){const cols=['#b8863a','#7a3a3a','#3d4a5c','#6b8a5a'];for(let i=0;i<18;i++){const x=(i+.5)*W/18,y=yAt(x);ASC.pnl.draw(g,'conf'+(i%2?1:0),x,y-1,16,{ay:0,col:cols[i%4],shade:.75,rot:Math.sin(T*2+i)*.12})}}
    for(let i=0;i<cnt;i++){const x=(i+.5)*W/cnt,y=yAt(x)+(n>=6&&r===0?14:4),sw=Math.sin(T*1.3+i*1.7)*.08,fl=.85+.15*Math.sin(T*7+i*3.1)*Math.sin(T*3.3+i);
      g.save();g.translate(x,y);g.rotate(sw);
      try{ASC.wfx.t(g,'circle_05','#ffbe64',0,16,90,90,0,.45*fl);ASC.propDraw(g,'p2lantern',0,0,34,.8);ASC.wfx.t(g,'circle_05','#ffd890',0,16,24,24,0,.7*fl)}catch(e){}
      g.restore()}
    g.restore()}};

/* =====================================================================
   REN'S LINES: short barks on level ups, good loot, bosses, low health.
   ===================================================================== */
const REN={
  lvup:['Little stronger. Don\'t tell anyone.','Level up. Mom would say eat more.','Huh. That felt different.','Okay. I can work with that.','Papers still say E-minus. Funny.'],
  loot3:['Ooh. That\'s nice.','That\'s going in the bag.','Wex would sell that for double.'],
  loot4:['Wait. Is that... yeah. It is.','Okay, that one\'s mine.','Nobody saw that, right?','Rent money. Or not. It\'s too nice.'],
  boss:['Okay. Big one.','Right. Here we go.','Don\'t look at its size. Look at its feet.','Deep breath.'],
  bossNF:['Okay. Big one.','Right. Here we go.','Don\'t look at its size. Watch where it moves.','Deep breath.'],
  rm:['Round two.','I remember you.','Let\'s do this properly this time.','You got meaner. Me too.'],
  down:['Down. Breathe.','Stay down.','That\'s that.','Okay. Okay. We\'re good.'],
  low:['Ow. Okay. Careful now.','Bad idea. Keep moving.','Not today.','Tonic. Tonic would be good.']};
let renLast=-99;
function renSay(kind,delay){const B=E.B;const now=performance.now()/1000;if(now-renLast<9)return;if(B){B._rs=B._rs||{};if(B._rs[kind])return;B._rs[kind]=1}renLast=now;
  setTimeout(()=>{if(kind!=='lvup'&&!E.B)return;E.bark('me',rnd(REN[kind]))},delay||0)}
HK.lvup=()=>{if(E.mode==='battle'||E.mode==='hub')renSay('lvup',E.B?400:1500)};
HK.loot=x=>{const B=E.B;if(!B||(B.helper&&x.r>=4))return;renSay(x.r>=4?'loot4':'loot3',700)};

/* =====================================================================
   STREET EVENTS: little moments on the Row between chapters.
   ===================================================================== */
const EV=[
  {id:'fish',t:'Fish everywhere',d:'A kid trips on the canal steps. A whole bag of fish goes everywhere. The cats are already moving in.',o:[['Help pick them up',{xp:1},'The kid\'s dad gives you a fish. It\'s... a fish. You feel good though.'],['Chase the cats off',{gold:.3},'The kid gives you a few coins. Some of it is lint.']]},
  {id:'cart',t:'Broken wheel',d:'A tea cart has a broken wheel right in the middle of the street. People are getting grumpy.',o:[['Lift it out of the way',{xp:1},'Heavy. Good workout, though.'],['Pay to fix it (30 coin)',{gold:-30,pot:1},'The owner fixes it and gives you a tonic as thanks.']]},
  {id:'thief',t:'Stop, thief!',d:'Someone grabs an old man\'s bag and runs into an alley. His friends are waiting in there.',o:[['Chase him',{fight:'thief'},''],['Let it go',{},'The old man sighs. You feel bad about it for a while.']]},
  {id:'dice',t:'Dice on the docks',d:'Two dock workers are playing dice. "Want in? Twenty coins."',o:[['Roll (20 coin)',{dice:20},''],['Walk on',{},'Smart. Probably.']]},
  {id:'dog',t:'A skinny dog',d:'A skinny dog follows you for three streets. It keeps looking at your bag.',o:[['Feed it (5 coin)',{gold:-5,xp:.6},'It wags so hard it falls over. Worth it.'],['Keep walking',{},'It stops at the corner and watches you go.']]},
  {id:'lamp',t:'Sparking lamp',d:'A street lamp is flickering and sparking. Kids are poking it with sticks.',o:[['Fix it with a mote',{xp:1.2},'A little zap and it glows steady. The kids clap.'],['Tell Odile',{gold:.2},'Odile tips you for "being responsible".']]},
  {id:'toll',t:'Bridge toll',d:'Three guys are blocking the bridge. "Toll is ten coins, Projectile."',o:[['Pay the ten',{gold:-10},'They laugh. You go home a little annoyed.'],['Don\'t pay',{fight:'toll'},'']]},
  {id:'coal',t:'Four floors of coal',d:'Mrs. Fenn from Window Three needs help carrying coal up four floors. Her knees are older than she is.',o:[['Carry it',{pot:1,xp:.5},'She gives you a jar of her own cough tonic. It works. Kind of.'],['Say you\'re busy',{},'She does it herself. Slowly. You feel watched.']]},
  {id:'crack',ch:4,t:'Glowing cellar',d:'A small crack is glowing on a cellar door. Something is scratching on the other side.',o:[['Close it yourself',{fight:'crack'},''],['Report it',{gold:.4},'The Registry sends someone. In three days. They pay you for the report, at least.']]},
  {id:'deal',ch:3,t:'Wex has a deal',d:'Wex has "a great deal". A mystery box. Sixty coins. "No refunds, no questions."',o:[['Buy it (60 coin)',{gold:-60,box:.5},''],['Say no',{},'"Your loss," says Wex. Maybe.']]},
  {id:'song',t:'An old song',d:'A busker plays an old song. Your mom used to hum it while folding sheets.',o:[['Toss 10 coins',{gold:-10,xp:.8},'He nods and plays it again. Slower this time.'],['Just listen',{xp:.3},'You stand there for one more song.']]},
  {id:'flood',ch:13,t:'Drains backing up',d:'Water is coming up through the drains on Canal Street. Shops are flooding.',o:[['Help bail water',{xp:2},'Three hours of buckets. The whole street owes you one.'],['Clear the drain below',{fight:'drain'},'']]},
  {id:'flyer',ch:8,t:'Keep them steady!',d:'A Registry clerk hands out flyers. "Weekly readings keep your children steady! Only 200 coins!"',o:[['Laugh',{xp:.4},'The clerk does not laugh.'],['Take a flyer',{gold:.1},'You use it to start the stove. It burns nicely.']]},
  {id:'spar',t:'Roof sparring',d:'Your crew wants to spar on the roof. "Just for fun." Sure.',need:'crew',o:[['Spar',{bond:1,xp:.6},'You lose twice and win once. Everyone is happy.'],['Not today',{},'"Coward," they say. Nicely.']]},
  {id:'ticket',ch:3,t:'A letter from the Canal Watch',d:'A letter is waiting under the door. Red wax seal. Very official. CANAL WATCH · NOTICE TO APPEAR. "Skiff 31 was seen doing NINETEEN knots in a FIVE-knot canal, up past the Long Canal locks. Fine: {fine} coin. Or come to court on Tuesday." That was last week, when you were out of town on a job. You were late. You were very late.',o:[['Hide it under the bed',{to:'hide'}],['Read it again. Slower.',{to:'read'}],['Pay it yourself ({fine} coin)',{pay:1},'You pay the whole thing yourself. The clerk stamps it without looking up. Bran hears about it later and nods once. From Bran, that\'s a lot.']],
   s:{hide:{d:'Under the bed. Then under the mattress. Then inside a boot. Somehow it is still there. Every knock on the door could be the Canal Watch. It\'s the milk lady. It\'s the milk lady four times in one day.',o:[['Pack a bag and run off to sea, like Uncle Tam',{to:'mom'}],['Go ask Bran what to do',{to:'bran'}]]},
      read:{d:'Small print at the bottom: "If you do not come, you may be arrested." You read "arrested" eleven times. Wex reads it over your shoulder. "Ooh. Jail. Can I have your stuff?"',o:[['Practice looking innocent in the mirror',{to:'mirror'}],['Go ask Bran what to do',{to:'bran'}]]},
      mirror:{d:'You practice your innocent face for an hour. Wex says you look "like a guy who did nineteen knots". He\'s right.',o:[['Go ask Bran',{to:'bran'}]]},
      mom:{d:'You get as far as the corner. Mom is standing there. She has the letter. She reads it out loud, on the stairs, so the whole Row can hear. "NINETEEN knots?" Then she points down the street. "Go ask Bran. I am not paying for this."',o:[['Go ask Bran',{to:'bran'}]]},
      bran:{d:'Bran reads the letter. He reads it again. He eats a whole onion while he thinks. "Nineteen knots." "The boat was fast!" "You were fast." "There were ducks! I slowed down for the ducks!" Bran lets out the longest sigh in the city.',o:[['"I\'ll pay you back. Promise."',{xp:1,tkt:1},'Bran walks to the Canal Watch office and pays it. He grumbles the whole way there. He grumbles the whole way back. He drops the receipt in your lap. "Five knots. Count them." He says he will never bring it up again. He brings it up at dinner.'],['"Can you just... pay it?"',{xp:1,tkt:1},'"No." He pays it anyway. You find the receipt nailed to your door the next morning. It says: PAID. FIVE KNOTS. DUCKS ARE NOT AN EXCUSE. -B']]}}},
  {id:'kids',ch:6,t:'Pit fans',d:'Some kids from the Row saw you at the Pit. They want to learn a move.',o:[['Show them a little',{xp:1},'You show them how to dodge. They dodge into a wall. Progress.'],['Tell them to go home',{},'They go. They come back tomorrow.']]}];
const FIGHTS={
  thief:{name:'Alley chase',area:'city',w:[[['goblin',5],['archer',2]],[['goblin',4],['knight',1]]],gold:2.2,tip:'Get the bag back.'},
  toll:{name:'Bridge toll',area:'city',w:[[['goblin',6]],[['knight',2],['archer',3]]],gold:1.8,tip:'They wanted ten coins. Make it expensive.'},
  crack:{name:'Cellar seam',area:'seam',w:[[['slime',6],['bat',5]],[['spider',5],['wraith',2]]],gold:2,box:'plain',tip:'Close it before it gets bigger.'},
  drain:{name:'Under Canal Street',area:'sewer',w:[[['slime',8]],[['spider',6],['bat',6]],[['golem',1],['slime',6]]],gold:2.6,tip:'Clear the drain. Then everyone can go home.'}};
function evPick(){const w=WD(),P=E.P,pool=EV.filter(e=>(e.ch||0)<=E.LGC(P.ch)&&(e.need!=='crew'||crewNow())&&w.ev.seen.indexOf(e.id)<0);
  if(!pool.length){w.ev.seen=[];return evPick()}return rnd(pool)}
function evGive(r,note){const P=E.P,w=WD(),t=curTier(),out=[];
  if(r.gold){const v=r.gold>0&&r.gold<5?Math.round(r.gold*60*t):r.gold;P.gold=Math.max(0,P.gold+v);out.push((v>0?'+':'')+v+' coin')}
  if(r.xp){const v=Math.round(r.xp*(30+P.lv*8));E.gainXP(v);out.push('+'+E.xpLast()+' XP')}
  if(r.pot){P.pot=Math.min(E.POT_MAX,P.pot+1);out.push('+1 tonic')}
  if(r.pay){const f=evFine();P.gold-=f;out.push('-'+f+' coin')}
  if(r.tkt)stat('tkt');
  if(r.bond){const c=crewNow();if(c){w.bond[c]=(w.bond[c]||0)+1;out.push('+1 bond')}}
  if(r.box){if(Math.random()<r.box){P.box=P.box||{};P.box.plain=(P.box.plain||0)+1;note='Inside: a real cache! Wex looks surprised too.';out.push('Plain cache')}else note='Inside: a box of spoons. Nice spoons, at least.'}
  if(r.dice){if(P.gold<r.dice){note='You don\'t have twenty coins. They laugh. You leave.'}else if(Math.random()<.5){P.gold+=r.dice*2;note='Double six! They pay up, grumbling.';out.push('+'+r.dice*2+' coin')}else{P.gold-=r.dice;note='Snake eyes. They take your coins and say "thanks, Projectile".';out.push('-'+r.dice+' coin')}}
  stat('ev');checkFeats();E.save();E.refreshHub();return {note,out}}
function evFight(k,ev){const f=FIGHTS[k],t=curTier();
  const q={id:'ev_'+k,name:f.name,area:f.area,tier:t,mission:'clear',waves:f.w,tip:f.tip};
  const go=()=>E.startBattle(q,won=>{if(!won){E.toHub('That went badly. Patch up.');return}const P=E.P,gold=Math.round(f.gold*40*t);P.gold+=gold;let msg=ev.t+': done · '+gold+' coin';
    if(f.box){P.box=P.box||{};P.box[f.box]=(P.box[f.box]||0)+1;msg+=' · Plain cache'}stat('ev');checkFeats();E.save();E.toHub(msg)},{retry:()=>go()});
  go()}
const evFine=()=>Math.round(80*curTier());
const evTx=x=>String(x||'').replace(/\{fine\}/g,evFine());
function evStep(ev,node){const T='On the Row · '+ev.t;
  E.sheet(T,`<p class="note" style="font-size:22px">${esc(evTx(node.d))}</p>`+node.o.map((o,i)=>`<button class="btn wide ${i?'':'p'}" data-ev="${i}" style="margin-bottom:8px;width:100%">${esc(evTx(o[0]))}</button>`).join(''),
    el=>el.querySelectorAll('[data-ev]').forEach(x=>x.addEventListener('click',()=>{const o=node.o[+x.dataset.ev];E.au.sfx('select');
      if(o[1].to){evStep(ev,ev.s[o[1].to]);return}
      if(o[1].fight){E.closeSheet();evFight(o[1].fight,ev);return}
      if(o[1].pay&&E.P.gold<evFine()){const b=ev.s.bran;evStep(ev,{d:'You have '+E.P.gold+' coin. You count it twice. It doesn\'t help. You fold the letter very small and go find Bran. '+b.d,o:b.o});return}
      const r=evGive(o[1],o[2]);
      E.sheet(T,`<p class="note" style="font-size:22px">${esc(r.note||'')}</p>`+(r.out.length?`<p class="wd-dim">${esc(r.out.join(' · '))}</p>`:'')+`<button class="btn p wide" id="evOk" style="width:100%">Back home</button>`,e2=>e2.querySelector('#evOk').addEventListener('click',()=>{E.au.sfx('ui');E.closeSheet()}))})))}
function evShow(force){const w=WD();if(!w||(!w.ev.pend&&!force)||E.mode!=='hub')return;if(E.isOpen()){setTimeout(()=>evShow(force),2500);return}
  const ev=typeof force==='string'?EV.find(e=>e.id===force):evPick();w.ev.pend=0;w.ev.seen.push(ev.id);E.save();E.au.sfx('ui');evStep(ev,ev)}

/* =====================================================================
   BATTLE HOOKS
   ===================================================================== */
HK.battle=(q,opt)=>{const B=E.B,P=E.P,w=WD();if(!B||!w||!P.wd)return;opt=opt||{};
  /* chapter stars: mark fights that belong to the chapter run */
  const SC=E.SC;if(opt.story&&SC&&SC.kind==='story'&&w.run&&w.run.i===SC.chap)B._ch=SC.chap;
  /* crew */
  const firstStory=opt.story&&SC&&SC.chap===P.ch;const c=crewNow();
  if(c&&!B.helper&&!firstStory&&!q.duel&&B.mission!=='duel'&&!q.uber&&!B.witness&&E.CAST[c]){
    B.helper={id:c,x:B.p.x-60,y:B.p.y+30,vx:0,vy:0,face:1,cd:0,sw:-1,swT:0,walk:0,crew:1,scd:3};if(ASC.gifts)ASC.gifts.arm(B.helper);
    setTimeout(()=>{if(E.B===B&&!B.ended)E.bark(c,rnd(CREW[c].hi))},2600)}};
HK.tick=dt=>{const B=E.B;if(!B||B.paused)return;crewTick(dt);
  const p=B.p;if(!B.ended&&p.hp>0&&p.hp<p.max*.25&&!(B.helper))renSay('low',0)};
HK.pot=()=>{const w=WD(),B=E.B;if(w&&B&&B._ch!=null&&w.run)w.run.pot++};
HK.boss=b=>{const B=E.B;if(!B)return;const L=B.q.rm;if(L){b.hp*=RM.hp[L];b.dmg*=RM.dmg[L];b.spd*=RM.spd[L]}B._bt0=B.t;renSay(L?'rm':/^(drake|wraith|slime|bat|worm|eel|ghost|eye)$/.test(b.type||'')?'bossNF':'boss',2400)};
HK.kill=e=>{const w=WD(),B=E.B;if(!w||!E.P.wd)return;stat('k');
  if(e.boss){stat('bk');w.bss[e.id]=(w.bss[e.id]||0)+1;renSay('down',1300)}
  else if(e.type){if(e.elite)stat('el');const n=w.bst[e.type]=(w.bst[e.type]||0)+1,mi=MARKS.indexOf(n);
    if(mi>=0&&BEAST[e.type]){E.P.gold+=MARK_GOLD[mi];(B._wx=B._wx||[]).push(BEAST[e.type][0]+' '+'★'.repeat(mi+1)+' · +'+MARK_GOLD[mi]+' coin')}}};
HK.end=won=>{const B=E.B,w=WD();if(!B||!w||!E.P.wd)return '';const lines=[];
  statMax('chain',B.maxCombo||0);
  if(won){stat('win');const pk=townPerk();if(pk.xp)B.xp*=1+pk.xp;if(pk.gold)B.gold*=1+pk.gold;
    /* chapter star goal 3 */
    if(B._ch!=null&&w.run&&w.run.i===B._ch&&!w.run.g3){const d=starDef(B._ch)[2];let ok=false;
      if(d.k==='boss')ok=B.q.boss===d.id&&B._bt0!=null&&B.t-B._bt0<=BOSS_LIM;
      else if(d.k==='prot')ok=B.q.id===d.bid&&B.prot&&B.prot.hp>=B.prot.max*.5;
      else ok=(B.maxCombo||0)>=CHAIN;
      if(ok){w.run.g3=1;lines.push('★ Star goal done: '+d.t)}}
    /* crew bond */
    const h=B.helper;if(h&&h.crew){const b0=bondLv(h.id);w.bond[h.id]=(w.bond[h.id]||0)+1;const b1=bondLv(h.id);if(b1>b0)lines.push('♥ Bond with '+castName(h.id)+' is now '+b1+'/5');setTimeout(()=>{if(E.mode!=='battle')return;E.bark(h.id,rnd(CREW[h.id].win))},200)}}
  for(const x of (B._wx||[]))lines.push('📖 '+x);
  const got=checkFeats();for(const f of got)lines.push('🏅 Feat: '+f[1]+' · Title "'+f[3]+'"');featQ=[];
  return lines.length?`<div class="wd-res">${lines.map(l=>`<div>${esc(l)}</div>`).join('')}</div>`:''};

/* =====================================================================
   HUB: buttons, title, events
   ===================================================================== */
function hubButtons(){const menu=document.querySelector('#hub .menu');if(!menu||$('mCrew'))return;
  const mk=(id,txt,fn)=>{const b=document.createElement('button');b.className='btn';b.id=id;b.innerHTML=txt;b.addEventListener('click',()=>{E.au.sfx('ui');fn()});return b};
  const set=$('mSet');[mk('mCrew','Crew',openCrew),mk('mTown','Lantern Row <span id="twDot"></span>',openTown),mk('mJrn','Journal',openJournal)].forEach(b=>menu.insertBefore(b,set))}
HK.hub=()=>{const P=E.P,w=WD();if(!P||!w)return;hubButtons();
  const c=crewNow(),cb=$('mCrew');if(cb)cb.innerHTML=c?'Crew <small style="display:block;font-size:11px;opacity:.75">'+esc(castName(c))+'</small>':'Crew';
  const td=$('twDot');if(td)td.innerHTML=giftReady(w)&&giftList().length?'<span class="dot">!</span>':'';
  if(w.wt){const t=$('hTitle');if(t&&t.textContent.indexOf('"'+w.wt+'"')!==0)t.textContent='"'+w.wt+'" · '+t.textContent}};
HK.toHub=()=>{if(!E.P||!E.P.wd&&!WD())return;checkFeats();setTimeout(flushFeats,900);const w=WD();if(w&&w.ev.pend)setTimeout(evShow,3200)};

/* expose for testing */
ASC.world={street:{html:streetHtml,bind:streetBind},crewOpen,bondLv,castName,openCrew,openTown,openJournal,openRematch,evShow,starDef,starTotal,CREW,FEATS,TOWN,EV,checkFeats};
})();
