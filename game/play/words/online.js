/* Your page online: posts, people who write to you, and things people believe about rabbits.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* photos and what to say about them: the first is right */
  D.POSTS = {
    flop: ['{n} did a flop. It means {s} feels safe.', '{n} has fainted. Send help.', "Lazy {n} won't get up."],
    binky: ["{n} did a binky. That's pure joy.", '{n} is trying to escape.', '{n} has fleas, we think.'],
    ivy: ["Ivy, resting. She'd like you to go away.", "Ivy's sad and needs a cuddle.", 'Pick Ivy up! She loves it!']
  };
  D.USERS = [
    'hay_for_days',
    'bunmum_leeds',
    'grumpylop',
    'twoearsgood',
    'carrot_facts',
    'sir_hops',
    'peakdistrictpete',
    'nibbles_and_co'
  ];

  /* people who gave something: [who, what, the right thank-you] */

  /* "Is this normal?" n = normal, v = call a vet now */
  D.NORMAL = [
    ["He fell over sideways! He's just lying there!", 'n', "That's a flop. It means he feels safe."],
    ['She runs round and round like a mad thing.', 'n', "Zoomies. It's just excitement and play."],
    ['He jumped and twisted in the air. Is he ill?', 'n', "That's a binky. It's pure happiness."],
    ["She ate her own poo. I'm telling nobody.", 'n', "Rabbits need to do that. It's how they get their nutrients."],
    ['He rubs his chin on everything I own.', 'n', 'He\'s saying "this is mine". That now includes you.'],
    ["She won't eat. She hasn't touched her hay.", 'v', 'Not eating always means a vet, straight away.'],
    ['There are hardly any droppings today.', 'v', 'Few or no droppings means a vet, straight away.'],
    ['His head has gone over to one side.', 'v', 'A head tilt needs a vet, straight away.'],
    ["She's hunched up and grinding her teeth, loudly.", 'v', 'That can mean pain. She needs a vet.'],
    ["I've found tiny eggs in his fur.", 'v', 'Fly eggs are an emergency. Go to a vet now.'],
    ['Her teeth chatter quietly when I stroke her.', 'n', 'Quiet chattering is a purr. Carry on stroking.'],
    ['He nudged my foot, then looked at me.', 'n', 'That means "notice me", or "move over".']
  ];

  /* "Can my rabbit eat...?" y = yes, s = a small treat now and then, n = never */
  D.EAT = [
    ['basil', 'y', 'Basil is a safe herb, fine with the daily greens.'],
    ['a whole carrot, every day', 's', 'Carrots are sugary. A small piece now and then.'],
    ['avocado', 'n', "Avocado isn't safe for rabbits."],
    ['chocolate', 'n', 'No sweets, biscuits or chocolate. Ever.'],
    ['rhubarb', 'n', 'The leaves and stalks are both toxic.'],
    ['parsley', 'y', 'Parsley is a safe herb.'],
    ['a strawberry', 's', 'Fruit is an occasional small treat.'],
    ['bread', 'n', 'Bread can upset their digestion. Stick to hay.'],
    ['carrot tops', 'y', 'The leafy tops are a good everyday green.'],
    ['the ivy off the wall', 'n', 'Ivy the plant is poisonous. Ivy the rabbit is only rude.'],
    ['iceberg lettuce', 'n', 'It has little goodness and can upset their tummy.'],
    ['grass from the mower', 'n', 'Cut grass heats up and upsets them. Let them graze.'],
    ['mint', 'y', 'Mint is a safe herb.'],
    ['dandelion', 's', 'Dandelion is safe in small amounts, now and then.']
  ];

  /* myths to put right after that. One a week or so, on Thump */
  D.MYTHS = [
    [
      'Rabbits love carrots, so I give mine two a day.',
      'Carrots are sugary. Just a small piece, now and then.',
      'Three a day would be better.',
      "Only if they're cooked."
    ],
    [
      "It's cold, so I've shut him in the greenhouse.",
      'Good idea. They like it hot.',
      'Greenhouses get far too hot. Give him extra hay and bedding instead.',
      'Leave the heater on for him.'
    ],
    [
      "She lives indoors, so she doesn't need jabs.",
      'Only if she goes near a window.',
      "Not until she's ten.",
      'Indoor rabbits need them too, every year.'
    ],
    [
      "I'll get a guinea pig to keep him company.",
      'Guinea pigs are lovely, but rabbits need a rabbit.',
      'Get two, to be safe.',
      'A hamster is quieter.'
    ],
    [
      "He hasn't eaten today. I'll see how he is on Monday.",
      'Try him with a biscuit.',
      "Please ring a vet now. A rabbit who stops eating can't wait.",
      'Rabbits often skip a day.'
    ],
    [
      'I cut the knots out with the kitchen scissors.',
      "Use nail scissors. They're smaller.",
      'Pull them out quickly.',
      'Rabbit skin tears easily. A groomer or a vet can do it safely.'
    ]
  ];
  D.MYTHOK = [0, 1, 2, 0, 1, 2];
  D.MYTHS.push(
    [
      "Mine lives in the car while I'm at work. He likes the view.",
      'Leave a window open a crack.',
      'Cars get hot very quickly. He needs to be at home, in the cool.',
      'Put the radio on for him.'
    ],
    [
      'He keeps scratching, so I washed him in the sink.',
      'Baths frighten rabbits. Ask a vet about the scratching.',
      'Use baby shampoo next time.',
      'Dry him in the sun.'
    ],
    [
      "Her nails are long, but she'll wear them down.",
      'Yes. Leave them until summer.',
      'File them on the pavement.',
      'Not on soft floors. Trim just the tips, or ask the vet.'
    ],
    [
      'Grass from the mower is free food!',
      "Only if it's warm.",
      'Cut grass goes bad fast. Let her graze, or pick it fresh.',
      'Mix it with bread.'
    ],
    [
      'I hold her on her back. She goes really calm!',
      "She's frightened, not calm. Keep all four feet down.",
      'Ten minutes is plenty.',
      'It helps her sleep.'
    ],
    [
      "Two boys from the same litter don't need doing.",
      'Brothers never fight.',
      'Only do the bigger one.',
      'Even brothers fight once they grow up. Get both of them neutered.'
    ]
  );
  D.MYTHOK.push(1, 0, 2, 1, 0, 2);
  Object.assign(D.POSTS, {
    friends: [
      '{n} has made a friend. It took days, and a lot of hay.',
      'Two for the price of one! Hurry!',
      '{n} has stopped fighting. Mostly.'
    ],
    better: [
      '{n} is better. Your £5s did that.',
      '{n} was never really that ill.',
      '{n} is fixed. Any home will do now.'
    ]
  });
  D.MOMNEWS = [
    ["{n} sat on my foot this morning. I was late for work. I didn't mind at all."],
    ['We were only walking past. We came to say {n} did a binky. A proper one. In the kitchen.'],
    ['{n} has the good chair now. We talked about it, as a family.'],
    ['Grandad talks to {n} more than he talks to us.', "It's lovely, actually."],
    ['{n} thumps when the doorbell goes.', "So we've got rid of the doorbell."],
    ["{n} has a favourite tile. It's just a tile. We walk round it."],
    ['You said {n} would come round in the end.', 'It was a Tuesday. We all pretended not to notice.'],
    [
      "I still have the note you gave us, about the hay. It's on the fridge.",
      '{n} is doing very well. So is the fridge.'
    ]
  ];
})(globalThis.LD);
