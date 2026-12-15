/* MEASURED - part a10: The Deep, chapters 62-68. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a10",
"cast": {},
"bosses": {
"a11_snapline": {
"name": "The Snapline",
"title": "A broken chain that learned to bite",
"draw": "spider",
"hp": 34400,
"dmg": 132,
"spd": 140,
"r": 42,
"s": 2.9,
"col": "#4a4a52",
"bul": "#d0d8ff",
"pat": [
"lunge",
"fan",
"summon:spider",
"lunge",
"ring",
"rain"
]
},
"a11_lampless": {
"name": "The Lampless",
"title": "Everyone they drained, in one body",
"draw": "wraith",
"hp": 35200,
"dmg": 134,
"spd": 100,
"r": 46,
"s": 3.2,
"col": "#6a6a70",
"bul": "#c8c8d0",
"pat": [
"ring",
"summon:wraith",
"spiral",
"slam",
"beam",
"summon:goblin"
]
},
"a11_drinker": {
"name": "The First Drinker",
"title": "Brass mouth on the Deep",
"draw": "golem",
"hp": 36000,
"dmg": 136,
"spd": 60,
"r": 48,
"s": 3.3,
"col": "#b8903a",
"bul": "#ffe0a0",
"pat": [
"beam",
"slam",
"rain",
"summon:knight",
"spiral",
"beam"
]
},
"a11_warden": {
"name": "The Shaft Warden",
"title": "Sent down to close the shaft. With you in it.",
"draw": "ogre",
"hp": 36800,
"dmg": 138,
"spd": 110,
"r": 40,
"s": 2.8,
"col": "#3a3a44",
"bul": "#e0e0ff",
"pat": [
"chase",
"slam",
"summon:knight",
"lunge",
"ring",
"beam"
]
},
"a11_gilded": {
"name": "The Gilded Guard",
"title": "The Magistra's own. Gold, all of them.",
"draw": "golem",
"hp": 37600,
"dmg": 140,
"spd": 90,
"r": 44,
"s": 3,
"col": "#c8a040",
"bul": "#fff0a0",
"pat": [
"slam",
"summon:knight",
"fan",
"beam",
"slam",
"ring"
]
},
"a11_harbour": {
"name": "The Harbour Chain",
"title": "The mouth of Calder, closing",
"draw": "drake",
"hp": 38400,
"dmg": 142,
"spd": 120,
"r": 46,
"s": 3.2,
"col": "#4a5058",
"bul": "#c0d0e0",
"pat": [
"rain",
"lunge",
"beam",
"summon:bat",
"spiral",
"slam"
]
},
"a11_hunter": {
"name": "The Hunter",
"title": "Re-chained, and sent after you",
"draw": "drake",
"hp": 39400,
"dmg": 146,
"spd": 135,
"r": 46,
"s": 3.2,
"col": "#5a3a3a",
"bul": "#ffb090",
"pat": [
"lunge",
"rain",
"beam",
"summon:wraith",
"spiral",
"lunge",
"ring"
]
}
},
"chapters": [
{
"id": "c62",
"act": 11,
"title": "Pulled Back",
"req": 50,
"blurb": "The sea goes the wrong way. Chains snap like strings across Iron Row.",
"steps": [
{
"title": "Pulled Back"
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
"The ship pulls away from Calder in the dark. Dad stands at the rail with both hands on it. He doesn't look back at the cliff. He looks forward, at the open sea, the way you'd look at a door you thought was locked."
],
[
"a8_aran",
"Fourteen years, I could see the sea every day. From the bottom of the cliff. I never once looked at it. If you look at it, you start thinking about the other side."
],
[
"a8_aran",
"Now look at it. It's enormous. I'd forgotten it was enormous."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"At supper, Dad sits at the long table in the officers' cabin with all of them. He holds his spoon like he's not sure he's allowed to. Hanne sits right opposite him with her notebook open, and before he's finished his first mouthful, she starts."
],
[
"hanne",
"How many lamps on the bottom row? How deep is the Ninth Chain? How many eels a year? What's the water temperature at the base of the cliff in winter? How did you count the days?"
],
[
"a8_aran",
"...Four hundred and twelve. Nobody knows. Too many. Cold enough to stop your heart. I scratched a line on the wall every night, and every hundred lines I drew a little lamp."
],
[
"nar",
"Hanne writes it all down. She looks up at him with an expression {N} has only ever seen her give a really good map."
],
[
"hanne",
"You count things. You actually count things. Nobody counts things."
],
[
"a8_aran",
"...My son brought me a friend who counts things. I think I'm going to like it at home."
],
{
"L": "me",
"R": "a8_aran"
},
{
"choice": [
{
"t": "Stand next to him. Say nothing.",
"note": "You stood next to Dad at the rail and said nothing. After a while he put his arm round you.",
"steps": [
[
"nar",
"{N} leans on the rail next to him. They don't say anything. The ship creaks. The wind is cold. After a long time, Dad puts one arm round {N}'s shoulders, carefully, like he's not sure he's allowed."
],
[
"nar",
"He's allowed."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "\"What did you miss most?\"",
"note": "You asked Dad what he missed most. The answer was the smell of the laundry on a Tuesday.",
"steps": [
[
"me",
"What did you miss most? Of home?"
],
[
"a8_aran",
"...The laundry. On a Tuesday. When the big copper's going and the steam comes out the door into the street. It smells like soap and coal and your mother being cross about something."
],
[
"a8_aran",
"I used to stand at the bottom of the cliff and try to remember it. Some years I could. Some years I couldn't. Those were bad years."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "\"Mom's going to shout at you.\"",
"note": "You warned Dad that Mom is going to shout. He said he's been looking forward to it for fourteen years.",
"steps": [
[
"me",
"Mom's going to shout at you. A lot."
],
[
"a8_aran",
"I know. I've been looking forward to it for fourteen years. I've practised what I'll say back. I won't say any of it. She'll win. She always won."
]
],
"add": {
"a8_family": 1
}
}
]
},
{
"bg": "ironship"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"The ship gets a mile out. Then the sea pulses again. Bigger."
],
[
"nar",
"The water goes the wrong way. Back toward the cliff. The ship turns around by itself, like a leaf in a drain."
],
[
"nar",
"Every rope on the ship goes tight at once. The sails go flat. Under the hull, the sea hisses like a kettle.",
"shake"
],
[
"nar",
"Things come up the sides of the ship. Not climbing. Flowing. Light-eels, dozens of them, pulled up out of the water by the wrong-way current, thrashing on the deck, blind and frightened and biting anything warm."
],
{
"music": "battle"
},
{
"battle": {
"id": "c62b0",
"name": "Wrong-Way Water",
"area": "ironship",
"tier": 34,
"mission": "survive",
"waves": [
[
[
"deepeel",
20
],
[
"bat",
12
]
],
[
[
"deepeel",
18
],
[
"lampless",
8
]
],
[
[
"deepeel",
22
]
]
],
"ally": "a8_lio",
"time": 55,
"tip": "The sea is running backwards and throwing light-eels onto the deck. Survive until the ship stops turning!"
}
},
{
"music": "tense"
},
[
"a8_lio",
"The Deep is pulling. Everything. Toward the chains."
],
[
"nar",
"Up on the cliff, chains are snapping. One after another. Like fiddle strings. Each one whips across Iron Row."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"She's drinking harder. Orrel. You broke her scale, so she's going straight to the chains. The Deep can't take it."
],
[
"a8_aran",
"There are people on those ledges."
],
{
"music": "battle"
},
{
"battle": {
"id": "c62b1",
"name": "Snapping Chains",
"area": "ironrow",
"tier": 34,
"mission": "protect",
"waves": [
[
[
"goblin",
22
],
[
"spider",
16
]
],
[
[
"wolf",
14
],
[
"archer",
12
]
],
[
[
"goldguard",
10
],
[
"spider",
14
]
]
],
"ally": "teo",
"protect": "a9_sabe",
"tip": "Chains are whipping across Iron Row. Keep the broken ones off Sabe while she gets people off the ledges!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c62b2",
"name": "The Snapline",
"area": "ironrow",
"tier": 34,
"mission": "boss",
"waves": [
[
[
"spider",
14
],
[
"goblin",
10
]
]
],
"ally": "teo",
"boss": "a11_snapline",
"tip": "Boss! A broken chain with something alive on the end. It whips and bites. Stay out of the line of it!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"When it's quiet, Iron Row is a mess. Broken chain everywhere. Nobody dead. Somehow. Sabe sits down on a crate and shakes."
],
[
"a9_sabe",
"If she keeps drinking like that, there won't be a Row by winter. Or a Deep."
],
{
"L": "me",
"R": "a8_aran"
},
[
"me",
"Then we go down. To the Deep. We see what she's doing to it."
],
[
"a8_aran",
"Shaft Forty. It's the oldest. I fixed the lamps on it for fourteen years. I know every step."
],
[
"me",
"You just got free."
],
[
"a8_aran",
"And you just got a dad. Let him be useful. I've had enough of being useful to people I don't like."
],
[
"nar",
"All night, the Row carries its hurt up from the ledges. {N} carries too. A man with a broken leg. A woman who won't stop saying the name of her chain, the Twelfth, the Twelfth, like it's a person. A boy with no shoes who isn't hurt at all, just lost, and holds {N}'s sleeve until his mother finds him."
],
[
"nar",
"Halfway through the night, a woman grabs {N}'s arm on the stairs. She's looking for her son. He was on the Ninth when it snapped. Sixteen. Iron. Works the bell rope on the grey ship when it's in, and the ledges when it's not."
],
[
"nar",
"They find him on the fourth ledge, sitting against the cliff with a broken arm held against his chest. He's pale and shaking and trying very hard to look like he isn't. It's Tam."
],
[
"nar",
"He sees {N} and tries to stand up. {N} sits down next to him instead. His mother kneels on his other side and doesn't say anything at all. She just holds on to his good hand so hard her knuckles go white."
],
[
"me",
"You keep turning up."
],
[
"crowd",
"So do you. ...My mum says thank you. She can't say it herself. She doesn't do thank you. She's iron."
],
[
"nar",
"Tam laughs. It hurts him. He does it anyway. {N} carries him up the last two hundred steps on his back, the way Bran carried him once, out of a sewer, when he was fourteen and nobody else would."
],
[
"nar",
"Dad sets up in a doorway with lamp oil and clean rags. He cleans cuts the same way he cleans glass: slowly, carefully, talking the whole time about nothing. The weather. The price of bread. A dog he knew once. People stop shaking when he talks to them. {N} watches him do it for an hour."
],
[
"think",
"That's where I get it. The talking while you fix things. I thought it was Mom. It's both of them."
],
[
"nar",
"He tells a man with a crushed foot about the Saltgate's lamps. He tells a girl with a cut on her head about Mom's sheets, the posh ones, and the angry socks from up north. She laughs, and while she's laughing, he's done. She never even felt the needle."
],
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Near dawn, Sabe and Dad stand in the doorway arguing in low voices. {N} hears only bits."
],
[
"a9_sabe",
"...two thousand steps, Aran, with a boy who's only just got you back..."
],
[
"a8_aran",
"...fourteen years on that stair, Sabe, and I never once went to the bottom because I was scared. I'm done being scared of the bottom of things."
],
[
"nar",
"Sabe looks at him for a long time. Then she goes and gets her map."
],
{
"bg": "ironrow"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Later, when the Row is quiet, Seren comes down the steps again in her dark cloak. She sits on a crate next to {N} and doesn't say hello."
],
[
"a10_seren",
"The Gold Council met all night. Half of them want to send the Guard down to make the Row wind again. The other half want to send the Guard down to arrest you. Nobody wants to stop drinking from the Deep."
],
[
"a10_seren",
"And the Magistra hasn't said a word. Not one. She's sitting at the window on Nine, looking down. She hasn't moved since you left."
],
[
"me",
"What do you think she's doing?"
],
[
"a10_seren",
"I think she's waiting. She's very good at it. I used to think it was patience. Now I think it's something else."
],
[
"nar",
"Rhee stays up top. He's going to get as many iron people onto ships as he can. It's the first order he's given himself in twenty years."
],
{
"bg": "ironrow"
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Before Seren goes back up, Dad comes out of his doorway, wiping lamp oil off his hands. He stops in front of her. Iron and gold, on the bottom step of the Row. Everyone watching pretends they're not."
],
[
"a8_aran",
"You're the one who beat my son."
],
[
"a10_seren",
"...Once. He beat me back."
],
[
"a8_aran",
"He told me. He said you were the best fighter he'd ever seen. He said you fight like you're scared of something behind you."
],
[
"nar",
"Seren stares at him. Nobody on the Row has ever talked to her like that. Nobody in Calder has ever talked to her like that."
],
[
"a8_aran",
"When you work out what it is, you'll fight even better. Or you'll stop needing to. Either's good."
],
[
"nar",
"Then he goes back to his doorway and his rags. Seren stands there for a long time. Then she goes up the steps, slowly, two at a time, like she's thinking about every one."
],
[
"nar",
"Before he goes, Rhee finds {N} by the broken wheel of the Ninth Chain. His good coat is torn. There's iron dust on his face. He looks better than he's ever looked."
],
[
"a8_rhee",
"I went home. Up the cliff. To get my family onto a ship. My wife was already packing. Mira had packed for herself. A bag with a toy, a jumper, and a wooden weight that says SALTGATE."
],
{
"if": "a9_rhee_friend",
"then": [
[
"a8_rhee",
"I'm going to need you to keep telling me the truth, Mr Vey. I've started to need it. Like coffee."
]
],
"else": [
[
"a8_rhee",
"I don't know what I am now. But I know what I'm going to do. That's a start."
]
]
},
[
"a8_rhee",
"Six ships in the harbour belong to the Envoy's office. That's me. I'm going to fill them. With iron. The Council will call it theft. Let them."
],
{
"choice": [
{
"t": "\"Take your family first.\"",
"note": "You told Rhee to put his own family on the first ship. He said he would, and then he didn't.",
"steps": [
[
"me",
"Take your family first. Get them safe."
],
[
"a8_rhee",
"...I'll put them on the first ship. Of course."
],
[
"nar",
"Later, Lio will tell {N} that Rhee put his family on the LAST ship. The first five went to iron. His wife didn't argue. Mira said it was only fair."
]
],
"add": {
"rhee_trust": 1
}
},
{
"t": "\"Ask the Row who goes first.\"",
"note": "You told Rhee to let the Row decide who boards. He went to find Sabe.",
"steps": [
[
"me",
"Don't decide who goes. Ask the Row. They know who needs it most."
],
[
"nar",
"Rhee opens his mouth to say something. Probably 'that's not how it's done.' Then he closes it again."
],
[
"a8_rhee",
"...Where would I find Sabe?"
],
[
"me",
"Follow the shouting."
]
],
"set": {
"a11_rowchose": 1
},
"add": {
"rhee_trust": 1
}
}
]
},
{
"gain": {
"gold": 1840,
"xp": 6400
}
},
[
"log",
"The Deep pulled the ship back. Orrel is drinking harder since the scale broke. Chains snapped all over Iron Row."
],
[
"log",
"We're going down Shaft Forty to the Deep. Dad knows every step. Rhee is getting iron people onto ships."
]
]
},
{
"id": "c63",
"act": 11,
"title": "Shaft Forty",
"req": 50,
"blurb": "Two thousand steps down, a lamp every twenty. The deeper you go, the brighter you get.",
"steps": [
{
"title": "Shaft Forty"
},
{
"bg": "room"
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
"The night before Shaft Forty, they pack in Dad's room. Lamp oil. Rope. Bread. Hanne's notebook. Spare wicks. Dad packs lamps like other people pack socks, testing each one, holding it up to the light."
],
[
"nar",
"Marrow sits in the corner with Teo, showing him how to count landings. Out loud. Six. Six. Six. Teo moves his lips along with her."
],
[
"marrow",
"You count every time. Every landing. Even when you're tired. Especially when you're tired. Tired is when people go missing."
],
[
"teo",
"Why?"
],
[
"marrow",
"Because nobody counted me. On the Breakwater, when I was new. I fell asleep behind a crate on the night shift and they locked the gate and went home. Six hours in the cold. Nobody noticed I wasn't there."
],
[
"marrow",
"So now I count. Everyone. Every time. So nobody's ever behind a crate."
],
[
"nar",
"Teo thinks about that. Then he puts his big green hand on top of her head, very gently, like a hat."
],
[
"teo",
"Counted."
],
{
"L": "me",
"R": "a9_sabe"
},
[
"nar",
"Later, when the others are asleep, {N} finds Dad sitting on the step outside his room, not sleeping either. He's holding a lamp in his lap, unlit. Just holding it."
],
[
"a8_aran",
"Can I tell you something? I'm scared of the shaft. Fourteen years I've gone down it to fix lamps. Every time, I'm scared. Every single time. I've never once told anyone."
],
[
"me",
"Why go, then?"
],
[
"a8_aran",
"Because the lamps need fixing. And because if I didn't go, someone else would have to. Someone younger. That's all bravery is, son. Being scared and going first so someone else doesn't have to."
],
[
"nar",
"He hands {N} the lamp. 'For the bottom,' he says. 'You'll want your own.'"
],
[
"nar",
"Sabe comes in with a roll of paper. It's a map of Shaft Forty, drawn by hand, very old, with notes in five different handwritings."
],
[
"a9_sabe",
"Iron's been going down Forty for four hundred years to fix the chain. Each one added what they found. Here, 'loose step.' Here, 'don't look over.' Here, 'Ottile cried here, be nice to this step.'"
],
[
"a9_sabe",
"Nobody's ever been to the bottom. The last note, step one thousand nine hundred: 'warm. too bright. came back.'"
],
[
"nar",
"She unrolls the map on Dad's cot. It's covered in notes, four hundred years of them, in a hundred different hands. 'Step 200: loose.' 'Step 611: drips. Bring a hat.' 'Step 1,340: something breathes here. Do not stop.' 'Step 1,340: still breathing. 30 years later. Still do not stop.'"
],
[
"hanne",
"This is the best map I've ever seen. Nobody made it. Everybody made it. A bit at a time. Over four hundred years."
],
[
"a9_sabe",
"Iron doesn't get books. So we write on whatever's going. Somebody always needs to know where the loose step is."
],
[
"nar",
"Hanne touches the map very gently, the way Dad touched the names on the wall. Then she takes out her pencil and, very small, in the corner, adds: 'Step 1,900: they turned back here. We won't.'"
],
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
"Shaft Forty is a hole in the cliff as wide as a street. A chain runs down the middle. A stair runs round the edge, cut into the rock, with a lamp every twenty steps."
],
[
"nar",
"Every lamp is lit. Every lamp is clean. Dad looks at each one as they pass, like checking on old friends."
],
[
"a8_aran",
"Fourteen years. Two thousand steps. I know where every crack is."
],
[
"nar",
"On the way down, Dad tells them about the lamps. Not all of them. Just the ones that matter."
],
[
"a8_aran",
"Step four hundred. That's where I sat the first winter and cried. Every night for a month. I cleaned that lamp very well. You clean very well when you're crying."
],
[
"a8_aran",
"Step one thousand. I scratched your names there. Look. Maren. Ren. Pia. Small, under the bracket, where the guards don't look."
],
[
"nar",
"{N} looks. They're there. Scratched into the rock with the tip of a knife. Pia's is the biggest. Dad must have gone over it a lot. He never saw her face."
],
{
"choice": [
{
"t": "Scratch Dad's name next to them.",
"note": "You scratched Dad's name next to yours on step one thousand. Now all four of you are there.",
"steps": [
[
"nar",
"{N} takes Dad's knife out of his pocket. Under the bracket, next to the other three, he scratches: ARAN."
],
[
"a8_aran",
"...That's not how you spell it."
],
[
"me",
"I know. I never learned. You weren't there."
],
[
"nar",
"Dad laughs. Then he takes the knife and fixes it. One letter. His hand shakes a little."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "Ask which step he nearly gave up on.",
"note": "You asked Dad which step he nearly gave up on. He said all of them, and none of them.",
"steps": [
[
"me",
"Which step did you nearly give up on?"
],
[
"a8_aran",
"All of them. And none of them. You don't give up on a step. You just stop. And then the lamp needs trimming, and you get up again. That's the trick. Find a lamp that needs trimming."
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
"{N} takes the knife out of his pocket. The bone-handled one. Next to MAREN and {N} and PIA, scratched into the rock fourteen years ago, he scratches one more name. ARAN. Slowly. It takes a while. The rock is hard."
],
[
"a8_aran",
"...What's that for?"
],
[
"me",
"You were missing. From the list."
],
[
"nar",
"Dad doesn't say anything. He just reaches out and touches the four names, one after the other, with one finger. Like counting."
],
[
"nar",
"The deeper they go, the thicker the air feels. Not wet. Bright. Like breathing sunshine."
],
[
"hanne",
"Something's wrong with my pencil. It's glowing."
],
[
"nar",
"It is. And Teo's fists are green to the elbow. And Corin's hands won't stop shining. And when {N} makes one spark, just one, it comes out the size of a lantern."
],
[
"me",
"Everything's stronger down here."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin is staring at his own hands. They're shining like two lamps. He turns them over and over."
],
[
"corin",
"They haven't done this since the night of the October Sea. When I held the gate. I thought I'd used it all up. I thought that was it, for my hands. Done."
],
[
"a8_aran",
"Nobody uses it up. It goes round. You just get tired. Down here, you're close to the start of it. It remembers you."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"I'm writing with my pencil glowing. I'm writing that my pencil is glowing, with my glowing pencil. That's a sentence nobody's ever written. I want it noted."
],
[
"nar",
"All along the walls of the shaft, where Teo's hand brushes the rock, moss grows. Not slowly. All at once. Bright green, then gold at the tips, spreading out from his fingers like ink in water. In a minute, a whole stretch of the stair is soft and green and glowing."
],
[
"teo",
"...I didn't mean to do that."
],
[
"a8_aran",
"Fourteen years I've come down these steps in the cold and the dark. Leave it. Please. It's the nicest thing anyone's ever done to this stair."
],
[
"a8_aran",
"We're close to where it comes from. Like standing near a fire."
],
[
"nar",
"Dad stops at every lamp on the way down and touches it, like he's saying hello. At step one thousand four hundred, there's a lamp that's gone out. He kneels down and relights it with a match, carefully, and trims the wick, while the others wait on the stair above him in the bright, thick air."
],
[
"a8_aran",
"This one always goes out. Every winter. Draught from below. I've been relighting it for fourteen years. I used to think it was the only thing down here that needed me."
],
[
"nar",
"Then, from below, something climbs. It's grey. It's slow. It has a lot of hands."
],
{
"music": "battle"
},
{
"battle": {
"id": "c63b1",
"name": "Two Thousand Steps",
"area": "shaft",
"tier": 34,
"mission": "escape",
"waves": [
[
[
"wraith",
22
],
[
"bat",
18
]
],
[
[
"spider",
16
],
[
"wraith",
14
]
],
[
[
"taker",
6
],
[
"weigher",
10
]
]
],
"ally": "corin",
"time": 65,
"tip": "Something is climbing up the shaft toward you. Push down past it to the bottom!"
}
},
{
"L": "me",
"R": "a8_aran"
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
"Hanne stops on step one thousand nine hundred. She's reading Sabe's map by the light of her own pencil."
],
[
"hanne",
"'Warm. Too bright. Came back.' This is where they turned around. Four hundred years of iron, and they all turned around here."
],
[
"me",
"Do you want to turn around?"
],
[
"hanne",
"Yes. Very much. I'm writing that down. Then I'm going on."
],
[
"nar",
"At the bottom of the stair, the grey thing waits. Up close, it isn't one thing. It's faces. Hundreds of them, pressed together. Grey, tired faces."
],
[
"a8_aran",
"...I know some of them. That's Ottile. She worked the chain next to mine. They said she went home sick."
],
[
"a8_aran",
"They didn't send her home. They sent her light down here."
],
[
"a8_aran",
"She used to bring me apples. Little sour ones, from a tree on the fifth terrace that nobody owned. She said iron should have apples sometimes, even sour ones."
],
[
"a8_aran",
"When she got sick, I covered her shift for a month. Then one day she wasn't there. They said she went home. I believed them. I wanted to."
],
{
"music": "boss"
},
{
"battle": {
"id": "c63b2",
"name": "The Lampless",
"area": "shaft",
"tier": 35,
"mission": "boss",
"waves": [
[
[
"wraith",
14
],
[
"goblin",
10
]
]
],
"ally": "corin",
"boss": "a11_lampless",
"tip": "Boss! Every iron worker they drained, stuck together. Break it apart so they can go home."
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
"When it breaks, the grey lights don't fall. They float. Then, one by one, they sink down through the floor. Toward the Deep. Home."
],
[
"nar",
"Dad holds out his hand to one of them. It stops. Touches his fingers. Then it goes."
],
[
"a8_aran",
"Bye, Ottile."
],
[
"nar",
"Dad stands with his hand out for a long time after the light has gone. Corin comes and stands beside him. They don't look at each other. They just look at the dark where the lights went."
],
[
"corin",
"I lost a man on the Saltgate in my first year. Tommas. He laughed at everything. I still hear him laugh, sometimes, when the wind's in the north."
],
[
"a8_aran",
"Does it stop?"
],
[
"corin",
"No. But it gets quieter. And then one day you realise you'd miss it if it stopped. That's the day it gets better."
],
[
"nar",
"Past the last step, the shaft opens out. The floor is glass. Thick, old glass. And under it, so close you could touch it, the Deep."
],
{
"gain": {
"gold": 1880,
"xp": 6500
}
},
[
"log",
"Shaft Forty. Two thousand steps. Dad lit every lamp. The deeper we go, the stronger our light gets."
],
[
"log",
"The Lampless: every drained iron worker, stuck together. They went home when it broke. Dad said goodbye to Ottile. Under the glass floor: the Deep."
]
]
},
{
"id": "c64",
"act": 11,
"title": "Glass Floor",
"req": 50,
"blurb": "Under the glass, the Deep. Put your hand on it.",
"steps": [
{
"title": "Glass Floor"
},
{
"bg": "deep"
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
"Under the glass, light. Not a field any more. An ocean of it. Moving slowly, like breathing."
],
[
"nar",
"And everywhere in it, brass. Huge brass pipes pushed down into the light, like straws. Thousands of them. Each one pulling a thread of light up toward Calder."
],
[
"teo",
"It looks like a bruise."
],
[
"nar",
"He's right. Around every pipe, the light is darker. Purple and grey. Hurting."
],
[
"nar",
"They walk across the glass. It's thick, and old, and so clear it's like walking on nothing. Hanne walks on her toes. Corin walks like he's on ice. Marrow counts the pipes out loud and gives up at four hundred."
],
[
"nar",
"And far down in the light, something big turns over, slowly. A long shape. A gentle shape. It comes up, closer and closer, until it's right under the glass where {N} is standing. A Deepling. Maybe the same one from the voyage. It looks up at him."
],
[
"a8_lio",
"...It followed you. All the way here. It's been waiting."
],
[
"think",
"Hello again."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio is standing very still at the edge of the glass. He hasn't walked onto it. He's looking down into the light like he's looking for someone in a crowd."
],
[
"a8_lio",
"My mum's down there. Somewhere. If it's true. If everything goes back. The Weighing House said her light went to the Taker. But maybe some of it got away. Maybe a little bit."
],
[
"me",
"Do you want to look?"
],
[
"a8_lio",
"I don't know how. It's an ocean. She was a very small woman."
],
[
"nar",
"{N} holds out his hand. Lio looks at it. Then he takes it, and they walk out onto the glass together, and Lio kneels down next to him. Nothing happens for a long time. Then, very faintly, Lio's tin-coloured breath on the cold glass turns gold for one second. Just one. Then it fades."
],
[
"a8_lio",
"...That was probably nothing."
],
[
"me",
"Probably."
],
[
"a8_lio",
"I'm going to remember it anyway."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"{N} kneels down. He puts his hand flat on the glass."
],
[
"nar",
"Everything goes white."
],
{
"music": "story"
},
[
"nar",
"He's a spark. Small. Coming up out of the Deep, into a baby on a washing pile, in a jar, in a laughing lamp-man's hand."
],
[
"nar",
"He's a light going down. Old Mary Penn, net-maker. Hester Vey, laundress. Teo's nan. Ottile from the next chain. All of them going home."
],
[
"nar",
"Everyone who ever lived on any shore borrowed a little of this. Used it. Grew it. Gave it back. Round and round, like the tide."
],
[
"nar",
"And then the brass pipes. Taking it before it can go round. And the lamps at home, taking it and locking it in stone. And the frozen ranks, people not using it, so it piled up in the seams with nowhere to go."
],
[
"think",
"Everything we did wrong, it felt. All of it. For two hundred years."
],
[
"nar",
"Then something looks at him. Something huge, and very tired, and kind. It knows him. It's always known him. He's the spark that laughed."
],
[
"nar",
"It doesn't speak. It doesn't have words. But {N} understands it the way you understand someone you've known all your life, without either of you saying anything."
],
[
"think",
"It's not angry. It's never been angry. It's tired. It's been tired for a hundred years. And it's scared."
],
[
"think",
"Scared of her. Of the hand coming down to hold it. Of being kept."
],
{
"bg": "deep"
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
"Vey. VEY. Wake up. We've got company."
],
[
"nar",
"{N} comes back to himself on his back on the glass, with Corin's face over him and his own face wet. He doesn't remember crying. He's been crying for a while, Hanne says later. Quietly. Like rain on a window."
],
[
"me",
"I saw everything. Everyone. Hester Vey. Mary Penn. Me, as a baby, in a jar. It's not a thing, Corin. It's... it's all of us. It's what we're made of. And it's being drunk through a straw."
],
[
"nar",
"Corin looks at him. Then down at the glass. Then at his own shining hands. He doesn't say 'you're not making sense'. He just nods, slowly, like a man who has felt the edge of the same thing."
],
[
"corin",
"Then we take the straws away."
],
{
"L": "me",
"R": "a8_aran"
},
[
"me",
"Dad. I saw the jar. In the light. You, carrying it home through the snow. Me, reaching for it."
],
[
"nar",
"Dad goes still. He's never told anyone about the jar except {N}, two nights ago, with lamp oil on his hands."
],
[
"a8_aran",
"...Was I right? Was it that?"
],
[
"me",
"I think so. I think it was always that. A bit of the wall, in a jar, and a baby who wanted it."
],
[
"a8_aran",
"I'm sorry. I didn't know. I thought it was pretty. I just wanted to show you something pretty."
],
[
"me",
"Don't be sorry. It's the best thing anybody ever gave me."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Down the glass floor, a brass machine the size of a house is waking up. It's sitting on top of the biggest pipe. It has a mouth."
],
[
"corin",
"That's a drinker. Hanne counted forty down here. That's the first one. The biggest."
],
[
"me",
"Which one do we break first? There are forty."
],
{
"L": "me",
"R": "a8_aran"
},
{
"choice": [
{
"t": "The biggest. Make it count.",
"note": "You went for the biggest drinker first. If the Deep was going to feel one thing, it should feel that.",
"steps": [
[
"me",
"The biggest. If the Deep's going to feel one thing today, let it be that."
],
[
"a8_aran",
"Your mother's son. Go big or don't bother."
]
],
"set": {
"a11_big": 1
}
},
{
"t": "The one over the darkest bruise.",
"note": "You went for the drinker over the darkest bruise first. Where it hurt most.",
"steps": [
[
"me",
"That one. Over there. The bruise under it is nearly black. It hurts most there."
],
[
"a8_aran",
"You can feel that? ...Of course you can."
]
],
"set": {
"a11_bruise": 1
}
}
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c64b1",
"name": "The Brass Pipes",
"area": "deep",
"tier": 35,
"mission": "clear",
"waves": [
[
[
"taker",
8
],
[
"lampless",
12
]
],
[
[
"weigher",
8
],
[
"taker",
6
]
],
[
[
"lampless",
16
],
[
"taker",
6
]
]
],
"ally": "hanne",
"tip": "Orrel's machines guard the pipes. Clear them off the glass!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c64b2",
"name": "The First Drinker",
"area": "deep",
"tier": 35,
"mission": "boss",
"waves": [
[
[
"goldguard",
12
],
[
"weigher",
6
]
]
],
"ally": "teo",
"boss": "a11_drinker",
"tip": "Boss! The biggest brass mouth on the Deep. Break it and that pipe stops drinking."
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
"The First Drinker splits open. Its pipe cracks. Under the glass, the purple bruise around it starts, very slowly, to turn gold again."
],
[
"nar",
"One pipe out of thousands. But the Deep feels it. The whole floor sighs."
],
[
"nar",
"Teo lies down flat on his stomach on the glass, right over the place where the gold is coming back. He puts his cheek against it like a kid listening at a door."
],
[
"teo",
"It's warm. It's getting warmer. Like when you put your hand on someone's back and they stop shivering."
],
[
"nar",
"{N} kneels on the glass again. Under him, the gold is coming back around the broken pipe, slowly, like colour coming back into a cold hand."
],
{
"choice": [
{
"t": "Give it a spark. Just one.",
"note": "On the glass floor you gave the Deep one spark, freely. It gave something back.",
"steps": [
[
"nar",
"{N} holds his hand flat on the glass and lets one spark go. Not thrown. Not used. Just given. It sinks through the glass like a pebble through water, down, down, into the light."
],
[
"nar",
"And the Deep answers. A wave of warmth comes up through the floor, through their boots, through all of them. Corin's cut hand closes. Hanne's headache goes. Teo, who has been limping since step one thousand, stops limping.",
"flash"
],
[
"marrow",
"...Did it just say thank you?"
],
[
"me",
"I think it said 'you asked.' I didn't. I just gave. Maybe that's the same thing, to it."
]
],
"set": {
"a11_gave": 1
}
},
{
"t": "Just listen.",
"note": "On the glass floor you just listened to the Deep. It was breathing. Slowly. Badly. Like someone very old.",
"steps": [
[
"nar",
"{N} doesn't do anything. He just kneels there and listens, with his hand on the glass."
],
[
"nar",
"It's breathing. Slow. Very slow. In, and a long wait, and out. With a catch in it, every few breaths, like someone very old and very ill, trying not to cough so nobody worries."
],
[
"think",
"It's not going to last long like this. Months, maybe. Not years."
]
],
"set": {
"a11_listened": 1
}
}
]
},
{
"music": "tense"
},
[
"nar",
"For a moment, nobody says anything. They just watch the gold come back under the glass, slowly, like colour coming back into someone's cheeks. Hanne stops writing. Corin's hands stop shining so hard. Lio is crying without seeming to notice."
],
[
"a8_aran",
"Fourteen years I've been pulling it up. Bucket by bucket, on the chain. I never once thought I'd see it go back down."
],
[
"nar",
"He kneels down next to {N} and puts his own hand on the glass, rough and scarred from the chain. Under it, the gold swirls up, slow and curious, and settles against his palm like a cat. Dad laughs, very quietly, the way you laugh in a church."
],
[
"a8_aran",
"It remembers me. All those buckets. It doesn't seem to mind."
],
[
"nar",
"Then a voice comes up out of the broken brass pipe. Thin and echoing, like a voice down a well. A calm voice. A kind one."
],
[
"a9_orrel",
"Mr Vey. You're in my cellar. Every pipe down there goes up to me. I can hear you breathing."
],
[
"a9_orrel",
"You broke a drinker. One of forty. The Deep felt it. So did I. It's like having a tooth pulled. I don't mind. I have plenty of teeth."
],
[
"a9_orrel",
"Come up when you're ready. Or don't. Everything comes up in the end. Or down. I've never been sure which."
],
[
"nar",
"The pipe goes quiet. Nobody moves. Marrow is gripping her spear so tight her knuckles crack."
],
[
"marrow",
"...Right. I'm going to count now. I'm going to count very loudly. Six."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"Forty drinkers. We broke one. It took twenty minutes and nearly killed Teo. At that rate, the last one goes in thirteen hours, if nothing else comes. Something else will come."
],
[
"me",
"So we can't break them all."
],
[
"hanne",
"Not today. Not with six people. But I've drawn where every one of them is. And I've drawn the pipes, and where they go. Up. All of them, up to the Weighing House. One map. One place."
],
[
"nar",
"She holds up the page. Forty lines, drawn in glowing pencil, all meeting at one dot at the top. It looks like the roots of a tree, drawn upside down."
],
[
"hanne",
"Somebody someday is going to need this. I'm keeping it in my sock."
],
{
"L": "me",
"R": "a8_aran"
},
{
"music": "story"
},
[
"a8_aran",
"What did it show you? Your face went somewhere."
],
{
"choice": [
{
"t": "\"Everyone. Going round, like the tide.\"",
"set": {
"a11_tide": 1
},
"note": "You told Dad what the Deep showed you: everyone, going round like the tide.",
"steps": [
[
"me",
"Everyone. Coming up and going home. Like the tide. And us getting in the way."
],
[
"a8_aran",
"That's what I always thought the lamps were for. Helping it go round. Then I worked on the Saltgate and found out."
]
]
},
{
"t": "\"Me. As a baby. In your jar.\"",
"set": {
"a11_jar": 1
},
"note": "You told Dad the Deep showed you the jar. He laughed and cried at once.",
"steps": [
[
"me",
"Me. In your jar. Laughing."
],
[
"nar",
"Dad laughs and cries at the same time, which {N} didn't know a person could do."
],
[
"a8_aran",
"I'm so sorry. I'm not sorry at all. Both."
]
]
},
{
"t": "\"It's tired. It knows me.\"",
"set": {
"a11_knows": 1
},
"note": "You told Dad the Deep knows you. He went quiet.",
"steps": [
[
"me",
"It's tired. And it knows me. It's been waiting."
],
[
"a8_aran",
"For what?"
],
[
"me",
"I don't know yet."
],
[
"nar",
"Dad goes very quiet. He's a lamp-man. He knows what happens to things that wait too long."
]
]
}
]
},
{
"gain": {
"gold": 1920,
"xp": 6600
}
},
[
"log",
"Touched the Deep through the glass. Everyone borrows a little light, grows it, gives it back. Brass pipes and lamps and frozen ranks get in the way."
],
[
"log",
"It knows me. I'm the spark that laughed. Broke the First Drinker. One pipe. The whole floor sighed."
]
]
},
{
"id": "c65",
"act": 11,
"title": "Marrow Counts",
"req": 50,
"blurb": "Two thousand steps back up. Marrow counts everyone past her on every landing.",
"steps": [
{
"title": "Marrow Counts"
},
{
"bg": "deep"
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
"Before they start back up, they rest on the glass floor. Marrow sits next to {N} with her spear across her knees, eating a heel of Dad's bread and looking down into the light."
],
[
"marrow",
"D on my papers. Did I ever tell you? Definitely D. Spear. Ordinary. They didn't even write 'Negligible.' They just wrote 'Ordinary.' I think that's worse."
],
[
"me",
"You never told me."
],
[
"marrow",
"I never told anyone. My mum framed it. Put it on the wall. Her girl, Ordinary. She was so proud. She thought it meant I'd be safe. Nobody hurts Ordinary."
],
[
"marrow",
"Then you lot came along and made Ordinary hold a wall in a storm. Fraud Company. Best thing that ever happened to me."
],
{
"choice": [
{
"t": "\"You were never ordinary.\"",
"note": "You told Marrow she was never ordinary. She told you to shut up. She was smiling.",
"steps": [
[
"me",
"You were never ordinary, Marrow."
],
[
"marrow",
"Shut up. ...Shut up. I'm eating."
],
[
"nar",
"She's smiling, though. Into the bread. She thinks he can't see. He can."
]
],
"set": {
"a11_marrow_told": 1
}
},
{
"t": "\"What would you be, if you weren't anything?\"",
"note": "You asked Marrow what she'd be, if nobody had written anything. She said: a woman who counts.",
"steps": [
[
"me",
"If nobody had ever written anything on a paper. What would you be?"
],
[
"nar",
"Marrow thinks about it for a long time. Much longer than she thinks about most things."
],
[
"marrow",
"A woman who counts. That's it. That's all I want to be. Somebody who counts everyone, so nobody's left behind a crate."
],
[
"me",
"You are that."
],
[
"marrow",
"Yeah. I know. Funny, isn't it? I am that."
]
],
"set": {
"a11_marrow_counts": 1
}
}
]
},
[
"nar",
"She breaks off a piece of bread and gives it to Teo, who is sitting next to her, as always. Teo has sat next to Marrow at every meal since he joined the Company. Nobody ever planned it."
],
[
"marrow",
"When this is done, I'm going to retire. I've decided. I'm going to get a little house on the Row, near your mum's, Vey, and a dog, and I'm going to sit on the step and count the boats coming in and complain about them."
],
[
"teo",
"What kind of dog?"
],
[
"marrow",
"A big stupid one. One that thinks it's small. Like you."
],
[
"nar",
"Teo thinks about that very seriously. Then he nods, satisfied. It's the best thing anyone's ever said to him."
],
[
"nar",
"She finishes the bread. She stands up and brushes off her hands and picks up her spear."
],
[
"marrow",
"Right. Two thousand steps. I'll count."
],
{
"bg": "shaft"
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
"The way back up is two thousand steps. They're on step three hundred when the doors at the bottom of the shaft open. Brass guards. Dozens. Orrel knows they're down here."
],
[
"marrow",
"Up. Quick. I'll count."
],
[
"nar",
"Marrow counts everyone past her on every landing. Out loud. She's done it for years. On the Breakwater. On the wall in October. It's how she knows nobody's lost."
],
[
"marrow",
"Six. Good. Up."
],
[
"nar",
"Step one hundred. 'Six. Good. Up.' Step two hundred. 'Six. Good. Up.' Hanne starts saying it with her. Then Corin. Then Dad. By step two hundred and fifty, they're all saying it, all of them, at every landing, like a song with only four words."
],
[
"nar",
"Teo doesn't say it. He holds up fingers. Six. Every time."
],
{
"music": "battle"
},
{
"battle": {
"id": "c65b1",
"name": "Step Three Hundred",
"area": "shaft",
"tier": 35,
"mission": "hold",
"waves": [
[
[
"goldguard",
18
],
[
"archer",
14
]
],
[
[
"taker",
5
],
[
"goldguard",
14
]
],
[
[
"weigher",
12
],
[
"goldguard",
14
]
],
[
[
"taker",
6
],
[
"archer",
14
]
]
],
"ally": "marrow",
"time": 70,
"tip": "Brass guards are coming up the stairs. Hold the landing while the others climb!"
}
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
"Between counts, Marrow talks. She always talks when she's climbing. She says it keeps her legs from noticing. She tells them about her first winter on the Breakwater, when the sea froze in the harbour and they had to cut the boats out with axes. About Penhallow as a young man, who was, apparently, terrible at everything and very handsome."
],
[
"hanne",
"Penhallow was handsome?"
],
[
"marrow",
"Don't tell him I said that. He'll stand up straighter for a week. It's unbearable."
],
[
"marrow",
"Like a statue. Just as chatty, too. ...Seven hundred. Six. Good. Up."
],
[
"nar",
"Step six hundred. They stop to breathe. Below, they can hear the guards. Brass feet on stone. Patient. Not running. Like they know there's only one way up."
],
{
"L": "me",
"R": "marrow"
},
[
"marrow",
"They're not trying to catch us. They're herding us. They want us up there, on the narrow bit. Nine hundred and twelve. Sabe's map says 'one person only. go slow.'"
],
[
"me",
"Then we go fast."
],
[
"marrow",
"You can't go fast on a one-person ledge with six people, Vey. Maths. Penhallow's always on about it."
],
[
"nar",
"She says it lightly. She's already thinking. {N} can see her doing it. Counting. Not people this time. Something else."
],
[
"nar",
"Between eight hundred and nine hundred, Marrow makes Teo go in front of her. He doesn't want to. She pushes him, gently, with the butt of her spear."
],
[
"marrow",
"Front. Go on. If something comes down from above, I want to see it go through you first. You're the only one big enough to stop it."
],
[
"teo",
"That's not true."
],
[
"marrow",
"It's true enough. Up."
],
[
"nar",
"Later, {N} will think about that a lot. How she moved Teo in front of her. How she was already doing the maths."
],
[
"nar",
"Step nine hundred. The guards are still coming. And something bigger behind them. Something that fills the whole stair."
],
[
"marrow",
"That's a shaft warden. They send it down to close a shaft. With everyone in it."
],
{
"music": "boss"
},
{
"battle": {
"id": "c65b2",
"name": "The Shaft Warden",
"area": "shaft",
"tier": 36,
"mission": "boss",
"waves": [
[
[
"goldguard",
14
],
[
"archer",
8
]
]
],
"ally": "marrow",
"boss": "a11_warden",
"tip": "Boss! It's here to seal the shaft. Stop it before it blocks the way up!"
}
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
"The warden goes down. But the rock around it cracks. The whole stair shakes. Above them, stone starts to fall."
],
[
"nar",
"There's a narrow bit at step nine hundred and twelve. One person can hold it. Only one."
],
[
"marrow",
"Go."
],
[
"me",
"Marrow."
],
[
"marrow",
"I've counted. Six of us. That bit only holds one. It's maths. Penhallow would agree. He likes maths."
],
[
"me",
"No."
],
[
"marrow",
"I was D on my papers. Definitely not D. You were E. Definitely not E. We were the Fraud Company. Nobody believed in us. We held the wall anyway."
],
[
"marrow",
"Let me hold this one. Count for me at the top."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo doesn't say anything. He puts his big green hand on her shoulder. She puts hers on top. Then she pushes him up the stairs."
],
{
"if": "a11_marrow_told",
"then": [
[
"marrow",
"Hey. Vey. You were right. Never ordinary. I'm telling you now so you remember I said it."
]
],
"else": [
[
"marrow",
"Hey. Vey. A woman who counts. Remember. I want that on whatever they put up."
]
]
},
[
"nar",
"They climb. Behind them, Marrow's spear lights up the whole shaft, white and steady. Then the stone comes down."
],
{"panel":[{"bg":"shaft","who":"marrow","say":"Count for me at the top.","fx":"light"},{"bg":"shaft","cap":"Her spear lights up the whole shaft. White and steady.","fx":"light"},{"bg":"shaft","cap":"Then the stone comes down.","fx":"dust"}]},
[
"nar",
"At the top, {N} counts. He does it out loud, like she would."
],
[
"think",
"One. Two. Three. Four. Five."
],
[
"think",
"Five."
],
[
"nar",
"They wait at the top. Nobody says they're waiting. They just don't leave. An hour. Two. The dust settles in the shaft. Below, where step nine hundred and twelve was, there's only rock now. No light."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin gets up three times to go back down. The third time, Dad puts a hand on his chest. Not hard. Just there."
],
[
"a8_aran",
"She did the maths, Lieutenant. Don't make it wrong."
],
[
"nar",
"Corin sits back down. He puts his shining hands over his face. They light up his fingers from the inside, red, like holding a torch under your hand when you're a kid."
],
[
"think",
"Two years ago I didn't know any of these people. I was E-minus in a laundry."
],
[
"think",
"Now there's a hole in me the exact shape of a woman who counts."
],
[
"nar",
"Hanne opens her notebook. She has a page where she's written their names, all six, every time they've been counted on the way up. Six. Six. Six. Six. Columns of them. She takes her glowing pencil and writes the number at the bottom of the last column. It takes her a long time. Her hand won't do it properly."
],
[
"nar",
"Five."
],
[
"nar",
"Then she draws a little line under it. And next to the line, very small, one word. Good."
],
{
"gain": {
"gold": 1960,
"xp": 6700
}
},
{
"bg": "ironrow"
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
"At the top of Shaft Forty, in the grey light, they sit on the edge of the stair. Nobody says anything for a long time."
],
[
"nar",
"Teo has Marrow's little counting book in his hands. She must have dropped it, or pushed it into his pocket when she pushed him. He opens it. Every page is landings. Six, six, six. Her handwriting, small and fast."
],
[
"nar",
"He takes the stub of pencil out of the spine. And at the bottom of the last page, very slowly, in big clumsy letters, he writes: FIVE."
],
[
"nar",
"Then he closes the book and puts it inside his shirt, against his chest, and doesn't take it out again."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"I've lost people on the chain. You'd think you'd get used to it. You don't. You just get better at standing up after."
],
[
"me",
"How?"
],
[
"a8_aran",
"Find a lamp that needs trimming. ...Then another. Then another. One day you look up and you've been standing for a while."
],
[
"nar",
"He finds one. Right there, by the mouth of the shaft. The old warning lamp, the one iron has lit at the top of Forty for four hundred years. It's guttering. The wick's too long."
],
[
"nar",
"Dad hands {N} the little scissors from his pocket. He doesn't say anything. {N} trims the wick. His hands are shaking so badly it takes four tries. Dad doesn't help. He just waits."
],
[
"nar",
"When it's done, the flame stands up straight and clear. Steady. The way Marrow stood."
],
[
"a8_aran",
"There. Now another one."
],
[
"nar",
"They go along the cliff together, in the grey morning, trimming every lamp on the top terrace of Iron Row. Corin joins them after a while. Then Hanne. Then Lio. Teo doesn't. Teo sits on the edge of the shaft with the counting book against his chest, and nobody asks him to do anything at all."
],
[
"log",
"Orrel sent brass guards down Shaft Forty. Marrow counted us up every landing, like always."
],
[
"log",
"Step 912. Only one person could hold it. Marrow did. She said it was maths. I counted at the top. Five."
]
]
},
{
"id": "c66",
"act": 11,
"title": "Iron Rising",
"req": 50,
"blurb": "A thousand iron weights hit the stone at once. Gold has to pick a side.",
"steps": [
{
"title": "Iron Rising"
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
"They come out at the bottom of Calder covered in dust, one person short. Iron Row is waiting. Everybody. They've heard."
],
[
"nar",
"Nobody cheers. Sabe takes the iron weight off her neck and drops it on the ground. Then the person next to her does. Then the next."
],
[
"nar",
"The sound of a thousand iron weights hitting stone is the loudest thing {N} has ever heard."
],
[
"nar",
"Then the Row does something {N} has never seen. Every single person turns toward Shaft Forty, and puts one hand flat on the stone of the cliff, and stands like that. Nobody says why. Nobody needs to."
],
[
"a9_sabe",
"That's for the ones the chains took. We do it on the Row when someone doesn't come up. We've done it a lot. Never this many hands at once."
],
[
"a9_sabe",
"She counted you all the way up, didn't she? We heard. The Row always hears. 'Six. Good. Up.'"
],
[
"me",
"Five."
],
[
"a9_sabe",
"...Five. Good. Up. That's what she'd say."
],
[
"nar",
"{N} can't answer. He tries. Nothing comes out. Sabe sees that, and nods, like that's an answer too. She puts her hand flat on his chest for a moment, over his heart, the way the Row does to people who've lost someone on the chains. Then she takes it away."
],
[
"a9_sabe",
"She sent a warden down on top of you. With people on the stair. We're done being useful."
],
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Teo sits down on the bottom step with Marrow's counting book in his lap. He doesn't move. Kids from the Row come and sit next to him, one by one, without being asked. A girl brings him a cup of water. A boy brings him a pebble, a nice smooth one, and puts it in his hand. Nobody says anything. That's the Row's way."
],
[
"nar",
"Teo holds the pebble all morning. When he finally stands up, he puts it in the counting book, between the pages, like a bookmark."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio brings Marrow's spare spear up from the shaft. He holds it out to {N}. {N} shakes his head and nods at Teo. Lio carries it over and lays it across Teo's knees. Teo puts one big green hand on it, and doesn't let go."
],
[
"a8_lio",
"On the Row, when someone's lost, you leave their tools by the door. So their light knows where home is. Whose door is she, though?"
],
[
"me",
"...Everyone's. She'd count us all and pick the one with the best tea."
],
[
"a8_lio",
"Then we'll take it home with us. Over the sea. To your wall."
],
[
"nar",
"At the top of the first stair, in her full gold armour, Seren Gald. Behind her, the Gilded Guard. Fifty of them."
],
[
"a10_seren",
"The Magistra says the Row goes back to work. Or she sends the Guard."
],
[
"nar",
"Then Seren turns around. She faces the Guard. With her back to Iron Row."
],
[
"a10_seren",
"I came down here once. I heard them sing. You lot never have."
],
[
"a10_seren",
"If you want the Row, you go through me. I'm gold. Go on. Weigh me."
],
[
"nar",
"The Gilded Guard looks at her. Fifty of them, in gold armour. They've known her since she was small. They've watched her train. They've saluted her. Some of them taught her to ride."
],
[
"crowd",
"Miss Gald. Please. The Magistra raised you."
],
[
"a10_seren",
"She did. She raised me to know what everything weighs. I'm using it. Iron Row weighs more than you. Than me. Than her. I didn't know. Now I do."
],
{
"if": "a8_ossery",
"then": [
[
"nar",
"Thane Ossery steps out of the Guard's line. He walks over and stands next to Seren. He doesn't say anything. He looks at {N} and nods, once. The boy who helped him up."
]
],
"else": [
[
"nar",
"Thane Ossery steps out of the Guard's line. He walks over and stands next to his old student. He doesn't say anything. He doesn't have to."
]
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c66b1",
"name": "The First Stair",
"area": "calder",
"tier": 36,
"mission": "hold",
"waves": [
[
[
"goldguard",
20
],
[
"archer",
14
]
],
[
[
"taker",
6
],
[
"goldguard",
14
]
],
[
[
"weigher",
14
],
[
"goldguard",
14
]
],
[
[
"chainbound",
4
],
[
"taker",
4
]
]
],
"ally": "a10_seren",
"time": 75,
"tip": "The Gilded Guard is charging the Row. Hold the stair with Seren!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c66b2",
"name": "The Gilded Guard",
"area": "calder",
"tier": 36,
"mission": "boss",
"waves": [
[
[
"goldguard",
14
],
[
"archer",
8
]
]
],
"ally": "a10_seren",
"boss": "a11_gilded",
"tip": "Boss! The Magistra's own captain. Gold armour, gold light. Bring it down!"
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
"The Gilded captain goes down with a hole burned clean through the gold chest plate, and doesn't move again. The rest of the Guard stops. They look at each other. Gold, looking at iron, looking at gold."
],
[
"nar",
"Then they walk away. Not running. Just leaving. Up the stairs, to wherever gold goes when it doesn't know what it is any more."
],
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Thane Ossery stays. He sits down on the bottom step of the first stair, big and tired, with his club across his knees."
],
[
"a8_ossery",
"Eleven years I've been gold's champion. I thought it meant I was protecting something. It turns out it meant I was standing in front of it so nobody could see."
],
[
"a10_seren",
"You taught me to stand like that. Feet wide. Chin up. Like a door."
],
[
"a8_ossery",
"I did. I'm sorry. ...Not sorry about the feet. The feet were good."
],
{
"if": "a8_ossery",
"then": [
[
"a8_ossery",
"Champion. You helped me up, on your shore. In front of everyone. I've thought about it every day. Today I helped someone else up. Her."
],
[
"a8_ossery",
"It's easier than I thought. You just hold out your hand. Why did nobody tell me it was that easy?"
]
],
"else": [
[
"a8_ossery",
"Champion. I've been on the wrong side of a door for eleven years. It's good to be on this side. It's colder. I don't mind."
]
]
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"Seren sits down on the step, very suddenly, like her legs just decided for her. Her hands are shaking. She looks at them like she did after Scale Eight."
],
[
"a10_seren",
"I fought the Gilded Guard. I fought my own guard. For iron. In front of everyone."
],
{
"L": "me",
"R": "a10_seren"
},
[
"me",
"Was she kind to you? Orrel. When you were small?"
],
[
"nar",
"Seren thinks about it for a long time. She's sitting on the step with her gold armour all scratched and her sword across her knees."
],
[
"a10_seren",
"She taught me to read. Every night, for two years. She always had time. She never once raised her voice. She'd tell me what a thing weighed, and then she'd ask me what I thought it weighed. And I always said the same as her. And she'd smile."
],
[
"a10_seren",
"I thought that was love. Maybe it was. I don't know any more. ...I never once said something different, and found out what she'd do."
],
[
"me",
"You just did."
],
[
"a10_seren",
"I know. I'm finding out now."
],
[
"nar",
"A guard runs down the steps, not to fight. He's holding a letter. Gold seal. He gives it to Seren without a word, bows, and runs back up."
],
[
"nar",
"{N} watches her hold it. It's sealed with plain grey wax. No crest. No gold. Just a thumbprint pressed into it, small and neat. Seren turns it over and over in her fingers, not opening it yet."
],
[
"a10_seren",
"She's never once written to me. In seventeen years. She always just told me. To my face. In that voice."
],
[
"nar",
"Seren opens it. She reads it. Her face does nothing at all."
],
[
"me",
"What does it say?"
],
[
"a10_seren",
"'Come home, Seren. All is forgiven. O.' That's all. Seven words."
],
{
"choice": [
{
"t": "\"Do you want to go home?\"",
"note": "You asked Seren if she wanted to go home. She asked where that was.",
"steps": [
[
"me",
"Do you want to?"
],
[
"a10_seren",
"...Where's home? The top floor of a tower, where nobody touches you and there's a letter on your birthday? Or here, where everyone touches you all the time and they gave me soup?"
],
[
"a10_seren",
"I don't know. Nobody ever asked me where home was. I thought it was wherever I was put."
]
],
"set": {
"a11_seren_home": 1
}
},
{
"t": "\"All is forgiven. For what?\"",
"note": "You pointed out Orrel's letter forgave Seren for something. Seren got very angry.",
"steps": [
[
"me",
"'All is forgiven.' For what? For standing in front of the Row?"
],
[
"nar",
"Seren reads the letter again. Her jaw goes tight. Then tighter."
],
[
"a10_seren",
"For being right. She's forgiving me for being right. I've been forgiven for things my whole life. I never once asked what I did."
],
[
"nar",
"She tears the letter in half. Then in half again. Then she stops, and puts the pieces in her pocket, carefully. She can't throw it away. Not yet."
]
],
"set": {
"a11_seren_angry": 1
}
}
]
},
{
"L": "me",
"R": "a8_rhee"
},
{
"L": "me",
"R": "a8_ossery"
},
[
"nar",
"Ossery takes off his brass weight and holds it in his huge palm for a moment. He looks at the pile of iron weights on the stones, the ones the Row dropped when {N} came up. Then he puts his brass one on top of the pile. It sits there, shining, the only brass among a thousand iron."
],
[
"a8_ossery",
"I've no use for it. I'd rather be iron. Iron's got friends."
],
[
"nar",
"Sabe looks at the brass weight on her pile for a long time. Then she picks it up and hands it back to him."
],
[
"a9_sabe",
"Keep it. Wear it on the outside. Let them see a brass man standing on the Row. That'll hurt them more than any fist."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"I have six ships. Enough for two thousand people. The Row has forty thousand."
],
[
"a9_sabe",
"Then take two thousand. The ones who can't hide. Kids. The old. The ones Orrel knows by name."
],
[
"a9_sabe",
"The rest of us stay. Someone has to keep the chains from snapping. And someone has to be here when she comes down."
],
{
"choice": [
{
"t": "\"I'll stay too.\"",
"note": "You said you'd stay on the Row. Sabe told you to go home. Your wall needs you more.",
"steps": [
[
"me",
"Then I'll stay too."
],
[
"a9_sabe",
"No. You won't. You've got a wall of your own, with two thousand dead people in it that she wants. If she wants them, she'll go for them. Go home. Hold it."
],
[
"a9_sabe",
"We'll hold this end. You hold that end. That's how a chain works, Vey. Two ends."
]
]
},
{
"t": "\"Then we'll come back for the rest.\"",
"note": "You promised to come back for the rest of the Row. Sabe said she'd hold you to it.",
"steps": [
[
"me",
"Then we'll come back for the rest. All of you."
],
[
"a9_sabe",
"Forty thousand people. On six ships. That's a lot of trips."
],
[
"me",
"Then it's a lot of trips."
],
[
"a9_sabe",
"...I'll hold you to that. Iron remembers. We've got nothing else to do down here but remember."
]
],
"set": {
"a11_promise_row": 1
}
}
]
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"That night, Seren sits up with {N} on the steps of the Row while the others sleep. She's taken her armour off. She looks younger without it. She has the letter in her hand, folded small. She hasn't put it down all day."
],
[
"a10_seren",
"All is forgiven. What did I do that needs forgiving? I stood in front of some people. That's all. I stood in front of some people who needed it."
],
[
"me",
"That's what she's forgiving."
],
[
"nar",
"Seren looks at the letter for a long time. Then she puts it in her boot, next to the note Orrel wrote her when she was fifteen. She doesn't tear it up. She doesn't answer it either."
],
{
"gain": {
"gold": 2000,
"xp": 6800
}
},
[
"log",
"Iron Row dropped their weights. A thousand at once. Seren turned her back on the Gilded Guard and stood with the Row. Ossery stood with her."
],
[
"log",
"Rhee has six ships. Two thousand places. The Row has forty thousand. Sabe stays."
]
]
},
{
"id": "c67",
"act": 11,
"title": "Breakwater",
"req": 50,
"blurb": "Six ships, two thousand people, and a chain across the harbour as thick as a tower.",
"steps": [
{
"title": "Breakwater"
},
{
"bg": "calder"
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
"Night. Six ships, packed. Kids asleep on coils of rope. Old people wrapped in sails. Lio walking the decks with a list, like Marrow would have."
],
[
"nar",
"An old iron man is sitting on the dock with a bundle of tools wrapped in sailcloth. Chain tools. Hooks and pins and a wrench as long as a child. He's been working the chains for sixty years. He won't get on the ship without them."
],
[
"crowd",
"What'll I do over there? No chains. What does an iron man do with no chains?"
],
[
"me",
"We've got a wall. It's got cracks. You can fix things."
],
[
"crowd",
"...Can I? Will they let me?"
],
[
"nar",
"{N} picks up the bundle of tools. It's heavier than it looks. He carries it up the gangplank himself and puts it down in the hold like it's the most important cargo on the ship. The old man follows it the whole way, like a dog following a coat that smells of home."
],
[
"nar",
"Lio walks along the dock with a list on a board, ticking names. Every name, he reads out loud, and the person says 'here,' and walks up the gangplank. He's doing it the way Marrow would. He never knew her long. He heard."
],
[
"nar",
"A little girl with a tin weight on a string won't let go of her grandmother's hand. The grandmother isn't going. She's too old for the sea, she says. She's staying with the Row."
],
[
"crowd",
"Go on, pet. Go with the Saltgate boy. They have laundries over there. Warm ones."
],
[
"nar",
"The girl looks at {N}. He doesn't know what to say. Then he does."
],
{
"choice": [
{
"t": "\"I'll bring her back to see you.\"",
"note": "You promised the little girl you'd bring her back to see her grandmother. She let go.",
"steps": [
[
"me",
"I'll bring you back. To see her. I promise."
],
[
"nar",
"The girl looks at him very seriously, like Pia does. Then she lets go of her grandmother's hand, one finger at a time, and walks up the gangplank."
]
],
"add": {
"promises": 1
}
},
{
"t": "Let her grandmother decide.",
"note": "You let the grandmother decide. She came too, in the end. Teo carried her.",
"steps": [
[
"nar",
"{N} doesn't say anything. He just waits. The grandmother looks at the girl, and at the ship, and at the cliff she's lived under for seventy years."
],
[
"crowd",
"...Oh, blast it. Fine. Fine! Somebody carry me. My knees are iron too."
],
[
"nar",
"Teo carries her up the gangplank like she's made of glass. She complains the whole way. She's delighted."
]
]
}
]
},
{
"L": "me",
"R": "a8_rhee"
},
{
"if": "a11_rowchose",
"then": [
[
"nar",
"Sabe's lists, not Rhee's. The old first, then the kids, then the ones Orrel knows by name. Rhee reads them out with his own mouth, in his brass voice, and gets every iron name right."
]
],
"else": [
[
"nar",
"Rhee's family are on the last ship. Mira waves from the rail with the wooden weight round her neck. Rhee doesn't wave back. He's too busy getting the next iron family aboard."
]
]
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad says goodbye to Sabe at the bottom of the gangplank. They've worked the same chain for fourteen years. They've never once said anything nice to each other. They don't start now."
],
[
"a9_sabe",
"Go on, then. Go and be a laundry man. You'll be terrible at it."
],
[
"a8_aran",
"I'll be wonderful at it. I'll sing to the sheets."
],
[
"a9_sabe",
"God help the sheets."
],
[
"nar",
"Then she grabs him and hugs him, hard, once, like a door slamming. She lets go before he can hug back. She walks off up the dock without looking round, wrapping and unwrapping the cloth on her weight."
],
[
"a8_aran",
"...Fourteen years. That's the first time she's ever touched me without hitting me."
],
{
"L": "me",
"R": "a10_seren"
},
[
"a10_seren",
"I'm not coming."
],
[
"me",
"I know."
],
[
"a10_seren",
"Someone gold has to stand in front of them when she comes down. Iron gets ignored. Gold gets listened to. For once that should be useful."
],
[
"a10_seren",
"Beat me again some time. I want to see if I'm heavier."
],
[
"me",
"Come with us. Come to the Saltgate. Nobody will Weigh you there."
],
[
"nar",
"Seren laughs. Not at him. At the idea. A girl in gold armour on Canal Street, buying bread."
],
[
"a10_seren",
"That's exactly why I can't. If I come with you, I'm just a girl who ran away. If I stay, I'm gold standing on the Row. That means something. It might mean something to the next gold girl who comes down here to eat soup."
],
[
"nar",
"She holds out her hand to shake, the gold way. Stiff, formal. {N} looks at it. Then he spits on his own palm, the iron way, Sabe's way, and holds it out."
],
[
"a10_seren",
"...That's disgusting."
],
[
"me",
"That's the Row."
],
[
"nar",
"Seren looks at his hand for a long time. Then she spits on hers. Badly. She's never done it before. And they shake."
],
{
"if": "a9_seren_row",
"then": [
[
"me",
"Was it good soup?"
],
[
"a10_seren",
"...It was really good soup."
]
],
"else": [
[
"me",
"Next time I come, I'm bringing soup."
],
[
"a10_seren",
"...Bring a lot."
]
]
},
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"The harbour mouth has a chain across it. A big one. Orrel can raise it from the House. If she does, we're not leaving."
],
[
"nar",
"As he says it, the chain comes up out of the water. Black, dripping, thick as a tower. And on it, things that live on chains."
],
[
"nar",
"And on the dock behind them, the gate to the upper steps opens. The last of the Gilded Guard, the ones who didn't walk away, come pouring down to stop the ships."
],
[
"nar",
"Seren is standing between them and the dock. Alone. In gold armour. She doesn't look back at the ships. She draws her sword."
],
[
"a10_seren",
"GO. I've got these. I've been training for eleven years to fight exactly these people. I just didn't know it."
],
[
"think",
"She's alone. She's never been alone in a fight. She's always had a whole city behind her."
],
[
"think",
"Now she's got the Row. Look."
],
[
"nar",
"Behind Seren, out of the dark, iron people with crowbars and chain-hooks and soup ladles come and stand with her. Sabe at the front, weight unwrapped for once, swinging it on its chain like a club."
],
{
"music": "battle"
},
{
"battle": {
"id": "c67b1",
"name": "The Harbour Mouth",
"area": "calder",
"tier": 36,
"mission": "escape",
"waves": [
[
[
"bat",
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
"goldguard",
10
]
],
[
[
"drake",
5
],
[
"weigher",
10
]
]
],
"ally": "corin",
"time": 60,
"tip": "The harbour chain is rising! Fight your way to the front of the ships before it closes!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c67b2",
"name": "The Harbour Chain",
"area": "calder",
"tier": 37,
"mission": "boss",
"waves": [
[
[
"bat",
16
],
[
"wraith",
10
]
]
],
"ally": "corin",
"boss": "a11_harbour",
"tip": "Boss! The chain itself is alive. Break it, or six ships stay in Calder forever!"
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
"The chain breaks in the middle and falls into the sea with a crash you can hear on the top of the cliff. Six ships go through the gap, one after the other, into the dark."
],
[
"nar",
"Behind them, on the dock, a girl in gold armour lifts her sword. All along Iron Row, lamps are lit. Forty thousand of them."
],
[
"a8_aran",
"When I came here, nobody lit a lamp at the bottom. I lit one every night. Just mine. Fourteen years."
],
[
"a8_aran",
"Look at that."
],
[
"nar",
"{N} looks. All along the bottom of Calder, in the dark, the Row is lighting lamps. Not one row. Every row. Every ledge, every stair, every door. Somebody's lighting them faster than any one lamp-man could. Somebody's lighting them all at once."
],
[
"a8_aran",
"...They're showing us the way out. Every lamp on the Row. So we can see the harbour."
],
[
"nar",
"He takes his own little lamp off its hook on the rail and holds it up, high, as high as his arm will go. It's tiny. Just one spark on a dark sea. On the dock, the whole Row sees it. And every lamp in Calder flickers, once, all together, like a wave."
],
{
"bg": "ironship"
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Out past the harbour mouth, the six ships spread out into the dark. Lio stands at the stern with his list, looking back at the cliff."
],
[
"a8_lio",
"Two thousand and six. I counted. Everyone said 'here.' I've never been in charge of a list before. Tin checks lists. Tin doesn't make them."
],
[
"a8_lio",
"I've got no weight now. I took it off on the Ninth floor and left it there. I keep touching my neck. Like a tooth that's gone."
],
[
"me",
"What are you, then?"
],
[
"a8_lio",
"...The man with the list. That'll do for now."
],
[
"nar",
"He runs his finger down the board. 'Ana, aged four. Bel, aged eighty-one. Tam, aged sixteen, broken arm, very brave, do not tell him I wrote that.' He's written something next to every name. Not a weight. A little note. Who they are."
],
[
"a8_lio",
"On the Weighing House lists, there's a name and a metal. That's all. I wanted to see what happened if you wrote something else."
],
[
"me",
"What happened?"
],
[
"a8_lio",
"It took nine hours. My hand hurts. And I know every single one of them now. It's the best list I've ever made."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"On the deck, Rhee's daughter Mira finds {N}. She's wearing the little wooden weight with SALTGATE carved on it. Nothing else round her neck. Her tin one is gone."
],
[
"crowd",
"I threw it in the sea. Papa said I could. He threw his brass one in his pocket. Not the sea. Just his pocket. He says it's a start."
],
[
"crowd",
"Is it true there's no weights where you live? At all? What do the kids do?"
],
[
"me",
"Mostly they ask me to do the bees."
],
[
"crowd",
"...What's the bees?"
],
[
"nar",
"So {N} does the bees. Five sparks round Mira's head, round and round, in the dark at sea, and she laughs so loudly half the ship wakes up, and nobody, not one person, tells her to be quiet."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Then something else. On the dock, at the very end, small and grey and very still, someone is watching the ships leave. Not gold. Not iron. A small old woman in a plain dark coat, with a gold weight the size of a fingernail on a worn chain."
],
[
"nar",
"She doesn't wave. She doesn't call the guards. She just watches, with her hands folded, like someone watching a play they've seen before."
],
[
"think",
"Orrel. Down at the dock. Alone."
],
[
"think",
"Seren said she never came down. Not once. Not in seventeen years."
],
[
"nar",
"By the time {N} looks again, she's gone."
],
{
"gain": {
"gold": 2040,
"xp": 6900
}
},
[
"log",
"Six ships, two thousand iron people. Seren stayed to stand in front of the Row. 'Beat me again some time.'"
],
[
"log",
"Broke the harbour chain. Behind us, forty thousand lamps on Iron Row. Dad lit one every night for fourteen years."
]
]
},
{
"id": "c68",
"act": 11,
"title": "Wake",
"req": 50,
"blurb": "A goodbye at sea. A fleet behind. And something wrong with the wall at home.",
"steps": [
{
"title": "Wake"
},
{
"bg": "ironship"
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
"The second morning at sea, they say goodbye to Marrow."
],
[
"nar",
"There's no body. There's her spare spear, and the little book she counted in. Teo holds them. He hasn't let go of them since the shaft."
],
[
"nar",
"Hanne reads out the last page of the book. It's a list. Every landing on Shaft Forty. Six, six, six, six, six."
],
[
"nar",
"And at the very bottom, in pencil, she must have written it on the stair. Five. All out. Good."
],
[
"teo",
"She counted us right to the end."
],
[
"nar",
"Then everyone says something. One at a time. Nobody planned it. Hanne goes first, because Hanne always has her notes."
],
[
"hanne",
"She was the only one who ever asked to see my crack logs. She read all nine years. She said they were the most boring thing she'd ever read. She read them twice."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"She called me 'Lieutenant' every time, even when I told her not to. Especially when I told her not to. Nobody else ever made it sound like a joke and a compliment at the same time."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"I only knew her a week. She counted me on every landing. Fourteen years, nobody counted me. Six. Good. Up. I'll never forget that."
],
{
"L": "me",
"R": "teo"
},
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"I only met her on the ship. She told me tin was a stupid metal and gave me half her bread. In that order. I didn't know you could be rude and kind in the same sentence. She did it all the time."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"She never once bowed to me. Not once, in all the weeks I was in your city. I found it very rude. I'd like to apologise to her for finding it rude."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo doesn't speak. Teo puts his hand on the rail, and from under his fingers, moss grows along the wood, all the way round the ship, green and gold, in one long line. When it's done, he takes his hand away. That's what he says."
],
[
"nar",
"Then it's {N}'s turn."
],
{
"choice": [
{
"t": "\"Never ordinary.\"",
"note": "At Marrow's goodbye you said: never ordinary. Teo nodded.",
"steps": [
[
"me",
"D on her papers. Spear. Ordinary. That's what they wrote."
],
[
"me",
"Never ordinary. Not once. Not one day."
],
[
"nar",
"Teo nods. Just once. Hard."
]
]
},
{
"t": "\"A woman who counts.\"",
"note": "At Marrow's goodbye you said: a woman who counts. It's what she wanted.",
"steps": [
[
"me",
"She told me once what she'd be, if nobody had ever written anything on a paper. She said: a woman who counts."
],
[
"me",
"She was. All the way to the top. She was."
]
]
},
{
"t": "Count out loud. All of you.",
"note": "At Marrow's goodbye you counted everyone out loud, the way she did. Everyone on the ship said 'here'.",
"steps": [
[
"nar",
"{N} doesn't make a speech. He just starts counting. Out loud. Everyone on the deck. One. Two. Three. And each person, when he gets to them, says 'here.'"
],
[
"nar",
"Iron sailors. Kids. Old people in sails. Lio. Rhee. Mira, with her wooden weight. Two hundred and eleven people, on one ship, saying 'here.'"
],
[
"nar",
"It takes a long time. Nobody minds."
]
],
"set": {
"a11_counted": 1
}
}
]
},
[
"nar",
"Teo drops the spear into the sea. It sinks. And down below, very far down, the water lights up. Gently. Like someone catching it."
],
[
"think",
"The Deep took her home. It knows her too."
],
[
"nar",
"Teo stands at the rail long after everyone else has gone. Lio brings him a cup of tea and stands next to him and doesn't say anything. After a while, Teo takes the counting book out of his shirt. He opens it at a clean page and holds it out to Lio, with the pencil."
],
[
"teo",
"Count the ship. All of it. Everyone. Like she would."
],
[
"nar",
"Lio looks at him. Then he takes the pencil. And he goes round the whole ship, two thousand and six people, and the crew, and Rhee, and Dad, and every one of the Company, and writes them all down in Marrow's book. It takes him all afternoon. When he gives it back, Teo reads the last line. 'Teo. Counted.'"
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"That afternoon, a lookout shouts. Sails. Behind them. Grey sails with brass weights. Ten. Twenty. More."
],
[
"a8_rhee",
"Orrel's fleet. She's coming for the Saltgate. For the light in your wall. The biggest store of light outside the Deep."
],
[
"a8_aran",
"She wants it for when the Deep dies. Two thousand Saltmere souls. Enough to tip any scale."
],
{
"L": "me",
"R": "corin"
},
[
"corin",
"Twenty ships, maybe more. We've got six, full of kids and grandmothers. We can't fight. We can only run. Where do we run?"
],
{
"choice": [
{
"t": "\"Through the drowned town. Saltmere.\"",
"note": "You led the ships home through the drowned streets of Saltmere, where the big ships couldn't follow.",
"steps": [
[
"me",
"Through Saltmere. The drowned town. It's shallow. Roofs everywhere. Their big ships can't follow us in. Ours are small."
],
[
"a8_rhee",
"...Through a town. Under the water. In the dark."
],
[
"me",
"The people there know us. They'll help."
],
[
"nar",
"Rhee looks at him like he's mad. Then he goes to the helm himself."
]
],
"set": {
"a11_saltmere": 1
}
},
{
"t": "\"Straight home. As fast as we can.\"",
"note": "You told the ships to run straight home, flat out. Every sail. No tricks.",
"steps": [
[
"me",
"Straight home. Every sail up. Every oar out. No tricks. Just fast."
],
[
"a8_rhee",
"They're faster than us."
],
[
"me",
"Not if we don't stop. Not if we don't look back."
]
],
"set": {
"a11_straight": 1
}
}
]
},
{
"L": "me",
"R": "corin"
},
[
"corin",
"Grey ships are built for chasing. They'll be on us by tomorrow night, whatever we do. We can't fight with kids on board. We can only run, and we can't run faster than the wind."
],
[
"me",
"Then we make them busy. Something they have to deal with first."
],
[
"corin",
"Like what?"
],
[
"nar",
"And then the sea answers for them. Out in front of Orrel's fleet, the water bulges. Something is coming up. Something they've brought."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"In front of the fleet, something huge is swimming. On a chain again. The Wake. They've caught it and sent it after the ships."
],
{
"music": "battle"
},
{
"battle": {
"id": "c68b1",
"name": "Rear Deck",
"area": "ironship",
"tier": 37,
"mission": "survive",
"waves": [
[
[
"bat",
24
],
[
"wraith",
18
]
],
[
[
"spider",
16
],
[
"drake",
5
]
],
[
[
"goldguard",
12
],
[
"weigher",
10
]
],
[
[
"chainbound",
5
],
[
"wraith",
16
]
]
],
"ally": "teo",
"time": 80,
"tip": "The fleet's scouts caught up. Hold the last ship's deck while the others get ahead!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c68b2",
"name": "The Hunter",
"area": "ironship",
"tier": 37,
"mission": "boss",
"waves": [
[
[
"wraith",
16
],
[
"bat",
10
]
]
],
"ally": "hanne",
"boss": "a11_hunter",
"tip": "Boss! The Wake, re-chained and hurt and furious. Cut it loose!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"At the end, {N} breaks its chain. For a second the Hunter goes still in the water. Then it turns, mad with pain, and comes back up at the ships. {N} meets it at the rail. The last shot goes in through its open mouth. The light inside it goes out all at once, and it rolls over and sinks, trailing gold like blood."
],
[
"a8_lio",
"You had to."
],
[
"me",
"It wasn't hunting us. It was being dragged. Too long. It didn't know how to stop."
],
[
"a8_lio",
"Like the Wake. Like Corvo. Like the iron on the chains. Like us, for fourteen years, your dad says."
],
[
"a8_lio",
"Do you think it knew? At the end?"
],
[
"me",
"I think it's going home now. It doesn't have to know. It just has to go."
],
[
"nar",
"Far below the ship, the water glows, for a second, warm and gold, and then goes dark. Like a door closing softly behind someone."
],
{
"L": "me",
"R": "a8_aran"
},
{
"music": "story"
},
{
"L": "me",
"R": "a8_aran"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne sits on the deck with her notebook, looking at the place in the water where the Hunter went down. She's drawn it. Not the fight. The moment after, when its light went down toward home."
],
[
"hanne",
"Everything wants to go back to where it came from. The lights. The Hunter. Your dad. Lio's mum. Marrow. It's the same pull. I keep drawing it and it's always the same line."
],
[
"me",
"What about us?"
],
[
"hanne",
"Us too. We're going back to the Saltgate. ...I wonder what it'll look like. We've been gone six weeks. I've never been gone from it six days."
],
[
"nar",
"That last night at sea, {N} can't sleep. He finds Dad on the deck, trimming the wick of the ship's lamp. It doesn't need trimming. Dad's doing it anyway."
],
[
"a8_aran",
"Tomorrow, then."
],
[
"me",
"Tomorrow."
],
[
"a8_aran",
"What if she doesn't want me back? Fourteen years. She's got a life. You've all got lives. I'm a man who went out on a boat to look at some lights."
],
{
"choice": [
{
"t": "\"She kept your knife.\"",
"note": "You reminded Dad that Mom kept his knife in the drawer for fourteen years. He held it for the rest of the night.",
"steps": [
[
"me",
"She kept your knife. Fourteen years. In the kitchen drawer. She never used it. She cleaned it."
],
[
"nar",
"Dad takes the knife out of his pocket and looks at it. He doesn't say anything else that night. He just holds it."
]
]
},
{
"t": "\"Then ask her.\"",
"note": "You told Dad to ask Mom if she wants him back. Like the Row taught you.",
"steps": [
[
"me",
"Then ask her. Don't decide for her. Ask. That's the whole thing, isn't it? That's what we keep finding out. Ask."
],
[
"a8_aran",
"...When did you get wise?"
],
[
"me",
"I've been around a lot of people who weren't."
]
],
"set": {
"a11_ask_mom": 1
}
}
]
},
{
"music": "tense"
},
[
"nar",
"They sit on the deck together until the stars start to go. Dad tells {N} about the first time he saw Mom. She was hanging out sheets, and he was up a ladder fixing the lamp outside the laundry, and she told him he was doing it wrong. He was. He did it wrong on purpose every week for a month after that, so she'd come out and tell him again."
],
[
"me",
"Does she know that?"
],
[
"a8_aran",
"No. Don't ever tell her. It's the only secret I've got left."
],
[
"nar",
"Then he's quiet for a long time, watching the dark water. When he speaks again, his voice is different. Smaller."
],
[
"a8_aran",
"I used to sing to the chain so I wouldn't hear it. Did you know? The sound it makes. Like a long sigh, all day, coming up from the Deep. If I stopped singing, I'd hear it, and I'd think about you, and I couldn't work."
],
[
"me",
"You can stop singing now."
],
[
"a8_aran",
"...I don't think I can. I think I'll sing badly for the rest of my life. Your mother's going to have to get used to it."
],
[
"nar",
"At dawn on the fourth day, the Saltgate comes up out of the sea. Home."
],
{
"if": "a11_saltmere",
"then": [
[
"nar",
"They come in through Saltmere at first light, over the drowned roofs. And under the water, in the streets, very faintly, the town's old lamps flicker on, one after another, lighting the way. Two thousand people in a wall can't come out. But a few, it turns out, stayed behind to light the streets."
]
],
"else": [
[
"nar",
"They come in flat out, every sail full, the fleet's grey sails a smudge on the horizon behind them. Close. Too close. But not close enough."
]
]
},
[
"nar",
"But something's wrong. The wall should be black and warm. It's black. But along the top, every twenty steps, there's a brass lamp. Lit. Humming."
],
[
"hanne",
"Those are Measuring lamps."
],
[
"think",
"We were gone six weeks. Two weeks short, and the Levy starts by itself."
],
[
"think",
"Grell built the lamps."
],
[
"nar",
"On the deck, nobody says anything. Lio, who has never seen the Saltgate, stares at it with his mouth open. Two thousand iron people crowd to the rails of six ships to see the place they've been promised. And it looks exactly like the place they've just left. Lamps on a wall. Light being taken."
],
[
"a8_lio",
"...Oh. Oh, no."
],
[
"nar",
"Dad is at the rail. His face has gone very still. He's looking at the laundry, small and far away on Canal Street, where a tiny figure is standing on the step, shading her eyes against the sun."
],
{
"gain": {
"gold": 2100,
"xp": 7000
}
},
[
"log",
"Said goodbye to Marrow at sea. Her last page: 'Five. All out. Good.' The Deep caught her spear. It knows her too."
],
[
"log",
"Orrel's fleet is coming for the Saltgate. We put the Hunter down. Home: the wall has brass Measuring lamps on it again. The Levy started."
]
]
}
],
"jobs": [
{
"id": "j_a10_pipes",
"tip": "Some of Orrel's drinkers survived. Break more pipes off the Deep.",
"name": "Broken Straws",
"giver": "hanne",
"req": 50,
"area": "seam",
"tier": 35,
"mission": "clear",
"time": 0,
"waves": [
[
[
"knight",
18
],
[
"golem",
4
]
],
[
[
"mage",
12
],
[
"knight",
12
]
],
[
[
"golem",
6
],
[
"spider",
14
]
]
],
"boss": null,
"reward": {
"gold": 1100,
"xp": 3300
},
"intro": [
[
"hanne",
"Thirty-nine drinkers left. I made a list. Obviously. Let's make it thirty-eight."
]
]
}
],
"pits": []
});})();
