// Lightweight rule-based grammar correction & teaching engine
// Designed to feel like a friendly English tutor without external APIs.

export type Correction = {
  original: string;
  corrected: string;
  fixes: { rule: string; from: string; to: string; explanation: string }[];
  tip?: string;
  encouragement: string;
};

const PAST_MARKERS = [
  "yesterday",
  "last night",
  "last week",
  "last month",
  "last year",
  "ago",
  "earlier",
  "this morning",
];

const IRREGULAR_PAST: Record<string, string> = {
  go: "went",
  goes: "went",
  come: "came",
  comes: "came",
  eat: "ate",
  eats: "ate",
  see: "saw",
  sees: "saw",
  buy: "bought",
  buys: "bought",
  do: "did",
  does: "did",
  have: "had",
  has: "had",
  take: "took",
  takes: "took",
  give: "gave",
  gives: "gave",
  write: "wrote",
  writes: "wrote",
  say: "said",
  says: "said",
  speak: "spoke",
  speaks: "spoke",
  drink: "drank",
  drinks: "drank",
  run: "ran",
  runs: "ran",
  meet: "met",
  meets: "met",
  read: "read",
  reads: "read",
  think: "thought",
  thinks: "thought",
  bring: "brought",
  brings: "brought",
  catch: "caught",
  catches: "caught",
  feel: "felt",
  feels: "felt",
  find: "found",
  finds: "found",
  get: "got",
  gets: "got",
  know: "knew",
  knows: "knew",
  leave: "left",
  leaves: "left",
  make: "made",
  makes: "made",
  pay: "paid",
  pays: "paid",
  send: "sent",
  sends: "sent",
  sit: "sat",
  sits: "sat",
  sleep: "slept",
  sleeps: "slept",
  stand: "stood",
  stands: "stood",
  teach: "taught",
  teaches: "taught",
  tell: "told",
  tells: "told",
  win: "won",
  wins: "won",
};

const PLACES_NEEDING_THE = [
  "market",
  "office",
  "park",
  "hospital",
  "station",
  "airport",
  "bank",
  "library",
  "shop",
  "store",
  "cinema",
  "theater",
];

const COMMON_TYPOS: Record<string, string> = {
  iam: "I am",
  "i am": "I am",
  doesnt: "doesn't",
  dont: "don't",
  cant: "can't",
  wont: "won't",
  isnt: "isn't",
  arent: "aren't",
  wasnt: "wasn't",
  werent: "weren't",
  havent: "haven't",
  hasnt: "hasn't",
  hadnt: "hadn't",
  wouldnt: "wouldn't",
  shouldnt: "shouldn't",
  couldnt: "couldn't",
  im: "I'm",
  ive: "I've",
  ill: "I'll",
  id: "I'd",
};

const ENCOURAGEMENTS = [
  "Great try! 👍",
  "Nice attempt! 🌟",
  "Good effort — keep going!",
  "You're improving every day!",
  "Almost there! 💪",
  "Good thinking! Let's polish it.",
  "Well done — small fix below.",
];

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export function correctSentence(input: string): Correction {
  const fixes: Correction["fixes"] = [];
  let s = input.trim();
  if (!s) {
    return {
      original: input,
      corrected: input,
      fixes: [],
      encouragement: "Type or speak a sentence to begin!",
    };
  }

  // Capitalize first letter
  if (s[0] !== s[0].toUpperCase()) {
    fixes.push({
      rule: "Capitalization",
      from: s[0],
      to: s[0].toUpperCase(),
      explanation: "Always capitalize the first letter of a sentence.",
    });
    s = s[0].toUpperCase() + s.slice(1);
  }

  // Stand-alone "i" → "I"
  s = s.replace(/\bi\b/g, (m) => {
    fixes.push({
      rule: "Pronoun",
      from: "i",
      to: "I",
      explanation: "The pronoun 'I' is always capitalized.",
    });
    return "I";
  });

  // Common contraction typos
  for (const [bad, good] of Object.entries(COMMON_TYPOS)) {
    const re = new RegExp(`\\b${bad}\\b`, "gi");
    if (re.test(s)) {
      s = s.replace(re, good);
      fixes.push({
        rule: "Contraction",
        from: bad,
        to: good,
        explanation: `Use the correct contraction: '${good}'.`,
      });
    }
  }

  // Past-tense detection
  const lower = s.toLowerCase();
  const isPast = PAST_MARKERS.some((m) => lower.includes(m));
  if (isPast) {
    for (const [base, past] of Object.entries(IRREGULAR_PAST)) {
      const re = new RegExp(`\\b${base}\\b`, "gi");
      if (re.test(s)) {
        s = s.replace(re, past);
        fixes.push({
          rule: "Past tense",
          from: base,
          to: past,
          explanation: `Past time word detected. Use the past form '${past}' instead of '${base}'.`,
        });
      }
    }
  }

  // Subject-verb agreement: "He/She/It don't" → "doesn't"
  s = s.replace(/\b(he|she|it)\s+don't\b/gi, (m, p1) => {
    fixes.push({
      rule: "Subject-verb agreement",
      from: `${p1} don't`,
      to: `${p1} doesn't`,
      explanation: "With he/she/it (singular), use 'doesn't', not 'don't'.",
    });
    return `${p1} doesn't`;
  });

  // "He/She/It have" → "has"
  s = s.replace(/\b(he|she|it)\s+have\b/gi, (m, p1) => {
    fixes.push({
      rule: "Subject-verb agreement",
      from: `${p1} have`,
      to: `${p1} has`,
      explanation: "Singular subjects (he/she/it) take 'has'.",
    });
    return `${p1} has`;
  });

  // a/an article
  s = s.replace(/\ba\s+([aeiouAEIOU]\w*)/g, (m, p1) => {
    fixes.push({
      rule: "Article a/an",
      from: `a ${p1}`,
      to: `an ${p1}`,
      explanation: "Use 'an' before a vowel sound.",
    });
    return `an ${p1}`;
  });
  s = s.replace(/\ban\s+([^aeiouAEIOU\s]\w*)/g, (m, p1) => {
    // careful: words like "an hour" actually start with vowel sound; skip h-words
    if (/^(hour|honest|honor)/i.test(p1)) return m;
    fixes.push({
      rule: "Article a/an",
      from: `an ${p1}`,
      to: `a ${p1}`,
      explanation: "Use 'a' before a consonant sound.",
    });
    return `a ${p1}`;
  });

  // Missing 'the' before well-known places: "to market" → "to the market"
  for (const place of PLACES_NEEDING_THE) {
    const re = new RegExp(`\\bto\\s+${place}\\b`, "gi");
    if (re.test(s)) {
      s = s.replace(re, `to the ${place}`);
      fixes.push({
        rule: "Article 'the'",
        from: `to ${place}`,
        to: `to the ${place}`,
        explanation: `Use 'the' before specific places like '${place}' in everyday speech.`,
      });
    }
  }

  // "I am go" → "I am going"
  s = s.replace(/\b(am|is|are|was|were)\s+(go|come|eat|run|sit|sleep|walk|talk|study|work|play|read|write)\b/gi, (m, be, verb) => {
    const ing = verb.toLowerCase().endsWith("e")
      ? verb.replace(/e$/i, "ing")
      : `${verb}ing`;
    fixes.push({
      rule: "Continuous tense",
      from: `${be} ${verb}`,
      to: `${be} ${ing}`,
      explanation: "After be-verbs (am/is/are/was/were), use the -ing form for continuous actions.",
    });
    return `${be} ${ing}`;
  });

  // End punctuation
  if (!/[.!?]$/.test(s)) {
    s = `${s}.`;
    fixes.push({
      rule: "Punctuation",
      from: "(none)",
      to: ".",
      explanation: "End sentences with proper punctuation.",
    });
  }

  return {
    original: input,
    corrected: s,
    fixes,
    encouragement: pick(ENCOURAGEMENTS),
    tip: fixes.length === 0
      ? "Looks good! Keep practicing — try a longer sentence."
      : "Read the corrected sentence aloud 3 times for confidence.",
  };
}

// Generate a tutor-style reply
export function tutorReply(userText: string, mode: string): string {
  const c = correctSentence(userText);
  const persona =
    mode === "interview"
      ? "Great. Let's practice for an interview."
      : mode === "professional"
        ? "Let's keep things professional."
        : mode === "beginner"
          ? "Don't worry — we'll go step by step."
          : "Awesome — let's keep the conversation going!";

  const followups: Record<string, string[]> = {
    casual: [
      "What did you do today?",
      "Tell me about your favorite hobby.",
      "Where would you love to travel and why?",
      "What's something that made you smile recently?",
    ],
    beginner: [
      "Can you tell me your name and where you live?",
      "What do you do every morning?",
      "What is your favorite food?",
    ],
    professional: [
      "Can you describe your current role?",
      "What's a project you're proud of?",
      "How do you handle deadlines?",
    ],
    interview: [
      "Tell me about yourself in 30 seconds.",
      "Why do you want this role?",
      "What's your biggest strength?",
    ],
  };

  const next = pick(followups[mode] || followups.casual);

  if (c.fixes.length === 0) {
    return `${c.encouragement} Your sentence looks great:\n\n"${c.corrected}"\n\n${persona} ${next}`;
  }

  const fixLines = c.fixes
    .slice(0, 3)
    .map((f) => `• ${f.rule}: "${f.from}" → "${f.to}" — ${f.explanation}`)
    .join("\n");

  return `${c.encouragement}\n\nCorrect sentence:\n"${c.corrected}"\n\nWhat I noticed:\n${fixLines}\n\n${persona} ${next}`;
}
