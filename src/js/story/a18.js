/* MEASURED - Part Two, act XIX: The White Road, chapters 117-125. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a18",
 "cast": {},
 "bosses": {
  "a19_weighedagain": {
   "name": "The Weighed Again",
   "title": "Gold, put back on",
   "draw": "ogre",
   "bid": "a19_weighedagain",
   "hp": 99000,
   "dmg": 287,
   "spd": 96,
   "r": 34,
   "s": 2.5,
   "col": "#c9a23c",
   "bul": "#ffb347",
   "pat": [
    "lunge",
    "slam",
    "fan",
    "summon:whitemarine",
    "ring",
    "rain",
    "chase"
   ]
  },
  "a19_rootserpent": {
   "name": "The Root-Serpent",
   "title": "It grew along the light",
   "draw": "drake",
   "bid": "a19_rootserpent",
   "hp": 102000,
   "dmg": 292,
   "spd": 132,
   "r": 48,
   "s": 3.5,
   "col": "#2f6b5a",
   "bul": "#8ff5c8",
   "pat": [
    "chase",
    "spiral",
    "summon:rooteel",
    "lunge",
    "ring",
    "beam",
    "rain"
   ]
  },
  "a19_stormteeth": {
   "name": "The Storm of Teeth",
   "title": "A waterspout that bites",
   "draw": "wraith",
   "bid": "a19_stormteeth",
   "hp": 105000,
   "dmg": 297,
   "spd": 112,
   "r": 54,
   "s": 3.8,
   "col": "#3d4f63",
   "bul": "#e8f4ff",
   "pat": [
    "spiral",
    "fan",
    "chase",
    "summon:rooteel",
    "rain",
    "ring",
    "teleport"
   ]
  },
  "a19_rimewalker": {
   "name": "The Rimewalker",
   "title": "The ice grew arms",
   "draw": "golem",
   "bid": "a19_rimewalker",
   "hp": 106500,
   "dmg": 300,
   "spd": 80,
   "r": 46,
   "s": 3.4,
   "col": "#9fc8de",
   "bul": "#e6f7ff",
   "pat": [
    "slam",
    "ring",
    "summon:frostthing",
    "lunge",
    "fan",
    "beam",
    "rain"
   ]
  },
  "a19_outpost": {
   "name": "The Outpost Warden",
   "title": "Kell's light, in a cage",
   "draw": "ogre",
   "bid": "a19_outpost",
   "hp": 109500,
   "dmg": 305,
   "spd": 74,
   "r": 44,
   "s": 3.3,
   "col": "#8e9096",
   "bul": "#fff4c2",
   "pat": [
    "beam",
    "summon:pruner",
    "slam",
    "ring",
    "lunge",
    "fan",
    "chase"
   ]
  }
 },
 "chapters": [
  {
   "id": "c117",
   "act": 19,
   "title": "Toffee Tin",
   "blurb": "The whole Row on the wall at dusk. A name, read out. An old tin, opened for the second time.",
   "req": 100,
   "steps": [
    {
     "title": "Toffee Tin"
    },
    {
     "bg": "harbourdusk"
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
     "Four days after Canal Street, the whole Row goes up on the wall."
    ],
    [
     "nar",
     "Nobody sends word round. At dusk the doors just open, and people climb the harbour steps in their good coats, not talking."
    ],
    [
     "nar",
     "Mom walks in the middle of them. Pia's green scarf is folded over her arm. She hasn't put it down since this morning. She hasn't put it on, either."
    ],
    [
     "nar",
     "Dad walks next to her, his cane clicking on every step. He holds her elbow, or she holds his. From behind, you can't tell which."
    ],
    [
     "think",
     "This morning she laid the table for four. Then she stood there with the fourth plate in her hand for a long time. Then she put it back on the shelf, very carefully, like it might break."
    ],
    [
     "nar",
     "{N} walks at the back. At the front, people look at you."
    ],
    [
     "nar",
     "Mosse lit the wall lamps early, and his fingers are black from the matches. Down at the end of Canal Street, new planks are nailed across the broken sluice, still pale. Nobody looks at them."
    ],
    [
     "nar",
     "Wex is here without his tray. It's the first time in years anyone has seen what he does with empty hands. He puts them in his pockets. Takes them out. Puts them back."
    ],
    [
     "nar",
     "The canal kids stand at the front. Eleven of them. Some of them were on Canal Street the night the sea came up the Row. They're here because they got out."
    ],
    {
     "L": "me",
     "R": "quill"
    },
    [
     "nar",
     "Quill waits by the gate lamp with the Hall roll open. He's wearing Calloway's cardigan. It isn't Tuesday. Nobody mentions it."
    ],
    [
     "quill",
     "I've done this too often to be good at it. It doesn't get lighter. It gets heavier."
    ],
    [
     "quill",
     "She came to my table on her sixteenth birthday and said she wasn't asking, she was telling. I'll read her name now. She'd tell me off if I didn't."
    ],
    [
     "nar",
     "He looks at the page, not at Mom."
    ],
    [
     "quill",
     "Pia Vey."
    ],
    {
     "panel": [
      {
       "bg": "harbourdusk",
       "who": "quill",
       "side": "r",
       "cam": "in",
       "grade": "night",
       "cap": "The whole Row on the wall. Quill reads one name.",
       "say": "Pia Vey."
      },
      {
       "bg": "harbourdusk",
       "who": "me",
       "side": "l",
       "cam": "in",
       "grade": "cold",
       "cap": "It's his to say. Nothing comes."
      },
      {
       "bg": "harbourdusk",
       "grade": "night",
       "fx": "sea",
       "cap": "For ten seconds, nobody on the Saltgate moves."
      }
     ]
    },
    [
     "nar",
     "Nobody answers."
    ],
    [
     "nar",
     "This is the part where somebody says it. On the Row, somebody always says it for the ones who can't."
    ],
    [
     "nar",
     "{N} opens his mouth. He's her brother. It's his to say."
    ],
    [
     "nar",
     "Nothing comes. Not a word. Not a breath. His throat has shut like a door in the wind."
    ],
    [
     "think",
     "Say it. Say it. She'd say it for you. She'd roll her eyes and say 'Obviously.'"
    ],
    [
     "nar",
     "The canal kids look up at him, waiting. He can't. They see that he can't. One by one, they look down at their shoes."
    ],
    {
     "L": "me",
     "R": "isolde"
    },
    [
     "nar",
     "Then Isolde does something nobody on the Row has ever seen her do."
    ],
    [
     "nar",
     "She takes out her stopwatch. The one she winds every morning. The one that hasn't stopped once since the day of the gate. She presses the button, and it stops."
    ],
    [
     "nar",
     "It's so quiet you can hear the click."
    ],
    [
     "nar",
     "For ten seconds, nothing on the Saltgate moves. Even the sea seems to wait."
    ],
    [
     "nar",
     "Then Isolde presses the button again. The stopwatch ticks. The sea goes on."
    ],
    [
     "isolde",
     "Ten seconds. She did that for us, once. Somebody should do it for her."
    ],
    [
     "nar",
     "Quill closes the book. He doesn't read anyone else. There isn't anyone else tonight."
    ],
    {
     "L": "me",
     "R": "bran"
    },
    [
     "nar",
     "Afterwards, people go home slowly. Odile brings a pie nobody will eat. Mosse turns the lamps down, one by one, till only the gate lamp is left."
    ],
    [
     "nar",
     "{N} stays, legs over the sea. He's tried thinking. It goes to the same street every time."
    ],
    [
     "nar",
     "Bran sits down next to him. His bad knee cracks. He swears at it quietly, out of respect."
    ],
    [
     "bran",
     "You didn't say it."
    ],
    [
     "me",
     "I couldn't."
    ],
    [
     "bran",
     "I saw. I've never seen you not able to do a thing before. It was horrible. Don't do it again."
    ],
    [
     "nar",
     "He takes something out from under his coat and sets it on the stone between them. A tin. Dented on one corner. The picture on the lid is so worn you can only just tell it was a girl holding a toffee."
    ],
    {
     "if": "a14_bran_table",
     "then": [
      [
       "bran",
       "I put it on Quill's table two years ago. He says the table takes light, not coppers. Kept it in his drawer. Gave it back yesterday."
      ]
     ],
     "else": [
      [
       "bran",
       "You gave it back to me after the Deep. Said I was better at holding things. You took two pies out of it in your whole life."
      ]
     ]
    },
    [
     "bran",
     "And I kept going. Seventy-thirty. Every job, every week. Didn't tell you. You'd have argued."
    ],
    [
     "nar",
     "He opens the lid. It's full. Paper rolls of copper and brass, each with a date in Bran's square hand, packed so tight the lid barely shuts."
    ],
    [
     "bran",
     "Last time, I said it was for when it goes wrong. I thought it only goes wrong once."
    ],
    [
     "bran",
     "It went wrong again."
    ],
    [
     "nar",
     "There's an iron ship at the outer pier. One of Rhee's six, from the year they brought Iron Row home. The oldest. Patched sails, a slow leak, and a hold that smells of onions. The iron families never sold her. They said they were keeping her for someone."
    ],
    [
     "bran",
     "Today I asked who. They said: the girl on the tower. THE ROW IS FREE, all night, till her hands shook. Half of them were rowing in that fleet. They turned round because of her."
    ],
    [
     "bran",
     "They wouldn't take the tin. I made them. I always win about money. It's my only gift."
    ],
    [
     "me",
     "Bran."
    ],
    [
     "bran",
     "She's yours. I bought her with your own money, so you can't say no. That's the beauty of it."
    ],
    [
     "bran",
     "I painted her name on the bow this afternoon. Big white letters. A bit crooked. You couldn't say it tonight. So now it's somewhere you'll have to look at it every day."
    ],
    [
     "bran",
     "Present. Say it when you can. Not before."
    ],
    [
     "bran",
     "And don't say you don't know where. You've been staring south for four days."
    ],
    [
     "think",
     "They collect Keepers. Every shore. That's the law. Hester's sister, two hundred years ago. They came for Pia four days ago. How many other girls on how many other walls?"
    ],
    [
     "me",
     "They'll do it again. Somewhere else. Someone else's sister. They won't even hurry."
    ],
    [
     "bran",
     "Then go and stand in their way. You've always been good at that."
    ],
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "Mom is waiting at the bottom of the steps. She heard every word. She always does."
    ],
    [
     "me",
     "Mom. I don't have to go. Somebody has to stay..."
    ],
    [
     "maren",
     "Somebody does. Me. I've got the table, and the wall, and her hook by the door. Nobody else is hanging a coat on that hook. Not ever."
    ],
    [
     "nar",
     "Her voice doesn't shake. Her hands do. She folds them over the scarf to keep them still."
    ],
    [
     "maren",
     "She held that water so the whole street could get out. Every door. She didn't do it so you could sit on a wall and stare at the sea for a year."
    ],
    [
     "maren",
     "Go. Go and make them stop."
    ],
    [
     "nar",
     "She holds his face in both hands, like she's learning it by heart. Then she lets go first. She has never once let go first."
    ],
    [
     "a8_aran",
     "I'm coming too."
    ],
    [
     "maren",
     "I know. Your bag's been packed since Tuesday. You think I don't look under the bed?"
    ],
    [
     "a8_aran",
     "...I was going to tell you."
    ],
    [
     "maren",
     "Bring him home, Aran. And bring yourself. I'm down to three plates. I won't go lower."
    ],
    {
     "bg": "harbourdusk"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "isolde"
    },
    [
     "nar",
     "{N} doesn't sleep. At three in the morning he walks down Canal Street, alone, to the new planks across the sluice."
    ],
    [
     "nar",
     "The water behind them glows. Pale roots have pushed between the boards since the flood. Then the boards bulge, and something with a mouth full of light comes through."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c117b1",
      "name": "The Planks",
      "area": "harbourdusk",
      "tier": 59,
      "mission": "clear",
      "waves": [
       [
        [
         "rooteel",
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
         26
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rooteel",
         28
        ],
        [
         "rooteel",
         10
        ]
       ]
      ],
      "ally": "isolde",
      "tip": "Root-eels are pushing through the broken sluice, right where it happened. Nobody comes through. Not tonight."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} doesn't stop when they stop. The last eel is dead on the stones, split open from mouth to tail, its light running out of it into the gutter. He hits it again anyway. And again."
    ],
    [
     "nar",
     "Isolde catches his wrist. She came running in her nightshirt with both knives."
    ],
    [
     "isolde",
     "It's dead. It's been dead for a while."
    ],
    [
     "me",
     "I know."
    ],
    [
     "isolde",
     "Then come away. You're scaring me, and I don't scare."
    ],
    {
     "bg": "harbourdusk"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "corin"
    },
    [
     "nar",
     "At dawn, half the Row is at the outer pier, loading. Teo carries barrels two at a time, with Counting at his heels. Hanne brings three crates of notebooks and no clothes. Pim stands at the wheel, patting it, telling the ship she's lovely."
    ],
    [
     "nar",
     "Hask, the iron bosun, came with the ship. Sixty, bald as an egg. He rowed in that fleet, and turned his oar round when he saw the girl's lamp."
    ],
    [
     "nar",
     "Corin comes down last, in his Commander's coat, his ruined hands held away from his body."
    ],
    [
     "corin",
     "I hear you've got a ship. I hear she smells of onions."
    ],
    [
     "me",
     "I need to ask you something."
    ],
    {
     "choice": [
      {
       "t": "Ask Corin to come.",
       "note": "On the pier, you asked Corin to sail with you.",
       "set": {
        "p2_corin_asked_go": 1
       },
       "steps": [
        [
         "me",
         "Come with us. I need someone on deck who can shout. I can't anymore. I don't want to."
        ]
       ]
      },
      {
       "t": "Ask Corin to hold the wall.",
       "note": "On the pier, you asked Corin to stay and hold the wall for Mom.",
       "set": {
        "p2_corin_asked_stay": 1
       },
       "steps": [
        [
         "me",
         "Stay. Hold the wall. Look after Mom for me. You're better at walls than anyone."
        ]
       ]
      }
     ]
    },
    {
     "if": "a13_corin_else",
     "then": [
      [
       "corin",
       "You told me once to be something else tomorrow. I've had two years of tomorrows. Isolde can have the wall. She runs it anyway."
      ],
      [
       "corin",
       "Whatever you just asked, the answer's the same. I'm coming."
      ],
      {
       "set": {
        "p2_corin_sails": 1
       }
      }
     ],
     "else": [
      [
       "corin",
       "Steady. That's what my papers said, and you told me once that steady is what walls need. I'm staying. Somebody has to be on this pier when you come back."
      ],
      [
       "nar",
       "He can't shake hands. So he puts his forehead against {N}'s for a second, hard, like a goat. Then he walks back up the pier and doesn't turn round."
      ]
     ]
    },
    [
     "nar",
     "The Present slides out past the harbour wall, low and heavy. The first big swell tips her sideways, and everything on deck that isn't tied down goes sliding."
    ],
    [
     "nar",
     "And out of the roots on the harbour mouth stones, the eels come for the new thing on the sea."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c117b2",
      "name": "First Roll",
      "area": "harbourdusk",
      "tier": 59,
      "mission": "survive",
      "time": 60,
      "style": "deck",
      "roll": 7,
      "push": 130,
      "waves": [
       [
        [
         "rooteel",
         20
        ],
        [
         "rooteel",
         6
        ]
       ],
       [
        [
         "rooteel",
         24
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rooteel",
         26
        ],
        [
         "rooteel",
         10
        ]
       ]
      ],
      "ally": "teo",
      "tip": "Your first fight at sea. The deck rolls. When it creaks, get ready to slide. Last one minute."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The eels that land on deck don't leave it. Teo swings the last one against the mast till it stops glowing and drops it over the side in two pieces. Hask sluices the rest off the planks, humming."
    ],
    {
     "gain": {
      "gold": 2680,
      "xp": 10040
     }
    },
    [
     "log",
     "Pia's goodbye on the wall. Quill read her name. I couldn't say it. Isolde stopped her stopwatch, and the whole Row held still for ten seconds."
    ],
    [
     "log",
     "Bran's tin bought an iron ship the families had kept for Pia. Mom said go and make them stop. Dad's coming. Her plate's on the shelf."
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
     "When the harbour wall is small behind them, {N} goes forward."
    ],
    [
     "nar",
     "Someone is sitting on a coil of rope by the bow, in a coat too big for her, with a grey sail across her knees. Sewing. The seam wanders like a man walking home from a wedding."
    ],
    [
     "nar",
     "Nobody saw her come aboard. Nobody ever does."
    ],
    [
     "a9_orrel",
     "Your mainsail's on upside down. And you'll want someone who knows how they think."
    ],
    [
     "nar",
     "She bites off the thread."
    ],
    [
     "a9_orrel",
     "Before you say no, boy, look behind you. We're already out."
    ]
   ]
  },
  {
   "id": "c118",
   "act": 19,
   "title": "Calder Again",
   "blurb": "First stop, the First Shore. Iron Row has a Giving Table and a long memory. So does the gold.",
   "req": 100,
   "steps": [
    {
     "title": "Calder Again"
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
     "Six days out, the black cliffs of Calder come up over the edge of the sea, with the chains still hanging down them into the water like the strings of a harp."
    ],
    [
     "nar",
     "{N} has been quiet for six days. Not sulking. Just quiet. He eats when Teo puts food in front of him. He sleeps when Hask sends him below. The rest of the time he stands at the bow and looks south, and everybody on the ship has learned to walk round him like a post."
    ],
    [
     "a3_pim",
     "She likes you. The ship. She leans when you stand there. I can feel it in the wheel."
    ],
    [
     "me",
     "She leans because I'm heavy at the front."
    ],
    [
     "a3_pim",
     "That's what I said. She likes you."
    ],
    [
     "nar",
     "Pim has been talking to the Present for six days. He has told her about his barge, his mother and the goat. Hask says the ship is fine with it. Hask says ships like being talked to. Hask says a lot of things, most of them about onions."
    ],
    [
     "think",
     "Pia would have hated Pim's voice by day two. She'd have thrown a boot at him. He'd have kept the boot."
    ],
    [
     "nar",
     "That's how it goes now. Something small happens, and the next thought is always her, like a step that's missing on the stairs. He keeps putting his foot down where it used to be."
    ],
    {
     "L": "me",
     "R": "a8_rhee"
    },
    [
     "nar",
     "The whole of Iron Row is on the docks when they tie up. Grey jackets, rolled sleeves, kids on shoulders. No weights. Nobody in Calder wears a weight now."
    ],
    [
     "nar",
     "Envoy Rhee stands at the front, with his good arm out and the other one in its old sling, like he's never taken it off."
    ],
    [
     "a8_rhee",
     "Vey. We had the news by lamp, four nights ago. The whole Row read it off the cliff."
    ],
    [
     "me",
     "Then you know."
    ],
    [
     "a8_rhee",
     "We know. I'm not going to say I'm sorry. Everybody's going to say it to you today. I'll say something else. My mother rowed in the fleet that came to your wall. She came home because of a lamp on a tower. She'd like to look at you. That's all. She won't talk."
    ],
    [
     "nar",
     "A little old woman in a grey jacket is holding Rhee's sleeve. She looks up at {N} for a long time. Then she nods, once, and lets go, and that's all."
    ],
    {
     "L": "me",
     "R": "a9_sabe"
    },
    [
     "nar",
     "Sabe is waiting at the top of the dock steps, with her arms folded, like a wall someone built in the shape of a woman."
    ],
    [
     "a9_sabe",
     "Come here."
    ],
    [
     "nar",
     "She doesn't hug him. She takes his chin in her rough hand and turns his face to the light, left and then right, the way you'd check a child for fever."
    ],
    [
     "a9_sabe",
     "You haven't been asking anyone anything. I can tell. Your face has gone shut. Like a shop on a holiday."
    ],
    [
     "me",
     "There's nothing to ask."
    ],
    [
     "a9_sabe",
     "There's always something to ask. It's the only thing I ever learned, and I learned it from you, so don't you dare forget it on my docks."
    ],
    [
     "nar",
     "Behind her, down the whole length of Iron Row, there are blue cloths on tables. Giving Tables. One on every corner. Quill's idea, Sabe's hands. And the line in front of every one of them has turned round to face the harbour."
    ],
    [
     "a9_sabe",
     "They heard where you're going. South, after the white ships. They want to give you something for the lamps. A spark each. On purpose. For the girl on the tower."
    ],
    [
     "nar",
     "{N} looks down the street. Thousands of them. Calder's lamps are low this winter. Half the iron houses are cold. He can see the frost on the windows from here."
    ],
    {
     "choice": [
      {
       "t": "Take their sparks.",
       "note": "On Iron Row, you let thousands of people give a spark for the Present's lamps. You thanked every one, without looking up.",
       "set": {
        "p2_calder_took": 1
       },
       "steps": [
        [
         "me",
         "All right. Thank you. Every one of them. I'll say it to every one."
        ],
        [
         "nar",
         "He does. All afternoon, at the end of the dock, with a hand out. A spark. Thank you. A spark. Thank you. He doesn't look up much. He can't. But he says it every time, and they go away lighter, and the Present's lamps fill up gold and grey and tin-bright."
        ],
        [
         "a9_sabe",
         "There. You're still in there. I wasn't sure."
        ]
       ]
      },
      {
       "t": "Tell them to keep it.",
       "note": "On Iron Row, you told everyone to keep their sparks for their own cold houses. Sabe said that was asking too, of a kind.",
       "set": {
        "p2_calder_left": 1
       },
       "steps": [
        [
         "me",
         "Tell them to keep it. Their houses are cold. They need it more than a ship."
        ],
        [
         "a9_sabe",
         "That's a no."
        ],
        [
         "me",
         "It's a thank you. It's just a thank you that stays here."
        ],
        [
         "nar",
         "Sabe stares at him. Then she turns and shouts down the street, louder than a bell: keep it, he says, light your stoves. And a sound goes along Iron Row. Not cheering. Something softer. Like a lot of people breathing out."
        ],
        [
         "a9_sabe",
         "Huh. That was asking too. Of a kind. Don't let it go to your head."
        ]
       ]
      }
     ]
    },
    {
     "if": "p2_corin_sails",
     "then": [
      [
       "nar",
       "Corin spends the afternoon on the dock shouting at the iron sailors about how to stow a barrel. He's wrong about all of it. They let him. He looks happier than he has in two years."
      ]
     ]
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Late in the afternoon, {N} finds Dad halfway down Iron Row, standing outside a narrow grey door. His old door. Somebody else lives there now. There's washing on the line and a cat in the window."
    ],
    [
     "a8_aran",
     "I drew you on every wall in there. Fourteen years of you, from memory. You at four. You at six, guessing. I got your ears wrong for a decade."
    ],
    [
     "me",
     "Did you draw her?"
    ],
    [
     "a8_aran",
     "I tried. She was so small when I left. I only had a face like a bread roll to go on. I drew a lot of bread rolls."
    ],
    [
     "nar",
     "He laughs, and it goes wrong halfway, and he leans on his cane and waits for it to pass."
    ],
    [
     "a8_aran",
     "Fourteen years here, thinking about two kids. Then two years home with both of them. I thought that was the lucky part."
    ],
    [
     "nar",
     "The cat in the window blinks at them. {N} puts a hand on Dad's back. They stand there till the washing stops dripping."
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
     "Orrel doesn't come ashore. She sits on deck sewing, with her back to the nine hundred steps, and doesn't look up at them once."
    ],
    {
     "if": "a15_council_lock",
     "then": [
      [
       "nar",
       "Just after dark, she puts the needle down."
      ],
      [
       "a9_orrel",
       "Boy. The Weighing House. Look."
      ],
      [
       "nar",
       "At the top of the cliff, the windows of the old Weighing House are lit. They haven't been lit in two years. Not since the nine gold weights were locked inside it, with the scales, by a boy who said it was a nice building."
      ],
      [
       "a9_orrel",
       "Someone has opened the doors. Someone has put on what was in there."
      ]
     ],
     "else": [
      [
       "nar",
       "Just after dark, she puts the needle down."
      ],
      [
       "a9_orrel",
       "Boy. Up there. Look."
      ],
      [
       "nar",
       "On the steps above the docks, torches are coming down. Not many. Thirty, forty. Gold glints between them. The weights from the Council went to Quill's table, years ago. But not every gold house gave theirs up. Some kept them in drawers. Some never took them off."
      ],
      [
       "a9_orrel",
       "There are always a few who'd rather be heavy than free. I was one of them for sixty years."
      ],
      [
       "nar",
       "Down on the dock, three old women in faded gold coats push to the front of the iron sailors. Their weights went on Quill's table two years ago. They pick up boat hooks, like everyone else."
      ],
      [
       "crowd",
       "Those aren't our families anymore. Go on, Vey. We'll hold the gangplank."
      ]
     ]
    },
    [
     "nar",
     "They come down the cliff in a long line, singing an old Calder hymn about the scales. Gold coats. Gold plate. A torch in every hand. And at the front, a man in full gold armour, carrying a mace with a brazier for a head, burning like a little sun."
    ],
    [
     "nar",
     "The Weighed Again. They don't come to talk. They come for the ship."
    ],
    [
     "nar",
     "The first torch lands in the rigging. The second lands on the tarred deck by the hatch. Pim screams at them like they've hit his mother."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c118b1",
      "name": "Torches",
      "area": "harbourdusk",
      "tier": 59,
      "mission": "protect",
      "style": "deck",
      "roll": 6,
      "push": 140,
      "waves": [
       [
        [
         "whitemarine",
         18
        ],
        [
         "pruner",
         14
        ]
       ],
       [
        [
         "whitemarine",
         20
        ],
        [
         "ledgerling",
         8
        ]
       ],
       [
        [
         "whitemarine",
         22
        ],
        [
         "pruner",
         16
        ]
       ]
      ],
      "ally": "a8_rhee",
      "protect": "a3_pim",
      "tip": "Gold coats with torches on the deck. Keep Pim at the wheel. The swell in the harbour still rolls the deck."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They burn on the deck they came to burn. One goes over the side with his gold coat on fire and the weight round his neck takes him down like a stone. Hask breaks another's head with a belaying pin and doesn't stop humming. The rest lie in the scuppers, very still, while the iron sailors beat the flames out round them with wet sacks."
    ],
    [
     "nar",
     "Then the man with the brazier steps onto the gangplank, and it bends under him."
    ],
    [
     "crowd",
     "Vey. You took our weight. You took our city. Now you sail off to take someone else's. We'll keep this one."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c118b2",
      "name": "The Weighed Again",
      "area": "harbourdusk",
      "tier": 59,
      "mission": "boss",
      "style": "deck",
      "roll": 6,
      "push": 150,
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
       ]
      ],
      "ally": "a9_sabe",
      "boss": "a19_weighedagain",
      "tip": "Boss! A gold champion with a burning mace, on a rolling deck. Don't let him set the Present alight."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "He's heavy. That's the end of him. The deck rolls, and he slides with it in all that gold, and {N} meets him at the rail with a spark through the joint under his arm, and then another, and the rail breaks."
    ],
    [
     "nar",
     "He goes into the harbour still holding the mace. The armour takes him straight down. For a moment there's a glow under the black water, the brazier still burning on the way to the bottom. Then it goes out."
    ],
    [
     "nar",
     "Nobody on Iron Row cheers. They watch the water for a while, until there's nothing to watch."
    ],
    {
     "L": "me",
     "R": "a9_sabe"
    },
    [
     "a9_sabe",
     "You didn't ask him anything."
    ],
    [
     "me",
     "He didn't come to talk."
    ],
    [
     "a9_sabe",
     "No. I'm just telling you what I saw. You'd have tried, once. That's all."
    ],
    [
     "nar",
     "She goes down the gangplank without another word. {N} looks at his hands. There's gold dust on them, and soot, and a little blood that isn't his. He washes them in the bucket by the mast for a long time."
    ],
    {
     "gain": {
      "gold": 2720,
      "xp": 10160
     }
    },
    [
     "log",
     "Calder. Iron Row came down to the docks. Rhee's mother just wanted to look at me. Sabe says my face has gone shut, like a shop on a holiday."
    ],
    [
     "log",
     "The Weighed Again came down the cliff with torches to burn the Present. Their champion went into the harbour in his gold armour, mace still burning."
    ],
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "a8_rhee"
    },
    [
     "nar",
     "Rhee finds him at the bow at midnight. He's carrying two cups of hot salt-and-honey with one hand, which takes skill, and spills half of it, which doesn't."
    ],
    [
     "a8_rhee",
     "There's something else. I didn't want to say it on the dock."
    ],
    [
     "me",
     "Say it."
    ],
    [
     "a8_rhee",
     "White ships. Not the big one. Small. Long. Fast. Cutters, the sailors call them. Three of them, low in the water, packed full."
    ],
    [
     "a8_rhee",
     "They passed here a week ago. They didn't stop. They didn't even slow down. Going south."
    ],
    [
     "nar",
     "He looks at the dark sea past the harbour chain, where the cutters went."
    ],
    [
     "a8_rhee",
     "Fast, Vey. Like they were late for something. I've never seen one of them in a hurry before."
    ]
   ]
  },
  {
   "id": "c119",
   "act": 19,
   "title": "Orrel's Map",
   "blurb": "Orrel went up the nine hundred steps alone. She came down with one old map.",
   "req": 100,
   "steps": [
    {
     "title": "Orrel's Map"
    },
    {
     "bg": "rootway"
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
     "On the morning they sailed from Calder, Orrel went up the nine hundred steps alone, before anyone was awake."
    ],
    [
     "nar",
     "Nobody saw her go. Sabe saw her come back, an hour after dawn, grey in the face, holding the rail with both hands all the way down. She'd been up to the Weighing House. Her old room. Her old desk. She came down with one thing in her coat, and she hasn't shown it to anyone for two days."
    ],
    [
     "nar",
     "Sabe asked her what was up there. Orrel said 'my handwriting', and nothing else. Sabe said that was the most frightening thing she'd heard all year, and gave her soup."
    ],
    [
     "nar",
     "Tonight, she spreads it out on the hatch cover under the lantern and weighs the corners down with Hanne's notebooks."
    ],
    [
     "nar",
     "A map. White skin, not paper, soft as a glove. Every coast drawn in fine grey ink, with little waves along the edges. It's the most beautiful map {N} has ever seen. It's very calm. It looks like it was drawn by someone who has never once been in a hurry."
    ],
    [
     "a9_orrel",
     "The white woman's map. The one I told you about on the steps. They left a copy in Calder the year I was Weighed. I took it out of the archive at twenty and put it in my desk. I've looked at it every week for forty years."
    ],
    [
     "me",
     "Why?"
    ],
    [
     "a9_orrel",
     "To remember who picked me. Some people keep a picture of their mother."
    ],
    [
     "nar",
     "Here's the Saltgate. Here's Calder. Here's the Deep, drawn as a neat grey circle, with a note in the margin: HARVEST DUE. Somebody has drawn a single fine line through those words. Recently. The ink is fresher than the rest."
    ],
    [
     "think",
     "Breach of harvest. That line is me."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Then the map goes south. Coasts. Bays. Islands like spilled beans. And next to some of them, in tiny careful letters, names. Ness. Larrow. The Holm. Saint Brede."
    ],
    [
     "nar",
     "Every name has a line through it. Under each line, the same two words."
    ],
    [
     "a8_lio",
     "Written off."
    ],
    [
     "nar",
     "Lio hasn't said much since Canal Street. He reads the margins the way he used to read for Rhee, one finger under every word, out loud, flat, like the words are just weights on a scale."
    ],
    [
     "a8_lio",
     "Ness. Written off. Larrow. Written off. There's a year. Long ago. Another year, newer. The Holm, written off. They stop drawing the coast after the line. Look. The waves stop. Like the sea just goes white."
    ],
    [
     "nar",
     "He stops reading. He holds his finger on Larrow and doesn't move it."
    ],
    [
     "a8_lio",
     "She liked maps. She'd argue with me about which way was up. I used to let her win."
    ],
    [
     "nar",
     "Nobody says anything. Lio takes his finger off the map and puts his hands in his lap."
    ],
    [
     "me",
     "Why keep it, Orrel? Forty years. Why not burn it?"
    ],
    [
     "a9_orrel",
     "Because it's the only place those names are still written down. Even with a line through them. If I burn it, nobody anywhere has them. Not even the ones who crossed them out."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne has been quiet too, but in her case that means busy. Every night since the Saltgate, she's hung over the side with a glass-bottomed bucket, sketching what's under the sea."
    ],
    [
     "nar",
     "Because there's something under it. The Root. Out here in the open sea it's everywhere, far below, a great glowing net of light across the floor of the world, like streets seen from a hill at night. Hanne's been drawing it. Bright bits. Dim bits. And dark bits, where there's no light at all."
    ],
    [
     "hanne",
     "Hold this. Don't breathe on it. Lantern closer."
    ],
    [
     "nar",
     "Teo holds the lantern. He holds it very still, without being asked, like he already knows what's coming."
    ],
    [
     "nar",
     "She lays her last sketch over Orrel's map. The paper's thin. The lantern shines through both."
    ],
    [
     "nar",
     "The dark patches on Hanne's drawing sit right on top of the crossed-out names. Ness. Dark. Larrow. Dark. The Holm. Dark. Where the white people drew a line, the Root underneath has gone out."
    ],
    [
     "hanne",
     "I don't like guessing. So this isn't a guess. It's a fact with a bad feeling on top. Where they stop counting a shore, the light under it dies."
    ],
    [
     "a9_orrel",
     "Or where the light under it dies, they stop counting it. Which way round, Hanne?"
    ],
    [
     "hanne",
     "I don't know. I'm writing down that I don't know."
    ],
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "Larrow is close. Half a day off their course. Pim brings them past it at midnight, slowly, because Hask says the water's shallow and full of things."
    ],
    [
     "nar",
     "Hask climbs the bow with a lantern and a long pole, to poke at anything that looks like a roof. He says that's how they did it in the fleet. Pim says that's a lie. Hask says yes, but it's a good one."
    ],
    [
     "nar",
     "There's no harbour. There's no town. There's a bell tower standing up out of the black water, green with weed, and round it, just under the surface, rooftops. Hundreds. Slates and chimneys and a weathervane shaped like a fish. The swell washes over them and drains off again, over and over, like the sea is trying to clean something it can't get clean."
    ],
    [
     "think",
     "Saltmere. It's Saltmere. Again. Somebody else's."
    ],
    [
     "nar",
     "Under the water, the roofs move. Not with the swell. Against it. Something lives in Larrow now. Lots of somethings. They come up the bell tower, and out of the chimneys, and up the side of the ship, glowing at the mouth."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c119b1",
      "name": "What Lives in Larrow",
      "area": "rootway",
      "tier": 60,
      "mission": "clear",
      "style": "deck",
      "roll": 6,
      "push": 150,
      "waves": [
       [
        [
         "rooteel",
         20
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "rooteel",
         14
        ],
        [
         "rooteel",
         16
        ]
       ],
       [
        [
         "rootspawn",
         12
        ],
        [
         "rooteel",
         20
        ]
       ]
      ],
      "ally": "teo",
      "tip": "Things from the drowned town climb aboard in the dark. The deck rolls over the shallows. Clear them off."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The bulb-things burst when they die, like rotten fruit, and the eels come apart on the rail in glowing halves. Teo throws the last of them back into Larrow by the handful. Counting barks at each splash, like it's a game."
    ],
    [
     "teo",
     "Counted. Forty-four. Born down there. Never had a town to eat. Ate it anyway."
    ],
    [
     "nar",
     "The bell tower stands in the dark beside them. There's a window near the top, above the waterline. Dry. And on the sill, very small in the lantern light, something that might be a cup. Or a shoe. Or nothing."
    ],
    [
     "nar",
     "The cutters are still ahead of them. A week ahead, maybe more. Every hour here, they get further."
    ],
    {
     "choice": [
      {
       "t": "Row over and look.",
       "note": "At Larrow, you rowed to the bell tower to look for anyone left. It cost half a night. You found a name.",
       "set": {
        "p2_larrow_looked": 1
       },
       "steps": [
        [
         "nar",
         "{N} rows himself. Nobody stops him. The tower is cold and slick inside, and the stairs go up into the dark, and there's nobody at the top. There hasn't been for years."
        ],
        [
         "nar",
         "The thing on the sill is a cup. Tin. There's a name scratched on the bottom with a nail, the way kids mark things. ALIS. That's all."
        ],
        [
         "nar",
         "He brings it back to the ship. He doesn't say why. Orrel doesn't ask. She just writes LARROW, ALIS, on the margin of the map, under the line, in her wobbly hand, beside the clerk's neat letters."
        ]
       ]
      },
      {
       "t": "Sail on.",
       "note": "At Larrow, you told Pim to sail on. Nobody had been in the tower for years. Orrel said that was what they would have said.",
       "set": {
        "p2_larrow_sailed": 1
       },
       "steps": [
        [
         "me",
         "There's nobody. Look at it. There hasn't been anybody for years. Sail on."
        ],
        [
         "a9_orrel",
         "That's what they'd say."
        ],
        [
         "me",
         "I know."
        ],
        [
         "a9_orrel",
         "I'm not telling you you're wrong. I'm telling you who else says it."
        ],
        [
         "nar",
         "Pim puts the wheel over. The tower slides behind them into the dark. {N} watches it until he can't, and then for a while after that."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Then the Present lurches, hard, and stops. Wood grinds on stone under the keel. She's sitting on somebody's roof."
    ],
    [
     "nar",
     "And everything under the water that didn't come up the first time is coming up now."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c119b2",
      "name": "Off the Roofs",
      "area": "rootway",
      "tier": 60,
      "mission": "hold",
      "time": 50,
      "style": "deck",
      "roll": 5,
      "push": 160,
      "waves": [
       [
        [
         "rootspawn",
         10
        ],
        [
         "rooteel",
         18
        ]
       ],
       [
        [
         "rooteel",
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
         14
        ],
        [
         "rooteel",
         18
        ]
       ]
      ],
      "ally": "a8_aran",
      "tip": "The Present is stuck on a drowned roof. Hold the deck while Hask and Pim rock her free. She rolls hard."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Hask and Pim rock her off on the third big swell. The roof breaks under the keel with a sound like a whole house sighing. The last eels go down into Larrow with the slates, cut to ribbons on the rail, and don't come up."
    ],
    [
     "nar",
     "Dad sits down on the hatch, breathing hard. He fought with his cane. Nobody knew he could do that. He didn't either."
    ],
    [
     "a8_aran",
     "I used to chase rats out of the lamp cellar with this. I didn't think I'd still remember how."
    ],
    [
     "me",
     "You hit that last one with the handle."
    ],
    [
     "a8_aran",
     "The handle's the good end. Your mother taught me that. On me."
    ],
    {
     "gain": {
      "gold": 2760,
      "xp": 10280
     }
    },
    [
     "log",
     "Orrel's map from the Weighing House. Shores with lines through their names, and two words under every line: written off. The sea goes white after the line."
    ],
    [
     "log",
     "Hanne laid her drawings of the Root over the map. Where they stopped counting a shore, the light under it went out. We sat on a drowned roof in Larrow and fought our way off it."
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
     "Teo doesn't sleep that night. He takes the map, and Hanne's sketches, and a candle, and sits at the bottom of the mast with Counting across his feet, and counts."
    ],
    [
     "nar",
     "{N} comes up at dawn. Teo hasn't moved. His candle has burned down to a puddle. He's got the map on his knees and a pencil behind each ear, and he looks older than he did last night."
    ],
    [
     "me",
     "How many?"
    ],
    [
     "nar",
     "Teo doesn't answer right away. He runs his big finger down the map, south, past Larrow, past the Holm, past Saint Brede, past the edge of anything {N} has ever heard of. Line. Line. Line."
    ],
    [
     "teo",
     "Counted three times. Same every time. I hate it when it's the same every time."
    ],
    [
     "teo",
     "Not three, {N}. Not ten. Dozens."
    ]
   ]
  },
  {
   "id": "c120",
   "act": 19,
   "title": "The Rootway",
   "blurb": "Under the night sea, the Root glows like a road. Things live along it.",
   "req": 100,
   "steps": [
    {
     "title": "The Rootway"
    },
    {
     "bg": "rootway"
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
     "Four nights south of Larrow, the sea lights up from underneath."
    ],
    [
     "nar",
     "Not a glow, like before. A road. A great river of light far down on the sea floor, wider than the Saltgate harbour, running south as straight as a ruler. Smaller roots branch off it on both sides, like streets off a high street, and every one of them is lit."
    ],
    [
     "nar",
     "The water is so clear here you can see it all. Hanging over the rail feels like hanging over the edge of a roof at night, with a whole city below."
    ],
    [
     "a3_pim",
     "Hask calls it the Rootway. The fleet sailors all knew it. They said you follow it south and it never ends. They said some nights you can hear it."
    ],
    [
     "me",
     "Hear it do what?"
    ],
    [
     "a3_pim",
     "Hum. Like a kettle. Hask says it's lovely. Hask also says onions are good for your eyes, so."
    ],
    [
     "nar",
     "Everyone is on deck. Nobody can help it. Hanne hangs so far over the side with her glass bucket that Teo holds her belt without being asked. Lio counts the side-roots. Counting the dog barks at the light, then runs to the other rail and barks at the light there too, then can't decide which side to bark at and sits down in the middle, upset."
    ],
    [
     "nar",
     "{N} stands at the bow and looks down at it and feels nothing. He knows he should. It's the most beautiful thing he's ever seen. He can tell that the way you can tell a room is warm without feeling warm yourself."
    ],
    [
     "think",
     "Pia would have climbed the mast to see it better. Mom would have shouted at her to come down. She'd have come down slowly, to make a point."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Lio is the only one not looking down. He's at the stern with a little book on his knee, looking south, along the top of the sea."
    ],
    [
     "nar",
     "Far off, where the sky meets the water, a white light blinks. Long. Short. Short. Long. Then, much further east, another light answers it."
    ],
    [
     "a8_lio",
     "Every night since Calder. At midnight, and again at three. The cutters ahead, talking to somebody behind."
    ],
    [
     "me",
     "Can you read it?"
    ],
    [
     "a8_lio",
     "Not yet. Some. It's like the old boat code, only someone took the words out and put numbers in."
    ],
    [
     "nar",
     "The book on his knee is small and blue, with a cracked spine. {N} knows it. It lived on the window ledge at the top of Corin's tower, under the signal lamp. Columns of dots and dashes, in a hand that leans too far forward, like it's late for something. Every page has a gull drawn in the corner. Some of the gulls are rude. One of them has Teo's face."
    ],
    [
     "a8_lio",
     "She called it the Boring Book. She said if you write down boring things for long enough, they turn into a secret."
    ],
    [
     "nar",
     "He turns the page slowly, so the spine won't crack any more."
    ],
    [
     "a8_lio",
     "So I'm writing down boring things."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "At midnight it's Dad's watch, and {N}'s, because {N} doesn't sleep anyway and everyone has stopped pretending he does."
    ],
    [
     "nar",
     "Dad goes round the ship lighting the lamps. Bow lamp. Stern lamp. The two at the mast. He does it the old way, the lamp-man way, with a long match and his other hand cupped round the flame. The wind out here is strong. Not one of his flames so much as bends."
    ],
    [
     "me",
     "How do you do that?"
    ],
    [
     "a8_aran",
     "Do what?"
    ],
    [
     "me",
     "Keep it still. The wind's all over the place. Your flame doesn't even move."
    ],
    [
     "a8_aran",
     "Oh. That. A lamp-man doesn't make the light. Any fool can make light. His job is to keep it from going out. You just... hold the air still round it. Gently. Like holding a bird so it won't fly, and won't get squashed either."
    ],
    [
     "nar",
     "He looks at {N} sideways, under the cap."
    ],
    [
     "a8_aran",
     "She could do it. First go. She was six. I wasn't even trying to teach her. She just watched me and did it, and then blew it out to show she could do that too."
    ],
    [
     "nar",
     "He holds out the long match."
    ],
    [
     "a8_aran",
     "Want to try?"
    ],
    {
     "choice": [
      {
       "t": "Try it.",
       "note": "On watch, Dad showed you the lamp-man's trick: keep a flame still in the wind. You held it for two seconds. Dad said that was a start.",
       "set": {
        "p2_dad_lamp": 1
       },
       "steps": [
        [
         "nar",
         "{N} takes the match. Dad strikes it. The wind takes the flame sideways at once, and {N} cups his hand round it the way Dad did, and pushes, the way he pushes everything, and it goes out."
        ],
        [
         "a8_aran",
         "Don't push. Hold. It's not the same thing."
        ],
        [
         "nar",
         "Dad strikes another. This time {N} doesn't push. He just keeps his hand there. Still. The flame shivers. Then, for one second, two seconds, it stands up straight in the middle of the wind like a little soldier."
        ],
        [
         "nar",
         "Then it goes out, and he lets out a breath he didn't know he was holding."
        ],
        [
         "a8_aran",
         "Two seconds. That's a start. She'd have laughed at you."
        ],
        [
         "me",
         "She'd have laughed for an hour."
        ],
        [
         "a8_aran",
         "She would. Then she'd have shown you. Badly. On purpose."
        ],
        [
         "nar",
         "They both laugh. It hurts, a bit, like stretching a bruise. It's still a laugh."
        ]
       ]
      },
      {
       "t": "Not now.",
       "note": "On watch, Dad offered to teach you the lamp-man's trick. You said not now. He said the lamps would keep.",
       "set": {
        "p2_dad_later": 1
       },
       "steps": [
        [
         "me",
         "Not now, Dad. I can't. Not tonight."
        ],
        [
         "a8_aran",
         "All right. Lamps keep. That's the whole point of them."
        ],
        [
         "nar",
         "He lights the last one himself, and cups it, and it doesn't move. Then he sits down on the hatch next to {N}, and they watch the road of light go by underneath for a long time, saying nothing at all, which is something they've always been good at."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Then the road underneath them changes."
    ],
    [
     "nar",
     "A side-root, far below, flares bright. Then the one next to it. A line of light comes running up the Rootway from the south, root to root, fast, like a spark going along a fuse. And up through the clear water, following the light the way trout follow a stream, come the eels."
    ],
    [
     "nar",
     "Hundreds. Glowing. Every one of them heading for the only other light on the sea. Dad's lamps."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c120b1",
      "name": "Up the Light",
      "area": "rootway",
      "tier": 60,
      "mission": "clear",
      "style": "deck",
      "roll": 6,
      "push": 150,
      "waves": [
       [
        [
         "rooteel",
         24
        ],
        [
         "rooteel",
         8
        ]
       ],
       [
        [
         "rooteel",
         26
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "rooteel",
         12
        ],
        [
         "rooteel",
         24
        ]
       ]
      ],
      "ally": "a8_aran",
      "tip": "Root-eels swarm up the light to the ship's lamps. The deck rolls. Clear them before they reach the lamps."
     }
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
     "They come over the rail in glowing heaps, and {N} takes them apart. He doesn't use more than he needs. He doesn't miss. Every eel that lands on the planks dies on the planks, split down the middle or burst from the inside, and he's already turning to the next one before the last stops twitching."
    ],
    [
     "me",
     "Nineteen."
    ],
    [
     "teo",
     "What?"
    ],
    [
     "me",
     "Nineteen at the bow. Twelve on the stern side."
    ],
    [
     "nar",
     "Teo looks at him for a long moment, with an eel still wriggling in each fist. He knocks their heads together, and they stop."
    ],
    [
     "teo",
     "You're counting. You never count. Counting is my job."
    ],
    [
     "me",
     "Somebody should."
    ],
    [
     "teo",
     "Not like that. Not you. You count like it doesn't matter what the number is. That's wrong. Every number matters. That's the whole point."
    ],
    [
     "nar",
     "Before {N} can answer, the sea on their left side goes bright as noon."
    ],
    [
     "nar",
     "Something comes up out of the Rootway itself. Not an eel. A root. A long, thick root, as wide as a cart, glowing green-white all down its length, pulling loose from the sea floor and rising, and rising, and still rising, until its blunt end breaks the surface higher than the mast. There's no face. There's a mouth. The mouth is the whole end of it."
    ],
    [
     "nar",
     "It wraps one long loop round the Present's hull. The ship creaks from end to end, like an old chair with someone too big sitting in it."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c120b2",
      "name": "The Root-Serpent",
      "area": "rootway",
      "tier": 60,
      "mission": "boss",
      "style": "deck",
      "roll": 5,
      "push": 170,
      "waves": [
       [
        [
         "rooteel",
         16
        ],
        [
         "rootspawn",
         6
        ]
       ]
      ],
      "ally": "teo",
      "boss": "a19_rootserpent",
      "tip": "Boss! A root as long as the ship has torn itself off the Rootway and wrapped the hull. The deck rolls hard. Kill it before it snaps the keel."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} puts sparks into it, all along its length, one after another, like nails into a plank. Each one leaves a dark hole in the glow. Hask goes over the side on a rope with the ship's big axe and chops at the loop round the hull, swearing in iron."
    ],
    [
     "nar",
     "The serpent pulls tighter. Then the swell lifts the Present and drops her, and her whole weight comes down on the loop, and the keel cuts through it like a cleaver."
    ],
    [
     "nar",
     "The root comes apart in two long pieces. Then in more pieces, where {N}'s sparks have weakened it. It sinks back toward the Rootway in glowing chunks, slowly, like logs in a river, and each one goes dark before it reaches the bottom."
    ],
    [
     "nar",
     "Hask climbs back over the rail with the axe on his shoulder and a big grin."
    ],
    {
     "gain": {
      "gold": 2800,
      "xp": 10400
     }
    },
    [
     "log",
     "The Rootway. A road of light on the sea floor, running south. Beautiful. I knew it was beautiful. I couldn't feel it."
    ],
    [
     "log",
     "Eels came up the light to Dad's lamps. A root tore loose from the Rootway, wrapped the hull, and the Present's own keel cut it in half. Teo says I count like the number doesn't matter."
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
     "Hanne has been at the rail through all of it with her glass bucket. She didn't stop drawing for the eels. She didn't stop for the serpent. Now she stops."
    ],
    [
     "nar",
     "She takes the bucket out of the water very slowly. She puts it down on the deck. She doesn't write anything."
    ],
    [
     "hanne",
     "Vey. Come here. Don't say anything clever."
    ],
    [
     "nar",
     "{N} looks over the side. The road of light is still there, far down. The side-roots. The streets."
    ],
    [
     "nar",
     "And then the whole floor of the sea, as far as the lamps reach, shifts. Slowly. All of it at once. Like a sleeper turning over under a very big blanket."
    ],
    [
     "nar",
     "Something under the Rootway is moving. It's long. It goes on past the edge of the light. It's the size of an island."
    ]
   ]
  },
  {
   "id": "c121",
   "act": 19,
   "title": "Tamsin's Letters",
   "blurb": "The white ships talk to each other in lamplight. Lio has been watching.",
   "req": 100,
   "steps": [
    {
     "title": "Tamsin's Letters"
    },
    {
     "bg": "rootway"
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
     "Hanne spends the whole night dropping a lantern over the side on a long line, and writing. At dawn she climbs off the rail with ink up to the wrist."
    ],
    [
     "hanne",
     "It wasn't a beast. I was wrong. I'm underlining that, so I can't pretend later."
    ],
    [
     "me",
     "Then what was it?"
    ],
    [
     "hanne",
     "The Root. All of it, as far as the lantern reached. It moved, all together, a ship's length south. Then it stopped."
    ],
    [
     "hanne",
     "Roots don't do that. Roots grow. An inch a year, if they're happy. This didn't grow, Vey. It flexed. Like an arm."
    ],
    [
     "me",
     "What does an arm flex for?"
    ],
    [
     "hanne",
     "To pick something up. Or to push something away. I don't know which. I hate not knowing which."
    ],
    [
     "nar",
     "Counting wanders over and licks the ink off the corner of her page, and sneezes blue."
    ],
    [
     "hanne",
     "That was a whole tide table."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "That night, Lio asks {N} to hold the lantern. Hooded, with just a slit open, so the light only falls on the page."
    ],
    [
     "nar",
     "Pia's Boring Book is open on his knee, next to a fat new notebook of his own. Nine nights of white lamps. Every flash from the cutters ahead, every answer from the dark behind."
    ],
    [
     "a8_lio",
     "I've got the shape of it. Not the words. They send the same thing every night at midnight. Same length. Same gaps. Like a prayer."
    ],
    [
     "me",
     "Or a sum."
    ],
    [
     "a8_lio",
     "Or a sum. That's worse. You can't argue with a sum."
    ],
    {
     "if": "lio_trust>=3",
     "then": [
      [
       "a8_lio",
       "Some of it is Weighing House numbers. My mother used them to mark the chain loads. Twelve for gold. Nine for brass. Four for tin. One for iron. They're in here. I'd know them anywhere."
      ]
     ],
     "else": [
      [
       "a8_lio",
       "Some of it might be Weighing House numbers. I'm not sure. Tin kids weren't shown the numbers. We were the numbers."
      ]
     ]
    },
    [
     "nar",
     "He turns a page. In the margin, in Pia's leaning hand: 'Two long, three short, every night. Asked Lio. Lio doesn't know. Lio pretends he knows. Lio is a liar.'"
    ],
    [
     "a8_lio",
     "That one's true. I said I knew. I wanted to impress her."
    ],
    [
     "me",
     "Did it work?"
    ],
    [
     "a8_lio",
     "She wrote 'liar' about me in ink. So, partly."
    ],
    [
     "nar",
     "{N} laughs before he can stop it. So does Lio. Pim shushes them from the wheel, and they laugh harder. Then they stop, both at once, like a door shutting."
    ],
    [
     "a8_lio",
     "I was going to ask her something. On the next lamp night. I wrote it down so I wouldn't get it wrong."
    ],
    [
     "me",
     "What?"
    ],
    [
     "a8_lio",
     "Doesn't matter now. She'd have said no, to annoy me. Then yes, a day later, to annoy me more."
    ],
    [
     "nar",
     "He closes the Boring Book like it's made of ash."
    ],
    [
     "a8_lio",
     "I need a crib. One message written plain, next to the same message in their lights. Then I can read all of it."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "a9_orrel",
     "Then go and get one. Every white ship keeps a lamp book. Every flash in and every flash out, in code and in plain words, side by side. They write everything down, boy. It's the only thing they love."
    ],
    [
     "me",
     "Where do I find a white ship that isn't a week ahead of us?"
    ],
    [
     "nar",
     "Orrel puts one crooked finger on her map. A speck of rock to the south-west, with a line through its name. SAINT BREDE. Written off."
    ],
    [
     "a9_orrel",
     "There. The lamp that answers the cutters isn't behind us, Lio. Watch it again. It's there. One light. And it never flickers."
    ],
    [
     "think",
     "A light that never flickers. Somebody's holding it."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "They come up on Saint Brede at dawn, with no lamps lit. It's a broken tooth of a rock, with drowned walls round its foot. Under the water there's no glow at all. The Rootway goes black here, like a street where somebody smashed every lamp."
    ],
    [
     "nar",
     "At anchor in the lee of the rock sits a white cutter. A lamp at the top of her mast, lit in broad daylight, its flame standing perfectly straight."
    ],
    [
     "nar",
     "On her deck, grey hoods are eating breakfast in a neat row. They see the Present. They put their spoons down all at once, and stand up."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c121b1",
      "name": "Saint Brede",
      "area": "rootway",
      "tier": 61,
      "mission": "clear",
      "style": "deck",
      "roll": 6,
      "push": 160,
      "waves": [
       [
        [
         "pruner",
         18
        ],
        [
         "whitemarine",
         5
        ]
       ],
       [
        [
         "pruner",
         20
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "whitemarine",
         9
        ],
        [
         "pruner",
         16
        ]
       ]
      ],
      "ally": "teo",
      "tip": "Board the white cutter. Both ships roll in the swell, and the hooks pull too. Watch for the creak and the white line."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The two ships roll together, and apart, and together, and the grey hoods fight the way they always fight. Neat. Quiet. Until they're dead. Two are crushed flat between the hulls when the swell slams them shut like a book. One goes off the bowsprit with Teo's fist in his face and doesn't come up. The marines in white plate sink like anchors."
    ],
    [
     "nar",
     "The Keeper at the masthead never stops holding the lamp. Not even when {N}'s spark goes through him. He just stops, and tips, and falls past the yard to the deck. Above him the flame jumps and gutters at last, like a dog let off a lead."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "The lamp book is in the captain's cabin, on a desk with nothing else on it. Lio picks it up in both hands, like a sleeping cat."
    ],
    {
     "if": "lio_trust>=3",
     "then": [
      [
       "nar",
       "It takes him an hour. Three books open at once: theirs, his, and Pia's. His lips move. Twice he laughs, quietly, at something only he can see. Then he stops laughing."
      ]
     ],
     "else": [
      [
       "nar",
       "It takes him all day. Three books open at once: theirs, his, and Pia's. At sunset he stops writing."
      ]
     ]
    },
    [
     "nar",
     "He reads it out on the cutter's white deck. Flat. One line at a time. Like a clerk."
    ],
    [
     "a8_lio",
     "'From the North Ledger. The Saltgate Audit is passed. Its balance is paid in full.'"
    ],
    [
     "a8_lio",
     "'From the First Shore. No harvest. The Deep is closed to us.'"
    ],
    [
     "a8_lio",
     "'North shortfall entered. Shortfall to be carried south.'"
    ],
    [
     "a8_lio",
     "'Southern tithe raised from one part in ten, to one part in five. Keepers to hold double term.'"
    ],
    [
     "nar",
     "Nobody says anything. Teo's lips are moving. Counting has his chin on Teo's boot."
    ],
    [
     "teo",
     "One in ten. Then one in five. That's twice. Twice the light out of every shore down here. To make up what they don't get from us."
    ],
    [
     "me",
     "But we passed. It's paid. Lio, it says it's paid."
    ],
    [
     "a8_lio",
     "It says paid in full. It doesn't say who paid."
    ],
    [
     "nar",
     "He points over the rail. South. Where the Rootway runs on into the dark, with black gaps in it like missing teeth."
    ],
    [
     "think",
     "I healed the Deep. Calder stopped drinking it. We won the Audit. Every time we won, somebody down here paid. Twice."
    ],
    [
     "a9_orrel",
     "That's their whole argument, boy. Asking works for your one shore. Somewhere else, somebody pays for the asking. They aren't lying. They never lie."
    ],
    [
     "nar",
     "{N} wants to tell her she's wrong. He opens his mouth to say it. Nothing comes out. That's twice in a month."
    ],
    [
     "a8_lio",
     "There's one more. It isn't to the cutters. It came from behind us. It's signed."
    ],
    [
     "nar",
     "He reads it slower than the others."
    ],
    [
     "a8_lio",
     "'T. Hale, to the Comptroller. The Saltgate Keeper was not collected. I ask that the loss be written under my name, and not under the shore's.'"
    ],
    [
     "nar",
     "{N} goes very still."
    ],
    [
     "me",
     "Loss."
    ],
    [
     "a8_lio",
     "It's the word they have."
    ],
    [
     "me",
     "She was sixteen. She held a whole street. She wasn't a loss. She wasn't anybody's to lose."
    ],
    [
     "nar",
     "He takes the book from Lio. He wants to rip the page out and throw the rest in the sea. He stands there, breathing hard, and does neither."
    ],
    [
     "a9_orrel",
     "In sixty years I never once saw one of them ask for anything. Write that down too, boy. You'll want it later."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "At dusk, a longboat comes round the side of the rock. Six oars. Grey hoods. It sits low in the water, loaded to the top with something that glows."
    ],
    [
     "nar",
     "Root. Cut root. Sawn into lengths, like firewood, still pale green-white, still faintly beating. They've been down under Saint Brede all day with saws."
    ],
    [
     "hanne",
     "Oh. That's which way round. They don't stop counting a shore and then its light dies. They cut the light first. Then they stop counting."
    ],
    [
     "nar",
     "The longboat sees the Present tied up alongside their cutter. It doesn't slow down. The hooks come up in a row."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c121b2",
      "name": "The Wood Boat",
      "area": "rootway",
      "tier": 61,
      "mission": "hold",
      "time": 55,
      "style": "deck",
      "roll": 5,
      "push": 170,
      "waves": [
       [
        [
         "pruner",
         20
        ],
        [
         "rooteel",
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
         16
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
        ]
       ]
      ],
      "ally": "a8_aran",
      "tip": "The root-cutters are back. Hold the deck while Hask cuts the cutter loose. The hooks and the swell both want you over the side."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They come over the rail glowing with cut root. They go back over it dead. One with his own saw in him. One crushed under a spar when Hask cuts the cutter's rigging. The last one hooks Dad's cane and pulls, and {N} walks straight up that rope and puts him through the white rail and into the sea."
    ],
    [
     "nar",
     "The empty cutter drifts off the rock on the tide, her lamp out, with nobody left to hold it."
    ],
    [
     "nar",
     "Then, far to the south, very small, a white light blinks. Two long. Three short. The midnight sum. Asking the cutter if all is well."
    ],
    [
     "nar",
     "Saint Brede doesn't answer. It's waiting for somebody to."
    ],
    [
     "a8_lio",
     "I can answer them. I've got their book. I can say anything I like, in their own lights."
    ],
    {
     "choice": [
      {
       "t": "Answer in their code: \"All well.\"",
       "note": "At Saint Brede you had Lio answer the cutters in their own code: all well, nothing behind. Orrel said you were the first liar on that sea.",
       "set": {
        "p2_code_lie": 1
       },
       "steps": [
        [
         "me",
         "Tell them all's well. Nothing behind. Nothing following."
        ],
        [
         "a9_orrel",
         "They never lie. Not once in a thousand years. So it won't even cross their minds to check."
        ],
        [
         "me",
         "Good."
        ],
        [
         "a9_orrel",
         "You'll be the first liar on this whole sea. I only want you to know that's what you are now."
        ],
        [
         "nar",
         "Lio lifts the lamp. Two long. Three short. ALL WELL. NOTHING BEHIND. Far to the south the white light blinks once, satisfied, and goes dark."
        ]
       ]
      },
      {
       "t": "Send the truth. To anyone who can read it.",
       "note": "At Saint Brede you had Lio flash the truth to any shore that could see it: the tithe is doubled, hide your Keepers. Now the cutters know someone is behind them.",
       "set": {
        "p2_code_truth": 1
       },
       "steps": [
        [
         "me",
         "No. Tell everybody. In their code, so it carries. The tithe is doubled. The white ships are coming. Hide your Keepers."
        ],
        [
         "a8_lio",
         "The cutters will read it too. They'll know someone's following."
        ],
        [
         "me",
         "Let them know."
        ],
        [
         "nar",
         "Lio flashes it for an hour, till his arms shake. Then, far off to the east, a tiny yellow light blinks once. A kitchen lamp, on some shore with no name. Then it goes out fast, like a hand cupped over it."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "gold": 2840,
      "xp": 10520
     }
    },
    [
     "log",
     "Lio cracked their lamp-code with the cutter's book and Pia's Boring Book. The north's shortfall is carried south. Every shore down here pays one in five now. Twice what it did."
    ],
    [
     "log",
     "We passed the Audit. Paid in full. Not by us. And Tamsin asked for the loss to go under her name. The loss. She means Pia."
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
     "{N} doesn't go below. He sits on the hatch with the lamp book and does the sum himself, over and over. He's bad at sums. He gets this one right every time."
    ],
    [
     "nar",
     "At three in the morning, Teo takes the pencil away, gently, and puts a blanket round {N}'s shoulders, and stays."
    ],
    [
     "teo",
     "Counting's the easy part. It's what you do with the number."
    ],
    [
     "me",
     "Every warm house on Iron Row this winter. Every lamp on our wall. Somebody down here gave twice for it, and never got asked."
    ],
    [
     "nar",
     "Teo doesn't tell him it isn't true. Teo never says things that aren't true."
    ],
    [
     "nar",
     "The sky goes grey, then white. The Rootway fades under the morning, black gaps and all."
    ],
    [
     "nar",
     "{N} hasn't closed his eyes. He doesn't think he's going to. Not for a long time."
    ]
   ]
  },
  {
   "id": "c122",
   "act": 19,
   "title": "Storm of Teeth",
   "blurb": "The sky goes black at noon. Something big swims up beside the Present.",
   "req": 100,
   "steps": [
    {
     "title": "Storm of Teeth"
    },
    {
     "bg": "rootway"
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
     "Three days south of Saint Brede, the sea goes flat."
    ],
    [
     "nar",
     "Not calm. Flat. Like oil in a pan. The sails hang off the yards like washing on a still day. There isn't a gull anywhere. There hasn't been a gull since yesterday, and Hask, who hasn't stopped humming since the Saltgate, has stopped humming."
    ],
    [
     "a3_pim",
     "She doesn't like it. She's gone stiff in the wheel. Like a horse that's smelled smoke."
    ],
    [
     "me",
     "It's a boat, Pim."
    ],
    [
     "a3_pim",
     "You said that before. Then she leaned for you. You should say sorry to her."
    ],
    [
     "nar",
     "{N} doesn't. Then, when Pim isn't looking, he pats the rail. Just once."
    ],
    [
     "nar",
     "Pim makes everybody tie on. A rope round the waist, the other end to something solid. Teo ties Counting to himself, and himself to the mast, and then, after a long think, Hanne to himself, because she keeps leaning over the side."
    ],
    [
     "hanne",
     "I'm not luggage."
    ],
    [
     "teo",
     "Counted. You nearly went over six times this week. Luggage goes over less."
    ],
    {
     "if": "p2_corin_sails",
     "then": [
      [
       "nar",
       "Corin walks the deck checking every knot. He can't tie them himself anymore. But he can tell a bad one from ten feet away, and he says so, loudly, which is what he's for."
      ]
     ]
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is up the mainmast in a sling, wiring the lamps on tighter. He comes down slowly, the bad leg stiff, and sits on the hatch next to {N}."
    ],
    [
     "a8_aran",
     "You haven't slept since the rock."
    ],
    [
     "me",
     "I've slept."
    ],
    [
     "a8_aran",
     "You've lain down. I'm a lamp-man. I know the difference between lit and out."
    ],
    [
     "nar",
     "{N} looks at the flat grey sea."
    ],
    [
     "me",
     "One in five, Dad. Every shore from here to the bottom of the map. Because of us."
    ],
    [
     "a8_aran",
     "Because of them."
    ],
    [
     "me",
     "Because we won."
    ],
    [
     "a8_aran",
     "You think you're the first Vey to bring something good home and find out later who paid for it?"
    ],
    [
     "me",
     "What does that mean?"
    ],
    [
     "nar",
     "Dad opens his mouth. Then he shuts it again, and looks up at the lamps instead."
    ],
    [
     "a8_aran",
     "Nothing. It means check your knot."
    ],
    [
     "think",
     "That's the second time he's done that. Same face. Like a man walking past a door he doesn't want to open."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "At noon, the sky goes black."
    ],
    [
     "nar",
     "Not dark. Black. Like somebody put a lid on the world. The sea stays flat for one more breath. Then it stands up."
    ],
    [
     "nar",
     "Waterspouts. One. Three. Ten. Grey ropes of sea, twisting up into the black, dancing along the line of the Rootway. And out of the spouts, flung down onto the deck with the rain, come the eels. Not root-eels. The old deep kind, long and black, with too many teeth."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c122b1",
      "name": "Black Noon",
      "area": "rootway",
      "tier": 61,
      "mission": "survive",
      "time": 60,
      "style": "deck",
      "roll": 4,
      "push": 190,
      "waves": [
       [
        [
         "rooteel",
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
         "rootspawn",
         6
        ]
       ]
      ],
      "ally": "teo",
      "tip": "The storm is throwing eels onto the deck. It rolls fast and hard now. Get behind a mast when it creaks. Last one minute."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The eels die on the deck, or the sea takes them back in pieces. {N} cuts one in half in the air. Teo stamps on the head of another so hard the plank cracks under it. Hask throws one off the bowsprit, and a spout catches it before it hits the water and whirls it up into the black like a leaf."
    ],
    [
     "nar",
     "They can't see the bow from the stern. Pim is yelling that she can't see the compass. Hanne is yelling numbers. A spout crosses their wake close enough to rip the stern lamp off its post."
    ],
    [
     "nar",
     "Then, off the port side, the sea lights up."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Something huge rises next to the Present. Smooth and dark, as long as a house, with rows of soft blue lights down its side, opening and closing. It breathes out through the top of its head with a sound like a church organ, and the spray goes up into the storm."
    ],
    [
     "nar",
     "{N} knows it. On his first voyage it came up out of the Deep, curious, and fought him, and broke into light, and sank still looking at him. He's seen it since, under the glass floor, in the shaft. It was never this solid. It was never this big."
    ],
    [
     "me",
     "The Deepling."
    ],
    [
     "hanne",
     "That's not a Deepling. That's a Deep-house."
    ],
    [
     "me",
     "It grew. Everything's growing."
    ],
    [
     "nar",
     "Its great eye rolls round and finds him. The eye is as big as a cartwheel. Then the Deepling turns and swims ahead of the bow, slowly, glowing, between the spouts. As if it's showing them the way."
    ],
    [
     "nar",
     "Hanne grabs his arm. She has her compass in one hand and Teo's count in the other."
    ],
    [
     "hanne",
     "We can follow it. Or we can follow this. Teo's been timing the spouts. There's a pattern. Forty seconds, then a gap. I can steer us through the gaps. I think. Probably."
    ],
    {
     "choice": [
      {
       "t": "Follow the Deepling. Ask it.",
       "note": "In the storm you climbed out on the bowsprit and asked the Deepling to lead. It did. For a moment, you felt something again.",
       "set": {
        "p2_storm_ask": 1
       },
       "steps": [
        [
         "nar",
         "{N} unties himself. Nobody can stop him. He climbs out along the bowsprit with the storm screaming round him, and opens his hand. One spark. The laughing one."
        ],
        [
         "me",
         "Hey. It's me. It's been a while. We need to get through. Please."
        ],
        [
         "nar",
         "The huge eye rolls up to the spark. For a second, every blue light along the Deepling's side flashes at once, like a crowd of people who've just recognised a face. Then it turns, and goes ahead, and Pim whoops and steers after it."
        ],
        [
         "think",
         "There. Something. Small. Like a coal under the ash. I'd forgotten I could feel that."
        ]
       ]
      },
      {
       "t": "Follow the count. Trust Teo and Hanne.",
       "note": "In the storm you trusted Teo's count and Hanne's compass. They steered through the gaps. The Deepling shoved you back on course, once.",
       "set": {
        "p2_storm_count": 1
       },
       "steps": [
        [
         "me",
         "Follow the count."
        ],
        [
         "nar",
         "Teo starts counting out loud. Thirty-eight. Thirty-nine. Forty. Hanne shouts left. Pim throws the wheel over. A spout goes past close enough to touch, and they're through, into the next gap."
        ],
        [
         "nar",
         "Once, Teo gets it wrong. The count's too short. The gap isn't there. And a great dark shoulder comes up out of the sea and shoves the Present sideways, hard, into the right gap, a second before the spout comes down where she was."
        ],
        [
         "teo",
         "Counted. One mistake. One fish. Fish fixed it. Writing that down."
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
     "Dad isn't roped to anything on deck. He's lashed himself to the mainmast with the halyard, and he has both hands up, cupped round the two mast lamps, and he isn't letting go."
    ],
    [
     "nar",
     "The wind is tearing at everything. Sails. Ropes. Hair. Under Dad's hands, the flames stand up perfectly straight, the way they did on the Rootway, and the light goes out ahead of them across the black water, steady as a lighthouse."
    ],
    [
     "a8_aran",
     "It needs to see us! The lamps stay lit! Go on! Go!"
    ],
    [
     "nar",
     "Then the biggest spout of all comes up the Rootway toward them. It isn't grey. It's white. And it's full of teeth. Rows and rows of them, shark jaws, hundreds, spinning round and round inside the water like a mouth with no face."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c122b2",
      "name": "The Storm of Teeth",
      "area": "rootway",
      "tier": 61,
      "mission": "boss",
      "style": "deck",
      "roll": 4,
      "push": 200,
      "waves": [
       [
        [
         "rooteel",
         14
        ],
        [
         "rooteel",
         8
        ]
       ]
      ],
      "ally": "teo",
      "boss": "a19_stormteeth",
      "tip": "Boss! A waterspout full of jaws. The deck rolls every few seconds. Keep moving, and don't get caught against the rail."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The spout comes right over the deck. And the rigging catches it."
    ],
    [
     "nar",
     "Every rope on the Present goes tight at once, singing. The spout tries to spin, and the ropes slice through it like cheese wire. {N} puts sparks into the heart of it, one after another, until the water inside boils white. Then the big yard swings round and cuts it clean through the middle."
    ],
    [
     "nar",
     "It tears itself apart in the rigging. The jaws come down on the deck like hail. Hundreds of them, clacking, snapping at nothing. Then still. The water that was holding them up falls on everybody at once, as plain, cold, ordinary rain."
    ],
    [
     "nar",
     "Hask goes along the deck kicking jaws over the side, one by one. He's humming again."
    ],
    {
     "gain": {
      "gold": 2880,
      "xp": 10640
     }
    },
    [
     "log",
     "Black noon. Waterspouts all along the Rootway, and one spout full of shark jaws. Our own rigging tore it to pieces. It rained teeth. Then it just rained."
    ],
    [
     "log",
     "The Deepling is as big as a house now. It got us through. Dad held the mast lamps the whole time, tied to the mast with both hands up."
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
     "When the sky clears, {N} unties Dad from the mast. The knots are wet and tight and it takes a long time."
    ],
    [
     "nar",
     "Dad's hands are still up, cupped, as if there's still a flame between them. {N} lowers them, gently. They're cold. Much too cold. The tips of the fingers are white. Not pink. Not red from the wind. White as candle wax, all the way to the first knuckle."
    ],
    [
     "nar",
     "{N} goes still."
    ],
    [
     "think",
     "Her hands, after she held. Grey at the tips for an hour, every time."
    ],
    [
     "me",
     "Dad. Look at me. What did you do?"
    ],
    [
     "a8_aran",
     "Kept the lamps lit. That's the job."
    ],
    [
     "me",
     "Your hands. Dad. Your HANDS."
    ],
    [
     "a8_aran",
     "They're cold. It's cold, son. Lamp-men get cold hands. Ask your mother. She won't let me near her feet in winter."
    ],
    [
     "nar",
     "He takes his hands back and tucks them under his arms, and smiles. {N} watches the white fade out of his fingertips over the next hour, while Dad pretends not to notice him watching."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "The Deepling leads them out of the storm into still water. Then, at a line on the sea that nobody else can see, it stops."
    ],
    [
     "nar",
     "South of the line, the water is another colour. Grey-white. Thick. Hanne drops her thermometer over the side, pulls it back, and stares at it. There's no glow under that water at all. Not one side-root. Just black."
    ],
    [
     "nar",
     "The Deepling won't cross. It turns side-on, between the ship and the grey water, and pushes its great head against the hull. Gently. Then again, harder. Trying to turn them round."
    ],
    [
     "nar",
     "It makes a sound. Low. Right up through the planks into everybody's feet. {N} has heard a sound like it once before. In the canal, from the calf, the second before the gate came down."
    ],
    [
     "hanne",
     "That thing could swallow this ship whole, Vey. And it's scared."
    ]
   ]
  },
  {
   "id": "c123",
   "act": 19,
   "title": "The Ice Line",
   "blurb": "The sea turns white and stops. So does the Present.",
   "req": 100,
   "steps": [
    {
     "title": "The Ice Line"
    },
    {
     "bg": "iceline"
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
     "Two days past the Deepling's line, the sea goes white."
    ],
    [
     "nar",
     "First it's slush, like cold grey porridge round the hull. Then little round plates of ice, bumping down the sides with a sound like spoons in a drawer. Then floes, each as big as the laundry floor. Then, on the third morning, there's no sea at all. Just white, flat and broken, from the bow to the edge of the world."
    ],
    [
     "nar",
     "The Present pushes for an hour, groaning. Then she stops. Behind her, the ice closes up with a noise like a door being pulled shut in another room."
    ],
    [
     "a3_pim",
     "She's stuck. She's not happy. She says it's not her fault."
    ],
    [
     "me",
     "She says that?"
    ],
    [
     "a3_pim",
     "She doesn't have to. I know her."
    ],
    [
     "nar",
     "Hask goes round the hull with a pot of tar and a sad face, patting her, telling her she'll creak, let her creak. Pim knits. Nobody asked him to. By lunch, the wheel has a scarf."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "hanne",
     "Something's wrong with this."
    ],
    [
     "me",
     "We're stuck in the ice at the bottom of the world. Lots of things are wrong with this."
    ],
    [
     "hanne",
     "No. This. Salt water doesn't freeze this fast. Not here. Not this early in the year. I've got a book that says so. I've got four books that say so."
    ],
    [
     "nar",
     "She hangs her thermometer over the side on its string, like every morning. Then she holds her bare hand out over the ice, not touching, and frowns."
    ],
    [
     "hanne",
     "Feel that."
    ],
    [
     "nar",
     "{N} holds his hand out next to hers. Cold. Of course it's cold. But under the cold there's something else. Or there isn't. That's the thing. It's like putting your hand into a cupboard you know is full, and finding the shelves bare."
    ],
    [
     "think",
     "It isn't cold. It's empty. Like the Hollow, at the bottom of the Deep. Like somebody took everything and didn't put anything back."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo counts the stores. He counts them every day, out loud, on the hatch cover, with Counting sitting in front of him like a pupil."
    ],
    [
     "teo",
     "Forty days of food. Thirty-eight if the dog finds the onions again. Water's fine. Ice is water. Lamp oil, sixty days."
    ],
    [
     "me",
     "And if we're still here in forty days?"
    ],
    [
     "teo",
     "Then I stop counting food. Start counting other things."
    ],
    {
     "if": "p2_corin_sails",
     "then": [
      [
       "nar",
       "Corin has the iron sailors drilling on the ice. Running, falling over, getting up, running again. He says it's for their footing. Everybody knows it's because he can't stand still."
      ]
     ]
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "That night, the ice talks. Long groans under the hull. Cracks like gunshots, far off, then close. The deck tips as the floes shove at her, one way, then slowly back."
    ],
    [
     "nar",
     "And out of the cracks, in the dark, things climb."
    ],
    [
     "nar",
     "Small things. White. The size of cats, with too many legs and backs like broken glass. They come up out of the black water between the floes and over the rail, quick and quiet. Every lamp they pass goes dim, as if they're drinking it on the way by."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c123b1",
      "name": "Things in the Cracks",
      "area": "iceline",
      "tier": 62,
      "mission": "clear",
      "style": "deck",
      "roll": 8,
      "push": 140,
      "waves": [
       [
        [
         "frostthing",
         26
        ],
        [
         "rooteel",
         5
        ]
       ],
       [
        [
         "frostthing",
         30
        ],
        [
         "rooteel",
         6
        ]
       ],
       [
        [
         "frostthing",
         32
        ],
        [
         "rooteel",
         6
        ]
       ]
      ],
      "ally": "hanne",
      "tip": "Frost-things climb out of the cracks. The ice shoves the hull, so the deck still tilts. They go for the lamps first."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Frost-things don't bleed. They shatter. One good hit and they burst into needles of ice that skitter across the deck and melt. Teo stamps them flat with his big boots, crunch, crunch, like a man walking up a gravel path. Hanne kills one with her notebook and is very upset about the notebook."
    ],
    [
     "nar",
     "When it's over, the deck is wet and glittering, every lamp is back to full, and Dad is going round them one by one, cupping each flame, telling it sorry."
    ],
    {
     "L": "me",
     "R": "a9_orrel"
    },
    [
     "nar",
     "In the morning, Orrel is at the rail with her coat buttoned up to her chin. She doesn't say anything. She just points with her needle."
    ],
    [
     "nar",
     "A hundred yards off, there's a man standing on the ice."
    ],
    [
     "nar",
     "He has a fishing line in one hand and a bucket in the other. One foot is up, mid-step, like he was walking home. His beard is full of frost and his eyes are open, and he isn't moving. Not at all."
    ],
    [
     "nar",
     "They walk out to him: Hanne, Orrel and {N}. He's frozen solid. Frost on his eyelashes. The line in his hand sticks out sideways, stiff as a stick, with a little silver fish frozen on the end."
    ],
    [
     "think",
     "He was walking home with his dinner. He was nearly smiling."
    ],
    [
     "hanne",
     "He isn't dead."
    ],
    [
     "me",
     "How can you tell?"
    ],
    [
     "hanne",
     "Dead things go soft before they freeze. They sag. He didn't sag. He stopped. In the middle of a step. Like somebody took the step away."
    ],
    {
     "choice": [
      {
       "t": "Carry him aboard. Put him by the stove.",
       "note": "On the ice you carried the frozen fisherman aboard and sat him by the galley stove. The frost on him didn't melt. Not a drop.",
       "set": {
        "p2_ice_carried": 1
       },
       "steps": [
        [
         "me",
         "We're not leaving him out here. Get him to the stove."
        ],
        [
         "nar",
         "It takes four of them and a sail for a sling, and he doesn't bend at all. They stand him by the galley stove, still mid-step, still holding his fish, and Teo puts a blanket round his shoulders anyway, because that's what you do."
        ],
        [
         "nar",
         "By night, the galley is hot enough to bake bread. The frost on the fisherman's beard hasn't melted. Not one drop. There isn't even a puddle under his boots."
        ],
        [
         "a9_orrel",
         "It isn't cold, boy. It's empty. You can't warm up an empty lamp. You have to put the oil back first."
        ]
       ]
      },
      {
       "t": "Leave him standing. Don't touch.",
       "note": "On the ice you left the frozen fisherman where he stood. Dad set a lit lamp at his feet, so he wouldn't be in the dark.",
       "set": {
        "p2_ice_left": 1
       },
       "steps": [
        [
         "a9_orrel",
         "Don't move him. When you don't know what's holding a thing together, you don't pick it up."
        ],
        [
         "me",
         "So we just leave him?"
        ],
        [
         "a9_orrel",
         "We leave him exactly how he is. Which is alive. Probably."
        ],
        [
         "nar",
         "That evening, Dad walks out across the ice on his cane, very slowly, and sets a lamp down at the fisherman's feet. He lights it, and cups the flame until it stands up straight. Then he walks back."
        ],
        [
         "a8_aran",
         "So he's not in the dark. That's all."
        ]
       ]
      }
     ]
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
     "It's the lamps that bring it."
    ],
    [
     "nar",
     "Far out across the white, something stands up. At first {N} thinks it's a hill. Then the hill takes a step."
    ],
    [
     "nar",
     "It's a frost-thing. Only it isn't small. It's as tall as a house, plated with ice like a beetle, with arms so long its knuckles drag. Little frost-things ride on its back, like fleas on a dog. It walks toward the Present in a dead straight line, and the ice cracks under every step, and every lamp aboard leans toward it, as if the flames want to go."
    ],
    [
     "hanne",
     "It wants the light. All the light we've got."
    ],
    [
     "me",
     "Then it can try mine first."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c123b2",
      "name": "The Rimewalker",
      "area": "iceline",
      "tier": 62,
      "mission": "boss",
      "style": "deck",
      "roll": 7,
      "push": 170,
      "waves": [
       [
        [
         "frostthing",
         22
        ],
        [
         "rooteel",
         4
        ]
       ]
      ],
      "ally": "a8_aran",
      "boss": "a19_rimewalker",
      "tip": "Boss! A frost-thing the size of a house, climbing over the rail. Its weight tips the deck. Break its plates."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} breaks its plates one by one, like cracking the skin on a frozen puddle. Under every plate there's nothing. No flesh. Just colder ice, and colder, all the way in."
    ],
    [
     "nar",
     "When it grabs the rail with both long arms and drags itself half aboard, the Present tips toward it, hard, and everything on the deck slides. {N} slides with it. Right into its chest. He opens his hand there, flat, and gives it everything he's got."
    ],
    [
     "nar",
     "The Rimewalker goes white, then clear, then it comes apart. Not like breaking. Like a chandelier dropped down a staircase. Its arms snap off at the shoulders and go through the ice. Its body falls over the side in a hundred pieces, and the black water between the floes takes every one, and closes."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Afterwards, Dad sits on the hatch in the dark, writing. He has a little stack of folded letters inside his coat, tied with string. {N} has seen him add to it every night."
    ],
    [
     "me",
     "Who are those for?"
    ],
    [
     "a8_aran",
     "Your mother. There's no post at the bottom of the world. I'm writing them anyway. I'll give her the whole pile when we get home. She'll complain about my spelling."
    ],
    [
     "me",
     "Read me one."
    ],
    [
     "nar",
     "Dad unfolds the top one and squints at it in the lamplight."
    ],
    [
     "a8_aran",
     "'Dear Maren. Day twenty-nine. Our son has stopped talking and started counting. Teo is furious about it. Pim has knitted the ship a scarf. The ship does not need a scarf. I've asked Pim to knit me one.'"
    ],
    [
     "nar",
     "{N} laughs. Properly. It surprises both of them."
    ],
    [
     "me",
     "Dad. That sliver. The one you brought home."
    ],
    [
     "nar",
     "Dad's pencil stops."
    ],
    [
     "a8_aran",
     "...She'll want to know if you're eating. I'll tell her you are. Are you?"
    ],
    [
     "me",
     "Dad."
    ],
    [
     "a8_aran",
     "Eat something, son. Then ask me. Not tonight."
    ],
    [
     "think",
     "Three times now. Same face every time. Like the sliver's a hot stove, and he keeps touching it by accident."
    ],
    {
     "gain": {
      "gold": 2920,
      "xp": 10760
     }
    },
    [
     "log",
     "The Present is stuck in the ice. Hanne says salt water can't freeze this fast. It isn't cold out here. It's empty."
    ],
    [
     "log",
     "A fisherman is standing on the ice mid-step, frozen, with a fish on his line. Not dead. Then a frost-thing as big as a house came for our lamps. It's at the bottom of the sea now, in a hundred pieces."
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
     "Late that night, the ice stops talking. Everything stops. No wind. No creak. No sea. Teo says it's the quietest place he's ever counted. He says he can hear his own beard grow."
    ],
    [
     "nar",
     "Then, very far away, out on the white, something breaks the quiet."
    ],
    [
     "nar",
     "A dog. Barking."
    ],
    [
     "nar",
     "Counting jumps up so fast he knocks Teo flat. He runs to the rail, puts his big front paws up on it, and barks back. Out in the dark, more dogs answer him. Five. Eight. A whole team, howling at the Present's lamps like they've never seen a light before."
    ],
    [
     "teo",
     "I counted everything that lives out here. Nothing. Not a gull. Not a seal. Nothing."
    ],
    [
     "teo",
     "So who's got dogs?"
    ]
   ]
  },
  {
   "id": "c124",
   "act": 19,
   "title": "Kell",
   "blurb": "A town on the ice where nobody moves. Not the people. Not even the smoke.",
   "req": 100,
   "steps": [
    {
     "title": "Kell"
    },
    {
     "bg": "iceline"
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
     "The dogs stop barking at dawn. By then {N} has his boots on."
    ],
    [
     "nar",
     "They go out across the ice in a line, roped together. {N} at the front. Then Teo and Counting. Then Lio with his notebooks. Then Dad on his cane. Then Orrel, who was told to stay, and didn't. Hanne stays with the ship, because somebody has to write down what happens to it. Pim and Hask stay because somebody has to stop Hanne writing on the ship."
    ],
    [
     "nar",
     "The tracks are easy to follow. Two long thin lines, close together, with paw prints all round them. A sled. A lot of dogs. No boot prints. Whoever drives it never once got off."
    ],
    [
     "a8_aran",
     "Somebody who knows the ice. You don't step off a sled out here unless you have to."
    ],
    [
     "nar",
     "Dad is slow on the ice. His cane keeps sliding. Teo walks beside him without being asked, close enough to catch him, far enough that Dad can pretend he isn't."
    ],
    {
     "if": "p2_ice_left",
     "then": [
      [
       "nar",
       "They pass the fisherman. Dad's lamp is still burning at his feet. He's still mid-step, with his fish. Dad cups the flame on the way past and says good morning to him."
      ]
     ]
    },
    [
     "nar",
     "After an hour, the ice gets thick and lumpy. Then there's snow on it. Then there are rocks under the snow. Land. A low white hill. They climb it."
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
     "On the other side of the hill, there's a town."
    ],
    [
     "nar",
     "Black timber houses with steep roofs, heavy with snow. Fences made of whale ribs. A little harbour, frozen solid, with fishing boats stuck in it like toys set in jelly. A square with a tall lamp post in the middle. Chimneys. A lot of chimneys."
    ],
    [
     "nar",
     "And smoke. That's the first thing that's wrong. Over every chimney, smoke goes up in a white column. It doesn't drift. It doesn't thin out. It just stands there, straight up, like it's been carved."
    ],
    [
     "a8_lio",
     "Nobody's moving."
    ],
    [
     "nar",
     "He's right. There are people in the streets. Dozens of them. A woman with her arms up, pegging a sheet on a line. Two boys in a snowball fight, one with his arm back to throw. A man bending to tie his boot. An old woman pouring from a kettle, and the water hangs between the spout and the cup like a little glass bridge."
    ],
    [
     "nar",
     "None of them move. Not an eyelash."
    ],
    [
     "think",
     "It's like the bell tower at Larrow. Except nobody drowned. They're all still here. Right here."
    ],
    [
     "nar",
     "They walk down into the square without talking. Their boots crunch on the snow. It's the loudest sound in the world."
    ],
    [
     "nar",
     "Teo knocks, very gently, on the column of smoke over the nearest chimney. It rings. Like a glass."
    ],
    [
     "teo",
     "Smoke. Frozen smoke. I didn't know you could count smoke."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "The woman with the sheet is about Mom's age. She has a peg in her mouth. The sheet is frozen stiff, half pegged, flapping in a wind that stopped who knows how long ago."
    ],
    [
     "nar",
     "{N} can't stop looking at her. In the end, he takes the peg from between her lips, very carefully, and pegs the loose corner of the sheet for her."
    ],
    [
     "nar",
     "Nobody laughs. Dad puts a hand on {N}'s back and leaves it there."
    ],
    [
     "nar",
     "There are dogs in the streets too. Frozen dogs, mid-run, ears flying. Counting goes up to one and sniffs it all over, nose to tail, very worried. Then he lies down against it, pressed along its side, the way he lies on Teo's feet when it's cold."
    ],
    [
     "teo",
     "He's keeping it warm. He doesn't know it won't work."
    ],
    [
     "me",
     "Neither do I."
    ],
    [
     "teo",
     "Counted. Three hundred and four. Nobody moved while I counted. Easiest count of my life."
    ],
    [
     "teo",
     "Worst one too."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Lio goes from door to door, reading. Every door has words carved over it. Not any letters he knows. Little hooks and dots, like bird tracks in mud."
    ],
    [
     "nar",
     "On the end wall of the biggest house, somebody painted a picture long ago, in red and black. The sea. A town. A white stone standing up in the snow. And ships coming in from the edge of the world, with white sails. Below the ships, people holding out their hands, palms up. Giving."
    ],
    [
     "a8_lio",
     "They knew the white ships. Long before this. They painted them like friends."
    ],
    [
     "nar",
     "In the middle of the square stands an old man in a bear-fur cloak, with a white beard down to his belt. He's mid-shout. His mouth is wide open, his fist up at the sky, at something that isn't there anymore."
    ],
    [
     "think",
     "Whatever he was shouting at, he really meant it."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Then, under the old man's cloak, something moves. And under the boats in the harbour. And down every chimney."
    ],
    [
     "nar",
     "Frost-things. Hundreds. They've been living in Kell, in the cold, nesting in the folds of coats and the gaps between frozen fingers. And now something warm is walking through their town."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c124b1",
      "name": "Nests",
      "area": "kell",
      "tier": 62,
      "mission": "clear",
      "waves": [
       [
        [
         "frostthing",
         30
        ],
        [
         "frostthing",
         6
        ]
       ],
       [
        [
         "frostthing",
         32
        ],
        [
         "ledgerling",
         8
        ]
       ],
       [
        [
         "frostthing",
         34
        ],
        [
         "frostthing",
         8
        ]
       ]
      ],
      "ally": "teo",
      "tip": "Frost-things nest in the frozen town. Kill them fast, and keep the fight away from the frozen people."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They die the way frost-things die. Bursting into needles. Crunched under boots. Teo throws one into a column of frozen smoke, and both of them shatter."
    ],
    [
     "nar",
     "Not one frozen person cracks. {N} makes sure of it. He fights round them, between them, like pushing through a crowd that won't get out of the way. When a frost-thing hides behind a little girl's legs, he reaches round, pulls it out by its glassy back, and crushes it in his fist."
    ],
    [
     "nar",
     "When it's over, the square is wet and sparkling. Counting comes back from the dog he was warming, sneezes, and looks very pleased with himself."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "On the far side of the square, there's a girl. She's his sister's age. Was. Sixteen. She's caught in the middle of a laugh, head thrown back, a red scarf flying out behind her, frozen stiff in the shape of a flag."
    ],
    [
     "nar",
     "{N} stops in front of her. He doesn't mean to. His feet just stop."
    ],
    [
     "nar",
     "Dad comes and stands next to him. For a while, the only sound is Counting's breathing."
    ],
    [
     "me",
     "She was laughing at something."
    ],
    [
     "a8_aran",
     "She was. Somebody said something stupid, and she laughed. And then this."
    ],
    [
     "me",
     "I could try, Dad. I'm a Door. Light goes through me. I could put some in her hand. Maybe she'd..."
    ],
    {
     "choice": [
      {
       "t": "Put a spark in her hand.",
       "note": "In Kell you put a spark in a frozen girl's hand. It didn't go into her. Something under the town drank it. Dad pulled your hand away.",
       "set": {
        "p2_kell_tried": 1
       },
       "steps": [
        [
         "nar",
         "{N} pulls off his glove. He holds his hand over hers and opens it. One spark, warm and bright. The laughing one. He lets it go."
        ],
        [
         "nar",
         "It doesn't go into her. It goes through her. Down her arm, down her side, into the snow, into the ground. And away. Fast. Like water down a drain, pulled off to the south-east, toward something out there in the white."
        ],
        [
         "nar",
         "Then something pulls back. At him. A long cold tug right through his chest, like a hook he can't see."
        ],
        [
         "nar",
         "Dad grabs his wrist and yanks it away. Hard. Much harder than Dad ever grabs anything."
        ],
        [
         "a8_aran",
         "Don't. Not here. Not ever, here."
        ],
        [
         "me",
         "Dad. What was that?"
        ],
        [
         "a8_aran",
         "A pull. I know a pull when I feel one."
        ],
        [
         "nar",
         "He lets go of {N}'s wrist. His hand is shaking. He puts it in his pocket, and doesn't say another word."
        ]
       ]
      },
      {
       "t": "Don't. Not until you know.",
       "note": "In Kell you didn't touch the frozen girl. Dad looked relieved. Then he said there was something under the town, humming.",
       "set": {
        "p2_kell_waited": 1
       },
       "steps": [
        [
         "nar",
         "{N} holds out his hand. Then he pulls it back."
        ],
        [
         "me",
         "No. I don't know what's holding her. I'm not pulling on it."
        ],
        [
         "a9_orrel",
         "Good. Somebody finally listens to me."
        ],
        [
         "nar",
         "Dad lets out a long breath. He looks the way you look when someone steps back from the edge of a roof."
        ],
        [
         "a8_aran",
         "There's something under this town. I can feel it in my bad leg. A hum. Like a lamp left burning in an empty room."
        ],
        [
         "me",
         "How do you know what that feels like?"
        ],
        [
         "nar",
         "Dad doesn't answer. He looks off to the south-east, at the white, where there's nothing to see."
        ]
       ]
      }
     ]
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
     "At dusk, Orrel grabs {N}'s sleeve."
    ],
    [
     "a9_orrel",
     "Down. Don't move. Be a statue, boy. You've always been good at standing about."
    ],
    [
     "nar",
     "Up the street from the harbour, three by three, come grey hoods. A patrol. Nine of them. One carries a little grey book. They walk from one frozen person to the next, looking into every face, and the one with the book makes a tick for each."
    ],
    [
     "think",
     "They're counting them. They come every night and count them, to make sure nobody's moved."
    ],
    [
     "nar",
     "The one with the book stops in front of the Vey party. Five frozen people he's never seen before. One of them with a dog. He looks at Dad. He looks at Counting. He frowns."
    ],
    [
     "nar",
     "Counting sneezes."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c124b2",
      "name": "Night Count",
      "area": "kell",
      "tier": 62,
      "mission": "protect",
      "waves": [
       [
        [
         "pruner",
         20
        ],
        [
         "frostthing",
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
         16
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
      "ally": "teo",
      "protect": "a8_aran",
      "tip": "A Pruner patrol came to count the frozen. Keep Dad safe. He's slow on the ice, and the hooks know it."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The patrol dies in the square it came to count. The one with the book goes down under the lamp post with Teo's whole weight on top of him, and doesn't get up. The marines go down hard on the cobbles and stay there. The last grey hood runs, the first one {N} has ever seen run. Orrel trips him with her stick. {N} finishes it."
    ],
    {
     "gain": {
      "gold": 2960,
      "xp": 10880
     }
    },
    [
     "log",
     "Kell. A town on the ice where everybody stopped mid-step. Frozen smoke over the chimneys. Three hundred and four people. Not dead. Not anything."
    ],
    [
     "log",
     "Pruners come at night and count them, to make sure nobody moves. They won't be counting anybody again."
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
     "Lio picks up the patrol's book out of the snow. Every page is a list of ticks. Night after night. Three hundred and four. Three hundred and four. Three hundred and four."
    ],
    [
     "nar",
     "Then {N} sees something."
    ],
    [
     "nar",
     "At the end of every night's count, there's one more mark. Not a tick. A question mark. Every single night. Three hundred and four, and one more, with a question after it."
    ],
    [
     "me",
     "Teo. Count them again."
    ],
    [
     "teo",
     "Three hundred and four. I already..."
    ],
    [
     "nar",
     "Teo stops. He turns round slowly, counting with one big finger. The woman with the sheet. The boys with the snowballs. The old man shouting. The girl with the red scarf."
    ],
    [
     "nar",
     "By the boathouse door, in the shadow, there's a girl he didn't count. Small. Twelve, maybe. Fur hood. A spear in her hand, point down. Standing stock-still, like all the rest."
    ],
    [
     "nar",
     "Then she blinks. And turns her head, slowly, and looks right at {N}. And lifts the spear."
    ]
   ]
  },
  {
   "id": "c125",
   "act": 19,
   "title": "The Frozen Town",
   "blurb": "Somebody lives in Kell after all. She has a spear and forty words.",
   "req": 100,
   "steps": [
    {
     "title": "The Frozen Town"
    },
    {
     "bg": "kell"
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
     "The spear point stops an inch from {N}'s throat. He didn't see her cross the square. Nobody did."
    ],
    [
     "nar",
     "Up close, she's small. Twelve. Fur hood, fur boots, a face burned brown by the wind, and very fierce eyes. The spear is longer than she is. The point is bone, and it's sharp, and it doesn't shake at all."
    ],
    [
     "p2_ulla",
     "You. Hook?"
    ],
    [
     "me",
     "No. No hooks. We killed the hooks. Look."
    ],
    [
     "nar",
     "She doesn't look at the dead patrol. She looks at him. Then, behind her, the boathouse doors bang open, and out come the dogs. Eight of them. Big, grey and white, ice in their fur. The one in front has one ear up and one ear flat, and he walks like he owns the town."
    ],
    [
     "nar",
     "The big dog walks up to Counting. They sniff each other all over, for a long time. Then the big dog sneezes, and lies down, and rolls over."
    ],
    [
     "p2_ulla",
     "Biscuit says no hook."
    ],
    [
     "nar",
     "She lowers the spear. A little."
    ],
    [
     "p2_ulla",
     "Biscuit never wrong. Only about fish."
    ],
    {
     "if": "a16_othershores",
     "then": [
      [
       "nar",
       "Then her eyes go to {N}'s bare hand, where the spark was. They go very wide."
      ],
      [
       "p2_ulla",
       "Light. In the hand. Sword woman said. A boy with light in his hand. You are Vey?"
      ],
      [
       "me",
       "...How do you know my name?"
      ],
      [
       "p2_ulla",
       "Sword woman say it. Every night. Angry. Vey, Vey, slow, Vey."
      ]
     ],
     "else": [
      [
       "nar",
       "Then her eyes go to {N}'s bare hand, where the spark was. They go narrow."
      ],
      [
       "p2_ulla",
       "Light. In the hand. Like sword woman said. You are friend of sword woman?"
      ],
      [
       "me",
       "I don't know any sword woman."
      ],
      [
       "p2_ulla",
       "She say that too. 'I don't know anyone.' Liar."
      ]
     ]
    },
    [
     "p2_ulla",
     "I have forty words of you. Sword woman teach me. Some bad."
    ],
    [
     "teo",
     "Which ones are bad?"
    ],
    [
     "nar",
     "Ulla tells him. All of them. Teo goes red to the ears. Dad has to sit down on a frozen barrel."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Her house is the one with the whale-rib fence. Inside, it's warm. Not from the stove. The stove is cold, with a frozen pot on top. It's warm from the dogs, all eight of them, piled on the bed like coats."
    ],
    [
     "nar",
     "Her mother stands at the stove with one hand on the pot, mid-stir. Her father sits by the window mending a net, the needle halfway through. Ulla walks past them both and touches each of them on the cheek. Gently. Like something she does every morning."
    ],
    [
     "p2_ulla",
     "Mama. Papa. Visitors. Big ones."
    ],
    [
     "nar",
     "Lio sits down at the table with a stub of charcoal. Ulla sits down across from him with another. They don't have many words between them. So they draw."
    ],
    [
     "nar",
     "Ulla draws Kell. The sea. Lots of fish. Then a white stone, standing in the snow. Little hands, giving to it. Then a fire in every house. The stone takes a little. The town stays warm. That's the deal."
    ],
    [
     "a8_lio",
     "They gave to the stone. Every year. And it kept them warm."
    ],
    [
     "p2_ulla",
     "Always. Grandfather of grandfather. White ships come. Say thank you. Go."
    ],
    [
     "nar",
     "Then she draws a seal with a line through it. A bad winter. Then the white stone again, bigger, with a mouth."
    ],
    [
     "p2_ulla",
     "This year, stone want more. Two hands. We have one hand. Elder say: we give what we have. Elder shout at white ship. Very loud."
    ],
    [
     "nar",
     "Through the window, she points at the old man in the square, in the bear-fur cloak, still mid-shout."
    ],
    [
     "p2_ulla",
     "Brannoch. Elder. Loud man. Even now, loud."
    ],
    [
     "nar",
     "Then she draws hooks. A lot of hooks. A huge hooded man with a lantern, and every fire in every house going into the lantern, like smoke up a chimney. Then little people, all standing still."
    ],
    [
     "p2_ulla",
     "I am on far ice. Three sleeps, hunting. Come home. All stop. Sixty-one sleeps ago."
    ],
    [
     "nar",
     "She says the number like she's said it to herself every single night."
    ],
    [
     "teo",
     "The stone wanted two hands. They had one. Lio. When did the white ships start wanting two hands?"
    ],
    [
     "nar",
     "Lio looks up from the drawing. {N} watches him do the sum. He watches Lio get to the end of it and not want to say it."
    ],
    [
     "a8_lio",
     "When the tithe doubled. One part in five."
    ],
    [
     "nar",
     "Nobody says the rest. They don't need to. One in five, because of a shortfall up north. Because Calder stopped draining the Deep. Because a boy from the Saltgate healed it, and was very proud."
    ],
    [
     "think",
     "Sixty-one sleeps. About when a white ship sailed into our harbour with a bill. About when they worked out the north wasn't going to pay."
    ],
    [
     "nar",
     "{N} gets up, and goes outside, and stands in the snow until his face stops doing what it's doing."
    ],
    {
     "L": "me",
     "R": "p2_ulla"
    },
    [
     "nar",
     "After a while, Ulla comes out and stands beside him. She doesn't say anything. Then she picks up his bare hand and studies the palm, the way you'd check a dog's paw for a thorn."
    ],
    [
     "p2_ulla",
     "Sword woman come. Ten sleeps after. Alone. Small boat."
    ],
    [
     "nar",
     "She lets go of his hand and draws in the snow with the end of her spear. A woman. Hair sticking out everywhere, like a hedge. A sword even longer than Ulla's spear."
    ],
    [
     "nar",
     "{N} laughs out loud. He can't help it. Only one person on any shore has hair like that, and she cut it with a sword."
    ],
    [
     "me",
     "Seren."
    ],
    [
     "p2_ulla",
     "Sword woman. She say, call me Sword. She kill hooks. Many. She try to wake Mama. Not work. She fight lantern man. Lantern man win. She bleed a lot. Swear a lot. Good words."
    ],
    [
     "p2_ulla",
     "She stay one moon. Teach me words. Teach Biscuit sit. Biscuit not sit. Then she go south. Find where light goes. She say: ten sleeps, I come back."
    ],
    [
     "me",
     "When was that?"
    ],
    [
     "nar",
     "Ulla holds up all her fingers. Then all of them again. Then one more."
    ],
    [
     "p2_ulla",
     "Twenty-one sleeps. Sword woman late."
    ],
    [
     "nar",
     "She picks up her spear."
    ],
    [
     "p2_ulla",
     "Now you kill lantern man. I come."
    ],
    [
     "me",
     "You're twelve."
    ],
    [
     "p2_ulla",
     "Twelve, yes. Sixty-one sleeps alone. Twelve."
    ],
    [
     "nar",
     "Dad looks at {N}, and keeps quiet. Pia was twelve the year she started copying {N}'s moves behind the laundry, where she thought nobody could see her. Everybody saw her."
    ],
    {
     "choice": [
      {
       "t": "Take Ulla with you.",
       "note": "You took Ulla to the outpost with you. She fought next to you with her bone spear and her dogs.",
       "set": {
        "p2_ulla_with": 1
       },
       "steps": [
        [
         "me",
         "Stay behind me. Don't do anything brave."
        ],
        [
         "p2_ulla",
         "Brave is not a word I have."
        ],
        [
         "me",
         "Good. Keep it that way."
        ],
        {
         "bg": "kell"
        },
        {
         "music": "tense"
        },
        [
         "nar",
         "The outpost is on the headland past the harbour. A ring of sharp white stakes. A low white hut. A white lamp on a pole, held perfectly still by nobody, which is somehow worse."
        ],
        [
         "nar",
         "Grey hoods come out of the hut when they see the girl with the spear. They know her. They've been hunting her for sixty-one days."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c125b1",
          "name": "The White Stakes",
          "area": "kell",
          "tier": 63,
          "mission": "clear",
          "waves": [
           [
            [
             "pruner",
             20
            ],
            [
             "whitemarine",
             6
            ]
           ],
           [
            [
             "pruner",
             22
            ],
            [
             "keeper",
             4
            ]
           ],
           [
            [
             "whitemarine",
             10
            ],
            [
             "pruner",
             18
            ]
           ]
          ],
          "ally": "p2_ulla",
          "tip": "The Pruner outpost. Ulla and her dogs are with you. Don't get dragged onto the stakes."
         }
        }
       ]
      },
      {
       "t": "Make her wait with Dad.",
       "note": "You told Ulla to wait in the town with Dad. She waited. Mostly.",
       "set": {
        "p2_ulla_back": 1
       },
       "steps": [
        [
         "me",
         "Stay with my dad. Keep him safe for me. He's slow on the ice."
        ],
        [
         "p2_ulla",
         "...He is slow. Very slow. Fine. I keep the slow one."
        ],
        [
         "a8_aran",
         "I'm standing right here."
        ],
        [
         "p2_ulla",
         "Yes. Slowly."
        ],
        {
         "bg": "kell"
        },
        {
         "music": "tense"
        },
        [
         "nar",
         "The outpost is on the headland past the harbour. A ring of sharp white stakes. A low white hut. A white lamp on a pole, held perfectly still by nobody, which is somehow worse."
        ],
        [
         "nar",
         "Grey hoods come out of the hut when they see Teo. Then more of them. Then more."
        ],
        {
         "music": "battle"
        },
        {
         "battle": {
          "id": "c125b2",
          "name": "The White Stakes",
          "area": "kell",
          "tier": 63,
          "mission": "clear",
          "waves": [
           [
            [
             "pruner",
             20
            ],
            [
             "whitemarine",
             6
            ]
           ],
           [
            [
             "pruner",
             22
            ],
            [
             "keeper",
             4
            ]
           ],
           [
            [
             "whitemarine",
             10
            ],
            [
             "pruner",
             18
            ]
           ]
          ],
          "ally": "teo",
          "tip": "The Pruner outpost. Clear the hooks off the headland. Don't get dragged onto the stakes."
         }
        },
        [
         "nar",
         "Halfway through, a sled comes flying up the headland with eight dogs and a girl on it, screaming every one of her forty words. So, mostly."
        ]
       ]
      }
     ]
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
     "The grey hoods die on their own stakes. Two are thrown onto the points by the swell of the fight and hang there. One goes off the headland onto the ice below, and the ice breaks, and the black water takes him. Biscuit gets one by the throat and doesn't let go until it's over."
    ],
    [
     "nar",
     "Then the door of the white hut opens, and the warden ducks out."
    ],
    [
     "nar",
     "He's huge. Taller bent over than Teo standing up. Grey hood, grey coat, hands like shovels. In one hand he carries a lantern the size of a birdcage, made of white iron bars. Inside it, little lights. Hundreds. Pale and cold and packed together, beating against the bars like moths."
    ],
    [
     "think",
     "Kell's fires. Every hearth in town. He's been sitting here for sixty-one days with a cage full of them."
    ],
    [
     "nar",
     "He lifts the cage high, and the little lights inside it scream."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c125b3",
      "name": "The Outpost Warden",
      "area": "kell",
      "tier": 63,
      "mission": "boss",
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
       ]
      ],
      "ally": "teo",
      "boss": "a19_outpost",
      "tip": "Boss! The warden carries Kell's stolen fires in a cage. Break the cage."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "{N} doesn't aim at the warden. He aims at the cage."
    ],
    [
     "nar",
     "The spark goes in between the white bars, and the cage bursts open like a cracked egg. Every light inside rushes out at once, the only way out there is. Through the man holding it. They tear through his arm, his chest, his hood, hundreds of them in one breath, and he comes apart in the middle of them like a sack of grain ripped open, and falls in pieces in the bloody snow."
    ],
    [
     "nar",
     "The lights don't go home. {N} watches them, and his stomach drops. They stream up over the headland like sparks off a bonfire. Then they turn, all together, and fly away south-east across the white. Toward something out there in the snow. Something that pulls."
    ],
    [
     "nar",
     "Ulla watches her town's fires fly away from her, with her spear in both hands and her face perfectly still."
    ],
    [
     "p2_ulla",
     "Not home? Not to Mama?"
    ],
    [
     "me",
     "Not yet. Something's pulling them. I'll find out what."
    ],
    [
     "p2_ulla",
     "You promise? Sword woman promise."
    ],
    [
     "me",
     "I promise. And I'm never late. Ask my mom. Actually, don't ask my mom."
    ],
    [
     "nar",
     "Ulla looks at him for a long moment. Then she nods once and spits on what's left of the warden."
    ],
    {
     "gain": {
      "gold": 3000,
      "xp": 11000
     }
    },
    [
     "log",
     "Ulla. Twelve years old, a bone spear, eight dogs and forty words. Kell couldn't pay the doubled tithe, so the hooks took every fire in town. She came home off the ice to a town that had stopped."
    ],
    [
     "log",
     "The warden kept Kell's fires in a cage. I broke it. They tore him apart on the way out, then flew off south-east. Seren was here. She stayed a month, and promised to come back."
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
     "At the outpost gate there's a post. White, like the stakes. And tied round it, high up, where a tall person could reach, there's a cord."
    ],
    [
     "nar",
     "Gold silk, faded and frayed. A sword-knot, the kind the Gilded Guard of Calder tie round their hilts. {N} has seen this exact one before. On the Nine Scales. On a sword he lost to, and then beat."
    ],
    [
     "nar",
     "Seren never took it off. Not when she cut her hair. Not when she turned her back on the Guard. Not ever."
    ],
    [
     "p2_ulla",
     "Sword woman tie it. The night she go. She say, if light-boy come, show him."
    ],
    [
     "nar",
     "Orrel has gone very still. She reaches up and touches the knot with one finger, like it's hot."
    ],
    [
     "a9_orrel",
     "On Iron Row, sailors used to do that. Tie your colours to a post on the dock. It means: if I'm not back, come and look."
    ],
    [
     "me",
     "She'll be back. She's Seren."
    ],
    [
     "a9_orrel",
     "Boy. You only tie your colours to a post when you think you won't be."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a18_onions",
   "name": "Onion Thieves",
   "giver": "a3_pim",
   "tip": "Something in the Present's hold is eating Hask's onions. It glows. Clear the hold and the deck.",
   "req": 13,
   "area": "rootway",
   "tier": 60,
   "mission": "clear",
   "time": 0,
   "style": "deck",
   "roll": 6,
   "push": 150,
   "waves": [
    [
     [
      "rooteel",
      20
     ],
     [
      "rootspawn",
      6
     ]
    ],
    [
     [
      "rooteel",
      22
     ],
     [
      "rooteel",
      6
     ]
    ],
    [
     [
      "rootspawn",
      10
     ],
     [
      "rooteel",
      20
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 2700,
    "xp": 8200
   },
   "bg": "rootway",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "Something's in the hold. Something that glows. It ate a whole sack of Hask's onions and now it's crying, and so is Hask."
    ],
    [
     "me",
     "Root-eels came up the anchor chain again."
    ],
    [
     "a3_pim",
     "She hates it. She can feel them wriggling about inside her. Make them stop. Gently, if you can. Not gently is also fine."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The last eel comes up out of the hatch with half an onion in its mouth. It goes back down the side in two pieces. The fat bulb-things that came with it burst on the deck like old fruit, and Hask washes them into the sea with a bucket."
    ],
    [
     "a3_pim",
     "She says thank you. She says you trod on her a lot. Both things."
    ]
   ]
  },
  {
   "id": "j_a18_lamps",
   "name": "Lamps on the Ice",
   "giver": "a8_aran",
   "tip": "Frost-things come out of the cracks at night and go for the Present's lamps. Dad wants them lit till morning.",
   "req": 15,
   "area": "iceline",
   "tier": 62,
   "mission": "hold",
   "time": 60,
   "style": "deck",
   "roll": 8,
   "push": 140,
   "waves": [
    [
     [
      "frostthing",
      26
     ],
     [
      "rooteel",
      4
     ]
    ],
    [
     [
      "frostthing",
      30
     ],
     [
      "rooteel",
      6
     ]
    ],
    [
     [
      "frostthing",
      32
     ],
     [
      "rooteel",
      6
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 2900,
    "xp": 8600
   },
   "bg": "iceline",
   "intro": [
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "a8_aran",
     "They're in the cracks again. Small white things. They drink the lamps on the way past, and the lamps go thin, like soup made with too much water."
    ],
    [
     "a8_aran",
     "Hold the deck by the mast till sunrise. I'll keep the flames up. You keep the little beggars off them."
    ],
    [
     "me",
     "You could just sleep, Dad."
    ],
    [
     "a8_aran",
     "I'm a lamp-man. I sleep in the day. Like an owl. Like a very handsome owl."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "By sunrise the deck is wet and glittering with smashed ice. Every frost-thing that climbed aboard burst into needles on the planks. Not one lamp went out."
    ],
    [
     "a8_aran",
     "Good. Now I'll write to your mother that you were brave, and she'll write back that you should wear a hat."
    ]
   ]
  }
 ],
 "pits": []
});})();
