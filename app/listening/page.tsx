"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Pause, Play, Gauge } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { speak, stopSpeaking } from "@/lib/speech";

const TRACKS = [
  {
    title: "A Conversation at a Café",
    duration: "1 min",
    type: "Conversation",
    transcript:
      "A: Good morning! What can I get you today? B: Hi! Could I have a flat white, please? A: Of course. Any size? B: Medium, thanks. And could I get a chocolate croissant too? A: Absolutely. That'll be $7.50. Cash or card? B: Card, please.",
  },
  {
    title: "Tech Podcast: Why Refactor?",
    duration: "1.2 min",
    type: "Podcast",
    transcript:
      "Refactoring is not about adding features. It's about making code easier to change. When you refactor, you keep behavior the same but improve readability. Small refactors every day beat one giant cleanup once a year.",
  },
  {
    title: "Short Story: The Confident Speaker",
    duration: "1 min",
    type: "Story",
    transcript:
      "Maya used to fear speaking English. Every time her teacher called on her, her hands felt cold. One evening, she decided to read aloud for ten minutes a day. Two months later, she gave a presentation — and her classmates clapped.",
  },
  {
    title: "Interview Snippet: Tell Me About Yourself",
    duration: "45 sec",
    type: "Interview",
    transcript:
      "I'm a frontend developer with three years of experience building accessible web apps. I love turning complex problems into simple, friendly user interfaces. In my last role, I led the redesign of our checkout flow, which improved conversion by twelve percent.",
  },
];

const HARD_WORDS = ["refactor", "behavior", "presentation", "accessible", "interface", "conversion"];

export default function ListeningPage() {
  const [active, setActive] = useState(0);
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);

  function play() {
    setPlaying(true);
    speak(TRACKS[active].transcript, { rate });
    setTimeout(() => setPlaying(false), Math.max(8000, TRACKS[active].transcript.length * 40 / rate));
  }

  function pause() {
    stopSpeaking();
    setPlaying(false);
  }

  function highlight(text: string) {
    let out = text;
    HARD_WORDS.forEach((w) => {
      const re = new RegExp(`\\b${w}\\w*`, "gi");
      out = out.replace(re, (m) => `<<<${m}>>>`);
    });
    return out.split(/(<<<.*?>>>)/g).map((p, i) =>
      p.startsWith("<<<") ? (
        <span key={i} className="px-1 rounded bg-amber-400/20 text-amber-300">
          {p.replace(/<<<|>>>/g, "")}
        </span>
      ) : (
        <span key={i}>{p}</span>
      )
    );
  }

  const t = TRACKS[active];

  return (
    <>
      <PageHeader
        eyebrow="Listening Practice"
        title="Train your ear with real English"
        sub="Conversations, podcasts, stories, and interviews — adjust speed and read along."
      />
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        <aside className="glass p-4">
          <p className="text-sm font-semibold mb-3">Library</p>
          <div className="space-y-2">
            {TRACKS.map((tr, i) => (
              <button
                key={tr.title}
                onClick={() => {
                  pause();
                  setActive(i);
                }}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  active === i
                    ? "bg-gradient-to-r from-primary/30 to-secondary/30 border-primary/40"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                <div className="text-sm font-semibold">{tr.title}</div>
                <div className="text-xs text-foreground/60">{tr.type} • {tr.duration}</div>
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-2 space-y-5">
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="chip">{t.type}</span>
                <h2 className="font-display text-xl md:text-2xl font-bold mt-2">{t.title}</h2>
                <p className="text-xs text-foreground/60">{t.duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="size-4 text-foreground/60" />
                <input
                  type="range"
                  min={0.6}
                  max={1.2}
                  step={0.05}
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value))}
                  className="w-28 accent-primary"
                />
                <span className="text-xs w-10 text-right">{rate.toFixed(2)}×</span>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              {playing ? (
                <button onClick={pause} className="btn-ghost"><Pause className="size-4" /> Pause</button>
              ) : (
                <button onClick={play} className="btn-primary"><Play className="size-4" /> Play</button>
              )}
              <button onClick={() => speak(t.transcript, { rate: 0.7 })} className="btn-ghost text-sm">
                <Volume2 className="size-4" /> Slow read
              </button>
            </div>

            <div className="mt-5 rounded-2xl bg-white/[0.04] border border-white/10 p-5 leading-relaxed text-sm">
              {highlight(t.transcript)}
            </div>
            <p className="mt-2 text-xs text-foreground/50">Highlighted words may be tricky — try them in the Pronunciation Lab.</p>
          </motion.div>

          <div className="glass p-6">
            <p className="font-semibold">Quick comprehension check</p>
            <ul className="mt-2 text-sm text-foreground/80 space-y-2">
              <li>• What is the main idea of this clip?</li>
              <li>• Note 3 new words you heard.</li>
              <li>• Try repeating one full sentence aloud at normal speed.</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
