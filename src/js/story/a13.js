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
"bg": "city"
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
"The night after the truce, the whole Saltgate is out in the streets. Nobody planned a party. It just happened, the way rain happens. Fire pits on every corner. Fiddles. Fleet sailors and fishermen arm in arm, singing two different songs at once and not caring."
],
[
"nar",
"{N} walks home through it. People keep stopping him. To shake his hand. To give him a drink he doesn't drink. To tell him about Penhallow, a story each, things he never knew. Penhallow paid for a widow's roof. Penhallow taught a kid to swim off the harbour steps. Penhallow once sat with a dying dog all night because its owner was at sea."
],
[
"hanne",
"I'm writing them down. All of them. Somebody should. He'd hate it. That's why."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"At the corner of Canal Street, Teo stops him with a hand on his chest. Teo never stops anyone."
],
[
"teo",
"Walk you."
],
[
"me",
"It's two streets, Teo."
],
[
"teo",
"Walk you."
],
[
"nar",
"{N} lets him. They walk the two streets in silence. At the gate, Teo looks into the dark yard for a long time, frowning. Then he goes, slowly, looking back twice."
],
[
"think",
"Teo felt something. Teo always feels something first."
],
{
"bg": "room"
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
"nar",
"She pats the step next to her. He doesn't sit. She doesn't seem to mind. Up close, she looks very old, and very tired, and very clean. Her coat is plain. Her shoes are plain. The little gold weight at her neck catches the light from the kitchen window."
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
{
"choice": [
{
"t": "\"There's a gold weight on Scale Seven. With an O.\"",
"note": "You asked Orrel about the gold weight with an O on the shelf of Scale Seven. For one second, her face changed.",
"steps": [
[
"me",
"On Scale Seven. On the shelf. A gold weight with a card. 'O.' Was it yours? What couldn't you live without?"
],
[
"nar",
"For one second, less, something moves in her face. Like a crack in ice. Then it's gone."
],
[
"a9_orrel",
"...You notice things, Mr Vey. That's dangerous in a boy. It was a long time ago. It doesn't matter."
],
[
"think",
"It matters. It's the only thing she's ever answered with 'it doesn't matter.'"
]
],
"set": {
"a14_asked_o": 1
}
},
{
"t": "Shout for Dad.",
"note": "You shouted for Dad. He came out with a lamp. Orrel didn't even look at him.",
"steps": [
[
"me",
"DAD!"
],
[
"nar",
"The kitchen door bangs open. Dad, in his socks, with a lamp in one hand and the bread knife in the other. He stops dead on the step."
],
[
"a9_orrel",
"Aran Vey. Iron. Ninth Chain. You sang. Very badly. I could hear you from the top floor on still nights. Go back inside, please. This isn't for you."
],
[
"nar",
"Dad doesn't go back inside. He stands on the step with the lamp held up, shaking, and stays. It doesn't help. It's the bravest thing {N} has ever seen."
]
],
"set": {
"a14_dad_step": 1
}
},
{
"t": "\"Why me? Really?\"",
"note": "You asked Orrel why you, really. She said: because the Deep laughs when you're near it.",
"steps": [
[
"me",
"Why me? Really. There are stronger people than me. Seren. Isolde."
],
[
"a9_orrel",
"Because when you put your hand on the glass in Shaft Forty, the Deep laughed. I heard it, all the way up the pipes. It hasn't laughed in a hundred years. It hasn't laughed for me in forty."
],
[
"a9_orrel",
"It loves you, Mr Vey. It's never loved me. I'd like to know what that's like. Even second hand."
]
],
"set": {
"a14_laughed": 1
}
}
]
},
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
{
"music": "story"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"She doesn't ask what happened. She can see. She sits down on the cold step next to him in her nightdress and puts her shawl round both of them."
],
{
"choice": [
{
"t": "\"I'm fine, Mom.\"",
"note": "You told Mom you were fine. She didn't believe you, and said so.",
"steps": [
[
"me",
"I'm fine, Mom."
],
[
"maren",
"You said that when you were nine with a broken arm. You said it when they wrote E-minus. You say it every time you're not."
],
[
"maren",
"You don't have to be fine. Not with me. I'm your mother. I've seen you sick in a bucket."
]
]
},
{
"t": "\"I'm scared.\"",
"note": "You told Mom you were scared. She said: good, that means you still know what you've got to lose.",
"steps": [
[
"me",
"I'm scared. I'm so scared, Mom. I'm nothing again. I'm E-minus again."
],
[
"maren",
"You were never E-minus. That was a man with a brass plate. You're my son. You were my son when you had one mote. You're my son now."
],
[
"maren",
"Scared's good. Scared means you still know what you've got to lose. People who aren't scared have stopped counting."
]
],
"add": {
"a8_family": 1
}
},
{
"t": "Say nothing. Lean on her.",
"note": "You didn't say anything. You leaned on Mom until the sun came up.",
"steps": [
[
"nar",
"{N} doesn't say anything. He leans his head on her shoulder, the way he did when he was small. Mom doesn't say anything either. She just holds on."
],
[
"nar",
"Upstairs, a window opens. Pia. Then Dad, behind her. Nobody calls down. They just watch, all four of them awake in the grey light, like a family keeping watch over something sick."
]
],
"add": {
"a8_family": 1
}
}
]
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
"nar",
"People come to the door. He hears them on the stairs. Mom lets them up one at a time and they leave things outside his room and go away."
],
[
"nar",
"Teo leaves a loaf of bread and Marrow's counting book, open at a page that just says: 1. Hanne leaves a page from her notebook: 'Two years ago: one mote. Two years ago + 3 days: you were already better. I checked.' Isolde leaves a stopwatch. No note. Pia slides drawings under the door. Lots of them. {N} with one mote, very big, knocking over a whole fleet."
],
[
"nar",
"He doesn't open the door. He lies on his bed and holds up his hand and watches the one mote go across the room at walking pace, and sting the wardrobe, and go out. Over and over. All day."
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
"It all looks smaller than he remembered. The pipes. The tunnels. The puddle by the third junction that he used to step over very carefully, because he thought slimes lived in it. They didn't. Nothing lives in it. It's just a puddle."
],
[
"think",
"I was so scared down here. Every night. Forty a night, and I was scared every single one."
],
[
"think",
"I'm scared now. It's the same feeling. I know this feeling. I've done this before."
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
"choice": [
{
"t": "Try the old Undertow anyway.",
"note": "In the sewer you tried the old Undertow on one mote. It fizzled. Bran laughed. So did you, eventually.",
"steps": [
[
"nar",
"{N} plants his feet. Pushes everything he has into one point in the air, the way he did the very first time, right here. Undertow."
],
[
"nar",
"A tiny glow appears. It pulls a single drip of water sideways. Then it pops, with a noise like someone closing a very small book."
],
[
"bran",
"...Magnificent. Terrifying. I'll be telling everyone."
],
[
"nar",
"{N} starts to laugh. He can't stop. It's the first time he's laughed in three days. Bran pretends not to notice."
]
],
"set": {
"a14_fizzle": 1
}
},
{
"t": "Count. Do it in ten.",
"note": "In the sewer you just counted. Eleven. Ten. Nine. Bran counted with you.",
"steps": [
[
"me",
"Ten. Okay. Ten."
],
[
"nar",
"The next slime takes ten. The one after takes nine. Bran counts out loud with him, leaning on the wall, the way he did on the very first night, years ago, when {N} was fourteen and terrified and Bran was a stranger who took seventy percent."
]
]
}
]
},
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
{
"music": "story"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"On the way out, Bran stops at the bottom of the culvert ladder. He takes a battered tin out of his coat. An old toffee tin. He holds it out."
],
[
"bran",
"Here. Your thirty percent's been going in there. And my seventy percent. All of it. Since the first night. I never spent a copper of it."
],
[
"me",
"...What?"
],
[
"bran",
"Seventy-thirty. You thought I was robbing you. I was. For you. A boy with one mote and a laundry, and no dad, going down sewers for forty a night? I thought: he'll need it, one day. When it all goes wrong."
],
[
"bran",
"It's gone wrong. So. There's your tin. Don't cry on me. I just had this coat cleaned."
],
{
"choice": [
{
"t": "Hug him.",
"note": "You hugged Bran. He said he hated it. He didn't let go first.",
"steps": [
[
"nar",
"{N} hugs him. Bran goes completely stiff, like a plank."
],
[
"bran",
"I said don't. I HATE this. This is the worst thing that's happened to me all year."
],
[
"nar",
"He doesn't let go first, though. {N} notices that."
]
],
"set": {
"a14_bran_hug": 1
}
},
{
"t": "\"Keep it. You earned it.\"",
"note": "You told Bran to keep the tin. He put it in the Giving Table jar instead, all of it.",
"steps": [
[
"me",
"Keep it. You earned it. Every night. You were there every night."
],
[
"bran",
"...You're an idiot. Fine. I'll give it to the old man with the pen. The Table. For the wall. Happy?"
],
[
"nar",
"He does, the next morning. All of it. Quill has to write a new page just for the number."
]
],
"set": {
"a14_bran_table": 1
}
}
]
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
"bg": "room"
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
"Every morning that week, Pia trains in the yard with twelve iron kids. {N} watches from the kitchen window. They're good. They're very good. They hold sparks still, and make them fly, and make them stop, and none of them has ever been told how much they weigh."
],
[
"nar",
"Ada can curve hers round the washing post. Bo can split one in two. Pia can do both, and also she's in charge, and also she's louder than everyone."
],
{
"choice": [
{
"t": "Go out and train with them.",
"note": "You went out and trained with Pia's iron kids. They were better than you. You didn't mind.",
"steps": [
[
"nar",
"{N} goes out into the yard with his two motes. The kids stop. They look at him. They've all heard. The singer's boy. The one who broke the Ninth Scale. Two motes."
],
[
"pia",
"...You can join if you do what I say."
],
[
"me",
"Deal."
],
[
"nar",
"He does what she says. All morning. Bo shows him how to split a mote. He can't. Ada shows him how to curve one. He nearly can. By lunch, they've stopped looking at him like he's broken. He's just slow. Slow is fine. Everyone starts slow."
]
],
"set": {
"a14_trained_kids": 1
}
},
{
"t": "Watch. Just watch.",
"note": "You watched Pia's iron kids train from the window all week. You learned more than you expected.",
"steps": [
[
"nar",
"{N} doesn't go out. He watches. All week. And somewhere around Thursday, he notices something."
],
[
"think",
"They don't try to make big sparks. They make small ones, and make them go exactly where they want. Every time."
],
[
"think",
"That's what I did, at the start. Before I got big. I forgot. I got big and I forgot."
]
],
"set": {
"a14_watched_kids": 1
}
}
]
},
{
"bg": "city"
},
{
"music": "tense"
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
[
"nar",
"The things coming out of the seam are wrong. Not slimes. Not wraiths. Grey shapes with no faces, that drain the colour out of whatever they touch. The cobbles go grey. A shop sign goes grey. A cat goes grey and runs, yowling."
],
[
"pia",
"They're like the stuff in the Deep where the pipes were. Dad told me. The bruise bits. ...Okay. Okay. Small ones. Often."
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
"R": "pia"
},
[
"nar",
"Then she does something she hasn't done since she was little. She leans on him. Just for a second. Soot and grin and shaking."
],
[
"pia",
"I was so scared. The whole time. Is it always like that?"
],
[
"me",
"Every time."
],
[
"pia",
"...Good. I thought it was just me."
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
[
"nar",
"Lio turns the page over. On the back, in smaller writing, pressed hard, like Seren wrote it fast before she could stop herself:"
],
[
"a8_lio",
"'P.S. I cut my hair. It got in the way. Sabe says it looks like a hedge. Tell him I'm heavier.'"
],
[
"nar",
"{N} reads it three times. He doesn't know why it's the P.S. that makes his throat go tight. It just is."
],
{
"gain": {
"gold": 2740,
"xp": 8600
}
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
"That night, the family meeting is at the kitchen table. Mom. Dad. Pia. {N}. Lio, because he brought the letter. Teo, because he followed Lio."
],
[
"maren",
"She says 'bring the boy, even if he's empty.' Especially if. What does that mean?"
],
[
"a8_lio",
"...I think she means the Deep. It knows him. It doesn't care how many motes he's got. It cares that it's him."
],
[
"maren",
"And if I say no?"
],
[
"nar",
"Everyone looks at Mom. Nobody has ever heard her say no to something like this. She never has. She's packed every bag."
],
{
"choice": [
{
"t": "\"Then I'll stay.\"",
"note": "You told Mom if she said no, you'd stay. She looked at you for a long time. Then she said yes.",
"steps": [
[
"me",
"Then I'll stay. If you say no. I mean it."
],
[
"nar",
"Mom looks at him for a very long time. He means it. She can see he means it."
],
[
"maren",
"...That's the first time anyone in this family has ever asked me. Your father didn't. You didn't, the last ten times."
],
[
"maren",
"Yes. Go. Because you asked."
]
],
"set": {
"a14_asked_mom": 1
}
},
{
"t": "\"Then come with me.\"",
"note": "You asked Mom to come too. She said someone has to hold this end. Like Sabe.",
"steps": [
[
"me",
"Then come. All of you. Come with me."
],
[
"maren",
"And who holds this end? The laundry. The wall. The Table. Somebody always has to hold this end, love. Every chain has two."
],
[
"maren",
"Go. I'll be here. That's my job. It always was."
]
],
"set": {
"a14_mom_end": 1
}
}
]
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
"nar",
"The same rocks. The same cold water. The same broken cart on its side by the far wall that he used to hide behind when Isolde wasn't looking. Someone has painted on it since. In white letters: FRAUD COMPANY WAS HERE. Underneath, smaller, in Marrow's handwriting: 'and counted.'"
],
[
"nar",
"Isolde sees him looking at it. She doesn't say anything. She just clicks the stopwatch."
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
"isolde",
"Penhallow could never lift a sword properly. Did you know that? Rank D. Keel. He just made everyone around him harder to knock down. For thirty years."
],
[
"isolde",
"You've got three motes and a lot of friends. That's more than he ever had. Use them."
],
{
"choice": [
{
"t": "Practise with Teo until dark.",
"note": "You practised boosting Teo's punches at the quarry until dark. He broke a boulder. He was very pleased.",
"steps": [
[
"nar",
"Teo and {N} practise until dark. Punch. Mote. Punch. Mote. By sunset, Teo hits a boulder the size of a cart and it splits in two with a crack that echoes off the quarry walls."
],
[
"teo",
"...Again."
]
],
"set": {
"a14_teo_boost": 1
}
},
{
"t": "Ask Isolde to count your old record.",
"note": "You asked Isolde what your old record was. She said a number. You said: let's beat it with three motes.",
"steps": [
[
"me",
"What was my record? Before. The most casts."
],
[
"isolde",
"Four thousand, one hundred and six. In the Tally. You were showing off."
],
[
"me",
"Count me again. Three motes. Let's see how far I get."
],
[
"isolde",
"...You won't get anywhere near it."
],
[
"me",
"I know. Count anyway."
]
],
"set": {
"a14_count_again": 1
}
}
]
},
[
"nar",
"All afternoon, Pia and the iron kids practise with him. Pia lets go of a spark. {N} catches it with a mote and bends it round a rock. Bo splits one. {N} catches both halves. They get faster. They start to laugh. They start to show off."
],
[
"think",
"I'm not the big light anymore. I'm the one who helps the other lights go where they want to go."
],
[
"think",
"That's not smaller. It's just different. Penhallow knew. He knew the whole time."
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
{
"L": "me",
"R": "a8_aran"
},
[
"nar",
"{N} is on the stairs, listening. He's always on the stairs. So is Pia, one step above him. They don't look at each other."
],
[
"a8_aran",
"Do you want me to go? Really? I can stay. I'd like to stay. I've spent fourteen years going."
],
[
"maren",
"I want you to go and come back. That's not the same as wanting you to go. I'm allowed to want both. You taught me that. On the dock."
],
[
"nar",
"Dad takes her hand across the table. Neither of them says anything else. On the stairs, Pia puts her chin on her knees, and {N} pretends he isn't crying, and she pretends she doesn't notice."
],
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
"bg": "hall"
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
"The evening before they sail, Corin stands on the Hall steps in Penhallow's coat. It's too big in the shoulders. He's had the sleeves taken up. He looks at the crowd. He looks at his notes. He puts the notes in his pocket."
],
[
"corin",
"I'm not good at speeches. Penhallow wasn't either. He just said the numbers. So here's a number."
],
[
"corin",
"Tomorrow, half of the Breakwater Company sails for the First Shore. The other half stays here. With you. That's the number. Half and half. Two ends."
],
[
"corin",
"I'm staying. My hands are done for lighting walls. They're not done for holding things. Whoever stays, stand with me."
],
[
"nar",
"Nobody moves for a second. Then Grell steps up next to him. Then Odile. Then Daws, with his nets. Then a lot of people. Then everyone who isn't sailing."
],
{
"bg": "siegewall"
},
{
"music": "tense"
},
{
"bg": "siegewall"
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
"area": "siegewall",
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
"lampless",
14
]
],
[
[
"taker",
7
],
[
"siegemarine",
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
"lampless",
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
"nar",
"Then Dad. A lamp-man's spark, yellow and steady and smelling, somehow, of oil. Six."
],
[
"nar",
"Then Bran, grumbling, 'Seventy-thirty, I want it back with interest.' A rough little red spark like a coal. Seven."
],
[
"nar",
"Then Mosse, who doesn't even touch {N}'s hand, just looks at it, the way he lights lamps. Eight."
],
[
"nar",
"Then Quill, of all people, in his good coat, out of breath from running up the wall stairs. A pale, careful, ink-blue spark. Nine."
],
[
"quill",
"...For the record. Thank you. I'm saying it first this time."
],
[
"think",
"Given. Not taken."
],
[
"nar",
"It's not a lot. It's not all of his light back. But it's enough to stand on the wall and face a wave."
],
[
"nar",
"And it's not the same as before. Before, his light was his. Sharp. Fast. Alone. This is different. Warm. Mixed up. A bit of Mom's kitchen. A bit of Pia's soot. A bit of Dad's lamp oil. A bit of Bran grumbling."
],
[
"think",
"I can feel them in it. All of them. Like being in a crowded room where everyone likes you."
],
[
"think",
"I'm not lighter. I'm heavier. In the good way. Like a bag full of things people gave you."
],
{
"music": "boss"
},
{
"battle": {
"id": "c86b2",
"name": "The Deep's Fist",
"area": "siegewall",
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
{
"music": "story"
},
{
"L": "me",
"R": "maren"
},
[
"nar",
"Afterwards, on the wet wall, in the gold light, Mom looks at her own hand. Empty. She gave him her spark. It doesn't come back, she knows that. She did it anyway."
],
{
"choice": [
{
"t": "Give it back to her.",
"note": "You tried to give Mom her spark back. She closed your hand around it.",
"steps": [
[
"me",
"Here. It's yours. Take it back."
],
[
"nar",
"Mom closes his fingers over it with both hands, the way you close a child's hand round a coin for the shop."
],
[
"maren",
"It's not a loan. It's a present. You don't give presents back. Didn't I teach you anything?"
]
],
"set": {
"a14_mom_present": 1
}
},
{
"t": "\"Thank you.\"",
"note": "You thanked Mom. She said that's the right answer to a present.",
"steps": [
[
"me",
"Thank you."
],
[
"maren",
"There. That's the right answer. That's the only answer. Your Quill's figured it out. Took him long enough."
]
],
"set": {
"a14_mom_thanks": 1
}
}
]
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
"bg": "ironship"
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
"On the second morning, a lid on one of the barrels of salt fish lifts up by itself. Pia climbs out. She smells terrible. She looks extremely pleased."
],
[
"pia",
"Rule one. I come home. Nobody said I had to STAY home first. I checked. I asked Hanne to check. She said it was a loophole."
],
{
"L": "me",
"R": "a8_aran"
},
[
"a8_aran",
"...Your mother is going to kill me."
],
[
"pia",
"No. I left her a note. It says it's my idea and not yours. And it says I love her. And it says sorry about the fish."
],
{
"choice": [
{
"t": "\"Fine. Stay by me. Always.\"",
"note": "You let Pia stay, as long as she stays by you. She agreed. Mostly.",
"steps": [
[
"me",
"Fine. But you stay by me. Always. Every fight. Every step."
],
[
"pia",
"Obviously. That was always the plan. Where else would I be?"
]
],
"set": {
"a14_pia_stay": 1
}
},
{
"t": "\"You're Dad's job now.\"",
"note": "You made Pia Dad's job. Dad took it very seriously.",
"steps": [
[
"me",
"You're Dad's job now. Every step. Dad, she doesn't leave your sight."
],
[
"a8_aran",
"...I missed fourteen years of her. I'm not missing another day. She won't get out of my sight even if she tries."
],
[
"pia",
"I'll try."
],
[
"a8_aran",
"I know. I'm counting on it."
]
],
"set": {
"a14_pia_dad": 1
}
}
]
},
{
"L": "me",
"R": "a8_rhee"
},
[
"nar",
"That night, on the Steady's deck, the iron crews sing. Not the slow song. A new one. Somebody made it up in the siege. It's about a boy with one mote and a girl with two sparks, and it doesn't rhyme, and it's terrible, and everyone knows all the words already."
],
[
"a8_rhee",
"They're singing about you. In Calder, songs are only about gold. Gold heroes. Gold battles. I've never heard iron sing about anyone."
],
[
"me",
"It's not about me. It's about Pia. Listen. She's got the good verse."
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
[
"think",
"That's what I'd be. If I'd said yes on the step. If I'd gone with her."
],
[
"think",
"Strong. Alone. Nobody's sparks in it but mine."
],
{
"music": "battle"
},
{
"battle": {
"id": "c87b1",
"name": "The Black Ship",
"area": "blackship",
"tier": 46,
"mission": "clear",
"waves": [
[
[
"wraith",
26
],
[
"lampless",
14
]
],
[
[
"chainbound",
16
],
[
"wraith",
18
]
],
[
[
"taker",
7
],
[
"lampless",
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
"area": "blackship",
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
"nar",
"{N} kneels on the deck with his hand open. The light that came back sits in his palm. His own light, sharp and white. And around it, like moths round a lamp, the sparks his family gave him. Mom's. Pia's. Dad's. Bran's. Quill's."
],
[
"nar",
"They don't mix. They don't need to. They just sit there together, side by side, the way people do at a kitchen table."
],
[
"think",
"She took me. She couldn't take them. Because they weren't mine. They were given."
],
[
"think",
"You can't Weigh a present. There's nothing on the scale to say whose it is."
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
[
"nar",
"Then, from the very top of Shaft Forty, a single lamp flashes. Long. Short. Short. Long. Somebody on the cliff, signalling out to sea, over and over, in the boat code."
],
[
"pia",
"...That's my code. That's the code I used. It says... 'HEAVIER.'"
],
[
"think",
"Seren."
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
