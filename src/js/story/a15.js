/* MEASURED - part a15: Measured, chapters 95-100. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a15",
"cast": {},
"bosses": {
"a16_hollow": {
"name": "The Hollow",
"title": "What is left after taking",
"draw": "wraith",
"hp": 67200,
"dmg": 218,
"spd": 125,
"r": 50,
"s": 3.6,
"col": "#20202c",
"bul": "#b0b0d0",
"pat": [
"ring",
"summon:wraith",
"chase",
"spiral",
"slam",
"rain",
"teleport"
]
},
"a16_maw": {
"name": "The Hollow Maw",
"title": "It came up every shaft at once",
"draw": "drake",
"hp": 68400,
"dmg": 222,
"spd": 130,
"r": 52,
"s": 3.7,
"col": "#2a3040",
"bul": "#a0c0e0",
"pat": [
"lunge",
"beam",
"rain",
"summon:bat",
"spiral",
"lunge",
"ring"
]
},
"a16_chainship": {
"name": "Orrel's Chain-Ship",
"title": "Still crewed. Still chained. Full of Hollow.",
"draw": "golem",
"hp": 69600,
"dmg": 226,
"spd": 70,
"r": 54,
"s": 3.8,
"col": "#1a1a22",
"bul": "#ffe08a",
"pat": [
"slam",
"summon:knight",
"fan",
"rain",
"slam",
"beam",
"ring"
]
},
"a16_lampeater": {
"name": "The Lamp Eater",
"title": "It goes for the signal towers",
"draw": "wraith",
"hp": 70800,
"dmg": 230,
"spd": 120,
"r": 50,
"s": 3.7,
"col": "#2a2230",
"bul": "#ffd890",
"pat": [
"chase",
"beam",
"summon:wraith",
"spiral",
"rain",
"teleport",
"ring"
]
},
"a16_scale": {
"name": "The Empty Scale",
"title": "It weighs everything as nothing",
"draw": "golem",
"hp": 76000,
"dmg": 240,
"spd": 75,
"r": 58,
"s": 4.0,
"col": "#c8a040",
"bul": "#fff8e0",
"pat": [
"beam",
"slam",
"summon:knight",
"spiral",
"rain",
"ring",
"fan",
"slam",
"beam"
]
},
"a16_seren": {
"name": "Seren, Visiting",
"title": "A friendly fight. She does not do friendly.",
"draw": "person",
"hp": 40000,
"dmg": 150,
"spd": 170,
"r": 22,
"s": 1.4,
"col": "#c8a040",
"bul": "#fff4c0",
"pat": [
"lunge",
"fan",
"teleport",
"ring",
"lunge",
"beam"
],
"cast": "a10_seren"
}
},
"chapters": [
{
"id": "c95",
"act": 16,
"title": "Full",
"req": 50,
"blurb": "The whole Deep, in one pair of hands. Too much. Don't drop it.",
"steps": [
{
"title": "Full"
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
"The whole Deep pours into {N}. Every gram of it. He doesn't decide to take it. It just comes, because he's the one with his hand open."
],
[
"nar",
"It's too much. It's like holding the sea in a cup. Light pours out of his eyes, his mouth, the cracks between his fingers."
],
[
"nar",
"And it isn't just light. It's everything the light remembers. Every person who ever borrowed a bit of it. It all comes in at once."
],
[
"nar",
"A fisherman's wife on a shore he's never heard of, laughing at a joke. A boy learning to whistle. An old man in a desert, a desert, he's never seen a desert, counting stars. A woman singing to a chain. Millions of ordinary Tuesdays, pouring through him like a river through a keyhole."
],
[
"think",
"There are other shores. Lots. Far away. I can feel them. Places that aren't on any map Hanne has."
],
[
"think",
"They all borrowed from here. All of them."
],
[
"think",
"Don't drop it. If I drop it, it dies."
],
[
"think",
"Don't hold it too tight. If I hold it too tight, I'm her."
],
[
"a10_seren",
"{N}. You're glowing like a lighthouse. Can you walk?"
],
[
"me",
"Don't know. Let's find out."
],
[
"nar",
"Orrel lies on the nothing-floor. Small. Old. Her edges still look like water. Seren looks at her for a long moment. Then she picks her up, like a sack of flour, and puts her over one shoulder."
],
[
"a10_seren",
"Don't say anything. I'm not being kind. I want her to see what happens next."
],
[
"nar",
"Behind them, where the light used to be, is something else. Not dark. Empty. A hole in the shape of everything Orrel drank. It's called the Hollow, Hanne will say later. It's what's left after taking."
],
[
"nar",
"And it's hungry for what {N} is holding."
],
{
"choice": [
{
"t": "Hold the Deep close. Don't spill a drop.",
"note": "Holding the whole Deep, you held it close and tight. It hurt more. You didn't spill any.",
"steps": [
[
"nar",
"{N} pulls it all in tight. Every drop. It burns like holding a coal in each hand. He doesn't spill any."
],
[
"think",
"Not one. Not one person. Not one Tuesday."
]
],
"set": {
"a16_tight": 1
}
},
{
"t": "Hold it gently. Let it breathe.",
"note": "Holding the whole Deep, you held it gently, like a bird. It hurt less. It trusted you more.",
"steps": [
[
"nar",
"{N} opens his hands a little. Not dropping. Just not squeezing. The way you'd hold a bird that's hurt."
],
[
"nar",
"The light stops thrashing. It settles. It's still too much. But it isn't fighting him now. It's leaning on him. Like a tired person on a train."
]
],
"set": {
"a16_gentle": 1
}
}
]
},
{
"music": "battle"
},
{
"battle": {
"id": "c95b1",
"name": "Up the Waterfall",
"area": "shaft",
"tier": 51,
"mission": "escape",
"waves": [
[
[
"hollowling",
28
],
[
"lampless",
24
]
],
[
[
"deepeel",
22
],
[
"weigher",
16
]
],
[
[
"taker",
9
],
[
"hollowling",
22
]
],
[
[
"drake",
7
],
[
"goldguard",
18
]
]
],
"ally": "a10_seren",
"time": 75,
"tip": "The Hollow is chasing the light you're carrying. Climb toward Dad's lamps. Don't stop!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c95b2",
"name": "The Hollow",
"area": "shaft",
"tier": 51,
"mission": "boss",
"waves": [
[
[
"hollowling",
22
],
[
"lampless",
14
]
]
],
"ally": "a10_seren",
"boss": "a16_hollow",
"tip": "Boss! The Hollow caught up. It wants the light in your hands. Push it back down!"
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
"The Hollow sinks. Above, a line of small, steady lamps. Dad, sitting against the rock with his leg in a splint, still cleaning glass."
],
[
"a8_aran",
"There you are. You're very bright. Is that normal?"
],
[
"me",
"No."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne takes one look at him and sits down hard."
],
[
"hanne",
"You're holding the whole Deep. Alone. If you let go, it dies. If you don't..."
],
[
"me",
"I burn out."
],
[
"hanne",
"A day. Maybe less. I hate guessing."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad pulls himself along the rock with his broken leg until he's next to {N}. He takes his son's burning hand in both of his own. It hurts him. He doesn't let go."
],
[
"a8_aran",
"When I brought that spark home in a jar, you grabbed it. Before I could stop you. You laughed."
],
[
"a8_aran",
"I've thought about that every day for sixteen years. Whether I did that. Whether all this is my fault. A man with a jar."
],
[
"me",
"It's not your fault, Dad. It's your present."
],
[
"nar",
"Dad makes a sound that isn't a laugh or a sob. Both. Pia climbs into his lap, broken leg and all, and he lets her."
],
{
"gain": {
"gold": 3200,
"xp": 9700
}
},
[
"log",
"The whole Deep poured into me. It's like holding the sea in a cup. Seren carried Orrel out over her shoulder. 'I'm not being kind.'"
],
[
"log",
"Beat the Hollow, the empty thing left after taking. If I let go, the Deep dies. If I don't, I burn out. A day, maybe less."
]
]
},
{
"id": "c96",
"act": 16,
"title": "The Hollow Rises",
"req": 50,
"blurb": "Forty shafts breathe out cold at once. Corin can't hold a sword. He can shout.",
"steps": [
{
"title": "The Hollow Rises"
},
{
"bg": "ironrow"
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
"They carry Dad up two thousand steps. Teo carries him, mostly. Dad complains the whole way. It's the happiest {N} has ever seen him."
],
[
"nar",
"At the top, Iron Row is screaming. Every shaft in Calder, all forty of them, is breathing out cold. The Hollow is coming up all of them at once. It knows where the light is."
],
[
"corin",
"Right! I can't hold a sword! I CAN shout! Iron Row, listen to me!"
],
[
"corin",
"Lamps on every shaft mouth! Crowbars behind the lamps! Old people and kids to the Giving Table! Quill, stop writing and RUN!"
],
{
"L": "me",
"R": "quill"
},
[
"quill",
"I'm nearly finished with this name."
],
[
"corin",
"QUILL."
],
[
"nar",
"And then the Row does something nobody told it to. Old people and kids carry the fire-pit coals to every shaft mouth in a bucket chain. Forty shafts. Forty fires. Light at every hole the Hollow could come out of."
],
[
"nar",
"Gold guards from the Weighing House come down the nine hundred steps. Not to fight. Some of them are carrying buckets."
],
[
"a10_seren",
"That's Iver. And Cass. The ones from the ring. Their weights are gone. They took them off themselves."
],
{
"music": "battle"
},
{
"battle": {
"id": "c96b1",
"name": "Forty Shafts",
"area": "ironrow",
"tier": 51,
"mission": "hold",
"waves": [
[
[
"hollowling",
26
],
[
"deepeel",
20
]
],
[
[
"taker",
9
],
[
"lampless",
24
]
],
[
[
"weigher",
18
],
[
"hollowling",
20
]
],
[
[
"ogre",
7
],
[
"drake",
6
]
]
],
"ally": "corin",
"time": 85,
"tip": "The Hollow is coming up every shaft in Calder. Hold Iron Row with everyone!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c96b2",
"name": "The Hollow Maw",
"area": "ironrow",
"tier": 52,
"mission": "boss",
"waves": [
[
[
"lampless",
20
],
[
"hollowling",
14
]
]
],
"ally": "a9_sabe",
"boss": "a16_maw",
"tip": "Boss! It came up every shaft at once and met in the middle. It's big. Corin's shouting at it. Help him."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"The Maw sinks. The Hollow pulls back into the shafts to wait. It's patient. It has all the time {N} doesn't."
],
[
"nar",
"Orrel is awake. They've put her in Sabe's kitchen, in a chair, with a blanket over her knees. Sabe stands in the door with a crowbar and doesn't take her eyes off her."
],
[
"a9_orrel",
"It can't be held by one person. The Deep. I knew that. I always knew that."
],
[
"me",
"Then why did you try?"
],
[
"a9_orrel",
"Because I was the only one willing to burn. Nobody else would. I checked. For sixty years, I checked."
],
[
"me",
"Or everyone. A little."
],
[
"a9_orrel",
"You keep saying that. Like it's easy."
],
[
"me",
"It's not easy. It's just possible."
],
[
"a9_orrel",
"...You sound like her."
],
[
"me",
"Who?"
],
[
"nar",
"Orrel doesn't answer. She looks down at her hands, folded on the blanket, very old and very clean."
],
[
"a9_sabe",
"Ask her tomorrow. She's tired. Even monsters get tired. Out. Both of you. I've got a crowbar and a kettle and I'm using both tonight."
],
{
"gain": {
"gold": 3240,
"xp": 9800
}
},
{
"bg": "ironrow"
},
{
"L": "me",
"R": "a10_seren"
},
[
"nar",
"{N} can't sleep. He's glowing too much to sleep. He sits at the top of Shaft Forty and lights up the whole cliff, like a lighthouse that can't turn off. Seren sits with him, because she can't sleep either."
],
[
"a10_seren",
"When this is over. If. What will you do?"
],
{
"choice": [
{
"t": "\"Go home. Do the laundry.\"",
"note": "You told Seren you'd go home and do the laundry. She laughed for a full minute.",
"steps": [
[
"me",
"Go home. Do the laundry. Tuesday. Big copper. Mom shouting."
],
[
"nar",
"Seren laughs. Properly. For a full minute. She has to hold onto the rock."
],
[
"a10_seren",
"You broke the Ninth Scale and you want to do LAUNDRY."
],
[
"me",
"Somebody has to."
]
],
"set": {
"a16_laundry": 1
}
},
{
"t": "\"See where the other lights come from.\"",
"note": "You told Seren you'd want to find the other shores you felt in the Deep. She wants to come.",
"steps": [
[
"me",
"I felt other shores. When the Deep came into me. Lots. Far away. Deserts. Snow. People singing in languages nobody's ever heard here."
],
[
"me",
"I'd like to see them. One day."
],
[
"a10_seren",
"...So would I. I've never seen anything that wasn't Calder. Take me with you. I'm good with a sword and terrible with people. That's half a team."
]
],
"set": {
"a16_othershores": 1
}
}
]
},
[
"log",
"The Hollow came up all forty shafts at once. Corin can't hold a sword, but he can shout. He shouted Quill away from his table."
],
[
"log",
"Beat the Hollow Maw. Orrel is in Sabe's kitchen. 'I was the only one willing to burn.' 'Or everyone. A little.'"
]
]
},
{
"id": "c97",
"act": 16,
"title": "Orrel",
"req": 50,
"blurb": "A kitchen on Iron Row. A question nobody asked her. Then her own ship comes for her.",
"steps": [
{
"title": "Orrel"
},
{
"bg": "room"
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"That night, {N} sits in Sabe's kitchen with Orrel. He's still glowing. It hurts. It's easier to talk than to think about it."
],
[
"me",
"Where were you born?"
],
[
"nar",
"Orrel looks at him for a long time. Then she points at the floor."
],
[
"a9_orrel",
"Here. Iron Row. Two doors down. My mother sewed sails. My father dug."
],
[
"a9_sabe",
"...What?"
],
[
"a9_orrel",
"When I was six, they Weighed me. Tin. I was the lightest child on the Row. The other kids called me Pinch."
],
[
"a9_orrel",
"Then a gold woman came and Weighed me again, on a better scale, and it read gold. They took me up the nine hundred steps that day. I never saw my mother again."
],
[
"me",
"Who was she? The gold woman who Weighed you again."
],
[
"a9_orrel",
"...She wasn't gold. That's the thing nobody ever believed. Her weight was white. White, like bone. I've never seen another one, in sixty years. I've looked."
],
[
"a9_orrel",
"She didn't live in Calder. She came on a ship with white sails, and Weighed six children, and took me, and gave me to the Weighing House, and left. She said one thing to me, on the steps. I've never forgotten it."
],
[
"me",
"What?"
],
[
"a9_orrel",
"'We'll be back to check your work.'"
],
[
"nar",
"The kitchen goes very quiet. Even the kettle stops."
],
[
"think",
"White weight. White sails. Somebody taught Calder how to Weigh. Somebody gave her the idea."
],
[
"think",
"And they said they'd come back."
],
[
"a9_orrel",
"The first scale was wrong. So I built better ones. Then better ones. So no child would ever be weighed wrong again."
],
[
"me",
"And then you weighed everyone."
],
[
"a9_orrel",
"...Yes. It turns out that's the same mistake. Only bigger."
],
{
"if": "a14_asked_o",
"then": [
[
"me",
"The gold weight on Scale Seven. With the O."
]
],
"else": [
[
"me",
"On Scale Seven, there's a gold weight on the shelf. With a card. O."
]
]
},
[
"a9_orrel",
"...I climbed the Nine at fifteen. Like Seren. On Seven, I couldn't think of anything I couldn't live without. I had nothing. So I took off my weight and put it in. Me. The O is me."
],
[
"a9_orrel",
"The door opened. I never went back for it. I never went back for myself."
],
{
"if": "a9_put_self",
"then": [
[
"think",
"I stepped into the pan too. On Seven. The arm didn't move. The door opened anyway."
],
[
"think",
"She did the same thing I did. Sixty years ago. And then she never came back for herself."
]
],
"else": [
[
"think",
"She put herself in. Sixty years ago. And never went back."
]
]
},
[
"nar",
"Nobody says anything. Sabe puts the crowbar down. Very slowly. On the table."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Then Rhee bangs on the door. His arm's still in a sling."
],
[
"a8_rhee",
"The harbour. Her ship. The black one with the chains. It's sailing on its own. Something's inside it."
],
[
"nar",
"Orrel's chain-ship. All her chained crews were freed in the fleet. All but one ship, the one she kept for herself. The Hollow has filled it like water fills a hull. And it's coming for the kitchen. For her."
],
{
"music": "battle"
},
{
"battle": {
"id": "c97b1",
"name": "The Harbour Steps",
"area": "blackship",
"tier": 52,
"mission": "protect",
"waves": [
[
[
"hollowling",
26
],
[
"goldguard",
18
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
9
],
[
"hollowling",
20
]
],
[
[
"ogre",
7
],
[
"goldguard",
16
]
]
],
"ally": "a9_sabe",
"protect": "a9_orrel",
"tip": "The Hollow wants what's left in Orrel. Protect her on the harbour steps!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c97b2",
"name": "Orrel's Chain-Ship",
"area": "blackship",
"tier": 52,
"mission": "boss",
"waves": [
[
[
"goldguard",
20
],
[
"hollowling",
12
]
]
],
"ally": "a8_rhee",
"boss": "a16_chainship",
"tip": "Boss! Her own ship, full of Hollow. The chains still rattle. Sink it."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"The chain-ship sinks in Calder harbour. The chains go down last, rattling, then quiet."
],
[
"nar",
"Orrel watches from the steps. She's shaking. Iron doesn't shake, Sabe says, later. Iron does, actually."
],
{
"choice": [
{
"t": "Ask her to give, at the end.",
"set": {
"a16_asked": 1
},
"note": "You asked Orrel if she'd give a spark when the time comes. She didn't answer. She didn't say no.",
"steps": [
[
"me",
"Tomorrow, everyone's going to give. On purpose. Both shores. Will you?"
],
[
"a9_orrel",
"...Nobody has asked me for anything in sixty years. They just did what I said."
],
[
"me",
"I'm asking."
],
[
"nar",
"She doesn't answer. She doesn't say no either."
]
]
},
{
"t": "Don't ask her. Let her decide.",
"set": {
"a16_notasked": 1
},
"note": "You didn't ask Orrel to give. You told her the table would be there.",
"steps": [
[
"me",
"Tomorrow there's a table. Blue felt. You know where it is."
],
[
"a9_orrel",
"You're not going to ask me?"
],
[
"me",
"No. You'd say yes because you have to. That doesn't count."
],
[
"nar",
"She looks at him like he's the strangest thing she's ever seen. Maybe he is."
]
]
}
]
},
{
"gain": {
"gold": 3280,
"xp": 9900
}
},
[
"log",
"Orrel was born on Iron Row. Weighed tin at six. Weighed again, gold, and taken up the steps. 'So no child would ever be weighed wrong.'"
],
[
"log",
"'It turns out that's the same mistake. Only bigger.' Protected her from the Hollow and sank her chain-ship in Calder harbour."
]
]
},
{
"id": "c98",
"act": 16,
"title": "Everyone, On Purpose",
"req": 50,
"blurb": "Light goes faster than boats. Midnight. One spark. If you want to.",
"steps": [
{
"title": "Everyone, On Purpose"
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
"Morning. {N} can't stand up any more. He lies on a roof on Iron Row with the light pouring off him like steam. Dad sits next to him with his leg out."
],
[
"me",
"We need both shores. Everyone. At the same time. The Saltgate's a week away by sea."
],
[
"a8_aran",
"Lamps."
],
[
"me",
"What?"
],
[
"a8_aran",
"Fourteen years at the bottom of a cliff, I learned one thing. Light goes faster than boats."
],
[
"nar",
"Dad draws it on the roof with chalk. Lamp to lamp to lamp. The fleet is still spread across the sea, the iron ships going home, the Saltgate boats coming out. Every ship lights a signal lamp. Each one passes the message to the next. Calder to the Saltgate in an hour."
],
[
"a8_aran",
"The message is simple. Midnight. One spark. If you want to."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"The Steady will be the first lamp. I'll hold it with one arm. I've got one good arm. It's enough."
],
[
"nar",
"The message goes out at noon. Ship to ship. Lamp to lamp. And in the afternoon, an answer comes back the same way: one long flash from the Saltgate. Mrs Fenn's signal. It means: yes."
],
[
"nar",
"Then more lamps. From ships in between. From the fishing boats on the Saltgate side. From lighthouses on headlands nobody on the First Shore knew existed. Yes. Yes. Yes. Lamp to lamp to lamp, all afternoon, like a sentence being passed down a very long table."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"Pia sits on the roof next to Dad with Hanne's notebook, reading the flashes out loud."
],
[
"pia",
"'The Pit says yes. Bran says seventy-thirty.' 'Isolde says she's counting.' 'Mrs Fenn says please and thank you.' 'Odile says rent is free tonight.' 'Grell says he's sorry.' 'Corin says...' Oh. Corin's here. Never mind."
],
[
"pia",
"'Maren Vey says come home.' ...'Maren Vey says bring the soup pot.'"
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Then, at dusk, the Hollow comes up for the lamp towers. It knows. It's going for the signal."
],
{
"music": "battle"
},
{
"battle": {
"id": "c98b1",
"name": "The Signal Towers",
"area": "ironrow",
"tier": 52,
"mission": "survive",
"waves": [
[
[
"hollowling",
28
],
[
"lampless",
24
]
],
[
[
"deepeel",
22
],
[
"weigher",
18
]
],
[
[
"taker",
9
],
[
"hollowling",
22
]
],
[
[
"drake",
7
],
[
"goldguard",
18
]
]
],
"ally": "teo",
"time": 90,
"tip": "Keep the signal lamps lit until midnight! The Hollow is climbing the towers. Every lamp counts."
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c98b2",
"name": "The Lamp Eater",
"area": "ironrow",
"tier": 53,
"mission": "boss",
"waves": [
[
[
"hollowling",
22
],
[
"lampless",
14
]
]
],
"ally": "a10_seren",
"boss": "a16_lampeater",
"tip": "Boss! It eats lamps. Two minutes to midnight. Get up. One more fight."
}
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
"Five minutes to midnight. {N} can stand again, just. The light is coming off him in sheets now. Everyone can see it from the whole Row. A boy on fire who isn't burning, yet."
],
{
"choice": [
{
"t": "Go and stand by Quill's table.",
"note": "At midnight you stood by Quill's Giving Table on Iron Row.",
"steps": [
[
"nar",
"He goes down to the blue felt. Quill looks up, pen ready. They don't say anything. They don't need to. Two years ago, at a table like this, one of them wrote 'Negligible' and the other one walked out."
],
[
"quill",
"Ready when you are, Mr Vey."
],
[
"me",
"Ready."
]
],
"set": {
"a16_mid_quill": 1
}
},
{
"t": "Stay on the roof with Dad and Pia.",
"note": "At midnight you stayed on the roof with Dad and Pia, holding their hands.",
"steps": [
[
"nar",
"He stays on the roof. Dad on one side. Pia on the other. He holds both their hands. It burns them. Neither of them lets go."
],
[
"pia",
"Rule one."
],
[
"me",
"Rule one."
]
],
"set": {
"a16_mid_family": 1
}
}
]
},
[
"nar",
"Midnight."
],
[
"nar",
"On the Saltgate, Mom stands at Quill's old table in the Hall with Mrs Fenn. The queue goes out the door and down the Hall steps and along the whole sea wall."
],
[
"nar",
"On Iron Row, Quill stands at the blue felt and uncaps his pen."
],
[
"nar",
"Quill looks at the queue. Forty thousand iron. Three hundred gold with no weights. The fleet's crews. Rhee and his family, Mira at the front, holding her wooden weight. Ossery, who has come down the nine hundred steps for the first time in his life."
],
[
"quill",
"This isn't a Measuring. I'd like everyone to know that. Nobody is going to tell you what you are. You're going to tell the Deep what you'd like to give. That's all."
],
[
"quill",
"...And then I'm going to say thank you. Forty thousand times. I've been practising."
],
[
"nar",
"On the ships, sailors stand by their lamps."
],
[
"nar",
"And everyone, on both shores, at the same time, holds out a hand, and gives one spark. On purpose. Because they were asked. Because they want to."
],
{
"L": "me",
"R": "pia"
},
[
"nar",
"{N} feels it before he sees it. Like a tide coming in. Not into him. Through him. Millions of sparks, all heading the same way. Down."
],
[
"nar",
"And it isn't just the two shores. Far, far away, at the edges of what he can feel, other lights flicker. Tiny. Unsure. Shores he felt when the Deep first poured into him. Someone, somewhere very far away, saw a light on the sea tonight and, without knowing why, held out a hand."
],
[
"think",
"Oh. I'm not the cup. I'm the door."
],
{
"gain": {
"gold": 3320,
"xp": 10000
}
},
[
"log",
"Dad's idea: light goes faster than boats. Lamp to lamp across the whole sea. 'Midnight. One spark. If you want to.' Mrs Fenn flashed back: yes."
],
[
"log",
"Held the signal towers and beat the Lamp Eater. At midnight, both shores gave at once. I'm not the cup. I'm the door."
]
]
},
{
"id": "c99",
"act": 16,
"title": "The Empty Scale",
"req": 50,
"blurb": "The bottom of the Deep. The Hollow has one shape. Both pans empty.",
"steps": [
{
"title": "The Empty Scale"
},
{
"bg": "hollow"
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
"{N} goes down one last time. Not on stairs. He just falls, gently, through the shaft and the broken floor and the waterfall, carried by a tide of sparks."
],
[
"nar",
"Seren comes too. She jumped. Of course she did."
],
[
"a10_seren",
"Don't look at me like that. Somebody has to see the end. I want it to be someone who was wrong for seventeen years. That's who should see it."
],
[
"nar",
"At the bottom of the Deep, in the middle of the Hollow, something is waiting. The Hollow has given itself a shape. The only shape it knows. The one Orrel taught the whole world."
],
[
"nar",
"A scale. Huge. Gold. Both pans empty."
],
[
"nar",
"And on its beam, carved in letters as tall as a person, words in an old language that Lio would know and nobody else would. {N} doesn't need Lio. The Deep knows every language anyone ever spoke in it."
],
[
"nar",
"WEIGHED, the beam says. AND FOUND."
],
[
"nar",
"Just that. Found what? It doesn't say. It never did. That was always the trick."
],
[
"think",
"It weighs everything as nothing. That's all the Hollow is. Every time someone looked at a person and said: you're not worth much."
],
[
"think",
"Every time someone looked at me and said: Negligible."
],
[
"nar",
"Around the foot of the scale, the Hollow moves. Grey shapes without faces, hundreds of them, rising out of the dead light like ash lifting off a fire. They turn toward the tide of sparks pouring down with {N}. They're hungry. They've only ever been hungry."
],
[
"a10_seren",
"I'll take the little ones. You take the big one. That's fair. I'm heavier now. I can take a lot of little ones."
],
{
"music": "battle"
},
{
"battle": {
"id": "c99b0",
"name": "The Ash Field",
"area": "hollow",
"tier": 53,
"mission": "clear",
"waves": [
[
[
"hollowling",
26
],
[
"lampless",
14
]
],
[
[
"hollowling",
22
],
[
"taker",
6
]
],
[
[
"lampless",
18
],
[
"hollowling",
22
]
]
],
"ally": "a10_seren",
"tip": "The Hollow's empty shapes rise to drain the sparks pouring down with you. Clear a path to the Empty Scale!"
}
},
{
"music": "tense"
},
[
"me",
"I'm not arguing with you. You're right. I'm not worth much on a scale."
],
[
"me",
"I'm not on one."
],
{
"music": "boss"
},
{
"battle": {
"id": "c99b1",
"name": "The Empty Scale",
"area": "hollow",
"tier": 53,
"mission": "boss",
"waves": [
[
[
"goldguard",
24
],
[
"hollowling",
18
]
],
[
[
"taker",
10
],
[
"weigher",
16
]
]
],
"ally": "a10_seren",
"boss": "a16_scale",
"tip": "FINAL BOSS! The Hollow, shaped like a scale. Millions of sparks are flowing through you. Use every one."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "a9_orrel"
},
[
"nar",
"The scale cracks down the middle. Then it doesn't fall. It just... fills. Sparks pour into both pans. Gold and grey and white and every colour with no name, until the scale is so full it can't tip either way. And then it isn't a scale at all. It's just light."
],
[
"nar",
"The Deep heals. Not all at once. Like a bruise. The black parts go blue, then gold."
],
[
"nar",
"And as it heals, {N} feels the shape of it. All of it. It isn't one sea. It's a root. Running under every ocean, to every shore, like the roots of one enormous tree. Some shores warm. Some cold. Some dark, very far away, where something else is drinking. Something with white weights."
],
[
"think",
"Orrel wasn't the first. She was just the closest."
],
{
"if": "a16_asked",
"then": [
[
"nar",
"And one spark comes down late. Small. Grey. Shaking a little. From Sabe's kitchen on Iron Row."
],
[
"think",
"Orrel. She was asked. She said yes."
]
],
"else": [
[
"nar",
"And one spark comes down late. Small. Grey. Shaking a little. From Sabe's kitchen on Iron Row."
],
[
"think",
"Orrel. Nobody asked her. She did it anyway."
]
]
},
[
"nar",
"Then {N} lets go. Of everything. Every spark, the whole Deep, the forty thousand from the Row, his family's, his own. He gives it all back."
],
[
"nar",
"Almost all. When he opens his hand, there's one spark left. Small. White. It laughs, a little, the way it did in the sewer when he blew up a slime."
],
[
"think",
"Hey. There you are."
],
[
"nar",
"And the spark says something back. Not a word. A feeling. The same one he had at fourteen, in a sewer, with a slime coming."
],
[
"think",
"We'll grow. We always grow. It'll be hard. It grows when it's hard."
],
{
"L": "me",
"R": "a10_seren"
},
{
"choice": [
{
"t": "\"Thank you.\" To the Deep.",
"note": "At the bottom of the healed Deep, you said thank you. It said it back, in a million voices.",
"steps": [
[
"me",
"Thank you."
],
[
"nar",
"And the Deep says it back. Not in words. In a million ordinary Tuesdays, all at once, warm, like a kitchen full of people."
]
],
"set": {
"a16_bye_thanks": 1
}
},
{
"t": "\"See you soon.\" To the Deep.",
"note": "At the bottom of the healed Deep, you said: see you soon. It sounded like a promise.",
"steps": [
[
"me",
"See you soon."
],
[
"nar",
"The light ripples, gold and slow. Like someone smiling who knows something you don't. Yet."
]
],
"set": {
"a16_bye_soon": 1
}
}
]
},
[
"a10_seren",
"...What do you weigh now?"
],
[
"me",
"Don't know. Don't care. Let's go home."
],
{
"gain": {
"gold": 5000,
"xp": 15000
}
},
[
"log",
"Fell to the bottom of the Deep on a tide of sparks. Seren jumped too. The Hollow took the only shape it knew: a scale. Both pans empty."
],
[
"log",
"'I'm not worth much on a scale. I'm not on one.' Broke the Empty Scale. The Deep healed like a bruise. Gave everything back. Kept one spark. It laughed."
]
]
},
{
"id": "c100",
"act": 16,
"title": "Present",
"req": 50,
"blurb": "Two years later. Lamps on the wall. A roll call. And white sails. The end of Part One.",
"steps": [
{
"title": "Present"
},
{
"bg": "hub"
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
"Two years later."
],
[
"nar",
"The sea wall is still standing. It has lamps on it now, every twenty steps, all the way round. Dad lights them every evening. He walks with a cane. He says it makes him look wise. Mom says it makes him look slow."
],
[
"maren",
"Aran. The soup."
],
[
"a8_aran",
"I'm lighting lamps."
],
[
"maren",
"You're lighting the same lamp for the third time because you like it."
],
[
"a8_aran",
"...Yes."
],
[
"nar",
"Ships go back and forth between the shores now. Iron ships, with patched sails. Calder has a Giving Table on every street. Nobody is Weighed. Nobody is Measured without asking."
],
[
"nar",
"Orrel lives two doors down from where she was born. She sews sails. Badly. Sabe checks on her every day and pretends she doesn't."
],
[
"nar",
"Seren went to the other shores. She left the morning after the Deep healed, on a small fast ship, with a sword, a map Hanne drew from what {N} felt in the Deep, and a bag of grey salt-and-honey sweets from Lio. She writes. Every month. Real letters, not 'well done.'"
],
{
"if": "a16_othershores",
"then": [
[
"nar",
"Every letter ends the same way: 'Still waiting for you. You said one day. It's been two years. That's a day on the First Shore.'"
]
],
"else": [
[
"nar",
"Every letter ends the same way: 'Still terrible with people. Getting better with snow.'"
]
]
},
[
"nar",
"The last letter came three weeks ago. It was shorter than the others. It said she'd found a shore in the far south where the sea is dark at night. No lights at all. And a harbour full of ships with white sails."
],
[
"nar",
"She hasn't written since."
],
{
"L": "me",
"R": "bran"
},
[
"bran",
"Pit's open. Tally's back on. Seren came over on the morning ship. She says she wants a friendly fight."
],
[
"me",
"She doesn't do friendly."
],
[
"bran",
"I know. I'm taking bets. Seventy-thirty. You know which way."
],
{
"music": "battle"
},
{
"battle": {
"id": "c100b1",
"name": "The Breakwater Games",
"area": "arena",
"tier": 50,
"mission": "clear",
"waves": [
[
[
"goblin",
24
],
[
"archer",
18
]
],
[
[
"knight",
18
],
[
"wolf",
16
]
],
[
[
"golem",
7
],
[
"mage",
14
]
]
],
"ally": "teo",
"tip": "The Breakwater Games! Everyone wants a go at the boy with one spark. Show them it's enough."
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c100b2",
"name": "Seren, Visiting",
"area": "arena",
"tier": 50,
"mission": "duel",
"boss": "a16_seren",
"tip": "A friendly fight with Seren. She does not do friendly. One spark. It's enough."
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
"a10_seren",
"Again. Next year. I'll be better."
],
[
"me",
"You'll be the same. You're already the best. You just have to stop being angry about it."
],
[
"a10_seren",
"...That's the most annoying thing anyone has ever said to me."
],
{
"bg": "hall"
},
{
"L": "me",
"R": "quill"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"On the way to the Hall, Hanne catches up with {N}, waving a notebook. A new one. Her fortieth."
],
[
"hanne",
"Cracks under the city. I still log them. Two years, nothing. Quiet as a sleeping dog. Then last week. Look."
],
[
"nar",
"A line on the page. A new crack. Running south. Away from the Deep. Toward nothing anyone has ever mapped."
],
[
"hanne",
"Cracks run toward where the light's going. That's always been true. Something's pulling light south, Vey. Not much. A thread. I don't like it. I'm writing that I don't like it."
],
[
"nar",
"That afternoon, there's a Measuring in the Hall. Just one. Because someone asked."
],
{
"L": "pia",
"R": "quill"
},
[
"nar",
"Pia is sixteen today. She walks up to the brass plate with her chin up."
],
[
"quill",
"Miss Vey. Are you asking?"
],
[
"pia",
"No. I'm telling you."
],
[
"quill",
"That's what I was afraid of."
],
[
"nar",
"She puts her hand on the plate. It doesn't hum. It sings. Quill writes for a very long time, and smiles, and folds the paper, and hands it to her."
],
[
"nar",
"Pia reads it. Then she folds it up and puts it in her pocket and won't tell anyone what it says. Not even {N}. Especially not {N}."
],
[
"pia",
"Mom is going to be UNBEARABLE."
],
{
"L": "me",
"R": "quill"
},
{
"if": "a4_read",
"then": [
[
"nar",
"Later, {N} finds an old folded paper in his drawer. The one Quill gave him years ago, that he never opened. He opens it now."
],
[
"nar",
"It says, in Quill's neat hand: 'Don't know. Ask him.'"
],
[
"think",
"Ha. Good answer."
]
],
"else": [
[
"nar",
"Later, {N} finds his old papers in his drawer. Soft at the folds. E-minus. Projectile. Negligible."
],
[
"think",
"Still right. Still not the last word."
]
]
},
{
"gain": {
"gold": 5000,
"xp": 15000
}
},
[
"log",
"Two years later. The wall has lamps on it. Dad lights them, twice. Orrel sews sails, badly, two doors from where she was born."
],
[
"log",
"Beat Seren in a 'friendly' fight with one spark. Pia, sixteen, told Quill to Measure her. She won't say what it says. Mom will be unbearable."
],
[
"nar",
"At the end of the day, Quill reads the Hall roll for the Breakwater Company's year book. He does it every year. Most of the names, people say Present. Some of them, people say it for them."
],
[
"quill",
"Teo."
],
[
"teo",
"Here. Good."
],
[
"quill",
"Pia Vey."
],
[
"pia",
"Obviously."
],
[
"quill",
"Aran Vey."
],
[
"a8_aran",
"Home."
],
[
"nar",
"Quill looks up from the book. He looks at the boy he once called Negligible, with one small spark in his hand that laughs sometimes."
],
[
"quill",
"{N} Vey."
],
[
"me",
"Present."
],
{
"music": "tense"
},
[
"nar",
"The Hall is still clapping when the tower bell rings."
],
[
"nar",
"Once. Twice. Then it doesn't stop."
],
{
"bg": "epilogue"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"Everyone runs out onto the Hall steps. From there, you can see the whole harbour, and the sea wall with its lamps, and the sea beyond, going gold in the evening."
],
[
"nar",
"And on the sea, coming in slowly past the drowned roofs of Saltmere, a ship. Tall. Old. Silent. Its sails are white. White, like bone."
],
[
"corin",
"...Not grey. Not ours. Not anyone's I've seen. Vey. VEY."
],
[
"nar",
"A boat comes ashore. One figure gets out onto the harbour steps. Tall. Hooded. Grey cloak. Around their neck, on a thin chain, catching the last of the sun, a small weight. White."
],
[
"nar",
"Behind {N}, in the crowd, very quietly, an old woman who sews sails badly drops her needle on the stones."
],
{
"L": "me",
"R": "a9_orrel"
},
[
"a9_orrel",
"...They said they'd come back. To check the work."
],
[
"nar",
"The figure on the harbour steps looks up at the city. At the lamps on the wall. At the crowd on the Hall steps. At the boy with one small spark in his hand. And speaks, in a voice that carries all the way up the hill, clear and calm and polite, like a clerk at a counter."
],
[
"crowd",
"Good evening. We are the Assessors. Someone on this shore broke the Scales, and healed what was meant to be harvested."
],
[
"crowd",
"We would like to speak to whoever is responsible. We understand he goes by... 'Present.'"
],
[
"nar",
"In {N}'s hand, the last spark, the one that laughs, goes very, very still.",
"flash"
],
[
"log",
"A white ship came into the harbour. The Assessors. White weights. 'We'll be back to check your work.' They're asking for me."
],
{
"title": "End of Part One"
},
[
"nar",
"MEASURED will continue in Part Two."
]
]
}
],
"jobs": [
{
"id": "j_a15_lamps",
"tip": "Hollow leftovers keep putting out the new sea wall lamps. Clear them.",
"name": "Lamp Patrol",
"giver": "a8_aran",
"req": 50,
"area": "wall",
"tier": 52,
"mission": "clear",
"time": 0,
"waves": [
[
[
"wraith",
24
],
[
"bat",
20
]
],
[
[
"spider",
18
],
[
"mage",
14
]
],
[
[
"golem",
8
],
[
"wraith",
18
]
]
],
"boss": null,
"reward": {
"gold": 1700,
"xp": 5000
},
"intro": [
[
"a8_aran",
"Something keeps blowing out my lamps. I'd do it myself. Cane. Also your mother."
]
]
}
],
"pits": []
});})();
