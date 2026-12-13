import { useEffect, useRef, useState } from "react";
import { getMonsoon, onLightning } from "../lib/monsoon";

/** Rain falling over the whole site. Density follows the monsoon intensity. */
function RainCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const c = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    type Drop = { x: number; y: number; l: number; v: number; a: number };
    let drops: Drop[] = [];
    const resize = () => {
      w = cv.width = window.innerWidth;
      h = cv.height = window.innerHeight;
    };
    const spawn = (): Drop => ({
      x: Math.random() * (w + 200) - 100,
      y: Math.random() * h,
      l: 10 + Math.random() * 26,
      v: 14 + Math.random() * 16,
      a: 0.06 + Math.random() * 0.2,
    });
    resize();
    window.addEventListener("resize", resize);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const i = getMonsoon().intensity;
      const target = reduce ? 0 : [0, 55, 130, 260][i] * Math.min(1, w / 1200 + 0.4);
      while (drops.length < target) drops.push(spawn());
      if (drops.length > target) drops.length = Math.floor(target);
      c.clearRect(0, 0, w, h);
      if (!drops.length) return;
      const wind = 0.16 + i * 0.04;
      c.lineWidth = 1;
      c.lineCap = "round";
      for (const d of drops) {
        c.strokeStyle = `rgba(238,226,204,${d.a})`;
        c.beginPath();
        c.moveTo(d.x, d.y);
        c.lineTo(d.x - d.l * wind, d.y + d.l);
        c.stroke();
        d.y += d.v;
        d.x -= d.v * wind;
        if (d.y > h) {
          d.y = -d.l;
          d.x = Math.random() * (w + 200) - 100;
        }
      }
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[45]" />;
}

function Lightning() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      onLightning(() => {
        const el = ref.current;
        if (!el) return;
        el.animate(
          [
            { opacity: 0 },
            { opacity: 0.85, offset: 0.06 },
            { opacity: 0.1, offset: 0.14 },
            { opacity: 0.6, offset: 0.22 },
            { opacity: 0, offset: 1 },
          ],
          { duration: 1100, easing: "ease-out" },
        );
      }),
    [],
  );
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[93] opacity-0"
      style={{ background: "radial-gradient(ellipse at 60% 0%, rgba(255,244,222,0.55), rgba(190,200,230,0.18) 60%, transparent 85%)" }}
    />
  );
}

/** A warm light that follows the cursor + a soft ring. */
function Cursor() {
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [big, setBig] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y, gx = x, gy = y, raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest?.("a,button,[data-cursor],input,select,textarea,label") as HTMLElement | null;
      setBig(!!t);
      setLabel(t?.dataset.cursor || "");
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      gx += (x - gx) * 0.07;
      gy += (y - gy) * 0.07;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (glow.current) glow.current.style.transform = `translate3d(${gx - 340}px, ${gy - 340}px, 0)`;
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);
  return (
    <div className="hidden md:block" aria-hidden>
      <div
        ref={glow}
        className="pointer-events-none fixed left-0 top-0 z-[44] h-[680px] w-[680px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(240,200,130,0.13), rgba(240,200,130,0.04) 40%, transparent 68%)", mixBlendMode: "screen" }}
      />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[97]">
        <div
          className="-ml-5 -mt-5 flex items-center justify-center rounded-full border border-gold/70 text-[0.6rem] uppercase tracking-[0.2em] text-ink transition-all duration-500 ease-[var(--ease-cloud)]"
          style={{
            width: label ? 84 : big ? 56 : 40,
            height: label ? 84 : big ? 56 : 40,
            marginLeft: label ? -42 : big ? -28 : -20,
            marginTop: label ? -42 : big ? -28 : -20,
            background: label ? "rgba(217,185,119,0.95)" : big ? "rgba(217,185,119,0.12)" : "transparent",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

export function Ambient() {
  return (
    <>
      <RainCanvas />
      <Lightning />
      <Cursor />
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />
    </>
  );
}
