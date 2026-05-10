"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Send, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { GRAMMAR_LESSONS } from "@/lib/data";
import { correctSentence } from "@/lib/grammar";

export default function GrammarPage() {
  const [active, setActive] = useState(0);
  const [practice, setPractice] = useState("");
  const [result, setResult] = useState<ReturnType<typeof correctSentence> | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Grammar Master"
        title="Grammar made practical, not painful"
        sub="Real examples, simple explanations, and an AI checker that fixes your sentences instantly."
      />

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        <aside className="glass p-4 lg:col-span-1">
          <p className="text-sm font-semibold mb-3">Lessons</p>
          <div className="space-y-2">
            {GRAMMAR_LESSONS.map((l, i) => (
              <button
                key={l.topic}
                onClick={() => setActive(i)}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  active === i
                    ? "bg-gradient-to-r from-primary/30 to-secondary/30 border-primary/40"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                <div className="text-sm font-semibold">{l.topic}</div>
                <div className="text-xs text-foreground/60 line-clamp-1">{l.intro}</div>
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-2 space-y-5">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6"
          >
            <h2 className="font-display text-2xl font-bold">{GRAMMAR_LESSONS[active].topic}</h2>
            <p className="mt-2 text-foreground/80">{GRAMMAR_LESSONS[active].intro}</p>

            <div className="mt-5 space-y-3">
              {GRAMMAR_LESSONS[active].examples.map((ex, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <XCircle className="size-4 text-rose-400 mt-1" />
                      <p className="text-sm">
                        <span className="text-foreground/60">Wrong: </span>
                        <span className="line-through text-foreground/80">{ex.wrong}</span>
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-emerald-400 mt-1" />
                      <p className="text-sm">
                        <span className="text-foreground/60">Right: </span>
                        <span className="font-semibold">{ex.right}</span>
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-cyan-300">💡 {ex.why}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="glass p-6">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-cyan-300" />
              <p className="font-semibold">Try it yourself — AI Grammar Check</p>
            </div>
            <p className="mt-1 text-xs text-foreground/60">
              Type any sentence. The AI will fix grammar and explain each change clearly.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                value={practice}
                onChange={(e) => setPractice(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && setResult(correctSentence(practice))}
                placeholder="e.g. Yesterday i go to market"
                className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60"
              />
              <button onClick={() => setResult(correctSentence(practice))} className="btn-primary !px-4 !py-3">
                <Send className="size-4" />
              </button>
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl bg-white/[0.04] border border-white/10 p-4"
              >
                <p className="text-sm">
                  <span className="text-foreground/60">Original: </span>
                  <span className="line-through text-foreground/70">{result.original}</span>
                </p>
                <p className="text-sm mt-1">
                  <span className="text-foreground/60">Polished: </span>
                  <span className="font-semibold">{result.corrected}</span>
                </p>
                {result.fixes.length === 0 ? (
                  <p className="mt-3 text-emerald-300 text-sm">✨ Looks perfect — well done!</p>
                ) : (
                  <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
                    {result.fixes.map((f, i) => (
                      <li key={i}>
                        • <strong>{f.rule}:</strong> "{f.from}" → "{f.to}" — <span className="text-foreground/60">{f.explanation}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
