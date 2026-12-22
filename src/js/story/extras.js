/* MEASURED — extra scenes slotted into the chapters (revamp version).
   Witness reactions: if a watcher's bar filled (flag seen_<id>), they react now and remember later.
   Small choices: each sets a flag that changes a later scene. Insert points: after a battle id, or 'start' / 'end'.
   Order matters where two extras share an insert point:
   - two 'start' extras: list the one that is wholly wrapped in objects (if/stage) first.
   - two extras after the same battle: the one listed LATER plays FIRST. */
(function () {
  var A = window.ASC = window.ASC || {};
  A.extra = [

    /* ---------- SMALL CHOICES ---------- */

    // Bran's bread (c2, after the first fight) -> c19
    { ch: 'c2', after: 'c2b1', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      ['nar', "The last slime pops against the bricks. Before {N} has his breath back, Bran pulls a heel of bread out of his coat, breaks the end off, and holds it out without looking."],
      { choice: [
        { t: 'Take the bread.', set: { breadBran: 1 }, note: 'A small thing. Bran keeps small things.', steps: [
          ['me', 'Thanks.'],
          ['bran', "It's old. Don't thank old bread."]] },
        { t: "Say you're not hungry.", note: 'Pride is cheaper than bread. Just.', steps: [
          ['me', 'I ate.'],
          ['bran', "You didn't. You smell of chalk, not dinner."],
          ['nar', "He eats it himself, slowly, like he's making a point."]] }
      ] }
    ] },
    { ch: 'c19', after: 'c19b3', steps: [
      { L: 'me', R: 'bran' },
      ['nar', "For one breath the planks go quiet. Cart wheels creak. The goat complains about the bridge. Bran pulls a heel of bread out of his coat."],
      { if: 'breadBran', then: [
        ['bran', 'Here.'],
        ['nar', "He holds out the end of the loaf. Same as the first week. Same way, not looking."],
        ['bran', 'You took it then. You can take it now. Some things should stay the same.']
      ], else: [
        ['bran', 'Eat something. You never take anything. Not even bread.'],
        ['me', 'I take things.'],
        ['bran', 'Name one.'],
        ['think', "I can't. He nods, like that proves it."]
      ] }
    ] },

    // Isolde: why fight (c8, on the ridge) -> c20
    { ch: 'c8', after: 'end', steps: [
      { bg: 'forest', L: 'me', R: 'isolde' },
      ['nar', "They wait on the ridge in the dark with both lamps shut, a long time. Nothing comes back on among the pines."],
      ['isolde', 'Last question, while we wait. Why do you fight? Not the money. Under the money.'],
      { choice: [
        { t: "\"For Pia. So a letter never decides for her.\"", set: { whyPia: 1 }, note: 'Isolde will hold you to it.', steps: [
          ['isolde', "Good. That one still works when you're tired."]] },
        { t: '"Because I can. Because it feels like breathing."', set: { whyMe: 1 }, note: 'Isolde will hold you to that, too.', steps: [
          ['isolde', "Honest. Be careful with that one. It's hungry."]] }
      ] }
    ] },
    // (listed before Isolde's trust line on purpose: same insert point, plays second)
    { ch: 'c20', after: 'c20b1', steps: [
      { L: 'me', R: 'isolde' },
      { if: 'whyPia', then: [
        ['isolde', "You told me once you fight for your sister. She's rolling bandages by that fountain. Don't forget why you're here."],
        ['me', "I haven't."]
      ], else: [
        ['isolde', 'You told me once it feels like breathing. Then breathe. But stop when I tell you.'],
        ['me', 'You never tell me.']
      ] }
    ] },

    // Teo's rations (c14) -> c22
    { ch: 'c14', after: 'end', steps: [
      { bg: 'wall', L: 'me', R: 'teo' },
      ['nar', "Storm rations, after. Half a biscuit each. Teo already ate his and is staring at the sea like it owes him money."],
      { choice: [
        { t: 'Give Teo half of yours.', set: { sharedTeo: 1 }, note: 'Teo counts favours the slow way. He never forgets one.', steps: [
          ['teo', "You're an idiot. Thank you."]] },
        { t: 'Eat it. You need it too.', note: 'Fair. Your hands are raw meat.', steps: [
          ['think', "I eat it slowly. Teo doesn't look. He's very polite about not looking."]] }
      ] }
    ] },
    { ch: 'c22', after: 'c22b1', steps: [
      { L: 'me', R: 'teo' },
      { if: 'sharedTeo', then: [
        ['teo', 'Behind you. Got it.'],
        ['nar', "Something big rises out of the basin behind {N}. Teo's already there. Maybe he was there the whole time."],
        ['teo', 'Half a biscuit. Now we\'re even.']
      ], else: [
        ['teo', "Watch your back, Vey. I'm watching mine."]
      ] }
    ] },

    // Hanne at the crack (c16) -> c18
    { ch: 'c16', after: 'c16b1', steps: [
      { L: 'me', R: 'hanne' },
      ['nar', "Hanne went down in the last rush. Not badly. Her left ankle turned on the wet brick, the tide's still pulling out, and her spot for the spike is ten slippery steps up the mouth of the crack."],
      ['hanne', "Don't look at me like that. Get me to the stone. The needle won't read itself."],
      { choice: [
        { t: 'Carry her.', set: { carriedHanne: 1 }, note: "Hanne won't thank you. She'll remember.", steps: [
          ['hanne', "Put me down. I'm heavy."],
          ['me', "You're not."],
          ['hanne', 'Liar. Keep going.']] },
        { t: 'Give her your arm and let her walk it.', note: 'Her pride stays in one piece. So does yours.', steps: [
          ['hanne', "Fine. Don't slow down for me."],
          ['think', "I slow down anyway. She notices. She doesn't say anything."]] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { if: 'carriedHanne', then: [
        ['hanne', "My ankle's better. I'm telling you because you carried me, so it's partly your ankle."]
      ], else: [
        ['hanne', "Ankle's fine. Don't ask again."]
      ] }
    ] },

    // Calloway on the roof (c21) -> c24
    { ch: 'c21', after: 'c21b3', steps: [
      { L: 'me', R: 'calloway' },
      ['nar', "Across the roof, Calloway still hasn't turned round. She speaks to the rain, with the spyglass still on the basin."],
      ['calloway', "Your face is on a poster, Mr Vey, and my name is on the slip that sent you to that mile. You think I'm the villain. I'd like to know before the water comes. Am I?"],
      { choice: [
        { t: "\"No. You were wrong. That's different.\"", set: { callowayKind: 1 }, note: 'Kinder than she expects. She may remember it.', steps: [
          ['calloway', "That's kinder than I expected. I'll think about it."]] },
        { t: '"You signed them away. Every one."', note: 'True. She already knows it.', steps: [
          ['calloway', "Yes. I did. I'd like that written down correctly, at least."]] }
      ] }
    ] },
    { ch: 'c24', after: 'c24b1', steps: [
      { if: 'callowayKind', then: [
        { L: 'me', R: 'bran' },
        ['nar', "Before they climb out, Bran fishes a folded note from inside his coat. Registry paper, with the tower crest torn off the top."],
        ['bran', 'Came to Odile\'s. For you. Smells of tea.'],
        ['nar', "One line, in a small round hand."],
        { R: 'calloway' },
        ['calloway', "\"You said I was wrong, not evil. I've been trying to earn the difference.\""]
      ] }
    ] },

    /* ================= THEY NOTICE =================
       People who watch him fight work out that an E-minus doesn't do that. Each asks; each answer
       is remembered. 'heat' makes watchers in battle notice faster; trusted people cover for him. */

    // Sal Finch (c8): she walked with Mote to the safe, then sees the mark
    { ch: 'c8', after: 'start', steps: [
      { if: 'saw_a2_sal', then: [
        { bg: 'city', L: 'me', R: 'a2_sal' },
        ['nar', "Saturday. Mom has warmed a basket of sheets flat, one crease at a time, and sends {N} up past the tannery with them. The last name on her list is a room over the yard. Sal Finch opens the door."],
        ['a2_sal', 'Sheets. Good. On the chair.'],
        ['nar', "She holds the money out over his hand. Then she doesn't let go of it."],
        { if: 'kit_blade', then: [['nar', "She's staring at his palm. The mark is still there, faint and blue. The shape of a sword handle."]] },
        { if: 'kit_aegis', then: [['nar', "His collar is open. She's staring at his chest, where a little light glows through the shirt. The shape of a shield."]] },
        { if: 'kit_comet', then: [['nar', "She's staring at his boots. The orange streaks up the leather haven't faded yet. Like the tail of a falling star."]] },
        ['a2_sal', 'I count money with my thumbs, love. I can count other things too.'],
        ['a2_sal', "That Friday, in the drying lane. The boy in the scarf did something those sore losers will tell their grandkids about. Then he walked me to the safe like nothing happened. All but the mark."],
        ['me', "It's a burn. From an iron. Mom's."],
        ['a2_sal', "Irons don't glow."],
        ['think', "She's using her money voice. The one that's already made up its mind."],
        ['a2_sal', "Here's how it is. Slake doesn't know. The crowd doesn't know. I know, and I'm the one who holds the box."],
        ['me', 'What do you want?'],
        ['a2_sal', "Nothing. That's what makes it expensive. You owe me one favour. I'll tell you when I want it."],
        ['nar', 'She drops the coins in his hand. One more than the sheets cost.'],
        ['a2_sal', 'That\'s for the walk. Again. And wear gloves to the pit, Mote.'],
        { set: { sal_owed: 1 } },
        ['log', "Sal Finch knows I'm Mote. She worked it out from the mark. She says she wants nothing. Nobody wants nothing."]
      ] }
    ] },

    // Bran (c8): the Tally is waiting (Bran always knows by now: c4 sets t_bran)
    { ch: 'c8', after: 'start', steps: [
      { bg: 'sewer', L: 'me', R: 'bran' },
      { if: 't_bran', then: [
        ['nar', "Saturday night, Culvert Six, Bran's half of the shift. Bran trims the lamp wick short so it won't smoke, and doesn't look up."],
        ['bran', "Slake says the Tally's sat in that quarry two Sundays running. Waiting on you."],
        ['me', "She listens. You can't throw small at somebody who listens."],
        ['bran', "Then don't. Show her the rest."],
        ['bran', "Some people you can't fool. You pick those as friends."]
      ], else: [
        ['bran', "Your half has a question tonight. Your half wants to know if you're okay."],
        ['me', "I'm fine."],
        ['bran', 'Your half says that a lot.']
      ] }
    ] },

    // Isolde (c8): two weeks, and the sound has gone up a note
    { ch: 'c8', after: 'c8b1', steps: [
      { L: 'me', R: 'isolde' },
      ['nar', "The last thing with legs sinks under the black water. Isolde doesn't call him out yet. She has her head on one side."],
      ['isolde', "Two weeks ago, in the ring, you were pouring. Tonight you're pouring faster. The sound's gone up a note."],
      ['isolde', "Mine took twenty years of Sundays to go up one note. I'd know. I've counted every one."],
      ['isolde', 'So. Before I hand you anything. What do you think it is?'],
      { choice: [
        { t: '"I practise."', set: { isolde_cold: 1 }, add: { heat: 1 }, note: "Isolde thinks you're hiding something. She's right.", steps: [
          ['isolde', "Everyone practises. I'm what practice looks like, and it's slow. Yours isn't."],
          ['isolde', "Keep it, then. Out here a secret is just more water in your boots. You'll see."]] },
        { t: "\"I don't know why it's happening. Does that scare you?\"", set: { t_isolde: 1, drills: 1 }, note: 'Isolde wants to see how far it goes. Her drills: +5% attack.', steps: [
          ['isolde', 'Scare me? Thray women wrestle bulls at weddings.'],
          ['nar', 'She thinks about it anyway. Watching her think is like watching someone weigh a coin.'],
          ['isolde', "It interests me. Next month you'll be louder again. I want to be standing in front of you when you are."]] },
        { t: "\"You were listening to my shots? Then you weren't listening to my feet.\"", set: { isolde_spar: 1, drills: 1 }, note: 'You turned it into a lesson. Her drills: +5% attack.', steps: [
          ['nar', 'She opens her mouth, shuts it, and glares down at the black water where his feet are, like they were rude to her.'],
          ['isolde', '...Huh. They were very quiet feet.'],
          ['isolde', 'Next time I listen to your feet, and you tell me nothing at all.']] }
      ] }
    ] },
    // (listed after the 'why' reader on purpose: same insert point, plays first)
    { ch: 'c20', after: 'c20b1', steps: [
      { L: 'me', R: 'isolde' },
      { if: 't_isolde', then: [
        ['isolde', "I said I wanted to stand in front of you when you got bigger. I was wrong. Beside you is the better seat."]
      ], else: [
        { if: 'isolde_spar', then: [
          ['isolde', "Your feet sound much better. Everything above them is ridiculous."]
        ], else: [
          ['isolde', "You never told me what it was. That's fine. Half the market's telling me now."]
        ] }
      ] }
    ] },

    // Lieutenant Vasse (c9): the one shot that wasn't small
    { ch: 'c9', after: 'c9b2', steps: [
      { if: 'seen_corin', then: [
        { L: 'me', R: 'corin' },
        ['nar', "Up on the steps, the lieutenant's pencil has stopped moving. He isn't looking at the seam. He's looking at {N}'s hand."],
        ['think', "One shot. A hound went for Bran's bad side, and I let one go big. Just one."],
        ['corin', "That last one wasn't an E-minus throw, Vey. It wasn't even a D throw."],
        ['me', 'I got lucky.'],
        ['corin', "Luck isn't that neat."],
        { ask: 'corin' },
        ['corin', "It goes in my report. Exactly as I saw it. That's my job."],
        ['think', "He says it like he's telling the time. No threat in it at all. That's worse."],
        { set: { corinReport: 1 } }
      ], else: [
        { L: 'me', R: 'corin' },
        ['corin', 'Adequate, Vey. You held your step.'],
        ['think', "\"Adequate.\" I've never been so happy to be adequate."]
      ] }
    ] },
    { ch: 'c12', after: 'c12b3', steps: [
      { if: 'corinReport', then: [
        { L: 'me', R: 'corin' },
        ['nar', "Corin is still on his feet. Just. Blood runs down his sword arm into his glove, and he doesn't look at it."],
        ['corin', 'After Fishgate I wrote up that one shot. Exactly as I saw it. I ticked the box and sat with it for an hour.'],
        ['corin', "Nothing I've ever written got read that fast. Somebody was waiting for it."],
        ['think', "He doesn't know whose hand moved my name. He only knows something was standing at the drawer."]
      ] }
    ] },

    // Maren (c19): the laundry yard -> c24
    { ch: 'c19', after: 'c19b2', steps: [
      { if: 'seen_maren', then: [
        { L: 'me', R: 'maren' },
        ['nar', "Mom sits down on an upturned washtub. She's quiet for so long that {N} starts counting."],
        ['maren', "The drains never made your boots smell of tar. Or of the tannery. I wash for a living, love. I know what every street smells like."],
        ['me', 'How long did you know? Before the Sitting, I mean.'],
        ['maren', 'Since the autumn. The night the candle went out and the room stayed lit.'],
        ['me', 'You never said.'],
        ['maren', "You never said either. I thought you'd tell me when you were ready. In the end I watched it from the stands, with half the city."],
        { ask: 'maren' },
        ['maren', 'Come here. No, closer. You smell like smoke. You always smell like smoke now.'],
        { set: { marenKnew: 1 } }
      ], else: [
        { L: 'me', R: 'maren' },
        ['maren', 'All those years you held back. One spark at a time. Today you didn\'t.'],
        ['me', 'I was trying not to scare you.'],
        ['maren', "You don't scare me, {N}. Careful scares me. Your father was careful."]
      ] }
    ] },
    { ch: 'c24', after: 'start', steps: [
      { bg: 'room', L: 'me', R: 'maren' },
      ['nar', "Morning. The Row smells of wet plaster. Mom is darning by the window with her feet up on a crate, because Ama said so, and she's making a point of it."],
      { if: 'marenKnew', then: [
        ['maren', "Show me again. Slowly. Nobody's watching but me."],
        ['nar', 'So he does. One spark, then a hundred, swirling slowly round the room like dust in sunlight. She watches every one.'],
        ['maren', "In the yard it was all fire and pegs. I never got to look. That's what you were hiding? All that time?"],
        ['me', 'That.'],
        ['maren', "It's beautiful, {N}. You should've shown me years ago."]
      ], else: [
        ['maren', "Will you show me again one day? Not like the yard. When it's quiet?"],
        ['me', "It's quiet now."],
        ['maren', 'Then not now. I want to be ready. I want to be sitting down.']
      ] }
    ] },

    // Sister Ama (c7): she saw at the docks, and left something on the step
    { ch: 'c7', after: 'start', steps: [
      { if: 'seen_ama', then: [
        { bg: 'room', L: 'me', R: 'ama' },
        ['nar', "Friday, before the hill. There's a paper parcel on the step outside the door. Two small bottles and a note, in the same neat hand as the labels at the clinic."],
        ['ama', '"For the careful one. Drink one if your hands shake after. Bring the bottles back. Bottles cost money."'],
        ['think', "I never told her my hands shake after. I never told anybody."],
        ['log', 'Ama left potions. My hands do shake after.']
      ] }
    ] },

    // Pia (c12): lights in his sleep -> c18
    { ch: 'c12', after: 'start', steps: [
      { bg: 'room', L: 'me', R: 'pia' },
      { if: 'c10_lied', then: [
        ['nar', "Sunday breakfast. Pia hasn't said a whole sentence to him since market day. She says one now, with her mouth full."]
      ], else: [
        ['nar', 'Sunday breakfast. Pia talks with her mouth full of bread, which means it\'s important.']
      ] },
      ['pia', 'You do the thing with your hands in your sleep now.'],
      ['me', 'What thing?'],
      ['pia', "Little lights. Over the blanket. I counted nine. Mom didn't see. I put a sock on it."],
      ['me', 'On the lights?'],
      ['pia', "On your hand. It didn't help. The sock has a hole now."],
      { choice: [
        { t: '"Go back to sleep, Pia."', set: { pia_shut: 1 }, note: 'Pia will find out anyway. She always does.', steps: [
          ['pia', "It's breakfast. I'm twelve, not stupid."],
          ['think', "She eats her bread staring at my hands. She doesn't ask again. That's worse."]] },
        { t: "\"It's a secret. Can you keep one?\"", set: { t_pia: 1 }, note: "Pia is keeping your secret. She's very good at it.", steps: [
          ['pia', "I've kept forty. You don't know about thirty-nine of them."],
          ['me', "What's the fortieth?"],
          ['pia', "Wex likes the baker's girl. That one was free."]] },
        { t: '"Nine? Were they in a ring, or a line?"', set: { pia_ring: 1 }, note: 'Pia noticed something you never saw.', steps: [
          ['nar', 'She looks pleased to be asked properly.'],
          ['pia', 'A ring. Then a line. Then they all pointed at the window.'],
          ['me', 'At what?'],
          ['pia', "The Registry tower. You can see it from your bed if you're lying wrong, which you were."],
          ['think', "Tonight I'm going into the Registry. Even asleep, my hands knew where I was going."]] }
      ] }
    ] },
    { ch: 'c18', after: 'start', steps: [
      { L: 'me', R: 'pia' },
      ['nar', "Last week's boat brought {N} one clean sock and a letter that was all weather. Inside the sock, folded very small, was a note the draft-office clerk never found."],
      { if: 'pia_ring', then: [
        ['pia', '"The last night you slept at home, your lights pointed out to sea. Then they turned round and pointed at the hill. Like they changed their mind."'],
        ['think', "I never told her where they sent me. Out to sea is right. I don't know about the hill."]
      ], else: [
        { if: 't_pia', then: [
          ['pia', '"Secret\'s still kept. I upgraded the sock. This is the second one."']
        ], else: [
          ['pia', "\"I knew what you did at night. I'm not saying how. That's my secret now.\""]
        ] }
      ] }
    ] },

    // Teo (c15): one E to another -> c16
    { ch: 'c15', after: 'c15b1', steps: [
      { L: 'me', R: 'teo' },
      ['nar', "Teo hasn't moved since the last hound went down. He stands on the shingle with his fists still green to the wrist, looking at the holes in the stones. Then at {N}."],
      ['teo', "We're both E."],
      ['teo', "Mine grew a bit past it. Moss on the knuckles. Then it stopped, like everybody's. You just threw something through three of them and a rock."],
      ['teo', 'So I have to ask. Is it something you did? Something I could do?'],
      { choice: [
        { t: "\"It grew. I don't know why. I don't know if it will for you.\"", set: { t_teo: 1 }, note: "Teo knows. It hurt him. He's still with you.", steps: [
          ['teo', '...Okay.'],
          ['teo', 'I hate that. Thank you for not lying to me.']] },
        { t: "\"Long Mile, right? We're all just bad at being measured.\"", set: { teo_hurt: 1 }, add: { heat: 1 }, note: "Teo saw you dodge. He tells Hanne you're hiding things.", steps: [
          ['nar', 'He laughs. Then he stops.'],
          ['teo', "Don't do that. Don't make it a joke when I asked you for real."]] },
        { t: "\"Your letter said where you'd stop. So did mine. Maybe letters are wrong.\"", set: { teo_hope: 1 }, note: 'You gave Teo hope. Be careful with it.', steps: [
          ['teo', "Don't."],
          ['nar', "He looks at his own knuckles like he's never seen them before."],
          ['teo', '...Can you say it again? Slower?']] }
      ] }
    ] },
    { ch: 'c16', after: 'start', steps: [
      { bg: 'wall', L: 'me', R: 'teo' },
      ['nar', "Before the tide's even out, Teo is on the beach stairs, coiling rope."],
      { if: 'teo_hope', then: [
        ['teo', 'I practised all night. Still just moss.'],
        ['teo', 'But it was very confident moss. That counts for something.']
      ], else: [
        { if: 'teo_hurt', then: [
          ['teo', "Hanne asked why I'm quiet. I said you're hiding things. She said we all are. It didn't help."]
        ], else: [
          ['teo', "I'm not angry. I want you to know that before you go in. I'm just doing sums about my life."]
        ] }
      ] }
    ] }
  ];
})();
