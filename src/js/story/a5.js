
/* MEASURED - part a5: Act VI, chapters 29-36. Generated from a5.py. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a5",
"cast": {},
"bosses": {
"a5_choir": {
"name": "The Well Choir",
"title": "Readings nobody came back for",
"draw": "wraith",
"hp": 10400,
"dmg": 64,
"spd": 95,
"r": 36,
"s": 2.4,
"col": "#506070",
"bul": "#c8e0ff",
"pat": [
"ring",
"summon:wraith",
"spiral",
"fan",
"summon:bat",
"ring"
]
},
"a5_index": {
"name": "The Index",
"title": "Every drawer at once",
"draw": "spider",
"hp": 11200,
"dmg": 66,
"spd": 125,
"r": 36,
"s": 2.5,
"col": "#5a4a30",
"bul": "#f0e0b0",
"pat": [
"lunge",
"summon:spider",
"fan",
"rain",
"lunge",
"spiral"
]
},
"a5_sea": {
"name": "The October Sea",
"title": "It comes every autumn",
"draw": "drake",
"hp": 12000,
"dmg": 70,
"spd": 115,
"r": 42,
"s": 2.9,
"col": "#2a5a70",
"bul": "#a0e8ff",
"pat": [
"rain",
"slam",
"beam",
"summon:wraith",
"spiral",
"rain"
]
},
"a5_crowd": {
"name": "The Unclaimed",
"title": "Two hundred years, one word each",
"draw": "golem",
"hp": 13600,
"dmg": 74,
"spd": 70,
"r": 44,
"s": 3.0,
"col": "#8a8a9a",
"bul": "#ffffff",
"pat": [
"beam",
"summon:wraith",
"spiral",
"slam",
"ring",
"summon:knight",
"rain",
"teleport"
]
}
},
"chapters": [
{
"id": "c29",
"act": 6,
"title": "Walk-ins",
"req": 47,
"blurb": "Plates and felt, no lamp. Three hundred people a week ask to be read lower. The floor under the Hall is humming again.",
"steps": [
{
"title": "Walk-ins"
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
"A month after the lamps cracked, the Measurement Hall is open again, the way a shop is open after a fire. Same door. Smaller sign."
],
[
"nar",
"The brass lamp is under a sheet at the top of the steps. Nobody has taken it away. Nobody is sure whose job that is."
],
[
"nar",
"Proctor Quill has gone back to the old way. A long table, four brass plates, and a board of green felt at the far end. The plates do not keep anything. They only listen."
],
{
"if": "official",
"then": [
[
"quill",
"Mr Vey. You were in last week. The felt still has your mark on it. I have put a chair in front of it so people stop touching it."
]
],
"else": [
[
"quill",
"Mr Vey. If you have come to be read, there is a chair. There is always a chair now. Any day but Sunday."
]
]
},
[
"me",
"How many came in this week?"
],
[
"quill",
"Three hundred and twelve. I would like you to guess what they asked for."
],
[
"me",
"Higher."
],
[
"quill",
"Lower."
],
[
"nar",
"He turns the ledger round. Down the margin, in his small square hand: \"asks to be read down.\" \"Asks to be read down.\" \"Asks down, mentions knee.\""
],
[
"quill",
"The autumn Levy is drawn from papers. The papers say what the lamps said. The lamps are cracked. So everyone who thinks a lamp read them high is here, holding their elbow, asking me to look again."
],
[
"think",
"Nobody comes in to be read higher. Higher goes to the wall."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Bran is fourth in the queue. He has his cap in both hands, and he is standing on the bad knee, a little, so that it shows."
],
[
"bran",
"Hm."
],
[
"me",
"Your knee is fine."
],
[
"bran",
"My knee is a C. Stone-skin, considerable. Eleven autumns on the wall. It would like a rest. So would the rest of me."
],
[
"me",
"You want a D."
],
[
"bran",
"I want a Thursday off. A D is how you get one."
],
[
"nar",
"He puts his hand flat on the first plate. The plates hum. Under the table, the floor hums back, half a note lower. Plates do not do that."
],
[
"quill",
"That is not me."
],
{
"music": "battle"
},
{
"battle": {
"id": "c29b1",
"name": "The Hall, Again",
"area": "hall",
"tier": 17,
"mission": "protect",
"protect": "quill",
"waves": [
[
[
"wraith",
14
],
[
"bat",
12
]
],
[
[
"spider",
12
],
[
"wraith",
10
]
],
[
[
"golem",
4
],
[
"wraith",
12
]
]
],
"tip": "Something came up through the old crack under the lamp. Keep Quill alive. He will not leave his ledger."
}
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
"What came up was small. Thin threads of light, like the ones that went home in the spring. These did not go home. They went round and round under the floor, looking, and found the plates."
],
[
"quill",
"The plates listen. That is all they do. Something down there wanted very badly to be listened to."
],
[
"me",
"Whose are they?"
],
[
"quill",
"I imagine that is the question."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Bran's reading is on the felt. A scorch the size of a hand, and a crack in the board behind it from where he put his shoulder into a wraith."
],
[
"quill",
"C. Stone-skin. Considerable. I am sorry, Bran."
],
[
"bran",
"Hm."
],
[
"bran",
"Worth asking."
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
"Deputy Registrar Calloway is waiting in Quill's back office in the darned cardigan, with eight weeks of calendar pinned to the wall and a red line through the first one."
],
[
"calloway",
"Mr Vey. Sit, if you like. I won't."
],
[
"calloway",
"The autumn Levy is drawn from the roll in eight weeks. The roll is drawn from papers. The papers were written by lamps that kept a little of everyone, and the lamps are broken. I can't trust a single page, and I have to use all of them."
],
[
"calloway",
"The Saltgate needs nineteen hundred people this October. The roll gives me twelve hundred I would send. Commander Penhallow is doing the subtraction as we speak. He enjoys it less than people think."
],
[
"me",
"Why tell me?"
],
[
"calloway",
"Because three hundred people came in this week to be read down. And one person on Lantern Row could walk in and be read up, and the whole city would know by supper. I am not asking. I am showing you the sum."
],
{
"choice": [
{
"t": "\"Ask people. Tell them the truth about the wall, and ask.\"",
"set": {
"a5_ask": 1
},
"note": "Calloway wrote it down. She underlined \"ask\".",
"steps": [
[
"calloway",
"Asking is slow."
],
[
"me",
"You told me the wall was short four hundred people once, because nobody knew who could hold it."
],
[
"calloway",
"Yes."
],
[
"me",
"Nobody asked them either."
]
]
},
{
"t": "\"I'll be read. When I'm ready. Not as an example.\"",
"set": {
"a5_ready": 1
},
"note": "Your reading is yours. You said so out loud.",
"steps": [
[
"calloway",
"That is the correct answer, and I dislike it."
],
[
"me",
"Which part?"
],
[
"calloway",
"The part where it's correct."
]
]
},
{
"t": "\"Read the people already on the wall first.\"",
"set": {
"a5_wall": 1
},
"note": "Calloway is going to read the Breakwater Company first.",
"steps": [
[
"me",
"There are people on that wall with papers that say E. You've seen them hold it. Read them first."
],
[
"calloway",
"The Fraud Company."
],
[
"me",
"The Breakwater Company. They changed the name."
],
[
"calloway",
"So they did. I signed it."
]
]
}
]
},
{
"gain": {
"gold": 600,
"xp": 2600
}
},
[
"log",
"Quill reads people at the old table now. Plates, felt, no lamp. Almost everybody asks to be read lower."
],
[
"log",
"Something under the Hall wanted to be listened to. Calloway has eight weeks, and a red line through one of them."
],
{
"if": "!official",
"then": [
[
"log",
"The chair at the Measurement Hall is free whenever I want it. Whatever the plates say, everyone will know."
]
]
}
]
},
{
"id": "c30",
"act": 6,
"title": "Left Over",
"req": 47,
"blurb": "Hanne has a new column in her seam log. The old wells under the Row are full of light.",
"steps": [
{
"title": "Left Over"
},
{
"bg": "sewer"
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
"Hanne has kept seam logs for nine years, in pencil, with a pencil so short she holds it in two fingers. Since the spring she has kept a new column. It is headed \"Left over.\""
],
[
"hanne",
"Everything the lamp kept went home in the spring. Most of it. A thread goes to a hand. The hand takes it. Done."
],
[
"hanne",
"Some threads had no hand to go to."
],
[
"me",
"People who moved away."
],
[
"hanne",
"People who died. Two hundred years of readings, and the lamp kept a little of everybody. Most of everybody is dead."
],
[
"nar",
"She shows him the column. Under the Row there are old wells, bricked over when the canal came. Her pencil marks gather round them like coins round a drain."
],
[
"hanne",
"They go where water goes. Down. Then they sit, and fill up, and wait for someone to come and get them."
],
{
"L": "me",
"R": "marrow"
},
[
"marrow",
"Company's going down Well Street tonight. Breakwater Company. Fraud Company. Whatever we're called this week. Teo's coming. He's been quiet."
],
[
"me",
"Teo is always quiet."
],
[
"marrow",
"Quieter."
],
{
"music": "battle"
},
{
"battle": {
"id": "c30b1",
"name": "Under Well Street",
"area": "sewer",
"tier": 17,
"mission": "hold",
"ally": "teo",
"time": 60,
"waves": [
[
[
"bat",
16
],
[
"slime",
10
]
],
[
[
"wraith",
14
],
[
"spider",
8
]
],
[
[
"wraith",
16
],
[
"mage",
4
]
]
],
"tip": "The old well is filling. Hold the junction with Teo until the Company has the grate up."
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"The well at the end of Well Street is round and wide and dry, and full of light to the brim, the way a bowl is full of milk."
],
[
"nar",
"It is not one light. It is thousands of small ones, close together, each about the size of a pea. Nobody's best moment. Everybody's Tuesday."
],
[
"teo",
"My nan's in there."
],
[
"me",
"How do you know?"
],
[
"teo",
"She used to do a thing with her hands. Make the stove go. It's that colour."
],
[
"nar",
"Teo holds his hand out over the well. One of the lights comes up to it, and stops, and does not go in. He is not who it is looking for."
],
[
"teo",
"It doesn't know me. I was four."
],
[
"nar",
"Then the light in the well does what water does when too much of it is in too small a place."
],
{
"music": "boss"
},
{
"battle": {
"id": "c30b2",
"name": "The Well Choir",
"area": "sewer",
"tier": 17,
"mission": "boss",
"ally": "marrow",
"boss": "a5_choir",
"waves": [
[
[
"wraith",
12
],
[
"bat",
10
]
]
],
"tip": "Too many small lights in too small a place. They have pushed into one shape. Break it up so they can spread out."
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
"When the shape breaks, the lights do not go out. They spread, the way they wanted to, along the old culvert, down to the canal, and out."
],
[
"nar",
"Teo watches one of them go past at the height of his knee, the colour of a stove. He doesn't reach for it."
],
[
"teo",
"Where will they go?"
],
{
"R": "hanne"
},
[
"hanne",
"The river. Then the sea."
],
[
"teo",
"Then where?"
],
[
"hanne",
"I don't log the sea."
],
{
"choice": [
{
"t": "Sit with Teo a while.",
"set": {
"a5_teo": 1
},
"note": "You sat with Teo by the canal until the last light went under the bridge.",
"steps": [
{
"R": "teo"
},
[
"nar",
"They sit on the canal wall with their boots over the water. Neither of them says anything for a long time. For Teo, this is a conversation."
],
[
"teo",
"Thanks."
],
[
"me",
"For what?"
],
[
"teo",
"Not saying anything."
]
]
},
{
"t": "\"Log the sea anyway, Hanne.\"",
"set": {
"a5_hanne": 1
},
"note": "Hanne has started a new column. It is headed \"Sea\".",
"steps": [
[
"hanne",
"The sea is not a seam."
],
[
"me",
"Neither was the Hall floor."
],
[
"nar",
"She writes \"Sea\" at the top of a clean page and looks at it like it owes her money."
]
]
},
{
"t": "Follow the lights down to the river mouth.",
"set": {
"a5_river": 1
},
"note": "You walked them to the river mouth. They went out on the tide.",
"steps": [
[
"nar",
"He walks the canal path beside them in the dark, as far as the river mouth, where the water goes wide and grey and the lights go out into it one by one, one at a time, like people leaving a hall after a long meeting."
],
[
"think",
"Somebody should see them off. That's all. Somebody should."
]
]
}
]
},
{
"gain": {
"gold": 620,
"xp": 2700
}
},
[
"log",
"Not everything went home. The readings of people who died had nowhere to go. They pooled in the old wells under the Row."
],
[
"log",
"They went to the river. Hanne says then the sea. She does not log the sea."
]
]
},
{
"id": "c31",
"act": 6,
"title": "Arithmetic",
"req": 48,
"blurb": "Commander Penhallow comes to Lantern Row on foot, with a sum that won't come out.",
"steps": [
{
"title": "Arithmetic"
},
{
"bg": "city"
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
"Commander Aldous Penhallow comes to Lantern Row on a Wednesday, alone, on foot, in a coat that has been let out twice."
],
[
"nar",
"The street notices. People stop sweeping their steps and keep holding the brooms."
],
[
"penhallow",
"Mr Vey. I am not here to take you anywhere. I would like that clear before Mrs Marsh throws something."
],
{
"L": "odile",
"R": "penhallow"
},
[
"odile",
"I wasn't going to throw it. I was going to drop it. From a height."
],
[
"penhallow",
"Noted, ma'am."
],
{
"L": "me",
"R": "penhallow"
},
[
"penhallow",
"Walk with me. I have a sum that won't come out."
],
{
"bg": "wall"
},
[
"nar",
"The Saltgate is the oldest part of the sea wall: a mile of black stone with the city on one side and nothing on the other. In spring, on a calm day, it looks like it could not possibly need nineteen hundred people."
],
[
"penhallow",
"Nineteen hundred to hold it in October. Twelve hundred on paper that I trust. Seven hundred short."
],
[
"penhallow",
"Every year before the Levy, the wall was short, and somebody drowned for it. Every year since, we have been full. I know what that cost. I did the costing."
],
[
"penhallow",
"Now half the city wants to be read down, and the other half doesn't believe the readings. I am a wall, son. I hold up what is put on me. I can't hold up a rumour."
],
{
"if": "official",
"then": [
[
"penhallow",
"Your papers came across my desk. Quill's hand. {RK}. I read it twice. I don't do that."
]
],
"else": [
[
"penhallow",
"Your papers still say E-minus. We both know what happened on that roof. I won't say it out loud. It is your sum, not mine."
]
]
},
[
"nar",
"Down the wall, something hits the stone from the sea side, hard enough to shake the gulls off it."
],
[
"penhallow",
"They have been doing that since the spring. Small ones. Not storms. Something in the water that wants to come in."
],
{
"music": "battle"
},
{
"battle": {
"id": "c31b1",
"name": "The Saltgate, in Spring",
"area": "wall",
"tier": 18,
"mission": "clear",
"witness": "penhallow",
"waves": [
[
[
"wraith",
14
],
[
"spider",
10
]
],
[
[
"knight",
6
],
[
"wraith",
12
]
],
[
[
"drake",
3
],
[
"mage",
6
],
[
"wraith",
8
]
]
],
"tip": "Penhallow is watching how you work. He is not the kind of man who looks away."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "penhallow"
},
{
"if": "seen_penhallow",
"then": [
[
"penhallow",
"There it is."
],
[
"penhallow",
"I could put you on the roll tomorrow, on what I just saw. The law lets me."
],
[
"me",
"Will you?"
],
[
"penhallow",
"No. Then it would be my sum again. I would like it to be yours."
]
],
"else": [
[
"penhallow",
"Neat. Very neat. You hold back like a man carrying soup."
],
[
"me",
"Is that bad?"
],
[
"penhallow",
"It's tiring to watch."
]
]
},
[
"penhallow",
"Here is what I would like. I would like you to go to the Hall and be read in front of the queue. Not for me. For the twelve hundred."
],
[
"penhallow",
"When people see someone walk in and get read up, and walk out, and not get put on a boat, they stop being frightened of the plates."
],
{
"choice": [
{
"t": "\"I'll go when I'm ready. I'm not a poster.\"",
"set": {
"a5_notposter": 1
},
"note": "Penhallow nodded, slowly, the way a wall would nod.",
"steps": [
[
"penhallow",
"Fair. Posters get wet."
]
]
},
{
"t": "\"Put the Breakwater Company on the roll first. On full pay.\"",
"set": {
"a5_pay": 1
},
"note": "Penhallow said he would try. He does not usually say \"try\".",
"steps": [
[
"penhallow",
"With what money?"
],
[
"me",
"The Collegium's. Varga has the ledgers."
],
[
"penhallow",
"I'll try."
],
[
"nar",
"From his face, he has not said \"try\" in thirty years and does not like the taste of it."
]
]
},
{
"t": "\"Count the volunteers before you draw the roll.\"",
"set": {
"a5_vol": 1
},
"note": "Penhallow is taking a volunteer count to Calloway.",
"steps": [
[
"penhallow",
"Volunteers. For the wall. In October."
],
[
"me",
"Count them. You might be surprised."
],
[
"penhallow",
"I am never surprised. It's why they keep me."
],
[
"nar",
"He writes it down anyway, in a small book, with a pencil much too small for his hand."
]
]
}
]
},
{
"gain": {
"gold": 650,
"xp": 2800
}
},
[
"log",
"Penhallow walked me along the Saltgate. Nineteen hundred needed, twelve hundred trusted. Something in the sea keeps hitting the wall."
],
[
"log",
"He wants me read in front of the queue, so people stop being afraid of the plates."
]
]
},
{
"id": "c32",
"act": 6,
"title": "Kindling",
"req": 48,
"blurb": "Wex has a job and tells everyone. A chimney on Coal Street has not been swept for nine years.",
"steps": [
{
"title": "Kindling"
},
{
"bg": "rooftop"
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
"Wex has a job. He would like everyone to know he has a job. He tells people about it in the queue for bread."
],
[
"wex",
"Brazier-keeper. Saltgate, nights. Four braziers. Lit at dusk, kept till dawn. Sustained. It's in the name."
],
[
"me",
"Is it hard?"
],
[
"wex",
"It's very easy. That's the problem. I keep wanting to do something to it."
],
[
"nar",
"He holds his hand out. A flame sits on his palm the size of an egg. It does not get bigger, it does not go out, and it does not seem to need him at all."
],
{
"L": "me",
"R": "pia"
},
[
"pia",
"Show him the other thing."
],
[
"wex",
"There isn't another thing."
],
[
"pia",
"There is. The lights."
],
{
"L": "pia",
"R": "wex"
},
[
"nar",
"Wex closes his hand and opens it again. Round the flame, very faint, three or four pale threads are turning slowly, like moths too polite to land."
],
[
"wex",
"They come to it. Every night on the wall. Little ones, off the sea. I don't mind. I talk to them."
],
[
"pia",
"What do you say?"
],
[
"wex",
"Prices, mostly."
],
{
"bg": "city"
},
{
"music": "tense"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"The fire starts at the top of Coal Street at ten past nine, in a chimney Mrs Quarrie has been meaning to have swept for nine years."
],
[
"nar",
"It should be a small fire. Then the threads come up off the canal, hundreds of them, toward the warm, and every one that touches the flame makes it a little bigger."
],
[
"pia",
"It's eating them. No. They're feeding it. They think it's somebody."
],
[
"me",
"Go home."
],
[
"pia",
"No."
],
{
"music": "battle"
},
{
"battle": {
"id": "c32b1",
"name": "Coal Street Burning",
"area": "city",
"tier": 18,
"mission": "protect",
"protect": "pia",
"waves": [
[
[
"bat",
18
],
[
"wraith",
10
]
],
[
[
"mage",
6
],
[
"wraith",
12
]
],
[
[
"ogre",
3
],
[
"bat",
14
],
[
"wraith",
8
]
]
],
"tip": "The fire is pulling lost lights in from the canal, and they are coming in hot. Keep Pia close. She will not go home."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a4_haig"
},
[
"nar",
"On the stairs at number nine, where the smoke is worst, an old man in a Collegium coat stands very straight with his palm held out flat. The light coming off it is exactly the size of a kitchen."
],
[
"a4_haig",
"This way. Mind the fourth step. It has never been right."
],
[
"nar",
"Eleven people come down past him in the light. He counts them out loud, slowly, the way Isolde taught him."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"The fire is out by midnight. It goes out because Wex walks into the middle of Coal Street and holds his hand up, and the threads leave the chimneys and come to him instead. All of them. They sit round his flame and go quiet."
],
[
"wex",
"Sustained. See? It's in the name."
],
[
"me",
"Are you all right?"
],
[
"wex",
"I'm going to be sick in a minute. After that, yes."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia has a spark on her palm that isn't hers. She knows. She is getting quick at knowing."
],
[
"pia",
"This one's from the canal. It's old. It's somebody's grandad."
],
{
"if": "a4_pia",
"then": [
[
"pia",
"I'm still not asking Quill. I'm telling you so you stop looking at me like that."
]
],
"else": [
[
"pia",
"Don't tell Quill. He'll want to write it down."
]
]
},
[
"nar",
"She lets it go. It goes up past the chimneys, toward the hill, where the Collegium lamps used to be."
],
{
"choice": [
{
"t": "\"You did well.\"",
"set": {
"a5_pia_well": 1
},
"note": "Pia already knew. She wanted to hear it.",
"steps": [
[
"pia",
"I know. I wanted you to say it."
]
]
},
{
"t": "\"Stay home next time.\"",
"set": {
"a5_pia_home": 1
},
"note": "Pia said no, nicely, which was worse.",
"steps": [
[
"pia",
"No. I'll stand behind you. That's not home. But it's not in front, either."
],
[
"me",
"That's not how it works."
],
[
"pia",
"It is now."
]
]
},
{
"t": "\"Wex. Teach her how to hold one.\"",
"set": {
"a5_pia_wex": 1
},
"note": "Wex is teaching Pia to hold a light. He charges in buttons.",
"steps": [
{
"R": "wex"
},
[
"wex",
"One button a lesson."
],
[
"pia",
"Two lessons a button."
],
[
"wex",
"Done."
],
[
"nar",
"Neither of them is sure who won."
]
]
}
]
},
{
"gain": {
"gold": 680,
"xp": 2900
}
},
[
"log",
"Lost lights go to warmth. A chimney on Coal Street became a fire because they thought it was somebody."
],
[
"log",
"Wex called them off it. Haig held the stairs. Pia gave back a spark that was somebody's grandad."
]
]
},
{
"id": "c33",
"act": 6,
"title": "Window Three",
"req": 49,
"blurb": "Mrs Fenn has a tin of biscuits and three thousand forms. The night porter says the lights are reading.",
"steps": [
{
"title": "Window Three"
},
{
"bg": "office"
},
{
"music": "story"
},
{
"L": "me",
"R": "a1_clerk"
},
[
"nar",
"Mrs Fenn has been at Window Three of Licensing for twenty-six years. There is a tin of biscuits under the counter that is older than some of the clerks."
],
[
"a1_clerk",
"You again. Biscuit?"
],
[
"me",
"Thank you."
],
[
"a1_clerk",
"They're from the spring. They were always from the spring."
],
[
"nar",
"Behind her, the office is full to the ceiling with brown boxes. Every reading Quill has done by hand since the lamps cracked has to be copied three times, filed twice, and posted once."
],
[
"a1_clerk",
"Three thousand and some since the thaw. I do them in pencil first. Ink is for when I'm sure."
],
{
"if": "official",
"then": [
[
"a1_clerk",
"Yours is in here somewhere. I did it myself. I had to look up how to spell the new word. I've never had to write it before, love, not at this window."
]
]
},
[
"a1_clerk",
"And something keeps getting into the archive at night. The night porter says it's lights. He says they're reading."
],
[
"me",
"Reading what?"
],
[
"a1_clerk",
"The old files. The dead ones. They go along the shelves and stop at a name and stay there. He found one this morning sitting on the drawer marked \"Abernathy to Ablett\" like a cat on a warm step."
],
[
"think",
"They go to their names. When there is no hand left to go home to, they go to the paper."
],
{
"L": "me",
"R": "varga"
},
[
"varga",
"Every reading in two hundred years has a file in the sealed stacks. The Registry wrote everything down. I have said that before. I did not expect it to become a public safety problem."
],
{
"if": "a5_hanne",
"then": [
[
"varga",
"Hanne's new column says the river has been running backwards with light since Tuesday. She was very annoyed about it."
]
]
},
[
"varga",
"Tonight the lights in the river came back up the drains, all at once. They are in the stacks. There are a great many of them, and every one is trying to find its own drawer at the same time."
],
{
"bg": "archive"
},
{
"music": "battle"
},
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"I came to count. Somebody said there would be a lot of something."
],
{
"battle": {
"id": "c33b1",
"name": "The Sealed Stacks",
"area": "archive",
"tier": 19,
"mission": "clear",
"ally": "isolde",
"waves": [
[
[
"wraith",
16
],
[
"spider",
12
]
],
[
[
"mage",
6
],
[
"wraith",
14
]
],
[
[
"knight",
6
],
[
"spider",
14
]
]
],
"tip": "Thousands of lost readings are pushing through the stacks to find their files. Some of them have stopped being polite."
}
},
{
"music": "tense"
},
[
"nar",
"In the middle of the archive is the card index: a hundred little drawers, floor to ceiling, one card for every person the Registry ever read. The lights have found it first. There are too many of them in it."
],
[
"isolde",
"Fifty, sixty, a hundred. No. I can't count that."
],
{
"music": "boss"
},
{
"battle": {
"id": "c33b2",
"name": "The Index",
"area": "archive",
"tier": 19,
"mission": "boss",
"ally": "isolde",
"boss": "a5_index",
"waves": [
[
[
"spider",
12
],
[
"wraith",
8
]
]
],
"tip": "They crowded into the card index and found each other instead of their names. Pull it apart."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a1_clerk"
},
[
"nar",
"The stacks are quiet afterwards, but full. There are lights sitting on every drawer, one or two to a drawer, waiting."
],
[
"a1_clerk",
"They want their names."
],
[
"me",
"They've found their names."
],
[
"a1_clerk",
"No, love. They've found the drawer. That's different. Somebody has to say it."
],
[
"nar",
"She puts her glasses on, takes the first ledger down, opens it, and licks her thumb."
],
[
"a1_clerk",
"Abernathy, Joan. Kinetic. Moderate. Read in the spring of the flood year."
],
[
"nar",
"A light comes off the drawer, goes once round her head, and goes out. Not out like a candle. Out like a person leaving a room."
],
{
"choice": [
{
"t": "Hold the ledger for her.",
"set": {
"a5_fenn_help": 1
},
"note": "You held the ledger. Mrs Fenn read until her voice went.",
"steps": [
[
"nar",
"He holds the ledger. She reads. At four in the morning her voice goes, and Isolde takes over, reading the names off like steps on a stair."
]
]
},
{
"t": "Go and fetch Quill.",
"set": {
"a5_fenn_quill": 1
},
"note": "Quill came in a coat over his nightshirt and read the names he had stamped himself.",
"steps": [
{
"R": "quill"
},
[
"nar",
"Quill arrives in a coat over his nightshirt. He reads the names he stamped himself. There are a great many. He does not skip any."
],
[
"quill",
"Ablett, Thomas. Thermal. Slight. I remember him. He asked if slight was a category."
]
]
},
{
"t": "Read some yourself.",
"set": {
"a5_fenn_me": 1
},
"note": "You read names until the windows went grey.",
"steps": [
[
"nar",
"He takes the second ledger. \"Ablett, Thomas. Thermal. Slight.\" A light goes once round his head and goes out. For a moment it is warm, like someone passing close behind you in a crowd."
]
]
}
]
},
[
"nar",
"By morning they have read eleven drawers. There are nine thousand drawers."
],
[
"a1_clerk",
"Pencil first. Ink when we're sure."
],
{
"gain": {
"gold": 700,
"xp": 3000
}
},
[
"log",
"The lost readings came back up from the river, into the Registry stacks. Each one wants its own file."
],
[
"log",
"Mrs Fenn reads them their names, and they leave. Eleven drawers done. Nine thousand to go."
]
]
},
{
"id": "c34",
"act": 6,
"title": "Roll Call",
"req": 49,
"blurb": "The roll goes up on the Registry doors. The first storm of October. Forty braziers and the sea.",
"steps": [
{
"title": "Roll Call"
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
"The roll goes up on the Registry doors on the first of October, eleven sheets long, nailed at the corners because the glue would not hold in the damp."
],
{
"if": "a5_vol",
"then": [
[
"calloway",
"Commander Penhallow brought me a volunteer count. I didn't believe it, so I counted it again. Six hundred and forty."
],
[
"calloway",
"The Breakwater Company. Most of Lantern Row. Everyone from Isolde's yard. And eleven Collegium fellows, who would like it noted that they walk slowly."
]
],
"else": [
{
"if": "a5_ask",
"then": [
[
"calloway",
"I asked. In print, in the Courant, with the real numbers. Six hundred people walked in and put their names down. I have no idea what to do with that. I have put it in a drawer, for now, with the good pens."
]
],
"else": [
[
"calloway",
"We drew it from the papers. Old ones and Quill's new ones. It is short. It was always going to be short. Then four hundred people turned up on the steps anyway, without being asked, and I have had to make a new form."
]
]
}
]
},
{
"if": "official",
"then": [
[
"calloway",
"Your name is on it. Sheet four. By law, at your rank."
],
[
"nar",
"It is. VEY, {N}. {RK}. Saltgate, nights. Under it, very small, in pencil, somebody has drawn a wasp."
]
],
"else": [
[
"calloway",
"Your name is not on it. E-minus does not go to the wall. I find that funny, in a way I am not able to show at work."
],
[
"me",
"I'll be there."
],
[
"calloway",
"I know. I have put a coat aside."
]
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
"R": "corin"
},
[
"nar",
"The Saltgate at night in October is a mile of wet stone, forty braziers, and the sea standing up on the other side of it like a crowd at a gate."
],
[
"nar",
"Wex has all four of his braziers lit. He has put a small paper flag on each one with a price written on it."
],
[
"corin",
"Vey."
],
[
"me",
"Lieutenant."
],
[
"corin",
"Captain, now. They gave it to me in August because nobody else wanted the paperwork."
],
[
"corin",
"Sunline. A. I light the wall end to end when it gets bad. It gets bad about two in the morning. I want you in the middle."
],
{
"music": "battle"
},
{
"battle": {
"id": "c34b1",
"name": "The Saltgate, October",
"area": "wall",
"tier": 19,
"mission": "survive",
"ally": "corin",
"time": 80,
"waves": [
[
[
"wraith",
18
],
[
"bat",
16
]
],
[
[
"knight",
8
],
[
"wraith",
14
]
],
[
[
"drake",
4
],
[
"mage",
6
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
"tip": "The first storm. Every lost light in the sea is riding in on it. Hold the middle until Corin lights the wall."
}
},
{
"music": "tense"
},
[
"nar",
"At two in the morning, exactly when she said, Corin lights the wall. A line of white runs a mile along the stone, end to end, and for one breath the whole storm can see itself."
],
[
"nar",
"What it shows is a wave higher than the others, coming in slow, carrying something."
],
{
"music": "boss"
},
{
"battle": {
"id": "c34b2",
"name": "The October Sea",
"area": "wall",
"tier": 19,
"mission": "boss",
"ally": "marrow",
"boss": "a5_sea",
"waves": [
[
[
"wraith",
14
],
[
"bat",
10
]
]
],
"tip": "It comes every autumn. This year it is carrying something. Break it on the stone."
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
"At dawn the sea goes back to being the sea. The wall is still there. Nobody on the Saltgate drowned. Marrow counts them twice to be sure, and then a third time, out loud, because Isolde is watching."
],
[
"marrow",
"Nineteen hundred and four. Four over."
],
[
"me",
"Who are the four?"
],
[
"marrow",
"Fellows. From the Collegium. Walked up slow. Got here at midnight. Held a brazier each and didn't say a word."
],
{
"L": "me",
"R": "penhallow"
},
[
"penhallow",
"First year since the Levy I didn't do the subtraction."
],
[
"me",
"How was it?"
],
[
"penhallow",
"Terrible. I didn't know what to do with my hands."
],
[
"nar",
"He looks out at the sea. It is grey and flat and full of small lights. Too many. They are gathering about a mile out, close together, like boats waiting for a tide."
],
[
"penhallow",
"That's not the storm."
],
{
"gain": {
"gold": 720,
"xp": 3100
}
},
[
"log",
"The roll went up. The wall held on its first night. Nineteen hundred and four. Nobody drowned."
],
[
"log",
"There are lights a mile out to sea, waiting. Penhallow says that is not the storm."
]
]
},
{
"id": "c35",
"act": 6,
"title": "The October Tide",
"req": 50,
"blurb": "Everything the sea sent back is under the Breakwater. Corin says down is the same as last time.",
"steps": [
{
"title": "The October Tide"
},
{
"bg": "docks"
},
{
"music": "story"
},
{
"L": "me",
"R": "hanne"
},
{
"if": "a5_hanne",
"then": [
[
"hanne",
"I started a column for the sea. You told me to. I've been sorry ever since. Look at it."
]
],
"else": [
[
"hanne",
"I don't log the sea. I have been logging the sea. Don't tell anyone."
]
]
},
[
"nar",
"The page is black with pencil. Marks on top of marks, until the paper has gone shiny."
],
[
"hanne",
"Every light that went out to sea in the spring came back in on the October tide. They tried home. Home was the river. The river was the sea. The sea sent them back."
],
[
"hanne",
"They're under the Breakwater now, at the old root, where the basin was. Thousands. Pressing into each other. They don't fit."
],
{
"L": "me",
"R": "a4_ashe"
},
[
"nar",
"Professor Ashe is on the dock with her notebook shut, which nobody has seen before."
],
[
"a4_ashe",
"I spent forty years measuring people with a machine that kept a little of each of them. That is under the Breakwater now. That is my life's work. I would like to look at it."
],
[
"a4_ashe",
"I do not know what it wants. I know what I would want. I would want someone to know I had been there."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"Down is the same as last time. Narrow, wet, and it gets worse."
],
[
"me",
"You came last time."
],
[
"corin",
"I came last time."
],
{
"bg": "seam"
},
{
"music": "battle"
},
{
"battle": {
"id": "c35b1",
"name": "The Root Stair",
"area": "seam",
"tier": 20,
"mission": "escape",
"ally": "corin",
"time": 60,
"waves": [
[
[
"wraith",
18
],
[
"spider",
12
]
],
[
[
"mage",
8
],
[
"wraith",
14
]
],
[
[
"knight",
8
],
[
"drake",
3
]
]
],
"tip": "The stair is flooding with lights coming up. Hold until the way down clears, then get through."
}
},
{
"music": "tense"
},
[
"nar",
"At the bottom the lights are not a shape yet. They are a room. A room made of small lights, all pressed together, and every one of them is a Tuesday at the Measurement Hall a hundred or two hundred years ago, and a stamp, and a word."
],
[
"nar",
"{N} hears the words. Not out loud. More like remembering something you were told once. Slight. Moderate. Considerable. Negligible. Negligible. Negligible."
],
[
"think",
"There are a lot of us."
],
{
"if": "official",
"then": [
[
"think",
"Mine came home in the spring, and then Quill read me again and wrote a new word. These never got a second word. One reading. For life."
]
],
"else": [
[
"think",
"Mine came home in the spring. Most of these never got a second reading. They had one word, for life, and then the lamp kept it."
]
]
},
{
"L": "me",
"R": "corin"
},
[
"corin",
"They're closing up. On the stair. On us."
],
[
"me",
"They're frightened."
],
[
"corin",
"Frightened things are the dangerous ones. I read that somewhere. I think I wrote it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c35b2",
"name": "Every Tuesday",
"area": "seam",
"tier": 20,
"mission": "hold",
"ally": "corin",
"time": 70,
"waves": [
[
[
"wraith",
20
],
[
"bat",
16
]
],
[
[
"mage",
8
],
[
"wraith",
16
]
],
[
[
"golem",
4
],
[
"wraith",
14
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
"tip": "They are pressing in from every side. Keep the stair open behind you."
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
"They hold the stair. That is all. Nothing breaks. The room of lights pulls back a yard and waits, shivering, the way a crowd waits when nobody has told it anything."
],
[
"corin",
"We can't fight a room."
],
[
"me",
"We're not going to."
],
[
"think",
"Mrs Fenn read them their names, and they went. These have no drawers. Nobody wrote them down properly. They only have the one word."
],
[
"think",
"So give them a second one."
],
{
"choice": [
{
"t": "Fetch Quill and the brass plates.",
"set": {
"a5_q": 1
},
"note": "You went for Quill. The plates listen. That is all they do.",
"steps": [
[
"me",
"The plates only listen. That's what these want. Somebody to listen, and then say something new."
],
[
"corin",
"I'll hold the stair. Go."
]
]
},
{
"t": "Fetch Mrs Fenn and the ledgers.",
"set": {
"a5_f": 1
},
"note": "You went for Mrs Fenn. Pencil first. Ink when you're sure.",
"steps": [
[
"me",
"Fenn knows how to read to them. She's been doing it for a month."
],
[
"corin",
"I'll hold the stair. Go."
]
]
},
{
"t": "Fetch the Row. All of it.",
"set": {
"a5_row": 1
},
"note": "You went for Lantern Row. Everyone who would come.",
"steps": [
[
"me",
"There are thousands. One person can't do it. A street can."
],
[
"corin",
"I'll hold the stair. Go. Run."
]
]
}
]
},
{
"gain": {
"gold": 760,
"xp": 3200
}
},
[
"log",
"Every light the sea sent back is under the Breakwater, in one room. One stamp and one word each, for two hundred years."
],
[
"log",
"We cannot fight a room. I went to get help. Corin is holding the stair."
]
]
},
{
"id": "c36",
"act": 6,
"title": "Present",
"req": 50,
"blurb": "Four brass plates in a laundry basket. One word, said properly, as many times as it takes.",
"steps": [
{
"title": "Present"
},
{
"bg": "seam"
},
{
"music": "tense"
},
{
"L": "me",
"R": "quill"
},
{
"if": "a5_row",
"then": [
[
"nar",
"Half of Lantern Row comes down the root stair in a line, holding lamps, in coats over their nightclothes. Odile is at the front with the job board under her arm, because she was not leaving it on its own."
],
[
"nar",
"Quill is somewhere in the middle with the four brass plates in a laundry basket. Maren has the other handle."
]
],
"else": [
{
"if": "a5_f",
"then": [
[
"nar",
"Mrs Fenn comes down the root stair one step at a time with a ledger under each arm and the biscuit tin balanced on top. Quill is behind her with the plates. He has been told to bring them. He was not asked."
]
],
"else": [
[
"nar",
"Quill comes down the root stair with the four brass plates in a laundry basket. Maren has the other handle. She was up anyway, she says. She is not, she says, there for him."
]
]
}
]
},
[
"nar",
"Quill sets the plates on a crate. He lays the felt over a barrel. He sits on another crate, opens his ledger to a clean page, and takes the cap off his pen."
],
[
"quill",
"The plates listen. That is all they do. I would like everybody to be quiet, please, so they can."
],
[
"nar",
"It goes quiet. Even the water."
],
[
"nar",
"The first light comes away from the wall of lights and crosses the felt, slowly, at about the speed of a man walking to a job he doesn't like."
],
[
"nar",
"It touches the felt. It does not go out. It leaves a mark, very small."
],
[
"quill",
"Present."
],
[
"nar",
"It goes. Up the stair, through the drain, and out. Somebody, somewhere upstairs, feels warm for a second and does not know why."
],
[
"nar",
"The second light crosses. Quill says it again. Then the third."
],
[
"nar",
"Then the middle of the room, where the lights have pressed together the hardest for the longest, starts to move. It is too loud in there to hear a man on a crate saying one word."
],
{
"music": "boss"
},
{
"battle": {
"id": "c36b1",
"name": "The Unclaimed",
"area": "seam",
"tier": 20,
"mission": "boss",
"protect": "quill",
"boss": "a5_crowd",
"waves": [
[
[
"wraith",
14
],
[
"knight",
6
]
]
],
"tip": "The part that pressed together hardest cannot hear the plates over itself. Break it open. Keep Quill reading."
}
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
"When it breaks, it breaks into ordinary lights, thousands of them, and they do not rush. They line up. Of everything that happened in Kessel Reach that year, it is the part people will tell their grandchildren: the lights lined up."
],
[
"nar",
"It takes all night. Quill reads until his voice goes. Then Mrs Fenn. Then Isolde, counting. Then Maren, then Odile, then Bran, who says \"Present\" like it is costing him money, then Pia, who says it like she means it, and then {N}."
],
[
"think",
"Present. Present. Present."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Near dawn a light crosses the felt, the colour of a stove. Teo is standing at the back. He doesn't say anything. Quill looks up at him and waits, and goes on waiting, and Teo says it."
],
[
"teo",
"Present."
],
[
"nar",
"The last one crosses at seven. The room is dark and wet and ordinary. Somebody's lamp is the only light in it."
],
{
"bg": "hall"
},
{
"L": "me",
"R": "quill"
},
[
"nar",
"A week later the brass lamp at the top of the Hall steps goes away on a cart. Nobody worked out whose job it was. Bran did it, with the knee."
],
[
"quill",
"The Registry has asked me to stay on. Plates and felt. Any day but Sunday. I said I would think about it."
],
[
"me",
"Will you?"
],
[
"quill",
"I have thought about it. I am staying. Somebody has to say the words properly."
],
{
"if": "official",
"then": [
[
"quill",
"Your papers say {RK}. They will say something else in a year, I expect. Come back and I will write it down. It is not a sentence, Mr Vey. It is a reading."
]
],
"else": [
[
"quill",
"Your papers still say E-minus. The chair is there. It will be there next year. I find I am in no hurry for you."
]
]
},
{
"L": "me",
"R": "calloway"
},
{
"if": "a5_ask",
"then": [
[
"calloway",
"The Levy Act goes to the council in spring. Section fourteen is struck out. The wall is asked for first and drawn second. Anyone may be read again, any year, up or down, and nobody is a fraud for growing."
]
],
"else": [
{
"if": "a5_vol",
"then": [
[
"calloway",
"The Levy Act goes to the council in spring. Section fourteen is struck out. Volunteers first, the roll second. Penhallow wrote that part. He used a very small pencil."
]
],
"else": [
[
"calloway",
"The Levy Act goes to the council in spring. Section fourteen is struck out. Anyone may be read again, any year, and nobody is a fraud for growing. It took nine meetings."
]
]
}
]
},
[
"calloway",
"I was rude at four of them. I would like that noted."
],
{
"bg": "room"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Canal Street. The laundry is open, the yard is full, and the washing is out in November, which Maren says is foolish and does every year."
],
{
"if": "a4_pia",
"then": [
[
"pia",
"I've decided. When I'm sixteen I'm going to Quill. I'm not asking. I'm telling him."
],
[
"me",
"Telling him what?"
],
[
"pia",
"Present."
]
],
"else": [
[
"pia",
"When I'm sixteen I'm going to make it go fast on purpose, so it scorches the felt and Quill has to get a new one."
]
]
},
{
"L": "me",
"R": "maren"
},
[
"maren",
"She will, too."
],
[
"nar",
"That night {N} sits on the step of the yard and takes his papers out of his shirt."
],
{
"if": "official",
"then": [
[
"nar",
"Two sets. The old ones, soft at the folds. The new ones, {RK}, in Quill's square hand. He keeps them together. The new one does not cancel the old one. They were both true, on the day."
]
],
"else": [
[
"nar",
"One set. Soft at the folds. \"E-minus. Projectile. Negligible.\" He has started to think of it the way you think of a coat you grew out of and kept anyway."
]
]
},
[
"nar",
"He holds his hand out, low, over the cobbles, and makes one mote, as small as it will go. It drifts across the yard at walking pace and stops, and hangs there, humming a little, and nobody measures it."
],
{
"gain": {
"gold": 1200,
"xp": 4000
}
},
[
"log",
"The lights lined up. Quill read every one of them a second word. It took all night and most of the Row."
],
[
"log",
"Section fourteen is gone. Anyone can be read again, any year. Nobody is a fraud for growing."
]
]
}
],
"jobs": [
{
"id": "j_a5_brazier",
"tip": "Keep Wex's four braziers lit while the sea throws things at them.",
"name": "Brazier Watch",
"giver": "wex",
"req": 47,
"area": "wall",
"tier": 18,
"mission": "survive",
"waves": [
[
[
"wraith",
16
],
[
"bat",
14
]
],
[
[
"knight",
6
],
[
"wraith",
12
]
],
[
[
"drake",
3
],
[
"wraith",
12
]
]
],
"boss": null,
"time": 60,
"reward": {
"gold": 520,
"xp": 1500
},
"intro": [
[
"wex",
"Four braziers. One of me. Something keeps coming up the wall at three. I'll pay you in coin. Real coin. Don't look at me like that."
]
]
},
{
"id": "j_a5_drawers",
"tip": "Clear the stacks so Mrs Fenn can get on with the names.",
"name": "Nine Thousand Drawers",
"giver": "a1_clerk",
"req": 48,
"area": "archive",
"tier": 19,
"mission": "clear",
"waves": [
[
[
"wraith",
16
],
[
"spider",
12
]
],
[
[
"mage",
6
],
[
"wraith",
14
]
],
[
[
"knight",
6
],
[
"spider",
12
]
]
],
"boss": null,
"time": 0,
"reward": {
"gold": 560,
"xp": 1650
},
"intro": [
[
"a1_clerk",
"Some of them are getting impatient, love. Clear me a shelf and I'll do the rest. Biscuit?"
]
]
},
{
"id": "j_a5_wells",
"tip": "Another old well under the Row is filling up. Empty it before it finds a shape.",
"name": "The Other Wells",
"giver": "hanne",
"req": 49,
"area": "sewer",
"tier": 19,
"mission": "boss",
"waves": [
[
[
"wraith",
12
],
[
"bat",
10
]
]
],
"boss": "a5_choir",
"time": 0,
"reward": {
"gold": 640,
"xp": 1900
},
"intro": [
[
"hanne",
"There are seven old wells under the Row. You did one. My column says six more. My column is never wrong. It is often rude."
]
]
}
],
"pits": []
});})();

