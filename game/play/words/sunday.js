/* Sundays: the paper on the mat, and the bills.
   Change anything between the quote marks. Leave the {...} and ${...} parts: the game puts a name or a number there.

   D.PAPER, the front pages. The paper's Nora's: eight pages, and two of them are about bins.
     kind    bad, good or fun. Fun ones don't change anything. There are never two bad weeks running
     h       the headline
     t       the story
     does    what it does to your week, in plain words
     round   what you can do about it
     hint    a small story in the paper the week before: [headline, story]
     after   a small story once it's over: [headline, story]
   D.VILLAGE, the story about you on page 4. The first one that fits and hasn't been in yet goes in. c says when it fits
   D.EDITOR, one a week. D.SMALL, the small ads. D.THEORIES, who people think the thief is
   D.BILLS, what each bill says about itself. D.HOMECARDS, what comes with money from people who've taken a rabbit home */
(D => {
  D.PAPER = {
    marrow: {
      kind: 'fun',
      h: 'Marrow: new evidence',
      t: [
        'The winning marrow was disqualified last month for being two marrows. Its owner now says he can prove they were one marrow at the time.',
        "The judges will look at the photographs again. They'd like it known that they don't want to."
      ],
      does: 'Nothing at all. It just seemed important.',
      after: ['Marrow: it was two', 'The judges have looked. It was two marrows. Everybody has been asked to go home.']
    },
    hat: {
      kind: 'fun',
      h: 'Hat found. Gate cleared.',
      t: [
        'A hat that blew off by the church gate in spring has turned up on a scarecrow, where it has been for some time.',
        '"I owe the gate an apology," says its owner. The scarecrow is keeping the hat. It suits him.'
      ],
      does: "Nothing. It's just nice for the gate."
    },
    duck: {
      kind: 'fun',
      h: 'Duck crosses road',
      t: [
        'It took eleven minutes. Nine cars, a tractor and the number 9 bus all waited.',
        'Halfway over she stopped, looked at the bus, and went back for somebody.'
      ],
      does: 'Nothing, unless you were on the bus.'
    },
    bins: {
      kind: 'fun',
      h: 'Bins make front page',
      t: [
        "There wasn't room for all of the bins on pages 2 and 3 this week, so some of them are here.",
        'Green is Tuesday. Brown is the other Tuesday. Nobody has ever been told what the blue one is for.'
      ],
      does: 'Nothing. Put the brown one out.'
    },

    thief: {
      kind: 'bad',
      h: 'Thief on the loose',
      t: [
        "First it was Maureen's bunting. Now it's Keith's watering can, a doormat, and half a gate.",
        "PC Dunnock says to bring things in at night. She'd also like people to stop sending her drawings of who they think it is."
      ],
      does: "Leave the honesty box out this week, and it's as good as gone.",
      round: 'Press Take it in on the stall page, and stand at the stall yourself until Sunday.',
      hint: [
        'Bunting missing',
        'It went right round the village hall. "It was there on Tuesday," says Maureen. "And you\'d notice. It\'s ninety feet of bunting."'
      ],
      after: [
        'Bunting back',
        "It's turned up on a different village hall. They say it was there when they came in. The watering can is on Keith's step with a daffodil in it."
      ]
    },
    hay: {
      kind: 'bad',
      h: 'Hay runs short',
      t: [
        'The barns are half empty, and the price has gone up by a third. It should settle down in a fortnight.',
        '"There is hay," says one farmer. "It\'s just all in one place, and it\'s his."'
      ],
      does: 'Hay costs a third more for two weeks.',
      round: "Buy what you need and no more. There's always hay to be had.",
      hint: [
        'Farmer looks at sky',
        'He looked at it for some time, and then he looked at his barn. "I\'d get my hay in this week," he says, "if I was somebody who needed hay."'
      ],
      after: ['Hay is back', "It's the usual price again. The man with all the hay says he never noticed anything."]
    },
    drivers: {
      kind: 'bad',
      h: 'Delivery drivers walk out',
      t: [
        'They walked out on Friday, and then they walked back for their sandwiches. Now they want a kettle in every van.',
        "Parcels will still come. They'll just come a day later than you were told, which some readers say isn't news."
      ],
      does: 'Anything you order takes a day longer this week.',
      round: 'Order a day early, or go and fetch it yourself.',
      hint: [
        'Drivers ask for kettle',
        "The depot says it's thinking about it. The drivers say it can think about it until Friday."
      ],
      after: [
        'Kettles all round',
        "The drivers have got their kettles, and everything's on time again. It's just warmer."
      ]
    },
    storm: {
      kind: 'bad',
      h: 'Storm due on Thursday',
      t: [
        "It'll be wet on Thursday and wetter on Friday. Tie down anything you're fond of.",
        "The storm hasn't got a name, because it isn't big enough. Readers have sent in some names anyway, and they can't be printed."
      ],
      does: "It'll pour for two days. The runs get wet, and the gate goes quiet.",
      round: 'Bake and make things on Thursday, and dry the wet runs first thing.',
      hint: [
        'Cows lying down',
        "All of them, in one corner, since Wednesday. Nobody's asked them why. One reader says it means rain, and another says it means cows."
      ],
      after: [
        'Storm over',
        "It took one trampoline, and brought back somebody else's. Both families say they prefer it this way."
      ]
    },
    road: {
      kind: 'bad',
      h: 'Road up until Saturday',
      t: [
        'The lane past the rescue is being dug up. A man came and drew an arrow on it, and it turned out to be the wrong lane.',
        "They're going to dig it up now anyway, because they've brought the digger."
      ],
      does: 'Fewer people stop at the gate this week.',
      round: "It's a good week to make things. They'll all be back on Sunday.",
      hint: [
        'Man draws arrow on road',
        "He did it on Monday, in yellow, and looked pleased. Nobody's told him it isn't the right road."
      ],
      after: [
        'Road down again',
        "The lane's open. The hole's been filled in, and there's a different hole a bit further along, which they say is a separate matter."
      ]
    },

    company: {
      kind: 'good',
      h: 'Vet on TV: rabbits need company',
      t: [
        'A vet on the breakfast news said a rabbit needs another rabbit, in the same way people need somebody to complain to.',
        "She was sitting between two of them at the time. They'd started on her notes."
      ],
      does: 'More people ask about pairs this week.',
      round: "If you've got two friends who are ready to go, it's a good week for it."
    },
    cake: {
      kind: 'good',
      h: 'Cake sale off after row about jam',
      t: [
        'The village hall cake sale is cancelled. One side says the jam goes first. The other side has left.',
        "That leaves a whole village with nowhere to buy a cake. The Paper understands there's a stall by the rescue gate."
      ],
      does: 'More people stop at your stall all week, and they want cake.',
      round: 'Bake something.'
    },
    coach: {
      kind: 'good',
      h: 'Coach party to stop here',
      t: [
        'Forty-one people are coming on Wednesday to see the famous waterfall. The famous waterfall is in a different village.',
        "The driver's been told. He says they've paid now, so they can look at something else."
      ],
      does: "Wednesday's going to be busy at the gate.",
      round: 'Have something on the table by Wednesday, and stand at it if you can.'
    },
    clear: {
      kind: 'good',
      h: 'Whole village clears out loft',
      t: [
        "It started with one man looking for a torch. Now the whole street's at it, and you can't see the pavement.",
        "Nobody's found the torch. They've found four fondue sets."
      ],
      does: 'People leave more things by your gate this week, for you to sell.',
      round: 'Six things fit on the table, so put the best ones out.'
    },
    sofa: {
      kind: 'good',
      h: 'Readers asked to look down sofa',
      t: [
        "The Paper has worked out that there's about £2 down the back of every sofa in the village. That's a lot of hay.",
        'Send it to the rescue. Keep the biscuit.'
      ],
      does: "There'll be something in the post for you on Wednesday."
    },
    scare: {
      kind: 'good',
      h: 'Scarecrow judged best scarecrow',
      t: [
        "Twenty-six scarecrows are up, and people are walking round to look at them. One had to be told he'd won, because he was a man having a sit down.",
        "They've got loose change, and they're going in all the shops."
      ],
      does: 'The collection tins do better than usual this Friday.'
    }
  };

  /* x: { homes, names, last, rabbits, all, came, n } is how many went home this week, what they're called, one of them, how many live here now,
     how many have ever gone home, how many arrived, and the week's number */
  D.VILLAGE = [
    {
      id: 'opens',
      c: (g, S, x) => x.n < 3,
      h: 'Rabbit rescue opens in shed',
      t: () =>
        'It\'s got pens, hay, and somebody who gets up early. "It\'s a good shed," says a neighbour. "It was wasted on spiders."'
    },
    {
      id: 'ten',
      c: (g, S, x) => x.homes && x.all >= 10 && x.all - x.homes < 10,
      h: 'Ten homes found',
      t: x => `The rescue's found a home for its tenth rabbit. ${x.last} declined to comment.`
    },
    {
      id: 'fifty',
      c: (g, S, x) => x.homes && x.all >= 50 && x.all - x.homes < 50,
      h: 'Fifty homes found',
      t: x =>
        `That's more rabbits than there are houses on the lane. ${x.last} went on ${x.day}, and didn't look back once.`
    },
    {
      id: 'many',
      c: (g, S, x) => x.homes >= 3,
      h: 'Busy week at rescue',
      t: x =>
        `${x.names} have all gone home. One driver reports being overtaken by a very small carrier, on a very large lap.`
    },
    {
      id: 'home1',
      c: (g, S, x) => x.homes,
      h: x => `${x.last} moves house`,
      t: x => `${x.last} from the rescue has a new address. Neighbours have been told about the thumping.`
    },
    {
      id: 'home2',
      c: (g, S, x) => x.homes,
      h: 'Sofa occupied',
      t: x =>
        `A family who took ${x.last} home this week say they've got a sofa. They used to have a sofa. ${x.last}'s got a sofa.`
    },
    {
      id: 'home3',
      c: (g, S, x) => x.homes,
      h: x => `${x.last} settles in`,
      t: x =>
        `It took ${x.last} one evening to work out which cupboard's the good one. The family have moved the cupboard.`
    },
    {
      id: 'box',
      c: (g, S) => S.stallUp(g) && g.gs.lost.some(l => g.day - l[0] < 8),
      h: 'Honesty box taken',
      t: () =>
        "Somebody's had the honesty box from the rescue gate. The Paper hopes they're reading this, and that they feel terrible."
    },
    {
      id: 'full',
      c: (g, S) => !S.freePen(g) && g.rab.length > 3,
      h: 'Rescue is full',
      t: x =>
        `There are ${x.rabbits} rabbits, and that's all the beds. If you've got room for one, or two, now would be a good time to say so.`
    },
    {
      id: 'stall',
      c: (g, S) => S.stallUp(g),
      h: 'Stall now open',
      t: () =>
        "There's a stall by the rescue gate. Our reporter went for a look, and came back with a lamp shaped like a goose. She didn't want a lamp."
    },
    {
      id: 'came',
      c: (g, S, x) => x.came > 1,
      h: 'New faces',
      t: x =>
        `${x.came} more rabbits moved in this week. The rescue says they're settling in. The shed says it's fine, thank you.`
    },
    {
      id: 'reads',
      c: (g, S, x) => x.rabbits > 1,
      h: 'Our readers',
      t: x =>
        `There are ${x.rabbits} rabbits at the rescue, and last week one of them sat on The Paper. All eight pages, all afternoon. We've had worse reviews.`
    },
    {
      id: 'hay',
      c: () => 1,
      h: 'Hay seen on bus',
      t: () =>
        'There was hay on the number 9 on Thursday, and nobody got on with any. The driver has asked us to ask you to check your sleeves.'
    },
    {
      id: 'early',
      c: () => 1,
      h: 'Light on in shed',
      t: () =>
        "It's on by seven every morning, says a man who walks his dog past. He waves. He thinks somebody waves back, but it might be a mop."
    },
    {
      id: 'quiet',
      c: () => 1,
      h: 'Nothing happened',
      t: () =>
        "Nothing happened at the rescue this week. We rang to check. They said that's how you know it's going well."
    }
  ];

  /* c: only when it's true */
  D.EDITOR = [
    ['Sir, I have now counted {n} rabbits. Where will it end?', 'J. Marsh, over the road', g => g.rab.length > 2],
    [
      'Sir, regarding the rabbits. I went to complain, and I have come home with a cake. I shall complain next week.',
      'J. Marsh, over the road',
      (g, S) => S.stallUp(g)
    ],
    ['Sir, I do not write to newspapers. I should like that to be printed.', 'Mr Pemberton'],
    [
      'Can whoever keeps waving at my bus please stop. I wave back, and then I miss my stop. I am the driver.',
      'The number 9'
    ],
    ['Pages 2 and 3 are the only bit of this paper I read. More bins, please.', 'A. Bin-Man'],
    [
      "To the person who left a casserole on my step: it was lovely, and I've still got your dish. To the person whose casserole it was: sorry.",
      'Number 14'
    ],
    ["My wife says I never listen. I think that's what she said.", 'Name supplied, twice'],
    [
      "You printed my recipe last week and missed out the flour. I'm told several people are still eating it.",
      'Mrs Tully'
    ],
    ['Whoever has my ladder, I can see you. You are on my ladder.', 'Up the lane'],
    ['Why is it always my turn to write in?', 'Same as last week'],
    ["Is there a reason the church clock says ten to four? It's been a very long afternoon.", 'Under the clock'],
    ['I have read that rabbits sleep with their eyes open. So does my husband, but only at the theatre.', 'P. Dray'],
    ['I would like to thank the young man who carried my shopping home. I would like it back.', 'Mrs Fenn'],
    ["I found a glove. It's a left one. I've had it stuffed.", 'Number 3'],
    [
      "Last week's crossword had the same answer for every clue. My mother says it's the best one you've done.",
      'Four across'
    ],
    [
      'Sir, a rabbit looked at me through the fence for some time. I have not felt so thoroughly read in years.',
      'J. Marsh, over the road',
      g => g.rab.length > 1
    ],
    ["Please could you print smaller. I'd like to be able to say I couldn't read it.", 'The back row'],
    ['I walked past the rescue on Sunday and somebody said good morning. I live in the city, so I ran.', 'A visitor'],
    ["My hen's stopped laying. She just looks at me now. Is this how it starts?", 'Mrs Pugh'],
    ['Nobody has complained about anything this week. I would like to complain.', 'J. Marsh, over the road']
  ];

  D.THEORIES = [
    "It's somebody tall. Nobody short could've got that bunting down.",
    "My money's on the milkman. We haven't got a milkman. That's what makes me think.",
    'I had a look at the footprints. They were mine, but I had a look.',
    "It'll be somebody having a party. Bunting, a doormat, a watering can. It's a small party.",
    "I've put a sign up that says there's nothing worth taking. Somebody's taken the sign.",
    "It's always the quiet ones. That's most of us, on a weekday."
  ];

  D.HOMECARDS = [
    "{n}'s got the good chair. We've bought another chair. {n}'s in that one now as well. Here's a bit towards somebody else's chair.",
    "My mum's met {n} and she'd like to pay for something. She doesn't mind what. She went a bit quiet.",
    'We had a whip-round at work. I showed them one photo of {n}. All right, forty photos.',
    '{n} thumped at the telly in the middle of the news. We think it was a fair point. Please spend this on hay.',
    "The neighbours come round to see {n} now. They used to come round to see us. We've started charging.",
    "This is from the swear jar. {n}'s good at getting under things and we're not good at getting them out.",
    '{n} ran in circles round the kitchen for ten minutes, for no reason. It was the best ten minutes of the week. Thank you.',
    "We said no rabbits on the bed. That was Tuesday. Here's something for whoever's got {n}'s old pen.",
    "{n} sleeps flat out on one side now. The first time, we rang the vet. The vet says that's just what happy looks like.",
    "My daughter's sold her old scooter and she wants you to have it. The money. Not the scooter. {n} would've had the scooter."
  ];

  D.SMALL = [
    'For sale: trumpet. One owner. Sorry.',
    'Lost: one sock. Found: one sock. Not the same sock.',
    'Wanted: somebody tall. Ten minutes. Ask at number 6.',
    "Piano, free. You'll need four people and a different staircase.",
    'Knitting group, Thursdays. Bring wool. Do not mention last Thursday.',
    'Man with van. Van with problems.',
    'For sale: diving board. No pool. It was a hopeful time.',
    "Drum lessons. Next door's moving out.",
    'Found: a set of keys and a very good sandwich. Keys at the post office.',
    'Slippers, size 9. Would suit somebody with a cold floor.',
    "Is your name Colin? You've left your coat.",
    'For sale: half a tandem.',
    'Choir needs men. Any men. They can stand at the back.',
    'Wanted: a quiet cockerel.',
    'Jigsaw, 999 pieces. It says 1,000 on the box.',
    'Yoga, village hall, Mondays. There are only two mats, so be early or be supple.'
  ];

  /* n: what it's called. t: what it says made it go up. The first one that's true is the one it says. x: { heat, hot, pens, help, foster, calls, days, names, sun } */
  D.BILLS = {
    power: {
      n: 'Electric',
      t: [
        [
          x => x.first,
          () => "It's only for part of a week. They've written 'welcome' on it, and then charged you for it."
        ],
        [x => x.heat > 1, x => `The heat lamp was on ${x.heat} nights running.`],
        [x => x.hot > 1, x => `The air con was on ${x.hot} nights, with all of them lying underneath it.`],
        [x => x.sun, () => 'It would have been more, but the panels on the roof did their bit.'],
        [x => x.help > 1, x => `You've got ${x.help} helpers now. It's nearly all kettle.`],
        [x => x.pens > 5, x => `There are lights on in ${x.pens} pens these days.`],
        [() => 1, () => 'Lights, the fridge with the greens in it, and a kettle that never gets a rest.']
      ]
    },
    water: {
      n: 'Water',
      t: [
        [x => x.pens > 5, x => `That's bowls for ${x.pens} pens, twice a day, and washing all of them out.`],
        [x => x.heat > 1, () => "A good bit of that's warm water, for thawing out the bowls."],
        [() => 1, () => "Fresh bowls twice a day, and everything that gets washed because somebody's sat in it."]
      ]
    },
    phone: {
      n: 'Phone',
      t: [
        [
          x => x.foster > 0,
          x =>
            `You rang ${x.foster > 1 ? 'your foster homes' : 'your foster home'} to see how they're getting on. It took an hour, and it was mostly about the sofa.`
        ],
        [x => x.calls > 3, x => `${x.calls} people wanted to talk about rabbits this week, and you let them.`],
        [() => 1, () => "Most of it's one call to the phone people, about the phone."]
      ]
    },
    rent: {
      n: 'Rent',
      t: [
        [
          x => x.pens > 7,
          () =>
            'It\'s on the back of a feed bag. "Same as last week. I can hear them from mine now. I don\'t mind it. Oddy."'
        ],
        [
          () => 1,
          () =>
            "It's on the back of a feed bag. \"Same as last week. Oddy.\" It's his yard. He's only ever put the rent up once, and he said sorry."
        ]
      ]
    },
    van: {
      n: 'The van',
      t: [
        [
          () => 1,
          () => "Insurance. They asked if it ever carries anything valuable. You said it's mostly rabbits, so yes."
        ]
      ]
    },
    places: {
      n: 'The buildings',
      t: [
        [x => x.names, x => `Heat, light and upkeep for ${x.names}.`],
        [() => 1, () => "Heat, light and upkeep for everything you've built."]
      ]
    },
    wages: { n: 'Wages', t: [[() => 1, x => `${x.names}, for the week. They've earned it, so it can't wait.`]] }
  };
})((globalThis.LD = globalThis.LD || {}));
