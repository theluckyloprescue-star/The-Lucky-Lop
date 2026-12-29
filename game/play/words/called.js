/* What people call you, and what they say about what you've got on.
   Change anything between the quote marks. {y} is the name on the back of your photo.
     CALLED  how somebody starts, about one time in four. It goes in front of whatever they were going to say
     SPOT    what somebody says when they notice what you're wearing. w: the thing, or the thing and its colour. who: whoever says it.
             Each line's used once before any of them come round again. if: only then, and the names for that are in js/talk.js
   Mr Pemberton never shortens a word */
(D => {
  D.CALLED = {
    brenda: ['{y}, love.', 'Ooh, {y}.', 'There you are, {y}.', "{y}! Don't get up.", 'Now then, {y}.'],
    keith: ['Now then, {y}.', '{y}! Just the person.', 'Ey up, {y}.', 'All right, {y}?'],
    maureen: ['{y}, duck.', 'Ey up, {y}.', 'Hello, {y}, duck.'],
    pemberton: [{ if: 'morning', t: 'Good morning, {y}.' }, 'Ah. {y}.', '{y}. Good.', 'Hello, {y}.'],
    dave: ['{y}, mate.', "{y}! How's it going?", 'All right, {y}?'],
    sam: ['Oh, hi, {y}.', 'Hi, {y}.', 'Hey, {y}.'],
    femi: [{ if: 'morning', t: 'Morning, {y}!' }, '{y}! Good to see you.', 'Hey, {y}.'],
    tess: ['{y}, hi.', 'Hiya, {y}.', '{y}! Guess what?'],
    ash: ['Hello, {y}.', '{y}, hello.', { if: 'morning', t: 'Morning, {y}.' }],
    farmer: ['{y}.', 'Now then, {y}.', '{y}. All right?'],
    vet: ['{y}, hello.', 'Hi, {y}.', '{y}! You look better than I feel.'],
    denise: ['{y}! Come and look at this.', 'Hello, {y}, flower.', "Here's {y}."]
  };

  D.SPOT = [
    /* ---------- the person who gave it to you ---------- */
    { w: 'cardigan', who: 'brenda', t: "You've got it on! I'm not saying anything. I'm just going to stand here." },
    { w: 'cardigan', who: 'brenda', t: "That cardigan's had a better week than I have." },
    { w: 'cardigan', who: 'brenda', t: "Is the pencil still in there? Good. That's where it lives." },
    { w: 'tee', who: 'sam', t: "You're wearing it. That's really nice. I'm going to go and fill a water bowl." },
    {
      w: 'tee',
      who: 'sam',
      t: 'I told the team you wear it for work. They were very quiet, and then they were very loud.'
    },
    { w: 'tee', who: 'sam', t: "If anybody asks what came fourth, you can just say it's us." },
    { w: 'woolly:red', who: 'femi', t: "You've got the hat on! How are the ears?" },
    { w: 'woolly:red', who: 'femi', t: "Duke's seen you in that hat, and he thinks you're a sofa." },
    { w: 'woolly:red', who: 'femi', t: "That hat isn't used to being up this late. It's normally asleep by nine." },
    {
      w: 'flat:brown',
      who: 'keith',
      t: "That cap sits better on you than it ever did on me. Don't tell the other one."
    },
    { w: 'flat:brown', who: 'keith', t: "You've got it on the right way round. It took me years." },
    { w: 'flat:brown', who: 'keith', t: 'That cap won a rosette once. Well, I was under it.' },
    {
      w: 'maureen',
      who: 'maureen',
      t: "You've got my jumper on! Turn round, duck. Oh, it goes all the way round. I'd forgotten."
    },
    {
      w: 'maureen',
      who: 'maureen',
      t: "Four people have asked me where you got that. I said it's one of a kind. It is. I lost the pattern."
    },
    { w: 'maureen', who: 'maureen', t: "That long ear's growing on me." },
    { w: 'hivis', who: 'dave', t: "I saw you from the van, and the van hadn't even stopped. That's more like it." },
    { w: 'hivis', who: 'dave', t: 'All thirty of us had one on at the warehouse. From above, it looked like a fruit bowl.' },
    { w: 'hivis', who: 'dave', t: "That suits you. I don't say that to everybody, because it doesn't." },
    { w: 'headscarf:red', who: 'tess', t: "You're wearing it! That's been to more hospitals than I have." },
    { w: 'headscarf:red', who: 'tess', t: 'If anybody breaks an arm today, we know who to go to.' },
    { w: 'headscarf:red', who: 'tess', t: "You look like you're about to mend a plane." },
    { w: 'tie:navy', who: 'ash', t: "You're wearing a tie to muck out in. I've thought about it, and I'm all for it." },
    { w: 'tie:navy', who: 'ash', t: "That tie's never been anywhere with a view before." },
    { w: 'tie:navy', who: 'ash', t: 'If you tuck it in, it stays out of the water bowls. I did a test.' },
    {
      w: 'bowtie:red',
      who: 'pemberton',
      t: 'You are wearing it. I shall not make a fuss. I am simply going to stand here and be pleased.'
    },
    {
      w: 'bowtie:red',
      who: 'pemberton',
      t: 'It is very slightly crooked. No, leave it. I am told that it is charming.'
    },
    {
      w: 'bowtie:red',
      who: 'pemberton',
      t: 'There was a man at the council who had one like that. It did not suit him. It suits you.'
    },
    { w: 'fleece', who: 'vet', t: "Somebody rang to ask if we'd opened a branch here. It's the fleece." },
    { w: 'fleece', who: 'vet', t: "Nice fleece. I've got one just like it. I'm wearing it." },
    { w: 'fleece', who: 'vet', t: 'If anybody asks you about a gerbil, send them to me.' },
    { w: 'wax:brown', who: 'farmer', t: 'I nearly said hello to that coat.' },
    { w: 'wax:brown', who: 'farmer', t: 'The wife saw you from the road in that. She shouted at you to wipe your feet.' },
    { w: 'wax:brown', who: 'farmer', t: "It's got a few more winters in it, has that." },
    { w: 'scrubs', who: 'vet', t: "You've got my spare top on. If anybody asks, you don't do injections." },
    { w: 'scrubs', who: 'vet', t: "That's the one with the hole in the pocket. If you find a thermometer, it's mine." },
    { w: 'patch', who: 'brenda', t: 'Look at you in that coat. You look like a very good bed.' },
    { w: 'patch', who: 'brenda', t: "My patch is still on, then. Good. I used the strong cotton." },

    /* ---------- everybody else ---------- */
    { w: 'patch', who: 'keith', t: "I know that brown patch from somewhere. It used to hang in my front room." },
    { w: 'patch', who: 'dave', t: "The green one's mine. I couldn't sew it, so I glued it. Don't tell Brenda." },
    { w: 'patch', who: 'maureen', t: "That's my best tablecloth on your elbow. Mind the gravy, it's a feature." },
    { w: 'patch', who: 'sam', t: "I did one of those patches. It's the one that isn't quite square." },
    {
      w: 'patch',
      who: 'pemberton',
      t: 'I contributed a patch. It is a small piece of an excellent handkerchief. I do not miss it.'
    },
    { w: 'gold', who: 'keith', t: "Golden wellies. Do they work on normal muck, or do you have to send off for it?" },
    { w: 'gold', who: 'brenda', t: "Fifty families. Fifty! I'm not crying, love. It's the hay." },
    {
      w: 'gold',
      who: 'pemberton',
      t: 'I have looked it up. There is no rule against golden wellingtons. I was relieved.'
    },
    { w: 'gold', who: 'farmer', t: "Shiny. That won't last." },
    { w: 'gold', who: 'femi', t: 'I could see those from the lake. All the dogs could, too.' },
    { w: 'gold', who: 'ash', t: "That's two golden boots between fifty rabbits. It makes a very odd chart." },
    { w: 'slippers', who: 'keith', t: "You've got rabbits on your feet. Do they know they're at work?" },
    {
      w: 'slippers',
      who: 'pemberton',
      t: 'You have come out in your slippers. I shall say no more about it, except that I saw.'
    },
    { w: 'slippers', who: 'brenda', t: "Are those your slippers, love? Outside? Are they warm, though?" },
    { w: 'slippers', who: 'ash', t: "Your slippers have got ears. I've started a column for it." },
    {
      w: 'slippers',
      who: 'dave',
      t: "Slippers, in a yard. I've sold some rubbish in my time, but I never sold anybody that idea."
    },
    { w: 'slippers', who: 'femi', t: "Don't let the dogs see your feet. They'll want to fetch them." },
    { w: 'slippers', who: 'tess', t: "I've just said hello to your slippers. I need to go to bed." },
    { w: 'slippers', who: 'maureen', t: "You've come out in your slippers, duck. No, don't go back. They're lovely." },
    { w: 'slippers', who: 'vet', t: "Before you ask, I'm not examining your feet." },
    { w: 'slippers', who: 'sam', t: "I like your slippers. I'd never be brave enough." },
    { w: 'slippers', who: 'farmer', t: "Them's never wellies." },
    { w: 'loud', who: 'brenda', t: 'I heard that shirt before I saw you.' },
    { w: 'loud', who: 'keith', t: "There's a parrot got out. Oh, it's you." },
    { w: 'loud', who: 'pemberton', t: 'That is a shirt. I can say that with some confidence.' },
    { w: 'loud', who: 'vet', t: 'Is that shirt on prescription?' },
    { w: 'loud', who: 'maureen', t: "That shirt's turned my milk, duck. I love it." },
    { w: 'loud', who: 'dave', t: "Where did you get that shirt? I want one. Don't tell anybody I said that." },
    { w: 'loud', who: 'femi', t: "The dogs have all sat down. I didn't ask them to. It's your shirt." },
    { w: 'loud', who: 'ash', t: 'I counted the flowers on your shirt. Then I had to have a sit down.' },
    { w: 'loud', who: 'tess', t: 'That shirt is amazing. I can still see it when I blink.' },
    { w: 'loud', who: 'farmer', t: "That'll keep the crows off." },
    { w: 'loud', who: 'sam', t: "That's a very happy shirt. I'm just going to look over here for a bit." },
    { w: 'dungs', who: 'dave', t: 'You look like you can fix things. Can you do a van?' },
    { w: 'dungs', who: 'ash', t: "What do you keep in that front pocket? I'd keep a smaller pocket." },
    { w: 'dungs', who: 'brenda', t: "I had some dungarees once. I put them on in 1974, and I couldn't get out of them till 1975." },
    { w: 'hoodie', who: 'femi', t: "Your hood's got ears! Put it up. Oh, that's very good." },
    { w: 'hoodie', who: 'vet', t: "If you ever come in with that hood up, I'll weigh you." },
    { w: 'hoodie', who: 'sam', t: 'Do the ears help? With them, I mean. The rabbits.' },
    { w: 'hoodie', who: 'keith', t: "You've grown ears. It'll be the water." },
    { w: 'xmas', who: 'brenda', t: "I can't look at that jumper, love. It makes me want a mince pie." },
    {
      w: 'xmas',
      who: 'pemberton',
      t: 'Your jumper is very seasonal. I own one myself, although nobody has ever been allowed to see it.'
    },
    { w: 'xmas', who: 'keith', t: 'Is it Christmas? Have I missed it?' },
    { w: 'bowtie', who: 'keith', t: "You look like you're about to show me to a table." },
    { w: 'bowtie', who: 'maureen', t: "A bow tie! I'd give you a job tomorrow, duck." },
    { w: 'bowtie', who: 'tess', t: "Are you going to pull a rabbit out of a hat? You've got loads to pick from." },
    { w: 'tie', who: 'brenda', t: "A tie! Who's coming? Have I got time to go home and change?" },
    { w: 'tie', who: 'femi', t: "Is that for an interview? Don't leave us." },
    { w: 'shorts', who: 'farmer', t: 'Knees.' },
    { w: 'shorts', who: 'brenda', t: "You'll itch, love, with all this hay. Come and see me. I've got a cream." },
    { w: 'shorts', who: 'pemberton', t: 'I observe that we have reached the time of year for shorts. I was not consulted.' },
    { w: 'straw', who: 'keith', t: 'Nice hat. Is it for you, or is it for their tea?' },
    { w: 'straw', who: 'vet', t: "Careful, bending down in that hat. They'll think it's a delivery." },
    { w: 'bucket', who: 'maureen', t: "I like your hat, duck. I've got a pudding basin just like it." },
    { w: 'bucket', who: 'ash', t: "Is it a hat, or is it a bucket? I've got a column for each." },
    { w: 'headscarf', who: 'dave', t: 'You look like you could take an engine out.' },
    { w: 'scarf', who: 'femi', t: "How long is that scarf? You've stopped, and it's still arriving." },
    { w: 'scarf', who: 'keith', t: "I could grow beans up that scarf." },
    { w: 'mac', who: 'farmer', t: 'You rustle.' },
    { w: 'mac', who: 'tess', t: "I can hear you coming in that coat. So can they. They've all gone to the front." },
    { w: 'cords', who: 'keith', t: 'I can hear your trousers from my shed.' },
    { w: 'cords', who: 'dave', t: "Proper trousers, cords. You could sell a hutch in those. Not that you should." },
    { w: 'skirt', who: 'tess', t: "Has that skirt got pockets? It has! Show me!" },
    { w: 'skirt', who: 'brenda', t: "I like that skirt, love. Has it got pockets? Then hang on to it." },
    { w: 'hivis', who: 'pemberton', t: 'You are extremely visible. I mean that as a compliment.' },
    { w: 'hivis', who: 'keith', t: 'What have you done with the rest of the road?' },
    { w: 'scrubs', who: 'brenda', t: 'I nearly showed you my knee, in that top.' },
    { w: 'scrubs', who: 'maureen', t: "Ooh, doctor. It's my elbow, duck." },
    { w: 'cardigan', who: 'maureen', t: "That's one of Brenda's cardigans. Check the pocket. There'll be a pencil." },
    { w: 'flat:brown', who: 'maureen', t: "For a minute there, I thought you were my brother. I nearly told you off." },
    { w: 'tee', who: 'keith', t: "What came fourth? No, don't tell me. I like a mystery." },
    { w: 'boots', who: 'femi', t: "Good boots. I've had mine resoled four times. There's not much of them left that's boot." },
    { w: 'trainers:white', who: 'farmer', t: "White shoes. On a farm track. Good luck." }
  ];
})(globalThis.LD);
