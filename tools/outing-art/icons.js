#!/usr/bin/env node
/* Writes the game-icons.net path data (CC BY 3.0, the Iconify copy: npm @iconify-json/game-icons) that src/js/outings.js
   uses, between its OICONS markers. Usage: node tools/outing-art/icons.js <path to @iconify-json/game-icons/icons.json> */
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','..','src','js','outings.js');
const j=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const want=['compass','treasure-map','lantern-flame','campfire','mining','wood-axe','fishing-pole','gas-mask','snowflake-1','wave-crest','night-sky',
  'raining','big-wave','meal','hand','footsteps','pine-tree','cave-entrance','crab-claw','boar-tusks','stone-tablet','locked-chest','magnifying-glass',
  'sound-waves','knapsack','house','sun','cooking-pot','exit-door','hourglass','crystal-shine','sprout','ore','log','flatfish','gems','stone-pile',
  'moon-bats','fire','heart-plus','watchtower','oily-spiral','spiked-shell','stairs','arrow-flights'];
const out={},miss=[];
for(const n of want){const ic=j.icons[n];if(!ic){miss.push(n);continue}const ds=[...ic.body.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);if(!ds.length){miss.push(n);continue}out[n]=ds.join(' ')}
let t=fs.readFileSync(src,'utf8');const a=t.indexOf('/*OICONS*/'),b=t.indexOf('/*OICONS-END*/');
if(a<0||b<a)throw new Error('markers not found');
t=t.slice(0,a)+'/*OICONS*/'+JSON.stringify(out)+t.slice(b);fs.writeFileSync(src,t);
console.log(Object.keys(out).length,'icons',miss.length?'missing: '+miss.join(' '):'')
