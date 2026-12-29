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

  /* looking through the scrapbook with you, of an evening. One of each at most in an evening, and the next one along the next time.
     sit: as you both sit down. mine: the week they first came. before: a week before that. home: a week when somebody they knew went home.
     rab: a page about somebody they knew. never: one who went home before they came. here: one who's still here. back: a week when somebody came back.
     gift, gifts: the presents page, if they gave you something and if they didn't. own: a week with your own words on it. seen: the things you noticed.
     first: your photo on page one. yard: the yard as it was, before {x} was there. week: any other week. bye: when you shut the book */
  D.LOOKING.pemberton = {
    sit: [
      'I shall sit down, if I may. I have washed my hands.',
      'I see that you have stuck them in straight. Very nearly straight.',
      'I have brought my magnifying glass. One likes to be thorough.'
    ],
    mine: ['That was the week I called about the thumping. I have grown rather fond of it.'],
    before: ['This was before we had been introduced. I heard most of it through the wall.'],
    home: [
      '{n} had beautiful manners. I have thought of {h} on several Tuesdays.',
      'I did not say goodbye to {n} properly. I nodded, and I believe that {s} understood.',
      '{n} once sat on my shoe for a quarter of an hour. I did not need the shoe.',
      'I do hope that somebody is speaking to {n} in whole sentences.'
    ],
    rab: [
      'A very good likeness. {S} looked exactly like that whenever I was talking.',
      'I do not have favourites. If I did, I should ask you to stop at this page.'
    ],
    never: ['I was never introduced to {n}. I believe that I heard {h}, however.'],
    here: ['How anxious {s} looks. I am happy to say that {s} ignored me completely this morning.'],
    back: ['That was a difficult week. You were very kind to {h}. I ought to have said so at the time.'],
    gift: ['You have kept it. I still have the receipt, in case you did not care for it.'],
    gifts: ['What a great many kindnesses. Have they all been thanked? In writing?'],
    own: ['You have a very clear hand. I shall say no more, except that it is a pleasure to read.'],
    seen: ['You notice a great deal. I had thought that I was the only one.'],
    first: ['I see that you are pulling a face. I shall look at the other three.'],
    yard: [
      'This must be before {x}. One would hardly know the place.',
      'I can see all of this from my window. One does not look, of course. One glances.',
      'I have a photograph of my own street in 1961. It has changed a good deal less.'
    ],
    week: [
      'A most satisfactory week. I made a note of it at the time.',
      'I remember it well. Somebody had left the gate open. I closed it.'
    ],
    bye: [
      'It is late. I must go home, to nobody in particular.',
      'Thank you. I do not often look back. It was not as bad as I had expected.',
      'Goodnight. I shall see myself out. I know about the step.'
    ]
  };
})(globalThis.LD);
