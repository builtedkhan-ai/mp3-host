/* MEASURED - part a6: The Black Stone, chapters 37-42. Generated from a python script (see notes/story-bible-act7.md). */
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
"lives": true,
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
"Two years ago, nobody on Canal Street knew {N}'s name. He was the Vey boy. The laundry boy. E-minus. Now people wave at him from windows. Kids follow him to the end of the street, asking him to do the sparks. The baker gives him the end of the loaf for free and pretends it's stale."
],
[
"nar",
"He still hasn't got used to it. Every time someone says his name in the street, he looks round to see who they mean."
],
[
"crowd",
"Do the bees! Do the bees!"
],
[
"nar",
"Three little kids from the Row, in matching hand-me-down coats, hopping in the frost. {N} looks up and down the street. Nobody official. He holds out his hand and lets five tiny sparks go, buzzing, round and round the kids' heads like hornets that have been told to be gentle."
],
[
"nar",
"The kids scream with joy and run in circles. The sparks follow them all the way to the corner and then pop, one, two, three, four, five, like soap bubbles."
],
[
"think",
"Two years ago, I hid this in a sewer. Now I do it for kids in the street. I still feel like I'm going to get told off."
],
{
"bg": "room"
},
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
"She's getting sneakier. Same thing, at fourteen."
],
{
"L": "me",
"R": "hanne"
},
[
"maren",
"Your breakfast's going cold. You were doing the bees again. I saw from the window."
],
[
"me",
"They asked."
],
[
"maren",
"They always ask. That's what kids do. You don't always have to say yes."
],
[
"nar",
"She says it like a telling-off. But she's smiling at the sheet she's folding. She folds it very neatly. She always folds neatly when she's proud and doesn't want to say."
],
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
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"Mosse sits down on the wall with his back to the sea. He's sixty-eight. He's never looked it before. He looks it now."
],
[
"a2_mosse",
"You know what the worst thing is? I always knew it was warm. Forty-one years. I'd put my hand on it on a winter night and think, that's nice. That's a nice wall. I never once asked why."
],
[
"me",
"Nobody asked."
],
[
"a2_mosse",
"That's not an excuse, kid. That's the whole problem."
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
"bg": "room"
},
{
"music": "story"
},
{
"L": "me",
"R": "maren"
},
{
"bg": "city"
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
"On the way home, they pass the back of the Measuring Hall. There's a skip in the alley, full to the top with broken brass. The lamps. The ones {N} smashed in spring. Nobody ever took them away."
],
[
"nar",
"Snow has settled in the bowls of them. A cat is asleep in one."
],
[
"hanne",
"I came here in May and counted them. Two hundred and twelve. I wanted to know how many we'd broken. I thought it would make me feel proud."
],
[
"me",
"Did it?"
],
[
"hanne",
"For a week. Then I started wondering what they were for. Really for. Not what the Hall said. I put it in the notebook under 'Questions'. It's a long page."
],
[
"nar",
"{N} picks a piece of brass out of the skip. It's still a little warm. After eight months in an alley in December. Still warm."
],
[
"think",
"There's still something in it. A tiny bit of somebody. Mrs Doyle, maybe. Or some kid with a sweet."
],
[
"nar",
"He puts it in his pocket. He doesn't know why. He just doesn't want to leave it in a skip."
],
[
"hanne",
"You're going to carry that around now, aren't you."
],
[
"me",
"Probably."
],
[
"hanne",
"Good. Somebody should. I'll write down that you did."
],
{
"set": {
"a6_brass": 1
}
},
[
"nar",
"That night, {N} sits at the kitchen table while Mom darns socks. He tells her about the grey mile. About Mosse listening to the stone. About the crack. About 'somebody's been filling it.'"
],
[
"nar",
"Mom's needle stops halfway through a sock."
],
[
"maren",
"Every Tuesday when I was a girl, we went to the Hall. All the kids on the Row. You put your hand on the big lamp by the door, and it went warm, and the clerk gave you a sweet. That's all. A sweet. I thought it was the nicest thing the Hall ever did."
],
[
"maren",
"Then they stopped the sweets, when I was ten. Said it was a waste. We kept going anyway. Every Tuesday. Your hand on the lamp. Nobody ever told us why. You just did it, like brushing your teeth."
],
[
"me",
"That was the lamps. Feeding the wall."
],
[
"maren",
"...I fed that wall for six years and I never knew. For a sweet."
],
[
"nar",
"She puts the sock down. She looks at her own hand, the one that makes little lamp sparks for Pia when Pia can't sleep."
],
{
"choice": [
{
"t": "\"They should have told you.\"",
"note": "You told Mom they should have told her. She said they should have asked.",
"steps": [
[
"me",
"They should have told you. Told everyone."
],
[
"maren",
"No. They should have ASKED. Telling's easy. Anyone can tell. I'd have said yes. Most people would. That's what makes me angry. They never even gave us the chance to be good."
]
],
"set": {
"a6_mom_ask": 1
}
},
{
"t": "\"Would you do it again? Knowing?\"",
"note": "You asked Mom if she'd feed the wall again, knowing. She said yes, every week, if somebody asked.",
"steps": [
[
"me",
"Would you do it again? Now you know?"
],
[
"nar",
"Mom thinks about it. Really thinks, the way she thinks about prices at the market."
],
[
"maren",
"Yes. Every week. If somebody asked me, and told me why, and said thank you. I'd queue round the block. And I'd bring Mrs Doyle from next door, because she'd never go on her own."
]
],
"set": {
"a6_mom_yes": 1
}
}
]
},
[
"nar",
"Upstairs, a floorboard creaks. Pia, listening on the stairs. She always listens on the stairs. Mom doesn't look up."
],
[
"maren",
"Bed, Pia."
],
[
"pia",
"...How did you know?"
],
[
"maren",
"I'm your mother. I know everything. Bed."
],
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
[
"nar",
"The tide is out. The sea wall stands up out of wet black rocks and weed like the side of a ship. Gulls stand along the top in a row, all facing the same way, like they're waiting for a bus."
],
[
"nar",
"Mosse is there already, with a flask. He pours tea for everyone into one tin cup, which they pass round. Nobody complains. It's too cold to complain."
],
[
"a2_mosse",
"I came up at four. Put my ear on it again. Same sound. Quieter, though. Like the lamp's getting tired of waiting for oil."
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
[
"nar",
"Mrs Fenn walks ahead with a candle, talking the whole way. She tells them which drawers have mice. Which drawers have something worse than mice. Which drawer has her lunch from twenty years ago, which she lost and was too embarrassed to ask anyone to help find."
],
[
"a1_clerk",
"Forty-four years I've worked at Window Three. You know how many people have asked to come down here? Three. Two were lost. One was looking for the toilet."
],
[
"me",
"Why did you stay so long? At the window?"
],
[
"a1_clerk",
"Somebody has to be nice to them, love. The kids. Sixteen, scared out of their wits, about to get a stamp that decides their whole life. Somebody has to give them a biscuit first. Nobody told me to. I just thought somebody should."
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
"bg": "pit"
},
{
"music": "story"
},
{
"L": "me",
"R": "isolde"
},
[
"nar",
"That evening, Isolde takes {N} to the old tannery pit where she first counted his casts. She doesn't want to fight. She sits on the edge of the pit with her feet hanging over and her stopwatch in her lap, not clicking it."
],
[
"isolde",
"My gran was Rank C. Wind. She could make a kite fly on a day with no breeze. That was it. That was her whole knack. She was so proud of it."
],
[
"isolde",
"Eighty years ago, after the big storm, they made the fraud law. Everyone frozen at sixteen. You can't grow, you can't change, you are what your paper says. For the safety of the city."
],
[
"isolde",
"She was seventeen. Her kites were getting better every year. Then they weren't allowed to. She'd be flying one on the beach, and it'd go higher than a C should, and she'd pull it down. Every time. For sixty years. Pulled it down."
],
[
"nar",
"Isolde clicks the stopwatch. Once. Just to hear it."
],
[
"isolde",
"Now I find out the reason they made that law is in a black book under the basement, written by a scared man after a storm. Same as last time. Same as every time."
],
{
"choice": [
{
"t": "\"Your gran would have liked you.\"",
"note": "You told Isolde her gran would have liked her. Isolde said her gran would have liked you more.",
"steps": [
[
"me",
"She'd have liked you. A lot."
],
[
"isolde",
"She'd have liked YOU. A boy who grew and didn't pull it down. She'd have flown a kite for you. A big one."
]
]
},
{
"t": "\"Then we stop it happening a third time.\"",
"note": "You told Isolde you'd stop it happening a third time. She made you shake on it.",
"steps": [
[
"me",
"Then this time we don't let a scared man decide. Not Senn. Not anyone. We stop it a third time."
],
[
"nar",
"Isolde looks at him for a long while. Then she holds out her hand. They shake. Her grip is like a door closing."
],
[
"isolde",
"I'm counting that. That's a promise now. I keep a list of promises, too. It's a short list. People don't make many."
]
],
"set": {
"a6_isolde_promise": 1
}
}
]
},
{
"bg": "room"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"When he gets home, Corin is sitting on the laundry step with his hat in his hands. He's never come to the house before. He looks uncomfortable, like a big dog in a small kitchen."
],
[
"corin",
"I read Varga's notes. The founding stone. Year One. I wanted to say something and I didn't know who to say it to."
],
[
"corin",
"When I lit the wall in October, I thought I was saving the city. Maybe I was. But I was also doing exactly what Senn wanted. Feeding it. Without asking anyone."
],
[
"me",
"You didn't know."
],
[
"corin",
"Nobody ever knows. That's how it works, isn't it? That's how it's always worked. Good people who didn't know."
],
[
"nar",
"Mom opens the door, looks at Corin on her step, and without a word hands him a mug of tea and a slice of bread and jam. Corin holds them both like he's been given a medal."
],
{
"bg": "archive"
},
{
"L": "me",
"R": "varga"
},
[
"nar",
"Late that night, {N} goes back to the archive with a sandwich for Varga, because Mrs Fenn told him Varga hadn't eaten since dawn. He finds her at a desk under a single candle with the Ledger open in front of her and four pages of notes in tiny, perfect writing."
],
[
"varga",
"Put it there. I'll eat it in a minute. I'll forget, actually. Stay and make me."
],
[
"nar",
"He sits. She reads him bits. Senn's first year. The list of names of the drowned. Two thousand of them, in neat columns, every one spelled carefully. Some have a little mark next to them. Varga doesn't know what the mark means."
],
[
"varga",
"He wrote them all down. Every single one. Then he built a whole city so nobody would ever have to read this page. That's the saddest thing I've ever held."
],
[
"me",
"Eat your sandwich."
],
[
"varga",
"...Yes. Fine. Yes."
],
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
"nar",
"{N} is halfway up Lamp Street in the rain when someone grabs his sleeve. Pia, in Mom's big coat, with a lantern."
],
[
"pia",
"I'm coming."
],
[
"me",
"You're not."
],
[
"pia",
"I'm not coming to fight. I'm coming to carry the lantern for Mosse. His hands shake on the stairs. I've seen."
],
[
"nar",
"{N} looks at her. Fourteen. Soaked. Absolutely certain. He's seen that face before. In a mirror, mostly."
],
[
"me",
"To the bottom of the tower stairs. Not one step higher."
],
[
"pia",
"Not one step. Promise."
],
[
"nar",
"She keeps the promise. She stands at the bottom of the tower stairs all night with the lantern held up so the Company can see their footing, and every time someone runs past, she shouts their name so they know she's there."
],
[
"nar",
"At dawn, when the water finally stops, Mosse comes down the tower stairs last. Slowly. One hand on the wall. He stops in front of Pia and her lantern, which has burned down to a stub."
],
[
"a2_mosse",
"You held it all night?"
],
[
"pia",
"You said your hands shake on the stairs."
],
[
"nar",
"Mosse looks at her for a long time. Then he takes the lantern from her, very gently, and blows it out, and gives it back."
],
[
"a2_mosse",
"Keep that. A lamplighter's first lamp. You'll want it later. Trust me."
],
[
"nar",
"Pia carries the stub home in both hands like it's an egg. She puts it on the shelf above her bed, between her shell from the beach and the button Wex gave her. It stays there for years. Nobody is allowed to dust it."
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
{
"bg": "room"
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
"The next day, {N} visits Mosse at home. Two rooms above a chandler's shop, full of lamps he's mended for other people. Lamps on the shelves. Lamps on the bed. A lamp in the sink. Every one has a paper label tied on with string. 'Mrs Abbot. Wick loose.' 'The Doyle twins. Glass cracked (football).'"
],
[
"nar",
"Mosse is sitting in the middle of them with a screwdriver, very still."
],
[
"a2_mosse",
"I fixed all these before the breach. Now I can't test them. You touch a lamp, it lights, you know it works. That's how I always did it. I touched them. Now I touch them and nothing happens, and I don't know if it's the lamp or me."
],
[
"me",
"I'll test them."
],
[
"nar",
"So {N} goes round the room. One spark per lamp. Small. Mosse reads the labels out as each one lights. Mrs Abbot's. Works. The Doyle twins'. Works, but the glass is still cracked. Old Peter from the bakery. Works. A lamp with no label at all, very old, very small."
],
[
"a2_mosse",
"That one's mine. My first one. From when I was eight. I've never let anyone else light it."
],
[
"nar",
"{N} stops with his hand over it."
],
{
"choice": [
{
"t": "Light it anyway.",
"note": "You lit Mosse's first lamp for him. He watched it like a kid.",
"steps": [
[
"nar",
"{N} lights it. Very gently. The smallest spark he's ever made."
],
[
"a2_mosse",
"...Huh. It looks different when somebody else does it. Nicer, maybe. I always had to look at my own hand doing it. Now I just get to look at the lamp."
]
]
},
{
"t": "Leave it for him.",
"note": "You left Mosse's first lamp unlit. He said he'd light it himself one day, somehow.",
"steps": [
[
"nar",
"{N} takes his hand away and puts the little lamp back on the shelf, unlit."
],
[
"a2_mosse",
"Good lad. I'll light that one myself. Somehow. One day. Give an old man something to aim at."
]
]
}
]
},
{
"bg": "city"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"On the way back from Mosse's, {N} cuts through Low Ward, where the flood went worst. Every house has its furniture out on the street, drying. Chairs. Mattresses. A piano with weed in it."
],
[
"nar",
"Councillor Grell is there, in his good coat, with his sleeves rolled up, carrying a wet mattress with an old woman. He sees {N} and doesn't put it down."
],
[
"a6_grell",
"Mr Vey. Grab the other end of the next one, would you? Mrs Abbot's. She's eighty-one. She's been sleeping in a chair."
],
[
"nar",
"They carry mattresses for an hour. Grell doesn't make a speech. He doesn't mention the council. He just carries, and says thank you to everyone, and knows every single person's name."
],
[
"a6_grell",
"I grew up on this street. My mother drowned on this street. Not this flood. One before it, when I was nine. The wall cracked then, too. Nobody told us why."
],
[
"a6_grell",
"So when I say I want the lamps back, Mr Vey, I want you to know where I'm standing when I say it. I'm standing here. In the wet."
],
[
"think",
"He's not a bad man. That's going to make this so much harder."
],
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
"bg": "office"
},
{
"L": "me",
"R": "calloway"
},
[
"nar",
"Calloway finds {N} on the Court steps afterward. She's wearing her mended cardigan and holding a stack of papers against her chest like a shield."
],
[
"calloway",
"He's not wrong, you know. Grell. That's what makes it hard. He's a good man with a bad idea that works."
],
[
"calloway",
"The worst ideas always work, Mr Vey. For a while. That's how they get in."
],
[
"me",
"What do I do?"
],
[
"calloway",
"Find a better idea that also works. In three weeks. Before a city full of wet people votes for the one that's already been tested for two hundred years."
],
[
"calloway",
"I'd like it noted that I don't envy you at all."
],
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
{
"bg": "room"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"The night before, {N} can't sleep. He goes down to the yard for air and finds Pia already there, in her coat over her nightie, with two sparks floating over her palms."
],
[
"nar",
"She's trying to make them go round each other. Like moons. One keeps wandering off, like a dog that's seen a cat."
],
[
"pia",
"Don't watch. I'm bad when people watch."
],
[
"me",
"Everyone's bad when people watch. That's the trick. You get good at being watched."
],
[
"pia",
"...Show me."
],
[
"nar",
"{N} sits on the edge of the tub. He lets one spark out. Just one. He doesn't hold it hard. He holds it the way you hold a bird you've found in the garden. Loose. Like you trust it."
],
[
"me",
"You're squeezing. I can see it in your shoulders. Wex taught you to squeeze. Wex's fires go where he throws them. Ours are different. Ours like to be asked."
],
[
"pia",
"Asked?"
],
[
"me",
"Try."
],
[
"nar",
"Pia breathes out. Her shoulders drop. And the wandering spark comes back, all on its own, and slots into orbit round the other one. Round and round. Two little moons over a laundry yard at midnight."
],
[
"nar",
"Pia doesn't say anything. She just looks at them, and her face is the face {N} remembers from the sewer. The first time it went right."
],
[
"pia",
"Don't tell Mom I was out here."
],
[
"me",
"She knows. She's watching from the kitchen window right now."
],
[
"nar",
"Pia turns. The kitchen curtain swishes shut. Too late."
],
[
"nar",
"Pim Larch's courier barge is flat, ugly, and fast. Pim steers it with one foot and eats an apple with both hands."
],
[
"nar",
"Pim has painted a new name on the side since spring. It used to say LARCH DELIVERIES. Now it says LARCH DELIVERIES (AND HEROES, SOMETIMES). The second part is in a different colour and much smaller."
],
[
"a3_pim",
"Business has been good since you lot. Everyone wants their parcels brought by the barge that carried the Breakwater Company. I've put my prices up twice. Nobody's noticed."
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
"Past the harbour wall, the sea goes grey and wide. Pim stops eating her apple. She stares at the water ahead like it owes her money."
],
[
"a3_pim",
"My uncle Fenwick went past the wall once. When I was little. Said he wanted to see what was out here. Came back two days later with his hair gone white and never talked about it."
],
[
"me",
"What happened to him?"
],
[
"a3_pim",
"Opened a sweet shop. Very happy. Never went near the sea again. Wouldn't even have a picture of a boat in the house."
],
[
"a3_pim",
"I always thought he was being dramatic. I'm starting to think he wasn't."
],
[
"pia",
"What kind of sweets?"
],
[
"a3_pim",
"Toffee, mostly. Very good toffee. He said the sea had been loud enough for one life and he wanted something quiet and sticky."
],
[
"nar",
"Pia nods like this is a sensible answer. Somehow, out here, it is."
],
[
"nar",
"Hanne writes 'toffee' in the margin of her map, next to the harbour wall. {N} asks why. She says every map needs one thing on it that only makes sense to the person who drew it. Otherwise it's just a map."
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
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo kneels at the edge of the barge and puts his hand flat on the water. He does this with puddles sometimes, and moss, and old walls. Listening, the way Mosse listens to stone."
],
[
"teo",
"There's moss down there. On the roofs. It's old. It remembers people walking on it. Kids. Carts. A dog."
],
[
"teo",
"It remembers the night it stopped. Everybody running the same way. Then water. Then nothing, for a very long time."
],
[
"nar",
"Nobody says anything. Pia moves closer to {N}. Not scared. Just closer."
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
"L": "me",
"R": "corin"
},
[
"nar",
"Corin crouches down next to Pia. He's grey with tiredness. His hands are shaking worse than ever. But he looks at her like she's a soldier who just held a line."
],
[
"corin",
"Two sparks. Still. Through all that. I've seen grown Company men drop their swords for less."
],
[
"pia",
"Is that good?"
],
[
"corin",
"That's very good. Don't tell your brother I said it. He'll make you go home."
],
[
"me",
"I'm right here."
],
[
"corin",
"I know. I said it anyway."
],
{
"bg": "docks"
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
"On the way back, Pia sits at the front of the half-sunk barge, wrapped in Corin's coat, with her knees up to her chin. She hasn't stopped shaking. She also hasn't stopped grinning."
],
[
"pia",
"My hands are still buzzing. Is that normal? After?"
],
[
"me",
"Yeah. Every time. It goes away. Then you miss it."
],
[
"pia",
"...Were you scared? The first time? In the sewer?"
],
{
"choice": [
{
"t": "\"Terrified. Every night.\"",
"note": "You told Pia you were terrified every night in the sewers. She said that makes her feel better.",
"steps": [
[
"me",
"Terrified. Every night. For months. I used to be sick in a bucket before I went down. Bran pretended not to notice."
],
[
"pia",
"...That makes me feel better. Is that mean?"
],
[
"me",
"No. That's what it's for."
]
]
},
{
"t": "\"Not as scared as I am now.\"",
"note": "You told Pia you were less scared in the sewers than you were watching her. She went quiet.",
"steps": [
[
"me",
"Not as scared as I was just now. Watching you."
],
[
"nar",
"Pia goes quiet. She looks at her hands. Then at him. Then she leans over and bumps her head into his shoulder, hard, like a goat."
],
[
"pia",
"Sorry."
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
"Hanne is at the back with her notebook on her knee, drawing the town under the water from memory. Roofs. The bell tower. The bridge. The light in the middle."
],
[
"hanne",
"I'm going to put it on the map. Saltmere. It's been missing from every map for two hundred years. Somebody took it off. I'm putting it back."
],
[
"a3_pim",
"They'll say there's nothing out there."
],
[
"hanne",
"Then they can come and look at my map and tell me I drew nothing. I drew a bell tower. You can't draw a bell tower out of nothing."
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
"t": "\"Never again. She's fourteen.\"",
"set": {
"a6_pia_no": 1
},
"note": "You said never again. Pia didn't talk to you for two days.",
"steps": [
[
"me",
"Never again. She's fourteen."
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
"Hanne stops at every corner to draw. A pump with a lion's head. A shop sign: NEEDLES & THREAD. A school with the door off its hinges, and inside, rows of little stone benches, and slates still on the desks."
],
[
"nar",
"One slate still has writing on it, scratched in, not chalk. A kid's handwriting. 'Today we learned the tide comes in twice a day. The lamp keeps it on the right side of the wall. Everyone helps.'"
],
[
"hanne",
"They taught it in school. Everyone helps. Every kid knew."
],
[
"corin",
"And then they forgot."
],
[
"hanne",
"No. Then they stopped teaching it. That's different. Forgetting is an accident."
],
[
"nar",
"{N} walks into the yard. He doesn't decide to. His feet just go. The gate is still on its hinges, rusted solid, half open. The washing posts lean. The stone tub is full of sand and small crabs."
],
[
"nar",
"On the wall by the back door, scratched deep into the stone, there are lines. Little marks at different heights, with letters next to them. The kind of marks parents make to show how tall a kid is getting."
],
[
"nar",
"The letters are worn. {N} rubs the sand off with his thumb. 'H. Age 4.' 'H. Age 6.' 'H. Age 9.' 'H. Age 12.' Then nothing. No more marks after twelve."
],
[
"nar",
"And above the door, on a little stone plaque, green with weed but still readable: VEY. LAUNDRESS."
],
[
"think",
"Vey."
],
[
"think",
"This is our yard. Our tub. Our name. Two hundred years ago."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"...{N}. Are you all right?"
],
[
"me",
"There was a kid here. H. Twelve. The marks stop at twelve."
],
[
"nar",
"Hanne doesn't say anything. She writes it down. 'H. Vey. 12.' Then she closes her notebook, which she never does in the middle of something, and puts her hand on {N}'s arm."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo goes and stands in front of the tub. He looks at it for a long time. Then he takes off his scarf and lays it on the edge of the tub, very carefully, folded, like you'd leave flowers."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"My family's from Low Ward. Grell's ward. I always thought we'd lived there forever."
],
[
"corin",
"Now I keep looking at the doors. Wondering which one was ours. Before."
],
[
"nar",
"Nobody has an answer. They stand in the drowned yard for a while, with the sea far off and quiet, and the crabs ticking in the tub."
],
[
"nar",
"Hanne takes the pencil out from behind her ear and, under 'H. Age 12', in small neat letters, adds a new mark. Not for H. For them. 'Came back to look. January. Four of us.' Then she puts the pencil away."
],
[
"hanne",
"So she knows somebody came. Eventually."
],
[
"nar",
"{N} reaches into his pocket. The piece of warm brass from the skip is still there. He doesn't remember deciding to bring it. He puts it on the edge of the tub, next to Teo's scarf. It glows, very faintly, in the grey light. Then they go on up the street."
],
{
"set": {
"a6_vey_yard": 1
}
},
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
"a6_senn",
"Vey. You're a Vey. I saw you in the yard. You stood exactly where she used to stand."
],
[
"me",
"...Who?"
],
[
"a6_senn",
"Hetty Vey. Twelve years old. Her mother did my shirts. Hetty brought them back every Friday, folded so sharp you could cut bread with them. She charged me double because she said I was rude. I was."
],
[
"a6_senn",
"The night of the storm, she ran up the hill with everyone else. Then she ran back. For her mother's lamp. A silly little thing, brass, with a dent. She said her mother couldn't sleep without it lit."
],
[
"nar",
"Senn stops. His light goes thin and grey for a moment, like a cloud passing."
],
[
"a6_senn",
"I was on the hill. I watched her run back. I could have shouted. I didn't. I was busy counting. I was always busy counting."
],
{
"choice": [
{
"t": "\"That's why you made the law.\"",
"note": "You told Senn that's why he made the law. He said: no. That's why he couldn't stop.",
"steps": [
[
"me",
"That's why you made the law. So no one would have to choose. So no kid would run back."
],
[
"a6_senn",
"No. I made the law because I was frightened. I KEPT the law because of her. Every time I wanted to stop it, I saw her running down that hill. A hundred and sixty years. Some cages you build for other people. Some you build for yourself, and then you just put everyone else in with you."
]
]
},
{
"t": "\"She was a Vey. Like me.\"",
"note": "You told Senn that Hetty was family. He said: then you owe me nothing, and I owe you a shirt.",
"steps": [
[
"me",
"She was family. Mine. A long way back."
],
[
"a6_senn",
"Then you owe me nothing, Vey. And I owe your family one shirt, done properly, at double the price. I never paid for the last one."
],
[
"nar",
"It's almost a joke. Senn's light flickers, which might be a laugh. {N} isn't sure if he's allowed to laugh back. He does, a little. So does Senn."
]
],
"set": {
"a6_hester": 1
}
}
]
},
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
[
"nar",
"Everyone turns. Through the Hall doors, far off across the sand, there's a white line. Moving. Getting wider. The sea has finished waiting."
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
"nar",
"When the last wave breaks, the water is already at their ankles inside the Hall. Cold, and getting colder. Teo is holding a door shut with his back. The door is not happy about it."
],
[
"teo",
"I can do this for maybe ten more minutes. Then I'm going to need someone to tell me I did a good job."
],
[
"hanne",
"You're doing a good job."
],
[
"teo",
"Not yet. In ten minutes. Save it."
],
[
"corin",
"I'll tell you now. In advance. You did a good job, Teo."
],
[
"teo",
"...That's cheating. But thank you."
],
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
],
"else": [
[
"nar",
"{N} sits in the bottom of the barge, soaked to the neck, and thinks of Pia at the window. He waves at the shore, a mile away. He knows she can't see it. He does it anyway."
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
"Corin collapses into the bottom of the barge with his arms over his face. For a while nobody talks. They just breathe. Hanne's notebook is soaked through. She holds it open on her knees anyway, peeling the pages apart one at a time so they don't stick."
],
[
"hanne",
"I lost the bell tower. The drawing. The water got it."
],
[
"teo",
"You can draw it again."
],
[
"hanne",
"Not the same. I drew that one while I was looking at it. Now I'll be drawing it from memory. Memory lies. Memory makes things nicer than they were."
],
[
"nar",
"{N} takes the notebook from her and flips to the back, where the pages are still dry. He hands her the pencil."
],
[
"me",
"Then draw it now. Fast. Before your memory starts lying."
],
[
"nar",
"Hanne looks at him. Then she draws. Quick, rough lines. A bell tower. A school with no door. A yard with a tub. And a lamp, in the middle, with a little old man beside it, holding a pen."
],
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
"The next morning, {N} stands in Calloway's office with sand still in his boots and tells her about Saltmere. Lamp Zero. Senn. Spring. And the line of lights at the edge of the sea."
],
[
"nar",
"Calloway listens to all of it. She doesn't write anything down, which is how {N} knows it's serious. Then she takes her glasses off and cleans them on her cardigan for a long time."
],
[
"calloway",
"So. To summarise. A drowned town. A ghost Registrar. A hungry lamp that'll eat our wall by spring. A council vote in three weeks. And somebody else's wall on the horizon, which nobody has ever seen, because everyone has always agreed there's nothing out there."
],
[
"me",
"Yes."
],
[
"calloway",
"I'd like it noted that this is the worst Tuesday I've ever had, and I once had a Tuesday where the Hall floor fell in."
],
{
"choice": [
{
"t": "\"What do we tell the city?\"",
"note": "You asked Calloway what to tell the city. She said: everything, and then ask.",
"steps": [
[
"me",
"What do we tell the city?"
],
[
"calloway",
"Everything. Then we ask. Then we see what kind of city we are. I've worked here thirty years. I genuinely don't know the answer. That's the most frightening thing I've ever said out loud."
]
],
"set": {
"a6_cal_ask": 1
}
},
{
"t": "\"What about the other wall?\"",
"note": "You asked Calloway about the wall on the horizon. She said: one thing at a time, and then she looked out of the window for a very long time.",
"steps": [
[
"me",
"What about the other wall? The lights?"
],
[
"calloway",
"One thing at a time, Mr Vey. One drowned town at a time."
],
[
"nar",
"But when he goes, she doesn't sit back down. She stands at her little window, which faces the sea, and looks out at the horizon for a very long time."
]
],
"set": {
"a6_cal_wall": 1
}
}
]
},
{
"bg": "hall"
},
{
"L": "me",
"R": "quill"
},
[
"nar",
"On the way out, {N} passes the Measuring Hall. The doors are open. Quill is inside, alone, sitting at the old table where the brass plate used to be. It's empty now. He comes every Tuesday anyway, Mrs Fenn says. Out of habit. He sits there for an hour and then goes home."
],
[
"nar",
"{N} stops in the doorway. Quill looks up."
],
[
"quill",
"Mr Vey."
],
[
"me",
"Proctor."
],
[
"quill",
"...I heard about the founding stone. 'Nobody will feel it.' I said something like that to every child I ever Measured. 'It won't hurt.' It didn't. That was never the part that hurt."
],
[
"nar",
"He looks down at the empty table. His pen is lying on it, capped."
],
[
"quill",
"If there's ever a way to do this properly, Mr Vey, I'd like to help. I'm very good with queues. It's the one thing I was ever good at."
],
[
"think",
"Remember that. He's offering. Nobody's ever offered before."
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
"That night, after Calloway, after the Hall, after a bath so hot it turns him pink, {N} sits on the end of Mom's bed. She's reading. Or holding a book open, which isn't the same."
],
[
"me",
"There was a Vey yard. In Saltmere. Same tub. Same posts. A sign over the door. 'Vey. Laundress.'"
],
[
"nar",
"Mom puts the book down very slowly."
],
[
"me",
"There was a girl. Hetty. She ran back for her mom's lamp. She was twelve."
],
[
"nar",
"Mom doesn't say anything for a long time. Then she reaches over to the little brass lamp on her bedside table. The one with the dent. The one she's had since before {N} was born. The one Gran had before that. The one nobody has ever, ever been allowed to move."
],
[
"maren",
"Gran said it came from 'the old house'. I always thought she meant the one on Wick Street. It's got a dent in the side. She said somebody dropped it running."
],
[
"nar",
"They both look at the lamp. It's just a lamp. Brass. A bit ugly, honestly. Lit, the way it's been lit every night of {N}'s life."
],
[
"maren",
"...I'm going to keep it lit. Just in case anyone's still waiting for it."
],
[
"me",
"Yeah."
],
[
"nar",
"She takes his hand. They sit there until the oil runs low, and then Mom gets up and fills it, the way she always does, and goes back to bed, and doesn't sleep, and neither does he."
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
