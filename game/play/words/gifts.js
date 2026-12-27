/* Things left at the gate, and the notes that come with them.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- the box at the gate ----------
     t what it is, s goes in the store, cash, box things to sell, well comfort for everybody, you a lift for you, ivy something of hers, ty the right thing to write back */
  D.LEFT = [
    {
      k: 'hay',
      w: 9,
      t: 'a bale of hay',
      pic: 'bale',
      s: ['hay', 14],
      ty: "Thank you for the hay. Ivy's inspected it. It's hay."
    },
    {
      k: 'greens',
      w: 7,
      t: 'a bag of parsley',
      pic: 'greens',
      s: ['greens', 7],
      ty: 'Thank you for the parsley. It lasted eleven seconds.'
    },
    {
      k: 'greens',
      w: 5,
      t: 'a box of dandelion leaves',
      pic: 'greens',
      se: [0, 1, 2],
      s: ['greens', 9],
      ty: 'Thank you for the dandelions. You picked every one, and they could tell.'
    },
    {
      k: 'greens',
      w: 3,
      t: 'a bunch of carrot tops',
      pic: 'greens',
      s: ['greens', 5],
      ty: 'Thank you for the carrot tops. The orange bit was very nice too.'
    },
    {
      k: 'litter',
      w: 6,
      t: 'a box of old newspapers',
      pic: 'litter',
      s: ['litter', 14],
      ty: "Thank you for the papers. They're reading them, in a way."
    },
    {
      k: 'litter',
      w: 3,
      t: 'a sack of paper litter',
      pic: 'litter',
      s: ['litter', 40],
      ty: "Thank you for the litter. It's not a glamorous present. It's a very good one."
    },
    {
      k: 'pellets',
      w: 4,
      t: 'a small bag of pellets',
      pic: 'bag',
      s: ['pellets', 30],
      ty: 'Thank you for the pellets. Everybody stood very close to the bag.'
    },
    {
      k: 'soft',
      w: 4,
      t: 'some old towels',
      pic: 'box',
      well: 3,
      ty: "Thank you for the towels. They're the good kind."
    },
    {
      k: 'soft',
      w: 3,
      t: 'a blanket',
      pic: 'box',
      well: 3,
      ty: "Thank you for the blanket. Somebody's already asleep on it."
    },
    {
      k: 'soft',
      w: 3,
      t: 'six cardboard boxes',
      pic: 'box',
      well: 3,
      ty: "Thank you for the boxes. They've all been moved into."
    },
    {
      k: 'sale',
      w: 16,
      t: 'a box of things to sell',
      pic: 'box',
      box: 2,
      ty: 'Thank you for the things to sell. The teapot has already found a home.'
    },
    {
      k: 'sale',
      w: 12,
      t: 'a carrier bag of books and mugs',
      pic: 'box',
      box: 2,
      ty: 'Thank you for the books. We only meant to read the one.'
    },
    {
      k: 'sale',
      w: 8,
      t: 'a lamp, a clock and a duck',
      pic: 'box',
      box: 3,
      ty: 'Thank you for the lamp, the clock and the duck. Mostly the duck.'
    },
    {
      k: 'cash',
      w: 4,
      t: '£5 in a jam jar',
      pic: 'tin',
      cash: 5,
      ty: "Thank you for the £5. We're using the jar as well."
    },
    {
      k: 'cash',
      w: 3,
      t: '£10 and a poem',
      pic: 'tin',
      cash: 10,
      ty: 'Thank you for the £10. The poem is on the shed door.'
    },
    {
      k: 'cash',
      w: 1,
      t: 'an envelope with no name',
      pic: 'tin',
      cash: 15,
      anon: 1,
      ty: 'Thank you, whoever you are. You know what you did.'
    },
    {
      k: 'nice',
      w: 2,
      t: 'twelve scones',
      pic: 'mug',
      you: 14,
      ty: 'Thank you for the scones. There were twelve. There are none.'
    },
    {
      k: 'nice',
      w: 2,
      t: 'a very large courgette',
      pic: 'greens',
      you: 6,
      ty: "Thank you for the courgette. It's got its own chair."
    },
    {
      k: 'nice',
      w: 2,
      t: 'a found umbrella',
      pic: 'box',
      you: 6,
      ty: "Thank you for the umbrella. We've hung it over the leaky bit."
    }
  ];

  /* who might leave something. Neighbours, not characters: a name, and a gate they walk past */
  D.NEAR = [
    'Number 12',
    'Mr Lund',
    'Mrs Ode',
    'Fern',
    'Mr Bell',
    'The bakery',
    'A Mrs Smith',
    'The café',
    'The library',
    'The bus driver',
    'Mrs Chen',
    'The post office',
    'The quiz team',
    'The choir'
  ];

  /* why now. Every one of these is true when it is said */
  D.LEFTSAY = {
    saw: [
      'We saw {n} online.',
      "We've shown everybody the photo of {n}.",
      '{n} made my whole bus laugh.',
      "I didn't plan to cry at a photo of {n}."
    ],
    home: [
      '{n} is very well. This is for whoever has that pen now.',
      '{n} is asleep on my foot. This is from both of us.',
      '{n} has the run of the house. This is to say thank you.'
    ],
    card: ['Your card is on our fridge.', 'Nobody writes back any more. You did.', 'You wrote such a nice card.'],
    stall: ['I said on Saturday that I would.', 'It was lovely to meet you at the stall.'],
    list: ['It was on your list.', 'We read your list. Tick!', 'You asked, so here it is.'],
    cold: ["It's so cold out. I thought of them.", 'For the winter. Keep them cosy.'],
    hot: ["It's far too warm. I hope they've got shade."],
    big: ['For the big one. She looked at me.', "For Ivy. She didn't say thank you. I respect that."],
    pass: [
      'I was only passing.',
      'For the rabbits.',
      'I had one once. He was called Gravy.',
      'My mum says you do good work.',
      'No need to say thank you.'
    ]
  };
  D.WISH = {
    hay: ['Hay', 'bale'],
    greens: ['Greens', 'greens'],
    litter: ['Litter', 'litter'],
    pellets: ['Pellets', 'bag'],
    soft: ['Towels and boxes', 'box'],
    sale: ['Things to sell', 'coin']
  };

  /* ---------- thank-you notes: always to somebody who gave something, about what they gave ---------- */
  D.GAVE = {
    appeal: [
      ['£10 for the appeal', 'Thank you for the £10. It went exactly where we said it would.'],
      ['£5 of birthday money', "Thank you for your birthday money. We won't forget that."],
      ['£20 and a kind note', 'Thank you for the £20. The note is pinned up by the kettle.'],
      ['£3 and a stamp', "Thank you for the £3. This is your stamp. It's come home."],
      ['a pound a week', 'Thank you for the pound a week. It adds up. So does kindness.']
    ],
    stall: [
      ["£5, and wouldn't take the change", 'Thank you for not taking the change. We did notice.'],
      ['two hours behind the table', 'Thank you for two hours on your feet. The table missed you when you sat down.'],
      ['a lift home from the stall', "Thank you for the lift. We're sorry about the hay in your car."]
    ]
  };
})(globalThis.LD);
