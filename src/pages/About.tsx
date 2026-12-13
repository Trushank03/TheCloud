import { IMG } from "../lib/media";
import { SITE } from "../lib/site";
import { Link } from "../lib/router";
import { BtnLink, Drift, Kicker, PageHero, Photo, Reveal, Title } from "../components/ui";

const VALUES = [
  { n: "01", t: "Family first", d: "From grandparents to toddlers, from a quick trim to a full transformation, every member of the family is welcome here, together or one by one.", img: IMG.hair3 },
  { n: "02", t: "Soft by design", d: "Warm light, calm sound and a space that exhales. We built The Cloud so that getting ready feels like a pause, not a chore.", img: IMG.interiorC },
  { n: "03", t: "Crafted, not rushed", d: "Considered consultation, careful technique and an honest finish. We'd rather take the extra minute than send you off unsure.", img: IMG.nails3 },
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="Our story"
        title={"Style, with\n*comfort*"}
        sub="A family salon in Ghansoli, built around one simple idea: looking your best should feel wonderful."
        image={IMG.interiorA}
      />

      {/* statement */}
      <section className="relative overflow-hidden bg-cream px-6 py-28 text-ink md:px-14 md:py-44">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker dark>Where it began</Kicker>
            <Title
              text={"We named it after the *softest* thing we know."}
              className="mt-8 font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-light leading-[1.05]"
            />
            <div className="mt-12 grid max-w-2xl gap-8 text-[0.95rem] leading-relaxed text-ink/70 md:grid-cols-2">
              <Reveal delay={100}>
                <p>
                  The Cloud Family Salon opened its doors in Sector 5, Ghansoli, with a promise to bring premium hair, skin, nail, makeup and grooming care to the neighbourhood, without the stiffness.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p>
                  Today we're proud of our five-star rating, built one guest at a time, and of the families who come back season after season, rain or shine.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <Drift amount={80}>
              <Photo src={IMG.hair2} alt="Honey highlights" className="aspect-[4/5] w-full" parallax={50} />
            </Drift>
            <p className="mt-4 text-right font-display text-lg italic text-ink/50">Honey light, soft waves.</p>
          </div>
        </div>
      </section>

      {/* the sign */}
      <section className="relative overflow-hidden bg-ink-2 px-6 py-28 md:px-14 md:py-44">
        <div className="lamp left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 bg-gold/15" />
        <div className="relative mx-auto max-w-[1500px] text-center">
          <Kicker center>Under the sign</Kicker>
          <div className="mt-14 flex flex-col items-center gap-3 md:gap-5">
            {["Hair", "Skin", "Nails", "Makeup"].map((w, i) => (
              <Reveal key={w} delay={i * 150}>
                <p
                  className="font-display text-[clamp(4rem,14vw,13rem)] font-light uppercase leading-[0.9] tracking-[0.12em] text-cream"
                  style={{ textShadow: "0 0 30px rgba(240,221,168,0.45), 0 0 80px rgba(217,185,119,0.25)", animation: `flicker ${6 + i * 1.7}s linear ${i}s infinite` }}
                >
                  {w}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mx-auto mt-12 max-w-md">
            <p className="font-deva text-xl text-gold/80">{SITE.marathi}</p>
            <p className="mt-3 text-sm text-cream/50">Our signboard says it all, and everything under it is done with heart.</p>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="relative bg-ink px-6 py-28 md:px-14 md:py-44">
        <div className="mx-auto max-w-[1500px]">
          <Kicker>What we stand for</Kicker>
          <Title text={"Three quiet\n*promises*"} className="mt-8 font-display text-[clamp(2.8rem,7vw,6.5rem)] font-light leading-[0.98]" />
          <div className="mt-24 space-y-28 md:space-y-40">
            {VALUES.map((v, i) => (
              <div key={v.n} className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "" : ""}`}>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                  <Photo src={v.img} alt={v.t} className="aspect-[4/5] w-full" parallax={60} />
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-2" : "lg:col-start-7"}`}>
                  <p className="font-display text-8xl font-light italic text-gold/30 md:text-[10rem]">{v.n}</p>
                  <Title text={v.t} className="-mt-6 font-display text-5xl font-light md:-mt-10 md:text-7xl" />
                  <Reveal delay={150}>
                    <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-cream/60">{v.d}</p>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* instagram strip */}
      <section className="overflow-hidden bg-cream-2 py-20 text-ink md:py-28">
        <div className="px-6 text-center md:px-14">
          <Kicker dark center>Follow along</Kicker>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-u mt-6 inline-block font-display text-[clamp(2.2rem,6vw,5rem)] italic">
            {SITE.handle}
          </a>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-ink/50">{SITE.posts} posts · {SITE.followers} followers</p>
        </div>
        <div className="marquee mt-14 overflow-hidden">
          <div className="marquee-track" style={{ animationDuration: "80s" }}>
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 gap-4 pr-4">
                {[IMG.hair1, IMG.nails1, IMG.skin2, IMG.makeup1, IMG.groom1, IMG.hair4, IMG.nails2, IMG.makeup3].map((s, i) => (
                  <a key={i} href={SITE.instagram} target="_blank" rel="noreferrer" data-cursor="Open" className="block h-64 w-52 shrink-0 overflow-hidden md:h-80 md:w-64">
                    <img src={s} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-110" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-28 text-center md:py-40">
        <Title text={"Come say *hello*"} className="font-display text-[clamp(3rem,8vw,7.5rem)] font-light leading-none" />
        <Reveal delay={200} className="mx-auto mt-6 max-w-md">
          <p className="text-sm text-cream/55">{SITE.address[0]}, {SITE.address[1]}. {SITE.hours}.</p>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BtnLink to="/book" variant="solid">Reserve a slot</BtnLink>
          <Link to="/services" className="btn">Browse the rituals</Link>
        </Reveal>
      </section>
    </>
  );
}
