"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Mic, MicOff, Gauge } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { createRecognition, speak, fluencyScore } from "@/lib/speech";

const PRACTICE: { word: string; ipa: string; meaning: string }[] = [
  { word: "Schedule", ipa: "/ˈʃedjuːl/ • /ˈskedʒuːl/", meaning: "Plan of activities or events." },
  { word: "Entrepreneur", ipa: "/ˌɒntrəprəˈnɜːr/", meaning: "A person who starts a business." },
  { word: "Comfortable", ipa: "/ˈkʌmftəbəl/", meaning: "Physically or mentally at ease." },
  { word: "Pronunciation", ipa: "/prəˌnʌnsɪˈeɪʃən/", meaning: "The way a word is spoken." },
  { word: "Particularly", ipa: "/pəˈtɪkjʊləli/", meaning: "Especially, in particular." },
  { word: "Often", ipa: "/ˈɒfən/ or /ˈɒftən/", meaning: "Many times; frequently." },
  { word: "Wednesday", ipa: "/ˈwenzdeɪ/", meaning: "Day after Tuesday." },
  { word: "Vegetable", ipa: "/ˈvedʒtəbəl/", meaning: "Edible plant food." },
];

const SENTENCES = [
  "I'd like to schedule a meeting for Wednesday.",
  "Particularly when she speaks, her pronunciation is clear.",
  "Could you please repeat that more slowly?",
  "I'm comfortable presenting in front of the team.",
];

const ACCENTS = [
  { id: "en-US", label: "American 🇺🇸" },
  { id: "en-GB", label: "British 🇬🇧" },
  { id: "en-IN", label: "Indian Neutral 🇮🇳" },
  { id: "en-AU", label: "Australian 🇦🇺" },
];

export default function PronunciationPage() {
  const [accent, setAccent] = useState("en-US");
  const [rate, setRate] = useState(1);
  const [target, setTarget] = useState<string>(PRACTICE[0].word);
  const [transcript, setTranscript] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const recRef = useRef<ReturnType<typeof createRecognition>>(null);

  useEffect(() => {
    recRef.current = createRecognition(
      {
        onResult: (text, isFinal) => {
          setTranscript(text);
          if (isFinal) setScore(fluencyScore(text, target));
        },
        onEnd: () => setListening(false),
        onError: () => setListening(false),
      },
      accent
    );
  }, [accent, target]);

  function play(text: string) {
    speak(text, { lang: accent, rate });
  }

  function toggleMic(t: string) {
    setTarget(t);
    setTranscript("");
    setScore(null);
    if (!recRef.current) return;
    if (listening) {
      recRef.current.stop();
      setListening(false);
    } else {
      recRef.current.start();
      setListening(true);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Pronunciation Lab"
        title="Master clear pronunciation in any accent"
        sub="Listen, repeat, compare. Train American, British, Indian neutral, and Australian accents."
      />

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        <div className="glass p-5">
          <p className="text-sm font-semibold mb-3">Settings</p>
          <p className="text-xs text-foreground/60 mb-2">Accent</p>
          <div className="grid grid-cols-2 gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAccent(a.id)}
                className={`text-sm py-2 rounded-lg border transition ${
                  accent === a.id
                    ? "bg-gradient-to-r from-primary/30 to-secondary/30 border-primary/40"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-foreground/60 mt-5 mb-2">Speed</p>
          <div className="flex items-center gap-3">
            <Gauge className="size-4 text-foreground/60" />
            <input
              type="range"
              min={0.5}
              max={1.2}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="flex-1 accent-primary"
            />
            <span className="text-sm w-10 text-right">{rate.toFixed(2)}×</span>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-foreground/70">
            💡 Click a word to hear it. Tap the mic to record yourself, then compare your score.
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="glass p-5">
            <p className="text-sm font-semibold">Tricky Words</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              {PRACTICE.map((p) => (
                <motion.div
                  key={p.word}
                  whileHover={{ y: -2 }}
                  className={`rounded-xl p-4 border transition ${
                    target === p.word
                      ? "bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/40"
                      : "bg-white/[0.04] border-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-semibold">{p.word}</p>
                      <p className="text-xs text-foreground/60">{p.ipa}</p>
                      <p className="text-sm mt-1 text-foreground/80">{p.meaning}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button onClick={() => play(p.word)} className="btn-ghost !p-2">
                        <Volume2 className="size-4" />
                      </button>
                      <button
                        onClick={() => toggleMic(p.word)}
                        className={`size-9 rounded-lg grid place-items-center ${
                          listening && target === p.word
                            ? "bg-rose-500"
                            : "bg-gradient-to-br from-primary to-secondary"
                        }`}
                      >
                        {listening && target === p.word ? (
                          <MicOff className="size-4 text-white" />
                        ) : (
                          <Mic className="size-4 text-white" />
                        )}
                      </button>
                    </div>
                  </div>
                  {target === p.word && transcript && (
                    <div className="mt-3 text-xs">
                      <p className="text-foreground/60">You said: <span className="text-foreground">"{transcript}"</span></p>
                      {score !== null && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full ${
                                score > 75
                                  ? "bg-emerald-400"
                                  : score > 50
                                    ? "bg-amber-400"
                                    : "bg-rose-400"
                              }`}
                              style={{ width: `${score}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold">{score}%</span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass p-5">
            <p className="text-sm font-semibold">Sentence Pronunciation</p>
            <div className="mt-3 space-y-3">
              {SENTENCES.map((s) => (
                <div key={s} className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3">
                  <p className="flex-1 text-sm">{s}</p>
                  <button onClick={() => play(s)} className="btn-ghost !p-2">
                    <Volume2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
