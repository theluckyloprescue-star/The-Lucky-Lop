/* BunBay, the page itself.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).bunbay = {
  bunBay: 'BunBay',
  threeAtATime: 'Three at a time',
  wrapThe: the => `Wrap ${the}`,
  putUpThe: the => `Put ${the} on BunBay`,
  courierComing: n => (n > 1 ? `Lobbit's coming for ${n} parcels` : "Lobbit's coming for the parcel"),
  /* the front page */
  soldSoFar: n => `Sold so far: ${n}`,
  up: day => `Up since ${day}`,
  upToday: 'Up since today',
  changeIt: 'Change it',
  offerOf: p => `An offer: ${p}`,
  sold: 'SOLD',
  soldTo: (p, who) => `${p}, to ${who}`,
  wrapIt: 'Wrap it',
  byTheDoor: 'By the door',
  inTheMorning: 'Lobbit comes in the morning',
  from: who => `From ${who}`,
  madeHere: 'Made here',
  putItUp: 'Put it up',
  oneOf: n => `One of ${n} you could put up`,
  roomForMore: 'Room for one more',
  nothingToSell: 'Got nothing to sell?',
  somebodyHas: 'Somebody will have',
  theyHaveAnswered: 'People have answered',
  haveALook: 'Have a look',
  onItsWay: 'On its way',
  whatPeopleSay: 'What people say',
  /* putting something up */
  whichOne: 'Which one?',
  /* what each photo, and each way of putting it, does */
  does: { worth: 'Worth more', quick: 'Goes sooner', offers: 'More offers' },
  photos: ['On the step, in the sun', 'Next to a mug', 'With your thumb in it'],
  ways: ['Plain', 'Friendly', 'Showing off'],
  madeByHand: 'Made by hand, here at the rescue.',
  aboutFair: p => `About ${p} is fair.`,
  /* about how long it'll take: today, tomorrow, two days, three days */
  gone: ['It should go today.', 'It should go tomorrow.', 'It should take 2 days.', 'It should take 3 days.'],
  tooDear: "It won't go at that without an offer.",
  itsUp: "It's up. Now we wait.",
  takeItDown: 'Take it down',
  leaveIt: 'Leave it at that',
  saidNo: n => (n > 1 ? `You've said no to ${n} offers.` : "You've said no to one offer."),
  itsDown: "It's back on the shelf",
  /* offers */
  anOffer: 'An offer',
  youAsked: p => `You asked for ${p}.`,
  goOnThen: p => `Go on, then: ${p}`,
  noThankYou: 'No, thank you',
  theyUnderstood: 'They say fair enough',
  /* the news */
  hasSold: (the, p) => `Sold: ${the}, for ${p}`,
  firstOffer: 'Somebody on BunBay has made you an offer',
  /* wrapping it */
  whichPaper: 'Which paper?',
  papers: ['Brown paper', "Last week's newspaper", 'Pink with dots'],
  foldIt: 'Fold it up',
  tapeIt: 'Tap to tape it down',
  oneMore: 'And that bit',
  somethingOnTop: 'Something on top?',
  tops: ['String', 'A sticker', 'A stamp'],
  sameAsLastTime: 'Same as last time',
  byTheDoorWithIt: 'By the door with it',
  notNow: 'Not now',
  thatllDo: [
    "That'll survive anything.",
    "It's almost a shame to post it.",
    "They'll need scissors.",
    'Neat corners, too.'
  ],
  /* printed on the newspaper, and on the rubber stamp */
  lastWeeks: ['MAN FINDS LADDER', 'LADDER WAS HIS'],
  withCare: 'WITH CARE',
  /* the morning */
  lobbit: 'Lobbit'
};
