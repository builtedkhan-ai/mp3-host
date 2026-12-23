
/* MEASURED — core story data: main cast and growth table. Story parts (story_a1/a2/a3.js) push into ASC.parts. */
(function () {
  var A = window.ASC = window.ASC || {};
  A.parts = A.parts || [];
  function L(o) { var d = { hair: '#2a2622', hairStyle: 'short', skin: '#e9c3a0', top: '#4f5560', top2: '#7c8594', pants: '#2c2f36', eye: '#5a6b7a', beard: false, horns: false, crown: false, glowEyes: false, weapon: 'none', weaponCol: '#bfe6ff' }; for (var k in o) d[k] = o[k]; return d; }
  A.core = {
    cast: {
      me:       { name: '{N}', title: 'Papers: E-minus · Projectile', look: L({ hair: '#1f1d1c', hairStyle: 'short', skin: '#e6bf9c', top: '#4a4f58', top2: '#8a6a48', pants: '#2b2e35', eye: '#6fb6d8', weapon: 'none', weaponCol: '#bff3ff' }) },
      pia:      { name: 'Pia', title: 'Little sister. Opinions.', look: L({ hair: '#2a2420', hairStyle: 'twin', skin: '#e9c3a0', top: '#6b8a5a', top2: '#e8dcc0', pants: '#4a3a30', eye: '#6fb6d8', female: true }) },
      maren:    { name: 'Maren Vey', title: 'Laundry, Canal Street', look: L({ hair: '#5a4a40', hairStyle: 'bun', skin: '#dcb391', top: '#7a6a5e', top2: '#d8cfc0', pants: '#4a4038', eye: '#5a6b7a', female: true }) },
      odile:    { name: 'Odile Marsh', title: 'Job board · Landlady', look: L({ hair: '#c9c4bc', hairStyle: 'bun', skin: '#d8ad8a', top: '#3d4a5c', top2: '#b8863a', pants: '#2a2a30', eye: '#7a6a50', female: true }) },
      bran:     { name: 'Bran', title: 'Papers: C · Stone-skin', look: L({ hair: '#1a1410', hairStyle: 'bald', skin: '#7a4f33', top: '#5b5f52', top2: '#9aa090', pants: '#33352f', eye: '#3a2a1a', beard: true, weapon: 'fists', weaponCol: '#a8a8a0' }) },
      wex:      { name: 'Wex', title: 'Fourteen. Sells things.', look: L({ hair: '#b5652c', hairStyle: 'spiky', skin: '#f0cfae', top: '#6a4a7a', top2: '#e0c060', pants: '#3a3040', eye: '#4a7a3a' }) },
      ama:      { name: 'Sister Ama', title: 'Papers: B · Healer', look: L({ hair: '#141010', hairStyle: 'hood', skin: '#8a5a3c', top: '#e8e4da', top2: '#4a8a7a', pants: '#3a4a48', eye: '#3a2a20', female: true, weapon: 'none', weaponCol: '#7dffc0' }) },
      varga:    { name: 'Inspector Varga', title: 'Registry Audit', look: L({ hair: '#3a3a44', hairStyle: 'pony', skin: '#efd3b8', top: '#2c3444', top2: '#c8ccd6', pants: '#22262e', eye: '#8a9ab0', female: true, weapon: 'none', weaponCol: '#d8e0ff' }) },
      isolde:   { name: 'Isolde Thray', title: 'The Tally', look: L({ hair: '#8a2a2a', hairStyle: 'long', skin: '#d9a77c', top: '#2a2424', top2: '#c8a060', pants: '#1e1a1a', eye: '#d8a040', female: true, weapon: 'daggers', weaponCol: '#ffcf70' }) },
      corin:    { name: 'Lt. Corin Vasse', title: 'Papers: A · Sunline', look: L({ hair: '#d8c08a', hairStyle: 'short', skin: '#f2d6bc', top: '#1e2c4a', top2: '#e0c060', pants: '#141c30', eye: '#7fd6ff', cape: '#2a3a6a', weapon: 'sword', weaponCol: '#fff1a8' }) },
      calloway: { name: 'Deputy Registrar Calloway', title: 'The Registry', look: L({ hair: '#a8a4a0', hairStyle: 'bun', skin: '#efd6c0', top: '#2a2a32', top2: '#8a7a5a', pants: '#1e1e24', eye: '#7a8a9a', female: true }) },
      marrow:   { name: 'Sgt. Marrow', title: 'Papers: D · Ninth Company', look: L({ hair: '#d0d0d0', hairStyle: 'short', skin: '#c48a62', top: '#4a503a', top2: '#8a8a5a', pants: '#2e3226', eye: '#a0b0a0', female: true, cape: '#3a3a2a', weapon: 'spear', weaponCol: '#c8d0b0' }) },
      teo:      { name: 'Teo', title: 'Papers: E · Ninth Company', look: L({ hair: '#3a2a1a', hairStyle: 'short', skin: '#c99572', top: '#4a503a', top2: '#7a8a4a', pants: '#2e3226', eye: '#4a3a2a', beard: true, weapon: 'fists', weaponCol: '#8acf6a' }) },
      hanne:    { name: 'Hanne', title: 'Papers: D · Ninth Company', look: L({ hair: '#e0d070', hairStyle: 'pony', skin: '#f4d8c0', top: '#4a503a', top2: '#c0c0a0', pants: '#2e3226', eye: '#6a8aaa', female: true, weapon: 'daggers', weaponCol: '#e8f0ff' }) },
      quill:    { name: 'Proctor Quill', title: 'Measurement Hall', look: L({ hair: '#8a8078', hairStyle: 'short', skin: '#efd0b0', top: '#5b6170', top2: '#d8dce6', pants: '#3a3e48', eye: '#5a4a3a' }) },
      penhallow:{ name: 'Commander Penhallow', title: 'Papers: S · Keel', look: L({ hair: '#2a2a30', hairStyle: 'short', skin: '#b07850', top: '#1a1e2a', top2: '#7a8aa0', pants: '#12141c', eye: '#c0c8ff', beard: true, cape: '#0e1220', weapon: 'club', weaponCol: '#8090c0' }) }
    },
    // what the mote looks like at each hidden tier (shown in the private notebook / spell page)
    growth: [
      'One mote. Walking pace. Stings.',
      'Two motes per cast.',
      'Darts. They leave a line of light and curve.',
      'They find targets on their own.',
      'Five per cast. They punch through.',
      'They split into shards on impact.',
      'Lance-sized. They burst.',
      'Two sigils at my shoulders cast with me.',
      'The trails connect. Light jumps between them.'
    ]
  };
})();

