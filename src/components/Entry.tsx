import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SITE } from "../lib/site";
import { Sparkles } from "./ui";

/** The first thing a guest sees: the cloud draws itself, then an iris opens onto the salon. */
export function Entry({ onEnter }: { onEnter: (sound: boolean) => void }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  const enter = (sound: boolean) => {
    if (leaving) return;
    setLeaving(true);
    onEnter(sound);
    window.setTimeout(() => setGone(true), 2100);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => enter(false), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      style={{
        clipPath: leaving ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)",
        transition: "clip-path 1.9s cubic-bezier(0.65,0,0.35,1) 0.25s",
      }}
    >
      <div className="lamp left-[10%] top-[8%] h-[46vh] w-[46vh] bg-gold/25" style={{ animation: "lamp-a 14s ease-in-out infinite" }} />
      <div className="lamp bottom-[6%] right-[8%] h-[52vh] w-[52vh] bg-caramel/25" style={{ animation: "lamp-b 17s ease-in-out infinite" }} />
      <Sparkles count={28} />

      <div
        className="relative z-10 flex flex-col items-center px-6 text-center"
        style={{ opacity: leaving ? 0 : 1, transform: leaving ? "scale(0.94)" : "none", transition: "all 1s var(--ease-cloud)" }}
      >
        <Logo size="lg" animate />
        <p
          className="mt-10 font-deva text-lg text-gold/80 opacity-0 md:text-xl"
          style={{ animation: "fade-up 1.4s var(--ease-cloud) 1.6s forwards" }}
        >
          {SITE.marathi}
        </p>
        <p
          className="mt-3 font-display text-2xl italic text-cream/80 opacity-0 md:text-3xl"
          style={{ animation: "fade-up 1.4s var(--ease-cloud) 1.9s forwards" }}
        >
          {SITE.tagline}
        </p>

        <p
          className="mt-8 text-[0.65rem] uppercase tracking-[0.4em] text-cream/35 opacity-0"
          style={{ animation: "fade-up 1.4s var(--ease-cloud) 2.8s forwards" }}
        >
          Best with headphones · rain falls softly
        </p>
      </div>
    </div>
  );
}
