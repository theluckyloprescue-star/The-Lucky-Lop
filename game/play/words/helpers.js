/* The jobs your helpers do, and what is said about them. What each helper says is in people/.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* on: what somebody's wearing, out of the wardrobe (words/wardrobe.js). Anybody without it gets everyday trousers and shoes of their own, always the same ones */
  D.PEOPLE = {
    caller: { n: 'From the advert', skin: 'b', hair: 'brown', top: 'yellow', style: 'long' },
    brenda: {
      n: 'Brenda',
      skin: 'a',
      hair: 'grey',
      top: 'purple',
      style: 'bun',
      glasses: 1,
      on: { top: 'cardigan:purple', legs: 'skirt:navy', feet: 'boots:brown', neck: 'hankie:blue' }
    },
    keith: {
      n: 'Keith',
      skin: 'b',
      hair: 'grey',
      top: 'green',
      hat: 'flat',
      beard: 1,
      on: { legs: 'jeans:denim', feet: 'wellies:green' }
    },
    sam: {
      n: 'Sam',
      skin: 'c',
      hair: 'black',
      top: 'cream',
      style: 'curly',
      on: { top: 'hoodie:cream', legs: 'jeans:denim', feet: 'trainers:teal' }
    },
    maureen: {
      n: 'Maureen',
      skin: 'a',
      hair: 'ginger',
      top: 'red',
      style: 'curly',
      apron: 1,
      on: { legs: 'skirt:denim', feet: 'trainers:white' }
    },
    farmer: {
      n: 'Mr Oddy',
      skin: 'a',
      hair: 'ginger',
      top: 'green',
      hat: 'flat',
      beard: 1,
      on: { top: 'wax:olive', legs: 'cords:mustard', feet: 'wellies:black' }
    },
    vet: {
      n: 'Rebecca, the vet',
      skin: 'b',
      hair: 'black',
      top: 'blue',
      style: 'long',
      on: { top: 'scrubs:blue', legs: 'work:blue', feet: 'trainers:white' }
    },
    celeb: { n: 'Rex Dazzle', skin: 'd', hair: 'blonde', top: 'suit' },
    pemberton: {
      n: 'Mr Pemberton',
      skin: 'a',
      hair: 'grey',
      top: 'cream',
      style: 'bald',
      glasses: 1,
      on: { legs: 'cords:brown', feet: 'boots:black', neck: 'bowtie:red' }
    },
    walker: {
      n: 'The dog walker',
      skin: 'c',
      hair: 'brown',
      top: 'blue',
      hat: 'woolly',
      on: { top: 'fleece:blue', legs: 'jeans:black', feet: 'boots:brown' }
    },
    driver: {
      n: 'Delivery',
      skin: 'b',
      hair: 'brown',
      top: 'red',
      hat: 'post',
      on: { legs: 'shorts:navy', feet: 'boots:tan' }
    }
  };

  /* ---------- helpers. All people you have met. good = where they shine, wont = never ask ---------- */
  Object.assign(D.PEOPLE, {
    femi: { ...D.PEOPLE.walker, n: 'Femi' },
    tess: {
      n: 'Tess',
      skin: 'a',
      hair: 'pink',
      top: 'blue',
      style: 'bun',
      on: { top: 'hoodie:blue', legs: 'jeans:black', feet: 'trainers:pink' }
    },
    dave: {
      n: 'Hutch Dave',
      skin: 'd',
      hair: 'brown',
      top: 'green',
      hat: 'flat',
      beard: 1,
      on: { top: 'check:green', legs: 'jeans:denim', feet: 'boots:tan' }
    },
    ash: {
      n: 'Ash',
      skin: 'b',
      hair: 'blue',
      top: 'navy',
      style: 'short',
      on: { legs: 'work:grey', feet: 'boots:black', neck: 'tie:red' }
    },
    nora: { n: 'Nora, from the paper', skin: 'b', hair: 'black', top: 'yellow', style: 'short', glasses: 1 },
    teacher: { n: 'The teacher', skin: 'c', hair: 'black', top: 'purple', style: 'bun' },
    rep: { n: 'A man with a clipboard', skin: 'a', hair: 'brown', top: 'cream', style: 'short' },
    donor: {
      n: 'A lady in a big hat',
      skin: 'a',
      hair: 'grey',
      top: 'suit',
      style: 'curly',
      on: { legs: 'skirt:purple', feet: 'boots:black', head: 'straw:cream' }
    },
    olu: { n: 'Olu, from another rescue', skin: 'c', hair: 'black', top: 'green', style: 'curly', glasses: 1 },
    callum: { n: 'Callum, the greengrocer', skin: 'd', hair: 'brown', top: 'red', style: 'short' },
    robin: { n: 'Robin', skin: 'c', hair: 'blue', top: 'red', style: 'curly' },
    manager: { n: 'The pet shop manager', skin: 'd', hair: 'ginger', top: 'green', style: 'short', apron: 1 },
    owner: { n: 'A worried man', skin: 'b', hair: 'brown', top: 'blue', style: 'short', beard: 1 },
    mum: { n: 'A lady in a hurry', skin: 'd', hair: 'blonde', top: 'red', style: 'long' }
  });

  /* lv = what somebody manages at each level */
  D.DUTY = {
    am: {
      n: 'Morning round',
      lv: [2, 3, 4],
      d: "At noon, does up to {x} pens you haven't got to",
      s: 'Up to {x} pens, if you leave any',
      pic: 'sun'
    },
    pm: {
      n: 'Evening round',
      lv: [3, 5, 7],
      d: "At seven, does up to {x} pens you haven't got to",
      s: 'Up to {x} pens, if you leave any',
      pic: 'moon'
    },
    sit: {
      n: 'Time with rabbits',
      lv: [0.16, 0.24, 0.32],
      d: 'Sits with whoever trusts people least',
      s: 'Sits with the shyest',
      pic: 'paw'
    },
    eyes: {
      n: 'Health checks',
      lv: [0.55, 0.8, 1],
      d: 'Spots problems and tells you',
      s: "Tells you what's wrong",
      pic: 'eye'
    },
    desk: {
      n: 'Phone and notes',
      lv: [1, 2, 3],
      d: 'Answers questions, sends {x} thank-you cards a day',
      s: '{x} thank-yous a day',
      pic: 'phone'
    },
    stall: {
      n: 'Saturday stall',
      lv: [0.5, 0.65, 0.8],
      d: 'Runs the stall, so you can stay here',
      s: 'You can stay here',
      pic: 'tin'
    },
    drive: {
      n: 'Vet runs',
      lv: [40, 25, 15],
      d: 'A vet trip takes you {x} minutes, not two hours',
      s: '{x} minutes, not two hours',
      pic: 'carrier'
    },
    garden: {
      n: 'Garden and muck',
      lv: [2, 3, 4],
      d: 'Greens and sacks of muck, without you',
      s: 'Greens picked, muck sold',
      pic: 'basket'
    },
    off: { n: 'Day off', lv: [0, 0, 0], d: 'Rest. They come back happier', s: 'Resting', pic: 'mug' }
  };
  D.HELPSAY = {
    am: ["{h} did {pens} you hadn't got to."],
    pm: ['{h} did {pens} you had not got to.'],
    sit: [
      '{h} read the paper to {r}.',
      '{h} and {r} sat and said nothing. It went well.',
      "{h} told {r} a secret. {r} hasn't repeated it."
    ],
    eyes: ['{h}: "Have a look at {r}. Something isn\'t right."'],
    garden: ['{h} has been in the garden. There are greens.'],
    desk: ['{h} looked after the phone.'],
    stall: ['{h} ran the stall.']
  };
  D.TELL = [
    "I've been sitting with {r}. I found something out.",
    'Did you know this about {r}?',
    '{r} told me something. Well. Showed me.'
  ];

  /* what you choose when a place goes quiet. It lasts for good, and you can choose each one three times */
  D.PERKS = {
    hands: ['More hands', 'One more helper can work at the same time'],
    vet: ['The vet looks after you', 'Everything at the vet costs 10% less'],
    name: ['A name people know', 'Appeals and stalls raise 15% more'],
    soft: ['Good with frightened rabbits', 'They learn to trust you 15% faster'],
    feed: ['A friend at the feed shop', 'Hay, greens, pellets and litter cost a quarter less'],
    fav: ['Friends everywhere', 'One more favour every Sunday'],
    spon: ['Word gets round', '12 new monthly sponsors']
  };
  D.BUILDSAY = {
    keith: [
      'Measure twice. Cut once. Drop it once.',
      "This plank and I don't get on.",
      "I've found the other glove. It's not mine."
    ],
    sam: [
      "Is it meant to lean? ... It's not leaning.",
      'I carried all of that. Nobody saw.',
      "My gran wants to see it when it's done."
    ],
    dave: [
      'I used to build hutches. I build them bigger now.',
      'Rabbits need room. Took me fifty years to learn that.',
      'Keith has handed me the wrong plank. He knows. He enjoys it.'
    ],
    maureen: ["I'm only here to hold the string.", 'I brought hay. I always bring hay.'],
    tess: ["I'm good with ears. I'm less good with nails."]
  };
  D.CLEARSAY = {
    keith: [
      "Nine years of nettles. I've met most of them.",
      "There's a wheelbarrow in here somewhere. I remember parking it."
    ],
    maureen: ['Lovely bit of ground, under all this.', 'Mind the thorns. I say that to everybody, and nobody does.'],
    sam: ['I found a shoe.', "I found another shoe. It doesn't match."]
  };
})(globalThis.LD);
