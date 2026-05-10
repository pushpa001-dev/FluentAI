// Browser speech helpers — uses Web Speech API where available.

export type RecognitionHandle = {
  start: () => void;
  stop: () => void;
  isListening: () => boolean;
};

type RecognitionCallbacks = {
  onResult: (text: string, isFinal: boolean) => void;
  onError?: (err: string) => void;
  onEnd?: () => void;
};

export function createRecognition(
  callbacks: RecognitionCallbacks,
  lang = "en-US"
): RecognitionHandle | null {
  if (typeof window === "undefined") return null;
  const SR =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SR) return null;

  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = false;
  let listening = false;

  rec.onresult = (e: any) => {
    let interim = "";
    let final = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) final += t;
      else interim += t;
    }
    if (final) callbacks.onResult(final.trim(), true);
    else if (interim) callbacks.onResult(interim.trim(), false);
  };
  rec.onerror = (e: any) => callbacks.onError?.(e.error || "Speech error");
  rec.onend = () => {
    listening = false;
    callbacks.onEnd?.();
  };

  return {
    start: () => {
      try {
        listening = true;
        rec.start();
      } catch {
        listening = false;
      }
    },
    stop: () => {
      try {
        rec.stop();
      } catch {}
      listening = false;
    },
    isListening: () => listening,
  };
}

export function speak(text: string, opts: { rate?: number; lang?: string; voiceName?: string } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = opts.rate ?? 1;
  u.lang = opts.lang ?? "en-US";
  if (opts.voiceName) {
    const v = window.speechSynthesis.getVoices().find((vo) => vo.name === opts.voiceName);
    if (v) u.voice = v;
  } else {
    const v = window.speechSynthesis.getVoices().find((vo) => vo.lang === u.lang);
    if (v) u.voice = v;
  }
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function fluencyScore(transcript: string, target: string) {
  // Simple metric: word overlap ratio + length normalization
  const norm = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
  const a = new Set(norm(transcript));
  const b = norm(target);
  if (b.length === 0) return 0;
  let hit = 0;
  for (const w of b) if (a.has(w)) hit++;
  const overlap = hit / b.length;
  const lenRatio = Math.min(1, norm(transcript).length / Math.max(3, b.length));
  return Math.round(((overlap * 0.7 + lenRatio * 0.3) * 100));
}
