/* Your page online: posts, people who write to you, and things people believe about rabbits.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* photos and what to say about them: the first is right */
  D.POSTS = {
    flop: ['{n} did a flop. It means {s} feels safe.', '{n} has fainted. Send help.', "Lazy {n} won't get up."],
    binky: ["{n} did a binky. That's pure joy.", '{n} is trying to escape.', '{n} has fleas, we think.'],
    ivy: ["Ivy, resting. She'd like you to go away.", "Ivy's sad and needs a cuddle.", 'Pick Ivy up! She loves it!'],
    home: [
      "{n}'s gone home. They asked us lots of questions, and we asked them more.",
      "{n}'s gone. First come, first served for the next one!",
      '{n} has a home. Rabbits make a lovely surprise present!'
    ]
  };
  /* what people write under your photo. Under each post come three, one the same day and the rest later.
     who: one of the people below, or a number for one of D.USERS. ivy: only things about the picture, never about her */
  D.COMMENTS = {
    flop: [
      ['gary', 'is it broken'],
      ['ode', 'I looked just the same after lunch.'],
      ['fern', 'FLOP!! flop flop flop'],
      ['chen', 'That is a rabbit with nothing on the calendar.'],
      ['bell', 'Mine did that on my good coat. I wore a different coat.'],
      ['busman', "Best thing I've seen all shift."],
      ['smith', "Mine's asleep behind the television. I've stopped asking."],
      [1, 'The first time mine did this I nearly rang the vet.'],
      [3, "You know you're doing it right when they fall over."]
    ],
    binky: [
      ['gary', 'how high was that'],
      ['fern', "I've watched this so many times. it's a photo"],
      ['lund', 'Did they land all right?'],
      ['twelve', 'Very good. Number 12 enjoyed that.'],
      ['bell', "I'd do that if my back let me."],
      ['smith', 'My two do it at six in the morning. On me.'],
      [0, 'Ten out of ten. Lovely twist.'],
      [5, 'Somebody got new hay.'],
      [6, "Showed this to everybody at work. They've asked me to stop."]
    ],
    friends: [
      ['ode', 'Oh, look at the pair of them.'],
      ['gary', 'which one is which'],
      ['fern', 'stop it im at work and now im crying'],
      ['lund', 'I hope they are sharing the hay fairly.'],
      ['busman', "Saw this at the lights. I've been hooted at."],
      ['smith', "Mine took a month to stop sulking. It's worth it."],
      [1, 'Two is always better than one. Well done, you.'],
      [7, 'They look like an old married couple already.']
    ],
    better: [
      ['ode', "Good. I'd been wondering about {n}."],
      ['fern', 'YES {n}!!'],
      ['gary', 'nice one {n}'],
      ['chen', "That's the best thing on here today. The rest was parking."],
      ['bell', "I put a fiver in for that one. Best fiver I've spent."],
      ['twelve', 'All of us at number 12 are pleased. There is only me.'],
      [2, "I don't usually comment. Well done."],
      [6, 'Give {n} some coriander from me.']
    ],
    ivy: [
      ['gary', 'good photo'],
      ['ode', 'What a lovely picture.'],
      ['fern', 'new wallpaper!!'],
      ['chen', 'I have shown this to my sister. She wants to know what camera it is.'],
      ['busman', "That's cheered up the number 52."],
      ['smith', "I've saved this one."],
      [0, 'More of these, please.'],
      [4, 'Is that the good rug?']
    ],
    home: [
      ['fern', 'GO ON {n}!! im at work and im crying again'],
      ['ode', 'That carrier looks very full of hay. Good.'],
      ['gary', 'bye {n}'],
      ['chen', "I've never met {n}. I've got something in my eye."],
      ['busman', 'Saw them at the lights, belted in. I let them go first.'],
      ['bell', "That's my fiver in there somewhere."],
      ['lund', 'I trust they were shown where the hay goes.'],
      ['smith', 'Mine came home in a box like that. He owns the place now.'],
      [3, 'I know that family. Lovely garden.']
    ],
    wrong: [
      ['chen', "I don't think that's right, is it?"],
      ['smith', 'Oh dear. Have you had a long day?'],
      ['lund', 'I have read a book about this. It said the opposite.'],
      ['gary', 'lol'],
      ['bell', "I'm no expert, but I think you're supposed to be."],
      [2, 'And you run a rabbit rescue.'],
      [4, 'No.'],
      [7, "I've sent you a link to your own website."]
    ]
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
