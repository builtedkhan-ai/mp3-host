
/* MEASURED — loot. Every monster type has its own loot table; bosses add a trophy.
   Six rarities. Eight gear slots, ARPG style: focus, coat, hood, gloves, boots, two rings, amulet.
   Each slot rolls its own kinds of bonus. Loot boxes ("caches") drop from monsters; the market sells up to rare, sometimes epic.
   Items roll bonus stats; materials sell or temper (upgrade) gear from the same monster.
   Engine API: ASC.loot = {RAR, drops(enemy, tier, isBoss, bossName), bonus(P), stats(item), name(item), sell(item), matInfo, temperCost(item)} */
(function () {
  'use strict';
  var A = window.ASC = window.ASC || {};
  var RAR = [
    { id: 'common', name: 'Common', col: '#c8c4bc', mul: 1, w: 600 },
    { id: 'uncommon', name: 'Uncommon', col: '#7ad66e', mul: 1.2, w: 250 },
    { id: 'rare', name: 'Rare', col: '#5aa8ff', mul: 1.45, w: 100 },
    { id: 'epic', name: 'Epic', col: '#b67aff', mul: 1.75, w: 38 },
    { id: 'legendary', name: 'Legendary', col: '#ffa63a', mul: 2.15, w: 9 },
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
    luck: { n: 'better loot', u: '%', v: 4 }
  };
  // which bonuses each slot can roll, its main stat, and how many extra bonuses it gets
  var SLOT = {
    focus: { aff: ['crit', 'dmg', 'boss', 'cdr', 'leech'], main: 'atk', base: 1, per: 1.2, extra: 0 },
    gloves: { aff: ['crit', 'dmg', 'cdr', 'boss', 'atkf', 'leech'], main: 'atk', base: .5, per: .5, extra: 0 },
    coat: { aff: ['armor', 'mhp', 'regen', 'hpf'], main: 'hp', base: 8, per: 8, extra: 0 },
    hood: { aff: ['cdr', 'xp', 'armor', 'mhp', 'hpf', 'luck'], main: 'hp', base: 4, per: 4, extra: 0 },
    boots: { aff: ['regen', 'armor', 'gold', 'xp', 'hpf', 'luck'], main: 'hp', base: 3, per: 3, extra: 0 },
    ring: { aff: ['crit', 'dmg', 'cdr', 'gold', 'xp', 'boss', 'regen', 'mhp', 'atkf', 'hpf', 'leech', 'luck'], extra: 1 },
    amulet: { aff: ['crit', 'dmg', 'cdr', 'gold', 'xp', 'boss', 'regen', 'mhp', 'armor', 'atkf', 'hpf', 'leech', 'luck'], extra: 2 }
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
  function fmtName(pre, base) { return pre + ' ' + base; }
  /*NM_END*/
  var uid = 0;
  function lvS(k, lv) { return 1 + lv * (AFF[k].to ? 0.35 : 0.04); }
  function rollAff(k, c, lv) { return [k, +(AFF[k].v * c * (0.8 + Math.random() * 0.4) * lvS(k, lv)).toFixed(1), c]; }
  function affCount(a, lv) { return a[2] || Math.max(1, Math.round(a[1] / (AFF[a[0]].v * lvS(a[0], lv)))); }
  function affQ(a, lv) { var c = affCount(a, lv), f = a[1] / (AFF[a[0]].v * c * lvS(a[0], lv)); return Math.max(0, Math.min(1, (f - 0.8) / 0.4)); }
  // one line per bonus, for the item card: text, roll quality 0..1, whether it can be re-rolled
  function affLines(it) {
    var out = [], m = 1 + it.t * 0.08;
    for (var i = 0; i < it.af.length; i++) {
      var a = it.af[i], d = AFF[a[0]]; if (!d) continue;
      var v = a[1] * m; v = d.to ? Math.round(v) : +v.toFixed(1);
      var lock = (it.q != null && i === 0) || (it.en != null && it.en !== i);
      out.push({ i: i, t: '+' + v + d.u + ' ' + d.n, q: affQ(a, it.lv), fixed: it.q != null && i === 0, lock: lock, en: it.en === i });
    }
    return out;
  }
  // re-roll one line: two new choices from the slot's list, never a bonus the item already has
  function rerollOpts(it, i) {
    var def = SLOT[it.s] || SLOT.amulet, have = {}, pool = [], out = [];
    for (var j = 0; j < it.af.length; j++) have[it.af[j][0]] = 1;
    for (j = 0; j < def.aff.length; j++) if (!have[def.aff[j]] && pool.indexOf(def.aff[j]) < 0) pool.push(def.aff[j]);
    if (!pool.length) pool = def.aff.filter(function (k) { return k !== it.af[i][0]; });
    var c = affCount(it.af[i], it.lv);
    while (out.length < 2 && pool.length) { var k = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; out.push(rollAff(k, c, it.lv)); }
    return out;
  }
  function affText(a, it) { var d = AFF[a[0]], v = a[1] * (1 + (it ? it.t : 0) * 0.08); v = d.to ? Math.round(v) : +v.toFixed(1); return '+' + v + d.u + ' ' + d.n; }
  function enchantCost(it) { var n = it.rr || 0; return { gold: Math.round((50 + it.lv * 14) * (it.r + 1) * (1 + n * 0.3)), dust: 2 + it.r * 2 + n }; }
  function salvage(it) { return Math.round([1, 2, 4, 8, 15, 28][it.r] * (1 + it.lv / 25) + it.t * (it.r + 1)); }
  function imprintCost(it) { return { gold: Math.round((120 + it.lv * 25) * (it.r - 1)), dust: 12 + it.r * 4 }; }
  function asText(it) { var a = it.as && ASP[it.as]; return a ? '◆ ' + a.n + ': ' + a.d : ''; }
  // old saves: legendary gear made before aspects existed gets one now
  function migrate(P) { if (!P || !P.inv) return; for (var i = 0; i < P.inv.length; i++) { var it = P.inv[i]; if (it.r >= 4 && !it.as) it.as = ASK[Math.floor(Math.random() * ASK.length)]; if (it.r >= 5 && !it.rl && !it.tr) { var ks = RLK.filter(function (k) { return RELIC[k].s === slotOf(it.s); }); if (ks.length) it.rl = ks[Math.floor(Math.random() * ks.length)]; } } P.codex = P.codex || {}; P.dust = P.dust || 0; }
  function pickW(ws) { var t = 0, i; for (i = 0; i < ws.length; i++) t += ws[i]; var r = Math.random() * t; for (i = 0; i < ws.length; i++) { r -= ws[i]; if (r <= 0) return i; } return ws.length - 1; }
  function rollRarity(luck) { // luck multiplies the higher tiers
    return pickW(RAR.map(function (r, i) { return r.w * Math.pow(luck, i); }));
  }
  function makeItem(type, gi, r, lv, trophy) {
    var t = TAB[type] ? type : 'slime', sl, it, uq = -1, rk = null;
    if (trophy) sl = 'amulet';
    else if (r >= 5) { rk = RLK[Math.floor(Math.random() * RLK.length)]; sl = RELIC[rk].s; }
    else if (r >= 4 && Math.random() < 0.35) { uq = Math.floor(Math.random() * UNIQ.length); sl = UNIQ[uq][1]; }
    else sl = SLOTK[Math.floor(Math.random() * SLOTK.length)];
    var def = SLOT[sl];
    it = { u: Date.now().toString(36) + (uid++).toString(36), k: t, s: sl, r: r, lv: lv, t: 0, af: [], p: Math.floor(Math.random() * 4), b: Math.floor(Math.random() * 10) };
    var n = Math.min(6, r + def.extra + (r >= 5 ? 1 : 0)), used = {};
    if (uq >= 0) { it.q = uq; used[UNIQ[uq][2]] = 3; }
    for (var i = 0; i < n; i++) { var a = def.aff[Math.floor(Math.random() * def.aff.length)]; used[a] = (used[a] || 0) + 1; }
    for (var k in used) it.af.push(rollAff(k, used[k], lv));
    if (r >= 4 && uq < 0) it.sx = Math.floor(Math.random() * SUFFIX.length);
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
    for (var i = 0; i < it.af.length; i++) { var a = it.af[i], key = (AFF[a[0]] && AFF[a[0]].to) || a[0], v = a[1] * (1 + it.t * 0.08); if (AFF[a[0]] && AFF[a[0]].to) v = Math.round(v); o[key] = +((o[key] || 0) + v).toFixed(1); }
    return o;
  }
  function name(it) {
    if (it.tr) return it.tr;
    var plus = it.t ? ' +' + it.t : '';
    if (it.rl && RELIC[it.rl]) return RELIC[it.rl].n + plus;
    if (it.q != null && UNIQ[it.q]) return UNIQ[it.q][0] + plus;
    var sx = typeof it.sx === 'number' ? ' ' + SUFFIX[it.sx] : (it.sx ? ' ' + it.sx : '');
    if (it.b != null) { var n = fmtName((PRE[it.k] || PRE.slime)[it.p || 0], BASE[it.s][it.b]); return n.charAt(0).toUpperCase() + n.slice(1) + sx + plus; }
    var g = (TAB[it.k] || TAB.slime).gear[it.g] || ['Old trinket'];
    return g[0] + sx + plus;
  }
  function abText(it) { var r = it.rl && RELIC[it.rl]; if (r) return '★ ' + RTXT.word + ': ' + r.d + (it.ab && ABIL[it.ab] ? '  ★ ' + ABIL[it.ab].n + ': ' + ABIL[it.ab].d : ''); var a = it.ab && ABIL[it.ab]; return a ? '★ ' + a.n + ': ' + a.d : ''; }
  function lore(it) { if (it.rl && RELIC[it.rl]) return RELIC[it.rl].l; return it.q != null && UNIQ[it.q] ? UNIQ[it.q][3] : ''; }
  function sell(it) { return Math.round((6 + it.lv * 4) * Math.pow(it.r + 1, 2.1) * (1 + it.t * 0.1)); }
  function temperCost(it) { var t = it.t + 1; return { gold: Math.round((40 + it.lv * 12) * t * (it.r + 1)), mat: it.k, n: 2 + t * 2 + it.r }; }
  var matInfo = {}; for (var k in TAB) matInfo[k] = { name: TAB[k].mat[0], r: TAB[k].mat[1], price: [4, 9, 18, 35][TAB[k].mat[1]] };

  // drops for one kill. type = enemy art type; elite/boss raise the odds
  function drops(type, tier, kind, bossName) {
    var out = [], lv = Math.max(1, Math.round(tier || 1)), t = TAB[type] ? type : 'slime';
    var tb = TAB[t];
    if (kind === 'boss') {
      for (var i = 0; i < 2; i++) out.push(makeItem(t, null, Math.max(1, rollRarity(1.8 * (1 + (A.loot.luckB || 0) / 100))), lv + 1));
      // a trophy named after the boss: at least rare
      out.push(makeItem(t, 0, Math.max(2, rollRarity(2.2)), lv + 2, 'Trophy: ' + bossName));
      out.push({ mat: t, n: 4 + Math.floor(Math.random() * 4) });
      out.push({ box: Math.random() < 0.25 ? 'reliq' : 'lock' });
      return out;
    }
    var gearChance = kind === 'elite' ? 0.55 : 0.07 + lv * 0.003, luck = (kind === 'elite' ? 1.6 : 1 + lv * 0.02) * (1 + (A.loot.luckB || 0) / 100);
    if (Math.random() < gearChance) out.push(makeItem(t, null, rollRarity(luck), lv));
    var bx = Math.random(); if (kind === 'elite' ? bx < 0.18 : bx < 0.02) out.push({ box: Math.random() < (kind === 'elite' ? 0.3 : 0.08) ? 'lock' : 'plain' });
    if (Math.random() < (kind === 'elite' ? 0.9 : 0.28)) out.push({ mat: t, n: kind === 'elite' ? 2 : 1 });
    return out;
  }
  // total bonus from equipped gear
  function bonus(P) {
    var o = { atk: 0, hp: 0, crit: 0, cdr: 0, gold: 0, xp: 0, regen: 0, boss: 0, dmg: 0, armor: 0, mhp: 0, leech: 0, luck: 0, ab: {}, as: {}, rl: {} };
    if (!P || !P.eq || !P.inv) return o;
    for (var s in P.eq) { if (EQS.indexOf(s) < 0) continue; var it = P.inv.find(function (x) { return x.u === P.eq[s]; }); if (!it) continue; if (it.ab) o.ab[it.ab] = 1; if (it.rl && RELIC[it.rl]) o.rl[it.rl] = 1; if (it.as && ASP[it.as]) o.as[it.as] = 1; var st = stats(it); for (var k in st) o[k] = (o[k] || 0) + st[k]; }
    o.crit = Math.min(o.crit, 40); o.cdr = Math.min(o.cdr, 45); o.armor = Math.min(o.armor, 45); o.leech = Math.min(o.leech, 6); o.luck = Math.min(o.luck, 150);
    return o;
  }
  function statText(it) {
    var st = stats(it), p = [];
    if (st.atk) p.push('+' + st.atk + ' attack'); if (st.hp) p.push('+' + st.hp + ' health');
    for (var k in AFF) if (!AFF[k].to && st[k]) p.push('+' + st[k] + AFF[k].u + ' ' + AFF[k].n);
    return p.join(' · ');
  }
  function openBox(k, lv) {
    var b = BOX[k] || BOX.plain, out = [], types = Object.keys(TAB);
    for (var i = 0; i < b.n; i++) out.push(makeItem(types[Math.floor(Math.random() * types.length)], null, b.odds ? pickW(b.odds) : Math.max(b.min, rollRarity(b.luck)), lv));
    return out;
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
  A.loot = { RELIC: RELIC, RLK: RLK, ASP: ASP, ASK: ASK, TXT: TXT, affLines: affLines, affText: affText, rerollOpts: rerollOpts, enchantCost: enchantCost, salvage: salvage, imprintCost: imprintCost, asText: asText, migrate: migrate, ABIL: ABIL, abText: abText, lore: lore, UNIQ: UNIQ, PRE: PRE, BASE: BASE, SUFFIX: SUFFIX, SLOT: SLOT, EQS: EQS, slotOf: slotOf, BOX: BOX, openBox: openBox, shopStock: shopStock, price: price, RAR: RAR, AFF: AFF, TAB: TAB, drops: drops, bonus: bonus, stats: stats, statText: statText, name: name, sell: sell, temperCost: temperCost, matInfo: matInfo };
})();

