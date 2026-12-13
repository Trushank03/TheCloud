import { useEffect, useRef, useState } from "react";

/** Adds `in` class once the element scrolls into view. Returns a ref + boolean. */
export function useInView<T extends HTMLElement = HTMLDivElement>(threshold = 0.15, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, seen] as const;
}

/** 0 → 1 progress of an element passing through the viewport. */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>(
  onProgress: (p: number, el: T) => void,
  mode: "pass" | "sticky" | "exit" = "pass",
) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "sticky") p = -r.top / Math.max(1, r.height - vh);
      else if (mode === "exit") p = -r.top / Math.max(1, r.height);
      else p = (vh - r.top) / (vh + r.height);
      cb.current(Math.min(1, Math.max(0, p)), el);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);
  return ref;
}

export function useCountUp(target: number, run: boolean, duration = 1800, decimals = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - p, 4);
      setV(target * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return decimals ? v.toFixed(decimals) : Math.round(v).toString();
}
