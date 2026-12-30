/* Families who would like a rabbit: what they write on the form, what they ask, and what they say if it goes wrong.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  D.FAMILIES = [
    ['The Okafors', 'c', 'black', 'yellow', "We've been reading all about rabbits. All of it."],
    ['Mr Lund', 'a', 'blonde', 'blue', "I've cleared the whole garage."],
    ['The Patels', 'b', 'black', 'red', 'The children made a chart. It has stickers.'],
    [
      'Jo and Alex',
      'd',
      'pink',
      'green',
      "Our rabbit sits and watches the door all day. Nobody's coming, so we've come to you."
    ],
    ['The Whitakers', 'a', 'ginger', 'purple', "We've waited until the run was ready."],
    ['Mrs Chen', 'b', 'grey', 'cream', "I'm retired. I've got all day, and a good chair."],
    ['The Adeyemis', 'c', 'black', 'blue', "We'd like somebody who needs us."],
    [
      'Mr Bell',
      'a',
      'grey',
      'red',
      "There used to be two rabbits at mine. It's gone very quiet, and neither of us likes it."
    ],
    ['The Novaks', 'd', 'brown', 'green', 'We asked our vet, and she sent us to you.'],
    ['Fern', 'a', 'blue', 'yellow', 'I work from home. Mostly for a rabbit.']
  ];
  /* how many families write in by themselves. Anybody added to the list after these comes from a scene, in visitors.js */
  D.FAMS = D.FAMILIES.length;

  /* ---------- family forms: five rows. g = fine, b = not right yet. f = what they come back with, once asked ---------- */
  D.FORM = {
    friend: {
      q: 'Rabbit friend?',
      rule: "A rabbit needs another rabbit for company. People, cats and guinea pigs are lovely, but they don't count.",
      rule2: "Two rabbits who are bonded stay together, always. They're all the company they need.",
      g: ['Yes, {f}, a rabbit', 'Yes, one rabbit, {f}', '{f}. Rabbit. Very lonely'],
      b: [
        {
          t: 'A guinea pig, {f}',
          w: "A guinea pig isn't company for a rabbit. Rabbits need a rabbit.",
          f: 'A neutered rabbit, from a rescue',
          d: 2
        },
        {
          t: "No, but I'm home all day",
          w: 'People are lovely, but rabbits need a rabbit friend.',
          f: 'A neutered rabbit, from a rescue',
          d: 3
        },
        {
          t: "We've got a cat",
          w: "A cat isn't company for a rabbit. Rabbits need a rabbit.",
          f: 'A neutered rabbit, and the cat',
          d: 3
        }
      ],
      pg: ['No, so two would be perfect', "Not now. We've got room for a pair", 'No. We want a pair together'],
      pb: [
        {
          t: 'No. Could we split them up?',
          w: 'A bonded pair stays together, always.',
          f: "No, and we'll take them both",
          d: 1
        }
      ]
    },
    neut: {
      q: 'Friend neutered?',
      rule: 'Both rabbits need to be neutered before they live together. Boys can still be fertile for up to six weeks after.',
      rule2:
        "Everybody in the pen needs to be neutered. Ours already are, so all you need to know is whether there's another rabbit.",
      g: ['Yes, last spring', 'Yes, two years ago', 'Boy, done three months ago', 'Girl, spayed in the summer'],
      b: [
        {
          t: 'Not yet',
          w: 'Both rabbits must be neutered before they live together.',
          f: "Yes, and the vet says it's safe",
          d: 3
        },
        {
          t: 'Boy, done last week',
          w: "Boys can stay fertile for up to six weeks. It's too soon.",
          f: "They'll stay apart until the vet says",
          d: 3
        },
        {
          t: "No, but he's very polite",
          w: "Polite isn't neutered. They'll argue, or worse, not argue.",
          f: "Yes, and the vet says it's safe",
          d: 3
        }
      ],
      pg: ['No other rabbits'],
      pb: []
    },
    jabs: {
      q: 'Yearly boosters?',
      rule: 'Boosters every year, all their lives, whether they live indoors or out.',
      g: ['Yes, every year', "Yes, it's on the calendar", 'Yes, our vet sends a card'],
      b: [
        { t: 'No, they live indoors', w: 'Indoor rabbits need boosters every year too.', f: 'Yes, every year', d: 1 },
        {
          t: 'They had them as a baby',
          w: 'Boosters are needed every year, not just once.',
          f: 'Yes, every year from now on',
          d: 1
        },
        { t: 'If they look poorly', w: "By then it's too late. Boosters are every year.", f: 'Yes, every year', d: 1 }
      ]
    },
    fox: {
      q: 'Safe from foxes?',
      rule: "Strong welded mesh, a roof, and a proper lock. Chicken wire's too thin, and a fox can nudge a hook open. Living indoors is fine too.",
      g: [
        'Mesh roof and two locks',
        'Welded mesh, roof, floor, lock',
        'They live indoors',
        'Aviary, roof, bolt and padlock'
      ],
      b: [
        {
          t: 'Chicken wire all round',
          w: 'Chicken wire is too thin. It needs strong welded mesh.',
          f: 'Strong welded mesh, all round',
          d: 2
        },
        { t: 'Fence, no roof', w: 'Foxes climb. It needs a roof as well.', f: 'Mesh roof, and a lock', d: 2 },
        {
          t: 'Roof, and a little hook',
          w: 'A fox can nudge a hook open. It needs a proper lock.',
          f: 'Roof, and two bolts',
          d: 1
        },
        {
          t: 'Never seen a fox here',
          w: 'The fox has seen you. It needs a roof and a lock.',
          f: 'Mesh roof, and a lock',
          d: 2
        }
      ]
    },
    space: {
      q: 'Living space?',
      rule: 'At least 3m x 2m for two rabbits, all day and night, and never in a conservatory or a greenhouse.',
      g: [
        '3m x 2m, all day and night',
        '4m x 2m run, joined to a shed',
        'A whole spare room, 3m x 3m',
        '3m x 3m, with two hideouts'
      ],
      b: [
        {
          t: '2m x 1m',
          w: 'Too small. Two rabbits need at least 3m x 2m, all the time.',
          f: '3m x 2m, just finished',
          d: 2
        },
        {
          t: 'A large hutch',
          w: 'A hutch is a bedroom. They need 3m x 2m to live in.',
          f: 'The hutch, joined to a 3m x 2m run',
          d: 2
        },
        {
          t: 'A hutch, and the run on Sundays',
          w: 'They need the space all the time, not once a week.',
          f: 'The run is open all day now',
          d: 1
        },
        {
          t: '4m x 3m conservatory',
          w: 'Big enough, but far too hot. Never a conservatory.',
          f: 'The dining room, 4m x 3m',
          d: 2
        },
        {
          t: '3m x 2m greenhouse',
          w: 'Big enough, but far too hot. Never a greenhouse.',
          f: 'A 3m x 2m run in the shade',
          d: 2
        }
      ]
    }
  };

  /* what the home is like, and which rabbits it suits */
  D.HOMES = [
    ['Quiet house. {f} is old and calm.', ['quiet', 'calm']],
    ['Very big garden run. {f} likes to race.', ['garden']],
    ['Front room. {f} watches television.', ['indoor', 'calm']],
    ['Home office. Quiet, except for typing.', ['quiet', 'indoor']],
    ['Long run, with a dig box. {f} is busy.', ['garden', 'indoor']],
    ['Bungalow, no stairs, no noise.', ['quiet', 'calm']],
    ['Two children, lots of floor, lots of toys.', ['garden', 'indoor']],
    ['{f} lets everybody else be in charge.', ['calm', 'garden']]
  ];
  D.BRING = {
    space: "They brought {n} back. There wasn't enough room.",
    fox: 'They brought {n} back. A fox had been at the door.',
    jabs: "They brought {n} back. {f} wasn't vaccinated.",
    neut: "They brought {n} back. {f} wasn't safe to live with yet.",
    friend: 'They brought {n} back. {S} had nobody to groom.',
    fit: 'They brought {n} back. {S} needed {fit}.'
  };

  /* the same, for a pair */
  D.BRING2 = {
    jabs: 'They brought {n} back. They had missed their boosters.',
    friend: 'They brought {n} back. The pair had been kept apart.',
    fit: 'They brought {n} back. The pair needed {fit}.',
    shaky: "They brought {n} back. They hadn't been friends long, and a new house was too much for them."
  };

  /* ---------- asking for money well: whose story you tell, what you say, what you ask for. 2 = best, 1 = fine, 0 = puts people off ---------- */
  D.ASK = {
    who: {
      all: ['All our rabbits', 1, 'True, but hard to picture.'],
      you: ['How tired you are', 0, "You're allowed to be tired. It doesn't raise money."],
      sad: ['The saddest thing you saw', 0, "It's hard to look at, so people look away."]
    },
    say: [
      ['What it costs, and why', 2, "People like to know exactly what they're buying."],
      ['What will be different afterwards', 2, 'They could picture it. People give to pictures.'],
      ['How near you are already', 2, 'Everybody likes to help somebody over the line.'],
      ['We need money', 1, 'Honest. A little short on detail.'],
      ['Every little helps', 1, "True. You didn't say what with."],
      ['Thank you in advance', 1, "Very polite. People weren't sure what for."],
      ['Please, please help', 0, "It sounds like an emergency. It's not one yet."],
      ["Other rescues don't care", 0, "Nobody gives because of that. And it's not true."],
      ['Everything that went wrong this year', 0, 'It was a long list. Most people stopped at March.'],
      ["Give now, or we'll close", 0, "It's not true, and people remember that."]
    ],
    ask: [
      ['£5, or share this', 2, 'Small, clear, and everybody can do one of them.'],
      ['The price of a cup of tea', 2, 'People looked at their tea, and gave.'],
      ['£5, by Friday', 2, 'A small amount, and a date. That works.'],
      ['As much as you can', 1, "People aren't sure what you mean, so some do nothing."],
      ['Anything at all', 1, 'Kind. A number would have helped.'],
      ['A little every month', 1, "Some will. It's a lot to ask a stranger."],
      ['£50 each', 0, 'Most people closed the page.'],
      ['Whatever you owe rabbits', 0, "People don't like being told off."],
      ['Their old car', 0, 'Two people offered. Neither car works.'],
      ['Everything, by tonight', 0, 'Nobody gives well in a panic.']
    ]
  };

  /* who fits what you are raising money for, and what people made of it */
  D.ASKFIT = {
    fitout: ['shy thinker cuddly ill new', '{n} needs a quiet start. People understood at once.'],
    run: ['zoomy digger messy clumsy bossy crate', '{n} needs room to run. Everybody could see it.'],
    comfort: ['digger shy thinker clumsy', 'People could picture {n} in a tunnel.'],
    greensbed: ['greedy thin bossy', '{n}, and a bed full of greens. It sold itself.'],
    haystore: ['greedy messy chatty', 'Nobody has opinions on hay like {n}.'],
    insulation: ['old thin shy cuddly', 'People thought of {n} on a cold night.'],
    shop: ['chatty bossy clumsy greedy', 'People would buy anything from {n}.'],
    hut: ['cuddly shy chatty fear', '{n} needs people, and people need a kettle.'],
    quietroom: ['shy ill thinker old', '{n} needs peace and quiet. People whispered while they gave.'],
    van: ['ill crate new big', 'People thought of {n} on the bus.'],
    solar: ['old thin cuddly greedy', 'A warm light for {n}. People liked that.'],
    garden: ['digger greedy thinker', 'People could see {n} helping with the garden.'],
    care: ['ill old', 'People had followed {n} getting better. They wanted more of that.'],
    barn: ['pair bond cuddly', 'People saw {n} with a friend, and that was that.'],
    class: ['chatty bossy thinker', '{n} has a lot to teach. People could tell.'],
    morning: ['unfixed big pair', "It's for {n}, and others like {h}."],
    place: ['big crate new old', '{n} needed somebody to ring. So will the next one.'],
    vet: ['bill', "It's {p} bill. People wanted to see {p} face."]
  };
  D.ASKWHO = {
    fit: "{t} is exactly who it's for.",
    known: 'You know {n} well, and it showed.',
    half: "The right rabbit. You don't know {h} well enough to say much yet.",
    off: 'A lovely story. People wondered what it had to do with {w}.',
    none: "You've only just met {n}, and it showed.",
    told: "People have heard about {n}. They'd have liked somebody new.",
    ivy: 'Everybody loves Ivy. They did wonder what it had to do with {w}.',
    ivyfit: 'It is for her. She looked very pleased with the photo.'
  };

  /* ---------- families: a new row from chapter 2, and one for special rabbits ---------- */
  D.FORM.why = {
    q: 'Why a rabbit?',
    rule: "Everybody at home needs to want a rabbit, with an adult in charge. They live for 8 to 12 years, and they're never a surprise.",
    ch: 2,
    g: ['{f} is lonely', "We've got the time, and the room", 'We grew up with rabbits', "We've wanted this for years"],
    b: [
      {
        t: 'A birthday surprise',
        w: 'A rabbit is never a surprise. Everybody at home has to want one.',
        f: "We've all talked about it now",
        d: 2
      },
      {
        t: 'The children want one',
        w: 'Children lose interest. An adult has to be the one who wants it.',
        f: 'I want one. The children can help',
        d: 1
      },
      {
        t: 'They look easy',
        w: "They're not easy, and they live for 8 to 12 years.",
        f: "We've read the care guide. All of it",
        d: 2
      }
    ],
    pg: ["We've got the time, and the room", 'We grew up with rabbits', "We've wanted this for years"],
    pb: [
      {
        t: 'A birthday surprise',
        w: 'A rabbit is never a surprise. Everybody at home has to want one.',
        f: "We've all talked about it now",
        d: 2
      },
      {
        t: 'They look easy',
        w: "They aren't easy, and they live for 8 to 12 years.",
        f: "We've read the care guide. All of it",
        d: 2
      }
    ]
  };
  D.BRING.why = 'They brought {n} back. Nobody at home had really wanted a rabbit.';
  D.FAMILIES.push(
    ['The Kowalskis', 'a', 'blonde', 'red', "We've built it already. Come and see. Please."],
    ['Gwen and Mo', 'c', 'black', 'green', "We've argued about names. We're ready."],
    ['Mr Abara', 'c', 'grey', 'navy', 'My daughter says I talk to the toaster. A rabbit would be better.'],
    ['The Singhs', 'b', 'black', 'purple', "We've got an old rabbit who needs company, and who'll tell you different."],
    ['Beth', 'a', 'pink', 'cream', "I've read your care guide twice. I made notes."],
    ['The Amins', 'd', 'ginger', 'blue', "We've measured the run three times. We like measuring."],
    ['Mr Costa', 'b', 'brown', 'yellow', "I drive a bus. I'm home by two, and I like quiet."],
    ['Ada and Win', 'a', 'grey', 'purple', "We're eighty-one. My niece has promised to help, in writing."],
    ['The Bakers', 'd', 'blonde', 'green', "We're not bakers. Everybody asks."],
    ['Yusuf', 'c', 'black', 'red', "My rabbit sits by the mirror. It's time."],
    ['The Doyles', 'a', 'brown', 'cream', 'Four of us, and one chart on the fridge.'],
    ['Miss Lark', 'd', 'grey', 'blue', 'I teach the piano. My rabbit has a good ear. Two, in fact.'],
    ['Tom and Ade', 'c', 'black', 'cream', 'We turned the dining room into a rabbit room. We eat in the hall.'],
    ['The Finches', 'a', 'ginger', 'navy', "We said we'd wait for the right one. So we have."],
    ['Dr Marlow', 'b', 'black', 'suit', "I fix people. I'd like somebody who doesn't talk about their knees."],
    ['The Browns', 'd', 'brown', 'yellow', 'Granny is in charge of greens. She takes it seriously.']
  );
  D.HOMES.push(
    ['Top-floor flat, one whole room for rabbits.', ['indoor', 'quiet']],
    ['Farmhouse kitchen, and a big run outside.', ['garden', 'calm']],
    ['{f} likes digging, running and being first.', ['garden']],
    ['{f} sleeps until noon, and so do we.', ['calm', 'quiet']]
  );

  /* an appeal for a month of hay. People pay the farmer, so it comes as bales, a few every week */
  if (D.ASKFIT) D.ASKFIT.hay = ['greedy big thin', '{n} and a mountain of hay. People understood.'];
  if (D.ASKFIT)
    Object.assign(D.ASKFIT, {
      play: ['zoomy digger shy pair', '{n} has a lot of running to catch up on.'],
      workshop: ['thinker messy digger', '{n} needs something to do. Everybody saw the photo.'],
      cottage: ['new shy fear', '{n} knows what a first night is like.'],
      glass: ['greedy thin', '{n} and greens. People understood at once.'],
      tea: ['chatty cuddly', '{n} would make a good host.']
    });

  /* ---------- the walk ---------- */
  D.WALKSAY = {
    hello: "Leaves, flowers, the lot. If you're not sure, leave it where it is.",
    got: [
      "That's a good one.",
      "They'll argue over that.",
      'Flower and all. Lovely.',
      'Your knees are better than mine.',
      'Leave a few for the bees.',
      'Look at the size of that.',
      'Mind the snail.',
      'I used to make chains of these. Those were daisies.'
    ],
    buttercup: "That's a buttercup. Poisonous to them. It can stay there and look pretty.",
    foxglove: 'Foxglove. Very handsome, and very poisonous. Leave it be.',
    ivy: "That's ivy. The other sort. This one is poisonous to them.",
    sprayed: "There's a notice. It's been sprayed. Never from there.",
    on: ['Round the corner is always better.', "It's always better by the gate."],
    full: "That's a full basket. Somebody's going to be very pleased with you.",
    none: 'Well. It was a nice walk.'
  };
})(globalThis.LD);
