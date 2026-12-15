/* MEASURED - part a11: Home Fires, chapters 69-74. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a11",
"cast": {
"a12_weigher": {
"name": "The Weigher",
"title": "Orrel's hand · No name, no weight",
"look": {
"hair": "#101010",
"hairStyle": "hood",
"skin": "#c8b0a0",
"top": "#141418",
"top2": "#c8a040",
"pants": "#101014",
"eye": "#5a4a3a",
"weapon": "daggers",
"weaponCol": "#ffe0a0"
}
}
},
"bosses": {
"a12_newlamp": {
"name": "Grell's Lamp",
"title": "Built to take a pinch. Took a lot more.",
"draw": "golem",
"hp": 40000,
"dmg": 148,
"spd": 60,
"r": 46,
"s": 3.2,
"col": "#b89a50",
"bul": "#fff0b0",
"pat": [
"beam",
"spiral",
"ring",
"summon:wraith",
"slam",
"beam"
]
},
"a12_seam": {
"name": "The Market Seam",
"title": "Market Day, again",
"draw": "spider",
"hp": 40800,
"dmg": 150,
"spd": 130,
"r": 44,
"s": 3,
"col": "#6a4a7a",
"bul": "#ffb8f0",
"pat": [
"fan",
"summon:spider",
"lunge",
"spiral",
"rain",
"ring"
]
},
"a12_weigher_b": {
"name": "The Weigher",
"title": "Orrel's hand in your city",
"draw": "person",
"hp": 41600,
"dmg": 152,
"spd": 170,
"r": 20,
"s": 1.2,
"col": "#141418",
"bul": "#ffe0a0",
"pat": [
"teleport",
"fan",
"lunge",
"spiral",
"teleport",
"ring",
"beam"
],
"cast": "a12_weigher"
},
"a12_tally": {
"name": "Isolde Thray",
"title": "The Tally · For fun, she says",
"draw": "person",
"hp": 42200,
"dmg": 154,
"spd": 175,
"r": 20,
"s": 1.2,
"col": "#2a2424",
"bul": "#ffcf70",
"pat": [
"teleport",
"fan",
"lunge",
"spiral",
"ring",
"teleport",
"rain"
],
"cast": "isolde"
},
"a12_layer": {
"name": "The Chain Layer",
"title": "It plants chains in walls",
"draw": "spider",
"hp": 43000,
"dmg": 156,
"spd": 125,
"r": 44,
"s": 3,
"col": "#4a4a40",
"bul": "#e0e0a0",
"pat": [
"lunge",
"summon:spider",
"ring",
"fan",
"rain",
"lunge"
]
},
"a12_ram": {
"name": "The Ram",
"title": "The flagship sent its nose ahead",
"draw": "drake",
"hp": 44000,
"dmg": 160,
"spd": 120,
"r": 48,
"s": 3.4,
"col": "#5a4a3a",
"bul": "#ffd0a0",
"pat": [
"lunge",
"slam",
"beam",
"rain",
"summon:bat",
"spiral",
"lunge"
]
}
},
"chapters": [
{
"id": "c69",
"act": 12,
"title": "Lamps on the Wall",
"req": 50,
"blurb": "Two thousand guests on the dock. Brass lamps on the wall. And Mom, walking very fast.",
"steps": [
{
"title": "Lamps on the Wall"
},
{
"bg": "ironship"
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
"The last mile is the worst. Dad stands at the bow the whole way in, holding the rail. He doesn't blink. {N} isn't sure he's breathing."
],
[
"nar",
"The Saltgate comes up out of the morning haze, black and long and low, like a sleeping animal. Then the roofs of the city. Then the towers. Then the sea wall with the brass lamps along the top, humming."
],
[
"a8_aran",
"...They're Measuring lamps. On MY wall. Who put Measuring lamps on my wall?"
],
[
"me",
"We were gone too long. The law."
],
[
"nar",
"Dad's hands go white on the rail. Fourteen years he trimmed lamps on that wall, and he knows exactly what a lamp like that does, and exactly who it does it to."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Behind them, on the deck, two thousand iron people are looking at the same lamps. Nobody says anything. Some of them sit down. A few start to cry. One old man takes the cloth off his iron weight, which he's still wearing, and holds it up to the light as if to say: you again."
],
[
"a8_lio",
"They crossed the sea to get away from that. And it's here. Waiting at the dock."
],
{
"bg": "docks"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a6_grell"
},
[
"nar",
"Six ships tie up in the harbour. Two thousand people from Iron Row climb down onto the dock. Grey clothes, no weights. They look at the city like it might bite."
],
[
"nar",
"Grell is waiting at the end of the dock. He looks like he hasn't slept since they left."
],
[
"a6_grell",
"Two weeks short. Then another two. The wall looked fine, so people stopped coming. You know how it goes. It's in your own book."
],
[
"a6_grell",
"The law started the Levy by itself. Someone had to build the lamps. I said I would. I'd rather it was someone who hates it."
],
[
"a6_grell",
"I hate it, Mr Vey. I want you to know that. Every Tuesday."
],
[
"nar",
"He holds out a book. Not Quill's blue Giving Book. A grey one, with LEVY stamped on the front in black. He opens it. Columns of names. Every single person in the city, with a tick next to each one. Taken, every Tuesday, whether they liked it or not."
],
[
"a6_grell",
"Look at this. Mrs Abbot. She gave at Quill's table every week before. Every week, on her own, with her bad hip. Now she's a tick in my book. Same light. Same pinch. But now nobody says thank you. Nobody even asks."
],
[
"a6_grell",
"She came to see me. She said, 'Councillor, I'd still like to come to the table.' I had to tell her there's no point. The lamps take it anyway. She cried. Eighty-one years old, crying in my office, because she wasn't allowed to give."
],
{
"L": "me",
"R": "maren"
},
[
"nar",
"Then Mom comes down the dock. Not running. Mom doesn't run. Walking very fast."
],
[
"nar",
"She stops in front of Dad. Fourteen years. Grey hair on both of them. Nobody on the dock says a word."
],
[
"maren",
"You tied the oars in."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"I didn't want the boat to get lost."
],
[
"maren",
"The BOAT."
],
[
"nar",
"Then she hits him on the arm, hard. Then she holds on to him and doesn't let go. Pia stands next to them with her mouth open, looking at a dad she doesn't remember."
],
{
"if": "a11_ask_mom",
"then": [
[
"nar",
"When she finally lets go, Dad takes a breath, and says the thing his son told him to say, on the ship, at night."
],
[
"a8_aran",
"Maren. Do you want me back? You can say no. I'll understand. I'll live on the dock. I'll wave."
],
[
"nar",
"Mom looks at him for a very long time. Long enough that {N} starts to feel sick."
],
[
"maren",
"You ASKED. Fourteen years and you came back and you ASKED. Who taught you that?"
],
[
"a8_aran",
"...Our son."
],
[
"maren",
"Yes. Come home, you idiot. Come home."
]
],
"else": [
[
"nar",
"When she finally lets go, she wipes her face with her floury sleeve and looks him up and down like a shirt with a stain on it."
],
[
"maren",
"You're too thin. You need a haircut. You smell like a chain. Come home."
]
]
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Then everyone remembers Pia. She's standing a little way back, very still, holding the hand of nobody. She's looking at Dad like he's a word she's seen written down but never heard said out loud."
],
{
"choice": [
{
"t": "\"Pia. This is Dad.\"",
"note": "You introduced Pia to Dad. She shook his hand, very formally. Then she didn't let go.",
"steps": [
[
"me",
"Pia. This is Dad. Dad, this is Pia. She makes rules."
],
[
"nar",
"Pia steps forward and holds out her hand, very formally, like someone meeting the Deputy Registrar. Dad looks at the hand. Then he crouches down, slowly, his knees cracking, and shakes it."
],
[
"pia",
"How do you do. I'm Pia. I'm fourteen. I drew you on a boat."
],
[
"a8_aran",
"...I've heard. I'm Aran. I'm forty-four. I drew you in pencil, guessing. You look better than I guessed."
],
[
"nar",
"Pia doesn't let go of his hand. She holds it for the rest of the morning. She doesn't seem to notice she's doing it."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "Let her come in her own time.",
"note": "You let Pia come to Dad in her own time. It took a minute. Then she ran.",
"steps": [
[
"nar",
"{N} doesn't push. Nobody does. They all just wait."
],
[
"nar",
"Pia stands there for a whole minute. Then she runs, all at once, the way she does everything, and hits Dad in the stomach with her whole body, and holds on round his middle, and doesn't say a single word."
],
[
"nar",
"Dad looks down at the top of her head. He puts one hand on it. Like a hat."
]
],
"add": {
"a8_family": 1
}
}
]
},
[
"nar",
"Pia looks at Dad for a long time. Then she says the strangest thing. She says it very seriously, like a password."
],
[
"pia",
"Can you lift me up? On your shoulders? I know I'm too big. I'm fourteen. I just want to check something."
],
[
"nar",
"Dad blinks. Then he crouches down on the dock, and Pia climbs onto his shoulders, all elbows and knees, much too big, and he stands up with a grunt, wobbling. Two thousand iron people watch. Half the Saltgate watches."
],
[
"nar",
"Pia reaches down and holds on to his ears. Hard."
],
[
"a8_aran",
"OW. ...Ow. Who told you about the ears?"
],
[
"pia",
"{N}. He gave it to me. It was the only thing he had."
],
[
"nar",
"Dad stands very still on the dock with his daughter on his shoulders and his ears being pulled. He looks at {N} over Pia's knee. His face does something complicated, the way it did in the room on Iron Row. Then he laughs, and it turns into something else halfway, and he doesn't put her down for a long time."
],
[
"nar",
"And up on the wall, the new brass lamps start to hum. Louder. They've noticed the dock. Two thousand people who came from right next to the Deep. Their light is strong. The lamps want it."
],
[
"nar",
"Light starts to lift off the iron people like steam. They scream. They know this feeling. They crossed the sea to get away from it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c69b1",
"name": "The Dock Pulls",
"area": "docks",
"tier": 37,
"mission": "hold",
"waves": [
[
[
"wraith",
22
],
[
"bat",
20
]
],
[
[
"weigher",
12
],
[
"wraith",
16
]
],
[
[
"taker",
6
],
[
"goldguard",
12
]
]
],
"ally": "a8_lio",
"time": 65,
"tip": "Grell's lamps are pulling light off the refugees! Hold the dock while Grell runs to shut the lamps off!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c69b2",
"name": "Grell's Lamp",
"area": "wall",
"tier": 38,
"mission": "boss",
"waves": [
[
[
"wraith",
16
],
[
"weigher",
6
]
]
],
"ally": "a6_grell",
"boss": "a12_newlamp",
"tip": "Boss! The big lamp over the harbour woke up hungry. Break it before it drains the dock!"
}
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
"The lamp cracks. The light goes back down onto the dock, into the people it came from. Grell sits down on the wet stone with his head in his hands."
],
[
"a6_grell",
"I built that. With my hands."
],
[
"nar",
"He's standing in the broken glass with his hands open, looking at them, like they belong to somebody else. Behind him, the iron people on the dock are picking each other up. Nobody looks at Grell. That's worse, somehow, than if they'd shouted."
],
[
"me",
"You built it to take a pinch. It's not the same lamp when there's something stronger next to it."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Penhallow walks up the dock. Slower than before. He looks at the two thousand. Then at the missing face in the Breakwater Company."
],
[
"penhallow",
"Marrow."
],
[
"me",
"Step nine hundred and twelve."
],
[
"nar",
"Penhallow takes his hat off. He stands like that for a long time. Then he puts it back on."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Then he looks at the two thousand iron people on the dock. Grey jackets. Frightened faces. He walks over to the old man with the weight held up, and takes off his hat again, and holds out his hand."
],
[
"penhallow",
"Commander Penhallow. The Saltgate. You're welcome here. I'm sorry about the lamps. They're coming down."
],
[
"nar",
"The old man looks at the hand. Iron doesn't shake hands with Commanders. He doesn't know how. Penhallow waits until he works it out."
],
[
"penhallow",
"There's a fleet four days behind you. I've done the maths. I don't like the maths."
],
[
"nar",
"Nobody on the dock says anything. Two thousand iron people, who crossed the sea to get away from Orrel, hear that she's following them. Some of the old ones sit down on their bundles. A baby starts crying somewhere and doesn't stop."
],
{
"bg": "wall"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"That night, Penhallow finds {N} on the grey mile. He doesn't say anything for a long time. He stands with his hands behind his back, looking out at the dark sea where Saltmere is, and past it, where Calder is."
],
[
"penhallow",
"Tell me how."
],
[
"nar",
"So {N} tells him. All of it. The warden. The narrow bit at step nine hundred and twelve. 'I've counted. It's maths.' The light of her spear filling the whole shaft. Five. Good. Up."
],
[
"nar",
"Penhallow listens with his eyes closed. When it's done, he opens them."
],
[
"penhallow",
"We joined the same week. Forty-one years ago. Her and me. Two scared kids with gold-edged letters. She was better than me at everything except maths. I used to do her sums for her. She used to carry my pack when my legs gave out."
],
[
"penhallow",
"She did the maths in the end. On her own. Without me. ...I suppose I must have taught her something."
],
[
"nar",
"He puts his hand on the stone where Marrow used to stand every night patrol, third tower, sea side. He leaves it there. The stone is warm."
],
[
"penhallow",
"Go home, Vey. Your father's back. Go and sit in a kitchen with him. That's an order. I may not have many more to give."
],
{
"gain": {
"gold": 2140,
"xp": 7100
}
},
[
"log",
"Home. The Levy started while we were gone. Grell built the lamps and hates it. Mom hit Dad on the arm and didn't let go."
],
[
"log",
"Grell's lamps tried to drain the iron refugees. Broke the big one. Told Penhallow about Marrow. The fleet is four days out."
]
]
},
{
"id": "c70",
"act": 12,
"title": "Two Thousand Guests",
"req": 50,
"blurb": "Whispers on every corner. Then a seam opens in the market, like it's Market Day all over again.",
"steps": [
{
"title": "Two Thousand Guests"
},
{
"bg": "city"
},
{
"music": "story"
},
{
"L": "me",
"R": "odile"
},
[
"nar",
"Odile puts the two thousand up the way she does everything. A list on the job board. Every spare room on Lantern Row, every attic, every barge."
],
[
"odile",
"Rent is free. For two weeks. After that we'll talk. I'm not a saint. I'm a landlady with a short memory."
],
[
"nar",
"She has a list, of course. Room by room. House by house. The empty floors above the chandler's. The back rooms of the bakery. The old sail loft on Pier Lane, swept out overnight by thirty volunteers and Wex, who sold them all brooms first."
],
[
"nar",
"Mr Pell, from Low Ward, eighty years old, takes in a family of five. Iron. They don't speak much of the language. He doesn't speak much at all. By the second day, the iron grandmother is cooking in his kitchen and he's teaching the kids to play cards and cheating at it, very badly, so they can catch him."
],
[
"odile",
"He came to my stall. Mr Pell. Said he'd got a spare room and a spare bed and 'too much quiet'. I've known that man forty years. He's never once said he was lonely. He just did then."
],
[
"nar",
"Not everyone is happy. People whisper on the corners. Iron. From the place that wants our wall. Why are they here."
],
{
"bg": "city"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"On Lamp Street, a man {N} knows from the fish market stands in front of his shop with his arms folded. In front of him, an iron mother and two little kids with a bag of bread they've just bought."
],
[
"crowd",
"We don't want trouble. We've got a wall that nearly fell. We've got lamps on it again. And now you lot, from the place that's sending a fleet. How do we know you're not spies?"
],
[
"nar",
"The iron mother doesn't answer. She doesn't know the words. She just stands very still, the way iron does, waiting to be told what happens next."
],
{
"choice": [
{
"t": "Step in. Talk to him.",
"note": "You talked to the shopkeeper on Lamp Street. He listened. He gave the iron kids a sweet each.",
"steps": [
[
"me",
"Mr Tarrow. Two years ago you put a sign in your window that said 'No E-ranks.' Remember? Then the wall nearly fell and an E-rank held it. You took the sign down."
],
[
"crowd",
"...That was different."
],
[
"me",
"It's exactly the same. They were told they were nothing. Their whole lives. Same as me. They came here because we're the only place that stopped saying it."
],
[
"nar",
"Mr Tarrow looks at the two little kids. One of them is hiding behind her mother's leg. He goes inside. He comes back with two sticky sweets in paper and holds them out, gruffly, not looking at anyone."
],
[
"crowd",
"...Spies don't have kids that small. Go on. Take them."
]
],
"add": {
"city_trust": 1
}
},
{
"t": "Let Pia handle it.",
"note": "You let Pia handle the shopkeeper on Lamp Street. She was terrifying. It worked.",
"steps": [
[
"nar",
"Before {N} can say anything, Pia marches up and stands in front of the iron kids with her hands on her hips."
],
[
"pia",
"Mr Tarrow, these are my FRIENDS. This is Ada and this is Bo. Ada can hold a spark still for a whole minute. Can you? No. Bo knows forty knots. Do you know forty knots? No."
],
[
"crowd",
"...I know a few knots."
],
[
"pia",
"Name them."
],
[
"nar",
"Mr Tarrow cannot name them. By the end, he's apologised to Ada, Bo, their mother, and Pia, and promised Bo a job sorting rope on Saturdays."
]
],
"set": {
"a12_pia_tarrow": 1
}
}
]
},
{
"L": "me",
"R": "a7_daws"
},
{
"if": "a7_daws_table",
"then": [
[
"a7_daws",
"People are scared. I know scared. I burned a table with it. I'm going round telling them that. It's the only useful thing I've got."
]
],
"else": [
[
"a7_daws",
"People are scared. They're saying the same things I said before I burned the table. Somebody should tell them how that ends."
]
]
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Then a door opens across the street. Mrs Doyle, from next door to the laundry, in her dressing gown and slippers. She walks right into the middle of it with a teapot in one hand and a stack of cups in the other."
],
[
"crowd",
"Right. Tea. Everyone. Iron, fish, whoever. Nobody shouts with a cup of tea in their hand. It's rude."
],
[
"nar",
"And they don't. Somehow they don't. The fish-market man stands there holding a teacup with a little blue flower on it, next to an iron woman holding the same cup, and neither of them knows what to do now, so they drink their tea."
],
[
"nar",
"Pia has made friends with every iron kid on Canal Street in one afternoon. She's teaching them how to hold sparks still, cupped like a match in the wind."
],
[
"pia",
"They've never been allowed. In Calder, iron's not supposed to have any. They've got LOADS."
],
[
"pia",
"Also I've got a dad now. He's weird. He talks to lamps. I like him."
],
[
"nar",
"Down at the canal, she's teaching them to skip stones. Iron kids from the bottom of a cliff have never seen flat water. They throw the stones like they're trying to hurt the canal. Pia shows them how to flick it. Low and sideways. One, two, three bounces."
],
[
"nar",
"A little iron boy gets four. He stands there staring at the ripples like he's just done magic. Then he picks up another stone, very carefully, like it might be the same one."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad finds {N} in the market that afternoon, standing in front of the Giving Table, which Quill has moved outside into the sun."
],
[
"a8_aran",
"In Calder, they take it. By the ton. With pipes. Here, an old man with a pen asks, and people line up. I've watched for an hour. I don't understand it."
],
[
"me",
"It took us two years and a lot of shouting."
],
[
"a8_aran",
"Your mother said you shouted the most."
],
[
"me",
"Mom shouted the most. I just stood near her."
],
[
"nar",
"Then the cobbles in the middle of the market split open. A crack of purple light. A seam. The first one in two years."
],
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"The Deep is thrashing. Orrel's drinking harder. And Grell's lamps are making it worse. It's pushing back through every crack it can find."
],
{
"music": "battle"
},
{
"battle": {
"id": "c70b1",
"name": "Market Day, Again",
"area": "market",
"tier": 38,
"mission": "clear",
"waves": [
[
[
"spider",
22
],
[
"bat",
18
]
],
[
[
"wraith",
16
],
[
"weigher",
10
]
],
[
[
"taker",
6
],
[
"spider",
14
]
]
],
"ally": "pia",
"tip": "A seam opened in the market, just like years ago. Clear it out!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c70b2",
"name": "The Market Seam",
"area": "market",
"tier": 38,
"mission": "boss",
"waves": [
[
[
"spider",
16
],
[
"bat",
10
]
]
],
"ally": "a8_lio",
"boss": "a12_seam",
"tip": "Boss! Something big came through the seam. Pia is fighting next to you this time!"
}
},
{
"music": "story"
},
{
"L": "me",
"R": "odile"
},
[
"nar",
"When it's over, the market is wrecked. The iron kids got everyone out. Pia showed them how. They did it the way Odile did it, years ago. A line. Hands on shoulders."
],
[
"nar",
"The whispers on the corners stop. Not all of them. Enough."
],
{
"choice": [
{
"t": "Tell the whole city about the Deep.",
"set": {
"a12_truth": 1
},
"note": "You told the whole city about the Deep, at the Hall steps. People listened.",
"steps": [
[
"nar",
"{N} stands on the Hall steps and tells it all. The Deep. The pipes. Marrow. Orrel's plan. Where everyone's light comes from and where it goes."
],
[
"nar",
"It takes an hour. Nobody leaves."
],
[
"me",
"Every bit of light any of you has ever had came from under the sea. You borrow it. You use it. You grow it. When you die, it goes home. That's all a knack is. A loan."
],
[
"me",
"The lamps took it before it could go home. The First Shore takes it with pipes. Now the thing it comes from is dying, and a woman across the sea wants to catch all of it in her hands when it does."
],
[
"me",
"Including ours. Including the two thousand in our wall. Including yours, when your time comes."
],
[
"nar",
"At the back of the crowd, Mr Tarrow from Lamp Street takes his cap off. Then the woman next to him. By the end, the whole square is bare-headed, like at a funeral. Nobody told them to."
]
]
},
{
"t": "Ask the iron to give at the table.",
"set": {
"a12_irongive": 1
},
"note": "You asked the iron refugees to give at the Giving Table. They lined up.",
"steps": [
[
"me",
"Will you give? At the Table? Your light's strong. It could feed the wall better than any lamp."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"An older iron woman answers for all of them. Lio puts it into our words."
],
[
"a8_lio",
"She says: in Calder they took it. Here you ask. That's enough difference to cross a sea for."
],
[
"nar",
"And they do. The iron line up at Quill's table in the market, in the wreckage, among the broken stalls. One by one. Hands on the blue felt."
],
[
"nar",
"The felt glows so bright the whole market goes gold. People stop clearing up to watch. Somebody starts clapping. Then everybody."
],
[
"quill",
"Name, please. For the book. Everyone gets a name in the book."
],
[
"nar",
"The first iron woman doesn't understand. Lio explains. She stares at Quill. Then she says her name, very slowly, like she's never said it to anyone who wrote it down."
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
"That evening, Hanne finds Lio on the harbour wall with her old map of the Saltgate. The one with 'toffee' written next to the harbour. He's turning it round and round, trying to work out which way is up."
],
[
"a8_lio",
"Your maps have no weights on them. In Calder, every street on a map has a metal. Gold Street. Tin Steps. Where do you put the people?"
],
[
"hanne",
"We don't. Maps are for places. People move."
],
[
"a8_lio",
"...People move. Huh."
],
[
"nar",
"He says it like he's tasting it. Like a new kind of bread."
],
[
"nar",
"Hanne sits down next to him and starts teaching him how to read it. Contour lines. Tide marks. The little star she rubbed out a year ago, a mile out to sea, because it looked too happy. Lio asks what the star was. Hanne says it was Saltmere, and she'll draw it back in one day, when it's earned it."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo spends the whole evening with the iron kids by the canal. He doesn't talk much. He doesn't need to. He grows moss on the stones of the bank, soft and green, so they've got somewhere to sit that isn't cold. One of them falls asleep on it. Then three. Teo sits there with his back to a lamp post and doesn't move until their parents come to carry them home."
],
{
"bg": "room"
},
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"That night, Dad stands in the laundry kitchen and looks at the lamp on the table. Gran's lamp. Brass. Ugly. With a dent in the side."
],
[
"a8_aran",
"That's new. Well. It's old. But it's new on the table. Your mother always kept it in the bedroom."
],
[
"nar",
"So {N} tells him. About Saltmere. The yard with the tub. 'Vey. Laundress.' The marks on the wall that stop at twelve. Hetty, who ran back for the lamp. And Hester, her mother, who's now a little gold light holding up a wall three streets away."
],
[
"nar",
"Dad sits down. He picks up the lamp very carefully, in both hands, the way he picked up the drawing of {N} asleep on the sheets."
],
[
"a8_aran",
"I looked after the Saltgate for six years. Six years, I walked past her every night. Hester. And I never knew."
],
[
"maren",
"None of us knew. That's the whole story of this city, love. Nobody ever knew. We're only just finding out now."
],
[
"nar",
"Dad puts the lamp back on the table. Then he does what he always does. He trims the wick. It doesn't need it. He does it anyway. So it keeps working."
],
{
"gain": {
"gold": 2180,
"xp": 7200
}
},
[
"log",
"Odile put up two thousand iron refugees. Rent free for two weeks. Some people whisper."
],
[
"log",
"A seam in the market, first in two years. The Deep is pushing back. The iron kids got everyone out. Pia showed them how."
]
]
},
{
"id": "c71",
"act": 12,
"title": "Grell's Choice",
"req": 50,
"blurb": "Four thousand givers in one day. Grell goes to turn his lamps off. They don't stay off.",
"steps": [
{
"title": "Grell's Choice"
},
{
"bg": "wall"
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
"The night before Tuesday, {N} finds Grell on top of the sea wall, alone, with a little oil can, cleaning the glass of one of his own brass lamps. It's humming. He's cleaning it anyway."
],
[
"a6_grell",
"Your father tells me a lamp should be clean even if you hate it. Especially if you hate it. Then at least you know it's not the dirt doing the damage."
],
[
"a6_grell",
"I've cleaned all ninety. Every night. Since the Levy started. I wanted to know what I'd built. I wanted to look at it."
],
[
"me",
"And?"
],
[
"a6_grell",
"It works, Mr Vey. That's the worst part. It works. The wall's been warm for four weeks. The kids on my ward sleep dry. I took a pinch from everyone to do it. And every Tuesday a hundred people who didn't want to give, gave anyway, because the law said."
],
[
"a6_grell",
"I carried two kids out of a window. I'd do it again. I'd build these again. I hate that I'd build these again."
],
{
"choice": [
{
"t": "\"You built it so you could break it.\"",
"note": "You told Grell he built the lamps so someone who hated them would be the one who could switch them off. He didn't argue.",
"steps": [
[
"me",
"You said someone had to build them, and you'd rather it was someone who hated it. So when the day came, the person holding the switch would want to turn it off."
],
[
"nar",
"Grell looks at the oil can in his hand for a long time."
],
[
"a6_grell",
"...I never said that part out loud. Not even to myself."
]
],
"set": {
"a12_grell_why": 1
}
},
{
"t": "\"Tomorrow, we'll find out if it's enough.\"",
"note": "You told Grell tomorrow would tell. If the givers are enough, the lamps go off. He said he'd do it himself.",
"steps": [
[
"me",
"Tomorrow's Tuesday. The Table. If enough people give, the law says the Levy stops."
],
[
"a6_grell",
"Then I'll turn them off. Myself. If it's enough. I want it to be enough. I've never wanted anything to be enough so much in my life."
]
]
}
]
},
[
"nar",
"{N} picks up a rag from Grell's bucket. Grell looks at him. Neither of them says anything. They walk the wall together, lamp by lamp, cleaning the glass, while the sea rolls in below them. It takes until two in the morning. Grell talks about his mother. {N} talks about his. They turn out to have been very alike. Both of them shouted at landlords. Both of them folded neatly when they were proud."
],
[
"a6_grell",
"Ninety lamps. You know what I think about, every night, at each one? I think: this is the one that takes Mrs Abbot's pinch. Or this one. Or this one. I can't stop thinking it."
],
[
"me",
"That's the difference. Senn never thought it once."
],
[
"a6_grell",
"...I'll take that. It's not much. But I'll take it."
],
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
"Tuesday. The Giving Table. The queue goes out the door, down the steps, round the corner, and back."
],
[
"nar",
"Half of it is iron. They put their hands on the blue felt and the felt glows so bright Quill has to squint."
],
[
"nar",
"An iron woman at the front of the line puts her hand on the felt. She's old, and her hand is scarred from the chains, and she does it like she's expecting to be hit. She lets go of a pinch of light. Then she waits."
],
[
"quill",
"Name?"
],
[
"crowd",
"...Ama."
],
[
"nar",
"Quill writes it. Carefully. Then he looks up."
],
[
"quill",
"Thank you, Ama."
],
[
"nar",
"She stares at him. Then she bursts into tears. Right there at the table. Sixty-seven years old. Nobody in the Weighing House ever said it. Nobody on the Row had the breath. Quill doesn't know what to do. He hands her his own handkerchief, which is very clean, and ironed, and has his initials on it."
],
[
"nar",
"She takes it home. She never gives it back. He never asks."
],
[
"nar",
"Behind her, the next iron person in the queue has seen it all. And the next. When they get to the table, they put their hands on the felt, and they wait for the thank you. Every single one of them waits. Quill says it four thousand and eighty times that day. By the evening, his voice is gone. He keeps saying it in a whisper."
],
{
"bg": "hall"
},
[
"quill",
"Four thousand and eighty. In one day. I've had to start a second book. Mrs Fenn has gone to buy more pens. She's thrilled. She's pretending not to be."
],
{
"L": "me",
"R": "a6_grell"
},
[
"a6_grell",
"That's over the line. The law says if the givers are enough, the Levy stops."
],
[
"a6_grell",
"I'll turn them off. Every one. Myself."
],
[
"nar",
"He goes up the Hall steps to the big lamp at the top, the one he built first. He puts his hand on the switch. He looks out at the queue."
],
[
"nar",
"He turns it off. The hum stops. All along the Saltgate, lamp after lamp goes dark, and the black stone stays warm."
],
[
"nar",
"Then they come back on. All of them. Brighter. Humming louder than before."
],
[
"a6_grell",
"I didn't do that."
],
{
"L": "me",
"R": "varga"
},
[
"nar",
"Varga is at the lamp's base with her bare hand on the brass. Her face is white."
],
[
"varga",
"Someone rebuilt the wiring last night. The writing on the new parts isn't ours. It's the First Shore's. Somebody is in the city."
],
[
"nar",
"A figure on the Hall roof. Dark hood. A gold glint where a weight should be. It steps off the edge and lands in the middle of the queue."
],
{
"music": "battle"
},
{
"battle": {
"id": "c71b1",
"name": "The Queue",
"area": "hall",
"tier": 38,
"mission": "protect",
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
"siegemarine",
12
],
[
"weigher",
12
]
],
[
[
"taker",
6
],
[
"wraith",
16
]
]
],
"ally": "bran",
"protect": "quill",
"tip": "Orrel's agent is in the Hall and the lamps are pulling hard. Keep Quill and the Giving book safe!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c71b2",
"name": "The Weigher",
"area": "hall",
"tier": 39,
"mission": "duel",
"boss": "a12_weigher_b",
"tip": "Boss! Orrel's hand in your city. Fast, quiet, and here to make the lamps take everything."
}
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
"The Weigher goes down hard on the Hall steps, and the stone under him goes dark and wet. Under the hood, nobody special. A tired face. A gold weight with a number scratched into it instead of a name."
],
[
"nar",
"Grell goes back up the steps. This time he doesn't use the switch. He takes a hammer from the Hall's toolbox and breaks his own lamp."
],
[
"a6_grell",
"I'll pay for it. I'll pay for all of them. Out of my own pocket."
],
[
"me",
"You don't have to."
],
[
"a6_grell",
"I want to. That's the difference, isn't it? I finally get it."
],
{
"bg": "office"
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
"They carry the Weigher down to the Watch cells. He won't last till morning, and he knows it. He lies on the bench very straight. He doesn't look at anyone. Varga sits beside him with her gloves off."
],
[
"varga",
"He won't talk. He doesn't have to. Give me his weight."
],
[
"nar",
"The Weigher closes his hand around the gold weight. Varga waits. He opens it again. He looks tired, suddenly, like someone who's been holding a heavy bag for a long time and has just noticed his arm hurts."
],
[
"nar",
"Varga takes the weight in her bare hand and closes her eyes."
],
[
"varga",
"Number forty-one. No name. He hasn't had a name since he was eight. Weighed gold, given to the Weighing House, trained, numbered."
],
[
"varga",
"His orders were simple. Keep the lamps on. Keep the wall full. The Magistra doesn't want our wall empty. She wants it FULL. As full as it can get. When the fleet comes, she wants to take it all in one go."
],
[
"think",
"She's not trying to beat us. She's fattening us up."
],
{
"L": "me",
"R": "a12_weigher"
},
[
"nar",
"The Weigher speaks for the first time. His voice is quiet, flat, like a clerk reading out a list."
],
[
"a12_weigher",
"You broke the Ninth Scale. Nobody has ever done that. She's been waiting four hundred years for something to happen. You happened. She's very pleased with you."
],
[
"a12_weigher",
"...I would like a name. If that's allowed here. I've heard it's allowed here."
],
{
"choice": [
{
"t": "\"Pick one.\"",
"note": "You told the dying Weigher to pick his own name. He chose 'Tuesday', after the Giving Table. It's on his stone.",
"steps": [
[
"me",
"Pick one. Any one. It's yours."
],
[
"nar",
"He thinks about it for a very long time. Varga doesn't hurry him."
],
[
"a12_weigher",
"...Tuesday. The day people come and give, and nobody makes them. I watched it all morning from the roof. Before I jumped. I'd like to be called that."
]
],
"set": {
"a12_tuesday": 1
}
},
{
"t": "\"Ask Quill. He's good with names.\"",
"note": "You sent for Quill to help the dying Weigher choose a name. It's on his stone.",
"steps": [
[
"me",
"Quill's good with names. He's written thousands. He'll help."
],
[
"nar",
"Quill comes down to the cells with his pen and a clean page. He and the Weigher argue about spelling for as long as the Weigher has breath. In the end, the Weigher is called Anders. It was Quill's father's name. Quill doesn't explain why he offered it."
]
],
"set": {
"a12_anders": 1
}
}
]
},
{
"L": "me",
"R": "varga"
},
[
"nar",
"He dies before the lamp burns down, with his new name the last thing he said. Outside the cell, Varga leans against the wall with her eyes closed. She looks very tired. She always does after reading someone."
],
[
"varga",
"Forty-one wasn't a bad man. He wasn't anything. They took everything out of him except the orders. There was a little boy in there, a long way down, who used to like boats. That's all I could find. Boats."
],
[
"me",
"Could he have come back? From that?"
],
[
"varga",
"Mosse did. Lights his lamps with matches now. People come back from all sorts of things. It just takes somebody to ask them a question in time. Nobody asked him in time."
],
{
"L": "me",
"R": "quill"
},
[
"nar",
"Back at the Hall, Quill is still at the table. It's dark. He's turning the pages of the Giving Book under a lamp. Page after page of new names, in a hundred kinds of spelling."
],
[
"quill",
"I've had to learn how to spell names from Calder. They use a lot of double letters. And they all want their names written exactly right. Every one of them asked me to check it twice."
],
[
"me",
"Nobody ever wrote their names down before. Just their weight."
],
[
"quill",
"...Yes. I'd worked that out. I spent thirty years writing down what children weighed, Mr Vey. Only now I'm writing down who they are. It's much slower. It's much better."
],
[
"nar",
"On the way out, {N} sees Mrs Abbot in the queue. Eighty-one. Bad hip. Walking stick. She's been in the line for two hours. When she gets to the table, Grell is standing behind Quill with his sleeves rolled up, ready to carry things. He sees her. She sees him."
],
[
"nar",
"She puts her hand on the blue felt. Quill writes her name. Then he says thank you. Then Grell says it too, louder, and his voice cracks halfway through, and Mrs Abbot pats his hand like he's the one who needs looking after."
],
{
"gain": {
"gold": 2220,
"xp": 7300
}
},
[
"log",
"4,080 givers in one day. Half of them iron. Grell turned the lamps off himself."
],
[
"log",
"Orrel's agent, the Weigher, rewired them. Killed him. Grell broke his own lamp with a hammer. 'That's the difference. I finally get it.'"
]
]
},
{
"id": "c72",
"act": 12,
"title": "Canal Street, Full",
"req": 50,
"blurb": "One evening with nothing on fire. Dinner, Bran's list, and the Tally in the old pit.",
"steps": [
{
"title": "Canal Street, Full"
},
{
"bg": "room"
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
"For one evening, nothing is on fire. Mom cooks for everyone. Everyone comes."
],
[
"nar",
"Dad sits at the head of the table like he's not sure he's allowed. Every lamp in the house is clean. He did it in the afternoon. Nobody asked."
],
{
"L": "me",
"R": "bran"
},
[
"bran",
"So you're the dad."
],
[
"a8_aran",
"So you're the one who takes seventy percent."
],
[
"bran",
"Seventy-thirty. He agreed. I keep a list."
],
[
"a8_aran",
"I'll pay his share for the last fourteen years."
],
[
"bran",
"...Hm. I like him."
],
{
"L": "me",
"R": "a2_mosse"
},
[
"nar",
"When everyone has a plate, Mom bangs a spoon on the table. The room goes quiet. She looks at {N}."
],
[
"maren",
"You're the one who brought them all here. You say something."
],
{
"choice": [
{
"t": "\"To Marrow.\"",
"note": "At dinner you raised your cup to Marrow. Teo stood up.",
"steps": [
[
"me",
"To Marrow. Who counted."
],
[
"nar",
"Teo stands up. Nobody's ever seen Teo stand up at a table. He holds his cup in his big green hand and says, very loudly:"
],
[
"teo",
"Twenty-two."
],
[
"nar",
"And everyone understands, somehow, and says it back. 'Twenty-two.' The whole room."
]
],
"set": {
"a12_toast_marrow": 1
}
},
{
"t": "\"To both shores.\"",
"note": "At dinner you raised your cup to both shores. Rhee said it back in his own language.",
"steps": [
[
"me",
"To both shores. And the sea in the middle, which is much smaller than it looks."
],
[
"nar",
"Rhee says it back in the First Shore language. Then Lio. Then the iron at the far end of the table. Then Bran, badly, trying the foreign words, and everyone laughs at him, and he pretends to be offended, and isn't."
]
],
"set": {
"a12_toast_shores": 1
}
},
{
"t": "\"To Mom.\"",
"note": "At dinner you raised your cup to Mom. She threw a potato at you.",
"steps": [
[
"me",
"To Mom. Who kept the knife."
],
[
"nar",
"Mom throws a potato at him. It's a small potato. It's very accurate. Everyone cheers. Dad looks at her like it's the first time he's ever seen her, and the hundredth, at the same time."
]
],
"set": {
"a12_toast_mom": 1
}
}
]
},
[
"nar",
"The door bangs. Calloway, late, out of breath, in her mended cardigan, holding a pie dish with a cloth over it."
],
[
"calloway",
"Apple. I made it myself. I'd like it noted that this is the first thing I've baked in nineteen years and I'm very nervous about it."
],
[
"nar",
"The pie is a little bit burnt on one side and raw on the other. Everyone eats it. Everyone says it's wonderful. Bran has three slices, which is how everyone knows he means it."
],
{
"L": "me",
"R": "wex"
},
[
"nar",
"Wex and Lio are at the end of the table doing deals. Lio's trading Calder words for chestnuts. 'Thank you' is two chestnuts. 'Please' is one. 'You're cheating me' is free, because Wex says it so often."
],
[
"wex",
"He's good. He's very good. I'd like to employ him. He's got no weight and no money and he still bargains like a gold."
],
[
"a8_lio",
"On the Row, you learn to bargain before you learn to walk. Two chestnuts for 'excuse me'."
],
[
"wex",
"One."
],
[
"a8_lio",
"Two. I'm not tin any more."
],
{
"L": "me",
"R": "maren"
},
[
"nar",
"Mosse and Dad talk lamps for two hours. Wicks. Oil. The Saltgate stone. They argue about the best lamp on the marsh road. They agree on the worst one."
],
[
"a2_mosse",
"He did my job before me. Badly. I fixed everything."
],
[
"a8_aran",
"I left you notes."
],
[
"a2_mosse",
"Your notes were rude."
],
[
"a8_aran",
"They were accurate."
],
{
"L": "me",
"R": "maren"
},
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo eats four plates. Then he sits in the corner with Marrow's little counting book on his knee. Every so often, he looks up and counts the room. Moving his lips. Twenty-two. Then someone goes to the toilet. Twenty-one. He waits until they come back. Twenty-two."
],
[
"nar",
"Nobody says anything about it. Hanne sits down next to him after a while, with her own notebook, and starts counting too. In a column. Next to his."
],
{
"L": "me",
"R": "a8_rhee"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"Corin sits next to Dad for a while. Two men who've spent their lives watching the sea from a tower. They don't say much. Then Corin holds up his hands. Steady."
],
[
"corin",
"They shook for months. Since the breach. They stopped in Calder. On the second scale."
],
[
"a8_aran",
"Mine shook for a year when I started on the chain. Then one day I sang, and they stopped. I don't know why. I think hands just want to know you're paying attention to something else."
],
[
"nar",
"Corin looks at his hands. Then he hums. One line. The Ninth Chain song. Badly. Dad laughs so hard he has to put down his fork."
],
[
"nar",
"Rhee is there, with his arm in a sling and Mira on his knee. Mira is very interested in the copper. Mom lets her stir it. Rhee watches his daughter stirring someone else's laundry on a Tuesday night in a foreign city and looks like he's going to cry."
],
[
"a8_rhee",
"Tin, in Calder, does the folding. Here, she's doing the stirring. In a house with gold, brass, tin and iron at the same table. Nobody's even noticed."
],
[
"maren",
"We noticed. We just don't care. Pass the potatoes."
],
[
"nar",
"Pia goes round the table refilling everyone's water without being asked. When she gets to Lio, she stops. She's been staring at him all evening, Mom says later. Like a cat staring at a new piece of furniture."
],
[
"pia",
"Is it true you took your weight off on the ninth floor and threw it?"
],
[
"a8_lio",
"Off a balcony. Into the clouds. It's probably still falling."
],
[
"pia",
"...That's the coolest thing I've ever heard."
],
[
"nar",
"Lio goes red to the ears. Dad notices. Mom notices. {N} notices, and decides to think about it later, much later, preferably never."
],
[
"nar",
"Later, on the step, Mom and {N}. Inside, Dad is showing Pia how to trim a wick."
],
[
"maren",
"He doesn't sleep. He sits by the window and listens to the sea. He says it's too quiet here. In Calder he could hear the Deep all night."
],
[
"maren",
"I don't know who he is yet. I knew who he was. It's not the same."
],
[
"me",
"Do you want him to stay?"
],
[
"maren",
"I want him to stay long enough for me to find out. That's all anyone gets, love."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Inside, through the window, Dad is showing Pia how to trim a wick. He holds her hands on the little scissors, the way he must have held {N}'s once, a long time ago, before the boat."
],
[
"pia",
"Why do you cut it if it's working?"
],
[
"a8_aran",
"So it keeps working. You fix things before they break. That way, they never break. That's the whole trick of lamps. And people, maybe."
],
[
"pia",
"That's not how people work."
],
[
"a8_aran",
"...No. You're right. I was gone fourteen years. I'm still learning how people work."
],
{
"bg": "pit"
},
{
"L": "me",
"R": "isolde"
},
[
"nar",
"{N} goes back inside after a while. Mom doesn't. She stays on the step, in the cold, watching through the window. Watching Dad's hands on the lamp, and Pia's hands copying them. She doesn't come in for a long time. When she does, she goes straight to the sink and washes the same plate twice."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne is sitting on the bottom stair with Teo. Teo has Marrow's counting book open on his knee. He's reading it. Every page. Every list. Every 'Six. Good. Up.' Hanne doesn't read over his shoulder. She just sits there, close enough that their arms touch."
],
[
"hanne",
"She counted me forty-one times on the way up the shaft. I've worked it out. Forty-one times somebody checked I was there."
],
[
"teo",
"Forty-two. She counted you at the bottom, too. Before we started. You didn't see. You were drawing."
],
[
"nar",
"Hanne goes very quiet. Then she takes out her pencil, and on the inside of her wrist, very small, writes: 42."
],
[
"nar",
"After dinner, Isolde takes {N} to the old tannery pit. Empty. Just the two of them and a lamp."
],
[
"nar",
"The pit is empty. It's been empty since the Company went to Calder. Isolde has kept it swept. There's a fresh number painted on the wall at the top, where she always paints the record. It says MARROW: 1,000 (SHE'D HAVE DONE IT). Isolde doesn't mention it. {N} doesn't ask."
],
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"Before a fight, I like to know the numbers. How fast you are now. How many casts. I counted to nine the first time. Let's see."
],
[
"isolde",
"For fun. And so I know who to stand next to when the ships come."
],
{
"music": "boss"
},
{
"battle": {
"id": "c72b1",
"name": "The Tally, Again",
"area": "pit",
"tier": 39,
"mission": "duel",
"boss": "a12_tally",
"canLose": true,
"tip": "Boss! Isolde, for fun. She counts every cast out loud. See how high she has to count."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "isolde"
},
{
"if": "lost_c72b1",
"then": [
[
"isolde",
"Nine hundred and four. Then I got you. You're still bad at the end of a fight. Too nice."
]
],
"else": [
[
"isolde",
"I stopped counting at a thousand. My mouth got tired. Fine. You win."
]
]
},
[
"isolde",
"My gran was Rank C. Her numbers went up every year until they froze her. I count because nobody counted her right."
],
[
"isolde",
"Count Marrow right. When this is over. Put her on a plaque somewhere and spell it properly."
],
[
"me",
"I will."
],
[
"isolde",
"I'm putting it on my list. The promise list. It's getting longer now. People keep making promises. I don't know what's happened to this city."
],
[
"nar",
"She clicks her stopwatch once. Just to hear it."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"At midnight, the tower bell. Penhallow, on the wall, with a lamp. Swinging it slowly left and right. The old signal."
],
[
"nar",
"Ships."
],
{
"bg": "city"
},
{
"music": "tense"
},
{
"L": "me"
},
[
"nar",
"{N} runs. Down Lamp Street, across the bridge, up Canal Street. Behind him, the city is waking up. Doors opening. Lamps coming on in windows, one after another, all the way up the hill. People in nightshirts, in coats over pyjamas, standing in doorways, looking toward the sea."
],
[
"nar",
"Mrs Doyle is on her step with a candle. Mr Pell is at his window with the iron grandmother next to him. The iron kids from the sail loft are on the roof, pointing. Nobody screams. Nobody runs. They just look, and then they go and get their boots."
],
[
"think",
"Two years ago, this city was asleep. Now look at it. Everyone's awake."
],
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Penhallow doesn't run. He walks, quickly, down the line of towers, ringing the bell at each one himself. Behind him, men and women come out of the guardhouses pulling on coats. Iron people come up from the fire pits with their crowbars. Nobody's shouting. Everybody knows where they're going. They've been practising for a week."
],
[
"penhallow",
"Lanterns on the water. Too many to count in the dark. Whatever they are, they've come to look at us first. Let them look."
],
{
"gain": {
"gold": 2260,
"xp": 7400
}
},
[
"log",
"Dinner on Canal Street. Bran likes Dad. Mosse says Dad's notes were rude. Dad doesn't sleep. Mom wants him to stay long enough to find out who he is."
],
[
"log",
"Fought Isolde in the old pit for fun. 'Count Marrow right.' At midnight, Penhallow swung the lamp. Ships."
]
]
},
{
"id": "c73",
"act": 12,
"title": "Fire Pits",
"req": 50,
"blurb": "Chains in the shallows. Forty ships coming. Someone has to hold the gate.",
"steps": [
{
"title": "Fire Pits"
},
{
"bg": "wall"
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
"In the afternoon, the iron people build fire pits along the top of the sea wall. Every forty steps. Big iron bowls full of coal and driftwood. On Iron Row, Lio says, they keep fire pits burning all night, every night, so nobody on the chains is ever in the dark."
],
[
"nar",
"The Saltgate people watch them do it, at first, from a distance. Then a fisherman brings a cart of driftwood. Then the baker brings yesterday's bread to toast on the coals. Then everyone's helping, and nobody remembers who started."
],
[
"nar",
"Then Bran walks up with a wheelbarrow full of bricks. He doesn't say anything. He starts building a fire pit next to the iron ones, exactly the same, except a bit neater, because he can't help himself."
],
[
"nar",
"Then Wex comes with firewood, and doesn't charge for it, which frightens everyone. Then Odile with blankets. Then the fish-market man from Lamp Street, the one who said 'we don't want trouble'. He brings a sack of coal. He puts it down next to an iron woman's fire pit without a word and walks away fast before anybody can thank him."
],
[
"nar",
"By sunset, there's a fire pit every ten steps, all the way along the Saltgate. Mosse walks the line with a box of matches. He lights every one. With matches. One by one. He says he likes it better this way."
],
[
"a8_lio",
"Sabe would say: if the enemy comes at night, let them see you're not scared of the dark. Light every pit. Make the wall look like a necklace."
],
{
"choice": [
{
"t": "Light the first pit yourself.",
"note": "You lit the first fire pit on the wall yourself. Two thousand iron people cheered.",
"steps": [
[
"nar",
"{N} holds his hand over the first iron bowl and lets one spark drop. The coal catches with a whump. The iron people on the wall cheer, loud and sudden, the way they cheered when he broke the scale."
],
[
"nar",
"Then, one by one, all down the wall, the pits catch. Forty steps. Forty steps. Forty steps. Like a fuse."
]
],
"set": {
"a12_firstpit": 1
}
},
{
"t": "Ask an iron kid to light it.",
"note": "You asked an iron kid to light the first fire pit. She did it with a spark she'd learned from Pia.",
"steps": [
[
"nar",
"{N} looks round. Ada, the iron girl from Lamp Street, is watching with her mouth open. He waves her over."
],
[
"me",
"Pia says you can hold a spark still for a whole minute. Can you drop one?"
],
[
"nar",
"Ada cups her hands. She breathes into them. A spark, small and grey-gold, sits in her palms. She drops it in the bowl. The coal catches. Her face, in the firelight, is the happiest thing on the whole wall."
]
],
"set": {
"a12_adapit": 1
}
}
]
},
{
"bg": "wall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"The ships aren't the fleet. Not yet. Small boats, fast and low, out on the Saltmere shallows in the dark. Scouts."
],
[
"penhallow",
"They're laying chains. In the shallows, right up to the foot of the wall. When the fleet comes, those chains will bite the stone. Like the Taker, but a hundred times."
],
[
"penhallow",
"We pull them up tonight, or we lose the wall in a day."
],
[
"nar",
"Low tide. The Breakwater Company goes out on the flats with crowbars and lanterns. Iron people go with them. They know chains better than anyone alive."
],
[
"nar",
"On the flats, the iron people show the Company how to do it. You don't pull a chain straight. You walk it. Back and forth, side to side, rocking it out of the sand like a loose tooth. Two people on each side. Singing, so you all rock at the same time."
],
[
"nar",
"The song is the one from the Ninth Chain. The one about a boat that went out too far. Dad starts it. Everyone joins in. On the flats, in the dark, with crowbars, two shores singing the same slow song."
],
[
"think",
"They wound chains IN for four hundred years with this song. Tonight they're pulling them out with it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c73b1",
"name": "The Shallows at Night",
"area": "basin",
"tier": 39,
"mission": "clear",
"waves": [
[
[
"goblin",
22
],
[
"archer",
14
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
"siegemarine",
12
],
[
"weigher",
10
]
]
],
"ally": "a8_lio",
"tip": "Orrel's scouts are laying chains in the shallows. Drive them off and pull the chains up!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c73b2",
"name": "The Chain Layer",
"area": "basin",
"tier": 39,
"mission": "boss",
"waves": [
[
[
"spider",
16
],
[
"goblin",
10
]
]
],
"ally": "a8_aran",
"boss": "a12_layer",
"tip": "Boss! The thing that's been planting the chains. Kill it before the tide comes in!"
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
"Dad pulls the last chain out of the sand with his bare hands. He's done it ten thousand times. Just the other way."
],
[
"a8_aran",
"That felt good. Pulling one OUT. Fourteen years I wound them in."
],
[
"nar",
"All down the flats, iron people are standing in the shallows with chains in their hands, pulled out of the sand. Not wound in. Pulled out. Somebody starts the song again, the Ninth Chain song, but different. Faster. The words are the same. It just sounds like a different song when you sing it while you're breaking something."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"That's a new verse. Somebody just made it up. On the Row, nobody's added a verse to that song in two hundred years."
],
[
"me",
"What does it say?"
],
[
"a8_lio",
"It says: the chain comes out, the boat goes home. It's not very good. It's the best verse I've ever heard."
],
{
"bg": "office"
},
{
"L": "me",
"R": "calloway"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Before the meeting, Hanne pins her crack logs to Calloway's wall. Nine years of them. Every crack under the city, every seam, every hit on the wall, all pointing the same way. Out to sea. Down. Toward the Deep."
],
[
"hanne",
"Everything that's ever gone wrong in this city points in one direction. I just didn't know what was at the other end. Now I do."
],
[
"calloway",
"And what does that mean for tomorrow?"
],
[
"hanne",
"Nothing. Tomorrow is a fight. This is for after. If there's an after. I want it on the wall where people can see it, so nobody can say they didn't know. That's the whole problem with this city. Everyone always says they didn't know."
],
[
"nar",
"The last meeting before the fleet. Calloway's office is full. Penhallow. Corin. Varga. Grell. Odile. Isolde. Rhee, with his arm in a sling from the fight on the dock."
],
[
"calloway",
"Commander. The maths, please."
],
[
"penhallow",
"Forty ships. Maybe eight thousand fighters. Takers on every one. We have the wall, the Breakwater Company, the Row, the iron, and the Saltmere dead in the stone, if they'll help."
],
[
"penhallow",
"We can hold the wall. We can't hold the Saltgate's main gate. It's old. It's the weak bit. Someone has to be at the gate."
],
[
"me",
"I'll take the gate."
],
[
"penhallow",
"No. You'll take the middle. The light's in the middle. That's what she wants."
],
[
"penhallow",
"I'll take the gate. My knack's called Keel. A keel holds a ship together when everything's pushing. I've waited thirty years to find out if it's named right."
],
{
"gain": {
"gold": 2300,
"xp": 7500
}
},
{
"bg": "wall"
},
{
"music": "story"
},
{
"L": "me",
"R": "penhallow"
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
"When everyone else has gone, Calloway stays at her desk. She takes a long brown envelope out of her drawer and puts it on the blotter between them."
],
[
"calloway",
"My will. Don't look like that. Everyone on the Court has one. I've updated it. I'm leaving my cardigan to Quill, because he's always admired it and never said. My pen to Hanne. My office to whoever's mad enough to want it."
],
[
"me",
"Nothing's going to happen to you."
],
[
"calloway",
"I'd like that noted. I'd like it noted very loudly. ...But I've been in this office thirty years and I'm a professional. Professionals plan."
],
[
"nar",
"She puts the envelope back in the drawer. Then she takes off her glasses and cleans them for a long time."
],
[
"calloway",
"Look after the girl. Pia. If it goes badly. She's going to be the one who remembers all this, I think. Somebody has to."
],
[
"nar",
"After the meeting, Penhallow walks {N} along the top of the wall. Slowly. He stops every twenty steps to touch the stone, like Dad touches lamps."
],
[
"penhallow",
"Thirty years I've walked this wall. I know every stone. I know which ones are warm in winter. I know which ones the kids carve their names on. Look. 'Tam loves Ellie.' 1903. They're both dead now. The stone remembers."
],
[
"penhallow",
"I've done the maths for tomorrow, Vey. A hundred times. It always comes out the same."
],
[
"me",
"What does it come out as?"
],
[
"penhallow",
"We hold. Most of us."
],
[
"nar",
"He doesn't say anything else. He doesn't have to. {N} knows Penhallow. Penhallow always says exactly what the numbers say. No more."
],
{
"choice": [
{
"t": "\"Then change the maths.\"",
"note": "You told Penhallow to change the maths. He laughed, for the first time in years.",
"steps": [
[
"me",
"Then change the maths. You taught me that. Two years ago. The numbers are just what happens if nobody does anything different."
],
[
"nar",
"Penhallow laughs. A short, surprised bark. {N} has never heard him laugh."
],
[
"penhallow",
"I taught you that? I don't remember. It sounds like something a younger man would say. ...I'll try. I'll try to be a younger man tomorrow."
]
],
"set": {
"a12_pen_laugh": 1
}
},
{
"t": "\"Thank you. For everything.\"",
"note": "You thanked Penhallow, properly, for the first time. He didn't know what to do with it.",
"steps": [
[
"me",
"Thank you. For the wall. For the Company. For not putting me back in the laundry when you could have. I never said it."
],
[
"nar",
"Penhallow looks at him. He looks very old, all of a sudden, and very pleased, and very uncomfortable, all at once."
],
[
"penhallow",
"...Don't make it sound like a goodbye, Vey. I've got a gate to hold."
]
],
"set": {
"a12_pen_thanks": 1
}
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
[
"nar",
"Very late, {N} comes home. The kitchen light is on. He stops in the doorway."
],
[
"nar",
"Mom and Dad are dancing. In the kitchen. No music. Dad's humming the Ninth Chain song, very badly, and Mom has her head on his shoulder and her eyes closed, and they're going round and round, very slowly, between the table and the stove, in their socks."
],
[
"nar",
"{N} doesn't go in. He backs out of the door, very quietly, and sits on the step in the cold for half an hour. Pia comes and sits next to him in her blanket. She's seen it too."
],
[
"pia",
"They're so embarrassing."
],
[
"me",
"Yeah."
],
[
"pia",
"...I hope they never stop."
],
[
"nar",
"Then the kitchen door opens behind them. Dad is standing there in his socks, still humming. He doesn't say anything. He just holds out one arm, the way you'd hold out a coat for someone. Behind him, Mom sighs, and doesn't say no. So {N} goes in. And then Pia. And the four of them go round the kitchen together, very badly, in their socks, while Dad hums."
],
[
"log",
"Orrel's scouts laid chains in the shallows to bite the wall. Pulled them all up with the iron people. Dad says pulling one OUT felt good."
],
[
"log",
"Forty ships. Eight thousand fighters. Penhallow will hold the main gate. 'I've waited thirty years to find out if my knack is named right.'"
]
]
},
{
"id": "c74",
"act": 12,
"title": "Lights on the Water",
"req": 50,
"blurb": "A white flag, a rowing boat, and forty ships that don't want to talk.",
"steps": [
{
"title": "Lights on the Water"
},
{
"bg": "room"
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
"Before dawn, the laundry on Canal Street becomes a hospital. Mom decides it. Nobody argues. The big copper is boiling water. The ironing tables are beds. The clean sheets, all of them, the Tuesday sheets, are folded and stacked and ready."
],
[
"maren",
"Anyone hurt comes here. Anyone. Iron, gold, Saltgate, fleet. I don't care. If they're bleeding, they're mine."
],
[
"pia",
"What do I do?"
],
[
"maren",
"You run. Messages. Bandages. Whatever anyone shouts for. And you stay OFF the wall. That's a rule."
],
[
"pia",
"Whose rule?"
],
[
"maren",
"Mine. Mine beats yours. I'm older."
],
[
"nar",
"Mrs Fenn arrives at five with her chair and her biscuit tin. She sets up by the door. She says somebody needs to write down who comes in, and who goes out, and which bed they're in, so nobody gets lost. 'Same as Window Three,' she says. 'Except I'll be nicer. Nobody's getting a stamp.'"
],
[
"nar",
"Quill comes at half past with forty clean sheets from the Hall's linen cupboard, which he's never been allowed to open in thirty years. He's opened it. He looks very pleased with himself."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"Dad comes down the stairs with a box of lamps. He's been up all night cleaning them. Every lamp in the house. He doesn't say why. Mom doesn't ask."
],
[
"a8_aran",
"If they put the lights out, people need to see. A lamp's no use if it's dirty. That's all I can do. Lamps."
],
[
"maren",
"That's not all you can do. You can also come back. Tonight. That's a rule too."
],
[
"nar",
"Dad's lamps go up all along the Saltgate in the dark. Not Measuring lamps. Not Grell's. Little oil lamps, the kind you'd hang in a kitchen, one every twenty steps, wherever there's a hook. Dad hangs them himself, with Pia handing him the next one, and the next. By the time the sky starts to go grey, the whole wall has a little line of warm yellow lights along the top, like a necklace."
],
[
"a8_aran",
"If they put out the big lights, these'll still be here. Nobody puts out a kitchen lamp. It's too small to bother with. That's what makes it useful."
],
{
"bg": "siegewall"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
},
{
"bg": "siegewall"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"Before dawn, {N} walks the wall one more time. Everyone is in place. Isolde on the north stretch, counting under her breath. Corin at the stairs with his shining hands in gloves. Iron people at every fire pit. Grell, with a sword he obviously doesn't know how to hold, standing next to the lamp he broke."
],
{
"choice": [
{
"t": "Stand at the gate with Penhallow, just for a minute.",
"note": "Before the fleet came, you stood at the gate with Penhallow for one minute. He didn't send you away.",
"steps": [
[
"nar",
"{N} goes down to the main gate. Penhallow is standing in front of it with his coat off and his sleeves rolled up. He doesn't turn round."
],
[
"penhallow",
"You're supposed to be in the middle."
],
[
"me",
"One minute."
],
[
"nar",
"Penhallow doesn't argue. They stand there together, in front of the old gate, and watch the sky go from black to grey. After exactly one minute, Penhallow says 'Go,' and {N} goes."
]
],
"set": {
"a12_pen_minute": 1
}
},
{
"t": "Go straight to the middle, as ordered.",
"note": "You went straight to the middle of the wall, as Penhallow ordered. He saw you go, and nodded.",
"steps": [
[
"nar",
"{N} goes straight to the middle of the wall, where the Saltmere lights are thickest in the stone, and stands there. That's the order. He keeps it."
],
[
"nar",
"Far down the wall, at the gate, a small figure with his sleeves rolled up turns and looks at him. Then nods, once."
]
],
"set": {
"a12_pen_order": 1
}
}
]
},
[
"nar",
"Isolde at the first tower with her stopwatch. Bran at the second, with a hammer he says is for repairs and nobody believes him. Wex at the fire pits, keeping them lit, talking to the flames. Corin on the tallest tower, hands already glowing. Hanne next to him with her notebook. Teo at the gate, next to Penhallow, Marrow's spear in his hand."
],
[
"nar",
"And all along the wall, between them, two thousand iron people and twice that many from the Saltgate. Fishermen. Bakers. Mr Pell, in his good hat. Jory Daws, with his net-mender's hands. Grell, in his good coat, with his sleeves rolled up."
],
[
"nar",
"Dawn. The sea past Saltmere is full of grey sails. Forty ships, in a line, like teeth."
],
[
"nar",
"Rhee rows out alone under a white flag. He wants to talk to the fleet's admiral. He served with half of them."
],
[
"a8_rhee",
"They're my people. Some of them have kids on Iron Row. If even one ship turns round, it's worth a rowing boat."
],
[
"nar",
"He gets halfway. The flagship fires. Not at the wall. At him. The rowing boat goes up in splinters."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"RHEE!"
],
[
"nar",
"A shape in the water. Swimming. Slowly. Badly. Corin and Teo are off the wall and into the shallows before anyone tells them to."
],
[
"nar",
"They drag him up the stone. Alive. Burned. Furious."
],
[
"a8_rhee",
"She told them no talking. She told them I'm a traitor. I am. I'm a very good one."
],
{
"L": "me",
"R": "a8_lio"
},
[
"a8_lio",
"You swam. You can't swim. I've seen you try. In Calder, the brass don't learn."
],
[
"a8_rhee",
"...I learned about four minutes ago. Not well."
],
[
"a8_lio",
"You need someone to tell you the truth, you said. Here's the truth. That was the stupidest thing I've ever seen. And the bravest. I'm your interpreter. I'm allowed to say both."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Half of those ships have captains I trained. The admiral was best man at my wedding. He fired on me himself. I saw him do it."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio is crouched next to him, holding his good hand, as if he's tin and Rhee is brass and none of that matters at all."
],
{
"L": "me",
"R": "corin"
},
[
"nar",
"Up on the tallest tower, Corin lights his hands. Not to fight. He points them at the flagship and flashes. Long. Short. Long. The old Saltmere boat code. Everyone on the wall knows what he's sending. Hanne taught half the city."
],
[
"hanne",
"H. O. W. ...How many."
],
[
"nar",
"The question the far wall asked them, a year ago. How many. How many of you are there. How many are left. Corin sends it to the grey fleet, over and over, steady as a lighthouse. How many of you want to be here? How many of you were asked?"
],
[
"nar",
"For a long time, nothing. Then, from one of the grey ships at the back of the line, very small, a lamp blinks. Once. Twice. Then it goes out fast, like someone's knocked it out of a sailor's hand."
],
[
"corin",
"...One. At least one."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Then the fleet's front ship pushes ahead of the line. It has a ram on the front like a horn. Something alive is bolted to it. It's coming straight for the gate."
],
{
"music": "battle"
},
{
"battle": {
"id": "c74b1",
"name": "The First Wave",
"area": "siegewall",
"tier": 40,
"mission": "survive",
"waves": [
[
[
"goblin",
24
],
[
"archer",
16
]
],
[
[
"siegemarine",
14
],
[
"bat",
18
]
],
[
[
"weigher",
12
],
[
"drake",
5
]
],
[
[
"chainbound",
5
],
[
"siegemarine",
12
]
]
],
"ally": "isolde",
"time": 80,
"tip": "The siege has started. Boats are hitting the wall all along the Saltgate. Hold on!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c74b2",
"name": "The Ram",
"area": "siegewall",
"tier": 40,
"mission": "boss",
"waves": [
[
[
"bat",
16
],
[
"goblin",
12
]
]
],
"ally": "penhallow",
"boss": "a12_ram",
"tip": "Boss! The flagship's ram is coming for the gate. Stop it before it hits!"
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "penhallow"
},
[
"nar",
"The Ram breaks apart at the foot of the gate. The front ship pulls back. The first day is over."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"At the gate, Penhallow is standing with his feet wide in a heap of broken wood and seaweed. He hasn't moved. Teo is next to him, breathing hard, Marrow's spear shining in his hand."
],
[
"penhallow",
"You held well, lad. She'd have counted you."
],
[
"teo",
"She did. I heard her. Every time something hit the gate. 'One. Good.'"
],
[
"nar",
"Penhallow doesn't say anything. He just puts his hand on Teo's shoulder, heavy, the way Marrow used to. Then he goes back to watching the sea."
],
{
"L": "me",
"R": "hanne"
},
[
"nar",
"But out on the water, the fleet is doing something. Every ship is lowering brass cages over the side. Takers. Forty of them. Pointing at the wall."
],
[
"nar",
"They all start humming at once. Inside the black stone, two thousand Saltmere lights wake up and start to scream."
],
[
"penhallow",
"Tomorrow, then."
],
{
"gain": {
"gold": 2340,
"xp": 7600
}
},
{
"music": "story"
},
{
"L": "me",
"R": "teo"
},
[
"hanne",
"Forty ships. Forty Takers. I counted them as they lit. All humming the same note. They're not trying to break the wall. They're trying to pull the light out of it. All at once. Like a drain."
],
[
"me",
"Can it hold?"
],
[
"hanne",
"Tonight. Maybe tomorrow. The lights are holding on. Two thousand and eleven people who chose to stay. That's a lot of choosing. But they can't hold forever."
],
[
"nar",
"That night nobody sleeps. The Takers hum all night, out on the water, forty brass cages in a line. Inside the wall, the Saltmere lights pulse in time with them. Like a heart being squeezed."
],
[
"nar",
"{N} sits on the wall with his back against the warm stone, and he can hear them. Not words. Just names. Over and over. The way he read them out in the drowned streets of Saltmere, three months ago."
],
[
"think",
"Hester Vey. Laundress. Canal Street."
],
[
"think",
"Mary Penn. Net-maker."
],
[
"think",
"Two thousand and eleven. They chose to stay. Tomorrow she's going to try to take them."
],
[
"nar",
"Teo comes and sits next to him with Marrow's book. He counts the people on the wall. Out loud. Under his breath. All night."
],
{
"L": "me",
"R": "maren"
},
[
"nar",
"Near midnight, Mom comes up the tower stairs with a pot of soup wrapped in a towel and Pia behind her carrying bowls. She's not supposed to be on the wall. Nobody tells her that. She goes along the whole line, ladling soup, iron and Saltgate, without asking who anyone is."
],
[
"nar",
"When she gets to {N}, she doesn't say anything. She gives him a bowl and sits down on the stone next to him and Teo, and puts her arm round her son, and stays there until the soup's gone and the stars have moved."
],
[
"maren",
"Rule one."
],
[
"me",
"I know."
],
[
"maren",
"Say it."
],
[
"me",
"...I come home."
],
[
"log",
"Forty ships. Rhee rowed out under a white flag. They fired on him. Corin and Teo pulled him out. 'I'm a very good traitor.'"
],
[
"log",
"Stopped the Ram at the gate. Day one held. Then forty Takers came over the sides. The Saltmere lights in the wall are screaming."
]
]
}
],
"jobs": [
{
"id": "j_a11_refuge",
"tip": "Seams keep opening near the refugee barges. Clear them.",
"name": "Barge Watch",
"giver": "odile",
"req": 50,
"area": "docks",
"tier": 38,
"mission": "clear",
"time": 0,
"waves": [
[
[
"spider",
20
],
[
"bat",
18
]
],
[
[
"wraith",
16
],
[
"mage",
10
]
],
[
[
"golem",
5
],
[
"spider",
14
]
]
],
"boss": null,
"reward": {
"gold": 1200,
"xp": 3600
},
"intro": [
[
"odile",
"Two hundred guests on the barges and a crack in the canal wall that glows. I don't like things that glow without paying rent."
]
]
}
],
"pits": []
});})();
