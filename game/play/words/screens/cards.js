/* Making a thank-you card.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).cards = {
  /* the page on the computer */
  makeACard: 'Make a card',
  youOwe: 'Everybody who gives you something gets a card. You make it yourself.',
  waiting: n => `${n === 1 ? 'One card is' : `${n} cards are`} in the box, waiting for the postman.`,
  /* at the table */
  chooseAFront: 'Choose a front.',
  paper: 'Paper',
  fronts: { rab: 'A rabbit', heart: 'Hearts', flower: 'Flowers', carrot: 'Carrots', words: 'Thank you' },
  thats: name => `That's ${name}. Tap again for somebody else.`,
  theOneYouMade: 'One you made',
  itThanksThemTwice: 'One you made for the stall. It thanks them twice.',
  thank: 'THANK',
  you: 'YOU',
  tapToStick: 'Pick a sticker, and tap the card.',
  dragThem: 'You can drag them about.',
  thatsEveryOne: "That's every sticker you've got.",
  stickers: {
    heart: 'Heart',
    star: 'Star',
    flower: 'Flower',
    leaf: 'Leaves',
    carrot: 'Carrot',
    paw: 'Paw print',
    bow: 'Bow',
    sun: 'Sun'
  },
  peelOneOff: 'Peel one off',
  toWho: who => `For ${who}.`,
  loveFrom: 'Love from everybody at The Lucky Lop',
  loveFromYou: name => `Love from ${name}, and the rabbits`,
  intoTheEnvelope: 'Into the envelope',
  stickAStamp: 'Pick a stamp, and stick it on.',
  stamps: ['Rabbit', 'Carrot', 'Flower', 'Heart'],
  perfect: 'Perfect.',
  stillCounts: 'It still counts, wherever you put it.',
  postIt: 'Post it',
  popItIn: 'Pop it in the box.',
  posted: [
    'Posted. The postman takes them when he comes.',
    "Posted. That'll be on somebody's fridge by the weekend.",
    'Posted. You heard it land.',
    "Posted. It's a good feeling, that.",
    'Posted. Somebody will read that twice.'
  ],
  keepThatOne: "Posted, and you made it yourself. They'll keep that one.",
  nextCard: n => `Next card (${n} to go)`,
  enoughForNow: 'Enough for now',
  thatsEverybody: "That's everybody",
  next: 'Next',
  back: 'Back',
  notNow: 'Not now',
  /* the card on the front of the post box */
  nextPost: 'NEXT POST',
  nowAndThen1: 'now',
  nowAndThen2: 'and then',
  /* Ivy. These are the same as they've always been */
  ivyHasMovedTo: "Ivy's moved. Now she's sitting on a different part of the letter.",
  ivyHasGoneShe: "Ivy's gone. She was finished anyway."
};
