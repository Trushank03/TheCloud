import { useMemo, useState, type FormEvent } from "react";
import { IMG } from "../lib/media";
import { OFFERS, SERVICES, SITE } from "../lib/site";
import { clearPicks, togglePick, usePicked } from "../lib/store";
import { Kicker, PageHero, Reveal } from "../components/ui";

const PARTS = ["Morning", "Afternoon", "Evening"];

export default function Book() {
  const picked = usePicked();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [part, setPart] = useState("");
  const [svc, setSvc] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const chosenOffers = OFFERS.filter((o) => picked.includes(o.id));

  const message = () => {
    const lines: (string | false | "" | 0)[] = [
      `Hello The Cloud Family Salon! I'd like to book a slot.`,
      ``,
      `Name: ${name}`,
      phone && `Phone: ${phone}`,
      date && `Preferred date: ${new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}`,
      part && `Preferred time: ${part}`,
      svc.length && `Services: ${svc.join(", ")}`,
      chosenOffers.length && `Festival offers: ${chosenOffers.map((o) => o.title + (o.price ? ` (₹${o.price})` : " (20% off)")).join("; ")}`,
      note && `Notes: ${note}`,
    ];
    return lines.filter((l) => l !== false && l !== 0).join("\n");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <>
      <PageHero
        kicker="Book your slot"
        title={"Reserve\na *chair*"}
        sub="Tell us what you'd like and we'll take it from there. Your request opens in WhatsApp, ready to send."
        image={IMG.makeup3}
      />

      <section className="relative overflow-hidden bg-ink px-6 py-24 md:px-14 md:py-36">
        <div className="lamp -right-20 top-0 h-[60vh] w-[60vh] bg-gold/10" />
        <div className="relative mx-auto grid max-w-[1500px] gap-20 lg:grid-cols-12">
          {/* form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="flex min-h-[520px] flex-col items-start justify-center" style={{ animation: "fade-up 1.2s var(--ease-cloud)" }}>
                <div className="relative mb-10 flex h-24 w-24 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-gold" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />
                  <span className="absolute inset-0 rounded-full border border-gold" style={{ animation: "pulse-ring 2.4s ease-out 1.2s infinite" }} />
                  <span className="text-3xl text-gold-hi">✓</span>
                </div>
                <h2 className="font-display text-6xl font-light italic text-gold-hi md:text-8xl">Thank you, {name.split(" ")[0]}.</h2>
                <p className="mt-6 max-w-md text-cream/60">
                  Your request is waiting in WhatsApp. Just press send, and we'll confirm your slot shortly. If it didn't open, call us on {SITE.phone}.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href={`https://wa.me/${SITE.wa}?text=${encodeURIComponent(message())}`} target="_blank" rel="noreferrer" className="btn btn-solid">Open WhatsApp again</a>
                  <button onClick={() => { setSent(false); clearPicks(); }} className="btn">Make another request</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-14">
                <Reveal>
                  <Kicker>01 · About you</Kicker>
                  <div className="mt-6 grid gap-8 md:grid-cols-2">
                    <label className="block">
                      <span className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/45">Your name *</span>
                      <input required value={name} onChange={(e) => setName(e.target.value)} className="field" placeholder="Aarohi Sharma" />
                    </label>
                    <label className="block">
                      <span className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/45">Phone</span>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" className="field" placeholder="+91 …" />
                    </label>
                  </div>
                </Reveal>

                <Reveal>
                  <Kicker>02 · What would you like?</Kicker>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {SERVICES.map((s) => {
                      const on = svc.includes(s.name);
                      return (
                        <button type="button" key={s.key} onClick={() => setSvc(on ? svc.filter((x) => x !== s.name) : [...svc, s.name])} className={`chip ${on ? "on" : ""}`}>
                          {s.name}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-8 text-[0.62rem] uppercase tracking-[0.3em] text-cream/45">Festival offers</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {OFFERS.map((o) => (
                      <button type="button" key={o.id} onClick={() => togglePick(o.id)} className={`chip ${picked.includes(o.id) ? "on" : ""}`}>
                        {o.title.length > 28 ? o.title.slice(0, 26) + "…" : o.title}
                        {o.price ? ` · ₹${o.price}` : " · 20% off"}
                      </button>
                    ))}
                  </div>
                </Reveal>

                <Reveal>
                  <Kicker>03 · When?</Kicker>
                  <div className="mt-6 grid gap-8 md:grid-cols-2">
                    <label className="block">
                      <span className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/45">Preferred date</span>
                      <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
                    </label>
                    <div>
                      <span className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/45">Part of day</span>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {PARTS.map((p) => (
                          <button type="button" key={p} onClick={() => setPart(part === p ? "" : p)} className={`chip ${part === p ? "on" : ""}`}>{p}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal>
                  <Kicker>04 · Anything else?</Kicker>
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="field mt-4 resize-none" placeholder="Hair length, reference looks, a family group booking…" />
                </Reveal>

                <Reveal>
                  <button type="submit" className="btn btn-solid">Send via WhatsApp</button>
                  <p className="mt-5 text-xs text-cream/35">No account needed. Your request opens in WhatsApp, and you press send.</p>
                </Reveal>
              </form>
            )}
          </div>

          {/* info */}
          <aside className="lg:col-span-5">
            <div className="sticky top-32 space-y-10">
              <Reveal>
                <div className="border border-gold/25 bg-ink-2/70 p-8 backdrop-blur md:p-10">
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-gold">Visit us</p>
                  <address className="mt-6 space-y-1 font-display text-2xl not-italic leading-snug text-cream">
                    {SITE.address.map((l) => (<p key={l}>{l}</p>))}
                  </address>
                  <p className="mt-3 text-sm text-cream/45">{SITE.landmark} · {SITE.plus}</p>
                  <div className="hairline my-8" />
                  <div className="space-y-4 text-sm">
                    <p className="flex justify-between text-cream/65"><span>Hours</span><span className="text-gold-hi">{SITE.hours}</span></p>
                    <p className="flex justify-between text-cream/65"><span>Call</span><a href={SITE.phoneHref} className="link-u text-gold-hi">{SITE.phone}</a></p>
                    <p className="flex justify-between text-cream/65"><span>Instagram</span><a href={SITE.instagram} target="_blank" rel="noreferrer" className="link-u text-gold-hi">{SITE.handle}</a></p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={SITE.phoneHref} className="btn !px-6 !py-3">Call</a>
                    <a href={SITE.mapsLink} target="_blank" rel="noreferrer" className="btn !px-6 !py-3">Directions</a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={150}>
                <div className="relative aspect-[4/3] overflow-hidden border border-gold/25">
                  <iframe title="The Cloud Family Salon on Google Maps" src={SITE.mapsEmbed} loading="lazy" className="map-dark absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(11,9,7,0.7)]" />
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
