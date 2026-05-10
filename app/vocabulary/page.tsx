"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, BookmarkPlus, Filter } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { WORDS } from "@/lib/data";
import { speak } from "@/lib/speech";

const TYPES = ["All", "Vocabulary", "Idiom", "Phrasal", "Business", "Tech"] as const;

export default function VocabularyPage() {
  const [filter, setFilter] = useState<(typeof TYPES)[number]>("All");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const list = filter === "All" ? WORDS : WORDS.filter((w) => w.type === filter);

  return (
    <>
      <PageHeader
        eyebrow="Vocabulary Booster"
        title="A bigger word bank, every single day"
        sub="Learn vocabulary, idioms, phrasal verbs, business and tech English with examples and audio."
      />

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16">
        <div className="glass p-4 mb-6 flex items-center gap-3 flex-wrap">
          <Filter className="size-4 text-foreground/60" />
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`text-sm px-3 py-1.5 rounded-lg border transition ${
                filter === t
                  ? "bg-gradient-to-r from-primary/30 to-secondary/30 border-primary/40"
                  : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((w, i) => {
            const isSaved = saved.has(w.word);
            return (
              <motion.div
                key={w.word}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="glass p-5 hover:border-primary/30 transition group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold">{w.word}</h3>
                    <p className="text-xs text-foreground/60">{w.ipa}</p>
                  </div>
                  <span className="chip">{w.type}</span>
                </div>
                <p className="mt-3 text-sm text-foreground/85">{w.meaning}</p>
                <p className="mt-2 text-sm text-foreground/60 italic">"{w.example}"</p>
                <div className="mt-4 flex items-center gap-2">
                  <button onClick={() => speak(w.word)} className="btn-ghost !py-2 !px-3 text-xs">
                    <Volume2 className="size-3.5" /> Word
                  </button>
                  <button onClick={() => speak(w.example)} className="btn-ghost !py-2 !px-3 text-xs">
                    <Volume2 className="size-3.5" /> Sentence
                  </button>
                  <button
                    onClick={() =>
                      setSaved((s) => {
                        const n = new Set(s);
                        n.has(w.word) ? n.delete(w.word) : n.add(w.word);
                        return n;
                      })
                    }
                    className={`ml-auto size-9 rounded-lg grid place-items-center border transition ${
                      isSaved ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300" : "bg-white/[0.04] border-white/10"
                    }`}
                  >
                    <BookmarkPlus className="size-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}
