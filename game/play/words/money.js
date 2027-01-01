/* Money, letters, goals and trophies.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* ---------- trophies: 24, three shelves. later = belongs to a later chapter ---------- */
  D.TROPHIES = [
    ['home1', 'First Goodbye', 'Find a first good home', 'ears'],
    ['eyes', 'Good Eyes', 'Spot a problem the day it starts', 'cup'],
    ['pair', 'Best Friends', 'Bond a first pair', 'rose', 2],
    ['pemb', 'Good Neighbour', 'Win over Mr Pemberton', 'cup', 2],
    ['full', 'Full Hearts', 'Find 25 homes', 'ears'],
    ['fourteen', 'All Fourteen', 'Rehome the big group', 'cup', 3],
    ['dave', 'Changed My Mind', 'Hutch Dave builds a run', 'rose', 3],
    ['village', 'Built Together', 'Finish the village projects', 'cup', 3],
    ['tin', 'Full Tin', 'Raise £100', 'cup'],
    ['night', 'Big Night', 'Hold a music night', 'rose', 2],
    ['wed', 'Something Borrowed', 'Hold a wedding on the bandstand', 'rose'],
    ['green', 'Green Fingers', 'Pick your first crop', 'ears'],
    ['promise', 'Promise Kept', 'Show people what their money bought', 'cup'],
    ['thanks', 'Thank You', 'Send 10 thank-you cards', 'rose'],
    ['forty', 'Forty Friends', 'Reach 40 monthly sponsors', 'cup', 2],
    ['grown', 'Home Grown', 'A season without buying greens', 'ears'],
    ['rainy', 'Rainy Day', 'Save £1,000', 'cup'],
    ['leaf', 'She Took the Leaf', 'Ivy eats from your hand', 'ears'],
    ['quiet5', 'Quiet Company', 'Take 5 quiet days', 'rose'],
    ['paper', 'Paperweight', 'Finish a form with Ivy on it', 'cup'],
    ['softie', 'Secret Softie', 'Catch Ivy melting', 'ears'],
    ['asleep', 'Fast Asleep', 'Ivy sleeps on your feet', 'cup'],
    ['photo', 'Photographer', 'Take 12 photos', 'rose'],
    ['stash', 'All of Ivy', "Find everything in Ivy's stash", 'ears'],
    ['phone', 'The Quiet Phone', 'Finish the story', 'cup', 5],
    ['lingo', 'You Speak Rabbit', 'Fill the phrasebook', 'ears'],
    ['rude', 'Find the watch of rudeness', 'Keep it all to yourself', 'watch', 1, 1]
  ];

  /* ---------- the five chapters ---------- */
  D.CHAPTERS = [
    null,
    { n: 'One Shed', why: 'Nobody knew who to ring' },
    { n: 'Word Gets Round', why: "People aren't sure what rabbits need" },
    { n: 'Full House', why: 'Surprise litters' },
    { n: 'Well Known', why: 'Rabbits given as presents' },
    { n: 'Sanctuary', why: 'Nowhere else to turn' }
  ];

  /* ---------- the last-chance plans ---------- */
  D.LETTERS = {
    money: {
      t: 'The bank has written to you',
      d: "You've owed money for five days.",
      goal: 'Get back above £0 in 7 days.',
      hard: { d: "You've owed money for three days.", goal: 'Get back above £0 in 5 days.' }
    },
    trust: {
      t: 'The council has written to you',
      d: 'People have seen rabbits waiting for food and water.',
      goal: 'Do every job on 5 of the next 7 days.'
    },
    rabbits: {
      t: 'Rebecca, the vet, has written to you',
      d: "Your rabbits aren't getting what they need.",
      goal: 'Do every job on 5 of the next 7 days.'
    }
  };
  D.LOST = {
    money: "You ran out of money, and couldn't get it back.",
    trust: 'People stopped trusting the rescue with their rabbits.',
    rabbits: 'The rabbits needed more than you were giving them.'
  };

  /* ---------- grants: what they care about is in the letter ---------- */
  D.GRANTS = [
    null,
    {
      n: 'The Parish Fund',
      amt: 220,
      say: 'We like to see neighbours helping each other.',
      want: ['raised', 'kept', 'thanks']
    },
    {
      n: 'The Hedgerow Trust',
      amt: 280,
      say: 'We pay for good homes, and for the people who find them.',
      want: ['homes', 'pairs', 'helpers']
    },
    {
      n: 'The Second Chance Fund',
      amt: 340,
      say: 'We believe in animals that others have given up on.',
      want: ['recovered', 'homes', 'foster']
    },
    {
      n: 'The County Fund',
      amt: 400,
      say: "We'd like fewer animals to need rescuing at all.",
      want: ['kept', 'tips', 'talks']
    }
  ];
  D.FACTS = {
    raised: ['£{x} raised by local people'],
    kept: ['{x} rabbits helped to stay in their own homes', '{x} rabbit helped to stay in its own home'],
    thanks: ['{x} thank-you cards, made by hand', '{x} thank-you card, made by hand'],
    homes: ['{x} good homes found', '{x} good home found'],
    pairs: ['{x} pairs of friends made', '{x} pair of friends made'],
    helpers: ['{x} people who help every week', '{x} person who helps every week'],
    recovered: ['{x} rabbits nursed back to health', '{x} rabbit nursed back to health'],
    foster: ['{x} foster homes', '{x} foster home'],
    tips: ['{x} mistakes put right online', '{x} mistake put right online'],
    talks: ['{x} talks to schools and clubs', '{x} talk to a school or club']
  };
  D.FLUFF = [
    'A shed with a nice door',
    "We're all quite tired",
    'One very large rabbit, in charge',
    'Our bunting is home made',
    'We nearly won a cup once'
  ];

  /* ---------- foster homes. lim = what they cannot do ---------- */
  D.LIMITS = {
    none: ["No rules. They've done this before", () => 1],
    calm: ["Calm rabbits only. There's a baby", r => D.TRAITS[r.trait].kind === 'calm'],
    well: ['No medicines. They worry', r => !r.ill],
    one: ['One rabbit, not two', r => !r.pair],
    pair: ['Pairs only. They like the company', r => !!r.pair]
  };

  /* ---------- this week: you pick one ---------- */
  D.WEEKLY = {
    homes: { t: 'Find {x} good homes', one: 'Find a good home', x: [1, 2, 2, 3, 3], k: 'homes', s: 6 },
    raise: { t: 'Raise £{x}', x: [120, 170, 230, 280, 300], k: 'raised', s: 5 },
    tidy: { t: '{x} days with every job done', x: [5, 6, 6, 7, 7], k: 'perfect', s: 5 },
    know: { t: 'Learn {x} new things about your rabbits', x: [3, 4, 5, 5, 6], k: 'learned', s: 4 },
    trust: {
      t: 'Reach 3 hearts with {x} rabbits',
      one: 'Reach 3 hearts with a rabbit',
      x: [2, 2, 3, 3, 3],
      k: 'three',
      s: 5
    },
    thanks: { t: 'Send {x} thank-you cards', x: [3, 4, 4, 5, 5], k: 'notes', s: 3 },
    phone: { t: 'Answer {x} calls, by phone or at the gate', x: [3, 4, 5, 5, 4], k: 'calls', s: 4 },
    spot: { t: 'Spot {x} problems yourself', one: 'Spot a problem yourself', x: [1, 2, 2, 2, 2], k: 'spotted', s: 4 },
    friends: { t: 'Hold {x} bonding sessions', x: [3, 3, 4, 4, 4], k: 'bonded', s: 5, ch: 2 },
    heal: {
      t: 'Help {x} rabbits get better',
      one: 'Help a rabbit get better',
      x: [1, 1, 1, 2, 2],
      k: 'healed',
      s: 5,
      ch: 2
    }
  };

  /* ---------- the chapters ---------- */
  Object.assign(D.CHAPTERS[1], { want: 'Fit out the shed, and find three good homes.' });
  Object.assign(D.CHAPTERS[2], {
    say: [
      "You've got a shed, a sign, and a queue on the phone.",
      "You can't do this on your own any more. You don't have to."
    ],
    news: [
      ['people', 'Helpers', 'Give people jobs, and they take work off your hands'],
      ['heart4', 'Friendships', 'Two rabbits who live together need only one pen'],
      ['carrier', 'Poorly rabbits', 'Some will need a vet first, and then time']
    ]
  });
  Object.assign(D.CHAPTERS[3], {
    say: [
      'It\'s the same story every week. "We thought they were both girls."',
      "You'll need more room than you've got."
    ],
    news: [
      ['house', 'Foster homes', 'Rabbits can live with people you trust'],
      ['carrier', 'The Fourteen', 'One house, fourteen rabbits, sixteen days'],
      ['eye', 'A neutering morning', 'Rebecca, your yard, and a lot of carriers']
    ]
  });
  Object.assign(D.CHAPTERS[4], {
    say: ['People have heard of you now. In three counties.', 'So what do you want the Lucky Lop to be known for?'],
    news: [
      ['star', "Something you're known for", 'Choose one. It changes how you work'],
      ['paw', 'Special rabbits', 'The ones who will always need more'],
      ['people', 'The pet shop', 'It still sells rabbits. You could change that']
    ]
  });
  Object.assign(D.CHAPTERS[5], {
    say: [
      "Every rabbit you've helped to stay at home is one who never needed a pen here.",
      'You used to want a bigger rescue. Now you want a quieter phone.'
    ],
    news: [
      ['phone', 'The quiet phone', 'Stop the calls before they start'],
      ['flowers', "Ivy's Garden", "She's earned it. She has mentioned it"],
      ['house', 'An empty pen', 'Clean, ready, and not needed']
    ]
  });
  D.THANKS5 = [
    'Then it stopped.',
    "The phone didn't ring today.",
    'You checked that it was plugged in. It was.',
    "There's a clean pen in the yard, with fresh hay and water.",
    'Nobody needs it.'
  ];

  /* the other rescues and their numbers, kept short. shown on the last page */
  D.TROPHIES.forEach(t => {
    if (t[0] === 'pair') t[2] = 'Help two rabbits become friends';
    if (t[0] === 'fourteen') {
      t[1] = 'All Fourteen';
      t[2] = 'Get all fourteen out in time';
    }
    if (t[0] === 'dave') {
      t[2] = 'Win over Hutch Dave';
      t[4] = 2;
    }
    if (t[0] === 'village') {
      t[1] = 'Built Together';
      t[2] = 'The pet shop stops selling rabbits';
      t[4] = 4;
    }
    if (t[0] === 'forty') t[2] = 'Reach 40 monthly sponsors';
    if (t[0] === 'pemb') t[2] = 'Win over Mr Pemberton';
  });
})(globalThis.LD);
