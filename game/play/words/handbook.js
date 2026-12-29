/* The care tips and the quiz. The rest of the handbook is in help.js, next to this file. Care facts follow the care guides on theluckylop.co.uk.
   Change anything between the quote marks. {n} is the rabbit's name, {s} she or he, {S} the same with a capital, {h} her or him, {p} her or his, {P} the same with a capital */
(D => {
  /* care tips for the loading screen and the care guides page. All from the rescue's website */
  D.TIPS = [
    ['Hay first', 'Hay and grass should be about 85% of what a rabbit eats. It should always be there.'],
    ['Greens', 'A handful in the morning and a handful in the evening.'],
    ['Pellets', 'About a tablespoon a day. Twice a day over 3.5kg.'],
    ['Water', 'Fresh and clean, changed every day. Many rabbits like a heavy bowl.'],
    ['Space', "Two rabbits need at least 3m x 2m x 1m, all the time. A hutch alone isn't enough."],
    ['Friends', "Rabbits need a rabbit friend. People and guinea pigs aren't the same."],
    ['Vet', 'Not eating, few droppings, fly eggs, a head tilt or trouble breathing: call a vet straight away.'],
    ['Jabs', 'Every rabbit needs boosters every year, even indoors.'],
    ['Neutering', 'It prevents litters and fighting. Boys can stay fertile for up to six weeks afterwards.'],
    ['Picking up', 'Most rabbits hate it. Sit on the floor and let them come to you.'],
    ['Heat', 'Shade, airflow and fresh water. Never a greenhouse, conservatory or car.'],
    ['Hiding', 'Every hide needs two exits, so nobody gets trapped.'],
    ['Coat', 'Never cut a mat out with scissors. Ask a vet or a rabbit groomer.'],
    ['Treats', 'Fruit and carrots are sugary. A small piece, now and then.']
  ];

  /* ---------- the vet's visit at the end of a chapter: she looks round, then asks ---------- */
  D.QUIZ = [
    ['How much of their food should be hay?', ['About half', 'About 85%', 'Just at night'], 1],
    ['How much room do two rabbits need?', ['3m x 2m, all the time', '2m x 1m', 'A big hutch'], 0],
    ['A rabbit has stopped eating. What do you do?', ['Try a new food', 'Give it a day', 'Ring me straight away'], 2],
    ['How often do rabbits need boosters?', ['Once', 'Every year', 'Only outdoors'], 1],
    ['Where should they never go in hot weather?', ['A conservatory', 'The shade', 'A cool shed'], 0],
    ['How many ways out should a hide have?', ['One', 'Two', 'None'], 1],
    ['How do you pick up a rabbit?', ['By the scruff', 'By the ears', 'Support the back legs'], 2],
    ['How soon is a castrated boy safe with girls?', ['Up to six weeks later', 'Next morning', 'Straight away'], 0],
    ['Which one is safe to eat every day?', ['Rhubarb', 'Basil', 'Iceberg lettuce'], 1],
    ['How often do you change the water?', ['Every day', 'Once a week', "When it's empty"], 0],
    ['How many nuggets a day, for most rabbits?', ['A bowlful', 'A cupful', 'About a tablespoon'], 2],
    ['How do you add a new food?', ['One at a time, over days', 'All at once', 'Hide it in a biscuit'], 0],
    ['In hot weather, how often do you check for flies?', ['Every week', 'Twice a day', 'If you see one'], 1],
    ['What should you use on a tight knot in the coat?', ['Scissors', 'A groomer or a vet', 'A good tug'], 1]
  ];
})(globalThis.LD);
