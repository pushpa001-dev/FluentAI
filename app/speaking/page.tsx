"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, Volume2, RefreshCw } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SCENARIOS } from "@/lib/data";
import { createRecognition, fluencyScore, speak } from "@/lib/speech";
import { correctSentence } from "@/lib/grammar";
import VoiceWave from "@/components/landing/VoiceWave";

export default function SpeakingPage() {
  const [active, setActive] = useState(SCENARIOS[0]);
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [analysis, setAnalysis] = useState<null | {
    fluency: number;
    confidence: number;
    correction: ReturnType<typeof correctSentence>;
  }>(null);
  const recRef = useRef<ReturnType<typeof createRecognition>>(null);

  useEffect(() => {
    const rec = createRecognition({
      onResult: (text, isFinal) => {
        setTranscript(text);
        if (isFinal) finalize(text);
      },
      onEnd: () => setListening(false),
      onError: () => setListening(false),
    });
    if (!rec) setSupported(false);
    recRef.current = rec;
  }, []);

  function finalize(text: string) {
    const fluency = fluencyScore(text, active.prompt);
    const c = correctSentence(text);
    const confidence = Math.max(35, Math.min(98, fluency - c.fixes.length * 4 + Math.floor(text.split(" ").length / 2)));
    setAnalysis({ fluency, confidence, correction: c });
  }

  function toggleMic() {
    if (!recRef.current) return;
    if (listening) {
      recRef.current.stop();
      setListening(false);
    } else {
      setTranscript("");
      setAnalysis(null);
      recRef.current.start();
      setListening(true);
    }
  }

  function reset() {
    setTranscript("");
    setAnalysis(null);
  }

  return (
    <>
      <PageHeader
        eyebrow="Daily Speaking Practice"
        title="Pick a scenario. Speak. Get instant feedback."
        sub="Real-life topics with AI-powered fluency, confidence, and grammar feedback."
      />

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        <aside className="glass p-4 lg:col-span-1">
          <p className="text-sm font-semibold mb-3">Scenarios</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActive(s);
                  reset();
                }}
                className={`text-left p-3 rounded-xl border transition ${
                  active.id === s.id
                    ? "bg-gradient-to-r from-primary/30 to-secondary/30 border-primary/40"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>{s.emoji}</span> {s.title}
                </div>
                <div className="text-xs text-foreground/60 mt-0.5">{s.prompt}</div>
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-2 space-y-5">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs text-foreground/60">Today's prompt</p>
                <h2 className="font-display text-xl md:text-2xl font-bold mt-1">
                  {active.emoji} {active.title}
                </h2>
                <p className="mt-2 text-foreground/80">{active.prompt}</p>
              </div>
              <button
                onClick={() => speak(active.prompt)}
                className="btn-ghost !py-2 text-sm"
              >
                <Volume2 className="size-4" /> Listen
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-white/[0.04] border border-white/10 p-5 min-h-[140px]">
              <p className="text-xs text-foreground/50 mb-2">Your speech</p>
              <p className="text-sm leading-relaxed">
                {transcript || (
                  <span className="text-foreground/40">Tap the mic and start speaking…</span>
                )}
              </p>
              {listening && (
                <div className="mt-3">
                  <VoiceWave />
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={toggleMic}
                disabled={!supported}
                className={`size-12 rounded-xl grid place-items-center transition ${
                  listening
                    ? "bg-rose-500 shadow-lg shadow-rose-500/30"
                    : "bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30"
                } ${!supported ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}`}
              >
                {listening ? <MicOff className="size-5 text-white" /> : <Mic className="size-5 text-white" />}
              </button>
              <button onClick={reset} className="btn-ghost !py-2 text-sm">
                <RefreshCw className="size-4" /> Reset
              </button>
              <p className="text-xs text-foreground/50 ml-auto">
                {supported ? "Mic powered by your browser" : "Voice not supported — try Chrome/Edge/Safari"}
              </p>
            </div>
          </motion.div>

          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-6 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <Score label="Fluency" value={analysis.fluency} color="from-emerald-400 to-cyan-400" />
                <Score label="Confidence" value={analysis.confidence} color="from-fuchsia-400 to-rose-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">AI Feedback</p>
                <p className="mt-1 text-sm text-emerald-300">{analysis.correction.encouragement}</p>
                <p className="mt-2 text-sm">
                  Polished: <em className="text-foreground/90">"{analysis.correction.corrected}"</em>
                  <button
                    onClick={() => speak(analysis.correction.corrected)}
                    className="ml-2 inline-flex items-center text-foreground/60 hover:text-foreground"
                  >
                    <Volume2 className="size-3.5" />
                  </button>
                </p>
                {analysis.correction.fixes.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
                    {analysis.correction.fixes.slice(0, 5).map((f, i) => (
                      <li key={i}>
                        • <strong>{f.rule}:</strong> "{f.from}" → "{f.to}" — <span className="text-foreground/60">{f.explanation}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-foreground/70">No grammar mistakes — beautiful work!</p>
                )}
                {analysis.correction.tip && (
                  <p className="mt-3 text-xs text-cyan-300">💡 {analysis.correction.tip}</p>
                )}
              </div>
            </motion.div>
          )}
        </section>
      </div>
    </>
  );
}

function Score({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
      <p className="text-xs text-foreground/60">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="font-display text-3xl font-bold">{value}</span>
        <span className="text-foreground/50 text-sm">/100</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
