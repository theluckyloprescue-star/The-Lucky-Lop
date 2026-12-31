/* The stall by the gate: the buttons and small messages. What people say is in words/gatestall.js.
   Change anything between the quote marks */
(globalThis.WORDS = globalThis.WORDS || {}).gatestall = {
  /* why you can't, or can't yet */
  noTable: 'You need a table first',
  onceADay: "You've had your turn at it today",
  tooEarly: "Nobody's about before nine",
  tooLate: "It's too late in the day",
  nothingToSell: "There's nothing on the table",
  threeHomes: 'After three good homes',
  afterTheTable: 'Once you have a table by the gate',
  /* in the money book */
  theStall: 'The stall by the gate',
  theBox: 'The honesty box',
  aBiscuit: 'A carrot biscuit',

  /* standing at the table */
  packUp: 'Pack up',
  goOn: 'Go on',
  sell: p => `That's ${p}, please`,
  handOver: p => `Here it is. ${p}`,
  sorryNotYet: "It's coming, I promise",
  neverMind: 'No bother',
  take: p => `Take ${p}`,
  half: p => `Meet at ${p}`,
  stick: p => `Stick at ${p}`,
  treat: 'Add a biscuit, 50p',
  swap: 'Do the swap',
  money: "I'd sooner have the money",
  willMake: "I'll make you one",
  cantMake: "I can't just now",
  readWell: 'You read that perfectly.',
  extra: p => `They've put an extra ${p} in, because you were nice about it.`,
  pushed: 'That was one push too many.',
  written: 'Written in your notebook',
  thatsAll: "That's everybody for now",
  youTook: (p, n) => `You've taken ${p}, from ${n}.`,
  onePerson: 'one person',
  people: n => `${n} people`,
  tookNothing: 'Nobody bought anything. It was nice to be out in the air, though.',
  onYourList: (what, day) => `On your list: ${what}, by ${day}`,

  /* the page about it */
  title: 'The stall by the gate',
  openUp: 'Open up',
  openUpSmall: 'About an hour',
  onTheTable: 'On the table',
  underneath: 'Under the table',
  nothingUnder: "There's nothing under the table.",
  nothingAtAll:
    "There's nothing to sell just now. People leave things by the gate, and you can make things in the kitchen.",
  putAway: 'Put away',
  putOut: 'Put out',
  about: p => `People round here would call it about ${p}`,
  made: n => `You made it. ${n} left`,
  oneLeft: 'You made it. The last one',
  nLeft: n => `${n} left`,
  lastOne: 'The last one',
  left: 'Somebody left it by the gate',
  aPiece: 'each',
  setOnce: 'You set the price the first time you made one, and it stays.',
  cost: { low: 'A bargain', fair: 'About right', dear: 'A bit dear', most: "That's as much as anybody'd pay" },

  box: 'The honesty box',
  boxNone: "You haven't got one. They're with the upgrades.",
  boxSafe: "Nobody's going to take it for a while. PC Dunnock's been round.",
  boxIsOut: "It's out by the gate, taking money while you're busy.",
  boxIsIn: "It's indoors. Nobody can take it, and nobody can put anything in it.",
  takeIn: 'Take it in',
  putItOut: 'Put it out',
  emptyIt: p => `Empty it, ${p}`,
  boxEmpty: "There's nothing in it yet",
  inTheBox: 'In the box',
  tipOut: p => `${p}, and this lot`,
  boxGoneTitle: 'The honesty box has gone',
  boxGone: p =>
    `Somebody's walked off with the honesty box in the night${p ? `, and the ${p} that was in it` : ". There wasn't a penny in it"}.`,
  boxGoneMore: "There's a clean square on the table where it used to be. You can get another one from the upgrades.",
  boxGoneOk: 'Right, then',

  book: 'Your notebook',
  bookEmpty: "Nobody's in it yet. Stand at the table, and see who comes back.",
  notYet: "You don't know what they like yet.",
  storyIs: (n, of) => `Their story: ${n} of ${of}`,
  wants: (who, what, day) => `${who} would like ${what}, by ${day}`,

  pin: 'Pin up a picture',
  pinSay: "Somebody who's ready for a home. People see it when they stop to buy something.",
  pinned: name => `${name}'s picture is up`,
  pinNobody: "Nobody's ready for a home just now.",
  pinDown: 'Take it down',

  /* on the Fundraising page */
  onFunds: (n, p) =>
    `By the gate: ${n ? `${n} ${n > 1 ? 'things' : 'thing'} on the table` : 'nothing on the table'}${p ? `, and ${p} in the honesty box` : ''}.`,

  /* round the yard */
  theTable: 'The table',
  theProperStall: 'The stall',
  emptyTheBox: 'Empty the box',
  cut: "A few of your prices have come down. Nobody round here pays more than about a quarter over what a thing's worth."
};
