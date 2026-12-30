/* Rebecca, the vet. Quick, dry, tired, and nearly always right. Steph is on her front desk.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when she might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.PASS.vet = { at: [1030, 1120], why: 'On her way home, in theory' };
  D.PASSING.vet = [
    { past: 1, t: 'I only slowed down to look. If Steph rings, I was never here.' },
    { t: "I've been bitten four times today, and one of those was an owner." },
    { past: 1, t: "I'm on my way home. I've been on my way home since five o'clock." },
    { t: "If one of them goes off its food, ring me. I don't care what time it is. I do care, but ring me." },
    { t: "I can't tell you who it was. He's a ferret, and he lives by the post office." },
    { t: 'My lunch was a mint. It was a good mint.' },
    { t: "What's that on my sleeve? No, don't tell me. I had it on at the bank." },
    { t: 'People ring up and say, "He\'s just not himself." They\'re nearly always right. You get to know a face.' },
    { t: 'We weigh the hamsters on the same scales as the Great Danes. Not at the same time. We learnt that.' },
    { t: "I had a man in who'd looked it all up beforehand. He'd looked up the wrong animal." },
    { t: "I've got a tortoise at home. He's sixty-one. I've done his nails for nine years, and he still hisses." },
    { t: "{n}'s teeth were lovely last time. I don't get to say that very often. I nearly took a photo." },
    {
      t: "Never bring me half a pair. If one's poorly, bring them both. It helps, and it saves a row when they get home."
    },
    { t: "Steph says I've got to have a holiday. I said, where? She'd already got the leaflets out." },
    {
      t: 'Go on. Ask me how my day was.',
      a: [
        ['kind', 'How was your day?', "Long. A cat got better that I didn't think was going to. So, good."],
        ['funny', 'Did anybody bite you?', 'Define anybody.'],
        ['blunt', 'You look terrible.', "I'm only upright because the coat's stiff."]
      ]
    },
    { if: 'spring', t: "Everybody's having babies. I've had my arm in a sheep since Tuesday. Not the same sheep." },
    {
      if: 'summer',
      t: "It's fly weather. Look underneath them twice a day, please. I've seen enough of it for one summer."
    },
    {
      if: 'autumn',
      t: "They moult, they wash, and then they're full of fur. So, more hay. Six years at college, and it's mostly more hay."
    },
    {
      if: 'winter',
      t: "People forget about jabs when it's cold. It's once a year, whatever the weather. I don't make the rules. A virus does."
    },
    {
      past: 1,
      now: 'sunday',
      t: "It's Sunday, and I'm not on call. I've got a cup of tea in the car that I haven't even spilt yet."
    },
    { now: 'gone', t: "{gone} went home? Good. That's one less thing to think about in the bath." },
    { now: 'ill', t: "{ill} is doing all right, you know. I wouldn't say so if it wasn't true. I'm not that nice." },
    {
      now: 'unseen',
      t: "You've got a new one. Keep them away from the others until I've had a look. I know you know. It's a habit."
    },
    { now: 'tired', t: "You look worse than my last patient, and he's a whippet." },
    { now: 'pair', t: 'A rabbit with a friend copes with me a lot better. I try not to take it personally.' }
  ];
  D.TALE.vet = [
    {
      t: [
        "There's an old boy who brings his budgie in every Tuesday. Mr Lamb.",
        "There's nothing wrong with it. There's never been anything wrong with it."
      ]
    },
    {
      wait: 4,
      ask: 'budgie',
      t: "He was in again. That's nine times I've checked that budgie. It's the healthiest bird in the county.",
      a: [
        ['kind', "I don't think it's about the budgie.", "No. I don't either. He always brings two mints."],
        [
          'funny',
          "What if it's the budgie who's lonely?",
          "Don't be silly. He does always look pleased to see Steph, though."
        ],
        ['blunt', 'Are you charging him?', 'What would I put? "Budgie, looked at"?']
      ]
    },
    {
      wait: 5,
      by: 'budgie',
      t: [
        [
          "You were right about Mr Lamb. I asked him if he'd like a cup of tea.",
          'He stayed until we shut. He did all the washing-up.'
        ],
        [
          "I've been watching that budgie, because of you. He does like Steph.",
          'He\'s learnt to say "Can I take your name?"'
        ],
        ["I've never charged him. He pays us in rhubarb.", "I don't know where he gets it. He hasn't got a garden."]
      ]
    },
    {
      wait: 5,
      t: [
        'Mr Lamb does Tuesdays for us now. He sits in the waiting room with the nervous ones, and reads them the paper.',
        "It's cats, mostly. They like the weather."
      ]
    },
    {
      wait: 6,
      t: [
        'The budgie sneezed today, and it was a real one. Mr Lamb went white.',
        "I've never been so pleased to see a cold in my life. He's fine. They both are."
      ]
    }
  ];
  D.MIND.vet = {};

  /* ---------- the first time you meet her: in her room at the vet's, with the rabbit on the table ---------- */
  D.VETHI = {
    id: 'vethi',
    who: 'vet',
    title: 'Meeting the vet',
    say: (g, S, r) => [
      [0, "The door opens before you've sat down."],
      "You'll be the one with the shed. I'm Rebecca.",
      [0, '{n} looks at the scales, and then at the door.'],
      'I know, {n}. Nobody likes the scales.',
      ...(S.vetJob(g, r).ill ? [] : ["Your first one's half price. After that, I'm afraid, I've got a mortgage."])
    ],
    opts: [
      {
        tone: 'kind',
        you: "Thanks. I'm new to this.",
        them: ["Everybody is, the first time. I'll tell you when you're doing it wrong."],
        fx: { vetxp: 1 }
      },
      {
        tone: 'funny',
        you: 'Is there a loyalty card?',
        them: ["As of today, yes. Steph'll make you one, on the desk. She runs the place, and I just do the animals."],
        fx: { vetxp: 1 }
      },
      {
        tone: 'blunt',
        you: 'How much, normally?',
        them: [
          "A hundred and eighty-eight, for jabs and neutering. I pull that face as well, and I'm the one who says it."
        ],
        fx: { vetxp: 1 }
      },
      {
        ask: 1,
        tone: 'nosy',
        you: 'Will it hurt?',
        when: (g, S, r) => !r || !S.vetJob(g, r).ill,
        them: (g, S, r) =>
          r.neut
            ? ["It's one scratch. I've had worse off a stapler."]
            : ["{S}'ll sleep through it. {S}'ll be sore tomorrow and furious by the weekend. Furious is a good sign."]
      }
    ],
    end: (g, S, r) =>
      S.vetJob(g, r).ill
        ? ["And if you're ever worried, ring me. I'd much rather be rung."]
        : r.neut
          ? [
              [0, "It takes four minutes. {n}'ll be cross about it until teatime."],
              "That's {h} done for a year. If you're ever worried, ring me. I'd much rather be rung."
            ]
          : [
              [0, "By the time you've read all the posters, {n} is back in the carrier and not speaking to you."],
              "Look at the stitches twice a day. If something looks wrong, ring me. If nothing looks wrong and you still can't sleep, ring me."
            ]
  };
  /* the first time you bring her each of these. After that, she knows you know */
  D.VETSAYS = {
    thin: [
      "There's nothing on {h}, is there? I can feel every bone.",
      "The teeth are fine, so it's hay, hay and more hay. Weigh {h} every day and write it down. You'll like watching the numbers go up."
    ],
    hocks: [
      "Have a look at the bottom of {p} feet. That's from standing on something hard.",
      "Rabbits haven't got pads like a cat. All they've got is fur, and {n}'s has worn away. Give {h} something soft to stand on, and check every day."
    ],
    coat: [
      "The groomer's been at {h} with the clippers. There's a whole other rabbit in that bag.",
      "It was pulling every time {s} moved, poor love. Do a bit of brushing every day. {S}'ll look ridiculous for a fortnight, so try not to laugh in front of {h}."
    ],
    eye: [
      "I looked at the teeth as well, because it's often the teeth. It isn't, this time. It's only an eye.",
      "One drop, morning and evening. Do it while {s}'s eating. {S}'ll know, but {s}'ll be busy."
    ],
    teeth: [
      "It's the back ones. They've grown into spikes, and that's why {s} stopped eating.",
      "I've smoothed them off, but they'll grow back. They don't know how to stop. So I'll be seeing {n} for the rest of {p} life, and I don't mind if you don't.",
      "Soft food for a week, please, and then we'll have a go at hay."
    ],
    tilt: [
      "I know. It's a horrible thing to see. As far as {s} can tell, it's the room that's moving.",
      "Sometimes it's only a bad ear, so I did some tests. It isn't {p} ears. It's called E. cuniculi. I know. I didn't name it.",
      "It's a tiny parasite, and a lot of the rabbits you've met will be carrying it. Most of them never know. {n}'s has woken up.",
      "There's medicine every day, and it's slow. Put something soft on the floor, and take away anything {s} could fall off. It spreads in their wee, so give that pen a proper clean.",
      "I've seen them come back from a lot worse. Some of them keep a bit of a tilt, and they don't seem to mind. {S}'s still eating, look. That's what I go by."
    ]
  };
})(globalThis.LD);
