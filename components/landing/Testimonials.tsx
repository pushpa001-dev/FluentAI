"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { SectionHeading } from "./Features";

export default function Testimonials() {
  return (
    <section className="section">
      <SectionHeading
        eyebrow="Loved by learners"
        title="From hesitant to fluent in weeks"
        sub="Real stories from students, developers, freelancers, and professionals."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass p-5"
          >
            <Quote className="size-5 text-primary-400" />
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">"{t.quote}"</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="size-10 rounded-full bg-gradient-to-br from-primary to-secondary grid place-items-center text-sm font-bold text-white">
                {t.name.split(" ").map((p) => p[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-foreground/60">{t.role}</p>
              </div>
              <div className="ml-auto flex">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="size-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
