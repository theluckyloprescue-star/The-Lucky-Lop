/* The Lucky Lop, words: the messages on your phone, and asking first.
   Every line is here once. Change the words between the quote marks, then run tools/words.js */
(globalThis.WORDS = globalThis.WORDS || {}).remind = {
  /* asked once, after a few days */
  title: 'A message now and then?',
  ask: "When you haven't played for a while, we could send you a message, like this one:",
  rules: "It's never more than one a day, and nothing happens to anybody while you're away.",
  no: 'No thanks',
  yes: 'Yes please',
  game: 'The Lucky Lop',
  done: "Lovely. We'll only write when it's been a while.",
  fine: "That's fine. There's a switch in Settings if you change your mind.",
  /* Settings */
  fromTheRabbits: 'Messages from the rabbits',
  whenYouHavent: "Now and then, when you haven't played for a while",
  phoneSaysNo: "Android's keeping them off. Let them in from its own settings, under Apps",
  /* what the phone calls them, in its own settings */
  channel: 'Messages from your rabbits'
};
