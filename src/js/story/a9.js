/* MEASURED - part a9: The First Shore, chapters 55-61. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a9",
"cast": {
"a8_aran": {
"name": "Aran Vey",
"title": "Lamp-man · Weighed: Iron",
"look": {
"hair": "#4a3a2e",
"hairStyle": "long",
"skin": "#d8b090",
"top": "#3a3a34",
"top2": "#6a6a60",
"pants": "#2a2a26",
"eye": "#6fb6d8",
"beard": true
}
},
"a9_sabe": {
"name": "Sabe",
"title": "Iron Row · Chain-breaker",
"look": {
"hair": "#141010",
"hairStyle": "mohawk",
"skin": "#e0b890",
"top": "#3a3430",
"top2": "#7a6a5a",
"pants": "#2a2420",
"eye": "#3a2a20",
"female": true,
"weapon": "fists",
"weaponCol": "#a0a8b0"
}
},
"a9_orrel": {
"name": "Magistra Orrel",
"title": "The First Shore · Weighed: Gold",
"look": {
"hair": "#141418",
"hairStyle": "long",
"skin": "#e8d0c0",
"top": "#1a1a24",
"top2": "#d8c070",
"pants": "#14141c",
"eye": "#8a9ab0",
"female": true
}
},
"a10_seren": {
"name": "Seren Gald",
"title": "Weighed: Gold · The Magistra's ward",
"look": {
"hair": "#c89a40",
"hairStyle": "long",
"skin": "#e6c0a0",
"top": "#2a2430",
"top2": "#e0c060",
"pants": "#1e1a24",
"eye": "#5a4a3a",
"female": true,
"weapon": "sword",
"weaponCol": "#ffe08a"
}
}
},
"bosses": {
"a9_chainbound": {
"name": "Chainbound",
"title": "Ten years on a chain. Loose now.",
"draw": "ogre",
"hp": 28400,
"dmg": 112,
"spd": 95,
"r": 44,
"s": 3.0,
"col": "#4a4a50",
"bul": "#c0c8d8",
"pat": [
"chase",
"slam",
"summon:goblin",
"lunge",
"ring",
"slam"
]
},
"a9_overseer": {
"name": "The Overseer Engine",
"title": "Counts every chain. Punishes every slack one.",
"draw": "golem",
"hp": 29000,
"dmg": 114,
"spd": 60,
"r": 46,
"s": 3.1,
"col": "#6a5a40",
"bul": "#ffd080",
"pat": [
"beam",
"slam",
"summon:goblin",
"ring",
"rain",
"beam"
]
},
"a9_scale3": {
"name": "The Third Scale",
"title": "Brass arms, and nothing in the pans",
"draw": "golem",
"hp": 29600,
"dmg": 116,
"spd": 70,
"r": 44,
"s": 3.0,
"col": "#b89a50",
"bul": "#fff0b0",
"pat": [
"slam",
"spiral",
"ring",
"beam",
"summon:knight",
"slam"
]
},
"a9_yourweight": {
"name": "Your Weight",
"title": "What they would have written",
"draw": "person",
"hp": 30200,
"dmg": 118,
"spd": 150,
"r": 20,
"s": 1.2,
"col": "#9aa0a8",
"bul": "#e8fbff",
"pat": [
"fan",
"teleport",
"spiral",
"rain",
"beam",
"fan"
],
"cast": "a3_mirror"
},
"a10_seren_b": {
"name": "Seren Gald",
"title": "Weighed: Gold · Has never lost",
"draw": "person",
"hp": 30800,
"dmg": 120,
"spd": 165,
"r": 20,
"s": 1.2,
"col": "#2a2430",
"bul": "#ffe08a",
"pat": [
"lunge",
"fan",
"teleport",
"beam",
"lunge",
"spiral",
"ring"
],
"cast": "a10_seren"
},
"a9_hound": {
"name": "The Cliff Hound",
"title": "It hunts whatever falls",
"draw": "wolf",
"hp": 31400,
"dmg": 122,
"spd": 170,
"r": 36,
"s": 2.6,
"col": "#3a3a3a",
"bul": "#c0c0c0",
"pat": [
"chase",
"lunge",
"summon:wolf",
"lunge",
"ring",
"chase"
]
},
"a10_seren_c": {
"name": "Seren Gald",
"title": "Weighed: Gold · Second time",
"draw": "person",
"hp": 32600,
"dmg": 126,
"spd": 175,
"r": 20,
"s": 1.2,
"col": "#2a2430",
"bul": "#ffe08a",
"pat": [
"teleport",
"lunge",
"fan",
"beam",
"spiral",
"lunge",
"ring",
"teleport"
],
"cast": "a10_seren"
},
"a9_ninth": {
"name": "The Ninth Scale",
"title": "It weighs the whole city",
"draw": "golem",
"hp": 33800,
"dmg": 130,
"spd": 55,
"r": 52,
"s": 3.6,
"col": "#c8a850",
"bul": "#fff4c0",
"pat": [
"beam",
"summon:knight",
"spiral",
"slam",
"rain",
"ring",
"beam",
"teleport"
]
}
},
"chapters": [
{
"id": "c55",
"act": 10,
"title": "Weighed",
"req": 50,
"blurb": "A brass scale as big as a house, and the whole city watching. Hide it, or let it read everything?",
"steps": [
{
"title": "Weighed"
},
{
"bg": "docks"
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
"The dock at Calder is carved out of the cliff. Black stone, wet with spray. And in the middle of it, where every ship has to tie up, a scale."
],
[
"nar",
"A brass scale as big as a house. One pan is empty. The other is a round platform with steps up to it."
],
[
"a8_lio",
"Everyone who lands gets Weighed. You stand in the pan. Your light goes into the arm. The arm tips. Gold, brass, tin, or iron. Everyone watches."
],
[
"nar",
"And everyone is watching. Hundreds of people on the cliff stairs. Brass weights and tin weights glinting in the sun. Down at the bottom, by the chains, the iron ones. Grey clothes. Grey faces. Watching hardest."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"At the top of the steps, a girl about seventeen with gold hair and a gold weight. She's not watching the scale. She's watching {N}."
],
[
"a10_seren",
"You're the one who beat Ossery."
],
[
"me",
"He's a good fighter."
],
[
"a10_seren",
"He was my teacher. He's never lost. He wrote me a letter about you. Four pages. He's never written me more than one."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"That's Seren Gald. Weighed gold at sixteen. Highest in fifty years. The Magistra raised her. Don't step on her toes. Actually, don't step near her toes."
],
[
"think",
"Keep it small. Or show them. Everyone on this cliff will know by dinner, either way."
],
{
"choice": [
{
"t": "Keep it small. Weigh tin.",
"set": {
"a9_hid": 1
},
"note": "You hid your light on the Calder scale. It read tin. Seren didn't believe it.",
"steps": [
[
"nar",
"{N} steps onto the pan and pulls everything in, the way he learned in the sewers. One small spark. A wasp, not a hive."
],
[
"nar",
"The arm tips a little. A bell rings once. Tin."
],
{
"L": "me",
"R": "a10_seren"
},
[
"a10_seren",
"Tin. The boy who beat Ossery is tin."
],
[
"a10_seren",
"Liar."
]
]
},
{
"t": "Show them. Let it read what it reads.",
"set": {
"a9_shown": 1
},
"note": "You let the Calder scale read everything. It broke.",
"steps": [
[
"nar",
"{N} steps onto the pan and lets go. All of it. Lances, hornets, the crown, the trails."
],
[
"nar",
"The arm swings down so hard it hits the stop. Then it keeps going. The brass bends. A bell rings, and rings, and cracks."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Seren Gald doesn't move. But her hand closes around her own gold weight, hard."
]
]
}
]
},
[
"nar",
"And then, down at the bottom of the cliff, the chains start to shake. All of them, at once. Like something under the sea just felt the scale move and woke up."
],
[
"nar",
"A chain snaps. On the end of it, something that used to be a man. Ten years on a chain will do that."
],
{
"music": "battle"
},
{
"battle": {
"id": "c55b1",
"name": "Calder Docks",
"area": "docks",
"tier": 30,
"mission": "clear",
"waves": [
[
[
"goblin",
20
],
[
"wraith",
14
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
"drake",
4
]
]
],
"ally": "marrow",
"tip": "The chains are snapping and things are climbing up from the sea. Clear the dock!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c55b2",
"name": "Chainbound",
"area": "docks",
"tier": 30,
"mission": "boss",
"waves": [
[
[
"goblin",
14
],
[
"wraith",
8
]
]
],
"ally": "marrow",
"boss": "a9_chainbound",
"tip": "Boss! Something big broke loose from the chains. It's angry, strong and slow. Take it down!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"When it falls, the crowd on the stairs is very quiet. Then, from the bottom of the cliff, from the iron, someone starts clapping. Just one person. Then more."
],
[
"a10_seren",
"They don't clap for brass. They don't clap for gold. They've never clapped for anyone."
],
[
"a10_seren",
"The Magistra will want to see you. And I want to fight you. Not today. When you've stopped pretending."
],
{
"gain": {
"gold": 1540,
"xp": 5600
}
},
[
"log",
"Calder. Everyone gets Weighed on the dock in front of the whole city. Seren Gald, gold at 16, the Magistra's ward. Ossery was her teacher."
],
[
"log",
"The chains shook when I stepped on the scale. Something under the sea woke up. The iron clapped. Seren wants to fight me."
]
]
},
{
"id": "c56",
"act": 10,
"title": "Iron Row",
"req": 50,
"blurb": "The bottom shelf of Calder. Chains all day. A room full of lamps, and drawings of a boy at four.",
"steps": [
{
"title": "Iron Row"
},
{
"bg": "mine"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Iron Row is the bottom shelf of Calder. Wet stone, no sun, and the sound of chains all day. Thousands of chains, going down into the sea, each one with three or four people winding it."
],
[
"nar",
"A woman with a shaved head and a scarred lip stops {N} at the bottom of the stairs. Her iron weight is wrapped in cloth so it doesn't clink."
],
[
"a9_sabe",
"Sabe. I run things down here, when nobody's looking. You're the one who made the scale ring."
],
[
"a9_sabe",
"You're looking for the lamp-man. Everyone on the Row knows. Come on. He won't come up. He never does."
],
{
"bg": "room"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"A room cut into the cliff. A cot, a stove, and lamps. Dozens of them. Every one cleaned and trimmed and lit. On the wall, pencil drawings. A woman at a washing tub. A boy asleep on sheets. The same boy, again and again, at four."
],
[
"nar",
"A man is sitting with his back to the door, fixing a lamp. Grey in his long hair. When he hears the door he doesn't turn around."
],
[
"a8_aran",
"If it's about the shift, I did the shift. Tell them I did the shift."
],
[
"me",
"Dad."
],
[
"nar",
"The lamp stops in his hands."
],
[
"nar",
"He turns around very slowly, like a man who has heard a voice in his head too many times and doesn't trust it any more."
],
[
"a8_aran",
"...You've got her chin. You've got my everything else. I'm sorry about that."
],
{
"choice": [
{
"t": "Hug him.",
"set": {
"a9_hug": 1
},
"note": "You hugged your dad first. He didn't let go for a long time.",
"steps": [
[
"nar",
"{N} crosses the room in two steps. His dad is thinner than in the drawings Mom kept. He smells like lamp oil. He holds on like the floor might go."
],
[
"a8_aran",
"I thought about this every day. I had a speech. I can't remember any of it."
]
]
},
{
"t": "\"Why did you go?\"",
"set": {
"a9_why": 1
},
"note": "You asked your dad why he left before anything else. He told you.",
"steps": [
[
"me",
"Why did you go?"
],
[
"nar",
"His dad sits down on the cot. He looks at the boy on the wall, then at the man in the door."
],
[
"a8_aran",
"Because I saw lights nobody believed in, and I wanted to be right more than I wanted to be home. That's the truth. It's an ugly one. I've had fourteen years to look at it."
]
]
},
{
"t": "Give him the knife.",
"set": {
"a9_knife": 1
},
"note": "You gave your dad his knife back. He knew it was from Mom.",
"steps": [
[
"nar",
"{N} takes the pocket knife out of the tin and holds it out. His dad looks at it for a long time."
],
[
"a8_aran",
"She kept it. Of course she kept it. She keeps everything that still works."
],
[
"nar",
"He takes it. His hands are shaking. He puts it in his pocket like it was never gone."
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
"a8_aran",
"You shouldn't have come. They don't let people go here. They let them be useful."
],
[
"me",
"Rhee says I can ask the Magistra."
],
[
"a8_aran",
"Then she'll make you climb for it. The Weighing House. Nine Scales. Nobody from the Row has ever got past three."
],
[
"nar",
"A siren howls through the Row. Somewhere above, a great machine starts to grind. Everyone drops what they're doing and runs to their chains."
],
{
"L": "me",
"R": "a9_sabe"
},
[
"a9_sabe",
"The Overseer. It counts the chains. If one goes slack, it comes down to see why. Your little show at the dock made a lot of chains go slack."
],
[
"a9_sabe",
"It's coming down here. For the slack ones. For your dad's."
],
{
"music": "battle"
},
{
"battle": {
"id": "c56b1",
"name": "Slack Chains",
"area": "mine",
"tier": 30,
"mission": "protect",
"waves": [
[
[
"goblin",
20
],
[
"spider",
14
]
],
[
[
"archer",
12
],
[
"goblin",
16
]
],
[
[
"knight",
10
],
[
"spider",
12
]
]
],
"ally": "a9_sabe",
"protect": "a8_aran",
"tip": "The Overseer's crawlers are coming for the slack chains. Keep them off your dad while he gets his chain moving!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c56b2",
"name": "The Overseer Engine",
"area": "mine",
"tier": 31,
"mission": "boss",
"waves": [
[
[
"goblin",
14
],
[
"archer",
8
]
]
],
"ally": "a9_sabe",
"boss": "a9_overseer",
"tip": "Boss! The machine that runs Iron Row came down in person. It's armoured and it never stops counting. Break it!"
}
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
"The Overseer comes apart in a shower of brass gears. Inside it, a lump of grey light. Iron light. The same as inside the Ballast."
],
[
"a9_sabe",
"They're all like that. Every machine in Calder runs on someone from the Row. When you weigh iron long enough, they say you're not using it anyway."
],
[
"nar",
"All down Iron Row, people have stopped winding. They're looking at the broken machine. Then at {N}. Then at each other."
],
[
"a9_sabe",
"You've just made my job much harder and much easier. Climb the Scales, Vey. If you get past three, the Row will follow you anywhere."
],
{
"gain": {
"gold": 1580,
"xp": 5700
}
},
[
"log",
"Iron Row: the bottom of Calder. Thousands of chains into the sea. Sabe runs things when nobody's looking."
],
[
"log",
"Found Dad. Grey in his hair. Drawings of me at four on every wall. 'You shouldn't have come. They don't let people go here.' Every machine here runs on iron light."
]
]
},
{
"id": "c57",
"act": 10,
"title": "The Magistra",
"req": 50,
"blurb": "She's kind. Be careful of that. Nine floors, and nobody from the Row has got past three.",
"steps": [
{
"title": "The Magistra"
},
{
"bg": "tower"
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
"The Weighing House is at the very top of Calder, above the clouds. Nine floors, each one smaller than the last, like a stack of weights."
],
[
"nar",
"Rhee walks {N} up. He hasn't said much since they landed. At the last door, he stops."
],
[
"a8_rhee",
"She'll be kind. Be careful of that."
],
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"Magistra Orrel's room is plain. A desk, two chairs, a window full of sky. She's older than her portrait, younger than her voice. Her weight is gold and very small."
],
[
"a9_orrel",
"Mr Vey. You broke my scale and my Overseer in one day. I've had worse days. Not many."
],
[
"a9_orrel",
"You want your father. The law says he stays. But the law also says anyone can climb the Nine Scales and ask for one thing at the top. Nobody remembers that part. I do."
],
[
"me",
"Just like that?"
],
[
"a9_orrel",
"Nothing is just like that. Nine floors. Each one weighs you a different way. Seren will be climbing too. I'd like to see you both, side by side. I'm curious."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Outside the door, Rhee looks surprised. Not happy. Surprised."
],
[
"a8_rhee",
"She never lets anyone climb. Never. Something's wrong."
],
[
"think",
"Two hands in the letter, Varga said. One honest. One not."
],
{
"bg": "hall"
},
{
"music": "battle"
},
[
"nar",
"Scale One. A round floor that tilts like a plate on a stick. Every step you take, it tips. Things climb up the low side."
],
{
"battle": {
"id": "c57b1",
"name": "Scale One: Balance",
"area": "hall",
"tier": 31,
"mission": "hold",
"waves": [
[
[
"knight",
12
],
[
"goblin",
18
]
],
[
[
"archer",
14
],
[
"knight",
10
]
],
[
[
"mage",
10
],
[
"golem",
4
]
]
],
"ally": "corin",
"time": 60,
"tip": "The floor tips toward whoever's heavier. Hold the middle so it stays level!"
}
},
[
"nar",
"Scale Two. A corridor of brass guards, each one weighing you as you pass. Fight through, and don't let them pin you."
],
{
"battle": {
"id": "c57b2",
"name": "Scale Two: Toll",
"area": "hall",
"tier": 31,
"mission": "clear",
"waves": [
[
[
"knight",
16
],
[
"archer",
12
]
],
[
[
"golem",
5
],
[
"knight",
10
]
],
[
[
"mage",
12
],
[
"knight",
10
]
]
],
"ally": "corin",
"tip": "Brass guards line the hall. Fight your way through to the next stair!"
}
},
{
"music": "boss"
},
[
"nar",
"Scale Three. An empty room. A pair of brass pans on long arms, hanging from the ceiling. As {N} walks in, the arms unfold."
],
{
"battle": {
"id": "c57b3",
"name": "The Third Scale",
"area": "hall",
"tier": 31,
"mission": "boss",
"waves": [
[
[
"knight",
12
],
[
"mage",
6
]
]
],
"ally": "corin",
"boss": "a9_scale3",
"tip": "Boss! Nobody from Iron Row has ever got past this one. Be the first."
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
"The Third Scale folds up and goes still. Somewhere far below, a sound comes up the cliff. It takes {N} a second to work out what it is."
],
[
"nar",
"Iron Row. Cheering."
],
[
"corin",
"They're cheering for floor three. Someone must be watching from the windows and shouting it down."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"On the stairs to Scale Four, Seren Gald is waiting. She's not out of breath. She hasn't got a scratch."
],
[
"a10_seren",
"Three floors. Good. I did all nine when I was fifteen. The Magistra wanted to see if I could."
],
[
"me",
"And?"
],
[
"a10_seren",
"And I could. See you on six."
],
{
"gain": {
"gold": 1620,
"xp": 5800
}
},
[
"log",
"Magistra Orrel: kind, calm, and she remembers the old law. Anyone who climbs the Nine Scales can ask for one thing. Rhee says she never lets anyone climb."
],
[
"log",
"Scales one, two and three done. Iron Row was cheering. Seren did all nine at fifteen. 'See you on six.'"
]
]
},
{
"id": "c58",
"act": 10,
"title": "Nine Scales",
"req": 50,
"blurb": "Scale Four weighs what you think of yourself. Scale Six is Seren Gald.",
"steps": [
{
"title": "Nine Scales"
},
{
"bg": "hall"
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
"Scale Four. A dark room. A mirror on every wall. And in the middle, a single sheet of paper on a stand."
],
[
"nar",
"It's a Measuring form. The old kind, from home. Filled in, in a clerk's handwriting. VEY. E-MINUS. PROJECTILE. NEGLIGIBLE."
],
[
"hanne",
"How do they have that? That's a Registry form."
],
[
"me",
"It's not a form. It's what I think I weigh."
],
[
"nar",
"The ink on the paper lifts off. It stands up. It looks like him. Thinner. Greyer. Exactly what they wrote."
],
{
"music": "boss"
},
{
"battle": {
"id": "c58b1",
"name": "Scale Four: Your Weight",
"area": "hall",
"tier": 32,
"mission": "duel",
"boss": "a9_yourweight",
"tip": "Boss! You're fighting what they wrote about you. It knows all your moves. It just doesn't know you grew."
}
},
{
"music": "tense"
},
[
"nar",
"Scale Five. The floor is a slope that gets steeper every second. At the top, a door. Behind you, nothing."
],
{
"battle": {
"id": "c58b2",
"name": "Scale Five: The Slope",
"area": "hall",
"tier": 32,
"mission": "escape",
"waves": [
[
[
"knight",
14
],
[
"goblin",
20
]
],
[
[
"golem",
5
],
[
"archer",
14
]
],
[
[
"mage",
12
],
[
"knight",
12
]
]
],
"ally": "teo",
"time": 60,
"tip": "The floor is tilting! Fight your way up to the door before it gets too steep!"
}
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Scale Six. A circle of sand. Seren Gald in the middle of it, sword already out, gold light running down the blade like water."
],
[
"a10_seren",
"On Scale Six, two climbers fight. The winner goes up. The loser goes home."
],
[
"a10_seren",
"Stop pretending. I want to see all of it."
],
{
"music": "boss"
},
{
"battle": {
"id": "c58b3",
"name": "Scale Six: Seren Gald",
"area": "arena",
"tier": 32,
"mission": "duel",
"boss": "a10_seren_b",
"canLose": true,
"tip": "Boss! The best fighter on the First Shore. She's very, very fast. It's okay if you lose this one."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
{
"if": "lost_c58b3",
"then": [
[
"nar",
"{N} is on his back in the sand. Seren's sword is resting on his collar. She's breathing hard. That seems to surprise her."
],
[
"a10_seren",
"Gold doesn't lose. Come back when you're heavier."
],
[
"nar",
"She walks away. But at the door she stops, and doesn't turn around."
],
[
"a10_seren",
"...You were holding back again. On the last bit. Why?"
]
],
"else": [
[
"nar",
"{N} is standing. Barely. Seren is on one knee, her sword in the sand. Then, before the judge can ring the bell, she gets up, steps in, and puts him down with one move he's never seen."
],
[
"a10_seren",
"That's not a fight win. That's a Weighing win. The bell decides. I was gold before the bell. I'm gold after."
],
[
"a10_seren",
"Come back when you're heavier."
],
[
"nar",
"At the door she stops, and doesn't turn around."
],
[
"a10_seren",
"...That last bit. You had me. Why did you hold back?"
]
]
},
[
"think",
"Because hurting people who are just doing what they were told is what the lamps did. I don't want to be a lamp."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio helps him down the stairs. Six floors down. Every step hurts."
],
[
"a8_lio",
"Nobody's got past three from the Row. You got to six. That's not a loss down there. Listen."
],
[
"nar",
"From far below, Iron Row is still cheering."
],
{
"gain": {
"gold": 1660,
"xp": 5900
}
},
[
"log",
"Scale Four: fought what they wrote about me. E-minus. It didn't know I grew. Scale Five: a slope. Scale Six: Seren Gald."
],
[
"log",
"Seren beat me. 'Come back when you're heavier.' She asked why I held back. Iron Row is still cheering."
]
]
},
{
"id": "c59",
"act": 10,
"title": "Heavier",
"req": 50,
"blurb": "Dad has a story about a spark in a jar. Sabe has chain ledges and no mercy.",
"steps": [
{
"title": "Heavier"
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
"Dad cleans his cuts with lamp oil and a rag, very carefully, the way he cleans glass."
],
[
"a8_aran",
"You fight like your mother argues. You let them talk until they're tired, then you say one thing and it's over."
],
[
"a8_aran",
"But you hold back at the end. Every time. Sabe watched from the window. She says it's like watching someone carry soup."
],
[
"me",
"Penhallow said that too."
],
[
"a8_aran",
"Then it's true. Why?"
],
[
"me",
"Because when I was small, they wrote E-minus and I believed them. Then I got big and I didn't want anyone to see. I still don't. Even when it's safe."
],
[
"nar",
"His dad is quiet for a long time."
],
[
"a8_aran",
"When you were a baby, the Saltgate stone was warm all winter. I was lamp-man. Some nights it was so full it leaked. Little sparks, coming off the black stone like steam."
],
[
"a8_aran",
"I brought one home in a jar. For you. To look at. You reached in and grabbed it before I could stop you. You laughed. It went into your hand and didn't come out."
],
[
"think",
"Wait."
],
[
"a8_aran",
"I always wondered if that's why. Why you'd be different. I never told anyone. Who'd believe a lamp-man with a jar?"
],
{
"bg": "mine"
},
{
"L": "me",
"R": "a9_sabe"
},
[
"a9_sabe",
"You lost to gold. Good. Now you know how heavy gold is. Come and learn how heavy iron is."
],
[
"nar",
"Sabe trains him on the chain-ledges at the bottom of the cliff, where one slip is the sea. No knacks. Just timing. Chains swing past and you move between them."
],
[
"a9_sabe",
"Iron has nothing, so iron learns to use everything. The wind. The chains. The other person's weight. Gold never learns that. Gold never has to."
],
[
"a9_sabe",
"And you. Stop being scared of being seen. Down here, being seen is how people know they're not alone."
],
[
"nar",
"At dusk, something comes up the cliff from the sea. Long legs, many of them. It hunts whatever falls."
],
{
"music": "battle"
},
{
"battle": {
"id": "c59b1",
"name": "Chain Ledges",
"area": "mine",
"tier": 32,
"mission": "survive",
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
"wolf",
12
],
[
"spider",
14
]
],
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
"wolf",
14
],
[
"knight",
8
]
]
],
"ally": "a9_sabe",
"time": 75,
"tip": "Sabe's training run. The chains are swinging and things keep climbing. Survive until the shift bell!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c59b2",
"name": "The Cliff Hound",
"area": "mine",
"tier": 32,
"mission": "boss",
"waves": [
[
[
"wolf",
12
],
[
"spider",
8
]
]
],
"ally": "a9_sabe",
"boss": "a9_hound",
"tip": "Boss! The thing that hunts the ledges. Don't hold back this time. Let Iron Row see all of it."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"That night, Iron Row is full of fires and people talking too loud. Someone is singing. Nobody remembers when someone last sang down here."
],
[
"nar",
"At the edge of the firelight, someone in a dark cloak, gold hair tucked in. She's come down nine hundred steps alone. Nobody from the top ever comes down."
],
[
"a10_seren",
"I watched you on the ledges. Who taught you to fight like that? Nobody teaches iron."
],
[
"me",
"Iron does. Sit down."
],
[
"nar",
"She doesn't. Then she does. Someone hands her a cup. She looks at it like it might be poison. It's soup."
],
[
"a10_seren",
"I've never been down here. Do you know that? I'm seventeen. I've been gold for a year and the top for my whole life, and I didn't know people sang."
],
{
"gain": {
"gold": 1700,
"xp": 6000
}
},
[
"log",
"Dad brought home a spark from the leaking Saltgate stone when I was a baby. I grabbed it. It went into my hand and stayed. Maybe that's why I grow."
],
[
"log",
"Sabe trained me on the chain ledges. Iron uses everything. Seren came down nine hundred steps to Iron Row. She'd never heard anyone sing."
]
]
},
{
"id": "c60",
"act": 10,
"title": "Scale Seven",
"req": 50,
"blurb": "Put in what you can't live without. Then Seren again, and no holding back.",
"steps": [
{
"title": "Scale Seven"
},
{
"bg": "hall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"The Magistra is waiting at the bottom of the Weighing House when {N} comes back. Iron Row came with him. Hundreds of them, up the nine hundred steps, standing outside in the rain."
],
[
"a9_orrel",
"You lost on Six. The law says you go home."
],
[
"me",
"The law says the loser goes home. It doesn't say for how long. I went home. I slept. I'm back."
],
[
"nar",
"The Magistra smiles. It isn't a nice smile or a nasty one. It's the smile of someone who wrote that law and forgot the gap."
],
[
"a9_orrel",
"Go on, then."
],
[
"nar",
"Scale Seven. A room with one big scale in it, and a sign in old letters. PUT IN WHAT YOU CAN'T LIVE WITHOUT. If the arm tips, the door opens."
],
{
"choice": [
{
"t": "Put in Dad's drawing.",
"set": {
"a9_put_drawing": 1
},
"note": "On Scale Seven you put in Dad's drawing of you on the Tuesday sheets.",
"steps": [
[
"nar",
"{N} lays the drawing in the pan. The little boy asleep on the sheets. The arm tips straight down. The door opens."
]
]
},
{
"t": "Put in your old papers.",
"set": {
"a9_put_papers": 1
},
"note": "On Scale Seven you put in your old papers. E-minus. They were heavier than you thought.",
"steps": [
[
"nar",
"{N} lays his old papers in the pan. E-minus, soft at the folds. He expects nothing. The arm tips down so hard the chain rattles. The door opens."
],
[
"think",
"Heavier than I thought. They always were."
]
]
},
{
"t": "Put in nothing. Step in yourself.",
"set": {
"a9_put_self": 1
},
"note": "On Scale Seven you stepped into the pan yourself. The arm didn't move. Then the door opened anyway.",
"steps": [
[
"nar",
"{N} steps into the pan himself. The arm doesn't move. Not at all."
],
[
"nar",
"Then, slowly, the door opens anyway. Like whoever built this test had never seen anyone answer it that way and didn't know what to do."
]
]
}
]
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Scale Eight. The circle of sand again. Seren Gald in the middle. No cloak. Gold weight on its chain. She looks like she didn't sleep."
],
[
"a10_seren",
"I came down to the Row. I heard them sing. Then I came back up, and I couldn't stop hearing it."
],
[
"a10_seren",
"Don't hold back this time. If you hold back, I'll know, and I'll never forgive you."
],
[
"me",
"Okay."
],
{
"music": "boss"
},
{
"battle": {
"id": "c60b1",
"name": "Scale Eight: Seren Gald",
"area": "arena",
"tier": 33,
"mission": "duel",
"boss": "a10_seren_c",
"tip": "Boss! Rematch. She's faster than last time and so are you. Don't hold back. Not even at the end."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"This time, at the end, {N} doesn't hold back. Seren goes down and stays down. The bell rings. The whole Weighing House goes silent."
],
[
"nar",
"Then, through the windows, from nine hundred steps below, Iron Row. Not cheering. Singing."
],
[
"nar",
"Seren lies in the sand and looks at the ceiling. Then she starts to laugh. She can't stop."
],
[
"a10_seren",
"I lost. I LOST. I've never... nobody ever let me... oh, that's so much lighter."
],
[
"a10_seren",
"Go on. Nine's yours. I want to see her face."
],
{
"choice": [
{
"t": "\"Come up with me.\"",
"set": {
"a9_seren_up": 1
},
"note": "You asked Seren to climb Nine with you. She came.",
"steps": [
[
"me",
"Come with me. You know this place better than me."
],
[
"nar",
"Seren looks at his hand. Then she takes it, and he pulls her up, and for the first time she looks seventeen."
]
]
},
{
"t": "\"Go down to the Row. Tell them yourself.\"",
"set": {
"a9_seren_row": 1
},
"note": "You asked Seren to go down and tell the Row. She went, gold weight and all.",
"steps": [
[
"me",
"Go down to the Row. Tell them what happened. From you, it'll mean something."
],
[
"a10_seren",
"They'll throw things."
],
[
"me",
"Probably soup. It's good soup."
]
]
}
]
},
[
"nar",
"Scale Nine's door is already open. There's no stair behind it. Just a window. Floor to ceiling. Looking straight down, through the clouds, through the sea, to a field of light so big it goes past the edge of the world."
],
[
"nar",
"The Deep. And standing at the window, with her back to him, Magistra Orrel."
],
{
"gain": {
"gold": 1740,
"xp": 6100
}
},
[
"log",
"Came back after losing. The law didn't say for how long. Scale Seven: put in what you can't live without."
],
[
"log",
"Scale Eight: beat Seren. Didn't hold back. She laughed. 'That's so much lighter.' The ninth door opens onto a window over the Deep. Orrel is waiting."
]
]
},
{
"id": "c61",
"act": 10,
"title": "The Ninth Scale",
"req": 50,
"blurb": "A window over the Deep, and the Magistra's plan for the end of the world.",
"steps": [
{
"title": "The Ninth Scale"
},
{
"bg": "tower"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"a9_orrel",
"Do you know what you're looking at, Mr Vey?"
],
[
"me",
"The Deep. Where the light comes from."
],
[
"a9_orrel",
"Where ALL light comes from. Yours, mine, your mother's lamp sparks. Everyone born on any shore gets a little of it. When they die, it goes back. Down into the sea, and home."
],
[
"a9_orrel",
"Calder found it four hundred years ago. We put chains in it. We drink from it. We're the strongest people on any shore because of it."
],
[
"a9_orrel",
"And it is dying. It has been dying for a hundred years. That's what your storms are. That's what your seams were. It thrashes. Every coast feels it."
],
[
"think",
"The seams. The hits on the wall. The October Sea. All of it."
],
[
"a9_orrel",
"When it dies, every coast drowns. Every wall breaks at once. Yours too."
],
[
"me",
"Then take the chains out. Let it heal."
],
[
"a9_orrel",
"Calder can't live without the chains. And it won't heal. It's too late. When it goes, someone has to be there to hold all its light. Or it all goes to waste, and we all drown in the dark."
],
[
"a9_orrel",
"I've been getting ready for forty years. The Weighing House is a scale. Every weight in the city is a little chain to it. I hold a pinch of everyone. When the Deep dies, I'll hold the rest."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee is in the doorway. He has heard all of it. His face is grey."
],
[
"a8_rhee",
"Our wall. You told me it was failing because of the sea."
],
[
"a9_orrel",
"It's failing because I'm drawing from it, Kaspar. I needed a reason for you to sail. You needed a reason to bring me the boy who broke a scale. You did very well."
],
[
"think",
"Two hands in the letter."
],
{
"L": "me",
"R": "a9_orrel"
},
[
"a9_orrel",
"Ask your one thing, Mr Vey. I keep my word. Ask for your father. Then step on the ninth scale. I'd like to know what a boy with a piece of the Deep in his hand weighs."
],
[
"me",
"How do you know about that?"
],
[
"a9_orrel",
"Because the Deep knows. It's been reaching for you since you got on that ship."
],
[
"me",
"My one thing: Aran Vey goes home. With me. Today."
],
[
"a9_orrel",
"Granted. Now step on."
],
[
"nar",
"The whole top floor is the ninth scale. The floor itself is the pan. And it's already moving. It doesn't wait for {N} to step on. It reaches for him."
],
{
"music": "boss"
},
{
"battle": {
"id": "c61b1",
"name": "The Ninth Scale",
"area": "tower",
"tier": 33,
"mission": "boss",
"waves": [
[
[
"knight",
14
],
[
"mage",
8
]
]
],
"ally": "a8_rhee",
"boss": "a9_ninth",
"tip": "Final boss of the act! The scale that weighs the whole city. It's trying to weigh YOU. Break it before it reads what's in your hand!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"The ninth scale cracks down the middle. The Magistra doesn't look upset. She looks interested."
],
[
"a9_orrel",
"It couldn't read you. It's read everyone for four hundred years. Interesting."
],
[
"a9_orrel",
"Take your father. Go home. You'll be back. Everything comes back to the Deep in the end."
],
{
"bg": "docks"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"They leave that night. Dad. Lio, who walks onto the ship with no weight at all around his neck. And Rhee, who stands at the rail and doesn't look back at Calder once."
],
{
"if": "a9_seren_up",
"then": [
[
"nar",
"Seren comes to the dock to see them off. She has taken her gold weight off. She holds it in her fist."
]
],
"else": [
[
"nar",
"Seren comes to the dock to see them off. Her hair smells of the Row's fires. She has taken her gold weight off. She holds it in her fist."
]
]
},
[
"a8_aran",
"The Deep's dying, son. I've listened to it from the bottom of the cliff for fourteen years. It isn't angry. It's tired."
],
[
"nar",
"Then, under the ship, the whole sea lights up. One huge pulse, like a heartbeat. Every chain on the cliff jerks at once."
],
[
"nar",
"And from very deep, very far, {N} hears something. Not a word. A feeling. The same one he had when he grabbed a spark in a jar."
],
[
"think",
"It's calling me."
],
{
"gain": {
"gold": 1800,
"xp": 6300
}
},
[
"log",
"All light comes from the Deep, and goes back when you die. Calder chains it and drinks it. It's dying. When it dies, every coast drowns."
],
[
"log",
"Orrel lied to Rhee: their wall fails because she draws from it. She plans to hold all the Deep's light when it dies. The ninth scale couldn't read me. Dad is free. The Deep is calling me."
]
]
}
],
"jobs": [
{
"id": "j_a9_chains",
"tip": "Help Iron Row hold their chains steady while the Deep thrashes.",
"name": "Steady Chains",
"giver": "a9_sabe",
"req": 50,
"area": "mine",
"tier": 31,
"mission": "hold",
"time": 60,
"waves": [
[
[
"goblin",
20
],
[
"spider",
14
]
],
[
[
"wolf",
12
],
[
"archer",
12
]
],
[
[
"knight",
10
],
[
"goblin",
14
]
]
],
"boss": null,
"reward": {
"gold": 980,
"xp": 2900
},
"intro": [
[
"a9_sabe",
"The Deep's restless. Chains are jumping. Hold a ledge with us. You don't get paid. Fine, you get paid. Iron pays in soup."
]
]
},
{
"id": "j_a9_seren",
"tip": "Seren wants to spar. Properly. No bell, no Weighing.",
"name": "No Bell",
"giver": "a10_seren",
"req": 50,
"area": "arena",
"tier": 32,
"mission": "duel",
"time": 0,
"waves": [],
"boss": "a10_seren_b",
"reward": {
"gold": 1000,
"xp": 3000
},
"intro": [
[
"a10_seren",
"No bell. No scale. No Magistra. Just us. I want to know what it's like to fight for fun."
]
]
}
],
"pits": []
});})();
