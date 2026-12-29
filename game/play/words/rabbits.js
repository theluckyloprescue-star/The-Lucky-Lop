/* The rabbits: what they are like, their names, their pasts, and the moments you have with them.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- how each rabbit is ---------- */
  D.TRAITS = {
    bossy: {
      n: 'Bossy',
      d: 'Runs the pen. Does no paperwork.',
      bye: 'moved your hand off the hay rack every single morning',
      letter: 'is in charge now. We asked for this.',
      fit: 'calm'
    },
    digger: {
      n: 'Digger',
      d: 'Halfway to Australia.',
      bye: 'dug a hole, looked in it, and seemed pleased',
      letter: 'has a dig box, and has thrown most of it on the floor.',
      fit: 'garden'
    },
    shy: {
      n: 'Shy',
      d: 'Brave until noticed.',
      bye: 'hid behind the hay for days, then sat on your boot',
      letter: 'came out to say hello on day three. We all held our breath.',
      fit: 'quiet'
    },
    clumsy: {
      n: 'Clumsy',
      d: 'Trips over flat ground.',
      bye: 'fell off the hutch step twice and blamed the step',
      letter: 'fell off the sofa. The sofa is on the floor now.',
      fit: 'indoor'
    },
    greedy: {
      n: 'Greedy',
      d: 'Has never been fed before, apparently.',
      bye: 'heard the greens bag through a closed door',
      letter: 'knows the sound of the fridge. We whisper near it.',
      fit: 'calm'
    },
    cuddly: {
      n: 'Leaner',
      d: 'Leans on things. Including you.',
      bye: 'leaned on your leg until you ran out of excuses to stay',
      letter: 'leans on everybody. Even the postman.',
      fit: 'quiet'
    },
    zoomy: {
      n: 'Zoomy',
      d: 'Goes from nothing to blur.',
      bye: 'did eleven laps, then lay down as if nothing had happened',
      letter: "does laps at six every evening. We've stopped fighting it.",
      fit: 'garden'
    },
    thinker: {
      n: 'Thinker',
      d: 'Stares at walls. Gets results.',
      bye: 'worked out the gate latch, and chose to stay',
      letter: "opened the cupboard. We don't know how.",
      fit: 'indoor'
    },
    messy: {
      n: 'Messy',
      d: 'Decorates with hay.',
      bye: 'put hay in the water, the bed and your hood',
      letter: "has redecorated. It's hay. It's all hay.",
      fit: 'garden'
    },
    chatty: {
      n: 'Chatty',
      d: 'Honks. Has a lot to say.',
      bye: "told you a long story you couldn't follow",
      letter: 'honks at breakfast. We honk back.',
      fit: 'indoor'
    }
  };
  D.FIT = { calm: 'a calm friend', garden: 'plenty of room to run', quiet: 'a quiet home', indoor: 'an indoor home' };
  D.GIRLS = [
    'Tilly',
    'Olive',
    'Mabel',
    'Hazel',
    'Betty',
    'Doris',
    'Mavis',
    'Clementine',
    'Dolly',
    'Queenie',
    'Penny',
    'Dot',
    'Sheila',
    'Margot',
    'Peaches',
    'Agnes',
    'Hettie',
    'Edith',
    'Gladys',
    'Iris',
    'Tilda'
  ];
  D.BOYS = [
    'Digby',
    'Otis',
    'Percy',
    'Rufus',
    'Barnaby',
    'Stanley',
    'Bertie',
    'Elvis',
    'Monty',
    'Colin',
    'Gerald',
    'Cyril',
    'Cosmo',
    'Frank',
    'Harold',
    'Jasper',
    'Wendell',
    'Reggie'
  ];
  D.NAMES = [
    'Marmalade',
    'Pepper',
    'Tilly',
    'Fudge',
    'Olive',
    'Mabel',
    'Digby',
    'Hazel',
    'Crumpet',
    'Bean',
    'Parsnip',
    'Juniper',
    'Otis',
    'Percy',
    'Betty',
    'Rufus',
    'Maple',
    'Socks',
    'Toast',
    'Gravy',
    'Noodle',
    'Pudding',
    'Widget',
    'Button',
    'Barnaby',
    'Doris',
    'Stanley',
    'Mavis',
    'Turnip',
    'Waffle',
    'Bertie',
    'Pippin'
  ];
  D.FROM = [
    'found under a hedge by a dog walker',
    'left behind when a family moved house',
    'found hopping round a bus station',
    'given up when an allergy got worse',
    'found in a cardboard box by the bins',
    'bought for a child who lost interest',
    "found in a garden that wasn't theirs",
    'given up when a landlord said no pets'
  ];

  /* rabbits with a story */
  D.STARS = {
    nutmeg: {
      name: 'Nutmeg',
      sex: 'girl',
      trait: 'greedy',
      trust: 1,
      coat: { ear: 'up', body: 'agouti', head: 'agouti', ears: 'brown', chest: 'fawn', feet: 'fawn', fur: 1 },
      from: 'found in the supermarket car park'
    },
    bramble: {
      name: 'Bramble',
      sex: 'girl',
      trait: 'bossy',
      trust: 1,
      pair: 'wilf',
      coat: {
        ear: 'lop',
        body: 'black',
        head: 'black',
        ears: 'black',
        chest: 'charcoal',
        feet: 'white',
        blaze: 0.8,
        fur: 1
      },
      from: "given up by Sam, who couldn't cope"
    },
    wilf: {
      name: 'Wilf',
      sex: 'boy',
      trait: 'cuddly',
      trust: 1,
      neut: 1,
      pair: 'bramble',
      coat: {
        ear: 'lop',
        body: 'white',
        head: 'fawn',
        ears: 'brown',
        chest: 'white',
        feet: 'white',
        blaze: 1.3,
        fur: 1.2,
        patch: 'fawn'
      },
      from: "given up by Sam, who couldn't cope"
    },
    clover: {
      name: 'Clover',
      sex: 'girl',
      trait: 'shy',
      trust: 0,
      coat: {
        ear: 'up',
        body: 'white',
        head: 'white',
        ears: 'silver',
        chest: 'white',
        feet: 'white',
        blaze: 0,
        fur: 1,
        patch: 'silver'
      },
      from: 'found in a field, carrying hay in her mouth'
    },
    biscuit: {
      name: 'Biscuit',
      sex: 'boy',
      trait: 'clumsy',
      trust: 2,
      coat: {
        ear: 'half',
        body: 'orange',
        head: 'orange',
        ears: 'brown',
        chest: 'cream',
        feet: 'cream',
        fur: 1.4,
        blaze: 1
      },
      from: 'found asleep in a wheelbarrow'
    }
  };
  D.FRIENDS = [
    'Conker',
    'Toffee',
    'Sprocket',
    'Dumpling',
    'Radish',
    'Mr Fluff',
    'Pebble',
    'Duchess',
    'Acorn',
    'Captain',
    'Muffin',
    'Bluebell'
  ];

  /* ---------- sitting with a rabbit: read what they are telling you. first = only while they are still unsure of you ---------- */
  D.MOMENTS = [
    {
      d: '{S} is at the back, very still.',
      a: [['Stay still', 1], ['Reach out'], ['Pick {h} up']],
      w: 'Let {h} come to you.',
      first: 1,
      pose: 'loaf'
    },
    {
      d: '{S} hops over and sniffs your boot.',
      a: [['Let {h} sniff', 1], ['Stroke {p} ears'], ['Stand up']],
      w: 'Sniffing is how {s} checks you.',
      first: 1,
      pose: 'side'
    },
    {
      d: '{S} stretches to look, back feet planted.',
      a: [['Lean in'], ['Hold still', 1], ['Talk loudly']],
      w: 'Curious, but ready to run. Give {h} time.',
      first: 1,
      pose: 'side'
    },
    {
      d: '{S} turns away and flicks {p} back feet.',
      a: [['Follow {h}'], ['Give {h} space', 1], ['Offer a biscuit']],
      w: "You've offended {h}. It passes.",
      first: 1,
      pose: 'back'
    },
    {
      d: '{S} hides in the box.',
      ph: 'hide',
      a: [['Wait outside', 1], ['Tip the box up'], ['Reach in']],
      w: 'Hiding is normal. The box is {p} safe place.',
      first: 1,
      pose: 'loaf'
    },
    {
      d: 'Thump! {S} stares at the gate.',
      ph: 'thump',
      a: [['Look round calmly', 1], ['Thump back'], ['Stroke {h}']],
      w: 'A thump means "I think there\'s danger".',
      pose: 'front'
    },
    {
      d: '{S} nudges your hand with {p} nose.',
      ph: 'nudge',
      a: [['Move away'], ['Stroke {p} forehead', 1], ['Lift {h} up']],
      w: 'A nudge means "notice me".',
      pose: 'side'
    },
    {
      d: '{S} rubs {p} chin on your knee.',
      ph: 'chin',
      a: [['Wipe it off'], ['Let {h}', 1], ['Call the vet']],
      w: 'That means "this is mine". You\'re {p} now.',
      her: 1,
      pose: 'side'
    },
    {
      d: '{S} falls over sideways and lies there.',
      ph: 'flop',
      a: [['Call the vet'], ['Sit quietly', 1], ['Stand {h} up']],
      w: "That's a flop. {S} feels safe with you.",
      late: 1,
      pose: 'flop'
    },
    {
      d: 'You stroke {h}. {P} teeth chatter softly.',
      ph: 'purr',
      a: [['Carry on', 1], ['Stop at once'], ['Check {p} teeth']],
      w: "That's a rabbit purr. Loud grinding means pain.",
      late: 1,
      pose: 'loaf'
    },
    {
      d: '{S} grinds {p} teeth loudly, hunched up.',
      ph: 'grind',
      a: [['Carry on'], ['Offer a treat'], ['Call the vet', 1]],
      w: 'Loud and hunched can mean pain. You were right to ring.',
      pose: 'loaf',
      worry: 1
    },
    {
      d: '{S} jumps, twists and lands facing backwards.',
      ph: 'binky',
      a: [['Call the vet'], ['Enjoy it', 1], ['Catch {h}']],
      w: 'A binky. Pure happiness.',
      late: 1,
      pose: 'hop1'
    },
    {
      d: '{S} licks your hand.',
      a: [['Stay where you are', 1], ['Pull it away'], ['Give {h} a crisp']],
      w: "{S} likes you. That's all it means.",
      late: 1,
      pose: 'side'
    },
    {
      d: '{S} sits up tall on {p} back legs.',
      ph: 'stand',
      a: [['Tell {h} off'], ['Wait and see', 1], ['Grab {h}']],
      w: '{S} is looking for danger, or for lunch.',
      pose: 'front'
    },
    {
      d: '{S} digs at your sleeve, very fast.',
      ph: 'dig',
      a: [['Shout'], ['Offer the dig box', 1], ['Go home']],
      w: 'Digging is natural. Give {h} something of {p} own to dig.',
      pose: 'side'
    },
    {
      d: '{S} puts {p} head down flat in front of you.',
      a: [['Leave {h} be'], ['Stroke {p} forehead', 1], ['Step over {h}']],
      w: 'Head down means "you may begin".',
      late: 1,
      pose: 'loaf'
    },
    {
      d: 'You need to move {h} to the vet box.',
      a: [['By the scruff'], ['Support {p} back legs', 1], ['On {p} back']],
      w: 'Hold {h} close, with {p} back and back legs supported.',
      pose: 'side'
    },
    {
      d: '{S} runs in circles round your feet.',
      ph: 'circle',
      a: [['Stand still', 1], ['Run too'], ['Shut {h} in']],
      w: "Excitement. Don't step on {h}.",
      pose: 'hop1'
    }
  ];

  /* ---------- who they are. Each personality changes the work, not just the words ---------- */
  const FX = {
    bossy: 'Harder to find a friend for',
    digger: 'Bored without a dig box',
    shy: 'Slow to trust. Happiest somewhere quiet',
    clumsy: 'Hurts {p} feet easily',
    greedy: 'Eats half as much again',
    cuddly: 'Quick to trust you',
    zoomy: 'Hates being indoors for long',
    thinker: 'Bored if nobody sits with {h}',
    messy: 'Needs twice the litter',
    chatty: 'People online love {h}'
  };
  for (const k in FX) {
    D.TRAITS[k].fx = FX[k];
    D.TRAITS[k].kind = ['shy', 'cuddly', 'greedy', 'thinker'].includes(k) ? 'calm' : 'lively';
  }

  /* things you find out by sitting with them properly */
  D.LOVES = ['parsley', 'basil', 'mint', 'dill', 'coriander', 'carrot tops', 'watercress', 'rocket'];
  D.FEARS = ['umbrellas', 'the broom', 'hats', 'sneezing', 'the wheelbarrow', 'whistling', 'big coats', 'carrier bags'];
  D.MATE = {
    calm: 'Would like a calm friend',
    lively: 'Would like a lively friend',
    any: 'Gets on with nearly everybody'
  };
  D.LEARN = {
    love: '{n} loves {x}. {S} can hear you pick it.',
    fear: "{n} doesn't like {x}. You'll leave it outside.",
    mate: {
      calm: '{n} likes it calm. A quiet friend would suit {h}.',
      lively: '{n} gets bored alone. A lively friend would suit {h}.',
      any: '{n} is easy company. Nearly anybody would do.'
    }
  };

  /* where they came from: [from, how they arrive, three things you notice as they come to trust you] */
  D.PASTS = [
    [
      'left behind when a family moved house',
      null,
      [
        '{n} sits by the gate at six every evening.',
        'Six is when the car used to come home. {S} has stopped checking.',
        'At six tonight, {n} was asleep on your boot.'
      ]
    ],
    [
      'found under a hedge by a dog walker',
      'thin',
      [
        '{n} sleeps beside the hutch. Not in it.',
        'It rained. {n} put {p} front half indoors, to see.',
        '{n} has moved in. {S} has moved all the hay in too.'
      ]
    ],
    [
      'found hopping round a bus station',
      null,
      [
        '{n} turns round whenever an engine starts.',
        'A bus went past today. {n} carried on eating.',
        '{n} has stopped waiting for the number 52.'
      ]
    ],
    [
      'given up when an allergy got worse',
      null,
      [
        '{P} carrier has a small blanket in it. It smells of somebody else.',
        'The family rang. You said {n} is eating well. It helped.',
        '{n} has given you the blanket. {S} put it on your foot.'
      ]
    ],
    [
      'kept in a hutch at the bottom of a garden',
      'hocks',
      [
        '{n} hops three steps, then stops. That was the length of the hutch.',
        'Four steps today. Then five.',
        '{n} ran the whole run, end to end. Then {s} did it again.'
      ]
    ],
    [
      'bought for a child who lost interest',
      'fear',
      [
        "{n} doesn't like quick hands.",
        'You moved slowly. {n} stayed where {s} was.',
        '{n} put {p} head under your hand, and waited.'
      ]
    ],
    [
      'found living next to a garden gnome',
      null,
      [
        '{n} keeps looking for the gnome. They were close.',
        '{n} has been moving the plant pots about.',
        'You bought a gnome. {n} sat with it all afternoon.'
      ]
    ],
    [
      'given up when a landlord said no pets',
      null,
      [
        '{n} hides when somebody knocks.',
        'Somebody knocked today. {n} looked at you first.',
        'Somebody knocked. {n} went to see who it was.'
      ]
    ],
    [
      'for sale at a market, with a free cabbage',
      'thin',
      [
        '{n} eats fast, and looks round after every bite.',
        '{n} left some hay for later. {S} has a later now.',
        '{n} let a sparrow have some hay. Only some.'
      ]
    ],
    [
      'found inside a sofa that was being sold',
      'coat',
      [
        '{n} will only sleep with something over {p} head.',
        'You gave {h} a tunnel. {S} moved in at once.',
        '{n} slept out in the open today, flat out, snoring.'
      ]
    ],
    [
      'handed over the fence by a man in a hurry',
      null,
      [
        '{n} watches the fence.',
        "A man in a hurry went past. {n} didn't get up.",
        '{n} was in a hurry too, today. {S} was coming to see you.'
      ]
    ],
    [
      'found in a car park, on level 4',
      'eye',
      [
        '{n} keeps to the edges.',
        '{n} crossed the middle of the run today. Quickly.',
        '{n} flopped down in the very middle, and stayed there.'
      ]
    ]
  ];
  D.TALE = {
    nutmeg: [
      'Nutmeg eats as if the shop is about to shut.',
      "A trolley rattled past the gate. Nutmeg didn't look up.",
      'Nutmeg left one leaf. She put it by your foot.'
    ],
    bramble: [
      'Bramble checks that Wilf is still there. Every hour.',
      'Sam rang. You held the phone out. Bramble stood up tall.',
      'Bramble let Wilf go round the corner all by himself.'
    ],
    wilf: [
      'Wilf leans on Bramble. Bramble pretends not to notice.',
      'Wilf leaned on you today, by mistake.',
      "Wilf leaned on you today. It wasn't a mistake."
    ],
    clover: [
      'Clover carries hay about, just in case.',
      'Clover let you see the nest. For four seconds.',
      'Clover fell asleep while you were on nest duty.'
    ],
    biscuit: [
      "Biscuit falls asleep in whatever he's standing in.",
      'Biscuit tried the wheelbarrow again. It was full of rain.',
      "Biscuit sleeps in your hood now. He doesn't really fit."
    ]
  };

  /* ---------- making friends. Two rabbits, neutral ground, and you with a cup of tea going cold ---------- */
  D.BOND = [
    {
      d: 'They both look at the wall. Not at each other.',
      a: [['Leave them to it', 1], ['Push them together'], ['Give up']],
      w: 'Ignoring each other is a very good start.'
    },
    {
      d: '{a} chases {b}, once round.',
      a: [['Watch closely', 1], ['Grab {a}'], ['Clap']],
      w: 'A little chasing is how they sort things out.'
    },
    {
      d: 'Both go stiff. Ears flat back.',
      a: [['Separate them now', 1], ['Wait and see'], ['Take a photo']],
      w: 'Stiff, with flat ears, means a fight is coming.',
      bad: 1
    },
    {
      d: '{a} puts {pa} head down in front of {b}.',
      a: [['Turn {a} round'], ['Leave them to it', 1], ['Lift {b} up']],
      w: 'Head down means "please wash my ears".'
    },
    {
      d: '{b} washes {a}, once, very quickly.',
      ph: 'groom',
      know: "That's grooming. It's how friends say so.",
      a: [['Say nothing', 1], ['Cheer'], ['Swap them round']],
      w: 'Washing each other is as good as it gets.'
    },
    {
      d: 'A small tuft of fur floats past.',
      a: [['Panic'], ['Check them both, then watch', 1], ['Leave the room']],
      w: "A little fur is normal. A bite isn't. So you look."
    },
    {
      d: 'They circle each other, faster and faster.',
      ph: 'circle',
      know: "That's circling, but it's too fast to be friendly.",
      other: 1,
      a: [['Slide a board between them', 1], ['Put your hand in'], ['Wait and see']],
      w: 'Fast circles can turn into a fight. Never use your hand.',
      bad: 1
    },
    {
      d: '{a} is eating. {b} starts eating too.',
      a: [['Give them more hay', 1], ['Take the hay away'], ['Start again']],
      w: 'Eating side by side means they both feel safe.'
    },
    {
      d: '{a} climbs on {b}. {b} looks at you.',
      a: [['Shout'], ['Give them a moment, and watch', 1], ['Take {b} home']],
      w: "It's about who's in charge. It usually settles."
    },
    {
      d: '{b} is stuck in a box with one way out.',
      a: [['Swap it for one with two', 1], ['Shut the box'], ['Let {a} in as well']],
      w: 'Every hide needs two ways out, so nobody gets trapped.'
    },
    {
      d: "They've been calm for ten minutes.",
      a: [["Stop while it's going well", 1], ['Carry on until dark'], ['Leave them alone all night']],
      w: 'End on a good note. Same again tomorrow.'
    },
    {
      d: '{a} flops down next to {b}.',
      ph: 'flop',
      know: "That's a flop. Nobody does that next to somebody they're scared of.",
      a: [["Don't move at all", 1], ['Join in'], ['Take {a} away']],
      w: "Flat out, beside a stranger. That's trust."
    }
  ];
  D.BONDSAY = {
    start: "They haven't been introduced.",
    cold: "They've agreed to ignore each other.",
    warm: 'They sit at the same end now.',
    near: 'They share a pile of hay.',
    done: 'They sleep in a heap.'
  };

  /* ---------- the first time you meet something. Shown once, short, with the handbook page it belongs to ---------- */
  D.MEET = {
    trait: [
      'Now you know',
      'Every rabbit is a different sort. It changes what they need, and who they should live with.',
      'know'
    ],
    unwell: ["Something isn't right", 'Watch how they move. Press "Check over" to find out which bit is wrong.', 'ill'],
    fav: [
      'A favour',
      'Another rescue has helped you out. You have {x} favours left. One comes back each Sunday.',
      'phone'
    ],
    crate: [
      'The spare crate',
      "It'll do for a night or two. It's small, it's in the way, and nobody likes it.",
      'room'
    ],
    list: ['The waiting list', 'They can manage for now. Ring them from the computer when you have room.', 'list'],
    ill: ['Getting better', "First the vet. Then one small job, every day, until it's done.", 'heal'],
    spread: [
      "It's spread",
      "Some things pass to the next pen. That's why somebody new has the quarantine pen to themselves.",
      'ill'
    ],
    spon: ['A monthly sponsor', 'Somebody wants to follow one rabbit, and give a little every month.', 'spon'],
    tired: ['Your helpers get tired', 'Look at the bar by each name. A day off or a pot of tea does wonders.', 'help'],
    trust: ['Trust is slipping', 'Trust drops a little each day, and a lot when jobs are missed.', 'trust'],
    debt: ['You owe money', 'Nothing closes yet. After five days, the bank writes to you.', 'wrong'],
    aim: ['A goal for the week', 'Choose one thing to aim for. Get there by Saturday night, and people notice.', 'day']
  };

  /* ---------- sitting with somebody in particular ---------- */
  const T = (d, ok, no1, no2, w, pose, ph) => ({ d, a: [[ok, 1], [no1], [no2]], w, pose: pose || 'side', ph });
  D.OWNMOM = {
    bossy: [
      T(
        '{n} is standing on your sleeve. {S} is in charge.',
        'Let {h} finish',
        'Pull it free',
        'Push {h} off',
        "The sleeve's {p} now. You've got another one."
      ),
      T(
        '{n} moves your hand away from {p} bowl.',
        'Move your hand',
        'Put it back',
        'Take the bowl',
        "That's a very clear sentence, in rabbit."
      )
    ],
    digger: [
      T(
        '{n} is digging up the corner of the mat.',
        'Fetch the dig box',
        'Hold the mat down',
        'Tell {h} off',
        "You can't stop a digger. You can only choose the hole.",
        'side',
        'dig'
      ),
      T(
        '{n} has soil on {p} nose, and looks proud.',
        'Admire the hole',
        'Fill it in',
        'Wash {p} face',
        "It's a good hole. It goes nowhere, on purpose."
      )
    ],
    shy: [
      T(
        '{n} looks at you, then hides behind the hay.',
        'Look the other way',
        'Look behind the hay',
        'Say boo',
        "It's easier to be brave when nobody's watching.",
        'loaf',
        'hide'
      ),
      T(
        "One ear appears from the tunnel. It's {n}'s.",
        "Pretend you haven't seen",
        'Call {p} name',
        'Lift the tunnel',
        'The other ear came out next. Then the rest.',
        'loaf'
      )
    ],
    clumsy: [
      T(
        '{n} falls off the step, and looks at you.',
        'Look at something else',
        'Laugh',
        'Pick {h} up',
        'You saw nothing. The step did it.'
      ),
      T(
        '{n} has got {p} foot in the bowl.',
        'Wait. {S} will work it out',
        'Pull the foot out',
        'Take a photo',
        'Out it came. {S} stepped straight back in.'
      )
    ],
    greedy: [
      T(
        '{n} can hear the bag in your pocket.',
        'Give {h} one small leaf',
        'Give {h} the bag',
        'Rustle it again',
        'One leaf. {S} looked behind you for the rest of it.'
      ),
      T(
        '{n} has finished, and is looking at your lunch.',
        'Offer some hay',
        'Share your sandwich',
        'Eat faster',
        'No bread for rabbits. Hay is always the answer.'
      )
    ],
    cuddly: [
      T(
        '{n} leans on your leg. Then leans harder.',
        'Stay where you are',
        'Move over',
        'Lean back',
        "You're furniture now. It's an honour.",
        'loaf'
      ),
      T(
        '{n} puts {p} head under your hand.',
        'Stroke {p} forehead',
        'Pat {h} on the back',
        'Pick {h} up',
        'The forehead is the right place. It nearly always is.',
        'loaf'
      )
    ],
    zoomy: [
      T(
        '{n} goes past. Then past again. Then again.',
        'Keep your feet still',
        'Try to catch {h}',
        'Block the way',
        'Eleven laps. A personal best.',
        'hop1',
        'zoom'
      ),
      T(
        '{n} stops dead, and shakes {p} ears at you.',
        'Clear some space',
        'Fetch a lead',
        'Shut the door',
        'An ear shake means "I\'m about to be very silly".',
        'hop1'
      )
    ],
    thinker: [
      T(
        '{n} is staring at the gate latch.',
        'Give {h} something to solve',
        'Put a towel over it',
        'Stare as well',
        'Hay in a cardboard tube. It took {h} nine seconds.',
        'front'
      ),
      T(
        '{n} has moved all the hay to one side.',
        'Leave it where it is',
        'Put it back',
        'Ask why',
        "There's a plan. You're not in it.",
        'front'
      )
    ],
    messy: [
      T(
        '{n} throws the hay out of the rack.',
        'Let {h}. Then add more',
        'Tidy it up at once',
        'Take the rack away',
        'Half of eating hay is choosing it.'
      ),
      T(
        '{n} has tipped the water over. Again.',
        'Bring a heavy bowl',
        'Leave it empty',
        'Tell {h} off',
        'A heavy bowl. {S} has met {p} match.'
      )
    ],
    chatty: [
      T(
        '{n} honks at you.',
        'Honk back, quietly',
        'Tell {h} to shush',
        'Call the vet',
        'A little honk means {s} is pleased to see you.',
        'front'
      ),
      T(
        '{n} grunts, and nudges your boot.',
        'Give {h} some room',
        'Nudge back',
        'Lift {h} up',
        'A grunt means "that\'s close enough, thank you".',
        'front'
      )
    ]
  };
  D.OWNLOVE = ["You've brought {n} something green. What is it?", 'You pick a leaf on the way in. Which one?'];
  D.OWNFEAR = [
    'What do you leave outside, before you go in to {n}?',
    'Something here will worry {n}. What do you move?'
  ];
  D.NAMES.push(
    'Clementine',
    'Gherkin',
    'Dolly',
    'Tuppence',
    'Marzipan',
    'Elvis',
    'Queenie',
    'Nettle',
    'Bobbin',
    'Moss',
    'Pickle',
    'Sunday',
    'Crouton',
    'Treacle',
    'Penny',
    'Monty',
    'Fig',
    'Dot',
    'Colin',
    'Sheila',
    'Gerald',
    'Margot',
    'Truffle',
    'Domino',
    'Teasel',
    'Sorrel',
    'Kipper',
    'Peaches',
    'Agnes',
    'Cyril',
    'Hettie',
    'Mustard',
    'Thistle',
    'Sprout',
    'Barley',
    'Cosmo',
    'Edith',
    'Frank',
    'Gladys',
    'Harold',
    'Iris',
    'Jasper',
    'Velvet',
    'Wendell',
    'Yorkie',
    'Bramley',
    'Tilda',
    'Reggie'
  );
  D.FRIENDS.push(
    'Snowdrop',
    'Biscuits',
    'Mr Darcy',
    'Tango',
    'Primrose',
    'Boots',
    'Lettuce',
    'Duffle',
    'Ginger',
    'Sherbet',
    'Badger',
    'Nibs'
  );
  D.PLAIN = [
    [
      "{n} isn't sure about you yet.",
      '{n} has worked out which pocket the greens are in.',
      '{n} is always at the front when you come round now.'
    ],
    [
      '{n} keeps to the back of the pen.',
      '{n} came half way today, then remembered something.',
      '{n} came all the way.'
    ],
    [
      '{n} thumps when you shut the gate.',
      '{n} thumped once. Out of habit, you think.',
      'You shut the gate. {n} yawned.'
    ]
  ];
  D.BIGTALE = [
    [
      '{n} has never had {p} own bowl. {S} guards it.',
      '{n} keeps looking round. You think {s} is counting to fourteen.',
      '{n} stopped counting today. One friend is plenty.'
    ],
    [
      '{n} sleeps standing up. There was never room to lie down.',
      '{n} lay down today. Then got up, to check it was allowed.',
      '{n} takes up the whole bed. {f} gets the edge.'
    ]
  ];
  D.PLAYSAY = {
    dig: [
      '{n} has dug down to the bottom, and is checking for a second bottom.',
      '{n} is moving the soil from one end to the other.',
      'You can see the back half of {n}.'
    ],
    look: [
      '{n} is on the lookout. Nobody asked {h}.',
      '{n} surveys the meadow like a tiny landlord.',
      '{n} has seen a cow. {S} is staying calm.'
    ],
    tube: [
      '{n} went in one end. Nobody has come out of the other.',
      'A nose. Then no nose. Then a nose.',
      '{n} does three laps, and every lap goes through the tunnel.'
    ],
    sun: [
      '{n} falls over sideways, very slowly, on purpose.',
      '{n} has found the warm bit, and is using all of it.',
      '{n} is asleep with one ear still working.'
    ]
  };
  D.PLAYKNOW = {
    dig: '{n} would dig all day. A dig box is the way to {p} heart.',
    look: '{n} likes to be up high, where {s} can see everything.',
    tube: "{n} feels brave when there's a tunnel to hide in.",
    sun: '{n} just wants a sunny spot, and somebody to share it with.'
  };

  /* ---------- brushing somebody who is not Ivy ---------- */
  D.BRUSH = {
    bossy: ['{n} has moved the brush to where {s} wants it.', '{n} is holding still. It was {p} idea.'],
    digger: ['{n} is digging, very slowly, with one foot.', '{n} has gone soft at the edges.'],
    shy: ["{n} hasn't moved. {S} hasn't run, either.", '{n} let out a breath. You both did.'],
    clumsy: ['{n} fell over sideways, and stayed there.', '{n} has leaned on you, by accident, on purpose.'],
    greedy: [
      "{n} has tried the brush. It's not food.",
      "{n} is chewing on nothing at all, which means it's going well."
    ],
    cuddly: ['{n} has put {p} head flat on the floor. More.', '{n} is making a sound like very quiet knitting.'],
    zoomy: ['{n} is still for once. Quick, the other side.', '{n} did a lap and came back for the rest.'],
    thinker: ['{n} is watching where the fluff goes.', '{n} has worked out what the brush is for.'],
    messy: ["There's a leaf in there. And another.", '{n} is a different colour under all this.'],
    chatty: ['{n} has told you all about it.', "{n} is honking softly. It's a good review."]
  };
  D.WATCH2 = {
    bossy: [
      ['{n} has moved the bowl. It was in the wrong place.', 'stand'],
      ['{n} is sitting in the doorway, so that nobody else can.', 'loaf'],
      ["{n} has seen you, and isn't impressed so far.", 'front']
    ],
    digger: [
      ['Most of the litter is now outside the tray. {n} is very busy.', 'munch'],
      ["{n} has started a hole. It's a long-term project.", 'munch'],
      ["There's a small heap of earth next to {n}. {S} is saying nothing.", 'front']
    ],
    shy: [
      ["{n}'s behind the box. One ear isn't.", 'back'],
      ['{n} came out while you did the water. Then you looked.', 'front'],
      ["{n} is watching you from the hay. {S} hasn't moved away.", 'loaf']
    ],
    clumsy: [
      ['{n} fell off the box, and is washing as if that was the plan.', 'wash'],
      ['{n} has one foot in the water bowl.', 'front'],
      ['{n} missed the jump. Nobody saw. You saw.', 'side']
    ],
    greedy: [
      ['{n} has finished, and is checking for more.', 'munch'],
      ['{n} heard the greens box from the far end of the run.', 'stand'],
      ['{n} is eating as if there was a prize.', 'munch']
    ],
    cuddly: [
      ['{n} is leaning on the wire where your hand usually is.', 'loaf'],
      ['{n} has put {p} head down flat, in case anybody was about to stroke it.', 'nap'],
      ['{n} is purring with {p} teeth. You only changed the water.', 'half']
    ],
    zoomy: [
      ['{n} has done three laps since you got here.', 'stand'],
      ['{n} is keeping still, which means something is about to happen.', 'front'],
      ['{n} went past. And again.', 'side']
    ],
    thinker: [
      ['{n} is looking at the latch, and at how it works.', 'stand'],
      ['{n} has put the ball in the tray again. On purpose, you think.', 'front'],
      ['{n} is working something out.', 'loaf']
    ],
    messy: [
      ['{n} is wearing most of breakfast.', 'munch'],
      ["There's hay on {n}. There's also hay under {n}.", 'loaf'],
      ['{n} has washed one ear, and called it a day.', 'wash']
    ],
    chatty: [
      ['{n} honked at you. You said good morning back.', 'front'],
      ['{n} is telling the next run all about you.', 'stand'],
      ['{n} is muttering into the hay.', 'munch']
    ]
  };
})(globalThis.LD);
