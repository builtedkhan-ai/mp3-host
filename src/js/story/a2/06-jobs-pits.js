/* ===================================================== JOBS */
jobs:[
  { id:'j_a2_limevats', name:'The Lime Vats', giver:'odile', req:10, area:'sewer', tier:5,
    mission:'clear', waves:[ [['slime',8]], [['slime',6],['spider',4]], [['spider',6],['bat',5]] ], boss:null, time:0,
    reward:{gold:140, xp:220},
    intro:[
      {bg:'hub'},{L:'me',R:'odile'},
      ["odile","Halloran's tannery. The chemical tubs drain into the old Bellmaker sewer, and something that likes chemicals has moved into the drain."],
      ["me","What likes chemicals?"],
      ["odile","Nothing that should. Mr. Halloran says it ate a boot. With his trainee's foot still kind of near it."],
      ["me","'Sort of near it.'"],
      ["odile","He's a tanner. They're vague about feet. A hundred and forty coins. Wear your old pants."]
    ],
    outro:[
      {L:'me',R:'odile'},
      ["nar","The drain is full of slimes gone white and stiff, like angry whipped cream. The boot's there. The trainee kept his foot."],
      ["odile","Halloran paid. Says thanks. Also asks if you know anything about the fights in his old tannery, because his insurance keeps asking."],
      ["me","Never heard of them."],
      ["odile","That's what I told him. You smell very strongly like someone who's never heard of them."]
    ] },

  { id:'j_a2_feverboat', name:'The Fever Boat', giver:'ama', req:11, area:'docks', tier:6,
    mission:'protect', protect:'ama', waves:[ [['goblin',6]], [['wolf',5],['goblin',3]], [['goblin',5],['archer',4]] ], boss:null, time:0,
    reward:{gold:150, xp:260},
    intro:[
      {bg:'clinic'},{L:'me',R:'ama'},
      ["ama","Three sick people on a coal boat at Pier Six. The captain won't bring them to the clinic, because if the harbour office hears 'fever' they'll burn his boat."],
      ["me","So you're going to the boat."],
      ["ama","At night, with a lamp, a bag, and you. The dock gangs know my bag has strong medicine in it. They think it's a shop."],
      ["me","Is it?"],
      ["ama","It's a clinic. The difference is I decide who gets what. Walk close. Don't look like a bodyguard. Look like my nephew."]
    ],
    outro:[
      {L:'me',R:'ama'},
      ["nar","The sick ones are a man, his wife, and a six-year-old boy who calls Ama 'the green lady' because of the light from her hands. All three will live. So will the boat."],
      ["ama","You throw very straight for a nephew."],
      ["me","Your family's very athletic."],
      ["ama","Hm. Here. The captain tried to pay in coal. I made him pay in money. I'm a nun, not a saint."]
    ] },

  { id:'j_a2_belfry', name:'Saint Orrin’s Belfry', giver:'odile', req:12, area:'rooftop', tier:6,
    mission:'survive', waves:[ [['bat',10]], [['bat',8],['drake',1]], [['bat',12]] ], boss:null, time:60,
    reward:{gold:160, xp:280},
    intro:[
      {bg:'rooftop'},{L:'me',R:'odile'},
      ["odile","Saint Orrin's church bell keeps ringing by itself at four in the morning. The priest says bats. The priest's housekeeper says it's God punishing the priest."],
      ["me","Which is it?"],
      ["odile","Bats. Hundreds. Nesting around the bell. Every time the wind changes, they all fly up and smack into it."],
      ["odile","The priest wants them gone before the bishop visits. Don't break the bell. It was made the year my mother was born, and she'd come back from the dead to yell at me."]
    ],
    outro:[
      {L:'me',R:'odile'},
      ["nar","The bell rang four hundred times while I was up there. Lantern Row thought it was a wedding. Two couples got engaged because of it."],
      ["odile","Priest is happy. Bishop is happy. Housekeeper is furious. She bet money on it being God."],
      ["me","My ears are still ringing."],
      ["odile","That's included. No extra charge."]
    ] },

  { id:'j_a2_cairn', name:'Isolde’s Cairn', giver:'isolde', req:13, area:'mine', tier:7,
    mission:'hold', waves:[ [['spider',8],['bat',6]], [['wraith',6],['spider',6]], [['wraith',8],['bat',6]] ], boss:null, time:75,
    reward:{gold:120, xp:360},
    intro:[
      {bg:'mine'},{L:'me',R:'isolde'},
      ["nar","Isolde has built a stone tower at the water's edge. Eleven flat stones stacked up, each one carefully picked for being a little bit wobbly."],
      ["isolde","Monsters from cracks love knocking things over. Nobody knows why. I think they're bored."],
      ["isolde","The tower has to stand for seventy-five seconds. If it falls, we restart. If it falls three times, you carry the stones home."],
      ["me","They're solid rock. They weigh a ton."],
      ["isolde","Then I suggest you don't let it fall."]
    ],
    outro:[
      {L:'me',R:'isolde'},
      ["nar","The tower stands. Isolde walks over, looks at it, and flicks the top stone off with one finger."],
      ["me","Why?"],
      ["isolde","So you don't get attached. Same time next week. Bring the socks."],
      ["log","Stone tower drill. It stood. She knocked it over anyway. Paid me in tea and a pie she says she found."]
    ] },

  { id:'j_a2_chest', name:'The Customs Chest', giver:'varga', req:14, area:'docks', tier:7,
    mission:'escape', waves:[ [['goblin',8]], [['goblin',6],['archer',4]], [['wolf',6],['goblin',4]] ], boss:null, time:55,
    reward:{gold:200, xp:380},
    intro:[
      {bg:'docks'},{L:'me',R:'varga'},
      ["varga","An iron chest. Twelve years of tax records from the Saltgate office, due to be checked. I need them on the Registry boat before the tide."],
      ["me","Why me? You've got clerks."],
      ["varga","Because the Saltgate tax officers would love those records to fall into the canal. And my clerks are very good at falling into canals."],
      ["varga","I'll carry the chest and read the officers' secrets off the handle as we go. You keep them away from us."],
      ["me","Is this legal?"],
      ["varga","It's the most legal thing I've done this month. Please don't make me say that twice."]
    ],
    outro:[
      {L:'me',R:'varga'},
      ["nar","The boat pulls out with the chest on board and Varga sitting on it like a hen on an egg. She keeps her bare hand on the lid the whole way, eyes closed."],
      ["varga","Four of the six officers were stealing. And the harbour boss's nephew. It's all in the hinges. People always forget the hinges."],
      ["me","What happens to them?"],
      ["varga","Fines. Getting fired. Nothing that sends anyone to the wall. It's relaxing, catching normal crimes. Here's your pay. Signed for. That's how I do everything, sorry."]
    ] },

  { id:'j_a2_cistern', name:'Under the Clinic', giver:'ama', req:16, area:'sewer', tier:8,
    mission:'boss', waves:[ [['slime',8],['wraith',3]], [['wraith',6],['slime',6]] ], boss:'a2_cistern', time:0,
    reward:{gold:240, xp:460},
    intro:[
      {bg:'clinic'},{L:'me',R:'ama'},
      ["ama","There's an old water tank under the clinic, made of drowned-city stone. For a week, the water in it has been standing up at night and staring at the ceiling."],
      ["me","Staring?"],
      ["ama","I'm a healer. I know what staring looks like. Last night it came up the drain and stood over Mr. Iddon's bed. He thought it was his wife. She died eleven years ago."],
      ["ama","He was very happy. I still want it gone. The Registry soldiers say it's too small to bother with. I'd like a second opinion from someone who won't fill out a form."]
    ],
    outro:[
      {L:'me',R:'ama'},
      ["nar","When it dies, it screams like a kettle and tears apart into cold spray. The water falls flat and stays flat. Ama puts her hand in, and her light sinks into the dark."],
      ["ama","Crack's closed. Small one. We get small ones every month now, all over the docks. They used to be once a year."],
      ["me","Hollis says the same."],
      ["ama","Then Hollis and I agree, so something is very wrong. Here. And stop working nights. You've got the hands of a sixty-year-old soldier."]
    ] },

  { id:'j_a2_icehouse', name:'The Coldwater Icehouse', giver:'odile', req:18, area:'archive', tier:9,
    mission:'boss', waves:[ [['golem',3],['spider',6]], [['spider',8],['golem',2]] ], boss:'a2_rimer', time:0,
    reward:{gold:280, xp:540},
    intro:[
      {bg:'hub'},{L:'me',R:'odile'},
      ["odile","The Coldwater Lane ice house. They cut lake ice in winter and keep it underground in straw all year. Fish sellers rent shelves."],
      ["odile","Since Tuesday, the ice has been getting up and walking around. One block chased the night guard up the stairs. He's very religious. He says it's a sign."],
      ["me","Is it a seam?"],
      ["odile","It's a crack in an ice house, love. A cold crack. Wear two sweaters. The fish sellers pay me by the hour, and I pay you by the job."]
    ],
    outro:[
      {L:'me',R:'odile'},
      ["nar","The thing at the bottom of the ice house is made of nine years of lake ice and somebody's lost ladder."],
      ["nar","It took the ladder with it. The fish sellers are mostly upset about the ladder."],
      ["odile","They want to know why there's holes in the ice blocks now. Little round ones, all the way through."],
      ["me","Air bubbles."],
      ["odile","That's what I said. They're selling them as 'air-cooled' ice. Charging extra. Fish sellers."]
    ] },

  { id:'j_a2_widow', name:'Collecting for Mrs. Garrow', giver:'isolde', req:20, area:'docks', tier:10,
    mission:'clear', waves:[ [['goblin',8],['archer',4]], [['ogre',2],['goblin',6]], [['knight',4],['ogre',2],['archer',4]] ], boss:null, time:0,
    reward:{gold:320, xp:620},
    intro:[
      {bg:'docks'},{L:'me',R:'isolde'},
      ["isolde","Abel Garrow fought on Thursdays for nine years. He died in spring. Not in a fight. A crane accident at Pier Four. His widow is owed his last prize money."],
      ["me","Who's holding it?"],
      ["isolde","Merriman. He runs bets from a warehouse on Tarry Quay. He says Garrow's money 'went on expenses'. He keeps his expenses in a warehouse with nine thugs."],
      ["me","You could do this alone."],
      ["isolde","I could. But I want Merriman to see there are two of us. Numbers are a language. He understands them better than words."]
    ],
    outro:[
      {L:'me',R:'isolde'},
      ["nar","Merriman pays. All of it, counted out on a barrel, while Isolde stands next to him eating sunflower seeds and saying a number every time he stops."],
      ["isolde","Mrs. Garrow will get it tonight. She'll cry and then she'll try to give me half. I'll say no and she'll leave a cake on my step."],
      ["me","Do you like cake?"],
      ["isolde","I hate cake. I eat all of them. Here, your share. Don't argue, she'd want you to have some. She's never heard of you."]
    ] }
],

/* ===================================================== PIT p2 */
pits:[
  { id:'p2', name:'Tannery Pit — The Thursday League', req:12, entry:40,
    intro:[
      {bg:'pit'},{L:'me',R:'isolde'},
      ["nar","Thursdays are her night. No free-for-alls, no silly fights, no Rook doing his announcer voice. Four ranked fights, and the last one is the Tally."],
      ["isolde","Entry costs forty. It doesn't go to the house. It goes in a tin for the families of the ones who don't walk out."],
      ["me","How many don't walk out?"],
      ["isolde","Three, most Thursdays. Thursdays go to the end. Mask on. Nobody here knows your name, and nobody wants to."],
      ["nar","The crowd is smaller than Friday's, older and quieter. People who came to watch skill. A few have notebooks."]
    ],
    outro:[
      {L:'me',R:'isolde'},
      ["nar","At the end, Isolde sits on the edge of the pit with her knives on her knees, and quietly repeats the number she stopped at, like an address she wants to remember."],
      ["isolde","That's the league. You can come back. You're ranked now. People will come on Thursdays to see you."],
      ["me","Is that bad?"],
      ["isolde","It's rent. Rent isn't good or bad. Hide the prize money somewhere your mom won't find it. She's found everything else."],
      ["log","Thursday League. Kettle, Saint Anselm and the Lamplighter didn't walk out. Then the Tally. The tin went to their families. The rest is in my boot."]
    ],
    rounds:[
      { opp:'a2_kettle', boss:'a2_kettle_b',
        taunt:[
          {L:'me',R:'a2_kettle'},
          ["nar","Kettle is a big woman in a laundry apron and a steam hood. Her papers say boiling power, rank D. Her boiling is very powerful."],
          ["a2_kettle","Twenty years boiling sheets at the Canal Street laundry, love. Your hands are too clean for laundry and too dirty for an office."],
          ["me","Is that a guess?"],
          ["a2_kettle","Everything's a guess under a hood. That's why I wear one. Mind the steam."]
        ],
        win:[
          ["nar","Kettle goes down in a cloud of her own steam. When it clears, she's on her back and her apron is red."],
          ["a2_kettle","Good. Good. Tell whoever does your washing... the blue starch is better. Nobody listens to Kettle."],
          ["nar","Her hood falls back. Twenty years at the Canal Street laundry, and that's the last thing she says."]
        ] },
      { opp:'a2_anselm', boss:'a2_anselm_b',
        taunt:[
          {L:'me',R:'a2_anselm'},
          ["nar","Saint Anselm is a dock worker from Pier Six with a hooked spear made from a broken ship's pole. They call him Saint because he prays before he hits you. Twice, if he likes you."],
          ["a2_anselm","Mote. I've watched you. You're quick. I'm not quick. I'm long."],
          ["a2_anselm","Long usually beats quick. 'Usually' is a big word. We'll see."],
          ["nar","He prayed twice."]
        ],
        win:[
          ["nar","Saint Anselm's spear snaps under him as he falls. He lands hard and doesn't try to get up."],
          ["a2_anselm","Usually. I said usually. Good lad. I'll pray for..."],
          ["nar","He doesn't finish the prayer."]
        ] },
      { opp:'a2_lamp', boss:'a2_lamp_b',
        taunt:[
          {L:'me',R:'a2_lamp'},
          ["nar","Nobody knows who the Lamplighter is. Hooded. Old wooden bow. Eyes that glow like a cat's. Never talks before a fight. Rook says he heard her laugh once."],
          ["think","Mosse said once a whole street of lamps came on as he turned a corner. Different person. Same kind of story."],
          ["nar","She pulls back an arrow that isn't there, until suddenly it is. She raises the bow, and every lamp around the pit dims at once."]
        ],
        win:[
          ["nar","She falls without a sound. Every lamp around the pit goes out at once. When they come back on, she's lying still in the sand with her bow across her chest."],
          ["nar","Nobody pulls back her hood. Nobody wants to know."]
        ] },
      { opp:'isolde', boss:'a2_tally_b',
        taunt:[
          {L:'me',R:'isolde'},
          {if:'beatIsolde', then:[
            ["isolde","Last time I was on the floor by thirty-one. I've been practising staying up. One."]
          ], else:[
            ["isolde","Last time I stopped at twenty-two. Tonight I'm not stopping until you make me. One."]
          ]},
          ["nar","She's already counting. The crowd goes silent, the special silence of people who've come every Thursday for years to see something done perfectly."]
        ],
        win:[
          ["isolde","Hm."],
          ["me","Big hm?"],
          ["isolde","Biggest. Don't let it go to your head. That's where your Wasp Crown goes. No room."]
        ] }
    ],
    prize:{gold:900, xp:1400, title:'Thursday Ranked'} }
]
});})();

