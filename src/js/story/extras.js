
/* MEASURED — extra scenes slotted into the chapters.
   Witness reactions: if a watcher's bar filled (flag seen_<id>), they react now and remember later.
   Small choices: each sets a flag that changes a later scene. Insert points: after a battle id, or 'start' / 'end'. */
(function () {
  var A = window.ASC = window.ASC || {};
  A.extra = [

    /* ---------- SAL FINCH (chapter 8): she saw Mote in the lane, then sees the mark ---------- */
    {"ch": "c8", "after": "start", "steps": [{"if": "saw_a2_sal", "then": [{"bg": "city", "L": "me", "R": "a2_sal"}, ["nar", "Saturday. Mom sends {N} up past the tannery with a basket of clean shirts. The last name on the list is a room over the yard. Sal Finch opens the door."], ["a2_sal", "Laundry. Good. On the chair."], ["nar", "She holds the money out over his hand. Then she doesn't let go of it."], {"if": "kit_blade", "then": [["nar", "She's staring at his palm. The mark is still there, faint and blue. The shape of a sword handle."]]}, {"if": "kit_aegis", "then": [["nar", "His collar is open. She's staring at his chest, where a little light glows through the shirt. The shape of a shield."]]}, {"if": "kit_comet", "then": [["nar", "She's staring at his boots. The orange streaks up the leather haven't faded yet. Like the tail of a falling star."]]}, ["a2_sal", "I count money with my thumbs, love. I can count other things too."], ["a2_sal", "Friday, in the lane. The boy in the mask did something those thugs will tell their grandkids about. Then he walked me to the safe like nothing happened. All but the mark."], ["me", "It's a burn. From the irons."], ["a2_sal", "Irons don't glow."], ["think", "She's using her money voice. The one that's already made up its mind."], ["a2_sal", "Here's how it is. Slake doesn't know. The crowd doesn't know. I know, and I'm the one who pays you."], ["me", "What do you want?"], ["a2_sal", "Nothing. That's what makes it expensive. You owe me one favour. I'll tell you when I want it."], ["nar", "She drops the coins in his hand. One more than the wash costs."], ["a2_sal", "That's for the walk. Again. And wear gloves to the vat, Mote."], {"set": {"sal_owed": 1}}, ["log", "Sal Finch knows I'm Mote. She figured it out from the mark. She says she wants nothing. Nobody wants nothing."]]}]},

    /* ---------- SISTER AMA (chapter 3) ---------- */
    { ch: 'c3', after: 'c3b3', steps: [
      { if: 'seen_ama', then: [
        { bg: 'docks', L: 'me', R: 'ama' },
        ['nar', "The line is safe. Nobody ran. Ama stands at the front of it with one hand on her bag and looks at his hands, not his face."],
        ['ama', "That wasn't one spark. Not later on."],
        ['me', 'It was a few.'],
        ['ama', 'It was a lot, {N}. I counted. I count pills for a living.'],
        { ask: 'ama' },
        ['think', "Anything I say would be a lie. So I say nothing."],
        ['ama', "I'm not telling anyone. Bottles first. Then we talk, at the clinic."],
        ['ama', 'But if it ever hurts, your hands, your chest, anything, you come to the clinic. Not to a doctor. To me.'],
        ['me', 'Does it hurt? When it grows?'],
        ['ama', "I don't know. Nobody's supposed to grow. So nobody ever wrote it down."],
        ['log', "Ama saw. She counted. She hasn't said what she'll do about it yet."]
      ], else: [
        { bg: 'docks', L: 'me', R: 'ama' },
        ['ama', 'You aim like someone who practises.'],
        ['me', "Sewers. You get used to throwing at stuff in the dark."],
        ['ama', 'Hm.'],
        ['think', "She drops it. I watch her drop it, like putting down a cup."]
      ] }
    ] },
    { ch: 'c7', after: 'start', steps: [
      { if: 'seen_ama', then: [
        { bg: 'clinic', L: 'me', R: 'ama' },
        ['nar', "There's a paper parcel on the step when {N} gets home. Two potions and a note in Ama's neat writing."],
        ['ama', '"For the boy who practises. Drink one if your hands shake after. Bring the bottle back. Bottles cost money."'],
        ['log', "Ama left potions. My hands do shake after. I never told her that."]
      ] }
    ] },
    { ch: 'c19', after: 'c19b1', steps: [
      { if: 'seen_ama', then: [
        { L: 'me', R: 'ama' },
        ['ama', 'You never came to the clinic. About your hands.'],
        ['me', 'They stopped shaking. Mostly.'],
        ['ama', "Liar. Come tonight. I've kept a page in my notes for you since the docks."]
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
        ['nar', "The Inspector doesn't write anything down. That's the worst part. She just looks at the wall where the sparks hit, and counts the marks."],
        ['varga', "Two hundred and eleven holes in the thing in Culvert Nine. I wondered what made them."],
        ['varga', "Now I've watched you make about forty."],
        { ask: 'varga' },
        ['me', 'I can explain.'],
        ['varga', "Please don't. If you explain, I have to write it down."],
        ['nar', "She takes out her notebook, writes one line, looks at it, and tears the page out. She folds it up very small."],
        ['varga', "Go home, Mr Vey. Be normal for a while. You're bad at it, but try."],
        ['log', "Varga saw. She tore out the page. I don't know what she wrote. She kept it."]
      ], else: [
        { bg: 'sewer', L: 'me', R: 'varga' },
        ['varga', "Thanks for the tour. Your friend Bran hits very hard."],
        ['me', 'He does.'],
        ['varga', 'And you throw very carefully. Good night, Mr Vey.'],
        ['think', "Carefully. She picked that word on purpose. I hate how good she is at words."]
      ] }
    ] },
    { ch: 'c11', after: 'c11b1', steps: [
      { if: 'seen_varga', then: [
        { L: 'me', R: 'varga' },
        ['varga', 'One more thing. I still have the page from Culvert Nine.'],
        ['varga', "I haven't shown it to anyone. I want you to know I could have, any day."],
        ['me', 'Why didn\'t you?'],
        ['varga', "Because I wanted to see what you'd do first. Now I know. You saved a market."]
      ] }
    ] },

    /* ---------- LIEUTENANT VASSE (chapter 9) ---------- */
    { ch: 'c9', after: 'c9b2', steps: [
      { if: 'seen_corin', then: [
        { L: 'me', R: 'corin' },
        ['nar', 'Lieutenant Vasse climbs down from the ledge. He is not angry. He walks the steps slowly, looking at the scorch marks one by one.'],
        ['corin', "That wasn't an E-minus throw. That wasn't even a D throw."],
        ['me', 'I got lucky.'],
        ['corin', "Luck isn't that neat."],
        { ask: 'corin' },
        ['corin', "I'll put it in my report. Exactly as I saw it. That's my job."],
        ['think', "He says it like he's telling the time. No threat at all. That's worse."],
        { set: { corinReport: 1 } }
      ], else: [
        { L: 'me', R: 'corin' },
        ['corin', 'Adequate. You held your step.'],
        ['think', "\"Adequate.\" I've never been so happy to be adequate."]
      ] }
    ] },
    { ch: 'c12', after: 'c12b3', steps: [
      { if: 'corinReport', then: [
        { L: 'me', R: 'corin' },
        ['corin', 'I wrote you up after the Fishgate steps. Twice. Nobody answered.'],
        ['corin', "I thought the Registry lost it. Now I think someone read it very carefully."]
      ] }
    ] },
    { ch: 'c13', after: 'c13b1', steps: [
      { if: 'corinReport', then: [
        ['nar', "Calloway turns a page in the file. A soldier's report, in very neat writing."],
        ['calloway', "We also have a report from a Registry lieutenant. The Fishgate steps. He calls the throws \"neat\". Interesting word choice."],
        ['think', "Corin wrote the truth. And they're using it to sink me. Both of those are true."]
      ] }
    ] },

    /* ---------- MAREN (chapter 19) ---------- */
    { ch: 'c19', after: 'c19b2', steps: [
      { if: 'seen_maren', then: [
        { L: 'me', R: 'maren' },
        ['nar', "Mom sits on an upside-down crate. She's quiet for so long that {N} starts counting."],
        ['maren', "Your hands were always warm. Even in winter. At first I thought it was a fever."],
        ['me', 'How long did you know? Before the court, I mean.'],
        ['maren', "Since my cough got bad. The night the candle went out and the room stayed lit."],
        ['me', 'You never said.'],
        ['maren', "You never said either. I thought you'd tell me when you were ready. In the end I heard it from a judge."],
        { ask: 'maren' },
        ['maren', 'Come here. No, closer. You smell like smoke. You always smell like smoke now.'],
        { set: { marenKnew: 1 } }
      ], else: [
        { L: 'me', R: 'maren' },
        ['maren', "You held back at first. One spark at a time. Then you stopped holding back."],
        ['me', "I was trying not to scare you."],
        ['maren', "You don't scare me, {N}. Careful scares me. Your father was careful."]
      ] }
    ] },
    { ch: 'c24', after: 'end', steps: [
      { if: 'marenKnew', then: [
        { L: 'me', R: 'maren' },
        ['maren', "Show me again. Slowly. Nobody's watching but me."],
        ['nar', "So he does. One spark, then a hundred, slowly swirling over the yard like dust in sunlight. She watches every one."],
        ['maren', "In the yard it was all fire and pegs. I never got to look. That's what you were hiding? All that time?"],
        ['me', 'That.'],
        ['maren', "It's beautiful, {N}. You should've shown me years ago."]
      ], else: [
        { L: 'me', R: 'maren' },
        ['maren', 'Will you show me again one day? Not like the yard. When it is quiet?'],
        ['me', "It's quiet now."],
        ['maren', 'Then not now. I want to be ready. I want to be sitting down.']
      ] }
    ] },

    /* ---------- SMALL CHOICES ---------- */
    // Bran's bread (c2) → c19
    { ch: 'c2', after: 'end', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      ['nar', "End of shift. Bran breaks the end off his loaf and holds it out without looking."],
      { choice: [
        { t: 'Take the bread.', set: { breadBran: 1 }, steps: [['me', 'Thanks.'], ['bran', "It's old. Don't thank old bread."]] },
        { t: 'Say you\'re not hungry.', steps: [['me', 'I ate.'], ['bran', "You didn't. Suit yourself."], ['nar', "He eats it himself, slowly, like he's making a point."]] }
      ] }
    ] },
    { ch: 'c19', after: 'c19b3', steps: [
      { L: 'me', R: 'bran' },
      { if: 'breadBran', then: [
        ['bran', 'Here.'],
        ['nar', "He holds out the end of a loaf. Same as the first week. Same way, not looking."],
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
      ['wex', "Gossip sheet. Two coppers. Ghosts, fights, who owes who. All true, or your money back."],
      { choice: [
        { t: "Buy one. Two coppers.", set: { wexBought: 1 }, steps: [['wex', 'A man of taste. Page two is mostly made up. Page one is gold.']] },
        { t: 'Keep your money.', steps: [['wex', 'Your loss. There is a bit about you on page three.'], ['me', "There isn't."], ['wex', 'Not yet.']] }
      ] }
    ] },
    { ch: 'c10', after: 'start', steps: [
      { L: 'me', R: 'wex' },
      { if: 'wexBought', then: [
        ['wex', "My first customer. Your price today: free. Tell no one."],
        ['nar', "He shoves a paper twist of roasted chickpeas into {N}'s hand. Wex has never given anyone anything free."]
      ], else: [
        ['wex', "Two coppers, Vey. Still. Some of us remember who never bought a sheet."]
      ] }
    ] },

    // Rent ahead (c7) → c19
    { ch: 'c7', after: 'end', steps: [
      { bg: 'room', L: 'me', R: 'odile' },
      ['nar', "Friday's prize money is still in his coat. More than the rent. More than he's ever held. Odile is on the stairs with her ledger."],
      { choice: [
        { t: 'Pay Odile all of it. Rent ahead.', set: { paidOdile: 1 }, steps: [['odile', 'All of it? This is three weeks.'], ['me', "Then we're three weeks ahead."], ['nar', 'She writes it down slowly, like she wants to remember the date.']] },
        { t: 'Pay this week. Keep the rest.', steps: [{ gain: { gold: 60 } }, ['odile', 'This week. Good.'], ['nar', "The rest stays in his coat. It feels heavier than coins should."]] }
      ] }
    ] },
    { ch: 'c19', after: 'end', steps: [
      { if: 'paidOdile', then: [
        { L: 'me', R: 'odile' },
        ['odile', "Here. Don't argue."],
        ['nar', "An envelope. Inside is the three weeks of rent he paid early. Every coin. Wrapped in a page from her ledger."],
        ['odile', "I never spent it. When a boy pays three weeks ahead, he's planning to leave. I kept it for when you came back."],
        { gain: { gold: 300 } }
      ] }
    ] },

    // Isolde: why fight (c8) → c20
    { ch: 'c8', after: 'end', steps: [
      { bg: 'mine', L: 'me', R: 'isolde' },
      ['isolde', 'Last question for tonight. Why do you fight? Not the money. Under the money.'],
      { choice: [
        { t: '"For Pia. So she has a choice I didn\'t."', set: { whyPia: 1 }, steps: [['isolde', "Good. That one still works when you're tired."]] },
        { t: '"Because I can. Because it feels like breathing."', set: { whyMe: 1 }, steps: [['isolde', "Honest. Be careful with that one. It's hungry."]] }
      ] }
    ] },
    { ch: 'c20', after: 'c20b1', steps: [
      { L: 'me', R: 'isolde' },
      { if: 'whyPia', then: [
        ['isolde', "You said you fight for your sister. She's three streets away. Don't forget why you're here."]
      ], else: [
        ['isolde', 'You said it feels like breathing. Then breathe. But stop when I tell you.']
      ] }
    ] },

    // Vargas tea (c11) → c21
    { ch: 'c11', after: 'end', steps: [
      { bg: 'office', L: 'me', R: 'varga' },
      ['nar', "Varga pours a second cup and slides it across the desk. It's the expensive tea. She doesn't say so."],
      { choice: [
        { t: 'Drink it.', set: { vargaTea: 1 }, steps: [['varga', 'Good. People who drink my tea usually come back.']] },
        { t: 'Leave it. You don\'t trust the Registry.', steps: [['varga', "Smart. It's very good tea, though."]] }
      ] }
    ] },
    { ch: 'c21', after: 'start', steps: [
      { L: 'me', R: 'varga' },
      { if: 'vargaTea', then: [
        ['varga', "I brought the tea. The good one. If we're arguing with Calloway, we do it warm."]
      ], else: [
        ['varga', "I'd offer you tea, but you never drink it. Let's go be cold together."]
      ] }
    ] },

    // Teo's rations (c14) → c22
    { ch: 'c14', after: 'end', steps: [
      { bg: 'wall', L: 'me', R: 'teo' },
      ['nar', "Storm rations. Half a biscuit each. Teo already ate his and is staring at the wall like it owes him money."],
      { choice: [
        { t: 'Give Teo half of yours.', set: { sharedTeo: 1 }, steps: [['teo', "You're an idiot. Thank you."]] },
        { t: 'Eat it. You need it too.', steps: [['think', "I eat it slowly. Teo doesn't look. He's very polite about not looking."]] }
      ] }
    ] },
    { ch: 'c22', after: 'c22b1', steps: [
      { L: 'me', R: 'teo' },
      { if: 'sharedTeo', then: [
        ['teo', 'Behind you. Got it.'],
        ['nar', "Something big rises out of the water behind {N}. Teo's already there. Maybe he was there the whole time."],
        ['teo', "Half a biscuit. Now we're even."]
      ], else: [
        ['teo', "Watch your back, Vey. I'm watching mine."]
      ] }
    ] },

    // Hanne in the seam (c16) → c18
    { ch: 'c16', after: 'c16b2', steps: [
      { L: 'me', R: 'hanne' },
      ['nar', "Hanne is down. Not badly. Her ankle's twisted, the water's rising, and the others are already moving on."],
      { choice: [
        { t: 'Carry her.', set: { carriedHanne: 1 }, steps: [['hanne', "Put me down. I'm heavy."], ['me', "You're not."], ['hanne', 'Liar. Keep going.']] },
        { t: 'Give her your arm and keep pace.', steps: [['hanne', "Fine. Don't slow down for me."], ['think', "I slow down anyway. She notices. She doesn't say anything."]] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { L: 'me', R: 'hanne' },
      { if: 'carriedHanne', then: [
        ['hanne', "My ankle's better. I'm telling you because you carried me, so it's partly your ankle."]
      ], else: [
        ['hanne', "Ankle's fine. Don't ask again."]
      ] }
    ] },

    // Last words to Calloway (c21) → c24
    { ch: 'c21', after: 'c21b3', steps: [
      { L: 'me', R: 'calloway' },
      ['calloway', "You think I'm the villain here, Mr Vey. I'd like to know before the water comes. Am I?"],
      { choice: [
        { t: "\"No. You were wrong. That's different.\"", set: { callowayKind: 1 }, steps: [['calloway', "That's kinder than I expected. I'll think about it."]] },
        { t: '"You sent people to the wall for growing."', steps: [['calloway', "Yes. I did. I'd like that written down correctly, at least."]] }
      ] }
    ] },
    { ch: 'c24', after: 'c24b1', steps: [
      { if: 'callowayKind', then: [
        ['nar', "Months later a letter arrives, on Registry paper with the logo cut off. One line, in very neat writing."],
        ['calloway', "\"You said I was wrong, not evil. I've been trying to earn the difference.\""]
      ] }
    ] },

    /* ================= THEY NOTICE =================
       People who watch him fight work out that an E-rank should throw one mote. Each asks; each answer
       is remembered. 'heat' makes watchers in battle notice faster; trusted people cover for him. */

    // Bran, Culvert Nine: two motes from one hand
    { ch: 'c4', after: 'c4b1', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      ['nar', "Bran waits until the last slime stops twitching. Then he sits down, unwraps his knee, and wraps it again tighter. That's what he does instead of talking."],
      ['bran', "That light went into the wall. On its own. Odile's board says E. Says one spark."],
      ['me', "The board's old."],
      ['bran', "Board's a week old. I read it Thursday."],
      ['bran', "Lights don't go off on their own. They go where a hand sends them. I was watching the hand."],
      ['think', "Twenty years in the dark down here. He watches hands for a living. I forgot that. Stupid."],
      { choice: [
        { t: '"Trick of the light down here. You saw one twice."', set: { bran_doubt: 1 }, add: { heat: 1 }, note: "Bran didn't believe you. He'll remember the lie.", steps: [
          ['bran', 'I have a bad knee. Not bad eyes.'],
          ['bran', "Lie better than that, or don't bother."]] },
        { t: '"I don\'t know how. It\'s been getting bigger since autumn."', set: { t_bran: 1 }, note: 'Bran knows. He will cover for you.', steps: [
          ['nar', "He looks at {N} for a long time. Then he takes an onion out of his coat, looks at it, and puts it back."],
          ['bran', "Then here's how it goes. We get out of Nine first. Then you tell me all of it."],
          ['bran', "And don't tell Odile. Odile tells insurance men. Insurance men tell everybody."]] },
        { t: "\"Sixty-forty doesn't buy questions.\"", set: { bran_quiet: 1 }, note: 'Bran lets it drop. For now.', steps: [
          ['nar', "He laughs once, short, like a door shutting."],
          ['bran', 'Fair.'],
          ['bran', "But the forty is yours. So if soldiers come asking, the forty answers."]] }
      ] }
    ] },
    { ch: 'c8', after: 'start', steps: [
      { L: 'me', R: 'bran' },
      { if: 't_bran', then: [
        ['bran', "The Tally's got you on Sundays now. She watches hands too. Show her small first."],
        ['me', 'And if she doesn\'t look away?'],
        ['bran', "Then show her the rest. Some people you can't fool. You pick those as friends."]
      ], else: [
        { if: 'bran_doubt', then: [
          ['bran', 'Still seeing double down there? Me, I mean. My eyes.'],
          ['think', "He says it like a joke. It isn't one."],
          ['bran', 'Watch yourself with the pit woman. She counts.']
        ], else: [
          ['bran', "Your half has a question tonight. Your half wants to know if you're okay."],
          ['me', "I'm fine."],
          ['bran', "Your half says that a lot."]
        ] }
      ] }
    ] },

    // Inspector Varga, Paperwork: the file says one mote
    { ch: 'c5', after: 'c5b1', steps: [
      { bg: 'sewer', L: 'me', R: 'varga' },
      ['nar', "Inspector Varga has a folder under her arm. His name is on the tab. Typed, not handwritten. Somebody had to find a typewriter just for him."],
      ['varga', "Measured at the Hall: E-minus. Projectile. Negligible. The proctor underlined 'negligible'. Rude of him."],
      ['varga', 'I watched you down there. Small shots. Slow. Then, for a moment, not small at all.'],
      ['varga', "Answer carefully. I'll know if you answer a different question than the one I asked."],
      { choice: [
        { t: '"That was Bran. Stone-skin throws."', set: { varga_lie: 1 }, add: { heat: 2 }, note: "Varga caught the lie. People will notice you faster now.", steps: [
          ['varga', "Stone-skin doesn't throw. Stone-skin is basically a very confident wall."],
          ['varga', "That's your first lie to me. I collect them. Don't give me a full set."]] },
        { t: '"Then measure me again. Today."', set: { varga_bold: 1 }, add: { heat: 1 }, note: "Varga is curious. Curious is dangerous.", steps: [
          ['varga', 'The Hall is booked until spring. Which you knew.'],
          ['varga', "Or you didn't, and you really are that sure of yourself. I can't decide which is worse."]] },
        { t: "\"Bounce. Sparks skip on wet brick. Ask any sewer crew.\"", set: { varga_fooled: 1 }, note: 'She bought it. For now.', steps: [
          ['nar', 'She opens the folder, closes it, and looks at the wet brick for a long moment.'],
          ['varga', "Sparks do skip on wet stone. It's in the official manual. Page forty."],
          ['varga', 'Annoying. Plausible. Annoyingly plausible.']] },
        { t: 'Say nothing, and wait for the real question.', set: { varga_respect: 1 }, note: "Varga respects that. She'll be fair, not kind.", steps: [
          ['nar', "The ceiling drips eleven times before she speaks."],
          ['varga', "Good. Most people fill silence with something I can use."],
          ['varga', "Here's the real question. Are you dangerous?"],
          ['me', 'Not to anyone who leaves me alone.'],
          ['varga', "That's either very comforting or the opposite. I'll decide later."]] }
      ] }
    ] },
    { ch: 'c11', after: 'start', steps: [
      { L: 'me', R: 'varga' },
      { if: 'varga_fooled', then: [
        ['varga', 'Page forty. I reread it. Motes skip on wet stone.'],
        ['varga', "They don't skip upward. They don't turn corners. And they don't come back for a second try."],
        ['varga', "You read the manual before you lied to me. So you planned it. I liked you better when I thought you were just lucky."],
        { add: { heat: 1 } }
      ], else: [
        { if: 'varga_lie', then: [
          ['varga', 'Stone-skin. You told me stone-skin. I wrote it down, in case you ever want it back.']
        ], else: [
          { if: 'varga_respect', then: [
            ['varga', 'You told me you were not dangerous to anyone who left you alone.'],
            ['varga', "I've been checking. So far, nobody has left you alone. I'm starting to think that's the city's fault."]
          ], else: [
            ['varga', "The Hall had a free slot last week. I didn't book you."],
            ['varga', 'I want you to know I thought about it for an entire afternoon.']
          ] }
        ] }
      ] }
    ] },

    // Isolde, Practice: two last week, three tonight
    { ch: 'c8', after: 'c8b1', steps: [
      { bg: 'pit', L: 'me', R: 'isolde' },
      ['nar', "Isolde Thray towels off her neck and doesn't stop staring at {N} the whole time."],
      ['isolde', "Friday, in the ring, your shots were the size of peas. Tonight, in the water, some were the size of plums."],
      ['isolde', "Mine took twenty years of Sundays to grow that much. Yours took two days. I'd know. I've counted every one."],
      ['isolde', 'You are not just getting better. You are getting more. Fast.'],
      { choice: [
        { t: '"I practise."', set: { isolde_cold: 1 }, add: { heat: 1 }, note: "Isolde thinks you're hiding something. She's right.", steps: [
          ['isolde', "Everyone practises. I'm what practice looks like, and it's slow. Yours isn't."],
          ['isolde', "Keep it, then. In the pit, a secret is just extra weight. You'll see."]] },
        { t: "\"I don't know why it's happening. Does that scare you?\"", set: { t_isolde: 1, drills: 1 }, note: 'Isolde wants to see how far it goes. Her drills: +5% attack.', steps: [
          ['isolde', "Scare me? Thray women wrestle bulls at weddings."],
          ['nar', "She thinks about it anyway. Watching her think is like watching someone weigh a coin."],
          ['isolde', "It interests me. Next month you'll be bigger again. I want to be standing in front of you when you are."]] },
        { t: "\"You were counting my shots? Then you weren't watching my feet.\"", set: { isolde_spar: 1, drills: 1 }, note: 'You turned it into a lesson. Her drills: +5% attack.', steps: [
          ['nar', "She opens her mouth, shuts it, and glares at his feet like they were rude to her."],
          ['isolde', '...Huh.'],
          ['isolde', 'Again. This time I watch your feet, and you tell me nothing at all.']] }
      ] }
    ] },
    { ch: 'c20', after: 'start', steps: [
      { L: 'me', R: 'isolde' },
      { if: 't_isolde', then: [
        ['isolde', 'Eight. I counted eight last night, from the gallery.'],
        ['isolde', "I said I wanted to stand in front of you. I was wrong. Behind you is the better seat."]
      ], else: [
        { if: 'isolde_spar', then: [
          ['isolde', "I'm still watching your feet. They're much better. Everything above them is ridiculous."]
        ], else: [
          ['isolde', "You never told me. That's fine. The whole city is telling me now."]
        ] }
      ] }
    ] },

    // Wex, Market Day: five darts from an E
    { ch: 'c10', after: 'c10b1', steps: [
      { bg: 'market', L: 'me', R: 'wex' },
      ['wex', 'Five.'],
      ['me', 'Five what?'],
      ['wex', 'Darts. You threw five. All at once. I was under the fish stall, I had a very good view, and also fish.'],
      ['wex', "You know what that is? A story. People pay for stories. \"Five-Dart Vey, the E-rank.\" I could make posters."],
      { choice: [
        { t: '"Sell it and I stop buying from you."', set: { wex_quiet: 1 }, note: 'Wex keeps quiet. String just got more expensive.', steps: [
          ['wex', "That's a threat. You're terrible at threats. Your eyebrows apologise."],
          ['wex', 'Fine. Not for sale. But string is going up a copper.']] },
        { t: '"Sell it. Nobody will believe you."', set: { wex_sold: 1 }, add: { heat: 1 }, note: "Wex is selling the story. People will be watching you closer.", steps: [
          ['wex', "Nobody believes anything. That's why it sells."],
          ['think', "He's already counting on his fingers. I've made a mistake, and it's fourteen years old."]] },
        { t: '"Is it worth more as a secret?"', set: { wex_paid: 1 }, note: 'Wex worked out a secret is worth more. He will keep it.', steps: [
          ['nar', "Wex goes very still. The stillness of a businessman meeting a better idea."],
          ['wex', "A story you sell once. A secret you... no, you keep a secret. You keep it and its value keeps going up."],
          ['wex', "Done. I'm an investor now. Don't die. It would ruin me."]] }
      ] }
    ] },
    { ch: 'c19', after: 'start', steps: [
      { L: 'me', R: 'wex' },
      { if: 'wex_sold', then: [
        ['nar', 'Someone has chalked FIVE-DART VEY on the side of the bakery. Someone else has corrected it to EIGHT.'],
        ['wex', 'Not me. Not the second one. The second one is plagiarism.']
      ], else: [
        { if: 'wex_paid', then: [
          ['wex', "My investment is doing great. All of Lantern Row is talking about you, and none of it came from me."],
          ['wex', "Which means my secret is now worth nothing. I'd like that noted. I held."]
        ], else: [
          ['wex', "Never sold it. Want you to know. String's still up a copper, though. That's just the economy."]
        ] }
      ] }
    ] },

    // Pia, The Archive: lights in his sleep
    { ch: 'c12', after: 'start', steps: [
      { bg: 'room', L: 'me', R: 'pia' },
      ['pia', 'You do the thing with your hands in your sleep now.'],
      ['me', 'What thing?'],
      ['pia', "Little lights. Over the blanket. I counted nine. Mom didn't see. I put a sock on it."],
      ['me', 'On the lights?'],
      ['pia', "On your hand. It didn't help. The sock has a hole now."],
      { choice: [
        { t: '"Go back to sleep, Pia."', set: { pia_shut: 1 }, note: 'Pia will find out anyway. She always does.', steps: [
          ['pia', "It's breakfast. I'm twelve, not stupid."],
          ['think', "She eats her bread staring at my hands. She doesn't ask again. That's worse."]] },
        { t: '"It\'s a secret. Can you keep one?"', set: { t_pia: 1 }, note: "Pia is keeping your secret. She's very good at it.", steps: [
          ['pia', "I've kept forty. You don't know about thirty-nine of them."],
          ['me', "What's the fortieth?"],
          ['pia', 'Wex likes Hanne\'s cousin. That one was free.']] },
        { t: '"Nine? Were they in a ring, or a line?"', set: { pia_ring: 1 }, note: 'Pia noticed something you never saw.', steps: [
          ['nar', 'She looks pleased to be asked properly.'],
          ['pia', 'A ring. Then a line. Then they all pointed at the window.'],
          ['me', 'At what?'],
          ['pia', "The Registry tower. You can see it from your bed if you're lying wrong, which you were."],
          ['think', "The Registry is where they decide what people are. Even asleep, my hands knew where to point."]] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { L: 'me', R: 'pia' },
      { if: 'pia_ring', then: [
        ['pia', "Folded small, inside a clean sock in the mail bag: The night before they took you, your lights pointed at the tower. Then at the docks. They changed their mind."],
        ['think', "I never told her about the docks. Nobody did."]
      ], else: [
        { if: 't_pia', then: [
          ['pia', "Folded small, inside a clean sock in the mail bag: Secret's still kept. I upgraded the sock. This is the second one."]
        ], else: [
          ['pia', "Folded small, inside a clean sock in the mail bag: I knew what you did at night. I'm not saying how. That's my secret now."]
        ] }
      ] }
    ] },

    // Teo, Fraud Company: one E to another
    { ch: 'c15', after: 'c15b1', steps: [
      { bg: 'seam', L: 'me', R: 'teo' },
      ['nar', "Teo has been quiet since the lance shot. He walks beside {N} with his papers crushed in his fist. The ones with the big E on the front."],
      ['teo', "We're both E."],
      ['teo', "I throw one spark and pray it hits. You threw something that went through three monsters and a wall."],
      ['teo', "So I have to ask. Is it something you did? Something I could do?"],
      { choice: [
        { t: '"It grew. I don\'t know why. I don\'t know if it will for you."', set: { t_teo: 1 }, note: "Teo knows. It hurt him. He's still with you.", steps: [
          ['teo', '...Okay.'],
          ['teo', 'I hate that. Thank you for not lying to me.']] },
        { t: '"Fraud Company, right? I\'m just the biggest fraud."', set: { teo_hurt: 1 }, add: { heat: 1 }, note: "Teo saw you dodge. He tells Hanne you're hiding things.", steps: [
          ['nar', 'He laughs. Then he stops.'],
          ['teo', "Don't do that. Don't make it a joke when I asked you for real."]] },
        { t: '"The Registry measured me wrong. Maybe it measured you wrong too."', set: { teo_hope: 1 }, note: 'You gave Teo hope. Be careful with it.', steps: [
          ['teo', "Don't."],
          ['nar', "He looks at the E on his papers like he's never seen it before."],
          ['teo', '...Can you say it again? Slower?']] }
      ] }
    ] },
    { ch: 'c16', after: 'start', steps: [
      { L: 'me', R: 'teo' },
      { if: 'teo_hope', then: [
        ['teo', 'I practised all night. Still one spark.'],
        ['teo', "But it was a very confident spark. That counts for something."]
      ], else: [
        { if: 'teo_hurt', then: [
          ['teo', "Hanne asked why I'm quiet. I said you're a fraud. She said we all are. It didn't help."]
        ], else: [
          ['teo', "I'm not angry. I want you to know that before we go in. I'm just doing maths about my life."]
        ] }
      ] }
    ] }
  ];
})();


