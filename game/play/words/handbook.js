/* The handbook, the tips and the quiz. Care facts follow the care guides on theluckylop.co.uk.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* care tips for the loading screen and the care guides page. All from the rescue's website */
  D.TIPS = [
    ['Hay first', 'Hay and grass should be about 85% of what a rabbit eats. It should always be there.'],
    ['Greens', 'A handful in the morning and a handful in the evening.'],
    ['Pellets', 'About a tablespoon a day. Twice a day over 3.5kg.'],
    ['Water', 'Fresh and clean, changed every day. Many rabbits like a heavy bowl.'],
    ['Space', "Two rabbits need at least 3m x 2m x 1m, all the time. A hutch alone isn't enough."],
    ['Friends', "Rabbits need a rabbit friend. People and guinea pigs aren't the same."],
    ['Vet', 'Not eating, few droppings, fly eggs, a head tilt or trouble breathing: call a vet straight away.'],
    ['Jabs', 'Every rabbit needs boosters every year, even indoors.'],
    ['Neutering', 'It prevents litters and fighting. Boys can stay fertile for up to six weeks afterwards.'],
    ['Picking up', 'Most rabbits hate it. Sit on the floor and let them come to you.'],
    ['Heat', 'Shade, airflow and fresh water. Never a greenhouse, conservatory or car.'],
    ['Hiding', 'Every hide needs two exits, so nobody gets trapped.'],
    ['Coat', 'Never cut a mat out with scissors. Ask a vet or a rabbit groomer.'],
    ['Treats', 'Fruit and carrots are sugary. A small piece, now and then.']
  ];

  /* ---------- the vet's visit at the end of a chapter: she looks round, then asks ---------- */
  D.QUIZ = [
    ['How much of their food should be hay?', ['About half', 'About 85%', 'Just at night'], 1],
    ['How much room do two rabbits need?', ['3m x 2m, all the time', '2m x 1m', 'A big hutch'], 0],
    ['A rabbit has stopped eating. What do you do?', ['Try a new food', 'Give it a day', 'Ring me straight away'], 2],
    ['How often do rabbits need boosters?', ['Once', 'Every year', 'Only outdoors'], 1],
    ['Where should they never go in hot weather?', ['A conservatory', 'The shade', 'A cool shed'], 0],
    ['How many ways out should a hide have?', ['One', 'Two', 'None'], 1],
    ['How do you pick up a rabbit?', ['By the scruff', 'By the ears', 'Support the back legs'], 2],
    ['How soon is a castrated boy safe with girls?', ['Up to six weeks later', 'Next morning', 'Straight away'], 0],
    ['Which one is safe to eat every day?', ['Rhubarb', 'Basil', 'Iceberg lettuce'], 1],
    ['How often do you change the water?', ['Every day', 'Once a week', "When it's empty"], 0],
    ['How many nuggets a day, for most rabbits?', ['A bowlful', 'A cupful', 'About a tablespoon'], 2],
    ['How do you add a new food?', ['One at a time, over days', 'All at once', 'Hide it in a biscuit'], 0],
    ['In hot weather, how often do you check for flies?', ['Every week', 'Twice a day', 'If you see one'], 1],
    ['What should you use on a tight knot in the coat?', ['Scissors', 'A groomer or a vet', 'A good tug'], 1]
  ];

  /* ---------- the handbook. ch = when it appears. Each page answers "what is this, and why should I care?" ---------- */
  D.BOOK = [
    [
      'play',
      'How to play',
      1,
      [
        "Tap where you want to go, or drag to walk. Tap a thing, and you'll go and do it.",
        'Yellow arrows show the way to whatever is next. Your list is on the left. Tap a line to walk there.',
        'Press the button for each job. Hold it to keep going.',
        'The mug is your energy. Sit down on the bench, or make tea.',
        'Nothing here needs you to hurry. Jobs in blue can wait.'
      ]
    ],
    [
      'day',
      'Your day',
      1,
      [
        'Every pen needs a round in the morning, and another after 16:00.',
        'Hold the button down to do a whole pen in one go.',
        'The time in between is yours. Sit with somebody, raise money, or sit down.',
        'Lock up when you like. Going home before nine means you wake up fresher.'
      ]
    ],
    [
      'trust',
      'Trust',
      1,
      [
        'The five hearts at the top. How much people believe in the rescue.',
        'High trust brings families, supporters and better appeals.',
        'It slips a little every day, so it has to be kept up.',
        'Missed jobs, unanswered calls and rabbits who come back all cost trust. At nothing, the rescue closes.'
      ]
    ],
    [
      'fans',
      'Supporters and goodwill',
      1,
      [
        'Supporters come to your stalls, fill the tins and answer appeals.',
        'You get them from good homes, good posts and good advice.',
        'Goodwill is how happy they are to be asked. Every appeal uses some up.',
        'Thank-you notes and kept promises bring it back.'
      ]
    ],
    [
      'money',
      'Money',
      1,
      [
        'It comes from stalls, appeals, tins, sponsors and donated things. Never from nowhere.',
        'The biggest cost is the vet: £188 for each new rabbit.',
        'Every pen, helper and foster home adds a little to the daily bills.',
        'Five days in debt, and the bank writes to you.'
      ]
    ],
    [
      'ready',
      'Ready for a home',
      1,
      [
        'A rabbit is ready with jabs, neutering, three hearts and a good "feeling" bar.',
        "Families write in once somebody's nearly ready.",
        "Read each answer slowly. If something isn't right, ask them to fix it.",
        "Then match the rabbit to the home. Nobody ready yet? Ask the family to wait. They'll do it once."
      ]
    ],
    [
      'know',
      'Getting to know them',
      1,
      [
        "Sit with a rabbit and read what they're telling you.",
        'Get all three right, and you learn something new about them.',
        'Knowing somebody well makes them trust you sooner, and helps you match them.',
        'Everybody has a story. It comes out a bit at a time.'
      ]
    ],
    [
      'ivy',
      'Ivy',
      1,
      [
        "Ivy's a French Lop, one of the biggest lop-eared breeds there is. Broad head, heavy paws, and ears that hang well below her chin.",
        "A French Lop weighs 4.5kg or more, about the same as a good-sized cat. Ivy's met one or two cats, and it was the cats who backed down.",
        "This is her home, so she isn't looking for a family. Most days she acts as though she's thinking of adopting you.",
        "To win her over, sit with her and let her decide. She's greedy, so a leaf helps. When she turns her back, that's enough for one day."
      ],
      'ivy'
    ],
    [
      'ill',
      'Spotting problems',
      1,
      [
        'Rabbits hide it when they feel ill. Watch how they move, and look twice.',
        '"Check over" is the nine-point check. Find the row that\'s wrong.',
        'Most problems have a cause: a dirty tray, missed hay, a new place.',
        'Ear mites and snuffles can pass to the next pen.'
      ]
    ],
    [
      'room',
      'Who goes where',
      1,
      [
        'The quiet pen is best for newcomers, shy rabbits and anyone poorly. Nothing spreads from it.',
        'Zoomy rabbits and diggers want to be outside.',
        'You can move somebody from their pen card. It takes ten minutes.',
        'Full is full. A spare crate will do for a night or two, but nobody likes it.'
      ]
    ],
    [
      'phone',
      'The phone, and the gate',
      1,
      [
        "Some people ring, and some turn up at the gate. Ask a question or two before you answer. It's rarely what they said first.",
        'Plenty of them want to keep their rabbit. Helping them do it takes 20 minutes, and no pen.',
        'Other rescues can take one for you. That uses up a favour, and you get one back every Sunday.',
        '"We\'re full" is a fair answer, when it\'s true.',
        "If somebody's only ringing for a chat, you can let it ring. They'll try another day."
      ]
    ],
    [
      'raise',
      'Raising money',
      1,
      [
        'Stalls are on Saturdays. Set off between 8:00 and 9:30.',
        "An appeal is for one thing, or for one rabbit's vet bill. People give what it costs, and a little over.",
        'Tell the story of a rabbit you know well. Then do what you promised, within two weeks.',
        'Selling donated things and making stock fills a quiet hour well.'
      ]
    ],
    [
      'visit',
      "The vet's visit",
      1,
      [
        'When everything on the board is done, ask Rebecca, the vet, to come and look round.',
        'She comes at 13:00. Finish the morning round first, and look for problems.',
        'The board shows what she checks. She lets you off one mistake.',
        "If you don't pass, put it right and ask her again two days later."
      ]
    ],
    [
      'wrong',
      'If it goes wrong',
      1,
      [
        'You get a letter first, with seven days to put it right.',
        'Three things can close the rescue: no money, no trust, or rabbits left waiting.',
        'No food, and no money for more? Somebody will lend you some. It costs a favour, or a little trust.',
        'Every Sunday is kept. You can go back to it.',
        'In Gentle, nothing can close the rescue.'
      ]
    ],
    [
      'help',
      'Helpers',
      2,
      [
        'Open "Helpers" on the computer and give each person one job.',
        "A star means they're good at it. They get better with practice, too.",
        'Everybody needs a day off now and then. They come back to the same job. Tea cheers them all up.',
        "Nobody feeds Ivy but you. She's been clear about this."
      ]
    ],
    [
      'bond',
      'Friendships',
      2,
      [
        'Two neutered rabbits can become a pair. Press "Find a friend" on a pen card.',
        "Calm suits calm, unless you've learned that they want something else.",
        'It takes a few short meetings on neutral ground. Stop if it turns nasty.',
        'A pair needs one pen, and can go to a family with no rabbit.'
      ]
    ],
    [
      'list',
      'The waiting list',
      2,
      [
        'Callers who can wait go on the list, with a day they need an answer by.',
        'Ring them from the computer when you have room.',
        "If you run out of time, they ring you, and then it's urgent."
      ]
    ],
    [
      'vet',
      'The vet',
      2,
      [
        'You choose which practice to use. You can only choose once a season.',
        'Paying on time and bringing rabbits early makes them trust you.',
        'Trust brings cheaper bills, a nurse on Mondays, and paying later.',
        'Paying later still means paying. Ten days.'
      ]
    ],
    [
      'spon',
      'Monthly sponsors',
      2,
      [
        'Some supporters give a little every month, to follow one rabbit.',
        'They come from posts about rabbits you know well.',
        'They pay every Sunday. They leave if trust drops.'
      ]
    ],
    [
      'heal',
      'Getting better',
      2,
      [
        'Some rabbits arrive poorly. A vet first, then one small job every day.',
        'Miss a day, and they slip back.',
        'The quiet pen makes it quicker.',
        'A few will always need extra care. They need a family who can do that.'
      ]
    ],
    [
      'foster',
      'Foster homes',
      3,
      [
        "A foster home is a pen in somebody's house. It costs a few pounds a week.",
        'Each one has its own rules.',
        "Rabbits there still find families. You just can't sit with them yourself."
      ]
    ],
    [
      'big',
      'The Fourteen',
      3,
      [
        "Seven pairs, one house, and a date when it's sold.",
        'Move them as you find room: your pens, or foster homes.',
        'A neutering morning costs far less than fourteen trips to the vet.',
        'If time runs out, other rescues will take the rest.'
      ]
    ],
    [
      'spec',
      'Being known for something',
      4,
      [
        'The Care Room, the Friendship Barn or the Classroom. Each changes what comes to your gate.',
        'You can only build one for now.'
      ]
    ],
    [
      'shop',
      'The pet shop',
      4,
      [
        'It sells baby rabbits, and some of them end up with you.',
        'Posts, talks and a stall with leaflets all help people see it.',
        'When enough people agree, the manager will listen.'
      ]
    ],
    [
      'quiet',
      'The quiet phone',
      5,
      [
        'The map shows how the county looks after its rabbits.',
        "Good advice, talks, neutering and good homes all count. You've been filling it since day one.",
        "When it's full, and you have an empty pen, listen."
      ]
    ]
  ];
})(globalThis.LD);
