/* The help boxes, and the handbook they're kept in.
   A box comes up by itself, once, the first time somebody needs it: a picture, why it matters, and what to press. They can all be read again in the handbook.

   in     which part of the handbook it's in, from D.SHELVES
   ch     the chapter it's first any use in. The handbook doesn't show it before then
   n      its name
   why    why it matters
   tap    what to press. A page with no "tap" is only in the handbook, and never comes up by itself
   now    what the box says when it comes up, if that's different: { n, why, tap }
   more   what the handbook adds underneath
   care   puts a button to the real care facts at the bottom
   real   how long something takes in the game, and what it's like for real, side by side: [the game, for real]

   Change anything between the quote marks. Keep "why" and "tap" to 45 words between them. Leave the ${...} parts: the game puts a name or a number there.
   When each one comes up is in www/help.js, and its picture's in www/helpart.js. Run "node tools/help.js" after adding one */
(D => {
  D.SHELVES = [
    ['start', 'The basics'],
    ['rab', 'Rabbits'],
    ['new', 'New rabbits'],
    ['folk', 'People'],
    ['money', 'Money'],
    ['yard', 'The yard'],
    ['you', 'You']
  ];
  const num = n => D.NUM[n] || String(n);

  D.BOOK = {
    /* ---------- the basics ---------- */
    walk: {
      in: 'start',
      ch: 1,
      n: 'Getting about',
      why: x =>
        x.touch
          ? "Tap where you'd like to go, and you'll walk there. You can drag to walk, too."
          : "Click where you'd like to go, and you'll walk there. The arrow keys work, too.",
      tap: "The yellow arrow shows you what's next.",
      more: ["Tap a thing, and you'll go over and do it.", 'Nothing here needs you to hurry.']
    },
    pen: {
      in: 'start',
      ch: 1,
      n: 'Looking after a pen',
      why: "Every pen needs a round in the morning, and another after four o'clock.",
      tap: "Press the button for each job. Hold it down, and you'll do the lot.",
      more: ['The time in between is yours. Sit with somebody, raise some money, or have a sit down yourself.']
    },
    jobs: {
      in: 'start',
      ch: 1,
      n: 'Your list',
      why: "This is what's left to do. Red can't wait, yellow's for today, and blue's for whenever you like.",
      tap: "Tap a line, and you'll walk there.",
      more: ["If you'd rather leave the blue ones, leave them."]
    },
    cup: {
      in: 'start',
      ch: 1,
      n: 'Your energy',
      why: "The mug shows how much you've got left in you. When you're worn out, everything takes longer.",
      tap: 'Tea, a sit down, and time with Ivy all help. So does going home before nine.',
      more: ["There's a bench in the yard and a kettle in the shed. Tea only works once a day."]
    },
    lock: {
      in: 'start',
      ch: 1,
      n: 'Going home',
      why: "Lock up whenever you like, once the evening round's done. Go home before nine, and you'll wake up fresher.",
      tap: "The key's by the desk in the shed.",
      now: {
        why: "That's everybody settled for tonight. Go home before nine, and you'll wake up fresher.",
        tap: "The key's by the desk in the shed. Use it whenever you're ready."
      },
      more: ["You don't have to rush off. The evening's yours too."]
    },
    plan: {
      in: 'start',
      ch: 1,
      n: 'The big plan',
      why: 'Everything you need to finish this chapter is on here. Do it in any order you like.',
      tap: "When it's all done, ask the vet to come and look round.",
      more: [
        'She comes at 13:00. Finish the morning round first, and look for problems.',
        'The board shows what she checks. She lets you off one mistake.',
        "If you don't pass, put it right and ask her again two days later."
      ]
    },
    wrong: {
      in: 'start',
      ch: 1,
      n: 'If it goes wrong',
      more: [
        x => `You get a letter first, with ${num(x.way.days).toLowerCase()} days to put it right.`,
        x =>
          x.way.safe
            ? 'In Gentle, nothing can close the rescue.'
            : 'Three things can close the rescue: no money, no trust, or rabbits left waiting.',
        'No food, and no money for more? Somebody will lend you some. It costs a favour, or a little trust.',
        'If it closes, you can go back to one of your last four Sundays.'
      ]
    },

    /* ---------- rabbits ---------- */
    hearts: {
      in: 'rab',
      ch: 1,
      n: 'Hearts are trust',
      why: 'The hearts are how much somebody trusts you. They need three before they can go to a new home.',
      tap: 'When their jobs are done, watch them and press "Spend time".',
      more: ["It takes half an hour, and it's a good way to spend one."]
    },
    know: {
      in: 'rab',
      ch: 1,
      n: 'Getting to know them',
      why: "Rabbits say a lot without making a sound. Watch what they're doing, and pick what you think it means.",
      tap: "Get all three right, and you'll learn something new about them.",
      more: [
        'Knowing somebody well makes them trust you sooner, and helps you match them.',
        'Everybody has a story. It comes out a bit at a time.'
      ]
    },
    ready: {
      in: 'rab',
      ch: 1,
      n: 'Ready for a home',
      why: 'Before anybody can leave, they need their jabs, neutering and three hearts, and to be feeling well.',
      tap: "The ticks on their page show what's left.",
      more: [
        "Families write in once somebody's nearly ready.",
        "Nobody ready yet when a family asks? Ask them to wait. They'll do it once."
      ]
    },
    notes: {
      in: 'new',
      ch: 1,
      n: 'Somebody new',
      why: "Nobody new meets the others till the vet's seen them. Until then, watch what they do and write it down. You don't have to know what it means.",
      tap: 'Press "Write it down". There\'s room for three things a day.',
      more: [
        'The vet can see them from the next morning, if you leave by 14:30. After three days people start to ask, and things can spread.',
        x =>
          x.quar > 1
            ? "There are two quarantine pens. When they're both full, nobody else can come."
            : x.quar
              ? "While somebody's in the quarantine pen, nobody else can come."
              : '',
        'If you miss something, nobody minds, and it never costs you more.'
      ],
      real: ['Up to three days by themselves', 'At least two weeks. Ask your vet.']
    },
    first: {
      in: 'new',
      ch: 1,
      n: 'The first look',
      why: "The vet reads your notes, has a good look, and tells you what she's found. Most of it's small, and soon put right.",
      tap: 'Press "Go now". She can do the jabs and neutering too, or you can wait till you\'ve got the money.',
      more: [
        'They need both before they can go to a new home.',
        "Anybody who's poorly, or expecting, has to wait for those.",
        "Now and then she finds something nobody saw coming. That's rabbits."
      ]
    },
    hands: {
      in: 'new',
      ch: 1,
      n: 'Clean hands',
      why: "You've been in with somebody new. Whatever they've brought with them can travel on your hands.",
      tap: 'Press "Wash your hands" before you see to anybody else. Leave the new one till last, and you won\'t have to.'
    },
    rush: {
      in: 'new',
      ch: 1,
      n: "When it can't wait",
      more: [
        'Not eating. An empty tray. Struggling to breathe. A head on one side. Fly eggs. Bleeding.',
        "Those can't wait till tomorrow. Ring the vet, and everything else stops while you go.",
        'She never turns anybody away because of money. It goes on what you owe.'
      ],
      real: [
        "Ring the vet, and she'll see them there and then",
        "Ring a vet straight away, day or night. A rabbit who's stopped eating can't wait till morning."
      ]
    },
    words: {
      in: 'rab',
      ch: 1,
      n: 'The rabbit phrasebook',
      why: 'The first time you see somebody do something new, everything holds still, and you find out what it means.',
      more: ["It's about one a week. The last few only come from somebody who really trusts you."]
    },
    check: {
      in: 'rab',
      ch: 1,
      n: 'Checking somebody over',
      why: "Rabbits hide it when something's wrong, so it's worth a look, nose to tail.",
      tap: 'An orange dot is something small, and soon put right. A red dot is serious, and needs the vet.',
      more: [
        "You don't have to check the new ones. The vet does that.",
        'Watch how they move, and look twice.',
        'Most problems have a cause: a dirty tray, missed hay, a new place.',
        'Ear mites and snuffles can pass to the next pen.'
      ]
    },
    ill: {
      in: 'rab',
      ch: 1,
      n: 'Somebody poorly',
      why: "They need the vet the same day. After that, it's one small job a day until they're better.",
      tap: 'Look in on them and press "Vet".',
      now: {
        n: x => (x.sick ? `${x.sick.name}'s poorly` : 'Somebody poorly'),
        why: x =>
          `${x.sick ? (x.sick.sex === 'boy' ? 'He needs' : 'She needs') : 'They need'} the vet today. After that, it's one small job a day until ${x.sick ? (x.sick.sex === 'boy' ? "he's" : "she's") : "they're"} better.`,
        tap: x => `Look in on ${x.sick ? (x.sick.sex === 'boy' ? 'him' : 'her') : 'them'} and press "Vet".`
      },
      more: [
        'Miss a day, and they slip back.',
        "The quarantine pen's nice and quiet, so they get better quicker in there.",
        'A few will always need extra care. They need a family who can do that.'
      ]
    },
    vet: {
      in: 'rab',
      ch: 1,
      n: 'A trip to the vet',
      why: "Everybody needs jabs and neutering before they can go to a new home. It's one of the biggest bills you'll have.",
      tap: 'Press "Go now" when you\'ve got the money.',
      more: [
        x => (x.ch > 1 ? 'You choose which practice to use, once a season.' : ''),
        x =>
          x.ch > 1
            ? "Pay on time and come early, and they'll trust you. That means cheaper bills, a nurse on Mondays, and ten days to pay."
            : ''
      ],
      real: [
        'Two quiet days after neutering, and stitches to check',
        'Ask your vet. A boy can still be a dad for up to six weeks.'
      ]
    },
    room: {
      in: 'rab',
      ch: 1,
      n: 'Who goes where',
      more: [
        x =>
          x.quar
            ? "The quarantine pen's for newcomers. Shy rabbits and poorly ones like it too, but nobody new can come while they're in there."
            : '',
        'Zoomy rabbits and diggers want to be outside.',
        'You can move somebody from their page, under "Plans". It takes ten minutes.'
      ]
    },
    full: {
      in: 'rab',
      ch: 1,
      n: "When you're full",
      why: x =>
        x.quar
          ? "Every run's taken. Somebody new can still go in quarantine, but they'll need somewhere to live after that."
          : "Every pen's taken, so nobody else can come in yet. That's a fair thing to say when somebody rings.",
      tap: "Find somebody a home, or build another run. They're in the upgrades catalogue.",
      more: [
        x => (x.quar ? "It's fair to say no when somebody rings. Everybody has to, some weeks." : ''),
        'A spare crate will do for a night or two, but nobody likes it.',
        x => (x.ch > 1 ? 'Two friends can share one pen.' : '')
      ]
    },
    bond: {
      in: 'rab',
      ch: 2,
      n: 'Making friends',
      why: 'Two friends can share one pen, and go to a new home together.',
      tap: 'Pick somebody for them to meet. It takes a few short visits, and they both need to be neutered first.',
      more: [
        'To start, open their page, press "Plans", and choose "Find a friend".',
        "Calm suits calm, unless you've learned that they want something else.",
        'They meet on neutral ground. Stop if it turns nasty.',
        'A pair can go to a family with no rabbit.'
      ]
    },
    ivy: {
      in: 'rab',
      ch: 1,
      n: 'Ivy',
      who: 'ivy',
      why: "Most days she acts as though she's thinking of adopting you. To win her over, sit with her and let her decide.",
      tap: "She's greedy, so a leaf helps. When she turns her back, that's enough for one day.",
      more: [
        "Ivy's a French Lop, one of the biggest lop-eared breeds there is. Broad head, heavy paws, and ears that hang well below her chin.",
        "A French Lop weighs 4.5kg or more, about the same as a good-sized cat. Ivy's met one or two cats, and it was the cats who backed down.",
        "This is her home, so she isn't looking for a family."
      ]
    },
    big: {
      in: 'rab',
      ch: 3,
      n: 'The Fourteen',
      why: "Seven pairs, one house, and a date when it's sold.",
      tap: "Fetch a pair whenever you've got room for one, here or in a foster home.",
      more: [
        'A neutering morning costs far less than fourteen trips to the vet.',
        'If time runs out, other rescues will take the rest.'
      ]
    },
    spec: {
      in: 'rab',
      ch: 4,
      n: 'Being known for something',
      why: 'The Care Room, the Friendship Barn or the Classroom. Each one changes what comes to your gate.',
      tap: "Pick whichever you'd like to be known for. You can only build one for now."
    },

    /* ---------- people ---------- */
    phone: {
      in: 'folk',
      ch: 1,
      n: 'The phone, and the gate',
      why: "Some people want to give up a rabbit. Plenty of them would rather keep theirs, if somebody'd help.",
      tap: "Ask a question or two before you decide. It's rarely what they said first.",
      now: {
        n: x => (x.g && x.g.door ? 'Somebody at the gate' : 'The phone'),
        tap: x =>
          x.g && x.g.door
            ? 'Go and see what they need, and ask a question or two before you decide.'
            : 'Answer it in the shed, and ask a question or two before you decide.'
      },
      more: [
        'Helping somebody keep their rabbit takes 20 minutes, and no pen.',
        'Other rescues can take one for you. That uses up a favour, and you get one back every Sunday.',
        '"We\'re full" is a fair answer, when it\'s true.',
        "If somebody's only ringing for a chat, you can let it ring. They'll try another day."
      ]
    },
    list: {
      in: 'folk',
      ch: 2,
      n: 'The waiting list',
      why: 'These people can wait a little while, but each of them needs an answer by a certain day.',
      tap: "When you've got a pen free, ring them from here.",
      more: ["If they run out of time, they'll ring you, and then it's urgent."]
    },
    fam: {
      in: 'folk',
      ch: 1,
      n: 'Families and their forms',
      why: "Read their form before you answer. It tells you what their house is like, and that's how you'll know if a rabbit would be happy there.",
      tap: 'Tap the form to open it.',
      now: {
        n: x => (x.want ? `Somebody wants to give ${x.want.name} a home` : 'Somebody would like a rabbit'),
        why: x =>
          `Read their form before you answer. It tells you what their house is like, and that's how you'll know if ${x.want ? (x.want.sex === 'boy' ? "he'd" : "she'd") : 'a rabbit would'} be happy there.`
      },
      more: [
        "Tap any answer, and it tells you what a rabbit really needs. Then you say if their answer's good enough.",
        "Then match the rabbit to the home. Nobody ready yet? Ask the family to wait. They'll do it once."
      ],
      care: 1
    },
    bye: {
      in: 'folk',
      ch: 1,
      n: 'Goodbye day',
      why: "When somebody's found a home, their new family comes to fetch them at two o'clock.",
      tap: 'Be in the yard at two to say goodbye.',
      now: {
        n: x => (x.off ? `${x.off.name}'s going home` : 'Goodbye day'),
        why: x =>
          `${x.off ? (x.off.sex === 'boy' ? 'His' : 'Her') : 'Their'} new family's coming at two o'clock. It's the best part of the job.`,
        tap: 'Be in the yard at two to say goodbye.'
      },
      more: ['Some of them write to you afterwards. Keep an eye on the postbox.']
    },
    homes: {
      in: 'folk',
      ch: 1,
      n: 'Happy homes',
      why: "Everybody who's gone home from here is on this page, with the family who took them.",
      tap: "Every good home brings you more trust, and a few more supporters. Come back and look whenever it's been a long day."
    },
    trust: {
      in: 'folk',
      ch: 1,
      n: 'What people think of you',
      why: 'The five hearts at the top are how much people believe in the rescue. They bring you families, supporters and money.',
      tap: "Do your rounds, answer the phone and keep your promises. Tap the hearts to see what's changed.",
      more: [
        'It slips a little every day, so it has to be kept up.',
        x =>
          `Missed jobs, unanswered calls and rabbits who come back all cost trust.${x.way.safe ? '' : ' At nothing, the rescue closes.'}`
      ]
    },
    fans: {
      in: 'folk',
      ch: 1,
      n: 'Supporters and goodwill',
      more: [
        'Supporters come to your stalls, fill the tins and answer appeals.',
        'You get them from good homes, good posts and good advice.',
        'Goodwill is how happy they are to be asked. Every appeal uses some up.',
        'Thank-you cards and kept promises bring it back.'
      ]
    },
    help: {
      in: 'folk',
      ch: 2,
      n: 'Helpers',
      why: "Give each person one job, and they'll get on with it without being asked.",
      tap: "Tap somebody to choose their job. A star means they're good at it.",
      more: [
        "Everybody's on the computer, under Helpers. They get better with practice, too.",
        'Everybody needs a day off now and then. They come back to the same job. Tea cheers them all up.',
        "Nobody feeds Ivy but you. She's been clear about this."
      ]
    },
    foster: {
      in: 'folk',
      ch: 3,
      n: 'Foster homes',
      why: "A foster home is a pen in somebody's house. It costs a few pounds a week, and each one has its own rules.",
      tap: 'You can send somebody there from their own page, under "Plans".',
      more: ["Rabbits there still find families. You just can't sit with them yourself."]
    },
    thanks: {
      in: 'folk',
      ch: 1,
      n: 'Thank-yous',
      why: "Somebody's given you something. People who've been thanked are much more likely to give again.",
      tap: "Make a card, stick a stamp on it and post it. You can't get it wrong.",
      more: ['The postman takes your cards when he comes.', 'Send one you made for the stall, and it counts twice.']
    },
    post: {
      in: 'folk',
      ch: 1,
      n: 'The postman',
      why: 'He turns up now and then with letters, cards and parcels. He takes your thank-you cards away with him.',
      tap: "Have a word with him, and open what he's brought.",
      more: ["He can't wait all day. If you miss him, your post's in the red box by the gate."]
    },
    map: {
      in: 'folk',
      ch: 1,
      n: 'The map',
      why: 'This is where your calls come from. Sort out what a place needs, and fewer people there will have to ring.',
      tap: 'Tap a place, and work out what would help. You can do two things a day.'
    },
    shop: {
      in: 'folk',
      ch: 4,
      n: 'The pet shop',
      why: "It sells baby rabbits, and some of them end up with you. One person asking the owner to stop won't do it.",
      tap: "Posts, talks and leaflets all help people see it. When enough of them agree, he'll listen."
    },
    thump: {
      in: 'folk',
      ch: 1,
      n: 'Thump',
      why: 'Nobody follows you to begin with. Good posts and good advice bring people in.',
      tap: 'Pick somebody you know well, and write about them. One post a day is plenty.',
      more: [
        'The more people follow you, the more thumps, comments and answers you get.',
        'Answer people when they ask something. They remember it.'
      ]
    },
    spon: {
      in: 'folk',
      ch: 2,
      n: 'Monthly sponsors',
      more: [
        'Some supporters give a little every month, to follow one rabbit.',
        'They come from posts about rabbits you know well.',
        'They pay every Sunday. They leave if trust drops.'
      ]
    },
    quiet: {
      in: 'folk',
      ch: 5,
      n: 'The quiet phone',
      more: [
        'The map shows how the county looks after its rabbits.',
        "Good advice, talks, neutering and good homes all count. You've been filling it since day one.",
        "When it's full, and you have an empty pen, listen."
      ]
    },

    /* ---------- money ---------- */
    order: {
      in: 'money',
      ch: 1,
      n: 'Food, hay and litter',
      why: "An order takes two days to come, so don't wait until the shelf's empty.",
      tap: "Order on the computer: Shopping, then Food and hay. The store in the yard shows what's left.",
      now: {
        n: 'Running low',
        why: "The shelves are getting low. An order takes two days to come, so don't wait until they're empty.",
        tap: 'Order on the computer, in the shed. Press Shopping, then Food and hay.'
      },
      more: [
        'You can fetch something yourself the same day. It takes an hour, and it costs a bit more.',
        'Half trays will do for a day or two, but they get dirty sooner.',
        'No food, and no money for more? Somebody will lend you some. It costs a favour, or a little trust.'
      ]
    },
    money: {
      in: 'money',
      ch: 1,
      n: 'Money',
      why: "Food, litter and bills go out every week, and the vet's dearer than all of them. It only lasts if some comes in, too.",
      tap: 'Stalls, appeals and collection tins bring it in. Tap the coins at the top to see where it went.',
      more: [
        x => `The biggest cost is the vet: about ${x.gbp(x.vet)} for each new rabbit.`,
        'Every pen, helper and foster home adds a little to the daily bills.',
        x => `${num(x.way.debt)} days in debt, and the bank writes to you.`
      ]
    },
    jar: {
      in: 'money',
      ch: 1,
      n: 'The savings jar',
      why: 'Pick one thing to save for, and the jar by the shed door shows how close you are. It only counts what you can spare.',
      tap: 'Find something you\'d like in the upgrades, and press "Save for it".',
      now: {
        why: "That's your savings, by the shed door. The jar shows how close you are, and it only counts what you can spare.",
        tap: "Tap it whenever you'd like to see. Nothing's spent until you say so."
      },
      more: ['A week of hay and bills is always kept back first.']
    },
    raise: {
      in: 'money',
      ch: 1,
      n: 'Raising money',
      why: "An appeal is for one thing, or for one rabbit's vet bill. People like to know where their money's going.",
      tap: "Choose what it's for, and tell them about a rabbit you know well. Then keep your promise within two weeks.",
      more: [
        'People give what it costs, and a little over.',
        'Every appeal uses up some goodwill, so leave a gap between them.',
        'Asking on Thump for things to sell, and making a few of your own, fills a quiet hour well.'
      ]
    },
    selling: {
      in: 'money',
      ch: 1,
      n: 'Things to sell',
      why: "People have sheds full of things they don't need. Ask on Thump, and they'll tell you what they've got.",
      tap: 'Put a post up and pick one. They bring it round themselves, and you choose what to sell it for.',
      more: [
        'Something wrong with it means less than the others go for. Better than usual means more.',
        "If you're busy when they come, they leave it for you.",
        'You can ask again after three days.'
      ]
    },
    price: {
      in: 'money',
      ch: 1,
      n: 'Setting a price',
      why: "You decide what things cost. Ask too much and people walk away. Ask too little and you've hardly made a penny.",
      tap: "Green sells. Orange is a gamble, and most of what's in the red comes home again.",
      more: [
        'Whatever you make to sell keeps the price you first give it, so have a good look at what people think.',
        "A dear price does well on the days people don't mind, and badly on the days they do.",
        'You can change the adoption fee, tickets, tea, and odds and ends whenever you like.'
      ]
    },
    stall: {
      in: 'money',
      ch: 1,
      n: 'The Saturday stall',
      why: "The more supporters you've got, the more people come. The more you've made or been given, the more there is to sell.",
      tap: 'Pick where to go. On Saturday, set off from the gate between 8:00 and 9:30.',
      more: ["Do the morning round first. You're back at about one."]
    },
    grant: {
      in: 'money',
      ch: 1,
      n: 'Grants',
      why: "It's a lot of money all at once, but you only get one go. Read what they say they care about.",
      tap: 'Pick the three things they most want to hear.',
      more: ["There's one in every chapter. The money comes in three days."]
    },
    gifts: {
      in: 'money',
      ch: 1,
      n: 'The box by the gate',
      why: 'People leave things in it for you. When the flag goes up, somebody has.',
      tap: 'Food goes in the store, and you can sell the rest.',
      now: {
        why: "The flag's up. That means somebody's left you something.",
        tap: "Go and see what's in it. Food goes in the store, and you can sell the rest."
      },
      more: ['Put up to three things on the wish list, and somebody might bring one.']
    },
    make: {
      in: 'money',
      ch: 1,
      n: 'Making and baking',
      why: "Cards, cakes and toys all sell on a Saturday, and it's a nice way to fill a quiet hour.",
      tap: "Choose something to make. There's time for one a day, and it goes in the box for the stall.",
      more: [
        'Let go in the green, and take your baking out when it smells of cake.',
        "If it goes wrong, you can still sell it. It just won't fetch much."
      ]
    },

    /* ---------- the yard ---------- */
    build: {
      in: 'yard',
      ch: 1,
      n: 'Upgrades',
      why: 'Another pen means another rabbit. Better kit means less work for you.',
      tap: "Choose something, and it goes up by itself. Lend a hand with the big ones, and they're done a day sooner."
    },
    land: {
      in: 'yard',
      ch: 1,
      n: 'The signs in the yard',
      why: 'A sign with a heart on it is a place where something new could stand.',
      tap: "Read it to see what it would cost. There's no hurry for any of them."
    },
    tools: {
      in: 'yard',
      ch: 1,
      n: 'Tools',
      why: 'People leave you useful things by the shed door. Each one makes some job a bit easier.',
      tap: "Pick one up, and it's yours to keep.",
      now: {
        n: 'Something by the shed door',
        why: "Somebody's left you a present. It's a tool, and it'll make one of your jobs a bit easier.",
        tap: "Go and pick it up. It's yours to keep."
      }
    },
    hot: {
      in: 'yard',
      ch: 1,
      n: 'Hot days',
      why: "Rabbits cope with cold far better than heat. When it's hot, they need shade, moving air and fresh water.",
      tap: 'A shade sail covers one run, and a fan looks after the shed. Without them, cool each pen by hand every morning.',
      more: [
        'Never aim a fan at a rabbit.',
        "Give them more water than usual, and check for flies twice a day while it's hot.",
        'Shade sails and fans are in the upgrades catalogue, under Weather.'
      ],
      care: 1
    },
    rain: {
      in: 'yard',
      ch: 1,
      n: 'Rain and snow',
      why: "Cold doesn't bother a rabbit much. Being wet does, and so does a draught.",
      tap: 'On a wet day, dry off anybody in an open run, and give them dry hay. A rain cover does it for you, for good.',
      more: [
        'Rain covers are in the upgrades catalogue, under Weather. One does one run.',
        'Leave them wet all day, and somebody could wake up with a bad chest.'
      ],
      care: 1
    },
    days: {
      in: 'yard',
      ch: 1,
      n: 'Special days',
      why: "Now and then there's something a bit different on. It doesn't take long, and nobody minds if you're busy.",
      tap: "It's on your list. Tap it, and you'll walk there."
    },
    play: {
      in: 'yard',
      ch: 2,
      n: 'The play run',
      why: "There's room in here to dig, climb and run about. Watch somebody in it, and you'll see what they like.",
      tap: "Choose who's going out. There are two halves, so they don't have to meet."
    },

    /* ---------- you ---------- */
    photo: {
      in: 'you',
      ch: 1,
      n: 'Taking photos',
      why: 'When somebody flops, jumps or has a good wash near you, you can take a picture of it.',
      tap: 'Press the camera button when you see it. You can put the best ones on Thump.',
      now: {
        n: 'Quick, a photo!',
        why: "Somebody's doing something lovely, and you've got a camera.",
        tap: 'Press the camera button. You can put the best ones on Thump.'
      }
    },
    wear: {
      in: 'you',
      ch: 1,
      n: 'Clothes',
      why: "What you wear is only for fun. It never changes how well you're doing.",
      tap: x =>
        x.at === 'robe'
          ? "Tap something to put it on. For more, look out for presents and Denise's van, or order from Eventually, on the computer."
          : x.at === 'van'
            ? `Tap something to see how it looks on you. Denise is here every ${x.van}, and there's Eventually on the computer, too.`
            : "Look out for presents and for Denise's van, or order something from Eventually, on the computer."
    },
    scrap: {
      in: 'you',
      ch: 1,
      n: 'The scrapbook',
      why: 'Every week gets a page: who came, who went home, and anything you noticed along the way.',
      tap: 'Turn the corner to look back. You can choose the photo on the front, and write a few words of your own.'
    }
  };
})(globalThis.LD);
