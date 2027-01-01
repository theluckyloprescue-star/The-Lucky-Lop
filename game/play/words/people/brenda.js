/* Brenda, from number nine. Kind, bossy, and up to date.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when she might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.PASS.brenda = { at: [840, 975], why: 'On her way past' };
  D.HELP.brenda = {
    good: ['pm', 'stall'],
    wont: 'eyes',
    q: 'Gives everybody a little bit extra',
    no: 'Will not do health checks. She needs new glasses.'
  };
  D.CHAT.brenda = [
    "I gave {n} a bit extra. Don't tell anybody. I've told everybody.",
    "My husband asked me which one's my favourite. I said I love them all the same. It's {n}.",
    'You look tired, love. Have you eaten? The rabbits have.',
    "I've put my glasses down somewhere. If {n} looks clever, that's why.",
    { if: 'rota', t: "I've made a rota for who does the rota. It's me every week." },
    {
      t: "I've made too much soup again. What do you think of leek?",
      a: [
        ['kind', "I'd love some.", "Good, because it's in your shed. There's a ladle.", 6],
        ['funny', 'As a person?', 'Bit quiet.', 8],
        ['blunt', "I can't stand leek.", "Right. I'll stop telling people you asked for it.", -3]
      ]
    }
  ];
  D.PASSING.brenda = [
    { past: 1, t: ['I only came for the walk.', "I've come for the walk four days running."] },
    { t: "I'm not nosy. I just like to be up to date." },
    { t: "There's a lad on our road who wants a rabbit because they're quiet. So's a brick, love." },
    {
      t: 'Which would you rather have? A cup of tea now, or a cup of tea and a sit-down in ten minutes?',
      a: [
        ['kind', 'Now, please. With you.', "Oh, go on, then. I'd only come to do the brushing.", 7],
        ['funny', 'Is one of them poisoned?', 'Only the leek one.', 8],
        ['blunt', "Neither, I'm busy.", "That's not one of the answers, love.", -2]
      ]
    },
    { t: 'Do you know what I like about a rabbit? No small talk.' },
    { t: ['{n} looked at me as if I owed {h} money.', "I went home and checked. I don't."] },
    { t: ['Hay first. Everything else is decoration.', 'My sister had it on a tea towel.'] },
    {
      t: [
        "If one of them stops eating, you ring the vet. You don't put the kettle on first.",
        'I say this as somebody who puts the kettle on first.'
      ]
    },
    {
      if: 'growing',
      t: [
        "Leave the buttercups on the lane where they are. They're poisonous.",
        "A dandelion has one flower to a stalk. If you can't tell, leave it."
      ]
    },
    { if: 'summer', t: ['Shade before eleven, I always say.', "They won't ask you for it."] },
    { if: 'autumn', t: ['They grow a whole new coat, you know.', "I've had this one since 1994."] },
    { if: 'winter', t: "Keep them dry and out of the wind, and they'll manage the cold better than you do." },
    { past: 1, if: 'rota', t: ['I read the rota on my way in. I wrote the rota.', 'It still holds up.'] },
    { now: 'snow', t: 'I went out and swept your step. Then it snowed on it. So I went out again and had a word.' },
    { now: 'sunday', t: "I've done a roast for two, and there's enough there for a bus." },
    {
      now: 'full',
      t: "If we get any more in, I'll be sleeping in the hay, and they'll be in my bed. He won't notice."
    },
    { if: 'marrows', t: ["Keith's left a marrow on my step. There was no note.", "There didn't need to be a note."] },
    { if: 'jar', t: ["Is that the jar? I've put a button in it.", "It's a good button."] },
    { if: 'grown', t: ['I remember when this was one shed, and you.', 'Look at it now. Go on, look at it.'] },
    {
      if: 'prices',
      t: ['Set a price you can say out loud without looking at your shoes.', "That's all I know about business."]
    },
    { if: 'pair', t: "Two of them were washing each other's ears just now. You don't get that on the television." },
    { now: 'tired', t: ['You look tired. Sit down for ten minutes.', "The muck'll wait. It's famous for it."] },
    { now: 'gone', t: 'I saw {gone} go past in the car. Looking out of the window, like the mayor.' },
    { now: 'fresh', t: "I've said hello to the new one. I got a very long look." }
  ];
  D.TALE.brenda = [
    {
      t: [
        "I'm learning Spanish, off a tape.",
        'I can say "The rabbit is under the table." You\'d be surprised how often it comes up.'
      ]
    },
    {
      wait: 4,
      ask: 'spain',
      t: "My husband asked me where I'm going, with all this Spanish. I said nowhere. I just fancied the words.",
      a: [
        [
          'kind',
          'Where would you go, if you did?',
          "There's a calendar at the dentist's. April has got a blue door on it.",
          7
        ],
        ['funny', 'You could shout at people in two languages.', "I don't shout, love. I carry.", 8],
        ['blunt', 'Are you going on holiday?', "And who'd do the rota?", 2]
      ]
    },
    {
      wait: 5,
      by: 'spain',
      t: [
        [
          "I went back to the dentist's to have a look at that blue door. I hadn't got an appointment.",
          'She let me have the page.'
        ],
        [
          "I've been carrying in Spanish. The rabbits don't mind it.",
          "The postman's asked my husband if everything's all right at home."
        ],
        [
          "You asked me about a holiday. So I've written a rota for if I wasn't here.",
          "It's fourteen pages. It's got a map."
        ]
      ]
    },
    {
      wait: 6,
      t: [
        "He's booked it. My husband. Four days, somewhere with a blue door.",
        "He'd found a page out of a calendar in the bread bin. He never said a word. He just went and booked it."
      ]
    },
    {
      wait: 5,
      t: [
        "It's not for months yet. I've packed.",
        "He's learnt some himself, you know. He says it when he brings my tea in. 'Where is the blue door?'"
      ]
    }
  ];
  D.MIND.brenda = {
    oven: "I had my tea in the conservatory last night. Four minutes. Don't say anything.",
    fine: "You told me you were fine. You've got odd wellies on.",
    nap: "You snore, did you know? I didn't like to say at the time.",
    bucket: "That frog's still in your bucket. I've started saying good morning to it.",
    broom: "I've put my name on my broom. And on the other one, to be on the safe side.",
    clock:
      "Did you try ringing that hose? I did. I stood there and shouted its name. Keith thinks I've lost my marbles.",
    pies: 'They keep asking me for that mince pie recipe. It was a packet.',
    manage: 'You told me you could manage, that first day. You had hay in your ear, love.',
    list: "That list's still in my coat. It's got a ring on it, off the mug. I'm not throwing it away."
  };
  D.TIRED.brenda = "I'm not tired, love. I'm just going to sit on this bucket for a bit.";

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.brenda = {
    sit: [
      "I've brought the biscuits. You turn the pages, love, I'm all crumbs.",
      "Is that the book? I'll have five minutes. I said that last time, I know.",
      "Go on, budge up. I've got my good glasses on for once."
    ],
    mine: ["That's the week I came over! I'd seen how you were lifting that hay."],
    before: ['That was before I came, but I saw it all. I was on my landing.'],
    home: [
      "Oh, {n}! I've still got {p} fur on my good coat.",
      'I cried when {n} went. I told my husband it was onions.',
      'I said {n} would get a good home. I say it about all of them, but I meant it about {n}.',
      "{n} had me wrapped round {p} paw. I'd do it all again."
    ],
    rab: [
      'Look at that face. I gave {h} a bit extra every night, and not one of you noticed.',
      "I still look for {n} when I come through the gate. Daft, isn't it?"
    ],
    never: ['I only ever saw {n} from my landing. I used to wave.'],
    here: ["That's {n} when {s} first came. You'd not know {h} now."],
    back: ["That was a hard one. You didn't make a fuss. You just got the hay out. I noticed that."],
    gift: ['I gave you that! I nearly kept it.'],
    gifts: ["People are kind, aren't they? Look at it all. I must get you something."],
    own: ["Is that your writing? It's lovely. I'd need my other glasses to tell you what it says."],
    seen: ["I've never seen half of these, love, and I'm always looking."],
    first: ["Is that you, pulling a face? I'd have that up on the fridge."],
    yard: [
      'Is that before {x}? Look at the state of that gate.',
      "That's before {x}. I don't know how you managed, love.",
      "It's like looking at somebody's baby pictures."
    ],
    week: [
      'That was a good week. We had soup on most of it.',
      "I remember that one. I'd lost my glasses, and they were on my head."
    ],
    bye: [
      "That'll be my husband, sat out there with the engine on. Night, love.",
      "Right. I've had four biscuits and a little cry. That's a lovely evening, that is.",
      "Same again another night? I'll bring the soup."
    ]
  };
})(globalThis.LD);
