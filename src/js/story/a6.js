/* MEASURED - part a6: Act VII, chapters 37-42. Generated from a6.py. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a6",
"cast": {
"a6_grell": {
"name": "Councillor Abel Grell",
"title": "City Council · Saltgate ward",
"look": {
"hair": "#3a2a20",
"hairStyle": "short",
"skin": "#e0b896",
"top": "#2a2430",
"top2": "#b89a5a",
"pants": "#1c1a20",
"eye": "#5a4a3a",
"beard": true
}
},
"a6_senn": {
"name": "Hollin Senn",
"title": "First Registrar · Saltmere",
"look": {
"hair": "#c8d8e0",
"hairStyle": "long",
"skin": "#b8ccd4",
"top": "#2a3a4a",
"top2": "#8fb8d0",
"pants": "#18222c",
"eye": "#bff6ff",
"beard": true,
"glowEyes": true,
"weapon": "none",
"weaponCol": "#bff6ff"
}
}
},
"bosses": {
"a6_hairline": {
"name": "The Hairline",
"title": "It came in through a crack you could post a letter through",
"draw": "wraith",
"hp": 14200,
"dmg": 76,
"spd": 130,
"r": 36,
"s": 2.4,
"col": "#7a8a90",
"bul": "#e0f0f4",
"pat": [
"fan",
"teleport",
"summon:wraith",
"spiral",
"lunge",
"ring"
]
},
"a6_ledger": {
"name": "The Founding Ledger",
"title": "Signed in the first winter",
"draw": "golem",
"hp": 14800,
"dmg": 78,
"spd": 60,
"r": 42,
"s": 2.8,
"col": "#5a4a30",
"bul": "#ffe0a0",
"pat": [
"slam",
"rain",
"summon:spider",
"beam",
"slam",
"spiral"
]
},
"a6_breach": {
"name": "The Breach",
"title": "Grey water, coming through",
"draw": "drake",
"hp": 15600,
"dmg": 80,
"spd": 125,
"r": 44,
"s": 3.1,
"col": "#4a5a66",
"bul": "#c0e8ff",
"pat": [
"rain",
"lunge",
"beam",
"summon:wraith",
"slam",
"spiral",
"rain"
]
},
"a6_sounding": {
"name": "The Sounding",
"title": "It checks how deep you go",
"draw": "spider",
"hp": 16200,
"dmg": 82,
"spd": 135,
"r": 40,
"s": 2.9,
"col": "#2a4a5a",
"bul": "#8fe9ff",
"pat": [
"lunge",
"ring",
"summon:spider",
"fan",
"lunge",
"rain"
]
},
"a6_senn_b": {
"name": "Hollin Senn",
"title": "First Registrar · Measured once, forever",
"draw": "person",
"cast": "a6_senn",
"hp": 16800,
"dmg": 84,
"spd": 140,
"r": 20,
"s": 1.25,
"col": "#2a3a4a",
"bul": "#bff6ff",
"pat": [
"teleport",
"fan",
"beam",
"spiral",
"teleport",
"ring",
"rain",
"fan"
]
},
"a6_zero": {
"name": "Lamp Zero",
"title": "The first lamp. Still hungry.",
"draw": "golem",
"hp": 18400,
"dmg": 86,
"spd": 55,
"r": 48,
"s": 3.4,
"col": "#9a8a50",
"bul": "#fff2b0",
"pat": [
"beam",
"summon:wraith",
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
"id": "c37",
"act": 7,
"title": "Hairline",
"req": 50,
"blurb": "Winter. A mile of the Saltgate is going grey. Hanne has a sea column now, and it's full of ticks.",
"steps": [
{
"title": "Hairline"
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
"December. Canal Street has frost on every window. The laundry steams like a kettle."
],
[
"nar",
"Mom is folding sheets in the yard. Pia is behind the washing line, doing something she thinks nobody can see."
],
{
"if": "a5_pia_wex",
"then": [
[
"nar",
"Two sparks. She holds them still, the way Wex showed her. Cupped, like a match in the wind. They don't drift. They don't scorch the sheets."
],
[
"maren",
"Wex says she's a natural. Wex also says his fires are cheap. I don't believe everything Wex says."
]
],
"else": [
[
"nar",
"Two sparks. One goes into a pillowcase. The pillowcase gets a brown spot. Pia hides the pillowcase."
],
[
"maren",
"That's the third one this week. I'm going to start charging her."
]
]
},
[
"me",
"Is she getting better?"
],
[
"maren",
"She's getting sneakier. Same thing, at twelve."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne comes through the gate without knocking. She never knocks. She says it wastes a second, and she's counting."
],
{
"if": "a5_hanne",
"then": [
[
"hanne",
"My sea column. You told me to start it. Look what it did."
]
],
"else": [
[
"hanne",
"I started a sea column. Don't say anything. Look at it."
]
]
},
[
"nar",
"The page is full of little ticks. Every tick is a time something hit the Saltgate from the sea side. Hard enough to shake the stone."
],
[
"hanne",
"Spring: two a week. Summer: one a day. Now: one an hour. And they all hit the same mile."
],
[
"me",
"Which mile?"
],
[
"hanne",
"The oldest one."
],
{
"bg": "wall"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"The Saltgate in winter is quiet. The October crowd has gone home. Just gulls, wind, and an old man with a lamp pole."
],
[
"nar",
"Tobiah Mosse lit lamps on the marsh road for forty-one years. Now he looks after the lamps on the wall. He says the wall has better manners than the marsh."
],
[
"a2_mosse",
"Kid. Hanne. Come here and put your hand on this."
],
[
"nar",
"{N} takes his glove off and touches the stone. It's black, smooth, and cold. Cold like a dead stove."
],
[
"a2_mosse",
"That's wrong. Forty-one years, this stone was warm. Even in January. I never had to light the lamps up here in winter. The wall glowed a bit, by itself."
],
[
"nar",
"He points down the wall. From here to the next tower, the black stone has gone grey. Like frost on a window. And right in the middle, a crack. Thin as a hair."
],
[
"hanne",
"One hit an hour. On the grey mile."
],
[
"nar",
"Something hits the wall from the other side. The stone shakes. Gulls go up all at once. Then things start to climb through the crack, thin and wet and the colour of fog."
],
{
"music": "battle"
},
{
"battle": {
"id": "c37b1",
"name": "The Grey Mile",
"area": "wall",
"tier": 21,
"mission": "clear",
"ally": "hanne",
"waves": [
[
[
"wraith",
16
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
10
]
]
],
"tip": "They're squeezing through the crack. Clear the wall before more get in!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Mosse puts the end of his lamp pole on the stone and leans his ear on the other end. Like a doctor listening to a chest."
],
[
"nar",
"He listens for a long time."
],
[
"a2_mosse",
"I know that sound. I've heard it ten thousand times. That's a lamp, kid. Running out of oil."
],
[
"me",
"It's a wall."
],
[
"a2_mosse",
"It's a lamp lying down. A mile long. Somebody built it to glow, and somebody's been filling it. And now nobody is."
],
[
"think",
"Somebody's been filling it. For how long?"
],
[
"think",
"The lamps at the Hall kept a little of everyone, every Tuesday, for two hundred years. Haig said so. Nobody ever asked where it went."
],
[
"think",
"We broke the lamps in spring. The hits started in spring."
],
[
"nar",
"Hanne is already writing. Her pencil stops."
],
[
"hanne",
"{N}. The crack's getting wider."
],
[
"nar",
"It is. Something is pushing it open from the sea side. A long grey arm comes through, then a shoulder, then a face with no face on it."
],
{
"music": "boss"
},
{
"battle": {
"id": "c37b2",
"name": "The Hairline",
"area": "wall",
"tier": 21,
"mission": "boss",
"ally": "hanne",
"boss": "a6_hairline",
"waves": [
[
[
"wraith",
12
],
[
"spider",
8
]
]
],
"tip": "Boss! It squeezed in through a crack. It's quick and it blinks around. Keep moving and keep shooting."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"When it breaks, it goes back to what it was. Fog. Sea spray. It drifts back through the crack, and the crack stays open behind it."
],
[
"nar",
"Mosse stuffs his scarf into the crack. It's a silly thing to do. He does it anyway."
],
[
"a2_mosse",
"It won't hold. But I'm not leaving it open."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"If you're right, and the lamps were feeding the wall, then we didn't just break the lamps."
],
[
"me",
"We started this."
],
[
"hanne",
"I didn't say that."
],
[
"me",
"You were going to."
],
[
"hanne",
"I was going to say it with numbers. It sounds worse with numbers."
],
{
"choice": [
{
"t": "Go to Penhallow. The wall is his.",
"set": {
"a6_pen": 1
},
"note": "You went to Penhallow first. The wall is his job.",
"steps": [
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Penhallow listens on the wall in the wind, hands behind his back. He doesn't ask a single question until the end."
],
[
"penhallow",
"How long?"
],
[
"hanne",
"At this speed? The grey mile breaks before spring."
],
[
"penhallow",
"Then I'll need to know why. Properly. Not a lamp-lighter's ear on a stick. No offence, Mosse."
],
[
"a2_mosse",
"Lots taken."
]
]
},
{
"t": "Go to Varga. She can read the stone.",
"set": {
"a6_varga": 1
},
"note": "You went to Varga first. She reads anything written.",
"steps": [
{
"L": "me",
"R": "varga"
},
[
"nar",
"Varga's office has two addresses on the card, and only one of them has a door. She opens it with her tea already poured."
],
[
"varga",
"The Saltgate. The oldest mile."
],
[
"me",
"You knew?"
],
[
"varga",
"I didn't know. I wondered. The founding stone is in that mile. Something's carved on it. Nobody's been able to read it for a hundred years."
],
[
"varga",
"I've never asked to try. I was scared of what it would say."
]
]
},
{
"t": "Go to Corin. He lit that wall end to end.",
"set": {
"a6_corin": 1
},
"note": "You went to Corin first. He lit the wall in October.",
"steps": [
{
"L": "me",
"R": "corin"
},
[
"nar",
"Captain Corin Vasse is doing paperwork in a room so small he has to open the door to turn around."
],
[
"corin",
"In October, when I lit the wall, the light ran along it like water down a gutter. Easy. Like the stone wanted it."
],
[
"corin",
"I wrote that down. I thought it was me being poetic. I'm never poetic."
],
[
"me",
"It wasn't poetic. It was hungry."
],
[
"corin",
"Then I fed a hungry wall in front of nineteen hundred people and called it a good night. Wonderful."
]
]
}
]
},
{
"gain": {
"gold": 780,
"xp": 3300
}
},
[
"log",
"The Saltgate is going grey. One hit an hour, all on the oldest mile. Something came through the crack."
],
[
"log",
"Mosse says the wall is a lamp lying down, running out of oil. The hits started when we broke the lamps."
]
]
},
{
"id": "c38",
"act": 7,
"title": "Year One",
"req": 50,
"blurb": "Varga puts her bare hand on the oldest stone in the city. Under the basement under the basement, a book is chained to the floor.",
"steps": [
{
"title": "Year One"
},
{
"bg": "wall"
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
"Dawn on the Saltgate. Freezing. Varga has her coat, her tea, and no gloves."
],
{
"if": "a6_varga",
"then": [
[
"varga",
"You asked me. I said yes before I could think of a reason not to. That doesn't happen often."
]
],
"else": [
[
"varga",
"Penhallow sent a note. Then Captain Vasse sent a note. Then Mosse came to my door in person, which was worse."
]
]
},
[
"nar",
"The founding stone is set into the bottom of the oldest tower, just above the high-tide line. It's bigger than a door. Whatever was carved on it, the sea has rubbed it smooth."
],
[
"varga",
"Writing is writing. Even when it's worn off. The stone remembers the knife."
],
[
"nar",
"She puts her bare hand flat on the stone. Her eyes close."
],
[
"nar",
"For a long time, nothing. Then her fingers start to move, slowly, like she's reading a book in the dark."
],
[
"varga",
"\"In the first winter, the sea took the old town. Saltmere. Two thousand people. We built this from what we had left.\""
],
[
"varga",
"\"We will feed it every week, from everyone. A little. Nobody will feel it. Nobody needs to know.\""
],
[
"varga",
"\"Hollin Senn. First Registrar.\""
],
[
"nar",
"She takes her hand away. It's shaking. Not from the cold."
],
[
"varga",
"There's more under the words. Whoever carved this was scared. Tired. And completely sure he was right."
],
[
"me",
"Saltmere. I've never heard of Saltmere."
],
[
"varga",
"Nobody has. Which means someone made sure of that."
],
{
"L": "me",
"R": "penhallow"
},
{
"if": "a6_pen",
"then": [
[
"penhallow",
"Two hundred years I've been told the lamps were for papers. Ranks. The draft."
]
],
"else": [
[
"nar",
"Penhallow has been standing behind them the whole time. Nobody heard him come. A man that big shouldn't be that quiet."
],
[
"penhallow",
"Thirty years I've held this wall. I was told the lamps were for papers. Ranks. The draft."
]
]
},
[
"penhallow",
"The Measuring was never about who goes to the wall. It was about what goes INTO the wall."
],
[
"think",
"Every Tuesday. Every sixteen-year-old in a queue, scared of a stamp. And the stamp was the cover story."
],
[
"think",
"Mom's lamp sparks went into this stone. Mine did too. A wasp-sized bit of me is holding up the Saltgate."
],
[
"varga",
"If Senn wrote this down, he wrote the rest down too. The Registry writes everything down. I keep saying that."
],
{
"bg": "archive"
},
{
"L": "me",
"R": "a1_clerk"
},
[
"nar",
"Mrs Fenn of Window Three takes them down to the basement. Then down to the basement under the basement. Then down a ladder."
],
[
"a1_clerk",
"Year One. Nobody's asked for it in a hundred and ninety years, love. It's going to be grumpy."
],
[
"me",
"The files?"
],
[
"a1_clerk",
"The files. The shelves. The things that live in the shelves. Biscuit?"
],
[
"nar",
"{N} takes a biscuit. It seems rude not to."
],
{
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde is already down there, sitting on a box, counting the shelves. She heard there was a fight. She always hears."
],
[
"isolde",
"Forty shelves. Hundreds of drawers. Something moving behind every one of them. I counted it so you don't have to."
],
{
"music": "battle"
},
{
"battle": {
"id": "c38b1",
"name": "Under the Basement",
"area": "archive",
"tier": 21,
"mission": "clear",
"ally": "isolde",
"waves": [
[
[
"spider",
16
],
[
"bat",
12
]
],
[
[
"mage",
8
],
[
"spider",
12
]
],
[
[
"knight",
6
],
[
"golem",
3
],
[
"spider",
10
]
]
],
"tip": "Two hundred years of dust and things that eat paper. Clear the stacks!"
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
"At the very back is one shelf with one book. It's the size of a door, bound in black leather, and chained to the floor."
],
[
"nar",
"The chain is for keeping people out. But when Mrs Fenn reads the name on the spine out loud, the book opens by itself. And it does not like being opened."
],
{
"music": "boss"
},
{
"battle": {
"id": "c38b2",
"name": "The Founding Ledger",
"area": "archive",
"tier": 21,
"mission": "boss",
"ally": "isolde",
"boss": "a6_ledger",
"waves": [
[
[
"spider",
12
],
[
"mage",
4
]
]
],
"tip": "Boss! Two hundred years of rules, all at once. It hits hard but it's slow. Don't stand still under it."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "varga"
},
[
"nar",
"When the Ledger falls quiet, it's just a book again. Varga reads it the normal way, with her eyes. She reads it twice."
],
[
"varga",
"Saltmere had a wall too. And a lamp. One lamp. Everyone gave a bit to it, by choice, every week. It fed their wall."
],
[
"varga",
"Then times were good for a while. People got busy. They stopped coming. The lamp got hungry. The wall got thin."
],
[
"varga",
"Then one storm. One night. Two thousand people."
],
[
"nar",
"She turns the page. The handwriting changes. Same man, but pressing so hard the pen went through the paper."
],
[
"varga",
"\"Never again. This time nobody gets a choice. Choice is how Saltmere drowned.\""
],
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"That's what they said to my gran. Eighty years ago. The storm, the fraud law, everyone frozen at sixteen."
],
[
"isolde",
"Same story. Different man. A storm, then someone decides nobody can be trusted with a choice."
],
[
"think",
"Senn wasn't a monster. He watched his town drown and built a cage so it would never happen again."
],
[
"think",
"Then everyone forgot the town. The cage was the only thing left."
],
{
"L": "me",
"R": "varga"
},
[
"varga",
"There's a council meeting in two weeks. They'll ask what's wrong with the wall. Someone has to tell them."
],
[
"varga",
"Tell them all of it, and the city panics. Tell them part of it, and we're Senn."
],
{
"choice": [
{
"t": "\"All of it. Print the book.\"",
"set": {
"a6_tell": 1
},
"note": "You chose to tell the whole city. Every page of Year One.",
"steps": [
[
"me",
"All of it. Everyone gave to that wall. They get to know."
],
[
"varga",
"Then I'll copy it tonight. Calloway won't sleep. Neither will I."
]
]
},
{
"t": "\"Tell the council first. Give them a week.\"",
"set": {
"a6_quiet": 1
},
"note": "You chose to tell the council first. One week, then everyone.",
"steps": [
[
"me",
"The council first. One week. Then everyone."
],
[
"varga",
"A week is a long time to know a thing nobody else knows."
],
[
"me",
"You've done it for longer."
],
[
"varga",
"Yes. Don't copy me."
]
]
},
{
"t": "\"Find a fix first. Then tell them.\"",
"set": {
"a6_fix": 1
},
"note": "You chose to find a fix before telling anyone. That clock is ticking.",
"steps": [
[
"me",
"If we say the wall is starving and we don't know how to feed it, people will do something stupid. Let's find a fix first."
],
[
"varga",
"That's what Senn thought."
],
[
"me",
"I know."
],
[
"nar",
"Neither of them says anything for a while."
]
]
}
]
},
{
"gain": {
"gold": 800,
"xp": 3400
}
},
[
"log",
"The founding stone: 'We will feed it every week, from everyone. Nobody needs to know.' Hollin Senn, First Registrar."
],
[
"log",
"Before this city there was Saltmere. Its wall was fed by choice. People stopped giving. Two thousand drowned. So Senn took the choice away."
]
]
},
{
"id": "c39",
"act": 7,
"title": "Grey Water",
"req": 50,
"blurb": "A January storm nobody planned for. The wall won't hold Corin's light. A councillor has an idea everyone likes.",
"steps": [
{
"title": "Grey Water"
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
"January. A storm comes in that nobody planned for. The wall list is finished for the year. Half the Breakwater Company is home."
],
[
"nar",
"Whoever can get there gets there. Corin. Marrow. Teo. Hanne. {N}. Mosse with his lamps. Wex, carrying two fire pits by himself, complaining."
],
[
"corin",
"Same as October. At two, I light the wall. You hold the middle."
],
[
"me",
"It's grey now, Corin."
],
[
"corin",
"I know. I'm lighting it anyway."
],
{
"music": "battle"
},
{
"battle": {
"id": "c39b1",
"name": "The Dark Mile",
"area": "wall",
"tier": 22,
"mission": "survive",
"ally": "marrow",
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
14
]
]
],
"tip": "Half the wall is missing. Hold on until two in the morning, when Corin lights it!"
}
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
"At two, Corin lights the wall."
],
[
"nar",
"The white line runs along the black stone, bright and fast, like in October. Then it reaches the grey mile."
],
[
"nar",
"And it doesn't run. It sinks. The grey stone drinks the light the way dry sand drinks a bucket of water."
],
[
"nar",
"Corin keeps pouring. His hands are shaking. His knees go. Marrow catches him before he hits the stone."
],
[
"corin",
"It's taking it. All of it. It's not stopping."
],
[
"me",
"Then stop!"
],
[
"corin",
"If I stop, it breaks!"
],
[
"nar",
"It breaks anyway. A whole section of the Saltgate leans out, slowly, like a tired man. Then the sea comes in through the gap."
],
{
"music": "boss"
},
{
"battle": {
"id": "c39b2",
"name": "The Breach",
"area": "wall",
"tier": 22,
"mission": "boss",
"ally": "teo",
"boss": "a6_breach",
"waves": [
[
[
"wraith",
14
],
[
"slime",
10
]
]
],
"tip": "Boss! The sea is through the wall and something big came with it. Stop it before it reaches the streets!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"The thing in the water goes down. But the gap is still there. Grey water is pouring through it, into the low streets behind the wall."
],
[
"nar",
"Mosse walks to the edge of the gap. Slowly. Like a man walking to a job he's done a thousand times."
],
[
"a2_mosse",
"Forty-one years of lamps, kid. Let me light one more."
],
[
"me",
"Mosse, don't."
],
[
"a2_mosse",
"My dad told me the Tidewalker was made up. It wasn't. Your dad probably told you the wall was just a wall. Dads say stuff."
],
[
"nar",
"He puts both hands flat on the broken stone. And he gives it everything."
],
[
"nar",
"All of it. Forty-one years of lamps lit as he turned the corner. Horses calmed with light. Every bit of it goes into the stone at once."
],
[
"nar",
"The grey goes black around his hands. Warm. Then the black spreads, a little, a few steps each way. Enough. The stone pulls itself back up straight, groaning, and the gap closes."
],
[
"nar",
"Mosse sits down on the wet stone. He looks very small."
],
[
"me",
"Mosse?"
],
[
"a2_mosse",
"I'm fine. I'm fine. I'm just... quiet now."
],
[
"nar",
"He holds his hand out. Nothing happens. No spark. No glow. For the first time in his whole life, his hand is just a hand."
],
[
"a2_mosse",
"Huh. So that's what it's like."
],
{
"bg": "court"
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
"Three days later, the city council meets in the Old Court. The public seats are full. People are standing at the back. Some are still wet."
],
{
"if": "a6_tell",
"then": [
[
"nar",
"Everyone has read Varga's copy of the Year One book by now. Some people have read it twice. Some people have burned it. The room is loud."
]
],
"else": [
{
"if": "a6_quiet",
"then": [
[
"nar",
"The council has had Varga's copy for a week. Somehow the whole city knows anyway. Somebody always talks. The room is loud."
]
],
"else": [
[
"nar",
"Nobody outside this room knows about Year One. But everyone knows the wall broke. That's enough. The room is loud."
]
]
}
]
},
[
"nar",
"Councillor Abel Grell of the Saltgate ward stands up. He has a good coat and a kind face and a voice that carries without shouting."
],
[
"a6_grell",
"My ward was the one under water on Tuesday. I carried my neighbour's kids out of a window. So I'll keep this simple."
],
[
"a6_grell",
"The wall needs feeding. We know how to feed it. We did it for two hundred years. We rebuild the lamps. Everyone gives a little, every week. By law."
],
[
"a6_grell",
"It doesn't hurt. Nobody felt it before. Nobody will feel it now."
],
[
"think",
"\"Nobody will feel it.\" That's almost word for word what's on the founding stone."
],
[
"nar",
"Half the room claps. Not because they love the idea. Because they were wet on Tuesday and he's the first person with a plan."
],
{
"L": "me",
"R": "isolde"
},
[
"nar",
"Isolde stands up in the public seats. She doesn't raise her voice. She doesn't have to. People who've seen her fight go quiet on their own."
],
[
"isolde",
"That's what they said about my gran's rank. Nobody will feel it. She felt it every day for the rest of her life."
],
{
"L": "me",
"R": "calloway"
},
[
"calloway",
"The vote is in three weeks. Until then, the Breakwater Company patrols the grey mile. Every night. Volunteers only."
],
[
"calloway",
"I'd like it noted that I said 'volunteers only' on purpose."
],
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"After, in the cold hallway, Grell stops {N}. He shakes his hand. His grip is warm and honest."
],
[
"a6_grell",
"Mr Vey. You broke the lamps. I've heard the story. I even think you were right."
],
[
"a6_grell",
"But I carried two kids out of a window on Tuesday. Tell me what you'd do instead. Really. I'll listen."
],
{
"choice": [
{
"t": "\"Ask people to give. Don't make them.\"",
"set": {
"a6_ask": 1
},
"note": "You told Grell: ask, don't take.",
"steps": [
[
"me",
"Ask them. Tell them the truth and ask them to give."
],
[
"a6_grell",
"That's how Saltmere drowned. It's in your own book."
],
[
"me",
"Saltmere forgot. We won't."
],
[
"a6_grell",
"Everyone says that before they forget."
]
]
},
{
"t": "\"I don't know yet. Give me three weeks.\"",
"set": {
"a6_time": 1
},
"note": "You asked Grell for three weeks. Honest. Not great.",
"steps": [
[
"me",
"I don't know yet. I'm going to find out. Three weeks."
],
[
"a6_grell",
"That's an honest answer. I'll take it. I won't wait for it."
]
]
},
{
"t": "\"Rebuild the lamps and I'll break them again.\"",
"set": {
"a6_threat": 1
},
"note": "You told Grell you'd break any new lamp. He didn't like it.",
"steps": [
[
"me",
"Build one and I'll break it."
],
[
"nar",
"Grell looks at him for a long second. He's not scared. He's disappointed. That's worse."
],
[
"a6_grell",
"Then next time the wall breaks, I'll send the kids to your window."
]
]
}
]
},
{
"gain": {
"gold": 820,
"xp": 3500
}
},
[
"log",
"The wall broke on the grey mile. Corin couldn't fill it. Mosse gave it everything he had and closed the gap. His hands are just hands now."
],
[
"log",
"Councillor Grell wants to rebuild the lamps and make everyone give, by law. 'Nobody will feel it.' Vote in three weeks."
]
]
},
{
"id": "c40",
"act": 7,
"title": "The Sea Column",
"req": 50,
"blurb": "Every line on Hanne's map crosses a mile out. Pim has a barge. Nobody has sailed past the wall in two hundred years.",
"steps": [
{
"title": "The Sea Column"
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
"Hanne spreads a map of the coast across Mom's kitchen table. She has to move the bread."
],
[
"nar",
"Every hit on the wall since spring is a pencil dot. She has drawn a line through each dot, the way the wave came in."
],
[
"nar",
"All the lines go out to sea. And all the lines cross at one spot. About a mile out."
],
[
"hanne",
"Something out there pulls. Like a drain in a bath. Every time it pulls, the water moves, and the water hits us."
],
[
"me",
"That's where the lights waited in October."
],
[
"hanne",
"I know. I drew a little star there. Then I rubbed it out. It looked too happy."
],
[
"think",
"Saltmere had one lamp. The book says the town went under. It never says the lamp went out."
],
{
"L": "me",
"R": "maren"
},
[
"maren",
"You're going out there."
],
[
"me",
"Just to look."
],
[
"maren",
"Your dad said that once. 'Just to look.' He was a careful man. It didn't help."
],
{
"bg": "docks"
},
{
"L": "me",
"R": "a3_pim"
},
[
"nar",
"Pim Larch's courier barge is flat, ugly, and fast. Pim steers it with one foot and eats an apple with both hands."
],
[
"a3_pim",
"Past the wall? Nobody goes past the wall. There's nothing out there, they say."
],
[
"me",
"They say a lot of things."
],
[
"a3_pim",
"That's what I said! Get in. Mind the rope. Mind the other rope."
],
[
"nar",
"Corin is still pale from the night of the breach. He comes anyway. Teo comes because Corin comes. Hanne comes because she has to see the spot with her own eyes, or the dot doesn't count."
],
[
"nar",
"They're halfway past the harbour wall when the tarp at the back of the barge sneezes."
],
{
"L": "me",
"R": "pia"
},
[
"pia",
"...Hi."
],
[
"me",
"PIA."
],
[
"pia",
"Mom thinks I'm at Wex's. Wex thinks I'm at home. It's a good plan. It's a really good plan."
],
[
"a3_pim",
"We're not turning round. The tide's going out. We turn round, we miss it."
],
[
"think",
"Of course."
],
[
"me",
"Stay behind me. Stay behind Pim. Stay behind everything."
],
{
"music": "battle"
},
{
"battle": {
"id": "c40b1",
"name": "Past the Wall",
"area": "docks",
"tier": 22,
"mission": "protect",
"protect": "a3_pim",
"ally": "teo",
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
10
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
"tip": "Things are coming up out of the water. Keep them off Pim. If she goes down, so does the barge!"
}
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
"A mile out, the fog lifts for a minute. The sea is low and clear and green. And under it, there are roofs."
],
[
"nar",
"Chimneys. A whole street of them. A bridge. A tower with a bell still in it, green with weed."
],
[
"nar",
"And in the middle of the town under the water, there's a light. Steady and gold. Like a lamp in a window when you're coming home late."
],
[
"hanne",
"Saltmere."
],
[
"pia",
"There are people's houses down there."
],
[
"me",
"There were."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Then the water around the barge goes very still. Something underneath is looking up. Something with too many legs, measuring how deep they go."
],
{
"music": "boss"
},
{
"battle": {
"id": "c40b2",
"name": "The Sounding",
"area": "docks",
"tier": 22,
"mission": "boss",
"protect": "pia",
"boss": "a6_sounding",
"waves": [
[
[
"spider",
12
],
[
"bat",
8
]
]
],
"tip": "Boss! It climbed onto the barge. Pia's on the barge. Keep it away from her!"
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
"When it's over, the barge is half sunk and Pia is soaked. She held two sparks still the whole time, cupped like a match in the wind, while things climbed over the side."
],
[
"nar",
"She didn't run. She didn't cry. She held them still. When a thing got too close, she let one go, right between its eyes."
],
[
"pia",
"Did you see?"
],
[
"me",
"I saw."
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
"Mom is waiting on the step. She has been waiting on the step since Wex came round asking if Pia got home okay."
],
[
"nar",
"She doesn't shout. That's how {N} knows it's bad."
],
[
"maren",
"I lost your dad to 'just to look'. I'm not losing two of you to it."
],
[
"me",
"I didn't know she was there."
],
[
"maren",
"I know. I'm not angry at you for that. I'm angry at you because you're going back, and I can see it on your face."
],
[
"maren",
"You don't get to be the only brave one in this house, {N}. You don't get to do all of it."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia is standing in the door in a towel, dripping on the floor."
],
{
"choice": [
{
"t": "\"Next time she comes. With rules.\"",
"set": {
"a6_pia_rules": 1
},
"note": "You said Pia could come next time, with rules. Mom made the rules.",
"steps": [
[
"me",
"Next time she comes. With rules. Your rules."
],
[
"maren",
"Rule one. She comes home."
],
[
"pia",
"What's rule two?"
],
[
"maren",
"Rule one again. Louder."
]
]
},
{
"t": "\"Never again. She's twelve.\"",
"set": {
"a6_pia_no": 1
},
"note": "You said never again. Pia didn't talk to you for two days.",
"steps": [
[
"me",
"Never again. She's twelve."
],
[
"pia",
"I held them still. You SAW."
],
[
"me",
"I saw. That's why."
],
[
"nar",
"Pia doesn't talk to him for two days. On the third day she leaves a biscuit on his pillow. That's the peace treaty."
]
]
},
{
"t": "\"Mom decides. Not me.\"",
"set": {
"a6_pia_mom": 1
},
"note": "You let Mom decide about Pia. She thought about it all night.",
"steps": [
[
"me",
"It's not my call. It's yours."
],
[
"nar",
"Mom looks at him. Then at Pia. Then at the floor where Pia is dripping."
],
[
"maren",
"I'll tell you in the morning. Dry the floor."
],
[
"nar",
"In the morning, she says: \"She can go. I'm coming too.\" Nobody argues. Nobody would dare."
]
]
}
]
},
{
"gain": {
"gold": 840,
"xp": 3600
}
},
[
"log",
"Hanne's lines all cross a mile out. Under the water: Saltmere. Roofs, a bridge, a bell tower. And a gold light, still on."
],
[
"log",
"Pia hid on the barge. She held two sparks still the whole fight. Mom says I don't get to be the only brave one."
]
]
},
{
"id": "c41",
"act": 7,
"title": "Low Water",
"req": 50,
"blurb": "The lowest tide in eighteen years. For three hours you can walk to the drowned town. Someone there has been waiting.",
"steps": [
{
"title": "Low Water"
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
"The moon has a slow cycle. Eighteen years and a bit. Once in each one, the tide goes out further than anyone alive remembers."
],
[
"hanne",
"Tomorrow morning, for three hours, you can walk to Saltmere."
],
[
"me",
"Walk?"
],
[
"hanne",
"On sand. In January. Bring dry socks. Isolde said that once and it was the best advice anyone's ever given."
],
[
"nar",
"They go out at dawn. Corin, Teo, Hanne, {N}. Pim stays with the barge at the edge of the water, in case."
],
{
"if": "a6_pia_rules",
"then": [
[
"nar",
"Pia stays on the barge too. That's rule one. She hates rule one."
]
],
"else": [
{
"if": "a6_pia_mom",
"then": [
[
"nar",
"Pia and Mom stay on the barge. Mom has a blanket, a flask of tea, and a face that says she'll walk out after them if they're late."
]
],
"else": [
[
"nar",
"Pia stays home. She's at the window. {N} can feel her looking from a mile away."
]
]
}
]
},
{
"bg": "basin"
},
[
"nar",
"The sea has pulled back so far it looks like a mistake. Wet sand, shining, all the way out to the fog. Fish flapping in puddles."
],
[
"nar",
"Then Saltmere comes up out of the fog to meet them. Slimy roofs. Doors full of sand. A street sign, green with weed."
],
[
"nar",
"{N} wipes it with his sleeve. It says CANAL STREET."
],
[
"think",
"Canal Street."
],
[
"nar",
"The street bends left, the same way Canal Street bends at home. There's a yard behind a wall, with posts for a washing line. There's a big stone tub, the kind you'd do laundry in."
],
[
"teo",
"It's the Row."
],
[
"hanne",
"Lantern Row is a copy. They built the new city the same as the old one. Same streets. Same names."
],
[
"corin",
"They drowned, and then they built the same town again, a mile back, and pretended the first one never happened."
],
[
"think",
"Somebody stood in this yard two hundred years ago and hung out sheets. Somebody's mom."
],
[
"nar",
"Then the sand in the street starts to move. Things come up out of it. Old things. Things that have been lying here in the dark with the town for a very long time."
],
{
"music": "battle"
},
{
"battle": {
"id": "c41b1",
"name": "Old Canal Street",
"area": "basin",
"tier": 22,
"mission": "clear",
"ally": "corin",
"waves": [
[
[
"slime",
18
],
[
"wraith",
12
]
],
[
[
"golem",
4
],
[
"spider",
12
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
"ogre",
3
],
[
"mage",
8
]
]
],
"tip": "The drowned street is waking up. Clear a path to the Hall before the tide turns!"
}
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
"The Measuring Hall of Saltmere is smaller than the one at home. Same steps. Same doors. Inside, it's dry. Not drained. Dry, like the water is scared to come in."
],
[
"nar",
"In the middle of the floor is a lamp. Brass, tall, and still lit. Gold light. The same light they saw from the barge."
],
[
"nar",
"And at a long table in front of it, someone is sitting. An old man made of pale light, with a pen made of light, writing in a book made of light."
],
[
"nar",
"He looks up. His eyes are the same gold as the lamp."
],
[
"a6_senn",
"You're late. Everyone was always late. That was the whole problem."
],
[
"me",
"Hollin Senn."
],
[
"a6_senn",
"Registrar. First and last. Of here, and of there. You'll be the boy who broke my lamps."
],
[
"me",
"They were taking from people."
],
[
"a6_senn",
"They were feeding a wall. Everyone gave a little. Nobody felt it. And for two hundred years, nobody drowned. Can you say that about your way? It's been one winter."
],
[
"nar",
"Nobody answers. Corin looks at his hands. They still shake, a little, since the breach."
],
[
"a6_senn",
"This lamp is Lamp Zero. The first one. Saltmere fed it by choice. Then people got busy. Then it got hungry. Then it took the wall to feed itself, and the sea came in."
],
[
"a6_senn",
"When I was old, I came back out here. I sat down at this table. I gave it my light, so it would have something to chew on that wasn't the sea."
],
[
"a6_senn",
"And your new wall was always so full. A little spilled over. Every week. Out to here. It kept Lamp Zero quiet."
],
[
"think",
"And then we broke the lamps. The new wall stopped spilling. Lamp Zero got hungry again."
],
[
"think",
"Every hit on the Saltgate since spring was this lamp pulling at our wall. Trying to eat."
],
[
"a6_senn",
"So. You've come to tell me people will give, if you ask them nicely."
],
[
"me",
"Yes."
],
[
"a6_senn",
"I watched two thousand people choose not to. Show me."
],
[
"nar",
"He stands up. He's taller than he looked sitting down. The pen in his hand gets longer, and sharper, and it isn't a pen any more."
],
{
"music": "boss"
},
{
"battle": {
"id": "c41b2",
"name": "The First Registrar",
"area": "hall",
"tier": 23,
"mission": "duel",
"boss": "a6_senn_b",
"tip": "Boss! The man who built the whole system, made of light. He blinks around and fills the air. Keep moving and don't give up."
}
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
"Senn goes down on one knee. Not hurt. Surprised."
],
[
"a6_senn",
"You hold nothing back. That's new. People here held back. Always. A little for later. A little for themselves."
],
[
"me",
"I spent two years holding back. I know what it costs."
],
[
"nar",
"Behind him, the lamp flickers. Then flares. Senn turns around, too slowly."
],
[
"a6_senn",
"Ah. I let go of it. To fight you. I haven't let go of it in a hundred and sixty years."
],
[
"nar",
"The gold light swells. The brass groans. Far away, a long way behind them, they hear the sound of the whole sea turning round."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"{N}. The tide."
],
{
"gain": {
"gold": 860,
"xp": 3800
}
},
[
"log",
"Low water. Walked to Saltmere. Their Canal Street has a laundry yard. Lantern Row is a copy of a drowned town."
],
[
"log",
"Hollin Senn sits at Lamp Zero. He fed it his own light to keep it off the sea. Our wall's overflow kept it quiet. Until we broke the lamps."
],
[
"log",
"I beat him. He let go of the lamp to fight me. It woke up. The tide's turned."
]
]
},
{
"id": "c42",
"act": 7,
"title": "Tide Table",
"req": 50,
"blurb": "The first lamp is awake and the sea is coming back in. Forty minutes, maybe less.",
"steps": [
{
"title": "Tide Table"
},
{
"bg": "hall"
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
"Lamp Zero is awake. It isn't attacking them. It's worse. It's pulling."
],
[
"nar",
"Every bit of light in the room bends toward it. Corin's Sunline. Teo's moss. The little glow in Hanne's pencil she doesn't know about. {N} can feel his own sparks leaning toward the lamp like plants toward a window."
],
[
"corin",
"It's going to pull the whole sea in with it."
],
[
"a6_senn",
"It's going to pull your WALL in with it. It's hungry, and your wall is the biggest meal on the coast."
],
[
"hanne",
"The tide's coming. Forty minutes. Maybe less."
],
{
"music": "battle"
},
{
"battle": {
"id": "c42b1",
"name": "The Tide Turns",
"area": "basin",
"tier": 23,
"mission": "hold",
"ally": "teo",
"time": 70,
"waves": [
[
[
"wraith",
20
],
[
"slime",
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
16
]
],
[
[
"knight",
8
],
[
"drake",
4
]
]
],
"tip": "The whole drowned town is waking up and coming for the lamp. Hold the Hall doors!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "a6_senn"
},
[
"me",
"How do we stop it?"
],
[
"a6_senn",
"Break it, and two hundred years of Saltmere goes into the sea in one breath. You'll get a storm that makes January look like a bath."
],
[
"a6_senn",
"Feed it, and it goes quiet. For a while. It always wants more."
],
[
"me",
"Then we feed it. For now. And we find something better."
],
[
"a6_senn",
"With what? You have no lamps. You have no law. You have a boy and three tired soldiers."
],
[
"nar",
"{N} looks at the lamp. He holds out his hand. One spark. As small as it goes. It drifts toward the brass at walking pace."
],
[
"me",
"With this. Given. Not taken."
],
[
"nar",
"The lamp swallows the spark and pulls for more. Hard. Like a dog on a rope."
],
[
"nar",
"It's not enough. It was never going to be enough. Not one person. The lamp swells, and the brass splits down one side, and the light inside it stands up."
],
{
"music": "boss"
},
{
"battle": {
"id": "c42b2",
"name": "Lamp Zero",
"area": "hall",
"tier": 23,
"mission": "boss",
"ally": "corin",
"boss": "a6_zero",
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
"tip": "Final boss of the act! Don't break the lamp, break its hunger. Knock the light back into the brass. Corin has your back."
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
"When the light falls back into the brass, it's smaller. Calmer. Still pulling, but like a tide, not a fist."
],
[
"nar",
"Senn sits down at his table again. He looks thinner than before. You can see the lamp through him now."
],
[
"a6_senn",
"Four of you came out here. On sand. In January. Nobody made you."
],
{
"if": "a6_pia_no",
"then": [
[
"a6_senn",
"And a girl at a window a mile away, staring so hard I could feel it. Nobody made her do that either."
]
],
"else": [
[
"a6_senn",
"And your sister, on that barge. Nobody made her either. Somebody probably told her not to."
],
[
"me",
"Somebody did."
],
[
"a6_senn",
"Hm."
]
]
},
[
"nar",
"He picks up his pen of light. He puts his other hand on the lamp. The pulling slows, and slows, and stops."
],
[
"a6_senn",
"I can hold it. One more winter. Not more. There isn't enough of me left. Come spring, it'll be hungry again, and I'll be gone."
],
[
"a6_senn",
"Before then, your city decides. Feed the wall by choice, or feed it by law. Or the sea decides for you."
],
{
"choice": [
{
"t": "\"They'll give. I'll show you.\"",
"set": {
"a6_show": 1
},
"note": "You promised Senn the city would give, freely. You have one winter.",
"steps": [
[
"me",
"They'll give. If you ask them properly, they give. I've seen it. A whole street, in pyjamas, at night."
],
[
"a6_senn",
"Then show me. By spring. I'd like to be wrong once before I go."
]
]
},
{
"t": "\"You should have asked them. Back then.\"",
"set": {
"a6_asked": 1
},
"note": "You told Senn he should have asked. He didn't argue.",
"steps": [
[
"me",
"You should have asked them. After Saltmere. You should have told them why and asked."
],
[
"a6_senn",
"And if they'd said no?"
],
[
"me",
"Then you ask again. And again. Like Quill. Like Mrs Fenn. As many times as it takes."
],
[
"nar",
"Senn looks at him for a long time. Then he writes something in his book of light. {N} can't read it. It's short."
]
]
},
{
"t": "\"Rest. We'll take it from here.\"",
"set": {
"a6_rest": 1
},
"note": "You told Senn to rest. He laughed. It sounded rusty.",
"steps": [
[
"me",
"You've been sitting here for a hundred and sixty years. Rest. We'll take it from here."
],
[
"nar",
"Senn laughs. It sounds like a door that hasn't opened in a long time."
],
[
"a6_senn",
"Nobody's said that to me since I was a boy. Go on, then. Take it."
]
]
}
]
},
{
"bg": "basin"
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
"RUN."
],
[
"nar",
"They run. Across the sand, with the sea coming in behind them, first in thin sheets, then ankle deep, then knee deep."
],
[
"nar",
"Pim has the barge right at the edge. She's yelling words Hanne writes down for later. Teo throws Hanne in. Corin throws {N} in. Teo jumps last, and the barge nearly tips."
],
{
"if": "a6_pia_mom",
"then": [
[
"nar",
"Mom grabs {N} by the collar and doesn't let go for the whole trip back. She doesn't say a word. She doesn't have to."
]
],
"else": [
{
"if": "a6_pia_rules",
"then": [
[
"nar",
"Pia grabs {N} by the collar and doesn't let go for the whole trip back. Rule one. She came home. So did he."
]
]
}
]
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"Halfway back, the fog clears. The sun comes up behind them, low and red, and for a minute the whole sea is clear to the edge of the world."
],
[
"nar",
"Corin stands up in the barge. He's staring past Saltmere. Past where anyone has ever looked, because everyone always told them there was nothing out there."
],
[
"corin",
"Vey. Look."
],
[
"nar",
"Far away, right at the edge, where the sea meets the sky. A thin dark line. Too straight to be land."
],
[
"nar",
"And on it, tiny as stars, a row of lights."
],
[
"hanne",
"That's a wall."
],
[
"corin",
"Somebody else's wall."
],
[
"a3_pim",
"There's nothing out there. They say."
],
[
"think",
"Saltmere wasn't the first. And we aren't the only ones."
],
{
"gain": {
"gold": 1000,
"xp": 4200
}
},
[
"log",
"Lamp Zero woke. We knocked it back into the brass. Senn can hold it one more winter. Then the city has to choose: feed the wall by choice, or by law."
],
[
"log",
"On the way back, past Saltmere, at the edge of the sea: a wall, with lights on it. Somebody else's."
]
]
}
],
"jobs": [
{
"id": "j_a6_grey",
"tip": "Keep the climbers off the grey mile so the patrol can patch the cracks.",
"name": "Grey Mile Patrol",
"giver": "marrow",
"req": 50,
"area": "wall",
"tier": 21,
"mission": "survive",
"time": 60,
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
]
]
],
"boss": null,
"reward": {
"gold": 600,
"xp": 1800
},
"intro": [
[
"marrow",
"Volunteers only, Calloway says. So I'm volunteering you. Grey mile, tonight. Bring a scarf. Mosse's is already in the crack."
]
]
},
{
"id": "j_a6_sandbags",
"tip": "Clear the flooded streets behind the wall so people can get their stuff out.",
"name": "Wet Streets",
"giver": "odile",
"req": 50,
"area": "sewer",
"tier": 21,
"mission": "clear",
"time": 0,
"waves": [
[
[
"slime",
18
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
10
]
],
[
[
"golem",
3
],
[
"wraith",
12
]
]
],
"boss": null,
"reward": {
"gold": 620,
"xp": 1850
},
"intro": [
[
"odile",
"The Saltgate streets are knee deep and full of things that came in with the sea. I've got forty people who want their furniture back. And one who wants his goat."
]
]
},
{
"id": "j_a6_flats",
"tip": "Something big follows the low tide in. Hunt it on the flats before the water comes back.",
"name": "Something on the Flats",
"giver": "a3_pim",
"req": 50,
"area": "basin",
"tier": 22,
"mission": "boss",
"time": 0,
"waves": [
[
[
"slime",
12
],
[
"spider",
10
]
]
],
"boss": "a6_sounding",
"reward": {
"gold": 700,
"xp": 2100
},
"intro": [
[
"a3_pim",
"Every low tide since Saltmere, something with too many legs walks the flats. It ate my second-best rope. I want my rope back. Or revenge. Revenge is fine."
]
]
}
],
"pits": []
});})();
