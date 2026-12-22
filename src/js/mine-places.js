/* mine-places.js: the mines, as data (Dec 22, 2026). mine.js builds and runs a mine from one entry of ASC.minePl.MINES,
   so a new mine or crater is a new entry here, not new code. Nothing in this file is story.
   MINES[id]:
     n, sub           name and one line for the map
     levels           how many levels down
     camp             a camp (fire, anvil, lift) stands at level 1 and every `camp` levels after it: 1, 4, 7, 10
     boss             id in LORDB, asleep on the last level
     oil              how many percent of lamp oil burn in a second
     themes [..]      each covers levels/themes.length levels in a row:
       k              art key: rock_<k>, floor_<k>, boulder_<k>0-2, rubble_<k>, stalag_<k>, chip_<k>
       n, hp          name; how much swing power one block of bare rock takes
       pool           null, 'water' (slows) or 'lava' (burns and glows)
       dark           how dark it is; tint: colour of the lamp-lit dust
       foes [[type, from, to, chance weight]]
       falls          chance per broken block that loose rock comes down (always shown first)
     ores [..]        one list per level: [[ore id, weight]..]. All 21 ores are in ORE below, so any mine can use any of them
   ORE[id]: tier = the pick that can break it (0 starter .. 6 deepglass), hp = swing power for one block of it. */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{};
const ORE={
  o_coal:{tier:0,hp:3},o_copper:{tier:0,hp:3.4},o_tin:{tier:0,hp:3.4},o_iron:{tier:1,hp:5},o_silver:{tier:2,hp:6},o_gold:{tier:2,hp:6},o_brass:{tier:2,hp:6.5},
  o_prism:{tier:3,hp:7},o_diamond:{tier:3,hp:9},o_cinder:{tier:3,hp:8.5},o_mythril:{tier:3,hp:9},o_zephyr:{tier:4,hp:9},o_rime:{tier:4,hp:10},o_bloom:{tier:4,hp:10},
  o_star:{tier:4,hp:11},o_adam:{tier:4,hp:13},o_storm:{tier:5,hp:13},o_drown:{tier:5,hp:13},o_deep:{tier:5,hp:15},o_heart:{tier:6,hp:18},o_unkept:{tier:6,hp:14}};
const CRYSTAL={o_prism:1,o_diamond:1,o_zephyr:1,o_rime:1,o_bloom:1,o_storm:1,o_deep:1,o_unkept:1};
/* what the camp's anvil makes: one ore, one pick (tier = the pick you get) */
const PICKUP=[null,{ore:'o_copper',n:20,coal:6},{ore:'o_iron',n:28,coal:10},{ore:'o_brass',n:30,coal:14},{ore:'o_mythril',n:34,coal:16},{ore:'o_adam',n:36,coal:20},{ore:'o_deep',n:40,coal:24}];
/* swing power and time by pick tier */
const POW=[1,1.45,2,2.6,3.4,4.4,5.8],SWT=[.5,.47,.45,.43,.41,.39,.36];
const FOES={
  m_ant:{hp:40,dmg:9,spd:135,r:15,xp:10,gold:2,ai:'lunge',s:1,draw:'spider',n:'Rock ant'},
  m_frost:{hp:62,dmg:12,spd:120,r:16,xp:15,gold:3,ai:'spider',s:1,draw:'spider',n:'Pale ant'},
  m_ember:{hp:78,dmg:15,spd:125,r:17,xp:19,gold:4,ai:'drake',s:1,draw:'spider',n:'Ember ant'},
  m_golem:{hp:175,dmg:20,spd:50,r:24,xp:28,gold:5,ai:'slammer',s:1,draw:'golem',n:'Stone golem'}};
const LORDB={groaner:{id:'m_groaner',name:'The Groaner',title:'It holds the mine up',draw:'golem',spd:78,r:50,s:1,col:'#8a7a62',bul:'#e0a050',pat:['chase','slam','rain','lunge','slam','summon:m_ant']}};
const MINES={
  deepcut:{n:'The Deepcut',sub:'An old mine under the hill. Dig through any wall, follow the ore, and see how deep you can get.',levels:12,camp:3,boss:'groaner',oil:.36,
    themes:[
      {k:'a',n:'The Old Cut',hp:1.7,pool:null,dark:.88,tint:'#e8c89a',foes:[['m_ant',1,2,1]],falls:0},
      {k:'b',n:'The Wet Galleries',hp:2.8,pool:'water',dark:.9,tint:'#a8d8c8',foes:[['m_ant',2,3,3],['m_golem',1,1,1]],falls:.02},
      {k:'c',n:'The Crystal Halls',hp:4,pool:'water',dark:.9,tint:'#b8d0f8',foes:[['m_frost',2,3,3],['m_golem',1,2,1]],falls:.03},
      {k:'d',n:'The Hot Seams',hp:5.4,pool:'lava',dark:.88,tint:'#ffb080',foes:[['m_ember',2,3,3],['m_golem',1,2,1]],falls:.045}],
    ores:[
      [['o_copper',6],['o_coal',4]],
      [['o_copper',5],['o_tin',3],['o_coal',3]],
      [['o_copper',3],['o_tin',3],['o_coal',3],['o_iron',3]],
      [['o_iron',6],['o_coal',3],['o_tin',2]],
      [['o_iron',5],['o_silver',3],['o_coal',2],['o_prism',1]],
      [['o_iron',4],['o_silver',3],['o_brass',3],['o_coal',2]],
      [['o_brass',5],['o_gold',3],['o_coal',2],['o_diamond',1]],
      [['o_gold',4],['o_brass',4],['o_diamond',2],['o_rime',1]],
      [['o_diamond',3],['o_mythril',4],['o_gold',3],['o_zephyr',1]],
      [['o_mythril',5],['o_cinder',4],['o_coal',2]],
      [['o_cinder',4],['o_mythril',3],['o_star',2],['o_adam',2]],
      [['o_adam',4],['o_cinder',3],['o_deep',1],['o_storm',1]]]}};
ASC.minePl={ORE,CRYSTAL,PICKUP,POW,SWT,FOES,LORDB,MINES};
/* credits (engine/08 reads ASC.credits) */
(ASC.credits=ASC.credits||[]).push(
  {t:'The mine: rocks, ores, carts and camp',d:'3D models rendered for this game: "Free mine assets pack" and "Simple 3D crystals" by rubberduck, "Mines and Cave Set" by loafbrr_1, "Stylized Low Poly Tools" by zisongbr (Ren\'s pickaxe), "Survival Kit" by Kenney. All CC0. Cracks: "Craking block" by Xavier4321 (CC0).',s:'opengameart.org/content/free-mine-assets-pack · /simple-3d-crystals-unwrapped-simple-texture · /mines-and-cave-set · /stylized-low-poly-tools · /survival-kit · /craking-block'},
  {t:'The mine: rock and floor pictures',d:'Textures by ambientCG and Poly Haven (CC0), from the zuujis-cc0 mirror.',s:'ambientcg.com · polyhaven.com'},
  {t:'The mine: ants and golems',d:'"Antlion", with its fire and ice ants, by Clint Bellanger (CC-BY 3.0). "Golem" by m7600 (CC-BY 3.0).',s:'opengameart.org/content/antlion · /golem-0'},
  {t:'The mine: sounds',d:'"Mining Pick" by spookymodem (CC-BY 3.0), "Breaking Rock" by themightyglider (CC0), "Rockbreaking" by Lamoot (CC-BY 3.0). Trimmed and levelled.',s:'opengameart.org/content/mining-pick · /breaking-rock · /rockbreaking'});
})();
