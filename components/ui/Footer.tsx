import Link from "next/link";
import { Sparkles, Twitter, Github, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Sparkles className="size-5 text-white" />
            </div>
            <span className="font-display text-lg font-bold">
              Fluent<span className="gradient-text">AI</span>
            </span>
          </Link>
          <p className="mt-3 text-sm text-foreground/60 max-w-xs">
            Your AI English coach. Speak fluently, build confidence, and master real-world communication.
          </p>
          <div className="mt-4 flex items-center gap-3 text-foreground/50">
            <Twitter className="size-4 hover:text-foreground transition" />
            <Github className="size-4 hover:text-foreground transition" />
            <Linkedin className="size-4 hover:text-foreground transition" />
            <Youtube className="size-4 hover:text-foreground transition" />
          </div>
        </div>

        <FooterCol
          title="Learn"
          items={[
            ["AI Tutor", "/chat"],
            ["Speaking Practice", "/speaking"],
            ["Pronunciation Lab", "/pronunciation"],
            ["Vocabulary", "/vocabulary"],
            ["Grammar Master", "/grammar"],
          ]}
        />
        <FooterCol
          title="Tracks"
          items={[
            ["Roadmap", "/roadmap"],
            ["For Developers", "/developers"],
            ["Interview Prep", "/interview"],
            ["Dashboard", "/dashboard"],
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            ["About", "/"],
            ["Pricing", "/#pricing"],
            ["FAQ", "/#faq"],
            ["Contact", "/"],
          ]}
        />
      </div>
      <div className="border-t border-white/5 px-4 sm:px-6 md:px-10 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/50">
        <p>© {new Date().getFullYear()} FluentAI. Crafted for confident English speakers.</p>
        <p>Built with Next.js • Tailwind • Framer Motion</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-foreground/60">
        {items.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="hover:text-foreground transition">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
