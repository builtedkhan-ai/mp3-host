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
"name": "The Wake",
"title": "Something on a chain, following the ship",
"draw": "drake",
"hp": 24600,
"dmg": 100,
"spd": 130,
"r": 44,
"s": 3.0,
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
"name": "The Deepling",
"title": "A small piece of something very big",
"draw": "wraith",
"hp": 27800,
"dmg": 110,
"spd": 120,
"r": 44,
"s": 3.0,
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
"April. Three days after Saltmere. Corin wakes the whole Breakwater Company at dawn by ringing the tower bell, which he has never done."
],
[
"nar",
"Out past the drowned town, a ship is coming in. Three masts. Grey sails. On the biggest sail, painted in brass: a weight. The kind you put on a scale."
],
[
"corin",
"It's been sailing toward us for two days. I didn't tell anyone. I wanted to be sure it was real."
],
[
"me",
"Is it?"
],
[
"corin",
"It's very real. And it's not alone."
],
[
"nar",
"Behind the ship, in its wake, something long moves under the water. It's tied to the back of the ship with a chain as thick as a man. It's glowing."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"They're dragging something. Like a dog on a lead."
],
[
"nar",
"Then the thing on the chain sees the Saltgate. Sees the light in the wall, warm and new. And it pulls. The chain snaps tight. The whole ship tips."
],
[
"nar",
"It's coming for the wall."
],
{
"music": "battle"
},
{
"battle": {
"id": "c49b1",
"name": "Harbour Mouth",
"area": "docks",
"tier": 27,
"mission": "clear",
"waves": [
[
[
"wraith",
18
],
[
"bat",
18
]
],
[
[
"spider",
14
],
[
"drake",
4
]
],
[
[
"knight",
8
],
[
"mage",
8
]
]
],
"ally": "corin",
"tip": "The thing on the chain is dragging the ship into the harbour, and things are coming with it. Clear the docks!"
}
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
"wraith",
10
]
]
],
"ally": "marrow",
"boss": "a8_wake",
"tip": "Boss! It broke its chain. It wants the wall's light. Drive it back into the sea!"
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
"The beast goes down into the dark water, hurt, and swims away. The ship drops anchor in the harbour like nothing happened."
],
[
"nar",
"A rowing boat comes ashore. Two people get out. A tall man with a brass weight on a chain around his neck. And a young man, maybe eighteen, with a little tin weight."
],
[
"a8_rhee",
"Kaspar Rhee. Envoy of the First Shore. You signalled. We came."
],
[
"a8_rhee",
"That beast was meant to stay on its chain. I apologise for your harbour. It was very hungry. Your wall is very bright."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"He says sorry. He means it. He just says it like a bill."
],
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
"R": "a8_rhee"
},
[
"a8_rhee",
"We are looking for a family. Vey."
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
"Alive. In Calder. In good health, for a lightless man."
],
[
"me",
"What's a lightless man?"
],
[
"a8_rhee",
"Not here. Not on a dock. We'll talk properly."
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
"Because it pulls toward light, and we needed to find yours. It's a compass. A hungry one."
],
[
"a8_lio",
"He means it's cruel and it works."
],
[
"a8_rhee",
"Lio."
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
"Wait here."
],
[
"nar",
"{N} runs the whole way to Canal Street and back. Mom comes in her apron with flour on her hands. She looks at the Envoy for a long moment."
],
{
"L": "me",
"R": "maren"
},
[
"maren",
"Is he alive?"
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"He is. He talks about you. Too much, some say."
]
]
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
"Envoy Kaspar Rhee and an interpreter called Lio. They're looking for the Vey family. Dad is alive, in a city called Calder."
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
"music": "tense"
},
{
"L": "me",
"R": "calloway"
},
[
"nar",
"The Old Court. The council, again. This time the visitor sits at the end of the table, and Calloway has put the good pens out."
],
[
"calloway",
"Envoy. You've come a long way. We'd like to know why."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"On the First Shore, we don't Measure people. We Weigh them. Once a year. Everyone wears their weight."
],
[
"nar",
"He holds up the brass weight on his chain. Lio holds up his tin one."
],
[
"a8_rhee",
"Gold. Brass. Tin. Iron. Iron means lightless. No knack worth the name. They work the cliffs."
],
[
"think",
"E-minus. Projectile. Negligible. Same thing, different metal."
],
[
"a8_rhee",
"Fourteen years ago, a man rowed to our shore from yours. Nobody invited him. Our law is old and simple: whoever crosses the water uninvited stays. Forever."
],
[
"a8_rhee",
"He weighed iron. He has worked the cliffs since. He's well. He's not free."
],
{
"L": "me",
"R": "maren"
},
{
"if": "a8_mom",
"then": [
[
"nar",
"Mom is in the public seats, in the same apron. She hasn't taken it off. She grips the rail."
]
],
"else": [
[
"nar",
"Mom is in the public seats. Someone told her. Someone always does. She grips the rail."
]
]
},
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Here is our offer. Your wall is full of new light. Two thousand old souls. We'd like some of it. A tenth. For that, Aran Vey comes home."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"Those people weren't given to us. They chose to hold the wall. They're not ours to sell."
],
[
"a8_rhee",
"Everything is someone's to sell. That's how weights work."
],
{
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde stands up in the front row. The room goes quiet the way it does."
],
[
"isolde",
"Where she comes from, nobody gets sold. Where you come from, I'd like to know what you weigh, Envoy."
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
"Every head in the room turns to {N}."
],
{
"bg": "arena"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"The arena behind the Old Court hasn't been used since the Pit closed. By noon, every seat is full. Wex is selling roasted nuts. Wex is always selling something."
],
[
"a8_lio",
"The Counterweight. Thane Ossery. He's never lost. He doesn't hate you. He doesn't anything. He just wins."
],
[
"a8_lio",
"He's slow to start and he hits like a door. Don't stand in front of the door."
],
[
"me",
"Why are you helping me?"
],
[
"a8_lio",
"Because my weight is tin. And tin wants to see someone beat brass. Just once."
],
{
"music": "boss"
},
{
"battle": {
"id": "c50b1",
"name": "The Weighing",
"area": "arena",
"tier": 28,
"mission": "duel",
"boss": "a8_ossery_b",
"tip": "Boss! Their champion has never lost a Weighing. He's slow to start and hits like a door. Don't stand in front of the door."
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
"Thane Ossery lies on the sand, looking at the sky. He doesn't look angry. He looks surprised, like someone who found a step that wasn't there."
],
[
"nar",
"Then he laughs. A big, warm laugh. He gets up, slowly, and bows to {N}. All the way down."
],
[
"a8_rhee",
"...Equals, then."
],
[
"a8_rhee",
"On the First Shore, they'd weigh you gold for that. You'd never work a day. You'd never be allowed to."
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
"So am I. For now."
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
"What would my dad weigh, if you weighed him today?"
],
[
"a8_rhee",
"Iron. The same. Weighing is once a year, but nobody ever weighs different. That's the point of it."
],
[
"think",
"Nobody is a fraud for growing. Not there. There, nobody's allowed to grow."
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
"{N} offers his hand. Ossery looks at it like it's a strange coin. Then he takes it."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"On the First Shore, brass doesn't help iron up. Or the other way round. You just made a lot of people in that ship very confused."
]
]
}
]
},
{
"gain": {
"gold": 1340,
"xp": 5100
}
},
[
"log",
"The First Shore Weighs people: gold, brass, tin, iron. Iron is lightless, and works the cliffs. Dad weighed iron. Their law: cross uninvited, stay forever."
],
[
"log",
"Rhee wants a tenth of the Saltmere light in our wall, in exchange for Dad. I won the Weighing against Thane Ossery. Now we talk as equals."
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
"Lio comes to Canal Street the next morning with a paper bag of strange sweets from the ship. Pia eats four and decides he's her friend."
],
[
"pia",
"Do they have laundries on the First Shore?"
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Iron does the laundry. Tin folds it. Brass wears it. Gold doesn't know it exists."
],
[
"pia",
"That's stupid."
],
[
"a8_lio",
"Yes. Don't tell anyone I said yes."
],
[
"nar",
"He takes a folded paper out of his coat and gives it to {N}. Not to Mom. He looks at Mom first, like he's asking."
],
[
"nar",
"It's a pencil drawing. A little boy, about four, asleep on a pile of washing. Careful lines. In the corner: \"Mine. Left behind. A.V.\""
],
{
"L": "me",
"R": "maren"
},
[
"maren",
"That's you. On the Tuesday sheets. He drew it the week before he went."
],
[
"nar",
"Mom doesn't cry. She folds the drawing back along its old lines, carefully, and gives it back to Lio."
],
[
"maren",
"Keep it safe for him. He'll want it."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"I'll tell you something the Envoy won't. Our wall is failing too. Like yours was. The Weighing House says it's fine. It isn't. The iron on the cliffs can feel it."
],
[
"a8_lio",
"And the ship didn't come to talk. The hold is full of chain. And there's a machine down there. They call it the Taker."
],
[
"me",
"What does it take?"
],
[
"a8_lio",
"Light. From anything. From anyone. Like your old lamps, but it doesn't ask and it doesn't measure. It just pulls."
],
{
"bg": "docks"
},
{
"music": "tense"
},
[
"nar",
"That night, {N}, Teo and Lio row out to the grey ship with the oars wrapped in rags. Hanne stays on the dock, counting the guards on deck. Nine. She writes it down. Then eleven."
],
[
"nar",
"They climb the anchor chain. Lio knows every loose board. He grew up on ships like this. Iron kids do."
],
{
"music": "battle"
},
{
"battle": {
"id": "c51b1",
"name": "Below Deck",
"area": "mine",
"tier": 28,
"mission": "escape",
"waves": [
[
[
"goblin",
20
],
[
"archer",
12
]
],
[
[
"knight",
8
],
[
"spider",
14
]
],
[
[
"mage",
8
],
[
"goblin",
16
]
]
],
"ally": "teo",
"time": 60,
"tip": "Get through the ship's hold to the Taker before the crew finds you. Don't stop to fight everything!"
}
},
{
"music": "tense"
},
[
"nar",
"At the bottom of the hold, in the dark, the Taker. It's a brass cage, tall as a room, with a lamp at the heart of it. Chains run from it in every direction, through the hull, out into the sea."
],
[
"nar",
"Something in the cage is alive. Something big, made of iron and brass, curled up around the lamp like a guard dog. It opens one eye."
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
12
],
[
"goblin",
10
]
]
],
"ally": "teo",
"boss": "a8_ballast",
"tip": "Boss! The Taker's guard woke up. It's huge, slow and heavy. Make it miss."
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
"The guard falls in a heap of iron plates. Inside them, where a heart should be, is a lump of dull grey light. Like a coal that went out."
],
[
"a8_lio",
"That was a person once. Iron. They put the light of the lightless into the machines. It's what we're for."
],
[
"think",
"Iron. Like Dad."
],
[
"teo",
"Boots on deck. Lots."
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
"{N} puts a lance straight through the brass heart of the cage. The lamp inside cracks. The chains all go slack at once with a sound like a great sigh."
],
[
"a8_lio",
"That was loud. That was really, really loud. RUN."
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
"If we break it, they'll say we attacked them. We need the council to see it."
],
[
"a8_lio",
"If you don't break it, they'll use it."
],
[
"me",
"Then we'll be ready."
],
[
"nar",
"Lio looks at him like he's very young. Then they go."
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
"It's your people. Your call."
],
[
"nar",
"Lio stares at the cage. Then he takes the tin weight off his neck and jams it into the gears, hard. Something grinds and stops."
],
[
"a8_lio",
"That's my weight. They'll know it was me. Good."
]
]
}
]
},
{
"gain": {
"gold": 1380,
"xp": 5200
}
},
[
"log",
"Lio brought Dad's drawing of me asleep on the Tuesday sheets. 'Mine. Left behind.' Their wall is failing too."
],
[
"log",
"The ship's hold has a machine called the Taker. It pulls light from anyone. Its guard had a dead iron person's light inside it."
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
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
},
{
"if": "a8_told",
"then": [
[
"nar",
"The council sees the hold. Calloway walks through it slowly in her mended cardigan. She doesn't say a word. When she comes up, her face is the scariest thing on the ship."
]
],
"else": [
[
"nar",
"By morning, the whole harbour knows someone broke into the grey ship. Rhee comes ashore alone, without Lio, and walks straight to the Saltgate."
]
]
},
[
"a8_rhee",
"So now you know what the hold is for."
],
[
"me",
"You came to take it. Whatever we said."
],
[
"a8_rhee",
"I came with a choice. Talk, or take. I'd prefer talk. I have three children in Calder. Our wall has six weeks, maybe eight."
],
[
"a8_rhee",
"If you were me, Mr Vey, with a ship full of chain, and your kids behind a wall that's going grey, what would you bring?"
],
[
"think",
"He's Grell. He's Senn. He's every scared parent with a plan."
],
[
"think",
"And he's not wrong that I'd want the chain."
],
[
"nar",
"Then, out in the harbour, the grey ship's chains start to move. All at once. Rising out of the water, dripping, pointing at the Saltgate like fingers."
],
[
"a8_rhee",
"No. No, I didn't order that."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"The first mate. Corvo. Iron weight. He's been watching the wall from the rail for three days. Like a man looking at bread."
],
{
"if": "a8_broke",
"then": [
[
"hanne",
"You broke the big one. He's using the spare. Smaller. Still enough."
]
],
"else": [
[
"hanne",
"It's the Taker. Someone's running it."
]
]
},
[
"nar",
"The chains hit the wall. They don't break it. They bite it. And the Saltmere lights inside the stone start to scream."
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
"wraith",
20
],
[
"bat",
18
]
],
[
[
"knight",
10
],
[
"spider",
14
]
],
[
[
"mage",
10
],
[
"wraith",
16
]
],
[
[
"golem",
5
],
[
"drake",
4
]
]
],
"ally": "a8_rhee",
"time": 75,
"tip": "The Taker's chains are biting the wall and pulling the Saltmere light out. Hold the stone until Rhee's people can cut them!"
}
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
"One gold light gets pulled half out of the stone. Small. Stubborn. It hangs on to the edge of the wall like a kid on a fence."
],
[
"nar",
"{N} knows it. He saw it come out of a laundry yard in a drowned town."
],
[
"think",
"Hester Vey."
],
[
"nar",
"Down on the deck of the grey ship, a man in a black coat is turning the wheel of the Taker with both hands. He looks up. He sees {N} coming. He doesn't run. He picks up two knives."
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
"tip": "Boss! Corvo has nothing to lose and moves like it. Stop him before the Taker pulls the light out of the wall."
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
"Corvo goes down. The chains go limp and slide back into the sea. Hester Vey slips back into the stone with the others, like someone getting back into a warm bed."
],
[
"nar",
"Rhee's sailors take Corvo below. On the way past, Corvo says one thing, very quietly, to {N}."
],
[
"nar",
"\"Iron gets nothing. Ever. I just wanted something once.\""
],
[
"a8_rhee",
"I'll take him home for the Weighing House. They'll be hard on him."
],
[
"me",
"He's iron. He was trying to get his kids something too, probably."
],
[
"a8_rhee",
"He doesn't have children. He has nothing. That's what iron means."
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
"We changed what E-minus means. It took a while. Start."
],
[
"nar",
"Rhee looks at him. Then he does something nobody has seen him do. He takes out a little book and writes it down."
]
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
"Leave him here. Our law, our wall."
],
[
"a8_rhee",
"...Fine. You'll find him easier to talk to without a Weighing House behind him."
]
]
}
]
},
{
"gain": {
"gold": 1420,
"xp": 5300
}
},
[
"log",
"Rhee came with a choice: talk or take. Their wall has six to eight weeks. He has three kids."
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
"R": "calloway"
},
[
"nar",
"Calloway's office. Rhee, Lio, Penhallow, Varga, {N}. And Mom, because nobody was going to tell her she couldn't."
],
[
"a8_rhee",
"The law only bends one way. Whoever crosses UNINVITED stays. But someone who crosses invited, and asks the Magistra in person, can ask for another."
],
[
"varga",
"And you're inviting him."
],
[
"a8_rhee",
"I'm inviting the boy who beat Ossery. The Magistra will want to see him. Everyone will."
],
[
"varga",
"She'll want to Weigh him."
],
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
"Varga takes Rhee's letter of invitation and holds it in her bare hand. Her eyes close. When they open, she looks tired."
],
[
"varga",
"It's honest. He means it. Whoever wrote the order behind it, in Calder, did not. There are two hands in this paper."
],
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
"I knew that two days ago. I've packed you socks. And the tin. Give him the knife back. He'll want the knife."
],
{
"bg": "room"
},
[
"nar",
"The last night. People keep coming to the laundry door. Nobody arranged it."
],
{
"L": "me",
"R": "bran"
},
[
"bran",
"My cut is still seventy-thirty. You owe me for this trip. I'll be keeping a list."
],
[
"me",
"You always keep a list."
],
[
"bran",
"It's a long list now. Come back and pay it."
],
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"Count everything over there. People. Weights. Chains. When you come back, tell me the numbers. Numbers don't lie as much as Envoys."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Mosse lights the lamp on the laundry gate without touching it. Just by looking. He grins like a boy."
],
[
"a2_mosse",
"Bring your dad back to look at this. He'll say I'm showing off. He'll be right."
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
]
],
"else": [
[
"pia",
"If you don't come back I'm going over there myself. On a barge. Pim already said yes."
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
"Corin, Hanne, Teo and Marrow are coming. Nobody asked them to. Marrow said someone has to count everyone twice. Teo didn't say anything, which is how Teo volunteers."
],
{
"bg": "docks"
},
{
"music": "tense"
},
[
"nar",
"At midnight, before sailing, the harbour bell rings. The Wake is back. And it brought friends. Lots of them. All on chains, all broken loose, all pulling toward the brightest thing on the coast."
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
"bat",
20
],
[
"wraith",
16
]
],
[
[
"spider",
16
],
[
"drake",
4
]
],
[
[
"knight",
10
],
[
"mage",
8
]
],
[
[
"ogre",
4
],
[
"wraith",
16
]
]
],
"ally": "penhallow",
"time": 80,
"tip": "Everything that broke off the First Shore's chains came here. Hold the harbour until dawn so the ship can sail!"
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
"tip": "Boss! A broken chain with something hungry still on the end. Kill it before it gets on the ship!"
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
"Dawn. The harbour is quiet. Penhallow is sitting on a bollard with his coat off, steaming in the cold."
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
"Then I'll do the maths. I'm good at maths. You know that."
],
[
"nar",
"He shakes {N}'s hand. It's the first time. His hand is like a warm stone."
],
{
"gain": {
"gold": 1460,
"xp": 5400
}
},
[
"log",
"The crossing law: uninvited stays, but someone invited can ask the Magistra in person. Rhee invited me. Varga felt two hands in the letter. One isn't honest."
],
[
"log",
"Everyone came to the laundry door. Bran's keeping a list. Corin, Hanne, Teo and Marrow are coming with me. Penhallow holds the wall."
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
"They sail at eight. Mom doesn't wave. She stands on the end of the dock with her arms folded until the ship is too small to see. Pia waves enough for both of them."
],
[
"nar",
"Then the Saltgate gets small. Then the city. Then the drowned roofs of Saltmere slide under the ship, close enough to touch, and the water goes deep and dark."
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
"Tall. Everything is on the cliffs, because the sea there is angry. The rich live at the top. The iron live at the bottom, near the chains."
],
[
"a8_lio",
"And when you step off the ship, they'll Weigh you. Right there on the dock. In front of everyone. Don't let them see how heavy you are."
],
[
"think",
"Keep it small. Hide your real power. I did that for two years. I'm good at it."
],
[
"think",
"I just never wanted to have to do it again."
],
{
"L": "me",
"R": "marrow"
},
[
"nar",
"The second night out, the sea goes flat. Too flat. No wind, no waves, like a pond. The sailors stop talking. Somebody prays in a language {N} doesn't know."
],
[
"marrow",
"I've been on a lot of boats. When sailors go quiet, something's coming."
],
[
"nar",
"Then the water lights up under the ship. Not one light. A field of them. Deep, deep down. Huge and slow, like the sky turned upside down."
],
[
"a8_lio",
"Oh no. We're over the Deep. We're not supposed to be over the Deep. Corvo's chains, they must have dragged us off course."
],
[
"me",
"What's the Deep?"
],
[
"a8_lio",
"Where the light comes from."
],
[
"nar",
"Something rises off the field of light toward the ship. Small, compared to what's below. Still bigger than the ship."
],
{
"music": "battle"
},
{
"battle": {
"id": "c54b1",
"name": "Flat Water",
"area": "docks",
"tier": 30,
"mission": "protect",
"waves": [
[
[
"wraith",
20
],
[
"bat",
20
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
"mage",
10
],
[
"drake",
4
]
]
],
"ally": "hanne",
"protect": "a8_lio",
"tip": "Lights are coming up the sides of the ship. Keep them off the helmsman, or the ship drifts over the Deep!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c54b2",
"name": "The Deepling",
"area": "docks",
"tier": 30,
"mission": "boss",
"waves": [
[
[
"wraith",
16
],
[
"bat",
10
]
]
],
"ally": "corin",
"boss": "a8_deepling",
"tip": "Boss! A small piece of something enormous. It's curious, and curious things this big are dangerous!"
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
"The Deepling breaks. But it doesn't die like the others. It sinks, slowly, back down toward the field of light. And all the way down, it's looking at {N}."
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
"For one second, {N} feels the light below. All of it. Enormous and very old and hurting, like a tooth that's been aching for a hundred years."
],
[
"nar",
"Then the wind comes back, and the ship moves on."
],
{
"bg": "city"
},
{
"music": "tense"
},
[
"nar",
"On the third morning, the First Shore comes up out of the fog. Cliffs. Black, and so tall the top is in the clouds. A city carved into them, row on row, like shelves."
],
[
"nar",
"And down the cliffs, into the sea, thousands of chains. Every one of them glowing, faintly. Every one of them pulling something up from below."
],
{
"L": "me",
"R": "corin"
},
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
"gain": {
"gold": 1500,
"xp": 5500
}
},
[
"log",
"Sailed. Mom didn't wave. Over the Deep: a field of light under the sea, huge and old and hurting. A Deepling came up. It looked at me like it knew me."
],
[
"log",
"Calder: a city carved into black cliffs. Thousands of glowing chains go down into the sea. They're milking the Deep."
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
