/* MEASURED - Part Two, act XXVIII: The Asking, chapters 193-200. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a27",
 "cast": {},
 "bosses": {
  "a28_bloom": {
   "lives": true,
   "name": "The Bloom",
   "title": "The Flower's heart, wild with fear",
   "draw": "wraith",
   "bid": "a28_bloom",
   "hp": 214500,
   "dmg": 487,
   "spd": 60,
   "r": 74,
   "s": 5.0,
   "col": "#ffd6ea",
   "bul": "#fff3b0",
   "pat": [
    "ring",
    "spiral",
    "rain",
    "summon:petalguard",
    "beam",
    "fan",
    "summon:unlit",
    "ring"
   ]
  }
 },
 "chapters": [
  {
   "id": "c193",
   "act": 28,
   "title": "What It Wants",
   "req": 100,
   "blurb": "A well, a fin held open, and pictures from something very big.",
   "steps": [
    {
     "title": "What It Wants"
    },
    {
     "bg": "flowerheart"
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
     "The heart opens the way a hand does when you stop making a fist. Slowly. A fold at a time."
    ],
    [
     "nar",
     "{N} doesn't get up. He's still kneeling in the sap with Dad's cane across his knees. He watches the folds peel back, gold and pink and wet, and he waits for something terrible to come out."
    ],
    [
     "nar",
     "Nothing comes out."
    ],
    [
     "nar",
     "Inside the heart there's a hole. A round well, wide as the Hall floor, going straight down. The walls of it shine. And far down, so far it makes his stomach turn, there's a circle of sea. Gold sea. The bottom of the whole stem, all the way down at the water."
    ],
    [
     "nar",
     "All round the inside of the well, set into the shining walls like seeds in a cut fig, there are dark round shapes. Thousands of them. Each one the size of a fist. Each one very slowly turning."
    ],
    [
     "a10_seren",
     "What are those?"
    ],
    [
     "me",
     "I don't know."
    ],
    [
     "a10_seren",
     "You've got the face you get when you do know."
    ],
    [
     "nar",
     "He does, a bit. He's felt it with his hands on the heart. Not hunger. Not anger. Something more like a held breath."
    ],
    [
     "me",
     "They're seeds."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Oke crouches at the edge of the well and looks down. Then she signs, very small, so only he can see."
    ],
    [
     "p2_oke",
     "[She signs] Something is coming up."
    ],
    [
     "nar",
     "It's coming up from the gold water at the bottom. A dark shape. Long and smooth. Rows of soft blue lights down its side. It's swimming straight up the inside of the stem, the way a fish comes up a waterfall, slowly, carefully, as if the water were stairs."
    ],
    [
     "nar",
     "Slow, slow, fast. Slow, slow, fast."
    ],
    [
     "me",
     "That's the Deepling."
    ],
    [
     "a10_seren",
     "How is it getting up here? That's half a mile."
    ],
    [
     "me",
     "I don't think it's swimming. I think it's being carried."
    ],
    [
     "nar",
     "The Deepling comes up and up until its head is level with the rim of the well, and its great eye is right there, a cartwheel of black with a blue ring round it. It looks at {N}. The harpoon wound in its side has healed into a pale star."
    ],
    [
     "nar",
     "It lifts its fin out of the gold and holds it open. Palm up. Waiting."
    ],
    [
     "nar",
     "{N} looks at the cane in his hands. He doesn't want to put it down. He doesn't want to touch anything ever again."
    ],
    [
     "a10_seren",
     "I'll hold it."
    ],
    [
     "me",
     "You'll drop it."
    ],
    [
     "a10_seren",
     "I have never dropped a single thing in my life that I didn't mean to drop. Give it here."
    ],
    [
     "nar",
     "He gives her the cane. She holds it like a sword at rest, point down, both hands on the handle. He gets up. His knees crack. He walks to the edge and puts his hand flat on the Deepling's fin."
    ],
    {
     "if": "a16_tight",
     "then": [
      {
       "music": "story"
      },
      [
       "nar",
       "The Door opens, and he grabs. He can't help it. It's what he did in the Deep, years ago, when it all came into him at once and he held on so tight it burned. Not one drop."
      ],
      [
       "nar",
       "The Deepling flinches. The whole well flinches. The seeds in the walls stop turning."
      ],
      [
       "think",
       "Too tight. Too tight. Let go a bit. It's not a fire. It's not going anywhere."
      ],
      [
       "nar",
       "He opens his fingers on the fin, a little. Not dropping. Just not squeezing. It takes everything he's got. He's never been good at this part."
      ],
      [
       "nar",
       "The seeds start turning again."
      ]
     ],
     "else": [
      {
       "music": "story"
      },
      [
       "nar",
       "The Door opens, and he doesn't grab. He just lets it lean on him. The way it leaned on him in the Deep, years ago, when he held it like a hurt bird and it stopped thrashing."
      ],
      [
       "nar",
       "The Deepling knows that. He can feel it knowing. Its lights go slow and even. All round the well, the seeds turn a little faster, like heads turning toward a voice they know."
      ]
     ]
    },
    [
     "nar",
     "And then it's not the Deepling talking any more."
    ],
    [
     "nar",
     "It's something under the Deepling. Under the stem. Under the sea. The Deepling is only the mouth. What's speaking is so big that {N} can't see the edge of it, the way you can't see the edge of the sky when you lie on your back in a field."
    ],
    [
     "nar",
     "The Root."
    ],
    [
     "nar",
     "It talks in pictures. But they're clearer now, much clearer than in the harbour. Like it's had time to practise."
    ],
    [
     "nar",
     "A white hook going into a green stem, and the stem bleeding gold. Again. Again. A thousand years of hooks."
    ],
    [
     "nar",
     "A white post in a wall, with a chain on it, and the chain going down into the sea, and pulling."
    ],
    [
     "nar",
     "A long knife. Crane's knife. Going into the root floor. Cut, cut, cut."
    ],
    [
     "me",
     "I know. I know they did. I'm sorry."
    ],
    [
     "nar",
     "Then a new picture. A flower opening, huge, over all the sea. And out of it, like dust off a dandelion clock, the seeds. Going out on the gold water. Every way at once. To every shore."
    ],
    [
     "me",
     "That's what you want? To send them out?"
    ],
    [
     "nar",
     "Yes. A warm feeling, like the sun on your back."
    ],
    [
     "me",
     "Last time you did that, the world drowned."
    ],
    {
     "choice": [
      {
       "t": "Ask it what it wants. Just that.",
       "note": "You asked the Root what it wanted.",
       "set": {
        "p2_root_want": 1
       },
       "steps": [
        [
         "me",
         "What do you want? Not what you're doing. What do you want?"
        ],
        [
         "nar",
         "The pictures stop. For a long moment there's nothing. Just the blue lights going slow, slow, fast."
        ],
        [
         "nar",
         "Then a hand. An open hand. And another hand, coming to meet it. Not grabbing. Not taking. Asking. And the first hand giving."
        ],
        [
         "nar",
         "{N} understands, and it goes through him like cold water."
        ],
        [
         "me",
         "Nobody's ever asked you. Not once. In all that time. They just pruned you. Or chained you. Or stole from you. Like Dad did."
        ],
        [
         "nar",
         "The warm feeling again. Not angry. Just tired. Very, very old and tired."
        ]
       ]
      },
      {
       "t": "Ask it why the world drowned last time.",
       "note": "You asked the Root why the world drowned.",
       "set": {
        "p2_root_why": 1
       },
       "steps": [
        [
         "me",
         "Why did it drown? Last time. Did you mean it?"
        ],
        [
         "nar",
         "A picture, fast and ugly. White sails, first ones, very old. Men on the decks with scoops and buckets, fighting each other to get at the seeds as they come down. Everyone grabbing. Nobody asking. The seeds going into the wrong water, and the wrong water swelling and swelling."
        ],
        [
         "nar",
         "Then the same flower, and the same seeds, but going out slowly. One here. One there. Each one landing in an open hand."
        ],
        [
         "me",
         "You didn't mean it. They grabbed. They grabbed so hard it all came out at once."
        ],
        [
         "nar",
         "The warm feeling. Yes. Tired. Very, very old and tired."
        ]
       ]
      }
     ]
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "The well shudders."
    ],
    [
     "nar",
     "Down at the bottom, the gold water shoves up, and the Deepling slides back a body's length. Out of the shining walls, out of the folds of the opened heart, the Flower's fear comes crawling. It doesn't trust them. It can't. Every hand that's ever reached in here has held a hook."
    ],
    [
     "nar",
     "Thin pale guards with no faces. Dark crawling things from the root. Shapes like burnt-out lamps that drink the light around them."
    ],
    [
     "nar",
     "But something else is coming up the well too. Little sparks. Gold ones. Rising up the stem from somewhere far below, from the sea, drifting up the well like bubbles in a glass."
    ],
    [
     "nar",
     "{N} can feel where they're from. Home. The tower. A lamp going long, short, short. Somebody at home is giving already."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c193b1",
      "name": "The Opened Heart",
      "area": "flowerheart",
      "tier": 97,
      "mission": "clear",
      "style": "given",
      "waves": [
       [
        [
         "petalguard",
         10
        ],
        [
         "unlit",
         12
        ]
       ],
       [
        [
         "rootspawn",
         16
        ],
        [
         "petalguard",
         8
        ]
       ],
       [
        [
         "unlit",
         14
        ],
        [
         "petalguard",
         10
        ]
       ]
      ],
      "tip": "The Flower's fear is coming out of the walls. Catch the gold sparks rising from home. The Count fills and your hits get stronger."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last faceless guard crumples at the rim of the well. Its petals tear down the middle and it folds into the gold and goes under, and the sap closes over it without a ripple. A burnt-lamp thing tries to crawl away up the wall. Oke catches it by what would be its neck and it comes apart in her hands like wet ash."
    ],
    [
     "nar",
     "{N} sits down on the edge of the well with his feet over the drop. He's breathing hard. The sparks from home are still coming up, a few at a time, and some of them have stuck to him. They're warm."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren sits next to him. She puts the cane back across his knees without a word."
    ],
    [
     "a10_seren",
     "Well? What does the giant flower want?"
    ],
    [
     "me",
     "It's not a flower. Not really. It's a plant. Plants want to grow. That's all it's doing. It's seeding."
    ],
    [
     "a10_seren",
     "And the seeds drown everybody."
    ],
    [
     "me",
     "Only if everybody grabs. It wants to be asked. That's the whole thing. That's all it ever wanted."
    ],
    [
     "a10_seren",
     "So ask it. You're good at asking. It's the only thing you're good at, apart from falling off things."
    ],
    [
     "me",
     "I did ask. It doesn't want me."
    ],
    {
     "gain": {
      "gold": 5720,
      "xp": 19160
     }
    },
    [
     "log",
     "The heart opened. Inside is a well all the way down to the sea, and the walls are full of seeds."
    ],
    [
     "log",
     "The Deepling came up the well. The Root talked through it. It isn't hungry. It's seeding."
    ],
    [
     "log",
     "For a thousand years it's been pruned, chained and cut. Nobody ever asked it."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "He puts his hand on the Deepling's fin again, and the last picture comes. Slowly. Carefully. Like the Root is choosing it."
    ],
    [
     "nar",
     "One open hand. His hand. He'd know it anywhere."
    ],
    [
     "nar",
     "Then the one hand gets smaller and smaller and smaller, until it's a dot. And all round the dot, more dots. Thousands. Then a long line of little marks, like the tally Teo scratches on the wall when he's counting crates. The line goes on and on. And at the end of it, an empty space."
    ],
    [
     "nar",
     "It's not one hand it wants. One hand is what a thief has. One hand is what a beggar has."
    ],
    [
     "nar",
     "It wants to be asked by everyone it feeds. And it wants it counted."
    ],
    [
     "nar",
     "{N} tells Seren. She listens with her jaw tight, looking down the well at the gold circle of sea."
    ],
    [
     "a10_seren",
     "Everyone. Every shore. Every person with a lamp."
    ],
    [
     "me",
     "Yes."
    ],
    [
     "a10_seren",
     "They're not here, {N}. It's you and me and Oke and a fish. Ask who?"
    ],
    [
     "nar",
     "He looks down the well. Down at the bottom, half a mile below, where the stem meets the sea, there's a tiny light on the gold water. Then another. Then another. Lamps. Coming from every way at once, on boats, on rafts, across the sea."
    ],
    [
     "nar",
     "And on the very edge of the world, on a tower at a harbour mouth, a light is blinking. Long, short, short."
    ],
    [
     "nar",
     "It's Teo. He's counting."
    ]
   ]
  },
  {
   "id": "c194",
   "act": 28,
   "title": "The Count",
   "req": 100,
   "blurb": "A voice down a pipe, a long list, and somebody asking about one more name.",
   "steps": [
    {
     "title": "The Count"
    },
    {
     "bg": "flowerheart"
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
     "The sparks start coming up the well properly at midnight."
    ],
    [
     "nar",
     "Not a few at a time any more. A stream of them. Gold and silver and blue and iron-grey, rising out of the circle of sea half a mile down, up through the hollow stem, faster and faster, like bubbles in a pan that's coming to the boil."
    ],
    [
     "nar",
     "{N} is lying on his front at the rim with his arms over the edge. He's the only one who can feel them properly. Every spark that goes past his hands is warm. And every one of them is somebody."
    ],
    [
     "nar",
     "He doesn't know how he knows. He just does. It's like when you're half asleep in a house and you can tell who's walking on the stairs by the sound of their feet. That one's an old man. That one's a girl younger than Fen. That one's somebody who's never given anything in their life and is scared they're doing it wrong."
    ],
    [
     "a10_seren",
     "You're smiling."
    ],
    [
     "me",
     "Am I?"
    ],
    [
     "a10_seren",
     "It's horrible. Stop it."
    ],
    [
     "nar",
     "He doesn't stop."
    ],
    [
     "nar",
     "Then, under the sparks, very small, like a voice at the far end of a drainpipe, he hears Teo."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "He's not really hearing him. Teo is on the harbour tower, half the sea away. But the light is coming from there, and Teo is reading the count out loud while it comes, and the sound of it is in the light somehow. Folded into it. Like a smell in a coat."
    ],
    [
     "teo",
     "Box one. The Saltgate. Canal Street, every house. Lantern Row, every house but number nine, and number nine is empty. The cellar table. The Collegium. The Hall."
    ],
    {
     "if": "p2_thaw",
     "then": [
      [
       "teo",
       "Box two. Kell. Both halves of Kell. Elder Brannoch says he'll give, but only if somebody writes down that he said it was a stupid idea."
      ],
      [
       "nar",
       "{N} laughs out loud, into the well. Oke looks at him like he's gone mad."
      ]
     ],
     "else": [
      [
       "teo",
       "Box two. Kell. Brannoch said no. But half of Kell didn't ask him. They lit the ice-holes anyway and flashed their number from the hunting camp. Ulla's cousins did the shutter."
      ],
      [
       "nar",
       "{N} laughs out loud, into the well. Oke looks at him like he's gone mad."
      ]
     ]
    },
    [
     "teo",
     "Box three. Hush."
    ],
    [
     "nar",
     "The light coming up the well changes. Thinner. Shaking. Hush never had much light. A few fires. A few lamps from the boats. They're giving what little they got, back."
    ],
    [
     "nar",
     "{N} puts his face down on his arms."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Oke kneels down next to him. She puts her hand flat on the rim of the well, next to his, as if she might be able to feel it too if she tries hard enough. She can't. He can see her not feeling it."
    ],
    [
     "p2_oke",
     "[She signs] Tell me. What are they like?"
    ],
    [
     "me",
     "Small. Shaky. Like somebody holding out a cup with both hands because they're scared of spilling it."
    ],
    [
     "p2_oke",
     "[She signs] That is my people. We have never had a cup before."
    ],
    [
     "me",
     "There's one that's really slow. It keeps stopping on the way up. Like it wants to go back down."
    ],
    [
     "nar",
     "Oke thinks about that. Then her hands move, quick and sure, and her mouth does the thing it does instead of laughing."
    ],
    [
     "p2_oke",
     "[She signs] That is my uncle. He has never done anything quickly in his life. Not even be born. Ask my grandmother."
    ],
    [
     "nar",
     "{N} laughs so hard he nearly goes over the edge. Seren grabs his belt."
    ],
    {
     "if": "a11_marrow_counts",
     "then": [
      [
       "nar",
       "And Teo is reading it the way Marrow taught him. Not just the numbers. The names. Every one he's got. He's not leaving anybody behind a crate."
      ],
      [
       "teo",
       "Hush. Fen. Everyone from Fen's fire. Oke's three cousins. The old man by the north fire who doesn't have a name, so he says I should write Old Man By The North Fire, so I have."
      ],
      [
       "nar",
       "Every name Teo says, the light comes up thicker. Like the name makes it heavier. Like being said out loud is part of the gift."
      ]
     ],
     "else": [
      [
       "nar",
       "Teo reads it fast. Numbers, mostly. Shore, count, next shore. He always reads fast when he's scared."
      ],
      [
       "teo",
       "Hush. One hundred and six. That's all of them. Every single one."
      ]
     ]
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "The Flower feels it too."
    ],
    [
     "nar",
     "The walls of the well jerk. The seeds in them all spin at once, like a crowd turning its heads. And the heart's fear comes back, harder. Pale guards peel off the folds of the heart with their arms out. Burnt-lamp things come crawling up the walls toward the stream of sparks, to drink it before it gets anywhere."
    ],
    [
     "nar",
     "{N} gets up."
    ],
    [
     "nar",
     "Seren is already up, sword out, standing over the cane where she's put it on the root floor. Oke has her glass knife."
    ],
    [
     "a10_seren",
     "Do your thing. We'll do ours."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c194b1",
      "name": "The Count Comes Up",
      "area": "flowerheart",
      "tier": 97,
      "mission": "survive",
      "style": "given",
      "time": 70,
      "waves": [
       [
        [
         "unlit",
         14
        ],
        [
         "petalguard",
         8
        ]
       ],
       [
        [
         "unlit",
         16
        ],
        [
         "rootspawn",
         10
        ]
       ],
       [
        [
         "petalguard",
         12
        ],
        [
         "unlit",
         14
        ]
       ]
      ],
      "tip": "The giving is coming up the well and the Flower's fear wants to drink it. Catch the sparks before they do. The Count fills and your hits grow."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "A burnt-lamp thing gets its mouth on a spark right at the rim. {N} catches it by the back and pulls, and it tears like old cloth, and the spark it was drinking spills out of it and floats up past his face. He doesn't let go until there's nothing left in his hands but grey dust."
    ],
    [
     "nar",
     "The last pale guard goes over the edge. It falls the whole half mile without a sound."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo's voice is still coming up with the light. Box after box. Calder. Iron Row. Shaft Forty, six hundred, no words. The three shores nobody knew, giving in their slow copied code. A whale-boat crew from somewhere with ice on its sails who just flash a number and nothing else."
    ],
    [
     "nar",
     "Then Teo stops. The light keeps coming, but his voice stops."
    ],
    [
     "nar",
     "When it starts again it's different. Slower."
    ],
    [
     "teo",
     "The dead. Saltmere. Two thousand and eleven. They asked if they could. Hester said I should write down that nobody had to ask them twice."
    ],
    [
     "teo",
     "I'm putting the others in too. The ones from before. They gave already, so they count."
    ],
    [
     "teo",
     "Orrel. Maud Vey. Abel Grell. Pia Vey."
    ],
    [
     "nar",
     "{N} doesn't move."
    ],
    [
     "nar",
     "He thinks of Pia at the canal, with her hands out and the tide stopped dead in front of her, and a row of little kids watching with their mouths open. She'd hate this. Being read out in a list. She'd say it in that voice. Obviously. She'd be pleased anyway. She'd pretend she wasn't."
    ],
    [
     "teo",
     "And the ones who aren't here because they went. Seren. Oke. Ulla, and Ulla's dogs, because Ulla says the dogs gave too, and I'm not arguing with Ulla. {N}'s friends at the stem. They gave by going. That counts. I've decided it counts."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren has gone a funny colour."
    ],
    [
     "a10_seren",
     "He put me in."
    ],
    [
     "me",
     "He puts everyone in. It's his thing."
    ],
    [
     "a10_seren",
     "I was horrible to all of you. For years. On purpose."
    ],
    [
     "me",
     "He knows. He put you in anyway. That's also his thing."
    ],
    [
     "nar",
     "Seren looks down the well for a long time. Then she turns her back on it and goes to stand guard by the cane again, and doesn't say anything else for a while, and {N} doesn't make her."
    ],
    [
     "teo",
     "There's one more name. Mom's here. She says it's up to you."
    ],
    {
     "choice": [
      {
       "t": "Count Dad. Out loud. He'd hate it.",
       "note": "You had Teo count Dad, out loud.",
       "set": {
        "p2_count_dad": 1
       },
       "steps": [
        [
         "me",
         "Count him."
        ],
        [
         "nar",
         "He knows Teo can't hear him. He says it anyway, into the light, as hard as he can. Count him. Count him. And somehow, half a mile down and half a sea away, it gets there."
        ],
        [
         "teo",
         "Aran Vey. Lamp-man. Gave everything."
        ],
        [
         "nar",
         "It's the shortest thing Teo has said all night. The light that comes up the well after it is very warm."
        ]
       ]
      },
      {
       "t": "Don't count Dad. He gave it back. That's different.",
       "note": "You didn't count Dad. He gave it back, which is different.",
       "set": {
        "p2_count_nodad": 1
       },
       "steps": [
        [
         "me",
         "No. Leave him off."
        ],
        [
         "nar",
         "He knows Teo can't hear him. But Mom can. Mom always knows."
        ],
        [
         "teo",
         "Mom says you're right. She says he wasn't giving. He was paying back. She says that's his business and the Root's, and not the count's."
        ],
        [
         "nar",
         "And under that, so faint he nearly misses it, he hears Mom laugh. Once. Wet and short."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 5760,
      "xp": 19280
     }
    },
    [
     "log",
     "The giving came up the stem at midnight. I could feel every spark. Every one was somebody."
    ],
    [
     "log",
     "Teo read the count from the tower. Every shore. The Saltmere dead asked if they could."
    ],
    [
     "log",
     "He counted the ones who'd already given. Orrel. Maud. Grell. Pia."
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
     "Teo finishes at four in the morning. The last box. His voice is hoarse."
    ],
    [
     "teo",
     "That's it. That's all of it. That's everybody I've got."
    ],
    [
     "nar",
     "Then, quieter, the way he talks when he thinks nobody's listening:"
    ],
    [
     "teo",
     "I counted it four times. I'm going to count it a fifth. Mom says go to bed. I'm not going to bed."
    ],
    [
     "nar",
     "{N} can picture him exactly. On the cold stone floor of the lamp room, cross-legged, with the Ledger open on his knees and a stub of pencil behind each ear, because he always loses the first one. Hanne asleep against the wall. Mom in the doorway with a blanket she'll put over him in ten minutes whether he likes it or not."
    ],
    [
     "nar",
     "The sparks still float up for a while after, the slow ones, the stragglers, the people who gave late because they couldn't make up their minds. Then even they stop."
    ],
    [
     "nar",
     "{N} goes to the Deepling and puts his hand on its fin."
    ],
    [
     "nar",
     "The picture comes at once, like the Root was waiting with it ready. The long line of little marks, like a tally on a wall. It's much longer than before. It goes on and on and on, further than he can follow."
    ],
    [
     "nar",
     "And at the end of it, there's still a space."
    ],
    [
     "nar",
     "Small. A finger's width. But there."
    ],
    [
     "a10_seren",
     "Well?"
    ],
    [
     "nar",
     "{N} takes his hand away. It's shaking. Not from tiredness."
    ],
    [
     "me",
     "It's not enough. Everyone gave. Everyone. And it's still short."
    ]
   ]
  },
  {
   "id": "c195",
   "act": 28,
   "title": "The Bloom",
   "req": 100,
   "blurb": "Everybody gave, and it's still one short. Who didn't get asked?",
   "steps": [
    {
     "title": "The Bloom"
    },
    {
     "bg": "flowerheart"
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
     "The Flower knows it's short before {N} says it out loud."
    ],
    [
     "nar",
     "It starts at the bottom. A shudder that comes up the stem from the sea, through the root floor, through the soles of his feet. The seeds in the walls of the well stop turning. Every one of them goes still at once, the way birds go still before a storm."
    ],
    [
     "nar",
     "Then they start to rattle."
    ],
    [
     "a10_seren",
     "What's it doing?"
    ],
    [
     "me",
     "It's going to open anyway. It can't stop. It's like a sneeze. It's been holding it in for a thousand years."
    ],
    [
     "a10_seren",
     "And if it opens short?"
    ],
    [
     "me",
     "Then they go out like last time. Everywhere. All at once. And everybody grabs."
    ],
    [
     "nar",
     "The folds of the heart start to peel back further. Wider than they've ever been. The pink and gold pulls away from the well like lips pulling back from teeth. And the gold sap that runs over the root floor starts to climb, uphill, toward the opening, pulled by something."
    ],
    [
     "nar",
     "Oke grabs {N}'s sleeve and points at the well."
    ],
    [
     "nar",
     "Something is coming up it. Not the Deepling. The Deepling has backed away down the shaft, scared, its lights going fast, fast, fast."
    ],
    [
     "nar",
     "What's coming up is the heart's heart. The bit of the Flower that's under all the folds. A huge round knot of petals and seeds and gold, as big as a house, spinning on itself, and screaming. Not with a mouth. With everything. {N} can feel it in his back teeth. It's the sound a lamp would make if a lamp could panic."
    ],
    [
     "nar",
     "The Bloom."
    ],
    [
     "nar",
     "It rises out of the well and hangs over the root floor, turning, shedding gold."
    ],
    [
     "a10_seren",
     "Tell me we don't have to kill that."
    ],
    [
     "me",
     "We don't. We can't. If it dies, every lamp in the world goes out."
    ],
    [
     "a10_seren",
     "Wonderful. Then what do we do?"
    ],
    [
     "me",
     "We find what's missing. Before it finishes opening."
    ],
    {
     "music": "story"
    },
    [
     "nar",
     "He thinks. He makes himself think, with the Bloom screaming over his head and the sap climbing past his boots."
    ],
    [
     "nar",
     "Everyone gave. Every box on Teo's page. Every shore on Orrel's map, and three that weren't. The dead. The ones who were gone already."
    ],
    [
     "nar",
     "And it's still short. By a finger's width."
    ],
    [
     "nar",
     "His head is full of Teo's voice. Box after box. Name after name. He goes through them the way you go through your pockets for a key, faster and faster, the same pockets over and over."
    ],
    [
     "a10_seren",
     "Who isn't on the page?"
    ],
    [
     "me",
     "Nobody. Teo had everybody."
    ],
    [
     "a10_seren",
     "Teo had everybody who was asked. Who didn't get asked?"
    ],
    [
     "nar",
     "{N} looks at her."
    ],
    [
     "nar",
     "Seren isn't looking at him. She's looking out through a gap in the folds, down at the sea at the foot of the stem. At the white ships. Sallow's eleven, with the Comptroller's lantern. And past them, broken and drifting, what's left of Crane's."
    ],
    [
     "a10_seren",
     "They never asked anybody, those people. Not once in a thousand years. So nobody ever asked them either. It works both ways, {N}. You should know. You're the one who's always on about it."
    ],
    [
     "nar",
     "It goes through him like the first cold of the sea."
    ],
    [
     "nar",
     "The Tithe isn't on Orrel's map. It was never a shore. It was where the taking went. Nobody flashed the Asking Ledger at the white ships. Why would you? They were the ones you were asking about."
    ],
    [
     "nar",
     "He runs to the edge of the well. The Deepling is down there, a long way down, lights flickering."
    ],
    [
     "me",
     "Come up. Please. I need you to take something down."
    ],
    {
     "choice": [
      {
       "t": "Ask every white ship. Even what's left of Crane's.",
       "note": "You asked every white ship, even Crane's.",
       "set": {
        "p2_ask_all": 1
       },
       "steps": [
        [
         "nar",
         "The Deepling comes up the well, slow, scared, close enough to touch. He puts both hands on its fin and he asks. Not the Root this time. The ships."
        ],
        [
         "me",
         "Every one. Sallow's. Crane's. The ones who turned and the ones who didn't. The men who held the hooks. Everybody. Same as everybody else."
        ],
        [
         "nar",
         "The Deepling takes it. He can feel it taking it, the way you feel someone take a letter out of your hand. Then it turns and dives, straight down, a long dark shape getting smaller and smaller in the gold."
        ]
       ]
      },
      {
       "t": "Ask the ships that turned. Not Crane's.",
       "note": "You asked only the white ships that had turned.",
       "set": {
        "p2_ask_turned": 1
       },
       "steps": [
        [
         "nar",
         "The Deepling comes up the well, slow, scared, close enough to touch. He puts both hands on its fin and he asks. Not the Root this time. The ships."
        ],
        [
         "me",
         "Sallow's ships. The ones that turned. The ones who came. Not Crane's. Crane's men had their chance."
        ],
        [
         "nar",
         "The Deepling takes it. It's slower to take it than he expected. Then it turns and dives, straight down, a long dark shape getting smaller and smaller in the gold."
        ]
       ]
      }
     ]
    },
    {
     "music": "boss"
    },
    [
     "nar",
     "The Bloom has stopped turning. It's facing him."
    ],
    [
     "nar",
     "It doesn't have a face. But it has a front, now, the way a storm has a front. Every petal on it is pointing at the small person at the edge of its well who keeps sending things down it."
    ],
    [
     "nar",
     "It comes at him."
    ],
    [
     "nar",
     "Seren steps up on his left, sword low. Oke picks up the cane and backs off to the far roots with it held tight against her chest, because somebody has to keep it out of the sap, and she's decided it's her."
    ],
    [
     "a10_seren",
     "For the record. I don't know how to fight a flower without killing it."
    ],
    [
     "me",
     "Hit it gently."
    ],
    [
     "a10_seren",
     "That's not a thing. You've just made that up."
    ],
    [
     "me",
     "Hit it the way you'd hit me."
    ],
    [
     "a10_seren",
     "Oh. That I can do."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c195b1",
      "name": "The Bloom",
      "area": "flowerheart",
      "tier": 98,
      "mission": "boss",
      "style": "given",
      "boss": "a28_bloom",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "petalguard",
         10
        ],
        [
         "unlit",
         10
        ]
       ],
       [
        [
         "petalguard",
         12
        ],
        [
         "rootspawn",
         10
        ]
       ]
      ],
      "tip": "The Flower's heart, wild with fear. You can't kill it. Catch every spark of giving that comes up the well, fill the Count, and wear its fear down."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The Bloom drops onto the root floor so hard it splits the gold. Petals come off it in sheets. It's not hurt, exactly. It's just tired. It's been screaming too long. Its seeds rattle like teeth."
    ],
    [
     "nar",
     "And up the well, a new kind of light is coming."
    ],
    [
     "nar",
     "White. Cold white, the colour of a weight in a grey glove. But warm, too, underneath. Rising slow and careful, the way people do things the first time."
    ],
    [
     "nar",
     "The white ships are giving."
    ],
    [
     "nar",
     "{N} can feel them going past his hands. A marine who has never in his life been asked for anything. A clerk. A ship's cook. An old woman with a shawl, who gives exactly what she said she would and not one spark more, and he knows who that is without being told."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      [
       "nar",
       "And someone very precise. Someone who doesn't waste a single move, even when he's giving. Mercer. One spark, perfectly round."
      ]
     ]
    },
    {
     "if": "p2_ask_all",
     "then": [
      [
       "nar",
       "And then, last of all, a handful of thin, shaking sparks from the broken ships. Crane's men. The ones still alive in the water. Nobody made them. They were just asked."
      ]
     ]
    },
    [
     "nar",
     "The Count goes up. {N} can feel it filling, like a cup under a tap."
    ],
    [
     "nar",
     "He puts his hand on the Deepling as it comes back up the well, and looks at the picture."
    ],
    [
     "nar",
     "The long line of marks. It reaches almost to the end now. Almost."
    ],
    [
     "nar",
     "There's a gap left. A tiny one. The width of one mark."
    ],
    [
     "nar",
     "One."
    ],
    [
     "me",
     "Who's left? Everybody's given. Who's left?"
    ],
    [
     "nar",
     "Seren is looking at him in a way he doesn't like."
    ],
    [
     "a10_seren",
     "You've spent your whole life putting other people's light through your hands. You're the Door. Everything goes through you. Has anybody ever counted you?"
    ],
    [
     "nar",
     "{N} opens his mouth. Shuts it."
    ],
    [
     "nar",
     "Nobody has. Not in the count. He's never been on the list. He's always been the one holding the list."
    ],
    [
     "nar",
     "And he's got one. He kept one. At the bottom of the Deep, when he gave everything back, he kept one spark, and it laughed at him, and he's carried it ever since like a coin in the lining of a coat. He never told anyone. He didn't think anyone knew."
    ],
    {
     "gain": {
      "gold": 5800,
      "xp": 19400
     }
    },
    [
     "log",
     "Everyone gave and it was still short. Seren worked it out. Nobody had ever asked the white ships."
    ],
    [
     "log",
     "I sent the Deepling down with the ask. The white ships gave. Even Sallow. It was still one short."
    ],
    [
     "log",
     "I had one spark left. The one I kept at the bottom of the Deep. I'd never been on the list."
    ],
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "He walks to the Bloom. It doesn't come at him. It's lying in the sap, panting gold, watching him with no eyes."
    ],
    [
     "nar",
     "He holds out his hand. Palm up. There's nothing in it. Then there is. One small spark, warm and a bit lopsided, the same as it was at the bottom of the Deep."
    ],
    [
     "me",
     "It's mine. I'm asking you to take it. Count me."
    ],
    [
     "nar",
     "The spark goes. He feels it go. A tiny thing. Like losing a tooth."
    ],
    [
     "nar",
     "Far away, on a tower, Teo makes one more mark."
    ],
    [
     "nar",
     "The Bloom stops shaking."
    ],
    [
     "nar",
     "It doesn't happen all at once. It goes slow, the way a crying kid goes quiet. The petals stop rattling. The screaming in his teeth drops to a hum, then to nothing. The gold settles. The seeds in the walls of the well start to turn again, slowly, every one, all together, calm."
    ],
    [
     "nar",
     "It calms."
    ]
   ]
  },
  {
   "id": "c196",
   "act": 28,
   "title": "The Lamp-Man",
   "req": 100,
   "blurb": "A slide, a saw, a crate in a doorway, and a flame on a fin.",
   "steps": [
    {
     "title": "The Lamp-Man"
    },
    {
     "bg": "flowerheart"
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
     "The Bloom sinks back down the well in the grey before dawn. Slowly. Like a big animal lying down in straw. The folds of the heart stay open over it, but loose now, soft, the way your hand goes when you're nearly asleep."
    ],
    [
     "nar",
     "{N} sleeps too. He doesn't mean to. He sits down against a root with the cane across his knees and the next thing, Seren is kicking his boot."
    ],
    [
     "a10_seren",
     "Up. We're going down."
    ],
    [
     "me",
     "How? Crane cut the stairs."
    ],
    [
     "a10_seren",
     "Look."
    ],
    [
     "nar",
     "He looks. Where the spiral used to be, at the edge of the root floor, the petals have folded over each other into a long smooth slope. Like a slide. Going down into the stem, round and round, out of sight."
    ],
    [
     "a10_seren",
     "It made us a way out. I didn't ask it to. I think it's being polite."
    ],
    [
     "me",
     "It's being thankful."
    ],
    [
     "a10_seren",
     "Same thing, with plants."
    ],
    [
     "nar",
     "He gets up. His legs are stiff. He takes the cane in his left hand, because that's the hand Dad used. It's wrong. It doesn't help him walk at all. He's not lame. He carries it anyway."
    ],
    [
     "nar",
     "Oke goes first. Seren goes last. {N} goes in the middle, which he hates, and which he knows they're doing on purpose."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "It takes them two hours to wind down the slope. The inside of the stem is quiet now. No screaming. The walls glow slow and steady. Every so often the slope passes a place where Crane's long knife went in, and the cut is healing, gold sap knitting across it like ice across a puddle."
    ],
    [
     "nar",
     "Halfway down, they hear sawing."
    ],
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "There are men in the stem. Eight of them, maybe ten. Crane's rowers, in grey hoods, crowded on a ledge by one of the deep cuts. They've got a long two-handed saw with white teeth, and they're working it into the stem, back and forth, sweating, grunting, like men cutting down a tree in a hurry."
    ],
    [
     "nar",
     "The one in charge sees {N} and doesn't stop."
    ],
    [
     "p2_pruner",
     "Stay back. The Auditor gave an order."
    ],
    [
     "me",
     "The Auditor's dead. It's over. The Flower's calm. Didn't you feel it?"
    ],
    [
     "p2_pruner",
     "I felt it. I don't believe it. Nobody tells it to be calm. It doesn't listen. You'll see. Next week. Next year. It'll open, and it'll take every shore, and you'll wish you'd let us finish."
    ],
    [
     "me",
     "Put the saw down. Please."
    ],
    [
     "p2_pruner",
     "Somebody has to be sure."
    ],
    [
     "nar",
     "He nods to the others. They let go of the saw. They pick up their hooks instead."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c196b1",
      "name": "The Last Saw",
      "area": "flowerstem",
      "tier": 98,
      "mission": "clear",
      "style": "given",
      "waves": [
       [
        [
         "pruner",
         14
        ],
        [
         "whitemarine",
         8
        ]
       ],
       [
        [
         "whitemarine",
         14
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "pruner",
         18
        ]
       ]
      ],
      "tip": "Crane's last men won't stop cutting. Stop them on the ledge. The Flower is giving now. Catch the sparks and your hits grow."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The one in charge is the last. He swings his hook at {N}'s head and misses and the hook goes into the stem wall and sticks. While he's pulling at it, the cut he was sawing closes."
    ],
    [
     "nar",
     "It closes fast. Gold sap comes across it like a door swinging shut, and his arm is in it to the elbow, and then to the shoulder. He screams once. Then the stem has him, and the sap goes over his head, and there's a hooded shape in the gold, very still, going slowly darker. Then just the gold."
    ],
    [
     "nar",
     "The long white saw falls off the ledge and goes down the stem, end over end, and they never hear it land."
    ],
    [
     "nar",
     "Seren wipes her sword on her trouser leg."
    ],
    [
     "a10_seren",
     "Somebody has to be sure. I'll put that on my headstone."
    ],
    {
     "bg": "flowerstem"
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "At the bottom, the cut in the stem is still open, just about. Light comes in through it. Sea light. Morning."
    ],
    [
     "nar",
     "Ulla is sitting in it."
    ],
    [
     "nar",
     "She's on a crate, wrapped in two blankets, with all her dogs asleep round her feet in a heap. She's been holding the door. She's been holding it all night. Biscuit opens one eye, sees {N}, and thumps her tail."
    ],
    [
     "nar",
     "Ulla looks at him, and at the cane, and at the space next to him where nobody is."
    ],
    [
     "nar",
     "She doesn't say anything. She stands up, and comes over, and puts her arms round his middle. She's so short her head comes to his chest. She smells of dog and woodsmoke."
    ],
    [
     "p2_ulla",
     "Kell way. When somebody gone, you hold. Long time. No talk."
    ],
    [
     "nar",
     "They stand like that for a long time. No talk."
    ],
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "Sallow is on the root-shelf too. Her ships are moored to the roots, with their white sails all the way down. She's standing very straight in her shawl, and she doesn't come close. She just waits till he looks at her."
    ],
    [
     "p2_sallow",
     "I gave one spark, Mr Vey. That's what I wrote down that I'd give, so that's what I gave. It was the first time anybody ever asked me for anything. I'm a hundred years old."
    ],
    [
     "me",
     "How was it?"
    ],
    [
     "p2_sallow",
     "Frightening. I recommend it."
    ],
    [
     "nar",
     "She looks at the cane."
    ],
    [
     "p2_sallow",
     "I knew your father's name. From the page. I never knew his face. I'm sorry I never will."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      [
       "nar",
       "Behind her, Mercer stands on the rail of her ship with his white gloves folded. He looks at {N}, and at the cane, and touches two fingers to his forehead. It's an Assessor thing. Tamsin told him once. It's what you do for someone who paid in full."
      ]
     ]
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "Pim brings the Present right up to the root-shelf. He steers her like she's made of eggs."
    ],
    [
     "nar",
     "The Deepling is there, in the gold water beside the stem. It's waiting for {N}. When he steps onto the deck, it comes up alongside, slow, and lifts its fin out of the water, open, palm up."
    ],
    [
     "nar",
     "And on the fin, there's a light."
    ],
    [
     "nar",
     "Small. A single flame, the size of a candle flame, gold, sitting on the wet fin with nothing under it. Not taken. Not stolen. Not held by a chain or a post or a hook. Just given."
    ],
    [
     "nar",
     "The first light the Root has ever given freely."
    ],
    [
     "nar",
     "{N} reaches down off the rail and cups his hands round it. There's a wind off the sea, the first wind in weeks. The flame leans. He holds it still. One second. Two. Three. Four."
    ],
    [
     "nar",
     "He keeps holding. Five. Six. Ten. Twenty."
    ],
    [
     "nar",
     "That's good, Dad would say. That's better than I ever did."
    ],
    [
     "nar",
     "He doesn't need to imagine it. He can hear it."
    ],
    [
     "nar",
     "The Present has a lamp on its bow. A brass one. Pim says it went out on its own the night Dad went into the stem, and nobody could get it to light again. Lighting it was always Dad's job. {N} puts the Root's flame in it, and shuts the little glass door, and the brass goes warm under his hands."
    ],
    [
     "nar",
     "Then he sits down on the deck next to the bow lamp, with his back against the rail, and finally cries. Properly. For the first time since the heart. Loud and ugly, with his whole chest, like a little kid. Pim stands at the wheel and looks at the sea and doesn't say anything at all. Seren sits next to him. Oke sits on his other side. Biscuit lies across his feet."
    ],
    {
     "choice": [
      {
       "t": "Keep the cane. Take it home to Mom.",
       "note": "You kept Dad's cane, to take home to Mom.",
       "set": {
        "p2_cane_kept": 1
       },
       "steps": [
        [
         "nar",
         "At sunset he's still holding the cane. He puts it down next to him on the deck, carefully, the way you'd put down something that's asleep."
        ],
        [
         "me",
         "It's going home. Mom can decide. It's her husband's. I'm just carrying it."
        ]
       ]
      },
      {
       "t": "Give the cane to the sea, where Dad rowed out.",
       "note": "You gave Dad's cane to the sea, where he rowed out once.",
       "set": {
        "p2_cane_sea": 1
       },
       "steps": [
        [
         "nar",
         "At sunset Pim lets the Present drift over a patch of water that never moves. The one spot in the sea that's always still. Pim doesn't say he knows. He just knows."
        ],
        [
         "nar",
         "{N} stands at the rail and holds the cane out over it. He opens his fingers."
        ],
        [
         "nar",
         "It floats, for a moment. Then it goes down, slowly, handle first, the way Dad would have gone into a cold sea. Steady. Not making a fuss."
        ],
        [
         "me",
         "There. You can have that one back too."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 5840,
      "xp": 19520
     }
    },
    [
     "log",
     "Crane's last men were still sawing at the stem. They wouldn't stop. The stem closed on them."
    ],
    [
     "log",
     "Ulla held the door all night. Sallow said giving was frightening. She recommends it."
    ],
    [
     "log",
     "The Root gave me a light. Nobody took it. I held it still for twenty seconds. It's in the bow lamp now."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "They sail at dark. The bow lamp is the only light on the water for miles, steady and gold."
    ],
    [
     "nar",
     "{N} is at the stern. He wants to watch the stem go. He's been looking at it for so long he can't stop now."
    ],
    [
     "nar",
     "It's still there, tall and shining, with the open Flower on top. Every white ship is gone from round it. Every boat. Just the stem, and the Deepling's lights going slow, slow, fast at the foot of it."
    ],
    [
     "nar",
     "Then, as he watches, the very tips of the petals move."
    ],
    [
     "nar",
     "Not out. In."
    ],
    [
     "nar",
     "The Flower is beginning to close."
    ]
   ]
  },
  {
   "id": "c197",
   "act": 28,
   "title": "The Compact",
   "req": 100,
   "blurb": "A tide mark on a hull, three lines in plain words, and a fourth.",
   "steps": [
    {
     "title": "The Compact"
    },
    {
     "bg": "harbourdusk"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "On the fourth day, the sea starts going down."
    ],
    [
     "nar",
     "{N} sees it first on the Present's hull. There's a line on the paint where the gold water has sat for weeks, a dirty yellow tide mark. In the morning it's a finger above the water. By noon, a hand."
    ],
    [
     "nar",
     "Pim leans over the rail and looks at it for a long time."
    ],
    [
     "a3_pim",
     "It's going out. The tide. It's actually going out."
    ],
    [
     "me",
     "Tides do that."
    ],
    [
     "a3_pim",
     "Not lately they haven't. I'd forgotten what it looks like. Like a bath with the plug pulled. Lovely."
    ],
    [
     "nar",
     "Behind them, a long way back now, the Flower is still on the edge of the sea. Every morning it's smaller. Not because they're further away, though they are. Because it's closing. The petals are folding in, slow as a clock's hour hand, one a day."
    ],
    [
     "nar",
     "The waves come back on the fifth day. Little ones. The Present starts to rock. Ulla is sick over the side, and laughs, and is sick again."
    ],
    [
     "p2_ulla",
     "Good sea. Proper sea. Kell sea."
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
     "They come into the Saltgate on the sixth evening. The wall has a dark wet band all along it, a man's height deep, where the water was and isn't any more. The bottom steps of the quay are green and slippery and out in the air."
    ],
    [
     "nar",
     "Every lamp in the city is lit."
    ],
    [
     "nar",
     "The whole Row is on the quay. They're not cheering. They know. The tower saw the bow lamp come over the edge of the sea an hour ago, one gold light, and they counted the people on deck through Hanne's glass, and they know who isn't on it."
    ],
    [
     "nar",
     "Mom is at the front. She's standing exactly where Dad used to stand every evening, at the end of the quay. She isn't leaning on anything."
    ],
    [
     "nar",
     "{N} gets off the boat. He walks up the green steps. He stops in front of her."
    ],
    [
     "me",
     "He said tell you."
    ],
    [
     "maren",
     "Tell me what?"
    ],
    [
     "me",
     "He said you'd know. He said tell you anyway."
    ],
    [
     "nar",
     "Mom looks at him. Her face doesn't move at all. Then she nods, once, the way she nods at the end of a long sum that's come out right."
    ],
    [
     "maren",
     "Did he make a fuss?"
    ],
    [
     "me",
     "No."
    ],
    [
     "maren",
     "Good. He'd have hated that."
    ],
    [
     "nar",
     "And then her face goes. All at once, like a wall coming down. She puts both hands over it and bends nearly double on the quay, and {N} holds her up, and the Row stands round them in a ring and doesn't let anyone through."
    ],
    {
     "if": "p2_cane_kept",
     "then": [
      [
       "nar",
       "Later, on the steps, he gives her the cane. She takes it by the handle. Her hand doesn't fit it either. She keeps it there anyway."
      ],
      [
       "maren",
       "It'll go by the door. Where it always was."
      ]
     ],
     "else": [
      [
       "nar",
       "Later, on the steps, he tells her where the cane is. She listens. She doesn't cry about that part."
      ],
      [
       "maren",
       "Good. He'd been wanting to put it down for years. He never would have done it himself."
      ]
     ]
    },
    {
     "bg": "hall"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "The Hall is full the next morning. Nobody called a meeting. They just came."
    ],
    [
     "nar",
     "Tamsin is on a chair by the counter with her side strapped up and her face grey. She's got the Ledger open on her knees, Teo's copy, the Asking one, with the forty-one boxes all full and a long list of names down every margin. Teo is next to her with his pencils. Quill is behind the brass with his new plate. And Sallow is in the front row, in her shawl, upright, as if she always sits in the front row of other people's halls."
    ],
    [
     "p2_tamsin",
     "We need it written down. What the Root agrees to. What we agree to. Plain. In words anybody can read."
    ],
    [
     "p2_sallow",
     "The Tithe has eleven hundred years of rules about the Root, Miss Hale. Every one of them is about stopping it."
    ],
    [
     "p2_tamsin",
     "Then we'll need a new page."
    ],
    [
     "nar",
     "They all look at {N}."
    ],
    [
     "nar",
     "He goes down to the harbour. The Deepling has followed the Present all the way home. It's lying in the deep water at the bottom of the quay steps, where it lay the first time, with its lights going slow, slow, fast. The wound on its side is a pale star."
    ],
    [
     "nar",
     "He sits on the bottom dry step and puts his hand on its fin and asks."
    ],
    [
     "nar",
     "It takes all morning. The Root is very old and very slow, and so is he today. But by noon he walks back up to the Hall with three things in his head, and he says them out loud, and Tamsin writes them down in plain words."
    ],
    [
     "p2_tamsin",
     "One. The Root grows slowly. One seed at a time. Not all at once."
    ],
    [
     "p2_tamsin",
     "Two. It's only fed by what's given. Nothing taken. No hooks. No chains. No posts in walls."
    ],
    [
     "p2_tamsin",
     "Three. Everything given gets counted. Honestly. Out loud. The same for everyone."
    ],
    [
     "nar",
     "Teo puts his pencil down."
    ],
    [
     "teo",
     "That's my job."
    ],
    [
     "p2_tamsin",
     "That's your job."
    ],
    [
     "teo",
     "Good. I was worried it'd be somebody bad at it."
    ],
    {
     "choice": [
      {
       "t": "Add a fourth line: nobody gets written off.",
       "note": "You added a fourth line to the Compact: nobody gets written off.",
       "set": {
        "p2_compact_off": 1
       },
       "steps": [
        [
         "me",
         "There's a fourth. Not from the Root. From us. Nobody gets written off. No shore. No street. Not ever. Not even if the sums say so."
        ],
        [
         "nar",
         "Sallow looks at him for a long moment. Then she nods."
        ],
        [
         "p2_sallow",
         "Write it, Miss Hale. Under my name, if you like. I wrote off Saltmere. I'd like to be the one who signs that it doesn't happen again."
        ],
        [
         "p2_tamsin",
         "Four. Nobody gets written off."
        ]
       ]
      },
      {
       "t": "Add a fourth line: everybody gets asked. Assessors too.",
       "note": "You added a fourth line to the Compact: everybody gets asked, Assessors too.",
       "set": {
        "p2_compact_ask": 1
       },
       "steps": [
        [
         "me",
         "There's a fourth. Not from the Root. From us. Everybody gets asked. Every shore. Every street. The Tithe too. The white ships. Nobody's only ever the one doing the asking."
        ],
        [
         "nar",
         "Sallow looks at him for a long moment. Then something happens to her face that might be a smile, if she still remembers how."
        ],
        [
         "p2_sallow",
         "Write it, Miss Hale. I'd like to be asked for something again. It was interesting."
        ],
        [
         "p2_tamsin",
         "Four. Everybody gets asked."
        ]
       ]
      }
     ]
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "Tamsin dips her pen to write the last word."
    ],
    [
     "nar",
     "Under the Hall, something bangs."
    ],
    [
     "nar",
     "Then it bangs again, and the floor jumps, and the brass plate rings like a bell. Calloway, at the back, goes white."
    ],
    [
     "calloway",
     "The ledger room. The old ones. The Tithe's books."
    ],
    [
     "nar",
     "Up through the trapdoor behind the counter, out of the room where two hundred years of white ledgers are kept, the books come. Not people. Books. Bound in white, with brass corners, scuttling on their own spines like crabs. Some of them have opened up into shapes with too many legs. Their pages flap. Every page is a rule about pruning. And every one of them wants the new page torn out."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c197b1",
      "name": "The Old Rules",
      "area": "charter",
      "tier": 99,
      "mission": "protect",
      "style": "given",
      "ally": "p2_tamsin",
      "protect": "p2_tamsin",
      "waves": [
       [
        [
         "ledgerling",
         20
        ]
       ],
       [
        [
         "ledgerling",
         18
        ],
        [
         "unlit",
         8
        ]
       ],
       [
        [
         "ledgerling",
         26
        ]
       ]
      ],
      "tip": "The old Tithe books have woken up and want the new page torn out. Keep them off Tamsin while she writes. The whole Hall is giving to help. Catch the sparks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The biggest one gets nearly to the counter. It's a huge book with a brass lock, the size of a door, opened out into a thing like a white spider. {N} gets his hands into its spine and pulls in two directions at once. It comes apart down the middle with a noise like a sail ripping. Pages go everywhere, a snowstorm of old rules, and they're still flapping when Quill sweeps them into the fireplace with his foot and they go up all at once in a tall white flame."
    ],
    [
     "nar",
     "Quill watches them burn with his hands folded behind his back."
    ],
    [
     "quill",
     "I'd like it noted that I have wanted to do that for forty years."
    ],
    [
     "nar",
     "Bran is sitting on the end of the counter, swinging his legs, with a brass-cornered leg still kicking in his fist. He looks at it with deep dislike and throws it on the fire after the rest."
    ],
    [
     "bran",
     "Rules. All legs and no manners. Always the same."
    ],
    [
     "nar",
     "Tamsin writes the last word. She blots it. She turns the Ledger round so the whole Hall can see the page."
    ],
    [
     "nar",
     "Out in the harbour, the sea goes down another hand."
    ],
    {
     "gain": {
      "gold": 5880,
      "xp": 19640
     }
    },
    [
     "log",
     "Came home. The tide's going out. Told Mom what Dad said. She knew."
    ],
    [
     "log",
     "Asked the Root what it would agree to, through the Deepling. Tamsin wrote it in plain words. We call it the Compact."
    ],
    [
     "log",
     "The old Tithe books came up out of the cellar to tear the page out. They burned very well."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "That evening the Hall is empty except for a few of them. Teo is doing what he does after anything big. He's counting it again. Everyone who gave, everyone who signed, everyone who came to the Hall. He's starting a new page for the Compact. The first page of the new count."
    ],
    [
     "nar",
     "Sallow sits very still in the front row and watches him for a long time."
    ],
    [
     "nar",
     "Then she gets up. It takes her a while. She walks to the counter, slowly, and puts one old hand flat on the brass, next to Teo's book."
    ],
    [
     "p2_sallow",
     "Mr Teo."
    ],
    [
     "teo",
     "Yes?"
    ],
    [
     "p2_sallow",
     "I'd like to be counted. Properly. In the new book."
    ],
    [
     "teo",
     "You're already in. You gave one spark. I wrote it down."
    ],
    [
     "p2_sallow",
     "Not like that. Not on the list of people who gave. On the other list. The one where you write who's still here, and who's done."
    ],
    [
     "nar",
     "Teo looks at {N}. {N} doesn't know what to say. Nobody's ever asked Teo for that before. Nobody's ever asked to be put at the end."
    ],
    [
     "nar",
     "She looks at {N}. Her eyes are tired all the way to the bottom."
    ],
    [
     "p2_sallow",
     "Put me last. After everyone. That's where I belong."
    ]
   ]
  },
  {
   "id": "c198",
   "act": 28,
   "title": "Saltmere Rests",
   "req": 100,
   "blurb": "The lowest tide in two hundred years, and roofs coming up out of the sea.",
   "steps": [
    {
     "title": "Saltmere Rests"
    },
    {
     "bg": "harbourdusk"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne says the lowest tide will come on the ninth night after the Compact. She's worked it out on four sheets of paper and she won't let anyone see the sums."
    ],
    [
     "hanne",
     "It's going to go further out than it's gone in two hundred years. Maybe further. The Root's breathing in. It's taking back what it pushed."
    ],
    [
     "me",
     "How far out?"
    ],
    [
     "hanne",
     "Far enough to see the bottom of the wall."
    ],
    [
     "nar",
     "Nobody in the Saltgate has seen the bottom of the wall. Not ever. Not even the oldest people. It's been under the sea since before Quill's master's master was born."
    ],
    [
     "nar",
     "On the ninth night, the whole city comes down to watch."
    ],
    [
     "nar",
     "The tide goes out like a held breath being let go. Slowly, and then all at once. The green steps come up out of the water, and then steps nobody knew were there, older ones, cut in a different stone. Then the rocks at the foot of the wall. Then the sand. Wet and ribbed and shining in the lamplight, with crabs running across it in a panic and little fish flipping in the pools."
    ],
    [
     "nar",
     "And then, a long way out, where the sand slopes down toward the dark, something else comes up out of the sea."
    ],
    [
     "nar",
     "The drowned roofs."
    ],
    [
     "nar",
     "Everybody in the Saltgate knows the tips of them. At low water you can see a few of them past the harbour mouth, like the backs of sleeping animals. Nobody has ever seen what's under them. Now it all comes up."
    ],
    [
     "nar",
     "Slate, green with weed, holes in them. A chimney. A street running down between the roofs, cobbled. A pump at a corner, the handle rusted solid. A doorway with a step."
    ],
    [
     "hanne",
     "Oh."
    ],
    [
     "nar",
     "It's Saltmere. Not all of it. The top end. The streets that were nearest the hill. They've been lying under the water all this time, right outside the wall that Saltmere's own people built."
    ],
    {
     "L": "me",
     "R": "p2_hester"
    },
    [
     "nar",
     "The dead come out of the wall at midnight."
    ],
    [
     "nar",
     "They don't burst out. They step out, the way you'd step out of a doorway into the rain. Two thousand and eleven of them, grey and soft-edged, down the old steps onto the sand, in their old clothes. Fishermen in boots. Women with their hair tied up. Kids. A man still carrying a net."
    ],
    [
     "nar",
     "Hester comes last, as always. She stops on the bottom step next to {N}."
    ],
    [
     "p2_hester",
     "Look at that. There's my street. The one with the pump. I used to get told off for swinging on that handle."
    ],
    [
     "me",
     "Are you going down there?"
    ],
    [
     "p2_hester",
     "We're going home, love. We're going to lie down. Properly. In our own beds, or near enough. Two hundred years of standing in a wall. My feet are killing me."
    ],
    [
     "nar",
     "She starts down the steps. Then she stops."
    ],
    [
     "p2_hester",
     "Only we can't."
    ],
    [
     "nar",
     "She points. Not at Saltmere. At the wall."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "At the very bottom of the Saltgate wall, where the stones go down into the sand, there's a post. A white one. Set into the stone like a bone in an arm, so deep in the wall it's always been under the water. Its top must be up there somewhere, among the lamps, painted over, forgotten. But its foot is down here, and out of its foot comes a chain. A long white chain, thick as a wrist, running out across the sand and down into the dark water."
    ],
    [
     "nar",
     "And on the chain, and in the cracks of the post, and in the shadow of it, things have grown. Crawling things from the root. Pale, blind, fat. And blacker shapes that drink the lamplight, that have lived down there in the dark at the foot of the post for a hundred years and have never once been seen."
    ],
    [
     "p2_hester",
     "That's the Tithe's post. It's how they counted us into the stones. It's still got hold. We can feel it. Like a hand round your ankle."
    ],
    [
     "me",
     "Dad took a sliver out of that post."
    ],
    [
     "p2_hester",
     "I know. I watched him do it. He was nineteen. Dived down with a knife between his teeth, like an idiot."
    ],
    [
     "nar",
     "{N} goes down the old steps onto the sand."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c198b1",
      "name": "The Foot of the Wall",
      "area": "harbourdusk",
      "tier": 99,
      "mission": "clear",
      "style": "given",
      "waves": [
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
         "rootspawn",
         14
        ],
        [
         "unlit",
         14
        ]
       ]
      ],
      "tip": "Things have grown on the Tithe's old post at the foot of the wall. Clear them so the dead can go home. The whole city is giving from the quay. Catch the sparks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last of the blind things is wrapped round the chain, right where it goes into the post. It won't let go. {N} gets it by the head and pulls, and it stretches, and stretches, and then it bursts like a wet sack all over the white stone, and the black things that were hiding behind it in the post's shadow shrivel up in the lamplight all at once and blow away across the sand like burnt paper."
    ],
    [
     "nar",
     "He puts both hands on the post."
    ],
    [
     "nar",
     "It's cold. Colder than anything in the city. And he can feel it pulling. Out along the chain, into the sea, a long way, toward the Tithe. A tiny steady pull, like a leak in a boat. It's been pulling for two hundred years."
    ],
    [
     "nar",
     "The Compact says no posts in walls."
    ],
    [
     "nar",
     "He doesn't break it. He doesn't have to. He just opens the Door the other way, and asks the post to let go."
    ],
    [
     "nar",
     "It does. The chain goes slack. It drops onto the sand with a long, heavy rattle, link after link, all the way out to the water. The post goes grey, then cracks down the middle, then is just a stone."
    ],
    [
     "nar",
     "Behind him, two thousand and eleven people let out their breath at once."
    ],
    {
     "gain": {
      "gold": 5920,
      "xp": 19760
     }
    },
    [
     "log",
     "Lowest tide in two hundred years. Saltmere came up out of the harbour. Roofs, streets, a pump."
    ],
    [
     "log",
     "The Tithe's old post at the foot of the wall still held the dead. I asked it to let go. It did."
    ],
    {
     "music": "sad"
    },
    {
     "L": "maren",
     "R": "p2_hester"
    },
    [
     "nar",
     "They go down to Saltmere in a long grey line across the sand. Nobody on the quay makes a sound."
    ],
    [
     "nar",
     "Hester doesn't go yet. She comes back up the steps, slowly, to where Mom is standing with the whole Row behind her."
    ],
    [
     "nar",
     "The two of them look at each other for a long time. A dead woman, two hundred years old, with her hair tied up in a cloth. A living one, with flour on her apron and her husband not three weeks gone."
    ],
    [
     "p2_hester",
     "You married one of ours."
    ],
    [
     "maren",
     "I did."
    ],
    [
     "p2_hester",
     "They're no good, Vey men. They always go out to sea. Every single one. You can't stop them. I couldn't stop my father. I couldn't stop my brothers."
    ],
    [
     "maren",
     "I didn't want to stop him. I just wanted him to come back."
    ],
    [
     "p2_hester",
     "He did come back, love. Every time. Till the last time. That's all any of us ever get."
    ],
    [
     "nar",
     "Mom nods. She doesn't cry. She's done that already. She just takes Hester's grey hand in both of hers, flour and all, and holds it."
    ],
    {
     "choice": [
      {
       "t": "Ask Hester what she saw of Dad, all those years.",
       "note": "You asked Hester what she saw of Dad.",
       "set": {
        "p2_hester_dad": 1
       },
       "steps": [
        [
         "me",
         "You watched him? All those years?"
        ],
        [
         "p2_hester",
         "Every evening. Fifty years, near enough. Stood on the end of the quay, right over my head, looking out to sea. Never said a word. I thought, there's a lad who's left something out there. And then one night I thought, no. There's a lad who's waiting for something to come back for him."
        ],
        [
         "p2_hester",
         "Didn't know it'd be his own son that went. Would've told him not to stand there so long, if he could have heard me. Bad for the knees."
        ]
       ]
      },
      {
       "t": "Ask Hester what she wants said, when Teo counts.",
       "note": "You asked Hester what she wanted said in the count.",
       "set": {
        "p2_hester_name": 1
       },
       "steps": [
        [
         "me",
         "When Teo counts. In the new book. What do you want said?"
        ],
        [
         "p2_hester",
         "My name. That'll do. Hester Vey, of Saltmere, by the pump. Not drowned. Not written off. Just done."
        ],
        [
         "p2_hester",
         "And tell him to put Maud next to me. She'll want to be by me. She was always scared of the dark."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Then Hester lets go and walks down the steps onto the sand, and across it, toward the pump at the top of the drowned street, without looking back. She sits down on a doorstep. She lies down on it, with her head on her arm, the way you'd lie down on a step on a hot day."
    ],
    [
     "nar",
     "Then she isn't there."
    ],
    [
     "nar",
     "All down the drowned streets, the grey shapes are lying down in doorways, on steps, in the lee of walls. One after another, they go. Like lamps being turned down in a house at night, room by room."
    ],
    [
     "nar",
     "The tide turns at four in the morning. It comes back in, slow and gentle, over the sand, over the roofs, over the doorsteps. By dawn there's nothing out there but water."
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
     "Teo comes down at dawn to start the count. The new page. Who's still here, and who's done."
    ],
    [
     "nar",
     "He stops at the top of the quay steps."
    ],
    [
     "nar",
     "At the bottom, where the water has come back to, there's a boat. A small one, painted white, tied to the old iron ring with a white rope. The oars are shipped neatly along its sides. There's a lamp on its bow, unlit."
    ],
    [
     "nar",
     "Nobody came in it. Nobody's on the quay. Nobody saw it arrive."
    ],
    [
     "nar",
     "It's just sitting there on the morning tide, rocking a little, empty. Waiting for someone."
    ]
   ]
  },
  {
   "id": "c199",
   "act": 28,
   "title": "Accounts",
   "req": 100,
   "blurb": "A white boat on fire, a garden with onions, and a tin lamp on a black rock.",
   "steps": [
    {
     "title": "Accounts"
    },
    {
     "bg": "harbourdusk"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "The white boat is still there at noon. Nobody's touched it. People walk round the top of the steps so they don't have to look at it."
    ],
    [
     "nar",
     "Then Sallow comes down the quay, very slowly, on Tamsin's arm."
    ],
    [
     "p2_sallow",
     "Ah. Good. It came."
    ],
    [
     "me",
     "You sent it?"
    ],
    [
     "p2_sallow",
     "I had it brought from my ship. It's not mine. It's yours. It belongs to this harbour. It's been in the Tithe's sheds since the night it came back from here empty."
    ],
    [
     "nar",
     "{N} looks at it again. The neat white oars. The white rope. The unlit lamp."
    ],
    [
     "nar",
     "He knows it. He's only ever seen it once, by lamplight, on Canal Street, with the sea coming in. It's the boat that came to collect Pia."
    ],
    [
     "p2_sallow",
     "Every harbour had one. A collection boat. Six hundred years of them. I signed for most of them myself. This is the last one I have left to sign for."
    ],
    [
     "nar",
     "She hands Tamsin her shawl, and stands up straight without it, and goes down the green steps one at a time. She won't let anyone help. At the bottom, she takes something out of her coat. A white weight, the size of an egg. The one the Comptroller carries. She puts it in the bottom of the boat."
    ],
    [
     "nar",
     "Tamsin goes down after her and puts in her own. Then a Pruner's white hook, from the Hall. Then a whole armful of brass plate-corners from the old books Quill burned."
    ],
    [
     "p2_sallow",
     "Mr Vey. If you would. I'm told it's your job now."
    ],
    {
     "if": "p2_cane_kept",
     "then": [
      [
       "nar",
       "{N} goes down. He doesn't have a lighter. He doesn't need one. He cups his hand round the boat's wick and asks, and it lights, the way the Present's bow lamp lit. Steady. A lamp-man's light."
      ]
     ],
     "else": [
      [
       "nar",
       "{N} goes down. He doesn't have a lighter. He doesn't need one. He cups his hand round the boat's wick and asks, and it lights, the way the Present's bow lamp lit. Steady. A lamp-man's light. Dad's cane is at the bottom of the sea, but this is what it was for."
      ]
     ]
    },
    [
     "nar",
     "Sallow unties the white rope herself. She gives the boat a push with her old foot. It drifts out on the turning tide, and the lamp tips, and the oil spills into the bottom, and the whole thing goes up in one tall quiet flame, white weights and all."
    ],
    [
     "nar",
     "They watch it burn until it's out past the tower and gone."
    ],
    [
     "p2_sallow",
     "That's the last collection. Write it down, Mr Teo."
    ],
    [
     "teo",
     "Already have."
    ],
    [
     "p2_sallow",
     "Good. Then I'm retired. I'm going to sit in a garden. I've never had one. I'm told there are onions."
    ],
    [
     "maren",
     "Friday's greens are mine. You can have the onions."
    ],
    [
     "p2_sallow",
     "Done."
    ],
    {
     "bg": "hub"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "After that, the days start doing what days do. They just go."
    ],
    [
     "nar",
     "Tamsin takes the Tithe. Not Sallow's old chair. She has that carried down to a cellar. She stands up at the front of the great white Archive and tells two thousand clerks that from now on they're Askers. They wear the same grey. No weights. They go out on the same white ships to every shore on Orrel's map, and they ask. And they count. Out loud, in the square, so everyone can hear the numbers."
    ],
    [
     "nar",
     "Some of the clerks leave. Most of them don't. Tamsin says a lot of them cried. She says she did too, but only once, and in private, and if he tells anyone she'll have him written off."
    ],
    [
     "me",
     "You can't. It's in the Compact."
    ],
    [
     "p2_tamsin",
     "I know. It's very annoying."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      [
       "nar",
       "Mercer goes with her as her champion. He says the Askers will need somebody who can win an argument without raising their voice. He's very good at that. He still wears the white gloves."
      ]
     ]
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Ulla goes home in the spring, on the first Kell whaler that comes south since the ice. She takes all the dogs. She leaves Biscuit's old collar on the hook in Mom's kitchen, so she'll have to come back for it."
    ],
    [
     "p2_ulla",
     "I come back. Next winter. You come Kell. We fish. You catch nothing. Funny."
    ],
    [
     "me",
     "I caught one. Last time. A big one."
    ],
    [
     "p2_ulla",
     "Biscuit catch it. You hold bucket. Dogs remember."
    ],
    [
     "nar",
     "Orrel's sail flies on the Present now. The patched one she sewed, badly, the year she came home. Pim won't take it down. He says it's the worst sail on any ship in the world and he'll be buried in it."
    ],
    {
     "bg": "hush"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_fen"
    },
    [
     "nar",
     "And in the summer {N} goes south. To Hush."
    ],
    [
     "nar",
     "Seren meets the Present at the shore with a torch in her fist. Oke is next to her. Fen is next to Oke, holding something wrapped in a cloth against his chest with both arms, the way {N} held the cane."
    ],
    [
     "nar",
     "It's a lamp. A small one. Plain tin, with a glass chimney. Bran made it in the Row and sent it down on the boat with a note that said: For the first one. Don't drop it."
    ],
    [
     "p2_fen",
     "I'm lighting it. Me. Oke said."
    ],
    [
     "me",
     "You are."
    ],
    [
     "p2_fen",
     "In the middle. Where everybody can see."
    ],
    [
     "nar",
     "The middle of Hush is a flat black rock with the whole camp round it. Everyone's there. Seren's raiders. Oke's people. The ones who came north and came back. The ones who never left. Fen climbs up on the rock and sets the lamp down and takes the glass off."
    ],
    [
     "nar",
     "And the dark notices."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c199b1",
      "name": "The First Lamp",
      "area": "hush",
      "tier": 100,
      "mission": "protect",
      "style": "given",
      "ally": "a10_seren",
      "protect": "p2_fen",
      "waves": [
       [
        [
         "unlit",
         18
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "unlit",
         20
        ],
        [
         "rootspawn",
         10
        ]
       ],
       [
        [
         "unlit",
         26
        ]
       ]
      ],
      "tip": "Fen is lighting Hush's first lamp. The dark doesn't want it. Keep the drinking shapes off him. All of Hush is giving. Catch the sparks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The burnt-lamp shapes come up out of the rocks round the camp, more of them than {N}'s ever seen, crawling and drinking. They go for the little tin lamp like moths. Seren cuts the first one in half in the air. Oke opens the second from neck to belly with her glass knife and its dark spills out onto the rock and fades. {N} catches the biggest by the arm as it reaches for Fen and pulls it backward off the rock, and it hits the ground and splits, and its insides are just smoke, and the smoke blows away."
    ],
    [
     "nar",
     "Fen strikes the match. His hand shakes. The flame leans in the wind off the sea."
    ],
    [
     "nar",
     "{N} doesn't help him. He just says it."
    ],
    [
     "me",
     "Feet first. Then hands. Hold it still."
    ],
    [
     "nar",
     "Fen holds it still. One second. Two. Three. Four."
    ],
    [
     "nar",
     "The wick catches."
    ],
    [
     "nar",
     "It's not much. A tin lamp on a black rock. But every face in Hush turns to it like flowers to the sun, and nobody says anything, and Oke, who doesn't speak, makes a sound in her throat that's halfway to a word."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren stays in Hush. She was always going to."
    ],
    [
     "a10_seren",
     "Somebody has to teach them to fight. And somebody has to teach them to stop."
    ],
    [
     "me",
     "Which one are you better at?"
    ],
    [
     "a10_seren",
     "Fighting. I'm working on the other one. Go home. Come back next summer. Bring more lamps."
    ],
    {
     "choice": [
      {
       "t": "Go back to your desk at the Collegium in the autumn.",
       "note": "You went back to desk 117 at the Collegium.",
       "set": {
        "p2_desk_kept": 1
       },
       "steps": [
        {
         "bg": "kaclass"
        },
        [
         "nar",
         "In the autumn, {N} goes back up the hill and sits at desk 117, at the very back, by the window. Wex drops into the desk next to him like a sack of potatoes. Nell Ammery taps his finger, once, under the desk, without looking."
        ],
        [
         "nar",
         "It's strange. It's ordinary. It's the most ordinary thing he's done in a year."
        ]
       ]
      },
      {
       "t": "Go back, and bring a kid from Sewer Five with you.",
       "note": "You went back to the Collegium and brought a kid from Sewer Five.",
       "set": {
        "p2_desk_kept": 1,
        "p2_desk_brought": 1
       },
       "steps": [
        {
         "bg": "kaclass"
        },
        [
         "nar",
         "In the autumn, {N} walks up the hill with a girl from Sewer Five. She's eleven, and her boots are tied on with string, and she's never been inside a building with glass in every window. Tuck at the gate looks at her boots, and looks at {N}, and says nothing, and lets them both in."
        ],
        [
         "nar",
         "There's no desk for her. Wex goes and steals one from the room next door, and puts it next to 117, at the very back, by the window. Nobody asks where it came from."
        ]
       ]
      }
     ]
    },
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    [
     "nar",
     "At lunch, Davy Haddow has saved him a seat under the rank board. He's been saving it all summer, just in case. Up on the board, at the very bottom, in wet gold paint, a clerk has painted VEY. Ansel Thorne walks past it and doesn't say a word, which from Thorne is a speech."
    ],
    [
     "ka_haddow",
     "You're back. AGAIN. You keep coming back. It's your best subject."
    ],
    {
     "L": "me",
     "R": "a4_ashe"
    },
    [
     "nar",
     "Ashe finds him after the last bell. She has a stack of papers under her arm as tall as Fen."
    ],
    [
     "a4_ashe",
     "You've missed most of a year. You're behind in everything. Sums. Letters. The history of the shores, which I'm told you've been busy changing. You failed a test last week that you didn't know existed."
    ],
    [
     "me",
     "Sorry."
    ],
    [
     "a4_ashe",
     "Don't be sorry. Be here. Tomorrow, and the day after, and the day after that. Not a few weeks between floods. Years."
    ],
    [
     "nar",
     "She puts the stack of papers in his arms."
    ],
    [
     "a4_ashe",
     "Start with these. You've got a lot to learn, Mr Vey. So have we."
    ],
    {
     "gain": {
      "gold": 5960,
      "xp": 19880
     }
    },
    [
     "log",
     "Sallow burned the last collection boat. Then she retired to Mom's onions."
    ],
    [
     "log",
     "Tamsin runs the Tithe now. They're called Askers. They count out loud."
    ],
    [
     "log",
     "Fen lit Hush's first lamp. He held it still for four seconds. The dark didn't like it. The dark lost."
    ],
    {
     "bg": "hub"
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
     "On the last night of the year, Mom carries the Giving Table up out of the cellar."
    ],
    [
     "nar",
     "She does it herself. She won't let anyone help, the same as Sallow on the steps. She carries the old kitchen table up the cellar stairs and out the front door and sets it down in the middle of Lantern Row, under the lamps, where anybody can see it. She puts the bowl on it. She puts Teo's new book next to the bowl."
    ],
    {
     "if": "p2_cane_kept",
     "then": [
      [
       "nar",
       "And she leans Dad's cane against the table leg. Where he'd have stood."
      ]
     ]
    },
    [
     "nar",
     "People come. They give. Teo counts, out loud. Nobody makes them. Nobody's watching."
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
     "It's after midnight when Hanne comes running down from the harbour tower. She's got her coat on over her nightdress and her notebook in her fist."
    ],
    [
     "hanne",
     "Message. From the Tithe. From Tamsin. In the old code, the one only Assessors use."
    ],
    [
     "me",
     "What does it say?"
    ],
    [
     "nar",
     "Hanne reads it off her page. Her voice is careful. She's read it three times on the way down."
    ],
    [
     "hanne",
     "Found the oldest page. In the deepest vault. Under all the others. Coming home on the next tide. Bringing it."
    ],
    [
     "hanne",
     "Then one more line. It says: Don't let anyone read it before I'm there. Not even the Root."
    ]
   ]
  },
  {
   "id": "c200",
   "act": 28,
   "title": "Balance Owing",
   "req": 100,
   "blurb": "The longest roll in the history of the Company, and a box from under the floor.",
   "steps": [
    {
     "title": "Balance Owing"
    },
    {
     "bg": "hub"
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
     "Tamsin's ship is due on the first day of the new year. So is the roll."
    ],
    [
     "nar",
     "Quill reads the Hall roll every year, for the Breakwater Company's year book. He's done it for forty years, and he's not stopping for the end of the world, or the end of the end of the world either. He sets up his high stool on the Hall steps at noon, with the book on his knees and his spectacles on the end of his nose, and the whole Row comes up the hill and stands in the cold to listen."
    ],
    [
     "nar",
     "{N} stands at the side, by the pillar, where he can see the harbour."
    ],
    [
     "quill",
     "Let it be noted that this is the longest roll in the history of the Company. I've had to sew in extra pages. I'd also like it noted that I'm not complaining. I'm only noting."
    ],
    [
     "nar",
     "He clears his throat."
    ],
    [
     "quill",
     "Teo."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "teo",
     "Here. Counted."
    ],
    [
     "quill",
     "Hanne."
    ],
    [
     "hanne",
     "Here. With a pencil."
    ],
    [
     "quill",
     "Bran."
    ],
    [
     "bran",
     "Here. Late. Toffee."
    ],
    [
     "nar",
     "He holds up the tin. People laugh. Somebody throws a hat at him."
    ],
    [
     "quill",
     "Corin. Isolde. Wex. Lio. Odile. Mrs Fenn of the Hall."
    ],
    [
     "nar",
     "They answer, one after another. Wex says \"Here\" twice because he wasn't sure the first one counted. Mrs Fenn says it like she's correcting a form."
    ],
    [
     "quill",
     "Ulla, of Kell."
    ],
    [
     "teo",
     "She's in Kell. She sent a letter. It just says HERE, in very big letters. And there's a paw print."
    ],
    [
     "quill",
     "That will do nicely."
    ],
    [
     "quill",
     "Agnes Sallow, retired."
    ],
    [
     "p2_sallow",
     "Here. I did ask to be last, Mr Quill."
    ],
    [
     "quill",
     "And you will be, madam, in Teo's book. Mine goes by the alphabet, more or less, and by my mood."
    ],
    [
     "quill",
     "Orrel."
    ],
    [
     "nar",
     "There's a pause. Then, from the back, Pim's voice."
    ],
    [
     "a3_pim",
     "Here. On the mast."
    ],
    [
     "nar",
     "Everyone looks down at the harbour. The Present is at the quay with her worst-sail-in-the-world up, and it's snapping in the wind, patched and crooked and stubborn."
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
     "Quill turns a page. He takes his spectacles off, and cleans them on his sleeve, and puts them back on. He's had this page ready for weeks. {N} can tell by how slowly he does it."
    ],
    [
     "quill",
     "Pia Vey."
    ],
    [
     "nar",
     "Nobody says anything."
    ],
    [
     "nar",
     "The wind blows across the steps. A gull goes over. Down on the quay a rope creaks against a post. Mom has gone very still. Teo is looking at his boots."
    ],
    [
     "nar",
     "Most of the names, people say Present. Some of them, people say it for them."
    ],
    [
     "nar",
     "{N} says it."
    ],
    [
     "me",
     "Present."
    ],
    [
     "nar",
     "He doesn't say it loud. He doesn't need to. Quill nods, and writes something small in the margin, and doesn't look up for a moment."
    ],
    [
     "quill",
     "Aran Vey."
    ],
    [
     "nar",
     "Mom answers. She doesn't hesitate at all. She's been waiting for it."
    ],
    [
     "maren",
     "Home."
    ],
    [
     "nar",
     "The Row lets out a breath. Somebody in the crowd starts to cry and turns it into a cough. Quill writes. Then he turns the page, and looks over his spectacles at the boy by the pillar."
    ],
    [
     "quill",
     "{N} Vey."
    ],
    [
     "nar",
     "{N} has answered this roll his whole life. As a kid, half asleep. As a sewer boy, hiding at the back. As a lamp boy. As a Door. He's never once thought about what the word means."
    ],
    [
     "nar",
     "It means: here. Still here. Counted."
    ],
    [
     "me",
     "Present."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "And down in the harbour, at the mouth, a white sail comes round the tower."
    ],
    [
     "nar",
     "It's Tamsin's ship. {N} knows the lantern on its mast. But it's coming in too fast, leaning over hard, and behind it, out of the grey sea, come three long white boats with no lanterns at all, rowing like they're chasing something they've lost."
    ],
    [
     "nar",
     "There are grey hoods in the boats. Not Askers. Old Tithe. The ones who never turned."
    ],
    [
     "nar",
     "Seren came up from Hush on the new-year boat. She's already running down the hill with her sword out, shouting at {N} to hurry up."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c200b1",
      "name": "The Last Chase",
      "area": "harbourdusk",
      "tier": 100,
      "mission": "hold",
      "style": "given",
      "ally": "a10_seren",
      "time": 60,
      "waves": [
       [
        [
         "whitemarine",
         18
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
         20
        ],
        [
         "pruner",
         10
        ]
       ],
       [
        [
         "whitemarine",
         26
        ]
       ]
      ],
      "tip": "Old Tithe boats are chasing Tamsin's ship into the harbour. Hold the quay until she's tied up. The whole Row is giving. Catch the sparks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last of the grey hoods comes up the quay steps with a hook in each hand, straight for Tamsin's gangplank. {N} meets him at the top step. The man swings both hooks at once. {N} goes under them and hits him in the middle with everything the Row just gave him, and the man goes backward off the quay, through the air, and into the gap between Tamsin's hull and the stone just as the ship swings in to tie up. The hull meets the wall. There's no sound from him at all. Then there's only the rope going taut, and the ship settling."
    ],
    [
     "nar",
     "One of the grey hoods is still alive, face down on the wet stone, with Seren's boot on his back."
    ],
    [
     "nar",
     "He says something into the stone. {N} crouches down to hear it."
    ],
    [
     "p2_pruner",
     "You shouldn't have opened that vault. You don't know what you're asking for."
    ],
    [
     "nar",
     "Then he doesn't say anything else, and Seren doesn't take her boot off, and Corin's guards take him away."
    ],
    {
     "bg": "hall"
    },
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin comes down the gangplank with a box in her arms. Lead. Grey. The size of a loaf. She carries it up the hill to the Hall like it might go off."
    ],
    [
     "nar",
     "She doesn't open it on the steps. She waits until they're inside. Quill. Teo. Hanne. Mom. Sallow, with onion dirt under her nails. Seren. {N}."
    ],
    [
     "p2_tamsin",
     "It was under the floor of the deepest vault. Under the vault under that. Under the first Ledger. Nobody's opened that floor in a thousand years. There was a seal on it with no name. Just a weight. A black one."
    ],
    {
     "choice": [
      {
       "t": "Read it out loud. To everyone. Counted.",
       "note": "You had the oldest page read out loud, to everyone.",
       "set": {
        "p2_page_loud": 1
       },
       "steps": [
        [
         "me",
         "Read it out loud. Open the doors. Let the Row hear."
        ],
        [
         "p2_tamsin",
         "You're sure?"
        ],
        [
         "me",
         "That's the Compact. Out loud. Same for everyone. If it's bad, it's everybody's bad."
        ],
        [
         "nar",
         "Quill opens the big doors. The Row is still on the steps. They go quiet."
        ]
       ]
      },
      {
       "t": "Read it just between you first.",
       "note": "You had the oldest page read between a few of you first.",
       "set": {
        "p2_page_quiet": 1
       },
       "steps": [
        [
         "me",
         "Just us. First. Then we decide how to tell everyone."
        ],
        [
         "nar",
         "Tamsin nods. She looks relieved."
        ],
        [
         "p2_tamsin",
         "The Tithe would have said that too. That's not a reason not to. It's just a reason to be careful."
        ],
        [
         "nar",
         "Quill shuts the big doors. They go quiet."
        ]
       ]
      }
     ]
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "Tamsin opens the box."
    ],
    [
     "nar",
     "Inside there's one sheet. Not paper. Something older. Skin, maybe, or bark, brown and stiff, folded once. The writing on it is in an ink that's gone the colour of dried blood, in a hand nobody in the room knows. It's not the Tithe's neat clerk writing. It's bigger. Older. Like someone who wrote very rarely, and pressed hard."
    ],
    [
     "nar",
     "Teo leans in. Teo can read almost anything."
    ],
    [
     "teo",
     "It's not a law."
    ],
    [
     "p2_tamsin",
     "No."
    ],
    [
     "teo",
     "It's a receipt."
    ],
    [
     "nar",
     "He reads it out. His voice goes flat and careful, the way it does when he's counting something that scares him."
    ],
    [
     "teo",
     "One Root. Sold to the people of the shores. Paid in light."
    ],
    [
     "teo",
     "Balance owing."
    ],
    [
     "teo",
     "Collector due when the Flower opens."
    ],
    {
     "gain": {
      "gold": 6000,
      "xp": 20000
     }
    },
    [
     "log",
     "Quill read the roll. Nobody answered for Pia, so I did. Mom answered for Dad. Then he read my name."
    ],
    [
     "log",
     "Old Tithe boats chased Tamsin into the harbour. They wanted the box at the bottom of the sea."
    ],
    [
     "log",
     "The oldest page isn't a law. It's a bill of sale. The Root was sold to us. And we never finished paying."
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
     "Nobody says anything for a long time."
    ],
    [
     "nar",
     "Then Sallow, very quietly, from her chair:"
    ],
    [
     "p2_sallow",
     "Sold. By whom?"
    ],
    [
     "nar",
     "Nobody knows. There's no name. Just the black weight on the seal."
    ],
    [
     "nar",
     "Tamsin turns the sheet over. The back is blank, except for one thing, in the bottom corner, very small. A tally. The kind Teo scratches on walls. A long line of little marks, and at the end of it, a space."
    ],
    [
     "nar",
     "{N} thinks of the Root. Of how old it felt. Tired all the way down. A thousand years of hooks and chains and posts. A thing that only ever wanted to be asked. Somebody had it first. Somebody sold it. Somebody's been waiting a very long time to be paid."
    ],
    [
     "nar",
     "And the Flower opened."
    ],
    [
     "nar",
     "He goes to the window. Everyone goes with him."
    ],
    [
     "nar",
     "Out past the harbour mouth, the Deepling is lying in the grey water where it always lies now. As they watch, every blue light down its side goes dark at once. Then it dives. Straight down. Fast. Like something hiding."
    ],
    [
     "nar",
     "Hanne grabs his arm."
    ],
    [
     "hanne",
     "The tower. Look."
    ],
    [
     "nar",
     "Not their tower. Past it. Past the harbour mouth. Past the end of the sea. Out where Orrel's map goes to pencil, and then to nothing, out at the very edge of the world, where there are no shores at all."
    ],
    [
     "nar",
     "A light."
    ],
    [
     "nar",
     "One. Steady. Not blinking in any code they know. Just there, on the edge of the sea, where nothing has ever been."
    ],
    [
     "nar",
     "And then, so low they feel it in the floor before they hear it, a sound comes across the water. Deeper than the Deepling. Deeper than the Root. Like a very large door, very far away, being opened."
    ],
    [
     "nar",
     "Something has heard."
    ],
    [
     "nar",
     "Something is answering."
    ],
    {
     "panel": [
      {
       "bg": "epilogue",
       "cap": "Out past the end of every map, a light where no shore has ever been.",
       "fx": "sea"
      },
      {
       "bg": "epilogue",
       "who": "p2_tamsin",
       "side": "r",
       "say": "Collector due when the Flower opens.",
       "fx": "white"
      },
      {
       "bg": "epilogue",
       "who": "me",
       "side": "l",
       "cap": "The Flower opened. Something is coming to collect."
      }
     ]
    },
    {
     "title": "End of Part Two"
    },
    [
     "nar",
     "MEASURED will continue in Part Three."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a27_lamps",
   "name": "The Bow Lamps",
   "giver": "a3_pim",
   "tip": "Pim is lighting the bow lamps on every boat in the harbour, one by one, and eels keep coming up the mooring ropes after the light. Keep them off him until the last lamp is lit.",
   "req": 74,
   "area": "harbourdusk",
   "tier": 97,
   "mission": "survive",
   "time": 50,
   "style": "given",
   "waves": [
    [
     [
      "rooteel",
      18
     ]
    ],
    [
     [
      "rooteel",
      14
     ],
     [
      "rootspawn",
      10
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
    "gold": 5720,
    "xp": 11700
   },
   "bg": "harbourdusk",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "Forty boats. Forty lamps. I said I'd do it, so I'm doing it."
    ],
    [
     "me",
     "In the dark? With eels?"
    ],
    [
     "a3_pim",
     "Especially with eels. They hate a lit boat. That's how you know you're doing it right."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The last eel gets halfway up Pim's rope with its jaws open. {N} pulls it off by the tail and swings it into the iron mooring ring, hard, and it hangs there limp, and then slides off into the water in a slow curl and sinks."
    ],
    [
     "a3_pim",
     "Forty. All lit. Look at that. Like a street on the water."
    ]
   ]
  },
  {
   "id": "j_a27_wall",
   "name": "The Wet Band",
   "giver": "corin",
   "tip": "The sea has gone down and left a wet band along the wall, and things have nested in the cracks. Corin wants them out before the masons start. Clear the wall.",
   "req": 75,
   "area": "charter",
   "tier": 97,
   "mission": "clear",
   "style": "given",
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
      16
     ],
     [
      "unlit",
      10
     ]
    ],
    [
     [
      "rootspawn",
      26
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 5760,
    "xp": 11800
   },
   "bg": "charter",
   "intro": [
    {
     "L": "me",
     "R": "corin"
    },
    [
     "corin",
     "The masons won't touch it. They say the cracks are looking at them."
    ],
    [
     "me",
     "Are they?"
    ],
    [
     "corin",
     "Probably. Go and look back. Harder than they are."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "corin"
    },
    [
     "nar",
     "The last pale thing tries to squeeze back into its crack. {N} gets it by the middle and drags it out and slams it against the wet stone until it splits open and stops moving, and the crack is just a crack."
    ],
    [
     "corin",
     "Good. Now the masons can complain about something else."
    ]
   ]
  }
 ],
 "pits": []
});})();
