/* Asking on Thump for things to sell: who answers, what they've got, and what they say when they bring it round.
   Change anything between the quote marks. Everybody types and talks in their own way. Gary and Fern don't bother with capitals or apostrophes when they're typing */
(D => {
  /* the people who might answer. today and tomorrow: what they write when you pick them. bye: as they go */
  Object.assign(D.PEOPLE, {
    gary: { n: 'Gary', skin: 'a', hair: 'brown', top: 'navy', style: 'crop' },
    ode: { n: 'Mrs Ode', skin: 'd', hair: 'grey', top: 'purple', style: 'bun', glasses: 1 },
    lund: { n: 'Mr Lund', skin: 'a', hair: 'grey', top: 'green', style: 'short', glasses: 1 },
    fern: { n: 'Fern', skin: 'c', hair: 'pink', top: 'yellow', style: 'bob' },
    chen: { n: 'Mrs Chen', skin: 'b', hair: 'black', top: 'red', style: 'bob' },
    bell: { n: 'Mr Bell', skin: 'd', hair: 'black', top: 'cream', style: 'bald' },
    twelve: { n: 'Number 12', skin: 'b', hair: 'ginger', top: 'blue', style: 'curly' },
    busman: { n: 'The bus driver', skin: 'c', hair: 'black', top: 'navy', style: 'short' },
    smith: { n: 'Mrs Smith', skin: 'a', hair: 'blonde', top: 'purple', style: 'curly' }
  });
  D.GIVERS = {
    maureen: {
      now: "I'll pop round now, love. Get the kettle on.",
      on: "I'll pop round on {day}, love.",
      today: "I'll pop round this afternoon, love.",
      tomorrow: "I'll pop round tomorrow, love.",
      bye: "I'll not stop. I've left the kettle on."
    },
    gary: {
      now: 'nice one. ill come round now',
      on: 'nice one. ill be round on {day}',
      today: 'nice one. ill be round this afternoon',
      tomorrow: 'nice one. ill be round tomorrow',
      bye: 'Right. See you.'
    },
    ode: {
      now: "I'll come over now. I won't stay long.",
      on: "I'll call on {day}. I won't stay long.",
      today: "I'll call this afternoon. I won't stay long.",
      tomorrow: "I'll call tomorrow. I won't stay long.",
      bye: 'Good luck with it. Stand up straight when you take the photo.'
    },
    lund: {
      now: "I'm not doing anything. I'll walk over now.",
      on: "I'm free on {day}. I'll walk over.",
      today: "I'm free this afternoon. I'll walk over.",
      tomorrow: "I'm free tomorrow. I'll walk over.",
      bye: "I'll go the long way home. It's a nice day for it, or it might be."
    },
    fern: {
      now: 'yay ok!! on my way',
      on: 'yay ok!! see you on {day}',
      today: 'yay ok!! see you this afternoon',
      tomorrow: 'yay ok!! see you tomorrow',
      bye: 'Say hi to everybody! The rabbits, I mean. And you.'
    },
    chen: {
      now: "Good. I'll bring it now.",
      on: "Good. I'll be there on {day}.",
      today: "Good. I'll be there this afternoon.",
      tomorrow: "Good. I'll be there tomorrow.",
      bye: "That's one shelf clear. Eleven to go."
    },
    bell: {
      now: "Lovely. I'll come round now.",
      on: "Lovely. I'll be round on {day}.",
      today: "Lovely. I'll be round this afternoon.",
      tomorrow: "Lovely. I'll be round tomorrow.",
      bye: "I'd stop for a chat, but this is a chat, isn't it? So I've had one."
    },
    twelve: {
      now: 'Number 12 will be round in a bit.',
      on: 'Number 12 will be round on {day}.',
      today: 'Number 12 will be round this afternoon.',
      tomorrow: 'Number 12 will be round tomorrow.',
      bye: "You know where I am. It's on the door."
    },
    busman: {
      now: "I'm on my break. I'll come straight over.",
      on: "I'm off on {day}. I'll come over.",
      today: "I finish at two. I'll come straight over.",
      tomorrow: "I'm off tomorrow. I'll come over.",
      bye: "I'd better get back. There'll be a queue."
    },
    smith: {
      now: "Oh, good. I'll come now.",
      on: "Oh, good. I'll come on {day}.",
      today: "Oh, good. I'll come this afternoon.",
      tomorrow: "Oh, good. I'll come tomorrow.",
      bye: "I'll have a look at the rabbits on my way out, if that's all right."
    }
  };

  /* n: what it is. the: the same with "the". note: what's right or wrong with it. like: what similar ones fetch. p: three prices to choose from.
     ok: which one's right, counting from 0. The note always gives it away: something wrong means less, better than usual means more.
     who: whose it is. say: their comment. gate: what they tell you when they bring it. ty: the right thing to write back. more: 1 when there's more than one of them */
  D.SELL = [
    {
      k: 'teapot',
      n: 'a teapot',
      the: 'the teapot',
      note: 'The lid is missing.',
      like: 'With a lid, they sell for £9.',
      p: [2, 6, 12],
      ok: 1,
      who: 'maureen',
      say: "I've a teapot. The lid's gone, but it pours lovely.",
      gate: "There you are, love. Don't go looking for the lid. I've looked.",
      ty: 'Thank you for the teapot. Nobody asked about the lid.'
    },
    {
      k: 'jigsaw',
      n: 'a jigsaw',
      the: 'the jigsaw',
      note: "A thousand pieces. She's counted them. All there.",
      like: 'When nobody has counted, they sell for £4.',
      p: [2, 4, 7],
      ok: 2,
      who: 'ode',
      say: "A jigsaw, one thousand pieces. I've counted them twice.",
      gate: "It's a canal. There's a great deal of sky in it.",
      ty: 'Thank you for the jigsaw. We believed you about the pieces.'
    },
    {
      k: 'gnome',
      n: 'a garden gnome',
      the: 'the gnome',
      note: "He's facing away from you.",
      like: 'Gnomes like him sell for £7.',
      p: [2, 7, 15],
      ok: 1,
      who: 'twelve',
      say: "Number 12 here. I've got a gnome you can have. He won't look at me.",
      gate: "I'm Number 12. This is him. He was like that when I got him.",
      ty: "Thank you for the gnome. He never looked at us either, but he's got a garden now."
    },
    {
      k: 'bread',
      n: 'a bread maker',
      the: 'the bread maker',
      note: 'Boxed. Never used.',
      like: 'Used ones sell for £9.',
      p: [4, 9, 14],
      ok: 2,
      who: 'gary',
      say: 'got a bread maker. never been out the box',
      gate: "There you go. It was a present. Don't tell my sister.",
      ty: "Thank you for the bread maker. We won't tell your sister."
    },
    {
      k: 'lamp',
      n: 'a desk lamp',
      the: 'the lamp',
      note: 'It works if you hold the switch.',
      like: 'Lamps that behave sell for £10.',
      p: [5, 10, 14],
      ok: 0,
      who: 'lund',
      say: "I've got a desk lamp. It works if you hold the switch.",
      gate: 'You do get used to holding it. I read a whole book like that.',
      ty: 'Thank you for the lamp. We held the switch the whole time.'
    },
    {
      k: 'books',
      n: 'a box of paperbacks',
      the: 'the paperbacks',
      note: 'Eleven books. One has no last page.',
      like: 'A dozen good ones sell for £8.',
      p: [2, 6, 11],
      ok: 1,
      who: 'fern',
      say: 'ive got 11 books!! one hasnt got its last page sorry',
      gate: 'I know how it ends, if anybody asks. It was the brother.',
      ty: 'Thank you for the books. We told them about the brother.',
      more: 1
    },
    {
      k: 'blanket',
      n: 'a wool blanket',
      the: 'the blanket',
      note: 'Made by hand. Very warm.',
      like: 'Shop ones sell for £8.',
      p: [3, 8, 13],
      ok: 2,
      who: 'smith',
      say: 'I knitted my grandson a blanket. He says he wanted a scooter.',
      gate: "It's ever so warm. He'll be sorry in January.",
      ty: "Thank you for the blanket. It's keeping somebody's knees warm already."
    },
    {
      k: 'cuckoo',
      n: 'a cuckoo clock',
      the: 'the clock',
      note: 'The cuckoo is always late.',
      like: 'Cuckoos who are on time sell for £14.',
      p: [2, 9, 18],
      ok: 1,
      who: 'bell',
      say: "I've got a cuckoo clock. He does come out, just not on the hour.",
      gate: 'Give him till about ten past.',
      ty: "Thank you for the cuckoo clock. He came out for the buyer. We'd all given up."
    },
    {
      k: 'mugs',
      n: 'four mugs',
      the: 'the mugs',
      note: 'All the same, for once.',
      like: 'A set of four sells for £6.',
      p: [1, 6, 14],
      ok: 1,
      who: 'busman',
      say: "Four mugs, all the same. They're from the depot. Everybody's got their own now.",
      gate: "I've washed them. I've washed them twice, actually. It's a depot.",
      ty: 'Thank you for the mugs. All four went to the same home.',
      more: 1
    },
    {
      k: 'radio',
      n: 'a kitchen radio',
      the: 'the radio',
      note: "It gets one station. It's a good one.",
      like: 'Ones that get them all sell for £11.',
      p: [6, 11, 16],
      ok: 0,
      who: 'gary',
      say: 'kitchen radio. only gets one station. its a good one tho',
      gate: "It's all brass bands. You stop noticing after a bit.",
      ty: 'Thank you for the radio. The buyer likes brass bands.'
    },
    {
      k: 'picnic',
      n: 'a picnic basket',
      the: 'the picnic basket',
      note: 'Never opened. It always rained.',
      like: 'Used ones sell for £8.',
      p: [3, 8, 12],
      ok: 2,
      who: 'chen',
      say: "I've got a picnic basket, never opened. Every time we plan a picnic, it rains.",
      gate: 'The plates have still got their stickers on. So have the forks.',
      ty: "Thank you for the picnic basket. It hasn't rained since."
    },
    {
      k: 'birds',
      n: 'a bird table',
      the: 'the bird table',
      note: "The white bits aren't paint.",
      like: 'Clean ones sell for £11.',
      p: [2, 8, 16],
      ok: 1,
      who: 'lund',
      say: "There's a bird table you could have. It's been very popular.",
      gate: "That's not paint, I'm afraid.",
      ty: "Thank you for the bird table. It's popular again already."
    },
    {
      k: 'wellies',
      n: 'a pair of wellies',
      the: 'the wellies',
      note: 'Both are left feet.',
      like: 'Proper pairs sell for £8.',
      p: [2, 8, 12],
      ok: 0,
      who: 'bell',
      say: "Pair of wellies, hardly worn. They're both left feet, so I only went in circles.",
      gate: "If you know anybody with two left feet, they're laughing.",
      ty: 'Thank you for the wellies. They went to a man who dances like that anyway.',
      more: 1
    },
    {
      k: 'horse',
      n: 'a painting of a horse',
      the: 'the painting',
      note: 'It might be a dog.',
      like: 'Pictures like it sell for £10.',
      p: [3, 10, 25],
      ok: 1,
      who: 'ode',
      say: "I've got a painting of a horse. I painted it myself. It is a horse.",
      gate: "People will tell you it's a dog. You're to tell them it's a horse.",
      ty: "Thank you for the painting. They knew it was a horse. We'd told them."
    },
    {
      k: 'typewriter',
      n: 'an old typewriter',
      the: 'the typewriter',
      note: "It's got every key. Even the odd ones.",
      like: 'With a few keys gone, they sell for £8.',
      p: [3, 8, 15],
      ok: 2,
      who: 'chen',
      say: "My old typewriter. It's got every key, and I've oiled them all.",
      gate: 'I wrote to the council on that every week for nine years. They gave in.',
      ty: "Thank you for the typewriter. It's gone to somebody with a council."
    },
    {
      k: 'toaster',
      n: 'a toaster',
      the: 'the toaster',
      note: 'Two slots. Both work.',
      like: 'Toasters like it sell for £6.',
      p: [1, 6, 15],
      ok: 1,
      who: 'twelve',
      say: 'Number 12 again. Do you want a toaster?',
      gate: "There's nothing the matter with it. I've gone off toast.",
      ty: 'Thank you for the toaster. We hope you find something else you like.'
    },
    {
      k: 'guitar',
      n: 'a guitar',
      the: 'the guitar',
      note: 'One of the strings is missing.',
      like: 'With all six, they sell for £17.',
      p: [4, 11, 17],
      ok: 1,
      who: 'fern',
      say: 'my guitar!! its only got 5 strings but who needs 6',
      gate: "I can play three songs on it. One of them's sort of the same as the other one.",
      ty: 'Thank you for the guitar. Somebody out there has five strings and a dream.'
    },
    {
      k: 'chairs',
      n: 'two deckchairs',
      the: 'the deckchairs',
      note: "Good as new. They've never seen the sun.",
      like: 'Faded ones sell for £8 a pair.',
      p: [4, 8, 13],
      ok: 2,
      who: 'busman',
      say: "Two deckchairs, good as new. We got them for the balcony. We haven't got a balcony.",
      gate: "Mind your fingers. They don't fold when you want, and then they do.",
      ty: 'Thank you for the deckchairs. They went to somebody with a balcony.',
      more: 1
    },
    {
      k: 'tins',
      n: 'three cake tins',
      the: 'the cake tins',
      note: "They're stuck inside each other.",
      like: 'Three that come apart sell for £9.',
      p: [4, 9, 14],
      ok: 0,
      who: 'smith',
      say: "Three cake tins, one inside the other. I can't get them apart.",
      gate: "Next door had a go as well. He's got a vice.",
      ty: "Thank you for the cake tins. They're still together. It's quite romantic.",
      more: 1
    },
    {
      k: 'records',
      n: 'a record player',
      the: 'the record player',
      note: 'It plays a bit too fast.',
      like: 'Ones that keep time sell for £16.',
      p: [4, 10, 16],
      ok: 1,
      who: 'lund',
      say: 'My record player still turns. It turns a bit fast, if anything.',
      gate: "Everybody sounds very keen on it. You'd be surprised how nice that is.",
      ty: 'Thank you for the record player. The slow songs are over much sooner.'
    },
    {
      k: 'sledge',
      n: 'a sledge',
      the: 'the sledge',
      note: 'Thirty years old, and as strong as ever.',
      like: 'New plastic ones sell for £6.',
      p: [3, 6, 12],
      ok: 2,
      who: 'maureen',
      say: "There's a sledge in my shed that's done thirty winters. It's not finished yet.",
      gate: "That's had three children and a husband down that hill. Not all at once. Well. Once.",
      ty: 'Thank you for the sledge. The new people have got a hill.'
    },
    {
      k: 'mirror',
      n: 'a mirror',
      the: 'the mirror',
      note: 'Cracked in one corner.',
      like: 'Without a crack, they sell for £12.',
      p: [3, 7, 12],
      ok: 1,
      who: 'twelve',
      say: "Number 12. I've got a mirror with a crack in it. Only a small one.",
      gate: "I didn't do it. I'd like that known.",
      ty: "Thank you for the mirror. We've told everybody it wasn't you."
    },
    {
      k: 'chess',
      n: 'a chess set',
      the: 'the chess set',
      note: 'One of the knights is a salt pot.',
      like: 'A whole set sells for £10.',
      p: [2, 6, 10],
      ok: 1,
      who: 'gary',
      say: 'chess set. one of the horses is a salt pot',
      gate: "It's the black one. You'd not know, in the dark.",
      ty: 'Thank you for the chess set. The salt pot won its first game.'
    },
    {
      k: 'sewing',
      n: 'a sewing machine',
      the: 'the sewing machine',
      note: 'Just been serviced.',
      like: 'Ones that need a service sell for £12.',
      p: [6, 12, 18],
      ok: 2,
      who: 'smith',
      say: "My sewing machine wants a new home. It's just been serviced. I've gone over to knitting.",
      gate: "The man said it's the best one he's seen all year. He sees a lot of them.",
      ty: "Thank you for the sewing machine. It's already made some curtains."
    }
  ];
})(globalThis.LD || (typeof require !== 'undefined' ? (require('../js/data.js'), globalThis.LD) : {}));
