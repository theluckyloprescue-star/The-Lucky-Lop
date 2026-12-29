/* The postman: what he says at the gate, and what's in his bag.
   Change anything between the quote marks. {n} is how many cards he's taking, and {who} is somebody you've sent a card to.
     first   the first time you meet him
     days    what he says after that. Each one's used before any of them come round again. we: only in that weather. se: only in that season (0 is spring)
     story   his own small story, in order. The third part waits until you've made him a card
             a: what you can say, and what he says back. Neither one's wrong
     take    when you've got cards for him: one, a few, or a lot
     here    what he says as he hands it over: a letter, a card, a parcel, a few things, news from a rabbit's new home, or clothes you ordered
     bye     as he goes */
(D => {
  D.PEOPLE.postie = {
    n: 'The postman',
    skin: 'f',
    hair: 'grey',
    top: 'red',
    leg: ['#1a2138', '#28324f', '#3a4768', '#536286', '#7a89ab'],
    style: 'short',
    hat: 'post',
    beard: 1
  };
  D.POSTIE = {
    first: {
      t: "Morning. Somebody, at last! I've been filling that box all this time, and all I've ever had back is a thump.",
      a: [
        ["That'll be one of the rabbits.", 'I know that now. I used to say sorry to it.'],
        ['What do we call you?', "Everybody just says the postman. I've got a name, but it never gets any post."]
      ]
    },
    days: [
      {
        t: "There's a dog at the bottom of the hill the size of a loaf. I've done this job thirty-one years, and I still cross the road for it.",
        a: [
          ['What does it do?', 'Nothing. It looks at me as if I owe it money.'],
          [
            'Have you tried being nice to it?',
            'I gave it half a pork pie. Now it looks at me as if I owe it the other half.'
          ]
        ]
      },
      {
        t: "You can tell a lot from a letter box. Yours is a good height. Some of them are right down by the floor, and I'm not getting any younger.",
        a: [
          ["We'll leave it where it is, then.", "Do. My knees'll send you a card."],
          ["What's the worst one?", "There's one with a spring in it. I count my fingers after."]
        ]
      },
      {
        t: 'I had one this morning for "the house with the rabbits, you know the one". I did know the one.',
        a: [
          ['Thanks for finding us.', 'It took no time. You can hear the chewing from the lane.'],
          [
            'Does that happen a lot?',
            'Last week I had "Dave, the blue door". There are four blue doors. Three of them are called Dave.'
          ]
        ]
      },
      {
        we: 'rain',
        t: "It's coming down sideways. Your post's dry. I'm not, but that's the deal.",
        a: [
          ['Do you want to wait in the shed?', "If I stop, I'll notice how wet I am. I'm best off moving."],
          ['Have you got a spare coat?', 'This is the spare coat.']
        ]
      },
      {
        we: 'hot',
        t: 'Everybody tells me it must be lovely, being a postman in this weather. They tell me from the shade.',
        a: [
          ['Have some water.', "You're a good one. I'll have it by the hedge, out of the sun."],
          ['It must be lovely, though.', "There's about twenty minutes of it. Quarter to seven till five past."]
        ]
      },
      {
        se: 3,
        t: "I've got two pairs of socks on, and a carrier bag between them. Don't laugh. It works.",
        a: [
          ["I'm not laughing.", 'You were about to. I could see it coming up.'],
          ['Which carrier bag?', "One from the good shop. I've got standards."]
        ]
      },
      {
        t: "I can tell you what's in most of these without opening them. That's a bill. That's a bill. That one's a cousin who wants something.",
        a: [
          ["What's ours?", "Nice ones, mostly. You get the best post on this round, and I'm not meant to say so."],
          ['What gives the cousin away?', "Too many stamps. That's guilt."]
        ]
      },
      {
        t: "My wife wants to know what you feed them. She's got it into her head that I could do with the same.",
        a: [
          ['Hay, mostly.', "I'll tell her. She'll have a plate of it ready by six."],
          ['A lot of greens.', "Don't tell her that. I've only just got out of eating salad."]
        ]
      },
      {
        t: "Somebody's worked out that I've walked far enough to go round the world. I've been past your gate the whole time.",
        a: [
          ['What was the best bit?', "That bench on the green. There's never anybody on it at ten past nine."],
          [
            'Did you bring us anything back?',
            "A stone in my shoe. I've had it since Thursday, and it's yours if you want it."
          ]
        ]
      },
      {
        t: "There's a hedge up the road that's been cut into a swan. Last year it was a duck. He's not getting any better, but he's getting ideas.",
        a: [
          ["What's he doing next?", "A train, he says. I've asked him to leave room for the letter box."],
          ['Is it any good?', "It's good from the left."]
        ]
      },
      {
        t: "Don't ask me what's going on round here. All I know is who's had a parcel, who's had a card, and who's had neither.",
        a: [
          ["Who's had neither?", 'Nobody you know. I gave him a wave and a leaflet about conservatories.'],
          ['That sounds like knowing.', "It does, doesn't it? I'd never thought."]
        ]
      },
      {
        t: "There's a sign up on the corner that says NO JUNK MAIL. Somebody's written under it, DOES THAT INCLUDE ME? It's his brother's writing.",
        a: [
          ['What did you do?', 'I gave the brother his leaflet. It seemed fair.'],
          ['Are they speaking?', 'Only by sign.']
        ]
      },
      {
        t: 'I saw a hare on the top road at six this morning. It was sat in the middle, as if it was waiting for a bus.',
        a: [
          ['Did you stop?', 'I turned the engine off, and we both had five minutes.'],
          ['Was it all right?', 'It was better than all right. It had the whole road.']
        ]
      },
      {
        t: "There's a lad on the estate who asks me every morning if there's anything for him. He's four. Yesterday I gave him a leaflet about carpets.",
        a: [
          ['Was he pleased?', "His mum says it's up on his wall."],
          ['You should write to him.', "I did, last night. It comes on Thursday, so don't say anything."]
        ]
      },
      {
        t: "I once had a rabbit eat a gas bill out of my hand. I let it. I'd got the same one at home.",
        a: [
          ['Was it one of ours?', "I'm not getting anybody into trouble."],
          [
            "They're not meant to eat paper with ink on.",
            "So I've been told, by a lady with a hay bag. I stood there and took it."
          ]
        ]
      },
      {
        t: '"Not another bill, I hope!" That\'s what they all say, every day. And I laugh, every time. That\'s thirty-one years of laughing.',
        a: [
          ['Is it another bill?', 'There. You as well.'],
          ["We'll never say it.", "That's the kindest thing anybody's said to me since March."]
        ]
      },
      {
        t: "The farm's got a new latch on the gate. It took me four goes. The sheep stopped eating to watch.",
        a: [
          ['Did you get in?', 'I got in. It was getting out that drew the crowd.'],
          ['You could climb over it.', "I could. And then you'd be reading about me in the paper."]
        ]
      },
      {
        se: 0,
        t: "There's a pair of blue tits nesting in the post box by the shop. They've put tape over the slot, and a note that says FULL.",
        a: [
          [
            'Where do people post things?',
            'They give them to me, and look guilty, as if they were the ones who moved in.'
          ],
          ['How many eggs?', "Nine. I'm not meant to look. Nine."]
        ]
      },
      {
        se: 2,
        t: "The lane's all leaves. I went over outside the school, flat on my back. I got a round of applause.",
        a: [
          ['Are you hurt?', 'Only my flask.'],
          ['Did you take a bow?', 'I was already lying down. I waved.']
        ]
      },
      {
        t: "Everybody wants to know how I keep all the names straight. I don't even try. I go by the doors, and you're Gate With Hay On It.",
        a: [
          ["There's always hay on it.", "That's how I know I've got here."],
          ["What's next door called?", 'Brown Door, Wrong Bin.']
        ]
      },
      {
        t: "I've never had a day when it was all good news, or all bad. It's always a mixture, and it all weighs the same.",
        a: [
          ["That's quite wise.", "It's a long walk. You get one of those about every two miles."],
          ['So nothing weighs more?', 'Catalogues.']
        ]
      }
    ],
    story: [
      {
        t: "Do you know how many letters I've had myself, in thirty-one years? They'd all go in this pocket, and there's a sandwich in this pocket.",
        a: [
          ['Does nobody write to you?', "Why would they? They think I've got plenty."],
          ['Not even bills?', "My wife opens those. She says they don't count."]
        ]
      },
      {
        t: "It was my birthday on Sunday. My wife handed me a card over the toast, and it was a lovely card. All I could think was, that's not come through the door.",
        a: [
          ['Happy birthday for Sunday.', "Thank you. I'm fifty-nine. I'm told it's the new fifty-eight."],
          ["You'd have liked to hear the flap go.", "Just the once. I've done it for everybody else."]
        ]
      },
      {
        t: "Hang on. This one's for The Postman. That's me.",
        a: [
          [
            'Go on, then. Open it.',
            "I can't open post in the street. I'd have to report myself. It's got to go back, get sorted, and come out again with me."
          ],
          ["You'll have to deliver it.", "I will. I'll do it properly, as well. Through the door, and no peeping."]
        ]
      },
      {
        t: 'It came! I put it through my own door at ten past eleven. Then I had to go and do the rest of the street as if nothing had happened.',
        a: [
          ['Did you like it?', "I've read it four times. I know what it says by now. I just like it."],
          ['Where is it?', "On the mantelpiece. My wife's moved the clock."]
        ]
      },
      {
        t: "My wife told her sister about that card, and her sister told everybody. I've had six since. The flap never stops.",
        a: [
          ['Should we tell them to stop?', "Don't you dare."],
          ["How's the bag?", "Heavier. I don't mind. Some of it's mine."]
        ]
      }
    ],
    take: {
      one: ["Just the one to go? I'll keep it flat.", "One card. That's one person's morning sorted out."],
      some: [
        "{n} cards. Somebody's been busy with the stickers.",
        "{n} to go. They'll have them by tomorrow, if the van starts."
      ],
      lots: ["{n} of them! I'm going to need the big bag."]
    },
    here: {
      letter: ["There's a letter for you.", "This one's for you. Proper ink, that."],
      card: ["There's a card here for you.", "It's a card. You can always tell, because they don't bend."],
      parcel: ["There's a parcel. I haven't shaken it, but I've thought about it.", "This one's a parcel. It rustles."],
      home: ["There's one here with paw prints on the back. That'll be one of yours, writing home."],
      wear: ["There's a parcel of clothes. It says so on the side, so I've not been nosy."],
      more: ["There's a few bits for you today.", "You've done well today. Hold your arms out."]
    },
    bye: [
      'Right. Forty-one more doors.',
      'Mind how you go.',
      "I'll see you when I see you.",
      "That's me. Say hello to them all.",
      "I'd better get on. That dog'll be wondering where I am.",
      "See you, then. I'll shut the gate. I always shut the gate."
    ],
    /* what you owe him a card for, once he's told you it was his birthday, and what goes inside it */
    gave: 'thirty-one years of post',
    ty: "Thank you for all of it, rain or shine. This one's for you, and nobody else is allowed to open it."
  };

  /* what comes in the post. from: who it's from ({who} is somebody you've sent a card to). f, c: the picture on a card, and its colour.
     n: what's in the parcel, and ty: what goes in your card to say thank you for it.
     s: supplies. cash: money. you: it does you good */
  D.POST = [
    {
      k: 'letter',
      from: "Rosie, who's seven",
      t: "I've been saving up for the rabbits. I've got £2 and a button. You can have the button as well.",
      cash: 2,
      n: '£2 and a button',
      ty: "Thank you for the £2. We've kept the button, and it's our best one."
    },
    {
      k: 'letter',
      from: 'The library',
      t: 'You\'ve got a book out called "How to Relax". It was due back in the spring. We hope that means it\'s working.'
    },
    {
      k: 'letter',
      from: 'Number 40',
      t: "We keep getting your post by mistake. We've started to look forward to it. Could you get a bit more?"
    },
    {
      k: 'letter',
      from: 'The choir',
      t: "We've been told that one of your rabbits thumps when we practise. We'd like to know which song."
    },
    {
      k: 'letter',
      from: 'The window cleaner',
      t: "I can see over your hedge from the top of my ladder. I'm not being nosy. I just wanted to say they look like they're having a nice time."
    },
    {
      k: 'letter',
      pal: 1,
      from: '{who}',
      t: "Thank you for the thank-you card. I wasn't sure if you're meant to say thank you for one of those, so I've written to check."
    },
    {
      k: 'letter',
      from: 'Class 3',
      t: "We've each written down one thing we know. Rabbits like hay. Rabbits can nearly see behind them. Rabbits' teeth never stop growing. Miss Khan's got a cold."
    },
    {
      k: 'letter',
      from: 'A man on a train',
      t: "I asked the lady next to me why she had hay in her hair. She told me, for an hour and a half. Here's £5.",
      cash: 5,
      n: '£5 from a train',
      ty: "Thank you for the £5, and for listening. She'll be on the 8.15 again tomorrow."
    },
    {
      k: 'letter',
      from: 'Mr Bell',
      t: "I'm writing to say that there's nothing to report. I like getting a letter, so I thought you might."
    },
    {
      k: 'card',
      from: 'Fern',
      f: 'rab',
      c: 3,
      t: "I made this! It's a rabbit. If you turn it upside down it's a boat."
    },
    { k: 'card', pal: 1, from: '{who}', f: 'heart', c: 5, t: "Your card's on the fridge. The gas bill's had to move." },
    {
      k: 'card',
      from: 'The bus driver',
      f: 'words',
      c: 0,
      t: 'I saw your poster on the back of a bus, and missed my turning. I was driving the bus behind it.'
    },
    {
      k: 'card',
      from: 'Gary',
      f: 'flower',
      c: 1,
      t: 'On holiday. Weather all right. Saw a rabbit on the beach and thought of you. It was a dog.'
    },
    {
      k: 'card',
      from: 'The café',
      f: 'heart',
      c: 3,
      t: "You left a glove here in March. We've called it Kevin. He's doing well."
    },
    {
      k: 'card',
      from: 'The quiz team',
      f: 'carrot',
      c: 2,
      t: "We came second. It was the one about how many toes a rabbit's got. We'd all like to know now."
    },
    {
      k: 'card',
      from: 'Mrs Smith',
      f: 'flower',
      c: 4,
      t: "It's nobody's birthday. I had one card left in the box, and I wanted the box."
    },
    {
      k: 'card',
      from: 'Mrs Chen',
      f: 'words',
      c: 2,
      t: "This is to say well done. I'm not saying what for. You'll know."
    },
    {
      k: 'card',
      from: 'Number 12',
      f: 'carrot',
      c: 1,
      t: "I can hear the chewing from my garden. It's very soothing. Please don't stop."
    },
    {
      k: 'parcel',
      from: 'Mrs Ode',
      n: 'a parcel of hay',
      s: ['hay', 8],
      t: 'The man at the counter asked me what was in it. I said hay. He asked me again.',
      ty: 'Thank you for the hay. It came all that way in a van, and it was gone by teatime.'
    },
    {
      k: 'parcel',
      from: 'Mr Lund',
      n: 'a sack of paper litter',
      s: ['litter', 10],
      t: "It's heavier than it looks. I do hope your postman's had his breakfast.",
      ty: "Thank you for the litter. The postman had to sit down, but he's fine now."
    },
    {
      k: 'parcel',
      from: 'Fern',
      n: 'a bunch of parsley',
      s: ['greens', 6],
      t: "It's off my windowsill! There was more of it, but I got hungry.",
      ty: 'Thank you for the parsley. Your windowsill must look very bare.'
    },
    {
      k: 'parcel',
      from: 'The bakery',
      n: 'a tin of flapjacks',
      you: 14,
      t: "These are for you, and not for the rabbits. We know what you're like.",
      ty: "Thank you for the flapjacks. We did what we were told, and didn't share."
    },
    {
      k: 'parcel',
      from: 'Mrs Chen',
      n: 'a bag of pellets',
      s: ['pellets', 8],
      t: "They had them by the till. I only went in for milk. I've still got no milk.",
      ty: 'Thank you for the pellets. We hope you got your milk.'
    },
    {
      k: 'parcel',
      from: 'The family at the top',
      n: 'a jar full of coins',
      cash: 9,
      t: "It's our swear jar. We've had the builders in.",
      ty: 'Thank you for the jar. Our best wishes to the builders.'
    },
    {
      k: 'parcel',
      pal: 1,
      from: '{who}',
      n: 'a box of hay',
      s: ['hay', 8],
      t: "You sent me a card, so I've sent you some hay. Don't send me a card for the hay, or we'll be here all year."
    },
    {
      k: 'parcel',
      from: 'The sorting office',
      n: 'a parcel with no name on it',
      s: ['hay', 6],
      t: "This has been on our shelf for a month. It says RABBITS on the side, so we've had a guess. It smells of hay.",
      ty: 'Thank you for guessing. It was hay. It was very good hay.'
    }
  ];
})(globalThis.LD);
