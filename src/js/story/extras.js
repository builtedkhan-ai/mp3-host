
/* MEASURED — extra scenes slotted into the chapters.
   Witness reactions: if a watcher's bar filled (flag seen_<id>), they react now and remember later.
   Small choices: each sets a flag that changes a later scene. Insert points: after a battle id, or 'start' / 'end'. */
(function () {
  var A = window.ASC = window.ASC || {};
  A.extra = [

    /* ---------- SAL FINCH (chapter 8): she saw Mote in the lane, then sees the mark ---------- */
    {"ch": "c8", "after": "start", "steps": [{"if": "saw_a2_sal", "then": [{"bg": "city", "L": "me", "R": "a2_sal"}, ["nar", "Saturday. Mum sends me up past the tannery with a basket of pressed shirts. The last name on the list is a room over the yard. Sal Finch opens the door."], ["a2_sal", "Laundry. Good. On the chair."], ["nar", "She holds the money for the wash out over my hand. Then she doesn't let go of it."], {"if": "kit_blade", "then": [["nar", "She is looking at my palm. The mark is still there, faint and blue. A short bar with a long one across it. The grip of a sword."]]}, {"if": "kit_aegis", "then": [["nar", "My collar has come open. She is looking at my chest, where the shirt glows a little through the cloth. The shape of a shield."]]}, {"if": "kit_comet", "then": [["nar", "She is looking at my boots. The orange streaks up the leather haven't faded yet. Like the tail of something that fell."]]}, ["a2_sal", "I count money with my thumbs, love. I can count other things too."], ["a2_sal", "Thursday, in the lane. The boy in the mask did something the cutters will be telling their grandchildren about. Then it was gone. All but the mark."], ["me", "It's a burn. From the irons."], ["a2_sal", "Irons don't glow."], ["think", "She has the cashbox voice on. The one that has already decided."], ["a2_sal", "Here's how it is. Rook doesn't know. The crowd doesn't know. I know, and I'm the one who pays you."], ["me", "What do you want?"], ["a2_sal", "Nothing. That's what makes it expensive. You owe me one nothing. I'll tell you when I want it back."], ["nar", "She puts the coins in my hand. One more than the wash costs."], ["a2_sal", "That's for the walk. Again. And wear gloves to the vat, Mote."], {"set": {"sal_owed": 1}}, ["log", "Sal Finch knows who Mote is. She worked it out from the mark. She says she wants nothing. Nobody wants nothing."]]}]},

    /* ---------- SISTER AMA (chapter 3) ---------- */
    { ch: 'c3', after: 'c3b3', steps: [
      { if: 'seen_ama', then: [
        { bg: 'docks', L: 'me', R: 'ama' },
        ['nar', 'The cart is safe. Ama does not climb back onto it. She stands with one hand on the wheel and looks at my hands, not my face.'],
        ['ama', 'That was not one mote.'],
        ['me', 'It was a few.'],
        ['ama', 'It was a lot, {N}. I counted. I count pills for a living.'],
        ['think', 'There is nothing to say that is not a lie, so I say nothing.'],
        ['ama', "I'm not going to tell anyone. I want that clear before you start being frightened of me."],
        ['ama', 'But if it ever hurts, your hands, your chest, anything, you come to the clinic. Not to a doctor. To me.'],
        ['me', 'Does it hurt? When it grows?'],
        ['ama', "I don't know. Nobody's supposed to grow. So nobody's written it down."],
        ['log', 'Ama saw. She says she will keep it. I believe her, which is new.']
      ], else: [
        { bg: 'docks', L: 'me', R: 'ama' },
        ['ama', 'You aim like someone who practises.'],
        ['me', 'Culverts. You get used to throwing at things in the dark.'],
        ['ama', 'Hm.'],
        ['think', 'She lets it go. I watch her let it go, like setting down a cup.']
      ] }
    ] },
    { ch: 'c7', after: 'start', steps: [
      { if: 'seen_ama', then: [
        { bg: 'clinic', L: 'me', R: 'ama' },
        ['nar', 'There is a paper parcel on the step when I get home. Two tonics and a note in Ama\'s square hand.'],
        ['ama', '"For the boy who practises. Drink one if your hands shake after. Bring the bottle back. Bottles cost money."'],
        ['log', 'Ama left tonics. My hands do shake after. I did not tell her that.']
      ] }
    ] },
    { ch: 'c19', after: 'c19b1', steps: [
      { if: 'seen_ama', then: [
        { L: 'me', R: 'ama' },
        ['ama', 'You never came to the clinic. About your hands.'],
        ['me', 'They stopped shaking. Mostly.'],
        ['ama', 'Liar. Come tonight. I have been keeping a page for you since the docks.']
      ], else: [
        { L: 'me', R: 'ama' },
        ['ama', 'All this, and you never said a word. Not even to me.'],
        ['me', 'You would have had to keep it.'],
        ['ama', 'I keep a lot of things, {N}. I would have kept this.']
      ] }
    ] },

    /* ---------- INSPECTOR VARGA (chapter 5) ---------- */
    { ch: 'c5', after: 'c5b3', steps: [
      { if: 'seen_varga', then: [
        { bg: 'sewer', L: 'me', R: 'varga' },
        ['nar', 'The Inspector does not write anything down. That is the worst part. She just looks at the wall, where the light hit it, and counts the marks.'],
        ['varga', 'Two hundred and eleven punctures on the thing in Nine. I wondered what made them.'],
        ['varga', 'Now I have watched you make about forty.'],
        ['me', 'I can explain.'],
        ['varga', 'Please do not. If you explain, I have to write it down.'],
        ['nar', 'She takes out her notebook, writes one line, looks at it, and tears the page out. She folds it very small.'],
        ['varga', 'Go home, Mr Vey. Be ordinary for a while. You are bad at it, but try.'],
        ['log', 'Varga saw. She tore up the page. I do not know what she wrote. She kept it.']
      ], else: [
        { bg: 'sewer', L: 'me', R: 'varga' },
        ['varga', 'Thank you for the guiding. Your friend Bran hits very hard.'],
        ['me', 'He does.'],
        ['varga', 'And you throw very carefully. Good night, Mr Vey.'],
        ['think', 'Carefully. She chose that word. I hate how good she is at choosing words.']
      ] }
    ] },
    { ch: 'c11', after: 'c11b1', steps: [
      { if: 'seen_varga', then: [
        { L: 'me', R: 'varga' },
        ['varga', 'One more thing. I still have the page from Culvert Nine.'],
        ['varga', 'I have not shown it to anyone. I want you to know that I could have, every day since.'],
        ['me', 'Why didn\'t you?'],
        ['varga', 'Because I wanted to know what you would do with it first. Now I know. You saved a market.']
      ] }
    ] },

    /* ---------- LIEUTENANT VASSE (chapter 9) ---------- */
    { ch: 'c9', after: 'c9b2', steps: [
      { if: 'seen_corin', then: [
        { L: 'me', R: 'corin' },
        ['nar', 'Lieutenant Vasse climbs down from the ledge. He is not angry. He walks the steps slowly, looking at the scorch marks one by one.'],
        ['corin', 'That was not an E-minus throw. That was not a D throw.'],
        ['me', 'I got lucky.'],
        ['corin', 'Luck is not that tidy.'],
        ['corin', 'I will put it in my report. Exactly as I saw it. That is my job.'],
        ['think', 'He says it the way you say the time. No threat in it at all. That is worse.'],
        { set: { corinReport: 1 } }
      ], else: [
        { L: 'me', R: 'corin' },
        ['corin', 'Adequate. You held your step.'],
        ['think', 'Adequate. I have never been so happy to be adequate.']
      ] }
    ] },
    { ch: 'c12', after: 'c12b3', steps: [
      { if: 'corinReport', then: [
        { L: 'me', R: 'corin' },
        ['corin', 'I wrote you up after the culvert steps. Twice. Nobody answered.'],
        ['corin', 'I thought the Registry lost it. Now I think somebody read it very carefully.']
      ] }
    ] },
    { ch: 'c13', after: 'c13b1', steps: [
      { if: 'corinReport', then: [
        ['nar', 'Calloway turns one page in the file. A Warden form, filled out in very neat writing.'],
        ['calloway', 'We also have an observation from a Lieutenant of the Wardens. Culvert steps. He describes the throws as "tidy". I find that a remarkable word.'],
        ['think', 'Corin wrote the truth. It is still being used to drown me. Both of those things are true.']
      ] }
    ] },

    /* ---------- MAREN (chapter 19) ---------- */
    { ch: 'c19', after: 'c19b2', steps: [
      { if: 'seen_maren', then: [
        { L: 'me', R: 'maren' },
        ['nar', 'Mum sits on an upturned crate. She does not say anything for long enough that I start to count.'],
        ['maren', 'Your hands were always warm. Even in winter. I thought it was a fever, at first.'],
        ['me', 'How long have you known?'],
        ['maren', 'Since the cough. The night the candle went out and the room stayed lit.'],
        ['me', 'You never said.'],
        ['maren', 'You never said either. I thought you would, when you were ready. You were taking your time.'],
        ['maren', 'Come here. No, closer. You smell like smoke. You always smell like smoke now.'],
        { set: { marenKnew: 1 } }
      ], else: [
        { L: 'me', R: 'maren' },
        ['maren', 'You were very careful just now. Single shots.'],
        ['me', 'I was trying not to frighten you.'],
        ['maren', 'You do not frighten me, {N}. Being careful frightens me. Your father was careful.']
      ] }
    ] },
    { ch: 'c24', after: 'end', steps: [
      { if: 'marenKnew', then: [
        { L: 'me', R: 'maren' },
        ['maren', 'Show me. Properly. Nobody is watching but me.'],
        ['nar', 'So I do. One mote, then a hundred, turning slowly over the yard like dust in a window. She watches all of it.'],
        ['maren', 'That is what you were hiding. All that time. That?'],
        ['me', 'That.'],
        ['maren', 'It is beautiful, {N}. You should have shown me years ago.']
      ], else: [
        { L: 'me', R: 'maren' },
        ['maren', 'Will you show me one day? When it is quiet?'],
        ['me', 'It is quiet now.'],
        ['maren', 'Then not now. I want to be ready. I want to be sitting down.']
      ] }
    ] },

    /* ---------- SMALL CHOICES ---------- */
    // Bran's bread (c2) → c19
    { ch: 'c2', after: 'end', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      ['nar', 'End of shift. Bran breaks the heel off his loaf and holds it out without looking at me.'],
      { choice: [
        { t: 'Take the bread.', set: { breadBran: 1 }, steps: [['me', 'Thanks.'], ['bran', 'It is old. Don\'t thank old bread.']] },
        { t: 'Say you\'re not hungry.', steps: [['me', 'I ate.'], ['bran', 'You did not. Suit yourself.'], ['nar', 'He eats it himself, slowly, as if making a point.']] }
      ] }
    ] },
    { ch: 'c19', after: 'c19b3', steps: [
      { L: 'me', R: 'bran' },
      { if: 'breadBran', then: [
        ['bran', 'Here.'],
        ['nar', 'He holds out the heel of a loaf. Same as the first week. Same way, not looking.'],
        ['bran', 'You took it then. You can take it now. Some things should stay the same.']
      ], else: [
        ['bran', 'Eat something. You never take anything. Not even bread.'],
        ['me', 'I take things.'],
        ['bran', 'Name one.'],
        ['think', 'I cannot. He nods, like that proves it.']
      ] }
    ] },

    // Wex's rumour sheet (c3) → c10
    { ch: 'c3', after: 'start', steps: [
      { L: 'me', R: 'wex' },
      ['wex', 'Rumour sheet. Two pence. Ghosts, fights, who owes who. All true, or your money back.'],
      { choice: [
        { t: 'Buy one. Two pence.', set: { wexBought: 1 }, steps: [['wex', 'A man of taste. Page two is mostly made up. Page one is gold.']] },
        { t: 'Keep your money.', steps: [['wex', 'Your loss. There is a bit about you on page three.'], ['me', 'There is not.'], ['wex', 'Not yet.']] }
      ] }
    ] },
    { ch: 'c10', after: 'start', steps: [
      { L: 'me', R: 'wex' },
      { if: 'wexBought', then: [
        ['wex', 'My first customer. Market price for you today: free. Tell no one.'],
        ['nar', 'He pushes a paper twist of roasted chickpeas into my hand. He has never given anyone anything for free.']
      ], else: [
        ['wex', 'Two pence, Vey. Still. Some of us remember who never bought a sheet.']
      ] }
    ] },

    // Rent ahead (c7) → c19
    { ch: 'c7', after: 'end', steps: [
      { bg: 'room', L: 'me', R: 'odile' },
      ['nar', 'Friday\'s purse is still in my coat. More than the rent. More than I have ever held. Odile is on the stairs with her ledger.'],
      { choice: [
        { t: 'Pay Odile all of it. Rent ahead.', set: { paidOdile: 1 }, steps: [['odile', 'All of it? This is three weeks.'], ['me', 'Then we are three weeks ahead.'], ['nar', 'She writes it down slowly, like she wants to remember the date.']] },
        { t: 'Pay this week. Keep the rest.', steps: [{ gain: { gold: 60 } }, ['odile', 'This week. Good.'], ['nar', 'The rest stays in my coat. It is heavy in a way coins usually are not.']] }
      ] }
    ] },
    { ch: 'c19', after: 'end', steps: [
      { if: 'paidOdile', then: [
        { L: 'me', R: 'odile' },
        ['odile', 'Here. Do not argue.'],
        ['nar', 'An envelope. Inside, the three weeks of rent I paid early, every coin, wrapped in a page from her ledger.'],
        ['odile', 'I never spent it. A boy pays three weeks ahead, he is planning to leave. I kept it for when you came back.'],
        { gain: { gold: 300 } }
      ] }
    ] },

    // Isolde: why fight (c8) → c20
    { ch: 'c8', after: 'end', steps: [
      { bg: 'mine', L: 'me', R: 'isolde' },
      ['isolde', 'Last question for tonight. Why do you fight? Not the money. Under the money.'],
      { choice: [
        { t: '"For Pia. So she has a choice I didn\'t."', set: { whyPia: 1 }, steps: [['isolde', 'Good. That will hold when you are tired.']] },
        { t: '"Because I can. Because it feels like breathing."', set: { whyMe: 1 }, steps: [['isolde', 'Honest. Be careful with that one. It is hungry.']] }
      ] }
    ] },
    { ch: 'c20', after: 'c20b1', steps: [
      { L: 'me', R: 'isolde' },
      { if: 'whyPia', then: [
        ['isolde', 'You said you fight for your sister. She is three streets away. Do not forget why you are here.']
      ], else: [
        ['isolde', 'You said it feels like breathing. Then breathe. But stop when I tell you.']
      ] }
    ] },

    // Vargas tea (c11) → c21
    { ch: 'c11', after: 'end', steps: [
      { bg: 'office', L: 'me', R: 'varga' },
      ['nar', 'Varga pours a second cup and pushes it across the desk. It is the expensive tea. She does not say so.'],
      { choice: [
        { t: 'Drink it.', set: { vargaTea: 1 }, steps: [['varga', 'Good. People who drink my tea usually come back.']] },
        { t: 'Leave it. You don\'t trust the Registry.', steps: [['varga', 'Sensible. It is very good tea, though.']] }
      ] }
    ] },
    { ch: 'c21', after: 'start', steps: [
      { L: 'me', R: 'varga' },
      { if: 'vargaTea', then: [
        ['varga', 'I brought the tea. The good one. If we are going to argue with Calloway, we do it warm.']
      ], else: [
        ['varga', 'I would offer you tea, but you never drink it. Let us go and be cold together.']
      ] }
    ] },

    // Teo's rations (c14) → c22
    { ch: 'c14', after: 'end', steps: [
      { bg: 'wall', L: 'me', R: 'teo' },
      ['nar', 'Storm rations. Half a biscuit each. Teo has already eaten his and is looking at the wall like it owes him something.'],
      { choice: [
        { t: 'Give Teo half of yours.', set: { sharedTeo: 1 }, steps: [['teo', 'You are an idiot. Thank you.']] },
        { t: 'Eat it. You need it too.', steps: [['think', 'I eat it slowly. Teo does not look. He is very polite about not looking.']] }
      ] }
    ] },
    { ch: 'c22', after: 'c22b1', steps: [
      { L: 'me', R: 'teo' },
      { if: 'sharedTeo', then: [
        ['teo', 'Behind you. Got it.'],
        ['nar', 'Something big comes up out of the water at my back. Teo is already there. He has been standing there the whole time, I think.'],
        ['teo', 'Half a biscuit. Now we are even.']
      ], else: [
        ['teo', 'Watch your back, Vey. I am watching mine.']
      ] }
    ] },

    // Hanne in the seam (c16) → c18
    { ch: 'c16', after: 'c16b2', steps: [
      { L: 'me', R: 'hanne' },
      ['nar', 'Hanne is down. Not badly. Her ankle is wrong and the water is rising, and the others are already moving on.'],
      { choice: [
        { t: 'Carry her.', set: { carriedHanne: 1 }, steps: [['hanne', 'Put me down. I am heavy.'], ['me', 'You are not.'], ['hanne', 'Liar. Keep going.']] },
        { t: 'Give her your arm and keep pace.', steps: [['hanne', 'Fine. Do not slow down for me.'], ['think', 'I slow down anyway. She notices. She does not say anything.']] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { L: 'me', R: 'hanne' },
      { if: 'carriedHanne', then: [
        ['hanne', 'My ankle is better. I am telling you because you carried me, and that makes it partly your ankle.']
      ], else: [
        ['hanne', 'Ankle is fine. Do not ask again.']
      ] }
    ] },

    // Last words to Calloway (c21) → c24
    { ch: 'c21', after: 'c21b3', steps: [
      { L: 'me', R: 'calloway' },
      ['calloway', 'You think I am the villain of this, Mr Vey. I would like to know, before the water comes. Am I?'],
      { choice: [
        { t: '"No. You were wrong. That is different."', set: { callowayKind: 1 }, steps: [['calloway', 'That is a kinder answer than I expected. I will think about it.']] },
        { t: '"You sent people to the wall for growing."', steps: [['calloway', 'Yes. I did. I would like that written down accurately, at least.']] }
      ] }
    ] },
    { ch: 'c24', after: 'c24b1', steps: [
      { if: 'callowayKind', then: [
        ['nar', 'A letter comes, months later, on Registry paper with the crest cut off. One line, in a very tidy hand.'],
        ['calloway', '"You said I was wrong, not wicked. I have been trying to deserve the difference."']
      ] }
    ] },

    /* ================= THEY NOTICE =================
       People who watch him fight work out that an E-rank should throw one mote. Each asks; each answer
       is remembered. 'heat' makes watchers in battle notice faster; trusted people cover for him. */

    // Bran, Culvert Nine: two motes from one hand
    { ch: 'c4', after: 'c4b1', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      ['nar', 'Bran waits until the last slurry stops twitching. Then he sits on the walkway, unwraps his knee and wraps it again, tighter, which is what he does instead of talking.'],
      ['bran', "Odile's slate says E. Says one mote."],
      ['me', "The slate's old."],
      ['bran', 'Slate is a week old. I read it Thursday.'],
      ['bran', 'Tonight you put two in the air. Same hand. Same breath. I was watching the hand.'],
      ['think', 'He was a Warden. Wardens watch hands for a living. I forgot that, which was stupid.'],
      { choice: [
        { t: '"Trick of the light down here. You saw one twice."', set: { bran_doubt: 1 }, add: { heat: 1 }, note: 'Bran did not believe you. He will remember the lie.', steps: [
          ['bran', 'I have a bad knee. Not bad eyes.'],
          ['bran', 'Lie to me better than that, or do not bother.']] },
        { t: '"I don\'t know how. It started after the Measurement Hall."', set: { t_bran: 1 }, note: 'Bran knows. He will cover for you.', steps: [
          ['nar', 'He looks at me for a long time. Then he takes an onion out of his coat, looks at it, and puts it back.'],
          ['bran', 'Then here is how it goes. When there are people, you throw one. When it is us, throw what you like.'],
          ['bran', 'And you do not tell Odile. Odile tells insurers. Insurers tell everybody.']] },
        { t: '"Sixty-forty doesn\'t buy questions."', set: { bran_quiet: 1 }, note: 'Bran lets it drop. For now.', steps: [
          ['nar', 'He laughs once, like a door closing.'],
          ['bran', 'Fair.'],
          ['bran', 'But the forty is yours. So if Wardens come asking, the forty answers.']] }
      ] }
    ] },
    { ch: 'c8', after: 'start', steps: [
      { L: 'me', R: 'bran' },
      { if: 't_bran', then: [
        ['bran', 'The pit woman watches hands too. Throw one till she looks away.'],
        ['me', 'And if she doesn\'t look away?'],
        ['bran', 'Then throw one very well.']
      ], else: [
        { if: 'bran_doubt', then: [
          ['bran', 'Still seeing double down there? Me, I mean. My eyes.'],
          ['think', 'He says it lightly. He does not mean it lightly.'],
          ['bran', 'Watch yourself with the pit woman. She counts.']
        ], else: [
          ['bran', 'The forty has a question tonight. The forty wants to know if you are all right.'],
          ['me', "I'm fine."],
          ['bran', 'Forty says that a lot.']
        ] }
      ] }
    ] },

    // Inspector Varga, Paperwork: the file says one mote
    { ch: 'c5', after: 'c5b1', steps: [
      { bg: 'sewer', L: 'me', R: 'varga' },
      ['nar', 'Inspector Varga has a folder under her arm. The tab has my name on it, typed, not written. Somebody had to find a typewriter for me.'],
      ['varga', 'Measured at the Hall: zero point nine. One mote per cast, intermittent. The proctor wrote "intermittent" twice. Unkind of him.'],
      ['varga', 'I watched that culvert. You threw two.'],
      ['varga', 'Answer carefully. I will know if you answer a different question from the one I asked.'],
      { choice: [
        { t: '"That was Bran. Stone-skin throws."', set: { varga_lie: 1 }, add: { heat: 2 }, note: 'Varga caught the lie. Watchers will notice you faster now.', steps: [
          ['varga', 'Stone-skin does not throw. Stone-skin is a sort of very confident wall.'],
          ['varga', 'That is your first lie to me. I collect them. Do not give me a set.']] },
        { t: '"Then measure me again. Today."', set: { varga_bold: 1 }, add: { heat: 1 }, note: 'Varga is intrigued. Intrigued is dangerous.', steps: [
          ['varga', 'The Hall is booked until spring. Which you knew.'],
          ['varga', "Or you didn't, and you really are that sure of yourself. I can't decide which is worse."]] },
        { t: '"Echo. Motes skip on wet brick. Ask any culvert crew."', set: { varga_fooled: 1 }, note: 'She bought it. For now.', steps: [
          ['nar', 'She opens the folder, closes it, and looks at the wet brick for a long moment.'],
          ['varga', 'Motes do skip on wet stone. It is in the Authority manual. Page forty.'],
          ['varga', 'Annoying. Plausible. Annoyingly plausible.']] },
        { t: 'Say nothing, and wait for the real question.', set: { varga_respect: 1 }, note: 'Varga respects that. She will be fair, not kind.', steps: [
          ['nar', 'The drip from the ceiling counts eleven before she speaks.'],
          ['varga', 'Good. Most people fill a silence with something I can use.'],
          ['varga', 'Here is the real question. Are you dangerous?'],
          ['me', 'Not to anyone who leaves me alone.'],
          ['varga', 'That is either very reassuring or the opposite. I will decide later.']] }
      ] }
    ] },
    { ch: 'c11', after: 'start', steps: [
      { L: 'me', R: 'varga' },
      { if: 'varga_fooled', then: [
        ['varga', 'Page forty. I reread it. Motes skip on wet stone.'],
        ['varga', 'They do not skip upward. They do not turn corners. And they do not come back for a second go.'],
        ['varga', 'You read the manual before you lied to me. So you planned it. I liked you better when I thought you were lucky.'],
        { add: { heat: 1 } }
      ], else: [
        { if: 'varga_lie', then: [
          ['varga', 'Stone-skin. You told me stone-skin. I wrote it down, in case you ever want it back.']
        ], else: [
          { if: 'varga_respect', then: [
            ['varga', 'You told me you were not dangerous to anyone who left you alone.'],
            ['varga', 'I have been checking. So far, nobody has left you alone. I am starting to think that is the city\'s fault.']
          ], else: [
            ['varga', 'The Hall had a cancellation last week. I did not book you.'],
            ['varga', 'I want you to know I thought about it for an entire afternoon.']
          ] }
        ] }
      ] }
    ] },

    // Isolde, Practice: two last week, three tonight
    { ch: 'c8', after: 'c8b1', steps: [
      { bg: 'pit', L: 'me', R: 'isolde' },
      ['nar', 'Isolde Thray towels off her neck and does not stop looking at me while she does it.'],
      ['isolde', 'At the Tally you threw two. Tonight, three.'],
      ['isolde', 'That is not getting better. Better is slow and ugly. I would know, I have done it for eleven years.'],
      ['isolde', 'You are not getting better. You are getting more.'],
      { choice: [
        { t: '"I practise."', set: { isolde_cold: 1 }, add: { heat: 1 }, note: 'Isolde thinks you are hiding something. She is right.', steps: [
          ['isolde', 'Everyone practises. Practice makes your two better. It does not make a third.'],
          ['isolde', 'Keep it, then. In the pit a secret is just extra weight. You will see.']] },
        { t: '"I don\'t know why it\'s happening. Does that frighten you?"', set: { t_isolde: 1, drills: 1 }, note: 'Isolde wants to see how far it goes. Her drills: +5% attack.', steps: [
          ['isolde', 'Frighten me. Thray women wrestle bulls at weddings.'],
          ['nar', 'She thinks about it anyway. I watch her think, which is like watching someone weigh a coin.'],
          ['isolde', 'It interests me. Next month you will throw four. I want to be standing in front of it when you do.']] },
        { t: '"You were counting motes mid-fight? Then you weren\'t watching my feet."', set: { isolde_spar: 1, drills: 1 }, note: 'You turned it into a lesson. Her drills: +5% attack.', steps: [
          ['nar', 'She opens her mouth, shuts it, and looks at my feet as if they have been rude to her.'],
          ['isolde', '...Huh.'],
          ['isolde', 'Again. This time I watch your feet, and you tell me nothing at all.']] }
      ] }
    ] },
    { ch: 'c20', after: 'start', steps: [
      { L: 'me', R: 'isolde' },
      { if: 't_isolde', then: [
        ['isolde', 'Eight. I counted eight last night, from the gallery.'],
        ['isolde', 'I said I wanted to stand in front of it. I was wrong. Behind you is the better seat.']
      ], else: [
        { if: 'isolde_spar', then: [
          ['isolde', 'I am still watching your feet. They are much better. Everything above them is ridiculous.']
        ], else: [
          ['isolde', 'You never told me. That is fine. The whole city is telling me now.']
        ] }
      ] }
    ] },

    // Wex, Market Day: five darts from an E
    { ch: 'c10', after: 'c10b1', steps: [
      { bg: 'market', L: 'me', R: 'wex' },
      ['wex', 'Five.'],
      ['me', 'Five what?'],
      ['wex', 'Darts. You threw five. All at once. I was under the fish stall, I had a very good view, and also fish.'],
      ['wex', 'You know what that is? That is a story. People pay for stories. "Five-Dart Vey, the E-rank." I could do posters.'],
      { choice: [
        { t: '"Sell it and I stop buying from you."', set: { wex_quiet: 1 }, note: 'Wex keeps quiet. String just got more expensive.', steps: [
          ['wex', 'That is a threat. You are terrible at threats, your eyebrows apologise.'],
          ['wex', 'Fine. Not for sale. But string is going up a copper.']] },
        { t: '"Sell it. Nobody will believe you."', set: { wex_sold: 1 }, add: { heat: 1 }, note: 'Wex is selling the story. Watchers will be sharper.', steps: [
          ['wex', 'Nobody believes anything. That is why it sells.'],
          ['think', 'He is already counting on his fingers. I have made a mistake, and it is fourteen years old.']] },
        { t: '"Is it worth more as a secret?"', set: { wex_paid: 1 }, note: 'Wex worked out a secret is worth more. He will keep it.', steps: [
          ['nar', 'Wex goes very still. It is the stillness of a businessman meeting a better idea.'],
          ['wex', 'A story you sell once. A secret you sell... no, you keep a secret. You keep it and it keeps going up.'],
          ['wex', 'Done. I am an investor now. Do not die, it would ruin me.']] }
      ] }
    ] },
    { ch: 'c19', after: 'start', steps: [
      { L: 'me', R: 'wex' },
      { if: 'wex_sold', then: [
        ['nar', 'Someone has chalked FIVE-DART VEY on the side of the bakery. Someone else has corrected it to EIGHT.'],
        ['wex', 'Not me. Not the second one. The second one is plagiarism.']
      ], else: [
        { if: 'wex_paid', then: [
          ['wex', 'My investment is doing very well. Everyone in Lantern Row is talking about you, and none of it came from me.'],
          ['wex', 'Which means my secret is now worth nothing. I would like that noted. I held.']
        ], else: [
          ['wex', 'Never sold it. Want you to know. String is still up a copper, though. That is just the economy.']
        ] }
      ] }
    ] },

    // Pia, The Archive: lights in his sleep
    { ch: 'c12', after: 'start', steps: [
      { bg: 'room', L: 'me', R: 'pia' },
      ['pia', 'You do the thing with your hands in your sleep now.'],
      ['me', 'What thing?'],
      ['pia', 'Little lights. Over the blanket. I counted nine. Mum did not see. I put a sock on it.'],
      ['me', 'On the lights?'],
      ['pia', 'On your hand. It did not help. The sock has a hole now.'],
      { choice: [
        { t: '"Go back to sleep, Pia."', set: { pia_shut: 1 }, note: 'Pia will find out anyway. She always does.', steps: [
          ['pia', 'It is breakfast. I am twelve, not stupid.'],
          ['think', 'She eats her bread looking at my hands. She does not ask again. That is worse.']] },
        { t: '"It\'s a secret. Can you keep one?"', set: { t_pia: 1 }, note: 'Pia is keeping your secret. She is very good at it.', steps: [
          ['pia', 'I have kept forty. You do not know about thirty-nine of them.'],
          ['me', 'What is the fortieth?'],
          ['pia', 'Wex likes Hanne\'s cousin. That one was free.']] },
        { t: '"Nine? Were they in a ring, or a line?"', set: { pia_ring: 1 }, note: 'Pia noticed something you never saw.', steps: [
          ['nar', 'She looks pleased to be asked properly.'],
          ['pia', 'A ring. Then a line. Then they all pointed at the window.'],
          ['me', 'At what?'],
          ['pia', 'The Registry tower. You can see it from your bed if you are lying wrong, which you were.'],
          ['think', 'The Registry is where they decide what people are. Even asleep, my hands knew where to look.']] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { L: 'me', R: 'pia' },
      { if: 'pia_ring', then: [
        ['pia', 'They pointed at the tower again last night. Then they pointed at the docks. They are changing their mind.'],
        ['think', 'I have not told her about the docks. Nobody has.']
      ], else: [
        { if: 't_pia', then: [
          ['pia', 'Secret is still kept. I have upgraded the sock. It is two socks now.']
        ], else: [
          ['pia', 'I know what you do at night. I am not telling you how I know. That is my secret now.']
        ] }
      ] }
    ] },

    // Teo, Fraud Company: one E to another
    { ch: 'c15', after: 'c15b1', steps: [
      { bg: 'seam', L: 'me', R: 'teo' },
      ['nar', 'Teo has been quiet since the lance. He walks beside me with his papers in his fist, the ones with the big E on the front.'],
      ['teo', 'We are both E.'],
      ['teo', 'I throw one spark and pray it lands. You threw something that went through three of them and a wall.'],
      ['teo', 'So I need to ask. Is it something you did? Something I could do?'],
      { choice: [
        { t: '"It grew. I don\'t know why. I don\'t know if it will for you."', set: { t_teo: 1 }, note: 'Teo knows. It hurt him. He is still with you.', steps: [
          ['teo', '...Okay.'],
          ['teo', 'I hate that. Thank you for not lying to me.']] },
        { t: '"Fraud Company, right? I\'m just the biggest fraud."', set: { teo_hurt: 1 }, add: { heat: 1 }, note: 'Teo saw the dodge. He tells Hanne you are hiding things.', steps: [
          ['nar', 'He laughs. Then he stops.'],
          ['teo', 'Do not do that. Do not make it a joke when I asked you properly.']] },
        { t: '"The Registry measured me wrong. Maybe it measured you wrong too."', set: { teo_hope: 1 }, note: 'You gave Teo hope. Be careful with it.', steps: [
          ['teo', 'Do not.'],
          ['nar', 'He looks at the E on his papers as if he has never read it before.'],
          ['teo', '...Can you say it again? Slower?']] }
      ] }
    ] },
    { ch: 'c16', after: 'start', steps: [
      { L: 'me', R: 'teo' },
      { if: 'teo_hope', then: [
        ['teo', 'I practised all night. Still one spark.'],
        ['teo', 'But it was a very confident spark. I think that counts for something.']
      ], else: [
        { if: 'teo_hurt', then: [
          ['teo', 'Hanne asked why I am quiet. I said you are a fraud. She said we all are. It did not help.']
        ], else: [
          ['teo', 'I am not angry. I want you to know that before we go in. I am just doing maths about my life.']
        ] }
      ] }
    ] }
  ];
})();


