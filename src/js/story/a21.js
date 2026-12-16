/* MEASURED - Part Two, act XXII: The Press, chapters 143-151. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a21",
 "cast": {},
 "bosses": {
  "a22_ledgerwyrm": {
   "name": "The Ledgerwyrm",
   "title": "Every page it ever ate, and brass to keep them in order",
   "draw": "drake",
   "bid": "a22_ledgerwyrm",
   "hp": 280140,
   "dmg": 447,
   "spd": 124,
   "r": 60,
   "s": 4.2,
   "col": "#e6ddc6",
   "bul": "#d9b75a",
   "pat": [
    "spiral",
    "fan",
    "summon:ledgerling",
    "lunge",
    "rain",
    "chase",
    "ring",
    "fan"
   ]
  },
  "a22_pressarm": {
   "name": "The Press Arm",
   "title": "Built to push the sea down. Pointed at you instead.",
   "draw": "golem",
   "bid": "a22_pressarm",
   "hp": 309938,
   "dmg": 557,
   "spd": 82,
   "r": 64,
   "s": 4.6,
   "col": "#eceff1",
   "bul": "#fff4cf",
   "pat": [
    "slam",
    "beam",
    "slam",
    "summon:ledgerling",
    "ring",
    "lunge",
    "beam",
    "slam"
   ]
  },
  "a22_mercer": {
   "lives": true,
   "name": "Mercer",
   "title": "Third time. No weights. No snow.",
   "draw": "person",
   "cast": "p2_mercer",
   "hp": 108000,
   "dmg": 365,
   "spd": 192,
   "r": 22,
   "s": 1.4,
   "col": "#dcdfe3",
   "bul": "#ffffff",
   "pat": [
    "lunge",
    "fan",
    "teleport",
    "chase",
    "spiral",
    "lunge",
    "ring",
    "fan"
   ]
  },
  "a22_surge": {
   "name": "The Surge",
   "title": "The first of the sea, walking on bones of root",
   "draw": "wraith",
   "bid": "a22_surge",
   "hp": 124950,
   "dmg": 370,
   "spd": 108,
   "r": 66,
   "s": 4.8,
   "col": "#5e8c84",
   "bul": "#a4ead6",
   "pat": [
    "chase",
    "slam",
    "rain",
    "summon:rootspawn",
    "ring",
    "lunge",
    "spiral",
    "slam"
   ]
  }
 },
 "chapters": [
  {
   "id": "c143",
   "act": 22,
   "title": "Inside White",
   "blurb": "A white corridor with no shadows, a cupboard full of grey coats, and a city that is far too polite.",
   "req": 100,
   "steps": [
    {
     "title": "Inside White"
    },
    {
     "bg": "pressin"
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
     "{N} takes Orrel's arm. Not gently. The way you'd grab someone at the end of a pier in a high wind."
    ],
    [
     "nar",
     "The corridor runs up into the rock in one long slow slope. White floor. White walls. A white ceiling, low and curved, like the inside of an egg. The light comes out of the stone itself, from everywhere at once. So there are no shadows. Not under their boots. Not under their chins. Nowhere."
    ],
    [
     "p2_ulla",
     "I don't like it. Where do you hide in a place with no shadows?"
    ],
    [
     "a10_seren",
     "You don't. That's the whole idea."
    ],
    [
     "nar",
     "His spark is leaning again. Not up, the way it leaned in Hush. Forward. Along the corridor, deep into the rock, toward something in the middle of the city. He keeps his fist shut on it, still, the way Dad taught him. It shivers in his palm like a dog that's heard its name called."
    ],
    [
     "think",
     "Something in here wants it. Something big. And it isn't shy about it."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The first door they find is round and white, with no handle. Orrel puts her bare wrist to it. It glows, and opens with a little sigh, like someone settling into a chair."
    ],
    [
     "nar",
     "Inside, it's a laundry. Rows of grey coats on hooks. Piles of white gloves, folded in pairs. Pale robes on a bench, small ones, child-sized, ironed as flat as paper."
    ],
    [
     "nar",
     "Seren pulls a grey coat on over her armour. It hides the armour. It doesn't hide the scar, or the hacked hair, or the way she stands, like a dog in a yard full of cats."
    ],
    [
     "a10_seren",
     "How do I look?"
    ],
    [
     "a9_orrel",
     "Like a clerk who murders people."
    ],
    [
     "a10_seren",
     "Good enough."
    ],
    [
     "nar",
     "That leaves Ulla. There are no grey coats her size. Only the pile of pale robes."
    ],
    [
     "p2_ulla",
     "No."
    ],
    [
     "a9_orrel",
     "Little hunter. The only small people in this city are Keeper children. Either you're one of them, or you sit on the steps outside and guard the eels."
    ],
    [
     "nar",
     "She puts the robe on. It goes down past her ankles. She pulls the hood up over her hair and glares out from under it. The Keeper children in the cart had shaved heads. Ulla has said, three times, in two languages, that anyone who comes near her hair with a blade will lose the hand."
    ],
    [
     "nar",
     "Then she snaps the black glass head off her spear, wraps it in a white glove, and tucks it up her sleeve."
    ],
    [
     "p2_ulla",
     "Keepers carry spears now."
    ],
    [
     "nar",
     "The door sighs open behind them."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "A girl stands there with a basket of white sheets on her hip. Ten, maybe. Shaved head. Grey fingertips. Her eyes are going pale, just starting, like tea with the first drop of milk in it. She looks at Seren's sword. At {N}'s bare hand. At Ulla's robe, which is on inside out."
    ],
    [
     "p2_keeper",
     "You're not clerks."
    ],
    [
     "think",
     "One shout, and the whole city knows we're here."
    ],
    {
     "choice": [
      {
       "t": "\"We're not. Please don't tell anyone.\"",
       "note": "In the Press laundry a Keeper girl caught you in clerks' coats. You asked her not to tell. She said she wouldn't, and smiled.",
       "steps": [
        [
         "me",
         "No. We're not. I'm sorry we scared you. Please don't tell anyone we're here. Just for today."
        ],
        [
         "nar",
         "The girl thinks about it. She puts her basket down. She looks at Ulla's robe, and reaches out, and turns the hood the right way out, neatly, the way a mother would."
        ],
        [
         "p2_keeper",
         "I won't tell. My name's Ivy. Your robe was wrong."
        ],
        [
         "nar",
         "Then she picks up her basket and goes. She's smiling a little, the way you'd smile at a joke you aren't going to explain."
        ],
        [
         "a10_seren",
         "She'll tell."
        ],
        [
         "me",
         "She said she wouldn't."
        ]
       ],
       "set": {
        "p2_press_asked": 1
       }
      },
      {
       "t": "Grab her before she can run.",
       "note": "In the Press laundry a Keeper girl caught you in clerks' coats. Seren tied her up with strips of sheet and sat her in a cupboard. She didn't fight at all.",
       "steps": [
        [
         "me",
         "Seren."
        ],
        [
         "nar",
         "Seren has her before the word's out. Hand over the mouth, arm round the middle, lifted off her feet. The basket goes over. The girl doesn't kick. She doesn't bite. She just hangs there in Seren's arms, very calm, like a cat that's been picked up plenty of times before."
        ],
        [
         "nar",
         "They tie her wrists with strips torn off a sheet and sit her in a cupboard, on a pile of clean towels."
        ],
        [
         "p2_keeper",
         "My name's Ivy. You can leave the door open a bit. I don't mind the dark. I'll be holding the dark one day."
        ],
        [
         "nar",
         "{N} leaves the door open a crack. It feels like the worst thing he's done all year. And he has done some things this year."
        ]
       ],
       "set": {
        "p2_press_tied": 1
       }
      }
     ]
    },
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Past the laundry, the corridor opens into a long hall. The floor is made of big white tiles, each one as wide as a door. Along the walls stand tall glass lamps, like lighthouses laid on their sides, each on a heavy iron mount. A Keeper stands behind each one, palms flat on the glass."
    ],
    [
     "nar",
     "In the middle of the hall, a clerk is walking across. Slow. Calm. He steps on one tile, then skips the next, then steps on two. Like a child on a pavement, not stepping on the cracks."
    ],
    [
     "a9_orrel",
     "Watch where he puts his feet."
    ],
    {
     "if": "a12_anders",
     "then": [
      [
       "nar",
       "{N} is already watching. Something has come back to him from two years ago. A cell under the Hall. A dying Weigher, arguing with Quill about how to spell Anders."
      ],
      [
       "nar",
       "Quill told {N} afterwards what else the man said, in between the spelling. He'd been raised in a white house. He talked about floors that watch you. Every white room has switches under it, he said. The clerks walk round them without thinking. Find the tile nobody ever steps on, and you've found one."
      ],
      [
       "think",
       "Thanks, Anders. I hope they spelled it right on the stone."
      ]
     ],
     "else": [
      [
       "nar",
       "It takes {N} a long time to see it. The clerk isn't playing. He walks round the same tiles every time, the way you'd walk round a dog asleep on a step."
      ],
      [
       "a9_orrel",
       "Those tiles do something. On Tithe, the floors watch you. I'd forgotten that. I've forgotten a lot, it seems."
      ]
     ]
    },
    [
     "nar",
     "The clerk reaches the far door. It closes behind him."
    ],
    [
     "nar",
     "Then the lamps turn."
    ],
    [
     "nar",
     "All of them at once, with a heavy grinding sound, like heads turning to look. White beams come out of them, hot enough that {N} feels them on his cheek from across the hall. They sweep the floor in long slow arcs. Where they pass, the tiles smoke."
    ],
    [
     "nar",
     "The spark gives a jump in his fist. Every beam in the hall swings toward it."
    ],
    [
     "p2_pruner",
     "Carrier on the lamp floor. Hold the beams on him."
    ],
    [
     "nar",
     "Grey hoods come in at both ends of the hall. And through the side doors, with a sound like a hundred pages turning at once, come things made of paper. Folded, pleated, stitched with brass wire, walking on legs of rolled-up ledger. They have no faces. Just a brass plate where a face should be, with a number stamped on it."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c143b1",
      "name": "The Lamp Floor",
      "area": "pressin",
      "tier": 72,
      "mission": "clear",
      "style": "machine",
      "beams": 3,
      "switches": 3,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         16
        ],
        [
         "ledgerling",
         10
        ]
       ],
       [
        [
         "ledgerling",
         14
        ],
        [
         "keeper",
         4
        ],
        [
         "pruner",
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
         12
        ],
        [
         "ledgerling",
         8
        ]
       ]
      ],
      "tip": "The lamps sweep the floor with burning beams. Step on a switch tile to turn a beam away for a while. Kill the grey hoods and the paper things."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The beams don't care whose floor it is. {N} stamps on a switch tile and a beam swings off him, and sweeps straight across two grey hoods instead. It goes through them like a hot wire through candle wax. Both halves of both men hit the tiles smoking."
    ],
    [
     "nar",
     "The paper things burn even better. One touch of a beam and they go up like a grate full of old letters. They run round the hall on fire, setting each other off, until there's nothing left on the floor but twists of brass wire and black flakes drifting in the warm air."
    ],
    [
     "nar",
     "The Keepers behind the lamps hold on to the end. When the hall is quiet, they're still there, palms flat on the hot glass. One of them has gone grey to the elbow. She doesn't seem to notice. She keeps her lamp perfectly still, pointing at nothing."
    ],
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The Press is full of people. Clerks in grey, pushing trolleys of paper. Keepers in white, walking two by two. Children in pale robes with baskets. Nobody runs. Nobody shouts. Nobody even talks above a murmur. And every single one of them, when they pass you, smiles."
    ],
    [
     "nar",
     "Not a big smile. A small, polite one, the same every time. Like a shop bell. Ding."
    ],
    [
     "p2_ulla",
     "Why do they keep doing that with their faces?"
    ],
    [
     "a9_orrel",
     "On Tithe they teach you to smile at strangers. It costs nothing, and it shows you who wasn't taught."
    ],
    [
     "nar",
     "Ulla tries it on the next clerk. He stops dead, like a man who's watched a fox show its teeth. Then he walks on, a lot faster."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Then Orrel stops walking."
    ],
    [
     "nar",
     "They're on a bridge between two halls, open to the air on both sides. Below them, through a white grating, the great pipes run past, thick as towers, humming. Orrel has her bare hand flat on the rail. Her eyes are shut. She's breathing in the warm sweet air like it's the smell of a kitchen she grew up in."
    ],
    [
     "a9_orrel",
     "I was six. They gave me a bed with white sheets, and a cup of warm milk every night. Nobody hit me. Nobody ever raised their voice. It was the best year of my life, boy. Isn't that a terrible thing to say out loud?"
    ],
    [
     "me",
     "I think it's an honest thing to say. That's not the same."
    ],
    [
     "a9_orrel",
     "Then hold my arm tighter."
    ],
    {
     "gain": {
      "gold": 3720,
      "xp": 13160
     }
    },
    [
     "log",
     "Inside the Press. White corridors, no shadows, and air that smells like Sunday. We took clerks' coats from a laundry. Ulla is a Keeper child now. She broke her spear in half to hide it up her sleeve."
    ],
    [
     "log",
     "The floors here watch you. Lamps turn and burn whatever walks on the wrong tiles. We made them burn the grey hoods instead. Orrel had the best year of her life in a place like this. I'm holding her arm."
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
     "The last door opens onto a great round hall with a high white roof. Long tables in rows. Hundreds of people eating soup in near silence. Clerks. Keepers. Grey hoods with their hoods down and their hooks hung on pegs by the door, like umbrellas."
    ],
    [
     "nar",
     "{N} keeps his head down and his right hand in his pocket. They find a gap at the end of a bench, and sit, and pick up spoons. Nobody looks at them."
    ],
    [
     "nar",
     "Then one person does."
    ],
    [
     "nar",
     "Then the whole table. Then the next table, and the next. It goes round the hall like a wave round a harbour wall. Spoons stop. Hundreds of faces turn to the end of one bench."
    ],
    [
     "nar",
     "And every one of them smiles."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "A young man in white gets up from the top table and walks the length of the hall toward them. A Keeper. Milk-pale eyes. Grey hands folded in front of him. He stops in front of {N} and gives a small, neat bow."
    ],
    {
     "if": "p2_press_tied",
     "then": [
      [
       "p2_keeper",
       "Welcome, Mr Vey. I'm Wend. The Mother saw you come in by the Low Gate. She asks you to eat something, and rest. And to let Ivy out of the cupboard, please. She's missing her lunch."
      ]
     ],
     "else": [
      [
       "p2_keeper",
       "Welcome, Mr Vey. I'm Wend. The Mother saw you come in by the Low Gate. Ivy says your friend's robe is the right way out now. The Mother asks you to eat something, and rest."
      ]
     ]
    },
    [
     "nar",
     "Seren's hand is on her sword under the table. Orrel hasn't moved at all. Ulla is holding a soup spoon in her fist like a knife."
    ],
    [
     "nar",
     "All round the hall, nobody else moves either. They just keep smiling. Hundreds of them. Patient. Kind. Like people who've known for hours exactly where you were, and waited for you to finish being clever."
    ],
    [
     "p2_keeper",
     "Everyone here has been so looking forward to meeting you."
    ]
   ]
  },
  {
   "id": "c144",
   "act": 22,
   "title": "The Counting Floors",
   "blurb": "Every light in the south gets written down somewhere. Mostly down here. Some of the books bite.",
   "req": 100,
   "steps": [
    {
     "title": "The Counting Floors"
    },
    {
     "bg": "pressin"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Wend gives them rooms. Real ones. White beds, white sheets, a jug of water with a glass upside down on top. A little window that looks out on a pipe."
    ],
    [
     "nar",
     "He's very kind about everything. He shows Seren where to hang her sword. He shows Orrel where the warm water comes from. He tells {N} the Mother will see him when she has finished holding, which might be tomorrow, or the day after."
    ],
    [
     "p2_keeper",
     "She holds for a long time. She's very good at it. The best there has ever been."
    ],
    [
     "nar",
     "Then he turns to Ulla, still in her pale robe, and holds out his grey hand."
    ],
    [
     "p2_keeper",
     "The little ones sleep in the school. With the others. You'll like it. There's bread at bedtime."
    ],
    [
     "nar",
     "Seren steps in front of her. Ulla steps round Seren."
    ],
    [
     "p2_ulla",
     "I'll go. If I'm a Keeper, I'm a Keeper. I'll see what they do to them."
    ],
    [
     "a10_seren",
     "Brat. No."
    ],
    [
     "p2_ulla",
     "You're not my mother. You're not even my aunt. You're the lady who said ten sleeps."
    ],
    [
     "nar",
     "She takes Wend's hand. On the way out of the door, she looks back over her shoulder and taps her chest twice. Knock-knock. Her name, the Hush way. I'm still here."
    ],
    [
     "a9_orrel",
     "Let her go. Children see more than we do. Nobody bothers to hide anything from them."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "There's no night in the Press. The light in the walls never changes. {N} lies on the white bed for what feels like hours, with the spark leaning in his fist, toward the middle of the city, toward something that keeps calling it."
    ],
    [
     "nar",
     "Then there's a tap at his door. Orrel. Fully dressed, with her sleeve rolled up and her white mark showing."
    ],
    [
     "a9_orrel",
     "I can't sleep either. There'll be a counting floor in a place like this. There always is. I want to see it."
    ],
    [
     "nar",
     "Seren is already in the corridor. She doesn't say how long she's been standing there."
    ],
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "The counting floors are under the city, in the rock. Stairs going down, and down, and then the room opens out, and {N} stops on the bottom step."
    ],
    [
     "nar",
     "Desks. Thousands of them. In rows that go on until they get small and blur. At every desk there's a clerk, and in front of every clerk there's a little glass dial on a brass pipe. The needle ticks. The clerk writes. The needle ticks. The clerk writes. Nobody looks up. The sound of it fills the room like rain on a roof. Scratch, scratch, scratch."
    ],
    [
     "nar",
     "Round the walls, the ledgers. Shelves up to a ceiling so high it's lost in white glow. Every book chained to its shelf. Every shelf with a brass plate on it. Calder. Larrow. Saint Brede. Kell."
    ],
    [
     "a10_seren",
     "Teo would weep."
    ],
    [
     "me",
     "Teo would start counting the books, and then the pages, and then we'd never see him again."
    ],
    [
     "nar",
     "They walk the rows. The clerks don't stop them. A clerk at the end of one row even smiles."
    ],
    [
     "nar",
     "Orrel finds the shelf she wants by herself, like she's always known where it was. The brass plate says RESERVE. She runs a finger down the spines and pulls one out, and opens it, and goes very still."
    ],
    [
     "a9_orrel",
     "Tithe intake. The white winter. Girl, six. Quick, strange, angry. Mark given. Placed north, the Nine Scales. Status: active."
    ],
    [
     "a9_orrel",
     "Recall to the Press when needed."
    ],
    [
     "nar",
     "She reads it twice. Then she closes the book, gently, and puts it back exactly where it was."
    ],
    [
     "a9_orrel",
     "Sixty years. And they kept a peg for my coat the whole time."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren has found Hush."
    ],
    [
     "nar",
     "It isn't one book. It's a whole shelf, floor to ceiling, and a ladder to reach the top. She has the newest one open on a reading stand. She doesn't say anything. She turns it so {N} can see."
    ],
    [
     "nar",
     "Lines. Neat lines, in neat brown ink, one under the other, all the way down every page."
    ],
    [
     "nar",
     "Child. Hush, the drip cave. Four days. Yield, nine."
    ],
    [
     "nar",
     "Child. Hush, the low caves. Three days. Yield, eleven."
    ],
    [
     "nar",
     "Child. Hush, the drip cave. Four days. Yield, eight."
    ],
    [
     "nar",
     "{N} turns the page. Then the next one. It doesn't stop. It goes back years. It goes back a hundred years, in the books on the higher shelves. Every baby. Every little light. Taken, written down, added up."
    ],
    [
     "think",
     "Teo said forty-one children. Eleven lost last winter. That's eleven lines in here somewhere. Somebody wrote each one in brown ink, and blotted it, and turned the page."
    ],
    [
     "a10_seren",
     "They didn't even get their names written down. Just where. And how much."
    ],
    [
     "nar",
     "Then she takes hold of the book with both hands and pulls. The chain snaps out of the shelf with a crack like a shot."
    ],
    [
     "nar",
     "Every needle in the room stops ticking."
    ],
    [
     "nar",
     "Every clerk stops writing. Every head comes up. And along the shelves, all at once, the books start to open by themselves, pages riffling, and things come climbing out of them. Paper, folding itself into legs. Brass plates for faces."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c144b1",
      "name": "The Counting Floor",
      "area": "pressin",
      "tier": 72,
      "mission": "clear",
      "style": "machine",
      "beams": 2,
      "switches": 3,
      "ally": "a10_seren",
      "waves": [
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
         16
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "ledgerling",
         22
        ],
        [
         "whitemarine",
         6
        ]
       ]
      ],
      "tip": "The ledgers are climbing off the shelves. The dial lamps sweep the floor when the room wakes. Use the switches, and burn the paper."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The paper things come in their hundreds, and they burn like paper does. {N} sets a row of them alight and they run screaming down the aisle between the desks, without mouths to scream with. It's a high dry rustle, like a fire in a cornfield."
    ],
    [
     "nar",
     "The grey hoods who come running down the stairs end up in the beams. One of them gets a beam across the middle while he's still on the bottom step. The top half of him goes on down the stairs without the rest."
    ],
    [
     "nar",
     "Through all of it, most of the clerks keep writing. Heads down. Needles ticking again. Somebody has to."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren still has the Hush book under her arm. The chain hangs off its spine. There's a little blood on the corner where it caught her hand."
    ],
    [
     "a10_seren",
     "I'm burning it."
    ],
    [
     "a9_orrel",
     "You can. They have a copy on Tithe. They have a copy of everything."
    ],
    [
     "a10_seren",
     "Then I'll burn this one, and it'll be one fewer."
    ],
    [
     "nar",
     "{N} looks at the book. All those neat brown lines. All those babies with no names."
    ],
    [
     "think",
     "I burned the Ledger at home, two years ago. It felt good. It fixed nothing."
    ],
    {
     "choice": [
      {
       "t": "Burn it. Let them start again from nothing.",
       "note": "On the counting floor you burned the Hush ledger. Seren held it while it caught. A hundred years of babies' light went up in a minute.",
       "steps": [
        [
         "me",
         "Burn it."
        ],
        [
         "nar",
         "He opens his hand on the cover. It catches at once, the way old dry paper does. Seren holds it out at arm's length while it goes, and doesn't drop it until the fire reaches her fingers. Then she lets the last of it fall to the white floor, and grinds it out with her heel."
        ],
        [
         "a10_seren",
         "Felt good."
        ],
        [
         "me",
         "It did."
        ],
        [
         "a9_orrel",
         "It always does, boy. For about a minute."
        ]
       ],
       "set": {
        "p2_ledger_burned": 1
       }
      },
      {
       "t": "Keep it. Take it home to Oke.",
       "note": "On the counting floor you kept the Hush ledger, to give to Oke. 'They counted what they took. Now Hush can count it too.'",
       "steps": [
        [
         "me",
         "Don't. Give it to me. It's theirs. It's the only list of their children anyone ever made."
        ],
        [
         "a10_seren",
         "It's a bill, Vey. It's what they took."
        ],
        [
         "me",
         "Then Oke should know exactly what they took. Every line. Teo can read it to her, into her hand, one baby at a time."
        ],
        [
         "nar",
         "Seren looks at him for a long moment. Then she shoves the book into his chest, hard. He holds it. It's heavier than it looks."
        ]
       ],
       "set": {
        "p2_ledger_kept": 1
       }
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Above them, at the very top of the shelves, something moves."
    ],
    [
     "nar",
     "It's long. It comes down out of the white glow like a curtain falling, coil after coil of it, rustling. A serpent made of pages. Thousands of them, layered like scales, with brass plates between, each plate stamped with a number. Its head is the biggest plate of all, a great brass shield with two slots cut in it for eyes. Behind the slots, white light."
    ],
    [
     "a9_orrel",
     "Every counting floor has a warden. To keep the books in order."
    ],
    [
     "a10_seren",
     "We are very much out of order."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c144b2",
      "name": "The Ledgerwyrm",
      "area": "pressin",
      "tier": 72,
      "mission": "boss",
      "style": "machine",
      "beams": 3,
      "switches": 2,
      "boss": "a22_ledgerwyrm",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "ledgerling",
         14
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "Boss! A serpent of pages and brass. It coils round the shelves and spits paper. Keep the beams off you and burn it down."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It comes down the aisle at {N} one last time, mouth open, a throat full of fluttering pages. He doesn't step aside. He puts his whole arm into its mouth, up to the shoulder, and opens his hand."
    ],
    [
     "nar",
     "It burns from the inside out. The fire runs along it under the paper scales, and it thrashes, and every thrash tears it further apart. Its coils break off and fall burning onto the desks. The brass plates come raining down, hundreds of them, clanging on the white floor like a cutlery drawer tipped out. The great head plate hits last. It cuts a desk clean in half, and the empty clerk's chair with it."
    ],
    [
     "nar",
     "Then the pages come down. Burning, all over the room, slowly, like snow lit from inside."
    ],
    {
     "gain": {
      "gold": 3760,
      "xp": 13280
     }
    },
    [
     "log",
     "The counting floors. Thousands of clerks writing down every tick of light from every shore. The Hush shelf goes back a hundred years. Every baby is a line. Where. How many days. How much. No names."
    ],
    [
     "log",
     "Orrel found her own page. Reserve. Recall to the Press when needed. The books' warden was a serpent of paper and brass. I burned it from the inside."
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
     "When the last page has burned out, the room is quiet. The clerks who are left have gone back to their desks. One by one, the needles start to tick again."
    ],
    [
     "nar",
     "Except for one desk. Right at the end of the aisle, where the serpent was coiled the thickest. It was guarding it. {N} can see that now. The desk isn't burned. Nothing on it is even singed."
    ],
    [
     "nar",
     "There's one book on it. Open. Brand new. A pen lies next to it, and the ink on the nib is still wet."
    ],
    [
     "nar",
     "{N} walks over. Orrel and Seren don't follow. They watch him go."
    ],
    [
     "nar",
     "The page is clean white paper. At the top, in neat brown ink, someone has written a name."
    ],
    [
     "nar",
     "VEY, {N}. Saltgate. Lantern Row. Door."
    ],
    [
     "nar",
     "Under it, nothing. He turns the page. Nothing. The next one. Nothing. A whole thick book of empty pages, with his name at the top, and a wet pen beside it."
    ],
    [
     "think",
     "They haven't decided what I'm worth yet."
    ],
    [
     "nar",
     "Then the little dial on the desk, the one with no clerk, gives a jump. And starts to tick."
    ]
   ]
  },
  {
   "id": "c145",
   "act": 22,
   "title": "Keeper School",
   "blurb": "A room full of children learning to stand very still. One of them is Ulla. She is better at it than you would think.",
   "req": 100,
   "steps": [
    {
     "title": "Keeper School"
    },
    {
     "bg": "pressin"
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
     "The grey hoods come for {N} in what passes for morning."
    ],
    [
     "nar",
     "He hears them in the corridor. Not running. Walking. Lots of boots, in step, with the soft clink of hooks against belts. Then a voice outside his door, flat and polite and very bored."
    ],
    [
     "p2_pruner",
     "Mr Vey. The Mother keeps guests. Unfortunately, the Mother doesn't keep the books. Tithe keeps the books. And Tithe has opened a page for you."
    ],
    [
     "nar",
     "Seren is out of her room before {N} is out of his bed. He hears the first one die before his feet touch the floor. A short wet sound, and a hook clattering on white tiles."
    ],
    [
     "nar",
     "Then the corridor lamps turn on their mounts with a grinding noise. And the beams start to sweep."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c145b1",
      "name": "The Guest Rooms",
      "area": "pressin",
      "tier": 73,
      "mission": "clear",
      "style": "machine",
      "beams": 2,
      "switches": 2,
      "ally": "a10_seren",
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
         14
        ],
        [
         "ledgerling",
         10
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
      "tip": "Grey hoods at the door, lamps in the corridor. Switch the beams onto them, not you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The corridor is narrow, which is bad for the hoods. There's nowhere for them to go when the beams come round. {N} stamps on the switch by his door and holds the beam steady down the middle of them, and it does the rest. They come apart in the white light like wet paper."
    ],
    [
     "nar",
     "The marines lock their shields across the corridor and push. {N} puts his shoulder into the middle shield and opens his hand behind it. The shield holds. The man behind it doesn't. The others go back down the corridor in a heap, and Seren is waiting at the bottom of the heap."
    ],
    [
     "nar",
     "When it's done, she wipes her blade on a white sheet off {N}'s bed."
    ],
    [
     "a10_seren",
     "That's twice they've come for you. Get the brat. We're leaving."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Wend meets them on the stairs. He looks at the blood on Seren's coat, and at the corridor behind her, and his smile goes small and sad."
    ],
    [
     "p2_keeper",
     "I'm sorry. Those aren't ours. The hoods come from Tithe. They answer to the Floor Captain, and the Floor Captain answers to Tithe. The Mother asked them to leave you be."
    ],
    [
     "me",
     "They didn't."
    ],
    [
     "p2_keeper",
     "No. They're very good at asking. They're not so good at being asked. Come. The little one's at her lesson."
    ],
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The school is at the top of a tower. One long white room, warm and bright, with tall windows down one side. A great pipe runs through the middle of the floor, thick as a tree trunk, humming. Round it, in neat rows, stand small pipes, about waist-high, like the posts of a fence. And at every one, a child."
    ],
    [
     "nar",
     "Pale robes. Shaved heads. Palms flat on the white pipe in front of them. Very still. Very quiet. A little light in every pipe, held."
    ],
    [
     "nar",
     "{N} knows some of the faces. Dobb, from the cart. Mira. Tansy, who's six, standing on a box to reach. And at the front, by the great pipe, the tall girl. Nell. She hasn't moved a hair since {N} came in. She's the best one in the room. Anyone could see it."
    ],
    [
     "nar",
     "Ulla is at the very back. Hood up. Hands on a pipe. Glaring at it like it owes her money."
    ],
    [
     "think",
     "That's what Pia would've been. Right there. At the front, by the big pipe. Shaved head. Still as a heron. Better than all of them, and not even trying to be."
    ],
    [
     "nar",
     "He grips the door frame. It's that or sit down."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "A woman is walking between the rows. Slowly. White robes. Long pale hair, nearly white, loose down her back. A face about Mom's age. Eyes like milk."
    ],
    [
     "nar",
     "It's the woman from the balcony. {N} knows it the moment he sees her. She doesn't look at him. She knows he's there. He can tell by the way she doesn't look."
    ],
    [
     "nar",
     "She stops by Tansy and puts one finger under the girl's wrist, and lifts it a little."
    ],
    [
     "p2_keeper",
     "Don't grab it, love. Nobody ever held anything by grabbing it. You hold it the way you'd hold a baby's hand when the baby's asleep. Enough that it knows you're there. No more."
    ],
    [
     "nar",
     "Tansy's hand goes soft. The light in her pipe stops shaking."
    ],
    [
     "nar",
     "The woman moves on. She stops at the back. At Ulla. She looks down at the small furious face under the hood for a long moment."
    ],
    [
     "p2_keeper",
     "You don't have any light in you at all, do you, little one?"
    ],
    [
     "p2_ulla",
     "No. But I can stand still longer than anyone in this room."
    ],
    [
     "p2_keeper",
     "Can you, now?"
    ],
    [
     "p2_ulla",
     "I've stood at a seal hole for a whole night. With my spear up. In the dark. Not moving. Not even my nose."
    ],
    [
     "nar",
     "The woman laughs. It's a lovely laugh, quiet and surprised, like water going down a drain. Every child in the room turns to look at her. {N} gets the feeling they don't hear it very often."
    ],
    [
     "p2_keeper",
     "Then you're the best of us at the first part. Most of us never learn it."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "That's when the great pipe cracks."
    ],
    [
     "nar",
     "It's a small sound. A tick, like ice. Then a thin line of light runs up the side of the big white pipe, and the light inside it leans out through the crack, hard, the way {N}'s spark leans. The whole room hums louder. The children's lights start to shake."
    ],
    [
     "nar",
     "And under the floor, in the drains, something wet starts to climb."
    ],
    [
     "p2_keeper",
     "Nell. The crack."
    ],
    [
     "nar",
     "Nell is there before the woman finishes. Both palms flat on the crack. The light stops leaning. It goes still under her hands."
    ],
    [
     "nar",
     "Then the drain grates lift, and the rootspawn come up through them. Pale bulbs on root legs, glowing green, dozens of them, crawling up toward the leak like ants to jam. And behind them the eels, long and bright, pouring up out of the floor."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c145b2",
      "name": "The Overflow",
      "area": "pressin",
      "tier": 73,
      "mission": "protect",
      "style": "machine",
      "beams": 2,
      "switches": 3,
      "protect": "p2_keeper",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "rootspawn",
         18
        ],
        [
         "rooteel",
         6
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
         "rooteel",
         14
        ],
        [
         "rootspawn",
         14
        ]
       ]
      ],
      "tip": "The great pipe cracked and things are climbing out of the drains toward the leak. Nell is holding the crack. Keep them off her."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The bulbs split under {N}'s boots and the little ones run out of them, and he crushes those too. The eels he catches by the tail and swings into the training lamps. They burst against the hot glass and hang there, cooking."
    ],
    [
     "nar",
     "Ulla stands in front of Tansy's box with the black glass spear-head in her fist and stabs everything that gets near. She doesn't move her feet once. Like a seal hole."
    ],
    [
     "nar",
     "The last of them come up the drain all together. {N} stamps on the switch tile, and a training beam swings down the drain like a lid, and everything in the drain cooks at once."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Nell is still holding the crack."
    ],
    [
     "nar",
     "Her fingers are grey. Not the tips. All of them, past the knuckles, creeping up the backs of her hands like frost up a window. Her face is calm. Her eyes are on the crack. She isn't shaking."
    ],
    [
     "nar",
     "The woman is across the room, holding Tansy, who is crying in the quiet Keeper way."
    ],
    [
     "think",
     "She'll hold till it takes her. She'll hold till she's grey all over. I've seen it. I've seen exactly this."
    ],
    {
     "choice": [
      {
       "t": "Pull her hands off.",
       "note": "In the Keeper school you pulled Nell's hands off the cracked pipe. Her fingers stayed grey past the knuckles. She told you that you'd decided for her.",
       "steps": [
        [
         "nar",
         "{N} takes her by both wrists and pulls. It's like pulling a hand off a hot stove. The light jerks after her palms, and then lets go. Nell staggers back into him."
        ],
        [
         "nar",
         "She looks down at her grey hands. Then up at him. She isn't grateful. She's furious, in the quiet way."
        ],
        {
         "if": "p2_cart_take",
         "then": [
          [
           "p2_keeper",
           "You decided. Again. You keep doing that."
          ]
         ],
         "else": [
          [
           "p2_keeper",
           "You decided. I wasn't finished. It was still leaking."
          ]
         ]
        },
        [
         "me",
         "It was taking you."
        ],
        [
         "p2_keeper",
         "That's what it's for."
        ]
       ],
       "set": {
        "p2_nell_pulled": 1
       }
      },
      {
       "t": "Ask her to stop.",
       "note": "In the Keeper school you asked Nell to let go of the cracked pipe. She said not yet. The Mother came and took it from her.",
       "steps": [
        [
         "me",
         "Nell. Stop. Please. It's taking you."
        ],
        [
         "p2_keeper",
         "Not yet. It's still leaking."
        ],
        [
         "nar",
         "The grey climbs past her wrists. {N} has his hands up, ready to grab. He doesn't. He asked. She answered."
        ],
        [
         "nar",
         "Then the woman is there. She puts her own hand flat on the crack, over Nell's. The crack goes quiet under it at once, like a dog that's heard its owner. Her own fingers don't grey at all."
        ],
        [
         "p2_keeper",
         "Thank you, Nell. I have it now. Go and sit with Tansy."
        ],
        [
         "nar",
         "Nell goes. She holds her grey hands in her lap like two things she was given to look after."
        ]
       ],
       "set": {
        "p2_nell_asked": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 3800,
      "xp": 13400
     }
    },
    [
     "log",
     "Grey hoods came to my door at morning. They're Tithe's, not the Mother's. They answer to a Floor Captain. The corridor lamps answered to me."
    ],
    [
     "log",
     "The Keeper school. Children with their palms on white pipes, learning to hold. Pia would have stood at the front. The great pipe cracked, and Nell held it while we killed what came out of the drains. Her fingers are grey past the knuckles."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "The woman turns round at last. She looks at {N}. Properly. For a long time, the way you look at an old drawing of someone you used to know."
    ],
    [
     "nar",
     "Up close, her eyes aren't white. They're a very pale grey, like the sea on a still morning. Under them, her face is a face he's seen before. In Mom, when she's tired. In Pia, when she was thinking. In a woman made of gold light, standing in a wall, with her arms folded."
    ],
    [
     "p2_maud",
     "You have her chin. Hester's. And you stand like her, all your weight on one foot, as if you might have to run for the washing."
    ],
    [
     "me",
     "Who are you?"
    ],
    [
     "nar",
     "She smiles. Not the shop-bell smile. A real one, small and crooked and a bit sad."
    ],
    [
     "p2_maud",
     "I'm a Vey, love. Same as you. I'm Maud."
    ]
   ]
  },
  {
   "id": "c146",
   "act": 22,
   "title": "Maud",
   "blurb": "Tea in a white room, with someone who has been holding her breath for two hundred years.",
   "req": 100,
   "steps": [
    {
     "title": "Maud"
    },
    {
     "bg": "pressin"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Maud's rooms are at the top of the tallest tower, behind the lace-stone balcony. {N} expected something grand. It isn't."
    ],
    [
     "nar",
     "It's one white room. A bed. A table with two chairs. A window over the sea. And in the corner, of all things, a wash tub and a mangle, with clean sheets folded on top in a neat square pile."
    ],
    [
     "p2_maud",
     "I still do my own. Nobody here folds a sheet properly. They fold them like clerks. In thirds."
    ],
    [
     "nar",
     "Orrel came up the stairs with him. Maud looked at her white wrist at the door, and nodded, and let her in without a word. Now Orrel sits by the window with her hands in her lap, very straight, like a girl called up in front of the class."
    ],
    [
     "nar",
     "Maud makes tea. She does it with her bare hands, holding the pot until it steams. It's the best tea {N} has ever had. He's a bit annoyed about that."
    ],
    [
     "me",
     "Hester said they took a girl from Saltmere first. Her sister. Her paper said Keeper."
    ],
    [
     "p2_maud",
     "That's right. I was seventeen. Mother took in washing, and so did we. Hester was better at it. I was better at holding the line steady in the wind while she pegged."
    ],
    [
     "p2_maud",
     "Then the white ships came. They weighed every girl on the quay. Mine said Keeper, and the clerk smiled, and said one Keeper and your town's tithe is halved for ten years."
    ],
    [
     "me",
     "Nell said that. In the cart. Word for word."
    ],
    [
     "p2_maud",
     "They don't change the words. Why would they? The words work."
    ],
    [
     "nar",
     "She looks out of the window for a while. The sea down there is black, with the glowing lines under it, all running in toward the cliff."
    ],
    [
     "p2_maud",
     "The Press was small then. Twelve pipes. Twelve of us. I was good at it from the first day. Then, the next spring, I felt something go, far up north. Like a stitch pulled out of a hem. A whole town's worth of light, all at once."
    ],
    [
     "p2_maud",
     "That was Saltmere. The sea came up, and I felt it, and I was here. Holding the wrong thing."
    ],
    [
     "nar",
     "Nobody says anything. Orrel's hands have gone tight in her lap."
    ],
    [
     "p2_maud",
     "Is Hester still waiting? She always waited. For the washing to dry. For me to come back up from the shore."
    ],
    [
     "me",
     "She's in our wall. In the light. She stands with her arms folded."
    ],
    [
     "nar",
     "Maud puts her cup down. She laughs, once, and then her face does something else, and she puts her grey fingers over her mouth until it stops."
    ],
    [
     "p2_maud",
     "Arms folded. Yes. That's her. That's exactly her."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "When she's steady again, she turns her cup round and round on the table."
    ],
    [
     "p2_maud",
     "Your town still pays me, you know. A thread. Out of a crack under the harbour wall. Twice a minute, with a little hiccup on the second one. I've felt it every day for a very long time. I know it like a heartbeat."
    ],
    [
     "me",
     "Hanne's been measuring that for eleven years."
    ],
    [
     "p2_maud",
     "Then she knows it like a heartbeat too. Tell her I said so."
    ],
    [
     "nar",
     "Then she looks at {N} straight, and her voice goes quieter."
    ],
    [
     "p2_maud",
     "We were meant to have her. Your sister. The paper came in. Keeper, Saltgate. P. Vey. I saw the name, and I thought, another Vey. Coming home. I had a bed made up."
    ],
    [
     "nar",
     "{N}'s throat shuts. He has to wait until it opens again."
    ],
    [
     "me",
     "She's dead. They came to collect her, and the street said no. They tore the sluice open, and the sea came up Canal Street, and she stood on the step and held it. Until the last door was empty. Then she didn't stop."
    ],
    [
     "me",
     "She told me to go and kill the thing that did it. She said she was holding the sea, not my hand. That was the last thing."
    ],
    [
     "nar",
     "Maud doesn't say sorry. She sits with it. She sits with it long enough that {N} starts to think she isn't going to say anything at all."
    ],
    [
     "p2_maud",
     "Then she was a Keeper. A real one. Not because a plate said so. Because she held something for people who'd never asked her to, until it was done."
    ],
    [
     "me",
     "She was my sister."
    ],
    [
     "p2_maud",
     "Yes. Both, love. She was both."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Maud turns to Orrel at last."
    ],
    [
     "p2_maud",
     "Reserve. The white winter. You were the angry one. They wrote that down, you know. Quick, strange, angry. They were very pleased with angry."
    ],
    [
     "a9_orrel",
     "I read it."
    ],
    [
     "p2_maud",
     "You've come home. Your place was kept. You'd be good here. You'd be better at it than any of them."
    ],
    [
     "nar",
     "Orrel doesn't answer. She looks at the white walls, and the folded sheets, and the steam off the teapot, the way a cold person looks at a fire."
    ],
    [
     "nar",
     "Somewhere below, a bell rings. One low note. Maud stands up at once and smooths her robe."
    ],
    [
     "p2_maud",
     "That's me. The heart needs holding. Wend will walk you back. Stay on the bridges, love. The Floor Captain isn't one of mine."
    ],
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
     "The bridge between the towers is open to the wind. White stone, lace rails, and a long, long drop on either side down to the black bay. Seren meets them halfway across. She's been looking for them."
    ],
    [
     "nar",
     "At the far end, on the next tower's balcony, a man is watching. Tall. Grey hood down. Three white hooks on his belt and a brass key on a chain round his neck. He doesn't wave. He just lifts one gloved hand, very slightly, like a man signalling a waiter."
    ],
    [
     "nar",
     "The lamps on both towers swing round on their mounts."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c146b1",
      "name": "The Bridge",
      "area": "pressout",
      "tier": 73,
      "mission": "clear",
      "style": "machine",
      "beams": 3,
      "switches": 2,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         18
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
         12
        ],
        [
         "ledgerling",
         6
        ]
       ],
       [
        [
         "pruner",
         16
        ],
        [
         "whitemarine",
         8
        ]
       ]
      ],
      "tip": "The Floor Captain's men on the open bridge, with tower lamps sweeping it. Use the switches. Watch the edges."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "On a bridge there's only one way to send people. {N} sends them. Grey hoods go over the lace rails one after another, into the wind, and the wind takes them out wide before they fall."
    ],
    [
     "nar",
     "A marine gets a tower beam full in the chest and stands there smoking for a second, and then goes over the rail like a dropped bell. Seren cuts the legs out from under two more, and they slide off the stone on their own blood."
    ],
    [
     "nar",
     "When it's done, the man with the brass key has gone from the far balcony. {N} never saw him leave."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "One of the marines hit the rail so hard he cracked the white pipe that runs under it. Light is leaking out of the joint, leaning, trying to get away into the sky."
    ],
    [
     "nar",
     "Orrel puts her hands on it."
    ],
    [
     "nar",
     "Before anyone can stop her. Both palms, flat, the way Maud showed the children. The light goes still under them. And Orrel's face changes. It goes soft and quiet and young, like a girl lying in white sheets with warm milk inside her."
    ],
    [
     "nar",
     "Her fingertips go grey. Then her fingers."
    ],
    [
     "me",
     "Orrel."
    ],
    [
     "nar",
     "She doesn't hear. Or she does, and doesn't care. The grey reaches her knuckles."
    ],
    [
     "nar",
     "{N} grabs her arm. Hard. Above the elbow, the way he did at the Low Gate. He pulls her off the pipe so hard she stumbles into him."
    ],
    [
     "me",
     "You said hold on to your arm. So I'm holding it."
    ],
    [
     "nar",
     "Orrel stares at her grey fingers. Her breath is coming fast. Then she looks at him, and she's sixty-six again, and furious, and alive."
    ],
    [
     "a9_orrel",
     "...So you are. Good boy. Don't let go again until we're out."
    ],
    {
     "gain": {
      "gold": 3840,
      "xp": 13520
     }
    },
    [
     "log",
     "Maud Vey. Hester's sister. Taken from Saltmere at seventeen, the year before it drowned. She felt it go from here, holding the wrong thing. She does her own washing. She folds in halves, not thirds."
    ],
    [
     "log",
     "She knew about Pia. They had a bed made up for her. I told her how Pia died. She said then Pia was a Keeper. A real one. Orrel put her hands on a pipe and went grey to the knuckles, smiling. I pulled her off."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Maud comes to {N}'s room late. Her hands are greyer than before. She doesn't sit down. She goes to his little window and pulls the curtain all the way back."
    ],
    [
     "p2_maud",
     "Come and look, love."
    ],
    [
     "nar",
     "Down there, under the black water, the glowing lines run in from every side. {N} has seen them before. But from up here, he can see the whole of it. The lines aren't still. They're swelling. Slowly. Pushing up against the dark like roots under a pavement."
    ],
    [
     "p2_maud",
     "In Kell they sing about it. I've heard it, through the pipes. Once in an age the Root flowers, and the flower is the sea."
    ],
    [
     "me",
     "And only the counters in their white boats lived."
    ],
    [
     "p2_maud",
     "That's right. They were the only ones counting, so they were the only ones ready. And they built this, so it would never happen again."
    ],
    [
     "nar",
     "She lays her grey hand flat on the glass, over the swelling lines."
    ],
    [
     "p2_maud",
     "You think we're stealing. We are. I won't pretend. But this is what we're stealing it from."
    ],
    [
     "p2_maud",
     "Without us, the Flower."
    ]
   ]
  },
  {
   "id": "c147",
   "act": 22,
   "title": "Keeper's Choice",
   "blurb": "The Mother shows {N} what the Press is for. Then she asks him for one thing.",
   "req": 100,
   "steps": [
    {
     "title": "Keeper's Choice"
    },
    {
     "bg": "pressin"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "In the morning Maud takes {N} down to the heart."
    ],
    [
     "nar",
     "Seren comes, because nobody can stop her. Ulla comes, because she's finished school for the day and says so. Orrel stays in her room with the door shut. She hasn't come out since the bridge."
    ],
    [
     "nar",
     "They go down a long spiral stair, into the cliff, past the counting floors, past where the stair should end. The humming gets louder. {N} feels it in his teeth. His spark is pulling so hard now he has to hold it with both hands, like a rope with a dog on the end."
    ],
    [
     "nar",
     "Then the stair opens out, and he forgets about his hands."
    ],
    [
     "nar",
     "It's a round room as big as a harbour. Every one of the great pipes comes in through the walls, all ninety of them, high up, bending down toward the middle like the spokes of a wheel. In the middle there's a well. A round pit full of light, so bright it doesn't look like light at all. It looks like the sea on a hot day, if the sea were made of noon."
    ],
    [
     "nar",
     "And over the well, the arms. Huge white arms on iron tracks, a dozen of them, each one as big as a ship's mast. They come down into the light, slowly, all together, and press. Then they lift. Then they press again."
    ],
    [
     "p2_ulla",
     "That's the breathing. From the cliff top. It's this."
    ],
    [
     "p2_maud",
     "In, and in, and in. Never out. That's the job."
    ],
    [
     "p2_ulla",
     "At school they say it's the Press saying its prayers. I said machines don't pray. I had to stand facing the wall."
    ],
    [
     "me",
     "How long?"
    ],
    [
     "p2_ulla",
     "Till the bread. I could've done all night. Seal holes."
    ],
    [
     "nar",
     "A ring of Keepers stands round the lip of the well with their palms on a low white rail. Old ones. Older than any {N} has seen. One of them is so grey he looks like a statue someone forgot to finish."
    ],
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "p2_maud",
     "Under the well, the Root comes up out of the sea floor. All the southern roads of it, knotted together. It wants to grow, love. It always has. We press it down. Gently. Every day. So it can't."
    ],
    [
     "me",
     "I healed the Deep. Two years ago. At home."
    ],
    [
     "p2_maud",
     "I know. I felt it, down here. Like somebody opening a door in a house in winter. Everything in the house leans toward it."
    ],
    [
     "p2_maud",
     "It's been pushing ever since. Harder every month. We've had to take more. From Kell. From the shores. From the babies of Hush. I'm not proud of any of it. I'm only telling you what it costs."
    ],
    [
     "think",
     "Brannoch said the cold was my fault too. Seren said every shore. Now this. I opened one door, and the whole world leaned."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Above them, one of the great arms stops lifting."
    ],
    [
     "nar",
     "It hangs there, half up, groaning. There's a little iron cage bolted to its elbow, with levers in it. A man is in the cage. Grey hood down. Three hooks on his belt. A brass key on a chain round his neck, and the key is in a lock."
    ],
    [
     "p2_pruner",
     "The Mother is sentimental. Unfortunately, Tithe is not. Tithe asks for the Door, delivered or ended. I prefer ended. It's less paperwork."
    ],
    [
     "nar",
     "He turns the key. The arm comes off its track with a scream of iron, and swings out over the floor, pistons hissing, light-pipes along its back blazing white. It comes down where {N} was standing a second ago. The white floor cracks like a plate."
    ],
    [
     "p2_maud",
     "Wend, the children's rail. Everyone back."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c147b1",
      "name": "The Press Arm",
      "area": "pressin",
      "tier": 74,
      "mission": "boss",
      "style": "machine",
      "beams": 3,
      "switches": 3,
      "boss": "a22_pressarm",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "pruner",
         14
        ],
        [
         "ledgerling",
         8
        ]
       ]
      ],
      "tip": "Boss! A great arm of the Press, torn off its track. It slams and sweeps. Shut the beams off with the switches and break it."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} goes up the arm the way he went up the White Hook's chain. Up the pistons, hand over hand, while it swings him over the well and back."
    ],
    [
     "nar",
     "He doesn't go for the cage. He goes for the light-pipes along its back. He puts his fist through the first one, and the second, and the third. White light sprays out of them like steam out of a kettle. The arm shudders. Its pistons lock. It starts to fold, at the elbow, slowly. Where the cage is."
    ],
    [
     "nar",
     "The Floor Captain sees it coming. He's pulling at the key. The key won't come out."
    ],
    [
     "nar",
     "The arm folds the rest of the way. The cage goes flat between the elbow and the shoulder with a sound like a cart running over a tin bucket. Then the whole arm comes down off the wall and hits the floor, and lies there, and something dark runs out of the folded cage, slow, along the cracks in the white tiles."
    ],
    [
     "nar",
     "Seren walks over and looks into the wreck. Then she turns away."
    ],
    [
     "a10_seren",
     "He'll be doing less paperwork now."
    ],
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Maud hasn't moved from the rail. She has her hands on it, the old way, and she's looking at {N}. Not at the wreck. At him."
    ],
    [
     "p2_maud",
     "You're going to open it."
    ],
    [
     "me",
     "I didn't say that."
    ],
    [
     "p2_maud",
     "You don't have to, love. I can feel you leaning. Like a plant in a window. Your Oke asked you to look, and ask, and choose. Your angry girl with the sword wants it smashed. And you're a Door. Doors open. That's not a fault. It's just what you are."
    ],
    [
     "nar",
     "She takes his hand off the rail and holds it in both of hers. Her hands are cold, and grey to the wrist now, and very gentle."
    ],
    [
     "p2_maud",
     "So I'm only asking one thing. When you do it, don't just open it. Ask first. Ask the sea."
    ],
    [
     "me",
     "How do you ask the sea anything?"
    ],
    [
     "p2_maud",
     "The same way you ask anyone. You stop talking. You put your hand in, and you wait. And you listen to what comes back, even if you don't like it. Especially then."
    ],
    [
     "think",
     "It's what I do. It's the one thing I'm good at. Asking. Oke said asking's easy, and it's the next bit that's hard."
    ],
    {
     "choice": [
      {
       "t": "\"I promise. I'll ask first.\"",
       "note": "At the heart of the Press, Maud begged you to ask the sea before you opened anything. You promised. She held your hand until it stopped shaking.",
       "steps": [
        [
         "me",
         "I promise. Whatever I do, I'll ask first. I'll wait for an answer."
        ],
        [
         "nar",
         "Maud closes her eyes. She holds his hand a bit tighter, and doesn't let go, until {N} notices that it was his hand that was shaking, not hers."
        ],
        [
         "p2_maud",
         "Thank you. Nobody has ever promised me anything here. They only ever promised things about me."
        ]
       ],
       "set": {
        "p2_promise": 1
       }
      },
      {
       "t": "\"I can't promise. Not with kids on the pipes.\"",
       "note": "At the heart of the Press, Maud begged you to ask the sea before you opened anything. You wouldn't promise. Not while children were burning on the pipes.",
       "steps": [
        [
         "me",
         "I can't promise that. Not while kids are standing at these rails going grey. If it comes to it, I won't stop and wait while Tansy burns."
        ],
        [
         "nar",
         "Maud lets go of his hand. She doesn't argue. She looks at him the way Mom looked at Dad, once, when he said he was going back out in the storm."
        ],
        [
         "p2_maud",
         "No. You wouldn't. Neither would I, at your age. That's how I ended up down here."
        ]
       ],
       "set": {
        "p2_promise_no": 1
       }
      }
     ]
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Then she takes something out of her robe and puts it in his hands."
    ],
    [
     "nar",
     "It's a little book. Old. Very old. Bound in cloth that was blue once, soft as a dishrag at the corners. He opens it. The first page is a list in faded brown handwriting."
    ],
    [
     "nar",
     "Thursday. The Pellows. Six sheets, two shirts, one tablecloth with a burn on it."
    ],
    [
     "p2_maud",
     "Hester's washing book. From Saltmere. I took it with me in the white ship. It was the only thing of home I had."
    ],
    [
     "nar",
     "Between the washing lines, in smaller, neater writing, in a different ink, there are other lines. Hundreds of them. All the way through."
    ],
    [
     "nar",
     "Don't grip. Hold it like a sleeping baby's hand. If it fights you, you're fighting it first. Breathe out when it pushes. Never hold anything alone that two can hold."
    ],
    [
     "p2_maud",
     "How to hold. Everything I know. It took me two hundred years to write, and it isn't much, and most of it's wrong. Doors can't hold. Everybody knows that."
    ],
    [
     "p2_maud",
     "But everybody used to know Saltmere was safe, too."
    ],
    {
     "gain": {
      "gold": 3880,
      "xp": 13640
     }
    },
    [
     "log",
     "The heart of the Press. Ninety pipes into one well of light, and great white arms pressing the Root down into the sea floor. It's been pushing harder since I healed the Deep. Like a door opened in winter. Everything leans."
    ],
    [
     "log",
     "The Floor Captain turned a press arm on me. It folded up on his cage. Maud asked me to ask the sea before I open anything. She gave me Hester's washing book, with her holding written between the lines."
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
     "That night, {N} sits on his white bed and reads the washing book by his own small light. Six sheets. Don't grip. Two shirts. Breathe out when it pushes."
    ],
    [
     "nar",
     "He doesn't hear the door. He only feels the air change."
    ],
    [
     "nar",
     "Mercer is standing in the doorway."
    ],
    [
     "nar",
     "Same white gloves. Same cropped grey hair. He's taken his long grey coat off, and folded it, and it hangs over his arm, the way it did on the harbour steps a lifetime ago. The pale hooked sword is at his hip."
    ],
    [
     "p2_mercer",
     "Tithe heard the Mother let a Door in. They sent me to bring it home, or close it."
    ],
    [
     "p2_mercer",
     "I said I would know when. Mr Vey. Are you at your best?"
    ]
   ]
  },
  {
   "id": "c148",
   "act": 22,
   "title": "Mercer's Floor",
   "blurb": "Third time. No weights, no snow, no rules. Just a white floor and a man who never wastes a move.",
   "req": 100,
   "steps": [
    {
     "title": "Mercer's Floor"
    },
    {
     "bg": "pressin"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_mercer"
    },
    [
     "nar",
     "{N} closes the washing book and puts it inside his coat, next to his heart."
    ],
    [
     "me",
     "I don't know. Probably not. I don't think anybody's ever at their best when you ask them."
    ],
    [
     "p2_mercer",
     "That's the first honest answer I've had from anyone in this city."
    ],
    [
     "nar",
     "Mercer doesn't come into the room. He stays in the doorway, coat over his arm, like a guest who hasn't been asked to sit."
    ],
    [
     "p2_mercer",
     "There's a floor under the heart where nobody holds anything. A sorting floor. Empty, at night. No hoods. Your friends may watch. If you win, I go back to Tithe and tell them what I saw. If I win, you come with me, and the Mother keeps her Press."
    ],
    [
     "me",
     "And if I say no?"
    ],
    [
     "p2_mercer",
     "Then the Floor Captain's replacement comes tomorrow, with forty hooks, and nobody asks you anything at all."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren is in the corridor behind Mercer. She has been for a while. Her sword is out, low, by her leg."
    ],
    [
     "a10_seren",
     "His hoods gave me this. At Gull Point. He stood on the beach and watched them do it."
    ],
    [
     "p2_mercer",
     "I remember. You held the stair alone for an hour. You were very good. You still are."
    ],
    [
     "a10_seren",
     "Don't."
    ],
    [
     "p2_mercer",
     "It wasn't a kindness. I don't do those. It's a measurement."
    ],
    [
     "nar",
     "{N} stands up."
    ],
    [
     "me",
     "I'll come."
    ],
    [
     "nar",
     "They go down the spiral stair together. Mercer in front, coat over his arm. {N} behind him. Seren behind {N}, close enough that he can hear her breathing through her teeth."
    ],
    [
     "nar",
     "Nobody would ever believe this, {N} thinks. Three people who want to kill each other, walking downstairs in a line like a family going to church."
    ],
    [
     "p2_mercer",
     "You've been reading."
    ],
    [
     "me",
     "How do you know?"
    ],
    [
     "p2_mercer",
     "Ink on your thumb. And you stopped holding your breath on the stairs. You used to hold it on every stair at Kell. What is it?"
    ],
    [
     "me",
     "Washing lists. Six sheets, two shirts. It was my great-great-something aunt's. My other great-great-something aunt wrote in it."
    ],
    [
     "nar",
     "Mercer is quiet for a whole turn of the stair."
    ],
    [
     "p2_mercer",
     "The library on Tithe has four million books in it. Not one of them is a list of somebody's washing. I've only just thought about that. I'm not sure what it means."
    ],
    [
     "a10_seren",
     "It means you lot never did your own."
    ],
    [
     "nar",
     "Mercer actually stops on the step. Then he goes on down."
    ],
    [
     "p2_mercer",
     "...That's fair."
    ],
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "p2_mercer"
    },
    [
     "nar",
     "The sorting floor is a great square room under the heart. Bare white tiles. Lamps on mounts round every wall. Long iron chutes come down from the ceiling, where light was once poured from one pipe into another. The humming from the heart above comes down through the stone like a held note."
    ],
    [
     "nar",
     "There are already people on the floor. Marines. Twenty of them, in white plate, standing in two neat lines. They weren't invited."
    ],
    [
     "p2_mercer",
     "I asked for an empty floor."
    ],
    [
     "nar",
     "The marine at the front gives a small polite bow."
    ],
    [
     "p2_pruner",
     "Tithe sent us as well, sir. In case you lost. Unfortunately, Tithe would prefer you didn't take the chance."
    ],
    [
     "nar",
     "Mercer looks at him for a long moment. Then he puts his folded coat down on the floor, neatly, and steps over it."
    ],
    [
     "p2_mercer",
     "I said empty."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c148b1",
      "name": "The Sorting Floor",
      "area": "pressin",
      "tier": 74,
      "mission": "clear",
      "style": "machine",
      "beams": 3,
      "switches": 3,
      "ally": "a10_seren",
      "waves": [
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
         12
        ],
        [
         "ledgerling",
         10
        ]
       ],
       [
        [
         "whitemarine",
         16
        ],
        [
         "pruner",
         8
        ]
       ]
      ],
      "tip": "Tithe's marines on the sorting floor. The wall lamps sweep the tiles. Switch the beams onto the white plate."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It's the strangest fight {N} has ever been in. He's on one side of the floor and Mercer is on the other, and neither of them looks at the other once."
    ],
    [
     "nar",
     "The marines go into the beams in pairs, and their plate goes red, and then white, and then they're inside it. One of them comes at {N} with a hook, and Seren takes his arm off at the shoulder, and he walks three steps after it before he falls."
    ],
    [
     "nar",
     "Mercer is quick and quiet and doesn't waste anything. The marines go down round him like wheat. The last one he kills with the flat of his sword's hook, round the back of the neck, one short pull. Then he wipes the blade on the man's cloak and puts it away."
    ],
    {
     "L": "me",
     "R": "p2_mercer"
    },
    [
     "nar",
     "Then it's just the three of them, and the bodies, and the lamps."
    ],
    [
     "nar",
     "Seren steps back to the wall. She doesn't sheath her sword."
    ],
    [
     "nar",
     "Mercer takes his place on the far side of the floor. He doesn't draw yet. He's looking at {N}'s left hand. {N} is holding it closed, against his chest. Still. Not tight. Like a bird."
    ],
    [
     "p2_mercer",
     "What's in your hand, Mr Vey?"
    ],
    [
     "me",
     "Something I'm holding. I'm going to hold it the whole time."
    ],
    [
     "nar",
     "For a second, very small, something moves at the corner of Mercer's mouth."
    ],
    [
     "p2_mercer",
     "Begin."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c148b2",
      "name": "Mercer",
      "area": "pressin",
      "tier": 74,
      "mission": "duel",
      "style": "machine",
      "beams": 2,
      "switches": 2,
      "boss": "a22_mercer",
      "tip": "The third duel. Mercer never wastes a move. The lamps sweep for both of you. Stay out of the beams and wait for his gaps."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "He fights one-handed. The whole time. His left fist stays shut on the spark against his chest, and it doesn't leak and it doesn't lean."
    ],
    [
     "nar",
     "It's slow at first. It's awful. Mercer cuts him three times before he's found his feet. But the washing book is in his head, between the sheets and the shirts. If it fights you, you're fighting it first. Breathe out when it pushes."
    ],
    [
     "nar",
     "So when Mercer pushes, {N} breathes out. He stops fighting the sword. He watches the man."
    ],
    [
     "nar",
     "And there it is. Not a gap. Mercer doesn't leave gaps. A habit. Before the long cut, the white glove turns over on the hilt, a tiny bit, every time."
    ],
    [
     "nar",
     "The next time it turns, {N} is already inside the cut. He catches the hook of the pale sword on his own forearm, lets it bite, and puts his right fist into Mercer's chest with everything behind it."
    ],
    [
     "nar",
     "Mercer goes back across the tiles. The sword goes the other way. He lands hard on his back, on his own folded coat, and doesn't get up."
    ],
    [
     "nar",
     "{N} stands over him. His left fist is still shut. The spark in it hasn't moved."
    ],
    [
     "p2_mercer",
     "...There it is."
    ],
    [
     "nar",
     "Mercer is breathing in short, careful pulls. There's blood on his teeth. He looks up at the shut fist, not at {N}'s face."
    ],
    [
     "p2_mercer",
     "You held it. Through all that. That's what we came to Saltgate to see. You'd never have shown us there."
    ],
    [
     "nar",
     "The pale sword lies by {N}'s boot. It would take one stroke."
    ],
    [
     "a10_seren",
     "Do it, Vey. He's Tithe's best. He'll be back. He always comes back."
    ],
    [
     "think",
     "He let me go in the snow. He could have taken me home to Tithe like a parcel, and he didn't. He said Pia's death was wrong. He watched them cut Seren's face."
    ],
    {
     "choice": [
      {
       "t": "Spare him.",
       "note": "On the sorting floor you beat Mercer and spared him. He lived to walk out of the Press. Seren didn't speak to you for the rest of the night.",
       "steps": [
        [
         "me",
         "No. Get up, Mercer. Go home and tell them what you saw."
        ],
        [
         "nar",
         "Mercer gets up. It takes him a long time. He picks up his coat, and looks at the blood on it, and folds it anyway. He leaves the sword where it is."
        ],
        [
         "p2_mercer",
         "I don't have a home, Mr Vey. I have Tithe. It isn't the same. I used to think it was."
        ],
        [
         "p2_mercer",
         "Keep the sword. I'll want it back. Not soon."
        ],
        [
         "nar",
         "He walks out between the dead marines, slow, one hand flat on his ribs. At the door he stops, and doesn't turn round."
        ],
        [
         "p2_mercer",
         "Thank you. I don't say that."
        ],
        [
         "nar",
         "Seren slams her sword back into its sheath so hard the hilt cracks against the guard. She walks out the other door. She doesn't look at {N}."
        ]
       ],
       "set": {
        "p2_mercer_spare": 1
       }
      },
      {
       "t": "Finish it.",
       "note": "On the sorting floor you beat Mercer and killed him with his own sword. Seren watched. Neither of you said anything.",
       "steps": [
        [
         "nar",
         "{N} picks up the pale sword. It's heavier than it looks, and perfectly balanced, and cold all the way through."
        ],
        [
         "nar",
         "Mercer watches him lift it. He doesn't put up his hands. He doesn't ask for anything."
        ],
        [
         "p2_mercer",
         "Clean, please."
        ],
        [
         "nar",
         "It isn't clean. {N} has never used a sword. He drives it down through Mercer's chest, into the white floor, to the hilt, and it takes everything he has, and it isn't quick."
        ],
        [
         "nar",
         "Mercer's gloved hands close on the blade, once. Then they open. His blood runs out along the joins between the tiles, in straight red lines, like ruled paper. A lamp beam sweeps over him and away, and he doesn't move when it passes."
        ],
        [
         "nar",
         "Seren comes and stands beside {N}. She looks down for a long time."
        ],
        [
         "a10_seren",
         "Good."
        ],
        [
         "nar",
         "She doesn't sound like she means it. Neither of them says anything else."
        ]
       ],
       "set": {
        "p2_mercer_dead": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 3920,
      "xp": 13760
     }
    },
    [
     "log",
     "Mercer came to the Press for me. The third time. Tithe sent marines too, in case he lost. He killed them himself, because he'd asked for an empty floor."
    ],
    [
     "log",
     "I fought him one-handed, holding my spark still the whole time, the way he held his weight on the harbour steps. Breathe out when it pushes. I beat him. Then I decided what to do with him."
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
     "The lamps on the walls have stopped sweeping. They hang still on their mounts, pointing at nothing. The sorting floor is very quiet."
    ],
    [
     "nar",
     "Then the floor moves."
    ],
    [
     "nar",
     "Not a crack. Not a shiver. The whole room lifts, a finger's width, like a held breath, and drops back. The iron chutes swing on their chains. Dust comes down from the ceiling in long white threads."
    ],
    [
     "nar",
     "Above them, in the heart, the humming changes. The great slow note that never stopped, not once since they came in by the Low Gate, catches. Like a man who's tripped on a stair."
    ],
    [
     "nar",
     "Then it starts again. Higher. Faster."
    ],
    [
     "nar",
     "Somewhere very far below, something enormous has pushed up. And for the first time in two hundred years, the Press has given a little."
    ]
   ]
  },
  {
   "id": "c149",
   "act": 22,
   "title": "Opening",
   "blurb": "Somebody has to decide what the Press is for. For once, it is not a clerk.",
   "req": 100,
   "steps": [
    {
     "title": "Opening"
    },
    {
     "bg": "pressin"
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
     "The bells start before {N} is back up the stair. Not the sweet run of notes from the night on the cliff. One note. The same one, over and over, from every tower at once, like a dropped pan that won't stop ringing."
    ],
    [
     "nar",
     "Ulla meets him at the top. She's lost her hood. Her hair is wild. She has the spear-head out of her sleeve, bare in her fist."
    ],
    [
     "p2_ulla",
     "They're taking the school down to the big rail. All of us. They took Tansy off her box and carried her. She's six. She's SIX."
    ],
    [
     "nar",
     "Behind Ulla, Wend is coming along the corridor. His face is grey. Not his hands. His face."
    ],
    [
     "p2_keeper",
     "The Mother says all hands. Every Keeper to the heart. The children too. I'm sorry, Mr Vey. It's pushing harder than it ever has. She says there's no other way."
    ],
    {
     "bg": "pressin"
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "The heart is shaking."
    ],
    [
     "nar",
     "The well of light heaves like a pot about to boil over. The great arms come down on it faster now, in, and in, and in, and every time they press, the whole room groans. Light sprays up between them in hot white sheets."
    ],
    [
     "nar",
     "The old Keepers are at the rail where they were this morning. There are twice as many now. And along the low rail on the other side, in a line, the children. Palms flat. Shaved heads bowed. Dobb. Mira. Ivy. Nell at the front. Tansy at the end, on her tiptoes, with no box, reaching up."
    ],
    [
     "nar",
     "Already, their fingers are going grey."
    ],
    [
     "nar",
     "Maud stands at the very edge of the well with both arms round the biggest pipe, like she's hugging a tree in a gale. She's grey to the elbows. She looks at {N} across the light."
    ],
    [
     "p2_maud",
     "One school, love. Or every shore. I'm sorry. I've been sorry for two hundred years. It's never once made any difference."
    ],
    [
     "me",
     "Not them."
    ],
    [
     "nar",
     "He goes for the heart. And the room comes to stop him. Clerks with long hooks. The last of Tithe's marines. And out of the chutes and the shelves and the walls, paper and brass, folding itself into legs."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c149b1",
      "name": "The Heart",
      "area": "pressin",
      "tier": 75,
      "mission": "clear",
      "style": "machine",
      "beams": 3,
      "switches": 3,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "ledgerling",
         10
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
       ],
       [
        [
         "ledgerling",
         18
        ],
        [
         "whitemarine",
         8
        ],
        [
         "pruner",
         8
        ]
       ]
      ],
      "tip": "The heart is shaking and the children are on the rail. Fight your way to the well. Turn the beams onto anything in your way."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The hooks come at him, and he walks into them, and through. Grey hoods go into the well. The light takes them before they hit it. There's a flash, each time, and nothing comes back up."
    ],
    [
     "nar",
     "The marines he puts under the falling arms. The great white arms don't stop for anything. They come down, and press, and lift, and what's left of the marines lifts with them, flat, and then drops off in pieces."
    ],
    [
     "nar",
     "The paper things burn on the hot rail. The children don't even look round. They're holding. That's all they know how to do."
    ],
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Then there's nothing between {N} and the edge of the well."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "nar",
       "He kneels at the edge. The light is roaring up out of it, so hot his eyebrows crackle. Tansy is going grey to the wrist, twenty steps away. Every part of him is screaming to open it. Now. All at once."
      ],
      [
       "think",
       "I promised. Ask first."
      ],
      [
       "nar",
       "So he puts one hand down into the light, flat, palm open. And he stops talking. Even in his head."
      ],
      [
       "nar",
       "He waits."
      ],
      [
       "nar",
       "At first, nothing. Just heat, and noise, and the arms coming down. Then, very far below, something turns toward him. Something so big that he can't feel the edges of it. Slow. Old. Like a whale turning under a little boat, to look at the hand in the water."
      ],
      [
       "nar",
       "It doesn't speak. It isn't angry. It's tired. And it's afraid. He can feel that, the way you feel it in a dog that has been hit. It's been pushed down for so long that it doesn't know how to come up slowly any more."
      ],
      [
       "me",
       "I'm going to let you up. I'm sorry it took so long. Please. Please come up slowly."
      ],
      [
       "nar",
       "The thing under the sea holds still. For a moment, it holds its breath. Then it lets it out, long and soft, the way Maud's washing book says. Not a yes. Not a no. Just a breath out, a little slower than before."
      ],
      [
       "think",
       "That's all I get. That'll have to do."
      ]
     ],
     "else": [
      [
       "nar",
       "There's no time to kneel. No time to wait. Tansy is grey to the wrist. Nell is grey to the elbow. Every second he stands here, it climbs."
      ],
      [
       "think",
       "I'm sorry, Maud. I can't stop and listen to the sea while they burn."
      ]
     ]
    },
    [
     "nar",
     "He puts both hands into the heart of the Press, and opens."
    ],
    [
     "nar",
     "Everything. All of it. The way he did in the Deep. The way he did on the White Hook's boiler. He doesn't push. He just stops keeping anything shut."
    ],
    [
     "nar",
     "The light goes."
    ],
    [
     "nar",
     "It goes out of the well like water out of a bath when you pull the plug. Down every one of the ninety pipes at once, roaring, away from the cliff, back the way it came. The great white arms come down onto nothing. They hit the empty well with a boom like a ship's gun, and stop, and don't lift again."
    ],
    [
     "nar",
     "And all round the rail, the Keepers stagger. There's nothing left to hold, and every one of them sways, the way the Keepers on the white road swayed, just before the grey took them."
    ],
    [
     "nar",
     "Maud lets go of the pipe and turns round."
    ],
    [
     "p2_maud",
     "Let go. All of you. Gently. I've got you."
    ],
    [
     "nar",
     "She holds out her arms, toward the rail, toward all of them, the children and the old ones, the way you'd hold out your arms to catch a lot of washing coming off a line in a wind. And {N} feels it. Every bit of weight they were holding goes into her. All at once. For one long second, Maud is holding every Keeper in the Press."
    ],
    [
     "nar",
     "Then, slowly, so slowly, she sets it down."
    ],
    [
     "nar",
     "The children let go of the rail and sit down hard on the white floor, grey-handed, blinking. Alive. All of them. Tansy is crying out loud, the way children cry anywhere else. Nell has her arms round her."
    ],
    [
     "nar",
     "Maud is grey to the shoulders now. She looks at her own arms, and then at {N}, and nods. Once. Just once."
    ],
    {
     "bg": "hush"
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
     "The Lift goes down the cliff with the four of them in it. Orrel came out of her room for this. She stands in the corner with her leather cuff buckled back on, all four buckles. Nobody stops the Lift. When the doors open at the bottom, {N} steps out into Hush."
    ],
    [
     "nar",
     "Into light."
    ],
    [
     "nar",
     "Gold light. Warm. Coming up out of the sea from every glowing line at once, pouring back across the bay, across the black sand, up the rocks, into the cave mouths. Like a summer evening at home, when the sun is low and everything goes the colour of honey."
    ],
    [
     "nar",
     "The Unlit are coming out of the caves. Slowly. Hands over their eyes. Then, one at a time, they lower their hands, and look."
    ],
    [
     "nar",
     "At the rocks. At the sea. At each other."
    ],
    [
     "nar",
     "A man stands on the sand with his wife's face in both his hands, staring at it like he's trying to learn it. Two children are pointing at their own shadows and jumping, to see if the shadows jump too. The old man who taught {N} hand-talk is sitting on a rock looking at his own feet, wiggling his toes, and laughing with his whole body."
    ],
    [
     "nar",
     "Then something small hits {N} in the legs at full speed."
    ],
    [
     "nar",
     "Fen. And Biscuit, right behind him. Fen grabs {N}'s hand and turns it over and holds his own hand next to it, palm up. In the middle of Fen's palm there's a little gold light. His own. The size of a pea. And it isn't leaning anywhere. It just sits there, warm, like it lives there now."
    ],
    [
     "p2_fen",
     "[signs] Mine. Mine. It stays. You brought it."
    ],
    [
     "nar",
     "Fen laughs out loud. Biscuit barks, and nobody hushes her."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Oke is sitting on the black sand by the water. She isn't signing. She's crying. Not the quiet way. The loud way, with her whole face, the way people cry everywhere else in the world."
    ],
    [
     "nar",
     "She's looking at her hands. Turning them over, slowly, front and back, like she's never been allowed to see them before. And she hasn't."
    ],
    [
     "nar",
     "Dad comes down the beach on his cane, with Teo beside him. He stops next to {N}. He takes a match out of his coat, and strikes it, and holds it up."
    ],
    [
     "nar",
     "The flame stands up straight. It doesn't lean. It doesn't go anywhere. It just burns."
    ],
    [
     "nar",
     "Then an Unlit girl of about four comes up, looks at it very seriously, and blows it out. And the whole beach laughs. Out loud. Hundreds of voices."
    ],
    [
     "teo",
     "Babies. I asked to hold three. Counted. All three warm hands."
    ],
    [
     "nar",
     "Then somebody starts to hum. Low. Then somebody else. Then the whole beach, humming, no words, two hundred people and more, so the babies will know where everyone is."
    ],
    {
     "gain": {
      "gold": 3960,
      "xp": 14000
     }
    },
    [
     "log",
     "The Press shook, and the Mother called every Keeper to the heart. The children too. I fought my way to the well and put my hands in and opened it. All the light went home."
    ],
    [
     "log",
     "Maud took every Keeper's weight at once so they could let go. The children lived. Hush has light. Fen's stays in his hand. Oke cried. Dad lit a match and a little girl blew it out, and the whole beach laughed."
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
     "Down by the water, there's a new sound. {N} doesn't know what it is at first. Then he does. Slap. Hiss. Slap."
    ],
    [
     "nar",
     "Waves. The sea in Hush is making a noise. For the first time anyone here can remember. The Unlit hear it and stop humming to listen. Children go down to the edge and let it run over their toes."
    ],
    [
     "nar",
     "For a long, lovely while, it does that. Slap. Hiss."
    ],
    [
     "nar",
     "Then it stops."
    ],
    [
     "nar",
     "The sea goes quiet."
    ]
   ]
  },
  {
   "id": "c150",
   "act": 22,
   "title": "The Surge",
   "blurb": "The sea goes out further than anyone has ever seen it go. Then it remembers where it left everything.",
   "req": 100,
   "steps": [
    {
     "title": "The Surge"
    },
    {
     "bg": "hush"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "The quiet lasts as long as it takes to count to twenty. {N} counts it. So does Teo, out loud, without meaning to."
    ],
    [
     "nar",
     "Then the sea starts to go out."
    ],
    [
     "nar",
     "Not like a tide. A tide takes hours. This takes minutes. The water slides back off the black sand in one long smooth sheet, back past the rocks, back past where the lowest tide has ever been. Fish flap on the wet sand. Crabs run after the water and can't catch it. The children at the edge run after it too, laughing, before anyone can grab them."
    ],
    [
     "hanne",
     "Get them back. Get them back up the beach. NOW."
    ],
    [
     "nar",
     "Hanne has never shouted in her life. Every head on the beach turns."
    ],
    [
     "hanne",
     "I've seen this once. In a book. When the sea goes out like that, it isn't leaving. It's taking a run up."
    ],
    [
     "nar",
     "Out in the bay, the Present is swinging on her anchor in a hurry of shrinking water. She's anchored deep, far out, and she's still floating. Just. {N} can see Pim at the wheel, a tiny dot, and Hask running for the anchor chain."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad already has his lamp out. The big one, from the binnacle. He holds it up over his head and starts to cover it and uncover it with his hat. Long. Short. Short. Long."
    ],
    [
     "a8_aran",
     "Lio's code. Deep water. Go now. Don't wait for us."
    ],
    [
     "me",
     "Will Pim know what that means?"
    ],
    [
     "a8_aran",
     "Pim will know what it means when he sees the sea stand up. I just want him a mile out when he does."
    ],
    [
     "nar",
     "Out on the ship, the anchor comes up. The sails drop. The Present turns her nose to the open sea and goes, heeling over, faster than {N} has ever seen her go."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Then everyone looks at the bay. And nobody can look away."
    ],
    [
     "nar",
     "The water is gone off the whole floor of it. And under where the water was, the Root."
    ],
    [
     "nar",
     "The glowing lines. Every road of light in the south, laid bare on the black mud, as wide as streets. Only they aren't lines any more. They're moving. Swelling. Splitting. Green-gold shoots are pushing up out of them like beans in a jar, curling, climbing, growing as you watch. Fat glowing bulbs are coming up all along them, like blisters."
    ],
    [
     "hanne",
     "It's not pushing. It's growing. I can see the needle move. I can see it move without the glass."
    ],
    [
     "nar",
     "The bulbs split. Out of every one, something crawls."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c150b1",
      "name": "The Empty Bay",
      "area": "hush",
      "tier": 75,
      "mission": "survive",
      "time": 60,
      "ally": "teo",
      "waves": [
       [
        [
         "rootspawn",
         22
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rootspawn",
         18
        ],
        [
         "rooteel",
         12
        ]
       ],
       [
        [
         "rootspawn",
         24
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "The sea has gone out and the Root is growing across the bay, splitting open. Things are pouring up the beach. Hold the line until the people are off the sand."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come up the beach in a wave of green, toward the light, toward the people. {N} meets them at the bottom of the sand and doesn't let them past. The bulbs burst under his fists like rotten fruit, and the little ones inside get stamped into the black sand before they can run."
    ],
    [
     "nar",
     "The eels come thrashing out of the mud pools, and Teo grabs two of them by the necks and smashes their heads together, and drops them, and grabs two more."
    ],
    [
     "teo",
     "Eels. Thirty-one. Counted. Eight of them by hand. I don't want to talk about the hand ones."
    ],
    [
     "nar",
     "The stalkers that come to the noise are blinded by the light. They stumble out of the caves into the gold, and the Unlit, who can see them now, for the first time, cut them down on the rocks like weeds."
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
     "Then, far out on the bare mud, where the deepest part of the bay used to be, the last of the water stands up."
    ],
    [
     "nar",
     "It doesn't fall back. It stands, like a person getting up off a chair. A body of grey-green seawater, taller than a house, and inside it, you can see its bones. Roots. Thick, glowing, knotted roots, like the ribs of a whale, holding the water up into a shape. Arms. A back. A head with no face, just a dark hollow where the water swirls."
    ],
    [
     "nar",
     "It starts to walk toward the beach. Every step leaves a crater full of sea."
    ],
    [
     "a10_seren",
     "What is that?"
    ],
    [
     "me",
     "I think it's what's coming. The first bit of it."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c150b2",
      "name": "The Surge",
      "area": "hush",
      "tier": 75,
      "mission": "boss",
      "boss": "a22_surge",
      "ally": "a10_seren",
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
       ]
      ],
      "tip": "Boss! A wave that walks, held up by bones of root. Break the roots and the water has nothing to stand on."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} goes inside it."
    ],
    [
     "nar",
     "It's like jumping into the harbour in winter. Cold, and dark green, and roaring in his ears. He swims up through it to the biggest root, the one that runs through the middle like a spine, and grabs it with both hands, and opens."
    ],
    [
     "nar",
     "The root splits from end to end, burning. Then the next. Then the ribs, one after another, cracking like burning branches. The water has nothing left to hold it up."
    ],
    [
     "nar",
     "It comes apart. A hundred tons of sea all at once, slapping down onto the mud in a great flat crash that throws {N} halfway up the beach. The roots thrash in the wet for a moment, black and smoking. Then they stop, and lie there, split open and dead, like the ribs of something washed up a long time ago."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne has her glass held out over the bay, toward the open sea. Her hand is shaking so much she has to hold her wrist with the other one."
    ],
    [
     "hanne",
     "That was the edge of it. The water it pulled back is still out there. All of it. It's coming back, Vey. Higher than it left."
    ],
    [
     "me",
     "How long?"
    ],
    [
     "hanne",
     "Less than an hour. Maybe a lot less."
    ],
    [
     "nar",
     "{N} looks at the cliff. At the Lift, at the far end of the white road. At the crack north of the pipes, the narrow one, that you climb like a sweep goes up a chimney."
    ],
    [
     "think",
     "The Lift takes forty. Maybe fifty, squashed. The crack takes the strong ones. Everyone else waits on the sand and hopes."
    ],
    [
     "nar",
     "Oke is beside him. She doesn't take his hand. Teo stands between them, ready to sign. Seren is already shouting at the raiders to get the ropes. Everyone is looking at {N}."
    ],
    [
     "think",
     "Somebody is going to be standing on that white road when the water comes. Whatever I say now. Somebody."
    ],
    [
     "p2_ulla",
     "Fire-boy. Say something. You're the one who asks. So ask yourself, and be quick."
    ],
    {
     "choice": [
      {
       "t": "\"Children first. Every child on the first Lift.\"",
       "note": "When the sea went out at Hush, you sent the children up first in the Lift. The old and slow waited on the white road.",
       "steps": [
        [
         "me",
         "Children first. Every child in Hush on the first Lift, and the second, and the mothers with babies. The strong ones climb the crack. Everyone else waits on the road."
        ],
        [
         "nar",
         "Teo signs it into Oke's hand. Oke reads it. She nods, hard, and goes. Down the beach, the old man who taught {N} hand-talk is already leading the old ones to the back of the line, without being asked. He sits down on the white road to wait, with his hands in his lap, and smiles at the gold light."
        ]
       ],
       "set": {
        "p2_lift_children": 1
       }
      },
      {
       "t": "\"The slowest first. The ones who can't climb.\"",
       "note": "When the sea went out at Hush, you sent the old and slow up first in the Lift. The children climbed the crack with Seren's raiders.",
       "steps": [
        [
         "me",
         "The ones who can't climb go first. The old. The sick. Mothers with babies. The kids go up the crack, on ropes, with Seren's raiders. Kids can climb."
        ],
        [
         "a10_seren",
         "Some of them are four."
        ],
        [
         "me",
         "Then carry the four-year-olds."
        ],
        [
         "nar",
         "Teo signs it. Oke reads it, twice. She doesn't nod. She doesn't flick it away either. She goes to find the ropes. Down the beach, the old man who taught {N} hand-talk is being helped toward the Lift by two hunters. He's arguing with them the whole way, in his hands."
        ]
       ],
       "set": {
        "p2_lift_slow": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 4000,
      "xp": 14120
     }
    },
    [
     "log",
     "The sea went out of the bay in minutes. Under it, the Root, growing as we watched, splitting open, and things crawling out of every bulb. Dad signalled Pim to take the Present out to deep water."
    ],
    [
     "log",
     "The last of the water stood up and walked, on bones made of root. I broke its spine. Hanne says the sea is coming back, higher than it left. Maud said without the Press, the Flower. I didn't listen. I opened it anyway."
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
     "{N} climbs onto a rock to see past the point. Dad is already up there. He's looking out to sea, past the bay, past where the Present is a white dot heeling over on the dark."
    ],
    [
     "me",
     "She told me. Maud. To my face. Without us, the Flower. She asked me to wait and listen, and I put my hands in anyway."
    ],
    [
     "a8_aran",
     "I know, son."
    ],
    [
     "me",
     "Was I wrong?"
    ],
    [
     "nar",
     "Dad doesn't look away from the sea. He's never lied to {N}. Not once. He's just not told him things. {N} watches him decide which one this is going to be."
    ],
    [
     "a8_aran",
     "Yes. I think you were."
    ],
    [
     "a8_aran",
     "And Fen's got a light in his hand that stays. Both of those are true. Ask me which one counts more when everybody's up the cliff. Not before."
    ],
    [
     "nar",
     "At first {N} thinks it's a cloud. A low grey line on the horizon, from one side of the world to the other."
    ],
    [
     "nar",
     "Then he sees it's moving. And it isn't low. It's just far away."
    ],
    [
     "nar",
     "He looks at it. Then up at the cliff behind him, at the white city on top, the Press with its pipes and towers, so high he has to tip his head right back."
    ],
    [
     "nar",
     "Then at the grey line again."
    ],
    [
     "nar",
     "It's taller."
    ]
   ]
  },
  {
   "id": "c151",
   "act": 22,
   "title": "Hush Drowning",
   "blurb": "The whole of Hush on one white road, and one woman on one black rock.",
   "req": 100,
   "steps": [
    {
     "title": "Hush Drowning"
    },
    {
     "bg": "hush"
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
     "The Lift goes up full and comes down empty. Up full. Down empty. Every trip takes longer than the one before. The chains are hot to touch."
    ],
    [
     "nar",
     "Up at the top, Dad and Orrel and Hanne are working the winch with a dozen clerks who came out of the Press to see what the noise was, and stayed to push. Nobody told them to. Nobody here has ever told a clerk to do anything. They just took hold of the bars."
    ],
    [
     "nar",
     "Down at the bottom, the white road is a line of people from the Lift to the beach. Waiting. Holding hands. Not pushing. Not shouting. The Unlit queue the way they do everything, in silence, with their hands on each other's shoulders."
    ],
    [
     "nar",
     "And out on the bare mud of the bay, the Root is still growing. Still splitting. Still sending things up the beach toward all those people standing in the light."
    ],
    [
     "a10_seren",
     "Keep them off the road. The rest is just winding."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c151b1",
      "name": "The Lift Foot",
      "area": "hush",
      "tier": 76,
      "mission": "hold",
      "time": 60,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "rootspawn",
         20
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
         "unlit",
         10
        ]
       ],
       [
        [
         "rooteel",
         14
        ],
        [
         "rootspawn",
         18
        ]
       ]
      ],
      "tip": "The people of Hush are queuing for the Lift on the white road. Hold the foot of the road until the next load goes up."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} holds the end of the road. Nothing gets past him. Bulbs burst against the white paving and the crawlers inside get kicked back into the mud. The eels come up the road in a glowing rush, and he burns them down to black strings on the stones."
    ],
    [
     "nar",
     "A stalker gets out of the dark at the back of the queue and takes a man by the arm. Seren takes its head off before it can pull. The man doesn't even let go of his wife's shoulder."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Then Hanne's voice comes down the cliff, high and thin, through a clerk's speaking-trumpet."
    ],
    [
     "hanne",
     "It's here. Vey. It's HERE."
    ],
    [
     "nar",
     "{N} turns round."
    ],
    [
     "nar",
     "The sea is coming into the bay."
    ],
    [
     "nar",
     "It isn't a wave the way waves are at home. It's a wall. Grey-green, from one side of the bay to the other, so tall it blots out half the sky. It's taller than the cliff. It's taller than the Press. On its face, high up, there's a white dot. The Present, climbing it, nose to the sky, sails flat."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "nar",
       "It comes slowly. Slower than anything that big should. Like something carrying a full bowl, trying not to spill it. {N} can feel it, the thing he asked, far down under all that water, holding its breath. Coming up slowly, the way he begged it to."
      ],
      [
       "think",
       "It listened. It's trying. It's still too big."
      ]
     ],
     "else": [
      [
       "nar",
       "It comes fast. Roaring. The noise of it arrives before the water, a sound like every door in the world slamming at once."
      ]
     ]
    },
    [
     "nar",
     "And half of Hush is still on the white road."
    ],
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "The Lift comes down. Empty, except for one person."
    ],
    [
     "nar",
     "Maud steps out onto the white road. Grey to the shoulders. Bare feet. Her long pale hair is loose, and the wind off the wave is lifting it. She walks past {N} without stopping, down the road, onto the black sand, all the way down to the last rock at the edge of the empty bay."
    ],
    [
     "nar",
     "She doesn't hurry. She never hurries. She climbs up onto the rock and stands there, small and white, in front of a wall of sea."
    ],
    [
     "nar",
     "Then she puts out her hand."
    ],
    {
     "panel": [
      {
       "bg": "hush",
       "foe": "wave",
       "cam": "up",
       "grade": "storm",
       "sfxw": "RRRROOOM",
       "sfxpos": "tr",
       "sfxc": "#cfe0e6",
       "cap": "The sea comes back to Hush. Taller than the cliff. Taller than the Press."
      },
      {
       "bg": "hush",
       "who": "p2_maud",
       "side": "r",
       "cam": "in",
       "grade": "cold",
       "cap": "Maud Vey stands on the last rock, and puts out her hand."
      },
      {
       "bg": "hush",
       "who": "me",
       "side": "l",
       "cam": "shake",
       "grade": "night",
       "fx": "rain",
       "cap": "The wave stops. All of it. Hanging over the bay, curled at the top, perfectly still."
      }
     ]
    },
    [
     "nar",
     "The sea stops."
    ],
    [
     "nar",
     "{N} has seen this before. On Canal Street. Over the laundry step. His legs stop working for a second. Then they start again, and he's running down the beach."
    ],
    [
     "nar",
     "He gets to her rock. He puts his hand up next to hers, palm out, flat, at the wall of water hanging over them. He opens. Everything he has."
    ],
    [
     "nar",
     "It's wrong at once. The water leans toward his hand, hard, the way his spark leaned toward the Press. A great bulge of sea comes forward out of the wall toward him, hungry, and the whole wave shudders."
    ],
    [
     "p2_maud",
     "No, love. Don't. You open. You'll only give it somewhere to go."
    ],
    [
     "nar",
     "He closes his hand. The bulge sinks back. Maud's arm is shaking now. Just a little."
    ],
    [
     "p2_maud",
     "Go and carry them. That's what you can do. So go and do it."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c151b2",
      "name": "Under the Wave",
      "area": "hush",
      "tier": 76,
      "mission": "escape",
      "time": 55,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "rootspawn",
         18
        ],
        [
         "unlit",
         10
        ]
       ],
       [
        [
         "rooteel",
         14
        ],
        [
         "rootspawn",
         14
        ]
       ],
       [
        [
         "unlit",
         16
        ],
        [
         "rootspawn",
         16
        ]
       ]
      ],
      "tip": "Maud is holding the sea over the bay. Get the last of Hush up the white road to the Lift before she can't. Don't stop for anything."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "He carries them."
    ],
    [
     "nar",
     "Old women over his shoulders. Children under his arms. A man with a broken leg on his back, and the man's little boy holding onto the man. Up the white road at a run, while things come out of the mud at his heels, and Seren cuts them down behind him. He fills the Lift, and bangs on the cage, and it goes up, and he runs back down for more."
    ],
    {
     "if": "p2_lift_children",
     "then": [
      [
       "nar",
       "At the end of the road, the old ones are still sitting where they sat down to wait. The old man who taught him hand-talk is in the middle of them, with his hands in his lap. {N} gets eleven of them into the Lift. Then twelve. There isn't room for thirteen."
      ],
      [
       "nar",
       "The old man takes {N}'s hand and signs into it, very slowly, so there's no mistake. Go. Fish. And he smiles, and pushes {N} away."
      ]
     ],
     "else": [
      [
       "nar",
       "At the bottom of the crack, Seren's raiders are still lifting children up onto the ropes, one at a time, and passing them up hand to hand. The last of the small ones goes up. The raiders don't. There isn't time to climb."
      ],
      [
       "nar",
       "The tallest of them, a woman with a stone knife in her teeth, signs one thing at Seren from the foot of the crack. Seren doesn't sign back. She can't."
      ]
     ]
    },
    {
     "L": "me",
     "R": "p2_maud"
    },
    [
     "nar",
     "Then there's nobody left he can reach."
    ],
    [
     "nar",
     "He goes back to the rock. Maud is grey all over now. Her hair. Her face. Her white robe, even, is going the colour of ash. Only her eyes are still pale and clear. Her hand is still up."
    ],
    [
     "p2_maud",
     "Is that all of them?"
    ],
    [
     "me",
     "All I can carry."
    ],
    [
     "p2_maud",
     "Then that's all of them. Get in the Lift, love."
    ],
    [
     "me",
     "Come with me. Let go and come with me. We'll go up together."
    ],
    [
     "p2_maud",
     "If I let go, it falls on all of us. And I've been holding something for two hundred years. I don't think I know how to stop."
    ],
    [
     "nar",
     "The Lift cage is open at the end of the road. Seren is in it, shouting his name. He doesn't move."
    ],
    [
     "p2_maud",
     "Read the book. Learn it. Learn to hold, so that nobody ever has to do this for you again."
    ],
    [
     "p2_maud",
     "And tell Hester I'm sorry I was late."
    ],
    [
     "nar",
     "Seren grabs him by the collar from behind and hauls him backwards up the road and into the cage, and slams it, and the chains snatch, and they go up."
    ],
    [
     "nar",
     "He watches her through the bars. Getting smaller. A grey figure on a black rock, with her hand up, under a curl of sea as tall as the sky."
    ],
    [
     "nar",
     "Halfway up the cliff, her hand comes down."
    ],
    [
     "nar",
     "She doesn't fall. She doesn't lie down. She just stops being a woman, and is dust, all at once, standing up, in the shape of a woman. Then the wind off the wave takes the shape apart, and there's nothing on the rock at all."
    ],
    [
     "nar",
     "The sea comes down onto Hush."
    ],
    [
     "nar",
     "It fills the bay to the brim in one breath. It goes over the black sand and the rocks and the white road and the low caves and the drip cave, the warm pool and the ledges and all of it, and the roar comes up the cliff after the Lift like something chasing it, and then it's under them, boiling white, a long way down, and they're still going up."
    ],
    {
     "bg": "pressout"
    },
    {
     "L": "me",
     "R": "teo"
    },
    {
     "gain": {
      "gold": 4040,
      "xp": 14240
     }
    },
    [
     "log",
     "The sea came back into Hush taller than the cliff. Maud came down in the Lift alone, and stood on the last rock, and held it. I tried to hold it with her. I made it worse. She told me to go and carry people. I did."
    ],
    [
     "log",
     "She said read the book, learn to hold, so nobody has to do this for you again. She said tell Hester she was sorry she was late. Then she was dust, and the sea came down."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "At the top of the cliff, on the white stones by the winch, Hush stands in rows, the way they queued. Wet. Shaking. Holding each other's shoulders. Teo is walking up and down the rows with his lips moving."
    ],
    [
     "nar",
     "When he's done, he comes and stands in front of {N}. He doesn't sign it. He says it out loud, so everyone can hear."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "teo",
       "Four hundred and thirty-one, this morning. Counted. Two hundred and fifty-eight, now. The sea came slow. If it hadn't, it would have been a lot less. I counted that too."
      ]
     ],
     "else": [
      [
       "teo",
       "Four hundred and thirty-one, this morning. Counted. Two hundred and four, now."
      ]
     ]
    },
    [
     "nar",
     "Fen is there, with Biscuit, holding his own hand up in front of his face. The light in it is still there. It's the only light on the cliff that isn't white. Oke has her arms round him from behind, and her face in his hair, and she isn't looking at {N}."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren walks across the stones toward him. She's soaked to the skin. There's blood on her hands that isn't hers. She stops close enough that he can feel her breath."
    ],
    [
     "nar",
     "She doesn't hit him. He wishes she would."
    ],
    [
     "a10_seren",
     "You did this."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a21_overflow",
   "name": "The Overflow",
   "giver": "p2_ulla",
   "tip": "The big pipes in the Press crack when the Root pushes, and things climb up the drains toward the leaks. Kill everything that comes up, and keep off the burning lamp lines.",
   "req": 34,
   "area": "pressin",
   "tier": 73,
   "mission": "clear",
   "time": 0,
   "style": "machine",
   "beams": 2,
   "switches": 3,
   "waves": [
    [
     [
      "rootspawn",
      18
     ],
     [
      "rooteel",
      6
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
     ]
    ],
    [
     [
      "rootspawn",
      16
     ],
     [
      "ledgerling",
      8
     ],
     [
      "rooteel",
      6
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3800,
    "xp": 13400
   },
   "bg": "pressin",
   "intro": [
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "p2_ulla",
     "The drains are going again. Under the school. Little green ones, big glowy ones, all climbing up to drink."
    ],
    [
     "me",
     "You want me to come and stamp on them?"
    ],
    [
     "p2_ulla",
     "I want you to come and stamp on them. I'll stand still and stab the ones you miss. I'm the best in the school at standing still. It's official."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "The drain floor is green and wet and still. The bulbs are burst flat. The eels hang off the hot lamp glass in black loops, cooked through. The little ones that tried to run went into the beams, and there's nothing left of them but a smell."
    ],
    [
     "p2_ulla",
     "Forty-two. I counted. Teo would be proud. Don't tell him I said that."
    ]
   ]
  },
  {
   "id": "j_a21_bridges",
   "name": "Bridge Watch",
   "giver": "a10_seren",
   "tip": "Tithe's hoods walk the open bridges between the towers, and the tower lamps sweep for anyone who isn't them. Clear the bridges. Use their own lamps.",
   "req": 34,
   "area": "pressout",
   "tier": 74,
   "mission": "clear",
   "time": 0,
   "style": "machine",
   "beams": 3,
   "switches": 2,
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
      "whitemarine",
      8
     ],
     [
      "pruner",
      12
     ],
     [
      "keeper",
      3
     ]
    ],
    [
     [
      "pruner",
      16
     ],
     [
      "whitemarine",
      8
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 3900,
    "xp": 13600
   },
   "bg": "pressout",
   "intro": [
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "a10_seren",
     "There's a patrol on the high bridges every bell. Same route. Same men. Same lamps on the towers, sweeping."
    ],
    [
     "me",
     "And you want to stop them."
    ],
    [
     "a10_seren",
     "I want to see how many go over the rail before they think to change the route. Assessors don't hurry, Vey. That's their whole problem."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "The bridges are empty in the wind. The patrol went over the lace rails one by one, a long way down to the black water. The marines who stood their ground are still on the bridge, burned black inside their white plate where the tower beams caught them."
    ],
    [
     "a10_seren",
     "They'll change the route now. Good. Then we'll learn the new one."
    ]
   ]
  }
 ],
 "pits": []
});})();
