/* How you are, when you're talking to people. The mug's own page is in words/screens/mug.js.
   Change anything between the quote marks. A line on its own is them talking. [0, '...'] is the storyteller.

   D.WISE     when you're calm, there's one better thing to say, once a day. Each is what you say, and then what they say back.
              Everybody you know well has four, and they come in this order, once each. any: somebody who's only visiting
   D.SNAP     when you're frazzled, one of your answers starts like this. It goes in front of what you'd have said anyway, so it has to suit anything
   D.SNAPPED  how they take it. It's always the storyteller, because they've still got to answer what you said. phone: somebody you can't see */
(D => {
  D.WISE = {
    brenda: [
      [
        "You don't have to fix all of it today.",
        ["I know, love. I'd just like it written down somewhere that I could have."]
      ],
      [
        "You've gone quiet. You only go quiet when it matters.",
        [
          [0, "She straightens a towel that's already straight."],
          "It'd be my mum's birthday today. She'd have liked you.",
          "She'd have told you to get your hair cut."
        ]
      ],
      [
        "It won't all fall down if you sit.",
        [
          [0, "She sits. The two of you watch the yard for a minute, and it doesn't fall down."],
          "Well. I wouldn't have put money on that."
        ]
      ],
      [
        'You can be needed and be tired. You can be both.',
        ["Who told you that? That's very good. I'm having that on a tea towel."]
      ]
    ],
    keith: [
      [
        "You're only this loud when something's bothering you.",
        [
          'AM I?',
          [0, "He has a think. You've never heard him so quiet."],
          "It's the dahlias. There's a frost coming, and I can't be everywhere."
        ]
      ],
      [
        "I bet there's somebody who still misses your bus.",
        [
          'There was a little lad who used to wave at it, out of a window. Every morning, for years.',
          "Then one day he got on. He wasn't little any more. I let him ring the bell."
        ]
      ],
      [
        "You can just come for a sit. You don't have to bring a marrow.",
        [
          [0, 'He looks at the marrow under his arm as if somebody else has put it there.'],
          "I can't turn up with nothing in my hands. What would I do with them?"
        ]
      ],
      [
        "I think you're a bit lonely up there sometimes.",
        [
          "Get away. I've got four hundred onions.",
          [0, 'He looks at you for a bit longer than he needs to.'],
          'What time do you put the kettle on, as a rule?'
        ]
      ]
    ],
    femi: [
      [
        "You never say when you're tired. You just walk faster.",
        [[0, 'Femi slows down. Four dogs bump into the back of each other.'], "I didn't know I did that."]
      ],
      [
        "They don't need you to be cheerful. They only need you to turn up.",
        ['The dogs?', [0, "You weren't really talking about the dogs."], "Oh. That's a nice thing to say."]
      ],
      [
        'You can say no to people, you know.',
        ["I've tried. I get as far as 'I'm really sorry, but', and then I'm holding a lead."]
      ],
      [
        "I don't know how you stay so calm with them.",
        ["I don't. I just do everything slowly. It turns out that looks the same from the outside."]
      ]
    ],
    sam: [
      [
        "It's all right if today was only all right.",
        ['It was, a bit. Only all right.', [0, 'Sam looks relieved.'], 'I thought I had to make it sound better.']
      ],
      [
        'You noticed that before any of us did.',
        ["I notice most things. I don't always say.", [0, 'Sam thinks about it.'], "I'll say, next time."]
      ],
      [
        "If you're not sure about something, ask me. You can ask me twice.",
        [
          'Can I ask you something now, then?',
          [0, 'You wait.'],
          "I've forgotten what it was. I liked knowing I could, though."
        ]
      ],
      [
        "You've got a way with the frightened ones.",
        ["I think it's because I don't need anything off them. I'd like it if they came over. But I've got all day."]
      ]
    ],
    tess: [
      [
        "You're allowed not to know yet.",
        [[0, "She writes it down. Then she looks at what she's written."], 'Could you sign that?']
      ],
      [
        "It's the ones who worry that I'd want looking after mine.",
        ["My tutor said that. Well, she said 'You worry a lot', and I've decided that's what she meant."]
      ],
      [
        "You don't have to learn it all tonight.",
        ["I know. I've only got feet left.", [0, 'She counts.'], 'There are four of them, though.']
      ],
      ['Being scared of getting it wrong is most of getting it right.', ["Then I'm going to be BRILLIANT."]]
    ],
    dave: [
      [
        "You've put a lot right, you know.",
        [[0, 'He looks at his boots for a bit.'], "Not all of it. Not yet. I'll have that, though, if it's going."]
      ],
      [
        "You can't keep saying sorry with shelves.",
        [
          "I've got a lot of shelves left.",
          [0, 'He nearly laughs.'],
          "All right. I'll do you one more, and it'll just be a shelf."
        ]
      ],
      [
        "There's nobody here who's cross with you.",
        ['Barry is.', [0, 'He thinks about it.'], "No, you're right. That was about the lamp."]
      ],
      [
        "You're good at this. Not the wood, I mean. People.",
        ['Give over.', [0, "He's gone red, all the way up to the pencil behind his ear."]]
      ]
    ],
    ash: [
      [
        'You could leave one thing till tomorrow.',
        ['Which one?', [0, "The list's already out."], 'Could it be a small one?']
      ],
      ["I've never had to check your sums.", ["I check them. Twice. It's nice that you don't, though."]],
      [
        "What would happen if you didn't count them?",
        [
          "They'd still be there. I'd just have to trust them.",
          [0, 'Ash has a long think.'],
          "I'll start with the paper clips."
        ]
      ],
      [
        "You don't have to be useful to be welcome.",
        [
          [0, 'Ash goes very still. Then Ash writes it down, and then crosses it out.'],
          "I don't think I need to write that one down."
        ]
      ]
    ],
    maureen: [
      [
        'They come in for the pie. They stay because of you.',
        ['Get away.', [0, 'She dries the same cup for quite a while.'], "It's mostly the pie, duck."]
      ],
      ["You've remembered everybody's name.", ["It's all anybody wants, duck. That, and chips."]],
      [
        'What would you like, for a change?',
        [
          "I'd like...",
          [0, 'It takes her so long to think of something that you start to worry.'],
          "A boiled egg. That I've not boiled."
        ]
      ],
      ['You can let one table wait, you know.', ["I did that once, duck. He's still there. He does the quiz."]]
    ],
    farmer: [
      ["I like it that you don't say much.", ['Aye.', [0, "It's quite a warm one."]]],
      ["You'd miss them, if you ever sold up.", ["I'd miss Janet.", [0, 'You wait.'], 'All three.']],
      [
        "We wouldn't be here if it wasn't for you.",
        [[0, "He pulls a bit of hay out of a bale that didn't need it doing."], 'It were only grass.']
      ],
      [
        "How do you keep going, when it's a bad winter?",
        ['Put your coat on.', [0, 'He looks over at the pens, and then at you.'], 'You do and all.']
      ]
    ],
    vet: [
      [
        "You can't fix all of them. You've still got to go home.",
        [
          "That's what I tell the students.",
          [0, 'She picks her bag up, and puts it down again.'],
          'It sounds a lot better when somebody else says it.'
        ]
      ],
      [
        "I'd rather you told me the bad bit first.",
        ["I always do. It isn't to be unkind. Nobody can hear the good bit until they've had the other one."]
      ],
      ['When did somebody last say thank you?', ['A spaniel did, on Monday. Most of it went on my face.']],
      [
        'You explained that so I could understand it.',
        ["I've been told off for that. Apparently you're meant to use longer words, and look at your watch."]
      ]
    ],
    pemberton: [
      [
        "You don't need a reason to come round.",
        ['I have brought one regardless.', [0, "It's an umbrella. It isn't raining."], 'One likes to be prepared.']
      ],
      [
        'It must have been quiet, once you stopped going in to the office.',
        [
          'It was. I had rather looked forward to that.',
          [0, 'He straightens both his cuffs.'],
          'I find that I prefer a little noise. I should be obliged if you did not tell the rabbits.'
        ]
      ],
      [
        "I always feel better once you've checked a thing.",
        ['I always feel better once I have checked it. We are in complete agreement.']
      ],
      [
        "That cat's very lucky, whoever's cat it is.",
        [[0, 'He looks straight ahead.'], 'I imagine that its owner feels much the same. I would not know.']
      ]
    ],
    any: [
      [
        "You've come all this way. That's the hard bit done.",
        [[0, 'Their shoulders come down about an inch.'], 'I nearly turned round at the bus stop.']
      ],
      [
        "You can't get it wrong. We're only talking.",
        ['Oh, good.', [0, 'They breathe out.'], "I'd been practising in the car."]
      ],
      ["It isn't a daft question.", ["I've been waiting years for somebody to say that."]],
      [
        'What would you do, if it was up to you?',
        [[0, "They look at you as if nobody's ever asked them."], "What you're doing, I think. But with a hat on."]
      ],
      ['Come back and tell me how it goes.', ['I will, you know.', [0, 'You think they might.']]],
      [
        "You don't have to know about rabbits to be kind to one.",
        ["That's just as well. I thought that one was a cushion."]
      ],
      [
        'It sounds as if it has been a long week.',
        ["It's had about nine days in it, this one.", [0, 'They laugh, and it does them good.']]
      ],
      [
        "I'd rather have a slow yes than a quick one.",
        [
          "Nobody's ever told me to take longer over a thing.",
          [0, 'They sit down on the upturned bucket, and take longer over it.']
        ]
      ]
    ]
  };

  D.SNAP = ['Look.', 'Right.', 'Fine.', 'Yes. All right.', 'Honestly.', 'Obviously.', 'If you must know.'];

  D.SNAPPED = {
    brenda: [
      'That came out sharper than you meant. Brenda raises one eyebrow, and lets it go by.',
      "You didn't mean it to sound like that. Brenda picks a bit of hay off your shoulder, and waits."
    ],
    keith: [
      'That came out sharper than you meant. Keith takes a step back, and stands on his own foot.',
      'It sounds worse out loud. Keith looks into his flask until it has gone past.'
    ],
    femi: [
      'That came out sharper than you meant. Three dogs sit down.',
      'It sounds worse out loud. Susan gives you a look. Femi is too polite to.'
    ],
    sam: [
      'That came out sharper than you meant. Sam goes a bit pink, and has a look at the floor.',
      "You'd take that one back if you could. Sam's already decided you didn't mean it."
    ],
    tess: [
      'That came out sharper than you meant. Tess looks as if she might take your temperature.',
      "It sounds worse out loud. Tess writes something down, and you don't like to ask what."
    ],
    dave: [
      'That came out sharper than you meant. Dave puts his pencil back behind his ear, very slowly.',
      "It sounds worse out loud. Dave nods. He's had worse off a shed."
    ],
    ash: [
      "That came out sharper than you meant. Ash moves a pen, so that it's straight.",
      'It sounds worse out loud. You can see Ash working out which column to put it in.'
    ],
    maureen: [
      'That came out sharper than you meant. Maureen folds a tea towel at you.',
      "It sounds worse out loud. Maureen does the lunch rush on her own. She doesn't even blink."
    ],
    farmer: [
      'That came out sharper than you meant. Mr Oddy looks at the sky for a bit.',
      "It sounds worse out loud. Mr Oddy's face doesn't move. His hat does, slightly."
    ],
    vet: [
      "That came out sharper than you meant. Rebecca's been bitten by nearly everything, and she lets it go.",
      'It sounds worse out loud. Rebecca looks at you the way she looks at a cat in a basket.'
    ],
    pemberton: [
      'That came out sharper than you meant. Mr Pemberton does up a button that was done up already.',
      "It sounds worse out loud. Mr Pemberton bows his head, about an inch. He'll be writing that down later."
    ],
    phone: [
      "That came out sharper than you meant. There's a bit of a gap on the line.",
      'It sounds worse out loud. You can hear a clock ticking in their house.',
      "You didn't mean it to sound like that. You pull a face at the phone, which doesn't help."
    ],
    any: [
      "That came out sharper than you meant. There's a bit of a gap.",
      'It sounds worse out loud. They look at their shoes, and then they look at yours.',
      'That came out sharper than you meant. Somewhere behind you, a rabbit thumps.',
      "You didn't mean it to sound like that. They nod a bit too quickly.",
      'It sounds worse out loud. They let go of the gate.'
    ]
  };
})((globalThis.LD = globalThis.LD || {}));
