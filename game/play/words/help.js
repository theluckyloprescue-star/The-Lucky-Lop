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
    rounds: {
      in: 'start',
      ch: 1,
      n: 'A lot of pens',
      why: "Six pens or more is a lot of walking about, so you don't have to press the button at every pen.",
      tap: "Hold it down, and keep holding. When one pen's done, you'll walk on to the next. Let go, and you'll stop.",
      more: [
        "Quarantine's left till last, so you only need to wash your hands the once.",
        "If somebody needs Rebecca, their pen's left for you to go to yourself."
      ]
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
      n: 'How you are',
      why: "The mug says how you are: calm, fine, frayed or frazzled. The little pictures next to it are what's on your mind, the worst one first.",
      tap: "Tap it to see why, and what would help. Put something right, and you'll feel it straight away.",
      now: {
        why: "The mug's changed. That's you, getting a bit frayed. The little pictures next to it are why, the worst one first.",
        tap: "Tap it. It says what would help, and you'll walk over there."
      },
      more: [
        "When you're calm, there's one wiser thing you could say to somebody, once a day.",
        "When you're frazzled, jobs take a bit longer, and one of your answers might come out snappy. It's never anything worse than that.",
        "Tea, a sit down, and time with Ivy all help, once a day each. So does a good night's sleep."
      ]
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
    eve: {
      in: 'start',
      ch: 1,
      n: 'Evenings',
      why: "Once you've locked up, the evening's yours. There are five things to do with it, and none of them's the best. They just leave you different in the morning.",
      tap: "Pick whatever you fancy. Tap it, and that's you locked up.",
      more: [
        "Put a film on, and whatever's on your mind weighs less the next day.",
        "Bake, and there's something new to sell. Go round to somebody's, and you'll hear a bit more of their story.",
        "Finish the jobs, and nobody goes without, but you won't have sat down. An early night's the best sleep there is.",
        "If you've got a favourite, somebody's bound to notice."
      ]
    },
    pane: {
      in: 'start',
      ch: 1,
      n: 'Out of the window',
      why: "The last thing every night, the lamp goes off and you have a look outside. It's always something true: from the day you've had, or on its way in the morning.",
      more: [
        "If it's going to rain, you'll see the clouds. If somebody isn't well, there's a light left on for them.",
        "There's nothing to do. Tap anywhere if you'd sooner get to bed."
      ]
    },
    radio: {
      in: 'start',
      ch: 1,
      n: 'The radio',
      why: "It's on the desk in the office, and it only gets the one station. There's nothing on it you need to know. It's just nice to have somebody there.",
      more: [
        'Tap it to switch it off, and tap it again if you miss him.',
        "None of the shops are real, so there's no need to go looking for half a door."
      ]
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
            ? "In Gentle, nothing can close the rescue. If somebody's left ill for days, Ms Hallam takes them away."
            : 'Four things can close the rescue: no money, no trust, rabbits left waiting, or somebody ill who never saw Rebecca.',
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
      more: [
        "It takes half an hour, and it's a good way to spend one.",
        'The first three hearts can come in a few days. The last two take time as well as company: about ten days for the fourth, and about three weeks for the fifth.',
        'Once somebody trusts you, they come to the wire when you walk past. Until then they watch you over the hay.'
      ]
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
    joy: {
      in: 'rab',
      ch: 1,
      n: 'Something they love',
      why: 'Every rabbit has one thing they love doing with you, and it shows a bit at a time. That might have been a sign of it.',
      tap: 'Watch them or spend time with them on another day. After two signs, you can have a guess.',
      more: [
        "If you guess wrong, there's another go tomorrow.",
        "Once you know what it is, there's a button for it down by their pen. You can do it once a day, and it does you both good.",
        "Somebody with all five hearts doesn't wait to be asked."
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
        "You pay for it on the day. If you haven't got enough, you can borrow some while you're on the phone to her."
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
      tap: 'Look in on them and press "Ring Rebecca".',
      now: {
        n: x => (x.sick ? `${x.sick.name}'s poorly` : 'Somebody poorly'),
        why: x =>
          `${x.sick ? (x.sick.sex === 'boy' ? 'He needs' : 'She needs') : 'They need'} the vet today. After that, it's one small job a day until ${x.sick ? (x.sick.sex === 'boy' ? "he's" : "she's") : "they're"} better.`,
        tap: x => `Look in on ${x.sick ? (x.sick.sex === 'boy' ? 'him' : 'her') : 'them'} and press "Ring Rebecca".`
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
            ? "Bring them in early, and they'll trust you. That means cheaper bills, and a nurse on Mondays."
            : ''
      ],
      real: [
        'Two quiet days after neutering, and stitches to check',
        'Ask your vet. A boy can still be a dad for up to six weeks.'
      ]
    },
    ring: {
      in: 'rab',
      ch: 1,
      n: 'Ringing Rebecca',
      why: "She tells you what it'll cost before you go anywhere. You pay all of it on the day. The longer you leave it, the dearer it gets.",
      tap: 'Press "Go now". If there\'s more than one thing wrong, you can have only the worst one done.',
      more: [
        "If you haven't got enough, come back when you have. In an emergency, you can borrow some on the computer.",
        "Anybody who's really ill stays at the surgery for a night or more. Their friend goes too, so nobody's on their own."
      ]
    },
    warnings: {
      in: 'rab',
      ch: 1,
      n: 'Warnings',
      why: "If somebody's poorly and you haven't done anything, you get told. There are four warnings, and each one's worse than the last.",
      tap: 'Press "Ring Rebecca". Ring at the first one, and it\'s usually something small.',
      more: [
        "Some things can't wait. You're told once, again at bedtime, and for the last time the next morning.",
        'After the final one, Ms Hallam from the County Rescue Scheme comes to look. You can still put it right before she gets here.',
        x =>
          x.way.safe
            ? "If they still haven't seen Rebecca, she takes them away with her."
            : "If they still haven't seen Rebecca, she closes the rescue.",
        "The County Rescue Scheme's made up for the game."
      ]
    },
    lookfor: {
      in: 'rab',
      ch: 1,
      n: 'What to look for',
      more: [
        "Rabbits hide it when something's wrong. Look at every one of them, every day.",
        "Not eating, or hardly any droppings? That's an emergency, day or night.",
        "So is trouble breathing, a bad cut, or a head that's over on one side.",
        "Look under their tail in warm weather. If there are fly eggs, they can't wait.",
        'A wet chin, or leaving the hard bits, is often their teeth.',
        'Shaking their head? Look in their ears. Sitting hunched up? Something hurts.'
      ],
      care: 1
    },
    tilt: {
      in: 'rab',
      ch: 1,
      n: 'Head tilt',
      more: [
        "It's often E. cuniculi, a tiny parasite that a lot of rabbits carry without anybody knowing.",
        "It can wake up when they're stressed or run down. Ring Rebecca the same day.",
        'They need medicine, a soft floor, and everything where they can reach it. It passes on in their wee, so keep the pen really clean.',
        'Some keep a bit of a tilt for good. They can still have a lovely life, and a lovely home.'
      ],
      care: 1,
      real: [
        'About nine days of medicine',
        'Usually 28 days, and your vet might want to test their friend as well. Ear trouble can cause a tilt too, so it always needs a vet.'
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
        'You can move somebody from their page, under "Plans". It takes ten minutes.',
        x =>
          x.wide ? "The yard stays on show next to somebody's page. Tap another run, and the page turns to them." : ''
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
      tap: 'Watch their ears. If they go flat, slide the board in straight away. Stopping early never loses you anything.',
      more: [
        'Open their page, press "Plans", and choose "Find a friend". They both need to be neutered first.',
        "Sit with them both before you choose, so you know what they're like.",
        'Put their pens side by side, and swap their blankets once a day.',
        "They can live together once they've eaten side by side, washed each other and slept in a heap."
      ]
    },
    pals: {
      in: 'rab',
      ch: 2,
      n: "Who'd get on, and what to watch for",
      why: 'One bold and one easy-going is a good match. So are two who like to share. Two bold ones who guard their food are a bad idea.',
      more: [
        'Growling, flat ears, or going round and round each other: board in. Then give them a rest the next day.',
        "The gap between them is how it's going.",
        'Ignoring each other is a good start. A bit of chasing is fine, if it stops by itself.',
        "If there's ever a real fight, get something between them that isn't your hands, and have your vet look at them both."
      ]
    },
    palsreal: {
      in: 'rab',
      ch: 2,
      n: 'Making friends with real rabbits',
      why: "The game's quicker than real life, so here are both.",
      more: [
        "If you're doing this at home, go at the slower one's speed.",
        'Healing after neutering. Here: two days. For real: your vet will say, and a boy can still make babies for up to six weeks.',
        'The first meeting. Here: 20 minutes. For real: under half an hour, and then slowly longer.',
        "Being friends. Here: three to six meetings. For real: sometimes it's easy, and sometimes it's weeks or months."
      ]
    },
    keep: {
      in: 'rab',
      ch: 2,
      n: 'Keeping friends together',
      why: 'Friends like a bowl each, a tunnel with two ways out, and nobody changing anything.',
      more: [
        `Open their page, press "Plans", and choose "How they're getting on".`,
        "If one of them's poorly, take them both. Even a night or two apart can be enough for them to fall out.",
        "With real rabbits it's the same. If two friends suddenly fall out, one of them might be in pain, so ring your vet."
      ]
    },
    wob: {
      in: 'rab',
      ch: 2,
      n: 'When friends fall out',
      why: "It's never for no reason, and you'll always be told in plenty of time.",
      tap: 'Watch them for ten minutes to find out what it is. Put that right, and give it a night.',
      more: [
        'It might be pain, time apart, one bowl between two, a new pen, a new neighbour, a loud bang, or moving in too soon.',
        'The longer you leave it, the more it takes: a second bowl, then you sitting nearby, then a meeting or two.',
        "Once you've put the cause right, it won't get any worse.",
        "If they can't live together any more, they'll need a pen each. You can start again, or find each of them somebody new."
      ]
    },
    lorna: {
      in: 'rab',
      ch: 2,
      n: 'Lorna',
      who: 'lorna',
      why: "She puts rabbits together for a living. You can ring her once you've made one pair friends yourself.",
      more: [
        'She has them for four days, and sends you a photo every evening.',
        "It's £180 for a new pair, or £120 for two who've fallen out. If it doesn't work, you get half of it back.",
        "She won't take two who'd never get on. She keeps £30 for finding out.",
        "People do this for real. If you ever ask one, see where they'll be staying first, and ask for a photo every day."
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
          `${x.off ? (x.off.sex === 'boy' ? 'His' : 'Her') : 'Their'} new family's coming ${x.at === '14:00' ? "at two o'clock" : 'at ' + x.at}. It's the best part of the job.`,
        tap: x => `Be in the yard ${x.at === '14:00' ? 'at two' : 'at ' + x.at} to say goodbye.`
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
    meet: {
      in: 'folk',
      ch: 1,
      n: 'The reunion picnic',
      why: "Once a year, everybody who's got one of your rabbits can come back for an afternoon. The rabbits stay at home, and they bring photos.",
      tap: "Ask everybody. On the day, tap a photo to hear how somebody's getting on.",
      more: [
        "It's on a Sunday at two o'clock, and it doesn't cost anybody anything.",
        "People don't sit about on the grass in the winter, so ask them in the spring."
      ]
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
        "Every building, helper, foster home and pen with somebody in it adds to Sunday's bills. It says how much before you buy.",
        x => `${num(x.way.debt)} days in debt, and the bank writes to you.`
      ]
    },
    used: {
      in: 'money',
      ch: 1,
      n: 'Not so new any more',
      why: "Everybody helps out when somewhere's new. That wears off, a bit at a time, over about four weeks. Stalls and appeals bring in less, and the vet costs more.",
      tap: 'Find good homes. Every one of them brings people back for a month.',
      more: [
        'With nobody going home, the collection tins go quiet, and so does the post.',
        "Rebecca's been knocking a third off for you, and she can't do that for ever."
      ]
    },
    sunday: {
      in: 'money',
      ch: 1,
      n: 'Sundays',
      why: 'The bills come once a week, on a Sunday, and every one of them says why it is what it is. Wages are in there too.',
      tap: 'Open them one at a time. Pay it, or leave one till next week if you have to.',
      more: [
        'Only one can wait. It comes back red, and it plays on your mind.',
        "If you don't get to them, they pay themselves on Sunday night.",
        'The more good homes you find, the more people send you. New families are the best of them.',
        "Wherever there's a price, it says what you'd have left, and what Sunday's likely to come to."
      ]
    },
    paper: {
      in: 'money',
      ch: 1,
      n: 'The Paper',
      why: "It's on the mat every Sunday. The front page is often about the week you're going to have. Sometimes it's about a marrow.",
      more: [
        'It says what it means for you, and what you can do about it.',
        "There's never two bad weeks running, and there's usually a word about it the week before.",
        "The whole week's weather is inside.",
        'You can read it again from the money book.'
      ]
    },
    loan: {
      in: 'money',
      ch: 1,
      n: 'Borrowed Time',
      why: x =>
        `They'll lend you money in an emergency, and they want a lot more of it back. If you borrow £100, you pay back ${x.gbp(100 * x.owe)}.`,
      tap: 'Press how much you need. They want it all two weeks later, in one go.',
      more: [
        "If you haven't got it, they add a fifth and ask again a week later. It never goes past double what you borrowed.",
        "You can pay it back early, but it doesn't get any cheaper.",
        "They're made up, like every other shop on the computer."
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
        "Once you've got a table by the gate, you can write one every two weeks.",
        'Asking on Thump for things to sell, and making a few of your own, fills a quiet hour well.'
      ]
    },
    selling: {
      in: 'money',
      ch: 1,
      n: 'Things to sell',
      why: "People have sheds full of things they don't need. Ask on Thump, and they'll tell you what they've got.",
      tap: 'Put a post up and pick one. They bring it round themselves, and you put it on BunBay.',
      more: ["If you're busy when they come, they leave it for you.", 'You can ask again after three days.']
    },
    bunbay: {
      in: 'money',
      ch: 1,
      n: 'BunBay',
      why: 'People all over the country buy things here. Some pay what you ask, and some try for less.',
      tap: 'Choose a photo, some words and a price. Once it sells, wrap it up and leave it by the door.',
      more: [
        "Every photo does something different, and so does each way of putting it. It's worth more, it goes sooner, or more people make you an offer.",
        "Green on the bar is about fair. Red on the right won't go at all, unless somebody makes you an offer.",
        "You can say no to an offer. Nobody minds, and there'll be another one.",
        'The courier comes first thing in the morning, and you get the money that day.',
        "People pay about half what a thing's worth until they've heard of you. After level 4 it goes up a bit with every level.",
        "Things you've made can go on here too, as long as they'd survive the post. Cakes wouldn't."
      ]
    },
    price: {
      in: 'money',
      ch: 1,
      n: 'Setting a price',
      why: "You decide what things cost. Ask too much and people walk away. Ask too little and you've hardly made a penny.",
      tap: "Green sells. Orange is a gamble, and most of what's in the red comes home again.",
      more: [
        "Whatever you make to sell keeps the price you first give it, and it can't be more than about a quarter over what's fair.",
        "A dear price does well on the days people don't mind, and badly on the days they do.",
        'You can change the adoption fee, tickets, tea, and odds and ends whenever you like.'
      ]
    },
    stall: {
      in: 'money',
      ch: 1,
      n: 'Saturday sales',
      why: "The more supporters you've got, the more people come. The more you've made or been given, the more there is to sell.",
      tap: 'Pick where to go. On Saturday, set off from the gate between 8:00 and 9:30.',
      more: [
        "Do the morning round first. You're back at about one.",
        'Not many people have heard of you to begin with. After level 4, more of them come with every level.'
      ]
    },
    band: {
      in: 'money',
      ch: 1,
      n: 'The bandstand',
      why: 'This is where you put on something big. You spend the money first, and you find out on the day if it was worth it.',
      tap: 'Pick an event and a Saturday, and choose what to spend. On the day, go and open the gate.',
      more: [
        'Only a dozen or so people come to the first one. Every good one brings a few more to the next.',
        'People get bored of the same thing twice running, so fewer turn up.',
        "There's one a fortnight at most, and it's instead of that Saturday's stall.",
        'Rain keeps people at home. A tent helps, or you can pay a bit to move it a week.',
        "No rabbit ever comes to any of it. If it's a loud one, pay somebody to sit with the ones who don't like noise."
      ]
    },
    gate: {
      in: 'money',
      ch: 1,
      n: 'The stall by the gate',
      why: "People leave you odds and ends to sell, and everything you make goes on it too. It's always got something to sell.",
      tap: 'Press Open up, and stand at it for an hour. You can do it once a day, from nine until five.',
      more: [
        'Six things fit. Put one away, and something from underneath takes its place.',
        'You can change the price of anything people have left. Whatever you make keeps the price you first gave it.',
        "The same faces come back. Have what they like on the table, and they'll tell you a bit more each time.",
        "Pin up a picture of somebody who's ready for a home. People ask."
      ]
    },
    haggle: {
      in: 'money',
      ch: 1,
      n: 'Haggling',
      why: "Watch their hands. If they're holding it close, they want it, and they'll pay the lot. Held out, they'd meet you halfway.",
      tap: "If it's gone back on the table, they're nearly off. Take what they'll give you, or add a biscuit.",
      more: [
        'Get it right the first time, and they enjoy it. They tell people, and now and then they put a bit extra in.',
        "Push somebody too hard, and they'll remember it the next time."
      ]
    },
    honesty: {
      in: 'money',
      ch: 1,
      n: 'The honesty box',
      why: "It sells things while you're busy. People take what they like, and put the money in.",
      tap: "Empty it when you go past. Whatever's in it goes with it, if somebody takes it.",
      more: [
        "It might get taken in the night. Take it in, and it can't be, but nobody can use it either.",
        "It's never more than three in a chapter, and nobody tries it again for a week or more."
      ]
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
      why: "Cards, cakes and toys all sell, and it's a nice way to fill a quiet hour.",
      tap: "Choose something to make. There's time for one a day, and it goes with everything else you've got to sell.",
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
    next: {
      in: 'yard',
      ch: 1,
      n: 'The land next door',
      why: "It's all Mr Oddy's. The more of it you've got, the more there's room to build, and the more rabbits you can help.",
      tap: "The sign says what's next, and what he's waiting for. When you can buy a bit, the price goes up as well.",
      more: [
        'There are three bits: the meadow, the long field, and the orchard. The sign moves on as you get each one.',
        "There's no hurry. He's had it for years, and so have the sheep."
      ]
    },
    grow: {
      in: 'yard',
      ch: 1,
      n: 'A yard that grows',
      why: "There are a few things you'll need to build before you can finish each chapter. They're on the big plan, with what they cost.",
      more: [
        "Somebody will always tell you why it's needed. There's no hurry, and everyday life carries on until you're ready.",
        'Everything else you can build is up to you.',
        "Build what's needed and reach the right level, and one morning the whole yard will have moved on.",
        "Nothing you've put out ever gets moved."
      ]
    },
    patch: {
      in: 'yard',
      ch: 1,
      n: 'The vegetable patch',
      why: 'Some of it feeds the rabbits, and the rest you can sell or bake with. It costs next to nothing, too.',
      tap: 'Dig it, choose a packet, and sow it. Water it every day, and three nights later you can pick it.',
      more: [
        'Tap, or run your finger along. It comes to the same thing.',
        "If you forget to water it, nothing dies. It only waits. It waits on frosty nights too, and when it's raining you needn't bother.",
        'Carrots give you leafy tops for the shed, and enough for two cakes. Greens are mostly for the shed, with a few bags for the stall. Herbs are mostly for the stall.',
        "Keith's tin has a packet of each to start you off. After that they're a few pounds, from his allotment.",
        "The leafy tops are for every day. The orange part's sugary, so that's only a small piece, now and then."
      ]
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
    level: {
      in: 'you',
      ch: 1,
      n: 'Your level',
      why: "Everything you do here counts a bit towards the next rosette, so there's no right way to get there.",
      more: [
        "You'll only hear about it at bedtime. It says what you can build next, too.",
        'The same job over and over counts for less and less, so a bit of everything is quicker.',
        'At levels 3, 6, 9 and 12 you pick one skill out of three, and you keep it for good.',
        "Your rosettes are on the wall in the office, by the trophies. Tap one to see what it opened, or what it's going to."
      ]
    },
    scrap: {
      in: 'you',
      ch: 1,
      n: 'The scrapbook',
      why: 'Every week gets a page: who came, who went home, and anything you noticed along the way.',
      tap: 'Turn the corner to look back. You can choose the photo on the front, and write a few words of your own.'
    },
    weeks: {
      in: 'you',
      ch: 1,
      n: 'The calendar',
      why: "Every Sunday, last week's picture goes up on the office wall. By the end of winter you've got the whole year on it.",
      more: [
        "Have whichever picture you like, or your own yard. Tap a week once it's up, and the scrapbook opens there.",
        'If you miss a Sunday it goes up by itself.',
        'You can send somebody a week, or the whole page.'
      ]
    },
    /* only once you've got both halves: this one would give it away */
    half: {
      in: 'yard',
      ch: 99,
      n: "Kay's map",
      why: "There are three stones with a K on, and they're all under somebody's vegetables.",
      tap: "Pick a square to dig it up. The more pebbles there are in the hole, the closer you are. Three means it's right next to that one.",
      more: [
        "The old gate's in the back wall of your yard, past the last pen. It's a long walk, and the clock waits for you.",
        "You can stop whenever you like. They've been there for years, so they'll be there tomorrow."
      ]
    }
  };
})(globalThis.LD);
