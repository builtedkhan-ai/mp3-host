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
"s": 3,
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
"s": 3,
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
"lives": true,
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
"lives": true,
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
"bg": "calder"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_lio"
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
"Before they land, Rhee comes to the rail in his best coat. Every brass button has been polished. He looks like a man going to a funeral who is trying to look like he's going to a wedding."
],
[
"a8_rhee",
"A few rules. Don't touch anyone's weight. Ever. Don't look iron in the eye on the upper steps; it gets them in trouble. Don't say 'please' to brass. They'll think you're tin. Say it to iron. They'll think you're mad. Say it anyway. I'd like to see that."
],
[
"me",
"Any rules about the Magistra?"
],
[
"a8_rhee",
"Nobody has seen her in seven years except the Gold Council. She sends letters. Very good letters. Very kind ones. I have eleven of them. I keep them in a box."
],
[
"nar",
"He says it like it's a normal thing to say. Then he hears himself say it, and he goes quiet."
],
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
{"panel":[{"bg":"calder","foe":"scale","cam":"up","cap":"A brass scale as big as a house.","grade":"dark"},{"bg":"calder","who":"a10_seren","side":"r","cam":"in","cap":"She isn't watching the scale. She's watching him."},{"bg":"calder","foe":"chains","cam":"shake","fx":"sea","sfxw":"CLANG","sfxc":"#9fd0ff","cap":"At the bottom of the cliff, the chains start to shake.","grade":"night","sfxpos":"br"}]},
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
"area": "calder",
"tier": 30,
"mission": "clear",
"waves": [
[
[
"chainbound",
20
],
[
"wraith",
14
]
],
[
[
"goldguard",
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
"area": "calder",
"tier": 30,
"mission": "boss",
"waves": [
[
[
"chainbound",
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
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Then the gold guards come down the steps in two lines, in white coats with gold cord. Each one has a heavy brass weight on a short chain, and they carry them in their fists like clubs. That's what they're for, it turns out."
],
[
"nar",
"The captain of the guard looks at {N} the way you look at a horse you might buy."
],
{
"if": "a9_shown",
"then": [
[
"crowd",
"The Weighing House has asked for you. Now. You'll come up with us. Your friends can find their own way."
],
[
"me",
"My friends come with me."
],
[
"crowd",
"Iron and tin don't climb past the fourth terrace without a pass. Rules."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"I'm a Lieutenant of the Saltgate Watch. I don't know what I weigh. I've never asked. I'm coming up."
],
[
"nar",
"The captain looks at Corin. Then at the crowd, who are all watching. Then at the cracked bell on the scale. He doesn't want a fight in front of the whole city. He wants one somewhere quieter."
],
{
"music": "battle"
},
{
"battle": {
"id": "c55b3a",
"name": "The Fourth Terrace",
"area": "calder",
"tier": 30,
"mission": "clear",
"waves": [
[
[
"goldguard",
16
],
[
"archer",
10
]
],
[
[
"goldguard",
14
],
[
"weigher",
6
]
],
[
[
"goldguard",
18
]
]
],
"ally": "corin",
"tip": "Halfway up the nine hundred steps, out of sight of the crowd, the gold guards decide to 'escort' you properly. Clear the terrace!"
}
},
{
"music": "story"
},
[
"nar",
"When it's over, the captain sits on a step with his brass weight in his lap, looking at it like it betrayed him."
],
[
"crowd",
"...Tell the Weighing House you were delayed."
]
],
"else": [
[
"crowd",
"Tin. Tin goes to the tin lodging house on the sixth terrace. Tin doesn't need an escort. Move along, tin."
],
[
"nar",
"They walk away laughing. Seren doesn't laugh. She watches {N} go all the way up the first flight of steps, and doesn't blink once."
],
[
"nar",
"On the sixth terrace, in the narrow street outside the tin lodging house, a little boy bumps into {N} and runs. A second later, Dad's knife isn't in his pocket."
],
[
"me",
"Hey!"
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"Rat gang. Tin kids. They sell to iron. Don't chase them into the alleys. Nobody comes out of the alleys. ...You're chasing them into the alleys."
],
{
"music": "battle"
},
{
"battle": {
"id": "c55b3b",
"name": "Sixth Terrace Alleys",
"area": "calder",
"tier": 30,
"mission": "escape",
"waves": [
[
[
"goblin",
18
],
[
"archer",
10
]
],
[
[
"wolf",
12
],
[
"goblin",
14
]
],
[
[
"chainbound",
6
],
[
"goblin",
14
]
]
],
"ally": "marrow",
"time": 60,
"tip": "Chase the rat gang through the alleys of the sixth terrace and get Dad's knife back! Their friends are not friendly."
}
},
{
"music": "story"
},
[
"nar",
"At the end of the alley, the little boy is cornered against a wall with the knife held out in front of him. He's maybe eight. He's shaking. His weight is tin, on a bit of string."
],
[
"me",
"That's my dad's. He's iron. He works the Ninth Chain. I came a long way to give it back to him."
],
[
"nar",
"The boy looks at the knife. Then at {N}. Then he holds it out, handle first, very politely, the way you're taught."
],
[
"crowd",
"...The singer? The singer's your dad? He gives us bread sometimes. Sorry. Sorry."
]
]
},
{
"L": "me",
"R": "a8_lio"
},
{
"bg": "calder"
},
{
"L": "me",
"R": "marrow"
},
[
"nar",
"On the long climb up through the terraces, they pass the water stairs. A narrow stone staircase that goes all the way from the sea to the top of the cliff, with a gutter running down one side. Up and down it, all day long, go iron kids. Eight, nine, ten years old. Each one with two buckets on a pole across their shoulders."
],
[
"nar",
"They carry water up to the gold houses. The gold houses have no pipes. Pipes, Lio says, are for people who can't afford children to carry things."
],
[
"nar",
"Marrow stops on the stairs. A girl of about nine is sitting on a step with her buckets beside her, rubbing her shoulder. One bucket has tipped. Half the water is running down the gutter."
],
[
"nar",
"Marrow doesn't say anything. She picks up the pole, both buckets, and puts it across her own shoulders. Forty years on the Saltgate. She doesn't even bend."
],
[
"marrow",
"Where to?"
],
[
"nar",
"The girl stares at her. Then she points. Up. A long way up. Marrow nods and starts climbing. The girl runs after her, holding the empty bucket handle, as if she might be asked to take it back at any moment."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"People are going to talk about that for a week. Somebody with no weight carrying water for iron. They won't know what it means."
],
[
"me",
"It means her shoulder hurt."
],
[
"a8_lio",
"...Here, nothing means only that."
],
[
"nar",
"By evening, they're up on a high terrace. Lio takes {N} to the edge, where a low wall looks out over the whole city."
],
[
"nar",
"Calder at sunset. The gold houses at the top catch the last light and glow. Below them, brass. Then tin, crowded and smoky. Then, a long way down, in the shadow of the cliff where the sun never gets, Iron Row. Lamps coming on, one by one."
],
[
"nar",
"And one row of lamps, near the very bottom, comes on all at once. Dozens of them. Neatly. Like someone has been doing it every night for a long time and is very good at it."
],
[
"a8_lio",
"That's his. The lamp-man. He lights the whole bottom row every night. Nobody asked him to. Nobody pays him."
],
[
"think",
"Dad. That's Dad. Right there."
],
[
"nar",
"{N} is already moving. Lio grabs his sleeve with both hands and hangs on."
],
[
"a8_lio",
"Not tonight. Gold patrols go down the Row after dark. Anyone without a pass gets taken up to the cells. You'll find him tomorrow. He'll be there tomorrow. He's been there fourteen years. One more night."
],
[
"nar",
"{N} stands at the rail with Lio still hanging on his sleeve, and watches the bottom row of lamps until his eyes water from the wind. He doesn't move until every one of them is lit."
],
{
"choice": [
{
"t": "Go down tonight.",
"note": "You wanted to go down to Iron Row that same night. Lio talked you into waiting until morning.",
"steps": [
[
"me",
"I'm going down. Tonight."
],
[
"a8_lio",
"Nine hundred steps, in the dark, past the gold guards' night patrol, to a part of the city where nobody knows you and everyone owes someone money? ...Okay. Fine. Tomorrow. First light. I'll take you myself."
],
[
"me",
"Tonight."
],
[
"a8_lio",
"He's waited fourteen years. He can wait eight hours. He'll want to see you in the light, Vey. Trust me. Let him see your face."
]
]
},
{
"t": "Just watch the lamps.",
"note": "You watched Dad's lamps come on from the high terrace until the last one was lit.",
"steps": [
[
"nar",
"{N} doesn't say anything. He leans on the wall and watches the lamps at the bottom of the cliff until the last one is lit. Lio stands next to him and doesn't say anything either. He's getting good at that."
],
[
"think",
"Fourteen years. Every night. For nobody."
],
[
"think",
"For us, maybe. In case."
]
]
}
]
},
{
"gain": {
"gold": 1540,
"xp": 5600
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
"R": "hanne"
},
[
"nar",
"Late that night, Hanne sits cross-legged on the floor of their room with her notebook, doing what Isolde asked. Counting."
],
[
"hanne",
"Weights I saw today. Gold: forty-one. Brass: about six hundred. Tin: I stopped at two thousand. Iron: I can't count iron. Iron doesn't come up the steps. Iron is just... underneath. Like the foundations of a house."
],
[
"hanne",
"Gold guards on the dock: twenty. On the steps: one every two terraces. Chains I could see from the high wall: four thousand, one hundred and something. I lost count when the sun went down."
],
[
"me",
"And how many people did you see smile?"
],
[
"nar",
"Hanne looks up, surprised. Then she looks back at her notebook, and goes through the pages, slowly, one at a time."
],
[
"hanne",
"...I didn't count that. Why didn't I count that?"
],
[
"hanne",
"Gold, none. Brass, a few. At each other. Tin, some. Kids, mostly. Iron..."
],
[
"hanne",
"Iron, when you stepped off the scale. All of them. At once. I didn't write it down because I didn't know it was a number."
],
[
"nar",
"She writes it down now. At the top of a clean page. 'Smiles.' And under it, carefully: 'Iron: all.'"
],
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
"bg": "ironrow"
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
{"panel":[{"bg":"room","cap":"Dozens of lamps. Every one cleaned and lit.","fx":"glow"},{"bg":"room","who":"me","side":"l","say":"Dad."},{"bg":"room","who":"a8_aran","side":"r","cap":"Fourteen years. He turns around slowly.","fx":"glow"}]},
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
"nar",
"The walls are covered in drawings. Pencil, on scraps of sailcloth and the backs of work tickets, pinned up with nails. All of them are of a boy. A boy of five, on a wall, waving. A boy of seven, fishing. A boy of ten, tall and gangly, standing on a laundry step with his hands in his pockets."
],
[
"nar",
"None of them look quite like {N}. They look like guesses. Careful, loving guesses. In the corner of each one, a date, and a number. A height. Four foot one. Four foot five. Five foot two."
],
[
"a8_aran",
"I didn't know what you'd look like. So I guessed. Every year on your birthday. I was always wrong. Look at you. I was wrong by a foot."
],
[
"nar",
"He looks at the drawing of the boy of sixteen, near the door. Then at {N}. Then back at the drawing. He reaches up and takes it off its nail, very slowly, and crumples it in his fist."
],
[
"a8_aran",
"Don't need that one now."
],
[
"nar",
"{N} looks round the room at all the guesses of himself. Fourteen of them. Then he picks up a pencil stub from the table and, on the back of a work ticket, draws Dad. Badly. A tall stick man with a lamp. He pins it up where the crumpled one used to be."
],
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
"area": "ironrow",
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
"goldguard",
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
"area": "ironrow",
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
"That night, they sit in Dad's room, on the cot and the floor, with every lamp lit. Hanne is looking at the drawings on the wall one by one, with her nose almost touching them. Teo is asleep against the door, which means he thinks the door is important."
],
[
"nar",
"Dad keeps looking at {N}. Not staring. Just checking. Like you check a pot on the stove."
],
[
"a8_aran",
"How's your mother?"
],
[
"me",
"Angry. Happy. Both. She ironed one shirt three times."
],
[
"a8_aran",
"...That's her. The ironing. Yes. That's her."
],
[
"a8_aran",
"And Pia? I left when she was so small. She fit in a laundry basket. Literally. We used a laundry basket."
],
{
"choice": [
{
"t": "\"She's fierce. She makes rules.\"",
"note": "You told Dad about Pia's rules. He made you say every one of them.",
"steps": [
[
"me",
"She's fourteen. She's fierce. She makes rules. Rule one: I come home."
],
[
"a8_aran",
"What's rule two?"
],
{
"if": "a6_pia_rules",
"then": [
[
"me",
"Rule two: I bring you home."
]
],
"else": [
[
"me",
"She hasn't told me rule two yet. She's saving it."
]
]
},
[
"nar",
"Dad laughs. It comes out of him rusty, like a door that hasn't been opened in a long time. Then he puts his hand over his eyes and doesn't take it away for a while."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "\"She draws. Like you.\"",
"note": "You told Dad Pia draws. He went very quiet and then asked what she draws.",
"steps": [
[
"me",
"She draws. All the time. Like you. Walls and people and boats."
],
[
"a8_aran",
"...What does she draw? People? What people?"
],
[
"me",
"Everyone. Mom. Me. Bran. She did a picture of the wall with everyone on it. Two thousand little gold dots."
],
{
"if": "a8_pack_drawing",
"then": [
[
"nar",
"{N} takes Pia's drawing out of his bag and unfolds it. Dad takes it in both hands. He looks at it for a long time. He finds every face. Then he finds a little figure at the edge, very small, standing on a boat, far out on the crayon sea."
],
[
"a8_aran",
"...That's me. She put me on it. She doesn't even know what I look like. She put me on it anyway."
]
],
"else": [
[
"nar",
"Dad goes quiet. Then he picks up a pencil and a scrap of paper and starts drawing, without looking down, a girl he's never seen, guessing her face from {N}'s and Mom's."
]
]
}
],
"add": {
"a8_family": 1
}
},
{
"t": "\"Ask her yourself. When you're home.\"",
"note": "You told Dad to ask Pia himself, at home. He said 'home' quietly, like trying a word in a new language.",
"steps": [
[
"me",
"Ask her yourself. When you're home. She'll tell you everything. She'll never stop."
],
[
"a8_aran",
"...Home."
],
[
"nar",
"He says it quietly, like someone trying a word in a language he used to speak and has nearly forgotten."
]
],
"add": {
"a8_family": 1
}
}
]
},
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"{N} takes the bone-handled knife out of his pocket. The one Mom gave him. The one the rat kid nearly stole. He holds it out."
],
[
"me",
"Mom said to give you this. She said you'd know."
],
[
"nar",
"Dad doesn't take it. He just looks at it, in {N}'s hand, for a long time. His face does something complicated."
],
[
"a8_aran",
"I left that on the kitchen table. The night I went. So she'd have something sharp in the house. In case. I thought, I'll be back by morning, she won't even need it."
],
[
"a8_aran",
"...Keep it. She sent it with you so it'd come back. That's what she's saying. Bring it back. Bring it home."
],
[
"nar",
"{N} puts it back in his pocket. It feels heavier now."
],
[
"nar",
"Sabe leans in the doorway with her arms folded."
],
[
"a9_sabe",
"Sweet. Very sweet. Now listen. You broke the Overseer. They'll send another one, bigger, by the end of the week. And the gold will want to know why the Row stopped winding for an hour today."
],
[
"a9_sabe",
"An hour. Nobody has stopped winding for an hour in eighty years. You don't know what you started. I do. I've been waiting for it my whole life. Don't waste it."
],
{
"gain": {
"gold": 1580,
"xp": 5700
}
},
{
"bg": "ironrow"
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
"In the morning, Dad takes {N} to work. He doesn't ask. He just hands him a pair of thick leather gloves with the fingers worn through and says, 'Ninth Chain. Shift's at six.'"
],
[
"nar",
"The Ninth Chain comes up out of the sea at the bottom of the cliff, thick as a tree trunk, and runs up into a huge iron wheel bolted to the rock. Four people turn the wheel. Each turn brings up a little more chain. Each link, when it comes out of the water, glows. Just faintly. Like breath on a cold morning."
],
[
"a8_aran",
"Push on the beat. Not before, not after. The chain knows if you're off. It jumps."
],
[
"nar",
"{N} pushes. It's the heaviest thing he has ever moved. Heavier than Ossery. Heavier than the wall. And every time a glowing link comes up past his hands, he feels something. A little tug. Like the chain is trying to tell him something."
],
[
"think",
"It's coming from down there. All of it. From the Deep."
],
[
"think",
"It doesn't want to come up. It's being pulled. It's... tired."
],
[
"a8_aran",
"You feel it. In the links. I can see it in your face."
],
[
"me",
"It's sad. Is that stupid? The chain feels sad."
],
[
"a8_aran",
"Fourteen years I've felt it. You're the first person I've told who didn't laugh. It's not the chain. It's what's on the other end."
],
[
"nar",
"Dad starts to sing. Badly. On purpose. Loudly. The other three on the wheel groan. Then, one by one, they join in. A slow, rough song about a boat that went out too far. The wheel turns easier. It actually does."
],
[
"nar",
"Then the chain jerks. Hard. The wheel spins backwards. Something has hold of the other end, far below, and it's pulling DOWN.",
"shake"
],
[
"crowd",
"Eels! Light-eels on the Ninth! They're climbing the chain!"
],
{
"music": "battle"
},
{
"battle": {
"id": "c56b3",
"name": "The Ninth Chain",
"area": "ironrow",
"tier": 31,
"mission": "hold",
"waves": [
[
[
"deepeel",
18
],
[
"bat",
12
]
],
[
[
"deepeel",
16
],
[
"chainbound",
6
]
],
[
[
"lampless",
8
],
[
"deepeel",
16
]
]
],
"ally": "a8_aran",
"time": 60,
"tip": "Glowing eels from the Deep are climbing the chain to the wheel. Hold the Ninth Chain with Dad!"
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
"When the last eel drops back into the sea, the Ninth Chain hangs still. Dad leans on the wheel, breathing hard. He looks at his son, who just fought off the Deep with a lance made of light, standing on an iron ledge, in worn-through gloves."
],
[
"a8_aran",
"...Your mother is going to kill me for letting you do that."
],
[
"me",
"You didn't let me."
],
[
"a8_aran",
"She won't see the difference. She never did. It's one of the best things about her."
],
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
"bg": "weighhouse"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
},
{
"bg": "calder"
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
"In the morning, before the Weighing House, Rhee asks {N} to breakfast. Not in an office. In his home. A tall narrow house on the brass terrace, with a blue door and window boxes full of herbs."
],
[
"nar",
"Inside, three children. Two girls and a boy. The oldest girl wears brass. The boy wears brass. The youngest, a girl of six with a gap in her teeth, wears tin. She hides behind the table leg and stares at {N}."
],
[
"a8_rhee",
"Mira. Say good morning to Mr Vey. He's the one who beat Ossery."
],
[
"crowd",
"...Did it hurt him?"
],
[
"me",
"A bit. He laughed, though."
],
[
"nar",
"Mira comes out from behind the table leg. She holds up her tin weight on its string, the way you show someone a cut."
],
[
"crowd",
"I'm tin. I'm the only tin in our house. At school they say tin is for folding."
],
{
"choice": [
{
"t": "Give her Ossery's wooden weight.",
"note": "You gave Mira the little wooden weight Ossery carved. 'It doesn't mean anything.' She loved it.",
"steps": [
[
"nar",
"{N} takes the little wooden weight out of his pocket. SALTGATE, in tiny carved letters. He holds it out."
],
[
"me",
"Thane Ossery made this. He said it doesn't mean anything. That's the point. You can wear it instead, on the days you don't want to be anything."
],
[
"nar",
"Mira takes it. She looks at it. Then she takes her tin weight off and puts the wooden one on, and runs out of the room to show someone, anyone."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee watches her go. His jaw is very tight. He doesn't say anything at all."
],
{
"add": {
"rhee_trust": 2
}
}
],
"need": "a8_ossery_weight"
},
{
"t": "\"I'm E-minus. That's worse than tin.\"",
"note": "You told Mira you were Measured E-minus. She decided tin was fine, then.",
"steps": [
[
"me",
"Where I'm from, they said I was E-minus. That's the very bottom. Worse than tin. Worse than iron, maybe."
],
[
"crowd",
"...But you beat Ossery."
],
[
"me",
"Yeah."
],
[
"nar",
"Mira thinks about that very hard. Then she puts her tin weight back on, carefully, and pats it, like you'd pat a dog that's a bit sad."
],
[
"crowd",
"Okay. Tin's fine, then."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee has to go and look out of the window for a minute."
],
{
"add": {
"rhee_trust": 1
}
}
]
},
{
"t": "Ask her what she's good at.",
"note": "You asked Mira what she's good at. She is very good at finding things. She found your missing button.",
"steps": [
[
"me",
"What are you good at?"
],
[
"crowd",
"...Finding things. I find everything. Mum's ring. Papa's glasses. A cat."
],
[
"me",
"I lost a button off this coat on the ship. Bet you can't find it."
],
[
"nar",
"Mira looks at his coat for three seconds, then reaches into the turn-up of his trouser leg and pulls out the button. She doesn't say anything. She doesn't have to. Her face says everything."
],
[
"think",
"No weight for that. No grade. Still real."
]
]
}
]
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"On the way out, Rhee's wife catches {N} at the door. She's small and quick, with ink on her fingers. She's tin too, it turns out. Rhee married tin. In Calder, people still whisper about it."
],
[
"nar",
"She presses a paper bag of warm bread into {N}'s hands and says, quietly, so her husband won't hear: 'He hasn't slept since the letters stopped making sense. Look after him up there.' Then she shuts the door before he can answer."
],
[
"nar",
"On the walk up, Rhee is quiet for three whole terraces. Then he says, to nobody:"
],
[
"a8_rhee",
"She cried for a week when they Weighed her. I told her tin was fine. I didn't believe it. I wanted her to believe it so I didn't have to."
],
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
"nar",
"She pours him tea. The cup is thin white china with a gold rim. Her hands are very steady. Old, but steady. They never touch his when she passes the cup."
],
[
"a9_orrel",
"Tell me about your Measuring. The brass plate. The felt. The man with the pen. Quill, isn't it? Proctor Quill. Is he still alive?"
],
[
"think",
"How does she know Quill's name?"
],
{
"choice": [
{
"t": "\"How do you know his name?\"",
"note": "You asked Orrel how she knew Quill's name. She smiled and didn't answer.",
"steps": [
[
"me",
"How do you know his name?"
],
[
"a9_orrel",
"I read a great deal, Mr Vey. Letters cross the sea more than people do. Paper has no law against it."
],
[
"nar",
"She smiles. She doesn't say anything else about it. She doesn't need to. The room feels colder."
]
],
"set": {
"a9_orrel_q": 1
}
},
{
"t": "Tell her the truth. All of it.",
"note": "You told Orrel about your Measuring. She listened like nobody has ever listened. It was frightening.",
"steps": [
[
"me",
"He said Negligible. In front of everyone. I carried it for two years. Then I found out I grow. Then I found out the lamps were taking. Then we broke them."
],
[
"nar",
"Orrel listens. Really listens, leaning forward, cup forgotten. Nobody has ever listened to {N} like this. Not even Mom. It feels wonderful. That's what frightens him."
],
[
"a9_orrel",
"You broke the lamps. All of them. Two hundred years of Measuring. Gone, in one night. ...How did it feel?"
],
[
"me",
"Like setting something down."
],
[
"a9_orrel",
"Yes. I imagine it would."
]
],
"set": {
"a9_orrel_told": 1
}
},
{
"t": "Keep it short.",
"note": "You kept your answers short. Orrel noticed. She noticed everything.",
"steps": [
[
"me",
"It was fine. It was a long time ago."
],
[
"a9_orrel",
"Two years is not a long time ago, Mr Vey. Not for a scar. You're careful. Good. Careful is rare. I'll remember it."
]
],
"set": {
"a9_orrel_short": 1
}
}
]
},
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
"bg": "scaletower"
},
{
"music": "battle"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"At the bottom of the tower stairs, Corin stops. He looks up into the dark, where the steps go round and round and out of sight. His hands are shaking again. He puts them in his pockets so nobody will see."
],
[
"corin",
"Vey. Can I say something stupid?"
],
[
"me",
"You always ask that. It's never stupid."
],
[
"corin",
"I'm scared it'll weigh me. The tower. I'm scared I'll step on the first floor and it'll say nothing. Zero. That everything I did on the wall was luck. That my hands are just... a man's hands."
],
[
"me",
"Then you'll be a man's hands, climbing a tower with me. That's still two hands more than I had in the sewer."
],
[
"nar",
"Corin laughs. Not much. Enough. He takes his hands out of his pockets and leaves them out."
],
[
"nar",
"Scale One. A round floor that tilts like a plate on a stick. Every step you take, it tips. Things climb up the low side."
],
[
"nar",
"The floor is polished brass, and it's slippery, and it's big. The first time {N} steps onto it, his side drops a foot. Corin, by the door, rises a foot. They look at each other."
],
[
"corin",
"...So we have to stay on opposite sides. While fighting. On a plate."
],
[
"me",
"Yes."
],
[
"corin",
"Who invented this?"
],
[
"nar",
"From the low side, things start to climb up. Brass shapes with too many joints. They go wherever it's lowest. Which is wherever you're standing."
],
{
"battle": {
"id": "c57b1",
"name": "Scale One: Balance",
"area": "scaletower",
"tier": 31,
"mission": "hold",
"waves": [
[
[
"goldguard",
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
"goldguard",
10
]
],
[
[
"weigher",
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
[
"nar",
"Every guard has a little scale on its chest instead of a heart. As {N} passes, each one tips, a little, reading him. Then they turn to follow. If enough of them agree on what he weighs, Corin says, the doors at both ends close."
],
[
"corin",
"So don't let them agree. Keep moving. Be confusing. You're very good at being confusing."
],
{
"battle": {
"id": "c57b2",
"name": "Scale Two: Toll",
"area": "scaletower",
"tier": 31,
"mission": "clear",
"waves": [
[
[
"goldguard",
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
"goldguard",
10
]
],
[
[
"weigher",
12
],
[
"goldguard",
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
"At the top of Scale Two, Corin holds up his hands in front of his face. He turns them over. Front. Back. Front."
],
[
"corin",
"Look. They've stopped. First time since the breach."
],
[
"me",
"What changed?"
],
[
"corin",
"I think I stopped waiting for something to weigh them. I just used them. Don't tell the doctor. She'll want to write a paper."
],
[
"nar",
"Scale Three. An empty room. A pair of brass pans on long arms, hanging from the ceiling. As {N} walks in, the arms unfold."
],
{
"battle": {
"id": "c57b3",
"name": "The Third Scale",
"area": "scaletower",
"tier": 31,
"mission": "boss",
"waves": [
[
[
"goldguard",
12
],
[
"weigher",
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
"L": "me",
"R": "corin"
},
[
"nar",
"When Seren's gone, Corin sits down heavily on the stair and takes off his boot and shakes out a small brass gear."
],
[
"corin",
"Three floors in one day. My feet are Saltgate feet. They don't believe in stairs."
],
[
"corin",
"She's very good, Vey. The Seren girl. I watched her walk. She walks like Isolde. Like someone who's never once wondered if she'll win."
],
[
"me",
"So did Ossery."
],
[
"corin",
"And look how happy he was when he lost. ...Six. She said six. That means four and five first. Rest your legs. I'm going to rest all of me."
],
{
"bg": "room"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Back at the tin lodging house, they eat bread and fish soup out of one pot, because there's only one pot. The room has four beds for six people. Teo sleeps on the floor by choice and says beds are too far from the ground."
],
[
"a8_lio",
"Do you want to hear the joke? The Weighing House joke? The only one?"
],
[
"me",
"Yes. Desperately."
],
[
"a8_lio",
"A tin man finds a bucket. He looks in it. It's empty. He says, 'Well, it's still more than I had.'"
],
[
"nar",
"Silence. Teo looks at the ceiling. Hanne writes it down. Marrow waits for the rest of it."
],
[
"marrow",
"...That's it?"
],
[
"a8_lio",
"That's it. Three hundred years. Nobody's ever laughed."
],
[
"nar",
"And then Corin laughs. A short laugh, surprised out of him. Then Teo, from the floor. Then {N}, then Marrow, then Hanne, who says it isn't funny and keeps laughing anyway. Lio looks around the room at all of them laughing at the worst joke in the world, and his face goes very strange, and then he's laughing too, so hard he has to lie down."
],
[
"a8_lio",
"It's not FUNNY. Why is it funny? It's never been funny!"
],
[
"marrow",
"Because you're not in the Weighing House, love. You're in a room full of idiots. Everything's funny in a room full of idiots."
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
"bg": "scaletower"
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
{
"if": "a8_pack_papers",
"then": [
[
"nar",
"He puts his hand in his bag. His old papers are there, soft at the folds. The ink on them is gone. The pages are blank. Every word has climbed out and is standing in the middle of the room."
],
[
"think",
"I brought it here myself. Of course I did. I always do."
]
],
"else": [
[
"think",
"I left the papers at home. Didn't matter. I didn't need to bring them. I never do. I carry them anyway."
]
]
},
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
"area": "scaletower",
"tier": 32,
"mission": "duel",
"boss": "a9_yourweight",
"tip": "Boss! You're fighting what they wrote about you. It knows all your moves. It just doesn't know you grew."
}
},
{
"music": "tense"
},
{
"music": "story"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"When the ink-thing falls, it doesn't break. It just lies down on the floor and goes flat, like a shadow when a cloud comes over. Then it's just ink again. Then it's just a stain on the brass."
],
[
"nar",
"{N} looks down at it for a long time."
],
[
"think",
"It didn't know I grew. It only knew what they wrote."
],
[
"think",
"I've been fighting that thing for two years. It's never once won. I still keep thinking it will."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"Are you okay?"
],
[
"me",
"Yeah. Yeah. It was smaller than I remembered."
],
[
"nar",
"He picks the paper up off the floor. The ink has gone back into it. It's just a form again. E-minus. Projectile. Negligible. In Quill's careful handwriting, the same as the one in his bag."
],
[
"nar",
"{N} folds it once, twice, three times, into a little paper boat, the way Pia folded the leaflets. He leaves it on the floor of Scale Four, sailing nowhere."
],
[
"hanne",
"You're not taking it?"
],
[
"me",
"It's not mine. It never was. It's theirs. They can keep it."
],
[
"nar",
"Scale Five. The floor is a slope that gets steeper every second. At the top, a door. Behind you, nothing."
],
[
"nar",
"Teo walks in, looks up the slope at the door, and looks down behind him at the drop. Then he takes off his heavy coat and drops it into the dark. Then his boots. Then his bag."
],
[
"teo",
"Lighter."
],
[
"me",
"Teo. That's your good coat."
],
[
"teo",
"Door's better."
],
[
"nar",
"He takes it off. His nan's coat, the one made out of a blanket. He rolls it up tight and jams it under the bottom of the door at the top of the slope, so it can't swing shut. Then he looks at {N} and shrugs, like it's nothing. It isn't nothing. {N} has never once seen Teo without that coat."
],
{
"choice": [
{
"t": "Drop your bag too.",
"note": "On Scale Five you dropped your bag into the dark to climb faster. Teo nodded.",
"steps": [
[
"nar",
"{N} drops his bag. The biscuit tin. The socks. He keeps Dad's knife in his pocket. Everything else goes into the dark. He feels lighter at once."
],
[
"think",
"Mom will kill me about the biscuit tin."
]
],
"set": {
"a9_dropped": 1
}
},
{
"t": "Keep everything. Climb anyway.",
"note": "On Scale Five you kept everything and climbed anyway, slowly. It took longer. You made it.",
"steps": [
[
"nar",
"{N} keeps everything. He climbs slowly, with his bag on his back, and the slope gets steeper, and steeper. It takes much longer. His legs shake. But he doesn't put anything down."
],
[
"think",
"I carried E-minus for two years. I can carry a biscuit tin."
]
],
"set": {
"a9_kept": 1
}
}
]
},
{
"battle": {
"id": "c58b2",
"name": "Scale Five: The Slope",
"area": "scaletower",
"tier": 32,
"mission": "escape",
"waves": [
[
[
"goldguard",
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
"weigher",
12
],
[
"goldguard",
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
"On the landing after Scale Five, Teo sits down to get his breath. He doesn't have a coat any more. He's in his shirt sleeves, and the tower is cold, and he doesn't seem to care at all."
],
[
"teo",
"My nan made that coat. Out of a blanket. It took her a whole winter."
],
[
"me",
"Teo. I'm sorry."
],
[
"teo",
"Don't be. She made it so I'd be warm. I was warm for six years. Then it was a door. She'd have liked that. She always said things should end up useful."
],
[
"nar",
"Scale Six. A circle of sand. Seren Gald in the middle of it, sword already out, gold light running down the blade like water."
],
[
"nar",
"High on the wall of Scale Six, there's a balcony with a gold rail. Someone is standing in the shadow behind it. Small. Still. Watching. {N} can't see a face. He can see a small gold weight, catching the light, on a chain worn thin."
],
[
"think",
"She's watching. She didn't climb a single step, and she's watching."
],
[
"a10_seren",
"Don't look up there. She's always there. You get used to it. You never get used to it."
],
[
"me",
"Does she ever come down?"
],
[
"a10_seren",
"Not in my whole life. She watched me do all nine. When I came out at the top, there was a letter waiting. It said 'Well done.' In her handwriting. That's all."
],
[
"a10_seren",
"I kept it. I've got it in my boot. Isn't that stupid?"
],
[
"me",
"No."
],
[
"a10_seren",
"...Draw. Before I say something else stupid."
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
"bg": "room"
},
{
"music": "story"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"That night, in the tin lodging house, {N} lies on a narrow bed with a cold cloth on his face. Everyone's there. Nobody planned it. It's just the only room they've got."
],
[
"hanne",
"I timed Scale Six. Four minutes eleven seconds. She was faster at the start. You were faster at the end. Then you weren't. Then you just weren't."
],
[
"me",
"I know."
],
{
"L": "me",
"R": "teo"
},
[
"teo",
"You stopped."
],
[
"me",
"...I know, Teo."
],
{
"L": "me",
"R": "marrow"
},
[
"marrow",
"I've seen you do it in the Pit too. Right at the end. Like there's a line, and you won't step over it. I've never asked. I'm asking."
],
{
"choice": [
{
"t": "\"I don't want to be a lamp.\"",
"note": "You told them the truth: you're scared of being the thing that takes. Marrow said that's the best reason he's ever heard to lose.",
"steps": [
[
"me",
"When I go all the way, I feel how much I could take. From anyone. From her. It feels like the lamps under our city. It feels like being Measured, the other way round."
],
[
"me",
"I don't want to be a lamp, Marrow."
],
[
"nar",
"Marrow thinks about that for a long time."
],
[
"marrow",
"That's the best reason I've ever heard to lose a fight. Still a loss, mind."
]
],
"set": {
"a9_why_lamp": 1
}
},
{
"t": "\"She'd have got hurt.\"",
"note": "You said Seren would have got hurt. Hanne pointed out that's what fighting is.",
"steps": [
[
"me",
"She'd have got hurt. Badly. I could feel it."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"That's what a fight is. Both people could get hurt. That's the deal. She knew the deal. She's been doing it since she was six."
],
[
"me",
"I didn't want to be the one who did it."
],
[
"hanne",
"Then you can't win. Write that down. I'm writing it down."
]
],
"set": {
"a9_why_hurt": 1
}
},
{
"t": "Don't answer.",
"note": "You didn't answer. Nobody pushed. Teo stayed by the door all night.",
"steps": [
[
"nar",
"{N} turns over to face the wall and doesn't answer. Nobody pushes. After a while, the lamp goes out, and people sleep, or pretend to."
],
[
"nar",
"Teo sits by the door all night with his back against it. In the morning, he says one word."
],
[
"teo",
"Again."
]
],
"set": {
"a9_why_none": 1
}
}
]
},
{
"gain": {
"gold": 1660,
"xp": 5900
}
},
{
"bg": "ironrow"
},
{
"L": "me",
"R": "a8_aran"
},
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"And I measured her steps. Seren's. She takes exactly the same number of steps to cross the sand every time. Eleven. Always eleven. She's been taught to move like a clock. You moved like weather."
],
[
"me",
"Is that good?"
],
[
"hanne",
"Clocks are good. Weather wins. Eventually. Every clock on the Saltgate has rusted. The sea hasn't."
],
[
"nar",
"At the bottom of the nine hundred steps, Dad is waiting. He's been waiting all day, Sabe says. He wouldn't sit down. He walked up and down the bottom step so many times there's a mark."
],
[
"nar",
"He doesn't ask if {N} won. He can see. He just takes his son's arm from Lio and puts it over his own shoulder."
],
[
"a8_aran",
"Six. Nobody from the Row's ever seen six. You know what they're calling you down here? 'Six.' Like it's a name."
],
[
"me",
"I lost, Dad."
],
[
"a8_aran",
"You lost on six. I've lost on the bottom step for fourteen years. Come on. I've got soup. I've always got soup. It's the one thing I'm good at."
],
[
"think",
"He's good at lamps too. And singing badly. And waiting."
],
[
"think",
"I don't say it. I'll say it later. I'll have time now. I think I'll have time."
],
[
"nar",
"They walk the Row together, slowly, because {N}'s legs won't go fast. People come out of their doors. They don't cheer, now. They just put a hand on {N}'s shoulder as he passes. One after another. A woman with a baby. An old man with one arm. A boy of about six with a wooden weight round his neck, painted grey to look like iron. Every hand is rough, and warm, and gone in a second."
],
[
"nar",
"Dad buys two bowls of eel soup from a woman with a pot on a fire. He pays with a button. That's how money works on the Row, apparently. Buttons. He blows on {N}'s soup before he hands it over, like {N} is four."
],
[
"a8_aran",
"Your mother would hate this soup."
],
[
"me",
"She'd ask for the recipe. Then she'd make it better and never tell anyone it wasn't hers."
],
[
"nar",
"Dad laughs so suddenly he spills his. He doesn't seem to mind. He sits on the step with soup on his trousers, laughing, and wipes his eyes with the back of his wrist."
],
[
"a8_aran",
"Fourteen years. That's exactly what she'd do. Oh, I've missed her. I've missed her so much I forgot how much."
],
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
"choice": [
{
"t": "Tell him about the Deepling.",
"note": "You told Dad the Deepling looked at you like it knew you. He went very quiet.",
"steps": [
[
"me",
"On the ship. Over the Deep. A thing came up out of the water. It looked at me like it knew me."
],
[
"nar",
"Dad goes very still. He puts the rag down."
],
[
"a8_aran",
"...The chains do that sometimes. When I sing. The whole chain goes quiet, like it's listening. I always thought it was the song. Maybe it wasn't. Maybe it was the bit of you I'd carried around in my chest for fourteen years."
],
[
"a8_aran",
"Be careful with that, son. Something that big, that knows your name. That's not a friend or an enemy. That's weather."
]
],
"set": {
"a9_told_deep": 1
}
},
{
"t": "Ask what the spark looked like.",
"note": "You asked Dad what the spark in the jar looked like. He said: gold, and a bit lonely.",
"steps": [
[
"me",
"What did it look like? The spark. In the jar."
],
[
"a8_aran",
"Gold. Little. A bit lonely, if a light can be lonely. It went round and round the jar like it was looking for the way out. When you touched the glass, it went to your finger and stopped. Like it had been waiting."
],
[
"a8_aran",
"Your mother said I was being dramatic. She said that a lot. She was usually right."
]
]
}
]
},
{
"bg": "ironrow"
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
"They stop to drink from a pipe that comes out of the cliff, icy and tasting of iron. Sabe sits on a ledge with her legs over the drop like it's a garden bench."
],
[
"me",
"Why do you wrap your weight? So it doesn't clink?"
],
[
"a9_sabe",
"So it doesn't clink. So the gold guards don't hear me coming. So the little ones on the Row don't see it every time they look at me."
],
[
"a9_sabe",
"I was Weighed iron at six. My mum cried. Not because I was iron. She was iron. She cried because she'd hoped. Every mum on the Row hopes, every year. And every year, the arm barely moves."
],
[
"a9_sabe",
"So I wrap it. And I teach the little ones to climb, and to fight, and to read, a bit. And I wait. For something. I didn't know what. Then a boy broke the scale on the dock."
],
{
"choice": [
{
"t": "\"I didn't do it for the Row.\"",
"note": "You told Sabe the truth: you didn't do it for the Row. She said that's why it worked.",
"steps": [
[
"me",
"I didn't do it for the Row. I came for my dad. That's all. I'm not a... I'm not anyone's something."
],
[
"a9_sabe",
"I know. That's why it worked. If you'd done it for us, it would have been a speech. Speeches don't break scales."
]
]
},
{
"t": "\"Teach me to climb, then.\"",
"note": "You asked Sabe to teach you to climb like the Row kids. She made you do the Gut Ledge twice.",
"steps": [
[
"me",
"Then teach me. Like the little ones. Climbing. All of it."
],
[
"nar",
"Sabe grins. Her scarred lip makes it crooked."
],
[
"a9_sabe",
"Gut Ledge. Twice. If you don't throw up, I'll teach you the good bit."
],
[
"nar",
"He doesn't throw up. Nearly. She teaches him the good bit: how to fall on purpose, and land where you meant to."
]
],
"set": {
"a9_sabe_climb": 1
}
}
]
},
[
"nar",
"On the ledge above them, a row of iron kids has been watching the whole time. Sitting with their legs dangling over the drop, like gulls. Sabe pretends not to see them. {N} can't stop seeing them."
],
[
"nar",
"He holds out his hand and lets five tiny sparks go. They buzz up the cliff like bees, round and round the kids' heads, gentle, the way he does it on Canal Street."
],
[
"nar",
"Nobody screams with joy. Not at first. The iron kids go dead still. They've never seen light do anything except go down a chain. One of them, a girl with a shaved head like Sabe's, slowly puts out her finger. A spark lands on it. Stays."
],
[
"nar",
"And then she laughs. Just once, like a hiccup. And then they're all laughing, and grabbing at the sparks, and the sparks dodge and dart and pop like soap bubbles, one, two, three, four, five."
],
[
"a9_sabe",
"...You're going to get me in so much trouble."
],
[
"me",
"They asked."
],
[
"a9_sabe",
"They didn't. They looked. Down here that's the same thing. Fine. Again. One more time. Then we work."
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
"area": "ironrow",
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
"goldguard",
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
"area": "ironrow",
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
"music": "tense"
},
[
"nar",
"An iron kid sits down next to Seren. Then another. They stare at her gold hair, her clean boots, her gold weight. One of them, very bravely, pokes the weight with one finger."
],
[
"crowd",
"Is it heavy?"
],
[
"a10_seren",
"...Yes. Very."
],
[
"crowd",
"Heavier than iron?"
],
[
"nar",
"Seren thinks about it. Properly. Like it's an exam question. The whole fire goes quiet, waiting for her answer."
],
[
"a10_seren",
"I don't know. I've never held iron. ...Can I?"
],
[
"nar",
"The kid takes off his little iron weight and holds it out. Seren takes it in her palm. She weighs it in her hand for a long time, with her gold one still on her chest."
],
[
"a10_seren",
"It's lighter. But it's harder to carry. I don't know how that works. I'm going to think about it all night."
],
[
"nar",
"She gives it back. The kid puts it on, very proudly, like it's just been given a medal."
],
[
"nar",
"Then the singing stops. At the top of the steps down into the Row, lanterns. White coats. Gold cord. Thirty gold guards, with weights in their fists, coming down."
],
[
"crowd",
"The Row stopped winding yesterday for an hour. The Gold Council has decided the Row will wind tonight. All night. Starting now."
],
[
"nar",
"Nobody moves. Sabe stands up from the fire, slowly, and wraps her weight a little tighter."
],
[
"nar",
"And then Seren Gald stands up too. She puts down her cup. She pulls back her hood. Her gold hair catches the firelight, and every single gold guard on the steps stops dead."
],
[
"a10_seren",
"I'm eating. Come back in the morning."
],
[
"crowd",
"...Miss Gald. The Council. The Magistra..."
],
[
"a10_seren",
"I said I'm EATING."
],
[
"nar",
"For a second, it almost works. Then the captain decides that he's more scared of the Council than of one girl with soup, and he raises his weight."
],
{
"music": "battle"
},
{
"battle": {
"id": "c59b3",
"name": "Soup Night",
"area": "ironrow",
"tier": 32,
"mission": "clear",
"waves": [
[
[
"goldguard",
20
],
[
"archer",
10
]
],
[
[
"weigher",
8
],
[
"goldguard",
14
]
],
[
[
"goldguard",
22
]
]
],
"ally": "a10_seren",
"tip": "The gold guards came to make the Row wind all night. Seren is standing with the Row. So are you."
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
"The gold guards go back up the steps in a hurry, carrying their captain. Seren stands in the middle of Iron Row with her sword out and her chest heaving, and around her, hundreds of iron people who have never once seen gold stand in front of them."
],
[
"nar",
"Nobody claps. Nobody cheers. An old man just walks up to her and very carefully refills her soup."
],
[
"a10_seren",
"...They'll tell the Magistra. I just fought gold. For iron."
],
[
"me",
"How do you feel?"
],
[
"a10_seren",
"I don't know. I need to think about it. I'm still going to fight you tomorrow, on Eight. Don't think this changes that."
],
[
"me",
"I wouldn't dare."
],
{
"choice": [
{
"t": "Ask about the Magistra.",
"note": "You asked Seren about the Magistra. She talked about a woman who raised her and never once hugged her.",
"steps": [
[
"me",
"What's she like? Orrel. She raised you."
],
[
"a10_seren",
"...She's kind. She's always kind. She taught me to read and to fight and to know what everything weighs. She remembered my birthday every year. She sent a letter."
],
[
"me",
"A letter? You lived in the same house."
],
[
"a10_seren",
"...Yes."
],
[
"nar",
"Seren looks at the soup for a long time."
],
[
"a10_seren",
"She never once touched me. Not a hug. Not a hand on my head. Not when I was small. I thought that was what gold was like. Clean."
]
],
"set": {
"a9_seren_orrel": 1
}
},
{
"t": "Ask about Ossery's letter.",
"note": "You asked about Ossery's four-page letter. Seren knows it by heart.",
"steps": [
[
"me",
"Ossery's letter. Four pages. What did it say?"
],
[
"a10_seren",
"...Page one is about your footwork. It's bad. Page two is about how you hold back. Page three is about a fish market and an iron boy and some bread."
],
[
"me",
"And page four?"
],
[
"a10_seren",
"Page four says: 'I lost, and I've never been happier. I don't understand it. Please find out why and tell me.'"
],
[
"a10_seren",
"I've been trying to find out why. That's why I'm down here, if you want to know. It's very annoying."
]
],
"set": {
"a9_seren_letter": 1
}
},
{
"t": "Hand her a second cup.",
"note": "You handed Seren a second cup of soup without a word. She drank both.",
"steps": [
[
"nar",
"{N} doesn't say anything. When her cup is empty, he hands her another one. She looks at it. She drinks it. She doesn't say thank you. She doesn't leave either."
],
[
"nar",
"Around them, the Row sings something slow, about a chain and a girl and a boat that never came. Seren doesn't know the words. By the third time round, she's humming."
]
],
"set": {
"a9_seren_soup": 1
}
}
]
},
{
"bg": "room"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Later, Lio walks {N} back up to the tin lodging house. Halfway, he stops on the stairs and looks down at the Row, still glowing with fires."
],
[
"a8_lio",
"Gold sat at an iron fire tonight. Fought her own guards. Held an iron weight in her hand. If you told me that a week ago, I'd have asked what you'd been drinking."
],
[
"me",
"What happens now?"
],
[
"a8_lio",
"I don't know. Nobody knows. That's never happened here before. Nobody's ever not known what happens next. ...I think I like it. I'm scared to death. But I like it."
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
"bg": "scaletower"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_orrel"
},
{
"bg": "ironrow"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_sabe"
},
{
"bg": "ironrow"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Before dawn, Dad wakes him. Not with words. With a cup of tea pushed against his hand in the dark, the way Mom does it."
],
[
"a8_aran",
"I can't come up. They won't let me past the second terrace. I've tried. Fourteen years, I've tried."
],
[
"a8_aran",
"So take this instead."
],
[
"nar",
"And he sings. Quietly. The Ninth Chain song. Not badly, now. Not on purpose. Just a man singing to his son in a dark room at the bottom of a cliff, low and slow and a little bit out of tune, the way you'd sing to a baby you were trying to get to sleep."
],
[
"nar",
"{N} knows it. He doesn't know how. He's heard it once, on the ship. But he knows every turn of it, the way you know the way home in the dark."
],
[
"me",
"You sang that. When I was small."
],
[
"a8_aran",
"Every night. You wouldn't sleep without it. Your mother hated it. She said it sounded like a cow being sad. ...Take it up there with you. When you're scared, hum it. Badly. It drives the brass mad."
],
[
"nar",
"At dawn, {N} walks to the bottom of the nine hundred steps. He doesn't tell anyone. He doesn't have to."
],
[
"nar",
"When he gets there, the Row is already waiting. Hundreds of them. Grey jackets. Wrapped weights. Little kids on shoulders. Old people with sticks. Nobody's winding. All down the cliff, the chains hang slack."
],
[
"a9_sabe",
"We're coming up. Not to the top. They won't let us past the fourth terrace. But we're coming as far as we can, and we're staying there until you come down."
],
[
"me",
"They'll punish you. For stopping the chains."
],
[
"a9_sabe",
"Probably. We decided. It's the first thing the Row has decided in eighty years. Feels good. Climb."
],
[
"nar",
"Behind her, the whole Row nods. Old men. Mothers with babies tied on their backs. The rat-gang kids from the sixth terrace, who've come down specially and are trying to look like they haven't. Nobody's wearing their weight on the outside. Every one of them has wrapped it in cloth, like Sabe."
],
[
"nar",
"And they climb. Nine hundred steps. Iron in front. The gold guards on the terraces see them coming and don't know what to do. There's no rule for it. Nobody ever wrote one, because nobody ever thought they'd need it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c60b0",
"name": "The Fourth Terrace Gate",
"area": "calder",
"tier": 33,
"mission": "protect",
"waves": [
[
[
"goldguard",
18
],
[
"archer",
12
]
],
[
[
"weigher",
8
],
[
"goldguard",
14
]
],
[
[
"chainbound",
6
],
[
"goldguard",
16
]
]
],
"ally": "teo",
"protect": "a9_sabe",
"tip": "The gold guards shut the fourth terrace gate on the Row. Hold them off and keep Sabe safe while the Row climbs through!"
}
},
{
"music": "story"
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
"As {N} passes her on the stairs, she says one more thing, very quietly, so only he can hear."
],
[
"a9_orrel",
"Seren went down to the Row last night. Did you know? She fought my guards. For iron."
],
[
"me",
"I know. I was there."
],
[
"a9_orrel",
"She's never disobeyed me in seventeen years. Not once. Not a word."
],
[
"nar",
"Her face doesn't change. Her voice doesn't change. But her hand, on the gold rail, is gripping it so tight the knuckles are white as paper."
],
[
"a9_orrel",
"...Go on. Seven. I'd like to see what you put in."
],
[
"nar",
"Scale Seven. A room with one big scale in it, and a sign in old letters. PUT IN WHAT YOU CAN'T LIVE WITHOUT. If the arm tips, the door opens."
],
[
"nar",
"Around the walls of the room, on shelves going up into the dark, there are things. Hundreds of them. Thousands. Everything every climber has ever put in the pan, for four hundred years."
],
[
"nar",
"A child's shoe. A wedding ring. A letter, still sealed. A wooden spoon. A lock of red hair tied with string. A medal. A smooth grey stone. A little iron weight with a name scratched on it."
],
[
"think",
"They all got through. Every one of these is somebody who couldn't live without something, and put it down anyway, and went through the door."
],
[
"think",
"And never came back for it."
],
[
"nar",
"{N} walks along the shelves slowly. Some of the things have little paper tags. 'My boots. I'll walk barefoot.' 'Her letter. I never read it.' 'My name. Write me a new one.' That one is just an empty tag, tied to nothing."
],
[
"think",
"Somebody put in their name. Just their name. And walked out the other side as nobody."
],
[
"think",
"What would I put in? What can't I live without? Not the sparks. I lived without those for fourteen years."
],
[
"nar",
"At the end of one shelf, by itself, a small gold weight. Very old. On a chain worn thin. Next to it, a card, in faded ink: 'O.'"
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
"t": "Put in Pia's drawing of the wall.",
"note": "On Scale Seven you put in Pia's crayon drawing of the wall. It tipped the arm harder than anything.",
"steps": [
[
"nar",
"{N} unfolds Pia's crayon drawing and lays it in the pan. Mom, Bran, Teo, two thousand gold dots, a tiny man on a boat."
],
[
"nar",
"The arm doesn't tip. It SLAMS. The whole floor shakes. The door blows open.",
"shake"
],
[
"think",
"Everyone I love, in crayon. Of course it's the heaviest thing in this building."
]
],
"set": {
"a9_put_pia": 1
},
"need": "a8_pack_drawing"
},
{
"t": "Put in Ossery's wooden weight.",
"note": "On Scale Seven you put in the wooden weight that doesn't mean anything. The scale didn't know what to do.",
"steps": [
[
"nar",
"{N} lays the little wooden weight in the pan. SALTGATE. It doesn't mean anything. That's the point."
],
[
"nar",
"The arm wobbles. Up. Down. Up. Like it's arguing with itself. Then, very slowly, as if embarrassed, the door creaks open."
]
],
"set": {
"a9_put_wood": 1
},
"need": "a8_ossery_weight"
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
"On the way out of Scale Seven, {N} stops by the small gold weight on the shelf. Old. Worn smooth. There's a letter scratched into the bottom of it, so faint he has to tilt it to the light. O."
],
[
"think",
"O. Orrel? Somebody else? Whoever it was, they put in their own weight. Gold. And never came back for it."
],
[
"nar",
"He puts it back exactly where it was. It feels wrong to move it. Like moving a stone on a grave."
],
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
[
"nar",
"{N} helps her sit up. Her lip is cut. She doesn't seem to notice. She keeps touching her gold weight, on its chain, like she's checking it's still there."
],
[
"a10_seren",
"On Seven. What did you put in?"
],
{
"if": "a9_put_self",
"then": [
[
"me",
"Me."
],
[
"a10_seren",
"...That's not allowed. That's not even... Of course you did."
]
],
"else": [
[
"me",
"Something I can't live without."
],
[
"a10_seren",
"And you'll go back for it? After?"
],
[
"me",
"No. That's the point, I think."
]
]
},
[
"a10_seren",
"I put in my sword. When I was fifteen. They gave me a new one after. Better. I never asked what happened to the old one."
],
[
"a10_seren",
"...It's on the shelf. I saw it today. Next to a gold weight with an O on it. I've never asked about that either."
],
{
"if": "a9_why_lamp",
"then": [
[
"think",
"I didn't take anything from her. I just didn't stop. That's different. I think that's different."
]
],
"else": [
[
"think",
"I didn't hold back. And nobody's a lamp. She's laughing."
]
]
},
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
{
"L": "me",
"R": "hanne"
},
[
"nar",
"On the last landing, before Nine, the others catch up with him. Corin, out of breath. Hanne, with her notebook. Teo, still in his shirt sleeves. Marrow last, slowest, one hand on the wall, swearing quietly on every step."
],
[
"marrow",
"We weren't allowed up. The guards said. Then the guards all went down to watch the fight on Eight, and left the door open. Very unprofessional. I'd have them all on report."
],
[
"hanne",
"Nine is the last floor. I want to see it. I've drawn the outside of this tower eleven times. I want to know what's at the top."
],
[
"me",
"It might be bad."
],
[
"teo",
"Then we'll be there."
],
[
"nar",
"They stand together at the bottom of the last stair. {N} starts to hum the Ninth Chain song. Badly. On purpose. Marrow groans. Corin joins in, worse. Then Teo. Hanne refuses for six steps, and then gives in."
],
[
"nar",
"They go up the last stair humming like a herd of sad cows, and it echoes all the way up the Weighing House, and somewhere below, the brass guards on Eight look at each other and have no idea at all what to do about it."
],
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
"bg": "scaletower"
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
"choice": [
{
"t": "\"Who gave you the right?\"",
"note": "You asked Orrel who gave her the right. She said nobody. Nobody ever does.",
"steps": [
[
"me",
"Who gave you the right? To hold a pinch of everyone?"
],
[
"a9_orrel",
"Nobody, Mr Vey. Nobody gives anyone the right to anything. Somebody just has to stand up and do it, and then everyone else decides afterwards if it was allowed."
],
[
"a9_orrel",
"Your Quill didn't have the right to call you Negligible either. He just had a brass plate."
]
]
},
{
"t": "\"Did you ask them?\"",
"note": "You asked Orrel if she ever asked anyone. She looked at you like you'd spoken another language.",
"steps": [
[
"me",
"Did you ask them? Anyone? If they wanted you to hold a pinch of them?"
],
[
"nar",
"Orrel looks at him, puzzled, the way you'd look at someone who asked if you'd asked the rain."
],
[
"a9_orrel",
"Ask? Ask four hundred thousand people? They'd say no. People always say no to the thing that saves them. That's why someone has to decide for them."
],
[
"think",
"That's exactly what the lamps said. Two hundred years. In different words."
]
],
"set": {
"a9_asked_orrel": 1
}
},
{
"t": "Say nothing. Look at the Deep.",
"note": "You didn't argue with Orrel. You looked at the Deep. It looked back.",
"steps": [
[
"nar",
"{N} doesn't answer. He walks to the window and looks down. Through the clouds. Through the sea. At the light, going past the edge of the world."
],
[
"nar",
"And very far down, something in the light turns. Slowly. Like a sleeper rolling over. Like it heard him come into the room."
],
[
"a9_orrel",
"...It's never done that before. For anyone."
]
],
"set": {
"a9_deep_looked": 1
}
}
]
},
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
"area": "scaletower",
"tier": 33,
"mission": "boss",
"waves": [
[
[
"goldguard",
14
],
[
"weigher",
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
"bg": "calder"
},
{
"L": "me",
"R": "a8_aran"
},
{
"bg": "ironrow"
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_aran"
},
{
"bg": "scaletower"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"They bring Dad up the tower. Orrel's own order. Two gold guards walk him up the nine hundred steps and through the doors of the Weighing House, the first iron man to stand in it in forty years. He looks at everything. The brass. The glass. The view."
],
[
"nar",
"Then he sees {N} at the top of the last stair, and stops looking at anything else."
],
[
"nar",
"Neither of them says anything. Dad just walks up the last step and puts his arms round his son. His coat smells like tar, and lamp oil, and the sea. Exactly like it did when {N} was four."
],
[
"a8_aran",
"You did it."
],
[
"me",
"We did it. Everyone. The Row. Seren. All of them."
],
[
"a8_aran",
"...You sound like your mother. She always said 'we' when she meant 'me'. So nobody could argue."
],
[
"nar",
"Over Dad's shoulder, {N} can see Orrel at the far window, watching them with her hands folded. She doesn't look angry. She doesn't look anything. Then she turns back to the glass and the dark light under the sea."
],
[
"nar",
"Dad goes down the nine hundred steps one last time, to say goodbye to the Row. {N} goes with him."
],
[
"nar",
"Dad walks along the bottom row of lamps and touches each one, the way you touch a dog's head on the way out of the house. Then he takes the lamp-oil can and the rag and the little brush, and he gives them to a girl of about ten who has been following him."
],
[
"a8_aran",
"Every night. Trim the wick. Clean the glass. Nobody will pay you. Nobody will say thank you. Do it anyway. It matters more than they'll ever tell you."
],
[
"crowd",
"...Why?"
],
[
"a8_aran",
"Because someone, somewhere, is looking at them. You never know who. My boy saw them from the top of the city, and he knew it was me."
],
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Sabe stands at the bottom of the steps with her arms folded. She doesn't hug anyone. Iron doesn't, she says."
],
[
"a9_sabe",
"You know what she said up there. The Deep. Dying. Every coast. I heard it from three people by lunchtime. The Row always hears."
],
[
"a9_sabe",
"Go home. Tell your people. When it comes, and it'll come, we'll need more than one boy. We'll need two shores."
],
{
"choice": [
{
"t": "\"Come with us.\"",
"note": "You asked Sabe to come with you. She said no. Somebody has to hold the Row.",
"steps": [
[
"me",
"Come with us. All of you, if you want. There's room at the Saltgate."
],
[
"a9_sabe",
"And leave the Row to the gold? No. Somebody has to hold it. You'd know. You've got a wall."
],
[
"a9_sabe",
"...Ask me again. Some other year. I might say yes. Nobody's ever asked me before. It's nice."
]
],
"set": {
"a9_asked_sabe": 1
}
},
{
"t": "\"We'll come back.\"",
"note": "You promised Sabe you'd come back. She made you shake on it, iron style.",
"steps": [
[
"me",
"We'll come back. With help."
],
[
"a9_sabe",
"Iron style, then."
],
[
"nar",
"She spits on her palm and holds it out. {N} looks at it. Then he spits on his and shakes. It's disgusting. It's the most serious promise he's ever made."
]
],
"set": {
"a9_promise_sabe": 1
}
}
]
},
{
"bg": "calder"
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
"But the Gold Council doesn't keep Orrel's word for her. At the dock, between the Row and the ship, there are gold guards. Two hundred of them. In lines. In white coats, with their weights in their fists."
],
[
"crowd",
"By order of the Council. The iron man Aran Vey is property of the Ninth Chain. The Magistra's grant is under review."
],
[
"a9_sabe",
"Under review. That's gold for 'no.' I've heard it all my life."
],
[
"a9_sabe",
"Row! Get him to the ship!"
],
[
"nar",
"And the Row moves. Not a fight. Not at first. Just hundreds of iron people, walking, slowly, in a big grey crowd, with Aran Vey in the middle of them, toward the gangplank. The gold guards don't know what to do with people who don't run."
],
[
"nar",
"Then one of them swings."
],
{
"music": "battle"
},
{
"battle": {
"id": "c61b2",
"name": "The Iron Walk",
"area": "calder",
"tier": 33,
"mission": "protect",
"waves": [
[
[
"goldguard",
22
],
[
"archer",
12
]
],
[
[
"weigher",
10
],
[
"goldguard",
16
]
],
[
[
"chainbound",
8
],
[
"goldguard",
18
]
]
],
"ally": "a9_sabe",
"protect": "a8_aran",
"tip": "The Row is walking Dad to the ship through two hundred gold guards. Protect him all the way to the gangplank!"
}
},
{
"music": "story"
},
[
"nar",
"At the gangplank, Dad stops. He turns around. He looks at the Row. Hundreds of faces, grey and tired and grinning."
],
[
"nar",
"He doesn't make a speech. He just raises one hand. All of them raise one hand back. Nobody says anything. Iron doesn't need to."
],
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
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee is standing next to him at the rail. He's taken the brass weight off his neck. He holds it in his hand and looks at it."
],
[
"a8_rhee",
"She used me. Eleven letters. I kept them in a box. I read them when I couldn't sleep."
],
[
"a8_rhee",
"My children are on that cliff, Mr Vey. My wife. Mira. I'm on this ship because the Magistra said I'd be 'more useful' with you than with them. I think she's right. I hate that she's right."
],
{
"if": "rhee_trust>=3",
"then": [
[
"a8_rhee",
"I'm going to need someone to tell me the truth for a while. You seem to do it whether anyone wants it or not. Would you mind?"
],
[
"me",
"I don't think I can stop."
],
[
"a8_rhee",
"Good."
],
{
"set": {
"a9_rhee_friend": 1
}
}
],
"else": [
[
"a8_rhee",
"I don't know what I am now. Brass doesn't think about that. Brass is just brass."
]
]
},
[
"nar",
"He doesn't throw the weight into the sea. He puts it in his pocket. Not ready yet. But not wearing it."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Later, when the deck is dark, Dad stands at the rail next to {N}, watching Calder get smaller. The bottom row of lamps is still lit. Someone on the Row is trimming the wicks."
],
[
"a8_aran",
"When I rowed out, fourteen years ago, I thought: I'll just look. One look. Then home by breakfast."
],
[
"a8_aran",
"I've been looking for fourteen years. Now I want to look at something else. Your mother's face. Pia. The laundry. The stupid sheets with the posh voice."
],
[
"nar",
"He starts to hum. The Ninth Chain song. On the lower deck, the iron sailors hear it, and one by one, they pick it up. The whole ship hums, all the way out into the dark."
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
