import {
  Mic,
  Brain,
  BookOpen,
  Headphones,
  MessageSquare,
  Trophy,
  Users,
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
  Languages,
  type LucideIcon,
} from "lucide-react";

export type Feature = {
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
};

export const FEATURES: Feature[] = [
  {
    title: "AI Conversation Tutor",
    desc: "Chat with a friendly AI coach who corrects your grammar gently and explains every mistake.",
    icon: MessageSquare,
    color: "from-indigo-500 to-fuchsia-500",
  },
  {
    title: "Voice & Pronunciation",
    desc: "Speak into your mic and get instant feedback on clarity, pace, and pronunciation.",
    icon: Mic,
    color: "from-cyan-500 to-emerald-500",
  },
  {
    title: "Smart Grammar Coach",
    desc: "Master tenses, articles, and prepositions through real examples — no boring theory.",
    icon: Brain,
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "Daily Vocabulary",
    desc: "Build a powerful word bank with idioms, phrasal verbs, and developer-specific English.",
    icon: BookOpen,
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Listening Practice",
    desc: "Train your ear with podcasts, interviews, and stories — with adjustable speed and transcripts.",
    icon: Headphones,
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Streaks & XP",
    desc: "Stay motivated with streaks, badges, and a friendly leaderboard that celebrates progress.",
    icon: Trophy,
    color: "from-yellow-500 to-rose-500",
  },
];

export type Module = {
  title: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export const MODULES: Module[] = [
  {
    title: "AI Speaking Coach",
    desc: "Real-time conversation with grammar correction.",
    href: "/chat",
    icon: MessageSquare,
    badge: "AI",
  },
  {
    title: "Daily Speaking",
    desc: "Pick a real-life scenario and practice aloud.",
    href: "/speaking",
    icon: Mic,
    badge: "Voice",
  },
  {
    title: "Pronunciation Lab",
    desc: "American, British & neutral accent training.",
    href: "/pronunciation",
    icon: Languages,
  },
  {
    title: "Grammar Master",
    desc: "Tenses, articles, modals — practical lessons.",
    href: "/grammar",
    icon: Brain,
  },
  {
    title: "Vocabulary Booster",
    desc: "Daily words, idioms, and tech English.",
    href: "/vocabulary",
    icon: BookOpen,
  },
  {
    title: "Roadmap",
    desc: "Beginner → Professional, step by step.",
    href: "/roadmap",
    icon: GraduationCap,
  },
  {
    title: "Interview Prep",
    desc: "HR, technical & freelance client calls.",
    href: "/interview",
    icon: Briefcase,
    badge: "Hot",
  },
  {
    title: "English for Developers",
    desc: "Client emails, demos, freelance comms.",
    href: "/developers",
    icon: Code2,
    badge: "Pro",
  },
];

export type Level = {
  name: string;
  tag: string;
  goals: string[];
  color: string;
};

export const LEVELS: Level[] = [
  {
    name: "Beginner",
    tag: "A1 • Build confidence",
    goals: [
      "Introduce yourself clearly",
      "Form simple sentences",
      "Daily greetings & basic vocabulary",
      "Common verbs & present tense",
    ],
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    name: "Elementary",
    tag: "A2 • Daily talk",
    goals: [
      "Order food, ask directions",
      "Past & future tenses",
      "Phone & email basics",
      "Common phrasal verbs",
    ],
    color: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    name: "Intermediate",
    tag: "B1 • Real conversations",
    goals: [
      "Discuss opinions & ideas",
      "All major tenses",
      "Office & travel English",
      "Idioms & natural phrases",
    ],
    color: "from-indigo-500/20 to-indigo-500/5",
  },
  {
    name: "Advanced",
    tag: "B2/C1 • Fluent flow",
    goals: [
      "Debate & persuade",
      "Active/passive, conditionals",
      "Pronunciation & accent polish",
      "Public speaking & storytelling",
    ],
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
  },
  {
    name: "Professional",
    tag: "C1/C2 • Career English",
    goals: [
      "Interviews & negotiations",
      "Technical presentations",
      "Client communication",
      "Resume & email mastery",
    ],
    color: "from-rose-500/20 to-rose-500/5",
  },
];

export const SCENARIOS = [
  { id: "intro", title: "Self Introduction", emoji: "👋", prompt: "Introduce yourself in 30 seconds — name, work, interests." },
  { id: "food", title: "Ordering Food", emoji: "🍔", prompt: "Order a meal politely at a restaurant." },
  { id: "interview", title: "Job Interview", emoji: "💼", prompt: "Answer: 'Tell me about yourself.'" },
  { id: "meet", title: "Meeting New People", emoji: "🤝", prompt: "Start a friendly conversation with someone new." },
  { id: "office", title: "Office Communication", emoji: "🏢", prompt: "Update your team on the project status." },
  { id: "travel", title: "Travel Conversations", emoji: "✈️", prompt: "Ask for directions at the airport." },
  { id: "phone", title: "Phone Calls", emoji: "📞", prompt: "Call a customer support line about an issue." },
  { id: "freelance", title: "Freelance Client Call", emoji: "💻", prompt: "Pitch your service to a potential client." },
  { id: "dev", title: "Developer / Client Comms", emoji: "🧑‍💻", prompt: "Explain a technical bug to a non-technical client." },
  { id: "speech", title: "Public Speaking", emoji: "🎤", prompt: "Give a 1-minute talk on something you love." },
];

export type Word = {
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  type: "Vocabulary" | "Idiom" | "Phrasal" | "Business" | "Tech";
};

export const WORDS: Word[] = [
  { word: "Articulate", ipa: "/ɑːˈtɪkjʊlət/", meaning: "Able to express thoughts clearly.", example: "She is an articulate speaker.", type: "Vocabulary" },
  { word: "Resilient", ipa: "/rɪˈzɪliənt/", meaning: "Able to recover quickly from difficulties.", example: "Developers must be resilient when debugging.", type: "Vocabulary" },
  { word: "Break the ice", ipa: "/breɪk ðə aɪs/", meaning: "Start a conversation in a social setting.", example: "He told a joke to break the ice.", type: "Idiom" },
  { word: "Hit the ground running", ipa: "/hɪt ðə graʊnd ˈrʌnɪŋ/", meaning: "Start quickly and effectively.", example: "She hit the ground running on day one.", type: "Idiom" },
  { word: "Look into", ipa: "/lʊk ˈɪntuː/", meaning: "Investigate something.", example: "I'll look into the bug today.", type: "Phrasal" },
  { word: "Roll out", ipa: "/rəʊl aʊt/", meaning: "Launch a new product or feature.", example: "We will roll out the update on Friday.", type: "Phrasal" },
  { word: "Stakeholder", ipa: "/ˈsteɪkˌhəʊldə/", meaning: "A person with interest in a project.", example: "Please loop in all stakeholders.", type: "Business" },
  { word: "Deliverable", ipa: "/dɪˈlɪvərəbl/", meaning: "A finished product or task.", example: "The first deliverable is due next week.", type: "Business" },
  { word: "Refactor", ipa: "/ˌriːˈfæktə/", meaning: "Restructure code without changing behavior.", example: "I'll refactor this module for clarity.", type: "Tech" },
  { word: "Deploy", ipa: "/dɪˈplɔɪ/", meaning: "Release software to a server.", example: "We deploy every Friday morning.", type: "Tech" },
  { word: "Bandwidth", ipa: "/ˈbændwɪdθ/", meaning: "Capacity to take on work (informal).", example: "I don't have bandwidth this week.", type: "Business" },
  { word: "Touch base", ipa: "/tʌtʃ beɪs/", meaning: "Briefly connect to share updates.", example: "Let's touch base on Monday.", type: "Idiom" },
];

export type GrammarLesson = {
  topic: string;
  intro: string;
  examples: { wrong: string; right: string; why: string }[];
};

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    topic: "Past Simple Tense",
    intro:
      "Use past simple for actions that happened at a specific time in the past. Time markers: yesterday, last week, ago.",
    examples: [
      { wrong: "Yesterday I go to market.", right: "Yesterday I went to the market.", why: "'Go' becomes 'went' in the past, and we use 'the' before specific places." },
      { wrong: "She eat dinner last night.", right: "She ate dinner last night.", why: "Use 'ate' (past form of eat) with past time markers." },
      { wrong: "I am buy a phone yesterday.", right: "I bought a phone yesterday.", why: "For completed past actions, use the past simple, not 'am + verb'." },
    ],
  },
  {
    topic: "Articles: a, an, the",
    intro: "Use 'a/an' for general/new things, 'the' for specific/known things. 'An' goes before vowel sounds.",
    examples: [
      { wrong: "I saw a elephant.", right: "I saw an elephant.", why: "Use 'an' before a vowel sound." },
      { wrong: "He is engineer.", right: "He is an engineer.", why: "Use 'a/an' before singular jobs/professions." },
      { wrong: "I go to office daily.", right: "I go to the office daily.", why: "Specific known places usually take 'the'." },
    ],
  },
  {
    topic: "Subject-Verb Agreement",
    intro: "Singular subjects (he/she/it) take singular verbs (does, has). Plural subjects take plural verbs.",
    examples: [
      { wrong: "He don't like coffee.", right: "He doesn't like coffee.", why: "With he/she/it use 'doesn't'." },
      { wrong: "She have two cats.", right: "She has two cats.", why: "Use 'has' with singular subjects." },
      { wrong: "They is happy.", right: "They are happy.", why: "Plural subjects take 'are'." },
    ],
  },
  {
    topic: "Prepositions of Time",
    intro: "Use 'in' for months/years, 'on' for days/dates, 'at' for specific times.",
    examples: [
      { wrong: "I will meet you on 5 pm.", right: "I will meet you at 5 pm.", why: "Use 'at' for clock times." },
      { wrong: "He was born on 1995.", right: "He was born in 1995.", why: "Use 'in' for years." },
      { wrong: "We have a meeting in Monday.", right: "We have a meeting on Monday.", why: "Use 'on' for days of the week." },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Software Developer",
    quote:
      "I went from being scared of client calls to leading sprint demos in English. The AI tutor felt like a real coach.",
  },
  {
    name: "Priya Menon",
    role: "MBA Student",
    quote:
      "The interview module + speaking practice helped me crack 3 placements. The pronunciation lab is gold.",
  },
  {
    name: "Daniel Okafor",
    role: "Freelance Designer",
    quote:
      "Daily 15-minute sessions and my clients now compliment my English. The streaks kept me consistent.",
  },
  {
    name: "Mei Chen",
    role: "Product Manager",
    quote:
      "Finally a tool that teaches like a real human teacher. Gentle corrections, clear explanations, big results.",
  },
];

export const FAQ = [
  {
    q: "Do I need a microphone to use FluentAI?",
    a: "A mic is recommended for speaking and pronunciation modules, but you can use chat-based modules entirely with text.",
  },
  {
    q: "Will it work for absolute beginners?",
    a: "Yes. The Beginner-friendly mode goes step by step, uses simple words, and never makes you feel judged.",
  },
  {
    q: "How is FluentAI different from a regular app?",
    a: "Personalized AI feedback, real-life scenarios, streaks, and an interview-grade speaking analyzer make it feel like a private coach.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes — cancel anytime from your dashboard. The free tier lets you keep practicing forever.",
  },
  {
    q: "Is my voice data private?",
    a: "Speech recognition runs in your browser. Your audio never leaves your device unless you opt in to cloud features.",
  },
];

export const STATS = [
  { label: "Active learners", value: "120K+" },
  { label: "Words learned daily", value: "2.4M" },
  { label: "Languages supported", value: "30+" },
  { label: "Average fluency boost", value: "3.4×" },
];

export { Mic, Brain, BookOpen, Headphones, MessageSquare, Trophy, Users, GraduationCap, Briefcase, Code2, Sparkles };
