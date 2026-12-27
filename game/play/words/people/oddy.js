/* Mr Oddy, the hay farmer. Maureen's brother. She got all the words.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when he might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.PASS.farmer = { at: [670, 790], why: 'Stopped the tractor for a minute' };
  D.PASSING.farmer = [
    { past: 1, t: "I'm not stopping. The engine's running, and I'd only have to start it again." },
    { t: "Smell that bale. Go on. That's a field in a good mood." },
    { t: "It'll rain by four. I'm not guessing. The sheep have sat down." },
    { t: "I talked to a man yesterday, so that's me done till Thursday." },
    { t: "My sister had all the words. There weren't any left when I came along." },
    { t: "I've nothing to say. I thought I'd come and not say it here." },
    { t: 'That {n}. Good feet.' },
    { t: "That rabbit I had used to sit on the tractor. It's never run right since." },
    { t: "Folk ask me what's in the hay. The field's in it." },
    { t: 'You want a bigger shed. Everybody does. Then you fill it.' },
    {
      t: "Green hay's sweet hay. If it's yellow and it makes you sneeze, I'd not give it to a rabbit. I'd not give it to my cousin."
    },
    {
      t: 'Do you name all of them?',
      a: [
        ['kind', 'Every one.', "I've four hundred sheep, and three of them have got names. All Janet."],
        ['funny', "No, that one's just called Rabbit.", "Sensible. That's how I'd do it."],
        ['blunt', "Don't you?", "I did once. Then I couldn't sell her."]
      ]
    },
    { if: 'spring', t: "Lambs. I've not slept since Sunday. They all look the same, and I know every one of them." },
    { if: 'summer', t: "Cut it Tuesday, turned it Wednesday, worried all day Thursday. That's hay." },
    { if: 'autumn', t: "The barn's full, and there's no better feeling. Don't tell the wife I said that." },
    { if: 'winter', t: "Sheep don't mind the cold, and rabbits don't. It's only us that goes on about it." },
    { now: 'hot', t: ['Hot.', "That's all I've got."] },
    { now: 'frost', t: "The ground's hard this morning. So was the bread." },
    { now: 'hay', t: "You're low on hay. I could see from the road. Ring me." },
    { now: 'sunday', t: "Sunday. It's the same as the others, with a tie on." },
    { now: 'gone', t: ["One's gone home, then. Good.", "That's two more words than I'd planned."] },
    { now: 'ill', t: "Heard there's one poorly. I've put a soft bale by for you. It goes down easier." }
  ];
  D.TALE.farmer = [
    { if: 'sister', t: ["I'm a bale short. Every Saturday.", 'Funny, that.'] },
    {
      wait: 4,
      ask: 'bale',
      t: 'My sister brings you a bale of a Saturday, does she?',
      a: [
        ['kind', "She does. It's been a godsend.", 'Right. Good.'],
        ['funny', "I've never heard of her.", 'No. Nor have I.'],
        ['blunt', 'Yes. I thought you knew.', 'I do know. I was asking if you did.']
      ]
    },
    {
      wait: 5,
      by: 'bale',
      t: [
        'A godsend, you said. I told the dog. He thought it was a good word as well.',
        "I saw that woman you've never heard of. She was going up my field with a wheelbarrow, in her good shoes.",
        "She thinks I don't know. Don't tell her that I do. She'd only stop."
      ]
    },
    {
      wait: 5,
      t: "I've started leaving it down by the bottom gate. That top barn's steep, and she's not as young as she says."
    },
    { wait: 6, t: ['She brought me a pie up.', 'It was a good pie.'] }
  ];
  D.MIND.farmer = {
    dry: "I said it'd stay dry. You remember. I don't like to mention it.",
    front: 'It goes in at the front end. I told my dog that one.'
  };
})(globalThis.LD);
