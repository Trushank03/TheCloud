import { useMemo, type CSSProperties, type ReactNode } from "react";
import { useInView, useScrollProgress } from "../lib/hooks";
import { Link } from "../lib/router";
import { useEntered } from "../lib/entered";

const vars = (o: Record<string, string | number>) => o as unknown as CSSProperties;

/** Fade / rise / unblur on scroll. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, seenRaw] = useInView<HTMLDivElement>();
  const entered = useEntered();
  const seen = seenRaw && entered;
  return (
    <div ref={ref} className={`rv ${seen ? "in" : ""} ${className}`} style={{ ...vars({ "--d": `${delay}ms` }), ...style }}>
      {children}
    </div>
  );
}

/** Heading that rises word by word. `*word*` = italic gold. `\n` = line break. */
export function Title({
  text,
  as = "h2",
  className = "",
  delay = 0,
  now = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  now?: boolean;
}) {
  const [ref, seenRaw] = useInView<HTMLHeadingElement>(0.2);
  const entered = useEntered();
  const seen = seenRaw && entered;
  const Tag = as as "h2";
  const lines = text.split("\n");
  let n = 0;
  return (
    <Tag ref={ref} className={`${className} ${(seen || now) && entered ? "in" : ""}`}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(/(\*[^*]+\*)/g).map((seg, si) => {
            const it = seg.startsWith("*");
            const words = (it ? seg.slice(1, -1) : seg).split(" ").filter(Boolean);
            return words.map((w, wi) => (
              <span key={`${si}-${wi}`}>
                <span className="mask-w">
                  <span className={it ? "gold-text pr-[0.08em] italic" : ""} style={vars({ "--d": `${delay + n++ * 75}ms` })}>
                    {w}
                  </span>
                </span>{" "}
              </span>
            ));
          })}
        </span>
      ))}
    </Tag>
  );
}

export function Kicker({ children, className = "", dark = false, center = false }: { children: ReactNode; className?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={className}>
      <p className={`flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.42em] ${center ? "justify-center" : ""} ${dark ? "text-gold-lo" : "text-gold"}`}>
        <span className="h-px w-10 bg-current opacity-70" />
        {children}
      </p>
    </Reveal>
  );
}

/** Image that unveils with a clip + slow zoom, and optionally drifts with scroll. */
export function Photo({
  src,
  alt = "",
  className = "",
  delay = 0,
  parallax = 0,
  cursor,
}: {
  src: string;
  alt?: string;
  className?: string;
  delay?: number;
  parallax?: number;
  cursor?: string;
}) {
  const [ref, seenRaw] = useInView<HTMLDivElement>(0.1);
  const entered = useEntered();
  const seen = seenRaw && entered;
  const pref = useScrollProgress<HTMLImageElement>((p, el) => {
    if (parallax) el.style.transform = `translate3d(0, ${(p - 0.5) * parallax}px, 0) scale(1.18)`;
  });
  return (
    <div
      ref={ref}
      data-cursor={cursor}
      className={`img-rv relative overflow-hidden ${seen ? "in" : ""} ${className}`}
      style={vars({ "--d": `${delay}ms` })}
    >
      {parallax ? (
        <img ref={pref} src={src} alt={alt} loading="lazy" className="h-full w-full object-cover will-change-transform" style={{ transform: "scale(1.18)", transition: "none" }} />
      ) : (
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      )}
    </div>
  );
}

/** Wraps children in a scroll-driven vertical drift. */
export function Drift({ children, amount = 80, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useScrollProgress<HTMLDivElement>((p, el) => {
    el.style.transform = `translate3d(0, ${(0.5 - p) * amount}px, 0)`;
  });
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function Marquee({
  items,
  className = "",
  reverse = false,
  speed = 48,
  sep = "✦",
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  speed?: number;
  sep?: string;
}) {
  const row = (k: number) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-8 md:px-12">{t}</span>
          <span className="text-[0.5em] opacity-60">{sep}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee-track ${reverse ? "rev" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}

export function Sparkles({ count = 40, className = "" }: { count?: number; className?: string }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        l: (i * 37.7 + Math.sin(i * 12.9898) * 43758.5453 % 1 * 100 + 100) % 100,
        t: (i * 53.3 + Math.abs(Math.sin(i * 78.233) * 43758.5453) % 100) % 100,
        s: 3 + ((i * 7) % 9),
        d: (i * 0.37) % 5,
        du: 2.5 + ((i * 13) % 40) / 10,
      })),
    [count],
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {stars.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute text-gold-hi"
          style={{
            left: `${s.l}%`,
            top: `${s.t}%`,
            width: s.s * 2,
            height: s.s * 2,
            animation: `twinkle ${s.du}s ease-in-out ${s.d}s infinite`,
            opacity: 0.1,
          }}
        >
          <path d="M12 0 C12.8 8 16 11.2 24 12 C16 12.8 12.8 16 12 24 C11.2 16 8 12.8 0 12 C8 11.2 11.2 8 12 0Z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 10" className={`h-2.5 w-7 ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M0 5h26M22 1l4 4-4 4" />
    </svg>
  );
}

export function BtnLink({
  to,
  children,
  variant = "ghost",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: "ghost" | "solid" | "dark";
  className?: string;
}) {
  const v = variant === "solid" ? "btn-solid" : variant === "dark" ? "btn-dark" : "";
  return (
    <Link to={to} className={`btn ${v} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function PageHero({
  kicker,
  title,
  sub,
  image,
}: {
  kicker: string;
  title: string;
  sub: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-ink px-6 pb-20 pt-40 md:px-14">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover opacity-45" style={{ animation: "kenburns 26s ease-in-out infinite alternate" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(217,185,119,0.22),transparent_55%)]" />
      </div>
      <div className="relative mx-auto w-full max-w-[1500px]">
        <Kicker>{kicker}</Kicker>
        <Title as="h1" now text={title} className="mt-8 font-display text-[clamp(3.4rem,10vw,9.5rem)] font-light leading-[0.92] text-cream" delay={300} />
        <Reveal delay={900} className="mt-10 max-w-xl">
          <p className="text-base leading-relaxed text-cream/65 md:text-lg">{sub}</p>
        </Reveal>
      </div>
    </section>
  );
}
