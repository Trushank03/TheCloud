import { IMG } from "../lib/media";
import { OFFERS, SITE } from "../lib/site";
import { clearPicks, togglePick, usePicked } from "../lib/store";
import { CloudMark } from "../components/Logo";
import { Link } from "../lib/router";
import { Arrow, Kicker, Reveal, Sparkles, Title } from "../components/ui";

const fmt = (n: number) => n.toLocaleString("en-IN");

export default function Offers() {
  const picked = usePicked();
  const chosen = OFFERS.filter((o) => picked.includes(o.id));
  const total = chosen.reduce((a, o) => a + (o.price || 0), 0);

  return (
    <>
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-black px-6 pb-20 pt-40 text-center">
        <img src={IMG.interiorD} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" style={{ animation: "kenburns 30s ease-in-out infinite alternate" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(217,185,119,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        <Sparkles count={90} />
        <div className="relative">
          <Reveal className="mx-auto w-fit text-gold-hi" style={{ animation: "float-y 7s ease-in-out infinite" }}>
            <CloudMark className="h-24 w-auto md:h-32" stroke={1.1} />
          </Reveal>
          <p className="mt-8 text-[0.7rem] uppercase tracking-[0.6em] text-cream/70">The Cloud Family Salon · Where style begins</p>
          <Title as="h1" now delay={300} text={"Festival\n*Offers*"} className="mt-6 font-display text-[clamp(4rem,14vw,13rem)] font-light leading-[0.88]" />
          <Reveal delay={1000} className="mx-auto mt-10 max-w-md">
            <p className="text-sm leading-relaxed text-cream/60">
              Pick the ones you love, add them to your booking and we'll have your chair ready.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black px-6 pb-40 pt-10 md:px-14">
        <div className="mx-auto max-w-[1300px]">
          <Kicker>Pick your treats</Kicker>
          <div className="mt-12">
            {OFFERS.map((o, i) => {
              const on = picked.includes(o.id);
              return (
                <Reveal key={o.id} delay={(i % 3) * 60}>
                  <button
                    onClick={() => togglePick(o.id)}
                    aria-pressed={on}
                    data-cursor={on ? "Added" : "Add"}
                    className={`group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 overflow-hidden border-t px-2 py-8 text-left transition-all duration-700 md:gap-12 md:px-6 md:py-10 ${
                      on ? "border-gold bg-gold/[0.06]" : "border-gold/15 hover:bg-gold/[0.04]"
                    }`}
                  >
                    <span className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-gold/10 to-transparent opacity-0 group-hover:opacity-100" style={{ animation: "sheen 1.8s var(--ease-cloud)" }} />
                    <span className="font-display text-xl italic text-gold/60 md:text-3xl">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-display text-2xl leading-tight text-cream transition-all duration-500 group-hover:translate-x-2 md:text-4xl">{o.title}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-cream/45">
                        {o.note}
                        {o.badge && <span className="rounded-full border border-gold/50 px-3 py-1 text-gold">{o.badge}</span>}
                      </span>
                    </span>
                    <span className="flex items-center gap-5 md:gap-8">
                      <span className="text-right font-display text-gold-hi">
                        {o.price ? (
                          <span className="text-4xl md:text-6xl">
                            <span className="mr-1 align-top text-lg text-gold/60 md:text-2xl">₹</span>
                            {fmt(o.price)}
                          </span>
                        ) : (
                          <span className="text-3xl italic md:text-5xl">20% off</span>
                        )}
                      </span>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-500 ${on ? "rotate-45 border-gold bg-gold text-ink" : "border-gold/40 text-gold"}`}>+</span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
            <div className="border-t border-gold/15" />
          </div>

          <Reveal className="mt-20 text-center">
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-cream/35">
              Offers as announced by the salon. Please confirm availability while booking. Booking {SITE.phone} · {SITE.address[1].replace("Plot 17, ", "")}
            </p>
          </Reveal>
        </div>

        {/* floating basket */}
        <div
          className="fixed inset-x-4 bottom-24 z-[55] mx-auto max-w-xl transition-all duration-700 ease-[var(--ease-cloud)] md:bottom-8"
          style={{ transform: chosen.length ? "none" : "translateY(160%)", opacity: chosen.length ? 1 : 0 }}
        >
          <div className="flex items-center justify-between gap-4 border border-gold/50 bg-ink/90 px-5 py-4 backdrop-blur-xl md:px-7">
            <div>
              <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">{chosen.length} selected</p>
              <p className="font-display text-2xl text-cream">
                {total ? `₹${fmt(total)}` : "Treats picked"}
                {chosen.some((c) => !c.price) && total ? <span className="text-sm text-cream/45"> + facial</span> : null}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={clearPicks} className="text-[0.6rem] uppercase tracking-[0.25em] text-cream/45 hover:text-cream">Clear</button>
              <Link to="/book" className="btn btn-solid !px-5 !py-3">
                Book <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
