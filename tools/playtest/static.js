/* Measured story checker: loads the built game and checks every chapter, job and pit without playing them.
   usage: node tools/playtest/static.js [outFile]      (serve the repo on :8765 first, same setup as play.js)
   Checks: unknown speakers, unknown backgrounds (they silently fall back to the title art), unknown portraits,
   battles with unknown enemies / bosses / allies, bosses or enemies with no body to draw (they show as a dark
   smoke shape = "invisible"), body sheets that fail to load, bad text (undefined, NaN, {token}, double spaces),
   and chapters whose ids repeat. Art errors are switched on (ASC_ART_DEBUG) and listed too. */
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const fs=require('fs');const OUTF=process.argv[2]||'/tmp/static.txt';
(async()=>{const opt={};if(process.env.PW_CHROMIUM){opt.executablePath=process.env.PW_CHROMIUM;opt.args=(process.env.PW_ARGS||'--no-sandbox').split(' ')}
 const b=await pw.chromium.launch(opt);const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 await ctx.addInitScript(()=>{window.ASC_ART_DEBUG=1});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 await p.goto((process.env.URL||'http://localhost:8765/en/')+'?cx=off');await new Promise(r=>setTimeout(r,3000));
 const res=await p.evaluate(async()=>{const D=ASC.dbg,E=ASC.eng,A=ASC.art,BG=A._.BG,out=[];const SP=new Set(['nar','think','log','crowd','me','sys','all','both','many','voice','radio','sign','note']);
   const CAST=D.CAST,BOSS=D.BOSS,EN=E.EN||{},SPR=ASC.SPR||{},ENB=ASC.ENB||{},CASTB=ASC.CASTB||{},BOSSB=ASC.BOSSB||{};
   const urls=new Map();const want=(u,why)=>{if(u&&!urls.has(u))urls.set(u,why)};
   const enBody=t=>{const d=EN[t]||{};if(ENB[t]){want(ENB[t].u,'enemy '+t);return 'enb'}const k='en_'+(d.draw||t);if(CASTB[k]){want(CASTB[k].u,'enemy '+t);return 'castb'}if(SPR['e_'+(d.draw||t)])return 'spr';return null};
   const bossBody=id=>{const d=BOSS[id];if(!d)return null;if(d.draw==='person'){const c=d.cast;if(CASTB[c]){want(CASTB[c].u,'boss '+id);return 'castb'}if(c==='me'&&ASC.REN)return 'ren';return SPR[c]?'spr':null}  // cast 'me' uses Ren's own body (engine/15 cbGet)
     const k=d.bid||id;if(BOSSB[k]){want(BOSSB[k].u,'boss '+id);return 'bossb'}return null};
   const bad=s=>/undefined|NaN|\{(?!N\}|RK\})\w*\}|\bnull\b|  \S/.test(s||'');  // {N} and {RK} are filled by fillNconst seen=new Map();const noBody=new Set();
   const walk=(kind,o)=>{const ops=D.compile(o.steps||[]);const id=kind+':'+(o.id||'?');
     if(seen.has(id))out.push(['DUPID',id]);seen.set(id,1);
     if(bad(o.title)||bad(o.blurb))out.push(['BADTEXT',id,'title/blurb',(o.title||'')+' / '+(o.blurb||'')]);
     ops.forEach((op,pc)=>{
       if(op.op==='line'){if(!SP.has(op.who)&&!CAST[op.who])out.push(['SPEAKER',id,pc,op.who]);if(bad(op.text))out.push(['BADTEXT',id,pc,op.text.slice(0,90)])}
       if(op.op==='stage'){if(op.bg&&!BG.hasOwnProperty(op.bg))out.push(['BG',id,pc,op.bg]);for(const s of['L','R'])if(op[s]&&!CAST[op[s]]&&op[s]!=='crowd')out.push(['PORTRAIT',id,pc,op[s]])}
       if(op.op==='choice')for(const c of op.opts)if(bad(c.t)||bad(c.note))out.push(['BADTEXT',id,pc,'choice '+c.t]);
       if(op.op==='card'&&bad(op.t))out.push(['BADTEXT',id,pc,'card '+op.t]);
       if(op.op==='battle'){const q=op.cfg||{};
         for(const w of (q.waves||[]))for(const x of (w||[])){const t=Array.isArray(x)?x[0]:x;if(!EN[t])out.push(['ENEMY',id,pc,t]);else if(!enBody(t))noBody.add('enemy '+t)}
         if(q.boss){if(!BOSS[q.boss])out.push(['BOSS',id,pc,q.boss]);else if(!bossBody(q.boss)){out.push(['NOBODY',id,pc,'boss '+q.boss+' draw='+BOSS[q.boss].draw+' bid='+(BOSS[q.boss].bid||'')]);noBody.add('boss '+q.boss)}}
         for(const k of['ally','protect'])if(q[k]&&!CAST[q[k]])out.push(['CAST',id,pc,k+' '+q[k]])}})};
   D.CHAP.forEach(c=>walk('ch',c));(D.JOBS||[]).forEach(j=>walk('job',j));(D.PITS||[]).forEach(p=>walk('pit',p));
   // every boss in the table, used or not
   for(const id in BOSS)if(!bossBody(id))out.push(['NOBODY-TABLE','boss',id,'draw='+BOSS[id].draw]);
   // fetch every body sheet once
   const fails=[];await Promise.all([...urls].map(async([u,why])=>{try{const r=await fetch(u,{method:'HEAD'});if(!r.ok)fails.push(['SHEET404',why,u,r.status])}catch(e){fails.push(['SHEETERR',why,u,e.message])}}));
   return {out:out.concat(fails),n:{ch:D.CHAP.length,jobs:(D.JOBS||[]).length,pits:(D.PITS||[]).length,boss:Object.keys(BOSS).length,sheets:urls.size}}});
 const lines=[`checked ${JSON.stringify(res.n)}`,...res.out.map(x=>x.join(' | ')),...[...new Set(errs)].map(e=>'ERR '+e)];
 fs.writeFileSync(OUTF,lines.join('\n'));console.log(lines.slice(0,80).join('\n'));if(lines.length>80)console.log('... '+(lines.length-80)+' more in '+OUTF);
 await b.close()})().catch(e=>{console.log('FATAL',e.message.slice(0,300));process.exit(1)});
