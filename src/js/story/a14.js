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
[
"nar",
"A man in a grey jacket drops his bag on the dock and runs straight into the crowd, shouting a name. A woman shouts it back. Somewhere a baby is crying and three people are trying to hold it at once. An old woman with a missing finger is being lifted off her feet by four grandchildren."
],
[
"nar",
"{N} stands on the gangplank and watches. He doesn't go down yet. This bit isn't his."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad stands next to him, leaning on the rail. He's looking for one face in the crowd. {N} can see him doing it."
],
[
"a8_aran",
"The girl with the lamp can. I gave her my can and my rag. When I left. Ten years old. I told her: every night."
],
[
"nar",
"And there she is. At the bottom of the Row, by the first lamp, with the oil can in her hand. Every lamp on the bottom row is lit. Trimmed. Clean. Every one."
],
[
"a8_aran",
"...She did it. Every night. Nobody paid her. Nobody said thank you."
],
[
"me",
"Go and say it, then."
],
[
"nar",
"Dad goes. Slowly, down the gangplank, through the crowd. The girl sees him coming. She holds up the can, like a proof. Dad kneels down in front of her on the wet stone and says something {N} can't hear. The girl's face does something wonderful."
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
"area": "shaft",
"tier": 47,
"mission": "hold",
"waves": [
[
[
"goldguard",
22
],
[
"archer",
18
]
],
[
[
"taker",
7
],
[
"goldguard",
16
]
],
[
[
"weigher",
16
],
[
"goldguard",
16
]
],
[
[
"chainbound",
6
],
[
"taker",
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
"area": "shaft",
"tier": 47,
"mission": "boss",
"waves": [
[
[
"goldguard",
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
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"That night, they sit by a fire pit at the top of the shaft. Seren takes her helmet off. Her hair really does look like a hedge. Nobody says so. Sabe already did, apparently, at length."
],
[
"a10_seren",
"Nine days. She went down with three hundred gold and a cart full of brass. Pipes. Bigger than the ones in the floor. We heard her breaking the glass. It took two days. It sounded like a whole city being smashed very slowly."
],
[
"a10_seren",
"Then it went quiet. Since then, the light coming up the shaft has been getting stronger. Every hour. Like water rising in a well."
],
[
"me",
"Did she say anything? Before she went down?"
],
[
"a10_seren",
"She came to my room. First time ever. She stood in the door. She didn't come in. She said: 'Seren, when this is done, nobody will ever have to be weighed again. Not even you.' Then she went."
],
[
"a10_seren",
"I've been thinking about it for nine days. 'Not even you.' Like it was a present. Like she was doing it for me."
],
{
"choice": [
{
"t": "\"Maybe she was.\"",
"note": "You told Seren that maybe Orrel really was doing it for her. Seren didn't like that at all.",
"steps": [
[
"me",
"Maybe she was. In her way."
],
[
"a10_seren",
"...Don't. Don't make her a person. It's easier when she's just the Magistra."
],
[
"me",
"She's a person. That's the problem. If she were a monster, this would be easy."
]
],
"set": {
"a15_orrel_person": 1
}
},
{
"t": "\"Then it's your choice what to do with it.\"",
"note": "You told Seren a present is still hers to refuse. She said she'd never refused anything in her life.",
"steps": [
[
"me",
"If it's a present, you can say no. That's what makes it a present."
],
[
"a10_seren",
"I've never said no to her. Not once. I didn't know it was allowed."
],
[
"me",
"You said no to her guard. On the Row. With soup."
],
[
"a10_seren",
"...That was the guard. Not her. It's different. It's... different."
]
],
"set": {
"a15_seren_no": 1
}
}
]
},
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
"bg": "ironrow"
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
"a8_aran",
"When I rowed out, fourteen years ago, I didn't have a plan either. I had a feeling. I'm not saying that's good. That was a terrible plan. I'm saying I know what you look like right now. I've seen it in a mirror."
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
"nar",
"{N} watches their faces. Forty thousand faces, all the way down the Row, in the fire-pit light. Iron faces. Weighed at six. Told what they were. Never once asked what they wanted. Not about anything. Not a job, not a house, not a name for a baby."
],
[
"think",
"That's what Measuring was. That's what Weighing is. It's the opposite of being asked."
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
"It takes all night. {N} sits on an upturned crate at the top of the shaft with his hand out, and they come, one at a time. Each one stops. Each one looks at him. Some say something. Most don't."
],
[
"crowd",
"For my Da. Fourth Chain. They took his light for a machine."
],
[
"crowd",
"For the singer. He gave me bread."
],
[
"crowd",
"I don't know why. I just want to. Is that allowed?"
],
[
"me",
"That's the whole point."
],
[
"nar",
"A boy of about six puts his tiny grey spark in {N}'s hand and then looks at his own empty palm, worried."
],
[
"crowd",
"Will it come back?"
],
[
"me",
"...No. Not that one. You'll make new ones. You'll grow them. That one's mine now. I'll look after it."
],
[
"nar",
"The boy nods, very seriously. Then he goes and tells everyone in the queue that the Saltgate boy promised to look after his spark, and after that, everyone says it. 'Look after it.' Forty thousand times."
],
[
"nar",
"Near dawn, Sabe comes last. She unwraps her iron weight, the one she's kept in cloth for twenty years so it wouldn't clink. She takes it off her neck. She puts it down on the stone at her feet. Then she holds out her hand with a spark in it."
],
[
"a9_sabe",
"Never been asked before. Not once in forty-one years. ...It feels like being a person."
],
{
"choice": [
{
"t": "Take it, and say thank you.",
"note": "You took Sabe's spark and said thank you. She said it was the first thank you she'd ever heard from anyone not iron.",
"steps": [
[
"me",
"Thank you. Sabe. Thank you."
],
[
"a9_sabe",
"...Don't make it a thing. Iron doesn't cry."
],
[
"nar",
"Iron does, actually. Just not in front of people. {N} looks the other way until she's finished."
]
]
},
{
"t": "Give her one of yours back.",
"note": "You gave Sabe one spark back in exchange. She didn't know what to do with it. She kept it.",
"steps": [
[
"nar",
"{N} takes her spark. Then he takes one of his own, one of the old white ones, and puts it in her empty hand."
],
[
"a9_sabe",
"...What's that for?"
],
[
"me",
"So it's a swap. Not a gift. Iron and the Saltgate. Even."
],
[
"nar",
"Sabe looks at the white spark in her palm for a long time. Then she closes her hand around it, and puts the hand against her chest, and doesn't say anything at all."
]
],
"set": {
"a15_sabe_swap": 1
}
}
]
},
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
"area": "shaft",
"tier": 48,
"mission": "boss",
"waves": [
[
[
"lampless",
22
],
[
"weigher",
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
[
"a10_seren",
"...Then when it's empty, she'll be the Deep. Everything that was in it. In her. All the light that ever was, on any shore."
],
[
"a10_seren",
"And everyone born after that gets their light from her. Or doesn't. If she decides."
],
[
"think",
"A Measuring that never ends. One woman with a brass plate, forever."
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
"bg": "weighhouse"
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
"nar",
"{N} stares. He wasn't supposed to come. He was supposed to hold the Saltgate. That was the plan. That was the whole point of two ends."
],
[
"me",
"Corin. The wall."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"Isolde's got the wall. She's better at it than me. She counts the waves now. She says the sea's afraid of her. I believe her."
],
[
"corin",
"And your mother sent a message by the signal lamps, which Pia taught the whole city in a week, which is terrifying. It said: 'Go and help my son. Bring everyone home. Bring the soup pot back, it's my good one.'"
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
"{N} sits by the table for an hour, watching. A fisherman from the Saltgate gives. Then an iron grandmother. Then Daws, grumbling. Then a gold guard, one of the ones who walked away from the Row in the fight, who stands in the queue for forty minutes with his head down and gives without saying a word."
],
[
"quill",
"Name, please?"
],
[
"crowd",
"...Forty-four. We have numbers. Not names."
],
[
"quill",
"Then pick one, please. I'll wait. I'm very good at waiting now. I used to be very bad at it."
],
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
"area": "calder",
"tier": 48,
"mission": "clear",
"waves": [
[
[
"goldguard",
24
],
[
"archer",
18
]
],
[
[
"taker",
7
],
[
"goldguard",
16
]
],
[
[
"weigher",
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
"area": "calder",
"tier": 48,
"mission": "boss",
"waves": [
[
[
"goldguard",
18
],
[
"weigher",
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
[
"nar",
"The old man looks up at her. His face is crumpled and confused, like someone waking up in a room they don't recognise."
],
[
"crowd",
"...Seren. Little Seren. You were so good. You were the best of all of them. We were so proud."
],
[
"a10_seren",
"I know. That's why it took me so long."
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
"bg": "shaft"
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
{
"if": "a14_pia_stay",
"then": [
[
"nar",
"And Pia. Of course Pia. Right behind {N}, one hand holding the back of his coat, the way the iron kids held Lio's on the ship."
]
],
"else": [
[
"nar",
"And Pia. Of course Pia. Next to Dad, who has her hand and isn't letting go, and won't, he says, until she's thirty."
]
]
},
[
"nar",
"At step nine hundred and twelve, the stair is blocked with fallen rock. Iron Row dug through it in the nine days. There's a gap now, just wide enough for one person."
],
[
"nar",
"Teo goes first. He's been quiet since the top. Quieter. He hasn't let go of Marrow's book once."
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
"Five. All out. Good."
],
[
"nar",
"Then he takes the book out of his shirt. He opens it to the last page, where it says FIVE in his own big letters, under hers. He takes the pencil stub. He writes something else. Nobody sees what."
],
[
"nar",
"Then he tears out the page, folds it small, and pushes it into a crack in the rock, right next to the white line. And climbs through."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"What did he write?"
],
[
"me",
"I don't know. I'm not going to ask."
],
[
"hanne",
"...No. Me neither. I'm not writing that down. It's the first thing I've ever not written down."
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
"choice": [
{
"t": "Creep along the wall. Quietly.",
"note": "Below the gap you tried to creep past the nest along the shaft wall. It didn't work for long.",
"steps": [
[
"nar",
"They try to creep along the shaft wall, one at a time, in the shadows between the lamps. Sabe goes first. She's done it on cliff ledges her whole life. Lio next. Then Hanne, on her toes, holding her breath."
],
[
"nar",
"Then Teo, who is very large, and very kind, and very bad at creeping. A stone falls. It bounces down the shaft for a long, long time."
],
[
"nar",
"Below, in the bright, something opens an eye."
]
],
"set": {
"a15_creep": 1
}
},
{
"t": "Straight down the middle. Fast.",
"note": "Below the gap you went straight down the middle of the stair, fast. The nest woke up anyway.",
"steps": [
[
"me",
"We're not creeping. Not on Marrow's stair. Straight down. Fast."
],
[
"nar",
"They run. Down the stair, round and round, lamps flashing past. Below, in the bright, things lift off the walls and turn toward them like sunflowers. Lots of them."
]
],
"set": {
"a15_rush": 1
}
}
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c91b1",
"name": "Below Nine Hundred",
"area": "shaft",
"tier": 49,
"mission": "escape",
"waves": [
[
[
"lampless",
26
],
[
"bat",
22
]
],
[
[
"deepeel",
20
],
[
"weigher",
14
]
],
[
[
"taker",
7
],
[
"lampless",
18
]
],
[
[
"drake",
6
],
[
"goldguard",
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
"area": "shaft",
"tier": 49,
"mission": "boss",
"waves": [
[
[
"bat",
18
],
[
"lampless",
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
{
"music": "story"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"They rest on step one thousand. The step where Dad scratched their names. Pia finds them under the bracket. Maren. Ren. Pia. And ARAN, in {N}'s bad spelling, with Dad's one fixed letter."
],
[
"nar",
"Pia looks at it for a long time. Then she takes out her own little knife, the one Dad gave her on the ship, and under all four names, very carefully, she scratches a fifth word."
],
[
"pia",
"HOME."
],
[
"a8_aran",
"...We're not home yet, love."
],
[
"pia",
"I know. It's for later. So the step knows."
],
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
"bg": "deep"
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
"nar",
"Around the edge of the broken floor, three hundred gold kneel in a ring. Their gold weights are glowing, all of them, linked by thin threads of light to Orrel. Like strings on a puppet. Like chains. They don't move. Their eyes are open. They're not asleep. They're being used."
],
[
"a10_seren",
"...That's Iver. That's Cass. I trained with them. They're... she's using them. As pipes."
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
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Seren steps up beside {N}. Her sword is out. Her hand is shaking. Orrel looks at her, for the first time, and her face softens, very slightly. Like a teacher looking at a good student who has made a mistake."
],
[
"a9_orrel",
"Seren. You came down. With iron. With the boy. I asked you to come home, and you came here instead."
],
[
"a10_seren",
"This IS home. You said so. 'When this is done, nobody will have to be weighed.' This is where it's being done. So I'm home."
],
[
"a9_orrel",
"...You always were too clever. I taught you that. I'm sorry I did."
],
{
"L": "me",
"R": "a9_orrel"
},
[
"a9_orrel",
"That's not a job. That's a prayer."
],
{
"choice": [
{
"t": "\"Then it's a prayer. I'll say it every week.\"",
"note": "You told Orrel you'd say the prayer every week, forever. She looked, for a second, almost jealous.",
"steps": [
[
"me",
"Then it's a prayer. Fine. I'll say it every week. Forever. And so will Quill. And Mrs Fenn. And Pia, and Ada, and Bo. Every Tuesday."
],
[
"nar",
"For one second, Orrel looks at him with something that isn't anger or pity. It looks almost like envy. Then it's gone."
]
],
"set": {
"a15_prayer": 1
}
},
{
"t": "\"Let them go. The gold in the ring.\"",
"note": "You asked Orrel to let the gold in the ring go. She said they volunteered. Seren said that was a lie.",
"steps": [
[
"me",
"Let them go. The gold. In the ring. They're people."
],
[
"a9_orrel",
"They volunteered, Mr Vey."
],
[
"a10_seren",
"LIAR. Iver can't swim. He's terrified of water. He'd never volunteer to stand over the Deep. You TOLD him to."
],
[
"nar",
"Orrel doesn't answer. That's an answer."
]
],
"set": {
"a15_ring": 1
}
}
]
},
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
"area": "deep",
"tier": 49,
"mission": "clear",
"waves": [
[
[
"goldguard",
24
],
[
"weigher",
16
]
],
[
[
"taker",
8
],
[
"lampless",
20
]
],
[
[
"goldguard",
20
],
[
"weigher",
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
"area": "deep",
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
{
"music": "story"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Around the broken floor, the threads of light snap. The three hundred gold fall over like dolls, one after another. Then they start to wake up. Confused. Crying. Holding their gold weights and looking at them like they've never seen them before."
],
[
"nar",
"Seren goes from one to the next, kneeling, checking. 'Iver. Iver, it's me.' 'Cass.' 'Dell.' She knows every name."
],
[
"nar",
"Pia goes with her, without being asked, with the water bottle. The gold take water from a fourteen-year-old Saltgate girl in a soot-covered coat. None of them say anything about it."
],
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
"bg": "deep"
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
"R": "pia"
},
[
"nar",
"Pia sits down next to Dad with her arms folded."
],
[
"pia",
"I'm staying with him."
],
[
"a8_aran",
"Pia..."
],
[
"pia",
"Someone has to hand you the oil. You can't reach the can with your leg like that. And someone has to make sure you don't sing. You're going to sing, aren't you? I can tell."
],
[
"a8_aran",
"...I might sing a little."
],
[
"pia",
"Then I'm definitely staying."
],
{
"choice": [
{
"t": "\"Okay. Look after him.\"",
"note": "You let Pia stay with Dad at the edge as his lamp-hand. She took it very seriously.",
"steps": [
[
"me",
"Okay. Look after him. Every lamp."
],
[
"pia",
"Every lamp. Rule one. You come home. Look up and you'll see us."
]
],
"set": {
"a15_pia_lamp": 1
}
},
{
"t": "\"No. Come with me.\"",
"note": "You told Pia to come with you. She said no. For the first time, she was right to.",
"steps": [
[
"me",
"No. You come with me. Rule one. I keep you where I can see you."
],
[
"pia",
"...No. You need to see HIM. To come back. If I'm with you, you'll look at me, and forget to look up. I know you."
],
[
"nar",
"{N} opens his mouth to argue. She's right. He closes it again."
],
{
"set": {
"a15_pia_lamp": 1
}
}
]
}
]
},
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
"{N} kneels by the hole and looks down. Under the waterfall, the Deep is a huge round cave of light, gold at the edges. And in the middle, a darkness, growing. Not shadow. Empty. Like a hole cut in a painting."
],
[
"nar",
"Every few seconds, a little more of the gold at the edge goes grey. Then dark. Like a lamp being turned down, one notch at a time."
],
[
"think",
"That's her. Drinking. Every second. And what's left behind doesn't heal. It just stops."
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
"area": "deep",
"tier": 50,
"mission": "protect",
"waves": [
[
[
"lampless",
28
],
[
"bat",
22
]
],
[
[
"deepeel",
20
],
[
"weigher",
16
]
],
[
[
"taker",
8
],
[
"lampless",
20
]
],
[
[
"goldguard",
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
"area": "deep",
"tier": 50,
"mission": "boss",
"waves": [
[
[
"lampless",
20
],
[
"goldguard",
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
"bg": "deep"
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
{
"if": "a14_asked_o",
"then": [
[
"me",
"Magistra. The weight on Scale Seven. The O. Whose was it?"
],
[
"nar",
"Orrel's face, made half of water now, flickers. For one second she's just an old woman, very small, very far away."
],
[
"a9_orrel",
"...Stop asking me that."
],
[
"think",
"It's the only thing she can still hear. That question."
]
],
"else": [
[
"think",
"She's been talking to herself for sixty years. In letters. To people she never touched."
]
]
},
[
"nar",
"{N} looks up. Far, far above, through the waterfall, at the edge of the broken floor, there's a line of tiny yellow lamps. Steady. Every twenty steps. And next to them, two figures, one big, one small, waving."
],
[
"think",
"There they are. That's the way home."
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
"He thinks about the sewer. The smell. The drip. Bran counting. The stone face with no ear. Fourteen and terrified and E-minus, pushing everything he had into one point in the air, because a slime was coming and he didn't know any other way."
],
[
"think",
"I didn't know what it was. I just knew I had to pull things toward me. Because nothing ever came toward me on its own."
],
[
"think",
"Now forty thousand things came toward me. On their own. Because they were asked."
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
[
"nar",
"All the pinches inside her feel it. Four hundred thousand pinches of four hundred thousand people. Gold and brass and tin and iron. Every one of them was taken. None of them was ever asked."
],
[
"nar",
"And now, for the first time, something is offering them a way home. Not pulling. Leaning. Like an open door with a light on."
],
{
"music": "boss"
},
{
"battle": {
"id": "c94b1",
"name": "Undertow",
"area": "deep",
"tier": 50,
"mission": "boss",
"waves": [
[
[
"lampless",
24
],
[
"goldguard",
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
