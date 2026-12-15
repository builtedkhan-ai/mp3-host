
/* MEASURED — part a3: chapters 15–24 (Act III end, Act IV), Breakwater/after side jobs, pit circuit p3 "Unmasked". */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
  id:'a3',

  cast:{
    a3_dace:    {name:'Sgt. Wren Dace', title:'Ninth Section · Wardens', look:{hair:'#4a3020',hairStyle:'pony',skin:'#e0b48e',top:'#1e2c4a',top2:'#9aa6c0',pants:'#141c30',eye:'#5a6a4a',female:true,weapon:'none',weaponCol:'#d0d8ff'}},
    a3_hale:    {name:'Capt. Orrin Hale', title:'Registry Wardens · Papers: A', look:{hair:'#6a5a4a',hairStyle:'short',skin:'#d8b090',top:'#2a2a3a',top2:'#c0c4d0',pants:'#16161e',eye:'#6a7a8a',beard:true,cape:'#3a2a2a',weapon:'spear',weaponCol:'#e0e8ff'}},
    a3_pim:     {name:'Pim Larch', title:'Courier barge · Papers: E', look:{hair:'#c8a060',hairStyle:'hood',skin:'#f0d0b0',top:'#3a5a4a',top2:'#d8c890',pants:'#2a3028',eye:'#4a6a8a',weapon:'none',weaponCol:'#ffffff'}},
    a3_ottie:   {name:'Ottoline Brack', title:'Laundry, Canal Street', look:{hair:'#8a6a5a',hairStyle:'bun',skin:'#c8946a',top:'#5a6a7a',top2:'#e8e0d0',pants:'#3a3a40',eye:'#4a3a30',female:true}},
    a3_caller:  {name:'The Caller', title:'Tannery Pit', look:{hair:'#2a2a2a',hairStyle:'mohawk',skin:'#e8c8a8',top:'#6a2a2a',top2:'#e0b040',pants:'#2a1a1a',eye:'#3a3a3a',beard:true}},
    a3_pit_hask:{name:'Hask Dunmore', title:'Tanner · Papers: D', look:{hair:'#3a2a20',hairStyle:'bald',skin:'#a86a48',top:'#6a4a30',top2:'#c8a070',pants:'#3a2a20',eye:'#2a2a2a',beard:true,weapon:'fists',weaponCol:'#e0a060'}},
    a3_pit_liesl:{name:'Liesl Oakum', title:'Caulker · Papers: E', look:{hair:'#1a1a1a',hairStyle:'twin',skin:'#f0d8c0',top:'#2a4a5a',top2:'#e0e0d0',pants:'#1a2a30',eye:'#7ab0c0',female:true,weapon:'staff',weaponCol:'#9ff0e0'}},
    a3_pit_gant:{name:'Old Gant', title:'Lamplighter, retired · Papers: D', look:{hair:'#e8e8e8',hairStyle:'long',skin:'#d8b8a0',top:'#4a4030',top2:'#a08040',pants:'#2a2820',eye:'#8a8a7a',beard:true,weapon:'bow',weaponCol:'#ffd080'}},
    a3_mirror:  {name:'Unmeasured', title:'Below the waterline', look:{hair:'#6a6e78',hairStyle:'short',skin:'#d8d4d2',top:'#8a9098',top2:'#b8bcc0',pants:'#5a606a',eye:'#e8fbff',beard:false,horns:false,crown:false,glowEyes:true,weapon:'none',weaponCol:'#e8fbff'}}
  },

  bosses:{
    a3_gallow:   { name:'The Gallow Hound', title:'Seam at the wall foot', draw:'wolf', hp:3800, dmg:45, spd:150, r:34, s:2.4,
                   col:'#5a7a8a', bul:'#9fe0ff', pat:['chase','lunge','summon:wolf','lunge','ring','chase'] },
    a3_bell:     { name:'The Drowned Bell', title:'Inside the seam', draw:'golem', hp:4100, dmg:47, spd:50, r:42, s:2.8,
                   col:'#6a8a8a', bul:'#a8fff0', pat:['slam','ring','summon:wraith','spiral','slam','rain'] },
    a3_corin:    { lives:true, name:'Lt. Corin Vasse', title:'Sparring, by request', draw:'person', cast:'corin', hp:4240, dmg:48, spd:140, r:20, s:1.25,
                   col:'#1e2c4a', bul:'#fff1a8', pat:['lunge','fan','beam','lunge','teleport','ring'] },
    a3_hale_b:   { name:'Capt. Orrin Hale', title:'Registry Wardens', draw:'person', cast:'a3_hale', hp:4400, dmg:50, spd:120, r:20, s:1.2,
                   col:'#2a2a3a', bul:'#e0e8ff', pat:['chase','fan','summon:knight','beam','lunge','ring'] },
    a3_lock:     { name:'The Lock-Keeper', title:'Tenpenny Bridge', draw:'ogre', hp:4700, dmg:52, spd:80, r:38, s:2.6,
                   col:'#4a5a4a', bul:'#c8ff9a', pat:['chase','slam','summon:slime','rain','slam','ring'] },
    a3_canopy:   { name:'The Canopy', title:'Lantern Row market', draw:'spider', hp:5000, dmg:55, spd:110, r:40, s:2.9,
                   col:'#7a5a8a', bul:'#ffb8f0', pat:['fan','summon:spider','spiral','lunge','rain','ring'] },
    a3_penhallow:{ lives:true, name:'Commander Penhallow', title:'Papers: S · Keel', draw:'person', cast:'penhallow', hp:5600, dmg:58, spd:100, r:22, s:1.3,
                   col:'#1a1e2a', bul:'#8090ff', pat:['slam','ring','beam','summon:knight','spiral','slam','teleport'] },
    a3_crest:    { name:'The Crest', title:'The Undertow', draw:'drake', hp:7400, dmg:60, spd:120, r:46, s:3.5,
                   col:'#3a6a9a', bul:'#bff6ff', pat:['spiral','rain','lunge','summon:wraith','beam','ring','slam'] },
    a3_mirror_b: { lives:true, name:'Unmeasured', title:'Below the waterline', draw:'person', cast:'a3_mirror', hp:8200, dmg:64, spd:150, r:20, s:1.2,
                   col:'#b8c4cc', bul:'#e8fbff', pat:['fan','spiral','teleport','rain','beam','ring','fan','teleport','spiral','rain'] },
    a3_px_hask:  { name:'Hask Dunmore', title:'Tanner · Papers: D', draw:'person', cast:'a3_pit_hask', hp:4300, dmg:50, spd:120, r:22, s:1.3,
                   col:'#6a4a30', bul:'#e0a060', pat:['chase','slam','lunge','slam','ring'] },
    a3_px_liesl: { name:'Liesl Oakum', title:'Caulker · Papers: E', draw:'person', cast:'a3_pit_liesl', hp:4600, dmg:52, spd:140, r:20, s:1.1,
                   col:'#2a4a5a', bul:'#9ff0e0', pat:['fan','teleport','ring','spiral','teleport'] },
    a3_px_gant:  { name:'Old Gant', title:'Lamplighter, retired · Papers: D', draw:'person', cast:'a3_pit_gant', hp:4900, dmg:54, spd:90, r:20, s:1.2,
                   col:'#4a4030', bul:'#ffd080', pat:['rain','fan','beam','rain','summon:bat'] },
    a3_px_tally: { lives:true, name:'Isolde Thray', title:'The Tally, unmasked', draw:'person', cast:'isolde', hp:5600, dmg:58, spd:160, r:20, s:1.2,
                   col:'#2a2424', bul:'#ffcf70', pat:['teleport','fan','lunge','spiral','ring','teleport','rain'] }
  },

