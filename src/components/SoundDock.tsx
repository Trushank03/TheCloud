import { toggleSound, useMonsoon, INTENSITY_LABEL } from "../lib/monsoon";

export function SoundDock({ visible }: { visible: boolean }) {
  const m = useMonsoon();
  return (
    <button
      onClick={toggleSound}
      aria-pressed={m.sound}
      aria-label={m.sound ? "Mute monsoon sound" : "Play monsoon sound"}
      data-cursor=""
      className="group fixed bottom-5 left-5 z-[62] flex items-center gap-4 rounded-full border border-gold/30 bg-ink/70 py-3 pl-5 pr-6 backdrop-blur-xl transition-all duration-700 hover:border-gold md:bottom-7 md:left-7"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)", pointerEvents: visible ? "auto" : "none" }}
    >
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0.2, 0.55, 0.9, 0.4, 0.7].map((d, i) => (
          <span
            key={i}
            className="h-full w-[2px] origin-bottom bg-gold"
            style={{
              animation: m.sound ? `bar ${0.9 + d}s ease-in-out ${d * -1}s infinite` : undefined,
              transform: m.sound ? undefined : "scaleY(0.25)",
              transition: "transform .6s",
            }}
          />
        ))}
      </span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[0.62rem] uppercase tracking-[0.32em] text-gold-hi">Monsoon</span>
        <span className="mt-1.5 text-[0.58rem] uppercase tracking-[0.25em] text-cream/45">
          {m.sound ? `On · ${INTENSITY_LABEL[m.intensity]}` : "Sound off"}
        </span>
      </span>
    </button>
  );
}
