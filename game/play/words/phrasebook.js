/* The rabbit phrasebook: what rabbits do when they've got something to say. You learn each one the first time you see it.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his.
     n:     what it's called
     look:  what it looks like
     is:    what it means
     w:     the few words over a rabbit's head once you know it
     know:  what you say to yourself the next time you see it, in the notebook or sitting together
   It all agrees with the behaviour page on the rescue's own website */
(D => {
  D.PHRASE = {
    binky: {
      n: 'A binky',
      look: 'A jump, with a twist or a kick in the middle of it.',
      is: "{S}'s happy. There's nothing you've got to do about it, except enjoy it.",
      w: 'a binky!',
      know: "A binky. {S}'s happy."
    },
    flop: {
      n: 'A flop',
      look: 'Over sideways, all at once, as if somebody had switched {h} off.',
      is: "{S}'s comfy, and {s} feels safe. It gives everybody a fright the first time.",
      w: 'a flop',
      know: 'A flop. {S} feels safe.'
    },
    zoom: {
      n: 'Zoomies',
      look: 'Laps, flat out, and then a sudden stop.',
      is: 'Too much fun to keep in. Give {h} plenty of room, and mind your ankles.',
      w: 'zoomies',
      know: 'Zoomies. Too much fun to keep in.'
    },
    purr: {
      n: 'A tooth purr',
      look: "Teeth chattering, ever so gently, usually while you're stroking {h}.",
      is: "{S}'s happy. Keep your hand where it is.",
      w: 'purring',
      know: "Purring. {S}'d like more of that."
    },
    nudge: {
      n: 'A nudge',
      look: 'A shove with {p} nose.',
      is: "It's \"hello, I'm here\", or it's \"you're in my way\". You'll know which.",
      w: 'a nudge',
      know: 'A nudge. {S} wants something, or {s} wants you to move.'
    },
    chin: {
      n: 'Chinning',
      look: 'Rubbing {p} chin on something.',
      is: "There's scent under a rabbit's chin. You can't smell it, but {s} can, and now it's {p} bucket.",
      w: 'mine',
      know: "Chinning. {S}'s putting {p} name on it."
    },
    groom: {
      n: 'Grooming',
      look: 'Washing somebody else, mostly round the ears.',
      is: "It's how friends say so. Two rabbits who wash each other are getting on.",
      w: 'friends',
      know: "Grooming. They're friends."
    },
    circle: {
      n: 'Circling',
      look: 'Round and round your feet.',
      is: "{S}'s excited, or {s}'s in love with your boots. Neutering calms it down.",
      w: 'excited',
      know: "Circling. {S}'s pleased to see you."
    },
    stand: {
      n: 'Standing tall',
      look: 'Right up on {p} back legs, with {p} nose going.',
      is: "Something wants looking at. It might be danger. It might be what you've got in your hand.",
      w: 'what was that?',
      know: "Standing tall. {S}'s heard something."
    },
    thump: {
      n: 'A thump',
      look: 'One bang, with a back foot.',
      is: '"Look out!" Something\'s worried {h}. A few of them also do it when tea\'s late.',
      w: 'look out!',
      know: "A thump. Something's worried {h}."
    },
    hide: {
      n: 'Hiding',
      look: "Gone in the box, and {s} isn't coming out.",
      is: "{S}'s had a fright. Give {h} time. If {s} hides a lot more than {s} used to, ask the vet.",
      w: 'not today',
      know: 'Hiding. {S} needs a bit of peace.'
    },
    grind: {
      n: 'Loud teeth',
      look: 'Grinding you can hear from the door, sitting all hunched up.',
      is: "It isn't a purr. A purr's quiet. This can be pain, so it's one for the vet.",
      w: 'in pain?',
      know: 'Loud teeth. That can be pain.'
    },
    dig: {
      n: 'Digging',
      look: 'Digging, or chewing, or both at once.',
      is: "{S} isn't being naughty. It's what rabbits do. Give {h} something {s}'s allowed to wreck.",
      w: 'digging',
      know: "Digging. It's what rabbits do."
    }
  };
})(globalThis.LD);
