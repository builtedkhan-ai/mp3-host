/* MEASURED - part a7: Act VIII, chapters 43-48. Generated from a7.py. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a7",
"cast": {
"a7_daws": {
"name": "Jory Daws",
"title": "Net-mender · Saltgate ward",
"look": {
"hair": "#2a2018",
"hairStyle": "short",
"skin": "#d8a882",
"top": "#4a4a3a",
"top2": "#a89870",
"pants": "#2a2a24",
"eye": "#4a3a2a",
"beard": true
}
}
},
"bosses": {
"a7_arm": {
"name": "The Long Arm",
"title": "Lamp Zero reaches a mile for dinner",
"draw": "wraith",
"hp": 19000,
"dmg": 88,
"spd": 130,
"r": 38,
"s": 2.6,
"col": "#5a7a88",
"bul": "#cfefff",
"pat": [
"beam",
"lunge",
"summon:wraith",
"fan",
"teleport",
"ring"
]
},
"a7_kindled": {
"name": "The Kindled Ledger",
"title": "Three hundred names, on fire",
"draw": "golem",
"hp": 19600,
"dmg": 90,
"spd": 70,
"r": 42,
"s": 2.8,
"col": "#a8502a",
"bul": "#ffb060",
"pat": [
"rain",
"slam",
"spiral",
"summon:bat",
"ring",
"slam"
]
},
"a7_lantern": {
"name": "The Lanternfish",
"title": "It follows any light it sees",
"draw": "drake",
"hp": 20400,
"dmg": 92,
"spd": 130,
"r": 44,
"s": 3.0,
"col": "#8a7a40",
"bul": "#ffe8a0",
"pat": [
"lunge",
"beam",
"rain",
"summon:bat",
"spiral",
"lunge"
]
},
"a7_highwater": {
"name": "High Water",
"title": "The sea, in the council chamber",
"draw": "ogre",
"hp": 21200,
"dmg": 94,
"spd": 85,
"r": 44,
"s": 3.0,
"col": "#3a5a7a",
"bul": "#a8e0ff",
"pat": [
"slam",
"chase",
"ring",
"summon:slime",
"slam",
"rain"
]
},
"a7_unbound": {
"name": "Lamp Zero, Unbound",
"title": "No one is holding it now",
"draw": "golem",
"hp": 22400,
"dmg": 96,
"spd": 60,
"r": 50,
"s": 3.5,
"col": "#c8a850",
"bul": "#fff2b0",
"pat": [
"beam",
"spiral",
"summon:wraith",
"slam",
"rain",
"teleport",
"ring",
"beam"
]
},
"a7_twothousand": {
"name": "The Two Thousand",
"title": "Saltmere, all at once",
"draw": "wraith",
"hp": 24000,
"dmg": 98,
"spd": 100,
"r": 46,
"s": 3.2,
"col": "#4a7a90",
"bul": "#e8fbff",
"pat": [
"ring",
"summon:wraith",
"spiral",
"beam",
"summon:knight",
"rain",
"teleport",
"fan"
]
}
},
"chapters": [
{
"id": "c43",
"act": 8,
"title": "Given",
"req": 50,
"blurb": "Blue felt, a book and a thank you. The wall needs four thousand givers a week. Three hundred come.",
"steps": [
{
"title": "Given"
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
"February. The Measuring Hall has a new table. Next to the plates and the green felt, there's a second board. Blue felt, and a book."
],
[
"nar",
"Above it, a paper sign in Quill's neat handwriting. GIVEN."
],
[
"quill",
"You put your hand on the blue felt. You give a pinch of light. On purpose. You know where it goes."
],
[
"quill",
"I write your name in the book. Then I say thank you. That last part was Mrs Fenn's idea. I fought it. I lost."
],
[
"me",
"And the light goes to the wall?"
],
[
"quill",
"Down the old pipes, same as before. The only difference is that now you know. Which, it turns out, is the whole difference."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"The wall needs about four thousand people giving a pinch every week. That's what the old lamps took. I checked it three times."
],
[
"me",
"How many came today?"
],
[
"hanne",
"Three hundred and six."
],
[
"think",
"Three hundred and six. Out of four thousand."
],
[
"nar",
"The queue goes out the door anyway. Odile is first, because she wasn't going to be second. Bran is ninth. He puts his hand on the felt like it's going to bite him."
],
{
"L": "me",
"R": "bran"
},
[
"bran",
"That's it?"
],
[
"quill",
"That's it."
],
[
"bran",
"Didn't feel a thing."
],
[
"quill",
"No. That's what worries me."
],
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"Near the end of the day, Councillor Grell joins the queue. He waits his turn. He doesn't skip, though people try to let him."
],
[
"nar",
"He gives. Quill writes his name. Grell reads it upside down and nods."
],
[
"a6_grell",
"I'm not against this, Mr Vey. I'm against drowning while we wait for it to work."
],
[
"a6_grell",
"Three hundred people. The wall needs four thousand. You know the maths. Your friend with the pencil knows it better."
],
{
"if": "a6_threat",
"then": [
[
"a6_grell",
"And you still think I'm the villain. That's fine. Someone has to be, for you to be the hero."
]
],
"else": [
[
"a6_grell",
"Ten days to the vote. Show me four thousand and I'll vote against my own law. I mean that."
]
]
},
{
"bg": "room"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"That evening, {N} goes to see Mosse. He lives above a chandler's shop, in two rooms full of lamps he's fixed for other people."
],
[
"nar",
"He's sitting at the window. There's a lamp on the sill, and a box of matches next to it."
],
[
"a2_mosse",
"Forty-one years I lit lamps by walking past them. Now I need one of these."
],
[
"nar",
"He strikes a match. His hand shakes a little. The lamp lights. He looks at it like it's the first one he's ever seen."
],
[
"a2_mosse",
"You know what, kid? It's a nice little job, with a match. Slower. You notice the lamp more."
],
[
"me",
"Do you miss it?"
],
[
"a2_mosse",
"Every second. I'd do it again. Both are true. Don't make that face. Your mom makes that face."
],
{
"bg": "wall"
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
"Night patrol on the grey mile. Marrow, Teo, {N}. The stone where Mosse put his hands is still black. Everything else is getting greyer."
],
[
"marrow",
"Senn said one more winter. February is still winter. I'd like it on record that it doesn't feel like it."
],
[
"nar",
"Then the sea pulls back from the wall, all at once, like someone took a breath. The gulls go quiet."
],
[
"nar",
"And something long and thin comes over the water from a mile out. An arm made of gold light, reaching for the stone."
],
{
"music": "battle"
},
{
"battle": {
"id": "c43b1",
"name": "Grey Mile, February",
"area": "wall",
"tier": 23,
"mission": "hold",
"ally": "teo",
"time": 70,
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
"spider",
14
],
[
"wraith",
12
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
],
[
[
"drake",
4
],
[
"wraith",
14
]
]
],
"tip": "Lamp Zero is pulling on the wall. Hold the black patch, where Mosse gave his light. Don't let them grey it!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c43b2",
"name": "The Long Arm",
"area": "wall",
"tier": 23,
"mission": "boss",
"ally": "marrow",
"boss": "a7_arm",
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
"tip": "Boss! A mile-long arm of hungry light. It's reaching for the wall. Cut it off!"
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
"The arm breaks up and falls into the sea like sparks off a grinder. Out at Saltmere, the gold light flickers. Then steadies."
],
[
"marrow",
"That was Senn letting go for a second."
],
[
"me",
"Or Senn getting tired."
],
[
"marrow",
"Same thing, at his age. I'm allowed to say that. I'm old."
],
{
"choice": [
{
"t": "\"Tell Hanne. We need the real deadline.\"",
"set": {
"a7_deadline": 1
},
"note": "You asked Hanne to work out how long Senn really has.",
"steps": [
[
"me",
"Hanne needs to know. Senn said spring. I want a real date."
],
[
"marrow",
"She'll give you one. You won't like it."
]
]
},
{
"t": "\"Don't tell the Row. They'll panic.\"",
"set": {
"a7_hush": 1
},
"note": "You kept the arm quiet. The Row didn't hear about it from you.",
"steps": [
[
"me",
"Don't tell anyone on the Row. Not yet. They'll panic and vote for Grell."
],
[
"marrow",
"Keeping secrets for people's own good. I've heard that one before. On a stone."
],
[
"nar",
"{N} doesn't answer. She's right. He does it anyway."
]
]
},
{
"t": "\"Tell everyone. Scared people still give.\"",
"set": {
"a7_loud": 1
},
"note": "You told the whole Row about the arm. Scared people came to give.",
"steps": [
[
"me",
"Tell everyone. Scared people still give. They gave on the stairs in October."
],
[
"marrow",
"Or they vote for the man who says they won't have to be scared."
],
[
"me",
"Then I'll be wrong in public."
]
]
}
]
},
{
"gain": {
"gold": 1020,
"xp": 4300
}
},
[
"log",
"Quill opened a Giving Table. Blue felt and a book. You give a pinch, on purpose, and he says thank you. 306 people on day one. The wall needs 4,000."
],
[
"log",
"Grell gave too. Mosse lights his lamp with a match now. An arm of gold light came over the sea for the wall. Senn is getting tired."
]
]
},
{
"id": "c44",
"act": 8,
"title": "Leaflets",
"req": 50,
"blurb": "CHOICE DROWNED SALTMERE. Grey paper on every door. At two in the morning, the Hall is on fire.",
"steps": [
{
"title": "Leaflets"
},
{
"bg": "city"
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
"The leaflets show up overnight. On doors, on lamp posts, under the laundry door. Grey paper, black letters."
],
[
"nar",
"CHOICE DROWNED SALTMERE. VOTE FOR THE LEVY. KEEP YOUR KIDS DRY."
],
[
"wex",
"They're not Grell's. I asked. Grell's leaflets have better spelling. These are homemade."
],
[
"me",
"Who's making them?"
],
[
"wex",
"People who were wet in January. That's a lot of people."
],
{
"if": "a7_loud",
"then": [
[
"wex",
"Also, the queue at the Giving Table doubled. Six hundred today. Scared people give AND they hand out leaflets. Both. People are complicated."
]
],
"else": [
[
"wex",
"The queue at the Giving Table is about the same. Three-fifty. The leaflets are winning."
]
]
},
{
"bg": "room"
},
{
"L": "me",
"R": "pia"
},
{
"if": "a6_pia_no",
"then": [
[
"nar",
"Pia comes home with a leaflet folded into a paper boat. She sails it in the wash tub and sinks it with a spark."
],
[
"pia",
"I'm still not talking to you about the barge. But I sank the boat. That's me being on your side."
]
],
"else": [
[
"nar",
"Pia comes home with a leaflet folded into a paper boat. She sails it in the wash tub and sinks it with a spark. Held still, then let go. Right on target."
],
[
"pia",
"I'm going to the Giving Table. Quill says you can give at any age. Mom says yes. I already asked. Don't argue."
]
]
},
{
"L": "me",
"R": "maren"
},
[
"maren",
"I gave this morning. First time I've given anything to that Hall on purpose."
],
[
"maren",
"Felt like paying a bill you agree with. Strange feeling. I'd like more of it."
],
{
"bg": "hall"
},
{
"music": "tense"
},
[
"nar",
"At two in the morning, someone bangs on the laundry door. It's Quill's night guard. He's out of breath and his eyebrows are singed."
],
[
"nar",
"The Measuring Hall is on fire."
],
[
"nar",
"Not all of it. Just the Giving Table. The blue felt is burning. And the book. Three hundred names, curling up into smoke."
],
[
"nar",
"And the smoke isn't going up. It's going round. Like the lights in Coal Street. Like it thinks it's a person."
],
{
"L": "me",
"R": "wex"
},
[
"wex",
"Oh, no. No, no. Those names had light in them. You put a pinch of yourself next to your name. Now it's burning and it's confused."
],
[
"wex",
"Fire that thinks it's a person. I know this one. Hold the doors. I'll talk to it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c44b1",
"name": "The Hall at Two A.M.",
"area": "hall",
"tier": 23,
"mission": "protect",
"protect": "wex",
"ally": "bran",
"waves": [
[
[
"bat",
18
],
[
"wraith",
12
]
],
[
[
"mage",
8
],
[
"bat",
14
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
]
],
"tip": "Wex is talking the fire down. Keep everything off him while he works!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c44b2",
"name": "The Kindled Ledger",
"area": "hall",
"tier": 23,
"mission": "boss",
"ally": "bran",
"boss": "a7_kindled",
"waves": [
[
[
"bat",
12
],
[
"mage",
4
]
]
],
"tip": "Boss! The burning book stood up. Break it before it spreads to the old files."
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
"When the burning thing breaks, Wex walks into the smoke with both hands open, talking softly, the way you talk to a dog that's lost."
],
[
"wex",
"Okay. Okay. You're not a person. You're a pinch of three hundred people. They're all at home asleep. Go to the wall. That's where you were going anyway."
],
[
"nar",
"The smoke stops turning. It sinks into the floor, down the old pipes, toward the sea wall. Somewhere a mile away, a bit of grey stone goes black."
],
{
"L": "me",
"R": "a7_daws"
},
[
"nar",
"Outside, Bran has a man by the collar. Big hands, net-mender's hands, burned on the backs. He isn't fighting. He's crying."
],
[
"bran",
"Found him round the side. With the lamp oil."
],
[
"a7_daws",
"Jory Daws. Saltgate ward. My house was the third one under in January. My little girl was in it. She's fine. She's fine. Grell carried her out a window."
],
[
"a7_daws",
"Every night I hear the water. And you lot are giving out pinches and writing names in a book like it's a church raffle. It's not enough. Everyone knows it's not enough."
],
[
"a7_daws",
"I thought if the table was gone, they'd have to do the Levy. And then it'd be done. Then I could sleep."
],
[
"think",
"He's not a monster. He's Senn. He's every scared man who ever decided for everyone else."
],
[
"think",
"And he burned three hundred names. Pia's would've been in there next week."
],
{
"choice": [
{
"t": "\"Let him go. Bring him to the table tomorrow.\"",
"set": {
"a7_daws_table": 1
},
"note": "You let Jory Daws go and asked him to come and give. He came.",
"steps": [
[
"me",
"Let him go, Bran."
],
[
"bran",
"He burned the Hall."
],
[
"me",
"He burned a table. Jory, come back tomorrow. Put your hand on the new felt. See what it feels like to be part of it, instead of scared of it."
],
[
"nar",
"Daws stares at him. Then he nods, once, like a man agreeing to something he doesn't understand yet."
]
]
},
{
"t": "\"Hand him to the Watch. It has to count.\"",
"set": {
"a7_daws_watch": 1
},
"note": "You handed Jory Daws to the Canal Watch. It was fair. It didn't feel good.",
"steps": [
[
"me",
"Hand him to the Watch. Three hundred people trusted that book."
],
[
"a7_daws",
"Yeah. Yeah. That's fair."
],
[
"nar",
"He goes quietly. That's the worst part. {N} was ready for him to fight."
]
]
},
{
"t": "\"Take him to Grell. Grell should see this.\"",
"set": {
"a7_daws_grell": 1
},
"note": "You took Jory Daws to Grell. Grell did not like what his leaflets had done.",
"steps": [
[
"me",
"Take him to Grell. He should see what fear does with his idea."
],
[
"nar",
"Grell opens his door in his nightshirt. He looks at Daws's burned hands. He looks at the smoke over the Hall. He goes very pale."
],
[
"a6_grell",
"I said a law. Not this. I never said this."
],
[
"me",
"You didn't have to. You said 'keep your kids dry'. That was enough."
]
]
}
]
},
{
"L": "me",
"R": "quill"
},
[
"nar",
"By morning, Quill has a new book. The first page is blank except for a heading he's written very carefully."
],
[
"nar",
"GIVEN (AGAIN)."
],
[
"quill",
"Mrs Fenn had copies of yesterday's names. She copies everything. I mock her for it every day."
],
[
"quill",
"Not today."
],
{
"gain": {
"gold": 1040,
"xp": 4400
}
},
[
"log",
"Leaflets everywhere: CHOICE DROWNED SALTMERE. Mom gave at the table. She said it felt like paying a bill she agrees with."
],
[
"log",
"Jory Daws burned the Giving Table. His house was under in January. The burnt names turned into a fire that thought it was a person. Wex talked it down to the wall."
]
]
},
{
"id": "c45",
"act": 8,
"title": "The Far Light",
"req": 50,
"blurb": "The far wall is blinking in an old boat code. Mom has a tin box she's never shown you.",
"steps": [
{
"title": "The Far Light"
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
"Corin hasn't slept properly since Saltmere. He spends his nights on the tallest tower of the Saltgate with a telescope that belonged to the Navy before there was a Navy."
],
[
"corin",
"Vey. It's flashing again."
],
[
"nar",
"Far out, past Saltmere, on the dark line at the edge of the sea, one of the tiny lights is blinking. Long, short, short. Long. Short, short, short."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"It's not random. I've logged it for nine nights. Same pattern. Over and over."
],
[
"hanne",
"And I found the code. It's in the Year One book. Saltmere used it for their fishing boats. Senn wrote the whole table in the back, like he thought someone might need it one day."
],
[
"me",
"What does it say?"
],
[
"nar",
"Hanne turns her notebook around. She's written it out letter by letter."
],
[
"hanne",
"\"HOW MANY.\""
],
[
"think",
"How many what?"
],
[
"think",
"How many of us. How many are left. Like someone asking after a fire."
],
[
"corin",
"They're asking if anyone survived Saltmere. Two hundred years late, but they're asking."
],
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
"Mom is at the kitchen table when {N} gets home. It's almost dawn. She hasn't been to bed. She has a tin box in front of her that he's never seen before."
],
[
"maren",
"Corin came by. He told me about the lights. The flashing."
],
[
"maren",
"Sit down, love."
],
[
"nar",
"She opens the tin. Inside: a lamp-lighter's badge, Saltgate wall issue. A pocket knife. A folded drawing in pencil of the sea, with a row of tiny dots on the horizon."
],
[
"maren",
"Your dad looked after the lamps on the Saltgate. Before Mosse. Fourteen years ago, he started seeing lights out past the old water. A whole row of them. Nobody believed him."
],
[
"maren",
"He was a careful man. He wrote everything down. He drew this. Then one calm night he took a rowing boat and said he was going out 'just to look'."
],
[
"maren",
"The boat came back on the tide. Empty. Oars tied in. Neat. Like he'd tied them on purpose."
],
[
"think",
"Tied on purpose."
],
[
"me",
"You never told me."
],
[
"maren",
"You were four. Then you were sixteen and they wrote E-minus on you and you stopped talking for a year. Then you were in the sewers. Then the wall. There was never a quiet day to hand you this."
],
[
"maren",
"There isn't one now either. But the lights are flashing, and you'll go. So you get the tin."
],
[
"nar",
"{N} unfolds the drawing. In the corner, in small careful handwriting: \"They're counting something. I'd like to know what.\""
],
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
"corin",
"I can answer them. Sunline. Long and short. I can make the whole tower blink like a lighthouse."
],
[
"hanne",
"Answer with what? A number?"
],
[
"me",
"Tell them how many. All of us. The whole city."
],
[
"hanne",
"One hundred and twelve thousand, four hundred, give or take. I'll round it. They don't need the take."
],
[
"nar",
"Corin climbs to the top of the tower and lights his hands. The first long flash goes out over the water, bright enough to see Saltmere's roofs under the waves."
],
[
"nar",
"And everything out there that likes light turns to look at it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c45b1",
"name": "Lighthouse",
"area": "wall",
"tier": 24,
"mission": "protect",
"protect": "corin",
"ally": "hanne",
"waves": [
[
[
"bat",
20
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
14
]
],
[
[
"knight",
8
],
[
"spider",
12
]
]
],
"tip": "Corin is signalling with his whole body. Every light-hungry thing in the sea is coming for him. Protect him until the message is sent!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c45b2",
"name": "The Lanternfish",
"area": "wall",
"tier": 24,
"mission": "boss",
"protect": "corin",
"boss": "a7_lantern",
"waves": [
[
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
"tip": "Boss! Something huge followed the signal up the wall. It wants Corin's light. Don't let it have him!"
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
"The message goes out. Every number. Corin sits down on the top step with his hands smoking a little."
],
[
"nar",
"For a long time, the far light does nothing."
],
[
"nar",
"Then it blinks. Slowly. Hanne writes each letter as it comes."
],
[
"hanne",
"\"WE.\" \"SAW.\" \"YOUR.\" \"MAN.\""
],
[
"nar",
"Nobody says anything. The wind does all the talking."
],
[
"hanne",
"\"FOURTEEN.\" \"YEARS.\""
],
[
"think",
"Dad."
],
{
"choice": [
{
"t": "Ask them: \"IS HE ALIVE.\"",
"set": {
"a7_alive": 1
},
"note": "You asked the far wall if your dad is alive. The answer was \"YES\". Then the light went out.",
"steps": [
[
"me",
"Ask them if he's alive."
],
[
"nar",
"Corin's hands flash. Long. Short. Long. The far light waits a long time. Then one word."
],
[
"hanne",
"\"YES.\""
],
[
"nar",
"Then the far light goes out. Not blinking. Out. Like someone put a hand over it."
]
]
},
{
"t": "Ask them: \"SEND HIM HOME.\"",
"set": {
"a7_home": 1
},
"note": "You asked the far wall to send your dad home. They said \"CANNOT\". Then the light went out.",
"steps": [
[
"me",
"Tell them to send him home."
],
[
"nar",
"Corin flashes it. The answer comes back fast, like they were waiting for it."
],
[
"hanne",
"\"CANNOT.\""
],
[
"nar",
"Then the far light goes out. Not blinking. Out. Like someone put a hand over it."
]
]
},
{
"t": "Ask them: \"WHO ARE YOU.\"",
"set": {
"a7_who": 1
},
"note": "You asked the far wall who they are. They said \"THE FIRST SHORE\". Then the light went out.",
"steps": [
[
"me",
"Ask who they are."
],
[
"nar",
"Corin flashes it. The far light blinks back, slow and careful, like someone who doesn't use the code often any more."
],
[
"hanne",
"\"THE.\" \"FIRST.\" \"SHORE.\""
],
[
"nar",
"Then the far light goes out. Not blinking. Out. Like someone put a hand over it."
]
]
}
]
},
{
"gain": {
"gold": 1060,
"xp": 4500
}
},
[
"log",
"The far wall is signalling in Saltmere's old boat code. It asked: HOW MANY. Corin answered for the whole city."
],
[
"log",
"Mom gave me Dad's tin. He was the Saltgate lamp-man. He rowed out 'just to look' fourteen years ago. The far wall says: WE SAW YOUR MAN."
]
]
},
{
"id": "c46",
"act": 8,
"title": "The Vote",
"req": 50,
"blurb": "Eleven councillors, one bell, and a wave the size of a street.",
"steps": [
{
"title": "The Vote"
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
"The Old Court on the day of the vote. Every seat full. People on the stairs. People outside in the rain, listening through the windows."
],
[
"nar",
"Eleven council members at a long table. Calloway at the end, not voting, with a little bell for when people shout. She's already rung it twice."
],
[
"calloway",
"The Light Levy. Rebuild the lamps. Everyone gives, every week, by law. Councillor Grell."
],
{
"L": "me",
"R": "a6_grell"
},
{
"if": "a7_daws_grell",
"then": [
[
"nar",
"Grell stands up. He looks older than he did a month ago. He looks like a man who has seen what his leaflet did to someone's hands."
],
[
"a6_grell",
"I still think the wall needs feeding by law. But I'd like it noted that fear is a terrible fuel. I've seen it burn. I'm sorry for my part in that."
]
],
"else": [
[
"nar",
"Grell stands up. Good coat. Kind face. A voice that fills the room without trying."
]
]
},
[
"a6_grell",
"The Giving Table has nine hundred and twelve names this week. It's a good number. It's a brave number. It's a quarter of what the wall needs."
],
[
"a6_grell",
"I've watched it grow. I've given every week. I'd love to be wrong. But if we're wrong in my ward, kids go out of windows."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"Mr Vey has asked to speak against. He's also asked, very politely, to bring a guest."
],
{
"choice": [
{
"t": "Speak yourself.",
"set": {
"a7_spoke_me": 1
},
"note": "You spoke at the vote yourself. Short. Your knees were shaking.",
"steps": [
{
"L": "me",
"R": "a6_grell"
},
[
"me",
"I'm E-minus. Projectile. Negligible. That's what my papers said for years. Nobody asked me. They just wrote it."
],
[
"me",
"Senn's stone says 'nobody will feel it'. That's the problem. You should feel it. You should know you paid, and what for. That's the only way people keep paying for two hundred years."
],
[
"me",
"Saltmere didn't drown because people had a choice. They drowned because they forgot why they were choosing. So we don't forget. That's all. That's the whole plan."
]
]
},
{
"t": "Let Mosse speak.",
"set": {
"a7_spoke_mosse": 1
},
"note": "You gave your time to Mosse. He spoke for nine minutes and nobody coughed.",
"steps": [
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Mosse walks up to the table with his box of matches. He lights one. He holds it up."
],
[
"a2_mosse",
"I gave everything to that wall in January. You know what I felt? Nothing. Senn's right. Nobody feels it."
],
[
"a2_mosse",
"Then I got home and couldn't light my own lamp. THAT I felt. Every night since."
],
[
"a2_mosse",
"So don't make a law that says 'nobody will feel it'. Make people feel it. A little. Every week. Then they'll remember. Remembering's the only thing that ever held a wall up."
],
[
"nar",
"The match burns down to his fingers. He doesn't drop it until he's finished."
]
]
},
{
"t": "Let Mom speak.",
"set": {
"a7_spoke_mom": 1
},
"note": "You gave your time to Mom. She talked about Dad. The room went very quiet.",
"steps": [
{
"L": "me",
"R": "maren"
},
[
"nar",
"Mom stands up in her good coat, the one for funerals and the Registry. She has the tin with her."
],
[
"maren",
"My husband looked after the lamps on the Saltgate. He knew that wall better than anyone in this room. He thought the wall was a promise. Not a cage."
],
[
"maren",
"A promise only means something if you could break it and don't. I give on Tuesdays. I could stop. I won't. That's the point."
],
[
"maren",
"If you take it by law, you'll have a full wall and a city that doesn't know why it's there. That's what Saltmere was, at the end. Ask the man on the stone."
]
]
}
]
},
{
"L": "me",
"R": "calloway"
},
[
"nar",
"Then the vote. Eleven hands, one at a time. Calloway counts them out loud, because Isolde is in the front row and would count them anyway."
],
[
"nar",
"Five for the Levy. Five against. One councillor, an old woman from Tannery Lane, keeps her hands in her lap."
],
[
"calloway",
"Councillor Abernathy?"
],
[
"crowd",
"She's asleep."
],
[
"calloway",
"She's not asleep. She's thinking. She told me she does it with her eyes closed. We'll wait."
],
[
"nar",
"Before she can open them, the windows go dark. Not from clouds. From water. A wall of grey sea is standing up at the end of Court Street, tall as the roofs, and it's coming in."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"That's not a storm. There's no wind. That's Lamp Zero. Senn's slipped."
],
{
"music": "battle"
},
{
"battle": {
"id": "c46b1",
"name": "Court Street, Flooding",
"area": "court",
"tier": 24,
"mission": "escape",
"ally": "isolde",
"time": 70,
"waves": [
[
[
"slime",
22
],
[
"wraith",
14
]
],
[
[
"spider",
14
],
[
"bat",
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
16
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
"tip": "The sea is in the streets. Get the crowd from the Old Court up to high ground. Clear the way!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c46b2",
"name": "High Water",
"area": "court",
"tier": 24,
"mission": "boss",
"ally": "penhallow",
"boss": "a7_highwater",
"waves": [
[
[
"slime",
14
],
[
"wraith",
8
]
]
],
"tip": "Boss! The wave has a body. Penhallow is holding the court steps. Break it before it reaches the council!"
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
"Penhallow stands on the court steps with water up to his belt and doesn't move one inch. His knack is called Keel. Now everyone knows why."
],
[
"nar",
"When the wave goes back out, it leaves fish on the court steps and a councillor's hat in a tree."
],
[
"penhallow",
"That was not October. That was March. The sea isn't supposed to do that in March."
],
[
"me",
"Senn's running out."
],
[
"penhallow",
"Then so are we."
],
{
"L": "me",
"R": "calloway"
},
[
"nar",
"Back in the court, soaked, Calloway rings her little bell. Councillor Abernathy opens her eyes."
],
[
"nar",
"Councillor Abernathy looks around the wet room like she's counting it. \"Against,\" she says. \"With a deadline.\""
],
[
"calloway",
"She's explained it to me before. I'll read it out, for the record. Her voice doesn't carry and she refuses to shout."
],
[
"calloway",
"The Giving Table stays. No Levy. But if the givers fall short of what the wall needs for two weeks running, the Levy starts by itself. No second vote."
],
[
"nar",
"Abernathy nods. Then she points out of the window, at the tree. That's her hat in it."
],
[
"nar",
"Six against, five for. It passes. Nobody cheers. Everyone just breathes out at once, like a house settling."
],
{
"L": "me",
"R": "a6_grell"
},
[
"a6_grell",
"That's a fair law. Better than mine. I'll be at the table on Tuesday."
],
[
"a6_grell",
"And Mr Vey, if it falls short for two weeks, I'll be the one who builds the first lamp. I'd rather it was someone who hates doing it."
],
{
"gain": {
"gold": 1080,
"xp": 4600
}
},
[
"log",
"The vote: no Levy. The Giving Table stays. If givers fall short for two weeks running, the Levy starts by itself. Six to five. Abernathy thinks with her eyes closed."
],
[
"log",
"Lamp Zero sent the sea up Court Street in March. Penhallow held the steps. Senn is running out."
]
]
},
{
"id": "c47",
"act": 8,
"title": "Spring Tide",
"req": 50,
"blurb": "Senn won't last to the next big tide. Teo asks a question nobody else thought of.",
"steps": [
{
"title": "Spring Tide"
},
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
[
"hanne",
"Spring tides. Not the season. The big ones, at full moon. Next one's in four days. Low enough to walk to Saltmere for an hour. Maybe less."
],
[
"hanne",
"And Senn won't last to the one after. I worked it out from how far the sea came up Court Street. I did it three times. I didn't like it any of the three."
],
[
"me",
"So we go out, and we do what?"
],
[
"hanne",
"I've got numbers. I don't have an answer. That's your job. Apparently."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo is on the dock, looking out at the water. He's been coming here every night since Saltmere. Marrow says it's either love or a fishing hobby, and Teo doesn't fish."
],
[
"teo",
"My nan's light knew where to go when someone said her name. All of them did. In the wells. In the archive. Under the Breakwater."
],
[
"teo",
"Two thousand people drowned in Saltmere. Where did their light go?"
],
[
"nar",
"{N} stops breathing for a second."
],
[
"think",
"Into the lamp. Into Lamp Zero. Same as ours went into ours."
],
[
"think",
"Lamp Zero isn't hungry. It's full. Two thousand people, two hundred years, in one brass lamp, and nobody has ever said their names."
],
[
"me",
"Teo. You're a genius."
],
[
"teo",
"No."
],
[
"me",
"Yes."
],
[
"teo",
"Don't tell Marrow."
],
{
"bg": "archive"
},
{
"L": "me",
"R": "a1_clerk"
},
[
"a1_clerk",
"The Saltmere list? Of course I have it, love. Back of Year One. Two thousand and eleven names. Senn wrote every one. Some of them twice, like he couldn't stop."
],
[
"a1_clerk",
"I'll need my good glasses. And my tin. And someone to carry my chair."
],
{
"bg": "docks"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"Four days later, before dawn, at the edge of the harbour. {N} expects Pim's barge and the usual faces. He gets eleven boats."
],
[
"nar",
"Fishing boats, coal barges, a rowing boat with a flag. The Breakwater Company. Isolde's yard. Haig and the researchers, walking slowly. Wex with a fire pit in a wheelbarrow."
],
{
"if": "a7_daws_table",
"then": [
[
"nar",
"And Jory Daws, at the oars of his own boat, net-mender's hands wrapped in clean bandages. He doesn't say anything. He just holds the rope for the next boat."
]
]
},
[
"a6_grell",
"I heard there was a reading. I've got a loud voice. It seemed wasteful not to bring it."
],
{
"if": "a6_pia_no",
"then": [
[
"nar",
"Pia is on the dock in her coat. Not asking. Just standing there. {N} looks at her for a long time. Then he holds out his hand and she climbs into the barge. Nobody mentions the rule."
]
],
"else": [
[
"nar",
"Pia is in the barge already, sitting next to Mom, holding the biscuit tin for Mrs Fenn like it's a very important job. It is."
]
]
},
{
"bg": "basin"
},
[
"nar",
"The sea goes out. Saltmere comes up out of the fog. Old Canal Street. The laundry yard. The Hall, dry inside, with its gold lamp."
],
{
"bg": "hall"
},
{
"L": "me",
"R": "a6_senn"
},
[
"nar",
"Senn is at his table. You can see straight through him now, like a window with frost on it. His hand is on the lamp. It's shaking."
],
[
"a6_senn",
"You brought a crowd. To watch me go?"
],
[
"me",
"We brought a list."
],
[
"nar",
"Mrs Fenn opens Year One at the back. Senn sees the page. Everything about him goes still."
],
[
"a6_senn",
"I wrote that. The night after. I couldn't stop writing it."
],
[
"me",
"They're in the lamp, aren't they? All of them."
],
[
"a6_senn",
"...Yes. Lamp Zero isn't eating the sea for itself. It's two thousand people trying to come home. Every time it pulls, that's them reaching for a town that moved a mile away and forgot them."
],
[
"a6_senn",
"I never let anyone read the names. If people knew who was in the lamp, they'd want them out. And if they came out, who would feed the wall?"
],
{
"choice": [
{
"t": "\"They might. If you asked them.\"",
"set": {
"a7_ask_dead": 1
},
"note": "You told Senn the drowned might choose to hold the wall, if someone asked.",
"steps": [
[
"me",
"They might feed it. Themselves. If someone asked them. If someone said their names first."
],
[
"a6_senn",
"Ask the dead to give."
],
[
"me",
"You never asked the living either. Maybe start with someone."
]
]
},
{
"t": "\"That's not your call any more.\"",
"set": {
"a7_not_yours": 1
},
"note": "You told Senn it wasn't his call. He let go of the lamp.",
"steps": [
[
"me",
"It's not your call any more. It never was."
],
[
"nar",
"Senn looks at him for a long time. Then he takes his hand off the lamp. Just like that."
]
]
},
{
"t": "\"Read them yourself. You knew them.\"",
"set": {
"a7_senn_reads": 1
},
"note": "You asked Senn to read the first names himself. He tried.",
"steps": [
[
"me",
"You knew them. You should read them. Start it."
],
[
"nar",
"Senn takes the book. His hands go through the pages, twice. Then they catch. He reads the first name in a voice like a door that hasn't opened in two hundred years."
],
[
"a6_senn",
"Abel Wick. Cooper. Canal Street."
],
[
"nar",
"Then he can't do the second one. He just can't. He hands the book to Mrs Fenn."
]
]
}
]
},
[
"nar",
"Senn's hand slips. Or lets go. Either way, nothing is holding Lamp Zero now."
],
[
"nar",
"The gold light comes up out of the brass like water out of a burst pipe. Two thousand people, all reaching at once, for the only other light in the room. Which is everyone."
],
{
"music": "boss"
},
{
"battle": {
"id": "c47b1",
"name": "Lamp Zero, Unbound",
"area": "hall",
"tier": 25,
"mission": "boss",
"protect": "a1_clerk",
"boss": "a7_unbound",
"waves": [
[
[
"wraith",
18
],
[
"mage",
8
]
]
],
"tip": "Boss! Nobody is holding Lamp Zero now. Keep it off Mrs Fenn. She has to keep reading!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "a1_clerk"
},
[
"nar",
"Mrs Fenn reads. Her chair is on a crate, her glasses are fogged, and her voice doesn't shake once."
],
[
"a1_clerk",
"Mary Penn. Net-maker. Tower Lane."
],
[
"nar",
"One gold light breaks off from the flood and drifts to the table. It hangs over the book. Then it doesn't leave. It waits."
],
[
"think",
"It's not going home. There's no home. It's waiting to be asked."
],
{
"gain": {
"gold": 1100,
"xp": 4800
}
},
[
"log",
"Teo worked it out: Lamp Zero isn't hungry. It's full. Two thousand drowned people from Saltmere, trying to reach a town that moved and forgot them."
],
[
"log",
"Eleven boats came. Grell came. Mrs Fenn is reading Senn's list. The first light came to the table and waited."
]
]
},
{
"id": "c48",
"act": 8,
"title": "Saltmere, Named",
"req": 50,
"blurb": "Two thousand and eleven names, one hour of low water, and a whole town reading in the streets.",
"steps": [
{
"title": "Saltmere, Named"
},
{
"bg": "hall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a6_senn"
},
[
"nar",
"The tide has turned. Everyone can feel it in their boots. An hour, Hanne said. Maybe less."
],
[
"nar",
"And two thousand and eleven names to read."
],
[
"a6_senn",
"They won't go to your wall. Why would they? Your city forgot them. My city. Both."
],
[
"me",
"Then we tell them why. And we ask."
],
{
"L": "me",
"R": "a1_clerk"
},
[
"a1_clerk",
"I can't do two thousand in an hour, love. I'm good. I'm not that good."
],
[
"me",
"You don't have to. There's a whole town outside."
],
[
"nar",
"{N} tears the back of Year One into strips. Twenty names a strip. He hands them out at the Hall door like Odile hands out jobs."
],
[
"nar",
"Odile. Wex. Bran. Isolde. Marrow, Teo, Hanne. Haig and the researchers. Mom. Pia. Grell, with his loud voice. Quill, with his quiet one. Every boat. Every hand."
],
[
"nar",
"They spread out through drowned Saltmere, ankle-deep and rising, reading names out loud into empty doorways."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"They're reading on the streets the names lived on. I sorted the strips by address. Obviously."
],
[
"nar",
"The gold lights come out of the Hall in ones and twos. They follow the voices. They go to their own front doors."
],
[
"nar",
"But the sea is coming. And not everything that lives in Saltmere's streets wants a crowd of strangers in them."
],
{
"music": "battle"
},
{
"battle": {
"id": "c48b1",
"name": "Every Street at Once",
"area": "basin",
"tier": 25,
"mission": "hold",
"ally": "isolde",
"time": 80,
"waves": [
[
[
"slime",
22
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
"bat",
16
]
],
[
[
"golem",
5
],
[
"wraith",
16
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
"drake",
4
]
]
],
"tip": "The whole town is reading names in the drowned streets. Hold the square so the readers can work!"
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
"Mom is reading the strip for old Canal Street. She stops in front of the laundry yard. The posts for the washing line. The stone tub."
],
[
"maren",
"Hester Vey. Laundress. Canal Street."
],
[
"nar",
"A small gold light comes out of the laundry. It floats over to Mom and stops right in front of her face, like it's having a good look."
],
[
"maren",
"...Well, hello."
],
[
"think",
"Vey."
],
[
"think",
"Somebody's mom, two hundred years ago, hanging out sheets in this yard. And her name was ours."
],
[
"nar",
"Then the rest of the lights that are left in the Hall, the ones nobody has read yet, the ones from the very middle of the lamp, come out together. All at once. The oldest and the most scared. Too many for anyone to hear one voice."
],
{
"music": "boss"
},
{
"battle": {
"id": "c48b2",
"name": "The Two Thousand",
"area": "basin",
"tier": 25,
"mission": "boss",
"ally": "corin",
"boss": "a7_twothousand",
"waves": [
[
[
"wraith",
18
],
[
"knight",
8
]
]
],
"tip": "Final boss of the act! The last of Saltmere, all at once and too loud to hear. Break the knot so the names can reach them!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a6_senn"
},
[
"nar",
"When the knot breaks, the lights don't run. They hang over the drowned town like lanterns at a festival. Two thousand and eleven of them. Read. Named. Waiting."
],
[
"nar",
"Senn walks out of the Hall into the water. He's almost gone now. Just the shape of a tired old man, made of morning."
],
[
"a6_senn",
"They're waiting for someone to tell them what to do. I always told them. That was my whole life."
],
[
"me",
"Then don't. Ask."
],
[
"nar",
"Senn stands in the middle of his drowned town with the sea up to his knees. He takes a long time."
],
[
"a6_senn",
"There's a city a mile back. Same streets. Same names. It has a wall, and the wall is starving, and the people there are trying very hard to feed it by choice."
],
[
"a6_senn",
"I'm not telling you. I'm asking. Will you help them hold it?"
],
[
"nar",
"For a moment, nothing. Then the first light, Mary Penn, net-maker, Tower Lane, drifts east. Toward the Saltgate. Slowly. On purpose."
],
[
"nar",
"Then the next. Then a hundred. Then all of them, in a long gold river over the water, a mile wide, toward the wall. Hester Vey goes too. She goes past Mom slowly, the way you go past someone you'd like to stay and talk to."
],
[
"nar",
"Far away, the whole grey mile of the Saltgate turns black. Warm. It glows a little on its own, the way Mosse said it used to."
],
{
"L": "me",
"R": "a1_clerk"
},
[
"a1_clerk",
"There's one more name on the list, love. Last line. Different ink. Added later."
],
[
"me",
"Read it."
],
[
"a1_clerk",
"I think you should."
],
[
"nar",
"{N} takes the strip. In shaky handwriting, at the very bottom: Hollin Senn. Registrar. Should have asked."
],
[
"me",
"Hollin Senn."
],
[
"a6_senn",
"Present."
],
[
"nar",
"He goes with the others. The last light over the water, a bit behind, a bit slower, like a man walking home after a very long shift."
],
{
"bg": "docks"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Back at the harbour, everyone is soaked and freezing and laughing for no reason. Mosse waited on the dock, because his knees don't do sand."
],
[
"nar",
"A single gold light has followed the boats in. It goes straight to Mosse. It sits on his hand. It stays there."
],
[
"a1_clerk",
"That one's a lamp-lighter. Ned Wren, Lamp Street. I remember thinking, what a nice name for a lamp-man."
],
[
"nar",
"Mosse holds his hand very still. The light sinks into it, slowly, the way a cat decides to sit on you."
],
[
"nar",
"Then he turns toward the harbour lamps, which nobody has lit yet. And one by one, as he looks at them, they light."
],
[
"a2_mosse",
"Oh. Oh, look at that. Not all of it. A bit. A nice bit."
],
[
"a2_mosse",
"I'll still use the matches. I like the matches now."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"That night, Corin is back on the tower. The far light is blinking again. He doesn't need Hanne to read it any more. He learned the code in a week, because of course he did."
],
[
"corin",
"It says: \"WE SAW YOUR LIGHTS. A RIVER OF THEM.\""
],
[
"corin",
"Then: \"WE ARE COMING TO TALK.\""
],
[
"corin",
"Then one more word. They spelled it carefully."
],
[
"me",
"What word?"
],
[
"corin",
"\"VEY.\""
],
[
"think",
"Dad."
],
{
"gain": {
"gold": 1300,
"xp": 5000
}
},
[
"log",
"Saltmere, named. The whole town read 2,011 names in the drowned streets. The lights chose to go to the Saltgate. The grey mile is black and warm again."
],
[
"log",
"Senn's name was the last line. 'Should have asked.' He said Present. Mosse got a light back. A lamp-man called Ned Wren."
],
[
"log",
"The far wall says: WE ARE COMING TO TALK. Then: VEY."
]
]
}
],
"jobs": [
{
"id": "j_a7_table",
"tip": "Something keeps knocking over the Giving Table queue at night. Clear the street so people can give in peace.",
"name": "Queue Guard",
"giver": "quill",
"req": 50,
"area": "city",
"tier": 23,
"mission": "clear",
"time": 0,
"waves": [
[
[
"bat",
18
],
[
"wraith",
12
]
],
[
[
"spider",
12
],
[
"mage",
6
]
],
[
[
"knight",
8
],
[
"wraith",
12
]
]
],
"boss": null,
"reward": {
"gold": 720,
"xp": 2200
},
"intro": [
[
"quill",
"The night queue is getting longer. So is the list of things that crawl up from the canal to look at it. Please keep it orderly. I mean the queue. And the things."
]
]
},
{
"id": "j_a7_signal",
"tip": "Hold the tower while Corin practises the boat code. Light draws things up the wall.",
"name": "Signal Practice",
"giver": "corin",
"req": 50,
"area": "wall",
"tier": 24,
"mission": "survive",
"time": 60,
"waves": [
[
[
"bat",
20
],
[
"wraith",
14
]
],
[
[
"drake",
3
],
[
"bat",
14
]
],
[
[
"mage",
8
],
[
"wraith",
12
]
]
],
"boss": null,
"reward": {
"gold": 760,
"xp": 2300
},
"intro": [
[
"corin",
"I'm learning the boat code. Properly. Every time I practise, half the sea comes up the tower to watch. I'd like you to be the other half."
]
]
},
{
"id": "j_a7_lantern",
"tip": "The Lanternfish is back, and it's following fishing boats home. Hunt it down.",
"name": "Follow the Light",
"giver": "a7_daws",
"req": 50,
"area": "docks",
"tier": 24,
"mission": "boss",
"time": 0,
"waves": [
[
[
"bat",
12
],
[
"wraith",
8
]
]
],
"boss": "a7_lantern",
"reward": {
"gold": 820,
"xp": 2500
},
"intro": [
[
"a7_daws",
"Big thing with a light on its head. Follows the boats in at night. I've got nets. You've got the other thing. Let's be useful."
]
]
}
],
"pits": []
});})();
