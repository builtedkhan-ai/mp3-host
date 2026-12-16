
/* MEASURED — part a4: Act V, chapters 25-28. Generated from a4.py. */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a4",
"cast": {
"a4_ashe": {
"name": "Professor Linnet Ashe",
"title": "The Collegium · Readings",
"look": {
"hair": "#c8c0b0",
"hairStyle": "bun",
"skin": "#ecd2b8",
"top": "#3a3550",
"top2": "#d8cfa0",
"pants": "#24222e",
"eye": "#5a6a7a",
"female": true,
"weapon": "none",
"weaponCol": "#fff2c0"
}
},
"a4_haig": {
"name": "Fellow Corvin Haig",
"title": "The Collegium · Measured 212 times",
"look": {
"hair": "#d8d8d8",
"hairStyle": "long",
"skin": "#dcd6d0",
"top": "#5a5a6a",
"top2": "#b0b0c0",
"pants": "#2e2e38",
"eye": "#f0f4ff",
"glowEyes": true,
"weapon": "none",
"weaponCol": "#ffe9a8"
}
},
"a4_tuck": {
"name": "Tuck Marley",
"title": "Collegium porter · Papers: E",
"look": {
"hair": "#5a4030",
"hairStyle": "short",
"skin": "#b88866",
"top": "#4a3a2a",
"top2": "#c8b080",
"pants": "#2a2420",
"eye": "#3a2a20",
"beard": true
}
}
},
"bosses": {
"a4_nest": {
"name": "The Unsigned Nest",
"title": "Culvert Five",
"draw": "spider",
"hp": 7600,
"dmg": 58,
"spd": 120,
"r": 34,
"s": 2.4,
"col": "#3a3040",
"bul": "#d8a0ff",
"pat": [
"lunge",
"summon:spider",
"fan",
"lunge",
"ring",
"summon:spider"
]
},
"a4_lamp": {
"name": "The Reading Lamp",
"title": "It measures. It keeps a little.",
"draw": "golem",
"hp": 8400,
"dmg": 60,
"spd": 55,
"r": 40,
"s": 2.6,
"col": "#8a7a40",
"bul": "#fff0a0",
"pat": [
"beam",
"spiral",
"ring",
"beam",
"rain",
"summon:wraith"
]
},
"a4_haig_b": {
"name": "Fellow Corvin Haig",
"title": "Measured 212 times",
"draw": "person",
"cast": "a4_haig",
"hp": 8000,
"dmg": 62,
"spd": 105,
"r": 20,
"s": 1.2,
"col": "#5a5a6a",
"bul": "#ffe9a8",
"pat": [
"teleport",
"fan",
"spiral",
"teleport",
"beam",
"rain"
]
},
"a4_last": {
"name": "What the Lamp Kept",
"title": "Two hundred years of readings",
"draw": "drake",
"hp": 9800,
"dmg": 66,
"spd": 110,
"r": 40,
"s": 2.8,
"col": "#c8b060",
"bul": "#fff4c0",
"pat": [
"rain",
"beam",
"slam",
"spiral",
"summon:wraith",
"ring"
]
}
},
"chapters": [
{
"id": "c25",
"act": 5,
"title": "Spring Measuring",
"req": 40,
"blurb": "First Tuesday after the thaw. Measuring Day. Wex is fourth in line, and the lamp in the Hall has started to hum.",
"steps": [
{
"title": "Spring"
},
{
"bg": "hall"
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
"Measuring Day. First Tuesday after the thaw. A queue down the Hall steps, and every mom in the city pretending she isn't in it."
],
[
"nar",
"Wex is fourth in line. He combed his hair with water. It dried in the shape of the comb."
],
[
"wex",
"I have a plan."
],
[
"me",
"For being measured?"
],
[
"wex",
"For after. Whatever they write, I say \"as expected\" and walk out slowly. People respect a slow walk."
],
[
"nar",
"Proctor Quill stands at the brass lamp at the top of the steps. Same lamp as two years ago. He got his glasses fixed. He looks at {N} over them, then very carefully doesn't."
],
{
"L": "me",
"R": "quill"
},
[
"quill",
"Mr Vey. You're not in the queue."
],
[
"me",
"I came with a friend."
],
[
"quill",
"Good. Stand at the back. The lamp has been..."
],
[
"nar",
"He stops. He takes off his glasses, cleans them, and puts them back on. That's what Quill does instead of saying a word he doesn't like."
],
[
"quill",
"...lively. Since the basin. Kids reading two ranks higher than they should. It hums when nobody's touching it. I've written to the Registry four times. They say lamps don't hum."
],
[
"think",
"It's humming right now. Very quietly. Like a wasp that changed its mind."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex steps up and puts his hand on the brass. The lamp gets brighter. And brighter. Way past where it should stop."
],
[
"nar",
"Under the floor, something answers."
],
{
"music": "battle"
},
{
"battle": {
"id": "c25b1",
"name": "The Measurement Hall",
"area": "hall",
"tier": 14,
"mission": "protect",
"protect": "quill",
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
],
[
[
"spider",
12
],
[
"wraith",
8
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
"tip": "The floor cracked open! Keep Quill alive. He won't leave his lamp."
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
"The crack in the floor is a hand wide. It runs from the lamp to the door."
],
[
"nar",
"It's not deep. That's what's wrong with it. {N} has seen plenty of cracks. This one goes down a yard and just stops. Like someone started drawing it and gave up."
],
[
"quill",
"I didn't leave the lamp."
],
[
"me",
"I saw."
],
[
"quill",
"Thirty-one years. I've never left the lamp. I'd like someone to write that down somewhere."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex is still holding his card. The ink is wet. He hasn't looked. He holds it at arm's length, like a letter from a judge."
],
[
"wex",
"Read it."
],
[
"me",
"\"D. Fire-starter. Long-lasting.\""
],
[
"wex",
"Long-lasting."
],
[
"me",
"It means it doesn't run out fast."
],
[
"wex",
"I know what it means."
],
[
"nar",
"He walks out slowly. He makes it to the bottom step before he starts running."
],
{
"bg": "hall"
},
{
"L": "me",
"R": "a4_ashe"
},
[
"nar",
"A woman sits in the empty seats where parents wait. Grey bun. A college robe with ink on the cuffs. A thick notebook with a ribbon in it, on her knee. {N} has seen that notebook before, up in a gallery. She's been writing the whole time."
],
[
"a4_ashe",
"Linnet Ashe. Professor at the Collegium. I study Measuring. We never met when you were on the hill, but I watched your First Sitting. And now you're the dart boy from the basin."
],
[
"me",
"I'm the dart boy from Lantern Row."
],
[
"a4_ashe",
"Good. Accurate. I like accurate."
],
[
"a4_ashe",
"The lamps are reading high all over the city. Since the basin, one kid in nine reads higher than their rank. Your sister too, I'm told."
],
[
"think",
"She says \"I'm told\" the way Varga says \"I watched\"."
],
[
"a4_ashe",
"The Collegium wants to understand it. We're offering places. Room, books, and money for the family. Your sister's name is on my list."
],
[
"me",
"She's fourteen."
],
[
"a4_ashe",
"Then she'll have lots of time to study."
],
[
"nar",
"She tears out a page and hands it over. An address up on the Collegium hill. A time. Thursday."
],
{
"music": "tense"
},
{
"bg": "sewer"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"That night Odile sends them under the Hall. That crack has to come out somewhere, and in this city, everything comes out in the sewers."
],
[
"bran",
"Thursday."
],
[
"me",
"You heard."
],
[
"bran",
"Wex told everyone. Wex is long-lasting now. He tells things in a long-lasting way."
],
{
"music": "battle"
},
{
"battle": {
"id": "c25b2",
"name": "Under the Hall",
"area": "sewer",
"tier": 14,
"mission": "clear",
"ally": "bran",
"waves": [
[
[
"slime",
16
],
[
"spider",
10
]
],
[
[
"wraith",
12
],
[
"bat",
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
10
]
],
[
[
"ogre",
2,
"elite"
],
[
"wraith",
10
]
]
],
"tip": "Follow the crack down into the sewers. Bran covers the left side."
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"The crack comes out in the sewer roof and runs uphill, east, toward the Collegium. Every few steps there's a hand-sized scorch mark on the brick."
],
[
"bran",
"Something's pulling."
],
[
"me",
"Pulling what?"
],
[
"nar",
"Bran puts his palm on the brick under the crack. Grey spreads up to his wrist without him trying. He pulls his hand back and stares at it."
],
[
"bran",
"That."
],
{
"gain": {
"gold": 300,
"xp": 900
}
},
[
"log",
"Wex: D. Fire-starter. Long-lasting. Ran down the steps. The Hall lamp hums. The crack under it runs uphill to the Collegium."
],
[
"log",
"Professor Ashe wants Pia. Thursday. Bran's hand went grey by itself."
]
]
},
{
"id": "c26",
"act": 5,
"title": "Thursday",
"req": 42,
"blurb": "A folded note under the salt. Room, books, money, and a ladder on wheels.",
"steps": [
{
"title": "Thursday"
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
"The note sits on the kitchen table under the salt for three days. Nobody moves the note. Everybody moves the salt."
],
[
"maren",
"Room and books. And money."
],
[
"me",
"Yes."
],
[
"maren",
"Do you know how much money?"
],
[
"me",
"No."
],
[
"maren",
"Me neither. That's what worries me. When it's a good number, they always tell you."
],
{
"L": "me",
"R": "pia"
},
[
"pia",
"I want to see it."
],
[
"me",
"The Collegium?"
],
[
"pia",
"The books. They have a whole room just for books. You said it has nine ladders on wheels. Nine."
],
[
"think",
"She's fourteen. She has two sparks. And someone offered her a ladder on wheels."
],
{
"choice": [
{
"t": "\"We all go together. And we all leave together.\"",
"set": {
"a4_together": 1
},
"note": "Mom and Pia come with you. Nobody goes up the hill alone.",
"steps": [
[
"maren",
"All three. I'll wear my good coat."
],
[
"pia",
"You don't have a good coat."
],
[
"maren",
"I have a coat. I'll be good in it."
]
]
},
{
"t": "\"I'll go first, alone. If it's legit, you come next week.\"",
"set": {
"a4_alone": 1
},
"note": "You go up the hill alone. Pia isn't happy about it.",
"steps": [
[
"pia",
"That's what you always do."
],
[
"me",
"What?"
],
[
"pia",
"Go first so nobody else has to. It's super annoying. Bring me back something with a ladder in it."
]
]
},
{
"t": "\"Ask Varga what the Collegium keeps downstairs.\"",
"set": {
"a4_varga": 1
},
"note": "Varga will dig. She doesn't like professors.",
"steps": [
[
"maren",
"You think there's something downstairs."
],
[
"me",
"I think every building on a hill has a downstairs."
],
[
"maren",
"Smartest thing you've said since you were nine."
]
]
}
]
},
{
"bg": "office"
},
{
"music": "story"
},
{
"L": "me",
"R": "varga"
},
{
"if": "a4_varga",
"then": [
[
"varga",
"I asked. Politely, which hurt. The Collegium has studied Measuring for forty years. Eleven researchers. Every one of them grew stronger."
],
[
"varga",
"Not one has left that hill in nine years. Not to visit family. Not even to die. Officially they're \"living on site\"."
],
[
"me",
"Maybe they like it there."
],
[
"varga",
"Maybe. Nobody likes anything for nine years. I've been married."
]
],
"else": [
[
"varga",
"You went up that hill without asking me. Everyone does. Then they come ask me after."
],
[
"varga",
"Eleven researchers. All grew stronger. None has left in nine years. Took me an hour to find out. You could've had it for free."
]
]
},
{
"bg": "city"
},
{
"L": "me",
"R": "a4_ashe"
},
[
"nar",
"Four hundred and twelve steps, ivy, and very clean windows. {N} still knows which two steps are broken. Last time he climbed them, he had a white stitch on his cuff. Professor Ashe meets them at the gate herself. Either that's polite, or she wants to be the first thing anyone sees."
],
[
"a4_ashe",
"The library is at the top of the west tower. The Measuring room is on the first floor. The researchers are downstairs. They don't like visitors before noon."
],
[
"me",
"Can we see them?"
],
[
"a4_ashe",
"After noon."
],
[
"nar",
"It's a quarter to twelve. Something in the ceiling hums the same note as the Hall lamp. Then louder. Then the windows explode."
],
{
"music": "battle"
},
{
"battle": {
"id": "c26b1",
"name": "Collegium Hill",
"area": "court",
"tier": 15,
"mission": "hold",
"time": 60,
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
"mage",
6
],
[
"wraith",
10
]
],
[
[
"drake",
2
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
10
]
]
],
"tip": "Monsters are crawling up through the lawn! Hold the gate until the students get away."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a4_tuck"
},
[
"nar",
"Afterwards, a porter in a brown coat finds {N} by the broken gate, picking glass out of the ivy. His papers poke out of his top pocket. You can see the big E through the cloth."
],
[
"a4_tuck",
"Tuck. Porter. I carry their breakfast downstairs. Twelve trays. Eleven researchers, and the lamp."
],
[
"me",
"The lamp eats breakfast?"
],
[
"a4_tuck",
"The lamp gets an empty tray. Professor's orders. I asked once. She said it's an old joke and nobody ever stopped doing it."
],
[
"a4_tuck",
"The researchers used to chat, when I started. Now they mostly just stare at the tray. They all get Measured every Monday. Some of them for forty years."
],
[
"think",
"Every Monday. I got Measured once and it felt like it took something from me. What do forty years of Mondays take?"
],
[
"a4_tuck",
"There's a way down that isn't the stairs. Sewer Five comes up under the kitchens. Nobody ever cleared it. The form never got signed."
],
{
"gain": {
"gold": 320,
"xp": 960
}
},
[
"log",
"Collegium. Eleven researchers, Measured every Monday. Nobody has left in nine years. An empty tray goes down for the lamp."
],
[
"log",
"Tuck the porter, rank E. Sewer Five comes up under the kitchens. The form was never signed. I remember that form. And the white X."
]
]
},
{
"id": "c27",
"act": 5,
"title": "Culvert Five",
"req": 44,
"blurb": "The form never got signed. The nest has had two years to grow. Something under the Collegium is warm.",
"steps": [
{
"title": "Culvert Five"
},
{
"bg": "sewer"
},
{
"music": "tense"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"Culvert Five. The white X is still on the wall, faded now. Two years ago, past it, something started a spider nest nobody would clear, because it was under the Collegium and the Collegium never signed the form."
],
[
"nar",
"Nobody's signed it since. The nest has had two years."
],
[
"bran",
"Big."
],
[
"me",
"How big?"
],
[
"bran",
"Unsigned."
],
{
"music": "battle"
},
{
"battle": {
"id": "c27b1",
"name": "Culvert Five",
"area": "sewer",
"tier": 15,
"mission": "clear",
"ally": "bran",
"waves": [
[
[
"spider",
18
],
[
"bat",
10
]
],
[
[
"spider",
16
],
[
"slime",
12
]
],
[
[
"spider",
14,
"elite"
],
[
"wraith",
8
]
]
],
"tip": "Two years of nobody signing a form. Clear the way up!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c27b2",
"name": "The Nest",
"area": "sewer",
"tier": 15,
"mission": "boss",
"ally": "bran",
"waves": [
[
[
"spider",
12
]
]
],
"boss": "a4_nest",
"tip": "Boss! The form never got signed. You're signing it now."
}
},
{
"music": "tense"
},
{
"bg": "archive"
},
{
"L": "me",
"R": "a4_haig"
},
[
"nar",
"The kitchens. A long, cold hallway. Eleven doors, and a twelfth at the end with brass on it."
],
[
"nar",
"A man sits outside the twelfth door on a stool. White hair to his shoulders, though he can't be fifty. His eyes are the colour of the Hall lamp."
],
[
"a4_haig",
"You're the dart boy."
],
[
"me",
"Everyone keeps saying that."
],
[
"a4_haig",
"Corvin Haig. I was a fire-starter. Rank B when I came up the hill, age twenty-three. I could light up a whole street."
],
[
"nar",
"He holds out his palm. A light comes off it. Tiny, steady, like a candle in another room."
],
[
"a4_haig",
"Two hundred and twelve Measurings. Every Monday. Each one takes a little. Just a sliver. You don't notice a sliver."
],
[
"a4_haig",
"The lamp in there keeps it. All of it. Forty years of us. And I think two hundred years before that, from everyone who ever touched any lamp in this city."
],
[
"think",
"Measured once, at sixteen. I always thought the cruel part was the word they wrote. I didn't know the lamp was hungry."
],
{
"choice": [
{
"t": "\"Help me break it.\"",
"set": {
"a4_haig_help": 1
},
"note": "Haig is with you, for as long as he lasts.",
"steps": [
[
"a4_haig",
"I've sat outside this door for nine years trying to decide if I wanted to."
],
[
"a4_haig",
"Yes. I'd like that a lot. Go slow. I'm not quick anymore."
]
]
},
{
"t": "\"Why haven't you left?\"",
"set": {
"a4_haig_why": 1
},
"note": "Haig told you the truth. It wasn't easy to hear.",
"steps": [
[
"a4_haig",
"Because every Monday there's a little less of me to leave with."
],
[
"a4_haig",
"And because it's warm in there. So warm. Some of it is mine. Get it? It's the warmest room in the city, and it's made of us."
]
]
},
{
"t": "Say nothing. Open the door.",
"set": {
"a4_haig_door": 1
},
"note": "You didn't wait. Haig didn't stop you.",
"steps": [
[
"nar",
"Haig watches him reach for the handle. He doesn't move. He doesn't speak. If anything, he looks relieved someone finally got rude."
]
]
}
]
},
{
"music": null
},
{
"bg": "void"
},
{
"L": "me",
"R": null
},
[
"nar",
"The room behind the door is round and very warm. On the far side there's a second door, round and iron, with a brass hand on it and counting marks all around. He has stood on the other side of that door, with a bucket. In the middle, on a stand, is a lamp."
],
[
"nar",
"Not a brass one. The first one. The lamp every other lamp in the city was copied from. It's as big as a cart, and it's full, like a jar is full."
],
[
"nar",
"Inside, light slowly swirls. Tons of it. Some is ancient. Some is from last Monday. {N} can somehow tell which. The new light still has sharp edges."
],
[
"nar",
"Pressed against the inside of the glass, faint as breath on a window, is one small dim spark. About the size of a wasp."
],
[
"think",
"Sixteen. Tuesday morning. The Proctor said \"negligible\", and something left my hand and went into the brass. I thought it was nerves."
],
[
"think",
"It wasn't nerves. It was a piece of me. It's still in there."
],
{
"music": "boss"
},
{
"battle": {
"id": "c27b3",
"name": "The Reading Lamp",
"area": "hall",
"tier": 16,
"mission": "boss",
"waves": [
[
[
"wraith",
10
]
]
],
"boss": "a4_lamp",
"tip": "Boss! This lamp has measured the city for two hundred years. Time to measure it back."
}
},
{
"music": null
},
{
"L": "me",
"R": "a4_ashe"
},
[
"nar",
"The lamp doesn't shatter. It cracks, top to bottom, one long line. Then it stops humming. That's all. Somehow that's worse than breaking."
],
[
"nar",
"Professor Ashe is in the doorway. She's been there a while. Her notebook is open. She hasn't written anything."
],
[
"a4_ashe",
"I knew it took something. I didn't know how much. I Measured them every Monday because the readings were the only honest thing I had."
],
[
"a4_ashe",
"That's not an excuse. I just want it written down as a fact before you decide what to do with me."
],
{
"choice": [
{
"t": "\"Write it yourself. Publish all of it. Under your own name.\"",
"set": {
"a4_ashe_pub": 1
},
"note": "Ashe will tell the world. Her name goes on all of it.",
"steps": [
[
"a4_ashe",
"They'll take my job."
],
[
"me",
"You'll still have a notebook."
],
[
"a4_ashe",
"Yes. I guess that was always the part I liked."
]
]
},
{
"t": "\"Varga gets everything. Tonight.\"",
"set": {
"a4_ashe_varga": 1
},
"note": "Varga gets the records. Ashe goes quietly.",
"steps": [
[
"a4_ashe",
"The Inspector. Good. She'll be thorough, then unkind, then correct. In that order."
]
]
},
{
"t": "\"Go sit with the researchers. Tell them. Then we'll talk.\"",
"set": {
"a4_ashe_fellows": 1
},
"note": "Ashe owes the researchers the truth first.",
"steps": [
[
"nar",
"She looks down the cold hallway at the eleven doors for a long time."
],
[
"a4_ashe",
"That's the hardest one. You knew that."
],
[
"me",
"Yes."
]
]
}
]
},
{
"gain": {
"gold": 340,
"xp": 1000
}
},
[
"log",
"Sewer Five: signed. The first lamp is under the Collegium. It keeps what it measures. A piece of me is in there. Wasp-sized."
],
[
"log",
"It cracked. It stopped humming. Haig sat down on the floor and laughed."
]
]
},
{
"id": "c28",
"act": 5,
"title": "Second Papers",
"req": 46,
"blurb": "Every lamp in the city hums at once. Proctor Quill has an offer.",
"steps": [
{
"title": "Second Papers"
},
{
"bg": "seam"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a4_haig"
},
[
"nar",
"The lamp is cracked. What it kept isn't staying put."
],
[
"nar",
"Two days later, every lamp in the city hums at once, at noon, for a full minute. Then the crack under the Measuring Hall rips all the way open, and something climbs out."
],
{
"if": "a4_haig_help",
"then": [
[
"a4_haig",
"It's everything the lamp ever took, trying to go home all at once. It doesn't know where home is. Neither did we."
],
[
"a4_haig",
"I'm coming down with you. I said slowly. I meant it."
]
],
"else": [
[
"a4_haig",
"It's everything the lamp ever took, trying to go home at once. Some of it's mine. Go. I'll hold the hallway as long as a candle can hold anything."
]
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c28b1",
"name": "Every Lamp at Once",
"area": "rift",
"tier": 16,
"mission": "survive",
"time": 75,
"waves": [
[
[
"wraith",
18
],
[
"bat",
14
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
"drake",
4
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
6
]
]
],
"tip": "Everything the lamps ever took is pouring out of the crack. Hold on until it thins out!"
}
},
{
"music": "tense"
},
{
"bg": "hall"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"At the top of the Hall steps, right in the middle of it all, with the lamp humming behind her like a kettle, is Pia."
],
[
"me",
"You should be at home!"
],
[
"pia",
"Everybody was running out. So I ran in. That's how you do it, right? I watched."
],
{
"if": "a4_together",
"then": [
[
"maren",
"She was with me. Then she wasn't. She's very fast. She gets it from nobody."
]
]
},
[
"pia",
"It's not angry. It's lost. It keeps going to people's hands and asking."
],
[
"nar",
"A thread of light, thin as a hair, rises from the crack and curls around Pia's wrist. Then it lets go. Two sparks fly off her palm. Then a third."
],
[
"pia",
"That one wasn't mine."
],
[
"me",
"No."
],
[
"pia",
"I gave it back. It belonged to someone. It was really small, and it was someone's."
],
{
"music": "boss"
},
{
"battle": {
"id": "c28b2",
"name": "What the Lamp Kept",
"area": "hall",
"tier": 16,
"mission": "boss",
"protect": "pia",
"waves": [
[
[
"wraith",
12
],
[
"mage",
4
]
]
],
"boss": "a4_last",
"tip": "Boss! Two hundred years of stolen power in one body. It's not evil, just overfull. Drain it. Keep Pia behind you!"
}
},
{
"music": "story"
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
"When it's over, the Hall is full of floating light that belongs to nobody, like the end of a festival. It drifts out the doors, one thread at a time."
],
[
"nar",
"Some goes uphill. Some goes to the river. Lots of it goes to Lantern Row, where people come out on their steps to watch. Some hold out their hands. Some get something back."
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
"The Registry asked me to offer you a second Measuring. New rules. Totally optional. The lamp's cracked, so it'll be... roughly right."
],
[
"quill",
"It would say what you are. Properly. On new papers."
],
{
"choice": [
{
"t": "Keep the old papers. \"E-minus. Projectile. Negligible.\"",
"set": {
"a4_kept": 1
},
"note": "You kept the old papers. Quill looked, for a second, proud.",
"steps": [
[
"me",
"They're soft at the folds now. I'm used to them."
],
[
"quill",
"I wrote that word. I've thought about it every Tuesday for two years."
],
[
"me",
"It was the right word. For that day. It just wasn't the last one."
]
]
},
{
"t": "Take the Measuring. Let it say whatever it says.",
"set": {
"a4_read": 1
},
"note": "New papers. You won't tell anyone what they say.",
"steps": [
[
"nar",
"He puts his hand on the cracked brass. The lamp doesn't hum. It just gets warm, like a stone in the sun."
],
[
"nar",
"Quill writes for a long time. He folds the paper and hands it over without looking, just like two years ago."
],
[
"think",
"I don't open it. Not yet. It'll keep."
]
]
},
{
"t": "\"Measure Pia instead. When she's sixteen. If she asks.\"",
"set": {
"a4_pia": 1
},
"note": "Pia decides. When she's ready.",
"steps": [
[
"quill",
"If she asks."
],
[
"pia",
"I'm not going to ask. I'm going to tell you."
],
[
"quill",
"That's what I'm afraid of, Miss Vey."
]
]
}
]
},
{
"bg": "hub"
},
{
"L": "me",
"R": "varga"
},
{
"if": "a4_ashe_pub",
"then": [
[
"varga",
"The Professor published. Eighty pages, under her own name. The paper printed all eighty. Wex sold out of matches reading it out on the steps."
]
],
"else": [
{
"if": "a4_ashe_varga",
"then": [
[
"varga",
"I have the Collegium's records. Forty years. I've read nine. I've started drinking my tea without sugar, as a kind of apology on behalf of the city."
]
],
"else": [
[
"varga",
"The Professor went down and told the researchers. She was down there two days. When she came up, she asked me to arrest her. I said I'd think about it. I'm still thinking."
]
]
}
]
},
[
"varga",
"The researchers came down the hill this morning. All eleven. Slowly. Isolde has them in the yard. She's teaching them to count."
],
{
"L": "me",
"R": "a4_haig"
},
[
"nar",
"Corvin Haig sits on the laundry step with a cup of Mom's tea, very upright, holding his palm out over the street."
],
[
"nar",
"The light coming off it is bigger than a candle now. Not a street's worth. But maybe a room's. A kitchen."
],
[
"a4_haig",
"Some of it came back. Not all. I didn't expect all. I didn't expect any."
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
"That night {N} sits on the yard step and takes his papers out of his shirt."
],
{
"if": "a4_read",
"then": [
[
"nar",
"Two sets now. The old ones, soft at the folds. The new ones, still sealed."
],
[
"nar",
"He tucks the new inside the old and doesn't open either."
]
],
"else": [
[
"nar",
"Soft at the folds. A stain at one corner. \"E-minus. Projectile. Negligible.\""
],
[
"nar",
"He holds his hand out low. One spark, walking pace. It's a little brighter than before. It has its sharp edges back."
]
]
},
[
"maren",
"Your cup's the right way up again."
],
[
"me",
"I'm using it."
],
[
"maren",
"I know. Just saying. I notice."
],
{
"gain": {
"gold": 800,
"xp": 2400
}
},
[
"log",
"The lamps are cracked. What they kept went home, mostly. Some of it came to the Row."
],
[
"log",
"The researchers are in Isolde's yard. Haig has a kitchen's worth of light now. Pia gave back a spark that wasn't hers."
]
]
}
],
"jobs": [],
"pits": []
});})();

