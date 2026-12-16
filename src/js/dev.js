/* MEASURED — helper dev mode, part 2 of 2 (part 1 is js/dev-early.js). For Claude helpers and test bots, not for players.
   OFF unless the address has ?dev=1. With it off, this file defines one small helper and returns: no UI, no settings row,
   no saved state. Full guide: tools/README.md ("Dev mode") and HANDOFF.md section 9.

   Two parts:
   1. LINES: a walker that lists every line of a story script with its exact program counter (pc, the same number the
      engine's compile() gives it) and the conditions that gate it (if / else / choice). Node's tools/lines.js uses the
      very same walker, so a pc from the command line can be handed straight to ASC.dev.go() in the browser.
   2. ASC.dev (only with ?dev=1): jump to any chapter / line / battle, set or clear flags and who-knows, win battles,
      play forward to a line, search dialogue, and a small on-screen readout of where you are. Type ASC.dev.help(). */
(function(){
'use strict';

/* ======================= 1. LINES (shared with tools/lines.js) ======================= */
const LINES=(function(){
  /* Mirrors compile() in engine/09-script-scenes-cine.js op for op. If compile() changes, change this too;
     `node tools/lines.js check` and ASC.dev.check() say if the two ever disagree. */
  function walk(steps,cb,askSteps){
    let pc=0;const conds=[];
    const C=()=>conds.slice();
    const visit=list=>{for(const s of (Array.isArray(list)?list:[])){
      if(Array.isArray(s)){cb({type:'line',pc,who:s[0],text:s[1]||'',fx:s[2],conds:C()});pc++;continue}
      if(!s||typeof s!=='object')continue;
      if(s.bg||'L' in s||'R' in s||'music' in s){cb({type:'stage',pc,bg:s.bg,L:s.L,R:s.R,hasL:'L' in s,hasR:'R' in s,music:s.music,hasM:'music' in s,conds:C()});pc++}
      if(s.title){cb({type:'card',pc,who:'card',text:s.title,conds:C()});pc++}
      if(s.gift){cb({type:'gift',pc,k:s.gift,conds:C()});pc++}
      if(s.push)pc++;
      if(s.set){cb({type:'set',pc,v:s.set,conds:C()});pc++}
      if(s.add){cb({type:'add',pc,v:s.add,conds:C()});pc++}
      if(s.knows){cb({type:'knows',pc,id:s.knows,conds:C()});pc++}
      if(s.gain)pc++;
      if(s.growth){cb({type:'growth',pc,conds:C()});pc++}
      if(s.cine){cb({type:'cine',pc,k:s.cine,conds:C()});pc++}
      if(Array.isArray(s.panel)){s.panel.forEach((p,i)=>{if(p&&(p.say||p.cap))cb({type:'panel',pc,panel:i,who:p.who||'panel',text:p.say||p.cap,cap:p.say&&p.cap?p.cap:undefined,conds:C()})});pc++}
      if(s.battle){cb({type:'battle',pc,cfg:s.battle,conds:C()});pc++}
      if(s.pop)pc++;
      if(s.ask){conds.push({k:'ask',w:s.ask});visit(askSteps?askSteps(s.ask):[]);conds.pop()}
      if(Array.isArray(s.choice)){const opts=s.choice.map(o=>({t:o.t||o.text||'…',need:o.need,set:o.set,add:o.add,note:o.note}));cb({type:'choice',pc,opts,conds:C()});pc++;
        for(const o of opts){conds.push({k:'choice',t:o.t,need:o.need});if(o.set)cb({type:'set',pc:pc,v:o.set,conds:C(),onPick:1});if(o.add)cb({type:'add',pc:pc,v:o.add,conds:C(),onPick:1});
          visit((s.choice[opts.indexOf(o)]||{}).steps);conds.pop();pc++}}
      if(s.if!=null){cb({type:'if',pc,cond:s.if,conds:C()});pc++;conds.push({k:'if',c:s.if});visit(s.then);conds.pop();pc++;conds.push({k:'else',c:s.if});visit(s.else);conds.pop()}
    }};
    visit(steps);return pc;
  }
  const condTxt=c=>c.k==='if'?'if '+c.c:c.k==='else'?'not('+c.c+')':c.k==='ask'?'asks about move ('+c.w+')':'choice "'+c.t+'"'+(c.need?' [needs '+c.need+']':'');
  const condsTxt=cs=>(cs||[]).map(condTxt).join(' > ');
  /* every script in the game data: chapters, job intros/outros, pit intros/bouts/outros */
  function scripts(CHAP,JOBS,PITS){const out=[];
    (CHAP||[]).forEach((c,i)=>out.push({src:'chapter',id:c.id,i,act:c.act,title:c.title,steps:c.steps}));
    (JOBS||[]).forEach(j=>{for(const k of ['intro','outro'])if(Array.isArray(j[k])&&j[k].length)out.push({src:'job',id:j.id,part:k,title:j.name,steps:j[k]})});
    (PITS||[]).forEach(t=>{for(const k of ['intro','outro'])if(Array.isArray(t[k])&&t[k].length)out.push({src:'pit',id:t.id,part:k,title:t.name,steps:t[k]});
      (t.rounds||[]).forEach((r,ri)=>{for(const k in r)if(Array.isArray(r[k])&&r[k].length&&r[k].some(x=>Array.isArray(x)))out.push({src:'pit',id:t.id,part:'bout'+(ri+1)+'.'+k,title:t.name,steps:r[k]})})});
    return out}
  /* flat list of every line/card/panel line, with where it is and what gates it */
  function all(CHAP,JOBS,PITS,askSteps){const out=[];
    for(const s of scripts(CHAP,JOBS,PITS))walk(s.steps,e=>{if(e.type==='line'||e.type==='card'||e.type==='panel')out.push(Object.assign({src:s.src,id:s.id,part:s.part,i:s.i,act:s.act},e))},askSteps);
    return out}
  /* every place a flag is set, added, checked or needed */
  function flagUses(CHAP,JOBS,PITS,askSteps,name){const out=[],hit=c=>{c=String(c||'');return c.split('&').some(x=>x.replace(/^!/,'').replace(/(>=|<)\d+$/,'')===name)||(name.indexOf('kit_')===0&&c.indexOf(name)>=0)};
    for(const s of scripts(CHAP,JOBS,PITS))walk(s.steps,e=>{const at={src:s.src,id:s.id,part:s.part,i:s.i,pc:e.pc,conds:e.conds};
      if((e.type==='set'||e.type==='add')&&e.v&&name in e.v)out.push(Object.assign({use:e.type+(e.onPick?' (on pick)':''),val:e.v[name]},at));
      else if(e.type==='if'&&hit(e.cond))out.push(Object.assign({use:'checks',cond:e.cond},at));
      else if(e.type==='choice')e.opts.forEach(o=>{if(o.need&&hit(o.need))out.push(Object.assign({use:'choice needs',cond:o.need,t:o.t},at))});
      else if(e.type==='battle'&&e.cfg&&e.cfg.id&&(name==='won_'+e.cfg.id||name==='lost_'+e.cfg.id))out.push(Object.assign({use:'set by battle '+e.cfg.id},at))},askSteps);
    return out}
  return {walk,scripts,all,flagUses,condTxt,condsTxt};
})();
if(typeof module==='object'&&module&&module.exports){module.exports=LINES;return}

/* ======================= 2. ASC.dev (only with ?dev=1) ======================= */
const ASC=window.ASC;if(!ASC||!ASC.devOn||!ASC.dbg)return;
const D=ASC.dbg;
const $=id=>document.getElementById(id);
const P=()=>D.P;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const vis=el=>{if(!el)return false;const c=getComputedStyle(el);return c.display!=='none'&&c.visibility!=='hidden'&&el.getClientRects().length>0&&!el.classList.contains('hide')};
const ask=w=>D.askSteps?D.askSteps(w):[];
/* chapter by id 'c49', by number 49 (= chapter 49, the 49th), or by index {i:48} */
function chapter(c){if(c&&typeof c==='object'&&'i' in c)return c.i;if(typeof c==='number')return c-1;const s=String(c);if(/^\d+$/.test(s))return +s-1;return D.CHAP.findIndex(x=>x.id===s)}
function ensureP(name){if(!P()){D.P=D.fresh(name||'Ren');P().kit=P().kit||'blade';P().flags.seenTut=1;P().seenTut=1;D.save()}return P()}
/* stage (bg / portraits / music) in effect at pc, walking the program in order (good enough to resume mid-chapter) */
function stageAt(prog,pc){const st={bg:'room',L:null,R:null,music:'story'};for(let k=0;k<pc&&k<prog.length;k++){const s=prog[k];if(s.op==='stage'){if(s.bg)st.bg=s.bg;if(s.hasL)st.L=s.L||null;if(s.hasR)st.R=s.R||null;if(s.hasM&&s.music!==undefined)st.music=s.music||'story'}}return st}
function linesOf(steps){const out=[];LINES.walk(steps,e=>out.push(e),ask);return out}

const dev={on:true,LINES,
  help(){const h=[
    'ASC.dev — helper dev mode (?dev=1). Storage is sandboxed (dev: keys), real saves are never touched.',
    'state()                      where you are: mode, chapter, pc, speaker, line, battle, flag count',
    'newGame(name?,kit?)          fresh sandbox save (kit: blade|aegis|comet), tutorial off, then the hub',
    'go(ch, at?)                  play chapter ch ("c49", 49 = chapter 49). at = pc number, text to find, or {battle:"id"}',
    'job(id) / pit(id)            start a job or pit card (any level)',
    'level(n) tier(n) renown(n) gold(n)   set stats',
    'unlock(ch)                   open chapters up to ch on the board (no play)',
    'set({flag:1}) unset("a","b") flags(regex?)   story flags',
    'know(id) forget(id) knows()  who knows the secret',
    'askFlag(who,move)            mark that who saw a move (flag ask_<who>_<move>), so {ask:who} lines play',
    'mark(who,"truth|lie|dodge") markReset()   the home NPC mark questions (MK)',
    'next(n) choose(i|text) card() win() lose() result() skipCut()   step the scene / battle (result() taps the after-fight box)',
    'run({to:pc|text, choose:0|fn, ms})   play forward (auto: lines, cards, cutscenes, battles won) until the line; returns a Promise',
    'find(q,{who,ch,src})  lines(ch)  flagUses(name)   search dialogue in the running build (same data as tools/lines.js)',
    'check()                      compare this walker with the engine compile() (must be [] empty)',
    'hud(on?)                     the small readout top-left (?devhud=0 starts hidden)'];console.log(h.join('\n'));return h},
  state(){const p=P(),SC=D.SC,B=D.B,m=D.mode;const o={mode:m,cx:document.documentElement.dataset.cx||null};
    if(p)Object.assign(o,{name:p.name,kit:p.kit,lv:p.lv,rn:p.rn||0,tier:p.tier,ch:p.ch,chId:(D.CHAP[p.ch]||{}).id,flags:Object.keys(p.flags||{}).length,knows:(p.knows||[]).slice()});
    if(SC){const s=SC.prog[SC.pc]||{};o.scene={kind:SC.kind,chap:SC.chap,chId:SC.chap!=null&&D.CHAP[SC.chap]?D.CHAP[SC.chap].id:null,pc:SC.pc,wait:SC.wait,op:s.op,who:SC.wait==='line'?SC.who:undefined,text:SC.wait==='line'?SC.full:undefined,bg:SC.bg,L:SC.L,R:SC.R}}
    if(B)o.battle={id:B.q&&B.q.id,boss:!!B.boss,t:+(B.t||0).toFixed(1),hp:Math.round(B.p.hp),max:Math.round(B.p.max),ended:!!B.ended,won:!!B.won,wave:B.wave};
    return o},
  newGame(name,kit){D.P=D.fresh(name||'Ren');const p=P();p.kit=kit||'blade';p.flags.seenTut=1;p.seenTut=1;D.save();D.toHub();return dev.state()},
  level(n){const p=ensureP();p.lv=Math.max(1,Math.min(100,n|0));p.xp=0;D.save();return p.lv},
  tier(n){const p=ensureP();p.tier=Math.max(0,Math.min(8,n|0));D.save();return p.tier},
  renown(n){const p=ensureP();p.rn=Math.max(0,n|0);if(p.rn)p.lv=100;D.save();return p.rn},
  gold(n){const p=ensureP();p.gold=Math.max(0,n|0);D.save();return p.gold},
  unlock(c){const p=ensureP(),i=chapter(c);if(i<0||i>=D.CHAP.length)throw new Error('no chapter '+c);if(p.ch<i)p.ch=i;D.save();return p.ch},
  /* go('c49'), go(49), go('c49',120), go('c49','some words'), go('c49',{battle:'b_id'}) */
  go(c,at){const p=ensureP(),i=chapter(c),ch=D.CHAP[i];if(!ch)throw new Error('no chapter '+c);
    p.ch=i;p.cp=null;
    let gd=0;for(let k=0;k<i;k++)if(JSON.stringify(D.CHAP[k].steps||[]).indexOf('"growth"')>=0){gd++;p.gd[k]=1}p.tier=Math.max(p.tier||0,Math.min(8,gd));
    const req=D.chReq?D.chReq(ch):(ch.req||1);if(p.lv<req)p.lv=req;
    const rn=D.chRn?D.chRn(ch):0;if((p.rn||0)<rn){p.rn=rn;p.lv=100}
    let pc=null;
    if(typeof at==='number')pc=at;
    else if(typeof at==='string'){const q=at.toLowerCase(),hit=linesOf(ch.steps).find(e=>e.type==='line'&&String(e.text).toLowerCase().indexOf(q)>=0);if(!hit)throw new Error('no line with "'+at+'" in '+ch.id);pc=hit.pc}
    else if(at&&at.battle){const hit=linesOf(ch.steps).find(e=>e.type==='battle'&&e.cfg&&e.cfg.id===at.battle);if(!hit)throw new Error('no battle '+at.battle+' in '+ch.id);pc=hit.pc}
    if(D.mode!=='hub'&&D.mode!=='title')D.toHub();
    if(pc!=null){const prog=D.compile(ch.steps);if(pc<0||pc>=prog.length)throw new Error('pc out of range 0-'+(prog.length-1));p.cp=Object.assign({ch:i,pc},stageAt(prog,pc));D.save();D.startChapter(i,true)}
    else{D.save();D.startChapter(i)}
    return {ch:ch.id,i,pc}},
  job(id){ensureP();const j=D.JOBS.find(x=>x.id===id);if(!j)throw new Error('no job '+id);D.startJob(j);return j.id},
  pit(id){const p=ensureP();const i=D.PITS.findIndex(x=>x.id===id);if(i<0)throw new Error('no pit '+id);p.gold=Math.max(p.gold,D.PITS[i].entry||0);D.startPit(i);return id},
  set(o){const p=ensureP();Object.assign(p.flags,o||{});D.save();return o},
  unset(...ks){const p=ensureP();ks.flat().forEach(k=>delete p.flags[k]);D.save();return ks},
  flags(re){const f=(P()||{}).flags||{};if(!re)return Object.assign({},f);const r=re instanceof RegExp?re:new RegExp(re,'i');const o={};for(const k in f)if(r.test(k))o[k]=f[k];return o},
  know(id){const p=ensureP();if(!p.knows.includes(id))p.knows.push(id);D.save();return p.knows.slice()},
  forget(id){const p=ensureP();p.knows=p.knows.filter(x=>x!==id);D.save();return p.knows.slice()},
  knows(){return (P()||{knows:[]}).knows.slice()},
  askFlag(w,mv){const p=ensureP();for(const k in p.flags)if(k.indexOf('ask_'+w+'_')===0)delete p.flags[k];if(mv)p.flags['ask_'+w+'_'+mv]=1;D.save();return dev.flags('^ask_'+w+'_')},
  mark(w,a){const p=ensureP(),k=p.kit||'blade';p.flags.mkN=p.flags.mkN||{};const n=(p.flags.mkN[k]=p.flags.mkN[k]||[]);if(!n.includes(w))n.push(w);p.flags['mk_'+w]=a||'truth';if(a==='truth'&&!p.knows.includes(w))p.knows.push(w);D.save();return {mkN:p.flags.mkN,['mk_'+w]:p.flags['mk_'+w]}},
  markReset(){const p=ensureP();delete p.flags.mkN;delete p.flags.mkPend;delete p.flags.mkSeen;for(const k in p.flags)if(/^mk_/.test(k))delete p.flags[k];D.save();return true},
  markNow(){const p=ensureP();p.flags.mkPend=1;D.save();return 'mkPend set: the question shows next time the hub opens'},
  next(n){for(let k=0;k<(n||1);k++)D.next();return dev.state().scene},
  choose(x){const bs=[...document.querySelectorAll('#choice button.ch')];const b=typeof x==='string'?bs.find(b=>b.textContent.toLowerCase().indexOf(x.toLowerCase())>=0):bs[x|0];if(!b)throw new Error('no such choice; have: '+bs.map(b=>b.textContent).join(' | '));b.click();return b.textContent},
  card(){const c=$('card');if(c)c.click();return true},
  result(){if(vis($('res'))&&$('rOk')){$('rOk').click();return true}return false},
  win(){if(!D.B)return false;D.win();if(D.B&&D.B.endT>.3)D.B.endT=.3;return true},
  lose(){if(!D.B||!D.lose)return false;D.lose();return true},
  skipCut(){const x=$('cx');if(x)x.click();if(D.mode==='growth'||D.mode==='cine')D.next();return true},
  /* play forward until a pc or a line with that text in the current scene. choose: index, text, or fn(labels)->index. */
  async run(o){o=o||{};const end=Date.now()+(o.ms||60000),q=typeof o.to==='string'?o.to.toLowerCase():null;let won=null;
    while(Date.now()<end){const SC=D.SC,m=D.mode;
      if(m==='scene'&&SC&&SC.wait==='line'){if((typeof o.to==='number'&&SC.pc>=o.to)||(q&&String(SC.full).toLowerCase().indexOf(q)>=0))return dev.state();D.next()}
      else if(m==='scene'&&SC&&SC.wait==='choice'){const bs=[...document.querySelectorAll('#choice button.ch')].map(b=>b.textContent);let k=0;
        if(typeof o.choose==='function')k=o.choose(bs);else if(typeof o.choose==='string')k=Math.max(0,bs.findIndex(t=>t.toLowerCase().indexOf(o.choose.toLowerCase())>=0));else if(typeof o.choose==='number')k=o.choose;dev.choose(k)}
      else if(m==='scene'&&SC&&SC.wait==='card')dev.card();
      else if(document.documentElement.dataset.cx)dev.skipCut();
      else if(m==='growth'||m==='cine')D.next();
      else if(vis($('res'))&&$('rOk'))$('rOk').click();
      else if(m==='battle'&&D.B){if(!D.B.ended&&won!==D.B){won=D.B;D.B.p.inv=1e9;dev.win()}}
      else if(m==='hub'&&!SC){return Object.assign(dev.state(),{note:'reached the hub (scene over)'})}
      await sleep(o.step||60)}
    throw new Error('run: timed out; '+JSON.stringify(dev.state()))},
  find(q,o){o=o||{};const re=q instanceof RegExp?q:q?new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'):null;
    const ci=o.ch!=null?D.CHAP[chapter(o.ch)]:null;
    return LINES.all(ci?[ci]:D.CHAP,ci?[]:D.JOBS,ci?[]:D.PITS,ask).filter(e=>(!re||re.test(e.text))&&(!o.who||e.who===o.who)&&(!o.src||e.src===o.src))
      .map(e=>({src:e.src,id:e.id,part:e.part,pc:e.pc,who:e.who,text:e.text,when:LINES.condsTxt(e.conds)}))},
  lines(c){const ch=D.CHAP[chapter(c)];if(!ch)throw new Error('no chapter '+c);return linesOf(ch.steps).filter(e=>e.type==='line'||e.type==='card'||e.type==='panel'||e.type==='choice'||e.type==='battle').map(e=>({pc:e.pc,type:e.type,who:e.who,text:e.text,opts:e.opts&&e.opts.map(o=>o.t),battle:e.cfg&&e.cfg.id,when:LINES.condsTxt(e.conds)}))},
  flagUses(name){return LINES.flagUses(D.CHAP,D.JOBS,D.PITS,ask,name).map(e=>({src:e.src,id:e.id,part:e.part,pc:e.pc,use:e.use,val:e.val,cond:e.cond,choice:e.t,when:LINES.condsTxt(e.conds)}))},
  check(){const bad=[];for(const s of LINES.scripts(D.CHAP,D.JOBS,D.PITS)){const prog=D.compile(s.steps);let n=0;
      const total=LINES.walk(s.steps,e=>{if(e.type!=='line')return;n++;const op=prog[e.pc];if(!op||op.op!=='line'||op.text!==(e.text||''))bad.push({src:s.src,id:s.id,part:s.part,pc:e.pc})},ask);
      if(total!==prog.length)bad.push({src:s.src,id:s.id,part:s.part,len:[total,prog.length]})}
    return bad},
  hud(on){if(on===undefined)on=!hudEl||hudEl.style.display==='none';if(on){mkHud();hudEl.style.display='block'}else if(hudEl)hudEl.style.display='none';return on}
};

/* the readout: one small box, top left, never takes taps */
let hudEl=null;
function mkHud(){if(hudEl)return;hudEl=document.createElement('div');hudEl.id='devHud';
  hudEl.style.cssText='position:fixed;left:4px;top:4px;z-index:2147483647;pointer-events:none;max-width:60vw;font:10px/1.3 ui-monospace,Menlo,monospace;color:#9ef3c0;background:rgba(0,0,0,.72);padding:3px 5px;border-radius:4px;white-space:pre;overflow:hidden';
  document.body.appendChild(hudEl);setInterval(()=>{if(hudEl.style.display==='none')return;try{const s=dev.state(),c=s.scene,b=s.battle;
    hudEl.textContent='DEV '+s.mode+(s.cx?' cx:'+s.cx:'')+' · '+(s.chId||'-')+' lv'+(s.lv||0)+(s.rn?' rn'+s.rn:'')+' f'+(s.flags||0)+' k'+((s.knows||[]).length)+
      (c?'\n'+c.kind+' '+(c.chId||'')+' pc'+c.pc+' '+(c.wait||c.op||'')+(c.who?' '+c.who:'')+' bg:'+c.bg:'')+
      (b?'\nbattle '+(b.id||'')+(b.boss?' boss':'')+' t'+b.t+' hp'+b.hp+'/'+b.max+(b.ended?(b.won?' WON':' LOST'):''):'')}catch(e){}},250)}
if(!/[?&]devhud=0\b/.test(location.search))mkHud();

ASC.dev=dev;
console.log('[dev] Measured dev mode on. Storage is sandboxed. ASC.dev.help() lists the commands.');
})();
