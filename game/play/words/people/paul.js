/* The man with the cat carrier, and what comes of how you answer him.
   Change anything between the quote marks. "you" is what the player says and "them" is what he says back.
   A line inside [0, '...'] is the storyteller. {n} is the rabbit's name */
(D => {
  D.PEOPLE.paul = { n: 'A man with a cat carrier', skin: 'b', hair: 'brown', top: 'navy', style: 'short' };
  D.PEOPLE.fans = {
    n: 'Two people from the café',
    skin: 'd',
    hair: 'ginger',
    top: 'yellow',
    style: 'curly',
    v: 1.05,
    with: { n: '', skin: 'b', hair: 'black', top: 'red', style: 'short', glasses: 1 }
  };
  D.GUESTS.carrier = { name: 'Princess', sex: 'boy', trait: 'shy', from: 'came in a cat carrier' };

  D.BEATS.push({
    id: 'carrier',
    from: 16,
    need: ['brenda', 'keith'],
    c: (g, S) => S.season(g.day) !== 0,
    room: 1,
    hush: 1,
    who: 'paul',
    carry: 1,
    guest: 'carrier',
    title: 'A man with a cat carrier',
    why: "It isn't a cat",
    say: [
      "Is this the rabbit place? I've got one here for you.",
      "I got him for my little girl at Easter. She's bored of him now.",
      "He doesn't really do anything, does he? He just sits there."
    ],
    opts: [
      {
        tone: 'kind',
        you: 'Come in for a minute. Tell me about him.',
        small: 'Kind. Half an hour',
        them: [
          'Er, yeah. All right.',
          [
            0,
            'He stays for half an hour. The hutch is four foot long. It said "large" on the box, so he\'d never given it a thought.'
          ],
          "So he's not boring. He's just got nowhere to go.",
          [
            0,
            'He paces out three metres on your grass, to see what it looks like. He does it twice. Then he takes the rabbit home.'
          ]
        ],
        fx: {
          min: 30,
          trust: 0.08,
          county: 1,
          later: ['carrier_photo', 14],
          mind: { brenda: 'halfhour', sam: 'halfhour' }
        }
      },
      {
        tone: 'funny',
        you: 'What were you expecting, card tricks?',
        them: [
          [0, 'He laughs, properly.'],
          'All right, fair point. What do they do, then?',
          [
            0,
            "You tell him. They run, they dig, and they throw the bowl at you when tea's late. They just can't do any of it in a hutch."
          ],
          "He's in a hutch.",
          [0, 'He looks at the rabbit for a while. Then he takes him home, to see what he can do about it.']
        ],
        fx: { S: 1, county: 1, fans: 1, gone: 1, mind: { keith: 'cards', pemberton: 'cards' } }
      },
      {
        tone: 'blunt',
        you: "He's not a toy. Did nobody tell you that?",
        them: [
          [0, 'He goes red. He puts the carrier down on the path.'],
          "He's yours, then.",
          [0, "He's in the car before you can say anything else. The rabbit heard all of it."]
        ],
        fx: {
          trust: -0.08,
          guest: { from: 'left on the path, in a cat carrier', hearts: 0.3, well: 48 },
          later: ['carrier_review', 2]
        }
      },
      {
        tone: 'no',
        you: "Sorry, we're full.",
        them: (g, S) =>
          S.freePen(g)
            ? [
                [0, "He looks past you, at the empty pen. He doesn't mention it."],
                'Right. Fine.',
                [0, 'He puts the carrier back in the car.']
              ]
            : ['Right. Fine.', [0, "He puts the carrier back in the car. You don't ask where he's going."]],
        fx: { later: ['carrier_found', 'Thursday'] }
      },
      {
        ask: 1,
        tone: 'nosy',
        you: "What's his name?",
        them: ['Princess.', "Yeah, I know. She's four. You try telling her he's a boy."]
      }
    ]
  });

  D.TWISTS.push(
    /* you asked him in: a fortnight later */
    {
      id: 'carrier_photo',
      forced: 1,
      hush: 1,
      who: 'letter',
      guest: 'carrier',
      photo: 'drive',
      title: 'A photo',
      why: 'He measured it out on your grass',
      say: [
        "He doesn't just sit there.",
        "That's where the car used to go. He's out there doing laps every morning before school, and she stands and counts them.",
        'Thanks for the half hour.'
      ],
      from: 'Paul',
      ps: "PS. The rabbit's called Princess. He's never minded.",
      opts: [['Pin it up', '3 new supporters', { S: 3, trust: 0.1, gone: 1 }]]
    },
    /* you told him off: two days later */
    {
      id: 'carrier_review',
      forced: 1,
      hush: 1,
      who: 'brenda',
      title: 'Two stars',
      why: "She's been on the computer",
      say: [
        "We're on Overfence, love. It's where people go to complain about bins.",
        'Two stars. "Took the rabbit. Told me off in front of him."',
        [0, "It isn't wrong."]
      ],
      opts: [
        {
          tone: 'kind',
          you: "He's right. I'll say sorry.",
          small: 'Kind. 10 minutes',
          them: [
            [0, 'It takes you three goes. The first two still sound cross.'],
            [0, 'By the morning, it says three stars.']
          ],
          fx: { min: 10, trust: 0.08, mind: { brenda: 'sorry' } }
        },
        {
          tone: 'funny',
          you: 'What did we get the two for?',
          them: ['The parking.', [0, "You haven't got any parking."]],
          fx: { S: 1, mind: { brenda: 'parking' } }
        },
        {
          tone: 'blunt',
          you: "I'd say it again.",
          them: ["I know you would, love. He's put that as well."],
          fx: { trust: -0.04 }
        },
        {
          tone: 'no',
          you: 'Leave it.',
          small: 'Say nothing',
          them: [[0, 'It stays at two stars. People do bring it up.']],
          fx: { trust: -0.04 }
        }
      ]
    },
    /* you said you were full: the next Thursday */
    {
      id: 'carrier_found',
      forced: 1,
      hush: 1,
      who: 'keith',
      carry: 1,
      guest: 'carrier',
      title: 'Something by the allotments',
      why: 'He was on his way to the beans',
      say: [
        'I found this down by the allotments. I thought it was a cat.',
        "It's a rabbit. He's been out there all night, by the look of him.",
        [0, 'You know that carrier.']
      ],
      opts: [
        {
          tone: 'blunt',
          you: 'He came here first. I said we were full.',
          small: 'Tell him the truth',
          them: ['Ah.', [0, 'He looks at the carrier for a bit.'], 'Well. Where do you want him?'],
          fx: {
            guest: { from: 'left by the allotments all night, in a cat carrier', hearts: 0.2, well: 40 },
            mind: { keith: 'told' }
          }
        },
        {
          you: 'Give him here. Poor thing.',
          small: "Don't say you know him",
          them: ['Who does that, eh? Who just leaves one?', [0, "You say you don't know."]],
          fx: {
            guest: { from: 'left by the allotments all night, in a cat carrier', hearts: 0.2, well: 40 },
            you: -6,
            mind: { keith: 'hid' }
          }
        },
        {
          when: (g, S) => !S.room1(g),
          you: 'Could you have him for a night or two?',
          small: "There's nowhere to put him",
          them: ["He can have the bathroom. I'll wash at the allotment."],
          fx: { later: ['carrier_bath', 2] }
        }
      ]
    },
    {
      id: 'carrier_bath',
      forced: 1,
      hush: 1,
      who: 'keith',
      carry: 1,
      guest: 'carrier',
      title: 'Keith would like a bath',
      why: 'There has been a rabbit in it',
      say: ["He's a lovely lad. He's eaten my bath mat.", "I'm not complaining. I'd just like a bath."],
      opts: [
        {
          you: 'Bring him in',
          small: 'Needs a pen, or the spare crate',
          them: [[0, "Keith carries him in himself. He's already told him about the courgettes."]],
          fx: { guest: { from: "spent two nights in Keith's bathroom", hearts: 0.7, well: 50 } }
        },
        {
          when: (g, S) => !S.room1(g),
          you: 'Could he stay a bit longer?',
          small: "There's still nowhere to put him",
          them: ['Go on, then.', [0, "He's already bought another mat."]],
          fx: { later: ['carrier_bath', 3] }
        }
      ]
    },
    /* you made him laugh: that Saturday, if you're not out at a stall */
    {
      id: 'carrier_fans',
      forced: 1,
      hush: 1,
      who: 'fans',
      title: 'Word has got round the café',
      why: "They've heard about you",
      say: ['Are you the card tricks one?', "He tells it every time he's in. He does your voice and everything."],
      opts: [
        {
          tone: 'funny',
          you: 'Pick a card.',
          them: [[0, 'They stay for ages. They put £8 in the tin on the way out.']],
          fx: { cash: 8, S: 2 }
        },
        {
          tone: 'kind',
          you: "How's the rabbit?",
          them: ["He's got half the garden now. He looks very pleased with it.", [0, 'They put £8 in the tin.']],
          fx: { cash: 8, S: 2 }
        },
        {
          tone: 'blunt',
          you: "It wasn't that funny.",
          them: ["That's just how he does it!", [0, 'They put £8 in the tin.']],
          fx: { cash: 8, S: 2 }
        }
      ]
    }
  );

  D.MIND.brenda = {
    ...D.MIND.brenda,
    halfhour: "That man with the cat carrier. I'd have sent him packing. You went and put the kettle on.",
    sorry: 'That man on Overfence has put you up to four stars. He says you write a lovely sorry.',
    parking: "Somebody rang about the parking. I said there isn't any. They said it had very good reviews."
  };
  D.MIND.keith = {
    ...D.MIND.keith,
    cards: "Card tricks! I've told that one all over the allotment. I do his face and everything.",
    told: "You could've kept quiet about that carrier. I'd never have known. I thought that was decent of you.",
    hid: "That carrier. Brenda says he'd been here with it first. You might have said."
  };
  D.MIND.pemberton = {
    ...D.MIND.pemberton,
    cards: 'That poor man, and your remark about the card tricks. I have been mortified on his behalf ever since.'
  };
  D.MIND.sam = {
    ...D.MIND.sam,
    halfhour: 'Brenda told me about the man with the cat carrier. You did that for me as well. You let me talk.'
  };
})(globalThis.LD);
