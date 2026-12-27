/* Femi. Up at five, with four dogs called Gravy, Susan, Duke and Duke.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when he might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.femi = {
    good: ['am', 'drive'],
    wont: 'desk',
    q: 'Up at five, with four dogs',
    no: 'Will not do the phone. The dogs join in.'
  };
  D.PASS.femi = { at: [660, 770], why: 'On the second walk of the day' };
  D.CHAT.femi = [
    "Four dogs walked before six. {n} isn't impressed.",
    "The dogs can smell rabbit on me. They think I've got a secret. I have.",
    { if: 'morning', t: "Good morning. It's been good for hours. You missed most of it." },
    'I still think about Nutmeg climbing into that box by herself. Anyway, where do you want this hay?',
    'I told Susan about {n}. She went and sat by the front door with her lead.',
    { now: 'rain', t: 'The dogs took one look at this and went back to bed. I was quite jealous.' },
    { now: 'ill', t: "I went past {ill} on tiptoe. In wellies. It's harder than it sounds." }
  ];
  D.PASSING.femi = [
    { past: 1, t: "This is only the second walk. The first one's the quiet one." },
    { t: 'Two of mine are called Duke. They both came with it, and nobody wanted to be the one to change.' },
    { t: "I've got dog hair on a jumper I haven't bought yet." },
    { t: "Gravy's scared of the toaster, so we just have bread." },
    { t: "Five in the morning's lovely, you know. There's nobody in it." },
    { t: 'A man asked me if they were all mine. I said no, I just like carrying the bags.' },
    { t: "Somebody threw a stick for Gravy. He looked at them as if they'd dropped it." },
    { t: 'I worked out that I walk eleven miles a day. My trousers have started handing in their notice.' },
    {
      t: "They've asked me to bring the dogs to the school. To calm the children down. Have you met my dogs?",
      a: [
        ['kind', "They'd be brilliant at it.", 'Susan would. The rest would be sent to the head.', 6],
        ['funny', 'Who calms the dogs down?', 'I do. And who calms me down? Exactly.', 8],
        [
          'blunt',
          "I'd say no to that.",
          "I've already said yes. I say yes to everything. That's how I've got four dogs.",
          3
        ]
      ]
    },
    {
      if: 'summer',
      t: "I put my hand on the road before I let them walk on it. If it's too hot for me, it's too hot for feet. Same goes for your slabs."
    },
    {
      if: 'autumn',
      t: "Leaves everywhere. One Duke rolls in them, and the other one goes round. That's how you tell."
    },
    { if: 'winter', t: 'It was so dark when I set off, I said sorry to a bin. Nobody saw. Well, Susan saw.' },
    { if: 'spring', t: "It's light at five now. I can see what I've been treading in since October." },
    { now: 'snow', t: "Duke's never seen snow before. He's barked at all of it." },
    {
      now: 'hot',
      t: 'I did the walk at four this morning, before it got hot. Even the dogs thought that was a bit much.'
    },
    { now: 'sunday', t: 'I have a lie-in on Sundays. Twenty past five.' },
    { now: 'gone', t: 'I waved {gone} off, and then I just stood there for a bit. With a shovel.' }
  ];
  D.TALE.femi = [
    { t: "People keep asking if I'm getting a fifth dog. No. Four's the right number of dogs." },
    {
      wait: 4,
      t: [
        "There's a dog at the kennels. That's all. I'm just saying that there's a dog there.",
        "She's got one ear up and one ear down, and she's been there for months."
      ]
    },
    {
      wait: 3,
      ask: 'friday',
      t: "I'm only having her till Friday. They're painting the kennels.",
      a: [
        ['kind', "That's really good of you.", "It's only till Friday.", 6],
        ['funny', 'Which Friday?', "Don't. That's what they said at home.", 8],
        ['blunt', "You've got a fifth dog, Femi.", "I've got a guest.", 2]
      ]
    },
    {
      wait: 6,
      by: 'friday',
      t: [
        "You said it was good of me, so I've had to stick with it. She's still here. The kennels are doing a second coat.",
        "You asked me which Friday. We've had a couple of them now. I've stopped looking at the calendar.",
        "She isn't a fifth dog. She's just got a bed, and a bowl, and a hook for her lead."
      ]
    },
    {
      wait: 5,
      t: ["She's called Friday. I've had it put on the tag.", 'So it turns out five was the right number of dogs.']
    }
  ];
  D.MIND.femi = {
    box: "I still look for a box every morning when I open up. There hasn't been one. That's good, isn't it?",
    bang: 'The dogs have come out of the bath. It only took them a week.',
    carpark: "I've changed you in my phone. You're Rabbit Shed, brackets, nice."
  };
  D.TIRED.femi = "I got up at six today. Six. That's a lie-in. Something's wrong.";
})(globalThis.LD);
