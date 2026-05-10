# FluentAI — Speak English Confidently with AI

A modern, premium, AI-powered English learning platform. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion. Voice features use the browser's native Web Speech API (SpeechRecognition + SpeechSynthesis) — no API keys required.

> Goal: help students, professionals, freelancers, developers, and beginners speak English fluently and confidently.

## ✨ Features

- **AI English Tutor (`/chat`)** — Friendly conversational coach with rule-based grammar correction. Modes: Casual / Beginner / Professional / Interview. Speak with the mic or type.
- **Daily Speaking Practice (`/speaking`)** — Real-life scenarios (introductions, ordering food, interviews, freelancing, etc.) with **fluency** and **confidence** scoring + AI feedback.
- **Pronunciation Lab (`/pronunciation`)** — Word & sentence pronunciation in American 🇺🇸, British 🇬🇧, Indian Neutral 🇮🇳, Australian 🇦🇺 accents with adjustable playback speed.
- **Grammar Master (`/grammar`)** — Practical lessons (tenses, articles, agreement, prepositions) with an AI grammar checker that explains every fix.
- **Vocabulary Booster (`/vocabulary`)** — Daily words, idioms, phrasal verbs, business and tech English with audio.
- **Roadmap (`/roadmap`)** — Beginner → Elementary → Intermediate → Advanced → Professional learning path.
- **Listening Practice (`/listening`)** — Conversations, podcasts, stories, and interviews with adjustable speed and highlighted hard words.
- **Dashboard (`/dashboard`)** — Streak, XP, fluency chart, weak areas, daily mission, achievements.
- **Interview Prep (`/interview`)** — HR, technical, and freelance client call practice.
- **English for Developers (`/developers`)** — Client emails, demo language, freelance pitches, power phrases.
- **Premium UI** — Glassmorphism cards, soft gradients, Framer Motion animations, dark mode (with light mode toggle), fully responsive.

## 🧰 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- Web Speech API (browser-native voice recognition + TTS)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 (or 3001 if 3000 is busy).

### Build for production

```bash
npm run build
npm start
```

## 🎙 Voice / Microphone

Voice features use the **Web Speech API**, which runs **entirely in your browser** — your audio never leaves your device. Supported browsers: Chrome, Edge, Safari (latest). When you tap the mic, the browser will ask for permission once.

If your browser doesn't support voice, all modules still work in text-only mode.

## 🎨 Design tokens

| Token | Value |
| --- | --- |
| Primary | `#4F46E5` |
| Secondary | `#7C3AED` |
| Accent | `#06B6D4` |
| Background | `#0F172A` |
| Foreground | `#F8FAFC` |

## 🗂 Project structure

```
app/
  layout.tsx           # Root layout, fonts, theme provider
  page.tsx             # Landing page (Hero → CTA)
  chat/page.tsx        # AI tutor (voice + text)
  speaking/page.tsx    # Daily speaking with fluency score
  pronunciation/page.tsx
  vocabulary/page.tsx
  grammar/page.tsx
  roadmap/page.tsx
  dashboard/page.tsx
  interview/page.tsx
  developers/page.tsx
  listening/page.tsx
components/
  ui/                  # Navbar, Footer, ThemeProvider
  landing/             # Hero, Stats, Features, ChatbotDemo, Roadmap, Modules, Testimonials, Pricing, FAQ, CTASection, VoiceWave
  PageHeader.tsx
lib/
  grammar.ts           # Rule-based grammar correction & tutor reply engine
  speech.ts            # Web Speech API helpers + fluency scoring
  data.ts              # All content (features, modules, levels, vocab, grammar, FAQ, testimonials)
```

## 🤖 Plugging in a real LLM

The tutor uses a **lightweight rule-based corrector** that catches: capitalization, "i" pronoun, common contractions, past-tense markers (with irregular verbs), subject-verb agreement, a/an articles, missing "the" before places, continuous-tense errors, and end punctuation.

To swap in a real LLM (OpenAI, Anthropic, Gemini, on-device, etc.), replace the `tutorReply` function in `lib/grammar.ts` with a call to your preferred API. Add the API key to `.env.local` (e.g. `OPENAI_API_KEY=...`) and proxy through a Next.js Route Handler under `app/api/tutor/route.ts`.

## 📦 Roadmap (next ideas)

- [ ] Supabase/Firebase auth + cloud progress sync
- [ ] Pronunciation phoneme scoring (Whisper / forced alignment)
- [ ] Real LLM integration (OpenAI / Anthropic / on-device)
- [ ] Community / speaking-club rooms (WebRTC)
- [ ] Mobile app shell (Expo / React Native Web)

## 📝 License

Personal & educational use. Crafted with care for confident English speakers everywhere.
