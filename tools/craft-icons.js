#!/usr/bin/env node
/* Writes the icon path data that src/js/crafting.js uses (between its ICONS markers), like tools/mat-icons.js does for materials.js.
   Icons: game-icons.net (CC BY 3.0) via the Iconify copy of the set (npm @iconify-json/game-icons).
   Usage: npm pack @iconify-json/game-icons in an empty folder, untar it, then
          node tools/craft-icons.js <path to package/icons.json>
   It reads every icon crafting.js asks for (stations, recipes, bases, and ico('...')/icon('...') calls).
   Icons materials.js already has are skipped (crafting.js falls back to ASC.mats.icon). */
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=path.join(__dirname,'..','src','js','crafting.js'),msrc=path.join(__dirname,'..','src','js','materials.js');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const code=fs.readFileSync(src,'utf8');
const win={};vm.runInNewContext(code,{window:win,console,document:{getElementById:()=>null,querySelector:()=>null}});
const C=win.ASC.craft,want=new Set();
for(const k in C.STN)want.add(C.STN[k].ic);for(const r of C.REC)if(typeof r.ic==='string')want.add(r.ic);for(const k in C.CB)want.add(C.CB[k].ic);
for(const m of code.matchAll(/\b(?:ico|icon)\('([a-z0-9-]+)'/g))want.add(m[1]);
const mats=fs.readFileSync(msrc,'utf8'),have=new Set(Object.keys(JSON.parse(mats.match(/const ICON=(\{[\s\S]*?\});\n/)[1])));
const out={},miss=[];
for(const n of [...want].sort()){if(have.has(n))continue;const ic=j.icons[n];if(!ic){miss.push(n);continue}
  const ds=[...ic.body.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);if(!ds.length){miss.push(n);continue}
  if((ic.width||j.width||512)!==512||(ic.height||j.height||512)!==512)console.warn('not 512:',n);
  out[n]=ds.join(' ')}
const block='/*ICONS*/\n/* game-icons.net (CC BY 3.0), path data for a 512x512 view, written by tools/craft-icons.js */\nconst ICN='+JSON.stringify(out)+';\n/*ICONS-END*/';
fs.writeFileSync(src,code.replace(/\/\*ICONS\*\/[\s\S]*?\/\*ICONS-END\*\//,()=>block));
console.log(Object.keys(out).length+' icons written'+(miss.length?'; missing: '+miss.join(', '):''));
