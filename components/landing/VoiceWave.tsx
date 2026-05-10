export default function VoiceWave({ active = true }: { active?: boolean }) {
  return (
    <div className="flex items-center h-7" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="wave-bar"
          style={{
            animationPlayState: active ? "running" : "paused",
            animationDelay: `${i * 0.08}s`,
            height: `${10 + ((i * 7) % 22)}px`,
          }}
        />
      ))}
    </div>
  );
}
