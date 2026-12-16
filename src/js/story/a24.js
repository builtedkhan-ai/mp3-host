/* MEASURED - Part Two, act XXV: Homeward, chapters 169-176. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a24",
 "cast": {},
 "bosses": {
  "a25_cutter": {
   "name": "Captain Holt",
   "title": "Crane's war-cutter, and the hook that swings from it",
   "draw": "ogre",
   "bid": "a25_cutter",
   "hp": 175500,
   "dmg": 419,
   "spd": 110,
   "r": 58,
   "s": 4.0,
   "col": "#cfd6dc",
   "bul": "#f4f7ff",
   "pat": [
    "lunge",
    "fan",
    "chase",
    "summon:pruner",
    "rain",
    "ring",
    "teleport"
   ]
  },
  "a25_keepers": {
   "name": "The Keeper Engine",
   "title": "The first lamp, built again, and still thirsty",
   "draw": "golem",
   "bid": "a25_keepers",
   "hp": 141142,
   "dmg": 435,
   "spd": 60,
   "r": 64,
   "s": 4.4,
   "col": "#e8dcb8",
   "bul": "#ffe9a8",
   "pat": [
    "beam",
    "ring",
    "summon:keeper",
    "spiral",
    "slam",
    "rain",
    "summon:ledgerling",
    "fan"
   ]
  }
 },
 "chapters": [
  {
   "id": "c169",
   "act": 25,
   "title": "Out of Tithe",
   "req": 100,
   "blurb": "Thirty days, a slow ship, and three white sails that sing.",
   "steps": [
    {
     "title": "Out of Tithe"
    },
    {
     "bg": "rootway"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The white island is a smudge behind them. Then a dot. Then nothing. For one whole hour, the Present runs north on a black sea with the Root glowing green under her keel, and nobody chases her."
    ],
    [
     "nar",
     "Pim has the wheel. He's had it since the dock. He says the ship pulls left when he's nervous, and he says it like the ship is a person who should know better."
    ],
    [
     "nar",
     "Hask is down in the galley, banging pans, because Hask cooks when he's scared. Under the wheel, still wrapped in its strip of sailcloth, is Mercer's sword. Nobody has unwrapped it. Tithe said no weapons, and Tithe is still close enough to see."
    ],
    [
     "a3_pim",
     "Thirty days. That's what the old lady said. Thirty days to show her people are kind on a Tuesday."
    ],
    [
     "me",
     "Twenty-nine now. It's past midnight."
    ],
    [
     "a3_pim",
     "Don't. I'm not counting yet. I'll start counting when we're home."
    ],
    [
     "nar",
     "Teo is counting. Of course he is. He's sitting on a coil of rope with his book on his knees, writing a number at the top of a clean page. Thirty. Crossed out. Twenty-nine. He underlines it twice, the way Marrow used to."
    ],
    [
     "nar",
     "Tamsin stands at the stern rail with her grey cloak pulled tight. Her white weight isn't on its chain any more. She took it off on the dock at Tithe and left it on a bollard, very neatly, like a library book on the right shelf. Her neck looks bare without it."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "me",
     "You can sit down. You're allowed to sit, now you're on our side."
    ],
    [
     "p2_tamsin",
     "I'm not on a side. I'm on a boat. It's a different thing."
    ],
    [
     "me",
     "Is it?"
    ],
    [
     "p2_tamsin",
     "Unfortunately, no. It isn't."
    ],
    [
     "nar",
     "She almost smiles. Then she stops, and turns her head, and listens. {N} listens too. There's a sound under the wind. A thin, high hum, like a finger round the rim of a glass."
    ],
    [
     "p2_tamsin",
     "Crane's cutters. They have a song in their sails. Light-sails. They go twice as fast as anything with cloth. I told the Comptroller he'd follow. She said he wouldn't dare."
    ],
    [
     "me",
     "Was she right?"
    ],
    [
     "p2_tamsin",
     "She's usually right. Not tonight."
    ],
    [
     "nar",
     "Behind them, on the black water, three white sails come up out of nothing. Thin as knives. Lit from inside, so they glow like paper lanterns. They're not sailing. They're cutting."
    ],
    [
     "nar",
     "Ulla is up the mast before anyone tells her. Biscuit barks at the sails like they owe her money."
    ],
    [
     "p2_ulla",
     "Three. Long, thin ones. Hooks on the front. Lots of men on deck. Fire-boy, they're going to catch us. They're going really fast."
    ],
    [
     "a8_aran",
     "Pim. Can we outrun them?"
    ],
    [
     "a3_pim",
     "No. But she'll try. She's stubborn. She gets it from you lot."
    ],
    [
     "nar",
     "Dad is already at the forward rail, unhooking the old harpoon mounts Orrel had bolted on in Calder. Three of them, black iron, with brass grips worn smooth by Orrel's hands. Nobody's touched them since the sluice. Dad stops for a second with his hand on the first grip. Then he pulls the cover off."
    ],
    [
     "a8_aran",
     "She'd want them used. She'd want them used well. She'd say something rude about how slow we were."
    ],
    [
     "nar",
     "The first cutter comes alongside with a long white boom swinging out over the gap. Marines in white plate drop down it on hooks, three at a time, onto the Present's deck. They don't shout. Of course they don't. They land, and stand up, and come."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c169b1",
      "name": "The Knife Sails",
      "area": "rootway",
      "tier": 85,
      "mission": "clear",
      "style": "chase",
      "harpoon": 0.18,
      "ally": "a8_aran",
      "waves": [
       [
        [
         "whitemarine",
         12
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "whitemarine",
         14
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
         16
        ],
        [
         "pruner",
         10
        ]
       ]
      ],
      "tip": "A white cutter is alongside. Light the harpoon mounts to hit her hull, and throw the boarders back into the sea."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The third harpoon goes into the cutter's belly with a noise like a bell dropped down a well. Her glowing sail goes dark at once. She tips. The marines still on her boom fall into the gap between the ships, and the Present's hull comes back the other way and closes the gap on them. Nobody comes up."
    ],
    [
     "nar",
     "The marines on the Present's deck turn to run. There's nowhere to run. {N} throws the last of them over the rail, white plate and all, and white plate does not float."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "p2_tamsin",
     "That was one. There are two more. And the next one has him."
    ],
    [
     "me",
     "Crane?"
    ],
    [
     "p2_tamsin",
     "No. Crane doesn't chase. Crane sends. His war-cutter has a captain called Holt, who has never once come home without what he went for. He's the one who carries the hooks."
    ],
    [
     "nar",
     "The second cutter isn't a cutter. It's bigger. A white war-boat with a tall iron frame on the front, like a crane on a dock, and a man standing on a platform at the top of it, forty feet up, swinging a hook on a chain."
    ],
    [
     "nar",
     "The chain comes down across the Present like a whip. It takes off the top of the foremast. Ulla grabs a rope and swings out of the way, with Biscuit in her arms, and lands on the roof of the galley, swearing in the old tongue."
    ],
    [
     "nar",
     "Then the platform tips. It swings out over the Present's deck, and the man on it drops down into the middle of the ship with his hook in one hand and a short white blade in the other. Holt. Big. Calm. A face like a closed door."
    ],
    [
     "nar",
     "He doesn't look at {N}. He looks past him. At Tamsin."
    ],
    [
     "p2_pruner",
     "Envoy Hale. The Auditor has written you off. I'm here to collect."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c169b2",
      "name": "Holt's Hook",
      "area": "rootway",
      "tier": 85,
      "mission": "boss",
      "style": "chase",
      "harpoon": 0.16,
      "boss": "a25_cutter",
      "protect": "p2_tamsin",
      "waves": [
       [
        [
         "whitemarine",
         10
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
         12
        ],
        [
         "pruner",
         8
        ]
       ]
      ],
      "tip": "Holt swings his hook from the war-cutter's frame. Light the harpoons to hurt the war-boat, and keep him off Tamsin."
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "It happens in one second, and {N} will see it for a week."
    ],
    [
     "nar",
     "Holt is down. Beaten, bleeding, on one knee by the mainmast. Then he lifts the short white blade and throws it. Not at {N}. Past him. Low and fast and flat."
    ],
    [
     "nar",
     "Tamsin turns. Too slow. The blade goes into her left arm, high up, by the shoulder, and pins her to the rail."
    ],
    [
     "nar",
     "{N} doesn't think. He just moves. Holt is still on one knee when {N} reaches him. There's a lot of light. Holt goes backwards off the deck, through the rail, into the open sea between the two ships, and the war-cutter's own hook comes swinging back down on its chain and catches him on the way. It takes him under with it. The chain runs out and out, rattling, and then it pulls tight, and the war-cutter heels over hard, and her own weight rolls her. She goes down in the dark with her lit sail still glowing under the water, smaller and smaller, like a lamp dropped down a well."
    ],
    [
     "nar",
     "The third cutter turns away. It doesn't run. It just turns, very neatly, and goes back the way it came, to tell someone."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Dad is already with Tamsin. Hanne is pulling bandages out of her coat. There's a lot of blood on the rail and on the grey cloak and on Dad's hands."
    ],
    [
     "p2_tamsin",
     "Don't pull it out. Not yet. Hanne. Don't let him pull it out."
    ],
    [
     "hanne",
     "Nobody's pulling anything. Sit. Down. Now."
    ],
    [
     "nar",
     "Tamsin sits, because Hanne has a voice for that. She's white as her old weight. She looks at her arm like it's someone else's paperwork."
    ],
    [
     "p2_tamsin",
     "He was aiming at the heart. He missed. I moved. I've never moved fast in my life. I was always the one who stood still."
    ],
    [
     "me",
     "You're going to be fine."
    ],
    [
     "p2_tamsin",
     "You don't know that. You're guessing."
    ],
    [
     "me",
     "Yeah. I am. I'm guessing out loud. It's a thing we do here. You'll get used to it."
    ],
    [
     "nar",
     "It takes Hanne and Dad an hour. The blade comes out. The bleeding stops, mostly. Tamsin doesn't scream. She just holds {N}'s wrist so hard he gets four small bruises in a row, and says \"unfortunately\" twice, very quietly, at the worst bits."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "hanne",
     "She'll live. Don't look at me like that, I'm not being nice. She'll live because the blade went in high. But that arm's not going to work right again. Not all the way. She won't lift much over her head."
    ],
    [
     "me",
     "Does she know?"
    ],
    [
     "hanne",
     "She knew before I did. She's a clerk. She read it off the wound."
    ],
    {
     "choice": [
      {
       "t": "Sit with Tamsin till she sleeps.",
       "note": "You stayed with Tamsin.",
       "set": {
        "p2_tamsin_sat": 1
       },
       "steps": [
        [
         "nar",
         "{N} sits down on the deck next to her with his back on the rail. She doesn't say thank you. She says the ship is leaking slightly, starboard side, low down, and he should tell Pim. He tells Pim. He comes back and sits down again."
        ],
        [
         "p2_tamsin",
         "When I was eleven, they measured me and wrote: steady. Not strong. Not bright. Steady. I liked it. It meant I'd never have to run."
        ],
        [
         "me",
         "You ran tonight."
        ],
        [
         "p2_tamsin",
         "I did. It was horrible. I'd like to never do it again."
        ],
        [
         "nar",
         "She falls asleep in the middle of a sentence, still holding his wrist."
        ]
       ]
      },
      {
       "t": "Go and help Pim fix the mast.",
       "note": "You helped fix the mast.",
       "set": {
        "p2_tamsin_mast": 1
       },
       "steps": [
        [
         "nar",
         "{N} climbs up with Ulla and a hammer and a mouthful of nails. The foremast is a stump. They lash a spar to it, badly, then again, better. Pim shouts directions up from the wheel that are mostly wrong."
        ],
        [
         "p2_ulla",
         "She's crying down there. Tamsin. Not loud. Just a bit."
        ],
        [
         "me",
         "Yeah."
        ],
        [
         "p2_ulla",
         "You should go down."
        ],
        [
         "me",
         "She'd hate that. She'd hate that we saw."
        ],
        [
         "nar",
         "Ulla thinks about this for a whole minute with the hammer in her teeth. Then she nods, because in Kell that's how you love people. You fix their mast and you don't look."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "At dawn, Teo shows {N} the book. A new page. A list in his small neat hand."
    ],
    [
     "teo",
     "Ships after us: three. Ships sunk: two. Crew lost: none. Tamsin's arm: counted as hurt, not lost. Days left: twenty-nine."
    ],
    [
     "teo",
     "I've written Holt down as well. In the sunk column. I wasn't sure if I should. Marrow always said write everything, even the bad men. Especially them. Otherwise you forget what it cost."
    ],
    [
     "log",
     "Out of Tithe. Crane sent three light-cutters after us. We sank two. His captain Holt went down with his own war-boat."
    ],
    [
     "log",
     "Holt threw for Tamsin's heart and hit her arm. She'll live. Hanne says it won't lift high again. Twenty-nine days left."
    ],
    {
     "gain": {
      "gold": 4760,
      "xp": 16280
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "At noon, a lamp flashes from the north. Not from a ship. From the sky. Far away, at the very edge of seeing, white light on a cloud, long and short and short, the way Assessor ships talk to each other across a whole sea."
    ],
    [
     "nar",
     "Tamsin is awake. She reads it from her bed of sailcloth, eyes half shut, her bad arm strapped across her chest."
    ],
    [
     "p2_tamsin",
     "It's from Crane. To every white ship at sea. Not to us. He doesn't talk to us."
    ],
    [
     "me",
     "What does it say?"
    ],
    [
     "p2_tamsin",
     "It says: The Comptroller has made a bet. Let her keep it. I have made a knife."
    ]
   ]
  },
  {
   "id": "c170",
   "act": 25,
   "title": "The Asking Ledger",
   "req": 100,
   "blurb": "A question flashed at the whole world, and forty-one empty boxes.",
   "steps": [
    {
     "title": "The Asking Ledger"
    },
    {
     "bg": "rootway"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Lio has taken over the chart table. Nobody gave it to him. He just put his elbow on it one morning and never took it off."
    ],
    [
     "nar",
     "Orrel's map is pinned flat under four mugs. It's her big sea chart, the one she drew herself over thirty years, with every shore she ever sailed to inked in brown and every shore she only heard about inked in pencil. There are a lot of pencil ones."
    ],
    [
     "a8_lio",
     "Here's the idea. Your dad's idea, really, from the war. Light goes faster than boats."
    ],
    [
     "a8_lio",
     "We don't sail to every shore and ask. We'd be dead before we got to the fourth. We flash. From the masthead. Long and short. Whoever sees it flashes it on. Ship to ship, cliff to cliff, lamp to lamp, all the way round the world."
    ],
    [
     "me",
     "Saying what?"
    ],
    [
     "a8_lio",
     "That's your bit. You're the one who asks."
    ],
    [
     "nar",
     "{N} looks at the chart for a long time. Then he gets a pencil, and a scrap of sailcloth, and writes it out. Crosses it out. Writes it again. Teo reads over his shoulder and doesn't say anything, which is how Teo says it's good."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "me",
     "The white ships say the Flower is coming in twenty-eight days. They say the only way to stop the sea is to take your light. We think there's another way. We don't know if it works. If you want to help, give one spark on the night the Flower opens. Only if you want to. Then flash back how many of you said yes. We'll count you. Every one."
    ],
    [
     "teo",
     "\"We'll count you.\" Good. Put that bit last. People listen to the last bit."
    ],
    [
     "teo",
     "And I'll make a page. One line for each shore. A box for yes, a box for how many. If they don't answer, the box stays empty. We don't fill it in for them. Ever."
    ],
    [
     "me",
     "The Asking Ledger."
    ],
    [
     "teo",
     "Don't call it that. It sounds like a book that lends you money."
    ],
    [
     "nar",
     "It goes into the Ledger as THE ASKING LEDGER anyway, in Teo's capitals, because Lio writes the title while Teo's asleep."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "That night, Dad goes up the mainmast with the big lamp. Nobody argues. He's the lamp-man. His hands are still white at the very tips from Kell, and he's slower on the ladder than he was, and he doesn't let anyone help."
    ],
    [
     "nar",
     "He hooks his good leg round the top yard, lifts the lamp, and starts. Long. Short. Short. Long. The old boat code. The whole message, letter by letter, out into the dark. Then again. Then again."
    ],
    [
     "nar",
     "It takes him forty minutes each time. He does it six times. Nobody answers."
    ],
    [
     "a8_aran",
     "That's fine. That's normal. The sea's big. Light's slow, at the far end."
    ],
    [
     "nar",
     "He does it again the next night. Nobody answers. The next night, still nothing. Teo's page has forty-one lines on it, and forty-one empty boxes."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "On the third night the light brings something. Not an answer. Things. Long pale shapes come up out of the green glow under the keel, drawn by the lamp the way moths come to a window. Root-eels. Hundreds of them. And riding the backs of the biggest ones, slow and white, shapes in robes, holding on."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c170b1",
      "name": "Moths to the Lamp",
      "area": "rootway",
      "tier": 85,
      "mission": "hold",
      "style": "chase",
      "harpoon": 0.2,
      "time": 60,
      "protect": "a8_aran",
      "waves": [
       [
        [
         "rooteel",
         22
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "rooteel",
         18
        ],
        [
         "whitemarine",
         6
        ]
       ],
       [
        [
         "rooteel",
         24
        ],
        [
         "keeper",
         4
        ]
       ]
      ],
      "tip": "The lamp draws everything up from the Root. Hold the deck so the signal never stops. Keep the eels off Dad's mast."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The eels burst when they hit the lamp-light, and the Keepers on their backs go into the sea with them. One Keeper gets as far as the deck. A pale man in white with grey hands. He grabs the mast, right under Dad's feet, and starts to hold it still, and the light in Dad's lamp starts to go dim."
    ],
    [
     "nar",
     "{N} pulls him off by the robe. The man looks at him once with his milk-white eyes. Then he lets go of the mast and holds {N} instead, and it's like being hugged by winter."
    ],
    [
     "nar",
     "{N} burns. Not much. Just enough. The Keeper falls back off the rail, smoking, already grey, and the sea closes over him like a door. Dad's lamp comes back up bright."
    ],
    [
     "a8_aran",
     "Thanks. Don't stop me again. I'm on letter forty."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "At dawn on the fourth day, Ulla screams. She's up the mast with Biscuit and the telescope, and she screams so loud the dog falls off, and Pim has to catch him."
    ],
    [
     "p2_ulla",
     "KELL! That's Kell! That's OUR code! Long-long, short-short-short, that's the hunters' call, that's ours!"
    ],
    {
     "if": "p2_thaw",
     "then": [
      [
       "nar",
       "Far to the north, so far it's just a pinprick on a cloud, a light is flashing. Ulla reads it out, slowly, with her lips moving."
      ],
      [
       "p2_ulla",
       "Brannoch. It says Brannoch. Elder of Kell. Both halves. Three hundred and six. That's everyone. That's everyone in Kell. He said he would. He said if you asked."
      ],
      [
       "nar",
       "She sits down on the yard and cries into Biscuit's fur, very angrily, so nobody can say anything about it."
      ]
     ],
     "else": [
      [
       "nar",
       "Far to the north, a light is flashing. Ulla reads it out, slowly, with her lips moving."
      ],
      [
       "p2_ulla",
       "Bera. Not Grandad. Bera, for the hunters. One hundred and fifty-three. That's the standing half. The ones who stood in the hall."
      ],
      [
       "p2_ulla",
       "Grandad didn't send anything. He wouldn't. He's sitting by the fire. I know exactly how he's sitting."
      ],
      [
       "nar",
       "She doesn't cry. She makes a mark on the mast with her knife. A hundred and fifty-three. Then she sits next to it for an hour, guarding it."
      ]
     ]
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo fills in the first box. His hand shakes. He fills it in anyway, in ink, because ink means you mean it."
    ],
    [
     "nar",
     "The next night, Hush. A tiny light, black-and-white flashes from the bottom of the world. Oke's people don't speak, so they don't use words. They flash hand-shapes, the signs, one at a time, and it takes Lio a whole hour with a lamp and a book to read it."
    ],
    {
     "if": "p2_blame_share",
     "then": [
      [
       "a8_lio",
       "It says... \"Thief.\" Then \"Friend.\" Then a number. Two hundred and twelve. Then \"Thief\" again. I think that last one's a joke? I really hope that last one's a joke."
      ],
      [
       "me",
       "It's a joke. That's Oke. That's how she says it."
      ]
     ],
     "else": [
      [
       "a8_lio",
       "It says \"Child.\" Then a number. Two hundred and twelve. Then nothing else."
      ],
      [
       "me",
       "That's Oke."
      ],
      [
       "a8_lio",
       "Is \"child\" bad?"
      ],
      [
       "me",
       "It's what she called me after. When I said it was all on me. I think it means she's still angry. I think it means she's answering anyway."
      ]
     ]
    },
    [
     "nar",
     "Then three lights that nobody knows. Far to the west, past the brown ink, out in the pencil. Three different lamps, flashing a code that isn't the boat code and isn't the Assessor code. Just a slow, careful copy of Ren's message, back at them, word for word, and then a number at the end. Forty. Nine hundred. Six."
    ],
    [
     "nar",
     "Lio stares at the chart like it's lying to him."
    ],
    [
     "a8_lio",
     "There's nothing there. Orrel's got nothing there. Just a note in pencil: \"Sailors say lights. Never seen.\""
    ],
    [
     "teo",
     "Well. Now we've seen them. I'm writing them down as \"unknown shore one, two, three\". I'm not making up names. They can tell us their names when they want to."
    ],
    [
     "nar",
     "Then, on the seventh night: Calder."
    ],
    {
     "if": "a11_promise_row",
     "then": [
      [
       "nar",
       "It isn't one light. It's a whole cliff. Iron Row lights up from top to bottom like someone poured a bucket of stars down it, and every lamp on it flashes the same thing, over and over."
      ],
      [
       "a8_lio",
       "Iron Row says: Two thousand and forty. You promised us. We promised back."
      ]
     ],
     "else": [
      [
       "nar",
       "It isn't the whole cliff. Just a scatter of lamps along the bottom of Iron Row, low down, near the water."
      ],
      [
       "a8_lio",
       "Iron Row says: Three hundred. Some of us. The rest are scared of the white ships. Sorry. Next time, more."
      ]
     ]
    },
    {
     "if": "rhee_trust",
     "then": [
      [
       "a8_lio",
       "And the harbour. That's the envoy's seal. Rhee. \"Calder's council will give on the night. Ships to follow, if we can.\" He signed it with his whole name. He never signs with his whole name."
      ]
     ]
    },
    {
     "if": "iron_trust",
     "then": [
      [
       "a8_lio",
       "And the mine crews. Shaft Forty. Just a number. Six hundred. No words. They never were big on words."
      ]
     ]
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "By the end of the week, Teo's page has eleven full boxes and thirty empty ones. Teo adds the full ones up, twice, then a third time, and says the number very quietly, and nobody claps, because it's a lot, and it isn't enough yet, and everyone on the deck can feel both at once."
    ],
    [
     "nar",
     "{N} sits on the bowsprit with his legs hanging over the sea. Dad comes and sits next to him, slowly, with his cane across his lap."
    ],
    [
     "a8_aran",
     "You asked, and they answered. That's not nothing."
    ],
    [
     "me",
     "The Saltgate hasn't answered."
    ],
    [
     "a8_aran",
     "The Saltgate's under a Charter. Pruners on every lamp. You can't flash back if somebody's standing on your lamp."
    ],
    [
     "me",
     "Mom would find a way."
    ],
    [
     "a8_aran",
     "Your mother would find a way out of a locked box underwater. Give her a minute. She's busy."
    ],
    [
     "log",
     "We flashed the question to every shore on Orrel's map. Kell answered. Hush answered. Calder answered. Three shores that aren't on any map answered too."
    ],
    [
     "log",
     "Teo has eleven full boxes. Thirty empty ones. The Saltgate hasn't answered at all."
    ],
    {
     "gain": {
      "gold": 4800,
      "xp": 16400
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "On the night of the ninth day, they come round the headland into home water."
    ],
    [
     "nar",
     "The Saltgate is dark. Not asleep-dark. Dark like a room after a funeral. No lights on the Row. No lights on Canal Street. No lights on the wall, just the grey line of it, and the pale shapes of Pruner hoods on top, every fifty paces, like gulls."
    ],
    [
     "a3_pim",
     "There's nobody. Where is everybody? Where's all the lamps?"
    ],
    [
     "nar",
     "{N} doesn't answer. He's looking up."
    ],
    [
     "nar",
     "Because the city isn't all dark. Above the roofs, up the four hundred and twelve steps, at his old school, every window is lit. Every single one. Bright white, cold and even, like the inside of a fridge."
    ],
    [
     "nar",
     "The Collegium is the only light in the Saltgate. And it's pointing at the sea."
    ]
   ]
  },
  {
   "id": "c171",
   "act": 25,
   "title": "Under Charter",
   "req": 100,
   "blurb": "Home, under white chalk. Somebody kept a letter in a drawer.",
   "steps": [
    {
     "title": "Under Charter"
    },
    {
     "bg": "charter"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "They come in without lights, the way smugglers do. Pim brings the Present round the back of the breakwater by memory and swearing, and ties her up at the old fish quay, where nobody has fished for two years."
    ],
    [
     "nar",
     "The Saltgate smells the same. Salt and tar and wet stone and somebody's onions. It smells exactly like home, and it doesn't look like it at all."
    ],
    [
     "nar",
     "Every lamp on the quay has a white chalk mark on it. A circle with a line through. The same mark on every door. On every bollard. On the fish boxes. On the side of the harbour-master's hut, big as a cartwheel."
    ],
    [
     "a8_aran",
     "Counted. That's what it means. Counted and paid for. Every lamp in the city."
    ],
    [
     "me",
     "Who paid?"
    ],
    [
     "a8_aran",
     "Everyone. Every week. That's the Charter."
    ],
    [
     "nar",
     "Notices are pasted on every wall, white paper, black type, very neat. {N} reads one by the light of the moon. THE CHARTER OF THE SALTGATE. Signed for the city by A. Grell, Warden. Then a long list of rules. Lamps lit by licence. Light given by measure. Curfew at ten. Gatherings of more than six, by permit only."
    ],
    [
     "nar",
     "Under it, in pencil, someone has written very small: \"six and a half is fine then\"."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "p2_tamsin",
     "Before you do anything. Anything at all. You need to know the terms."
    ],
    [
     "nar",
     "She's leaning on Hanne, grey in the face, her arm strapped up. She shouldn't be off the boat. She came anyway."
    ],
    [
     "p2_tamsin",
     "The bet has rules. I was in the room. Thirty days. Every shore that wants to gives light, on purpose. Nobody made to. Teo counts it out loud, and Sallow's clerks count it too, and the two counts have to match. If it isn't enough, the Keepers take every shore. And you."
    ],
    [
     "p2_tamsin",
     "And while you're here, the Charter adds its own. No Assessor may lay a hand on you. And you may not use force on Charter ground. Not one broken door. Not one burned notice. Break it by force, and the bet is void, and every Keeper in the world is sent out the same night."
    ],
    [
     "me",
     "So I can't fight them."
    ],
    [
     "p2_tamsin",
     "You can fight anything that attacks you first. You can't start. You can't break in. You have to be... let in."
    ],
    [
     "me",
     "Let in where?"
    ],
    [
     "nar",
     "She doesn't answer. She looks up at the hill. At the white windows."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Mom's house is dark. The door has a chalk circle on it. {N} knocks the old knock, three and one, and nothing happens, and then the door to the cellar steps opens under his feet with a bang, and Mom's head comes up out of the ground like a mole's."
    ],
    [
     "maren",
     "Get down here. All of you. Now. Before the twelve o'clock hood comes round."
    ],
    [
     "nar",
     "Then she sees who it is."
    ],
    [
     "nar",
     "She doesn't hug him. Not straight away. She holds the cellar candle up to his face and just studies it. She looks at his face, then his hands, then the white paper tag still tied round his wrist, then his face again, the way she used to check him for cuts after a shift in the sewers. Then she looks past him at Dad, and at the gap next to Dad where nobody is standing."
    ],
    [
     "nar",
     "Then she pulls them both down the steps by their collars and shuts the cellar door and hugs them so hard {N} hears his own back crack."
    ],
    [
     "maren",
     "You're thin. You're both thin. What have you been eating, rope?"
    ],
    [
     "nar",
     "The cellar is full. There's a table in the middle, the old kitchen table from upstairs, and a bowl on it with a pinch of light in it, softly glowing. The Giving Table. People are sitting round it on boxes and buckets. Bran. Quill. Mrs Fenn with her reading glasses on a string. Mosse in the corner with a blanket. Twenty people, maybe. All talking in whispers."
    ],
    [
     "maren",
     "Six and a half at a time, legally. We count Bran as three, so we're always breaking the law. It keeps us cheerful."
    ],
    [
     "bran",
     "Hello, short stuff. You got taller. Stop that."
    ],
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "Quill tells it. Slowly, in his Hall voice, the one he uses for reading names. When the white ships went south after Hush, others came. Not to fight. To help. That's what they said. The Saltgate was broke and frightened and the sea was a hand higher than last year. So the council signed the Charter. Grell signed it for them."
    ],
    [
     "quill",
     "And it works. That's the thing nobody wants to say in this cellar. It works. The wall holds. Nobody's drowned. The Assessor Keepers sit up there on the wall in their white robes, holding the sea still, and the sea stays still."
    ],
    [
     "me",
     "And the dead? The Saltmere dead in the wall?"
    ],
    [
     "nar",
     "Mom and Quill look at each other."
    ],
    [
     "maren",
     "The wall used to hum. At night. You remember. Like someone singing in another room. That's them. Two thousand of them, all humming."
    ],
    [
     "maren",
     "It's stopped. About a month after the Charter. It doesn't hum any more."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Then the Collegium. Quill doesn't want to say it, so Bran does. The Assessors opened your old school up again. They call it the Charter Academy now. Every young person in the Saltgate gets measured on a brass plate, and the ones who can hold get a place. Free. Room, food, books, money home for the family. Kids queue round the hill for it."
    ],
    [
     "bran",
     "And the first lamp under it. The one you broke, under the kitchens. They built it back. Bigger. Brass and glass. It burns all night. Only students go down to it. They call it being \"called down\". It's an honour."
    ],
    [
     "me",
     "Do they come back up?"
    ],
    [
     "bran",
     "Mostly. Mostly they do. A bit grey round the fingers."
    ],
    [
     "nar",
     "Mrs Fenn takes her glasses off and puts them in her lap and looks at {N}."
    ],
    [
     "a1_clerk",
     "They kept Professor Ashe on. To teach. Your old tutor too, Kestrel, for the books. And Coyle, the drill man, on his bad leg. Everyone else went."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "There's a bang on the cellar door. Three bangs. Then a voice, very calm."
    ],
    [
     "p2_pruner",
     "Gathering of more than six. Open, please. This is the twelve o'clock round."
    ],
    [
     "nar",
     "Mom blows out the candle. In the dark, {N} hears her pick up the frying pan."
    ],
    [
     "p2_tamsin",
     "Don't. Remember the terms. They have to start it. You can't."
    ],
    [
     "nar",
     "The door opens anyway. They don't wait to be let in. Hooded Pruners come down the cellar steps with white lanterns, and the first one's hook is already out, already swinging, already looping for Bran's neck."
    ],
    [
     "me",
     "Okay. That counts as starting."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c171b1",
      "name": "The Twelve O'Clock Round",
      "area": "charter",
      "tier": 86,
      "mission": "protect",
      "protect": "maren",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "whitemarine",
         4
        ]
       ],
       [
        [
         "pruner",
         16
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "pruner",
         20
        ],
        [
         "whitemarine",
         6
        ]
       ]
      ],
      "tip": "The night round came down the cellar steps with hooks out. They started it. Keep the Giving Table and the people round it safe."
     }
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "They fight up the steps and out into the street, because Mom will not have blood on her table. It's quick. Pruners are good with hooks and bad at surprises, and nobody in the white ships ever told them about Bran."
    ],
    [
     "nar",
     "The last two run. One gets as far as the canal. Bran picks up a fish box and throws it, and the Pruner goes into the black water with the box on top of him and doesn't come up. The other tries to blow a whistle. {N} burns the whistle, and the hand with it, and the man goes down screaming on the chalked cobbles, and stops screaming, and stays down."
    ],
    [
     "maren",
     "Well. That'll be the whole Row knowing you're home by breakfast."
    ],
    [
     "me",
     "Sorry."
    ],
    [
     "maren",
     "Don't be. I've been waiting two years for somebody to hit one."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Upstairs, in the kitchen, Mom lights one candle. Just for them. Dad sits down in his chair like his legs have been cut."
    ],
    [
     "nar",
     "By the door, on the hook where it's always been, is a green scarf. Pia's. Nobody's moved it. There's dust on the top fold."
    ],
    [
     "nar",
     "{N} looks at it. Mom sees him look. She doesn't say anything about it. She goes to the dresser instead and gets out an envelope. Good thick paper. A white seal with a circle and a line."
    ],
    [
     "maren",
     "This came. Three weeks after. Addressed to her. I couldn't open it. I couldn't throw it in the stove. I've been moving it from drawer to drawer for a year and a half."
    ],
    [
     "nar",
     "{N} opens it."
    ],
    [
     "nar",
     "The Charter Academy of the Saltgate is pleased to offer Miss Pia Vey a place for the coming term, as a Keeper candidate of the first rank. Room, board, books, and a family stipend. Please present yourself at the Collegium gate."
    ],
    [
     "nar",
     "Signed, in brown ink, in small careful letters: L. Ashe."
    ],
    [
     "maren",
     "She'd have gone. You know she would. She'd have walked up that hill with her chin out, and hated every minute, and been top of the class."
    ],
    [
     "nar",
     "In the drawer, under where it was, there's one more envelope. His. Four winters old. THE BURSARY SEAT IS WITHDRAWN, and under the printed name, in pencil, very small: I'm sorry. E.K."
    ],
    [
     "maren",
     "I kept yours too."
    ],
    {
     "choice": [
      {
       "t": "Put the letter back in the drawer.",
       "note": "You gave Mom the letter back.",
       "set": {
        "p2_letter_mom": 1
       },
       "steps": [
        [
         "nar",
         "{N} folds the letter up along its old lines and puts it back in the envelope and gives it to Mom. She puts it back in the drawer. Then, after a minute, she takes it out again and puts it on the dresser, on top, where she can see it."
        ],
        [
         "maren",
         "There. It's out now. I'm not moving it any more."
        ]
       ]
      },
      {
       "t": "Keep the letter.",
       "note": "You kept the letter.",
       "set": {
        "p2_letter_kept": 1
       },
       "steps": [
        [
         "nar",
         "{N} folds it up and puts it in his coat, in the inside pocket, next to the other paper he carries. Mom watches him do it."
        ],
        [
         "maren",
         "Good. I couldn't hold it any more. You hold it for a bit."
        ],
        [
         "nar",
         "He doesn't tell her it already feels heavy. She knows. She held it for a year and a half."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "Home. The Saltgate signed a Charter. White chalk on every lamp. Mom runs the Giving Table in the cellar. The wall has stopped humming."
    ],
    [
     "log",
     "My old school is the Charter Academy now. Kids get measured, and the ones who can hold get taken. Ashe, Kestrel and Coyle are still up there. Ashe signed Pia's place letter."
    ],
    {
     "gain": {
      "gold": 4840,
      "xp": 16520
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "At dawn, {N} walks to the top of Canal Street, where you can see the hill."
    ],
    [
     "nar",
     "There's a crowd at the bottom of the Collegium steps. Kids, mostly. Sixteen, seventeen. Some with their parents. A clerk in a white coat is pasting a fresh notice on the gate. Big black letters. Still wet."
    ],
    [
     "nar",
     "Tamsin comes up beside him. She reads it faster than he does. She always will."
    ],
    [
     "p2_tamsin",
     "Entrance Examination. Tomorrow. Open to every young person of the Saltgate, sixteen to nineteen, of any rank. Twelve places."
    ],
    [
     "p2_tamsin",
     "And look at the bottom. One place held."
    ],
    [
     "nar",
     "{N} looks up the four hundred and twelve steps. He climbed them every morning for a term. Then a letter came, and he stopped."
    ],
    [
     "nar",
     "She looks at him sideways."
    ],
    [
     "p2_tamsin",
     "How old are you, exactly?"
    ]
   ]
  },
  {
   "id": "c172",
   "act": 25,
   "title": "Sitting Again",
   "req": 100,
   "blurb": "Two hours, nine questions, one brass plate, and a held place.",
   "steps": [
    {
     "title": "Sitting Again"
    },
    {
     "bg": "kagate"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "ka_kestrel"
    },
    [
     "nar",
     "Four hundred and twelve steps. {N} counted them every morning for a whole term, four winters ago, half asleep, with Pia's good pencil in his pocket. They're scrubbed white now. White silk banners hang down the front of the old school, each with a black circle and a line. Over the iron gate, someone has painted out KNOW YOUR MEASURE."
    ],
    [
     "nar",
     "There are two hundred kids on the steps. {N} is the oldest by a year and the tallest by a head and the only one with a burn scar on his neck. Everyone looks at him. A girl with a pink nose and a clipboard of her own whispers \"that's him\" to her mother, and her mother pulls her two steps away."
    ],
    [
     "nar",
     "At the gate, behind a table with a big book open on it, sits a woman in a grey coat with ink on two fingers. She looks up. Her pen stops."
    ],
    [
     "ka_kestrel",
     "Mr. Vey. You've grown."
    ],
    [
     "me",
     "Hi, Tutor Kestrel."
    ],
    [
     "ka_kestrel",
     "Registrar, now. They kept the ones who could count. I signed your letter, you know. The one that took the seat. They gave me a printed one."
    ],
    [
     "me",
     "You wrote sorry on it. In pencil."
    ],
    [
     "ka_kestrel",
     "I meant it. Then I put your file in my drawer and never sent it down to be burned. Withdrawn isn't struck off. A withdrawn boy may sit again. If he's under nineteen."
    ],
    [
     "me",
     "I checked."
    ],
    [
     "nar",
     "She writes very slowly, so he can see. Name: Vey. Then, in the next column: RETURNING. She spins the book round."
    ],
    [
     "ka_kestrel",
     "Under your own name, then. Everyone'll know."
    ],
    [
     "me",
     "Yeah. You walk into a hook, not away from it. Someone taught me that."
    ],
    {
     "bg": "examhall"
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "The exam hall is new. The Charter knocked three old rooms into one to make it, and it's long and cold and very white. A hundred desks in rows, each with a pencil and a paper face down. At the far end, up on a little stage, a brass plate on a stand. Not Quill's old felt-and-brass. This one's new. It's very shiny and it hums."
    ],
    [
     "nar",
     "There's an examiner on the stage. A tall woman in a white robe, with pale eyes like a Keeper's and a silver pencil behind her ear. Her name is on a card: Examiner Voss. She doesn't look at anyone. She looks at a clock."
    ],
    [
     "p2_keeper",
     "You may turn over your papers. Two hours. No talking. Anyone talking will be asked to leave and will not be asked back."
    ],
    [
     "nar",
     "{N} turns over his paper."
    ],
    [
     "nar",
     "Question one: Give the year the first Ledger was written."
    ],
    [
     "nar",
     "He doesn't know. He writes: \"A long time ago. Before my mom.\""
    ],
    [
     "nar",
     "Question two: Explain, in no more than fifty words, why the light of a shore must be measured."
    ],
    [
     "nar",
     "He writes: \"So you know how much there is.\" He looks at it. It's not a bad answer. He hates that it's not a bad answer."
    ],
    [
     "nar",
     "Question three is a sum. A long one. About light per head per week. {N} does it four times and gets four different answers. He writes down the third answer, because it's the one he likes best."
    ],
    [
     "nar",
     "Three desks over, a boy with sticky-up hair is eating his pencil. When he sees {N} looking, he stops, and grins, and does a tiny wave with the pencil. It's Wex. Wex who used to sell rumours on the Row for a penny. Wex who's sixteen now, and has a jaw."
    ],
    [
     "nar",
     "Wex mouths something. It looks like: \"Two for a penny?\""
    ],
    [
     "nar",
     "{N} nearly laughs out loud. Examiner Voss looks up. He turns it into a cough. It's a very bad cough. Wex goes red in the face from not laughing, and has to put his head on the desk."
    ],
    [
     "nar",
     "Then the last question. On its own, at the bottom, with a whole half page of space under it."
    ],
    [
     "nar",
     "Question nine: A Keeper holds still what would otherwise be lost. Describe, in your own words, what you would hold, and why."
    ],
    {
     "choice": [
      {
       "t": "Write the honest answer.",
       "note": "You told the truth on the paper.",
       "set": {
        "p2_exam_honest": 1
       },
       "steps": [
        [
         "nar",
         "{N} looks at the half page for a long time. Then he writes, slowly, in his worst handwriting."
        ],
        [
         "nar",
         "\"I can't hold. I'm a Door. Things go through me. I want to learn how to hold, so that the next time someone has to stand still and hold the sea, it doesn't have to be a sixteen-year-old girl on her own in the dark.\""
        ],
        [
         "nar",
         "He reads it back. Then he adds one more line, smaller."
        ],
        [
         "nar",
         "\"Her name was Pia. She'd have got every question right.\""
        ],
        [
         "nar",
         "He puts the pencil down. His hand doesn't shake. He's surprised by that."
        ]
       ]
      },
      {
       "t": "Write the bold answer.",
       "note": "You wrote what you really think of the Charter.",
       "set": {
        "p2_exam_bold": 1
       },
       "steps": [
        [
         "nar",
         "{N} picks up the pencil and writes, big, across the whole half page."
        ],
        [
         "nar",
         "\"I'd hold the door open. So people can choose. Nobody should be held still for somebody else's sum. Not the sea. Not the dead in the wall. Not kids on a hill.\""
        ],
        [
         "nar",
         "He underlines \"kids\". Twice. Then he signs it, the way he signs things now: {N} Vey, Saltgate. Ask him."
        ],
        [
         "nar",
         "Across the room, Examiner Voss looks up from her clock, right at him, as if she could hear the pencil."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Then the measuring. One at a time, up the steps, palm on the plate."
    ],
    [
     "nar",
     "The plate is quick. It hums, and then a little brass window slides open in the stand, and a card comes out with a word printed on it. Most kids get \"Light\". Some get \"Spark\". The girl with the pink nose gets \"Hold\" and bursts into tears, and nobody can tell if she's happy."
    ],
    [
     "nar",
     "Wex gets \"Fire\". He looks delighted. Then confused. Then he holds the card up to {N} at the back and mouths \"FIRE\" like he's won a pie."
    ],
    [
     "nar",
     "{N} goes up last. The hall goes very quiet. He puts his palm on the cold brass."
    ],
    [
     "nar",
     "It doesn't hum. It sings. One clear high note, and every pencil on every desk in the room rolls a little bit toward him. The brass window slides open. The card comes out. It just has one word on it."
    ],
    [
     "nar",
     "Door."
    ],
    [
     "nar",
     "Examiner Voss takes the card out of the slot before he can. She reads it. Then she lifts her eyes and really sees him for the first time, with her milk-pale eyes, the way a doctor looks at a rash."
    ],
    [
     "p2_keeper",
     "You are on the Ledger. You are marked \"do not allow\". Why are you in my hall?"
    ],
    [
     "me",
     "Your notice says any rank."
    ],
    [
     "p2_keeper",
     "It says any young person of the Saltgate. You are a breach."
    ],
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "a4_ashe",
     "He's both. That's the trouble with people, Examiner. They're always more than one thing."
    ],
    [
     "nar",
     "Professor Linnet Ashe is standing in the side door. Older. Thinner. Her hair is grey now, all of it. She has the same sharp eyes and the same ink on her fingers and a cup of tea in her hand that she's clearly forgotten about."
    ],
    [
     "a4_ashe",
     "I wrote that notice. \"Any rank.\" I meant it. And the Academy's own charter says a candidate who sits the paper sits the practical. Let's see the practical."
    ],
    [
     "nar",
     "Voss looks at Ashe for a long, cold second. Then she taps the brass plate twice with her silver pencil."
    ],
    [
     "nar",
     "The floor under the stage opens. Out of it, unfolding like a paper toy, come the exam constructs. Paper and brass and old ledger pages, all hinged together into shapes of men, with plate faces and pens for fingers. The kids at the front scream and run for the walls."
    ],
    [
     "p2_keeper",
     "Quietly, Mr Vey. This is an examination hall."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c172b1",
      "name": "The Practical",
      "area": "examhall",
      "tier": 86,
      "mission": "clear",
      "style": "vault",
      "rule": "quiet",
      "noise": 25,
      "guards": [
       [
        "ledgerling",
        6
       ]
      ],
      "waves": [
       [
        [
         "ledgerling",
         18
        ],
        [
         "keeper",
         2
        ]
       ],
       [
        [
         "ledgerling",
         20
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "ledgerling",
         22
        ],
        [
         "keeper",
         4
        ]
       ]
      ],
      "tip": "The exam constructs are loose in the hall. Smash them all, but keep it quiet: loud skills bring more of them out of the floor."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last construct comes apart in the air over the front row of desks. Its brass face hits the stage with a noise like a dropped dinner tray. Its ledger pages come down over the whole hall like snow, every one of them blank, and its pen-fingers stick in the floorboards, quivering, in a neat little row."
    ],
    [
     "nar",
     "The kids at the walls are staring. Not at the mess. At {N}. One of the younger ones starts to clap. Then stops, scared, and looks at Voss."
    ],
    [
     "nar",
     "Voss looks at the clock."
    ],
    [
     "p2_keeper",
     "Four minutes. The average is eleven. Twelve of you will be offered places. The rest of you, thank you for your time."
    ],
    [
     "nar",
     "She reads names off a list. Kids gasp and cry and hug their parents. Wex is the eighth name. He punches the air so hard he falls over a chair. The pink-nosed girl is the eleventh, and she doesn't cry this time, she just goes very white."
    ],
    [
     "nar",
     "Eleven names. Voss puts the list down."
    ],
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "a4_ashe",
     "And the twelfth place. The held place."
    ],
    [
     "p2_keeper",
     "The held place is held. For a candidate already on the Keeper list."
    ],
    [
     "a4_ashe",
     "That candidate is dead, Examiner. She died holding the sea up Canal Street so that a hundred people could walk out of it. I'd say she passed."
    ],
    [
     "a4_ashe",
     "I've been asked every week for a year and a half to cross her name out. I haven't. I'm going to give the place to her brother, and you can write to the Auditor about it."
    ],
    [
     "nar",
     "Ashe comes down the hall. She stops in front of {N}, and takes something out of her coat pocket. A small white badge, enamel on brass. A circle and a line, and a number underneath, and the number is not new. The edges are a bit dull. Someone's been keeping it in a pocket for a long time."
    ],
    [
     "a4_ashe",
     "Candidate one-one-seven. It was hers. Now it's yours. Don't lose it, I've only got the one."
    ],
    [
     "me",
     "Why?"
    ],
    [
     "a4_ashe",
     "Because I had her name on a list once, before any of this, and I never got to meet her. I thought I'd like to meet whoever turned up instead."
    ],
    {
     "if": "p2_exam_honest",
     "then": [
      [
       "a4_ashe",
       "And I read your question nine. Quickly. I read everything quickly. \"I want to learn how to hold.\" Good. That's the only good answer anyone gave. You'll have it. Tomorrow. Eight sharp."
      ]
     ],
     "else": [
      [
       "a4_ashe",
       "I read your question nine, too. You underlined \"kids\". Twice. Voss read it as well. You've made a friend for life there. Tomorrow, eight sharp. Don't underline anything else for a week."
      ]
     ]
    },
    [
     "log",
     "Sat for the Collegium again, under my own name. Kestrel kept my file in a drawer. The written paper went badly. The plate said Door. The constructs went to pieces in four minutes."
    ],
    [
     "log",
     "Ashe gave me the held place. Candidate one-one-seven. It was Pia's badge."
    ],
    {
     "gain": {
      "gold": 4880,
      "xp": 16640
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a4_tuck"
    },
    [
     "nar",
     "On the way out, Tuck stops him at the gate and hands him a ring with one key on it. Locker one-one-seven, he says. Then he looks left and right, and leans in, and talks out of the side of his mouth like a man in a play."
    ],
    [
     "a4_tuck",
     "I carry the trays downstairs. Still do. Twelve trays, same as before. Only it's not researchers any more."
    ],
    [
     "a4_tuck",
     "And it's not twelve trays now. It's thirty. And they don't eat much. They don't eat much at all."
    ],
    [
     "nar",
     "Behind them, in the white hall, Examiner Voss is writing on a fresh sheet of paper. {N} can read upside down. He learned it in the Registry, years ago, in a cupboard."
    ],
    [
     "nar",
     "Candidate 117. Door. Recommend: call down early."
    ]
   ]
  },
  {
   "id": "c173",
   "act": 25,
   "title": "Second Term",
   "req": 100,
   "blurb": "Real bread, the same room full of steps, and a desk with a new number on it.",
   "steps": [
    {
     "title": "Second Term"
    },
    {
     "bg": "kaclass"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "wex"
    },
    [
     "nar",
     "It's the same room. Benches rising up in steps toward the back, like seats at a fight. Tall windows down one side, so clean you can see every boat in the harbour. Four winters ago Kestrel stood at the bottom of it and taught Measuring. Now the chalkboard says LEDGER, in white, with a line under it."
    ],
    [
     "nar",
     "{N}'s desk is at the very back, top row, next to the window. Thorne's row, once. Someone has scratched the number 117 into the corner of it with a pin. He doesn't know who. He runs his thumb over it, once."
    ],
    [
     "nar",
     "Wex drops into the desk next to his like a sack of potatoes."
    ],
    [
     "wex",
     "I've got a robe. Have you got a robe? It's got buttons. Real ones. Look. Bone."
    ],
    [
     "me",
     "Wex. Why are you here?"
    ],
    [
     "wex",
     "Free dinner. Free bed. Money home for my gran. And my mum cried when I got in. My mum's never cried. Not even when I set fire to the shed."
    ],
    [
     "wex",
     "Also, rumours. You would not believe the rumours in a place like this. I'm going to be rich by Easter."
    ],
    [
     "nar",
     "The pink-nosed girl sits on {N}'s other side. Her name is Nell Ammery. She's sixteen and she got \"Hold\" on her card, and she sits very still, with her hands flat on the desk, like she's practising already. She doesn't talk. She just keeps looking at the door at the bottom of the room. The one marked DOWNSTAIRS."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "The first lesson is Ledger History."
    ],
    [
     "nar",
     "The teacher is an Assessor clerk called Master Corby. Grey robe, soft voice, chalk on his sleeves. He's very good. That's the worst part. He makes it all sound so sensible."
    ],
    [
     "nar",
     "He draws the world on the board. All the shores, in a ring. Then a dot in the middle: the Root. Then a line from every shore to the dot."
    ],
    [
     "nar",
     "\"Light flows out of the Root,\" he says. \"Light flows back in, when people give. When they stop giving, the Root grows hungry. When it's hungry, it grows. When it grows, the sea comes up. So: we measure. So nobody can stop giving by accident. It's very simple. It's kind, really.\""
    ],
    [
     "nar",
     "Then he draws a little circle at the edge, and rubs it out with his thumb."
    ],
    [
     "nar",
     "\"Saltmere,\" he says. \"Saltmere stopped giving. Saltmere chose to drown.\""
    ],
    [
     "nar",
     "Nobody in the room moves. Nell's hands are white on the desk. Wex has stopped fidgeting."
    ],
    [
     "nar",
     "{N} knows what happened at Saltmere. He's sailed over its roofs at low tide. He's seen its lights stand up out of the Saltgate and hold. He's met a woman who's been dead for two hundred years and still folds her arms like his mother."
    ],
    [
     "nar",
     "The other kids are writing it down. Saltmere chose. A boy in the front row underlines it twice."
    ],
    {
     "choice": [
      {
       "t": "Stand up and say what really happened.",
       "note": "You stood up in class.",
       "set": {
        "p2_class_stood": 1
       },
       "steps": [
        [
         "nar",
         "{N} stands up. The chair scrapes. Thirty heads turn."
        ],
        [
         "me",
         "Saltmere didn't choose. Saltmere got written off. Somebody did a sum, and Saltmere came out too small, and they closed the book on it. I've met the people it drowned. They didn't choose anything. They were in bed."
        ],
        [
         "nar",
         "Master Corby looks up at him with his soft clerk's face. He doesn't get angry. He just nods slowly, and writes something in a little book."
        ],
        [
         "nar",
         "\"Thank you, Candidate one-one-seven. Sit down, please.\""
        ],
        [
         "nar",
         "He sits down. Nell is staring at him like he's set fire to the room. Wex is staring at him like he wants to sell tickets."
        ],
        [
         "wex",
         "That was amazing. You're going to die. That was amazing."
        ]
       ]
      },
      {
       "t": "Stay quiet. Keep your head down for now.",
       "note": "You stayed quiet in class.",
       "set": {
        "p2_class_quiet": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't stand. It's the hardest thing he's done all year. He sits with his hands under the desk, gripping the seat, and he lets Master Corby rub Saltmere out with his thumb, and he says nothing."
        ],
        [
         "nar",
         "He didn't come here to win an argument. He came here to get downstairs."
        ],
        [
         "nar",
         "Next to him, Nell's hands are shaking. Under the desk, without looking, {N} puts out one finger and taps hers. Once. She looks at him. He doesn't look back. But her hands stop shaking."
        ]
       ]
      }
     ]
    },
    {
     "bg": "kaboard"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "wex"
    },
    [
     "nar",
     "Lunch is in the great hall, under the rank board. Benches. Soup. Real bread, still warm, and butter in a dish you can take as much as you want of, which nobody on the Row has seen for two years. Half the class eats like they're about to be caught."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "nar",
     "Halfway through the soup, a skinny boy with red hair going in four directions comes down the hall at a run and skids to a stop at the end of the bench. Davy Haddow. Taller. Same hair. Same mouth, already open."
    ],
    [
     "ka_haddow",
     "You're BACK. They said you went to sea. They said the BOTTOM of the sea. Is that true? Don't answer. Yes. You smell like it."
    ],
    [
     "me",
     "Hi, Davy."
    ],
    [
     "ka_haddow",
     "They read my Glass as a Hold. Nobody's called me down yet. I'm being extremely boring on purpose. You should try it. You won't. You never do."
    ],
    [
     "nar",
     "He sits down without asking, the same as the first day, because nobody else will and that's just math. {N} looks at his fingers. Pink. Not grey. He's ashamed of checking. He checks anyway."
    ],
    {
     "R": "wex"
    },
    [
     "nar",
     "Wex tells a story about the time he sold Mrs Tull's window back to Mrs Tull. He does all the voices. He does Mrs Tull. He does the window. Somehow, he does the window. And {N} laughs. Properly, with his head back, so loud the whole long hall turns round."
    ],
    [
     "nar",
     "He can't remember the last time he laughed like that. Since before Pia. He stops, surprised at himself. Wex looks very pleased."
    ],
    [
     "wex",
     "Still got it. Two for a penny."
    ],
    {
     "bg": "kayard"
    },
    [
     "nar",
     "In the afternoon there's the Ladder, out on the drill yard. Every candidate fights the drill constructs in turn, one round each, and your name goes up the chalk board by the yard gate by how long you last. Voss runs it with a stopwatch and a face like a frozen pond."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "nar",
     "Master Coyle stands at the yard gate, leaning on a cane. The leg never set right."
    ],
    [
     "ka_coyle",
     "Vey. I said I'd watch very carefully next time. When I could."
    ],
    [
     "me",
     "Can you?"
    ],
    [
     "ka_coyle",
     "I can."
    ],
    [
     "nar",
     "The others go first. Wex lasts two minutes and sets one construct's pen-hand on fire, and himself, a bit. Nell lasts forty seconds and doesn't hit anything; she just stands very still, and somehow nothing hits her either, and Voss writes something down."
    ],
    [
     "nar",
     "Then Voss calls one-one-seven. Then she opens all the cages at once."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c173b1",
      "name": "The Ladder",
      "area": "kayard",
      "tier": 87,
      "mission": "survive",
      "time": 60,
      "waves": [
       [
        [
         "ledgerling",
         22
        ]
       ],
       [
        [
         "ledgerling",
         18
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "ledgerling",
         24
        ],
        [
         "keeper",
         4
        ]
       ]
      ],
      "tip": "Voss opened every cage at once. Last as long as you can in the yard and break every drill construct that comes for you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last drill construct runs at him on its pen-feet and he puts it through the yard wall. It goes to pieces against the old stone, brass face first, and the pieces don't get up. When the dust settles, the board has his name at the top, so far above the second name that Wex has to stand on a bench to see it."
    ],
    {
     "R": "ka_thorne"
    },
    [
     "nar",
     "Ansel Thorne is at the yard rail with a white monitor's band on his arm. Still first on his year's board. He looks at the chalk for a long time."
    ],
    [
     "ka_thorne",
     "You stopped missing, Vey."
    ],
    [
     "me",
     "You noticed."
    ],
    [
     "ka_thorne",
     "I always notice. I told you I would."
    ],
    [
     "nar",
     "Voss writes a time on her paper. She doesn't put it on the board. She folds the paper and puts it in her robe."
    ],
    {
     "bg": "kaclass"
    },
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "nar",
     "In the evening, Ashe sends for him."
    ],
    [
     "nar",
     "Her room is up at the very top of the old tower, under the roof. It's tiny. Books on every surface. Books on the bed. A kettle on a little burner, and a cup of tea, cold, with a skin on it."
    ],
    [
     "nar",
     "She doesn't sit down. She hands him a candle."
    ],
    [
     "a4_ashe",
     "Your sister could hold. You can't. The Assessors think that's because you're broken. You're not. You're the other thing. A Door. Things want to go through you. That's not wrong. It's just one half."
    ],
    [
     "a4_ashe",
     "So. Hold that flame still. Not with your hand. With your feet. Doors swing, walls stand. Feet first."
    ],
    [
     "nar",
     "{N} tries. The flame shivers. Bends. Goes out."
    ],
    [
     "me",
     "My dad taught me this. On the ice. Four seconds."
    ],
    [
     "a4_ashe",
     "Your dad was holding it for you. Again."
    ],
    [
     "nar",
     "He gets out the notebook. Maud's. The Keeper's notebook, with its soft grey cover, that he's carried every day since Hush. He's read it fifty times and never understood a line. \"Hold low. Breathe out, not in. Count, so you know you're still here.\""
    ],
    [
     "a4_ashe",
     "Where did you get that?"
    ],
    [
     "me",
     "From someone who held a wave."
    ],
    [
     "nar",
     "Ashe reads three pages without blinking. Then she puts it back in his hands very carefully, like it might burn."
    ],
    [
     "a4_ashe",
     "Then you've had a better teacher than me already. Read it with your feet. Again."
    ],
    [
     "nar",
     "He tries again. Low. Out. Count. One. Two. The flame stands up straight, like it's listening. Three. It goes out."
    ],
    [
     "a4_ashe",
     "Three. Better than your sister's first time, I'd bet. Come back tomorrow."
    ],
    {
     "L": "me",
     "R": "wex"
    },
    [
     "nar",
     "That night, the dormitory is long and dark, and thirty kids breathe in it. {N} lies on his back with the badge in his fist."
    ],
    [
     "nar",
     "Before bed, he took out his pencil-knife, and lifted the lid of his desk, and on the underside, where nobody would ever see it, he wrote her name. Small. In capitals. PIA VEY. Then: Present. Then he closed the lid."
    ],
    [
     "log",
     "First day back on the hill. Davy's a Hold now. Coyle's on a cane, watching. Master Corby teaches that Saltmere chose to drown. Lunch was real bread. I laughed in the hall, out loud. Wex can do a window."
    ],
    [
     "log",
     "Topped the Ladder. Ashe is teaching me to hold, with Maud's notebook. Three seconds."
    ],
    {
     "gain": {
      "gold": 4920,
      "xp": 16760
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Someone shakes him awake. It's Nell. It's still dark. She has her robe on over her nightdress and her face is grey in the moonlight from the window."
    ],
    [
     "nar",
     "{N} looks past her, down the long room. Wex's bed is empty. The covers are thrown back. His bone-button robe is still hanging on the end of it."
    ],
    [
     "nar",
     "Nell holds out a slip of white paper. It was on Wex's pillow, folded once, the way a clerk folds things. Four words, typed, very neat."
    ],
    [
     "nar",
     "Candidate 108. Called down."
    ],
    [
     "me",
     "When?"
    ],
    [
     "nar",
     "Nell shakes her head. She didn't hear anything. Nobody did. Thirty kids in one long room, and nobody heard a boy get out of bed and walk away without his robe."
    ],
    [
     "nar",
     "{N} goes to the end of the dormitory. The door at the far end has no handle on the inside. He never noticed that before. He puts his hand flat on the wood. It's cold. Not winter cold. Cellar cold. The cold of a wall that's been drinking."
    ]
   ]
  },
  {
   "id": "c174",
   "act": 25,
   "title": "Grell",
   "req": 100,
   "blurb": "A spiral stair, a brass plate, and a column full of empty boxes.",
   "steps": [
    {
     "title": "Grell"
    },
    {
     "bg": "kaboard"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "nar",
     "By breakfast, three more beds are empty. Two from the girls' dormitory. One from the boys', a quiet lad called Ossie Brine who got \"Hold\" on his card and cried about it in the washroom."
    ],
    [
     "nar",
     "Nobody says anything at breakfast. The soup comes. The warm bread comes. The butter is in its dish. Everyone eats, and everyone looks at the empty places, and nobody says a word, because that's what you do here. {N} can feel it in the room, like a tide. Don't look. Don't ask. Eat your bread."
    ],
    [
     "nar",
     "He finds Ashe on the stairs of the old tower, with a pile of marking under one arm."
    ],
    [
     "me",
     "Where's Wex?"
    ],
    [
     "a4_ashe",
     "Downstairs. You know that."
    ],
    [
     "me",
     "Where is downstairs?"
    ],
    [
     "a4_ashe",
     "Under the hall. Where the old lamp was. They rebuilt it. I've never been down. Staff don't go down. Only Keepers and the ones who are called."
    ],
    [
     "me",
     "And they come back?"
    ],
    [
     "a4_ashe",
     "They come back in a week. Tired. Quiet. Grey at the fingertips, like they've been handling ash. They say they slept. They say it was warm. Then they go home with a purse of silver for their mothers, and they're very proud."
    ],
    [
     "a4_ashe",
     "That's what I tell myself, {N}. Every term. I've been telling myself it for two years. It gets harder to say."
    ],
    [
     "me",
     "How many have come back?"
    ],
    [
     "nar",
     "She opens her mouth. She closes it. She looks at the marking under her arm like the answer might be on top of the pile."
    ],
    [
     "a4_ashe",
     "Ask the bursar. He keeps the money. Money always knows where people went."
    ],
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "The bursar's office is in the east wing, up a little spiral stair, behind a door with a brass plate. The plate says BURSAR in tall thin letters. Under it, smaller, someone has screwed on a second plate, newer, brighter. A. GRELL."
    ],
    [
     "nar",
     "{N} doesn't knock. Then he remembers. No force. Not one broken door. He stands there with his fist up, feeling stupid, and then he knocks, three times, polite as a lodger."
    ],
    [
     "a6_grell",
     "It's open."
    ],
    [
     "nar",
     "Grell is at his desk, in a soft grey robe now instead of a councillor's coat. The office is lovely. A fire. A window over the harbour. A white ledger open in front of him, and three more stacked by his elbow, and a pen in a little brass stand shaped like a hand."
    ],
    [
     "nar",
     "He looks older than at the Hall. He looks like a man who's been very sure for a long time and is starting to get tired of it."
    ],
    [
     "a6_grell",
     "Candidate one-one-seven. I wondered how long. I signed your place, you know. Ashe wanted it held. Voss wanted it given away. I'm the one who said yes."
    ],
    [
     "me",
     "Why?"
    ],
    [
     "a6_grell",
     "Because I wanted you to see it. The hall. The bread. The warm beds. Children from the Row learning to read the Ledger instead of being afraid of it. This is what I gave the book for, {N}. Look at it. It's good."
    ],
    [
     "me",
     "Where's Wex?"
    ],
    [
     "a6_grell",
     "Candidate one-oh-eight was called down last night. Standard service. Seven days. His family receives four silver on his return."
    ],
    [
     "nar",
     "He says it without looking. He knows it by heart. Then {N} asks the question that Ashe couldn't answer."
    ],
    [
     "me",
     "How many came back?"
    ],
    [
     "nar",
     "Grell turns the white ledger round, so {N} can read it. He's proud of his columns. They're beautiful. Name. Card. Date called. Date returned. Purse paid."
    ],
    [
     "nar",
     "And the last column is mostly empty."
    ],
    [
     "nar",
     "{N} counts. He's not Teo, but he can count. Forty-one names since the Academy opened. Nine with a date in the returned column."
    ],
    [
     "a6_grell",
     "That's... the rest are in service. Extended service. It's in the Charter. Paragraph twelve. Families are paid monthly."
    ],
    {
     "if": "a6_ask",
     "then": [
      [
       "me",
       "You told me you kept my rule. Ask, don't take. Did anyone ask them? Did anyone ask Wex?"
      ],
      [
       "nar",
       "Grell opens his mouth to say yes. Then he looks at the column of empty boxes, and he doesn't say it."
      ]
     ],
     "else": [
      {
       "if": "a6_time",
       "then": [
        [
         "me",
         "You said you couldn't run a city on hope. What's this, then? Thirty-two empty boxes. Is that a sum, or is that hope?"
        ],
        [
         "nar",
         "Grell's pen-hand, on the desk, curls up slowly into a fist."
        ]
       ],
       "else": [
        {
         "if": "a6_threat",
         "then": [
          [
           "me",
           "I said I'd break any lamp you built. I meant it. You built a new one anyway, and you put children in it."
          ],
          [
           "nar",
           "Grell goes white. Not angry white. Sick white."
          ]
         ],
         "else": [
          [
           "me",
           "You smashed your own lamp once, in front of everyone. I remember. Would you smash this one?"
          ],
          [
           "nar",
           "Grell doesn't answer. He's reading his own columns, very slowly, like they're in a language he used to know."
          ]
         ]
        }
       ]
      }
     ]
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "{N} goes to the wall behind the desk. There's an old pipe there, painted over, running down from the ceiling into the floor. Every old building in the Saltgate has them. They carried the light, back when there were lamps."
    ],
    [
     "nar",
     "He puts his ear to it. He holds his breath, like Ashe taught him. Low. Out. Count."
    ],
    [
     "nar",
     "And he hears it. Very faint, a long way down, through the iron. Voices. Hundreds. Not talking. Counting. Slowly. One. Two. Three. The way you count when you're keeping yourself awake."
    ],
    [
     "nar",
     "And under them, closer, a boy's voice, not counting. Saying the same thing, over and over, like a lesson he's trying to learn."
    ],
    [
     "nar",
     "\"Two for a penny. Two for a penny. Two for a penny.\""
    ],
    [
     "nar",
     "{N} steps back from the pipe. His hands are shaking."
    ],
    [
     "me",
     "Put your ear on it."
    ],
    [
     "nar",
     "Grell gets up. He's slow. He puts his ear to the pipe, and his face changes, a piece at a time, like a house falling down."
    ],
    [
     "me",
     "That's the Saltmere dead. The ones who went into the wall to hold it. Two thousand and eleven. You said nobody counted them properly. Somebody's counting them now. They're counting themselves, so they don't forget they're people. And your Keepers are drinking them to keep the wall up. Them and the kids."
    ],
    [
     "a6_grell",
     "No. No, the lamp runs on giving. On the Ledger. The Assessors told me, the giving goes down and..."
    ],
    [
     "me",
     "Nobody gives to a Ledger, Abel. People only give when you ask. So they needed something that doesn't say no."
    ],
    [
     "nar",
     "Grell slides down the wall. He sits on his lovely carpet in his soft grey robe with his back to the pipe, and he puts both hands over his face."
    ],
    [
     "nar",
     "When he takes them away, he isn't sure any more. He just looks old."
    ],
    [
     "a6_grell",
     "I did the sums. I did every sum. I never asked where the number came from."
    ],
    [
     "a6_grell",
     "Tell me what to do. I'm done telling."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Before {N} can answer, the office door opens. It doesn't swing. It's lifted off its hinges from outside."
    ],
    [
     "nar",
     "There are Pruners on the spiral stair, and more behind them, and their white lanterns fill the stairwell like milk. The first one looks past {N} at Grell on the floor, and pulls out a hook, and doesn't say anything at all."
    ],
    [
     "nar",
     "They heard him. Of course they heard him. Pipes carry both ways."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c174b1",
      "name": "The Bursar's Stair",
      "area": "kagate",
      "tier": 87,
      "mission": "protect",
      "protect": "a6_grell",
      "ally": "a6_grell",
      "waves": [
       [
        [
         "pruner",
         14
        ]
       ],
       [
        [
         "pruner",
         10
        ],
        [
         "ledgerling",
         10
        ]
       ],
       [
        [
         "pruner",
         16
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "The Pruners came for the bursar. They attacked first, so you can answer. Keep Grell alive on the stair."
     }
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "The last Pruner tries to run back up the spiral stair, and {N} catches it by the hood and throws it at the window. The glass goes. The Pruner goes with it, out over the harbour, a long way down onto the rocks. Its white lantern falls after it and goes out on the stones."
    ],
    [
     "nar",
     "The stairwell is full of hooks and smashed lanterns. Grell is still on his carpet. He has a cut on his cheek. He hasn't wiped it."
    ],
    [
     "a6_grell",
     "They attacked first. You didn't start it. I'll swear to it. I'll write it down."
    ],
    [
     "me",
     "Write down the forty-one. All the names. Who came back, and who didn't."
    ],
    [
     "nar",
     "Grell is already doing it. On a clean page, in his neat hand, as fast as he can write."
    ],
    [
     "me",
     "Who runs downstairs? Not Voss. Voss just reads the cards."
    ],
    [
     "a6_grell",
     "The Keepers. Six of them. They came on the white ship with the books. They don't eat in the hall. They don't sleep in the beds. I sign for their coal every month and I've never seen them burn any."
    ],
    [
     "a6_grell",
     "There's a door under the great hall. One key. It's not mine. I asked for it once, in my first week, for the inventory. They wrote me a very kind letter saying no."
    ],
    [
     "me",
     "Then we don't need the key."
    ],
    [
     "nar",
     "Grell looks up from his page. For the first time since the Hall, he almost smiles. It's a bad smile, a frightened one, but it's real."
    ],
    [
     "a6_grell",
     "You're going to wait to be asked."
    ],
    [
     "log",
     "Three more beds empty by breakfast. Wex has been called down. Forty-one called since the Academy opened. Nine came back."
    ],
    [
     "log",
     "Grell heard them through the pipe. He didn't know. He wants to help."
    ],
    {
     "gain": {
      "gold": 4960,
      "xp": 16880
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "That evening, at supper, Voss comes into the long hall. She doesn't sit. She walks between the benches with a slip of white paper in her hand, and every child in the hall goes very still, and looks at their soup, and prays it isn't them."
    ],
    [
     "nar",
     "She stops behind {N}. She puts the paper down next to his bread."
    ],
    [
     "nar",
     "Candidate 117. Called down. Tonight."
    ],
    [
     "nar",
     "Across the hall, by the door, Grell is watching. Very slightly, so that only {N} can see it, he nods."
    ],
    [
     "nar",
     "Called down means invited. Invited means let in."
    ]
   ]
  },
  {
   "id": "c175",
   "act": 25,
   "title": "The Dead Speak",
   "req": 100,
   "blurb": "Four hundred stairs down, and a column that needs filling in.",
   "steps": [
    {
     "title": "The Dead Speak"
    },
    {
     "bg": "kaboard"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "They come for him at midnight. Not Voss. A Keeper."
    ],
    [
     "nar",
     "{N} has never seen one this close in a corridor before. It's a woman, maybe. Tall, in white, with a white hood, and her eyes are the colour of milk in a saucer. She doesn't walk like a person. She walks like someone being carried very smoothly by something underneath her robe."
    ],
    [
     "p2_keeper",
     "Candidate one-one-seven. You are called. Please come."
    ],
    [
     "nar",
     "Please. She says please. {N} gets out of bed in his socks and follows her, and thirty kids lie in the dark with their eyes open and don't move."
    ],
    [
     "nar",
     "Down the main stair. Across the great hall, where the benches are stacked and the bread smell is still in the walls. To a door under the stage that he's walked past fifty times and thought was a cupboard."
    ],
    [
     "nar",
     "Grell is waiting by it. He's in his robe, holding a bursar's lantern and a clipboard, like a man doing a stock count at midnight."
    ],
    [
     "p2_keeper",
     "Bursar. You are not called."
    ],
    [
     "a6_grell",
     "Inventory. Coal and candles. I sign for it every month. I've decided I'd like to see it."
    ],
    [
     "nar",
     "The Keeper looks at him a long time with her milk eyes. Then she opens the door, and stands aside for both of them, and they go down."
    ],
    {
     "bg": "lampzero"
    },
    {
     "music": "deep"
    },
    [
     "nar",
     "The stairs go down further than the hill is tall. {N} counts them out of habit, the way Teo would. He loses count at four hundred. It gets warm. Then hot. Then the air is thick and sweet, like a bakery, like the inside of a loaf."
    ],
    [
     "nar",
     "The last time {N} was under the Collegium, he broke a lamp the size of a house, and the whole city went dark."
    ],
    [
     "nar",
     "They've built it again. Bigger."
    ],
    [
     "nar",
     "It isn't a lamp now. It's an engine. Brass and glass and pipe, filling a cave as big as a church. Pipes come into it from every wall, hundreds of them, out of the rock, old iron and new brass, and every pipe is glowing, pale gold, pulsing slowly like a vein."
    ],
    [
     "nar",
     "He knows that gold. He watched it stand up out of the Saltgate wall, two years ago, and hold back the sea. The Saltmere dead."
    ],
    [
     "nar",
     "And around the bottom of the engine, in a ring, there are trays. Long glass trays, like bread trays, on iron legs. Thirty of them. Children in them, asleep, in their nightclothes, with brass cuffs on their wrists and thin pipes running from the cuffs up into the dark."
    ],
    [
     "nar",
     "Their fingertips are grey. Their lips are moving."
    ],
    [
     "nar",
     "Wex is in the fourth one. His bone-button robe is gone. He's thin already, after one night. He's saying it. Two for a penny. Two for a penny."
    ],
    [
     "nar",
     "Up above the trays, set into the engine like faces in a clock, there are six glass windows. And in every window, a Keeper. Pale. Eyes open. Wired in at the neck and wrists. Breathing slowly all together."
    ],
    [
     "nar",
     "The Keeper who brought them walks up the iron steps and climbs into a seventh window, an empty one, and the brass closes around her like a hand."
    ],
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "Voss is at a desk at the foot of the engine, with her stopwatch."
    ],
    [
     "nar",
     "She doesn't look surprised. She looks pleased. Like a teacher whose worst pupil has finally turned up for detention."
    ],
    [
     "p2_keeper",
     "Lie down, one-one-seven. You're a Door. Things go through you. We've never had a Door before. One of you would hold the Saltgate wall for a hundred years. No more children. Think of that. Think how kind."
    ],
    [
     "nar",
     "Grell's lantern is shaking. He's looking at the trays."
    ],
    [
     "a6_grell",
     "I signed for those. Thirty trays. Glass, iron legs. I thought they were for bread."
    ],
    [
     "nar",
     "{N} doesn't lie down. He doesn't run at the engine either. He stands where he is, feet apart, the way Ashe told him. Low. Breathe out. Count."
    ],
    [
     "me",
     "No."
    ],
    [
     "nar",
     "That's all. One word. A polite one. He was called down. He came. He's not breaking anything."
    ],
    [
     "nar",
     "The engine doesn't like the word. The pipes over his head creak and swing down at him like arms, brass cuffs open, reaching for his wrists. The faces in the windows all turn at once."
    ],
    [
     "nar",
     "It came at him first."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c175b1",
      "name": "The First Lamp",
      "area": "lampzero",
      "tier": 88,
      "mission": "boss",
      "boss": "a25_keepers",
      "ally": "a6_grell",
      "waves": [
       [
        [
         "keeper",
         4
        ],
        [
         "ledgerling",
         10
        ]
       ],
       [
        [
         "keeper",
         5
        ],
        [
         "ledgerling",
         14
        ]
       ],
       [
        [
         "keeper",
         6
        ]
       ]
      ],
      "tip": "The Keeper engine reached for you first. Smash it apart. Don't stand still under the cuff-arms."
     }
    },
    {
     "music": "boss"
    },
    [
     "nar",
     "The engine is coming apart. Glass windows cracking, one by one. Keepers sliding out of them onto the iron steps, gasping, pale, alive, tugging wires out of their own necks."
    ],
    [
     "nar",
     "Voss doesn't run. She grabs a cuff-pipe with both hands and shouts at it to hold, hold, keep drinking, and the broken engine does the only thing it still knows how to do. It drinks her. The cuff snaps shut on her wrists. She goes grey to the elbows in a breath, then to the shoulders, then all of her, and the pipe drags what's left up into the machine with a sound like a wet sack going through a mangle. The stopwatch drops on the desk. It keeps ticking."
    ],
    [
     "nar",
     "But the main pipe isn't broken."
    ],
    [
     "nar",
     "It's huge, as thick as a tree, coming out of the far wall where the old Saltgate stone is. Gold light still pours down it into the wreck. The dead are still being drunk. The engine is dying and it's drinking harder, like a man drowning."
    ],
    [
     "nar",
     "{N} goes for it. Grell gets there first."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "He drops his clipboard. He puts both bare hands on the great hot pipe where it joins the engine, and he pulls."
    ],
    [
     "nar",
     "It isn't something a man can do. He does it anyway. His feet slide on the iron. The skin on his palms goes white, then black. The gold light runs up into his arms, the wrong way, filling him up. He screams, once, and he doesn't let go. The joint gives with a crack like a ship's mast, and the pipe swings free of the engine, and all that light that was pouring in just stops."
    ],
    [
     "nar",
     "Grell goes down on the iron with his hands still shaped round the pipe."
    ],
    [
     "nar",
     "{N} gets to him. Grell's arms are grey to the shoulder, hard as pottery. His eyes are open. He's trying to say something. {N} puts his ear down."
    ],
    [
     "a6_grell",
     "Put me in the column. Returned. In my own hand. Don't let anyone else write it."
    ],
    [
     "nar",
     "Then he stops. He doesn't say anything else. He was a councillor and then a bursar, and he did every sum, and the last one was right."
    ],
    [
     "nar",
     "The engine settles into its own glass with a long sigh, and goes dark."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "wex"
    },
    [
     "nar",
     "One by one, the children wake up in their trays."
    ],
    [
     "nar",
     "Wex sits up first. He looks at his grey fingers. He looks at {N}. He looks at the wreck of the engine, and at the dead bursar, and at the steam coming off the broken pipe."
    ],
    [
     "wex",
     "Did I miss lunch?"
    ],
    [
     "nar",
     "{N} laughs. It comes out wrong, like a cough, and then it's crying, and Wex doesn't say anything, just leans over the edge of the tray and puts his head against {N}'s shoulder."
    ],
    [
     "nar",
     "The Keepers are sitting on the iron steps, all seven, in their white robes. Without the engine, they look like what they are. Tired people. One is a boy, younger than Ren. One is an old woman holding her own wrists, rubbing them, like she's been tied up a long time."
    ],
    {
     "L": "me",
     "R": "p2_hester"
    },
    [
     "nar",
     "Then the pipes speak."
    ],
    [
     "nar",
     "Not counting any more. One voice, coming down the broken main pipe from the wall, loud and dry and cross, like a woman calling over a garden fence."
    ],
    [
     "p2_hester",
     "Vey. Is that you making all that noise down there?"
    ],
    [
     "me",
     "Hester."
    ],
    [
     "p2_hester",
     "Something let go of us. All at once. Two thousand of us felt it. We stopped counting. First time in two years. Was that you?"
    ],
    [
     "me",
     "It was a man called Grell. He's dead."
    ],
    [
     "p2_hester",
     "Then we'll say his name. We're good at names. What else? You sound like you've got something else."
    ],
    [
     "nar",
     "{N} closes his eyes. He tells her. The Keeper-Mother in the white robes. Hush. The wave coming over the roofs. How Maud stood in front of it and held it with her bare hands while the people ran, and held it until there was nothing left of her to hold with."
    ],
    [
     "nar",
     "The pipe is quiet for a long time."
    ],
    [
     "p2_hester",
     "My little sister. Taken off the beach with a paper in her pocket. Two hundred years."
    ],
    [
     "p2_hester",
     "Then she held the wave. Good girl."
    ],
    [
     "log",
     "Called down. The first lamp under the hall was built again, as an engine. It drank the Saltmere dead, and the children. It's smashed."
    ],
    [
     "log",
     "Grell pulled the main pipe out by hand. He died. Returned, in his own hand. Wex is alive."
    ],
    [
     "log",
     "Told Hester about Maud."
    ],
    {
     "gain": {
      "gold": 5000,
      "xp": 17000
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "They carry Grell up the four hundred stairs on the bursar's own door, which the Pruners took off its hinges. It takes an hour. Nobody complains."
    ],
    [
     "nar",
     "At the top, the great hall is full of grey light. Dawn. {N} walks out onto the Collegium steps with Grell's clipboard under his arm."
    ],
    [
     "nar",
     "The whole Saltgate is standing at the bottom of the hill."
    ],
    [
     "nar",
     "Thousands of them. In nightclothes, in coats, in fishing boots. They saw the light under the hill go out, in the middle of the night, and they came. Every one of them is holding a lamp."
    ],
    [
     "nar",
     "Not white ones."
    ]
   ]
  },
  {
   "id": "c176",
   "act": 25,
   "title": "Charter Burned",
   "req": 100,
   "blurb": "A key, a bell, a glass case, and a boy with a card that says Fire.",
   "steps": [
    {
     "title": "Charter Burned"
    },
    {
     "bg": "kagate"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "nar",
     "The Collegium gates are shut. Pruners stand behind them, a line of grey hoods, hooks hanging at their belts. On the other side of the bars, the whole Saltgate holds up its lamps and waits."
    ],
    [
     "nar",
     "{N} stands at the top of the steps with a dead man's clipboard and doesn't move. Not one broken door. If he opens those gates by force, the bet is gone, and every Keeper in the world sails the same night."
    ],
    [
     "nar",
     "Ashe comes out of the great hall behind him. She still has chalk on her sleeves. She looks at the crowd, and at the Pruners, and at the gates."
    ],
    [
     "a4_ashe",
     "I'm staff. I have a key. I've had a key for nineteen years and I've never once used it after dark."
    ],
    [
     "a4_ashe",
     "It's an Academy. It's meant to have visitors. Parents' day is in spring, but I think we can bring it forward."
    ],
    [
     "nar",
     "She walks down the steps, through the line of Pruners, like they're furniture. She puts her key in the lock and turns it."
    ],
    [
     "nar",
     "The gate swings open. The Saltgate comes in."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "The Pruners don't wait for orders. A father in fishing boots runs up the steps toward the children coming out of the hall, and the nearest Pruner swings its hook at the back of his neck."
    ],
    [
     "nar",
     "They struck first. Everybody saw."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c176b1",
      "name": "Parents' Day",
      "area": "kagate",
      "tier": 88,
      "mission": "hold",
      "time": 60,
      "waves": [
       [
        [
         "pruner",
         18
        ]
       ],
       [
        [
         "pruner",
         14
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "pruner",
         20
        ],
        [
         "ledgerling",
         10
        ]
       ]
      ],
      "tip": "The Pruners struck at the parents first. Hold the Collegium steps until every child is through."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last Pruner tries to climb the ivy on the old tower to get away from the crowd. It's halfway up when the ivy pulls out of the stone. It comes down head first onto the Collegium steps, and the steps are very old and very hard. It doesn't move after that. Nobody goes to check."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Then the children come out."
    ],
    [
     "nar",
     "Thirty of them, in their nightclothes, blinking, grey to the knuckles. Thirty families push forward to meet them. There's a sound {N} will never forget. Not cheering. Names. Thirty families shouting thirty names at once, and the children shouting back."
    ],
    [
     "nar",
     "Wex's gran gets to him first. She's four foot tall and she hits him round the ear and then she won't let go of him."
    ],
    [
     "nar",
     "Mom comes up the steps through all of it. She doesn't run. She walks, the way she walks to the Giving Table on a Friday. When she gets to {N}, she looks at the clipboard, and at his face, and doesn't ask anything."
    ],
    [
     "maren",
     "Who's this for?"
    ],
    [
     "me",
     "Grell. He's downstairs. On a door. He pulled the pipe."
    ],
    [
     "nar",
     "Mom closes her eyes for a second."
    ],
    [
     "maren",
     "Then he'll have a proper funeral. With soup. He liked my soup. He said it was too salty, every single time, and every single time he had seconds."
    ],
    [
     "nar",
     "Behind her, Teo is standing on the base of a statue, with Counting the dog leaning against his legs like a sack of flour the size of a pony. He's not watching the children. He's counting the lamps in the crowd, one at a time, lips moving, the way he always does when there's too much feeling and he needs a number to hold."
    ],
    [
     "teo",
     "Four thousand and twelve. That's more than the wall ever needed. Nobody asked them. They just came."
    ],
    {
     "L": "me",
     "R": "calloway"
    },
    [
     "nar",
     "The council meets on the Collegium steps, because the Hall is too far and nobody wants to leave."
    ],
    [
     "nar",
     "Calloway has brought her little bell. Of course she has. She rings it, and the crowd hushes down from the top step to the gates."
    ],
    [
     "calloway",
     "Emergency session. The question is the Charter. All those in favour of tearing it up, hands, please. All against."
    ],
    [
     "nar",
     "Five hands for. Five hands against. Some councillors are still frightened. The white ships are still in the harbour. The Comptroller is still across the sea, with her bet."
    ],
    [
     "nar",
     "Five and five. It always comes down to one."
    ],
    [
     "nar",
     "Councillor Abernathy is sitting on the step below Calloway with her hands in her lap and her eyes shut. She's very old now. She's been thinking with her eyes shut for longer than anyone here has been alive."
    ],
    [
     "nar",
     "{N} goes down three steps and kneels next to her, so she can hear him without anyone else hearing."
    ],
    {
     "choice": [
      {
       "t": "Read her the names on Grell's list.",
       "note": "You read Abernathy the forty-one names.",
       "set": {
        "p2_read_names": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't argue. He opens Grell's clipboard and reads."
        ],
        [
         "nar",
         "Every name. All forty-one, in Grell's neat hand. Where they were from. Their cards. The day they were called. Thirty with today's date, returned, in pencil, because Grell never got to write it. Nine from before."
        ],
        [
         "nar",
         "And two with nothing. Two names with no tray. Hal Crabb, from Tannery Lane. Bessie Marsh, from the fish market. He reads those twice."
        ],
        [
         "nar",
         "Councillor Abernathy opens her eyes at Hal Crabb. She knew him. Of course she did. She knows everyone on Tannery Lane."
        ]
       ]
      },
      {
       "t": "Ask her. The way Mom asks.",
       "note": "You asked Abernathy, the way Mom asks.",
       "set": {
        "p2_asked_city": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't argue. Mom never argues at the Giving Table. She asks, and then she waits, and that's all."
        ],
        [
         "me",
         "Councillor. Will you help us? You don't have to. I'm asking."
        ],
        [
         "nar",
         "Abernathy keeps her eyes shut. A minute passes. The whole crowd waits with her. It's very quiet. A gull goes over."
        ],
        [
         "me",
         "Two kids didn't come back at all. One of them was Hal Crabb, from Tannery Lane."
        ],
        [
         "nar",
         "Councillor Abernathy opens her eyes."
        ]
       ]
      }
     ]
    },
    {
     "if": "city_trust",
     "then": [
      [
       "nar",
       "Abernathy looks out at the crowd. At the shopkeepers from Lamp Street, the ones who stood with {N} when everyone called his family spies. She's counting them. She does that."
      ],
      [
       "nar",
       "She puts up her hand. \"For,\" she says. \"Without a deadline. This time I don't need one.\""
      ]
     ],
     "else": [
      [
       "nar",
       "Abernathy looks at {N} a long time. Like she's weighing him. Like she's not sure."
      ],
      [
       "nar",
       "Then she looks at the thirty grey-fingered children on the steps, and she puts up her hand. \"For,\" she says. \"But I'm watching you, Mr Vey. I've been watching your family for eighty years.\""
      ]
     ]
    },
    {
     "music": "triumph"
    },
    [
     "nar",
     "Six to five. It's always six to five."
    ],
    {
     "L": "me",
     "R": "wex"
    },
    [
     "nar",
     "The Charter lives in a glass case in the great hall. A long white sheet, signed at the bottom in brown ink. Two men carry the whole case out onto the steps, and someone breaks the glass, and someone else holds up the sheet so the crowd can see it."
    ],
    [
     "nar",
     "{N} doesn't touch it. He can't. He keeps both hands clasped at his back like a boy waiting to be told off."
    ],
    [
     "nar",
     "Wex looks at the Charter. Then at {N}. Then at his own card, still in the pocket of his nightshirt. FIRE, it says. The one word they gave him."
    ],
    [
     "wex",
     "Can I? I've been practising."
    ],
    [
     "nar",
     "Somebody laughs. Then a lot of people do. Wex holds out one grey finger and the corner of the Charter catches, and burns, slow and yellow, and then all at once, and the ash goes up over the Collegium in the morning wind and blows away out over the harbour where the white ships sit and watch."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin is at the bottom of the steps, her bad arm in a sling. She's watching the ash, very carefully, like a clerk checking a sum."
    ],
    [
     "p2_tamsin",
     "You didn't break it. You were called down. Your teacher let them in. A boy with a \"Fire\" card burned it, after a vote. The bet stands. She'll hate that. She'll also respect it."
    ],
    {
     "bg": "kaclass"
    },
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "nar",
     "That afternoon, Ashe calls him up to the room full of steps. It's empty. The sun comes in the tall clean windows."
    ],
    [
     "nar",
     "She has the big register open on the front desk. The book of every student who ever studied at the Collegium. She turns it round to show him."
    ],
    [
     "nar",
     "On one line, in Ashe's handwriting, from long ago: VEY, PIA. And the space next to it, where you'd mark if someone came to class, is empty."
    ],
    [
     "nar",
     "Ashe takes a pen. She marks it. Present."
    ],
    [
     "nar",
     "On the line under it is VEY, {N}. BURSARY. Across it, in a clerk's red stamp: WITHDRAWN. Ashe draws one neat line through the stamp, and marks that one Present too."
    ],
    [
     "a4_ashe",
     "Your card says Door. I'm signing it anyway. You're a student here again, whether they like it or not. Lessons at nine. Don't be late. Bring the notebook."
    ],
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "The last thing he does that day is go back to the bursar's office. The door is gone. The window is gone. The fire is out."
    ],
    [
     "nar",
     "On the desk, Grell's white ledger is still open at his list. And at the very bottom, under all the children's names, in his neat hand, there's one more line. He must have written it before he went downstairs. Before the lantern. Before the clipboard."
    ],
    [
     "nar",
     "A. Grell, Bursar. Called down (self). Returned."
    ],
    [
     "log",
     "The city came up the hill. Ashe opened the gate. The council voted six to five. Wex burned the Charter. The bet stands."
    ],
    [
     "log",
     "My name is back in the register. Under Pia's. Both Present."
    ],
    [
     "log",
     "Grell wrote his own line. I didn't have to."
    ],
    {
     "gain": {
      "gold": 5040,
      "xp": 17120
     }
    },
    {
     "bg": "kagate"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "At sunset, Lio comes running up the Collegium steps with a sheet of paper. He's been on the lamp-code tower all afternoon, reading the lights from every shore. He's out of breath. His hands are shaking."
    ],
    [
     "a8_lio",
     "They're all saying the same thing. Calder. Kell. The far shores. The ones that never answer. All of them. At the same time."
    ],
    [
     "me",
     "Saying what?"
    ],
    [
     "nar",
     "Lio holds out the paper. Three words, over and over, down the whole page."
    ],
    [
     "nar",
     "THE WATER STOPPED."
    ],
    [
     "nar",
     "{N} turns round and looks out at the harbour. The tide was going out. Now it isn't going anywhere. There's no wind on it. No wave. Not a ripple, as far as he can see, all the way to the edge of the world."
    ],
    [
     "nar",
     "Every sea on the map has gone flat and still. Like something very big has stopped breathing out."
    ],
    [
     "nar",
     "Like it's about to breathe in."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a24_hooks",
   "name": "Loose Hooks",
   "giver": "maren",
   "tip": "Pruners have been creeping round the Row at night with their hooks out. Clear the lanes before the Friday table.",
   "req": 55,
   "area": "charter",
   "tier": 85,
   "mission": "clear",
   "waves": [
    [
     [
      "pruner",
      18
     ]
    ],
    [
     [
      "pruner",
      16
     ],
     [
      "ledgerling",
      8
     ]
    ],
    [
     [
      "pruner",
      22
     ],
     [
      "keeper",
      3
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4800,
    "xp": 10200
   },
   "bg": "charter",
   "intro": [
    {
     "L": "me",
     "R": "maren"
    },
    [
     "maren",
     "Mrs Fenn saw grey hoods in Rope Lane last night. Three of them. They were looking at doors."
    ],
    [
     "me",
     "Looking for what?"
    ],
    [
     "maren",
     "Whose door opens on a Friday. I want them gone before the soup's hot."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "The last Pruner tries to hide in a water butt. {N} drives his heel into the barrel and the staves burst, and the Pruner goes down with the water into the gutter, hook first, and stays there."
    ],
    [
     "maren",
     "Good. Now carry the table up. My back isn't what it was, and neither is yours, whatever you think."
    ]
   ]
  },
  {
   "id": "j_a24_eels",
   "name": "Wreck Water",
   "giver": "a3_pim",
   "tip": "Root-eels are nesting in the wrecks along the Rootway and fouling the Present's hull. Clear them out while Pim scrapes.",
   "req": 58,
   "area": "rootway",
   "tier": 86,
   "mission": "survive",
   "time": 50,
   "style": "chase",
   "harpoon": 0.15,
   "waves": [
    [
     [
      "rooteel",
      14
     ]
    ],
    [
     [
      "rooteel",
      18
     ],
     [
      "unlit",
      4
     ]
    ],
    [
     [
      "rooteel",
      22
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4900,
    "xp": 10400
   },
   "bg": "rootway",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "There's a nest in the old wreck off our bow. Eels as long as the mast. They keep chewing my rudder."
    ],
    [
     "me",
     "How long do you need?"
    ],
    [
     "a3_pim",
     "Long enough to scrape her clean. Don't let them on deck. I just mopped."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The biggest eel gets its head caught in the wreck's broken hatch. {N} brings the hatch down on it. Its body thrashes for a long minute in the black water, then sinks in pieces."
    ],
    [
     "a3_pim",
     "Rudder's clean. Deck's a mess. I'm counting that as a draw."
    ]
   ]
  }
 ],
 "pits": []
});})();
