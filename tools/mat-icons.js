#!/usr/bin/env node
/* Writes the icon path data that src/js/materials.js uses (between its ICONS markers).
   Icons: game-icons.net (CC BY 3.0) via the Iconify copy of the set (npm @iconify-json/game-icons).
   Usage: npm pack @iconify-json/game-icons in an empty folder, untar it, then
          node tools/mat-icons.js <path to package/icons.json>
   It reads every icon name materials.js asks for (materials, kinds, places, plus compass and gems). */
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=path.join(__dirname,'..','src','js','materials.js');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const code=fs.readFileSync(src,'utf8');
const win={};vm.runInNewContext(code,{window:win,console});
const A=win.ASC.mats,want=new Set(['compass','gems','crystal-shine']);
for(const id in A.M)if(A.M[id].ic)want.add(A.M[id].ic);
for(const k in A.KINDS)want.add(A.KINDS[k].ic);for(const k in A.PLACES)want.add(A.PLACES[k].ic);
for(const k in A.LORDS)want.add(A.LORDS[k].tr[4]);
const out={},miss=[];
for(const n of [...want].sort()){const ic=j.icons[n];if(!ic){miss.push(n);continue}
  const ds=[...ic.body.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);if(!ds.length){miss.push(n);continue}
  if((ic.width||j.width||512)!==512||(ic.height||j.height||512)!==512)console.warn('not 512:',n);
  out[n]=ds.join(' ')}
const block='/*ICONS*/\n/* game-icons.net (CC BY 3.0), path data for a 512x512 view, written by tools/mat-icons.js */\nconst ICON='+JSON.stringify(out)+';\n/*ICONS-END*/';
fs.writeFileSync(src,code.replace(/\/\*ICONS\*\/[\s\S]*?\/\*ICONS-END\*\//,()=>block));
console.log(Object.keys(out).length+' icons written'+(miss.length?'; missing: '+miss.join(', '):''));
