import { Link } from "../lib/router";
import { NAV, SITE } from "../lib/site";
import { scrollToTop } from "../lib/scroll";
import { Logo } from "./Logo";
import { Drift, Reveal } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-2 px-6 pb-10 pt-28 md:px-14">
      <div className="lamp -bottom-40 left-1/2 h-[60vh] w-[70vw] -translate-x-1/2 bg-gold/15" />
      <Drift amount={120} className="pointer-events-none absolute inset-x-0 top-6 select-none text-center">
        <span className="text-outline font-display text-[clamp(8rem,32vw,34rem)] font-light italic leading-none opacity-40">Cloud</span>
      </Drift>

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <Logo size="md" className="items-start" />
            <p className="mt-8 max-w-xs font-display text-2xl italic leading-snug text-cream/75">
              {SITE.tagline}. A premium family salon in the heart of Ghansoli.
            </p>
          </Reveal>

          <Reveal delay={100} className="md:col-span-3">
            <h4 className="mb-6 text-[0.65rem] uppercase tracking-[0.4em] text-gold">Visit</h4>
            <address className="space-y-1 text-sm not-italic leading-relaxed text-cream/65">
              {SITE.address.map((l) => (
                <p key={l}>{l}</p>
              ))}
              <p className="pt-2 text-cream/40">{SITE.landmark}</p>
              <p className="text-cream/40">Plus code · {SITE.plus}</p>
            </address>
            <p className="mt-5 text-sm text-gold-hi">{SITE.hours}</p>
          </Reveal>

          <Reveal delay={200} className="md:col-span-2">
            <h4 className="mb-6 text-[0.65rem] uppercase tracking-[0.4em] text-gold">Explore</h4>
            <ul className="space-y-3 text-sm text-cream/65">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-u transition-colors hover:text-gold-hi">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={300} className="md:col-span-3">
            <h4 className="mb-6 text-[0.65rem] uppercase tracking-[0.4em] text-gold">Say hello</h4>
            <a href={SITE.phoneHref} className="font-display text-3xl text-cream transition-colors hover:text-gold-hi">
              {SITE.phone}
            </a>
            <p className="mt-4 text-sm text-cream/50">DM us on Instagram to book your slot.</p>
            <a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-u mt-3 inline-block text-sm text-gold-hi">
              {SITE.handle} ↗
            </a>
            <div className="mt-8 flex gap-3">
              <a href={`https://wa.me/${SITE.wa}`} target="_blank" rel="noreferrer" className="chip">WhatsApp</a>
              <a href={SITE.mapsLink} target="_blank" rel="noreferrer" className="chip">Directions</a>
            </div>
          </Reveal>
        </div>

        <div className="hairline mt-24" />
        <div className="mt-8 flex flex-col items-center justify-between gap-5 text-[0.65rem] uppercase tracking-[0.3em] text-cream/35 md:flex-row">
          <p>© {new Date().getFullYear()} The Cloud Family Salon · Ghansoli, Navi Mumbai</p>
          <button onClick={scrollToTop} className="group flex items-center gap-3 transition-colors hover:text-gold-hi">
            Back to the clouds
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 transition-transform duration-500 group-hover:-translate-y-1">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
