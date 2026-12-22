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
1:"On Measuring Day the plates went cold under {N}'s hands: E-minus, the lowest mark there is. He took the Bursary Seat on the hill and worked the sewers at night, with Mom sick and the rent late. His little spell kept growing. Davy's Glass showed why: everyone has a line where they stop, and {N} has none. Professor Ashe read him on her big lamp and wrote one word: refer. He stayed. Then three students didn't come back.",
2:"Winter term brought snow and Nell Garrow's roof watch. The missing students led {N} into the Greywood, where he killed a quiet man with a cup on his ring: the Brim. Isolde trained him in the quarry, and Nell died in the bell tower. Oswin's old room pointed down, under the Row. With Isolde and Varga, {N} broke into the draft office and found the rigged lists. Corin caught him, and his posting said Saltgate mile.",
3:"In spring, cheerful Cass Holloway turned out to be the Brim's hunter. She went for Davy at the Spring Sitting, and {N} killed her in front of the stands. He went to the wall early, to the Saltgate mile, and joined the Ninth: Marrow, Teo and Hanne, overreaders all. Inside the Gallow seam they proved casting drains the seams. Ashe's readers came for Hanne and were stopped. Corin marched the Ninth home, and Captain Hale died on the causeway.",
4:"Home as deserters. {N} pinned up a card: casting, any letter, out loud. Sixty pit fighters came, then the whole Row. He climbed nine Registry floors, and Calloway shut the Row's lamps off for twelve hours. Two thousand people drained the basin, and {N} broke the old main under the market in front of everyone. At the very bottom waited Oswin, hiding from the Brim, and {N} had to kill him. The Ninth became the Breakwater Company, and {N} stayed E-minus by choice.",
5:"On spring Measuring Day the Hall lamp took a thread from every kid, Pia too, and sent it up a brass pipe to the hill. With Tuck's help, {N} went in under the Collegium on a Thursday night and found the reading lamp, full of kept slivers: his, Pia's, Oswin's. He cracked it. Every lamp in the city broke, and the kept light went home. Ashe kept her job, and an iron cup ring in her drawer. The cracked lamp became the Unkept Kiln.",
6:"Some threads had nobody left to go home to. Dead people's light pooled in wells and ran downhill to the Saltgate. {N} signed up volunteers so the drafted could go home, lost Sim Daws to an October sea, and found Dad's old card: lamp-man, LEFT POST, TOOK ONE. The black mile was full of pipes. When the Hall Head broke, the Saltgate went grey and cold.",
7:"With its food cut off, the oldest mile cracked. Under the Registry, Year One told the truth: Saltmere drowned, and the people who lived built this city and fed its wall on everyone, with lamps bought from white ships. Spills were to go to 'the quiet men'. Mosse gave all his light to close the breach. At the lowest ebb {N} walked drowned Saltmere and calmed Lamp Zero by giving, not throwing.",
8:"Quill opened the Giving Table: a pinch of light, given on purpose. Grell's leaflets scared people, and Jory Daws died in a fire. Dad's old code book showed the far wall spelling VEY. Nothing got signed, so Grell put up hooded lamps overnight, ready if the Table fell short. Lamp Zero broke loose, so the Row read Saltmere's 2,011 names at their own doors and asked them. The far light answered: WE ARE COMING TO TALK.",
9:"A grey ship came from Calder on the First Shore, where people are Weighed. Envoy Rhee said Dad was alive, weighed iron, working the cliff chains. {N} beat Ossery to keep the Saltgate dead off the table, found a wall-eating Taker in the hold with Lio's help, and stopped Mate Corvo using it. Then he took Rhee's invitation and sailed, with Marrow at his side.",
10:"In Calder {N} found Dad on Iron Row and gave him Mom's flint. Magistra Orrel offered Dad for a year of {N}, and he said no. Dad told him the truth: the night {N} was born, his birth-plate went cold, quiet men came asking, and Dad hid him. Nothing was stolen. His light just has no rim. {N} climbed the Scale Tower, beat Seren Gald on Seven, and broke the Ninth Scale. Every chain-mark opened.",
11:"Orrel drank harder. {N} and Dad went down Shaft Forty to the glass floor over the Deep, and it knew him. Marrow was shot at the winch while she counted, and never came home. Iron Row rose, Rhee gave six ships, and {N} broke the harbour chain. 2,006 iron people sailed. They gave Marrow to the sea, and found ninety of Grell's brass lamps on the Saltgate.",
12:"Grell's lamps were Calder mouths, sold to him cheap by Orrel's spy, and Grell smashed the worst of them. Odile housed everyone. The spy died in the Hall chain, and his orders said forty ships at the new moon, with Orrel on none of them. The Row's giving doubled, Mom and Dad danced in the kitchen, and the fleet came.",
13:"The siege. The Saltmere dead held the wall with their hands. A walking tower carried letters the iron crews never got. Admiral Vask broke the Sea Gate and killed Penhallow with one step. {N} stole the fleet's signal book, sent THE ROW IS FREE in their own code, and the crews rose. Truce was signed. Orrel's orders said: keep the boy on the wall.",
14:"Orrel was waiting on the Vey step. She took {N}'s light into a brass vial, and Dad traded himself for the one mote {N} hid. So it was sewers again, a quarry, soap bubbles: small ones, often. The seams widened as she drank from across the sea. At the midnight bell {N} and Bran rowed to her black ship, broke the vial, and got his light back.",
15:"Back in Calder, Iron Row lent every door lamp to light Shaft Forty, and both shores signed a pact on the gold steps. Down at the opened Deep, Orrel was drinking it dry. Dad got free with a broken leg and held up a lamp so {N} could see her. {N} stopped hitting and used Undertow, the very first trick. Everything she took went home. Then the dying Deep poured into him.",
16:"Carrying the whole Deep, {N} climbed out with Dad on his back. The Hollow came up every shaft. Orrel turned out to be Pinch from Iron Row, filled up as a child by a woman in white. At midnight both shores gave one spark each, on purpose, and {N} was carried down, while a man in grey with an iron ring watched. He broke the Empty Scale and gave the Deep back. A year later, white sails asked for him by name.",
17:"The white ships were the Tithe, the people who made the plates. Assessor Tamsin Hale, Captain Hale's daughter, handed over a bill: a tenth of the city's light every year, and {N} himself to hold their Root, or be written off. One of their hooks had a cup scratched on it. The sea rose, Grell gave them the Table book, and {N} asked for an Audit. He lost Trial One to Mercer, and that night Mercer killed Pia on the stairs at home.",
18:"They sent Pia out past the wall. Grey clerks scared half the givers off, and the Saltmere dead were pulled south. In drowned Saltmere, Hester Vey showed how the Tithe wrote that town off and took her sister. Pia's name had gone south since she was eight. Mom walked the Row, Grell gave everything, and the Sum was met. Still, the Tithe left a notice: written off in a year.",
19:"{N} sailed south on the Present with Dad, Pim, and Orrel in irons, along the Tithe's white buoys. Orrel drew their chart from memory, and every written-off shore sat on the Root. Dad taught {N} to hold his light still. Tamsin's letter showed the city's tenth was being taken twice. Past a storm of teeth, the ice led to Kell, a town frozen mid-step, and Ulla, the one not found.",
20:"Kell's light was locked in a white Tithe-Post, which filled up because the Root grew when {N} healed the Deep. He and Ulla got inside, and Kell woke. Its oldest song is a map: once in an age the Flower comes up and asks something. Brannoch took his grief out on {N}, Seren's notes pointed to Hush, and Mercer spared {N} in a whiteout. Ulla came aboard.",
21:"Hush: a black shore where every light flies up the cliff. The cave folk took {N} in, Oke taught him hand-talk, and he found Hush was paying the Saltgate's bill. Seren was there, blindfolded, fighting the Tithe. They raided a cart of collected children, Fen saw light for the first time, and the Press shut every door. Orrel's marked hand opened the Low Gate.",
22:"Inside the Press, a white city that smiles at everyone, {N} found the counting floors, the Keeper school, and Maud Vey, Hester's sister, holding the Root down for two hundred years. He killed Mercer on the sorting floor and turned the wheel, and Hush got its light. Then the sea came back taller than the cliff. Maud held it on a rock until she was gone, and half of Hush drowned.",
23:"On the cliff above drowned Hush, {N} took the blame. Seren's crew split, the camp moved up to a stone bowl, and he cast again only to protect. Grell wrote of a lamp under the hill. In the Press's books, Auditor Crane's file said cut the Root at the stem. In the worst storm Orrel opened the sluice with her marked hand, and Seren killed her. Then Tamsin rowed in alone.",
24:"On the white island, {N} got in as a petitioner and went down the Archive. Saltmere was written off a month before it drowned. The Tithe began as an asking, until the count started lying, and it paid a tenth to someone with a cup. His own file said: let him grow, and refer to the Brim. Caught, he made a Bet with Comptroller Sallow: thirty days to ask every shore and count it out loud. Crane sailed to cut the Root.",
25:"Home through Crane's cutters, {N} sent one question round the world. The city was dark under Grell's Charter, and children were being called down the hill. {N} went back to the Collegium, never read, and learned to hold like a floor. Under the hill an engine drank children and the Saltmere dead. Grell grabbed it and it took him. Wex burned the Charter, and the sea stopped.",
26:"The sea went flat and warm and kept rising. A hurt Deepling hid in the harbour. Quill turned a plate inside out so it only counts what you give. Six shores came north, Hush on rafts. Crane sailed to cut the Root, Tamsin turned ten white ships with one sentence, and on Pia's stairs {N} finally held with room. On the eve, a stem of light rose out of the sea.",
27:"The Flower opened and the sea came over the wall. The living and the dead held the black mile together. On the Present, Dad held the bow lamp lit through every stroke of Crane's saw, and Sallow sank the saw. Inside the stem, Crane killed Dad and {N} killed Crane. The heart shut tighter when {N} pushed, so he knelt and asked what it wanted. Something answered.",
28:"The heart gives one seed at a time, and only when asked. Every shore asked and gave. The Root asked {N} for a share of his own light, and it grew back by morning. The Tithe stood down, Dad went into the sea under his own lamp, and the city swore its promise out loud. At New Year, Tamsin brought a bill of sale signed with the cup. That night the Brim came, and their oldest killed {N} at the top of the Row, with Mom watching.",
};
const CH={
c1:"On Measuring Day the plates went cold under {N}'s hands, and Quill stamped the lowest mark there is: E-minus, Negligible. The only job going was the sewers, forty a night, and the rent was late.",
ka2:"Tutor Edda Kestrel brought the Bursary Seat to the Row: free school on the hill for the lowest reading of the year. {N} got it. Coyle, the drill master, doesn't want him there.",
ka3:"First day on the hill: sixtieth of sixty. Davy Haddow decided they're friends, and said E means you stop. Down in the sewers, slimes took five shots now, not eleven. That isn't aim.",
ka4:"In beast drill, Mother Scrape broke her chain and went for Davy. One small shot under the jaw killed her. Only Davy and Thorne saw whose shot it was.",
ka5:"Kestrel is a Listener who hears casting, even through walls. Coyle said a bursary boy called Oswin grew too fast for a D, then 'went to sea'. {N} decided to find out what he is first.",
ka6:"Under the west tower, after the Coal Wife, Davy looked at {N} through his Glass. Everyone has a line where they'll stop. {N} has none, and one bite from the plates, closing up.",
ka7:"{N} lasted forty-five seconds against Ansel Thorne, first on the board, and lost slowly; at the gate Thorne said his family's Sunday plate has kept him from growing for a year.",
ka7w:"{N} put Ansel Thorne, first on the board, on his back in front of the whole year; at the gate Thorne asked for a rematch and said his family's Sunday plate has kept him from growing for a year.",
ka8:"Bout week: {N} climbed from sixtieth to forty-fourth. Then a slip in his pigeonhole, with a tick on it: Professor Ashe, research floor, last day of term.",
c2:"Pair work with Bran. {N} learned to fire two motes on purpose, then pushed past two into a ball of light that pulls and bursts. He called it Undertow.",
c3:"Mom tore a lung and lost her laundry work. {N} guarded Ama's medicine boat from the Pells and their dog Deacon. Ama owes him one lie.",
c4:"Culvert Nine hid a seam and a wax giant. Bran's knee went, and {N} used everything. Bran saw it all and said nothing. A Registry inspector is coming.",
c5:"Inspector Varga read {N}'s papers by touch: very honest, she said. The Registry keeps a list of overreaders, people who don't stop. They get posted and don't write home. His name isn't on it. Yet.",
c6:"Rent day. Wex took {N} to the Tannery Pit, where they named him Mote. Two fights paid the rent and Ama's ninety. He's getting good at it.",
kb9:"Under the Pens, {N} killed Old Gristle and found a round iron door. Behind it: a cart-sized lamp and a board of bursary kids. OSWIN, still rising, crossed out. VEY: first reading cold, notable.",
kb10:"At the First Sitting the bottom ten get sent down, owing 260. {N} had one week, and had to choose between Davy and the drains.",
kb11:"Kestrel offered to teach {N} quiet casting, for a page from Ashe's reading book. Down in the drains, Bran started humming whenever {N} cast too loud.",
kb12:"The First Sitting, day one: fourth up the tower stair, then seventy seconds holding the ring. Something under the Pens hummed {N}'s note.",
kb13:"The third trial: a beast plated in old measuring plates. It killed a keeper and broke Coyle's leg. {N} brought it down; Thorne took the credit. On the floor: A. VEY. LAMP-MAN.",
kb14:"Last day of term. Professor Ashe read {N} on her big lamp, looking for where he stops. It found nothing and bit him hard. She wrote one word in his file: refer. He stayed.",
kb15:"{N} signed up for winter term and killed an eel in the Spout wearing the beast's plates. Then the winter letter came: three students not returning.",
kw1:"Winter term: snow drill, Nell Garrow's roof watch, and Cass Holloway signing {N} up with a bowl of soup. Mistress Corbel's bench opened. That night, a cup was drawn in the frost inside a missing boy's window.",
c7:"Friday fight against Isolde Thray, the Tally: C on paper, stopped at her ceiling years ago. She can hear people growing. {N}, she said, is pouring. Sunday, the quarry.",
kw2:"In Artificing, {N} and Davy built a brass ring that holds the Glass ten seconds. Thorne's line had dropped since autumn. On the roofs, Nell laughed that she's been growing late since she was ten.",
kw3:"Field trip to the Greywood. {N} and Davy killed the Rime Stag, and found Toby Crale's scarf by a charcoal hut with a cup cut over the door. The missing kids were brought out here.",
c8:"Night training in the flooded quarry. Isolde stopped growing eight years ago and still pushes every Sunday. Her notebook held eleven names, posted and never heard from. A cart lamp moved east.",
kw4:"Alone at the hut, {N} found men in grey and an empty cage. He killed the one who chased him onto the ice. His ring said THE BRIM, and his list had three names ticked and a blank fourth line.",
kw5:"With a brass cast of Pia's hand, {N} got past the round door to Ashe's reading book. Five names marked 'refer': the three missing kids, Nell, and him. Nell laughed it off. She's just late, she said.",
c9:"Guiding Wardens at Fishgate, {N} spotted two seams, one under the other. Lieutenant Corin Vasse noticed his stitches, and his form had a box: reads above letter, Y or N.",
kw6:"Theory class had an old word for a light with no line: a spill. On roof watch {N} made himself the biggest light to keep a watcher off Nell. Next morning: a cup on the chimney, two marks under it.",
c10:"A seam ripped open in the middle of market day. Wex and Odile got people out, {N} killed the Porter, and Varga watched the whole thing.",
kw7:"Sunday lunch at the Thorne house. Through the Glass, {N} watched the family plate bite Thorne, and hired men came after them in the street. Thorne quit his plates. Their reader knows where {N} lives.",
kw8:"Nell didn't come off roof watch. {N} climbed the bell tower, found her dead and drained, and killed the Sexton that did it. The school said she fell. Cass held him on the steps.",
c11:"{N} gave Varga a true statement. Four floors under the Registry she showed him the overreader list: sixty years of names posted to the Saltgate mile, no letters home. His name was on the last page.",
kw9:"The Winter Sitting: {N} and Davy carried a lit lamp across the roofs at night, with every team hunting them. Ashe watched from the gallery. The last test belongs to the research floor.",
kw10:"Locked in Oswin's old study cell, {N} and Davy smashed the Examiner. In the desk: Oswin's tallies, a scratched-out cup, and a chalk map of the seams under the Row. Oswin didn't go to sea. He went down.",
c12:"With Isolde and Varga, {N} broke into the draft office. Overreaders were moved onto the Saltgate mile in pencil, Nell the day before she died. Corin caught him, and Calloway moved his draft forward.",
ks1:"Spring term. {N} turned seventeen, and Ashe said she'd signed his posting herself. Through the Glass, Cass had no bites at all. And Cass knew Nell's room was empty before anyone looked.",
ks2:"Survival week in the Greywood, with Davy as his partner. On the fourth night Cass came to their fire with soup, and a story about lights near the charcoal hut.",
ks3:"Cass led {N} to the hut, where quiet men were waiting, and said 'Full, and no more.' He killed their Charcoal Dog and got out. Then Cass said {N} attacked her, and the school believed her.",
ks4:"{N} and Davy searched Cass's room, reading the rota for the gaps. In her trunk: an iron ring and a list. Nell, ticked. VEY. HADDOW, 'sees'. The Spring Sitting was three days away.",
ks5:"At the Spring Sitting, in front of every family on the hill, Cass went for Davy in the steam. {N} killed her. His seat was suspended, and his draft moved up: the wall, in the morning.",
c13:"Draft day on the quay. A clerk in grey pencilled {N} and old Mosse onto the Saltgate mile. On the causeway a Tidewalker rose, and they kept the cart alive.",
c14:"On the Saltgate mile {N} joined the Ninth Company: Marrow, Teo and Hanne, overreaders all. His shots grew into the Lancet, a spear of light. Nobody posted there ever wrote back.",
ks6:"Collegium cadets came to the safe mile next door, and Thorne crossed the chain to fight beside {N}. The school says Cass fell. Then a notice from Ashe: a field reading of the whole Ninth.",
c15:"Corin ran the Ninth now, and his quiet rule let the Gallow seam open. Hanne's records say casting drains the seams. Someone has to go in and prove it.",
c16:"Inside the Gallow seam, {N} cast until it closed: anyone's casting drains it. A sixty-year tide is ten days out, over Lantern Row, and Ashe's readers come tomorrow.",
ks7:"Ashe's readers came to the wall with a cart lamp, and every one of the Ninth read 'refer'. Men in grey tried to carry Hanne off, and {N} stopped them. He told Corin their name: the Brim.",
c17:"Corin fought {N} on the record and sent an honest report to Varga. Then he wrote an order to get them off the mile: the Ninth marches home as escort for one prisoner.",
ks8:"Davy crossed the marsh to warn {N}, with men in grey behind him. They held the wall one last night with Marrow, then Davy went back to the hill to keep looking. At dawn, lamps blocked the causeway.",
c18:"The Ninth marched home. On the causeway {N} killed Captain Orrin Hale. His last words were for his daughter, Tamsin. The school year was over.",
c19:"Home, wanted, on a poster with the wrong nose. Odile moved the slow walkers across Tenpenny, and {N} pinned up a card: casting, any letter, out loud.",
c20:"Five people came to the laundry yard, then sixty from the Pit. Isolde sank her mask in a washtub. Calloway agreed to one hour, at midnight.",
c21:"{N} climbed nine Registry floors and beat Penhallow on the roof. Calloway did the sums herself and shut off the Row's lamps for twelve hours, so everyone casts with what's theirs.",
c22:"The lamps went dark and the whole Row cast. {N} broke the old main under the market in front of everyone, and the basin fell to 21%. He gave Mom his notebook and went down alone.",
c23:"Under Lantern Row lay old Lamp Row. At the root was Oswin, two years down there, hiding from the Brim and eating the spring. {N} killed him. Basin at zero.",
c24:"The Ninth became the Breakwater Company, and nobody gets posted in pencil now. {N} told Calloway and Quill their plates bite. His seat is suspended, and Ashe smiles at Davy now.",
c25:"Spring Measuring Day. The Hall lamp took a thread from every kid, and Ashe took one from Pia. {N} and Bran followed the pipe up toward the hill.",
c26:"Varga can't touch the hill, because it has a charter. Tuck the porter turns the round door's wheel on Thursdays at eleven. {N} talked to Mom.",
c27:"Thursday night under the Collegium. {N} found the reading lamp full of slivers: his, Pia's, Oswin's. One shot cracked it, and Ashe walked in.",
c28:"{N} took his pieces back. Every lamp in the city cracked, and the kept light went home. Ashe kept her job, and an iron cup ring in her drawer. The lamp's housing became the Unkept Kiln.",
c29:"Quill's plates only listen now. Four hundred people came asking to be read lower. Under the Hall, a dead person's light was still looking for them.",
c30:"Dead people's light pools in Low Ward wells, humming the word they were stamped with. It drifts toward something by the sea. Hanne started logging it.",
c31:"Hanne's arrows met at the Saltgate, at a warm joint on the black mile. The wall draft needs 1,900 people. {N} started knocking on doors.",
c32:"Dead lights stop for heat on the way to the coast, and a kiln on Dyer's Walk nearly went up. Wex walked them out. 902 signed.",
c33:"In the Registry's bottom stacks {N} found Dad's card: Saltgate lamp-man, LEFT POST. TOOK ONE. He left fourteen years ago, from the black mile.",
c34:"1,140 volunteers covered one night in four for the drafted. Sim Daws died. The Saltgate drank a sea-thing's light in three seconds.",
c35:"At low water {N} and Corin got inside the black mile. It's full of brass pipes with the sail mark. The dead light goes in, and the stone eats it.",
c36:"The wall was fed on everyone through the plates for two hundred years. The Hall Head broke, the last of the dead went to sea, and the Saltgate went grey.",
c37:"The cold mile cracked, wide enough to post a letter through. Something came in. The crack grows every night, and {N} knows why.",
c38:"Under the Registry, Year One: Saltmere drowned, and its survivors built this city and fed the wall on everyone. The lamps were bought of the white ships, and spills went to 'the quiet men'.",
c39:"In a January storm the grey mile broke, and Mosse gave all his light to close it. Grell wants lamps in every ward. {N} got his works order put off to the spring tide.",
c40:"Senn's SEA column was an address: Lamp Zero, at Saltmere. Pim lent his uncle's sounding book. Then the sea pulled out a mile, and there were roofs.",
c41:"Drowned Saltmere: their own Lantern Row, street for street, with a VEY yard. Hollin Senn's ghost fought {N}, then talked, then opened the door.",
c42:"Lamp Zero holds all of Saltmere's light. {N} gave it a pinch on Pia's candle stub and it settled. Senn can hold it one winter. Far out, another wall was lit.",
c43:"Quill opened the Giving Table, and {N} gave first. A gold arm came out of the sea for the carries, and the whole ward saw.",
c44:"Leaflets on every door: GIVE YOUR LIGHT, LOSE YOUR CHILD. Grell's office paid for them. Jory Daws burned the Table and died going back for his own name.",
c45:"Dad's old signal book showed the far wall signalling in his own code. It spelled VEY. Mom said Dad was afraid of something about baby {N}, and never said what.",
c46:"Nothing got signed. Grell put up hooded lamps overnight under the flood order: fall short two weeks running and the hoods come off. Penhallow held the door against the sea.",
c47:"Strike one: forty-two short. Lamp Zero tore loose and walked for the city, full of Saltmere's frightened dead. Mrs Fenn has a card for every one.",
c48:"At the lowest tide, the Row read 2,011 names at Saltmere's doors and asked. The dead chose the wall, and Senn went. The far light: WE ARE COMING TO TALK.",
c49:"A grey ship from Calder brought Envoy Rhee and Lio. Dad is alive, weighed iron, working the cliff chains. Mate Corvo says the sea beast was his.",
c50:"Calder's price for Dad was two hundred of the Saltgate dead. {N} said no, and beat Thane Ossery in the arena to strike it off.",
c51:"Lio was born iron and wears forged brass. In the grey ship's hold {N} found a Taker, a frame built to eat walls, and broke its heart.",
c52:"Corvo ran the Taker on the Saltgate with his own light. {N} cut the line and it burned him out. Rhee sent an invitation to Calder.",
c53:"Senn's harbour chain goes up every dusk. Tonight somebody paid the harbourmaster to leave it down. Marrow is coming. Mom gave {N} Dad's old flint to take.",
c54:"Three days across the Deep. Something big came up and sniffed {N} like a coat it knew. Then Calder: black cliffs, gold at the top, chains into the sea.",
c55:"{N} got off the dock on Lio's papers without being Weighed, and killed the scale's hauler. Seren Gald saw. On Iron Row, the lamp-man's lamps lit.",
c56:"Nine hundred steps down: Dad, on Iron Row, in a room of fifty lamps. {N} gave him Mom's flint. Dad's record sits on the Ninth Scale.",
c57:"Magistra Orrel offered Dad's freedom for one year of {N}. He said no. Then he took the first three floors of the Scale Tower.",
c58:"At night {N} climbed higher, but Seren Gald beat him on Six and dropped him out of a window into the Spill. He spotted the water lift.",
c59:"Dad told the truth: {N}'s birth-plate went cold the night he was born, quiet men came asking, and Dad hid him. Nothing was stolen. In the Cliff Hound's pens, Seren found her family's name.",
c60:"Sabe opened the sluice and the water lift carried {N} past Six. On Seven he cut Seren's pan loose and beat her fairly. The Ninth was open.",
c61:"{N} broke the Ninth Scale, and every chain-mark on the Row opened. Orrel said all light comes from the Deep, and she means to hold it. She let them go.",
c62:"The sea ran backwards: Orrel drinking harder. Six died on the Row. {N} decided to go down Shaft Forty, the shaft Dad dug.",
c63:"Two thousand steps down. The Lampless were the diggers who went home 'sick'. Under the floor of the shaft lay the Deep.",
c64:"On the glass floor the Deep was scared, and it knew {N}. He pulled fourteen pins and took the First Drinker off. Orrel's people came down the other shafts.",
c65:"Marrow was shot at the winch, in the middle of a number. Her last line: BRINGING TWO UP. {N} kept her spear and her book.",
c66:"Ossery came down the First Stair and fell off it. Rhee's son is iron, so Rhee gave six ships: two thousand places for thirty thousand people.",
c67:"{N} broke the harbour chain at its gold link. Seren stayed behind with Sabe. 2,006 people put to sea.",
c68:"They gave Marrow to the sea. The beast that followed them was the Hunter, and {N} killed it. Home, and ninety of Grell's brass lamps stood on the Saltgate.",
c69:"Grell's lamps were Calder mouths. The big one took a dock boy's light, and Grell smashed it. Somebody sold Grell those lamps cheap. Who?",
c70:"Odile housed all 2,006. A seam split the bread queue. And her ledger counted one too many: bed 412 has clean hands and doesn't queue.",
c71:"The stranger was Orrel's man, and he died in the Hall chain. His orders: forty ships, the new moon, the Sea Gate opened from inside. Orrel on none of them.",
c72:"The orders went up on the Hall door and giving doubled. Dad was back on the books. That night Mom and Dad danced in the kitchen.",
c73:"Something was planting chains in the wall at low water. {N} and Dad killed the Layer. Penhallow filled in Marrow's form. Then the sails came.",
c74:"Forty ships lit their lanterns before dawn. {N} worked out the ram's tide and killed the beast on its nose, but the Sea Gate cracked top to bottom.",
c75:"Day two. The Saltmere dead came up out of the stone and held on with their hands. {N} broke Taker Prime. In its hold, an empty crate with a cup burned on the lid.",
c76:"Day three: a walking tower, and a box of letters never sent. The iron crews don't know the Row is free, and fleet orders get shouted deck to deck.",
c77:"Day four. The gate fell. Admiral Vask read Penhallow's weak spot off a page and killed him with one step. {N} fought Vask in the gap.",
c78:"{N} and Isolde swam to the flagship and stole the signal boy's code book. It has jam on it. Calloway worked out the tides: one to four tonight.",
c79:"From the tower, {N} and Dad sent THE ROW IS FREE in the fleet's own code. Orrel's gold hunter fell to the rocks. By dawn the crews fought their officers.",
c80:"By Calder law, crews who hang their officers hang. So Vask gave his fleet to his crews instead. Fourteen ships still waited past the drowned town.",
c81:"Truce signed. Corin is Commander. Orrel was never on the fleet. Her sealed orders: keep the boy on the wall. I am going to the Deep.",
c82:"Orrel was on the Vey step. She took {N}'s light into a brass vial, and Dad traded himself for the one mote {N} hid. The vial sits on a black ship.",
c83:"Culvert Nine again, with one mote. Tallow's other half got up and walked. Cold water set her wax, and one skipped shot cracked her.",
c84:"A cart-wide seam opened on Coal Street, its light running east to Orrel. {N} couldn't close it alone. A hundred and forty people did.",
c85:"Lio says the vial's cage is a gold-lock that opens for a pinch of light. In the quarry, Isolde had {N} blow soap bubbles all day. Two motes now.",
c86:"Three nights watching the black ship: its hold sits empty for ninety seconds at the change of watch. The Deep threw a wave with a body, and small shots broke it.",
c87:"Midnight bell. {N} and Bran rowed out, {N} picked the gold-lock, and broke the vial. His light came home, and the black ship sank.",
c88:"Back in Calder, Iron Row was a fort. The Gold Vanguard chained themselves together, and {N} took the head of Shaft Forty.",
c89:"Orrel drinks any light that goes down the shaft, but not oil and wick. Iron Row lent every door lamp. The Deep surged up at dawn, and they relit all day.",
c90:"Corin, Quill and Calloway came over. The Gold Council refused the pact and burned on their own step. Sabe, Seren and Calloway signed. Lio tore up his forged papers.",
c91:"Lio ran the winch. On step 912 the Stair Wyrm was eating lamps, and {N} burst it. He left Marrow's spear standing there with a lamp on it.",
c92:"The glass floor was smashed and the Deep was falling into Orrel. Every hole {N} made in her filled. She let him live because she promised Dad.",
c93:"The dead Deep eats light, and it ate the lock on Dad's chain. Dad's leg broke. {N} burned the Dark Tide, and Dad held up a lamp so {N} could see her.",
c94:"{N} walked Dad's shadow in and stopped hitting. One Undertow, held open. Everything Orrel took went home. Then the Deep came apart, knew him, and poured in.",
c95:"Carrying the whole Deep like the sea in a cup, {N} rode up with Dad on his back. He left Orrel a way up. Something hungry followed.",
c96:"The Hollow came up every shaft at once and ate whatever was poured into it. Quill said given, not poured. Midnight, at the heart.",
c97:"Orrel was Pinch, from two doors down, filled up as a child by a woman in white. {N} sank her chain-ship with his own spark, given. Only giving fills the Hollow.",
c98:"{N} sent the ask down a line of ships. At midnight everyone who wanted to gave one spark, Mom's first, and he was carried. A man in grey with an iron ring watched, and left before the cheering.",
c99:"The hole made a scale that weighed every gift as nothing. {N} broke it, and the gifts filled it. He gave the Deep back, and kept only his own light.",
c100:"A year on: wages on Tuesdays, Mom runs the Table, and Seren is heading south. Then white sails at the edge of the sea, asking for {N} by name.",
c101:"A white ship came in, the sail mark on its sails: the Tithe. Assessor Tamsin Hale, Captain Hale's daughter, handed {N} a bill: a tenth of the city, and {N} himself, or be written off.",
c102:"Hanne's sum: in twenty years the whole city is Negligible. Something grows out of the wall at night. The bill has one way to fight it: an Audit.",
c103:"Pim's nails showed the sea climbing. The Deep's first calf came in lost and jammed the sea lock. {N} killed it, and Canal Street flooded.",
c104:"The Tithe came up the Row reading doors and called Orrel by her childhood name. One of their hooks had a cup scratched on the handle. {N} kept it.",
c105:"Two chalk numbers on every door: the light inside, and how often the house gave. They copied the Table book. The Vey door had a hook mark.",
c106:"Grell had handed them the book. The Registry's old ledgers woke up and fought, and every page went blank. {N} asked for the Audit.",
c107:"On the Tithe's deck {N} filed the Audit: three trials. They tried to take Dad and failed. Mercer's cup never spilled. {N}'s spills every time.",
c108:"Trial One. {N} poured out everything and Mercer struck once. That night the Tithe came up under the Row, and Mercer killed Pia on the stairs at home.",
c109:"They sent Pia out past the wall, and hooks came for her lamp. Varga warned {N} off Mercer until the trials end. Half the Row stopped giving.",
c110:"The Saltmere dead in the wall were being called south: SALTMERE, DUE. {N} killed the Wildtide. Mosse's oil lamps and the rain song held the rest.",
c111:"At the bottom of the ebb, Hester Vey showed {N} how Saltmere was written off. The order was countersigned with a cup. Her sister Maud was five.",
c112:"Trial Two: a tenth of the city, given in seven days. Six doors had a fishhook mark, a child who can hold. After five days, short by twenty thousand.",
c113:"Quill's drawer held a Year One order: note every holding knack and report it south. Pia's name went south every year since she was eight.",
c114:"Mom spoke at last: it was Pia's choice to stand in the dark. Then she gave, and walked the Row, and the Row came. One day left, 7,630 short.",
c115:"Day seven. The Sum was met by 550, after the Hook-Captain's attack. Grell gave everything he had and is lightless now.",
c116:"The Count. Their book has no line for Saltmere or its children. The White Hook tore the sluice and died. The ships left a notice: written off in one year.",
c117:"{N} sailed south on the Present with Dad, Pim and Orrel, and Bran's toffee tin of Pia's things. Two Pruners waited at the harbour mouth. Not anymore.",
c118:"Calder is free now. A gold man wearing two hundred children's weights came for Orrel and drowned. Seren went south two months ago, on the same road.",
c119:"Orrel drew the Tithe's chart from memory. Laid over Hanne's glow reports, every written-off shore sat on the Root. The route ran south to a white circle.",
c120:"The Rootway: a lit road on the sea floor, going south. Dad taught {N} to hold his light still. One bad hold opened the Root-Serpent.",
c121:"Tamsin sent a statement by the Tithe's own rules: the city's tenth was paid, and also taken from Kell, Hush and eight more shores. Paid twice.",
c122:"Black noon: a storm of spouts, one full of jaws. Dad held the lamp lit in his bare hands for Pim. {N} held one shot properly, and it rained teeth.",
c123:"Stuck in the ice, every flame on board leaning south. {N} and Dad followed white stakes past the Rimewalker to a town whose smoke doesn't move.",
c124:"Kell: 312 people stopped mid-step, and a Tithe stone in the square that took more every month since {N} healed the Deep. One person not found.",
c125:"Ulla, twelve, with a black-glass spear and eight dogs: the one not found. {N} broke the warden's cage, but Kell's fires flew off to the tower.",
c126:"Ulla's price was the worm under the snow, and it's dead. Kell breathes once a minute. The Tithe-Post stands a day off, humming.",
c127:"The post's door opens only for a hand holding its light still. {N} failed, then held long enough. Inside, Kell's light glowed in the dark.",
c128:"{N} got Kell's light out of the post, and it cost him. Hungry things came for it on the ice. Kell woke, and Ulla ran home.",
c129:"Kell's songs are maps. The oldest points south, to where the Flower comes up once in an age and asks something. Orrel's reef is the Flower.",
c130:"{N} lit Kell's beacon sixty days late. Brannoch's son had frozen a spear-throw short of it. Brannoch beat {N}, who didn't hit back.",
c131:"Seren had camped at Gull Point and watched white ships go south heavy and come back light. Her notes pointed to Hush, and said don't follow.",
c132:"Mercer was waiting in the whiteout. Nothing {N} threw touched him, until one held mote stopped his sword, once. He left: the bill isn't due.",
c133:"Kell lit a lane of fires through the ice, and Ulla came aboard with Biscuit. An old woman warned the dogs off the quiet ones who came for a girl who never stopped growing.",
c134:"Hush: every lamp on the ship flew up the cliff. Grey things hunted by sound. Then hands found {N} in the dark.",
c135:"The cave folk of Hush live with no light and no words. Their leader is Oke. {N} let grey hoods see him so they'd leave everyone else alone.",
c136:"Hand-talk. Every baby here has light for four days, then it goes up the cliff. Oke agreed to take {N} up at low water.",
c137:"Light from every shore runs into white pipes up the cliff. Under Hush's name, a new plate: carried to account, Saltgate. Hush is paying the city's bill.",
c138:"Seren was in Hush, blindfolded, fighting by sound. Four of her raiders died the night the Present's lamps went up. She agreed to one raid together.",
c139:"On the white road {N} held five motes and put out five lamps at once. In the cart were nine collected children, and he asked what they wanted.",
c140:"Fen saw light for the first time, and laughed. Then a warden read {N} with a needle and sent her lamp up the cliff. The Press knows he's here.",
c141:"{N} climbed with Seren to the Press, a white city where every light is held. He looked at the lamp they call the Mother. It looked back, and every door shut.",
c142:"The wardens come and go by the water. Orrel opened her left hand: a white mark, burned in when she was nine. It opened the Low Gate.",
c143:"Inside the Press everyone smiles and nothing has a shadow. Pipes come up from Hush, Kell, the Saltgate. They knew {N}'s name, and gave him pears.",
c144:"The Saltgate's page: due 40,000 a year, taken 118,600 from Hush, Kell and Larrow. Orrel read empty: VOID. The Ledgerwyrm came for her and burned.",
c145:"The Keeper school: thirty kids holding light still. Nell is the best. Next to hers was an empty pipe, set for Pia. Mercer is here.",
c146:"Maud Vey, Hester's sister, taken at five: the first Keeper. Hester's old washing book said hold the line, not the sheet.",
c147:"At the top, twelve arms press the Root while sixty Keepers hold. {N} showed Maud the numbers. She chose him, and opened the floor.",
c148:"On the sorting floor, {N} held one mote the whole fight and killed Mercer. His last words: they'll come for you anyway. Not us. Them. Pia is still dead.",
c149:"{N} turned the wheel a quarter and the held light went home. Hush saw light, and a baby kept its own. Then the sea went out.",
c150:"The Root lay alive on the empty bay. A wave taller than the cliff was coming, and {N} had to choose who went up the cliff first.",
c151:"Maud held the sea on a rock so Hush could climb, then let it down. She's gone. Half of Hush drowned.",
c152:"Oke drew the drowned's names in {N}'s notebook. Nobody will put a hand in his. He stopped casting and fought with a boat hook.",
c153:"Seren's crew split, and she told {N} it was his fault, to his face. A Tithe tender came for the Press's books and children, and didn't get them.",
c154:"The sea climbs a hand a day, so Hush moved up to the High Field. {N} cast again to save Fen, then killed the Root-Mother.",
c155:"Two dry sacks of seed out of thirty. Grell's letter came by Tithe post: the city pays in private, and there's a new lamp under the hill.",
c156:"The last wardens were burning the Press's books. {N} saved the route south, and Auditor Crane's file: cut the Root at the stem.",
c157:"Teo's count came by relay: 11,402 gifts on the Row. {N} counted Hush's stones by asking. The sluice door still needs Orrel's hand.",
c158:"In the worst storm of the year, Orrel opened the sluice with her marked hand. Then Seren killed her, with {N} three steps away.",
c159:"Tamsin rowed in alone, done with the Tithe. Crane wants to cut the Root and put out every light. She can get them onto the island.",
c160:"Tithe, the white island where every Root line meets. Forty children hold its harbour flat. No blades, no running, no shouting.",
c161:"{N}'s petition was granted, with Teo's help from home. He and Dad went down through the pulp channels toward the Archive.",
c162:"{N} broke the Quiet Warden, who rang the Archive's hours. Now nobody rings them. Doors at the bottom: KELL, HUSH, SALTMERE.",
c163:"Saltmere was marked to be written off a month before the water came. Maud was taken at five. Pia is one line, in an old shaky hand.",
c164:"The Tithe began as an asking, and every shore said yes. Then the count started lying. On the last page, the Tithe paid a tenth of its own, under a cup.",
c165:"{N}'s own file: they knew him from birth and let him grow, like money. At the bottom, a stamp with a cup: UNKEPT. REFER TO THE BRIM.",
c166:"Caught at the top of the stair. Auditor Crane isn't cruel: he's scared, and sure the dark is safe. Line four of the card held.",
c167:"Comptroller Sallow signs one child home every week. {N} offered all of himself. Crane sent Pruners in the night, by the rules.",
c168:"The Bet: thirty days to ask every shore and count it out loud. Lose, and they take {N} and the city. Crane sailed south to cut the Root.",
c169:"Crane's cutters chased the Present home. Captain Holt hooked Tamsin's arm and was crushed between the hulls. Twenty-nine days.",
c170:"{N} sent one question round the world on the Tithe's own buoys, and shores answered. Home stayed dark, with one white window on the hill.",
c171:"Grell's Charter runs the city now. The Table hides in a cellar, and Wex went up the hill for four silver. {N} is going back to school.",
c172:"{N} went back up the hill, never read. Tuck carries thirty trays down every night. Under the hall, something took a mote out of his hand.",
c173:"Ashe taught {N} to hold like a floor. He stood a whole minute in the circle, and a slip came: called down, with Grell's compliments.",
c174:"Under the hill, a glass engine drank thirty-one sleeping children and the Saltmere dead. Wex was in the fourth cradle. Grell called it safe.",
c175:"Grell asked {N} to lie down for the children. He said no, and broke the engine. Grell grabbed at it and it took him. All thirty-one lived.",
c176:"Ashe opened the gate and the city walked in. Six to five, and Wex burned the Charter. Then every shore said the same thing: the sea stopped.",
c177:"The sea went flat and warm and rose a finger an hour. Things ran out of the harbour. Every flame leaned south.",
c178:"A hurt Deepling came into the harbour, hiding. It answers yes or no with its lights, and it flinched from {N}'s hold.",
c179:"Quill turned a Hall plate inside out: it only counts what you push through on purpose, and keeps nothing. The Auditor sent hooks for him.",
c180:"Six shores came north, forty-one hulls, and Hush on rafts. A dying Keeper looked at {N}: a light with no rim doesn't go down easy. Seren gave him one night.",
c181:"Crane wants to cut the Root and end every light. His admiral tried to burn the shores' ships and sank. Crane went south in the night.",
c182:"Tamsin sent one sentence in the Tithe's own signal, and ten white ships turned. The ironclad's beast smashed the tower. She lives.",
c183:"The sea came into Lantern Row. On the stairs where Pia died, with Mom beside him, {N} held a mote with room. The sea answered: tomorrow.",
c184:"The lower town went under. Calloway read every house on the Hall steps. At midnight every flame leaned south, and a stem of light rose from the sea.",
c185:"The Flower opened at noon, with no sound. At dusk the sea came over the wall, and Lantern Row went all the way under.",
c186:"The Saltmere dead held the stone, and the living held the dead, with Mrs Fenn's cards. The wall held all night. Then Crane lowered a saw.",
c187:"The Present rode the current south. Every saw stroke put out every light in the world for a breath, but Dad held the bow lamp lit.",
c188:"{N} told the Comptroller what Crane was doing. Her ship rammed, and the saw went to the bottom. Then Sallow warned him: when this is done, they'll want you.",
c189:"A root stair spirals up inside the hollow stem. {N} asked Dad to come, and hauled him over the gap Crane cut behind him.",
c190:"Forty steps from the top, Crane was cutting the vein. Dad stepped in front of the blade. Crane killed Dad, and {N} killed Crane.",
c191:"{N} closed the cuts and killed the heart's guards. Then he pushed the heart with everything he had, and it shut tighter.",
c192:"It won't open for one person. So {N} lit Dad's spare wick, held it still, and asked what it wanted. Something answered.",
c193:"The heart gives one seed at a time, only when asked. {N} sent word home: every shore must ask and give, tonight. Seren had seen grey ships with a cup on the sail.",
c194:"Every shore gave and Teo counted, but it stopped two-thirds up. Nobody had asked the white ships. {N} asked. They gave, and it was enough.",
c195:"The Bloom came to {N} and asked, the first thing it ever asked for. He gave it a share of his own light. By sunrise it had all grown back. The Tithe stood down.",
c196:"{N} carried Dad down the stem. A seed with a flame in it lit Dad's bow lamp, and Dad went into the sea under his own lamp.",
c197:"Home, and Mom on the quay. No book this time: the whole city swore the promise out loud. Tamsin tore up the Tithe's Book, and the kept light fought, lost, and went home.",
c198:"The lowest tide in two hundred years. The sums said the dead could go. Saltmere walked home, and Hester lay down on her own step.",
c199:"Bran made Hush a lamp out of a biscuit tin. Ulla went home, and Ashe offered a desk on the hill. Davy looked through his ring: {N} still has no line, and it scared him.",
c200:"Tamsin brought the oldest page, a bill of sale signed with the cup: balance owing. That night the Brim came up the Row, and their oldest killed {N} at the top of the Row, with Mom watching.",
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
    for(let i=first;i<done;i++){const c=C[i],t=(c.id==='ka7'&&s.P.flags&&s.P.flags.downed_ka7b1&&CH.ka7w)||CH[c.id];const nb=i===done-1&&P.logs&&P.logs.length?P.logs[P.logs.length-1]:'';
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
