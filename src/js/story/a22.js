/* MEASURED - Part Two, act XXIII: Flood Year, chapters 152-159. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a22",
 "cast": {},
 "bosses": {
  "a23_rootmother": {
   "name": "The Root-Mother",
   "title": "Every bulb on the cliff came out of her",
   "draw": "spider",
   "bid": "a23_rootmother",
   "hp": 153000,
   "dmg": 380,
   "spd": 70,
   "r": 68,
   "s": 4.8,
   "col": "#7c9a52",
   "bul": "#c8f07e",
   "pat": [
    "summon:rootspawn",
    "slam",
    "rain",
    "chase",
    "summon:rootspawn",
    "ring",
    "lunge",
    "spiral"
   ]
  },
  "a23_sluicebeast": {
   "name": "The Sluice-Beast",
   "title": "Mud and root and claws, wedged in the drain",
   "draw": "spider",
   "bid": "a23_sluicebeast",
   "hp": 120488,
   "dmg": 388,
   "spd": 96,
   "r": 64,
   "s": 4.6,
   "col": "#5e4c38",
   "bul": "#9fdcae",
   "pat": [
    "lunge",
    "slam",
    "fan",
    "summon:rooteel",
    "ring",
    "chase",
    "rain",
    "slam"
   ]
  }
 },
 "chapters": [
  {
   "id": "c152",
   "act": 23,
   "req": 100,
   "title": "After",
   "blurb": "The morning after. Two hundred and some people on a cliff, and not one of them will take your hand.",
   "steps": [
    {
     "title": "After"
    },
    {
     "bg": "floodcamp"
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
     "Morning comes up grey. It doesn't feel like it has any right to."
    ],
    [
     "nar",
     "{N} sits on the edge of the cliff with his boots over nothing. Below him, where Hush was, there's only sea. Flat. Grey-green. Up to the cliff's waist. No beach. No black sand. No rocks. No white road. Just water, and bits of things floating in it."
    ],
    [
     "nar",
     "A sandal. A basket. A long white board from the Lift's landing, turning round and round, slowly, like it can't decide which way to go."
    ],
    [
     "nar",
     "Seren's three words are still in the air. Nobody has said anything since that would push them out."
    ],
    [
     "think",
     "You did this. She's right. That's the worst part. She doesn't even have to shout."
    ],
    [
     "nar",
     "He has Maud's washing book open on a flat white stone beside him, page by page, drying in the wind. Six sheets. Don't grip. Two shirts. The ink has run on some of them. Not on the holding lines. Maud wrote those in something that doesn't run."
    ],
    [
     "nar",
     "Behind him, Hush sits in rows on the white stones by the winch. The way they queued. Wet. Wrapped in whatever the clerks could carry out of the Press. Some of them have grey Assessor coats over their shoulders. Nobody seems to have thought about that. They're just warm."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo is going along the rows with Marrow's book. He isn't counting this time. He's asking. He takes each person's hand, and signs into it, and waits, and writes."
    ],
    [
     "me",
     "What are you asking them?"
    ],
    [
     "teo",
     "Who's missing. From them. Not from me."
    ],
    [
     "nar",
     "He shows {N} a page. Names. Not words, because the Unlit don't have spoken names. Little drawings. A fish. Two dots. A hand with a bent finger. Each one is how somebody taps their name on their chest."
    ],
    [
     "teo",
     "Bent finger was a man who mended nets. His wife wants it written down. So it's written."
    ],
    [
     "nar",
     "Then Teo shuts the book and goes on to the next row. He doesn't say anything else. He's said less every hour since the Lift came up."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "{N} gets up. He goes along the rows himself. He doesn't know what else to do."
    ],
    [
     "nar",
     "At home, when something bad happens, you go round. You knock. You take soup. You put your hand on somebody's shoulder. So he holds out his hand, palm up, the Hush way, to the first woman in the first row. So she can sign into it, if she wants. Thief. Fool. Anything."
    ],
    [
     "nar",
     "She looks at his hand. Then she folds her own hands in her lap."
    ],
    [
     "nar",
     "The next one does the same. And the next. All the way down the row. Nobody hits him. Nobody shouts. In Hush, nobody ever shouts. They just don't put their hands in his."
    ],
    [
     "p2_ulla",
     "Stop that. You're making it worse."
    ],
    [
     "me",
     "I'm trying to say sorry."
    ],
    [
     "p2_ulla",
     "In Kell, when you burn down somebody's hut, you don't go round saying sorry. You build them a new hut. Then you say sorry. Then they decide."
    ],
    [
     "nar",
     "Ulla's hood is gone. Her hair has dried into a shape like a startled hen. She has Biscuit on a rope, and Fen has Biscuit's other end."
    ],
    [
     "p2_fen",
     "[signs] Dog is wet. Everything is wet. My light isn't wet."
    ],
    [
     "nar",
     "He holds up his hand. The little gold light is still there, in the middle of his palm, the size of a pea. In the grey morning, it's the warmest thing on the cliff."
    ],
    [
     "nar",
     "{N} looks at it for longer than he means to."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Out in the bay, a sail."
    ],
    [
     "nar",
     "The Present comes round the point slowly, low in the water, with her paint scraped off down one whole side like a knee after a fall. One mast is short by a third. The rest of her is there. Pim is at the wheel. Even from the cliff, {N} can see him waving his whole hat."
    ],
    [
     "a8_aran",
     "She went up it. The whole wave. I watched her go up it like a cart up a hill."
    ],
    [
     "me",
     "Pim's waving like it was a party."
    ],
    [
     "a8_aran",
     "To Pim, it probably was. Hask will tell us later how many times he was sick. He'll have counted."
    ],
    [
     "nar",
     "Dad has his cane in one hand and a cup of something hot in the other. He holds the cup out. {N} takes it. Dad doesn't say anything about yesterday. He doesn't say anything about the rock, or the dust, or what he said on the point. He just stands there with his shoulder near {N}'s shoulder, not quite touching."
    ],
    [
     "nar",
     "It's the most anyone has said to {N} all morning."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Wend comes out of the Press at noon with a line of clerks behind him. They're carrying bread. Blankets. White sheets, folded in halves, the way Maud liked. Nobody told them to. Nobody here has ever had to."
    ],
    [
     "p2_keeper",
     "The Mother's rooms are empty. The heart is cold. There are beds for everybody inside, Mr Vey. Hundreds. They're dry."
    ],
    [
     "nar",
     "Oke is standing on the other side of the winch. She reads Teo's hands as he signs it. Then she looks up at the Press. At the white towers. At the pipes coming up out of the rock like the legs of something sleeping."
    ],
    [
     "nar",
     "She signs one thing. Teo doesn't even need to say it. Everyone on the cliff can read her face."
    ],
    [
     "teo",
     "She says Hush sleeps outside. Hush won't sleep in the place that ate its babies."
    ],
    [
     "p2_keeper",
     "Then I'll bring the beds out."
    ],
    [
     "nar",
     "And he does. Sheets become tents, tied to Press lamp-posts and winch rails and the clerks' own coat hooks. By the afternoon there's a camp on the cliff top. A white one, flapping, crooked, two hundred people under it. Hush, out in the open, in a wind it has never felt before."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Then the night comes, and with it, the noise in the cliff."
    ],
    [
     "nar",
     "Scratching. Inside the rock. Inside the ninety great pipes that come up out of the sea and into the Press. Something is climbing up them. Lots of somethings. Toward the only lights on the shore."
    ],
    [
     "a10_seren",
     "Up. Everybody up. Kids in the middle."
    ],
    [
     "nar",
     "She doesn't look at {N} when she says it. She says it to the air near him."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c152b1",
      "name": "The First Night",
      "area": "floodcamp",
      "tier": 77,
      "mission": "hold",
      "time": 60,
      "style": "camp",
      "tents": 3,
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
         16
        ]
       ]
      ],
      "tip": "Things are climbing up out of the pipes toward the new camp. They go for the tents. Keep the tents standing until morning."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come out of the pipe mouths in a green rush. Bulbs on root legs. Eels, bright and slick from the climb. A few tall grey stalkers, driven up out of drowned caves, blinking at the light."
    ],
    [
     "nar",
     "{N} doesn't stop to think. The bulbs he splits open with his boot heel, and the little ones inside get stamped flat before they can run. The eels he grabs by the tail and swings into the winch frame until they stop being eels."
    ],
    [
     "nar",
     "A stalker gets its long arms round the corner post of the middle tent. Ulla puts her spear-head through the back of its neck. It goes over the cliff, still holding the post, and the post goes with it."
    ],
    [
     "p2_ulla",
     "That was a good post."
    ],
    [
     "nar",
     "By dawn, the white stones are green and wet and still. Nothing that came up the pipes is going back down them."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "In the afternoon, Hush sits down in a ring. Not rows. A ring. Everyone. Even the children. Oke stands in the middle. Teo stands next to her, to speak what she signs. He looks like he'd rather be anywhere else."
    ],
    [
     "nar",
     "Oke signs. Teo says it."
    ],
    [
     "teo",
     "She asks who opened the Press."
    ],
    [
     "nar",
     "Everyone in the ring already knows. They knew on the beach. They knew in the Lift. They're asking anyway."
    ],
    [
     "nar",
     "That's the Hush way. {N} learned it in the cave. You ask, even when you know. You make the other person say it."
    ],
    [
     "nar",
     "He stands up."
    ],
    {
     "choice": [
      {
       "t": "\"Me. Only me. Put it on me.\"",
       "note": "On the cliff top, Hush asked who opened the Press. You said it was you alone and asked them to put all of it on you. Oke let you carry it.",
       "steps": [
        [
         "me",
         "Me. I opened it. Not Oke. Not Seren. Not the Mother. Me. Whatever you want to put on somebody, put it on me."
        ],
        [
         "nar",
         "Teo signs it. Slowly. Into the air, so the whole ring can see."
        ],
        [
         "nar",
         "Nobody moves. Then, one at a time, they nod. Not kindly. The way you'd nod at a man who's just said he'll carry the heaviest end of the boat."
        ],
        [
         "nar",
         "Oke signs something short."
        ],
        [
         "teo",
         "She says good. Then carry it."
        ]
       ],
       "set": {
        "p2_blame_take": 1
       }
      },
      {
       "t": "\"Me. And I'm not going anywhere. Tell me what's next.\"",
       "note": "On the cliff top, Hush asked who opened the Press. You said it was you, and asked them to tell you what to do next instead of letting you carry it alone. Oke didn't like it. She didn't say no.",
       "steps": [
        [
         "me",
         "Me. I opened it. I'm not going to say it wasn't. But I'm not going to stand here and be your reason and then sail away either. You tell me what Hush needs next. I'll do it. That's all I've got."
        ],
        [
         "nar",
         "Teo signs it into the air. Halfway through, his hands slow down, as if they don't like the shape of it."
        ],
        [
         "nar",
         "A murmur goes round the ring. Not a sound. A ripple of hands."
        ],
        [
         "nar",
         "Oke watches him for a long time. Then she signs something short."
        ],
        [
         "teo",
         "She says you don't get to ask Hush for orders yet. She says you'll know when."
        ]
       ],
       "set": {
        "p2_blame_share": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 4080,
      "xp": 14360
     }
    },
    [
     "log",
     "The morning after. Hush sits on the cliff top in Assessor coats. Nobody will put their hand in mine. Ulla says in Kell you build the hut first, then say sorry."
    ],
    [
     "log",
     "Hush won't sleep in the Press. Wend brought the beds outside. Things climbed up the pipes in the night, toward our lights, and died on the white stones. Hush asked who opened it. I said me."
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
     "When the ring breaks up, Oke walks straight past {N}. Then she stops."
    ],
    [
     "nar",
     "She comes back. She takes his hand, without looking at him. Not gently. She turns it over, palm up, and signs into it. Short and hard, like someone knocking on a door they don't want opened."
    ],
    [
     "nar",
     "He reads it with his skin. Then he reads it again, in case he got it wrong. He didn't."
    ],
    [
     "nar",
     "Not thief."
    ],
    [
     "nar",
     "Worse."
    ],
    [
     "nar",
     "Child."
    ]
   ]
  },
  {
   "id": "c153",
   "act": 23,
   "req": 100,
   "title": "Seren's Split",
   "blurb": "A white ship comes to a drowned bay with bread, dry beds, and a pen. Some people take the pen.",
   "steps": [
    {
     "title": "Seren's Split"
    },
    {
     "bg": "floodcamp"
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
     "The white ship comes in on the morning tide."
    ],
    [
     "nar",
     "Three masts. A clean hull. Sails so white they hurt to look at against the grey sea. She drops anchor in the drowned bay, right over where the drip cave used to be, and sits there, very still, like a swan that's sure of the pond."
    ],
    [
     "nar",
     "Lio is on the cliff edge with Dad's binnacle lamp and his notebook. The ship's top lamp is blinking. Long, short, short. Long. Lio's pencil moves with it."
    ],
    [
     "a8_lio",
     "She's talking to somebody south of here. I've got most of it."
    ],
    [
     "me",
     "Read it."
    ],
    [
     "a8_lio",
     "Press. Lost. Heart cold. Hush... written off."
    ],
    [
     "nar",
     "He stops. He doesn't want to say the last bit. He says it anyway. He's Lio."
    ],
    [
     "a8_lio",
     "Vey. Door. At large."
    ],
    [
     "nar",
     "Ulla, beside him, laughs out loud."
    ],
    [
     "p2_ulla",
     "At large. Like a bear."
    ],
    [
     "me",
     "Thanks, Ulla."
    ],
    [
     "p2_ulla",
     "It's a compliment. They only say it about the big ones."
    ],
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "By noon there are boats at the foot of the cliff, where the Lift cage hangs over the water. The Lift still works. Hask and the clerks greased the chains. It's just shorter now. It goes down to the sea and stops."
    ],
    [
     "nar",
     "The man who comes up in it wears a grey hood and a white hook on his belt. Behind him, a clerk with a book. Behind the clerk, six marines in white plate, standing so straight they look nailed to the cage."
    ],
    [
     "nar",
     "The hooded man bows. Neat. Small. Polite."
    ],
    [
     "p2_pruner",
     "Good afternoon. The Comptroller regrets what happened to this shore. She's sent bread. And an offer."
    ],
    [
     "nar",
     "The clerk opens the book on a little stand. There's a pen in it. The ink on the nib is wet."
    ],
    [
     "p2_pruner",
     "Anyone who signs the Charter is counted. Anyone counted is fed. Passage on this ship to a dry shore, where the Press still holds and the sea stays down. Same for everyone. No heroes. No asking."
    ],
    [
     "nar",
     "He smiles at {N}, a shop-bell smile. Ding."
    ],
    [
     "p2_pruner",
     "Nobody is made to sign. We aren't like that. We only write down who does."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren's raiders are standing at the back of the crowd. The fighters of Hush. The ones who painted their faces with ash and put out the white road's lamps, who learned the sword from Seren in the dark. There were forty of them before the wave."
    ],
    [
     "nar",
     "One of them walks forward. A tall man with a shaved head and a scar through his lip. Seren calls him Stone, because he never moves until he does."
    ],
    [
     "nar",
     "He signs at the clerk. Then he takes the pen."
    ],
    [
     "nar",
     "Seren goes very still."
    ],
    [
     "a10_seren",
     "Stone."
    ],
    [
     "nar",
     "He signs back at her, over his shoulder, without stopping. Teo is standing near. He doesn't say it out loud. He hasn't said much of anything for two days. {N} reads it anyway, because Stone signs big."
    ],
    [
     "nar",
     "You said fight the white ones. White ones kept the sea down. Door opened it. I go where the sea stays down."
    ],
    [
     "nar",
     "He writes his mark. A little stone, drawn with three lines. The clerk blots it."
    ],
    [
     "nar",
     "Then another raider comes forward. And another. Nineteen, in the end. Nineteen marks, blotted, one under the other."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      [
       "nar",
       "Seren turns and looks at {N}. She hasn't looked at him straight since the sorting floor. Since he told Mercer to get up and go home. She looks now."
      ],
      [
       "a10_seren",
       "You let the white ones walk away once. Now watch them walk away with mine."
      ]
     ],
     "else": [
      [
       "nar",
       "Seren turns and looks at {N}. Not angry. Worse. Tired."
      ],
      [
       "a10_seren",
       "I taught every one of them to hold a sword. And you taught them what happens when you open a door."
      ]
     ]
    },
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "The hooded man closes the book. Then he looks past {N}, toward the middle of the camp. Toward the tent where Wend sleeps with the Keeper children."
    ],
    [
     "p2_pruner",
     "One more thing. Unfortunately, Keepers are not free to sign or not sign. They belong to the Press. The Press is lost. So they belong to Tithe. We'll take them now."
    ],
    [
     "nar",
     "Nell is standing in the door of the tent. Her hands are grey past the knuckles. Tansy is behind her legs."
    ],
    [
     "me",
     "No."
    ],
    [
     "p2_pruner",
     "That wasn't a question, Mr Vey. I'm told you're very fond of questions."
    ],
    [
     "nar",
     "The six marines step out of the cage. More are coming up behind them, cage after cage, with hooks."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c153b1",
      "name": "Nobody's Property",
      "area": "floodcamp",
      "tier": 77,
      "mission": "clear",
      "style": "camp",
      "tents": 4,
      "ally": "a10_seren",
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
       ]
      ],
      "tip": "Tithe's marines came up the Lift for the Keeper children. They'll pull the tents down to get them. Don't let them."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The first hook comes for Nell's tent. {N} catches the chain, and pulls, and the man on the other end of it comes with it, and goes past {N}, and keeps going, off the edge of the cliff. He doesn't even have time to shout."
    ],
    [
     "nar",
     "The marines lock shields round the children's tent. {N} breaks the middle one with his fist and the man behind it folds over it like a shirt on a line. Seren comes through the gap. She isn't fighting for {N}. She's just fighting. Every cut is short and angry and finished."
    ],
    [
     "nar",
     "The hooded man is the last one. He backs toward the Lift with his hook up. {N} takes the hook off him and throws it away. Then he puts him in the cage and drops the brake. The cage falls all the way to the sea with the hooded man inside it, banging off the cliff, and doesn't come back up."
    ],
    [
     "nar",
     "Hask will have to fish it out later. Nobody minds."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Nell comes out of the tent. She looks at the bodies on the white stones. Then at {N}."
    ],
    [
     "p2_keeper",
     "You decided for us again."
    ],
    [
     "me",
     "They were going to drag you to Tithe."
    ],
    [
     "p2_keeper",
     "I know. I'm only saying. You keep deciding. One day you should ask."
    ],
    [
     "nar",
     "She goes back in. Tansy waves at {N} from behind the flap, very small, with a grey hand."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "At the foot of the cliff, the nineteen are climbing into the white ship's boats. Stone is the last. He stands at the edge of the water with his pack on his shoulder, waiting for the boat to come back for him."
    ],
    [
     "nar",
     "{N} goes down in the next cage. He doesn't know why. Seren comes too. She doesn't say why either."
    ],
    {
     "bg": "hush"
    },
    [
     "nar",
     "Down here, the drowned bay is never still now. The water slaps at the cliff. Under it, green lines glow where the Root runs, fatter every day, like veins on the back of an old man's hand."
    ],
    [
     "nar",
     "The first boat is halfway out to the white ship when the water round it starts to boil."
    ],
    [
     "a10_seren",
     "Eels. Under the boat. They're going for the oars."
    ],
    [
     "nar",
     "The sailors have stopped rowing. The deserters are beating at the water with their hands. A bright head comes up over the side, and a man goes over with it, and doesn't come up."
    ],
    [
     "nar",
     "Then the bulbs start crawling up the wet rock toward the cage, toward {N}, toward the light in his chest."
    ],
    [
     "me",
     "They're leaving us, and I'm still going to do this. You know that."
    ],
    [
     "a10_seren",
     "I know. It's the most annoying thing about you."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c153b2",
      "name": "The Lift Foot",
      "area": "hush",
      "tier": 77,
      "mission": "survive",
      "time": 50,
      "ally": "a10_seren",
      "waves": [
       [
        [
         "rooteel",
         16
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "rootspawn",
         14
        ],
        [
         "rooteel",
         12
        ]
       ],
       [
        [
         "rooteel",
         18
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "The deserters' boats are being dragged under at the foot of the cliff. Draw the eels and the crawlers onto you until the boats get clear."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} opens his hand over the water, just a little. Just enough. Every eel in the bay turns toward it at once, like dogs to a dinner bell. They leave the boats alone and come at him instead, up the rock, over each other, in a bright writhing heap."
    ],
    [
     "nar",
     "He shuts his hand. He meets them at the top of the rock with his fists, and they burst against the cage bars and the stones, and fall back into the sea in pieces. Seren works the edge, cutting the bulbs off the rock before they can split."
    ],
    [
     "nar",
     "When it's over, the water at the foot of the cliff is full of floating green bits, going round and round. The boats are at the white ship. All but one man got there."
    ],
    {
     "choice": [
      {
       "t": "\"Ask them to stay.\"",
       "note": "At the foot of the cliff you asked Stone and the nineteen to stay with Hush. They listened. They went anyway.",
       "steps": [
        [
         "me",
         "Stone. Stay. Please. I know what I did. Stay anyway. Hush needs fighters more than Tithe does."
        ],
        [
         "nar",
         "Seren signs it for him. Her hands are stiff, but she signs it right."
        ],
        [
         "nar",
         "Stone listens to the whole thing. He doesn't turn away. Then he signs back, slowly, so {N} can read it without help."
        ],
        [
         "nar",
         "You asked. Good. No."
        ],
        [
         "think",
         "That's what asking is. Sometimes the answer's no. I always forget that bit."
        ]
       ],
       "set": {
        "p2_split_ask": 1
       }
      },
      {
       "t": "\"Let them go. Give them the bread.\"",
       "note": "At the foot of the cliff you let Stone and the nineteen go, and sent half of Tithe's own bread with them. Stone looked at you for a long time before he got in the boat.",
       "steps": [
        [
         "me",
         "Let them go. And give them half the bread. Tithe's bread. They'll need it more than we need to keep it."
        ],
        [
         "nar",
         "Seren stares at him. Then she picks up a sack from the pile and throws it into the boat, hard."
        ],
        [
         "nar",
         "Stone looks at the sack. Then at {N}, for a long time. He doesn't sign anything. He just taps his chest twice. Knock-knock. Still here."
        ],
        [
         "nar",
         "Then he gets in the boat."
        ]
       ],
       "set": {
        "p2_split_let": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 4120,
      "xp": 14480
     }
    },
    [
     "log",
     "A white ship came to the drowned bay with bread and a pen. Nineteen of Seren's raiders signed the Charter. Stone said the white ones kept the sea down, and I opened it. He's not wrong."
    ],
    [
     "log",
     "Tithe wanted the Keeper children too. Their marines came up the Lift with hooks. The Lift took their captain back down the fast way. Nell says I keep deciding for them."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "The boat goes out across the grey water. Then it comes back, empty, for the last one."
    ],
    [
     "nar",
     "The last one is Seren."
    ],
    [
     "nar",
     "She has her pack on her shoulder. {N} didn't see her pick it up. She has one foot in the boat. The sailor at the oars is waiting, polite, oars up."
    ],
    [
     "nar",
     "{N} doesn't say anything. He doesn't ask. He thinks if he asks, she'll go."
    ],
    [
     "nar",
     "She stands there with one foot in the boat for a long time. Long enough that the sailor starts to look at his oars."
    ],
    [
     "nar",
     "Then she takes her foot out."
    ],
    [
     "nar",
     "She drops her pack on the wet stones and turns round. She walks past {N} to the Lift cage, and gets in, and holds the bars, and doesn't look at him."
    ],
    [
     "a10_seren",
     "Don't. Don't thank me. I'm not staying for you."
    ],
    [
     "me",
     "Then why?"
    ],
    [
     "a10_seren",
     "Somebody has to be here to see what you break next."
    ]
   ]
  },
  {
   "id": "c154",
   "act": 23,
   "req": 100,
   "title": "Building High",
   "blurb": "The sea keeps coming up the cliff. So the camp goes up too. Something else has been climbing all along.",
   "steps": [
    {
     "title": "Building High"
    },
    {
     "bg": "floodcamp"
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
     "The sea comes over the edge at midnight."
    ],
    [
     "nar",
     "Not a wave. Just spray at first, thrown up the cliff by the wind, salty and cold. Then a slap of real water, over the lip, across the white stones, into the nearest tent. Somebody's blankets go floating past the winch like a lost dog."
    ],
    [
     "nar",
     "Then the stones by the winch start to crack."
    ],
    [
     "nar",
     "Up through the white paving, between the tents, a fist of root pushes into the air. Thick as a man's leg. Glowing green-gold. It comes out of the old pipe under the landing, slow and steady, the way a plant comes up in spring if you could watch it all happen in one night."
    ],
    [
     "nar",
     "Hanne is on her knees beside it with her glass and her little brass rule, measuring it. Of course she is."
    ],
    [
     "hanne",
     "A finger an hour. It's coming up the pipes, Vey. All ninety of them. Nobody's pushing it down any more, so it's coming up to see."
    ],
    [
     "me",
     "And the sea?"
    ],
    [
     "hanne",
     "Four hands higher than the morning before the wave. And still going."
    ],
    [
     "nar",
     "She sits back on her heels. The rain is running off the end of her nose."
    ],
    [
     "hanne",
     "There's a word for this in the old books. In the Kell songs too. A flood year. A year when the water just doesn't stop. They only ever had one, in all the books. They didn't write much after it."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel comes out of her tent with a sail over her arm. She's been sewing it for a week. A new topsail for the Present, out of Press sheets. Her stitches are terrible. She says so herself, often."
    ],
    [
     "a9_orrel",
     "There's high ground behind the white city. Up past the towers. A hollow in the rock where they kept rain for the Press. I saw it from the bridge."
    ],
    [
     "me",
     "How high?"
    ],
    [
     "a9_orrel",
     "Higher than this, boy. Which is all we can ask of anything this week."
    ],
    [
     "nar",
     "So, in the morning, they move."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Everything goes up. Tents. Bread. Blankets. Old people, on doors carried by four. The clerks carry too, in their grey coats, puffing. Wend carries a whole stack of pots on his head like a market woman. The Keeper children carry nothing. Their hands are too grey. They walk in a line holding each other's sleeves."
    ],
    [
     "nar",
     "Ulla runs the carrying lines the way she'd run a hunt, with a lot of shouting. Biscuit has been tied to a little cart. She pulls it up the hill with three water barrels in it, very proud, tail going the whole way."
    ],
    [
     "p2_ulla",
     "Faster! Old man, put that down, that's not yours. Fire-boy, that's a door, not a hat."
    ],
    [
     "me",
     "It's how you carry doors."
    ],
    [
     "p2_ulla",
     "It's how fools carry doors."
    ],
    [
     "nar",
     "Halfway up, past the last tower, the ground starts moving under their feet."
    ],
    [
     "nar",
     "The pipes come up out of the rock here, the big white ones, and the root has found them. Every joint has a green fist coming out of it. And out of every fist, the bulbs are dropping, splitting, and crawling straight for the people on the path."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c154b1",
      "name": "The Carry",
      "area": "floodcamp",
      "tier": 78,
      "mission": "survive",
      "time": 60,
      "style": "camp",
      "tents": 3,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "rootspawn",
         20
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
         "rootspawn",
         22
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "The whole camp is moving up the hill, and the root is spilling out of the pipes along the path. Keep the half-built tents standing until everyone's through."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} stands on the path and lets nothing past. The bulbs he kicks back against the pipes, where they burst like rotten melons. The eels he drowns in Biscuit's water barrels, one after another, holding them under until they stop."
    ],
    [
     "p2_ulla",
     "That's our drinking water!"
    ],
    [
     "me",
     "It was this or the old man."
    ],
    [
     "p2_ulla",
     "...Fine. But you're carrying the new water."
    ],
    [
     "nar",
     "When the path is clear, it's green and slippery for a hundred steps. The old man on the door is still on the door. He waves."
    ],
    {
     "bg": "floodcamp"
    },
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "The High Field is a bowl in the rock, as wide as Canal Street is long. Smooth stone sides. A flat bottom with old stone tanks in it, empty and dry. At the low end of the bowl, a stone lip, and in the lip, a gate."
    ],
    [
     "nar",
     "An iron gate in a stone frame. Behind it, a square chute cut down into the cliff, going down and down into the dark, toward the sea far below."
    ],
    [
     "a9_orrel",
     "A sluice. When it rains up here, the water runs to the low end and down the chute. They built everything to drain. They never trusted water to choose where it went."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo looks at the sluice. He opens his mouth. Then he shuts it again and writes in the book instead. He shows {N} the page."
    ],
    [
     "nar",
     "Sluice. One. Gate, iron. Chute, deep. Counted."
    ],
    [
     "nar",
     "That's all. No voice. {N} looks at him. Teo looks at the gate."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "That afternoon, while the tents go up, {N} sits with Hanne on the lip of the bowl. She's measuring the rain in a cup."
    ],
    [
     "me",
     "Maud said something for you. Before. On the rock."
    ],
    [
     "nar",
     "Hanne puts the cup down."
    ],
    [
     "me",
     "She said the Saltgate pays her a thread. From a crack under the harbour wall. Twice a minute, with a little hiccup on the second one. She said she knew it like a heartbeat. She said you'd know it like that too."
    ],
    [
     "nar",
     "Hanne takes off her glasses. She cleans them on her sleeve for a long time. They're already clean."
    ],
    [
     "hanne",
     "Eleven years I've watched that line. Twice a minute. The hiccup. I thought I was the only one in the world who knew about the hiccup."
    ],
    [
     "hanne",
     "I wasn't. That's nice. That's a nice thing to know."
    ],
    [
     "nar",
     "She puts her glasses back on and writes something in the corner of her notebook, small, and doesn't show him."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "At dusk, Dad comes up the hill with the lamps from the Press. Glass ones, on poles. He has a match ready. Then he stops, and looks at Oke."
    ],
    [
     "nar",
     "Every night on the cliff, the things in the pipes came toward the light. Lamps on the High Field will bring them up the hill. No lamps, and the camp is as dark as the drip cave was."
    ],
    [
     "nar",
     "Oke signs. Teo passes it into {N}'s palm with his fingers. Lately he signs more than he speaks. Dark is safe. Dark is Hush. Your choice. You are the one who asks."
    ],
    {
     "choice": [
      {
       "t": "\"Light the camp. We'll see them coming.\"",
       "note": "On the High Field you had Dad light the Press lamps round the camp. More came up the hill toward the light. You saw every one of them coming.",
       "steps": [
        [
         "me",
         "Light it. Not because Hush can't see in the dark. Because I can't. And if something comes, I want to see it before it gets to a tent."
        ],
        [
         "nar",
         "Dad lights them, one by one, all round the bowl. Warm yellow circles on the grey stone. The Unlit squint. Some of them hold their hands up. Fen doesn't. Fen puts his own light up next to the nearest lamp, to compare."
        ]
       ],
       "set": {
        "p2_camp_lit": 1
       }
      },
      {
       "t": "\"Keep it dark. Hush knows the dark.\"",
       "note": "On the High Field you kept the camp dark, the Hush way. Fewer things came up the hill. The ones that did came closer before anyone saw them.",
       "steps": [
        [
         "me",
         "Dark. Hush knows dark better than I know anything. If Hush says dark is safe, it's dark."
        ],
        [
         "nar",
         "Dad nods, and puts the match away, and lights only one lamp, low, at the sluice gate, with his hat over half of it. The Unlit settle into the dark like it's an old coat. Fen keeps his hand in his pocket, so his light won't show."
        ]
       ],
       "set": {
        "p2_camp_dark": 1
       }
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "In the middle of the night, the ground shakes."
    ],
    [
     "nar",
     "Not a wave this time. Footsteps. Big ones. Coming up the hill from the white towers."
    ],
    [
     "nar",
     "Something comes over the lip of the bowl. A bulb, like the little ones, but as big as a house. Pale green, glowing from inside, with dark shapes moving in it like seeds in a grape. It walks on root legs, dozens of them, thick as tree trunks. And as it walks, it drops bulbs behind it, one with every step, like a hen laying eggs as she runs."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "a10_seren",
     "That's where they all come from."
    ],
    [
     "me",
     "Then that's the one we kill."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c154b2",
      "name": "The Root-Mother",
      "area": "floodcamp",
      "tier": 78,
      "mission": "boss",
      "style": "camp",
      "tents": 4,
      "boss": "a23_rootmother",
      "ally": "a10_seren",
      "waves": [
       [
        [
         "rootspawn",
         16
        ],
        [
         "rooteel",
         6
        ]
       ]
      ],
      "tip": "Boss! The mother of every bulb on the cliff. She drops new ones as she walks, and they go for the tents. Break her legs and get inside her."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} goes under her. Between the legs, into the dark, where the bulbs drop out of her like rain. He takes the front legs out one at a time, and each one goes with a crack like a tree coming down, and she sags toward him."
    ],
    [
     "nar",
     "Then he climbs her, up the side of the bulb, and puts both fists through the skin and opens them inside."
    ],
    [
     "nar",
     "She goes up like a lamp full of oil. The light runs through her from the inside, and every seed in her bursts at once. The skin splits from top to bottom. What's inside comes out in a hot green flood, across the stones, steaming. The legs thrash for a while on their own, kicking down two empty tents. Then they curl up, black and smoking, like the legs of a dead spider in a window."
    ],
    {
     "gain": {
      "gold": 4160,
      "xp": 14600
     }
    },
    [
     "log",
     "The sea came over the cliff edge, and the root came up the pipes through the stones. We moved the whole camp up to the High Field. A stone bowl with a sluice at the low end. Hanne calls it a flood year."
    ],
    [
     "log",
     "I gave Hanne Maud's message about the hiccup. She cleaned her clean glasses. The Root-Mother came up the hill dropping bulbs, and I burst her from the inside. She took a tent with her before she died."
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
     "The tent she took was a full one."
    ],
    [
     "nar",
     "In the morning they dig. Ulla digs. Seren digs. The clerks dig in their grey coats. {N} digs until his hands bleed. They find three people under the root legs. A grandmother and two boys. Nobody needs to check. Everyone can see."
    ],
    [
     "nar",
     "Afterwards, Teo walks the rows with Marrow's book. Slowly. Every row. Every tent. His lips are moving, like always."
    ],
    [
     "nar",
     "When he's done, he comes and stands in front of {N}, the way he did on the white stones after the wave."
    ],
    [
     "nar",
     "{N} waits for the number."
    ],
    [
     "me",
     "Teo. Say it."
    ],
    [
     "nar",
     "Teo looks at him. His mouth opens. Nothing comes out. He shuts it, and tries again, and nothing comes out again."
    ],
    [
     "nar",
     "He takes {N}'s hand, and starts to sign the number into it. Then he stops halfway, and lets go, and walks away across the bowl."
    ],
    [
     "nar",
     "He doesn't look back. He doesn't say anything."
    ],
    [
     "nar",
     "Teo, who counts everything out loud, has stopped talking."
    ]
   ]
  },
  {
   "id": "c155",
   "act": 23,
   "req": 100,
   "title": "Grell's Letter",
   "blurb": "Post comes even to the end of the world. The Assessors carry everyone's. They never open any of it.",
   "steps": [
    {
     "title": "Grell's Letter"
    },
    {
     "bg": "hush"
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
     "At the lowest tide of the month, the sea pulls back far enough to show the top of the drip cave."
    ],
    [
     "nar",
     "Just the top. A black mouth in the cliff, half full of water, with green light moving in it. From the High Field, it looks like a drowned man's open mouth. Oke has been watching it for three days."
    ],
    [
     "nar",
     "This morning she goes down in the Lift, alone. {N} goes down in the next cage. Nobody asks him to. Nobody tells him not to."
    ],
    [
     "nar",
     "She's standing on the last dry rock when he gets there. She doesn't look round. She signs one thing, into the air, without turning, and he reads it."
    ],
    [
     "nar",
     "Hand wall."
    ],
    [
     "think",
     "The wall in the back of the drip cave. Every child born in Hush pressed a hand into the soft rock there, the day their light went up the cliff. So something of them stayed. Fen showed me his. It's the size of a biscuit."
    ],
    [
     "me",
     "The cave's full of water, Oke."
    ],
    [
     "nar",
     "She signs. Not full. Not yet. And she goes in."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c155b1",
      "name": "The Drip Cave",
      "area": "hush",
      "tier": 78,
      "mission": "clear",
      "style": "dark",
      "light": 220,
      "ally": "p2_oke",
      "waves": [
       [
        [
         "rooteel",
         16
        ],
        [
         "unlit",
         8
        ]
       ],
       [
        [
         "unlit",
         12
        ],
        [
         "rootspawn",
         10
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
       ]
      ],
      "tip": "The drip cave, half drowned, at the lowest tide. Eels in the water, stalkers on the ledges, and it's dark again. Keep Oke's back clear."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The stalkers that survived the wave have moved into the high ledges. They come down out of the dark, long and grey. Oke meets the first one before {N} can. She puts her knife into its throat without a sound, and it goes into the water without a sound."
    ],
    [
     "nar",
     "The eels come up out of the pool in a bright rush. One of them gets a coil round {N}'s legs and pulls. He goes under. Green light. Cold. Teeth."
    ],
    [
     "nar",
     "Then a hand grabs his collar and hauls. Oke drags him up onto the ledge, and stamps on the eel's head until it stops being a head."
    ],
    [
     "me",
     "Thank you."
    ],
    [
     "nar",
     "She signs into his palm, hard. Don't thank. Then she goes on into the dark."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "The hand wall is at the very back. The water is up to their chests. The root has grown right over it. A sheet of green-gold, glowing, smooth as wax, over every handprint in Hush."
    ],
    [
     "nar",
     "Oke puts her own hand flat on the root, over where the prints are."
    ],
    [
     "nar",
     "She stays like that while the tide starts to turn. The water creeps up to her shoulders."
    ],
    [
     "nar",
     "Then she takes her hand away, and walks out, past {N}, and doesn't sign anything at all."
    ],
    {
     "bg": "floodcamp"
    },
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "When they come back up, the post has come."
    ],
    [
     "nar",
     "Post. At the end of the world. A little white courier cutter sits in the bay, and a sealed canvas bag has come up in the Lift, addressed to the Press. Wend is sorting it on a stone, into neat piles."
    ],
    [
     "p2_keeper",
     "The Assessors carry everyone's. Even yours. They never open any of it. One for you, Mr Vey."
    ],
    [
     "me",
     "For me? How did they know where I was?"
    ],
    [
     "p2_keeper",
     "Everyone knows where you are, Mr Vey. You're at large."
    ],
    [
     "nar",
     "The letter is thick. Good paper. The seal is plain brown wax, with no mark in it. On the front, in very straight handwriting: Ren Vey. The Present. Wherever she is."
    ],
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "{N} reads it sitting on the lip of the bowl, with Dad next to him. He reads it out loud. Dad has a right to hear."
    ],
    [
     "a6_grell",
     "Vey. I'll be plain, because you'd want me to be. The Saltgate signed the Charter in the autumn. The council voted. I voted yes. I want you to hear that from me."
    ],
    [
     "a6_grell",
     "There are Assessor Keepers on the wall now. Their flames don't move in the wind. Every lamp is lit, every night. The sea has not come over once."
    ],
    [
     "a6_grell",
     "Everyone is Measured again, at the Hall. The plates only read now. They don't decide. The tithe is one tenth. Same for every house. Rich and poor. Counted. I have thought about it every day, and I believe it is right."
    ],
    [
     "a6_grell",
     "The Giving Table is closed. Giving is counted at the plates now. Nobody has to stand in a queue and be looked at."
    ],
    [
     "a6_grell",
     "I wanted you to hear this from a man who believes it, and not from a man who enjoys it. I have also put in something that isn't mine to send. Read it somewhere quiet."
    ],
    [
     "nar",
     "Inside the letter there's another letter. Folded small. Very small. Folded the way you'd fold something to hide it in a shoe."
    ],
    [
     "nar",
     "{N} knows the writing before he's opened it. He'd know it in the dark."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "He doesn't read this one out loud. He reads it to himself. Then he gives it to Dad."
    ],
    [
     "maren",
     "I'm all right. Don't make your face like that, I can see it from here."
    ],
    [
     "maren",
     "I still lay the table for four. Every night. Then I put three plates back. I've stopped being cross with myself about it."
    ],
    [
     "maren",
     "Her chair is still at the table. I can't move it. I can't sit in it. Bran sits in it when he comes for his tea, because he doesn't think, and I let him, and then I go out in the yard and shout at the washing."
    ],
    [
     "maren",
     "Is your father wearing his scarf. Are you eating. Don't come home till it's done. But come home."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad reads it twice. Then he folds it up exactly the way it came, small, and holds it in his fist. He doesn't say anything. He looks out to sea, north, for a long time."
    ],
    [
     "a8_aran",
     "She's shouting at the washing. That's good. That means she's all right."
    ],
    [
     "me",
     "Is it?"
    ],
    [
     "a8_aran",
     "No. But it means she will be."
    ],
    [
     "nar",
     "Then he unwinds the scarf from his neck, the old grey one Mom knitted, and looks at it, and winds it back on, tighter."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Before dark, he practises. He does it every evening now, at the lip of the bowl, with the washing book open on his knee."
    ],
    [
     "nar",
     "Tonight it's a cup of rain. Just water, in a tin cup, with his spark under it. The book says hold it like a sleeping baby's hand. Enough that it knows you're there. No more."
    ],
    [
     "nar",
     "The water goes still. Flat as glass. He feels it, the way you feel a held breath."
    ],
    [
     "p2_ulla",
     "One. Two. Three. Four."
    ],
    [
     "nar",
     "Then the spark leans, the way it always leans, and the water jumps out of the cup and into his face."
    ],
    [
     "p2_ulla",
     "Four. Same as yesterday. Teo would have counted it better. He'd have said counted at the end."
    ],
    [
     "me",
     "Teo's not saying anything at the end of anything."
    ],
    [
     "p2_ulla",
     "I know. I'm doing it for him. Badly. Like you."
    ],
    [
     "nar",
     "That evening, Wend says the courier will take letters back in the morning. Sealed. Unopened. That's the rule."
    ],
    [
     "nar",
     "{N} sits with a page of Press paper and a Press pen. He's been sitting there for an hour. Ulla is sitting next to him eating a fish, watching."
    ],
    [
     "p2_ulla",
     "You've written Dear Mom. That's all. I can read upside down."
    ],
    [
     "me",
     "I don't know what to tell her."
    ],
    {
     "choice": [
      {
       "t": "Tell her everything. Maud. Hush. All of it.",
       "note": "You wrote Mom the whole truth: Maud, the Press, the flood, the dead. It went back sealed in a white ship. If anyone opens it, they'll know everything.",
       "steps": [
        [
         "me",
         "Everything. Maud's dead. Hester's sister. I opened a machine and drowned half a town. If I write anything less, she'll know. She always knows."
        ],
        [
         "nar",
         "It takes him four pages. His handwriting gets worse as it goes. At the end, he writes that he's practising holding, from a book, and he's bad at it. He doesn't know why he puts that in. It feels like the truest part."
        ],
        [
         "p2_ulla",
         "It's very long. She'll cry."
        ],
        [
         "me",
         "She'll cry anyway. This way she knows what for."
        ]
       ],
       "set": {
        "p2_letter_whole": 1
       }
      },
      {
       "t": "Keep it short. Keep her safe.",
       "note": "You wrote Mom four lines. Alive. Dad's wearing the scarf. I'm sorry. Come home soon. The rest stayed in your head, where nobody could read it.",
       "steps": [
        [
         "me",
         "Short. If it gets opened, I don't want them reading anything about home. And I don't want her reading the rest on her own, at that table."
        ],
        [
         "nar",
         "He writes four lines. Alive. Dad's wearing the scarf. I'm sorry about everything. I'll tell you properly when I'm home."
        ],
        [
         "p2_ulla",
         "That's not a letter. That's a fish label."
        ],
        [
         "me",
         "It's what I can do."
        ]
       ],
       "set": {
        "p2_letter_short": 1
       }
      }
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "That night the rain comes back. Heavy, warm, straight down. The bowl starts to fill at the low end, and the water runs to the sluice and down the chute, gurgling, the way it was built to."
    ],
    [
     "nar",
     "And up the chute, against the water, something climbs."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c155b2",
      "name": "Rain Night",
      "area": "floodcamp",
      "tier": 78,
      "mission": "hold",
      "time": 55,
      "style": "camp",
      "tents": 3,
      "ally": "p2_ulla",
      "waves": [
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
         "rooteel",
         14
        ],
        [
         "rootspawn",
         12
        ]
       ],
       [
        [
         "rootspawn",
         20
        ],
        [
         "unlit",
         6
        ]
       ]
      ],
      "tip": "Heavy rain. Things are climbing up the sluice chute against the water and over the lip into the camp. Hold until the rain stops."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come out of the sluice gate one after another, bright and wet. {N} stands at the gate and puts them back. The eels go back down the chute in pieces, with the rain. The bulbs he splits on the iron bars, and the water carries what's left of them away down the dark."
    ],
    [
     "nar",
     "Dad stands behind him with a lamp on a pole. Not holding it still. Just holding it up, so {N} can see. All night."
    ],
    {
     "gain": {
      "gold": 4200,
      "xp": 14720
     }
    },
    [
     "log",
     "The drip cave was half drowned. Oke went in for the hand wall, where every Hush child left a print. The root has grown over all of them. She put her hand on it and didn't sign anything."
    ],
    [
     "log",
     "Grell wrote. The Saltgate signed the Charter. Keepers on the wall, plates at the Hall, a tenth from every house, and he thinks it's right. Mom's letter was folded inside. She still lays the table for four."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a6_grell"
    },
    [
     "nar",
     "Later, when the rain has stopped, {N} reads Grell's letter again, by Dad's lamp. He doesn't know why. To be angry, maybe. It's easier than the other letter."
    ],
    [
     "nar",
     "He folds it to put it away. That's when he sees the back."
    ],
    [
     "nar",
     "Two lines. Small. Pressed so hard the pen nearly went through the paper."
    ],
    [
     "a6_grell",
     "P.S. Your mother runs a Giving Table in the cellar. Tuesdays."
    ],
    [
     "a6_grell",
     "I have not written it down."
    ],
    [
     "nar",
     "{N} stares at it."
    ],
    [
     "nar",
     "Abel Grell. Warden of the North Ledger. The man who writes everything down."
    ]
   ]
  },
  {
   "id": "c156",
   "act": 23,
   "req": 100,
   "title": "A Careful Man",
   "blurb": "{N} has stopped opening things. He's very careful now. Everybody has noticed.",
   "steps": [
    {
     "title": "A Careful Man"
    },
    {
     "bg": "floodcamp"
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
     "{N} has become very careful."
    ],
    [
     "nar",
     "He doesn't light the lamps any more. Dad does it. He doesn't warm the water barrels in the mornings with his hands, the way he did on the Present. He doesn't open his fist, ever. He keeps the spark shut in it all day, so tight that his knuckles ache at night."
    ],
    [
     "nar",
     "When the bulbs come over the lip of the bowl, he kills them with his boots and his fists and Mercer's pale sword, which he isn't good with. No light. Not a flicker."
    ],
    [
     "nar",
     "Everybody has noticed. Nobody has said anything. Until Ulla."
    ],
    [
     "p2_ulla",
     "Ash-boy."
    ],
    [
     "me",
     "What?"
    ],
    [
     "p2_ulla",
     "That's your name now. You used to be fire-boy. Now you're what's left after."
    ],
    [
     "me",
     "That's not funny."
    ],
    [
     "p2_ulla",
     "It's a bit funny. And you know what else? You're slow. You hit things like you're scared they'll tell your mother."
    ],
    [
     "nar",
     "She's not wrong. He knows she's not wrong. He opens his mouth to say so and shuts it again, and goes back to cleaning Mercer's sword with a rag, very carefully."
    ],
    [
     "nar",
     "The only thing he does with his spark now is practise. Holding. Every morning, before anyone's up, at the lip of the bowl with the washing book open. A candle in a cup. A spoon of seawater. A leaf on his palm, trying to keep it from shaking in the wind."
    ],
    [
     "nar",
     "Holding is the opposite of opening. That's why he likes it. When you hold, nothing goes anywhere. Nothing floods."
    ],
    [
     "nar",
     "He can do four seconds. He has done four seconds forty times. He has never once done five. Every time, on the fifth, the spark leans, and the candle gutters, and the water jumps, and he starts again."
    ],
    [
     "think",
     "Don't grip. Breathe out when it pushes. I know. I know. I've read it a hundred times. My hands don't read."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "At noon, Wend comes up the hill from the Press. He's walking fast, for a Keeper."
    ],
    [
     "p2_keeper",
     "Mr Vey. The counting floors. With no clerks at the desks, the books have started to wake up. They're coming up the stairs. Some of the old hoods are down there too. Tithe's men. The ship left them behind."
    ],
    [
     "p2_keeper",
     "Would you come? I'd ask someone else. There isn't anyone else."
    ],
    [
     "nar",
     "{N} picks up the sword. Ulla picks up her spear-head and follows him, without being asked."
    ],
    {
     "bg": "pressin"
    },
    [
     "nar",
     "The Press is dead quiet now. No humming. No breathing in the cliff. The great white halls are dim, because nobody holds the light in the walls any more, and it's leaking out slowly like heat from a cooling oven."
    ],
    [
     "nar",
     "The counting floor is still there. Thousands of desks. No clerks. The little glass dials on every desk sit dead, needles flat."
    ],
    [
     "nar",
     "And on the shelves, the books are moving. Paper folding itself into legs. Brass plates for faces. A whole wall of them, climbing down, rustling, with no one left to tell them what to count."
    ],
    [
     "nar",
     "Behind them, at the bottom of the stairs, a dozen grey hoods with white hooks. Thin. Dirty. Left behind. They look at {N} and they don't smile."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c156b1",
      "name": "The Empty Floor",
      "area": "pressin",
      "tier": 79,
      "mission": "clear",
      "style": "machine",
      "beams": 2,
      "switches": 2,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "ledgerling",
         20
        ],
        [
         "pruner",
         6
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
         "keeper",
         3
        ]
       ]
      ],
      "tip": "The counting floor, with no clerks left. The books have woken up, and Tithe's left-behind hoods are with them. Two old lamps still sweep the floor. Switch them onto the paper."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "He doesn't burn them. That's the strange thing. Paper, and he doesn't burn it. He tears it. With his hands, one at a time, like a man going through old post he doesn't want."
    ],
    [
     "nar",
     "It takes much longer. Ulla gets cut twice. A grey hood nearly gets a hook round her neck, and {N} reaches her late, and the hood goes over the stair rail into the dark with the sword through him, and Ulla stands there touching her throat."
    ],
    [
     "p2_ulla",
     "That was nearly me. You were slow. You had a whole fire in your hand, and you were slow."
    ],
    [
     "nar",
     "The last of the paper things he steps on until they stop moving. The floor is covered in torn pages, ankle-deep, like the yard of a school after a storm."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "At the end of the aisle, there's one desk nobody has touched. The open book. His page."
    ],
    [
     "nar",
     "VEY. Door. And under it, nothing. Still. The pen is still lying next to it. Somebody has kept the ink wet. Somebody kept doing that, even after the arms stopped."
    ],
    [
     "nar",
     "{N} picks up the pen. He stands there with it over the page for a long time."
    ],
    [
     "p2_ulla",
     "Write something."
    ],
    [
     "me",
     "Like what?"
    ],
    [
     "p2_ulla",
     "I don't know. Idiot. Write idiot."
    ],
    [
     "nar",
     "He laughs. It surprises both of them. It's short and rough, like using a muscle after a long time in bed. Then he puts the pen down, exactly where it was, and doesn't write anything."
    ],
    {
     "bg": "floodcamp"
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "That night, a scream."
    ],
    [
     "nar",
     "Not a Hush scream. Hush doesn't scream. A child's, high and short, at the dark end of the bowl. Then nothing."
    ],
    [
     "nar",
     "Seren is already running. {N} is running too. At the far edge of the tents, something long and grey is going away up the rocks, out of the lamplight, with something small held against its chest. A little girl. The one who blew out Dad's match on the beach."
    ],
    [
     "nar",
     "There are more grey shapes on the rocks above. And the bulbs are coming over the lip behind them, the way they do every night."
    ],
    [
     "think",
     "If I open, I'll see all of them. Every one. And every root on this cliff will lean toward me, and bring more."
    ],
    [
     "think",
     "If I don't, I'm chasing a grey thing in the dark with a sword I can't use."
    ],
    {
     "choice": [
      {
       "t": "Open. Light up the whole rock.",
       "note": "On the night a stalker took a child, you opened your hand and lit up the whole cliff. You found her at once. Everything on the cliff came toward your light.",
       "steps": [
        [
         "nar",
         "He opens his hand."
        ],
        [
         "nar",
         "Just like that. After a week of holding it shut. The light goes out of him across the rocks like a door thrown open in a dark house, and every grey shape on the cliff stands out against it, sharp and clear and blinking."
        ],
        [
         "nar",
         "And under the ground, the roots turn toward him. He feels them. All of them. Like a crowd turning to look."
        ]
       ],
       "set": {
        "p2_careful_open": 1
       }
      },
      {
       "t": "Stay shut. Chase it in the dark.",
       "note": "On the night a stalker took a child, you kept your hand shut and chased it in the dark. You got her back. It took far too long.",
       "steps": [
        [
         "nar",
         "He keeps his hand shut. He runs into the dark after it."
        ],
        [
         "think",
         "Not again. I'm not opening anything again. I'll find her. I'll find her the slow way."
        ]
       ],
       "set": {
        "p2_careful_shut": 1
       }
      }
     ]
    },
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c156b2",
      "name": "The Dark End",
      "area": "floodcamp",
      "tier": 79,
      "mission": "protect",
      "style": "camp",
      "tents": 4,
      "protect": "a10_seren",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "unlit",
         14
        ],
        [
         "rootspawn",
         10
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
         "unlit",
         12
        ],
        [
         "rooteel",
         8
        ],
        [
         "rootspawn",
         10
        ]
       ]
      ],
      "tip": "Stalkers took a child into the dark rocks, and the bulbs are coming over the lip behind them. Keep Seren alive while she climbs, and keep the tents up."
     }
    },
    {
     "music": "story"
    },
    {
     "if": "p2_careful_open",
     "then": [
      [
       "nar",
       "In his light, the stalkers have nowhere to hide. Seren goes up the rocks after the one with the girl and takes its arm off at the shoulder, and it goes down the cliff without it. The girl drops into Seren's arms."
      ],
      [
       "nar",
       "Then the roots come. More than any night yet. Up the chute, over the lip, toward him, toward the open door. He meets them at the lip and kills them until his arms won't lift, and they keep coming, until he finally closes his hand, and they slow, and stop, and die where they stand."
      ]
     ],
     "else": [
      [
       "nar",
       "It takes for ever. He finds the stalker by its breathing, and loses it, and finds it again. When he gets to it, it has the girl on a ledge over the sea. He puts Mercer's sword through its back and it goes over the edge, and he grabs the girl before she can follow."
      ],
      [
       "nar",
       "She has a broken arm. She doesn't cry. She's from Hush. She just holds the arm with her other hand and looks at him in the dark, very serious, like he's a match she isn't sure about."
      ]
     ]
    },
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "Ulla finds him afterwards, sitting on the lip of the bowl with his head down."
    ],
    [
     "p2_ulla",
     "You fight like a man carrying eggs."
    ],
    [
     "me",
     "I know."
    ],
    [
     "p2_ulla",
     "Then put the eggs down."
    ],
    {
     "gain": {
      "gold": 4240,
      "xp": 14840
     }
    },
    [
     "log",
     "I've stopped opening things. I don't light lamps. I fight with my hands. Ulla calls me ash-boy. Wend asked me to clear the counting floor, and I tore the paper things up one by one, and was slow, and Ulla nearly died for it."
    ],
    [
     "log",
     "My page is still blank. Somebody keeps the pen wet. A stalker took a little girl in the night. We got her back. Ulla says put the eggs down."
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
     "Dad is sitting at the edge of the cliff, the way he does now, with his bad leg out straight and his cane across his knees. He's not looking at the sea. He's looking north. {N} sits down next to him."
    ],
    [
     "me",
     "Does it work, Dad? Asking?"
    ],
    [
     "nar",
     "Dad doesn't answer straight away. He never does."
    ],
    [
     "me",
     "I asked Kell what it wanted. It split in half. I asked Oke, and we went up the cliff together, and Hush drowned. I asked Stone to stay. He went. Nell says I don't ask at all, I just decide and call it asking. Maybe the white ones are right. Count everybody. Decide. Don't ask anybody anything. Nobody's let down."
    ],
    [
     "a8_aran",
     "When I was a lamp-man, some nights the wind blew the lamps out as fast as I lit them. All along the wall. I'd light one, and look back, and the last three were out."
    ],
    [
     "me",
     "What did you do?"
    ],
    [
     "a8_aran",
     "Lit them again. That's the job. You don't light a lamp once, son. Nobody lights a lamp once."
    ],
    [
     "nar",
     "{N} looks at the sea. It's very high tonight. Higher than last night. Higher than any night."
    ],
    [
     "me",
     "You never told me why you went. Fourteen years ago. Mom said you rowed out to the wall at night just to look. And then you didn't come back for years."
    ],
    [
     "nar",
     "Dad is quiet for a long time. Long enough that {N} thinks he's done talking. Then he turns his cane over in his hands, once."
    ],
    [
     "a8_aran",
     "I didn't row out to look."
    ],
    [
     "a8_aran",
     "I rowed out to give it back."
    ],
    [
     "nar",
     "And he says no more. Not that night. Not a word."
    ]
   ]
  },
  {
   "id": "c157",
   "act": 23,
   "req": 100,
   "title": "Teo's Count",
   "blurb": "Teo climbs onto a water barrel in the middle of the camp. Everyone waits to see if he'll speak.",
   "steps": [
    {
     "title": "Teo's Count"
    },
    {
     "bg": "floodcamp"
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
     "At dawn, Teo climbs onto a water barrel in the middle of the bowl."
    ],
    [
     "nar",
     "He has Marrow's book open in one hand. He stands there for a long time, wobbling a bit, because the barrel is round. People come out of the tents to see what he's doing. Hush. Clerks. Keeper children. Seren, with her arms folded. Ulla, with a fish."
    ],
    [
     "nar",
     "Then he opens his mouth, and his voice comes out. Rusty. Cracked. Like a gate nobody has oiled."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "teo",
       "Two hundred and thirty-six."
      ],
      [
       "nar",
       "He signs it at the same time, big, so Hush can read it from the back."
      ],
      [
       "teo",
       "In this camp, this morning. Two hundred and fifty-eight came up the cliff. Counted."
      ]
     ],
     "else": [
      [
       "teo",
       "One hundred and eighty-two."
      ],
      [
       "nar",
       "He signs it at the same time, big, so Hush can read it from the back."
      ],
      [
       "teo",
       "In this camp, this morning. Two hundred and four came up the cliff. Counted."
      ]
     ]
    },
    [
     "teo",
     "Eighteen on a white ship. Alive, I hope. Counted on their own page. One under the boat, in the bay. Three under the Root-Mother. A grandmother. Two boys. Their mother drew me their names."
    ],
    [
     "nar",
     "The bowl is very quiet. Nobody moves. Teo turns the page."
    ],
    [
     "teo",
     "Now the other side. What's given."
    ],
    [
     "teo",
     "Fish. Ulla. Forty-one. Ulla says forty-four. I saw forty-one."
    ],
    [
     "p2_ulla",
     "Three fell back in. They still count."
    ],
    [
     "teo",
     "Water carried up the hill. Biscuit. Thirty-two barrels. Biscuit didn't ask to be counted. Counted anyway."
    ],
    [
     "teo",
     "Blankets. The clerks. Two hundred and twelve. They went back into the Press for them eleven times. Nobody asked them."
    ],
    [
     "teo",
     "Bread. The grandmother in the tent by the sluice. She gave her bread to the boy in the tent next door, every morning, for six days. Nobody told her to. Nobody saw. I saw. Counted."
    ],
    [
     "nar",
     "Somebody in the crowd makes a small sound. A woman, near the back, with her hand over her mouth. The grandmother, probably. Nobody looks round at her. Hush is kind like that."
    ],
    [
     "teo",
     "Light. Fen. One. Kept. He holds it up at night so the little ones can find the water barrel. Counted."
    ],
    [
     "nar",
     "Fen, at the front, holds his hand up. The pea of gold in his palm. Everybody can see it in the grey morning."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo goes on. And on. Who carried the old man on the door. Who dug for the three. Who sat up with the girl with the broken arm. Every one of them. Not where, and how many days, and how much. Who. He asked every one of them what to write."
    ],
    [
     "nar",
     "When he's done, he closes the book. He looks down at {N}."
    ],
    [
     "teo",
     "They counted Hush for a hundred years. On the counting floor. Where, how long, how much. No names. Nobody ever counted what Hush gave. So I counted."
    ],
    {
     "if": "a11_marrow_counts",
     "then": [
      [
       "teo",
       "Marrow said once, if nobody had written a thing on her, she'd be a woman who counts. Everyone. So nobody gets left behind a crate."
      ],
      [
       "teo",
       "She didn't get to. So I'm doing it."
      ]
     ]
    },
    [
     "nar",
     "{N} stands there in the grey morning and feels something turn over inside him. Slowly. Like a key in a lock that hasn't been used for a long time."
    ],
    [
     "think",
     "The white ones count. They count everything. They just do it in a room under a cliff, and nobody hears, and nobody's asked, and so nobody can say no."
    ],
    [
     "think",
     "And I ask. I ask everyone. And then I open a door and walk off, and nobody counts what it cost."
    ],
    [
     "me",
     "Both. It's both. You ask, and then you count it. Out loud. Where everyone can hear. Then nobody pays in the dark."
    ],
    [
     "nar",
     "Teo looks at him for a long moment. Then he nods."
    ],
    [
     "teo",
     "Counted."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "He climbs down off the barrel. Then he holds out the last page of the book to {N}. Not to anyone else. Only him."
    ],
    [
     "nar",
     "Bread, Tithe's and the Press's. Fish, at this rate. Days."
    ],
    [
     "nar",
     "Nine."
    ],
    [
     "nar",
     "Teo signs into {N}'s hand. Say it? Or not?"
    ],
    {
     "choice": [
      {
       "t": "\"Say it. Out loud. All of it.\"",
       "note": "At Teo's count you read the last number out loud to the whole camp: nine days of bread. It scared them. Then they started giving.",
       "steps": [
        [
         "me",
         "Out loud. If we're counting, we count the bad page too."
        ],
        [
         "nar",
         "He climbs onto the barrel himself, and says it. Nine days. Teo signs it."
        ],
        [
         "nar",
         "Nobody screams. Nobody runs for the bread. They stand very still. Then the grandmother walks to the bread tent, and puts her own half loaf on the pile. And a man puts down a fish. And somebody puts down a knife, for gutting more fish. And another. By noon, Teo has to turn to a new page."
        ]
       ],
       "set": {
        "p2_count_loud": 1
       }
      },
      {
       "t": "\"Just Oke. And Wend. Not everyone.\"",
       "note": "At Teo's count you kept the last number quiet: nine days of bread. Only Oke and Wend knew. The camp stayed calm. Teo didn't look happy about it.",
       "steps": [
        [
         "me",
         "Not everyone. Not yet. Just Oke, and Wend. We'll fix it before they need to know."
        ],
        [
         "nar",
         "Teo looks at him. Then he tears the page out of the book, very neatly, and folds it, and gives it to Oke."
        ],
        [
         "nar",
         "It's the first page anyone has ever seen him take out of a book. He doesn't say a word. The torn edge says it for him."
        ]
       ],
       "set": {
        "p2_count_quiet": 1
       }
      }
     ]
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "That evening, {N} practises at the lip of the bowl. Teo sits with him. He counts. Out loud. It's the first time he's counted for {N} since the wave."
    ],
    [
     "teo",
     "One. Two. Three. Four."
    ],
    [
     "nar",
     "The candle in the cup stands up straight. Not a flicker. {N} breathes out. Long and slow. The way the book says. Breathe out when it pushes."
    ],
    [
     "teo",
     "Five."
    ],
    [
     "nar",
     "The flame leans. It goes out."
    ],
    [
     "p2_ulla",
     "FIVE. That was five. I heard it. Everybody heard it."
    ],
    [
     "teo",
     "Five. Counted."
    ],
    [
     "nar",
     "Teo smiles. It's small and crooked, and it's the first one in a week."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c157b1",
      "name": "Counted",
      "area": "floodcamp",
      "tier": 79,
      "mission": "hold",
      "time": 60,
      "style": "camp",
      "tents": 3,
      "ally": "teo",
      "waves": [
       [
        [
         "rootspawn",
         20
        ],
        [
         "unlit",
         6
        ]
       ],
       [
        [
         "rooteel",
         14
        ],
        [
         "rootspawn",
         12
        ]
       ],
       [
        [
         "rootspawn",
         18
        ],
        [
         "unlit",
         10
        ]
       ]
      ],
      "tip": "Night again, and they come over the lip. Teo is counting out loud. Give him something to count."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come over the lip, the way they always do. This time Teo stands in the middle of the camp and counts them as they die."
    ],
    [
     "teo",
     "Twelve. Thirteen. That one's two. Fourteen, fifteen."
    ],
    [
     "nar",
     "{N} splits the bulbs on the rocks. Seren cuts the stalkers down at the tent ropes. Ulla stabs everything that's left. And over all of it, Teo's voice, steady as a clock, so everyone in the dark knows exactly how it's going."
    ],
    [
     "teo",
     "Ninety-one. That's all of them. Counted."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Then the rain starts. Hard. The bowl fills at the low end like it always does. But tonight, the water doesn't go down the chute. It just rises. Round the first tent. The second."
    ],
    [
     "nar",
     "Orrel is at the sluice gate with a lamp. She's been sitting there every evening this week, sewing her sail where the light's best."
    ],
    [
     "a9_orrel",
     "It's stuck, boy. Something's in the chute. Something big. It's eating the gate."
    ],
    [
     "nar",
     "The iron bars of the gate are bending inward. Slowly. With a sound like teeth on a bone. And behind them, in the dark of the chute, something huge and wet is shifting. Mud, and root, and claws. A crab the size of a cart, wedged in the stone, chewing its way up toward the water. Toward the people."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c157b2",
      "name": "The Sluice-Beast",
      "area": "floodcamp",
      "tier": 79,
      "mission": "boss",
      "style": "camp",
      "tents": 3,
      "boss": "a23_sluicebeast",
      "ally": "a9_orrel",
      "waves": [
       [
        [
         "rooteel",
         12
        ],
        [
         "rootspawn",
         8
        ]
       ]
      ],
      "tip": "Boss! A crab of mud and root, wedged in the sluice, blocking the drain. The water's rising round the tents. Break it out of the chute."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It comes up out of the chute at {N}, one claw first, the size of a door. He catches the claw. It closes on his arm, and he feels the bone bend, and he opens his other hand against the joint, and the claw comes off."
    ],
    [
     "nar",
     "He hits it with its own claw. Again and again. The shell cracks across the back. Mud pours out of the crack, and roots, and things that were inside it, wriggling. He gets both hands into the crack and pulls."
    ],
    [
     "nar",
     "It splits down the middle with a wet tearing sound. One half goes down the chute. The other half sticks in the gate for a moment, legs still going. Then the water hits it from behind, all of it at once, and carries it down into the dark in pieces."
    ],
    [
     "nar",
     "The bowl starts to drain. The water goes out of the tents with a long, sucking roar, down the chute to the sea."
    ],
    {
     "gain": {
      "gold": 4280,
      "xp": 14960
     }
    },
    [
     "log",
     "Teo spoke. He stood on a water barrel and counted the whole camp out loud. Not just the dead. Everything given, and who gave it. He asked every one of them what to write. Ask, and then count. Out loud. Both."
    ],
    [
     "log",
     "Five seconds. Teo counted them. A crab of mud and root got into the sluice chute and stopped the drain in the rain. I pulled it apart. The water's going down."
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
     "{N} sits down in the mud by the gate. His arm hurts. Orrel sits down next to him, and puts her lamp on the stone frame between them."
    ],
    [
     "a9_orrel",
     "Press work. Built to last two hundred years. It's had two hundred and three. I'd say that's fair."
    ],
    [
     "nar",
     "She looks at his arm. The crab's claw has left a ring of purple all the way round it, like a bracelet. She tears a strip off the edge of her sail without asking anyone, and binds it, tight, with a sailor's knot."
    ],
    [
     "me",
     "That's the Present's new topsail."
    ],
    [
     "a9_orrel",
     "It's a terrible topsail. Pim will thank me for every strip I take off it."
    ],
    [
     "me",
     "Does it hurt? Sewing? With your hands like that?"
    ],
    [
     "nar",
     "Her fingers are still grey to the knuckles, from the pipe on the bridge. They've never gone back."
    ],
    [
     "a9_orrel",
     "Everything hurts at sixty-six, boy. Sewing's the bit I choose."
    ],
    [
     "nar",
     "Then the lamp moves."
    ],
    [
     "nar",
     "Just a little. A little jump, on the stone. Like the stone breathed."
    ],
    [
     "nar",
     "They both look at it. Then at the frame."
    ],
    [
     "nar",
     "A crack is running up the stone. Slowly. From the bottom of the chute to the top of the gate, through the old white blocks. And in the crack, faint and green, something is glowing. Something that was behind the crab all along."
    ],
    [
     "nar",
     "The stone groans."
    ],
    [
     "nar",
     "The sluice cracks."
    ]
   ]
  },
  {
   "id": "c158",
   "act": 23,
   "req": 100,
   "title": "The Sluice",
   "blurb": "The worst storm of the flood year, a cracked gate, and an old woman with a sail on her knees.",
   "steps": [
    {
     "title": "The Sluice"
    },
    {
     "bg": "floodcamp"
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
     "In the morning the crack is as wide as a finger. By noon it's as wide as a hand."
    ],
    [
     "nar",
     "The clerks come up from the Press to look at it. Wend puts his grey palm on the stone and takes it away fast, like it's hot."
    ],
    [
     "p2_keeper",
     "It's the Root. It came up the chute behind the crab. It's in the stone now. It's coming up toward the camp. Toward all of you. It likes people. It always did."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne is on the lip of the bowl with her glass pointed south. Out there, the sky is a colour {N} has never seen. Dark green-grey, like a bruise, from one side of the sea to the other."
    ],
    [
     "hanne",
     "Tonight. The worst one yet. More rain in one night than this bowl had in a year, when the Press was holding."
    ],
    [
     "me",
     "Can we move again?"
    ],
    [
     "hanne",
     "Where to? This is the top, Vey. There's nothing above us but sky."
    ],
    [
     "nar",
     "So they dig. All day. Ulla and the clerks and half of Hush, with Press shovels and cooking pots and their hands, cutting a second channel over the lip of the bowl, so the water has somewhere else to go. Biscuit digs too, for a while, very fast, in the wrong place, until Fen takes her away."
    ],
    [
     "nar",
     "By evening it's a hundred steps long. It isn't enough. They keep digging anyway."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel doesn't dig. Her hands are too grey for a shovel. She sits on a water barrel by the cracked gate, sewing her terrible sail, and watches the crack grow, and talks to {N} while he digs."
    ],
    [
     "a9_orrel",
     "I weighed people for forty years, you know. On the Nine Scales. Thousands of them. I could tell you what anyone weighed by the way they came up the steps."
    ],
    [
     "me",
     "What do I weigh?"
    ],
    [
     "a9_orrel",
     "You? Too much on one side, boy. Always. You lean like a cart with a bad wheel."
    ],
    [
     "nar",
     "She bites off a thread, holds the sail up, frowns at it."
    ],
    [
     "a9_orrel",
     "My page said Reserve. Recall to the Press when needed. I read that and I was so angry. Sixty years, and they still had a hook in me. Then I thought about it more. Needed. Nobody's written that about me since I was six."
    ],
    [
     "me",
     "You were needed on the Present. You still are. Pim says nobody else can find the stars in fog."
    ],
    [
     "a9_orrel",
     "Pim says that because I frighten him. That's different."
    ],
    [
     "nar",
     "The crack in the stone creaks. A little light leaks out of it, green, and leans. Toward {N}. Toward his shut fist. He takes a step back without meaning to."
    ],
    [
     "a9_orrel",
     "How many seconds now?"
    ],
    [
     "me",
     "Five. Once. Teo counted."
    ],
    [
     "a9_orrel",
     "Five's more than none."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "The storm comes at dark."
    ],
    [
     "nar",
     "The rain doesn't fall. It comes sideways, in sheets, like someone throwing buckets. The tents bang and crack. The bowl starts to fill straight away, faster than any night, and the water runs to the low end, to the sluice, to the chute."
    ],
    [
     "nar",
     "Then the sluice breaks open."
    ],
    [
     "nar",
     "Not outward. Up. The stone frame bursts apart, white blocks going over and over across the mud, and out of the chute comes the Root. A fist of it, as thick as a tree, glowing green-gold, rising out of the dark like an arm out of a well. And it doesn't stop. It grows. It spreads out across the mouth of the chute, closing it, like a hand closing over the top of a cup."
    ],
    [
     "nar",
     "And off its knuckles, the bulbs start to drop."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c158b1",
      "name": "The Storm",
      "area": "floodcamp",
      "tier": 80,
      "mission": "survive",
      "time": 60,
      "style": "camp",
      "tents": 4,
      "ally": "a10_seren",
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
         "rooteel",
         16
        ],
        [
         "rootspawn",
         14
        ]
       ],
       [
        [
         "rootspawn",
         24
        ],
        [
         "unlit",
         8
        ]
       ]
      ],
      "tip": "The worst storm of the flood year. The Root burst up through the sluice and things are pouring off it into a camp that's filling with water. Keep the tents up."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} fights in water to his knees, then his thighs. The bulbs float. They split in the water and the little ones swim. He drowns them, and stamps them, and throws them back at the Root, where they burst against its bark like eggs."
    ],
    [
     "nar",
     "The clerks carry children over their heads. Nothing that comes off the Root gets to a tent. But the water keeps rising."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "The Root is nearly closed. A last gap of black chute at its middle, the size of a barrel, with the water roaring down through it. Every second, the gap gets smaller. The water in the bowl gets higher."
    ],
    [
     "nar",
     "The low tents are under. The Keeper children are on Wend's shoulders and Dobb's and the clerks'. The grandmother from the tent by the sluice is standing on a barrel, up to her knees, holding the boy she gave her bread to."
    ],
    [
     "a10_seren",
     "Burn it! Vey! Burn it out of the hole!"
    ],
    [
     "nar",
     "{N} wades to the Root and opens his hand on it."
    ],
    [
     "nar",
     "It's wrong at once. The Root leans to him, hard, like a dog to a whistle. It swells. It grows round his hand, warm and hungry, and the gap in the middle shrinks by half."
    ],
    [
     "think",
     "I open. It comes. It always comes. That's what I am."
    ],
    [
     "nar",
     "He shuts his hand. He puts it flat on the bark instead. Don't grip. Breathe out when it pushes. He holds."
    ],
    [
     "nar",
     "One. Two. Three. Four. The Root stops."
    ],
    [
     "nar",
     "Five."
    ],
    [
     "nar",
     "It jerks under his hand, and leans, and the gap closes a little more."
    ],
    [
     "nar",
     "Then two grey hands come down on the bark beside his."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel is in the water up to her waist. Her sail is floating behind her. She's put both palms flat on the Root, the way Maud showed the children, the way she did on the bridge."
    ],
    [
     "nar",
     "The Root stops."
    ],
    [
     "nar",
     "Not for five seconds. It just stops. It goes still under her hands like a horse that knows its rider. The gap stays open. The water goes roaring down past her, into the dark, toward the sea."
    ],
    [
     "a9_orrel",
     "Go and kill what comes off it, boy. I'm busy."
    ],
    {
     "panel": [
      {
       "bg": "floodcamp",
       "foe": "hollow",
       "cam": "up",
       "grade": "storm",
       "fx": "rain",
       "sfxw": "HSSSSHH",
       "sfxpos": "tr",
       "sfxc": "#bfe8c8",
       "cap": "The worst storm of the flood year, and the Root comes up out of the sluice like an arm out of a well."
      },
      {
       "bg": "floodcamp",
       "who": "a9_orrel",
       "side": "r",
       "cam": "in",
       "grade": "cold",
       "fx": "rain",
       "cap": "Magistra Orrel puts both hands on it. Recall to the Press when needed."
      },
      {
       "bg": "floodcamp",
       "who": "me",
       "side": "l",
       "cam": "shake",
       "grade": "night",
       "fx": [
        "rain",
        "sparks"
       ],
       "cap": "It stops. The water goes down past her, into the dark."
      }
     ]
    },
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c158b2",
      "name": "Hold the Holder",
      "area": "floodcamp",
      "tier": 80,
      "mission": "protect",
      "style": "camp",
      "tents": 3,
      "protect": "a9_orrel",
      "ally": "a10_seren",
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
         "rooteel",
         14
        ],
        [
         "rootspawn",
         16
        ]
       ],
       [
        [
         "rootspawn",
         20
        ],
        [
         "unlit",
         8
        ]
       ]
      ],
      "tip": "Orrel is holding the Root still so the camp can drain. Everything coming off it wants her. Keep it all off her."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come at her. All of them. Like they know. {N} stands in front of her in the water and lets nothing touch her. He breaks the bulbs on his knees and drowns the eels in the roaring gap, and the water takes them down the chute, and they don't come back up."
    ],
    [
     "nar",
     "The water in the bowl goes down. Waist. Knees. Ankles. Mud."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "Orrel is grey to the shoulders."
    ],
    [
     "nar",
     "{N} grabs her arm. Above the elbow. The way he did at the Low Gate. The way he did on the bridge. He pulls."
    ],
    [
     "a9_orrel",
     "Don't. Not this time, boy."
    ],
    [
     "nar",
     "He stops. His hand stays on her arm."
    ],
    [
     "a9_orrel",
     "If I let go, it closes, and the next rain fills the bowl. I'm holding it open. It's stone now, nearly. Under my hands. A little more, and it'll stay this way on its own."
    ],
    [
     "me",
     "Then I'll hold too. Two can hold it."
    ],
    [
     "a9_orrel",
     "You can't hold this. You'll open it. You know you will."
    ],
    [
     "me",
     "Not this. You."
    ],
    [
     "nar",
     "He keeps his hand on her arm. He doesn't pull. He just holds on. Never hold anything alone that two can hold."
    ],
    [
     "nar",
     "Behind him, someone puts a hand on his shoulder. He doesn't need to look. He can feel the scars on the knuckles. Oke."
    ],
    [
     "nar",
     "And behind Oke, someone puts a hand on hers. And behind them, another. Hush comes out of the tents in the rain and stands in a line through the mud, the way they queued for the Lift, each with a hand on the shoulder in front. All the way back to the tents."
    ],
    [
     "nar",
     "Orrel looks round at it. She laughs. Short and surprised."
    ],
    {
     "if": "p2_orrel_trust",
     "then": [
      [
       "a9_orrel",
       "You let me go alone. On the steps, that first day. To talk to them. Nobody had trusted me with a teacup in twenty years, and you gave me a whole harbour."
      ],
      [
       "a9_orrel",
       "I've been trying to be worth it ever since. I think this about covers it."
      ]
     ],
     "else": [
      [
       "a9_orrel",
       "You sent Isolde with me, that first day on the steps. You were right. Never stop watching people like me, boy."
      ],
      [
       "a9_orrel",
       "Watch this, though. Watch this one."
      ]
     ]
    },
    [
     "nar",
     "Seren is there too, at the end of the line. Rain running down her scar."
    ],
    [
     "a10_seren",
     "Old woman."
    ],
    [
     "a9_orrel",
     "Gald. Take my needle. Your stitches are worse than mine."
    ],
    [
     "nar",
     "Then she looks at {N}. Her eyes are going pale. Like milk dropped into tea."
    ],
    [
     "a9_orrel",
     "Weigh me."
    ],
    [
     "nar",
     "{N} opens his mouth."
    ],
    [
     "a9_orrel",
     "...No. Don't. Just remember me."
    ],
    [
     "nar",
     "Her hands go still on the Root. Then the rest of her. She doesn't fall. She just stops, standing in the mud, grey all over, with her palms on the bark, and the bark under them has gone grey too. Stone, from her hands outward, in a ring. The gap stays open."
    ],
    [
     "nar",
     "The last of the water runs out of the bowl past her feet."
    ],
    [
     "nar",
     "{N} is still holding her arm. It's cold. It's hard as stone. He holds it for a long time after there's nothing left to hold."
    ],
    {
     "choice": [
      {
       "t": "Give her to the sea, from the Present.",
       "note": "You gave Orrel to the sea from the deck of the Present, wrapped in her own sail-cloth. Pim kept the rest of the sail.",
       "steps": [
        [
         "nar",
         "They can't move her. She's stone where she stands. So in the morning the clerks cut her free of the Root, with care, the way you'd cut a statue from its base."
        ],
        [
         "nar",
         "The Present takes her out past the point. Pim wraps her in a corner of her own terrible sail. {N} lets her go over the side himself. She goes down slow, grey into grey."
        ]
       ],
       "set": {
        "p2_orrel_sea": 1
       }
      },
      {
       "t": "Leave her where she stood. On the cliff.",
       "note": "You left Orrel standing where she held the sluice, on the cliff above the camp. Hush built a wall of stones round her so the wind can't get at her.",
       "steps": [
        [
         "nar",
         "They leave her where she is. Standing, with her hands on the grey ring of Root, at the low end of the bowl. Where she can see the sea."
        ],
        [
         "nar",
         "Hush brings stones up from the shore all morning, one each, and builds a low wall round her. So the wind can't get at her. So nobody forgets where she stood."
        ]
       ],
       "set": {
        "p2_orrel_cliff": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 4320,
      "xp": 15080
     }
    },
    [
     "log",
     "The worst storm of the flood year. The Root burst up out of the sluice and started to close the drain. I tried to open it and it grew. I tried to hold it and got five seconds."
    ],
    [
     "log",
     "Orrel held it. Grey to the shoulders, then all of her. The camp drained. Hush stood behind me in a line, hands on shoulders. She said weigh me. Then she said don't. Just remember me."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "Pim has the rest of her sail. He's spread it out on the deck of the Present to dry. Holes. Bad stitches. One corner cut off."
    ],
    [
     "a3_pim",
     "It's the worst sail I've ever seen. It's going up the mast. Every stitch."
    ],
    [
     "nar",
     "In the grey light, out on the drowned bay, something moves."
    ],
    [
     "nar",
     "A boat. A little one. White. Coming in from the open sea, on its own, with one person at the oars. Rowing badly, like someone who has never rowed before tonight."
    ],
    [
     "nar",
     "A grey cloak. A tidy dark bun, coming apart in the wind. A white weight on a chain, swinging at her neck with every stroke."
    ],
    [
     "nar",
     "Tamsin Hale. Alone."
    ]
   ]
  },
  {
   "id": "c159",
   "act": 23,
   "req": 100,
   "title": "Tamsin",
   "blurb": "The envoy comes up the cliff with blistered hands and no hood. She has something to say. For once, she isn't sure how.",
   "steps": [
    {
     "title": "Tamsin"
    },
    {
     "bg": "floodcamp"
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
     "Tamsin comes up in the Lift cage alone. Her hands are holding the bars. They're red and raw across the palms, with blisters split open, like a child's hands after a first day of rowing."
    ],
    [
     "nar",
     "Seren is waiting at the top with her sword out. So is half of Hush. Nobody signs anything. They just stand there in the wet, between the envoy and the tents."
    ],
    [
     "nar",
     "Tamsin steps out. She looks at the sword. Then she looks at {N}."
    ],
    [
     "p2_tamsin",
     "Good morning, Mr Vey. Unfortunately, I don't know how to row. I learned last night. I'm still not sure I know."
    ],
    [
     "a10_seren",
     "Give me one reason."
    ],
    [
     "p2_tamsin",
     "I can't. Not one that you'd want. Do it if you want to, Miss Gald. I won't stop you. I'd only ask that you let me say a thing to Mr Vey first. It's short."
    ],
    [
     "nar",
     "Seren looks at {N}. Waiting. Her blade is an inch from Tamsin's throat."
    ],
    [
     "nar",
     "{N} thinks of Nell. You keep deciding. One day you should ask."
    ],
    [
     "me",
     "Seren. Wait. Let her talk. Then you can decide. Not me."
    ],
    [
     "nar",
     "Seren doesn't lower the sword. But she doesn't use it either."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin takes the chain off her neck. The white weight swings on it, catching the grey light. She holds it out to {N}, flat on her blistered palm."
    ],
    [
     "p2_tamsin",
     "This reads people. You know that. Use it on me, if you like. It'll tell you whether I'm lying."
    ],
    [
     "nar",
     "{N} looks at it. Then he folds her fingers back over it, gently, the way you'd close somebody's hand on a coin they dropped."
    ],
    [
     "me",
     "No. We don't do that here. I'll just ask you. Why did you come?"
    ],
    [
     "nar",
     "Tamsin is quiet for a long time. Long enough for the wind to pull more of her bun loose."
    ],
    [
     "p2_tamsin",
     "I was on the ship that came to write Hush off. Not the first one. The one after. I had the order in my bag. I was to sign it on the spot, and blot it, and sail home."
    ],
    [
     "p2_tamsin",
     "We came round the point at dawn. And there wasn't anything to write off. Just water, up to the cliff's waist. And a white camp on the top, and smoke from cooking fires, and a man on a barrel counting out loud."
    ],
    [
     "p2_tamsin",
     "I've been writing down losses for eleven years, Mr Vey. I asked for your sister to go under my name. They wrote it there. Then they promoted me."
    ],
    [
     "nar",
     "She stops. She swallows."
    ],
    [
     "p2_tamsin",
     "I watched your bay through the ship's glass for a whole day. Every line I've ever written was a bay like that. I'd just never looked at one before."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren lowers the sword. Not all the way. Halfway."
    ],
    [
     "a10_seren",
     "That's a lot of words for short."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "p2_tamsin",
     "Unfortunately, that was the short part."
    ],
    [
     "nar",
     "Then she tells them the rest. Plainly. No hurry. The way she read out the invoice on the harbour steps, a whole world ago."
    ],
    [
     "p2_tamsin",
     "Tithe means to rebuild the Press. Bigger. They'll collect new Keepers to hold it. From every shore. Twice as many as before, to make up for what you let go. Children, mostly. Children hold best."
    ],
    [
     "p2_tamsin",
     "And there's an Auditor called Crane who thinks the Press was too gentle. He wants to stop pressing the Root down. He wants to cut it out of the sea floor. All of it. Every light, everywhere, for good."
    ],
    [
     "nar",
     "Nobody says anything. Far below, the sea slaps at the cliff."
    ],
    [
     "me",
     "So what do I do?"
    ],
    [
     "p2_tamsin",
     "The Ledger has every Flower ever written. Every one, since the first white boat. What it did. What they tried. What worked, and what drowned. It's on Tithe, in the Archive, under a great many locks."
    ],
    [
     "p2_tamsin",
     "If you want to fix this, read it. I can get you in. My seal still opens the harbour. For now."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Down in the bay, a second white boat is coming round the point. Bigger. Faster. Full of white plate."
    ],
    [
     "p2_tamsin",
     "Ah. They'll have found the boat gone. I'm recalled, I expect."
    ],
    [
     "p2_pruner",
     "Envoy Hale. You are recalled to Tithe. Anyone who keeps you from it will be written off. That includes this cliff."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c159b1",
      "name": "Recalled",
      "area": "floodcamp",
      "tier": 80,
      "mission": "clear",
      "style": "camp",
      "tents": 3,
      "ally": "a10_seren",
      "waves": [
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
         14
        ],
        [
         "whitemarine",
         10
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "whitemarine",
         16
        ],
        [
         "pruner",
         12
        ]
       ]
      ],
      "tip": "Tithe's marines came up the cliff to take Tamsin back and burn the camp for hiding her. Keep the tents standing."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come over the lip of the bowl in two lines, hooks out, torches lit for the tents. {N} meets the first line at the lip. The front marine's torch goes into his own face, and he goes back over the edge with it, burning all the way down."
    ],
    [
     "nar",
     "The hooks come for Tamsin. {N} gets in front of her and takes them on his arms, and pulls, and the men on the other ends come with them, one after another, onto Mercer's sword."
    ],
    [
     "nar",
     "A Keeper in the back tries to hold the camp's fires still, so they'll burn the tents in neat lines. Seren takes his head off. The fires go back to being fires."
    ],
    [
     "nar",
     "When it's done, there are white helmets in the mud all down the low end of the bowl. Tamsin stands among them. She looks at each face."
    ],
    [
     "p2_tamsin",
     "Unfortunately, I knew most of them by name. I'll write them down. Somewhere. Somebody should."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "By noon, the Present is ready. Pim has Orrel's sail on the topmast. It's the worst sail on any sea. It holds the wind fine."
    ],
    [
     "nar",
     "Seren isn't coming."
    ],
    [
     "a10_seren",
     "Tithe's coming for these kids, and those in the tents, and Hush. Somebody here has to know which end of a sword is which. Hush needs a blade more than you need someone to sulk at."
    ],
    [
     "me",
     "Will you be here when I come back?"
    ],
    [
     "a10_seren",
     "Ask me then."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Nell is sitting outside the Keeper children's tent with Tansy asleep across her knees. Wend is beside her, mending a sheet. Folded in halves."
    ],
    [
     "nar",
     "{N} crouches down in front of them. He doesn't say what he's going to do. He's thought about it all night. He asks."
    ],
    [
     "me",
     "Tithe's coming for Keepers. You know that. I can take you on the Present, all of you, somewhere far. Or you can stay here with Hush and Seren. Or something else. I don't know what else. What do you want?"
    ],
    [
     "nar",
     "Nell studies his face. Like she's checking it's a real question."
    ],
    [
     "p2_keeper",
     "We'll stay. Oke asked us yesterday. In hand-talk. Tansy said yes first. Hush says we can hold the lamps, if we want, and put them down when we're tired. Nobody's ever said that bit."
    ],
    [
     "me",
     "Then stay."
    ],
    [
     "p2_keeper",
     "You asked. Properly. That's twice in your life, I think."
    ],
    [
     "nar",
     "She's smiling. Just a little. The way Ivy smiled in the laundry, at a joke she isn't going to explain."
    ],
    {
     "L": "me",
     "R": "p2_oke"
    },
    [
     "nar",
     "Then Oke comes down through the tents, with Fen beside her and Biscuit's rope in Fen's hand."
    ],
    {
     "if": "p2_blame_take",
     "then": [
      [
       "nar",
       "She takes {N}'s hand, palm up, and signs. Teo says it out loud, so he can hear it in words too. You carried it. Good. Now put some down. Hush has hands."
      ]
     ],
     "else": [
      [
       "nar",
       "She takes {N}'s hand, palm up, and signs. Teo says it out loud, so he can hear it in words too. You asked what's next. Now I tell you. Go and read their book."
      ]
     ]
    },
    [
     "nar",
     "Then she signs something else. Teo smiles at it."
    ],
    [
     "teo",
     "She says Hush gives one gift. Hush is poor. You choose which."
    ],
    {
     "choice": [
      {
       "t": "Take Fen's lantern.",
       "note": "Leaving Hush, you took Fen's lantern: a Press lamp-glass with a little of his light in it, given, not taken. Your light reaches further, and what hides in the dark can't hide from you. This choice is permanent.",
       "steps": [
        {
         "gift": "lantern"
        },
        [
         "nar",
         "Fen holds it up. A little lamp-glass from the Press, on a loop of net-string. Dad cleaned it for him. Inside it, the size of a pea, there's a gold light."
        ],
        [
         "nar",
         "Fen's light. Some of it. He's still got his own in his palm, just a little smaller."
        ],
        [
         "p2_fen",
         "[signs] Given. Not taken. So it stays."
        ],
        [
         "nar",
         "{N} takes it. It's warm. And when he looks out past the tents, at the dark under the rocks, he can see the shapes of the things hiding there. Every one."
        ]
       ],
       "set": {
        "p2_gift_lantern": 1
       }
      },
      {
       "t": "Take Oke's hand-talk.",
       "note": "Leaving Hush, you took Oke's war-signs: the silent hand-talk the Unlit fight by in the dark. Whoever fights beside you knows what you'll do before you do it. This choice is permanent.",
       "steps": [
        {
         "gift": "handtalk"
        },
        [
         "nar",
         "Oke takes both his hands, and signs into them. Not words. Something older. Short taps and squeezes on the wrist and the back of the hand. Go. Wait. Left. Now. The signs the Unlit fight by, in the dark, without a sound."
        ],
        [
         "nar",
         "Teo watches, and copies them onto his own wrist, so he can teach the crew."
        ],
        [
         "p2_oke",
         "[signs] Now your friends know you. Before you move. Like Hush does."
        ],
        [
         "nar",
         "{N} looks at Ulla. Ulla is already grinning, tapping her own wrist. Go. Now."
        ]
       ],
       "set": {
        "p2_gift_handtalk": 1
       }
      }
     ]
    },
    {
     "gain": {
      "gold": 4360,
      "xp": 15200
     }
    },
    [
     "log",
     "Tamsin rowed in alone. She came to write Hush off and found a camp and a man counting. Tithe will rebuild the Press with twice as many Keepers. An Auditor called Crane wants to cut the Root out of the sea."
    ],
    [
     "log",
     "The Ledger has every Flower ever written, on Tithe. Tamsin can get us in. Tithe's marines came to take her back and died in the mud. Seren is staying with Hush. Hush gave me a gift."
    ],
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "Fen says goodbye to Biscuit last. He holds his light up to her nose. She licks it. It's still there afterwards. He checks twice."
    ],
    [
     "nar",
     "Then the Present goes out of the drowned bay, past the point, with Orrel's sail on the topmast and the white camp getting small on the cliff top behind them. On the lip of the High Field, a line of people stand with their hands on each other's shoulders, watching her go."
    ],
    [
     "nar",
     "Pim is at the wheel. Tamsin stands beside him with a little brass compass in her raw hand, the kind with no needle, only a white weight hanging in a glass."
    ],
    [
     "a3_pim",
     "Where to, then?"
    ],
    [
     "nar",
     "{N} looks at the compass. At the weight, swinging, then settling. Pointing south and east, toward a white island he's only ever heard about."
    ],
    [
     "me",
     "Tithe."
    ],
    [
     "nar",
     "Pim turns the wheel. The Present leans into the wind."
    ],
    [
     "nar",
     "Course set for Tithe."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a22_rootwatch",
   "name": "Root Watch",
   "giver": "teo",
   "tip": "Every night the root sends things up the pipes and over the lip of the High Field, toward the tents. Stand the night watch and keep the camp standing till morning.",
   "req": 41,
   "area": "floodcamp",
   "tier": 78,
   "mission": "hold",
   "time": 60,
   "style": "camp",
   "tents": 3,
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
      16
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4200,
    "xp": 14700
   },
   "bg": "floodcamp",
   "intro": [
    {
     "L": "me",
     "R": "teo"
    },
    [
     "teo",
     "Night watch. The pipes are scratching again. Thirty-one bulbs last night. Counted."
    ],
    [
     "me",
     "And tonight?"
    ],
    [
     "teo",
     "Tonight I count. You stop them. That's the deal."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "By first light the lip of the bowl is green and wet. The bulbs are split open on the rocks, and what was inside them is stamped into the mud. The eels hang over the tent ropes in black loops, burned through. Not one tent is down."
    ],
    [
     "teo",
     "Forty-four. All dead. Tents, all up. People, all in them. Counted. Go to bed."
    ]
   ]
  },
  {
   "id": "j_a22_salvage",
   "name": "Low-Tide Salvage",
   "giver": "a3_pim",
   "tip": "At the lowest tides, the top of the drowned white road comes out of the sea, and there's good rope and planks down there. Things live down there too now. Clear them so Pim can salvage.",
   "req": 41,
   "area": "hush",
   "tier": 79,
   "mission": "clear",
   "time": 0,
   "waves": [
    [
     [
      "rooteel",
      16
     ],
     [
      "rootspawn",
      8
     ]
    ],
    [
     [
      "unlit",
      10
     ],
     [
      "rooteel",
      12
     ]
    ],
    [
     [
      "rootspawn",
      14
     ],
     [
      "rooteel",
      10
     ],
     [
      "unlit",
      6
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4250,
    "xp": 14850
   },
   "bg": "hush",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "Low tide's at noon. The Lift's landing is sticking out of the water like a jetty. There's rope on it. Good rope. Press rope. I want it."
    ],
    [
     "me",
     "There's eels on it too, Pim."
    ],
    [
     "a3_pim",
     "That's why I'm asking you and not Hask. Hask is scared of eels. Hask is scared of most things. It's why he's still alive."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The old landing is quiet. The eels that came up out of the shallows are floating belly-up round it in pieces. The stalkers that came down the rocks lie broken where they hit the white boards. Pim is already coiling rope."
    ],
    [
     "a3_pim",
     "Sixty fathoms. And a door. I don't know what I want a door for. I'll think of something."
    ]
   ]
  }
 ],
 "pits": []
});})();
