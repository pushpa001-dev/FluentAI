"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "./Features";

const TIERS = [
  {
    name: "Free",
    price: "$0",
    desc: "Perfect to start your fluency journey.",
    features: [
      "AI Tutor (limited daily messages)",
      "Daily speaking scenarios",
      "Basic pronunciation lab",
      "Progress dashboard",
    ],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/mo",
    desc: "Everything you need to become confidently fluent.",
    features: [
      "Unlimited AI conversation",
      "Voice analysis & fluency score",
      "Interview & developer modules",
      "Personalized weekly roadmap",
      "Streaks, badges, leaderboard",
    ],
    cta: "Go Pro",
    highlight: true,
  },
  {
    name: "Coach",
    price: "$29",
    period: "/mo",
    desc: "Personal feedback for serious learners.",
    features: [
      "Everything in Pro",
      "Weekly 1:1 AI mock interview",
      "Resume & email reviewer",
      "Accent coaching add-on",
      "Priority support",
    ],
    cta: "Choose Coach",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <SectionHeading
        eyebrow="Simple Pricing"
        title="Start free. Upgrade when you're ready."
        sub="Cancel anytime. Free forever core experience."
      />
      <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {TIERS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className={`glass p-6 relative ${
              t.highlight ? "border-primary/40 shadow-2xl shadow-primary/20" : ""
            }`}
          >
            {t.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 chip bg-gradient-to-r from-primary to-secondary border-0 text-white">
                <Sparkles className="size-3" /> Most Popular
              </div>
            )}
            <h3 className="font-display text-xl font-bold">{t.name}</h3>
            <p className="text-sm text-foreground/60 mt-1">{t.desc}</p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold">{t.price}</span>
              {t.period && <span className="text-foreground/60 text-sm">{t.period}</span>}
            </div>
            <ul className="mt-6 space-y-2.5 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="size-4 text-emerald-400 mt-0.5" />
                  <span className="text-foreground/80">{f}</span>
                </li>
              ))}
            </ul>
            <button className={`mt-6 w-full ${t.highlight ? "btn-primary" : "btn-ghost"}`}>
              {t.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
