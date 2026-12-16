/* MEASURED - Part Two, act XXVI: Every Shore, chapters 177-184. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a25",
 "cast": {},
 "bosses": {
  "a26_whiteadmiral": {
   "name": "Admiral Pell",
   "title": "Crane's own champion, in white plate from neck to boot",
   "draw": "ogre",
   "bid": "a26_whiteadmiral",
   "hp": 193500,
   "dmg": 451,
   "spd": 95,
   "r": 60,
   "s": 4.2,
   "col": "#eef2f6",
   "bul": "#ffffff",
   "pat": [
    "lunge",
    "slam",
    "fan",
    "summon:whitemarine",
    "chase",
    "ring",
    "rain"
   ]
  },
  "a26_ironclad": {
   "name": "The Ironclad's Beast",
   "title": "Something made of anchors, on a chain as thick as a leg",
   "draw": "drake",
   "bid": "a26_ironclad",
   "hp": 195000,
   "dmg": 453,
   "spd": 80,
   "r": 66,
   "s": 4.6,
   "col": "#c8ccd0",
   "bul": "#dfe8f0",
   "pat": [
    "chase",
    "slam",
    "beam",
    "summon:whitemarine",
    "spiral",
    "lunge",
    "ring",
    "summon:rootspawn"
   ]
  }
 },
 "chapters": [
  {
   "id": "c177",
   "act": 26,
   "title": "Still Water",
   "req": 100,
   "blurb": "No waves, no wind, and every gull in the city sitting very still.",
   "steps": [
    {
     "title": "Still Water"
    },
    {
     "bg": "harbourdusk"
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
     "The first thing {N} notices in the morning is the quiet."
    ],
    [
     "nar",
     "The Saltgate is never quiet. There's always the sea. Slapping the quay, sucking at the steps, grinding the shingle under the wall. He's slept next to that sound his whole life. He didn't know it was there until it stopped."
    ],
    [
     "nar",
     "He goes down to the harbour in his Collegium robe, because it's the warmest thing he owns now. Half the city is already there, standing on the quay in a long silent line, like people at a funeral who haven't been told whose."
    ],
    [
     "nar",
     "The sea is flat. Not calm. Flat. Like a floor. Like someone has poured glass into the harbour and let it set. The fishing boats sit on it without rocking. A man in a rowing boat is pulling at his oars, and the boat moves, but slowly, the way a spoon moves in cold honey."
    ],
    [
     "nar",
     "And the gulls. Every gull in the Saltgate is sitting on the rooftops, in rows, facing the sea. Not one of them is flying. Not one is making a sound."
    ],
    [
     "nar",
     "Hanne is sitting on the bottom step of the harbour stairs with her notebook and a long stick marked in inches. She's been there since before dawn. Her nose is red."
    ],
    [
     "hanne",
     "Low tide was due at six. It didn't come."
    ],
    [
     "me",
     "Late?"
    ],
    [
     "hanne",
     "Not late. It didn't come. The water's been rising since midnight. One finger an hour. It doesn't stop at the top, it doesn't turn round. It just keeps coming in, slowly, like a bath someone forgot."
    ],
    [
     "nar",
     "She holds up the stick. The water is three fingers higher than the old green line on the steps. That line has been there for four hundred years."
    ],
    [
     "hanne",
     "A tide goes in and out. This isn't a tide. This is a fill."
    ],
    [
     "nar",
     "{N} crouches down and puts his hand in the sea. It's warm. Warm as blood. Warm as the air in the cave under the hill, when the engine was drinking."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is at the end of the quay, leaning on his cane, looking out past the harbour mouth to the edge of the world. He's been very quiet since they came home. He does that. He goes away somewhere behind his eyes, and comes back after a while, and doesn't say where he went."
    ],
    [
     "me",
     "Kell's song. Once in an age the Root flowers. And the flower is the sea."
    ],
    [
     "a8_aran",
     "I know the song. Ulla sang it every night on the ice. Badly."
    ],
    [
     "me",
     "Is this it?"
    ],
    [
     "nar",
     "Dad doesn't answer for a long time. He looks down at his own hand on the cane. The fingertips are still white, from holding lamps in the storm on the way north, and they've never gone back."
    ],
    [
     "a8_aran",
     "I think this is the bit before it. When you're out in a boat, and the wind drops, and the sea goes like this, you don't look at the sea. You look at the sky. And you get home."
    ],
    {
     "bg": "charter"
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "At ten o'clock they bury Grell."
    ],
    [
     "nar",
     "Mom does it properly. She promised. The coffin goes on a cart from the Collegium down through the whole city, and the cart is pulled by the Academy kids, all thirty of them, grey-fingered, in their robes. Wex is at the front. He's crying and pretending he isn't."
    ],
    [
     "nar",
     "Then soup, on the Hall steps. Too salty. Mom made it too salty on purpose. Everyone has seconds."
    ],
    [
     "nar",
     "Calloway rings her little bell. Somebody has to say something. The whole city looks at {N}, because that's what the whole city does now."
    ],
    {
     "choice": [
      {
       "t": "Say something yourself.",
       "note": "You spoke at Grell's funeral.",
       "set": {
        "p2_grell_spoke": 1
       },
       "steps": [
        [
         "nar",
         "{N} stands on the step with his bowl in his hand. He isn't good at speeches. He says the true thing, because it's all he's got."
        ],
        [
         "me",
         "He was wrong about almost everything. He was sure for two years, and it was the wrong thing to be sure about. Then he found out, and he didn't run, and he didn't make excuses. He put his bare hands on the pipe."
        ],
        [
         "me",
         "That's the bit I'm keeping. Not the sums. The hands."
        ],
        [
         "nar",
         "Nobody claps. You don't, at a funeral. But Calloway writes it down in her minutes, every word, very slowly."
        ]
       ]
      },
      {
       "t": "Let Mom speak. She knew him longer.",
       "note": "You let Mom speak at Grell's funeral.",
       "set": {
        "p2_grell_mom": 1
       },
       "steps": [
        [
         "nar",
         "{N} shakes his head, and looks at Mom."
        ],
        [
         "nar",
         "She doesn't stand up. She speaks from where she's sitting, on the step, with her soup."
        ],
        [
         "maren",
         "Abel Grell came to my Giving Table every Friday for two years and never gave a thing. He sat in the corner with his notebook and counted us. I gave him soup anyway. Every Friday. Too salty. He always had seconds."
        ],
        [
         "maren",
         "I think he was trying to work out why people give. He got there in the end. He just got there the hard way."
        ],
        [
         "nar",
         "A few people laugh, and then cry, and then laugh again. That's a good funeral, Mom says afterward. When you can't tell which one you're doing."
        ]
       ]
      }
     ]
    },
    {
     "bg": "harbourdusk"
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
     "After the soup, {N} finds Tamsin on the harbour wall. Her bad arm is in a sling made from a Collegium banner. She hasn't said whose idea that was."
    ],
    [
     "nar",
     "She's looking out past the harbour mouth. Out there, where the sea meets the sky, there are white ships. Twenty of them, maybe more. They've been out there since the night the Charter burned. Now they're stuck like everything else, sails hanging off the masts like washing on a windless day."
    ],
    [
     "p2_tamsin",
     "Crane's. All of them. They were coming in to take the Collegium back. Then the wind died and the sea set like jelly, and now they're just sitting there, looking at us."
    ],
    [
     "me",
     "Can they see us?"
    ],
    [
     "p2_tamsin",
     "Crane has a glass that can read a coin at a mile. He's looking at you right now. Wave."
    ],
    [
     "nar",
     "{N} doesn't wave."
    ],
    [
     "p2_tamsin",
     "He'll be scared too. That's the thing nobody tells you about Crane. He's always scared. He's just very, very organised about it."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "At noon, the harbour opens."
    ],
    [
     "nar",
     "That's the only word for it. The flat glass of the water splits along the quay, from one end to the other, like a seam in a sack. And things come up out of it. Root-bulbs on crawling legs, pale and wet, hundreds of them, pouring up the harbour stairs and over the quay edge."
    ],
    [
     "nar",
     "They're not attacking. That's the strange part. They're running. Scrambling over each other to get out of the water, the way rats leave a house that's about to burn."
    ],
    [
     "nar",
     "But the people of the Saltgate are on the quay, and the bulbs don't care what they run over."
    ],
    [
     "teo",
     "The old harbour beacons. On the posts. Nobody's lit them in years."
    ],
    [
     "me",
     "Why would we light beacons in the daytime?"
    ],
    [
     "teo",
     "Because when they're lit, everyone on the Row knows to come running. That's what they were for, before the lamps. Light the first one, get a friend."
    ],
    [
     "nar",
     "{N} looks along the quay. Iron baskets on tall posts, rusty, full of old tar and gull nests. Six of them."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c177b1",
      "name": "The Harbour Opens",
      "area": "harbourdusk",
      "tier": 89,
      "mission": "clear",
      "style": "rally",
      "rally": [
       "teo",
       "hanne",
       "p2_ulla"
      ],
      "waves": [
       [
        [
         "rootspawn",
         20
        ]
       ],
       [
        [
         "rootspawn",
         18
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rootspawn",
         26
        ],
        [
         "rooteel",
         6
        ]
       ]
      ],
      "tip": "Things are fleeing out of the still sea onto the quay. Stand in the old beacons to light them. The first one calls a friend. The rest patch you up."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last bulb tries to climb back down the harbour stairs into the sea, as if the sea is suddenly the safer place after all. Ulla's dog Biscuit gets it by the root-leg first, and shakes it, and the soft pale body bursts on the steps like a rotten melon. Biscuit looks very pleased with herself."
    ],
    [
     "nar",
     "All six beacons are burning. Black tar smoke going straight up into the windless air, six straight lines, like pencils standing on end. Up and down the Row, people have come out of their houses to look."
    ],
    [
     "nar",
     "Teo is sitting on an upturned crate, breathing hard, wiping bulb off his boots with a rag."
    ],
    [
     "teo",
     "They weren't fighting. Did you see? They were running away. Everything in the sea is trying to get out of it."
    ],
    [
     "me",
     "Running from what?"
    ],
    [
     "teo",
     "I don't know. But I've been counting since the first one came up. Six hundred and twelve. And not one of them went back in until there was nowhere else to go."
    ],
    [
     "nar",
     "Down the quay, Mrs Fenn from Rope Lane is sweeping dead bulb into the harbour with a yard broom, very hard, like she's cross with it. Old men are carrying buckets of tar up to the beacons to keep them going. Nobody asked them to. They just saw the smoke and came."
    ],
    [
     "log",
     "The sea went flat in the night. Still and warm. Hanne says it's filling, not a tide. The gulls won't fly."
    ],
    [
     "log",
     "We buried Grell with too-salty soup."
    ],
    [
     "log",
     "Things came up out of the harbour, running from something. We lit the old beacons. People came."
    ],
    {
     "gain": {
      "gold": 5080,
      "xp": 17240
     }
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
     "At sunset, {N} goes back to the harbour stairs. Hanne is still on the bottom step. She hasn't moved all day except to eat a pie somebody brought her."
    ],
    [
     "nar",
     "She holds up her stick. Her hand isn't quite steady."
    ],
    [
     "nar",
     "The sea has come up eleven fingers since midnight. The green line is gone. The step she's sitting on is under water now, and she's sitting with her boots in the warm still sea, and she doesn't seem to have noticed."
    ],
    [
     "hanne",
     "It came in at noon. It's not going out. It's never going to go out, {N}. It's going to keep coming. Somewhere out there, something is breathing in."
    ]
   ]
  },
  {
   "id": "c178",
   "act": 26,
   "title": "The Deepling",
   "req": 100,
   "blurb": "Something very big comes into the harbour, and it's frightened.",
   "steps": [
    {
     "title": "The Deepling"
    },
    {
     "bg": "harbourdusk"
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
     "Ulla wakes {N} by sitting on his chest."
    ],
    [
     "nar",
     "She weighs about as much as a sack of potatoes, but her elbows are sharp and she uses them. It's still dark. Biscuit is in the doorway behind her, one ear up, one ear down, dripping on Mom's floor."
    ],
    [
     "p2_ulla",
     "Up. Big fish. In harbour."
    ],
    [
     "me",
     "How big?"
    ],
    [
     "p2_ulla",
     "Bigger than Kell."
    ],
    [
     "nar",
     "He goes down in his socks."
    ],
    [
     "nar",
     "The whole Row is already out. Nobody's talking. The flat sea is a little higher again, lapping the third step from the top now, and out in the middle of the harbour, between the stuck fishing boats, there's a hill."
    ],
    [
     "nar",
     "A smooth dark hill, longer than a house, lying in the water. Rows of soft blue lights run down its side like windows in a street at night. As {N} watches, the top of it opens, and it breathes out. The sound goes through the whole city, low and huge, like every church organ in the world playing one note at once. Windows rattle. A baby starts to cry somewhere up the hill."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne is next to him with her notebook pressed to her chest. She's not writing. That's how he knows it's serious."
    ],
    [
     "hanne",
     "It's him. The Deepling. The one that swam ahead of the Present in the storm on the way to Kell."
    ],
    [
     "me",
     "It's twice as big as it was."
    ],
    [
     "hanne",
     "Everything's growing."
    ],
    [
     "me",
     "What's it doing here?"
    ],
    [
     "hanne",
     "Look at its lights."
    ],
    [
     "nar",
     "He looks. The lights down its side aren't steady. They flicker. They go fast and then stop and then go fast again, like someone breathing too quickly."
    ],
    [
     "hanne",
     "It's scared. It came in here to hide. Same as the bulbs did. Whatever's happening out there, even this is running from it."
    ],
    [
     "nar",
     "The crowd doesn't like it. Fear goes along the quay like a draught."
    ],
    [
     "crowd",
     "Get it out! It'll swamp the boats!"
    ],
    [
     "crowd",
     "It ate the fish! That's why there's no fish!"
    ],
    [
     "crowd",
     "Where's the lamp boy? Get the lamp boy!"
    ],
    [
     "nar",
     "That's {N}. He's the lamp boy now, apparently. In his socks."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "Then the white boats come."
    ],
    [
     "nar",
     "Not the big ships. Those are still stuck out at the harbour mouth with their sails hanging. These are long rowing boats, twenty oars each, and the rowers are pulling like their lives depend on it, through water as thick as honey. Three boats. In the front of each one, a man is standing up behind a harpoon gun the size of a cannon."
    ],
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "The man in the first boat has a voice like a bell."
    ],
    [
     "p2_pruner",
     "Clear the quay! By order of Auditor Crane! The beast is a Root-thing and it will be cut!"
    ],
    [
     "nar",
     "The first harpoon goes in. A long white spike on a chain. It hits the Deepling just below the lights, and the lights all go out at once, and the sound it makes is not an organ any more. It's a scream. A deep, slow scream, like a mountain being hurt."
    ],
    [
     "nar",
     "{N} is already running down the harbour steps."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c178b1",
      "name": "Harpoons in the Harbour",
      "area": "harbourdusk",
      "tier": 89,
      "mission": "hold",
      "style": "rally",
      "rally": [
       "p2_ulla",
       "hanne",
       "wex"
      ],
      "time": 60,
      "waves": [
       [
        [
         "whitemarine",
         12
        ],
        [
         "pruner",
         6
        ]
       ],
       [
        [
         "whitemarine",
         14
        ],
        [
         "rooteel",
         6
        ]
       ],
       [
        [
         "whitemarine",
         18
        ],
        [
         "pruner",
         6
        ]
       ]
      ],
      "tip": "Crane's marines are coming up the steps to clear the quay. Hold them back. The first beacon brings a friend in. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The harpoon gunner is still reloading when the Deepling rolls."
    ],
    [
     "nar",
     "It doesn't mean to. It's just trying to get away from the pain. It rolls in the still water like a sleeper turning over, and a wave comes off its back, the first wave the harbour has seen in two days. The wave lifts the first rowing boat and puts it down hard, on top of the second one."
    ],
    [
     "nar",
     "The gunner is between them. The two hulls close on him like a mouth. There's a crack like a plank breaking. Then there's only one man left in the water, and he isn't moving, and the white chain from his harpoon drags him slowly under."
    ],
    [
     "nar",
     "The third boat is already rowing away, as fast as it can through the honey sea. Nobody on the quay throws anything after it. Nobody cheers."
    ],
    [
     "nar",
     "Biscuit drops a marine's grey hood at Ulla's feet, very proudly. There's nothing in it any more. Ulla pats her head."
    ],
    [
     "p2_ulla",
     "Good girl. Not eat."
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
     "The Deepling has stopped rolling. It's lying with its side against the bottom of the harbour steps, where the water is deepest. The harpoon is still in it. A dark, thick blood like ink is coming out round the white spike and spreading on the flat sea. Its lights are coming back on, one at a time, slow and dim."
    ],
    [
     "nar",
     "And its eye is open."
    ],
    [
     "nar",
     "It's the size of a cartwheel. Black, wet, with a ring of blue round the middle. It's right there, a step below {N}'s feet. Looking at him."
    ],
    [
     "hanne",
     "Don't."
    ],
    [
     "me",
     "It's hurt."
    ],
    [
     "hanne",
     "It's the size of a church now, {N}."
    ],
    [
     "me",
     "It's a hurt thing the size of a church."
    ],
    [
     "nar",
     "He goes down the last steps into the warm sea, up to his knees, then his waist. He takes hold of the harpoon with both hands. It's slippery. He pulls. It doesn't move. He pulls again, and he puts a bit of light into his hands, just a bit, the way Dad taught him to warm a frozen rope. The white spike comes out with a long wet sound."
    ],
    [
     "nar",
     "The Deepling shivers all over. Then it goes still."
    ],
    [
     "nar",
     "He puts his hand flat on its skin, next to the hole. It's cool and smooth, like a stone from a river."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "And the Door opens."
    ],
    [
     "nar",
     "It's not like the times before. With Saltmere, with the Tithe, it was all numbers and weights and the cold feeling of being counted. This is pictures. Big slow ones, like dreams you have when you're ill."
    ],
    [
     "nar",
     "A flower. Bigger than the sky. Opening over all the seas at once, white and gold, every petal as wide as a country."
    ],
    [
     "nar",
     "A seed. Small and dark and hard, at the very bottom of everything, waiting."
    ],
    [
     "nar",
     "A hand. An open hand, palm up. Not grabbing. Not hitting. Just held out."
    ],
    [
     "nar",
     "The pictures go round. Flower. Seed. Hand. Flower. Seed. Hand. Like someone saying the same three words over and over to a person who doesn't speak their language."
    ],
    [
     "nar",
     "{N} takes his hand away. He's crying, and he doesn't know why. He's standing in the sea up to his chest."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is on the bottom dry step with his cane, a little out of breath. He must have run. Dad doesn't run."
    ],
    [
     "a8_aran",
     "Come out of there. Slowly."
    ],
    [
     "me",
     "It's talking."
    ],
    [
     "a8_aran",
     "I know. Come out anyway."
    ],
    [
     "nar",
     "{N} wades back. Dad gives him his coat, and doesn't say anything for a while. He's looking at the Deepling the way he looks at the sea from the end of the quay. Like he's been somewhere it lives."
    ],
    [
     "a8_aran",
     "It's still a calf."
    ],
    [
     "me",
     "That? It's as big as the Hall."
    ],
    [
     "a8_aran",
     "I've seen the grown ones. Once. A long time ago, from a small boat, very far out. You could have put the whole Saltgate on one of their backs."
    ],
    [
     "nar",
     "He doesn't say what he was doing out there in a small boat. He never does."
    ],
    {
     "choice": [
      {
       "t": "Give it some of your light. It's hurt.",
       "note": "You gave the Deepling some of your light.",
       "set": {
        "p2_deep_gave": 1
       },
       "steps": [
        [
         "nar",
         "{N} goes back down to the water's edge and puts both hands on the Deepling, by the wound, and pushes light into it. Not a lot. As much as he'd give a cold person. Warm, steady, the way you'd hold a hand."
        ],
        [
         "nar",
         "The wound doesn't close. That's not how it works. But the lights along the Deepling's side stop flickering. They go slow and even. Breathing in, breathing out."
        ],
        [
         "nar",
         "He sits down on the step after, shaking, grey round the mouth. Mom brings him tea without asking."
        ]
       ]
      },
      {
       "t": "Don't take anything, don't give anything. Just listen.",
       "note": "You only listened to the Deepling.",
       "set": {
        "p2_deep_listened": 1
       },
       "steps": [
        [
         "nar",
         "{N} sits down on the bottom step, with his feet in the water, and doesn't touch it again. He just watches the lights."
        ],
        [
         "nar",
         "After a while he starts to see that they're not random. They go in threes. Slow, slow, fast. Slow, slow, fast. Flower, seed, hand."
        ],
        [
         "nar",
         "He sits there till noon. People bring him tea. He doesn't drink it. He's listening."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "The Deepling came into the harbour, scared. Crane's boats harpooned it. We stopped them."
    ],
    [
     "log",
     "I touched it. It showed me three pictures: a flower, a seed, a hand. Dad says it's a calf."
    ],
    {
     "gain": {
      "gold": 5120,
      "xp": 17360
     }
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
     "At dusk, the Deepling does something new."
    ],
    [
     "nar",
     "It rolls onto its side, very slowly, so that one huge fin comes up out of the water. The fin is long and pale, with bones in it like fingers. It lifts it up, dripping, into the last of the light, and holds it there. Over the quay. Over the people."
    ],
    [
     "nar",
     "Open. Palm up."
    ],
    [
     "nar",
     "Hanne has her notebook out now. She's writing very fast."
    ],
    [
     "hanne",
     "It's not attacking. It's not begging. What is that?"
    ],
    [
     "nar",
     "{N} knows. He's felt it from the other side. From every Assessor who ever measured him, and every Keeper who ever reached for him without a word."
    ],
    [
     "me",
     "It's the opposite of that. It's waiting. It doesn't take. It wants to be asked."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "think",
       "Ask first. Ask the sea. Maud made me promise. I thought she meant be polite. She meant this."
      ]
     ],
     "else": [
      [
       "think",
       "Maud told me to ask first. I didn't listen. Hush listened for me."
      ]
     ]
    }
   ]
  },
  {
   "id": "c179",
   "act": 26,
   "title": "Quill's New Plate",
   "req": 100,
   "blurb": "Quill turns up with a wheelbarrow and something he shouldn't have.",
   "steps": [
    {
     "title": "Quill's New Plate"
    },
    {
     "bg": "charter"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "On the third morning of still water, Proctor Quill comes down Lantern Row pushing a wheelbarrow."
    ],
    [
     "nar",
     "{N} has never seen Quill push anything. Quill is the kind of man who carries one pencil in each pocket in case the first one gets tired. But here he is, red in the face, in his good grey coat, pushing a wheelbarrow over the cobbles. In the barrow, wrapped in a blanket like a baby, is something heavy and round."
    ],
    [
     "nar",
     "He stops outside Mom's door and leans on the handles, breathing hard."
    ],
    [
     "quill",
     "Good morning. I have stolen something. I'd like your help to make it worse."
    ],
    [
     "nar",
     "He pulls back the blanket. It's the brass plate from the exam hall in the Collegium. The big one on the dais, the one {N} put his hand on to get his student card. It's been taken off its stand. There are tool marks all round the edge, where someone has been at it with a chisel for most of the night."
    ],
    [
     "me",
     "Quill. That's the Collegium's."
    ],
    [
     "quill",
     "The Collegium has had its Charter burned and its bursar buried. I don't think it will miss a plate. And I left a note."
    ],
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "They carry it into Mom's kitchen between them and put it on the table. Mom moves the bread out of the way without a word, like stolen brass on the table is a normal thing to find in the morning."
    ],
    [
     "nar",
     "Quill sits down and takes out a little screwdriver."
    ],
    [
     "quill",
     "I heard about your Deepling. The hand. The waiting to be asked. I lay awake on it all night. And then I got up, and I walked up the hill, and I took this off its stand."
    ],
    [
     "quill",
     "Forty years I've measured people. Tobin's plates, then mine. You put your hand on the brass and the brass reads you. All of you. Whatever's in there, it counts it, whether you like it or not. That's what a plate is. It's a polite way of taking."
    ],
    [
     "me",
     "And this one?"
    ],
    [
     "quill",
     "This one I've turned round. Like a glove inside out."
    ],
    [
     "nar",
     "He opens a little hatch in the back. Inside, where {N} would expect gears and wire, there's nothing but a small dark hollow lined with felt."
    ],
    [
     "quill",
     "This one doesn't reach in. It can't. I took out the part that reaches. It only reads what you choose to put into it. Nothing else. You could have the sun inside you, and if you only give it a candle, it reads a candle."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo is in the doorway with Counting. He's been listening. The dog's big head is resting on his shoulder."
    ],
    [
     "teo",
     "So it doesn't measure what you are."
    ],
    [
     "quill",
     "No. It measures what you give."
    ],
    [
     "teo",
     "Then that's a count I'd trust. I've never trusted a plate in my life. But I'd trust that."
    ],
    [
     "quill",
     "That's the whole idea. Every lamp in this city runs on what people give at the Friday table. But nobody knows how much. Nobody can say, if the sea comes, whether we'll have enough. Sallow's bet was that we can live by asking. Well. Then someone has to count the asking. Honestly. Without taking a single thing they weren't given."
    ],
    {
     "music": "tense"
    },
    {
     "bg": "charter"
    },
    {
     "L": "me",
     "R": "bran"
    },
    [
     "nar",
     "They set it up in the Measurement Hall by noon."
    ],
    [
     "nar",
     "It's Quill's hall. The old one at the bottom of the hill, with the long wooden counter and the green felt and the queue rope on its little brass posts. Bran carries the plate in on his back, which is the only way it'll go through the door, and puts it on Quill's counter where the old one used to sit."
    ],
    [
     "nar",
     "There's a queue before they've even finished. Word goes fast on the Row. People want to see a plate that can't take."
    ],
    [
     "nar",
     "Then Wex runs in through the back door, out of breath, with his hair full of soot."
    ],
    [
     "wex",
     "Back alley. Grey hoods. Loads of them, coming up from the water. And those little paper things that scuttle."
    ],
    [
     "bran",
     "Crane's?"
    ],
    [
     "wex",
     "Who else wears grey to a fight? Honestly."
    ],
    [
     "nar",
     "Out of the window {N} can see them. A white rowing boat, pulled up on the steps at the bottom of the alley. Pruners coming out of it with their hooks, and ledgerlings pouring out round their feet like spilt ink. They're going straight for the Hall. Crane doesn't want a plate that can't take. That's not a thing his kind of counting has room for."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c179b1",
      "name": "The Counter",
      "area": "charter",
      "tier": 90,
      "mission": "protect",
      "style": "rally",
      "rally": [
       "bran",
       "wex",
       "teo"
      ],
      "ally": "quill",
      "protect": "quill",
      "waves": [
       [
        [
         "pruner",
         12
        ],
        [
         "ledgerling",
         14
        ]
       ],
       [
        [
         "pruner",
         14
        ],
        [
         "ledgerling",
         18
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
        ]
       ]
      ],
      "tip": "Crane's people want the new plate smashed. Keep Quill safe. The first street lamp you light calls a friend. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last Pruner gets as far as the counter. He's a big man, and he gets his white hook over the edge of the brass and pulls, to drag the plate onto the floor."
    ],
    [
     "nar",
     "Bran takes him by the back of the hood and the belt, lifts him clean off his feet, and brings him down face first onto the corner of the oak counter. Once. The counter is two hundred years old and has never once been damaged. It's damaged now. The Pruner slides off it onto the green felt and doesn't move again."
    ],
    [
     "bran",
     "Sorry about the counter."
    ],
    [
     "quill",
     "Don't be. It's had worse days than you. Though not many."
    ],
    [
     "nar",
     "The ledgerlings that are left try to run back down the alley to the boat. Counting gets there first. The dog stands in the alley, the size of a pony, and barks once. The ledgerlings scatter into the gutter and the gutter is running fast with rain-water from the roofs, and they go down the drain, flapping, like paper does, and they don't come up."
    ],
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "Quill comes out from under the counter. He's holding his little screwdriver like a knife. He looks at it and puts it back in his pocket."
    ],
    [
     "quill",
     "I'm not cut out for this."
    ],
    [
     "me",
     "You stayed."
    ],
    [
     "quill",
     "I was under a counter."
    ],
    [
     "me",
     "You stayed under the counter. That's staying."
    ],
    [
     "nar",
     "He smooths the felt down. His hands are shaking. Then he looks up at the queue. Nobody left. They all stood flat against the walls the whole time, and now they're still here."
    ],
    [
     "quill",
     "Well. Who's first?"
    ],
    {
     "choice": [
      {
       "t": "Go first yourself. Show them it's safe.",
       "note": "You went first on Quill's new plate.",
       "set": {
        "p2_plate_ren": 1
       },
       "steps": [
        [
         "nar",
         "{N} puts his hand on the brass. It's cold. Nothing happens, and nothing happens, and then he gives it a little. Just a candle's worth, the same as you'd give at the Friday table."
        ],
        [
         "nar",
         "The plate hums. Low and soft. A small sound. Quill writes it down on a card."
        ],
        [
         "quill",
         "A candle. Exactly a candle. It didn't take a crumb more."
        ],
        [
         "nar",
         "He takes his hand off. It's still his hand. He doesn't feel counted. He feels like he left something on a doorstep for someone."
        ]
       ]
      },
      {
       "t": "Let Mom go first. It's her Friday table.",
       "note": "You let Mom go first on Quill's new plate.",
       "set": {
        "p2_plate_mom": 1
       },
       "steps": [
        [
         "nar",
         "{N} looks at Mom. Mom rolls her eyes, and comes down to the counter, and puts her rough red hand on the brass, flat, the way she'd test bread."
        ],
        [
         "nar",
         "The plate hums. Low and soft, and then a little louder, and then it settles, warm."
        ],
        [
         "quill",
         "A bowl's worth. That's a very precise reading. I've never seen one so exact."
        ],
        [
         "maren",
         "That's what I give. A bowl. Every Friday. It's not difficult."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Then the next one comes up, and the next. It's slow. Every reading has to be written by hand on a card, and Quill won't hurry, not for anyone. An old woman from Tannery Lane puts her hand on the brass and gives nothing at all, just to test it. The plate stays silent. She nods, very satisfied, and then gives a little, and it hums."
    ],
    [
     "nar",
     "The queue goes on till dark. Fishwives. Old men. Children who give a spark the size of a pin and go away very proud. Wex gives some and pretends he didn't. Quill fills a box with cards."
    ],
    [
     "log",
     "Quill turned the Collegium's plate inside out. It only reads what you give."
    ],
    [
     "log",
     "Crane's people tried to smash it. Bran broke the counter with one of them."
    ],
    [
     "log",
     "The queue stayed. All day."
    ],
    {
     "gain": {
      "gold": 5160,
      "xp": 17480
     }
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "It's late when {N} goes back for his coat."
    ],
    [
     "nar",
     "The Hall is dark except for one candle on the counter. Quill is alone, sitting on his high stool behind the brass, where he's sat for forty years. He has his hand on the plate."
    ],
    [
     "nar",
     "{N} stops in the doorway. He doesn't think Quill has heard him."
    ],
    [
     "nar",
     "The plate is humming. Softly. A small, warm, gold sound."
    ],
    [
     "quill",
     "Forty years. I've measured everyone in this city. Babies. Councillors. Your sister. I never once put my own hand on the brass. Tobin said a proctor shouldn't. It's not seemly."
    ],
    [
     "quill",
     "I always thought there was nothing in me to read. I'm just the man with the pencil."
    ],
    [
     "nar",
     "He takes his hand off. The hum stops. He looks at his palm, very closely, like it belongs to somebody else. Then he puts it back on."
    ],
    [
     "nar",
     "And Quill, who has never cried in front of anyone in his life, puts his head down on the green felt next to his hand, and cries like a boy."
    ]
   ]
  },
  {
   "id": "c180",
   "act": 26,
   "title": "Seren Comes North",
   "req": 100,
   "blurb": "Sails from the south, and somebody standing in the bow who isn't smiling.",
   "steps": [
    {
     "title": "Seren Comes North"
    },
    {
     "bg": "shoresharbour"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "On the fourth day, Teo sees the ships first. He's up on the lamp tower at the harbour mouth, counting, because that's what Teo does when he's frightened."
    ],
    [
     "teo",
     "Sails. South. A lot of them."
    ],
    [
     "me",
     "Crane's?"
    ],
    [
     "teo",
     "No. Not white. Every colour. I can't count them. I can't, {N}. I keep losing my place."
    ],
    [
     "nar",
     "That's never happened before."
    ],
    [
     "nar",
     "By noon the whole city is on the harbour wall to watch them come in. There's no wind, so they come in on oars, slowly, through the honey sea, the way you'd walk through deep snow. Long galleys with painted eyes on the front. Fat round boats with sails striped like sweets, hanging limp. A tall black ship hung all over with little bells, so that as it rows, it rings. Narrow boats from somewhere hot, with roofs of woven reeds. Ships {N} has no names for."
    ],
    [
     "nar",
     "And behind them, roped together in a long, long line, raft after raft after raft. Hundreds of people on them. Thin. Grey. Sitting very still, the way people sit who have been afraid for a long time and have run out of it."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "hanne",
     "Those are Hush rafts. I'd know them anywhere. They make them out of door planks."
    ],
    [
     "nar",
     "{N} knows. He was there. He saw the doors come off."
    ],
    [
     "nar",
     "At the front of all of it, standing in the bow of a slim green galley with her arms folded, is Seren."
    ],
    [
     "nar",
     "She's thinner. Her gold hair is cut short now, short as a boy's, and it's dull with salt. She has a long cut across one cheek that's healed white. But she's standing the way she always stood on the Row in the old days. Like the street belongs to her and she's letting you use it."
    ],
    [
     "nar",
     "The galley bumps against the quay. Seren steps off onto the stones. She looks up at the wall, at all of them, and her eyes go along the faces until they reach {N}."
    ],
    [
     "nar",
     "She doesn't smile. She doesn't wave."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "a10_seren",
     "You look terrible."
    ],
    [
     "me",
     "You cut your hair."
    ],
    [
     "a10_seren",
     "It caught fire. Long story. Is there food in this city or is it just lamps?"
    ],
    [
     "me",
     "Last I saw you, you were on the High Field. With Hush."
    ],
    [
     "a10_seren",
     "I stayed till the Keeper kids could light their own fires. Then I went south, round every shore the white ships ever pruned, and asked. Oke came. Fen came. Half of Hush packed up their doors and came too."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Before he can answer, the rafts start to scream."
    ],
    [
     "nar",
     "The still water round the long line of rafts is boiling. Not with heat. With bodies. Pale root-bulbs on crawling legs, the same as the ones that came up out of the harbour, but more, so many more, and these aren't running away. These are hungry. They're coming up under the rafts and over the edges, grabbing at ankles, dragging at the door-planks."
    ],
    [
     "nar",
     "Someone on the last raft goes over the side. A splash. Nothing after it."
    ],
    [
     "a10_seren",
     "They've been on us since the islands! Every night! They follow the warm!"
    ],
    [
     "nar",
     "{N} looks along the harbour wall. More iron beacons. More of the old posts."
    ],
    [
     "me",
     "Ulla! Light the posts!"
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c180b1",
      "name": "The Rafts",
      "area": "shoresharbour",
      "tier": 90,
      "mission": "survive",
      "style": "rally",
      "rally": [
       "a10_seren",
       "p2_oke",
       "p2_ulla"
      ],
      "time": 55,
      "waves": [
       [
        [
         "rootspawn",
         22
        ]
       ],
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
         28
        ],
        [
         "rooteel",
         8
        ]
       ]
      ],
      "tip": "Things from under the still water are dragging people off the rafts. Light the posts along the wall. The first brings a friend. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last of them is a big one, the size of a cow, wrapped round the end of the last raft. It's dragging the whole raft down by one corner. The people on it are holding on to the planks with their fingers."
    ],
    [
     "nar",
     "Oke goes over the side of the raft on a rope. She doesn't make a sound. She never does. She has a long black knife made of sharpened glass, and she goes under the water with it, and stays under for what feels like a long time."
    ],
    [
     "nar",
     "The big bulb comes apart. Not all at once. In pieces, floating up one at a time onto the flat sea, pale and limp. Then the corner of the raft comes up with a slap, and Oke comes up after it, shining wet, and climbs back on, and wipes the glass knife on her sleeve."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "She looks at {N} across the water. She lifts her hands."
    ],
    [
     "p2_oke",
     "[She signs] Thief."
    ],
    [
     "nar",
     "It's what she's always called him. Then she does one more sign he hasn't seen before. A hand on the chest, opening outward."
    ],
    [
     "me",
     "What does that one mean?"
    ],
    [
     "nar",
     "Hanne is next to him, frowning, working it out."
    ],
    [
     "hanne",
     "I think it means, you came."
    ],
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "They bring the Hush people off the rafts one at a time, up the harbour steps, onto the quay. Mom has the soup out before the third raft's tied. Mrs Fenn has blankets. The whole Row has blankets."
    ],
    [
     "nar",
     "Fen comes up last, holding Oke's hand. He's grown. He's thin as a stick and he still blinks too much, like light is something he hasn't quite got used to."
    ],
    [
     "nar",
     "He gets to the top of the steps. And he stops."
    ],
    [
     "nar",
     "Behind {N}, up the hill, the Saltgate is lighting up for the evening. All of it. Every lamp, street after street, climbing the hill toward the Collegium. Teo's four thousand and twelve."
    ],
    [
     "nar",
     "Fen lets go of Oke's hand. He lifts both of his, and signs something fast, and then again, and then again, getting faster."
    ],
    [
     "p2_fen",
     "[He signs] So many. So many. So many."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "At the back of the crowd, Seren stops dead. She's seen the grey cloak and the white weight on its chain, and the banner-sling on the bad arm."
    ],
    [
     "a10_seren",
     "That's an Assessor."
    ],
    [
     "p2_tamsin",
     "Unfortunately, yes. I was."
    ],
    [
     "a10_seren",
     "Your lot pruned Kell. Your lot built the Press. I've buried people because of you."
    ],
    [
     "p2_tamsin",
     "Yes. I know their names, if you want them. I've written all of them down."
    ],
    [
     "nar",
     "Seren's hand goes to her belt, where a sword used to hang. Then she sees {N} watching, and Mom with the ladle, and the hundred Hush faces on the quay behind her. She takes the hand away again."
    ],
    [
     "a10_seren",
     "Later."
    ],
    [
     "p2_tamsin",
     "Whenever you like. I'll be on the wall."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo has finally finished counting the ships. He comes down the tower stairs with chalk all over his fingers."
    ],
    [
     "teo",
     "Two hundred and nine. From thirty-one shores. I asked. Every one of them speaks a different language, and every one of them said the same thing when I asked why they came. The sea's gone still at home."
    ],
    [
     "log",
     "Ships came from the south, from every shore Seren ever saw. The Hush rafts came behind them."
    ],
    [
     "log",
     "Things from under the still water attacked the rafts. We lit the wall posts. Oke went under with a glass knife."
    ],
    [
     "log",
     "Fen saw the city lit up and couldn't stop signing."
    ],
    {
     "gain": {
      "gold": 5200,
      "xp": 17600
     }
    },
    {
     "bg": "harbourdusk"
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "That night {N} finds Seren alone on the harbour wall, where Tamsin sat. She's got a bowl of Mom's soup and she isn't eating it."
    ],
    [
     "me",
     "You brought all of them."
    ],
    [
     "a10_seren",
     "After the wave I had nothing to do. So I went south. Back to the bell city. The wells. All the places I told you about."
    ],
    [
     "a10_seren",
     "I told you once nobody ever asked them about each other. So I asked. I went from shore to shore and I said, the sea's going strange where you are too, isn't it? And it was. Everywhere. So I said, come and see what the Saltgate does about it. And they came."
    ],
    [
     "nar",
     "She stirs the soup."
    ],
    [
     "a10_seren",
     "I didn't come for you. I want you to know that. I came because the Hush people had nowhere left. And because if the whole world's going under, I'd rather be standing somewhere I chose."
    ],
    [
     "me",
     "How did your hair catch fire?"
    ],
    [
     "a10_seren",
     "The bell city lights its streets with oil lamps on long poles. They let me carry one in a feast. I held it too close to my head, because I was looking at the bells. The whole street laughed for a week."
    ],
    [
     "a10_seren",
     "It's the only time I've laughed since Hush. I want you to know that too."
    ],
    [
     "me",
     "Seren."
    ],
    [
     "a10_seren",
     "Don't."
    ],
    {
     "choice": [
      {
       "t": "Say sorry. Plainly.",
       "note": "You said sorry to Seren.",
       "set": {
        "p2_seren_sorry": 1
       },
       "steps": [
        [
         "me",
         "I'm sorry. For Hush. For opening it like that. For not asking first. I'm sorry, and I'll be sorry for the rest of my life, and I don't expect it to help."
        ],
        [
         "nar",
         "Seren puts the bowl down."
        ],
        [
         "a10_seren",
         "It doesn't help. But it's the first time you've said it without explaining. So. Thank you for that."
        ]
       ]
      },
      {
       "t": "Don't say sorry. Promise to do better.",
       "note": "You promised Seren you'd do better.",
       "set": {
        "p2_seren_promise": 1
       },
       "steps": [
        [
         "me",
         "I'm not going to say sorry. It's too small. Here's what I'll say. Next time I open something, I'll ask first. Every time. And if I can't ask, I won't open it."
        ],
        [
         "nar",
         "Seren looks at him for a long time."
        ],
        [
         "a10_seren",
         "You'd better mean that. I'll be standing right behind you, Vey. Watching."
        ]
       ]
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "They sit on the wall for a while without talking. Out past the harbour mouth, the white ships are still stuck in the dead sea, their lamps lit, every window bright, like a city of their own."
    ],
    [
     "nar",
     "Seren picks the bowl up again and eats the cold soup in four big mouthfuls, like a soldier. Then she stands up and brushes the salt off her knees."
    ],
    [
     "a10_seren",
     "I don't forgive you."
    ],
    [
     "me",
     "I know."
    ],
    [
     "a10_seren",
     "I'm here anyway."
    ]
   ]
  },
  {
   "id": "c181",
   "act": 26,
   "title": "Crane's Fleet",
   "req": 100,
   "blurb": "A white barge at the harbour mouth, and a very calm man in it.",
   "steps": [
    {
     "title": "Crane's Fleet"
    },
    {
     "bg": "shoresharbour"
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
     "On the fifth day, Crane asks to talk."
    ],
    [
     "nar",
     "The message comes in lamp-code from the biggest of the white ships, flashing across the still water at dawn. Tamsin reads it from the harbour wall with her good hand shading her eyes. She doesn't need to write it down. She used to send these."
    ],
    [
     "p2_tamsin",
     "Parley. Noon. At the harbour mouth. The Door to come alone."
    ],
    [
     "me",
     "The Door. Not my name."
    ],
    [
     "p2_tamsin",
     "He doesn't use names for things he's planning to spend."
    ],
    [
     "nar",
     "At noon {N} rows out alone. Every eye in the city is on his back. The oars are heavy in the thick water and it takes him a long time, and by the time he gets to the harbour mouth his shoulders are burning."
    ],
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "Crane is waiting in a white barge with six rowers who don't look up. He's standing in the middle of it, very straight. He's thin, and bald, and pale, with eyes the colour of dishwater. His white robe has a red cord at the waist. In one hand he holds a long pole with a curved blade at the top, like something you'd use to cut high branches. He's not leaning on it. He's holding it like it's part of his arm."
    ],
    [
     "p2_crane",
     "Ren Vey. The Door."
    ],
    [
     "me",
     "Just Ren's fine."
    ],
    [
     "p2_crane",
     "It isn't. Names are for people who are going to be around long enough to need one. Sit, please. You're rocking the boat."
    ],
    [
     "nar",
     "{N} doesn't sit."
    ],
    [
     "p2_crane",
     "I'll be brief. You've seen the sea. You know what's coming. Somewhere out there, very soon, the Root is going to send up a stem. It will rise out of the water like a tree, and at the top of it there will be a Flower, and the Flower will open. And when it does, the sea comes up. Everywhere. All at once."
    ],
    [
     "p2_crane",
     "I've read every record the Tithe holds. Eleven hundred years of them. Every time the Flower has opened, shores have drowned. Every time. Saltmere was a small one. A practice."
    ],
    [
     "me",
     "So what's your plan?"
    ],
    [
     "p2_crane",
     "When the stem rises, my fleet will be waiting at its foot. Every ship I have, every Pruner, every blade. We will cut it at the waterline. The Flower will never open."
    ],
    [
     "me",
     "And the lamps?"
    ],
    [
     "p2_crane",
     "Will go out. All of them. Everywhere, for ever. The Root fed every lamp there is. Cut the stem, you cut the light. No more lamps, no more Keepers, no more Doors. No more Flowers. It will be very dark, for a very long time. But nobody will drown."
    ],
    [
     "nar",
     "He says it the way Mom says the bread's done."
    ],
    [
     "p2_crane",
     "I have one problem. A Door can open the Flower. Any Door. And there is exactly one Door left in the world. So I would like you to come and stand on my ship, quietly, until it's over. You'd be fed. You'd be safe. Your mother could visit."
    ],
    {
     "choice": [
      {
       "t": "Tell him about the Deepling. The hand. Try to make him see.",
       "note": "You tried to make Crane understand.",
       "set": {
        "p2_crane_told": 1
       },
       "steps": [
        [
         "me",
         "The Deepling is in the harbour. The one that led us through the storm. It showed me a flower and a seed and a hand. Open. Waiting. It doesn't want to drown anybody. It wants to be asked."
        ],
        [
         "nar",
         "Crane listens to all of it, very politely, with his head on one side."
        ],
        [
         "p2_crane",
         "That's very moving. So is a fish on a hook, when it looks at you. It's a Root-thing, boy. It shows you what makes you put your hand out. That's what bait is for."
        ]
       ]
      },
      {
       "t": "Don't explain anything. Just say no.",
       "note": "You gave Crane a plain no.",
       "set": {
        "p2_crane_refused": 1
       },
       "steps": [
        [
         "me",
         "No."
        ],
        [
         "p2_crane",
         "You haven't heard the whole offer."
        ],
        [
         "me",
         "I don't need the whole offer. No."
        ],
        [
         "nar",
         "Crane nods slowly, as if {N} has confirmed something he'd already written down."
        ]
       ]
      }
     ]
    },
    [
     "p2_crane",
     "Then we'll do this the expensive way. I always budget for it."
    ],
    [
     "nar",
     "He taps the bottom of the barge with the end of his pole, twice. The rowers start to row. They don't look back, and neither does he."
    ],
    {
     "bg": "charter"
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "{N} rows back. It takes even longer. When he gets to the steps, the whole Row is waiting, and he tells them. All of it. He doesn't make it smaller. Mom taught him that. If you make bad news smaller, people only have to hear it twice."
    ],
    [
     "nar",
     "Nobody says anything for a while. Then Hanne does the sums out loud, because somebody has to."
    ],
    [
     "hanne",
     "If he cuts it, every lamp goes out. The Row. The Hall. Teo's four thousand. The ones the shores brought. All of it."
    ],
    [
     "teo",
     "And Hush goes dark again."
    ],
    [
     "nar",
     "Everyone turns to look at Fen. He's sitting on the bottom step with a bowl of soup, staring up the hill at the lamps coming on for the evening. He hasn't heard any of it. Oke has her hand on his head."
    ],
    [
     "maren",
     "Then he doesn't cut it."
    ],
    [
     "me",
     "Mom, he's got a fleet."
    ],
    [
     "maren",
     "And we've got a harbour full of people who rowed for weeks through glue to get here. Go and get some sleep. You look like a wet dog."
    ],
    {
     "bg": "shoresharbour"
    },
    {
     "music": "battle"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "They come that night."
    ],
    [
     "nar",
     "Not the big ships. Small black boats with muffled oars, sliding in under the dark between the two hundred ships of the shores that are now moored side by side across the whole harbour, so close you could walk from deck to deck without getting your feet wet. Which is what Crane's marines do. Boarding the outer ships first, quietly, and working their way in toward the quay. Toward the Hall. Toward the Door."
    ],
    [
     "nar",
     "Seren is the one who hears them. She sleeps on her galley. She comes running across three decks in her shirt with a sword she borrowed from the bell ship."
    ],
    [
     "a10_seren",
     "Grey hoods! Coming over the decks! Every ship's got a lantern on the mast. Light them!"
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c181b1",
      "name": "Deck to Deck",
      "area": "shoresharbour",
      "tier": 91,
      "mission": "clear",
      "style": "rally",
      "rally": [
       "a10_seren",
       "bran",
       "p2_ulla"
      ],
      "waves": [
       [
        [
         "whitemarine",
         16
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
         18
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "whitemarine",
         24
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "Crane's marines are crossing the moored ships toward the quay. Light the mast lanterns. The first wakes a friend to fight beside you. The rest heal you."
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
     "The crews wake up one ship at a time as the mast lanterns catch. Men from the reed boats with fishing spears. Women from the striped boats with boat-hooks and frying pans. They don't speak a word of each other's languages, and it doesn't matter. A marine goes off the side of a galley between two hulls, and the hulls bump together in the still water, and he doesn't come up."
    ],
    [
     "nar",
     "They've cleared six ships when the big one comes over the side."
    ],
    [
     "nar",
     "He's a head taller than Bran. He's in white plate from neck to boot, every piece of it polished like a dinner plate, and there's not a scratch on any of it. He carries a great white shield in one hand and a short heavy blade in the other. His helmet is shaped like a gull's head."
    ],
    [
     "p2_tamsin",
     "Admiral Pell. Crane's own. He's never lost a boarding in thirty years. Unfortunately, he's very good."
    ],
    [
     "me",
     "Then he's due."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c181b2",
      "name": "The White Admiral",
      "area": "shoresharbour",
      "tier": 91,
      "mission": "boss",
      "boss": "a26_whiteadmiral",
      "style": "rally",
      "rally": [
       "a10_seren",
       "bran",
       "p2_tamsin"
      ],
      "waves": [
       [
        [
         "whitemarine",
         8
        ]
       ]
      ],
      "tip": "Crane's champion. Watch the shield. Light a lantern when you can. One friend comes. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Pell is still on his feet when it's over. That's the frightening part. His shield is split. His gull helmet is gone. His white plate is black with soot and dented in a dozen places, and he's backing up the deck of the bell ship, step by step, with his short blade still up."
    ],
    [
     "nar",
     "He makes one last rush. Not at {N}. At Tamsin, who's on the deck behind him with her one good arm. The blade goes in under her ribs before anyone can move."
    ],
    [
     "nar",
     "{N} hits Pell with everything he has left. The big man goes back into the bell ship's mast. The mast shakes. Far above, in the dark, something huge and bronze breaks free of its ropes."
    ],
    [
     "nar",
     "The great bell of the bell city comes down the mast like a falling house. It lands on Pell with a sound the whole Saltgate hears, a single deep note that goes on, and on, and on. When it stops, the bell is lying on its side on the cracked deck, and there's nothing under it but a spreading red, and one white boot."
    ],
    {
     "gain": {
      "gold": 5240,
      "xp": 17720
     }
    },
    [
     "log",
     "Crane wants to cut the Root's stem when it rises. All the light goes out for ever. Nobody drowns."
    ],
    [
     "log",
     "He wanted me on his ship. His marines came over the moored decks at night to take me."
    ],
    [
     "log",
     "Admiral Pell died under the bell city's bell. Tamsin is hurt."
    ],
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin is lying on the deck with Seren's hands pressed over the wound. There's a lot of blood. In the lantern light it looks black. Her face is the colour of paper."
    ],
    [
     "nar",
     "She gets hold of {N}'s sleeve with her good hand. Her grip is still exact. Still polite."
    ],
    [
     "p2_tamsin",
     "Listen to me. He wasn't bargaining. Crane doesn't bargain. He was telling you."
    ],
    [
     "me",
     "Don't talk."
    ],
    [
     "p2_tamsin",
     "I worked under him for years. I've seen him look at a whole shore and write it off in red ink, and sleep well after. He thinks he's the only grown-up in the world."
    ],
    [
     "nar",
     "Her eyes are going away. She pulls him closer."
    ],
    [
     "p2_tamsin",
     "He'll do it, {N}. He'll cut it. He's sure."
    ]
   ]
  },
  {
   "id": "c182",
   "act": 26,
   "title": "Tamsin's Choice",
   "req": 100,
   "blurb": "A lamp tower, a hundred and twelve steps, and one message.",
   "steps": [
    {
     "title": "Tamsin's Choice"
    },
    {
     "bg": "charter"
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin doesn't die."
    ],
    [
     "nar",
     "Mom sews her up on the kitchen table, with the good needle and the bad light, while Hanne holds the lamp and Bran holds Tamsin's shoulders down. It takes most of the night. Tamsin doesn't scream once. She just says \"Unfortunately\" every time the needle goes in, very quietly, like a prayer."
    ],
    [
     "nar",
     "In the morning she's in Mom's bed, under Mom's quilt, grey as a gull. {N} brings her tea. She's awake. She's been awake for a while, looking at the ceiling, thinking."
    ],
    [
     "p2_tamsin",
     "How many white ships are out there now?"
    ],
    [
     "me",
     "Teo says twenty."
    ],
    [
     "p2_tamsin",
     "Twenty. Crane's whole fleet, and half of Sallow's that he's borrowed without asking. Do you know what the men on those ships think is happening?"
    ],
    [
     "me",
     "That they're saving the world."
    ],
    [
     "p2_tamsin",
     "That they're following orders from the Tithe. Most of them have never met Crane. They've met a sealed letter with a red cord on it. They think the Comptroller sent them."
    ],
    [
     "nar",
     "She tries to sit up. It doesn't go well. She lies back down, breathing through her teeth."
    ],
    [
     "p2_tamsin",
     "Sallow made a bet with you. Thirty days. The whole Tithe heard her make it. If those ships knew the bet still stands, and that Crane is breaking it, some of them would stop."
    ],
    [
     "me",
     "How would they know?"
    ],
    [
     "p2_tamsin",
     "Because I'd tell them. In their own code. From the top of your lamp tower. Tonight."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Mom is in the doorway with a bowl. She heard all of it."
    ],
    [
     "maren",
     "You've got forty stitches in you and the tower has a hundred and twelve steps."
    ],
    [
     "p2_tamsin",
     "Then someone will have to carry me. I'm very light. I've been told I have no weight at all."
    ],
    {
     "L": "a10_seren",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "At noon Seren comes into the bedroom without knocking. She stands at the end of the bed with her arms folded, looking at the woman under Mom's quilt."
    ],
    [
     "a10_seren",
     "You said you had names. The people from Kell. From Hush."
    ],
    [
     "p2_tamsin",
     "In the grey book. On the chair."
    ],
    [
     "nar",
     "Seren picks it up. It's a little book, very neat, every line ruled by hand. She opens it, and reads, and her face doesn't change, and she turns the page, and reads, and turns the page. There are a lot of pages."
    ],
    [
     "a10_seren",
     "You wrote them all down."
    ],
    [
     "p2_tamsin",
     "Somebody had to. We counted everything else."
    ],
    [
     "nar",
     "Seren closes the book. She puts it back on the chair, very carefully, square to the edge."
    ],
    [
     "a10_seren",
     "I still hate you."
    ],
    [
     "p2_tamsin",
     "That's fair. Would you pass me the tea?"
    ],
    [
     "nar",
     "Seren passes her the tea."
    ],
    {
     "bg": "shoresharbour"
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
     "{N} carries her. It's a hundred and twelve steps. He counts them in his head, the way Teo would. By the top his arms are shaking and Tamsin's face is wet, and neither of them says anything about either."
    ],
    [
     "nar",
     "The lamp room at the top of the harbour tower is small and round, with windows on every side and the big lamp in the middle under its iron shutters. From here you can see the whole harbour: the shores' two hundred ships packed together, the Deepling's slow blue lights, and out past the mouth, in a long curve across the dead sea, twenty white ships with their lamps lit."
    ],
    [
     "nar",
     "Tamsin sits on the floor with her back to the wall. She can't work the shutter. Her good arm isn't strong enough and her bad arm isn't anything."
    ],
    [
     "p2_tamsin",
     "You work it. I'll spell. Long, short, short, long. Don't rush. Assessors hate a sloppy hand."
    ],
    [
     "nar",
     "He puts his hands on the cold iron lever."
    ],
    [
     "p2_tamsin",
     "One more thing. Every lamp message ends with a name. Whoever sent it. If I put my own name on this, every man out there will know Tamsin Hale broke with the Tithe. If I don't, it goes out in Sallow's name, and it might sound like it came from her."
    ],
    {
     "choice": [
      {
       "t": "Sign it with her name. They should know who's telling them.",
       "note": "Tamsin signed the message with her own name.",
       "set": {
        "p2_code_signed": 1
       },
       "steps": [
        [
         "me",
         "Sign it. Your name. If they turn, they should know who they turned for."
        ],
        [
         "nar",
         "Tamsin closes her eyes for a moment."
        ],
        [
         "p2_tamsin",
         "Yes. You're right. Unfortunately, you usually are. Hale. H, A, L, E. Make the E long. I want them to read it twice."
        ]
       ]
      },
      {
       "t": "Send it in Sallow's name. More ships might listen.",
       "note": "The message went in Sallow's name.",
       "set": {
        "p2_code_unsigned": 1
       },
       "steps": [
        [
         "me",
         "Sallow's name. More of them will listen."
        ],
        [
         "p2_tamsin",
         "More will listen. And when they find out, they'll never believe a lamp again. That's the price. All right. It's the right price. Sallow. S, A, L, L, O, W."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "The message goes out over the still water, slow and careful, long and short, long and short."
    ],
    [
     "nar",
     "TO EVERY SHIP OF THE TITHE. THE COMPTROLLER'S BET STANDS. THIRTY DAYS. THE AUDITOR IS OUT OF ORDER. ANY SHIP THAT CUTS SAILS AGAINST THE TABLE."
    ],
    [
     "nar",
     "Then the name."
    ],
    [
     "nar",
     "Then nothing."
    ],
    [
     "nar",
     "For a long time, nothing. The white ships sit on the flat sea with their lamps lit, exactly as before. {N}'s hands are stiff on the lever. Tamsin is so still he thinks for a moment she's gone."
    ],
    [
     "p2_tamsin",
     "When I was nine, my father took me to the Tithe for my first day. He said, Tamsin, the work is good because it's fair. Every shore pays the same. I believed him for twenty years."
    ],
    [
     "me",
     "Do you still?"
    ],
    [
     "p2_tamsin",
     "I believe he believed it. That's a different thing. It's taken me a long time to learn the difference."
    ],
    [
     "nar",
     "Then the third ship from the left puts its lamps out. All of them, at once."
    ],
    [
     "nar",
     "Then the seventh. Then the one on the far right. One by one along the line, white ships going dark, then slowly, slowly, swinging their bows away from the harbour on their oars. Turning their backs on Crane."
    ],
    [
     "nar",
     "Tamsin starts to laugh, and stops, because it hurts."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "Then the line breaks open in the middle, and something comes through it."
    ],
    [
     "nar",
     "It's a ship, but not a ship. A long white hull covered all over in iron plates, with no mast and no sails, and two huge paddle-wheels on its sides, turning. It's moving fast. Faster than anything should move in water like this. Under its iron deck, through the gaps in the plates, there's a white glow, pulsing, like a heartbeat."
    ],
    [
     "p2_tamsin",
     "The ironclad. He's got Keepers down there. Turning the wheels. Holding."
    ],
    [
     "nar",
     "And on its front deck, crouched, on a chain as thick as {N}'s leg, is a beast."
    ],
    [
     "nar",
     "It comes straight for the tower."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c182b1",
      "name": "The Tower Steps",
      "area": "shoresharbour",
      "tier": 91,
      "mission": "hold",
      "style": "rally",
      "rally": [
       "a10_seren",
       "p2_oke",
       "bran"
      ],
      "time": 50,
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
         16
        ],
        [
         "rootspawn",
         10
        ]
       ]
      ],
      "tip": "The ironclad is landing marines at the foot of the tower. Hold the steps. The first harbour post you light calls help. The rest heal you."
     }
    },
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c182b2",
      "name": "The Ironclad's Beast",
      "area": "shoresharbour",
      "tier": 91,
      "mission": "boss",
      "boss": "a26_ironclad",
      "style": "rally",
      "rally": [
       "a10_seren",
       "p2_ulla",
       "bran"
      ],
      "waves": [
       [
        [
         "whitemarine",
         8
        ]
       ]
      ],
      "tip": "Crane's boarding beast. Keep moving and light the posts. One friend comes. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The beast is still on its chain when it goes down. That's what kills it."
    ],
    [
     "nar",
     "It's huge and white and hooked all over, like something made out of anchors, and when {N} finally breaks its legs it falls off the tower jetty into the water between the jetty and the ironclad. The chain goes tight. And the ironclad's paddle-wheel, still turning, catches the slack."
    ],
    [
     "nar",
     "The wheel pulls the beast in. Under. Round. There's a grinding that goes on for a long time, iron on bone. Then the wheel jams with a bang that shakes the tower, and stops, and the white glow inside the iron hull goes out all at once, like a breath let go."
    ],
    [
     "nar",
     "The ironclad drifts, dead in the water. Its marines are rowing away from it in little boats. Nobody follows them."
    ],
    [
     "nar",
     "{N} goes back up the hundred and twelve steps. Seren and Oke get the Keepers out of the ironclad's belly before dawn. Nine of them. Alive. They can't stand up."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "They lay the nine Keepers on the quay under blankets. Their fingers are grey to the knuckle. The youngest is a boy about {N}'s age, with a shaved head and eyes gone pale as milk. Mom holds a cup to his mouth."
    ],
    [
     "me",
     "Who put you down there?"
    ],
    [
     "nar",
     "The boy takes a long time to answer."
    ],
    [
     "p2_keeper",
     "An order came. With a red cord. We were told the Comptroller wanted the wheels turned. So we turned them."
    ],
    [
     "maren",
     "Well, she doesn't. And you can stop now. Drink."
    ],
    {
     "gain": {
      "gold": 5280,
      "xp": 17840
     }
    },
    [
     "log",
     "Tamsin sent the Tithe's own code from the lamp tower. The bet stands. White ships began to turn."
    ],
    [
     "log",
     "Crane sent an ironclad with Keepers turning its wheels. Its beast went into its own paddle-wheel."
    ],
    [
     "log",
     "We got nine Keepers out alive."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo comes up the tower at sunrise, with chalk on his hands, to count."
    ],
    [
     "nar",
     "He stands at the window for a long time. {N} sits next to Tamsin on the floor. She's asleep, finally, with her head on his shoulder."
    ],
    [
     "teo",
     "Twenty white ships. Ten went dark and turned."
    ],
    [
     "me",
     "That's half."
    ],
    [
     "teo",
     "That's half. The other ten have moved in closer. They're all round Crane's flagship now, in a ring, lamps lit. Like they're guarding it."
    ],
    [
     "nar",
     "He turns round."
    ],
    [
     "teo",
     "Half turned, {N}. Half didn't."
    ]
   ]
  },
  {
   "id": "c183",
   "act": 26,
   "title": "Holding",
   "req": 100,
   "blurb": "The sea comes up Canal Street. It's been here before.",
   "steps": [
    {
     "title": "Holding"
    },
    {
     "bg": "charter"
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
     "On the sixth day {N} sits on the bottom step of Mom's house with Maud's notebook on his knees and a candle on the step beside him, and fails."
    ],
    [
     "nar",
     "He's been failing since the floodcamp. The notebook is small and soft and stained with salt, and the writing in it is tiny and neat, the writing of a woman who held things still for two hundred years. The first page says only: To hold, do not grip."
    ],
    [
     "nar",
     "He grips. Every time. He puts his light round the candle flame to keep it still, and the flame shivers, and he squeezes harder, and it goes out."
    ],
    [
     "me",
     "Three seconds. Again."
    ],
    [
     "nar",
     "Ulla is sitting on the step above him, eating an apple, core and all, the Kell way. Biscuit is asleep across her feet."
    ],
    [
     "p2_ulla",
     "You hold like you fight. Fist. Bang."
    ],
    [
     "me",
     "How do you hold, then?"
    ],
    [
     "p2_ulla",
     "In Kell, we wait at ice hole for seal. All day, sometimes. Cold. No move. Seal comes up, you not grab. You already there."
    ],
    [
     "me",
     "How do you not move for a whole day?"
    ],
    [
     "p2_ulla",
     "You not hold the fish. You hold you. Fish is easy after."
    ],
    [
     "nar",
     "She finishes the apple and wipes her hands on Biscuit."
    ],
    [
     "p2_ulla",
     "Also, you breathe too loud. Seal hear you from Kell."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Mom calls him in for an early lunch. Bread and the end of yesterday's soup."
    ],
    [
     "nar",
     "She's laying the table when he comes in. Four plates. She puts the fourth one down, and stops, with her hand still on it. Then she picks it up again and puts it back on the shelf, and doesn't look at him, and he doesn't look at her. It's been months. Her hands still forget."
    ],
    [
     "nar",
     "He opens the notebook again while she ladles. Further on, past the pages about breathing, there's a line he's read a hundred times without understanding."
    ],
    [
     "nar",
     "The ones we hold are not ours. Hold them the way you'd hold a guest's coat."
    ],
    [
     "maren",
     "What's that?"
    ],
    [
     "me",
     "Maud. About holding."
    ],
    [
     "maren",
     "A guest's coat. You don't scrunch it. You don't throw it on the bed. You hang it up nice where they'll find it. That's all that means."
    ],
    [
     "me",
     "How do you know?"
    ],
    [
     "maren",
     "Because I've held everybody's coat in this street for twenty years. Eat your soup."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "At noon the water reaches Canal Street."
    ],
    [
     "nar",
     "It's been creeping up the harbour steps all week, a finger an hour, never stopping. This morning it went over the top of the quay. Now it's coming up the old canal at the bottom of the Row, slow and flat and warm, filling the cellars, lifting the doormats off the steps."
    ],
    [
     "nar",
     "{N} stands at the corner and watches it come. He knows this street. He knows this exact corner, the cracked kerb, the iron rail outside Ama's. The last time the sea came up Canal Street, his sister stood right there in the middle of the cobbles and held it still with her bare hands until there was nothing left of her."
    ],
    [
     "nar",
     "Teo is next to him. He doesn't say anything. He just stands close enough that their shoulders touch."
    ],
    [
     "teo",
     "It's only a foot deep. People can still walk."
    ],
    [
     "me",
     "Today."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "Then the rootspawn come up with it."
    ],
    [
     "nar",
     "They've been coming every night since the harbour opened. But now the water's in the street, and so are they, crawling up out of the warm canal and onto the doorsteps, into the cellars where people keep their coal and their children."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c183b1",
      "name": "Canal Street Again",
      "area": "charter",
      "tier": 92,
      "mission": "survive",
      "style": "rally",
      "rally": [
       "teo",
       "p2_ulla",
       "a8_aran"
      ],
      "time": 55,
      "waves": [
       [
        [
         "rootspawn",
         22
        ]
       ],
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
         26
        ]
       ]
      ],
      "tip": "The sea is in Canal Street, and things are crawling out of it into the cellars. The first street lamp you light calls a friend. The rest heal you."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The last one gets into Ama's cellar. {N} hears the screaming through the grate. He goes down the cellar steps in the dark and finds it wrapped round the coal heap, and he puts his heel through the soft middle of it, and then again, and the pale body splits and floods the cellar floor with something that smells like old fish and lamp-oil. Ama's grandson is up on the shelf with the jam, holding a poker. He's fine. He wants to keep the poker."
    ],
    [
     "nar",
     "When {N} comes back up, there's a cart stuck in the middle of Canal Street."
    ],
    [
     "nar",
     "It's Mr Tolley's coal cart, with the Tolley children and their grandmother sitting on top of the coal, because their house is at the bottom of the street and their front room is already under water. The horse has stopped. The water's up to its chest now, and rising faster, the way water does when it finds a slope. The wheel's jammed in a broken drain-grate. The horse is screaming. The grandmother isn't. She's holding the youngest very tight."
    ],
    [
     "nar",
     "There's a wave coming up the canal behind them. Not big. A swell. Enough to tip a cart."
    ],
    [
     "nar",
     "Teo grabs {N}'s arm."
    ],
    [
     "teo",
     "Can you?"
    ],
    [
     "nar",
     "{N} doesn't know."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "He wades in. The water's warm as a bath and up to his waist. He puts out both hands toward the swell coming up the canal, and he opens the Door, and puts his light out over the water, the way he did at Hush, the way he's done every time. Fist. Bang."
    ],
    [
     "nar",
     "The water shivers. Starts to push back."
    ],
    [
     "nar",
     "He's gripping. He knows it. He can feel it all slipping between his fingers."
    ],
    [
     "nar",
     "And then, from nowhere, he remembers the roof."
    ],
    [
     "nar",
     "The summer Pia was twelve and he was fourteen, on the roof of the Row, on a hot night when nobody could sleep. It had started to rain, just a few fat drops. Pia had put her finger out and caught one, and held it, on the very tip of her finger. Still. Perfectly round. Shining in the lamplight from the street."
    ],
    [
     "nar",
     "She hadn't been gripping. She'd been bored. She'd been chewing her hair and talking about something else, a boy at the market, and the raindrop just sat there on her finger like it liked it there."
    ],
    [
     "nar",
     "He'd said, how are you doing that? And she'd said, doing what?"
    ],
    {
     "choice": [
      {
       "t": "Hold on to Pia on the roof.",
       "note": "You held the wave thinking of Pia on the roof.",
       "set": {
        "p2_hold_pia": 1
       },
       "steps": [
        [
         "nar",
         "{N} stops trying."
        ],
        [
         "nar",
         "He thinks about the raindrop. Pia chewing her hair. Doing what?"
        ],
        [
         "nar",
         "His light goes out over the water and he doesn't squeeze it. He just leaves it there. Like a hand on a table. Like he's already there, and the water's the one that has to come to him."
        ]
       ]
      },
      {
       "t": "Hold on to Ulla at the ice hole.",
       "note": "You held the wave thinking of Ulla at the ice hole.",
       "set": {
        "p2_hold_ulla": 1
       },
       "steps": [
        [
         "nar",
         "{N} stops trying."
        ],
        [
         "nar",
         "You not hold the fish. You hold you."
        ],
        [
         "nar",
         "He stops holding the water and holds himself instead. His own breathing. His own feet on the stones under the warm sea. Quiet. Slow. Already there, waiting at the ice, all day if he has to. The water's the one that has to come to him."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "The swell comes up the canal and reaches his light, and stops."
    ],
    [
     "nar",
     "It stops like it hit glass. A long low hump of warm sea, standing in the middle of Canal Street, not moving."
    ],
    [
     "teo",
     "One."
    ],
    [
     "nar",
     "Teo is counting out loud. Of course he is."
    ],
    [
     "teo",
     "Two. Three."
    ],
    [
     "nar",
     "Bran is at the cart. Shoulder under the wheel. Lifting."
    ],
    [
     "teo",
     "Four. Five."
    ],
    [
     "nar",
     "The wheel comes up out of the grate. The horse lunges. The grandmother doesn't let go of the baby."
    ],
    [
     "teo",
     "Six. Seven."
    ],
    [
     "nar",
     "The cart is on the dry cobbles at the top of the street. Everyone's off it."
    ],
    [
     "teo",
     "Eight."
    ],
    [
     "nar",
     "{N}'s hands are shaking. Not from gripping. From the weight. It's so heavy, holding something still. Nobody ever tells you how heavy."
    ],
    [
     "teo",
     "Nine."
    ],
    [
     "nar",
     "He lets go."
    ],
    [
     "nar",
     "The swell rolls up Canal Street, where the cart was, harmless, and slaps against the bottom step of the Tolleys' empty house, and goes back down."
    ],
    {
     "L": "me",
     "R": "bran"
    },
    [
     "nar",
     "Bran puts the coal cart's wheel down and looks at his own hands, then at {N}."
    ],
    [
     "bran",
     "First time anyone ever held something off me. I'm usually the wall."
    ],
    [
     "nar",
     "He doesn't say anything else. Bran never does. He just goes and helps the grandmother down off the dry step, very carefully, like she's made of eggshells."
    ],
    {
     "gain": {
      "gold": 5320,
      "xp": 17960
     }
    },
    [
     "log",
     "The sea came up Canal Street."
    ],
    [
     "log",
     "I held a wave still, at last. Not by gripping. Teo counted."
    ],
    [
     "log",
     "Nine seconds."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "{N} sits down in the warm water where he is. He can't feel his arms. Somebody's cheering further up the street. Mrs Fenn, probably. She cheers at everything now."
    ],
    [
     "nar",
     "Dad is standing on the dry step outside Ama's, on his cane. He saw the whole thing. He's got the look again. The far-away one, behind the eyes."
    ],
    [
     "nar",
     "For a long while he's silent. He doesn't come down into the water. He just stands there, while the people go past him up the hill with their cats and their chairs, and looks at his son."
    ],
    [
     "nar",
     "Then he nods, once."
    ],
    [
     "a8_aran",
     "You held it like a lamp-man."
    ],
    [
     "nar",
     "And he turns, and goes up the Row on his cane, slowly, to help Mom lay the table."
    ]
   ]
  },
  {
   "id": "c184",
   "act": 26,
   "title": "Eve",
   "req": 100,
   "blurb": "The night before. Calloway finds an old custom in a drawer.",
   "steps": [
    {
     "title": "Eve"
    },
    {
     "bg": "charter"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "calloway"
    },
    [
     "nar",
     "On the seventh day of still water, Deputy Registrar Calloway calls the roll."
    ],
    [
     "nar",
     "It's an old Saltgate custom. Older than the lamps, Calloway says. On the night before a great storm, the Registry stands on the Hall steps and reads the name of every household in the city, out loud, one by one. And every household answers. That way, in the morning, whatever the storm has done, everyone knows who was here."
    ],
    [
     "nar",
     "Nobody's done it for ninety years. Calloway found the rules in a drawer."
    ],
    [
     "nar",
     "The sea is halfway up the Row now. Canal Street is gone, and the bottom of Lantern Row with it. Everyone's moved uphill into the Collegium, and the Hall, and the big houses on the hill that stood empty all winter, and nobody asked whose they were. The Hall steps are the highest dry place in the old town. So that's where the whole city stands, at dusk, packed in shoulder to shoulder, with the shore crews behind them and the Hush people behind the shore crews, all the way down to the water."
    ],
    [
     "nar",
     "Calloway stands at the top with her ledger and a lamp, in her best black coat. She rings her little bell three times."
    ],
    [
     "calloway",
     "The roll of the Saltgate. Answer for your house. Say \"here.\""
    ],
    [
     "nar",
     "She starts with A. It's going to take all night. Nobody minds."
    ],
    [
     "calloway",
     "Abbot, Thomas, and house."
    ],
    [
     "crowd",
     "Here!"
    ],
    [
     "calloway",
     "Abernathy, of Tannery Lane."
    ],
    [
     "nar",
     "The old councillor answers from her chair, with her eyes shut."
    ],
    [
     "crowd",
     "Here. Obviously."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "calloway"
    },
    [
     "nar",
     "She's on C when the water moves."
    ],
    [
     "nar",
     "It's not a wave. It's the whole harbour, rising, all at once, the way your stomach rises in a boat. The water comes up three steps in the time it takes to breathe in. People at the bottom scramble up. And out of it, over the drowned roofs of Canal Street, pale and crawling, comes everything that's been hiding under the still sea all week."
    ],
    [
     "nar",
     "Calloway looks at the water. Then at her ledger. She turns the page."
    ],
    [
     "calloway",
     "Carrick, Ellen, and house."
    ],
    [
     "crowd",
     "Here!"
    ],
    [
     "me",
     "Calloway, run!"
    ],
    [
     "calloway",
     "I've waited ninety years for this roll. I'm not stopping for a fish. Cartwright, Owen."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c184b1",
      "name": "The Roll Call",
      "area": "charter",
      "tier": 92,
      "mission": "hold",
      "style": "rally",
      "rally": [
       "hanne",
       "quill",
       "wex"
      ],
      "time": 60,
      "waves": [
       [
        [
         "rootspawn",
         24
        ]
       ],
       [
        [
         "rootspawn",
         22
        ],
        [
         "rooteel",
         10
        ]
       ],
       [
        [
         "rootspawn",
         30
        ],
        [
         "rooteel",
         6
        ]
       ]
      ],
      "tip": "Calloway won't stop reading. Hold the Hall steps until the roll is done. The first lamp you light calls a friend. The rest heal you."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They hold the steps for a long time. Calloway reads the whole time. D, E, F. People answer between blows. A fishwife swings a boat-hook into a bulb's soft middle and shouts \"Here!\" over her shoulder. A man with a split lip shouts \"Here!\" through the blood. Mrs Fenn answers for herself and for her neighbour, who's deaf."
    ],
    [
     "nar",
     "The last thing to come out of the water is an eel as long as a street. It gets as far as the fourth step before Seren and Oke catch it from both sides at once, sword and glass knife, and open it from end to end like a letter. It slides back down the steps in two long halves and the sea takes them both."
    ],
    [
     "nar",
     "The water goes down a step, and then another, and stays there."
    ],
    [
     "nar",
     "Calloway hasn't moved. Her lamp hasn't gone out. She's on M."
    ],
    [
     "calloway",
     "Marley, Nan."
    ],
    [
     "nar",
     "The answer comes from a long way down the steps. Thin and cross and very old."
    ],
    [
     "crowd",
     "Here! Stop shouting, I'm here!"
    ],
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "It's dark by the time she gets to V."
    ],
    [
     "nar",
     "{N} is standing next to Mom, near the top. Dad is on her other side, on his cane. They've been standing for hours. Mom's holding his arm."
    ],
    [
     "calloway",
     "Vey."
    ],
    [
     "calloway",
     "Maren."
    ],
    [
     "maren",
     "Here."
    ],
    [
     "calloway",
     "Aran."
    ],
    [
     "a8_aran",
     "Here."
    ],
    [
     "calloway",
     "Ren."
    ],
    [
     "me",
     "Here."
    ],
    [
     "nar",
     "Calloway looks down at the ledger. There's one more name on the line. It's been on the line since the day it was written in. Nobody ever crossed it out."
    ],
    [
     "calloway",
     "Pia."
    ],
    [
     "nar",
     "Nobody answers."
    ],
    [
     "nar",
     "{N} feels Mom's arm go stiff against his. He thinks she might. He thinks, for one second, that Mom is going to open her mouth and say it for her. Here. The way she'd sign a note for school when Pia was ill."
    ],
    [
     "nar",
     "She doesn't. She just stands there, holding on to him, looking at the dark water where Canal Street used to be."
    ],
    [
     "nar",
     "The silence goes on. The whole city hears it. Thousands of people, and the shores, and Hush, and nobody says anything, because there's nothing true to say."
    ],
    [
     "nar",
     "Calloway waits. She waits a long time. Longer than for anyone else. Then she dips her pen, and makes a small mark in the margin, very gently, and turns the page."
    ],
    [
     "calloway",
     "Wade, Joseph, and house."
    ],
    [
     "crowd",
     "Here."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "At the very end, after Z, Calloway does something that isn't in the rules from the drawer. She takes out a fresh page and writes on it in front of everyone."
    ],
    [
     "calloway",
     "Hale, Tamsin."
    ],
    [
     "nar",
     "Tamsin is sitting on the top step, in a blanket, with Seren next to her. She looks up, surprised."
    ],
    [
     "p2_tamsin",
     "I'm not from here."
    ],
    [
     "calloway",
     "You're here, aren't you? That's what the roll is for."
    ],
    [
     "p2_tamsin",
     "...Here."
    ],
    [
     "nar",
     "Then Calloway reads the shores. Every ship's name, two hundred and nine of them, in thirty-one languages, getting most of them wrong. And every ship answers. And then she reads \"Hush,\" and the Hush people don't say anything, because they don't speak. They just lift their hands, all of them, hundreds of hands, open, palm up, in the lamplight."
    ],
    [
     "log",
     "Calloway called the roll of the Saltgate on the Hall steps. The sea came up in the middle. She didn't stop."
    ],
    [
     "log",
     "Pia's name was read. Nobody answered."
    ],
    [
     "log",
     "Hush answered with their hands."
    ],
    {
     "gain": {
      "gold": 5360,
      "xp": 18080
     }
    },
    {
     "bg": "harbourdusk"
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
     "Late that night {N} climbs onto the roof of the Collegium, because it's the highest place left, and because the roof of the Row is under water now."
    ],
    [
     "nar",
     "Dad's already up there. Nobody knows how he did the ladder with his leg. He's sitting with his back against a chimney, looking out to sea."
    ],
    [
     "a8_aran",
     "Tomorrow it starts. Whatever it is."
    ],
    [
     "me",
     "I know."
    ],
    [
     "a8_aran",
     "Whatever happens tomorrow. You ask. You don't take. Even if taking would be quicker. Promise me."
    ],
    [
     "me",
     "What about you?"
    ],
    [
     "a8_aran",
     "I've got something to give back. Been carrying it a long time."
    ],
    [
     "nar",
     "He doesn't say any more, and {N} doesn't ask."
    ],
    [
     "me",
     "Mom nearly answered. For Pia."
    ],
    [
     "a8_aran",
     "I know. I felt her nearly do it."
    ],
    [
     "me",
     "Why didn't she?"
    ],
    [
     "nar",
     "Dad takes a long time."
    ],
    [
     "a8_aran",
     "Because your mother doesn't lie on the Hall steps. Not even for a good reason. Especially not for a good reason. That's the worst thing about her, and it's the best thing. You can't have one without the other."
    ],
    [
     "a8_aran",
     "She'll cry about it tonight, in somebody's kitchen up the hill, with the door shut. And she'll be fine in the morning. And so will we. They sit on the roof. Below them the city is lit up, every window on the hill, every ship in the harbour."
    ],
    [
     "nar",
     "{N} thinks about tomorrow. About what he'll be, when it comes."
    ],
    {
     "if": "p2_gift_hearth",
     "then": [
      [
       "nar",
       "The little clay pot from Kell is in his coat pocket. The coal in it is still warm, all these weeks later. He puts his hand round it. It's the only warm thing on the roof."
      ]
     ],
     "else": [
      [
       "nar",
       "The black glass spear tip from Kell is in his coat pocket, wrapped in fur. He turns it over in his fingers. Cold as the day Ulla's people gave it to him."
      ]
     ]
    },
    [
     "nar",
     "A Door, wide open, so everyone near him is stronger. Or the other thing. The thing he finally learned in Canal Street. The raindrop on the end of a finger."
    ],
    {
     "choice": [
      {
       "t": "Open Door. Be the door for everyone.",
       "note": "On the eve, you chose to be an open door: your friends hit 25% harder. This choice is permanent.",
       "set": {
        "p2_gift_opendoor": 1
       },
       "steps": [
        {
         "gift": "opendoor"
        },
        [
         "nar",
         "{N} decides to be what he is. A Door. Not a locked one, and not one that only opens for him. One that stands open, so anyone near him can walk through and be more than they were."
        ],
        [
         "nar",
         "He feels it settle in him, like a key turning the right way for once."
        ],
        [
         "a8_aran",
         "Good choice. Doors are for other people. That's the whole point of them."
        ]
       ]
      },
      {
       "t": "Hold. Pia's way.",
       "note": "On the eve, you chose to hold, Pia's way: a short freeze on hit. This choice is permanent.",
       "set": {
        "p2_gift_hold": 1
       },
       "steps": [
        {
         "gift": "hold"
        },
        [
         "nar",
         "{N} decides to keep what he learned in Canal Street. Pia's way. Not gripping. Just there. Hit something, and for a moment, it stays still, like a raindrop that likes where it is."
        ],
        [
         "nar",
         "He feels it settle in him, quiet and cool."
        ],
        [
         "a8_aran",
         "She'd have said you were copying."
        ],
        [
         "me",
         "She'd have been right."
        ]
       ]
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "They're still sitting there at midnight, when the Deepling in the harbour breathes out."
    ],
    [
     "nar",
     "The organ note goes through the whole city. Every window shakes. And then, from somewhere far out to sea, past the white ships, past the edge of the world, another note answers it. And another. Deep-houses. Dozens of them. Hundreds. Calling across the dead flat water in the dark."
    ],
    [
     "nar",
     "Every lamp on the hill leans. All of them, at once, every flame, like grass in a wind, pointing the same way. Out to sea."
    ],
    [
     "nar",
     "{N} stands up."
    ],
    [
     "nar",
     "Far out, on the edge of the world, where the sea meets the sky, a light is coming up out of the water. A thin line of it. Pale gold. Rising. Higher than a mast. Higher than the lamp tower. Higher than the Collegium hill."
    ],
    [
     "nar",
     "It goes up and up into the night, straight as a candle, and doesn't stop."
    ],
    [
     "nar",
     "A stem."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a25_cellars",
   "name": "Wet Cellars",
   "giver": "odile",
   "tip": "Something has been coming up through the drains into the cellars on Lamp Street. Clear them out. The first lamp you light brings a friend down. The rest heal you.",
   "req": 61,
   "area": "charter",
   "tier": 89,
   "mission": "clear",
   "style": "rally",
   "rally": [
    "teo",
    "hanne"
   ],
   "waves": [
    [
     [
      "rootspawn",
      18
     ]
    ],
    [
     [
      "rootspawn",
      16
     ],
     [
      "rooteel",
      6
     ]
    ],
    [
     [
      "rootspawn",
      24
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 5080,
    "xp": 10600
   },
   "bg": "charter",
   "intro": [
    {
     "L": "me",
     "R": "odile"
    },
    [
     "odile",
     "My lodgers won't go down for coal. They say the cellar breathes at night."
    ],
    [
     "me",
     "Cellars don't breathe."
    ],
    [
     "odile",
     "That's what I said. Then I went down with a candle. Bring a bigger one."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "odile"
    },
    [
     "nar",
     "The last of them is wedged in the coal chute, swollen and pale. {N} stamps the iron chute-lid down on it, and keeps stamping until it stops pushing back, and the coal under it is wet and black and still."
    ],
    [
     "odile",
     "Rent's paid for the month. Don't tell my lodgers I said that."
    ]
   ]
  },
  {
   "id": "j_a25_nets",
   "name": "Torn Nets",
   "giver": "a3_pim",
   "tip": "Eels have been tearing the harbour nets to rags. Keep them off the boats while the crews haul in what's left.",
   "req": 62,
   "area": "harbourdusk",
   "tier": 89,
   "mission": "survive",
   "time": 50,
   "style": "rally",
   "rally": [
    "p2_ulla",
    "bran"
   ],
   "waves": [
    [
     [
      "rooteel",
      16
     ]
    ],
    [
     [
      "rooteel",
      18
     ],
     [
      "rootspawn",
      8
     ]
    ],
    [
     [
      "rooteel",
      24
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 5120,
    "xp": 10700
   },
   "bg": "harbourdusk",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "Every net in the harbour, shredded. Not bitten. Shredded, like someone was angry at them."
    ],
    [
     "me",
     "Eels?"
    ],
    [
     "a3_pim",
     "Big ones. Hold them off while the crews pull in. And don't fall in. I'm not fishing you out again."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The biggest eel gets itself tangled in a torn net, thrashing. The crews haul the net up tight against the hull, and it drowns in the air, twisting slower and slower, until it hangs there like wet rope."
    ],
    [
     "a3_pim",
     "Half a catch. Better than none. Supper's on me. Small supper."
    ]
   ]
  }
 ],
 "pits": []
});})();
