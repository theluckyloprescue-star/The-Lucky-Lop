/* Selling things: the car boot, the cake stall and music night, what you bake and make, and prices.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- fundraising ---------- */
  D.EVENTS = {
    boot: {
      n: 'Car boot sale',
      d: 'Sell donated bits and bobs',
      base: 33,
      per: 0.23,
      spend: 3.6,
      cost: 18,
      costs: 'pitch and petrol',
      stall: 1
    },
    cake: {
      n: 'Cake sale',
      d: 'Brenda bakes. People only, not rabbits',
      base: 27,
      per: 0.22,
      spend: 3.2,
      cost: 9,
      costs: 'ingredients',
      need: 'brenda',
      lock: 'You need a baker'
    }
  };

  /* donated things to sell online: name, note, what similar ones fetch, three prices, which is right.
     The note always gives the answer: something wrong means less, better than usual means more */
  D.SELL = [
    ['A teapot', 'The lid is missing.', 'With a lid, they sell for £9.', [2, 6, 12], 1],
    [
      'A jigsaw, 1,000 pieces',
      'Brenda has counted them. All there.',
      'When nobody has counted, they sell for £4.',
      [2, 4, 7],
      2
    ],
    ['A garden gnome', "He's facing away from you.", 'Gnomes like him sell for £7.', [2, 7, 15], 1],
    ['A bread maker', 'Boxed. Never used. It was a present.', 'Used ones sell for £9.', [4, 9, 14], 2],
    ['A desk lamp', 'It works if you hold the switch.', 'Lamps that behave sell for £10.', [5, 10, 14], 0],
    ['A box of paperbacks', 'Eleven books. One has no last page.', 'A dozen good ones sell for £8.', [2, 6, 11], 1],
    ['A wool blanket', 'Made by hand. Very warm.', 'Shop ones sell for £8.', [3, 8, 13], 2],
    ['A cuckoo clock', 'The cuckoo is always late.', 'Cuckoos who are on time sell for £14.', [2, 9, 18], 1],
    ['Four mugs', 'All the same, for once.', 'A set of four sells for £6.', [1, 6, 14], 1],
    [
      'A kitchen radio',
      "It gets one station. It's a good one.",
      'Ones that get them all sell for £11.',
      [6, 11, 16],
      0
    ],
    ['A picnic basket', 'Never opened. It always rained.', 'Used ones sell for £8.', [3, 8, 12], 2],
    ['A bird table', "The white bits aren't paint.", 'Clean ones sell for £11.', [2, 8, 16], 1],
    ['A pair of wellies', 'Both are left feet.', 'Proper pairs sell for £8.', [2, 8, 12], 0],
    ['A painting of a horse', 'It might be a dog.', 'Pictures like it sell for £10.', [3, 10, 25], 1],
    [
      'An old typewriter',
      "It's got every key. Even the odd ones.",
      'With a few keys gone, they sell for £8.',
      [3, 8, 15],
      2
    ],
    ['A toaster', 'Two slots. Both work.', 'Toasters like it sell for £6.', [1, 6, 15], 1]
  ];

  /* ---------- the car boot stall. keen: hold = really wants it, half = open to a deal, sell = about to walk off ---------- */
  D.STALL = [
    ['a lamp shaped like a goose', 6, 3, 'My gran had one just like it.', 'hold'],
    ['a jigsaw, one piece missing', 3, 1, "I'm only looking, really.", 'sell'],
    ['a kettle, slightly haunted', 6, 4, 'Is there any movement on the price?', 'half'],
    ['a box of odd saucers', 4, 2, 'Meet me in the middle?', 'half'],
    ['a signed photo of nobody', 4, 2, "Is it him? It's him. It's really him.", 'hold'],
    ['a very heavy horse', 8, 5, "I'd have to carry it. I don't know.", 'sell'],
    ['a clock that runs backwards', 6, 4, "I've looked everywhere for one of these.", 'hold'],
    ["somebody's bowling trophy", 4, 2, "Go on. What's your best price?", 'half'],
    ['a bread bin with a dent', 3, 2, "I've got a bread bin already.", 'sell'],
    ['a left-handed teapot', 6, 3, 'Finally. FINALLY.', 'hold'],
    ['a painting of some soup', 8, 4, 'I like it, but not eight pounds of like.', 'half'],
    ['forty coat hangers', 4, 2, 'I own one coat.', 'sell'],
    ['a ship in a jar', 8, 5, 'My dad was on that ship!', 'hold'],
    ['a tin of buttons', 3, 2, 'My bus is here in one minute.', 'sell'],
    ['a garden gnome, asleep', 6, 4, "He's the last one I need for the set.", 'hold'],
    ['a radio that hums', 6, 4, 'I like it. Can you do a bit better?', 'half']
  ];
  D.STALLSAY = {
    hold: [
      'They paid the full price, gladly.',
      'You let it go too cheap. They were thrilled.',
      "You met halfway. They'd have paid it all."
    ],
    half: ['A fair deal. You both feel clever.', 'You let it go cheap.', "You wouldn't budge, so they left."],
    sell: [
      'Sold, before they could change their mind.',
      'They walked off while you were adding up.',
      "You wouldn't budge, so they left."
    ]
  };

  /* ---------- the cake stall: listen, then hand over the right one ---------- */
  D.CAKE = [
    ['lemon drizzle', 'Something sharp. Like me.'],
    ['chocolate brownie', 'Dark, square, and the corner bit.'],
    ['Victoria sponge', 'Tall, with jam in the middle.'],
    ['flapjack', 'Oats. It has to survive a coat pocket.'],
    ['cherry scone', 'With butter, not icing. And tea.'],
    ['carrot cake', 'One of my five a day, please.'],
    ['gingerbread', 'Something with a bit of a kick.'],
    ['cheese straw', "I don't like sweet things."],
    ['coffee and walnut', 'I was up at five. Help.'],
    ['banana loaf', 'The one you make when the bananas go brown.']
  ];

  /* ---------- the music night: read the room ---------- */
  D.EVENTS.night = {
    n: 'Music night',
    d: 'In the village hall. Needs two helpers',
    base: 30,
    per: 0.34,
    spend: 4.6,
    cost: 70,
    costs: 'hall, lights and biscuits',
    lock: 'You need two helpers',
    ch: 2
  };
  D.EVENTS.cake.ch = D.EVENTS.boot.ch = 1;
  D.NIGHT2 = [
    [
      "The doors have opened. Everybody's standing at the back.",
      ['Start with something they all know', 'Start with the poem about soil', 'Wait until they sit down'],
      0,
      'By the second line they were all singing. Including the caretaker.'
    ],
    [
      "The brass band is good. It's also very, very loud.",
      ['Tell them to stop', 'Open the doors, so the street can hear', 'Hand out cotton wool'],
      1,
      'Eleven people walked in off the street to see what it was.'
    ],
    [
      'The singer has lost her voice.',
      ['Send everybody home', 'Turn the lights off', 'Get the whole room to sing it for her'],
      2,
      'She conducted. She was in tears. Good ones.'
    ],
    [
      "It's time to ask for money.",
      ['Tell them about one rabbit', 'Read out the accounts', 'Look very sad'],
      0,
      'You told them about one rabbit. The tin came back heavy.'
    ],
    [
      'Keith would like to play the spoons.',
      ["Say there's no time", 'Put him on just before the end', 'Put him on first, for an hour'],
      1,
      'Four minutes of spoons. They asked for more. They got one more.'
    ],
    [
      'Somebody shouts "Play something fast!"',
      ['Play something slow', 'Ask them to leave', 'Play something fast'],
      2,
      'Mr Pemberton danced. Nobody is to mention it.'
    ],
    [
      "It's nearly ten. People are looking at their coats.",
      ['One last song, then stop', 'Three more songs', 'A speech about hay'],
      0,
      'They left wanting more, and put the change in the tin.'
    ],
    [
      'A small child has climbed on to the stage.',
      ['Carry on as if nothing happened', 'Give them the tambourine', 'Stop the show'],
      1,
      'Best tambourine of the night.'
    ]
  ];
  D.STALL.push(
    ["a mirror that's a bit rude", 7, 4, "It made me look taller. I'll take it.", 'hold'],
    ['a box of single gloves', 3, 1, "I'm only sheltering from the rain.", 'sell'],
    ['a hat stand with no hooks', 6, 4, "I'd pay a bit less. For the hooks.", 'half'],
    ['a cushion shaped like toast', 5, 3, 'My wife is going to scream. I love it.', 'hold'],
    ['a map of somewhere', 4, 2, "What's your very best price, love?", 'half'],
    ['a trumpet, no puff left', 8, 5, "I was just telling him, we don't need a trumpet.", 'sell'],
    ['a tea towel of Wales', 3, 2, 'I was born in that corner! That one there!', 'hold'],
    ['a lampshade with tassels', 6, 3, 'Shall we say four and a half?', 'half'],
    ['a jar of marbles', 4, 2, 'I lost mine years ago. These are them.', 'hold'],
    ['a very small ladder', 5, 3, "I don't own anything that small.", 'sell'],
    ['a book about gravel', 3, 1, "Volume two! I've been waiting for volume two!", 'hold'],
    ['a doorbell that moos', 6, 4, "Knock a bit off, and I'll ring it all the way home.", 'half']
  );
  D.CAKE.push(
    ['lemon tart', 'Yellow, and it should make my eyes water.'],
    ['shortbread', 'Plain, buttery, and good for dunking.'],
    ['trifle', 'Layers. I want to need a spoon.'],
    ['fruit loaf', 'Something with raisins. It keeps for a week.'],
    ['parkin', 'Sticky, with oats and treacle. The proper Yorkshire one.'],
    ['jam roly-poly', "Rolled up, with jam. Custard if you've got it."]
  );

  /* far too low, low, right, high, far too high */
  D.PRICESAY = {
    fee: [
      '"Free to a good home brings all sorts. Some won\'t have thought it through."',
      '"A little low. A fee makes people stop and think first."',
      '"That\'s fair. It helps with the bills, and most families can manage it."',
      '"Some good families won\'t be able to manage that."',
      '"That\'ll put most people off. The kind ones too."'
    ],
    cake: [
      '"I may as well throw them, love."',
      '"They\'ll go fast. We could ask a bit more."',
      '"That\'s what I\'d pay. Twice."',
      '"A few will be coming home with us."',
      '"For that, I\'d want it to sing."'
    ],
    bits: [
      '"That won\'t pay for the petrol."',
      '"Cheap and cheerful. It\'ll all go."',
      '"Nobody will argue with that."',
      '"They\'ll pick it up, and put it down again."',
      '"I\'ve been to cheaper jewellers."'
    ],
    made: [
      '"You spent longer than that finding the scissors."',
      '"Somebody will get a bargain."',
      '"About right, for something made by hand."',
      '"They\'ll say it\'s lovely, and keep walking."',
      '"Is there money hidden inside it?"'
    ],
    night: [
      '"That won\'t even cover the crisps."',
      '"Easy to say yes to."',
      '"Good music, good price. I\'d come."',
      '"Some of the regulars might stay in."',
      '"For that, I\'d want an orchestra."'
    ]
  };
  D.FEEFACT = 'Jabs and neutering cost you £188 for each rabbit. No fee covers that. This is a share of their care.';

  /* n how many you get, cost what goes into it, bake 1 for the kitchen side of the table */
  D.MADE = {
    cup: { t: 'Cupcakes', d: 'Six, with icing', n: 6, cost: 2, bake: 1, need: ['flour', 'eggs', 'butter', 'sugar'] },
    slice: {
      t: 'Flapjack',
      d: 'Four large slices',
      n: 4,
      cost: 2,
      bake: 1,
      need: ['oats', 'butter', 'syrup', 'sugar']
    },
    whole: {
      t: 'Carrot cake',
      d: 'One, for people only',
      n: 1,
      cost: 3,
      bake: 1,
      need: ['flour', 'eggs', 'carrots', 'sugar']
    },
    card: { t: 'Cards', d: 'Three, made by hand', n: 3, cost: 0 },
    pot: { t: 'Painted pots', d: 'Two, any colour', n: 2, cost: 0 },
    flags: { t: 'Bunting', d: 'One long string', n: 1, cost: 0 },
    herb: { t: 'Pots of herbs', d: 'Two, from the garden', n: 2, cost: 0 },
    toy: { t: 'Rabbit toys', d: 'Two, from the workshop', n: 2, cost: 1 }
  };
  /* what is on the shelf when you bake: the real things first, then the ones that do not belong.
     A long name is written on two lines, so keep each word short */
  D.LARDER = {
    flour: 'Flour',
    eggs: 'Eggs',
    butter: 'Butter',
    sugar: 'Sugar',
    oats: 'Oats',
    syrup: 'Syrup',
    carrots: 'Carrots',
    fish: 'Fish paste',
    cat: 'Cat food',
    gravy: 'Gravy',
    sprout: 'Sprouts',
    onion: 'Pickled onions',
    sardine: 'Sardines',
    cheese: 'Blue cheese',
    peas: 'Mushy peas',
    relish: 'Relish',
    mustard: 'Mustard'
  };
  /* what is said when you pick up the wrong thing. A little story each time, never a telling-off */
  D.LARDERNO = {
    flour: ["There's no flour in flapjack. That's why one slice keeps you going till Tuesday."],
    eggs: ["Flapjack doesn't need eggs. You put them back where they can't roll off."],
    butter: ['Carrot cake gets by without butter. The carrots do all the work.'],
    oats: ['Oats are for flapjack. Put them in this and you could build a wall with it.'],
    syrup: ["The syrup's for flapjack. It's also for Brenda's spoon, when she thinks you aren't looking."],
    carrots: ["With carrots in, it'd be something else. Something good, but not this."],
    fish: [
      "Brenda's sister put fish paste in a Victoria sponge once. They still send Christmas cards, but they've never talked about it.",
      'You take the lid off the fish paste and put it straight back on. The cake will never know how close it came.'
    ],
    cat: [
      "That belongs to next door's cat, who's come up to the window to see what you're doing with it.",
      "The tin says 'now with real duck', which is more than you can say for most cakes. Its owner is at the window."
    ],
    gravy: [
      "Brenda's dad had gravy on everything, trifle included. He lived to 94, so he may have been on to something.",
      "It'd be the first cake anyone's had to eat with a knife and fork."
    ],
    sprout: [
      'Brenda baked with sprouts once, to use them up after Christmas. The cake stall had to be moved outdoors.',
      "You were thinking about it, weren't you? Brenda saw you thinking about it."
    ],
    onion: [
      'One pickled onion goes a long way. Two of these once cleared the village hall.',
      "They've been at the back of the cupboard for nine years, getting stronger. You leave them to it."
    ],
    sardine: [
      "You pick up the tin, and three cats you've never met turn up at the back door.",
      '"Sardine surprise." You say it out loud to see how it sounds, and put the tin down again.'
    ],
    cheese: [
      "It's meant to smell like that. Brenda keeps it in the garage all the same.",
      'You lift the lid on the blue cheese, and the flowers on the windowsill lean the other way.'
    ],
    peas: [
      "They'd turn it a lovely green. That's the nicest thing you can say about the idea.",
      "Mushy peas go with chips. Brenda's lived in Sheffield all her life, and she won't be moved on this."
    ],
    relish: [
      'In Sheffield it goes on everything. You think about it for longer than you should, then put it back.',
      "You give the bottle a shake out of habit. It's lovely on a pie, and this isn't a pie."
    ],
    mustard: [
      "It's exactly the right yellow for a sponge, which is how Brenda's nephew came to ruin a wedding.",
      "One spoonful and they'd be talking about your baking for years."
    ]
  };
  D.MADESAY = [
    ['It has character.', 'Somebody will love it. Somebody kind.', "Brenda says it's very handmade."],
    ["That'll do nicely.", "That'll sell.", "Keith nodded at it. That's high praise."],
    ['Lovely. You nearly kept it.', 'Brenda has asked for one.', "That's going at the front of the table."]
  ];
  D.CARDSAY = ['Thank you', 'Happy birthday', 'Get well soon', 'Just because'];
  D.BANDSAY = [
    'They know four songs. This is one of them.',
    'The one with the tuba has been practising. The neighbours said so.',
    'A rabbit in the nearest run has lain down to listen.',
    "It's a bit fast. Nobody minds."
  ];
  D.PRICEWORD = ['Far too low', 'A bit low', 'A good price', 'A bit high', 'Far too high'];
})(globalThis.LD);
