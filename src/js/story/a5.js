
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
"blurb": "No more lamp. Just plates and felt. Three hundred people a week ask to be Measured lower. And the floor under the Hall is humming again.",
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
"A month after the lamps cracked, the Measuring Hall is open again. Like a shop after a fire. Same door. Smaller sign."
],
[
"nar",
"The brass lamp sits under a sheet at the top of the steps. Nobody's taken it away. Nobody knows whose job that is."
],
[
"nar",
"Proctor Quill has gone back to the old way. A long table, four brass plates, and a board of green felt. The plates don't keep anything. They only listen."
],
{
"if": "official",
"then": [
[
"quill",
"Mr Vey. You came in last week. The felt still has your mark on it. I put a chair in front of it so people stop touching it."
]
],
"else": [
[
"quill",
"Mr Vey. If you've come to be Measured, there's a chair. There's always a chair now. Any day but Sunday."
]
]
},
[
"me",
"How many came in this week?"
],
[
"quill",
"Three hundred and twelve. Guess what they asked for."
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
"He turns his ledger around. Down the side, in his neat handwriting: \"asks to be read lower.\" \"Asks to be read lower.\" \"Asks lower, mentions bad knee.\""
],
[
"quill",
"The autumn wall draft is picked from people's papers. The papers came from the lamps. The lamps are broken. So everyone who thinks a lamp read them too high is here, asking me to check again."
],
[
"think",
"Nobody comes in asking to be read higher. Higher means the wall."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Bran is fourth in line, cap in both hands, standing on his bad knee a little so it shows."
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
"My knee is a C. Stone-skin. Eleven autumns on the wall. It'd like a rest. So would the rest of me."
],
[
"me",
"You want a D."
],
[
"bran",
"I want Thursdays off. A D is how you get them."
],
[
"nar",
"He puts his hand on the first plate. The plates hum. Under the table, the floor hums back, a little lower. Plates don't do that."
],
[
"quill",
"That's not me."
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
"tip": "Something crawled up through the old crack! Keep Quill alive. He won't leave his ledger."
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
"What came up was small. Thin threads of light, like the ones that went home in spring. These ones didn't go home. They circled under the floor, searching, and found the plates."
],
[
"quill",
"The plates listen. That's all they do. Something down there really wanted to be listened to."
],
[
"me",
"Whose are they?"
],
[
"quill",
"I guess that's the question."
],
{
"L": "me",
"R": "bran"
},
[
"nar",
"Bran's reading is on the felt. A hand-sized scorch mark, plus a crack in the board where he shoulder-charged a ghost into it."
],
[
"quill",
"C. Stone-skin. Strong. Sorry, Bran."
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
"Calloway waits in Quill's back office in her mended cardigan. Eight weeks of calendar pinned to the wall. A red line through the first week."
],
[
"calloway",
"Mr Vey. Sit if you like. I won't."
],
[
"calloway",
"The autumn wall draft is picked in eight weeks. It's picked from papers. The papers came from broken lamps that kept a bit of everyone. I can't trust a single page, and I have to use all of them."
],
[
"calloway",
"The Saltgate wall needs nineteen hundred people this October. The papers give me twelve hundred I'd actually send. Commander Penhallow is doing the maths right now. He enjoys it less than people think."
],
[
"me",
"Why tell me?"
],
[
"calloway",
"Because three hundred people came in this week to be read lower. And one person from Lantern Row could walk in and be read higher, and the whole city would know by dinner. I'm not asking. I'm just showing you the maths."
],
{
"choice": [
{
"t": "\"Ask people. Tell them the truth about the wall, and ask for volunteers.\"",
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
"You once told me the wall broke because nobody knew who could hold it."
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
"t": "\"I'll get Measured when I'm ready. Not as an example.\"",
"set": {
"a5_ready": 1
},
"note": "Your reading is your business. You said so out loud.",
"steps": [
[
"calloway",
"That's the right answer, and I don't like it."
],
[
"me",
"Which part?"
],
[
"calloway",
"The part where it's right."
]
]
},
{
"t": "\"Measure the people already on the wall first.\"",
"set": {
"a5_wall": 1
},
"note": "Calloway will re-Measure the Breakwater Company first.",
"steps": [
[
"me",
"There are people on that wall whose papers say E. You've seen them hold it. Measure them first."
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
"Quill Measures people at the old table now. Plates, felt, no lamp. Almost everyone asks to be read lower."
],
[
"log",
"Something under the Hall wanted to be heard. Calloway has eight weeks left, and one crossed off."
],
{
"if": "!official",
"then": [
[
"log",
"The chair at the Hall is mine whenever I want it. Whatever the plates say, everyone will know."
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
"blurb": "Hanne has a new column in her notebook. The old wells under the Row are full of light.",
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
"Hanne has kept crack logs for nine years, with a pencil so short she holds it with two fingers. Since spring, she's added a new column. It says \"Left over.\""
],
[
"hanne",
"Everything the lamp kept went home in spring. Mostly. A thread finds a hand. The hand takes it. Done."
],
[
"hanne",
"But some threads had no hand to go to."
],
[
"me",
"People who moved away."
],
[
"hanne",
"People who died. Two hundred years of Measuring, and the lamp kept a bit of everyone. Most of everyone is dead."
],
[
"nar",
"She shows him the column. Under the Row are old wells, bricked over when the canal was built. Her pencil marks cluster around them like coins around a drain."
],
[
"hanne",
"They go where water goes. Down. Then they sit there, pile up, and wait for someone to come get them."
],
{
"L": "me",
"R": "marrow"
},
[
"marrow",
"The Company's going down Well Street tonight. Breakwater Company. Fraud Company. Whatever we're called this week. Teo's coming. He's been quiet."
],
[
"me",
"Teo's always quiet."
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
"tip": "The old well is filling up. Hold the tunnel with Teo while the squad lifts the grate!"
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
"The well at the end of Well Street is wide and dry, and full to the top with light, like a bowl of milk."
],
[
"nar",
"It's not one light. It's thousands of tiny ones, each the size of a pea. Nobody's best moment. Everybody's ordinary Tuesday."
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
"Teo holds his hand over the well. One light floats up to it, stops, and doesn't go in. He's not who it's looking for."
],
[
"teo",
"It doesn't know me. I was four."
],
[
"nar",
"Then the light in the well does what water does when there's too much in too small a space."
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
"tip": "Boss! Too many little lights squished into one monster. Break it up so they can spread out."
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
"When the monster breaks, the lights don't go out. They spread out like they wanted to, along the old tunnel, down to the canal, and away."
],
[
"nar",
"Teo watches one float past at knee height, the colour of a stove. He doesn't reach for it."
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
"t": "Sit with Teo for a while.",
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
"They sit on the canal wall with their boots over the water. Nobody says anything for a long time. For Teo, this counts as a conversation."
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
"note": "Hanne started a new column. It says \"Sea\".",
"steps": [
[
"hanne",
"The sea isn't a crack."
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
"note": "You walked them to the river mouth. They went out with the tide.",
"steps": [
[
"nar",
"He walks the canal path beside them in the dark, all the way to the river mouth. The water goes wide and grey, and the lights drift out one by one, like people leaving after a long meeting."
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
"Not everything went home. The bits of people who died had nowhere to go. They pooled in the old wells under the Row."
],
[
"log",
"They went to the river. Hanne says then the sea. She doesn't log the sea."
]
]
},
{
"id": "c31",
"act": 6,
"title": "Arithmetic",
"req": 48,
"blurb": "Commander Penhallow walks into Lantern Row alone, with maths that doesn't add up.",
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
"Commander Penhallow comes to Lantern Row on a Wednesday. Alone. On foot. In a coat that's been let out twice."
],
[
"nar",
"The whole street notices. People stop sweeping and just hold their brooms."
],
[
"penhallow",
"Mr Vey. I'm not here to arrest you. I'd like that clear before Mrs Marsh throws something."
],
{
"L": "odile",
"R": "penhallow"
},
[
"odile",
"I wasn't going to throw it. I was going to drop it. From high up."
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
"Walk with me. I've got maths that won't add up."
],
{
"bg": "wall"
},
[
"nar",
"The Saltgate is the oldest part of the sea wall. A mile of black stone with the city on one side and nothing on the other. On a calm spring day it looks like it couldn't possibly need nineteen hundred people."
],
[
"penhallow",
"Nineteen hundred to hold it in October. Twelve hundred I trust on paper. Seven hundred short."
],
[
"penhallow",
"Before the Levy law, the wall was always short, and people drowned for it. Since then, we've always been full. I know what that cost. I did the maths."
],
[
"penhallow",
"Now half the city wants to be read lower and the other half doesn't trust the readings. I'm a wall, son. I hold up what's put on me. I can't hold up a rumour."
],
{
"if": "official",
"then": [
[
"penhallow",
"Your papers crossed my desk. Quill's handwriting. {RK}. I read it twice. I don't do that."
]
],
"else": [
[
"penhallow",
"Your papers still say E-minus. We both know what happened on that roof. I won't say it. It's your business, not mine."
]
]
},
[
"nar",
"Down the wall, something slams into the stone from the sea side, hard enough to scare off the gulls."
],
[
"penhallow",
"They've been doing that since spring. Little ones. Not storms. Something in the water wants to get in."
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
"tip": "Penhallow is watching how you fight. Show him what you've got!"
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
{
"ask": "penhallow"
},
[
"penhallow",
"I could draft you tomorrow, based on what I just saw. The law lets me."
],
[
"me",
"Will you?"
],
[
"penhallow",
"No. Then it'd be my choice again. I'd like it to be yours."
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
"Here's what I'd like. Go to the Hall and get Measured in front of the queue. Not for me. For the twelve hundred."
],
[
"penhallow",
"When people see someone get read higher and walk out without being shipped to the wall, they stop being scared of the plates."
],
{
"choice": [
{
"t": "\"I'll go when I'm ready. I'm not a poster.\"",
"set": {
"a5_notposter": 1
},
"note": "Penhallow nodded slowly, the way a wall would nod.",
"steps": [
[
"penhallow",
"Fair. Posters get wet."
]
]
},
{
"t": "\"Put the Breakwater Company on the wall first. On full pay.\"",
"set": {
"a5_pay": 1
},
"note": "Penhallow said he'd try. He doesn't usually say \"try\".",
"steps": [
[
"penhallow",
"With what money?"
],
[
"me",
"The Collegium's. Varga has the records."
],
[
"penhallow",
"I'll try."
],
[
"nar",
"From his face, he hasn't said \"try\" in thirty years and doesn't like how it tastes."
]
]
},
{
"t": "\"Count the volunteers before you draft anyone.\"",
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
"I'm never surprised. That's why they keep me."
],
[
"nar",
"He writes it down anyway, in a little book, with a pencil way too small for his hand."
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
"Penhallow walked me along the Saltgate. Needs nineteen hundred, trusts twelve hundred. Something in the sea keeps hitting the wall."
],
[
"log",
"He wants me Measured in front of the queue, so people stop being scared of the plates."
]
]
},
{
"id": "c32",
"act": 6,
"title": "Kindling",
"req": 48,
"blurb": "Wex has a job and won't stop talking about it. A chimney on Coal Street hasn't been swept in nine years.",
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
"Wex has a job. He wants everyone to know. He tells people about it in the bread queue."
],
[
"wex",
"Fire-keeper. Saltgate, night shift. Four fire pits. Light them at dusk, keep them going till dawn. Long-lasting. It's literally my rank."
],
[
"me",
"Is it hard?"
],
[
"wex",
"It's super easy. That's the problem. I keep wanting to mess with it."
],
[
"nar",
"He holds out his hand. An egg-sized flame sits on his palm. It doesn't grow, doesn't go out, and doesn't seem to need him at all."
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
"Wex closes his hand and opens it again. Around the flame, three or four faint threads of light slowly circle, like moths too polite to land."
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
"At ten past nine, a fire starts at the top of Coal Street, in a chimney Mrs Quarrie has meant to get swept for nine years."
],
[
"nar",
"It should be a small fire. Then hundreds of lost lights rise off the canal toward the heat, and every one that touches the flame makes it bigger."
],
[
"pia",
"It's eating them. No. They're feeding it. They think it's a person."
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
"tip": "The fire is pulling in lost lights from the canal, and they're hot! Keep Pia close. She won't go home."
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
"On the stairs of number nine, where the smoke is worst, an old man in a Collegium coat stands up straight with his palm held out. The light coming off it is exactly kitchen-sized."
],
[
"a4_haig",
"This way. Watch the fourth step. It's never been right."
],
[
"nar",
"Eleven people come down past him in the light. He counts them out loud, slowly, like Isolde taught him."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"The fire's out by midnight. Wex walks into the middle of Coal Street and holds up his hand, and the lights leave the chimneys and come to him instead. All of them. They sit around his flame and go quiet."
],
[
"wex",
"Long-lasting. See? It's in the name."
],
[
"me",
"You okay?"
],
[
"wex",
"I'm gonna throw up in a minute. After that, yeah."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"There's a spark on Pia's palm that isn't hers. She knows. She's getting quick at knowing."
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
"She lets it go. It floats up past the chimneys toward the hill where the Collegium lamps used to be."
],
{
"choice": [
{
"t": "\"You did well.\"",
"set": {
"a5_pia_well": 1
},
"note": "Pia already knew. She just wanted to hear it.",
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
"No. I'll stand behind you. That's not home. But it's not in front either."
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
"Lost lights go to heat. A chimney on Coal Street turned into a fire because they thought it was a person."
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
"blurb": "Mrs Fenn has a tin of biscuits and three thousand forms. The night guard says the lights are reading.",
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
"Mrs Fenn has worked at Window Three of the Licence office for twenty-six years. The biscuit tin under her counter is older than some of the clerks."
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
"Behind her, the office is stacked to the ceiling with boxes. Every reading Quill has done by hand since the lamps broke has to be copied three times, filed twice, and posted once."
],
[
"a1_clerk",
"Three thousand and something since the thaw. I do them in pencil first. Ink is for when I'm sure."
],
{
"if": "official",
"then": [
[
"a1_clerk",
"Yours is in here somewhere. I did it myself. Had to look up how to spell the new word. Never had to write that one at this window before, love."
]
]
},
[
"a1_clerk",
"And something keeps getting into the archive at night. The night guard says it's lights. He says they're reading."
],
[
"me",
"Reading what?"
],
[
"a1_clerk",
"The old files. Dead people's files. They float along the shelves, stop at a name, and stay there. This morning he found one sitting on a drawer like a cat on a warm step."
],
[
"think",
"They go to their names. When there's no hand left to go home to, they go to the paper."
],
{
"L": "me",
"R": "varga"
},
[
"varga",
"Every Measuring in two hundred years has a file in the locked stacks. The Registry wrote everything down. I've said that before. I didn't expect it to become a public safety problem."
],
{
"if": "a5_hanne",
"then": [
[
"varga",
"Hanne's new column says the river has been flowing backwards with light since Tuesday. She was very annoyed."
]
]
},
[
"varga",
"Tonight the lights in the river came back up the drains, all at once. They're in the stacks. Lots of them. And every one is trying to find its own drawer at the same time."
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
"I came to count. Somebody said there'd be a lot of something."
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
"tip": "Thousands of lost lights are shoving through the archive to find their files. Some of them got rude. Clear them out!"
}
},
{
"music": "tense"
},
[
"nar",
"In the middle of the archive is the card index. A hundred little drawers, floor to ceiling, one card for every person the Registry ever Measured. The lights found it first. Way too many of them."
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
"tip": "Boss! They crammed into the card index and stuck together into a monster. Tear it apart!"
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
"Afterwards the archive is quiet, but full. Lights sit on every drawer, one or two each, waiting."
],
[
"a1_clerk",
"They want their names."
],
[
"me",
"They found their names."
],
[
"a1_clerk",
"No, love. They found the drawer. That's different. Somebody has to say the name."
],
[
"nar",
"She puts on her glasses, takes down the first ledger, opens it, and licks her thumb."
],
[
"a1_clerk",
"Abernathy, Joan. Pushing power. Medium. Measured in the spring of the flood year."
],
[
"nar",
"A light floats off the drawer, circles her head once, and goes out. Not like a candle. Like a person leaving a room."
],
{
"choice": [
{
"t": "Hold the ledger for her.",
"set": {
"a5_fenn_help": 1
},
"note": "You held the ledger. Mrs Fenn read until she lost her voice.",
"steps": [
[
"nar",
"He holds the ledger. She reads. At four in the morning she loses her voice, and Isolde takes over, reading names like counting steps on a stair."
]
]
},
{
"t": "Go get Quill.",
"set": {
"a5_fenn_quill": 1
},
"note": "Quill came in a coat over his pyjamas and read out names he'd stamped himself.",
"steps": [
{
"R": "quill"
},
[
"nar",
"Quill shows up in a coat over his pyjamas. He reads the names he stamped himself. There are so many. He doesn't skip one."
],
[
"quill",
"Ablett, Thomas. Heat power. Slight. I remember him. He asked if \"slight\" was a real category."
]
]
},
{
"t": "Read some yourself.",
"set": {
"a5_fenn_me": 1
},
"note": "You read names until the windows turned grey.",
"steps": [
[
"nar",
"He takes the second ledger. \"Ablett, Thomas. Heat power. Slight.\" A light circles his head once and goes out. For a second it's warm, like someone brushing past you in a crowd."
]
]
}
]
},
[
"nar",
"By morning they've done eleven drawers. There are nine thousand drawers."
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
"The lost lights came back up from the river into the Registry archive. Each one wants its own file."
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
"blurb": "The wall list goes up on the Registry doors. The first October storm. Forty fire pits against the sea.",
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
"The wall list goes up on the Registry doors on October first. Eleven pages long, nailed at the corners because glue won't stick in the damp."
],
{
"if": "a5_vol",
"then": [
[
"calloway",
"Commander Penhallow brought me a volunteer count. I didn't believe it, so I counted again. Six hundred and forty."
],
[
"calloway",
"The Breakwater Company. Most of Lantern Row. Everyone from Isolde's yard. And eleven Collegium researchers, who'd like it noted that they walk slowly."
]
],
"else": [
{
"if": "a5_ask",
"then": [
[
"calloway",
"I asked. In the newspaper, with the real numbers. Six hundred people walked in and signed up. I have no idea what to do with that. I've put it in a drawer for now, with the good pens."
]
],
"else": [
[
"calloway",
"We picked from the papers. Old ones and Quill's new ones. It's short. It was always going to be short. Then four hundred people showed up on the steps anyway, without being asked, and I had to make a new form."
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
"Your name's on it. Page four. By law, at your rank."
],
[
"nar",
"It is. VEY, {N}. {RK}. Saltgate, nights. Under it, tiny, in pencil, someone has drawn a wasp."
]
],
"else": [
[
"calloway",
"Your name isn't on it. E-minus doesn't go to the wall. I find that funny, in a way I'm not allowed to show at work."
],
[
"me",
"I'll be there."
],
[
"calloway",
"I know. I've set a coat aside for you."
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
"The Saltgate on an October night: a mile of wet stone, forty fire pits, and the sea rising on the other side like a crowd at a gate."
],
[
"nar",
"Wex has all four of his fires lit. He's stuck a little paper flag with a price on each one."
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
"Captain now. They gave it to me in August because nobody else wanted the paperwork."
],
[
"corin",
"Sunline. Rank A. When it gets bad, I light the whole wall end to end. It gets bad around two in the morning. I want you in the middle."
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
"tip": "The first storm! Every lost light in the sea is riding in on it. Hold the middle until Corin lights up the wall."
}
},
{
"music": "tense"
},
[
"nar",
"At two in the morning, right when he said, Corin lights the wall. A white line runs a full mile along the stone, and for one breath the whole storm can see itself."
],
[
"nar",
"And what it shows is one wave taller than the rest, rolling in slowly, carrying something."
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
"tip": "Boss! The big autumn wave is carrying a monster this year. Smash it against the wall!"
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
"At dawn the sea goes back to being just the sea. The wall's still there. Nobody on the Saltgate drowned. Marrow counts everyone twice, then a third time out loud, because Isolde is watching."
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
"Researchers. From the Collegium. Walked up slowly. Got here at midnight. Each held a fire pit and didn't say a word."
],
{
"L": "me",
"R": "penhallow"
},
[
"penhallow",
"First year since the Levy law I didn't have to do the maths."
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
"He looks out at the sea. Grey, flat, and full of small lights. Too many. They're gathering about a mile out, bunched together, like boats waiting for the tide."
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
"The wall list went up. The wall held on its first night. Nineteen hundred and four. Nobody drowned."
],
[
"log",
"There are lights a mile out at sea, waiting. Penhallow says that's not the storm."
]
]
},
{
"id": "c35",
"act": 6,
"title": "The October Tide",
"req": 50,
"blurb": "Everything the sea sent back is under the Breakwater. Corin says going down is the same as last time.",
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
"I started a column for the sea. You told me to. I've regretted it ever since. Look at it."
]
],
"else": [
[
"hanne",
"I don't log the sea. I've been logging the sea. Don't tell anyone."
]
]
},
[
"nar",
"The page is black with pencil. Marks on top of marks until the paper's gone shiny."
],
[
"hanne",
"Every light that went out to sea in spring came back on the October tide. They tried to go home. Home was the river. The river was the sea. The sea sent them back."
],
[
"hanne",
"Now they're under the Breakwater, at the old root where the basin hole was. Thousands. Squashed together. They don't fit."
],
{
"L": "me",
"R": "a4_ashe"
},
[
"nar",
"Professor Ashe stands on the dock with her notebook closed. Nobody has ever seen that before."
],
[
"a4_ashe",
"I spent forty years Measuring people with a machine that kept a bit of each of them. That's what's under the Breakwater now. My life's work. I'd like to see it."
],
[
"a4_ashe",
"I don't know what it wants. I know what I'd want. I'd want someone to know I was there."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"Going down is the same as last time. Narrow, wet, and it gets worse."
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
"tip": "The stairs are flooding with lights rushing up. Hold on until the way clears, then push through!"
}
},
{
"music": "tense"
},
[
"nar",
"At the bottom, the lights aren't a monster yet. They're a room. A room made of tiny lights all pressed together. Each one is a Tuesday at the Measuring Hall a hundred or two hundred years ago. A stamp. And a word."
],
[
"nar",
"{N} hears the words. Not out loud. More like remembering something you were told once. Slight. Medium. Strong. Negligible. Negligible. Negligible."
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
"Mine came home in spring, then Quill Measured me again and wrote a new word. These never got a second word. One reading. For life."
]
],
"else": [
[
"think",
"Mine came home in spring. Most of these never got Measured twice. One word, for life, and then the lamp kept it."
]
]
},
{
"L": "me",
"R": "corin"
},
[
"corin",
"They're closing in. On the stairs. On us."
],
[
"me",
"They're scared."
],
[
"corin",
"Scared things are the dangerous ones. I read that somewhere. I think I wrote it."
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
"tip": "They're pushing in from every side! Keep the stairs behind you open."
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
"They hold the stairs. That's all. Nothing breaks. The room of lights pulls back a step and waits, shivering, like a crowd nobody has told anything."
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
"Mrs Fenn read them their names, and they left. These have no drawers. Nobody wrote them down properly. They only have one word."
],
[
"think",
"So give them a second one."
],
{
"choice": [
{
"t": "Go get Quill and the brass plates.",
"set": {
"a5_q": 1
},
"note": "You went for Quill. The plates listen. That's all they do.",
"steps": [
[
"me",
"The plates just listen. That's what these want. Someone to listen, then say something new."
],
[
"corin",
"I'll hold the stair. Go."
]
]
},
{
"t": "Go get Mrs Fenn and the ledgers.",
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
"t": "Go get the whole Row.",
"set": {
"a5_row": 1
},
"note": "You went for Lantern Row. Everyone who'd come.",
"steps": [
[
"me",
"There are thousands. One person can't do it. A whole street can."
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
"We can't fight a room. I went for help. Corin's holding the stairs."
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
"Half of Lantern Row comes down the stairs in a line, carrying lamps, coats over their pyjamas. Odile leads with the job board under her arm, because she wasn't leaving it alone."
],
[
"nar",
"Quill is somewhere in the middle with the four brass plates in a laundry basket. Mom has the other handle."
]
],
"else": [
{
"if": "a5_f",
"then": [
[
"nar",
"Mrs Fenn comes down one step at a time, a ledger under each arm and the biscuit tin balanced on top. Quill follows with the plates. He was told to bring them. Not asked."
]
],
"else": [
[
"nar",
"Quill comes down with the four brass plates in a laundry basket. Mom has the other handle. She was up anyway, she says. She's not here for him, she says."
]
]
}
]
},
[
"nar",
"Quill sets the plates on a crate and lays the felt over a barrel. He sits on another crate, opens his ledger to a clean page, and uncaps his pen."
],
[
"quill",
"The plates listen. That's all they do. I'd like everyone to be quiet, please, so they can."
],
[
"nar",
"It goes quiet. Even the water."
],
[
"nar",
"The first light leaves the wall of lights and drifts across the felt, slowly, like someone walking to a job they hate."
],
[
"nar",
"It touches the felt. It doesn't go out. It leaves a tiny mark."
],
[
"quill",
"Present."
],
[
"nar",
"It leaves. Up the stairs, through the drain, and gone. Somewhere upstairs, somebody feels warm for a second and doesn't know why."
],
[
"nar",
"The second light crosses. Quill says it again. Then the third."
],
[
"nar",
"Then the middle of the room, where the lights have been squashed together hardest and longest, starts to move. It's too loud in there to hear one man on a crate saying one word."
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
"tip": "Final boss! The tightest knot of lights can't hear the plates over its own noise. Break it open. Keep Quill reading!"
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
"When it breaks, it breaks into thousands of ordinary lights, and they don't rush. They line up. Of everything that happened that year, that's the part people will tell their grandkids: the lights lined up."
],
[
"nar",
"It takes all night. Quill reads until he loses his voice. Then Mrs Fenn. Then Isolde, counting. Then Mom, then Odile, then Bran, who says \"Present\" like it costs him money, then Pia, who says it like she means it. Then {N}."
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
"Near dawn, a light crosses the felt, the colour of a stove. Teo is standing at the back. He doesn't say anything. Quill looks up at him and waits. And waits. And Teo says it."
],
[
"teo",
"Present."
],
[
"nar",
"The last one crosses at seven. The room is dark, wet, and normal. Someone's lamp is the only light left."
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
"A week later, the brass lamp at the top of the Hall steps leaves on a cart. Nobody ever figured out whose job it was. Bran did it, bad knee and all."
],
[
"quill",
"The Registry asked me to stay on. Plates and felt. Any day but Sunday. I said I'd think about it."
],
[
"me",
"Will you?"
],
[
"quill",
"I've thought about it. I'm staying. Somebody has to say the words properly."
],
{
"if": "official",
"then": [
[
"quill",
"Your papers say {RK}. They'll say something else in a year, I expect. Come back and I'll write it down. It's not a life sentence, Mr Vey. It's a reading."
]
],
"else": [
[
"quill",
"Your papers still say E-minus. The chair's there. It'll be there next year. I'm in no hurry for you."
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
"The Levy law goes to the council in spring. Rule fourteen is deleted. The wall asks for volunteers first and drafts second. Anyone can be Measured again, any year, up or down. Nobody is a fraud for growing."
]
],
"else": [
{
"if": "a5_vol",
"then": [
[
"calloway",
"The Levy law goes to the council in spring. Rule fourteen is deleted. Volunteers first, draft second. Penhallow wrote that part. With a very small pencil."
]
],
"else": [
[
"calloway",
"The Levy law goes to the council in spring. Rule fourteen is deleted. Anyone can be Measured again, any year, and nobody is a fraud for growing. It took nine meetings."
]
]
}
]
},
[
"calloway",
"I was rude at four of them. I'd like that noted."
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
"Canal Street. The laundry is open, the yard is full, and the washing is out in November. Mom says that's silly and does it every year."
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
"Two sets. The old ones, soft at the folds. The new ones, {RK}, in Quill's neat handwriting. He keeps them together. The new one doesn't cancel the old one. Both were true, on the day."
]
],
"else": [
[
"nar",
"One set. Soft at the folds. \"E-minus. Projectile. Negligible.\" He's started thinking of it like a coat he grew out of and kept anyway."
]
]
},
[
"nar",
"He holds his hand out low over the cobbles and makes one spark, as small as it goes. It drifts across the yard at walking pace, stops, and hangs there, humming a little. Nobody Measures it."
],
{
"gain": {
"gold": 1200,
"xp": 4000
}
},
[
"log",
"The lights lined up. Quill gave every one a second word. It took all night and most of the Row."
],
[
"log",
"Rule fourteen is gone. Anyone can be Measured again, any year. Nobody is a fraud for growing."
]
]
}
],
"jobs": [
{
"id": "j_a5_brazier",
"tip": "Keep Wex's four fire pits burning while the sea throws monsters at them!",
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
"Four fire pits. One of me. Something keeps climbing the wall at three a.m. I'll pay you in real coins. Don't look at me like that."
]
]
},
{
"id": "j_a5_drawers",
"tip": "Clear the archive so Mrs Fenn can get back to reading names.",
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
"tip": "Another old well under the Row is filling up. Empty it before it turns into a monster!",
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
"There are seven old wells under the Row. You did one. My notebook says six more. My notebook is never wrong. It's often rude."
]
]
}
],
"pits": []
});})();

