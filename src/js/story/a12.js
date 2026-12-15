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
"lives": true,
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
"nar",
"He's a boy. Sixteen at most. Grey jacket, iron weight, a cut on his forehead that Mom is stitching with her best sewing needle, the one for christening gowns. He came over the wall last night with a boarding party and got knocked off the steps by Bran."
],
[
"crowd",
"Why are you helping me? I came to take your wall."
],
[
"maren",
"You came to stand on a boat because somebody told you to. I've got a son who did what he was told for two years. I know what it looks like. Name?"
],
[
"crowd",
"...Oska."
],
[
"maren",
"Hold still, Oska. Nearly done. You've got a nice face. Be a shame to sew it wonky."
],
[
"nar",
"When she's finished, she ties off the thread and bites it, the way she's done a thousand times on a thousand shirts. Then she gives Oska a biscuit. He looks at it like it's a trick. Then he eats it in two bites, crumbs everywhere, and Mom brushes them off his grey jacket like he's one of hers."
],
[
"nar",
"Oska holds very still. He stares at the ceiling. His eyes are wet. He says it's the needle."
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
"nar",
"All along the wall, the shapes are standing up. Old Mary Penn, net-maker, with her arms folded. Abel Wick, cooper. Thomas Doyle, aged three, holding somebody's hand. Two thousand and eleven people from a drowned town, standing on top of the Saltgate in the grey light, looking out at forty ships."
],
[
"nar",
"Down on the wall, people stop fighting to stare. Iron people who've never seen a ghost. Saltgate people who've only heard about them. Mosse, at the third tower, takes off his cap."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"a2_mosse",
"Ned. Ned Wren. Is that you? Lamp Street?"
],
[
"nar",
"A shape near the third tower turns. A tall thin man with a lamp pole. He raises it, just slightly, the way lamp-men salute each other across a street at dusk. Mosse raises his pole back. His eyes are full."
],
{
"L": "me",
"R": "corin"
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
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia is running messages. Up and down the wall, a hundred times a day, with a satchel of bandages and a slate. She's been told to stay off the top. She stays on the steps, exactly one step below the top, every time. It's technically rule-following. Mom would be proud and furious."
],
[
"pia",
"Hanne says the grey's stopped spreading at the third tower. Isolde says forty-one seconds. Corin says don't let him sit down or he won't get up. Dad says the kitchen lamps are all still lit."
],
[
"me",
"Is that all?"
],
[
"pia",
"Mom says eat something. She said it three times. I'm saying it once. Eat something."
],
[
"nar",
"She hands him a squashed jam sandwich out of the satchel, right on top of the bandages, and runs off before he can argue. It's the best sandwich he's ever had. There's a bit of bandage on it."
],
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
"Behind the boy, the queue. Mrs Abbot, eighty-one, with her stick. Mr Pell in his good hat with the iron grandmother on his arm. Mrs Doyle from next door, still in her apron. Three of the iron kids from the sail loft, who've been told they're too young and have come anyway. Isolde's mother. Bran's sister, who nobody knew Bran had."
],
[
"nar",
"They don't give much. A pinch each. But there are thousands of them. The queue goes down the Hall steps and along Lamp Street and round the corner and out of sight, and nobody in it is talking, and nobody in it is leaving."
],
[
"think",
"Hanne said she needed a queue that's still there in week nine. When nothing's on fire. This is better. This is a queue that's still here when everything is."
],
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
[
"nar",
"He says it in Marrow's voice. Not on purpose. It just comes out that way. Everyone on that bit of wall hears it and goes quiet for a second. Then Isolde says, 'Twenty-two minutes, fourteen seconds,' and they all start breathing again."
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
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne comes and sits on Teo's other side with her notebook. She's covered in dust. She's been on the tallest tower all day, counting."
],
[
"hanne",
"Taker Prime was pulling a third of all the light. On its own. The rest are smaller. If we can break five more, the wall holds without the Saltmere lights having to fight for it. If we can't, they'll get tired. Even ghosts get tired."
],
[
"me",
"Five more."
],
[
"hanne",
"Five more. In a fleet of forty ships. With the gate under attack. I've written it down. It looks worse written down. It always does."
],
[
"nar",
"Teo holds out his bread to her. Hanne takes it without looking, and eats it, and keeps writing, and Teo writes something in Marrow's book. {N} leans over to look. It says: 'Hanne. Ate.'"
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
[
"nar",
"He's in his good coat, which is ruined. He's standing in the middle of Low Ward with a broom handle, like he's going to hold back an army with it. Behind him, every door on the street is open. Mrs Abbot. Mr Pell. The iron family that lives with Mr Pell. All of them in their doorways, watching him."
],
[
"a6_grell",
"Everybody in! Inside! Upstairs! Away from the windows!"
],
[
"crowd",
"We're not going upstairs, Councillor. We're coming out. It's our street too."
],
[
"nar",
"Grell stares at them. His mouth opens. Nothing comes out. Mrs Abbot steps out of her door with her walking stick held up like a sword. Mr Pell has a frying pan. The iron grandmother has a rolling pin and the face of a woman who has used one before."
],
[
"a6_grell",
"...Right. Right. Fine. Nobody goes past the bakery. Nobody does anything stupid. And if anyone gets hurt, I'm never forgiving myself, so please don't."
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
"He says it like it's obvious. Like every net-mender on the coast has been waiting all their lives for a chance to throw a net off a roof at a marine. From the look on the other net-menders' faces, they have."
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
{
"L": "me",
"R": "a7_daws"
},
[
"nar",
"Jory Daws climbs down off a roof with a net over his shoulder and two fleet marines tangled up in it like fish. He drops them at the Watch's feet and sits down on the kerb, breathing hard."
],
[
"a7_daws",
"A year ago I burned your table, Vey. Tonight I netted two marines off my own roof to stop them burning Grell's street. I'd like somebody to write that down next to the other thing. So it balances."
],
[
"me",
"Quill will. He writes everything now."
],
[
"a7_daws",
"Good. Lily's going to read it one day. I want her to read both."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Bran is counting marines. He's lined them up against the bakery wall, eleven of them, sitting down, hands on heads. He's writing something on a scrap of paper."
],
[
"bran",
"Seventy-thirty. I've decided. Seventy percent of them go back on their boats tomorrow with a loaf of bread each. Thirty percent stay and help rebuild the street they smashed. That's my cut. Don't argue."
],
{
"L": "me",
"R": "corin"
},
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
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde comes down the street with her stopwatch in one hand and a bandage round the other. She sits down on the bakery step on Corin's other side without asking."
],
[
"isolde",
"Four times end to end. That's eleven miles of wall. In one day. I've timed it. Nobody's ever done that. Not even you, Vey."
],
[
"corin",
"I'm not counting it."
],
[
"isolde",
"I am. Somebody has to. That's my job. Counting things people won't count for themselves."
],
{
"L": "me",
"R": "corin"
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
{
"bg": "city"
},
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex is putting out fires on Grell's street. Not fighting them. Talking to them. Crouching down next to a burning cart, murmuring, while the flames lean toward him and listen."
],
[
"wex",
"These ones are scared. Somebody threw them. Fire hates being thrown. It wants to be somewhere warm on purpose, like a stove. Then it's happy."
],
[
"nar",
"The cart fire sinks down. Goes small. Goes out. Wex pats the blackened wood like you'd pat a dog that's finally stopped barking."
],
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
[
"nar",
"Mom puts a bowl of soup down in front of the young sailor. It's Oska, with the stitches on his forehead. He doesn't touch it. He's staring at Lio like Lio has just told him the sun is a lamp."
],
[
"crowd",
"My sister's on the Row. Kit. She's nine. They said if we lost, the Row would pay. I've been fighting for her for four days."
],
[
"a8_lio",
"Kit? Little? Hair like a broom? Bites?"
],
[
"crowd",
"...You know her?"
],
[
"a8_lio",
"She bit me on the dock. When we were leaving. Seren picked her up and carried her back to her mum. She's fine. She's better than fine. She was eating Seren's soup."
],
[
"nar",
"Oska puts his face in his hands. Then he picks up the spoon. Then he eats the whole bowl of Mom's soup without stopping, very fast, like he hasn't eaten in four days, which he hasn't."
],
{
"set": {
"a13_knows_crews": 1
}
},
{
"bg": "siegewall"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Late, Penhallow finds {N} on the wall above the gate. He's walking it again. He's walked it every night of the siege. Thirty years, and he still checks every stone."
],
[
"penhallow",
"Your mother told me the story. The girl. Hetty. Who ran back for the lamp."
],
[
"me",
"She made it. We think."
],
[
"penhallow",
"I've been thinking about her. Running down the hill, while everyone else ran up. Somebody always has to run the wrong way. Toward the thing. That's what a wall is, really. Just a lot of people who decided to run the wrong way, all at once, and stayed there."
],
[
"nar",
"He puts his hand flat on the top of the gate. The big old gate, older than the wall, iron-banded, with the sea on the other side."
],
[
"penhallow",
"Good gate. I've always liked this gate. Doors are honest. They're either open or shut. Not like people."
],
[
"think",
"Remember this. I don't know why. Just remember it."
],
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
{
"bg": "city"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"{N} wakes at four. He doesn't know why. Dad is already up, sitting at the kitchen table in the dark with his boots on. They don't say anything. They just go out together into the cold and walk up Lamp Street toward the wall."
],
[
"nar",
"The city is quiet. Not asleep. Waiting. Every few houses, there's a lamp in a window. Not for light. For company. So the people on the wall can look back and see the city is still there."
],
[
"a8_aran",
"On the Row, before a bad shift, we used to walk the bottom terrace together. All of us. Nobody said why. You just wanted to see everybody's face once, before."
],
[
"me",
"Did it help?"
],
[
"a8_aran",
"...It helped afterwards. When you remembered you'd seen them."
],
[
"nar",
"At the top of Lamp Street, they stop and look back. The whole city, dark, with its little window lamps. Somewhere down there, Mom is boiling water and Pia is rolling bandages and Mrs Fenn is setting out her chair. Dad looks at it for a long time, like he's learning it by heart."
],
{
"bg": "office"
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
"Penhallow stops by Teo on the way out. Teo has Marrow's spear. He holds it like she used to, point down, butt on the floor."
],
[
"penhallow",
"Gate, with me, lad. She'd want you where the hitting is."
],
[
"teo",
"She'd want me where you are. She said you can't do sums without her."
],
[
"nar",
"Penhallow stops. Then he laughs. A short, rusty laugh, like a gate that hasn't been opened in a while. Nobody in the room has ever heard it before."
],
[
"penhallow",
"She was right. Gate. With me."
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
{
"bg": "room"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia's bandage station is at the bottom of the gate tower. A table, a stool, a bucket, and a sign she's painted herself: BANDAGES. FREE. NO PUSHING. Mom made her add 'please'. It's squeezed in at the end, very small."
],
[
"pia",
"Penhallow came past. He checked my bandages. He said they were rolled wrong. Then he rolled one himself to show me. Then he said, 'Actually, yours are better.' And then he went."
],
[
"me",
"That doesn't sound like him."
],
[
"pia",
"I know. He was weird all morning. He said thank you to the gate on the way past. Like Mr Mosse does to lamps."
],
{
"bg": "siegewall"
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
"He says it lightly. He pats the gate as he passes it, the way you'd pat a horse. Then he goes and stands in front of it, feet wide, hands loose at his sides, looking out at the sea through the little iron grille like a man waiting for a bus he knows is coming."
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
{
"choice": [
{
"t": "\"What happens after? When it's over?\"",
"note": "You asked Penhallow what happens after. He said: you'll build something better than a wall. He'd like to see it.",
"steps": [
[
"me",
"When this is over. What happens to the wall?"
],
[
"penhallow",
"You'll build something better. I don't know what. Not a wall. Something that doesn't need two thousand dead people to hold it up. I'd like to see it. I'd like that very much."
],
[
"me",
"You will."
],
[
"nar",
"Penhallow doesn't answer that. He just looks at {N} for a moment, the way you'd look at a sum you've checked a hundred times and still get the same answer."
]
],
"set": {
"a13_pen_after": 1
}
},
{
"t": "\"Thank you. For everything.\"",
"note": "You thanked Penhallow for everything. He told you to save it for afterwards.",
"steps": [
[
"me",
"Commander. Thank you. For the wall. For the Company. For everything."
],
[
"penhallow",
"Save it for afterwards, Vey. Thank-yous before a fight are bad luck. Everyone knows that."
],
[
"me",
"Is that true?"
],
[
"penhallow",
"No. I just like hearing it twice."
]
]
}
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
{"panel":[{"bg":"siegewall","who":"penhallow","side":"r","cam":"shake","fx":"dust","say":"Get them back. Get everyone back from the gate.","grade":"dark"},{"bg":"siegewall","foe":"gate","fx":"dust","cam":"up","cap":"He holds it until the last person is out of the street.","grade":"dark"},{"bg":"siegewall","fx":"dust","cam":"out","sfxw":"BOOM","sfxpos":"tr","sfxc":"#ffb347","cap":"Then the gate comes down.","foe":"rubble","grade":"dark"}]},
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
"Corin is already climbing down off the wall. Not the stairs. The stones. Hand over hand, down the outside of the tower, the way you'd never climb in a hundred years unless you'd stopped thinking about anything. He drops the last ten feet into the rubble and doesn't feel it."
],
[
"nar",
"Nobody answers. Penhallow always answered. Even when he didn't want to. Even when it was just 'What, Vasse?' Even when it was just maths."
],
[
"nar",
"At the bottom of the gate tower, Pia's table is on its side. Bandages everywhere, rolling away down the street, white in the dust. Pia is standing in the middle of them, very still. She saw it. She saw all of it. Mom comes running down the street from the laundry, in her apron, and doesn't stop, and picks Pia up like she's five, and carries her away from the gate without a word."
],
[
"nar",
"Teo is already pulling at the stones. He doesn't say anything. He just pulls. One stone. Then another. His hands are bleeding. Moss grows over the rubble where he touches it, without him meaning it to, soft and green, like the stones are trying to be gentle."
],
[
"nar",
"Isolde stands on the wall above. Her stopwatch is in her hand. She clicks it. Then she clicks it again. Then she just stands there, holding it, not counting anything at all, for the first time in her life."
],
[
"nar",
"Out on the water, the fleet has gone quiet. Even the Takers. Forty ships, silent, as if the whole sea is holding its breath. On the flagship deck, Admiral Vask stands with his hat in his hand. Somebody has carried him back aboard. He doesn't give an order. He just stands there."
],
[
"nar",
"{N} kneels in the dust by the gate. Somewhere under there is a man who held a wall for thirty years and did the maths every night. In the dust in front of {N}'s knees, there's a hat. Penhallow's hat. Knocked off when the gate came down."
],
[
"nar",
"{N} picks it up. He brushes the dust off it, very carefully, the way Mom brushes Dad's coat. He doesn't put it down for the rest of the day."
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
[
"nar",
"Nobody says anything. Then Mrs Fenn, from the doorway, very quietly: 'Noted, dear.' And Calloway laughs, a horrible wet laugh, with her face in her hands, and that's somehow worse and better at the same time."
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
"Quill comes in while she's still crying. He doesn't say anything. He just takes off his own coat and puts it round her shoulders, over the cardigan, and sits down on the other chair, and waits. Mrs Fenn comes in after him with a pot of tea and three cups. Nobody drinks it. It's just nice to have it there."
],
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
[
"nar",
"She clicks the stopwatch. Then she doesn't stop it. She just lets it run, ticking, in her hand, while she stands there above the broken gate. {N} watches her for a long time. When she finally walks away, it's still running. She never stops it. Years later, it's still ticking, in a drawer in Isolde's house, wound every morning."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Hanne is sitting further along with her notebook on her knees. She hasn't written anything all day. She keeps opening it, holding the pencil over the page, and closing it again. In the end, she writes one line, very small, and shows it to {N}. 'Penhallow. Gate. Day four.' Then underneath: 'He was right about the maths.'"
],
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
"Teo goes and sits next to Corin on the steps. He doesn't say anything. After a long time, he takes out Marrow's book and opens it to a clean page and holds it out with the pencil."
],
[
"teo",
"Count the wall. With me. It helps."
],
[
"corin",
"Count what? Stones?"
],
[
"teo",
"People. Who's still here. It's a short list today. That's why it helps. You see it's not zero."
],
[
"nar",
"Corin looks at the book. Then he takes the pencil. His hand shakes so badly the first number is just a scribble. The second is a bit better. By the end of the tower, it's almost straight."
],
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
"me",
"I wasn't thinking anything."
],
[
"maren",
"You're thinking it was your fault. That you should have been at the gate. That if you'd been faster. Your father had that face for a week after every storm on the Saltgate. I know it better than my own."
],
[
"maren",
"It wasn't your fault. He chose. He was a grown man who did the maths. You don't get to take that away from him by making it yours."
],
[
"nar",
"{N} doesn't answer. He can't. Mom doesn't make him. She picks up the next sheet, and folds it, very neatly, the way she does when she's proud of someone and doesn't want to say. Then she gives it to him to fold. He folds it badly. She lets him."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Mosse is in the yard, working on something by the light of the kitchen window. A lamp. A big one, brass, made out of old pieces. Bits of the broken Measuring lamps from the skip behind the Hall. Bits of Grell's lamps from the wall. He's fitting them together with wire and solder and very great care."
],
[
"a2_mosse",
"For the gate. When it's rebuilt. A lamp over it. For him. Made out of every lamp that ever took from this city. So they do one good thing, at least, before they're done."
],
[
"me",
"Will it work?"
],
[
"a2_mosse",
"It'll work. I'll light it with a match. Every night. He'd hate that. He'd say it's sentimental. He'd stand under it every night anyway, pretending to check the hinges."
],
[
"nar",
"Night. {N} is on the wall, looking at the fleet's lamps on the water. His hands are glowing without him asking. Brighter than they've ever been."
],
[
"nar",
"He's still holding Penhallow's hat. It's on his knee. He keeps turning it round and round by the brim, the way Penhallow did when he was thinking about something he didn't like."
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
"then": [
[
"nar",
"So {N} waits. Dad waits with him. They sit on the wall all night, side by side, with the fleet's lamps out on the water like a second, angry set of stars."
],
[
"a8_aran",
"My first storm on the Saltgate, I wanted to run out on the rocks and pull a man out of the sea. Bram Hollis. The old lamp-man. He grabbed my belt and wouldn't let go. He said, 'If you go, then there's two of you in the water, and I've only got one belt.'"
],
[
"me",
"What happened to the man in the sea?"
],
[
"a8_aran",
"He got out on his own. Swam to the steps. Swore at us both for an hour. ...Sometimes the brave thing is waiting long enough to find out you weren't needed."
]
],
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
"bg": "siegewall"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"At dawn, there are people at the broken gate. Not soldiers. Builders. Grell, with his sleeves rolled up. Bran, with every tool he owns. Jory Daws, with his net-menders. The old iron man with the chain tools wrapped in sailcloth. They're clearing the rubble, one stone at a time, very carefully, because nobody knows yet exactly where under it Penhallow is."
],
[
"a6_grell",
"We'll rebuild it. The gate. Same stone. Same place. I'll pay. I've got a bit put by for the lamps. Seems better spent on a door."
],
[
"bran",
"I'm not charging for this. Don't write that down. Don't tell anyone. If anyone asks, it was seventy-thirty."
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
[
"nar",
"He reads more. He can't stop once he starts. 'Kit, don't bite people.' 'If I don't come back, the red boots are for Jem.' 'I don't want to do this. Nobody here wants to do this. Burn this letter.' 'Ma, I'm on a boat. It's very big. I'm scared of the sea. Don't tell the others.'"
],
[
"nar",
"Calloway turns away and looks out of her little window for a long time."
],
[
"calloway",
"Forty ships. I'd thought of them as forty ships. I'd like it noted that I was wrong about what I was fighting."
],
[
"me",
"What do we do with them? The letters?"
],
[
"calloway",
"We deliver them. Every one. When this is over. By hand, if we have to. Mrs Fenn will sort them. Quill will write the addresses. These people's mothers are going to get their letters, Mr Vey. I'd like that noted as the first thing this office does after a war."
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
"nar",
"{N} looks at the pile of letters. Hundreds of them. Every one written by somebody who thinks they're going to die on a wall they never wanted to attack, for a family they think is in danger. Every one of them, wrong."
],
[
"think",
"Senn decided for them. Orrel decided for them. Somebody always decides for them. Just once, somebody should just tell them the truth and let them choose."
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
"nar",
"She's already pulling out the page from Year One. The old code. Saltmere's, two hundred years old, still the same on every fishing boat on both shores, because nobody ever thought to change it. Fishermen don't change things that work."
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
{
"L": "me",
"R": "wex"
},
[
"wex",
"She can do it. I've seen her. She held two sparks steady in a wash tub for an hour while I talked about fishing. On purpose. To see if she'd get bored. She didn't."
],
[
"me",
"That's not the same as a tower. In a fight. With gold hunters."
],
[
"wex",
"No. It's harder. Nobody's trying to kill you in a wash tub, so there's nothing to keep you awake. She'll be fine, Vey. She's a Vey. You lot don't know how to put things down."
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
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin watches her go up. He's sitting on the bottom step with his useless hands in his lap. He doesn't look jealous. He looks like someone watching a ship he built go out to sea."
],
[
"corin",
"She holds them like you do. Loose. Like she trusts them. I could never do that. I always held mine like they might run away."
],
[
"me",
"Maybe that's why yours shook."
],
[
"corin",
"...Maybe. Go up with her, Vey. Don't help. Just be there. That's what Penhallow did for me, my first night on the tower. He didn't help once. He just stood there."
],
{
"L": "me",
"R": "hanne"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"Before she goes up, Mom stops her on the stairs. She doesn't say no. She's past saying no. She just ties Pia's hair back with a bit of string from her apron pocket, tight, so it won't fall in her eyes, and buttons her coat right to the top."
],
[
"maren",
"Long and short. Not too fast. They're tired out there. Tired people read slowly."
],
[
"pia",
"How do you know?"
],
[
"maren",
"I read your father's letters for six years before he left. He wrote very slowly. I read them slower."
],
{
"L": "me",
"R": "pia"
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
"hanne",
"Another one. The Ballast. ...And the Grey Lark. And the Patience. They're all blinking back. Different lamps, same word. Over and over."
],
[
"pia",
"What word?"
],
[
"hanne",
"'HOME.' Just that. 'HOME.' From every ship that's answering. Like they've been waiting to say it for years and nobody ever asked."
],
[
"nar",
"Pia's sparks don't waver. But her face does. She keeps sending. Long, short, short, long. The singer says come home. Over and over, until her hands are red."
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
[
"nar",
"Mom comes up the last of the tower stairs, very slowly. She's been on them all night, three steps from the top, exactly where she said she'd be. She sits down next to Dad and Pia on the tower floor without a word and puts her hand on Pia's hair."
],
[
"maren",
"Rule one."
],
[
"pia",
"I came home."
],
[
"maren",
"You didn't go anywhere. That's even better. That's rule one and a half."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"Later, when Dad's gone to find a blanket, Pia sits up. Her hands are red and blistered from the sparks. She looks at them like they're somebody else's."
],
[
"pia",
"I was so scared. The whole time. I thought I'd drop one. I thought, if I drop one, the whole message goes wrong, and they all die, because of me."
],
[
"me",
"But you didn't drop one."
],
[
"pia",
"I nearly did. Twice. I thought about the yard. About asking them nicely. Like you said. And they came back."
],
[
"nar",
"{N} takes her blistered hands and holds them very gently. Then he lets a tiny bit of light go into them. Warm. Not to heal them. He doesn't know how to heal. Just so they feel warm."
],
[
"pia",
"...Don't tell Mom I was scared."
],
[
"me",
"She knows. She was on the stairs the whole time. She heard every word."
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
"From the wall, it looks like the sea is on fire. Some ships are burning. Some are signalling to each other with lamps, long and short, so fast Hanne can't keep up. Some are just drifting, sails down, while their crews stand on the decks, arguing."
],
[
"hanne",
"Fourteen ships have struck their sails. Nine are still fighting. The rest are... I don't know. I think they're voting."
],
[
"me",
"Voting?"
],
[
"hanne",
"Show of hands. On the deck. I can see it through the telescope. Iron sailors with their hands in the air. I don't think anyone on those ships has ever voted on anything in their whole lives."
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
"Lio grabs Rhee's good arm before he can go. He looks furious. He looks like he might cry. He doesn't do either. He just straightens the Envoy's collar, which is crooked, and steps back."
],
[
"a8_lio",
"Come back. I'm not interpreting for anyone else. They all talk too fast."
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
"Nobody moves. Fifty iron sailors on the deck of the Steady, looking at the Envoy who used to walk past them every day without seeing them. A brass man with one arm, wet through, with blood on his sling."
],
[
"nar",
"Then an old woman at the back pushes through. She's carrying a loaf of white bread under her arm. Officer's bread. Brass bread. Nobody on the lower deck is allowed it."
],
[
"nar",
"The iron sailors look at each other. Then one of them, an old woman with a missing finger and a face like a walnut, steps forward and spits on her palm and holds it out."
],
[
"crowd",
"Singer's boy. Told you it'd be you."
],
[
"nar",
"It's the old woman with the missing finger. The one from the bread line on the docks, months ago, who first called him the singer's boy. She's got a loaf under one arm and a belaying pin in the other hand, and she looks like she knows how to use both."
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
"A gold officer backs into {N} on the deck of the Steady with his sword up. He's young. Twenty. His gold weight is swinging on its chain and he's terrified. Behind him, iron sailors he's commanded for three years are coming toward him with belaying pins."
],
[
"crowd",
"Stay back! I'm GOLD! You can't touch gold!"
],
[
"nar",
"{N} doesn't touch him. He just stands there. The officer looks at him. At the iron crew. At his own sword. Then, very slowly, he lowers it, and takes off his weight, and holds it out to the nearest iron sailor, like he's paying a bill."
],
[
"crowd",
"...I don't want it. I don't know what I want. I'm sorry. I don't know how to be anything else."
],
[
"me",
"Nobody does at first. You find out."
],
[
"nar",
"Gold officers fight like they're defending a house that's on fire. The iron fight like people who just heard their kids are safe. It's not even close."
],
[
"nar",
"By mid-morning, half of them have run out of reasons. They stand on their decks with their swords half up, surrounded by the crews they've shouted at for years, and the crews aren't shouting back. They're just waiting. Waiting is much harder to fight than shouting."
],
[
"nar",
"On the deck of a grey ship called the Ballast, an iron sailor stops fighting halfway through a swing. He's staring at the Saltgate wall, at a boy with stitches on his forehead, waving both arms from the top of the third tower. Oska. Waving like a madman."
],
[
"nar",
"The sailor drops his sword. He runs to the rail. They shout at each other across the water, two iron boys, the same name over and over. Kit. Kit's fine. Kit's fine. Seren's got her. The sailor sits down on the deck and laughs and laughs, and the gold officer next to him doesn't know what to do, so he sits down too."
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
"L": "me",
"R": "a13_vask"
},
[
"a13_vask",
"You want to know about her. Orrel. Everyone does."
],
[
"me",
"Is she coming?"
],
[
"a13_vask",
"She never comes. She sends. Forty ships, and she sent them like you'd send a letter. Then she went back to her window. I've served her twenty years, boy. I've seen her face change once. When the girl, Seren, said no to her. That's the only time."
],
[
"a13_vask",
"She doesn't want your wall. She never did. I just worked that out. I've had a lot of time to think, sitting on this rope."
],
{
"L": "me",
"R": "a8_rhee"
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
"nar",
"The old woman watches him eat it. Then she nods, like a cook who's seen a plate come back clean. She goes back down below. She doesn't say anything. She doesn't need to. On the Steady, everyone knows what it means when iron gives brass its bread."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Rhee. You've got bread on your face."
],
[
"a8_rhee",
"Leave it. I've earned it. I'm going to walk around with bread on my face for a week."
],
[
"nar",
"Lio laughs. Rhee doesn't. But he leaves the crumbs where they are. All afternoon, on the deck of the Steady, iron sailors come up to shake his one good hand, and every single one of them notices the bread, and none of them says anything, and it might be the best afternoon of Kaspar Rhee's life."
],
{
"bg": "blackship"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"As the sun goes down, on every ship with a grey sail lowered, the iron crews start to sing. The Ninth Chain song. The new verse, the one somebody made up on the flats. The chain comes out, the boat goes home. It goes from ship to ship across the water, all twenty-six of them, until the whole bay is humming."
],
[
"a8_lio",
"On the Row, they'll hear about this in a week. Twenty-six ships singing the new verse. Seren's going to be impossible. She'll say she knew all along."
],
[
"me",
"Did she?"
],
[
"a8_lio",
"No. But she'll say it. Gold always says it knew."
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
"nar",
"He reads it out loud, slowly, in his careful handwriting, and everyone on the deck listens. Iron sailors. Gold officers with their weights off. Calloway with her pen. When he gets to the end, there's a long silence. Then someone at the back, an iron woman, says: 'Read it again.' So he does."
],
[
"a8_lio",
"That last word took four hours. It was worth it."
],
[
"nar",
"Calloway signs for the Saltgate, in her best handwriting, with her own pen, the one she's leaving to Hanne. Grell signs for the council, very slowly, like a man signing a cheque he's happy to pay. Rhee signs for the First Shore, though he says he's not sure anyone gave him the right to. Lio signs underneath, very small: 'Interpreter. Witness. No weight.'"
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
"The commodore dies on his own deck, crushed under the broken Taker he was swinging as a weapon. The last fourteen ships stop. The officers look at the flagship, at the iron crews on every rail, at the body under the iron. One by one, they lower their sails."
],
{"panel":[{"bg":"blackship","foe":"taker","fx":["dust","blood"],"bx":0.27,"by":0.78,"cam":"shake","sfxw":"CRUNCH","sfxpos":"bl","cap":"The commodore dies on his own deck.","grade":"blood","sfxx":0.6,"sfxy":0.42},{"bg":"ironship","cam":"out","cap":"Crushed under the broken Taker he was swinging. The last fourteen ships stop.","foe":"fleet","grade":"night"}]},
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
{
"bg": "siegewall"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"In the afternoon, they find him. Under the gate. Teo finds him. Teo has been pulling stones for two days without stopping, and when he finds him, he doesn't shout. He just sits down in the rubble and puts his hand on Penhallow's shoulder, the way Penhallow put his hand on Teo's at the gate, and waits for someone to come."
],
[
"nar",
"Penhallow's face is calm. His back is still straight. His hands are still flat, the way they were on the gate. Whatever the maths said at the end, it looks like he got the answer he wanted."
],
{
"bg": "office"
},
{
"L": "me",
"R": "a13_vask"
},
[
"nar",
"Before the goodbye, {N} goes down to the Watch cells. Admiral Vask is in the same cell Corvo had. Same bench. Same jug. He's sitting very straight, like he's still on a quarterdeck."
],
[
"a13_vask",
"Come to look at the admiral in the box?"
],
[
"me",
"He held the gate. Penhallow. Until everyone was out. Then he let go."
],
[
"nar",
"Vask is quiet for a long time. Then he takes off his gold weight and puts it on the bench beside him."
],
[
"a13_vask",
"I saw. From the deck. I've served thirty years and I've never seen a man do that. Hold, and hold, and then let go on purpose. Not because he lost. Because he'd finished. ...I'd like to be at the goodbye. If that's allowed. I'll stand at the back. In irons, if you want."
],
[
"me",
"No irons. Back row."
],
[
"nar",
"And Vask stands in the back row that night, without his weight, with his hat in his hands, and nobody says a word to him, and nobody asks him to leave."
],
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
"nar",
"Oska, from Mom's laundry, is in the crowd with stitches still in his forehead and a spark in his cupped hands. Lio taught him this afternoon. He's never held light on purpose before. It shakes. He keeps it lit anyway. Behind him, iron sailors from twenty-six ships stand on the wall of the city they came to take, holding lamps."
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
"nar",
"Then it's {N}'s turn to speak. Everyone's looking at him. He's holding Penhallow's hat. He hasn't put it down for four days."
],
{
"choice": [
{
"t": "Tell them about the maths.",
"note": "At Penhallow's goodbye, you told everyone he did the maths every night, and every night the answer was: stay.",
"steps": [
[
"me",
"He did the maths. Every night. For thirty years. How many on the wall. How many ships. How long we'd hold. He told me once he didn't like the maths. But he did it anyway. Every night. And every night, the answer was the same. Stay."
]
]
},
{
"t": "Tell them about the gate.",
"note": "At Penhallow's goodbye, you told everyone what he said about doors: they're honest.",
"steps": [
[
"me",
"He said doors are honest. They're either open or shut. Not like people. He was wrong about that. He was a person, and he was honest. He was shut to the sea and open to everyone else. For thirty years."
]
]
},
{
"t": "Say nothing. Put on his hat.",
"note": "You said nothing at Penhallow's goodbye. You put on his hat. It didn't fit. Nobody minded.",
"steps": [
[
"nar",
"{N} doesn't say anything. He can't find words big enough. So he puts on the hat. It's too big. It comes down over his ears. Nobody laughs. Isolde nods, once, like that was the right number."
]
]
}
]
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
"Corin stands there in Penhallow's coat with everybody looking at him. His hands are shaking again. He looks at them. Then he puts them behind his back, the way Penhallow used to stand, and lifts his chin."
],
[
"corin",
"...First order. Everybody goes home. Everybody sleeps. Nobody stands on this wall tonight except me and whoever can't sleep anyway. That's an order. I'll do the maths tomorrow."
],
[
"nar",
"Nobody moves. Then Isolde laughs, once, sharp, and wipes her eyes, and starts to walk down the steps. Then the rest follow. Corin stands at the top of the third tower in a coat that's too big, watching them all go home safe. Exactly the way Penhallow did."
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
"Isolde stays too, a little way off. She's got the stopwatch in her hand. At midnight exactly, she clicks it, and holds it up, so the whole wall can hear. Then she clicks it again. One minute. Sixty seconds. For thirty years."
],
[
"isolde",
"That's it. That's all I'll count tonight. One minute. He'd say it was a waste of time. He'd be wrong. I'm writing that down."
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
"think",
"Keep the boy on the wall. She knew I'd stay. She knew I'd hold. She knew exactly what I'd do. She always does."
],
[
"think",
"Penhallow did the maths every night. Orrel did it once, a long time ago, and just waited for it to come out right."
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
