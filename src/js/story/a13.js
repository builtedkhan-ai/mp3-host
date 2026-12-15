/* MEASURED - part a13: One Mote, chapters 82-87. Generated from a python script (see notes/story-bible-act7.md). */
(function(){var A=window.ASC=window.ASC||{};A.parts=A.parts||[];A.parts.push({
"id": "a13",
"cast": {},
"bosses": {
"a14_orrel": {
"lives": true,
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
"lives": true,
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
"Wex is giving away chestnuts. Giving. For free. He says it's a one-night offer and anyone who tells anyone will be charged double tomorrow. Oska and three iron sailors are teaching Mrs Doyle the Ninth Chain song. She's teaching them a rude one about the Council. Grell is dancing with Mrs Abbot, very slowly, because of her hip."
],
[
"nar",
"Calloway walks past with Quill. She's carrying her shoes. He's carrying her cardigan. Neither of them seems to notice."
],
[
"calloway",
"Mr Vey. I'd like it noted that I've had two glasses of something Wex sold me, and I'm going to say something nice to you, and you're never to bring it up."
],
[
"me",
"Go on."
],
[
"calloway",
"You were a boy with a bad stamp on his papers when I met you. You came into my office and you didn't look at the floor. Nobody who came into my office with a bad stamp ever looked anywhere except the floor. I noticed. I've been noticing ever since."
],
[
"nar",
"Then she walks off with her shoes in her hand before he can answer. Quill looks back over his shoulder, and nods, and follows her."
],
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
"Teo's face is doing the thing it did in the shaft, before the grey things came up the stairs. Listening to something nobody else can hear."
],
[
"nar",
"{N} lets him. They walk the two streets in silence. At the gate, Teo looks into the dark yard for a long time, frowning. Then he goes, slowly, looking back twice."
],
[
"teo",
"Something's in your yard. Not a person. Not a not-person. Something heavy."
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
"me",
"Why me? You've got Seren. You've got a whole Weighing House."
],
[
"a9_orrel",
"Seren said no to me. You were there. And the Weighing House is full of people who weigh things. Nobody there has ever been nothing and then something. You have. The Deep likes that. It's how the Deep works. Light goes down to nothing and comes back up as something. Over and over. You're the only person I've met who's done it while still alive."
],
[
"nar",
"She looks round the yard. At the washing line. The tub. Gran's lamp in the kitchen window."
],
[
"a9_orrel",
"I grew up in a yard like this. Tin. My mother did the gold houses' laundry. I used to fold the sheets. Very neatly. I liked it. It was the only thing I was ever allowed to be good at."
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
"{N} tries to stand. His legs don't work properly. It's not pain. It's like waking up from a very long sleep and finding the room has moved. He gets one knee under him. Then falls back on the step. Orrel watches him try. She doesn't help. She doesn't laugh, either."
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
"nar",
"When the sun comes up properly, {N} tries. Standing in the yard. He holds out his hand at the washing post, like he did when he was sixteen. He thinks of the hornets. The lance. The crown. All of it."
],
[
"nar",
"One mote. Walking pace. It floats across the yard, slow as a soap bubble, and touches the washing post, and stings it. Then it's gone."
],
[
"nar",
"Behind him, the kitchen door opens. Dad. Then Pia, in her blanket. They watch him try again. One mote. Again. One mote."
],
[
"pia",
"...Is it gone? All of it?"
],
[
"me",
"Nearly."
],
[
"nar",
"Pia comes down the step. She doesn't say anything. She holds out her hand, and lets one spark go. It floats across the yard, slow, matching his. The two tiny lights meet at the washing post and hang there together for a second. Then they both go out."
],
[
"pia",
"There. Now there's two of us at walking pace. You're not on your own."
],
[
"a8_aran",
"Come and have breakfast, son. Whatever she took, she didn't take breakfast."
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
"Breakfast is porridge. Dad makes it. He makes it the Row way, with salt instead of sugar, and Pia makes a face, and he adds sugar on top of the salt, and it's the worst porridge anyone has ever eaten. They all eat it. Nobody says why."
],
[
"nar",
"Halfway through, Dad reaches over and puts his hand flat on the table next to {N}'s. Not holding it. Just next to it. A lamp-man's hand, scarred from the chain."
],
[
"a8_aran",
"Fourteen years on the cliff, I had nothing. Not a spark. Iron. And I lit four hundred lamps a night. You don't need much light to light a lamp, son. You just need to know where the wick is."
],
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
"Hanne slides notes under the door. One every hour. Little facts. 'Bran's knee is better.' 'Oska went home on the Steady. He waved at your window.' 'Seren cut her hair, Lio says.' 'Number of motes the average person has: zero. You have one. You're above average. I checked.'"
],
[
"nar",
"Isolde doesn't knock. She sits outside the door on the landing with her stopwatch, and every so often, she clicks it, so he knows she's there. Pia reads out loud on the other side of the door. Old stories. The ones Mom used to read them. She does the voices badly on purpose."
],
[
"nar",
"On the third night, Dad sits on the landing too. He doesn't say anything. He just hums. The Ninth Chain song. Over and over, until {N}, lying on his bed in the dark, finds he's humming it too."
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
"bran",
"You know why I took you down here the first time? Not the money. Not just the money. Because you looked like a kid who was going to do something stupid on his own if somebody didn't give him something useful to do. Same face now. Exactly the same."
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
"He remembers his first night down here. Fourteen, in boots two sizes too big, with Bran's lamp swinging ahead of him in the dark. He'd been sick in the bucket at the top of the ladder. Bran had pretended not to see and said, 'Good. Now you've got that out of the way.'"
],
[
"nar",
"He's not sick tonight. He's not anything. He's just tired, and scared, and standing in a tunnel he knows, with a man he trusts, holding out a hand with one tiny light in it."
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
[
"nar",
"{N} does it in ten. Then nine. Then he loses count, because the slimes keep coming and Bran keeps shouting the number wrong on purpose to annoy him, and it's so familiar, so exactly like two years ago, that he laughs, out loud, in a sewer, for the first time in days."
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
"nar",
"He puts his hand on it without thinking. Warm. Like the Saltgate. A thread of gold runs through the brick, thin as hair, down toward the sea. Even here. Even in the sewer. Somebody's light, going home."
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
"nar",
"Bran says it gruffly. But he looks at the two little lights for a long time. Then he blows his nose very loudly on a rag, and says it's the sewer air, and that the sewer air has always been terrible for his nose."
],
[
"me",
"It grows when it's hard. Isolde's rule three."
],
[
"bran",
"Isolde's rules are nonsense. That one's true, though."
],
[
"nar",
"Bran rubs his knee. The bad one. The one that went at Culvert Nine two years ago, when a wax thing the size of a cart came round this exact corner and he stood in front of a boy who couldn't fight yet."
],
[
"bran",
"I never told you, did I. Why I stood there. Last time."
],
[
"me",
"No."
],
[
"bran",
"Because you looked at me. Right before. Like you were sure I'd move. Everybody always moved. I thought, not this time. ...That's all. Don't make it a big thing. It was a knee."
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
"nar",
"{N} opens the tin. It's full. Coins, mostly. Coppers and brass, tied in little paper rolls, each with a date written on it in Bran's square, careful handwriting. Every week. For two years. And at the bottom, folded small, a note. 'For when it goes wrong. It always goes wrong once. B.'"
],
{
"bg": "city"
},
{
"L": "me",
"R": "bran"
},
[
"nar",
"They walk home along the canal in the dark. Bran stops at the pie shop on the corner, the one that's been there forty years, and buys two pies with money out of the tin. He hands one to {N} without a word."
],
[
"bran",
"First thing I bought out of it. Your first wages, that pie. Fair's fair."
],
[
"nar",
"They eat on a bench by the water. Bran gets gravy on his beard and doesn't care. Across the canal, the lamps of Lantern Row are coming on, one by one."
],
[
"bran",
"Two motes. You know what you did with two motes, first time round? You saved Pip's bakery from a fire. Nobody told you that. Pip told me. Said a boy with a funny little spark put out the cinders before they reached his flour."
],
[
"me",
"I don't remember that."
],
[
"bran",
"No. You were too busy feeling small. ...Don't do that this time. It's a waste of a good two motes."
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
"At home, Mom looks at his hand. Two tiny lights, going round each other like moons. She doesn't say anything. She just nods, once, and goes back to the stove. But she hums while she stirs. She never hums."
],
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
[
"nar",
"{N} sits on the step and watches. He can't show them anything big any more. But he doesn't need to. Pia teaches them the way he taught her, at midnight, by the tub. 'Loose. Like a bird you found in the garden. Don't squeeze. Ask.'"
],
[
"nar",
"Bo is ten and iron and angry about everything. His sparks go where he throws them, hard, like rocks. Pia watches him for a whole morning. Then she sits down next to him on the edge of the tub."
],
[
"pia",
"Who taught you to throw them like that?"
],
[
"crowd",
"Nobody. On the Row, nobody teaches iron anything. You just do it hard so they can't take it."
],
[
"pia",
"Nobody's taking it here. Try asking."
],
[
"nar",
"Bo glares at her. Then he tries. His spark wobbles. Drifts. And then curls, very slowly, round the washing post, and comes back to his hand like a dog. Bo stares at it. He doesn't smile. But he doesn't throw anything for the rest of the day."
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
"At the end of the week, Pia asks {N} to show them something. Anything. He stands up in front of twelve iron kids and his sister, with one mote. He feels stupid. He lets it go anyway. Slow. Walking pace. It drifts across the yard, round the washing post, back to his hand."
],
[
"nar",
"Nobody laughs. Ada watches it the whole way, very seriously. Then she says, 'That's the slowest one I've ever seen. How do you make it go that slow? Mine always run off.' And {N} realises he's never once in his life been asked to teach someone to go slower."
],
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
"Behind her, the iron kids line up without being told. Ada. Bo. The twins from the sail loft. Twelve of them, in a row across Coal Street, hands cupped, the way Pia taught them in the yard. They're terrified. You can see it in their knees. They don't move."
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
"nar",
"The iron kids are cheering. Ada is crying and cheering at the same time. Bo isn't cheering, but he's standing next to Pia, very close, like a guard."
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
[
"nar",
"She lets go of him. Then she wipes her nose on her sleeve, exactly like Mom says not to, and goes to check on the iron kids, one by one, counting them under her breath. Twelve. Good. Twelve."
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
[
"me",
"Can we send something back? With the next boat?"
],
[
"a8_lio",
"What do you want to say?"
],
[
"nar",
"{N} thinks about it for a long time. He doesn't know what you say to someone who fought her own guard for iron and cut her hair and is standing alone at the top of a cliff above a dying ocean."
],
[
"me",
"Tell her the soup's still on. Tell her I'm coming. Tell her I've only got two, so she'll have to go easy on me."
],
[
"a8_lio",
"...She won't. Go easy. You know that."
],
[
"me",
"I know. That's why I'm telling her."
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
{
"bg": "rooftop"
},
{
"L": "me",
"R": "pia"
},
[
"nar",
"Later, Pia finds him on the laundry roof, where he used to hide when he was her age. She climbs up the drainpipe the same way he used to. He hears her coming. She's much louder about it."
],
[
"pia",
"You're going back. Over there. With two motes."
],
[
"me",
"Yes."
],
[
"pia",
"Then I'm coming."
],
[
"me",
"Mom said—"
],
[
"pia",
"I know what Mom said. I'm saying it anyway. You came to the barge. You came to the tower. Everybody always comes. That's the whole thing. That's what you taught everybody. You don't get to un-teach it now."
],
[
"nar",
"{N} doesn't answer. Below them, the city lamps are coming on. Somewhere out past the wall, Saltmere is under the water, with a yard and a tub and a scarf folded on the edge of it."
],
[
"me",
"...Ask Mom again. Properly. Not by stowing away. Ask her to her face."
],
[
"pia",
"That's much scarier."
],
[
"me",
"I know. That's how you know it counts."
],
[
"nar",
"Then the trapdoor in the roof creaks. Mom's head comes up through it. She's never been on the roof in her life. She climbs out in her slippers, very carefully, and sits down between them on the cold slates, out of breath."
],
[
"maren",
"I heard. I always hear. You two think the walls of this house are made of stone. They're made of wet paper."
],
[
"pia",
"...Mom. Can I go? Please. I'm asking. To your face."
],
[
"nar",
"Mom looks at her for a long time. Then at {N}. Then at the lamps of the city, all the way to the dark line of the sea."
],
[
"maren",
"I'll tell you in the morning."
],
[
"nar",
"In the morning, she doesn't say yes. She doesn't say no either. She just packs two bags instead of one, and leaves them both by the door, and goes back to the ironing."
],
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
"nar",
"She says it exactly the way she said it two years ago, on this same rock, to a boy with E-minus papers who wouldn't look at her. Same words. Same flat voice. But she's smiling a little at the corner of her mouth, which she never did then."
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
"nar",
"It's an accident the first time. Teo swings at a rock. {N}'s single mote is drifting past at the same moment. It touches Teo's fist. And the rock doesn't crack. It explodes, into gravel, all over Isolde."
],
[
"isolde",
"...Do that again. On purpose. Not at me."
],
[
"nar",
"They do it again. And again. A mote on Teo's fist. A mote on Pia's spark, and it goes twice as far. A mote on the edge of Isolde's own blade, and she cuts a boulder clean in half and stares at it."
],
[
"think",
"I can't hit hard. But I can help other people hit."
],
[
"isolde",
"That's not a knack. That's a captain. Your Penhallow did that. With people instead of motes."
],
{
"L": "me",
"R": "teo"
},
[
"nar",
"Teo sits down on a rock next to {N} while Isolde resets the drill. He's got moss on his knuckles from punching. He looks at his fist. Then at {N}'s little mote, still floating there."
],
[
"teo",
"Marrow used to do that. Not with light. With counting. She never hit hardest. She just made sure everybody else knew where they were. Then they all hit harder."
],
[
"me",
"I didn't know that's what she was doing."
],
[
"teo",
"Nobody did. Penhallow did. That's why he put her on the gate. ...You're doing it now. Same thing."
],
{
"L": "me",
"R": "isolde"
},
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
{
"L": "me",
"R": "isolde"
},
[
"isolde",
"Can I tell you something? I hated you. The first month. When you came to the quarry with your E-minus papers and your sad face. I hated you because you were better than me and you didn't know it."
],
[
"me",
"You never said."
],
[
"isolde",
"I don't say things. I count them. I counted how much I hated you. It went down every week. It's at zero now. It's been at zero for a year. I just thought you should have the number."
],
{
"L": "me",
"R": "pia"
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
"At the end of the afternoon, {N} sits on the broken cart where Isolde first timed him, two years ago, with his three little motes going round his hand. He thinks about the step in the yard. Orrel's face. 'You were nothing before. You'll be nothing again.'"
],
{
"choice": [
{
"t": "Let the motes go. All three. To the iron kids.",
"note": "You gave your three motes to the iron kids at the quarry. They came back. Four of them.",
"steps": [
[
"nar",
"He lifts his hand and lets all three motes go at once, toward the kids at the water's edge. They land on three small, cupped hands. Ada. Bo. A girl called Wren. The kids' own sparks flare up, brighter. Then the motes drift back to {N}, slowly, like they've been out for a walk. Four of them. Not three. Four."
],
[
"think",
"I gave them away and got more back. That's not how it worked before. Before, it only went one way."
]
],
"set": {
"a14_gave_motes": 1
}
},
{
"t": "Keep them close. Practise until dark.",
"note": "You practised with your three motes at the quarry until dark. Small. Exact. Isolde counted every one.",
"steps": [
[
"nar",
"He keeps them close. Small. Exact. Over and over, until the light goes. Isolde counts every one without being asked. By dusk, he can put a mote through the hole in the cart wheel from forty feet. She says it's the most boring thing she's ever timed. She times it twice more."
]
]
}
]
},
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
"She writes it on the rock with a lump of chalk, next to a number from two years ago that's faded almost to nothing. Then she stands back and looks at the two numbers side by side for a long time, as if they're a sum she's trying to understand."
],
[
"nar",
"He has three now. He doesn't say so. Isolde counts them anyway."
],
[
"nar",
"The iron kids crowd round him at the edge of the quarry, soaking wet, shouting about the stone. Bo wants to know how the mote made Teo's punch go through. Ada wants to know if it'll work on her. Pia tells them both to wait their turn, in exactly Mom's voice, and they do."
],
[
"isolde",
"You've got a class now. I'd like it noted that I had a class too, once. It was you. You were the worst student I ever had. Look at you."
],
{
"bg": "room"
},
{
"L": "me",
"R": "maren"
},
{
"bg": "room"
},
{
"L": "me",
"R": "hanne"
},
[
"nar",
"Hanne is waiting on the laundry step with her notebook, which is new. The old one is full. She's labelled the new one PART TWO, and then crossed it out, because she says it sounded too dramatic, and written NOTEBOOK 14 instead."
],
[
"hanne",
"I've drawn every seam that's opened this week. They're all pointing the same way. Out to sea. Toward Calder. Toward Shaft Forty. Whatever Orrel's doing, she's doing it right at the bottom."
],
[
"me",
"Are you coming?"
],
[
"hanne",
"Obviously. Someone has to bring the map. I've got the drinker map in my sock still. I haven't taken that sock off in two months. Don't tell anyone."
],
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
"{N} comes down the last stairs. He doesn't pretend he wasn't listening. He sits down at the table, at the end, in the chair Pia used to stand on to reach the jam."
],
[
"me",
"Dad. The shaft. Two thousand steps. Are you scared?"
],
[
"a8_aran",
"Every single time. I told you. That's what makes it worth doing. ...And this time I'll have you, and your sister, and a girl who counts things, and a boy who grows moss on stairs. That's much better than a lamp and a bad song."
],
[
"maren",
"Your song is very bad."
],
[
"a8_aran",
"I know, love. You've told me. For twenty years."
],
[
"nar",
"Dad takes her hand across the table. Neither of them says anything else. On the stairs, Pia puts her chin on her knees, and {N} pretends he isn't crying, and she pretends she doesn't notice."
],
[
"nar",
"{N} goes back upstairs before they see him. He lies on his bed and listens to them talk, low, for a long time. Not about the shaft. About the yard. About a lamp that needed fixing every Tuesday for a month, once, a long time ago, for no good reason. Mom laughs. She's worked it out. Twenty years later. Dad's only secret, gone."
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
"corin",
"But they're not done for holding things. Doors. Lists. People's shoulders. Penhallow said a keel holds a ship together when everything's pulling it apart. I'm not a keel. I'm just a man with shaky hands. But I'll stand in the middle. That's where he'd want me."
],
[
"nar",
"Nobody moves for a second. Then Grell steps up next to him. Then Odile. Then Daws, with his nets. Then a lot of people. Then everyone who isn't sailing."
],
[
"nar",
"Then Isolde. Then Wex, still holding a tray of chestnuts. Then Bran, with his arms folded, pretending he just happened to be passing. Then Odile, with her list. Then Mrs Fenn, with her chair. One by one, until the whole of the Hall steps are full of people who are staying, and the people who are leaving are standing in the square below, looking up at them."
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
{
"bg": "room"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Earlier that evening, they pack in the laundry. Lio has a list. Of course he does. Ropes, lamps, bread, oil, Hanne's spare pencils, Teo's spare everything. He reads it out loud and everyone shouts 'here' when their thing is in the bag."
],
[
"a8_lio",
"Marrow's book."
],
[
"teo",
"Here."
],
[
"a8_lio",
"Penhallow's hat."
],
[
"nar",
"{N} holds it up. It's still too big. He's been wearing it anyway, in the yard, when nobody's looking. Everybody's seen."
],
[
"a8_lio",
"...Gran's lamp?"
],
[
"nar",
"Mom looks at the dented brass lamp on the table for a long time. Then she picks it up and puts it in {N}'s hands."
],
[
"maren",
"It went out of Saltmere once, in a girl's hands. It can go out of the Saltgate in a boy's. Bring it back lit."
],
{
"bg": "hall"
},
{
"L": "me",
"R": "corin"
},
[
"nar",
"When the crowd goes, Corin stays on the Hall steps with {N}. He's in Penhallow's coat. It still doesn't fit. He's stopped trying to make it."
],
[
"corin",
"I always thought I'd go with you. Wherever it was. That's what I'm for. Standing next to you."
],
[
"me",
"You're for this now. The city."
],
[
"corin",
"...I know. I hate it. I'd like it noted, as Calloway says, that I hate it. Bring everyone back, Vey. And if you can't, bring yourself back and tell me why. I'll need to put it in the book."
],
[
"nar",
"They shake hands. Corin's hand is shaking. {N}'s is too, a little. Neither of them mentions it. Then Corin pulls him into a hug, rough and fast, the way soldiers do, and lets go, and walks off up the steps toward the wall without looking back."
],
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
[
"nar",
"Nobody runs. They've done this before. Iron people pick up their crowbars from beside their doors. Fishermen untie their boats. Mrs Fenn picks up her chair. The whole city moves toward the sea like a tide going the wrong way."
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
"Her voice is very calm. The wave is a hundred yards out, grey and tall as the Hall, and Mom is talking the way she talks when Pia has a nightmare. Low. Slow. Like there's all the time in the world."
],
[
"nar",
"She holds out her own hand. A little lamp spark comes out. The kind she used to make for him when he was small. She puts it into his palm."
],
[
"maren",
"Here. Mine first. It's not much. It's never been much. Small ones, often. That's how you fill anything. That's how I filled this whole house."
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
"Then Isolde, with her stopwatch in the other hand. Then Hanne, who drops her pencil to do it and says a word Mom pretends not to hear. Then Teo, whose spark is green and smells of moss. Then Wex, whose spark is a tiny tame flame that sits on {N}'s palm like a cat. Then Odile, who says she wants a receipt. Then Calloway, who says she'd like it noted. Then Grell. Then Mrs Abbot, with her stick. Then strangers. Then iron. Then everyone."
],
[
"nar",
"Every spark is different. Every one is small. Not one of them would light a lamp on its own. Together, in {N}'s hand, they make something that hums like a crowd at the Hall on a Tuesday."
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
"nar",
"Along the whole Saltgate, the Saltmere lights stand up again, like they did on day two of the siege. Mary Penn. Abel Wick. Ned Wren with his lamp pole. Hester Vey, near the third tower, with her arms folded like a laundress who's seen worse. They look down at the city, at all the people on the wall holding hands, and then, one by one, they sink back into the stone. Satisfied. Like people going back to bed after checking the door's locked."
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
"nar",
"{N} looks at his hand. Not three motes now. Not his old light, either. Something in between. When he holds it up, he can tell which bit is whose. That warm yellow flicker is Dad's. The stubborn little lamp spark is Mom's. That sharp one is Isolde's. That grumpy one that keeps going out and relighting itself is Bran's."
],
[
"nar",
"On his way down from the wall, he stops at the place where the gate used to be. It's half rebuilt. Grell's builders have left their tools in a neat pile. Above it, on a hook, Mosse has hung his new lamp, made out of old Measuring brass. It's lit. With a match."
],
[
"think",
"I've got your hat, Commander. And a lot of people's light. I'm going to try to do the maths right."
],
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
"R": "a8_aran"
},
[
"nar",
"Dad sits down on the salt barrel. He looks at his daughter, covered in salt, smelling of fish, absolutely certain she's right. He's seen that face before. On her mother, on a laundry step, telling him he was fixing the lamp wrong."
],
[
"a8_aran",
"...You know what? I'm not even angry. I'm impressed. I tied the oars in when I left. You climbed into a barrel. Our family is very bad at staying home."
],
{
"L": "me",
"R": "a8_rhee"
},
{
"L": "me",
"R": "a8_lio"
},
[
"nar",
"Lio finds Pia on the deck an hour later, sitting on a coil of rope, eating a biscuit she brought in the barrel. He sits down next to her. Not too close. He's very careful about the not too close."
],
[
"a8_lio",
"You stowed away. In a salt barrel. For a day and a half."
],
[
"pia",
"It wasn't that bad. The salt was quite comfortable. I'm going to smell of fish for a year."
],
[
"a8_lio",
"...That's the bravest stupid thing I've ever heard. And I watched Rhee swim."
],
[
"nar",
"Pia goes pink. Lio goes pink. {N}, on the other side of the deck, decides very firmly to look at the sea."
],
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
"And it is. Pia's in the middle of a ring of iron sailors, teaching them a new verse she's made up. It's about a girl in a salt barrel. It doesn't rhyme. It's very rude about Lio. The sailors love it. They sing it six times."
],
{
"L": "me",
"R": "a8_rhee"
},
[
"a8_rhee",
"Mira asked me to give you this. She said it's for luck."
],
[
"nar",
"He holds out a small wooden weight on a string. SALTGATE, carved on it. Ossery's weight. The one {N} gave her in her father's kitchen, back when she cried about being tin."
],
[
"a8_rhee",
"She said you need it more than her now. She said: 'He's got two. That's less than tin. He'll need something to wear.'"
],
[
"nar",
"{N} puts it on. It doesn't weigh anything. That's the point."
],
[
"nar",
"Late that night, {N} can't sleep. He goes up on deck with Gran's lamp, the dented brass one, and lights it with one of his two motes. It takes three tries. When it catches, the little flame is warm and yellow and very small against the huge dark sea."
],
[
"nar",
"He sits with it on his knees at the bow. Somewhere under this water is the Deep. Somewhere on the other side is Calder. Somewhere behind is Mom, at the kitchen table, not sleeping either."
],
[
"think",
"Hetty carried this out of Saltmere. Gran carried it through the October Sea. Mom carried it every night of my life. Now it's my turn. Small. Often. Don't let it go out."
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
"The black ship is small and sleek and silent. No crew on deck. No flag. Just one figure standing at the bow, perfectly still, with its back to them. Something about the way it stands makes {N}'s stomach drop. He knows that stance. He's seen it in shop windows. In the Hall mirror. In puddles on Canal Street."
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
{
"L": "me",
"R": "pia"
},
[
"pia",
"That was you. That was you without us."
],
[
"me",
"Yeah."
],
[
"pia",
"It was horrible. It was so strong and it was so lonely. It didn't even look at anyone. ...I like you better with two."
],
[
"nar",
"Dad helps {N} up. Then Lio. Then Teo, who just picks him up under the arms like a sack and sets him on his feet. Hanne is already writing. Pia won't let go of his sleeve for an hour."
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
"nar",
"Dad kneels down next to him on the wet deck. He doesn't say anything. He puts his arm round {N}'s shoulders, the way he did on the Weighing House stairs, and they look at the light in {N}'s hand together. Half his own. Half everyone else's."
],
[
"a8_aran",
"When I came back from the cliffs, I thought I'd lost fourteen years. I hadn't. I'd just put them somewhere else. In the drawings. In the lamps. In Sabe and the Row. You don't lose things like that. You just find out who's been holding them."
],
{
"L": "me",
"R": "a8_aran"
},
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
{
"L": "me",
"R": "hanne"
},
[
"hanne",
"It's the same word. Over and over. 'HEAVIER.' Then a gap. Then 'HEAVIER.' Like a heartbeat. 'Come back when you're heavier,' she told you on Scale Six. She's not asking if you are. She's telling you. She's been sending it all night, I think. Maybe every night since Orrel went down."
],
[
"a8_rhee",
"Alone? At the top of the shaft?"
],
[
"hanne",
"Somebody would have to be. To send it. Every night. Alone in the dark, with a lamp, saying one word to a sea that might not answer."
],
[
"nar",
"Nobody on deck says anything. Dad takes off his cap. He knows exactly what that's like."
],
[
"think",
"Seren."
],
[
"nar",
"{N} looks up at the cliffs. At the very top, small as a pin, a figure stands at the edge of the shaft with a lamp held high. Short hair. A sword on her back. Not moving. Waiting for someone she knows is coming."
],
[
"pia",
"She sent it in my code. The code I used on the tower. She learned it. She must have learned it just to send that."
],
[
"think",
"Hold on. I'm coming. Two motes and the whole Saltgate. I'm coming."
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
