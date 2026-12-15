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
"lives": true,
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
"lives": true,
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
[
"nar",
"Near the front of the crowd, a boy with stitches still healing on his forehead is standing very still, looking from face to face. Oska. He came over on the Steady. He doesn't run. He doesn't shout. He just looks, and looks, like he's afraid that if he calls her name and she doesn't answer, it'll be true."
],
[
"nar",
"Then something small and fast comes through the crowd at knee height, shoving people out of the way, and hits Oska in the stomach so hard he sits down on the dock. A girl. Nine. Hair like a broom. She's got her arms round his neck and she's biting his shoulder through his jacket, not hard, the way puppies do."
],
[
"nar",
"Oska sits on the wet stone with his sister biting him and cries like a baby. Nobody laughs. Half the dock is doing the same thing."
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
[
"nar",
"Later, the girl tells {N} her name is Nell, and that she's eleven now, and that she's lit four hundred and twelve lamps every night since the day the singer sailed, and that some nights she cried doing it, and some nights she sang the bad song because it made her feel less alone, and that she never missed one. Not one. Not even in the storm."
],
[
"crowd",
"He told me somebody's always looking at them. I didn't believe him. I did it anyway. In case."
],
[
"me",
"He was right. I was looking. From the ship, the night we sailed. I saw the bottom row light up all at once."
],
[
"nar",
"Nell looks at him for a long time. Then she nods, slowly, the way the Row nods at something that matters."
],
[
"crowd",
"...Good. Then it counted."
],
{
"L": "me",
"R": "a10_seren"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia comes down the gangplank behind him and stops dead. She's never seen Calder. She's heard about it every night for a year. The cliffs. The chains. The gold houses in the clouds. She looks up and up and up until she has to hold her hat on."
],
[
"pia",
"It's so tall. Why would anyone build a city that tall? You'd have to walk up a thousand steps to borrow a cup of sugar."
],
[
"me",
"Nine hundred. And gold doesn't borrow sugar. Iron carries it up."
],
[
"pia",
"...That's stupid."
],
[
"me",
"Yeah. That's what Lio said. The first week."
],
[
"nar",
"Down on the dock, three of the iron kids from the Saltgate, Ada and Bo and Wren, who came over on the Steady with their parents, are standing in a little huddle, staring at the Row. Their old home. Bo is holding Ada's hand. He'd never admit it."
],
[
"nar",
"When Dad comes back up the gangplank, his eyes are red. He's holding the oil can. Nell gave it back to him. Then he gave it back to her. Then she gave it back again. In the end they both held it, at the same time, and agreed to share."
],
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
"Not a gold one. The one inside. The one that says what everything weighs. It's gone. I keep reaching for it, like a step that isn't there. I look at a person now and I just see a person. It's terrifying. I think it's better."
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
"The Vanguard breaks. Their captain is dead in the front of the charge, with half the charge dead around him. Some of the gold run. The rest drop to their knees where they are and take their weights off and just look at them."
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
"One of the gold who stayed is a young man with a bleeding lip, sitting on the stones with his weight in his lap. Seren kneels in front of him. She doesn't say anything clever. She just takes his hand and turns it over and looks at the cut on his knuckles."
],
[
"a10_seren",
"You'll want that cleaned. The Row has a woman who does it with lamp oil. She'll talk the whole time. Let her. It helps."
],
[
"crowd",
"...Miss Gald. What happens to us now?"
],
[
"a10_seren",
"I don't know. Nobody does. I've been not knowing for nine days. You get used to it."
],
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
[
"nar",
"They sit by the fire a long time after that. Seren eats soup out of a tin mug, the way the Row does, and doesn't complain about it. She's got a scar on her chin that wasn't there in the spring. She catches {N} looking."
],
[
"a10_seren",
"Day four. A gold I trained with. He didn't want to hit me. He did anyway. Then he cried. Then he came over to our side. It's been that kind of week."
],
[
"me",
"Are you all right?"
],
[
"a10_seren",
"...Nobody's asked me that in seventeen years. Not once. Ask me again when this is over. I'll have a real answer then."
],
[
"nar",
"Late, when the fire's burning down, Seren falls asleep sitting up, with her sword across her knees and her head on {N}'s shoulder. He doesn't move. He sits there until the fire's out and his arm's dead, looking at the lamps down the Row, and at the dark mouth of the shaft, and doesn't move at all."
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
"Below him, the whole Row is lit. Forty thousand lamps on forty thousand doors. Nell went round them all at dusk with her oil can, Pia beside her, the two of them talking non-stop like they've known each other for years. They have the same walk. Dad noticed it straight away and had to go and sit down."
],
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
"{N} holds out his hand and they come. One by one. He doesn't take. He can't take. Orrel took the part of him that could. He can only hold his hand open and let people decide."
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
"A woman with a baby asks if the baby can give. {N} doesn't know. The baby grabs his finger, hard, the way babies do. Something warm and tiny and absolutely certain goes into his hand. The woman bursts into tears. So does {N}, a bit. He blames the smoke from the fire pits. Nobody believes him."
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
"Rhee's family comes in the middle of the night. His wife with her inky fingers. The two older children. And Mira, in her nightdress and coat, with the wooden SALTGATE weight round her neck."
],
[
"nar",
"Mira puts her hand in {N}'s. A tin spark. Small and bright and very determined. She frowns at it as it goes, like she's checking it does what it's told."
],
[
"crowd",
"I gave you my lucky weight. Now I'm giving you my spark. You'd better win. That's two things."
],
[
"me",
"That's a lot. I'll try."
],
[
"crowd",
"Don't try. Papa says trying is what brass says when it's not going to."
],
[
"nar",
"Behind her, Rhee goes very red. His wife laughs out loud. Rhee doesn't argue. He puts his own hand in {N}'s, the brass spark of an Envoy who has learned to swim, and gives without a word."
],
[
"nar",
"Then Ossery. Huge, careful, kneeling so he's level. His spark is slow and heavy, like a cart going downhill. 'Impossible to stop,' Isolde had said about him once. It goes into {N}'s hand and sits there, solid as a stone."
],
[
"a8_ossery",
"Eleven years, I hoped I'd never hit iron. Now I'm giving to it. That's a good end to a story, champion. I'd like to see the next one."
],
[
"nar",
"Near dawn, Sabe comes last. She unwraps her iron weight, the one she's kept in cloth for twenty years so it wouldn't clink. She takes it off her neck. She puts it down on the stone at her feet. Then she holds out her hand with a spark in it."
],
[
"a9_sabe",
"Never been asked before. Not once in forty-one years. ...It feels like being a person."
],
[
"nar",
"She says it gruffly. She holds her hand over his for a long time before she lets go of the spark. Like she's checking he's real."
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
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio comes after Sabe. He's been at the back of the queue all night, on purpose. He holds out his hand and stops."
],
[
"a8_lio",
"I gave my mum's light to the Taker. Not on purpose. They took it from her when she died. I've always thought, that's the one thing nobody ever gave on purpose in my family. Nobody ever got asked."
],
[
"a8_lio",
"So I'm asking myself. And I'm saying yes. For her too."
],
[
"nar",
"His spark is tin-coloured and bright and shaking a bit. It goes into {N}'s hand and sits next to Mira's, the two tin lights side by side, like they know each other."
],
{
"L": "me",
"R": "a9_sabe"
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
"It hangs over the shaft like morning mist, gold and silver and iron-grey and tin-bright, all mixed up. Forty thousand colours. People on the Row stand in their doorways and look up at it with their mouths open. Most of them have never seen their own light from the outside before."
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
"L": "me",
"R": "a10_seren"
},
[
"a10_seren",
"So. We go down. Two thousand steps. Through the broken floor. Into the Deep, where she is. And then?"
],
[
"me",
"I don't know yet."
],
[
"a10_seren",
"...You came all this way without a plan?"
],
[
"me",
"I came with forty thousand people's sparks and a bad song. Penhallow did the maths. Marrow did the counting. I just turn up."
],
[
"nar",
"Seren stares at him. Then she laughs. Properly. The way she laughed on Scale Eight, on her back in the sand. Then she gets up and goes to sharpen her sword, still laughing, shaking her head."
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
[
"nar",
"Behind him on the gangplank, Grell, holding his good hat on with one hand in the wind off the cliff. Mrs Fenn in her chair, which Bran is carrying, and complaining about. Quill with a folding table under his arm and a fresh book. Wex with a tray. Odile with a list. Calloway, last, very green, holding the rail."
],
[
"calloway",
"I'd like it noted that I've been sick four times. Once on Mr Grell's shoes. He was very gracious about it."
],
[
"a6_grell",
"I've had worse on them. I've been a councillor for twenty years."
],
[
"nar",
"Mrs Fenn gets off the ship, looks up at the cliffs of Calder, at the chains, at the forty thousand lamps, at the gold houses in the clouds. She sniffs."
],
[
"a1_clerk",
"Very tall. Very showy. I bet their filing's a mess."
],
[
"nar",
"Then she walks straight past the gold guards at the bottom of the steps, sits down at the foot of Iron Row in her own chair, which Bran has put down there for her, takes out her biscuit tin, and starts handing biscuits to iron kids. Within ten minutes she has a queue. Within twenty, she knows all their names."
],
{
"L": "me",
"R": "quill"
},
{
"L": "me",
"R": "corin"
},
[
"me",
"Is Mom...?"
],
[
"corin",
"Furious. Proud. Ironing. She ironed the same tablecloth for an hour after Pia's barrel note. Then she went to the Hall and gave a pinch at the table and told Quill to write 'For both of them' after her name. He did."
],
[
"corin",
"Isolde's sleeping on the wall. In Penhallow's old chair. She's timed the tide every hour for five days. She says if anyone asks, she's fine. That means she isn't. Come home soon, Vey."
],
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
[
"nar",
"Mrs Fenn sets up next to Quill with a second book. She writes names on the left and little notes on the right, the way Lio did on the ship. 'Likes the colour blue.' 'Has a cat called Weight, as a joke.' 'Very nervous. Gave anyway.' Quill tells her it's not regulation. She tells him she's seventy-four and can do what she likes."
],
[
"nar",
"Grell carries water up and down the queue with the iron kids, pole across his shoulders, two buckets. Every time he passes the gold houses, he looks up at them. He doesn't say anything. He doesn't have to."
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
"The fisherman stands there with his hand on the blue felt for a long time. The whole queue waits behind him. Nobody pushes. Then he says, quietly: 'Pell. Like the old man who gave my cousin a room, over the sea.' Quill writes it down. Pell. Then he says thank you. The fisherman walks away saying it to himself. Pell. Pell. Like he's trying it on."
],
[
"nar",
"{N} watches the queue for a while from the steps above. Iron. Tin. Brass. A few gold, at the very back, standing in line for the first time in their lives behind people who used to carry their water. A gold woman with pearls gets to the table. Quill asks her name. She says it. He writes it. Then he says thank you. Exactly the same way he said it to the fisherman. Exactly the same. She stands there for a moment, like she's waiting for more. There isn't any more. That's the point."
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
"Seren climbs the nine hundred steps with {N} beside her. She hasn't been up them since the day she put her sword in Scale Seven. Every terrace, gold people stand in doorways and watch her pass. Some turn away. Some don't. One old woman, gold to the bone, with pearls, steps out of her door and bows. Not to {N}. To Seren."
],
[
"a10_seren",
"That's my old piano teacher. She hated me. I was terrible."
],
[
"me",
"She's bowing."
],
[
"a10_seren",
"...I know. I don't know what to do with that. Keep walking."
],
[
"nar",
"At the top of the steps, the Gold Council waits in a line. Nine old men and women in white and gold, with the biggest weights in Calder round their necks. Behind them, the Weighing House, and the window at the top where Orrel used to stand and watch."
],
[
"a10_seren",
"They taught me history. Manners. How to stand. Which fork. ...None of them ever asked me what I wanted for my birthday. Not once. I didn't know you were supposed to."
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
"The Council goes down. Eight of the nine old people are dead on the steps in their gold robes, burned through, their big weights rolling down the stairs. The oldest is still breathing, just. Seren kneels in front of him. She takes his gold weight gently off his neck."
],
[
"nar",
"Nobody cheers. Iron Row has come up the nine hundred steps behind them, the first time in four hundred years, and they stand on the top terrace in their grey jackets with their crowbars, looking at the eight dead on the stones and the one still breathing. Nobody laughs. They just look. It's the last thing the Gold Council ever gets. Being looked at."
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
[
"nar",
"He nods, like that's fair. Then he breathes out and doesn't breathe in again. Seren holds his hand until it goes cold."
],
{
"choice": [
{
"t": "Lay their weights on Quill's table.",
"set": {
"a15_council_give": 1
},
"note": "You had the Gold Council's nine weights laid on Quill's table, for Iron Row to see.",
"steps": [
[
"me",
"Take their weights down to Quill's table. All nine. Let the Row see what they wore."
],
[
"nar",
"Seren carries them down herself, nine heavy gold weights on one cord. Quill writes nine names in the Giving Book, the names they had before the gold. Nobody asks him to. He just does it."
]
]
},
{
"t": "Lock their weights in the Weighing House.",
"set": {
"a15_council_lock": 1
},
"note": "You had the Gold Council's weights locked in their own Weighing House, with their scales.",
"steps": [
[
"me",
"Lock their weights in the Weighing House. With their scales. They can stay with what they loved."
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
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio sits down on the top step of the Weighing House, where a year ago he took off his tin weight and threw it into the clouds. He looks down at the nine hundred steps, at the queue for Quill's table winding all the way down the cliff to Iron Row."
],
[
"a8_lio",
"When I was six, I stood on that scale in there. Everybody watched. The arm went up a little bit. Tin. The man in the gold robe gave me a weight and said, 'Go down to the sixth terrace.' I went. I never came up again until you."
],
[
"a8_lio",
"Now look. There's a man with a blue cloth and a book halfway down the cliff, asking everybody their names. Even the ones with numbers."
],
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
"The Gold Council came down to take the Row back. Seren talked first. Then they died on their own steps. She held her old teacher's hand till it went cold."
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
"At the top of the shaft, Corin shakes everyone's hand. He doesn't make a speech. Sabe gives Dad a lamp, the one from her own door. Quill gives Hanne a fresh notebook. Mrs Fenn gives everyone a biscuit, and makes them eat it in front of her, and checks."
],
[
"nar",
"Then they go down. One lamp every twenty steps. Teo's moss still on the walls from last time, soft and green and glowing. Dad touches every lamp. He says hello to each one, quietly, by number."
],
[
"a8_aran",
"Three hundred. Four hundred. That's where I sat my first winter. ...Six hundred and eleven. Drips. Bring a hat."
],
[
"hanne",
"You know the map off by heart."
],
[
"a8_aran",
"I am the map. Half of it's my handwriting."
],
[
"nar",
"At step one thousand three hundred and forty, Dad stops and puts his finger to his lips. Everyone stops. In the quiet, they can hear it. Breathing. Slow and deep, from somewhere inside the rock. 'Something breathes here. Do not stop,' says the old map."
],
[
"a8_aran",
"Four hundred years it's been breathing. Nobody knows what it is. Nobody's ever stopped long enough to find out. We're not going to be the first."
],
[
"nar",
"They don't stop. But Teo, at the back, puts his hand on the rock as he passes, very gently, the way he'd pat a sleeping dog. A little moss grows there. The breathing doesn't change. Maybe it likes it."
],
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
"He says it in her voice. Exactly her voice. It echoes up the shaft and down it, and for a second everyone on the stair goes cold, because it sounds so much like she's there, leaning on the wall, counting."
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
"Hanne stands at the white line for a long time after Teo goes through. Then she takes off her glove and puts her own hand where his was. Flat. On the stone where Marrow held the shaft."
],
[
"hanne",
"Forty-two."
],
[
"nar",
"She says it so quietly only {N} hears. Then she puts her glove back on and climbs through."
],
[
"nar",
"Seren watches all of it from the back. She's never seen anyone mourn on the Row before. In the Weighing House, when gold died, they took the weight off the body and put it in a box and wrote the number in a book. That was all."
],
[
"a10_seren",
"...Who was she?"
],
[
"me",
"She counted us. Every landing. Every time. She said nobody counted her when she was new."
],
[
"nar",
"Seren looks at the white line for a long time. Then, very awkwardly, like she's never done it before, she puts two fingers on the stone, next to Hanne's handprint. 'Counted,' she says, quietly. Teo, on the other side of the gap, hears it, and nods."
],
[
"nar",
"Then he climbs through the gap. Everyone does. {N} counts them through out loud. Seven. All through."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"On the other side of the gap, Teo is waiting. He's counting. He counts every one of them as they come through. Out loud. Like she would."
],
[
"teo",
"One. Two. Three. Four. Five. Six. Seven. Eight. ...Eight. All out. Good."
],
[
"nar",
"His voice cracks on the last word. He doesn't stop. He just says it again, louder. 'Good.' Then he turns and goes on down, Marrow's spear lighting the stair in front of him."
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
"nar",
"Teo is breathing hard, leaning on Marrow's spear. The spear is glowing in his hand, brighter than it ever did for him before. He looks at it, surprised. Then he looks back up the shaft, toward step nine hundred and twelve."
],
[
"teo",
"...She's helping. I think. Or I'm just tired. Either way."
],
[
"nar",
"Nobody argues. Pia reaches out and touches the spear, once, very lightly, as she passes. So does Hanne. So does Seren, who never met her. It's the Row's way. Nobody had to teach it to them."
],
[
"a8_aran",
"On the Row, we say the chain remembers everyone who ever held it. Maybe spears are the same."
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
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Sabe walks next to Dad on the long stretch between thirteen and fourteen hundred, where the stair is only wide enough for one, and then for two, and then for one again. She doesn't talk. She never talks on the stair. But at the lamp that always goes out, the one at fourteen hundred, she stops and relights it herself, with her own match, before Dad can."
],
[
"a9_sabe",
"Nine days you weren't here. I did your lamps. All the way down. Every one. Don't look at me like that."
],
[
"a8_aran",
"...I'm not looking at you like anything."
],
[
"a9_sabe",
"You are. You've got the face. The singing face. Don't you dare."
],
[
"nar",
"He doesn't sing. But he hums, very quietly, for the next hundred steps, and Sabe pretends she can't hear."
],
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
"nar",
"Dad looks at the word for a long time. Then he puts his hand on it. His big rough lamp-man's hand, over his daughter's small careful letters. He doesn't say anything. He doesn't need to."
],
[
"nar",
"Lio takes the knife from {N}. The bone-handled one. He kneels by the step and, under MAREN and {N} and PIA and ARAN, and Pia's HOME, he scratches one more word, carefully, in Calder letters. Nobody asks what it says. Later, Pia asks him privately, and he tells her, and she goes very red and doesn't tell anyone. It says LIO. Just that. A name, where his weight used to be."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne sits on step one thousand with her new notebook from Quill. NOTEBOOK 15. She writes for a long time. When {N} looks over, it isn't numbers. It's a letter. 'Dear Mum. I am on step one thousand of a shaft that goes to the bottom of the world. I've been counted forty-three times. If I don't come back, my maps are under the bed. The good ones are in the sock drawer. Love, Hanne.'"
],
[
"hanne",
"Don't read over my shoulder."
],
[
"me",
"Sorry."
],
[
"hanne",
"...You can read the last line. That's the important one."
],
[
"nar",
"The last line says: 'P.S. I'm not scared. That's a lie. I'm writing it down anyway.'"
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
"The air is so bright it hurts. Hanne's pencil isn't glowing now. It's burning, very faintly, at the tip, and she has to keep licking her thumb and pinching it out. Teo's moss doesn't grow here. It just turns to gold dust the moment it touches the rock."
],
[
"a8_aran",
"This was the most beautiful place I've ever seen. Last time. Look at it now. It's like a house with all the windows smashed."
],
[
"nar",
"Lio stands at the edge where the glass used to be. The last time he was here, he knelt down and his breath turned gold for one second, and he thought it was his mum. He looks down now at the waterfall, roaring away into the dark, and his face goes very still."
],
[
"a8_lio",
"If she was down there... she's going too. Isn't she. With everything else."
],
[
"me",
"Not if we stop it."
],
[
"nar",
"Lio nods. He doesn't cry. He takes out his list, the one from the ship, two thousand and six names with little notes, and folds it very small and puts it inside his shirt, against his chest. Like Teo with Marrow's book. Like {N} with Calloway's letter. Everybody down here is carrying somebody."
],
[
"a8_lio",
"...Then stop it. Please. I never got to say goodbye."
],
[
"nar",
"Through the hole, there's light falling. Not water. Light. A waterfall of it, pouring down from every side of the broken glass into the dark below, roaring like the sea in a storm. It's the most beautiful thing {N} has ever seen. It's also the saddest. It's going the wrong way."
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
"nar",
"Three hundred gold guards in a ring around the hole. Each one standing perfectly still, hands at their sides, eyes open, staring at nothing. Threads of light run from their chests to Orrel in the middle of the waterfall, thin as hair, glowing. Like the pipes. Like the chains. Like the old Measuring lamps under a city two hundred years ago."
],
[
"a10_seren",
"She's using them as drinkers. Her own guard. They came down here because they loved her."
],
[
"a9_orrel",
"Mr Vey. You came. Half empty, I thought. You're not. Who filled you?"
],
[
"nar",
"She looks at his hand. At the light in it. All the colours. Gold, brass, tin, iron. Mom's yellow lamp spark. Dad's steady one. Mira's bright tin. A baby's."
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
"a9_orrel",
"Saltmere asked. Your city asked, for a few months. Calder asked once, four hundred years ago, before I was born. And every time, people stopped coming. Got busy. Forgot. And every time, something drowned."
],
[
"me",
"Then you remind them."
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
"me",
"You were tin. Once. Your mother did laundry. You told me. On my step."
],
[
"nar",
"Orrel's face changes. Not much. A flicker. Like something moving under ice."
],
[
"a9_orrel",
"I was tin for six years. Then I was Weighed again, and again, and again, every year, and every year I was a little heavier than they expected. Gold at twenty. I never stopped climbing. I never once looked down. If you look down, you remember the laundry."
],
[
"me",
"My mom says looking down is how you know where your feet are."
],
[
"a9_orrel",
"...Your mother sounds like mine."
],
[
"nar",
"For a second, the waterfall seems to slow. Just a little. Like someone has put their thumb over the end of a hose. Then Orrel closes her eyes, and it roars again."
],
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
"nar",
"{N} is already running. Seren grabs him by the back of the coat and hauls him round to face her. Her eyes are very bright."
],
[
"a10_seren",
"He's breathing. I can see him breathing. Look at the gold. Look at the ring. The threads are snapping. If they all snap at once with nobody there, three hundred people fall in the hole. Your father would tell you to help them. You know he would."
],
[
"nar",
"She's shaking. She's holding on to {N}'s coat with both hands. It isn't clear who's holding up who."
],
[
"nar",
"Then she lets go, and turns, and runs to the ring, and {N} runs after her."
],
[
"nar",
"{N} looks at Dad. Dad, on his back on the rock, lifts one hand. Thumb up. Then points. At the ring. At the gold."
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
"a10_seren",
"Iver. Iver, look at me. It's Seren. You owe me three silver from cards. You're not allowed to die until you pay."
],
[
"nar",
"A gold guard with a scar through his eyebrow opens his eyes. He stares at her short hair. Her dented armour. The iron people behind her."
],
[
"crowd",
"...Seren? You look terrible."
],
[
"a10_seren",
"I know. I've never felt better. Can you stand? Lean on the iron girl. She's stronger than she looks. Everyone down here is."
],
[
"nar",
"Pia goes with her, without being asked, with the water bottle. The gold take water from a fourteen-year-old Saltgate girl in a soot-covered coat. None of them say anything about it."
],
[
"nar",
"Dad sits against the rock with his leg out in front of him at an angle legs aren't meant to go. He's very white. He's looking at {N}, not at his leg."
],
[
"a8_aran",
"Don't come over here. Don't you dare. I'm fine. Go and help the gold. That's what you're for. You've got their sparks in your hand too, somewhere. From the queue. I saw some of them in it."
],
[
"nar",
"By the time the last gold guard is pulled back from the edge, there are three hundred of them sitting on the rock in rows, wrapped in iron jackets, shivering. Sabe walks along the line handing out water from a skin. Nobody in the history of Calder has ever seen iron give water to gold. The gold don't know what to say. Most of them say thank you. They've never said it to iron before. It comes out strange, like a word in another language."
],
[
"a9_sabe",
"Don't thank me. Thank the boy. He's the one who's going to jump down that hole in a minute. Somebody has to say thank you to him before he does something that stupid."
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
"He says it lightly. But his face is grey with pain, and his hands are shaking as he strikes the match. {N} kneels down next to him. He doesn't know what to say. Dad does it for him."
],
[
"a8_aran",
"When you were four, you used to wake up in the night and shout for me. Not your mother. Me. Because I'd always say the same thing. Do you remember what?"
],
[
"me",
"...No."
],
[
"a8_aran",
"'I'm here. Look for the lamp.' And I'd light the little one by your bed. And you'd look at it and go back to sleep. Every night. For a year."
],
[
"a8_aran",
"So. I'm here. Look for the lamp. That's all you have to do."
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
"{N} helps him with the lamps. They work together, the way they did on the Row the morning after Marrow. Trim. Light. Set. One every few steps along the edge of the hole, curving round in a line, until there's a little path of yellow light all the way round the broken floor."
],
[
"a8_aran",
"When you look up from down there, you won't see the rock. You won't see the shaft. It'll all be light. You'll only see these. Small. Yellow. Not like the Deep. That's how you'll know which way is up."
],
[
"me",
"What if they go out?"
],
[
"a8_aran",
"Then I'll light them again. That's my whole job. That's been my whole job my whole life. I'm very good at it."
],
[
"nar",
"{N} sits back on his heels and looks at the line of lamps. Little yellow lights on black rock, curving round the edge of a hole full of roaring gold. They look ridiculous. They look like the bravest thing he's ever seen."
],
[
"pia",
"They look like the kitchen lamps you hung on the Saltgate. The night before the fleet."
],
[
"a8_aran",
"That's the idea, love. Same lamps. Same job. Bigger hole."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo kneels down by Dad's leg and puts his big green hand on it, very carefully, above the break. Moss grows. Soft. Thick. It wraps the leg like a bandage, holding it straight. Dad hisses, then sighs."
],
[
"a8_aran",
"...That's better. That's much better. Where did you learn that?"
],
[
"teo",
"My nan. She did it for the dog. The dog was fine."
],
{
"L": "me",
"R": "a8_aran"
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
[
"nar",
"Lio sits down on Dad's other side. He doesn't say anything. He just starts unpacking lamps from the bags, lining them up on the rock in a row, checking the wicks, the way Dad showed them all on the boat. Pia hands him the oil. Their fingers touch. Neither of them looks at the other."
],
[
"a8_aran",
"...Ah. Well. That's another thing your mother's going to kill me for."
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
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo kneels by the edge of the hole and looks down into the light. He's been very quiet since step nine hundred and twelve. He takes Marrow's book out and holds it over the hole for a second, like he's showing it to someone. Then he puts it back in his shirt."
],
[
"teo",
"She'd count us now. Before we went down. So I'm doing it."
],
[
"nar",
"He counts. Out loud. {N}. Seren. Sabe. Hanne. Lio. Teo. Then he looks back at the lamps on the edge. Dad. Pia."
],
[
"teo",
"Eight. All here. Good."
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
"hanne",
"If it gets faster, less. If something happens down there, more. I can't tell. Nobody can. There's no map for this. I checked."
],
[
"nar",
"She holds up the old shaft map, the iron one, four hundred years of notes. At the very bottom, below the last step, there's only one word, in a hand nobody knows. 'Here.' Then nothing. Hanne looks at it for a long time. Then she takes out her burning pencil and writes, underneath, very small: 'We came.'"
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
"{N} looks down into the light for a long time. Seren comes and stands next to him, looking too."
],
[
"a10_seren",
"If you go down there and don't come back, I'm going to be furious."
],
[
"me",
"You'd get over it."
],
[
"a10_seren",
"No. I wouldn't. I've never been furious at anyone before. Only scared of them. I'd like to try being furious, at least once, at someone who deserves it. Don't make it you."
],
[
"nar",
"Hanne sits down by the lamps and starts drawing. Not a map. A picture. Dad against the rock with his mossy leg. Pia with the oil can. Lio with a lamp in each hand. The little yellow line curving round the hole. She draws fast, the way {N} told her to on the barge, a year ago, before her memory could start lying."
],
[
"hanne",
"In case. Somebody should have this one. Even if it's only me."
],
[
"nar",
"She tears it out and gives it to Dad. Dad looks at it for a long time. Then he folds it along the middle, carefully, and tucks it inside his shirt, next to the drawing of {N} asleep on the Tuesday sheets."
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
"nar",
"Sabe is on one knee at the edge of the lamp line, her iron weight unwrapped, her crowbar bent. Teo is next to her, moss growing on his knuckles where he hit the dark. Behind them, Dad and Pia and Lio have not let a single lamp go out. Not one."
],
[
"a9_sabe",
"Iron holds. That's what we do. Go on, boy. We'll hold."
],
[
"nar",
"Then she looks at Dad. Dad, with his broken leg, a lamp in each hand, still humming. She shakes her head."
],
[
"a9_sabe",
"Fourteen years I worked next to you, Aran. You were the worst singer on the Ninth Chain. You're the worst singer at the bottom of the world, too. ...Don't stop."
],
[
"a10_seren",
"I'm coming down with you."
],
[
"me",
"Seren..."
],
[
"a10_seren",
"She raised me. She taught me to read. Whatever she is now, she's still the only mother I ever had. I'm not letting you go down there and talk to her without me. You'd say something nice and she'd eat you alive."
],
[
"nar",
"Dad looks at Seren. Then at {N}. Then he nods, very slightly, the way lamp-men nod across a dark street."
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
[
"nar",
"{N} stands at the edge of the hole. Below him, the waterfall of light, roaring down into the dark. Behind him, a line of small lamps in the rock, and a man with a broken leg and a girl with an oil can, humming."
],
[
"think",
"Look for the lamp."
],
[
"nar",
"He steps off the edge."
],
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
"{N} falls a long way. Then he isn't falling. He's floating, the way you float in the sea on a warm day, on your back, looking up. The light holds him. It's warm, and very old, and very tired, and it knows him. He can feel it remembering him. A baby in a jar. A boy in a sewer. A hand on the glass."
],
[
"think",
"Hello again."
],
[
"nar",
"Somewhere far above, very small, there's a line of lamps. Steady. Yellow. One of them is moving a little from side to side, like someone is waving it."
],
[
"nar",
"Seren lands next to him, hard, on her knees, on nothing. She stands up slowly. She looks round at the light. Her short hair lifts like it's underwater."
],
[
"a10_seren",
"...It's warm. I thought it would be cold. She always said the Deep was cold. That it didn't care about anyone."
],
[
"me",
"She was wrong. It cares. It's just very tired."
],
[
"nar",
"Around them, in the light, there are shapes. Faint. Moving. People. Thousands. Millions. Everyone who ever lived on any shore, going round and round in the light like leaves in a river. Some of them turn to look. A woman in an apron. A man with a lamp pole. A girl, about nine, with a blue door behind her."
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
"a9_orrel",
"Saying yes is a luxury. For people with time. The Deep doesn't have time. I've done the maths, Mr Vey. For sixty years. Every night. Asking doesn't scale."
],
[
"think",
"Penhallow did the maths every night too. He got a different answer. Because he put the people in the sum. She just put the light."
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
{
"choice": [
{
"t": "\"What was your mother's name?\"",
"note": "In the Deep, you asked Orrel her mother's name. She answered before she could stop herself.",
"steps": [
[
"me",
"What was your mother's name? The laundress. In the yard like ours."
],
[
"nar",
"Orrel's face goes still. All of it. Even the parts made of water."
],
[
"a9_orrel",
"...Hessa. Hessa Orrel. Tin. She folded the Magistra's sheets. She was very good at corners."
],
[
"nar",
"She stops. She looks surprised, like someone who's opened a drawer they thought was empty. For a second, just a second, she isn't drinking. The light at the edges flickers brighter."
],
[
"think",
"That's it. That's the bit she can't weigh."
]
],
"set": {
"a15_hessa": 1
}
},
{
"t": "Say nothing. Look for the lamps.",
"note": "In the Deep, you said nothing to Orrel. You looked up for Dad's lamps instead.",
"steps": [
[
"nar",
"{N} doesn't answer her. There's nothing to say that she hasn't already weighed and put on a shelf. He looks up instead."
]
]
}
]
},
[
"nar",
"Seren is standing very close to him. Her sword is out, but she's not holding it like she's going to use it. She's holding it like a kid holds a toy in the dark. Her eyes haven't left Orrel's face once."
],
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
"nar",
"Fourteen years old. Forty a night. A slime the size of a dog in Culvert Nine, and his hornets bouncing off it, and Bran yelling. And then, without thinking, he'd pulled. Not pushed. Pulled. A tiny ball of light that sucked in everything round it and then burst. He'd called it Undertow later, because Hanne said every trick needs a name or it doesn't know it's real."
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
"It's small. Smaller than any spark he's made since the sewer. A little knot of light, sitting in the middle of his palm, quiet. And inside it, forty thousand sparks. Mom's lamp spark. Dad's. Pia's. Mira's tin one. Ossery's heavy one. The baby's. Sabe's, on top, the last one, iron and fierce."
],
[
"nar",
"He doesn't push them. He asks them. One question, without words. 'Will you help?' And every one of them says yes. He can feel it. Like a whole street at night, in pyjamas, putting their hands up."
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
"L": "me",
"R": "a10_seren"
},
[
"a10_seren",
"What do you need?"
],
[
"me",
"Time. And for her not to notice."
],
[
"a10_seren",
"...I've been the thing she notices for seventeen years. I can do that."
],
[
"nar",
"And Seren walks forward, alone, into the light, with her sword down and her short hair burning gold at the tips. She stands in front of Orrel and says, very clearly, the way you'd say it to a teacher: 'Magistra. I'd like to tell you what I think everything weighs.'"
],
[
"nar",
"Orrel turns. For the first time in sixty years, she listens to somebody else."
],
{"panel":[{"bg":"deep","who":"me","side":"l","fx":"sparks","px":0.74,"py":0.45,"cam":"in","cap":"A tiny point of light. Inside it, forty thousand sparks."},{"bg":"deep","who":"a10_seren","side":"r","fx":"gold","cap":"Seren walks forward, alone, into the light."},{"bg":"deep","who":"a9_orrel","side":"r","fx":"glow","cam":"in","cap":"For the first time in sixty years, she listens."}]},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"All the pinches inside her feel it. Four hundred thousand pinches of four hundred thousand people. Gold and brass and tin and iron. Every one of them was taken. None of them was ever asked."
],
[
"nar",
"{N} can feel them too. Through the Undertow. Little voices, not words, just feelings. A fisherman's pinch, tired. A child's, surprised. Ottile's. The woman who brought Dad sour apples. He met her light on the shaft stairs, a year ago. He'd know it anywhere."
],
[
"think",
"You never got asked either. Any of you. Not once."
],
[
"nar",
"And then, so faintly he almost misses it, from somewhere deep inside the light Orrel took, one small voice that isn't a feeling. A woman's voice. Tired. Kind. Saying a name. Not his. Hers. 'Ana. Ana, come and help me fold.' And Orrel, in the middle of the light, flinches like she's been slapped."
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
{"panel":[{"bg":"deep","fx":"burst","cam":"shake","sfxw":"FWOOOM","sfxpos":"c","sfxc":"#ffd36a","cap":"The Undertow bursts. Every pinch she ever took, going home."}]},
[
"nar",
"She falls to her knees. Smaller. Just a woman. Old. Her edges still look like water."
],
[
"nar",
"Seren is beside her before {N} can move. Not with a sword. Kneeling. Holding Orrel's shoulders so she doesn't fall further. The Magistra looks up at the girl she raised. Her face is old now. Just old. A tired woman in white, with her hands shaking."
],
[
"a10_seren",
"I've got you. I've got you. I'm not letting go."
],
[
"a9_orrel",
"...You cut your hair."
],
[
"a10_seren",
"It got in the way."
],
[
"nar",
"Orrel almost laughs. It comes out as a cough. She looks down at her own hands, which are just hands now, old and spotted, the light running out of them like water out of a sieve. She looks surprised that they're hers."
],
[
"a9_orrel",
"I haven't seen my hands in forty years. I'd forgotten they had freckles. My mother had freckles."
],
[
"nar",
"Seren takes one of the freckled hands in hers. Holds it. Doesn't say anything. Orrel lets her."
],
[
"nar",
"Above them, very far away, the line of little yellow lamps is still there. One of them is still swinging from side to side. Somebody up there hasn't stopped waving."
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
