/* MEASURED - Part Two, act XX: Kell, chapters 126-133. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a19",
 "cast": {},
 "bosses": {
  "a20_icewyrm": {
   "name": "The White Worm",
   "title": "Under the snow, it hears you walk",
   "draw": "drake",
   "bid": "a20_icewyrm",
   "hp": 111000,
   "dmg": 308,
   "spd": 122,
   "r": 58,
   "s": 4.0,
   "col": "#d8e6ee",
   "bul": "#bfe9ff",
   "pat": [
    "chase",
    "slam",
    "summon:frostthing",
    "lunge",
    "teleport",
    "ring",
    "rain"
   ]
  },
  "a20_postguard": {
   "name": "The Post Guardian",
   "title": "Made of the stone it guards",
   "draw": "golem",
   "bid": "a20_postguard",
   "hp": 112500,
   "dmg": 310,
   "spd": 72,
   "r": 60,
   "s": 4.2,
   "col": "#eeeee8",
   "bul": "#fff8e6",
   "pat": [
    "slam",
    "beam",
    "ring",
    "summon:keeper",
    "lunge",
    "spiral",
    "fan"
   ]
  },
  "a20_brannoch": {
   "lives": true,
   "name": "Elder Brannoch",
   "title": "The hunters' trial. Seventy-three, and huge.",
   "draw": "person",
   "hp": 70200,
   "dmg": 318,
   "spd": 150,
   "r": 24,
   "s": 1.5,
   "col": "#5c4130",
   "bul": "#f2f2ee",
   "pat": [
    "lunge",
    "slam",
    "fan",
    "chase",
    "ring",
    "lunge",
    "rain"
   ],
   "cast": "p2_brannoch"
  },
  "a20_mercer": {
   "lives": true,
   "name": "Mercer",
   "title": "In the white, he is already waiting.",
   "draw": "person",
   "hp": 72000,
   "dmg": 323,
   "spd": 182,
   "r": 22,
   "s": 1.4,
   "col": "#dcdfe3",
   "bul": "#ffffff",
   "pat": [
    "teleport",
    "lunge",
    "fan",
    "chase",
    "beam",
    "ring",
    "teleport",
    "spiral"
   ],
   "cast": "p2_mercer"
  }
 },
 "chapters": [
  {
   "id": "c126",
   "act": 20,
   "title": "Ulla's Dogs",
   "req": 100,
   "blurb": "Six dogs, one sled, and a girl who doesn't laugh. Something under the snow has been eating the dogs.",
   "steps": [
    {
     "title": "Ulla's Dogs"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "In Kell, nobody has moved for a long time."
    ],
    [
     "nar",
     "Low black houses of old ship timber, turf roofs under a foot of snow. A street of packed ice. And all along it, people standing still."
    ],
    [
     "nar",
     "A man with a bucket, halfway to his door. The water in it is solid. Two kids in a snowball fight, one throwing, one ducking. The snowball is still in the thrower's hand. Frost on their eyelashes. They didn't have time to be scared."
    ],
    [
     "think",
     "They aren't dead. Lio says they aren't dead. They just aren't anything else, either."
    ],
    [
     "nar",
     "Dad is going from house to house with a box of little clay fish-oil lamps. He fills one, lights it, and sets it down next to whoever is standing there. On the step. By the bucket man's boots. His cane slips on the ice every third step."
    ],
    [
     "me",
     "Dad. They can't see them."
    ],
    [
     "a8_aran",
     "You don't know that."
    ],
    [
     "me",
     "They're frozen."
    ],
    [
     "a8_aran",
     "So were you, for a while. After your sister. You couldn't see much either. Your mother kept the lamp on anyway."
    ],
    [
     "nar",
     "{N} doesn't answer that. He hasn't answered much, since the night on Canal Street. Words come up and stop somewhere around his throat, like the water in the bucket."
    ],
    [
     "nar",
     "Dad holds out a lamp. Not asking. Just holding it out, the way he holds out everything."
    ],
    [
     "a8_aran",
     "Here. Hold this while I do the next one. You don't have to talk. Just hold it."
    ],
    [
     "nar",
     "So {N} holds it. They go down the whole street like that. Forty little flames by the end, in the blue morning, beside forty people who don't know they're there. It doesn't do anything. It's the first thing in weeks that doesn't feel stupid."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "At the end of the street is a long hall with a carved door. On its step stands an old man with a white beard to his belt and a bear-fur cloak, one finger pointing out to sea, mouth open. He was shouting at something when it got him."
    ],
    [
     "nar",
     "Ulla is sitting by his boots, her back against his frozen legs. Twelve. Fur hood, a spear across her knees with a tip of black glass. She's telling the old man about her morning."
    ],
    [
     "p2_ulla",
     "...and Biscuit ate a whole fish, head and all, and then she was sick on Mags. Mags didn't even get up. That's how tired Mags is."
    ],
    [
     "nar",
     "She sees {N} watching. She stops. Her face goes flat, like a door shutting."
    ],
    [
     "p2_ulla",
     "What."
    ],
    [
     "me",
     "Nothing. Sorry. Who is he?"
    ],
    [
     "p2_ulla",
     "Mine. Don't light a lamp by him. He hates fuss."
    ],
    [
     "nar",
     "She whistles through two fingers, so loud {N} feels it in his teeth. Six big patchy dogs come round the hall at a run, dragging a long low sled. The one at the front has one ear up, one ear down, and a face like she's planning a crime."
    ],
    [
     "p2_ulla",
     "That's Biscuit. She's the lead. Don't feed her. She'll love you and then she'll never stop."
    ],
    [
     "me",
     "What do you want?"
    ],
    [
     "p2_ulla",
     "Meat. The dogs need meat. You're coming."
    ],
    [
     "me",
     "Why me?"
    ],
    [
     "p2_ulla",
     "Because you're warm. Dogs like warm. And you're the only one off your ship that isn't old."
    ],
    [
     "nar",
     "Teo, coming up the street behind {N} with an armful of firewood, stops."
    ],
    [
     "teo",
     "I'm not old."
    ],
    [
     "p2_ulla",
     "You're a tree. Trees are old. Everybody knows that."
    ],
    [
     "nar",
     "Teo thinks about this for a long moment. Then he nods slowly, like she's made a fair point, and walks off with the firewood."
    ],
    [
     "p2_ulla",
     "Something under the snow ate three of my dogs this month. The hunters called it the white worm, when there were hunters. It got bigger when the post started drinking."
    ],
    [
     "p2_ulla",
     "I'm going to kill it. You're going to help. Get on."
    ],
    {
     "bg": "iceline"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "A Kell sled isn't built for sitting on. It's built for meat. {N} lies on it on his front, holding two leather loops, while Ulla runs behind shouting at the dogs in words that sound like coughing."
    ],
    [
     "p2_ulla",
     "Hup! HUP. Biscuit, LEFT. Fire-boy, lean!"
    ],
    [
     "me",
     "Which way?"
    ],
    [
     "p2_ulla",
     "LEFT."
    ],
    [
     "nar",
     "{N} leans right. The sled goes up on one runner and throws him head first into a drift, up to the waist."
    ],
    [
     "nar",
     "Then something big and warm and very pleased with itself sits down on him. Biscuit. She has come all the way back down the line, dragging the other five, just to sit on his back."
    ],
    [
     "nar",
     "From above him comes a sound nobody has made in Kell for a long time. High and wild, like a gull. Ulla is laughing, bent double on the ice. {N} gets his head out, snow up his nose. She laughs harder."
    ],
    [
     "p2_ulla",
     "Your... your FACE. You look like a seal that's been told bad news."
    ],
    [
     "nar",
     "Then she stops. All at once, like she's been caught stealing. She looks back across the ice toward the town, and the long hall, and the old man on the step."
    ],
    [
     "p2_ulla",
     "Don't tell anyone."
    ],
    [
     "me",
     "Who would I tell? Everyone here's frozen."
    ],
    [
     "p2_ulla",
     "...That's not funny."
    ],
    [
     "nar",
     "A pause. Biscuit yawns on {N}'s back."
    ],
    [
     "p2_ulla",
     "It's a bit funny."
    ],
    [
     "nar",
     "Something moves in {N}'s chest. Not a laugh. The place where a laugh would go. He hasn't felt it since the water came up the Row."
    ],
    [
     "think",
     "Pia would have laughed till she fell over. She'd have drawn it. Me, upside down. Biscuit on top, with a crown."
    ],
    [
     "nar",
     "Then Biscuit gets off him, fast, every hair standing up. Over the blue ridge come small white things on too many legs. Frost-things. Behind them, ice wolves, thin as rakes, and starving."
    ],
    [
     "p2_ulla",
     "Fire-pots. Quick."
    ],
    [
     "nar",
     "Ulla smacks three clay pots down into the snow in a wide ring and knocks the lids off. Coals and fish oil. They catch with a soft whump."
    ],
    [
     "p2_ulla",
     "Kell hunters always carry fire. Stay near it. Out there, the cold gets in your legs first. Then it gets in everything."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c126b1",
      "name": "Wolves on the Ice",
      "area": "iceline",
      "tier": 63,
      "mission": "survive",
      "style": "cold",
      "braziers": 3,
      "chill": 4,
      "time": 60,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "frostthing",
         16
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "frostthing",
         10
        ],
        [
         "frostthing",
         14
        ]
       ],
       [
        [
         "frostthing",
         20
        ],
        [
         "frostthing",
         8
        ]
       ]
      ],
      "tip": "Hunger came over the ridge. Stay close to the fire-pots: the cold slows you, then hurts. Keep Ulla's sled in one piece."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "When it's over, the snow inside the ring is pink and trampled flat."
    ],
    [
     "nar",
     "The frost-things broke like dropped plates, legs still kicking on the ice after. The wolves didn't stop coming until they couldn't. The last one went for Ulla's throat, and she put the glass spear through its open mouth and out the back of its neck, and held it there, teeth gritted, till it stopped."
    ],
    [
     "nar",
     "She pulls the spear out. Her hands are shaking. She stamps on the snow so he won't see."
    ],
    [
     "nar",
     "She bends to strap a body onto the sled. That's when {N} sees her fingertips, bare where she pulled her mitts off. White at the ends. Grey, nearly. Like candle wax."
    ],
    [
     "nar",
     "{N} grabs her hands. He doesn't decide to. He just has them, pressed hard between his own, pushing a spark in, his heart going like a drum."
    ],
    [
     "p2_ulla",
     "Hey. HEY. What are you doing?"
    ],
    [
     "me",
     "Your fingers. They're grey. Your fingers are going grey."
    ],
    [
     "p2_ulla",
     "It's cold. That's what cold does. You put them in your armpits. Everyone knows that."
    ],
    [
     "nar",
     "He lets go. Her fingers are pink again, steaming a little in the air. She looks at him like a hunter reading tracks."
    ],
    [
     "p2_ulla",
     "Who went grey?"
    ],
    [
     "nar",
     "{N} doesn't answer. Ulla doesn't ask again. She puts her mitts back on and goes back to the wolves."
    ],
    [
     "nar",
     "Then the ice under the sled moves."
    ],
    [
     "nar",
     "The whole floe humps up like a back stretching. Biscuit throws herself against the traces and drags the team ten feet sideways, just as the ice where they stood bursts up in a fountain of snow."
    ],
    [
     "nar",
     "The white worm comes up out of the hole, thick as a house is wide. No eyes. Its mouth is a ring, and inside it more rings, all full of teeth, all turning. Caught on one tooth hangs a small leather dog collar with a bit of blue thread."
    ],
    [
     "p2_ulla",
     "...That's Nettle's."
    ],
    [
     "nar",
     "Ulla picks up her spear. Her face has gone very calm and very old."
    ],
    [
     "p2_ulla",
     "I'm going in. Don't stop me."
    ],
    {
     "choice": [
      {
       "t": "\"Then we go in together. It's your hunt.\"",
       "note": "On the ice, you told Ulla the white worm was her hunt and you'd fight beside her. She nodded once, like a hunter.",
       "set": {
        "p2_ulla_hunt": 1
       },
       "steps": [
        [
         "me",
         "I won't stop you. It's your hunt. I'll just be next to you. Annoyingly close."
        ],
        [
         "p2_ulla",
         "...Fine. Stay on my left. Don't do anything stupid."
        ]
       ]
      },
      {
       "t": "\"Take the dogs back to the fire. I've got it.\"",
       "note": "On the ice, you told Ulla to keep the dogs safe while you fought the white worm alone. She hated it. She did it anyway.",
       "set": {
        "p2_ulla_dogs": 1
       },
       "steps": [
        [
         "me",
         "Take the dogs back to the fire-pots. If it gets the team, you've got no sled, and no way home, and nobody to sit on me."
        ],
        [
         "p2_ulla",
         "It ate MY dogs."
        ],
        [
         "me",
         "And I'm going to make it sorry. Please. Hold the dogs."
        ],
        [
         "nar",
         "Ulla stares at him, hard. Then she grabs Biscuit's harness and hauls the team back to the fire, swearing at every step."
        ]
       ]
      }
     ]
    },
    {
     "music": "boss"
    },
    {
     "if": "p2_ulla_hunt",
     "then": [
      {
       "battle": {
        "id": "c126b2",
        "name": "The White Worm",
        "area": "iceline",
        "tier": 63,
        "mission": "boss",
        "style": "cold",
        "braziers": 3,
        "chill": 4,
        "boss": "a20_icewyrm",
        "ally": "p2_ulla",
        "waves": [
         [
          [
           "frostthing",
           14
          ],
          [
           "frostthing",
           6
          ]
         ]
        ],
        "tip": "Boss! The white worm moves under the ice. When the snow humps up, get away from it. Keep near the fire."
       }
      }
     ],
     "else": [
      {
       "battle": {
        "id": "c126b3",
        "name": "The White Worm",
        "area": "iceline",
        "tier": 63,
        "mission": "boss",
        "style": "cold",
        "braziers": 3,
        "chill": 4,
        "boss": "a20_icewyrm",
        "waves": [
         [
          [
           "frostthing",
           14
          ],
          [
           "frostthing",
           6
          ]
         ]
        ],
        "tip": "Boss! The white worm moves under the ice. When the snow humps up, get away from it. Keep near the fire."
       }
      }
     ]
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At the end, the worm comes up one last time, straight under {N}, mouth wide, all its rings turning."
    ],
    [
     "nar",
     "He doesn't jump away. He drops into it. Down past the first ring of teeth, a hand on each side of its throat, and he lets everything go."
    ],
    [
     "nar",
     "The worm lights up from inside like a paper lantern, tail to mouth. Then it splits, all down its length, with a sound like a lake breaking in spring. Two long grey halves slide back into the black water under the ice, steaming. {N} climbs out of the hole on his elbows, soaked, with three dog collars in his fist."
    ],
    [
     "nar",
     "He holds them out. Ulla takes them. She doesn't say thank you. She threads them onto the strap of her spear, one, two, three, and pulls the knot tight with her teeth."
    ],
    [
     "p2_ulla",
     "Pip. Rook. Nettle."
    ],
    [
     "nar",
     "She says the names like she's counting them home."
    ],
    {
     "gain": {
      "gold": 3040,
      "xp": 11120
     }
    },
    [
     "log",
     "Kell. A whole town stopped between one step and the next. Dad lit a lamp by every one of them. I held it. It was the only thing I've done in weeks that made sense."
    ],
    [
     "log",
     "Ulla's dogs. I fell off the sled and she laughed, and then she was angry that she laughed. The white worm went in two halves under the ice. She took her dogs' collars back."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "They head home with the sun going down red and a sled full of wolf. Halfway back, under the hill, Biscuit stops dead."
    ],
    [
     "nar",
     "There are two lines in the snow, long and straight, like something heavy dragged on a rope. Boot prints beside them. Many. Neat. In step."
    ],
    [
     "nar",
     "And every few yards, in the drag-line, a deep curved scrape. The shape of a hook."
    ],
    [
     "p2_ulla",
     "That's the post road. Up to the white stone. Nobody walks the post road."
    ],
    [
     "me",
     "The outpost is finished. There's nobody left out there."
    ],
    [
     "nar",
     "Ulla crouches down. She touches one of the prints with a bare finger, then sniffs it, like the dogs do."
    ],
    [
     "p2_ulla",
     "These are fresh. This morning. And they came from the sea, not the outpost."
    ],
    [
     "p2_ulla",
     "Kell hunters don't drag hooks."
    ]
   ]
  },
  {
   "id": "c127",
   "act": 20,
   "title": "The Tithe-Post",
   "req": 100,
   "blurb": "A white stone on the hill, older than Kell. It hums. It's full.",
   "steps": [
    {
     "title": "The Tithe-Post"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "The crew has taken over the dog house. It's the only building in Kell with nobody frozen in it, and it's warm, because twenty dogs sleep in a heap at one end. It smells exactly how you'd think."
    ],
    [
     "nar",
     "Orrel sits closest to the fire, on an upturned bucket, sewing a sail. She has been sewing it since the ice line. It is meant to be a storm sail. It looks like a map of somewhere nobody would want to go."
    ],
    [
     "nar",
     "{N} tells them about the tracks. Hooks, dragged. Boots, in step. Up the post road."
    ],
    [
     "a9_orrel",
     "Then they've gone to read it."
    ],
    [
     "me",
     "Read what?"
    ],
    [
     "a9_orrel",
     "The post. Boy, every tithe shore has one. A white stone on a hill, where everyone can see it. Every winter it takes its share. A pinch from every house. Then it sends it down."
    ],
    [
     "me",
     "Down where?"
    ],
    [
     "a9_orrel",
     "Down to the Root. Back into the dark, where it can't grow anything. That's what pruning is. Not hooks. Hooks are for people who argue."
    ],
    [
     "nar",
     "Lio has the big hall door's carvings copied out on a long strip of sailcloth. He unrolls it across the floor, between the dogs. Rows and rows of tiny marks. Little houses. A tall stone on a hill. Lines going from every house up to the stone, and one thick line going from the stone down into the sea."
    ],
    [
     "a8_lio",
     "It's a bill. Three hundred winters of it. Every year, every house, one mark each. They carved their own tithe on their own front door, so nobody could say they hadn't paid."
    ],
    [
     "a8_lio",
     "The last row is different. Every house, every mark, all at once. Then nothing."
    ],
    [
     "hanne",
     "This year. It took everything this year."
    ],
    [
     "nar",
     "Hanne has her feet in a bucket of warm water and her notebook on her knees. She looks up at {N} and doesn't say the next part. Nobody does. They all know it. Lio found it in the Assessors' own lamp-code, on the way south. The north stopped paying. So the south pays double."
    ],
    [
     "think",
     "The north stopped paying because of me. Because I gave it all back."
    ],
    [
     "think",
     "So this street is mine too. The bucket man. The snowball kids. Mine."
    ],
    [
     "nar",
     "Dad is in the corner, oiling his cane. He hasn't said a word since the tracks came up. Now he stands."
    ],
    [
     "a8_aran",
     "I'm coming up the hill."
    ],
    [
     "me",
     "No. Your leg. It's a mountain, Dad, and it's dark, and there are hooks."
    ],
    [
     "a8_aran",
     "I've climbed worse with this leg. Two thousand steps of worse. Somebody has to carry a lamp. I'm the lamp-man."
    ],
    [
     "nar",
     "He says it like it settles everything. Annoyingly, it does."
    ],
    {
     "bg": "tithepost"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The post road goes up the hill in long zigzags, marked every hundred steps by a short pole with a rag on it. Ulla goes first with Biscuit. {N} goes second. Dad comes a long way behind, slow, with the lamp, and won't be helped."
    ],
    [
     "nar",
     "At the top, the snow stops."
    ],
    [
     "nar",
     "Not the falling snow. The snow on the ground. There's a ring of bare ice up here, wide as the Hall floor, glassy and smooth, like the snow has melted and frozen again a thousand times. In the middle of the ring stands the post."
    ],
    [
     "nar",
     "It's a pillar of white stone, three times as tall as a man. No joins. No carving. Smooth as a tooth. At about chest height there's a hollow in the side, shaped for a hand. And it hums. You don't hear it. You feel it in your back teeth, low and full, like a pot about to boil."
    ],
    [
     "think",
     "It's full. That's what that is. It's full of them. Three hundred people's worth of light, in one stone."
    ],
    [
     "nar",
     "Around the post, a dozen grey hoods. Two Keepers in white stand with their palms flat on the stone, eyes milky, not moving. A Pruner captain is reading something off the pillar with his face close to it, like a man checking a meter, writing in a little grey book."
    ],
    [
     "nar",
     "A tall iron basket of coals burns at each point of the ring. Somebody's been here a while. Somebody plans to be here longer."
    ],
    [
     "nar",
     "The captain looks up. He sees {N}. He doesn't look surprised. He looks like a man ticking a box."
    ],
    [
     "p2_pruner",
     "The breach. Good. That saves a trip."
    ],
    [
     "p2_ulla",
     "That stone has my grandad in it."
    ],
    [
     "p2_pruner",
     "It has everyone in it, child. That's how stones work. Hooks."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c127b1",
      "name": "The Post Road",
      "area": "tithepost",
      "tier": 64,
      "mission": "clear",
      "style": "cold",
      "braziers": 4,
      "chill": 4,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         16
        ],
        [
         "frostthing",
         8
        ]
       ],
       [
        [
         "pruner",
         14
        ],
        [
         "keeper",
         4
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "whitemarine",
         8
        ],
        [
         "pruner",
         14
        ]
       ]
      ],
      "tip": "Grey hoods at the white stone. Stay near the coal baskets; out on the bare ice the cold gets in fast."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The captain is the last. He tries to hook {N} into the post, the way you'd throw a fish against a rock. {N} goes with the rope, the way Orrel taught him, and puts the captain into the stone instead."
    ],
    [
     "nar",
     "The captain hits the pillar face first. He sticks there. For one second the post hums louder, and the grey hood just goes. Not burned. Not broken. Drained. His skin goes grey and dry and he falls apart against the white stone like old paper, and the wind takes him off the hill in flakes."
    ],
    [
     "nar",
     "The two Keepers never took their hands off the stone. They're still there when the fight's done. Still holding. Their fingers have gone grey to the knuckle. Then to the wrist. Then they're dust, two little heaps, with their white robes lying empty on top."
    ],
    [
     "p2_ulla",
     "...It ate its own."
    ],
    [
     "me",
     "It eats anything. It doesn't care whose."
    ],
    [
     "nar",
     "Then the ring of ice cracks."
    ],
    [
     "nar",
     "Not around the post. Under it. The bare ice breaks in a circle, and something lifts out of the ground beneath the pillar, shedding ice like a dog shedding water."
    ],
    [
     "nar",
     "It's made of the same white stone. Legs like columns. A body like a pillar laid sideways. A head with no face, just a smooth curve, and in the middle of its chest the same hollow, shaped for a hand. It holds a slab of stone like a shield, and another like a sword."
    ],
    [
     "nar",
     "It's a knight. A knight made of post. And it turns its smooth head, slowly, toward {N}, and the hollow in its chest starts to glow."
    ],
    [
     "p2_ulla",
     "Is that one of yours?"
    ],
    [
     "me",
     "I don't have ones. I've got me, and a lamp-man with a bad leg."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c127b2",
      "name": "The Post Guardian",
      "area": "tithepost",
      "tier": 64,
      "mission": "boss",
      "style": "cold",
      "braziers": 4,
      "chill": 4,
      "boss": "a20_postguard",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "frostthing",
         14
        ],
        [
         "pruner",
         6
        ]
       ]
      ],
      "tip": "Boss! The post's guardian is stone all the way through. Keep warm by the coal baskets and hit it where the hand-hollow glows."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It falls the way a tower falls. First the legs, cracked across by {N}'s sparks, one, then the other. Then the whole white body comes down on the ice and the ice gives way under it."
    ],
    [
     "nar",
     "{N} doesn't let it get up. He puts both hands into the glowing hollow in its chest and opens. Everything it was holding goes out through him, wild and bright, into the night sky. The guardian goes dark. Cracks run all over it like a dropped plate. Then it shatters, in one long breaking sound, into a thousand white pieces that slide away down the hill."
    ],
    [
     "nar",
     "Its head rolls the furthest. All the way down the post road, bouncing, and stops against the first house in Kell, by the bucket man's boots, and lies there."
    ],
    [
     "nar",
     "The pillar is still standing. Still humming. Still full."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad comes up over the edge of the ring a long time later, breathing hard, the lamp held high. He stops at the edge of the bare ice."
    ],
    [
     "nar",
     "He doesn't look at the broken guardian. He doesn't look at the dead. He looks at the post. At the hollow in its side, at chest height, shaped for a hand. He looks at it for so long that the lamp in his fist starts to tip, and drip, and he doesn't notice."
    ],
    [
     "nar",
     "{N} walks to the post. The hum gets into his teeth. He can feel them all in there. Hundreds. Cold and close. A man with a bucket. Two kids mid-throw. An old man shouting."
    ],
    {
     "choice": [
      {
       "t": "Put your hand in the hollow.",
       "note": "At the Tithe-Post you put your hand in the hollow. It knew you. It tasted of the spark you grabbed as a baby.",
       "set": {
        "p2_post_touched": 1
       },
       "steps": [
        [
         "nar",
         "{N} puts his hand in the hollow. It fits. It fits exactly, like it was made for his hand."
        ],
        [
         "nar",
         "The post goes quiet. The hum stops dead, like something holding its breath. Then a feeling comes up his arm. Not cold. Familiar. Sharp and sweet, like the smell of a match just after it goes out."
        ],
        [
         "think",
         "I know this. I've tasted this before. A long, long time ago."
        ],
        [
         "think",
         "I was very small. And it was in my hand. And I laughed."
        ],
        [
         "nar",
         "He pulls his hand out. His palm is shaking. Behind him, Dad has made a sound. Small. Like someone stepping on a stair that isn't there."
        ]
       ]
      },
      {
       "t": "Wait. Look at Dad first.",
       "note": "At the Tithe-Post you stopped and looked at Dad. He told you not to touch it. Too fast.",
       "set": {
        "p2_post_dad": 1
       },
       "steps": [
        [
         "nar",
         "{N} lifts his hand toward the hollow. Then he stops, and looks back at Dad."
        ],
        [
         "a8_aran",
         "Don't."
        ],
        [
         "nar",
         "It comes out too fast. Too loud. Dad hears it too. He closes his mouth."
        ],
        [
         "me",
         "Why not?"
        ],
        [
         "a8_aran",
         "...Because it's not yours to touch. Because you don't know what it'll do. Because I said."
        ],
        [
         "think",
         "Three answers again. He only does three when it's true and he doesn't want it to be."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3080,
      "xp": 11240
     }
    },
    [
     "log",
     "The Tithe-Post. A white stone on the hill. It took a pinch from every house in Kell for three hundred winters. This winter it took everything. Because the north stopped paying. Because of me."
    ],
    [
     "log",
     "The grey hoods were reading it like a meter. Their captain went into it and it drank him to paper. Its guardian was a knight made of post. I broke it into a thousand pieces. The post's still full."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad sets the lamp down on the ice. Very carefully. Like it might break. Then he walks across the bare ring, slowly, cane clicking, and stops in front of the post."
    ],
    [
     "nar",
     "He doesn't touch it. He puts his hand up, flat, an inch from the white stone, and holds it there. His hand is shaking. In the lamp light, his face has gone the colour of the snow."
    ],
    [
     "me",
     "Dad?"
    ],
    [
     "a8_aran",
     "I've seen one of these."
    ],
    [
     "a8_aran",
     "In the Saltgate wall. Fourteen years ago."
    ]
   ]
  },
  {
   "id": "c128",
   "act": 20,
   "title": "Warm Hands",
   "req": 100,
   "blurb": "A town full of people who aren't dead yet. A stone full of their light. {N} has two hands and one night.",
   "steps": [
    {
     "title": "Warm Hands"
    },
    {
     "bg": "tithepost"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Neither of them moves for a while. The post hums. The coal baskets tick as they cool."
    ],
    [
     "me",
     "Fourteen years ago. In our wall. Dad, that's when you rowed out. The night you didn't come back."
    ],
    [
     "nar",
     "Dad takes his hand away from the white stone. He puts it in his coat pocket, slowly, like he's putting away something he isn't allowed to keep."
    ],
    [
     "me",
     "Tell me."
    ],
    [
     "a8_aran",
     "Not tonight."
    ],
    [
     "me",
     "You keep saying that."
    ],
    [
     "a8_aran",
     "I know. Look down there."
    ],
    [
     "nar",
     "He nods down the hill. Kell, small and black in the snow. And all along its one street, forty little lamps, still burning. The ones they lit this morning."
    ],
    [
     "a8_aran",
     "They've waited a long time. I can wait a bit longer to be ashamed. Come on. Help an old man down a hill."
    ],
    {
     "bg": "kell"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "They hear it before they see it. A sound like mice in a wall. Hundreds of mice."
    ],
    [
     "nar",
     "The frost-things have come in off the ice. Drawn by the lamps, maybe. Or by the hum from the hill going wrong. They're all over the street. On the doorsteps. On the frozen people. Clinging to their coats, their hair, their faces. Gnawing."
    ],
    [
     "nar",
     "Teo is in the middle of the street with a fence post in each hand, swinging, with frost-things hanging off his arms like burrs. His face is the angriest {N} has ever seen it."
    ],
    [
     "teo",
     "They're EATING them. They're eating the stopped people. Not allowed. Counted. NOT ALLOWED."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c128b1",
      "name": "Gnawers",
      "area": "kell",
      "tier": 64,
      "mission": "clear",
      "style": "cold",
      "braziers": 4,
      "chill": 4,
      "ally": "teo",
      "waves": [
       [
        [
         "frostthing",
         22
        ],
        [
         "frostthing",
         4
        ]
       ],
       [
        [
         "frostthing",
         24
        ]
       ],
       [
        [
         "frostthing",
         18
        ],
        [
         "frostthing",
         8
        ]
       ]
      ],
      "tip": "Frost-things are gnawing at the frozen. Clear the street. Warm up at the fires in the street when the cold creeps in."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It takes a long time. They have to be picked off people one by one, carefully, like burrs off a dog. {N} pinches them off with a hand full of spark and crushes them, and they crack in his fist like ice in a glass, and the bits drip through his fingers."
    ],
    [
     "nar",
     "The bucket man has a torn ear, and frost-bites on his cheek. A woman's sleeve is shredded. One of the snowball kids has lost the tip of his nose. None of them flinch. None of them bleed. They can't."
    ],
    [
     "teo",
     "Counted. Three hundred and twelve stopped. All still here. Some bitten. Three hundred and twelve, and Ulla, three hundred and thirteen."
    ],
    [
     "teo",
     "They can't stay stopped. Next time it's wolves."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "They meet in the dog house. Everyone. Hanne has drawn the hill and the town on the back of a sail, with arrows."
    ],
    [
     "hanne",
     "Two ways. I'll say them plain. I hate both of them."
    ],
    [
     "hanne",
     "One. You break the post. All that light goes home by itself, like the lamps at home did when they cracked. Fast. Everyone at once."
    ],
    [
     "me",
     "So we break it."
    ],
    [
     "hanne",
     "Listen to the rest. The ring up there is warm because it's full. When it goes, its warmth goes too. For about an hour, every bit of cold on that hill comes down on this town at once. The light gets home. The question is whether everyone's still there to catch it."
    ],
    [
     "hanne",
     "The old ones. The thin ones. The ones nearest the ice. I can't promise you all of them."
    ],
    [
     "me",
     "And two?"
    ],
    [
     "teo",
     "Two. You're a door. We give you our light. You put it into them. One at a time. Warm them up slowly. Break the post after, when they're warm enough to take it."
    ],
    [
     "teo",
     "Three hundred and thirteen. Counted. All night. Maybe longer. And the post keeps drinking the whole time. Drinks some of ours too."
    ],
    [
     "a9_orrel",
     "You'd empty the whole crew, boy. Grey as fish for a day. Two. And the beasts come to light like gulls to bread. You'd be pouring with one hand and fighting with the other."
    ],
    [
     "a8_aran",
     "I'll give."
    ],
    [
     "me",
     "Dad, no. You've got one good leg and you're old..."
    ],
    [
     "a8_aran",
     "I'm the lamp-man. Pouring light into the dark is my whole job. I'm better at it than you."
    ],
    [
     "nar",
     "Everyone looks at {N}. Even the dogs."
    ],
    [
     "me",
     "Ulla. They're your people. What would they want?"
    ],
    [
     "p2_ulla",
     "You're asking me?"
    ],
    [
     "me",
     "You're the only one of them awake. I'd ask them if I could."
    ],
    [
     "nar",
     "Ulla looks down the dark street for a long time. At the lamps. At the hall step."
    ],
    [
     "p2_ulla",
     "I don't know. Grandad would know. He always knows, even when he's wrong."
    ],
    [
     "p2_ulla",
     "That's what it is when nobody can tell you. You just have to pick, and carry it after."
    ],
    [
     "think",
     "Fast, and maybe some of them don't make it. Slow, and everyone I brought here pays for it."
    ],
    [
     "think",
     "Pia didn't get to choose. She just held. Nobody asked her which way."
    ],
    {
     "choice": [
      {
       "t": "Thaw them first. Slowly. All of us give.",
       "note": "In Kell you chose to warm the frozen first, one by one, with the crew's light through you. Slow, and everyone paid. Nobody was lost.",
       "set": {
        "p2_thaw": 1
       },
       "steps": [
        [
         "nar",
         "They stand in a line in the snow, in the dark. Dad first, his hand on {N}'s shoulder. Then Teo, then Hanne, then Lio, then Orrel with her needle still stuck in her collar. Ulla at the end, holding Biscuit's harness, because Biscuit wanted to give too."
        ],
        [
         "nar",
         "{N} puts his hands on the bucket man's frozen face. And opens."
        ],
        [
         "nar",
         "It goes in like warm water into cold. Through Dad's hand, through {N}, into the man. Slowly. So slowly. Frost melts off one eyebrow. Then the other. It takes eleven minutes. Then they move on to the next one."
        ],
        [
         "nar",
         "By midnight they've done forty. The post on the hill is humming harder, angry, pulling, and every hand in the line feels it, a tug, like a tide. By one in the morning, the white things are coming back."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c128b2",
          "name": "Warm Hands",
          "area": "kell",
          "tier": 64,
          "mission": "protect",
          "style": "cold",
          "braziers": 4,
          "chill": 5,
          "time": 70,
          "protect": "a8_aran",
          "ally": "p2_ulla",
          "waves": [
           [
            [
             "frostthing",
             20
            ],
            [
             "frostthing",
             6
            ]
           ],
           [
            [
             "frostthing",
             10
            ],
            [
             "frostthing",
             16
            ]
           ],
           [
            [
             "frostthing",
             22
            ],
            [
             "keeper",
             3
            ]
           ]
          ],
          "tip": "Dad is holding the line of givers together. Keep him alive while the beasts come for the light."
         }
        },
        {
         "music": "story"
        },
        [
         "nar",
         "Wolves on the doorsteps. Frost-things in the snow. Two pale Keepers, sent down from the hill by the post itself, walking stiffly, hands out, trying to put their palms on the givers. {N} burns them through the middle, and the empty white robes fall on the snow like washing off a line. The wolves he breaks against the frozen houses."
        ],
        [
         "nar",
         "At dawn they finish. Three hundred and twelve. The crew is lying in the snow. Nobody can stand. Hanne is asleep sitting up. Teo is counting the sky."
        ],
        [
         "nar",
         "Dad is propped against a doorpost. His hands are in his lap. The fingertips are grey."
        ],
        [
         "nar",
         "{N} is across the snow and holding them before he knows he's moved."
        ],
        [
         "a8_aran",
         "It's cold. You put them in your armpits. Everyone knows that. Ulla told me."
        ],
        [
         "me",
         "Dad."
        ],
        [
         "a8_aran",
         "It's cold, son. That's all. Go and break your stone."
        ],
        [
         "nar",
         "{N} goes up the hill alone in the dawn, with no light left in him but one spark, and breaks the post across the middle with it. It goes softly. Like a sigh. What's left in it goes down the hill like warm wind, into people who are already warm enough to catch it."
        ]
       ]
      },
      {
       "t": "Break the post now. Fast.",
       "note": "In Kell you chose to break the post first. The light went home all at once. The cold came down. Two of the oldest didn't wake.",
       "set": {
        "p2_break": 1
       },
       "steps": [
        [
         "nar",
         "{N} goes up the hill alone. He doesn't let anyone come. He stands in front of the white stone and he doesn't put his hand in the hollow. He puts his fist through the middle."
        ],
        [
         "nar",
         "The post breaks like a bell breaking. A huge, cracked note that goes out over the ice for miles. Then the light comes out."
        ],
        [
         "nar",
         "All of it. Three hundred people's worth, at once, out of the broken stone like sparks out of a struck fire. It goes up, and then it comes down on Kell like snow. Golden snow. Every flake looking for its home."
        ],
        [
         "nar",
         "And behind it, the cold."
        ],
        [
         "nar",
         "It comes down the hill like a wall. The air goes so cold it hurts to breathe, so cold the snow squeaks. The coal baskets go out. And out of the ice, out of every crack and drift, the white things come up, hungry and fast, all at once."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c128b3",
          "name": "The Cold Comes Down",
          "area": "kell",
          "tier": 64,
          "mission": "survive",
          "style": "cold",
          "braziers": 3,
          "chill": 7,
          "time": 70,
          "ally": "teo",
          "waves": [
           [
            [
             "frostthing",
             24
            ],
            [
             "frostthing",
             6
            ]
           ],
           [
            [
             "frostthing",
             12
            ],
            [
             "frostthing",
             18
            ]
           ],
           [
            [
             "frostthing",
             26
            ],
            [
             "frostthing",
             8
            ]
           ]
          ],
          "tip": "The post is broken and the cold is falling on Kell. Survive until the light settles. The fires are few, and the cold is fast."
         }
        },
        {
         "music": "story"
        },
        [
         "nar",
         "{N} breaks wolves on doorsteps and crushes frost-things into the snow by the handful. The cold gets into his legs. Then his chest. He fights on with no feeling in his feet."
        ],
        [
         "nar",
         "After an hour, the cold lifts like a hand. The golden flakes have all landed. They've gone into the frozen, one by one, through the frost, and settled."
        ],
        [
         "nar",
         "Not into all of them."
        ],
        [
         "nar",
         "On a step at the edge of the town, nearest the ice, an old man and an old woman stand holding hands. They were going out to look at the sky, Ulla says later. They did it every night. The light came down on them and it couldn't get in. They were too cold, too far, too thin. It slid off them like rain off a window."
        ],
        [
         "nar",
         "They're not frozen anymore. They're something else. The frost has gone all the way through."
        ],
        [
         "p2_ulla",
         "Tam and Agna. They made the fire-pots. All of them. Every pot in Kell."
        ],
        [
         "nar",
         "{N} stands in the snow in front of them for a long time. Nobody tells him it was the right choice. Nobody tells him it wasn't."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Then nothing happens."
    ],
    [
     "nar",
     "The sun comes up. The frost is gone from every face in Kell. They're soft again, pink again, warm to touch. And still standing. Still not breathing. Like a room full of people waiting for someone to say go."
    ],
    [
     "nar",
     "{N} sits down on the hall step next to Ulla. Neither of them says anything for a long time. Biscuit lies across both their feet."
    ],
    [
     "p2_ulla",
     "Who went grey?"
    ],
    [
     "nar",
     "{N} looks at the street. The bucket man. The snowball kids. He thinks about not answering again. He's tired of not answering."
    ],
    [
     "me",
     "My sister. Pia. Sixteen. She could hold things still. Water. Light. She held the sea still on our street, so everyone could get out. It was too much. She went still, and then she went grey, and then she was gone."
    ],
    [
     "me",
     "I was fighting a machine at the sluice. When I turned round, she'd already done it."
    ],
    [
     "p2_ulla",
     "...Did they get out? The street?"
    ],
    [
     "me",
     "Everyone. Every single one."
    ],
    [
     "nar",
     "Ulla nods. She thinks about it the way she thinks about tracks."
    ],
    [
     "p2_ulla",
     "Then she was a good hunter. That's what we'd say. Good hunters bring everyone home."
    ],
    [
     "nar",
     "It's the first time anyone has said something about Pia that didn't make it worse."
    ],
    {
     "panel": [
      {
       "bg": "kell",
       "who": "me",
       "side": "l",
       "cam": "in",
       "grade": "cold",
       "fx": "sparks",
       "cap": "The light settles into them. One by one. Like birds coming home to a roof."
      },
      {
       "bg": "kell",
       "who": "a8_aran",
       "side": "r",
       "grade": "cold",
       "cap": "Dad lights the last lamp on the street. His hands won't stop shaking."
      },
      {
       "bg": "kell",
       "who": "p2_ulla",
       "side": "r",
       "cam": "in",
       "grade": "cold",
       "say": "Grandad?"
      }
     ]
    },
    {
     "gain": {
      "gold": 3120,
      "xp": 11360
     }
    },
    {
     "if": "p2_thaw",
     "then": [
      [
       "log",
       "Three hundred and twelve people, warmed one at a time, all night, with the whole crew's light going through me. Nobody lost. Everyone paid."
      ],
      [
       "log",
       "Dad's fingertips went grey. He said it was just the cold. I broke the post at dawn with my last spark. It went like a sigh."
      ]
     ],
     "else": [
      [
       "log",
       "I broke the post with my fist. The light came down on Kell like gold snow. Then the cold came down behind it."
      ],
      [
       "log",
       "Tam and Agna, who made every fire-pot in Kell, were standing too close to the ice. The light couldn't get in. That's mine too."
      ]
     ]
    },
    {
     "music": "tense"
    },
    {
     "L": "p2_ulla",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "Ulla is on the hall step, at the end of the street, where she always is. Her back against the old man's legs. Her eyes are shut. She's been awake all night."
    ],
    [
     "nar",
     "Above her, the old man's pointing hand moves."
    ],
    [
     "nar",
     "Just a little. One finger. It curls, slowly, the way your hand does in your sleep. A flake of frost falls out of his beard and lands on Ulla's hood."
    ],
    [
     "nar",
     "She opens her eyes. She doesn't move. She doesn't dare."
    ],
    [
     "nar",
     "Then, all down the street, in the blue light before sunrise, past every little lamp, there's a sound. A small one. Then another. Then hundreds."
    ],
    [
     "nar",
     "The frozen of Kell are breathing in."
    ]
   ]
  },
  {
   "id": "c129",
   "act": 20,
   "title": "The Flower",
   "req": 100,
   "blurb": "Kell wakes up hungry. Kell wakes up singing. One of those is worse.",
   "steps": [
    {
     "title": "The Flower"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Kell wakes up hungry."
    ],
    [
     "nar",
     "That's the first thing. Before thank you, before who are you, before what happened. Three hundred people come out of the cold and every one of them is starving. Like they skipped a whole winter of dinners. Maybe they did."
    ],
    [
     "nar",
     "They move slowly, stiff in every joint, holding onto walls. They talk in short bursts, then forget what they were saying. The bucket man finishes walking to his door, very carefully, sets the bucket down, and stares at it for a long time. The snowball kid throws his snowball. It misses. He cries, and nobody knows why, and then everybody does."
    ],
    [
     "nar",
     "Some of them come up to {N} in the street. A woman squeezes his arm and doesn't let go. A man bows, a short Kell bow from the neck, and says something in the old tongue that sounds like a door creaking."
    ],
    [
     "nar",
     "Others step back when he passes. Out of his way. Not rude. Careful. The way you'd step round a dog you don't know."
    ],
    [
     "p2_ulla",
     "They know you broke the post. Everyone knows. Kell's small."
    ],
    [
     "me",
     "Is that good or bad?"
    ],
    [
     "p2_ulla",
     "Both. That's Kell. Everything's both."
    ],
    {
     "if": "p2_break",
     "then": [
      [
       "nar",
       "At midday they carry Tam and Agna out onto the ice, still holding hands, on a sled with no dogs. Kell gives its dead to the sea. They cut a hole and let them go down together into the dark water, and everyone stands round the hole and stamps three times, and that's all."
      ],
      [
       "nar",
       "Nobody looks at {N}. That's worse than if they did."
      ]
     ]
    },
    {
     "L": "p2_ulla",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "In the long hall, the old man sits by the fire in his bear-fur cloak, wrapped in three more on top. His hands are round a bowl of hot water he isn't drinking. His eyes are pale blue and very sharp."
    ],
    [
     "nar",
     "Ulla goes and stands in front of him. She doesn't hug him. Kell doesn't hug. She just stands there, close, with her hands at her sides, shaking a bit."
    ],
    [
     "p2_ulla",
     "Grandad. I kept the dogs alive. Mostly. The worm got three. I killed it. Well. Him and me."
    ],
    [
     "nar",
     "The old man puts his big hand on top of her hood. Leaves it there. Then he looks past her, at {N}, in the doorway. A long, long look. He doesn't say anything at all."
    ],
    [
     "p2_ulla",
     "That's Elder Brannoch. He's not angry. That's just his face."
    ],
    [
     "think",
     "That's an angry face. I know an angry face. I lived with Mom."
    ],
    {
     "bg": "iceline"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "There's no meat. The stores froze solid with everything else, and what's under the ice in the store-pits will take days to thaw. The hunters can barely walk. So Ulla takes the sled, and {N}, and the two hunters who could stand up, out to the seal holes on the ice line."
    ],
    [
     "nar",
     "The hunters are a man called Ost with no front teeth and a woman called Bera with a laugh like a goose. Ost talks to {N} the whole way, in the old tongue, and laughs at his own jokes. {N} laughs too, at the right places, by watching Bera. He doesn't understand one word."
    ],
    [
     "p2_ulla",
     "He's saying you look like a seal."
    ],
    [
     "me",
     "Everyone keeps saying that."
    ],
    [
     "p2_ulla",
     "It's a compliment. Seals are fat. Fat is good. Fat means you made it through winter."
    ],
    [
     "nar",
     "At the seal holes, everything else is hungry too."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c129b1",
      "name": "The Seal Holes",
      "area": "iceline",
      "tier": 65,
      "mission": "clear",
      "style": "cold",
      "braziers": 3,
      "chill": 4,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "frostthing",
         10
        ],
        [
         "frostthing",
         14
        ]
       ],
       [
        [
         "frostthing",
         20
        ],
        [
         "frostthing",
         8
        ]
       ],
       [
        [
         "frostthing",
         14
        ],
        [
         "frostthing",
         12
        ]
       ]
      ],
      "tip": "The wolves got to the seal holes first. Clear them out. The fire-pots are the only warm places on the ice."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The wolves don't give up the seal holes. They have to be killed at the edges, one by one. {N} drives the last two into the water, and they go under the ice and don't find the hole again. Their claws scrape on the underside for a while, getting fainter, then stop."
    ],
    [
     "nar",
     "They take four seals. Big ones. Fat ones. Ost sings the whole time he's tying them on the sled. Bera says it's a song about a man who married a walrus. It has a lot of verses."
    ],
    [
     "nar",
     "Then the snow around the seal holes starts to move. Little lumps, everywhere, all at once, like popcorn in a pan."
    ],
    [
     "p2_ulla",
     "Frost-things. A nest. We're standing on a nest. Hold the sled. They want the meat."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c129b2",
      "name": "Hold the Sled",
      "area": "iceline",
      "tier": 65,
      "mission": "hold",
      "style": "cold",
      "braziers": 3,
      "chill": 5,
      "time": 55,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "frostthing",
         24
        ]
       ],
       [
        [
         "frostthing",
         22
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "frostthing",
         26
        ]
       ]
      ],
      "tip": "A frost-thing nest under the seal holes. Hold the ground round the meat sled until the dogs are ready to run."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "When the last one cracks under {N}'s boot, the snow around the sled is full of white bits, like a smashed tea set. Ost picks one up and bites it. He spits it out. He says something. Bera laughs her goose laugh."
    ],
    [
     "p2_ulla",
     "He says they taste like his wife's cooking."
    ],
    {
     "bg": "kell"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "That night the whole town eats seal, in the long hall, round the biggest fire {N} has ever seen inside a building. The smoke goes up through a hole in the roof. The dogs sit in a ring at the edge of the light, very well behaved, because Biscuit is watching them."
    ],
    [
     "nar",
     "Then an old woman at the back starts to sing."
    ],
    [
     "nar",
     "Just one voice at first. Low and slow. Then the man beside her joins in. Then the whole hall. Three hundred voices, in the old tongue, all knowing every word. Even the children. Even Ost, who sings it seriously this time, with no jokes, eyes shut."
    ],
    [
     "nar",
     "Lio is writing as fast as he can, his tongue between his teeth. Ulla leans over to {N} and whispers the words in plain speech, a line behind."
    ],
    [
     "p2_ulla",
     "Once in an age, the Root grows tall."
    ],
    [
     "p2_ulla",
     "Once in an age, it opens its hand."
    ],
    [
     "p2_ulla",
     "Its hand is a flower. The flower is the sea."
    ],
    [
     "p2_ulla",
     "The sea came up the stair. The sea came up the hill. The sea came up over everyone."
    ],
    [
     "nar",
     "The singing goes lower. Sad. The fire cracks."
    ],
    [
     "p2_ulla",
     "Only the counters lived. In their white boats. They had counted the water. They knew it was coming."
    ],
    [
     "p2_ulla",
     "They came to the shores that were left. They said: cut the Root. Keep the count. Pay your share. And the sea stays down."
    ],
    [
     "p2_ulla",
     "And the sea stayed down. And the sea stayed down. And the sea stayed down."
    ],
    [
     "nar",
     "The last line goes round and round, quieter each time, like a cradle song. Then it stops. The fire is the only sound."
    ],
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "Elder Brannoch speaks from his seat by the fire. For the first time since he woke up. His voice is deep and slow and rough from not being used."
    ],
    [
     "p2_brannoch",
     "That is the oldest thing Kell knows. Older than the hall. Older than the post. We sing it every year, on the longest night."
    ],
    [
     "p2_brannoch",
     "The white boats are the counters. They kept the sea down for us. Every age. That is what the post was for."
    ],
    [
     "nar",
     "Everyone in the hall turns, very slowly, to look at {N}."
    ],
    [
     "think",
     "Once in an age the Root grows tall. And somebody healed it. Somebody fed it everything back."
    ],
    [
     "think",
     "Hanne's tide marks. A hand's width since spring. It's growing because I made it well."
    ],
    {
     "choice": [
      {
       "t": "Stand up. Tell them it was you.",
       "note": "In the long hall you stood up and told Kell you healed the Deep. Brannoch already knew. He had heard Ulla tell it, every day, while he was frozen.",
       "set": {
        "p2_kell_told": 1
       },
       "steps": [
        [
         "nar",
         "{N} stands up. His legs aren't steady. He does it anyway."
        ],
        [
         "me",
         "It was me. The thing at the bottom of the sea, the Root, it was dying. Somebody was drinking it. I gave it everything back. I made it well."
        ],
        [
         "me",
         "I didn't know about your post. I didn't know about any of this. I'm not saying that so it's all right. I'm saying it so you know who to be angry at."
        ],
        [
         "nar",
         "Ulla says it all again in the old tongue, a line behind. The hall is so quiet you can hear the seal fat spit in the fire."
        ],
        [
         "p2_brannoch",
         "I know, boy. Ulla told me. She sat on my step every day and told me everything. I heard all of it. I just couldn't answer."
        ]
       ]
      },
      {
       "t": "Keep quiet. Not tonight.",
       "note": "In the long hall you kept quiet about healing the Deep. Brannoch looked at you the whole time, like he was waiting.",
       "set": {
        "p2_kell_quiet": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't stand up. He looks at the fire. He feels three hundred people looking at him, and he looks at the fire."
        ],
        [
         "think",
         "Not tonight. They only just woke up. Let them have one night."
        ],
        [
         "think",
         "That's what Dad says. Not tonight. I know exactly how that sounds now."
        ],
        [
         "nar",
         "Brannoch watches him the whole time. Like a hunter at a seal hole. Patient. He can wait all night."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3160,
      "xp": 11480
     }
    },
    [
     "log",
     "Kell woke up starving. Ulla, two hunters and I took four seals at the seal holes, and killed a lot of things that wanted them first."
    ],
    [
     "log",
     "Kell's oldest song: once in an age the Root flowers, and the flower is the sea. Only the counters lived. They said cut the Root, pay your share, and the sea stays down. And I made the Root well."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "{N} finds Hanne outside, after midnight, out on the harbour ice. She's lying flat on her front by a hole she's cut, with a lantern and her notebook. She's been there since the song started."
    ],
    [
     "nar",
     "Down through the hole, in the black water, far below, there's a glow. Faint blue-green. The Root. It's been under them the whole time, under the ice, under Kell."
    ],
    [
     "nar",
     "It's bigger than {N} remembers it. Much bigger. Thick as a house. And it isn't lying still. It's swelling. Slowly, like something breathing in."
    ],
    [
     "hanne",
     "I've measured it every night since we got here. Its width. Its glow. How fast it moves."
    ],
    [
     "hanne",
     "It's not growing like a tree grows. Trees grow out. Branches. Roots. Everywhere at once."
    ],
    [
     "hanne",
     "This is all going one way. Up. Toward one place. And it's getting fatter at the top."
    ],
    [
     "me",
     "What does that mean?"
    ],
    [
     "nar",
     "Hanne sits up. She closes the notebook. Her face in the lantern light is the face she had on the wall, years ago, before the big tide, when she'd checked her numbers nine times and hated all nine."
    ],
    [
     "hanne",
     "The growth, Vey. It's not growth."
    ],
    [
     "hanne",
     "It's a bud."
    ]
   ]
  },
  {
   "id": "c130",
   "act": 20,
   "title": "Elder Brannoch",
   "req": 100,
   "blurb": "The elder of Kell has put on his good cloak. Somebody always cries when he does that.",
   "steps": [
    {
     "title": "Elder Brannoch"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Two days after the thaw, Kell sounds like a town again. Hammers on roofs. Dogs arguing. Somebody singing badly while they dig out a store-pit."
    ],
    [
     "nar",
     "Dad sits on the step of the long hall with three Kell kids in a row in front of him. He's teaching them to trim a lamp wick. He doesn't speak a word of the old tongue, so he does it all with his hands. Snip. Blow. Light. Nod."
    ],
    [
     "nar",
     "The smallest kid watches very closely. Then she picks up the wick and bites it."
    ],
    [
     "a8_aran",
     "No. Well. Yes, that works too. Not how I'd do it."
    ],
    [
     "nar",
     "{N} sits down on the step beside him. Dad has his left hand in his coat pocket. It's been there since the hill. He lights the lamps with his right now, and fumbles the matches, and pretends he doesn't."
    ],
    {
     "if": "p2_thaw",
     "then": [
      [
       "nar",
       "The grey went out of his fingertips by noon the next day. {N} checked. Twice. Dad caught him the second time and said nothing, which was worse than a joke."
      ]
     ]
    },
    [
     "me",
     "What was it like? The first time you saw one. The post."
    ],
    [
     "a8_aran",
     "Cold."
    ],
    [
     "me",
     "Dad."
    ],
    [
     "a8_aran",
     "It was cold, son. Hand me that wick. No, the long one. She's chewed the short one."
    ],
    [
     "nar",
     "That's how it goes now. Dad answers everything. What the weather will do. How long the ice will hold. What Mom would say about Kell's cooking. He answers everything except the one thing."
    ],
    [
     "me",
     "You'd tell Pia."
    ],
    [
     "nar",
     "Dad's hands stop."
    ],
    [
     "a8_aran",
     "Your sister never asked. She just knew when to leave a thing alone."
    ],
    [
     "me",
     "She went through your tin twice a year. With a knife. She thought I didn't know."
    ],
    [
     "nar",
     "Dad laughs. A real one, short, surprised out of him. It's the first one {N} has heard from him since the Row. Then it goes, and his face goes with it."
    ],
    [
     "a8_aran",
     "She did, didn't she. Every spring and every autumn. Like cleaning."
    ],
    [
     "nar",
     "They sit for a bit. The smallest kid lights her lamp by herself and shows them. Dad gives her a proper nod, the lamp-man's nod, and she glows."
    ],
    [
     "a8_aran",
     "When I can say it right, you'll be the first to hear it. Before your mother. I don't make many promises. Ask her."
    ],
    [
     "nar",
     "{N} wants to push. He doesn't. He's starting to think pushing is how you break things that were nearly ready."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Ulla comes up the street at a run, Biscuit bouncing round her legs."
    ],
    [
     "p2_ulla",
     "Grandad's called the hall. Everyone. He's put his good cloak on."
    ],
    [
     "me",
     "Is that bad?"
    ],
    [
     "p2_ulla",
     "He wore it to bury my gran. And to tell the white boats they were late with the grain. Both times somebody cried."
    ],
    {
     "bg": "kell"
    },
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "The long hall is full. Three hundred people on benches, on the floor, up in the rafters. Kids hang off the roof beams like washing. The fire is high."
    ],
    [
     "nar",
     "Elder Brannoch stands in front of it in a cloak of black bear fur, with silver at the collar. He doesn't need to raise his voice. He just starts, and the hall goes quiet in rings, like a stone dropped in a pond."
    ],
    [
     "p2_brannoch",
     "Three hundred winters ago, Kell was eleven houses and a grave field. Every spring the sea came up and took the low town. Every spring we built it again, a bit higher, a bit smaller."
    ],
    [
     "p2_brannoch",
     "Then the white boats came. They set the post on the hill. They said: a pinch from every house, every winter. And the sea stays down."
    ],
    [
     "p2_brannoch",
     "It stayed down. Kell grew to forty houses. In bad winters, the white boats brought grain. In the coughing year, they brought a woman who could cool a fever with her hand. She sat with my mother for three nights."
    ],
    [
     "p2_brannoch",
     "No child of Kell has drowned in three hundred winters. Count that, boy. Your tall friend likes to count."
    ],
    [
     "nar",
     "Everyone looks at Teo. Teo goes slowly red, from the neck up."
    ],
    [
     "teo",
     "I'd need to see the graves."
    ],
    [
     "p2_brannoch",
     "Go and look. The old part of the grave field is full of children. The new part is full of old men like me. That's the count."
    ],
    [
     "me",
     "And this winter it took all of you. Every house, at once. It stopped you dead."
    ],
    [
     "p2_brannoch",
     "This winter it took everything because the north stopped paying. Who stopped the north paying?"
    ],
    [
     "nar",
     "Nobody says it. The whole hall doesn't say it, very loudly."
    ],
    [
     "p2_brannoch",
     "Every winter, the elder puts his hand in the post first. That's the law. So every house can see it doesn't bite. I put my hand in that hollow forty-one times."
    ],
    [
     "p2_brannoch",
     "Nobody froze me, boy. I chose. Forty-one winters, I chose."
    ],
    [
     "nar",
     "Ulla is sitting on the end of a bench with her knees up. She speaks quietly, to nobody."
    ],
    [
     "p2_ulla",
     "It made his hand cold for a week. Every year. He held his tea with the other one."
    ],
    [
     "think",
     "He knew. He knew what it cost, and he paid it, and he'd pay it again."
    ],
    [
     "think",
     "That's what Pia did. Paid it. Nobody's ever going to tell me she was wrong."
    ],
    {
     "choice": [
      {
       "t": "\"They kept you alive. I won't pretend they didn't.\"",
       "note": "In the long hall you told Brannoch the white boats really did keep Kell alive. You said they also froze Kell without asking. Both true.",
       "set": {
        "p2_brannoch_fair": 1
       },
       "steps": [
        [
         "me",
         "They kept you alive. I'm not going to stand in your hall and pretend they didn't. Three hundred winters is a lot of children."
        ],
        [
         "me",
         "They also froze you without asking. Every house. Ulla on your step, talking to you for a month, and you couldn't answer. That's true too."
        ],
        [
         "me",
         "Ulla says everything in Kell is both. I think she's right."
        ],
        [
         "nar",
         "Brannoch looks at Ulla. One white eyebrow goes up, very slightly. It might be the most anyone in Kell has ever said with an eyebrow."
        ]
       ]
      },
      {
       "t": "\"They kept you like hens in a coop.\"",
       "note": "In the long hall you told Brannoch the white boats kept Kell like hens in a coop. The hall muttered. Brannoch didn't blink.",
       "set": {
        "p2_brannoch_hard": 1
       },
       "steps": [
        [
         "me",
         "They kept you alive. Like hens in a coop. Fed, warm, counted. And every winter, they come for the eggs."
        ],
        [
         "nar",
         "A low sound goes round the hall. Not quite a growl. Ost, near the front, stops chewing."
        ],
        [
         "p2_brannoch",
         "Hens get fed, boy. Go and ask the fox's hens how free they feel."
        ],
        [
         "p2_brannoch",
         "You've never been hungry the way we were hungry. I can see it on you. You've been poor. That's different."
        ]
       ]
      }
     ]
    },
    [
     "p2_brannoch",
     "You want to speak for Kell. Kell has a law for strangers who want a voice in the hall. The hunters' trial."
    ],
    [
     "p2_brannoch",
     "First you run the ice to the black cairn and bring back a stone. Then you stand in the fire ring with the elder. If you're still on your feet after, you can speak."
    ],
    [
     "me",
     "And if I'm not?"
    ],
    [
     "p2_brannoch",
     "Then you've had a nice walk."
    ],
    [
     "nar",
     "Dad leans over from the bench behind {N}. He keeps his voice low."
    ],
    [
     "a8_aran",
     "He's old, son. Go easy on him."
    ],
    [
     "p2_brannoch",
     "I heard that."
    ],
    {
     "bg": "iceline"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The black cairn is two miles out on the sea ice. A pile of dark stones taller than a man, alone on all that white. Ulla rides beside {N} on the sled, the whole way, shouting things that aren't help."
    ],
    [
     "p2_ulla",
     "Faster! Grandad did it at fifteen with a broken toe! Faster! Mind the blue ice, that's thin! No, the OTHER blue!"
    ],
    [
     "nar",
     "Halfway, the snow starts to hiss. Frost-things come up out of the drifts on either side, dozens of them, drawn by the heat of someone running."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c130b1",
      "name": "The Long Run",
      "area": "iceline",
      "tier": 65,
      "mission": "escape",
      "style": "cold",
      "braziers": 3,
      "chill": 5,
      "time": 60,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "frostthing",
         22
        ],
        [
         "frostthing",
         4
        ]
       ],
       [
        [
         "frostthing",
         18
        ],
        [
         "keeper",
         2
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "frostthing",
         26
        ]
       ]
      ],
      "tip": "Run the ice to the black cairn. Don't stop for long: the fire-pots are few, and the cold catches anyone who stands still."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} doesn't stop for them. He runs through them. The ones that jump on his back, he reaches round and crushes. The ones in front, he goes over. Behind him there's a long line of cracked white legs and black blood on the snow, all the way to the cairn."
    ],
    [
     "nar",
     "A wolf waits there, on top of the stones. It drops on him as he arrives. He catches it by the neck in mid-air and breaks it over the cairn. Then he takes a stone off the pile and runs back the way he came."
    ],
    [
     "nar",
     "The stone is black and smooth and carved. Names, in Kell marks. Dozens. Some so worn you can only feel them. Near the bottom, sharper than the rest, there's one Ulla points at as the sled pulls level."
    ],
    [
     "p2_ulla",
     "That's Grandad's. Fifteen. Broken toe."
    ],
    {
     "bg": "kell"
    },
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "The fire ring is in front of the hall. Six iron baskets of burning coal in a circle on the snow, and the whole town round the outside of it."
    ],
    [
     "nar",
     "Brannoch takes off the bear cloak and hands it to Ulla. Underneath he's still huge. Old, but huge, like an old tree. He picks up a spear made of one long whale bone, the end ground to a point."
    ],
    [
     "p2_brannoch",
     "I'm seventy-three. Don't hold back. I'll know if you do, and I'll be insulted, and I'll tell everybody."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c130b2",
      "name": "The Hunters' Trial",
      "area": "kell",
      "tier": 65,
      "mission": "duel",
      "style": "cold",
      "braziers": 4,
      "chill": 4,
      "boss": "a20_brannoch",
      "tip": "The hunters' trial. Brannoch is old and slow, and he hits like a falling tree. Stay by the fires."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At the end, Brannoch is on his back in the snow inside the ring. Breathing hard. Laughing, a little, with no sound. The whale-bone spear is in two pieces, one each side of him."
    ],
    [
     "nar",
     "{N} holds out his hand. Brannoch studies the hand like it might be a trick. Then he takes it, and lets himself be pulled up, and doesn't let go straight away."
    ],
    [
     "p2_brannoch",
     "You fight like you talk. Everything open. I could have put that spear in you six times."
    ],
    [
     "me",
     "Why didn't you?"
    ],
    [
     "p2_brannoch",
     "I'm old. Not blind. You'd have been somewhere else every time."
    ],
    [
     "nar",
     "Behind them there's a sound of tearing fur. Biscuit has the elder's good cloak in her teeth and is dragging it, very slowly, toward the dog house. Ulla is pretending not to see. Half the town is pretending not to see."
    ],
    [
     "p2_brannoch",
     "That dog has never liked me."
    ],
    [
     "p2_ulla",
     "She likes you fine. She just likes the cloak more."
    ],
    {
     "gain": {
      "gold": 3200,
      "xp": 11600
     }
    },
    [
     "log",
     "Dad answers everything except the one thing. He promised I'd be the first to hear it. I didn't push. I'm learning."
    ],
    [
     "log",
     "Brannoch put his own hand in the post forty-one winters. He chose. The white boats really did keep Kell alive. I ran to the black cairn, and I beat an old man in a ring of fire. I can speak in the hall now."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "That night the wind gets up. {N} finds Brannoch at the top of the town, where the street turns into the post road. He's standing in the dark with no cloak on, looking up the hill at the broken white stump."
    ],
    [
     "nar",
     "The wind comes straight down off the ice, through the gap where the post used to stand, through the town, through everything. It finds every crack in every wall. The dogs howl in their house. Somewhere a baby starts to cry and doesn't stop."
    ],
    [
     "p2_brannoch",
     "The post warmed the hill. The hill kept the wind off Kell. Three hundred winters, we never heard it like this."
    ],
    [
     "p2_brannoch",
     "Listen to it, boy. That's ours now. Every winter, from now on."
    ],
    [
     "nar",
     "He turns, slowly, and looks at {N}. Not angry. Just very tired, and very sure."
    ],
    [
     "p2_brannoch",
     "You opened the door. Now the cold is your fault too."
    ]
   ]
  },
  {
   "id": "c131",
   "act": 20,
   "title": "Seren's Camp",
   "req": 100,
   "blurb": "A bit of gold on a post, a hut on a rock, and a woman who left in a hurry.",
   "steps": [
    {
     "title": "Seren's Camp"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The morning after the trial, {N} speaks in the hall for the first time. It's a short speech. He asks one question."
    ],
    [
     "me",
     "Has anyone here seen a woman with a sword and a temper? She'd have a bit of gold on her somewhere. Her old colours. She never quite lets them go."
    ],
    [
     "nar",
     "He holds up the little bit of gold they found tied to a post out at the outpost. The hall goes still. Then about forty people start talking at once."
    ],
    [
     "p2_ulla",
     "The gold woman. Everyone knows the gold woman."
    ],
    [
     "p2_ulla",
     "She came off the ice last autumn with a bad leg and no boat. She stayed a whole month in the old hunters' hut on Gull Point. She taught us to hit things properly. With the pointy end."
    ],
    [
     "p2_ulla",
     "I bit her. She said good."
    ],
    [
     "me",
     "That sounds like Seren."
    ],
    {
     "if": "a16_othershores",
     "then": [
      [
       "p2_ulla",
       "She talked about you. All the time. Not nice things. A Vey with a laughing spark, she said. She said if you ever came this far, you'd come late."
      ]
     ],
     "else": [
      [
       "p2_ulla",
       "She never said your name. She just said 'the other one'. Like you owed her money."
      ]
     ]
    },
    [
     "p2_ulla",
     "She said she'd come back before the ice set. She didn't. Then the post took everything."
    ],
    [
     "me",
     "Can you take me to the hut?"
    ],
    [
     "p2_ulla",
     "Course I can. I can take you anywhere. It's getting you back that's hard."
    ],
    {
     "bg": "iceline"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Gull Point is a long finger of black rock that sticks out into the frozen sea, an hour north of Kell by sled. Ulla drives. {N} and Lio hang on. Dad and Teo follow on a second sled behind Ost, who sings the walrus song the whole way, all ninety verses."
    ],
    [
     "a8_lio",
     "He's added verses. The walrus has a brother now. The brother is a sailor. It's going badly for the brother."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Halfway there, Ulla lets the dogs slow to a trot. She looks back at {N} over her shoulder, the way she looks at tracks."
    ],
    [
     "p2_ulla",
     "Is she your friend? The gold woman?"
    ],
    [
     "me",
     "I don't know. I beat her once, in front of a whole city. Then she stood with the people I was fighting for. Then she went off on her own without telling anyone. I think that's how she says goodbye."
    ],
    [
     "p2_ulla",
     "That's not a friend. That's a cat."
    ],
    [
     "me",
     "...Yeah. That's fair."
    ],
    [
     "p2_ulla",
     "She left me her old knife. She said not to tell Grandad. I told Grandad. He said a spy wouldn't leave a good knife. Then he said maybe a clever spy would."
    ],
    [
     "p2_ulla",
     "Grandad thinks everyone's clever except dogs. He's wrong about the dogs."
    ],
    [
     "nar",
     "Biscuit, at the front of the line, puts one ear up. As if she heard. As if she agrees."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "They smell the smoke before they see the hut."
    ],
    [
     "nar",
     "A white cutter is pulled up on the shingle at the end of the point. Narrow, fast, with a grey sail. A dozen grey hoods are going in and out of a small stone hut, carrying armfuls of paper. They're feeding it into a fire on the rocks. Neatly. One armful at a time. Like people clearing out an old aunt's house."
    ],
    [
     "nar",
     "A Pruner captain stands by the fire with a list, ticking things off."
    ],
    [
     "p2_pruner",
     "Seren Gald. Declared void. All papers to be burned. Charts. Notes. Drawings. Anything with a mark on it."
    ],
    [
     "nar",
     "Lio makes a noise like he's been stabbed."
    ],
    [
     "a8_lio",
     "That's somebody's notes. You don't burn somebody's notes. That's the worst thing you can do to paper."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c131b1",
      "name": "Gull Point",
      "area": "iceline",
      "tier": 66,
      "mission": "clear",
      "style": "cold",
      "braziers": 3,
      "chill": 4,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "pruner",
         14
        ],
        [
         "whitemarine",
         6
        ]
       ],
       [
        [
         "whitemarine",
         8
        ],
        [
         "pruner",
         14
        ]
       ]
      ],
      "tip": "Grey hoods are burning Seren's papers. Stop them before it all goes in the fire. Keep warm near the fire-pots."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The captain is still holding his list when {N} reaches him. He tries to say something official. {N} puts him into his own bonfire, and holds him there, and the list burns first."
    ],
    [
     "nar",
     "The marines are worse. They come off the cutter in white plate and lock shields on the shingle. {N} breaks the ice under the line instead of the line. They go down through it in their heavy armour, all together, and the black water closes over them and doesn't open again."
    ],
    [
     "nar",
     "Then the cutter's last crew throw a lamp of oil through the hut's door, and run for the boat. The roof catches."
    ],
    [
     "p2_ulla",
     "The hut! The roof's going!"
    ],
    [
     "a8_lio",
     "I'm going in. Somebody stop anything that tries to stop me."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c131b2",
      "name": "Paper and Fire",
      "area": "iceline",
      "tier": 66,
      "mission": "hold",
      "style": "cold",
      "braziers": 4,
      "chill": 4,
      "time": 50,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         16
        ],
        [
         "frostthing",
         10
        ]
       ],
       [
        [
         "frostthing",
         22
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
         6
        ],
        [
         "pruner",
         14
        ]
       ]
      ],
      "tip": "Lio is pulling Seren's papers out of the burning hut. Hold the ground outside until he's done."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The cutter never gets off the shingle. {N} catches it by its own mooring rope and pulls it back up the rocks, and the grey hoods on its deck come down with it, hard, onto the stones. The ones who get up again, Ulla finishes with her spear. She doesn't hesitate. Kell hunters don't."
    ],
    [
     "nar",
     "Lio comes out of the smoke on his knees, coughing, with his coat on fire at the back and a bundle of papers clutched to his chest like a baby. Teo rolls him in the snow. Lio doesn't let go of the papers the whole time."
    ],
    [
     "a8_lio",
     "Got most of it. Not all. Most."
    ],
    {
     "bg": "kell"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "They read it that night in the dog house, by lamp, with the dogs asleep in a heap and the wind going over the roof."
    ],
    [
     "nar",
     "Seren's notes are not like anyone else's. Short. Angry. Some pages just say one word, pressed so hard the pen went through."
    ],
    [
     "a8_lio",
     "'Day four. Leg bad. Kell food worse. Old man Brannoch thinks I'm a spy. Fair.'"
    ],
    [
     "a8_lio",
     "'Day nine. Taught the brats to hold a sword. One of them bit me. Good.'"
    ],
    [
     "p2_ulla",
     "That's me. I'm in a book."
    ],
    [
     "nar",
     "Then the notes change. They get longer. Seren was asking questions. Of hunters. Of traders. Of old women who remembered things."
    ],
    [
     "a8_lio",
     "'Every white boat that stops here goes south after. Every one. Never north. What's south? Nobody here goes south. Brannoch says the sea goes black.'"
    ],
    [
     "a8_lio",
     "'Day twenty. Saw a white cart on a boat deck. Small faces in it. Grey fingers through the bars.'"
    ],
    [
     "nar",
     "Nobody says anything for a while. {N} looks at the lamp."
    ],
    [
     "think",
     "Small faces. Grey fingers. Keeper papers. That would have been her. That's where they'd have taken her."
    ],
    [
     "think",
     "If she'd gone with them, she'd be alive. In a cart. Somewhere south."
    ],
    [
     "nar",
     "Then Lio unfolds the last big sheet, and smooths it flat on the floor."
    ],
    [
     "nar",
     "It's a drawing. Charcoal, very careful, done again and again until it was right. A black shore with no lights at all. And on a cliff above it, a huge white shape. Towers. Pipes. Wheels. Like a mill, or a city, or both. Light running out of it down the cliff in thick white lines, into the sea."
    ],
    [
     "nar",
     "Under it, one word, underlined three times. PRESS."
    ],
    [
     "teo",
     "Counted. Ninety pipes. Ninety, on the front. Probably more round the back. Nobody draws the back."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Later, when the others are asleep, {N} sits by the door with the lamp. The wind keeps finding a gap in the wall and putting it out. He keeps lighting it. Out. Light. Out."
    ],
    [
     "nar",
     "Dad shifts on his blanket, sits up, and shuffles over on his knees. Not a word. He takes {N}'s hands and puts them round the lamp. One on each side. Not touching the glass. Just there."
    ],
    [
     "a8_aran",
     "You're gripping. Don't grip. You hold a flame in the wind like you'd hold a bird. Not tight. Still."
    ],
    [
     "nar",
     "{N} tries. The flame shivers. Leans. Goes out."
    ],
    [
     "a8_aran",
     "Again."
    ],
    [
     "nar",
     "He lights it. Holds. One. Two. Three. Four. Out."
    ],
    [
     "a8_aran",
     "Four. Your sister did it at six years old. I'd hand her the lamp on the wall in a gale and the wind would just leave it alone. Like it knew her."
    ],
    [
     "me",
     "Did you know? What she was?"
    ],
    [
     "a8_aran",
     "I knew she was still. Even as a baby. You screamed the house down day and night. She just lay there and watched everything, like she was keeping count."
    ],
    [
     "a8_aran",
     "I didn't know there was a name for it. I didn't know anyone was waiting for it."
    ],
    {
     "choice": [
      {
       "t": "Take Seren's drawings south with you.",
       "note": "At Gull Point you took Seren's notes and the drawing of the Press with you. If she ever wants them back, she'll have to find you.",
       "set": {
        "p2_seren_took": 1
       },
       "steps": [
        [
         "me",
         "We take them. All of it. If she wants them, she can come and get them off me."
        ],
        [
         "a8_aran",
         "She'll enjoy that."
        ],
        [
         "me",
         "That's the idea."
        ]
       ]
      },
      {
       "t": "Copy them. Leave hers where she'll look.",
       "note": "At Gull Point Lio copied Seren's notes, and you left the real ones in the hut, under a stone, for when she comes back.",
       "set": {
        "p2_seren_copied": 1
       },
       "steps": [
        [
         "me",
         "Lio can copy them. We leave hers in the hut, under the hearth stone. She said she'd come back. Maybe she will."
        ],
        [
         "a8_aran",
         "You think she keeps her promises?"
        ],
        [
         "me",
         "I think she'd want to find them and be angry we read them."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3240,
      "xp": 11720
     }
    },
    [
     "log",
     "Seren stayed a month on Gull Point last autumn. She taught the Kell kids to fight. Ulla bit her. The grey hoods came to burn her notes and went into their own fire, and under the ice."
    ],
    [
     "log",
     "Seren saw white carts going south with small grey fingers through the bars. She drew a white machine on a black shore. PRESS. Dad showed me how to hold a flame in the wind. Four seconds."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Lio is still awake when {N} lies down. He's turning the last page of the bundle over in his hands. It was folded into the back of Seren's charts, on its own."
    ],
    [
     "a8_lio",
     "There's one more. She didn't write it in her notes. She wrote it big, for someone else to read. She must have left it for the hunters to hand on."
    ],
    [
     "nar",
     "He passes it over. One line, in charcoal, in Seren's hard, pressing hand."
    ],
    [
     "nar",
     "IF VEY COMES, TELL HIM HE'S LATE."
    ]
   ]
  },
  {
   "id": "c132",
   "act": 20,
   "title": "Whiteout",
   "req": 100,
   "blurb": "A white card, a white ship, and a white storm coming in off the ice.",
   "steps": [
    {
     "title": "Whiteout"
    },
    {
     "bg": "kell"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "The white ship comes in the night. Nobody sees it arrive. In the morning it's just there, outside the ice line, grey sails furled, very still, like it's been there for a hundred years."
    ],
    [
     "nar",
     "Orrel stands on the hall step and looks at it for a long time. Her needle is stuck in her collar. She's forgotten it's there."
    ],
    [
     "a9_orrel",
     "That's not a cutter. That's a ship of the Ledger. They don't send those for a broken stone."
    ],
    [
     "me",
     "Then what do they send them for?"
    ],
    [
     "a9_orrel",
     "For whoever broke it. Boy, you've broken one of their posts. Every post on every shore is tied to every other, down in the dark. When this one went quiet, they all felt it. Like a tooth going."
    ],
    [
     "nar",
     "At midday a single grey hood walks across the ice from the ship. He carries no hook. He walks up the street, past the people mending roofs, who stop and watch him go by. He stops at the hall step and holds out a small white card."
    ],
    [
     "nar",
     "{N} takes it. Neat writing. A hand he hasn't seen before. Smaller than Tamsin's. Sharper."
    ],
    [
     "nar",
     "THE BREACH IS ASKED TO WALK OUT ONTO THE ICE. ALONE. KELL WILL NOT BE TOUCHED. - M."
    ],
    [
     "think",
     "M. Mercer."
    ],
    [
     "think",
     "Last time he put my weight back in my hand and told me to bring someone to hold the door. I brought someone. The door's closed now. For good."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Ulla reads it upside down over his arm, which she can't do, so she just looks at the shape of it and makes a face."
    ],
    [
     "p2_ulla",
     "You're not going."
    ],
    [
     "me",
     "He says Kell won't be touched if I do."
    ],
    [
     "p2_ulla",
     "A white's coming. Look."
    ],
    [
     "nar",
     "She points north. The sky over the ice has gone a strange flat colour, like milk. The far end of the town is already going soft at the edges. As they watch, the hall at the end of the street fades out, then comes back, then fades out again."
    ],
    [
     "p2_ulla",
     "Nobody goes on the ice alone in a white. Nobody. That's not brave. That's dinner."
    ],
    {
     "choice": [
      {
       "t": "Go alone, the way he asked.",
       "note": "When Mercer asked you to walk onto the ice alone, you went alone. You kept his terms so Kell would be left out of it.",
       "set": {
        "p2_whiteout_alone": 1
       },
       "steps": [
        [
         "me",
         "He asked me alone. If I bring you, he's got a reason to come into the town. I'm not giving him one."
        ],
        [
         "p2_ulla",
         "You'll get lost. You'll walk in circles till you sit down, and then you won't get up. That's what the white does."
        ],
        [
         "me",
         "Then light a fire-pot at the end of the street and keep it going. I'll walk toward it."
        ],
        [
         "nar",
         "Ulla stares at him. Then she takes off her mitts, all three pairs of them, and pushes the warmest pair at his chest."
        ],
        [
         "p2_ulla",
         "Bring those back. They were my gran's."
        ]
       ]
      },
      {
       "t": "Take Ulla. She knows the ice.",
       "note": "When Mercer asked you to walk onto the ice alone, you took Ulla. A hunter knows the white. You'd rather break his rules than freeze.",
       "set": {
        "p2_whiteout_ulla": 1
       },
       "steps": [
        [
         "me",
         "Come with me. Not to fight him. To get me there and back. You know the ice. I don't."
        ],
        [
         "p2_ulla",
         "He said alone."
        ],
        [
         "me",
         "He also said Kell won't be touched. You're Kell. I'm keeping my end of that, in my own way."
        ],
        [
         "nar",
         "Ulla grins. It's not a nice grin. It's a hunter's."
        ],
        [
         "p2_ulla",
         "Stay on my left. When I say stop, stop. Don't argue with the white. The white always wins arguments."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is at the hall door when {N} comes past. He's heard. Everyone in Kell has heard. Kell is very small and very bored after a month of being frozen."
    ],
    [
     "nar",
     "He doesn't tell {N} not to go. He looks at the white card in {N}'s hand, then at the sky going milky in the north, then at {N}."
    ],
    [
     "a8_aran",
     "He's the one with the gloves. From the steps."
    ],
    [
     "me",
     "Yeah."
    ],
    [
     "a8_aran",
     "He put your weight back in your hand. I saw him do it. I've thought about that a lot."
    ],
    [
     "me",
     "What did you think?"
    ],
    [
     "a8_aran",
     "That he's a man who likes things done properly. Those are the worst kind to fight and the best kind to lose to."
    ],
    [
     "nar",
     "He reaches out and does up the top button of {N}'s coat. The one {N} hates. Exactly the way Mom did, on the morning of the first trial. {N} lets him."
    ],
    [
     "a8_aran",
     "If you can't see, stop walking. Stand still and look for a light. There'll be one. I'll see to it."
    ],
    {
     "bg": "iceline"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Out on the ice, the world goes away."
    ],
    [
     "nar",
     "There's no up. No down. No horizon. Just white, in every direction, close enough to touch. The snow doesn't fall. It goes sideways, and round, and into your eyes, and into your mouth when you breathe. {N} can't see his own boots."
    ],
    [
     "nar",
     "He can hear, though. Somewhere out in the white, a rope whistling. Then the soft wet sound of a hook landing in snow, and being pulled back. Testing. Looking for him."
    ],
    [
     "think",
     "They can't see me either. They're just throwing. Waiting for one to bite."
    ],
    [
     "nar",
     "Then one does. It takes him in the back of the coat and pulls."
    ],
    {
     "music": "battle"
    },
    {
     "if": "p2_whiteout_ulla",
     "then": [
      {
       "battle": {
        "id": "c132b1",
        "name": "Out of the White",
        "area": "iceline",
        "tier": 66,
        "mission": "survive",
        "style": "cold",
        "braziers": 3,
        "chill": 6,
        "time": 60,
        "ally": "p2_ulla",
        "waves": [
         [
          [
           "pruner",
           18
          ],
          [
           "frostthing",
           8
          ]
         ],
         [
          [
           "pruner",
           16
          ],
          [
           "frostthing",
           12
          ]
         ],
         [
          [
           "whitemarine",
           6
          ],
          [
           "pruner",
           16
          ]
         ]
        ],
        "tip": "A whiteout. Hooks come out of nowhere. Stay close to the fire-pots: out here, the cold is the real enemy."
       }
      }
     ],
     "else": [
      {
       "battle": {
        "id": "c132b3",
        "name": "Out of the White",
        "area": "iceline",
        "tier": 66,
        "mission": "survive",
        "style": "cold",
        "braziers": 3,
        "chill": 6,
        "time": 60,
        "waves": [
         [
          [
           "pruner",
           18
          ],
          [
           "frostthing",
           8
          ]
         ],
         [
          [
           "pruner",
           16
          ],
          [
           "frostthing",
           12
          ]
         ],
         [
          [
           "whitemarine",
           6
          ],
          [
           "pruner",
           16
          ]
         ]
        ],
        "tip": "A whiteout. Hooks come out of nowhere. Stay close to the fire-pots: out here, the cold is the real enemy."
       }
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "He finds them by their own ropes. Every hook that bites is a line back to the hand that threw it. {N} follows each one into the white, fast, and at the far end there's a grey hood with his arms still out, and then there isn't."
    ],
    [
     "nar",
     "One goes into a seal hole, hook and all, and the current under the ice takes him before he can scream. Two freeze where they fall. By the time the wind drops for a moment, they're white all over, and when {N} steps past one, it breaks at the waist like a dropped jug."
    ],
    [
     "nar",
     "Then the wind drops completely."
    ],
    [
     "nar",
     "Just for a moment. The way it does in the middle of a storm. The snow hangs in the air, not falling, not blowing. And standing in a small clear circle in front of {N}, with no hood and no hat and snow on his shoulders, is Mercer."
    ],
    {
     "L": "me",
     "R": "p2_mercer"
    },
    [
     "nar",
     "Same grey coat. Same white gloves. The pale hooked sword is still in its sheath. He looks at {N} the way he looked at him on the harbour steps. Already finished measuring."
    ],
    [
     "p2_mercer",
     "I heard about your sister."
    ],
    [
     "nar",
     "{N} doesn't answer."
    ],
    [
     "p2_mercer",
     "Collection is never meant to go like that. A Keeper is a person who is needed. You don't spend one in a street. It was wasteful. And it was wrong."
    ],
    [
     "me",
     "You told me to bring someone to hold the door."
    ],
    [
     "p2_mercer",
     "I did."
    ],
    [
     "me",
     "She held it."
    ],
    [
     "nar",
     "Mercer is quiet for a moment. Snow settles on his eyelashes. He doesn't blink it off."
    ],
    [
     "p2_mercer",
     "I didn't mean her. I don't think you'd believe that. I'm saying it anyway."
    ],
    [
     "p2_mercer",
     "You've healed a Root nobody asked you to heal. You've broken a post nobody asked you to break. Tithe sent me to see what sort of man does a thing like that twice."
    ],
    [
     "me",
     "And?"
    ],
    [
     "nar",
     "Mercer draws the sword. Slowly. The pale blade comes out of the sheath with no sound at all."
    ],
    [
     "p2_mercer",
     "And I'm still looking."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c132b2",
      "name": "Whiteout",
      "area": "iceline",
      "tier": 66,
      "mission": "duel",
      "style": "cold",
      "braziers": 3,
      "chill": 6,
      "boss": "a20_mercer",
      "tip": "Mercer, in the white. Watch for the hook. The cold hits harder than he does: keep moving between the fire-pots."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "{N} never knows exactly when the fight ends."
    ],
    [
     "nar",
     "He hits Mercer. He knows that. More than once. There's blood on the white glove, and a long tear in the grey coat. Mercer made a sound, once, a short breath through the teeth, when {N}'s spark caught him in the side."
    ],
    [
     "nar",
     "But the cold has been in {N}'s legs for a while now. Then it's in his hands. Then the last fire-pot goes out behind him with a hiss, and his knees just stop. He goes down on the ice. He tells his arm to lift. His arm thinks about it, and doesn't."
    ],
    [
     "nar",
     "Mercer stands over him. The hook of the pale sword rests on {N}'s collar, cold through the coat. It would take one pull."
    ],
    [
     "nar",
     "Mercer doesn't pull."
    ],
    [
     "p2_mercer",
     "You fought well. You fought angry. Angry is easy. Angry always leaves the same gap, in the same place, and you left it six times."
    ],
    [
     "p2_mercer",
     "You're cold. You're grieving. You're half a man right now. If I take you to Tithe like this, they'll weigh half a man, and we'll learn nothing."
    ],
    [
     "nar",
     "Far away, out in the white, a light is moving. Small and yellow. Swinging, slow, side to side. Step, and stop. Step, and stop. The way a man walks with a cane."
    ],
    [
     "think",
     "Dad."
    ],
    [
     "think",
     "Look up. See Dad. That's the way home."
    ],
    [
     "nar",
     "Mercer turns his head and watches the little light for a long moment."
    ],
    [
     "p2_mercer",
     "Your father?"
    ],
    [
     "me",
     "He's got one good leg. He can't even see his own feet out here."
    ],
    [
     "p2_mercer",
     "And he came anyway. With a lamp."
    ],
    [
     "nar",
     "Something moves in Mercer's face. It's gone before {N} can name it. Mercer lifts the sword off his collar, wipes the blade on his sleeve, and puts it away."
    ],
    {
     "gain": {
      "gold": 3280,
      "xp": 11840
     }
    },
    [
     "log",
     "Mercer came for the one who broke the post. He asked for me alone, on the ice, in a white. His hooks came out of nowhere. They went into seal holes and froze where they fell."
    ],
    [
     "log",
     "I hit him. More than once. But the cold got into me first, and I went down on the ice, and his hook was on my collar. Then I saw Dad's lamp."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_mercer"
    },
    [
     "nar",
     "The wind is coming back. The clear circle is closing in, white on every side. Mercer steps back toward the edge of it."
    ],
    [
     "p2_mercer",
     "Go home to your lamp, Mr Vey. Get warm. Get angry at the right things. Learn to hold something."
    ],
    [
     "p2_mercer",
     "We'll finish this when you can. I'll know when."
    ],
    [
     "nar",
     "He's halfway into the white when he stops, and looks back, once."
    ],
    [
     "p2_mercer",
     "I want you at your best."
    ]
   ]
  },
  {
   "id": "c133",
   "act": 20,
   "title": "The Cold Gift",
   "req": 100,
   "blurb": "Kell has two ways of saying goodbye. Half of Kell uses each.",
   "steps": [
    {
     "title": "The Cold Gift"
    },
    {
     "bg": "kell"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "{N} wakes up in the dog house under a heap of furs and three dogs. His fingers are fat and red and full of needles. The left little finger is white at the tip, like wax."
    ],
    [
     "nar",
     "Dad is sitting next to him on an upturned bucket, holding the lamp. His cane is across his knees. The bottom of it is wrapped in rags, frozen solid. His good leg is wrapped in more rags. He looks about a hundred."
    ],
    [
     "me",
     "You came out on the ice. In a white. With your leg."
    ],
    [
     "a8_aran",
     "Somebody had to hold the lamp. I'm the lamp-man. It's not a big job. You just stand there."
    ],
    [
     "me",
     "For four hours."
    ],
    [
     "a8_aran",
     "Ulla says three. Ulla's a liar. It felt like six."
    ],
    [
     "nar",
     "{N} puts a little spark into his own white finger. It goes pink and hurts like fury. He makes a noise. Dad looks pleased about the noise."
    ],
    [
     "a8_aran",
     "Good. Hurting means it's still yours."
    ],
    [
     "nar",
     "They sit for a bit. Biscuit puts her head on {N}'s chest and sighs, like he's the one who's been difficult."
    ],
    [
     "a8_aran",
     "Don't tell your mother. About the ice. She'll kill me. Then she'll bring me back, and kill me again, slower."
    ],
    [
     "me",
     "She's not here, Dad."
    ],
    [
     "a8_aran",
     "She's always here, son. That's the trouble with your mother."
    ],
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "That afternoon, {N} speaks in the hall. Properly, this time. He's earned it. He stands in front of the fire, in front of the whole of Kell, and his hands still hurt, and he keeps them out of his pockets anyway."
    ],
    [
     "me",
     "I'm going south. Where the white boats go. Where the light goes. To see who's taking it, and why, and to make them stop taking it without asking."
    ],
    [
     "me",
     "I'm not asking you to come. Kell's got roofs to fix and dogs to feed and the cold's my fault now. I know that."
    ],
    [
     "me",
     "I'm asking what you want. Each of you. Not the post. Not me. You."
    ],
    [
     "nar",
     "Ulla says it all again in the old tongue, a line behind. Then nobody says anything for a long time."
    ],
    [
     "p2_brannoch",
     "The white boats will come back. They always come back. They'll bring a new post. And Kell will pay its share, the way it always has, and the sea will stay down."
    ],
    [
     "p2_brannoch",
     "Anyone who thinks that's wise can stay sitting."
    ],
    [
     "nar",
     "Then Bera stands up. The hunter with the goose laugh. She doesn't laugh. She just stands."
    ],
    [
     "nar",
     "Then the woman who squeezed {N}'s arm in the street. Then the bucket man. Then two of the snowball kids, and their mother, who tries to pull them down, and then stands up too. Ost stands. Sits. Thinks. Stands again. Somebody laughs at Ost, and Ost laughs too, and stays standing."
    ],
    [
     "nar",
     "And the rest stay sitting. Not angry. Just sure. Old hunters, mostly. People with children in the old part of the grave field."
    ],
    [
     "p2_brannoch",
     "Count them, tall boy."
    ],
    [
     "nar",
     "Teo counts. Twice. He goes a bit pale."
    ],
    [
     "teo",
     "Half. Exactly half. Counted twice. I'll count it a third time if you want, but it'll be half."
    ],
    [
     "p2_brannoch",
     "Then half of Kell will answer when you ask, and half of Kell will pay when the white boats come. And the sea won't care which half it drowns."
    ],
    [
     "p2_ulla",
     "Then I'm going with him."
    ],
    [
     "nar",
     "She's standing on the bench at the end. Hood back. Spear in her fist. Three dog collars knotted on the strap."
    ],
    [
     "p2_ulla",
     "Someone from Kell has to go and see. Someone has to come back and say what's true. I'm the best hunter under fifteen. Everyone knows that."
    ],
    {
     "if": "p2_thaw",
     "then": [
      [
       "nar",
       "Brannoch is quiet so long that the fire settles. He looks at her. Then at {N}. Then down at his own right hand, the one that went in the post forty-one times."
      ],
      [
       "p2_brannoch",
       "You warmed us one at a time. You and your father, and your whole crew, grey to the knuckle, all night. I saw the lamp-man's hands."
      ],
      [
       "p2_brannoch",
       "I don't like you, boy. I want that clear. But if you ever ask, Kell will hear you. Both halves. You have my word, and the word of the elder is the oldest thing on this hill, now the post's gone."
      ],
      [
       "nar",
       "Then he does something nobody in the hall has ever seen. He gets up, crosses to his granddaughter, and puts his arms round her. Kell doesn't hug. Kell has never hugged. Three hundred people watch the elder hug a twelve-year-old, and nobody breathes."
      ],
      [
       "p2_brannoch",
       "Bring her back, Vey. The way your sister brought her street back."
      ]
     ],
     "else": [
      [
       "nar",
       "Brannoch doesn't look at her. He looks at {N}. Then at the far end of the hall, toward the edge of town, where two people stood holding hands on a step."
      ],
      [
       "p2_brannoch",
       "You broke it with your fist, and Tam and Agna didn't wake. Go south. Kell will wait for the white boats."
      ],
      [
       "nar",
       "He turns his back on the hall and sits down by the fire with his hands round a bowl he isn't drinking."
      ],
      [
       "p2_ulla",
       "Grandad."
      ],
      [
       "nar",
       "He doesn't turn round. Ulla stands on the bench a moment longer. Then she gets down, and walks out, and doesn't look back either. They're very alike."
      ]
     ]
    },
    {
     "bg": "iceline"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "They load the Present that night, in the ice, by the light of fire-pots. Furs. Seal fat. Dog food. A sled. Six barrels of something Ost swears is soup."
    ],
    [
     "nar",
     "Halfway through, Biscuit stops dead on the gangway and growls at the dark."
    ],
    [
     "nar",
     "Out on the ice, between the ship and the open water, there are lights moving. Grey hoods with lanterns. Thirty, maybe more. Carrying long iron bars and pots of oil. Mercer's ship has gone, but it left its Pruners behind with one last job."
    ],
    [
     "a9_orrel",
     "They're going for the rudder. Boy, a ship that can't steer can't breach. They'll freeze us in for the winter, all nice and legal."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c133b1",
      "name": "Fire on the Ice",
      "area": "iceline",
      "tier": 67,
      "mission": "hold",
      "style": "cold",
      "braziers": 4,
      "chill": 5,
      "time": 55,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         20
        ],
        [
         "frostthing",
         8
        ]
       ],
       [
        [
         "whitemarine",
         8
        ],
        [
         "pruner",
         14
        ]
       ],
       [
        [
         "pruner",
         18
        ],
        [
         "keeper",
         3
        ],
        [
         "whitemarine",
         4
        ]
       ]
      ],
      "tip": "Grey hoods are coming to burn the Present's rudder. Hold the ice by the ship. Keep near the fire-pots."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The oil pots never reach the ship. {N} sets them off in the Pruners' own hands, and they go up like torches, running, screaming, onto the thin ice by the open water, which gives way under all that heat. The black sea takes them, still burning, and puts them out."
    ],
    [
     "nar",
     "The marines are slower. Ulla kills one herself, with the black glass spear, in the gap under his helmet, and stands over him breathing hard until he stops moving. Then she wipes the spear in the snow, very carefully, like Brannoch taught her."
    ],
    [
     "nar",
     "Then the ice under the Present starts to crack. Not from the fight. From below. The heat of all that fire has opened a long black lane in the ice, from the ship's bow out to the open sea. And things are coming up it."
    ],
    [
     "p2_ulla",
     "Root-eels. And frost-things on the floes. Fire-boy, we're free. We have to go NOW, before it closes."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c133b2",
      "name": "The Lane Opens",
      "area": "iceline",
      "tier": 67,
      "mission": "survive",
      "style": "cold",
      "braziers": 3,
      "chill": 5,
      "time": 60,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "rooteel",
         18
        ],
        [
         "frostthing",
         10
        ]
       ],
       [
        [
         "frostthing",
         20
        ],
        [
         "rooteel",
         12
        ]
       ],
       [
        [
         "rooteel",
         22
        ],
        [
         "frostthing",
         8
        ]
       ]
      ],
      "tip": "The ice is breaking. Hold the deck while the Present pushes out through the lane. Stay warm."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The eels come over the rail glowing blue-green, and go back over it in pieces. The frost-things on the floes crack and drop into the black water as the Present's bow shoulders the ice apart. The ship groans. The ice groans back. Then, slowly, with a long scraping sigh, they're moving."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Half of Kell is out on the ice to see them go. They stand in a long line by the lane with fire-pots at their feet, so the ship has a road of little lights out to the sea. Bera has the other five dogs on leads. They howl at Biscuit. Biscuit, on the deck, howls back."
    ],
    [
     "nar",
     "Bera reaches the ship's side last, and holds up two things to {N} at the rail. In one hand, a small clay pot with a lid, warm, with a coal from the long hall's fire inside it. In the other, a spear tip of black glass, wrapped in fur."
    ],
    [
     "p2_ulla",
     "The hearth-coal, or the cold glass. Kell gives one to anyone who goes. You can't have both. Nobody gets both. That's the rule."
    ],
    [
     "me",
     "Which would you take?"
    ],
    [
     "p2_ulla",
     "Not telling. It's your gift. If I tell you, it's mine."
    ],
    {
     "choice": [
      {
       "t": "Take the hearth-coal.",
       "note": "Leaving Kell, you took a coal from the long hall's fire in a clay pot. The warmth of Kell goes with you, and with anyone who stands near you. This choice is permanent.",
       "set": {
        "p2_gift_hearth": 1
       },
       "steps": [
        {
         "gift": "hearth"
        },
        [
         "nar",
         "{N} takes the little clay pot. It's warm through his sore hands. Warmer than it should be. He can feel it reach out from the pot, a little way, to Ulla beside him, to Dad on the hatch, to the dogs."
        ],
        [
         "p2_ulla",
         "Good. Now nobody on this ship freezes. Kell fires don't go out. They just move house."
        ]
       ]
      },
      {
       "t": "Take the black glass.",
       "note": "Leaving Kell, you took a spear tip of black Kell glass. It bites cold. Whatever you hit hard, it slows. This choice is permanent.",
       "set": {
        "p2_gift_frostbite": 1
       },
       "steps": [
        {
         "gift": "frostbite"
        },
        [
         "nar",
         "{N} takes the black glass. Even through the fur, it bites, a clean deep cold, like the inside of the ice. When he closes his hand on it, his spark goes thin and sharp and hungry."
        ],
        [
         "p2_ulla",
         "Good. Now whatever you hit stays hit. Kell glass doesn't miss twice."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3320,
      "xp": 11960
     }
    },
    [
     "log",
     "Kell split in half. Half will answer if I ask. Half will pay when the white boats come back. Nobody was wrong. I asked them, and that's what they said."
    ],
    [
     "log",
     "Ulla came with us, and Biscuit. The grey hoods came to burn our rudder and went into the sea on fire. Half of Kell lit us a road of fire-pots out through the ice."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "By dawn the ice is behind them. The Present runs south on a hard cold wind, faster than she's gone since the ice line. Ulla is up the mast with Biscuit tied on in a sack, which Biscuit is pretending to hate."
    ],
    [
     "nar",
     "Then Ulla stops shouting. {N} looks up. She's pointing south, straight ahead, with her whole arm, and she's not saying anything at all."
    ],
    [
     "nar",
     "{N} climbs up to her. It takes a while. His hands still hurt. He looks where she's looking."
    ],
    [
     "nar",
     "Ahead of them, the sea changes colour. Not grey. Not blue. Black. A clean line across the water, like ink spilled on a page, from one end of the sky to the other. No light on it. No light under it. Not a single star reflected in it anywhere."
    ],
    [
     "nar",
     "Orrel is at the wheel below. She looks up at them, and then at the black water, and her face goes very still."
    ],
    [
     "a9_orrel",
     "You've found it. The edge of every chart. The light goes in there and it never comes out."
    ],
    [
     "a9_orrel",
     "Sailors call it Hush."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a19_seals",
   "name": "Seal Hole Watch",
   "giver": "p2_ulla",
   "tip": "Kell needs meat, and everything on the ice wants the same seals. Hold the seal holes while the hunters fish.",
   "req": 20,
   "area": "iceline",
   "tier": 63,
   "mission": "hold",
   "time": 55,
   "style": "cold",
   "braziers": 3,
   "chill": 4,
   "waves": [
    [
     [
      "frostthing",
      20
     ],
     [
      "frostthing",
      5
     ]
    ],
    [
     [
      "frostthing",
      18
     ],
     [
      "frostthing",
      8
     ]
    ],
    [
     [
      "frostthing",
      24
     ],
     [
      "rooteel",
      6
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3100,
    "xp": 8400
   },
   "bg": "iceline",
   "intro": [
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "p2_ulla",
     "Bera's fishing the seal holes. Everything with teeth is coming to watch. Stand by the fire-pots and kill what comes."
    ],
    [
     "me",
     "How long?"
    ],
    [
     "p2_ulla",
     "Till she's got four. Or till you're a seal. Whichever."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The last frost-thing cracks in half under {N}'s heel. The wolves lie round the seal holes where they dropped, stiff already, their blood frozen into red glass on the ice."
    ],
    [
     "p2_ulla",
     "Four seals. Bera says thank you. She said it in the old tongue, so it was ruder than that."
    ]
   ]
  },
  {
   "id": "j_a19_stump",
   "name": "The Stump",
   "giver": "p2_brannoch",
   "tip": "Grey hoods still climb the post road at night to read the broken stump. Frost-things nest in the warm ring round it. Brannoch wants the hill clean.",
   "req": 20,
   "area": "tithepost",
   "tier": 63,
   "mission": "clear",
   "time": 0,
   "style": "cold",
   "braziers": 4,
   "chill": 4,
   "waves": [
    [
     [
      "pruner",
      14
     ],
     [
      "frostthing",
      10
     ]
    ],
    [
     [
      "keeper",
      4
     ],
     [
      "pruner",
      12
     ],
     [
      "frostthing",
      8
     ]
    ],
    [
     [
      "whitemarine",
      6
     ],
     [
      "pruner",
      14
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3300,
    "xp": 8800
   },
   "bg": "tithepost",
   "intro": [
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "p2_brannoch",
     "There are lanterns on the post road again. Grey ones. They come at night and put their faces to the stump, like it still has something to say."
    ],
    [
     "p2_brannoch",
     "I don't like you, boy. But I like them less. Go up the hill."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "p2_brannoch"
    },
    [
     "nar",
     "The grey hoods lie round the broken post in the snow. The ones who reached for the stump are grey dust on the wind. The rest were broken where they stood. Their lanterns roll slowly down the post road and go out one by one."
    ],
    [
     "p2_brannoch",
     "Good. Leave them for the crows. The crows have had a bad winter too."
    ]
   ]
  }
 ],
 "pits": []
});})();
