"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Send, Volume2, Sparkles, RotateCw } from "lucide-react";
import { tutorReply, correctSentence } from "@/lib/grammar";
import { createRecognition, speak, stopSpeaking } from "@/lib/speech";
import VoiceWave from "@/components/landing/VoiceWave";

type Msg = { role: "user" | "bot"; text: string };
type Mode = "casual" | "beginner" | "professional" | "interview";

const MODES: { id: Mode; label: string; emoji: string; desc: string }[] = [
  { id: "casual", label: "Casual", emoji: "☕", desc: "Friendly daily talk" },
  { id: "beginner", label: "Beginner", emoji: "🌱", desc: "Simple words, slow pace" },
  { id: "professional", label: "Professional", emoji: "💼", desc: "Office English" },
  { id: "interview", label: "Interview", emoji: "🎤", desc: "Mock interview practice" },
];

export default function ChatPage() {
  const [mode, setMode] = useState<Mode>("casual");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hi there! 👋 I'm your AI English coach. Type a sentence or tap the mic and start speaking. I'll listen, correct mistakes gently, and help you sound natural. Pick a mode to get started!",
    },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recRef = useRef<ReturnType<typeof createRecognition>>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rec = createRecognition({
      onResult: (text, isFinal) => {
        setInput(text);
        if (isFinal) {
          send(text);
        }
      },
      onEnd: () => setListening(false),
      onError: () => setListening(false),
    });
    if (!rec) setSupported(false);
    recRef.current = rec;
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  function send(text: string) {
    const t = text.trim();
    if (!t) return;
    const reply = tutorReply(t, mode);
    setMsgs((m) => [...m, { role: "user", text: t }, { role: "bot", text: reply }]);
    setInput("");
    // speak the corrected sentence portion
    const c = correctSentence(t);
    setTimeout(() => speak(c.corrected, { rate: mode === "beginner" ? 0.9 : 1 }), 300);
  }

  function toggleMic() {
    if (!recRef.current) return;
    if (listening) {
      recRef.current.stop();
      setListening(false);
    } else {
      stopSpeaking();
      setInput("");
      recRef.current.start();
      setListening(true);
    }
  }

  function reset() {
    stopSpeaking();
    setMsgs([{ role: "bot", text: "Fresh start! Send me your first sentence in English." }]);
  }

  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-10 grid lg:grid-cols-4 gap-6">
      {/* sidebar */}
      <aside className="lg:col-span-1 space-y-4">
        <div className="glass p-5">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Sparkles className="size-5 text-white" />
            </div>
            <div>
              <p className="font-semibold">FluentAI Coach</p>
              <p className="text-xs text-foreground/60">Your patient AI tutor</p>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-xs uppercase tracking-wider text-foreground/50 mb-2">Mode</p>
            <div className="grid grid-cols-2 gap-2">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`text-left p-3 rounded-xl border transition ${
                    mode === m.id
                      ? "bg-gradient-to-br from-primary/30 to-secondary/30 border-primary/40"
                      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="text-lg">{m.emoji}</div>
                  <div className="text-sm font-semibold">{m.label}</div>
                  <div className="text-[11px] text-foreground/60">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button onClick={reset} className="mt-5 btn-ghost w-full !py-2 text-sm">
            <RotateCw className="size-3.5" /> New conversation
          </button>
        </div>

        <div className="glass p-5">
          <p className="text-sm font-semibold mb-3">Tips</p>
          <ul className="text-xs text-foreground/70 space-y-2">
            <li>• It's okay to make mistakes — that's how you learn.</li>
            <li>• Try to answer in full sentences.</li>
            <li>• Use the 🔊 button to hear the correct version.</li>
            <li>• Mic works on Chrome, Edge, Safari (latest).</li>
          </ul>
        </div>
      </aside>

      {/* chat */}
      <section className="lg:col-span-3 glass p-4 sm:p-6 flex flex-col h-[78vh]">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 pr-1">
          <AnimatePresence initial={false}>
            {msgs.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`group max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg ${
                    m.role === "user"
                      ? "bg-gradient-to-br from-primary to-secondary text-white shadow-primary/20"
                      : "bg-white/[0.05] border border-white/10"
                  }`}
                >
                  {m.text}
                  {m.role === "bot" && (
                    <button
                      onClick={() => speak(m.text)}
                      className="opacity-70 hover:opacity-100 ml-2 inline-flex items-center"
                      aria-label="Play audio"
                    >
                      <Volume2 className="size-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {listening && (
            <div className="flex items-center gap-3 text-xs text-foreground/70 px-2">
              <VoiceWave />
              <span>Listening… speak naturally</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={toggleMic}
            disabled={!supported}
            className={`size-12 rounded-xl grid place-items-center transition ${
              listening
                ? "bg-rose-500 shadow-lg shadow-rose-500/30"
                : "bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30"
            } ${!supported ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}`}
            aria-label="Mic"
            title={supported ? "Tap to speak" : "Speech recognition not supported in this browser"}
          >
            {listening ? <MicOff className="size-5 text-white" /> : <Mic className="size-5 text-white" />}
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder={listening ? "Listening…" : "Type a sentence in English…"}
            className="flex-1 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60"
          />
          <button onClick={() => send(input)} className="btn-primary !px-4 !py-3" aria-label="Send">
            <Send className="size-4" />
          </button>
        </div>
        {!supported && (
          <p className="mt-2 text-xs text-amber-400">
            Voice input is not supported in this browser. You can still chat by typing.
          </p>
        )}
      </section>
    </div>
  );
}
