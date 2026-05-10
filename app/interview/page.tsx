"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Phone, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const TRACKS = [
  {
    icon: Briefcase,
    title: "HR Interview",
    desc: "Tell-me-about-yourself, strengths, weaknesses, behavioral questions.",
    questions: [
      "Tell me about yourself.",
      "Why do you want this job?",
      "Where do you see yourself in 5 years?",
      "What is your biggest weakness?",
      "Describe a time you handled conflict.",
    ],
  },
  {
    icon: Code2,
    title: "Technical Interview",
    desc: "Explain your projects, code, system design, and decisions clearly.",
    questions: [
      "Walk me through your last project.",
      "Explain how the internet works (high level).",
      "How do you debug a slow API?",
      "What's the difference between SQL and NoSQL?",
      "Explain a time you optimized performance.",
    ],
  },
  {
    icon: Phone,
    title: "Freelance Client Call",
    desc: "Pitch your service, set scope, handle pricing, and follow up.",
    questions: [
      "Pitch your service in 30 seconds.",
      "How do you estimate timelines?",
      "How do you handle scope creep?",
      "Walk me through your process.",
      "Why should we hire you over others?",
    ],
  },
];

const TIPS = [
  "Pause for 2 seconds before answering — it shows confidence.",
  "Use the STAR method: Situation, Task, Action, Result.",
  "Avoid filler words: 'um', 'like', 'basically'.",
  "Speak in clear short sentences, then expand.",
  "Smile. Even on a phone call — your voice changes.",
];

export default function InterviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Interview Preparation"
        title="Land the job. Win the client."
        sub="Practice HR, technical, and freelance interviews with the AI coach. Speak. Get scored. Improve."
      />

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        {TRACKS.map((t, i) => {
          const Icon = t.icon;
          return (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass p-6"
            >
              <div className="size-11 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
                <Icon className="size-5 text-white" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{t.title}</h3>
              <p className="text-sm text-foreground/70 mt-1">{t.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                {t.questions.map((q) => (
                  <li key={q} className="flex items-start gap-2">
                    <span className="text-primary-400">›</span> {q}
                  </li>
                ))}
              </ul>
              <Link href="/chat" className="btn-primary mt-5 w-full text-sm !py-2.5">
                Practice with AI <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-20">
        <div className="glass p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-cyan-300" />
            <p className="font-display text-lg font-semibold">Coach's Top Tips</p>
          </div>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-foreground/80">
            {TIPS.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
