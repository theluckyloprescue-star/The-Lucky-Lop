/* Dave. He sold small hutches for twenty years, and he's sorry. The first list is what he used to believe about rabbits, and what you say back.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when he might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.dave = {
    good: ['drive', 'garden'],
    wont: 'desk',
    q: 'Builds runs now. Big ones',
    no: 'Will not do the phone. He used to sell people hutches on it.'
  };

  /* ---------- Hutch Dave, and putting things right online. 2 = right and kind, 1 = right but rude, 0 = wrong ---------- */
  D.DAVE = [
    [
      'A three-foot hutch is loads. They just sit there!',
      [
        ['They sit there because it is three foot. Try 3m x 2m, and watch.', 2],
        ['You should be ashamed of yourself.', 1],
        ['Four foot would be about right.', 0]
      ]
    ],
    [
      "Rabbits don't need friends. Mine's got the radio.",
      [
        ['Another rabbit is just more mess.', 0],
        ["The radio can't wash his ears. A neutered friend can.", 2],
        ['Your rabbit deserves better than you.', 1]
      ]
    ],
    [
      'Chicken wire has always been good enough.',
      [
        ['Read a book, Dave.', 1],
        ['A double layer should be fine.', 0],
        ['A fox can tear chicken wire. Strong welded mesh keeps everybody safe.', 2]
      ]
    ],
    [
      'Muesli is best. He picks out the bits he likes!',
      [
        ["That's the trouble. Hay first, and plain pellets, so he can't pick.", 2],
        ['Just add more muesli.', 0],
        ['No wonder your rabbit looks like that.', 1]
      ]
    ]
  ];
  D.PASS.dave = { at: [760, 880], why: 'On his dinner break' };
  D.CHAT.dave = [
    'Three metres by two. I say it in my sleep now.',
    'I used to think a rabbit needed a box. Then I met Ivy. She put me straight.',
    "Put the mesh underneath as well. Foxes can't read a sign, but they can dig.",
    { now: 'full', t: "Every pen's full. I've got some wood in the van. I'm only saying." },
    { now: 'noshade', t: "There's no shade on that end run, so I've hung my coat up. I'd like it back at some point." },
    { now: 'snow', t: "Snow's heavy, you know. I've knocked it off all the roofs. And then out of my collar." },
    { now: 'ill', t: "Is {ill} any better? I could build a ramp. It's not legs, I know that. I just thought, a ramp." }
  ];
  D.PASSING.dave = [
    { past: 1, t: "I was measuring your fence on my way past. It's good news." },
    { t: "A man asked me for a hutch. I talked to him for an hour. He's building a run." },
    { t: "Strong mesh, not chicken wire. A fox goes through chicken wire like it's not there." },
    { t: "Tell you what I'll do. Sorry. Habit. I'm not selling you anything." },
    { t: 'Do you know how many people ever asked me if a hutch was big enough? Two. And I told them it was.' },
    { t: "My own rabbit's called Barry. He's got the garage, so the car lives on the drive." },
    {
      t: [
        'I built a run for a lady on the hill. The rabbit went round it eleven times without stopping.',
        'She cried. I cried. The rabbit had a drink.'
      ]
    },
    {
      t: 'A bloke said to me, "It\'s only a rabbit." I said, "You\'re only a bloke." I\'ve waited years to say something like that.'
    },
    { t: "My mum still tells people I'm in hutches. I said, I'm in runs now, Mum. She said, well, slow down, then." },
    {
      t: "I'm getting the van painted. What should it say on the side?",
      a: [
        [
          'kind',
          '"Runs built by Dave. Ask any rabbit."',
          "I'd never get to the end of the road. I'd be stood there looking at it.",
          8
        ],
        ['funny', '"Sorry about the hutches."', "That's the one. That's going on the van.", 9],
        ['blunt', 'Your phone number, Dave.', 'See, this is why I was never any good at leaflets.', 3]
      ]
    },
    { if: 'summer', t: "We used to sell a hutch called the Sun Trap. I think about that when it's hot." },
    {
      if: 'winter',
      t: "It's draughts you want to look out for. They can take the cold. They can't take a gale up the bottom."
    },
    {
      if: 'spring',
      t: "Everybody wants a run in the spring. I've got more work on than I ever had with the hutches. Funny, that."
    },
    {
      if: 'autumn',
      t: "I'm going round doing roofs before the weather turns. It's a lot of ladders for a man who doesn't like ladders."
    },
    { now: 'fresh', t: "Who's the new one? What were they living in? No, don't tell me." },
    { now: 'gone', t: "I drove past {gone}'s new place. Good run, that. I measured it by eye. I can't help it." },
    { now: 'sunday', t: "I don't work Sundays. I'm only here because I could hear a hinge." }
  ];
  D.TALE.dave = [
    {
      t: [
        "I've started buying them back. My own hutches.",
        'I gave a man forty quid last night for one I sold him for thirty.'
      ]
    },
    {
      wait: 4,
      ask: 'eleven',
      t: 'There are eleven hutches on my drive now. What do you do with eleven hutches?',
      a: [
        [
          'kind',
          "Cut the fronts off. They'd make good hiding places.",
          "Hang on. That's clever, that. I'm writing that on my hand.",
          8
        ],
        ['funny', 'Flats for hedgehogs.', "You laugh. My mum's already asked if one's got a garden.", 7],
        [
          'blunt',
          'Burn them.',
          "I thought about it. It's good wood, though. It's only what I did with it that wasn't.",
          2
        ]
      ]
    },
    {
      wait: 5,
      by: 'eleven',
      t: [
        [
          "I cut the fronts off, like you said. That's eleven rabbits with somewhere to hide, and nobody living in one.",
          "I haven't slept that well since I was a lad."
        ],
        ["There's a hedgehog in number four. I've got a waiting list.", 'I had to turn a mouse away.'],
        ["I took them all to bits. I've got enough timber for two runs and a bench.", 'I sanded my name off every one.']
      ]
    },
    {
      wait: 5,
      t: [
        "There was a lady who wouldn't sell me hers. I drove all the way out there.",
        "She'd had the back off it years ago, and built a run on. Fourteen foot. I just stood there with my forty quid."
      ]
    },
    {
      wait: 6,
      fx: { trust: 0.05 },
      t: [
        "That's sixty-three I've got back. I reckon I sold about four hundred.",
        "My mum said, that's a lot of Saturdays. I said, that's how I sold them, Mum. One at a time."
      ]
    }
  ];
  D.MIND.dave = {
    online: 'You never once called me an idiot, you know. Online, I mean. Plenty of people did.',
    book: 'You told me to read a book. So I did. It was about trains.',
    letters:
      "I've written to three hundred of them so far. One wrote back. He's knocked his hutch down, and he wants to know what to do with the wood."
  };
  D.TIRED.dave = 'I could do with a day on the sofa. A big one. Three metres by two.';

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.dave = {
    sit: [
      "Let's have a look, then. I'll try not to measure anything.",
      "I like this book. There's nobody in it who's in a hutch.",
      "Shove up. I've had my tea, and there's nobody I need to say sorry to tonight."
    ],
    mine: ["That's the week I came. I sat outside in the van for twenty minutes first."],
    before: ["This is before I came. I'd have been selling somebody a hutch that day. Turn over, eh?"],
    home: [
      '{n}! I hope they went for the big run. I did mention it, once or twice.',
      "I never thought I'd miss a rabbit. I was missing {n} by teatime.",
      'Twenty years, and I never knew one by name. Now look at me. Course I remember {n}.',
      'First time I saw {n} have a proper run, I had to go and look at the van for a bit.'
    ],
    rab: [
      'See that face? I used to look at the hutch. I never looked at the face.',
      "I showed Barry a picture of {n}. He's moved all his hay round."
    ],
    never: ['I missed {n}. I was a late starter. About twenty years late.'],
    here: ["Look at {n} there. Not sure about any of us. I wouldn't have been sure of me."],
    back: ["I felt bad about that one. I know it wasn't me. It's habit."],
    gift: ["I'm glad you've kept that. It's nice, giving somebody something and not worrying about it after."],
    gifts: ["That's lovely, that. Nobody ever gave me anything when I did hutches. I do see why."],
    own: ['You\'ve got a way with words. All I ever wrote was "ten per cent off".'],
    seen: ["I've been looking at wood all my life, and there's all this going on."],
    first: ['Good photo, that. My last one was for my licence. I look sorry in it already.'],
    yard: [
      "That's before {x}. I can see six things I'd have put right.",
      "That's a nice straight fence. I'm not measuring it, I'm only saying it's straight.",
      "There's a lot of wood gone up since then. Good wood, too."
    ],
    week: ['Good week, that. Nobody asked me for a hutch.', "I slept like a log that week. I'd been carrying logs."],
    bye: [
      "I'd best get back. Barry has his greens at eight, and he can tell the time.",
      "That's done me good, that has. Night.",
      "Right. If you think of anything that wants building, I'm up till ten."
    ]
  };
})(globalThis.LD);
