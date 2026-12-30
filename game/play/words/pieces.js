/* A yard that grows: the pieces the story needs and who asks for them, the looks the yard goes through, and what people say at the gate.
   What the pieces cost is in words/places.js, and the sums are in js/pieces.js.
   Change anything between the quote marks. 0 is the storyteller. Nobody says which rabbit it was that nearly got out, so it's always "they" */
(D => {
  /* how each one's put on the big plan */
  D.PIECE = {
    fitout: { goal: 'Fit out the shed' },
    gate: { goal: 'Put up a proper gate and fence' },
    hut: { goal: "Build the helpers' hut" },
    field: { goal: 'Buy the long field' },
    cottage: { goal: 'Build the new arrivals cottage' },
    spec: { goal: 'Build something special' },
    tea: { goal: 'Build the tea room' },
    garden: { goal: "Build Ivy's Garden" }
  };

  const wants = k => (g, S) => S.pieces(g).includes(k),
    after = (id, ...l) => D.BEATS.splice(D.BEATS.findIndex(b => b.id === id) + 1, 0, ...l);
  after('rota', {
    id: 'gate',
    ch: 2,
    cd: 1,
    need: ['brenda'],
    c: wants('gate'),
    who: 'brenda',
    title: 'Nearly in the road',
    why: "The gate doesn't shut, and somebody's noticed",
    say: [
      "Don't panic, love. Everybody's fine. Everybody's on this side of the gate.",
      'I was doing the water, and one of them went straight between my feet and off down the path. I got to the gate about a second before they did.',
      "It doesn't shut, that gate. It leans."
    ],
    opts: [
      {
        tone: 'kind',
        you: 'Thank goodness you were there.',
        them: [
          'I was there today. Next time it might be raining, and I might be slower.',
          'It wants a proper gate, love. And a fence, all the way round.'
        ]
      },
      {
        tone: 'funny',
        you: "I didn't know you could run.",
        them: [
          "Neither did I. I'd rather not do it twice.",
          "Get one with a latch on, love. And a fence, while you're at it, or they'll only go round."
        ]
      },
      {
        tone: 'blunt',
        you: "There's no money for a gate.",
        them: [
          "There's no money for anything. That doesn't make it shut.",
          "I've tied it up with string. It's good string, but it's string."
        ]
      },
      {
        ask: 1,
        tone: 'nosy',
        you: 'What would it need?',
        them: [
          "Two good posts, a latch, and some fence wherever the hedge gives up. Keith's measured it. He's measured it twice, because he lost the first bit of paper."
        ]
      }
    ],
    end: 'The gate and fence are with the upgrades on your computer now. Rebecca will want to see them up before you pass her next visit.'
  });
  after('sam2', {
    id: 'boots',
    ch: 2,
    cd: 5,
    need: ['rota'],
    c: (g, S) => wants('hut')(g, S) && (S.weather(g).k === 'rain' || g.day > g.chDay + 9),
    who: 'brenda',
    title: 'Brenda is standing on one leg',
    why: "There's nowhere to change your boots",
    say: [
      "Don't mind me. I'm changing my boots.",
      "I've got one foot in a wellie and the other one on a cold wet step. I do this every time it's been raining, and I'm not a heron.",
      "It's not only me, either. There's more of us every week, and one kettle between us, and it's in your office."
    ],
    opts: [
      {
        tone: 'kind',
        you: 'You need somewhere to sit down.',
        them: ["I need four walls, two chairs and a hook with my name over it. The rest's only trimmings."]
      },
      {
        tone: 'funny',
        you: "You'd make a lovely heron.",
        them: ["I'd make a very cross one.", "A hut, love. Nothing fancy. Somewhere to sit that isn't a bucket."]
      },
      {
        tone: 'blunt',
        you: "Couldn't you change them at home?",
        them: ['And walk here in my slippers?', [0, "She gives you a minute to think about what you've said."]]
      },
      {
        ask: 1,
        tone: 'nosy',
        you: "Whose idea's this?",
        them: ["Everybody's. Keith's drawn it. He's put a tower on. Take no notice of the tower."]
      }
    ],
    end: "The helpers' hut is with the upgrades on your computer. There'll be a hook in it for Brenda's mug."
  });
  after('fourteen', {
    id: 'beds',
    ch: 3,
    after: ['fourteen', 1],
    c: (g, S) => wants('field')(g, S) || wants('cottage')(g, S),
    who: 'vet',
    title: 'Where are they all going to sleep?',
    why: 'Rebecca has been counting your pens',
    say: [
      "I've been counting your pens. Then I counted them again, in case I'd missed some.",
      "Fourteen of them, and they've only ever slept in one house. First nights are bad enough without strangers either side.",
      "I'd build a cottage. Somewhere quiet, only for new arrivals."
    ],
    opts: [
      {
        tone: 'kind',
        you: "I'd like that for them.",
        them: [
          "So would I. Mr Oddy's got a long field behind your bottom hedge. As far as I can tell, he's growing nettles on purpose."
        ]
      },
      {
        tone: 'funny',
        you: 'Fourteen beds. Will they want towels?',
        them: [
          "They'll want hay. And they'll leave the room in a terrible state.",
          "Talk to Mr Oddy. He's got a whole field of nettles over there, and nobody's ever asked him for any."
        ]
      },
      {
        tone: 'blunt',
        you: "I haven't got room for a cottage.",
        them: ["Mr Oddy has. He's been trying to give that nettle patch away since before I qualified."]
      },
      {
        ask: 1,
        tone: 'nosy',
        you: "Can they come before it's ready?",
        them: [
          "Yes. Don't leave anybody in that house because you're waiting for a roof. It'll just be kinder once you've got one."
        ]
      }
    ],
    end: 'The long field and the new arrivals cottage are with the upgrades on your computer. The field comes first, because the cottage goes on it.'
  });
  after('known', {
    id: 'travel',
    ch: 4,
    after: ['known', 3],
    c: wants('tea'),
    who: 'brenda',
    title: "They've come two hours for this",
    why: 'People travel to see you now',
    say: [
      "There's a couple outside, eating crisps on your wall.",
      "They've driven two hours to see this place. They'd read about it. And the best seat I could offer them was a bucket.",
      "She said it was a lovely bucket. That's the sort of people they are."
    ],
    opts: [
      {
        tone: 'kind',
        you: 'They ought to have a proper cup of tea.',
        them: [
          "They ought to have a saucer. I've had the teapots for thirty years, love, and nobody's ever given me a room to put them in."
        ]
      },
      {
        tone: 'funny',
        you: "It's our best bucket.",
        them: [
          'I told them that.',
          "I want a tea room, love. Four tables. I've got the teapots already. I've had them thirty years."
        ]
      },
      {
        tone: 'blunt',
        you: "We're a rescue. We're not a café.",
        them: [
          'So we are, love. And everybody who comes for the cake goes home with the leaflet.',
          "It's only four tables. You'll hardly know I'm in there."
        ]
      },
      {
        ask: 1,
        tone: 'nosy',
        you: 'What did they want to see?',
        them: ['If it was real. He had a bit of a cry by the hay. I left him to it.']
      }
    ],
    end: "Brenda has already chosen the curtains. You'll find her tea room with the upgrades, and there's a spot for it on the long field."
  });

  /* ---------- the looks ----------
     n: its name. see: what you see the morning it changes. then: who says what about it */
  D.LOOK = {
    1: { n: 'A shed and a sign' },
    2: {
      n: "Somebody's trying",
      see: [
        'You open the door, and you stop.',
        "The nettles have gone. So has the old bath. Somebody's filled in the gaps in the hedge and put lamps up, and the path's wide enough for a barrow."
      ],
      then: [
        ['keith', "Don't look at me. It was Brenda's idea. I only did the digging, and the carrying, and the bath."],
        ['brenda', "We've been here since six. It's coming on, love. People will start to think you mean it."]
      ]
    }
  };

  /* the clock's come off the shed, and you get your money back. 1: it was up already. 2: it was still on its way */
  D.CLOCKBACK = {
    1: m => [
      "I've had your clock down. It was four minutes fast on Monday, and by last night it was on a different day altogether.",
      `Your ${m}'s back in the tin. I'll have another go at it, once I've found out where the last three cogs go.`
    ],
    2: m => [
      'That clock you ordered. I got it up on the shed, had a look at it from the gate, and took it down again.',
      `It looked like a hat. I've sent it back, and your ${m}'s in the tin.`
    ]
  };

  /* somebody's stopped at the gate for a look, and this is what you hear. By the look the yard's got */
  D.ATGATE = {
    1: [
      'I thought it was empty.',
      'Is that a bath?',
      'Rabbits? In there?',
      'That hedge has given up.',
      "Somebody's bought a broom.",
      "Don't touch the gate.",
      "I'd want to sit down first.",
      'It says Lucky Lop.'
    ],
    2: [
      "They've got lamps now.",
      "It's coming on, isn't it?",
      "That's where the rabbits are.",
      "Look. That one's asleep.",
      "There's always somebody out there.",
      "I'd ask here first. They'd know.",
      "I've read about this place.",
      'I could stand here all day.'
    ]
  };
})(globalThis.LD);
