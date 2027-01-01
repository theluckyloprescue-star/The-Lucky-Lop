/* The story, chapter by chapter: who turns up, what they say, and everything you can say back.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back.
   small: small print under an answer, for what it costs or does. A line inside [0, '...'] is the storyteller.
   last: what they go on to say, whatever you said. end: one last line from the storyteller
   ask: 1 is a question. They answer it, and you still have to choose. mind: who remembers it, and what for: those words are in people/.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* she's already helping, in a new rescue */
  const rota = tone => g => (g.beats.hand ? D.TONE[tone] : 'Opens Helpers on the computer');
  /* the floor, the shelves, the light and the quiet corner: they're there, or they're on their way */
  const shedDone = g => !!((g.own || {}).fitout || (g.build || []).some(b => b.k === 'fitout'));
  /* ---------- halfway through the Fourteen ----------
     how many are out, and what's left to do. It's all read off the rescue on the day, so she never says anything that isn't true */
  const N = [
      'no',
      'one',
      'two',
      'three',
      'four',
      'five',
      'six',
      'seven',
      'eight',
      'nine',
      'ten',
      'eleven',
      'twelve',
      'thirteen',
      'fourteen',
      'fifteen'
    ],
    cap = t => t[0].toUpperCase() + t.slice(1),
    /* the day the house is sold, the way you'd say it */
    sold = (g, S) => {
      const n = g.big.by - g.day;
      return n < 1
        ? 'today'
        : n < 2
          ? 'tomorrow'
          : n < 7
            ? 'on ' + S.dayName(g.big.by)
            : n === 7
              ? 'a week today'
              : `in ${N[n] || n} days`;
    },
    outSoFar = g => {
      const { left, lost = 0 } = g.big,
        n = N[(7 - left - lost) * 2];
      if (left)
        return `${cap(n)} of them out of that house now, love. I counted them up on my way over, and then I counted them up again, because I'd enjoyed it.`;
      return lost
        ? `That house is empty, love. We got ${n} of them out, and other rescues had the rest. They've all got somewhere warm tonight, and that's what matters.`
        : "All fourteen, love. Every last one of them's out of that house. I went and told my husband, and then I went back and told him again.";
    },
    stillToDo = (g, S) => {
      const need = Object.fromEntries(S.goals(g).map(x => [x.id, x.n - x.have])),
        l = [];
      if (need.big > 0)
        l.push(
          `${cap(N[need.big])} more ${need.big > 1 ? 'pairs' : 'pair'} to fetch, and that house is sold ${sold(g, S)}. So them first.`
        );
      if (need.foster > 0)
        l.push(
          `${cap(N[need.foster])} more foster ${need.foster > 1 ? 'homes' : 'home'}. I'd do it myself, but my husband's only just got used to me.`
        );
      if (need.homes > 0)
        l.push(
          need.homes > 1
            ? `${cap(N[need.homes])} more good homes. That's ${N[need.homes]} more cars at that gate, and me crying at every one of them.`
            : "One more good home. That's one more car at that gate, and me crying at it."
        );
      return l.length
        ? [...l, "And then it's Rebecca, having a look round. That's it. That's the whole list."]
        : [
            "There's only one thing on it, love, and it's Rebecca, having a look round. You can ask her whenever you like."
          ];
    };
  /* what each one waits for. There's meant to be a mix: some wait for a day to come round (from, after, cd, season), some for your level (lv), some for
     something you've built, bought or made room for (own, free, room), and some for something you've done (homes, orders, help, dave, shop and so on) */
  D.BEATS = [
    /* ---------- chapter 1 ---------- */
    {
      id: 'brenda',
      from: 3,
      who: 'brenda',
      title: 'Somebody from number nine',
      why: "She's been watching from her landing",
      say: [
        'Only you, is it? All these rabbits, and only you?',
        "I'm Brenda. I'm at number nine. I've been watching you off my landing for three days, and I can't stand it any longer.",
        'What are you doing for money, love?'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I've got a jar.",
          them: [[0, 'She picks it up, and gives it a shake.'], "That's not a jar, love. That's a maraca."]
        },
        {
          tone: 'funny',
          you: 'Three days? You could have brought a chair.',
          them: ["There's a chair on the landing already. And a flask.", "And I've not forgotten what I asked you."]
        },
        {
          tone: 'blunt',
          you: 'I can manage.',
          them: [
            'I can see that.',
            [0, 'She takes a piece of hay out of your ear, has a look at it, and gives it back to you.']
          ],
          fx: { mind: { brenda: ['manage', 12] } }
        }
      ],
      last: [
        "Everybody round here's got a shed full of things they'd pay somebody to take away. So you ask for them, and you sell them on BunBay.",
        "I sold my husband's golf clubs on there. He thinks it was squirrels."
      ],
      end: "You can ask people for things to sell now. It's on Thump, on the computer."
    },
    {
      id: 'appeal',
      from: 5,
      need: ['brenda'],
      who: 'brenda',
      title: 'The shed appeal',
      /* or you've already bought all that by the time she comes round */
      why: g =>
        shedDone(g)
          ? 'The shed looks lovely, and rabbits keep needing you'
          : 'The shed is bare inside, and rabbits keep needing you',
      say: g => [
        ...(shedDone(g)
          ? [
              "I had a list for that shed, love. It was mostly the word 'draught'. Then I walked in, and you'd done the lot.",
              "So I've started another list. There's always the next thing. Usually it's hay."
            ]
          : [
              "I've had a good look round that shed, love, and I've made you a list. It's mostly the word 'draught'.",
              'It wants a floor, some shelves and a light. And somewhere quiet for the new ones, away from everybody.'
            ]),
        'People round here would chip in, you know. You only have to ask.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Go on, then. Where do I start?',
          small: 'Raise money on the computer',
          them: ['On the computer. I turned it on for you. Then it made a noise, so I turned it off again.'],
          fx: 'fund'
        },
        {
          tone: 'blunt',
          you: "I don't like asking people for money.",
          small: "It'll be there when you're ready",
          them: g => [
            shedDone(g)
              ? "Nobody does. That's why you ask them for hay."
              : "Nobody does. That's why you ask them for a floor."
          ]
        },
        { ask: 1, tone: 'nosy', you: 'What else is on the list?', them: ["A bigger kettle. That one's more for me."] }
      ],
      end: 'Fundraising is on the computer now.'
    },
    {
      id: 'keith',
      from: 8,
      need: ['brenda'],
      who: 'keith',
      title: 'A man is looking at your muck',
      why: 'He can smell it from the allotment, and approves',
      say: [
        "Don't mind me. I'm Keith. I'm only having a look at your muck heap.",
        "That's quality, that is. I've got the allotment over the lane, and my courgettes have had a very hard year.",
        "You're not using it, are you?"
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Help yourself. Take the lot.',
          them: [
            "You don't know what you've just done. I could win something with this.",
            [0, 'He goes off with a full barrow, whistling.']
          ],
          fx: { mind: { keith: ['muck', 10] } }
        },
        {
          tone: 'funny',
          you: "What's it worth?",
          them: ['Courgettes.', [0, 'You can tell from his face that he thinks this is a very good offer.']],
          fx: { mind: { keith: ['muck', 10] } }
        },
        {
          tone: 'blunt',
          you: "It's only rabbit poo.",
          them: ["Only! Don't let them hear you.", [0, 'He covers it with his coat, and wheels it away.']],
          fx: { mind: { keith: ['only', 10] } }
        }
      ],
      last: [
        [0, "Ten minutes later he's back, with an empty barrow and a biscuit tin."],
        "Fair's fair. That's carrots, greens and a few herbs. Don't rattle it. They've only just settled down.",
        [0, 'He picks up a bit of your soil, smells it, and puts it in his top pocket.'],
        "That's good soil, that. It's wasted on grass."
      ],
      end: "He's marked you out a vegetable patch in the yard, with four sticks and some string. Dig it over, and you can sow something."
    },
    {
      id: 'celeb',
      from: 9,
      own: 'fitout',
      who: 'celeb',
      title: 'A celebrity opens the shed',
      why: 'Your fit-out is finished, and Brenda wrote to him',
      say: [
        "Hello, hello! Rex Dazzle, off the telly. It's mostly mornings.",
        "Your friend Brenda wrote to me. It was eleven pages, with a pressed flower. So I've come to open your, er. Sorry, is it a cupboard?"
      ],
      opts: [
        {
          tone: 'kind',
          you: "It's a shed. Here are the scissors.",
          small: '6 new supporters',
          them: [
            'A shed! Marvellous. I opened a car park on Tuesday, and this smells much nicer.',
            [0, 'He cuts the ribbon.'],
            'I now declare this shed a shed!'
          ],
          fx: 'celebA'
        },
        {
          tone: 'funny',
          you: 'It can be whatever you want it to be, Rex.',
          small: '6 new supporters',
          them: [
            "Do you know, nobody's ever said that to me before.",
            [0, 'He has to be reminded about the ribbon.'],
            'I declare this whatever-it-is open!'
          ],
          fx: 'celebA'
        },
        {
          tone: 'blunt',
          you: "It's a shed. Rabbits can see nearly all the way round, you know.",
          small: '6 new supporters, 1 goodwill',
          them: [
            'Can they? So that one saw me come in.',
            "Oh, no. It'll have seen my bald patch.",
            [0, 'He cuts the ribbon with one hand on the back of his head.']
          ],
          fx: 'celebB'
        }
      ],
      end: ''
    },
    {
      id: 'clover',
      from: 10,
      who: 'vet',
      free: 1,
      title: 'A surprise litter',
      why: 'Clover was already expecting when she was found',
      say: [
        'This is Clover. Somebody found her in the corner of a field, and carried her into the surgery in a hat.',
        "She's very well. She's also very pregnant. You'll have babies by the weekend.",
        "I could have rung you, but I thought you'd better hear it from my face."
      ],
      opts: [
        {
          tone: 'kind',
          you: "She can have the quietest pen we've got.",
          small: 'Uses one pen for about 8 days',
          them: [
            "Good. Lots of hay, and don't keep peeping. She'll only feed them for a few minutes a day, and that's normal. People ring me up about it in tears."
          ],
          fx: 'cloverA'
        },
        {
          tone: 'blunt',
          you: "I haven't got the room to do that properly.",
          small: 'Mum and babies go to a foster home',
          them: ['Then that was the right answer. I know a lady with a utility room, and nobody ever goes in it.'],
          fx: 'cloverB'
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'What would I have to do?',
          them: ['Not a lot. She does it all. You carry the hay, and you panic quietly.']
        }
      ],
      end: ''
    },
    {
      id: 'farmer',
      from: 12,
      orders: 2,
      who: 'farmer',
      title: 'The man who grows the hay',
      why: 'You buy enough hay now to be worth a visit',
      say: ["You're the one who keeps buying my hay.", 'I thought I might come and see where it goes.'],
      opts: [
        {
          tone: 'kind',
          you: "Come in. I'll show you.",
          them: [[0, 'He looks at every rabbit, one at a time, and nods to each of them.'], 'Good.']
        },
        {
          tone: 'funny',
          you: 'It goes in at the front end.',
          them: [
            [0, 'He thinks about it.'],
            "I've a field that wants the other end.",
            [0, "You're nearly sure that was a joke."]
          ],
          fx: { mind: { farmer: ['front', 9] } }
        },
        { ask: 1, tone: 'nosy', you: 'Have you got any rabbits yourself?', them: ['Had one. He ran the farm.'] }
      ],
      /* the sign's only for land that isn't yours yet */
      last: (g, S) =>
        S.landStage(g, 'meadow') < 0
          ? [
              [0, 'He goes back to the tractor, and comes back with a post, a hammer and a sign.'],
              "That field next door's mine. The wife wrote the sign. I'd have put 'Field'.",
              "Find a few of them a home first. Then I'll see about the gate."
            ]
          : [],
      end: 'You can repeat your last order in one press now.'
    },
    {
      id: 'seeds',
      after: ['keith', 5],
      who: 'keith',
      title: 'Keith brings seedlings',
      why: 'You gave him the muck, and his courgettes are enormous',
      say: [
        "Here you are. That's basil, parsley and mint. They can eat all of it.",
        "I grew them in your muck, so they're half yours. I'd have brought you a courgette, but it won't fit through the gate."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Thanks, Keith. Where do I put them?',
          them: ['In a bed. A few planks and some good soil. You can get one out of the catalogue.']
        },
        { tone: 'funny', you: 'How big is it?', them: ["My grandson's been riding it."] },
        {
          tone: 'blunt',
          you: 'I can kill any plant you give me.',
          them: [
            "Not these, you won't. You just give them a drink, and leave them alone. It's how I got through school."
          ]
        }
      ],
      end: 'The greens bed is in the upgrades catalogue.'
    },
    {
      id: 'biscuit',
      from: 13,
      room: 1,
      homes: 1,
      who: 'walker',
      title: 'Asleep in a wheelbarrow',
      why: 'The dog walker who found Nutmeg looks out for rabbits now',
      /* you've been told Femi's name by now, and Femi might be helping */
      met: [
        'femi',
        {
          who: 'femi',
          why: 'Femi looks out for rabbits now',
          say: [
            "It's only me. I've not come on my own, though.",
            'I found this one asleep in a wheelbarrow, round the back of the post office. Nobody knows whose he is.',
            "I didn't like to wake him up, so I've brought the wheelbarrow."
          ]
        }
      ],
      say: [
        "It's only me again. From the car park.",
        'I found this one asleep in a wheelbarrow, round the back of the post office. Nobody knows whose he is.',
        "I didn't like to wake him up, so I've brought the wheelbarrow."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Bring him in. Wheelbarrow and all.',
          small: 'He goes in quarantine first',
          them: ["I've been calling him Biscuit. He had half of one on him.", [0, "He doesn't wake up until teatime."]],
          fx: 'biscuit'
        },
        {
          tone: 'funny',
          you: 'Do you go out looking for them?',
          small: 'He goes in quarantine first',
          them: ['No! I just walk about, and there they are. The dogs are as surprised as I am.'],
          fx: 'biscuit'
        }
      ],
      end: ''
    },
    {
      id: 'maureen',
      after: ['home1', 3],
      from: 15,
      who: 'maureen',
      title: 'Maureen brings hay',
      why: 'She knows the first family you helped',
      say: [
        "You're the rabbit people. I'm Maureen, I've got the café.",
        "You found one a home with a girl on my road, and I've heard about nothing else for days. So I've brought you a bale.",
        "I'll drop one off every Saturday. Don't argue with me, duck. It's already out of the car."
      ],
      opts: [
        { tone: 'kind', you: 'Thank you! Are you sure?', them: ['What did I just say about arguing?'] },
        {
          tone: 'nosy',
          you: 'Where does it come from?',
          them: [
            'A field.',
            [0, 'She looks over her shoulder.'],
            "It's my brother's field. He won't miss it, because he never counts."
          ],
          fx: { mind: { maureen: ['field', 8] } }
        },
        {
          tone: 'funny',
          you: 'Is this a bribe?',
          them: ["It's hay, duck. If I wanted to bribe you, I'd have brought a pie."],
          fx: { mind: { maureen: ['bribe', 8] } }
        }
      ],
      end: "There'll be a free bale from Maureen every Saturday."
    },
    {
      id: 'heatwarn',
      /* ahead of anybody else's, or it'd come too late to be any use */
      now: 1,
      from: 19,
      to: 26,
      season: 1,
      who: 'brenda',
      title: 'Hot weather is coming',
      why: 'It is summer, and the forecast says so',
      say: (g, S) => [
        [
          "It's ever so hot, love, and there's more of it coming. My ankles knew before the radio did.",
          "It's going to be ever so hot tomorrow, love. It was on the radio, and my ankles think so too.",
          "It's going to be ever so hot in two days, love. It was on the radio, and my ankles think so too.",
          "It's going to be ever so hot in three days, love. It was on the radio, and my ankles think so too."
        ][
          Math.max(
            0,
            [0, 1, 2, 3].findIndex(n => S.weather(g, g.day + n).k === 'hot')
          )
        ],
        "They can manage the cold, can't they? It's the heat they can't be doing with, in all that fur."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'What will they need?',
          small: 'See what helps',
          them: ["I'll fill some bottles and put them in my freezer. The peas can come out. Keith can have the peas."],
          fx: 'heat'
        }
      ],
      end: ''
    },
    {
      id: 'conserv',
      after: ['heatwarn', 2],
      who: 'brenda',
      title: 'Brenda offers her conservatory',
      why: 'She wants to help in the heat',
      say: [
        "I've had an idea, love. They can all come and sit in my conservatory!",
        "It's lovely in there. It's nothing but glass."
      ],
      opts: [
        {
          tone: 'kind',
          you: "That's so kind. I think they'd cook, though.",
          them: [
            'Oh! Would they?',
            [0, 'She thinks about it.'],
            "My tomatoes do go mad in there. No, you're right. Leave them where they are."
          ],
          fx: { mind: { brenda: 'oven' } }
        },
        {
          tone: 'funny',
          you: 'What temperature, and for how long?',
          them: [
            "Oh, you're awful. It's a conservatory, not an oven.",
            [0, 'She stops.'],
            "Oh, no. It is, though, isn't it?"
          ],
          fx: { mind: { brenda: 'oven' } }
        },
        {
          tone: 'blunt',
          you: "It's far too hot for rabbits in there.",
          them: ["Right you are. I'll put the washing in there, then, same as usual."],
          fx: { mind: { brenda: 'oven' } }
        }
      ],
      end: ''
    },
    {
      id: 'letter1',
      after: ['home1', 9],
      who: 'letter',
      title: 'The first letter',
      why: 'Your first rabbit has settled in',
      say: [],
      opts: [['Pin it up', '3 new supporters', 'letter1']],
      end: ''
    },

    /* ---------- chapter 2. cd: how many days since the chapter began ---------- */
    {
      id: 'rota',
      ch: 2,
      cd: 0,
      need: ['brenda'],
      who: 'brenda',
      title: 'Brenda has made a rota',
      why: 'There is more work here now than one person can do',
      say: [
        "I've done us a rota, love. I've had it laminated, so there's no going back.",
        "There's more to do here now than one person can manage, even you. Tell people what you want them on. They like being asked, and they can't stand guessing."
      ],
      opts: [
        {
          tone: 'kind',
          you: "That's brilliant. Show me.",
          small: rota('kind'),
          them: ["It's on the wall, and it's on the computer. I'm on it three times. I ran out of people."],
          fx: { join: 'brenda' }
        },
        {
          tone: 'funny',
          you: 'When do I get a day off?',
          small: rota('funny'),
          them: ["I did look for one, love. I'll keep looking."],
          fx: { join: 'brenda' }
        },
        {
          tone: 'blunt',
          you: "You've spelled 'Wednesday' wrong.",
          small: rota('blunt'),
          them: ["I've spelled it how you say it. It's laminated now."],
          fx: { join: 'brenda' }
        }
      ],
      end: g => (g.help.length > 1 || g.beats.hand ? '' : 'Helpers is on the computer now.')
    },
    {
      id: 'femi',
      ch: 2,
      lv: 6,
      late: [2, 6],
      need: ['rota'],
      who: 'femi',
      title: 'An early bird',
      why: 'He found Nutmeg, and never stopped asking after her',
      say: [
        "Morning! It's only me. I've been stood out here a bit. I didn't like to ring the bell at ten to six.",
        "I'm up at five with the dogs anyway, so I could do your mornings, if that's any good to you.",
        "I'm Femi, by the way. I've been coming here for weeks, and you've never asked."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'm so sorry, Femi. Yes, please.",
          small: 'Good at mornings and driving',
          them: ["Don't worry about it. It's the dogs' names people remember."],
          fx: { join: 'femi' }
        },
        {
          tone: 'funny',
          you: "You're in my phone as Car Park.",
          small: 'Good at mornings and driving',
          them: ["That's all right. You're in mine as Rabbit Shed."],
          fx: { join: 'femi', mind: { femi: ['carpark', 9] } }
        },
        {
          tone: 'blunt',
          you: "Five o'clock? On purpose?",
          small: 'Good at mornings and driving',
          them: [
            "It's lovely, honestly. There's nobody about. It's just me and the birds, and whatever the dogs are barking at."
          ],
          fx: { join: 'femi' }
        }
      ],
      end: ''
    },
    {
      id: 'friends',
      ch: 2,
      cd: 1,
      singles: 2,
      who: 'vet',
      title: 'Two rabbits and a fence',
      why: 'Two of yours keep sitting either side of the same mesh',
      say: [
        "Have you noticed those two? They've been lying either side of that mesh ever since I got here.",
        "They'd like to be friends, that's what that is. Most rabbits would. You need to get them both neutered first, and then introduce them somewhere that's new to both of them.",
        'After that, you sit there with a cup of tea and worry. It takes as long as it takes.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Show me how.',
          small: 'Opens "Find a friend" on each pen card',
          them: ["Start them further apart than you think. If it looks as if nothing's happening, it's going well."],
          fx: {}
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'What if they fight?',
          them: ["You stop, and you have another go another day. A bit of chasing's normal. Fur flying isn't."]
        },
        {
          tone: 'funny',
          you: "Can't I just pass a note through?",
          small: 'Opens "Find a friend" on each pen card',
          them: ['One of them would eat it, and then the other one would never know.'],
          fx: {}
        }
      ],
      end: 'Friends share a pen, so it makes room as well.'
    },
    {
      id: 'vetpick',
      ch: 2,
      lv: 7,
      late: [2, 10],
      who: 'vet',
      title: 'Round the corner, or in town?',
      why: 'You are a regular now, so it is worth choosing',
      say: [
        "You're in so often that Steph's started leaving a mug out for you.",
        "I do three days round the corner, and two at the rabbit clinic in town. It's the same me. Town's just got all the kit, and better chairs.",
        'Where do you want your notes kept?'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Round the corner, please.',
          small: 'Trips take 1 hour 20. Normal prices',
          them: ["Good. There's nowhere to park there either, but at least you're used to it."],
          fx: { vetAt: 'near' }
        },
        {
          you: 'The one in town.',
          small: '2 hours 40, 10% dearer. Rabbits recover a third faster',
          them: ["You won't be sorry. Your bank might be."],
          fx: { vetAt: 'town' }
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'What would you do?',
          them: ["If it's mostly jabs, stay here. If you want to take on the really poorly ones, come to town."]
        }
      ],
      end: 'You can change once a season, on the computer.'
    },
    {
      id: 'pem1',
      ch: 2,
      cd: 4,
      who: 'pemberton',
      title: 'A complaint',
      why: 'He lives over the wall, and somebody thumps at night',
      say: [
        'Good afternoon. My name is Pemberton. I live on the other side of your wall.',
        'Something over here thumps at night. I do not say that it bangs. It thumps, and it does it with feeling.',
        'I am a very light sleeper.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'm so sorry. I'll put some thick mats down.",
          small: '£18. Quiet at once',
          them: ['That is very good of you.', 'I had prepared for an argument. I shall have to put it away again.'],
          fx: { cash: -18, pem: 1, fix: 1 }
        },
        {
          tone: 'funny',
          you: "Would you like to meet who's doing it?",
          small: '30 minutes. It could go either way',
          them: [
            [0, 'You show him. He bends down, which takes a while, and they look at each other.'],
            'But it is the size of a loaf.',
            'Good afternoon. I am the gentleman from next door.'
          ],
          fx: { min: 30, pem: 2 }
        },
        {
          tone: 'blunt',
          you: 'Sorry about that.',
          small: 'Free. He has heard it before',
          them: ['Thank you. I have quite a collection of those.'],
          fx: { trust: -0.05 }
        }
      ],
      end: "He says he'll be listening."
    },
    {
      id: 'sam2',
      ch: 2,
      cd: 5,
      need: ['sam1'],
      who: 'sam',
      title: 'Sam comes back',
      why: 'You were kind on the phone, when it mattered',
      say: [
        "Hi. It's Sam. I rang you about Bramble and Wilf.",
        "I've got a flat now. And a job, three days a week. So I've got the other four.",
        "I wondered if I could help. It doesn't have to be anything big."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'd love that. Come in.",
          small: 'Good with anyone who is frightened',
          them: [[0, 'It takes a minute. Then the gate opens.'], 'Thanks. I practised that on the bus.'],
          fx: { join: 'sam', mind: { sam: ['bus', 10] } }
        },
        {
          tone: 'funny',
          you: 'Can you lift a biscuit?',
          small: 'Good with anyone who is frightened',
          them: ['I can try.', [0, 'Sam nearly smiles, and comes in.']],
          fx: { join: 'sam' }
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'Do you want to know how they got on?',
          them: [
            "Can I? I didn't like to ask.",
            [0, 'You tell Sam all of it. It takes a while. Sam wants to know everything.']
          ]
        }
      ],
      end: ''
    },
    {
      id: 'keith2',
      ch: 2,
      cd: 5,
      need: ['seeds'],
      own: 'greensbed',
      late: [2, 16],
      who: 'keith',
      title: 'Keith has run out of allotment',
      why: 'His courgettes are finished, and so is his fence',
      say: [
        "That's it. I've finished. There's nothing left to dig. I dug it all, and then I dug it again to be sure.",
        "The wife says I've got to find something to do that isn't in the kitchen. She said it quite slowly.",
        'Have you got a barrow?'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I've got a barrow and a garden. They're all yours.",
          small: 'Good at the garden and mornings',
          them: [
            "You won't regret it.",
            [0, "He's already moved the muck heap. It looks exactly the same. He says it doesn't."]
          ],
          fx: { join: 'keith' }
        },
        {
          tone: 'funny',
          you: 'How do you feel about muck?',
          small: 'Good at the garden and mornings',
          them: ["You know how I feel about muck. I'll get my gloves."],
          fx: { join: 'keith' }
        },
        {
          tone: 'blunt',
          you: 'Only if you stop bringing me courgettes.',
          small: 'Good at the garden and mornings',
          them: ["I can't promise you that.", [0, "He's got one behind his back."]],
          fx: { join: 'keith' }
        }
      ],
      end: ''
    },
    {
      id: 'pem2',
      ch: 2,
      after: ['pem1', 3],
      own: 'gate',
      late: [2, 20],
      who: 'pemberton',
      title: 'There is a cat',
      why: g => (g.own.gate ? 'A cat has found your new fence' : 'A cat keeps sitting on your wall'),
      say: g => [
        g.own.gate
          ? 'There is a cat on your new fence. I should say at once that it is not mine.'
          : 'There is a cat on your wall. I should say at once that it is not mine.',
        'I only mention it because it sits there from nine until four, looking at your rabbits.',
        'If it were mine, it would be called Geoffrey.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Shall I put a chair by the wall? For whoever looks after him.',
          small: '£6. For the cat. And for him',
          them: ['I am sure that would be very welcome. To the cat.'],
          fx: { mind: { pemberton: ['chair', 4] }, cash: -6, pem: 2 }
        },
        {
          you: "I'll put a screen up, so they can't see him.",
          small: '£14. The rabbits relax',
          them: ['Very wise. He will be disappointed.', 'I imagine.'],
          fx: { cash: -14, well: 5, pem: 1 }
        },
        {
          tone: 'blunt',
          you: 'Could you keep Geoffrey indoors?',
          small: 'He will be offended, on behalf of the cat',
          them: ['I have explained that he is not mine.', [0, 'He goes indoors. A minute later, so does the cat.']],
          fx: { mind: { pemberton: ['asked', 4] } }
        }
      ],
      end: ''
    },
    {
      id: 'night1',
      ch: 2,
      lv: 8,
      late: [2, 16],
      help: 2,
      who: 'brenda',
      title: 'The village hall is free',
      why: 'You have enough helpers now to put on a show',
      say: [
        "The village hall's free on Saturday, love, and so is the brass band. They had a wedding, but it's off. I'm not one to gossip. I'll tell you later.",
        "We could have a music night! There's enough of us now to put the chairs out."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Let's do it. Put it in the planner.",
          small: 'It raises more than a stall, and costs more',
          them: ["I won't sing, don't worry. I've been asked not to, in writing."],
          fx: {}
        },
        {
          tone: 'funny',
          you: 'Is Keith going to sing?',
          small: 'It raises more than a stall, and costs more',
          them: ["He'll want to. We'll put him on the door, love, and then we'll shut it."],
          fx: {}
        },
        {
          ask: 1,
          tone: 'nosy',
          you: "Why's the wedding off?",
          them: ['I said later.', [0, 'She looks behind her.'], "It was the cake. That's all I'm saying."]
        }
      ],
      end: 'Music nights are in the fundraising planner.'
    },
    {
      id: 'pem3',
      ch: 2,
      after: ['pem2', 5],
      pem: 2,
      who: 'pemberton',
      title: 'Mr Pemberton brings a chair',
      why: 'He has been listening over the wall. He got interested',
      say: [
        'I have brought my own chair. I do not intend to be in the way.',
        'I was a clerk for forty years, and I can see your filing from my bathroom window.',
        'It has been keeping me awake. I used to think that the thumping was bad.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll find you a desk.",
          small: 'He is good at the phone, notes and the garden',
          them: ['There is no need. I have brought a small one. It is in the lane.'],
          fx: { join: 'pemberton', tro: 'pemb', trust: 0.1 }
        },
        {
          tone: 'funny',
          you: 'What filing?',
          small: 'He is good at the phone, notes and the garden',
          them: ['Precisely.'],
          fx: { join: 'pemberton', tro: 'pemb', trust: 0.1 }
        }
      ],
      end: "The cat's come with him. It still isn't his cat."
    },
    {
      id: 'dave2',
      ch: 2,
      dave: 3,
      who: 'dave',
      title: 'Hutch Dave is at the gate',
      why: 'You answered him kindly, three times',
      say: [
        "I'm Dave. Hutch Dave, off the comments. You were a lot nicer to me than I was to you.",
        'I did what you said. I measured it out on the lawn, three metres by two, and I put him in it.',
        "He ran up and down for an hour. I've had him four years, and I'd never seen him run."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Come in, Dave. I'll show you round.",
          small: 'He builds you a secure run, and stays to help',
          them: [[0, "He's very quiet by the runs, for a loud man."], 'Have you got any wood?'],
          fx: { run: 1, join: 'dave', tro: 'dave', county: 5 }
        },
        {
          tone: 'blunt',
          you: 'Have you told your customers that?',
          small: 'He builds you a secure run, and stays to help',
          them: [
            "No. I'm going to, though. I've got all their addresses.",
            "I'll start with yours. Where do you want a run?"
          ],
          fx: { run: 1, join: 'dave', tro: 'dave', county: 5, mind: { dave: ['letters', 9] } }
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'How many hutches have you sold?',
          them: ["Eleven hundred. I worked it out last night, and I wish I hadn't."]
        }
      ],
      end: "He's changed his name online. He's Run Dave now."
    },

    /* ---------- chapter 3 ---------- */
    {
      id: 'tess',
      lv: 10,
      late: [3, 3],
      need: ['vetpick'],
      who: 'tess',
      title: 'Somebody who knows ears',
      why: 'Rebecca told her about you',
      say: [
        "Hiya, I'm Tess. Rebecca said I could come and practise on you. Not on you. On them.",
        "I'm training to be a vet nurse. I can tell a sore ear from a sulk, about four times out of five."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'When can you start?',
          small: 'Good at health checks',
          them: ["Now? My bus isn't till four, and I've brought my own torch."],
          fx: { join: 'tess' }
        },
        {
          tone: 'funny',
          you: 'What happens the fifth time?',
          small: 'Good at health checks',
          them: ['I say sorry to the rabbit.'],
          fx: { join: 'tess', mind: { tess: ['fifth', 9] } }
        },
        {
          tone: 'nosy',
          you: 'What are my ears like?',
          small: 'Good at health checks',
          them: ["They're fine. I looked when I came in. Sorry, I do it to everybody."],
          fx: { join: 'tess' }
        }
      ],
      end: ''
    },
    {
      id: 'foster1',
      ch: 3,
      cd: 1,
      who: 'robin',
      title: 'Could we borrow one?',
      why: 'Robin came to your stall, and could not stop thinking about it',
      say: [
        "Hi. This might be a stupid question. We came to your stall, and we've talked about it every night since.",
        "We can't have a rabbit for good, because we move about for work. But we're here for a while, and there's a spare room with nothing in it.",
        'Can you borrow one? Is that a thing?'
      ],
      opts: [
        {
          tone: 'kind',
          you: "It is now. It's called fostering.",
          small: "Your first foster home: a pen in somebody's house",
          them: [
            "Oh, thank goodness. I bought a litter tray on the way here. I didn't know how I was going to explain it."
          ],
          fx: { foster: 'calm', n: 'Robin' }
        },
        {
          tone: 'blunt',
          you: "You'd have to give them back, you know.",
          small: "Your first foster home: a pen in somebody's house",
          them: [
            "I know. I've had some practice. I gave my sister's dog back once, and I'd stopped crying by the motorway."
          ],
          fx: { foster: 'calm', n: 'Robin' }
        }
      ],
      end: 'Foster homes are on the computer.'
    },
    {
      id: 'fourteen',
      ch: 3,
      cd: 2,
      who: 'owner',
      title: 'Fourteen',
      why: 'Somebody told him the first two were both boys',
      say: [
        "I don't know how to say this, so I'll just say it. I've got fourteen rabbits.",
        'I had two. The man told me they were both boys. That was in the spring.',
        "I've done my best with them. But I've had to sell the house, and I've got sixteen days."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'm glad you came to us. We'll find the room.",
          small: '7 pairs. Fetch them as you make space',
          them: [
            [0, "He can't say anything for a bit. He shakes your hand, and forgets to let go of it."],
            "They've all got names. I've written you a list."
          ],
          fx: { big: 1 }
        },
        {
          tone: 'blunt',
          you: 'Are the boys and the girls apart now?',
          small: '7 pairs. Fetch them as you make space',
          them: [
            "Since Monday. The girls have got the dining room. I've been having my tea on the stairs.",
            [0, "You tell him that you'll find the room. He has to sit down."]
          ],
          fx: { big: 1 }
        },
        { ask: 1, tone: 'nosy', you: 'Who told you they were boys?', them: ['A man with a van. He seemed very sure.'] }
      ],
      end: '"The Fourteen" is on the computer.'
    },
    {
      id: 'morn',
      ch: 3,
      cd: 3,
      need: ['fourteen'],
      who: 'vet',
      title: 'Rebecca has an idea',
      why: 'Fourteen trips to the vet is too many',
      say: [
        "You can't bring me fourteen rabbits one at a time. You'd be living in my car park, and I've told you about my car park.",
        "I'll come to you instead. I need one morning, some tables, and two people who don't faint."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Could you really do that?',
          small: 'A neutering morning costs £45 a rabbit, not £188',
          them: ["I've done it in a church hall. I did one in a bus once. It's all just tables."],
          fx: {}
        },
        {
          tone: 'funny',
          you: 'What if I faint?',
          small: 'A neutering morning costs £45 a rabbit, not £188',
          them: ['Then faint away from the tables. Steph will step over you.'],
          fx: {}
        }
      ],
      end: "You can book it on Rebecca's page. You can raise money for it, too."
    },
    {
      id: 'foster2',
      ch: 3,
      cd: 5,
      who: 'mum',
      title: 'Up at one in the morning',
      why: 'She read every one of your posts, with a baby on her shoulder',
      say: [
        "Sorry about the baby. He's only quiet if I keep walking.",
        "I've read every single thing you've ever posted. I'm up at one, and at three, and at half past four, so I've had the time.",
        "We've got a spare room, and I'm awake anyway. Could I look after two?"
      ],
      opts: [
        {
          tone: 'kind',
          you: "Haven't you got enough on your plate?",
          small: 'A foster home. Pairs only',
          them: ["They sleep, they eat, and they use a tray. They'd be the easiest thing in the house."],
          fx: { foster: 'pair', n: 'Priya' }
        },
        {
          tone: 'funny',
          you: 'Swap you. Two rabbits for ten minutes with the baby.',
          small: 'A foster home. Pairs only',
          them: [
            [0, "You get the baby. She sits down on a hay bale, and doesn't say anything for ten minutes."],
            "That was the best holiday I've ever had."
          ],
          fx: { foster: 'pair', n: 'Priya' }
        }
      ],
      end: "She's Priya. She sends you a photo at ten past three. Everybody in it is awake."
    },
    {
      id: 'ash',
      lv: 11,
      own: 'hut',
      late: [3, 10],
      need: ['rota'],
      who: 'ash',
      title: 'Ash wants a job',
      why: 'You are busy enough to need somebody every day',
      say: [
        "Hello. I'm Ash. I've brought my CV. It goes on to a second page, because of the bank.",
        "I've done farms as well, and kennels. I'd much rather do rabbits. I'd need paying, though, because of the rent."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'When can you start?',
          small: '£18 a day, on working days. Good at everything',
          them: ["Monday. Or now. I've got my boots in my bag, but I didn't want to look as if I'd assumed."],
          fx: { join: 'ash' }
        },
        {
          tone: 'no',
          you: "I can't afford you yet.",
          small: 'Ash will be on the Helpers page if you change your mind',
          them: ["That's all right. Thank you for just saying so. People normally say they'll ring."],
          fx: { mind: { ash: 'wait' }, join: 'ash' }
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'Why did you leave the bank?',
          them: [
            'My desk was by a window. There was a dog that went past at ten every day, and I noticed it was the best bit.'
          ]
        }
      ],
      end: 'Ash only costs money on the days you give them a job.'
    },
    /* the middle of the chapter: about a fortnight in, with at least half of the Fourteen out, and something still left to do. What they say
       after your answer is said on the bench, with a mug each (cuppa.js), so it waits for a day when you could sit on it */
    {
      id: 'cuppa',
      ch: 3,
      cd: 13,
      c: (g, S) =>
        g.ch === 3 &&
        (g.passed || 0) < 3 &&
        !!g.big &&
        g.big.left < 4 &&
        /* she says how many of them you got out, so it has to have been some */
        7 - g.big.left - (g.big.lost || 0) > 0 &&
        !['rain', 'snow'].includes(S.weather(g).k),
      who: 'brenda',
      title: 'Ten minutes on the bench',
      why: "She's made you a cup of tea",
      say: [
        "I've been watching you go up and down this yard for a fortnight, love, and now my feet hurt.",
        "So I've made two teas. Yours has got sugar in it, and you're having it sat down."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Go on, then. Five minutes.',
          small: "Ten minutes off, and a look at what's left to do",
          them: ["Ten. It's a big mug."],
          fx: { you: 8, mind: { brenda: ['list', 8] } }
        },
        {
          tone: 'funny',
          you: 'Have I got a choice?',
          small: "Ten minutes off, and a look at what's left to do",
          them: ['You have, love. You can have the left end of the bench or the right end.'],
          fx: { you: 8, mind: { brenda: ['list', 8] } }
        },
        {
          tone: 'blunt',
          you: "I haven't got time to sit down.",
          small: "Ten minutes off, and a look at what's left to do",
          them: ["I know you haven't. Budge up."],
          fx: { you: 8, mind: { brenda: ['list', 8] } }
        }
      ],
      last: (g, S) => [
        [0, "Neither of you says anything for a bit. Somebody's eating hay."],
        outSoFar(g),
        "I've done us a list of what's left. There's a lot of rubbing out on it. That's all you, that is.",
        ...stillToDo(g, S),
        [0, 'She folds it up small, and puts it under her mug.'],
        "There. It can't get you under there. Drink your tea."
      ],
      end: "What's left to do is on the big plan as well, in the shed."
    },

    /* ---------- chapter 4 ---------- */
    {
      id: 'known',
      ch: 4,
      cd: 0,
      who: 'vet',
      title: 'What are you known for?',
      why: 'People have started to say "the Lucky Lop will know"',
      say: [
        'People ring me up, and then they say, "I\'ll ask the Lucky Lop, they\'ll know." I was at college for six years.',
        "So what do you want to be best at? You can't be best at all of it. I tried that. I had to have a lie down."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I'll have a think.",
          small: 'Three new buildings in the catalogue. Choose one',
          them: ["Don't think for too long. They're already ringing."],
          fx: {}
        },
        {
          ask: 1,
          tone: 'nosy',
          you: 'What are you best at?',
          them: ["Cats' teeth. Don't tell anybody. They'd all bring me their cats."]
        }
      ],
      end: 'Whatever you build changes who comes to your gate.'
    },
    {
      id: 'pet1',
      ch: 4,
      cd: 1,
      meet: 1,
      who: 'manager',
      title: 'The pet shop',
      why: 'Some of your rabbits started out in his window',
      say: [
        "I run the pet shop in the village. I expect you've been meaning to have a word with me.",
        "People want them, so I sell them. That's what a shop is.",
        "But some of yours were in my window first. I've seen the photos. I don't know what I'm meant to do about it."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Come and say hello to them.',
          small: '1 hour. It starts him thinking',
          them: [
            [0, 'He knows one of them straight away. He even remembers which hutch he sold with it.'],
            'I told them that was a big one.'
          ],
          fx: { min: 60, shop: 20 }
        },
        {
          you: 'Would you put our poster up? "Adopt a rabbit. Buy your hay here."',
          small: '£10',
          them: ['"Buy your hay here." I like that part.'],
          fx: { cash: -10, shop: 14 }
        },
        {
          tone: 'blunt',
          you: 'You could stop selling them.',
          small: 'It would feel good for about a minute',
          them: ["That's easy to say from over here, isn't it?", [0, 'It did feel good, for about a minute.']],
          fx: { shop: 3, trust: -0.1 }
        }
      ],
      end: '"The pet shop" is on the computer.'
    },
    {
      id: 'rex2',
      lv: 13,
      late: [4, 7],
      need: ['celeb'],
      who: 'celeb',
      title: 'Ten seconds on the telly',
      why: 'He opened your shed once. He has been telling people',
      say: [
        "It's me! Rex! I've told everybody about your cupboard.",
        "I've got ten whole minutes on Thursday's show, and you can have ten seconds of it. What do you want to tell the nation?"
      ],
      opts: [
        {
          tone: 'kind',
          you: 'A rabbit needs three metres by two metres.',
          small: '6 supporters, and the whole county hears it',
          them: ["Three by two. Good grief. I've had smaller dressing rooms."],
          fx: { S: 6, county: 7, shop: 8 }
        },
        {
          you: 'Just the phone number, please.',
          small: '18 new supporters',
          them: ["I'll say it slowly. My mother likes to write them down."],
          fx: { S: 18 }
        },
        {
          tone: 'funny',
          you: 'Nothing. Hold up a photo of Ivy.',
          small: '12 supporters, and a lot of trust',
          them: [[0, 'He holds it up for the whole ten seconds, and cries a bit. He says it was the lights.']],
          fx: { S: 12, trust: 0.25 }
        }
      ],
      end: ''
    },
    {
      id: 'pet2',
      ch: 4,
      shop: 50,
      need: ['pet1'],
      who: 'manager',
      title: 'He has been thinking',
      why: 'Half of his customers have asked him about you',
      say: [
        "You've done for me, you have. Half my customers want to talk about you. The other half want to talk about hutches.",
        "Say I did stop. What would I put in the window? It's a big window."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Hay and tunnels, and photos of ours who need a home.',
          small: 'He sells things for rabbits, not rabbits',
          them: [
            "There's more money in tunnels, you know. I did the sums. Then I did them again, because I was annoyed."
          ],
          fx: { shop: 20 }
        },
        {
          tone: 'funny',
          you: 'A nice plant.',
          small: 'Not ivy',
          them: ['What sort of plant?', [0, 'You talk about plants for a while. It seems to do him good.']],
          fx: { shop: 10 }
        },
        {
          tone: 'blunt',
          you: "That's up to you.",
          small: 'It is, to be fair',
          them: ['Yeah. It is.', [0, 'He goes off to measure it.']],
          fx: {}
        }
      ],
      end: ''
    },
    {
      id: 'pet3',
      ch: 4,
      shop: 100,
      need: ['pet1'],
      who: 'manager',
      title: 'The window is empty',
      why: 'Enough people asked him to stop, so he did',
      say: [
        "I've done it. I've stopped. It's all tunnels now. I keep going outside to have a look.",
        "There are two left, and they're not for sale. I've gone right off it.",
        'Could they come to you, please?'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Of course they can.',
          small: 'A pair. Needs the quarantine pen',
          them: ["I should've asked their names. They haven't got any. I never used to give them any."],
          fx: {
            arr: {
              pair: 1,
              trait: 'chatty',
              trait2: 'shy',
              shop: 1,
              from: 'the last two from the pet shop',
              hearts: 1.5
            },
            tro: 'village',
            county: 12,
            trust: 0.25,
            won: 1
          }
        },
        {
          you: "I know a family who'd foster them.",
          small: 'They go straight there, together',
          them: ["Can I take them round myself? I'd like to see it."],
          fx: { tro: 'village', county: 12, trust: 0.2, won: 1 }
        }
      ],
      end: "There's a poster in his window now, with your phone number on it."
    },

    /* ---------- chapter 5 ---------- */
    {
      id: 'sanct',
      ch: 5,
      cd: 0,
      who: 'brenda',
      title: 'A different sort of plan',
      why: 'She has kept every phone message since the first one',
      say: [
        "I've kept every phone message we've ever had, love. I couldn't tell you why. I had a drawer going spare.",
        "So I've put them all on a map, with pins. And look at that. It's the same six places, with the same few problems, over and over again."
      ],
      opts: [
        {
          tone: 'kind',
          you: "Brenda, that's brilliant.",
          small: 'Each place needs something different',
          them: ["It's just pins, love. I did run out of blue ones."],
          fx: { map: 1 }
        },
        {
          tone: 'funny',
          you: 'Is that my good map?',
          small: 'Each place needs something different',
          them: ['It was.'],
          fx: { map: 1 }
        }
      ],
      end: 'The map is on the computer.'
    },
    {
      id: 'gard',
      ch: 5,
      cd: 2,
      who: 'keith',
      title: 'Keith has drawn something',
      why: 'Ivy sits in the same patch of sun every day at three',
      say: [
        'She sits there every day at three. So I measured it.',
        'It wants a path, some flowers, and a gate she can ignore.'
      ],
      opts: [
        {
          tone: 'kind',
          you: "It's perfect, Keith.",
          small: "Ivy's Garden is in the upgrades catalogue",
          them: ["It's only biro.", [0, 'He\'s spelled "Ivy" right, and "garden" with two Rs.']],
          fx: {}
        },
        {
          tone: 'funny',
          you: "She'll want it bigger.",
          small: "Ivy's Garden is in the upgrades catalogue",
          them: ["I've left room for that."],
          fx: {}
        }
      ],
      end: ''
    },
    {
      id: 'gopen',
      ch: 5,
      own: 'garden',
      who: 'keith',
      title: "Ivy's Garden",
      why: 'It is finished. She knew before you did',
      say: [
        "She's been in already. She's moved a plant.",
        'We put the flowers for her sisters by the good seat. She can see them from there.'
      ],
      opts: [['Go and sit with her', 'For as long as she likes', { you: 40, min: 30, trust: 0.1, tro: 'softie' }]],
      end: 'She moved over. Only a bit. But she did.'
    }
  ];
})(globalThis.LD);
