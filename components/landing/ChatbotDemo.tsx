"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { tutorReply } from "@/lib/grammar";
import { SectionHeading } from "./Features";

type Msg = { role: "user" | "bot"; text: string };

const SAMPLES = [
  "Yesterday I go to market.",
  "He don't like coffee.",
  "I am buy a phone.",
  "She have two cats.",
];

export default function ChatbotDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm your AI English coach. Type any sentence (mistakes welcome 😊) and I'll help you fix it." },
  ]);
  const [input, setInput] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    const reply = tutorReply(text, "casual");
    setMsgs((m) => [...m, { role: "user", text }, { role: "bot", text: reply }]);
    setInput("");
  }

  return (
    <section id="ai-tutor" className="section">
      <SectionHeading
        eyebrow="AI English Tutor"
        title="Try the live AI coach"
        sub="Type a sentence (typos welcome). Watch the AI gently correct it and explain why."
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 glass p-6">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Sparkles className="size-5 text-white" />
            </div>
            <div>
              <p className="font-semibold">Coach Personalities</p>
              <p className="text-xs text-foreground/60">Patient • Encouraging • Friendly</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-foreground/80">
            <li className="flex items-start gap-2"><span>👋</span> Beginner-friendly mode for absolute starters.</li>
            <li className="flex items-start gap-2"><span>💼</span> Professional mode for office English.</li>
            <li className="flex items-start gap-2"><span>🎤</span> Interview mode for HR & tech interviews.</li>
            <li className="flex items-start gap-2"><span>☕</span> Casual mode for everyday talk.</li>
          </ul>
          <div className="mt-5">
            <p className="text-xs text-foreground/60 mb-2">Try a sample sentence:</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLES.map((s) => (
                <button key={s} onClick={() => send(s)} className="chip hover:bg-white/[0.1]">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 glass p-4 sm:p-6 flex flex-col h-[460px]">
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {msgs.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-gradient-to-br from-primary to-secondary text-white"
                      : "bg-white/[0.05] border border-white/10"
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Type a sentence in English…"
              className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60"
            />
            <button onClick={() => send(input)} className="btn-primary !px-4 !py-3" aria-label="Send">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
