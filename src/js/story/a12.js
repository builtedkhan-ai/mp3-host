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
},
"a13_commodore": {
"name": "The Gold Commodore",
"title": "The last gold officer, with the flagship's spare Taker",
"draw": "golem",
"hp": 51000,
"dmg": 176,
"spd": 70,
"r": 50,
"s": 3.4,
"col": "#c8a040",
"bul": "#ffe8a0",
"pat": [
"slam",
"summon:knight",
"beam",
"ring",
"slam",
"rain"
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
"bg": "room"
},
{
"music": "tense"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"The laundry, before sunrise. Seven people on the ironing tables from yesterday. A fisherman with a burned arm. An iron boy with a cut head. Two fleet sailors, prisoners, who Mom is treating exactly the same as everyone else and scolding exactly the same too."
],
[
"maren",
"Hold still. I don't care whose side you're on. My table, my rules. Hold STILL."
],
[
"nar",
"The fleet sailor holds still. He looks at her like he's never been scolded by anyone who was also bandaging him. He probably hasn't."
],
[
"maren",
"Eat something before you go up. You didn't eat last night. I count too, you know. Not just Teo."
],
{
"bg": "siegewall"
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
"nar",
"She turns her head. She looks right at him. A light shaped like a woman, with Mom's way of standing and Pia's chin. She lifts one arm and points. Not at him. Out at the sea. At the biggest Taker, on the barge under the wall."
],
{
"choice": [
{
"t": "Put your hand on the wall. Give it a spark.",
"note": "On day two you gave the wall one of your sparks. The Saltmere lights held on harder.",
"steps": [
[
"nar",
"{N} puts his palm flat on the grey stone, and lets one spark go. Into the wall. Not thrown. Given."
],
[
"nar",
"All along the mile, the gold shapes brighten. Just a little. Enough. The grey stops spreading where his hand is, like a frost that met a warm window.",
"flash"
],
[
"think",
"They don't need saving. They need company."
]
],
"set": {
"a13_gave_wall": 1
}
},
{
"t": "Point where she's pointing.",
"note": "On day two you went where Hester Vey pointed: the biggest Taker.",
"steps": [
[
"me",
"Corin. The barge. She's telling us. That's the one."
],
[
"corin",
"...Your great-great-something is giving orders now? Fine. She's got the face for it."
]
],
"set": {
"a13_hester_point": 1
}
}
]
},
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
"area": "siegewall",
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
"siegemarine",
14
],
[
"goblin",
18
]
],
[
[
"weigher",
14
],
[
"drake",
5
]
],
[
[
"taker",
6
],
[
"siegemarine",
12
]
]
],
"ally": "corin",
"time": 75,
"tip": "The Takers are pulling hard. Hold the black part of the wall while the Saltmere dead fight back!"
}
},
{
"bg": "hall"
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
"At noon, {N} runs down to the Hall for water and stops dead in the doorway."
],
[
"nar",
"The Giving Table is out on the Hall steps. Quill is sitting at it in his good coat, pen in hand. And the queue goes down the steps, across the square, down Lamp Street, and out of sight. Old people. Kids. Iron. Fishermen. The baker, with flour on her arms. People who've never given in their lives."
],
[
"quill",
"The Takers are pulling. So the city decided to push. Nobody organised it. Mrs Fenn just put the table out this morning and they came."
],
[
"quill",
"Every spark that goes into the felt goes straight into the wall. Not much. A pinch each. But there are a lot of pinches."
],
[
"nar",
"A little boy puts his hand on the felt. It glows, very faintly. He looks up at Quill, worried it wasn't enough."
],
[
"quill",
"Thank you. Name, please. For the book."
],
[
"nar",
"The boy tells him. Quill writes it down, carefully, in his best handwriting, and blots it, and says 'Thank you' again, and means it."
],
[
"think",
"Two years ago, that man wrote 'Negligible' and didn't look up."
],
[
"think",
"Now he looks up every single time."
],
{
"bg": "siegewall"
},
{
"music": "battle"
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
"area": "blackship",
"tier": 41,
"mission": "boss",
"waves": [
[
[
"siegemarine",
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
{
"music": "story"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"At dusk, they sit on the wall eating bread Mom sent up in a basket with a note that says EAT in big letters. Teo has Marrow's book open on his knee."
],
[
"teo",
"Thirty-nine."
],
[
"me",
"Takers?"
],
[
"teo",
"Thirty-nine Takers. Forty-one people on this bit of wall. Two thousand and eleven in the stone. I count all of them now."
],
[
"nar",
"He holds up the book. On a new page, in big careful letters, a column: TAKERS. A column: US. A column: THEM IN THE WALL."
],
[
"teo",
"Marrow only counted us. I count everyone."
],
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
"choice": [
{
"t": "\"Get the kids out first. Up to the Hall.\"",
"note": "You told Grell to get the kids out of his ward first. He carried two himself, again.",
"steps": [
[
"me",
"Get the kids out. All of them. Up to the Hall. Mrs Fenn will take them."
],
[
"nar",
"Grell is already moving. He goes into the first house without knocking and comes out with a child on each hip. Again. The same way. {N} has a feeling he's had a lot of practice imagining it."
]
],
"set": {
"a13_grell_kids": 1
}
},
{
"t": "\"Hold the street. Every door.\"",
"note": "You told Grell to hold the street, door by door. His neighbours came out with pans.",
"steps": [
[
"me",
"Hold the street. Every door. If they want the ward, they go house by house."
],
[
"nar",
"Grell bangs on doors. Out come his neighbours, with pans, rolling pins, an old fishing spear, a cricket bat. One woman has a laundry paddle that looks like it's been in more fights than Bran."
],
[
"a6_grell",
"My ward. My people. We've been flooded. We've been Levied. We're not being BOARDED."
]
],
"set": {
"a13_grell_street": 1
}
}
]
},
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
[
"nar",
"And it is. From every rooftop on Grell's street, nets come down. Big ones, made for the deep-water boats, weighted with lead. Boarders go down under them like fish. Daws's net-menders sit on the ridges with their legs dangling, throwing and hauling and shouting at each other about technique."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Then, from the bottom of the street, a roar. Bran. With the whole Pit behind him. Every fighter who ever took a cut from him. Thirty of them. Old ones, young ones, ones who still owe him money."
],
[
"bran",
"Seventy-thirty, Vey! On all of them! I'm keeping a LIST!"
],
[
"me",
"Seventy-thirty of WHAT?"
],
[
"bran",
"I'll work it out later! Hit things!"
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
"siegemarine",
14
],
[
"goblin",
18
]
],
[
[
"weigher",
14
],
[
"siegemarine",
12
]
],
[
[
"chainbound",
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
[
"nar",
"{N} sits down next to him on the bakery step. The bucket water is steaming where Corin's hands are in it."
],
[
"corin",
"Do you know what my papers said? Hands. Light. Rank C. 'Steady.' That's it. 'Steady.' Not strong. Not special. Steady."
],
[
"corin",
"I've been steady my whole life. Steady at the Watch. Steady on the wall. Steady when you lot made me a Lieutenant of a company of frauds. ...I'd like to be something else, just once. Before my hands give out."
],
{
"choice": [
{
"t": "\"Steady is what holds walls.\"",
"note": "You told Corin steady is what holds walls. He said Penhallow told him the same thing once.",
"steps": [
[
"me",
"Steady's what holds walls. Not strong. Not special. Steady. Every single time."
],
[
"corin",
"...Penhallow said that. My first week. I thought he was being nice. Penhallow's never been nice in his life."
]
],
"set": {
"a13_corin_steady": 1
}
},
{
"t": "\"Then be something else tomorrow.\"",
"note": "You told Corin to be something else tomorrow. He said he'd think about what.",
"steps": [
[
"me",
"Then be something else tomorrow. Nobody's stopping you. Nobody gets to write it on a paper anymore."
],
[
"corin",
"...Like what?"
],
[
"me",
"I don't know. You'll know when you're doing it."
]
],
"set": {
"a13_corin_else": 1
}
}
]
},
{
"gain": {
"gold": 2420,
"xp": 7800
}
},
{
"bg": "room"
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
"That night, one of the fleet prisoners in Mom's laundry asks to speak to {N}. He's young. Iron. His arm is in one of Mom's slings, made from a Tuesday sheet. He talks in a whisper, with Lio putting it into Saltgate words."
],
[
"a8_lio",
"He says most of the fleet is iron. Pressed. Every family on the Row with a man of fighting age. Orrel's office came in the night with lists."
],
[
"a8_lio",
"He says the officers told them: if the Saltgate doesn't fall, the Row gets emptied. Into the machines. Every family. So they fight. Not for her. For their kids."
],
[
"think",
"Like Rhee. Like Grell. Like Corvo. Every scared parent with a plan. Forty ships of them."
],
[
"me",
"Does he know the Row is free? That Seren holds it?"
],
[
"nar",
"Lio asks. The young sailor stares at them. Then he starts to shake, and Mom comes over without a word and puts a blanket round him, and he cries into a Tuesday sheet like a little boy."
],
[
"a8_lio",
"...Nobody's told them. Nobody's told any of them."
],
{
"set": {
"a13_knows_crews": 1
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
"bg": "office"
},
{
"music": "story"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Before dawn, Penhallow calls everyone into Calloway's office one last time. He stands at the front with his little book open. He reads out the orders in his flat voice, one at a time, like a shopping list."
],
[
"penhallow",
"Isolde, north stretch. Corin, the stairs. Daws, the rooftops. Grell, your ward. Bran, the Pit lot, wherever it's loudest. Mrs Vey, the laundry. Miss Vey..."
],
[
"nar",
"He looks at Pia, sitting on the stairs where she's not supposed to be."
],
[
"penhallow",
"...Miss Vey, you're on bandages, and if I see you on the wall I'll have you arrested by your own mother."
],
[
"penhallow",
"Vey. Middle. Every time. Whatever happens."
],
[
"nar",
"When everyone's gone, {N} sees him do something odd. He tears a page out of his book, folds it very small, and hands it to Calloway without a word. She puts it in her cardigan pocket. Neither of them says anything about it."
],
[
"think",
"A list. He's written a list. Of what happens after."
],
{
"bg": "siegewall"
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
{
"if": "a12_pen_laugh",
"then": [
[
"penhallow",
"I'm trying to be a younger man today, Vey. It's harder than it looks. My knees haven't heard."
]
],
"else": [
[
"penhallow",
"Go on. I've got a gate to hold. You said thank you yesterday. I heard. Go."
]
]
},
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
"area": "siegewall",
"tier": 42,
"mission": "survive",
"waves": [
[
[
"siegemarine",
20
],
[
"goblin",
22
]
],
[
[
"weigher",
14
],
[
"bat",
20
]
],
[
[
"chainbound",
5
],
[
"siegemarine",
14
]
],
[
[
"taker",
6
],
[
"drake",
5
]
],
[
[
"siegemarine",
18
],
[
"weigher",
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
"L": "me",
"R": "a13_vask"
},
[
"nar",
"Admiral Vask looks at them both. He's tall, broad, grey-bearded, with a gold weight the size of a fist on a chain across his chest. He doesn't look cruel. He looks bored. That's worse."
],
[
"a13_vask",
"The Envoy's boy. The one who broke the Ninth. She said you'd come down off the wall. She said you can't help it."
],
[
"me",
"She's right."
],
[
"a13_vask",
"She's always right. That's why I work for her. It's restful."
],
{
"music": "boss"
},
{
"battle": {
"id": "c77b2",
"name": "Admiral Vask",
"area": "siegewall",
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
[
"nar",
"The gate comes down. The sound goes on for a very long time.",
"shake"
],
[
"nar",
"Then dust. Then quiet. The street behind the gate is empty, and whole. Every house standing. Every person out."
],
[
"nar",
"{N} is on his knees in the dust. He doesn't remember kneeling. Corin is next to him. Corin's hands, which can't light a candle, are on the stones, pushing, pushing, like he could move them."
],
[
"corin",
"Commander. COMMANDER."
],
[
"nar",
"Nobody answers. Penhallow always answered. Even when he didn't want to. Even when it was just 'What, Vasse?' Even when it was just maths."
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
"L": "me",
"R": "isolde"
},
[
"nar",
"On the wall, Isolde stands at the spot above the broken gate for an hour. Not moving. Her lips are moving. She's counting."
],
[
"isolde",
"Thirty years. Every day. Say three hundred steps a day, up and down the wall. Three million, two hundred and eighty-five thousand steps. Give or take. That's what he walked. For this."
],
[
"isolde",
"He'd say I got the maths wrong. He'd be right. I don't care. I'm putting it on the plaque. Three million steps. Spelled out."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin hasn't spoken since the gate. He sits on the steps of the Old Court with Penhallow's coat folded on his knees. Somebody found it on a bollard by the gate, where he put it before the fight, neatly, like he was coming back for it."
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
{
"bg": "room"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"In the evening, the laundry is full of hurt people and very quiet. Mom is folding sheets. Not because they need folding. Because her hands need something to do."
],
[
"maren",
"When the October Sea came, the year you were nine, he came to our door himself. Penhallow. In the rain. To tell me the Row was going under and I had to take you two up to the Hall. He carried Pia. You don't remember."
],
[
"me",
"No."
],
[
"maren",
"He carried her all the way up Lamp Street in the rain, and he never once mentioned it again. Not to you. Not to anyone. When you joined the wall, I thought: good. He'll look after him. He did."
],
[
"nar",
"She puts down the sheet. She looks at {N}. His hands are glowing again, on their own, in his lap. She sees it."
],
[
"maren",
"Don't. Whatever you're thinking. I know that face. Your father had it the night before the boat."
],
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
"think",
"I could feel it today. When he held the gate. If I'd taken some of the weight. From him. Into me. I could have. I didn't think of it in time."
],
[
"think",
"I'm always thinking of things in time for the next one. Never this one."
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
"area": "blackship",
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
"siegemarine",
14
],
[
"bat",
18
]
],
[
[
"weigher",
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
"area": "blackship",
"tier": 43,
"mission": "boss",
"waves": [
[
[
"siegemarine",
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
"bg": "office"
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
"Lio spreads a stack of captured letters on Calloway's desk. Iron letters, from sailors to home, that the officers never sent. Hundreds. All in the same simple First Shore hand that iron learns, if it learns at all."
],
[
"a8_lio",
"'Tell Ma I'm alive.' 'Is the baby walking yet.' 'If I don't come back, the boots are for Tam.' They took them all. They never sent one."
],
{
"if": "a13_knows_crews",
"then": [
[
"me",
"They don't know the Row's free. The boy in Mom's laundry didn't know."
]
],
"else": [
[
"a8_lio",
"And none of them know the Row is free. Nobody told them. They think they're fighting for their families' lives."
]
]
},
[
"a8_lio",
"If they knew, half this fleet would turn round tonight. Maybe more."
],
[
"me",
"Then we tell them. All of them. At once. Tonight."
],
[
"a8_lio",
"How? We can't row to forty ships."
],
[
"nar",
"Hanne looks up from the corner, where she's been pretending not to listen."
],
{
"bg": "siegewall"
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
"R": "pia"
},
[
"nar",
"Pia stands in the middle of the tower room with her hands on her hips, looking at {N}. Fourteen years old. Spark-burns on her fingertips from practising. She's been practising for a week, every night, and nobody knew."
],
[
"pia",
"You held the wall when you were fourteen and they said you were nothing. I'm fourteen and everyone says I'm something. That's easier. Let me."
],
{
"choice": [
{
"t": "\"Okay. I'll be right behind you.\"",
"note": "You let Pia send the signal. You stood behind her on the tower the whole time.",
"steps": [
[
"me",
"Okay. I'll be right behind you. The whole time. Rule one."
],
[
"pia",
"Rule one. Obviously."
]
],
"set": {
"a13_pia_yes": 1
}
},
{
"t": "\"Ask Dad. And Mom.\"",
"note": "You made Pia ask Mom and Dad first. They both said yes. Mom said it with her teeth clenched.",
"steps": [
[
"me",
"Not my call. Ask Mom. And Dad. Both of them."
],
[
"nar",
"Pia asks. Dad looks at Mom. Mom looks at the ceiling for a very long time."
],
[
"maren",
"...Yes. With my teeth clenched. Yes."
],
[
"a8_aran",
"Yes. I'll hold the lamp for you. Long, short. I know the code. I taught it to half of Iron Row."
]
],
"set": {
"a13_pia_asked": 1
}
}
]
},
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
"Hanne stands behind her, reading the replies off the water. Lamps flashing back from the ships. Slowly. Then faster."
],
[
"hanne",
"...'WHO SAYS.' They're asking who says. They don't believe it."
],
[
"pia",
"Tell them... tell them Seren Gald says. And the singer's boy. And the singer. Everyone on the Row knows the singer."
],
[
"nar",
"Long. Short. Short. Long. THE SINGER SAYS COME HOME."
],
[
"nar",
"For a long minute, nothing. Then, from one of the ships, very faintly, a lamp flashes back three times. And on the deck, through Corin's telescope, {N} can see sailors. Singing. The slow song. The one about the boat."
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
"area": "siegewall",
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
"siegemarine",
16
],
[
"archer",
14
]
],
[
[
"weigher",
14
],
[
"drake",
6
]
],
[
[
"taker",
6
],
[
"siegemarine",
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
"area": "siegewall",
"tier": 43,
"mission": "boss",
"waves": [
[
[
"siegemarine",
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
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad is sitting on the tower floor with Pia in his lap. She fell asleep the second the last ship lowered its sail. Her hands are blue with cold and black with spark-burns, and she's smiling in her sleep."
],
[
"a8_aran",
"When she was born, I held her for one night. Then I went out on a boat. I've been thinking about it every day since, that one night."
],
[
"a8_aran",
"This is two nights now. I'm going to try to get to three."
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
"bg": "blackship"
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
[
"nar",
"He goes aboard the Steady up a rope ladder, one-armed, badly, with Lio pushing from below. At the top, a crew of iron sailors are standing round a gold officer who's lying on the deck with his sword gone. They see Rhee. They know him. Every single one."
],
[
"crowd",
"...Envoy? Envoy Rhee? They said you were a traitor. They fired on you."
],
[
"a8_rhee",
"I am a traitor. To her. Not to you. I'm going home, after this. To Calder. To the Row. To fix things. Who's coming?"
],
[
"nar",
"The iron sailors look at each other. Then one of them, an old woman with a missing finger and a face like a walnut, steps forward and spits on her palm and holds it out."
],
[
"crowd",
"Singer's boy. Told you it'd be you."
],
{
"music": "battle"
},
{
"battle": {
"id": "c80b1",
"name": "Ship to Ship",
"area": "blackship",
"tier": 43,
"mission": "clear",
"waves": [
[
[
"siegemarine",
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
"weigher",
12
]
],
[
[
"taker",
6
],
[
"siegemarine",
16
]
],
[
[
"chainbound",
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
"It's not like any fight {N} has seen. Half the people on each deck don't want to fight. They want to find out who's who. Iron sailors shout names across the water. Street names. Chain numbers. 'Fourth Chain! Anyone from the Fourth?' 'Here! Here! Is Tam with you?'"
],
[
"nar",
"Gold officers fight like they're defending a house that's on fire. The iron fight like people who just heard their kids are safe. It's not even close."
],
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
"area": "blackship",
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
"L": "me",
"R": "a13_vask"
},
[
"a13_vask",
"I did. You'd have done the same. Orders."
],
[
"a8_rhee",
"I'd have done the same a year ago. That's what frightens me."
],
{
"choice": [
{
"t": "Ask Vask where Orrel is.",
"note": "You asked Vask where Orrel is. He said she was never on the fleet. Then he laughed.",
"steps": [
[
"me",
"Where's Orrel? Which ship?"
],
[
"nar",
"Vask looks at {N} for a long moment. Then he laughs. A short, tired laugh."
],
[
"a13_vask",
"Ship? She's never set foot on a ship in her life. She hates the sea. Ask your Watch woman with the bare hands. She'll read it off my orders. Then you'll wish you hadn't asked."
]
],
"set": {
"a13_asked_vask": 1
}
},
{
"t": "Ask Vask why he followed her.",
"note": "You asked Vask why he followed Orrel. He said: because she was the only one who never needed anything.",
"steps": [
[
"me",
"Why? Why follow her? You're an admiral. You could have said no."
],
[
"a13_vask",
"Because she never needed anything from anyone. Not love. Not thanks. Not help. She just knew what to do, and did it. Do you know how rare that is? How restful?"
],
[
"me",
"That's not restful. That's lonely."
],
[
"a13_vask",
"...Is there a difference?"
]
],
"set": {
"a13_vask_why": 1
}
}
]
},
{
"gain": {
"gold": 2580,
"xp": 8200
}
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Later, on the deck of the Steady, Rhee stands at the wheel of his old ship with his one good hand on it. The iron crew around him are sharing out bread from the officers' stores. White bread. Four kinds. They pass it round like it's treasure, and laugh, and pass it round again."
],
[
"a8_rhee",
"I served on this ship for nine years. I never once ate with the crew. I thought it would be... improper."
],
[
"me",
"And now?"
],
[
"nar",
"Rhee takes a piece of white bread from the old woman with the missing finger. He eats it standing up, with the iron crew, on the open deck. It's the first time {N} has seen him eat with his hands."
],
[
"a8_rhee",
"...Now I'm a man eating bread. It's very good bread."
],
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
"bg": "blackship"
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
"music": "tense"
},
[
"nar",
"Then, at the edge of Saltmere, the last fourteen ships move. The ones with gold officers still aboard. They don't sail away. They come in. Fast. In a line. Grappling hooks ready."
],
[
"a8_rhee",
"They're not going to sign. They're going to take the flagship back. With the truce on the table. With the admiral aboard. And us."
],
[
"me",
"Then we don't let them."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Twenty-six iron crews just changed sides. If we lose the flagship now, they'll be hanged in Calder for it. Every one of them."
],
{
"music": "battle"
},
{
"battle": {
"id": "c81b1",
"name": "The Last Fourteen",
"area": "blackship",
"tier": 43,
"mission": "hold",
"waves": [
[
[
"siegemarine",
22
],
[
"archer",
12
]
],
[
[
"goldguard",
16
],
[
"weigher",
8
]
],
[
[
"siegemarine",
20
],
[
"chainbound",
8
]
],
[
[
"taker",
4
],
[
"siegemarine",
18
]
]
],
"ally": "a8_rhee",
"time": 80,
"tip": "The last gold officers are boarding the flagship to stop the truce. Hold the deck with Rhee and the iron crews!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c81b2",
"name": "The Gold Commodore",
"area": "blackship",
"tier": 44,
"mission": "boss",
"waves": [
[
[
"siegemarine",
16
],
[
"goldguard",
10
]
]
],
"ally": "teo",
"boss": "a13_commodore",
"tip": "Boss! The last gold commodore, using the flagship's spare Taker as a weapon. Break it and the truce holds."
}
},
{
"music": "story"
},
[
"nar",
"When the commodore goes down, the last fourteen ships stop. The officers look at the flagship, at the iron crews on every rail, at the broken Taker. One by one, they lower their sails."
],
[
"nar",
"Dad finishes writing the truce. His hand doesn't shake once. He signs it. Vask signs it. Rhee signs it. And then, at the bottom, without asking, an old iron woman with a missing finger takes the pen and makes her mark."
],
[
"a8_lio",
"That's not allowed. Iron doesn't sign things."
],
[
"crowd",
"It is now. Write my name next to it. Bet."
],
{
"bg": "siegewall"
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
{
"if": "a13_corin_else",
"then": [
[
"nar",
"Corin stands at the front with Penhallow's coat on. It's too big. He's not steady. He's crying, in front of everyone, and not hiding it. That's something else. He's being something else."
]
],
"else": [
[
"nar",
"Corin stands at the front with Penhallow's coat folded over his arm. Steady. Like a wall. Like the man who taught him."
]
]
},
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
[
"nar",
"Calloway takes the folded page out of her cardigan pocket and gives it to Corin. He reads it. Then he reads it again. Then he hands it to {N}, because he can't hold it steady."
],
[
"nar",
"It's a list. Names. Corin first. Then Isolde. Then Varga. Then, near the bottom, in the same tiny writing: 'Vey: never. He'd hate it. Keep him in the middle.'"
],
[
"nar",
"And at the very bottom, one more line, squeezed in, like he added it at the last second:"
],
[
"nar",
"'If it comes to it, I'd like Vasse to have the coat. It's a good coat. It's held a lot.'"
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
{
"bg": "siegewall"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"When the crowd goes home, Teo stays. He takes out Marrow's book and turns to a fresh page. At the top, he writes: PENHALLOW. Under it, very slowly: 3285000."
],
[
"teo",
"Isolde's number. Steps. I'm keeping it. He counted. Now I count him."
],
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
"varga",
"She knew we'd win. She PLANNED for us to win. Forty ships, an admiral, two thousand gold officers, all of it, just to keep you here, looking at the sea, for one week."
],
[
"varga",
"Whatever she's doing at the Deep, Vey, she's had a week to do it."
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
