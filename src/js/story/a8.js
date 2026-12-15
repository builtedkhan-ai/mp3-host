/* MEASURED - part a8: Strangers, chapters 49-54. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a8",
"cast": {
"a8_rhee": {
"name": "Envoy Kaspar Rhee",
"title": "The First Shore · Weighed: Brass",
"look": {
"hair": "#1a1410",
"hairStyle": "short",
"skin": "#7a5038",
"top": "#2a3040",
"top2": "#b89a50",
"pants": "#1a1e28",
"eye": "#3a2a1a"
}
},
"a8_lio": {
"name": "Lio",
"title": "Interpreter · Weighed: Tin",
"look": {
"hair": "#1e1a18",
"hairStyle": "short",
"skin": "#e0b490",
"top": "#3a4a3a",
"top2": "#8a9a70",
"pants": "#2a2a24",
"eye": "#4a3a2a"
}
},
"a8_ossery": {
"name": "Thane Ossery",
"title": "The Counterweight",
"look": {
"hair": "#c8c0b0",
"hairStyle": "bald",
"skin": "#c8946a",
"top": "#3a3a40",
"top2": "#b8a060",
"pants": "#202024",
"eye": "#5a4a3a",
"beard": true,
"weapon": "club",
"weaponCol": "#d8c080"
}
},
"a8_corvo": {
"name": "Mate Corvo",
"title": "First mate · Weighed: Iron",
"look": {
"hair": "#3a2a20",
"hairStyle": "short",
"skin": "#d0a07a",
"top": "#2a2a2a",
"top2": "#6a6a6a",
"pants": "#1a1a1a",
"eye": "#5a4a3a",
"weapon": "daggers",
"weaponCol": "#c0c8d0"
}
}
},
"bosses": {
"a8_wake": {
"lives": true,
"name": "The Wake",
"title": "Something on a chain, following the ship",
"draw": "drake",
"hp": 24600,
"dmg": 100,
"spd": 130,
"r": 44,
"s": 3,
"col": "#2a4a5a",
"bul": "#9fe0ff",
"pat": [
"lunge",
"rain",
"summon:bat",
"beam",
"lunge",
"spiral"
]
},
"a8_ossery_b": {
"lives": true,
"name": "Thane Ossery",
"title": "The Counterweight · Never lost a Weighing",
"draw": "person",
"hp": 25200,
"dmg": 102,
"spd": 120,
"r": 22,
"s": 1.35,
"col": "#3a3a40",
"bul": "#ffe0a0",
"pat": [
"slam",
"chase",
"ring",
"slam",
"lunge",
"beam"
],
"cast": "a8_ossery"
},
"a8_ballast": {
"name": "The Ballast",
"title": "Iron, brass, and something alive inside",
"draw": "golem",
"hp": 25800,
"dmg": 104,
"spd": 55,
"r": 46,
"s": 3.1,
"col": "#5a5048",
"bul": "#ffd080",
"pat": [
"slam",
"summon:spider",
"ring",
"beam",
"slam",
"rain"
]
},
"a8_corvo_b": {
"lives": true,
"name": "Mate Corvo",
"title": "Weighed: Iron · Nothing to lose",
"draw": "person",
"hp": 26400,
"dmg": 106,
"spd": 160,
"r": 20,
"s": 1.2,
"col": "#2a2a2a",
"bul": "#c0e0ff",
"pat": [
"teleport",
"fan",
"lunge",
"spiral",
"teleport",
"ring"
],
"cast": "a8_corvo"
},
"a8_tether": {
"name": "The Tether",
"title": "A chain with a mouth at the end",
"draw": "spider",
"hp": 27000,
"dmg": 108,
"spd": 135,
"r": 42,
"s": 2.9,
"col": "#4a4a58",
"bul": "#d0d8ff",
"pat": [
"lunge",
"summon:spider",
"fan",
"ring",
"lunge",
"rain"
]
},
"a8_deepling": {
"lives": true,
"name": "The Deepling",
"title": "A small piece of something very big",
"draw": "wraith",
"hp": 27800,
"dmg": 110,
"spd": 120,
"r": 44,
"s": 3,
"col": "#2a6a80",
"bul": "#bff6ff",
"pat": [
"spiral",
"beam",
"summon:wraith",
"teleport",
"ring",
"rain",
"spiral"
]
}
},
"chapters": [
{
"id": "c49",
"act": 9,
"title": "Sails",
"req": 50,
"blurb": "Three masts, grey sails, a brass weight painted on them. And something on a chain behind the ship.",
"steps": [
{
"title": "Sails"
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
"April. Three days after Saltmere. The wall still hums at night, very softly, like someone humming in the next room. Two thousand drowned people decided to hold it. Nobody in the city has quite got used to that."
],
[
"nar",
"At dawn, Corin rings the tower bell. He has never rung it. Nobody has rung it in forty years. Half of Canal Street comes out in its nightclothes."
],
[
"corin",
"Breakwater Company. Up here. Now. Bring your boots, Marrow, I can see your feet from here."
],
{
"L": "me",
"R": "marrow"
},
[
"marrow",
"It's six in the morning. My feet are allowed to be out at six in the morning."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin hands {N} his old brass telescope without a word. {N} looks out past the drowned roofs of Saltmere, out to where the sea turns dark."
],
[
"nar",
"A ship. Three masts. Grey sails, patched with grey. On the biggest sail, painted in brass, there's a shape. A weight. The kind you put on a scale at the market to weigh flour."
],
[
"corin",
"It's been sailing toward us for two days. I saw it from the tower on Tuesday. I didn't tell anyone."
],
[
"me",
"Why not?"
],
[
"corin",
"Because I wanted to be sure it was real. And because last time I told the council something was coming, they formed a committee."
],
[
"me",
"Is it real?"
],
[
"corin",
"It's very real. And it's not alone. Look behind it."
],
[
"nar",
"Behind the ship, in its wake, the water is moving wrong. Something long swims under the surface, the length of four boats. It's tied to the back of the ship by a chain as thick as a man. And it's glowing. Blue-white, like the inside of a wave."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"They're dragging something. Like a dog on a lead. A very big dog."
],
[
"hanne",
"Look at the chain. It's not pulling the ship. The ship is holding it BACK."
],
[
"nar",
"Then the thing on the chain lifts its head out of the sea. It sees the Saltgate. It sees the light in the stones, warm and new and humming. And it pulls."
],
[
"nar",
"The chain snaps tight. The whole grey ship tips sideways, sails flapping. It's being dragged toward the harbour. Toward the wall.",
"shake"
],
[
"corin",
"Right. Orders. Vey, it's your Company. I just ring bells. What do we do?"
],
{
"choice": [
{
"t": "\"Light the wall up. Let it come to us.\"",
"note": "You lit the wall up bright. The beast came straight at it, and you met it on the stones.",
"steps": [
[
"me",
"Light it up. All of it. If it wants the light, it comes to the wall. Not the boats. Not the streets."
],
[
"nar",
"Mosse runs along the top of the wall, touching every lamp. The old stones go bright gold. Out at sea, the beast turns toward them like a flower toward the sun."
],
[
"marrow",
"We're bait. Great. I love being bait. I'm brilliant at it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c49b1a",
"name": "Bright Wall",
"area": "wall",
"tier": 27,
"mission": "hold",
"waves": [
[
[
"bat",
20
],
[
"spider",
14
]
],
[
[
"drake",
4
],
[
"bat",
16
]
],
[
[
"spider",
16
],
[
"wraith",
12
]
]
],
"ally": "a2_mosse",
"time": 60,
"tip": "The beast's young are climbing the wall toward the light. Hold the top!"
}
}
],
"set": {
"a8_lit": 1
}
},
{
"t": "\"Dim it. Make it look somewhere else.\"",
"note": "You dimmed the wall. The beast lost interest in it and went for the fishing boats instead. You got there first.",
"steps": [
[
"me",
"Dim it. Every lamp. Let's be boring for once."
],
[
"nar",
"The wall goes dark. The beast stops pulling. It turns its huge head, slowly, looking for something else bright."
],
[
"nar",
"It finds the fishing boats. Forty of them, coming in with their lanterns lit, like every morning."
],
[
"hanne",
"...Oh. That's worse. That's a lot worse."
],
{
"music": "battle"
},
{
"battle": {
"id": "c49b1b",
"name": "The Fishing Fleet",
"area": "docks",
"tier": 27,
"mission": "protect",
"waves": [
[
[
"bat",
18
],
[
"spider",
14
]
],
[
[
"drake",
4
],
[
"spider",
14
]
],
[
[
"bat",
18
],
[
"wraith",
10
]
]
],
"ally": "hanne",
"protect": "a2_mosse",
"tip": "The beast's young are swarming the fishing boats. Keep the old harbourmaster safe while the boats come in!"
}
}
],
"set": {
"a8_dim": 1
}
},
{
"t": "\"We row out. Meet it on the water.\"",
"note": "You rowed out to meet the beast at the harbour mouth, before it reached anything.",
"steps": [
[
"me",
"We don't let it get to the harbour. We go to it."
],
[
"corin",
"In what?"
],
[
"me",
"Daws has a boat."
],
[
"nar",
"Daws does have a boat. Daws also has opinions about other people using his boat. He shares them all the way out to the harbour mouth, rowing."
],
{
"music": "battle"
},
{
"battle": {
"id": "c49b1c",
"name": "Harbour Mouth",
"area": "docks",
"tier": 27,
"mission": "clear",
"waves": [
[
[
"bat",
20
],
[
"spider",
12
]
],
[
[
"drake",
4
],
[
"bat",
14
]
],
[
[
"wraith",
14
],
[
"spider",
12
]
]
],
"ally": "corin",
"tip": "Small glowing things are pouring off the beast's back onto the harbour chain. Clear them before it gets in!"
}
}
],
"set": {
"a8_rowed": 1
}
}
]
},
{
"music": "boss"
},
{
"battle": {
"id": "c49b2",
"name": "The Wake",
"area": "docks",
"tier": 27,
"mission": "boss",
"waves": [
[
[
"bat",
14
],
[
"spider",
8
]
]
],
"ally": "marrow",
"boss": "a8_wake",
"tip": "Boss! The beast on the chain. It only wants light. It wants yours most of all."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "marrow"
},
[
"nar",
"The beast goes down into the dark water, hurt, trailing light like blood. Its chain goes slack. The grey ship rights itself and drops anchor in the middle of the harbour, like nothing happened. Like it does this every day."
],
[
"marrow",
"Rude. Not even a wave."
],
[
"nar",
"A rowing boat comes ashore. Two people get out onto the steps."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"A tall man in a long grey coat with brass buttons. He's dark-skinned and grey at the temples, and he stands very straight, like someone who was told to as a child and never stopped. Around his neck, on a chain, is a brass weight the size of an egg."
],
[
"a8_rhee",
"Kaspar Rhee. Envoy of the First Shore. Your wall sent a signal across the sea three days ago. A very large one. We came to see who sent it."
],
[
"a8_rhee",
"That beast was meant to stay on its chain. I apologise for your harbour. It hasn't eaten in a month. Your wall is very bright."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Behind him, a young man, maybe eighteen, thin as a fishing rod. His coat is too big. Around his neck is a weight too. A small, dull one. Tin."
],
[
"a8_lio",
"He says sorry. He really means it. He just says it like he's reading you a bill."
],
{
"L": "a8_rhee",
"R": "a8_lio"
},
[
"a8_rhee",
"Lio. Interpret only."
],
[
"a8_lio",
"Sorry, Envoy."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex has already arrived from nowhere, the way Wex does, holding a tray."
],
[
"wex",
"Welcome to the Saltgate! Roast chestnuts? Two for a copper. Three for a brass weight. That's a joke. Unless you want to."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee looks at the chestnuts. Then at Wex. Then he very seriously pays two coppers and takes two chestnuts and holds them in his gloved hand like they might be a test."
],
[
"a8_rhee",
"We are looking for a family. The name is Vey."
],
[
"nar",
"Every single person on the dock turns to look at {N}."
],
{
"choice": [
{
"t": "\"I'm a Vey. Where's my dad?\"",
"set": {
"a8_blunt": 1
},
"note": "You asked Rhee straight out about your dad.",
"steps": [
[
"me",
"I'm a Vey. Where's my dad?"
],
[
"a8_rhee",
"...Direct. He said you would be, if you were anything like your mother."
],
[
"a8_rhee",
"Aran Vey is alive. In Calder. In good health, for a lightless man."
],
[
"me",
"What's a lightless man?"
],
[
"a8_rhee",
"Not here. Not on a dock, with a man selling chestnuts at my elbow. We'll talk properly."
]
]
},
{
"t": "\"Why are you dragging a monster?\"",
"set": {
"a8_chain": 1
},
"note": "You asked Rhee about the beast on the chain first. He didn't like that.",
"steps": [
[
"me",
"Why are you dragging a monster on a chain?"
],
[
"a8_rhee",
"Because it pulls toward light. Always the brightest light. And we needed to find yours. It's a compass. A hungry one."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"He means it's cruel and it works. That's how most things work where we're from."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Lio."
],
[
"a8_rhee",
"...Aran Vey is alive. That's the other thing you wanted to ask. I could see it in your face."
]
]
},
{
"t": "Get Mom first.",
"set": {
"a8_mom": 1
},
"note": "You went to get Mom before you said a word. She came in her apron.",
"steps": [
[
"me",
"Wait here. Don't move. Don't say it to me. Say it to her."
],
[
"nar",
"{N} runs the whole way to Canal Street and back. Mom comes in her apron with flour up to her elbows. She doesn't run. She walks, very fast, the way she walks when Pia has done something."
],
{
"L": "maren",
"R": "a8_rhee"
},
[
"nar",
"She stops in front of the Envoy and looks at him for a long time."
],
[
"maren",
"Is he alive?"
],
[
"a8_rhee",
"He is. He talks about you. Too much, some people say."
],
[
"maren",
"He always did."
]
]
}
]
},
{
"bg": "docks"
},
{
"music": "story"
},
{
"L": "me",
"R": "teo"
},
{
"bg": "docks"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"When the Envoy goes up the steps to find Calloway, Lio stays behind on the dock. He's staring at everything. The lamp posts. The canal boats. A dog asleep on a coil of rope. Mrs Doyle hanging out washing on a balcony across the water."
],
[
"a8_lio",
"Where are your weights?"
],
[
"me",
"Our what?"
],
[
"a8_lio",
"Your weights. Round your necks. How do you know who to bow to? How do you know who goes first at the bread shop?"
],
[
"me",
"Whoever gets there first goes first."
],
[
"nar",
"Lio stares at him like he's just said the sea is made of soup."
],
[
"a8_lio",
"...That's mad. How does anyone know where they stand?"
],
[
"me",
"Mostly they don't. We used to have papers. Ranks. Letters on a card. We stopped. It's been about a year. It's still a bit of a mess, honestly."
],
[
"nar",
"Lio looks at the dog on the rope. Then at the old woman. Then at a boy on the canal bank, maybe ten, throwing stones at a bottle and missing every time. Nobody is bowing to anybody."
],
[
"a8_lio",
"A mess. Yeah. ...It looks nice, though. As messes go."
],
[
"nar",
"That afternoon, the grey ship sends its iron sailors ashore to buy bread. Thirty of them, in grey jackets with the sleeves cut off, each with a dull dark weight on a string around the neck. They walk in a line. They don't look at anyone. They pay in exact coins and wait to be told they can go."
],
[
"nar",
"Teo watches them from the harbour wall, chewing a heel of bread."
],
[
"teo",
"They walk like Measuring day. Every day."
],
[
"nar",
"An old woman at the back of the line stops when she passes {N}. She has a missing finger and a face like a walnut. She looks him up and down."
],
[
"crowd",
"Vey? They said Vey on the dock. You the singer's boy?"
],
[
"me",
"...The singer?"
],
[
"crowd",
"Ninth Chain. Sings to the iron, terrible voice, never stops. Got a boy and a girl on the other side, he says. Shows us with his hands how tall. Every year a bit taller. He guesses."
],
[
"nar",
"Then a brass officer barks something from the front of the line, and she ducks her head and hurries on, and doesn't look back."
],
[
"think",
"Every year a bit taller. He guesses."
],
[
"think",
"He's been guessing my height for fourteen years."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne comes running along the harbour wall with her notebook flapping."
],
[
"hanne",
"The beast. When it was hurt, it bled light. Into the canal mouth. Something's growing in it. Little things. Lots. They're heading up the canal toward the Row. Toward the laundries."
],
[
"me",
"Toward the warm."
],
[
"hanne",
"Toward the warm. Yes. Everything wants the warm this week."
],
{
"music": "battle"
},
{
"battle": {
"id": "c49b3",
"name": "Up the Canal",
"area": "sewer",
"tier": 27,
"mission": "clear",
"waves": [
[
[
"deepeel",
16
],
[
"slime",
14
]
],
[
[
"deepeel",
14
],
[
"bat",
14
]
],
[
[
"spider",
12
],
[
"deepeel",
14
]
]
],
"ally": "teo",
"tip": "The beast's light-blood is hatching things in the canal. Clear them before they reach the laundries!"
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
"That night, the laundry is very quiet. Mom irons. She irons the same shirt three times. {N} sits at the kitchen table and watches her do it."
],
[
"maren",
"Fourteen years. I told you he went out on a boat and didn't come back. That was true."
],
[
"maren",
"I told myself he drowned. That was easier. You can be sad about drowned. You can't be anything about 'somewhere else, alive, not coming home.'"
],
[
"me",
"He couldn't come home. Their law."
],
[
"maren",
"I know. I heard. I'm still angry. I'm allowed to be both."
],
[
"nar",
"{N} watches her look at the empty chair at the end of the table. Dad's chair. The one Pia stands on to reach the jam. Mom pulls it out. She doesn't sit in it. She just pulls it out, a little way, like you'd do for somebody who's about to come in."
],
[
"nar",
"She puts the iron down. Her hands are shaking. She looks at them like they belong to someone else."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia comes down the stairs in her nightdress, holding her blanket. She's been listening. She always listens."
],
[
"pia",
"Tell me more about Dad. Not the ears. I've had the ears all month. What's he LIKE?"
],
{
"choice": [
{
"t": "\"He was funny. He did voices.\"",
"note": "You told Pia Dad did voices. Mom laughed, which surprised everyone.",
"steps": [
[
"me",
"He did voices. For the laundry. The sheets had a voice. Posh. The socks were angry. Always angry."
],
[
"maren",
"...The socks were from up north. That was the joke. I never got it."
],
[
"nar",
"Mom laughs. Just once, short, surprised, like a hiccup. Then she covers her mouth. Pia stares at her like she's seen a ghost."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "\"I don't remember much either.\"",
"note": "You told Pia the truth: you don't remember much. She held your hand.",
"steps": [
[
"me",
"I don't remember much either, Pia. I was four. A coat. A smell like tar. Someone carrying me."
],
[
"pia",
"That's not much."
],
[
"me",
"No."
],
[
"nar",
"Pia comes and sits next to him and holds his hand. She doesn't say anything else. For Pia, that's a speech."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "\"Ask Mom. She knew him best.\"",
"note": "You let Mom answer. She talked about Dad for an hour. She hadn't done that in fourteen years.",
"steps": [
[
"me",
"Ask Mom. She knew him best."
],
[
"nar",
"Mom looks at {N}, startled. Then she sits down at the table. And she talks. About a tall, careful man who fixed things that weren't broken, just to check. Who sang badly on purpose. Who once rowed out three miles to look at a sunset because 'you can't see the whole thing from the dock.'"
],
[
"nar",
"She talks for an hour. Pia falls asleep halfway through with her head on the table. Mom keeps talking anyway. She needed to."
]
],
"add": {
"a8_family": 2
}
}
]
},
{
"gain": {
"gold": 1300,
"xp": 5000
}
},
[
"log",
"A ship from the First Shore. Grey sails, a brass weight painted on them. They dragged a glowing beast on a chain to find our wall."
],
[
"log",
"Envoy Kaspar Rhee and an interpreter called Lio are looking for the Vey family. Dad is alive, in a city called Calder. Mom ironed one shirt three times."
]
]
},
{
"id": "c50",
"act": 9,
"title": "Weights",
"req": 50,
"blurb": "Gold, brass, tin, iron. The First Shore Weighs people. Dad weighed iron.",
"steps": [
{
"title": "Weights"
},
{
"bg": "court"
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
"The Old Court. The long table, the bad chairs, the window that won't close. The council, again. This time the visitor sits at the far end, and Calloway has put out the good pens, the ones with the little brass caps."
],
[
"calloway",
"Envoy Rhee. You've come a long way, with a monster on a lead. We'd like to know why."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"On the First Shore, we don't Measure people. We find that crude. We Weigh them. Once a year, on the same day, everyone stands on the great scale in the Weighing House, and everyone gets a weight to wear."
],
[
"nar",
"He holds up the brass weight on his chain. At his elbow, Lio holds up his tin one, a little lower, like he's learned to."
],
[
"a8_rhee",
"Gold. Brass. Tin. Iron. Gold rules. Brass serves gold and is comfortable. Tin works and is tired."
],
[
"a8_rhee",
"And iron is lightless. No knack worth the name. Iron works the cliffs and the chains. Iron doesn't vote, or marry gold, or own a boat."
],
[
"think",
"E-minus. Projectile. Negligible."
],
[
"think",
"Same thing. Different metal. Heavier."
],
[
"a8_rhee",
"Fourteen years ago, a man rowed to our shore from yours, in a small boat, at night. Nobody invited him. Our law on this is very old and very simple. Whoever crosses the water uninvited, stays. Forever."
],
[
"a8_rhee",
"He was Weighed on the dock. Iron. He has worked the cliffs since. He is well. He is not free."
],
{
"if": "a8_mom",
"then": [
[
"nar",
"Mom is in the public seats, still in the same apron. She hasn't taken it off since yesterday. She grips the rail of the gallery until her knuckles go white."
]
],
"else": [
[
"nar",
"Mom is in the public seats. Nobody told her about the council. Someone always tells her anyway. She grips the rail of the gallery until her knuckles go white."
]
]
},
[
"a8_rhee",
"So. An offer. Your wall is full of new light. Two thousand old souls, from the drowned town, if the stories are right. We would like some of it. A tenth. Two hundred. For that, Aran Vey comes home."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"Those people weren't given to us, Envoy. They CHOSE to hold the wall. Every one of them. We read their names out loud in the drowned streets. They're not ours to sell."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Everything is someone's to sell, Deputy. That is how weights work."
],
{
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde Thray stands up in the front row. The room goes quiet the way it always does when she stands. Even the window stops rattling."
],
[
"isolde",
"Where she's from, nobody gets sold. Where you're from, Envoy, I'd like to know what YOU weigh."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Then let's find out. On the First Shore, when talks get stuck, we hold a Weighing. A fight. Your champion and mine. If yours wins, we talk as equals. If mine wins, we talk as we like."
],
[
"nar",
"Every head in the room turns to {N}. He didn't volunteer. He didn't have to. That's how it works now."
],
{
"bg": "market"
},
{
"music": "tense"
},
{
"L": "me",
"R": "wex"
},
[
"nar",
"On the way home, {N} cuts through the fish market. It's late. The stalls are closing. And in the middle of the market, there's a crowd in a ring, the kind of ring that means a fight."
],
[
"nar",
"In the middle, an iron sailor from the grey ship is on his knees. A young one, sixteen maybe. Three brass marines from the ship stand round him. One of them is holding a loaf of bread."
],
[
"wex",
"He bought it. I sold it to him. With money. Then they said iron doesn't eat before brass and took it. Then he asked for it back. Asked! Politely! That's when they started kicking."
],
[
"nar",
"The marine with the bread sees {N}. He smiles. It's not a nice smile."
],
[
"crowd",
"Champion. This is ship business. Iron knows the rules."
],
{
"choice": [
{
"t": "\"Give him his bread.\"",
"note": "You told the brass marines to give the iron boy his bread back. They didn't. Then they did.",
"steps": [
[
"me",
"Give him his bread."
],
[
"crowd",
"Or what? You'll Weigh us?"
],
[
"me",
"No. I'll Measure you. It's much worse. Ask anyone here."
],
[
"nar",
"The whole market laughs, because every single person in it was Measured once and hated it. The marines don't understand the joke. They understand being laughed at. They draw their short swords."
]
],
"add": {
"iron_trust": 1
}
},
{
"t": "Step between them and say nothing.",
"note": "You stepped in front of the iron boy without a word. The brass marines didn't like that at all.",
"steps": [
[
"nar",
"{N} walks into the ring and stands in front of the boy on his knees. He doesn't say anything. He just stands there, looking at the marines, the way Mom looks at a stain."
],
[
"nar",
"The iron boy stares at {N}'s back like it's the strangest thing he's ever seen. Maybe it is. Nobody has ever stood in front of him."
],
[
"nar",
"The marines draw their short swords."
]
],
"add": {
"iron_trust": 1
}
}
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c50b0",
"name": "Fish Market",
"area": "market",
"tier": 28,
"mission": "clear",
"waves": [
[
[
"goldguard",
12
],
[
"archer",
8
]
],
[
[
"goldguard",
14
],
[
"knight",
6
]
]
],
"ally": "wex",
"tip": "Brass marines from the grey ship, picking on an iron boy. Show them how the Saltgate does things."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "wex"
},
[
"nar",
"The marines leave without their swords, which Wex has already put a price on. The iron boy gets up slowly. He picks up the loaf of bread from the cobbles and brushes the dirt off it and holds it against his chest."
],
[
"nar",
"He doesn't say thank you. He doesn't seem to know how. He just nods at {N}, once, very deep, and runs back to the ship."
],
[
"wex",
"Bad for business, that. Fights. ...Good for the swords, though. Look at these. First Shore steel. I could get a fortune."
],
{
"bg": "arena"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_lio"
},
{
"bg": "pit"
},
{
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde finds {N} before he can go home. She doesn't ask. She just walks him to the old tannery pit and stands at the top with her stopwatch."
],
[
"isolde",
"One hour. Then you sleep. I've seen the big man on the dock. He moves like a cart going downhill. Slow to start. Impossible to stop. You won't beat him by being stronger."
],
[
"me",
"Then how?"
],
[
"isolde",
"By not being where he's going. Again. Go."
],
[
"nar",
"She makes him dodge rocks for an hour. Not fast ones. Big, slow ones, rolled down the side of the pit. He has to see where they'll be, not where they are. By the end he's covered in dust and his legs are shaking and he hasn't been hit for ten minutes."
],
[
"isolde",
"Eleven years undefeated means eleven years of people standing in front of him. Brave people. Stupid people. Don't be brave. Be somewhere else."
],
[
"me",
"That's your whole advice?"
],
[
"isolde",
"That's my whole advice. I clocked it. It took four seconds to say. Very efficient."
],
[
"nar",
"The duel is set for noon tomorrow, in the arena behind the Old Court. Nobody's used it since the Pit closed. By that evening, Wex has already printed tickets."
],
[
"nar",
"{N} finds Lio sitting on the empty arena benches at sunset, eating Wex's chestnuts out of a paper cone."
],
[
"a8_lio",
"You want to know about Ossery. Everyone always wants to know about Ossery."
],
[
"a8_lio",
"Thane Ossery. The Counterweight. He's been the Weighing House champion for eleven years. Never lost. Not once. He doesn't hate you. He doesn't anything. He just... wins. Like weather."
],
[
"me",
"Why are you telling me?"
],
[
"a8_lio",
"Because my weight is tin. And tin has never once in its whole life seen anybody beat brass. I'd like to. Just once. Before I die."
],
[
"a8_lio",
"He trains down by the ship at dawn. If you wanted to look. I'm not saying you should. I'm an interpreter. I only interpret."
],
{
"choice": [
{
"t": "Watch Ossery train at dawn.",
"note": "You watched Ossery train. He's slow to start. He hits like a door. He saw you watching.",
"steps": [
{
"bg": "docks"
},
[
"nar",
"Dawn. Fog on the water. On the dock beside the grey ship, a huge bald man is swinging a club made of iron and brass, slowly, over and over. Each swing makes a sound like a door slamming in a big empty house."
],
[
"nar",
"He's slow to start. Every time, there's a half-second where he plants his feet. Then the swing comes and nothing can stop it."
],
[
"think",
"Don't stand in front of the door. Stand where the door isn't."
],
[
"nar",
"Ossery stops. He doesn't turn around. He just says, to the fog:"
],
[
"a8_ossery",
"Good morning, champion. It's polite to say hello."
],
[
"me",
"...Hello."
],
[
"a8_ossery",
"Hello. See you at noon."
]
],
"set": {
"a8_scouted": 1
}
},
{
"t": "Sleep. You'll need it.",
"note": "You slept properly before the Weighing. Mom made porridge. You felt ready.",
"steps": [
{
"bg": "room"
},
[
"nar",
"{N} goes home and sleeps nine hours, which he hasn't done since he was eleven. In the morning, Mom makes porridge with too much sugar in it, like on his birthday. She doesn't say good luck. She says 'Eat.'"
],
[
"think",
"That's good luck, in Mom."
]
],
"set": {
"a8_rested": 1
}
},
{
"t": "Ask Lio about Calder instead.",
"note": "You spent the night asking Lio about Calder and your dad. He talked until the lamps went out.",
"steps": [
[
"nar",
"{N} sits down on the bench next to Lio and takes a chestnut."
],
[
"me",
"Forget Ossery. Tell me about my dad."
],
[
"nar",
"Lio looks surprised. Then pleased. Then careful."
],
[
"a8_lio",
"He works the Ninth Chain, on the cliffs. Iron work. Very dangerous. He's good at it. He fixes things on the chain that aren't broken. Just to check."
],
[
"me",
"Mom said he did that."
],
[
"a8_lio",
"He sings to the chain. Badly. On purpose. The others hate it. They'd hate it more if he stopped."
],
[
"nar",
"They talk until the arena lamps go out. When {N} goes home, he doesn't sleep much. He doesn't mind."
]
],
"set": {
"a8_asked_calder": 1
},
"add": {
"lio_trust": 1
}
}
]
},
{
"bg": "arena"
},
{
"music": "battle"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Noon. Every seat is full. Bran has a stall selling odds. Wex is selling roasted nuts and little brass weights made of painted wood. Pia has bought three."
],
[
"nar",
"Thane Ossery walks out onto the sand. Up close, he's even bigger. He bows to {N}, all the way down, slowly, like a tree bending."
],
[
"a8_ossery",
"No hard feelings. There never are. Begin when you like."
],
{
"if": "a8_scouted",
"then": [
[
"think",
"Slow to start. Plants his feet. Don't be where the door is."
]
],
"else": [
{
"if": "a8_rested",
"then": [
[
"think",
"Fresh. Clear. I slept like a stone. Let's go."
]
],
"else": [
[
"think",
"I barely slept. Doesn't matter. Dad sings to chains. I can do this."
]
]
}
]
},
{
"battle": {
"id": "c50b1",
"name": "The Weighing",
"area": "arena",
"tier": 28,
"mission": "duel",
"boss": "a8_ossery_b",
"tip": "Thane Ossery, the Counterweight. Slow to start, hits like a door. Don't stand in front of the door!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Thane Ossery goes down. The whole arena goes quiet. Even Wex.",
"shake"
],
[
"nar",
"He lies on the sand on his back, looking up at the sky. He doesn't look angry. He looks surprised. Like someone who found a step on the stairs that wasn't there."
],
[
"nar",
"Then he laughs. A big, warm, rolling laugh that fills the whole arena. He gets up, slowly, and dusts off his knees."
],
[
"a8_ossery",
"Eleven years. Eleven years, and I'd forgotten what this felt like. Thank you."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee stands up in the front row. His face doesn't move. But his hands, holding the two chestnuts from yesterday, squeeze very tight."
],
[
"a8_rhee",
"...Equals, then."
],
[
"a8_rhee",
"On the First Shore, they'd Weigh you gold for that, Mr Vey. You'd never work a day in your life. You'd never be ALLOWED to."
],
{
"choice": [
{
"t": "\"Then I'm glad I'm not on the First Shore.\"",
"set": {
"a8_proud": 1
},
"note": "You told Rhee you were glad you're not from his shore.",
"steps": [
[
"me",
"Then I'm glad I'm not on the First Shore."
],
[
"a8_rhee",
"So am I, Mr Vey. For now."
]
]
},
{
"t": "\"What would my dad weigh now?\"",
"set": {
"a8_dadweigh": 1
},
"note": "You asked what your dad would weigh. Rhee said: still iron.",
"steps": [
[
"me",
"What would my dad weigh, if you Weighed him today?"
],
[
"a8_rhee",
"Iron. The same. Weighing is every year, but nobody ever weighs different. That's the point of it."
],
[
"think",
"Here, nobody's a fraud for growing. There, nobody's allowed to grow."
]
]
},
{
"t": "Help Ossery up.",
"set": {
"a8_ossery": 1
},
"note": "You helped Thane Ossery up. He remembered it.",
"steps": [
[
"nar",
"{N} walks over and holds out his hand. Ossery is already standing. He looks at the hand anyway, like it's a strange coin from a country he's never heard of."
],
[
"nar",
"Then he takes it, and shakes it once, very gently, like he's afraid it'll break."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"On the First Shore, brass doesn't help iron up. Or the other way round. You just made a whole ship full of people very, very confused."
]
]
}
]
},
{
"L": "me",
"R": "a8_lio"
},
{
"bg": "arena"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"In the tunnel under the seats, Ossery is sitting on a bench with ice on his shoulder. He waves {N} over with his good arm."
],
[
"a8_ossery",
"Can I tell you something, champion? When I was twelve, I was brass, and I fought an iron boy in a training yard. He was quicker than me. Much quicker. He beat me. Fair."
],
[
"a8_ossery",
"They Weighed us both again, after, because it was so strange. He was still iron. I was still brass. They gave me the medal. They said it was an accident. That iron can't beat brass, so it didn't really happen."
],
[
"me",
"What happened to him?"
],
[
"a8_ossery",
"Cliffs. Fourth Chain. I don't know his name. I never asked. I've been winning for eleven years, and every time, I think, I hope this one isn't iron. Today you weren't anything. It was the best fight of my life."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"On the way out, Lio catches up with {N} in the tunnel under the seats. He's grinning so wide it looks like it hurts."
],
[
"a8_lio",
"Tin saw brass lose. Tin is going to remember this for the rest of its life."
],
{
"add": {
"lio_trust": 1
}
},
{
"gain": {
"gold": 1340,
"xp": 5100
}
},
[
"log",
"The First Shore Weighs people: gold, brass, tin, iron. Iron is lightless and works the cliffs. Dad weighed iron. Their law: cross uninvited, stay forever."
],
[
"log",
"Rhee wants a tenth of the Saltmere light in our wall, in exchange for Dad. I beat Thane Ossery, who never lost in eleven years. He laughed. Now we talk as equals."
]
]
},
{
"id": "c51",
"act": 9,
"title": "Lio",
"req": 50,
"blurb": "A drawing of a boy asleep on the Tuesday sheets. And a machine in the ship's hold called the Taker.",
"steps": [
{
"title": "Lio"
},
{
"bg": "room"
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
"Lio comes to Canal Street the next morning with a paper bag of strange sweets from the ship. They're grey, and they taste like salt and honey. Pia eats four and decides he's her friend."
],
[
"pia",
"Do they have laundries on the First Shore?"
],
{
"L": "pia",
"R": "a8_lio"
},
[
"a8_lio",
"Iron does the laundry. Tin folds it. Brass wears it. Gold doesn't know laundry exists. Gold thinks clothes are just clean."
],
[
"pia",
"That's stupid."
],
[
"a8_lio",
"Yes. Don't tell anyone I said yes. I'll get a worse weight."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"He takes a folded paper out of his coat. He holds it out to {N}, not to Mom. Then he stops, and looks at Mom first, like he's asking. Mom nods."
],
[
"nar",
"It's a pencil drawing. A little boy, about four, fast asleep on a pile of washing. Careful lines. Every fold of every sheet. Someone spent a long time on it. In the corner, in small neat letters: 'Mine. Left behind. A.V.'"
],
{
"L": "me",
"R": "maren"
},
[
"maren",
"That's you. On the Tuesday sheets. He drew it the week before he went. I thought he'd lost it."
],
[
"a8_lio",
"He didn't lose it. He's had it in his shirt for fourteen years. It's been rained on a lot. He gave it to me to bring. In case."
],
[
"me",
"In case what?"
],
[
"a8_lio",
"In case you were real. He wasn't sure anymore. Iron gets like that, on the cliffs. You stop being sure about things you can't see."
],
[
"nar",
"Mom doesn't cry. She folds the drawing back along its old lines, very carefully, the way she folds good linen, and holds it out to Lio."
],
[
"maren",
"Keep it safe for him. He'll want it back. Tell him we're real."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Then Lio does a thing he hasn't done before. He closes the kitchen door. And he talks quietly, fast, like he's been holding it in."
],
[
"a8_lio",
"I'll tell you something the Envoy won't. Our wall is failing too. Like yours was, before Saltmere. The Weighing House says it's fine. Every week, in the paper. 'All is well.' It isn't. The iron on the cliffs can feel it. The chains are cold."
],
[
"a8_lio",
"And the ship didn't come to talk. Not just to talk. The hold is full of chain. And there's a machine down there. They call it the Taker."
],
[
"me",
"What does it take?"
],
[
"a8_lio",
"Light. From anything. From anyone. Like your old lamps, the Measuring ones, but it doesn't ask and it doesn't even pretend to measure. It just pulls."
],
{
"bg": "docks"
},
{
"music": "tense"
},
{
"L": "me",
"R": "hanne"
},
{
"bg": "room"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"They plan it in the laundry, around the kitchen table, with Hanne's drawing of the ship weighed down at the corners with Mom's mugs. Teo volunteers first. He doesn't say anything. He just puts his hand on the drawing, flat, on the hold."
],
[
"teo",
"If there's a machine that takes light, I want to see it. My nan's light went somewhere. Everybody's did. I want to see one of the places it goes."
],
[
"marrow",
"That's a terrible reason to climb onto an enemy ship."
],
[
"teo",
"It's the only one I've got."
],
[
"marrow",
"...Fine. It's a good terrible reason. I'll stay on the steps with a rope and a loud voice. If anything goes wrong, I'll shout. I'm very good at shouting."
],
[
"nar",
"That night, a rowing boat slides out from the Saltgate steps with its oars wrapped in rags. {N}, Teo and Lio. Hanne stays on the dock with her notebook, counting the guards on deck by their lanterns."
],
[
"hanne",
"Nine. Nine guards. ...Eleven. No. Nine. Two of them were the same one walking back. Nine."
],
[
"nar",
"They tie up under the anchor chain and climb it, hand over hand. Lio goes up like a cat. He knows every loose board and every loud one. He grew up on ships like this. Iron kids do."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"At the top, they crouch in the shadow of the rail. Two ways down to the hold. Lio points with his chin."
],
[
"a8_lio",
"Galley stairs. Hot, smelly, nobody watches, but the cook sleeps there and he snores like a saw. Or the cargo hatch. Straight down. Fast. Right past the night watch."
],
{
"choice": [
{
"t": "Galley stairs. Slow and quiet.",
"note": "You crept down through the galley past the sleeping cook. Something else was awake down there.",
"steps": [
{
"bg": "room"
},
[
"nar",
"The galley is hot and dark and smells of fish soup. The cook sleeps on a sack of onions, snoring. They step over him one at a time. Teo holds his breath the whole way, which is how Teo shows fear."
],
[
"nar",
"Halfway down the stairs, something moves in the dark below. Not a guard. Too low. Too many legs. The ship keeps more than one animal."
],
{
"music": "battle"
},
{
"battle": {
"id": "c51b1a",
"name": "The Galley Stairs",
"area": "mine",
"tier": 28,
"mission": "clear",
"waves": [
[
[
"spider",
22
],
[
"bat",
14
]
],
[
[
"spider",
18
],
[
"slime",
16
]
],
[
[
"golem",
4
],
[
"spider",
14
]
]
],
"ally": "teo",
"tip": "Things that live in the bilge. Clear them quietly, before the cook wakes up!"
}
}
],
"set": {
"a8_quiet": 1
}
},
{
"t": "Cargo hatch. Fast.",
"note": "You went straight down the cargo hatch. The night watch saw you. You ran.",
"steps": [
[
"nar",
"They drop through the cargo hatch one at a time. Lio first. Then Teo, who lands like a sack of potatoes. The whole ship hears it."
],
[
"nar",
"A bell rings on deck. Then another. Lanterns swing. Boots.",
"shake"
],
[
"a8_lio",
"Okay! New plan! Down! Fast! Faster than that!"
],
{
"music": "battle"
},
{
"battle": {
"id": "c51b1b",
"name": "Below Deck",
"area": "mine",
"tier": 28,
"mission": "escape",
"waves": [
[
[
"goldguard",
12
],
[
"archer",
12
]
],
[
[
"taker",
3
],
[
"goldguard",
12
]
],
[
[
"chainbound",
10
],
[
"archer",
12
]
]
],
"ally": "teo",
"time": 60,
"tip": "The night watch is coming down after you. Fight through the hold to the Taker before they catch you!"
}
}
],
"set": {
"a8_loud": 1
}
}
]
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
"At the foot of the last ladder, a guard steps out of the dark. Iron weight. Young. His bread is in his pocket. {N} knows him. The boy from the fish market. The one on his knees."
],
[
"nar",
"They look at each other. The boy's hand is on the bell rope. One pull, and the whole ship wakes up."
],
[
"nar",
"He doesn't pull it. He looks at {N} for a long time. Then he takes his hand off the rope, turns around, and walks away down the dark passage, slowly, whistling, like a man who has seen nothing at all."
],
[
"a8_lio",
"...That's Tam. From the market. He's never done anything wrong in his whole life. He just did."
],
[
"teo",
"Will he be in trouble?"
],
[
"a8_lio",
"Only if anyone finds out. On a ship, everyone finds out. ...But iron keeps iron's secrets. Usually. We'll see."
],
[
"think",
"Somebody stood in front of him once. Now he's standing aside for us. That's how it spreads."
],
[
"nar",
"At the very bottom of the hold, in the dark, is the Taker."
],
[
"nar",
"It's a brass cage, tall as a room, with a lamp at the heart of it. Chains run out from the cage in every direction, through holes in the hull, out into the sea. The lamp isn't lit. It's waiting."
],
[
"nar",
"Something in the cage is alive. Something big, made of iron and brass plates, curled up around the lamp like a guard dog in front of a fire. It opens one eye. The eye is a dull grey light."
],
{
"music": "boss"
},
{
"battle": {
"id": "c51b2",
"name": "The Ballast",
"area": "mine",
"tier": 28,
"mission": "boss",
"waves": [
[
[
"spider",
14
],
[
"golem",
3
]
]
],
"ally": "teo",
"boss": "a8_ballast",
"tip": "Boss! The Taker's guard. Iron and brass, and something alive inside."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"The guard falls in a heap of iron plates with a noise like a whole kitchen dropping. Inside the plates, where a heart should be, there's a lump of dull grey light. Like a coal that went out but is still a little bit warm."
],
[
"nar",
"Lio kneels next to it. He doesn't touch it."
],
[
"a8_lio",
"That was a person once. Iron. When iron gets too old for the cliffs, the Weighing House takes their light and puts it into machines. It's what we're for. All of us. In the end."
],
[
"think",
"Iron. Like Dad."
],
[
"think",
"That could be Dad, in twenty years. In a cage. Guarding a lamp."
],
{
"L": "me",
"R": "teo"
},
[
"teo",
"Boots. On deck. Lots."
],
{
"choice": [
{
"t": "Break the Taker. Now.",
"set": {
"a8_broke": 1
},
"note": "You broke the Taker in the ship's hold. Loud.",
"steps": [
[
"nar",
"{N} puts a lance straight through the brass heart of the cage. The lamp inside cracks like an egg. All the chains go slack at once, with a sound like a huge sigh, all through the ship."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"That was loud. That was really, really, really loud. RUN."
]
]
},
{
"t": "Leave it. Tell the council first.",
"set": {
"a8_told": 1
},
"note": "You left the Taker alone and went to tell the council. Proof first.",
"steps": [
[
"me",
"If we break it, they'll say we attacked them. They'll say we started it. The council needs to see it with their own eyes."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"If you don't break it, they'll use it."
],
[
"me",
"Then we'll be ready when they do."
],
[
"nar",
"Lio looks at {N} like he's very young. Then they go, back up into the dark."
]
]
},
{
"t": "Ask Lio. It's his ship.",
"set": {
"a8_liochose": 1
},
"note": "You let Lio decide about the Taker. He jammed it with his own tin weight.",
"steps": [
[
"me",
"It's your people. Your ship. Your call."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio stares at the cage for a long time. Then he takes the tin weight off his neck, the one he's worn since he was six, and jams it into the gears of the cage, hard, with both hands. Something grinds. Something stops."
],
[
"a8_lio",
"That's my weight. They'll know it was me. Good. I want them to know."
],
{
"add": {
"lio_trust": 2
}
}
]
}
]
},
{
"bg": "docks"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"They row back in the dark, fast, with the oars unwrapped now because it doesn't matter. Hanne is waiting on the steps with her notebook open."
],
[
"hanne",
"Nine guards went in after you. Seven came out. I don't want to know. I'm writing seven."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"They sit on the Saltgate steps with their feet in the cold water, because nobody can sleep. Teo has gone to find food. Teo always goes to find food after a fight. It's how he says 'I was scared.'"
],
[
"me",
"How old were you? When they Weighed you."
],
[
"a8_lio",
"Six. Everyone's six. You stand on the big scale in the Weighing House, in front of everybody, in your best clothes. My mum made me a shirt. White. It had a little blue boat on the pocket."
],
[
"a8_lio",
"The arm went up a bit. Not much. Tin. The man in the gold robe said 'Tin' and gave me the weight and that was it. The next kid was already walking up."
],
[
"me",
"That's how it was for me. Except I was fourteen. And the man said 'Negligible.'"
],
[
"a8_lio",
"What does that mean?"
],
[
"me",
"It means 'so small it doesn't count.'"
],
[
"nar",
"Lio thinks about that for a long time, watching the black water."
],
[
"a8_lio",
"We don't have that word. We have 'iron.' It means the same thing, but it's heavier. So you can't forget you're wearing it."
],
[
"a8_lio",
"My mum was iron. She died on the Fourth Chain when I was nine. They gave her light to a machine. Maybe that one. Maybe the one in the cage. I don't know. They don't tell you."
],
[
"nar",
"{N} doesn't say sorry. Sorry is too small. He just sits there, next to Lio, with his feet in the cold water, until the sun comes up grey over Saltmere."
],
{
"add": {
"lio_trust": 1
}
},
{
"gain": {
"gold": 1380,
"xp": 5200
}
},
[
"log",
"Lio brought Dad's drawing of me asleep on the Tuesday sheets. 'Mine. Left behind.' Dad wasn't sure we were real anymore. Their wall is failing too."
],
[
"log",
"Snuck into the grey ship. The hold has a machine called the Taker. It pulls light from anyone. Its guard had an old iron person's light inside it."
]
]
},
{
"id": "c52",
"act": 9,
"title": "Ballast",
"req": 50,
"blurb": "Talk or take. Rhee wants to talk. Someone on his ship doesn't.",
"steps": [
{
"title": "Ballast"
},
{
"bg": "wall"
},
{
"music": "story"
},
{
"if": "a8_told",
"then": [
{
"L": "me",
"R": "calloway"
},
[
"nar",
"At dawn, the council sees the hold. Calloway walks through it slowly in her mended cardigan, past the cage, past the heap of iron plates. She doesn't say a word."
],
[
"nar",
"When she climbs back up into the daylight, her face is the scariest thing on the ship."
],
[
"calloway",
"Bring me the Envoy. Not to the Court. To the wall. I want him to see what he was going to take."
]
],
"else": [
{
"L": "me",
"R": "hanne"
},
[
"nar",
"By morning, the whole harbour knows someone broke into the grey ship in the night. Fishermen talk. Wex talks more. By nine o'clock there are four different stories and one of them has a dragon in it."
],
[
"nar",
"Rhee comes ashore alone, without Lio, and walks straight up the steps of the Saltgate to where {N} is standing."
]
]
},
{
"L": "me",
"R": "a8_rhee"
},
{
"bg": "wall"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin is on the wall before {N}. He hasn't slept again. He's watching the grey ship through his telescope, and every few seconds he lowers it and rubs his eyes and lifts it again."
],
[
"corin",
"They're counting their chains. Over and over. Somebody on that deck is very nervous. I know what nervous looks like through a telescope. It looks like me."
],
[
"me",
"Is the Envoy coming?"
],
[
"corin",
"He's in a rowing boat on his own. No Lio. No guards. Rowing himself. Badly."
],
[
"nar",
"They watch him come. The Envoy of the First Shore, brass weight bouncing on his chest, rowing in circles for the first fifty yards before he gets the hang of it. A fishing boat goes past and the fisherman shouts advice. Rhee doesn't look up. But he takes the advice."
],
[
"corin",
"I almost like him. Don't tell anyone."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"So. Now you know what the hold is for."
],
[
"me",
"You came to take it. Whatever we said in the Court. Whatever I did in the arena."
],
[
"a8_rhee",
"I came with a choice. Talk, or take. I prefer talk. Truly. I'm good at it. Taking is ugly."
],
[
"a8_rhee",
"I have three children in Calder, Mr Vey. Two girls and a boy. Our wall has six weeks. Maybe eight. The Weighing House prints 'All is well' every Monday, and every Monday the chains are colder."
],
[
"a8_rhee",
"If you were me, with a ship full of chain, and your children behind a wall that's going grey, what would you bring?"
],
[
"think",
"He's Grell. He's Senn. He's every scared parent with a plan."
],
[
"think",
"And he's not wrong. I'd bring the chain. I'd hate myself, and I'd bring it."
],
{
"choice": [
{
"t": "\"I'd bring the chain too.\"",
"note": "You told Rhee the truth: you'd have brought the chain too. He didn't expect that.",
"steps": [
[
"me",
"I'd bring the chain too."
],
[
"nar",
"Rhee blinks. Twice. It's the first time {N} has seen his face do anything he didn't tell it to."
],
[
"a8_rhee",
"...Nobody has ever said that to me. They usually shout."
],
[
"me",
"I'd bring it. I just wouldn't use it."
]
],
"add": {
"rhee_trust": 2
}
},
{
"t": "\"Then you're no different from the lamps.\"",
"note": "You told Rhee he was no different from the old Measuring lamps. It landed hard.",
"steps": [
[
"me",
"Then you're no different from the lamps that were under our city. They took a bit of everyone too. For a good reason. For the wall. It was still wrong."
],
[
"a8_rhee",
"...Your lamps kept your city alive for two hundred years."
],
[
"me",
"And then they nearly killed it. Ask Hanne. She's got a book."
]
],
"add": {
"rhee_trust": 1
}
},
{
"t": "Say nothing. Let him sit with it.",
"note": "You said nothing. Rhee filled the silence himself.",
"steps": [
[
"nar",
"{N} doesn't answer. He just looks out to sea. Rhee waits. Then waits longer. Envoys are not used to silence. It's like a cold bath."
],
[
"a8_rhee",
"...My youngest is called Mira. She's six. She weighs tin. She cried for a week. I told her tin is fine. I've been lying to her for a year."
]
],
"add": {
"rhee_trust": 1
}
}
]
},
{
"music": "tense"
},
[
"nar",
"For a while, neither of them says anything. They sit side by side on the cold stone of the Saltgate, the Envoy and the laundry boy, looking at the same grey ship from the same side of the wall."
],
[
"a8_rhee",
"Your Mr Mosse showed me the stone yesterday. Where the old man fixed the lamp. He made me put my hand on it. It's warm. It's like putting your hand on a sleeping animal."
],
[
"a8_rhee",
"Our wall is cold, Mr Vey. It has been cold my whole life. We feed it and feed it and it's never warm. I didn't know a wall could feel like that. I didn't know that was allowed."
],
[
"nar",
"Then, out in the harbour, the grey ship's chains start to move. All at once. Rising up out of the water, dripping, swinging, pointing at the Saltgate like long black fingers."
],
[
"a8_rhee",
"No. No, I didn't order that. I'm standing right here."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"The first mate. Corvo. Iron weight. He's been standing at the rail for three days looking at our wall. Like a man looking at bread through a bakery window."
],
{
"if": "a8_broke",
"then": [
[
"hanne",
"You broke the big Taker. He's using the spare. Smaller. Still enough."
]
],
"else": [
{
"if": "a8_liochose",
"then": [
[
"hanne",
"Lio's tin weight jammed the big one. Corvo's pulled it out. It's lying on the deck. I can see it from here."
]
],
"else": [
[
"hanne",
"It's the Taker. The one we left. Someone's running it."
]
]
}
]
},
[
"nar",
"The chains hit the wall. They don't break it. They BITE it, like teeth. And the Saltmere lights inside the old stones start to scream.",
"shake"
],
{
"music": "battle"
},
{
"battle": {
"id": "c52b1",
"name": "The Chains Bite",
"area": "wall",
"tier": 29,
"mission": "hold",
"waves": [
[
[
"chainbound",
14
],
[
"archer",
10
]
],
[
[
"taker",
4
],
[
"chainbound",
12
]
],
[
[
"deepeel",
12
],
[
"chainbound",
12
]
]
],
"ally": "a8_rhee",
"time": 65,
"tip": "The chains are biting the wall and pulling out the Saltmere lights. Hold the wall with Rhee!"
}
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
"One gold light gets pulled half out of the stone. It's small. Stubborn. It hangs on to the edge of the wall like a kid hanging on to a fence."
],
[
"nar",
"{N} knows it. He saw it come out of a laundry yard in a drowned town, three days ago. He read its name out loud."
],
[
"think",
"Hester Vey. Laundress. Canal Street. My family."
],
[
"think",
"Nobody pulls my family out of anything."
],
[
"nar",
"{N} puts both hands flat on the wall, either side of the little light. He doesn't take. He gives. A pinch. Then more. Then a whole spark, the way Pia did at the Giving Table, too much, too fast."
],
[
"nar",
"The light stops slipping. It sinks back into the black stone like someone pulling a blanket up to their chin. Warm. Home. It stays."
],
[
"nar",
"Down on the deck of the grey ship, a man in a black coat is turning the big wheel of the Taker with both hands. He looks up. He sees {N} coming down the harbour steps. He doesn't run. He picks up two long knives."
],
{
"music": "boss"
},
{
"battle": {
"id": "c52b2",
"name": "Mate Corvo",
"area": "docks",
"tier": 29,
"mission": "duel",
"boss": "a8_corvo_b",
"tip": "Mate Corvo, iron weight. He has nothing to lose, and he fights like it. Watch for the knives!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_corvo"
},
[
"nar",
"Corvo goes down on the wet deck. The chains go limp and slide back into the sea, one by one, like snakes going home. In the wall, Hester Vey slips back into the stone with the others, like someone getting back into a warm bed."
],
[
"nar",
"At the rail of the grey ship, a line of iron sailors has gathered to watch. Nobody cheers. Nobody helps Corvo up, either. They just look at him, then at {N}, with faces that don't give anything away. Tam is at the end of the line. When {N} looks at him, he looks at the deck."
],
[
"nar",
"Corvo lies on his back and laughs. It's not a happy laugh. It's the laugh of someone who knew how it would end."
],
[
"a8_corvo",
"Iron gets nothing. Ever. You know that? Not a boat. Not a wife. Not a name on a door. I just wanted something. Once. Something warm."
],
[
"me",
"You wanted two hundred people who chose to stay here."
],
[
"a8_corvo",
"They're dead, boy. They don't want anything."
],
[
"me",
"They want to hold the wall. They told me."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"I'll take him home. To the Weighing House. They'll be hard on him."
],
[
"me",
"He's iron. He was trying to get his kids something too, probably."
],
[
"a8_rhee",
"He doesn't have children. He has nothing. That's what iron MEANS, Mr Vey."
],
{
"choice": [
{
"t": "\"Then change what iron means.\"",
"set": {
"a8_change": 1
},
"note": "You told Rhee to change what iron means. He wrote it down.",
"steps": [
[
"me",
"Then change what iron means."
],
[
"a8_rhee",
"That's not a thing an envoy can do."
],
[
"me",
"We changed what E-minus means. Here. It took two years and a lot of people shouting. Start."
],
[
"nar",
"Rhee looks at him for a long time. Then he does something nobody has ever seen him do. He takes a little black book out of his coat, and a pencil, and writes it down."
],
{
"add": {
"rhee_trust": 1
}
}
]
},
{
"t": "\"Leave Corvo here. We'll deal with him.\"",
"set": {
"a8_keepcorvo": 1
},
"note": "You asked to keep Corvo here. Rhee agreed. The Watch got a new prisoner.",
"steps": [
[
"me",
"Leave him here. Our wall, our law."
],
[
"a8_rhee",
"...Fine. You'll find him easier to talk to without a Weighing House behind him. Most people are."
],
[
"nar",
"Varga's Watch takes Corvo up the harbour steps in irons. He goes quietly. At the top, he looks back at the wall for a long time."
]
]
}
]
},
{
"bg": "docks"
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"That evening, Lio comes ashore with a bruise on his cheek and his coat buttoned wrong. He sits on the bottom harbour step and doesn't say anything for a while."
],
{
"if": "a8_liochose",
"then": [
[
"a8_lio",
"They found my weight in the Taker. The officers. They know it was me."
],
[
"a8_lio",
"The Envoy said it was an accident. That I must have dropped it. In front of all of them. He lied for me. Kaspar Rhee. Brass. Lied for tin."
],
[
"me",
"Why?"
],
[
"a8_lio",
"I don't know. I don't think he knows. He looked surprised at himself after. Like he'd sneezed."
]
],
"else": [
[
"a8_lio",
"The officers think I helped you. In the hold. They can't prove it. They don't have to. Tin doesn't need proof against it."
],
[
"a8_lio",
"The Envoy stopped them. He said he needs his interpreter. He said it like he was talking about a pen. I don't care. It worked."
]
]
},
[
"a8_lio",
"The bruise is from the bosun. He's iron. He hit me because I made things worse for iron. He's right. I did. I'd do it again."
],
{
"choice": [
{
"t": "\"Come and eat at ours.\"",
"note": "You brought Lio home for dinner. Mom fed him until he couldn't move.",
"steps": [
[
"me",
"Come and eat at ours. Mom's making fish pie. She makes too much when she's angry."
],
{
"bg": "room"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"Mom takes one look at the bruise and sits Lio down and puts a cold cloth on it and a plate in front of him and doesn't ask any questions. Lio eats three helpings. He eats like someone who's never been allowed seconds."
],
[
"maren",
"When you go back, you tell Aran Vey his son ate with you. Tell him the pie was good."
],
[
"a8_lio",
"It was REALLY good."
],
[
"maren",
"Then tell him that."
]
],
"add": {
"lio_trust": 1
}
},
{
"t": "Ask about the bosun.",
"note": "You asked Lio about the bosun who hit him. He said the bosun was the bravest man on the ship.",
"steps": [
[
"me",
"The bosun. Does he hate tin?"
],
[
"a8_lio",
"No. He's scared. Every time something goes wrong, they cut iron's bread. Not tin's. Not brass's. He's got a daughter on board. Four kids, you saw them. One's his."
],
[
"a8_lio",
"He's the bravest man on that ship. He holds the whole crew together with his bare hands. He just hit the wrong person tonight. Happens."
],
[
"think",
"Everybody over there is scared of the weight above them. All the way to the top."
],
[
"think",
"Who's at the top? Who's scared of nobody?"
]
],
"set": {
"a8_bosun": 1
}
}
]
},
{
"bg": "wall"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"Late that night, Mom comes up onto the Saltgate in her coat and slippers. She's never been up on the wall at night. Hanne told her where Hester's light sits. Third tower, a hand's width above the old founding stone."
],
[
"nar",
"She puts her hand on the stone. It's warm there. Warmer than anywhere else on the wall."
],
[
"maren",
"Somebody tried to take her. Again. Two hundred years later. The same family has to keep fighting the same fight."
],
[
"me",
"We won."
],
[
"maren",
"This time. I'm learning that's all you ever get, love. This time."
],
[
"nar",
"She stays there a long while with her hand on the stone. When she takes it away, there's a faint gold print of her fingers left behind, that fades very slowly, like breath on a window."
],
[
"maren",
"Goodnight, Hester. Don't let them push you around. We never do."
],
{
"gain": {
"gold": 1420,
"xp": 5300
}
},
[
"log",
"Rhee came with a choice: talk or take. Their wall has six to eight weeks. He has three kids. His youngest weighs tin."
],
[
"log",
"Mate Corvo, iron, ran the Taker on his own. The chains bit the wall. Hester Vey nearly got pulled out. Beat Corvo. 'Iron gets nothing. Ever.'"
]
]
},
{
"id": "c53",
"act": 9,
"title": "The Crossing Law",
"req": 50,
"blurb": "Uninvited stays. Invited can ask. The last night ashore, and everyone comes to the laundry door.",
"steps": [
{
"title": "The Crossing Law"
},
{
"bg": "office"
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
"Calloway's office, which is really a cupboard with a window. Rhee, Lio, Penhallow, Varga, {N}. And Mom, because nobody was going to be brave enough to tell her she couldn't come."
],
[
"a8_rhee",
"Our law only bends one way. Whoever crosses the water UNINVITED, stays. That's Aran. But someone who crosses INVITED, and asks the Magistra in person, in the Weighing House, can ask for another person back."
],
{
"L": "me",
"R": "varga"
},
[
"varga",
"And you're inviting him."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"I'm inviting the boy who beat Thane Ossery. The Magistra will want to see him. Everyone in Calder will. It hasn't happened in eleven years."
],
{
"L": "me",
"R": "varga"
},
[
"varga",
"She'll want to Weigh him."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Yes."
],
{
"L": "me",
"R": "varga"
},
[
"nar",
"Varga holds out her bare hand. After a second, Rhee puts his letter of invitation into it. Varga's eyes close. She stands very still. Everyone in the room holds their breath, because Varga reading paper is like watching someone listen at a door."
],
[
"nar",
"When she opens her eyes, she looks tired."
],
[
"varga",
"It's honest. He means every word. He wants your father home. He wants his wall to live."
],
[
"varga",
"But there are two hands in this paper. The one who wrote it, and the one who told him to write it. In Calder. That one is not honest. That one is... patient."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"The order came from the Weighing House. From the Magistra's office. I've never met her. Nobody has. She's... very busy."
],
{
"if": "rhee_trust>=2",
"then": [
[
"a8_rhee",
"...I'll tell you something I shouldn't, Mr Vey. You were honest with me on the wall. I've wondered about that order since I got it. I thought it was nerves."
]
]
},
{
"L": "me",
"R": "maren"
},
[
"maren",
"You'll go."
],
[
"me",
"Yes."
],
[
"maren",
"I knew that two days ago. I've packed you socks. And the good tin of biscuits. And give him the knife back. His fishing knife. He'll want the knife."
],
[
"nar",
"She puts it on the table. A small, old knife with a bone handle, worn smooth. {N} has seen it in the kitchen drawer his whole life. He never knew it was Dad's."
],
{
"if": "a8_keepcorvo",
"then": [
{
"bg": "office"
},
{
"L": "me",
"R": "a8_corvo"
},
[
"nar",
"Before he goes, {N} visits the Watch cells under the Old Court. Corvo sits on the bench in his cell with his back straight, like he's waiting to be told he can stand up."
],
[
"a8_corvo",
"Champion. Come to look at the iron in the box?"
],
[
"me",
"Who told you to run the Taker?"
],
[
"nar",
"Corvo smiles. It's a tired smile."
],
[
"a8_corvo",
"Nobody. That's the funny bit. Nobody TOLD me. But there was a letter in the captain's desk. From the Weighing House. It said: 'If the talks fail, take what you can. If the talks succeed, take what you can anyway.' I just read it first."
],
[
"a8_corvo",
"Your Envoy doesn't know. He's brass. Brass never reads the captain's desk. Iron cleans it."
],
[
"think",
"Two hands in the paper. Varga was right."
],
[
"me",
"Why tell me?"
],
[
"a8_corvo",
"Because you stood in front of the iron boy in the fish market. Word gets round a ship. And because you're going to Calder, and somebody should know what's waiting."
],
{
"set": {
"a8_corvo_told": 1
}
}
],
"else": [
{
"bg": "docks"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Before he goes, {N} walks down to the harbour. Thane Ossery is sitting on a bollard, carving a little wooden weight with a tiny knife."
],
[
"a8_ossery",
"Corvo's in our brig. He talks in his sleep. Last night he said: 'take what you can anyway.' Over and over. Like a line from a letter."
],
[
"me",
"What letter?"
],
[
"a8_ossery",
"I don't know. I'm brass. Brass doesn't read letters in the captain's desk. Iron cleans the desk."
],
[
"a8_ossery",
"But if I were invited to Calder, champion, I'd keep my eyes open. And my door locked."
]
]
},
{
"bg": "room"
},
{
"music": "story"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"The last night. People keep coming to the laundry door. Nobody arranged it. They just come, one after another, like the tide."
],
[
"bran",
"My cut is still seventy-thirty, Vey. You owe me for this trip. Time off. Lost earnings. I'll be keeping a list."
],
[
"me",
"You always keep a list."
],
[
"bran",
"It's a long list now. Two pages. Come back and pay it, or I'll come over there and collect. I'm not scared of a cliff."
],
[
"nar",
"He puts a heavy hand on {N}'s shoulder, just for a second, and then pretends he was brushing off a bit of fluff."
],
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"Count everything over there. People. Weights. Chains. Guards on every door. When you come back, tell me the numbers. Numbers don't lie as much as Envoys."
],
{
"L": "me",
"R": "a1_clerk"
},
{
"L": "me",
"R": "odile"
},
[
"nar",
"Odile brings a coat. A proper sailor's coat, thick wool, with a hood and deep pockets. She holds it up against {N} like a tailor."
],
[
"odile",
"Second hand. Don't ask whose. He doesn't need it any more. It's paid for, so don't try. I keep a list too, you know. Different from Bran's. Mine's people I owe. You're on it. You've been on it since you stopped the fire on Coal Street."
],
{
"L": "me",
"R": "wex"
},
[
"wex",
"I've brought chestnuts. And this."
],
[
"nar",
"Wex hands him a small iron box with holes in the lid. Inside, a single coal, glowing. It doesn't burn the box. It doesn't burn anything. It's just warm."
],
[
"wex",
"Fire that knows where it belongs. It'll stay lit for a month. For the cold nights. Don't talk to it. It gets clingy."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"I've written you a letter of introduction. From the city. Official. It took me three days and eleven drafts. I'd like it noted that it says 'with respect' and not 'with love', because I'm a professional."
],
[
"nar",
"She hands it over. On the back of the envelope, small, in pencil, where the official seal doesn't reach, it says: 'With love. Come back. C.'"
],
[
"nar",
"{N} reads it twice. Then he puts it in the inside pocket of Odile's coat, against his chest, next to the little bone-handled knife from Mom."
],
[
"nar",
"Mrs Fenn from the Hall comes with a tin of her own. Inside: twenty sheets of good paper, two pencils, and a list of words in the First Shore language, copied out in her neat clerk's hand from a book nobody's opened in sixty years."
],
[
"a1_clerk",
"'Please.' 'Thank you.' 'Where is the toilet.' 'I would like to speak to someone in charge.' The four most important things, in any language."
],
{
"L": "me",
"R": "quill"
},
[
"nar",
"Proctor Quill comes last, when it's nearly midnight, in his good coat. He doesn't come in. He stands on the step like he's not sure he's allowed."
],
[
"quill",
"They'll Weigh you over there. On a scale. In front of everyone. I wanted to say something about that. I've been practising on the walk."
],
[
"me",
"Go on."
],
[
"quill",
"When I Measured you, I was very sure. I had a brass plate and a book of rules and thirty years of doing it. I was sure, and I was wrong, and I said it out loud in front of everyone, and you carried it for two years."
],
[
"quill",
"Whoever Weighs you over there will be very sure too. Remember that being sure is not the same as being right. That's all. That's the whole speech. It was longer on the walk."
],
[
"nar",
"He nods, once, and goes. {N} watches him all the way down Canal Street, a small stiff man in a good coat, walking home alone."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Then Mosse lights the lamp on the laundry gate without touching it. Just by looking at it. He grins like a boy. He's sixty-one."
],
[
"a2_mosse",
"Bring your dad back to look at this. He'll say I'm showing off. He'll be right. I'll do it anyway."
],
{
"L": "me",
"R": "pia"
},
{
"if": "a6_pia_rules",
"then": [
[
"pia",
"Rule one. You come home."
],
[
"me",
"Rule one."
],
[
"pia",
"Rule two. You bring HIM home."
],
[
"me",
"...Rule two."
]
],
"else": [
[
"pia",
"If you don't come back, I'm going over there myself. On a barge. Pim already said yes."
],
[
"me",
"Pim says yes to everything."
],
[
"pia",
"I know. That's why I asked her."
]
]
},
[
"nar",
"When the house is quiet, {N} packs his bag on the kitchen table. Socks. Biscuits. Dad's knife. There's room for one more thing that matters."
],
{
"choice": [
{
"t": "Your old papers. E-minus. Negligible.",
"note": "You packed your old Measuring papers. So they could see where you started.",
"steps": [
[
"nar",
"The old papers, soft at the folds. E-minus. Projectile. Negligible. He's carried them to every fight for two years."
],
[
"think",
"If they Weigh me, they should know what I was first. So should I."
]
],
"set": {
"a8_pack_papers": 1
}
},
{
"t": "Pia's drawing of the wall.",
"note": "You packed Pia's drawing of the wall with everyone on it.",
"steps": [
[
"nar",
"Pia's drawing of the wall. Crayon. Everyone's on it: Mom, Bran, Teo, the Company, two thousand little gold dots, and a very big {N} in the middle with a lot of lines coming off him."
],
[
"think",
"So I don't forget what I'm going for."
]
],
"set": {
"a8_pack_drawing": 1
}
},
{
"t": "Nothing else. Travel light.",
"note": "You packed nothing else. Socks, biscuits, Dad's knife. Light.",
"steps": [
[
"nar",
"He closes the bag. Socks, biscuits, a knife. That's enough. The rest of it he'll carry the other way."
]
],
"set": {
"a8_pack_light": 1
}
}
]
},
{
"L": "me",
"R": "marrow"
},
[
"nar",
"Corin, Hanne, Teo and Marrow are coming. Nobody asked them to. Marrow said someone has to count everyone twice. Teo didn't say anything at all, which is how Teo volunteers."
],
{
"L": "me",
"R": "marrow"
},
[
"nar",
"Marrow packs like a soldier. Two shirts. One knife. A flask that isn't tea. A tin of boot polish she says is for emergencies. She won't say what kind."
],
[
"marrow",
"I've never been across the sea. Forty years on that wall, looking at it. Never once went to see what it was keeping out. Seems rude, when you put it like that."
],
[
"me",
"You don't have to come."
],
[
"marrow",
"I know. That's why I'm coming. First thing I've done in forty years nobody sent me a letter about."
],
{
"bg": "docks"
},
{
"music": "tense"
},
[
"nar",
"At midnight, the harbour bell rings. The Wake is back. And it brought friends. Lots of them. All on chains, all broken loose from the grey ship, all pulling toward the brightest thing on the whole coast.",
"shake"
],
{
"music": "battle"
},
{
"battle": {
"id": "c53b1",
"name": "Last Night Ashore",
"area": "docks",
"tier": 29,
"mission": "survive",
"waves": [
[
[
"deepeel",
16
],
[
"bat",
14
]
],
[
[
"chainbound",
12
],
[
"deepeel",
12
]
],
[
[
"drake",
4
],
[
"deepeel",
14
]
]
],
"ally": "penhallow",
"time": 70,
"tip": "Chained things from the grey ship are swarming the harbour. Survive until dawn with Penhallow!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c53b2",
"name": "The Tether",
"area": "docks",
"tier": 29,
"mission": "boss",
"waves": [
[
[
"spider",
14
],
[
"bat",
10
]
]
],
"ally": "penhallow",
"boss": "a8_tether",
"tip": "Boss! A chain with a mouth at the end. It came loose and it's still hungry."
}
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
"Dawn. The harbour is quiet and steaming. Penhallow is sitting on a bollard with his coat off, steaming too, in the cold. He looks old. He hasn't looked old before."
],
[
"penhallow",
"I'll hold the wall while you're gone. I've held it thirty years. I can hold it a few weeks."
],
[
"me",
"And if their fleet comes?"
],
[
"penhallow",
"Then I'll do the maths. I'm good at maths. You know that better than anyone."
],
[
"nar",
"He holds out his hand. {N} shakes it. It's the first time, in all these years. Penhallow's hand is like a warm stone that's been in the sun all day."
],
[
"penhallow",
"Bring him home, Vey. Bring them all home. Then come back and argue with me. I'll miss that."
],
{
"gain": {
"gold": 1460,
"xp": 5400
}
},
[
"log",
"The crossing law: uninvited stays, but someone invited can ask the Magistra in person. Rhee invited me. Varga felt two hands in the letter. One is patient, and not honest."
],
[
"log",
"Everyone came to the laundry door. Bran keeps a list. Mrs Fenn gave me 'please' in their language. Mom gave me Dad's knife. Penhallow shook my hand."
]
]
},
{
"id": "c54",
"act": 9,
"title": "Leaving",
"req": 50,
"blurb": "Three days to the First Shore. On the second night, the sea goes flat.",
"steps": [
{
"title": "Leaving"
},
{
"bg": "docks"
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
"They sail at eight. Mom doesn't wave. She stands on the very end of the dock with her arms folded, until the ship is too small to see. Pia waves enough for both of them. Pia waves until her arm hurts and then switches arms."
],
[
"nar",
"Then the Saltgate gets small. Then the whole city. Then the drowned roofs of Saltmere slide past under the ship, close enough to touch, and then the water goes deep and dark and there's nothing but sea."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Three days, with a good wind. Two with a mad one."
],
[
"me",
"What's Calder like?"
],
[
"a8_lio",
"Tall. Everything is on the cliffs, because the sea there is angry all the time. The rich live at the top, in the sun. The iron live at the bottom, near the water and the chains. Nine hundred steps between."
],
[
"a8_lio",
"And when you step off the ship, they'll Weigh you. Right there on the dock. In front of everyone. Don't let them see how heavy you are."
],
[
"think",
"Keep it small. Hide what you've got. I did that for two years. I'm very good at it."
],
[
"think",
"I just never wanted to have to do it again."
],
{
"bg": "ironship"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"The first day at sea, {N} learns how the ship works. Iron sailors do everything: the ropes, the sails, the bilge, the cooking. Tin sailors check their work. Brass officers check the tin. Nobody checks the brass."
],
[
"nar",
"Thane Ossery is aboard, going home. He sits on a coil of rope at the back of the ship and whittles little wooden weights with a tiny knife, very carefully, and gives them to the iron sailors' children. There are four children aboard. Nobody else on the ship talks to them."
],
[
"a8_ossery",
"They're not real weights. They're toys. Children should have toys that don't mean anything."
],
{
"choice": [
{
"t": "Help the iron sailors with the ropes.",
"note": "You worked the ropes with the iron sailors all afternoon. They started calling you 'Saltgate'.",
"steps": [
[
"nar",
"{N} goes to the ropes and starts hauling with the iron sailors. They stare at him. An invited guest, the boy who beat Ossery, hauling rope like iron."
],
[
"nar",
"Nobody tells him to stop. By the end of the afternoon, his hands are raw, and they've started calling him 'Saltgate,' and one old woman with a missing finger has shown him the trick for the knot that doesn't slip."
],
[
"think",
"Dad knows this knot. I'd bet anything."
]
],
"add": {
"iron_trust": 1
}
},
{
"t": "Ask Lio to teach you the First Shore words.",
"note": "Lio taught you the First Shore words. Pia's 'please' was wrong. Mrs Fenn's was perfect.",
"steps": [
[
"nar",
"{N} sits with Lio in the shade of the main sail with Mrs Fenn's list. Lio reads it and laughs so hard he has to lie down."
],
[
"a8_lio",
"This is perfect. This is old Calder. This is how my grandmother talked. 'I would like to speak to someone in charge.' Nobody says it like this anymore. Everybody will love it."
],
[
"me",
"What do they say now?"
],
[
"a8_lio",
"Mostly 'yes, sir.' If you're tin. If you're iron, nothing. You just nod."
]
],
"add": {
"lio_trust": 1
}
},
{
"t": "Sit with Ossery and the iron kids.",
"note": "You sat with Ossery and the iron kids. He carved a little weight for you. It says 'Saltgate'.",
"steps": [
[
"nar",
"{N} sits down on the coil of rope next to Ossery. The four iron kids stare at him for a while, then forget he's famous and go back to their game, which has complicated rules about who's gold this round."
],
[
"nar",
"Ossery carves in silence. When he's finished, he hands {N} a little wooden weight. Carved on it, in tiny letters: 'SALTGATE.'"
],
[
"a8_ossery",
"It doesn't mean anything. That's the point."
]
],
"set": {
"a8_ossery_weight": 1
}
}
]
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
"In the afternoon, {N} sits with the iron sailors on the lower deck, because nobody tells him he can't. They're mending ropes. Their hands move so fast he can't follow them. Tam is there, the boy from the fish market and the hold. He doesn't say anything about the hold. Neither does {N}."
],
[
"nar",
"Tam shows him the iron knot. It's a knot that gets tighter the harder you pull it, and comes loose with one flick if you know where to touch it. {N} gets it wrong eleven times. On the twelfth, the whole lower deck claps, slowly, the way you clap for a toddler who's walked."
],
[
"crowd",
"Iron knot. Holds anything. Holds a ship to a cliff in a storm. Brass don't know it. Brass never needed to."
],
[
"nar",
"Then an old iron woman starts singing while she works. A long, low song with no words. The others join in, one by one, until the whole lower deck is humming."
],
[
"crowd",
"Ninth Chain song. Your dad's song. He sings it so badly we had to learn it right, just to drown him out."
],
[
"think",
"Dad's song. I'm hearing Dad's song."
],
[
"nar",
"That evening, Rhee invites {N} to eat in the officers' cabin. White cloth. Silver forks. Four kinds of bread. Through the floor, very faintly, {N} can hear the iron sailors in the hold below, eating whatever iron eats, singing something low and slow."
],
[
"a8_rhee",
"You're wondering why they eat down there and we eat up here."
],
[
"me",
"No. I know why. I'm wondering if you've ever eaten down there."
],
[
"nar",
"Rhee puts down his silver fork. Very carefully. Like it might break."
],
[
"a8_rhee",
"...Once. When I was a boy. My father was brass too, and he took me down into a hold to show me where iron lives. So I would always be grateful to be brass."
],
[
"a8_rhee",
"There was a woman singing. Like that. The same song, I think. I cried, and my father was ashamed of me, and I never went down again."
],
{
"if": "rhee_trust>=2",
"then": [
[
"a8_rhee",
"I haven't told anyone that. I don't know why I told you. You keep making me do that."
],
{
"add": {
"rhee_trust": 1
}
}
],
"else": [
[
"a8_rhee",
"That's enough about that. The bread is good. Eat."
]
]
},
{
"music": "tense"
},
{
"L": "me",
"R": "marrow"
},
[
"nar",
"The second night out, the sea goes flat. Too flat. No wind. No waves. Like a pond, like glass. The sails hang down like washing on a still day. The iron sailors stop talking. One of them prays, very quietly, in a language {N} doesn't know."
],
[
"marrow",
"I've been on a lot of boats. When sailors go quiet, something's coming."
],
[
"nar",
"Then the water lights up under the ship. Not one light. A whole field of them. Deep, deep down. Huge and slow, drifting, like the night sky turned upside down.",
"flash"
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Oh no. We're over the Deep. We are NOT supposed to be over the Deep. Corvo's chains. They must have dragged us off course before you stopped them."
],
[
"me",
"What's the Deep?"
],
[
"a8_lio",
"Where the light comes from. All of it. Every knack. Every lamp. It all comes up from down there. In the end."
],
[
"nar",
"Something rises off the field of light toward the ship. Small, compared to what's below. Still bigger than the ship. And it's heading for the brightest thing aboard."
],
[
"nar",
"Lio. The iron sailors' children ran to him when the water lit up, because he's the only one who ever talks to them. He's standing in the middle of the deck with four kids holding onto his coat."
],
{
"music": "battle"
},
{
"battle": {
"id": "c54b1",
"name": "Flat Water",
"area": "ironship",
"tier": 30,
"mission": "protect",
"waves": [
[
[
"deepeel",
16
],
[
"lampless",
10
]
],
[
[
"lampless",
14
],
[
"deepeel",
12
]
],
[
[
"drake",
4
],
[
"deepeel",
14
]
]
],
"ally": "hanne",
"protect": "a8_lio",
"tip": "Things from the Deep are climbing aboard. Protect Lio and the iron kids holding onto his coat!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c54b2",
"name": "The Deepling",
"area": "ironship",
"tier": 30,
"mission": "boss",
"waves": [
[
[
"lampless",
10
],
[
"deepeel",
8
]
]
],
"ally": "corin",
"boss": "a8_deepling",
"tip": "Boss! A small piece of something very big. It's not angry. It's curious. It hurts anyway."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"The Deepling breaks apart. But it doesn't die like the others. It sinks, slowly, back down toward the field of light. And all the way down, it's looking at {N}."
],
[
"nar",
"Not angry. Something else. Like it recognised him."
],
[
"think",
"It knew me. How does it know me?"
],
[
"nar",
"For one second, {N} feels the light below. All of it at once. Enormous and very, very old and hurting, like a tooth that's been aching for a hundred years.",
"flash"
],
[
"nar",
"Then the wind comes back. The sails fill with a crack like a gunshot. The ship moves on, and the field of light slides away behind them into the dark."
],
[
"nar",
"The smallest iron kid, a girl of about five, is still holding on to Lio's coat. She looks up at {N}."
],
[
"a8_lio",
"She wants to know what you weigh. They always want to know."
],
[
"me",
"Tell her I don't know."
],
[
"a8_lio",
"...She says that's not allowed."
],
{
"L": "me",
"R": "hanne"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Ossery comes up from below and sits down on the deck next to {N}, which makes the boards creak. He's holding the little iron girl's toy weight. She's asleep in a pile of sailcloth, and she's dropped it."
],
[
"a8_ossery",
"She'll be Weighed next year. Six. I hope she's iron. Isn't that a strange thing to hope? Iron's hard. But iron is together. Brass is alone. Gold is very, very alone."
],
[
"nar",
"He puts the toy weight back in the little girl's hand, very gently, without waking her."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Later, when the deck is quiet, Hanne finds {N} at the rail. She has her notebook open to a clean page. At the top, in her small square writing, it says 'Sea.' Under it, she's drawn the field of light, as well as she can, with a pencil."
],
[
"hanne",
"The cracks under our city. The ones I've logged for nine years. They all run the same way. I always thought it was the canal. It's not. They run this way. Toward here."
],
[
"me",
"Toward the Deep."
],
[
"hanne",
"Everything runs toward the Deep. The lights in the wells. The Saltmere dead. Your knack, probably. It all came from down there, a long time ago, and it all wants to go back."
],
[
"me",
"Then why did that thing look at me like it knew me?"
],
[
"nar",
"Hanne chews her pencil for a long time."
],
[
"hanne",
"Maybe because you're the only light it ever saw that came back up again. After the Measuring took it. Everybody else's went down and stayed down. Yours came back."
],
[
"hanne",
"I'm guessing. I hate guessing. Write it down as a guess."
],
[
"think",
"I don't write things down, Hanne. You do."
],
[
"nar",
"But he remembers it. He remembers all of it."
],
{
"bg": "calder"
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
"On the third morning, the First Shore comes up out of the fog."
],
[
"nar",
"Cliffs. Black, and so tall the tops are in the clouds. A city carved into them, row on row, like shelves in a pantry. White steps zigzag up the cliff face, nine hundred of them, from the harbour to the gold houses at the top that catch the sun."
],
[
"nar",
"And down the cliffs, into the sea, there are chains. Thousands of them. Every one of them glowing, very faintly. Every one of them pulling something up from below."
],
[
"corin",
"Vey. Those chains go down to the Deep. All of them."
],
[
"me",
"They're not pulling up fish."
],
[
"corin",
"No. They're milking it."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Weighing's on the dock. Right when we land. Keep your hands at your sides. Don't look at the gold robes. Don't make jokes. They don't have jokes in the Weighing House."
],
[
"me",
"None?"
],
[
"a8_lio",
"One. It's about a tin man and a bucket. Nobody laughs at it. It's been the same joke for three hundred years."
],
[
"nar",
"{N} looks up at the cliffs, at the thousands of chains running down into the sea, at the city carved into rock and wrapped in fog. Somewhere up there, on the Ninth Chain, a man is singing badly to the iron."
],
[
"think",
"I'm here, Dad. I'm on the dock. Hold on to my ears."
],
{
"gain": {
"gold": 1500,
"xp": 5500
}
},
[
"log",
"Sailed. Mom didn't wave. Learned the iron sailors' knot, or Lio's words, or got a wooden weight from Ossery. Over the Deep: a field of light under the sea, old and hurting."
],
[
"log",
"A Deepling came up. It looked at me like it knew me. Calder: a city carved into black cliffs, nine hundred steps. Thousands of glowing chains go down into the sea."
]
]
}
],
"jobs": [
{
"id": "j_a8_wake",
"tip": "Broken chains keep washing up with hungry things on them. Clear the harbour.",
"name": "Loose Chains",
"giver": "a3_pim",
"req": 50,
"area": "docks",
"tier": 27,
"mission": "clear",
"time": 0,
"waves": [
[
[
"bat",
18
],
[
"spider",
12
]
],
[
[
"wraith",
16
],
[
"drake",
3
]
],
[
[
"knight",
8
],
[
"mage",
6
]
]
],
"boss": null,
"reward": {
"gold": 860,
"xp": 2600
},
"intro": [
[
"a3_pim",
"Chains on my beach. With teeth on the end. I'd like my beach back. It's not technically my beach. I'd still like it."
]
]
},
{
"id": "j_a8_ossery",
"tip": "Thane Ossery wants a rematch. For fun. He means it.",
"name": "Counterweight Rematch",
"giver": "a8_lio",
"req": 50,
"area": "arena",
"tier": 28,
"mission": "duel",
"time": 0,
"waves": [],
"boss": "a8_ossery_b",
"reward": {
"gold": 900,
"xp": 2700
},
"intro": [
[
"a8_lio",
"Ossery wants another go. He says he hasn't had that much fun since he was nine. He also says sorry in advance."
]
]
}
],
"pits": []
});})();
