/* Sundays: the paper on the mat, the envelopes on the desk, and the line under every price.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).sunday = {
  /* the line under a price */
  leaves: (left, due) => `This leaves you ${left}, and Sunday's bills are about ${due}.`,
  leavesToday: (left, due) => `This leaves you ${left}, and there's ${due} of bills on your desk.`,
  /* jabs and neutering that somebody here still needs */
  andTheVet: c => ` There's ${c} to come at the vet's too.`,
  /* what a thing costs to keep going, under what it does */
  adds: c => `Adds about ${c} a week to Sunday's bills.`,
  addsPen: c => `With somebody in it, it adds about ${c} a week to Sunday's bills.`,
  saves: (c, n) => `Takes about ${c} a week off Sunday's bills, so you'll have your money back in ${n} weeks.`,
  /* the end of a list of buildings on a bill: "the shop, the van and three more" */
  moreOfThem: n => `${n} more`,
  /* the list in the corner */
  readThePaper: "The paper's on the mat",
  openThePost: n => `Sunday's post: ${n} on your desk`,
  itsSunday: "It's Sunday. The paper's on the mat, and the post's on your desk.",
  pickUpThePaper: 'Pick up the paper',
  openTheEnvelopes: 'Open the post',
  /* the paper */
  thePaper: 'The Paper',
  strap: 'Eight pages. Two of them are about bins.',
  week: (n, season) => `Week ${n}, ${season}`,
  noPrice: 'Free, and worth it',
  whatItMeans: 'What it means for you',
  whatYouCanDo: 'What you can do',
  turnOver: 'Turn over',
  backToTheFront: 'Front page',
  fold: 'Fold it up',
  theWeek: 'The weather',
  yourVillage: 'Your village',
  heard: 'Overheard',
  sinceLastWeek: 'Since last week',
  letters: 'Letters',
  small: 'Small ads',
  lastPaper: "Read Sunday's paper",
  fromReaders: 'From readers of The Paper',
  /* the desk */
  allOpened: "That's the lot.",
  payIt: c => `Pay ${c}`,
  leaveIt: 'Leave it till next week',
  payAll: c => `Pay them all, ${c}`,
  notNow: 'Later',
  paid: 'PAID',
  waiting: 'NEXT WEEK',
  red: 'You left this one last week. They have written on it in red, and pressed quite hard.',
  redCantWait: "It's waited once already",
  wagesCantWait: "Wages can't wait",
  oneAtATime: "You've left one already",
  leftIt: n => `${n} can wait till next Sunday. It'll come back red.`,
  putIt: c => `Put ${c} in the tin`,
  after: c => `That leaves you ${c}.`,
  owes: c => `You'd owe ${c}.`,
  thanks: 'THANKS',
  nowTheWeek: "What's this week for?",
  newFamilies: 'From new families',
  somebody: 'Your rabbit',
  newWeek: n => `Week ${n}`,
  startsNow: 'A new week, and a clean page in the scrapbook.',
  paidThemselves: "You didn't get to Sunday's post, so the bills have gone out by themselves.",
  /* the money page */
  soFar: 'Sunday',
  soFarT: c => `About ${c} in bills, and it's the only day they come.`
};
