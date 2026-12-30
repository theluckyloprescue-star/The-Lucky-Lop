/* Being well and being poorly: what you look for each morning, illnesses, and the vet.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- small signs that something is wrong. Rabbits hide illness, so noticing is the skill ---------- */
  D.SIGNS = {
    nails: {
      see: 'clicks when they walk',
      row: 'Feet and nails',
      find: 'nails too long',
      fix: [
        ['Trim the tips', 0, 1],
        ['Cut them right back', 0, 0]
      ],
      say: "Only the tips. There's a blood vessel inside each nail.",
      bad: 'That would hurt. Only ever trim the very tips.',
      price: 0
    },
    foot: {
      see: 'keeps lifting one foot',
      row: 'Feet and nails',
      find: 'red, tender',
      fix: [
        ['Book the vet', 70, 1],
        ['Add soft floor only', 0, 0]
      ],
      say: 'The vet has treated it. Soft flooring helps it heal.',
      bad: 'Soft floor helps, but sore feet need a vet first.',
      price: 70
    },
    ears: {
      see: 'keeps shaking their head',
      row: 'Ears',
      find: 'crusty, itchy',
      fix: [
        ['Book the vet', 55, 1],
        ['Clean them yourself', 0, 0]
      ],
      say: 'Ear mites. The vet has the right treatment.',
      bad: 'Different ear problems need different treatment. Ask the vet.',
      price: 55
    },
    mat: {
      see: 'has a lumpy patch of coat',
      row: 'Coat',
      find: 'a tight knot',
      fix: [
        ['Call the groomer', 35, 1],
        ['Use scissors', 0, 0]
      ],
      say: 'The groomer clipped it out safely.',
      bad: 'Never scissors. Rabbit skin is thin and tears easily.',
      price: 35
    },
    gut: {
      see: 'is hunched, and has left the hay',
      row: 'Eating',
      find: "hasn't touched hay",
      fix: [
        ['Go to the vet now', 95, 1],
        ['Wait and see', 0, 0]
      ],
      say: 'You caught it early. Back home, and eating.',
      bad: 'Never wait. A rabbit who stops eating needs a vet now.',
      price: 95,
      now: 1
    },
    flies: {
      see: 'has a mucky bottom',
      row: 'Bottom',
      find: 'tiny fly eggs',
      fix: [
        ['Go to the vet now', 110, 1],
        ['Wash it later', 0, 0]
      ],
      say: "You found it in time. Check every day while it's warm.",
      bad: 'Fly eggs are an emergency. Go now.',
      price: 110,
      now: 1,
      summer: 1
    }
  };
  D.NINE = ['Eating', 'Droppings', 'Eyes and nose', 'Ears', 'Coat', 'Bottom', 'Feet and nails', 'Weight', 'Behaviour'];

  /* ---------- the nine-point check. Some normal things sound odd: that is the point ---------- */
  D.LOOKOK = {
    Eating: [
      'has been at the hay all morning',
      'ate the greens, then looked for yours',
      'chewing, and chewing, and chewing'
    ],
    Droppings: ['plenty, round and dry', 'ate a few soft ones, which is normal', 'lots of them. Well done'],
    'Eyes and nose': ['bright and clear', 'nose going like a sewing machine', 'clear, and judging you'],
    Ears: ['clean inside', 'clean, and listening', 'clean. One of them moved'],
    Coat: ['smooth and dry', 'shedding a bit, no knots', 'soft, no lumps'],
    Bottom: ['clean and dry', 'clean. You both hated that', 'clean and fluffy'],
    'Feet and nails': ['furry soles, short nails', 'neat nails, no red patches', 'good feet. Busy feet'],
    Weight: ['the same as last week', 'just right', 'steady, whatever {s} says'],
    Behaviour: ['nosy, then bored of you', 'thumped once at a pigeon', 'did a lap, then flopped over']
  };

  /* see = what you cannotice from outside. row = where it is hiding. why = the cause, so it is never bad luck out of nowhere */
  D.SIGNS = {
    nails: {
      see: '{n} clicks when {s} walks.',
      row: 'Feet and nails',
      find: 'long nails, starting to curl',
      a: [
        ['Trim the tips', 1, 0],
        ['Cut them right back', 0],
        ['Leave them', 0]
      ],
      ok: "Tips only. There's a blood vessel inside each nail.",
      bad: 'Only the tips. Too short hurts, and too long hurts too.',
      why: 'Nobody had trimmed them before you.'
    },
    ears: {
      see: '{n} keeps shaking {p} head.',
      row: 'Ears',
      find: 'crusty and itchy',
      a: [
        ['Book the vet', 1, 55],
        ['Clean them out', 0],
        ['Try olive oil', 0]
      ],
      ok: 'The vet has treated the ear mites.',
      bad: 'Different ear problems need different treatment. Ask the vet.',
      why: 'Caught before {s} came to you.'
    },
    mat: {
      see: '{n} has a lump in {p} coat.',
      row: 'Coat',
      find: 'a tight knot near the tail',
      a: [
        ['Use scissors', 0],
        ['Call the groomer', 1, 35],
        ['Pull it out', 0]
      ],
      ok: 'The groomer clipped it out safely.',
      bad: 'Never scissors. Rabbit skin is thin and tears easily.',
      why: "It's moulting season."
    },
    foot: {
      see: '{n} keeps lifting one foot.',
      row: 'Feet and nails',
      find: 'a bald, red patch on one heel',
      a: [
        ['Book the vet', 1, 70],
        ['Put a sock on it', 0],
        ['Wait a week', 0]
      ],
      ok: "Treated, and there's soft flooring down now.",
      bad: 'Sore feet need a vet. Soft flooring helps as well.',
      why: 'The litter was left too long.'
    },
    gut: {
      see: '{n} is hunched up, away from the hay.',
      row: 'Eating',
      find: "hasn't touched any hay",
      a: [
        ['Wait until morning', 0],
        ['Go to the vet now', 1, 95],
        ['Offer a carrot', 0]
      ],
      ok: 'You caught it early. {S} is eating again.',
      bad: 'Never wait. A rabbit who stops eating needs a vet now.',
      why: '{S} went without enough hay.',
      now: 1
    },
    drops: {
      see: "There's hardly anything in {n}'s litter tray.",
      row: 'Droppings',
      find: 'four, and very small',
      a: [
        ['Go to the vet now', 1, 95],
        ['Give {h} more pellets', 0],
        ['Wait until morning', 0]
      ],
      ok: 'You noticed in time. {S} is on the mend.',
      bad: 'Few or no droppings needs a vet straight away.',
      why: "New places can upset a rabbit's tummy.",
      whys: {
        heat: "It's been too hot in there, and {s} went off {p} hay.",
        fur: '{S} swallowed a lot of fur, moulting. A good brush helps.'
      },
      now: 1
    },
    flies: {
      see: 'Flies are bothering {n}.',
      row: 'Bottom',
      find: 'tiny pale eggs in the fur',
      a: [
        ['Wash it later', 0],
        ['Go to the vet now', 1, 110],
        ['Shoo the flies', 0]
      ],
      ok: 'You found them in time.',
      bad: 'Fly eggs are an emergency. Go now.',
      why: 'Warm weather and a dirty tray.',
      now: 1
    },
    chest: {
      see: '{n} is breathing with {p} mouth open.',
      row: 'Eyes and nose',
      find: 'wet nose, noisy breathing',
      a: [
        ['Go to the vet now', 1, 90],
        ['Open a window', 0],
        ['Keep an eye on it', 0]
      ],
      ok: 'Medicine, rest, and a much quieter nose.',
      bad: 'Trouble breathing is an emergency. Go now.',
      why: 'It was damp, and the bedding was old.',
      whys: {
        wet: "{S}'d been sitting in the rain. There's no cover on that run.",
        damp: "It's been wet out, and the damp got in. The roof could do with some insulation."
      },
      now: 1
    },
    eye: {
      see: '{n} keeps one eye half shut.',
      row: 'Eyes and nose',
      find: 'one eye wet and sore',
      a: [
        ['Wipe it with cold tea', 0],
        ['Book the vet', 1, 55],
        ['Give it a few days', 0]
      ],
      ok: 'Drops, morning and evening.',
      bad: 'It could be hay dust, a scratch or a bad tooth. Only a vet can tell which.',
      why: 'Hay dust gets everywhere.'
    },
    bite: {
      see: '{n} has a wet patch on {p} back.',
      row: 'Coat',
      find: 'two small holes, under the fur',
      a: [
        ['Wash it and leave it', 0],
        ['Put a plaster on it', 0],
        ['Book the vet', 1, 60]
      ],
      ok: 'Cleaned and stitched.',
      bad: "Bites go bad under the fur, where you can't see it happening. A vet needs to look.",
      why: 'Even best friends fall out, now and then.'
    },
    teeth: {
      see: '{n} keeps dropping {p} hay.',
      row: 'Eating',
      find: 'only chewing on one side',
      a: [
        ['Book the vet', 1, 140],
        ['Only give {h} soft things', 0],
        ['Give {h} something harder', 0]
      ],
      ok: 'Smoothed off, and on soft food for a week.',
      bad: "It hurts to chew. Whatever {s} eats, {p} teeth still need the vet.",
      why: "Rabbits' teeth never stop growing."
    },
    tilt: {
      see: '{n} is a bit wobbly on {p} back legs.',
      row: 'Behaviour',
      find: "wobbly, and missed an easy hop",
      a: [
        ['See how {s} is tomorrow', 0],
        ['Put {h} back to bed', 0],
        ['Go to the vet now', 1, 130]
      ],
      ok: 'Medicine every day, and something soft on the floor.',
      bad: 'Wobbly today can be a head tilt by the morning. Go now.',
      why: "It's nothing you did. A lot of rabbits carry something for years, and it never shows.",
      now: 1
    }
  };

  /* ---------- getting better: a vet first, then one small job a day, until it is done ---------- */
  D.ILL = {
    thin: {
      n: 'Too thin',
      seen: 'is much too thin',
      job: 'Weigh',
      days: 5,
      vet: 35,
      eat: 1.5,
      d: 'Extra hay, and a weigh-in every day.',
      ok: '{n} is the right weight at last. {S} has a second chin.'
    },
    hocks: {
      n: 'Sore feet',
      seen: 'has sore feet',
      job: 'Check the feet of',
      days: 6,
      vet: 70,
      d: 'Soft flooring, and a look at {p} feet every day.',
      ok: '{n} has soft, furry feet again. {S} is using them a lot.'
    },
    coat: {
      n: 'Shaved coat',
      seen: 'has a coat full of knots',
      job: 'Brush',
      days: 6,
      vet: 45,
      d: 'The groomer shaves the knots off. Then brush it every day.',
      ok: "{P} coat has grown back. It's softer than your jumper."
    },
    eye: {
      n: 'Weepy eye',
      seen: 'has a weepy eye',
      job: 'Bathe the eye of',
      days: 4,
      vet: 55,
      twice: 1,
      d: 'Drops, morning and evening.',
      ok: "{n} can see properly now. {S} isn't sure about your hat."
    },
    fear: {
      n: 'Frightened of people',
      seen: 'is frightened of people',
      job: 'Read to',
      days: 5,
      vet: 0,
      d: 'Sit nearby and read out loud. Anything will do.',
      ok: '{n} came over while you were reading. {S} wants to know how it ends.'
    },
    teeth: {
      n: 'Bad teeth',
      seen: 'has teeth that will always need care',
      job: 'Soft food for',
      days: 7,
      vet: 140,
      ever: 1,
      d: 'Soft food and medicine. Check-ups for life.',
      ok: '{n} is eating hay again. {P} teeth will always need a check-up.'
    },
    tilt: {
      n: 'Head tilt',
      seen: 'holds {p} head on one side',
      job: 'Medicine for',
      days: 9,
      vet: 130,
      twice: 1,
      ever: 1,
      d: 'Medicine, a soft floor and a lot of patience.',
      ok: '{n} is steady on {p} feet. The world is still a bit to the left.'
    }
  };

  /* ---------- the vet's practice ---------- */
  D.VETS = {
    near: {
      n: 'The surgery round the corner',
      d: 'Close by, and a bit cheaper. They see a few rabbits.',
      a: ['Trips take 1 hour 20', 'Prices as they are now', 'Recoveries take the normal time']
    },
    town: {
      n: 'The rabbit clinic in town',
      d: 'Further, and dearer. They see rabbits all day.',
      a: ['Trips take 2 hours 40', 'Prices are 10% higher', 'Rabbits recover a third faster']
    }
  };
  D.VETLV = [
    "You've only just met.",
    'She knows your name.',
    '5% off everything.',
    '10% off everything.',
    'A nurse checks everybody on Mondays.',
    "20% off. She's got your number, and answers it."
  ];

  /* how a rabbit is getting on after the vet has seen them */
  const mend = {
    thin: '{n} is putting weight on, one mouthful at a time.',
    hocks: '{n} is resting {p} feet on something soft.',
    coat: '{n} has a very short haircut, and knows it.',
    eye: '{n} is having eye drops. Nobody enjoys it.',
    fear: '{n} is listening from the back of the pen.',
    teeth: '{n} is on soft food. {S} has asked for more.',
    tilt: '{n} wobbled a bit less today.'
  };
  for (const k in mend) D.ILL[k].mend = mend[k];

  /* ---------- a neutering morning: getting it organised. ok = which is right ---------- */
  D.MORN = [
    [
      'There are carriers everywhere, and they all look the same.',
      ['Put a name on every one', 'Try to remember', 'Line them up by size'],
      0,
      'Every carrier has a name on. Two of them are spelled right.'
    ],
    [
      "Two bonded rabbits are in separate boxes. They're both upset.",
      ['Turn the radio up', 'Put them side by side, so they can see each other', 'Cover them up'],
      1,
      'They touched noses through the bars, and went quiet.'
    ],
    [
      'The first one is awake again. What does it need?',
      ['A bath', 'A run round the yard', 'Somewhere warm, quiet and clean'],
      2,
      "Warm, quiet, clean. It's what you'd want."
    ],
    [
      'When should they eat again?',
      ['Soon. Offer hay and favourite greens', 'Tomorrow', 'Only when they ask'],
      0,
      'Eating soon matters. The parsley went first.'
    ],
    [
      'A man asks how often to check the stitches.',
      ['Once a week', 'Twice a day', 'Only if they fall out'],
      1,
      "Twice a day. He's set an alarm for it."
    ],
    [
      "Somebody's taking a boy home to a girl who hasn't been done.",
      ['Keep them apart for up to six weeks', 'They can share tonight', 'Swap them round'],
      0,
      'Boys can stay fertile for up to six weeks. You saved everybody a surprise.'
    ],
    [
      "One hasn't eaten or done any droppings since.",
      ['Give it until Monday', 'Offer a biscuit', 'Tell the vet straight away'],
      2,
      "You caught it in time. It's on its second bowl of hay."
    ]
  ];
  D.CARE = [
    "We've nursed a poorly rabbit before",
    'We can give medicine every day',
    'We live next door to a rabbit vet',
    "We'd like one that nobody else picks"
  ];
  for (const [k, l] of Object.entries({
    Eating: ['ate the hay, then ate the bed', 'has left the stalks, as a protest'],
    Droppings: ['a great many. Very even', 'plenty. In the tray, even'],
    'Eyes and nose': ['bright, dry, and rolling at you', "clear. The nose hasn't stopped"],
    Ears: ['clean, warm, and ignoring you', 'both present. Both clean'],
    Coat: ['soft, and all over your jumper', 'thick, clean, no knots'],
    Bottom: ['clean. Say no more', 'dry, and none of your business'],
    'Feet and nails': ['nails just right, soles furry', 'four good feet, all in use'],
    Weight: ['spot on', 'no change, despite rumours'],
    Behaviour: ['pretended to be asleep', 'busy, and important']
  }))
    D.LOOKOK[k].push(...l);
})(globalThis.LD);
