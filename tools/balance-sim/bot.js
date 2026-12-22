(function(){
const D=ASC.dbg,L=ASC.loot;
const GROW=[1,3,5,7,9,13,15,19];
const tierAt=ch=>GROW.filter(g=>g<ch).length;
const SHOP=[0,2,5,9,14,20,27];
const shopAt=ch=>SHOP.filter(s=>s<=ch).length-1;
function battles(ch){const out=[];(D.CHAP[ch].steps||[]).forEach(s=>{if(s.battle)out.push(s.battle)});return out}
function mkGear(P,tier,nEl,nBoss,uber){const pool=[];
  const types=['slime','rat','thug','wisp'];
  for(let i=0;i<nEl;i++)for(const x of L.drops(types[i%4],tier,'elite'))if(x.af||x.s)pool.push(x);
  for(let i=0;i<nBoss;i++)for(const x of L.drops('thug',tier,'boss','Boss'+i))if(x.af||x.s)pool.push(x);
  const best={};for(const it of pool){if(!it.s)continue;let sl=L.slotOf(it.s);const pw=L.power(it);
    if(sl==='ring'){const a=best.ring1,b2=best.ring2;if(!a||pw>a.pw){best.ring2=a;best.ring1={it,pw}}else if(!b2||pw>b2.pw)best.ring2={it,pw};continue}
    if(!best[sl]||pw>best[sl].pw)best[sl]={it,pw}}
  P.inv=[];P.eq={};let k=0;for(const sl in best){if(!best[sl])continue;const it=best[sl].it;it.u=it.u||('u'+(k++));P.inv.push(it);P.eq[sl]=it.u}
  return Object.keys(best).map(s=>best[s]&&best[s].it.r).join('')}
function mkP(ch,gear,crew,bond,kit){
  /* thresholds are in old chapter numbers: LGC(ch) counts the c<n> chapters before index ch (the academy chapters slot in after c1) */
  const E=ASC.eng,lg=E&&E.LGC?E.LGC(ch):ch,p2=E&&E.P2I!=null?E.P2I:100;
  const c=D.CHAP[ch],lv=lg>=36?Math.max(c.req||1,Math.min(100,50+Math.round((lg-35)*.8))):Math.max(1,c.req||1),tier=tierAt(lg);
  const P={v:2,name:'Ren',lv,xp:0,tier,ch,cp:null,gold:0,sp:0,sk:{},w:shopAt(lg),a:shopAt(lg),pot:3,nas:1,nasGift:1,flags:{seenTut:1,_seenWit:1},knows:[],gd:{},gained:{},logs:[],pw:{},titles:[],jd:{},seenTut:1,inv:[],eq:{},mat:{},box:{},stall:null,kit:kit||'blade',adp:{r:1,n:0}};
  const sk=ASC.spells.list.filter(s=>s.tier<=tier);let sp=lv-1;let i=0;while(sp>0&&sk.length){const id=sk[i%sk.length].id;P.sk[id]=(P.sk[id]||1)+1;sp--;i++}
  for(const a of D.EAF)P.flags['af_'+a]=1;
  /* Part Two (index 100+): Renown at the chapter's gate plus a little, spread over the four tracks */
  if(ch>=p2){P.rn=Math.floor((ch+1-p2)*.8)+4;const q=Math.floor(P.rn/4);P.rb={might:q+P.rn%4,grit:q,edge:q,luck:q}}
  P.wd={crew:crew||null,bond:{}};if(crew)P.wd.bond[crew]=bond||0;
  D.P=P;let g='';
  /* AG=0..5 (sim.js env): dress the crew friend in three pieces of that rarity (js/gifts.js) */
  if(crew&&window.__AG!=null&&ASC.gifts)ASC.gifts.dress(crew,+window.__AG);
  if(gear==='avg')g=mkGear(P,Math.max(1,c.req? (battles(ch)[0]||{tier:1}).tier:1),25,3);
  if(gear==='good')g=mkGear(P,(battles(ch)[0]||{tier:1}).tier+1,100,12);
  /* avgc: avg gear plus every Workshop extra at once (revamp job 4): home upgrades, a meal, an oil and a Rare-grade inlay in both rings and the amulet */
  /* avgcH / avgcM / avgcO / avgcI: only the home upgrades, the meal, the oil or the inlays */
  if(/^avgc[HMOI]?$/.test(gear)){const only=gear.slice(4),on=k=>!only||only===k;g=mkGear(P,Math.max(1,c.req?(battles(ch)[0]||{tier:1}).tier:1),25,3);
    P.ws={lv:{bench:4,forge:5,kitchen:3,jewel:3},tools:{},bag:{},home:on('H')?{bed:1,lamp:1,rug:1,stove:1}:{},meal:on('M')?{id:'m_sole',n:3}:null,oil:on('O')?{id:'o_fire'}:null};
    if(on('I'))for(const s of ['ring1','ring2','amulet']){const it=P.inv.find(x=>x.u===P.eq[s]);if(it)it.inl=['c_pearl']}}
  /* um_<key>: avg gear with that Unmeasured item (revamp job 6); um_plain wears the same kind of item with no power, to compare against */
  const um=/^um_(\w+)$/.exec(gear);if(um){g=mkGear(P,Math.max(1,c.req?(battles(ch)[0]||{tier:1}).tier:1),25,3);const Lo=ASC.loot,k=um[1];
    const it=Lo.makeItem('slime',0,6,Math.max(1,(P.inv[0]||{lv:1}).lv),null,'u_'+(k==='plain'?'root':k));if(k==='plain')delete it.um;P.inv.push(it);P.eq[it.s==='ring'?'ring1':it.s]=it.u}
  D.gearDirty();return {P,g};
}
const sleep=()=>new Promise(r=>setTimeout(r,0));
function segDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1;let t=((px-x1)*dx+(py-y1)*dy)/l;t=Math.max(0,Math.min(1,t));return Math.hypot(px-x1-t*dx,py-y1-t*dy)}
function botStep(B,sk){const p=B.p;let vx=0,vy=0;const live=B.live;
  let n=null,nd=1e9;for(const e of live){const d=Math.hypot(e.x-p.x,e.y-p.y)-e.r;if(d<nd){nd=d;n=e}}
  if(n){const a=Math.atan2(p.y-n.y,p.x-n.x);const want=n.boss?260:200;
    if(nd<want-40){vx+=Math.cos(a)*1.4;vy+=Math.sin(a)*1.4}else if(nd>want+140){vx-=Math.cos(a);vy-=Math.sin(a)}
    vx+=Math.cos(a+1.57)*.5*B.sd;vy+=Math.sin(a+1.57)*.5*B.sd;
    let cx=0,cy=0,cn=0;for(const e of live){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<260){cx+=(p.x-e.x)/(d||1);cy+=(p.y-e.y)/(d||1);cn++}}if(cn>2){vx+=cx/cn*1.2;vy+=cy/cn*1.2}}
  for(const t of B.tele){if(t.fired||!t.dmg&&!t.pool)continue;if(t.k==='circle'){const d=Math.hypot(p.x-t.x,p.y-t.y);if(d<t.r+34){const a=Math.atan2(p.y-t.y,p.x-t.x);vx+=Math.cos(a)*3;vy+=Math.sin(a)*3}}else{const x2=t.x+Math.cos(t.a)*t.len,y2=t.y+Math.sin(t.a)*t.len;if(segDist(p.x,p.y-10,t.x,t.y,x2,y2)<t.w/2+30){const a=t.a+1.57;const s=((p.x-t.x)*Math.cos(a)+(p.y-t.y)*Math.sin(a))>=0?1:-1;vx+=Math.cos(a)*3*s;vy+=Math.sin(a)*3*s}}}
  for(const h of (B.haz||[])){const d=Math.hypot(p.x-h.x,(p.y-h.y)*1.6);if(d<h.r+25){const a=Math.atan2(p.y-h.y,p.x-h.x);vx+=Math.cos(a)*2;vy+=Math.sin(a)*2}}
  for(const bl of B.eb){const dx=p.x-bl.x,dy=p.y-20-bl.y,d=Math.hypot(dx,dy);if(d<150&&(dx*bl.vx+dy*bl.vy)>0){const a=Math.atan2(bl.vy,bl.vx)+1.57;const s=(dx*Math.cos(a)+dy*Math.sin(a))>=0?1:-1;vx+=Math.cos(a)*1.6*s;vy+=Math.sin(a)*1.6*s}}
  const m=110;if(p.x<m)vx+=1.2;if(p.y<m)vy+=1.2;if(p.x>B._aw-m)vx-=1.2;if(p.y>B._ah-m)vy-=1.2;
  if(B.zone){const d=Math.hypot(p.x-B.zone.x,p.y-B.zone.y);if(d>B.zone.r*.55){const a=Math.atan2(B.zone.y-p.y,B.zone.x-p.x);vx+=Math.cos(a)*2.5;vy+=Math.sin(a)*2.5}}
  if(B.exit&&B.open){const a=Math.atan2(B.exit.y-p.y,B.exit.x-p.x);vx+=Math.cos(a)*3;vy+=Math.sin(a)*3}
  if(B.prot){const d=Math.hypot(p.x-B.prot.x,p.y-B.prot.y);if(d>170){const a=Math.atan2(B.prot.y-p.y,B.prot.x-p.x);vx+=Math.cos(a)*1.5;vy+=Math.sin(a)*1.5}}
  /* Part Two fight styles: go to switches, beacons, harpoon mounts, fires, dry ground; keep off shelves, rings and beams */
  const G=D.p2Bot&&D.p2Bot();if(G){if(G.x!=null){const d=Math.hypot(G.x-p.x,G.y-p.y);if(d>22){const a=Math.atan2(G.y-p.y,G.x-p.x),w=Math.min(4.5,2+G.w);vx+=Math.cos(a)*w;vy+=Math.sin(a)*w}}
    for(const o of G.avoid){const d=Math.hypot(p.x-o.x,p.y-o.y);if(d<o.r+30){const a=Math.atan2(p.y-o.y,p.x-o.x);vx+=Math.cos(a)*2.5;vy+=Math.sin(a)*2.5}}
    for(const t of G.lines){const x2=t.x+Math.cos(t.a)*t.len,y2=t.y+Math.sin(t.a)*t.len;if(segDist(p.x,p.y-10,t.x,t.y,x2,y2)<t.w/2+40){const a=t.a+1.57;const s=((p.x-t.x)*Math.cos(a)+(p.y-t.y)*Math.sin(a))>=0?1:-1;vx+=Math.cos(a)*3*s;vy+=Math.sin(a)*3*s}}}
  const k=D.keys;const th=.35,mm=Math.hypot(vx,vy)||1;k.a=vx/mm<-th;k.d=vx/mm>th;k.w=vy/mm<-th;k.s=vy/mm>th;
  D.setAtk(true);
  if((sk.t-=1)<=0&&!(G&&G.quiet)){sk.t=12;for(const s of ASC.spells.list)if(!(window.__no||[]).includes(s.id))D.useSkill(s.id);if(!(window.__no||[]).includes("kit"))D.useKit()}
  if(p.hp<p.max*.42&&!(B.potCd>0)&&D.P.pot>0){const h=p.hp;D.usePotion();if(p.hp!==h||B.tonT>0)B._pots=(B._pots||0)+1}
  if(p.hp<p.max*.25&&D.P.nas>0)D.useNaswar();
  if(Math.random()<.01)B.sd=-B.sd;
}
async function fight(q,opt){opt=opt||{};window.__noLoop=1;window.__fast=1;q=JSON.parse(JSON.stringify(q));
  D.P.adp={r:1,n:0};D.P.pot=3;D.P.nas=1;D.startBattle(q,()=>{},{story:0});const B=D.B;B.sd=1;
  const bnd=ASC.eng?{w:ASC.eng.AW,h:ASC.eng.AH}:{w:1200,h:1200};B._aw=bnd.w;B._ah=bnd.h;
  let big=0,dmg=0,lastHp=B.p.hp,minHp=1,sk={t:0},steps=0;const ext=opt.onStep;
  while(!B.ended&&B.t<(opt.max||300)){for(let i=0;i<6&&!B.ended;i++){botStep(B,sk);if(ext)ext(B);D.ub(1/30);steps++;const h=B.p.hp;if(h<lastHp){dmg+=lastHp-h;big=Math.max(big,(lastHp-h)/B.p.max)}lastHp=h;minHp=Math.min(minHp,h/B.p.max)}await sleep()}
  for(const k of ['a','d','w','s'])D.keys[k]=false;D.setAtk(false);
  return {big:+big.toFixed(2),won:B.won?1:0,to:B.ended?0:1,t:Math.round(B.t),hp:+(B.p.hp/B.p.max).toFixed(2),min:+minHp.toFixed(2),pots:B._pots||0,dps:Math.round(dmg/Math.max(1,B.t)/B.p.max*1000)/10,kills:B.kills,why:B.reason,wit:B.witness||"",prot:B.prot?Math.round(B.prot.hp):"",pw:B.ad&&B.ad.pw,sg:B.ad&&B.ad.surge,el:B.en.filter(e=>e.elite&&e.hp>0).length,n:B.live.length}}
window.SIM={_mk:(c,g)=>mkP(c,g,null),_fight:(q,o)=>fight(q,o),_battles:battles,
 async story(chs,gear,reps,crew,bond){chs=String(chs).split(',').map(Number);reps=+reps||3;const out=[];
  for(const ch of chs){const bs=battles(ch);for(const q of bs){let W=0,T=0,H=0,M=0,Po=0,TO=0;let g='';
    for(let r=0;r<reps;r++){const pr=mkP(ch,gear,crew&&crew!=='-'?crew:null,+bond||0);g=pr.g;const f=await fight(q);W+=f.won;T+=f.t;H+=f.hp;M+=f.min;Po+=f.pots;TO+=f.to}
    out.push(`ch${ch+1} ${q.id} t${q.tier} ${q.mission||''}${q.protect?' prot:'+q.protect:''} lv${D.P.lv} hp${D.maxHp()} atk${D.atk()} win ${W}/${reps} to${TO} avgT ${Math.round(T/reps)}s endHp ${(H/reps).toFixed(2)} minHp ${(M/reps).toFixed(2)} pots ${(Po/reps).toFixed(1)}`)}}
  return out.join('\n')}
};
})();
window.SIM.bossall=async function(from,to,gear,reps){const D=ASC.dbg;const out=[];for(let c=+from;c<=+to;c++){for(const s of D.CHAP[c].steps){if(!s.battle||!s.battle.boss)continue;const q=s.battle;let T=0,M=0,W=0,bm=0,bg=0;const n=+reps||3;
 for(let r=0;r<n;r++){window.SIM._mk(c,gear);const f=await window.SIM._fight(q,{max:240,onStep:B=>{if(B.boss)bm=Math.max(bm,B.boss.max)}});T+=f.t;M+=f.min;W+=f.won;bg=Math.max(bg,f.big)}
 out.push(`big ${bg} ${q.boss} ch${c+1} t${q.tier} ${q.mission}${q.protect?' prot':''} waves${(q.waves||[]).length} hp${Math.round(bm)} win ${W}/${n} T ${Math.round(T/n)} minHp ${(M/n).toFixed(2)} pHP ${D.maxHp()}`)}}return out.join('\n')};
window.SIM.one=async function(ch,gear,id,reps){const D=ASC.dbg;const out=[];for(let r=0;r<(+reps||2);r++){window.SIM._mk(+ch,gear);const q=D.CHAP[+ch].steps.find(s=>s.battle&&s.battle.id===id).battle;out.push(JSON.stringify(await window.SIM._fight(q)))}return out.join('\n')};
window.SIM.prot=async function(from,to,gear,reps){const D=ASC.dbg;const out=[];for(let c=+from;c<=+to;c++){for(const s of D.CHAP[c].steps){if(!s.battle||!s.battle.protect)continue;const q=s.battle;let T=0,M=0,W=0,P=0,why='';const n=+reps||3;
 for(let r=0;r<n;r++){window.SIM._mk(c,gear);const f=await window.SIM._fight(q,{max:240});T+=f.t;M+=f.min;W+=f.won;if(!f.won)why=f.why||why}
 out.push(`${q.id} ch${c+1} t${q.tier} ${q.mission}${q.boss?' boss':''} win ${W}/${n} T ${Math.round(T/n)} minHp ${(M/n).toFixed(2)} lost:${why||'-'}`)}}return out.join('\n')};
/* materials check (revamp job 2): plays each fight of the given chapters once and lists the materials it dropped.
   node tools/balance-sim/sim.js mats 0,20,45,120 avg */
window.SIM.mats=async function(chs,gear){const D=ASC.dbg,M=ASC.mats,out=[];chs=String(chs).split(',').map(Number);const tot={};
 for(const c of chs){for(const q of window.SIM._battles(c)){window.SIM._mk(c,gear);const f=await window.SIM._fight(q,{max:240});const g=(D.B&&D.B._ms&&D.B._ms.got)||{};
  for(const k in g)tot[k]=(tot[k]||0)+g[k];
  out.push(`ch${c+1} ${q.id} area:${q.area||'-'} place:${M.placeOf(q.area)||'city('+'fallback)'} won ${f.won} kills ${f.kills} mats: ${Object.keys(g).map(k=>M.name(k)+' x'+g[k]).join(', ')||'none'}`)}}
 out.push('TOTAL '+Object.keys(tot).map(k=>M.name(k)+' x'+tot[k]).join(', '));return out.join('\n')};
