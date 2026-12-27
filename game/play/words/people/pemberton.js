/* Mr Pemberton. A retired clerk. He never shortens a word, and he does not have a cat.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital. {gone} is somebody who has just gone home, {ill} somebody poorly.
   PASS: when he might drop by, and why. CHAT: said when they are here to work. PASSING: said any time, or only on their way past when it has past: 1.
   now: said first when it is true today. if: only said when it is true. The names for those are in js/talk.js.
   a: answers, each with a tone, what you say, what they say back, and how it leaves them.
   TALE: a small story, told a bit at a time. wait: how many days since the last bit. ask and by: a later bit that depends on what you said. MIND: things you did that they remember. Each one comes up once */
(D => {
  D.HELP.pemberton = {
    good: ['desk', 'garden'],
    wont: 'am',
    q: 'Does not have a cat',
    no: 'Will not do mornings. He has views on mornings.'
  };
  D.PASS.pemberton = { at: [900, 1010], why: 'Taking his turn round the lane' };
  D.CHAT.pemberton = [
    'I answered the telephone in whole sentences. It is a dying art.',
    '{n} has very good manners. I shall not be saying it twice.',
    'The thumping? I find I sleep better with it.',
    '{n} and I sat together for an hour. Neither of us felt the need to say anything. It was most refreshing.',
    'I have sharpened the pencils. There were eleven. There are now eleven, and they are ready.',
    {
      t: 'I have made a list of everything that is wrong with this office. It is alphabetical.',
      a: [
        ['kind', 'That must have taken ages.', 'Two evenings. I enjoyed them both very much.', 8],
        ['blunt', "What's the worst one?", 'The stapler. I would rather not discuss it here.', 5],
        ['funny', 'Is "lists" on it?', 'It is not. I see nothing wrong under L.', -4]
      ]
    }
  ];
  D.PASSING.pemberton = [
    { past: 1, t: 'I take a turn round the lane at three. Today it was four minutes past. I blame the postman.' },
    { t: 'I do not have a cat. I would like that written down.' },
    { t: 'I have written to the council. Nothing is wrong. I like to keep my hand in.' },
    { t: 'I do not dislike people. I prefer them one at a time, and with notice.' },
    { t: 'I once saw a man staple a cheque. I think about it still.' },
    { t: 'There was hair on my cushion this morning. It is grey. So am I. I consider the matter closed.' },
    { t: 'I have bought tuna again. It was on offer, and I had run out of the other tuna.' },
    { t: 'Somebody said "no problem" to me in the post office. I had not suggested that there was one.' },
    { t: 'Your gate squeaks in B flat. I have oiled it. It now squeaks in B flat, but quietly.' },
    {
      t: 'I am told that I can be difficult. Do you find me difficult?',
      a: [
        [
          'kind',
          'Not once you get to know you.',
          'That is what they said at the office, at my leaving do. I had been there for forty years.',
          6
        ],
        ['funny', 'Only on days with a Y in.', 'Very good. I walked into that. I shall use it on the council.', 8],
        ['blunt', 'A bit, yes.', 'Thank you. People so rarely say so. Would you put it in writing?', 7]
      ]
    },
    {
      if: 'spring',
      t: 'A blackbird has begun singing outside my window at four in the morning. I have written down the tune.'
    },
    { if: 'summer', t: 'I have opened a window. That is as far as I intend to go with this weather.' },
    {
      if: 'autumn',
      t: 'The leaves on my path are from your tree. I have put them in a bag, and I have labelled the bag.'
    },
    { if: 'winter', t: 'I own two scarves, and I am wearing both. That is what is called planning.' },
    { now: 'rain', t: 'It is raining on my side of the wall as well. I thought you should know.' },
    { now: 'snow', t: 'I have cleared the snow from my path. I had some momentum, so I have cleared yours.' },
    {
      now: 'frost',
      t: 'The birdbath had frozen over. I went out to it with a kettle. One does what one can for a sparrow.'
    },
    {
      now: 'sunday',
      t: 'On a Sunday I read the whole newspaper, including the sport. One should know what is out there.'
    },
    {
      now: 'full',
      t: 'You have no empty pens. I counted them from my window. I should add that I was dusting, and not looking.'
    },
    { now: 'ill', t: 'I understand that {ill} is unwell. I have been walking on my toes.' },
    { now: 'gone', t: '{gone} has left, I gather. I had only just learned which one that was.' }
  ];
  D.TALE.pemberton = [
    {
      t: [
        'I play chess by post, with a gentleman in Norway. We have never met.',
        'It is his move. It has been his move for eleven weeks.'
      ]
    },
    {
      wait: 4,
      ask: 'weather',
      t: [
        'A card has come from Norway. He has moved a knight. Underneath, he asks what the weather is doing here.',
        'In nineteen years, he has never asked about the weather. What does one say?'
      ],
      a: [
        [
          'kind',
          "Tell him all about it. He'd like that.",
          'All of it? I have it written down, as it happens. Since 1987.',
          8
        ],
        ['funny', "Tell him it's raining cats.", 'I do not know anything about any cats.', 4],
        ['blunt', 'He wants to be friends.', 'After only nineteen years? It seems rather sudden.', 5]
      ]
    },
    {
      wait: 5,
      by: 'weather',
      t: [
        [
          'I sent him the weather. It came to four pages.',
          'He says it is the best letter he has ever had. He has also taken my bishop.'
        ],
        [
          'I told him that it was raining cats, as you suggested.',
          'He has written back to ask what mine is called. I now have a great deal to explain.'
        ],
        ['I asked him whether we are friends.', 'He says that he had assumed so since 2009. Nobody informed me.']
      ]
    },
    {
      wait: 5,
      t: [
        'He has sent a photograph. It is a man with a beard, on half a sofa. The other half is a rabbit.',
        'Nineteen years, and he never thought to mention the rabbit.'
      ]
    },
    {
      wait: 6,
      fx: { cash: 12 },
      t: [
        'He has offered me a draw. I was about to lose, and I believe he knew it. We start again on Monday.',
        'He put some Norwegian money in, for your rabbits. The bank tells me it is twelve pounds. I asked for a receipt.'
      ]
    }
  ];
  D.MIND.pemberton = {
    plugs: 'I have been wearing your earplugs. You will have to speak up.',
    tea: 'You make a very decent cup of tea. I have told nobody. They would all come.',
    chair: 'That chair by the wall is extremely comfortable. So the cat tells me.',
    asked: 'You asked me to take that cat in. I have considered it. The cat has declined.',
    spuds: 'You took my side in the matter of the potatoes. I have not forgotten it. I have made a note of the date.'
  };
  D.TIRED.pemberton = 'I find I am rather worn out. I blame the filing.';
})(globalThis.LD);
