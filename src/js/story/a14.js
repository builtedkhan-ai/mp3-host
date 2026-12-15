/* MEASURED - part a14: Undertow, chapters 88-94. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a14",
"cast": {},
"bosses": {
"a15_vanguard": {
"name": "The Gold Vanguard",
"title": "The last gold who still believe her",
"draw": "golem",
"hp": 56400,
"dmg": 190,
"spd": 100,
"r": 46,
"s": 3.2,
"col": "#d8b048",
"bul": "#ffe8a0",
"pat": [
"fan",
"summon:knight",
"lunge",
"beam",
"slam",
"ring"
]
},
"a15_surge": {
"name": "The Surge",
"title": "The Deep, overflowing up the shaft",
"draw": "wraith",
"hp": 57600,
"dmg": 194,
"spd": 120,
"r": 48,
"s": 3.4,
"col": "#4a8ac0",
"bul": "#e0f8ff",
"pat": [
"spiral",
"beam",
"summon:wraith",
"ring",
"rain",
"teleport",
"spiral"
]
},
"a15_council": {
"name": "The Gold Council",
"title": "Nine old weights, holding on",
"draw": "golem",
"hp": 58800,
"dmg": 198,
"spd": 65,
"r": 50,
"s": 3.5,
"col": "#c8a040",
"bul": "#fff0a0",
"pat": [
"beam",
"slam",
"summon:knight",
"rain",
"spiral",
"slam",
"ring"
]
},
"a15_wyrm": {
"name": "The Stair Wyrm",
"title": "It nests where step 912 used to be",
"draw": "drake",
"hp": 60000,
"dmg": 202,
"spd": 130,
"r": 50,
"s": 3.6,
"col": "#4a4a5a",
"bul": "#d0d8ff",
"pat": [
"lunge",
"rain",
"beam",
"summon:bat",
"spiral",
"lunge",
"slam"
]
},
"a15_orrel1": {
"name": "Magistra Orrel",
"title": "Brimming · The Deep is pouring into her",
"draw": "person",
"hp": 62000,
"dmg": 206,
"spd": 160,
"r": 22,
"s": 1.4,
"col": "#1a1a24",
"bul": "#ffe08a",
"pat": [
"teleport",
"beam",
"spiral",
"ring",
"rain",
"teleport",
"fan",
"beam"
],
"cast": "a9_orrel"
},
"a15_dark": {
"name": "The Dark Tide",
"title": "Where the light has already gone out",
"draw": "wraith",
"hp": 63200,
"dmg": 210,
"spd": 115,
"r": 50,
"s": 3.6,
"col": "#2a2a3a",
"bul": "#a0a0c0",
"pat": [
"ring",
"summon:wraith",
"spiral",
"slam",
"beam",
"rain",
"summon:knight"
]
},
"a15_orrel2": {
"name": "Orrel, Brimming",
"title": "Half woman, half Deep",
"draw": "person",
"hp": 66000,
"dmg": 216,
"spd": 170,
"r": 24,
"s": 1.6,
"col": "#c8a040",
"bul": "#fff4c0",
"pat": [
"beam",
"teleport",
"spiral",
"summon:wraith",
"rain",
"ring",
"teleport",
"fan",
"beam"
],
"cast": "a9_orrel"
}
},
"chapters": [
{
"id": "c88",
"act": 15,
"title": "The Top of the Shaft",
"req": 50,
"blurb": "Iron Row is a fortress. Seren has cut her own hair. The last gold are coming.",
"steps": [
{
"title": "The Top of the Shaft"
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
"Iron Row is a fortress now. Barricades of broken chain. Fire pits. Forty thousand lamps. At the mouth of Shaft Forty, a ring of iron people with crowbars."
],
[
"a9_sabe",
"You came. With ships. With the fleet. Our people on the fleet."
],
[
"nar",
"Behind {N}, iron sailors are running down the gangplanks into the arms of their families. Sabe watches them with her jaw tight. She doesn't cry. Iron doesn't, she says later. Iron does, actually. Just not in front of people."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Seren comes up from the shaft mouth. Her gold armour is dented. Her hair is cut short and uneven, like she did it herself with a sword. She did."
],
[
"a10_seren",
"You're half empty. I can see it."
],
[
"me",
"She Weighed me."
],
[
"a10_seren",
"Good. Now we're even. She took my weight off me too. Different way."
],
[
"a10_seren",
"She went down with three hundred gold. We've held the top for nine days. There's a new lot coming. The last ones who still believe her."
],
{
"music": "battle"
},
{
"battle": {
"id": "c88b1",
"name": "The Shaft Mouth",
"area": "mine",
"tier": 47,
"mission": "hold",
"waves": [
[
[
"knight",
22
],
[
"archer",
18
]
],
[
[
"golem",
7
],
[
"knight",
16
]
],
[
[
"mage",
16
],
[
"knight",
16
]
],
[
[
"ogre",
6
],
[
"golem",
5
]
]
],
"ally": "a10_seren",
"time": 80,
"tip": "Orrel's last gold are charging the shaft mouth. Hold it with Iron Row!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c88b2",
"name": "The Gold Vanguard",
"area": "mine",
"tier": 47,
"mission": "boss",
"waves": [
[
[
"knight",
18
],
[
"archer",
10
]
]
],
"ally": "a9_sabe",
"boss": "a15_vanguard",
"tip": "Boss! The last gold who still believe in her. Break their charge!"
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
"The Vanguard breaks. Some of the gold run. Some of them sit down where they are and take their weights off and just look at them."
],
[
"a10_seren",
"That's how it starts. They look at the weight and think, why am I wearing this?"
],
[
"a10_seren",
"Took me seventeen years and a bowl of soup."
],
{
"gain": {
"gold": 2900,
"xp": 9000
}
},
[
"log",
"Iron Row is a fortress. The fleet's iron sailors are home. Seren cut her own hair with a sword. 'Now we're even.'"
],
[
"log",
"Held Shaft Forty's mouth with Seren and Sabe. Orrel's last gold broke. Some of them sat down and took their weights off."
]
]
},
{
"id": "c89",
"act": 15,
"title": "Forty Thousand Lamps",
"req": 50,
"blurb": "Sabe stands up and asks the Row one question. Who here has ever been asked?",
"steps": [
{
"title": "Forty Thousand Lamps"
},
{
"bg": "mine"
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
"That night, {N} sits at the top of Shaft Forty with his hand held out. Half his light. And the sparks his family gave him. It's a lot. It isn't enough to go down there and face her."
],
[
"a8_aran",
"She has a pinch of everyone on the First Shore. And she's drinking the Deep. You have half of yourself."
],
[
"me",
"I know."
],
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Sabe comes and sits on his other side. She doesn't say anything for a while. Then she stands up and shouts down the Row."
],
[
"a9_sabe",
"Who here has ever been asked?"
],
[
"nar",
"Silence. Forty thousand people, all down the Row, turning to look."
],
[
"a9_sabe",
"Asked. Not told. Not Weighed. Asked. For anything. Ever."
],
[
"nar",
"Nobody answers. Because nobody has."
],
[
"a9_sabe",
"Then I'm asking. This boy's going down to stop her. He's half empty. If you want to, give him a spark. Just one. You don't have to. That's the point."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"At first, nothing. Then an old man at the nearest fire pit gets up. He walks over. He holds out his hand. One grey spark. Iron light. He puts it in {N}'s palm."
],
[
"nar",
"Then a kid. Then her mother. Then a line. Then the whole Row, forty thousand people, one at a time, all night, a spark each."
],
[
"nar",
"Iron light isn't grey. It never was. It was just tired. In his hand, it turns gold. Then white. Then something with no name."
],
[
"think",
"Given. Not taken. Forty thousand times."
],
[
"nar",
"By dawn, {N} is standing. He doesn't feel full. He feels like a lamp with forty thousand wicks."
],
[
"nar",
"And the Deep feels it. All of Shaft Forty lights up from the bottom, and a wave of light comes roaring up the stairs, like the Deep is coming up to see what's happening."
],
{
"music": "boss"
},
{
"battle": {
"id": "c89b1",
"name": "The Surge",
"area": "seam",
"tier": 48,
"mission": "boss",
"waves": [
[
[
"wraith",
22
],
[
"mage",
12
]
]
],
"ally": "a9_sabe",
"boss": "a15_surge",
"tip": "Boss! The Deep is surging up the shaft. You've got forty thousand sparks in your hand. Show them what they gave you!"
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
"When the surge breaks, the light doesn't go back down. It hangs in the shaft like a curtain. And in the middle of it, a shape. Long and slow and gentle. The Deepling."
],
[
"nar",
"It reaches out with something that isn't a hand. It touches {N}'s forehead. And he sees: the bottom of the Deep. A woman made of gold, with her arms open, and the Deep pouring into her like water down a drain."
],
[
"a10_seren",
"...What did it show you?"
],
[
"me",
"She's not opening it. She's emptying it. Into herself."
],
{
"gain": {
"gold": 2940,
"xp": 9100
}
},
[
"log",
"Sabe asked Iron Row: who here has ever been asked? Nobody had. Then she asked. Forty thousand people gave me a spark each, all night."
],
[
"log",
"Iron light isn't grey. It was just tired. I feel like a lamp with forty thousand wicks. The Deepling showed me: Orrel is emptying the Deep into herself."
]
]
},
{
"id": "c90",
"act": 15,
"title": "Two Shores",
"req": 50,
"blurb": "Patched sails from home. Blue felt on Iron Row. Nine old weights come down nine hundred steps.",
"steps": [
{
"title": "Two Shores"
},
{
"bg": "city"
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
"More ships arrive at Calder harbour. Not grey sails. Patched ones. From the Saltgate."
],
[
"nar",
"Commander Corin Vasse, with his hands in gloves. Grell. Daws with nets. Wex with fire pits and a price list. Quill, carrying four brass plates and a roll of blue felt."
],
[
"corin",
"My hands are useless. My mouth works. I can give orders. I've been practising. Calloway says I'm getting worse."
],
{
"L": "me",
"R": "quill"
},
[
"nar",
"Quill sets up a table in the middle of Iron Row. Blue felt. A clean book. He sits down and uncaps his pen."
],
[
"quill",
"If anyone else would like to give, for the Deep, on purpose, I'll write your name. And say thank you. Mrs Fenn insisted I keep that bit."
],
[
"nar",
"The queue goes down the Row and round the cliff."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Then the bells of the Weighing House ring. All nine. Nine old people in gold robes walk down the nine hundred steps. The Gold Council. The ones who ran Calder under Orrel. Behind them, their own guards."
],
[
"a10_seren",
"My old teachers. They raised me with her. They're here to take the Row back while she's busy."
],
[
"a10_seren",
"I'll talk to them first. Then we'll see."
],
[
"nar",
"She talks. They don't listen. Gold never listens to gold that took its weight off."
],
{
"music": "battle"
},
{
"battle": {
"id": "c90b1",
"name": "The Nine Hundred Steps",
"area": "city",
"tier": 48,
"mission": "clear",
"waves": [
[
[
"knight",
24
],
[
"archer",
18
]
],
[
[
"golem",
7
],
[
"knight",
16
]
],
[
[
"mage",
16
],
[
"archer",
16
]
]
],
"ally": "corin",
"tip": "The Gold Council's guards are pushing onto Iron Row. Drive them back up the steps!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c90b2",
"name": "The Gold Council",
"area": "city",
"tier": 48,
"mission": "boss",
"waves": [
[
[
"knight",
18
],
[
"mage",
8
]
]
],
"ally": "a10_seren",
"boss": "a15_council",
"tip": "Boss! Nine old weights holding on with everything they have. Seren is beside you. Show them it's over."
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
"The Council goes down. Nine old people sitting on the steps in their gold robes, out of breath. Seren kneels in front of the oldest. She takes his gold weight gently off his neck."
],
[
"a10_seren",
"You taught me everyone has a weight. You were wrong. It was a good lesson anyway. I learned the opposite."
],
{
"choice": [
{
"t": "Let them give at Quill's table.",
"set": {
"a15_council_give": 1
},
"note": "You invited the Gold Council to give at Quill's table. Two of them did.",
"steps": [
[
"me",
"There's a table down there. Blue felt. You can give if you want. Nobody will make you."
],
[
"nar",
"Seven of them stay on the steps. Two get up, slowly, and walk down to Iron Row and join the back of the queue. Nobody makes room for them. Nobody pushes them out either."
]
]
},
{
"t": "Lock them in the Weighing House.",
"set": {
"a15_council_lock": 1
},
"note": "You locked the Gold Council in their own Weighing House until it's over.",
"steps": [
[
"me",
"Lock them in the Weighing House. Until it's over. They can look at their scales."
],
[
"a10_seren",
"That's cruel."
],
[
"me",
"It's a nice building. They built it."
]
]
}
]
},
{
"gain": {
"gold": 2980,
"xp": 9200
}
},
[
"log",
"Ships from home. Corin can't use his hands but he can give orders. Quill set up a Giving Table on Iron Row. The queue went round the cliff."
],
[
"log",
"The Gold Council came down to take the Row back. Seren talked first. Then we beat them. She took her old teacher's weight off gently."
]
]
},
{
"id": "c91",
"act": 15,
"title": "Down Again",
"req": 50,
"blurb": "Two thousand steps. Step nine hundred and twelve. Seven through.",
"steps": [
{
"title": "Down Again"
},
{
"bg": "seam"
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
"Shaft Forty. Two thousand steps. A lamp every twenty. Dad has relit all of them."
],
[
"nar",
"Going down: {N}, Dad, Seren, Sabe, Teo, Hanne, Lio. Corin stays at the top. Somebody has to shout orders down the shaft, and he's getting good at shouting."
],
[
"nar",
"At step nine hundred and twelve, the stair is blocked with fallen rock. Iron Row dug through it in the nine days. There's a gap now, just wide enough for one person."
],
[
"nar",
"In the rock, still glowing faintly, there's a white line. Like a spear's light, pressed into stone."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo stops. He puts his big green hand flat on the white line."
],
[
"teo",
"Six. All out. Good."
],
[
"nar",
"Then he climbs through the gap. Everyone does. {N} counts them through out loud. Seven. All through."
],
[
"nar",
"Below the gap, something has made a nest in the shaft. It's been eating the light that spills up from the Deep. It's very big now."
],
{
"music": "battle"
},
{
"battle": {
"id": "c91b1",
"name": "Below Nine Hundred",
"area": "seam",
"tier": 49,
"mission": "escape",
"waves": [
[
[
"wraith",
26
],
[
"bat",
22
]
],
[
[
"spider",
20
],
[
"mage",
14
]
],
[
[
"golem",
7
],
[
"wraith",
18
]
],
[
[
"drake",
6
],
[
"knight",
14
]
]
],
"ally": "teo",
"time": 70,
"tip": "Fight your way down past the nest to the bottom of the shaft!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c91b2",
"name": "The Stair Wyrm",
"area": "seam",
"tier": 49,
"mission": "boss",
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
]
],
"ally": "teo",
"boss": "a15_wyrm",
"tip": "Boss! It nests where Marrow held the stair. Don't let it have that spot."
}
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
"When the Wyrm falls, the shaft below is bright. Too bright. Like walking into the sun."
],
[
"hanne",
"The Deep's light is coming up faster than it should. It's not flowing. It's draining. Like a bath with the plug out."
],
[
"hanne",
"At this speed, I give it a day. Then it's empty. Then the coasts."
],
{
"gain": {
"gold": 3020,
"xp": 9300
}
},
[
"log",
"Down Shaft Forty again. Marrow's spear light is pressed into the rock at step 912. Teo said: Six. All out. Good. I counted seven through."
],
[
"log",
"Beat the Stair Wyrm where Marrow held the stair. Hanne says the Deep has one day. It's draining like a bath with the plug out."
]
]
},
{
"id": "c92",
"act": 15,
"title": "The Opened Deep",
"req": 50,
"blurb": "The glass floor is gone. Orrel floats in a waterfall of light.",
"steps": [
{
"title": "The Opened Deep"
},
{
"bg": "seam"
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
"The glass floor is gone. Smashed. Where it was, there's a hole into the Deep, and light pouring up out of it like a waterfall in reverse."
],
[
"nar",
"In the middle of the waterfall, floating, Magistra Orrel. Her arms open. The light pouring into her. Her skin is starting to glow from the inside."
],
[
"a9_orrel",
"Mr Vey. You came. Half empty, I thought. You're not. Who filled you?"
],
[
"me",
"Forty thousand people. I asked."
],
[
"nar",
"Something moves in her face. Surprise. Then something worse. Doubt."
],
[
"a9_orrel",
"Asking doesn't scale. It never has. I've watched people for sixty years. They give a little, and then they forget."
],
[
"me",
"So you remind them. Every week. Forever. That's the job."
],
[
"a9_orrel",
"That's not a job. That's a prayer."
],
[
"nar",
"She closes her hand. Her gold guards come up out of the light, all around the broken floor."
],
{
"music": "battle"
},
{
"battle": {
"id": "c92b1",
"name": "The Broken Floor",
"area": "seam",
"tier": 49,
"mission": "clear",
"waves": [
[
[
"knight",
24
],
[
"mage",
16
]
],
[
[
"golem",
8
],
[
"wraith",
20
]
],
[
[
"knight",
20
],
[
"mage",
14
]
]
],
"ally": "a10_seren",
"tip": "Orrel's guards are made of stolen Deep light now. Clear the broken floor!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c92b2",
"name": "Magistra Orrel",
"area": "seam",
"tier": 50,
"mission": "duel",
"boss": "a15_orrel1",
"tip": "Boss! Orrel, brimming with the Deep. She's strong, but she hasn't finished filling up. Hit her NOW."
}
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
"Orrel staggers. Then she lets go of the edge and drops down into the waterfall of light. Into the Deep itself. Gone."
],
[
"nar",
"And the backlash comes up the hole like a wave. It hits Dad. He was standing closest to the edge, lighting a lamp so the others could see."
],
[
"nar",
"He goes down hard. He doesn't get up straight away."
],
[
"me",
"DAD."
],
[
"a8_aran",
"...I'm fine. I'm fine. Leg. Probably. Your mother will be furious."
],
{
"gain": {
"gold": 3060,
"xp": 9400
}
},
[
"log",
"The glass floor is smashed. Orrel floats in a waterfall of light, filling up. 'Asking doesn't scale.' 'So you remind them. Forever.'"
],
[
"log",
"Beat her once. She dropped into the Deep itself. The backlash hit Dad. Leg. Mom will be furious."
]
]
},
{
"id": "c93",
"act": 15,
"title": "Dad's Lamp",
"req": 50,
"blurb": "A broken leg, a line of lamps, and the way home.",
"steps": [
{
"title": "Dad's Lamp"
},
{
"bg": "seam"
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
"Dad's leg is broken. Badly. He's sitting against the rock with his back to the hole, splint made from a lamp pole, cleaning the glass of a lamp like it's any other Tuesday."
],
[
"a8_aran",
"I can't come down. You'll need light where you're going. It's dark under the waterfall. Where she's drained it, it's dark."
],
[
"a8_aran",
"So I'll be the lamp. Here, at the edge. You look up, you see me. That's the way home."
],
[
"me",
"You did this before. Rowed out and didn't come back."
],
[
"a8_aran",
"No. This time I'm staying exactly where everyone can see me. That's the opposite. I've thought about it a lot."
],
[
"nar",
"He lights the lamp. Then another. Then he puts them in a line along the edge of the hole, every twenty steps, like the shaft."
],
[
"a8_aran",
"Fourteen years I lit lamps at the bottom of a cliff, and nobody looked. Look at this one. Promise."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"Twelve hours. Maybe. I'm not good at guessing. I hate guessing."
],
[
"nar",
"Below the hole, something is coming up. It's dark. Not shadow. Light that has gone out. The parts of the Deep Orrel has already emptied. Dead water, and it's rising."
],
{
"music": "battle"
},
{
"battle": {
"id": "c93b1",
"name": "The Lamp Line",
"area": "seam",
"tier": 50,
"mission": "protect",
"waves": [
[
[
"wraith",
28
],
[
"bat",
22
]
],
[
[
"spider",
20
],
[
"mage",
16
]
],
[
[
"golem",
8
],
[
"wraith",
20
]
],
[
[
"knight",
18
],
[
"drake",
6
]
]
],
"ally": "a9_sabe",
"protect": "a8_aran",
"tip": "The dark water is rising toward Dad's lamps. Keep it off him. He's the way home!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c93b2",
"name": "The Dark Tide",
"area": "seam",
"tier": 50,
"mission": "boss",
"waves": [
[
[
"wraith",
20
],
[
"knight",
10
]
]
],
"ally": "teo",
"protect": "a8_aran",
"boss": "a15_dark",
"tip": "Boss! The part of the Deep that already died. It wants the lamps out. Don't let it."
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
"The dark sinks back down. The lamps are still lit. All of them."
],
[
"a8_aran",
"Go on. I'll be here. I'm good at waiting. Ask your mother."
],
{
"choice": [
{
"t": "\"I love you, Dad.\"",
"set": {
"a15_love": 1
},
"note": "You told Dad you love him. He said it back first, actually. Then you.",
"steps": [
[
"me",
"I love you, Dad."
],
[
"a8_aran",
"I said it first. Fourteen years ago. To a boy asleep on the sheets. You weren't listening. That's fine. Go."
]
]
},
{
"t": "\"Mom's going to kill you.\"",
"set": {
"a15_momkill": 1
},
"note": "You told Dad Mom is going to kill him. He laughed so hard the lamps shook.",
"steps": [
[
"me",
"Mom's going to kill you."
],
[
"nar",
"Dad laughs so hard the lamps shake. It's the first time {N} has heard him really laugh. It sounds like his own laugh. Weird."
],
[
"a8_aran",
"Yes. I'm looking forward to it. Go."
]
]
},
{
"t": "Give him a spark.",
"set": {
"a15_dadspark": 1
},
"note": "You gave Dad one of your sparks. His lamps burned brighter.",
"steps": [
[
"nar",
"{N} takes one spark out of the forty thousand. Just one. He puts it in Dad's hand. Iron hands. The spark stays."
],
[
"a8_aran",
"...Oh. That's what it's like. Okay. Go. Before I cry in front of Sabe."
]
]
}
]
},
{
"gain": {
"gold": 3100,
"xp": 9500
}
},
[
"log",
"Dad's leg is broken. He's staying at the edge as a lamp. 'This time I'm staying exactly where everyone can see me.'"
],
[
"log",
"Held the lamp line against the Dark Tide. Twelve hours left. Going down under the waterfall. Look up, see Dad. That's the way home."
]
]
},
{
"id": "c94",
"act": 15,
"title": "Undertow",
"req": 50,
"blurb": "The first trick he ever made, in a sewer. With forty thousand sparks.",
"steps": [
{
"title": "Undertow"
},
{
"bg": "seam"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Under the waterfall, the Deep is a cave made of light. Enormous. Gold at the edges, black in the middle, where Orrel has drunk it dry."
],
[
"nar",
"At the very centre, Orrel. She isn't floating any more. She's standing on nothing, and the Deep is pouring into her from every side. She's taller. Brighter. Her edges are starting to look like water."
],
[
"a9_orrel",
"Too late, Mr Vey. Nearly full. When it's all in me, I'll hold it. Every coast safe. Forever. Nobody will ever need to be asked."
],
[
"me",
"Nobody will ever get to say yes."
],
[
"a10_seren",
"She can't hear you. She hasn't heard anyone in sixty years."
],
[
"think",
"Then don't talk. Pull."
],
[
"think",
"Undertow. The first trick I ever made. Push hard, the light stays in the air, and pulls everything in."
],
[
"think",
"I made it in a sewer to blow up a slime. Let's see what it does with forty thousand sparks."
],
[
"nar",
"{N} raises his hand. He doesn't throw. He holds. A tiny point of light forms in the air between him and Orrel. And it starts to pull."
],
[
"nar",
"Not at her. At what she took. Every pinch of every person on the First Shore. Every gram of Deep. It all leans, very slightly, toward the point. Toward going back."
],
[
"a9_orrel",
"...What are you doing?"
],
[
"me",
"Giving it a choice."
],
{
"music": "boss"
},
{
"battle": {
"id": "c94b1",
"name": "Undertow",
"area": "seam",
"tier": 50,
"mission": "boss",
"waves": [
[
[
"wraith",
24
],
[
"knight",
14
]
]
],
"ally": "a10_seren",
"boss": "a15_orrel2",
"tip": "Final boss of the act! Orrel, half woman, half Deep. Your Undertow is pulling the stolen light out of her. Keep hitting until it all comes loose!"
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
"The Undertow bursts. Light tears out of Orrel in every direction. Gold. Grey. White. Every pinch she ever took, going home."
],
[
"nar",
"She falls to her knees. Smaller. Just a woman. Old. Her edges still look like water."
],
[
"a9_orrel",
"You fool. You don't understand. The Deep's light was IN me. Holding it was the only thing keeping it from falling apart."
],
[
"nar",
"Around them, the cave of light shakes. The gold at the edges is going dark. Fast."
],
[
"a9_orrel",
"It's dying, boy. It's dying right now, and there's nothing holding it."
],
[
"a9_orrel",
"Then hold it yourself."
],
[
"nar",
"And the whole Deep, everything it has left, turns toward the spark that laughed, and pours."
],
{
"gain": {
"gold": 3150,
"xp": 9600
}
},
[
"log",
"Under the waterfall: Orrel, standing on nothing, drinking the Deep. 'Nobody will ever need to be asked.' 'Nobody will ever get to say yes.'"
],
[
"log",
"Undertow, with forty thousand sparks. Pulled every pinch she took out of her. Then the Deep started dying, and it turned to me, and poured."
]
]
}
],
"jobs": [
{
"id": "j_a14_row",
"tip": "Gold stragglers keep raiding Iron Row's soup kitchens. Clear them.",
"name": "Soup Duty",
"giver": "a9_sabe",
"req": 50,
"area": "mine",
"tier": 47,
"mission": "clear",
"time": 0,
"waves": [
[
[
"knight",
22
],
[
"archer",
16
]
],
[
[
"golem",
6
],
[
"knight",
14
]
],
[
[
"mage",
14
],
[
"archer",
14
]
]
],
"boss": null,
"reward": {
"gold": 1500,
"xp": 4500
},
"intro": [
[
"a9_sabe",
"Gold who won't give up keep stealing our soup. Our SOUP. That's a war crime on Iron Row."
]
]
}
],
"pits": []
});})();
