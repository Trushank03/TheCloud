import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY, IMG, REELS, type Cat } from "../lib/media";
import { SITE } from "../lib/site";
import { duck } from "../lib/monsoon";
import { lockScroll } from "../lib/scroll";
import { Arrow, Kicker, PageHero, Photo, Reveal, Title } from "../components/ui";

const CATS: ("All" | Cat)[] = ["All", "Hair", "Skin", "Nails", "Makeup", "Grooming", "Salon"];

/* ───────────── reel viewer (Instagram-style, vertical) ───────────── */
function ReelViewer({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (i: number) => void }) {
  const reel = REELS[index];
  const vid = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const wheelLock = useRef(false);
  const touchY = useRef(0);

  const next = useCallback(() => onChange((index + 1) % REELS.length), [index, onChange]);
  const prev = useCallback(() => onChange((index - 1 + REELS.length) % REELS.length), [index, onChange]);

  useEffect(() => {
    duck(true);
    lockScroll(true);
    return () => {
      duck(false);
      lockScroll(false);
    };
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next();
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") prev();
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  useEffect(() => {
    setProgress(0);
    setPaused(false);
    const v = vid.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }
  }, [index]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-md"
      onWheel={(e) => {
        if (wheelLock.current || Math.abs(e.deltaY) < 20) return;
        wheelLock.current = true;
        e.deltaY > 0 ? next() : prev();
        setTimeout(() => (wheelLock.current = false), 700);
      }}
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        const dy = touchY.current - e.changedTouches[0].clientY;
        if (Math.abs(dy) > 60) dy > 0 ? next() : prev();
      }}
      style={{ animation: "fade-up .6s var(--ease-cloud)" }}
    >
      <button onClick={onClose} className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-xl text-cream transition-colors hover:bg-gold hover:text-ink md:right-10 md:top-8" aria-label="Close reel">✕</button>
      <button onClick={prev} className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-gold/40 text-cream transition-colors hover:bg-gold hover:text-ink md:block md:left-[calc(50%-300px)]" aria-label="Previous reel">↑</button>
      <button onClick={next} className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-gold/40 text-cream transition-colors hover:bg-gold hover:text-ink md:block md:right-[calc(50%-300px)]" aria-label="Next reel">↓</button>

      <div className="relative h-[88vh] max-h-[900px] w-auto overflow-hidden rounded-[1.6rem] border border-gold/25 bg-ink shadow-[0_0_120px_rgba(217,185,119,0.15)]" style={{ aspectRatio: "9 / 16", maxWidth: "94vw" }}>
        {reel.src ? (
          <video
            key={reel.src}
            ref={vid}
            src={reel.src}
            poster={reel.poster}
            className="h-full w-full object-cover"
            playsInline
            loop
            muted={muted}
            onClick={toggle}
            onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
          />
        ) : (
          <div className="relative h-full w-full">
            <img src={reel.poster} alt="" className="h-full w-full object-cover opacity-50" />
            <p className="absolute inset-0 flex items-center justify-center p-10 text-center font-display text-3xl italic text-gold-hi">Your reel goes here</p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
        <div className="absolute inset-x-4 top-4 flex gap-1">
          {REELS.map((_, i) => (
            <span key={i} className="h-[2px] flex-1 overflow-hidden rounded bg-white/25">
              <span className="block h-full origin-left bg-gold-hi" style={{ transform: `scaleX(${i < index ? 1 : i === index ? progress : 0})` }} />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-5 bottom-6">
          <p className="text-[0.6rem] uppercase tracking-[0.35em] text-gold">{reel.tag}</p>
          <p className="mt-1 font-display text-3xl italic text-cream">{reel.title}</p>
          <p className="mt-1 text-xs text-cream/55">{SITE.handle}</p>
        </div>
        <button onClick={() => setMuted((m) => !m)} className="absolute bottom-6 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-xs text-cream backdrop-blur" aria-label="Toggle reel sound">
          {muted ? "🔇" : "🔊"}
        </button>
        {paused && <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-6xl text-white/80">❚❚</div>}
      </div>
    </div>
  );
}

/* ───────────── lightbox ───────────── */
function Lightbox({ items, index, onClose, onChange }: { items: typeof GALLERY; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const it = items[index];
  const next = useCallback(() => onChange((index + 1) % items.length), [index, items.length, onChange]);
  const prev = useCallback(() => onChange((index - 1 + items.length) % items.length), [index, items.length, onChange]);
  useEffect(() => {
    lockScroll(true);
    return () => lockScroll(false);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [next, prev, onClose]);
  return (
    <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md md:p-10" style={{ animation: "fade-up .6s var(--ease-cloud)" }} onClick={onClose}>
      <button className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-xl text-cream hover:bg-gold hover:text-ink md:right-10 md:top-8" aria-label="Close">✕</button>
      <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 text-cream hover:bg-gold hover:text-ink md:left-10" aria-label="Previous">←</button>
      <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 text-cream hover:bg-gold hover:text-ink md:right-10" aria-label="Next">→</button>
      <img key={it.src} src={it.src} alt={it.title} onClick={(e) => e.stopPropagation()} className="max-h-[78vh] max-w-full object-contain shadow-[0_0_100px_rgba(217,185,119,0.12)]" style={{ animation: "fade-up .8s var(--ease-cloud)" }} />
      <div className="mt-6 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="text-[0.62rem] uppercase tracking-[0.4em] text-gold">{it.cat} · {index + 1} / {items.length}</p>
        <p className="mt-2 font-display text-3xl italic text-cream">{it.title}</p>
      </div>
    </div>
  );
}

/* ───────────── page ───────────── */
export default function Gallery() {
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [reel, setReel] = useState<number | null>(null);
  const [lb, setLb] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const items = cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat);

  const scrollRail = (dir: number) => rail.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <>
      <PageHero
        kicker="Photographs & reels"
        title={"The *gallery*"}
        sub="Moments from the chairs: colour, curls, glowing hands and quiet mornings before the big day."
        image={IMG.interiorE}
      />

      {/* REELS */}
      <section className="relative overflow-hidden bg-ink px-0 py-24 md:py-36">
        <div className="lamp left-1/4 top-10 h-[50vh] w-[50vh] bg-gold/10" />
        <div className="mx-auto max-w-[1700px]">
          <div className="flex flex-col justify-between gap-8 px-6 md:flex-row md:items-end md:px-14">
            <div>
              <Kicker>Reels</Kicker>
              <Title text={"Watch it *happen*"} className="mt-6 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98]" />
            </div>
            <div className="flex items-center gap-4">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-u mr-4 hidden text-[0.68rem] uppercase tracking-[0.3em] text-gold-hi md:block">More on Instagram ↗</a>
              <button onClick={() => scrollRail(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 transition-colors hover:bg-gold hover:text-ink" aria-label="Scroll left">←</button>
              <button onClick={() => scrollRail(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 transition-colors hover:bg-gold hover:text-ink" aria-label="Scroll right">→</button>
            </div>
          </div>

          <div ref={rail} className="hide-scroll mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 md:gap-7 md:px-14">
            {REELS.map((r, i) => (
              <Reveal key={i} delay={i * 90} className="snap-start">
                <button onClick={() => setReel(i)} data-cursor="Play" className="group relative block aspect-[9/16] w-[62vw] max-w-[320px] overflow-hidden rounded-[1.4rem] border border-gold/20 text-left transition-all duration-700 hover:-translate-y-3 hover:border-gold md:w-[300px]">
                  <img src={r.poster} alt={r.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[var(--ease-cloud)] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[0.55rem] uppercase tracking-[0.3em] text-cream backdrop-blur">{r.tag}</span>
                  <span className="absolute right-4 top-4 text-xs text-cream/70">0{i + 1}</span>
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/20 pl-1 text-xl text-cream opacity-80 backdrop-blur transition-all duration-700 group-hover:scale-125 group-hover:bg-gold group-hover:text-ink group-hover:opacity-100">▶</span>
                  <span className="absolute inset-x-4 bottom-5">
                    <span className="block font-display text-2xl italic leading-tight text-cream">{r.title}</span>
                    <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.3em] text-gold">{SITE.handle}</span>
                  </span>
                </button>
              </Reveal>
            ))}
            <a href={SITE.instagram} target="_blank" rel="noreferrer" className="group flex aspect-[9/16] w-[62vw] max-w-[320px] shrink-0 snap-start flex-col items-center justify-center gap-5 rounded-[1.4rem] border border-dashed border-gold/30 p-8 text-center transition-colors hover:border-gold md:w-[300px]">
              <span className="font-display text-4xl italic text-gold-hi">More reels</span>
              <span className="text-xs uppercase tracking-[0.3em] text-cream/50">on Instagram</span>
              <Arrow className="text-gold transition-transform duration-500 group-hover:translate-x-3" />
            </a>
          </div>
        </div>
      </section>

      {/* PHOTOS */}
      <section className="relative bg-cream px-4 py-24 text-ink md:px-14 md:py-36">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-8 px-2 md:flex-row md:items-end">
            <div>
              <Kicker dark>Stills</Kicker>
              <Title text={"A look *inside*"} className="mt-6 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.22em] transition-all duration-500 ${cat === c ? "border-ink bg-ink text-gold-hi" : "border-ink/25 text-ink/65 hover:border-ink hover:text-ink"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div key={cat} className="mt-14 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
            {items.map((g, i) => (
              <button key={g.src} onClick={() => setLb(i)} className="group relative mb-3 block w-full break-inside-avoid overflow-hidden md:mb-5" data-cursor="View">
                <Photo src={g.src} alt={g.title} delay={(i % 4) * 100} className={`w-full ${g.ratio === "wide" ? "aspect-[4/3]" : g.ratio === "square" ? "aspect-square" : "aspect-[4/5]"}`} />
                <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="text-left">
                    <span className="block text-[0.55rem] uppercase tracking-[0.3em] text-gold-hi">{g.cat}</span>
                    <span className="font-display text-xl italic text-cream">{g.title}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {reel !== null && <ReelViewer index={reel} onClose={() => setReel(null)} onChange={setReel} />}
      {lb !== null && <Lightbox items={items} index={lb} onClose={() => setLb(null)} onChange={setLb} />}
    </>
  );
}
