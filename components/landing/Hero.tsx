"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mic, Sparkles, ArrowRight, Play } from "lucide-react";
import VoiceWave from "./VoiceWave";

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 md:px-10 lg:px-20 pt-12 md:pt-20 pb-10 md:pb-16 overflow-hidden">
      {/* Floating glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 size-[420px] rounded-full bg-primary/30 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 size-[480px] rounded-full bg-accent/20 blur-3xl animate-pulse-slow" />

      <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 chip"
          >
            <Sparkles className="size-3.5 text-cyan-300" />
            <span>AI-powered English Academy • New: Mock Interview Mode</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight"
          >
            Speak <span className="gradient-text">English Confidently</span> with AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-foreground/70 max-w-xl"
          >
            Practice speaking, grammar, pronunciation, and real conversations daily —
            with a friendly AI tutor that explains every mistake clearly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/chat" className="btn-primary">
              Start Learning <ArrowRight className="size-4" />
            </Link>
            <Link href="/speaking" className="btn-ghost">
              <Mic className="size-4 text-cyan-300" /> Practice Speaking
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex items-center gap-4 text-xs text-foreground/60"
          >
            <div className="flex -space-x-2">
              {["#A78BFA", "#22D3EE", "#F472B6", "#34D399"].map((c, i) => (
                <div
                  key={i}
                  className="size-7 rounded-full border-2 border-background"
                  style={{ background: c }}
                />
              ))}
            </div>
            <p>
              <span className="text-foreground font-semibold">120,000+</span> learners practicing today
            </p>
          </motion.div>
        </div>

        {/* AI Assistant Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 blur-2xl" />
          <div className="relative glass-strong p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-2xl bg-gradient-to-br from-primary to-secondary grid place-items-center shadow-lg shadow-primary/30 animate-float-fast">
                <Sparkles className="size-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">FluentAI Coach</p>
                <p className="text-xs text-foreground/60">Online • Speaking mode</p>
              </div>
              <div className="ml-auto chip">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <Bubble side="user">Yesterday I go to market.</Bubble>
              <Bubble side="bot">
                <strong className="text-emerald-300">Great try 👍</strong>
                <div className="mt-1">
                  Correct sentence: <em>“Yesterday I went to the market.”</em>
                </div>
                <div className="mt-2 text-foreground/70">
                  Because it happened in the past, we use <code>went</code> instead of <code>go</code>.
                </div>
              </Bubble>
              <Bubble side="user">Got it! Thank you.</Bubble>
              <Bubble side="bot">
                You're welcome! Now try this scenario: <em>“Order coffee at a café.”</em>
              </Bubble>
            </div>

            <div className="mt-5 flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
              <button className="size-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center shadow-lg shadow-primary/30">
                <Mic className="size-4 text-white" />
              </button>
              <VoiceWave />
              <span className="ml-auto text-xs text-foreground/60">Tap to speak</span>
            </div>
          </div>

          {/* floating cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-6 -top-6 hidden md:block glass px-3 py-2 text-xs"
          >
            🔥 7-day streak
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -right-6 -bottom-4 hidden md:block glass px-3 py-2 text-xs"
          >
            ⭐ Fluency +18%
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Bubble({ side, children }: { side: "user" | "bot"; children: React.ReactNode }) {
  const isUser = side === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
          isUser
            ? "bg-gradient-to-br from-primary to-secondary text-white"
            : "bg-white/[0.06] border border-white/10 text-foreground/90"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
