/* MEASURED - part a11: Home Fires, chapters 69-74. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a11",
"cast": {
"a12_weigher": {
"name": "The Weigher",
"title": "Orrel's hand · No name, no weight",
"look": {
"hair": "#101010",
"hairStyle": "hood",
"skin": "#c8b0a0",
"top": "#141418",
"top2": "#c8a040",
"pants": "#101014",
"eye": "#5a4a3a",
"weapon": "daggers",
"weaponCol": "#ffe0a0"
}
}
},
"bosses": {
"a12_newlamp": {
"name": "Grell's Lamp",
"title": "Built to take a pinch. Took a lot more.",
"draw": "golem",
"hp": 40000,
"dmg": 148,
"spd": 60,
"r": 46,
"s": 3.2,
"col": "#b89a50",
"bul": "#fff0b0",
"pat": [
"beam",
"spiral",
"ring",
"summon:wraith",
"slam",
"beam"
]
},
"a12_seam": {
"name": "The Market Seam",
"title": "Market Day, again",
"draw": "spider",
"hp": 40800,
"dmg": 150,
"spd": 130,
"r": 44,
"s": 3.0,
"col": "#6a4a7a",
"bul": "#ffb8f0",
"pat": [
"fan",
"summon:spider",
"lunge",
"spiral",
"rain",
"ring"
]
},
"a12_weigher_b": {
"name": "The Weigher",
"title": "Orrel's hand in your city",
"draw": "person",
"hp": 41600,
"dmg": 152,
"spd": 170,
"r": 20,
"s": 1.2,
"col": "#141418",
"bul": "#ffe0a0",
"pat": [
"teleport",
"fan",
"lunge",
"spiral",
"teleport",
"ring",
"beam"
],
"cast": "a12_weigher"
},
"a12_tally": {
"name": "Isolde Thray",
"title": "The Tally · For fun, she says",
"draw": "person",
"hp": 42200,
"dmg": 154,
"spd": 175,
"r": 20,
"s": 1.2,
"col": "#2a2424",
"bul": "#ffcf70",
"pat": [
"teleport",
"fan",
"lunge",
"spiral",
"ring",
"teleport",
"rain"
],
"cast": "isolde"
},
"a12_layer": {
"name": "The Chain Layer",
"title": "It plants chains in walls",
"draw": "spider",
"hp": 43000,
"dmg": 156,
"spd": 125,
"r": 44,
"s": 3.0,
"col": "#4a4a40",
"bul": "#e0e0a0",
"pat": [
"lunge",
"summon:spider",
"ring",
"fan",
"rain",
"lunge"
]
},
"a12_ram": {
"name": "The Ram",
"title": "The flagship sent its nose ahead",
"draw": "drake",
"hp": 44000,
"dmg": 160,
"spd": 120,
"r": 48,
"s": 3.4,
"col": "#5a4a3a",
"bul": "#ffd0a0",
"pat": [
"lunge",
"slam",
"beam",
"rain",
"summon:bat",
"spiral",
"lunge"
]
}
},
"chapters": [
{
"id": "c69",
"act": 12,
"title": "Lamps on the Wall",
"req": 50,
"blurb": "Two thousand guests on the dock. Brass lamps on the wall. And Mom, walking very fast.",
"steps": [
{
"title": "Lamps on the Wall"
},
{
"bg": "ironship"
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
"The last mile is the worst. Dad stands at the bow the whole way in, holding the rail. He doesn't blink. {N} isn't sure he's breathing."
],
[
"nar",
"The Saltgate comes up out of the morning haze, black and long and low, like a sleeping animal. Then the roofs of the city. Then the towers. Then the sea wall with the brass lamps along the top, humming."
],
[
"a8_aran",
"...They're Measuring lamps. On MY wall. Who put Measuring lamps on my wall?"
],
[
"me",
"We were gone too long. The law."
],
[
"nar",
"Dad's hands go white on the rail. Fourteen years he trimmed lamps on that wall, and he knows exactly what a lamp like that does, and exactly who it does it to."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Behind them, on the deck, two thousand iron people are looking at the same lamps. Nobody says anything. Some of them sit down. A few start to cry. One old man takes the cloth off his iron weight, which he's still wearing, and holds it up to the light as if to say: you again."
],
[
"a8_lio",
"They crossed the sea to get away from that. And it's here. Waiting at the dock."
],
{
"bg": "docks"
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
"Six ships tie up in the harbour. Two thousand people from Iron Row climb down onto the dock. Grey clothes, no weights. They look at the city like it might bite."
],
[
"nar",
"Grell is waiting at the end of the dock. He looks like he hasn't slept since they left."
],
[
"a6_grell",
"Two weeks short. Then another two. The wall looked fine, so people stopped coming. You know how it goes. It's in your own book."
],
[
"a6_grell",
"The law started the Levy by itself. Someone had to build the lamps. I said I would. I'd rather it was someone who hates it."
],
[
"a6_grell",
"I hate it, Mr Vey. I want you to know that. Every Tuesday."
],
{
"L": "me",
"R": "maren"
},
[
"nar",
"Then Mom comes down the dock. Not running. Mom doesn't run. Walking very fast."
],
[
"nar",
"She stops in front of Dad. Fourteen years. Grey hair on both of them. Nobody on the dock says a word."
],
[
"maren",
"You tied the oars in."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"I didn't want the boat to get lost."
],
[
"maren",
"The BOAT."
],
[
"nar",
"Then she hits him on the arm, hard. Then she holds on to him and doesn't let go. Pia stands next to them with her mouth open, looking at a dad she doesn't remember."
],
{
"if": "a11_ask_mom",
"then": [
[
"nar",
"When she finally lets go, Dad takes a breath, and says the thing his son told him to say, on the ship, at night."
],
[
"a8_aran",
"Maren. Do you want me back? You can say no. I'll understand. I'll live on the dock. I'll wave."
],
[
"nar",
"Mom looks at him for a very long time. Long enough that {N} starts to feel sick."
],
[
"maren",
"You ASKED. Fourteen years and you came back and you ASKED. Who taught you that?"
],
[
"a8_aran",
"...Our son."
],
[
"maren",
"Yes. Come home, you idiot. Come home."
]
],
"else": [
[
"nar",
"When she finally lets go, she wipes her face with her floury sleeve and looks him up and down like a shirt with a stain on it."
],
[
"maren",
"You're too thin. You need a haircut. You smell like a chain. Come home."
]
]
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Then everyone remembers Pia. She's standing a little way back, very still, holding the hand of nobody. She's looking at Dad like he's a word she's seen written down but never heard said out loud."
],
{
"choice": [
{
"t": "\"Pia. This is Dad.\"",
"note": "You introduced Pia to Dad. She shook his hand, very formally. Then she didn't let go.",
"steps": [
[
"me",
"Pia. This is Dad. Dad, this is Pia. She makes rules."
],
[
"nar",
"Pia steps forward and holds out her hand, very formally, like someone meeting the Deputy Registrar. Dad looks at the hand. Then he crouches down, slowly, his knees cracking, and shakes it."
],
[
"pia",
"How do you do. I'm Pia. I'm fourteen. I drew you on a boat."
],
[
"a8_aran",
"...I've heard. I'm Aran. I'm forty-four. I drew you in pencil, guessing. You look better than I guessed."
],
[
"nar",
"Pia doesn't let go of his hand. She holds it for the rest of the morning. She doesn't seem to notice she's doing it."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "Let her come in her own time.",
"note": "You let Pia come to Dad in her own time. It took a minute. Then she ran.",
"steps": [
[
"nar",
"{N} doesn't push. Nobody does. They all just wait."
],
[
"nar",
"Pia stands there for a whole minute. Then she runs, all at once, the way she does everything, and hits Dad in the stomach with her whole body, and holds on round his middle, and doesn't say a single word."
],
[
"nar",
"Dad looks down at the top of her head. He puts one hand on it. Like a hat."
]
],
"add": {
"a8_family": 1
}
}
]
},
[
"nar",
"And up on the wall, the new brass lamps start to hum. Louder. They've noticed the dock. Two thousand people who came from right next to the Deep. Their light is strong. The lamps want it."
],
[
"nar",
"Light starts to lift off the iron people like steam. They scream. They know this feeling. They crossed the sea to get away from it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c69b1",
"name": "The Dock Pulls",
"area": "docks",
"tier": 37,
"mission": "hold",
"waves": [
[
[
"wraith",
22
],
[
"bat",
20
]
],
[
[
"weigher",
12
],
[
"wraith",
16
]
],
[
[
"taker",
6
],
[
"goldguard",
12
]
]
],
"ally": "a8_lio",
"time": 65,
"tip": "Grell's lamps are pulling light off the refugees! Hold the dock while Grell runs to shut the lamps off!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c69b2",
"name": "Grell's Lamp",
"area": "wall",
"tier": 38,
"mission": "boss",
"waves": [
[
[
"wraith",
16
],
[
"weigher",
6
]
]
],
"ally": "a6_grell",
"boss": "a12_newlamp",
"tip": "Boss! The big lamp over the harbour woke up hungry. Break it before it drains the dock!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"The lamp cracks. The light goes back down onto the dock, into the people it came from. Grell sits down on the wet stone with his head in his hands."
],
[
"a6_grell",
"I built that. With my hands."
],
[
"me",
"You built it to take a pinch. It's not the same lamp when there's something stronger next to it."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Penhallow walks up the dock. Slower than before. He looks at the two thousand. Then at the missing face in the Breakwater Company."
],
[
"penhallow",
"Marrow."
],
[
"me",
"Step nine hundred and twelve."
],
[
"nar",
"Penhallow takes his hat off. He stands like that for a long time. Then he puts it back on."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Then he looks at the two thousand iron people on the dock. Grey jackets. Frightened faces. He walks over to the old man with the weight held up, and takes off his hat again, and holds out his hand."
],
[
"penhallow",
"Commander Penhallow. The Saltgate. You're welcome here. I'm sorry about the lamps. They're coming down."
],
[
"nar",
"The old man looks at the hand. Iron doesn't shake hands with Commanders. He doesn't know how. Penhallow waits until he works it out."
],
[
"penhallow",
"There's a fleet four days behind you. I've done the maths. I don't like the maths."
],
{
"gain": {
"gold": 2140,
"xp": 7100
}
},
[
"log",
"Home. The Levy started while we were gone. Grell built the lamps and hates it. Mom hit Dad on the arm and didn't let go."
],
[
"log",
"Grell's lamps tried to drain the iron refugees. Broke the big one. Told Penhallow about Marrow. The fleet is four days out."
]
]
},
{
"id": "c70",
"act": 12,
"title": "Two Thousand Guests",
"req": 50,
"blurb": "Whispers on every corner. Then a seam opens in the market, like it's Market Day all over again.",
"steps": [
{
"title": "Two Thousand Guests"
},
{
"bg": "city"
},
{
"music": "story"
},
{
"L": "me",
"R": "odile"
},
[
"nar",
"Odile puts the two thousand up the way she does everything. A list on the job board. Every spare room on Lantern Row, every attic, every barge."
],
[
"odile",
"Rent is free. For two weeks. After that we'll talk. I'm not a saint. I'm a landlady with a short memory."
],
[
"nar",
"Not everyone is happy. People whisper on the corners. Iron. From the place that wants our wall. Why are they here."
],
{
"bg": "city"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"On Lamp Street, a man {N} knows from the fish market stands in front of his shop with his arms folded. In front of him, an iron mother and two little kids with a bag of bread they've just bought."
],
[
"crowd",
"We don't want trouble. We've got a wall that nearly fell. We've got lamps on it again. And now you lot, from the place that's sending a fleet. How do we know you're not spies?"
],
[
"nar",
"The iron mother doesn't answer. She doesn't know the words. She just stands very still, the way iron does, waiting to be told what happens next."
],
{
"choice": [
{
"t": "Step in. Talk to him.",
"note": "You talked to the shopkeeper on Lamp Street. He listened. He gave the iron kids a sweet each.",
"steps": [
[
"me",
"Mr Tarrow. Two years ago you put a sign in your window that said 'No E-ranks.' Remember? Then the wall nearly fell and an E-rank held it. You took the sign down."
],
[
"crowd",
"...That was different."
],
[
"me",
"It's exactly the same. They were told they were nothing. Their whole lives. Same as me. They came here because we're the only place that stopped saying it."
],
[
"nar",
"Mr Tarrow looks at the two little kids. One of them is hiding behind her mother's leg. He goes inside. He comes back with two sticky sweets in paper and holds them out, gruffly, not looking at anyone."
],
[
"crowd",
"...Spies don't have kids that small. Go on. Take them."
]
],
"add": {
"city_trust": 1
}
},
{
"t": "Let Pia handle it.",
"note": "You let Pia handle the shopkeeper on Lamp Street. She was terrifying. It worked.",
"steps": [
[
"nar",
"Before {N} can say anything, Pia marches up and stands in front of the iron kids with her hands on her hips."
],
[
"pia",
"Mr Tarrow, these are my FRIENDS. This is Ada and this is Bo. Ada can hold a spark still for a whole minute. Can you? No. Bo knows forty knots. Do you know forty knots? No."
],
[
"crowd",
"...I know a few knots."
],
[
"pia",
"Name them."
],
[
"nar",
"Mr Tarrow cannot name them. By the end, he's apologised to Ada, Bo, their mother, and Pia, and promised Bo a job sorting rope on Saturdays."
]
],
"set": {
"a12_pia_tarrow": 1
}
}
]
},
{
"L": "me",
"R": "a7_daws"
},
{
"if": "a7_daws_table",
"then": [
[
"a7_daws",
"People are scared. I know scared. I burned a table with it. I'm going round telling them that. It's the only useful thing I've got."
]
],
"else": [
[
"a7_daws",
"People are scared. They're saying the same things I said before I burned the table. Somebody should tell them how that ends."
]
]
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia has made friends with every iron kid on Canal Street in one afternoon. She's teaching them how to hold sparks still, cupped like a match in the wind."
],
[
"pia",
"They've never been allowed. In Calder, iron's not supposed to have any. They've got LOADS."
],
[
"pia",
"Also I've got a dad now. He's weird. He talks to lamps. I like him."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad finds {N} in the market that afternoon, standing in front of the Giving Table, which Quill has moved outside into the sun."
],
[
"a8_aran",
"In Calder, they take it. By the ton. With pipes. Here, an old man with a pen asks, and people line up. I've watched for an hour. I don't understand it."
],
[
"me",
"It took us two years and a lot of shouting."
],
[
"a8_aran",
"Your mother said you shouted the most."
],
[
"me",
"Mom shouted the most. I just stood near her."
],
[
"nar",
"Then the cobbles in the middle of the market split open. A crack of purple light. A seam. The first one in two years."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"The Deep is thrashing. Orrel's drinking harder. And Grell's lamps are making it worse. It's pushing back through every crack it can find."
],
{
"music": "battle"
},
{
"battle": {
"id": "c70b1",
"name": "Market Day, Again",
"area": "market",
"tier": 38,
"mission": "clear",
"waves": [
[
[
"spider",
22
],
[
"bat",
18
]
],
[
[
"wraith",
16
],
[
"weigher",
10
]
],
[
[
"taker",
6
],
[
"spider",
14
]
]
],
"ally": "pia",
"tip": "A seam opened in the market, just like years ago. Clear it out!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c70b2",
"name": "The Market Seam",
"area": "market",
"tier": 38,
"mission": "boss",
"waves": [
[
[
"spider",
16
],
[
"bat",
10
]
]
],
"ally": "a8_lio",
"boss": "a12_seam",
"tip": "Boss! Something big came through the seam. Pia is fighting next to you this time!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "odile"
},
[
"nar",
"When it's over, the market is wrecked. The iron kids got everyone out. Pia showed them how. They did it the way Odile did it, years ago. A line. Hands on shoulders."
],
[
"nar",
"The whispers on the corners stop. Not all of them. Enough."
],
{
"choice": [
{
"t": "Tell the whole city about the Deep.",
"set": {
"a12_truth": 1
},
"note": "You told the whole city about the Deep, at the Hall steps. People listened.",
"steps": [
[
"nar",
"{N} stands on the Hall steps and tells it all. The Deep. The pipes. Marrow. Orrel's plan. Where everyone's light comes from and where it goes."
],
[
"nar",
"It takes an hour. Nobody leaves."
],
[
"me",
"Every bit of light any of you has ever had came from under the sea. You borrow it. You use it. You grow it. When you die, it goes home. That's all a knack is. A loan."
],
[
"me",
"The lamps took it before it could go home. The First Shore takes it with pipes. Now the thing it comes from is dying, and a woman across the sea wants to catch all of it in her hands when it does."
],
[
"me",
"Including ours. Including the two thousand in our wall. Including yours, when your time comes."
],
[
"nar",
"At the back of the crowd, Mr Tarrow from Lamp Street takes his cap off. Then the woman next to him. By the end, the whole square is bare-headed, like at a funeral. Nobody told them to."
]
]
},
{
"t": "Ask the iron to give at the table.",
"set": {
"a12_irongive": 1
},
"note": "You asked the iron refugees to give at the Giving Table. They lined up.",
"steps": [
[
"me",
"Will you give? At the Table? Your light's strong. It could feed the wall better than any lamp."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"An older iron woman answers for all of them. Lio puts it into our words."
],
[
"a8_lio",
"She says: in Calder they took it. Here you ask. That's enough difference to cross a sea for."
],
[
"nar",
"And they do. The iron line up at Quill's table in the market, in the wreckage, among the broken stalls. One by one. Hands on the blue felt."
],
[
"nar",
"The felt glows so bright the whole market goes gold. People stop clearing up to watch. Somebody starts clapping. Then everybody."
],
[
"quill",
"Name, please. For the book. Everyone gets a name in the book."
],
[
"nar",
"The first iron woman doesn't understand. Lio explains. She stares at Quill. Then she says her name, very slowly, like she's never said it to anyone who wrote it down."
]
]
}
]
},
{
"gain": {
"gold": 2180,
"xp": 7200
}
},
[
"log",
"Odile put up two thousand iron refugees. Rent free for two weeks. Some people whisper."
],
[
"log",
"A seam in the market, first in two years. The Deep is pushing back. The iron kids got everyone out. Pia showed them how."
]
]
},
{
"id": "c71",
"act": 12,
"title": "Grell's Choice",
"req": 50,
"blurb": "Four thousand givers in one day. Grell goes to turn his lamps off. They don't stay off.",
"steps": [
{
"title": "Grell's Choice"
},
{
"bg": "wall"
},
{
"music": "story"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"The night before Tuesday, {N} finds Grell on top of the sea wall, alone, with a little oil can, cleaning the glass of one of his own brass lamps. It's humming. He's cleaning it anyway."
],
[
"a6_grell",
"Your father tells me a lamp should be clean even if you hate it. Especially if you hate it. Then at least you know it's not the dirt doing the damage."
],
[
"a6_grell",
"I've cleaned all ninety. Every night. Since the Levy started. I wanted to know what I'd built. I wanted to look at it."
],
[
"me",
"And?"
],
[
"a6_grell",
"It works, Mr Vey. That's the worst part. It works. The wall's been warm for four weeks. The kids on my ward sleep dry. I took a pinch from everyone to do it. And every Tuesday a hundred people who didn't want to give, gave anyway, because the law said."
],
[
"a6_grell",
"I carried two kids out of a window. I'd do it again. I'd build these again. I hate that I'd build these again."
],
{
"choice": [
{
"t": "\"You built it so you could break it.\"",
"note": "You told Grell he built the lamps so someone who hated them would be the one who could switch them off. He didn't argue.",
"steps": [
[
"me",
"You said someone had to build them, and you'd rather it was someone who hated it. So when the day came, the person holding the switch would want to turn it off."
],
[
"nar",
"Grell looks at the oil can in his hand for a long time."
],
[
"a6_grell",
"...I never said that part out loud. Not even to myself."
]
],
"set": {
"a12_grell_why": 1
}
},
{
"t": "\"Tomorrow, we'll find out if it's enough.\"",
"note": "You told Grell tomorrow would tell. If the givers are enough, the lamps go off. He said he'd do it himself.",
"steps": [
[
"me",
"Tomorrow's Tuesday. The Table. If enough people give, the law says the Levy stops."
],
[
"a6_grell",
"Then I'll turn them off. Myself. If it's enough. I want it to be enough. I've never wanted anything to be enough so much in my life."
]
]
}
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
"R": "quill"
},
[
"nar",
"Tuesday. The Giving Table. The queue goes out the door, down the steps, round the corner, and back."
],
[
"nar",
"Half of it is iron. They put their hands on the blue felt and the felt glows so bright Quill has to squint."
],
[
"quill",
"Four thousand and eighty. In one day. I've had to start a second book. Mrs Fenn has gone to buy more pens. She's thrilled. She's pretending not to be."
],
{
"L": "me",
"R": "a6_grell"
},
[
"a6_grell",
"That's over the line. The law says if the givers are enough, the Levy stops."
],
[
"a6_grell",
"I'll turn them off. Every one. Myself."
],
[
"nar",
"He goes up the Hall steps to the big lamp at the top, the one he built first. He puts his hand on the switch. He looks out at the queue."
],
[
"nar",
"He turns it off. The hum stops. All along the Saltgate, lamp after lamp goes dark, and the black stone stays warm."
],
[
"nar",
"Then they come back on. All of them. Brighter. Humming louder than before."
],
[
"a6_grell",
"I didn't do that."
],
{
"L": "me",
"R": "varga"
},
[
"nar",
"Varga is at the lamp's base with her bare hand on the brass. Her face is white."
],
[
"varga",
"Someone rebuilt the wiring last night. The writing on the new parts isn't ours. It's the First Shore's. Somebody is in the city."
],
[
"nar",
"A figure on the Hall roof. Dark hood. A gold glint where a weight should be. It steps off the edge and lands in the middle of the queue."
],
{
"music": "battle"
},
{
"battle": {
"id": "c71b1",
"name": "The Queue",
"area": "hall",
"tier": 38,
"mission": "protect",
"waves": [
[
[
"wraith",
22
],
[
"bat",
18
]
],
[
[
"siegemarine",
12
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
"wraith",
16
]
]
],
"ally": "bran",
"protect": "quill",
"tip": "Orrel's agent is in the Hall and the lamps are pulling hard. Keep Quill and the Giving book safe!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c71b2",
"name": "The Weigher",
"area": "hall",
"tier": 39,
"mission": "duel",
"boss": "a12_weigher_b",
"tip": "Boss! Orrel's hand in your city. Fast, quiet, and here to make the lamps take everything."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"The Weigher goes down. Under the hood, nobody special. A tired face. A gold weight with a number scratched into it instead of a name."
],
[
"nar",
"Grell goes back up the steps. This time he doesn't use the switch. He takes a hammer from the Hall's toolbox and breaks his own lamp."
],
[
"a6_grell",
"I'll pay for it. I'll pay for all of them. Out of my own pocket."
],
[
"me",
"You don't have to."
],
[
"a6_grell",
"I want to. That's the difference, isn't it? I finally get it."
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
"They take the Weigher down to the Watch cells. He sits on the bench very straight. He doesn't look at anyone. Varga sits across from him with her gloves off."
],
[
"varga",
"He won't talk. He doesn't have to. Give me his weight."
],
[
"nar",
"The Weigher closes his hand around the gold weight. Varga waits. He opens it again. He looks tired, suddenly, like someone who's been holding a heavy bag for a long time and has just noticed his arm hurts."
],
[
"nar",
"Varga takes the weight in her bare hand and closes her eyes."
],
[
"varga",
"Number forty-one. No name. He hasn't had a name since he was eight. Weighed gold, given to the Weighing House, trained, numbered."
],
[
"varga",
"His orders were simple. Keep the lamps on. Keep the wall full. The Magistra doesn't want our wall empty. She wants it FULL. As full as it can get. When the fleet comes, she wants to take it all in one go."
],
[
"think",
"She's not trying to beat us. She's fattening us up."
],
{
"L": "me",
"R": "a12_weigher"
},
[
"nar",
"The Weigher speaks for the first time. His voice is quiet, flat, like a clerk reading out a list."
],
[
"a12_weigher",
"You broke the Ninth Scale. Nobody has ever done that. She's been waiting four hundred years for something to happen. You happened. She's very pleased with you."
],
[
"a12_weigher",
"...I would like a name. If that's allowed here. I've heard it's allowed here."
],
{
"choice": [
{
"t": "\"Pick one.\"",
"note": "You told the Weigher to pick his own name. He chose 'Tuesday', after the Giving Table.",
"steps": [
[
"me",
"Pick one. Any one. It's yours."
],
[
"nar",
"He thinks about it for a very long time. Varga doesn't hurry him."
],
[
"a12_weigher",
"...Tuesday. The day people come and give, and nobody makes them. I watched it all morning from the roof. Before I jumped. I'd like to be called that."
]
],
"set": {
"a12_tuesday": 1
}
},
{
"t": "\"Ask Quill. He's good with names.\"",
"note": "You sent for Quill to help the Weigher choose a name. They argued about spelling for an hour.",
"steps": [
[
"me",
"Quill's good with names. He's written thousands. He'll help."
],
[
"nar",
"Quill comes down to the cells with his pen and a clean page. He and the Weigher argue about spelling for an hour. In the end, the Weigher is called Anders. It was Quill's father's name. Quill doesn't explain why he offered it."
]
],
"set": {
"a12_anders": 1
}
}
]
},
{
"gain": {
"gold": 2220,
"xp": 7300
}
},
[
"log",
"4,080 givers in one day. Half of them iron. Grell turned the lamps off himself."
],
[
"log",
"Orrel's agent, the Weigher, rewired them. Beat him. Grell broke his own lamp with a hammer. 'That's the difference. I finally get it.'"
]
]
},
{
"id": "c72",
"act": 12,
"title": "Canal Street, Full",
"req": 50,
"blurb": "One evening with nothing on fire. Dinner, Bran's list, and the Tally in the old pit.",
"steps": [
{
"title": "Canal Street, Full"
},
{
"bg": "room"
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
"For one evening, nothing is on fire. Mom cooks for everyone. Everyone comes."
],
[
"nar",
"Dad sits at the head of the table like he's not sure he's allowed. Every lamp in the house is clean. He did it in the afternoon. Nobody asked."
],
{
"L": "me",
"R": "bran"
},
[
"bran",
"So you're the dad."
],
[
"a8_aran",
"So you're the one who takes seventy percent."
],
[
"bran",
"Seventy-thirty. He agreed. I keep a list."
],
[
"a8_aran",
"I'll pay his share for the last fourteen years."
],
[
"bran",
"...Hm. I like him."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"When everyone has a plate, Mom bangs a spoon on the table. The room goes quiet. She looks at {N}."
],
[
"maren",
"You're the one who brought them all here. You say something."
],
{
"choice": [
{
"t": "\"To Marrow.\"",
"note": "At dinner you raised your cup to Marrow. Teo stood up.",
"steps": [
[
"me",
"To Marrow. Who counted."
],
[
"nar",
"Teo stands up. Nobody's ever seen Teo stand up at a table. He holds his cup in his big green hand and says, very loudly:"
],
[
"teo",
"Twenty-two."
],
[
"nar",
"And everyone understands, somehow, and says it back. 'Twenty-two.' The whole room."
]
],
"set": {
"a12_toast_marrow": 1
}
},
{
"t": "\"To both shores.\"",
"note": "At dinner you raised your cup to both shores. Rhee said it back in his own language.",
"steps": [
[
"me",
"To both shores. And the sea in the middle, which is much smaller than it looks."
],
[
"nar",
"Rhee says it back in the First Shore language. Then Lio. Then the iron at the far end of the table. Then Bran, badly, trying the foreign words, and everyone laughs at him, and he pretends to be offended, and isn't."
]
],
"set": {
"a12_toast_shores": 1
}
},
{
"t": "\"To Mom.\"",
"note": "At dinner you raised your cup to Mom. She threw a potato at you.",
"steps": [
[
"me",
"To Mom. Who kept the knife."
],
[
"nar",
"Mom throws a potato at him. It's a small potato. It's very accurate. Everyone cheers. Dad looks at her like it's the first time he's ever seen her, and the hundredth, at the same time."
]
],
"set": {
"a12_toast_mom": 1
}
}
]
},
[
"nar",
"Mosse and Dad talk lamps for two hours. Wicks. Oil. The Saltgate stone. They argue about the best lamp on the marsh road. They agree on the worst one."
],
[
"a2_mosse",
"He did my job before me. Badly. I fixed everything."
],
[
"a8_aran",
"I left you notes."
],
[
"a2_mosse",
"Your notes were rude."
],
[
"a8_aran",
"They were accurate."
],
{
"L": "me",
"R": "maren"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo eats four plates. Then he sits in the corner with Marrow's little counting book on his knee. Every so often, he looks up and counts the room. Moving his lips. Twenty-two. Then someone goes to the toilet. Twenty-one. He waits until they come back. Twenty-two."
],
[
"nar",
"Nobody says anything about it. Hanne sits down next to him after a while, with her own notebook, and starts counting too. In a column. Next to his."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee is there, with his arm in a sling and Mira on his knee. Mira is very interested in the copper. Mom lets her stir it. Rhee watches his daughter stirring someone else's laundry on a Tuesday night in a foreign city and looks like he's going to cry."
],
[
"a8_rhee",
"Tin, in Calder, does the folding. Here, she's doing the stirring. In a house with gold, brass, tin and iron at the same table. Nobody's even noticed."
],
[
"maren",
"We noticed. We just don't care. Pass the potatoes."
],
[
"nar",
"Later, on the step, Mom and {N}. Inside, Dad is showing Pia how to trim a wick."
],
[
"maren",
"He doesn't sleep. He sits by the window and listens to the sea. He says it's too quiet here. In Calder he could hear the Deep all night."
],
[
"maren",
"I don't know who he is yet. I knew who he was. It's not the same."
],
[
"me",
"Do you want him to stay?"
],
[
"maren",
"I want him to stay long enough for me to find out. That's all anyone gets, love."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Inside, through the window, Dad is showing Pia how to trim a wick. He holds her hands on the little scissors, the way he must have held {N}'s once, a long time ago, before the boat."
],
[
"pia",
"Why do you cut it if it's working?"
],
[
"a8_aran",
"So it keeps working. You fix things before they break. That way, they never break. That's the whole trick of lamps. And people, maybe."
],
[
"pia",
"That's not how people work."
],
[
"a8_aran",
"...No. You're right. I was gone fourteen years. I'm still learning how people work."
],
{
"bg": "pit"
},
{
"L": "me",
"R": "isolde"
},
[
"nar",
"After dinner, Isolde takes {N} to the old tannery pit. Empty. Just the two of them and a lamp."
],
[
"isolde",
"Before a fight, I like to know the numbers. How fast you are now. How many casts. I counted to nine the first time. Let's see."
],
[
"isolde",
"For fun. And so I know who to stand next to when the ships come."
],
{
"music": "boss"
},
{
"battle": {
"id": "c72b1",
"name": "The Tally, Again",
"area": "pit",
"tier": 39,
"mission": "duel",
"boss": "a12_tally",
"canLose": true,
"tip": "Boss! Isolde, for fun. She counts every cast out loud. See how high she has to count."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "isolde"
},
{
"if": "lost_c72b1",
"then": [
[
"isolde",
"Nine hundred and four. Then I got you. You're still bad at the end of a fight. Too nice."
]
],
"else": [
[
"isolde",
"I stopped counting at a thousand. My mouth got tired. Fine. You win."
]
]
},
[
"isolde",
"My gran was Rank C. Her numbers went up every year until they froze her. I count because nobody counted her right."
],
[
"isolde",
"Count Marrow right. When this is over. Put her on a plaque somewhere and spell it properly."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"At midnight, the tower bell. Penhallow, on the wall, with a lamp. Swinging it slowly left and right. The old signal."
],
[
"nar",
"Ships."
],
{
"gain": {
"gold": 2260,
"xp": 7400
}
},
[
"log",
"Dinner on Canal Street. Bran likes Dad. Mosse says Dad's notes were rude. Dad doesn't sleep. Mom wants him to stay long enough to find out who he is."
],
[
"log",
"Fought Isolde in the old pit for fun. 'Count Marrow right.' At midnight, Penhallow swung the lamp. Ships."
]
]
},
{
"id": "c73",
"act": 12,
"title": "Fire Pits",
"req": 50,
"blurb": "Chains in the shallows. Forty ships coming. Someone has to hold the gate.",
"steps": [
{
"title": "Fire Pits"
},
{
"bg": "wall"
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"In the afternoon, the iron people build fire pits along the top of the sea wall. Every forty steps. Big iron bowls full of coal and driftwood. On Iron Row, Lio says, they keep fire pits burning all night, every night, so nobody on the chains is ever in the dark."
],
[
"nar",
"The Saltgate people watch them do it, at first, from a distance. Then a fisherman brings a cart of driftwood. Then the baker brings yesterday's bread to toast on the coals. Then everyone's helping, and nobody remembers who started."
],
[
"a8_lio",
"Sabe would say: if the enemy comes at night, let them see you're not scared of the dark. Light every pit. Make the wall look like a necklace."
],
{
"choice": [
{
"t": "Light the first pit yourself.",
"note": "You lit the first fire pit on the wall yourself. Two thousand iron people cheered.",
"steps": [
[
"nar",
"{N} holds his hand over the first iron bowl and lets one spark drop. The coal catches with a whump. The iron people on the wall cheer, loud and sudden, the way they cheered when he broke the scale."
],
[
"nar",
"Then, one by one, all down the wall, the pits catch. Forty steps. Forty steps. Forty steps. Like a fuse."
]
],
"set": {
"a12_firstpit": 1
}
},
{
"t": "Ask an iron kid to light it.",
"note": "You asked an iron kid to light the first fire pit. She did it with a spark she'd learned from Pia.",
"steps": [
[
"nar",
"{N} looks round. Ada, the iron girl from Lamp Street, is watching with her mouth open. He waves her over."
],
[
"me",
"Pia says you can hold a spark still for a whole minute. Can you drop one?"
],
[
"nar",
"Ada cups her hands. She breathes into them. A spark, small and grey-gold, sits in her palms. She drops it in the bowl. The coal catches. Her face, in the firelight, is the happiest thing on the whole wall."
]
],
"set": {
"a12_adapit": 1
}
}
]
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
"The ships aren't the fleet. Not yet. Small boats, fast and low, out on the Saltmere shallows in the dark. Scouts."
],
[
"penhallow",
"They're laying chains. In the shallows, right up to the foot of the wall. When the fleet comes, those chains will bite the stone. Like the Taker, but a hundred times."
],
[
"penhallow",
"We pull them up tonight, or we lose the wall in a day."
],
[
"nar",
"Low tide. The Breakwater Company goes out on the flats with crowbars and lanterns. Iron people go with them. They know chains better than anyone alive."
],
[
"nar",
"On the flats, the iron people show the Company how to do it. You don't pull a chain straight. You walk it. Back and forth, side to side, rocking it out of the sand like a loose tooth. Two people on each side. Singing, so you all rock at the same time."
],
[
"nar",
"The song is the one from the Ninth Chain. The one about a boat that went out too far. Dad starts it. Everyone joins in. On the flats, in the dark, with crowbars, two shores singing the same slow song."
],
[
"think",
"They wound chains IN for four hundred years with this song. Tonight they're pulling them out with it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c73b1",
"name": "The Shallows at Night",
"area": "basin",
"tier": 39,
"mission": "clear",
"waves": [
[
[
"goblin",
22
],
[
"archer",
14
]
],
[
[
"spider",
16
],
[
"wraith",
14
]
],
[
[
"siegemarine",
12
],
[
"weigher",
10
]
]
],
"ally": "a8_lio",
"tip": "Orrel's scouts are laying chains in the shallows. Drive them off and pull the chains up!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c73b2",
"name": "The Chain Layer",
"area": "basin",
"tier": 39,
"mission": "boss",
"waves": [
[
[
"spider",
16
],
[
"goblin",
10
]
]
],
"ally": "a8_aran",
"boss": "a12_layer",
"tip": "Boss! The thing that's been planting the chains. Kill it before the tide comes in!"
}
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
"Dad pulls the last chain out of the sand with his bare hands. He's done it ten thousand times. Just the other way."
],
[
"a8_aran",
"That felt good. Pulling one OUT. Fourteen years I wound them in."
],
{
"bg": "office"
},
{
"L": "me",
"R": "calloway"
},
[
"nar",
"The last meeting before the fleet. Calloway's office is full. Penhallow. Corin. Varga. Grell. Odile. Isolde. Rhee, with his arm in a sling from the fight on the dock."
],
[
"calloway",
"Commander. The maths, please."
],
[
"penhallow",
"Forty ships. Maybe eight thousand fighters. Takers on every one. We have the wall, the Breakwater Company, the Row, the iron, and the Saltmere dead in the stone, if they'll help."
],
[
"penhallow",
"We can hold the wall. We can't hold the Saltgate's main gate. It's old. It's the weak bit. Someone has to be at the gate."
],
[
"me",
"I'll take the gate."
],
[
"penhallow",
"No. You'll take the middle. The light's in the middle. That's what she wants."
],
[
"penhallow",
"I'll take the gate. My knack's called Keel. A keel holds a ship together when everything's pushing. I've waited thirty years to find out if it's named right."
],
{
"gain": {
"gold": 2300,
"xp": 7500
}
},
{
"bg": "wall"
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
"After the meeting, Penhallow walks {N} along the top of the wall. Slowly. He stops every twenty steps to touch the stone, like Dad touches lamps."
],
[
"penhallow",
"Thirty years I've walked this wall. I know every stone. I know which ones are warm in winter. I know which ones the kids carve their names on. Look. 'Tam loves Ellie.' 1903. They're both dead now. The stone remembers."
],
[
"penhallow",
"I've done the maths for tomorrow, Vey. A hundred times. It always comes out the same."
],
[
"me",
"What does it come out as?"
],
[
"penhallow",
"We hold. Most of us."
],
[
"nar",
"He doesn't say anything else. He doesn't have to. {N} knows Penhallow. Penhallow always says exactly what the numbers say. No more."
],
{
"choice": [
{
"t": "\"Then change the maths.\"",
"note": "You told Penhallow to change the maths. He laughed, for the first time in years.",
"steps": [
[
"me",
"Then change the maths. You taught me that. Two years ago. The numbers are just what happens if nobody does anything different."
],
[
"nar",
"Penhallow laughs. A short, surprised bark. {N} has never heard him laugh."
],
[
"penhallow",
"I taught you that? I don't remember. It sounds like something a younger man would say. ...I'll try. I'll try to be a younger man tomorrow."
]
],
"set": {
"a12_pen_laugh": 1
}
},
{
"t": "\"Thank you. For everything.\"",
"note": "You thanked Penhallow, properly, for the first time. He didn't know what to do with it.",
"steps": [
[
"me",
"Thank you. For the wall. For the Company. For not putting me back in the laundry when you could have. I never said it."
],
[
"nar",
"Penhallow looks at him. He looks very old, all of a sudden, and very pleased, and very uncomfortable, all at once."
],
[
"penhallow",
"...Don't make it sound like a goodbye, Vey. I've got a gate to hold."
]
],
"set": {
"a12_pen_thanks": 1
}
}
]
},
[
"log",
"Orrel's scouts laid chains in the shallows to bite the wall. Pulled them all up with the iron people. Dad says pulling one OUT felt good."
],
[
"log",
"Forty ships. Eight thousand fighters. Penhallow will hold the main gate. 'I've waited thirty years to find out if my knack is named right.'"
]
]
},
{
"id": "c74",
"act": 12,
"title": "Lights on the Water",
"req": 50,
"blurb": "A white flag, a rowing boat, and forty ships that don't want to talk.",
"steps": [
{
"title": "Lights on the Water"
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
"Before dawn, the laundry on Canal Street becomes a hospital. Mom decides it. Nobody argues. The big copper is boiling water. The ironing tables are beds. The clean sheets, all of them, the Tuesday sheets, are folded and stacked and ready."
],
[
"maren",
"Anyone hurt comes here. Anyone. Iron, gold, Saltgate, fleet. I don't care. If they're bleeding, they're mine."
],
[
"pia",
"What do I do?"
],
[
"maren",
"You run. Messages. Bandages. Whatever anyone shouts for. And you stay OFF the wall. That's a rule."
],
[
"pia",
"Whose rule?"
],
[
"maren",
"Mine. Mine beats yours. I'm older."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad comes down the stairs with a box of lamps. He's been up all night cleaning them. Every lamp in the house. He doesn't say why. Mom doesn't ask."
],
[
"a8_aran",
"If they put the lights out, people need to see. A lamp's no use if it's dirty. That's all I can do. Lamps."
],
[
"maren",
"That's not all you can do. You can also come back. Tonight. That's a rule too."
],
{
"bg": "siegewall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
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
"Before dawn, {N} walks the wall one more time. Everyone is in place. Isolde on the north stretch, counting under her breath. Corin at the stairs with his shining hands in gloves. Iron people at every fire pit. Grell, with a sword he obviously doesn't know how to hold, standing next to the lamp he broke."
],
{
"choice": [
{
"t": "Stand at the gate with Penhallow, just for a minute.",
"note": "Before the fleet came, you stood at the gate with Penhallow for one minute. He didn't send you away.",
"steps": [
[
"nar",
"{N} goes down to the main gate. Penhallow is standing in front of it with his coat off and his sleeves rolled up. He doesn't turn round."
],
[
"penhallow",
"You're supposed to be in the middle."
],
[
"me",
"One minute."
],
[
"nar",
"Penhallow doesn't argue. They stand there together, in front of the old gate, and watch the sky go from black to grey. After exactly one minute, Penhallow says 'Go,' and {N} goes."
]
],
"set": {
"a12_pen_minute": 1
}
},
{
"t": "Go straight to the middle, as ordered.",
"note": "You went straight to the middle of the wall, as Penhallow ordered. He saw you go, and nodded.",
"steps": [
[
"nar",
"{N} goes straight to the middle of the wall, where the Saltmere lights are thickest in the stone, and stands there. That's the order. He keeps it."
],
[
"nar",
"Far down the wall, at the gate, a small figure with his sleeves rolled up turns and looks at him. Then nods, once."
]
],
"set": {
"a12_pen_order": 1
}
}
]
},
[
"nar",
"Dawn. The sea past Saltmere is full of grey sails. Forty ships, in a line, like teeth."
],
[
"nar",
"Rhee rows out alone under a white flag. He wants to talk to the fleet's admiral. He served with half of them."
],
[
"a8_rhee",
"They're my people. Some of them have kids on Iron Row. If even one ship turns round, it's worth a rowing boat."
],
[
"nar",
"He gets halfway. The flagship fires. Not at the wall. At him. The rowing boat goes up in splinters."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"RHEE!"
],
[
"nar",
"A shape in the water. Swimming. Slowly. Badly. Corin and Teo are off the wall and into the shallows before anyone tells them to."
],
[
"nar",
"They drag him up the stone. Alive. Burned. Furious."
],
[
"a8_rhee",
"She told them no talking. She told them I'm a traitor. I am. I'm a very good one."
],
[
"a8_rhee",
"Half of those ships have captains I trained. The admiral was best man at my wedding. He fired on me himself. I saw him do it."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio is crouched next to him, holding his good hand, as if he's tin and Rhee is brass and none of that matters at all."
],
[
"nar",
"Then the fleet's front ship pushes ahead of the line. It has a ram on the front like a horn. Something alive is bolted to it. It's coming straight for the gate."
],
{
"music": "battle"
},
{
"battle": {
"id": "c74b1",
"name": "The First Wave",
"area": "siegewall",
"tier": 40,
"mission": "survive",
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
"bat",
18
]
],
[
[
"weigher",
12
],
[
"drake",
5
]
],
[
[
"chainbound",
5
],
[
"siegemarine",
12
]
]
],
"ally": "isolde",
"time": 80,
"tip": "The siege has started. Boats are hitting the wall all along the Saltgate. Hold on!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c74b2",
"name": "The Ram",
"area": "siegewall",
"tier": 40,
"mission": "boss",
"waves": [
[
[
"bat",
16
],
[
"goblin",
12
]
]
],
"ally": "penhallow",
"boss": "a12_ram",
"tip": "Boss! The flagship's ram is coming for the gate. Stop it before it hits!"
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
"The Ram breaks apart at the foot of the gate. The front ship pulls back. The first day is over."
],
[
"nar",
"But out on the water, the fleet is doing something. Every ship is lowering brass cages over the side. Takers. Forty of them. Pointing at the wall."
],
[
"nar",
"They all start humming at once. Inside the black stone, two thousand Saltmere lights wake up and start to scream."
],
[
"penhallow",
"Tomorrow, then."
],
{
"gain": {
"gold": 2340,
"xp": 7600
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
"That night nobody sleeps. The Takers hum all night, out on the water, forty brass cages in a line. Inside the wall, the Saltmere lights pulse in time with them. Like a heart being squeezed."
],
[
"nar",
"{N} sits on the wall with his back against the warm stone, and he can hear them. Not words. Just names. Over and over. The way he read them out in the drowned streets of Saltmere, three months ago."
],
[
"think",
"Hester Vey. Laundress. Canal Street."
],
[
"think",
"Mary Penn. Net-maker."
],
[
"think",
"Two thousand and eleven. They chose to stay. Tomorrow she's going to try to take them."
],
[
"nar",
"Teo comes and sits next to him with Marrow's book. He counts the people on the wall. Out loud. Under his breath. All night."
],
[
"log",
"Forty ships. Rhee rowed out under a white flag. They fired on him. Corin and Teo pulled him out. 'I'm a very good traitor.'"
],
[
"log",
"Stopped the Ram at the gate. Day one held. Then forty Takers came over the sides. The Saltmere lights in the wall are screaming."
]
]
}
],
"jobs": [
{
"id": "j_a11_refuge",
"tip": "Seams keep opening near the refugee barges. Clear them.",
"name": "Barge Watch",
"giver": "odile",
"req": 50,
"area": "docks",
"tier": 38,
"mission": "clear",
"time": 0,
"waves": [
[
[
"spider",
20
],
[
"bat",
18
]
],
[
[
"wraith",
16
],
[
"mage",
10
]
],
[
[
"golem",
5
],
[
"spider",
14
]
]
],
"boss": null,
"reward": {
"gold": 1200,
"xp": 3600
},
"intro": [
[
"odile",
"Two hundred guests on the barges and a crack in the canal wall that glows. I don't like things that glow without paying rent."
]
]
}
],
"pits": []
});})();
