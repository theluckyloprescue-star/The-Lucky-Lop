/* Sam. Quiet, kind, and braver every week.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when Sam might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.sam = {
    good: ['sit', 'desk'],
    wont: 'stall',
    q: 'Good with anyone who is upset',
    no: 'Will not do the stall. Crowds are hard.'
  };
  D.PASS.sam = { at: [990, 1090], why: 'Going past, and thought it might be all right to stop' };
  D.CHAT.sam = [
    "{n} came and sat next to me. I didn't do anything. I think that was the trick.",
    "I've found out that if you carry a bucket, nobody asks you what you're doing.",
    'Is it all right if I do the far pens? They get the quiet end.',
    "There's a woodlouse living in the toolbox. I've been lifting the spanner out slowly.",
    "{n} sneezed, and I said bless you. Nobody laughed. I think that's when I knew I liked it here.",
    { if: 'summer', t: 'I put the ice bottles in the runs. {n} leant on one as if it was a bar.' },
    { now: 'ill', t: "I've put my coat over the end of {ill}'s pen, so it's darker. I don't need it back today." },
    { now: 'fresh', t: "I said hello to the new one. From over there. That's near enough for today." },
    { now: 'rain', t: "I like it here when it's raining. Nobody minds if you don't say much." }
  ];
  D.PASSING.sam = [
    { past: 1, t: "I was going past, and I thought I'd say hello. So, hello. That's it, really." },
    { t: "It's nice here. Nobody asks you anything. Except Ivy, and that's only about greens." },
    { t: 'I used to cross the road to avoid people. Now I cross it to see {n}.' },
    { t: 'I sat with {n} for twenty minutes. I only noticed I was nervous when it stopped.' },
    { t: "Rabbits don't mind if you look away first. I like that about them." },
    { t: "I practised saying good morning all the way here. Then I said good afternoon. It was nine o'clock." },
    { t: 'Somebody in the shop asked me how I was, so I told them. It turns out that it was only a thing people say.' },
    { t: "I've said eleven things to people today, and it's not even teatime." },
    {
      t: "Do you ever come out here when nobody's about? Just to sit?",
      a: [
        ['kind', 'All the time. Come whenever you like.', 'Thank you. I might, then.', 8],
        ['funny', "Only when I'm hiding from the forms.", "That's allowed. I won't say anything.", 6],
        ['nosy', "Why, what's up?", "Nothing. It's just better than the flat.", 5]
      ]
    },
    {
      t: "How do you ring somebody you don't know? I've got to ring a man about a boiler.",
      a: [
        ['kind', 'Write it down first. Then read it out.', 'I could do that. Could I do it from in here?', 8],
        ['funny', 'Put on a voice.', 'What, like a butler? I might, you know.', 7],
        ['blunt', 'You just ring them.', "Right. Yes. That's what everybody says.", -3]
      ]
    },
    { if: 'autumn', t: 'I like it when it gets dark early. It gives you an excuse.' },
    {
      if: 'winter',
      t: "The shed's warmer than my flat. I don't think it's the heater. I think it's all the breathing."
    },
    {
      if: 'spring',
      t: 'The birds start at about four. I know, because I was up. It was all right, actually, with them.'
    },
    { now: 'sunday', t: "Sunday's the long one, in the flat. So I've come here." },
    { now: 'gone', t: "I keep looking in {gone}'s pen. There's nobody in it, obviously. I just like to check." }
  ];
  D.TALE.sam = [
    { t: "There's a quiz at the café on a Thursday. I'm not going. I only read the poster." },
    {
      wait: 4,
      ask: 'quiz',
      t: ['I walked past the quiz last night. You can hear the questions from the bus stop.', 'I got seven.'],
      a: [
        [
          'kind',
          "I'll walk you to the door, if you like.",
          "Would you? You wouldn't have to come in. Just to the door.",
          8
        ],
        ['funny', 'You could win it from the bus stop.', "That's what I'd like. A team of one, outside.", 7],
        ['blunt', 'Go in, Sam.', "I know. I know. I'll think about it.", 1]
      ]
    },
    {
      wait: 5,
      by: 'quiz',
      t: [
        [
          'Thank you for walking me down there.',
          "I stood outside for a bit after you'd gone. Then somebody held the door open, so I had to."
        ],
        [
          'I did it from the bus stop again.',
          'Then Maureen came out and said if I was going to win it, I could win it in the warm.'
        ],
        ['You said go in, so I went in. It was loud.', 'I sat with the coats. Nobody minded.']
      ]
    },
    {
      wait: 5,
      t: [
        "I'm on a team now. It's me, and Keith, and a lady who only knows about ships.",
        'We came fourth. There were four teams.'
      ]
    },
    {
      wait: 6,
      fx: { you: 10 },
      t: [
        "We won. The last question was how many teeth a rabbit has got, and I stood up. I hadn't meant to stand up.",
        "Twenty-eight. The prize was a cake. I've brought you the half with the icing on."
      ]
    }
  ];
  D.MIND.sam = {
    ring: "I nearly put the phone down, that first time. Then you said I'd done well to ring.",
    quiet: "Mr Pemberton and I didn't say anything again today. It's getting to be a regular thing.",
    bus: "I don't practise on the bus any more. I just come in."
  };
  D.TIRED.sam = 'Would it be all right if I had a quiet day soon?';

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.sam = {
    sit: [
      "Is it all right if I sit here? You don't have to talk. We can just look.",
      "I was hoping you'd get the book out. I didn't like to ask.",
      "I've made you a tea, and put it next to you. I didn't want to interrupt."
    ],
    mine: ["That's when I came. I walked past the gate four times first."],
    before: ["I didn't know about this place yet. I think I'd have liked to."],
    theirs: ["That's {n}. I'd know that face anywhere. Ringing you up was the hardest thing I've ever done."],
    home: [
      "I didn't cry when {n} went. I cried on the bus. It's different.",
      "{n} used to sit with {p} back to me. That's how you know they trust you.",
      'I still say goodnight to {n}, in my head. Is that strange?',
      'I was nervous of {n} at first. I think {s} was nervous of me. We got there.'
    ],
    rab: [
      "That's {h} exactly. You can see {s}'s still making {p} mind up.",
      "{n} fell asleep next to me once. I didn't move for an hour. I couldn't feel my foot till Thursday."
    ],
    never: ['I never met {n}. {S} looks kind. Can a rabbit look kind? I think {s} does.'],
    here: ["{n} looks so frightened there. I know that face, because I've had it."],
    back: ['That was sad. But {s} had somewhere to come back to. That counts for a lot.'],
    gift: ['You kept it. I nearly took it back to the shop twice.'],
    gifts: ["That's a lot of people thinking about you. Isn't it?"],
    own: ["I like what you wrote. I've read it twice, if that's all right."],
    seen: ['I saw that one as well, but I thought it was only me.'],
    first: ["You look happy in these. I always look as if I'm waiting for a bus."],
    yard: [
      "That's before {x}. It looks so quiet. I like it now, though.",
      "You did all that. I don't think you stop and look at it much.",
      'I know every bit of that path. I used to count my steps.'
    ],
    week: [
      'That was a good week. All I remember is walking home, and not minding it.',
      'I like the ordinary weeks best. Nobody had to be brave.'
    ],
    bye: [
      "I'd better go. I've said a lot tonight, for me.",
      "Thanks for letting me look. I'll shut the door quietly.",
      "Goodnight. I'm going to walk home the long way."
    ]
  };
})(globalThis.LD);
