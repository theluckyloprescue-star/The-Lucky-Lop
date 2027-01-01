/* Evenings: locking up, the five things you can do before bed, and Brenda telling you where you'd got to.
   What happens on each of them is in words/evening.js.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).evening = {
  /* the page you lock up on */
  whatTonight: 'Lock up, and then what?',
  allDone: "Everybody's fed, and it's all done.",
  stayABit: 'Stay a bit longer',
  /* the five cards. n: its name. d: what it's like, and it has to be true. The numbers are never shown, and nothing here should sound like the best one */
  film: 'Put a film on',
  filmD: "Whatever's on your mind can wait.",
  bake: 'Bake something',
  bakeD: 'Something to sell, and a warm kitchen.',
  friend: n => `Go round to ${n}'s`,
  friendD: 'Good company, and a bit more of a story.',
  /* once you've heard the whole of their story */
  friendOld: 'Good company. You know where the biscuits are.',
  /* some nights it's this one instead */
  book: n => `The scrapbook, with ${n}`,
  bookD: 'Old photos, and somebody to laugh at them with.',
  catchUp: 'Finish the jobs',
  catchUpD: "As many as you can. You won't sit down.",
  ahead: 'Get ahead',
  aheadD: "Tomorrow's hay and water. You won't sit down.",
  early: 'An early night',
  earlyD: "You'll be up with the lark.",
  yours: 'Your sort of evening',
  /* why one of them isn't there tonight. Baking's reasons are the same as at the table, in words/screens/make.js */
  nobodys: "Go round to somebody's",
  nobodyYet: "You don't know anybody well enough yet.",
  /* on the page you get at the end of the day, after when you locked up */
  did: {
    film: n => `You watched '${n}'.`,
    bake: 'You had the oven on.',
    friend: n => `You went round to ${n}'s.`,
    book: n => `You had the scrapbook out with ${n}.`,
    catch: "You didn't sit down all evening.",
    early: 'You had an early night.',
    soup: 'Brenda brought soup.',
    lamps: "Everybody came round. There's a casserole in the fridge, and another casserole."
  },
  /* somebody's noticed what you like */
  somethingForYou: 'Something for you',
  itsYours: n => `Now you've got ${n}.`,
  /* where it's gone. You'll see it in the picture the next time you have that sort of evening */
  there: {
    film: "It'll be there next time you put a film on.",
    bake: "It'll be in the kitchen next time you bake.",
    friend: "It'll come with you next time you go round to somebody's.",
    catch: "It'll come out with you next time you're finishing off.",
    early: "It's by the bed already."
  },
  thankYou: 'Thank you',
  /* ---- Brenda, telling you where you'd got to. her: if it's her saying it. Before you know her, it's the storyteller ---- */
  whereWereWe: 'Where were we?',
  whereLines: [
    "There you are, love. Kettle's on. Now, where were we?",
    'Hello, love. Come in, shut the gate. Shall I tell you where we were up to?',
    "Oh, good, it's you. I've kept your mug warm. Here's where we'd got to."
  ],
  nobodyLine: "The kettle's on. This is where you'd got to.",
  /* first: where you are in the story */
  farNext: (ch, t, her) => `This bit's called '${ch}'${her ? ', love' : ''}. Next on the list: ${t}.`,
  farReady: "Everything on the list's done, so there's nothing in your way.",
  farWon: n => `${n} homes, love. And there's still a queue at the gate.`,
  farLetter: "There's that letter to get past, and we will. That comes first.",
  /* second: who needs you */
  farIll: n => `${n}'s not well, so go there first.`,
  farNew: n => `${n}'s new. Still in quarantine, bless them.`,
  farHome: n => `${n}'s ready for a home, and doesn't know it yet.`,
  farHere: n =>
    n > 1 ? `There are ${n} in the pens, and they're all doing fine.` : "There's one in the pens, doing fine.",
  farEmpty: "There's nobody in the pens. It's far too quiet.",
  /* third: what's coming up */
  farPlan: (n, on) => `And there's a ${n} ${on}.`,
  farShow: (the, on) => `And it's ${the} ${on}, at the bandstand.`,
  farFamily: (n, on, many) => `And ${n} ${many ? 'are' : 'is'} coming for their rabbit ${on}.`,
  farPost: her =>
    `And there's post on your desk. ${her ? "I haven't looked. It's got one of those little windows in it." : "It's the kind with a little window in it."}`,
  farQuiet: "And there's nothing in the diary, so you can take your time.",
  today: 'today',
  tomorrow: 'tomorrow',
  onDay: d => `on ${d}`
};
