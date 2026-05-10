"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, BookOpen, Mic, Brain, Target, TrendingUp, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";

const WEEK = [
  { d: "M", v: 70 },
  { d: "T", v: 85 },
  { d: "W", v: 60 },
  { d: "T", v: 92 },
  { d: "F", v: 78 },
  { d: "S", v: 88 },
  { d: "S", v: 96 },
];

const RECOMMENDED = [
  { title: "Practice: Job Interview Intro", href: "/speaking", icon: Mic, badge: "Speaking" },
  { title: "Lesson: Past Simple Tense", href: "/grammar", icon: Brain, badge: "Grammar" },
  { title: "Word of the day: Resilient", href: "/vocabulary", icon: BookOpen, badge: "Vocabulary" },
  { title: "Pronunciation: Wednesday", href: "/pronunciation", icon: Target, badge: "Pronunciation" },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your Dashboard"
        title="Welcome back, learner 👋"
        sub="Here's your progress today. Keep your streak alive!"
      />
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 grid lg:grid-cols-3 gap-6">
        {/* main column */}
        <div className="lg:col-span-2 space-y-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Stat icon={Flame} label="Current streak" value="7" sub="days" color="from-amber-400 to-rose-500" />
            <Stat icon={Trophy} label="XP this week" value="1,240" sub="+18% vs last" color="from-fuchsia-400 to-purple-500" />
            <Stat icon={Mic} label="Speaking score" value="84" sub="/100" color="from-emerald-400 to-cyan-400" />
            <Stat icon={Brain} label="Grammar score" value="91" sub="/100" color="from-indigo-400 to-blue-500" />
          </div>

          <div className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-display text-lg font-semibold">Weekly fluency</p>
                <p className="text-xs text-foreground/60">Daily fluency score across 7 days</p>
              </div>
              <span className="chip"><TrendingUp className="size-3 text-emerald-400" /> +12%</span>
            </div>
            <div className="flex items-end gap-3 h-44">
              {WEEK.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${d.v}%` }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="flex-1 rounded-t-lg bg-gradient-to-t from-primary to-secondary relative"
                >
                  <span className="absolute -top-6 inset-x-0 text-center text-xs text-foreground/70">{d.v}</span>
                  <span className="absolute -bottom-6 inset-x-0 text-center text-xs text-foreground/50">{d.d}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass p-6">
            <p className="font-display text-lg font-semibold mb-4">Recommended for you</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {RECOMMENDED.map((r) => {
                const Icon = r.icon;
                return (
                  <Link
                    key={r.title}
                    href={r.href}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-4 hover:border-primary/40 transition flex items-center gap-3"
                  >
                    <div className="size-10 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 grid place-items-center">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{r.title}</p>
                      <p className="text-xs text-foreground/60">{r.badge}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* sidebar */}
        <aside className="space-y-5">
          <div className="glass p-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 size-40 bg-primary/30 blur-3xl rounded-full" />
            <Sparkles className="size-5 text-cyan-300" />
            <p className="mt-2 font-display text-lg font-semibold">Today's mission</p>
            <p className="text-sm text-foreground/70 mt-1">
              Speak for 2 minutes about your last weekend. Earn +50 XP and keep your streak alive.
            </p>
            <Link href="/speaking" className="btn-primary mt-4 w-full">Start mission</Link>
          </div>

          <div className="glass p-6">
            <p className="font-semibold">Achievements</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["🔥","⭐","🎯","💬","🎤","📚"].map((e) => (
                <div key={e} className="aspect-square rounded-xl bg-white/[0.04] border border-white/10 grid place-items-center text-2xl">
                  {e}
                </div>
              ))}
            </div>
            <p className="text-xs text-foreground/60 mt-3">Unlock more by maintaining your streak.</p>
          </div>

          <div className="glass p-6">
            <p className="font-semibold">Weak areas</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex justify-between"><span>Past Tense</span><span className="text-rose-300">63%</span></li>
              <li className="flex justify-between"><span>Articles (a/an/the)</span><span className="text-amber-300">71%</span></li>
              <li className="flex justify-between"><span>Pronunciation: 'th'</span><span className="text-rose-300">58%</span></li>
            </ul>
            <Link href="/grammar" className="btn-ghost mt-4 w-full !py-2 text-sm">Practice now</Link>
          </div>
        </aside>
      </div>
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: any;
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  return (
    <div className="glass p-5">
      <div className={`size-10 rounded-xl bg-gradient-to-br ${color} grid place-items-center`}>
        <Icon className="size-5 text-white" />
      </div>
      <p className="mt-3 text-xs text-foreground/60">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="font-display text-2xl font-bold">{value}</span>
        <span className="text-xs text-foreground/60">{sub}</span>
      </div>
    </div>
  );
}
