import { useEffect, useState } from "react";
import { useRoute } from "../lib/router";
import { scrollToEl } from "../lib/scroll";
import { IMG } from "../lib/media";
import { SERVICES, SITE } from "../lib/site";
import { BtnLink, Drift, Kicker, PageHero, Photo, Reveal, Title } from "../components/ui";

const STEPS = [
  { t: "Arrive & settle", d: "Leave the rain at the door. Tea, soft light and a seat that's yours." },
  { t: "Talk it through", d: "We listen first: your hair, your skin, your plans for the week or the wedding." },
  { t: "The ritual", d: "Skilled, unhurried hands. Nothing rushed, nothing generic." },
  { t: "The reveal", d: "A final look in the mirror, and you walk out lighter than you came in." },
];

export default function Services() {
  const { query } = useRoute();
  const [active, setActive] = useState(SERVICES[0].key);
  const target = query.get("s");

  useEffect(() => {
    if (!target) return;
    const t = window.setTimeout(() => scrollToEl(document.getElementById(target), -60), 1700);
    return () => window.clearTimeout(t);
  }, [target]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SERVICES.forEach((s) => {
      const el = document.getElementById(s.key);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHero
        kicker="Hair · Skin · Nails · Makeup · Grooming"
        title={"The *rituals*"}
        sub="Five quiet disciplines, one welcoming chair. Choose a ritual, or let us build one around you."
        image={IMG.interiorB}
      />

      {/* sticky category rail */}
      <div className="sticky top-[68px] z-30 border-y border-gold/15 bg-ink/80 backdrop-blur-xl md:top-[76px]">
        <div className="hide-scroll mx-auto flex max-w-[1500px] gap-3 overflow-x-auto px-6 py-4 md:justify-center md:px-14">
          {SERVICES.map((s) => (
            <button key={s.key} onClick={() => scrollToEl(document.getElementById(s.key), -130)} className={`chip shrink-0 ${active === s.key ? "on" : ""}`}>
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {SERVICES.map((s, idx) => {
        const light = idx % 2 === 1;
        return (
          <section
            key={s.key}
            id={s.key}
            className={`relative overflow-hidden px-6 py-24 md:px-14 md:py-40 ${light ? "bg-cream text-ink" : "bg-ink text-cream"}`}
          >
            <span className={`pointer-events-none absolute -top-10 select-none font-display text-[clamp(10rem,30vw,28rem)] font-light italic leading-none ${light ? "text-outline-dark right-0 opacity-60" : "text-outline -left-6 opacity-30"}`}>
              {s.num}
            </span>
            <div className={`relative mx-auto grid max-w-[1500px] items-start gap-16 lg:grid-cols-12 ${light ? "" : ""}`}>
              <div className={`lg:col-span-5 ${light ? "lg:order-2" : ""}`}>
                <div className="relative mx-auto max-w-md pb-24">
                  <Photo src={s.image} alt={s.name} className="aspect-[4/5] w-[80%]" parallax={60} cursor={s.name} />
                  <Drift amount={70} className="absolute -bottom-0 right-0 w-[48%]">
                    <Photo src={s.image2} alt="" delay={300} className={`aspect-[3/4] border-8 ${light ? "border-cream" : "border-ink"}`} />
                  </Drift>
                </div>
              </div>

              <div className={`lg:col-span-7 ${light ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`}>
                <Kicker dark={light}>Ritual {s.num}</Kicker>
                <Title text={`${s.name}`} className="mt-6 font-display text-[clamp(4rem,10vw,9rem)] font-light italic leading-[0.9]" />
                <Reveal delay={150}>
                  <p className={`mt-6 max-w-md font-display text-2xl italic ${light ? "text-ink/65" : "text-cream/65"}`}>{s.line}</p>
                </Reveal>
                <ul className="mt-14">
                  {s.items.map((it, i) => (
                    <li key={it.name}>
                    <Reveal delay={i * 70}>
                      <div className={`group relative flex gap-6 border-t py-6 transition-all duration-700 hover:pl-4 md:gap-10 ${light ? "border-ink/15" : "border-gold/15"}`}>
                        <span className={`pt-1 text-xs tracking-[0.3em] ${light ? "text-caramel" : "text-gold"}`}>0{i + 1}</span>
                        <div className="flex-1">
                          <h3 className={`font-display text-2xl transition-colors duration-500 md:text-3xl ${light ? "group-hover:text-caramel" : "group-hover:text-gold-hi"}`}>{it.name}</h3>
                          <p className={`mt-2 max-w-md text-sm leading-relaxed ${light ? "text-ink/60" : "text-cream/55"}`}>{it.desc}</p>
                        </div>
                        <span className={`self-center text-xl opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 ${light ? "text-caramel" : "text-gold"}`}>→</span>
                      </div>
                    </Reveal>
                    </li>
                  ))}
                  <li className={`border-t ${light ? "border-ink/15" : "border-gold/15"}`} />
                </ul>
                <Reveal delay={200} className="mt-10">
                  <BtnLink to="/book" variant={light ? "dark" : "ghost"}>Book {s.name.toLowerCase()}</BtnLink>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* how a visit unfolds */}
      <section className="relative overflow-hidden bg-ink-2 px-6 py-28 md:px-14 md:py-40">
        <div className="lamp right-0 top-0 h-[50vh] w-[50vh] bg-gold/10" />
        <div className="mx-auto max-w-[1500px]">
          <Kicker>A visit, unfolded</Kicker>
          <Title text={"From the door\nto the *mirror*"} className="mt-8 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98]" />
          <div className="mt-20 grid gap-px bg-gold/15 md:grid-cols-4">
            {STEPS.map((st, i) => (
              <Reveal key={st.t} delay={i * 120} className="group bg-ink-2 p-8 transition-colors duration-700 hover:bg-ink-3 md:p-10">
                <p className="font-display text-7xl font-light italic text-gold/40 transition-colors duration-700 group-hover:text-gold">0{i + 1}</p>
                <h3 className="mt-10 font-display text-3xl text-cream">{st.t}</h3>
                <p className="mt-4 text-sm leading-relaxed text-cream/55">{st.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-28 text-center md:py-40">
        <Title text={"Not sure what you *need*?"} className="mx-auto max-w-4xl font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[1]" />
        <Reveal delay={200} className="mx-auto mt-6 max-w-md">
          <p className="text-sm text-cream/55">DM us on Instagram or call {SITE.phone}, and we'll suggest the right ritual for you.</p>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BtnLink to="/book" variant="solid">Reserve a slot</BtnLink>
          <BtnLink to="/offers">See festival offers</BtnLink>
        </Reveal>
      </section>
    </>
  );
}
