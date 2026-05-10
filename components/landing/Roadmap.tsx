"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { LEVELS } from "@/lib/data";
import { SectionHeading } from "./Features";

export default function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <SectionHeading
        eyebrow="Learning Roadmap"
        title="Your path from Beginner to Professional"
        sub="A guided journey across 5 levels — vocabulary, grammar, speaking, listening, writing, and pronunciation."
      />

      <div className="relative">
        <div className="hidden md:block absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="grid md:grid-cols-5 gap-4">
          {LEVELS.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`glass p-5 bg-gradient-to-b ${l.color}`}
            >
              <div className="flex items-center justify-between">
                <span className="chip">Level {i + 1}</span>
                <span className="size-7 rounded-full bg-white/10 grid place-items-center text-xs font-bold">{i + 1}</span>
              </div>
              <h3 className="mt-3 font-display font-semibold text-lg">{l.name}</h3>
              <p className="text-xs text-foreground/60">{l.tag}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {l.goals.map((g) => (
                  <li key={g} className="flex items-start gap-2">
                    <Check className="size-4 text-emerald-400 mt-0.5" />
                    <span className="text-foreground/80">{g}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
