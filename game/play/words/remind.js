/* The messages the Android app can send to somebody's phone when they haven't played for a while. Only to people who've said yes.
   Change anything between the quote marks. Each one's [the top line, the line under it]. {n} is one of their own rabbits, and {m} is the one {n}'s bonded with.
   Never make anybody feel bad for being away. Never count the days, and nothing's ever gone wrong while they weren't there.
   Anything new about Ivy waits for the owner's yes. "Ivy wants a treat" is theirs
     any     for any rabbit
     two     for a pair
     habit   for one with that habit
     none    when there's nobody but Ivy at home */
(D => {
  D.REMIND = {
    any: [
      ["{n}'s waiting for you to come back", "There's no rush. Everybody's fed, and the kettle's full."],
      ["{n}'s saved you a bit of hay", "It's mostly stalk, but it's a kind thought."],
      ["{n}'s watching the gate", 'It might be for you. It might be for the parsley.'],
      ['{n} did a binky this morning', 'It was a big one, with a twist at the end.'],
      ["{n}'s eaten the end off your list", "So that's less for you to do."],
      ["{n}'s flopped over, fast asleep", "We're all going round on tiptoe."],
      ["{n}'s been asking after you", 'It was only a nudge, but we knew what it meant.'],
      ["There's a warm spot on the bench", "{n}'s keeping an eye on it for you."]
    ],
    two: [
      ['{n} and {m} are asleep in a heap', "We can't tell whose ears are whose."],
      ["{n} and {m} are washing each other's faces", "They've never looked so clean."]
    ],
    habit: {
      digger: ["{n}'s started a new hole", "It's going very well. We don't know where it goes."],
      shy: ['{n} came right up to the front today', 'We all stood very still, and tried to look normal.'],
      greedy: ['{n} heard a bag rustle', 'It was only crisps, but it was lovely to see such hope.'],
      bossy: ["{n}'s moved the water bowl", 'We moved it back. It turns out that was wrong of us.'],
      cuddly: ["{n}'s looking for somebody to sit with", 'Anybody will do, but you do it best.'],
      zoomy: ["{n}'s done eleven laps of the pen", "There wasn't a race. There never is."],
      thinker: ["{n}'s been staring at the latch", "There's a plan. We can tell."],
      messy: ["{n}'s thrown hay at the wall", 'Some of it stuck. It looks quite nice.'],
      clumsy: ['{n} fell off a very small box', 'Nobody saw. Well, we did, but we looked away.'],
      chatty: ["{n}'s got a lot to tell you", "It's mostly grunting, but it's well meant."]
    },
    none: [
      ["It's nice and quiet in the yard", "The pens are clean, and the kettle's full."],
      ["There's nobody on the bench", "You could be. It's a lovely view."]
    ],
    ivy: ['Ivy wants a treat', '']
  };
})(globalThis.LD);
