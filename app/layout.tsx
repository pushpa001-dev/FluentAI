import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ThemeProvider from "@/components/ui/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "FluentAI — Speak English Confidently with AI",
  description:
    "Practice speaking, grammar, pronunciation, and real conversations daily with your AI English coach. Built for students, developers, freelancers, and beginners.",
  keywords: [
    "english learning",
    "ai english tutor",
    "speak english",
    "english speaking practice",
    "pronunciation",
    "grammar",
    "fluency",
    "interview english",
  ],
  openGraph: {
    title: "FluentAI — Speak English Confidently with AI",
    description:
      "Your premium AI-powered English academy. Speak, learn, and grow every day.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased bg-background text-foreground">
        <ThemeProvider>
          <div className="relative">
            {/* ambient backgrounds */}
            <div className="pointer-events-none fixed inset-0 -z-10 bg-hero-radial" />
            <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.18] bg-grid-pattern [background-size:36px_36px]" />
            <Navbar />
            <main className="relative">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
