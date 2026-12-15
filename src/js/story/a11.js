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
"mage",
12
],
[
"wraith",
16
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
"mage",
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
"mage",
10
]
],
[
[
"golem",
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
"knight",
12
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
"knight",
12
],
[
"mage",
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
"bg": "wall"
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
"area": "wall",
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
12
],
[
"drake",
5
]
],
[
[
"ogre",
5
],
[
"knight",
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
"area": "wall",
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
