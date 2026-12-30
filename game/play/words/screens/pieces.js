/* A yard that grows: the buttons and small messages. Who asks for what, and the looks, are in words/pieces.js.
   Change anything between the quote marks */
(globalThis.WORDS = globalThis.WORDS || {}).pieces = {
  /* in the money book, for anybody who'd bought the clock */
  clockBack: 'The clock, money back',
  comesNext: (n, p) => `Worth saving for: ${n}, ${p}`,
  goOn: 'Go and see',
  soon: 'Being built',
  /* one of the three big buildings */
  special: 'Something special',
  pickOne: n => `${n}, one of three`
};
