/* Tess. Learning to be a vet nurse. Knows a lot, worries about the rest.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when she might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.tess = {
    good: ['eyes', 'sit'],
    wont: 'stall',
    q: 'Learning to be a vet nurse',
    no: 'Will not do the stall. She has exams.'
  };
  D.PASS.tess = { at: [960, 1060], why: 'On her way back from college' };
  D.CHAT.tess = [
    '{n} let me listen to {p} heart. It goes like the clappers. That one was normal.',
    "{n} weighs the same as my laptop and all my books. I know, because I've carried both of them today.",
    'My hands were so cold that I warmed the stethoscope up, and then it had to warm me up.',
    { now: 'ill', t: "I've had a look at {ill}. Eating, drinking, and furious with me. That's all good news." },
    { now: 'fresh', t: "I've checked the new one over. Teeth, eyes, feet, bottom. It's a glamorous job." },
    { now: 'gone', t: "I took {gone}'s notes out of the folder today. Then I put them back. Just for a week." },
    {
      now: 'pair',
      t: "Those two were washing each other's ears. That isn't only nice. They can't reach the insides of their own."
    }
  ];
  D.PASSING.tess = [
    { past: 1, t: "I can't stop, I've got a lecture on maggots. I'm looking forward to it. What's happened to me?" },
    { t: "I've got an exam on Friday. Ask me about ear mites. Actually, don't." },
    { t: "I can name every bone in a rabbit's foot. You stop getting invited to things." },
    { t: "If they grind their teeth loudly, it hurts. If it's quiet, they're happy. I never used to know that." },
    { t: "Rabbits have got a third eyelid. I said that on a first date. There wasn't a second one." },
    { t: "I've been practising bandages on my brother. He had to go to work like that." },
    { t: "Sorry, I'm not talking to you. It's bones. I'm trying to get them to stick." },
    {
      t: [
        "If they stop eating, or they stop pooing, you don't wait and see. You ring.",
        "I say it in my sleep. My housemate's started saying it back."
      ]
    },
    {
      t: "I held a ferret for nine minutes yesterday. Nobody warns you about the smell. It's got its own personality."
    },
    { t: "I failed the one on budgies. They won't keep still, and then they look at you." },
    {
      t: 'Quick, test me. Ask me anything.',
      a: [
        ['kind', 'How are you getting on?', "Oh. That's not on the paper. Better than I thought, thanks.", 8],
        ['funny', "What's the capital of France?", "The femur. No, hang on, Paris. Oh, I'm so tired.", 7],
        [
          'blunt',
          'Can a rabbit be sick?',
          "No! They can't! That's why you never starve one before an operation. Ha. Next!",
          6
        ]
      ]
    },
    {
      if: 'summer',
      t: "Check their bottoms twice a day in this weather, because of the flies. I've got slides, if you want me to go into it."
    },
    { if: 'winter', t: "The heating's gone in our house, so I'm revising in bed. In a hat. With a skeleton." },
    {
      if: 'spring',
      t: "Everybody else goes to the park when it's sunny. I've been in a cupboard with a jar of worms."
    },
    { if: 'autumn', t: "I've got my books for the new year. One of them's just called 'Feet'." },
    { now: 'sunday', t: "I'm meant to be revising. This counts, though. I looked at a foot." },
    { now: 'tired', t: "You've gone a funny colour. I'm not qualified. I'm only saying, have a biscuit." },
    { now: 'snow', t: 'I came on the bus with a snow shovel. People kept giving me a seat.' }
  ];
  D.TALE.tess = [
    {
      t: [
        "It's the practical soon. You get a real animal, and a man with a clipboard.",
        "I've had a dream about the clipboard."
      ]
    },
    {
      wait: 4,
      ask: 'exam',
      t: "It's tomorrow. I can't remember which end the teeth are.",
      a: [
        ['kind', "You know this. I've watched you do it.", 'Have you? Say it again. Slower.', 9],
        ['funny', "It's the end that bites.", "That's actually going to help. I'm writing it on my arm.", 8],
        ['blunt', 'Go home and get some sleep.', "Yes. Right. That's the first sensible thing anybody's said.", 5]
      ]
    },
    {
      wait: 3,
      by: 'exam',
      t: [
        [
          'I got a guinea pig. He screamed the whole way through.',
          "I just kept thinking, somebody's watched me do this."
        ],
        [
          'I got a guinea pig. I said "It\'s the end that bites" out loud.',
          'The man with the clipboard wrote something down. It took him ages.'
        ],
        ["I got a guinea pig. I'd had nine hours' sleep. I could have done a horse.", 'He tried to eat my badge.']
      ]
    },
    {
      wait: 6,
      t: "The letter's come. It's been on top of the fridge for two days, not being opened.",
      a: [
        ['kind', "Bring it here. We'll open it together.", "Would you? I've got it with me. It's in my sock.", 9],
        ['funny', 'What does the fridge think?', "The fridge thinks I've passed. It's been humming.", 8],
        ['blunt', 'Open it.', "I will. As soon as I've washed up. And there's nothing to wash up.", 3]
      ]
    },
    {
      wait: 3,
      fx: { good: 0.3 },
      t: [
        'I passed! It says "calm, kind and quick". I\'ve read it out to every rabbit in here.',
        "I'm having it done on a mug."
      ]
    }
  ];
  D.MIND.tess = {
    lift: "You know the lady you fetched to the vet's? She tells everybody there that you're her driver.",
    fifth: 'I got the fifth one right today. It really was a sulk. I still said sorry.'
  };
  D.TIRED.tess = 'I fell asleep on my notes. I\'ve got "hay" printed on my face.';

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.tess = {
    sit: [
      "Yes, please. I've been looking at pictures of feet all day.",
      "I've got an essay to finish, so I'm completely free.",
      "Can I test myself? You turn over, and I'll guess what they weighed."
    ],
    mine: ["Oh no, that's my first week. I had my stethoscope on back to front."],
    before: ['This was before me. Who was checking their teeth? I need to know.'],
    home: [
      '{n}! Perfect teeth. I still think about those teeth.',
      'I told {n} all my exam answers. {S} never once said I was wrong.',
      "I wasn't going to get attached to {n}. I'd written it in my notes and everything.",
      "I listened to {n}'s heart every week. I could pick it out of a crowd."
    ],
    rab: [
      "Bright eyes, clean nose, good coat. Sorry. I can't switch it off.",
      "I've got a photo of {n} in my textbook. It's so I know where I'm up to."
    ],
    never: ["I've read {n}'s notes so many times that I feel like we've met."],
    here: ["{n} looks so tense there. You should've seen {h} this morning. Flat out, feet everywhere."],
    back: ['It happens more than people think. {S} was all right, though. You made sure of it.'],
    gift: ["You've still got it! I chose that when I should've been revising."],
    gifts: ["I got a thermometer for my birthday. I was thrilled. It wasn't even one for people."],
    own: ["That's better than any of my essays. It's got an ending."],
    seen: ['I missed all of these. I was probably reading about worms.'],
    first: ["You've got good teeth. Sorry. It's all I see now."],
    yard: [
      "That's before {x}! It looks so little.",
      'Go back one. I want to see where everybody lived.',
      "It's like looking at an X-ray. That's all the bones of it."
    ],
    week: [
      'I had an exam that week. I came here after. It helped more than the exam did.',
      "That's a nice quiet week. Rebecca says I'll be living on those."
    ],
    bye: [
      "I've got to go. I've got knees at nine.",
      "I'm going to dream about that. It'll make a change from the clipboard.",
      "Thanks. I needed that. I've been on my own with a skeleton all day."
    ]
  };
})(globalThis.LD);
