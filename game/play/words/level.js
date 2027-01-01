/* Your level: the skills you can pick, what's said on the night you go up, and the extra thing you can say to people once you're good company.
   The sums are in js/level.js, and the small words on the pages are in words/screens/level.js.
   Change anything between the quote marks. In D.COMPANY each one is what you say, and then what they say back. 0 is the storyteller.
   Nobody gets one of these when something's wrong, so none of them has to be careful */
(D => {
  /* at: the level you pick it at. n: its name. d: what it does. pic: its picture */
  D.SKILLS = {
    eyes: {
      at: 3,
      n: 'Sharp eyes',
      pic: 'eye',
      d: "You notice something's wrong a day before anybody else would, so there's a day more to put it right."
    },
    company: {
      at: 3,
      n: 'Good company',
      pic: 'talk',
      d: "You've always got one more thing to say. Nearly everybody's pleased you asked."
    },
    pennies: {
      at: 3,
      n: 'Good with pennies',
      pic: 'coin',
      d: "From Wednesday, the money book tells you what you'll need by Sunday night."
    },
    soft: {
      at: 6,
      n: 'Soft hands',
      pic: 'paw',
      d: 'Shy rabbits, frightened ones, and anybody who hardly knows you come round about a quarter sooner.'
    },
    face: {
      at: 6,
      n: 'A face they know',
      pic: 'people',
      d: 'The same people keep coming back to your stall, and they bring somebody. A fifth more, every time.'
    },
    handy: {
      at: 6,
      n: 'Handy',
      pic: 'tools',
      d: "Small repairs cost half as much, and so does anything under £50 for the yard. You'll put it up yourself."
    },
    match: {
      at: 9,
      n: 'Matchmaker',
      pic: 'heart2',
      d: "You can tell who might get on before they've ever met, and before you know the first thing about them."
    },
    calm: {
      at: 9,
      n: 'Calm voice',
      pic: 'mug',
      d: 'Cross people start off less cross. Anything that goes down badly does half the harm.'
    },
    bargain: {
      at: 9,
      n: 'Good eye',
      pic: 'star',
      d: 'You spot one bargain a week: food or bedding at half price, or a quarter off something for the yard.'
    },
    friend: {
      at: 12,
      n: 'Old friend',
      pic: 'heart4',
      d: 'When one of your rabbits really trusts you, the others can see it. They all settle a bit more every night.'
    },
    word: {
      at: 12,
      n: 'Good word',
      pic: 'post',
      d: 'Every happy family tells somebody about you, and a few days later that somebody writes in.'
    },
    waste: {
      at: 12,
      n: 'Waste not',
      pic: 'bale',
      d: 'Hay, greens and litter all go further. Nothing gets thrown away that had a day left in it.'
    }
  };

  /* what it says under the rosette, for each level. The first one's where everybody starts */
  D.LEVELSAY = [
    '',
    "You've got a shed, a rabbit and a broom. That's how it starts for everybody.",
    "You got through a day. Nobody tells you that's the hard one.",
    "You've stopped looking things up before you do them.",
    'You got the hay in without getting any of it down your neck.',
    'Somebody asked you a question today, and you just knew.',
    "You can tell who's thumping without looking up.",
    'You carried four water bowls at once, and nobody was there to see it.',
    'The dog walkers have started saying "ask at the rescue". That\'s you.',
    'You were halfway through a job before you noticed it used to be difficult.',
    "You've got a way of doing the round now. You'd be hard pushed to say what it is.",
    "There's hay in your good coat. There's hay in all your coats.",
    'Somebody rang for advice, and you were the one they asked for.',
    "You've started leaving things where the next person will need them.",
    "You can hear a rabbit who isn't eating. It's a sort of quiet.",
    "People come a long way to see how you do it. You'd like to know as well.",
    'You gave somebody the talk about hutches, and you did it so kindly that they thanked you.',
    "There's a mug here that nobody else uses. Nobody ever said it was yours.",
    "You've forgotten more about hay than most people ever learn.",
    "Somebody new asked how long it takes to get good at this. You said you'd let them know.",
    "You've got a shed, a lot of rabbits and the same broom. You wouldn't swap it."
  ];

  /* what got you here. n is how it's put on the page */
  D.LEVELBY = {
    care: ['Doing the whole round, day after day', 'tick'],
    rabbits: ['Sitting with them till they trusted you', 'paw'],
    pairs: ['Making friends of two rabbits, and keeping them that way', 'heart2'],
    eyes: ['Noticing things', 'eye'],
    poorly: ['Getting poorly rabbits better', 'heart4'],
    homes: ['Good homes', 'house'],
    people: ['Having time for people', 'talk'],
    stall: ['Raising money', 'coin'],
    made: ['Making things', 'tools'],
    places: ['Helping other places', 'map'],
    trouble: ['Getting out of trouble', 'sun']
  };

  /* ---------- one more thing to say ---------- */
  D.COMPANY = {
    brenda: [
      [
        'What did you do before you did this?',
        [
          'I was a dinner lady. Two hundred of them, love, every day.',
          "It's the same job. This lot just say less about the cabbage."
        ]
      ],
      [
        'How are your knees?',
        ["They're still there. The left one's gone up in the world. It can tell when a parcel's coming."]
      ],
      [
        'Is anybody making you a cup of tea?',
        [
          "Me? No. I'm the one who... well.",
          [0, "You put the kettle on. She sits there with her hands in her lap, as if somebody's told her off."]
        ]
      ],
      [
        "What's on the telly tonight?",
        ["It's the one with the vicar. It was him again last week, you know. It's nearly always him."]
      ],
      [
        'Who taught you to make soup?',
        [
          "My mum. She never wrote it down. She said if I was really listening, I wouldn't need it written down.",
          "I've made it for forty years. I still think there's something she didn't tell me."
        ]
      ],
      ['I like your scarf.', ["This? It's a tea towel, love. I was in a hurry in March, and I've stuck with it."]]
    ],
    keith: [
      [
        "What's doing well at the allotment?",
        [
          "Everything but me. The onions are up to here. I've started saying good morning to them, just to be on the safe side."
        ]
      ],
      [
        'Have you always been a gardener?',
        [
          'I drove a bus. Twenty-six years, the number 52.',
          "It's not that different. You set off on time, and you wait for things."
        ]
      ],
      ['Did you have a good breakfast?', ['Two eggs, and a tomato I know personally.']],
      [
        "What's the secret of a good compost heap?",
        ["Patience. And I've seen a fella ruin one with a grapefruit, so not that."]
      ],
      [
        'Do you ever sit down up there?',
        ["I've got a chair. It's got tomatoes on it. It's had tomatoes on it since May."]
      ],
      ['Is that a new flask?', ["It is. The old one had a good innings. I've put a geranium in it."]]
    ],
    femi: [
      ["Which one's your favourite dog?", ["You can't ask me that. It's Susan. You didn't hear it from me."]],
      [
        "What's it like out there at five in the morning?",
        ["It's mine. All of it. There's a man with a milk float who thinks it's his, but we've come to an arrangement."]
      ],
      ["Don't you ever want a lie-in?", ["I had one once. I didn't know what to do with it."]],
      [
        'How many leads have you got in that pocket?',
        [[0, 'It takes a while to count. There are nine, and half a biscuit.'], "That's not my biscuit."]
      ],
      ['Have you eaten?', ["I had some toast while I was walking a whippet. She had the crusts. That's the deal."]],
      ["Do the dogs know when it's Sunday?", ["They do, you know. They all walk like they've had a big lunch."]]
    ],
    sam: [
      [
        'What are you listening to at the moment?',
        [
          "It's a man reading out shipping forecasts. It's not for going to sleep. I just like that somebody's checking."
        ]
      ],
      [
        "You're good at this, you know.",
        [[0, 'Sam looks behind, in case it was for somebody else.'], 'Thanks. I might write that down.']
      ],
      [
        'Do you want the last biscuit?',
        ['Is it definitely going spare? Not just polite spare?', [0, "It's definitely going spare."]]
      ],
      [
        'Have you read anything good?',
        ["There's one about a lighthouse. Nothing's happened yet, and I'm on page two hundred. I'm really enjoying it."]
      ],
      [
        'Did you see the frost this morning? It was lovely.',
        ["Or the fog. Or whatever we had. I always like it when nobody's walked on it yet."]
      ],
      [
        "You don't have to say anything. I'm only having a sit.",
        [[0, "So you both have a sit. It's a good one."], "That was nice. I'd do that again."]
      ]
    ],
    tess: [
      [
        "How's college?",
        ["I got sixty-eight for wounds, and ninety-one for ferrets. I didn't see that coming, and nor did the ferret."]
      ],
      [
        'When did you last have a day off?',
        ["What's today?", [0, 'You tell her.'], 'Oh. I thought it was the other one.']
      ],
      [
        "What's the best thing you've learned this week?",
        [
          'Rabbits can see nearly all the way round, but not the bit right in front of their nose.',
          "So that's why they look so surprised by a carrot."
        ]
      ],
      [
        'Would you like something hot?',
        [
          "If it's in a mug, I'll drink it. I had cold pasta out of a lab beaker on Tuesday. It was clean. I'm nearly sure."
        ]
      ],
      [
        'Do you ever practise on anybody?',
        ["My dad. He's had his heart rate taken so often he's started asking for a sticker."]
      ],
      ['You look pleased.', ['I found a vein first time. In an orange. But still.']]
    ],
    dave: [
      [
        "How's the van?",
        ["She's fine. There's a noise, but it's stopped getting louder, so we've agreed to leave it."]
      ],
      [
        'What are you building at the moment?',
        ["Shelves, for our lass. She asked for two. I've done nine. I got into a rhythm."]
      ],
      [
        'Is that a new tape measure?',
        ["Eight metres. It locks both ways. I'm not showing off.", [0, 'He shows you. It locks both ways.']]
      ],
      [
        'What did you have for your dinner?',
        ["Cheese and pickle. I've had it every day for eleven years. I did try ham once. It was a funny week."]
      ],
      ['Do you miss the old job?', ["I miss the forklift. I don't miss what was on it."]],
      ["You're here a lot.", ["It's on my way home.", [0, "It isn't on his way home."]]]
    ],
    ash: [
      [
        "What's on the list today?",
        ["Fourteen things. I've put 'have a chat' as number nine, and we're early. That's fine. That's good, even."]
      ],
      [
        "What do you do when you're not here?",
        ["Jigsaws. I do the edges on a Friday, and then I've got the whole weekend to look forward to."]
      ],
      ['Do you ever lose anything?', ['I lost a pen lid once.', [0, "It's quiet for a second."], 'I think about it.']],
      ['Did you sleep all right?', ["Seven hours and ten minutes. I rounded it down, so I'd have some in hand."]],
      [
        'Your labels are really good.',
        [
          "Thank you. The machine's my own. It does two sizes. I've never had a reason to use the big one, but it's nice to know."
        ]
      ],
      ['What are you having for tea?', ["It's Tuesday food. It's not Tuesday. I had a wild week."]]
    ],
    maureen: [
      [
        "How's the café?",
        [
          "Heaving, duck. I had a coach party in. I said, it's the pie or it's the other pie, and they were good as gold."
        ]
      ],
      [
        "What's today's special?",
        ["It's whatever I said it was at eleven o'clock. It'll come back to me. It had a crust on."]
      ],
      ['Do you ever get five minutes to yourself?', ["This is it, duck. I'm having it now, with you."]],
      [
        'Has anybody ever told you that you do a lovely pie?',
        ["Only everybody. But you can say it again, I'm not made of stone."]
      ],
      [
        'Who opens up for you in the mornings?',
        ["Nobody. Me and the kettle, at six. We don't speak till it's boiled."]
      ],
      [
        "What's the oddest thing anybody's ordered?",
        ["Gravy, in a cup, with a lid. I didn't ask. He looked like he'd had a day."]
      ]
    ],
    farmer: [
      ["What's your tractor called?", ['Tractor.']],
      [
        "What's the best bit of the job?",
        [
          [0, 'He thinks about it for so long that you wonder if he heard.'],
          "Six o'clock.",
          [0, "He doesn't say which one."]
        ]
      ],
      ['Do you like living up there?', ["It's quiet.", [0, 'You wait.'], 'That was a yes.']],
      ['Would you like a cup of tea?', ["I've one in the tractor.", [0, 'He stays and has another one.']]],
      ['Have you got anybody to talk to?', ["I've a gate that squeaks. We get by."]],
      ['Was it a good year for hay?', ['It was a year.', [0, 'He pats the bale, quite gently.'], 'It was a good one.']]
    ],
    vet: [
      ['Have you had your lunch?', ["I had half a flapjack over a guinea pig. Don't write that down."]],
      [
        'Is it ever quiet at the surgery?',
        ["Nobody's allowed to say that word. Steph said it once, and we had eleven spaniels by teatime."]
      ],
      [
        'What made you want to be a vet?',
        [
          'I got a book about it when I was seven. It left out the paperwork, and the drains.',
          "I'd still do it. I'd like a word with whoever wrote the book, though."
        ]
      ],
      [
        "What's the strangest thing you've ever been paid with?",
        ['Eggs. A lot of eggs. We had meringues for a month, and one of the nurses has never been the same.']
      ],
      [
        "How's the tortoise?",
        [
          "He's furious. I moved his lamp four inches. He walked past me this morning without a word, and it took him an hour."
        ]
      ],
      [
        'You should get some sleep.',
        ["I should. I'm looking forward to it. I've been looking forward to it since about Thursday."]
      ]
    ],
    pemberton: [
      [
        'Is it a good crossword today?',
        ['It is adequate. Seventeen across is a disgrace, and I have written to say so.']
      ],
      [
        'What did you do before you retired?',
        [
          'I was a clerk. For forty-one years I wrote down what other people had done.',
          'Some of them had not done very much. I wrote that down as well.'
        ]
      ],
      [
        'Would you like a biscuit?',
        [
          'I do not eat between meals.',
          [0, 'He takes one, looks at it, and puts it in his top pocket.'],
          'I am simply looking after it.'
        ]
      ],
      [
        'Your roses look nice over the wall.',
        ['They are well behaved. I prune them in February, and I speak to them firmly in March.']
      ],
      [
        'Do you ever listen to any music?',
        ['I am fond of the cello. It is the only instrument that sounds as though it has thought about it first.']
      ],
      [
        'You must know everybody on this lane.',
        ["I know their bin days. One learns a great deal from a person's bin days."]
      ]
    ],
    /* somebody who doesn't come very often. It has to suit anybody, so it's mostly told by the storyteller */
    any: [
      [
        'Did you find us all right?',
        ['In the end. I asked a man with a wheelbarrow. He told me about his onions, and then he told me the way.']
      ],
      [
        'Would you like a sit-down?',
        [[0, "There's only the upturned bucket. They sit on it as if it's a proper chair, which is good of them."]]
      ],
      [
        "Mind your coat. That one's a chewer.",
        [[0, "They look down. It's a bit late for the bottom button."], 'I never liked that button.']
      ],
      ['Did you ever have a rabbit?', ['My cousin did. You had to knock before you went in the kitchen.']],
      ["You've got hay on you already.", ["I've only been here a minute.", [0, "That's about how long it takes."]]],
      [
        'Thanks for coming, and not just ringing.',
        ["I'd rather see who I'm talking to. And I'd heard there were rabbits."]
      ],
      [
        'What do you think of the place?',
        ["It's smaller than I thought.", [0, 'They have another look.'], "And there's a lot more going on in it."]
      ],
      ['Can I get you a cup of tea?', [[0, "They say no, thank you. Then they say well, if you're making one."]]],
      [
        'Take your time.',
        [
          [0, "They let go of the gate. They'd been holding on to it quite hard."],
          "Thank you. Everybody's always in such a hurry."
        ]
      ],
      [
        'Have you been on your feet all day?',
        ['Since six. Is it that obvious?', [0, 'You bring the bucket over. They sit on it.']]
      ]
    ]
  };
  /* who gets one of those, out of the people who only come now and then */
  D.STRANGERS = [
    'robin',
    'nora',
    'donor',
    'knitter',
    'callum',
    'teacher',
    'olu',
    'manager',
    'rep',
    'bride',
    'miss',
    'filmer',
    'mum'
  ];
  /* and when it isn't the time to ask anybody anything */
  D.NOTNOW = [
    'clover',
    'fourteen',
    't_teeth',
    't_box',
    't_rich2',
    't_moan',
    't_hide',
    't_tired',
    't_fox',
    't_storm2',
    't_heat2',
    'heatwarn',
    'gary_olu',
    'own'
  ];
})((globalThis.LD = globalThis.LD || {}));
