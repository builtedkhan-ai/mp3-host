/* MEASURED - Part Two, act XXVII: The Flower, chapters 185-192. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
 "id": "a26",
 "cast": {},
 "bosses": {
  "a27_colossus": {
   "name": "The Tide Colossus",
   "title": "A walking tide with a wreck for bones",
   "draw": "golem",
   "bid": "a27_colossus",
   "hp": 201000,
   "dmg": 464,
   "spd": 55,
   "r": 70,
   "s": 4.8,
   "col": "#9fc8d0",
   "bul": "#e8f4ff",
   "pat": [
    "slam",
    "ring",
    "rain",
    "summon:rooteel",
    "beam",
    "spiral",
    "summon:rootspawn",
    "lunge"
   ]
  },
  "a27_crane": {
   "name": "Auditor Crane",
   "title": "A frightened man with a very long knife",
   "draw": "person",
   "cast": "p2_crane",
   "hp": 124200,
   "dmg": 474,
   "spd": 176,
   "r": 22,
   "s": 1.4,
   "col": "#eceae4",
   "bul": "#ffffff",
   "pat": [
    "lunge",
    "fan",
    "teleport",
    "chase",
    "beam",
    "ring",
    "spiral",
    "fan"
   ]
  },
  "a27_petal": {
   "name": "The Petal Knight",
   "title": "The heart's last guard, and the most afraid",
   "draw": "wraith",
   "bid": "a27_petal",
   "hp": 208500,
   "dmg": 477,
   "spd": 90,
   "r": 62,
   "s": 4.4,
   "col": "#fff2c8",
   "bul": "#ffe9a0",
   "pat": [
    "fan",
    "beam",
    "ring",
    "summon:petalguard",
    "lunge",
    "spiral",
    "rain"
   ]
  }
 },
 "chapters": [
  {
   "id": "c185",
   "act": 27,
   "title": "Bloom",
   "req": 100,
   "blurb": "Out on the edge of the world, something is opening.",
   "steps": [
    {
     "title": "Bloom"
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
     "At dawn the stem is still there."
    ],
    [
     "nar",
     "It stands on the edge of the world like a needle of gold, so tall the top of it is lost in cloud. It doesn't flicker. It doesn't sway. It just stands, very straight, very bright, out where the sea used to meet the sky. When the sun comes up behind it, the sun looks small."
    ],
    [
     "nar",
     "Nobody on the hill has slept. People sat on their doorsteps all night with blankets round their shoulders, watching it grow. Children asked if it was a lamp. Their parents said yes, because nobody had a better word. A very big lamp, a long way off. Go to sleep. Nobody did."
    ],
    [
     "nar",
     "Hanne has three notebooks open on the Collegium steps and a brass tube to her eye. She's been doing sums since midnight. Her face is grey with it."
    ],
    [
     "hanne",
     "It's eleven miles off. Maybe twelve. And it's taller than any mountain on any chart I've got. It went up four hundred feet an hour all night. Then at sunrise it stopped."
    ],
    [
     "me",
     "Stopped growing?"
    ],
    [
     "hanne",
     "Stopped growing up. Look at the top."
    ],
    [
     "nar",
     "She gives him the tube. He puts it to his eye. It takes a moment to find it, high in the cloud."
    ],
    [
     "nar",
     "At the top of the stem, there's a bud. Closed. Shaped like a fist, or a heart, or a sleeping bird with its head under its wing. And it's swelling. Slowly. Like something taking one long breath in."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is on the step below, looking at the stem without any tube. He doesn't need one. He's looking at it the way you look at a face you used to know."
    ],
    [
     "a8_aran",
     "That's where I rowed to."
    ],
    [
     "nar",
     "{N} turns."
    ],
    [
     "a8_aran",
     "Not that. There was no stem then. But that's the place. Right there, under it. I'd know the water anywhere. It's the only spot in the sea that never moves."
    ],
    [
     "me",
     "Dad. When?"
    ],
    [
     "a8_aran",
     "Before you were born. Later. Not now."
    ],
    {
     "bg": "shoresharbour"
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
     "In the morning {N} goes down to the Present."
    ],
    [
     "nar",
     "She's tied up at the inner quay with the water halfway up her mooring posts. Pim is on deck in his oilskins, with a mug of something hot in one hand and a hammer in the other, doing nothing with either. Just looking at the stem."
    ],
    [
     "a3_pim",
     "I know what you're going to ask."
    ],
    [
     "me",
     "I haven't asked anything."
    ],
    [
     "a3_pim",
     "You've got the face. Your dad had it too, once, a long time ago, on this same quay. He wanted a boat that could go a long way and not ask questions."
    ],
    [
     "me",
     "Did you give him one?"
    ],
    [
     "a3_pim",
     "I lent him my second-best. He brought it back with the oars cracked and never said where he'd been. I didn't ask. I'm not asking you either."
    ],
    [
     "nar",
     "He drinks from the mug."
    ],
    [
     "a3_pim",
     "She'll go. When the wind comes back, or the sea does, or whatever's going to happen happens. She'll go anywhere you point her. She's been round the world twice with your lot on board, and I've stopped expecting to get her back clean."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin is on the harbour wall in her blanket, with the brass tube. She's watching the ring of white ships round Crane's flagship."
    ],
    [
     "p2_tamsin",
     "They're getting ready to move. Look. Oars out on every one. Crane has known for a long time where the stem would come up. He's been waiting for it like a man waits for a ferry he's already paid for."
    ],
    [
     "me",
     "Can he get there? There's no wind."
    ],
    [
     "p2_tamsin",
     "Unfortunately, he has Keepers. He always has Keepers."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "At noon, the Flower opens."
    ],
    [
     "nar",
     "There's no sound. That's the worst part. It's so big, and it makes no sound at all. The bud at the top of the stem just comes apart, slowly, petal by petal, and every petal is bigger than the Saltgate, white and gold and see-through, like light poured into a glass. They spread out across the sky. The shadow of them comes across the sea, and over the harbour, and over the hill, and the whole city goes cool and dim, like evening at midday."
    ],
    [
     "nar",
     "And the sea moves."
    ],
    [
     "nar",
     "For seven days it's been still as a floor. Now, all at once, it starts to flow. Out. Away from the shore. Toward the stem. The whole harbour starts sliding past the quay like a river, faster and faster, dragging at the anchors. The two hundred ships of the shores groan on their ropes. One of the reed boats tears loose and goes spinning out through the harbour mouth, and its crew jump for the steps."
    ],
    [
     "nar",
     "And the water doesn't go down. It goes out, and it comes up. Both at once. Hanne is screaming numbers. Everything that lives under the sea is coming up with it, onto the steps, into the crowd, washed up in heaps."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c185b1",
      "name": "The Sea Leans",
      "area": "shoresharbour",
      "tier": 93,
      "mission": "survive",
      "style": "flood",
      "rise": 55,
      "dryMin": 240,
      "time": 55,
      "waves": [
       [
        [
         "rootspawn",
         24
        ],
        [
         "rooteel",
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
         14
        ]
       ],
       [
        [
         "rootspawn",
         30
        ],
        [
         "rooteel",
         8
        ]
       ]
      ],
      "tip": "The sea is pouring toward the stem and rising at the same time. Stay on the dry ground as it shrinks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last eel is washed up the harbour steps by the current and can't get back down. It thrashes on the stones at {N}'s feet, as long as a rowing boat. He doesn't have the strength left for anything clever. He drops on it with both knees, right behind the head, and the head comes off the body with a wet snap, and goes on biting at nothing for a while on the step on its own."
    ],
    [
     "nar",
     "Ulla's dogs won't go near it. Biscuit sits down and refuses."
    ],
    [
     "nar",
     "The ships are holding. Just. Bran and the bell-city sailors have run extra chains from every mast to the iron rings in the harbour wall, and the whole packed raft of them is straining out toward the stem like dogs on leads."
    ],
    [
     "nar",
     "Out past the harbour mouth, the ring of white ships isn't holding. It isn't trying to. Crane's ten ships have let the current take them, all together, in a neat line, oars out and glowing white underneath, like beetles walking on the water. Heading for the stem. Not hurrying. They don't have to. The whole sea is carrying them there."
    ],
    [
     "nar",
     "Tamsin watches them go through the brass tube until they're too small to see."
    ],
    {
     "if": "p2_deep_gave",
     "then": [
      {
       "music": "sad"
      },
      [
       "nar",
       "The Deepling goes past the end of the quay, swimming out with the current. It's slower than it should be. The wound in its side has healed over pale."
      ],
      [
       "nar",
       "As it passes the steps it rolls a little, and its huge eye finds {N}. Its lights go slow, slow, fast. Then it lifts the long pale fin, open, palm up, just for a moment. And it's gone, out through the harbour mouth, toward the stem, with every other living thing in the sea."
      ]
     ],
     "else": [
      {
       "music": "sad"
      },
      [
       "nar",
       "The Deepling goes past the end of the quay, swimming out with the current. It doesn't look at the city. Its lights are going slow, slow, fast, the same three pictures over and over, all the way out through the harbour mouth, toward the stem, with every other living thing in the sea."
      ]
     ]
    },
    [
     "log",
     "The stem stopped growing at sunrise. At noon the Flower opened. It made no sound."
    ],
    [
     "log",
     "The sea started to flow toward it. Out and up at the same time."
    ],
    [
     "log",
     "The Deepling swam out to it with everything else."
    ],
    {
     "gain": {
      "gold": 5400,
      "xp": 18200
     }
    },
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "The rest of the day the city moves its life uphill again. Everyone carries something. Mom carries the big soup pot on her hip with Pia's green scarf tied round the handle, and doesn't say why, and {N} doesn't ask."
    ],
    [
     "nar",
     "They set up the Giving Table on the Collegium lawn. People come. Quill's plate is on the end of it, humming, and the queue goes down the hill and round the corner."
    ],
    [
     "maren",
     "Your father told me where he rowed to. Years ago. The night he came home with his hands like ice."
    ],
    [
     "me",
     "He won't tell me."
    ],
    [
     "maren",
     "He will. When he's ready. He's a slow man with a fast boat. Always has been."
    ],
    [
     "nar",
     "She puts a bowl in his hands."
    ],
    [
     "maren",
     "Eat. Whatever's out there, it's not going anywhere before you finish your soup."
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
     "At dusk Teo comes running up the Collegium steps, two at a time, with chalk all over his face where he's wiped it with his hand."
    ],
    [
     "teo",
     "The wall."
    ],
    [
     "nar",
     "That's all he says. He doesn't need to say more."
    ],
    [
     "nar",
     "They run down to the top of Lamp Street, where you can see over the roofs to the great sea wall. The wall that's held the Saltgate for six hundred years. The wall the white engine was drinking children to hold."
    ],
    [
     "nar",
     "The sea is at the top of it. Level with the stones. The tide is sitting on the very lip of the wall, flat, gold with the light from the Flower, like water filled to the brim of a cup."
    ],
    [
     "nar",
     "One more finger, and it pours over."
    ]
   ]
  },
  {
   "id": "c186",
   "act": 27,
   "title": "The Rising Sea",
   "req": 100,
   "blurb": "The sea comes over the wall, and the wall is just stone now.",
   "steps": [
    {
     "title": "The Rising Sea"
    },
    {
     "bg": "charter"
    },
    {
     "music": "tense"
    },
    {
     "L": "me",
     "R": "bran"
    },
    [
     "nar",
     "The sea comes over the wall at eight o'clock that night."
    ],
    [
     "nar",
     "Not in a wave. In a sheet. Thin and smooth and gold with Flower-light, pouring over the top of the old stones all along the wall at once, like water running over the edge of a full bath. It falls into the streets behind the wall with a long soft hiss that never stops."
    ],
    [
     "nar",
     "By nine, Lamp Street is a river. By ten, it's up to the windowsills in the lower town."
    ],
    [
     "nar",
     "Bran has every pair of hands in the Saltgate filling sacks. Sand, shingle, flour, anything heavy. The shore crews are carrying them up to the wall in long lines, passing them hand to hand, shouting in thirty-one languages. Bran stands at the top of the wall stairs, soaked to the waist, taking every sack as it comes and slamming it down into the gap."
    ],
    [
     "bran",
     "More! Faster! It's not stopping!"
    ],
    [
     "me",
     "It's not going to stop, Bran."
    ],
    [
     "bran",
     "I know. Bring sacks anyway."
    ],
    [
     "nar",
     "{N} stands on the wall with the water running over his boots and looks out. The sea outside is gold and flat and high and pulling, all of it, toward the stem on the edge of the world. And rising. Always rising."
    ],
    [
     "nar",
     "The wall is six hundred years old. For most of those years, it's been held. First by the Saltmere dead, without being asked, counted into the stones. Then by the white engine on the hill, drinking children. {N} broke the engine. He set the dead free."
    ],
    [
     "nar",
     "Now it's just a wall. Just stone."
    ],
    {
     "L": "me",
     "R": "p2_hester"
    },
    [
     "nar",
     "Then the stone under his hand goes warm."
    ],
    [
     "nar",
     "He looks down. In the wet face of the wall, between two big blocks, there's a light. Pale gold. It comes up out of the stone the way breath comes up on a cold window, and it takes a shape. A woman, folded into the wall, with her arms crossed over her apron. Like Mom, when the washing's been done right."
    ],
    [
     "p2_hester",
     "You took that engine off us, love."
    ],
    [
     "me",
     "Hester."
    ],
    [
     "p2_hester",
     "Two hundred years we held this wall, and nobody asked us once. They just put us in and counted. Then you came down the pipe and you said no, and pulled the plug, and we were free. First time since we drowned."
    ],
    [
     "nar",
     "She looks out at the sea, the way it's pouring over."
    ],
    [
     "p2_hester",
     "Thing is, we built this wall. Saltmere folk. Before the water came. My father laid the bottom course with his own hands. It's ours."
    ],
    [
     "me",
     "I'm not going to put you back in it."
    ],
    [
     "p2_hester",
     "I know you're not. That's why I'm here. Go on, then. You know how. You've learned now."
    ],
    [
     "nar",
     "{N} doesn't understand. And then he does."
    ],
    [
     "nar",
     "She's waiting to be asked."
    ],
    {
     "choice": [
      {
       "t": "Ask Hester. Let her ask the others.",
       "note": "You asked Hester, and she asked the Saltmere dead.",
       "set": {
        "p2_wall_hester": 1
       },
       "steps": [
        [
         "me",
         "Hester Vey. Will you hold the wall? Not because you're counted. Because I'm asking. And you can say no."
        ],
        [
         "nar",
         "Hester smiles. It's Mom's smile, exactly, two hundred years early."
        ],
        [
         "p2_hester",
         "Took you long enough. Wait there."
        ],
        [
         "nar",
         "She goes back into the stone. For a moment there's nothing. Then, all along the wall, in the dark, lights start to come up out of the wet stones. One, and three, and a hundred. Hester's asking them. One by one. In her own way, which seems to involve some shouting."
        ]
       ]
      },
      {
       "t": "Ask every one of them yourself. By name.",
       "note": "You asked the Saltmere dead yourself, by name.",
       "set": {
        "p2_wall_names": 1
       },
       "steps": [
        [
         "me",
         "Tell me their names. I'll ask them."
        ],
        [
         "nar",
         "Hester gives him the names from inside the stone, one at a time, low, the way you'd read out a shopping list."
        ],
        [
         "nar",
         "He walks along the top of the wall with the water running over his boots, and he puts his hand on the stones, and he asks. Name by name."
        ],
        [
         "me",
         "Ruth Hollis. Will you hold? Tom Vey. Will you? Will you, Mary Cotter? Will you?"
        ],
        [
         "nar",
         "It takes him an hour. His voice goes. But behind him, all along the wall, in the dark, lights are coming up out of the stones. One for every name. Every one of them saying yes."
        ]
       ]
      }
     ]
    },
    {
     "music": "story"
    },
    [
     "nar",
     "Two thousand and eleven of them."
    ],
    [
     "nar",
     "They come up out of the wall and stand on the top of it, pale and gold, side by side, shoulder to shoulder, from the harbour tower to the cliffs. Fishermen and laundresses and children. A baker still in his apron. An old man with a pipe. They take each other's hands."
    ],
    [
     "nar",
     "And the sea stops pouring over."
    ],
    [
     "nar",
     "It doesn't go back. It sits there, at the very lip of the stones, full and gold and heavy, and it doesn't come any further. Like it's hit glass."
    ],
    [
     "nar",
     "Up on the hill, the people of the Saltgate stop filling sacks and come to look. The living. They stand on the rooftops and the steps and the Collegium lawn, and they look down at two thousand dead people holding their wall for them."
    ],
    [
     "nar",
     "Then Mrs Fenn goes down the wall stairs, in her nightdress, with a shawl round her shoulders, and stands on the top of the wall, next to a drowned fishwife, and takes her cold gold hand. Nobody asked her to."
    ],
    [
     "nar",
     "Then Bran. Then Mom. Then all of them."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "That's when the sea stands up."
    ],
    [
     "nar",
     "Out past the wall, the gold water heaves, and something tall comes up out of it. A thing made of sea. Water standing up on its own, as high as the harbour tower, and inside the water, held in it like bones, there's wreckage. Masts. Broken hulls. The torn reed boat. And at its heart, turning slowly, black and huge, the dead ironclad's iron paddle-wheel."
    ],
    [
     "nar",
     "It walks toward the wall."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c186b1",
      "name": "The Wall Holds",
      "area": "harbourdusk",
      "tier": 93,
      "mission": "survive",
      "style": "flood",
      "rise": 50,
      "dryMin": 240,
      "time": 50,
      "waves": [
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
         "rooteel",
         10
        ]
       ]
      ],
      "tip": "The sea is coming over the wall where the line is thin. Keep to the dry stones as it rises."
     }
    },
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c186b2",
      "name": "The Tide Colossus",
      "area": "harbourdusk",
      "tier": 93,
      "mission": "boss",
      "boss": "a27_colossus",
      "style": "flood",
      "rise": 80,
      "dryMin": 260,
      "waves": [
       [
        [
         "rooteel",
         8
        ]
       ]
      ],
      "tip": "A walking tide with a wreck for bones. Stay on the dry stones. Break the heart."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The colossus is leaning over the wall when {N} finds the heart."
    ],
    [
     "nar",
     "It's the paddle-wheel. It's still turning inside the water, slow, black, groaning, the way it turned when it chewed the ironclad's beast to pieces. The whole tall thing hangs from it like clothes from a peg."
    ],
    [
     "nar",
     "{N} goes into the water. Into the colossus. It's cold inside, cold as the deep sea, full of broken planks and rope and dark. He gets both hands on a spoke of the iron wheel, and he holds it. Nine seconds. Teo is shouting the count from the wall. He holds it still."
    ],
    [
     "nar",
     "And the thing that's been turning it, whatever it is, the push of the whole sea, can't turn it."
    ],
    [
     "nar",
     "The spokes snap one after another, like the bones of a fish. The wheel folds in half. And the colossus comes apart. All at once. The water falls out of the sky as dead water, just water, a cold heavy rain, and the masts and hulls and planks it was wearing come down out of the air onto the rocks at the bottom of the wall, and smash there, and lie still in the foam."
    ],
    [
     "nar",
     "{N} comes up spitting salt. The dead pull him back onto the wall by his collar. Their hands are warm."
    ],
    {
     "L": "me",
     "R": "p2_hester"
    },
    [
     "nar",
     "Hester is the one who's got his collar. She sets him down on the wet stones like a parcel and looks him over, top to bottom."
    ],
    [
     "p2_hester",
     "You went inside it."
    ],
    [
     "me",
     "The heart was inside."
    ],
    [
     "p2_hester",
     "My sister Maud would have done exactly the same, and I'd have shouted at her too. Don't do it again. This is my wall. I'm not having you drown off the top of it. Not on my watch. I've only just got a watch."
    ],
    {
     "gain": {
      "gold": 5440,
      "xp": 18320
     }
    },
    [
     "log",
     "The sea came over the wall. The Saltmere dead came out of the stones and held it. Because they were asked."
    ],
    [
     "log",
     "Then the living stood with them. Mrs Fenn went first."
    ],
    [
     "log",
     "A colossus made of tide and wrecks came for the wall. Its heart was the ironclad's wheel. I broke it."
    ],
    {
     "L": "maren",
     "R": "p2_hester"
    },
    [
     "nar",
     "Some time after midnight, {N} looks along the wall and sees Mom. She's standing next to a woman made of pale gold light, holding her hand, and the two of them are talking."
    ],
    [
     "nar",
     "He can't hear what they say. He doesn't need to. Mom says something, and Hester laughs, and Mom laughs, and they both shake their heads the same way, at exactly the same time, like two people who've been told off by the same grandmother."
    ],
    [
     "nar",
     "Later he asks Mom what they talked about."
    ],
    [
     "maren",
     "Washing. Mostly. She says I use too much soap."
    ],
    [
     "me",
     "That's all?"
    ],
    [
     "maren",
     "And you. She says you've got the Vey chin. She says it's a curse. I said I know."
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
     "They stand on the wall all night, the dead and the living, holding hands. Nobody lets go."
    ],
    [
     "nar",
     "At dawn, Teo climbs onto the parapet with Hanne's brass tube. He's quiet for a long time."
    ],
    [
     "teo",
     "They're there."
    ],
    [
     "me",
     "Who?"
    ],
    [
     "teo",
     "Crane. All ten ships, in a ring round the bottom of the stem. And they're lowering something into the water between them. Something long and bright, on chains."
    ],
    [
     "nar",
     "He hands {N} the tube. His hand is shaking."
    ],
    [
     "teo",
     "It looks like a saw."
    ]
   ]
  },
  {
   "id": "c187",
   "act": 27,
   "title": "Crane's Cut",
   "req": 100,
   "blurb": "The sea takes the Present, and doesn't ask where she wants to go.",
   "steps": [
    {
     "title": "Crane's Cut"
    },
    {
     "bg": "shoresharbour"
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
     "The Present leaves the Saltgate an hour after dawn, and she doesn't need a sail."
    ],
    [
     "nar",
     "The sea takes her. The whole gold sea is pouring toward the stem now, a river eleven miles wide, and the moment Pim slips the last rope the current grabs the Present like a hand and pulls. The harbour wall goes past. The lamp tower goes past. The dead on the wall lift their gold hands as she goes by, and the living wave scarves and hats and bowls."
    ],
    [
     "a3_pim",
     "I want it noted that I'm not steering. I'm just holding the wheel so it doesn't spin."
    ],
    [
     "me",
     "Can we get back?"
    ],
    [
     "a3_pim",
     "Against this? Not a chance. Not till it turns. If it turns."
    ],
    [
     "nar",
     "Behind them, the ships of the shores are coming too. Not all. Enough. The bell ship, with a new bell made from melted-down pans. The green galley, with Seren in the bow. The striped boats, the reed boats, the narrow boats from somewhere hot. Forty of them, maybe, all letting go of the Saltgate at once and sliding out after the Present on the gold current, in a long untidy line."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is on the hatch with his cane across his knees. Mom tried to stop him coming. He didn't argue with her. He just packed a bag and sat in the boat until she gave up. That's how Dad argues."
    ],
    [
     "a8_aran",
     "Your mother told me if I don't bring you back, she'll come and get me herself. Dead or alive. She was very specific."
    ],
    [
     "me",
     "What did you say?"
    ],
    [
     "a8_aran",
     "I said yes, Maren. That's what you say."
    ],
    [
     "nar",
     "Ulla is at the rail with Biscuit and the dogs, all of them leaning into the wind of their own speed with their ears flat. Oke is sharpening her glass knife on a whetstone, very slowly, not looking at anyone. Hanne stayed on the tower with Tamsin. Somebody had to count from home."
    ],
    {
     "music": "story"
    },
    [
     "nar",
     "Halfway there, the Deeplings come up."
    ],
    [
     "nar",
     "First one, then ten, then more than anyone can count, even Teo, if Teo were here. Smooth dark backs rising out of the gold current on both sides of the Present, longer than houses, longer than streets, their rows of soft blue lights going slow, slow, fast. They're all swimming the same way. Toward the stem. Some are so big the Present could sit on one like a gull on a log."
    ],
    [
     "nar",
     "They breathe out together. The organ note goes through the boat, through the planks, through {N}'s teeth."
    ],
    [
     "a3_pim",
     "Don't touch anything. Don't wave at anything. Don't fall in."
    ],
    [
     "nar",
     "Somewhere among them there's a smaller one, with a pale scar on its side. {N} looks for it the whole way and never finds it."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "The green galley draws up alongside, close enough to shout. Seren is in the bow, with the bell-city sword on her back and her short salt hair blowing flat."
    ],
    [
     "a10_seren",
     "Vey! What's the plan?"
    ],
    [
     "me",
     "Stop the saw. Then find out what the Flower wants."
    ],
    [
     "a10_seren",
     "That's not a plan. That's two hopes in a coat."
    ],
    [
     "me",
     "Have you got a better one?"
    ],
    [
     "a10_seren",
     "No. I just wanted to hear you say it out loud so I could be annoyed."
    ],
    {
     "bg": "flowerstem"
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "They reach the stem at noon."
    ],
    [
     "nar",
     "Up close, it isn't a stem. Not like a flower's. It's a tower. A trunk of light, so wide that the Present could sail round it all afternoon, rising out of the sea straight up into the shadow of the petals. It's not solid. It's not glass. It's living light, the colour of the inside of a candle flame, with darker veins running up it like sap. When {N} looks hard at it, he can see things moving inside. Very far up."
    ],
    [
     "nar",
     "At its foot, where it comes out of the water, the roots spread out under the sea for miles, glowing gold, thick as streets. Some of them come up out of the water in great curving shelves, wide enough to stand on."
    ],
    [
     "nar",
     "And all round the stem, in a neat ring, are Crane's ten white ships."
    ],
    [
     "nar",
     "Between two of them, on chains, there's the saw."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "It's the length of a street. A white blade with teeth like a shark's, glowing from inside, hanging from heavy chains between two ships so that it lies flat against the stem at the waterline. Under the decks of both ships, through the gaps in the planks, there's the white pulse of Keepers. Holding. Pulling. Driving it."
    ],
    [
     "nar",
     "The saw is moving. Back. Forth. Slowly. Like a man cutting down a very big tree, and taking his time about it."
    ],
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "Crane is standing on the deck of his flagship, beside the saw, in his white robe with the red cord, his long cutting pole in his hand. He sees the Present coming. He lifts a speaking trumpet."
    ],
    [
     "p2_crane",
     "You're late, Door. I did tell you. I always budget for it."
    ],
    {
     "choice": [
      {
       "t": "Go for the saw ships. Stop the blade.",
       "note": "At the stem, you went straight for the saw.",
       "set": {
        "p2_cut_saw": 1
       },
       "steps": [
        [
         "me",
         "Pim! Put us alongside the saw ship! The near one!"
        ],
        [
         "a3_pim",
         "Into that? Fine. I hated this paint anyway."
        ],
        [
         "nar",
         "The Present swings toward the nearest saw ship, riding the gold current like a sledge down a hill. White marines are already coming down the root-shelves to meet them, jumping from the white ship onto the glowing roots."
        ]
       ]
      },
      {
       "t": "Free the Keepers first. They're driving it.",
       "note": "At the stem, you went for the Keepers first.",
       "set": {
        "p2_cut_keepers": 1
       },
       "steps": [
        [
         "me",
         "The Keepers! If they stop holding, the saw stops! Get me to the hatches!"
        ],
        [
         "nar",
         "Oke looks up from her whetstone. For the first time all day, she nods at him."
        ],
        [
         "nar",
         "The Present swings for the root-shelf right below the saw ship's hatches. White marines are already coming down to meet them, jumping from the white ship onto the glowing roots."
        ]
       ]
      }
     ]
    },
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c187b1",
      "name": "The Root-Shelf",
      "area": "flowerstem",
      "tier": 94,
      "mission": "clear",
      "style": "flood",
      "rise": 60,
      "dryMin": 230,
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
         "rooteel",
         8
        ]
       ],
       [
        [
         "whitemarine",
         24
        ],
        [
         "pruner",
         10
        ]
       ]
      ],
      "tip": "Crane's marines hold the roots under the saw. The sea keeps rising up the shelf. Stay on the dry root."
     }
    },
    {
     "music": "battle"
    },
    [
     "nar",
     "The marines on the root-shelf don't run. Crane's never do. The last three back up to the edge of the root where it curves down into the gold water, shields locked."
    ],
    [
     "nar",
     "Ulla's dogs hit them from the side, all six at once, Biscuit in front. The shields go one way and the marines go the other, over the edge, into the river that's pouring round the foot of the stem. The current has them in a moment. It drags them straight in against the base of the stem, and the stem is light, and it's hot as the inside of a lamp. There's a hiss. A brief bad smell. Then nothing at all on the water but three empty white helmets, spinning."
    ],
    [
     "nar",
     "{N} gets onto the saw ship's chains. They're hot from the work. He climbs them hand over hand. Below him he can hear the saw, slow and patient, back, forth, back, forth, and with every stroke, a sound comes from inside the stem. Not loud. A long low sound, like a sob in another room."
    ],
    [
     "nar",
     "He's halfway up the chain when the saw goes in."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "He feels it. Everyone feels it. The teeth go through the skin of the stem into the living light underneath. Just a little way. A hand's depth. A gold sap pours out of the cut and runs down into the sea and the sea steams."
    ],
    [
     "nar",
     "And every light goes out."
    ],
    [
     "nar",
     "Not for long. A blink. One heartbeat. The lamps on the Present, the lanterns on the forty ships of the shores, the glow inside the stem itself, the gold of the Flower's petals in the sky. All of it. Out, then back."
    ],
    [
     "nar",
     "On the edge of the world, far behind them, the Saltgate flickers. Four thousand and twelve lamps on the hill, all at once. Off. On."
    ],
    {
     "gain": {
      "gold": 5480,
      "xp": 18440
     }
    },
    [
     "log",
     "The sea carried us to the stem. It's a tower of living light with roots like streets."
    ],
    [
     "log",
     "Crane had a saw on chains between two ships, driven by Keepers."
    ],
    [
     "log",
     "It went in a hand's depth. Every light in the world went out for one heartbeat."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "{N} hangs on the hot chain. He can't breathe."
    ],
    [
     "nar",
     "Down on the Present, Dad is standing at the rail with his cane. He's looking at the lantern on the mast. It's come back on. It's burning again. But it's smaller. Every light is smaller. Like a man who's been hit and got up again, but slower."
    ],
    [
     "nar",
     "Far away, very faint across eleven miles of gold water, a light is flashing from the top of the Saltgate tower. Tamsin's code. Long, short, short. Dad reads it out loud."
    ],
    [
     "a8_aran",
     "Every lamp in the city. All at once."
    ],
    [
     "nar",
     "He looks down at his own hand on the cane. The white fingertips, from holding lamps in the storm on the way north. He closes the hand slowly, as if he's holding something small and hot inside it, and doesn't want anyone to see."
    ],
    [
     "a8_aran",
     "Flickered."
    ],
    [
     "nar",
     "Then the saw draws back, slow and patient, ready for the next stroke."
    ]
   ]
  },
  {
   "id": "c188",
   "act": 27,
   "title": "The Comptroller's Turn",
   "req": 100,
   "blurb": "A saw on chains, a brass wheel, and somebody's horn from the north.",
   "steps": [
    {
     "title": "The Comptroller's Turn"
    },
    {
     "bg": "flowerstem"
    },
    {
     "music": "battle"
    },
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "{N} comes over the rail of the saw ship with his hands burned raw from the chain."
    ],
    [
     "nar",
     "The deck is white and clean and very tidy. Coils of rope in perfect circles. Buckets in a row. In the middle of it, a big brass wheel the height of a man, turning, and the chains running off it over the side to the saw. And from the open hatches, a pulse of white light, and a sound like many people breathing very carefully at the same time."
    ],
    [
     "nar",
     "Across the gap of gold water, on his own flagship, Crane sees him. He doesn't look worried. He looks like a man watching a fly walk across his plate."
    ],
    [
     "p2_crane",
     "Second stroke, please."
    ],
    [
     "nar",
     "The brass wheel turns. The saw draws back on its chains, and comes forward, and bites."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "This time the dark lasts two heartbeats."
    ],
    [
     "nar",
     "Every light. The ships, the petals, the stem. Two whole beats of black, in the middle of the day, with the sea roaring round the foot of the stem. Then the light comes back. Smaller again. A little greyer."
    ],
    [
     "nar",
     "The sound from inside the stem isn't a sob any more. It's higher. Thinner. Like an animal in a trap that's stopped expecting anyone to come."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "The deck fills with marines. They come up out of the hatches, out of the cabins, over the rail from the second saw ship. And the gold sea, rising, comes in over the low side of the deck as the white ship rolls under the weight."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c188b1",
      "name": "The Saw Ship",
      "area": "flowerstem",
      "tier": 94,
      "mission": "clear",
      "style": "flood",
      "rise": 55,
      "dryMin": 230,
      "waves": [
       [
        [
         "whitemarine",
         20
        ],
        [
         "pruner",
         8
        ]
       ],
       [
        [
         "whitemarine",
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
         26
        ],
        [
         "pruner",
         8
        ]
       ]
      ],
      "tip": "The saw ship is low in the water and rolling. The sea is coming over the side. Keep to the dry deck."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "They're still coming when the horns sound."
    ],
    [
     "nar",
     "Three long notes. Low and old and solemn, from somewhere off to the north, where the gold sea curves away out of sight. Every marine on the deck stops. Every one of them turns his head the same way, like a dog hearing its name."
    ],
    [
     "nar",
     "Out of the haze, riding the current, comes a white ship bigger than any {N} has seen. Five masts. A hull like a cathedral lying on its side. On its foremast, a great square lantern with four panes, one gold, one white, one grey, one black. The marines on the deck know it. {N} can see it in their faces."
    ],
    {
     "L": "me",
     "R": "p2_tamsin"
    },
    [
     "nar",
     "Tamsin told him about that lantern once, on the long voyage to the Tithe. The Comptroller's lamp. It only flies when the Comptroller herself is on board."
    ],
    [
     "nar",
     "And behind the big ship, in a long line, come white ships. Ten of them. The ten that turned."
    ],
    {
     "L": "me",
     "R": "p2_sallow"
    },
    [
     "nar",
     "The big ship doesn't slow down. It comes straight across the current with its bow aimed at the second saw ship, the one holding the far end of the chains, and it hits it amidships with a sound like the world's biggest door slamming."
    ],
    [
     "nar",
     "The second saw ship breaks. Not sinks. Breaks, into two halves, both of them rolling over and going under in a mess of white planks and rope. Its end of the saw chain goes slack. The saw tilts. One end of the great white blade drops into the sea and the gold water boils round it."
    ],
    [
     "nar",
     "The marines on {N}'s deck aren't fighting any more. They're watching."
    ],
    [
     "nar",
     "One of them, a young one with a split lip, lets his white hook fall on the deck with a clatter. He looks at the lantern on the big ship's mast, and then at {N}, and then at his own empty hands."
    ],
    [
     "crowd",
     "That's the table. That's the Comptroller's own table. We were told she sent us."
    ],
    [
     "nar",
     "Another hook falls. Then another. They don't run. They just sit down on the clean white deck, one after another, with their backs against the rail, like men who've walked a very long way and been told at the end that they took the wrong road."
    ],
    [
     "nar",
     "On the deck of the big ship, at the very front, an old woman is standing in a wool shawl, holding the rail with both hands. Her fingers are black with ink."
    ],
    [
     "p2_sallow",
     "Cut the other chain, Mr Vey! I'd do it myself, but I'm a hundred years old!"
    ],
    [
     "nar",
     "{N} looks at the brass wheel. At the chain running off it over the side."
    ],
    {
     "choice": [
      {
       "t": "Free the Keepers in the hatches first, then cut it.",
       "note": "On the saw ship, you freed the Keepers before you cut the chain.",
       "set": {
        "p2_saw_keepers": 1
       },
       "steps": [
        [
         "nar",
         "{N} drops through the nearest hatch first."
        ],
        [
         "nar",
         "There are twelve of them down there, in the dark, sitting in a ring with their grey hands wrapped round glowing white pipes. Their eyes are milk-pale. None of them looks up. He goes round the ring and takes each pair of hands off the pipe, gently, like taking a cup off someone who's fallen asleep holding it."
        ],
        [
         "nar",
         "Oke comes down the hatch after him and carries them up one at a time over her shoulder."
        ],
        [
         "nar",
         "Then he climbs back up, and he cuts the chain."
        ]
       ]
      },
      {
       "t": "Cut it now. Every stroke hurts the whole world.",
       "note": "On the saw ship, you cut the chain at once.",
       "set": {
        "p2_saw_cut": 1
       },
       "steps": [
        [
         "nar",
         "There's no time. Every stroke is a dark heartbeat for the whole world."
        ],
        [
         "nar",
         "{N} puts both hands on the chain where it runs over the edge of the wheel, and he pours light into the links until they're too hot to touch, and then hotter. Then he pulls."
        ],
        [
         "nar",
         "Down in the hatches, the Keepers feel their pipes go cold all at once. Oke goes down after them."
        ]
       ]
      }
     ]
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last link goes like a snapped bone."
    ],
    [
     "nar",
     "The saw falls. The whole white length of it slides off the stem, scraping, screaming, and drops into the gold sea, and the sea takes it down into the roots and doesn't give it back. Where it touches the glowing roots, there's a long hiss and a cloud of steam that hangs over the water like a ghost."
    ],
    [
     "nar",
     "The cut in the stem is still there. Two hands deep, oozing gold. But nothing's cutting it any more."
    ],
    [
     "nar",
     "All round the foot of the stem, white ships are fighting white ships. Crane's eight that are left, Sallow's eleven. Marines in the same grey hoods hacking at each other across the rails. A white ship with the Comptroller's colours runs one of Crane's onto the root-shelf and it splits like an egg on the hard gold, and its crew come off it into the sea and the sea pulls them in under the roots and they're gone."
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
       "On the rail of Sallow's ship, someone tall in a long grey coat steps down onto the root-shelf. White gloves. A white hook-sword. Mercer."
      ],
      [
       "nar",
       "He walks past {N} without stopping, and says, without looking at him:"
      ],
      [
       "p2_mercer",
       "I said I wanted you at your best. You've got thinner. Eat something."
      ],
      [
       "nar",
       "Then he's gone into the fight, and the fight gets smaller very fast."
      ]
     ],
     "else": [
      {
       "L": "me",
       "R": "p2_sallow"
      },
      [
       "nar",
       "On the rail of Sallow's ship there's an empty place where somebody in a long grey coat used to stand. Sallow looks at it once, the way you'd look at a chair at a table. Then she doesn't look at it again."
      ]
     ]
    },
    {
     "gain": {
      "gold": 5520,
      "xp": 18560
     }
    },
    [
     "log",
     "Crane's saw cut the stem twice. Two heartbeats of dark everywhere."
    ],
    [
     "log",
     "The Comptroller came, with the ten ships that turned. Her ship broke the second saw ship in half."
    ],
    [
     "log",
     "I cut the last chain. The saw is in the sea."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad gets {N} back onto the Present and sits him on the hatch and takes his hands. The palms are burned raw from the chain and the hot links. Dad dips a rag in the gold sea and wraps them, slowly, one finger at a time, the way he used to wrap a cut lamp-wick."
    ],
    [
     "a8_aran",
     "You held on to a hot chain."
    ],
    [
     "me",
     "It needed holding."
    ],
    [
     "a8_aran",
     "That's what I always said, too. Look where it got me."
    ],
    [
     "nar",
     "He ties the rag off. He keeps hold of {N}'s wrapped hands for a moment longer than he needs to."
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
     "By the time the Present comes alongside the big ship, Crane's flagship is empty."
    ],
    [
     "nar",
     "Sallow's marines went aboard and found nobody. Not Crane. Not his rowers. Just his white robe's red cord, cut, lying on the deck, and a long line of footprints in the gold sap that runs from the flagship's bow onto the root-shelf, across the root, to the cut in the stem."
    ],
    [
     "nar",
     "And into it."
    ],
    [
     "nar",
     "Sallow comes down a rope ladder very slowly, one rung at a time, refusing every hand. She stands on the root-shelf in her shawl, looking at the cut."
    ],
    [
     "p2_sallow",
     "He's gone inside. He'll go up. He'll want the heart. If you can't cut the stem, you cut the flower. He's always been very thorough."
    ],
    [
     "me",
     "Why did you come? You could have let him do it. It was your fleet."
    ],
    [
     "nar",
     "Sallow turns and looks at {N}. She's so old. Her eyes are tired all the way down. But she looks at him the way Mom looks at a bill. Straight."
    ],
    [
     "p2_sallow",
     "Because you and I sat at a table at the Tithe, Mr Vey, and shook hands. And Auditor Crane decided that didn't count. Well. It counts."
    ],
    [
     "nar",
     "She pulls the shawl tighter round her thin shoulders. The gold sea is roaring round the roots. Up above them, very high, the petals turn slowly in the sky."
    ],
    [
     "p2_sallow",
     "Crane thinks I'm soft because I'm old. He's never understood that it's the other way round. You don't get to be this old at the Tithe by being soft."
    ],
    [
     "p2_sallow",
     "I made a bet. I pay my bets."
    ]
   ]
  },
  {
   "id": "c189",
   "act": 27,
   "title": "Into the Stem",
   "req": 100,
   "blurb": "A door cut in light, and a long way up.",
   "steps": [
    {
     "title": "Into the Stem"
    },
    {
     "bg": "flowerstem"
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
     "The cut in the stem is the height of two men and as wide as a door. Gold sap is running down its edges like honey down the side of a jar. Inside, there's light. Only light. You can't see how far it goes."
    ],
    [
     "nar",
     "They stand on the root-shelf and look at it. Ulla's dogs won't go any closer. They lie down on the warm root with their chins on their paws and whine."
    ],
    [
     "p2_ulla",
     "Dogs say no."
    ],
    [
     "me",
     "Dogs are probably right."
    ],
    [
     "p2_ulla",
     "Dogs always right. Except fish. I stay. Somebody hold the door."
    ],
    [
     "nar",
     "Seren checks the bell-city sword. Oke checks her glass knife. Neither of them asks if they're coming. They just stand next to the cut, ready, the way you'd stand at a door you've already decided to knock on."
    ],
    [
     "nar",
     "Then Dad steps down off the Present onto the root."
    ],
    [
     "me",
     "No."
    ],
    [
     "a8_aran",
     "Yes."
    ],
    [
     "me",
     "Dad, it goes up for miles. You can't do stairs."
    ],
    [
     "a8_aran",
     "I did a ladder last night."
    ],
    [
     "me",
     "That was one ladder."
    ],
    [
     "a8_aran",
     "Then this is a lot of ladders. I'll go slowly."
    ],
    [
     "nar",
     "He looks up at the cut, and the light pouring out of it. His face is very calm. Calmer than {N} has ever seen it."
    ],
    [
     "a8_aran",
     "I've been waiting most of my life to come back here. I'm not waiting at the bottom."
    ],
    {
     "music": "story"
    },
    [
     "nar",
     "Inside, the stem is hollow."
    ],
    [
     "nar",
     "It's like standing inside a candle flame that's the size of a cathedral. The walls are light, gold and warm, so bright you can only look at them out of the corner of your eye. Dark veins run up them, slow, the way blood runs in the back of your hand. And up the inside of the walls, round and round, there's a spiral of roots. Thick as a cart. Knotted and twisted like a staircase that grew instead of being built."
    ],
    [
     "nar",
     "It goes up out of sight. Far up, very far, there's a brighter place, where the stem opens into the Flower. The heart."
    ],
    [
     "nar",
     "The air is warm and thick and smells of rain on hot stone. It hums. Not a sound. A feeling, in the teeth."
    ],
    [
     "nar",
     "They start to climb."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "It's slow. Dad goes one root at a time, cane first, then the good leg, then the bad one. He doesn't complain. He doesn't stop. He just goes, steady as a clock, with the sweat running down his face. Every so often he puts his hand flat on the glowing wall and stands there with his eyes closed for a moment, like a man resting his hand on a horse."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "Once, when Dad stops to rest, {N} puts his own hand on the wall too."
    ],
    [
     "nar",
     "The Door opens before he can stop it. It's not like the Deepling. It's bigger. Much bigger. It's like putting your ear to the ground and hearing the whole world's heart."
    ],
    [
     "nar",
     "He sees shores. Hundreds of them. Lit, one after another, a lamp at a time, over hundreds of years. He sees people carrying the light home in pots and jars and bare hands, and planting it in posts and towers. He sees it spread, like frost across a window. And under all of it, the same feeling, going on and on, low and patient. A feeling like waiting. Like a seed in the ground, in the dark, waiting for someone to notice it was there."
    ],
    [
     "nar",
     "He takes his hand off. His face is wet."
    ],
    [
     "a8_aran",
     "You felt it."
    ],
    [
     "me",
     "It's not angry. Crane thinks it's angry."
    ],
    [
     "a8_aran",
     "Crane's never put his hand on anything he didn't mean to cut."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "After an hour {N} can see the root-shelf far below through the cut, tiny, like a coin. Ulla is a dot. And Dad is breathing like a bellows."
    ],
    {
     "choice": [
      {
       "t": "Carry him. On your back.",
       "note": "Inside the stem, you carried Dad on your back.",
       "set": {
        "p2_dad_carried": 1
       },
       "steps": [
        [
         "me",
         "Get on."
        ],
        [
         "a8_aran",
         "Don't be ridiculous."
        ],
        [
         "me",
         "You carried me up the Row when I was six and broke my arm. Get on."
        ],
        [
         "nar",
         "Dad looks at him for a long moment. Then he gets on. He weighs less than {N} expected. A lot less. Like a man made of sticks and coat. {N} doesn't say anything about it, and neither does Dad."
        ]
       ]
      },
      {
       "t": "Let him go at his own pace. Wait for him.",
       "note": "Inside the stem, you let Dad climb at his own pace.",
       "set": {
        "p2_dad_pace": 1
       },
       "steps": [
        [
         "nar",
         "{N} sits down on the root and waits."
        ],
        [
         "a8_aran",
         "You don't have to wait."
        ],
        [
         "me",
         "I know."
        ],
        [
         "nar",
         "So they go at Dad's pace. One root. Then the next. {N} walks behind him with one hand not quite touching his back, the way Dad used to walk behind {N} on the harbour wall when he was small. Ready. Not grabbing."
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
     "Halfway up, the sea comes in."
    ],
    [
     "nar",
     "Far below, the gold water is pouring in through the cut, and it isn't falling down. It's climbing. Up the inside of the stem, along the walls, being drunk up into the Flower the way water climbs up the stem of a cut flower in a vase. It rises up the spiral after them, a root at a time, gold and fast and warm."
    ],
    [
     "nar",
     "And in it, swimming up with it, are Crane's people. The ones he left behind to stop anyone following. Pruners with their hooks, coming up out of the rising gold. And pale things with them, bulbs and eels, sucked up from the sea with the water."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c189b1",
      "name": "The Spiral",
      "area": "flowerstem",
      "tier": 95,
      "mission": "survive",
      "style": "flood",
      "rise": 55,
      "dryMin": 230,
      "time": 55,
      "waves": [
       [
        [
         "pruner",
         14
        ],
        [
         "rootspawn",
         14
        ]
       ],
       [
        [
         "pruner",
         16
        ],
        [
         "rooteel",
         10
        ]
       ],
       [
        [
         "pruner",
         20
        ],
        [
         "rootspawn",
         12
        ]
       ]
      ],
      "tip": "The sea is climbing up the inside of the stem. Fight on the dry root as it shrinks."
     }
    },
    {
     "music": "story"
    },
    [
     "nar",
     "The last Pruner gets his hook into Dad's coat. He's standing in the rising gold up to his waist, pulling, trying to drag Dad off the root and down into it with him."
    ],
    [
     "nar",
     "Oke gets there first. She doesn't stab him. She just takes hold of the hook's white handle and pulls the other way, once, hard, and the Pruner's feet come off the root. He goes backwards into the gold. The water pulls him down and round and then straight up the middle of the stem, fast as a cork from a bottle, past them, past the spiral, toward the bright place far above."
    ],
    [
     "nar",
     "He hits the wall of light on the way up. There's no sound. Just a dark smear on the gold that fades, slowly, like breath off a window."
    ],
    [
     "nar",
     "Oke hands Dad back his coat. She signs something."
    ],
    [
     "p2_oke",
     "[She signs] Old man. Slow."
    ],
    [
     "a8_aran",
     "Yes. Thank you."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "They climb above the water."
    ],
    [
     "nar",
     "For a while, Seren climbs next to {N}, a root ahead, not looking at him."
    ],
    [
     "a10_seren",
     "Your sister would have hated this."
    ],
    [
     "me",
     "Pia? She'd have loved it."
    ],
    [
     "a10_seren",
     "She'd have loved being here. She'd have hated the stairs. She told me once she only ever climbed anything if there was a boy at the top or a fight. Usually both."
    ],
    [
     "nar",
     "{N} laughs. It surprises him. It echoes all the way up the stem."
    ],
    [
     "a10_seren",
     "Don't. Everything up there can hear you. It's still rising behind them, but slower now, as if the stem is tired."
    ],
    [
     "nar",
     "Seren is ahead, scouting. She stops on a wide root and waits for them, staring up."
    ],
    [
     "a10_seren",
     "Vey. Look."
    ],
    [
     "nar",
     "{N} looks. Far up the spiral, very small, there's a figure. White. Thin. Bald head shining in the gold light. He's climbing fast. Faster than anyone should. Every few roots, he stops, and swings something long with a curved blade at the end, and cuts into the living wall. Not to stop the climb. Just to cut. Gold sap runs down from every cut, down the walls, and drips past them like rain."
    ],
    [
     "a10_seren",
     "He's leaving marks. So we see them."
    ],
    [
     "me",
     "No. He's cutting as he goes. Because he can."
    ],
    [
     "nar",
     "Each drop of sap that falls past them is warm. One lands on {N}'s wrapped hand and soaks through the rag, and he feels it the way you feel someone flinch when you touch a bruise."
    ],
    [
     "nar",
     "Oke watches the white figure climbing. Her face doesn't move. Then she lifts her hands and signs, slowly, so even {N} can follow."
    ],
    [
     "p2_oke",
     "[She signs] In Hush, a man who cuts for no reason, we put him outside. In the dark. Alone."
    ],
    [
     "me",
     "What happens to him?"
    ],
    [
     "p2_oke",
     "[She signs] The dark decides."
    ],
    {
     "gain": {
      "gold": 5560,
      "xp": 18680
     }
    },
    [
     "log",
     "We went into the stem through Crane's cut. Ulla stayed to hold the door."
    ],
    [
     "log",
     "Inside, it's light, with roots like a spiral stair. The sea climbs up it."
    ],
    [
     "log",
     "Dad climbed. Oke pulled a Pruner off him."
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
     "Dad has stopped on the root below. He's got his hand on the wall again, eyes shut. When he opens them, he's looking up at the small white figure far above."
    ],
    [
     "a8_aran",
     "He'll reach the heart before we do."
    ],
    [
     "me",
     "Then we go faster."
    ],
    [
     "a8_aran",
     "You go faster. I'll catch up. I always do. Ask your mother how long it took me to catch up with her, the year we met. She'll tell you. She tells everyone."
    ],
    [
     "nar",
     "He puts his white fingertips on the gold wall, gently, like he's checking the sleeping face of a child."
    ],
    [
     "a8_aran",
     "It's frightened, {N}. The whole thing. I can feel it. And he's going up there with a knife."
    ]
   ]
  },
  {
   "id": "c190",
   "act": 27,
   "title": "Crane",
   "req": 100,
   "blurb": "The top of the stem, and a man who got there first.",
   "steps": [
    {
     "title": "Crane"
    },
    {
     "bg": "flowerstem"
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
     "{N} goes on alone."
    ],
    [
     "nar",
     "Seren stays with Dad. She didn't argue about it. She just took Dad's arm over her shoulder without asking, and Dad let her, and that was that. Oke goes on ahead to watch the spiral, and then she's gone round the curve of the wall, silent as she always is."
    ],
    [
     "nar",
     "So it's {N} on his own for the last of the climb. Root after root after root. His legs stop hurting after a while and just go numb. The gold light gets brighter. The hum gets deeper, until it's in his bones. Sap from Crane's cuts drips past him all the way up, warm, like the stem is crying."
    ],
    [
     "nar",
     "Two thirds of the way up, he finds Crane's rowers."
    ],
    [
     "nar",
     "All six of them. Sitting on a wide root in a row, with their backs against the glowing wall and their oars-hands hanging between their knees. They're grey with tiredness. One of them is asleep. One of them is crying without making any noise."
    ],
    [
     "nar",
     "They look up at {N} and don't reach for anything. They don't have anything to reach for."
    ],
    [
     "me",
     "Where is he?"
    ],
    [
     "crowd",
     "Up. He said we were slowing him down. He said a good clerk knows when a column isn't needed any more."
    ],
    [
     "me",
     "Go down. The water's stopped rising. There are ships at the bottom. Tell them I sent you."
    ],
    [
     "nar",
     "The one who's crying looks at {N} like he's said something in another language."
    ],
    [
     "crowd",
     "You'd let us go?"
    ],
    [
     "me",
     "You're rowers. You rowed. Go home."
    ],
    [
     "nar",
     "They go. Slowly, holding on to each other, down the spiral. {N} doesn't watch them out of sight. He doesn't have time."
    ],
    [
     "nar",
     "Then the spiral ends."
    ],
    {
     "music": "sad"
    },
    [
     "nar",
     "The top of the stem opens out into a wide round floor of woven root, bigger than the Hall, like the bottom of a bowl. Above it, there's no roof. There are petals. Huge, curved, see-through, gold and white, rising up all round and leaning in overhead like the ribs of a ship, or a cathedral made of light. The sky shows through them, faint and blue, very far away."
    ],
    [
     "nar",
     "And in the middle, hanging in the air above the root floor on a thick twisted cord of light, there's the heart."
    ],
    [
     "nar",
     "It's the size of a house. Closed tight. Folded in on itself like a fist, or a bud, or a sleeping animal curled round its own belly. It's beating. Slow. Every beat sends a ripple of light down the cord into the stem and out into the whole world. {N} can feel it in his own chest, pulling his heart into time with it."
    ],
    {
     "L": "me",
     "R": "p2_crane"
    },
    [
     "nar",
     "Crane is standing under it."
    ],
    [
     "nar",
     "His white robe is filthy with sap. The red cord's gone. His long pole has a curved blade at the end, and the blade is gold to the handle. He's been cutting at the cord that holds the heart. There are three deep gashes in it already, oozing light. Every time he cuts, the beat stumbles."
    ],
    [
     "nar",
     "He hears {N} come off the spiral. He doesn't turn round."
    ],
    [
     "p2_crane",
     "You know what I find most interesting? It isn't fighting back. Eleven hundred years of records. Every Flower drowned shores. And not one of them ever fought back. Not once."
    ],
    [
     "me",
     "It doesn't want to drown anyone."
    ],
    [
     "p2_crane",
     "Wanting has nothing to do with it. The sea doesn't want to drown sailors. It still does."
    ],
    [
     "me",
     "You wrote off Kell. You let them build the engine under the Collegium. You put Keepers under your decks to turn your wheels."
    ],
    [
     "p2_crane",
     "Yes. All of that. And in the ledger, at the end of every year, the number of people drowned in my sea was smaller than in anyone else's. Write that down too, if you're keeping accounts. It's the only number I've ever cared about."
    ],
    [
     "nar",
     "He lifts the pole again. {N} steps forward."
    ],
    {
     "choice": [
      {
       "t": "Ask him. One more time. Ask him to stop.",
       "note": "At the top of the stem, you asked Crane to stop.",
       "set": {
        "p2_crane_asked": 1
       },
       "steps": [
        [
         "me",
         "Auditor Crane. Please stop. I'm asking you. That's all. I'm asking."
        ],
        [
         "nar",
         "Crane does stop. For a moment. He turns his head and looks at {N}, and his pale eyes are almost kind."
        ],
        [
         "p2_crane",
         "You really do believe it, don't you. That asking is enough. That's the thing about Doors. They always think the other side is a room."
        ],
        [
         "nar",
         "He turns back to the heart, and cuts."
        ]
       ]
      },
      {
       "t": "Tell him the truth. He's afraid, and it's made him cruel.",
       "note": "At the top of the stem, you told Crane he was afraid.",
       "set": {
        "p2_crane_afraid": 1
       },
       "steps": [
        [
         "me",
         "You're scared. Tamsin told me. You've always been scared. You're just very organised about it."
        ],
        [
         "nar",
         "Crane laughs. It's the first time {N}'s heard him laugh. It's a dry, small sound, like paper tearing."
        ],
        [
         "p2_crane",
         "Of course I'm scared. Someone has to be scared properly, boy. Everyone else is too busy hoping."
        ],
        [
         "nar",
         "He turns back to the heart, and cuts."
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
     "The heart's beat stumbles. Down below, all over the world, every light goes dim for a breath."
    ],
    [
     "nar",
     "{N} goes for him."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c190b1",
      "name": "Auditor Crane",
      "area": "flowerstem",
      "tier": 95,
      "mission": "duel",
      "boss": "a27_crane",
      "tip": "Crane fights with a long blade on a pole. Close in. Don't let him reach the cord again."
     }
    },
    {
     "music": "tense"
    },
    [
     "nar",
     "Crane is on his knees on the root floor when it's done. His pole is broken in two, the blade end lying ten feet away in a puddle of gold. His face is cut. His thin hands are shaking."
    ],
    [
     "nar",
     "{N} is standing over him, breathing hard, with his burned hands wrapped and bleeding through the rags."
    ],
    [
     "me",
     "It's over. Get up. We'll take you down."
    ],
    [
     "nar",
     "Crane looks up at him. Then past him, at the heart."
    ],
    [
     "nar",
     "He's got a knife. A small one, a clerk's penknife, the sort you'd use to sharpen a pencil. It comes out of his sleeve, and he's on his feet faster than any man that thin and that tired should be, and he's running. Not at {N}. At the heart. Arm back. Like a man going to stab a whale with a pin."
    ],
    {
     "music": "boss"
    },
    [
     "nar",
     "He gets within a step of the cord."
    ],
    [
     "nar",
     "The petals move."
    ],
    [
     "nar",
     "They've been still the whole time, leaning in overhead like the ribs of a ship. Now two of them come down. Fast. Not like a flower. Like a trap. Their edges are thin as glass and bright as a blade, and they come down on Crane from both sides at once."
    ],
    [
     "nar",
     "There's no scream. It's too quick for a scream. The petals close, and open again, and there isn't a whole man between them any more."
    ],
    [
     "nar",
     "What's left of Auditor Crane falls. Off the edge of the root floor, where it drops away into the hollow of the stem. Down. A long way down, past the spiral of roots, past the gold walls, turning slowly in the light, smaller and smaller, until the rising sea at the bottom takes it with no sound at all."
    ],
    [
     "nar",
     "The penknife lands on the root floor near {N}'s feet. Clink. It's the last thing that's left of him."
    ],
    {
     "gain": {
      "gold": 5600,
      "xp": 18800
     }
    },
    [
     "log",
     "Crane reached the heart before me. He was cutting the cord that holds it."
    ],
    [
     "log",
     "I beat him. He went for the heart with a penknife."
    ],
    [
     "log",
     "The petals closed on him. He fell down the stem."
    ],
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "{N} doesn't know how long he stands there. Long enough for Dad and Seren to come off the spiral behind him, Dad on Seren's shoulder, grey to the lips. Long enough for Oke to come out of the shadow of a petal where she's been the whole time, watching, with her glass knife in her hand and nothing to use it on."
    ],
    [
     "nar",
     "Dad looks at the penknife on the floor. At the petals, still now, leaning in like before, as if nothing happened. Gold sap is running down their edges."
    ],
    [
     "a8_aran",
     "Don't feel sorry for him."
    ],
    [
     "me",
     "I don't. I don't know what I feel."
    ],
    [
     "a8_aran",
     "That's all right. You can work it out later. Your mother's good at helping with that."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren walks to the edge of the root floor where it drops away into the hollow stem, and looks down for a long time. Then she comes back and picks up the clerk's penknife, and folds the little blade shut, and puts it in her pocket."
    ],
    [
     "me",
     "Why are you keeping that?"
    ],
    [
     "a10_seren",
     "Because somebody should remember he was a man with a penknife. Not a monster. Just a frightened man with a very small knife, who thought he was the only one who could count."
    ],
    [
     "a10_seren",
     "That's worse. I want to remember it's worse."
    ],
    {
     "music": "tense"
    },
    [
     "nar",
     "Then the light changes."
    ],
    [
     "nar",
     "All round them, the whole huge Flower shivers. The petals creak, like branches in a wind. The beat of the heart, which has been stumbling, steadies. Slows. Gets louder."
    ],
    [
     "nar",
     "And the heart turns."
    ],
    [
     "nar",
     "It hangs on its cord, the size of a house, and it turns, slowly, the way a head turns when it hears its name. The folds of light on its front shift and move, and part, just a crack, and through the crack there's something brighter. Something round. Something that looks very much like an eye."
    ],
    [
     "nar",
     "It's looking at them."
    ]
   ]
  },
  {
   "id": "c191",
   "act": 27,
   "title": "Petals",
   "req": 100,
   "blurb": "The Flower has guards, and they don't have faces.",
   "steps": [
    {
     "title": "Petals"
    },
    {
     "bg": "flowerheart"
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
     "The eye in the heart doesn't blink."
    ],
    [
     "nar",
     "It's round, and gold, and deep, and it's looking at {N}. He can feel it. Not like being measured. Not like the plates, or the Keepers, or the Tithe. Like being looked at by something very young that's just been hurt and doesn't understand why."
    ],
    [
     "nar",
     "Through the see-through petals, {N} can see the whole world."
    ],
    [
     "nar",
     "He didn't expect that. From up here the sea is a great gold plate tilted toward the stem from every side, all of it leaning in. Islands he doesn't know. Coasts with no names. Ice, far north, white as a tablecloth. And a long way off, so small he could cover it with his thumbnail, a hill with a wall round its foot and a tower at its harbour mouth. The Saltgate. He can see the lamps on it, a little golden smudge. And at the top of the tower, a tiny light, blinking. Long, short, short. Tamsin's code. Hanne must be doing the shutter."
    ],
    [
     "nar",
     "He can't read it from here. He doesn't need to. It'll be something like: are you all right. It'll be Mom asking, through Hanne, through Tamsin, through a lamp, across all that water."
    ],
    [
     "nar",
     "Then the petals move again."
    ],
    [
     "nar",
     "Not the big ones. Smaller ones, low down, near the root floor, that {N} took for folds and shadows. They unfold. They stand up. And they're not petals. They're people. Sort of. Tall, thin shapes of white and gold light, taller than Bran, with long arms like stems and no faces at all. Just a smooth curve where a face should be, like the inside of a shell. Six of them. Ten. More, coming down off the curves of the bowl."
    ],
    [
     "nar",
     "They step between the heart and the four people on the root floor. They don't attack. They just stand there, in a line, very close together. And they're shaking."
    ],
    [
     "a8_aran",
     "They're guards."
    ],
    [
     "me",
     "They're scared."
    ],
    [
     "a8_aran",
     "Both. That's what most guards are."
    ],
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "Seren has her sword up. Oke has her glass knife. {N} puts out a hand to stop them, and walks forward, slowly, palms open, toward the line of trembling light."
    ],
    [
     "me",
     "We're not him. We didn't come to cut. We came to ask."
    ],
    [
     "nar",
     "The nearest one tilts its smooth blank face down at him."
    ],
    [
     "nar",
     "And then, behind it, the heart beats. Hard. Out of time. Where Crane's three cuts are in the cord, the sap starts pouring, gold and fast, down onto the root floor. The whole Flower shudders like something with a fever."
    ],
    [
     "nar",
     "The guards turn on them all at once."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c191b1",
      "name": "The Guards of the Heart",
      "area": "flowerheart",
      "tier": 96,
      "mission": "clear",
      "style": "flood",
      "rise": 55,
      "dryMin": 230,
      "waves": [
       [
        [
         "petalguard",
         8
        ]
       ],
       [
        [
         "petalguard",
         10
        ],
        [
         "rootspawn",
         8
        ]
       ],
       [
        [
         "petalguard",
         14
        ]
       ]
      ],
      "tip": "The Flower's guards are afraid. The sap from Crane's cuts is flooding the root floor. Keep to the dry root."
     }
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "They don't bleed when they die."
    ],
    [
     "nar",
     "That's what {N} remembers afterwards. When a guard is beaten, the light in it goes out from the edges in. Its long arms go brown, then grey, then dry, like a flower left too long in a vase. And then they snap. Arm, then leg, then the long thin body, cracking and folding and falling in pieces onto the root floor, where they crumble into a pale dust that the flood of sap carries away."
    ],
    [
     "nar",
     "They make a sound when they go. A dry little crackle, like stepping on a dead leaf."
    ],
    [
     "nar",
     "{N} hates it. He hates every single one."
    ],
    [
     "nar",
     "Seren does too. He can see it in her face. She fights them the way she'd fight a frightened horse, trying to get them to back off, not to break. They won't back off. They come back every time, shaking, between her and the heart."
    ],
    [
     "nar",
     "Oke stops for a breath next to {N}. She signs fast, with sap dripping off her glass knife."
    ],
    [
     "p2_oke",
     "[She signs] They don't hate us. They don't know what we are. That's worse."
    ],
    [
     "me",
     "I know."
    ],
    [
     "p2_oke",
     "[She signs] In Hush, the dark was like this. Scared of the light. Hurt anything that came. Remember."
    ],
    {
     "music": "boss"
    },
    [
     "nar",
     "Then the biggest one comes down."
    ],
    [
     "nar",
     "It's been standing at the very back the whole time, right under the heart, a giant one, twice the height of the others, with a crown of curled petals round its blank face and arms that end in long edges like the ones that closed on Crane. It hasn't moved till now. It's been waiting."
    ],
    [
     "nar",
     "It steps down onto the root floor between {N} and the heart, and lowers its huge smooth head, and looks at him. Trembling all over."
    ],
    [
     "nar",
     "Then it lifts its arms."
    ],
    {
     "music": "boss"
    },
    {
     "battle": {
      "id": "c191b2",
      "name": "The Petal Knight",
      "area": "flowerheart",
      "tier": 96,
      "mission": "boss",
      "boss": "a27_petal",
      "style": "flood",
      "rise": 75,
      "dryMin": 250,
      "waves": [
       [
        [
         "petalguard",
         6
        ]
       ]
      ],
      "tip": "The heart's last guard. It's terrified. Stay on the dry root as the sap rises."
     }
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "The Petal Knight goes down on one knee."
    ],
    [
     "nar",
     "The light is going out of it from the edges, like the others. Its long blade-arms go brown first. Then its crown. It's still trying to stand up. Still trying to keep itself between {N} and the heart. Its blank face turns, slowly, toward the heart above it on its cord."
    ],
    {
     "choice": [
      {
       "t": "Stay with it while it goes. Put your hand on it.",
       "note": "You stayed with the Petal Knight while it withered.",
       "set": {
        "p2_petal_held": 1
       },
       "steps": [
        [
         "nar",
         "{N} kneels down in the rising sap next to it. He puts his wrapped hand on its arm, where the light is going grey."
        ],
        [
         "nar",
         "The Door opens a crack. Just enough. He feels what it feels. It's not anger. It's not even fear any more. It's the feeling of a dog on a doorstep, who was told to guard the house, and has, and is very tired, and still doesn't know who the man with the knife was, or why."
        ],
        [
         "me",
         "I'm sorry. I'm sorry. You did it right."
        ],
        [
         "nar",
         "The arm snaps under his hand, softly, like a dry stalk. The rest of it follows."
        ]
       ]
      },
      {
       "t": "Let it go. Don't look away from what you did.",
       "note": "You watched the Petal Knight wither and didn't look away.",
       "set": {
        "p2_petal_watched": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't kneel. He doesn't look away, either. He stands in the rising sap and watches all of it, because he did it, and he thinks the least he can do is see it."
        ],
        [
         "nar",
         "The arms go first. Then the crown. Then the long body folds down on itself, crackling, piece by piece, like a tall dead flower that the wind has finally found."
        ],
        [
         "nar",
         "When it's over he stands there a long time, looking at the dust going round in the gold sap at his feet."
        ]
       ]
      }
     ]
    },
    [
     "log",
     "The heart has guards. Petals that stand up, with no faces. They were afraid. We had to fight them."
    ],
    [
     "log",
     "When they die they wither and snap, like dead flowers."
    ],
    [
     "log",
     "The biggest one tried to stand up the whole time."
    ],
    {
     "gain": {
      "gold": 5640,
      "xp": 18920
     }
    },
    {
     "L": "me",
     "R": "a10_seren"
    },
    [
     "nar",
     "For a minute the four of them just stand there in the sap, breathing. Seren sits down on a root with the bell-city sword across her knees and looks at her hands. They're covered in pale dust up to the wrist."
    ],
    [
     "a10_seren",
     "I've fought a lot of things, Vey. I've never fought anything that was sorry."
    ],
    [
     "nar",
     "Oke sits next to her. After a while she takes Seren's dusty hand and wipes it clean on her own sleeve, slowly, finger by finger. Seren lets her."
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
     "There's nothing between them and the heart now."
    ],
    [
     "nar",
     "It hangs on its cord above the root floor, the size of a house, closed tight, beating hard and out of time. The eye has gone. The crack it looked through has folded shut. Gold sap is still running from Crane's three cuts, down the cord, onto the floor, round their ankles."
    ],
    [
     "nar",
     "Every beat, the light everywhere goes a little dimmer. {N} can feel it. The whole world, a little dimmer, every beat."
    ],
    [
     "nar",
     "He walks up to it. He has to stand on his toes to reach. He puts both his hands flat on the heart, burned palms and all, through the rags."
    ],
    [
     "me",
     "Please. I'm asking. Let me in. I'm not him. I'm asking."
    ],
    [
     "nar",
     "And he opens the Door."
    ],
    [
     "nar",
     "All of it. Everything he is. Wider than at Hush, wider than the Tithe. He lets every bit of light he has go out of his hands and into the heart, asking, asking, the way the Deepling asked with its open fin."
    ],
    [
     "nar",
     "The heart doesn't open."
    ],
    [
     "nar",
     "It's like knocking on a wall. Like pushing on a fist. His light goes into it and slides off, the way rain slides off a closed umbrella. The heart only folds tighter. Beats harder. Afraid."
    ],
    [
     "nar",
     "He tries again. Softer. He thinks of Maud's notebook, and the raindrop on Pia's finger, and Ulla at the ice hole. He tries not gripping. He tries just being there."
    ],
    [
     "nar",
     "It's no use. You can't hold a thing still and open it at the same time. One hand has to keep it from shaking. The other has to knock. He only has himself."
    ],
    [
     "nar",
     "He tries again. And again. His knees go. He's holding himself up on the heart with his hands."
    ],
    [
     "nar",
     "Behind him, Seren says his name. He doesn't answer."
    ],
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad is standing at the edge of the root floor, on his cane, in the gold sap up to his shins. He's watching. He's got the look. The far-away one, behind the eyes."
    ],
    [
     "nar",
     "Only he isn't far away now. He's here. He's looking at the heart like a man looking at a lock he's seen before."
    ],
    [
     "nar",
     "{N} takes his hands off it. They're shaking."
    ],
    [
     "me",
     "It won't open. Dad. It won't open to me."
    ]
   ]
  },
  {
   "id": "c192",
   "act": 27,
   "title": "The Heart Shut",
   "req": 100,
   "blurb": "Someone has to hold it still while someone else knocks.",
   "steps": [
    {
     "title": "The Heart Shut"
    },
    {
     "bg": "flowerheart"
    },
    {
     "music": "sad"
    },
    {
     "L": "me",
     "R": "a8_aran"
    },
    [
     "nar",
     "Dad comes across the root floor through the gold sap. Slowly. Cane, good leg, bad leg. He stops in front of {N} and looks at the heart over his son's shoulder, up close, for the first time."
    ],
    [
     "a8_aran",
     "It's like a lamp with the shutter jammed. You can pour all the oil you like into it. It won't light. It's shaking too hard to catch."
    ],
    [
     "me",
     "Then how do you light it?"
    ],
    [
     "a8_aran",
     "Somebody holds it still. And somebody else strikes the match."
    ],
    [
     "nar",
     "{N} knows what he means. He knew it a minute ago, with his hands on the heart, failing. One hand to stop it shaking. One hand to knock. He only has himself."
    ],
    [
     "me",
     "Seren could hold it. Oke could."
    ],
    [
     "a8_aran",
     "Could they?"
    ],
    [
     "nar",
     "Seren is already on her feet. She walks up to the heart and puts her hand on it, and grits her teeth, and the light slides off her like water off glass. She's not a Keeper. She's never held anything but a sword. Oke tries. Same. The heart doesn't even notice them."
    ],
    [
     "a8_aran",
     "It doesn't know them. It's not their fault. It's got to be someone it knows."
    ],
    [
     "me",
     "It doesn't know anyone."
    ],
    [
     "a8_aran",
     "It knows me."
    ],
    {
     "music": "story"
    },
    [
     "nar",
     "He sits down on a root, because his leg hurts, and lays the cane across his knees. And he tells him. Not all of it. Just the end."
    ],
    [
     "a8_aran",
     "You know what I took, the winter you were born. You know where from. The post in the wall, behind the loose stone. A sliver of it, no bigger than my little finger. I had my reasons. They were good reasons, and they were wrong."
    ],
    [
     "a8_aran",
     "Then you grabbed it off the shelf over your cot, and it went into your hand. And I got scared, the way Crane was scared. So one night I took Pim's second-best boat and I rowed out. I thought I was rowing for the far wall. The water brought me here. The one spot in the whole sea that never moves."
    ],
    [
     "a8_aran",
     "I didn't row out to look. I rowed out to give it back. Me, for the bit I took. My light, my years. Whatever it wanted."
    ],
    [
     "me",
     "Did you?"
    ],
    [
     "a8_aran",
     "I sat in that boat all night with my hands over the side. All I had to do was say it. Take me instead."
    ],
    [
     "nar",
     "He holds up his hand. The white fingertips. They went white in the storm on the way north, holding the lamps. But {N} sees now what was under the white all along. In the tip of every finger, a thin gold line, very faint, like a splinter under the skin."
    ],
    [
     "a8_aran",
     "I couldn't. Not because I was scared to go. Because the trade wasn't mine to make. What it wanted wasn't in my hand any more. It was in you. You can't give back a thing that's already somebody's son. So I rowed home, and never got where I meant to. And I've had a bit of it stuck in these fingers for eighteen years, like a splinter, waiting."
    ],
    [
     "a8_aran",
     "That's how it knows me. I'm the man who stole from it. And I'm the man who came back."
    ],
    {
     "choice": [
      {
       "t": "Say no. Beg him not to.",
       "note": "You begged Dad not to.",
       "set": {
        "p2_dad_begged": 1
       },
       "steps": [
        [
         "me",
         "No. Dad, no. We'll find another way. We'll go back down. Hanne can work it out. There's always a way. Please."
        ],
        [
         "nar",
         "Dad lets him finish. He doesn't interrupt. He never does."
        ],
        [
         "a8_aran",
         "There's always a way. You're right. This is it. I'm sorry, son. I'm sorry it's this one."
        ]
       ]
      },
      {
       "t": "Don't argue. Ask him what he needs.",
       "note": "You asked Dad what he needed.",
       "set": {
        "p2_dad_asked": 1
       },
       "steps": [
        [
         "nar",
         "{N} doesn't argue. He wants to. Everything in him wants to. But Dad has the look Mom gets when the bread's done and there's nothing more to say about it."
        ],
        [
         "me",
         "What do you need?"
        ],
        [
         "nar",
         "Dad smiles. Properly. The first time in weeks."
        ],
        [
         "a8_aran",
         "Get me up there. And then don't look away. That's all."
        ]
       ]
      }
     ]
    },
    [
     "nar",
     "Dad looks past him, at Seren."
    ],
    [
     "a8_aran",
     "You'll take him home."
    ],
    [
     "a10_seren",
     "I'm not his nurse."
    ],
    [
     "a8_aran",
     "No. You're his friend. That's harder, and you're doing it anyway. Take him home."
    ],
    [
     "nar",
     "Seren's jaw goes tight. She nods once."
    ],
    [
     "a8_aran",
     "And Oke. Thank you for my coat."
    ],
    [
     "nar",
     "Oke signs something. {N} doesn't know the sign. Dad seems to."
    ],
    {
     "music": "battle"
    },
    [
     "nar",
     "Dad puts his cane down on the root and stands, and walks to the heart."
    ],
    [
     "nar",
     "The moment he touches the cord, the heart knows him. {N} can feel it. The whole Flower jerks, like a sleeper hearing a voice it remembers from a long time ago. And it panics."
    ],
    [
     "nar",
     "The sap from Crane's cuts comes pouring down the cord in floods. The root floor fills. And out of the sap, out of the bowl of petals, out of the walls of light, everything that's left in the Flower that can move comes for the man at its heart. Pale bulbs. Thin trembling guards, half-grown, no taller than children."
    ],
    [
     "nar",
     "Dad doesn't let go of the cord. He's climbing it. Slowly. Hand over white hand."
    ],
    {
     "music": "battle"
    },
    {
     "battle": {
      "id": "c192b1",
      "name": "Hold the Root Floor",
      "area": "flowerheart",
      "tier": 96,
      "mission": "protect",
      "style": "flood",
      "rise": 60,
      "dryMin": 230,
      "ally": "a8_aran",
      "protect": "a8_aran",
      "waves": [
       [
        [
         "petalguard",
         8
        ],
        [
         "rootspawn",
         14
        ]
       ],
       [
        [
         "petalguard",
         10
        ],
        [
         "rootspawn",
         16
        ]
       ],
       [
        [
         "petalguard",
         14
        ]
       ]
      ],
      "tip": "Dad is climbing to the heart. Everything in the Flower is coming for him. Keep him safe and stay on the dry root."
     }
    },
    {
     "music": "sad"
    },
    [
     "nar",
     "The last of the half-grown guards withers at the foot of the cord with a sound like paper. The sap stops rising."
    ],
    [
     "nar",
     "Dad is at the top of the cord. He's got both arms round the heart, the way you'd hold a big frightened dog, or a child having a nightmare. His cheek is against it."
    ],
    [
     "nar",
     "And the heart goes still."
    ],
    [
     "nar",
     "It doesn't stop beating. It just stops shaking. For the first time since {N} came up the spiral, it beats slow and even and steady. Like someone breathing out."
    ],
    [
     "nar",
     "Dad's hands are glowing."
    ],
    [
     "nar",
     "Not white. Gold. The splinter of light that's been in his fingers for eighteen years is coming out, through his skin, into the heart. And it's not stopping at his fingers. It's going up his wrists. Up his arms."
    ],
    [
     "a8_aran",
     "Now, son. Ask."
    ],
    [
     "nar",
     "{N} puts his hands on the heart, below Dad's. And he opens the Door."
    ],
    [
     "nar",
     "This time it doesn't slide off. The heart is held. Still. It can hear him. And he asks. Not with words. With everything. The way the Deepling asked. The way Quill's plate reads. Here's what I'm giving. Here's what I want. Will you?"
    ],
    [
     "nar",
     "Above him, Dad is burning."
    ],
    [
     "nar",
     "It doesn't look like fire. It looks like a lamp at dawn. When the sun comes up and the lamp's still lit, and you look at it, and you can't tell any more if it's on or off, because everything round it is so bright. Dad is like that. Getting paler. Thinner. Shining. His coat. His hair. His face against the heart, eyes closed, calm."
    ],
    [
     "nar",
     "{N} remembers things. Not on purpose. They just come."
    ],
    [
     "nar",
     "Dad on the ice at Kell, cupping a candle flame in the wind, teaching him to keep it still. Four seconds. That's good. That's better than I ever did. Dad carrying him up Lantern Row on his shoulders when he was six, with a broken arm, singing a stupid song about a herring so he wouldn't cry. Dad at the end of the quay every evening of {N}'s life, leaning on his cane, looking out at this exact place on the sea and never saying why."
    ],
    [
     "nar",
     "He was looking at it because he knew he'd have to come back."
    ],
    [
     "nar",
     "{N} can see the petals through him now."
    ],
    [
     "a8_aran",
     "Tell your mother."
    ],
    [
     "me",
     "Tell her what?"
    ],
    [
     "a8_aran",
     "She'll know. She always knows. Tell her anyway."
    ],
    [
     "nar",
     "His voice is very quiet. Like someone talking in the next room."
    ],
    [
     "a8_aran",
     "I rowed out to give it back, {N}. I finally did."
    ],
    [
     "nar",
     "And then there's no one holding the heart. There's just light where he was, warm and gold, sinking into the folds of it like water into sand. And then not even that."
    ],
    [
     "nar",
     "The cane is lying on the root floor, in the sap, where he put it down."
    ],
    {
     "gain": {
      "gold": 5680,
      "xp": 19040
     }
    },
    [
     "log",
     "The heart wouldn't open to a Door alone. Someone had to hold it still. Someone it knew."
    ],
    [
     "log",
     "Dad. He rowed out here once, long ago, with what he took. He couldn't give it back. It was in me."
    ],
    [
     "log",
     "He held the heart. I asked. He burned out like a lamp at dawn."
    ],
    [
     "log",
     "He finally gave it back."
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
     "{N} is on his knees in the sap. He doesn't remember kneeling. Seren is next to him with her hand on his back. Oke has picked up the cane and is holding it in both arms like a baby."
    ],
    [
     "nar",
     "Nobody says anything. There isn't anything."
    ],
    [
     "nar",
     "{N} reaches out and takes the cane from Oke. It's warm where Dad's hand held it. The handle is worn smooth in the exact shape of his grip, from years and years of the same hand in the same place, every evening, at the end of the quay. {N} puts his own hand there. It doesn't fit. It's not supposed to."
    ],
    [
     "nar",
     "Then, above them, there's a sound."
    ],
    [
     "nar",
     "A soft one. Like a breath. Like a fist that's been clenched all night, finally letting go."
    ],
    [
     "nar",
     "{N} looks up."
    ],
    [
     "nar",
     "The heart is opening."
    ]
   ]
  }
 ],
 "jobs": [
  {
   "id": "j_a26_gauge",
   "name": "The Tide Posts",
   "giver": "hanne",
   "tip": "Hanne needs readings from the old tide posts along the harbour, and eels keep coming up the posts. Keep her safe while she writes, and stay on the dry stones.",
   "req": 68,
   "area": "harbourdusk",
   "tier": 93,
   "mission": "survive",
   "time": 50,
   "style": "flood",
   "rise": 50,
   "dryMin": 240,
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
    "gold": 5400,
    "xp": 11200
   },
   "bg": "harbourdusk",
   "intro": [
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "hanne",
     "Six posts. One reading each. I'll be quick if nothing bites me."
    ],
    [
     "me",
     "And if something bites you?"
    ],
    [
     "hanne",
     "Then I'll be slower and very cross. Stand there and look big."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "hanne"
    },
    [
     "nar",
     "The last eel coils round the sixth post and won't let go. {N} brings the iron gauge-cap down on its head, and down again, until the coils slide off the post and it drops into the water in two loose loops and doesn't move."
    ],
    [
     "hanne",
     "Six readings. All bad. But they're mine, and they're right. That's something."
    ]
   ]
  },
  {
   "id": "j_a26_garden",
   "name": "The Lawn Garden",
   "giver": "maren",
   "tip": "Mom planted onions and greens on the lawn inside the Collegium gate for the soup, and pale things keep digging them up at night. Clear them before morning.",
   "req": 69,
   "area": "kagate",
   "tier": 93,
   "mission": "clear",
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
      "ledgerling",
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
    "gold": 5440,
    "xp": 11300
   },
   "bg": "kagate",
   "intro": [
    {
     "L": "me",
     "R": "maren"
    },
    [
     "maren",
     "Somebody's been in my onions. Not a fox. A fox doesn't leave slime."
    ],
    [
     "me",
     "I'll sit up tonight."
    ],
    [
     "maren",
     "Take a blanket. And don't step on the greens. They're for Friday."
    ]
   ],
   "outro": [
    {
     "L": "me",
     "R": "maren"
    },
    [
     "nar",
     "The last one is halfway down a hole it dug under the onion bed. {N} pulls it out by the legs and swings it against the stone edge of the lawn, once, twice, until it bursts and stops kicking."
    ],
    [
     "maren",
     "Good. Now help me fill the holes in. Gently. You're not fighting the onions."
    ]
   ]
  }
 ],
 "pits": []
});})();
