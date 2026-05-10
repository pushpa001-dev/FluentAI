"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MODULES } from "@/lib/data";
import { SectionHeading } from "./Features";

export default function Modules() {
  return (
    <section id="modules" className="section">
      <SectionHeading
        eyebrow="Practice Modules"
        title="Pick a module and start learning"
        sub="Each module is interactive, visual, and built around real-world communication."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MODULES.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
            >
              <Link
                href={m.href}
                className="block glass p-5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition group"
              >
                <div className="flex items-start justify-between">
                  <div className="size-11 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 border border-white/10 grid place-items-center">
                    <Icon className="size-5 text-foreground" />
                  </div>
                  {m.badge && <span className="chip">{m.badge}</span>}
                </div>
                <h3 className="mt-4 font-semibold">{m.title}</h3>
                <p className="mt-1 text-sm text-foreground/60">{m.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm text-primary-400 group-hover:gap-2 transition-all">
                  Open <ArrowUpRight className="size-4" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
