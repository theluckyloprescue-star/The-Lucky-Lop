/* Keith. Loud, proud of his vegetables, and led by his knee.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when he might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.keith = {
    good: ['garden', 'am'],
    wont: 'desk',
    q: 'Talks to the rabbits about courgettes',
    no: 'Will not do the phone. He shouts at it.'
  };
  D.PASS.keith = { at: [820, 965], why: 'On his way to the allotment' };
  D.CHAT.keith = [
    'I told {n} about the courgettes. Very good listener.',
    "That heap's coming on lovely. I'd sit on it, if they'd let me.",
    "I'm not shouting. This is how I talk.",
    'They asked me at the allotment what my secret is. I looked at {n}. {n} looked at me.',
    "It's going to rain. My knee says so.",
    "{n} had a go at my bootlace. I let {h}. I've got another boot.",
    { now: 'rain', t: "This'll do the beans a world of good. I'm soaked, but the beans are thrilled." },
    { now: 'gone', t: "{gone}'s off, then. I hadn't finished telling that one about the leeks." }
  ];
  D.PASSING.keith = [
    { past: 1, t: "I'm not stopping. I've left a barrow on a double yellow." },
    {
      t: "I've grown a courgette the size of a draught excluder. What would you do with it?",
      a: [
        ['funny', 'Put it by the door.', "Don't. I've tried it. It rolls.", 8],
        ['kind', "I'd love a bit of it.", "You can have all of it. I'll fetch the barrow.", 6],
        ['blunt', 'Grow fewer courgettes.', 'You sound like my wife.', -3]
      ]
    },
    {
      t: "Do you talk to yours? The rabbits, I mean. My wife says it isn't normal.",
      a: [
        ['kind', 'Every morning. They like it.', "That's what I said. I said, you ask them up at the rescue.", 7],
        ['funny', 'Only if they start it.', "Same here. I'm only being polite.", 8],
        ['blunt', 'Not really, no.', "You'll come to it. You start with the tomatoes.", 0]
      ]
    },
    { t: 'I got second prize for my leeks. There were two of us in it.' },
    { t: "A rabbit'll tell you if your kale's any good. People just say thank you." },
    { t: 'My wife says I talk about compost in my sleep. She says it makes more sense than what I say in the day.' },
    {
      t: [
        "Somebody's been pinching my rhubarb. If you see a person looking cheerful, ring me.",
        "Don't let your lot near it, mind. It's poison to a rabbit, is rhubarb."
      ]
    },
    { t: 'I measured a marrow against my grandson yesterday. The marrow won by a foot.' },
    { t: "That muck of yours has done things to my cabbages I can't describe. I've tried. People get up and leave." },
    { if: 'spring', t: "First seeds are in. I've told them what's expected." },
    { if: 'summer', t: 'Put them two bowls out in this heat. One to drink out of, and one to knock over.' },
    { if: 'autumn', t: ["I've made nineteen jars of chutney.", "We don't eat chutney. We've never eaten chutney."] },
    { if: 'winter', t: "Nothing's growing, so I just go down and look at it. It's company." },
    { now: 'hot', t: "It's too hot for digging. I've dug, but I've moaned the whole way." },
    { now: 'frost', t: "The ground's like iron. I broke a fork on it, and then I said sorry to the fork." },
    { now: 'sunday', t: "Sunday's my day of rest, so I've only dug the one trench." },
    { now: 'full', t: 'Full again, are you? I know how that feels, with my greenhouse.' },
    { now: 'ill', t: "How's {ill} doing? I've got a bit of kale put by for when that appetite's back." }
  ];
  D.TALE.keith = [
    {
      if: 'show',
      t: "The village show's coming up, and I've entered a marrow. I can't tell you any more. There are spies."
    },
    {
      wait: 4,
      ask: 'norman',
      t: [
        "Norman's been past my gate three times this week. Same walk, same hat, and he doesn't own a dog.",
        "He's after my marrow. What would you do?"
      ],
      a: [
        ['kind', 'Ask him in. He might be lonely.', "Norman? He's got a marrow. You're never lonely with a marrow.", 4],
        ['funny', 'Put your hat on the marrow.', "That's not bad, that. We've got the same size head.", 8],
        ['blunt', "It's a path, Keith. He's allowed.", "That's exactly what Norman would say.", -2]
      ]
    },
    {
      wait: 4,
      by: 'norman',
      t: [
        [
          'I asked him in, like you said. He stayed two hours. He takes his tea with nothing in it.',
          'I showed him the wrong marrow, mind.'
        ],
        "I put my hat on it. Norman said good morning to it on his way past. It's the best thing that's happened to me all year.",
        ['I said good morning to him. He said good morning back.', 'So now he knows that I know.']
      ]
    },
    {
      wait: 5,
      t: ["It's split. Right down the side.", 'Three months of marrow, and it opened like a suitcase.'],
      a: [
        ['kind', "Oh, Keith. I'm so sorry.", 'It had a good life. It never wanted for anything.', 8],
        ['funny', 'Was there anything in it?', "Marrow. You'd think there'd be more to it, after all that.", 6],
        ['blunt', "There's always next year.", "That's what Norman said. He'd taken his hat off to say it.", 3]
      ]
    },
    {
      wait: 5,
      fx: { greens: 20 },
      t: [
        'First prize went to Norman. He came round with it under his arm, and said mine was the better marrow.',
        "We had his for tea. There's a box of kale by your shed, from the pair of us."
      ]
    }
  ];
  D.MIND.keith = {
    muck: "I've got that many courgettes, people cross the road when they see me coming.",
    knee: "My knee was right about that wind. I've not shut up about it since.",
    run: "There's still a bit of your run in my greenhouse. I've got a tomato up it.",
    fox: "That fox has moved on to the bins at number twelve. I thought you'd like to know he's eating well.",
    hose: "I found that hose. It was behind the shed, where you said. I've not told her you were right.",
    rain: "You backed my knee. It's been ever so good since. It's done two flights of stairs.",
    only: 'Only rabbit poo, you said. It got a second at the show, that did.'
  };
  D.TIRED.keith = "My back's gone out, and it's not said when it'll be home.";

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.keith = {
    sit: [
      'IS THAT THE BOOK? Sorry. Is that the book?',
      'Shift that chair round. My knee wants to look as well.',
      "You do the pages. I've got compost on me."
    ],
    mine: ["That's when I came about the muck! Best heap I'd ever met."],
    before: ["That's before my time, is that. I was over the lane with too many courgettes."],
    home: [
      "{n}! I told that rabbit things I haven't told my wife.",
      "I gave {n} a bit of parsley for the journey. It didn't last to the gate.",
      "Never interrupted me once, didn't {n}. You don't get that at the allotment.",
      "I hear {n}'s got a better garden than mine now. I'm not bothered. I'm a bit bothered."
    ],
    rab: [
      "Look at the ears on {h}. That's a listener, that is.",
      "{n} had the top off my best carrot. I wasn't even cross. I was honoured."
    ],
    never: ["Who's this? {n}? Nobody told me about {n}. Did {s} like kale?"],
    here: ["That's never {n}! {S} looks worried to death. Now {s} pinches my bootlaces."],
    back: ['That was a rotten week. You were out there first thing, though, same as ever.'],
    gift: ["That's off me, that is! Is it holding up?"],
    gifts: ["You've done well there. I got pickled onions for my birthday, and they were my own onions."],
    own: ["You've written something! Read it out. LOUDER."],
    seen: ['How do you see all this? I walked into the gate this morning.'],
    first: ['Ha! Look at your face! Go on, do that one again.'],
    yard: [
      "That's before {x}! Nothing but grass. Good grass, mind.",
      'I looked over that hedge and I thought, muck. And I was right.',
      "Look at it then, and look at it now. That's compost, is that."
    ],
    week: [
      'Good week, that. My knee was hardly any bother.',
      "I'd got a blister, that week. Do you want to hear about it? No? Turn over, then."
    ],
    bye: [
      "I'm off home, while my knee still knows the way. NIGHT! Sorry.",
      "That's made my week, that has. I'm off to tell the compost.",
      "My wife'll think I've got lost. I'll tell her I've been reading."
    ]
  };
})(globalThis.LD);
