#!/usr/bin/env node
/* Writes the icon path data that src/js/home.js uses (between its ICONS markers), like tools/craft-icons.js does.
   Icons: game-icons.net (CC BY 3.0) via the Iconify copy of the set (npm @iconify-json/game-icons).
   Usage: npm pack @iconify-json/game-icons in an empty folder, untar it, then
          node tools/home-icons.js <path to package/icons.json> */
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','src','js','home.js');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const code=fs.readFileSync(src,'utf8');
const WANT=['house','seedling','envelope','sailboat','stone-bridge','plant-seed','raining','wave-crest','coins','round-potion','scroll-unfurled',
  'asian-lantern','water-drop','wooden-sign','wheelbarrow','fish-smoking','open-chest','coal-pile','mine-wagon','old-lantern','shop','fishing','cooking-pot'];
const out={},miss=[];
for(const n of WANT.sort()){const ic=j.icons[n];if(!ic){miss.push(n);continue}
  const ds=[...ic.body.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);if(!ds.length){miss.push(n);continue}
  if((ic.width||j.width||512)!==512||(ic.height||j.height||512)!==512)console.warn('not 512:',n);
  out[n]=ds.join(' ')}
const block='/*ICONS*/\n/* game-icons.net (CC BY 3.0), path data for a 512x512 view, written by tools/home-icons.js */\nconst ICN='+JSON.stringify(out)+';\n/*ICONS-END*/';
fs.writeFileSync(src,code.replace(/\/\*ICONS\*\/[\s\S]*?\/\*ICONS-END\*\//,()=>block));
console.log(Object.keys(out).length+' icons written'+(miss.length?'; missing: '+miss.join(', '):''));
