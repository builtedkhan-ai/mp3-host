/* MEASURED - Part Two, act XXI: Hush, chapters 134-142. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a20",
 "cast": {},
 "bosses": {
  "a21_stalker": {
   "name": "The Stalker Mother",
   "title": "She comes down the cliff head first, listening for your heart",
   "draw": "spider",
   "bid": "a21_stalker",
   "hp": 123000,
   "dmg": 328,
   "spd": 140,
   "r": 56,
   "s": 4,
   "col": "#6f6b76",
   "bul": "#c9c2ff",
   "pat": [
    "chase",
    "lunge",
    "teleport",
    "summon:unlit",
    "fan",
    "ring",
    "lunge",
    "spiral"
   ]
  },
  "a21_seren": {
   "lives": true,
   "name": "Seren Gald",
   "title": "Eight months in the dark. Still angry.",
   "draw": "person",
   "cast": "a10_seren",
   "hp": 77400,
   "dmg": 339,
   "spd": 186,
   "r": 22,
   "s": 1.4,
   "col": "#c9a24a",
   "bul": "#ffe39a",
   "pat": [
    "teleport",
    "lunge",
    "fan",
    "chase",
    "spiral",
    "lunge",
    "ring",
    "teleport"
   ]
  },
  "a21_cartwarden": {
   "name": "The Cartwarden",
   "title": "A bull in white iron, with hooks on chains",
   "draw": "ogre",
   "bid": "a21_cartwarden",
   "hp": 130500,
   "dmg": 341,
   "spd": 92,
   "r": 62,
   "s": 4.4,
   "col": "#e8e5dc",
   "bul": "#f6f2e8",
   "pat": [
    "chase",
    "slam",
    "lunge",
    "fan",
    "summon:pruner",
    "ring",
    "slam",
    "lunge"
   ]
  }
 },
 "chapters": [
  {
   "id": "c134",
   "act": 21,
   "title": "No Lights",
   "blurb": "The sea goes black. Every lamp on the ship leans toward the shore at once. Then the shore starts to listen.",
   "req": 100,
   "steps": [
    {
     "title": "No Lights"
    },
    {
     "bg": "hush"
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
     "The Present crosses the line just after midnight. One moment there are stars in the water round the hull. The next moment there aren't."
    ],
    [
     "nar",
     "Everyone is on deck. Nobody decided to be. Hask stands at the rail with his bald head shining in the lamp light. Pim has both hands on the wheel. Teo has Counting by the collar, and Ulla has Biscuit, and both dogs have gone very quiet."
    ],
    [
     "nar",
     "Then the lamps start to lean."
    ],
    [
     "nar",
     "All of them at once. The mast lamp, the wheel lamp, the little lamp in Lio's hand. Every flame tips over sideways, toward a shore nobody can see yet. They stretch out long and thin, like toffee being pulled. Then they come off the wicks and fly away into the dark, one after another, like sparks up a chimney."
    ],
    [
     "nar",
     "The last one goes out with a tiny sound. Pip."
    ],
    [
     "nar",
     "After that there's nothing. Not dark like a bedroom at night. Dark like the inside of a shut fist."
    ],
    [
     "a3_pim",
     "I can't see the compass. I can't see the wheel. I can't see my own hands. Is anybody still on this ship, or is it just me now?"
    ],
    [
     "teo",
     "Counted. Everyone. I've got Counting. Counting's got me."
    ],
    [
     "a9_orrel",
     "Nobody move. Boy. Light. Small."
    ],
    [
     "nar",
     "{N} opens his hand and lets the laughing spark out."
    ],
    [
     "nar",
     "It comes out bright. Then it leans too. He feels it go, the way you feel a kite string snap tight in a gale. It drags at his palm, hard, toward the land."
    ],
    [
     "think",
     "It wants to go. Something over there wants it."
    ],
    [
     "nar",
     "He closes his fingers round it. Not tight. Dad said never tight. Like a bird. He holds it still, and it stays, a little gold light the size of an apple, shivering. It lights the deck for three steps round him and nothing past that."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is at the wheel beside Pim. He has the binnacle lamp lit again, and he's holding it with his bare palms on either side of the glass, the way he showed {N} in the dog house at Kell. The flame stands up straight. Under it, the compass shows."
    ],
    [
     "nar",
     "The needle isn't pointing north. It's pointing at the land, shaking, like a dog that's seen a rabbit."
    ],
    [
     "hanne",
     "That's not north. That's whatever is pulling. Everything on this ship that can point is pointing the same way."
    ],
    [
     "a8_aran",
     "Then that's the way we go. Steer by it, Pim. I'll hold."
    ],
    [
     "nar",
     "{N} counts in his head while Dad holds. Ten. Twenty. Thirty. Dad's breathing goes slow and careful, like a man carrying soup up stairs."
    ],
    [
     "nar",
     "At fifty, {N} looks at Dad's hands. In the little light, the fingertips are going white. Like wax. Like they did in the storm."
    ],
    [
     "me",
     "Dad. Put it down."
    ],
    [
     "a8_aran",
     "Pim needs the needle."
    ],
    [
     "me",
     "Pim can steer by me. Put it down."
    ],
    [
     "nar",
     "Dad doesn't. Not until Pim calls out that there's surf, dead ahead, and the line is good. Then he lets go. The flame leans over and is gone. Dad puts both hands in his armpits and doesn't say anything."
    ],
    [
     "p2_ulla",
     "Armpits. He knows that one. I taught him."
    ],
    [
     "nar",
     "That's when {N} notices the other thing. The quiet."
    ],
    [
     "nar",
     "The sea is still moving. He can feel the deck rise and fall under his boots. But it makes no sound. No slap on the hull. No hiss along the side. A sail creaks, and the creak goes out over the water and never comes back."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "a9_orrel",
     "Hush. Now you know why the sailors call it that."
    ],
    [
     "a9_orrel",
     "It's on the old charts. A black patch at the bottom of every map, with no name. The clerks always drew a little hand over it. Palm out. Like this. Stop. Or quiet. Nobody ever agreed which."
    ],
    [
     "nar",
     "Then they see the one light."
    ],
    [
     "nar",
     "It's high up and far off, on top of a cliff so tall {N} has to tip his head right back. A white glow. Steady. Cold. It doesn't shine down on anything. It just sits up there, like a moon that has decided to keep all its light for itself."
    ],
    [
     "think",
     "The only light in this whole place. And everything else is going into it."
    ],
    [
     "nar",
     "Hask lets the anchor go. The chain roars out, and in all that quiet it's the loudest sound {N} has ever heard. It goes across the water and hits the shore."
    ],
    [
     "nar",
     "And on the shore, something answers. Click. Click-click. Like somebody tapping two stones together. Then more of it, all along the beach, a small busy clicking, like rain starting."
    ],
    [
     "nar",
     "Then it stops. All at once."
    ],
    {
     "bg": "hush"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "They row in with no light at all. {N}, Ulla and Biscuit, Teo and Counting, Orrel, and Dad, who says the lamp-man goes where it's dark and won't hear another word about it. Hanne stays aboard with Lio, Pim and Hask, to measure the water and write down whatever happens to them."
    ],
    [
     "nar",
     "The beach is black sand. It squeaks under their boots, like walking on sugar."
    ],
    [
     "p2_ulla",
     "Sand's wrong. It squeaks. Kell sand doesn't squeak."
    ],
    [
     "me",
     "Kell doesn't have sand. It's all ice."
    ],
    [
     "p2_ulla",
     "If it did, it wouldn't squeak. Everyone knows that."
    ],
    [
     "nar",
     "{N} lets his spark out again, small, held still in his fist, and the beach comes into being three steps at a time. Black sand. Black rocks, wet and smooth. A pale crab with no eyes at all walks sideways out of his light like it's offended."
    ],
    [
     "nar",
     "Biscuit stops dead. Every hair on her back stands up. A long low growl starts somewhere down in her chest."
    ],
    [
     "p2_ulla",
     "Biscuit. Hush."
    ],
    [
     "nar",
     "Ulla gets her hand round Biscuit's muzzle. Too late. Biscuit barks."
    ],
    [
     "nar",
     "Once. In all that quiet, it's like a door slamming in an empty church. It hits the cliff and comes back. Three times. Bark. Bark. Bark."
    ],
    [
     "nar",
     "Then something moves at the edge of {N}'s light."
    ],
    [
     "nar",
     "Tall. Thin as a hat-stand. Grey as old smoke, bending low over the sand. It has a long smooth face with no eyes in it at all, turned toward where the sound was. Its mouth opens sideways."
    ],
    [
     "nar",
     "Then another, behind it. Then a dozen. The whole edge of the dark is moving, quietly, on long legs."
    ],
    [
     "p2_ulla",
     "Fire-boy. Bigger light. I want to see them."
    ],
    [
     "a9_orrel",
     "No. Smaller. They came for the noise. They'll stay for the light. Don't give them a lantern to aim at."
    ],
    {
     "choice": [
      {
       "t": "\"Bigger. If they're coming, I want to see them.\"",
       "note": "On the black beach you let your light out wide. You saw every one of them coming. So did they.",
       "set": {
        "p2_hush_big": 1
       },
       "steps": [
        [
         "me",
         "Bigger. If they're coming, I'm not doing this blind."
        ],
        [
         "nar",
         "{N} opens his fist. The spark jumps out to the size of a cart wheel, gold and wild, and the beach lights up for twenty steps. Every grey face on it turns toward him at once."
        ],
        [
         "a9_orrel",
         "There. Now you're a lighthouse. Lighthouses get a lot of visitors."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c134b1",
          "name": "The Black Beach",
          "area": "hush",
          "tier": 67,
          "mission": "survive",
          "style": "dark",
          "light": 290,
          "time": 60,
          "ally": "p2_ulla",
          "waves": [
           [
            [
             "unlit",
             18
            ],
            [
             "unlit",
             6
            ]
           ],
           [
            [
             "unlit",
             16
            ],
            [
             "rooteel",
             8
            ]
           ],
           [
            [
             "unlit",
             24
            ],
            [
             "unlit",
             4
            ]
           ]
          ],
          "tip": "A wide light. You see further, and so does everything in the dark. Survive until the beach goes quiet."
         }
        }
       ]
      },
      {
       "t": "\"Smaller. Let them come to me.\"",
       "note": "On the black beach you kept your light small and close, the way Orrel said. They had to come right up to you to find you.",
       "set": {
        "p2_hush_small": 1
       },
       "steps": [
        [
         "me",
         "Smaller. Let them come in close. Close is where I'm good."
        ],
        [
         "nar",
         "{N} closes his fingers until the spark is the size of a plum. The beach shrinks to two steps round his boots. Out in the black, the clicking starts again. Closer."
        ],
        [
         "a9_orrel",
         "Good. Now don't breathe so loud."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c134b3",
          "name": "The Black Beach",
          "area": "hush",
          "tier": 67,
          "mission": "survive",
          "style": "dark",
          "light": 180,
          "time": 60,
          "ally": "p2_ulla",
          "waves": [
           [
            [
             "unlit",
             14
            ],
            [
             "unlit",
             6
            ]
           ],
           [
            [
             "unlit",
             12
            ],
            [
             "rooteel",
             6
            ]
           ],
           [
            [
             "unlit",
             18
            ],
            [
             "unlit",
             4
            ]
           ]
          ],
          "tip": "A small light. They have to come close to find you. Survive until the beach goes quiet."
         }
        }
       ]
      }
     ]
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They break like dry sticks."
    ],
    [
     "nar",
     "{N} catches one by its long arm as it lunges, and the arm snaps at the elbow, and he puts a spark through the smooth place where its eyes should be. It folds down onto the sand in sections, like a dropped tent pole. One comes in low for Dad, and Teo picks it up by the neck and breaks its back over his knee."
    ],
    [
     "nar",
     "The last one tries to run. Ulla's black glass spear goes through its back and pins it to the sand, and she holds it there, teeth bared, until its legs stop."
    ],
    [
     "p2_ulla",
     "Kell wolves are smarter. Kell wolves at least run away when they're losing."
    ],
    [
     "me",
     "Kell wolves can see."
    ],
    [
     "p2_ulla",
     "...That's a good point. I hate it."
    ],
    [
     "nar",
     "Then the clicking starts again. Not on the beach. Above it. On the cliff."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Something is coming down the rock face, head first, the way a spider comes down a wall. Same grey as the others. But long. Much too long. Its body goes on up into the dark, and its arms reach down past it, feeling for the next hold. Its smooth blind face swings left. Then right. Then stops, pointed straight at {N}'s light."
    ],
    [
     "a9_orrel",
     "That's the mother of them. Every nest has one."
    ],
    [
     "a8_aran",
     "Son. She's listening for your heart."
    ],
    [
     "think",
     "Then I'd better keep it beating."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c134b2",
      "name": "The Stalker Mother",
      "area": "hush",
      "tier": 67,
      "mission": "boss",
      "style": "dark",
      "light": 220,
      "boss": "a21_stalker",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "unlit",
         14
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "Boss! She hunts by sound and comes in from the dark. Keep moving and keep your light close."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At the end, {N} puts his light out."
    ],
    [
     "nar",
     "Total dark. He stands still, the way Ulla stood at the seal holes. Not breathing. The Mother stops too. He can hear her up there, the slow click of her joints, turning, listening for him."
    ],
    [
     "nar",
     "She comes down to where she last heard him. Her face is right by his face. He can feel the cold air of her open mouth."
    ],
    [
     "nar",
     "He opens his hand inside it."
    ],
    [
     "nar",
     "The spark goes down her throat bright as noon. For one second {N} can see right through her, every long bone lit gold from the inside. Then she cracks open at every joint at once, light pouring out of the cracks, and comes apart in long burning pieces that fall down the beach and lie hissing on the black sand."
    ],
    {
     "gain": {
      "gold": 3360,
      "xp": 12080
     }
    },
    [
     "log",
     "Hush. The sea went black and every lamp on the ship leaned toward the shore and flew away. Dad held the compass lamp till his fingertips went white again. I made him stop. Late."
    ],
    [
     "log",
     "On the beach there are tall grey things with no eyes that hunt by sound. Biscuit barked once. They came. Their mother came down the cliff head first, and I lit her up from the inside."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "a9_orrel",
     "Put it out, boy. All of it. Everyone, stand still and shut up."
    ],
    [
     "nar",
     "{N} closes his hand. The last of the light goes."
    ],
    [
     "nar",
     "They stand on the black beach in the black, five people and two dogs, and listen. Nothing. No sea. No wind. Just Dad's breathing, a bit fast, and Counting's nose snuffling at the sand."
    ],
    [
     "nar",
     "Then a hand closes round {N}'s wrist."
    ],
    [
     "nar",
     "Not hard. Sure. A dry, strong hand that knew exactly where his wrist would be."
    ],
    [
     "nar",
     "Then a second hand, flat over his mouth."
    ],
    [
     "nar",
     "All round him, in the dark, he hears the others stiffen. Ulla's breath goes in sharp. Teo makes a small surprised sound and stops. Biscuit doesn't bark."
    ],
    [
     "nar",
     "Hands. On every side. Dozens of them."
    ],
    [
     "nar",
     "And not one of the people they belong to makes a single sound."
    ]
   ]
  },
  {
   "id": "c135",
   "act": 21,
   "title": "Oke",
   "blurb": "Hands in the dark, a warm cave, and two hundred people who never say a word.",
   "req": 100,
   "steps": [
    {
     "title": "Oke"
    },
    {
     "bg": "hush"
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
     "Nobody speaks. That's the strangest part."
    ],
    [
     "nar",
     "The hands take {N}'s wrists and walk him up the beach. They aren't rough. They don't drag. When the sand turns to rock, a hand taps the back of his knee, twice, and he lifts his foot, and there's a step there. When the roof comes down low, a hand presses the top of his head, and he ducks, and the rock brushes his hair."
    ],
    [
     "nar",
     "They wrap his fists while they walk. Strips of something soft and greasy, round and round, until his hands are two fat balls. No light can get out. He feels the spark move inside, cross, like a cat in a bag."
    ],
    [
     "think",
     "They know. They know exactly what's in my hand."
    ],
    [
     "nar",
     "Behind him, Ulla is hissing every rude word she has, in two languages. Somewhere further back there's a thump, and Teo says ow, very politely."
    ],
    [
     "nar",
     "Then a thump. Then another."
    ],
    [
     "teo",
     "Same rock. Counted. Three times. They keep telling me to duck. I keep not being short enough."
    ],
    [
     "nar",
     "Then the air changes. It gets warm. Not fire-warm. Wet-warm, like the inside of a washhouse on a Monday. Water drips somewhere, slow, plink, plink, like a clock."
    ],
    {
     "bg": "unlitcamp"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "It's a cave. {N} can tell by the sound. Every drip comes back from far away, from high up. It's huge."
    ],
    [
     "nar",
     "And it's full of people. He can hear them now. Breathing. Hundreds of people, breathing, all round him, close and far. A baby fussing, then hushed. A cough. Bare feet on wet stone. Clicks. Little clicks, everywhere, like knitting needles."
    ],
    [
     "nar",
     "But no talking. Not one word. Not even a whisper."
    ],
    [
     "a8_aran",
     "Son? You here?"
    ],
    [
     "me",
     "Here. They've wrapped my hands."
    ],
    [
     "a8_aran",
     "They took my cane. Then someone gave me an arm instead. A thin arm. It knew which leg was bad before I did."
    ],
    [
     "nar",
     "Someone sets {N} down on a ledge of warm rock. Hands leave him. He sits in the dark with his fat useless fists in his lap and listens to two hundred people not talking about him."
    ],
    [
     "nar",
     "Then he can feel the spark, under the wrapping. Pushing. It wants out. It wants up, to the light on the cliff. He could let it. It would burn through the grease in a breath."
    ],
    {
     "choice": [
      {
       "t": "Let the spark burn through. See them.",
       "note": "In the cave you let your light out to see the Unlit. They screamed. Oke slapped your hand shut. They had never seen light, and it hurt them.",
       "set": {
        "p2_oke_lit": 1
       },
       "steps": [
        [
         "nar",
         "{N} lets go a little. The wrapping smokes. Then the spark is out, gold, between his knuckles."
        ],
        [
         "nar",
         "For one second he sees them. A great dark cave with a warm pool in the middle, steaming. People on every ledge. Thin, pale, small, bare-headed. Children on hips. And every face turned toward his hand, eyes wide open."
        ],
        [
         "nar",
         "Then the screaming starts."
        ],
        [
         "nar",
         "Not words. Just sound, sharp and high, from every ledge at once. People throw their arms over their faces. A child falls off a ledge. A woman curls round her baby like the light is rain."
        ],
        [
         "nar",
         "A hand comes out of the dark and slaps {N}'s fist shut. Hard. The light goes."
        ],
        [
         "nar",
         "Quiet again. A lot of people breathing fast. Somewhere, the child who fell is crying, in a small, choked way, like crying is something you do quietly here."
        ],
        [
         "think",
         "It hurt them. I just wanted to see. And it hurt them."
        ]
       ]
      },
      {
       "t": "Keep it in. Listen first.",
       "note": "In the cave you kept your light in and listened. You counted their breathing in the dark. Nobody screamed.",
       "set": {
        "p2_oke_dark": 1
       },
       "steps": [
        [
         "nar",
         "{N} closes his hands round the spark, inside the wrapping, and holds it. Still. Like Dad said. Like a bird."
        ],
        [
         "nar",
         "He listens instead. Left of him, a family. Two big breaths, two small. Above, an old man who wheezes. Far off, where the drip is, a baby being fed."
        ],
        [
         "teo",
         "I'm counting the breathing. I'm up to a hundred and ninety. It's hard. Some of them are holding it."
        ],
        [
         "me",
         "Why would they hold it?"
        ],
        [
         "teo",
         "To hear us better."
        ],
        [
         "think",
         "Two hundred people. And not one of them is scared enough to make a sound. That's how scared they are."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Footsteps come. Bare ones. Different from the others. They don't feel for the floor. They know it."
    ],
    [
     "nar",
     "Somebody crouches in front of {N}. He can smell her. Salt, and wet stone, and something sharp, like crushed leaves. Two hands find his face. Cool fingers, hard at the tips, moving over his cheeks, his nose, his eyebrows. Reading him, like Varga reading paper."
    ],
    [
     "nar",
     "Then they take one of his wrapped hands and turn it over. A finger draws on the back of it. Fast shapes. A circle. A line. A tap."
    ],
    [
     "me",
     "I don't know what that means. I'm sorry. I don't know."
    ],
    [
     "nar",
     "The finger stops. Then it knocks, twice, on something hard. Knock-knock. Her own chest, {N} thinks. Then it does it again. Knock-knock."
    ],
    [
     "p2_ulla",
     "Oke. That's what it sounds like. Oke. It's her name. That's how she says her name."
    ],
    [
     "me",
     "How do you know that?"
    ],
    [
     "p2_ulla",
     "Because Kell hunters do the same thing. At the seal holes. You can't talk at the seal holes, or the seals hear. So you tap. You tap your name on your chest so people know who's next to them in the dark."
    ],
    [
     "nar",
     "A hand finds Ulla's hand. The finger draws on it. Ulla goes very still, and then draws back."
    ],
    [
     "p2_ulla",
     "She asked how many. That's a hunters' sign too. Fingers spread, then a fist. How many. I told her five, and two dogs. Then I said dogs aren't people. Then I said Biscuit's more people than most."
    ],
    [
     "nar",
     "Somebody in the dark makes a sound. Short. Breathy. It might be a laugh. It's the first sound {N} has heard anyone in this cave make on purpose."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Then the clicking starts outside the cave. Not the soft clicking of the camp. Harder. Metal on rock. And voices. Real voices, flat and calm and bored."
    ],
    [
     "p2_pruner",
     "Light was seen on the shore. Someone is carrying. Find the carrier. Check the caves."
    ],
    [
     "nar",
     "Light comes up the tunnel. White light, cold, swinging. Lanterns. All round {N}, two hundred people pull back into the rock at once, like a tide going out."
    ],
    [
     "nar",
     "The light reaches the cave mouth. Grey hoods. Hooks. And at the front, a pale Keeper in white, both hands round a lantern, holding its flame dead still so it can't lean away to the cliff. It lights the cave like a cold noon."
    ],
    [
     "nar",
     "The Unlit can't look at it. {N} sees them in it now: men and women with knives of black stone in their fists, twisting away from the light, eyes screwed shut, tears running. A man throws a stone, blind, and it misses by a mile."
    ],
    [
     "nar",
     "Oke is right in front of him. Shaved head. Scars across her scalp like pale string. She's looking at the lanterns with her eyes slitted almost shut, and she knows what's coming, and she can't stop it."
    ],
    [
     "nar",
     "She tears the wrapping off {N}'s fists with her teeth."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c135b1",
      "name": "Lanterns in the Cave",
      "area": "unlitcamp",
      "tier": 68,
      "mission": "protect",
      "style": "dark",
      "light": 230,
      "protect": "p2_oke",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         16
        ],
        [
         "keeper",
         4
        ]
       ],
       [
        [
         "pruner",
         14
        ],
        [
         "unlit",
         10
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
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "Grey hoods brought lanterns into the cave. The Unlit can't fight in the light. Keep Oke alive and put the lanterns out."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} goes for the lanterns first. He breaks them on the hooks that carry them. Every one he smashes leaves a pocket of dark behind it, and something moves into that dark, quick and silent."
    ],
    [
     "nar",
     "The Unlit don't need to see. Once the light's gone, they don't even try. Hands come out of the black and take grey hoods by the ankle and the throat. There's a short wet sound, every time, and then a body hits the stone. Nobody shouts. Not the Unlit. Not the hoods."
    ],
    [
     "nar",
     "The Keeper at the front holds her lantern to the end. Still. Perfect. {N} puts a spark through the glass, and the flame leans at last, free, and flies off up the tunnel toward the cliff. The Keeper stands with her empty hands out. Then she goes grey, all at once, like ash holding a shape, and falls into the warm pool, and is gone."
    ],
    [
     "nar",
     "The last two marines try to back out the way they came. Something long comes down the tunnel behind them from outside, drawn by the noise. A stalker. It takes them both into the dark, and the clicking of its joints goes away down the hill."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Afterwards, the cave is dark again. People come out of the rock. {N} hears them dragging the bodies away, toward the drip. He hears a splash. Then another."
    ],
    [
     "teo",
     "Twenty-two grey hoods. Counted. All in the water now. I didn't ask where the water goes."
    ],
    [
     "nar",
     "Then a hand finds Dad in the dark, and then two more. An old woman. {N} can tell by her breathing, wheezy and slow. She takes Dad's white fingertips and tucks them, one hand at a time, firmly, into her own armpits."
    ],
    [
     "a8_aran",
     "Oh. Hello. Well. That's very kind."
    ],
    [
     "p2_ulla",
     "See? Everyone knows armpits. Even here. Everybody in the world knows except you lot."
    ],
    {
     "gain": {
      "gold": 3400,
      "xp": 12200
     }
    },
    [
     "log",
     "Hush. The people here live in a warm cave by a pool, with no fire and no light and no words. They tap their names on their chests. Their leader is Oke."
    ],
    [
     "log",
     "Grey hoods came up the tunnel with lanterns held still by a Keeper. The Unlit couldn't look at the light. I broke the lanterns, and then the dark did the rest."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Late, when the cave has gone quiet, Oke comes back."
    ],
    [
     "nar",
     "She sits beside {N} on the warm rock. She doesn't touch his face this time. She finds his right hand, the bare one, and holds it palm up on her knee. She can feel it, he thinks. The warmth. She keeps putting her fingertips near it and taking them away, like someone near a stove."
    ],
    [
     "think",
     "She's never touched a light. Nobody here has. Only the lanterns that come to take them."
    ],
    [
     "nar",
     "So he opens his hand. Just a little. The laughing spark comes out, tiny, no bigger than a pea. It sits in the middle of his palm and leans toward the cliff, and he holds it still."
    ],
    [
     "nar",
     "It lights her face from below. A strong face, all bone. Scars. Eyes very wide, very dark, the pupils huge. She doesn't scream. She looks."
    ],
    [
     "nar",
     "She reaches out one finger. Slowly. And touches it."
    ],
    [
     "nar",
     "The spark jumps. Not away. Toward her. It goes up her finger like it knows the way."
    ],
    [
     "nar",
     "Oke snatches her hand back so fast she nearly falls off the rock. She holds it against her chest with the other hand, tight, like it's been bitten. Her breath goes in and out, fast, and her eyes don't leave {N}'s palm."
    ],
    [
     "nar",
     "She's not hurt. {N} can see that. She's scared. More scared than she was of the lanterns."
    ]
   ]
  },
  {
   "id": "c136",
   "act": 21,
   "title": "Hands",
   "blurb": "A language you speak into someone else's palm. Teo is very good at it. Nobody saw that coming.",
   "req": 100,
   "steps": [
    {
     "title": "Hands"
    },
    {
     "bg": "unlitcamp"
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
     "There's no morning in Hush. There's the drip."
    ],
    [
     "nar",
     "It falls from the roof of the cave into the warm pool, slow and even, all day and all night. The Unlit sleep when it's slow and wake when it's fast, after rain on the cliff. Teo has counted it. Eleven drips to a breath. He says it's the most reliable clock he's ever met."
    ],
    [
     "nar",
     "Oke sent runners to the ship in the night. Now Lio sits on the warm rock beside {N}, with Hanne on his other side, both of them led up from the beach by the hand like children at a fair. Lio's hair is sticking up. His eyes are shining in the tiny light of {N}'s held spark. He looks like a man who has been given a present the size of a house."
    ],
    [
     "a8_lio",
     "A whole language. Nobody's ever written it down. Nobody even knew it was here. Do you understand what that is, Vey? That's my birthday. That's every birthday."
    ],
    [
     "hanne",
     "He cried on the beach."
    ],
    [
     "a8_lio",
     "I sneezed on the beach."
    ],
    [
     "hanne",
     "You sneezed out of your eyes, then."
    ],
    [
     "nar",
     "The Unlit don't sign in the air. There's nothing in the air to see. They sign on each other. Into a palm, on a forearm, on the back of a hand. Short hard shapes, pressed in with the fingertips. Taps. Squeezes. A thumb dragged across a wrist."
    ],
    [
     "nar",
     "An old man with a wheeze sits down in front of them. He has no teeth and the patience of a rock. He takes {N}'s hand, and the lessons begin."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "A squeeze is yes. A flick off the palm is no. Two fingers on the lips is eat. A slow tap, tap in the middle of the hand is water, like the drip. A hand cupped over the top of your head is child."
    ],
    [
     "nar",
     "A thumb pushed up the inside of the wrist means up. It also means the cliff. It also means the light up there. When the old man makes that one, his face changes. Every time."
    ],
    [
     "nar",
     "Numbers are on the fingers. One to ten on one hand, folded and touched in a way that takes {N} five goes to see. Teo gets it in one."
    ],
    [
     "teo",
     "Again."
    ],
    [
     "nar",
     "The old man does twenty. Then fifty. Then something that might be a hundred and forty-four. Teo answers every one into his palm before the old man has finished."
    ],
    [
     "nar",
     "Then Teo starts asking questions. Slow ones, with his huge careful hands. How many in the cave. How many children. How many old. How many lost last winter. The old man answers. Teo's face goes stiller and stiller."
    ],
    [
     "a8_lio",
     "How is he faster than me? I speak six languages. I'm a professional."
    ],
    [
     "hanne",
     "He's spent his whole life talking in numbers. Now he's found people who start with numbers too."
    ],
    [
     "teo",
     "A hundred and ninety-eight in the cave. Forty-one children. Eleven lost last winter. He says the cold took them. He doesn't mean cold. He means the cliff. I asked what he meant, and he did the up sign."
    ],
    [
     "nar",
     "Nobody says anything for a while. The drip drips."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "By the slow drip, {N} can do about twenty signs. Badly."
    ],
    [
     "nar",
     "He tries one on a woman who brings him a shell full of something cold and salty that tastes of the bottom of the sea. He means thank you. He presses it into her palm, very carefully, the way the old man showed him."
    ],
    [
     "nar",
     "She goes still. Then she makes the breathy sound, the Unlit laugh, and passes it on to the woman next to her, who passes it on. Within a minute, half the cave is breathing out in little huffs."
    ],
    [
     "p2_ulla",
     "You told her she's a fish."
    ],
    [
     "me",
     "I did not."
    ],
    [
     "p2_ulla",
     "You did. Flat hand, wiggle. Fish. You told a lady she's a fish."
    ],
    [
     "me",
     "That's what the old man showed me for thank you!"
    ],
    [
     "teo",
     "He showed you thank you on the wrist. You did it on the palm. On the palm, it's fish."
    ],
    [
     "nar",
     "Later, Oke passes him in the dark. She stops. She takes his hand, flat, and wiggles it, and walks off."
    ],
    [
     "p2_ulla",
     "She says you're a fish too."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad sits by the warm pool on his own, with his cane across his knees again. Somebody brought it back in the night and laid it by his feet. He keeps reaching into his coat for matches, then stopping."
    ],
    [
     "me",
     "You all right?"
    ],
    [
     "a8_aran",
     "A lamp-man in a town with no lamps. I'm like a baker in a town with no bread. I keep wanting to fix something, and there's nothing to fix."
    ],
    [
     "me",
     "There's me."
    ],
    [
     "a8_aran",
     "You're not broken, son. You're just loud in the wrong language. That's different."
    ],
    {
     "bg": "hush"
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
     "At low water, the Unlit go down to the shore to eat."
    ],
    [
     "nar",
     "Things crawl up out of the sea at night here. {N} hears them before he sees them. A wet sliding on the black sand, slow, a lot of it. Bulbs as big as pumpkins, on short root legs, glowing very faintly green inside, the only colour on the whole beach. Rootspawn. Teo signs it to the old man. The old man signs back food."
    ],
    [
     "nar",
     "The hunters go out in a line, holding hands, so nobody gets lost. {N} holds his spark small, the size of an acorn, so he can see his own feet and not much else. A small boy has attached himself to Biscuit, one fist in her fur. He was in the cave all morning. Nobody seems to mind where he goes."
    ],
    [
     "nar",
     "The old man signs into {N}'s palm, fast. Left. Two. Kill. Quiet."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c136b1",
      "name": "Low Water",
      "area": "hush",
      "tier": 68,
      "mission": "clear",
      "style": "dark",
      "light": 200,
      "ally": "teo",
      "waves": [
       [
        [
         "rootspawn",
         14
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rootspawn",
         16
        ],
        [
         "rooteel",
         10
        ]
       ],
       [
        [
         "rootspawn",
         18
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "Rootspawn crawl up the black beach at low water. Kill them for the Unlit. They burst into little ones when they die, so finish those too."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The bulbs split when {N} hits them, wet and green, and little ones come scuttling out of the middle. He crushes those under his boots, and they pop like seaweed. The hunters go after the big ones with black stone knives, and cut the legs off, and leave them twitching on the sand to be carried home."
    ],
    [
     "nar",
     "The eels are worse. They come up out of the shallows fast and glowing, all teeth, and Teo ends up holding one in each fist, at arm's length, while {N} burns their heads off."
    ],
    [
     "nar",
     "The stalkers come last, to the noise. Four of them, long and grey. One gets a hunter by the arm and starts to pull him into the black. The old man signs one word into {N}'s palm and lets go of his hand. Go."
    ],
    [
     "nar",
     "{N} goes. He puts the stalker into the sand face first and breaks its back with his knee, and it folds up like a deckchair and stops. The hunter it grabbed sits up, feels his arm, and squeezes {N}'s hand. Yes. Yes. Yes. Like he can't stop."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Back in the cave, with the bulbs roasting on the warm stones by the pool, Oke sits down in front of {N}. Teo sits beside them, to help. She takes {N}'s hand."
    ],
    [
     "nar",
     "For the first time, he can follow. Not all of it. Enough."
    ],
    [
     "p2_oke",
     "[signs] You. Why. Here."
    ],
    [
     "nar",
     "She waits. Her fingers stay on his palm, light, ready to read his answer."
    ],
    [
     "think",
     "She's asking why I came. Nobody comes here. Not on purpose."
    ],
    {
     "choice": [
      {
       "t": "\"To stop them taking your light.\"",
       "note": "In the cave Oke asked why you came. You told her you came to stop the white ones taking Hush's light. She laughed, without a sound.",
       "set": {
        "p2_hush_stop": 1
       },
       "steps": [
        [
         "nar",
         "{N} signs it slowly. Stop. Them. Up. Taking. It's clumsy. He has to do \"taking\" with a grab, because nobody taught him the real one."
        ],
        [
         "nar",
         "Oke reads it. Then she makes the little huff of breath, and it isn't the friendly one. She signs to Teo, fast."
        ],
        [
         "teo",
         "She says everyone who comes says that. She says the white ones said that too, the first time. Stop the sea. Keep you safe."
        ]
       ]
      },
      {
       "t": "\"To ask what you want.\"",
       "note": "In the cave Oke asked why you came. You told her you came to ask Hush what it wants. She had to have it signed twice.",
       "set": {
        "p2_hush_ask": 1
       },
       "steps": [
        [
         "nar",
         "{N} signs it slowly. Ask. You. Want. What. He gets the order wrong. He does it again."
        ],
        [
         "nar",
         "Oke reads it. Then she reads it again, her fingers going over his twice, like she thinks she's made a mistake. She turns to Teo and signs something."
        ],
        [
         "teo",
         "She says nobody ever asked. She wants to know what happens when you get the answer. She says asking is easy. It's the next bit she's worried about."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3440,
      "xp": 12320
     }
    },
    [
     "log",
     "Hand-talk. You speak it into someone else's palm. Squeeze for yes, flick for no. On the wrist, thank you. On the palm, fish. I told a lady she was a fish."
    ],
    [
     "log",
     "Teo learned it in one morning. A hundred and ninety-eight in the cave, forty-one children, eleven lost last winter to the cliff. We hunted rootspawn on the shore at low water, and killed what came for the hunters."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Later, when the drip has gone slow and most of the cave is asleep, Oke is still there. She hasn't moved. She's been sitting in front of {N}, very still, for a long time."
    ],
    [
     "nar",
     "Then she takes his hand again. She signs one thing. A short hard shape, pressed in deep."
    ],
    [
     "nar",
     "He doesn't know it. He looks at Teo, half asleep against the wall."
    ],
    [
     "teo",
     "That one's new. Do it to me."
    ],
    [
     "nar",
     "Oke does it on Teo's palm. Teo is quiet for a moment."
    ],
    [
     "nar",
     "Then Oke reaches out and puts two fingers flat on {N}'s chest. Right over the place where the spark lives. And taps. And signs it again, into his hand. And taps his chest again. And signs it again."
    ],
    [
     "teo",
     "It's the sign for someone who takes. Who takes what isn't theirs."
    ],
    [
     "teo",
     "Thief."
    ],
    [
     "nar",
     "Oke does it again. And again. Not angry. Not loud. Just sure, the way you'd tell someone their coat is on fire."
    ],
    [
     "p2_oke",
     "[signs] Thief. Thief. Thief."
    ]
   ]
  },
  {
   "id": "c137",
   "act": 21,
   "title": "Where the Light Goes",
   "blurb": "Every road of light in the south runs to one place. Hanne brought a notebook from home. It knows one of them.",
   "req": 100,
   "steps": [
    {
     "title": "Where the Light Goes"
    },
    {
     "bg": "unlitcamp"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "{N} doesn't sleep. He lies on the warm rock with his hand shut tight round the spark and the word going round in his head."
    ],
    [
     "think",
     "Thief. I never took anything. It was mine. It's always been mine."
    ],
    [
     "think",
     "Dad brought it home from the wall. A spark from a leaking stone. I grabbed it. That's the story. That's the whole story."
    ],
    [
     "nar",
     "When the drip goes fast, Oke comes and takes his wrist. She doesn't sign. She just pulls. He gets up, and she leads him out of the cave, with Teo and Hanne and Ulla behind on a chain of hands."
    ],
    [
     "nar",
     "On the way, they pass a young mother carrying a baby. Oke stops. She takes {N}'s hand and puts it on the baby's hand, very gently. It's tiny. It's cold. Not chilly. Cold all through, like a pebble from the sea."
    ],
    [
     "nar",
     "Oke signs, slowly, so Teo can follow. Teo says it out loud, one piece at a time."
    ],
    [
     "teo",
     "Born. Warm. Every child. A little light in the hand."
    ],
    [
     "teo",
     "Three days. Four. Then it goes. Up."
    ],
    [
     "teo",
     "The mother feels it go. The hand goes cold. Every child. Every one. Ever."
    ],
    [
     "nar",
     "The woman holds her baby closer and moves off into the dark."
    ],
    [
     "think",
     "The fingertips. Pia's fingertips, grey and cold, every time she held something. That was an hour. This is their whole lives."
    ],
    [
     "teo",
     "She says nobody in Hush has ever had light longer than four days. She says when it goes up, it doesn't come back. She says the only light that ever comes down the cliff is in a lantern, held by a white one, looking for more."
    ],
    [
     "nar",
     "Oke takes {N}'s hand and puts it flat on his own chest, over the spark. Then she does the up sign, thumb hard up the inside of his wrist."
    ],
    [
     "teo",
     "She says your light tastes like up. She felt it when she touched it. She says it isn't from a mother. It's from the cliff. Or somewhere like the cliff. That's why she said it."
    ],
    [
     "think",
     "The wall stone. Dad's spark came out of a leaking stone in the Saltgate wall. And Dad stood on a hill in Kell and looked at a white post and went the colour of snow."
    ],
    [
     "think",
     "Fourteen years ago. In our wall."
    ],
    [
     "nar",
     "{N} doesn't say any of that. He doesn't have the signs for it. He isn't sure he has the words."
    ],
    {
     "bg": "hush"
    },
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "The cliff foot is a long walk round the bay, over rocks like black glass. Oke leads by ear. Every few steps she clicks two pebbles together, and listens to what comes back, and turns. Ulla does it too after a while. She's not very good at it. She keeps it up anyway."
    ],
    [
     "p2_ulla",
     "It's like the seal holes. You listen to what the ice says back."
    ],
    [
     "nar",
     "Ulla and Oke have decided they like each other. Nobody knows how. They've never said a word to each other. They just walk side by side, clicking, both of them looking cross."
    ],
    [
     "nar",
     "Once, Ulla clicks, and something clicks back from very close. She freezes. Oke freezes. Everyone freezes. Then a fat pale crab walks out from between Ulla's boots, clicking its claws, very pleased with itself."
    ],
    [
     "p2_ulla",
     "Don't. Nobody say anything."
    ],
    [
     "nar",
     "Nobody says anything. Teo's shoulders shake for the next half mile, and every so often Hanne makes a small clicking noise with her tongue, very quietly, to nobody."
    ],
    [
     "nar",
     "Then they come round the last rock, and the sea is glowing."
    ],
    [
     "nar",
     "Not much. A faint green-white, deep down. But there's no other light anywhere, so it looks like a city at night seen from a hill. Lines of it, under the black water. Dozens. Thick ones and thin ones, all running across the sea floor from every direction, like the spokes of a wheel. And every spoke ends in the same place. Here. Under the cliff."
    ],
    [
     "hanne",
     "The Rootway. And more. All of them. Every road of light in the south comes here."
    ],
    [
     "nar",
     "Where they meet, they go up. Into the cliff, through great white pipes set into the black rock, thick as towers. Up and up into the dark, toward the one cold light at the top."
    ],
    [
     "nar",
     "And the pipes leak. Not much. A thin glow at every joint. Rootspawn cling there in clusters, drinking, pulsing green. Grey hoods walk the pipe-foot with lanterns, scraping them off with long hooks. A Keeper stands at every joint, palms flat on the white pipe, eyes like milk, holding the leak still."
    ],
    [
     "p2_oke",
     "[signs] Up. Take. All."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c137b1",
      "name": "The Pipe-Foot",
      "area": "hush",
      "tier": 69,
      "mission": "clear",
      "style": "dark",
      "light": 240,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         16
        ],
        [
         "rootspawn",
         10
        ]
       ],
       [
        [
         "keeper",
         5
        ],
        [
         "pruner",
         12
        ],
        [
         "rootspawn",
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
       ]
      ],
      "tip": "Grey hoods guard the great pipes at the cliff foot. Rootspawn cling to the leaks. Clear the pipe-foot, and stay in your light."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The hoods die in the dark between their own lanterns. {N} puts out a lantern, and the grey hood holding it is gone before he can turn, pulled down onto the black glass rocks by Oke and two hunters, and doesn't get up."
    ],
    [
     "nar",
     "The marines he throws against the pipes. They hit the white stone and stick for a second, like the captain on the post at Kell. Then the pipe drinks them. Grey, dry, gone. Their plate falls off them in pieces and rolls into the sea."
    ],
    [
     "nar",
     "The Keepers never move. They hold their joints to the end. When there's nobody left to give them orders, they're still holding. {N} watches the grey climb up their wrists. Then they're dust on the rocks, and their white robes lie on top."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "With the Keepers gone, the joints start to leak harder. Light runs down the white pipes in little streams, like rain down a window. And right by {N}'s hand there's a small one. A feeder pipe, no thicker than his arm, cracked at the joint. Glowing."
    ],
    [
     "think",
     "That's theirs. That's Hush's. Babies' hands. I could break it right now. Let it out. Let them see one thing, just once."
    ],
    [
     "nar",
     "Oke has seen him look at it. She's gone very still."
    ],
    {
     "choice": [
      {
       "t": "Break the feeder. Give it back.",
       "note": "At the cliff foot you broke a feeder pipe to give Hush back its light. For a minute, Hush could see. It hurt them, and the sea jumped.",
       "set": {
        "p2_pipe_broke": 1
       },
       "steps": [
        [
         "nar",
         "{N} puts his fist through the joint. The pipe splits like a reed."
        ],
        [
         "nar",
         "Light pours out. Warm and gold, not white. It floods across the rocks and over everyone, and for one long moment the bay is bright as a summer evening at home."
        ],
        [
         "nar",
         "The hunters scream and fall to their knees with their arms over their eyes. Oke doesn't. She stands in it with her eyes streaming and her teeth bared, and looks. At the rocks. At the sea. At her own hands, held up in front of her face."
        ],
        [
         "nar",
         "Then the sea jumps."
        ],
        [
         "nar",
         "The water at the cliff foot heaves up the rocks, a hand's width, then two, cold and fast, and things come up with it, glowing, hungry for the spill."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c137b2",
          "name": "The Spill",
          "area": "hush",
          "tier": 69,
          "mission": "survive",
          "style": "dark",
          "light": 300,
          "time": 55,
          "ally": "p2_ulla",
          "waves": [
           [
            [
             "rootspawn",
             18
            ],
            [
             "rooteel",
             10
            ]
           ],
           [
            [
             "rootspawn",
             14
            ],
            [
             "unlit",
             8
            ]
           ],
           [
            [
             "rooteel",
             16
            ],
            [
             "rootspawn",
             14
            ]
           ]
          ],
          "tip": "The spilled light draws everything out of the sea. Survive until it's gone."
         }
        },
        {
         "music": "story"
        },
        [
         "nar",
         "When it's over, the light is gone. Back up the cliff, leaned away through the broken pipe in a long gold thread. The rocks are covered in burst green bulbs and dead eels. The water stays up where it jumped. It doesn't go back down."
        ],
        [
         "nar",
         "Oke walks to {N} through the wet. She doesn't sign. She slaps him, open-handed, across the face. Then she takes his hand and signs into it, hard."
        ],
        [
         "teo",
         "She says: thank you. And: never again. Both. She means both."
        ]
       ]
      },
      {
       "t": "Leave it. Ask her first.",
       "note": "At the cliff foot you didn't break the feeder pipe. You asked Oke. She said the last person who broke a pipe was standing where the sea came up.",
       "set": {
        "p2_pipe_left": 1
       },
       "steps": [
        [
         "nar",
         "{N} takes his hand away from the pipe. He turns to Oke, and finds her hand in the half-dark, and signs. Clumsy. Break. Give. Yes? No?"
        ],
        [
         "nar",
         "Oke's answer is a flick off his palm. No. Then a lot more, fast, to Teo."
        ],
        [
         "teo",
         "She says someone broke one, long ago, when she was small. A big one. The light came out, and everyone saw. Then the sea came up the beach like a wall and took the low caves. Her mother was in the low caves."
        ],
        [
         "teo",
         "She says the white ones press. The pipes press down. On the sea. Take the hand off, and the sea gets up."
        ],
        [
         "nar",
         "Oke takes {N}'s hand away from the feeder pipe and holds it a moment. Then she lets go, and turns her back on the glowing joint, and walks."
        ],
        [
         "nar",
         "{N} looks at the little stream of light running down the white pipe, a foot from his face, going up and away for ever."
        ],
        [
         "think",
         "Asking's easy, she said. It's the next bit."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 3480,
      "xp": 12440
     }
    },
    [
     "log",
     "Every baby in Hush is born with a little light in its hand. In three or four days it goes up the cliff, and never comes back. That's why Oke called me a thief. My light tastes like up."
    ],
    [
     "log",
     "Every road of light in the south runs to the foot of the cliff and goes up into white pipes. The pipes press down on the sea. Keepers hold the leaks still until they turn to dust."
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
     "On the way back, Hanne stops at the edge of the water. She kneels on the black rock and holds her old measuring glass over the glowing lines below, one after another, the way she used to hold it over the Breakwater, with her notebook open on her knee."
    ],
    [
     "nar",
     "She's quiet for a long time. Then she goes back to the start of the notebook. The very first pages. Eleven years old, those pages. Saltgate pages."
    ],
    [
     "hanne",
     "Vey. You remember my tide marks? On the harbour wall?"
    ],
    [
     "me",
     "Hand's width since spring."
    ],
    [
     "hanne",
     "Under the marks there's a crack. Thin as a hair. It's always leaked a thread of light down into the harbour. I've measured it for eleven years. It has a beat, like a pulse. Twice a minute, with a little hiccup on the second one. I always thought it went to the Deep."
    ],
    [
     "nar",
     "She holds the glass over one thin line, among all the others. A small one. Easy to miss."
    ],
    [
     "nar",
     "{N} watches the needle. Pulse. Pulse, with a hiccup. Pulse. Pulse, with a hiccup."
    ],
    [
     "hanne",
     "That's ours. That's the crack under my tide marks."
    ],
    [
     "hanne",
     "It doesn't go to the Deep. It comes here. The Saltgate's still paying."
    ]
   ]
  },
  {
   "id": "c138",
   "act": 21,
   "title": "Seren",
   "blurb": "Somebody in Hush fights with her eyes shut, and she's been waiting a long time to hit someone.",
   "req": 100,
   "steps": [
    {
     "title": "Seren"
    },
    {
     "bg": "unlitcamp"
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
     "Dad is sitting by the warm pool when they get back, feet in the water, trousers rolled up. There's an Unlit toddler asleep against his side. He's afraid to move in case he wakes her."
    ],
    [
     "nar",
     "{N} sits down on the other side and tells him. The lines of light under the sea. The white pipes. The thin line with the hiccup. The Saltgate, still paying."
    ],
    [
     "nar",
     "Dad listens to all of it. He doesn't interrupt. When it's done, his left hand is in his coat pocket again. It's been there a lot lately."
    ],
    [
     "me",
     "You said you saw a post in our wall. Fourteen years ago."
    ],
    [
     "a8_aran",
     "I did."
    ],
    [
     "me",
     "Is this the one thing? The thing you'll tell me first?"
    ],
    [
     "nar",
     "Dad looks down at the sleeping toddler for a long time."
    ],
    [
     "a8_aran",
     "It's part of it. Not the part I'm ashamed of. The part I'm ashamed of comes after."
    ],
    [
     "me",
     "Dad."
    ],
    [
     "a8_aran",
     "When I can say it right, son. I promised. I'm close. I'm closer than I was in Kell."
    ],
    [
     "nar",
     "The toddler wakes up, feels Dad's face all over with both hands, decides he's fine, and goes back to sleep. Dad looks more pleased about that than about anything in weeks."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Then the cave goes quiet. Not the normal quiet. A listening quiet, two hundred people holding their breath at once."
    ],
    [
     "nar",
     "Far down the tunnel, someone is running. Lots of someones. Bare feet, and one pair of boots, uneven, like the person in them has one bad leg. And behind them, coming fast, the clink and scrape of hooks on rock."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Oke is up and moving before {N} is. She signs one word into his palm as she passes. Help."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c138b1",
      "name": "Raiders Home",
      "area": "unlitcamp",
      "tier": 69,
      "mission": "hold",
      "style": "dark",
      "light": 230,
      "time": 55,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "unlit",
         6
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
       ],
       [
        [
         "pruner",
         16
        ],
        [
         "keeper",
         4
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "Raiders are running home with grey hoods on their heels. Hold the cave mouth until the last of them is in."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The grey hoods come round the bend with their lanterns up, and {N} is waiting. He takes the first one by his own hook and swings him into the tunnel wall so hard the lantern goes out in his hand. In the dark after it, someone else finishes the job. A black stone knife. A short wet sound."
    ],
    [
     "nar",
     "The marines lock up in a line and push. {N} brings the tunnel roof down on them. Stone and dust and white plate, and then nothing at all, and a pair of white boots sticking out from under the rocks, toes up, not moving."
    ],
    [
     "nar",
     "One last grey hood throws a hook into the dark, blind. It catches somebody. There's a grunt, and the uneven boots skid on the stone."
    ],
    [
     "nar",
     "Then the hook rope goes slack. Somebody has walked up it, fast, the way Orrel taught {N} on the harbour shallows. A sword whispers out of its sheath. The grey hood doesn't make a sound after that, because he doesn't have the head to make it with."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "{N} lets his light out, just a little. Enough."
    ],
    [
     "nar",
     "She's thinner. That's the first thing. Thin like a winter dog, all cords and bone. Her hair is still hacked short, the way she cut it with her own sword two years ago. There's a new scar down one side of her face, from her cheekbone to her collar, pale and puckered. A hook did that. He knows the shape now."
    ],
    [
     "nar",
     "She has a strip of black cloth tied over her eyes. She pushes it up onto her forehead with one thumb and squints at his light like it owes her money."
    ],
    [
     "a10_seren",
     "Vey."
    ],
    [
     "me",
     "Seren."
    ],
    [
     "nar",
     "Before either of them can say anything else, a small furious shape comes out of the dark and punches Seren in the arm. Hard. Then again."
    ],
    [
     "p2_ulla",
     "You said ten sleeps! TEN! I counted to a hundred and six! I can count to a hundred and six now, because of you, and I had to use it all!"
    ],
    [
     "nar",
     "Seren looks down at Ulla. Something happens in her face that might, in better light, be a smile."
    ],
    [
     "a10_seren",
     "The brat. Did you keep biting people?"
    ],
    [
     "p2_ulla",
     "Only the ones who deserved it."
    ],
    [
     "a10_seren",
     "Good."
    ],
    [
     "nar",
     "Then she looks back at {N}, and the smile, if it was one, is gone."
    ],
    [
     "a10_seren",
     "You came, then. Nice of you. Where've you been?"
    ],
    [
     "me",
     "Home. Kell. Here. Seren, I didn't know any of this was here."
    ],
    [
     "a10_seren",
     "No. You didn't look. You fixed the Deep and went home and had a nice two years. I went south. I saw what it cost."
    ],
    [
     "a10_seren",
     "Posts emptied whole towns. White carts full of kids. Down here they lose the babies' light twice as fast as they did. Oke told me. In her hands. Twice as fast since the north stopped paying."
    ],
    [
     "a10_seren",
     "Every one of those was you. Nobody's said it to your face yet, have they? Somebody should."
    ],
    [
     "think",
     "Brannoch said it. Lio's numbers say it. Now Seren. It gets worse every time, not better."
    ],
    [
     "nar",
     "{N} takes the gold knot out of his coat. Faded silk, frayed at the ends. He's carried it since the outpost."
    ],
    {
     "choice": [
      {
       "t": "Hold it out. Give it back first.",
       "note": "In the cave you gave Seren back her gold sword-knot before anything else. She took it without a word and tied it back on her hilt.",
       "set": {
        "p2_knot_back": 1
       },
       "steps": [
        [
         "me",
         "You left this on a post. Orrel says that means come and look. I came and looked."
        ],
        [
         "nar",
         "Seren takes it. She doesn't say thank you. She ties it back round her sword hilt, in a hard double knot, the way it was on the Nine Scales. Her hands are shaking a little. She hides it badly."
        ],
        [
         "a10_seren",
         "That doesn't fix anything."
        ],
        [
         "me",
         "I know."
        ],
        [
         "a10_seren",
         "Fight me anyway."
        ]
       ]
      },
      {
       "t": "\"You want it back? Come and get it.\"",
       "note": "In the cave you told Seren to come and take her gold knot back. She liked that better than an apology. Not by much.",
       "set": {
        "p2_knot_fight": 1
       },
       "steps": [
        [
         "me",
         "You want this back? You'll have to come and take it."
        ],
        [
         "nar",
         "Seren looks at the knot, then at him. Her lip curls. It's the closest she gets to happy."
        ],
        [
         "a10_seren",
         "Oh, I will."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "The Unlit make a ring without being asked. Bare feet in a circle on the wet stone, close, breathing. Oke stands at the front. Dad stands up, slowly, and doesn't sit down again."
    ],
    [
     "a10_seren",
     "Here's how it goes in Hush. No talking. No mercy. Keep your little light if you need it, Vey. I don't."
    ],
    [
     "nar",
     "She pulls the black cloth back down over her eyes."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c138b2",
      "name": "Seren",
      "area": "unlitcamp",
      "tier": 69,
      "mission": "duel",
      "style": "dark",
      "light": 200,
      "boss": "a21_seren",
      "tip": "Seren fights blind, by sound, and she's angry. She comes out of the dark. Keep your light close and keep moving."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "He puts her down. On the wet stone, hard, flat on her back, sword skidding away into the ring. He knows he does. Two hundred people hear it."
    ],
    [
     "nar",
     "She lies there one second. Then she laughs, short and nasty, and rolls up onto her bad leg."
    ],
    [
     "a10_seren",
     "Fine. Now again. My way. Put it out."
    ],
    [
     "me",
     "Seren..."
    ],
    [
     "a10_seren",
     "Put. It. Out."
    ],
    [
     "nar",
     "{N} closes his hand. The dark comes down like a lid."
    ],
    [
     "nar",
     "He listens. Her breathing, left. Then not. Water dripping. Two hundred people not making a sound. The scrape of her bad foot, right. Then nothing. He turns toward where she was."
    ],
    {
     "if": "a16_othershores",
     "then": [
      [
       "nar",
       "She isn't there. But he doesn't wait to be wrong. He drops, like Ulla at the seal holes, and goes still, and listens to the place where she has to be next."
      ],
      [
       "nar",
       "There's a whisper of steel near his ear. At the same moment, his spark is out of his fist and burning against the side of her neck, hot enough to blister."
      ],
      [
       "nar",
       "Neither of them moves. Her blade is on his throat. His light is on hers. They stay like that, breathing hard, in the dark."
      ],
      [
       "a10_seren",
       "...Huh. Kell, wasn't it? Somebody taught you to hold still."
      ],
      [
       "me",
       "A twelve-year-old with a spear."
      ],
      [
       "a10_seren",
       "Then she's better than you. Call it even. I hate it."
      ]
     ],
     "else": [
      [
       "nar",
       "She isn't there. She's behind him. He knows it the moment before it happens, and it doesn't help at all."
      ],
      [
       "nar",
       "Her foot takes his knee. Her elbow takes his back. He's on the stone with her weight on him and cold steel flat across his throat before he's finished turning round."
      ],
      [
       "a10_seren",
       "You listen like a person who's always had a light. You listen for what you expect."
      ],
      [
       "a10_seren",
       "I've had eight months of dark, Vey. I listen for what's there."
      ]
     ]
    },
    [
     "nar",
     "She gets up, and takes her sword back from the Unlit girl who brought it, and sits down on the edge of the pool, and puts her bad leg in the warm water, and doesn't look at anyone for a long time."
    ],
    [
     "nar",
     "Oke crouches by {N} and signs into his hand. Short, simple ones. He can read these now."
    ],
    [
     "p2_oke",
     "[signs] She. Fight. For us. Many sleeps. You. Late."
    ],
    [
     "me",
     "Everyone keeps telling me that."
    ],
    {
     "gain": {
      "gold": 3520,
      "xp": 12560
     }
    },
    [
     "log",
     "Seren. Thinner. A hook scar down her face. She fights with a black cloth over her eyes, and she leads raids on the grey hoods with the Unlit. Ulla punched her twice. Seren said good."
    ],
    [
     "log",
     "She says every drained shore in the south was me. Somebody had to say it to my face. I put her down once, in the light. Then she made me fight her in the dark."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Later, {N} sits down beside her at the pool. He puts his feet in the water too. It's very warm."
    ],
    [
     "me",
     "My sister died. Pia. At home. The grey hoods came to collect her as a Keeper. She held the sea still on our street so everyone could get out, and it killed her. That's where I've been. That's my nice two years."
    ],
    [
     "nar",
     "Seren doesn't say anything for a long time."
    ],
    [
     "nar",
     "Then she reaches over, without looking at him, and puts her hand flat on his back. Just for a moment. Then she takes it away again, like it never happened."
    ],
    [
     "a10_seren",
     "I'm sorry about your sister."
    ],
    [
     "me",
     "I'm sorry I was late."
    ],
    [
     "nar",
     "Seren stares into the water. Somewhere in the dark, the drip goes on, eleven to a breath."
    ],
    [
     "a10_seren",
     "Two years, Vey."
    ]
   ]
  },
  {
   "id": "c139",
   "act": 21,
   "title": "The Raid",
   "blurb": "A white road, a string of carts, and a plan that mostly involves hitting things.",
   "req": 100,
   "steps": [
    {
     "title": "The Raid"
    },
    {
     "bg": "unlitcamp"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren's map is a flat stone the size of a table, at the back of the cave. It isn't drawn. It's scratched. Grooves for the shore, dents for the rocks, a deep line for the road. You read it with your fingers."
    ],
    [
     "nar",
     "Seren puts {N}'s hand on it and walks his fingers along the grooves, like teaching a child to write."
    ],
    [
     "a10_seren",
     "Here's the Landing. A stone pier. White ships come in, unload, and go. They don't stay. Nobody stays in Hush on purpose except us."
    ],
    [
     "a10_seren",
     "Here's the road. Paved, white, all the way round the bay to the Lift at the cliff foot. Lamp posts every hundred steps. A Keeper at every post, holding it still. It's the only lit road on this whole shore. You can see it from the cave mouth, like a string of beads."
    ],
    [
     "a10_seren",
     "Carts go along it every third sleep. Grain. Oil. White cloth. Grey hoods in front, grey hoods behind. And a cartwarden pulling the big ones."
    ],
    [
     "me",
     "What's a cartwarden?"
    ],
    [
     "a10_seren",
     "Imagine a bull. Now imagine someone on Tithe didn't like the bull, and put it in white iron, and gave it hooks. Now imagine it's angry about that. That's a cartwarden."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel has come up from the beach for this. She sits on a rock with her needle in her collar, and she listens to all of it with her eyes shut."
    ],
    [
     "a9_orrel",
     "They never hurry and they're never late. If the carts are due on the third sleep, they'll come on the third sleep, at the slow drip, at the exact same post. They'll have done it the same way for a hundred years."
    ],
    [
     "a10_seren",
     "Which is why I've hit them nine times."
    ],
    [
     "a9_orrel",
     "And which is why, girl, the tenth time they'll have changed it. Assessors don't hurry. That doesn't mean they don't learn."
    ],
    [
     "nar",
     "Seren and Orrel look at each other across the map stone. The last time these two were this close, Seren was carrying Orrel out of the Deep over one shoulder. Nobody in the cave breathes."
    ],
    [
     "a10_seren",
     "You look old."
    ],
    [
     "a9_orrel",
     "I am old. You look hungry."
    ],
    [
     "a10_seren",
     "I am hungry."
    ],
    [
     "a9_orrel",
     "Then go and rob somebody. Take the boy. He's good at it."
    ],
    {
     "bg": "hush"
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
     "They lie on the black rocks above the white road, in the dark, at the slow drip. Seren's raiders, a dozen Unlit with stone knives and slings, Oke at the front. Teo, because Teo can carry two grain sacks at once. Ulla, because nobody could stop her. Biscuit, because nobody could stop Ulla."
    ],
    [
     "nar",
     "Down below, the road shines. White paving stones. White lamp posts. At every post a Keeper stands with both palms on the glass, holding the flame still, eyes milky, not blinking. They've been there for hours. One of them is swaying."
    ],
    [
     "p2_ulla",
     "They look like the people in Kell. When they were frozen."
    ],
    [
     "me",
     "They are, a bit. Somebody decided for them too."
    ],
    [
     "nar",
     "Then the carts come. Five of them, white, long, on big wheels, pulled by grey hoods in harness. Marines walk beside them. And the last two carts are pulled by something that makes the road shake."
    ],
    [
     "nar",
     "Seren pulls her black cloth down over her eyes. She signs to Oke. Oke signs down the line. Every hand on the rocks squeezes the next hand. Now."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c139b1",
      "name": "The White Road",
      "area": "hush",
      "tier": 70,
      "mission": "clear",
      "style": "dark",
      "light": 250,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "keeper",
         4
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
         16
        ],
        [
         "unlit",
         8
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "Hit the carts on the white road. Put out the road lamps and the Unlit can fight. Seren is with you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} puts the lamps out first. Post after post. Each Keeper lets go when the glass breaks, and stands there with empty hands, swaying, and then the grey climbs up their arms, and they fold onto the white stones like dropped sheets."
    ],
    [
     "nar",
     "In the dark after each lamp, the Unlit come down off the rocks. The grey hoods in harness can't run. They die in their straps. Seren goes through the marines like a scythe through wheat, blind, with her bad leg and her gold knot swinging, and every time a white helmet hits the road, it stays there."
    ],
    [
     "nar",
     "The last marine runs for the Landing. Ulla's sling stone takes him behind the ear, and he goes into the sea off the edge of the road, and his plate takes him down."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Then the carts are theirs. Five of them. Grain, in white sacks. Barrels of lamp oil. Bolts of white cloth. Teo already has a sack on each shoulder."
    ],
    [
     "teo",
     "Sixty sacks of grain. Counted. Forty barrels of oil. That's three months for the whole cave. More."
    ],
    [
     "a10_seren",
     "We burn it."
    ],
    [
     "nar",
     "Everyone stops."
    ],
    [
     "a10_seren",
     "It's for the Press. The grey hoods up there eat it. The machine drinks the oil. Burn it, and the Press goes hungry, and they have to send more ships, and every ship is one more thing that can sink."
    ],
    [
     "nar",
     "Oke's hands are moving on Teo's arm. Fast. Teo listens with his skin."
    ],
    [
     "teo",
     "Oke says the cave is hungry now. Not when the ships come. Now. She says forty-one children."
    ],
    [
     "nar",
     "Seren turns to {N}. So does Oke. Everybody does. Even Biscuit, who has her head in a grain sack."
    ],
    [
     "think",
     "Hurt the Press, or feed the cave. Ask Seren, she says burn. Ask Oke, she says eat. Somebody's going to be right and it won't feel like it."
    ],
    {
     "choice": [
      {
       "t": "Take the grain to the cave. Burn the oil.",
       "note": "On the white road you took the Press's grain to feed the cave, and burned only the oil. Oke squeezed your hand. Seren didn't speak to you for an hour.",
       "set": {
        "p2_raid_take": 1
       },
       "steps": [
        [
         "me",
         "We take the grain. Forty-one kids. The Press can go hungry when the cave isn't. Burn the oil. That's what makes the machine go."
        ],
        [
         "nar",
         "Oke squeezes his hand three times. Yes. Yes. Yes."
        ],
        [
         "a10_seren",
         "They'll come looking for sixty sacks, Vey. They'll follow the flour all the way home."
        ],
        [
         "me",
         "Then we'll be there when they do."
        ],
        [
         "nar",
         "The oil goes up in a long roar of white-gold fire. It's the brightest thing that's happened in Hush in a hundred years. The Unlit turn their backs on it and carry sacks into the dark, two to a sack, and don't look back."
        ]
       ]
      },
      {
       "t": "Burn it all. Hurt the Press.",
       "note": "On the white road you burned every cart, grain and all, to starve the Press. Seren nodded once. Oke walked home without signing to anyone.",
       "set": {
        "p2_raid_burn": 1
       },
       "steps": [
        [
         "me",
         "Burn it. All of it. If we take it, they'll follow it home to the cave. If we burn it, they'll have to come here. And we'll be ready."
        ],
        [
         "nar",
         "Seren nods once. Oke takes her hand off Teo's arm and doesn't put it back."
        ],
        [
         "nar",
         "The carts go up in a long roar of white-gold fire. The grain smells like bread for a minute, like a bakery on Canal Street in the morning. Then it just smells like smoke. The Unlit stand with their backs to it and breathe it in anyway."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "That's when the road shakes again."
    ],
    [
     "nar",
     "The last two carts never caught up. They were further back. And now the thing that pulls them has come round the bend, alone, dragging both carts behind it on chains, with the fire in its eyes."
    ],
    [
     "nar",
     "It's huge. A bull's body cased in white iron plates, bolted on. Hooks on chains swing from its shoulders. Its head is a plate with two holes. Behind the holes, something angry."
    ],
    [
     "a10_seren",
     "Cartwarden. Don't let it pin you. It doesn't stop once it starts."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c139b2",
      "name": "The Cartwarden",
      "area": "hush",
      "tier": 70,
      "mission": "boss",
      "style": "dark",
      "light": 250,
      "boss": "a21_cartwarden",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         12
        ],
        [
         "whitemarine",
         4
        ]
       ]
      ],
      "tip": "Boss! The cartwarden charges and swings hooks on chains. Get out of its line, then hit it while it turns."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It charges one last time, head down, the whole road shaking. {N} doesn't get out of the way. He goes down flat on the white stones and lets it pass over him, and grabs the chain that joins it to its carts as it goes."
    ],
    [
     "nar",
     "Then he pulls. Everything he has."
    ],
    [
     "nar",
     "The cartwarden stops dead at the end of its own chain, and the two heavy carts behind it don't. They come on, and slam into its back, and the iron plates fold. It screams through the holes in its face. The carts drive it off the edge of the road and down the rocks, all three together, into the black sea, and the chains go down after them, link by link, rattling, until the last one slides off the stones and is gone."
    ],
    [
     "nar",
     "Seren takes the black cloth off her eyes and looks at the place where it went in."
    ],
    [
     "a10_seren",
     "That's ten."
    ],
    {
     "gain": {
      "gold": 3560,
      "xp": 12680
     }
    },
    [
     "log",
     "Seren's raid on the white road. We put out the lamps and the Unlit did the rest. Sixty sacks of grain, forty barrels of oil, and one choice about what to do with them."
    ],
    [
     "log",
     "The cartwarden was a bull in white iron with hooks on chains. Its own carts drove it off the road into the sea."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "One cart didn't go into the sea. A small one, at the very back. It broke its chain on the rocks and rolled to a stop on its own, at the edge of the road, tipped a little sideways."
    ],
    [
     "nar",
     "It's white. It's closed. It has little round holes along the top, like a box for carrying birds."
    ],
    [
     "nar",
     "Something inside it moves."
    ],
    [
     "nar",
     "{N} breaks the lock and opens the door, with his spark held up in his fist."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Children."
    ],
    [
     "nar",
     "Eight of them. Nine. Packed in on white benches. Pale robes, white as the road. Shaved heads. The oldest is a girl about sixteen, at the back. The youngest might be six."
    ],
    [
     "nar",
     "Every one of them has grey fingertips."
    ],
    [
     "nar",
     "They don't scream at the light. They don't cover their eyes. They look straight at {N}'s spark, all of them, with the calm, practised look of people who've been taught to look at light all day."
    ],
    [
     "nar",
     "The girl at the back puts her grey hands flat together on her knees."
    ],
    [
     "p2_keeper",
     "Are we there?"
    ]
   ]
  },
  {
   "id": "c140",
   "act": 21,
   "title": "Fen",
   "blurb": "A boy who has held a dog, a stone and a lot of other people's hands. Never a light.",
   "req": 100,
   "steps": [
    {
     "title": "Fen"
    },
    {
     "bg": "hush"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "me",
     "No. You're not there. You're never going there. You're free. We'll take you home."
    ],
    [
     "nar",
     "The girl looks at him. Not scared. Patient. The way you'd look at someone who's got the wrong house."
    ],
    [
     "p2_keeper",
     "My name's Nell. I'm from Kettle Bay. That's Dobb. He's from Ash Holm. Mira's from the Sorrels. We've all got a shore."
    ],
    [
     "p2_keeper",
     "One Keeper, and your shore's tithe is halved for ten years. If we run, they write the shore off. They draw a line through it. You know what happens after the line?"
    ],
    [
     "me",
     "The sea draws you instead."
    ],
    [
     "p2_keeper",
     "So you know."
    ],
    [
     "nar",
     "The youngest, at the front, has started to cry. Very quietly, the way they cry here. She's six, maybe. Her grey fingers are in her mouth. Nell reaches over and takes the hand out and holds it."
    ],
    [
     "p2_keeper",
     "Your mama's warm this winter, Tansy. Because of you. Remember?"
    ],
    [
     "think",
     "Pia. They'd have put her in a cart like this. Shaved her hair. She'd have sat at the back and told the little ones a story about it. And then she'd have held something until she turned to dust, for a shore she'd never seen."
    ],
    [
     "nar",
     "Seren is beside him. She has her hand on her sword and doesn't draw it. She doesn't say anything. {N} has never once seen her not know what to do. Until now."
    ],
    [
     "me",
     "What do you want? Not your shores. Not them. You."
    ],
    [
     "nar",
     "Nell looks at the others. Something passes down the benches. A nod. Another. A small hand squeezing a small hand."
    ],
    [
     "p2_keeper",
     "We want to go up. We'd like it if you didn't stop us."
    ],
    {
     "choice": [
      {
       "t": "Let them go.",
       "note": "On the white road you asked the Keeper children what they wanted. They wanted to go up the cliff. You let them. You watched until you couldn't see them.",
       "set": {
        "p2_cart_let": 1
       },
       "steps": [
        [
         "nar",
         "{N} steps back from the cart door."
        ],
        [
         "nar",
         "They climb down, one by one, careful of each other's grey hands. Nell lifts Pip down last. They stand in a line on the white road in their pale robes, and then they walk. Toward the Lift, the one bright point at the cliff foot, holding hands, not hurrying."
        ],
        [
         "nar",
         "{N} watches until the robes are too small to see. Then he keeps watching where they were."
        ],
        [
         "a10_seren",
         "You asked. They answered."
        ],
        [
         "me",
         "I know."
        ],
        [
         "a10_seren",
         "I'd have stopped them."
        ],
        [
         "me",
         "I know that too."
        ]
       ]
      },
      {
       "t": "Take them to the cave anyway.",
       "note": "On the white road you took the Keeper children to the cave against their wishes. At the slow drip they walked out on their own. Nell said you did what the white ones do.",
       "set": {
        "p2_cart_take": 1
       },
       "steps": [
        [
         "me",
         "No. I'm sorry. I'm not putting you on that Lift. You're coming with us."
        ],
        [
         "nar",
         "Nell doesn't fight. None of them do. They climb down and let the Unlit lead them into the dark, hand in hand, very politely, like guests."
        ],
        [
         "nar",
         "At the slow drip, they're gone. All nine. The Unlit at the cave mouth say they walked past in a line, holding hands, and nobody had the heart to grab them."
        ],
        [
         "nar",
         "Nell left one thing behind, on the warm rock where {N} sleeps. A little white stone, scratched with two words he can just make out by his spark."
        ],
        [
         "nar",
         "YOU DECIDED."
        ],
        [
         "think",
         "That's what they do. Decide for people. That's the whole thing I came to stop."
        ]
       ]
      }
     ]
    },
    {
     "bg": "unlitcamp"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Back in the cave, {N} sits down next to Dad by the pool. For a long time he says nothing. Dad doesn't make him."
    ],
    [
     "me",
     "Nine kids walked up a cliff today, Dad. With grey fingers. Because I asked them what they wanted, and they told me."
    ],
    [
     "me",
     "Would she have gone? Pia?"
    ],
    [
     "a8_aran",
     "Yes. Straight up the hill. And she'd have made the man driving the cart say sorry for something on the way."
    ],
    [
     "me",
     "That's not funny."
    ],
    [
     "a8_aran",
     "No. It's just true. Those are harder."
    ],
    [
     "nar",
     "Dad puts his hand on the back of {N}'s neck, the way he did when {N} was small and had a fever."
    ],
    [
     "a8_aran",
     "Asking means sometimes you hear no, son. Or you hear yes to the wrong thing. That's the price of it. If you only want the answers you like, don't ask. Tell. Like them."
    ],
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "The grey hoods come for the raid two sleeps later. Not to the road. To the cave."
    ],
    [
     "nar",
     "They come down every tunnel at once, with lanterns and Keepers and long hooks. Someone told them where. Or they followed flour on the rocks. Or they just never hurried, and checked every cave on the shore one by one, until this one."
    ],
    [
     "nar",
     "The small boy who sticks to Biscuit is in the middle of the cave floor when the light comes in. He doesn't run for the ledges like the others. He freezes, with his face turned toward the lanterns and his eyes squeezed shut, and his fist in Biscuit's fur."
    ],
    [
     "nar",
     "Oke signs his name into {N}'s palm as she runs past. A thumb brushed across the lips. Fen."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c140b1",
      "name": "Every Tunnel",
      "area": "unlitcamp",
      "tier": 70,
      "mission": "protect",
      "style": "dark",
      "light": 230,
      "protect": "p2_fen",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "keeper",
         4
        ]
       ],
       [
        [
         "whitemarine",
         8
        ],
        [
         "pruner",
         12
        ],
        [
         "unlit",
         6
        ]
       ],
       [
        [
         "pruner",
         18
        ],
        [
         "keeper",
         4
        ],
        [
         "whitemarine",
         4
        ]
       ]
      ],
      "tip": "Grey hoods are in the cave. Fen froze in the middle of the floor. Keep him alive and break the lanterns."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} doesn't leave Fen's side. Every grey hood that reaches for the boy loses the hand that reached. Every lantern that comes near goes out in a burst of glass. The Unlit drop on the hoods from the ledges, out of the dark, and the hoods don't get up again."
    ],
    [
     "nar",
     "Seren holds the far tunnel on her own. When it's over, there are marines piled in it three deep, and Seren sitting on top of them, getting her breath back, and her gold knot dark with blood."
    ],
    [
     "nar",
     "The last Keeper lets go of her lantern in the middle of the warm pool. She sinks with it, holding nothing, grey all through before she touches the bottom."
    ],
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "Fen hasn't moved. His fist is still in Biscuit's fur. Biscuit hasn't moved either. She's been standing over him the whole time, growling, every hair up, like a much bigger dog."
    ],
    [
     "nar",
     "Ulla comes running and checks Biscuit all over for holes. She finds none. She tells Biscuit she's a terrible guard dog for standing in the open like an idiot. Biscuit licks her whole face. Ulla allows it, this once."
    ],
    [
     "nar",
     "{N} crouches in front of him. He finds Fen's free hand and signs into it, slowly. Done. Safe. Gone."
    ],
    [
     "nar",
     "Fen's fingers come up and feel {N}'s face, the way Oke did on the first night. Then they find his hand, and turn it over, and sign."
    ],
    [
     "p2_fen",
     "[signs] The light. When it came. It was loud."
    ],
    [
     "me",
     "Loud?"
    ],
    [
     "nar",
     "Fen nods. He signs it again, the sign for a big sound, hands bursting open. That's the only word he has for it. Something that hits you all at once."
    ],
    [
     "p2_fen",
     "[signs] Is all light loud?"
    ],
    {
     "gain": {
      "gold": 3600,
      "xp": 12800
     }
    },
    [
     "log",
     "The Keeper children were going up the cliff to pay for their shores. One Keeper, and your shore's tithe is halved for ten years. I asked them what they wanted. They told me."
    ],
    [
     "log",
     "The grey hoods came down every tunnel for the raid. A small boy called Fen froze in the middle of the floor, and Biscuit stood over him the whole time. Nobody got past either of them."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "Later, when the cave has gone quiet, Fen comes and finds {N} by the pool. He sits very close. He takes {N}'s hand and asks again, into the palm. Is all light loud?"
    ],
    [
     "nar",
     "{N} thinks about how to answer that in about thirty signs, most of them fish."
    ],
    [
     "nar",
     "Then he doesn't answer. He shows him."
    ],
    [
     "nar",
     "He makes the spark small. Smaller than he's ever made it. A pinprick. A seed. He holds it still in the middle of his palm, right under Fen's face, so faint you'd miss it in a room with a candle."
    ],
    [
     "nar",
     "Fen goes stiff. His eyes are open. Huge and dark, the black in the middle as wide as it goes. He's never used them for this. {N} watches him not know what he's looking at."
    ],
    [
     "nar",
     "Slowly, very slowly, {N} lets it grow. A grain of rice. A pea. A little gold bead, warm, leaning a bit toward the cliff, held."
    ],
    [
     "nar",
     "Fen reaches out one finger. Just like Oke. And the spark jumps to meet him, just like it did with Oke."
    ],
    [
     "nar",
     "Fen doesn't pull away."
    ],
    [
     "nar",
     "The spark sits on the end of his finger. It lights his face from below, his nose, his round cheeks, his wide wet eyes. He holds his hand up in front of him and looks at it. At his own hand. With a light on it."
    ],
    [
     "nar",
     "And the spark laughs."
    ],
    [
     "nar",
     "A tiny sound. Like a bubble popping in a pan, like a giggle under a blanket. In the silence of Hush, the whole cave hears it."
    ],
    [
     "nar",
     "Then Fen laughs too. Out loud. With his voice. Not the Unlit breath-laugh. A real one, high and wild and helpless, a little boy laughing with his whole body because something he's holding is laughing at him."
    ],
    {
     "panel": [
      {
       "bg": "unlitcamp",
       "who": "me",
       "side": "l",
       "cam": "in",
       "grade": "night",
       "fx": "sparks",
       "cap": "In the dark, a light the size of a bead. It sits on a boy's finger like it's always lived there."
      },
      {
       "bg": "unlitcamp",
       "who": "p2_fen",
       "side": "r",
       "cam": "in",
       "grade": "gold",
       "fx": "glow",
       "cap": "Fen has never seen his own hand. He can't stop looking at it."
      },
      {
       "bg": "unlitcamp",
       "who": "p2_oke",
       "side": "r",
       "grade": "night",
       "cap": "Two hundred people, on every ledge, very still. Listening to a child laugh out loud."
      }
     ]
    },
    [
     "nar",
     "All round the cave, people sit up on the ledges. Two hundred heads, turned toward the sound. Nobody makes a breath-laugh. Nobody makes anything. They just listen, like it's music."
    ],
    [
     "nar",
     "Oke is standing at the edge of the pool. She has both hands over her mouth."
    ],
    [
     "nar",
     "The spark starts to lean. Toward the cliff. Pulling off Fen's finger, like a leaf in a stream. {N} cups it back into his own hand before it goes, and holds it, and lets it shrink down to nothing."
    ],
    [
     "nar",
     "The dark comes back."
    ],
    [
     "nar",
     "Fen sits very still for a long moment. Then he finds {N}'s hand in the dark. He holds it palm up. And very carefully, so there's no mistake, he signs one word into it."
    ],
    [
     "p2_fen",
     "[signs] More?"
    ]
   ]
  },
  {
   "id": "c141",
   "act": 21,
   "title": "The Press",
   "blurb": "Up the cliff in the dark, to the only light on the shore. It's much bigger than the drawing.",
   "req": 100,
   "steps": [
    {
     "title": "The Press"
    },
    {
     "bg": "unlitcamp"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "Fen won't let go of {N}'s hand all the next day. He follows him round the cave with it, like a dog with a lead in its mouth. Every so often he signs into it. More? More?"
    ],
    [
     "nar",
     "{N} signs back the same thing every time. Not here. Not now. The cliff takes it."
    ],
    [
     "nar",
     "In the end, Fen stops asking. He takes {N}'s hand and pushes the thumb up the inside of his wrist. Up. The cliff. Then he turns the hand over, and puts something in it. Small and cold and smooth. A pebble."
    ],
    [
     "nar",
     "Then he signs, slowly, the way you'd say it to a much younger child."
    ],
    [
     "p2_fen",
     "[signs] Up there is mine. Bring it."
    ],
    [
     "think",
     "Bring it. Like it's a coat he left at someone's house."
    ],
    [
     "nar",
     "{N} closes his hand round the pebble. Fen waits, his fingers on {N}'s palm, ready to feel the answer."
    ],
    {
     "choice": [
      {
       "t": "Squeeze yes.",
       "note": "In the cave you squeezed yes into Fen's hand when he asked you to bring his light back. In Hush, that's a promise.",
       "set": {
        "p2_fen_yes": 1
       },
       "steps": [
        [
         "nar",
         "{N} squeezes Fen's hand. Once. Yes. Fen squeezes back, hard, three times, and goes off to sit on Biscuit, which Biscuit allows because it's Fen."
        ],
        [
         "think",
         "A promise. In a place where nobody's kept one to them for a hundred years. Good one, Vey."
        ]
       ]
      },
      {
       "t": "Tell him the truth: you don't know.",
       "note": "In the cave you told Fen you didn't know if you could bring his light back, but you'd try. He squeezed your hand anyway.",
       "set": {
        "p2_fen_honest": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't squeeze. He signs, slowly, so there's no mistake. Don't. Know. Try."
        ],
        [
         "nar",
         "Fen thinks about that for a long time. Then he squeezes {N}'s hand anyway, once, and goes off to sit on Biscuit, which Biscuit allows because it's Fen."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren has been to the top twice. Both times she came back with less than she went up with. Once a finger-end. Once most of her blood."
    ],
    [
     "a10_seren",
     "The Lift's out. Too many hoods, too much light. But there's a crack in the cliff north of the pipes. A chimney, all the way up. The Unlit used to climb it for gull eggs, back when the gulls still came."
    ],
    [
     "me",
     "Why did the gulls stop coming?"
    ],
    [
     "a10_seren",
     "Why do you think?"
    ],
    [
     "nar",
     "So it's four of them. {N}. Seren, with her bad leg strapped tight. Oke, who knows every hold by touch. And Ulla, who climbed ice cliffs at Kell for fun and says so eleven times before they leave."
    ],
    [
     "nar",
     "Dad walks them to the bottom of the crack, slowly, on his cane, with Teo beside him. He doesn't tell {N} to be careful. He looks up at the cold glow at the top of the cliff for a long time."
    ],
    [
     "a8_aran",
     "Keep your light small up there, son. Something that big can feel a candle a mile off. I'd know. I spent my life lighting the things it eats."
    ],
    {
     "bg": "hush"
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
     "The crack is a slot in the black rock, just wide enough for a body. You climb it with your back on one side and your feet on the other, pushing up, an arm's length at a time. Oke goes first, by feel. Then Ulla, like a spider. Then {N}. Then Seren, swearing very quietly, in a steady stream, every time her bad leg takes her weight."
    ],
    [
     "nar",
     "{N}'s spark is a pinhead in his fist, held still. It lights his own knuckles and nothing else."
    ],
    [
     "p2_ulla",
     "You climb like a seal."
    ],
    [
     "me",
     "You said seals were good."
    ],
    [
     "p2_ulla",
     "On ice. On cliffs they're terrible. They just lie at the bottom."
    ],
    [
     "nar",
     "Halfway up, the crack opens out onto a ledge. Oke stops dead. She clicks two pebbles, once, and listens to what comes back."
    ],
    [
     "nar",
     "Then she signs into {N}'s ankle, the only part of him she can reach. Many. Sleeping. Long."
    ],
    [
     "nar",
     "The ledge is a nest. They're lying in heaps along it, folded up like broken umbrellas, grey on grey. Stalkers. Dozens of them. And the ledge is the only way on."
    ],
    [
     "nar",
     "Seren's foot slips. A pebble goes over the edge. It falls for a very long time, and clicks on the rocks far below. Every smooth face on the ledge comes up at once."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c141b1",
      "name": "The Nest Ledge",
      "area": "pressout",
      "tier": 71,
      "mission": "survive",
      "style": "dark",
      "light": 170,
      "time": 60,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "unlit",
         22
        ],
        [
         "unlit",
         6
        ]
       ],
       [
        [
         "unlit",
         20
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "unlit",
         26
        ],
        [
         "unlit",
         4
        ]
       ]
      ],
      "tip": "A stalker nest on a narrow ledge, halfway up the cliff. Keep your light small and stay alive until the ledge is clear."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "There's no room to dodge on a ledge. So {N} doesn't. He meets them at the edge, and they go over it."
    ],
    [
     "nar",
     "One after another, long grey bodies tipping out into the dark, arms still reaching. They don't scream as they fall. They click, all the way down, faster and faster, and then stop. Seren cuts the legs out from under the ones that get past him, and Ulla pushes what's left off with the butt of her spear, like sweeping a step."
    ],
    [
     "nar",
     "The last one has Oke by the ankle and is dragging her to the drop. {N} grabs its arm and burns it through at the shoulder. Arm and stalker go different ways. Only one of them goes over the edge. Oke kicks the other off her foot, and it follows."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "They rest on the empty ledge, backs to the rock, breathing hard. It's quiet now. Oke sits with her hand on Ulla's hood, because Ulla is shaking and pretending not to."
    ],
    [
     "a10_seren",
     "You'd have liked Hush, before it got worse. They used to sing. Oke told me. Not words. Just sounds. Hums. Two hundred people humming in the dark, so the babies would know where everyone was."
    ],
    [
     "me",
     "What happened?"
    ],
    [
     "a10_seren",
     "Grey hoods followed the singing."
    ],
    [
     "nar",
     "They sit with that."
    ],
    [
     "a10_seren",
     "Your sister. Was she like you? Loud? Always walking into things?"
    ],
    [
     "me",
     "No. She was still. Dad says she watched everything, even as a baby. Like she was keeping count. She'd have liked Teo's hand-talk. She'd have been better at it than him."
    ],
    [
     "a10_seren",
     "Nobody's better than the tall one at anything with numbers."
    ],
    [
     "me",
     "She would've been. Just to annoy him."
    ],
    [
     "nar",
     "Seren makes a sound. It might be a laugh. It's the closest thing to one {N} has heard from her since the Nine Scales."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Near the top, the crack runs out under an iron walkway bolted to the rock. Light spills over its edge, white and cold. Boots on it. Voices, flat and bored. A watch post. A dozen grey hoods with hooks, looking down the cliff."
    ],
    [
     "nar",
     "One of them looks right down the crack, at the pinhead of gold in {N}'s fist."
    ],
    [
     "p2_pruner",
     "Carrier on the cliff. Hooks."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c141b2",
      "name": "The Walkway",
      "area": "pressout",
      "tier": 71,
      "mission": "clear",
      "style": "hooks",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         20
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
         4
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
      "tip": "Grey hoods on an iron walkway at the cliff top. Their hooks pull. Walk into the pull, not away, and don't get dragged over the edge."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The hooks come down the crack. {N} doesn't pull against them. He walks up the ropes, fast, like Orrel taught him in the harbour shallows, and comes over the rail into the middle of them."
    ],
    [
     "nar",
     "After that, it's short. Grey hoods go over the rail of their own walkway, one by one, into the dark they were watching. Their lanterns go with them, shrinking, until they're just white dots, and then nothing. The marines he puts through the iron floor. It bends. They don't come back up through it."
    ],
    {
     "gain": {
      "gold": 3640,
      "xp": 12920
     }
    },
    [
     "log",
     "Fen gave me a pebble and told me to bring his light back from up the cliff, like a coat he left somewhere. He's eight. He's never had anything to leave anywhere."
    ],
    [
     "log",
     "We climbed the crack north of the pipes. A ledge of sleeping stalkers went over the edge. The grey hoods on the cliff-top walkway went over the rail."
    ],
    {
     "bg": "pressout"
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
     "Then they look up. And see it."
    ],
    [
     "nar",
     "Seren's drawing was right. And it was nothing like it. It's a city. White, all of it, built on the cliff top like frost on a window. Towers. Bridges. Wheels as big as the Hall, turning slowly, with no sound. And the pipes. Ninety, Teo said. More. Thick as towers, white as teeth, running down every side of it and into the cliff."
    ],
    [
     "nar",
     "And the light. After Hush, it's like being slapped. Cold and white and everywhere, from every window, every pipe joint, every lamp. It doesn't spill. It doesn't flicker. It's held. Every flame in that city is held perfectly still."
    ],
    [
     "nar",
     "They're on every wall. Keepers. Hundreds of them, in white, palms flat on pipes and lamps and doors, standing in rows like teeth in a comb. Not moving. Holding."
    ],
    [
     "p2_ulla",
     "It's breathing."
    ],
    [
     "nar",
     "She's right. Under everything, so low you feel it in your chest, there's a sound like something enormous breathing in. And in. And in. Never out."
    ],
    [
     "nar",
     "On a bridge between two towers, a line of small figures in pale robes is crossing, two by two, holding hands. The one at the back is taller than the others. {N} would know that walk anywhere now."
    ],
    [
     "think",
     "Nell. They made it up. They're in."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Then Oke grips his arm, hard."
    ],
    [
     "nar",
     "High up, on the tallest tower, there's a balcony. White stone, carved like lace. And on it, alone, a woman in white robes."
    ],
    [
     "nar",
     "She's standing very still, the way the Keepers do. But she isn't holding anything. Her hands are folded in front of her. Long pale hair, loose, nearly white. A face about Mom's age."
    ],
    [
     "nar",
     "She's looking down. Not at the city. Past it. Down the cliff, over the edge, into the dark where they're crouched behind the bent rail. Where nobody could possibly see them."
    ],
    [
     "nar",
     "Straight at {N}."
    ],
    [
     "nar",
     "Her eyes are pale. Milk-pale. Like the Keepers. Like the white posts. And even from here, even this far, {N} can feel the spark in his fist start to lean. Not toward the city. Toward her."
    ],
    [
     "nar",
     "She tilts her head, a little, the way Pia used to when she'd caught him at something."
    ],
    [
     "nar",
     "Then she says one word. Not loud. Not shouted. Just said, the way you'd say it to someone in the same room. And in the stillness of that place, it carries all the way down."
    ],
    [
     "p2_keeper",
     "Vey."
    ]
   ]
  },
  {
   "id": "c142",
   "act": 21,
   "title": "The Way In",
   "blurb": "A woman on a balcony knows your name. An old woman on a beach knows the door.",
   "req": 100,
   "steps": [
    {
     "title": "The Way In"
    },
    {
     "bg": "pressout"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "For a moment nobody moves. The woman on the balcony stays exactly where she is, hands folded, pale eyes on {N}. Then she turns, without hurry, and goes inside. A white curtain falls shut behind her."
    ],
    [
     "nar",
     "Then the bells start."
    ],
    [
     "nar",
     "Not loud ones. Small, high, sweet ones, from every tower, one after another, like a run of notes on a piano. All over the white city, doors open. Lanterns come out along the walkways. Lots of lanterns. All coming toward the bent rail."
    ],
    [
     "a10_seren",
     "She told them. Down. Now. Fast as you like."
    ],
    [
     "p2_ulla",
     "Climbing down is harder than up."
    ],
    [
     "a10_seren",
     "Then fall slower."
    ],
    {
     "bg": "hush"
    },
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c142b1",
      "name": "Down the Crack",
      "area": "hush",
      "tier": 71,
      "mission": "escape",
      "style": "dark",
      "light": 180,
      "time": 60,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "unlit",
         8
        ]
       ],
       [
        [
         "unlit",
         16
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "whitemarine",
         6
        ],
        [
         "unlit",
         14
        ]
       ]
      ],
      "tip": "Hooks from above, stalkers below. Get down the cliff before the white city catches up. Don't stop for long."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The hooks come down the crack after them. {N} goes last, and every rope that drops past him, he grabs and pulls, hard, once. The grey hoods on the other end come over the rail and fall past him in the dark, and keep falling."
    ],
    [
     "nar",
     "The stalkers come up from below, to all the noise. They meet the grey hoods coming down. {N} hears it happen, somewhere under his feet. Clicking, then screaming, then clicking."
    ],
    [
     "nar",
     "At the bottom, a marine has made it down the Lift road and waits at the foot of the crack with his shield up. Ulla drops the last ten feet onto his helmet with both boots. He goes down on the rocks. Seren makes sure he stays there."
    ],
    [
     "p2_ulla",
     "See? Falling slower."
    ],
    {
     "bg": "unlitcamp"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "They sit round the warm pool, everyone who matters, with the drip going fast overhead. {N} tells it. The city. The Keepers in rows like teeth. The children on the bridge. And the woman."
    ],
    [
     "me",
     "She looked right at me, Dad. In the dark. Over the edge. Nobody could have seen me. She said Vey."
    ],
    [
     "nar",
     "Dad has gone very still."
    ],
    [
     "a8_aran",
     "Vey's a Saltmere name, son. Did you know that? When Saltmere went under, the ones who got out took it across the water with them. Every Vey on Lantern Row is from Saltmere, if you go back far enough."
    ],
    [
     "me",
     "Hester's a Vey."
    ],
    [
     "a8_aran",
     "Hester's a Vey."
    ],
    [
     "me",
     "Hester said they took a girl from Saltmere first. Her sister. Her paper said Keeper. That's two hundred years ago, Dad."
    ],
    [
     "nar",
     "Nobody says the next part. Across the pool, Orrel is sitting on a rock with her sewing in her lap. She hasn't sewn a stitch since {N} started talking."
    ],
    [
     "a9_orrel",
     "On Tithe, when I was small, the clerks used to tell a story. About the first Keeper. The one who never let go. They said if you hold long enough, you stop getting old. You just get pale. They called her the Mother."
    ],
    [
     "a9_orrel",
     "I thought it was a story to make the Keeper children brave."
    ],
    [
     "me",
     "You were on Tithe?"
    ],
    [
     "a9_orrel",
     "For one year, boy. When I was small."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel puts the sail down. She starts undoing the leather cuff on her left wrist. {N} has seen it every day since the Present left home. He thought it was for her needle. It has four buckles. She undoes them one at a time, slowly, the way you'd undo a bandage you're afraid of."
    ],
    [
     "nar",
     "Under it, on the inside of her wrist, there's a mark. Small, smooth, white as milk. The shape of a little weight, like the one on Tamsin's chain. It isn't drawn on. It's in the skin, the way a scar is."
    ],
    [
     "a9_orrel",
     "They pick children out of a row. They Weigh them, and the strange ones, they mark. Reserve. In case. Then they hand you to a city and wait to see what you grow into."
    ],
    [
     "a9_orrel",
     "I grew into exactly what they wanted. Sixty years of it. I covered this up every day of those sixty years. I didn't want anyone to know I'd been chosen. I wanted them to think I'd done it all myself."
    ],
    [
     "a10_seren",
     "You did do it all yourself. That was the problem."
    ],
    [
     "a9_orrel",
     "Thank you, girl. Always a comfort."
    ],
    [
     "p2_ulla",
     "What's Reserve?"
    ],
    [
     "a9_orrel",
     "Spare, little hunter. Like a spare sled dog. The one you bring in case another dies."
    ],
    [
     "p2_ulla",
     "Spare dogs are the best dogs. They try harder. Everyone knows that."
    ],
    [
     "nar",
     "Orrel looks at her for a long moment."
    ],
    [
     "a9_orrel",
     "...Yes. We do."
    ],
    [
     "nar",
     "Orrel holds the wrist out, palm up, under {N}'s small light. The white mark seems to take the light and keep it."
    ],
    [
     "a9_orrel",
     "Every door in that city reads a white mark. The Lift. The towers. The Low Gate, down at the waterline, where the big pipes go into the rock. I watched a Keeper go in there yesterday. Nobody guards it much. Nobody needs to. Nobody can open it."
    ],
    [
     "a9_orrel",
     "I can open it."
    ],
    [
     "nar",
     "The cave is quiet. Seren is staring at Orrel's wrist like it's a snake. Oke has her hand on Teo's arm, and Teo is signing all of it to her as fast as it comes."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Then Oke gets up. She crosses the pool, wading, and crouches in front of {N}, and takes his hand."
    ],
    [
     "p2_oke",
     "[signs] You go in. Why?"
    ],
    [
     "nar",
     "Seren has her answer ready. {N} can see it on her face. Break it. Burn it. Pull it off the cliff into the sea."
    ],
    [
     "think",
     "She's asked me this before. Why I came. Now it's why I go in."
    ],
    {
     "choice": [
      {
       "t": "\"To see. Then come back and tell you.\"",
       "note": "In the cave you told Oke you were going into the Press to see it, and come back and tell Hush what you found. Seren said that was a waste of a good door.",
       "set": {
        "p2_press_look": 1
       },
       "steps": [
        [
         "nar",
         "{N} signs it slowly. See. Come back. Tell. You."
        ],
        [
         "nar",
         "Oke squeezes his hand once. Yes. Then she holds on, and signs one more thing."
        ],
        [
         "p2_oke",
         "[signs] Then ask. Then we choose. All of us."
        ],
        [
         "a10_seren",
         "A whole white city, and you're going in to have a look round."
        ],
        [
         "me",
         "I broke a post in Kell, and two people didn't wake up. I'm not breaking this one until I know what it's holding."
        ]
       ]
      },
      {
       "t": "\"To stop it. Whatever it takes.\"",
       "note": "In the cave you told Oke you were going into the Press to stop it, whatever it took. Seren nodded. Oke held your hand a long time before she let go.",
       "set": {
        "p2_press_break": 1
       },
       "steps": [
        [
         "nar",
         "{N} signs it slowly. Stop. It. All."
        ],
        [
         "nar",
         "Oke doesn't squeeze. She doesn't flick. She just holds his hand for a long time, like she's feeling how warm it is."
        ],
        [
         "p2_oke",
         "[signs] Last one who stopped it. Sea came."
        ],
        [
         "a10_seren",
         "Last one who stopped it wasn't him."
        ],
        [
         "nar",
         "Oke lets go of {N}'s hand. She gives him neither answer. She goes back across the pool to Fen, and sits with him, and doesn't look over again."
        ]
       ]
      }
     ]
    },
    {
     "bg": "hush"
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
     "They go at the slow drip. Along the black rocks at the waterline, under the great white pipes, where the sea glows green below and the whole cliff hums. Orrel, slow on the wet stones, with her cuff in her pocket and her wrist bare. {N}. Seren. Ulla, because she says so."
    ],
    [
     "nar",
     "The Low Gate is a round white door set in the rock between two pipes, half under the water, with steps cut up to it. Something is waiting at the foot of the steps. Keepers in a row, palms on the pipes. Marines with shields. And in the water, all round the steps, the green glow of eels."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c142b2",
      "name": "The Low Gate",
      "area": "hush",
      "tier": 71,
      "mission": "protect",
      "style": "dark",
      "light": 210,
      "protect": "a9_orrel",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "whitemarine",
         8
        ],
        [
         "rooteel",
         10
        ]
       ],
       [
        [
         "keeper",
         5
        ],
        [
         "pruner",
         12
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "whitemarine",
         10
        ],
        [
         "pruner",
         12
        ]
       ]
      ],
      "tip": "The guards at the Low Gate. Orrel is slow on the wet rocks, and she's the only one who can open the door. Keep her alive."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The marines go into the sea off the steps, shields and all. The eels find them before the bottom does. The water boils green for a few seconds, then goes flat."
    ],
    [
     "nar",
     "The Keepers hold their pipes to the end. One by one, the grey climbs their arms, and they go to dust on the white stone, and their robes slide down the steps into the water and float there like lilies."
    ],
    [
     "nar",
     "Orrel steps over them. She climbs the steps to the round white door, slowly, one hand on the rock. She puts her bare wrist flat against the stone."
    ],
    [
     "nar",
     "For a moment, nothing. Then the white mark on her skin starts to glow. So does the door. A line of light runs round its edge, and it swings inward without a sound."
    ],
    {
     "gain": {
      "gold": 3680,
      "xp": 13040
     }
    },
    [
     "log",
     "The woman on the balcony said Vey. Dad says Vey is a Saltmere name. Hester's sister was taken as a Keeper two hundred years ago. On Tithe they tell stories about a Keeper who never let go. They call her the Mother."
    ],
    [
     "log",
     "Orrel has worn a cuff on her wrist for sixty years to hide a white mark. Reserve. They picked her when she was six. Her wrist opened the Low Gate."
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
     "Warm air comes out of the open gate. It smells of clean stone and lamp oil and something sweet, like hot sugar. Inside, the light is white and even and still. A long white corridor runs up into the rock, lit from every side, with no shadows at all."
    ],
    [
     "nar",
     "Orrel doesn't go in. She stands on the top step with her wrist still glowing and looks down the corridor. Her face has changed. {N} has seen it look like this once before. At the bottom of Shaft Forty, at the edge of the Deep, with all that light in front of her."
    ],
    [
     "nar",
     "She's hungry. That's what it is. She's looking at a place where all the light in the world comes to be held, by someone who never lets go. Everything she ever wanted, built in white stone."
    ],
    [
     "me",
     "Orrel?"
    ],
    [
     "nar",
     "She doesn't look at him. Her voice is very quiet, and very steady, and very honest."
    ],
    [
     "a9_orrel",
     "Boy. Listen to me. Hold onto my arm in there."
    ],
    [
     "a9_orrel",
     "If I go in there, I may not want to come out."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a20_lowwater",
   "name": "Low Water",
   "giver": "p2_oke",
   "tip": "At low water the rootspawn crawl up the black beach, and everything with teeth comes for the hunters. Keep your light small and kill what comes.",
   "req": 27,
   "area": "hush",
   "tier": 68,
   "mission": "clear",
   "time": 0,
   "style": "dark",
   "light": 210,
   "waves": [
    [
     [
      "rootspawn",
      16
     ],
     [
      "rooteel",
      8
     ]
    ],
    [
     [
      "rootspawn",
      14
     ],
     [
      "unlit",
      8
     ]
    ],
    [
     [
      "rooteel",
      12
     ],
     [
      "rootspawn",
      14
     ],
     [
      "unlit",
      4
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3400,
    "xp": 9100
   },
   "bg": "hush",
   "intro": [
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Oke finds {N}'s hand in the dark and signs into it. Short, plain signs. He can read these now."
    ],
    [
     "p2_oke",
     "[signs] Low water. Hunters go. Things come. You come."
    ],
    [
     "me",
     "Small light. I know."
    ],
    [
     "p2_oke",
     "[signs] Smaller."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "The bulbs lie split on the black sand, green and wet, the little ones crushed flat round them. The eels are in pieces in the shallows. The stalkers that came to the noise are folded up on the rocks with their backs broken."
    ],
    [
     "nar",
     "The hunters carry the food home two to a bulb. One of them squeezes {N}'s hand on the way past. Then another. By the cave mouth his hand is sore."
    ]
   ]
  },
  {
   "id": "j_a20_whiteroad",
   "name": "The White Road",
   "giver": "a10_seren",
   "tip": "The grey hoods have lit the white road again, a Keeper at every lamp post. Put the lamps out and kill the patrol, so the Unlit can cross the bay in the dark.",
   "req": 27,
   "area": "hush",
   "tier": 69,
   "mission": "clear",
   "time": 0,
   "style": "dark",
   "light": 250,
   "waves": [
    [
     [
      "pruner",
      16
     ],
     [
      "keeper",
      4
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
    ],
    [
     [
      "pruner",
      14
     ],
     [
      "keeper",
      3
     ],
     [
      "whitemarine",
      5
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3500,
    "xp": 9300
   },
   "bg": "hush",
   "intro": [
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "a10_seren",
     "They've lit the road again. Every post. A Keeper at every one, holding it still, and a patrol walking up and down in the middle like they own the bay."
    ],
    [
     "a10_seren",
     "Oke's people need to cross it tonight. You put the lamps out. I'll do the rest."
    ],
    [
     "me",
     "You always say that."
    ],
    [
     "a10_seren",
     "And I always do."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "The white road is dark from end to end. The Keepers lie in grey heaps by their broken lamps. The patrol lies where the dark caught it, on the white stones, and the marines are at the bottom of the bay in their plate."
    ],
    [
     "a10_seren",
     "Good. Now they'll light it again. And we'll put it out again. That's Hush, Vey. It's not a war. It's chores."
    ]
   ]
  }
 ],
 "pits": []
});})();
