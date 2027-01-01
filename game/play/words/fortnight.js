/* The first fortnight of a new rescue: the visits that only happen then, the two people who read your sign, and the night everybody comes round.
   The rest of the visits are in words/story.js, and it's set out the same way. Which day each of them comes is in js/fortnight.js.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back.
   small: small print under an answer, for what it does. A line inside [0, '...'] is the storyteller. last: what they go on to say, whatever you said. end: one last line from the storyteller.
   {n} is the rabbit's name, {s} she or he, {h} her or him, {p} her or his */
(D => {
  /* there's something on the calendar for today already */
  const booked = g => !!g.plan && g.plan.day === g.day && g.plan.k === 'boot';
  /* she's meant to come on day 6, but if you miss somebody, everybody after them comes a day later */
  const friday = g => (g.day - 1) % 7 === 5;
  const first = [
    {
      id: 'bakes',
      fort: 1,
      who: 'brenda',
      title: 'Brenda has told people',
      why: g => (friday(g) ? "It's Friday, and she's got a look on her face" : "She's got a look on her face"),
      say: g => [
        friday(g)
          ? "It's Saturday tomorrow, love. Everybody comes past your gate on a Saturday, with money in their pocket and nothing to do."
          : "I've been counting who goes past your gate, love. Forty-one since breakfast, and not one of them's bought anything off you.",
        "So you're having a stall. I've told people. I've told quite a lot of people.",
        "You'll want something on it. Come round to mine, and we'll bake."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'd love to. I'm not very good at it.",
          them: ["Nobody's looking for good, love. They're looking for icing."]
        },
        {
          tone: 'funny',
          you: 'Do the rabbits get a say?',
          them: ["They've had one. They said carrot cake. I've told them it isn't for them."]
        },
        {
          tone: 'blunt',
          you: "I've got a lot to do here.",
          them: ["You have, and it'll all still be here after. Only you'll smell of cake."]
        }
      ],
      end: "When you get back, there's a work table in the yard for making things at. Nobody says who carried it in, and Brenda's got a splinter."
    },
    {
      id: 'page',
      fort: 1,
      who: 'brenda',
      title: 'Somewhere to send people',
      why: "She's been telling her sister about you",
      say: g => [
        g.gone.length
          ? `I've told my sister about ${g.gone[0].name}, and that family, and me crying on the milkman. She says she'll believe it when she sees it.`
          : "I've told my sister about you and all your rabbits. She says she'll believe it when she sees it.",
        "So where do I send her? Haven't you got a page?"
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Not yet. Will you help me make one?',
          them: ["Go on, then. You do the typing, and I'll hold the chair."]
        },
        {
          tone: 'funny',
          you: "I've got a shed.",
          them: ["You can't send somebody a shed, love. I've looked into it."]
        },
        { tone: 'blunt', you: "What's it got to do with your sister?", them: ["Nothing. That's never stopped her."] }
      ],
      end: "You've got a page on Thump now. All it needs is a photo."
    },
    {
      id: 'hand',
      fort: 1,
      who: 'brenda',
      title: 'Brenda has got two hands',
      why: "She's been here every day this week anyway",
      say: [
        "I've been round here nine times this week, love, and you've only asked me twice.",
        "I'm not complaining. I'm saying you could do with a hand, and I've got two."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Yes, please. I've no idea what I'm doing.",
          them: [
            'Nobody has, love. You just have to look busy.',
            [0, "She rolls her sleeves up. She's brought her own gloves."]
          ]
        },
        {
          tone: 'funny',
          you: 'Do I get a choice?',
          them: ['Of course you do. You can have me, or you can have me and a casserole.']
        },
        {
          tone: 'blunt',
          you: "I'm all right on my own.",
          them: [
            'I know you are.',
            [0, "She stands there until you've run out of things to say. Then she puts her gloves on."],
            "There. Now you're all right, and I'm here."
          ]
        }
      ],
      end: "There's a hook by the kettle that wasn't there yesterday. It's got her mug on it."
    },
    {
      id: 'own',
      fort: 1,
      who: 'brenda',
      title: 'A Saturday of your own',
      why: "She's got it on her calendar",
      say: g => [
        g.day === 14
          ? "It's two weeks today, love. I've got it on the calendar, in between the bins and the dentist's."
          : "It's Saturday, love, and you've not had one to yourself since you opened. I've been counting.",
        booked(g)
          ? "And you've booked us a place at the car boot sale, without anybody telling you to. I'm ever so proud."
          : "So it's yours, and nobody's telling you what to do with it. What are we doing with it?"
      ],
      opts: [
        {
          you: "Let's have a really good stall.",
          small: 'More people stop at your gate today',
          when: g => !booked(g),
          them: ["Right. I'll start at the top of the road and work down. They'll hear me coming."],
          fx: { sat: 'stall' }
        },
        {
          you: "Let's do the car boot sale.",
          small: '£18 for a pitch. Leave by 11:00',
          when: g => !booked(g) && !g.plan && g.cash >= 18 && g.min <= 630,
          them: ["I'll get us a place by the way out. People always pay more on their way out. It's the relief."],
          fx: { sat: 'fair' }
        },
        {
          you: "I'd like a day with the rabbits.",
          small: 'Nobody rings, and sitting with them does more',
          when: g => !booked(g),
          them: ["Good. That's what it's all for. I'll tell everybody you're out."],
          fx: { sat: 'home' }
        },
        {
          tone: 'kind',
          you: "I couldn't do it without you.",
          when: booked,
          them: ["You could, love. You'd just come home with a horse."],
          fx: { sat: 'fair' }
        },
        {
          tone: 'funny',
          you: "I haven't had my breakfast.",
          when: booked,
          them: ["I've got you a sandwich. It's in my bag, in foil. Don't ask what's in it. Nobody's sure."],
          fx: { sat: 'fair' }
        }
      ],
      end: ''
    }
  ];
  D.BEATS.push(...first);

  /* what she says once she's staying, and what you'd like her to do */
  D.HANDASK = 'Right, then. What do you want me on?';
  D.HANDSAY = {
    pm: "Evenings. Good. I'll bring my big torch, love. You look twice as busy with a torch.",
    am: "Mornings. I'm up at six anyway, listening to him breathe.",
    sit: "Sitting with rabbits? You're giving me that one? I'm not going to tell you that's not work.",
    desk: "The phone. Lovely. I'll put my phone voice on. My own mother didn't know who I was."
  };

  /* the first thing anybody ever says on your page. It's under your first photo, and it depends if you picked the right words to go with it */
  D.SISTER = {
    yes: "It's Brenda's sister. I'm on her phone. All right, I believe it.",
    no: "It's Brenda's sister. I'm on her phone. I still don't believe it."
  };

  /* day 2: two people going past stop to read your sign. You don't know them yet. a and b are who's talking */
  D.READERS = [
    ['a', "'The Lucky Lop'."],
    ['b', 'Is it a pub?'],
    ['a', "It's got a paw print on it."],
    ['b', "Pub for dogs, then. That's a lovely bit of muck they've got."],
    ['a', "You can't say that about people's muck."]
  ];

  /* the sign on the land next door. board: what's painted on it, a line at a time. say: what Mr Oddy says about that bit of land.
     when: what it's waiting for. room: what could go there */
  D.LANDSIGN = {
    board: ['Maybe one', 'day you', 'could buy', 'this?'],
    meadow: {
      say: "Nobody's cut it for nine years. I keep meaning to.",
      when: "He'll see about the gate when you've found three of them a home, and the vet's been round.",
      room: "There'd be room for a play run on it, and a greenhouse."
    },
    field: {
      say: "It's mostly nettles. They're good nettles.",
      when: "He hasn't made his mind up about selling it. Ask him again in chapter 3.",
      room: "There'd be room for a workshop, a tea room, and a cottage for new arrivals."
    },
    orchard: {
      say: "It's the only gate I've ever painted, and I painted it shut.",
      when: "He'll have it open once you've got to level 9.",
      room: "There'd be room for a bandstand, and a lot of apple trees."
    }
  };

  /* the first Saturday from day 14, when you go to lock up. come: what each of them brings, in the order you met them. queue: the people who come to the stall.
     {fam} is the first family you found, and {n} is who they took home. wet: it's been raining. quiet: Keith isn't here to nearly make a speech */
  D.LANTERN = {
    first: "You've got the key in your hand when you hear the gate.",
    wet: "It's stopped raining. You've got the key in your hand when you hear the gate.",
    come: {
      brenda: "It's Brenda, with a lantern, a casserole, and another casserole.",
      keith: "Keith's got his in a wheelbarrow, so he'd have both hands free for the gate.",
      maureen:
        "Maureen's shut the café. She's brought the cakes that didn't sell, and you can't think why they didn't.",
      pemberton: 'Mr Pemberton has brought a folding chair, and a cat that is not his.',
      dave: "Dave made his lantern himself. It's got hinges. It's very well made.",
      sam: "Sam's at the end run, telling the rabbits who everybody is.",
      farmer: "Mr Oddy's brought the lamp off the tractor. He nods at it, so you know what it is.",
      vet: "Rebecca says she can only stop for ten minutes. She's said that three times now, and she's sat down.",
      femi: "Femi's come with four dogs. They've all been told, and they're all being very good.",
      tess: "Tess has brought sausage rolls, and she's already had one. She tells you that herself.",
      ash: "Ash has labelled the lanterns. Yours says 'yours'."
    },
    queue:
      "Then it's half the queue from your stall. None of them knew the others were coming, and they've all brought crisps.",
    photo:
      "There's a card from {fam}. {n}'s asleep in the middle of their kitchen floor, and nobody can get to the fridge.",
    speech: 'Nobody makes a speech. Keith nearly does, and somebody hands him a plate.',
    quiet: "Nobody makes a speech. They've all got their mouths full.",
    last: 'Then you look round, and every light in the yard is on.'
  };

  /* a rescue from before all this: what Brenda's left on the desk. She leaves out anything that isn't there yet */
  D.WHATSNEW = {
    hello: "I've been in and had a tidy round, love, so don't be alarmed.",
    patch:
      "Keith's left you a tin of seeds. There's a vegetable patch marked out in the yard. He did it with four sticks and some string, and it took him all morning.",
    bunbay:
      "The things people give us go on BunBay now. You pick the photo and the price. If you had something waiting to be sold, it's on there.",
    sign: "Mr Oddy's knocked a sign in. He won't say what for. It says what for on the sign.",
    lamps: "And keep Saturday evening free. I'm not saying why."
  };
})((globalThis.LD = globalThis.LD || {}));
