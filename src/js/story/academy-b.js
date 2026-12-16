/* MEASURED — the academy opening, part B (second writer): Act I chapters kb9-kb15 (ord 6.1-6.7, between c6 and c7),
   bosses kb_*. No new cast. See /mnt/project-files/measured-academy/handoff.md. Built from plain JSON. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];
A.parts.push({
 "id": "kb",
 "cast": {},
 "bosses": {
  "kb_gristle": {
   "name": "Old Gristle",
   "title": "Under the bottom stair",
   "draw": "spider",
   "hp": 2850,
   "dmg": 37,
   "spd": 98,
   "r": 34,
   "s": 2.4,
   "col": "#8a8478",
   "bul": "#e8e0c8",
   "pat": [
    "chase",
    "slam",
    "summon:spider",
    "lunge",
    "ring",
    "chase"
   ]
  },
  "kb_brassback": {
   "name": "Brassback",
   "title": "Fed on old measuring plates",
   "draw": "golem",
   "hp": 2600,
   "dmg": 36,
   "spd": 108,
   "r": 44,
   "s": 3,
   "col": "#a8843a",
   "bul": "#ffe7a0",
   "pat": [
    "chase",
    "slam",
    "fan",
    "summon:wolf",
    "ring",
    "lunge",
    "slam",
    "rain"
   ]
  },
  "kb_drowneel": {
   "name": "The Drain Eel",
   "title": "Fat on what came down the pipe",
   "draw": "drake",
   "hp": 2800,
   "dmg": 37,
   "spd": 142,
   "r": 30,
   "s": 2.6,
   "col": "#5a6670",
   "bul": "#c8f0d8",
   "pat": [
    "lunge",
    "fan",
    "spiral",
    "chase",
    "lunge",
    "teleport",
    "fan",
    "summon:bat"
   ]
  }
 },
 "chapters": [
  {
   "id": "kb9",
   "act": 1,
   "ord": 6.1,
   "title": "The Locked Way",
   "req": 8,
   "blurb": "Pen duty, under the drill yard. The bottom stair is as far as anyone goes.",
   "steps": [
    {
     "title": "Three weeks to the end of term"
    },
    {
     "bg": "kaclass"
    },
    {
     "music": "story"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    [
     "nar",
     "Monday, 8 AM. {N} has had four hours of sleep, and two of them were on a ladder."
    ],
    [
     "nar",
     "Measuring class is in a long room at the top of the east stairs. The windows are so clean that birds fly into them twice a week. There's a little sign about it. Nobody reads it. Neither do the birds."
    ],
    [
     "ka_haddow",
     "You smell like a drain."
    ],
    [
     "me",
     "I live near a drain."
    ],
    [
     "ka_haddow",
     "I think you live IN a drain. It's fine. My uncle had a smell. We loved him anyway. From a distance, mostly."
    ],
    [
     "nar",
     "Davy Haddow talks when he's scared. He's scared of tests, teachers, stairs, birds, and the word 'Monday'. So he talks a lot."
    ],
    {
     "R": "ka_kestrel"
    },
    [
     "nar",
     "Tutor Kestrel comes in with ink up to her wrists. Under her arm is the listening plate again. The flat brass tray that hears magic. The whole room sits up straighter, like that helps."
    ],
    [
     "ka_kestrel",
     "Plate's out today, so nobody show off. Mr. Langley, hands off it."
    ],
    {
     "R": "ka_langley"
    },
    [
     "ka_langley",
     "I wasn't touching it."
    ],
    {
     "R": "ka_kestrel"
    },
    [
     "ka_kestrel",
     "You were thinking about touching it. It hears that too. ...It doesn't. But now you'll wonder about it all week."
    ],
    [
     "nar",
     "She puts the plate on her desk. It should be quiet. Nobody in the room is casting."
    ],
    [
     "nar",
     "It hums anyway. A low, thin note, like a wet finger going round the rim of a glass."
    ],
    [
     "nar",
     "{N} knows that note. He heard it on test day, coming up out of the brass under his two hands."
    ],
    [
     "nar",
     "The plate isn't pointing at any of the students. It's pointing at the floor."
    ],
    [
     "nar",
     "Kestrel frowns. She taps it. She turns it over. It keeps humming. In the end she drops a cloth over it, like you'd cover a birdcage at night."
    ],
    [
     "ka_kestrel",
     "Old building. It settles. Page forty, everyone."
    ],
    [
     "think",
     "Buildings settle. They creak. They don't hum the same note as my test."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "Did your hand just jump?"
    ],
    [
     "me",
     "Cramp."
    ],
    [
     "ka_haddow",
     "From what? You haven't written anything."
    ],
    [
     "me",
     "From not writing. It's hard work."
    ],
    {
     "bg": "kayard"
    },
    {
     "L": "me",
     "R": "ka_coyle"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Drill is after lunch, in the yard behind the great hall. Sixty first-years stand in rows in grey coats. One of the coats has a white stitch on the cuff. Everybody knows whose."
    ],
    [
     "nar",
     "Drill Master Coyle walks the rows. He doesn't shout yet. That's somehow worse."
    ],
    [
     "ka_coyle",
     "VEY."
    ],
    [
     "nar",
     "{N} was asleep. Standing up. With his eyes open. It's a sewer skill."
    ],
    [
     "ka_coyle",
     "You were asleep on your feet."
    ],
    [
     "me",
     "I was resting my face, sir."
    ],
    [
     "ka_coyle",
     "Rest it in the Pens, then. Tomorrow, after last bell. The lower store wants mucking out. The keeper will give you a bucket."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "Sir, I can go with him, sir. For safety."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "Haddow, you are scared of the Pens."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "Yes, sir. That's why it would be brave."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "Denied. Your guardian is coming in about your fees tomorrow. You'll be in my office, being brave there."
    ],
    [
     "nar",
     "Davy goes white. Fees are worse than the Pens. Fees can't be killed."
    ],
    {
     "R": "ka_langley"
    },
    [
     "ka_langley",
     "Charity boy gets the beast poop. That's fair. That's the system working."
    ],
    {
     "R": "ka_thorne"
    },
    [
     "ka_thorne",
     "Leave it, Brice. Somebody has to carry the bucket. It may as well be the one who's used to it."
    ],
    [
     "nar",
     "Ansel Thorne doesn't even look over when he says it. He says it the way you'd tell someone the time."
    ],
    [
     "think",
     "Somebody has to carry it. He's not wrong. That's the annoying part."
    ],
    {
     "bg": "kapens"
    },
    {
     "L": "me",
     "R": null
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The Pens are under the drill yard. Iron gates, straw, and the smell of big animals that don't get walked. {N} has been down here once before, locked in by Langley. Walking in with a bucket is the nicer way to visit."
    ],
    [
     "nar",
     "The keeper is an old man with no eyebrows. He lost them to a fire-lizard in his first year and never got them back. He hands {N} a bucket, a shovel and a lamp."
    ],
    [
     "nar",
     "He has one rule, and he says it three times, slower each time. 'Lower store is at the bottom stair. Don't go past the bottom stair. The bottom stair is the end of the stairs.'"
    ],
    [
     "think",
     "He says it like someone who has had to say it at a funeral."
    ],
    {
     "bg": "kbunder"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The lower store is all old straw and older bones. {N} shovels for an hour. Then he goes to tip the bucket down the drain hole and finds the bottom stair isn't the bottom."
    ],
    [
     "nar",
     "Behind a stack of broken cages, there's another step. And another. The stone changes. It's darker down here, older than the city stone, and the air is warm and still, like a room where someone just stopped breathing."
    ],
    [
     "nar",
     "At the end of a short hall is a door. A round iron door, taller than Bran, with no handle and no hinges he can see."
    ],
    [
     "nar",
     "In the middle of it is a brass plate in the shape of a hand. The hand is a little smaller than his."
    ],
    [
     "nar",
     "Around the door, cut into the stone, are rows and rows of little lines. Groups of five. Someone stood here once and counted something, one mark at a time."
    ],
    [
     "think",
     "Same as the wall in Culvert Nine. Same pressed-hard lines. Scared lines."
    ],
    [
     "nar",
     "And the hum is here. The same note. Louder. He can feel it in his back teeth."
    ],
    [
     "nar",
     "The mark on his right palm lights up by itself. The small circle of lines, like the inside of a watch. It flickers in time with the hum, like it's answering a question."
    ],
    [
     "nar",
     "He shuts his hand. He puts it in his pocket. He holds it there with his other hand, the way you'd hold a dog's collar."
    ],
    [
     "think",
     "Don't touch it. Whatever this is, it's been waiting a long time. It can wait for somebody else."
    ],
    [
     "nar",
     "That's when the drain hole by the door starts to scrape."
    ],
    [
     "nar",
     "Things come up out of it. Pale, flat, too many legs. They've been eating what the Pens throw down for years, and they've got big on it."
    ],
    [
     "think",
     "Nobody's down here. No plate. No crowd. No Coyle."
    ],
    [
     "nar",
     "For the first time in a week, {N} doesn't count his shots."
    ],
    {
     "battle": {
      "id": "kb9b1",
      "name": "The Bottom Stair",
      "area": "kbunder",
      "tier": 4,
      "mission": "clear",
      "waves": [
       [
        [
         "spider",
         6
        ],
        [
         "bat",
         3
        ]
       ],
       [
        [
         "spider",
         7
        ],
        [
         "slime",
         3
        ]
       ],
       [
        [
         "spider",
         5
        ],
        [
         "bat",
         5
        ],
        [
         "slime",
         2
        ]
       ]
      ],
      "tip": "Nobody is watching down here. Use everything you have."
     }
    },
    [
     "nar",
     "The last crawler goes still. Then the drain hole makes a different sound. Something big, dragging itself up a pipe that is too small for it, and not caring."
    ],
    [
     "nar",
     "It comes out like a drawer being pulled. Plates of grey shell, white legs as long as oars, a mouth that opens sideways. It's been down here eating the crawlers. Now the crawlers are gone, and it's still hungry."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "kb9b2",
      "name": "Old Gristle",
      "area": "kbunder",
      "tier": 5,
      "mission": "boss",
      "boss": "kb_gristle",
      "waves": [],
      "tip": "Boss! It hides under its shell. Hit it when it rears up."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The shot goes in where two plates meet. The shell splits down the back with a sound like a dropped dinner plate, and the soft grey inside comes spilling out over the straw."
    ],
    [
     "nar",
     "The legs keep walking for a while after the rest of it has stopped. They walk it slowly into the wall, and then they don't."
    ],
    [
     "nar",
     "It smells worse dead than alive, which {N} didn't think was possible."
    ],
    [
     "nar",
     "He spends another hour with the shovel. The pieces go down the drain hole. The plates go down last. One of them is the size of a cart wheel and he has to jump on it."
    ],
    [
     "nar",
     "When he's done, the round door is still there. Still humming. Still waiting. It never even noticed the fight."
    ],
    {
     "bg": "kapens"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At the top of the stairs, the keeper looks at the bucket. Then at {N}'s boots. Then at the shell dust in his hair."
    ],
    [
     "nar",
     "'Bottom stair?' he says."
    ],
    {
     "choice": [
      {
       "t": "\"I didn't go past it.\"",
       "set": {
        "kb9_lie": 1
       },
       "note": "He nods. He doesn't believe it. He doesn't want to.",
       "steps": [
        [
         "nar",
         "The old man nods slowly. He doesn't believe it, and he's glad to be lied to. Some lies are a kindness both ways."
        ]
       ]
      },
      {
       "t": "\"There was a big shell thing. It's gone.\"",
       "set": {
        "kb9_told": 1
       },
       "note": "He goes very quiet. Then he gives you his lunch.",
       "steps": [
        [
         "nar",
         "The old man goes very still. Then he takes his own lunch out of his coat, bread and a pickled egg, and puts it in {N}'s hand without a word."
        ],
        [
         "nar",
         "He doesn't ask how. He doesn't ask about the door. He just says, 'Don't tell the drill master,' and goes back to his gates."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "xp": 120
     }
    },
    {
     "bg": "kbculvert"
    },
    {
     "L": "me",
     "R": "bran"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "10 PM. Night shift. Culvert Five, under the Collegium hill. The rich drains. They even smell a little of soap."
    ],
    [
     "bran",
     "Collegium flushes with lavender water. Did you know that? Lavender. For a drain."
    ],
    [
     "me",
     "Must be nice."
    ],
    [
     "bran",
     "For the drain."
    ],
    [
     "nar",
     "Halfway along, there's a white X painted on the wall. Past it, the tunnel goes on into the dark. Nobody's lamp has been down there in a long time."
    ],
    [
     "bran",
     "Not past the X. That bit's 'unsigned'. The Collegium never signed the form for it. No form, no pay. No pay, no us."
    ],
    [
     "me",
     "What's down there?"
    ],
    [
     "bran",
     "Don't know. Don't want to. That's two things I'm good at."
    ],
    [
     "nar",
     "{N} stops by the X anyway. He puts his palm flat on the wet brick."
    ],
    [
     "nar",
     "Through the stone, far off, he can feel it. The same thin note as the door. As the plate. As test day."
    ],
    [
     "think",
     "Right above us is the drill yard. Under the yard is the Pens. Under the Pens is that door. And on the other side of this wall..."
    ],
    [
     "bran",
     "Don't."
    ],
    [
     "me",
     "I didn't say anything."
    ],
    [
     "bran",
     "You were going to. You've got your saying face on."
    ],
    [
     "nar",
     "Behind them, the drain water starts to move the wrong way. Uphill. Something is coming down from the Collegium end, and the Collegium end only sends down trouble."
    ],
    {
     "battle": {
      "id": "kb9b3",
      "name": "Culvert Five",
      "area": "kbculvert",
      "tier": 4,
      "mission": "clear",
      "ally": "bran",
      "waves": [
       [
        [
         "slime",
         6
        ],
        [
         "bat",
         4
        ]
       ],
       [
        [
         "spider",
         6
        ],
        [
         "slime",
         3
        ]
       ],
       [
        [
         "wraith",
         2
        ],
        [
         "spider",
         5
        ],
        [
         "bat",
         4
        ]
       ]
      ],
      "tip": "Bran is with you. Keep things off his left side."
     }
    },
    [
     "nar",
     "When it's over, Bran sits down on a dry step and rubs his knee. It's healed now. He rubs it anyway. Old habit."
    ],
    [
     "bran",
     "Whatever's behind that wall has been there since before the drains. It'll be there after us."
    ],
    [
     "me",
     "That's not very comforting."
    ],
    [
     "bran",
     "Wasn't meant to be. Meant to be true."
    ],
    [
     "nar",
     "He snaps a hard ginger biscuit in half and holds out one piece. {N} takes it. It tastes like being punched by a bakery."
    ],
    {
     "bg": "room"
    },
    {
     "L": "me",
     "R": null
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Home at 3 AM. Mom is asleep sitting up, because lying flat makes her lung hurt. Pia is asleep on the trunk with a pencil in her hand."
    ],
    [
     "log",
     "Kestrel's plate hums at the floor. Same note as test day."
    ],
    [
     "log",
     "Pen duty. There's a round iron door under the Pens with a brass hand on it. Counting marks all round it, like Culvert Nine. Didn't touch it. My palm did a thing."
    ],
    [
     "log",
     "Big shell thing in the store. Dead now. Keeper asked no questions."
    ],
    [
     "log",
     "Culvert Five. The hum comes through the wall past the X. Bran says don't. I'm not going to."
    ],
    [
     "think",
     "I'm not going to."
    ],
    [
     "think",
     "...I'm writing it down twice so I believe it."
    ]
   ]
  },
  {
   "id": "kb10",
   "act": 1,
   "ord": 6.2,
   "title": "Bottom Ten",
   "req": 9,
   "blurb": "A notice goes up in the great hall. Fifty people cheer. Ten people do maths.",
   "steps": [
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Tuesday. A new paper goes up beside the rank board in the great hall, and a crowd grows in front of it like mould on bread."
    ],
    [
     "nar",
     "The rank board itself is a huge black slate with sixty names in gold paint. Thorne at the top. {N} near the bottom, where the paint is a bit scuffed from people pointing."
    ],
    [
     "ka_haddow",
     "I can't look. You look. Tell me in a gentle voice."
    ],
    [
     "me",
     "It says 'The First Sitting. Two weeks from Monday. Three trials over two days.'"
    ],
    [
     "ka_haddow",
     "That's not so bad."
    ],
    [
     "me",
     "'After the Sitting the board is fixed for the year. The bottom ten are sent down.'"
    ],
    [
     "ka_haddow",
     "That's the bad part, isn't it. I could hear it in your gentle voice."
    ],
    [
     "nar",
     "Sent down. It sounds polite. It means you hand in your coat, you walk out of the gate, and your name gets painted over in black, so neatly you can't tell it was ever there."
    ],
    [
     "nar",
     "{N} is 52nd. Davy is 57th. Ten places from the bottom is 51st."
    ],
    [
     "think",
     "I need to pass one person. Just one. Without looking like I can pass anyone."
    ],
    [
     "ka_haddow",
     "I need to pass seven. Seven! I've never passed seven of anything. I came second-last in a sack race once and they still gave me a sticker out of pity."
    ],
    {
     "R": "ka_coyle"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Drill Master Coyle comes down the hall with a second paper. He pins it under the first one with his thumb. He doesn't need a pin. The wall just accepts it."
    ],
    [
     "ka_coyle",
     "For the Bursary Seat. Rule nine of the Bursary. Since some of us can't read small print, I'll read it."
    ],
    [
     "nar",
     "He doesn't look at {N}. Everyone else does."
    ],
    [
     "ka_coyle",
     "'A Bursary student who is sent down repays the cost of the term. Coat, books and meals. Two hundred and sixty coins, due within the month.'"
    ],
    [
     "nar",
     "The hall goes quiet in a happy way. The way a crowd goes quiet when someone is about to slip on ice."
    ],
    [
     "think",
     "Two hundred and sixty. Rent is a hundred and forty. That's nearly two months of rent. For lunches I already ate."
    ],
    [
     "think",
     "I can't give the lunches back. I've checked. Biology won't let me."
    ],
    {
     "R": "ka_langley"
    },
    [
     "ka_langley",
     "Two hundred and sixty! That's more than your whole street. Do you lot even use coins down there, or just teeth?"
    ],
    [
     "me",
     "Mostly teeth. Want to see some?"
    ],
    [
     "ka_langley",
     "...Sir, he's threatening me with teeth."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "I heard nothing. I was reading."
    ],
    {
     "R": "ka_thorne"
    },
    [
     "nar",
     "Thorne looks at the board, then at {N}, then back at the board. Like he's checking a sum."
    ],
    [
     "ka_thorne",
     "You know you could just leave now. Before the Sitting. Then it's not 'sent down'. It's 'withdrew'. You'd owe nothing."
    ],
    [
     "me",
     "Is that advice?"
    ],
    [
     "ka_thorne",
     "It's arithmetic. I'm saying it because nobody else will. Fifty-two is where people like you end. That isn't an insult. It's a number."
    ],
    [
     "nar",
     "He walks off. He doesn't stamp. People like Thorne never stamp. The floor gets out of their way."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "He's right about the leaving thing, though. Is he right? Don't answer. Yes. No. I hate him."
    ],
    [
     "think",
     "Leaving would be free. Leaving would also mean Pia never gets her shot here, because I'll be the Vey who quit. Nothing is free. It just sends the bill to someone else."
    ],
    {
     "bg": "kayard"
    },
    {
     "L": "me",
     "R": "ka_coyle"
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "After lunch, Coyle has new toys. He calls them drill-men."
    ],
    [
     "nar",
     "They're iron frames packed with straw and old armour, six feet tall, with a bucket for a head. He pushes the air at them with his open hand and they walk. Badly. Like drunk wardrobes."
    ],
    [
     "ka_coyle",
     "Pairs hold the chalk line. Nothing crosses it for one minute. If a drill-man crosses, the pair loses a mark. VEY. You're alone. Your partner is at the nurse."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "I fainted on the stairs, sir! Earlier! I'm at the nurse in spirit!"
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "Then your spirit can watch. Line, Vey."
    ],
    [
     "think",
     "He's watching my hands. Not the drill-men. My hands."
    ],
    [
     "think",
     "Two-shot motes only. Slow. Ugly. Like a boy who just learned to throw."
    ],
    {
     "battle": {
      "id": "kb10b1",
      "name": "The Chalk Line",
      "area": "kayard",
      "tier": 4,
      "mission": "hold",
      "time": 60,
      "witness": "ka_coyle",
      "waves": [
       [
        [
         "knight",
         3
        ],
        [
         "golem",
         1
        ]
       ],
       [
        [
         "knight",
         4
        ],
        [
         "goblin",
         4
        ]
       ],
       [
        [
         "golem",
         2
        ],
        [
         "knight",
         3
        ]
       ]
      ],
      "tip": "Hold the chalk line. Coyle is watching your hands. Keep it small."
     }
    },
    [
     "nar",
     "The last drill-man comes apart at the waist. The top half keeps coming on its arms for a few feet, scraping, and then the bucket falls off and rolls to Coyle's boots."
    ],
    [
     "nar",
     "Coyle looks at the bucket. Then at {N}. Then at the line. Nothing crossed."
    ],
    [
     "ka_coyle",
     "Fifty-eight seconds before the first one dropped. Slow."
    ],
    [
     "me",
     "Thank you, sir."
    ],
    [
     "ka_coyle",
     "It wasn't praise."
    ],
    [
     "me",
     "I know. I'm just polite."
    ],
    [
     "nar",
     "Coyle comes closer. He smells of soap and old rope. He speaks low, so only {N} can hear."
    ],
    [
     "ka_coyle",
     "Understand me, Vey. I don't want you to fail. I want you to be what your papers say. If your papers are true, you go home and the seat goes to someone who can use it. If they're NOT true..."
    ],
    [
     "nar",
     "He doesn't finish. He doesn't have to. Everybody in this city knows where the end of that sentence lives. Breakwater."
    ],
    [
     "ka_coyle",
     "Either way, the rules sort it out. I like rules. They don't have favourites."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "nar",
     "Davy comes back from the nurse with a wet cloth on his head and no sign of having fainted, unless you count looking guilty."
    ],
    [
     "ka_haddow",
     "How was it? Was it horrible? Did he shout? He looked like he was going to shout. He has a face like a shout that's waiting for a bus."
    ],
    [
     "me",
     "He said I was slow."
    ],
    [
     "ka_haddow",
     "Is that good?"
    ],
    [
     "me",
     "Today it is."
    ],
    [
     "ka_haddow",
     "I don't understand you at all. That's fine. I don't understand most things. I'm used to it. Want half my apple? It's got a bruise, but the bruise is the sweet part. That's what my dad said. He was wrong about lots of things, but not apples."
    ],
    {
     "bg": "kbculvert"
    },
    {
     "L": "me",
     "R": "bran"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "10 PM. Culvert Five again. The Collegium's dinner is coming down the pipes. It smells better than {N}'s dinner did going in."
    ],
    [
     "bran",
     "Two hundred and sixty."
    ],
    [
     "me",
     "How do you know?"
    ],
    [
     "bran",
     "You've been mouthing it for twenty minutes. You said it to a rat."
    ],
    [
     "me",
     "The rat didn't have it either."
    ],
    [
     "bran",
     "Pit pays a hundred for a big win, and you can't do big wins, not with the hill watching. A small win pays forty. Fifty if you bleed for the crowd. Six good Fridays, and no bad ones. And nothing else goes wrong, ever, in your life."
    ],
    [
     "me",
     "So it's easy."
    ],
    [
     "bran",
     "Oh, it's dead easy. Like juggling knives on a boat."
    ],
    [
     "nar",
     "The grate ahead shakes. Something has climbed into the Collegium's pipes for the warm food and is coming down with it."
    ],
    {
     "battle": {
      "id": "kb10b2",
      "name": "Dinner Run",
      "area": "kbculvert",
      "tier": 4,
      "mission": "clear",
      "ally": "bran",
      "waves": [
       [
        [
         "slime",
         6
        ],
        [
         "spider",
         4
        ]
       ],
       [
        [
         "bat",
         6
        ],
        [
         "wolf",
         2
        ]
       ],
       [
        [
         "wolf",
         4
        ],
        [
         "slime",
         4
        ],
        [
         "spider",
         3
        ]
       ]
      ],
      "tip": "Bran is with you. Nobody else down here. Hit hard and get home."
     }
    },
    [
     "nar",
     "The last one goes into the channel in two pieces, and the warm water takes both pieces downhill, toward the river and the gulls."
    ],
    [
     "bran",
     "Don't quit."
    ],
    [
     "me",
     "I wasn't going to."
    ],
    [
     "bran",
     "You were thinking about it. You had your quitting face on. It's like your saying face but sadder."
    ],
    [
     "nar",
     "Bran picks his lamp back up. His knee is fine now. He still stands up in two steps, like he's checking it's there."
    ],
    [
     "bran",
     "My dad quit things. Fair enough, he had reasons. But you know what quitting cost? The exact same as staying. He just paid it slower."
    ],
    {
     "bg": "room"
    },
    {
     "L": "me",
     "R": "pia"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Home at 3 AM. The lamp is still on. Pia is at the table with the rules paper. She took it out of his coat. Of course she did."
    ],
    [
     "pia",
     "Rule nine. Two hundred and sixty."
    ],
    [
     "me",
     "Go to bed."
    ],
    [
     "pia",
     "You go to bed. You've got the sums wrong. You said six Fridays on your fingers on the stairs. I heard. It's seven if one goes bad. And one always goes bad."
    ],
    [
     "nar",
     "She's twelve. She'll be tested next year. She wants the Collegium so badly she has drawn its gate on the inside of her schoolbook, sixteen times, with the spikes getting better each time."
    ],
    [
     "pia",
     "If you get sent down, they'll say the Veys can't hack it. Then when it's my turn..."
    ],
    [
     "me",
     "I won't get sent down."
    ],
    [
     "pia",
     "Promise like you mean it."
    ],
    [
     "me",
     "I promise like I mean it."
    ],
    [
     "pia",
     "Now do it with your face."
    ],
    {
     "choice": [
      {
       "t": "Tell Mom about the 260 in the morning.",
       "set": {
        "kb10_mom": 1
       },
       "note": "No secrets in this flat. Mom deserves the real number.",
       "steps": [
        [
         "nar",
         "{N} writes it on a scrap and leaves it under Mom's cup. In the morning she reads it, folds it very small, and puts it in her apron pocket."
        ],
        [
         "maren",
         "We'll manage. We always manage. Eat your egg."
        ]
       ]
      },
      {
       "t": "Keep it from Mom. She has enough.",
       "set": {
        "kb10_quiet": 1
       },
       "note": "Pia knows. That makes two people carrying it.",
       "steps": [
        [
         "nar",
         "{N} takes the paper back and puts it inside his shoe. Pia watches him do it and says nothing. That's a Vey yes."
        ],
        [
         "pia",
         "Fine. But if you lose, I'm telling her, and I'm telling her you hid it in a SHOE."
        ]
       ]
      }
     ]
    },
    {
     "gain": {
      "xp": 140
     }
    },
    [
     "log",
     "First Sitting in 13 days. Bottom ten get sent down. I'm 52nd. Need 50th to be safe. Need to pass two people, really."
    ],
    [
     "log",
     "Rule nine: sent-down seat repays 260. Coyle read it out loud like a poem."
    ],
    [
     "log",
     "Thorne says leave now and owe nothing. Bran says don't quit. Pia says do it with your face."
    ],
    [
     "think",
     "Coyle watched my hands all through drill. Fifty-eight seconds. Slow. Good."
    ],
    [
     "think",
     "Slow is my whole plan. Slow and still alive."
    ]
   ]
  },
  {
   "id": "kb11",
   "act": 1,
   "ord": 6.3,
   "title": "Lose Small, Win Small",
   "req": 9,
   "blurb": "Practice at dawn, an offer after class, and a rule nobody wrote down.",
   "steps": [
    {
     "bg": "kbproving"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Thursday, 6 AM. {N} got home from the drains at 3. He has had three hours of sleep, and he spent one of them dreaming about rule nine."
    ],
    [
     "nar",
     "Davy found a way into the Proving Court before the gardeners wake up. It's where the Sitting will be. A round stone floor, high walls, empty stands, and a big brass bell on a post."
    ],
    [
     "ka_haddow",
     "My cousin says if you ring the bell, the court makes ghosts for you to shoot. Practice ghosts. They're made of ink and bad feelings."
    ],
    [
     "me",
     "Is your cousin reliable?"
    ],
    [
     "ka_haddow",
     "No. He once told me eels are just long fish who gave up. But he was right about the bell. I rang it last week. I ran away very fast. The ghosts were very fast too."
    ],
    [
     "think",
     "Davy, alone, before sunrise, ringing a bell that makes ghosts. He must want to stay here more than he lets on."
    ],
    [
     "nar",
     "Davy's knack is glass. He holds his hands up and the air in front of them goes hard and clear, like a window that wasn't there a second ago. It lasts four seconds. Then it cracks, and he says 'sorry' to it."
    ],
    [
     "ka_haddow",
     "It's a D. I know it's a D. But if I'm next to someone who shoots, it's a GOOD D."
    ],
    [
     "me",
     "Then stand next to me."
    ],
    [
     "ka_haddow",
     "Really? Even though I talk? I'm going to talk."
    ],
    [
     "me",
     "I've noticed."
    ],
    [
     "think",
     "Two-shot motes. Nothing curvy. No beams. If he asks, I just got lucky. A lot."
    ],
    [
     "nar",
     "Davy rings the bell. It doesn't ding. It moans, low and long, and the ink in the gutters around the court stands up and starts to grow arms."
    ],
    {
     "battle": {
      "id": "kb11b1",
      "name": "The Practice Bell",
      "area": "kbproving",
      "tier": 4,
      "mission": "clear",
      "ally": "ka_haddow",
      "waves": [
       [
        [
         "wraith",
         3
        ],
        [
         "bat",
         4
        ]
       ],
       [
        [
         "wraith",
         4
        ],
        [
         "slime",
         4
        ]
       ],
       [
        [
         "wraith",
         5
        ],
        [
         "bat",
         5
        ]
       ]
      ],
      "tip": "Davy shields, you shoot. He sees everything you do. Keep it small."
     }
    },
    [
     "nar",
     "The last ink ghost bursts over the stones like a dropped bottle. It doesn't fade politely. It splashes, and then it runs back into the gutters in black lines, like it's embarrassed."
    ],
    [
     "ka_haddow",
     "WE DID IT. Did we do it? Is that all of them?"
    ],
    [
     "me",
     "That's all of them."
    ],
    [
     "ka_haddow",
     "You shoot strange."
    ],
    [
     "nar",
     "{N} keeps his face very still. Bran says his still face is his saying face with the sound off."
    ],
    [
     "me",
     "Strange how?"
    ],
    [
     "ka_haddow",
     "Like you're counting. Every shot, your mouth moves. One, two. One, two. Like a man walking down stairs in the dark."
    ],
    [
     "me",
     "My aim's bad. Counting helps."
    ],
    [
     "ka_haddow",
     "Okay."
    ],
    [
     "nar",
     "Davy says it too fast. He says everything too fast, but this is a different kind of fast. The kind people use when they decide not to ask a question."
    ],
    [
     "ka_haddow",
     "For the record, I'm not good at secrets. So if you have one, don't tell me. I'll say it to a wall and the wall will tell someone. Walls here are terrible."
    ],
    {
     "bg": "kaclass"
    },
    {
     "L": "me",
     "R": "ka_kestrel"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "After last bell, Tutor Kestrel keeps {N} back. She waits until the room is empty, then shuts the door with her hip because her hands are full of paper."
    ],
    [
     "ka_kestrel",
     "Sit. You're not in trouble. You'd know if you were. Coyle would be here, and he'd be standing on something."
    ],
    [
     "nar",
     "She puts the listening plate on the desk between them. Face down. Like a card she isn't playing yet."
    ],
    [
     "ka_kestrel",
     "The Sitting has three trials. Two are written down. The third is set on the day. I can't tell you what it is. I don't know yet. Nobody below a professor does."
    ],
    [
     "ka_kestrel",
     "But I can teach you something. Two evenings a week, in this room, before you go home and do... whatever it is you do at night."
    ],
    [
     "me",
     "Teach me what?"
    ],
    [
     "ka_kestrel",
     "How a listening plate hears a boy. What makes it hum. What makes it quiet. A boy with your papers shouldn't need that lesson. But I think you might."
    ],
    [
     "nar",
     "It sounds like help. It is help. It's also a teacher asking him to sit next to her plate twice a week, so she can hear him better."
    ],
    [
     "think",
     "She was at my test. She got me the seat. She's been kind every single day."
    ],
    [
     "think",
     "And every time she's kind, she writes something down."
    ],
    {
     "choice": [
      {
       "t": "\"Yes. Teach me.\"",
       "set": {
        "kb_kest_yes": 1
       },
       "note": "You learn how the plate hears. She learns more about you.",
       "steps": [
        [
         "ka_kestrel",
         "Good. Tuesday and Thursday. Bring nothing. Especially not whatever is in your right hand."
        ],
        [
         "nar",
         "{N} looks down. His right hand is in his pocket. He hadn't noticed he'd put it there."
        ],
        [
         "ka_kestrel",
         "First lesson, free: the plate hears what you do, not how hard you try to hide it. So stop holding your breath. Breathing is very loud to a plate."
        ]
       ]
      },
      {
       "t": "\"No thank you, Tutor.\"",
       "set": {
        "kb_kest_no": 1
       },
       "note": "You keep your distance. She lets you. She doesn't stop watching.",
       "steps": [
        [
         "ka_kestrel",
         "That's a sensible answer. I'd have said the same at your age, and I didn't even have anything to hide."
        ],
        [
         "nar",
         "She turns the plate face up and slides it back into her bag. It gives one tiny hum as it goes. She doesn't look at it. She doesn't have to."
        ],
        [
         "ka_kestrel",
         "The door stays open. Mind the third step down. It's loose, and it's been loose since before I came."
        ]
       ]
      }
     ]
    },
    {
     "bg": "kbculvert"
    },
    {
     "L": "me",
     "R": "bran"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "10 PM. Bran is waiting at the ladder with two lamps and a face that says he has had an idea and is going to explain it slowly."
    ],
    [
     "bran",
     "I've been thinking about your exam. Here's what you do. Lose small. Win small."
    ],
    [
     "me",
     "That's two things."
    ],
    [
     "bran",
     "It's one thing wearing two hats. Don't win big, because they'll look at you. Don't lose big, because they'll send you home. Just squeak through. Middle of the crowd. The middle's where nobody looks."
    ],
    [
     "me",
     "How do you practise squeaking?"
    ],
    [
     "bran",
     "Like this."
    ],
    [
     "nar",
     "He kicks a loose grate. It clangs off down the tunnel. Things that were asleep down there wake up angry."
    ],
    [
     "bran",
     "Now. We're not trying to win. We're trying to still be here in two minutes. And you're only allowed to look average while you do it."
    ],
    {
     "battle": {
      "id": "kb11b2",
      "name": "Squeaking Through",
      "area": "kbculvert",
      "tier": 4,
      "mission": "survive",
      "time": 55,
      "ally": "bran",
      "waves": [
       [
        [
         "bat",
         6
        ],
        [
         "slime",
         3
        ]
       ],
       [
        [
         "wolf",
         3
        ],
        [
         "bat",
         5
        ]
       ],
       [
        [
         "spider",
         6
        ],
        [
         "wolf",
         3
        ]
       ]
      ],
      "tip": "Survive. Not a show. Bran is with you, and only Bran."
     }
    },
    [
     "nar",
     "The last wolf goes into the channel and doesn't come up. Something long in the water takes it under with a small, pleased gulp."
    ],
    [
     "bran",
     "Two minutes. You're alive. You looked average. A bit worse than average, honestly. Proud of you."
    ],
    [
     "me",
     "I got bitten twice."
    ],
    [
     "bran",
     "That's the most average thing that's ever happened."
    ],
    [
     "nar",
     "They walk on toward the X on the wall. Neither of them looks past it. Both of them slow down there anyway."
    ],
    {
     "bg": "room"
    },
    {
     "L": "me",
     "R": "pia"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Friday. The pit. Mote fights a big man called Cudgel, who isn't. {N} wins small. He leaves with forty-two coins that smell like a tannery and a nose that bleeds on the walk home."
    ],
    [
     "nar",
     "He washes the coins in the sink before he hides them. It doesn't help the smell. Some money just smells like where it's been."
    ],
    [
     "nar",
     "Saturday afternoon, Pia has the Sitting rules spread on the floor. All eleven pages. She has underlined bits in three colours. She only owns two pencils."
    ],
    [
     "pia",
     "Trial one is the Stair. Trial two is the Ring. Trial three says 'to be set by the Collegium on the day'."
    ],
    [
     "me",
     "I know."
    ],
    [
     "pia",
     "No, but look. It says it in different ink. Someone wrote it after. There was something else there first. They scraped it off."
    ],
    [
     "nar",
     "She holds the page up to the window. Under the new ink, there are faint marks. One word, mostly gone. The only letters left are an 'S', and at the end, '-ast'."
    ],
    [
     "me",
     "'Sad last'? 'Sunblast'?"
    ],
    [
     "pia",
     "'Sandpaste'."
    ],
    [
     "me",
     "That's not a word."
    ],
    [
     "pia",
     "Neither is whatever they scraped off, apparently."
    ],
    {
     "R": "maren"
    },
    [
     "nar",
     "Mom comes in from the landing with a basket of other people's shirts. She's not supposed to be lifting anything. She is lifting everything."
    ],
    [
     "maren",
     "What are you two whispering about? You've got the whispering look. You've had it since you were four and stole a whole cake."
    ],
    [
     "pia",
     "School rules."
    ],
    [
     "maren",
     "On a Saturday? Who are you, and what have you done with my children?"
    ],
    [
     "nar",
     "She ruffles Pia's hair, then {N}'s. Her hand stops on his nose, where the pit left a bruise."
    ],
    [
     "maren",
     "Door?"
    ],
    [
     "me",
     "Ladder."
    ],
    [
     "nar",
     "She doesn't believe him. She lets it go. She's very good at letting things go. It's the only thing in the flat that's free."
    ],
    {
     "R": "pia"
    },
    [
     "think",
     "Below the Pens, there's a door with counting marks all round it. And the plate hums at the floor. And the third trial is a secret."
    ],
    [
     "think",
     "It doesn't have to be connected. Lots of things aren't connected. Most of my life isn't connected. It's just one long bad week."
    ],
    {
     "gain": {
      "gold": 42,
      "xp": 150
     }
    },
    [
     "log",
     "Practice with Davy at dawn. He sees me count my shots. He decided not to ask. Good friend. Bad at hiding that he's a good friend."
    ],
    {
     "if": "kb_kest_yes",
     "then": [
      [
       "log",
       "Said yes to Kestrel's evenings. First lesson: the plate hears breathing. I've been holding my breath for a month."
      ]
     ],
     "else": [
      [
       "log",
       "Said no to Kestrel's evenings. She was nice about it. Somehow that's worse."
      ]
     ]
    },
    [
     "log",
     "Bran's plan: lose small, win small. Pit Friday: won small. 42 coins. Pile under the floorboard is growing."
    ],
    [
     "log",
     "Third trial is a secret. Someone scraped a word off the rules. Pia says 'Sandpaste'."
    ]
   ]
  },
  {
   "id": "kb12",
   "act": 1,
   "ord": 6.4,
   "title": "The Stair and the Ring",
   "req": 9,
   "blurb": "Day one of the First Sitting. Sixty students, two trials, one family stand.",
   "steps": [
    {
     "title": "The First Sitting"
    },
    {
     "bg": "kbproving"
    },
    {
     "L": "me",
     "R": "maren"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The week before the Sitting goes by in a blur. School, sleep, drains, school. One more Friday in the pit: forty-two coins again, and a split lip that Mom decided was a ladder."
    ],
    [
     "nar",
     "Monday. The Proving Court has flags on it now, and stands full of families, and a man selling hot nuts who is making more money today than {N} makes in a month."
    ],
    [
     "nar",
     "There's a family stand for each year. The hill families have cushions and a tent. The Vey family has the end of a bench and a view of a pillar."
    ],
    [
     "nar",
     "Mom is in her good coat. It's also her only coat, but today it's the good one, because she brushed it. Pia has her hair tied back so tight her eyebrows look surprised."
    ],
    [
     "maren",
     "Do you need anything? Water? A hug? I brought both, but the water is in a jar with a bad lid."
    ],
    [
     "me",
     "I'm fine, Mom."
    ],
    [
     "maren",
     "You're grey. You're the colour of a pigeon."
    ],
    [
     "me",
     "That's my school colour. It's on purpose."
    ],
    {
     "R": "pia"
    },
    [
     "pia",
     "Thorne's mother has a PARASOL. Inside. It isn't even sunny."
    ],
    [
     "me",
     "Maybe she's allergic to us."
    ],
    [
     "pia",
     "She keeps looking at our bench like it owes her money."
    ],
    {
     "bg": "kbstair"
    },
    {
     "L": "me",
     "R": "ka_coyle"
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "Trial one is the Stair. It's the old bell tower on the edge of the court, three hundred steps, winding up inside the wall. Six students go at once. Points for how fast you reach the top."
    ],
    [
     "nar",
     "The catch is that the tower is warded. Old stone wardens wake up on the landings and throw rubble at you. And there's a timer. When the bell at the top rings, the stairs below start to fold up behind you, one step at a time."
    ],
    [
     "ka_coyle",
     "Heat nine. Haddow, Langley, Vey, Pryor, Okafor, Brisk. When the flag drops, climb. If you fall, you fall. If you push another student, I'll know, and I'll push you."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "Three hundred stairs. I've never climbed three hundred of anything. I've never even WANTED three hundred of anything."
    ],
    [
     "me",
     "Stay behind me. Go when I go."
    ],
    [
     "ka_haddow",
     "Behind you is my favourite place in the world."
    ],
    [
     "think",
     "Not first. Not last. Third or fourth of six. Middle of the crowd. Lose small, win small."
    ],
    [
     "nar",
     "The flag drops."
    ],
    {
     "battle": {
      "id": "kb12b1",
      "name": "The Stair",
      "area": "kbstair",
      "tier": 4,
      "mission": "escape",
      "time": 55,
      "witness": "ka_coyle",
      "waves": [
       [
        [
         "golem",
         2
        ],
        [
         "bat",
         5
        ]
       ],
       [
        [
         "knight",
         3
        ],
        [
         "bat",
         4
        ]
       ],
       [
        [
         "golem",
         2
        ],
        [
         "knight",
         2
        ],
        [
         "bat",
         5
        ]
       ]
      ],
      "tip": "Climb! You don't have to break every warden. Coyle is counting your shots."
     }
    },
    [
     "nar",
     "{N} comes out at the top of the tower fourth of six. Davy is fifth, holding a pane of glass over his head with rubble bouncing off it. Langley is first, smoking at the shoulders, very pleased."
    ],
    [
     "nar",
     "Behind them, the last warden on the last landing comes apart. The steps fold up under it and grind it to gravel. It goes down the middle of the tower in a long, rattling scream of stone."
    ],
    [
     "nar",
     "Below, in the family stand, a pigeon-coloured woman and a girl with surprised eyebrows are on their feet, shouting. Nobody else is shouting for fourth. They don't care. They shout louder."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "Fourth. Forty-one seconds. Average."
    ],
    [
     "me",
     "Thank you, sir."
    ],
    [
     "ka_coyle",
     "Stop thanking me for insults, Vey. It's getting strange."
    ],
    [
     "nar",
     "Later, Thorne climbs in heat one. He doesn't climb. He calls a crack of lightning up the middle of the tower and rides the wind it makes, step to step, like a leaf going up a drain the wrong way. Nineteen seconds. The hill stand stands up. The parasol goes up and down like a happy flag."
    ],
    [
     "think",
     "Nineteen seconds. I could do it in fifteen. I could do it in ten, if I shot the wardens from the bottom."
    ],
    [
     "think",
     "I'm never going to be allowed to find out. That's fine. That's the deal."
    ],
    {
     "bg": "kbproving"
    },
    {
     "L": "me",
     "R": "ka_kestrel"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Trial two is the Ring. A chalk circle in the middle of the court. You stand in it alone for seventy seconds while the Pens send things at you. Points for staying in the circle, points for what you drop."
    ],
    [
     "nar",
     "At the edge of the circle, on a stool, sits Tutor Kestrel. With the listening plate on her knees."
    ],
    [
     "think",
     "Of course."
    ],
    [
     "nar",
     "Davy goes before {N}. Things come out of the Pens gate fast, low and hungry. Davy's glass holds for four seconds, then five, then it cracks, and something gets through and opens his arm from the elbow to the wrist."
    ],
    [
     "nar",
     "He doesn't leave the circle. He holds the bleeding arm up, makes another pane with the other hand, and stays. Seventy seconds. When the horn goes, he sits down in the chalk very suddenly, like his legs were let go of."
    ],
    {
     "R": "ka_haddow"
    },
    [
     "ka_haddow",
     "I'm fine. Ow. I'm fine. It's mostly sleeve."
    ],
    [
     "nar",
     "It isn't mostly sleeve. The nurse wraps it while he talks to her about her shoes."
    ],
    {
     "R": "ka_kestrel"
    },
    [
     "ka_kestrel",
     "Vey. Circle."
    ],
    {
     "if": "kb_kest_yes",
     "then": [
      [
       "think",
       "Tuesday's lesson. The plate hears the first shot loudest. Breathe out before. Shoot on the out-breath. Small, steady, boring."
      ],
      [
       "ka_kestrel",
       "Remember what we said about breathing."
      ]
     ],
     "else": [
      [
       "think",
       "No lessons. Just guessing. Keep it small and hope the plate is having a lazy day."
      ],
      [
       "ka_kestrel",
       "Take your time. Seventy seconds is longer than it sounds."
      ]
     ]
    },
    {
     "battle": {
      "id": "kb12b2",
      "name": "The Ring",
      "area": "kbproving",
      "tier": 4,
      "mission": "hold",
      "time": 70,
      "witness": "ka_kestrel",
      "waves": [
       [
        [
         "wolf",
         4
        ],
        [
         "spider",
         4
        ]
       ],
       [
        [
         "wolf",
         5
        ],
        [
         "bat",
         5
        ]
       ],
       [
        [
         "spider",
         5
        ],
        [
         "wolf",
         4
        ],
        [
         "ogre",
         1
        ]
       ]
      ],
      "tip": "Hold the ring for 70 seconds. Kestrel's plate is listening. Small shots only."
     }
    },
    [
     "nar",
     "The big one comes in last, a pen-ogre with a ring through its nose and a chain still hanging off it. The last two-shot mote goes into its eye. It stands there for a second, very surprised, and then the back of its head isn't there any more, and it falls forward across the chalk line."
    ],
    [
     "nar",
     "The keepers drag it out by the chain. It leaves a long dark smear across the court. The hill stand says 'eugh'. The Vey bench says 'YES'."
    ],
    [
     "nar",
     "Kestrel looks down at the plate on her knees. She looks at it for a long time."
    ],
    [
     "ka_kestrel",
     "Seventy seconds. In the circle. Well done, Mr. Vey."
    ],
    [
     "nar",
     "She doesn't write anything down. Somehow that's worse."
    ],
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At the end of day one, they repaint the big board. A clerk on a ladder does it by hand, with a pot of gold paint, very slowly, enjoying the power."
    ],
    [
     "nar",
     "Thorne stays first. Langley climbs to ninth. {N}'s name goes up, and up, and stops."
    ],
    [
     "nar",
     "Forty-sixth."
    ],
    [
     "nar",
     "Then the clerk moves Davy's. It goes up six places, and stops on fifty-first. The first place in the bottom ten. One place from safe."
    ],
    [
     "ka_haddow",
     "Fifty-one. That's good, right? That's six better."
    ],
    [
     "me",
     "It's good."
    ],
    [
     "ka_haddow",
     "You said that in the gentle voice."
    ],
    [
     "nar",
     "Davy's arm is wrapped to the shoulder. He keeps wiggling his fingers to check they're there."
    ],
    [
     "ka_haddow",
     "Tomorrow's the secret trial. I'll be fine. I'll be extremely fine. I'll be so fine they'll write songs about how fine I was."
    ],
    {
     "bg": "kapens"
    },
    {
     "L": "me",
     "R": null
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "On the way out, {N} goes the long way, past the yard. A wagon is backing up to the Pens gate. Two men with chains. A professor in a long coat he's never seen, carrying a lamp with a blue flame."
    ],
    [
     "nar",
     "They go down. They don't come back up while he watches. And from somewhere under his feet, through the stone, comes the hum. Louder than last week. Much louder."
    ],
    [
     "nar",
     "It sounds like something that has been asleep for a long time, and has just heard its name."
    ],
    {
     "bg": "room"
    },
    {
     "L": "me",
     "R": "maren"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At home, Mom makes the good soup. The good soup is the normal soup with an extra onion and a speech."
    ],
    [
     "maren",
     "Fourth on the stairs. Seventy seconds in that circle. With a beast the size of a wardrobe. I didn't breathe the whole time. Pia had to tell me to breathe."
    ],
    {
     "R": "pia"
    },
    [
     "pia",
     "I had to poke her. Twice. Once in the ear."
    ],
    {
     "R": "maren"
    },
    [
     "maren",
     "And the people in the tent, with the parasol. Did you see their faces when you stopped that thing? Like someone had put salt in their tea."
    ],
    [
     "me",
     "It was a small beast."
    ],
    [
     "maren",
     "It was not a small beast. I have eyes. I'm sick, not blind."
    ],
    [
     "nar",
     "She looks at him over the pot, a long look, the kind mothers keep for when they know there's more and have decided not to ask yet. Then she gives him the biggest piece of bread, which is a different kind of question."
    ],
    [
     "nar",
     "He's meant to sleep from four to nine. He lies on the trunk with his eyes shut and watches the hum go round and round behind them."
    ],
    [
     "nar",
     "At nine, there's a knock. It's Wex, with a message, because Wex will carry anything for a copper."
    ],
    {
     "R": "wex"
    },
    [
     "wex",
     "Bran says don't come tonight. He says he'll do Five on his own, and if you show up he'll push you in the channel. He said 'lovingly'. That cost me extra to remember."
    ],
    {
     "R": "pia"
    },
    [
     "pia",
     "Pay him in soup."
    ],
    [
     "nar",
     "{N} pays him in soup. Wex eats it on the stairs, very loudly, like a review."
    ],
    {
     "gain": {
      "xp": 160
     }
    },
    [
     "log",
     "Day one. Stair: fourth of six. Ring: seventy seconds, stayed in. Kestrel didn't write anything down."
    ],
    [
     "log",
     "Board: me 46th. Davy 51st. That's one place inside the bottom ten."
    ],
    [
     "log",
     "Mom brought water in a jar with a bad lid. It leaked on Pia. Pia didn't even notice. She was shouting."
    ],
    [
     "think",
     "Professor with a blue lamp went down into the Pens with men carrying chains."
    ],
    [
     "think",
     "Third trial tomorrow. Nobody knows what it is. I think I do."
    ]
   ]
  },
  {
   "id": "kb13",
   "act": 1,
   "ord": 6.5,
   "title": "The Third Trial",
   "req": 10,
   "blurb": "Day two. The secret trial comes up out of the ground on chains.",
   "steps": [
    {
     "bg": "kbproving"
    },
    {
     "L": "me",
     "R": "ka_coyle"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Tuesday. Day two. There's a new thing in the middle of the Proving Court. A square of iron rings set into the stone, and a big trapdoor beside it, with chains running down into the dark."
    ],
    [
     "nar",
     "The stands are fuller than yesterday. People love a secret. People love it even more when it might bite someone."
    ],
    [
     "ka_coyle",
     "Trial three. The Count. You go in pairs. Something is brought up. You keep it inside the iron square for sixty seconds. The professors measure how it takes your magic. You don't need to understand that part. You need to not leave the square."
    ],
    [
     "nar",
     "Behind him, on a high chair, sits the man in the long coat from the wagon. The blue lamp is on a hook beside him. He has a book open on his knee and he hasn't looked up once."
    ],
    [
     "ka_coyle",
     "Pairs are drawn by lot. No swaps. No crying."
    ],
    [
     "nar",
     "A clerk pulls names out of a brass pot. Haddow with a tall girl called Brisk. Langley with a boy who is already sweating. And then:"
    ],
    [
     "ka_coyle",
     "Thorne. And Vey."
    ],
    [
     "nar",
     "The hill stand makes a sound like someone found a hair in their soup."
    ],
    {
     "R": "ka_thorne"
    },
    [
     "ka_thorne",
     "Stay behind me. Don't shoot unless I say. And please don't get eaten. It would make my number look strange."
    ],
    [
     "me",
     "I'll try. For your number."
    ],
    [
     "ka_thorne",
     "Good."
    ],
    [
     "nar",
     "He means it. That's the worst part. He isn't being mean. He just really cares about his number."
    ],
    {
     "bg": "kbproving"
    },
    {
     "music": "boss"
    },
    [
     "nar",
     "The chains start to move. Four keepers lean on a big wheel, and up out of the trapdoor, one slow link at a time, comes the thing from under the Pens."
    ],
    [
     "nar",
     "It's long and low, like a crocodile built by a locksmith. Its back is made of plates. Brass plates, the same kind as the measuring plates at the Registry. Hundreds of them, overlapping like fish scales, green with age, some of them still stamped with old names."
    ],
    [
     "think",
     "It eats them. They've been feeding it old measuring plates. For years."
    ],
    [
     "nar",
     "Its eyes are shut. It hums. The same note as the door. The same note as test day. Every hair on {N}'s arms stands up and stays up."
    ],
    [
     "nar",
     "His right palm burns. He shoves it in his pocket so hard the seam rips."
    ],
    [
     "ka_thorne",
     "Ugly. Fine. Sixty seconds."
    ],
    [
     "nar",
     "Thorne puts his hand up. The sky over the court goes a bit darker, and a thin, white crack of lightning comes down out of nothing and hits the beast right between the eyes."
    ],
    [
     "nar",
     "It opens its eyes. Its plates light up, all of them at once, like a city at night. It drinks the lightning. You can see it go down its back in a white ripple."
    ],
    [
     "nar",
     "Then it lifts its head, and pulls."
    ],
    [
     "nar",
     "The first chain snaps. The end of it whips across the court and takes the chain-keeper at the wheel across the middle. He's there, and then he's in two places, and then the second chain goes."
    ],
    [
     "nar",
     "The stands scream. Steam comes out from between the plates in a hot white roar. And under the screaming, the trapdoor gate to the Pens is jammed open, and the other animals down there have heard the noise."
    ],
    {
     "R": "ka_coyle"
    },
    [
     "ka_coyle",
     "CLEAR THE COURT! Everybody OUT!"
    ],
    [
     "nar",
     "Coyle shoves the air with both hands. A whole row of students goes flying backwards out of the square, safe. Then the beast's tail comes round and hits Coyle instead. He goes over the barrier and doesn't get up."
    ],
    [
     "nar",
     "A wave of boiling water from the steam vents sprays toward the family stands. Toward the end of a bench, and a view of a pillar."
    ],
    [
     "nar",
     "Davy is already there. He's running along the stand rail with one good arm, throwing panes of glass in the air, one after another, and the boiling spray hits the glass and slides off, and Mom and Pia are behind it, white and wet and fine."
    ],
    [
     "think",
     "Davy. Davy, you absolute idiot. Thank you."
    ],
    [
     "nar",
     "Thorne is still in the square. On his knees. His hand is still up. There's nothing coming out of it. The beast drank all of it. He looks, for the first time since {N} met him, like a sixteen-year-old."
    ],
    [
     "ka_thorne",
     "It took it. It took ALL of it."
    ],
    [
     "nar",
     "Pen beasts are pouring out of the jammed gate. Between {N} and Thorne is the whole court, full of teeth."
    ],
    {
     "battle": {
      "id": "kb13b1",
      "name": "Across the Court",
      "area": "kbproving",
      "tier": 5,
      "mission": "escape",
      "time": 45,
      "waves": [
       [
        [
         "wolf",
         5
        ],
        [
         "spider",
         4
        ]
       ],
       [
        [
         "wolf",
         4
        ],
        [
         "ogre",
         1
        ],
        [
         "bat",
         5
        ]
       ],
       [
        [
         "spider",
         5
        ],
        [
         "wolf",
         5
        ]
       ]
      ],
      "tip": "Get across the court to Thorne! The steam is hiding you. Use it."
     }
    },
    [
     "nar",
     "{N} gets there. Behind him, a pen-wolf goes under the beast's front foot and comes out flat."
    ],
    [
     "nar",
     "The steam is everywhere now. A thick white wall around the square. The stands can't see in. The professor's blue lamp is just a smudge."
    ],
    [
     "think",
     "Nobody can see. Nobody but him."
    ],
    [
     "ka_thorne",
     "Get out, Vey. You can't do anything. You're an E-minus. It'll eat you in one go."
    ],
    [
     "me",
     "Then it'll be full and you can leave."
    ],
    [
     "ka_thorne",
     "That's not funny."
    ],
    [
     "me",
     "It's a bit funny."
    ],
    [
     "nar",
     "The beast turns. It looks at the two of them, the empty boy and the boy with his hand in his pocket. The plates on its back go from white to gold. It's still hungry."
    ],
    [
     "think",
     "It eats magic. Then don't feed it. Hit it where there's no brass."
    ],
    [
     "think",
     "No counting today."
    ],
    {
     "battle": {
      "id": "kb13b2",
      "name": "Brassback",
      "area": "kbproving",
      "tier": 5,
      "mission": "protect",
      "protect": "ka_thorne",
      "witness": "ka_thorne",
      "boss": "kb_brassback",
      "waves": [],
      "tip": "Boss! Keep it off Thorne. It drinks your shots on its plates. Hit the soft gaps."
     }
    },
    [
     "nar",
     "The beast rears up. Under its chin, where the plates stop, there's a strip of pale skin as wide as a hand."
    ],
    [
     "nar",
     "At the same moment, behind {N}, Thorne finds one last spark. Just one. He throws it."
    ],
    [
     "nar",
     "{N}'s Lancet goes in under the chin at the exact moment the spark hits the beast's back. In the steam, from the stands, all anyone sees is one flash."
    ],
    [
     "nar",
     "The beam goes up through the soft throat and into the place where the beast keeps all the magic it has ever eaten. Thirty years of it. Every name on every plate."
    ],
    [
     "nar",
     "It doesn't die quietly. It boils. The brass on its back goes red, then white, and then the plates start popping off one by one like buttons on a fat man's coat, each one shooting away hot and screaming. Steam pours out of the holes. The inside of it comes out with the steam."
    ],
    [
     "nar",
     "It falls on its side and splits along its back like a kettle left on the fire. The last plate rolls across the court, wobbles, and falls over at Thorne's knees."
    ],
    [
     "nar",
     "It has a name stamped on it. A worn one. {N} can't read it. He doesn't want to."
    ],
    {
     "music": "story"
    },
    [
     "nar",
     "The steam starts to clear. The stands come back into view, one row at a time. People are standing. People are pointing at the square."
    ],
    [
     "nar",
     "At Thorne. On his knees, hand up, right where the flash came from."
    ],
    [
     "nar",
     "Somebody starts to clap. Then everyone does. The hill stand loudest. The parasol is waving like it's trying to take off."
    ],
    [
     "ka_thorne",
     "...That wasn't me."
    ],
    [
     "me",
     "Your hand's up. Their eyes are open. Seems like you to me."
    ],
    [
     "ka_thorne",
     "I had nothing left. I KNOW I had nothing left."
    ],
    [
     "me",
     "Then you're very lucky. Congratulations."
    ],
    [
     "nar",
     "Thorne looks at {N}'s pocket. At his right hand in it. For a long, long time."
    ],
    [
     "nar",
     "He doesn't say anything. He gets up and lifts his hand to the stands, because that's what the number needs. His face doesn't match his hand at all."
    ],
    [
     "nar",
     "Over the barrier, the nurses are lifting Coyle onto a door. His leg points the wrong way. He's awake, and swearing at them in a calm, organised voice, in alphabetical order."
    ],
    [
     "nar",
     "They cover the chain-keeper with a sheet. Two sheets. He needs two."
    ],
    [
     "nar",
     "Up on the high chair, the professor in the long coat is writing very fast. He still hasn't looked up. The blue lamp beside him has gone out."
    ],
    {
     "gain": {
      "xp": 260
     }
    },
    [
     "log",
     "Third trial: they brought something up from under the Pens. It ate magic. It had measuring plates for skin."
    ],
    [
     "log",
     "It killed the chain-keeper. Coyle's leg is broken. Davy stopped boiling water from hitting Mom and Pia with one arm."
    ],
    [
     "log",
     "It's dead. The steam hid everything. Everybody thinks it was Thorne."
    ],
    [
     "think",
     "Thorne knows it wasn't."
    ],
    [
     "think",
     "He looked at my pocket. Not my face. My pocket."
    ]
   ]
  },
  {
   "id": "kb14",
   "act": 1,
   "ord": 6.6,
   "title": "Thirty-Eighth",
   "req": 10,
   "blurb": "The clerk climbs the ladder again. Someone in the gallery has a notebook.",
   "steps": [
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Wednesday. The court is shut. There are men on it with mops and a cart, and nobody is allowed to ask what the cart is for."
    ],
    [
     "nar",
     "The whole first year is in the great hall. The clerk is on his ladder again, with a pot of gold paint and the face of a man who has waited all year for this."
    ],
    [
     "ka_haddow",
     "I can't look. I'm doing the not-looking thing again. Tell me in the gentle voice."
    ],
    [
     "nar",
     "His arm is in a sling now. He has drawn a small face on the sling. It's meant to be brave. It looks worried, like him."
    ],
    [
     "nar",
     "The Count was cancelled after the beast. So the clerk reads out the rules for that first. Pairs who entered the square get the pair's mark. And there's an extra line, added in fresh ink this morning: 'Marks for courage, given by the Drill Master, for those who acted well in the emergency.'"
    ],
    [
     "nar",
     "Thorne first. Of course. Nobody even breathes about it. Langley drops to eleventh. He says something about the steam being unfair. The steam doesn't care."
    ],
    [
     "nar",
     "Then {N}'s name. Thorne's pair mark carries it up, and up, past the forties, past the scuffed paint, past people who looked at him like a smell for three months."
    ],
    [
     "nar",
     "Thirty-eighth."
    ],
    [
     "think",
     "Thirty-eighth. Not top. Not bottom. Middle of the crowd. Bran is going to be insufferable."
    ],
    [
     "nar",
     "Then Davy. The courage marks. His name goes up from fifty-first, and keeps going."
    ],
    [
     "nar",
     "Forty-ninth."
    ],
    [
     "ka_haddow",
     "What? What happened? Did it go the wrong way? Is it bad? Say it in a normal voice, the gentle voice is scaring me now."
    ],
    [
     "me",
     "Forty-ninth. You're out of the bottom ten, Davy."
    ],
    [
     "nar",
     "Davy looks at the board. Then he sits down on the floor of the great hall, right where he is, like a puppet with the strings cut. People have to walk round him. He lets them."
    ],
    [
     "ka_haddow",
     "Out. Out of the bottom. My mum's going to cry. My mum cries at birds. She's going to cry so much at this."
    ],
    [
     "me",
     "You saved my mum and my sister. With one arm."
    ],
    [
     "ka_haddow",
     "It was mostly the glass. The glass did all the work. I just ran along. ...Was your mum okay? Was she cross about getting wet?"
    ],
    [
     "me",
     "She wants to adopt you."
    ],
    [
     "ka_haddow",
     "She can't. I'm too much. Everybody says."
    ],
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": "ka_coyle"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Coyle comes in on crutches. His leg is in a wooden splint from hip to heel. He walks like a clock with one hand missing, but he still walks to the front."
    ],
    [
     "ka_coyle",
     "The board is fixed for the year. The bottom ten will see the clerk. The rest of you will stop smiling, because it is a Wednesday and we have drill."
    ],
    [
     "nar",
     "He stops beside {N} on his way out. Not close. Just close enough."
    ],
    [
     "ka_coyle",
     "Thirty-eighth, Vey."
    ],
    [
     "me",
     "Yes, sir."
    ],
    [
     "ka_coyle",
     "I said the rules would sort it out. They did. I don't have to like how they did it."
    ],
    [
     "nar",
     "He looks at {N}'s right hand. Everyone keeps looking at his right hand this week. He's going to start wearing a glove."
    ],
    [
     "ka_coyle",
     "I was over the barrier with a broken leg. I couldn't see a thing in that steam. I want you to know that I know I couldn't see. And I want you to know I'll be watching very carefully next time, when I can."
    ],
    [
     "think",
     "That's not a threat. It's a weather report."
    ],
    {
     "bg": "kaboard"
    },
    {
     "L": "me",
     "R": null
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "There's a gallery along the top of the great hall. A narrow walkway, where people stand who want to watch without being watched."
    ],
    [
     "nar",
     "Today Tutor Kestrel is up there. With someone else."
    ],
    [
     "nar",
     "A woman with grey hair in a tight bun and a dark coat with gold trim. She has a notebook. A real notebook, thick, with a ribbon in it. She isn't writing. She's just holding it the way some people hold a cup of tea, to have something to do with their hands."
    ],
    [
     "nar",
     "She's watching the board. Then she's watching the floor. Then she's watching {N}."
    ],
    [
     "nar",
     "{N} goes up the side stairs to the library, because the library stairs go past the gallery, and because he can't help it."
    ],
    [
     "nar",
     "He hears Kestrel first. Very low. 'The plate didn't move on the Ring. Not once. Seventy seconds. Do you know how hard that is? I don't think I could do it.'"
    ],
    [
     "nar",
     "And the other woman. A dry voice, very precise, like someone cutting paper with a ruler. 'Then he's either very small, or very careful. Small doesn't kill a plate-eater.'"
    ],
    [
     "nar",
     "'Thorne killed it,' says Kestrel."
    ],
    [
     "nar",
     "'Thorne says so. Thorne also looks like he's been sick in a bucket since yesterday. I watched his face when they clapped. That's a boy who has been handed a coat that doesn't fit.'"
    ],
    [
     "nar",
     "{N} goes past. He doesn't slow down. He doesn't speed up. He reads a notice about lost umbrellas as if it's the most interesting thing in the city."
    ],
    [
     "nar",
     "Behind him, he hears a notebook open. The ribbon makes a tiny sound."
    ],
    [
     "nar",
     "And then nothing. She doesn't write a single word."
    ],
    [
     "think",
     "That's twice this week someone didn't write anything down. I've started to hate it more than writing."
    ],
    {
     "bg": "kayard"
    },
    {
     "L": "me",
     "R": "ka_thorne"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Thorne finds him behind the drill yard. Alone. No Langley. Thorne without Langley is like a bell without the clapper. It looks wrong."
    ],
    [
     "ka_thorne",
     "What are you?"
    ],
    [
     "me",
     "Thirty-eighth."
    ],
    [
     "ka_thorne",
     "Don't. I had NOTHING left, Vey. It drank everything. I was on my knees. And then there was a flash under its chin that wasn't the colour of my lightning. My lightning is white. That was gold."
    ],
    [
     "me",
     "Steam does funny things to light."
    ],
    [
     "ka_thorne",
     "Steam does not make an E-minus kill a beast that ate thirty years of measuring plates."
    ],
    [
     "nar",
     "{N} waits. Sometimes the best answer is a long gap, and you let the other person fall into it."
    ],
    [
     "nar",
     "Thorne doesn't fall in. He steps over it."
    ],
    [
     "ka_thorne",
     "I'm going to keep the credit. You know why? Because it's MY number, and my family is very interested in my number. And because if I tell them the truth, they'll ask what you are, and then you'll be gone, and I'll never find out."
    ],
    [
     "ka_thorne",
     "So I'm going to keep quiet. And I'm going to watch you. And one day you'll make a mistake, and I'll be there, and I won't need anybody's permission to understand it."
    ],
    [
     "me",
     "That's very romantic."
    ],
    [
     "ka_thorne",
     "Shut up."
    ],
    [
     "nar",
     "He walks away. Then he stops. He doesn't turn round."
    ],
    [
     "ka_thorne",
     "...It would have eaten me. Thank you. I'll never say it again, and if you tell anyone I said it, I'll say you're lying, and they'll believe me, because I'm first."
    ],
    {
     "bg": "kbculvert"
    },
    {
     "L": "me",
     "R": "bran"
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "10 PM. Culvert Five smells wrong. Not the normal wrong. A new wrong. Hot metal and old meat."
    ],
    [
     "bran",
     "They tipped something down the Pens drain this afternoon. Something big. In pieces. It's caught on the grate past the X."
    ],
    [
     "me",
     "How do you know it's past the X?"
    ],
    [
     "bran",
     "Because everything that lives in this drain is going past the X to eat it, and we're standing in the way."
    ],
    [
     "nar",
     "The water is full of eyes."
    ],
    {
     "battle": {
      "id": "kb14b1",
      "name": "The Smell Past the X",
      "area": "kbculvert",
      "tier": 5,
      "mission": "survive",
      "time": 60,
      "ally": "bran",
      "waves": [
       [
        [
         "spider",
         6
        ],
        [
         "bat",
         6
        ]
       ],
       [
        [
         "wolf",
         5
        ],
        [
         "slime",
         5
        ]
       ],
       [
        [
         "spider",
         5
        ],
        [
         "wolf",
         4
        ],
        [
         "wraith",
         3
        ]
       ]
      ],
      "tip": "Survive! Everything in the drain is hungry tonight. Bran is with you."
     }
    },
    [
     "nar",
     "When it's done, the channel is thick with what's left of them, and the water carries it all downhill toward the X, like a waiter bringing more food."
    ],
    [
     "bran",
     "Thirty-eighth, Pia told me. She told the whole stairwell. She told a cat."
    ],
    [
     "me",
     "It was luck."
    ],
    [
     "bran",
     "It was not luck. It was average. You did average so hard it went round the other side."
    ],
    [
     "nar",
     "He laughs. Then he looks at the dark past the X, where the smell is coming from, and stops laughing."
    ],
    [
     "bran",
     "Whatever's eating that thing down there, it's not something we've met. And it's getting fat."
    ],
    {
     "gain": {
      "xp": 220
     }
    },
    [
     "log",
     "Board fixed for the year. Me 38th. Davy 49th. Davy is safe. He sat on the floor and wouldn't get up."
    ],
    [
     "log",
     "Coyle on crutches. 'I'll be watching very carefully next time, when I can.'"
    ],
    [
     "log",
     "Kestrel in the gallery with a grey-haired woman with a notebook. Talking about me. Neither of them wrote anything."
    ],
    [
     "log",
     "Thorne knows. He's keeping quiet so he can keep watching. I think that's the nicest thing he's ever done, and it's still awful."
    ],
    [
     "think",
     "Something past the X is getting fat on the beast."
    ]
   ]
  },
  {
   "id": "kb15",
   "act": 1,
   "ord": 6.7,
   "title": "End of Term",
   "req": 10,
   "blurb": "A report card, a long goodbye, one more Friday, and something fat coming up the drain.",
   "steps": [
    {
     "bg": "kaclass"
    },
    {
     "L": "me",
     "R": "ka_kestrel"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Friday. Last morning of first term. The classroom windows are open, and a bird has come in to see what all the fuss was about. Nobody chases it. It's too nice a day to chase anything."
    ],
    [
     "nar",
     "Tutor Kestrel hands out the report cards. Each one is a stiff yellow card in an envelope with the Collegium seal on it, like a tiny letter from the king."
    ],
    [
     "nar",
     "{N} opens his under the desk. It says:"
    ],
    [
     "log",
     "Name: R. Vey. Seat: Bursary. Papers: E-minus. Projectile. Negligible."
    ],
    [
     "log",
     "Place after First Sitting: 38th of 60."
    ],
    [
     "log",
     "Attendance: present. Awake: sometimes."
    ],
    {
     "if": "kb_kest_yes",
     "then": [
      [
       "log",
       "Tutor's note: 'Breathes well. Keep breathing.'"
      ]
     ],
     "else": [
      [
       "log",
       "Tutor's note: 'Careful. Good. Stay careful.'"
      ]
     ]
    },
    [
     "nar",
     "He reads the note three times. Then he looks up. Kestrel is at the window, letting the bird out, and she doesn't look at him at all, which is how he knows she's thinking about him."
    ],
    [
     "nar",
     "The listening plate is on her desk. For the first time all term, it's quiet. Not silent. Just quiet. Like a dog that has stopped barking but is still standing at the door."
    ],
    [
     "think",
     "The beast is dead. The plate is quieter. Those two things might be friends. They might not."
    ],
    [
     "think",
     "I'm not going to think about it until after midwinter. That's my holiday."
    ],
    {
     "bg": "kagate"
    },
    {
     "L": "me",
     "R": "ka_haddow"
    },
    {
     "music": "story"
    },
    [
     "nar",
     "At noon, the whole first year floods out of the gate. Carriages for the hill families. Feet for everyone else."
    ],
    [
     "nar",
     "Davy walks {N} to the bottom of the hill. It's the wrong way for Davy. He does it anyway."
    ],
    [
     "ka_haddow",
     "A month. A whole month off. What will you do with a whole month?"
    ],
    [
     "me",
     "Sleep."
    ],
    [
     "ka_haddow",
     "For a month?"
    ],
    [
     "me",
     "I'll get up for meals. I'm not an animal."
    ],
    [
     "ka_haddow",
     "I'm going to help my mum paint the kitchen. She wants it yellow. I said yellow makes people angry. She said, 'Then you won't notice the difference.' My mum's very funny. Don't tell her. She'll get worse."
    ],
    [
     "nar",
     "At the bottom of the hill, where the clean stones stop and the city's normal dirty ones start, Davy stops."
    ],
    [
     "ka_haddow",
     "You know what I said, about not telling me secrets? I still mean it. But I want you to know that if you did tell me, I'd say it to a wall, and then I'd stand in front of the wall. Forever. Like a guard. That's all."
    ],
    [
     "me",
     "That's a lot of standing."
    ],
    [
     "ka_haddow",
     "I'm very good at standing. It's the only thing in drill I get top marks for."
    ],
    [
     "nar",
     "He holds out his good hand. {N} shakes it. Then Davy makes a tiny pane of glass in the air between them, the size of a playing card, and it hangs there for four seconds, catching the sun."
    ],
    [
     "ka_haddow",
     "It's a present. It doesn't last. That's the point. Bye, {N}."
    ],
    [
     "nar",
     "The glass cracks. Davy says 'sorry' to it. Then he walks back up the hill, waving with the sling."
    ],
    {
     "bg": "pit"
    },
    {
     "L": "me",
     "R": "wex"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Friday night. The Tannery Pit. Wex is on the door with his tin of tokens and his serious face."
    ],
    [
     "wex",
     "Mote's on third. Against the Brick. She's from the brickworks. That's where she got the name. And her teeth."
    ],
    [
     "me",
     "Any good?"
    ],
    [
     "wex",
     "She's undefeated. But she's only had one fight. So, kind of."
    ],
    [
     "nar",
     "Mote wins small. It takes four minutes, and both of them leave limping. The crowd boos, because it was a boring fight. That's exactly how {N} wanted it."
    ],
    [
     "nar",
     "Fifty-one coins. He washes them in a bucket in the alley. They still smell like the tannery. Everything he owns smells like the tannery now."
    ],
    {
     "bg": "kbculvert"
    },
    {
     "L": "me",
     "R": "bran"
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Saturday, 10 PM. Last shift of the week. Culvert Five. The hot-metal smell is still here, three days on. Stronger, if anything."
    ],
    [
     "bran",
     "Something's been eating that beast every night. Ate the drain-rats that went to eat it. Ate the things that ate the drain-rats. It's been working its way up the food chain."
    ],
    [
     "me",
     "Where are we on the food chain?"
    ],
    [
     "bran",
     "Near the top. I'd like to stay near the top. I'd hate to be food at my age."
    ],
    [
     "nar",
     "They stop at the X. The white paint is a bit greasy now. Past it, in the dark, there's a sound. Like a wet rope being pulled across stone. A very long rope."
    ],
    [
     "think",
     "We don't go past the X. That's the rule. The Collegium never signed the form. No form, no pay. No pay, no us."
    ],
    [
     "think",
     "But nobody said what to do if the thing past the X decides to come over the line."
    ],
    [
     "nar",
     "The water at the X goes very still. Then it rises, in a long hump, and something comes over the paint."
    ],
    [
     "nar",
     "An eel. A drain eel. They're normally the length of an arm. This one is the length of the tunnel. It's grey and bloated and glossy, and stuck all down its sides are little scraps of green brass, like it's been wearing the beast's plates as jewellery."
    ],
    [
     "nar",
     "Its mouth opens. It has more teeth than mouth. It hums. A thin, greedy little hum. Not the big note from under the Pens. A copy of it. Like a child singing a song it heard once through a wall."
    ],
    [
     "bran",
     "Lantern down, {N}. Both hands."
    ],
    [
     "me",
     "Both?"
    ],
    [
     "bran",
     "Nobody down here but me and a fat eel. And I'm not telling anyone. The eel isn't going to be in a state to."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "kb15b1",
      "name": "Past the X",
      "area": "kbculvert",
      "tier": 5,
      "mission": "boss",
      "boss": "kb_drowneel",
      "ally": "bran",
      "waves": [],
      "tip": "Boss! It dives and comes up where you aren't. Watch the water."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "The last shot goes into the open mouth and out the back of the head. The eel thrashes. It ties itself in a knot. It bites its own tail very hard, as if the tail was the one that did this, and then it goes slack, and the whole long body slides down into the channel."
    ],
    [
     "nar",
     "The water takes it downhill. It takes a long time. It's a lot of eel."
    ],
    [
     "nar",
     "Bits of brass come off it as it goes. They sink. One rolls up against {N}'s boot, a curl of green metal with half a name still stamped on it."
    ],
    [
     "nar",
     "He kicks it back over the X. It isn't his. It isn't anybody's any more."
    ],
    [
     "bran",
     "Well. That's done, then."
    ],
    [
     "me",
     "Odile's going to ask why we didn't report a giant eel."
    ],
    [
     "bran",
     "Report what? We never went past the X. The eel came to us. Eels don't sign forms."
    ],
    [
     "nar",
     "Bran sits down on the dry step and rubs his healed knee with the palm of his hand. Old habit. Then he holds out half a ginger biscuit, without looking, like always."
    ],
    [
     "bran",
     "First term done, eh? Thirty-eighth. Never got higher than nineteenth in anything, me. And that was a pie-eating contest. I was nineteen pies down when I stopped."
    ],
    [
     "me",
     "Out of how many?"
    ],
    [
     "bran",
     "Nineteen people. I won. I was being modest."
    ],
    {
     "bg": "room"
    },
    {
     "L": "me",
     "R": null
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Sunday morning. No school. No shift. Mom is still asleep in her chair. Pia is asleep with the report card on her chest. She stole it out of his coat to read it, then fell asleep holding it, like a cat with a stolen fish."
    ],
    [
     "nar",
     "{N} lifts the loose floorboard by the stove. Underneath, wrapped in an old sock, is the pit money. Three Fridays of it. One hundred and thirty-five coins."
    ],
    [
     "nar",
     "It's not two hundred and sixty. It doesn't need to be any more. He's 38th. The board is fixed for the year."
    ],
    [
     "think",
     "So what is it for?"
    ],
    [
     "nar",
     "He looks at Mom, asleep sitting up because lying down hurts. At the rent book on the shelf. At Pia's schoolbook, with the Collegium gate drawn on the inside cover, sixteen times."
    ],
    [
     "nar",
     "He knows what it's for."
    ],
    [
     "nar",
     "He puts the sock in his pocket. He'll put it in Mom's tin before she wakes up. And then she'll count it, because she counts everything. And then she'll ask where it came from."
    ],
    [
     "think",
     "I need a story. A good one. With drains in it."
    ],
    [
     "think",
     "I've got about an hour."
    ],
    {
     "gain": {
      "gold": 51,
      "xp": 300
     }
    },
    [
     "log",
     "End of first term. 38th of 60. Report card says what my papers say. Tutor wrote a note."
    ],
    [
     "log",
     "Davy gave me a present that lasted four seconds. Best present I've had all year."
    ],
    [
     "log",
     "Pit Friday: beat the Brick, small. 51. Pile is 135."
    ],
    [
     "log",
     "Big eel came over the X wearing bits of the beast. It's gone downhill now. We never went past the line."
    ],
    [
     "think",
     "Three weeks. School by day, drains by night, pit on Fridays. Still here."
    ],
    [
     "think",
     "Nobody said it would get easier. They just said it would keep going."
    ]
   ]
  }
 ],
 "jobs": [],
 "pits": []
});
})();
