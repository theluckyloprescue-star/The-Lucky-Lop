/* The calendar on the office wall: a square for every week, and last week's picture to stick on every Sunday.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a number there */
(globalThis.WORDS = globalThis.WORDS || {}).weeks = {
  /* on the button when you're standing by it */
  theCalendar: 'The calendar',
  putLastWeekUp: "Put last week's picture up",
  /* on a Sunday, with the picture in your hand */
  weekGone: n => `Week ${n}`,
  anotherPicture: 'Another picture',
  stickItOn: 'Stick it on',
  /* once it's up */
  tapAWeek: 'Tap any week to see more.',
  allOfAYear: year => `That's ${year}, all of it.`,
  /* sending a page to somebody */
  shortShare: 'Share',
  shareAPage: 'Share a page',
  weekWords: (n, line) =>
    `Week ${n} at my rabbit rescue in The Lucky Lop game. ${line} It's free, and made for a real rescue: https://theluckylop.co.uk`,
  yearWords: (year, homes) =>
    `${year} at my rabbit rescue in The Lucky Lop game, a picture a week. ${homes} so far. It's free, and made for a real rescue: https://theluckylop.co.uk`,
  homes: n => (n === 1 ? 'One good home' : `${n} good homes`),
  aGameForAReal: 'The Lucky Lop: a game for a real rabbit rescue',
  website: 'theluckylop.co.uk'
};
