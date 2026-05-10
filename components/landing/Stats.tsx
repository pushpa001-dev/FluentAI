"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";

export default function Stats() {
  return (
    <section className="px-4 sm:px-6 md:px-10 lg:px-20 py-10">
      <div className="glass p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="text-center"
          >
            <div className="font-display text-2xl md:text-3xl font-bold gradient-text">{s.value}</div>
            <div className="mt-1 text-xs md:text-sm text-foreground/60">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
