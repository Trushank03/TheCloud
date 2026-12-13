import { useEffect, useState } from "react";
import { Link, useRoute } from "../lib/router";
import { NAV, SITE } from "../lib/site";
import { IMG } from "../lib/media";
import { lockScroll } from "../lib/scroll";
import { Logo } from "./Logo";

const PREVIEW: Record<string, string> = {
  "/": IMG.heroNight,
  "/services": IMG.hair1,
  "/offers": IMG.interiorD,
  "/gallery": IMG.nails1,
  "/about": IMG.interiorB,
  "/book": IMG.makeup3,
};

export function Nav({ visible }: { visible: boolean }) {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string>(path);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      setHidden(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] transition-all duration-700 ease-[var(--ease-cloud)]"
        style={{
          transform: !visible || (hidden && !open) ? "translateY(-110%)" : "none",
          background: solid ? "rgba(11,9,7,0.72)" : "transparent",
          backdropFilter: solid ? "blur(18px)" : "none",
          borderBottom: solid ? "1px solid rgba(217,185,119,0.12)" : "1px solid transparent",
        }}
      >
        <div className="mx-auto grid max-w-[1700px] grid-cols-[1.45fr_auto_1fr] items-center px-5 py-4 md:px-12 md:py-5 xl:grid-cols-[1fr_auto_1fr]">
          <div className="justify-self-start">
            <button onClick={() => setOpen(true)} className="group flex items-center gap-4 text-cream md:hidden" aria-label="Open menu">
              <span className="flex w-8 flex-col gap-[7px]">
                <span className="h-px w-full bg-gold transition-all duration-500 group-hover:w-5" />
                <span className="h-px w-full bg-gold" />
                <span className="h-px w-full bg-gold transition-all duration-500 group-hover:w-6" />
              </span>
            </button>
            <nav className="hidden items-center gap-4 md:flex lg:gap-5 xl:gap-6">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`whitespace-nowrap text-[0.74rem] uppercase tracking-[0.18em] transition-colors duration-500 ${path === n.to ? "text-gold-hi" : "text-cream/90 hover:text-gold"}`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link to="/" className="justify-self-center text-gold-hi" aria-label="The Cloud Family Salon — home">
            <Logo size="sm" />
          </Link>

          <div className="flex items-center gap-6 justify-self-end">
            <a href={SITE.phoneHref} className="link-u hidden text-[0.68rem] uppercase tracking-[0.3em] text-cream/70 xl:block">
              {SITE.phone}
            </a>
            <Link
              to="/book"
              className="border border-gold/60 px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.3em] text-gold-hi transition-all duration-500 hover:bg-gold hover:text-ink md:px-6 md:text-[0.68rem]"
            >
              Reserve
            </Link>
          </div>
        </div>
      </header>

      {/* full-screen menu */}
      <div
        className="fixed inset-0 z-[75] bg-ink"
        style={{
          clipPath: open ? "circle(150% at 40px 40px)" : "circle(0px at 40px 40px)",
          transition: "clip-path 1.2s cubic-bezier(0.65,0,0.35,1)",
          pointerEvents: open ? "auto" : "none",
        }}
        aria-hidden={!open}
      >
        <div className="lamp -left-20 top-1/3 h-[50vh] w-[50vh] bg-gold/20" style={{ animation: "lamp-a 16s ease-in-out infinite" }} />
        {open && (
          <div className="absolute inset-0 hidden lg:block">
            {NAV.map((n) => (
              <img
                key={n.to}
                src={PREVIEW[n.to]}
                alt=""
                className="absolute right-0 top-0 h-full w-[42%] object-cover transition-all duration-[1200ms] ease-[var(--ease-cloud)]"
                style={{ opacity: hover === n.to ? 0.55 : 0, transform: hover === n.to ? "scale(1)" : "scale(1.12)" }}
              />
            ))}
            <div className="absolute right-0 top-0 h-full w-[42%] bg-gradient-to-r from-ink via-ink/30 to-ink/40" />
          </div>
        )}

        <div className="relative flex h-full flex-col px-5 py-4 md:px-12 md:py-5">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <button onClick={() => setOpen(false)} className="group flex items-center gap-4 justify-self-start text-cream" aria-label="Close menu">
              <span className="relative block h-8 w-8">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-gold transition-transform duration-500 group-hover:rotate-[135deg]" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-gold transition-transform duration-500 group-hover:-rotate-[135deg]" />
              </span>
              <span className="hidden text-[0.68rem] uppercase tracking-[0.35em] md:block">Close</span>
            </button>
            <span className="text-gold-hi">
              <Logo size="sm" />
            </span>
            <span />
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 md:gap-2" onMouseLeave={() => setHover(path)}>
            {NAV.map((n, i) => (
              <Link
                key={n.to}
                to={n.to}
                onMouseEnter={() => setHover(n.to)}
                className="group flex items-baseline gap-5 overflow-hidden py-1 md:gap-8"
              >
                <span
                  className="w-8 text-xs tracking-[0.3em] text-gold/60"
                  style={{ opacity: open ? 1 : 0, transition: `opacity 1s ${0.5 + i * 0.08}s` }}
                >
                  0{i + 1}
                </span>
                <span
                  className={`block font-display text-[clamp(2.4rem,7vw,6rem)] font-light leading-[1.05] transition-all duration-700 group-hover:translate-x-4 group-hover:italic group-hover:text-gold-hi ${
                    path === n.to ? "text-gold" : "text-cream"
                  }`}
                  style={{
                    transform: open ? undefined : "translateY(110%)",
                    transition: `transform 1.2s var(--ease-cloud) ${0.45 + i * 0.08}s, color .6s, font-style .6s`,
                  }}
                >
                  {n.label}
                </span>
                <span className="hidden text-[0.65rem] uppercase tracking-[0.3em] text-cream/35 opacity-0 transition-opacity duration-500 group-hover:opacity-100 xl:block">
                  {n.sub}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col justify-between gap-5 border-t border-gold/15 pt-6 text-xs text-cream/55 md:flex-row md:items-end">
            <div className="space-y-1 leading-relaxed">
              {SITE.address.slice(0, 2).map((l) => (
                <p key={l}>{l}</p>
              ))}
              <p className="text-gold/80">{SITE.hours}</p>
            </div>
            <div className="flex gap-8 uppercase tracking-[0.3em]">
              <a href={SITE.phoneHref} className="link-u">Call</a>
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-u">Instagram</a>
              <a href={SITE.mapsLink} target="_blank" rel="noreferrer" className="link-u">Directions</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
