
/* MEASURED — loot. Every monster type has its own loot table; bosses add a trophy.
   Six rarities. Eight gear slots, ARPG style: focus, coat, hood, gloves, boots, two rings, amulet.
   Each slot rolls its own kinds of bonus. Loot boxes ("caches") drop from monsters; the market sells up to rare, sometimes epic.
   Items roll bonus stats; materials sell or temper (upgrade) gear from the same monster.
   Engine API: ASC.loot = {RAR, drops(enemy, tier, isBoss, bossName), bonus(P), stats(item), name(item), sell(item), matInfo, temperCost(item)} */
(function () {
  'use strict';
  var A = window.ASC = window.ASC || {};
  var RAR = [
    { id: 'common', name: 'Common', col: '#c8c4bc', mul: 1, w: 520 },
    { id: 'uncommon', name: 'Uncommon', col: '#7ad66e', mul: 1.2, w: 280 },
    { id: 'rare', name: 'Rare', col: '#5aa8ff', mul: 1.45, w: 130 },
    { id: 'epic', name: 'Epic', col: '#b67aff', mul: 1.75, w: 42 },
    { id: 'legendary', name: 'Legendary', col: '#ffa63a', mul: 2.15, w: 11 },
    { id: 'mythical', name: 'Mythical', col: '#ff4f7b', mul: 2.7, w: 1 }
  ];
  // bonus stats an item can roll (value per roll, before rarity)
  var AFF = {
    crit: { n: 'crit chance', u: '%', v: 1.6 },
    cdr: { n: 'faster skills', u: '%', v: 2.2 },
    gold: { n: 'more coin', u: '%', v: 5 },
    xp: { n: 'more XP', u: '%', v: 4 },
    regen: { n: 'health per second', u: '', v: .6 },
    boss: { n: 'damage to bosses', u: '%', v: 4 },
    dmg: { n: 'damage', u: '%', v: 3 },
    armor: { n: 'less damage taken', u: '%', v: 2 },
    mhp: { n: 'max health', u: '%', v: 3 },
    atkf: { n: 'attack', u: '', v: 2, to: 'atk' },
    hpf: { n: 'health', u: '', v: 11, to: 'hp' },
    leech: { n: 'of damage healed', u: '%', v: .7 },
    luck: { n: 'better loot', u: '%', v: 4 },
    // knack-themed bonuses (Loot 2.0)
    knk: { n: 'knack damage', u: '%', v: 4 },
    kcd: { n: 'faster knack', u: '%', v: 2.5 },
    crd: { n: 'crit damage', u: '%', v: 6 },
    mvs: { n: 'move speed', u: '%', v: 2 },
    cls: { n: 'damage to close enemies', u: '%', v: 3.5 },
    eli: { n: 'damage to elites', u: '%', v: 5 },
    shld: { n: 'of max health as a shield per kill', u: '%', v: .4 },
    ovr: { n: 'damage at full health', u: '%', v: 5 },
    kl: { n: 'to your knack level', u: '', v: 1, int: 1 }
  };
  // bonus tiers (PoE style). Higher item level unlocks the better tiers. ★ greater bonus = x1.5 (D4 style)
  var TM = [1, .7, 1, 1.3, 1.6], TIERW = [0, 30, 45, 20, 5];
  function rollTier(lv) { return pickW([0, TIERW[1], TIERW[2], lv >= 5 ? TIERW[3] : 0, lv >= 9 ? TIERW[4] : 0]); }
  // which bonuses each slot can roll, its main stat, and how many extra bonuses it gets
  var SLOT = {
    focus: { aff: ['crit', 'dmg', 'boss', 'cdr', 'leech', 'knk', 'crd', 'eli', 'ovr'], main: 'atk', base: 1, per: 1.2, extra: 0 },
    gloves: { aff: ['crit', 'dmg', 'cdr', 'boss', 'atkf', 'leech', 'crd', 'knk', 'cls', 'eli'], main: 'atk', base: .5, per: .5, extra: 0 },
    coat: { aff: ['armor', 'mhp', 'regen', 'hpf', 'shld', 'cls'], main: 'hp', base: 8, per: 8, extra: 0 },
    hood: { aff: ['cdr', 'xp', 'armor', 'mhp', 'hpf', 'luck', 'kcd', 'knk'], main: 'hp', base: 4, per: 4, extra: 0 },
    boots: { aff: ['regen', 'armor', 'gold', 'xp', 'hpf', 'luck', 'mvs', 'shld'], main: 'hp', base: 3, per: 3, extra: 0 },
    ring: { aff: ['crit', 'dmg', 'cdr', 'gold', 'xp', 'boss', 'regen', 'mhp', 'atkf', 'hpf', 'leech', 'luck', 'crd', 'knk', 'kcd', 'eli', 'ovr', 'cls'], extra: 1 },
    amulet: { aff: ['crit', 'dmg', 'cdr', 'gold', 'xp', 'boss', 'regen', 'mhp', 'armor', 'atkf', 'hpf', 'leech', 'luck', 'knk', 'kcd', 'crd', 'mvs', 'eli', 'shld', 'ovr'], extra: 2 }
  };
  var EQS = ['focus', 'gloves', 'coat', 'hood', 'boots', 'ring1', 'ring2', 'amulet'];
  var slotOf = function (eqSlot) { return eqSlot === 'ring1' || eqSlot === 'ring2' ? 'ring' : eqSlot; };
  // Mythical items carry one special ability (ARPG-style procs). Effects live in the engine.
  var ABIL = {
    chain: { n: 'Arc', d: '15% of hits leap to 2 more enemies for half damage.' },
    nova: { n: 'Burst', d: 'Kills have a 30% chance to explode, hitting everything nearby.' },
    phoenix: { n: 'Second Wind', d: 'Once per fight, instead of falling you stand back up with half your health.' },
    ward: { n: 'Last Ward', d: 'Dropping below 30% health makes you untouchable for 3 seconds. Every 20 seconds.' },
    thorns: { n: 'Barbs', d: 'Enemies that hit you take 80% of the damage back.' },
    execute: { n: 'Finisher', d: 'Hits on enemies under 20% health deal triple damage.' },
    frenzy: { n: 'Momentum', d: 'Each kill gives +6% damage for 4 seconds. Stacks 10 times.' },
    vamp: { n: 'Harvest', d: 'Each kill heals 4% of your max health.' },
    midas: { n: 'Golden Touch', d: 'Kills drop 50% more coin and caches twice as often.' },
    still: { n: 'Stillness', d: 'Critical hits have a 15% chance to slow time for a moment.' }
  };
  var ABK = Object.keys(ABIL);
  /*RELIC*/
  // Relics: every Mythical item is one of these. Each has a signature power that changes how a fight plays. Effects live in the engine.
  var RELIC = {
    wake: { n: "Tidewalker's Wake", s: 'boots', d: 'Where you walk, the ground stays charged for 2 seconds. Enemies standing in it are slowed and shocked.', l: 'The canal men wore boots like these. The water never let go of them.' },
    teth: { n: "The Lamplighter's Tether", s: 'focus', d: 'Your basic attack becomes a steady beam that locks onto one enemy and jumps to a second. The longer it holds the same target, the harder it burns, up to 2.5 times.', l: 'Made to light a whole street from one ladder.' },
    brk: { n: 'Breakwater Plate', s: 'coat', d: 'Every 6 seconds, if enemies are close, you slam the ground. Everything nearby is thrown back and stunned. Getting hit charges it faster.', l: 'Built for the sea wall. It still expects a wave.' },
    choir: { n: 'Lantern Choir', s: 'amulet', d: 'Three small lanterns circle you and burn whatever they touch. Each kill lights another for 5 seconds, up to six.', l: 'Each lantern was lit for someone who did not come home.' },
    anch: { n: 'Undertow Anchor', s: 'ring', d: 'Every 8 seconds, a whirlpool opens under the biggest crowd and drags them in. Then the water drops and crushes everything inside.', l: 'Small enough to wear. Heavy enough to sink a barge.' },
    crown: { n: 'Stormglass Crown', s: 'hood', d: 'Every third skill you use calls lightning straight down onto up to five enemies. Struck enemies are stunned.', l: 'The glass goes dark before a storm. It is always dark.' },
    fog: { n: "Fogwalker's Veil", s: 'coat', d: 'When a hit lands, you turn to fog and take nothing. A cold cloud stays where you stood and slows everything in it. Every 8 seconds.', l: 'Fogside people do not get caught. They get misplaced.' },
    clock: { n: "Gannet's Clock", s: 'amulet', d: 'When a big hit lands, or a hit would drop you, time runs back 2 seconds. You return to where you stood, with the health you had. Every 15 seconds.', l: 'Gannet always said she needed two more seconds.' },
    chain: { n: "The Warden's Chain", s: 'gloves', d: 'Your hits hook a chain onto enemies. When four are chained, the chains snap tight, slam them together and stun them.', l: 'Warden issue. The links are numbered.' },
    furn: { n: 'Saltgate Furnace', s: 'gloves', d: 'Casting builds heat. At full heat you burn for 5 seconds: everything near you takes fire damage and your skills recharge three times as fast.', l: 'The forge at Saltgate never went out. Somebody carried it here.' },
    bell: { n: 'Bell of the Drowned', s: 'ring', d: 'Every kill rings the bell. Enemies near it freeze for a moment, and frozen enemies take double damage.', l: 'You hear it under water. Everyone else hears it too.' },
    key: { n: 'The Ninth Floor Key', s: 'focus', d: 'When an enemy or a shot gets too close, you step through a seam to a safe spot. The place you left bursts. Every 5 seconds.', l: 'There is no ninth floor. The key opens it anyway.' }
  };
  var RLK = Object.keys(RELIC);
  var RTXT = { word: 'Relic' };
  /*RELICEND*/
  /*ASP*/
  // Aspects: legendary powers that change how the bolts behave. Legendary and Mythical gear rolls one.
  // Salvage the item to keep the aspect in your Codex, then imprint it onto other Epic+ gear.
  var ASP = {
    split: { n: 'Aspect of Splitting', d: 'Your bolts split into 2 smaller bolts on their first hit.' },
    fifth: { n: 'Aspect of the Fifth Count', d: 'Every 5th cast adds a heavy bolt that bursts on hit.' },
    bounce: { n: 'Ricochet Aspect', d: 'Your bolts bounce to 2 more enemies.' },
    twin: { n: 'Twin-Cast Aspect', d: 'Each cast has a 25% chance to fire again at once.' },
    tally: { n: 'Aspect of Tally Marks', d: 'Each hit makes that enemy take 3% more damage, up to 30%.' },
    last: { n: 'Last Light Aspect', d: 'You deal 35% more damage while under half health.' },
    echo: { n: 'Echo Aspect', d: 'Using a skill releases a ring of 8 bolts around you.' },
    ward: { n: 'Lamp-Ward Aspect', d: 'Every 8 seconds, a ward blocks the next hit.' },
    quick: { n: 'Aspect of Quickening', d: 'Kills make you cast 6% faster for 3 seconds. Stacks 5 times.' },
    ember: { n: 'Aspect of Embers', d: 'Your hits set enemies on fire. When a burning enemy dies, the fire jumps to everyone near it.' },
    frost: { n: 'Frost-Glass Aspect', d: 'Your hits chill and slow enemies. The fifth chill freezes them solid, and frozen enemies take double damage.' },
    venom: { n: 'Aspect of Canal Rot', d: 'Your hits stack poison, up to 10. Poisoned enemies burst into a rot cloud when they die.' },
    thunder: { n: 'Aspect of the Tenth Bell', d: 'Every 10th hit calls lightning down on that enemy. It stuns them and hits everyone beside them.' },
    grav: { n: 'Hollow Aspect', d: 'Kills leave a small dark hole that drags nearby enemies in for 2 seconds.' },
    hound: { n: 'Lamp-Hound Aspect', d: 'A hound made of lamplight fights beside you. It runs down enemies and bites.' },
    blood: { n: 'Aspect of the Price', d: 'Each skill costs 6% of your health. For 3 seconds after, all your damage is 60% higher.' },
    glass: { n: 'Glass Aspect', d: 'You deal 50% more damage. You also take 35% more.' },
    still: { n: 'Aspect of Standing Ground', d: 'While you stand still and attack, your damage climbs, up to 80% more. Moving resets it.' },
    storm: { n: 'Storm-Step Aspect', d: 'Moving builds charge. When it is full, your next hit sets off a ring of lightning around you.' },
    cull: { n: 'Aspect of the Last Count', d: 'Normal enemies under 15% health die at once. Each one you finish this way heals you a little.' }
  };
  var TXT = { great: 'great roll', dust: 'Seam dust', locked: 'fixed' };
  /*ASP_END*/
  var ASK = Object.keys(ASP);
  // loot boxes
  var BOX = {
    plain: { name: 'Plain cache', col: '#c8c4bc', n: 2, luck: 1.3, min: 0, price: 120 },
    lock: { name: 'Warden lockbox', col: '#5aa8ff', n: 3, luck: 1.8, min: 1, price: 600 },
    reliq: { name: 'Seam reliquary', col: '#ff9a3a', n: 3, luck: 2.4, min: 2 },
    gild: { name: 'Gilded coffer', col: '#ff4f7b', n: 2, odds: [0, 0, 0, 80, 17, 3], price: 4500 },
    myth: { name: 'Sealed coffer', col: '#ff4f7b', n: 1, luck: 1, min: 5 }
  };
  var AFFK = Object.keys(AFF);
  // monster type → its material + gear it can drop
  var TAB = {
    slime: { mat: ['Slurry jelly', 0], gear: [['Slick-glass focus', 'focus'], ['Jelly-bead necklace', 'amulet'], ['Sludge-proof coat', 'coat'], ['Slurry-soaked boots', 'boots'], ['Green-glass ring', 'ring'], ['Drain-mask hood', 'hood']] },
    bat: { mat: ['Flit wing', 0], gear: [['Flit-wing pendant', 'amulet'], ['Wingcloth cloak', 'coat'], ['Echo ring', 'ring'], ['Flight gloves', 'gloves'], ['Night hood', 'hood']] },
    wolf: { mat: ['Hound fang', 1], gear: [['Fang necklace', 'amulet'], ['Hound-hide coat', 'coat'], ['Bone wand', 'focus'], ['Pack-leader gloves', 'gloves'], ['Howl ring', 'ring'], ['Running boots', 'boots']] },
    goblin: { mat: ['Stolen purse', 1], gear: [["Cutter's knife-focus", 'focus'], ['Pawn-ticket locket', 'amulet'], ['Pickpocket gloves', 'gloves'], ['Gilded pinky ring', 'ring'], ['Stolen boots', 'boots']] },
    archer: { mat: ['Sling lead', 0], gear: [["Slinger's sight", 'focus'], ['Steady-hand band', 'ring'], ["Archer's bracers", 'gloves'], ["Hunter's hood", 'hood'], ["Fletcher's ring", 'ring']] },
    golem: { mat: ['Tallow lump', 1], gear: [['Tallow-wax coat', 'coat'], ['Candle-core focus', 'focus'], ['Wax-seal ring', 'ring'], ['Heavy wick boots', 'boots'], ['Tallow gauntlets', 'gloves'], ['Candle-ash locket', 'amulet']] },
    knight: { mat: ['Warden buckle', 1], gear: [['Warden breastplate', 'coat'], ["Warden's whistle", 'amulet'], ['Warden baton', 'focus'], ['Warden helm', 'hood'], ['Warden gauntlets', 'gloves'], ['Warden boots', 'boots'], ['Oath ring', 'ring']] },
    mage: { mat: ['Lamp glass', 2], gear: [['Seam-lamp lens', 'focus'], ['Flicker pendant', 'amulet'], ['Lampwick hood', 'hood'], ['Glass-bead ring', 'ring'], ['Spark gloves', 'gloves']] },
    spider: { mat: ['Crawler silk', 1], gear: [['Silk-lined vest', 'coat'], ['Web-knot necklace', 'amulet'], ['Silk gloves', 'gloves'], ['Crawler-eye ring', 'ring'], ['Quiet boots', 'boots'], ['Silk hood', 'hood']] },
    wraith: { mat: ['Drowned bell-piece', 2], gear: [['Tide pendant', 'amulet'], ['Drowned pearl', 'focus'], ['Waterlogged greatcoat', 'coat'], ['Drowned hood', 'hood'], ['Bell ring', 'ring'], ['Tidewalker boots', 'boots']] },
    ogre: { mat: ['Brute tusk', 2], gear: [['Brute-hide coat', 'coat'], ['Tusk club', 'focus'], ['Brute gauntlets', 'gloves'], ['Tusk ring', 'ring'], ['Ogre-hide boots', 'boots'], ['Skull-tooth necklace', 'amulet']] },
    drake: { mat: ['Seam scale', 3], gear: [['Scale coat', 'coat'], ['Drake-eye focus', 'focus'], ['Ember-heart amulet', 'amulet'], ['Scale helm', 'hood'], ['Drake-claw gloves', 'gloves'], ['Ember ring', 'ring'], ['Seam-fire boots', 'boots']] }
  };
  /*NM*/
  // gear names are built: monster prefix + slot base. 12 monsters x 4 prefixes x 70 bases = 3360 names.
  var PRE = {
    slime: ['Slurry', 'Jelly', 'Sludge', 'Green-glass'], bat: ['Flit-wing', 'Echo', 'Dusk', 'Night'],
    wolf: ['Fang', 'Hound', 'Pack', 'Howl'], goblin: ['Cutpurse', 'Brass', 'Pawn', 'Gutter'],
    archer: ['Sling', 'Fletcher', 'Hawk', 'Steady-hand'], golem: ['Tallow', 'Wick', 'Candle', 'Wax'],
    knight: ['Warden', 'Oath', 'Iron', 'Garrison'], mage: ['Lamp', 'Spark', 'Glass', 'Rune'],
    spider: ['Silk', 'Web', 'Crawler', 'Venom'], wraith: ['Tide', 'Drowned', 'Bell', 'Fog'],
    ogre: ['Tusk', 'Brute', 'Skull', 'Stone'], drake: ['Scale', 'Ember', 'Drake', 'Seam-fire']
  };
  var BASE = {
    focus: ['wand', 'rod', 'orb', 'lens', 'sceptre', 'baton', 'prism', 'spindle', 'lantern', 'shard'],
    gloves: ['gloves', 'gauntlets', 'bracers', 'wraps', 'mitts', 'grips', 'cuffs', 'knuckles', 'handguards', 'sleeves'],
    coat: ['coat', 'vest', 'cloak', 'greatcoat', 'jacket', 'mail', 'robe', 'duster', 'oilskin', 'breastplate'],
    hood: ['hood', 'helm', 'cap', 'cowl', 'mask', 'circlet', 'hat', 'visor', 'crown', 'veil'],
    boots: ['boots', 'treads', 'sandals', 'greaves', 'waders', 'striders', 'shoes', 'clogs', 'footwraps', 'spurs'],
    ring: ['ring', 'band', 'signet', 'loop', 'coil', 'seal', 'hoop', 'ringlet', 'knot', 'circle'],
    amulet: ['amulet', 'pendant', 'locket', 'necklace', 'choker', 'charm', 'talisman', 'torc', 'chain', 'medallion']
  };
  var SUFFIX = ['of the Undertow', 'of Kessel Reach', 'of the Breakwater', 'of the Unmeasured', 'of Lantern Row', 'of the Seam', 'of Saltgate', 'of the Tally', 'of the Ninth Floor', 'of Fogside', 'of the Last Lamp', 'of the Long Night'];
  // one-of-a-kind items: legendary or mythical only. [name, slot, big bonus, lore]
  var UNIQ = [
    ["Tobbin's Last Lamp", 'focus', 'dmg', 'He kept it lit for forty years. It remembers how.'],
    ['The Unmeasured Sky', 'focus', 'crit', 'Nobody has ever written down what it can do.'],
    ["Gannet's Ninth Count", 'gloves', 'crit', 'She got to nine. These went further.'],
    ['Saltgate Sealing Gauntlets', 'gloves', 'boss', 'Warden issue. The paint says DO NOT REMOVE.'],
    ['Breakwater Storm Coat', 'coat', 'armor', 'Two hundred and six people wore coats like this. Most came back.'],
    ["Pia's Sitting Coat", 'coat', 'mhp', 'Bought for one afternoon. Worn for years.'],
    ['Crown of Wasps', 'hood', 'cdr', 'Feels like wearing a hat made of wasps that like you.'],
    ["Fogside Lamplighter's Hood", 'hood', 'xp', 'Smells of lamp oil and other people\'s streets.'],
    ['Undertow Waders', 'boots', 'regen', 'Twelve hours below the waterline, and still dry inside.'],
    ["Old Talbot's Boots", 'boots', 'luck', 'Knee-deep water, a stopwatch, and these.'],
    ['Negligible', 'ring', 'crit', 'Stamped by the Registry. Wrong, as it turned out.'],
    ["Bran's Onion Ring", 'ring', 'hpf', 'It does not smell of onions. Bran says it should.'],
    ["Odile's Ledger Key", 'ring', 'gold', 'Opens one drawer. The drawer has everything in it.'],
    ['Drowned Bell of Fishgate', 'ring', 'boss', 'Rings once when something big is close.'],
    ["The Tally's Abacus", 'ring', 'cdr', 'Every bead is a cast she counted.'],
    ['Seventh Auxiliary Band', 'ring', 'atkf', 'Issued to people whose papers said D or E.'],
    ["The Clerk's Biscuit Tin", 'amulet', 'gold', 'Still smells of biscuits. Still has one in it.'],
    ["Isolde's Stopwatch", 'amulet', 'cdr', 'It never stopped. She just stopped looking at it.'],
    ["Ama's Pill Counter", 'amulet', 'regen', 'She counts pills for a living. Now it counts for you.'],
    ["Wex's Rumour Sheet, Page One", 'amulet', 'xp', 'Page two is mostly made up. Page one is gold.'],
    ["Corin's Spare Whistle", 'amulet', 'armor', 'He wrote it up exactly as he saw it.'],
    ['Heart of the Undertow', 'amulet', 'leech', 'Two parts in ten, at the root of the basin.']
  ];
  // Knack uniques: each one changes how a fight plays. [slot, fixed big bonus, what it does, lore, drop weight]
  var KU = {
    gate: { n: "Lockkeeper's Key", s: 'amulet', b: 'kcd', d: 'Using your knack leaves a gate behind for 4s. Enemies that touch it get stuck for 2s.', l: 'Every lock in Kessel Reach has a twin. This opens both.', w: 1 },
    brine: { n: 'Brine-Soaked Gloves', s: 'gloves', b: 'dmg', d: 'Every 4th hit splashes. The splash hits everyone close by.', l: 'They never dry. Nobody knows why.', w: 1 },
    ferry: { n: "The Ferryman's Coin", s: 'ring', b: 'gold', d: 'Kills give you a coin. At 10 coins, your next knack hits 2.5x harder for 3s.', l: 'Pay the man. He always takes it.', w: 1 },
    tide: { n: 'Tide-Clock Hood', s: 'hood', b: 'knk', d: 'Your knack comes back 30% faster, but each use costs 6% of your health.', l: 'It ticks with the tide. Early, as always.', w: 1 },
    coat: { n: "Ren's Old Coat", s: 'coat', b: 'armor', d: 'When you get hit, 20% chance to blink away and leave a burst behind.', l: 'Too big. It was always too big.', w: 1 },
    match: { n: 'Wet Matchbook', s: 'focus', b: 'crit', d: 'Your hits set enemies on fire. Burning enemies take 25% more from everything.', l: 'Somehow these still light.', w: 1 },
    toll: { n: 'Bridge-Toll Boots', s: 'boots', b: 'mvs', d: 'Moving builds charge. Stop moving to let it out as a shockwave.', l: 'Paid the toll every day. Never once crossed.', w: 1 },
    crown: { n: 'Gutter Crown', s: 'hood', b: 'kl', d: '+2 to your knack level. The rarest thing in the canals.', l: 'Found in a storm drain. Worn by a king of nothing.', w: .25 }
  };
  var KUK = Object.keys(KU);
  var UCOL = '#c9a25a';
  function fmtName(pre, base) { return pre + ' ' + base; }
  /*NM_END*/
  var uid = 0;
  function lvS(k, lv) { return AFF[k].int ? 1 : 1 + lv * (AFF[k].to ? 0.35 : 0.04); }
  // one bonus = [key, value, count, tier 1-4, greater 0/1]
  function rollAff(k, c, lv, T, g) {
    if (AFF[k].int) return [k, c, c, 0, 0];
    T = T || rollTier(lv);
    return [k, +(AFF[k].v * c * (0.8 + Math.random() * 0.4) * lvS(k, lv) * TM[T] * (g ? 1.5 : 1)).toFixed(1), c, T, g ? 1 : 0];
  }
  function affT(a) { return a[3] == null ? 2 : a[3]; }
  function affBase(a, lv) { return AFF[a[0]].v * lvS(a[0], lv) * TM[affT(a)] * (a[4] ? 1.5 : 1); }
  function affCount(a, lv) { return a[2] || Math.max(1, Math.round(a[1] / affBase(a, lv))); }
  function affQ(a, lv) { if (AFF[a[0]].int) return 1; var c = affCount(a, lv), f = a[1] / (affBase(a, lv) * c); return Math.max(0, Math.min(1, (f - 0.8) / 0.4)); }
  // how much tempering + polish lift one bonus
  function affMul(it, i) { var n = 0, pb = it.pb || []; for (var j = 0; j < pb.length; j++) if (pb[j] === i) n++; return (1 + (it.t || 0) * 0.08) * (1 + (it.pol || 0) * 0.02) * (1 + n * 0.25); }
  function fmtV(d, v) { return d.to || d.int ? Math.round(v) : +v.toFixed(1); }
  function affRange(a, it) { if (AFF[a[0]].int) return null; var b = affBase(a, it.lv) * affCount(a, it.lv) * affMul(it, it.af.indexOf(a)), d = AFF[a[0]]; return [fmtV(d, b * 0.8), fmtV(d, b * 1.2)]; }
  // one line per bonus, for the item card: text, roll quality 0..1, tier, greater, range, whether it can be re-rolled
  function affLines(it) {
    var out = [];
    for (var i = 0; i < it.af.length; i++) {
      var a = it.af[i], d = AFF[a[0]]; if (!d) continue;
      var v = d.int ? a[1] : a[1] * affMul(it, i); v = fmtV(d, v);
      var fixed = !!((it.q != null || it.ku) && i === 0), lock = fixed || (it.en != null && it.en !== i) || !!it.soak || !!d.int;
      var pb = (it.pb || []).filter(function (x) { return x === i; }).length;
      out.push({ i: i, t: '+' + v + d.u + ' ' + d.n, q: affQ(a, it.lv), tier: d.int ? 0 : affT(a), g: !!a[4], rg: affRange(a, it), pb: pb, fixed: fixed, lock: lock, en: it.en === i });
    }
    return out;
  }
  // re-roll one line: two new choices from the slot's list, never a bonus the item already has
  function rerollOpts(it, i) {
    var def = SLOT[it.s] || SLOT.amulet, have = {}, pool = [], out = [];
    for (var j = 0; j < it.af.length; j++) have[it.af[j][0]] = 1;
    for (j = 0; j < def.aff.length; j++) if (!have[def.aff[j]] && pool.indexOf(def.aff[j]) < 0) pool.push(def.aff[j]);
    if (!pool.length) pool = def.aff.filter(function (k) { return k !== it.af[i][0]; });
    var c = affCount(it.af[i], it.lv), g = it.af[i][4];
    while (out.length < 2 && pool.length) { var k = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; out.push(rollAff(k, c, it.lv, null, g)); }
    return out;
  }
  function affText(a, it) { var d = AFF[a[0]], i = it ? it.af.indexOf(a) : -1, v = d.int ? a[1] : a[1] * (it ? affMul(it, i) : 1); return (a[4] ? '★ ' : '') + '+' + fmtV(d, v) + d.u + ' ' + d.n; }
  function enchantCost(it) { var n = it.rr || 0; return { gold: Math.round((50 + it.lv * 14) * (it.r + 1) * (1 + n * 0.3)), dust: 2 + it.r * 2 + n }; }
  function salvage(it) { return Math.round([1, 2, 4, 8, 15, 28][it.r] * (1 + it.lv / 25) + it.t * (it.r + 1)); }
  function shine(it) { return [0, 0, 0, 1, 2, 4][it.r] || 0; }
  function imprintCost(it) { return { gold: Math.round((120 + it.lv * 25) * (it.r - 1)), dust: 12 + it.r * 4 }; }
  function asText(it) { var a = it.as && ASP[it.as]; return a ? '◆ ' + a.n + ': ' + a.d : ''; }
  // old saves: legendary gear made before aspects existed gets one now. Loot 2.0: old bonuses become tier 2, no greater. Never deletes items.
  function migrate(P) {
    if (!P || !P.inv) return;
    for (var i = 0; i < P.inv.length; i++) {
      var it = P.inv[i];
      if (it.r >= 4 && !it.as) it.as = ASK[Math.floor(Math.random() * ASK.length)];
      if (it.r >= 5 && !it.rl && !it.tr) { var ks = RLK.filter(function (k) { return RELIC[k].s === slotOf(it.s); }); if (ks.length) it.rl = ks[Math.floor(Math.random() * ks.length)]; }
      for (var j = 0; j < it.af.length; j++) { var a = it.af[j]; if (a[3] == null) { a[2] = affCount(a, it.lv); a[3] = 2; a[4] = 0; } }
    }
    P.codex = P.codex || {}; P.dust = P.dust || 0; P.cm = P.cm || {}; P.found = P.found || {}; P.pity = P.pity || { l: 0, m: 0 };
    if (!P.lf) P.lf = { 0: 1 };
    if (!P.lfv) { P.lfv = 1; for (i = 0; i < P.inv.length; i++) seen(P, P.inv[i]); }
  }
  // the chase list: every unique, knack unique and relic. Found = ever owned.
  function chaseKey(it) { return it.ku ? 'k_' + it.ku : it.rl ? 'r_' + it.rl : (it.q != null && !it.tr) ? 'q' + it.q : null; }
  function seen(P, it) { var k = chaseKey(it); if (k && P) { P.found = P.found || {}; P.found[k] = 1; } }
  function chaseList() {
    var out = [], k;
    for (k in KU) out.push({ id: 'k_' + k, n: KU[k].n, s: KU[k].s, d: KU[k].d, col: UCOL, kind: 'Knack unique' });
    for (var i = 0; i < UNIQ.length; i++) out.push({ id: 'q' + i, n: UNIQ[i][0], s: UNIQ[i][1], d: '+big ' + AFF[UNIQ[i][2]].n, col: UCOL, kind: 'Unique' });
    for (k in RELIC) out.push({ id: 'r_' + k, n: RELIC[k].n, s: RELIC[k].s, d: RELIC[k].d, col: RAR[5].col, kind: 'Mythical' });
    return out;
  }
  // boss loot tables (D4 style): every boss likes 2 uniques. Same boss, same favourites, every time.
  function hash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
  function bossFav(name) {
    if (!name) return [];
    var all = KUK.filter(function (k) { return k !== 'crown'; }).map(function (k) { return 'k_' + k; }).concat(UNIQ.map(function (u, i) { return 'q' + i; }));
    var h = hash(String(name)), a = all[h % all.length], b = all[(h >>> 8) % all.length];
    if (b === a) b = all[(all.indexOf(a) + 7) % all.length];
    return [a, b];
  }
  function chaseName(id) { if (id.indexOf('k_') === 0) return KU[id.slice(2)].n; if (id.indexOf('r_') === 0) return RELIC[id.slice(2)].n; return UNIQ[+id.slice(1)][0]; }
  function pickW(ws) { var t = 0, i; for (i = 0; i < ws.length; i++) t += ws[i]; var r = Math.random() * t; for (i = 0; i < ws.length; i++) { r -= ws[i]; if (r <= 0) return i; } return ws.length - 1; }
  function rollRarity(luck) { // luck multiplies the higher tiers
    return pickW(RAR.map(function (r, i) { return r.w * Math.pow(luck, i); }));
  }
  function pickUnique(fav) {
    if (fav && fav.length && Math.random() < 0.5) return fav[Math.floor(Math.random() * fav.length)];
    if (Math.random() < 0.45) { var k = KUK[pickW(KUK.map(function (x) { return KU[x].w; }))]; return 'k_' + k; }
    return 'q' + Math.floor(Math.random() * UNIQ.length);
  }
  function makeItem(type, gi, r, lv, trophy, fav) {
    var t = TAB[type] ? type : 'slime', sl, it, uq = -1, ku = null, rk = null;
    if (trophy) sl = 'amulet';
    else if (r >= 5) { rk = RLK[Math.floor(Math.random() * RLK.length)]; sl = RELIC[rk].s; }
    else if (r >= 4 && Math.random() < 0.35) { var u = pickUnique(fav); if (u.charAt(0) === 'k') { ku = u.slice(2); sl = KU[ku].s; } else { uq = +u.slice(1); sl = UNIQ[uq][1]; } }
    else sl = SLOTK[Math.floor(Math.random() * SLOTK.length)];
    var def = SLOT[sl];
    it = { u: Date.now().toString(36) + (uid++).toString(36), k: t, s: sl, r: r, lv: lv, t: 0, af: [], p: Math.floor(Math.random() * 4), b: Math.floor(Math.random() * 10) };
    var n = Math.min(6, r + def.extra + (r >= 5 ? 1 : 0)), used = {}, order = [];
    if (uq >= 0) { it.q = uq; used[UNIQ[uq][2]] = 3; order.push(UNIQ[uq][2]); }
    if (ku) { it.ku = ku; var kb = KU[ku].b; used[kb] = kb === 'kl' ? 2 : 3; order.push(kb); }
    for (var i = 0; i < n; i++) { var a = def.aff[Math.floor(Math.random() * def.aff.length)]; if (a === 'kl') continue; if (!used[a]) order.push(a); used[a] = (used[a] || 0) + 1; }
    // greater bonuses: Legendary 5% each, Mythical one for sure
    var gi2 = r >= 5 ? Math.floor(Math.random() * order.length) : -1;
    for (i = 0; i < order.length; i++) { var k = order[i]; it.af.push(rollAff(k, used[k], lv, null, r >= 4 && !AFF[k].int && (i === gi2 || Math.random() < 0.05))); }
    // "+1 knack level": rare, focus and amulet only
    if (!ku && r >= 2 && (sl === 'focus' || sl === 'amulet') && Math.random() < 0.06) it.af.push(rollAff('kl', 1, lv));
    if (r >= 4 && uq < 0 && !ku) it.sx = Math.floor(Math.random() * SUFFIX.length);
    if (rk) it.rl = rk; else if (r >= 5) it.ab = ABK[Math.floor(Math.random() * ABK.length)];
    if (r >= 4) it.as = ASK[Math.floor(Math.random() * ASK.length)];
    if (it.rl === 'teth' && ['tally', 'last', 'echo', 'ward'].indexOf(it.as) < 0) it.as = ['tally', 'last', 'echo', 'ward'][Math.floor(Math.random() * 4)];
    if (trophy) it.tr = trophy;
    return it;
  }
  var SLOTK = ['focus', 'gloves', 'coat', 'hood', 'boots', 'ring', 'ring', 'amulet'];
  function stats(it) { // main stat + bonus stats, with tempering
    var m = RAR[it.r].mul * (1 + it.t * 0.08), lv = it.lv, o = {};
    if (it.s === 'charm') it.s = 'amulet'; // old saves
    var d = SLOT[it.s] || SLOT.amulet;
    if (d.main) o[d.main] = Math.round((d.base + lv * d.per) * m * 0.8); // gear main stat trimmed: gear should add to Ren, not replace him
    for (var i = 0; i < it.af.length; i++) { var a = it.af[i], d = AFF[a[0]]; if (!d) continue; var key = d.to || a[0], v = d.int ? a[1] : a[1] * affMul(it, i); if (d.to || d.int) v = Math.round(v); o[key] = +((o[key] || 0) + v).toFixed(1); }
    return o;
  }
  function name(it) {
    if (it.tr) return it.tr;
    var plus = it.t ? ' +' + it.t : '';
    if (it.rl && RELIC[it.rl]) return RELIC[it.rl].n + plus;
    if (it.ku && KU[it.ku]) return KU[it.ku].n + plus;
    if (it.q != null && UNIQ[it.q]) return UNIQ[it.q][0] + plus;
    var sx = typeof it.sx === 'number' ? ' ' + SUFFIX[it.sx] : (it.sx ? ' ' + it.sx : '');
    if (it.b != null) { var n = fmtName((PRE[it.k] || PRE.slime)[it.p || 0], BASE[it.s][it.b]); return n.charAt(0).toUpperCase() + n.slice(1) + sx + plus; }
    var g = (TAB[it.k] || TAB.slime).gear[it.g] || ['Old trinket'];
    return g[0] + sx + plus;
  }
  function kuText(it) { var k = it.ku && KU[it.ku]; return k ? '✪ ' + k.d : ''; }
  function abText(it) { var r = it.rl && RELIC[it.rl]; if (r) return '★ ' + RTXT.word + ': ' + r.d + (it.ab && ABIL[it.ab] ? '  ★ ' + ABIL[it.ab].n + ': ' + ABIL[it.ab].d : ''); var a = it.ab && ABIL[it.ab]; return a ? '★ ' + a.n + ': ' + a.d : ''; }
  function lore(it) { if (it.rl && RELIC[it.rl]) return RELIC[it.rl].l; if (it.ku && KU[it.ku]) return KU[it.ku].l; return it.q != null && UNIQ[it.q] ? UNIQ[it.q][3] : ''; }
  function sell(it) { return Math.round((6 + it.lv * 4) * Math.pow(it.r + 1, 2.1) * (1 + it.t * 0.1)); }
  function temperCost(it) { var t = it.t + 1; return { gold: Math.round((40 + it.lv * 12) * t * (it.r + 1)), mat: it.k, n: 2 + t * 2 + it.r }; }
  var matInfo = {}; for (var k in TAB) matInfo[k] = { name: TAB[k].mat[0], r: TAB[k].mat[1], price: [4, 9, 18, 35][TAB[k].mat[1]] };

  // drops for one kill. type = enemy art type; elite/boss raise the odds.
  // A.loot.ctx (set by the engine): { pity: {l, m}, tide: bool }. Pity = bad-luck protection.
  function rollR(luck, lv, pity) {
    var w = RAR.map(function (r, i) { return r.w * Math.pow(luck, i); });
    if (pity) { w[4] *= 1 + pity.l * 0.04; w[5] *= 1 + pity.l * 0.04; }
    var r = pickW(w);
    if (r === 0 && lv >= 10) r = 1; // no more grey junk later on
    return r;
  }
  function stones(kind, out) {
    var ch = kind === 'boss' ? [.3, .3, .18] : kind === 'elite' ? [.04, .04, .025] : [.004, .004, .002], ks = ['upg', 'rrl', 'soak'];
    for (var i = 0; i < 3; i++) if (Math.random() < ch[i]) out.push({ cm: ks[i], n: 1 });
  }
  function drops(type, tier, kind, bossName) {
    var out = [], lv = Math.max(1, Math.round(tier || 1)), t = TAB[type] ? type : 'slime', cx = A.loot.ctx || {}, pity = cx.pity, best = 0;
    var lb = 1 + (A.loot.luckB || 0) / 100;
    if (kind === 'boss') {
      var fav = bossFav(bossName);
      for (var i = 0; i < 2; i++) { var r = Math.max(1, rollR(1.8 * lb, lv, pity)); out.push(makeItem(t, null, r, lv + 2, null, fav)); best = Math.max(best, r); }
      // bad luck: a Mythical for sure after 40 bosses without one
      if (pity) { pity.m = (pity.m || 0) + 1; if (best < 5 && pity.m >= 40) { out[0] = makeItem(t, null, 5, lv + 2); best = 5; } }
      // a trophy named after the boss: at least rare
      out.push(makeItem(t, 0, Math.max(2, rollR(2.2, lv)), lv + 2, 'Trophy: ' + bossName));
      out.push({ mat: t, n: 4 + Math.floor(Math.random() * 4) });
      out.push({ box: Math.random() < 0.25 ? 'reliq' : 'lock' });
      stones('boss', out);
      if (cx.tide) out.push({ cm: 'pearl', n: 8 });
    } else {
      var gearChance = kind === 'elite' ? 0.55 : 0.045 + lv * 0.003, luck = (kind === 'elite' ? 1.6 : 1 + lv * 0.02) * lb;
      if (Math.random() < gearChance) { var r2 = rollR(luck, lv + (kind === 'elite' ? 1 : 0), pity); out.push(makeItem(t, null, r2, lv + (kind === 'elite' ? 1 : 0))); best = r2; }
      var bx = Math.random(); if (kind === 'elite' ? bx < 0.18 : bx < 0.02) out.push({ box: Math.random() < (kind === 'elite' ? 0.3 : 0.08) ? 'lock' : 'plain' });
      if (Math.random() < (kind === 'elite' ? 0.9 : 0.28)) out.push({ mat: t, n: kind === 'elite' ? 2 : 1 });
      stones(kind, out);
      if (cx.tide) { if (kind === 'elite') out.push({ cm: 'pearl', n: 2 + Math.floor(Math.random() * 2) }); else if (Math.random() < 0.25) out.push({ cm: 'pearl', n: 1 }); }
    }
    if (pity && (kind === 'boss' || kind === 'elite')) { if (best >= 4) pity.l = 0; else pity.l++; }
    if (pity && best >= 5) pity.m = 0;
    return out;
  }
  /* ---- Crafting 2.0: Polish (D4 masterwork), Upgrade stone, Reroll stone, Canal Water gamble ---- */
  var CM = {
    shine: { n: 'Shine', d: 'From breaking Epic or better gear. Used to polish.', col: '#ffd86a' },
    upg: { n: 'Upgrade stone', d: 'Adds one more bonus to an item.', col: '#7ad66e' },
    rrl: { n: 'Reroll stone', d: 'Rerolls the numbers. Keeps the bonuses.', col: '#5aa8ff' },
    soak: { n: 'Canal water', d: 'A gamble. Could be great. Could hurt the item.', col: '#4fd2c2' },
    pearl: { n: 'Tide pearl', d: 'Only drops during the Canal Tide. Spend at the Tide chest.', col: '#bfe9ff' }
  };
  function canCraft(it) { return !it.soak && !it.tr; }
  function canPolish(it) { return canCraft(it) && (it.t >= 10 || it.r >= 4) && (it.pol || 0) < 12; }
  function polishCost(it) { var n = it.pol || 0; return { dust: 6 + n * 3 + it.r * 2, shine: 1 + Math.floor(n / 3) }; }
  // returns the index of the boosted bonus on ranks 4, 8 and 12, else -1
  function polish(it) {
    it.pol = (it.pol || 0) + 1;
    if (it.pol % 4) return -1;
    var idx = []; for (var i = 0; i < it.af.length; i++) if (!AFF[it.af[i][0]].int) idx.push(i);
    if (!idx.length) return -1;
    var k = idx[Math.floor(Math.random() * idx.length)]; (it.pb = it.pb || []).push(k); return k;
  }
  function room(it) { return it.af.length < Math.min(6, it.r + 2); }
  function addAff(it, greater) {
    var def = SLOT[it.s] || SLOT.amulet, have = {}, pool;
    for (var i = 0; i < it.af.length; i++) have[it.af[i][0]] = 1;
    pool = def.aff.filter(function (k) { return !have[k]; });
    if (!pool.length) return null;
    var a = rollAff(pool[Math.floor(Math.random() * pool.length)], it.r >= 4 ? 2 : 1, it.lv, null, greater);
    it.af.push(a); return a;
  }
  function upgrade(it) { if (!canCraft(it) || !room(it)) return null; return addAff(it, false); }
  function rerollNums(it) {
    if (!canCraft(it)) return false;
    for (var i = 0; i < it.af.length; i++) { var a = it.af[i]; if (AFF[a[0]].int || ((it.q != null || it.ku) && i === 0)) continue; it.af[i] = rollAff(a[0], affCount(a, it.lv), it.lv, null, a[4]); }
    return true;
  }
  // PoE "corrupt" style gamble. 25% greater bonus, 25% extra bonus, 25% nothing, 25% one bonus drops. Locked after.
  function soak(it) {
    if (!canCraft(it)) return null;
    var x = Math.floor(Math.random() * 4), res = 'none', i, idx = [];
    for (i = 0; i < it.af.length; i++) if (!AFF[it.af[i][0]].int) idx.push(i);
    if (x === 0) { var ng = idx.filter(function (j) { return !it.af[j][4]; }); if (ng.length) { var j = ng[Math.floor(Math.random() * ng.length)], a = it.af[j]; a[1] = +(a[1] * 1.5).toFixed(1); a[4] = 1; res = 'greater'; } else x = 1; }
    if (x === 1) { if (addAff(it, false)) res = 'extra'; }
    if (x === 3 && idx.length) { var b = it.af[idx[Math.floor(Math.random() * idx.length)]]; b[1] = +(b[1] * 0.6).toFixed(1); res = 'hurt'; }
    it.soak = 1; return res;
  }
  // Tide chest: pick a slot, get Epic or better for it
  var TIDE_COST = 20;
  function tideItem(slot, lv) {
    var r = pickW([0, 0, 0, 70, 27, 3]), types = Object.keys(TAB), it, tries = 0;
    do { it = makeItem(types[Math.floor(Math.random() * types.length)], null, r, lv); } while (it.s !== slot && ++tries < 60);
    if (it.s !== slot) { it.s = slot; it.rl = null; it.ku = null; it.q = null; }
    return it;
  }
  /* ---- "is this better?": one power score per item, and a compare with what you wear ---- */
  var PW = { atk: 2.2, hp: .35, crit: 2, cdr: 1.6, gold: .3, xp: .3, regen: 3, boss: .8, dmg: 2, armor: 1.8, mhp: 1.6, leech: 4, luck: .4, knk: 1.2, kcd: 1.4, crd: .6, mvs: 1, cls: 1.2, eli: .7, shld: 3, ovr: 1, kl: 18 };
  function power(it) {
    var st = stats(it), p = 0;
    for (var k in st) p += (PW[k] || 0) * st[k];
    if (it.as) p += 10; if (it.ab) p += 14; if (it.rl) p += 22; if (it.ku) p += 18;
    return Math.round(p);
  }
  function compare(it, P) {
    if (!P || !P.eq || !P.inv) return null;
    var sl = slotOf(it.s), slots = sl === 'ring' ? ['ring1', 'ring2'] : [sl], cur = null, cp = Infinity;
    for (var i = 0; i < slots.length; i++) {
      var u = P.eq[slots[i]], x = u && P.inv.find(function (y) { return y.u === u; });
      if (x === it) return { worn: 1 };
      var pw = x ? power(x) : 0; if (pw < cp) { cp = pw; cur = x || null; }
    }
    var mine = power(it);
    if (!cur) return { d: 100, empty: 1 };
    return { d: Math.round((mine - cp) / Math.max(1, cp) * 100), cur: cur };
  }
  // total bonus from equipped gear
  function bonus(P) {
    var o = { atk: 0, hp: 0, crit: 0, cdr: 0, gold: 0, xp: 0, regen: 0, boss: 0, dmg: 0, armor: 0, mhp: 0, leech: 0, luck: 0, knk: 0, kcd: 0, crd: 0, mvs: 0, cls: 0, eli: 0, shld: 0, ovr: 0, kl: 0, ab: {}, as: {}, rl: {}, ku: {} };
    if (!P || !P.eq || !P.inv) return o;
    for (var s in P.eq) { if (EQS.indexOf(s) < 0) continue; var it = P.inv.find(function (x) { return x.u === P.eq[s]; }); if (!it) continue; if (it.ab) o.ab[it.ab] = 1; if (it.ku && KU[it.ku]) o.ku[it.ku] = 1; if (it.rl && RELIC[it.rl]) o.rl[it.rl] = 1; if (it.as && ASP[it.as]) o.as[it.as] = 1; var st = stats(it); for (var k in st) o[k] = (o[k] || 0) + st[k]; }
    o.crit = Math.min(o.crit, 40); o.cdr = Math.min(o.cdr, 45); o.armor = Math.min(o.armor, 45); o.leech = Math.min(o.leech, 6); o.luck = Math.min(o.luck, 100); o.kcd = Math.min(o.kcd, 30); o.mvs = Math.min(o.mvs, 25); o.crd = Math.min(o.crd, 150); o.shld = Math.min(o.shld, 6); o.kl = Math.min(o.kl, 4);
    return o;
  }
  function statText(it) {
    var st = stats(it), p = [];
    if (st.atk) p.push('+' + st.atk + ' attack'); if (st.hp) p.push('+' + st.hp + ' health');
    for (var k in AFF) if (!AFF[k].to && st[k]) p.push('+' + (AFF[k].int ? Math.round(st[k]) : st[k]) + AFF[k].u + ' ' + AFF[k].n);
    return p.join(' · ');
  }
  function openBox(k, lv) {
    var b = BOX[k] || BOX.plain, out = [], types = Object.keys(TAB);
    for (var i = 0; i < b.n; i++) out.push(makeItem(types[Math.floor(Math.random() * types.length)], null, b.odds ? pickW(b.odds) : Math.max(b.min, rollRarity(b.luck)), lv));
    return out;
  }
  // average coin you get by selling everything in one cache (no temper). The market keeps cache prices above this,
  // so buying caches and selling what is inside can never make money.
  function boxValue(k, lv) {
    var b = BOX[k] || BOX.plain, w = b.odds ? b.odds.slice() : RAR.map(function (r, i) { return r.w * Math.pow(b.luck, i); }), t = 0, v = 0, i;
    if (!b.odds) for (i = 0; i < (b.min || 0); i++) { w[b.min] += w[i]; w[i] = 0; }
    for (i = 0; i < w.length; i++) { t += w[i]; v += w[i] * sell({ lv: lv, r: i, t: 0 }); }
    return Math.round(b.n * v / t);
  }
  // market stock: common to rare, one featured slot that is sometimes epic. Never legendary or mythical.
  function shopStock(lv) {
    var out = [], types = Object.keys(TAB);
    for (var i = 0; i < 6; i++) {
      var x = Math.random(), r = i === 0 ? (x < 0.02 ? 4 : x < 0.32 ? 3 : 2) : pickW([55, 32, 13]);
      out.push(makeItem(types[Math.floor(Math.random() * types.length)], null, r, lv));
    }
    return out;
  }
  function price(it) { return Math.round(sell(it) * 4); }
  A.loot = { KU: KU, KUK: KUK, UCOL: UCOL, kuText: kuText, CM: CM, canCraft: canCraft, canPolish: canPolish, polishCost: polishCost, polish: polish, room: room, upgrade: upgrade, rerollNums: rerollNums, soak: soak, TIDE_COST: TIDE_COST, tideItem: tideItem, power: power, compare: compare, shine: shine, seen: seen, chaseList: chaseList, chaseName: chaseName, bossFav: bossFav, TM: TM,
    col: function (it) { return it.ku || (it.q != null && !it.tr) ? UCOL : RAR[it.r].col; }, rname: function (it) { return it.ku || (it.q != null && !it.tr) ? 'Unique' : RAR[it.r].name; },
    RELIC: RELIC, RLK: RLK, ASP: ASP, ASK: ASK, TXT: TXT, affLines: affLines, affText: affText, rerollOpts: rerollOpts, enchantCost: enchantCost, salvage: salvage, imprintCost: imprintCost, asText: asText, migrate: migrate, ABIL: ABIL, abText: abText, lore: lore, UNIQ: UNIQ, PRE: PRE, BASE: BASE, SUFFIX: SUFFIX, SLOT: SLOT, EQS: EQS, slotOf: slotOf, BOX: BOX, boxValue: boxValue, openBox: openBox, shopStock: shopStock, price: price, RAR: RAR, AFF: AFF, TAB: TAB, drops: drops, bonus: bonus, stats: stats, statText: statText, name: name, sell: sell, temperCost: temperCost, matInfo: matInfo };
})();

