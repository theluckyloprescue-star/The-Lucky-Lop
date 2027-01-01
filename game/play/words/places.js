/* Things you can build and buy, the land, and what is said in each place.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- upgrades ---------- */
  D.SHOP = {
    fitout: {
      n: 'Shed fit-out',
      price: 220,
      ch: 1,
      max: 1,
      aisle: 'Homes',
      pic: 'shelf',
      d: 'Floor, shelves, lights and a quarantine pen for newcomers.',
      gain: 'Room for one more rabbit or pair',
      goal: 1
    },
    run: {
      n: 'Secure run',
      price: 180,
      ch: 1,
      max: 4,
      aisle: 'Homes',
      pic: 'run',
      d: '3m x 2m, plus a shelter. Mesh roof, strong lock.',
      gain: 'Room for one more rabbit or pair'
    },
    comfort: {
      n: 'Dig boxes and tunnels',
      price: 170,
      lv: 2,
      max: 1,
      aisle: 'Homes',
      pic: 'tunnel',
      d: 'Hides with two exits, so nobody gets trapped.',
      gain: 'Rabbits trust you sooner'
    },
    tin: {
      n: 'Collection tin',
      price: 10,
      ch: 1,
      max: 4,
      aisle: 'Fundraising',
      pic: 'tin',
      d: 'Sits on a shop counter in the village. They all come back on Friday, and you count them at your desk.',
      gain: 'About £10 a week each'
    },
    stall: {
      n: 'A proper stall',
      price: 120,
      lv: 3,
      max: 1,
      aisle: 'Fundraising',
      pic: 'stall',
      d: "A counter and a striped awning, by the gate for good. The folding table goes back under Brenda's stairs.",
      gain: 'More people stop, whatever the weather. They spend 80p more at Saturday sales too'
    },
    honesty: {
      n: 'An honesty box',
      price: 25,
      ch: 1,
      max: 1,
      aisle: 'Fundraising',
      pic: 'honesty',
      d: "A tin with a slot in the top. It sells what's on your table while you get on.",
      gain: "Sells things every day, when you're not there"
    },
    greensbed: {
      n: 'Greens bed',
      price: 60,
      ch: 1,
      max: 1,
      aisle: 'Garden',
      pic: 'bed',
      d: 'Grow herbs and greens for the rabbits.',
      gain: 'Fewer greens to buy',
      need: 'seeds',
      lock: 'Keith has the seedlings'
    },
    shade: {
      n: 'Shade sail',
      price: 40,
      ch: 1,
      max: 3,
      aisle: 'Weather',
      pic: 'shade',
      d: 'Keeps the sun off one run all day.',
      gain: 'One run stays cool in very hot weather'
    },
    cover: {
      n: 'Rain cover',
      price: 15,
      ch: 1,
      max: 5,
      aisle: 'Weather',
      pic: 'cover',
      d: 'A clear roof for one run. The light gets in, and the rain stays out.',
      gain: 'One run stays dry in rain and snow'
    },
    fan: {
      n: 'Fan',
      price: 35,
      ch: 1,
      max: 1,
      aisle: 'Weather',
      pic: 'fan',
      d: 'Moves air round the shed. Never aimed at a rabbit.',
      gain: 'The shed stays cool in very hot weather'
    },
    camera: {
      n: 'Night camera',
      price: 45,
      lv: 2,
      max: 1,
      aisle: 'Yard',
      pic: 'nightcam',
      d: 'See who walks past while you sleep.',
      gain: 'A visitor to spot most mornings'
    },
    haystore: {
      n: 'Dry hay store',
      price: 140,
      lv: 5,
      max: 1,
      aisle: 'Garden',
      pic: 'bale',
      d: 'Holds 10 bales and keeps them dry.',
      gain: 'Hay costs 13% less'
    },
    beds: {
      n: 'Raised beds',
      price: 180,
      lv: 6,
      max: 1,
      aisle: 'Garden',
      pic: 'bed',
      d: 'More room for herbs. Easier on your back.',
      gain: 'Twice the crop',
      after: 'greensbed'
    },
    insulation: {
      n: 'Roof insulation',
      price: 160,
      lv: 5,
      max: 1,
      aisle: 'Weather',
      pic: 'roll',
      d: 'Cooler in summer, warmer in winter.',
      gain: 'The shed never needs cooling'
    },
    quietroom: {
      n: 'Quiet room',
      price: 240,
      lv: 7,
      max: 1,
      aisle: 'Homes',
      pic: 'quiet',
      d: 'A calm place for a rabbit who feels poorly.',
      gain: 'Fewer rabbits fall ill'
    },
    office: {
      n: 'Filing cabinet',
      price: 120,
      lv: 6,
      max: 1,
      aisle: 'Yard',
      pic: 'files',
      d: 'Good records. Helpers can order for you.',
      gain: 'Supplies order themselves'
    },
    gate: {
      n: 'Proper gate and fence',
      price: 120,
      ch: 2,
      max: 1,
      aisle: 'Yard',
      art: 1,
      pic: 'gate',
      days: 1,
      goal: 1,
      d: 'A gate that shuts behind you, and a fence where the hedge gives up.',
      gain: "Nobody gets out who shouldn't"
    },
    hut: {
      n: "Helpers' hut",
      price: 260,
      ch: 2,
      max: 1,
      goal: 1,
      aisle: 'Yard',
      pic: 'mugs',
      d: 'Somewhere to sit, and a second kettle.',
      gain: 'Brenda gives out the evening hay and greens'
    },
    aircon: {
      n: 'Air con',
      price: 450,
      lv: 11,
      max: 1,
      aisle: 'Weather',
      pic: 'aircon',
      d: 'Costs £5 a day in summer.',
      gain: 'Everybody stays cool'
    },
    shop: {
      n: 'Rescue shop',
      price: 600,
      lv: 10,
      max: 1,
      aisle: 'Fundraising',
      pic: 'shop',
      d: 'Hay bags, herb pots and Ivy mugs.',
      gain: 'Customers every day'
    }
  };
  D.WHY = {
    fitout: 'The shed fit-out',
    gate: 'A proper gate and fence',
    run: 'A new run',
    comfort: 'Dig boxes and tunnels',
    greensbed: 'The greens bed',
    haystore: 'A dry hay store',
    insulation: 'Roof insulation'
  };
  const U = D.SHOP;
  Object.assign(U.hut, {
    d: 'Somewhere to sit, and a second kettle.',
    gain: 'Room for five helpers, not two',
    price: 260
  });
  Object.assign(U.quietroom, {
    d: 'Warm, dim and peaceful, next to the quarantine pen.',
    gain: 'Poorly rabbits get better a third faster'
  });
  Object.assign(U.office, { gain: 'Supplies order themselves' });
  Object.assign(U.shop, {
    d: 'Hay bags, herb pots and Ivy mugs. Needs somebody to run it.',
    gain: "Money every day, if somebody's on the stall"
  });
  Object.assign(U, {
    solar: {
      n: 'Solar panels',
      price: 420,
      lv: 9,
      max: 1,
      aisle: 'Yard',
      pic: 'solar',
      d: 'Three of them, on the shed roof.',
      gain: 'Less to pay for electric, for good'
    },
    van: {
      n: 'Second-hand van',
      price: 680,
      lv: 11,
      max: 1,
      aisle: 'Yard',
      pic: 'van',
      d: "It's got a dent. The dent's got a name.",
      gain: 'Vet trips and fetching take half the time'
    },
    care: {
      n: 'The Care Room',
      price: 460,
      ch: 4,
      max: 1,
      aisle: 'Homes',
      pic: 'care',
      spec: 1,
      d: 'For the rabbits who need the most.',
      gain: 'Every recovery is twice as fast'
    },
    barn: {
      n: 'The Friendship Barn',
      price: 460,
      ch: 4,
      max: 1,
      aisle: 'Homes',
      pic: 'barn',
      spec: 1,
      d: 'Neutral ground, dry floor, very good hay.',
      gain: 'Friendships form twice as fast'
    },
    class: {
      n: 'The Classroom',
      price: 460,
      ch: 4,
      max: 1,
      aisle: 'Homes',
      pic: 'class',
      spec: 1,
      d: 'Twelve chairs and a flipchart.',
      gain: 'Talks every week. Families arrive better prepared'
    },
    garden: {
      n: "Ivy's Garden",
      price: 520,
      ch: 5,
      max: 1,
      aisle: 'Garden',
      pic: 'garden',
      d: 'Flowers, a path, and the best seat in the yard.',
      gain: 'Hers. You may visit'
    }
  });
  D.WHY.shop = 'The rescue shop';
  D.WHY.hut = "The helpers' hut";
  D.WHY.quietroom = 'The quiet room';
  D.WHY.van = 'A second-hand van';
  D.WHY.solar = 'Solar panels';
  D.WHY.garden = "Ivy's Garden";
  D.WHY.care = 'The Care Room';
  D.WHY.barn = 'The Friendship Barn';
  D.WHY.class = 'The Classroom';
  D.WHY.morning = 'A neutering morning';

  /* ---------- the last chapter: six places on the map, and what each one needs ---------- */
  D.PLACES = [
    {
      id: 'village',
      n: 'The village',
      x: 46,
      y: 60,
      say: 'Everybody knows you. They still ring at midnight to ask about carrots.',
      need: ['line', 'food']
    },
    {
      id: 'estate',
      n: 'The new estate',
      x: 74,
      y: 30,
      say: '"We were told they were both girls." You\'ve heard it nine times.',
      need: ['clinic', 'line']
    },
    {
      id: 'market',
      n: 'The market town',
      x: 24,
      y: 28,
      say: 'Hutches on every corner. All of them three feet long.',
      need: ['space', 'food']
    },
    {
      id: 'valley',
      n: 'The valley',
      x: 16,
      y: 72,
      say: 'The school is lovely. So many birthday rabbits.',
      need: ['talk', 'space']
    },
    {
      id: 'canal',
      n: 'The canal side',
      x: 60,
      y: 82,
      say: 'Small flats, big hearts, and nobody can afford the vet.',
      need: ['clinic', 'talk']
    },
    {
      id: 'moor',
      n: 'The moor road',
      x: 86,
      y: 64,
      say: 'Rabbits left at the lay-by. Nobody knew who to ring.',
      need: ['line', 'clinic']
    }
  ];
  D.PROJ = {
    line: {
      n: 'Posters with your number',
      cost: 25,
      min: 60,
      d: 'For places where nobody knows who to ring',
      ok: "They ring early now, when it's still easy to help."
    },
    talk: {
      n: 'A talk at the school',
      cost: 12,
      min: 90,
      d: 'For places where rabbits are bought as presents',
      ok: 'Thirty children went home and said "It\'s a ten-year job, Dad."'
    },
    space: {
      n: 'The three-metre roadshow',
      cost: 50,
      min: 110,
      d: 'For places full of small hutches. Mark it out, and let people stand in it',
      ok: 'Eleven hutches are bedrooms now. The runs are next to them.'
    },
    food: {
      n: 'A hay and greens stall',
      cost: 35,
      min: 80,
      d: 'For places that feed the wrong things',
      ok: "The shop has run out of hay. It's never run out of hay before."
    },
    clinic: {
      n: 'A neutering clinic',
      cost: 95,
      min: 120,
      d: 'For places with surprise litters',
      ok: 'Nineteen rabbits, and no more surprises.'
    }
  };

  /* ---------- after the story. Other places have heard about you. Six new places each time, and each time a little harder ---------- */
  D.REGIONS = [
    { n: 'Your county' },
    {
      n: 'The coast',
      ring: "It's somebody from the coast. They've got six places, and nobody to ring.",
      done: 'The coast is quiet. You can hear the sea.',
      p: {
        village: [
          'The harbour',
          'The ferry brings visitors. Some of them go home with one pet fewer.',
          ['line', 'clinic']
        ],
        estate: ['The holiday park', 'Rabbits let out for the summer, and never let back in.', ['clinic', 'talk']],
        market: ['The pier', "You can win a rabbit here. You'd like that to stop.", ['talk', 'line']],
        valley: ['The beach huts', 'Smaller than a hutch, and people are proud of both.', ['space', 'food']],
        canal: ['The fishing village', 'Somebody told them rabbits like chips.', ['food', 'line']],
        moor: [
          'The lighthouse road',
          'The lighthouse keeper has eleven rabbits. He started with two.',
          ['clinic', 'space']
        ]
      }
    },
    {
      n: 'The city',
      ring: "It's the city. All of it, more or less.",
      done: 'The city is quiet. Well. The rabbits are.',
      p: {
        village: ['The station', 'Left in a box, next to the lost umbrellas.', ['line', 'talk']],
        estate: ['The tower blocks', 'Kind people, no gardens, very small cages.', ['space', 'clinic']],
        market: ['The big market', "Rabbit muesli by the sack. It's mostly sugar.", ['food', 'space']],
        valley: ['The university', 'A rabbit for the first term. A phone call in the second.', ['talk', 'line']],
        canal: ['The old docks', 'New flats, no pets allowed, and a lot of whispering.', ['line', 'food']],
        moor: ['The ring road', 'Easter rabbits, half price, the week after Easter.', ['talk', 'clinic']]
      }
    },
    {
      n: 'The hills',
      ring: "It's the hills. The line is terrible. They need us, I got that much.",
      done: "The hills are quiet. They were always quiet. Now it's the good sort.",
      p: {
        village: ['The top farm', 'Thirty rabbits in one barn. He says it was two, last spring.', ['clinic', 'space']],
        estate: [
          'The mill town',
          "Everybody has just the one rabbit. Nobody's told them rabbits get lonely.",
          ['talk', 'clinic']
        ],
        market: ['The show ground', "First prize for the fattest rabbit. You'd like a word.", ['food', 'talk']],
        valley: ['The reservoir', 'The snow cuts them off for weeks. So does the phone.', ['line', 'food']],
        canal: ['The quarry village', 'Stone floors and sore feet.', ['space', 'line']],
        moor: [
          'The last café',
          'The rabbit lives behind the counter. It eats what the regulars eat.',
          ['food', 'space']
        ]
      }
    }
  ];

  /* ---------- the land ---------- */
  D.LAND = {
    meadow: { n: 'The meadow', by: 'Chapter 2' },
    field: { n: 'The long field', by: 'After the long field' },
    orchard: { n: 'The orchard', by: 'Level 9' }
  };
  Object.assign(U, {
    play: {
      n: 'Play run',
      price: 150,
      lv: 7,
      max: 1,
      aisle: 'Places',
      pic: 'run',
      land: 'meadow',
      days: 3,
      d: 'Twice the size, with things to climb, dig and hide in.',
      gain: 'Take a rabbit out to play, and see what they love'
    },
    field: {
      n: 'The long field',
      price: 120,
      ch: 3,
      max: 1,
      goal: 1,
      aisle: 'Places',
      pic: 'gate',
      days: 1,
      d: "Mr Oddy only grows nettles on it. He'd let it go.",
      gain: 'Room for three more buildings'
    },
    workshop: {
      n: 'Workshop',
      price: 220,
      lv: 8,
      max: 1,
      aisle: 'Places',
      pic: 'tools',
      land: 'field',
      days: 3,
      d: 'A proper bench, and a drawer nobody can open.',
      gain: 'Make a toy for a rabbit, or something for the stall'
    },
    cottage: {
      n: 'New arrivals cottage',
      price: 260,
      ch: 3,
      max: 1,
      goal: 1,
      aisle: 'Places',
      pic: 'house',
      land: 'field',
      days: 3,
      d: 'A quiet first night, away from everybody.',
      gain: 'Newcomers settle sooner, and fewer fall ill'
    },
    glass: {
      n: 'Greenhouse',
      price: 200,
      lv: 12,
      max: 1,
      aisle: 'Places',
      pic: 'herb',
      land: 'meadow',
      days: 3,
      d: 'Warm, bright and full of parsley.',
      gain: 'Your own greens, even in winter'
    },
    tea: {
      n: 'Tea room',
      price: 350,
      ch: 4,
      max: 1,
      goal: 1,
      aisle: 'Places',
      pic: 'mug',
      land: 'field',
      days: 3,
      d: 'Four tables, and Brenda in charge.',
      gain: 'Hold an open afternoon, whenever you like'
    },
    poster: {
      n: "Ivy's four-poster bed",
      price: 300,
      lv: 14,
      max: 1,
      aisle: 'Luxuries',
      pic: 'crown',
      lux: 1,
      days: 2,
      d: 'Velvet curtains. She has been hinting.',
      gain: 'Only lovely. No other use at all'
    },
    summer: {
      n: "Ivy's summerhouse",
      price: 800,
      lv: 10,
      max: 1,
      aisle: 'Luxuries',
      pic: 'heart4',
      lux: 1,
      heart: 5,
      land: 'meadow',
      days: 3,
      d: 'A veranda, a cushion, and a view of everybody working.',
      gain: 'Only lovely. She may let you sit in it'
    },
    band: {
      n: 'Bandstand',
      price: 250,
      lv: 9,
      max: 1,
      aisle: 'Places',
      pic: 'tune',
      land: 'orchard',
      days: 3,
      d: 'Under the apple trees, with lights.',
      gain: 'Put on a picnic, a fair or a night of music. It can make money, and it can lose it'
    },
    winter: {
      n: 'Winter garden',
      price: 1600,
      lv: 8,
      max: 1,
      aisle: 'Luxuries',
      pic: 'flower',
      lux: 1,
      land: 'field',
      days: 3,
      d: 'Glass, palm trees and a warm bench.',
      gain: 'Only lovely. Best in the snow'
    },
    farm: {
      n: 'The old farmhouse',
      price: 2400,
      lv: 16,
      max: 1,
      aisle: 'Luxuries',
      pic: 'house',
      lux: 1,
      land: 'meadow',
      days: 3,
      d: "It's stood dark on the hill since before you came.",
      gain: 'Only home'
    }
  });
  Object.assign(D.WHY, {
    play: 'A play run',
    workshop: 'A workshop',
    cottage: 'A cottage for newcomers',
    glass: 'A greenhouse',
    tea: 'A tea room'
  });

  /* ---------- the play run. Two halves, so that nobody has to share with a stranger ---------- */
  D.SPOTS = {
    dig: ['the dig box', 'digging'],
    look: ['the lookout', 'keeping a lookout'],
    tube: ['the tunnel', 'hiding in the tunnel'],
    sun: ['the sunny patch', 'lying in the sun']
  };

  /* ---------- the workshop: one thing a day, shared with the work table ---------- */
  D.TOYS = {
    ball: {
      n: 'A willow ball',
      d: 'To push, and then to eat',
      say: "{n} pushed it, chased it, and ate a corner. It's a ball. It had no corners."
    },
    tube: {
      n: 'A stuffed tube',
      d: 'Cardboard, packed with hay',
      say: '{n} threw it, then pulled out every bit of hay to see how it worked.'
    },
    mat: {
      n: 'A grass mat',
      d: 'To dig at, and lie on',
      say: '{n} dug at it for ten minutes, turned round, and fell asleep on it.'
    }
  };
  D.TOYFACT = 'Plain willow, cardboard and grass. No glue, no paint and nothing that comes off in their teeth.';

  /* ---------- the cottage: a newcomer's first night ---------- */
  D.BLANKETS = { stars: 'The one with stars', patch: 'The patchwork one', soft: 'The very soft one' };

  /* ---------- the tea room: an open afternoon, when you fancy one ---------- */
  D.TEASAY = [
    "We only came for the cake. We've been here two hours.",
    "Is that Ivy? She's bigger than on the internet.",
    "My nan would love it here. She's 91. She'd want a job.",
    'I came last year. There was nothing here but nettles.',
    'You did all this for rabbits? Good.',
    "I asked for a small slice. Brenda doesn't know the word.",
    "It's so quiet here. Apart from Keith.",
    'We drove past the sign for years. We should have stopped.'
  ];
  D.TEABUILT = {
    play: 'We watched them in the play run. One of them fell asleep mid-jump.',
    workshop: "Did somebody here make those toys? They're better than the shop ones.",
    cottage: "A cottage, just for their first night. I've stayed in worse hotels.",
    glass: 'Your greenhouse smells wonderful. Is that all for them?',
    garden: 'Whose garden is that? The large one. Of course it is.',
    barn: 'We saw two of them meet in the barn. Nobody breathed.',
    class: 'My class came here in spring. They still talk about it.',
    care: 'The little room for the poorly ones. That got me.',
    hut: 'Your helpers seem happy. Is there a list?',
    band: 'A bandstand! Does it do weddings?',
    winter: 'Palm trees. In Sheffield.',
    farm: 'I remember that house when it was dark. Look at it now.',
    summer: 'Is it true that she has a summerhouse?'
  };
  D.TEANEWS = [
    '{n} is asleep on the good chair. We sit on the floor now.',
    '{n} says hello. {S} said it by throwing a bowl.',
    'We brought a photo of {n}. We brought eleven.',
    '{n} runs to the door when we come home. We cry every time.',
    "{n} has a favourite radio station. It's not ours.",
    'We still talk about the day we came for {n}.'
  ];

  /* ---------- step inside the special buildings ---------- */
  D.LESSONS = [
    [
      'Why two is better than one',
      "They drew you 26 pairs of rabbits. One pair is a rabbit and a dinosaur. They're happy."
    ],
    [
      'What a rabbit eats',
      '"HAY," they shouted, for eleven minutes. Their teacher has asked you never to come back, in a nice way.'
    ],
    [
      'How to sit with a shy one',
      "Twenty-six children sat on a floor and didn't move. Nobody at the school believes it."
    ],
    [
      'How big a home should be',
      "They measured it out in the playground. It's bigger than the staff room. They've written to somebody."
    ],
    ['When to ring the vet', 'One of them went home and checked the hamster, the cat and her dad.']
  ];
  D.LOOKN = {
    oak: 'Oak',
    white: 'White',
    green: 'Green',
    red: 'Red',
    blue: 'Blue',
    rose: 'Rose',
    black: 'Black',
    plum: 'Plum',
    mint: 'Mint',
    sun: 'Sunny'
  };

  /* ---------- words ---------- */
  /* what Brenda says when you are both looking at an empty patch of grass */
  D.SITESAY = {
    gate: '"It\'s held on with string, love. I should know. It\'s my string."',
    hut: '"A kettle, two chairs, and a door that shuts. That\'s all anybody wants."',
    shop: '"People keep asking for a mug with Ivy on it. I keep saying one day."',
    garden: '"She has been sitting on that patch for weeks. I think she has chosen it."',
    play: '"Imagine them with all that room. I might get in myself."',
    field: '"Mr Oddy only grows nettles on it. He says you can have it, if you\'ll have the nettles."',
    workshop: '"Keith has eleven hammers and nowhere to put them. His wife would thank you."',
    cottage: '"The first night is the worst one. It would be nice if it was a quiet one."',
    glass: '"Parsley in January. Think of that."',
    tea: '"I have the teapots. I\'ve had the teapots for thirty years."',
    care: '"Somewhere warm for the poorly ones, away from all the thumping."',
    barn: '"First dates should have a roof."',
    class: '"If you teach the little ones, they go home and teach their parents."',
    poster: '"Curtains? For a rabbit? ... What colour?"',
    summer: '"A veranda. She will never speak to us again."',
    band: '"I can hear it now. Mostly the tuba."',
    winter: '"Palm trees. In Sheffield. Go on, then."',
    farm: '"I used to look at that house from the bus. Every day, for years."'
  };
  D.LANDSAY = {
    meadow: ['The gate to the meadow is open.', 'Nobody has cut it for nine years.'],
    field: ['The long field is yours.', 'Mr Oddy shook your hand. He looked sad about the nettles.'],
    orchard: [
      "The orchard gate has been painted shut for years. It's open now.",
      "There's room in there for a bandstand, and an apple tree for every ten good homes."
    ]
  };
  D.READY = {
    play: 'Tap it to take somebody out to play.',
    workshop: "There's a drawer in the bench that nobody can open.",
    cottage: 'The next newcomer will have a quiet first night.',
    glass: 'It already smells of parsley.',
    tea: 'Brenda has written a menu. It says cake.',
    care: "It's warm, and nobody thumps in there.",
    barn: 'First meetings happen here now.',
    class: 'Twenty-six small chairs. You counted them.',
    summer: "Ivy's already been round it twice.",
    band: 'The village band have asked for a key.',
    winter: "It's warm in there, whatever the weather.",
    farm: 'The key was in the drawer in the workshop. It had been there all along.',
    poster: 'She has not come out since.',
    gate: "It shuts behind you. Everybody's had a go.",
    hut: 'Two chairs, and a second kettle.',
    shop: "There's a mug with Ivy on it."
  };
  D.PROJDONE = {
    owl: [
      "The owl box. It's empty, or somebody in there is very good at being quiet.",
      'Two eyes. Then no eyes. Somebody has moved in.'
    ],
    wild: [
      'Poppies, daisies, cornflowers, and one that nobody can name.',
      'Asleep until spring. So are most of the bees.'
    ],
    hog: ["A heap of logs and leaves. Don't tidy it.", 'Something in there is snoring.'],
    pond: [
      'A frog arrived on the second day. Nobody knows how they find out.',
      'Dave comes to look at it on Sundays. He brings two cups of tea.'
    ],
    books: [
      'Nine thrillers, a book about boats, and the rabbit book again.',
      'Somebody has left a cake recipe in the boat book. There\'s a note. It says "trust me".'
    ],
    mural: [
      "Ivy, you, a hill, and eleven green hands. It's to scale.",
      'If you look closely, somebody has painted a very small Keith.'
    ],
    glow: [
      "Eleven old lanterns. No, eight. Femi says don't ask.",
      "They come on by themselves. It's the best bit of the day."
    ]
  };
})(globalThis.LD);
