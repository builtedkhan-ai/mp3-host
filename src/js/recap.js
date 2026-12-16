/* MEASURED — "The story so far". A short recap that shows when you tap Continue on the title screen
   (and from the Notebook, any time). Lives on its own: it talks to engine.js only through ASC.eng and one
   hook, ASC.hk.cont(go). Text is simple and casual. {N} is the player's name.
   Off for test bots with ?cx=off / localStorage['measured.cxoff']='1' / ASC.cx.off, like the cutscenes.
   While it is up, <html data-cx="recap"> is set; Space, Enter or Escape (or the Carry on button) closes it.
   Keep ACT and CH in step with the story files: one line per act, one per chapter (by chapter id). */
(function(){
'use strict';
const ASC=window.ASC=window.ASC||{},HK=ASC.hk=ASC.hk||{};

/* ---------- the words ---------- */
const ACT={
1:"{N} got measured at sixteen: E-minus, the lowest rank there is. Then the Collegium on the hill gave him its one free seat, so it was school by day and sewer work by night, forty a night, Mom sick, rent late. The little spell kept growing, and nobody is supposed to grow. Bran found out the hard way, in Culvert Nine.",
2:"Friday pit fights against the Tally, Isolde, who is growing too and trained {N} in a flooded quarry. Seams kept opening, then one ripped through the market. With Varga's help, {N} broke into the Registry's secret files: everyone's rank was frozen on purpose, to keep people drafted for the sea wall. Lieutenant Vasse made the arrest.",
3:"A quiet trial sent {N} to the sea wall with the Fraud Company: Marrow, Teo, Hanne and Mosse, all rated lower than they are. Hanne proved that all the magic nobody was allowed to use drains into the seams. A huge tide was coming early, right where Lantern Row sits.",
4:"Home, and no more hiding. Calloway gave a licence: for twelve hours anyone could cast. Two thousand people drained the flood together. The last of it waited at the bottom, wearing {N}'s face, and {N} went down alone and cast until it was empty. The papers still say E-minus. {N} kept them.",
5:"Measuring Day, and the lamp in the Hall started to hum. Under the Collegium, the first lamp had been keeping a piece of everyone it ever measured, a little of {N} too. {N} cracked it, every lamp in the city broke, and the kept light went home.",
6:"No more lamps, just plates and felt. Light from people who had died had nowhere to go: it pooled in wells, turned into fires and lost files. Mrs Fenn read names, and Quill gave every light a word, all night. Rule fourteen is gone. Nobody is a fraud for growing.",
7:"The sea wall started going grey. Its oldest stone told the truth: after Saltmere drowned, this city fed its wall from everyone, in secret. At the lowest tide {N} walked into drowned Saltmere, beat Hollin Senn at Lamp Zero, and bought one winter. Then the city had to choose. And far out at sea: another wall, with lights.",
8:"The Giving Table: a pinch of light, given on purpose. Leaflets, a fire, and a vote won six to five. The far wall signalled about Dad: WE SAW YOUR MAN. The whole town read Saltmere's 2,011 names, and the drowned went into the wall. Then: WE ARE COMING TO TALK.",
9:"A ship from the First Shore, where people are Weighed gold, brass, tin or iron. Dad was alive there, weighed iron. Envoy Rhee wanted a share of the wall's light, and his mate Corvo tried to take it by force. {N} stopped him, got invited across the sea, and sailed.",
10:"Calder: black cliffs and chains into the sea. {N} found Dad on Iron Row, climbed the Nine Scales, lost to Seren Gald, then beat her. At the top Magistra Orrel told the truth: all light comes from the Deep, Calder is draining it dry, and she plans to hold it all herself. Dad went free.",
11:"Down Shaft Forty with Dad, to the glass floor over the Deep. It knew {N}. Marrow held step 912 so everyone else got out, and never came home. Iron Row dropped their weights, Seren stood with them, and six ships brought two thousand iron people home. Orrel's fleet followed.",
12:"Home: Mom and Dad together again, two thousand guests on the Row, and the Levy's brass lamps back on the wall. Grell finally broke his own lamp. Then forty ships came over the horizon.",
13:"The siege. The Saltmere dead stood up out of the wall and held on. Penhallow held the falling gate until the street was empty, and let go. Pia flashed THE ROW IS FREE all night, and the iron crews turned on their own fleet. Truce. But Orrel was never on the ships.",
14:"Orrel Weighed {N} and took almost everything: one slow mote, like the first day. So {N} started over, sewers and quarry and all. New rule: show everyone. When the Deep hit the wall, the whole city gave {N} a spark, and {N} beat the stolen light on Orrel's black ship.",
15:"Back to Calder. Forty thousand people on Iron Row each gave {N} a spark. Down to the opened Deep, where Dad broke his leg and stayed as a lamp. {N} used Undertow, the very first trick, with forty thousand sparks, and pulled the stolen light out of Orrel. Then the dying Deep poured into {N}.",
16:"Holding the whole Deep, like the sea in a cup. The Hollow came up every shaft. At midnight both shores gave one spark each, on purpose. At the bottom, the Empty Scale. {N} broke it, gave everything back, and kept one spark. Two years later, a white ship came asking for {N}.",
17:"A white ship came. Tamsin Hale of the Assessors read {N} as a Door and handed the city a bill: one tenth of all its light every year, or be written off. The sea started rising, the Deep sent up a calf, Grell gave the Assessors the Giving Table book, and the city asked for an Audit. {N} lost Trial One to Mercer without even noticing he'd let go.",
18:"The Audit went on. Grey hoods with pencils scared half the givers away, and the Saltmere dead began pulling south. Hester showed {N} that Saltmere had been written off, and that her sister was taken as a Keeper. The city scraped through Trial Two, and Quill confessed that Pia's paper says KEEPER. Then the whole Row came back to give, and the city passed the Sum. But a Keeper must be collected. When the White Hook tore open the sluice, Pia held the sea still until Canal Street was empty, and it killed her.",
19:"{N} couldn't say Present at Pia's goodbye. Bran's toffee tin bought an old iron ship, the Present, and {N} sailed south with Dad, Teo, Hanne, Lio, Pim and a stowaway Orrel, past drowned Larrow and a road of light under the sea. Lio cracked the white ships' lamp-code: the Saltgate's paid bill is being paid by the south, twice over. Past a storm of teeth and the ice line lay Kell, a town frozen mid-step, and Ulla, the one girl still moving.",
20:"Kell, the frozen town, woke up. {N} killed the white worm with Ulla, broke the Tithe-Post's guardian and the post itself, and learned Kell's oldest song: once in an age the Root flowers, and the flower is the sea. Elder Brannoch stood up for the Assessors and {N} beat him in the hunters' trial, Seren's notes pointed south to a white machine called the Press, and Mercer let {N} go in a whiteout. Kell split in half, Ulla came aboard, and ahead the sea went black.",
21:"Hush, the black shore where every lamp leans toward the cliff and every baby's light is gone in four days. {N} learned hand-talk from Oke and the Unlit, found out the Saltgate is still paying in secret, met Seren again in the dark, and showed a boy called Fen his first light. At the top of the cliff stands the Press, and a woman with milk-pale eyes who said his name.",
22:"Inside the Press, a white city that smiles at everyone, {N} found the counting floors, the Keeper school, and the Keeper-Mother: Maud Vey, Hester's sister, who has held the southern Root down for two hundred years. He beat Mercer a third time and opened the Press, and Hush saw light. Then the sea came back taller than the cliff, and Maud held it over the bay until she turned to dust.",
23:"On the cliff above drowned Hush, {N} lived with what he did. Hush camped in the open and blamed him, nineteen raiders signed the Charter and left, and the root came up the pipes every night. Teo counted out loud what everyone gave, and the idea was born: ask, and then count. Orrel held the broken camp sluice until she turned to stone, and Tamsin Hale rowed in alone and turned her back on Tithe.",
24:"Tithe, the white island where nobody runs or shouts. {N} got in as a petitioner from Hush and went down the Archive with the crew: Saltmere was written off on purpose, the first Flower drowned a world that was asked but lied to, and {N}'s own page said Door, born of a stolen sliver. Dad told the truth at last. Caught, {N} faced Comptroller Sallow and made a bet: thirty days to ask every shore and count it out loud, or the Keepers take them all. Crane walked out.",
25:"Home through Crane's cutters, with Tamsin hurt. The Assessors had turned the city into a Charter Academy, and under the bet {N} couldn't use force on Charter ground. So he sat the entrance exam under his own name and took Pia's place. Children were being called down to the rebuilt first lamp, an engine that drank them and the Saltmere dead to hold the wall. Grell found out, pulled its main pipe by hand and died. The city came up the hill, voted six to five, and Wex burned the Charter. Then every sea went flat and still.",
26:"The sea went flat and warm and kept rising. A frightened Deep-house calf came into the harbour and showed {N} a flower, a seed and an open hand: it wanted to be asked. Quill turned a plate inside out so it only reads what you give. Seren came north with two hundred ships from thirty-one shores and the Hush rafts. Crane told {N} his plan: cut the Root's stem and put every light out for ever. Tamsin sent the Tithe's own code and half the white ships turned. {N} learned to hold. On the eve, a stem of light rose out of the sea.",
27:"The Flower opened and every sea leaned toward it, rising. The Saltmere dead held the wall because they were asked, and the living stood with them. The Present rode the current to the stem, where Crane's saw cut it twice and every light in the world flickered. Sallow came with the ships that turned and paid her bet. Inside the stem {N} climbed with Dad, Seren and Oke. The petals killed Crane at the heart. The heart's guards withered. The heart wouldn't open to a Door alone, so Dad held it, and burned out like a lamp at dawn.",
28:"The Asking. The Root wanted to be asked, by everyone, and counted. Every shore gave, the white ships too, and {N} gave the one spark he'd kept. The Flower calmed and closed. The Compact was written, the Saltmere dead went home, and the oldest page in the Tithe turned out to be a bill of sale.",
};
const CH={
c1:"{N} got measured at sixteen: E-minus, the lowest rank there is. One slow little shot that stings like a wasp. The only job going was the sewers, forty coins a night, and the rent was already late. Up in the gallery, someone wrote something down.",
ka2:"Edda Kestrel, a tutor from the Collegium, came to Lantern Row with the Bursary Seat: free school on the hill for one kid who tested low. Mom said yes for him. Master Coyle, the drill master, said he wouldn't last.",
ka3:"First day on the hill. Sixtieth of sixty on the rank board, with BURSARY painted next to his name. He met Davy Haddow, fifty-seventh and loud about it, and learned that Ansel Thorne is first and plans to stay first.",
ka4:"Brice Langley tricked {N} into the Pens and locked the door. Mother Scrape, the old beast kept down there, didn't make it out. Coyle gave {N} a mark. Three marks and the seat is gone.",
ka5:"Punishment runs for Coyle at dawn, a listening plate in Kestrel's room, and the first hint of what the research floors under the library are for.",
ka6:"Cellar duty with Davy. They killed the Coal Wife under the kitchen chute together, and Davy told {N} why he can't afford to be sent down.",
ka7:"Ansel Thorne worked out that {N} misses on purpose. Then he made him dance through a drill demonstration in front of the whole year.",
ka8:"Bout week. {N} climbed from sixty to fifty-two: high enough to have a chance at the First Sitting, low enough that nobody looks twice. Somebody from downstairs asked Kestrel about him anyway.",
c2:"Weeks of school by day and sewer slime by night with Bran, a partner who eats raw onions. Then the spell started doing things it shouldn't: two shots, then a ball of light that pulls everything in and bursts. {N} called it Undertow and told nobody.",
c3:"{N} guarded Ama's medicine cart from thieves and one very big dog, and kept the power small. Ama noticed anyway. Mom got her medicine. Then a job came up with double pay: Culvert Nine.",
c4:"Culvert Nine hid a seam, a crack where monsters come out. A giant wax thing broke Bran's knee, and {N} had to use everything. Bran saw it all. He kept quiet, and took 70% of the pay from then on.",
c5:"Inspector Varga came about the dead monster. She counted 63 shots in it and read {N}'s papers with her bare hand. They were honest. That seemed to scare her more than a lie would have.",
c6:"Rent went up and Mom couldn't work. Wex knew a place where nobody asks for papers: the Tannery Pit. They named {N} Mote. Two wins paid the rent, and the spell learned to aim by itself and fire a beam.",
kb9:"Coyle put {N} on Pen duty. Under the Pens he found a round iron door with a brass hand on it and old tally marks, and it hummed like the test plates. His palm mark answered. He walked away. That night Bran stopped him at the X in Culvert Five: \"Don't.\"",
kb10:"The First Sitting was set: the bottom ten get sent down, and a sent-down Bursary Seat owes the Collegium 260 coins. {N} is 52nd. Thorne told him to quit while it was cheap. Pia did the sums anyway.",
kb11:"{N} trained with Davy and won small on purpose. Mote won a Friday at the Tannery for 42 coins. Kestrel offered to help him get ready, and he had to choose how much to let her see.",
kb12:"The First Sitting began. Fourth up the tower stair, then seventy seconds holding the ring while a pen beast came at him. Davy hurt his arm. The board moved: {N} 46th, Davy 51st.",
kb13:"The last trial went wrong. The pen beast ate Thorne's lightning, broke its chains and killed its keeper. Coyle's leg broke and Davy's glass covered Mom and Pia. Under the steam, {N} put the Lancet up through its throat. Thorne got the credit, and Thorne knows.",
kb14:"The board was fixed for the year: {N} 38th, Davy 49th, both safe. Coyle, on crutches, warned him he is being watched. A woman with a notebook sat with Kestrel in the gallery. Thorne said thank you and kept the secret.",
kb15:"End of term. A report card, a glass present from Davy, a Friday win over the Brick, and an eel the size of the tunnel at the X. {N} has 135 coins in a sock and needs a story for Mom with drains in it.",
c7:"Friday fights. The champion, Isolde, called the Tally, counts every cast out loud. Her papers say C, but she is growing too, the first person {N} has met who is. Her orders: Sunday, the quarry. Bring dry socks.",
c8:"Night training in a flooded quarry with Isolde and her stopwatch. Five shots at once now, and a ring of shots that guards {N}'s head. Her rules: no papers, stop at her number, it grows when it's hard, show no one.",
c9:"Registry soldiers needed guides to close a seam under Saltgate. Lieutenant Vasse saw {N} aim, wrote it down, and left a gap in his report. Seams used to open four times a year. Now it's four a month.",
c10:"Market day. {N} was buying Pia a coat for her test when a seam ripped open in the middle of the market, and a monster made of crates climbed out. Odile got everyone out. Varga saw everything.",
c11:"Varga came with her own tea and one question: were you tested honestly? Yes. She showed {N} an old testing room under the Registry. Everyone used to be re-tested every year, and ranks went up. Then it stopped.",
c12:"{N}, Isolde and Varga broke into the Registry's secret files. Eighty years ago they froze everyone's rank on purpose, to keep drafting people for the sea wall. Lieutenant Vasse caught {N}, and made the arrest himself.",
c13:"The trial took 47 minutes. Varga said {N}'s papers were real, and that was the whole case. Calloway, who runs the Registry, agreed, and signed a transfer to the sea wall. Pia's test was put on hold.",
c14:"The Breakwater: 206 people whose papers say D or E, and a storm coming in. {N} joined the Fraud Company: Marrow, Teo, Hanne and Mosse, all rated lower than they really are. The shots grew into lances.",
c15:"A Warden team was lost in the Gallow seam, and the Registry decided not to save them. The Fraud Company went in anyway, with Lieutenant Corin Vasse on {N}'s rope, and brought three people out.",
c16:"Hanne proved it with nine years of records: all the magic nobody was allowed to use drains down into the seams. The big tide is coming early. And {N} learned to let everything go at once.",
c17:"Corin asked {N} to spar and hold nothing back. He got everything. His report went out on the mail boat, honest this time. He says he's not a lock anymore.",
c18:"Mail day on the wall. Pia tested E and is copying {N}'s moves behind the laundry. The tide is six days out, and Lantern Row sits right in the basin. {N} still hadn't told Pia the truth.",
c19:"Home by coal barge, in the fog. Mom saw {N} cast in the yard, and remembered lamp sparks from when {N} was a baby. Odile had a list of everyone on the Row who can't walk fast. A long list.",
c20:"Sixty secret pit fighters came up out of the tannery. {N} cast in the market in front of everyone, and nobody could tell. Mom fixed {N}'s collar and said those sparks were {N}'s own.",
c21:"{N} climbed to the ninth floor to see Calloway, who keeps fire numbers in a drawer. She gave a licence: for twelve hours, anyone may cast, any rank.",
c22:"Two thousand people on the Row cast at once and drained most of the basin. Wex found a blue flame. The last fifth sank to the bottom, waiting for whoever casts most. {N} went down alone.",
c23:"At the bottom waited a thing with {N}'s own face. It knew the magic and nothing else, and read {N}'s notebook out loud. {N} cast until it was empty. Bran said {N} came up looking thin.",
c24:"A week later the Row was drying out. Varga had copied records, and Calloway wanted a word. {N}'s papers still say E-minus. {N} kept them. And Pia's sparks are growing.",
c25:"Spring Measuring Day. Wex tested D and ran down the steps. But the lamp in the Hall had started to hum, and a crack under it ran uphill to the Collegium. A professor there wanted Pia.",
c26:"At the Collegium, eleven researchers get measured every Monday, and nobody has left in nine years. Tuck the porter knew another way in: Sewer Five, where an old form was never signed.",
c27:"Under the Collegium sat the first lamp. It keeps a bit of everyone it measures, and a wasp-sized piece of {N} was in there. {N} cracked it. It stopped humming.",
c28:"Every lamp in the city cracked at once, and what they had kept went home. The researchers moved into Isolde's yard. Pia gave back a spark that wasn't hers.",
c29:"No more lamps. Quill measures people at an old table with plates and felt, and almost everyone asks to be read lower. Something under the Hall still wanted to be heard.",
c30:"Not all the kept light went home. The bits of people who had died pooled in the old wells under the Row, then drifted down to the river.",
c31:"Commander Penhallow walked {N} along the Saltgate. He needs nineteen hundred people on the wall and trusts twelve hundred. Something in the sea keeps hitting it.",
c32:"Lost lights turn into heat. One took over a chimney on Coal Street, a fire that thought it was a person. Wex talked it down, and Pia gave back a spark that was somebody's grandad.",
c33:"The lost lights came up into the Registry files, each one wanting its own record. Mrs Fenn read them their names, one by one, and they left. Nine thousand drawers to go.",
c34:"The wall list went up and nineteen hundred and four people came. The wall held through its first storm, and nobody drowned. But there were lights out at sea, waiting.",
c35:"Every light the sea had sent back in two hundred years sat in one room under the Breakwater. You can't fight a room. {N} went for help while Corin held the stairs.",
c36:"Quill gave every light a proper word, all night, with half the Row helping. Rule fourteen is gone. Anyone can be measured again, any year, and nobody is a fraud for growing.",
c37:"Winter. A mile of the sea wall turned grey, hit once an hour. Mosse says the wall is a lamp lying down, running out of oil. The hits started when the lamps broke.",
c38:"Varga touched the city's oldest stone. It said: feed the wall every week, from everyone, and tell nobody. Before this city there was Saltmere. People stopped giving there, and two thousand drowned.",
c39:"A storm broke the grey mile. Mosse gave everything to close the gap, and now his hands are just hands. Councillor Grell wants the lamps back, by law. 'Nobody will feel it.'",
c40:"All of Hanne's lines cross a mile out to sea. Under the water lies Saltmere, with a gold light still on. Pim had a barge. Pia hid on it.",
c41:"At the lowest tide in eighteen years, {N} walked into drowned Saltmere. Lantern Row is a copy of it. Hollin Senn, the first Registrar, was still there, holding Lamp Zero. {N} beat him, and the lamp woke up.",
c42:"They knocked Lamp Zero back to sleep. Senn can hold it one more winter, then the city must choose: feed the wall by choice, or by law. Far out at sea stood another wall, with lights on it.",
c43:"Quill opened the Giving Table: blue felt, a book, a pinch of light given on purpose, and a thank you. About three hundred came on day one. The wall needs four thousand a week.",
c44:"Grey leaflets everywhere: CHOICE DROWNED SALTMERE. Jory Daws burned the Giving Table, and the burnt names became a fire that thought it was a person. Wex talked it to the wall. Mom gave at the table anyway.",
c45:"The far wall blinked in Saltmere's old boat code. Mom opened Dad's tin. He was the Saltgate lamp-man who rowed out fourteen years ago 'just to look'. The far wall said: WE SAW YOUR MAN.",
c46:"The council voted six to five: no Levy, and the Giving Table stays. But if givers fall short two weeks running, the Levy starts by itself. Then Lamp Zero sent the sea up Court Street.",
c47:"Teo worked it out: Lamp Zero isn't hungry, it's full. Two thousand drowned people of Saltmere are in there, trying to reach a town that moved away and forgot them.",
c48:"The whole town read 2,011 names in the drowned streets. The Saltmere lights went into the wall, and the grey mile turned warm. Senn's name was last. He said Present. Then the far wall: WE ARE COMING TO TALK. VEY.",
c49:"A ship came from the First Shore, grey sails with a brass weight painted on them. Envoy Rhee and Lio, his interpreter, were looking for the Vey family. Dad is alive, in a city called Calder.",
c50:"On the First Shore everyone is Weighed: gold, brass, tin or iron. Dad weighed iron. Rhee wants a tenth of Saltmere's light in exchange for Dad. {N} beat Thane Ossery, who hadn't lost in eleven years.",
c51:"Lio brought Dad's drawing of {N} asleep. 'Mine. Left behind.' {N} snuck onto the grey ship and found the Taker, a machine that pulls light out of anyone.",
c52:"Rhee came with a choice: talk or take. His wall is failing too. His first mate, Corvo, ran the Taker on his own, and its chains bit the wall. {N} beat Corvo.",
c53:"Their law: cross uninvited and you stay forever. But someone invited can ask the Magistra in person. Rhee invited {N}. On the last night, everyone came to the laundry door to say goodbye.",
c54:"{N} sailed. Mom didn't wave. Over the Deep, old and hurting light shone under the sea, and a Deepling looked at {N} like it knew {N}. Then Calder: a black city carved into the cliffs.",
c55:"In Calder you get Weighed on the dock with the whole city watching. When {N} stepped on the scale, the chains shook and something under the sea woke up. Seren Gald, the Magistra's ward, wants a fight.",
c56:"Iron Row is the bottom of Calder: chains into the sea, and machines that run on iron people's light. {N} found Dad there, grey in his hair, with drawings of {N} at four on every wall.",
c57:"Magistra Orrel is kind and calm. The old law says: climb the Nine Scales and you may ask for one thing. {N} cleared scales one to three, with Iron Row cheering.",
c58:"Scale Four was a fight against what they wrote about {N} long ago: E-minus. Scale Six was Seren Gald, and she won. 'Come back when you're heavier.'",
c59:"Dad told the story: when {N} was a baby he brought home a spark from the leaking wall stone, and {N} grabbed it. Sabe trained {N} on the chain ledges. Seren came down to Iron Row and heard people sing.",
c60:"{N} came back to the scales. Scale Seven: put in what you can't live without. Scale Eight: Seren again, no holding back. {N} won, and she laughed.",
c61:"At the ninth scale, the truth. All light comes from the Deep and goes back when you die. Calder drinks it, and it's dying. Orrel plans to hold all of it herself. Dad is free.",
c62:"The Deep pulled the ship back, and chains snapped all over Iron Row. Orrel is drinking harder than ever. {N} and Dad set off for Shaft Forty.",
c63:"Two thousand steps down Shaft Forty, with Dad lighting every lamp. The deeper they went, the brighter they got. The Lampless, every drained iron worker stuck together, finally went home.",
c64:"{N} touched the Deep through the glass floor. Everyone borrows a little light, grows it and gives it back. It knew {N}: the spark that laughed. {N} broke the First Drinker pipe.",
c65:"Orrel's brass guards came down the shaft. At step 912, only one person could hold the stair. Marrow did. She said it was maths.",
c66:"Iron Row dropped their weights, a thousand at once. Seren turned her back on the Gilded Guard and stood with them. Rhee has six ships with room for two thousand. Sabe stays.",
c67:"Six ships, two thousand iron people. Seren stayed to guard the Row. {N} broke the harbour chain, and behind them shone forty thousand lamps.",
c68:"A goodbye for Marrow at sea. Her last page: 'Five. All out. Good.' Orrel's fleet is coming. And at home, the wall has brass Measuring lamps on it again. The Levy has started.",
c69:"Home. Mom hit Dad on the arm and didn't let go. Grell's new lamps tried to drain the iron refugees, so {N} broke the big one. The fleet is four days out.",
c70:"Odile put up two thousand guests, rent free. Some people whispered. Then a seam opened in the market, the first in two years, and the iron kids helped get everyone out.",
c71:"Four thousand givers in one day, half of them iron. Grell turned his lamps off, Orrel's agent the Weigher turned them back on, and Grell smashed his own lamp with a hammer.",
c72:"One quiet evening: dinner on Canal Street, Bran liking Dad, a friendly fight with Isolde in the old pit. At midnight Penhallow swung the lamp. Ships.",
c73:"Orrel's scouts laid chains in the shallows to bite the wall, and the iron people pulled every one of them up. Forty ships, eight thousand fighters. Penhallow will hold the main gate.",
c74:"Rhee rowed out under a white flag, and they fired on him. {N} stopped the Ram at the gate, and day one held. Then forty Takers came over the sides.",
c75:"Day two. The Saltmere dead stood up out of the wall and held on. {N} broke Taker Prime on a barge under the wall. Thirty-nine to go.",
c76:"Day three. Boarding towers dropped bridges onto the wall, and Daws and the net-menders fished boarders off the roofs. {N} brought down a living siege tower.",
c77:"Day four. Admiral Vask rammed the gate, and {N} beat him on the broken stones. Penhallow held both halves of the falling gate until the street was empty. Then he let go.",
c78:"Penhallow's little book had one last line: 'Didn't have to do the maths. Wonderful.' Dad told {N} the fleet's rowers are iron, forced to sail, and they don't know the Row is free.",
c79:"Corin's hands were done, so Pia flashed the boat code from the tower and didn't stop: THE ROW IS FREE. COME HOME. {N} beat the Gold Hunters, and six ships lowered their sails.",
c80:"The fleet turned on itself. Rhee took his old ship back with one arm. Twenty-six ships gave up, and Admiral Vask ended up tied to a coil of rope.",
c81:"A truce: no Takers, no chains, and whoever wants to stay can stay. The whole city held up a spark for Penhallow. Corin is Commander now. But Orrel was never on the fleet. She's sitting on the yard step.",
c82:"Orrel asked {N} to hold the Deep's light with her. {N} said no. So she Weighed {N} and took almost everything: one slow mote, like the first day. Then she left on a black ship.",
c83:"Bran kicked the door in: sewer job, forty a night. Eleven shots for the first slime, same as day one. Then Culvert Nine and the wax monster, again. Two motes now. It grows when it's hard.",
c84:"A seam opened on Coal Street, and Pia led twelve iron kids into it. Seren's letter came: Orrel is opening the Deep. 'Bring the boy, even if he's empty. Especially if.'",
c85:"Back at the quarry with Isolde. New rule four: show everyone. {N} can't hit hard yet, but can help other people hit. 'That's a captain.' Three motes now, and Dad is coming to Calder.",
c86:"The Deep hit the wall from a hundred miles away, and every seam opened at once. Mom put a little spark in {N}'s hand. Then Pia, then Dad, then everyone. Given, not taken.",
c87:"On Orrel's black ship, {N} fought their own stolen light, shaped like {N}. It knew every move, but not the sparks people gave. Calder has gone dark. Iron Row's lamps are still lit.",
c88:"Iron Row is a fortress now. Seren cut her own hair with a sword. With Seren and Sabe, {N} held the top of Shaft Forty, and the last of Orrel's gold broke.",
c89:"Sabe asked Iron Row: who here has ever been asked? Nobody had. So she asked. Forty thousand people each gave {N} a spark, all night. And Orrel is emptying the Deep into herself.",
c90:"Ships came from home. Quill set up a Giving Table on Iron Row, and the line went round the cliff. The Gold Council came down to take the Row back, and died on their own steps.",
c91:"Down Shaft Forty again. Marrow's light is still pressed into the rock at step 912. {N} beat the Stair Wyrm there. Hanne says the Deep has one day left.",
c92:"The glass floor is smashed, and Orrel floats in a waterfall of light, filling up. 'Asking doesn't scale.' {N} beat her once, and she dropped into the Deep. The backlash broke Dad's leg.",
c93:"Dad stayed at the edge as a lamp, where everyone can see him. {N} held the lamp line against the Dark Tide, then went down under the waterfall. Look up, see Dad. That's the way home.",
c94:"Under the waterfall, Orrel was drinking the Deep. {N} used Undertow, the very first trick from the sewer, with forty thousand sparks, and pulled out every pinch she took. Then the dying Deep poured into {N}.",
c95:"The whole Deep in one pair of hands, like the sea in a cup. Seren carried Orrel out. {N} beat the Hollow, the empty thing taking leaves behind. Let go and the Deep dies. Hold on and {N} burns out.",
c96:"The Hollow came up all forty shafts at once. Corin can't hold a sword, so he shouted orders. {N} beat the Hollow Maw. In Sabe's kitchen, Orrel: 'I was the only one willing to burn.' 'Or everyone. A little.'",
c97:"Orrel was born on Iron Row, weighed tin at six, then weighed again as gold and taken up the steps. She wanted no child to be weighed wrong ever again. It was the same mistake, only bigger.",
c98:"Dad's idea: light goes faster than boats. Lamp to lamp across the whole sea: 'Midnight. One spark. If you want to.' At midnight both shores gave at once. {N} isn't the cup. {N} is the door.",
c99:"{N} fell to the bottom of the Deep on a tide of sparks, and Seren jumped too. The Hollow became a scale with both pans empty. {N} broke it, gave everything back, and kept one spark. It laughed.",
c100:"Two years later. Lamps on the wall, and Dad lights them twice. Pia got measured and won't say what it says. Then a white ship: the Assessors. 'We'll be back to check your work.' They're asking for {N}.",
c101:"Tamsin Hale, an Assessor envoy, read {N} with her white weight: 'Door.' Her bill said BREACH OF HARVEST. BALANCE OWING. Daws threw a stone, the Pruners' hooks answered, and the steps ran red. Then she asked where {N}'s sister was.",
c102:"The bill: a tenth of all light every year, or the Saltgate is written off, a blank on their map. Teo found they had counted Saltmere's dead too. The harbour wall grew glowing roots, and Hanne's marks showed the sea up a hand's width since spring.",
c103:"A calf of the Deep, big as a church, swam up the canal, and the Pruners pinned it with hooks until it was too scared to listen. {N} dropped the lock gate and cut it in half. Tamsin: 'That's the first. You made it grow.'",
c104:"Orrel taught {N} their ways: they never lie, never hurry, and you walk into a hook, not away. Six grey hoods doing a 'survey' on Canal Street died in the gutter. Their card named the laundry's upstairs window. They came for Pia.",
c105:"White chalk tallies appeared under every lamp on the wall, while a pale-eyed Keeper held each flame still. {N}, Isolde and Mosse caught the chalkers at night and kept the gate lamp clean. Teo found the marks matched the Giving Table book exactly.",
c106:"Grell had given the Assessors two years of the Giving Table book, sincerely: same for everyone, no heroes who sail off. The city's own old ledgers stood up and counted, and {N} burned the Ledger to ash. Tamsin named Grell Warden of the North Ledger.",
c107:"Varga found the small print: an Audit, three trials in thirty days, asked in person on the Assessors' deck. {N} walked the deck under the hooks and asked, and met Mercer. Dad said his spark had really been a sliver, and wouldn't say from where.",
c108:"Trial One: hold a white weight and fight Mercer with the other hand. {N} fought hard, but the weight rolled away with his first spark, and Mercer held his the whole time. Trial One went to the Assessors. 'Next time, bring someone to hold the door.'",
c109:"Pruners came to the Giving Table and stood behind each giver with a pencil. Half the queue walked away. {N} killed the grey hoods at the table and on Canal Street. The next Tuesday, only half the givers came back.",
c110:"The Saltmere dead in the wall were all leaning toward Saltmere, and some tore loose and went wild. {N} broke the Wildtide into sparks over the sea. Hester's stone was empty. A dying spark said: tell Hester Vey the white ships came to Saltmere too.",
c111:"At the lowest tide, {N} and Mom found Hester in her old laundry yard, able to speak at last. In Lamp Zero she showed them: Saltmere was written off, and Senn's secret wall was the Assessors' idea. They took a girl from Saltmere first: Hester's sister. Her paper said Keeper.",
c112:"Trial Two: keep the wall lit for seven nights with half the givers crossed out, and {N} not allowed to give at all. Mosse burned the light he'd grown back. The city passed by the width of one lamp. Quill wouldn't look at Pia.",
c113:"Quill confessed: the Measuring plates came off a white ship as a gift, with a card saying any KEEPER reading must be reported for collection. Pia's says KEEPER. He never reported it. {N} killed the Keepers who came for his drawer, then saw Pia hold the canal tide still for ten seconds.",
c114:"Mom was furious and proud at once. Holding turns Pia's fingertips grey and cold for an hour. {N} trained to hold the white weight, Pia froze a giant eel so he could kill it, and on the roof she froze his spark in mid-air. Across the harbour, Tamsin's white weight went 'ting'.",
c115:"Trial Three, the Sum. {N} stood alone in the square while the Pruners pushed. By noon only three had come. Then the fisherman who walked away came back, and then everyone did. {N} tore the war-captain in half, and Grell counted honestly: more given than the city costs. Passed. Then Tamsin's weight pointed at Pia: a Keeper must be collected.",
c116:"The Row refused to give Pia up. The White Hook tore open the Saltgate sluice and the sea came up Canal Street. Pia held it still until everyone was out. {N} burned the White Hook down into the sluice. When he turned round, Pia was grey and still. She was dead. Mom came back too late. Tamsin said that is not how collection is supposed to go.",
c117:"The whole Row said goodbye to Pia on the wall. Quill read her name, and {N} couldn't say it. Bran's toffee tin bought an old iron ship, the Present, and Mom said go and make them stop. Orrel was already on board.",
c118:"At Calder, Iron Row came down to the docks, and Sabe said {N}'s face had gone shut. The Weighed Again came down the cliff with torches, and their gold champion sank in the harbour. Rhee had seen white cutters go south a week before, fast.",
c119:"Orrel's old map showed shores crossed out: written off. Under every line, the Root had gone dark. The Present ran aground on drowned Larrow's roofs and fought its way off. Teo counted the blank shores. Dozens.",
c120:"The Rootway: a road of light on the sea floor, running south. Dad showed {N} how a lamp-man holds a flame still. Root-eels came up for the lamps, a root-serpent wrapped the hull and was cut in half, and then the whole sea floor moved.",
c121:"With the white cutter's lamp book from Saint Brede and Pia's Boring Book, Lio cracked their code. The north's shortfall is carried south: every shore there pays one in five now. Tamsin asked for 'the loss' to go under her name. {N} didn't sleep.",
c122:"Black noon, and waterspouts on the Rootway. The Deepling, big as a house, led the Present through, and the rigging tore the Storm of Teeth apart. Dad held the mast lamps the whole time, and his fingertips went white. Then the Deepling stopped at a line, too scared to go on.",
c123:"The Present stuck fast in ice that froze too quickly. A fisherman stood frozen mid-step on the ice, not dead. {N} shattered the Rimewalker, a frost-thing as big as a house. Then, out on the empty ice, dogs barked.",
c124:"Kell: a whole town frozen mid-step, even the smoke. Something under it pulls at light. A Pruner patrol came at night to count the frozen, and died in the square. One frozen girl by the boathouse blinked.",
c125:"Ulla, twelve, with a spear and eight dogs, said Kell couldn't pay the doubled tithe, so the hooks took every fire. {N} broke the outpost warden's cage and the stolen fires flew off south-east. Seren had been there, and tied her sword-knot to a post.",
c126:"Dad lit a lamp beside every frozen person in Kell, and {N} held it. Ulla took {N} on a sled hunt, laughed for the first time, and they split the white worm that ate her dogs. Then: fresh hook tracks on the post road.",
c127:"The Tithe-Post: a white stone on the hill that took a pinch from every house for three hundred winters, and this winter took everything. Its captain was drained to paper and its stone Guardian shattered. Dad went pale: 'I've seen one of these. In the Saltgate wall.'",
c128:"Frost-things gnawed at the frozen. {N} chose to thaw Kell slowly with the crew's light, or to break the post at once and let the cold come down. {N} told Ulla how Pia died. At dawn, Kell breathed in.",
c129:"Kell woke up starving and singing. Its oldest song: once in an age the Root flowers, the flower is the sea, and only the counters in their white boats lived. Hanne measured the Root under the ice: 'It's not growth. It's a bud.'",
c130:"Dad answers everything except the one thing, and promised {N} will hear it first. Elder Brannoch put his own hand in the post forty-one winters, by choice. {N} ran to the black cairn and beat him in the hunters' trial. 'You opened the door. Now the cold is your fault too.'",
c131:"Seren spent a month on Gull Point teaching Kell kids to fight. Grey hoods came to burn her notes and went into their own fire. Her drawings showed white carts of grey-fingered children going south and a white machine on a black shore: the Press. Dad taught {N} to hold a flame still: four seconds. 'If Vey comes, tell him he's late.'",
c132:"A Ledger ship came for the post-breaker. In a whiteout Mercer's hooks came out of nowhere, then Mercer himself. He said Pia's death was wrong. The cold put {N} down, and Dad's lamp came swinging through the white. Mercer let {N} go: 'I want you at your best.'",
c133:"{N} asked Kell what it wanted, and Kell split exactly in half. Ulla came aboard with Biscuit. The last Pruners tried to burn the Present's rudder and went into the sea on fire. Kell gave {N} a gift for the road. Ahead, the sea went black. Sailors call it Hush.",
c134:"The Present crossed into black water, and every lamp on board leaned toward the shore and flew away. On the beach, eyeless stalkers came to the sound of a bark, and {N} lit their mother up from the inside. Then hands came out of the dark.",
c135:"The Unlit live in a warm cave with no fire, no light and no words. Their leader, Oke, taps her name on her chest. Grey hoods came up the tunnel with lanterns, and once {N} broke them the dark did the rest. When Oke touched his spark, she pulled back, scared.",
c136:"{N} learned hand-talk, which you speak into someone's palm, and told a lady she was a fish. Teo learned it in a morning. They hunted rootspawn at low water. Then Oke signed one word at {N}, over and over: Thief.",
c137:"Every baby in Hush is born with a little light, and in four days the cliff takes it. {N}'s light tastes like the cliff. Every road of light in the south runs into white pipes at the cliff foot, and one of them, Hanne found, comes from the crack in the Saltgate wall.",
c138:"Seren came home from a raid with a hook scar and a black cloth over her eyes. She told {N} every drained shore in the south was his. He put her down in the light, and she made him fight again in the dark. 'Two years, Vey.'",
c139:"Seren, Oke and {N} hit the white road, put out its lamps, and decided what to do with the Press's grain. The cartwarden was driven into the sea by its own carts. In the last cart sat nine children in pale robes, with grey fingertips.",
c140:"The Keeper children were going up to pay for their shores, and when {N} asked, they wanted to go. Grey hoods came down every tunnel and Biscuit guarded a small boy called Fen. Then {N} showed Fen a light, and it laughed, and so did Fen. 'More?'",
c141:"{N}, Seren, Oke and Ulla climbed the crack in the cliff past a nest of stalkers and a walkway of hooks. At the top stands the Press: a white city full of Keepers holding every flame still. On a balcony, a woman with milk-pale eyes looked down into the dark and said: 'Vey.'",
c142:"Bells rang and they fled down the cliff. Dad said Vey is a Saltmere name, and Orrel showed the white mark the Assessors put on her wrist when she was small. It opened the Low Gate. 'If I go in there, I may not want to come out.'",
c143:"Orrel's wrist opened the Low Gate. In stolen clerks' coats they walked a white city with no shadows, where the floors watch you and the lamps burn the wrong feet. In the great hall, hundreds of people turned and smiled: the Mother had seen them come in.",
c144:"The counting floors write down every tick of light in the south. The Hush shelf lists every baby's light, with no names. Orrel found her own page: Reserve, recall when needed. {N} burned the paper serpent that guards the books, and found a new book with his name at the top and nothing under it.",
c145:"Tithe's grey hoods came to {N}'s door and died in the corridor beams. At the Keeper school the children learn to hold, and Pia would have stood at the front. Nell held a cracked pipe until her fingers greyed. The Keeper-Mother has Hester's face. 'I'm a Vey, love. I'm Maud.'",
c146:"Maud was taken from Saltmere at seventeen and felt it drown while she held the wrong thing. They had a bed made up for Pia. When {N} told her how Pia died, Maud said she was a real Keeper. Orrel nearly gave herself to a pipe. 'Without us, the Flower.'",
c147:"At the heart of the Press, great white arms press the Root down, and it has pushed harder since the Deep was healed. The Floor Captain turned an arm on {N} and was folded up in it. Maud asked {N} to ask the sea before he opened anything, and gave him Hester's washing book, with how to hold written between the lines. Mercer was in the doorway.",
c148:"Tithe sent marines as well as Mercer, and Mercer killed them for spoiling his empty floor. {N} fought him one-handed, holding his spark still the whole time, and won. Then he chose whether Mercer lived. The Press shook for the first time in two hundred years.",
c149:"The Root pushed and every Keeper was sent to the heart, children too. {N} fought to the well and opened the Press. Maud took every Keeper's weight so they could let go alive. In Hush the light came back: Fen's stayed in his hand, Oke cried, and the sea made a sound. Then it went quiet.",
c150:"The sea ran out of the bay, and the bare Root grew and split and crawled up the beach. Dad signalled the Present out to deep water. {N} broke a wave that walked on bones of root, and chose who rode the Lift first. On the horizon, the sea stood taller than the cliff.",
c151:"Hush queued on the white road for the Lift. Maud came down alone and held the wave over the bay while {N} carried people, then told him to learn to hold, and to tell Hester she was sorry she was late. She turned to dust, and the sea came down on Hush. About half of Hush lived. Seren: 'You did this.'",
c152:"The morning after the flood, Hush sat on the cliff top and nobody would put a hand in {N}'s. They camped outside the Press under white sheets, and things climbed up the pipes toward their lights. Hush asked who opened the Press, and {N} said he did. Oke signed into his palm: Not thief. Worse. Child.",
c153:"A white ship brought bread and the Charter. Nineteen of Seren's raiders signed and left, and Tithe's marines who came for the Keeper children went off the cliff. {N} drew the eels off the deserters' boats. Seren had one foot in the last boat, then took it out: 'Somebody has to see what you break next.'",
c154:"The sea came over the cliff edge and the root came up through the stones, so the camp moved up to the High Field, a stone bowl with a sluice at its low end. {N} gave Hanne Maud's message about the hiccup. The Root-Mother came up the hill dropping bulbs and burst from the inside, but she took a tent and three people with her. Teo stopped talking.",
c155:"At low tide Oke went into the half-drowned drip cave and found the root grown over Hush's hand wall. Post came: Grell wrote that the Saltgate signed the Charter and he thinks it's right, and Mom's letter was hidden inside. She still lays the table for four. On the back, Grell had written: your mother runs a Giving Table in the cellar. I have not written it down.",
c156:"{N} stopped opening things. He fought with his hands, was slow, and Ulla nearly died for it in the empty counting floor. A stalker took a child in the night and they got her back. {N} asked Dad if asking even works. Dad: 'I didn't row out to look. I rowed out to give it back.'",
c157:"Teo climbed on a barrel and counted the whole camp out loud: the dead, the gone, and everything given, and who gave it. {N} saw it at last: ask, and then count, out loud. He held a candle still for five seconds. A crab of mud and root got stuck in the sluice and he tore it in half. Then the sluice cracked.",
c158:"In the worst storm of the flood year, the Root burst up through the sluice and started to close the drain. {N} couldn't open it or hold it. Orrel held it with both hands while the camp drained, and Hush stood behind them in a line, hands on shoulders. 'Weigh me. ...No. Don't. Just remember me.' She turned to stone. At dawn, Tamsin rowed in alone.",
c159:"Tamsin came to write Hush off and couldn't. She told {N} Tithe will rebuild the Press with twice as many Keeper children, and an Auditor called Crane wants to cut the Root out. The Ledger on Tithe holds every Flower ever written. Tithe's marines came to take her back and died. Seren and the Keeper children stayed with Hush, Hush gave {N} a gift, and the Present set course for Tithe.",
c160:"The Present followed the Root's glowing lines to Tithe, a white island whose harbour is held flat by Keeper children on the wall. Root-eels followed {N} in, and the towers began sending Tamsin's name.",
c161:"With Tamsin's seal gone, the crew got passes as petitioners from Hush, and {N} held for six seconds under a clerk's weight, with Biscuit's help. Dorrie Rook of Ostry asked him to find her Keeper son. Under the Archive, the Breach Wall had all their faces, and an old one of Dad's: THIEF.",
c162:"Dad swore on Mom he'd tell everything at the bottom. {N} broke the bell-headed Quiet Warden on the stair and answered old Pell, who'd held the stair lights for sixty-one years. At the bottom were seven doors, and one had VEY on it in fresh chalk.",
c163:"The Saltmere vault: two hundred years of payments, then written off, and Keeper collected: M. Vey, age fifteen. Pia's line was there in the Comptroller's own hand: collection lost. Then Teo found a list of who was meant to drown, Hester ticked a month before the flood.",
c164:"In the First Flood vault, the founders had asked every shore to let the Root bloom, and everyone said yes, and the world drowned. Teo found their real book: they showed one count and kept another. {N} tore the Book-Wyrm apart, and the last slate said the next Flower was brought forward by the Saltgate's Door.",
c165:"{N}'s page: Door, born of a stolen sliver, do not allow, closed by his E-minus, then reopened. Dad told it all: the white post in the wall, the sliver baby {N} grabbed, the boat he rowed out to give it back. The page stood up as a copy of {N}, and he held it for seven seconds until it shattered. Then the silent alarm.",
c166:"They ran up the red-lit stair. {N} broke the Archon's quill-lance and sent the statue down the shaft without breaking a shelf. At the top waited Auditor Crane, with his long blade, until a note came: the Comptroller would see them.",
c167:"Crane's Pruners came at three in the morning to throw {N} down the shaft and died on the cell floor. Comptroller Sallow turned out to be the old clerk with the note; she has written 81,407 names herself, Davy Rook and Pia among them. She asked if he'd bet the world on people being kind every Tuesday. He said yes.",
c168:"{N} defended the Keeper children when the Root surged in the harbour, and gave Dorrie Rook the news about Davy. In the Counting Hall he made the bet: thirty days to ask every shore and count it out loud, or the Keepers take every shore and him. Sallow accepted. Crane walked out, and his cutters cast off.",
c169:"Out of Tithe with Crane's light-cutters hunting the Present. {N} sank them with Orrel's old harpoon mounts, and Captain Holt went under on his own hook. Tamsin took a blade in the left arm. Crane flashed a message: the Comptroller made a bet, he has made a knife.",
c170:"Lio turned the lamp code into an Asking Ledger and {N} asked every shore to be counted, not weighed. Kell answered. Hush answered. Calder answered. Eleven boxes filled, thirty stayed empty. Then the Saltgate came into view, dark, except for one hill lit white.",
c171:"The city under Charter: chalk marks on doors, a white Academy on the hill, and children 'called down'. Tamsin explained the bet: no force on Charter ground, or it's void. Mom kept the Giving Table going in a cellar. Pruners came; {N} threw them out. A letter offering Pia a place turned up. Then a notice: Entrance Examination.",
c172:"{N} walked in under his own name. A terrible written paper, a measuring plate that read him as a Door, and a practical against brass exam constructs he smashed apart. Ashe overruled the Examiner and gave him the place held for Pia: Candidate 117. Wex got in too.",
c173:"First term. Master Corby taught that Saltmere chose to drown. Real bread, a laugh in the long hall, the top of the Ladder, and Ashe's first proper holding lesson with Maud's notebook. {N} wrote Pia's name inside his desk lid. In the night, Wex was called down.",
c174:"Three more beds empty. Grell, now the Academy bursar, showed his columns: forty-one called, nine returned. Through an old pipe {N} let him hear the Saltmere dead counting, and Wex. Grell broke. Pruners came up the stair for him and died there. Then {N} was called down himself.",
c175:"Called down, so let in. Under the hall the first lamp was an engine, drinking the Saltmere dead and thirty sleeping children through Keepers wired into its glass. {N} smashed it. Voss was drunk by her own machine. Grell pulled the main pipe by hand and died. Wex woke up. Hester heard about Maud: then she held the wave. Good girl.",
c176:"Ashe opened the gate and the whole Saltgate came up the hill. Pruners struck first and died. Six to five, Abernathy deciding, and Wex burned the Charter with his Fire card. The bet stood. Ashe marked Pia Present and wrote {N} under her. Grell had already written his own line: Returned. At sunset every sea on the map went flat and still.",
c177:"No waves, no wind. The sea went flat, warm and kept filling a finger an hour. The gulls sat still in rows. They buried Grell with too-salty soup. At noon things came up out of the harbour, running from something. {N} lit the old beacons and the Row came. Hanne: something out there is breathing in.",
c178:"A Deep-house calf came into the harbour, scared. Crane's boats harpooned it; two of them crushed their own gunner. {N} pulled the harpoon out and touched it: a flower, a seed, a hand. Dad: it's a calf, and he's seen the grown ones once, far out. At dusk it held up its fin, open, palm up. It wanted to be asked.",
c179:"Quill stole the Collegium's exam plate and turned it inside out: it only reads what you give. Crane's people came to smash it; Bran broke the old counter with one of them. The queue stayed all day. That night Quill put his own hand on the brass for the first time in forty years, and cried.",
c180:"Two hundred and nine ships from thirty-one shores rowed in, and the Hush rafts behind them. Seren led them, hair cut short. Things from under the water attacked the rafts; Oke went under with a glass knife. Fen saw the lit city and couldn't stop signing. On the wall Seren said: I don't forgive you. I'm here anyway.",
c181:"Crane asked to talk. When the stem rises he'll cut it: every light out for ever, nobody drowns. He wanted the Door on his ship. {N} said no. That night his marines came over the moored decks. Admiral Pell died under the bell city's bell, after he put his blade in Tamsin. She said: he'll do it. He's sure.",
c182:"Mom sewed Tamsin up. {N} carried her up the lamp tower and worked the shutter while she spelled the Tithe's code: the bet stands, the Auditor is out of order. Ships went dark and turned. Crane's ironclad came, its wheels turned by Keepers; its beast went into its own paddle-wheel. Nine Keepers lived. Half turned. Half didn't.",
c183:"{N} failed at holding all morning. Ulla: you hold you, not the fish. Mom: hold it like a guest's coat. Then the sea came up Canal Street again and a cart stuck in it. {N} stopped gripping and held a swell still while Teo counted. Nine seconds. Dad: you held it like a lamp-man.",
c184:"Calloway called the roll of the Saltgate on the Hall steps and didn't stop when the sea came up. Pia's name was read. Nobody answered. Calloway added Tamsin, then the shores, and Hush answered with open hands. On the roof Dad said: ask, don't take; he has something to give back. At midnight a stem of light rose out of the sea.",
c185:"The stem stood on the edge of the world. Dad: that's where I rowed to. Pim lent the Present again. At noon the Flower opened with no sound and the sea began to pour toward it, out and up at once. The Deep-house calf swam out. Crane's ships let the current take them. At dusk the sea sat level with the top of the wall.",
c186:"The sea came over the wall in a sheet. Hester came up out of the stones and waited to be asked. {N} asked, and two thousand and eleven Saltmere dead stood on the wall and held it. Then the living joined them. A tide colossus with the ironclad's wheel for a heart came; {N} held the wheel nine seconds and broke it. At dawn: Crane was at the stem, lowering a saw.",
c187:"The current carried the Present and forty shore ships to the stem, through hundreds of Deep-houses. The stem was a tower of living light. Crane's saw, driven by Keepers, cut in a hand's depth, and every light in the world went out for one heartbeat. From home, Tamsin's code: every lamp flickered.",
c188:"Second stroke: two heartbeats of dark. Then the Comptroller's lamp came out of the north with the ten ships that turned. Sallow broke the second saw ship in half and {N} cut the last chain; the saw sank. White ships fought white ships. Crane had gone into the stem. Sallow: I made a bet. I pay my bets.",
c189:"Ulla held the cut. Inside, the stem was hollow light with a spiral of roots. Dad climbed. {N} touched the wall and felt it waiting, not angry. The sea climbed up the inside after them, with Crane's rearguard; Oke pulled a Pruner off Dad. Far above, Crane was climbing and cutting as he went.",
c190:"Crane's six rowers had been left behind; {N} sent them down. At the top, under the heart, Crane was cutting its cord. {N} beat him. He ran at the heart with a penknife and two petals closed on him; what was left fell down the stem. Seren kept the penknife. Then the heart turned, and looked at them.",
c191:"The heart's guards stood up out of the petals, faceless and shaking, and fought because Crane's cuts made it panic. Beaten, they withered and snapped like dead flowers. The Petal Knight kept itself in front of the heart to the end. {N} opened the Door wide and asked, and the heart stayed shut. It wouldn't open to him alone.",
c192:"Someone had to hold the heart still while someone else asked, and it had to be someone it knew. Dad: long ago he rowed out here to give the sliver back and couldn't, because it was in {N}. He climbed the cord and held the heart; {N} asked; Dad burned out like a lamp at dawn. I finally did. His cane was left on the root floor. The heart opened.",
c193:"The heart opened onto a well full of seeds. Through the Deepling, the Root spoke: it isn't hungry, it's seeding, and it wants to be asked by everyone it feeds.",
c194:"Teo read the count from the harbour tower all night, every shore, every name, the dead too. Everyone gave. It was still short.",
c195:"The Bloom, the Flower's heart, panicked. Seren saw who had never been asked: the white ships. They gave. {N} gave the last spark he'd kept since the Deep, and the Bloom calmed.",
c196:"Crane's last men died sawing at the stem. Ulla had held the door all night. The Root gave its first free light, and {N} put it in the Present's bow lamp. Behind them, the Flower began to close.",
c197:"Home. {N} told Mom what Dad said. Through the Deepling, the Root agreed to the Compact: grow slowly, fed only by what's given, everything counted out loud. The old Tithe books came up to tear it out, and burned. Sallow asked to be counted last.",
c198:"At the lowest tide in two hundred years, drowned Saltmere came up out of the harbour. {N} asked the Tithe's old post to let go, and the Saltmere dead lay down in their own streets. Hester said goodbye to Mom.",
c199:"Sallow burned the last collection boat and retired to Mom's onions. Tamsin turned the Tithe into the Askers. Fen lit Hush's first lamp. In the autumn {N} went back to his desk at the Collegium, far behind. Mom carried the Giving Table up into the street. Then Tamsin flashed a message from the deepest vault.",
c200:"Quill read the roll. {N} answered for Pia, Mom for Dad, then {N} for himself: Present. Tamsin brought the oldest page: a bill of sale for the Root, balance owing, collector due when the Flower opens. Far past every map, something answered.",
};

/* ---------- helpers ---------- */
const E=()=>ASC.eng||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const fill=s=>{try{const f=E().fillN;return f?f(s):String(s).split('{N}').join('Ren')}catch(e){return String(s)}};
const sfx=n=>{try{E().au.sfx(n)}catch(e){}};
const KOFF='measured.recapOff';
function botOff(){try{if(ASC.cx&&ASC.cx.off)return true;if(/[?&]cx=off\b/.test(location.search))return true;if(localStorage.getItem('measured.cxoff')==='1')return true}catch(e){}return false}
function userOff(){try{return localStorage.getItem(KOFF)==='1'}catch(e){return false}}
function setUserOff(v){try{if(v)localStorage.setItem(KOFF,'1');else localStorage.removeItem(KOFF)}catch(e){}}
const chNum=c=>{const e=E();return e&&e.chLbl?e.chLbl(c):parseInt(String(c&&c.id).replace(/\D/g,''),10)||0};
const p2i=()=>{const e=E();return e&&e.P2I!=null?e.P2I:100};
function firstBg(c){let bg=null;(function walk(st){for(const s of st||[]){if(bg)return;if(s&&!Array.isArray(s)&&typeof s==='object'){if(s.bg){bg=s.bg;return}if(s.then)walk(s.then)}}})(c&&c.steps);return bg||'title'}
function actParts(n){const a=(E().ACTS||[])[n]||'';const p=a.split(' · ');return{num:(p[0]||'').replace(/^Act\s*/,''),name:p[1]||''}}

/* what the player has seen */
function state(){const e=E(),P=e.P,C=e.CHAP||[];if(!P||!C.length)return null;
  const done=Math.max(0,Math.min(P.ch|0,C.length)),mid=!!(P.cp&&P.cp.ch===P.ch&&P.cp.pc>0&&done<C.length);
  const next=done<C.length?C[done]:null,here=next||C[C.length-1];
  return{P,C,done,mid,next,here,act:here.act|0}}

/* ---------- the screen ---------- */
let root=null,bgc=null,curGo=null,from='';
function build(){if(root)return root;
  root=document.createElement('div');root.id='rcp';root.className='hide';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','The story so far');
  root.innerHTML='<canvas class="rcBg" aria-hidden="true"></canvas><div class="rcShade" aria-hidden="true"></div><div class="rcMotes" aria-hidden="true"></div>'+
    '<div class="rcWrap"><header class="rcHead"></header><section class="rcCard"><div class="rcScroll"></div><div class="rcFoot"><button class="btn p" id="rcGo">Carry on</button><button class="rcOff" id="rcOff"></button></div></section></div>';
  document.body.appendChild(root);bgc=root.querySelector('.rcBg');
  {const m=root.querySelector('.rcMotes');let h='';for(let i=0;i<14;i++){const x=(i*37+11)%100,d=(i*1.7)%9,s=7+(i*13)%8,z=2+(i*7)%4;h+=`<i style="left:${x}%;animation-delay:-${d.toFixed(1)}s;animation-duration:${s}s;width:${z}px;height:${z}px"></i>`}m.innerHTML=h}
  root.querySelector('#rcGo').addEventListener('click',e=>{e.stopPropagation();close()});
  root.querySelector('#rcOff').addEventListener('click',e=>{e.stopPropagation();setUserOff(!userOff());offLabel();sfx('ui')});
  root.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.rcMore');if(!b)return;sfx('page');root.querySelectorAll('.rcOld').forEach(x=>x.classList.remove('hide'));b.remove()});
  addEventListener('keydown',e=>{if(!isOpen())return;if(e.key===' '||e.key==='Enter'||e.key==='Escape'){if(e.target&&e.target.closest&&e.target.closest('.rcMore,#rcOff')&&e.key!=='Escape')return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)close()}},true);
  let rt=0;addEventListener('resize',()=>{if(!isOpen())return;clearTimeout(rt);rt=setTimeout(paint,160)});
  return root}
function offLabel(){const b=root&&root.querySelector('#rcOff');if(!b)return;b.classList.toggle('hide',from!=='cont'&&!userOff());b.textContent=userOff()?'Show this again when I continue':'Don’t show this when I continue'}
const isOpen=()=>!!(root&&!root.classList.contains('hide'));

let paintBg='';
function paint(){if(!bgc)return;const dpr=Math.min(1.5,window.devicePixelRatio||1),w=innerWidth*1.12,h=innerHeight*1.12;
  bgc.width=Math.max(1,Math.round(w*dpr));bgc.height=Math.max(1,Math.round(h*dpr));const x=bgc.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
  try{const a=E().art||ASC.art;if(a&&a.bg)a.bg(paintBg||'title',x,w,h,3,{});else{x.fillStyle='#14161b';x.fillRect(0,0,w,h)}}catch(e){x.fillStyle='#14161b';x.fillRect(0,0,w,h)}}

function html(s){const{P,C,done,mid,next,act}=s;let out='';
  // acts finished before the act of the oldest "last time" chapter
  const first=Math.max(0,done-3),shownAct=done?C[first].act|0:act;
  const doneActs=[];for(let a=1;a<shownAct;a++){if(ACT[a])doneActs.push(a)}
  if(doneActs.length){out+='<div class="rcSec">Before that</div>';
    doneActs.forEach((a,i)=>{const ap=actParts(a),old=i<doneActs.length-1;out+=`<div class="rcAct${old?' rcOld hide':''}"><div class="rcAh"><span>Act ${esc(ap.num)}</span>${esc(ap.name)}</div><p>${esc(fill(ACT[a]))}</p></div>`});
    if(doneActs.length>1)out+=`<button class="rcMore">The whole story · ${doneActs.length} acts</button>`}
  if(done){out+='<div class="rcSec">Last time</div><ol class="rcLine">';
    for(let i=first;i<done;i++){const c=C[i],t=CH[c.id];const nb=i===done-1&&P.logs&&P.logs.length?P.logs[P.logs.length-1]:'';
      out+=`<li class="rcCh${i===done-1?' rcNew':''}"><div class="rcCt"><b>Chapter ${chNum(c)}</b>${esc(fill(c.title))}</div><p>${esc(fill(t||c.blurb||''))}</p>${nb?`<div class="rcNb">${esc(fill(nb))}</div>`:''}</li>`}
    out+='</ol>'}
  if(next&&!mid&&C.indexOf(next)===p2i())out+=`<div class="rcSec">Up next</div><div class="rcNext"><div class="rcCt"><b>Part Two</b>is here</div><p>Balance Owing. Chapter 1, ${esc(fill(next.title))}. ${esc(fill(next.blurb||''))}</p></div>`;
  else if(next){out+=`<div class="rcSec">${mid?'You stopped in the middle of':'Up next'}</div><div class="rcNext"><div class="rcCt"><b>Chapter ${chNum(next)}</b>${esc(fill(next.title))}</div><p>${esc(fill(mid?'Pick it up from where you left off.':(next.blurb||'')))}</p></div>`}
  else if(C.length>p2i())out+='<div class="rcSec">Up next</div><div class="rcNext"><div class="rcCt"><b>Part Two</b>is done</div><p>Part Three is on its way. Replay chapters, take jobs, or fight in the Pit.</p></div>';
  else out+='<div class="rcSec">Up next</div><div class="rcNext"><div class="rcCt"><b>Part One</b>is done</div><p>Part Two is on its way. Replay chapters, take jobs, or fight in the Pit.</p></div>';
  return out}
/* Part One is everything before c101 (114 chapters), Part Two counts again from 1 */
function head(s){const ap=actParts(s.act),pi=p2i(),two=s.done>=pi&&s.C.length>pi,tot=two?s.C.length-pi:Math.min(pi,s.C.length),k=s.next?chNum(s.next):tot;
  return `<div class="rcStamp">The story so far</div><div class="rcA">Act</div><div class="rcN">${esc(ap.num)}</div><div class="rcRule"><i></i></div><div class="rcName">${esc(ap.name)}</div><div class="rcSub">${two?'Part Two':'Part One'} · ${s.next?'Chapter '+k+' of '+tot:'All '+tot+' chapters done'}</div>`}

/* show(go, opts): go runs when the player taps Carry on. Returns false if there is nothing to show. */
function show(go,opts){opts=opts||{};const s=state();if(!s||(!s.done&&!s.mid&&!opts.any))return false;
  build();from=opts.from||'';curGo=go||null;paintBg=firstBg(s.done&&!s.next?s.C[s.done-1]:s.here);
  root.querySelector('.rcHead').innerHTML=head(s);const sc=root.querySelector('.rcScroll');sc.innerHTML=html(s);offLabel();
  root.querySelector('#rcGo').textContent=opts.from==='note'?'Close':'Carry on';
  root.classList.remove('hide','out');root.classList.remove('in');void root.offsetWidth;root.classList.add('in');
  document.documentElement.setAttribute('data-cx','recap');paint();sfx('page');
  // land on "Last time": the newest chapter near the bottom of view, with the act story above it to scroll back to
  requestAnimationFrame(()=>{const n=sc.querySelector('.rcNew')||sc.querySelector('.rcNext');sc.scrollTop=n?Math.max(0,n.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-14):0;
    const b=root.querySelector('#rcGo');try{b.focus({preventScroll:true})}catch(e){}});
  return true}
function close(){if(!isOpen()||root.classList.contains('out'))return;sfx('select');root.classList.add('out');
  const go=curGo;curGo=null;setTimeout(()=>{root.classList.add('hide');root.classList.remove('out','in');if(bgc){bgc.width=bgc.height=1}
    if(document.documentElement.getAttribute('data-cx')==='recap')document.documentElement.removeAttribute('data-cx');if(go)try{go()}catch(e){console.warn('recap',e)}},260)}

/* Continue on the title screen */
HK.cont=go=>{if(botOff()||userOff())return false;return show(go,{from:'cont'})};

/* a button in the Notebook, so the recap is there any time */
function nbButton(){const t=document.getElementById('shT'),b=document.getElementById('shB');if(!t||!b||t.textContent!=='Notebook'||b.querySelector('#rcNb'))return;
  const s=state();if(!s||!s.done)return;const btn=document.createElement('button');btn.id='rcNb';btn.className='btn';btn.textContent='The story so far';
  btn.addEventListener('click',()=>{sfx('ui');show(null,{from:'note',any:true})});const p=b.querySelector('#nbWatch');if(p)p.after(btn);else b.prepend(btn)}
function watch(){const sh=document.getElementById('sheet');if(!sh){setTimeout(watch,300);return}new MutationObserver(nbButton).observe(sh,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();

ASC.recap={ACT,CH,show,close,isOpen,get off(){return userOff()},set off(v){setUserOff(!!v)}};
})();
