"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, Mail, Mic, Presentation, Users, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { speak } from "@/lib/speech";

const SCENARIOS = [
  {
    icon: Mail,
    title: "Client Emails",
    desc: "Write clear, polite emails that get responses.",
    samples: [
      "Hi Sarah, I hope you're well. I wanted to share a quick update on the dashboard project — we've completed the auth flow and will start UI polish tomorrow.",
      "Thanks for the feedback. I'll address the chart issue today and push a fix by EOD.",
    ],
  },
  {
    icon: Presentation,
    title: "Project Demos",
    desc: "Explain your features confidently in standups and demos.",
    samples: [
      "This week I shipped the search feature. It's now 40% faster and handles typos.",
      "I'd like to walk you through the new onboarding flow — it's three short steps.",
    ],
  },
  {
    icon: Users,
    title: "Client Calls",
    desc: "Handle scope, deadlines and feedback like a pro.",
    samples: [
      "Could you walk me through your priorities so I can scope the work accurately?",
      "Just to confirm — you'd like the homepage delivered by next Friday?",
    ],
  },
  {
    icon: Mic,
    title: "Freelance Pitches",
    desc: "Pitch your services with confidence and clarity.",
    samples: [
      "I help SaaS startups ship faster with high-quality React frontends. Here's a 60-second look at my recent work.",
      "I focus on three things: speed, clarity, and zero surprises in the timeline.",
    ],
  },
];

const PHRASES = [
  "Could you clarify what you mean by …?",
  "Just to make sure I understand — you'd like …",
  "I'll look into it and get back to you by EOD.",
  "Let me share my screen so I can walk you through it.",
  "Sorry, I missed that. Could you repeat?",
  "That's a great question. Let me think for a second.",
  "I'd love to hear your feedback before I continue.",
];

export default function DevelopersPage() {
  return (
    <>
      <PageHeader
        eyebrow="English for Developers"
        title="Speak fluently with clients, teams, and recruiters"
        sub="Real-world communication for software developers, designers, and freelancers."
      />
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid md:grid-cols-2 gap-5">
        {SCENARIOS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass p-6"
            >
              <div className="flex items-start gap-3">
                <div className="size-11 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
                  <Icon className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm text-foreground/70">{s.desc}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {s.samples.map((q) => (
                  <div key={q} className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-sm flex items-start gap-2">
                    <p className="flex-1">{q}</p>
                    <button
                      onClick={() => speak(q)}
                      className="text-foreground/60 hover:text-foreground text-xs underline underline-offset-2"
                    >
                      Listen
                    </button>
                  </div>
                ))}
              </div>
              <Link href="/chat" className="btn-primary mt-4 w-full text-sm !py-2.5">
                Practice with AI <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-20">
        <div className="glass p-6">
          <div className="flex items-center gap-2">
            <Code2 className="size-5 text-cyan-300" />
            <h3 className="font-display text-lg font-semibold">Power phrases for developers</h3>
          </div>
          <div className="mt-4 grid sm:grid-cols-2 gap-2">
            {PHRASES.map((p) => (
              <button
                key={p}
                onClick={() => speak(p)}
                className="text-left rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm hover:border-primary/40 transition"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
