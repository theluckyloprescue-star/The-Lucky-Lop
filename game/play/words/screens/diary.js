/* The diary: when a day's got too much in it, whoever rang last comes on another one.
   Change anything between the quote marks. Leave the ${...} parts: the game puts a name or a day there */
(globalThis.WORDS = globalThis.WORDS || {}).diary = {
  moved: (n, day, many) => `${n} ${many ? 'have' : 'has'} rung. ${day} suits better, so that's when they're coming.`
};
