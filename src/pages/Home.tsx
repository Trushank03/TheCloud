import { useRef, useState } from "react";
import { Link } from "../lib/router";
import { useEntered } from "../lib/entered";
import { useCountUp, useInView, useScrollProgress } from "../lib/hooks";
import { INTENSITY_LABEL, setIntensity, strike, toggleSound, useMonsoon, type Intensity } from "../lib/monsoon";
import { GALLERY, IMG } from "../lib/media";
import { OFFERS, SERVICES, SITE } from "../lib/site";
import { CloudMark } from "../components/Logo";
import { Arrow, BtnLink, Drift, Kicker, Marquee, Photo, Reveal, Sparkles, Title } from "../components/ui";

/* ───────────────────────── HERO ───────────────────────── */
function Hero() {
  const entered = useEntered();
  const bg = useScrollProgress<HTMLDivElement>((p, el) => {
    el.style.transform = `translate3d(0, ${p * 18}vh, 0)`;
  }, "exit");
  const fg = useScrollProgress<HTMLDivElement>((p, el) => {
    el.style.transform = `translate3d(0, ${p * 9}vh, 0)`;
    el.style.opacity = String(Math.max(0, 1 - p * 2.2));
  }, "exit");

  return (
    <section className="relative h-[100svh] min-h-[720px] overflow-hidden bg-ink">
      <div ref={bg} className="absolute inset-0 will-change-transform">
        <img
          src={IMG.heroNight}
          alt="The Cloud Family Salon interior at night"
          className="h-full w-full object-cover"
          style={{ animation: "kenburns 30s ease-in-out infinite alternate", opacity: entered ? 0.62 : 0, transition: "opacity 3s ease" }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(11,9,7,0.2),rgba(11,9,7,0.78)_75%)]" />
      <div className="lamp -left-[8%] top-[5%] h-[55vh] w-[55vh] bg-gold/30" style={{ animation: "lamp-a 15s ease-in-out infinite" }} />
      <div className="lamp -right-[6%] bottom-[10%] h-[50vh] w-[50vh] bg-caramel/30" style={{ animation: "lamp-b 18s ease-in-out infinite" }} />

      {/* drifting clouds */}
      {[
        { top: "14%", size: "h-28 md:h-44", dur: 70, delay: -10, op: 0.1 },
        { top: "62%", size: "h-20 md:h-32", dur: 95, delay: -60, op: 0.07 },
        { top: "38%", size: "h-36 md:h-64", dur: 120, delay: -30, op: 0.05 },
      ].map((c, i) => (
        <div key={i} className="pointer-events-none absolute left-0 text-cream" style={{ top: c.top, opacity: c.op, animation: `drift ${c.dur}s linear ${c.delay}s infinite` }}>
          <CloudMark className={`${c.size} w-auto`} stroke={0.7} />
        </div>
      ))}

      <div ref={fg} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center will-change-transform">
        <div className="rv in mb-8 flex items-center gap-4 text-[0.66rem] uppercase tracking-[0.5em] text-gold" style={{ opacity: entered ? 1 : 0, transition: "opacity 2s 0.8s" }}>
          <span className="h-px w-8 bg-gold/70 md:w-14" /> Ghansoli · Navi Mumbai <span className="h-px w-8 bg-gold/70 md:w-14" />
        </div>
        <Title
          as="h1"
          now
          delay={500}
          text={"Where style\nmeets *comfort*"}
          className="font-display text-[clamp(3.6rem,12vw,11.5rem)] font-light leading-[0.9] tracking-tight text-cream"
        />
        <Reveal delay={1700} className="mt-10 max-w-md">
          <p className="text-sm leading-relaxed text-cream/70 md:text-base">
            A premium family salon for hair, skin, nails, makeup and grooming, softly lit, quietly luxurious, and made for the whole family.
          </p>
        </Reveal>
        <Reveal delay={2000} className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <BtnLink to="/book" variant="solid">Reserve your slot</BtnLink>
          <BtnLink to="/services">Explore the rituals</BtnLink>
        </Reveal>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-1 items-end gap-4 px-6 pb-8 text-[0.62rem] uppercase tracking-[0.3em] text-cream/50 md:grid-cols-3 md:px-14"
        style={{ opacity: entered ? 1 : 0, transition: "opacity 2s 2.6s" }}
      >
        <p className="hidden md:block">{SITE.address[1]}</p>
        <div className="flex flex-col items-center gap-3">
          <span>Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-gold/20">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-gold" style={{ animation: "scroll-line 2.2s var(--ease-silk) infinite" }} />
          </span>
        </div>
        <p className="hidden text-right md:block">
          <span className="text-gold">★ {SITE.rating.toFixed(1)}</span> · {SITE.reviews} Google reviews
        </p>
      </div>
      <style>{`@keyframes scroll-line{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

/* ───────────────────────── INTRO ───────────────────────── */
const STORY =
  "Step in from the monsoon, and the world softens. At The Cloud, every chair is a quiet corner — warm light, unhurried hands and a team who treats your whole family like their own.";

function LitText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  const ref = useScrollProgress<HTMLParagraphElement>((p, el) => {
    const t = Math.min(1, Math.max(0, (p - 0.28) / 0.34));
    const n = words.length;
    el.querySelectorAll<HTMLElement>("[data-w]").forEach((w, i) => {
      const lit = Math.min(1, Math.max(0, t * (n + 4) - i));
      w.style.opacity = String(0.16 + 0.84 * lit);
    });
  });
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} data-w className="transition-opacity duration-300" style={{ opacity: 0.16 }}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

function Intro() {
  return (
    <section className="relative overflow-hidden bg-cream px-6 py-28 text-ink md:px-14 md:py-44">
      <div className="lamp -right-40 top-10 h-[60vh] w-[60vh] bg-white/70" />
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-12">
        <div className="relative order-2 h-[560px] md:h-[780px] lg:order-1 lg:col-span-5">
          <Drift amount={-60} className="absolute left-0 top-0 h-[78%] w-[72%]">
            <Photo src={IMG.hair1} alt="Caramel waves" parallax={50} className="h-full w-full" cursor="Hair" />
          </Drift>
          <Drift amount={90} className="absolute bottom-0 right-0 h-[48%] w-[56%]">
            <Photo src={IMG.interiorA} alt="Inside the salon" delay={250} className="h-full w-full border-[10px] border-cream" parallax={40} />
          </Drift>
          <div className="absolute -left-2 bottom-8 z-10 flex h-28 w-28 items-center justify-center rounded-full bg-ink text-center text-gold-hi md:h-36 md:w-36">
            <span className="font-display text-sm italic leading-tight md:text-base">
              Family<br />welcome
            </span>
            <svg className="absolute inset-0" viewBox="0 0 100 100" style={{ animation: "spin 24s linear infinite" }}>
              <defs><path id="c" d="M50 50 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
              <text fill="currentColor" fontSize="6.4" letterSpacing="3.2"><textPath href="#c">HAIR · SKIN · NAILS · MAKEUP · GROOMING ·</textPath></text>
            </svg>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-10">
          <Kicker dark>The Cloud, since the first chair</Kicker>
          <LitText text={STORY} className="mt-10 font-display text-[clamp(1.9rem,4.2vw,4rem)] font-light leading-[1.14]" />
          <Reveal delay={150} className="mt-12 grid max-w-xl gap-8 sm:grid-cols-2">
            <p className="text-sm leading-relaxed text-ink/65">
              Tucked into Ambe Bhakti Apartment in Sector 5, Ghansoli, we blend a modern, polished studio with the ease of a family home.
            </p>
            <p className="text-sm leading-relaxed text-ink/65">
              Whether it's a first haircut, a festive glow-up or a bridal morning, you'll leave feeling lighter than you arrived.
            </p>
          </Reveal>
          <Reveal delay={250} className="mt-12">
            <BtnLink to="/about" variant="dark">Read our story</BtnLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── RITUALS ───────────────────────── */
function Rituals() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-28 md:px-14 md:py-40">
      <div className="lamp left-1/3 top-0 h-[50vh] w-[50vh] bg-gold/10" />
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Kicker>The rituals</Kicker>
            <Title text={"Five ways to\n*feel* like yourself"} className="mt-8 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98]" />
          </div>
          <Reveal className="max-w-xs">
            <p className="text-sm leading-relaxed text-cream/55">Each service is a small ritual: unhurried, personal, and finished with care.</p>
          </Reveal>
        </div>

        <div className="relative mt-20 grid gap-10 lg:grid-cols-12">
          <ul className="lg:col-span-7" onMouseLeave={() => setActive(0)}>
            {SERVICES.map((s, i) => (
              <li key={s.key}>
                <Reveal delay={i * 80}>
                  <Link
                    to={`/services?s=${s.key}`}
                    onMouseEnter={() => setActive(i)}
                    className="group relative flex items-center gap-5 border-t border-gold/15 py-7 transition-all duration-700 md:gap-10 md:py-9"
                    style={{ opacity: active === i ? 1 : 0.55 }}
                  >
                    <span className="w-10 text-xs tracking-[0.3em] text-gold">{s.num}</span>
                    <span className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-none transition-all duration-700 group-hover:translate-x-5 group-hover:italic group-hover:text-gold-hi">
                      {s.name}
                    </span>
                    <img src={s.image} alt="" className="ml-auto h-16 w-12 rounded-full object-cover lg:hidden" />
                    <span className="ml-auto hidden text-gold opacity-0 transition-all duration-700 group-hover:translate-x-2 group-hover:opacity-100 lg:block">
                      <Arrow className="h-3 w-10" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
            <li className="border-t border-gold/15" />
          </ul>

          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden">
              {SERVICES.map((s, i) => (
                <div key={s.key} className="absolute inset-0 transition-all duration-[1100ms] ease-[var(--ease-cloud)]" style={{ opacity: active === i ? 1 : 0, clipPath: active === i ? "inset(0)" : "inset(8% 8% 8% 8%)" }}>
                  <img src={s.image} alt={s.name} className="h-full w-full object-cover" style={{ transform: active === i ? "scale(1)" : "scale(1.15)", transition: "transform 1.6s var(--ease-cloud)" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <p className="absolute bottom-6 left-6 right-6 font-display text-2xl italic text-cream">{s.line}</p>
                </div>
              ))}
              <div className="pointer-events-none absolute inset-3 border border-gold/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── OFFERS ───────────────────────── */
function OffersTeaser() {
  const top = OFFERS.filter((o) => ["nano", "btox", "global", "spacut"].includes(o.id));
  return (
    <section className="relative overflow-hidden bg-black px-6 py-28 md:px-14 md:py-40">
      <Sparkles count={60} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(217,185,119,0.14),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1500px] text-center">
        <Reveal className="mx-auto mb-8 w-fit text-gold-hi">
          <CloudMark className="mx-auto h-16 w-auto" stroke={1.2} />
        </Reveal>
        <Kicker center>Seasonal</Kicker>
        <Title text={"Festival *Offers*"} className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] font-light leading-none" />
        <Reveal className="mx-auto mt-6 max-w-md">
          <p className="text-sm text-cream/55">Where style begins. A few of this season's favourites.</p>
        </Reveal>

        <div className="mt-20 grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-4">
          {top.map((o, i) => (
            <Reveal key={o.id} delay={i * 120} className="group relative overflow-hidden bg-black p-8 text-left md:p-10">
              <span className="absolute inset-0 bg-gradient-to-b from-gold/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100" style={{ animation: "sheen 1.6s var(--ease-cloud)" }} />
              <p className="text-[0.62rem] uppercase tracking-[0.35em] text-gold/70">{o.note}</p>
              <h3 className="mt-5 min-h-[5.5rem] font-display text-3xl leading-tight text-cream">{o.title}</h3>
              <p className="mt-6 font-display text-6xl text-gold-hi">
                <span className="mr-1 text-2xl align-top text-gold/70">₹</span>
                {o.price?.toLocaleString("en-IN")}
              </p>
              {o.badge && <span className="mt-4 inline-block rounded-full border border-gold/40 px-3 py-1 text-[0.6rem] uppercase tracking-[0.25em] text-gold">{o.badge}</span>}
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <BtnLink to="/offers" variant="solid">See all offers</BtnLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── HORIZONTAL GALLERY ───────────────────────── */
function Moments() {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const outer = useScrollProgress<HTMLElement>((p) => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - window.innerWidth;
    t.style.transform = `translate3d(${-p * max}px, 0, 0)`;
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  }, "sticky");
  const picks = [GALLERY[0], GALLERY[2], GALLERY[3], GALLERY[5], GALLERY[6], GALLERY[9], GALLERY[1], GALLERY[11]];
  const sizes = ["h-[52vh] w-[38vh]", "h-[60vh] w-[44vh]", "h-[46vh] w-[34vh]", "h-[58vh] w-[42vh]"];
  const offs = ["mt-0", "mt-16", "-mt-10", "mt-24"];

  return (
    <section ref={outer} className="relative h-[420vh] bg-cream-2 text-ink">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center">
          <span className="text-outline-dark font-display text-[clamp(9rem,28vw,30rem)] font-light italic leading-none">Moments</span>
        </div>
        <div className="relative px-6 md:px-14">
          <Kicker dark>From the chairs</Kicker>
        </div>
        <div ref={track} className="relative mt-10 flex w-max items-center gap-8 pl-6 pr-[20vw] will-change-transform md:gap-14 md:pl-14">
          <div className="w-[70vw] shrink-0 md:w-[32vw]">
            <h2 className="font-display text-[clamp(2.6rem,5vw,5rem)] font-light leading-[1]">
              Soft light,
              <br />
              <em className="text-caramel">good hair</em>
              <br />& glowing hands.
            </h2>
            <p className="mt-6 max-w-xs text-sm text-ink/60">Keep scrolling. A little of what happens at The Cloud.</p>
          </div>
          {picks.map((g, i) => (
            <figure key={i} className={`relative shrink-0 ${offs[i % 4]}`} data-cursor="View">
              <div className={`relative overflow-hidden ${sizes[i % 4]}`}>
                <img src={g.src} alt={g.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[var(--ease-cloud)] hover:scale-110" />
              </div>
              <figcaption className="mt-4 flex items-baseline gap-4 text-xs uppercase tracking-[0.25em] text-ink/60">
                <span className="font-display text-lg italic text-caramel">0{i + 1}</span>
                {g.title}
              </figcaption>
            </figure>
          ))}
          <Link to="/gallery" className="group flex h-44 w-44 shrink-0 flex-col items-center justify-center gap-3 rounded-full border border-ink/40 text-center text-[0.65rem] uppercase tracking-[0.3em] transition-all duration-700 hover:bg-ink hover:text-gold-hi md:h-60 md:w-60">
            Full gallery
            <Arrow />
          </Link>
        </div>
        <div className="absolute inset-x-6 bottom-10 h-px bg-ink/15 md:inset-x-14">
          <div ref={bar} className="h-full origin-left bg-ink" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── NUMBERS ───────────────────────── */
function Stat({ value, decimals = 0, suffix = "", label, delay = 0 }: { value: number; decimals?: number; suffix?: string; label: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  const entered = useEntered();
  const n = useCountUp(value, seen && entered, 2200, decimals);
  return (
    <div ref={ref} className="rv in border-t border-gold/20 pt-8" style={{ opacity: seen ? 1 : 0, transition: `opacity 1.2s ${delay}ms` }}>
      <p className="font-display text-[clamp(4.5rem,10vw,9rem)] font-light leading-none text-gold-hi">
        {n}
        <span className="text-gold/60">{suffix}</span>
      </p>
      <p className="mt-4 text-[0.68rem] uppercase tracking-[0.35em] text-cream/55">{label}</p>
    </div>
  );
}

function Numbers() {
  return (
    <section className="relative overflow-hidden bg-ink-2 px-6 py-28 md:px-14 md:py-40">
      <div className="lamp -left-40 bottom-0 h-[60vh] w-[60vh] bg-caramel/15" />
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Kicker>Loved in Ghansoli</Kicker>
            <Title text={"Five stars,\n*541 times* over"} className="mt-8 font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[1]" />
            <Reveal delay={200} className="mt-8 max-w-sm">
              <p className="text-sm leading-relaxed text-cream/55">Our guests say it best, and they say it on Google, and on Instagram.</p>
              <a href={SITE.mapsLink} target="_blank" rel="noreferrer" className="link-u mt-6 inline-block text-xs uppercase tracking-[0.3em] text-gold-hi">Read reviews ↗</a>
            </Reveal>
          </div>
          <div className="grid gap-12 sm:grid-cols-3 md:col-span-7 md:gap-8">
            <Stat value={SITE.rating} decimals={1} label="Google rating" />
            <Stat value={SITE.reviews} label="Reviews" delay={150} />
            <Stat value={SITE.followers} label="Instagram family" delay={300} />
          </div>
        </div>
        <Reveal delay={200} className="mt-20">
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="group flex flex-col items-start justify-between gap-6 border border-gold/20 p-8 transition-colors duration-700 hover:border-gold md:flex-row md:items-center md:p-12">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.4em] text-gold">Instagram · {SITE.posts} posts</p>
              <p className="mt-3 font-display text-3xl italic text-cream md:text-5xl">{SITE.handle}</p>
            </div>
            <span className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-gold-hi">
              Follow the cloud <Arrow className="transition-transform duration-500 group-hover:translate-x-3" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── MONSOON ───────────────────────── */
export function MonsoonPanel() {
  const m = useMonsoon();
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-32 md:px-14 md:py-48">
      <div className="absolute inset-0">
        <img src={IMG.rain1} alt="" className="h-full w-full object-cover opacity-35" style={{ animation: "kenburns 40s ease-in-out infinite alternate" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/50 to-ink" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <Kicker center>Monsoon mode</Kicker>
        <Title text={"Best enjoyed\n*in the rain*"} className="mt-8 font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.95]" />
        <Reveal delay={200} className="mx-auto mt-8 max-w-md">
          <p className="text-sm leading-relaxed text-cream/60">
            Mumbai's monsoon is part of our mood. Set the weather for your visit. Every sound here is gently woven, not recorded.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {([0, 1, 2, 3] as Intensity[]).map((i) => (
            <button key={i} onClick={() => setIntensity(i)} className={`chip ${m.intensity === i ? "on" : ""}`}>
              {INTENSITY_LABEL[i]}
            </button>
          ))}
        </Reveal>
        <Reveal delay={400} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button onClick={toggleSound} className={`btn ${m.sound ? "btn-solid" : ""}`}>
            {m.sound ? "Sound on · tap to mute" : "Turn on the rain sound"}
          </button>
          <button onClick={strike} className="btn">Call the thunder ⚡</button>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA ───────────────────────── */
function Closing() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gold-hi via-gold to-gold-lo px-6 py-32 text-center text-ink md:px-14 md:py-48">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap opacity-[0.07]">
        <Marquee items={["Hair", "Skin", "Nails", "Makeup", "Grooming"]} className="font-display text-[clamp(8rem,22vw,22rem)] italic leading-none" speed={90} />
      </div>
      <div className="relative mx-auto max-w-4xl">
        <Kicker dark center>Your slot is waiting</Kicker>
        <Title text={"Come in from\nthe *rain*"} className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] font-light leading-[0.95] [&_.gold-text]:bg-none [&_.gold-text]:text-ink" />
        <Reveal delay={200} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BtnLink to="/book" variant="dark">Reserve online</BtnLink>
          <a href={SITE.phoneHref} className="btn btn-dark">Call {SITE.phone}</a>
        </Reveal>
        <Reveal delay={300} className="mt-8 text-xs uppercase tracking-[0.3em] text-ink/60">{SITE.hours} · Ghansoli Sector 5</Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative border-y border-gold/15 bg-ink py-7 font-display text-3xl font-light italic text-gold/70 md:text-5xl">
        <Marquee items={["Hair", "Skin", "Nails", "Makeup", "Grooming", "Family Salon", "Ghansoli"]} />
      </div>
      <Intro />
      <Rituals />
      <OffersTeaser />
      <Moments />
      <Numbers />
      <MonsoonPanel />
      <Closing />
    </>
  );
}
