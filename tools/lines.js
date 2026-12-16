#!/usr/bin/env node
/* Dialogue finder for helpers. Reads src/ directly (no build, no browser) and lists or searches every line of
   dialogue with its speaker, chapter, pc (program counter) and the conditions that gate it. Docs: tools/README.md.

     node tools/lines.js find <words | /regex/flags> [--who id] [--ch c49|49|101-120] [--src chapter|job|pit|table] [--limit N] [--json]
     node tools/lines.js chapter c49            every line, choice and battle in one chapter, in order, with pc
     node tools/lines.js flag <name>            where a story flag is set, added, checked or needed
     node tools/lines.js who [query]            cast ids and names (find a speaker's id)
     node tools/lines.js tables [name]          the engine/world talk tables (barks, NPC asks, mark questions, street events...)
     node tools/lines.js stats                  counts
     node tools/lines.js check                  prove the pc numbers match the engine's real compile()

   Every story hit prints a jump you can paste into a dev-mode browser (?dev=1): ASC.dev.go('c49',120).
   Story scripts come from the script tags in src/index.html (so new story files are picked up by themselves). */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..'),SRC=path.join(ROOT,'src');
const LINES=require(path.join(SRC,'js/dev.js'));

/* ---------- load story data the way the page does ---------- */
function readJs(rel){const f=path.join(SRC,rel);if(rel.endsWith('/'))return fs.readdirSync(f).filter(n=>n.endsWith('.js')).sort().map(n=>fs.readFileSync(path.join(f,n),'utf8')).join('');return fs.readFileSync(f,'utf8')}
function loadStory(){
  const html=fs.readFileSync(path.join(SRC,'index.html'),'utf8');
  const files=[...html.matchAll(/<script data-inline src="(js\/story\/[^"]+)"><\/script>/g)].map(m=>m[1]);
  const ctx={console};ctx.window=ctx;vm.createContext(ctx);
  for(const f of files){try{vm.runInContext(readJs(f),ctx,{filename:f})}catch(e){console.error('could not load '+f+': '+e.message)}}
  const A=ctx.ASC||{};
  /* same as engine/01-setup-save-ui.js */
  const PARTS=(A.parts||[]).slice().sort((a,b)=>String(a.id).localeCompare(String(b.id)));
  const CAST=Object.assign({},(A.core||{}).cast),BOSS={},CHAP=[],JOBS=[],PITS=[];
  for(const pt of PARTS){Object.assign(CAST,pt.cast||{});Object.assign(BOSS,pt.bosses||{});(pt.chapters||[]).forEach(c=>CHAP.push(c));(pt.jobs||[]).forEach(j=>{j._part=pt.id;JOBS.push(j)});(pt.pits||[]).forEach(p=>{p._part=pt.id;PITS.push(p)})}
  const chNum=c=>parseInt(String(c&&c.id).replace(/\D/g,''),10)||0;CHAP.sort((a,b)=>chNum(a)-chNum(b));
  const EXTRA=new Set();
  for(const x of (A.extra||[])){const c=CHAP.find(c=>c.id===x.ch);if(!c||!Array.isArray(c.steps))continue;const st=c.steps;
    const body=[{push:1}].concat(x.steps,[{pop:1}]);x.steps.forEach(s=>EXTRA.add(s));let i;
    if(x.after==='end'){i=st.length;while(i>0&&Array.isArray(st[i-1])&&st[i-1][0]==='log')i--}
    else if(x.after==='start'){i=0;while(i<st.length&&!Array.isArray(st[i])&&!st[i].battle&&!st[i].choice)i++}
    else{i=st.findIndex(s=>s&&s.battle&&s.battle.id===x.after);if(i<0)continue;i++}
    st.splice(i,0,...body)}
  JOBS.sort((a,b)=>(a.req||0)-(b.req||0));PITS.sort((a,b)=>(a.req||0)-(b.req||0));
  return {CAST,BOSS,CHAP,JOBS,PITS,files};
}

/* ---------- pull a literal table (const NAME=...) out of an engine file ---------- */
function literal(src,name){
  const m=new RegExp('(?:\\bconst\\s+|,\\s*)'+name+'\\s*=(?!=)').exec(src);if(!m)return undefined;
  let i=m.index+m[0].length;while(/\s/.test(src[i]))i++;const st=i,open=src[i];if(open!=='{'&&open!=='[')return undefined;
  let depth=0;for(;i<src.length;i++){const ch=src[i];
    if(ch==='"'||ch==="'"||ch==='`'){const q=ch;i++;while(i<src.length&&src[i]!==q){if(src[i]==='\\')i++;i++}continue}
    if(ch==='/'&&src[i+1]==='*'){i=src.indexOf('*/',i+2)+1;continue}
    if(ch==='/'&&src[i+1]==='/'){i=src.indexOf('\n',i);continue}
    if(ch==='{'||ch==='['||ch==='(')depth++;else if(ch==='}'||ch===']'||ch===')'){depth--;if(!depth){i++;break}}}
  try{return vm.runInNewContext('('+src.slice(st,i)+')',{})}catch(e){return undefined}
}
const ENG=()=>fs.readdirSync(path.join(SRC,'js/engine')).filter(n=>n.endsWith('.js')).sort().map(n=>fs.readFileSync(path.join(SRC,'js/engine',n),'utf8')).join('');
/* askSteps, rebuilt from the engine's ASK tables (same as engine/07-reactions.js) */
function makeAsk(eng){const ASK=literal(eng,'ASK')||{},ASKK=literal(eng,'ASKK')||[];
  return w=>{const L=(ASK[w]||{}),out=[];let tail=out;for(const k of ASKK){const lines=L[k]||(ASK._&&ASK._[k]||[]).map(x=>[x[0]==='W'?w:x[0],x[1]]);if(!lines.length)continue;const node={if:'ask_'+w+'_'+k,then:lines,else:[]};tail.push(node);tail=node.else}return out}}

/* talk tables outside the story scripts: [file, const name, what it is / when it shows] */
const TABLES=[
  ['js/engine/','ASK','after a fight, a watcher asks about the move they saw most (flag ask_<who>_<move>; story step {ask:who})'],
  ['js/engine/','DYN','in battle, whoever is with Ren reacts to a skill: first = first sight (flag dynS), lo/mid/hi = by power'],
  ['js/engine/','DYNP','per-person first-sight battle reactions (override DYN.first)'],
  ['js/engine/','BKX','knack text and battle/hub barks (f = in fights, h = at the hub after good loot)'],
  ['js/engine/','MK','home NPC mark: where the mark shows, what each home person says when they notice (see.<kit>.<who>)'],
  ['js/engine/','MKA','home NPC mark: Ren\'s truth / lie / dodge answers per kit'],
  ['js/engine/','MKR','home NPC mark: each person\'s reply to truth / lie / dodge'],
  ['js/engine/','ADX','adaptive difficulty notes and the fast/slow lines after jobs'],
  ['js/world.js','REN','Ren\'s own short barks (level up, loot, boss, low health)'],
  ['js/world.js','EV','street events on Lantern Row between chapters (o = options)'],
  ['js/world.js','CREW','crew / companions'],
  ['js/world.js','PEOPLE','Journal: people'],
  ['js/world.js','LORE','Journal: lore'],
  ['js/world.js','TOWN','Lantern Row town growth notes'],
  ['js/recap.js','ACT','"story so far" recap, one line per act (SPOILERS)'],
  ['js/recap.js','CH','"story so far" recap, one line per chapter (SPOILERS)'],
];
function tableLines(only){const eng=ENG(),out=[];
  for(const [f,name,note] of TABLES){if(only&&name.toLowerCase()!==String(only).toLowerCase())continue;
    const src=f==='js/engine/'?eng:fs.readFileSync(path.join(SRC,f),'utf8'),val=literal(src,name);
    if(val===undefined){out.push({src:'table',id:name,file:f,note,who:'',text:'(could not read this table)',key:''});continue}
    const rec=(v,key)=>{if(typeof v==='string'){if(/\s/.test(v)&&v.length>3)out.push({src:'table',id:name,file:f,note,key,who:'',text:v});return}
      if(Array.isArray(v)&&v.length>=2&&typeof v[0]==='string'&&typeof v[1]==='string'&&!/\s/.test(v[0])&&/\s/.test(v[1])){out.push({src:'table',id:name,file:f,note,key,who:v[0],text:v[1]});v.slice(2).forEach((x,i)=>rec(x,key+'.'+(i+2)));return}
      if(v&&typeof v==='object')for(const k in v)rec(v[k],key?key+'.'+k:k)};
    rec(val,'')}
  return out}

/* ---------- output ---------- */
const args=process.argv.slice(2),cmd=args.shift()||'help';
const opt=(k,d)=>{const i=args.indexOf('--'+k);if(i<0)return d;const v=args[i+1];args.splice(i,2);return v};
const flagOpt=k=>{const i=args.indexOf('--'+k);if(i<0)return false;args.splice(i,1);return true};
const JSONOUT=flagOpt('json'),WHO=opt('who'),CHQ=opt('ch'),SRCQ=opt('src'),LIMIT=+opt('limit',200);
const where=e=>e.src==='chapter'?e.id+(e.act?' (act '+e.act+')':''):e.src==='table'?'table '+e.id+(e.key?'.'+e.key:''):e.src+' '+e.id+(e.part?' '+e.part:'');
const jump=e=>e.src==='chapter'?"  ASC.dev.go('"+e.id+"',"+e.pc+")":e.src==='job'?"  ASC.dev.job('"+e.id+"')":e.src==='pit'?"  ASC.dev.pit('"+e.id+"')":'';
function chRange(q,CHAP){if(!q)return null;const id=x=>{x=String(x);return /^\d+$/.test(x)?+x:parseInt(x.replace(/\D/g,''),10)};const m=String(q).split('-');const a=id(m[0]),b=m[1]?id(m[1]):a;return c=>{const n=parseInt(String(c).replace(/\D/g,''),10);return n>=a&&n<=b}}
function print(list){if(JSONOUT){console.log(JSON.stringify(list.slice(0,LIMIT),null,1));return}
  for(const e of list.slice(0,LIMIT)){const w=LINES.condsTxt(e.conds);
    console.log(where(e)+(e.pc!=null?' pc'+e.pc:'')+(e.type&&e.type!=='line'?' ['+e.type+']':'')+(w?'  WHEN '+w:'')+jump(e)+'\n   '+(e.who?e.who+': ':'')+e.text)}
  if(list.length>LIMIT)console.log('... '+(list.length-LIMIT)+' more (use --limit N)');
  console.log(list.length+' found')}

const D=loadStory(),ask=makeAsk(ENG());
if(cmd==='find'||cmd==='search'){
  const q=args.join(' ');let re=null;
  if(q){const m=q.match(/^\/(.+)\/([a-z]*)$/);re=m?new RegExp(m[1],m[2]||'i'):new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i')}
  const inCh=chRange(CHQ,D.CHAP);
  let list=[];
  if(SRCQ!=='table')list=LINES.all(D.CHAP,D.JOBS,D.PITS,ask);
  if((!SRCQ||SRCQ==='table')&&!CHQ)list=list.concat(tableLines());
  list=list.filter(e=>(!re||re.test(e.text)||(e.cap&&re.test(e.cap)))&&(!WHO||e.who===WHO)&&(!SRCQ||e.src===SRCQ)&&(!inCh||(e.src==='chapter'&&inCh(e.id))));
  print(list);
}else if(cmd==='chapter'||cmd==='ch'){
  const q=args[0]||'';const c=D.CHAP.find(c=>c.id===q)||D.CHAP[(/^\d+$/.test(q)?+q:0)-1];if(!c){console.log('no chapter '+q);process.exit(1)}
  console.log(c.id+' · act '+(c.act||'?')+' · level '+(c.req||1)+'  (title and blurb left out: may hold spoilers; use --json for all)');
  const out=[];LINES.walk(c.steps,e=>out.push(e),ask);
  if(JSONOUT){console.log(JSON.stringify(out,null,1));process.exit(0)}
  for(const e of out){const w=LINES.condsTxt(e.conds),pre='pc'+String(e.pc).padStart(4)+(w?'  WHEN '+w:'')+'\n     ';
    if(e.type==='line'||e.type==='card'||e.type==='panel')console.log(pre+(e.type!=='line'?'['+e.type+'] ':'')+e.who+': '+e.text);
    else if(e.type==='choice')console.log(pre+'[choice] '+e.opts.map((o,i)=>i+') '+o.t+(o.need?' [needs '+o.need+']':'')).join('   '));
    else if(e.type==='battle')console.log(pre+'[battle] id='+(e.cfg.id||'-')+(e.cfg.boss?' boss='+e.cfg.boss:'')+(e.cfg.mission?' mission='+e.cfg.mission:''));
    else if(e.type==='if')console.log(pre+'[if '+e.cond+']');
    else if(e.type==='set'||e.type==='add')console.log(pre+'['+e.type+(e.onPick?' on pick':'')+'] '+JSON.stringify(e.v));
    else if(e.type==='knows')console.log(pre+'[knows] '+e.id);
    else if(e.type==='cine'||e.type==='gift'||e.type==='growth')console.log(pre+'['+e.type+'] '+(e.k||''));}
  console.log("jump: ASC.dev.go('"+c.id+"',<pc>)");
}else if(cmd==='flag'){
  const name=args[0];if(!name){console.log('usage: lines.js flag <name>');process.exit(1)}
  const list=LINES.flagUses(D.CHAP,D.JOBS,D.PITS,ask,name);
  if(JSONOUT)console.log(JSON.stringify(list,null,1));
  else{for(const e of list)console.log(where(e)+' pc'+e.pc+'  '+e.use+(e.val!==undefined?' = '+JSON.stringify(e.val):'')+(e.cond?' ('+e.cond+')':'')+(e.t?' choice "'+e.t+'"':'')+(e.conds&&e.conds.length?'  WHEN '+LINES.condsTxt(e.conds):'')+jump(e));
    const eng=ENG()+fs.readFileSync(path.join(SRC,'js/world.js'),'utf8');const n=(eng.match(new RegExp('\\b'+name.replace(/[^\w]/g,'')+'\\b','g'))||[]).length;
    console.log(list.length+' uses in story scripts'+(n?'; the name also appears '+n+'x in engine/world code (grep src/js for it)':''))}
}else if(cmd==='who'||cmd==='cast'){
  const q=(args.join(' ')||'').toLowerCase();
  for(const id in D.CAST){const c=D.CAST[id];const s=id+'  '+(c.name||'');if(!q||s.toLowerCase().includes(q))console.log(s)}
  console.log('special speakers: nar (narration), think (thoughts), log (notebook), crowd, me (Ren), card (title card), panel (comic caption)');
}else if(cmd==='tables'){
  const list=tableLines(args[0]);if(JSONOUT){console.log(JSON.stringify(list,null,1));process.exit(0)}
  if(!args[0]){const by={};for(const e of list)(by[e.id]=by[e.id]||{n:0,note:e.note,file:e.file}).n++;for(const k in by)console.log(k.padEnd(7)+String(by[k].n).padStart(5)+'  '+by[k].file+'  '+by[k].note);console.log('show one: node tools/lines.js tables ASK');}
  else print(list);
}else if(cmd==='stats'){
  const all=LINES.all(D.CHAP,D.JOBS,D.PITS,ask),by={};for(const e of all)by[e.src]=(by[e.src]||0)+1;
  console.log('story files: '+D.files.length+', chapters: '+D.CHAP.length+' ('+(D.CHAP[0]||{}).id+' to '+(D.CHAP[D.CHAP.length-1]||{}).id+'), jobs: '+D.JOBS.length+', pits: '+D.PITS.length+', cast: '+Object.keys(D.CAST).length);
  console.log('lines: '+all.length+' '+JSON.stringify(by)+', table lines: '+tableLines().length);
}else if(cmd==='check'){
  /* run the engine's own compile() (taken from engine/09) and compare every line's pc */
  const src=fs.readFileSync(path.join(SRC,'js/engine/09-script-scenes-cine.js'),'utf8');
  const a=src.indexOf('function compile(steps){');let i=src.indexOf('{',a),d=0;for(;i<src.length;i++){if(src[i]==='{')d++;else if(src[i]==='}'){d--;if(!d){i++;break}}}
  const compile=vm.runInNewContext('const progCache=new WeakMap();'+src.slice(a,i)+';compile',{askSteps:ask,WeakMap});
  let bad=0,n=0;
  for(const s of LINES.scripts(D.CHAP,D.JOBS,D.PITS)){const prog=compile(s.steps);
    const total=LINES.walk(s.steps,e=>{if(e.type!=='line')return;n++;const op=prog[e.pc];if(!op||op.op!=='line'||op.text!==(e.text||'')){bad++;if(bad<10)console.log('MISMATCH '+where(s)+' pc'+e.pc)}},ask);
    if(total!==prog.length){bad++;if(bad<10)console.log('LENGTH '+where(s)+' walker '+total+' vs compile '+prog.length)}}
  console.log(bad?bad+' problems: update LINES.walk in src/js/dev.js to match compile()':'ok: '+n+' lines, every pc matches compile()');process.exit(bad?1:0);
}else{
  console.log(fs.readFileSync(__filename,'utf8').split('\n').slice(1,16).join('\n').replace(/^\/\*|\*\/|^   /gm,''));
}
