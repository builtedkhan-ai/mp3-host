
/* MEASURED — story part a2: Act II "Below the Line" (c7–c12) and the start of Act III (c13–c14).
   Side jobs j_a2_*, pit circuit p2 (the Thursday League). Minor cast and bosses prefixed a2_. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
id:'a2',

cast:{
  a2_caller:  {name:'Absalom Rook', title:'Pit caller · Tannery', look:{hair:'#6a5a4a',hairStyle:'bald',skin:'#e0b48e',top:'#5a2a2a',top2:'#d8b070',pants:'#2a2420',eye:'#4a3a2a',beard:true,horns:false,crown:false,glowEyes:false,weapon:'none',weaponCol:'#ffffff'}},
  a2_sal:     {name:'Sal Finch', title:'Holds the money', look:{hair:'#c8b8a0',hairStyle:'bun',skin:'#d8a880',top:'#3a4a3a',top2:'#a89a70',pants:'#2a2a24',eye:'#6a5a3a',female:true,weapon:'none',weaponCol:'#ffffff'}},
  a2_kettle:  {name:'Dorrit Kettlewell', title:'Papers: D · Boiler licence', look:{hair:'#a04a2a',hairStyle:'bun',skin:'#f0c8a8',top:'#8a8a80',top2:'#e8e0d0',pants:'#4a4440',eye:'#3a5a6a',female:true,weapon:'staff',weaponCol:'#e8f4ff'}},
  a2_anselm:  {name:'Saint Anselm', title:'Rigger · Pier Six', look:{hair:'#1a1a1a',hairStyle:'mohawk',skin:'#6a4028',top:'#2a3a5a',top2:'#c0a060',pants:'#1e2430',eye:'#c09040',beard:true,weapon:'spear',weaponCol:'#c8c8d0'}},
  a2_lamp:    {name:'The Lamplighter', title:'Nobody knows', look:{hair:'#202020',hairStyle:'hood',skin:'#c8a080',top:'#1a1a22',top2:'#ffb040',pants:'#14141a',eye:'#ffcc60',glowEyes:true,female:true,weapon:'bow',weaponCol:'#ffcf70'}},
  a2_warden:  {name:'Sgt. Hollis', title:'Wardens · Saltgate', look:{hair:'#4a3a2a',hairStyle:'short',skin:'#d8b090',top:'#1e2c4a',top2:'#a0a8b8',pants:'#141c30',eye:'#4a5a6a',beard:true,weapon:'sword',weaponCol:'#d8e0f0'}},
  a2_clerk:   {name:'Mr. Penney', title:'Appointed advocate', look:{hair:'#b0a890',hairStyle:'short',skin:'#f0d4bc',top:'#4a4a52',top2:'#e0e0e8',pants:'#2a2a30',eye:'#6a6a7a',weapon:'none',weaponCol:'#ffffff'}},
  a2_mosse:   {name:'Tobiah Mosse', title:'Papers: E · Lamp-tender', look:{hair:'#d0d0c8',hairStyle:'short',skin:'#c89878',top:'#5a4a3a',top2:'#c0a050',pants:'#3a3028',eye:'#5a4a3a',beard:true,weapon:'none',weaponCol:'#ffd080'}},
  a2_driver:  {name:'Constable Ruddock', title:'Convoy escort', look:{hair:'#7a4a2a',hairStyle:'short',skin:'#e8c0a0',top:'#2a3040',top2:'#8a90a0',pants:'#1a1e28',eye:'#4a4a3a',weapon:'club',weaponCol:'#8a7a60'}}
},

bosses:{
  /* c7 — Isolde in the pit. Far stronger than him; the duel is canLose. */
  a2_tally:   { lives:true,name:'The Tally', title:'Thursday champion', draw:'person', cast:'isolde', hp:2300, dmg:30, spd:165, r:20, s:1.2,
               col:'#ffcf70', bul:'#ffd890', pat:['lunge','fan','teleport','lunge','spiral','teleport','ring']},
  /* c10 — what walked out of the fish end of the market */
  a2_porter:  {name:'The Porter', title:'Lantern Row Market', draw:'ogre', hp:2700, dmg:34, spd:70, r:40, s:2.6,
               col:'#8ab0a0', bul:'#c8f0e0', pat:['chase','slam','summon:goblin','fan','slam','rain']},
  /* c11 — the Registry's old calibration engine */
  a2_reference:{name:'Reference Mass No. 4', title:'Calibration range, sub-basement', draw:'golem', hp:2900, dmg:30, spd:55, r:36, s:2.4,
               col:'#b8b0a0', bul:'#e8e0c8', pat:['slam','beam','ring','chase','beam','slam']},
  /* c12 — Lieutenant Corin Vasse, sunline. A major fight. */
  a2_corin:   { lives:true,name:'Lt. Corin Vasse', title:'Sunline · Night watch', draw:'person', cast:'corin', hp:3500, dmg:40, spd:175, r:20, s:1.25,
               col:'#fff1a8', bul:'#fff6c8', pat:['lunge','beam','fan','lunge','teleport','beam','ring','spiral']},
  /* c13 — on the causeway to the wall */
  a2_tidewalker:{name:'The Tidewalker', title:'Causeway, low tide', draw:'wraith', hp:3360, dmg:41, spd:85, r:38, s:2.5,
               col:'#6ab0c8', bul:'#a8e8ff', pat:['chase','spiral','summon:wraith','rain','lunge','ring']},
  /* c14 — what the storm brought onto the Breakwater */
  a2_breaker: {name:'The Breaker', title:'Breakwater, Section Eleven', draw:'drake', hp:3600, dmg:43, spd:110, r:42, s:2.8,
               col:'#8ac8e8', bul:'#d0f0ff', pat:['rain','lunge','beam','summon:bat','spiral','slam','rain']},
  /* jobs */
  a2_cistern: {name:'The Cistern Lady', title:'Under the clinic', draw:'wraith', hp:2500, dmg:30, spd:80, r:32, s:2.2,
               col:'#7ac8b0', bul:'#b8f8e0', pat:['spiral','teleport','summon:slime','ring','chase']},
  a2_rimer:   {name:'The Rimer', title:'Coldwater Lane icehouse', draw:'golem', hp:3000, dmg:34, spd:60, r:36, s:2.4,
               col:'#c8e8ff', bul:'#e8f8ff', pat:['slam','ring','summon:spider','beam','slam','spiral']},
  /* pit circuit p2 — the Thursday League */
  a2_kettle_b:{name:'Kettle', title:'Thursday League · Round one', draw:'person', cast:'a2_kettle', hp:2100, dmg:27, spd:120, r:20, s:1.2,
               col:'#e8f4ff', bul:'#f0f8ff', pat:['ring','chase','spiral','slam','ring']},
  a2_anselm_b:{name:'Saint Anselm', title:'Thursday League · Round two', draw:'person', cast:'a2_anselm', hp:2400, dmg:30, spd:150, r:20, s:1.25,
               col:'#c8c8d0', bul:'#e0e0f0', pat:['lunge','fan','lunge','slam','beam']},
  a2_lamp_b:  {name:'The Lamplighter', title:'Thursday League · Round three', draw:'person', cast:'a2_lamp', hp:2650, dmg:32, spd:140, r:20, s:1.15,
               col:'#ffcf70', bul:'#ffe0a0', pat:['rain','teleport','beam','fan','rain','spiral']},
  a2_tally_b: { lives:true,name:'The Tally', title:'Thursday League · Final', draw:'person', cast:'isolde', hp:3100, dmg:36, spd:175, r:20, s:1.2,
               col:'#ffcf70', bul:'#ffd890', pat:['lunge','teleport','fan','spiral','lunge','ring','teleport','beam']}
},

