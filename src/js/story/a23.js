/* MEASURED - Part Two, act XXIV: Tithe, chapters 160-168. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a23",
 "cast": {},
 "bosses": {
  "a24_quietwarden": {
   "name": "The Quiet Warden",
   "title": "A bell for a head, and a rag to keep it shut",
   "draw": "golem",
   "bid": "a24_quietwarden",
   "hp": 165000,
   "dmg": 401,
   "spd": 78,
   "r": 64,
   "s": 4.6,
   "col": "#e6e2d6",
   "bul": "#c9d2e0",
   "pat": [
    "ring",
    "teleport",
    "summon:ledgerling",
    "beam",
    "chase",
    "ring",
    "fan",
    "slam"
   ]
  },
  "a24_bookwyrm": {
   "name": "The Book-Wyrm",
   "title": "The oldest pages in the world, and still hungry",
   "draw": "drake",
   "bid": "a24_bookwyrm",
   "hp": 168000,
   "dmg": 406,
   "spd": 112,
   "r": 66,
   "s": 4.8,
   "col": "#d9cfb2",
   "bul": "#f3ead2",
   "pat": [
    "spiral",
    "summon:ledgerling",
    "fan",
    "lunge",
    "rain",
    "chase",
    "spiral",
    "slam"
   ]
  },
  "a24_page": {
   "name": "Your Page",
   "title": "Door. Do not allow.",
   "draw": "person",
   "cast": "me",
   "hp": 101700,
   "dmg": 409,
   "spd": 196,
   "r": 22,
   "s": 1.4,
   "col": "#f3ead2",
   "bul": "#fff6dc",
   "pat": [
    "lunge",
    "fan",
    "spiral",
    "ring",
    "chase",
    "teleport",
    "beam",
    "fan"
   ]
  },
  "a24_archon": {
   "name": "The Archon",
   "title": "The Archive's last guard. A quill for a lance.",
   "draw": "golem",
   "bid": "a24_archon",
   "hp": 171000,
   "dmg": 412,
   "spd": 86,
   "r": 70,
   "s": 5.0,
   "col": "#eef0f2",
   "bul": "#d9b75a",
   "pat": [
    "lunge",
    "beam",
    "slam",
    "summon:keeper",
    "fan",
    "chase",
    "ring",
    "lunge"
   ]
  }
 },
 "chapters": [
  {
   "id": "c160",
   "act": 24,
   "req": 100,
   "title": "The White Isle",
   "blurb": "Tithe has no walls, no guns and no shouting. Somehow that's worse.",
   "steps": [
    {
     "title": "The White Isle"
    },
    {
     "bg": "rootway"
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
     "On the fourth night out of Hush, the sea under the Present starts to glow."
    ],
    [
     "nar",
     "Not in patches. In lines. Long gold threads down in the black water, like cracks in a dark window. They run under the ship, and past it, and on ahead into the night. All of them going the same way."
    ],
    [
     "nar",
     "{N} leans over the rail to watch them. Ulla leans next to him. Biscuit leans next to Ulla, which is how Biscuit nearly goes over the side twice."
    ],
    [
     "p2_ulla",
     "They're all going to the same place. Like dogs at dinner time."
    ],
    [
     "p2_tamsin",
     "They are. Every line of the Root in the whole sea ends up under one island. Nobody planned that. The island was built there because of the lines. Not the other way round."
    ],
    [
     "me",
     "Tithe."
    ],
    [
     "p2_tamsin",
     "Tithe. You'll see it at dawn. Before you do, Mr Vey, there are rules. I'd like everyone to hear them now. While shouting is still allowed."
    ],
    [
     "nar",
     "So they all come to the mast. Teo with his book. Hanne with her glasses pushed up in her hair. Lio, Pim, Hask. Dad last, slow on his cane."
    ],
    [
     "p2_tamsin",
     "One. Nobody on Tithe carries a weapon. Nobody. Not a knife for bread."
    ],
    [
     "p2_ulla",
     "I have nine knives."
    ],
    [
     "p2_tamsin",
     "Then there will be nine knives on this ship."
    ],
    [
     "nar",
     "Ulla looks betrayed. Then she starts pulling knives out of places, one at a time, and laying them on the deck. Belt. Belt. Sleeve. Other sleeve. Hood. Teo counts them out loud as they land."
    ],
    [
     "teo",
     "Nine."
    ],
    [
     "p2_ulla",
     "Ten. One's in my boot. I forgot about it. I'm giving it up out of respect."
    ],
    [
     "p2_tamsin",
     "Thank you. Two. Nobody raises their voice. Not once."
    ],
    [
     "a3_pim",
     "What if I'm on fire?"
    ],
    [
     "p2_tamsin",
     "Then you burn quietly, Mr Pim. Unfortunately, I've seen it done."
    ],
    [
     "nar",
     "Pim decides not to ask any more questions. Hask, behind him, decides the same thing much harder."
    ],
    [
     "p2_tamsin",
     "Three. Nobody runs. Clerks don't run. If you run on Tithe, people look at you. If people look at you, they write you down."
    ],
    [
     "teo",
     "And four. There's always a four."
    ],
    [
     "p2_tamsin",
     "Four. Never ask a clerk a question you don't want written down. They write down everything. It isn't cruel. It's just what they're for."
    ],
    [
     "nar",
     "{N} takes Mercer's sword off his back. It's never sat right there anyway. Pim wraps it in a strip of sail cloth and puts it under the wheel, with Ulla's ten knives, and a boathook, and Hask's frying pan, which Tamsin also counts as a weapon after a short talk."
    ],
    [
     "a3_pim",
     "It'll be here when you're back."
    ],
    [
     "me",
     "If we're back."
    ],
    [
     "a3_pim",
     "That's what I said. When."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Later, when the others have gone below, Dad is at the bow. His cane is hooked over the rail. He's holding Tamsin's brass compass in both hands and staring at it."
    ],
    [
     "nar",
     "There's no needle in it. Only a small white weight on a thread, hanging in the glass. It points ahead, into the dark, toward the island. It doesn't swing. It doesn't even wobble."
    ],
    [
     "me",
     "You keep looking at that thing."
    ],
    [
     "a8_aran",
     "It's pretty."
    ],
    [
     "me",
     "Dad."
    ],
    [
     "a8_aran",
     "...I don't like how they hang, these weights. Like they already know the answer, and they're just waiting for you to catch up."
    ],
    [
     "me",
     "Have you ever been to Tithe?"
    ],
    [
     "a8_aran",
     "No. Never. I've only ever seen what comes out of it."
    ],
    [
     "nar",
     "{N} waits. Dad gives the compass back into his hands, and pats them, twice, like he's knocking on a door he's decided not to open tonight. Then he goes below."
    ],
    [
     "nar",
     "{N} stands at the bow alone and practises. Maud's notebook open on the rail. Hand flat. Don't grip. Breathe out when it pushes. The light in his palm stops. One. Two. Three. Four."
    ],
    [
     "nar",
     "It leaps. The gold lines in the water below all lean up toward the ship at once, like plants toward a window."
    ],
    [
     "nar",
     "Four. Always four."
    ],
    {
     "bg": "tithe"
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
     "Tithe comes up out of the sea at dawn, and it's white."
    ],
    [
     "nar",
     "White stone. White roofs. White steps going up and up, in rows, to a hill of towers with lamps on top. No wall round it. No guns. No chains across the harbour mouth. Just a white island in a grey sea, with smoke from a thousand small chimneys and people walking."
    ],
    [
     "nar",
     "Thousands of people. All in grey. All carrying paper. All walking slowly. Nobody, anywhere, is running."
    ],
    [
     "nar",
     "And the sea round Tithe is flat. Flat as a plate. Out past the harbour, the waves are big and grey and angry, the way they've been for months. Then they get to a line in the water, and stop. Inside the line, nothing moves. Not a ripple."
    ],
    [
     "nar",
     "Then {N} sees the children."
    ],
    [
     "nar",
     "They sit on top of the harbour wall in one long row, all the way round. In white. Twenty, thirty, more. Their hands are flat on the stone in front of them. They don't talk. They don't move. Their eyes are pale."
    ],
    [
     "me",
     "Tamsin."
    ],
    [
     "p2_tamsin",
     "The harbour is held. It always has been. The sea is rising everywhere else in the world, Mr Vey. Not here."
    ],
    [
     "me",
     "How many are there?"
    ],
    [
     "p2_tamsin",
     "Forty on the wall. They change every six hours. They're well fed. They sleep in good beds. They have a teacher who loves them."
    ],
    [
     "nar",
     "She says it plainly, the way she says everything. Then she stops. She looks at the row of white backs. Her raw hand tightens on the rail."
    ],
    [
     "p2_tamsin",
     "...That used to sound like enough."
    ],
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "The Present slides in over the flat water. It's eerie, like sailing over glass. A Pruner officer waits on the quay with an open book and a pencil behind his ear. Grey hood. White hook folded on his belt, like an umbrella."
    ],
    [
     "nar",
     "Tamsin holds out her seal. He reads it twice. Then a third time, with his lips moving."
    ],
    [
     "p2_pruner",
     "Envoy Hale. We had you down as drowned."
    ],
    [
     "p2_tamsin",
     "Unfortunately, no."
    ],
    [
     "p2_pruner",
     "I'll correct it."
    ],
    [
     "nar",
     "He does. Carefully. Then he looks at the ship and writes again. Iron ship. Old. One bad sail. Nine souls and a dog."
    ],
    [
     "p2_ulla",
     "The dog counts as a soul?"
    ],
    [
     "p2_pruner",
     "Everything that breathes gets written, miss."
    ],
    [
     "p2_ulla",
     "Good. Write her down twice. She's very big."
    ],
    [
     "nar",
     "Then the water by the quay bumps."
    ],
    [
     "nar",
     "Just once. A little lift, like something rolled over underneath. On the wall above, a girl at the end of the row jerks. Her hands slide an inch on the stone."
    ],
    [
     "nar",
     "{N} looks down. The gold lines are right under the Present. They've followed the ship in. All of them. Leaning up toward him, the way they leaned last night."
    ],
    [
     "nar",
     "The water bumps again. Harder. And the eels come up out of the flat sea onto the white quay, glowing, and hungry, and pointed straight at him."
    ],
    [
     "nar",
     "The clerks on the quay don't run. They step back. Slowly. And every one of them takes out a pencil."
    ],
    [
     "p2_pruner",
     "Visitor. You brought these. Kindly keep it down."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c160b1",
      "name": "The Held Harbour",
      "area": "tithe",
      "tier": 81,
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
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "rooteel",
         18
        ],
        [
         "rootspawn",
         6
        ]
       ],
       [
        [
         "rooteel",
         14
        ],
        [
         "ledgerling",
         6
        ]
       ],
       [
        [
         "rooteel",
         16
        ],
        [
         "rootspawn",
         8
        ]
       ]
      ],
      "tip": "Root-eels followed you into Tithe's harbour. Kill them on the quay, and keep it down: loud skills call the island's paper guards."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "He kills them quietly, because he was asked to."
    ],
    [
     "nar",
     "Motes, mostly. Small and fast. The last big eel comes up the steps at him with its mouth open. He catches it behind the head with both hands and swings it into a white stone post. It splits there, gold and black, and the halves slide back into the water and sink."
    ],
    [
     "nar",
     "Ulla has no knives, so she uses her boots. When she's finished with the one by the crates, there isn't much left of its head."
    ],
    [
     "nar",
     "The quay is quiet again. The clerks put their pencils back behind their ears. One of them reads out his count, softly, to nobody."
    ],
    [
     "p2_pruner",
     "Eels, thirty-eight. Damage to quay, none. Visitor, loud."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "On the wall above, the girl at the end of the row is shaking. She's about ten. Her fingers are grey to the second knuckle. She's looking straight at {N}. Not angry. Just looking. Like she knows exactly why the sea moved."
    ],
    [
     "nar",
     "{N} takes a step toward the wall. Tamsin's hand lands on his arm. Light. Polite."
    ],
    [
     "p2_tamsin",
     "Please don't. Not here. Everyone is watching you, and everyone is writing."
    ],
    {
     "choice": [
      {
       "t": "Go to her anyway.",
       "note": "On Tithe's harbour wall, in front of every clerk, you asked a Keeper girl called Lark to let go for one breath. She did. The whole harbour moved. Somebody wrote your name down.",
       "set": {
        "p2_tithe_knelt": 1
       },
       "steps": [
        [
         "nar",
         "{N} goes up the steps and crouches next to her, so his face is lower than hers."
        ],
        [
         "me",
         "Hi. What's your name?"
        ],
        [
         "p2_keeper",
         "Lark. I'm not allowed to talk while I'm holding."
        ],
        [
         "me",
         "Then let go. Just for one breath. I'm asking you. Not him."
        ],
        [
         "nar",
         "Lark looks down at the officer. Then back at {N}. Then she lifts her hands off the stone."
        ],
        [
         "nar",
         "And the harbour of Tithe moves. For the first time in three hundred years. A small wave rolls in, and slaps the quay, and wets the officer's boots."
        ],
        [
         "nar",
         "Every pencil on the quay stops."
        ],
        [
         "nar",
         "Lark breathes in. Breathes out. Puts her hands back down. The water goes flat. She mouths something at {N}. No sound. Thank you."
        ],
        [
         "nar",
         "Below, the officer writes something down. Very slowly. Very neatly. {N} doesn't have to see it to know it's his name."
        ]
       ]
      },
      {
       "t": "Walk on, the way Tamsin asks.",
       "note": "You walked past the Keeper girl on Tithe's harbour wall, the way Tamsin asked. Nobody wrote your name down. You remember her face anyway.",
       "set": {
        "p2_tithe_walked": 1
       },
       "steps": [
        [
         "nar",
         "He walks on. It's about twenty steps along the quay. It's the longest walk he's ever done."
        ],
        [
         "nar",
         "He can feel her eyes on his back the whole way. He doesn't turn round. He doesn't let himself."
        ],
        [
         "nar",
         "Dad comes up next to him on his cane and puts a hand on his back, between the shoulders."
        ],
        [
         "a8_aran",
         "I know."
        ],
        [
         "me",
         "You don't, Dad."
        ],
        [
         "a8_aran",
         "...I do, son. More than you'd like."
        ],
        [
         "nar",
         "{N} looks at him. Dad looks straight ahead, at the white steps."
        ]
       ]
      }
     ]
    },
    {
     "bg": "tithe"
    },
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "nar",
     "Tithe goes up in steps. Every street is a staircase. Every staircase is clean. Clerks pass them going up and down, slowly, with papers, and nod. Nobody stares. Nobody needs to. They see everything anyway."
    ],
    [
     "nar",
     "At the top of the first hill, there's a gate. Not a gate you could shut. Just two white pillars, and a white arch, with words cut deep into the stone."
    ],
    [
     "nar",
     "SILENCE IN THE ARCHIVE. ALWAYS."
    ],
    [
     "nar",
     "Lio isn't looking at the arch. He's looking past it, at the lamp-towers on the hill. Their lights are blinking. All of them at once. Long, short, short. Long, short, short."
    ],
    [
     "log",
     "Tithe. A white island where nobody runs, nobody shouts, and nobody carries a knife. The sea round it is held flat by forty children on a wall."
    ],
    [
     "log",
     "Root-eels followed me into the harbour. I killed them as quietly as I could. A clerk wrote: visitor, loud."
    ],
    {
     "gain": {
      "gold": 4400,
      "xp": 15200
     }
    },
    {
     "music": "tense"
    },
    [
     "a8_lio",
     "It's one word. Over and over. Every tower on the island is sending it."
    ],
    [
     "me",
     "What word?"
    ],
    [
     "nar",
     "Lio's pencil stops. He looks at Tamsin."
    ],
    [
     "a8_lio",
     "Hale."
    ],
    [
     "p2_tamsin",
     "Ah. Unfortunately, that's quicker than I'd hoped."
    ],
    [
     "nar",
     "Somewhere above them, a bell begins to ring. Slow. Polite. And all over Tithe, the clerks stop walking, and turn, and look at the gate."
    ]
   ]
  },
  {
   "id": "c161",
   "act": 24,
   "req": 100,
   "title": "Visitor's Pass",
   "blurb": "Tamsin's seal is no good any more. To stay on Tithe you need a pass. To get a pass, you have to be weighed.",
   "steps": [
    {
     "title": "Visitor's Pass"
    },
    {
     "bg": "tithe"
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
     "The bell is still ringing. All up the white steps, the clerks have stopped and turned. They look at the gate, and the eight strangers and the dog standing under it."
    ],
    [
     "p2_tamsin",
     "This way, please. Walk. Don't run."
    ],
    [
     "nar",
     "She turns down a side street like she's going to buy bread. They follow. Nobody chases them. Nobody hurries. Ulla keeps trying to speed up, and Tamsin keeps touching her elbow, and Ulla keeps slowing down with her teeth shut."
    ],
    [
     "p2_ulla",
     "In Kell, when something's after you, you run."
    ],
    [
     "p2_tamsin",
     "On Tithe, nothing is after you, Miss Ulla. It's simply writing down where you went. Which is worse, but slower."
    ],
    [
     "nar",
     "Three streets later they're in a little white yard with a well and a washing line. Tamsin sits on the edge of the well and takes a breath."
    ],
    [
     "p2_tamsin",
     "My seal is no good now. By noon every clerk on the island will know my face from a drawing. We need passes."
    ],
    [
     "me",
     "What's a pass?"
    ],
    [
     "p2_tamsin",
     "Every shore that owes Tithe sends people here to plead. To ask for a lower tithe. For more time. For a child back. They're called petitioners. They're given a paper tag, and with a tag you can go anywhere on Tithe except the Archive itself. Nobody looks twice at a petitioner. There are too many."
    ],
    [
     "teo",
     "So we go and be petitioners."
    ],
    [
     "p2_tamsin",
     "Yes. Except that to get a tag, you have to say which shore you're from and why you've come. And it has to be true. They weigh you while you say it."
    ],
    [
     "nar",
     "She looks down at her raw hands."
    ],
    [
     "p2_tamsin",
     "Assessors don't lie, Mr Teo. I never have. Not once in eleven years. I was thinking, last night, that I'd have to start today."
    ],
    [
     "nar",
     "Teo opens his book. He turns pages until he finds the one he wants. Then he holds it out to her."
    ],
    {
     "if": "p2_promise",
     "then": [
      [
       "teo",
       "Hush. Two hundred and thirty-six people. In a camp on a cliff. No lamps, no boats, no roofs. Owes Tithe a whole Press. Can't pay it. Wants more time."
      ]
     ],
     "else": [
      [
       "teo",
       "Hush. A hundred and eighty-two people. In a camp on a cliff. No lamps, no boats, no roofs. Owes Tithe a whole Press. Can't pay it. Wants more time."
      ]
     ]
    },
    [
     "teo",
     "We've been to Hush. We came from Hush. We're asking for Hush. That's not a lie. That's a petition."
    ],
    [
     "nar",
     "Tamsin reads the page. Then she reads Teo's face. Then the page again."
    ],
    [
     "p2_tamsin",
     "Mr Teo, that's either very clever or very stupid."
    ],
    [
     "teo",
     "Both. It usually is."
    ],
    {
     "bg": "tithe"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "crowd"
    },
    [
     "nar",
     "The Visitors' Hall is the longest room {N} has ever stood in. White, with high windows, and a queue that goes from one end to the other and doubles back four times."
    ],
    [
     "nar",
     "Every shore in the world is in that queue. People in furs. People in grass skirts and rain capes. Fishermen with salt in their beards. A man with a goat. At the far end there are twelve desks, and at each desk a clerk with a white weight, and above each desk a sign. PETITIONS. PLEASE WAIT."
    ],
    [
     "nar",
     "They wait. It takes all morning."
    ],
    [
     "nar",
     "The woman in front of them is short and square, in a fisher's oilskin. She has a basket of dried fish on her arm, and she keeps it there, like a gift she's not sure anyone will take."
    ],
    [
     "nar",
     "She looks at {N}'s hands. At the burns on the backs of them."
    ],
    [
     "crowd",
     "You're not from round here. You've got the look of somebody who fights."
    ],
    [
     "me",
     "Hush. We're from Hush."
    ],
    [
     "crowd",
     "Never heard of it. I'm Ostry. Dorrie Sallis. I come every year, same day. Nine years now."
    ],
    [
     "me",
     "What do you ask for?"
    ],
    [
     "crowd",
     "My boy. Wyn. They took him at seven. Keeper paper. Every year I come, and every year a clerk is very polite, and says unfortunately."
    ],
    [
     "crowd",
     "Don't look at me like that. You think I hate them. I do. But the year the big storms came, our harbour went flat, the same as this one. Not a boat lost. Not one. Their children held it. Maybe my Wyn did. They keep us alive and they took my son. Both are true. I've stopped trying to make one of them go away."
    ],
    [
     "nar",
     "{N} doesn't have anything to say to that. He thinks about it all the way up the queue. He doesn't find anything."
    ],
    [
     "nar",
     "When they're nearly at the desks, Dorrie turns round. She looks at him hard, the way Mom looks at a fish before she buys it."
    ],
    [
     "crowd",
     "You're going somewhere they don't let petitioners go. I can see it. If you do. If you get in. Look for him. Wyn Sallis. Ostry. Keeper."
    ],
    {
     "choice": [
      {
       "t": "\"I'll find him. I promise.\"",
       "note": "You promised Dorrie Sallis of Ostry you'd find her son Wyn, a Keeper taken at seven. She held your hand to say thank you. You don't know yet what you'll find.",
       "set": {
        "p2_rook_promise": 1
       },
       "steps": [
        [
         "me",
         "I'll find him. I promise."
        ],
        [
         "nar",
         "Dorrie grabs his hand and squeezes it so hard his knuckles crack. She doesn't say thank you. She just holds on, for a second, and lets go, and turns back round."
        ],
        [
         "nar",
         "Teo writes something in his book. {N} sees it upside down. Wyn Sallis. Ostry. And under it, very small: promised."
        ]
       ]
      },
      {
       "t": "\"I'll look. I can't promise what I'll find.\"",
       "note": "You told Dorrie Sallis of Ostry you'd look for her son Wyn, a Keeper taken at seven, and that you couldn't promise what you'd find. She said that was the first honest thing anyone had told her on Tithe.",
       "set": {
        "p2_rook_look": 1
       },
       "steps": [
        [
         "me",
         "I'll look. I can't promise what I'll find."
        ],
        [
         "nar",
         "Dorrie looks at him for a long moment. Then she nods, once."
        ],
        [
         "crowd",
         "That's the first honest thing anybody's said to me on this island. Nine years."
        ],
        [
         "nar",
         "She turns back round. Teo writes something in his book. Wyn Sallis. Ostry. Look."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "Then it's their turn."
    ],
    [
     "nar",
     "The clerk at desk nine is young and tired, with ink up to his wrists. He doesn't look up. He holds a white weight out on its chain over each of them as they step to the desk, and says what it says, and writes."
    ],
    [
     "nar",
     "Ulla steps up. The weight barely moves."
    ],
    [
     "p2_pruner",
     "Kell. Hunter. Twelve years old. Rude."
    ],
    [
     "p2_ulla",
     "It doesn't say rude."
    ],
    [
     "p2_pruner",
     "No, miss. I added that."
    ],
    [
     "nar",
     "Hanne. Saltgate. Measurer of water. Lio. Saltgate. Lamp-reader. Teo. Saltgate. Counter. Then Dad steps up on his cane."
    ],
    [
     "nar",
     "The weight swings over him and stops, and hangs there, longer than it did for the others. The clerk looks at it. Then he makes a small mark in the margin of his book. Not a word. Just a mark. He says nothing."
    ],
    [
     "nar",
     "Dad's hand is white on the head of his cane. He steps aside."
    ],
    [
     "nar",
     "Then {N}."
    ],
    [
     "nar",
     "He steps up. He puts his hand flat on the edge of the desk, the way Maud's book says. Don't grip. Breathe out when it pushes. He holds."
    ],
    [
     "nar",
     "Behind him, so quiet only he can hear it, Teo counts."
    ],
    [
     "teo",
     "One. Two. Three."
    ],
    [
     "nar",
     "The weight hangs still. The clerk dips his pen."
    ],
    [
     "teo",
     "Four. Five."
    ],
    [
     "nar",
     "The light in {N}'s chest leans. He can feel it. Like a dog on a lead that's seen a cat."
    ],
    [
     "teo",
     "Six."
    ],
    [
     "nar",
     "The weight twitches toward him. A hair's width. The clerk's eyes start to come up from the page."
    ],
    [
     "nar",
     "Then, under the desk, something big and furry sits up very fast, and the clerk's whole inkpot goes over his book."
    ],
    [
     "p2_pruner",
     "Oh. Oh, no. Oh, the ledger."
    ],
    [
     "nar",
     "He grabs for his blotter. {N} lets go and breathes out. When the clerk looks back up, the weight is hanging dead still. Plain and white and empty."
    ],
    [
     "p2_pruner",
     "Blank. Odd. Hush people often are, I suppose. I've never had one. Here."
    ],
    [
     "nar",
     "He ties a white paper tag round {N}'s wrist with a bit of string. Then he looks under the desk, where Biscuit is lying with her chin on her paws looking like a dog who has never done anything."
    ],
    [
     "nar",
     "Ulla is looking at the ceiling. Very hard."
    ],
    [
     "teo",
     "Six. That was six."
    ],
    [
     "me",
     "Biscuit helped."
    ],
    [
     "teo",
     "Still six. Somebody held with you. That counts. That's the whole point."
    ],
    {
     "bg": "p2archive"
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
     "That night, Tamsin takes them down."
    ],
    [
     "nar",
     "Not through the gate. Through a grate behind the Visitors' Hall, and down a ladder, and into the paper drains. The Archive throws away a lot of paper. Spoiled pages, wrong sums, blotted lines. It all comes down long white chutes into tunnels under the island, where it washes into pools and turns back into pulp to make new paper."
    ],
    [
     "nar",
     "It smells like wet books. Everything is soft underfoot. The walls are white with old paste."
    ],
    [
     "p2_tamsin",
     "The drains run under the whole Archive. They come up in the lower vaults. Only the pulp-men use them. And the sorters."
    ],
    [
     "me",
     "Sorters?"
    ],
    [
     "nar",
     "Something rustles in the dark ahead. Like a page turned by the wind. Then a lot of pages."
    ],
    [
     "p2_tamsin",
     "Those."
    ],
    [
     "nar",
     "They come out of the pulp. Tall and thin and folded, made of thrown-away paper, with brass clips for joints and blots of ink for eyes. Little ones come scuttling round their feet, flat as letters. Every one of them turns its blot-eyes on the strangers. Every one of them makes the same soft sound. Shhh."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c161b1",
      "name": "The Paper Drains",
      "area": "p2archive",
      "tier": 81,
      "mission": "clear",
      "style": "vault",
      "rule": "quiet",
      "noise": 25,
      "guards": [
       [
        "ledgerling",
        5
       ],
       [
        "keeper",
        2
       ]
      ],
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "ledgerling",
         18
        ]
       ],
       [
        [
         "ledgerling",
         14
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "ledgerling",
         20
        ],
        [
         "keeper",
         2
        ]
       ]
      ],
      "tip": "Paper sorters guard the drains under the Archive. Tear them up, but quietly: noise up here brings the Keepers down."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Paper doesn't bleed. It tears."
    ],
    [
     "nar",
     "{N} tears them. He rips the tall ones down the middle, clip from clip, and throws the halves into the pulp pools, where they go soft and grey and sink. The little flat ones he stamps into the floor until they're just wet scraps. One wraps itself round Ulla's face. She bites it in half and spits it out."
    ],
    [
     "p2_ulla",
     "Tastes like Teo's book."
    ],
    [
     "teo",
     "You've never eaten my book."
    ],
    [
     "p2_ulla",
     "Not yet."
    ],
    [
     "nar",
     "The Keeper who came down after them is still standing at the edge of a pool, pale-eyed, with his hands up to hold. {N} puts him in the pool. The pulp closes over his head. He doesn't come up."
    ],
    [
     "log",
     "Tamsin's seal stopped working, so we went in as petitioners from Hush. Teo says it's not a lie. Dorrie Sallis of Ostry asked me to find her son."
    ],
    [
     "log",
     "I held for six seconds under a clerk's weight. Biscuit did the rest. Under the Archive there are drains full of paper that bites. Not any more."
    ],
    {
     "gain": {
      "gold": 4440,
      "xp": 15320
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
     "At the top of the drains, a ladder comes up into a long white corridor. It's lined, on both sides, with drawings."
    ],
    [
     "nar",
     "Faces. Hundreds. Drawn in ink, pinned to the white stone, with a word under each one. Some of the paper is new. Most of it is yellow. Some of it is so old the faces have faded to nothing."
    ],
    [
     "p2_tamsin",
     "The Breach Wall. People Tithe would like a word with."
    ],
    [
     "nar",
     "The newest ones are at the end. The ink is still wet. Ulla. Teo. Hanne. Lio. Pim. Tamsin, with her bun coming down. And {N}, with a paper tag on his wrist."
    ],
    [
     "nar",
     "Under Tamsin's face it says: ENVOY (LAPSED). WRITTEN OFF."
    ],
    [
     "nar",
     "Under {N}'s it says: DOOR. COLLECT ON SIGHT."
    ],
    [
     "nar",
     "Then {N} sees Dad's."
    ],
    [
     "nar",
     "It isn't at the end with the others. It's further back. Pinned among the yellow ones. The paper is brown at the edges, and the pin is rusty."
    ],
    [
     "nar",
     "It's Dad. Young. No beard. No cane. A lamp-man's cap on his head."
    ],
    [
     "nar",
     "And under it, in ink gone faded and brown, one word."
    ],
    [
     "nar",
     "THIEF."
    ]
   ]
  },
  {
   "id": "c162",
   "act": 24,
   "req": 100,
   "title": "The Archive Stairs",
   "blurb": "The only way into the Archive is down. Something on the stairs can hear you breathing.",
   "steps": [
    {
     "title": "The Archive Stairs"
    },
    {
     "bg": "p2archive"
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
     "{N} stands in front of the drawing for a long time. The young man in the lamp-man's cap. The brown word underneath."
    ],
    [
     "me",
     "Dad."
    ],
    [
     "a8_aran",
     "I know."
    ],
    [
     "me",
     "Thief. Thief of what?"
    ],
    [
     "nar",
     "Dad doesn't look at the drawing. He looks at {N}. His face is the colour of the paper."
    ],
    [
     "a8_aran",
     "Not here. Not like this, in a corridor, with a lamp coming."
    ],
    [
     "nar",
     "There is a lamp coming. At the far end of the corridor, round a corner, a small light is swinging. Slow footsteps with it."
    ],
    [
     "me",
     "You keep saying not now. You've said it for months. On the laundry step. On the cliff. Not now, not tonight."
    ],
    [
     "a8_aran",
     "I know I have."
    ],
    [
     "nar",
     "Dad takes {N}'s wrist, the one with the paper tag on it. His grip is hard."
    ],
    [
     "a8_aran",
     "Downstairs. When we find what you came for. I'll tell you all of it. Every bit. I swear it on your mother."
    ],
    [
     "nar",
     "Dad has never sworn on Mom before. Not once. Not even about small things."
    ],
    [
     "nar",
     "{N} nods. Tamsin is already pulling them into a doorway. The lamp goes by. An old clerk, reading as he walks, who doesn't look up."
    ],
    {
     "bg": "p2archive"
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
     "The Archive isn't a building. It's a hole."
    ],
    [
     "nar",
     "A great round shaft, cut down into the rock under Tithe, so deep the bottom is just dark. A white stair winds round the inside wall of it, down and down. Off every landing there are doors. Behind every door there are shelves. Behind the shelves, more shelves."
    ],
    [
     "p2_ulla",
     "It's a mountain. Upside down. Made of books."
    ],
    [
     "p2_tamsin",
     "Every shore, every year, every light, every name. Since the first white boat. It goes down as far as there's been time."
    ],
    [
     "nar",
     "They hide in an ink store on the first landing, between barrels of black ink that smell like iron, and wait for the night clerks to go up to bed. Hanne puts her measuring glass flat on the floor and frowns at it."
    ],
    [
     "hanne",
     "There's a beat in the rock. Down here. Can you feel it? Twice a minute."
    ],
    [
     "me",
     "With a hiccup?"
    ],
    [
     "nar",
     "Hanne looks at the needle for a long time."
    ],
    [
     "hanne",
     "No. No hiccup. It's whole. Steady as a clock."
    ],
    [
     "nar",
     "She cleans her glasses, which are clean. {N} has learned what that means. It means she's thinking something she doesn't like yet."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Teo and Tamsin sit with their books open side by side, comparing. Teo's is battered and full of crossings-out. Tamsin's is clean and tidy and has a ribbon in it."
    ],
    [
     "teo",
     "Your sums are right. That's what I hate. I keep checking them. They're right."
    ],
    [
     "p2_tamsin",
     "They're always right, Mr Teo. That was the whole comfort of them. Every shore we wrote off, we wrote off so that ten more could stay. The sums said so. I read the sums and I slept fine."
    ],
    [
     "me",
     "Who chose which shore?"
    ],
    [
     "p2_tamsin",
     "The sums."
    ],
    [
     "me",
     "Sums don't choose. Somebody holds the pen."
    ],
    [
     "nar",
     "Tamsin is quiet. Then she turns her book round so he can see a page. A list of shores. Some ticked. A neat hand."
    ],
    [
     "p2_tamsin",
     "Yes. Somebody holds the pen. Me, sometimes. That one is mine. And that one. That's a shore called Brack. Four thousand people. I ticked it on a Tuesday and had soup for lunch."
    ],
    [
     "nar",
     "Ulla is lying on a barrel with Biscuit's head on her stomach. She doesn't open her eyes."
    ],
    [
     "p2_ulla",
     "In Kell, when the ice is thin, you don't have a vote about it. You don't ask the ice. You just don't walk there."
    ],
    [
     "me",
     "And if your whole town is on the thin bit?"
    ],
    [
     "p2_ulla",
     "Then you run, and some of you go through. And you count who's left. And you don't eat for a day, for the ones who went."
    ],
    [
     "nar",
     "She opens one eye at Tamsin."
    ],
    [
     "p2_ulla",
     "Did you not eat for a day? For Brack?"
    ],
    [
     "p2_tamsin",
     "...No, Miss Ulla. I had soup."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "After midnight, they go down."
    ],
    [
     "nar",
     "The stair is lit by lamps set into the wall, one every twenty steps. The lamps don't burn oil. They glow, steady and white, and a thin white pipe runs between them, down and down, like a vein. Teo counts the steps under his breath."
    ],
    {
     "if": "p2_count_loud",
     "then": [
      [
       "teo",
       "Ninety. Ninety-one. I know. I know. Ninety-two. Quieter. Ninety-three."
      ]
     ],
     "else": [
      [
       "teo",
       "Ninety. Ninety-one. Ninety-two."
      ]
     ]
    },
    [
     "nar",
     "At step two hundred and twelve, the pipe goes into the wall. Under it, on a stool, sits an old man."
    ],
    [
     "nar",
     "He's in Keeper white. He's very thin. His hands are flat on the pipe, and they've been there so long they're grey right up past the wrists, like old stone. His eyes are pale as milk. He isn't asleep. He's holding. Every lamp below him is lit by him."
    ],
    [
     "p2_tamsin",
     "The stair-keeper. Mabry. He's held the lights since before I was born."
    ],
    [
     "nar",
     "Mabry turns his pale eyes toward them. He doesn't say anything. He just moves his head a tiny bit. Up. Toward the dark above the landing."
    ],
    [
     "nar",
     "Something is coming down the stair."
    ],
    [
     "nar",
     "It's tall. Taller than Dad. Robes of plain grey, hanging from a frame that creaks. Where its head should be, there's a bell. A big white bell, the size of a barrel. Round the mouth of the bell, wound tight, a long strip of grey cloth, so it can't ring."
    ],
    [
     "nar",
     "It doesn't have eyes. It doesn't need them. It stops on the stair above them. The bell tips. Toward {N}."
    ],
    [
     "p2_tamsin",
     "The Quiet Warden. It hears noise. That's all it does. If it unwinds that cloth and rings, the whole Archive wakes."
    ],
    [
     "me",
     "We haven't made any noise."
    ],
    [
     "p2_tamsin",
     "You have, Mr Vey. You're very loud. You always were. You just can't hear it."
    ],
    [
     "nar",
     "The gold lines are under the island. All of them. And all of them, even here, are leaning up through the rock toward {N}. Humming. He can feel it in his teeth."
    ],
    [
     "nar",
     "The Warden's grey hand goes to the cloth on its bell. It starts to unwind it."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c162b1",
      "name": "The Quiet Warden",
      "area": "p2archive",
      "tier": 82,
      "mission": "boss",
      "style": "vault",
      "rule": "quiet",
      "noise": 28,
      "guards": [
       [
        "ledgerling",
        5
       ],
       [
        "keeper",
        2
       ]
      ],
      "boss": "a24_quietwarden",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "ledgerling",
         12
        ],
        [
         "keeper",
         3
        ]
       ],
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
      "tip": "The Warden hears everything. Every loud skill brings more guards. Fight it with motes and footwork, and break that bell before it rings."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It gets the cloth half off. The bell tips back to ring."
    ],
    [
     "nar",
     "{N} drives his hand up into the mouth of it, fist first, light and all. The bell rings once, from the inside, so hard it hurts his bones. Then it cracks. Top to bottom. A long black line, like ice on a pond."
    ],
    [
     "nar",
     "He grabs the clapper before it can swing again. He rips it out through the crack. The bell comes apart in two white halves that bounce off the stair and go spinning down the shaft."
    ],
    [
     "nar",
     "The robes fold up on nothing. Inside there's only a frame of thin iron rods, bent and twitching. Ulla stamps on the joint until it stops."
    ],
    [
     "nar",
     "Below them, the two halves of the bell hit something far down, and then nothing. No more sound. Nobody comes."
    ],
    {
     "L": "me",
     "R": "p2_keeper"
    },
    [
     "nar",
     "Mabry is still on his stool. His grey hands are still on the pipe. He's looking at {N} with his pale eyes. For a long time."
    ],
    [
     "p2_keeper",
     "Sixty-one years. On this stool. I used to have a wife. I don't remember her face now. I remember her hands."
    ],
    [
     "nar",
     "His voice is a rasp. Like a door that's been shut for a long time."
    ],
    [
     "p2_keeper",
     "Can I put it down, boy? I've never asked anyone. There's never been anyone to ask."
    ],
    [
     "nar",
     "Tamsin's hand is on {N}'s arm. Her mouth stays shut. Her eyes go to the lamps. If the lamps go dark, someone will notice. Someone will come down to see why."
    ],
    {
     "choice": [
      {
       "t": "\"Yes. Put it down.\"",
       "note": "You told Mabry the stair-keeper he could put it down after sixty-one years. The Archive stair went dark below him, and you went down by your own light.",
       "set": {
        "p2_pell_rest": 1
       },
       "steps": [
        [
         "me",
         "Yes. Put it down."
        ],
        [
         "nar",
         "Mabry takes his hands off the pipe. Slowly. Like they're stuck. The skin of his palms comes away from the white metal with a soft sound."
        ],
        [
         "nar",
         "Every lamp below them goes out at once. The stair drops away into black."
        ],
        [
         "nar",
         "Mabry holds his grey hands up in front of his face and looks at them. He turns them over."
        ],
        [
         "p2_keeper",
         "Oh. I'd forgotten. What they're for."
        ],
        [
         "nar",
         "{N} opens his own hand. A little light. Enough to see the next step. Then the next one."
        ]
       ]
      },
      {
       "t": "\"Can you hold an hour more? Then I'll come back.\"",
       "note": "You asked Mabry the stair-keeper to hold for one more hour, so the lamps wouldn't go out and give you away. He said yes. He said an hour was nothing.",
       "set": {
        "p2_pell_hold": 1
       },
       "steps": [
        [
         "me",
         "Can you hold one more hour? Just one. Then I'll come back up, and you can stop. I swear."
        ],
        [
         "nar",
         "Mabry's face doesn't change. He nods."
        ],
        [
         "p2_keeper",
         "An hour. What's an hour, after sixty-one years. Go on, boy."
        ],
        [
         "nar",
         "His hands stay on the pipe. The lamps stay lit. {N} goes down past him, step after step, and he doesn't look back, because if he looks back he'll stop."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "The Archive is a hole full of books, going down for ever. Dad swore on Mom he'd tell me everything at the bottom."
    ],
    [
     "log",
     "A Warden with a bell for a head heard me coming. I broke its bell in half. An old man called Mabry has been holding the stair lights for sixty-one years."
    ],
    {
     "gain": {
      "gold": 4480,
      "xp": 15440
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
     "The stair ends at the bottom of the shaft, on a round white floor, far below the sea."
    ],
    [
     "nar",
     "There are seven doors. Tall ones, all in a ring, all the same. Each one has a name cut over it in old letters."
    ],
    [
     "nar",
     "SALTMERE. THE FIRST FLOOD. KELL. HUSH. Two more that {N} can't read, because the words are older than his alphabet."
    ],
    [
     "nar",
     "Except the seventh door's name isn't cut in stone."
    ],
    [
     "nar",
     "It's written in chalk. White chalk. Fresh enough that the dust is still lying on the floor underneath it."
    ],
    [
     "nar",
     "VEY."
    ]
   ]
  },
  {
   "id": "c163",
   "act": 24,
   "req": 100,
   "title": "Vault: Saltmere",
   "blurb": "Two hundred years of a drowned town, kept on shelves, balanced to the penny. Nobody has opened the door in a very long time.",
   "steps": [
    {
     "title": "Vault: Saltmere"
    },
    {
     "bg": "p2archive"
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
     "{N} goes straight to the chalk door. Of course he does."
    ],
    [
     "nar",
     "There's no handle. No lock. No keyhole. Just smooth white wood, and his name on it in chalk. He puts his palm flat on it and pushes. It's like pushing a cliff."
    ],
    [
     "p2_tamsin",
     "It won't open for you. Not yet."
    ],
    [
     "me",
     "Then how?"
    ],
    [
     "p2_tamsin",
     "The clerks who built this place were very tidy people. Each vault keeps the key to the next one. In its last book, on its last shelf. You go in order. You read in order. Everything on Tithe is done in order."
    ],
    [
     "me",
     "That's mad."
    ],
    [
     "p2_tamsin",
     "That's filing, Mr Vey."
    ],
    [
     "nar",
     "Only one door in the ring is open a crack. There's a line of dark under it, and a smell coming out. Salt. Old wet stone. Like the bottom of the harbour steps at home."
    ],
    [
     "nar",
     "SALTMERE."
    ],
    {
     "if": "p2_pell_hold",
     "then": [
      [
       "nar",
       "{N} looks back up the shaft. Far above, the lamps are still burning. Mabry's lamps. Every one of them lit by an old man's grey hands."
      ],
      [
       "me",
       "How long have we been down here, Teo?"
      ],
      [
       "teo",
       "Nineteen minutes."
      ],
      [
       "nar",
       "Forty-one left. He pushes the Saltmere door open."
      ]
     ],
     "else": [
      [
       "nar",
       "{N} looks back up the shaft. Above them, the stair is black. Somewhere up there, an old man is sitting on a stool, looking at his hands. {N} pushes the Saltmere door open."
      ]
     ]
    },
    {
     "bg": "p2archive"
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
     "It's a long, low room, like a cellar. Shelves on both sides, floor to ceiling, and every shelf full. The books are fat and grey with salt. Their spines are written in brown ink. Each one is a year."
    ],
    [
     "nar",
     "Teo goes along the shelf with his finger, not touching. His lips move."
    ],
    [
     "teo",
     "There's two hundred years here. More. Every year Saltmere ever paid. There's even a book for the fish."
    ],
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "What did they pay in fish?"
    ],
    [
     "nar",
     "Teo tips his head to read the spine without touching it."
    ],
    [
     "teo",
     "Herring. Four thousand barrels. One year."
    ],
    [
     "a3_pim",
     "Four thousand barrels. And they still got written off. I'd have been very upset. I'd have wanted my herring back."
    ],
    [
     "nar",
     "Ulla snorts. It's the first laugh anyone's had since the Breach Wall. It sounds very loud in the low room. Everybody freezes, and listens to the shaft. Nothing comes. Pim mouths sorry at the ceiling."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "In the middle of the room there's a reading desk, with a lamp on it, and a chair. The chair is covered in dust as thick as a blanket. Nobody has sat in it for a very, very long time."
    ],
    [
     "nar",
     "Then the shelves rustle."
    ],
    [
     "nar",
     "Not the books. Something between them. Paper things, folded up flat and slid in among the pages, like bookmarks. They unfold. They step out. Long and thin, with blot-eyes, made of salt-stained paper. Saltmere's own pages, cut and folded into guards."
    ],
    [
     "p2_tamsin",
     "Careful. Those shelves are all that's left of Saltmere. Every name. If they come down, nobody will ever read them again."
    ],
    [
     "me",
     "Then I won't knock them down."
    ],
    [
     "p2_tamsin",
     "The guards won't mind if you do. They'd rather it all went. Less to look after."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c163b1",
      "name": "Saltmere's Shelves",
      "area": "p2archive",
      "tier": 82,
      "mission": "clear",
      "style": "vault",
      "rule": "books",
      "shelves": 8,
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "ledgerling",
         16
        ],
        [
         "keeper",
         2
        ]
       ],
       [
        [
         "ledgerling",
         18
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
        ]
       ]
      ],
      "tip": "The shelves hold every name Saltmere ever had. Don't break them. Pull the paper guards away from the shelves before you hit hard."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "He pulls them off the shelves one by one, by their thin paper wrists, and drags them into the middle of the floor before he does anything else. Then he burns them. They go up fast, curling black from the edges in, and fall into the dust as flakes."
    ],
    [
     "nar",
     "The Keepers with them are old and slow. One of them reaches for Ulla with grey hands to hold her still. {N} breaks his arm and then his neck, and he folds over the reading desk and stays there."
    ],
    [
     "nar",
     "Not one book is on the floor. Teo checks. He counts the shelves, then counts them again."
    ],
    [
     "teo",
     "All there. All of Saltmere. Still there."
    ],
    [
     "nar",
     "Ulla blows a flake of ash off the nearest spine, very gently, like it's a sleeping animal."
    ],
    [
     "p2_ulla",
     "In Kell we don't write anything down. We sing it. If you forget a verse, somebody else knows it."
    ],
    [
     "me",
     "What if everybody forgets?"
    ],
    [
     "p2_ulla",
     "Then it didn't happen. That's why you sing loud. Not like here. Here they whisper everything, and write it, and lock it in a hole."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "They read."
    ],
    [
     "nar",
     "It takes a while to understand. It's not like a story book. It's columns. Saltmere owes this much. Saltmere paid this much. Every year. Two hundred years of rows, neat as fence posts. Paid. Paid. Paid."
    ],
    [
     "nar",
     "Then, near the end: Short."
    ],
    [
     "nar",
     "Short. Short. Short."
    ],
    [
     "teo",
     "They stopped giving. Like Hester said. Six years running, they gave less and less. The sums are right. I've checked them. Every one."
    ],
    [
     "nar",
     "The last book is thin. Only a few pages are used. On the last page, there's a line in red."
    ],
    [
     "nar",
     "SALTMERE. WRITTEN OFF."
    ],
    [
     "nar",
     "And under it, in brown ink:"
    ],
    [
     "nar",
     "KEEPER COLLECTED: M. VEY. AGE FIFTEEN."
    ],
    [
     "nar",
     "{N} reads it out loud without meaning to."
    ],
    [
     "me",
     "Maud."
    ],
    [
     "nar",
     "She was fifteen. One year younger than Pia. One year younger than {N} was when he got measured. He'd always seen her as old, somehow. White robes, pale eyes, gentle and certain. She was fifteen when they put her on a white boat."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "me",
     "She held a wave over Hush. With her bare hands. Till she went to dust. She was fifteen when you took her."
    ],
    [
     "p2_tamsin",
     "Not me. That was two hundred years before I was born."
    ],
    [
     "me",
     "You. The same pen. The same ink. You said so. Somebody holds it."
    ],
    [
     "nar",
     "Tamsin looks at the line in brown ink for a long time. Her raw hands are folded in front of her, the way a clerk stands at a desk. She unfolds them."
    ],
    [
     "p2_tamsin",
     "...Yes. The same pen. Unfortunately, I've been holding it."
    ],
    [
     "nar",
     "Hanne has her glass flat on the reading desk again. She doesn't look up. But {N} can see she's been listening to every word."
    ],
    [
     "hanne",
     "It's still beating. Twice a minute. Whole. Not like ours."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "There's another book on the same shelf. Newer. Thinner. A clean green spine. It's the only green book in the room."
    ],
    [
     "p2_tamsin",
     "That's the Saltgate. Your city took on Saltmere's debt, when you put the dead in your wall. So your book lives here. With its mother."
    ],
    [
     "nar",
     "{N} opens it. It's short. Most of it is in Tamsin's own tidy hand. The invoice. The Audit. Trial One, lost. Trial Two, passed. The Sum, passed."
    ],
    [
     "nar",
     "Then the last line on the last page. In new ink. So fresh it shines."
    ],
    [
     "nar",
     "KEEPER (SALTGATE): P. VEY. COLLECTION: LOST."
    ],
    [
     "nar",
     "{N} looks at it."
    ],
    [
     "nar",
     "Nobody in the room moves. Ulla has her hand round Biscuit's muzzle. Dad is very still by the door. Tamsin's face has gone white."
    ],
    [
     "me",
     "That's not your writing."
    ],
    [
     "p2_tamsin",
     "No. It's the Comptroller's. She writes every loss herself. Every one. In her own hand. She has done it for seventy years. Nobody else is allowed."
    ],
    [
     "nar",
     "{N} doesn't tear the page. He thought, on the stair, that he would. He doesn't. He just stands there, with the book open on his hands. Lost. Like Pia was a parcel. Like she fell off a cart somewhere between the harbour and here."
    ],
    {
     "choice": [
      {
       "t": "Write the true count beside it.",
       "note": "In the Saltgate's book on Tithe, next to \"Collection: lost\", you wrote what Pia did, in your own hand. Teo said it was the true count.",
       "set": {
        "p2_ledger_wrote": 1
       },
       "steps": [
        [
         "nar",
         "He takes Teo's pencil. Nobody stops him. He writes in the margin, small, next to the shiny new ink. His writing is terrible. He doesn't care."
        ],
        [
         "nar",
         "Held the sea at Canal Street. Alone. Long enough for the whole street to get out. Every one of them. Not lost. Spent. On purpose. Her choice."
        ],
        [
         "nar",
         "Teo reads it over his shoulder. He doesn't say anything for a while."
        ],
        [
         "teo",
         "That's the true count. That's what should be in the column."
        ],
        [
         "nar",
         "{N} shuts the book and puts it back on the shelf, in its place, with its mother."
        ]
       ]
      },
      {
       "t": "Leave her line alone.",
       "note": "You left Pia's line in the Saltgate's book exactly as the Comptroller wrote it. You didn't want anything of yours on that page.",
       "set": {
        "p2_ledger_left": 1
       },
       "steps": [
        [
         "nar",
         "He shuts the book. He doesn't write anything. He doesn't want his hand on that page. Not next to theirs."
        ],
        [
         "me",
         "She wasn't lost. I know where she is. I was there."
        ],
        [
         "nar",
         "He puts it back on the shelf, carefully, in its place. Teo writes something in his own book instead. Short. {N} doesn't ask what."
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
     "Dad is at the end of the room, by the last shelf. He's found something else in the green book's box. A loose page, folded, tucked in at the back. He reads it and goes grey round the mouth. Then he folds it up very small and puts it back exactly where it was."
    ],
    [
     "nar",
     "{N} doesn't see. Teo does. Teo looks at Dad, and Dad looks back, and something passes between them, and Teo turns away."
    ],
    [
     "log",
     "The Saltmere vault. Every year that town ever paid, in salt-stained books. Six years short, then written off. Keeper collected: M. Vey. Age fifteen."
    ],
    [
     "log",
     "The Saltgate's book lives next to it. The last line is in the Comptroller's hand. P. Vey. Collection: lost. I didn't tear it."
    ],
    {
     "gain": {
      "gold": 4520,
      "xp": 15560
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo is still reading. He's gone back to Saltmere's thin last book. There's a page in it they skipped. Before the red line. Before the flood."
    ],
    [
     "teo",
     "{N}. Look at this one."
    ],
    [
     "nar",
     "It's a list. Names, two columns, very small. At the top, a heading. SHORE TO BE LOST. NAMES."
    ],
    [
     "nar",
     "Not lost with the shore. To be lost. A list made ahead of time, the way you'd list what to pack."
    ],
    [
     "nar",
     "Halfway down the second column there's a name with a neat tick beside it."
    ],
    [
     "nar",
     "H. VEY. LAUNDRESS."
    ],
    [
     "nar",
     "And at the bottom of the page, a date."
    ],
    [
     "teo",
     "That's a month. That's a whole month before the water came."
    ]
   ]
  },
  {
   "id": "c164",
   "act": 24,
   "req": 100,
   "title": "Vault: The First Flood",
   "blurb": "The oldest door on Tithe. Behind it is the reason nobody here ever asks anybody anything.",
   "steps": [
    {
     "title": "Vault: The First Flood"
    },
    {
     "bg": "p2archive"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "{N} reads Hester's name four times. H. Vey. Laundress. The tick next to it is small and neat. Someone did it without thinking, the way you tick off eggs."
    ],
    [
     "nar",
     "Hester folded sheets in the wall for two hundred years. She told {N} her sister was taken. She never knew she was on a list too."
    ],
    [
     "me",
     "She was meant to drown."
    ],
    [
     "teo",
     "They all were. Every name on this page. It's not a list of the dead. It's a list of who they'd stop counting."
    ],
    [
     "nar",
     "Inside the back cover of the thin book there's a small brass plate, set into the leather. It has a shape stamped into it. The same shape as a hole in the next door round the ring."
    ],
    [
     "nar",
     "THE FIRST FLOOD."
    ],
    {
     "if": "p2_pell_hold",
     "then": [
      [
       "teo",
       "Fifty-two minutes."
      ],
      [
       "me",
       "I know."
      ]
     ]
    },
    [
     "nar",
     "The plate fits. The door swings in without a sound."
    ],
    {
     "bg": "p2archive"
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
     "It isn't a room of shelves. It's a cave."
    ],
    [
     "nar",
     "The walls are rough rock, not white stone. The books here are black with age, and some of them aren't books at all. Clay tablets. Slabs of slate, scratched with lines. Rolls of something like skin. And on the far wall, painted right onto the rock, there's a map."
    ],
    [
     "nar",
     "It's the world. {N} can tell, sort of. There's the Saltgate's bay. There's the long coast down to Calder. But the land is wrong. It's too big. There's land where there's sea. Whole countries of it, green and brown, with towns marked on them as little gold dots. Hundreds of gold dots."
    ],
    [
     "me",
     "Where did all that go?"
    ],
    [
     "p2_tamsin",
     "Under. All of it."
    ],
    [
     "nar",
     "Over the door, on the inside, there are words cut into the rock in big old letters. Tamsin reads them out without looking. She doesn't need to look."
    ],
    [
     "p2_tamsin",
     "We will not let it bloom. We will cut it back each year. We will count every light. And we will not ask again."
    ],
    [
     "me",
     "You know it by heart."
    ],
    [
     "p2_tamsin",
     "Every clerk does. It's the first thing they teach us, at eight years old. We copy it a thousand times. I can do it in my sleep. I've done it in my sleep."
    ],
    [
     "me",
     "Ask again. Again. They asked before?"
    ],
    [
     "nar",
     "Tamsin doesn't answer. Lio is already at the slates, with his notebook out and his nose almost touching the scratches."
    ],
    {
     "L": "me",
     "R": "a8_lio"
    },
    [
     "a8_lio",
     "It's like the lamp-code. The old one. The very old one. Give me a bit."
    ],
    [
     "nar",
     "It takes him most of an hour. Tamsin helps with the words she knows. Hanne holds the lamp. And slowly, slate by slate, the story comes out. Lio reads it in his flat lamp-reader's voice, one piece at a time."
    ],
    [
     "a8_lio",
     "Before. There were people who sold light. In jars. A company. Rich. Very rich."
    ],
    [
     "a8_lio",
     "The Root started to bud. The first time. The sellers saw what it meant. If it bloomed, light would pour out of the sea. More than anybody could ever use. Light for everyone. For ever."
    ],
    [
     "a8_lio",
     "But the shores were afraid. So the sellers went to every shore. And they asked. Shall we let it bloom? Light for all of you. Nobody poor, ever again."
    ],
    [
     "nar",
     "Lio stops. He looks up."
    ],
    [
     "a8_lio",
     "Every shore said yes. Every single one. It says it here. They were all asked, and they all said yes."
    ],
    [
     "nar",
     "Nobody in the cave says anything. The map on the wall, with all its gold dots, looks down at them."
    ],
    [
     "a8_lio",
     "It bloomed. And the sea came up with it. And that's the map."
    ],
    [
     "p2_tamsin",
     "The ones who lived were a few clerks on a rock. This rock. They wrote the Oath. Never let it bloom. Count everything. Never ask again. Because asking is how the world drowned."
    ],
    [
     "nar",
     "She says it quietly. Not like she's winning. Like it's something heavy she's carried a long way and has finally put down in front of him."
    ],
    [
     "p2_tamsin",
     "You see now, Mr Vey. Why we don't ask. We did. Once. Everybody said yes."
    ],
    [
     "nar",
     "{N} has nothing. He stands in front of the drowned map and he has nothing at all. Ask. That's all he's got. That's all he's ever had. And here it is, scratched on a slate. They asked. Everyone said yes. Everyone drowned."
    ],
    {
     "L": "me",
     "R": "teo"
    },
    [
     "nar",
     "Teo is not looking at the map. Teo is at the back of the cave, kneeling at a stone box. Inside it is one book. Leather, cracked, very thick. The sellers' own book. Their accounts."
    ],
    [
     "teo",
     "Lio. Read me the tops of the columns. Just the tops."
    ],
    [
     "nar",
     "Lio comes over. He reads. Then he reads again, slower."
    ],
    [
     "a8_lio",
     "There's two. Two columns for everything. This one says shown. This one says kept."
    ],
    [
     "nar",
     "Teo runs his finger down. He's not reading words. He's reading numbers. He's always been able to read numbers faster than words."
    ],
    [
     "teo",
     "Shown. The sea goes up a hand. A little flooding on the low coasts. Worth it, for all that light. That's what they told the shores."
    ],
    [
     "teo",
     "Kept. The sea goes up a hundred hands. Everything under. They knew. They knew the whole time. They had the true sum, and they kept it in a box, and they showed everyone the nice one."
    ],
    [
     "nar",
     "The cave goes very quiet."
    ],
    [
     "nar",
     "Then something above them, in the dark of the ceiling, rustles."
    ],
    [
     "nar",
     "It drops out of a crack in the rock. Long. Far too long. A body of pages, thousands of them, the oldest in the Archive, all stuck together into one great white worm. Brass plates for a spine. Torn holes for a mouth. Wings of loose paper along its back, like a moth's."
    ],
    [
     "nar",
     "It's been eating the vault. That's why the oldest books have holes. And it wants the one in Teo's hands."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c164b1",
      "name": "The Book-Wyrm",
      "area": "p2archive",
      "tier": 83,
      "mission": "boss",
      "style": "vault",
      "rule": "books",
      "shelves": 8,
      "boss": "a24_bookwyrm",
      "ally": "p2_ulla",
      "protect": "teo",
      "waves": [
       [
        [
         "ledgerling",
         14
        ],
        [
         "keeper",
         2
        ]
       ],
       [
        [
         "ledgerling",
         16
        ],
        [
         "keeper",
         3
        ]
       ]
      ],
      "tip": "The oldest pages in the world made a worm, and it wants the book Teo is holding. Keep it off him, and don't smash the last shelves of the world before the flood."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It comes at Teo three times. Three times {N} is in the way."
    ],
    [
     "nar",
     "The fourth time, he gets his hands into its mouth and pulls. It tears. Pages rip away in great strips, all down its body, and its brass spine plates crack and spring loose, one after another. He burns what's left of its head until it's just black flakes, falling like snow over the map."
    ],
    [
     "nar",
     "The rest of it comes apart on the floor. Thousands of old pages, loose, and nothing holding them together any more."
    ],
    [
     "nar",
     "Teo hasn't let go of the book. He's holding it against his chest with both arms, like a baby."
    ],
    [
     "teo",
     "Asking didn't drown the world."
    ],
    [
     "nar",
     "He looks up at {N}. His face is fierce."
    ],
    [
     "teo",
     "Lying did. They asked, and they never counted out loud. They counted in secret, and showed everyone a different sum. People said yes to the wrong number."
    ],
    [
     "nar",
     "{N} feels something come loose in his chest. Like a knot he's been carrying since Hush."
    ],
    [
     "me",
     "Ask, and then count. Out loud. Both."
    ],
    [
     "teo",
     "Both. They did half. Your lot does the other half. Nobody's ever done both."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "p2_tamsin",
     "That's not in the Oath."
    ],
    [
     "me",
     "No. You only ever copied the top half."
    ],
    [
     "nar",
     "Tamsin sits down on a slab of slate. She takes the book from Teo, very carefully, and looks at the two columns. Shown. Kept. She looks for a long time. Her lips move, the way they do when she's checking a sum."
    ],
    {
     "choice": [
      {
       "t": "Take the sellers' book with you.",
       "note": "You took the sellers' own account book out of the First Flood vault: two columns, shown and kept. Proof, in their own hand. It's a theft, by Tithe's law.",
       "set": {
        "p2_founders_took": 1
       },
       "steps": [
        [
         "me",
         "We're taking it."
        ],
        [
         "p2_tamsin",
         "That's theft, Mr Vey. Of the oldest book in the Archive."
        ],
        [
         "me",
         "They stole the sea. I'm borrowing a book."
        ],
        [
         "nar",
         "Teo wraps it in his coat. He holds it like it's the last egg in the world."
        ]
       ]
      },
      {
       "t": "Copy the columns out, and leave it here.",
       "note": "You had Teo copy the two columns, shown and kept, out of the sellers' book, and left the book where it was. An honest count of a dishonest count.",
       "set": {
        "p2_founders_copied": 1
       },
       "steps": [
        [
         "me",
         "Copy it. Every line. Then leave it."
        ],
        [
         "teo",
         "That'll take an hour."
        ],
        [
         "me",
         "Then it takes an hour. If we steal it, it's their word against a thief's. If we copy it, it's still here. Anyone can come and check."
        ],
        [
         "nar",
         "Teo copies. Every line, both columns. Lio checks each one. It takes an hour and ten minutes. Teo's hand cramps. He keeps going."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "The First Flood. The founders sold light, and asked every shore to let the Root bloom. Every shore said yes. The world drowned."
    ],
    [
     "log",
     "Teo found their real book. Two columns: what they showed, and what they kept. They asked, but they lied about the count. Ask, and then count. Out loud. Both."
    ],
    {
     "gain": {
      "gold": 4560,
      "xp": 15680
     }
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
     "Lio has gone back to the slates. There's a last one, near the door. Not scratched. Written. In ink, on a slab of slate painted white, a list that goes down and down. Each line a date, and a word."
    ],
    [
     "a8_lio",
     "It's every Flower. Every one since the first. They pruned it every year, and it came anyway. Every few hundred years. Later each time. But it always came."
    ],
    [
     "nar",
     "He goes down the list with his pencil. Hanne reads it over his shoulder and her face goes slowly still."
    ],
    [
     "hanne",
     "Pruning doesn't stop it. It only makes it late."
    ],
    [
     "nar",
     "The last line on the slate is newer than all the others. Fresh black ink, on fresh white paint."
    ],
    [
     "nar",
     "NEXT FLOWER: BROUGHT FORWARD. CAUSE: DOOR (SALTGATE)."
    ]
   ]
  },
  {
   "id": "c165",
   "act": 24,
   "req": 100,
   "title": "Vault: Ren",
   "blurb": "The last door has a name on it in chalk. Dad swore on Mom. Now he has to pay.",
   "steps": [
    {
     "title": "Vault: Ren"
    },
    {
     "bg": "p2archive"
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
     "Under the last slate there's a brass plate, the same as before. Lio prises it up with his pencil. It fits the chalk door."
    ],
    {
     "if": "p2_pell_hold",
     "then": [
      [
       "nar",
       "Before {N} uses it, he turns and looks up the shaft. Far above, the lamps are still lit. Every one."
      ],
      [
       "me",
       "Teo. How long?"
      ],
      [
       "teo",
       "Two hours. And a bit."
      ],
      [
       "nar",
       "{N}'s stomach drops through the floor. An hour. He said an hour. He swore."
      ],
      [
       "p2_tamsin",
       "It's four hundred steps up, Mr Vey. The day clerks come down at six. If you go up now, you won't come back down."
      ],
      [
       "nar",
       "The lamps burn on, far above. Steady. Patient. An old man's hands on a pipe."
      ],
      [
       "me",
       "After. I'll go after. Five minutes."
      ],
      [
       "nar",
       "He hates how easy it is to say."
      ]
     ]
    },
    [
     "nar",
     "The chalk door opens."
    ],
    {
     "bg": "p2archive"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It isn't a vault. It's a cupboard. A tiny white room, no bigger than the pantry at home, with one shelf. On the shelf there's one box. Plain wood. Not even a lock."
    ],
    [
     "nar",
     "Inside the box there are two things."
    ],
    [
     "nar",
     "The first is a small glass case lined with grey velvet. There's a hollow pressed into the velvet, long and thin, like the shape of a splinter. The hollow is empty. A label on the lid, in old brown ink: SLIVER. SALTGATE POST. TO BE RETURNED."
    ],
    [
     "nar",
     "The second is a page."
    ],
    [
     "nar",
     "{N} picks it up. It's heavier than paper should be. At the top, in big neat letters:"
    ],
    [
     "nar",
     "VEY, R. SALTGATE. DOOR. BORN OF A STOLEN SLIVER. DO NOT ALLOW."
    ],
    [
     "nar",
     "Under that, lines in different hands, different inks, going down the page like steps."
    ],
    [
     "nar",
     "Tithe-Post, Saltgate wall: sliver missing. Taken by lamp-man, A. Vey."
    ],
    [
     "nar",
     "Sliver traced: inside the child. Cannot be recovered without the child."
    ],
    [
     "nar",
     "Collection deferred until the child is measured, as the rule says."
    ],
    [
     "nar",
     "Measured at sixteen. E-minus. Not a Door. File closed."
    ],
    [
     "nar",
     "{N} makes a noise. It's a laugh. It comes out of him all wrong, half a sob. E-minus. The worst rank there is. The day it happened he cried in the laundry. It saved his life, and he didn't even know."
    ],
    [
     "nar",
     "Under that, one more line. Newer. Two years old, maybe."
    ],
    [
     "nar",
     "Reopened."
    ],
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "Hanne has her glass on the floor of the cupboard. Her face is strange."
    ],
    [
     "hanne",
     "Eleven years I've watched it. The thread out of the crack in our harbour wall. Twice a minute. With a hiccup on the second beat."
    ],
    [
     "nar",
     "She looks up. She's looking at Dad."
    ],
    [
     "hanne",
     "Down here, the beat is whole. Ours has a hiccup. A gap. A piece missing out of the beat. Like a tooth out of a smile. Something came out of that stone."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "a8_aran",
     "Me. I took it."
    ],
    [
     "nar",
     "Dad lowers himself down onto the floor of the cupboard, slowly, the way he does now, with his bad leg out straight. He puts his cane across his knees. He doesn't look at anyone but {N}."
    ],
    [
     "a8_aran",
     "The winter you were born, the low stretch of the wall kept losing its lamp. Every night. I'd light it, and an hour later it was dark. So one night I took the lamp-bed apart to see why. There was a loose stone. And behind it, deep in, there was a white post. Like a tooth in the wall. Humming. All the light from that bit of wall was running into it."
    ],
    [
     "a8_aran",
     "And sticking out of the side of it, there was a sliver. Like a splinter of glass. With a sun in it."
    ],
    [
     "a8_aran",
     "We had no coal. Your mother was cold all the time. I thought, it's a crack in the stone, leaking. Nobody will miss one splinter. I'll sell it. I'll buy coal."
    ],
    [
     "a8_aran",
     "I couldn't sell it. I couldn't even show it to anyone. It was too beautiful. It frightened me. I put it on the shelf over your cot. And one morning you reached up and grabbed it, and laughed. And it went into your hand. Like water into sand. Gone."
    ],
    [
     "nar",
     "{N} looks down at his own hand. The burns on the back. The little light under the skin, always there, always leaning."
    ],
    [
     "a8_aran",
     "When you were four, a woman came to the Row at night. Grey cloak. White weight. She stood over your bed and held it out, and it swung right down to you, and she wrote it in her book. Then she said, Unfortunately, a child can't be collected until he's measured. We'll come back."
    ],
    [
     "a8_aran",
     "I knew they'd come back. So I rowed out. Toward the lights on the far wall. I thought that's where she'd come from. I was going to give it back. Me. My light, my years, whatever they wanted, for the bit I took. A lamp-man for a splinter."
    ],
    [
     "nar",
     "He laughs. It's not a happy sound."
    ],
    [
     "a8_aran",
     "I never got there. Calder caught me first. Fourteen years weighed iron. And while I was gone, you got measured E-minus, and they shut the book. The best day of my life. And I was four hundred miles away hauling chain, and I didn't even know."
    ],
    [
     "nar",
     "Nobody in the little room speaks."
    ],
    [
     "me",
     "Pia. Did they come for Pia because of me? Because of this?"
    ],
    [
     "nar",
     "Dad opens his mouth. Nothing comes out. It's Tamsin who answers. She answers the way she always does. Exact."
    ],
    [
     "p2_tamsin",
     "Your sister's paper said Keeper. On its own. That was hers, not yours. We would have found her anyway. Unfortunately, Mr Vey, we found her sooner. Because we were already looking at your house."
    ],
    [
     "nar",
     "It's the worst thing anyone has ever said to him. It's also true. He can tell it's true. That's the worst part."
    ],
    {
     "choice": [
      {
       "t": "\"I forgive you, Dad.\"",
       "note": "In the vault with your name on the door, Dad told you all of it: the sliver, the woman with the weight, the boat. You forgave him, there on the floor.",
       "set": {
        "p2_dad_forgiven": 1
       },
       "steps": [
        [
         "nar",
         "{N} kneels down in front of him. He takes Dad's hand off the cane and holds it. Both hands."
        ],
        [
         "me",
         "You were cold. Mom was cold. You took a splinter out of a wall. Then you spent fourteen years trying to give it back. I forgive you, Dad."
        ],
        [
         "nar",
         "Dad's face crumples. Just for a second. Then he puts his forehead against {N}'s, the way he did when {N} was small and couldn't sleep."
        ],
        [
         "a8_aran",
         "I still owe it, son. I never gave it back."
        ]
       ]
      },
      {
       "t": "\"Not yet. I need time.\"",
       "note": "In the vault with your name on the door, Dad told you all of it. You told him the truth: you can't forgive him yet. He said that was fair. He said he'd wait.",
       "set": {
        "p2_dad_notyet": 1
       },
       "steps": [
        [
         "me",
         "I can't. Not yet. I'm sorry. I need time."
        ],
        [
         "nar",
         "Dad nods. Slowly. Like he expected it. Like he's been expecting it for eighteen years."
        ],
        [
         "a8_aran",
         "That's fair. That's more than fair. I've had eighteen years to get used to it. You've had five minutes. Take as long as you want, son. I'll wait."
        ],
        [
         "a8_aran",
         "I'm good at waiting. Ask Iron Row."
        ]
       ]
      }
     ]
    },
    {
     "L": "me",
     "R": "me"
    },
    [
     "nar",
     "The page in {N}'s hand moves."
    ],
    [
     "nar",
     "It's not the draught. It lifts out of his fingers on its own, and hangs in the air, and unfolds. Bigger than a page can be. Ink runs off the letters and down the paper like rain down a window, and the paper bends, and stands up, and takes a shape."
    ],
    [
     "nar",
     "It's him."
    ],
    [
     "nar",
     "White as paper, with lines of brown ink for hair and eyes like two blots. His height. His hands. His shoulders, a little hunched, the way Mom says he stands when he's tired. But it's wrong. It's him as the page wrote him. A Door. And nothing else."
    ],
    [
     "nar",
     "It opens its hands. And under the island, every gold line in the sea roars up toward it at once."
    ],
    {
     "panel": [
      {
       "bg": "p2archive",
       "who": "me",
       "side": "l",
       "cam": "in",
       "grade": "cold",
       "cap": "VEY, R. DOOR. DO NOT ALLOW. The page stands up out of his hands."
      },
      {
       "bg": "p2archive",
       "who": "me",
       "side": "r",
       "cam": "up",
       "grade": "night",
       "fx": "sparks",
       "cap": "It's him. As they wrote him. It only knows how to open."
      },
      {
       "bg": "p2archive",
       "who": "a8_aran",
       "side": "l",
       "cam": "shake",
       "grade": "cold",
       "cap": "Dad, on the floor of the cupboard, with his cane across his knees. Watching his son fight what he made."
      }
     ]
    },
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c165b1",
      "name": "Your Page",
      "area": "p2archive",
      "tier": 83,
      "mission": "duel",
      "style": "vault",
      "rule": "page",
      "boss": "a24_page",
      "tip": "It's you, as the Ledger wrote you. Every skill you use, it answers where you stood. Cast, then move. Don't stand still and open."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It's fast. It's as fast as he is. Everything he throws, it throws back, from the place he threw it."
    ],
    [
     "nar",
     "It only does one thing, though. It opens. Again and again. That's all the page says it is."
    ],
    [
     "nar",
     "So {N} does the thing the page doesn't know about. He gets inside its reach, and puts his hand flat on its paper chest. Not gripping. And he holds."
    ],
    [
     "teo",
     "One. Two. Three. Four."
    ],
    [
     "nar",
     "It doesn't understand. It pushes, and he breathes out, and doesn't push back."
    ],
    [
     "teo",
     "Five. Six."
    ],
    [
     "nar",
     "A crack runs out from under his hand. Across its chest. Up its neck."
    ],
    [
     "teo",
     "Seven."
    ],
    [
     "nar",
     "It shatters. Like a pane of glass and a stack of paper at the same time. A thousand white flakes burst out across the little room, sharp as knives, and hang in the air, and fall. They cover the floor and Dad's knees and the empty glass case. Then they're nothing. Just scraps. No ink left on any of them."
    ],
    [
     "teo",
     "Seven. That's seven."
    ],
    [
     "log",
     "The vault with my name on it. VEY, R. DOOR. BORN OF A STOLEN SLIVER. DO NOT ALLOW. My E-minus saved my life."
    ],
    [
     "log",
     "Dad took the sliver from a white post in our wall the winter I was born. It went into my hand. Later he rowed out to give it back, and never got there. My page stood up and fought me. I held it until it broke. Seven seconds."
    ],
    {
     "gain": {
      "gold": 4600,
      "xp": 15800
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
     "Tamsin is looking past him. Out of the little door. Up the shaft."
    ],
    [
     "nar",
     "{N} turns."
    ],
    [
     "nar",
     "There are little glass lamps set over every door on every landing. {N} never noticed them. They were dark. They aren't now. All the way up the Archive, one after another, from the top down, like a slow wave, they're coming on. Red."
    ],
    [
     "nar",
     "There's no bell. No shout. No sound at all."
    ],
    [
     "p2_tamsin",
     "The alarm. On Tithe, it doesn't make noise."
    ],
    [
     "nar",
     "The red comes down the shaft toward them, landing by landing, in perfect silence."
    ]
   ]
  },
  {
   "id": "c166",
   "act": 24,
   "req": 100,
   "title": "Caught",
   "blurb": "Four hundred steps up, a red light over every door, and something very big with a lance coming down to meet you.",
   "steps": [
    {
     "title": "Caught"
    },
    {
     "bg": "p2archive"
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
     "The red lights come down the shaft, landing by landing. Somewhere far above, doors are opening. Soft footsteps. Lots of them."
    ],
    [
     "p2_tamsin",
     "Rule three. Nobody runs on Tithe."
    ],
    [
     "me",
     "I know."
    ],
    [
     "p2_tamsin",
     "I'm lifting it. Run, please."
    ],
    [
     "nar",
     "They run."
    ],
    [
     "nar",
     "Up the white stair, round and round the shaft, Dad's cane clacking on every step. {N} takes one of Dad's arms and Pim takes the other, and they half carry him, and he swears at both of them the whole way in a whisper."
    ],
    [
     "nar",
     "Teo has the sellers' book, or his copy of it, shoved down the front of his shirt. Hanne has her glass. Lio has his notebook in his teeth. Ulla has Biscuit, who thinks this is the best game anyone has ever played."
    ],
    [
     "nar",
     "At the third landing up, the guards come down to meet them."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c166b1",
      "name": "The Red Stair",
      "area": "p2archive",
      "tier": 84,
      "mission": "escape",
      "time": 45,
      "style": "vault",
      "rule": "quiet",
      "noise": 25,
      "guards": [
       [
        "keeper",
        3
       ],
       [
        "ledgerling",
        4
       ]
      ],
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "ledgerling",
         16
        ],
        [
         "keeper",
         3
        ]
       ],
       [
        [
         "keeper",
         5
        ],
        [
         "ledgerling",
         12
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
       ]
      ],
      "tip": "The alarm on Tithe is silent. Keep it that way. Fight your way up the stair without making a noise, or every guard in the Archive comes at once."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The paper guards go over the edge of the stair in pieces. The Keepers try to hold the crew still, one by one, with their grey hands up. {N} doesn't let them get that far. One goes down the shaft. One goes face first into the white wall and doesn't get up off the step. The rest are torn paper on the stairs, being trodden on."
    ],
    [
     "nar",
     "They keep climbing."
    ],
    {
     "if": "p2_pell_hold",
     "then": [
      {
       "L": "me",
       "R": "p2_keeper"
      },
      [
       "nar",
       "At step two hundred and twelve, the lamps are still lit."
      ],
      [
       "nar",
       "Mabry is on his stool. His hands are on the pipe. He's grey all over now. His face, his neck, his white hair gone the colour of the stair. His eyes are shut."
      ],
      [
       "nar",
       "{N} puts a hand on his shoulder. It's cold. It's as hard as the wall."
      ],
      [
       "nar",
       "The lamps below him are going out, very slowly, one by one. The last of him, running out down the pipe."
      ],
      [
       "me",
       "I said an hour. I said I'd come back."
      ],
      [
       "nar",
       "Nobody says anything. There isn't anything to say. Teo writes something in his book while they climb. {N} doesn't ask what. He knows."
      ],
      [
       "nar",
       "Mabry. Stair-keeper. Sixty-one years. And two hours. And a bit."
      ]
     ],
     "else": [
      {
       "L": "me",
       "R": "p2_keeper"
      },
      [
       "nar",
       "At step two hundred and twelve, the stool is empty."
      ],
      [
       "nar",
       "Mabry's white Keeper robe is folded on it. Neatly. Square. On top of the robe, there's a flat stone from somewhere, holding it down, the way you'd leave a note for someone."
      ],
      [
       "nar",
       "Mabry has walked off up the stair in his vest. {N} almost laughs. He finds he's crying instead. He doesn't stop climbing."
      ]
     ]
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "At step one-eighty, Dad's leg goes. Just folds under him. They put him down on the step, and everybody stands round him breathing hard, in a ring of red light."
    ],
    [
     "nar",
     "Lio is staring at the red lamp over the nearest door. It's blinking. Slow, fast, slow."
    ],
    [
     "a8_lio",
     "They talk. The red ones. Same as the towers. Door. Climbing. Door. Climbing."
    ],
    [
     "a3_pim",
     "Can lamps say rude words?"
    ],
    [
     "a8_lio",
     "These ones are saying several. About you, mostly, Pim."
    ],
    [
     "nar",
     "Ulla laughs out loud and claps both hands over her own mouth. Biscuit licks Dad's face. Dad pushes her off."
    ],
    {
     "if": "p2_dad_forgiven",
     "then": [
      [
       "a8_aran",
       "Go on without me. I'll come up slow. I'm good at slow."
      ],
      [
       "me",
       "No. I forgave you. That means you're stuck with me. That's the rule. I just made it up."
      ],
      [
       "nar",
       "Dad looks at him. Then he holds his hand up, and {N} pulls him to his feet."
      ]
     ],
     "else": [
      [
       "a8_aran",
       "Go on without me. I'll come up slow."
      ],
      [
       "me",
       "I said not yet, Dad. I didn't say leave you on a stair."
      ],
      [
       "nar",
       "He holds his hand out. Dad looks at it for a second like he isn't sure he's allowed. Then he takes it, and {N} pulls him up."
      ]
     ]
    },
    {
     "bg": "p2archive"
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
     "Halfway up, the stair shakes."
    ],
    [
     "nar",
     "Something is coming down the shaft from above. Not running. It doesn't need to. Each step it takes is a slow, heavy thud that goes right through the stone. Dust comes off the ceiling."
    ],
    [
     "nar",
     "It comes round the curve of the stair. A knight. A statue of a knight, in white marble, three times as tall as a man. Its face is a smooth blank shield. In both hands it holds a lance. The lance is a quill. A great white feather, carved in stone, with a point of brass as long as {N}'s arm. The point is wet with ink."
    ],
    [
     "p2_tamsin",
     "The Archon. The Archive's last guard. It's never had to come down this far. Not in my lifetime."
    ],
    [
     "nar",
     "The landing they're on is lined with shelves. Floor to ceiling. Book after book of some shore {N} has never heard of. Fishing towns. Farms. Somebody's whole life in every one."
    ],
    [
     "p2_tamsin",
     "Mr Vey. Please. Not the shelves. That's Ostry. And Brack. And a hundred more."
    ],
    [
     "nar",
     "The Archon lowers its quill. The brass point swings toward him. It doesn't care about the shelves at all."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c166b2",
      "name": "The Archon",
      "area": "p2archive",
      "tier": 84,
      "mission": "boss",
      "style": "vault",
      "rule": "books",
      "shelves": 9,
      "boss": "a24_archon",
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "keeper",
         6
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
        ]
       ]
      ],
      "tip": "The Archon's lance will smash the shelves of a hundred shores to reach you. Pull it away from them, then break it."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "It thrusts. {N} isn't there. The quill goes through a wall instead, and sticks."
    ],
    [
     "nar",
     "He gets on the shaft of the lance and runs up it. He grabs the brass point with both hands, and twists, and the stone feather snaps off at the root. He turns round and drives the point into the Archon's blank face."
    ],
    [
     "nar",
     "The face cracks. Then the neck. Then the whole statue, top to bottom, in a hundred white lines. It leans. It goes over the edge of the stair, out into the shaft, and falls. Down and down. A long time. Then a crash from the very bottom like a house falling down, and white dust rising."
    ],
    [
     "nar",
     "Not one shelf is broken. Tamsin checks. She touches each spine as she passes."
    ],
    [
     "nar",
     "{N} stops by the last shelf. The spines say OSTRY, in faded blue, year after year. Somewhere in one of them there's a boy called Wyn Sallis. A line. A date. A word."
    ],
    {
     "if": "p2_rook_promise",
     "then": [
      [
       "nar",
       "He promised. He promised a woman with a basket of fish. He puts his hand on the nearest spine."
      ]
     ],
     "else": [
      [
       "nar",
       "He said he'd look. He puts his hand on the nearest spine."
      ]
     ]
    },
    [
     "nar",
     "Above them, a long way up, a door bangs. Then another. Lots of feet now. Not soft any more."
    ],
    [
     "p2_tamsin",
     "Mr Vey. There are forty years of Ostry on that shelf. We have about forty seconds."
    ],
    [
     "nar",
     "He takes his hand away. He climbs."
    ],
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "At the top of the stair, under the arch of the Archive, Tithe is waiting for them."
    ],
    [
     "nar",
     "Hundreds of clerks. Standing on the landing, on the steps, in the doorways. Grey cloaks. No weapons. Pencils. Not one of them makes a sound. Behind them, a line of Pruners, hooks folded on their belts."
    ],
    [
     "nar",
     "And in front of all of them, one man."
    ],
    [
     "nar",
     "He's thin, and bald, about Dad's age. His robe is white, not grey, with a red cord round the waist. His eyes are very pale. Not Keeper pale. Just pale, like water in a white bowl. In his hand there's a pole, taller than he is. At the top of the pole is a long, curved blade. The kind you'd use to cut down a field of wheat."
    ],
    [
     "p2_tamsin",
     "Auditor Crane."
    ],
    [
     "p2_crane",
     "Envoy Hale. Lapsed. Written off. You've been busy."
    ],
    [
     "nar",
     "His voice is soft. Everybody's voice on Tithe is soft. His is soft the way a knife is quiet."
    ],
    [
     "p2_crane",
     "And this is the Door. The one we closed by mistake. Do you know how many people have drowned since your file was reopened, boy? I do. I can tell you to the person."
    ],
    [
     "nar",
     "He lifts the blade. Not fast. Not angry. The way you'd lift a broom."
    ],
    [
     "p2_crane",
     "There's no hearing for a breach of this size. The rule is clear. Stand still. It's quicker."
    ],
    [
     "nar",
     "Tamsin steps in front of {N}. Dad steps in front of Tamsin. On his cane. Shaking."
    ],
    {
     "choice": [
      {
       "t": "Step out. Open your hands. \"Ask me whatever you want.\"",
       "note": "At the top of the Archive, with Crane's blade lifted, you stepped out in front of your friends with your hands open, and said he could ask you anything. Every clerk on the stair wrote it down.",
       "set": {
        "p2_caught_open": 1
       },
       "steps": [
        [
         "nar",
         "{N} steps round Dad. Round Tamsin. He walks up the last three steps, and stops right under the blade, and opens his hands. Palms up. The light in them small and steady."
        ],
        [
         "me",
         "You don't have to cut anything. I'm right here. Ask me whatever you want. I'll answer. Out loud."
        ],
        [
         "nar",
         "There's a sound on the landing. Soft and fast. Hundreds of pencils, all moving at once."
        ],
        [
         "p2_crane",
         "I don't ask, boy. That's rather the point of us."
        ]
       ]
      },
      {
       "t": "Stand together. \"All of us, or none of us.\"",
       "note": "At the top of the Archive, with Crane's blade lifted, you put your back to your friends and told Crane he'd take all of you or none. Ulla said she'd bite.",
       "set": {
        "p2_caught_together": 1
       },
       "steps": [
        [
         "nar",
         "{N} pulls Dad back by the collar and stands in front of him instead. Ulla comes up on his left. Teo on his right, with the book against his chest. Lio, Hanne, Pim. Tamsin, last."
        ],
        [
         "me",
         "All of us, or none of us. That's how we do it."
        ],
        [
         "p2_ulla",
         "I'll bite. I want you to know. I've got no knives, but I've got teeth."
        ],
        [
         "p2_crane",
         "Noted."
        ],
        [
         "nar",
         "He means it. Somewhere on the landing, a clerk writes it down."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "The alarm on Tithe is silent. Red lights over every door. We ran up four hundred steps with Dad between us."
    ],
    [
     "log",
     "The Archon came down the stair with a quill for a lance. I broke it off and put it through its face. It fell all the way to the bottom. At the top: Crane."
    ],
    {
     "gain": {
      "gold": 4640,
      "xp": 15920
     }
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
     "Crane's blade comes down an inch."
    ],
    [
     "nar",
     "Then a very small, very old clerk comes up through the crowd. A woman with a stoop and ink on every finger. She doesn't push. People just move for her, the way water moves for a stone. She has a folded note in her hand."
    ],
    [
     "nar",
     "She holds it up to Crane. He doesn't take it. She doesn't lower it. They stay like that, for a long time."
    ],
    [
     "nar",
     "Then Crane takes it. Reads it. His pale eyes come up, over the paper, to {N}."
    ],
    [
     "p2_crane",
     "She'll see him, then. All of them."
    ],
    [
     "nar",
     "He lowers the blade. All the way. He smiles at {N}. It isn't a nice smile."
    ],
    [
     "p2_crane",
     "The Comptroller will see you, boy. And after that, I'll see to you."
    ]
   ]
  },
  {
   "id": "c167",
   "act": 24,
   "req": 100,
   "title": "The Comptroller",
   "blurb": "She's very old, very tired, and she writes every loss down herself. She'd like to hear your side. She already knows hers is better.",
   "steps": [
    {
     "title": "The Comptroller"
    },
    {
     "bg": "tithe"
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
     "The cells on Tithe are the nicest rooms {N} has ever slept in."
    ],
    [
     "nar",
     "White walls. Real beds, with thick wool blankets. A jug of clean water. A bowl of apples. A little book on the table called Rules For Guests, with a ribbon in it, open at page one."
    ],
    [
     "p2_ulla",
     "I hate it. I hate this blanket. It's too nice. You can't trust a jail with apples."
    ],
    [
     "nar",
     "She eats three apples anyway. Biscuit eats two. Pim reads Rules For Guests out loud in a funny voice until Tamsin asks him, very politely, to stop, because she wrote chapter four."
    ],
    [
     "nar",
     "Dad sleeps. He's asleep before his head is down, like a lamp blown out. Teo sits up with his book, guarding it. {N} lies on his back and looks at the ceiling and thinks about a cupboard with his name on the door, and an empty velvet shape, and a word. Reopened."
    ],
    {
     "bg": "tithe"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_pruner"
    },
    [
     "nar",
     "At three in the morning, the door opens without a key."
    ],
    [
     "nar",
     "Pruners. Six of them. Then more, behind, in the corridor. No lamps. Grey hoods. White hooks already open. They come in soft, the way everyone on Tithe moves. One of them is holding a rope."
    ],
    [
     "p2_pruner",
     "Quietly, Door. The Auditor says you tried to get out in the night. He says you fell down the shaft. It's a long way down. Nobody will hear you hit."
    ],
    [
     "me",
     "Does the Comptroller know?"
    ],
    [
     "p2_pruner",
     "She'll be told. In the morning. In writing."
    ],
    [
     "nar",
     "{N} sits up. He swings his feet onto the cold floor. All round the room, the others are waking up. Ulla is already on the end of her bed, crouched, with an apple core in her fist like a stone."
    ],
    [
     "me",
     "Then let's make sure it's written down right."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c167b1",
      "name": "Three in the Morning",
      "area": "tithe",
      "tier": 84,
      "mission": "survive",
      "time": 60,
      "style": "vault",
      "rule": "quiet",
      "noise": 22,
      "guards": [
       [
        "pruner",
        5
       ]
      ],
      "ally": "p2_ulla",
      "waves": [
       [
        [
         "pruner",
         16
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
         "whitemarine",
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
         2
        ]
       ]
      ],
      "tip": "Crane's Pruners came in the night to do this quietly. Stay alive till someone comes, and remember: noise brings more of his men down the corridor."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "They wanted it quiet. It isn't."
    ],
    [
     "nar",
     "The first Pruner throws his hook. {N} catches the chain and pulls, and the man comes across the room into the wall so hard the white stone cracks behind his head. He slides down it and doesn't move again."
    ],
    [
     "nar",
     "Two more get a rope round {N}'s neck. He burns through it, and then through them. The one with the rope goes over the bed and lies there, smoking."
    ],
    [
     "nar",
     "The last one runs for the door. Rule three. He makes it to the corridor. Ulla's apple core hits him in the back of the head, and he trips on his own hook, and it goes through his throat when he lands."
    ],
    [
     "nar",
     "Then it's quiet again. Properly quiet. Eleven grey hoods on a white floor."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      {
       "L": "me",
       "R": "p2_mercer"
      },
      [
       "nar",
       "Footsteps in the corridor. Slow. Even. {N} knows them before he sees the white gloves."
      ],
      [
       "nar",
       "Mercer stands in the doorway with a night-lamp in his hand. His grey hair is longer. His coat has no badge on it now. He looks round the room. At each body. He takes his time."
      ],
      [
       "p2_mercer",
       "Crane's."
      ],
      [
       "me",
       "Yes."
      ],
      [
       "p2_mercer",
       "I'm the night guard now. On this floor. You told me to go home. This is where they put me."
      ],
      [
       "nar",
       "He takes a little book from his coat. Pencil. He writes. Carefully."
      ],
      [
       "p2_mercer",
       "I'll write it down. Exactly. That they came to you."
      ],
      [
       "me",
       "Will anyone read it?"
      ],
      [
       "p2_mercer",
       "She will. She reads everything. That's her trouble."
      ]
     ],
     "else": [
      {
       "L": "me",
       "R": "p2_keeper"
      },
      [
       "nar",
       "Footsteps in the corridor. A young clerk with a night-lamp, the night guard, sleepy, with his collar undone. He looks in at the door. He looks at the floor."
      ],
      [
       "nar",
       "He drops his lamp and is sick in the corridor. Then he wipes his mouth, and takes out his book, and with shaking hands, he starts to write."
      ]
     ]
    },
    {
     "bg": "tithe"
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
     "In the morning, they take him up. Only him."
    ],
    [
     "nar",
     "Teo stops him at the cell door. He pushes the founders' columns into {N}'s hands and folds his fingers shut over them, hard."
    ],
    [
     "teo",
     "Ask her. Then count. Out loud. Both. Don't let her do just one half. They always do just one half."
    ],
    [
     "nar",
     "Dad doesn't say anything. He just reaches up from the bed and straightens {N}'s collar, which is torn and isn't going to get any straighter. Then he lets go."
    ],
    [
     "nar",
     "Up a white tower, past rooms full of clerks at desks, past rooms full of shelves, to a small door at the very top. Inside, there's a stove, a kettle, a desk buried in paper, and a window that looks out over the whole grey sea."
    ],
    [
     "nar",
     "And an old woman, in a wool shawl, with ink on every finger. Writing."
    ],
    [
     "nar",
     "It's the clerk from the top of the stair. The one with the note. The one Crane had to take it from."
    ],
    [
     "p2_sallow",
     "You came up the stair with your father on your arm. I noticed that. Sit, Mr Vey. Tea?"
    ],
    [
     "nar",
     "He sits. She pours. Her hands shake a little, but she doesn't spill."
    ],
    [
     "p2_sallow",
     "Agnes Sallow. Comptroller. I've been the Comptroller for seventy-one years. I was a clerk for twenty before that. I'd like to be something else before I die, but nobody has offered."
    ],
    {
     "if": "p2_ledger_wrote",
     "then": [
      [
       "p2_sallow",
       "Somebody wrote in my book. The Saltgate's. In pencil. Very bad handwriting."
      ],
      [
       "me",
       "It was true."
      ],
      [
       "p2_sallow",
       "Yes. I checked. I've sent for the count of everyone who got out of Canal Street that night. I'll copy your line into ink myself. It belongs in the column. I should have put it there."
      ]
     ],
     "else": [
      [
       "p2_sallow",
       "You left my line alone. In the Saltgate's book. I wondered if you would. Most people tear the page. Then they find it's been copied twice, and they've only torn themselves."
      ]
     ]
    },
    {
     "if": "p2_founders_took",
     "then": [
      [
       "nar",
       "{N} takes the sellers' book out from under his shirt, where Teo made him put it, and lays it on her desk. On top of everything."
      ],
      [
       "p2_sallow",
       "Ah. Shown and kept. I know it. Every Comptroller reads it on her first morning. Then we put it back in its box."
      ]
     ],
     "else": [
      [
       "nar",
       "{N} puts Teo's copy on her desk. Pages and pages, in Teo's cramped hand. Two columns. Shown. Kept."
      ],
      [
       "p2_sallow",
       "Your counter has a good hand for numbers. A bad one for letters. I know these columns. Every Comptroller reads that book on her first morning. Then we put it back in its box."
      ]
     ]
    },
    [
     "me",
     "You knew they lied. The founders. You knew they hid the real count. And you still never ask anybody anything?"
    ],
    [
     "p2_sallow",
     "Child. Drink your tea. Then think about it properly."
    ],
    [
     "nar",
     "She puts her pen down. It's the first time she's stopped writing since he came in."
    ],
    [
     "p2_sallow",
     "They lied, yes. Say they hadn't. Say they'd stood up in every town square and said, light for ever, and the sea will rise a hundred hands, and the low coasts will go under. Do you think the high towns would have said no?"
    ],
    [
     "p2_sallow",
     "People will vote to drown a town they've never seen, Mr Vey, if the light is cheap enough. I've watched them do it for ninety years. In smaller ways. Every shore that stopped giving to its neighbour. Saltmere's neighbours. Your own city, when it fed the dead into its wall and told nobody."
    ],
    [
     "nar",
     "{N} opens his mouth. She lifts one inky finger. He shuts it."
    ],
    [
     "p2_sallow",
     "Your street came back to give. I read it. It was beautiful. It happened once. For a few weeks. With a girl of sixteen dying in front of them to make the point. Do you know how many names I've written, Mr Vey? In my own hand? Every one?"
    ],
    [
     "me",
     "No."
    ],
    [
     "p2_sallow",
     "Eighty-one thousand, four hundred and six. Your sister was the four hundred and seventh."
    ],
    {
     "choice": [
      {
       "t": "Tell her about Pia.",
       "note": "In the Comptroller's tower, you told Agnes Sallow about Pia. Not the line in the book. Pia.",
       "set": {
        "p2_sallow_pia": 1
       },
       "steps": [
        [
         "me",
         "Her name was Pia. She was funny. She was rude to me every day of her life. She stole my socks. She wanted to go to the Collegium more than anything, and she never got to. She held the sea for a street full of people she'd mostly argued with. Nobody asked her to. Nobody made her. She just did."
        ],
        [
         "nar",
         "Sallow listens. All of it. She doesn't write any of it down."
        ],
        [
         "p2_sallow",
         "Thank you. I only ever get the line. I'd like to have more than the line, sometimes."
        ]
       ]
      },
      {
       "t": "Tell her Teo's count.",
       "note": "In the Comptroller's tower, you gave Agnes Sallow Teo's count from Hush, word for word: who gave, how much, and how often, with nobody asking twice.",
       "set": {
        "p2_sallow_count": 1
       },
       "steps": [
        [
         "me",
         "Teo counted Hush. In the flood. The clerks from the Press went back in for blankets eleven times. Nobody asked them. Hush caught fish for the clerks who'd counted them for a hundred years. Nobody asked them either. He wrote it all down. Out loud. Every number."
        ],
        [
         "nar",
         "Sallow listens. She picks her pen back up, and writes the numbers in the margin of something, small."
        ],
        [
         "p2_sallow",
         "Eleven times. I'll remember that. I'm old, but I remember numbers."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "{N} asks one more thing. He has to."
    ],
    [
     "me",
     "Wyn Sallis. From Ostry. A Keeper."
    ],
    [
     "nar",
     "She doesn't look anything up. She doesn't need to."
    ],
    [
     "p2_sallow",
     "Wyn Sallis. Ostry. Collected at seven. Held Ostry's harbour flat in the storm year, with eleven others. Spent at fifteen. Two winters ago. I wrote him myself."
    ],
    [
     "nar",
     "{N} looks at the window. The grey sea. Somewhere down there, on the quay, there's a queue."
    ],
    [
     "log",
     "Crane sent his Pruners at three in the morning to throw me down the shaft quietly. They died on the floor of a very nice jail."
    ],
    [
     "log",
     "The Comptroller is the old clerk with the note. She has written eighty-one thousand, four hundred and seven names herself. Wyn Sallis is one of them. So is Pia."
    ],
    {
     "gain": {
      "gold": 4680,
      "xp": 16040
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "Sallow pours herself more tea. She looks at {N} over the cup. Her eyes aren't pale. They're brown, and tired, and very clear."
    ],
    [
     "p2_sallow",
     "So. Here is your argument, as I understand it. You'd have the shores ask each other. And give. Freely. And count it, out loud, so nobody can lie. And you'd stake the whole world on that."
    ],
    [
     "p2_sallow",
     "On people being kind. Not once. Every Tuesday. For ever. Even when it's cold, and their own children are hungry, and the shore that needs them is one they've never seen."
    ],
    [
     "nar",
     "She puts the cup down."
    ],
    [
     "p2_sallow",
     "You'd bet the world on people being kind every Tuesday."
    ],
    [
     "nar",
     "{N} thinks about it. Properly. The way she asked. He thinks about the Breach Wall, and the slate in the cave, and eighty-one thousand names."
    ],
    [
     "me",
     "Yes."
    ]
   ]
  },
  {
   "id": "c168",
   "act": 24,
   "req": 100,
   "title": "The Bet",
   "blurb": "Noon in the Counting Hall. Every clerk on Tithe is writing. One man isn't.",
   "steps": [
    {
     "title": "The Bet"
    },
    {
     "bg": "tithe"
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
     "Sallow looks at him for a long time after he says it. Then she nods, once, like a shopkeeper who's been offered a fair price for something she didn't think anybody wanted."
    ],
    [
     "p2_sallow",
     "Good. Then we'll do it properly. In the Counting Hall, at noon, in front of everyone. And it will be written down."
    ],
    [
     "me",
     "And my friends?"
    ],
    [
     "p2_sallow",
     "Your friends will be there. And your father. And Auditor Crane, I'm afraid. He has a right to be. Unfortunately, as Envoy Hale would say."
    ],
    [
     "nar",
     "She almost smiles. Almost. Then she picks her pen up again, and he understands that he's being sent away."
    ],
    {
     "bg": "tithe"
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
     "They let the crew out at ten. They walk them down to the harbour under guard, to see the Present is still there. It is. Hask is on the deck, waving both arms, looking like a man who hasn't slept for two days. He hasn't."
    ],
    {
     "if": "p2_mercer_spare",
     "then": [
      [
       "nar",
       "Mercer walks at the back of the guard. He doesn't talk. Once, on the steps, Ulla trips, and he catches her by the hood without looking, and puts her back on her feet, and keeps walking."
      ]
     ]
    },
    [
     "nar",
     "The harbour is wrong."
    ],
    [
     "nar",
     "The flat water inside the line isn't flat. It's bulging. Slowly. Like something underneath is breathing in. On the wall, the forty children in white are shaking. All of them. Their hands are pressed so hard to the stone their arms are trembling. Some of them are crying without making a sound."
    ],
    [
     "nar",
     "Hanne grabs {N}'s arm."
    ],
    [
     "hanne",
     "It's the bud. It's pushing. Everywhere at once. Even here."
    ],
    [
     "nar",
     "The bulge splits. The Root comes up through the harbour floor in a fat green-gold knuckle, and off it, like fruit off a shaken tree, the bulbs fall onto the quay. Dozens. They burst open on the white stones. What's inside comes out hungry, and goes for the wall. For the children."
    ],
    [
     "nar",
     "The clerks on the quay step back. Slowly. They take out their pencils."
    ],
    [
     "me",
     "Not this time."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c168b1",
      "name": "The Wall of Children",
      "area": "tithe",
      "tier": 85,
      "mission": "protect",
      "protect": "p2_keeper",
      "ally": "p2_ulla",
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
         "rootspawn",
         22
        ],
        [
         "rooteel",
         10
        ]
       ]
      ],
      "tip": "The Root is pushing up through Tithe's harbour, and everything off it wants the Keeper children holding the wall. Keep it all off them."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "He fights on the wall itself, in front of them, in a line of children who can't move their hands."
    ],
    [
     "nar",
     "The spawn come up the stones on root legs. He kicks them back off the top, and they fall onto the quay and burst. The eels come over the edge. He catches them, and wrings them, and throws them into the harbour in two pieces. Ulla stands on a bulb until it pops like a wet sack. Pim beats one to death with a borrowed broom."
    ],
    [
     "nar",
     "When the last one is a green smear on the white stone, the Root sinks back down into the harbour. Slow. Sulking. The water goes flat again. Nearly flat."
    ],
    [
     "nar",
     "The clerks on the quay are still holding their pencils. Not one of them has written anything."
    ],
    {
     "if": "p2_tithe_knelt",
     "then": [
      {
       "L": "me",
       "R": "p2_keeper"
      },
      [
       "nar",
       "At the end of the row, a girl lifts her head. Ten years old. Grey to the knuckles."
      ],
      [
       "p2_keeper",
       "You again."
      ],
      [
       "me",
       "Me again. Hi, Lark."
      ],
      [
       "p2_keeper",
       "You're very loud."
      ],
      [
       "nar",
       "Then, without asking anybody, she says something to the boy next to her. Out loud. He looks shocked. Then he answers her. Out loud. All down the row, faces turn."
      ]
     ],
     "else": [
      {
       "L": "me",
       "R": "p2_keeper"
      },
      [
       "nar",
       "At the end of the row, a girl lifts her head. Ten years old. Grey to the knuckles. The one he walked past. She looks at him for a long moment."
      ],
      [
       "p2_keeper",
       "You came back."
      ],
      [
       "nar",
       "He didn't come back. He was brought. But he doesn't say that. He just nods."
      ]
     ]
    },
    {
     "L": "me",
     "R": "crowd"
    },
    [
     "nar",
     "Then {N} sees the fish basket."
    ],
    [
     "nar",
     "Dorrie Sallis is at the front of the petitioners on the quay, in her oilskin, with her basket on her arm. They've all come out to watch. She's looking at the children on the wall. Then at him. She knows. She can see it on his face before he gets down the steps."
    ],
    {
     "if": "p2_rook_promise",
     "then": [
      [
       "me",
       "I promised I'd find him. I found him. Wyn held Ostry's harbour flat in the storm year. With eleven others. Two winters ago, he was spent. The Comptroller wrote him down herself. I'm sorry."
      ]
     ],
     "else": [
      [
       "me",
       "I said I'd look. I looked. Wyn held Ostry's harbour flat in the storm year. With eleven others. Two winters ago, he was spent. The Comptroller wrote him down herself. I'm sorry."
      ]
     ]
    },
    [
     "nar",
     "Dorrie doesn't cry. She stands very still. Her hand on the basket goes tight, then loose."
    ],
    [
     "crowd",
     "Our harbour. In the storm year. That was him, then. That was my Wyn."
    ],
    [
     "nar",
     "She looks up at the row of white backs on the wall. Then she holds out the basket."
    ],
    [
     "crowd",
     "I brought these every year for him. Give them to somebody who's holding something."
    ],
    [
     "nar",
     "{N} carries the basket up onto the wall, and puts it down in the middle of the row, where the children can reach it with their elbows. Two of them laugh. Out loud."
    ],
    {
     "bg": "tithe"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "The Counting Hall is round, and white, and full."
    ],
    [
     "nar",
     "Clerks on benches that go up the walls in rings, like a bowl. Hundreds of them. Every one with a book open on their knees. In the middle, at a plain desk, Sallow, in her shawl. On her right, the Auditors, in grey. On her left, alone, Crane. His long blade leans on the wall behind him, like a broom put away."
    ],
    [
     "nar",
     "Hanne speaks first. She stands with her glass in both hands and tells them the date. Plainly. The way Tamsin taught them all to talk here."
    ],
    [
     "hanne",
     "The bud is open a crack. I measured it at Hush and again this morning, in your own harbour. It's twice as fast as the slate says it should be. Thirty days. Maybe a day either side."
    ],
    [
     "nar",
     "The pencils move. Hundreds of them. Like rain."
    ],
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "Crane doesn't stand. He speaks from his chair."
    ],
    [
     "p2_crane",
     "Pruning slows it. Nothing stops it. The Comptroller's slate says so. Every Flower that ever came, came anyway. So stop pruning. Cut. Cut the Root out of the sea floor, at the root. No light anywhere. No Flower. Not now. Not ever. Better dark than drowned."
    ],
    [
     "nar",
     "He says it so plainly. Like a man saying it might rain. Nobody in the bowl of benches gasps. They write it down."
    ],
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "p2_sallow",
     "And I'll say mine, since it's my hall. Keepers. From every shore. Twice as many. Holding the bud shut, the way the Press did. It will work for three hundred years. Maybe four. Then somebody will sit at this desk and write the names again."
    ],
    [
     "nar",
     "She looks at {N}."
    ],
    [
     "p2_sallow",
     "Mr Vey. Your terms. Out loud, please. Slowly. My clerks are old."
    ],
    [
     "me",
     "Thirty days. Every shore that wants to, gives light. On purpose. Nobody made to. We ask them. And Teo counts it. Out loud. And your clerks count it too. The two counts have to match. To the last spark."
    ],
    [
     "me",
     "If it's enough to let the Flower open slowly, the Keepers come down off every wall. Every shore. Tithe never collects a child again."
    ],
    [
     "p2_sallow",
     "And if it's not enough?"
    ],
    [
     "me",
     "Then I come back here. And you do what my page says."
    ],
    [
     "p2_sallow",
     "And the Keepers take every shore. Every child with that paper. Twice as many as before. Your sister's way, for all of them."
    ],
    [
     "nar",
     "{N} doesn't look away."
    ],
    [
     "me",
     "Yes."
    ],
    {
     "choice": [
      {
       "t": "Sign it alone.",
       "note": "You signed the bet with the Comptroller alone. Your name, your page, your stake. If it's lost, it's lost on you.",
       "set": {
        "p2_bet_alone": 1
       },
       "steps": [
        [
         "nar",
         "He goes to the desk. Sallow turns her book round. He writes his name. It's the worst signature on Tithe."
        ],
        [
         "me",
         "Just me. If it goes wrong, it's on my page. Nobody else's."
        ],
        [
         "nar",
         "Behind him, he can feel Teo wanting to argue. Teo doesn't. He just writes the date in his own book. And underneath it, a line. Waiting."
        ]
       ]
      },
      {
       "t": "Sign it with Teo. The asker and the counter.",
       "note": "You signed the bet with Teo beside you: your name, and under it, his. Asker. Counter. Sallow said it was the first contract in Tithe's history with two different jobs on it.",
       "set": {
        "p2_bet_both": 1
       },
       "steps": [
        [
         "me",
         "Teo. Come here."
        ],
        [
         "nar",
         "Teo comes down to the desk. {N} signs. Then he hands Teo the pen. Teo signs underneath. Then he writes a word after each name, in his tiny cramped numbers-hand. Asker. Counter."
        ],
        [
         "p2_sallow",
         "Two jobs. On one bet. I don't think that's ever been done in this book."
        ],
        [
         "teo",
         "It's never been done anywhere. That was the whole problem."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Sallow blots the page. Then she writes under it herself. One line. In her own hand, the hand that wrote eighty-one thousand names."
    ],
    [
     "p2_sallow",
     "Thirty days. Accepted."
    ],
    [
     "nar",
     "She looks up at {N}, over the book. She's very old. She looks, for a second, almost young."
    ],
    [
     "p2_sallow",
     "I'd like very much to be wrong, Mr Vey. I'm far too old to hope. But I can still make a bet."
    ],
    [
     "log",
     "The Root came up in Tithe's harbour. The children on the wall couldn't move their hands, so I stood in front of them. Dorrie Sallis gave them Wyn's fish."
    ],
    [
     "log",
     "Thirty days. Every shore asked, every spark counted out loud, two counts that match. If it's enough, no more Keepers anywhere. If not, they take every shore, and me."
    ],
    {
     "gain": {
      "gold": 4720,
      "xp": 16160
     }
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "There's a sound in the Counting Hall."
    ],
    [
     "nar",
     "It's a chair, scraping back. It's very loud in all that quiet."
    ],
    [
     "nar",
     "Crane stands up. He doesn't look at Sallow. He doesn't look at {N}. He picks up his long blade from where it leans on the wall, and puts it over his shoulder, the way a farmer carries a scythe home in the evening."
    ],
    [
     "nar",
     "He doesn't sign. He doesn't speak. He walks out of the room. Through the middle, between the benches, while hundreds of pencils stop, one by one, and watch him go."
    ],
    [
     "nar",
     "The door shuts behind him. Softly. Everything on Tithe shuts softly."
    ],
    [
     "nar",
     "Lio is at the high window of the hall. He's looking down at the harbour."
    ],
    [
     "a8_lio",
     "{N}. His cutters. They're casting off."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a23_quay",
   "name": "The Quiet Quay",
   "giver": "a3_pim",
   "tip": "Root-eels keep coming up under the Present in Tithe's flat harbour, chewing at the hull. Clear them off the quay without waking the island's paper guards.",
   "req": 48,
   "area": "tithe",
   "tier": 82,
   "mission": "clear",
   "time": 0,
   "style": "vault",
   "rule": "quiet",
   "noise": 25,
   "guards": [
    [
     "ledgerling",
     4
    ]
   ],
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
    ],
    [
     [
      "rooteel",
      14
     ],
     [
      "ledgerling",
      5
     ]
    ],
    [
     [
      "rootspawn",
      10
     ],
     [
      "rooteel",
      12
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4440,
    "xp": 15320
   },
   "bg": "tithe",
   "intro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "a3_pim",
     "They're at the hull again. Gnawing. I can hear them through the boards when I lie in my bunk. Crunch. Crunch."
    ],
    [
     "me",
     "Then come and help."
    ],
    [
     "a3_pim",
     "I'm helping. I'm telling you about it. Quietly. Tamsin says that's a skill here."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "a3_pim"
    },
    [
     "nar",
     "The quay is quiet again. The eels lie in halves along the white stones, split open and going dark. A clerk counts them with the end of his pencil and writes the number down."
    ],
    [
     "a3_pim",
     "Hull's fine. Two tooth marks. I'm going to tell everyone they were huge."
    ]
   ]
  },
  {
   "id": "j_a23_drains",
   "name": "The Paper Drains",
   "giver": "p2_tamsin",
   "tip": "The paper sorters under the Archive have woken up again and are tearing into the pulp-men's tunnels. Hold the drains until the pulp-men are out, and don't bring the shelves down.",
   "req": 48,
   "area": "p2archive",
   "tier": 83,
   "mission": "survive",
   "time": 60,
   "style": "vault",
   "rule": "books",
   "shelves": 8,
   "waves": [
    [
     [
      "ledgerling",
      18
     ]
    ],
    [
     [
      "ledgerling",
      14
     ],
     [
      "keeper",
      3
     ]
    ],
    [
     [
      "ledgerling",
      18
     ],
     [
      "keeper",
      2
     ]
    ]
   ],
   "boss": null,
   "reward": {
    "gold": 4480,
    "xp": 15440
   },
   "bg": "p2archive",
   "intro": [
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "p2_tamsin",
     "The pulp-men work down there. Old men, mostly. Nobody ever writes their names, which I always thought was strange, on Tithe."
    ],
    [
     "me",
     "Then let's go and get them out."
    ],
    [
     "p2_tamsin",
     "Thank you. And please, Mr Vey. Mind the shelves. Somebody filed those."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "The drains are full of wet confetti. The sorters lie in torn strips across the pulp pools, sinking, their brass clips rolling loose on the floor. The pulp-men climb the ladder one by one, coughing, and every one of them says thank you."
    ],
    [
     "p2_tamsin",
     "Seven pulp-men. I asked them their names. I've written them down. Somebody should."
    ]
   ]
  }
 ],
 "pits": []
});})();
