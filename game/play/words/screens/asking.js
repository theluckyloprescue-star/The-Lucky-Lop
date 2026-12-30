/* Asking on Thump for things to sell.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).asking = {
  thingsToSell: 'Things to sell',
  hasAnybodyGot: 'Has anybody got something we could sell for the rabbits?',
  putItUp: 'Post it',
  yesPlease: 'Yes please',
  pickOne: "Pick one, and they'll bring it round.",
  peopleHaveSheds: "People have sheds full of things they don't need. Ask, and see what comes back.",
  notYet: 'Not yet',
  oneAtATime: 'One post at a time',
  askAgainOn: day => `You can ask again on ${day}`,
  isBringing: (who, n, day) => `${who} is bringing ${n} ${day}.`,
  thisAfternoon: 'this afternoon',
  today: 'today',
  tomorrow: 'tomorrow',
  isAtTheGateWith: (who, n) => `${who} is at the gate, with ${n}`,
  youHave: (n, who) => `You've got ${n}, from ${who}.`,
  leftByTheGate: (who, n) => `${who} couldn't wait, and left ${n} for you`,
  seeWhat: who => `${who} has brought you something`,
  talkTo: who => 'Talk to ' + who,
  thankYou: 'Thank you',
  askOnThump: 'Ask on Thump',
  thingsSold: 'Things sold',
  theLastOfThe: 'The last of the donated things, sold'
};
