/* Ash. Used to work in a bank. Likes a list, a column, and getting it right.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when Ash might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.ash = {
    good: ['am', 'pm', 'eyes', 'drive', 'desk', 'sit'],
    wont: '',
    q: 'Paid, and worth it',
    no: '',
    paid: 1
  };
  D.PASS.ash = { at: [840, 960], why: 'Having a day off, on purpose' };
  D.CHAT.ash = [
    'All done before nine. I like a list.',
    'I get paid for this. I keep checking.',
    "I moved the hay so it's easier to reach. Ivy's moved it back.",
    "{n}'s doing well. I've written it down, with the time.",
    "I've put the buckets in order of size. Somebody had them in order of colour. I think it was Brenda.",
    "I had four minutes spare, so I counted the pegs. There are sixty-one. One of them isn't ours.",
    "{n} trod on my clipboard. I've kept the footprint, because it's the best page in there.",
    {
      if: 'rota',
      t: "I've put Brenda's rota on the computer. She's gone over the screen in purple pen. We're talking about it."
    },
    {
      t: "I've made a list of what could go wrong today. Do you want to see it?",
      a: [
        [
          'kind',
          "Go on. It's good to be ready.",
          "There are nineteen things on it. We've had four of them already.",
          7
        ],
        ['funny', 'Am I on it?', 'Twice.', 9],
        ['blunt', 'No, thanks.', "That's all right. That was number six.", 4]
      ]
    },
    { now: 'hay', t: "We're nearly out of hay. I've counted it twice, because I didn't like the answer." },
    { now: 'stall', t: "It's the stall tomorrow, so I've ironed the tablecloth. Nobody asked me to." },
    {
      now: 'ill',
      t: "{ill}'s medicine is at eight and at eight. I've set an alarm, and another alarm in case the first one sulks."
    },
    { now: 'frost', t: "I've gritted the path, the step, and the bit where you always slip." }
  ];
  D.PASSING.ash = [
    { past: 1, t: "It's my day off. I've only come to see if anybody's put the brooms back." },
    { t: 'I used to work in a bank. It was quieter, but nobody ever fell asleep on my foot.' },
    { t: 'People ask me if I miss the bank. I miss the chair.' },
    {
      t: "At the bank, if something went missing, you filled in a form. Here, there's a rabbit behind the shed with it."
    },
    { t: "My old manager rang to ask if I'd come back. I held the phone up to {n}. I think he got the idea." },
    { t: "I like it when the hay comes. You can see exactly how much you've done." },
    { t: "Somebody told me to be more spontaneous. I've put it in for Thursday." },
    {
      if: 'summer',
      t: "It's two degrees cooler on the north side. I've moved the water bowls there, and my sandwiches."
    },
    {
      if: 'winter',
      t: "Check the water twice, morning and night. The top can look fine, and it's ice all the way up the spout."
    },
    {
      if: 'autumn',
      t: "I counted the leaves on the step this morning. I've stopped now. I could feel it getting hold of me."
    },
    { if: 'spring', t: "I've done a spring clean. The shed's got a floor. It's grey. Who knew?" },
    { now: 'sunday', t: 'I do the sums on a Sunday. They came out right first time, so I did them again.' },
    {
      now: 'gone',
      t: "{gone} went home with a folder. I did tabs. The family said they'd never been given tabs before."
    }
  ];
  D.TALE.ash = [
    { t: ["The petty cash is out by fourteen pence. It's only fourteen pence, so it's fine.", "It isn't fine."] },
    {
      wait: 3,
      ask: 'pence',
      t: [
        "I've been back through every receipt you've got. One of them just says 'biscuits, assorted'.",
        "I've rung the shop. They remember the biscuits. Should I let it go?"
      ],
      a: [
        ['kind', "If it's bothering you, find it.", "Thank you. People don't usually say that.", 9],
        ['funny', 'Follow the crumbs.', "That's the plan. I've drawn a diagram.", 8],
        ['blunt', "Ash, it's fourteen pence.", "That's what it wants you to think.", 1]
      ]
    },
    {
      wait: 4,
      by: 'pence',
      t: [
        ["You said find it, so I've asked everybody, nicely.", "Keith went red. I've got a suspect."],
        [
          'I followed the crumbs. They go behind the tool shed.',
          "There's a chair back there that I didn't know about, and a mug with 'Keith' on it."
        ],
        ['I did let it go. For a whole afternoon.', 'Then I saw Keith shut the biscuit tin a bit too quickly.']
      ]
    },
    {
      wait: 4,
      t: [
        'It was Keith. He took a custard cream one wet Tuesday, and he put the money in for it himself.',
        'He put in too much. We owe him fourteen pence.'
      ]
    },
    {
      wait: 4,
      t: ["I've paid him back, with a receipt.", "He's had it framed. It's up in his greenhouse, over the tomatoes."]
    }
  ];
  D.MIND.ash = {
    wait: 'You said "not yet" when I asked about the job. I\'ve still got it on a list.',
    both: "You said we could have the wall and the computer. We've got both now. I've had to make a third thing, to say which one's right."
  };
  D.TIRED.ash = "I've put a day off on the list. I'm just waiting for you to tick it.";
})(globalThis.LD);
