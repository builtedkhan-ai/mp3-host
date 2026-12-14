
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
"blurb": "The first Tuesday after the thaw. Wex is fourth in the queue. The lamp in the Hall has started to hum.",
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
"Measurement Day comes round the way it always has, on the first Tuesday after the thaw, with a queue down the Hall steps and every mother in Kessel Reach pretending not to be in it."
],
[
"nar",
"Wex is fourth from the front. He has combed his hair with water. It has dried in the shape of the comb."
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
"For afterwards. Whatever they write, I say \"as expected\" and walk out slowly. People respect a slow walk."
],
[
"nar",
"Proctor Quill is at the brass lamp at the top of the steps, the same lamp as two years ago. He has had his spectacles mended. He looks at {N} over them and then, very deliberately, does not."
],
{
"L": "me",
"R": "quill"
},
[
"quill",
"Mr Vey. You are not in the queue."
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
"He stops. He takes off the spectacles, cleans them, and puts them back on, which is what Proctor Quill does instead of saying a word he does not like."
],
[
"quill",
"...lively. Since the basin. Children reading two marks over. The lamp hums when nobody is in front of it. I have written to the Registry four times. They say lamps do not hum."
],
[
"think",
"It is humming now. Very slightly. Like a wasp that has thought better of it."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex steps up. Puts his hand flat on the brass. The lamp brightens, and keeps brightening, past where it should stop."
],
[
"nar",
"Under the floor, something answers it."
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
"tip": "The floor has opened under the lamp. Keep Quill alive. He will not leave it."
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
"The crack in the floor is a hand wide and it runs from the foot of the lamp to the door, the way a crack runs from a nail."
],
[
"nar",
"It is not deep. That is what is wrong with it. {N} has seen seams. This one goes down a yard and then simply stops, as if someone had drawn it and not finished."
],
[
"quill",
"I did not leave the lamp."
],
[
"me",
"I saw."
],
[
"quill",
"Thirty-one years. I have never left the lamp. I would like that noted somewhere, by someone."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex is still holding his card. The ink is wet. He has not looked at it. He holds it out at arm's length, the way you hold out a letter you think might be from a court."
],
[
"wex",
"Read it."
],
[
"me",
"\"D. Kindling. Sustained.\""
],
[
"wex",
"Sustained."
],
[
"me",
"It means it lasts."
],
[
"wex",
"I know what it means."
],
[
"nar",
"He walks out slowly. He gets as far as the bottom step before he runs."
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
"There is a woman sitting in the empty stalls where the parents wait. Grey hair in a bun, a Collegium gown with ink on the cuffs, a notebook open on her knee. She has been writing the entire time."
],
[
"a4_ashe",
"Linnet Ashe. Professor of Readings, the Collegium. You are the projectile boy from the basin."
],
[
"me",
"I am the projectile boy from Lantern Row."
],
[
"a4_ashe",
"Good. Accurate. I like accuracy."
],
[
"a4_ashe",
"The lamps are reading high all over the city. Not just here. Since the basin, one child in nine reads over their mark. Your sister among them, I am told."
],
[
"think",
"She says \"I am told\" the way Varga says \"I watched\"."
],
[
"a4_ashe",
"The Collegium would like to understand it. We are offering places. Board, books, a stipend for the family. Your sister's name is on my list."
],
[
"me",
"She is twelve."
],
[
"a4_ashe",
"Then she will have a great deal of time to study."
],
[
"nar",
"She tears a page out, folds it once, and holds it out. An address on the Collegium hill. A time. Thursday."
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
"That night Odile sends them under the Hall, because the crack in the floor has to come out somewhere, and everything that comes out somewhere in Kessel Reach comes out in the culverts."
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
"Wex told everyone. Wex is sustained now. Wex tells things in a sustained way."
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
"tip": "Follow the crack down. Bran has the left."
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
"The crack comes out in the roof of Culvert Seven and runs along it, east, uphill, toward the Collegium. Every few yards there is a scorch on the brick the size of a hand."
],
[
"bran",
"Something is pulling."
],
[
"me",
"Pulling what?"
],
[
"nar",
"Bran puts his palm flat on the brick under the crack. Grey spreads from his knuckles to his wrist without him asking it to. He takes the hand away and looks at it."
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
"Wex: D. Kindling. Sustained. Ran down the steps. Lamp in the Hall hums. Crack under it runs uphill to the Collegium."
],
[
"log",
"Professor Ashe wants Pia. Thursday. Bran's hand went grey on its own."
]
]
},
{
"id": "c26",
"act": 5,
"title": "Thursday",
"req": 42,
"blurb": "A folded page under the salt. Board, books, a stipend, and a ladder on wheels.",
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
"The folded page sits on the kitchen table under the salt for three days. Nobody moves it. Everybody moves the salt."
],
[
"maren",
"Board and books. And a stipend."
],
[
"me",
"Yes."
],
[
"maren",
"Do you know how much a stipend is?"
],
[
"me",
"No."
],
[
"maren",
"Neither do I. That is what worries me. Nobody tells you a number when it is a good number."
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
"The books. They have a room just for books. Wex says it has a ladder on wheels."
],
[
"think",
"She is twelve, and she has two sparks, and somebody has offered her a ladder on wheels."
],
{
"choice": [
{
"t": "\"We go together. All three of us. And we leave together.\"",
"set": {
"a4_together": 1
},
"note": "Maren and Pia go with you. Nobody goes up the hill alone.",
"steps": [
[
"maren",
"All three. I will wear the good coat."
],
[
"pia",
"You do not have a good coat."
],
[
"maren",
"I have a coat. I will be good in it."
]
]
},
{
"t": "\"I go first. Alone. If it is what she says, you come next week.\"",
"set": {
"a4_alone": 1
},
"note": "You go up the hill alone. Pia is not happy about it.",
"steps": [
[
"pia",
"That is what you always do."
],
[
"me",
"What?"
],
[
"pia",
"Go first so nobody else has to. It is very annoying. Bring me back something with a ladder in it."
]
]
},
{
"t": "\"Ask Varga what the Collegium keeps on its lower floors.\"",
"set": {
"a4_varga": 1
},
"note": "Varga will dig. She does not like professors.",
"steps": [
[
"maren",
"You think there is something on the lower floors."
],
[
"me",
"I think every building on a hill has lower floors."
],
[
"maren",
"That is the most sensible thing you have said since you were nine."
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
"I asked. Politely, which cost me. The Collegium has had a Readings department for forty years. Eleven fellows. All of them grew."
],
[
"varga",
"Not one of them has left the hill in nine years. Not to visit. Not to die. They are on the rolls as \"in residence\"."
],
[
"me",
"Maybe they like it."
],
[
"varga",
"Maybe. Nobody likes anything for nine years. I have been married."
]
],
"else": [
[
"varga",
"You went up the hill without asking me. Everybody goes up that hill without asking me. Then they come and ask me afterwards."
],
[
"varga",
"Eleven fellows in Readings. All grew. None has left in nine years. I found that out in an hour. You could have had it for free."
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
"The Collegium hill is all steps and ivy and very clean windows. Professor Ashe meets them at the gate herself, which is either courtesy or a way of making sure she is the first thing anyone sees."
],
[
"a4_ashe",
"The library is on the third floor. The readings room is on the first. The fellows are below. They do not like visitors before noon."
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
"It is a quarter to. Something in the roof of the readings room hums at exactly the note the lamp in the Hall hummed. Then louder. Then the windows go."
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
"tip": "Things are coming up through the lawn. Hold the gate until the students are off the hill."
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
"A porter in a brown coat finds {N} afterwards by the broken gate, picking glass out of the ivy. Papers in his top pocket. The big E on the front shows through the cloth."
],
[
"a4_tuck",
"Tuck. Porter. I carry their breakfast down. Twelve trays. Eleven fellows and the lamp."
],
[
"me",
"The lamp eats breakfast?"
],
[
"a4_tuck",
"The lamp gets a tray with nothing on it. Professor's orders. I asked once. She said it was a joke from before her time and nobody had stopped making it."
],
[
"a4_tuck",
"The fellows used to talk. When I started. Now they mostly look at the tray. Measured every Monday, all of them, forty years some of them."
],
[
"think",
"Every Monday. I was measured once and it took a sentence off me. I have been trying to work out what forty years of Mondays takes."
],
[
"a4_tuck",
"There is a way down that is not the stairs. Culvert Five comes up under the kitchens. Nobody cleared it. The form was never signed."
],
{
"gain": {
"gold": 320,
"xp": 960
}
},
[
"log",
"Collegium. Eleven fellows, measured every Monday. Nobody has left in nine years. A tray goes down for the lamp with nothing on it."
],
[
"log",
"Tuck the porter, E. Culvert Five comes up under the kitchens. The form was never signed. I remember that form."
]
]
},
{
"id": "c27",
"act": 5,
"title": "Culvert Five",
"req": 44,
"blurb": "The form was never signed. The nest has had two years. Something under the Collegium is warm.",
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
"Culvert Five. Two years ago it had a crawler nest nobody would clear because it was under the Collegium and the Collegium had not signed the form."
],
[
"nar",
"Nobody has signed it since. The nest has had two years."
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
"tip": "Two years of nobody signing a form. Clear the way up."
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
"tip": "The form was never signed. You are signing it now."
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
"The kitchens. A long cold passage. Eleven doors, and a twelfth at the end with brass on it."
],
[
"nar",
"There is a man sitting outside the twelfth door on a kitchen stool. White hair to his shoulders, though he cannot be fifty. His eyes are the colour of the lamp in the Hall."
],
[
"a4_haig",
"You are the projectile boy."
],
[
"me",
"Everyone keeps saying that."
],
[
"a4_haig",
"Corvin Haig. I was a firestarter. B, when I came up the hill. Twenty-three. I could light a street."
],
[
"nar",
"He holds out his hand, palm up. A light comes off it, very small, very steady, the colour of a candle in another room."
],
[
"a4_haig",
"Two hundred and twelve readings. Every Monday. Each one takes a little. Not much. A shaving. You do not notice a shaving."
],
[
"a4_haig",
"The lamp in there keeps it. All of it. Forty years of fellows. Two hundred years before that, I think, of everyone who ever put their hand on any lamp in this city."
],
[
"think",
"Measured once, at sixteen. They took a sentence off me and called it a reading. I always thought the word was the cruelty. I did not think the lamp was hungry."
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
"I have sat outside this door for nine years trying to decide whether I wanted to."
],
[
"a4_haig",
"Yes. I would like that very much. Go slowly. I am not quick any more."
]
]
},
{
"t": "\"Why haven't you left?\"",
"set": {
"a4_haig_why": 1
},
"note": "Haig told you the truth. It was not easy to hear.",
"steps": [
[
"a4_haig",
"Because every Monday there is a little less of me to leave with."
],
[
"a4_haig",
"And because it is warm in there. It is very warm. It is mine, some of it. You understand? It is the warmest room in the city and it is made of us."
]
]
},
{
"t": "Say nothing. Open the door.",
"set": {
"a4_haig_door": 1
},
"note": "You did not wait. Haig did not stop you.",
"steps": [
[
"nar",
"Haig watches him reach for the brass. He does not move. He does not say anything. He looks, if anything, relieved that somebody has finally been rude."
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
"The room behind the door is round and very warm. In the middle of it, on a plinth, is a lamp."
],
[
"nar",
"Not a brass lamp. The first one. The one every lamp in Kessel Reach was cast from. It is the size of a cart, and it is full, the way a jar is full."
],
[
"nar",
"Inside it, slowly turning, there is light. A great deal of it. Some of it is very old and some of it is from last Monday. {N} can tell which, somehow. The new light still has edges."
],
[
"nar",
"Up against the inside of the glass, faint as a breath on a window, there is a small dim mote, about the size of a wasp."
],
[
"think",
"Sixteen. Tuesday morning. The Proctor said \"negligible\" and something went out of my hand into the brass and I thought it was nerves."
],
[
"think",
"It was not nerves. It was a sentence. It is still in there."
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
"tip": "It has been measuring the city for two hundred years. It has never been measured back."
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
"The lamp does not break. It cracks, top to bottom, one long line, and then it stops humming. That is all. That is somehow worse than glass."
],
[
"nar",
"Professor Ashe is in the doorway. She has been there for some time. Her notebook is open. She has not written anything."
],
[
"a4_ashe",
"I knew it took something. I did not know how much. I measured the fellows every Monday because the readings were the only honest thing I had."
],
[
"a4_ashe",
"That is not an excuse. I would like it written down as a fact, by someone, before you decide what to do with me."
],
{
"choice": [
{
"t": "\"Write it yourself. Publish it. All of it. Under your own name.\"",
"set": {
"a4_ashe_pub": 1
},
"note": "Ashe will publish. Her name goes on all of it.",
"steps": [
[
"a4_ashe",
"They will take my chair."
],
[
"me",
"You will still have a notebook."
],
[
"a4_ashe",
"Yes. I suppose that was always the part I liked."
]
]
},
{
"t": "\"Varga gets everything. Tonight.\"",
"set": {
"a4_ashe_varga": 1
},
"note": "Varga gets the ledgers. Ashe goes quietly.",
"steps": [
[
"a4_ashe",
"The Inspector. Good. She will be thorough, and unkind, and correct. In that order."
]
]
},
{
"t": "\"Go and sit with the fellows. Tell them. Then we'll talk.\"",
"set": {
"a4_ashe_fellows": 1
},
"note": "Ashe owes the fellows the truth first.",
"steps": [
[
"nar",
"She looks down the cold passage at the eleven doors for a long moment."
],
[
"a4_ashe",
"That is the hardest one. You knew that."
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
"Culvert Five: signed. The first lamp is under the Collegium. It keeps what it measures. Mine is in there. About the size of a wasp."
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
"The lamp is cracked. What it kept is not staying kept."
],
[
"nar",
"Two days after, every lamp in Kessel Reach hums at once, at noon, for a full minute. Then the crack under the Measurement Hall opens properly, all the way down, and something comes up it."
],
{
"if": "a4_haig_help",
"then": [
[
"a4_haig",
"It is everything the lamp ever took, trying to go home all at once. It does not know where home is. Neither did we."
],
[
"a4_haig",
"I am coming down with you. I said slowly. I meant it."
]
],
"else": [
[
"a4_haig",
"It is everything the lamp ever took, trying to go home at once. Some of it is mine. Go. I will hold the passage for as long as a candle holds anything."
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
"tip": "Everything the lamps ever took is coming up the seam. Hold on until it thins."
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
"At the top of the Hall steps, in the middle of all of it, with the lamp humming behind her like a kettle, is Pia."
],
[
"me",
"You should be at home."
],
[
"pia",
"Everybody was running out. So I ran in. That is how you do it, isn't it? I watched."
],
{
"if": "a4_together",
"then": [
[
"maren",
"She was with me. Then she was not with me. She is very quick. She gets it from nobody."
]
]
},
[
"pia",
"It is not angry. It is lost. It keeps going to people's hands and asking."
],
[
"nar",
"A thread of light, thin as a hair, comes up out of the crack and curls round Pia's wrist and stays there a moment and lets go. Two sparks come off her palm. Then a third."
],
[
"pia",
"That one was not mine."
],
[
"me",
"No."
],
[
"pia",
"I gave it back. It was somebody's. It was very small and it was somebody's."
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
"tip": "Two hundred years of readings in one shape. It is not cruel. It is too full. Empty it. Keep Pia behind you."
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
"When it is over the Hall is full of light that does not belong to anybody, drifting, like the end of a festival. It goes out of the doors one thread at a time."
],
[
"nar",
"Some of it goes uphill. Some of it goes to the river. A great deal of it goes into Lantern Row, where people come out onto their steps to watch it, and some of them hold their hands out, and some of them get something back."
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
"The Registry has asked me to offer you a second reading. Under the new rules. Voluntary. The lamp is cracked, so it will be... approximate."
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
"note": "You kept the old papers. Quill looked, briefly, proud.",
"steps": [
[
"me",
"They are soft at the folds now. I am used to them."
],
[
"quill",
"I wrote that word. I have thought about it every Tuesday for two years."
],
[
"me",
"It was the right word. For that day. It just was not the last one."
]
]
},
{
"t": "Take the reading. Let it say whatever it says.",
"set": {
"a4_read": 1
},
"note": "New papers. You will not tell anyone what they say.",
"steps": [
[
"nar",
"He puts his hand flat on the cracked brass. The lamp does not hum. It just warms, the way a stone does in the sun."
],
[
"nar",
"Quill writes for a long time. He blots it. He folds it and hands it over without looking, the way he did two years ago."
],
[
"think",
"I do not open it. Not yet. It will keep."
]
]
},
{
"t": "\"Measure Pia instead. When she is sixteen. If she asks.\"",
"set": {
"a4_pia": 1
},
"note": "Pia decides. When she is ready.",
"steps": [
[
"quill",
"If she asks."
],
[
"pia",
"I am not going to ask. I am going to tell you."
],
[
"quill",
"That is what I am afraid of, Miss Vey."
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
"The Professor published. Eighty pages. Under her own name. The Courant ran all eighty. Wex sold out of matches reading it to people on the steps."
]
],
"else": [
{
"if": "a4_ashe_varga",
"then": [
[
"varga",
"I have the Collegium ledgers. Forty years. I have read nine of them. I have started taking my tea without sugar, as a kind of penance on behalf of the city."
]
],
"else": [
[
"varga",
"The Professor went down to the fellows and told them. She was down there two days. When she came up she asked me to arrest her. I said I would think about it. I am still thinking."
]
]
}
]
},
[
"varga",
"The fellows came down the hill this morning. All eleven. Slowly. Isolde has them in the yard. She is teaching them to count."
],
{
"L": "me",
"R": "a4_haig"
},
[
"nar",
"Corvin Haig is on the laundry step with a cup of Maren's tea, very upright, holding his palm out over the cobbles."
],
[
"nar",
"The light that comes off it is bigger than a candle now. Not a street. A room, perhaps. A kitchen."
],
[
"a4_haig",
"Some of it came back. Not all. I did not expect all. I did not expect any."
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
"That night {N} sits on the step of the yard and takes his papers out of his shirt."
],
{
"if": "a4_read",
"then": [
[
"nar",
"Two sets now. The old ones, soft at the folds. The new ones, still sealed, Quill's blot on the back."
],
[
"nar",
"He puts them back together, the new inside the old, and does not open either."
]
],
"else": [
[
"nar",
"Soft at the folds. A stain at one corner. \"E-minus. Projectile. Negligible.\""
],
[
"nar",
"He holds his hand out over them, low. One mote, walking pace. It is a little brighter than it was. It has its edges back."
]
]
},
[
"maren",
"Your cup is the right way up again."
],
[
"me",
"I am using it."
],
[
"maren",
"I know. I am just saying. I notice."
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
"The fellows are in Isolde's yard. Haig has a kitchen's worth of light now. Pia gave one back that was not hers."
]
]
}
],
"jobs": [],
"pits": []
});})();

