/* The Lucky Lop: every word, price and event in one place. No rules and no drawing here.
   Care facts follow the care guides on theluckylop.co.uk. Real prices: vaccination 70, neutering 118, adoption fee 60, hay 10, pellets 25. */
(root => {
  const D = {};
  D.VERSION = '0.1.0';
  D.SEASONS = ['spring', 'summer', 'autumn', 'winter'];
  D.WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ---------- supplies: price, and how many rabbit-days one lasts ---------- */
  D.SUP = {
    hay: { n: 'Hay', one: 'bale', price: 10, lasts: 14, pic: 'bale' },
    pellets: { n: 'Pellets', one: 'bag', price: 25, lasts: 100, pic: 'bag' },
    litter: { n: 'Paper litter', one: 'sack', price: 8, lasts: 40, pic: 'litter' },
    greens: { n: 'Greens box', one: 'box', price: 7, lasts: 20, pic: 'greens' } };

  /* ---------- upgrades ---------- */
  D.SHOP = {
    fitout: { n: 'Shed fit-out', price: 220, ch: 1, max: 1, aisle: 'Homes', pic: 'shelf', d: 'Floor, shelves, lights and a quiet pen for newcomers.', gain: 'Room for one more rabbit or pair', goal: 1 },
    run: { n: 'Secure run', price: 180, ch: 1, max: 4, aisle: 'Homes', pic: 'run', d: '3m x 2m, plus a shelter. Mesh roof, strong lock.', gain: 'Room for one more rabbit or pair' },
    comfort: { n: 'Dig boxes and tunnels', price: 170, ch: 1, max: 1, aisle: 'Homes', pic: 'tunnel', d: 'Hides with two exits, so nobody gets trapped.', gain: 'Rabbits trust you sooner' },
    tin: { n: 'Collection tin', price: 10, ch: 1, max: 4, aisle: 'Fundraising', pic: 'tin', d: 'Sits on a shop counter. Emptied every Friday.', gain: 'About £10 a week each' },
    stall: { n: 'Better stall', price: 80, ch: 1, max: 1, aisle: 'Fundraising', pic: 'stall', d: 'A proper table with a roof.', gain: 'People spend 80p more' },
    greensbed: { n: 'Greens bed', price: 60, ch: 1, max: 1, aisle: 'Garden', pic: 'bed', d: 'Grow herbs and greens for the rabbits.', gain: 'Fewer greens to buy', need: 'seeds', lock: 'Keith has the seedlings' },
    shade: { n: 'Shade sail', price: 40, ch: 1, max: 3, aisle: 'Cooling', pic: 'shade', d: 'Keeps the sun off one run all day.', gain: 'One run stays cool in very hot weather' },
    fan: { n: 'Fan', price: 35, ch: 1, max: 1, aisle: 'Cooling', pic: 'fan', d: 'Moves air round the shed. Never aimed at a rabbit.', gain: 'The shed stays cool in very hot weather' },
    camera: { n: 'Night camera', price: 45, ch: 1, max: 1, aisle: 'Yard', pic: 'nightcam', d: 'See who walks past while you sleep.', gain: 'A visitor to spot most mornings' },
    haystore: { n: 'Dry hay store', price: 140, ch: 2, max: 1, aisle: 'Garden', pic: 'bale', d: 'Holds 10 bales and keeps them dry.', gain: 'Hay costs 13% less' },
    beds: { n: 'Raised beds', price: 180, ch: 2, max: 1, aisle: 'Garden', pic: 'bed', d: 'More room for herbs. Easier on your back.', gain: 'Twice the crop', after: 'greensbed' },
    insulation: { n: 'Roof insulation', price: 160, ch: 2, max: 1, aisle: 'Cooling', pic: 'roll', d: 'Cooler in summer, warmer in winter.', gain: 'The shed never needs cooling' },
    quietroom: { n: 'Quiet room', price: 240, ch: 2, max: 1, aisle: 'Homes', pic: 'quiet', d: 'A calm place for a rabbit who feels poorly.', gain: 'Fewer rabbits fall ill' },
    office: { n: 'Filing cabinet', price: 120, ch: 2, max: 1, aisle: 'Yard', pic: 'files', d: 'Good records. Helpers can order for you.', gain: 'Supplies order themselves' },
    hut: { n: "Helpers' hut", price: 260, ch: 2, max: 1, aisle: 'Yard', pic: 'mugs', d: 'Somewhere to sit, and a second kettle.', gain: 'Brenda gives out the evening hay and greens' },
    aircon: { n: 'Air con', price: 450, ch: 3, max: 1, aisle: 'Cooling', pic: 'aircon', d: 'Costs £5 a day in summer.', gain: 'Everybody stays cool' },
    shop: { n: 'Rescue shop', price: 600, ch: 3, max: 1, aisle: 'Fundraising', pic: 'shop', d: 'Hay bags, herb pots and Ivy mugs.', gain: 'Customers every day' } };
  D.AISLES = ['Homes', 'Fundraising', 'Garden', 'Cooling', 'Yard'];

  /* ---------- how each rabbit is ---------- */
  D.TRAITS = {
    bossy: { n: 'Bossy', d: 'Runs the pen. Does no paperwork.', bye: 'moved your hand off the hay rack every single morning', letter: 'is in charge now. We asked for this.', fit: 'calm' },
    digger: { n: 'Digger', d: 'Halfway to Australia.', bye: 'dug a hole, looked in it, and seemed pleased', letter: 'has a dig box, and has thrown most of it on the floor.', fit: 'garden' },
    shy: { n: 'Shy', d: 'Brave until noticed.', bye: 'hid behind the hay for days, then sat on your boot', letter: 'came out to say hello on day three. We all held our breath.', fit: 'quiet' },
    clumsy: { n: 'Clumsy', d: 'Trips over flat ground.', bye: 'fell off the hutch step twice and blamed the step', letter: 'fell off the sofa. The sofa is on the floor now.', fit: 'indoor' },
    greedy: { n: 'Greedy', d: 'Has never been fed before, apparently.', bye: 'heard the greens bag through a closed door', letter: 'knows the sound of the fridge. We whisper near it.', fit: 'calm' },
    cuddly: { n: 'Leaner', d: 'Leans on things. Including you.', bye: 'leaned on your leg until you ran out of excuses to stay', letter: 'leans on everybody. Even the postman.', fit: 'quiet' },
    zoomy: { n: 'Zoomy', d: 'Goes from nothing to blur.', bye: 'did eleven laps, then lay down as if nothing had happened', letter: 'does laps at six every evening. We have stopped fighting it.', fit: 'garden' },
    thinker: { n: 'Thinker', d: 'Stares at walls. Gets results.', bye: 'worked out the gate latch, and chose to stay', letter: 'opened the cupboard. We do not know how.', fit: 'indoor' },
    messy: { n: 'Messy', d: 'Decorates with hay.', bye: 'put hay in the water, the bed and your hood', letter: 'has redecorated. It is hay. It is all hay.', fit: 'garden' },
    chatty: { n: 'Chatty', d: 'Honks. Has a lot to say.', bye: 'told you a long story you could not follow', letter: 'honks at breakfast. We honk back.', fit: 'indoor' } };
  D.FIT = { calm: 'a calm friend', garden: 'plenty of room to run', quiet: 'a quiet home', indoor: 'an indoor home' };
  D.GIRLS = ['Tilly', 'Olive', 'Mabel', 'Hazel', 'Betty', 'Doris', 'Mavis', 'Clementine', 'Dolly', 'Queenie', 'Penny', 'Dot', 'Sheila', 'Margot', 'Peaches', 'Agnes', 'Hettie', 'Edith', 'Gladys', 'Iris', 'Tilda'];
  D.BOYS = ['Digby', 'Otis', 'Percy', 'Rufus', 'Barnaby', 'Stanley', 'Bertie', 'Elvis', 'Monty', 'Colin', 'Gerald', 'Cyril', 'Cosmo', 'Frank', 'Harold', 'Jasper', 'Wendell', 'Reggie'];
  D.NAMES = ['Marmalade', 'Pepper', 'Tilly', 'Fudge', 'Olive', 'Mabel', 'Digby', 'Hazel', 'Crumpet', 'Bean', 'Parsnip', 'Juniper', 'Otis', 'Percy', 'Betty', 'Rufus', 'Maple', 'Socks', 'Toast', 'Gravy', 'Noodle', 'Pudding', 'Widget', 'Button', 'Barnaby', 'Doris', 'Stanley', 'Mavis', 'Turnip', 'Waffle', 'Bertie', 'Pippin'];
  D.FROM = ['found under a hedge by a dog walker', 'left behind when a family moved house', 'found hopping round a bus station', 'given up when an allergy got worse', 'found in a cardboard box by the bins', 'bought for a child who lost interest', 'found in a garden that was not theirs', 'given up when a landlord said no pets'];

  /* rabbits with a story */
  D.STARS = {
    nutmeg: { name: 'Nutmeg', sex: 'girl', trait: 'greedy', trust: 1, coat: { ear: 'up', body: 'agouti', head: 'agouti', ears: 'brown', chest: 'fawn', feet: 'fawn', fur: 1 }, from: 'found in the supermarket car park' },
    bramble: { name: 'Bramble', sex: 'girl', trait: 'bossy', trust: 1, pair: 'wilf', coat: { ear: 'lop', body: 'black', head: 'black', ears: 'black', chest: 'charcoal', feet: 'white', blaze: .8, fur: 1 }, from: 'given up by Sam, who could not cope' },
    wilf: { name: 'Wilf', sex: 'boy', trait: 'cuddly', trust: 1, neut: 1, pair: 'bramble', coat: { ear: 'lop', body: 'white', head: 'fawn', ears: 'brown', chest: 'white', feet: 'white', blaze: 1.3, fur: 1.2, patch: 'fawn' }, from: 'given up by Sam, who could not cope' },
    clover: { name: 'Clover', sex: 'girl', trait: 'shy', trust: 0, coat: { ear: 'up', body: 'white', head: 'white', ears: 'silver', chest: 'white', feet: 'white', blaze: 0, fur: 1, patch: 'silver' }, from: 'found in a field, carrying hay in her mouth' },
    biscuit: { name: 'Biscuit', sex: 'boy', trait: 'clumsy', trust: 2, coat: { ear: 'half', body: 'orange', head: 'orange', ears: 'brown', chest: 'cream', feet: 'cream', fur: 1.4, blaze: 1 }, from: 'found asleep in a wheelbarrow' } };

  /* ---------- people ---------- */
  const SK = { a: ['#8f5645', '#c98766', '#efb68d', '#ffd8b4', '#ffe9d2'], b: ['#5a3226', '#8a5238', '#b87650', '#d79a70', '#efc09a'], c: ['#2f1a18', '#4f2d25', '#734535', '#965f49', '#b98066'], d: ['#7a4a35', '#b0765a', '#dba27c', '#f3c7a2', '#ffe0c4'] };
  const HR = { brown: ['#2e1a1c', '#54302a', '#7d4a34', '#a86c46', '#cf9660'], ginger: ['#6b2d2a', '#9d432b', '#cf6a2e', '#e99a3f', '#f8cc63'], grey: ['#5c5a66', '#85838c', '#b1aeb2', '#d5d2d0', '#f4f1ea'], black: ['#17131d', '#2a2430', '#453c49', '#655a66', '#8c808a'], blonde: ['#8a5a2a', '#b98336', '#e0ad4e', '#f3cf7c', '#fff0b8'], pink: ['#7a2b52', '#a94573', '#d96a98', '#f39abb', '#ffcadd'], blue: ['#21365f', '#33568a', '#4d7fb8', '#7eabd8', '#b7d6ee'] };
  const TP = { navy: ['#141a33', '#1f2a4d', '#2f3e6b', '#4a5c8d', '#6f82ad'], green: ['#1d3d33', '#2c5f48', '#43855a', '#6cb36a', '#a5d684'], purple: ['#3d2a4f', '#5c4272', '#80609a', '#a688bd', '#cdb4dc'], red: ['#6b1d1b', '#97302a', '#c4453a', '#e0705c', '#ffa48c'], yellow: ['#8a5a12', '#bd8420', '#ebb52f', '#ffd84f', '#fff0a0'], cream: ['#8a7a5c', '#b3a27c', '#dccca2', '#f0e4c2', '#fffaf0'], blue: ['#1e4a6d', '#2f6a94', '#4a90bd', '#79b9dc', '#a7d8ee'], suit: ['#5a3a6b', '#8a4f94', '#c06cb8', '#e59ad6', '#ffd0f2'] };
  D.SKIN = SK; D.HAIR = HR; D.TOP = TP;
  D.PEOPLE = {
    friend: { n: 'Your friend', skin: 'd', hair: 'blonde', top: 'yellow', style: 'long', v: 1.15 },
    brenda: { n: 'Brenda', skin: 'a', hair: 'grey', top: 'purple', style: 'bun', glasses: 1, v: 1.05 },
    keith: { n: 'Keith', skin: 'b', hair: 'grey', top: 'green', hat: 'flat', beard: 1, v: .7 },
    sam: { n: 'Sam', skin: 'c', hair: 'black', top: 'cream', style: 'curly', v: .95 },
    maureen: { n: 'Maureen', skin: 'a', hair: 'ginger', top: 'red', style: 'curly', apron: 1, v: 1.1 },
    farmer: { n: 'Mr Oddy, hay farmer', skin: 'a', hair: 'ginger', top: 'green', hat: 'flat', beard: 1, v: .62 },
    vet: { n: 'The vet', skin: 'b', hair: 'black', top: 'blue', style: 'long', v: 1.2 },
    celeb: { n: 'Rex Dazzle', skin: 'd', hair: 'blonde', top: 'suit', v: .85 },
    pemberton: { n: 'Mr Pemberton', skin: 'a', hair: 'grey', top: 'cream', style: 'bald', glasses: 1, v: .75 },
    walker: { n: 'The dog walker', skin: 'c', hair: 'brown', top: 'blue', hat: 'woolly', v: .9 },
    driver: { n: 'Delivery', skin: 'b', hair: 'brown', top: 'red', hat: 'post', v: .8 } };

  /* ---------- the opening. The owner approves these words before anyone else sees them ---------- */
  D.OPEN = {
    favour: [['friend', "It's only one rabbit. You said you had an empty shed."], ['friend', 'Just for a bit. She needs somewhere quiet.']],
    favourA: ['Bring her over', 'Just one, then'],
    box: 'Your friend has left a carrier by the gate. Fetch it.',
    heavy: 'It is heavier than you expected.',
    evening: 'Get her room ready. Water, hay, then open the door.',
    sit: 'Now sit down and wait. She will come to you.',
    eyes: 'She looks at the hay. She looks at you. She prefers the hay.',
    leaf: 'You hold out a dandelion leaf. She takes it, then looks for the rest.',
    sign: 'You painted a sign last night. Put it up by the shed.',
    chin: 'Ivy rubs her chin on the sign. So now it is hers.',
    sisters: 'She had sisters once. We planted flowers for them, where she can see.',
    ring: 'The phone is ringing in the shed. Somebody saw the sign.' };

  /* ---------- phone calls. Four questions, then one of four answers. No answer is a trap: each says what it does ---------- */
  D.CALLS = {
    first: { who: 'walker', title: 'The first call', open: ['Hello? I saw your sign.', 'There is a rabbit in the supermarket car park. She is by the trolleys.'],
      ask: [['Is she hurt?', 'No. She is eating a leaflet.'], ['Has she got a name?', 'I have been calling her Nutmeg.'], ['Could you bring her here?', 'I can. She got in the box by herself. For the box.'], ['Is anyone looking for her?', 'I asked in the shop. Nobody knew her.']],
      ans: { take: 'She can come today', list: 'We have a space free now', help: 'She has no home to stay in', refer: 'We have room, so no need' }, right: 'take', only: 1 },
    sam: { who: 'sam', title: 'Sam could not cope', open: ['Hi. I have two rabbits. I cannot look after them any more.', 'I am sorry. I should have rung before.'], kind: ["You did well to ring", 'Oh. I thought you would be cross. Thank you.'],
      ask: [['Do they live together?', 'Bramble and Wilf. They sleep in a heap.'], ['Have they been to a vet?', 'Wilf is neutered. Bramble is not. No jabs yet.', 'neut'], ['Are they eating?', 'Like it is a competition.'], ['What are they like?', 'She is the boss. He leans on her.'], ['Why now?', 'I lost my job, then the flat. I stopped sleeping.']],
      ans: { take: 'Keep them together, always', list: 'Sam can manage two more days', help: 'Sam has already lost the flat', refer: 'Other rescues are full too' }, right: 'take', or: 'list' } };

  /* everyday calls about giving up a rabbit. fix = the kindest answer when it is not "take them in" */
  D.REHOME = [
    { open: ['My rabbit bites the bars all night.', 'I think I have to give her up.'], ask: [['Where does she live?', 'In a hutch. It is quite big for a hutch.'], ['Does she have a rabbit friend?', 'No. Just us.'], ['Would you like to keep her?', 'I would love to. I just do not know how.'], ['Is she neutered?', 'Yes, last year.']], fix: 'help', why: 'She was bored, not bad. A 3m x 2m run and a friend will sort it.' },
    { open: ['I found a rabbit in my shed.', 'It is not my rabbit. It is my shed, though.'], ask: [['Is it hurt?', 'No. It has eaten a seed packet.'], ['Can you keep it safe today?', 'Yes. It has settled in, honestly.'], ['Did you ask the neighbours?', 'All of them. One offered me a tortoise.'], ['What does it look like?', 'Smug.']], fix: 'take', why: 'Nobody has claimed the rabbit, so it needs a place with you.' },
    { open: ['We are moving, and the new landlord says no pets.', 'She is lovely. This is awful.'], ask: [['When do you move?', 'Not for a month.'], ['Is she neutered?', 'Yes, and her jabs are up to date.'], ['Could you ask the landlord?', 'I had not thought of asking.'], ['What is she like?', 'She licks the television.']], fix: 'help', why: 'You helped write to the landlord. The landlord has met her now, and said yes.' },
    { open: ['Our two rabbits keep fighting.', 'We need to give one up.'], ask: [['Are they neutered?', 'Er. No. Should they be?'], ['Is anyone hurt?', 'No. There is a lot of fur about.'], ['Are they apart now?', 'Yes, since Tuesday.'], ['Were they ever friends?', 'For ages. It started this month.']], fix: 'help', why: 'Neutering stops most of this. They stay apart until the vet says it is safe.' },
    { open: ['I have got a rabbit here that was left in a box.', 'By the bins. In the rain.'], ask: [['Is it warm and dry now?', 'It is in my best towel.'], ['Is it eating?', 'It has eaten some hay. Not the towel, yet.'], ['Can you bring it over?', 'I can be there by two.'], ['Any injuries?', 'None that I can see.']], fix: 'take', why: 'No home, no owner. This is exactly what you are for.' },
    { open: ['My grandad has gone into a home.', 'His rabbit is still at his house.'], ask: [['Who is feeding the rabbit?', 'I am. Twice a day.'], ['Can you keep it going a while?', 'A week or so, yes.'], ['Is it neutered?', 'Grandad kept every vet card. So, yes.'], ['Would he like a photo?', 'He would love that.']], fix: 'list', why: 'The rabbit is safe for a week. You promised Grandad a photo.', alt: 'take' },
    { open: ['My daughter is at university now.', 'Her rabbit is not.'], ask: [['Who looks after him?', 'I do. We watch the news together.'], ['Is he well?', 'Very. He has opinions about the weather.'], ['Do you want to give him up?', 'No! I thought I had to.'], ['Does he have a rabbit friend?', 'He has me. Oh. You mean a rabbit.']], fix: 'help', why: 'Nobody had to give anybody up. He is getting a rabbit friend.' },
    { open: ['The man said these were two girls.', 'There are now seven.'], ask: [['Are the babies warm and fed?', 'Yes. Mum is doing all of it.'], ['Is the dad still in with her?', 'Yes. Is that bad?'], ['Can you cope for now?', 'I can. I have taken the week off.'], ['How old are they?', 'Four days. They look like thumbs.']], fix: 'help', why: 'Dad moves out today and sees the vet. Mum and babies stay where it is calm.' },
    { open: ['There is a rabbit in the park.', 'A white one. The dogs have noticed.'], ask: [['Is anyone with it?', 'Just me, and a very interested spaniel.'], ['Can you get it into a box?', 'It walked into my bag.'], ['Has it been there long?', 'Since Monday, they say.'], ['Is it hurt?', 'A bit thin. No cuts.']], fix: 'take', why: 'A pet rabbit cannot manage in a park. It needs you today.' },
    { open: ['We are having a baby next month.', 'Everybody says the rabbit has to go.'], ask: [['Do you want her to go?', 'No. I cried in the bread aisle.'], ['Where does she live?', 'The spare room, with her friend.'], ['Who could help with her?', 'My sister. She keeps offering.'], ['Are her jabs up to date?', 'Yes, all of them.']], fix: 'help', why: 'Lots of families manage both. The sister is doing the evenings.' },
    { open: ['My flatmate moved out and left a rabbit.', 'We are both quite surprised.'], ask: [['Is he safe with you?', 'Yes. He has my room. I have the sofa.'], ['Can you keep him a few days?', 'A week, easily. He snores.'], ['Did you ring the flatmate?', 'New number. No answer.'], ['Is he eating?', 'Hay, greens, and one of my slippers.']], fix: 'list', why: 'He is safe for a week. He comes to you when there is room.', alt: 'take' },
    { open: ['Our rabbit sprayed my new sofa.', 'Twice. He looked at me while he did it.'], ask: [['Is he neutered?', 'No. Would that help?'], ['How old is he?', 'Nearly a year.'], ['Do you like him?', 'More than the sofa.'], ['Does he have a rabbit friend?', 'Not yet. We wanted to ask about that.']], fix: 'help', why: 'Neutering stops most spraying. The sofa is past help.' },
    { open: ['I clean houses. This one is empty.', 'There is a rabbit in the kitchen.'], ask: [['How long has it been alone?', 'The tenants left on Saturday.'], ['Is there water?', 'There is now. It drank the whole bowl.'], ['Are they coming back?', 'The landlord laughed when I asked.'], ['Is it moving about?', 'It has rearranged the bin.']], fix: 'take', why: 'Left behind, with nobody coming back. Bring it in today.' },
    { open: ['My rabbit will not use his litter tray.', 'I am thinking of giving up.'], ask: [['Where is the tray?', 'By the door. He goes in the corner.'], ['What is in it?', 'Nothing. Should there be something?'], ['Is he neutered?', 'Yes, in the spring.'], ['Is that the only problem?', 'Yes. He is the best thing in this house.']], fix: 'help', why: 'Paper litter, hay on top, and move the tray to his corner.' },
    { open: ['We were given a rabbit for Christmas.', 'Nobody asked us first.'], ask: [['Who looks after her?', 'Me, when I remember.'], ['Would you like to keep her?', 'No. Honestly, no. She deserves better.'], ['Where is she now?', 'In a hutch, in the garage. In the dark.'], ['Is she eating?', 'When there is food.']], fix: 'take', why: 'They were honest about it, and she needs out of there today.' },
    { open: ['My rabbit bit me.', 'I picked him up, and he bit me. Again.'], ask: [['Does he like being picked up?', 'He bites me every time. So, no.'], ['Is he all right otherwise?', 'He eats everything. He follows me about.'], ['Does he come to you on the floor?', 'He sits on my feet.'], ['Do you want to keep him?', 'If he stops biting, yes.']], fix: 'help', why: 'Most rabbits hate being lifted. Sit on the floor instead. No more bites.' } ];
  /* photos and what to say about them: the first is right */
  D.POSTS = {
    flop: ['{n} did a flop. It means {s} feels safe.', '{n} has fainted. Send help.', 'Lazy {n} will not get up.'],
    binky: ['{n} did a binky. That is pure joy.', '{n} is trying to escape.', '{n} has fleas, we think.'],
    ivy: ['Ivy, resting. She would like you to go away.', 'Ivy is sad and needs a cuddle.', 'Pick Ivy up! She loves it!'] };
  D.USERS = ['hay_for_days', 'bunmum_leeds', 'grumpylop', 'twoearsgood', 'carrot_facts', 'sir_hops', 'peakdistrictpete', 'nibbles_and_co'];
  /* people who gave something: [who, what, the right thank-you] */
  D.GIFTS = [['Mr Lund', 'a blanket', 'Thank you for the blanket. Somebody is already asleep on it.'], ['The Patels', 'a bag of parsley', 'Thank you for the parsley. It lasted eleven seconds.'], ['Class 4B', 'forty drawings', 'Thank you for the drawings. Number 12 looks just like Ivy.'], ['Mrs Chen', '£5 in a jam jar', 'Thank you for the £5. We are using the jar as well.'], ['The quiz team', '£32 in coins', 'Thank you for the coins. We counted them twice. It was lovely.'], ['Keith', 'a very large courgette', 'Thank you for the courgette. It has its own chair.'], ['The post office', 'six cardboard boxes', 'Thank you for the boxes. They have all been moved into.'], ['Number 12', 'a knitted rabbit', 'Thank you for the knitted rabbit. Ivy does not trust it.'], ['The Scouts', 'a morning of digging', 'Thank you for the digging. The rabbits were impressed.'], ['The bakery', '£20 and a bun', 'Thank you for the £20. The bun was for people, so we ate it.'], ['Fern', 'old towels', 'Thank you for the towels. They are the good kind.'], ['Mr Bell', 'a bale of hay', 'Thank you for the hay. Ivy has inspected it. It is hay.']];

  /* "Is this normal?" n = normal, v = call a vet now */
  D.NORMAL = [
    ['He fell over sideways! He is just lying there!', 'n', 'That is a flop. It means he feels safe.'], ['She runs round and round like a mad thing.', 'n', 'Zoomies. It is just excitement and play.'],
    ['He jumped and twisted in the air. Is he ill?', 'n', 'That is a binky. It is pure happiness.'], ['She ate her own poo. I am telling nobody.', 'n', 'Rabbits need to do that. It is how they get their nutrients.'],
    ['He rubs his chin on everything I own.', 'n', 'He is saying "this is mine". That now includes you.'], ['She will not eat. She has not touched her hay.', 'v', 'Not eating always means a vet, straight away.'],
    ['There are hardly any droppings today.', 'v', 'Few or no droppings means a vet, straight away.'], ['His head has gone over to one side.', 'v', 'A head tilt needs a vet, straight away.'],
    ['She is hunched up and grinding her teeth, loudly.', 'v', 'That can mean pain. She needs a vet.'], ['I have found tiny eggs in his fur.', 'v', 'Fly eggs are an emergency. Go to a vet now.'],
    ['Her teeth chatter quietly when I stroke her.', 'n', 'Quiet chattering is a purr. Carry on stroking.'], ['He nudged my foot, then looked at me.', 'n', 'That means "notice me", or "move over".'] ];
  /* "Can my rabbit eat...?" y = yes, s = a small treat now and then, n = never */
  D.EAT = [
    ['basil', 'y', 'Basil is a safe herb, fine with the daily greens.'], ['a whole carrot, every day', 's', 'Carrots are sugary. A small piece now and then.'], ['avocado', 'n', 'Avocado is not safe for rabbits.'],
    ['chocolate', 'n', 'No sweets, biscuits or chocolate. Ever.'], ['rhubarb', 'n', 'The leaves and stalks are both toxic.'], ['parsley', 'y', 'Parsley is a safe herb.'], ['a strawberry', 's', 'Fruit is an occasional small treat.'],
    ['bread', 'n', 'Bread can upset their digestion. Stick to hay.'], ['carrot tops', 'y', 'The leafy tops are a good everyday green.'], ['the ivy off the wall', 'n', 'Ivy the plant is poisonous. Ivy the rabbit is only rude.'],
    ['iceberg lettuce', 'n', 'It has little goodness and can upset their tummy.'], ['grass from the mower', 'n', 'Cut grass heats up and upsets them. Let them graze.'], ['mint', 'y', 'Mint is a safe herb.'], ['dandelion', 's', 'Dandelion is safe in small amounts, now and then.'] ];

  /* ---------- families. bad = the one row that is not right yet, and how it gets fixed ---------- */
  D.ROWS = [['friend', 'Rabbit friend at home?'], ['neut', 'Friend neutered?'], ['jabs', 'Yearly boosters?'], ['fox', 'Safe from foxes?'], ['space', 'Living space?']];
  D.GOOD = { neut: ['Yes', 'Yes, last spring', 'Yes, we have the card'], jabs: ['Yes, agreed', 'Yes, booked already', 'Yes, every year'], fox: ['Yes, roof and lock', 'Yes, mesh roof, two locks', 'Indoors, so yes'], space: ['3m x 2m', '4m x 2m', '3m x 3m', 'A whole spare room'] };
  D.BAD = {
    space: [{ a: '2m x 1m', rule: 'Too small. Two rabbits need at least 3m x 2m.', ask: 'Ask for more space', fixed: '3m x 2m, just finished', back: 'They built it themselves. It is very slightly wonky.', days: 2 }, { a: 'A large hutch', rule: 'A hutch alone is never enough. They need 3m x 2m.', ask: 'Ask for a run', fixed: 'Hutch, plus a 3m x 2m run', back: 'The hutch is a bedroom now. The run is the house.', days: 2 }],
    fox: [{ a: 'Roof, but no lock', rule: 'A fox can nudge a door open. It needs a strong lock.', ask: 'Ask for a lock', fixed: 'Yes, roof and lock', back: 'They bought two locks, in case one gets lonely.', days: 1 }, { a: 'Chicken wire', rule: 'Chicken wire is too thin. It needs strong welded mesh.', ask: 'Ask for strong mesh', fixed: 'Yes, strong welded mesh', back: 'New mesh, all the way round and under the floor.', days: 2 }],
    neut: [{ a: 'Not yet', rule: 'Both rabbits must be neutered before they live together.', ask: 'Ask them to book', fixed: 'Yes, and the vet says it is safe now', back: 'All done, and the vet has said they can meet.', days: 3 }],
    jabs: [{ a: 'Only if they go out', rule: 'Indoor rabbits need boosters too, every year.', ask: 'Explain boosters', fixed: 'Yes, every year', back: 'They have put it on the calendar, in red.', days: 1 }],
    friend: [{ a: 'A guinea pig', rule: 'Guinea pigs are lovely, but rabbits need a rabbit friend.', ask: 'Suggest a rabbit', fixed: 'Yes, from another rescue', back: 'They have adopted a neutered boy. The guinea pig has a guinea pig.', days: 3 }] };
  D.FRIENDS = ['Conker', 'Toffee', 'Sprocket', 'Dumpling', 'Radish', 'Mr Fluff', 'Pebble', 'Duchess', 'Acorn', 'Captain', 'Muffin', 'Bluebell'];
  D.FAMILIES = [['The Okafors', 'c', 'black', 'yellow', 'We have been reading all about rabbits. All of it.'], ['Mr Lund', 'a', 'blonde', 'blue', 'I have cleared the whole garage.'], ['The Patels', 'b', 'black', 'red', 'The children made a chart. It has stickers.'], ['Jo and Alex', 'd', 'pink', 'green', 'Our rabbit watches the door. We think she is lonely.'], ['The Whitakers', 'a', 'ginger', 'purple', 'We have waited until the run was ready.'], ['Mrs Chen', 'b', 'grey', 'cream', 'I am retired. I have all day, and a good chair.'], ['The Adeyemis', 'c', 'black', 'blue', 'We would like somebody who needs us.'], ['Mr Bell', 'a', 'grey', 'red', 'My rabbit misses her friend. So do I.'], ['The Novaks', 'd', 'brown', 'green', 'We asked our vet, and she sent us to you.'], ['Fern', 'a', 'blue', 'yellow', 'I work from home. Mostly for a rabbit.']];
  D.HARTLEY = ['The Hartleys', 'a', 'brown', 'red', 'We would like to meet Biscuit, please. We practised that.'];

  /* ---------- fundraising ---------- */
  D.EVENTS = {
    boot: { n: 'Car boot sale', d: 'Sell donated bits and bobs', base: 33, per: .23, spend: 3.6, cost: 18, costs: 'pitch and petrol', stall: 1 },
    cake: { n: 'Cake sale', d: 'Brenda bakes. People only, not rabbits', base: 27, per: .22, spend: 3.2, cost: 9, costs: 'ingredients', need: 'brenda', lock: 'You need a baker' } };
  D.WHY = { fitout: 'The shed fit-out', run: 'A new run', comfort: 'Dig boxes and tunnels', greensbed: 'The greens bed', haystore: 'A dry hay store', insulation: 'Roof insulation' };
  /* customers at the car boot. price is on the label, offer is what they say. Every answer earns the normal amount or a bit more */
  D.HAGGLE = [['a lamp shaped like a goose', 6, 3, 'Does it light up?'], ['a jigsaw with a piece missing', 3, 1, 'Which piece?'], ['a kettle, slightly haunted', 5, 3, 'It just whistled. It is not plugged in.'], ['a box of odd saucers', 4, 2, 'I only need one. Which is the odd one?'], ['a signed photo of nobody', 4, 2, 'Who is it?'], ['a very heavy horse', 8, 5, 'What do I do with it?'], ['a clock that runs backwards', 5, 3, 'I would be early for everything.'], ['somebody\'s bowling trophy', 4, 2, 'I have never won anything.'], ['a bread bin with a dent', 3, 2, 'I like the dent.'], ['a left-handed teapot', 5, 3, 'I am right-handed. I could learn.'], ['a painting of some soup', 7, 4, 'Is it leek?'], ['forty coat hangers', 4, 2, 'I own one coat.']];
  D.CAKES = [['lemon drizzle', 'Sharp, please. Like me.'], ['carrot cake', 'Is it for rabbits? No? Then I will have two.'], ['chocolate brownie', 'The corner bit. It has to be the corner.'], ['Victoria sponge', 'A proper slice. Not a polite one.'], ['flapjack', 'Something that will survive a coat pocket.'], ['cherry scone', 'Jam first. I will not discuss it.']];
  D.CAKECLUE = ['Something with fruit on top.', 'Anything chocolate.', 'A slice of the tall one.', 'Oaty, if you have it.'];

  /* ---------- small signs that something is wrong. Rabbits hide illness, so noticing is the skill ---------- */
  D.SIGNS = {
    nails: { see: 'clicks when they walk', row: 'Feet and nails', find: 'nails too long', fix: [['Trim the tips', 0, 1], ['Cut them right back', 0, 0]], say: 'Only the tips. There is a blood vessel inside each nail.', bad: 'That would hurt. Only ever trim the very tips.', price: 0 },
    foot: { see: 'keeps lifting one foot', row: 'Feet and nails', find: 'red, tender', fix: [['Book the vet', 70, 1], ['Add soft floor only', 0, 0]], say: 'The vet has treated it. Soft flooring helps it heal.', bad: 'Soft floor helps, but sore feet need a vet first.', price: 70 },
    ears: { see: 'keeps shaking their head', row: 'Ears', find: 'crusty, itchy', fix: [['Book the vet', 55, 1], ['Clean them yourself', 0, 0]], say: 'Ear mites. The vet has the right treatment.', bad: 'Different ear problems need different treatment. Ask the vet.', price: 55 },
    mat: { see: 'has a lumpy patch of coat', row: 'Coat', find: 'a tight knot', fix: [['Call the groomer', 35, 1], ['Use scissors', 0, 0]], say: 'The groomer clipped it out safely.', bad: 'Never scissors. Rabbit skin is thin and tears easily.', price: 35 },
    gut: { see: 'is hunched, and has left the hay', row: 'Eating', find: 'has not touched hay', fix: [['Go to the vet now', 95, 1], ['Wait and see', 0, 0]], say: 'You caught it early. Back home, and eating.', bad: 'Never wait. A rabbit who stops eating needs a vet now.', price: 95, now: 1 },
    flies: { see: 'has a mucky bottom', row: 'Bottom', find: 'tiny fly eggs', fix: [['Go to the vet now', 110, 1], ['Wash it later', 0, 0]], say: 'You found it in time. Check every day while it is warm.', bad: 'Fly eggs are an emergency. Go now.', price: 110, now: 1, summer: 1 } };
  D.NINE = ['Eating', 'Droppings', 'Eyes and nose', 'Ears', 'Coat', 'Bottom', 'Feet and nails', 'Weight', 'Behaviour'];
  D.NINEOK = ['like a champion', 'plenty, all round', 'bright and clear', 'clean', 'clean and dry', 'clean', 'neat and tidy', 'just right', 'exactly themselves'];

  /* ---------- story beats for this version. when() decides if it makes sense today, why = the reason shown to the player ---------- */
  D.BEATS = [
    { id: 'brenda', from: 3, who: 'brenda', title: 'Brenda offers to help', why: 'She saw you carrying hay on your own', say: ['You carry hay like someone who has read about it.', 'I am Brenda. I live at number nine. Shall I help?'], opts: [['Yes please', 'Brenda helps when you run out of day']], end: 'Brenda will bake for cake sales too.' },
    { id: 'appeal', from: 5, need: ['brenda'], who: 'brenda', title: 'The shed appeal', why: 'The shed is bare inside, and rabbits keep needing you', say: ['That shed needs a floor, shelves and lights.', 'And a quiet pen for newcomers. Ask people. They like being asked once.'], opts: [['Open the planner', 'Raise money on the computer', 'fund'], ['Later', 'It will be on the computer']], end: 'Fundraising is open on the computer.' },
    { id: 'keith', from: 8, need: ['brenda'], who: 'keith', title: 'Keith asks for your muck', why: 'He can smell it from the allotment, and approves', say: ['That is quality muck, that is.', 'My courgettes would weep. Can I have it?'], opts: [['Take it all', 'Keith will bring you something back']], end: 'Keith left with a barrow, very happy.' },
    { id: 'celeb', from: 9, own: 'fitout', who: 'celeb', title: 'A celebrity opens the shed', why: 'Your fit-out is finished, and Brenda wrote to him', say: ['I am Rex Dazzle. Off the telly. Mornings, mostly.', 'I declare this... is this a cupboard?'], opts: [['Hand him the scissors', '6 new supporters', 'celebA'], ['Hand him a rabbit fact', '6 new supporters, 1 goodwill', 'celebB']], end: '' },
    { id: 'clover', from: 10, who: 'vet', free: 1, title: 'A surprise litter', why: 'Clover was already expecting when she was found', say: ['This is Clover. She was found in a field.', 'She is building a nest. You will have babies by the weekend.'], opts: [['Make her a quiet pen', 'Uses one pen for about 8 days', 'cloverA'], ['Ask a foster home', 'Mum and babies stay together there', 'cloverB']], end: '' },
    { id: 'farmer', from: 12, orders: 2, who: 'farmer', title: 'Meet the hay farmer', why: 'You buy enough hay now to be worth a visit', say: ['So you are the one feeding that big grey.', 'I had a rabbit once. It ran the farm.'], opts: [['Shake hands', 'Repeat your last order in one press']], end: 'You can repeat your last order now.' },
    { id: 'seeds', after: ['keith', 5], who: 'keith', title: 'Keith brings seedlings', why: 'You gave him the muck, and his courgettes are enormous', say: ['Basil, parsley, mint. All safe for rabbits.', 'Fair is fair. You want a bed to put them in.'], opts: [['Thank him', 'Opens the greens bed']], end: 'The greens bed is in the upgrades catalogue.' },
    { id: 'biscuit', from: 13, free: 1, homes: 1, who: 'walker', title: 'Asleep in a wheelbarrow', why: 'The dog walker who found Nutmeg looks out for rabbits now', say: ['Me again. I have found another one.', 'He was asleep in a wheelbarrow. I have brought the barrow too.'], opts: [['Bring him in', 'Biscuit takes one pen', 'biscuit']], end: '' },
    { id: 'maureen', after: ['home1', 3], from: 15, who: 'maureen', title: 'Maureen brings hay', why: 'She knows the first family you helped', say: ['My brother has a field. The field has hay.', 'I will drop some off on Saturdays. No arguing.'], opts: [['Thank her', 'One free bale every Saturday']], end: 'Maureen has left a bale, and some advice.' },
    { id: 'heatwarn', from: 19, to: 26, season: 1, who: 'brenda', title: 'Hot weather is coming', why: 'It is summer, and the forecast says so', say: ['It will be very hot in three days.', 'Rabbits cope with cold better than heat.'], opts: [['Get ready', 'See what the rabbits need', 'heat']], end: '' },
    { id: 'conserv', after: ['heatwarn', 2], who: 'brenda', title: 'Brenda offers her conservatory', why: 'She wants to help in the heat', say: ['They can all come and sit in my conservatory!', 'It has a lovely lot of glass.'], opts: [['Say no, kindly', 'A conservatory is far too hot for rabbits']], end: '"Fair enough," says Brenda. "It is a bit like an oven."' },
    { id: 'letter1', after: ['home1', 9], who: 'letter', title: 'The first letter', why: 'Your first rabbit has settled in', say: [], opts: [['Pin it up', '3 new supporters', 'letter1']], end: '' } ];

  /* ---------- things Ivy has borrowed. Safe things only ---------- */
  D.STASH = [['One gardening glove', 'The left one. You have been wearing two rights.'], ['A teaspoon', 'Made in Sheffield. She has good taste.'], ["Keith's prize label", 'It says "First". It is hers now.'], ["Brenda's pencil", 'Chewed at the serious end.'], ['A single sock', 'You have never owned this sock.'], ['Page 9 of the money book', 'The page about hay. Suspicious.'], ["The vet's biro", 'So that is where it went.'], ['A tennis ball', 'She does not play tennis. As far as we know.'], ['A wooden peg', 'There were six. Now there are five.'], ['A photo of herself', 'She has kept it very neat.'], ['The spare shed key', 'So that is how she gets in.'], ['A thank-you card', 'It was addressed to you. She has signed it.']];
  /* night camera */
  D.NIGHT = [['hedgehog', '2:14', 'A hedgehog. It read the sign and moved on.'], ['fox', '3:02', 'A fox tried the lock. The lock won.'], ['cat', '1:40', "Mr Pemberton's cat, on patrol. He says he does not have a cat."], ['owl', '4:11', 'An owl. Just looking.'], ['keith', '5:30', 'Keith, in his dressing gown, admiring the muck.'], ['badger', '2:47', 'A badger. It walked past like it owed money.'], ['ivy', '3:33', 'Ivy, at the window. Looking at the camera.'], ['nothing', '0:00', 'Nothing at all. Then one leaf.']];

  /* ---------- Ivy's daily review ---------- */
  D.REVIEW = {
    early: ['Breakfast was on time. I have no notes.', 'Prompt. I was already awake, and so were you.'], late: ['Breakfast was late. I aged.', 'I waited. I will remember that I waited.'], none: ['Nobody sat with me. Not that I mind. I mind.', 'I was available all day. Nobody asked.'],
    sat: ['Someone sat near me. I allowed it.', 'You sat down. It was nearly pleasant.'], stroke: ['There was some stroking. We will not discuss it.', 'I fell over sideways. It was tactical.'], rush: ['You walked straight at me. Rude.', 'There was running. Towards me. No.'],
    home: ['One left today. I watched from the step. Good.', 'A rabbit went home. More hay for the rest of us.'], newbie: ['There is somebody new. They have not been told the rules.', 'A newcomer. They looked at my hay.'], quiet: ['A quiet day. I arranged that.', 'Nothing happened. Perfect.'], sale: ['You were out all morning. I ran things.', 'You left me with Brenda. She hums.'], supper: ['Supper was short. It is always short.', 'One handful. I counted.'] };
  D.IDLE = ['Ivy has inspected the hay. It is hay.', 'Ivy is supervising.', 'Ivy has concerns. She will not say what they are.', 'Ivy heard the greens bag. There was no greens bag.', 'Ivy is not following you. You are both going the same way.', 'Ivy is sitting on the exact spot you need.'];
  /* donated things to sell online: name, note, what similar ones fetch, three prices, which is right.
     The note always gives the answer: something wrong means less, better than usual means more */
  D.SELL = [
    ['A teapot', 'The lid is missing.', 'With a lid, they sell for £9.', [2, 6, 12], 1], ['A jigsaw, 1,000 pieces', 'Brenda has counted them. All there.', 'When nobody has counted, they sell for £4.', [2, 4, 7], 2],
    ['A garden gnome', 'He is facing away from you.', 'Gnomes like him sell for £7.', [2, 7, 15], 1], ['A bread maker', 'Boxed. Never used. It was a present.', 'Used ones sell for £9.', [4, 9, 14], 2],
    ['A desk lamp', 'It works if you hold the switch.', 'Lamps that behave sell for £10.', [5, 10, 14], 0], ['A box of paperbacks', 'Eleven books. One has no last page.', 'A dozen good ones sell for £8.', [2, 6, 11], 1],
    ['A wool blanket', 'Made by hand. Very warm.', 'Shop ones sell for £8.', [3, 8, 13], 2], ['A cuckoo clock', 'The cuckoo is always late.', 'Cuckoos who are on time sell for £14.', [2, 9, 18], 1],
    ['Four mugs', 'All the same, for once.', 'A set of four sells for £6.', [1, 6, 14], 1], ['A kitchen radio', 'It gets one station. It is a good one.', 'Ones that get them all sell for £11.', [6, 11, 16], 0],
    ['A picnic basket', 'Never opened. It always rained.', 'Used ones sell for £8.', [3, 8, 12], 2], ['A bird table', 'Some of the paint is bird.', 'Clean ones sell for £11.', [2, 8, 16], 1],
    ['A pair of wellies', 'Both are left feet.', 'Proper pairs sell for £8.', [2, 8, 12], 0], ['A painting of a horse', 'It might be a dog.', 'Pictures like it sell for £10.', [3, 10, 25], 1],
    ['An old typewriter', 'It has every key. Even the odd ones.', 'With a few keys gone, they sell for £8.', [3, 8, 15], 2], ['A toaster', 'Two slots. Both work.', 'Toasters like it sell for £6.', [1, 6, 15], 1] ];
  D.MAKE = ['Three plant pots, painted. One has a bunny on it.', 'A string of bunting. Ivy sat on most of it.', 'Six pots of mint. The whole shed smells lovely.', 'Forty price labels, all in your best writing.'];
  /* the steps of winning Ivy over */
  D.IVY = [null, ['She took the leaf', 'She takes food, then leaves.'], ['She follows you', 'At a distance. If you turn round, she is looking at a wall.'], ['She lets you stroke her', 'Nobody else was looking.'], ['She flops beside you', 'She has decided about you.'], ['She falls asleep on your feet', 'You cannot get up now.']];
  D.IVYXP = [0, 1, 3, 8, 17, 34];

  /* ---------- trophies: 24, three shelves. later = belongs to a later chapter ---------- */
  D.TROPHIES = [
    ['home1', 'First Goodbye', 'Find a first good home', 'ears'], ['eyes', 'Good Eyes', 'Spot a problem the day it starts', 'cup'], ['pair', 'Best Friends', 'Bond a first pair', 'rose', 2], ['pemb', 'Good Neighbour', 'Win over Mr Pemberton', 'cup', 2], ['full', 'Full Hearts', 'Find 25 homes', 'ears'], ['fourteen', 'All Fourteen', 'Rehome the big group', 'cup', 3], ['dave', 'Changed My Mind', 'Hutch Dave builds a run', 'rose', 3], ['village', 'Built Together', 'Finish the village projects', 'cup', 3],
    ['tin', 'Full Tin', 'Raise £100', 'cup'], ['night', 'Big Night', 'Hold a music night', 'rose', 2], ['green', 'Green Fingers', 'Pick your first crop', 'ears'], ['promise', 'Promise Kept', 'Show people what their money bought', 'cup'], ['thanks', 'Thank You', 'Write 10 thank-you notes', 'rose'], ['forty', 'Forty Friends', 'Reach 40 monthly sponsors', 'cup', 2], ['grown', 'Home Grown', 'A season without buying greens', 'ears'], ['rainy', 'Rainy Day', 'Save £1,000', 'cup'],
    ['leaf', 'She Took the Leaf', 'Ivy eats from your hand', 'ears'], ['quiet5', 'Quiet Company', 'Take 5 quiet days', 'rose'], ['paper', 'Paperweight', 'Finish a form with Ivy on it', 'cup'], ['softie', 'Secret Softie', 'Catch Ivy melting', 'ears'], ['asleep', 'Fast Asleep', 'Ivy sleeps on your feet', 'cup'], ['photo', 'Photographer', 'Take 12 photos', 'rose'], ['stash', 'All of Ivy', "Find everything in Ivy's stash", 'ears'], ['phone', 'The Quiet Phone', 'Finish the story', 'cup', 5] ];

  /* ---------- the five chapters ---------- */
  D.CHAPTERS = [null, { n: 'One Shed', why: 'Nobody knew who to ring' }, { n: 'Word Gets Round', why: 'People are not sure what rabbits need' }, { n: 'Full House', why: 'Surprise litters' }, { n: 'Well Known', why: 'Rabbits given as presents' }, { n: 'Sanctuary', why: 'Nowhere else to turn' }];
  D.STYLE = { wall: [['wood', 'Wood'], ['sage', 'Sage'], ['sky', 'Sky'], ['cream', 'Cream'], ['berry', 'Berry']], door: [['blue', 'Blue'], ['sun', 'Yellow'], ['red', 'Red'], ['plum', 'Plum']], roof: [['slate', 'Slate'], ['clay', 'Clay'], ['moss', 'Moss']], extra: [['', 'Plain'], ['bunting', 'Bunting'], ['lanterns', 'Lanterns']] };
  D.CROPS = [['basil', 'Basil'], ['parsley', 'Parsley'], ['mint', 'Mint'], ['coriander', 'Coriander'], ['dill', 'Dill'], ['greens', 'Spring greens']];
  /* care tips for the loading screen and the care guides page. All from the rescue's website */
  D.TIPS = [['Hay first', 'Hay and grass should be about 85% of what a rabbit eats. It should always be there.'], ['Greens', 'A handful in the morning and a handful in the evening.'], ['Pellets', 'About a tablespoon a day. Twice a day over 3.5kg.'], ['Water', 'Fresh and clean, changed every day. Many rabbits like a heavy bowl.'], ['Space', 'Two rabbits need at least 3m x 2m x 1m, all the time. A hutch alone is not enough.'], ['Friends', 'Rabbits need a rabbit friend. People and guinea pigs are not the same.'], ['Vet', 'Not eating, few droppings, fly eggs, a head tilt or trouble breathing: call a vet straight away.'], ['Jabs', 'Every rabbit needs boosters every year, even indoors.'], ['Neutering', 'It prevents litters and fighting. Boys can stay fertile for up to six weeks afterwards.'], ['Picking up', 'Most rabbits hate it. Sit on the floor and let them come to you.'], ['Heat', 'Shade, airflow and fresh water. Never a greenhouse, conservatory or car.'], ['Hiding', 'Every hide needs two exits, so nobody gets trapped.'], ['Coat', 'Never cut a mat out with scissors. Ask a vet or a rabbit groomer.'], ['Treats', 'Fruit and carrots are sugary. A small piece, now and then.']];
  root.LD = D; if (typeof module !== 'undefined') module.exports = D;
})(typeof globalThis !== 'undefined' ? globalThis : this);
