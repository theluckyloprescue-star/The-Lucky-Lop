/* Paying once for the whole game. It's a purchase, and never a donation.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).store = {
  theWholeGame: 'The whole game',
  firstDaysFree: n => `The first ${n} days of every rescue are free. One payment opens the rest of the game, for good.`,
  nothingElse: "There are no adverts, and there's nothing else to buy.",
  youPayOnce: "You pay once, through Google Play. It's a purchase, not a donation.",
  needInternet: "Google Play isn't answering. You need the internet for this.",
  whereTheMoneyGoes: 'Where the money goes',
  theLuckyLopIs:
    "The Lucky Lop is a real rabbit rescue in Sheffield. What you pay here, after Google's share, goes to the rescue. It helps with vet bills, food, bedding and housing for the rabbits.",
  getIt: price => `Open the whole game, ${price}`,
  alreadyPaid: "I've already paid",
  notNow: 'Not now',
  playOn: 'Play on',
  itsYours: "The whole game's yours, for good. Thank you.",
  youTestedIt: "You helped test it, so the whole game's yours, for good. Thank you.",
  stillChecking: "Google Play is still checking the payment. The rest of the game opens when it's done.",
  couldNotFinish: "Google Play couldn't finish that. Try again in a minute.",
  cannotFind: "Google Play can't find it on this account.",
  notAnswering: "Google Play isn't answering. Try again later.",
  /* in Settings, and About */
  yoursThankYou: "The whole game's yours. Thank you",
  daysFreeThen: n => `The first ${n} days are free. The rest is one payment`,
  noAdverts: 'No adverts'
};
