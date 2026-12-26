/* The Lucky Lop: the parts that test know-how. Reading a rabbit, checking a family, the vet's visit, selling and asking.
   Every fact here is from the care guides on theluckylop.co.uk. ok:1 marks the right answer. {n} = name, {s} = she/he, {S} = She/He, {h} = her/him, {p} = her/his */
(D => {
  /* ---------- sitting with a rabbit: read what they are telling you. first = only while they are still unsure of you ---------- */
  D.MOMENTS = [
    { d: '{S} is at the back, very still.', a: [['Stay still', 1], ['Reach out'], ['Pick {h} up']], w: 'Let {h} come to you.', first: 1, pose: 'loaf' },
    { d: '{S} hops over and sniffs your boot.', a: [['Let {h} sniff', 1], ['Stroke {p} ears'], ['Stand up']], w: 'Sniffing is how {s} checks you.', first: 1, pose: 'side' },
    { d: '{S} stretches to look, back feet planted.', a: [['Lean in'], ['Hold still', 1], ['Talk loudly']], w: 'Curious, but ready to run. Give {h} time.', first: 1, pose: 'side' },
    { d: '{S} turns away and flicks {p} back feet.', a: [['Follow {h}'], ['Give {h} space', 1], ['Offer a biscuit']], w: 'You have offended {h}. It passes.', first: 1, pose: 'back' },
    { d: '{S} hides in the box.', a: [['Wait outside', 1], ['Tip the box up'], ['Reach in']], w: 'Hiding is normal. The box is {p} safe place.', first: 1, pose: 'loaf' },
    { d: 'Thump! {S} stares at the gate.', a: [['Look round calmly', 1], ['Thump back'], ['Stroke {h}']], w: 'A thump means "I think there is danger".', pose: 'front' },
    { d: '{S} nudges your hand with {p} nose.', a: [['Move away'], ['Stroke {p} forehead', 1], ['Lift {h} up']], w: 'A nudge means "notice me".', pose: 'side' },
    { d: '{S} rubs {p} chin on your knee.', a: [['Wipe it off'], ['Let {h}', 1], ['Call the vet']], w: 'That means "this is mine". You are {p} now.', her: 1, pose: 'side' },
    { d: '{S} falls over sideways and lies there.', a: [['Call the vet'], ['Sit quietly', 1], ['Stand {h} up']], w: 'That is a flop. {S} feels safe with you.', late: 1, pose: 'flop' },
    { d: 'You stroke {h}. {P} teeth chatter softly.', a: [['Carry on', 1], ['Stop at once'], ['Check {p} teeth']], w: 'That is a rabbit purr. Loud grinding means pain.', late: 1, pose: 'loaf' },
    { d: '{S} grinds {p} teeth loudly, hunched up.', a: [['Carry on'], ['Offer a treat'], ['Call the vet', 1]], w: 'Loud and hunched can mean pain. You were right to ring.', pose: 'loaf', worry: 1 },
    { d: '{S} jumps, twists and lands facing backwards.', a: [['Call the vet'], ['Enjoy it', 1], ['Catch {h}']], w: 'A binky. Pure happiness.', late: 1, pose: 'hop1' },
    { d: '{S} licks your hand.', a: [['Stay where you are', 1], ['Pull it away'], ['Give {h} a crisp']], w: '{S} likes you. That is all it means.', late: 1, pose: 'side' },
    { d: '{S} sits up tall on {p} back legs.', a: [['Tell {h} off'], ['Wait and see', 1], ['Grab {h}']], w: '{S} is looking for danger, or for lunch.', pose: 'front' },
    { d: '{S} digs at your sleeve, very fast.', a: [['Shout'], ['Offer the dig box', 1], ['Go home']], w: 'Digging is natural. Give {h} something of {p} own to dig.', pose: 'side' },
    { d: '{S} puts {p} head down flat in front of you.', a: [['Leave {h} be'], ['Stroke {p} forehead', 1], ['Step over {h}']], w: 'Head down means "you may begin".', late: 1, pose: 'loaf' },
    { d: 'You need to move {h} to the vet box.', a: [['By the scruff'], ['Support {p} back legs', 1], ['On {p} back']], w: 'Hold {h} close, with {p} back and back legs supported.', pose: 'side' },
    { d: '{S} runs in circles round your feet.', a: [['Stand still', 1], ['Run too'], ['Shut {h} in']], w: 'Excitement. Do not step on {h}.', pose: 'hop1' } ];
  /* sitting with Ivy. She has rules */
  D.IVYMOMENTS = [
    { d: 'Ivy looks at you. She looks at the hay.', a: [['Wait', 1], ['Stroke her'], ['Move the hay']], w: 'The hay is not up for discussion.', lv: 0 },
    { d: 'Ivy is sitting exactly where you want to sit.', a: [['Sit next to her', 1], ['Move her'], ['Ask nicely']], w: 'She was here first. She always was.', lv: 0 },
    { d: 'Ivy turns her back on you.', a: [['Turn yours too', 1], ['Go round the front'], ['Say sorry']], w: 'Now you are both ignoring each other. Lovely.', lv: 0 },
    { d: 'Ivy steps on your foot. She stays there.', a: [['Stay put', 1], ['Move your foot'], ['Complain']], w: 'It is not your foot now.', lv: 0 },
    { d: 'Ivy sniffs your pocket.', a: [['Hold still', 1], ['Empty your pocket'], ['Tickle her']], w: 'There was nothing in it. She has checked.', lv: 1 },
    { d: 'Ivy is beside you, looking the other way.', a: [['Say nothing', 1], ['Say hello'], ['Take a photo']], w: 'She just happened to be here.', lv: 1 },
    { d: 'Ivy nudges your hand. Then she looks away.', a: [['Stroke her forehead', 1], ['Laugh'], ['Carry on reading']], w: 'Nobody saw that. You saw nothing.', lv: 2 },
    { d: 'Ivy puts her chin flat on the ground.', a: [['Pick her up'], ['Stroke her forehead', 1], ['Feed her']], w: 'You may begin.', lv: 2 },
    { d: 'Brenda walks past. Ivy sits up very straight.', a: [['Stop stroking', 1], ['Wave at Brenda'], ['Tell Brenda']], w: 'You were never stroking her. Agreed.', lv: 3 },
    { d: 'Ivy falls over sideways, against your leg.', a: [['Do not move', 1], ['Stand up'], ['Cheer']], w: 'She has decided about you.', lv: 3 },
    { d: 'Ivy is purring, with her teeth. Quietly.', a: [['Carry on', 1], ['Mention it'], ['Stop']], w: 'If you mention it, it stops.', lv: 4 } ];

  /* ---------- the nine-point check. Some normal things sound odd: that is the point ---------- */
  D.LOOKOK = {
    Eating: ['has been at the hay all morning', 'ate the greens, then looked for yours', 'chewing, and chewing, and chewing'],
    Droppings: ['plenty, round and dry', 'ate a few soft ones, which is normal', 'lots of them. Well done'],
    'Eyes and nose': ['bright and clear', 'nose going like a sewing machine', 'clear, and judging you'],
    Ears: ['clean inside', 'clean, and listening', 'clean. One of them moved'],
    Coat: ['smooth and dry', 'shedding a bit, no knots', 'soft, no lumps'],
    Bottom: ['clean and dry', 'clean. You both hated that', 'clean and fluffy'],
    'Feet and nails': ['furry soles, short nails', 'neat nails, no red patches', 'good feet. Busy feet'],
    Weight: ['the same as last week', 'just right', 'steady, whatever {s} says'],
    Behaviour: ['nosy, then bored of you', 'thumped once at a pigeon', 'did a lap, then flopped over'] };
  /* see = what you cannotice from outside. row = where it is hiding. why = the cause, so it is never bad luck out of nowhere */
  D.SIGNS = {
    nails: { see: '{n} clicks when {s} walks.', row: 'Feet and nails', find: 'long nails, starting to curl', a: [['Trim the tips', 1, 0], ['Cut them right back', 0], ['Leave them', 0]], ok: 'Tips only. There is a blood vessel inside each nail.', bad: 'Only the tips. Too short hurts, and too long hurts too.', why: 'Nobody had trimmed them before you.' },
    ears: { see: '{n} keeps shaking {p} head.', row: 'Ears', find: 'crusty and itchy', a: [['Book the vet', 1, 55], ['Clean them out', 0], ['Try olive oil', 0]], ok: 'The vet has treated the ear mites.', bad: 'Different ear problems need different treatment. Ask the vet.', why: 'Caught before {s} came to you.' },
    mat: { see: '{n} has a lump in {p} coat.', row: 'Coat', find: 'a tight knot near the tail', a: [['Use scissors', 0], ['Call the groomer', 1, 35], ['Pull it out', 0]], ok: 'The groomer clipped it out safely.', bad: 'Never scissors. Rabbit skin is thin and tears easily.', why: 'It is moulting season.' },
    foot: { see: '{n} keeps lifting one foot.', row: 'Feet and nails', find: 'a bald, red patch on one heel', a: [['Book the vet', 1, 70], ['Put a sock on it', 0], ['Wait a week', 0]], ok: 'Treated, and there is soft flooring down now.', bad: 'Sore feet need a vet. Soft flooring helps as well.', why: 'The litter was left too long.' },
    gut: { see: '{n} is hunched up, away from the hay.', row: 'Eating', find: 'has not touched any hay', a: [['Wait until morning', 0], ['Go to the vet now', 1, 95], ['Offer a carrot', 0]], ok: 'You caught it early. {S} is eating again.', bad: 'Never wait. A rabbit who stops eating needs a vet now.', why: '{S} went without enough hay.', now: 1 },
    drops: { see: 'There is hardly anything in {n}\'s litter tray.', row: 'Droppings', find: 'four, and very small', a: [['Go to the vet now', 1, 95], ['Give {h} more pellets', 0], ['Wait until morning', 0]], ok: 'You noticed in time. {S} is on the mend.', bad: 'Few or no droppings needs a vet straight away.', why: 'New places can upset a rabbit\'s tummy.', now: 1 },
    flies: { see: 'Flies are bothering {n}.', row: 'Bottom', find: 'tiny pale eggs in the fur', a: [['Wash it later', 0], ['Go to the vet now', 1, 110], ['Shoo the flies', 0]], ok: 'You found them in time.', bad: 'Fly eggs are an emergency. Go now.', why: 'Warm weather and a dirty tray.', now: 1 },
    chest: { see: '{n} is breathing with {p} mouth open.', row: 'Eyes and nose', find: 'wet nose, noisy breathing', a: [['Go to the vet now', 1, 90], ['Open a window', 0], ['Keep an eye on it', 0]], ok: 'Medicine, rest, and a much quieter nose.', bad: 'Trouble breathing is an emergency. Go now.', why: 'It was damp, and the bedding was old.', now: 1 } };

  /* ---------- family forms: five rows. g = fine, b = not right yet. f = what they come back with, once asked ---------- */
  D.FORM = {
    friend: { q: 'Rabbit friend?',
      g: ['Yes, {f}, a rabbit', 'Yes, one rabbit, {f}', '{f}. Rabbit. Very lonely'],
      b: [{ t: 'A guinea pig, {f}', w: 'A guinea pig is not company for a rabbit. Rabbits need a rabbit.', f: 'A neutered rabbit, from a rescue', d: 2 }, { t: 'No, but I am home all day', w: 'People are lovely, but rabbits need a rabbit friend.', f: 'A neutered rabbit, from a rescue', d: 3 }, { t: 'We have a cat', w: 'A cat is not company for a rabbit. Rabbits need a rabbit.', f: 'A neutered rabbit, and the cat', d: 3 }],
      pg: ['No, so two would be perfect', 'Not now. We have room for a pair', 'No. We want a pair together'], pb: [{ t: 'No. Could we split them up?', w: 'A bonded pair stays together, always.', f: 'No, and we will take them both', d: 1 }] },
    neut: { q: 'Friend neutered?',
      g: ['Yes, last spring', 'Yes, two years ago', 'Boy, done three months ago', 'Girl, spayed in the summer'],
      b: [{ t: 'Not yet', w: 'Both rabbits must be neutered before they live together.', f: 'Yes, and the vet says it is safe', d: 3 }, { t: 'Boy, done last week', w: 'Boys can stay fertile for up to six weeks. It is too soon.', f: 'They will stay apart until the vet says', d: 3 }, { t: 'No, but he is very polite', w: 'Polite is not neutered. They will argue, or worse, not argue.', f: 'Yes, and the vet says it is safe', d: 3 }],
      pg: ['No other rabbits'], pb: [] },
    jabs: { q: 'Yearly boosters?',
      g: ['Yes, every year', 'Yes, it is on the calendar', 'Yes, our vet sends a card'],
      b: [{ t: 'No, they live indoors', w: 'Indoor rabbits need boosters every year too.', f: 'Yes, every year', d: 1 }, { t: 'They had them as a baby', w: 'Boosters are needed every year, not just once.', f: 'Yes, every year from now on', d: 1 }, { t: 'If they look poorly', w: 'By then it is too late. Boosters are every year.', f: 'Yes, every year', d: 1 }] },
    fox: { q: 'Safe from foxes?',
      g: ['Mesh roof and two locks', 'Welded mesh, roof, floor, lock', 'They live indoors', 'Aviary, roof, bolt and padlock'],
      b: [{ t: 'Chicken wire all round', w: 'Chicken wire is too thin. It needs strong welded mesh.', f: 'Strong welded mesh, all round', d: 2 }, { t: 'Fence, no roof', w: 'Foxes climb. It needs a roof as well.', f: 'Mesh roof, and a lock', d: 2 }, { t: 'Roof, and a little hook', w: 'A fox can nudge a hook open. It needs a proper lock.', f: 'Roof, and two bolts', d: 1 }, { t: 'Never seen a fox here', w: 'The fox has seen you. It needs a roof and a lock.', f: 'Mesh roof, and a lock', d: 2 }] },
    space: { q: 'Living space?',
      g: ['3m x 2m, all day and night', '4m x 2m run, joined to a shed', 'A whole spare room, 3m x 3m', '3m x 3m, with two hideouts'],
      b: [{ t: '2m x 1m', w: 'Too small. Two rabbits need at least 3m x 2m, all the time.', f: '3m x 2m, just finished', d: 2 }, { t: 'A large hutch', w: 'A hutch is a bedroom. They need 3m x 2m to live in.', f: 'The hutch, joined to a 3m x 2m run', d: 2 }, { t: 'A hutch, and the run on Sundays', w: 'They need the space all the time, not once a week.', f: 'The run is open all day now', d: 1 }, { t: '4m x 3m conservatory', w: 'Big enough, but far too hot. Never a conservatory.', f: 'The dining room, 4m x 3m', d: 2 }, { t: '3m x 2m greenhouse', w: 'Big enough, but far too hot. Never a greenhouse.', f: 'A 3m x 2m run in the shade', d: 2 }] } };
  /* what the home is like, and which rabbits it suits */
  D.HOMES = [['Quiet house. {f} is old and calm.', ['quiet', 'calm']], ['Very big garden run. {f} likes to race.', ['garden']], ['Front room. {f} watches television.', ['indoor', 'calm']], ['Home office. Quiet, except for typing.', ['quiet', 'indoor']], ['Long run, with a dig box. {f} is busy.', ['garden', 'indoor']], ['Bungalow, no stairs, no noise.', ['quiet', 'calm']], ['Two children, lots of floor, lots of toys.', ['garden', 'indoor']], ['{f} lets everybody else be in charge.', ['calm', 'garden']]];
  D.BRING = { space: 'They brought {n} back. There was not enough room.', fox: 'They brought {n} back. A fox had been at the door.', jabs: 'They brought {n} back. {f} was not vaccinated.', neut: 'They brought {n} back. {f} was not safe to live with yet.', friend: 'They brought {n} back. {S} had nobody to groom.', fit: 'They brought {n} back. {S} needed {fit}.' };
  /* the same, for a pair */
  D.BRING2 = { jabs: 'They brought {n} back. They had missed their boosters.', friend: 'They brought {n} back. The pair had been kept apart.', fit: 'They brought {n} back. The pair needed {fit}.' };

  /* ---------- the vet's visit at the end of a chapter: she looks round, then asks ---------- */
  D.QUIZ = [
    ['How much of their food should be hay?', ['About half', 'About 85%', 'Just at night'], 1], ['How much room do two rabbits need?', ['3m x 2m, all the time', '2m x 1m', 'A big hutch'], 0], ['A rabbit has stopped eating. What do you do?', ['Try a new food', 'Give it a day', 'Ring me straight away'], 2],
    ['How often do rabbits need boosters?', ['Once', 'Every year', 'Only outdoors'], 1], ['Where should they never go in hot weather?', ['A conservatory', 'The shade', 'A cool shed'], 0], ['How many ways out should a hide have?', ['One', 'Two', 'None'], 1],
    ['How do you pick up a rabbit?', ['By the scruff', 'By the ears', 'Support the back legs'], 2], ['How soon is a castrated boy safe with girls?', ['Up to six weeks later', 'Next morning', 'Straight away'], 0], ['Which one is safe to eat every day?', ['Rhubarb', 'Basil', 'Iceberg lettuce'], 1],
    ['How often do you change the water?', ['Every day', 'Once a week', 'When it is empty'], 0], ['How many nuggets a day, for most rabbits?', ['A bowlful', 'A cupful', 'About a tablespoon'], 2], ['How do you add a new food?', ['One at a time, over days', 'All at once', 'Hide it in a biscuit'], 0],
    ['In hot weather, how often do you check for flies?', ['Every week', 'Twice a day', 'If you see one'], 1], ['What should you use on a tight knot in the coat?', ['Scissors', 'A groomer or a vet', 'A good tug'], 1] ];

  /* ---------- the car boot stall. keen: hold = really wants it, half = open to a deal, sell = about to walk off ---------- */
  D.STALL = [
    ['a lamp shaped like a goose', 6, 3, 'My gran had one just like it.', 'hold'], ['a jigsaw, one piece missing', 3, 1, 'I am only looking, really.', 'sell'], ['a kettle, slightly haunted', 6, 4, 'Is there any movement on the price?', 'half'], ['a box of odd saucers', 4, 2, 'Meet me in the middle?', 'half'],
    ['a signed photo of nobody', 4, 2, 'Is it him? It is him. It is really him.', 'hold'], ['a very heavy horse', 8, 5, 'I would have to carry it. I do not know.', 'sell'], ['a clock that runs backwards', 6, 4, 'I have looked everywhere for one of these.', 'hold'], ['somebody\'s bowling trophy', 4, 2, 'Go on. What is your best price?', 'half'],
    ['a bread bin with a dent', 3, 2, 'I have got a bread bin already.', 'sell'], ['a left-handed teapot', 6, 3, 'Finally. FINALLY.', 'hold'], ['a painting of some soup', 8, 4, 'I like it, but not eight pounds of like.', 'half'], ['forty coat hangers', 4, 2, 'I own one coat.', 'sell'],
    ['a ship in a jar', 8, 5, 'My dad was on that ship!', 'hold'], ['a tin of buttons', 3, 2, 'My bus is here in one minute.', 'sell'], ['a garden gnome, asleep', 6, 4, 'He is the last one I need for the set.', 'hold'], ['a radio that hums', 6, 4, 'I like it. Can you do a bit better?', 'half'] ];
  D.STALLSAY = { hold: ['They paid the full price, gladly.', 'You let it go too cheap. They were thrilled.', 'You met halfway. They would have paid it all.'], half: ['A fair deal. You both feel clever.', 'You let it go cheap.', 'You would not budge, so they left.'], sell: ['Sold, before they could change their mind.', 'They walked off while you were adding up.', 'You would not budge, so they left.'] };
  /* ---------- the cake stall: listen, then hand over the right one ---------- */
  D.CAKE = [['lemon drizzle', 'Something sharp. Like me.'], ['chocolate brownie', 'Dark, square, and the corner bit.'], ['Victoria sponge', 'Tall, with jam in the middle.'], ['flapjack', 'Oats. It has to survive a coat pocket.'], ['cherry scone', 'With butter, not icing. And tea.'], ['carrot cake', 'One of my five a day, please.'], ['gingerbread', 'Something with a bit of a kick.'], ['cheese straw', 'I do not like sweet things.'], ['coffee and walnut', 'I was up at five. Help.'], ['banana loaf', 'What did you do with the old fruit?']];
  /* ---------- asking for money well: whose story you tell, what you say, what you ask for. 2 = best, 1 = fine, 0 = puts people off ---------- */
  D.ASK = {
    who: { all: ['All our rabbits', 1, 'True, but hard to picture.'], you: ['How tired you are', 0, 'You are allowed to be tired. It does not raise money.'], sad: ['The saddest thing you saw', 0, 'It is hard to look at, so people look away.'] },
    say: [['What it costs, and why', 2, 'People like to know exactly what they are buying.'], ['What will be different afterwards', 2, 'They could picture it. People give to pictures.'], ['How near you are already', 2, 'Everybody likes to help somebody over the line.'],
      ['We need money', 1, 'Honest. A little short on detail.'], ['Every little helps', 1, 'True. You did not say what with.'], ['Thank you in advance', 1, 'Very polite. People were not sure what for.'],
      ['Please, please help', 0, 'It sounds like an emergency. It is not one yet.'], ['Other rescues do not care', 0, 'Nobody gives because of that. And it is not true.'], ['Everything that went wrong this year', 0, 'It was a long list. Most people stopped at March.'], ['Give now, or we will close', 0, 'It is not true, and people remember that.']],
    ask: [['£5, or share this', 2, 'Small, clear, and everybody can do one of them.'], ['The price of a cup of tea', 2, 'People looked at their tea, and gave.'], ['£5, by Friday', 2, 'A small amount, and a date. That works.'],
      ['As much as you can', 1, 'People are not sure what you mean, so some do nothing.'], ['Anything at all', 1, 'Kind. A number would have helped.'], ['A little every month', 1, 'Some will. It is a lot to ask a stranger.'],
      ['£50 each', 0, 'Most people closed the page.'], ['Whatever you owe rabbits', 0, 'People do not like being told off.'], ['Their old car', 0, 'Two people offered. Neither car works.'], ['Everything, by tonight', 0, 'Nobody gives well in a panic.']] };
  /* who fits what you are raising money for, and what people made of it */
  D.ASKFIT = {
    fitout: ['shy thinker cuddly ill new', '{n} needs a quiet start. People understood at once.'], run: ['zoomy digger messy clumsy bossy crate', '{n} needs room to run. Everybody could see it.'], comfort: ['digger shy thinker clumsy', 'People could picture {n} in a tunnel.'],
    greensbed: ['greedy thin bossy', '{n}, and a bed full of greens. It sold itself.'], haystore: ['greedy messy chatty', 'Nobody has opinions on hay like {n}.'], insulation: ['old thin shy cuddly', 'People thought of {n} on a cold night.'], shop: ['chatty bossy clumsy greedy', 'People would buy anything from {n}.'],
    hut: ['cuddly shy chatty fear', '{n} needs people, and people need a kettle.'], quietroom: ['shy ill thinker old', '{n} needs peace and quiet. People whispered while they gave.'], van: ['ill crate new big', 'People thought of {n} on the bus.'], solar: ['old thin cuddly greedy', 'A warm light for {n}. People liked that.'],
    garden: ['digger greedy thinker', 'People could see {n} helping with the garden.'], care: ['ill old', 'People had followed {n} getting better. They wanted more of that.'], barn: ['pair bond cuddly', 'People saw {n} with a friend, and that was that.'], class: ['chatty bossy thinker', '{n} has a lot to teach. People could tell.'],
    morning: ['unfixed big pair', 'It is for {n}, and others like {h}.'], place: ['big crate new old', '{n} needed somebody to ring. So will the next one.'], vet: ['bill', 'It is {p} bill. People wanted to see {p} face.'] };
  D.ASKWHO = { fit: '{t} is exactly who it is for.', known: 'You know {n} well, and it showed.', half: 'The right rabbit. You do not know {h} well enough to say much yet.', off: 'A lovely story. People wondered what it had to do with {w}.', none: 'You have only just met {n}, and it showed.', told: 'People have heard about {n}. They would have liked somebody new.', ivy: 'Everybody loves Ivy. They did wonder what it had to do with {w}.', ivyfit: 'It is for her. She looked very pleased with the photo.' };
  /* ---------- the last-chance plans ---------- */
  D.LETTERS = {
    money: { t: 'The bank has written to you', d: 'You have owed money for five days.', goal: 'Get back above £0 in 7 days.' },
    trust: { t: 'The council has written to you', d: 'People have seen rabbits waiting for food and water.', goal: 'Do every job on 5 of the next 7 days.' },
    rabbits: { t: 'The vet has written to you', d: 'Your rabbits are not getting what they need.', goal: 'Do every job on 5 of the next 7 days.' } };
  D.LOST = { money: 'You ran out of money, and could not get it back.', trust: 'People stopped trusting the rescue with their rabbits.', rabbits: 'The rabbits needed more than you were giving them.' };
})(typeof LD !== 'undefined' ? LD : require('./data.js'));
if (typeof module !== 'undefined') module.exports = globalThis.LD;
