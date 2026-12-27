/* Maureen. Runs the café, talks at speed, and calls everybody duck. Mr Oddy is her brother.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when she might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.PASS.maureen = { at: [930, 1035], why: "She's only shut the café for ten minutes" };
  D.PASSING.maureen = [
    { t: "I can't stop, duck. I've left the café with a man I don't know. He looked honest. He'd got a flask." },
    { t: "Are you eating? You're all wellies. Come in for a pie, and I'll pretend I've lost the bill." },
    { t: ["I said to her, I'm not one to talk.", 'Then I talked for forty minutes.'] },
    { t: "I've had my hair done. You don't have to say anything, duck. Everybody else has." },
    { t: "I've made thirty-one cups of tea today, and not drunk one of them. That's the café trade for you." },
    { t: "Somebody asked me for a flat white with oats in. I said, duck, that's porridge." },
    { t: "I put one of your posters up in the ladies'. They've got to read something." },
    { t: "There was a lady in asking if you did white ones. I said, it's a rescue, duck, not a paint shop." },
    { t: "That {n}'s the image of my Aunty Jean. It's the way {s} looks at your handbag." },
    { t: 'My brother rang. He said "Maureen", and then he said "bye". It\'s the longest we\'ve talked since Easter.' },
    { t: "I had the whole council in for their dinner. I've never heard so many people agree about gravy." },
    { t: "People tell me things. I don't ask. I just stand there with the teapot until they do." },
    {
      t: 'What do they say about my scones? Be honest, duck.',
      a: [
        ['kind', "They say they're the best for miles.", 'They never! Who said? Never mind who said. Have one.'],
        ['funny', 'They say you could shoe a horse with one.', 'Who said that? Was it my brother? It was my brother.'],
        [
          'blunt',
          'They could do with more butter.',
          "You're not wrong. I've been on a health kick, and so has everybody else, and I never told them."
        ]
      ]
    },
    {
      if: 'prices',
      t: "If you're selling cake on that stall, you charge what I charge. I'm not being undercut by a rabbit."
    },
    { if: 'spring', t: "It's all hot cross buns now till I say so. I've had a man in tears over the last one." },
    { if: 'summer', t: "It's too hot for soup, so nobody wants soup, so guess who's having soup." },
    { if: 'autumn', t: "It's parkin weather. I've made enough to build with." },
    { if: 'winter', t: "My windows are that steamed up, I've had three people order by drawing on them." },
    { now: 'sunday', t: "I'm shut on a Sunday. I've been round twice to check that I am." },
    {
      now: 'gone',
      t: "I hear {gone}'s gone home! I've told everybody. I told a man who'd only come in to ask the way."
    },
    { now: 'ill', t: "I heard about {ill}, so I've lit a candle. It's only a vanilla one, but it's the thought." },
    { now: 'fresh', t: "Is that the new one? Oh, look at that face. I'm off, before I do something silly." },
    { now: 'tired', t: "You're grey, duck. Go and sit down. I'd come and sit with you, only I've never learnt how." }
  ];
  D.TALE.maureen = [
    { t: "That hay I bring you on a Saturday. If my brother ever asks, you've never heard of me." },
    {
      wait: 5,
      ask: 'bales',
      t: [
        "He's asking, duck. He's started counting his bales, and he's never counted a thing in his life. Not even sheep.",
        'Should I own up?'
      ],
      a: [
        ['kind', "He'd want to know, wouldn't he?", "That's what worries me, duck."],
        ['funny', 'Blame the sheep.', "I did that yesterday. He's looking at them differently."],
        ['blunt', "Tell him, Maureen. It's his hay.", "Oh, you're right. I hate it when people are right before ten."]
      ]
    },
    {
      wait: 5,
      by: 'bales',
      t: [
        [
          'I went up to tell him. I got as far as "hay".',
          'He said, "Shut the gate on your way out." So that was that.'
        ],
        [
          'The sheep have been cleared. He sat up two nights with a torch and a flask.',
          'And who filled the flask, duck? I did.'
        ],
        ["I told him. I said, it's me, I've had your hay.", 'He said, "I know what a size five boot looks like."']
      ]
    },
    {
      wait: 6,
      t: [
        "Do you know what he's been doing? Leaving a bale out by the bottom gate, every Friday night, so I don't have to climb up to the top barn.",
        "He's known since the start. He's known the whole time."
      ]
    },
    {
      wait: 5,
      fx: { hay: 14 },
      t: [
        'I took him a pie up. I said, "You could have said." He said, "So could you."',
        "Fifty-eight years, and that's the nicest thing he's ever said to me. There's an extra bale by your shed."
      ]
    }
  ];
  D.MIND.maureen = {
    gone: "You said it rhymes with 'gone'. I've had it put on the menu, in brackets.",
    bone: "You said it rhymes with 'bone'. I've not slept.",
    field: "My brother's been counting. He's never counted in his life. You didn't say anything, did you?",
    bribe: "I've brought you that pie after all. It's on the wall. It isn't a bribe, it's just got meat in it."
  };
})(globalThis.LD);
