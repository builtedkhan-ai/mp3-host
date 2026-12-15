  jobs:[
    { id:'j_a3_beans', tip:'Clear the crawlers out of the beans. Firmly.', name:'The Helmet Garden', giver:'teo', req:21, area:'wall', tier:8,
      mission:'clear', waves:[[['spider',8],['bat',6]],[['spider',10],['slime',6]]], boss:null, time:0, reward:{gold:200,xp:520},
      intro:[
        {bg:'wall'},{L:'me',R:'teo'},
        ['nar',"Teo has a second garden. Eleven more helmets on a ledge under Bastion Five, out of the wind. A crack opened there last night."],
        ['teo',"Spiders in the beans. They don't eat them. They just sit in them. That's worse."],
        ['me','Why is it worse?'],
        ['teo','You can\'t be angry at something that\'s only sitting. You just have to ask it to leave. Very firmly.']
      ],
      outro:[
        {L:'me',R:'teo'},
        ['nar','Teo goes along the ledge putting each helmet straight, a quarter turn at a time, until the beans face the light.'],
        ['teo','One of them is bent. It\'ll grow back straight. They mostly do if you leave them alone.'],
        ['think','He didn\'t mean anything by that. I don\'t think. With Teo it\'s hard to tell.']
      ]},
    { id:'j_a3_guardhouse', tip:'Keep the guardhouse quiet while Hanne finds the drawer.', name:'The Duty Ledger', giver:'hanne', req:22, area:'wall', tier:8,
      mission:'survive', time:60, waves:[[['wraith',10]],[['wraith',8],['spider',6]],[['wolf',8]]], boss:null, reward:{gold:220,xp:560},
      intro:[
        {bg:'wall'},{L:'me',R:'hanne'},
        ['nar',"The old guardhouse at Bastion Two flooded in the storm. Nine years of shift records are in a drawer in there."],
        ['hanne',"If it's lost, nobody can prove who stood guard when. Including the ones who never came back."],
        ['me','Can\'t you just copy it out again?'],
        ['hanne',"From what? My memory? My memory's great, Vey, but it doesn't count as proof."],
        ['hanne','I need a minute with a lamp to find the right drawer. Keep the guardhouse quiet for a minute.']
      ],
      outro:[
        {L:'me',R:'hanne'},
        ['nar',"Hanne comes out wet to the waist, holding the record book over her head like a baby at a baptism."],
        ['hanne',"Dry. Mostly. Page forty is ruined, but that was Corporal Lusk's handwriting, so nothing important was lost."],
        ['nar',"She signs for it. There's nobody to sign it over to. She signs anyway, in the box marked \"Received by\"."]
      ]},
    { id:'j_a3_lamps', tip:'Hold the dark end of the wall while the lamps are relit.', name:'Storm Lamps', giver:'marrow', req:24, area:'wall', tier:9,
      mission:'hold', time:75, waves:[[['wolf',8],['bat',8]],[['wolf',10],['wraith',6]],[['drake',2],['wolf',8]]], boss:null, reward:{gold:240,xp:620},
      intro:[
        {bg:'wall'},{L:'me',R:'marrow'},
        ['nar',"All nine storm lamps on the north wall have blown out. Boats coming in at night steer by them."],
        ['marrow',"Someone has to relight them, and someone has to guard that someone, because the hounds love the dark end of the wall."],
        ['me','Which somebody am I?'],
        ['marrow','The second one. Abelard is relighting. He doesn\'t need matches. Don\'t tell anybody.']
      ],
      outro:[
        {L:'me',R:'marrow'},
        ['nar',"Nine lamps on the north wall, burning steady. Out on the water, a coal boat turns just a little and comes in safe."],
        ['marrow','They\'ll never know. That\'s the job. Nobody ever writes to say thank you for the lamp being on.'],
        ['nar','Abelard blows on his fingers, which are not cold, out of habit.']
      ]},
    { id:'j_a3_courier', tip:'Pim and the mail sacks get through. Nothing goes in the canal.', name:'Courier Barge', giver:'a3_pim', req:25, area:'docks', tier:9,
      mission:'protect', protect:'a3_pim', waves:[[['goblin',8],['archer',4]],[['wolf',8],['goblin',6]],[['wraith',10]]], boss:null, time:0, reward:{gold:260,xp:660},
      intro:[
        {bg:'docks'},{L:'me',R:'a3_pim'},
        ['nar',"Pim Larch has a sack of mail and a problem. Thieves have been stopping boats on the Long Canal at night, grabbing anything that looks like money."],
        ['a3_pim','Letters aren\'t money. I keep telling them. They don\'t believe me till they\'ve opened all of them.'],
        ['me','And then?'],
        ['a3_pim',"Then they get mad and throw them in the canal. Somebody's mom is waiting for one of those. I'd like a bodyguard."]
      ],
      outro:[
        {L:'me',R:'a3_pim'},
        ['nar',"The boat docks in the city with every sack dry. Pim sits on the mail, takes her boots off, and stares at her feet like they belong to someone else."],
        ['a3_pim','Knees are fine. I\'m still planning ahead.'],
        ['nar',"She hands him a letter from the top of the sack. His name is on it. Delivering early is against the rules. She doesn't mention it."],
        {"if": "saw_a3_pim", "then": [{"if": "kit_blade", "then": [["nar", "Her eyes stop on his hand. The mark on the palm is still faintly blue."]]}, {"if": "kit_aegis", "then": [["nar", "Her eyes stop on his collar, where a little light still leaks through the shirt."]]}, {"if": "kit_comet", "then": [["nar", "Her eyes stop on his boots, and the streaks of orange up them."]]}, ["a3_pim", "The thieves will say a lamp exploded in the middle of the canal. If anyone asks me, that's what it was. A lamp."], ["a3_pim", "Big lamp."]]}
      ]},
    { id:'j_a3_culvert', tip:'Clear Culvert Four wide enough for a handcart.', name:'Culvert Four, for Carts', giver:'bran', req:28, area:'sewer', tier:10,
      mission:'clear', waves:[[['slime',12],['bat',8]],[['spider',10],['slime',8]],[['golem',3],['slime',10]]], boss:null, time:0, reward:{gold:300,xp:740},
      intro:[
        {bg:'sewer'},{L:'me',R:'bran'},
        ['nar',"Odile wants a second road to Tenpenny. Sewer Four is wide enough for a handcart, if nobody minds the smell and the monsters get moved out."],
        ['bran','Like old times.'],
        ['me','Old times paid forty.'],
        ['bran','Old times paid forty late. This pays nothing on time. Progress.'],
        {R:'wex'},
        ['wex','I\'m coming. I\'m not fighting. I\'m holding the lamp and writing down where the cart has to turn. That\'s a real job.']
      ],
      outro:[
        {L:'me',R:'wex'},
        ['nar',"Wex drew a map of Sewer Four on the back of a betting slip. Every turn. Every low ceiling. A skull where the slimes were, which he says is just decoration."],
        ['wex','I could sell this. After. People are going to want to know the way out of places.'],
        {R:'bran'},
        ['bran','Give it to Odile.'],
        ['wex','I was going to give it to Odile. I was just saying I could sell it. A person can say things.']
      ]},
    { id:'j_a3_clinic', tip:'Keep the door while Ama carries everything upstairs.', name:'Upstairs', giver:'ama', req:31, area:'docks', tier:11,
      mission:'survive', time:70, waves:[[['slime',12],['wraith',8]],[['spider',10],['wraith',8]],[['wraith',14]]], boss:null, reward:{gold:340,xp:820},
      intro:[
        {bg:'clinic'},{L:'me',R:'ama'},
        ['nar',"The water is on Sister Ama's front step and rising. Her supplies are on the ground floor: bandages, bottles, the good scissors, and a jar of something she won't name."],
        ['ama',"Everything goes up one floor. I carry, you guard the door. Monsters are coming up the drains, and they like the smell of medicine."],
        ['me','Why would anything like iodine?'],
        ['ama','I don\'t know. I\'ve never asked them. I\'m a healer, not a naturalist.']
      ],
      outro:[
        {L:'me',R:'ama'},
        ['nar',"The last crate goes upstairs. Ama sits on it, takes off her hood, and fans herself with a notepad."],
        ['ama','Hold your arm out.'],
        ['nar','She presses two fingers to his wrist. The warmth comes. She does not frown this time. She looks almost disappointed.'],
        ['ama','Better. You\'re resting it. I don\'t believe it, but the arm says so.']
      ]},
    { id:'j_a3_registers', tip:'Clear the flooded stacks so the registers can be fished out.', name:'Birth Registers', giver:'varga', req:36, area:'archive', tier:12,
      mission:'clear', waves:[[['wraith',14],['slime',10]],[['mage',6],['wraith',10]],[['golem',4],['wraith',12]]], boss:null, time:0, reward:{gold:420,xp:1000},
      intro:[
        {bg:'archive'},{L:'me',R:'varga'},
        ['nar',"After the flood, the basement archive is still a pond. Eighty years of birth records float in it, slowly turning."],
        ['varga',"Most can be dried. Paper is very stubborn. But something is still living under the shelves, and it doesn't want visitors."],
        ['me','What will you do with them? Dried.'],
        ['varga','Put them back exactly where they were. Then read every one. Then decide what to do.'],
        ['varga','That is the only order I trust any more.']
      ],
      outro:[
        {L:'me',R:'varga'},
        ['nar',"Varga lays the wet records on every flat surface upstairs. Desks. Windowsills. The floor. Thousands of pages, drying in rows like laundry."],
        ['varga','Ward Six. Every child born there for eighty years. Every one Measured once, at sixteen, and never again.'],
        ['nar','She touches a page. She closes her eyes. She does not say whose it is. She stays like that for some time.']
      ]},
    { id:'j_a3_basin', tip:'Clear the bottom steps so the brick barges can cross.', name:'Clearing the Basin', giver:'odile', req:38, area:'basin', tier:13,
      mission:'clear', waves:[[['slime',16],['wraith',10]],[['spider',12],['slime',12]],[['golem',4],['wraith',12]],[['slime',18],['ogre',2,'elite']]], boss:null, time:0, reward:{gold:500,xp:1200},
      intro:[
        {bg:'basin'},{L:'me',R:'odile'},
        ['nar',"The boats can't run until the basin is cleared. Whatever the Crest left behind is still in the mud on the bottom steps, and it bites."],
        ['odile','Bricks are waiting at the Mill Cut. The Row can\'t fix itself without bricks. And I can\'t collect rent off a house with no wall.'],
        ['me','You\'ve been collecting rent?'],
        ['odile','No. But I\'d like the option. Forty a night and a hot dinner. I\'ll pay Thursday.'],
        ['me','You always pay Thursday.'],
        ['odile','I always pay. Sometimes it\'s Thursday.']
      ],
      outro:[
        {L:'me',R:'odile'},
        ['nar','The first brick barge comes across the basin at noon. It goes slowly over the place where the hole was, and nothing happens, and it keeps going.'],
        ['odile','There.'],
        ['nar','She writes something in her ledger. He reads it upside down: "Basin. Cleared. Vey." And underneath, smaller, after a pause: "Good boy."'],
        ['nar','She shuts the ledger before he can say anything. She pays him on Thursday.']
      ]}
  ],

  pits:[
    { id:'p3', name:'Tannery Yard — Unmasked', req:30, entry:0, minCh:24,
      intro:[
        {bg:'pit'},{music:'tourney'},{L:'me',R:'isolde'},
        ['nar',"The Pit is flooded, so the fights have moved up into the tannery yard. A rope ring on the street. Benches from the church. Daylight, which nobody here is used to fighting in."],
        ['nar','Nobody is wearing a mask. Isolde\'s is still on the gatepost where she left it. Somebody has hung a lantern off it.'],
        ['isolde',"Charity night. Every coin goes to Odile for boats and bricks. People pay double to see real faces. That says a lot."],
        ['me','Who\'s on it?'],
        ['isolde','People who used to be the Brisket and the Seagull. And me, at the end, if you get that far. I\'ll count. I can\'t help it.'],
        {R:'a3_caller'},
        ['a3_caller',"Ladies and gentlemen! For the first time ever, with real names, real faces, and real papers, which are all wrong!"],
        ['a3_caller','Fighting out of Lantern Row. Papers: E-minus. You know him. Everybody knows him now. That\'s the problem with him.']
      ],
      outro:[
        {bg:'pit'},{music:'victory'},{L:'me',R:'isolde'},
        ['nar',"The yard empties slowly. People stop on the way out to look at the ring, like something might still be happening in it."],
        ['isolde','Two hundred and six casts across four fights. You stopped holding back somewhere in the second round. I could hear it.'],
        ['me','What does it sound like?'],
        ['isolde','Like someone who\'s stopped apologising.'],
        {R:'odile'},
        ['nar',"Odile counts the money on an upside-down barrel, twice, writes it in her ledger, and underlines it."],
        ['odile','Three barges and half a wall. Half a wall\'s better than none. You can lean on half a wall.'],
        ['log','Fought in the tannery yard. No masks. Everyone watching. Hask, Liesl and Gant didn\'t walk out. Isolde counted. Odile has three barges.']
      ],
      rounds:[
        { opp:'a3_pit_hask', boss:'a3_px_hask',
          taunt:[
            {L:'me',R:'a3_pit_hask'},
            ['a3_pit_hask','First time I\'ve fought without the mask since I was nineteen. My wife\'s in the front row. She\'s never seen me do this.'],
            ['me','What does she think?'],
            ['a3_pit_hask','She thinks I go to a darts club on Fridays. She\'s about to have a lot of questions.']
          ],
          win:[
            ['a3_pit_hask','Ribs again. Same two. You\'ve got a...'],
            ['nar',"He goes down face first on the cobbles and doesn't get up. In the front row, Mrs Dunmore has her hand over her mouth. She doesn't take it away."]
          ]},
        { opp:'a3_pit_liesl', boss:'a3_px_liesl',
          taunt:[
            {L:'me',R:'a3_pit_liesl'},
            ['a3_pit_liesl','I want it on record I\'ve given all the hats back. Except one. It was a very good hat.'],
            ['me','Whose hat?'],
            ['a3_pit_liesl','A Registry clerk\'s. He came to watch the card. He\'s on the third bench. He hasn\'t noticed. I\'m wearing it.']
          ],
          win:[
            ['nar',"Her staff snaps in two. She falls back into the rope and slides down it."],
            ['a3_pit_liesl','Fine. Fine. Good. You can have the hat.'],
            ['nar',"The stolen hat tips down over her eyes. She doesn't push it back up. Nobody takes it off her when they carry her out."]
          ]},
        { opp:'a3_pit_gant', boss:'a3_px_gant',
          taunt:[
            {L:'me',R:'a3_pit_gant'},
            ['a3_pit_gant','Fifty-one years I lit the lamps on the Row. Your mother used to hold you up to the window to watch the sparks.'],
            ['me','She told me. I don\'t remember.'],
            ['a3_pit_gant','I do. You never caught one. Let\'s see if you can now.']
          ],
          win:[
            ['nar',"Gant's bowstring snaps. The last shot takes him off his feet and drops him across a creaky church bench."],
            ['a3_pit_gant','Caught them all. Every one. Your mother would have been pleased.'],
            ['nar',"His eyes stay open, looking up at the street lamps he lit for fifty-one years. Somebody else lights them that night."]
          ]},
        { opp:'isolde', boss:'a3_px_tally',
          taunt:[
            {L:'me',R:'isolde'},
            ['isolde','Nine years in a mask, counting. I want to see what I am in daylight. So do you, I think.'],
            ['me','Are you going to count?'],
            ['isolde','Out loud. Every one. It\'s the only way I know to stop being afraid of a number.']
          ],
          win:[
            ['isolde','Ninety-four. You did it in ninety-four. I was going to say a hundred.'],
            ['nar',"She sits on the ground with her red hair loose, laughing at nothing. The way people laugh when they finally put down something heavy they carried for years."],
            ['isolde','I\'m C. Says so on my papers. I think I\'d like that framed.']
          ]}
      ],
      prize:{gold:1200, xp:1600, title:'E-minus'} }
  ]
});})();

