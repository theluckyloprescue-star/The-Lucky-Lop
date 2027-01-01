/* The strangers who turn up at the gate, and what comes of how you answer them. Each of them comes once.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back.
   A line inside [0, '...'] is the storyteller. ask: 1 is a question: they answer it, and you still have to choose.
   {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his
   The first visit of each is what happens to come up. The ones marked forced only happen because of what you said */
(D => {
  Object.assign(D.PEOPLE, {
    bride: { n: 'A woman with a list', skin: 'c', hair: 'black', top: 'cream', style: 'bun' },
    miss: { n: 'A teacher with a lot of bags', skin: 'a', hair: 'ginger', top: 'green', style: 'short', glasses: 1 },
    lad: { n: 'A lad with something in his coat', skin: 'b', hair: 'brown', top: 'red', style: 'short', kid: 1 },
    gloves: { n: 'A man in gardening gloves', skin: 'a', hair: 'grey', top: 'blue', style: 'bald' },
    filmer: { n: 'Somebody with a phone on a stick', skin: 'd', hair: 'pink', top: 'yellow', style: 'long' },
    abbott: { n: 'A man with a photo', skin: 'c', hair: 'grey', top: 'navy', hat: 'flat', glasses: 1 },
    shoebox: { n: 'A man with a shoebox', skin: 'b', hair: 'black', top: 'green', style: 'curly' },
    coin: { n: 'A girl with a purse', skin: 'c', hair: 'black', top: 'purple', style: 'bun', kid: 1 },
    holiday: {
      n: 'A couple with suitcases',
      skin: 'a',
      hair: 'blonde',
      top: 'yellow',
      style: 'long',
      with: { n: '', skin: 'd', hair: 'black', top: 'red', style: 'short', glasses: 1 }
    }
  });
  D.PEOPLE.class5 = {
    ...D.PEOPLE.miss,
    n: 'Class 5',
    with: { n: '', skin: 'd', hair: 'blonde', top: 'navy', style: 'short', kid: 1 }
  };
  Object.assign(D.GUESTS, {
    confetti: {
      name: 'Confetti',
      sex: 'boy',
      trait: 'zoomy',
      white: 1,
      from: 'bought for one afternoon, for some wedding photos'
    },
    turbo: { name: 'Turbo', sex: 'boy', trait: 'digger', from: "came inside somebody's coat" },
    fluffy: { name: 'Fluffy', sex: 'boy', trait: 'bossy', from: 'left by a man in gardening gloves' },
    biggles: { name: 'Biggles', sex: 'boy', trait: 'chatty', from: 'here for his holidays' }
  });
  /* a man you have met, and the rabbit he already has: [name, skin, hair, top, what they say, how they look, their rabbit] */
  D.FAMILIES.push([
    'Mr Abbott and Poppy',
    'c',
    'grey',
    'navy',
    'She did the picking. I only do the driving.',
    'abbott',
    'Poppy'
  ]);

  /* one of yours who likes people */
  const friendly = g =>
    g.rab
      .filter(
        r =>
          !r.away &&
          !r.q &&
          !r.kits &&
          !r.ill &&
          !r.pair &&
          r.pen &&
          r.pen.length === 1 &&
          !globalThis.Sim.away(r) &&
          r.hearts >= 1
      )
      .sort((a, b) => b.hearts - a.hearts)[0];

  D.TWISTS.push(
    /* ---------- the wedding ---------- */
    {
      id: 'wedding',
      who: 'bride',
      gap: 0,
      carry: 'list',
      title: 'A woman with a list',
      why: "She's got a wedding to sort out",
      c: (g, S) => S.season(g.day) < 2 && g.day > 7,
      say: [
        'Hiya! Do you do rabbits by the hour?',
        "It's for my wedding. I want a white one for the photos, just sat next to the cake.",
        "It's only an hour, and I've got doves as well, so it won't be lonely."
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'What colour are the bridesmaids?',
          them: ['Sage.', 'Why, have you got a green one?']
        },
        {
          tone: 'kind',
          you: "Can I show you what an hour's like for a rabbit?",
          small: 'Kind. Half an hour',
          them: [
            [0, 'You sit her down by the runs. A van goes past, and everybody thumps.'],
            "What's up with them? Are they cross?",
            [0, '"They\'re frightened," you say. "That was only a van."'],
            "There's going to be a disco.",
            [
              0,
              'She crosses something off her list. She looks at it for a bit, and then she crosses off something else.'
            ],
            "The doves are in a box as well, aren't they?"
          ],
          fx: { min: 30, trust: 0.07, county: 1, later: ['wedding_photo', 12], mind: { brenda: ['doves', 5] } }
        },
        {
          tone: 'funny',
          you: 'What if it eats the bouquet?',
          them: [
            "It's silk.",
            [0, "You don't say anything."],
            "My mum's wearing a straw hat.",
            [0, 'She thinks about her mum, and about the hat.'],
            "I'll get a cake topper."
          ],
          fx: { S: 1, later: ['wedding_topper', 13] }
        },
        {
          tone: 'blunt',
          you: "No. They're not props.",
          them: [
            "There's no need to be like that. I did say please.",
            [0, "She didn't."],
            "I'll get one off BunBay, then."
          ],
          fx: { trust: -0.04, later: ['wedding_back', 14] }
        }
      ]
    },
    {
      id: 'wedding_photo',
      forced: 1,
      hush: 1,
      who: 'letter',
      photo: 'wedding',
      title: 'A wedding photo',
      why: 'The woman with the list',
      say: [
        "There isn't one animal in it. You can check.",
        'We put your tin by the cake instead. My uncle thought it was for the disco, so he kept putting money in and asking for songs.'
      ],
      from: 'The bride',
      ps: 'PS. It came to £60. He only got two songs.',
      opts: [['Pin it up', '£60 and 4 new supporters', { cash: 60, S: 4, trust: 0.06 }]]
    },
    {
      id: 'wedding_topper',
      forced: 1,
      hush: 1,
      who: 'letter',
      photo: 'topper',
      title: 'A wedding photo',
      why: 'The woman with the list',
      say: [
        "That's the topper. It's him and me and a rabbit. The rabbit was made of icing.",
        "Mum's hat was fine. It was my uncle who ate the rabbit, and now nobody will sit with him."
      ],
      from: 'The bride',
      ps: "PS. There's £15 in here. It's from him. He feels awful.",
      opts: [['Pin it up', '£15 and 2 new supporters', { cash: 15, S: 2 }]]
    },
    {
      id: 'wedding_back',
      forced: 1,
      hush: 1,
      who: 'bride',
      carry: 1,
      guest: 'confetti',
      title: 'The bride is back',
      why: "She hasn't got a list this time",
      say: g =>
        g.tw.wedding_back
          ? ["It's only me. He's eaten the instructions for a toaster.", 'Have you got room yet?']
          : [
              'You were right, and I was horrible. Can we get that bit over with?',
              "I did get one. He hated it. He hid behind the cake, and then he wasn't behind the cake.",
              "He's called Confetti. I'm still finding it in his fur."
            ],
      opts: [
        {
          tone: 'kind',
          you: "You brought him here. That's the bit that counts.",
          small: 'Needs the quarantine pen',
          them: [
            "Can I come and see him? When he's stopped being cross with me?",
            [0, 'She comes every Sunday. He keeps his back to her for the first two.']
          ],
          fx: {
            guest: { from: 'bought for one afternoon, for some wedding photos', hearts: 0.4, well: 55 },
            trust: 0.05,
            mind: { femi: ['bride', 8] }
          }
        },
        {
          tone: 'funny',
          you: 'Did he catch the bouquet?',
          small: 'Needs the quarantine pen',
          them: ['He ducked.', [0, "She laughs. It's the first time she has since she got here."]],
          fx: {
            guest: { from: 'bought for one afternoon, for some wedding photos', hearts: 0.4, well: 55 },
            S: 1,
            mind: { femi: ['bride', 8] }
          }
        },
        {
          tone: 'blunt',
          you: "I'm not the one you should be saying sorry to.",
          small: 'Needs the quarantine pen',
          them: ['No.', [0, 'She bends down and says it to the carrier. You leave them to it for a minute.']],
          fx: { guest: { from: 'bought for one afternoon, for some wedding photos', hearts: 0.6, well: 55 } }
        },
        {
          when: (g, S) => !S.room1(g),
          you: "I haven't got a pen until the weekend.",
          small: "There's nowhere to put him",
          them: ["He can stop with me till then. He's in the spare room, with all the toasters."],
          fx: { later: ['wedding_back', 4] }
        }
      ]
    },

    /* ---------- Class 5 ---------- */
    {
      id: 'class5',
      who: 'miss',
      gap: 0,
      meet: 1,
      title: 'A teacher with a lot of bags',
      why: 'She would like a rabbit for her class',
      lv: 6,
      c: (g, S) => S.season(g.day) !== 1 && S.wd(g.day) > 0 && S.wd(g.day) < 6,
      say: [
        "Sorry, hi, I'm new. I've got Class 5. Is it you I ask about a class rabbit?",
        "It's for one of them, really. Eli. He hasn't said a word since he started. Not one.",
        'Then last week he drew a rabbit, and it was ever so good.'
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'Can I see it?',
          them: [
            "I've got it here. I've got everything here.",
            [
              0,
              "It's in the fourth bag. It's a lop, asleep, with one ear in its water. He's got the feet exactly right."
            ]
          ]
        },
        {
          tone: 'kind',
          you: 'Bring them here instead. All of them.',
          small: "Kind. They'll come on Thursday",
          them: ['What, all thirty?', [0, "You've already said it, so you nod."], "I'll bring wipes."],
          fx: { trust: 0.05, later: ['class5_visit', 'Thursday'] }
        },
        {
          tone: 'funny',
          you: 'Thirty children? Which one would the rabbit be scared of?',
          them: [
            'Kian.',
            [0, "She doesn't even stop to think."],
            "I love him to bits, but it'd be Kian. I'll ask the head for a fish."
          ],
          fx: { S: 1, county: 0.5, later: ['class5_fish', 9] }
        },
        {
          tone: 'blunt',
          you: "Who'd have it at weekends?",
          them: [
            "Me, I suppose. And half term, and all of August. I've got a flat, and a cat.",
            [0, 'She listens to herself say it.'],
            "I haven't thought this through, have I?"
          ],
          fx: { county: 1, later: ['class5_sticks', 9] }
        },
        {
          tone: 'no',
          you: "A classroom's no place for a rabbit.",
          them: [
            "No. You're right. I just thought it might help him.",
            [0, "She's halfway down the lane before you think of anything better to say."]
          ],
          fx: { county: 0.5, later: ['class5_letters', 4] }
        }
      ]
    },
    {
      id: 'class5_letters',
      forced: 1,
      hush: 1,
      who: 'brenda',
      title: 'Thirty letters',
      why: 'They came in one big envelope',
      say: [
        "You've got thirty letters, love. They're from Class 5, and they all say 'why'.",
        "Well, twenty-nine of them do. This one's just a drawing."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Ask them to come here, then.',
          small: "They'll come on Thursday",
          them: ["I've already written it. It only wants your name on the bottom."],
          fx: { trust: 0.05, later: ['class5_visit', 'Thursday'] }
        },
        {
          tone: 'blunt',
          you: "I'll write back, and tell them why.",
          small: '30 minutes',
          them: [
            [
              0,
              "It takes two goes to get it short enough. A rabbit sleeps through lessons, and wakes up when everybody's gone home."
            ],
            'They\'ve written back, love. It says, "Same as our caretaker."'
          ],
          fx: { min: 30, county: 3, S: 1 }
        },
        {
          tone: 'no',
          you: 'Put them up on the wall.',
          small: 'Say nothing',
          them: [[0, 'The drawing goes in the middle. People keep asking who did it.']],
          fx: { S: 1 }
        }
      ]
    },
    {
      id: 'class5_visit',
      forced: 1,
      hush: 1,
      who: 'class5',
      r: friendly,
      or: 'class5_fish',
      title: 'Class 5 are here',
      why: 'You did say all of them',
      say: [
        "That's everybody. There's twenty-nine, because Kian's got a tummy ache. He's gutted.",
        [0, "They sit along the edge of the grass in one long row. It's very nearly quiet."],
        [0, 'Eli sits at the far end, on his own. After a bit, {n} goes and sits there too.']
      ],
      opts: [
        {
          tone: 'kind',
          you: "Let's all just stay where we are.",
          small: 'Kind. 1 hour',
          them: [
            [0, 'It takes ten minutes. Then {n} puts {p} chin on the end of his shoe.'],
            [0, '"Hello," says Eli.'],
            [0, 'His teacher goes off to look at the hay for a while.']
          ],
          fx: { min: 60, county: 4, S: 5, trust: 0.12, shop: 8, rh: 0.4, mind: { sam: ['eli', 4] } }
        },
        {
          tone: 'funny',
          you: "That's {n}. {S} never says much either.",
          small: 'A joke. 1 hour',
          them: [
            [0, 'Eli looks up at you. Then he looks at {n}.'],
            [0, '"Hello," he tells {h}. It\'s very quiet, but everybody hears it.'],
            "Nobody clap. Please. I'll explain later."
          ],
          fx: { min: 60, county: 4, S: 5, trust: 0.12, shop: 8, rh: 0.4, mind: { sam: ['eli', 4] } }
        }
      ]
    },
    {
      id: 'class5_fish',
      forced: 1,
      hush: 1,
      who: 'letter',
      photo: 'crayon',
      title: 'A letter from Class 5',
      why: 'It has got glitter in it',
      say: [
        "We got a fish. We had a vote, and it's called Kian.",
        'Kian went ever so quiet. Then Eli went up to him and said, "It\'s quite an honour, you know."'
      ],
      from: 'Class 5',
      ps: "PS. That's six words. We counted.",
      opts: [['Pin it up', '2 new supporters', { S: 2, you: 8 }]]
    },
    {
      id: 'class5_sticks',
      forced: 1,
      hush: 1,
      who: 'letter',
      photo: 'crayon',
      title: 'A letter from Class 5',
      why: 'It has got glitter in it',
      say: [
        "We got stick insects. There were six. I don't know how many there are now.",
        'Eli knows. He told me it was forty-one, and that I was leaning on the lid.'
      ],
      from: 'Class 5, and their teacher',
      ps: 'PS. Would you like some stick insects?',
      opts: [['Pin it up', '2 new supporters', { S: 2, you: 8 }]]
    },

    /* ---------- Turbo ---------- */
    {
      id: 'turbo',
      who: 'lad',
      gap: 0,
      carry: 'coat',
      guest: 'turbo',
      title: 'A lad with something in his coat',
      why: 'It keeps moving',
      c: g => g.day > 6,
      say: [
        "Do you take rabbits? This is Turbo. He's really good.",
        "My mum says he's got to be gone by Friday.",
        "Could you have him till I'm eighteen?"
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'What does your mum say about him?',
          them: [
            "That he stinks. And that she's the one who cleans him out, and nobody even asked her.",
            'Then she went and stood in the garden.'
          ]
        },
        {
          tone: 'kind',
          you: "Does your mum know you're here?",
          small: 'Kind. Ring her. 20 minutes',
          them: [
            "She thinks I'm at football.",
            [
              0,
              "You ring her. She's cross, and then she laughs, and then she goes quiet. Between you, you write down who does what, and on which day."
            ],
            "I've got to do the tray? What, every day?",
            [0, 'He looks down his coat.'],
            'All right.'
          ],
          fx: { min: 20, trust: 0.08, county: 1, later: ['turbo_chart', 14] }
        },
        {
          tone: 'funny',
          you: "Eighteen? He'll be wanting driving lessons.",
          small: 'He takes it seriously. Then you ring his mum. 20 minutes',
          them: [
            "He can't reach.",
            [
              0,
              "It turns out his mum thinks he's at football. By the time you've rung her, there's a list, and he's on it every day."
            ],
            'What if I do his tray, and she does mine?'
          ],
          fx: { min: 20, trust: 0.06, S: 1, later: ['turbo_chart', 14] }
        },
        {
          you: "Of course I can. Let's find him a pen.",
          small: 'Needs the quarantine pen',
          them: [
            'Can I come and see him? I can come every day. I can come twice on Saturdays.',
            [0, 'He goes home with his coat undone. He keeps looking inside it.']
          ],
          fx: {
            guest: { from: "came inside somebody's coat", hearts: 2, well: 70 },
            county: 0.5,
            mind: { femi: ['turbo', 7] }
          }
        },
        {
          tone: 'blunt',
          you: "You can't just drop him off, you know.",
          them: [
            "I'm not dropping him off. I'm asking.",
            [0, "He's right. He did ask, and hardly anybody does."],
            "I'll come back on Friday."
          ],
          fx: { later: ['turbo_friday', 'Friday'] }
        }
      ]
    },
    {
      id: 'turbo_friday',
      forced: 1,
      hush: 1,
      who: 'lad',
      carry: 'coat',
      guest: 'turbo',
      title: "It's Friday",
      why: 'He said he would come back',
      say: [
        "You said I can't just drop him off, so I've written it all down.",
        "That's what he eats, and that's where he likes being scratched. That's his blanket. That one's mine, but he can have it."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Shall we ring your mum first?',
          small: 'Kind. 20 minutes',
          them: [
            "You don't have to. She's parked round the corner. She says she's got something in her eye.",
            [0, 'She comes in. It takes two cups of tea and one long list, and Turbo goes home in the front seat.']
          ],
          fx: { min: 20, trust: 0.08, county: 1, later: ['turbo_chart', 14] }
        },
        {
          you: 'Come in, both of you.',
          small: 'Needs the quarantine pen',
          them: [
            [0, "He sorts out the pen himself. He won't be helped with the blanket."],
            "I'll come on Saturday, then. That's tomorrow."
          ],
          fx: {
            guest: { from: "came inside somebody's coat", hearts: 2, well: 70 },
            trust: 0.04,
            mind: { femi: ['turbo', 7] }
          }
        }
      ]
    },
    {
      id: 'turbo_chart',
      forced: 1,
      hush: 1,
      who: 'letter',
      guest: 'turbo',
      photo: 'chart',
      title: 'A chart, on the back of a menu',
      why: 'The lad with the coat',
      say: [
        "This is my chart. The blue's me, and the red's my mum. Look how much blue there is.",
        "She sits on the floor with him every night now. She says she's looking for her earring. She's been looking since Tuesday."
      ],
      from: 'Danny, and Turbo',
      ps: "PS. She doesn't wear earrings.",
      opts: [['Pin it up', '3 new supporters', { S: 3, trust: 0.06, you: 10, gone: 1 }]]
    },

    /* ---------- Fluffy ---------- */
    {
      id: 'fluffy',
      who: 'gloves',
      gap: 0,
      meet: 1,
      carry: 1,
      guest: 'fluffy',
      title: 'A man in gardening gloves',
      why: "He isn't here about the garden",
      own: 'greensbed',
      say: [
        "I need you to take this one. He's got me here, here and here.",
        [0, "He shows you. They're good ones."],
        "I can't even put his dinner down without these on."
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: "What's he called?",
          them: ['Fluffy.', "We'd named him before we'd met him properly."]
        },
        {
          tone: 'kind',
          you: 'Put him down on the grass, and come and sit with me.',
          small: 'Kind. 40 minutes',
          them: [
            [
              0,
              "Nothing happens for half an hour, except to a daisy. Then Fluffy comes over, and sits on the man's foot."
            ],
            'What do I do?',
            [
              0,
              '"That," you say. "You\'re doing it." It turns out they\'ve always picked him up from above, and that\'s how a hawk does it.'
            ],
            "I've been a hawk.",
            [0, 'He carries him back to the car, very low down.']
          ],
          fx: { min: 40, trust: 0.08, county: 1, later: ['fluffy_card', 12] }
        },
        {
          tone: 'funny',
          you: 'Have you tried saying please?',
          them: [
            'To a rabbit?',
            [0, 'You show him. You get down on the floor, and wait to be asked. It looks ridiculous, and it works.'],
            "That's how my wife got me to do the gutters."
          ],
          fx: { S: 1, county: 1, later: ['fluffy_card', 14] }
        },
        {
          tone: 'blunt',
          you: "Rabbits don't bite for fun. What are you doing to him?",
          them: [
            "Feeding him! That's all I've ever done to him!",
            [0, 'He puts the carrier down on the path, and takes a step back.'],
            'You find out, then.'
          ],
          fx: {
            trust: -0.04,
            guest: { from: 'left by a man in gardening gloves', hearts: 0.2, well: 66 },
            mind: { keith: ['gloves', 6] }
          }
        },
        {
          tone: 'no',
          you: "I can't take a biter.",
          them: [
            "No. That's what they all say.",
            [0, 'He carries him back to the car with his arms straight out, as if he might go off.']
          ],
          fx: { later: ['fluffy_ad', 3] }
        }
      ]
    },
    {
      id: 'fluffy_ad',
      forced: 1,
      hush: 1,
      who: 'brenda',
      guest: 'fluffy',
      title: 'An advert',
      why: "She's been on BunBay again",
      say: [
        'Here, love. Is this that one with the gloves?',
        '"Free to good home. Bites."',
        [0, "There's a photo. You can see the tips of two gloves in it."]
      ],
      opts: [
        {
          tone: 'kind',
          you: "Ring him. Tell him I'll have Fluffy.",
          small: 'Needs the quarantine pen',
          them: ["I already did, love. He's in the lane."],
          fx: {
            guest: { from: 'advertised online as "Free to good home. Bites."', hearts: 0.2, well: 60 },
            trust: 0.05,
            mind: { keith: ['gloves', 6] }
          }
        },
        {
          you: 'Ring him, and tell him to sit on the floor.',
          small: '15 minutes',
          them: ['On the floor, love? All right.', [0, "It's a long call. By the end of it, the advert's gone."]],
          fx: { min: 15, county: 1, later: ['fluffy_card', 10] }
        },
        {
          tone: 'no',
          you: 'Somebody will have him.',
          them: [[0, "Somebody does. The advert's gone by teatime. You never find out who."]],
          fx: { trust: -0.06, you: -6, gone: 1, mind: { brenda: ['advert', 9] } }
        }
      ]
    },
    {
      id: 'fluffy_card',
      forced: 1,
      hush: 1,
      who: 'letter',
      guest: 'fluffy',
      title: 'A letter about Fluffy',
      why: 'The man in the gardening gloves',
      say: [
        "He hasn't bitten anybody since, and we've had my brother round.",
        "He gets up on the settee when the football's on. He doesn't mind who wins. I wish I could be like that."
      ],
      from: "Fluffy's dad",
      ps: 'PS. The gloves are for the garden again.',
      opts: [['Pin it up', '3 new supporters', { S: 3, trust: 0.05, gone: 1 }]]
    },

    /* ---------- the film ---------- */
    {
      id: 'film',
      who: 'filmer',
      gap: 0,
      meet: 1,
      carry: 'stick',
      r: friendly,
      title: 'Somebody with a phone on a stick',
      why: "They're filming the gate",
      lv: 5,
      c: g => (g.posts || 0) >= 1,
      say: [
        "Hiya, everybody, so I'm here at the, er. Hang on. I'll do that again.",
        "It's for Thump. I just need one of them to do something. Anything."
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'What do you normally film?',
          them: ['Me, opening boxes.', "It does really well. I don't know why either."]
        },
        {
          tone: 'kind',
          you: "Film from out here. They'll come to you.",
          small: 'Kind. 20 minutes',
          them: [
            [0, 'Nothing happens for nineteen minutes. Then {n} yawns.'],
            'Did you see that? Did you see {p} tongue?',
            [0, 'They watch it back four times, standing in the lane. They forget to say goodbye.']
          ],
          fx: { min: 20, trust: 0.04, later: ['film_yawn', 6] }
        },
        {
          when: g => !!g.beats.keith,
          tone: 'funny',
          you: 'You could film Keith.',
          them: [
            [0, 'Keith explains compost for forty minutes. Twice, he goes to get more to show them.'],
            'This is gold.',
            [0, '"It\'s muck," says Keith.']
          ],
          fx: { S: 3, mind: { keith: ['film', 5] } }
        },
        {
          tone: 'blunt',
          you: "They're not here to do something.",
          them: [
            'No. Right. What are they here for, then?',
            [0, "You tell them. It's the best you've ever put it. They'd forgotten to press the button."]
          ],
          fx: { trust: 0.05, you: 6, county: 0.5 }
        },
        {
          you: 'Two minutes, then. Be quick.',
          small: '5 new supporters',
          them: [
            [0, "It only takes one. There's a hand, and a bright light, and {n} goes straight through the water bowl."],
            'Got it!'
          ],
          fx: { S: 5, rh: -0.5, later: ['film_row', 2] }
        }
      ]
    },
    {
      id: 'film_yawn',
      forced: 1,
      hush: 1,
      who: 'filmer',
      carry: 'stick',
      r: friendly,
      title: 'The yawn',
      why: "It's done rather well",
      say: [
        "It's had forty thousand. Just the yawn.",
        "People put it on to go to sleep. There's a man in Norway who's watched it sixty times."
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Does it say where we are?',
          small: '12 new supporters, and £30',
          them: [
            'It does now.',
            [0, 'They turn the phone round to show you. People are being nice underneath it. It goes on for pages.']
          ],
          fx: { S: 12, money: 30 }
        },
        {
          tone: 'funny',
          you: "{n}'ll want paying.",
          small: '9 new supporters, and a lot of parsley',
          them: [
            'What does {s} charge?',
            [0, 'You tell them. They come back with so much parsley that you can only see their feet.']
          ],
          fx: { S: 9, greens: 30 }
        }
      ]
    },
    {
      id: 'film_row',
      forced: 1,
      hush: 1,
      who: 'brenda',
      r: friendly,
      title: 'That film',
      why: "It's on Thump, and people have seen it",
      say: [
        "It's that film, love. The one where {n} goes through the bowl.",
        "Four hundred people say it's funny. Nine hundred say you should be ashamed of yourself. I counted them."
      ],
      opts: [
        {
          tone: 'kind',
          you: "They're right. I'll say sorry.",
          small: 'Kind. 20 minutes',
          them: [
            [0, 'You write it three times. It ends up as two lines, with no excuses in.'],
            "That's got more hearts than the film has."
          ],
          fx: { min: 20, trust: 0.12, S: 3, county: 1 }
        },
        {
          tone: 'blunt',
          you: 'Get it taken down.',
          small: '10 minutes',
          them: ["They say it's doing really well.", [0, "It's gone by the morning. People have kept it, though."]],
          fx: { min: 10, trust: -0.03 }
        },
        {
          tone: 'no',
          you: "It'll blow over.",
          small: 'Say nothing',
          them: ["It will, love. It'll blow all over us first."],
          fx: { trust: -0.12 }
        }
      ]
    },

    /* ---------- Mr Abbott and Poppy. No jokes at his expense: this one is meant ---------- */
    {
      id: 'abbott',
      who: 'abbott',
      gap: 0,
      hush: 1,
      title: 'A man with a photo',
      why: "He's been stood at the gate for a while",
      c: g => g.day > 13,
      say: [
        "I'm sorry to bother you. I haven't brought a rabbit, I've only brought a photo.",
        "That's Poppy, and that's Fig. We lost Fig three weeks ago. He was ten.",
        'She still only eats her half.'
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'What were they like together?',
          them: [
            'She did all the talking, and he did as he was told.',
            "They'd have made a very good advert for being married."
          ]
        },
        {
          tone: 'kind',
          you: "Come and sit down. I'll put the kettle on.",
          small: 'Kind. 40 minutes',
          them: [
            [0, 'He tells you about Fig. It takes two cups.'],
            "Is it too soon? I wouldn't want her to think we'd just got another one.",
            [
              0,
              "You tell him rabbits don't think like that. They just don't do well in an empty house. When he's ready he can bring her, and she can pick."
            ],
            'She always did the picking.'
          ],
          fx: { min: 40, trust: 0.1, later: ['abbott_poppy', 8] }
        },
        {
          tone: 'blunt',
          you: "Don't leave her on her own for too long.",
          them: [
            'No. How long is too long?',
            [0, 'You tell him. He writes it on the back of his hand.'],
            "Thank you. Everybody else just says they're sorry."
          ],
          fx: { trust: 0.05, later: ['abbott_poppy', 9] }
        },
        {
          tone: 'no',
          you: "We haven't got anybody for her just now.",
          them: [
            "That's all right. I only came to ask.",
            [0, "He looks at the photo again before he puts it away. It's got its own bit of his wallet."]
          ],
          fx: { later: ['abbott_letter', 12] }
        }
      ]
    },
    {
      id: 'abbott_poppy',
      forced: 1,
      hush: 1,
      who: 'abbott',
      carry: 1,
      or: 'abbott_letter',
      r: (g, S) => g.rab.filter(r => !r.pair && !S.away(r) && S.isReady(g, r)).sort((a, b) => a.day - b.day)[0],
      title: 'Mr Abbott has brought Poppy',
      why: "She's doing the picking",
      say: [
        "This is Poppy. She's had a lot to say about my driving.",
        [0, 'You put her down in the middle of the grass, and you both stand well back.'],
        [0, "She goes round to see everybody. She isn't going to be rushed."]
      ],
      opts: [
        {
          tone: 'kind',
          you: 'Take all the time you like, Poppy.',
          small: 'Kind. 1 hour. {n} may be going home',
          them: [
            [0, 'She goes round twice. Then she lies down by {n}, on the other side of the fence, and shuts her eyes.'],
            "That's what she used to do with Fig.",
            [0, 'Neither of you says anything for a bit.'],
            "I'd better have one of your forms."
          ],
          fx: { min: 60, trust: 0.1, you: 10, adopts: 'abbott' }
        },
        {
          tone: 'funny',
          you: "She's looking at us as if we work here.",
          small: 'A joke. 1 hour. {n} may be going home',
          them: [
            'She does that. You get used to it.',
            [0, 'She goes round twice. Then she lies down by {n}, on the other side of the fence, and shuts her eyes.'],
            "Oh. Well, that's that, then. I'd better have one of your forms."
          ],
          fx: { min: 60, trust: 0.1, you: 10, adopts: 'abbott' }
        },
        {
          tone: 'no',
          you: "{n} isn't ready to leave us yet.",
          small: '{n} stays with you',
          them: [
            "Then we'll wait. She's good at it, and I'm getting better.",
            [0, "He knows somebody at another rescue as well. He says he'll write."]
          ],
          fx: { later: ['abbott_letter', 8] }
        }
      ]
    },
    {
      id: 'abbott_letter',
      forced: 1,
      hush: 1,
      who: 'letter',
      title: 'A letter from Mr Abbott',
      why: "He's got very neat writing",
      say: [
        "Poppy's got a friend. He came from a rescue out past the ring road. He's called Gordon, and he's enormous.",
        'She showed him where everything goes. He moved it all, and she put it all back. They were both asleep by nine.'
      ],
      from: 'Mr Abbott',
      ps: "PS. She's eating her half, and some of his.",
      opts: [['Pin it up', '2 new supporters', { S: 2, trust: 0.05, you: 8 }]]
    },

    /* ---------- Gary ---------- */
    {
      id: 'gary',
      who: 'shoebox',
      gap: 0,
      carry: 'box',
      pic: 'gary',
      title: 'A man with a shoebox',
      why: "There's somebody in it",
      c: g => g.day > 6,
      say: [
        'Is this the rabbit place? This is Gary.',
        [0, 'You look at Gary. Gary looks at you.'],
        "I've had him a year now. When do the ears come in?"
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'Who told you he was a rabbit?',
          them: ['My brother. He sold him to me.', 'He said Gary was a late developer.']
        },
        {
          tone: 'kind',
          you: "He's lovely. He's also a guinea pig.",
          small: 'Kind. 20 minutes',
          them: [
            "He's a what?",
            [
              0,
              'You go through it nice and slowly. He needs peppers, for the vitamin C. He needs a friend as well, and it has to be another guinea pig.'
            ],
            "So he isn't a small one.",
            [0, '"No," you say. "He\'s quite a big one."'],
            [0, 'They both look very pleased with that.']
          ],
          fx: { min: 20, trust: 0.06, S: 1, later: ['gary_card', 12], mind: { tess: ['gary', 5] } }
        },
        {
          tone: 'funny',
          you: "I think that's all the ear you're getting.",
          them: [[0, "It's quiet for a long time."], "I'm going to go and ring my brother."],
          fx: { S: 1, later: ['gary_card', 14] }
        },
        {
          tone: 'blunt',
          you: "That's a guinea pig.",
          them: [[0, "He puts his hands over Gary's ears. It doesn't take much."], 'Not in front of him.'],
          fx: { later: ['gary_card', 14], mind: { tess: ['gary', 5] } }
        },
        {
          tone: 'no',
          you: 'We only do rabbits, sorry.',
          them: [
            "That's why I brought him here.",
            [0, 'He looks at you, and then into the box.'],
            'Is he not?',
            [0, "It's a very long walk back to the car."]
          ],
          fx: { trust: -0.03, later: ['gary_olu', 3] }
        }
      ]
    },
    {
      id: 'gary_olu',
      forced: 1,
      hush: 1,
      who: 'olu',
      pic: 'gary',
      title: 'Olu has a question',
      why: "Somebody's been round with a shoebox",
      say: [
        "Did you send me a man who thinks his guinea pig's a rabbit?",
        "He's sat in my kitchen. I've given him a biscuit, and I've given Gary a pepper."
      ],
      opts: [
        {
          tone: 'kind',
          you: "I should've told him myself. Sorry, Olu.",
          them: [
            "You should, and then you'd have seen his face. Don't worry. I've got two girls here who are looking for somebody."
          ],
          fx: { trust: 0.03, later: ['gary_card', 9] }
        },
        {
          tone: 'funny',
          you: 'How did Gary take it?',
          them: ['Better than he did.', "I've got two girls here who like the look of him. Gary, I mean."],
          fx: { S: 1, later: ['gary_card', 9] }
        }
      ]
    },
    {
      id: 'gary_card',
      forced: 1,
      hush: 1,
      who: 'letter',
      photo: 'garys',
      title: 'A postcard of three guinea pigs',
      why: 'The one in the middle is Gary',
      say: [
        "Gary lives with Linda and Sandra now. He's been to the vet's first, so it's all above board.",
        'He never stops talking. I thought it was the fridge.'
      ],
      from: "Gary's dad",
      ps: 'PS. My brother says sorry to both of us.',
      opts: [['Pin it up', '3 new supporters', { S: 3, you: 6 }]]
    },

    /* ---------- 78p ---------- */
    {
      id: 'coin',
      who: 'coin',
      gap: 0,
      r: friendly,
      title: 'A girl with a purse',
      why: "She's counting something out on your wall",
      own: 'tin',
      c: (g, S) => g.day > 8 && (S.wd(g.day) === 6 || S.wd(g.day) === 0 || S.season(g.day) === 1),
      say: [
        "I don't want to have one. I want to pay for one.",
        [0, 'She tips her purse out on the wall. It comes to 78p and a button.'],
        'How much rabbit is that?'
      ],
      opts: [
        { ask: 1, tone: 'nosy', you: "What's the button for?", them: ["That's in case it isn't enough."] },
        {
          tone: 'kind',
          you: "That's {n}'s breakfast. All of it.",
          small: 'Kind. 78p',
          them: ['Can I watch {h} eat it?', [0, '{n} eats the lot, and licks the bowl.'], 'That bit was mine.'],
          fx: { cash: 0.78, trust: 0.06, S: 1, later: ['coin_again', 'Saturday'] }
        },
        {
          when: g => !!g.beats.keith,
          tone: 'funny',
          you: 'For 78p, you can have Keith.',
          small: 'A joke. 78p',
          them: [
            'What does he do?',
            [0, "You both look at Keith. He's talking to a bean."],
            "No, thank you. I'll have {h}."
          ],
          fx: { cash: 0.78, S: 1, later: ['coin_again', 'Saturday'], mind: { keith: ['sold', 4] } }
        },
        {
          tone: 'blunt',
          you: "It's £4 a month, I'm afraid.",
          them: [[0, "She counts it again, in case it's changed."], "I'll come back."],
          fx: { later: ['coin_four', 12] }
        }
      ]
    },
    {
      id: 'coin_again',
      forced: 1,
      hush: 1,
      who: 'coin',
      r: friendly,
      title: 'The girl with the purse',
      why: "It's Saturday",
      say: (g, S, r) =>
        r && S.rabbit(g, r.id)
          ? ["I've got 31p this week. And another button.", 'Is {n} hungry?']
          : [
              "I've got 31p this week. Where's {n}?",
              [0, 'You show her the photo of {n}, on {p} new sofa.'],
              "So I've finished paying for {h}."
            ],
      opts: [
        {
          when: (g, S, r) => !!r && !!S.rabbit(g, r.id),
          tone: 'kind',
          you: "{S}'s been looking out for you.",
          small: '31p, and a new sponsor',
          them: [
            [0, 'She sits with {n} until her dad comes to find her. Then he sits down as well.'],
            [0, 'He signs up for the £4 a month. She tells him where to write it.']
          ],
          fx: { cash: 0.31, S: 2, trust: 0.04, rh: 0.2, spon: 1 }
        },
        {
          when: (g, S, r) => !r || !S.rabbit(g, r.id),
          tone: 'kind',
          you: 'All paid for. You did that.',
          small: '31p, and a new sponsor',
          them: ["Who's next?", [0, "She's already gone to look. Her dad gets his card out."]],
          fx: { cash: 0.31, S: 3, trust: 0.06, spon: 1 }
        },
        {
          tone: 'funny',
          you: 'What does the button get me?',
          small: '31p',
          them: ["Nothing. It's for your coat.", [0, "She's right. There's one missing."]],
          fx: { cash: 0.31, S: 2, you: 10 }
        }
      ]
    },
    {
      id: 'coin_four',
      forced: 1,
      hush: 1,
      who: 'coin',
      title: 'The girl with the purse',
      why: "She's got a doll's pram with her",
      say: ["It's four pounds. It's all in 2ps, so I had to bring the pram.", 'You can count it if you want. I have.'],
      opts: [
        {
          tone: 'kind',
          you: 'I believe you.',
          small: 'Kind. 20 minutes. £4, and a new sponsor',
          them: [
            "You shouldn't. You should always count it.",
            [0, "So you do. It takes twenty minutes, and it's four pounds and 2p."],
            "That's your tip."
          ],
          fx: { min: 20, cash: 4.02, S: 3, spon: 1, trust: 0.05 }
        },
        {
          tone: 'funny',
          you: 'Have you robbed a wishing well?',
          small: '£4, and a new sponsor',
          them: [[0, 'She looks at the pram. Then she looks at you.'], 'Do you want it or not?'],
          fx: { cash: 4, S: 3, spon: 1 }
        }
      ]
    },

    /* ---------- Biggles ---------- */
    {
      id: 'holiday',
      who: 'holiday',
      gap: 0,
      meet: 1,
      carry: 1,
      guest: 'biggles',
      title: 'A couple with suitcases',
      why: "There's a taxi waiting",
      c: (g, S) => S.season(g.day) === 1 && S.freePens(g).length > 0,
      say: [
        "Hi! We won't keep you. It's only for two weeks.",
        "My sister was having him, but she's got a new carpet. We fly at four.",
        "He's no trouble. He likes the radio on, but not the news."
      ],
      opts: [
        {
          ask: 1,
          tone: 'nosy',
          you: 'What does he eat?',
          them: [
            'Hay, greens, and the corner of the stairs.',
            "He's not allowed toast. He just likes to be there for it."
          ]
        },
        {
          tone: 'kind',
          you: "Two weeks. Write it down, and I'll have him.",
          small: '£70. He needs a pen for 14 days',
          them: [
            "You're a star. That's his card from the vet, that's his hay, and that's his blanket.",
            "And that's his other blanket."
          ],
          fx: { cash: 70, board: 14 }
        },
        {
          tone: 'funny',
          you: 'Half board, or full board?',
          small: '£70. He needs a pen for 14 days',
          them: ["What's the difference?", [0, '"Parsley," you say.'], "Full, then. He's on his holidays as well."],
          fx: { cash: 70, board: 14 }
        },
        {
          when: g => !!g.beats.pem2,
          you: "Mr Pemberton's only next door.",
          small: 'He says he is very busy',
          them: [
            [0, "Mr Pemberton looks over the wall. He's put a tie on. He asks if the rabbit does crosswords."],
            'He eats them.',
            [0, '"That will do," says Mr Pemberton.']
          ],
          fx: { S: 1, gone: 1, later: ['holiday_pem', 14] }
        },
        {
          tone: 'blunt',
          you: "We're not a hotel.",
          them: [[0, 'They look at each other, and then at the taxi.'], 'No. Sorry. We just thought of you first.'],
          fx: { trust: -0.02, gone: 1, later: ['holiday_card', 12] }
        }
      ]
    },
    {
      id: 'holiday_late',
      forced: 1,
      hush: 1,
      who: 'letter',
      title: 'A postcard with a beach on it',
      why: 'They were due back today',
      say: [
        "It's so nice that we've stayed on for another week! We knew you wouldn't mind.",
        'Give {n} a kiss from us. Not on the nose. He hates that.'
      ],
      from: "{n}'s mum and dad",
      ps: "PS. It's 31 degrees here. What's it like there?",
      opts: [['Pin it up. Hard', '{n} is here for 7 more days', { you: -4, later: ['holiday_back', 7] }]]
    },
    {
      id: 'holiday_back',
      forced: 1,
      hush: 1,
      who: 'holiday',
      title: "They're back",
      why: "They've caught the sun",
      say: (g, S, r) => [
        ...(g.tw.holiday_late
          ? [
              "We're back! Sorry about the extra week.",
              "There's £35 in there for you, and a donkey. It's only a small one. It goes on the fridge."
            ]
          : ["We're back! Did he miss us?"]),
        r && (r.ill || r.well < 45)
          ? [0, "They look at {n}. He's a lot thinner than he was. They stop smiling."]
          : [0, '{n} looks at them. He finishes his mouthful first.']
      ],
      opts: [
        {
          when: (g, S, r) => !r || !(r.ill || r.well < 45),
          tone: 'kind',
          you: "He did. He won't admit it.",
          them: [[0, 'He lets them get all the way across the yard before he runs to them.'], 'Same time next year?'],
          fx: { goes: 1, late: 35, S: 3, trust: 0.08 }
        },
        {
          when: (g, S, r) => !r || !(r.ill || r.well < 45),
          tone: 'funny',
          you: "He's been asking if he can stay.",
          them: [[0, "They laugh. {n} doesn't."], 'Come on, you. The stairs have missed you.'],
          fx: { goes: 1, late: 35, S: 3, trust: 0.06 }
        },
        {
          when: (g, S, r) => !!r && (!!r.ill || r.well < 45),
          tone: 'blunt',
          you: "He's not been well. I should've rung you.",
          them: [
            'Yes. You should have.',
            [0, "They take him straight to Rebecca's. She rings you later to say he'll be all right."]
          ],
          fx: { goes: 1, late: 35, trust: -0.2 }
        }
      ]
    },
    {
      id: 'holiday_pem',
      forced: 1,
      hush: 1,
      who: 'pemberton',
      title: 'Mr Pemberton has had a guest',
      why: 'They have been to collect him',
      say: [
        'The rabbit has gone home. We completed forty crosswords. I did the clues, and he did the corners.',
        'He did not say goodbye. I mention it only because neither did I.'
      ],
      opts: [
        {
          tone: 'kind',
          you: 'You miss him.',
          them: [
            'I do not. The cat has been asking after him.',
            [0, 'Then he wonders, very lightly, whether people often go on holiday.']
          ],
          fx: { pem: 1, trust: 0.04, mind: { pemberton: ['biggles', 6] } }
        },
        {
          tone: 'funny',
          you: 'Nine letters. Misses a rabbit.',
          them: [
            [0, 'He counts something on his fingers. It takes him a moment.'],
            'That is very good. I shall not be filling it in.'
          ],
          fx: { pem: 1, S: 1, mind: { pemberton: ['biggles', 6] } }
        }
      ]
    },
    {
      id: 'holiday_card',
      forced: 1,
      hush: 1,
      who: 'letter',
      title: 'Two postcards',
      why: "They're from two different weeks",
      say: [
        'We took turns in the end. She went for the first week, and I went for the second. We waved to each other at the airport.',
        'Biggles had a lovely time. He never had to share the sofa.'
      ],
      from: 'Half a couple',
      ps: "PS. We've booked him in somewhere for next year. It's got a waiting list.",
      opts: [['Pin them up', '1 new supporter', { S: 1 }]]
    }
  );

  /* what your friends bring up afterwards */
  const mind = (who, l) => (D.MIND[who] = { ...D.MIND[who], ...l });
  mind('brenda', {
    doves: "I saw that bride in the post office, love. No doves in the end. She'd let them off with a warning.",
    advert: "I still look for that Fluffy on BunBay, you know. I expect he's fine. He had a lot of teeth."
  });
  mind('keith', {
    film: "Somebody stopped me in Bodge & Queue. They'd seen me on Thump. I signed a bag of sand for them.",
    gloves:
      "That Fluffy's all right. I don't pick him up, he doesn't bite me. It's how I get on with the wife's mother.",
    sold: 'I hear you were letting me go for 78p. And she said no.'
  });
  mind('sam', {
    eli: "That lad from Class 5 goes past on his way home. We wave. Neither of us has said anything yet. I think we're both quite happy with it."
  });
  mind('femi', {
    turbo: 'That lad was here at seven again, reading Turbo the football scores. He does all the divisions.',
    bride:
      "That bride was sat with Confetti when I left. He'd turned round. She didn't want to move in case he noticed."
  });
  mind('tess', {
    gary: 'Somebody brought a guinea pig in, and asked me what breed of rabbit he was. He was called Gary. Was that one of yours?'
  });
  mind('pemberton', {
    biggles:
      'They have written to ask whether I am free next summer. I have told them that I shall consult my diary. I have underlined it.'
  });
})(globalThis.LD);
