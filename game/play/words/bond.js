/* Two rabbits making friends: what they're like, what you see, and what it means. The rules are in js/bond.js.
   {a} is whoever's doing it, and {b} is the other one. Change anything between the quote marks.
   Nobody jokes once somebody's been hurt */
(D => {
  /* what each of them's like with other rabbits: [on their card, what you say to yourself when you find out] */
  D.LIKE = {
    bold: [
      ['Shy', '{n} lets everybody else go first.'],
      ['Easy-going', "{n}'s easy-going. {S} doesn't mind who's in charge."],
      ['Bold', "{n}'s bold. {S} likes to be in charge."]
    ],
    share: [
      ['Guards the food', '{n} stands over the bowl till it\'s empty. {S} guards {p} food.'],
      ["Doesn't mind sharing", "{n} doesn't mind sharing, if there's enough."],
      ['Likes to share', '{n} moves over at the bowl. {S} likes to share.']
    ],
    live: [
      ['Likes a nap', "{n} likes a nap, and then a rest from the nap."],
      ['Up and down', "{n}'s up for a while, and then down for a while."],
      ['Never sits still', "{n} never sits still. You'd need a friend who can keep up."]
    ]
  };
  /* what'd suit them, in a line. lively and calm are in old scrapbooks as well */
  D.MATE = {
    calm: 'Wants somebody quieter',
    patient: "Wants somebody who'll wait their turn",
    lively: 'Wants somebody to run about with',
    any: 'Gets on with nearly everybody'
  };
  /* the match, once you know them both: why it's a good one, or isn't */
  D.MATCH = {
    share: 'They both like to share.',
    mix: 'One bold, and one who doesn\'t mind. Nobody has to argue.',
    calm: 'Neither of them wants to be in charge.',
    bold: 'Two bold ones. They might take turns, and they might not.',
    bowls: 'They both guard their food. Tea could be tricky.',
    pace: "One never sits still, and the other's trying to sleep.",
    guard: 'Two bold ones, and somebody guards the food. That usually ends badly.'
  };

  /* ---------- what they do ----------
     see: what you see. means: what it was, once you've left them to it */
  D.MEETS = {
    wall: {
      see: [
        'They both look at the wall. Not the same wall.',
        "{a}'s found a corner. {b}'s found the other one.",
        "Nobody's said hello. {a}'s having a good look at the skirting board."
      ],
      means: ['Ignoring each other is a very good start.', "That isn't a snub. It's manners.", 'Being bored of each other is safe. Bored is good.']
    },
    look: {
      see: ['{a} looks at {b}. {b} looks at you.', "{a}'s up on two feet, having a proper look.", '{b} is being looked at, and pretends not to notice.'],
      means: ["Looking's free. Nobody minded.", 'Ears up, and no stamping. They\'re only nosy.', "They know who's here now, and nobody's cross about it."]
    },
    tunnel: {
      see: ['{a} goes in one end of the tunnel and comes out of the other.', "{a}'s in the tunnel. {b} is watching the wrong end."],
      means: ['Two ways out, so nobody ever gets stuck in there.', "Somewhere to go that isn't a corner. It helps."]
    },
    chase: {
      see: [
        '{a} chases {b}, once round, and then forgets why.',
        "There's some running about. Both of them have their ears up.",
        '{a} goes after {b}. {b} goes round the tunnel. {a} stops for a think.'
      ],
      means: ["That's them sorting out who's boss. It stopped by itself.", 'A bit of chasing is normal, as long as it stops. It stopped.', "Watch the ears, not the feet. Those ears were fine."]
    },
    nose: {
      see: ['Nose to nose, for one whole second.', '{a} puts {pa} nose on {b}. {b} thinks about it.'],
      means: ["That's hello.", "Short and polite. They'll do that a lot, if you let them."]
    },
    mount: {
      see: ['{a} climbs on {b}. {b} looks at you.', "{a}'s sitting on {b}, and both of them are looking somewhere else."],
      means: ["That's about who's in charge. It usually settles by itself.", "It isn't rude, for a rabbit. It's a meeting about who's the manager."]
    },
    near: {
      see: ["They're both sitting at the same end. It might be the sun.", "{a} sits down near {b}, and it's nearly on purpose.", "They're facing the same way, like two people at a bus stop."],
      means: ['Sitting close, and nobody\'s moved. Leave that alone.', 'Side by side is the best thing they\'ve done all day.']
    },
    tuft: {
      see: ['A small tuft of fur floats past. Nobody says whose.'],
      means: ["You had a look at them both. Not a mark. A bit of fluff is normal, and a bite isn't."]
    },
    eat: {
      see: ["{a}'s eating. {b} starts on the same pile.", "They're eating side by side. You can hear both of them."],
      means: ['Nobody eats next to somebody they\'re frightened of.', "Dinner together. That's a big one."]
    },
    wash: {
      see: ["{a} washes {b}'s ears. All of them. Twice.", "{b} puts {pb} head down, and {a} washes it."],
      ph: 'groom',
      means: ['Washing each other is as good as it gets.', 'Head down means "do my ears, please", and somebody did.']
    },
    heap: {
      see: ['{a} flops down against {b}, and that\'s both of them gone.', "They're asleep in a heap. You can't tell whose feet are whose."],
      ph: 'flop',
      means: ['Fast asleep on somebody you met last week.', "Nobody does that next to somebody they don't trust."]
    },
    /* the ones to do something about */
    flat: {
      see: [
        "They've both gone stiff. Ears flat back.",
        '{a} charges. {pA} ears are flat.',
        "{a}'s growling, and {b}'s ears have gone flat."
      ]
    },
    circle: {
      see: ["They're going round each other, faster and faster.", 'Round and round, nose to tail, and neither of them\'s playing.']
    },
    guard: {
      see: ["{a}'s standing over the greens with {pa} ears flat."]
    },
    /* and the rest */
    settle: {
      see: ["They're one each side of the board, having a wash.", "{a}'s end. {b}'s end. Nobody's looking at the board."]
    },
    enough: {
      see: ["They've both had enough for today. {a}'s gone to sit by the carrier.", "{b}'s yawning, and {a}'s looking at the door. That's enough for today."]
    }
  };
  /* what came of it, when it's more than what it means */
  D.MEETDO = {
    fight: ['Fur everywhere. You get the board between them.'],
    greens: ['You scatter the greens about, so nobody has to queue.', "Greens everywhere. They've each started at an edge."],
    plenty: ["There's plenty down already. They look at you, and carry on."],
    noneed: ["There was no need for that, but nobody minds. They've gone to their own ends."],
    out: ['You slide the board out again, slowly.'],
    parted: ['You slide the board in. They both stop. No harm done.', "In goes the board, and that's the end of that."],
    tempted: ["They've remembered they're hungry. The ears are coming up."],
    ignored: ["Nobody's looking at the greens. The ears are still flat."],
    passed: ["It passed, just about. It might not next time."],
    guards: ["It's the greens {a}'s bothered about, not {b}."]
  };
  /* where they've got to, on their page */
  D.BONDSAY = {
    start: "They haven't been introduced.",
    cold: "They've agreed to ignore each other.",
    warm: 'They sit at the same end now.',
    near: 'They eat side by side.',
    done: 'They sleep in a heap.'
  };
  /* what you say to yourself when a pair you moved in early comes back */
  D.SHAKY = 'They moved in together too early. Give them a few quiet days here before they go anywhere.';
  /* Rebecca, kindly, about what came first */
  D.FIRSTSIGN = {
    flat: "It was the ears. Flat back, and everybody stiff. That's when the board goes in. You'll know it next time.",
    circle: "Going round and round like that looks like a game, and it isn't. Board in, straight away. You'll know it next time.",
    guard: "It started over the food. When somebody stands over it with flat ears, that's the time for the board.",
    early: "They weren't ready to live together. Wait till they've eaten together, washed each other and slept in a heap. All three, every time."
  };
})(globalThis.LD);
