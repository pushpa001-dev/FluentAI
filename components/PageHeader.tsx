"use client";

import { motion } from "framer-motion";

export default function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-20 pt-10 md:pt-14 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {eyebrow && <div className="chip mb-3">{eyebrow}</div>}
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {sub && <p className="mt-2 text-foreground/70 max-w-2xl">{sub}</p>}
      </motion.div>
    </div>
  );
}
