/* The scrapbook: the headings and buttons. What's written under the photos is in words/scrapbook.js.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).scrap = {
  theScrapbook: 'The scrapbook',
  /* in the evening, when there's somebody to look at it with */
  withSomebody: name => `The scrapbook, with ${name}`,
  closeTheBook: 'Close the book',
  turnBack: 'Turn back',
  turnOver: 'Turn over',
  /* the bookmarks */
  pageOne: 'Page one',
  theWeeks: 'The weeks',
  rabbits: 'Rabbits',
  presents: 'Presents',
  noticed: 'Noticed',
  theYard: 'The yard',
  /* the weeks */
  yearN: n => `Year ${n}`,
  weekN: n => `Week ${n}`,
  weekNow: n => `Week ${n}, so far`,
  yourOwnWords: 'Your own words',
  anotherPicture: 'Another picture',
  whichOne: 'Which one goes on the front?',
  /* the rabbits */
  everybody: 'Everybody',
  whatWeFoundOut: 'What we found out',
  gettingToKnow: name => `Getting to know ${name}`,
  somewhereThatCouldNot: "somewhere that couldn't keep them",
  aGoodFamily: 'a good family',
  /* presents, and what you noticed */
  fromWho: (who, week) => `From ${who}, week ${week}`,
  thingsYouNoticed: 'Things you noticed',
  seenTimes: n => (n === 2 ? 'Seen twice' : `Seen ${n} times`),
  /* the yard */
  theFirstDay: 'The very first day',
  goodHomes: n => (n ? `${n} good ${n === 1 ? 'home' : 'homes'}` : 'Nobody home yet')
};
