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
"s": 3.0,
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
"bg": "docks"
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
"area": "mine",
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
"knight",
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
"area": "mine",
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
"Rhee stays up top. He's going to get as many iron people onto ships as he can. It's the first order he's given himself in twenty years."
],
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
{
"L": "me",
"R": "hanne"
},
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
[
"a8_aran",
"We're close to where it comes from. Like standing near a fire."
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
"area": "seam",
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
"golem",
6
],
[
"mage",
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
{
"music": "boss"
},
{
"battle": {
"id": "c63b2",
"name": "The Lampless",
"area": "seam",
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
"bg": "seam"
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
{
"bg": "seam"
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
"Down the glass floor, a brass machine the size of a house is waking up. It's sitting on top of the biggest pipe. It has a mouth."
],
[
"corin",
"That's a drinker. Hanne counted forty down here. That's the first one. The biggest."
],
{
"music": "battle"
},
{
"battle": {
"id": "c64b1",
"name": "The Brass Pipes",
"area": "seam",
"tier": 35,
"mission": "clear",
"waves": [
[
[
"knight",
16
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
"area": "seam",
"tier": 35,
"mission": "boss",
"waves": [
[
[
"knight",
12
],
[
"mage",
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
"bg": "seam"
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
{
"music": "battle"
},
{
"battle": {
"id": "c65b1",
"name": "Step Three Hundred",
"area": "seam",
"tier": 35,
"mission": "hold",
"waves": [
[
[
"knight",
18
],
[
"archer",
14
]
],
[
[
"golem",
5
],
[
"knight",
14
]
],
[
[
"mage",
12
],
[
"knight",
14
]
],
[
[
"golem",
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
"area": "seam",
"tier": 36,
"mission": "boss",
"waves": [
[
[
"knight",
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
[
"nar",
"They climb. Behind them, Marrow's spear lights up the whole shaft, white and steady. Then the stone comes down."
],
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
{
"gain": {
"gold": 1960,
"xp": 6700
}
},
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
"bg": "city"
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
"a9_sabe",
"She sent a warden down on top of you. With people on the stair. We're done being useful."
],
{
"L": "me",
"R": "a10_seren"
},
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
"area": "city",
"tier": 36,
"mission": "hold",
"waves": [
[
[
"knight",
20
],
[
"archer",
14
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
"knight",
14
]
],
[
[
"ogre",
4
],
[
"golem",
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
"area": "city",
"tier": 36,
"mission": "boss",
"waves": [
[
[
"knight",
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
"When the Gilded captain falls, the rest of the Guard stops. They look at each other. Gold, looking at iron, looking at gold."
],
[
"nar",
"Then they walk away. Not running. Just leaving. Up the stairs, to wherever gold goes when it doesn't know what it is any more."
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
"bg": "docks"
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
{
"music": "battle"
},
{
"battle": {
"id": "c67b1",
"name": "The Harbour Mouth",
"area": "docks",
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
"knight",
10
]
],
[
[
"drake",
5
],
[
"mage",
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
"area": "docks",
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
"bg": "docks"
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
"Teo drops the spear into the sea. It sinks. And down below, very far down, the water lights up. Gently. Like someone catching it."
],
[
"think",
"The Deep took her home. It knows her too."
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
"area": "docks",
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
"knight",
12
],
[
"mage",
10
]
],
[
[
"ogre",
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
"area": "docks",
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
"{N} doesn't kill the Hunter. At the end, he breaks its chain. It goes still in the water. Then it turns away from the ships and swims down. Toward the Deep. Free."
],
[
"a8_lio",
"You let it go."
],
[
"me",
"It wasn't hunting us. It was being dragged."
],
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"At dawn on the fourth day, the Saltgate comes up out of the sea. Home."
],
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
"Orrel's fleet is coming for the Saltgate. We cut the Hunter loose. Home: the wall has brass Measuring lamps on it again. The Levy started."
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
