/* What the village says about you, and what people say when they have heard about you. It goes by how you usually answer.
   Change anything between the quote marks. "you" is what the player says and "them" is what they say back. [0, '...'] is the storyteller */
(D => {
  /* the small print under an answer */
  D.TONE = { kind: 'Kind', funny: 'A joke', blunt: 'Blunt', nosy: 'Nosy', no: 'Say no' };

  /* n = how it is put on your own page. hello = what a stranger says before getting to the point */
  D.KNOWN = {
    soft: {
      n: "you're soft-hearted",
      hello: [
        "They said you'd never say no, so I came here first.",
        "My sister says you're a soft touch. She meant it nicely."
      ]
    },
    straight: {
      n: 'people always know where they stand with you',
      hello: [
        "I've been told you don't mess about. Good. Nor do I.",
        "They said I'd get a straight answer here. I had a sit in the car first."
      ]
    },
    funny: {
      n: "you're a laugh",
      hello: ["You're the funny one, aren't you? They said.", "I've been told not to ask you about the goose."]
    },
    strict: {
      n: "you're strict, but you're right to be",
      hello: ["I've wiped my feet. They said I'd better.", "I've heard about your forms. I've brought my own pen."]
    }
  };

  const named = (k, say, opts) => ({
    id: 'named_' + k,
    forced: 1,
    hush: 1,
    who: 'brenda',
    title: 'What people are saying',
    why: "She's come from the café",
    say,
    opts
  });
  D.TWISTS.push(
    named(
      'soft',
      [
        'They were talking about you in the café. "Soft as butter," somebody said.',
        'I said there are worse things to be.'
      ],
      [
        { tone: 'kind', you: 'There are.', them: ["That's what I said. Word for word."] },
        { tone: 'funny', you: 'Salted or unsalted?', them: ["I'll ask."] },
        { tone: 'blunt', you: "I'm not soft.", them: ['No, love.', [0, 'She pats your arm.']] }
      ]
    ),
    named(
      'straight',
      [
        'They were talking about you in the café. "You always know where you stand with that one," somebody said.',
        'Nobody laughed, so I think it was a compliment.'
      ],
      [
        { tone: 'blunt', you: 'Good.', them: ["See, that's what they mean."] },
        { tone: 'funny', you: 'Where were they standing?', them: ['By the scones.'] },
        { tone: 'kind', you: "I hope I haven't upset anybody.", them: ['Only the ones who needed it.'] }
      ]
    ),
    named(
      'funny',
      ['They were telling one of yours in the café this morning.', 'They got the end wrong, but everybody laughed.'],
      [
        {
          tone: 'funny',
          you: 'Which one?',
          them: ['The one with the goose.', [0, "You've never told one with a goose."]]
        },
        { tone: 'kind', you: "That's nice. I think.", them: ["It's nice. Somebody bought a second scone."] },
        {
          tone: 'blunt',
          you: "It's not funny if you get the end wrong.",
          them: ["That's exactly how they did your voice."]
        }
      ]
    ),
    named(
      'strict',
      [
        'I had to stick up for you in the café. "Strict," somebody said.',
        'I said you have to be, with rabbits. They said, "With rabbits?"'
      ],
      [
        { tone: 'blunt', you: "It's the people, mostly.", them: ["That's what I should've said."] },
        { tone: 'funny', you: 'Did they wipe their feet?', them: ['They did, actually.'] },
        {
          tone: 'kind',
          you: "I hope I'm not too hard on them.",
          them: ['You said no to my nephew, and I still bring you cake.']
        }
      ]
    )
  );
})(globalThis.LD);
