/* MEASURED - part a13: One Mote, chapters 82-87. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a13",
"cast": {},
"bosses": {
"a14_orrel": {
"name": "Magistra Orrel",
"title": "Weighed: Gold · Holds a pinch of everyone",
"draw": "person",
"hp": 60000,
"dmg": 200,
"spd": 150,
"r": 22,
"s": 1.3,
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
"a14_tallow": {
"name": "Tallow, Again",
"title": "Culvert Nine never really closed",
"draw": "wraith",
"hp": 50800,
"dmg": 176,
"spd": 80,
"r": 46,
"s": 3.2,
"col": "#d8c890",
"bul": "#fff0c0",
"pat": [
"slam",
"summon:slime",
"ring",
"chase",
"rain",
"slam"
]
},
"a14_seam": {
"name": "The Wide Seam",
"title": "The Deep, pushing through",
"draw": "wraith",
"hp": 51800,
"dmg": 178,
"spd": 110,
"r": 46,
"s": 3.2,
"col": "#5a4a8a",
"bul": "#d8c0ff",
"pat": [
"spiral",
"summon:wraith",
"beam",
"ring",
"rain",
"teleport"
]
},
"a14_quarry": {
"name": "The Quarry Stone",
"title": "It was the bottom of the pond",
"draw": "golem",
"hp": 52800,
"dmg": 180,
"spd": 60,
"r": 50,
"s": 3.4,
"col": "#5a6a6a",
"bul": "#c8f0e0",
"pat": [
"slam",
"rain",
"summon:slime",
"beam",
"slam",
"ring"
]
},
"a14_fist": {
"name": "The Deep's Fist",
"title": "It hit the wall from a hundred miles away",
"draw": "drake",
"hp": 54000,
"dmg": 184,
"spd": 125,
"r": 50,
"s": 3.6,
"col": "#2a4a7a",
"bul": "#a8e0ff",
"pat": [
"rain",
"slam",
"beam",
"summon:wraith",
"lunge",
"spiral",
"rain"
]
},
"a14_took": {
"name": "What She Took",
"title": "Your light, in her shape",
"draw": "person",
"hp": 55200,
"dmg": 188,
"spd": 170,
"r": 20,
"s": 1.2,
"col": "#c8d0e0",
"bul": "#bff3ff",
"pat": [
"fan",
"spiral",
"teleport",
"rain",
"beam",
"ring",
"fan",
"teleport"
],
"cast": "a3_mirror"
}
},
"chapters": [
{
"id": "c82",
"act": 14,
"title": "Weighed Again",
"req": 50,
"blurb": "Midnight, the yard, and a neighbour who popped round. She has an offer. Then she has a weight.",
"steps": [
{
"title": "Weighed Again"
},
{
"bg": "room"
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
"The yard. Midnight. The washing line is empty. Magistra Orrel sits on the step like a neighbour who popped round."
],
[
"a9_orrel",
"Your mother keeps a tidy yard. I like her already."
],
[
"me",
"Get away from my house."
],
[
"a9_orrel",
"I came to offer you something. Not to take. Not yet."
],
[
"a9_orrel",
"The Deep is dying. When it goes, someone has to hold its light, or every coast drowns in the dark. I've been ready for forty years. But I'm not enough."
],
[
"a9_orrel",
"You have a piece of it in your hand. It knows you. It would come to you. Come with me. We hold it together. Nobody ever drowns again. Nobody is ever weighed again. We'd be the only weights left."
],
[
"think",
"She means it. She thinks she's saving everyone."
],
[
"think",
"So did Senn. So did Grell, once."
],
[
"me",
"No."
],
[
"a9_orrel",
"I thought you'd say that. I hoped you wouldn't. Then I'll take what I need, and do it alone."
],
{
"music": "boss"
},
{
"battle": {
"id": "c82b1",
"name": "Magistra Orrel",
"area": "city",
"tier": 44,
"mission": "duel",
"boss": "a14_orrel",
"canLose": true,
"tip": "Boss! She holds a pinch of everyone on the First Shore. She is much, much stronger than you. Last as long as you can."
}
},
{
"music": "tense"
},
{
"L": "me",
"R": "a9_orrel"
},
{
"if": "lost_c82b1",
"then": [
[
"nar",
"{N} is on his knees on the cobbles. Every cast he had is gone into her. She didn't even breathe hard."
]
],
"else": [
[
"nar",
"He hits her. Once. Properly. She looks surprised. Then she puts out her hand, and every cast he has left stops in the air and turns around and goes to her."
]
]
},
[
"nar",
"She kneels in front of him. She takes the little gold weight off her neck and presses it into his palm. The one with the mark. The one with the spark from the jar."
],
[
"a9_orrel",
"Weighed."
],
[
"nar",
"It doesn't hurt. That's the worst part. It feels like nothing. Like being emptied by someone very gentle."
],
[
"nar",
"When she stands up, her weight is glowing. His hand isn't. He reaches for a spark. Any spark."
],
[
"nar",
"One mote. Walking pace. Stings."
],
[
"a9_orrel",
"I left you that. It's the first thing you ever had. It seemed rude to take it."
],
[
"nar",
"She walks out of the yard gate. Down Canal Street. Toward the harbour, where a black ship with no lights is waiting."
],
{
"L": "me",
"R": "maren"
},
[
"nar",
"Mom finds him on the step at dawn. He's holding out his hand. One slow little light goes across the yard at walking pace, and stings the washing post, and goes out."
],
[
"maren",
"...Oh, love."
],
{
"gain": {
"gold": 2660,
"xp": 8400
}
},
[
"log",
"Orrel came to the yard. She wanted me to hold the Deep's light with her. I said no. She Weighed me."
],
[
"log",
"One mote. Walking pace. Stings. Same as the first day. She left me that. She's gone on a black ship."
]
]
},
{
"id": "c83",
"act": 14,
"title": "Eleven Shots",
"req": 50,
"blurb": "One mote. Walking pace. Stings. Bran kicks the door in. Forty a night.",
"steps": [
{
"title": "Eleven Shots"
},
{
"bg": "sewer"
},
{
"music": "story"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"Three days. {N} doesn't leave his room. Then Bran knocks. Not a knock. He kicks the door until it gives up."
],
[
"bran",
"Get up. Sewer job. Forty a night."
],
[
"me",
"Bran. I've got one mote."
],
[
"bran",
"You had one mote the first time. Took eleven shots for the first slime. Seven for the last one. I remember. I was counting. Get up."
],
[
"nar",
"The sewers under Canal Street. The same smell. The same drip. The same stone face on the wall with no ear, because {N} took it off with his very first Undertow, years ago."
],
[
"bran",
"Sorry, stone face."
],
[
"nar",
"A slime comes round the corner. {N} raises his hand. One mote. Walking pace. It stings. The slime keeps coming."
],
[
"nar",
"Two. Three. Four. He counts out loud, like Isolde. Eleven. The slime pops."
],
[
"bran",
"There it is. Eleven. Now do it in ten."
],
{
"music": "battle"
},
{
"battle": {
"id": "c83b1",
"name": "Forty a Night, Again",
"area": "sewer",
"tier": 44,
"mission": "clear",
"waves": [
[
[
"slime",
30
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
"slime",
20
]
],
[
[
"wraith",
16
],
[
"golem",
4
]
]
],
"ally": "bran",
"tip": "Back in the sewers with Bran, like the first week. It's harder now. Make every shot count!"
}
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"At Culvert Nine, where it all started, the wall is warm again. Wax is running out of the bricks."
],
[
"bran",
"This is where my knee went. I'm not doing that twice."
],
{
"music": "boss"
},
{
"battle": {
"id": "c83b2",
"name": "Tallow, Again",
"area": "sewer",
"tier": 45,
"mission": "boss",
"waves": [
[
[
"slime",
18
],
[
"bat",
10
]
]
],
"ally": "bran",
"boss": "a14_tallow",
"tip": "Boss! Culvert Nine never really closed. The wax monster is back. Bran is here. You're not alone this time."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"When the wax monster falls, Bran sits down heavily on a pipe. His knee clicks. He doesn't mention it."
],
[
"nar",
"{N} holds up his hand to look at it. And there are two motes. Side by side. He didn't ask for the second one. It just came out."
],
[
"bran",
"Two. Took you five weeks last time."
],
[
"me",
"It grows when it's hard. Isolde's rule three."
],
[
"bran",
"Isolde's rules are nonsense. That one's true, though."
],
{
"gain": {
"gold": 2700,
"xp": 8500
}
},
[
"log",
"Bran kicked my door in. Sewer job, forty a night. First slime took eleven shots. Same stone face. Sorry, stone face."
],
[
"log",
"Culvert Nine again. Wax monster again. Bran's knee clicked. Two motes now. It grows when it's hard."
]
]
},
{
"id": "c84",
"act": 14,
"title": "Pia's Turn",
"req": 50,
"blurb": "A seam on Coal Street. Pia says: stay at the back.",
"steps": [
{
"title": "Pia's Turn"
},
{
"bg": "city"
},
{
"music": "tense"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"The Deep is thrashing worse every day. Orrel is in it now. Cutting. Everyone can feel it, even people with no knack at all. A headache that won't go."
],
[
"nar",
"A seam opens on Coal Street. Wide. Purple. Things pour out of it."
],
[
"nar",
"{N} gets there with two motes. Pia gets there with twelve iron kids."
],
[
"pia",
"Stay at the back."
],
[
"me",
"Pia."
],
[
"pia",
"You told ME that on the barge. Stay at the back. Rule one. Come home."
],
[
"nar",
"She cups her hands. Two sparks. Then she lets them go and they don't drift. They fly. Straight, fast, sure. And the twelve iron kids do the same."
],
{
"music": "battle"
},
{
"battle": {
"id": "c84b1",
"name": "Coal Street Seam",
"area": "city",
"tier": 45,
"mission": "hold",
"waves": [
[
[
"wraith",
24
],
[
"bat",
22
]
],
[
[
"spider",
18
],
[
"mage",
12
]
],
[
[
"golem",
6
],
[
"wraith",
18
]
],
[
[
"knight",
14
],
[
"drake",
5
]
]
],
"ally": "pia",
"time": 75,
"tip": "A wide seam on Coal Street. Pia and the iron kids are leading this time. Hold the street with them!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c84b2",
"name": "The Wide Seam",
"area": "city",
"tier": 45,
"mission": "boss",
"waves": [
[
[
"wraith",
18
],
[
"bat",
12
]
]
],
"ally": "pia",
"boss": "a14_seam",
"tip": "Boss! The Deep is pushing something big through. Pia's sparks and your motes. Together."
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
"The seam closes. Pia is shaking, and grinning, and covered in soot."
],
[
"pia",
"Did I do it right?"
],
[
"me",
"Better than me."
],
[
"pia",
"Don't be stupid. You've got two. I've got two. That's even. For now."
],
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio comes running down Coal Street with a letter. It came on a fishing boat from the First Shore. Gold-edged paper. Seren's handwriting."
],
[
"a8_lio",
"'Orrel went down Shaft Forty with every gold she has left. She's opening the Deep. Not cutting it. Opening it. The Row is holding the top of the shaft. We can't hold it long. Come. Bring everyone. Bring the boy, even if he's empty. Especially if.'"
],
{
"gain": {
"gold": 2740,
"xp": 8600
}
},
[
"log",
"A wide seam on Coal Street. Pia led twelve iron kids. Her sparks fly straight now. 'You've got two. I've got two. That's even.'"
],
[
"log",
"Seren's letter: Orrel is opening the Deep. The Row is holding the top of Shaft Forty. 'Bring the boy, even if he's empty. Especially if.'"
]
]
},
{
"id": "c85",
"act": 14,
"title": "The Quarry",
"req": 50,
"blurb": "Knee-deep water and a woman with a stopwatch. New rule four.",
"steps": [
{
"title": "The Quarry"
},
{
"bg": "swamp"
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
"The flooded quarry outside the city. Where Isolde first taught him, years ago. Knee-deep water, and a woman with a stopwatch."
],
[
"isolde",
"You have two motes. You had two motes when I met you. You know what you did with two motes? You got past twenty with me. Count."
],
[
"isolde",
"Rule one, no papers. Rule two, stop when I say a number. Rule three, it grows when it's hard. Rule four, show no one."
],
[
"isolde",
"New rule four. Show everyone. I changed it. I'm allowed."
],
[
"nar",
"She makes him do the old drills. Small. Exact. A mote through a hole in a stone at fifty paces. A mote that stops in the air and waits."
],
[
"nar",
"And something new. When Teo throws a punch with his green fist, {N} puts a mote right behind it. The punch goes twice as far. When Pia lets go of a spark, his mote catches it and curves it round a rock."
],
[
"think",
"I can't hit hard. But I can help other people hit."
],
[
"isolde",
"That's not a knack. That's a captain. Your Penhallow did that. With people instead of motes."
],
[
"nar",
"At dusk, the quarry water starts to bubble. The bottom of the pond has heard all the noise and doesn't like it."
],
{
"music": "battle"
},
{
"battle": {
"id": "c85b1",
"name": "Knee-Deep",
"area": "swamp",
"tier": 45,
"mission": "survive",
"waves": [
[
[
"slime",
30
],
[
"spider",
18
]
],
[
[
"wolf",
16
],
[
"bat",
20
]
],
[
[
"golem",
6
],
[
"slime",
20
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
"time": 75,
"tip": "Everything in the quarry woke up. Stay alive and keep helping the others hit!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c85b2",
"name": "The Quarry Stone",
"area": "swamp",
"tier": 46,
"mission": "boss",
"waves": [
[
[
"slime",
18
],
[
"spider",
10
]
]
],
"ally": "isolde",
"boss": "a14_quarry",
"tip": "Boss! The bottom of the pond stood up. Isolde is counting. Get her past twenty."
}
},
{
"music": "story"
},
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"Thirty-one. Thirty-one casts. You had two motes and you got thirty-one."
],
[
"nar",
"He has three now. He doesn't say so. Isolde counts them anyway."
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
"That night, Mom and Dad are at the kitchen table with the tin box between them."
],
[
"a8_aran",
"I'm going back with him. I know the shaft. Every step."
],
[
"maren",
"I know you are. I packed your socks two days ago."
],
[
"maren",
"You come back this time. No tied oars. If you're late, I'll row out myself. I do laundry. I'm very strong."
],
{
"gain": {
"gold": 2780,
"xp": 8700
}
},
[
"log",
"The quarry, with Isolde. New rule four: show everyone. I can't hit hard, but I can help other people hit. 'That's a captain.'"
],
[
"log",
"Thirty-one casts with two motes. Three now. Dad is coming back to Calder with me. Mom packed his socks."
]
]
},
{
"id": "c86",
"act": 14,
"title": "Small Ones, Often",
"req": 50,
"blurb": "A wave as tall as the Hall, from a hundred miles away. Mom has something to give you.",
"steps": [
{
"title": "Small Ones, Often"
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
"The night before they sail, the Deep hits the Saltgate. Not a storm. A fist. A single wave from a hundred miles away, as tall as the Hall."
],
[
"corin",
"That's Orrel. Opening it. Everything it has is coming out at once."
],
[
"nar",
"Every seam in the city splits open at the same time. Coal Street. The market. The Hall floor. Culvert Nine."
],
[
"corin",
"Breakwater Company to the wall. Iron to the seams. Everyone else, everyone, to wherever they're needed. That's an order. My first one."
],
{
"music": "battle"
},
{
"battle": {
"id": "c86b1",
"name": "Every Seam at Once",
"area": "wall",
"tier": 46,
"mission": "survive",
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
"knight",
16
]
],
[
[
"drake",
6
],
[
"wraith",
20
]
],
[
[
"ogre",
6
],
[
"mage",
12
]
]
],
"ally": "corin",
"time": 90,
"tip": "Every seam in the city just opened. Hold the wall while the whole city fights!"
}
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
"The wave is coming. Too big. The wall can't hold it. Not on its own."
],
[
"nar",
"Mom is on the wall. Of course she is. She takes {N}'s hand. Three motes, and they're tired."
],
[
"maren",
"Small ones, love. Often. That's what I told you before the Undertow. Do you remember?"
],
[
"nar",
"She holds out her own hand. A little lamp spark comes out. The kind she used to make for him when he was small. She puts it into his palm."
],
[
"nar",
"It doesn't go out. It stays. It joins the three. Four."
],
[
"nar",
"Then Pia does it. Five. Then Dad. Six. Then Bran, grumbling. Then Mosse. Then the iron kids, one at a time."
],
[
"think",
"Given. Not taken."
],
[
"nar",
"It's not a lot. It's not all of his light back. But it's enough to stand on the wall and face a wave."
],
{
"music": "boss"
},
{
"battle": {
"id": "c86b2",
"name": "The Deep's Fist",
"area": "wall",
"tier": 46,
"mission": "boss",
"waves": [
[
[
"wraith",
18
],
[
"bat",
12
]
]
],
"ally": "maren",
"boss": "a14_fist",
"tip": "Boss! A wave with a body, from a hundred miles away. You're holding sparks your family gave you. Don't waste them."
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
"The wave breaks on the wall. The wall holds. The Saltmere lights in the stone shine so bright the whole sea looks gold for a minute."
],
[
"maren",
"There. Small ones."
],
{
"gain": {
"gold": 2820,
"xp": 8800
}
},
[
"log",
"The Deep hit the wall from a hundred miles away. Every seam opened at once. Corin gave his first order."
],
[
"log",
"Mom put a little lamp spark in my hand. Then Pia. Then Dad. Then everyone. Given, not taken. Enough to stand on the wall."
]
]
},
{
"id": "c87",
"act": 14,
"title": "Black Ship",
"req": 50,
"blurb": "A ship with no lights, waiting over the Deep. She left something for you.",
"steps": [
{
"title": "Black Ship"
},
{
"bg": "docks"
},
{
"music": "tense"
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"Rhee's ship, the Steady, leads. Twenty-six ships of the old fleet sail behind it, iron crews, sailing home. And the Breakwater Company. And Dad. And Pia, because rule one says she comes home, and nobody said she had to stay home first."
],
[
"nar",
"Halfway across, in the flat water over the Deep, a black ship is waiting. No lights. No crew on deck. Just one figure at the bow."
],
[
"a8_rhee",
"That's hers. She's left something for you."
],
[
"nar",
"The figure jumps across the gap between the ships. It lands on the Steady's deck. It looks like {N}. Exactly like him. Made of the light she took."
],
[
"nar",
"It raises its hand. Hornets. Lances. The crown. The trails. Everything he had, pointed at him."
],
[
"think",
"That's me. All of me. Without anyone to tell it to stop."
],
{
"music": "battle"
},
{
"battle": {
"id": "c87b1",
"name": "The Black Ship",
"area": "docks",
"tier": 46,
"mission": "clear",
"waves": [
[
[
"wraith",
26
],
[
"mage",
14
]
],
[
[
"knight",
16
],
[
"wraith",
18
]
],
[
[
"golem",
7
],
[
"mage",
12
]
]
],
"ally": "a8_aran",
"tip": "The black ship's crew are made of stolen light. Clear the deck!"
}
},
{
"music": "boss"
},
{
"battle": {
"id": "c87b2",
"name": "What She Took",
"area": "docks",
"tier": 47,
"mission": "duel",
"boss": "a14_took",
"tip": "Boss! Your own light, used against you. It knows every move. It doesn't know about the sparks people gave you."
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
"When it breaks, the light doesn't vanish. It hangs over the deck. Then some of it comes back to him. Not all. The bits that remember being his."
],
[
"nar",
"The rest drifts down into the sea. Down to the Deep. Home."
],
[
"think",
"Half. Maybe. Half and the sparks they gave me. It's a lot more than one mote."
],
[
"a8_aran",
"Calder. Look."
],
[
"nar",
"Dawn. The First Shore comes up out of the sea. But the cliffs are dark. Every chain in Calder is pulled tight, straight down, like the whole sea is hanging off them."
],
[
"nar",
"And at the bottom of the cliff, on Iron Row, forty thousand little lamps are still lit. Still holding."
],
{
"gain": {
"gold": 2860,
"xp": 8900
}
},
[
"log",
"The black ship. She left my own light on it, in my shape. It knew every move. It didn't know about the sparks people gave me."
],
[
"log",
"Half came back. The rest went home to the Deep. Calder is dark. Every chain is pulled tight. Iron Row's forty thousand lamps are still lit."
]
]
}
],
"jobs": [
{
"id": "j_a13_sewer",
"tip": "Forty a night. Like the old days. Bran insists.",
"name": "Forty a Night (Old Times)",
"giver": "bran",
"req": 50,
"area": "sewer",
"tier": 44,
"mission": "clear",
"time": 0,
"waves": [
[
[
"slime",
30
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
"slime",
18
]
],
[
[
"wraith",
14
],
[
"golem",
4
]
]
],
"boss": null,
"reward": {
"gold": 1400,
"xp": 4200
},
"intro": [
[
"bran",
"Forty a night. I keep seventy. Don't argue. It's tradition now."
]
]
}
],
"pits": []
});})();
