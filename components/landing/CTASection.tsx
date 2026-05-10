"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden glass-strong p-8 md:p-14 text-center"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30" />
        <div className="absolute -top-20 -left-20 size-72 bg-primary/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 size-80 bg-accent/30 rounded-full blur-3xl" />

        <div className="chip mx-auto"><Sparkles className="size-3 text-cyan-300" /> Your fluency journey starts today</div>
        <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold">
          Speak <span className="gradient-text">confidently</span>. Every. Day.
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-foreground/70">
          Join thousands of learners practicing with FluentAI. 15 minutes a day is all you need.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/chat" className="btn-primary">
            Start Free <ArrowRight className="size-4" />
          </Link>
          <Link href="/roadmap" className="btn-ghost">View Roadmap</Link>
        </div>
      </motion.div>
    </section>
  );
}
