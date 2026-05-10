"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/data";

export default function Features() {
  return (
    <section id="features" className="section">
      <SectionHeading
        eyebrow="Why FluentAI"
        title="Everything you need to speak English fluently"
        sub="A premium, beginner-friendly platform that combines AI tutoring, voice practice, and real-world communication."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass p-6 group hover:border-white/20 transition"
            >
              <div className={`size-12 rounded-2xl bg-gradient-to-br ${f.color} grid place-items-center shadow-lg shadow-primary/20`}>
                <Icon className="size-6 text-white" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl mb-10 ${alignCls}`}>
      {eyebrow && <div className="chip mb-3">{eyebrow}</div>}
      <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      {sub && <p className="mt-3 text-foreground/70">{sub}</p>}
    </div>
  );
}
