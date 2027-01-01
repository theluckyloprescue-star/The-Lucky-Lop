/* Surprises: things that come up along the way, whatever chapter you're in. The story itself is in story.js, and the strangers at the gate are in visitors.js.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back.
   small: small print under an answer, for what it costs or does. A line inside [0, '...'] is the storyteller. mind: who remembers it, and what for: those words are in people/.
   gap: how many days before it can happen again, and 0 is only ever once. c and r: when it makes sense.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital, {d} how many days they have been here */
(D => {
  Object.assign(D.PEOPLE, {
    knitter: {
      n: 'A lady from the knitting group',
      skin: 'b',
      hair: 'grey',
      top: 'yellow',
      style: 'curly',
      glasses: 1
    },
    shades: { n: 'A man in sunglasses', skin: 'a', hair: 'black', top: 'suit', style: 'short', glasses: 1 },
    rush: {
      n: 'A couple in a hurry',
      skin: 'a',
      hair: 'blonde',
      top: 'suit',
      style: 'long',
      with: { n: '', skin: 'b', hair: 'brown', top: 'navy', style: 'short' }
    },
    sponsors: {
      n: 'Two of your sponsors',
      skin: 'd',
      hair: 'grey',
      top: 'red',
      style: 'bun',
      with: { n: '', skin: 'c', hair: 'grey', top: 'cream', hat: 'flat' }
    }
  });

  D.STASH = [
    ['One gardening glove', 'The left one. You have been wearing two rights.'],
    ['A teaspoon', 'Made in Sheffield. She has good taste.'],
    ["Keith's prize label", 'It says "First". It is hers now.'],
    ["Brenda's pencil", 'Chewed at the serious end.'],
    ['A single sock', 'You have never owned this sock.'],
    ['Page 9 of the money book', 'The page about hay. Suspicious.'],
    ["The vet's biro", 'So that is where it went.'],
    ['A tennis ball', 'She does not play tennis. As far as we know.'],
    ['A wooden peg', 'There were six. Now there are five.'],
    ['A photo of herself', 'She has kept it very neat.'],
    ['The spare shed key', 'So that is how she gets in.'],
    ['A thank-you card', 'It was addressed to you. She has signed it.']
  ];
  D.NIGHT = [
    ['hedgehog', '2:14', 'A hedgehog. It read the sign and moved on.'],
    ['fox', '3:02', 'A fox tried the lock. The lock won.'],
    ['cat', '1:40', "Mr Pemberton's cat, on patrol. He says he hasn't got a cat."],
    ['owl', '4:11', 'An owl. Just looking.'],
    ['keith', '5:30', 'Keith, in his dressing gown, admiring the muck.'],
    ['badger', '2:47', 'A badger. It went past as if it owed somebody money.'],
    ['ivy', '3:33', 'Ivy, at the window. Looking at the camera.'],
    ['nothing', '0:00', 'Nothing at all. Then one leaf.']
  ];

  const rab = (g, f) => {
    /* somebody who's here, and not at the surgery, or Lorna's, or a foster home */
    const l = g.rab.filter(r => !r.away && !globalThis.Sim.away(r) && !r.kits && !r.q && f(r));
    return l.length ? l[(g.day * 7) % l.length] : null;
  };
  D.TWISTS = [
    {
      id: 't_hay',
      who: 'farmer',
      gap: 26,
      title: 'Mr Oddy has too much hay',
      why: 'You order often, and his barn is full',
      c: (g, S) => (g.stats.orders || 0) >= 4 && S.room(g, 'hay') * 1.2 - g.sup.hay > 45,
      say: [
        "Barn's full.",
        "I cut too much. You can have five bales for the price of three, if you've somewhere to put them."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll have all five, please.",
          small: '£30. They fill the store',
          them: [
            'Right.',
            [0, 'He throws them over the gate one at a time, and never takes his other hand out of his pocket.']
          ],
          fx: { cash: -30, hay: 70 }
        },
        { you: 'Could I have two?', small: '£14', them: ["Two's good."], fx: { cash: -14, hay: 28 } },
        { tone: 'no', you: "I've got plenty, thanks.", them: ['Suit yourself.', [0, 'He says it kindly.']], fx: {} }
      ]
    },
    {
      id: 't_leak',
      who: 'brenda',
      gap: 0,
      title: 'The roof is dripping',
      why: "It's raining, and the roof's older than you are",
      c: (g, S) => S.weather(g).k === 'rain' && !S.has(g, 'insulation') && S.pen(g, 'Q') && g.day > 12,
      say: [
        "There's a drip in the shed, love. It's landing right on the quarantine pen.",
        "It's got quite a nice beat to it. But still."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll get it mended properly.",
          small: "£42. It won't come back",
          them: ["My brother-in-law'll do it. He never stops talking, but he does stop drips."],
          fx: { cash: -42, fix: 1 }
        },
        {
          you: "Where's the bucket?",
          small: '40 minutes. It will come back',
          them: ["It's under the drip, love. I'm not daft.", [0, "There's a frog in it already."]],
          fx: { mind: { brenda: ['bucket', 3] }, min: 40, later: ['t_leak2', 6] }
        },
        {
          tone: 'blunt',
          you: "It's only a drip.",
          small: 'Free, and damp',
          them: ['It is now.', [0, "By teatime, everybody's moved over to the dry side."]],
          fx: { well: -7, later: ['t_leak2', 4] }
        }
      ]
    },
    {
      id: 't_leak2',
      forced: 1,
      who: 'brenda',
      title: 'The drip is back',
      why: 'It was never really mended',
      say: ["You remember the drip? Well, it's brought its family."],
      opts: [
        {
          you: 'Right. Mend all of it.',
          small: "£58. It's got bigger",
          them: ['Thank you, love.', [0, 'It goes very quiet in there. You miss the beat a bit.']],
          fx: { cash: -58, fix: 1 }
        },
        {
          tone: 'funny',
          you: 'Have we got another bucket?',
          small: '1 hour, and a damp shed',
          them: ['That makes four. I can nearly get a tune out of them.'],
          fx: { min: 60, well: -5, later: ['t_leak2', 6] }
        }
      ]
    },
    {
      id: 't_fox',
      who: 'keith',
      gap: 50,
      title: 'Paw prints',
      why: 'Foxes are hungry at this time of year',
      own: 'run',
      c: (g, S) => S.season(g.day) >= 2,
      say: [
        "You've had a fox. There are prints all down the side of your runs, and they're not small.",
        "It's tried every lock, one after the other. I'd give it a job."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll get some better locks.",
          small: '£26. It gives up for good',
          them: ["That's right. Let it go and look at somebody else's.", [0, "It goes and looks at Mr Pemberton's."]],
          fx: { mind: { keith: ['fox', 4] }, cash: -26, fix: 1 }
        },
        {
          you: "I'll go round and check them all.",
          small: '45 minutes',
          them: [[0, "They're all shut. You check them twice, and then once more, in bed, in your head."]],
          fx: { min: 45, you: -6 }
        },
        {
          tone: 'blunt',
          you: "It didn't get in, though, did it?",
          small: 'It will be back, and everybody will hear it',
          them: ['Not last night.', [0, 'It comes back at three. Nobody gets hurt. Nobody gets any sleep, either.']],
          fx: { well: -8, hearts: -0.15, trust: -0.05 }
        }
      ]
    },
    {
      id: 't_paper',
      meet: 1,
      who: 'nora',
      gap: 32,
      title: 'Nora from the paper',
      why: 'People keep mentioning you to her',
      lv: 7,
      c: g => g.trust >= 3,
      say: [
        "Hi, I'm Nora, I'm from the paper. It's eight pages, and two of them are about bins.",
        "I've got half a page on Thursday. It was going to be potholes again. What would you put in it?"
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Write about one rabbit. People like to meet somebody.',
          small: '10 new supporters',
          them: [
            "That's good. Can I take a photo?",
            [0, "It comes out on Thursday. Ivy's in the background, disapproving."]
          ],
          fx: { S: 10 }
        },
        {
          tone: 'blunt',
          you: 'Write about what it costs.',
          small: '£70 arrives, and 3 supporters',
          them: ['How much can hay be?', [0, 'You tell her. She writes it down, and then she underlines it.']],
          fx: { S: 3, money: 70 }
        },
        {
          you: 'Write about how much room they need.',
          small: '5 supporters. Fewer calls later on',
          them: ["Three metres by two? I haven't got that. I share a desk."],
          fx: { S: 5, county: 4, shop: 5 }
        }
      ]
    },
    {
      id: 't_moan',
      who: 'mum',
      gap: 14,
      title: "Somebody isn't happy",
      why: 'A rabbit came back, and people talk',
      c: g => (g.lastBack && g.day - g.lastBack < 9) || g.trust < 2,
      say: [
        "You're the rabbit place, aren't you? I heard you had one come back.",
        "My friend says it's always a mess in here. She's never been, but she says it."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Come in and have a look for yourself.',
          small: '1 hour. Everything on view',
          them: [[0, 'She stays for two hours.'], "It's a lot cleaner than my friend's, I'll tell you that."],
          fx: { min: 60, trust: 0.25, S: 2 }
        },
        {
          tone: 'blunt',
          you: 'One did come back. Shall I tell you why?',
          small: '15 minutes',
          them: [[0, 'You tell her, and she listens to all of it.'], 'Well. That does make sense, actually.'],
          fx: { min: 15, trust: 0.1 }
        },
        {
          tone: 'no',
          you: 'Mm.',
          small: 'She will say it for you',
          them: ['Mm.', [0, 'She tells the whole queue in the post office.']],
          fx: { trust: -0.15 }
        }
      ]
    },
    {
      id: 't_party',
      meet: 1,
      who: 'mum',
      gap: 0,
      title: 'A birthday party',
      why: 'She saw your photos on Thump',
      c: g => (g.posts || 0) >= 3,
      say: [
        "Hiya! It's my little one's birthday on Saturday. Can we hire four of the rabbits?",
        "They'll love it. There's going to be a bouncy castle."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Could the party come to us? Just as far as the gate.',
          small: '20 minutes. The rabbits stay where they are',
          them: [
            "Oh, that's a much better idea. What do I do with the bouncy castle?",
            [0, 'Keith has it for the afternoon.']
          ],
          fx: { min: 20, county: 2, S: 2 }
        },
        {
          you: 'I could come and give a talk. No rabbits, though.',
          small: '75 minutes, £25',
          them: [
            [0, 'Eleven children now know what a dewlap is. So do their parents.'],
            'My brother wants to know if you do weddings.'
          ],
          fx: { min: 75, cash: 25, county: 3, talk: 1 }
        },
        {
          you: 'Go on, then.',
          small: '£90. The rabbits will hate it',
          them: [[0, 'They come home with icing on. Nobody will look at you.']],
          fx: { cash: 90, hearts: -0.6, well: -10, trust: -0.35 }
        }
      ]
    },
    {
      id: 't_hat',
      ch: 2,
      meet: 1,
      who: 'donor',
      gap: 0,
      title: 'A generous offer',
      why: "You've got enough supporters to get noticed",
      c: g => g.S >= 90,
      say: [
        "I simply adore rabbits. I've never actually met one.",
        "I'd like to give you £250. And in return, I'd like you to name the place after me. It's Philippa. There's one L in it, and three Ps."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'How about a bench with your name on it?',
          small: '£140, and a bench',
          them: [
            'A bench! With a plaque?',
            [0, 'She sits on it for an hour, with her back to the rabbits, reading the plaque.']
          ],
          fx: { cash: 140, min: 20, trust: 0.05 }
        },
        {
          tone: 'no',
          you: "That's very kind, but it's got a name.",
          small: 'She leaves £30 anyway',
          them: ['Quite right. I was testing you.', [0, "She wasn't testing you."]],
          fx: { cash: 30, trust: 0.15 }
        },
        {
          you: "Philippa's Rabbits. Done.",
          small: '£250. You would have to repaint the sign',
          them: [[0, 'People came to ask what happened to the old name. So did Ivy.']],
          fx: { cash: 250, trust: -0.5, good: -1.5 }
        }
      ]
    },
    {
      id: 't_muesli',
      meet: 1,
      who: 'rep',
      gap: 0,
      title: 'Forty free bags',
      why: 'Word has reached a man with a warehouse',
      lv: 4,
      say: [
        "All right? I've got forty bags of rabbit muesli in the van. Lovely colours in it.",
        "It's free! We just need it gone by Friday, because of the smell. There isn't a smell."
      ],
      opts: [
        {
          tone: 'no',
          you: 'No, thanks. They only pick out the sugary bits.',
          them: [
            'Is that bad?',
            [0, "You tell him what it does to their teeth. He's a lot quieter after that, and he takes a leaflet."]
          ],
          fx: { county: 1, trust: 0.05 }
        },
        {
          tone: 'funny',
          you: 'I know a man with a compost heap.',
          small: '20 minutes. Keith gives you £12',
          them: [[0, 'Keith now has the most colourful compost in the county.']],
          fx: { min: 20, money: 12 }
        },
        {
          you: "If it's free, I'll have it.",
          small: 'Saves buying a bag of pellets',
          them: [[0, 'They eat all the red bits. Then they all have tummy ache.']],
          fx: { pellets: 100, well: -14 }
        }
      ]
    },
    {
      id: 't_knit',
      meet: 1,
      who: 'knitter',
      gap: 0,
      title: 'Twelve tiny jumpers',
      why: 'Your supporters wanted to help, and they had wool',
      c: g => g.S >= 45,
      say: [
        "Hello! We're the knitting group. The others are in the car. They're shy.",
        "We've made jumpers for your rabbits. There are twelve of them, and they've all got pockets."
      ],
      opts: [
        {
          tone: 'kind',
          you: "They're lovely. Could we sell them for teddies?",
          small: '£36',
          them: ["Oh, that's clever. A teddy would hold still for the buttons."],
          fx: { cash: 36, S: 2 }
        },
        {
          you: "Let's try one on. Just for a photo.",
          small: '8 new supporters. Somebody will sulk',
          them: [[0, "Everybody loves the photo. The rabbit isn't speaking to you."]],
          fx: { S: 8, hearts: -0.3 }
        },
        {
          tone: 'funny',
          you: 'That one would fit our teapot.',
          small: 'You and your helpers feel cheered up',
          them: ['Would it? Let me see.', [0, "The teapot's got a jumper on. It keeps a biscuit in the pocket."]],
          fx: { mood: 14, you: 12 }
        }
      ]
    },
    {
      id: 't_row',
      ch: 2,
      who: 'brenda',
      gap: 24,
      title: 'The broom',
      why: 'Two people have been sharing one broom',
      c: g => g.help.filter(h => h.duty !== 'off').length >= 2,
      say: ["Somebody's moved my broom.", "I'm not going to say who it was, love. I'm just going to say it near them."],
      opts: [
        {
          you: "I'll buy a second one.",
          small: '£9',
          them: ["You don't have to do that. The one with the green handle, please."],
          fx: { mind: { brenda: 'broom' }, cash: -9, mood: 12 }
        },
        {
          tone: 'kind',
          you: "Let's all stop and have a cup of tea.",
          small: '25 minutes',
          them: [[0, 'Nobody says sorry, but somebody passes the biscuits. It seems to come to the same thing.']],
          fx: { min: 25, mood: 18, you: 6 }
        },
        {
          tone: 'blunt',
          you: "You're all grown up. Sort it out.",
          small: "They won't",
          them: ['Right.', [0, "There's a line down the middle of the shed now. It's made of hay."]],
          fx: { mood: -18 }
        }
      ]
    },
    {
      id: 't_hide',
      who: 'brenda',
      gap: 12,
      title: '{n} is under the shed',
      why: '{S} is shy, and a lorry went past',
      r: g => rab(g, r => r.trait === 'shy' && r.hearts < 3.5 && r.pen.length === 1),
      say: ["{n}'s under the shed, love. It was that lorry.", "I can see one ear. I've been having a chat with it."],
      opts: [
        {
          tone: 'kind',
          you: "I'll lie down here with some hay, and wait.",
          small: '50 minutes. {S} comes out when {s} is ready',
          them: [[0, 'Forty-nine minutes. Then a nose, and then all the rest of {h}.']],
          fx: { min: 50, rh: 0.6 }
        },
        {
          tone: 'blunt',
          you: "I'll crawl in and get {h}.",
          small: '10 minutes. {S} will remember it',
          them: [[0, "You've got {h}. You haven't got {p} good opinion."]],
          fx: { min: 10, rh: -0.7 }
        },
        {
          you: 'Leave the gate open. {S} knows where {s} lives.',
          small: '25 minutes',
          them: [[0, '{S} walks straight past you and goes back to bed, as if nothing had happened.']],
          fx: { min: 25, rh: 0.15 }
        }
      ]
    },
    {
      id: 't_eat',
      who: 'brenda',
      gap: 0,
      title: '{n} has eaten the accounts',
      why: 'They were on the floor, near somebody greedy',
      r: g => rab(g, r => ['greedy', 'messy', 'digger'].includes(r.trait) && r.pen.length === 1),
      say: ["Now, don't be cross, love. {n}'s eaten February.", 'All of it. {S} started with the pound signs.'],
      opts: [
        {
          you: "I'll write it out again.",
          small: '45 minutes',
          them: ["It could've been worse. It could've been a long month."],
          fx: { min: 45 }
        },
        {
          tone: 'blunt',
          you: "I'll guess.",
          small: 'About £14 in mistakes',
          them: [[0, "You're £14 out. You'll never know which bit you guessed wrong."]],
          fx: { cash: -14 }
        },
        {
          tone: 'funny',
          you: "Get a photo. That's going on Thump.",
          small: '£14 in mistakes, 5 supporters',
          them: [
            [0, "It's the most popular thing you've ever posted. An accountant writes in, to ask if you're all right."]
          ],
          fx: { cash: -14, S: 5 }
        }
      ]
    },
    {
      id: 't_storm',
      who: 'keith',
      gap: 40,
      title: 'A storm is coming',
      why: "Keith feels it in his knee, and it's on the radio",
      c: (g, S) => S.season(g.day) === 2 && S.sd(g.day) > 4,
      say: [
        "There's a big wind coming tonight. My knee's been going since breakfast.",
        "It's never wrong, this knee. It was wrong once, but that was the other one."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Then let's tie everything down.",
          small: '1 hour now',
          them: ["You hold it, and I'll shout.", [0, 'Nothing moves all night. The knee was right.']],
          fx: { mind: { keith: 'knee' }, min: 60, you: -7 }
        },
        {
          you: "I'll get some straps from Bodge & Queue.",
          small: '£24',
          them: [[0, 'The shed is wearing a seat belt.']],
          fx: { cash: -24 }
        },
        {
          tone: 'blunt',
          you: "It'll be all right.",
          small: 'Something will need mending',
          them: [
            "That's what I said to my last greenhouse.",
            [0, 'You lie awake, and listen to the roof thinking about it.']
          ],
          fx: { later: ['t_storm2', 1] }
        }
      ]
    },
    {
      id: 't_storm2',
      forced: 1,
      who: 'keith',
      title: 'The wind won',
      why: 'Nothing was tied down',
      say: [
        "The good news is that we've found the panel off your run.",
        "The bad news is that it's in my greenhouse. And it didn't use the door."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll pay to have it mended. Yours as well.",
          small: '£62',
          them: ["You don't have to do mine.", [0, 'You do his as well. He has to go and look at a hedge.']],
          fx: { mind: { keith: ['run', 5] }, cash: -62, fix: 1 }
        },
        {
          you: "I'll mend it myself.",
          small: '£14 and 3 hours',
          them: [[0, "It's mended. It leans a bit."], "It's not leaning. It's looking at something."],
          fx: { mind: { keith: ['run', 5] }, cash: -14, min: 180, you: -14, fix: 1 }
        }
      ]
    },
    {
      id: 't_frost',
      who: 'brenda',
      gap: 45,
      title: 'The water has frozen',
      why: 'It was below zero last night',
      c: (g, S) => ['frost', 'snow'].includes(S.weather(g).k) && !(g.flags || {}).bowls,
      say: [
        "Their water's frozen, love. Every bowl's got a lid on it this morning.",
        'They keep licking it, and then looking at me.'
      ],
      opts: [
        {
          you: "I'll get the insulated bowls.",
          small: '£28. Sorted, every winter',
          them: [[0, 'Warm bowls. Ivy put her chin on hers, and left it there.']],
          fx: { cash: -28, flag: 'bowls' }
        },
        {
          tone: 'kind',
          you: "We'll carry warm water round all day.",
          small: '90 minutes, and cold hands',
          them: [
            "I'll do the kettles. You do the walking.",
            [0, "You can't feel your fingers, but everybody's had a drink."]
          ],
          fx: { min: 90, you: -9 }
        },
        {
          tone: 'blunt',
          you: "It'll melt.",
          small: "Rabbits need water that isn't ice",
          them: [[0, 'It melts at three. That was too long.']],
          fx: { well: -14, trust: -0.1 }
        }
      ]
    },
    {
      id: 't_bang',
      who: 'femi',
      gap: 45,
      title: 'Fireworks on Friday',
      why: "It's that time of year",
      c: (g, S) => !!g.beats.femi && S.season(g.day) === 2 && S.sd(g.day) >= 3 && S.sd(g.day) <= 9,
      say: [
        "There's a big firework display in the next field on Friday. I saw the van.",
        'My lot spend it in the bath. I have to get in with them.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "Let's make every pen cosy.",
          small: '1 hour. Extra hay, covers on, radio on',
          them: [
            "I'll bring my radio. It only gets the shipping forecast, but they'll like him.",
            [0, 'They do like him.']
          ],
          fx: { mind: { femi: ['bang', 7] }, min: 60, hay: -8 }
        },
        {
          you: "I'll ask them to do the quiet sort.",
          small: '30 minutes, and a nice letter',
          them: [[0, 'It\'s mostly sparkles. Somebody over the wall shouts "Very tasteful!"']],
          fx: { mind: { femi: ['bang', 7] }, min: 30, trust: 0.06, good: -0.4 }
        },
        {
          tone: 'blunt',
          you: "They'll be all right.",
          small: 'Everybody will be frightened',
          them: ['Are you sure?', [0, 'It goes on for an hour. Nobody comes out for breakfast.']],
          fx: { hearts: -0.3, well: -9, bang: 1 }
        }
      ]
    },
    {
      id: 't_choc',
      who: 'callum',
      gap: 45,
      title: 'A chocolate rabbit',
      why: "It's nearly Easter",
      c: (g, S) => S.season(g.day) === 0 && S.sd(g.day) >= 7 && g.day > 14,
      say: [
        'People buy a rabbit at Easter, and then they ring you up in June. Have I got that right?',
        'So what if they bought a chocolate one? I can get them for you at cost.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "Callum, that's brilliant.",
          small: '£20 and an hour. £58 back, and fewer calls',
          them: [[0, "They've all gone by noon."], "Nobody's ever rung up in June about a chocolate one."],
          fx: { cash: -20, min: 60, money: 58, county: 4, shop: 6 }
        },
        {
          you: 'Could you just put some posters up?',
          small: '30 minutes. Fewer calls',
          them: [
            'What do you want on them?',
            [0, '"Easter lasts four days. A rabbit lasts ten years." People stop to do the sum.']
          ],
          fx: { min: 30, county: 2, shop: 3 }
        },
        {
          tone: 'no',
          you: 'Not this year.',
          small: 'Somebody will ring in June',
          them: ['Fair enough.', [0, "He leaves you the sample. It's very good."]],
          fx: {}
        }
      ]
    },
    {
      id: 't_xmas',
      who: 'brenda',
      gap: 45,
      title: "Rabbits aren't presents",
      why: "It's nearly Christmas",
      c: (g, S) => S.season(g.day) === 3 && S.sd(g.day) >= 3 && S.sd(g.day) <= 8,
      say: [
        "Nobody's going to a new home till January, love. Same as every year. They're not presents.",
        "I'll do the sign. What are you like with a mince pie?"
      ],
      opts: [
        {
          tone: 'kind',
          you: "Let's have a mince pie morning.",
          small: '2 hours. £64 and 6 supporters. No goodbyes for 5 days',
          them: [
            [0, 'Nobody takes a rabbit home. Everybody takes a leaflet and a pie.'],
            'I had four. I was testing them.'
          ],
          fx: { mind: { brenda: 'pies' }, min: 120, cash: 64, S: 6, county: 4, trust: 0.1, pause: 5, shop: 6 }
        },
        {
          tone: 'funny',
          you: "You've never had my pastry. Just do the sign.",
          small: 'No goodbyes for 5 days',
          them: [[0, 'The sign has a robin on it. The robin looks as if it means it.']],
          fx: { county: 2, trust: 0.1, pause: 5, shop: 3 }
        }
      ]
    },
    {
      id: 't_school',
      lv: 9,
      meet: 1,
      who: 'teacher',
      gap: 17,
      title: 'Class 3 have questions',
      why: "They've been reading your posts out loud",
      c: g => (g.posts || 0) >= 3,
      say: [
        "Hello! I teach Class 3. I've been reading them your posts, and now they've got questions.",
        "There are forty-one of them, and some are even about rabbits. Could you come in? There'll be a hamster."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'd love to.",
          small: "2 hours. They'll never forget it",
          them: [
            [0, 'One of them asks if you\'re a rabbit. You say "not officially".'],
            "They haven't talked about anything else. The hamster's furious."
          ],
          fx: { min: 120, talk: 1, county: 4, S: 3, shop: 14 }
        },
        {
          you: 'Could one of my helpers do it?',
          small: 'Tires them out a bit',
          them: [[0, 'They come back with a drawing, and glitter in one ear.']],
          fx: { talk: 1, county: 2.5, mood: -8, shop: 9, needHelp: 1 }
        },
        {
          tone: 'no',
          you: 'Not just now, sorry.',
          small: "They'll ask again",
          them: ["Never mind. The hamster can do it. He's heard me enough times."],
          fx: {}
        }
      ]
    },
    {
      id: 't_olu',
      ch: 2,
      who: 'olu',
      gap: 13,
      title: 'Olu is full',
      why: 'Other rescues help you. Sometimes it goes the other way',
      c: (g, S) => S.room1(g) && g.fav <= 2,
      say: [
        "I've got fourteen pens and sixteen rabbits, and I'm not going to tell you where the other two are sleeping.",
        'Could you take one off me? This one needs a bit of extra looking after.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Of course. Hand them over.',
          small: 'Uses a pen, and needs nursing. 2 favours back',
          them: ["You're a star.", [0, 'Olu drives off before you can change your mind.']],
          fx: { arr: { ill: '?' }, fav: 2 }
        },
        {
          you: "Yes, if you've got any hay.",
          small: 'Uses a pen, and needs nursing. 3 bales, 1 favour',
          them: ["I've always got hay. It's pens I can't get."],
          fx: { arr: { ill: '?' }, fav: 1, hay: 42 }
        },
        {
          tone: 'no',
          you: "I can't this time, Olu.",
          small: 'Olu understands',
          them: ["No, it was worth asking. I can always have a wash at my sister's."],
          fx: {}
        }
      ]
    },
    {
      id: 't_claim',
      who: 'shades',
      gap: 0,
      title: '"That\'s my rabbit"',
      why: 'He says he saw {n} online',
      r: g =>
        (g.posts || 0) >= 2 ? rab(g, r => /found|left/.test(r.from) && !r.star && !r.pair && r.pen.length === 1) : null,
      say: ["You've got my rabbit. I saw it on Thump, and I'd know it anywhere.", 'Which one is it, again?'],
      opts: [
        {
          tone: 'blunt',
          you: 'Have you got a photo of the two of you?',
          small: '10 minutes',
          them: ['Course I have.', [0, "He shows you a photo. It's a cat."]],
          fx: { min: 10, trust: 0.08 }
        },
        {
          you: "Let's see if {s}'s got a chip.",
          small: '40 minutes. Nobody argues with a chip',
          them: [
            "You do that. I'll wait here.",
            [0, "There's no chip. By the time you get back, there's no man either."]
          ],
          fx: { min: 40, trust: 0.12, vetxp: 1 }
        },
        {
          you: 'Oh. Well, here {s} is.',
          small: 'You would never find out what happened',
          them: [[0, "He puts {h} on the front seat, without a carrier. You've thought about it ever since."]],
          fx: { lose: 1, trust: -0.5 }
        }
      ]
    },
    {
      id: 't_box',
      ch: 2,
      who: 'femi',
      gap: 15,
      title: "There's a box at the gate",
      why: 'Everybody knows where you are now',
      c: g => !!g.beats.femi && g.trust >= 2.4,
      say: [
        "This was here when I got in. I think it's been out all night.",
        'There\'s a rabbit in it, and a note. It just says "sorry".'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Quick, bring it in.',
          small: 'Needs the quarantine pen. Very frightened',
          them: [[0, "You keep the note. You couldn't say why."]],
          fx: {
            mind: { femi: ['box', 5] },
            arr: { ill: 'fear', from: 'left at the gate, with a note that said sorry' }
          }
        },
        {
          you: "I'll ring Olu.",
          small: 'Uses 1 favour',
          them: [[0, 'Olu gets there in twenty minutes, with a blanket.']],
          fx: { fav: -1 }
        },
        {
          you: 'Somebody must have room. Pass me the phone.',
          small: '90 minutes. Somebody will have room',
          them: [[0, 'The ninth one says yes.']],
          fx: { min: 90, you: -7 }
        }
      ]
    },
    {
      id: 't_rich',
      who: 'rush',
      gap: 45,
      title: 'A shortcut',
      why: "They've seen {n}, and they don't like forms",
      r: g =>
        g.cash < 170 && g.day > 8 ? rab(g, r => r.hearts >= 1.8 && !r.star && !r.pair && r.pen.length === 1) : null,
      say: [
        "We'll give you £250 for {n}. In cash. We've left the car running.",
        "We don't do forms. We're both very busy people."
      ],
      opts: [
        {
          tone: 'no',
          you: 'No form, no rabbit.',
          small: '{n} stays with you',
          them: ['Do you know who we are?', [0, "You don't. They drive off, and {n} doesn't even look up."]],
          fx: { trust: 0.15, S: 3 }
        },
        {
          you: 'In cash? All right.',
          small: 'No check. No idea where {s} is going',
          them: [[0, "It's a very quiet afternoon."]],
          fx: { cash: 250, lose: 1, keep: 1, trust: -0.3, later: ['t_rich2', 4] }
        }
      ]
    },
    {
      id: 't_rich2',
      forced: 1,
      /* until you've been told Femi's name */
      who: 'walker',
      met: ['femi', { who: 'femi' }],
      title: '{n} is back',
      why: 'The people with no time for forms had no time for a rabbit',
      say: [
        'I know this one from the photos. This is {n}.',
        "{S} was in a lay-by. {S} let me pick {h} up. That's how I knew something was wrong."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Come on, {n}. You're home.",
          small: '{S} needs feeding up, and has stopped trusting people',
          them: [
            [0, '{S} goes straight to the back of the pen, and faces the wall.'],
            'Give {h} a bit of time. {S} came back from a lot further off than a lay-by.'
          ],
          fx: { arrLost: 1, trust: -0.4 }
        }
      ]
    },
    {
      id: 't_long',
      who: 'brenda',
      gap: 9,
      title: 'Nobody has asked about {n}',
      why: '{S} has been here for {d} days',
      r: (g, S) => rab(g, r => g.day - r.day >= 14 && S.isReady(g, r) && !r.push),
      say: [
        "It's {n}, love. People just walk straight past {h}.",
        'I told {n} that it was their loss. I may have said it a bit loud.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll write {h} a page of {p} own.",
          small: '40 minutes. A family will write in',
          them: ["Put in the thing {s} does with the bowl. That'll get somebody."],
          fx: { min: 40, push: 1 }
        },
        {
          you: "Let's have an open afternoon.",
          small: '£20 and 2 hours. A family will write in, and 4 supporters',
          them: [[0, 'Thirty people come. One of them stands by {p} pen the whole time.']],
          fx: { cash: -20, min: 120, push: 1, S: 4 }
        },
        {
          tone: 'blunt',
          you: "There's no rush. {S}'s happy here.",
          small: 'Give it time',
          them: ["{S} is, isn't {s}?", [0, 'You give {h} the good parsley.']],
          fx: { rh: 0.2 }
        }
      ]
    },
    {
      id: 't_fete',
      who: 'brenda',
      gap: 45,
      title: 'The village fete',
      why: "It's summer, and you've got a stall",
      c: (g, S) =>
        S.season(g.day) === 1 &&
        S.wd(g.day) >= 1 &&
        S.wd(g.day) <= 5 &&
        !g.plan &&
        !(g.morn && g.morn.day === g.day + S.toSunday(g)) &&
        g.fundOpen,
      say: [
        "It's the village fete on Sunday, and there's a pitch left! It's next to the marrows.",
        "Everybody goes, love. Even the people who say they're not going."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Book it!',
          small: '£22. Nearly twice the usual crowd',
          them: ['I booked it on Monday. I was only being polite.'],
          fx: { cash: -22, fete: 1 }
        },
        {
          you: "Let's just go, and have a nice time.",
          small: '3 hours off. You come back fresh',
          them: [[0, "You win a marrow. You hadn't entered."]],
          fx: { min: 180, you: 45, mood: 15 }
        },
        {
          tone: 'no',
          you: "I'm too busy, sorry.",
          small: 'Somebody else gets the pitch',
          them: ["That'll please the marrows. They like to spread out."],
          fx: {}
        }
      ]
    },
    {
      id: 't_spon',
      ch: 2,
      who: 'sponsors',
      gap: 26,
      title: 'Your sponsors would like to visit',
      why: 'They pay for the hay. They would like to see some',
      c: (g, S) => S.spon(g) >= 8,
      say: [
        "Hello! We're your sponsors. Not all of them. We couldn't get everybody in the minibus.",
        "We pay for the hay, so we thought we'd like to come and see some. We've brought our own chairs."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Come in! Mind the wheelbarrow.',
          small: '2 hours. 4 more sponsors',
          them: [[0, 'They sat in a circle round Ivy. She allowed one question.']],
          fx: { min: 120, spon: 4, S: 4 }
        },
        {
          tone: 'funny',
          you: 'Could I send you a photo of the hay?',
          small: '25 minutes. 1 more sponsor',
          them: ['Oh, would you?', [0, 'One of them has it framed.']],
          fx: { min: 25, spon: 1, good: 0.3 }
        },
        {
          tone: 'no',
          you: "We're a bit busy today.",
          small: '2 of them will stop',
          them: [
            'Oh. Of course you are.',
            [0, "They fold up their chairs, very quietly. It would have been easier if they'd shouted."]
          ],
          fx: { spon: -2 }
        }
      ]
    },
    {
      id: 't_veg',
      who: 'callum',
      gap: 20,
      title: 'Wonky greens',
      why: 'The greengrocer heard what you spend on parsley',
      c: (g, S) => S.garden(g) < 0.5 && g.sup.greens < 30,
      say: [
        "I can't shift the wonky ones. They taste just the same, but people don't like being looked at.",
        "They're yours, if you'll come and get them."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll come now.",
          small: '50 minutes. Two boxes of greens',
          them: ['Mind that pepper. It looks like Keith.'],
          fx: { min: 50, greens: 40 }
        },
        {
          you: 'Could you send them round?',
          small: '£8. Two boxes of greens',
          them: [[0, "They come in a taxi. They've all got seat belts on."]],
          fx: { cash: -8, greens: 40 }
        },
        {
          tone: 'no',
          you: "We've got plenty, thanks.",
          them: ["No bother. The school wants them for a play. They're going to be the forest."],
          fx: {}
        }
      ]
    },
    {
      id: 't_tired',
      who: 'brenda',
      gap: 10,
      title: 'You look dreadful',
      why: "You've been doing far too much",
      c: g => g.you < 34,
      say: ['When did you last sit down, love?', "And don't say the bench. You were holding a bucket."],
      opts: [
        {
          tone: 'kind',
          you: "You're right. I'm stopping.",
          small: '3 hours. You feel human again',
          them: [[0, "You fall asleep in the chair. Somebody puts a blanket on you. Brenda says it wasn't her."]],
          fx: { mind: { brenda: 'nap' }, min: 180, you: 55 }
        },
        {
          you: "I'll have a biscuit.",
          small: '30 minutes',
          them: ['Have two.', [0, "It's three."]],
          fx: { min: 30, you: 18 }
        },
        {
          tone: 'blunt',
          you: "I'm fine.",
          small: "You're not",
          them: ['Mm.', [0, 'It\'s a very long "Mm".']],
          fx: { mind: { brenda: 'fine' }, you: -4 }
        }
      ]
    },
    {
      id: 't_lift',
      ch: 2,
      who: 'vet',
      gap: 20,
      title: 'Rebecca needs a favour',
      why: 'She trusts you with this sort of thing',
      c: (g, S) => S.vetLv(g) >= 1,
      say: [
        "Can I ask you something cheeky? I've got a lady of ninety-one with a very old rabbit, and no way of getting here.",
        'Could you fetch them? And take them home again after?'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Of course I can.',
          small: "90 minutes. She won't forget it",
          them: [
            [
              0,
              "She holds your arm all the way to the car. The rabbit's carrier has got a cushion in it, and curtains."
            ]
          ],
          fx: { mind: { tess: ['lift', 3] }, min: 90, vetxp: 5, county: 1 }
        },
        {
          you: "I'll send somebody.",
          small: 'Tires them out a bit',
          them: [[0, "They come home with a cake, and a new friend who's ninety-one."]],
          fx: { vetxp: 3, mood: -8, needHelp: 1 }
        },
        {
          tone: 'no',
          you: "I can't this week, sorry.",
          small: 'She will ask somebody else',
          them: ["That's all right. I've got a list. You were just the nicest one on it."],
          fx: {}
        }
      ]
    },
    {
      id: 't_teeth',
      ch: 3,
      who: 'vet',
      gap: 34,
      title: 'Something at the back',
      why: "You can't see back teeth at home. Only a vet can",
      /* she's looking in somebody's mouth, so it's got to be somebody who's still here */
      here: 1,
      r: g =>
        rab(g, r => !r.ill && !r.ever && !r.star && r.jabs && g.day - r.day >= 4 && r.pen.length === 1 && !r.pair),
      say: [
        "{n}'s got a sharp bit on a back tooth. You couldn't have known. You can't see that far back without one of these.",
        "I can sort it out, but it'll want checking for the rest of {p} life."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Do it now, please.',
          small: '£120, then a week of soft food',
          them: [[0, '{S} was very brave. You were quite brave.']],
          fx: { cash: -120, illr: 'teeth', vetxp: 2 }
        },
        {
          you: "Could Olu's vet do it?",
          small: '£60 and 1 favour. A week of soft food',
          them: ["She's very good. I won't be hurt.", [0, 'She does it on a Wednesday, for the price of a cake.']],
          fx: { cash: -60, fav: -1, illr: 'teeth' }
        },
        {
          tone: 'blunt',
          you: 'Can it wait a bit?',
          small: 'It will get worse. {S} will need the vet anyway',
          them: ["I wouldn't.", [0, "By teatime, {n}'s stopped eating. That can't wait. {S} needs the vet now."]],
          fx: { rw: -26, sickr: 'teeth', trust: -0.1 }
        }
      ]
    },
    {
      id: 't_pemx',
      ch: 2,
      who: 'pemberton',
      gap: 7,
      title: 'The thumping again',
      why: 'Mr Pemberton is still listening',
      c: g => g.beats.pem2 && !g.beats.pem3 && (g.pem || 0) < 2 && g.day - g.beats.pem2 > 5,
      say: [
        'It is me again. It is also the thumping again.',
        'Last night it was twice. It was at ten past two, and again at eleven minutes past. The minute in between was the worst part.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Come in for a cup of tea.',
          small: '30 minutes',
          them: ['If it is no trouble.', [0, 'He stays for two cups. He counts those as well.']],
          fx: { mind: { pemberton: ['tea', 3] }, min: 30, pem: 2 }
        },
        {
          tone: 'funny',
          you: 'I got you some earplugs.',
          small: '£3',
          them: ['Pardon?', [0, 'Then he smiles. It was a joke. You think it might be his first.']],
          fx: { mind: { pemberton: ['plugs', 3] }, cash: -3, pem: 1 }
        },
        {
          tone: 'blunt',
          you: 'Sorry about that.',
          small: "He's collecting them",
          them: ['Thank you. I shall put it with the others.'],
          fx: {}
        }
      ]
    },
    {
      id: 't_heat2',
      who: 'brenda',
      gap: 45,
      title: 'Hot weather is coming',
      why: "It's summer, and the forecast says so",
      c: (g, S) => g.day > 56 && S.season(g.day) === 1 && S.sd(g.day) >= 5 && S.sd(g.day) <= 7,
      say: [
        "It's going to be boiling in a few days, love.",
        "Shade on the runs, and the fan on in the shed. I've already moved my peas."
      ],
      opts: [
        {
          tone: 'kind',
          you: "We know what we're doing this time.",
          small: 'Each run without shade needs cooling by hand',
          them: [[0, "Ivy's claimed the coolest tile. She remembers it from last year."]],
          fx: {}
        }
      ]
    },
    {
      id: 'next',
      forced: 1,
      who: 'brenda',
      gap: 0,
      title: 'The phone',
      why: 'Your own county is quiet. Other people have noticed',
      say: ['It rang, and I nearly dropped my cake.', '{ring}'],
      opts: [
        {
          tone: 'kind',
          you: "We're going to need another map.",
          small: 'Six new places, and a bit harder than last time',
          them: ["I've got one here, love. I bought two."],
          fx: { lap: 1 }
        },
        {
          tone: 'no',
          you: "Not yet. Let's enjoy the quiet.",
          small: 'You can start any time, from the map',
          them: [[0, 'She puts the phone down, very gently.']],
          fx: {}
        }
      ]
    }
  ];

  /* the drawer in the office that will not open */
  D.DRAWER = [
    "It won't open.",
    "It still won't open.",
    'It opened a bit. Then it shut again.',
    "You've tried pulling, pushing and asking nicely.",
    "Keith says it's only stiff. He's been saying that since the summer.",
    "There's something in there. You can hear it slide."
  ];
})(globalThis.LD);
