/* MEASURED - part a12: The Siege, chapters 75-81. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a12",
"cast": {
"a13_vask": {
"name": "Admiral Vask",
"title": "The First Shore fleet · Weighed: Gold",
"look": {
"hair": "#8a8a8a",
"hairStyle": "short",
"skin": "#d8b498",
"top": "#1a2030",
"top2": "#d8c070",
"pants": "#141820",
"eye": "#5a4a3a",
"beard": true,
"cape": "#2a2030",
"weapon": "sword",
"weaponCol": "#ffe08a"
}
}
},
"bosses": {
"a13_taker": {
"name": "Taker Prime",
"title": "A brass cage that eats walls",
"draw": "golem",
"hp": 45000,
"dmg": 162,
"spd": 55,
"r": 50,
"s": 3.5,
"col": "#b89048",
"bul": "#fff0a0",
"pat": [
"beam",
"spiral",
"summon:knight",
"slam",
"ring",
"beam",
"rain"
]
},
"a13_tower": {
"name": "The Siege Tower",
"title": "Thirty feet of wood, brass and anger",
"draw": "ogre",
"hp": 46000,
"dmg": 164,
"spd": 75,
"r": 50,
"s": 3.4,
"col": "#6a5038",
"bul": "#ffc080",
"pat": [
"slam",
"summon:goblin",
"chase",
"ring",
"slam",
"rain"
]
},
"a13_vask_b": {
"name": "Admiral Vask",
"title": "Weighed: Gold · Never retreated",
"draw": "person",
"hp": 47000,
"dmg": 168,
"spd": 140,
"r": 22,
"s": 1.35,
"col": "#1a2030",
"bul": "#ffe08a",
"pat": [
"lunge",
"slam",
"beam",
"summon:knight",
"fan",
"lunge",
"ring"
],
"cast": "a13_vask"
},
"a13_flagtaker": {
"name": "The Flagship Taker",
"title": "The biggest cage in the fleet",
"draw": "golem",
"hp": 48000,
"dmg": 170,
"spd": 60,
"r": 52,
"s": 3.6,
"col": "#c8a050",
"bul": "#fff4c0",
"pat": [
"beam",
"summon:wraith",
"spiral",
"slam",
"rain",
"beam",
"teleport"
]
},
"a13_gold": {
"name": "The Gold Hunters",
"title": "Orrel's best. Sent to put the signal out.",
"draw": "golem",
"hp": 49000,
"dmg": 172,
"spd": 100,
"r": 46,
"s": 3.1,
"col": "#d8b048",
"bul": "#ffe8a0",
"pat": [
"fan",
"summon:knight",
"lunge",
"beam",
"ring",
"slam"
]
},
"a13_hound": {
"name": "The Admiral's Hound",
"title": "It was chained to the flagship. Not any more.",
"draw": "spider",
"hp": 50000,
"dmg": 175,
"spd": 145,
"r": 46,
"s": 3.2,
"col": "#3a3a40",
"bul": "#d0d0e0",
"pat": [
"lunge",
"summon:spider",
"rain",
"fan",
"lunge",
"ring",
"beam"
]
}
},
"chapters": [
{
"id": "c75",
"act": 13,
"title": "Day Two",
"req": 50,
"blurb": "Forty Takers pull on the wall. The Saltmere dead don't let go.",
"steps": [
{
"title": "Day Two"
},
{
"bg": "wall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"Day two. Forty Takers hum on forty ships. The noise is in your teeth."
],
[
"nar",
"The black stone of the Saltgate is going grey again. Not slowly. You can watch it spread, like ink in water."
],
[
"corin",
"They're pulling the Saltmere lights out of the wall. All at once."
],
[
"nar",
"Then something happens nobody expected. The lights don't let go."
],
[
"nar",
"Along the whole mile, gold shapes rise out of the stone. People. Made of light. A net-maker with her arms crossed. A cooper. A laundress in an apron, standing with her feet apart, like she's going to tell somebody off."
],
[
"think",
"Hester Vey."
],
[
"corin",
"They're holding on. They chose the wall. They're not leaving it for anyone."
],
[
"me",
"Then let's help them."
],
{
"music": "battle"
},
{
"battle": {
"id": "c75b1",
"name": "The Grey Spreads",
"area": "wall",
"tier": 40,
"mission": "hold",
"waves": [
[
[
"wraith",
24
],
[
"bat",
20
]
],
[
[
"knight",
14
],
[
"goblin",
18
]
],
[
[
"mage",
14
],
[
"drake",
5
]
],
[
[
"golem",
6
],
[
"knight",
12
]
]
],
"ally": "corin",
"time": 75,
"tip": "The Takers are pulling hard. Hold the black part of the wall while the Saltmere dead fight back!"
}
},
[
"nar",
"The biggest Taker is on a barge right under the wall, close enough to spit on. It's the size of a house, and it's winning."
],
{
"music": "boss"
},
{
"battle": {
"id": "c75b2",
"name": "Taker Prime",
"area": "docks",
"tier": 41,
"mission": "boss",
"waves": [
[
[
"knight",
14
],
[
"wraith",
10
]
]
],
"ally": "teo",
"boss": "a13_taker",
"tip": "Boss! The biggest Taker in the fleet. Jump down onto the barge and break it!"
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
"Taker Prime cracks open. Half a mile of wall goes black again in one breath. Up on the stone, Hester Vey's light turns round and looks down at {N}. Then she nods. Like Mom does when the washing's done right."
],
[
"teo",
"One down. Thirty-nine."
],
{
"gain": {
"gold": 2380,
"xp": 7700
}
},
[
"log",
"Day two. The Saltmere dead stood up out of the wall and held on. Hester Vey was one of them, feet apart, like Mom."
],
[
"log",
"Broke Taker Prime on a barge under the wall. Half a mile went black again. Thirty-nine left."
]
]
},
{
"id": "c76",
"act": 13,
"title": "Boarding Towers",
"req": 50,
"blurb": "Thirty-foot towers drop bridges onto the wall. Daws goes fishing.",
"steps": [
{
"title": "Boarding Towers"
},
{
"bg": "city"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"Day three. The ships stop pulling and start building. Wooden towers rise on their decks. Thirty feet tall. With bridges on top that drop onto the wall."
],
[
"nar",
"By noon, they're over. Into the Saltgate ward. Grell's streets."
],
[
"a6_grell",
"Not my ward. Not again. I carried kids out of windows here."
],
{
"L": "me",
"R": "a7_daws"
},
{
"if": "a7_daws_watch",
"then": [
[
"nar",
"Jory Daws is out of the Watch's cells. Calloway let everyone out who could hold a net. He has forty of them, and he knows exactly where to throw them."
]
],
"else": [
[
"nar",
"Jory Daws and forty net-menders are on the rooftops with the biggest nets in the city."
]
]
},
[
"a7_daws",
"Fishing. That's all this is. Big fish with swords."
],
{
"music": "battle"
},
{
"battle": {
"id": "c76b1",
"name": "Saltgate Ward",
"area": "city",
"tier": 41,
"mission": "clear",
"waves": [
[
[
"goblin",
24
],
[
"archer",
16
]
],
[
[
"knight",
14
],
[
"goblin",
18
]
],
[
[
"mage",
14
],
[
"knight",
12
]
],
[
[
"ogre",
5
],
[
"archer",
14
]
]
],
"ally": "a6_grell",
"tip": "Boarders are in the streets. Daws is netting them from the roofs. Clear them out!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c76b2",
"name": "The Siege Tower",
"area": "city",
"tier": 41,
"mission": "boss",
"waves": [
[
[
"goblin",
16
],
[
"archer",
10
]
]
],
"ally": "a7_daws",
"boss": "a13_tower",
"tip": "Boss! One of the towers came all the way over and it's alive. Bring it down before more come across!"
}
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
"The tower falls across the street in a cloud of dust. The boarders go back over the wall the way they came. Grell's ward holds."
],
[
"nar",
"Corin is sitting on the step of the bakery with his hands in a bucket of cold water. They're shaking again. Worse than after the breach."
],
[
"corin",
"I lit the wall end to end four times today. My hands think they're on fire."
],
[
"me",
"Stop for a night."
],
[
"corin",
"Tomorrow they go for the gate. Penhallow's gate. I'll stop when he does."
],
{
"gain": {
"gold": 2420,
"xp": 7800
}
},
[
"log",
"Day three. Boarding towers. Grell's ward. Daws and forty net-menders fished boarders off the roofs."
],
[
"log",
"Brought down a living siege tower. Corin's hands are shaking worse than ever. Tomorrow they go for the gate."
]
]
},
{
"id": "c77",
"act": 13,
"title": "The Gate",
"req": 50,
"blurb": "Penhallow stands in front of the oldest gate in the city with no helmet. He's good with doors.",
"steps": [
{
"title": "The Gate"
},
{
"bg": "wall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Day four. The Saltgate's main gate is older than the wall around it. Iron and oak and two hundred years of salt. Penhallow stands in front of it with no helmet."
],
[
"penhallow",
"Middle, Vey. The light's in the middle. That's your job."
],
[
"me",
"And yours?"
],
[
"penhallow",
"Mine's the door. I'm good with doors."
],
[
"nar",
"The flagship comes in on the tide. On the front deck, in gold armour, the admiral. Vask. He doesn't look at the wall. He looks at the gate."
],
{
"music": "battle"
},
{
"battle": {
"id": "c77b1",
"name": "Day Four",
"area": "wall",
"tier": 42,
"mission": "survive",
"waves": [
[
[
"knight",
20
],
[
"goblin",
22
]
],
[
[
"mage",
14
],
[
"bat",
20
]
],
[
[
"ogre",
5
],
[
"knight",
14
]
],
[
[
"golem",
6
],
[
"drake",
5
]
],
[
[
"knight",
18
],
[
"mage",
12
]
]
],
"ally": "isolde",
"time": 85,
"tip": "Everything they have is coming at the gate. Hold the middle of the wall until the tide turns!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"The tide doesn't turn fast enough. The flagship rams the gate. The oak splits. And Admiral Vask walks through the gap with a sword as long as a door."
],
[
"nar",
"Penhallow is between him and the city. He's been hit. Twice. He's still standing. That's what his knack does. It holds."
],
[
"nar",
"{N} drops down off the wall and lands next to him."
],
[
"penhallow",
"I said middle."
],
[
"me",
"This is the middle now."
],
{
"music": "boss"
},
{
"battle": {
"id": "c77b2",
"name": "Admiral Vask",
"area": "wall",
"tier": 42,
"mission": "duel",
"boss": "a13_vask_b",
"tip": "Boss! The admiral himself. Gold, and he's never retreated. Penhallow is holding the gate behind you. Win."
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Vask goes down on the broken stones. His fleet sees it from the water. The flagship backs off the gate with a long, ugly scrape."
],
[
"nar",
"But the gate is still falling. Both halves, leaning in. Tons of iron and oak, ready to come down on the street behind it. On the people behind it."
],
[
"nar",
"Penhallow puts his back against the left half and his hands against the right. And holds."
],
[
"penhallow",
"Get them back. Get everyone back from the gate."
],
[
"me",
"Let go! It'll crush you!"
],
[
"penhallow",
"Keel. A keel holds a ship together when everything's pushing."
],
[
"penhallow",
"...Named right."
],
[
"nar",
"He holds it until the last person is out of the street. Then a little longer, because he's Penhallow and he always does the maths twice."
],
[
"nar",
"Then he lets go."
],
{
"gain": {
"gold": 2460,
"xp": 7900
}
},
[
"log",
"Day four. Vask rammed the gate. Beat him on the broken stones. The flagship backed off."
],
[
"log",
"Penhallow held both halves of the falling gate until the street was empty. 'Named right.' Then he let go."
]
]
},
{
"id": "c78",
"act": 13,
"title": "Maths",
"req": 50,
"blurb": "A little book, a pencil too small for his hand, and a last line.",
"steps": [
{
"title": "Maths"
},
{
"bg": "office"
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
"The gate is a pile of stone. The street behind it is empty and whole. Under the stone, they find his little book and his pencil that's too small for his hand."
],
[
"nar",
"Calloway reads it in her office with the door shut. Only {N} is allowed in. She reads the last page twice."
],
[
"calloway",
"Volunteers for the wall. Every October since the vote. He counted them himself. Every year it went up."
],
[
"calloway",
"And then, last line. 'Didn't have to do the maths. Wonderful.'"
],
[
"nar",
"She puts the book down. She takes her glasses off. She's quiet for a very long time."
],
[
"calloway",
"I'd like it noted that I'm not all right."
],
{
"bg": "wall"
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
"Night. {N} is on the wall, looking at the fleet's lamps on the water. His hands are glowing without him asking. Brighter than they've ever been."
],
[
"think",
"Thirty-eight Takers. One flagship. I could go out there now. On my own. Finish it."
],
[
"think",
"Nobody's holding me back anymore. I'm not holding back anymore."
],
[
"nar",
"Dad sits down next to him on the stone. He doesn't say anything for a while. Then he does."
],
[
"a8_aran",
"I rowed out on my own once. Because I was sure. Because I was angry nobody believed me. Your mother still has the oars."
],
{
"choice": [
{
"t": "Go anyway. Alone.",
"set": {
"a13_alone": 1
},
"note": "You went out to the flagship alone that night. Dad didn't stop you. He rowed.",
"steps": [
[
"me",
"I have to."
],
[
"a8_aran",
"I know. Then you're not going alone. I'll row. I'm good at rowing. I'm bad at coming back. You do that part."
]
]
},
{
"t": "Take the Company.",
"set": {
"a13_company": 1
},
"note": "You took the Breakwater Company out to the flagship. Together.",
"steps": [
[
"me",
"Not alone. The Company. Whoever wants to come."
],
[
"nar",
"Everyone wants to come. Teo is already in the boat. Hanne has a list of who sits where."
]
]
},
{
"t": "Wait for morning. Think.",
"set": {
"a13_wait": 1
},
"note": "You waited for morning. Lio found something in the night that changed the plan.",
"steps": [
[
"nar",
"{N} sits on the wall until the sun comes up. He doesn't go. It's the hardest fight he's had all week."
],
[
"nar",
"At dawn, Lio runs up the steps with a captured sailor's letter. Iron writing. And everything changes."
]
]
}
]
},
{
"if": "a13_wait",
"then": [],
"else": [
{
"bg": "docks"
},
[
"nar",
"The flagship is quiet at night. Most of the crew are asleep. The Taker on its deck is the biggest in the fleet, humming with stolen light."
],
{
"music": "battle"
},
{
"battle": {
"id": "c78b1",
"name": "The Flagship by Night",
"area": "docks",
"tier": 42,
"mission": "escape",
"waves": [
[
[
"goblin",
22
],
[
"archer",
16
]
],
[
[
"knight",
14
],
[
"bat",
18
]
],
[
[
"mage",
14
],
[
"goblin",
16
]
]
],
"ally": "a8_aran",
"time": 60,
"tip": "Get across the flagship's deck to the big Taker before the crew wakes up!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c78b2",
"name": "The Flagship Taker",
"area": "docks",
"tier": 43,
"mission": "boss",
"waves": [
[
[
"knight",
14
],
[
"wraith",
10
]
]
],
"ally": "teo",
"boss": "a13_flagtaker",
"tip": "Boss! The biggest Taker in the fleet. Break it and every other one gets weaker!"
}
},
{
"music": "story"
},
[
"nar",
"The flagship's Taker cracks. Across the water, every other Taker stutters. Then {N} sees the crew, awake now, standing around him. Not attacking."
],
[
"nar",
"Grey clothes. Iron weights. Kids, some of them. Sixteen, seventeen. They look at the broken cage like it's the first good news they've ever had."
]
]
},
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"The fleet's crews are iron. Most of them. Pressed into service. Their families are on Iron Row. Orrel told them the Row would be emptied if they didn't sail."
],
[
"a8_lio",
"They don't know Seren holds the Row. Nobody's told them."
],
{
"gain": {
"gold": 2500,
"xp": 8000
}
},
[
"log",
"Penhallow's last line: 'Didn't have to do the maths. Wonderful.' Calloway is not all right."
],
[
"log",
"Almost went out alone. Dad told me about the oars. The fleet's crews are iron, forced to sail. They don't know Seren holds Iron Row."
]
]
},
{
"id": "c79",
"act": 13,
"title": "Iron Letters",
"req": 50,
"blurb": "Corin's hands are done. Someone else has to send the message.",
"steps": [
{
"title": "Iron Letters"
},
{
"bg": "wall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "corin"
},
[
"hanne",
"The boat code. Every sailor from the First Shore knows it. If we flash the news from the tower, every ship sees it."
],
[
"corin",
"My hands are done. I can't light a candle."
],
[
"nar",
"Corin holds them up. They shake so hard he has to put them in his armpits."
],
{
"L": "me",
"R": "pia"
},
[
"pia",
"I can do it."
],
[
"me",
"No."
],
[
"pia",
"I can hold sparks still. Long and short. Wex taught me, then Dad taught me to trim them. I've been practising the code with Hanne every night. Ask her."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"She's faster than Corin. I didn't want to say. He's sensitive."
],
{
"L": "me",
"R": "maren"
},
{
"if": "a6_pia_rules",
"then": [
[
"maren",
"Rule one. She comes home. You make sure of that. That's your only job tonight."
]
],
"else": [
[
"maren",
"I'll be on the tower stairs. If anything goes past you, it goes past me. And I do laundry. I'm very strong."
]
]
},
[
"nar",
"Pia climbs to the top of the tower. She cups her hands. Two sparks. Held still. Then she starts. Long. Short. Short. Long."
],
[
"nar",
"THE ROW IS FREE. SEREN GALD HOLDS IT. YOUR FAMILIES ARE SAFE. COME HOME."
],
[
"nar",
"Every Gold Hunter in the fleet sees it too. And they've been sent to put lights out."
],
{
"music": "battle"
},
{
"battle": {
"id": "c79b1",
"name": "The Signal",
"area": "wall",
"tier": 43,
"mission": "protect",
"waves": [
[
[
"bat",
24
],
[
"wraith",
18
]
],
[
[
"knight",
16
],
[
"archer",
14
]
],
[
[
"mage",
14
],
[
"drake",
6
]
],
[
[
"golem",
6
],
[
"knight",
14
]
]
],
"ally": "maren",
"protect": "pia",
"tip": "Pia is flashing the message to the whole fleet. Orrel's Gold Hunters are coming for her. Nothing gets to the top of the tower!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c79b2",
"name": "The Gold Hunters",
"area": "wall",
"tier": 43,
"mission": "boss",
"waves": [
[
[
"knight",
16
],
[
"bat",
10
]
]
],
"ally": "a8_aran",
"protect": "pia",
"boss": "a13_gold",
"tip": "Boss! Orrel's best, sent to put out your sister's light. Not tonight."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia never stops. Not once. Even when a gold sword goes past close enough to cut her hair. Long, short, short, long. Over and over, until her hands are blue."
],
[
"nar",
"Out on the water, one ship lowers its grey sail. Then another. Then six."
],
[
"pia",
"Did they see? Did they SEE?"
],
[
"me",
"They saw."
],
{
"gain": {
"gold": 2540,
"xp": 8100
}
},
[
"log",
"Corin's hands are done. Pia flashed the boat code from the tower: THE ROW IS FREE. COME HOME. She didn't stop once."
],
[
"log",
"Beat Orrel's Gold Hunters at the top of the tower. Six ships lowered their sails."
]
]
},
{
"id": "c80",
"act": 13,
"title": "Mutiny",
"req": 50,
"blurb": "Iron against gold, ship to ship. Rhee only needs one arm to point.",
"steps": [
{
"title": "Mutiny"
},
{
"bg": "docks"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"By dawn, the fleet is fighting itself. Iron crews against gold officers, ship to ship, deck to deck."
],
[
"nar",
"Rhee is on the dock with his arm in a sling and a sword in the other hand. He's been waiting all night."
],
[
"a8_rhee",
"My old ship. The Steady. Half the crew are from my street. I'm going aboard."
],
[
"me",
"With one arm?"
],
[
"a8_rhee",
"I only need one to point. They know which way I'm pointing."
],
{
"music": "battle"
},
{
"battle": {
"id": "c80b1",
"name": "Ship to Ship",
"area": "docks",
"tier": 43,
"mission": "clear",
"waves": [
[
[
"knight",
20
],
[
"archer",
16
]
],
[
[
"goblin",
22
],
[
"mage",
12
]
],
[
[
"golem",
6
],
[
"knight",
16
]
],
[
[
"ogre",
5
],
[
"archer",
14
]
]
],
"ally": "a8_rhee",
"tip": "The fleet is fighting itself. Help the iron crews take the decks back from the gold officers!"
}
},
[
"nar",
"On the flagship, something breaks its chain. It was bolted under the deck, kept for the end. Long legs. Lots of them. It doesn't care who's iron or gold."
],
{
"music": "boss"
},
{
"battle": {
"id": "c80b2",
"name": "The Admiral's Hound",
"area": "docks",
"tier": 43,
"mission": "boss",
"waves": [
[
[
"spider",
18
],
[
"bat",
12
]
]
],
"ally": "a8_rhee",
"boss": "a13_hound",
"tip": "Boss! The flagship's last beast is loose and it's attacking everyone. Put it down!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"By noon, it's over. Twenty-six ships with grey sails down. Fourteen with gold officers still aboard, pulling back to the edge of Saltmere, out of range."
],
[
"nar",
"On the flagship, Admiral Vask sits on a coil of rope with his hands tied. He's looking at the iron crew standing over him. He looks very old."
],
[
"a8_rhee",
"Kaspar Rhee, Admiral. I believe you had me fired on."
],
{
"gain": {
"gold": 2580,
"xp": 8200
}
},
[
"log",
"The fleet fought itself. Rhee took his old ship back with one arm. The Admiral's Hound broke loose. Put it down."
],
[
"log",
"Twenty-six ships surrendered. Fourteen pulled back. Vask is tied up on a coil of rope."
]
]
},
{
"id": "c81",
"act": 13,
"title": "Truce",
"req": 50,
"blurb": "A truce, a goodbye on the wall, and someone waiting on the yard step.",
"steps": [
{
"title": "Truce"
},
{
"bg": "docks"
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
"The truce is signed on the deck of the flagship. Dad writes it out by hand, because his handwriting is the neatest. Lio reads it out in both languages. It's the same language, mostly. Just different words for important things."
],
[
"a8_aran",
"No Takers. No chains in our water. Ships go home with whoever wants to go. Whoever wants to stay, stays. Invited."
],
[
"a8_lio",
"That last word took four hours. It was worth it."
],
{
"bg": "wall"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"That night, they say goodbye to Penhallow on the wall. The whole city comes. The iron too. The sailors from the fleet, standing at the back with their hats off."
],
[
"nar",
"Corin can't light the wall. His hands are done. So everyone else does."
],
[
"nar",
"Mosse lights the lamps by looking at them. Wex lights the fire pits. Pia holds two sparks still. Iron kids hold theirs. Grell, Daws, Odile, Bran, Mom, a thousand others. Everyone with a spark, holding it up."
],
[
"nar",
"And inside the stone, two thousand Saltmere lights shine back. The whole Saltgate glows, end to end, a mile of it, without anyone pouring."
],
[
"corin",
"Better than I ever did."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"Corin Vasse. Commander of the Saltgate. I'd like it noted it wasn't my idea. It was his. He left a list of who should take over. You were first."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"...He put me first?"
],
[
"calloway",
"In very small handwriting."
],
{
"bg": "office"
},
{
"music": "tense"
},
{
"L": "me",
"R": "varga"
},
[
"nar",
"At midnight, Varga is still in Vask's cabin with her gloves off. She's reading every order he was given. Then she comes out, fast."
],
[
"varga",
"Orrel was never on the fleet. Never meant to be."
],
[
"varga",
"Her last order to Vask: 'Keep them busy. Keep the boy on the wall. I am going to the Deep.'"
],
[
"think",
"Keep the boy on the wall."
],
[
"nar",
"{N} walks home through the empty streets. Canal Street. The laundry. The yard."
],
[
"nar",
"There's someone sitting on the step of the yard. A woman in plain clothes. A very small gold weight on a chain."
],
{
"L": "me",
"R": "a9_orrel"
},
[
"a9_orrel",
"I said you'd be back, Mr Vey. You were busy. So I came to you."
],
{
"gain": {
"gold": 2620,
"xp": 8300
}
},
[
"log",
"Truce signed. No Takers, no chains. Whoever wants to stay, stays. Invited. Penhallow's goodbye: the whole city held up a spark. The wall glowed end to end."
],
[
"log",
"Corin is Commander. Penhallow put him first. Varga: Orrel was never on the fleet. 'Keep the boy on the wall.' She's sitting on our yard step."
]
]
}
],
"jobs": [
{
"id": "j_a12_takers",
"tip": "Some of the fourteen ships are still sneaking Takers into the shallows. Break them.",
"name": "Cage Breaking",
"giver": "corin",
"req": 50,
"area": "basin",
"tier": 41,
"mission": "boss",
"time": 0,
"waves": [
[
[
"knight",
14
],
[
"wraith",
10
]
]
],
"boss": "a13_taker",
"reward": {
"gold": 1300,
"xp": 3900
},
"intro": [
[
"corin",
"Commander Vasse. I still hate it. There's a Taker in the shallows. My hands can't do it. Yours can."
]
]
}
],
"pits": []
});})();
