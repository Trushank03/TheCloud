import { createContext, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { NAV } from "./site";
import { scrollToTop } from "./scroll";
import { Logo } from "../components/Logo";

interface Ctx {
  path: string;
  query: URLSearchParams;
  go: (to: string) => void;
}
const RouterCtx = createContext<Ctx>({ path: "/", query: new URLSearchParams(), go: () => {} });
export const useRoute = () => useContext(RouterCtx);

function read() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [p, q = ""] = raw.split("?");
  return { path: p || "/", search: q };
}

const TITLES: Record<string, string> = {
  "/": "The Cloud Family Salon · Ghansoli, Navi Mumbai",
  "/services": "Rituals · The Cloud Family Salon",
  "/offers": "Festival Offers · The Cloud Family Salon",
  "/gallery": "Gallery & Reels · The Cloud Family Salon",
  "/about": "Our Story · The Cloud Family Salon",
  "/book": "Reserve Your Slot · The Cloud Family Salon",
};

export function RouterProvider({ children }: { children: ReactNode }) {
  const init = read();
  const [path, setPath] = useState(init.path);
  const [search, setSearch] = useState(init.search);
  const [label, setLabel] = useState("");
  const curtain = useRef<HTMLDivElement>(null);
  const cur = useRef(init.path);
  const busy = useRef(false);

  useEffect(() => {
    document.title = TITLES[path] || TITLES["/"];
  }, [path]);

  useEffect(() => {
    const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
    const onHash = async () => {
      const next = read();
      if (next.path === cur.current) {
        setSearch(next.search);
        return;
      }
      if (busy.current) {
        cur.current = next.path;
        setPath(next.path);
        setSearch(next.search);
        return;
      }
      busy.current = true;
      const el = curtain.current;
      if (!el) {
        cur.current = next.path;
        setPath(next.path);
        setSearch(next.search);
        busy.current = false;
        return;
      }
      setLabel(NAV.find((n) => n.to === next.path)?.label || "The Cloud");
      el.style.visibility = "visible";
      const a1 = el.animate(
        [{ transform: "translateY(calc(100vh + 60px))" }, { transform: "translateY(0px)" }],
        { duration: 900, easing: EASE, fill: "forwards" },
      );
      await a1.finished;
      cur.current = next.path;
      setPath(next.path);
      setSearch(next.search);
      scrollToTop();
      await new Promise((r) => setTimeout(r, 650));
      const a2 = el.animate(
        [{ transform: "translateY(0px)" }, { transform: "translateY(calc(-100vh - 120px))" }],
        { duration: 1000, easing: EASE, fill: "forwards" },
      );
      await a2.finished;
      a1.cancel();
      a2.cancel();
      el.style.visibility = "hidden";
      busy.current = false;
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (to: string) => {
    const target = to.startsWith("/") ? to : "/" + to;
    if (`#${target}` === window.location.hash || (target === "/" && !window.location.hash)) {
      scrollToTop();
      return;
    }
    window.location.hash = target;
  };

  return (
    <RouterCtx.Provider value={{ path, query: new URLSearchParams(search), go }}>
      {children}
      {/* the cloud curtain */}
      <div
        ref={curtain}
        aria-hidden
        className="pointer-events-none fixed left-0 z-[90] w-full"
        style={{ top: -60, height: "calc(100vh + 120px)", transform: "translateY(calc(100vh + 60px))", visibility: "hidden" }}
      >
        <Scallop pos="top" />
        <div className="absolute inset-x-0 top-[59px] bottom-[59px] bg-[#0e0b08]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(217,185,119,0.16),transparent_60%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            <Logo size="lg" animate />
            <div className="hairline w-40" />
            <p className="font-display text-3xl italic text-gold-hi md:text-5xl">{label}</p>
          </div>
        </div>
        <Scallop pos="bottom" />
      </div>
    </RouterCtx.Provider>
  );
}

function Scallop({ pos }: { pos: "top" | "bottom" }) {
  return (
    <div
      className="absolute left-0 h-[60px] w-full"
      style={{
        [pos]: 0,
        background: "radial-gradient(circle at 40px 60px, #0e0b08 0 39px, transparent 40px) 0 0 / 80px 60px repeat-x",
        transform: pos === "bottom" ? "scaleY(-1)" : undefined,
      }}
    />
  );
}

export function Link({
  to,
  children,
  onNavigate,
  ...rest
}: { to: string; children: ReactNode; onNavigate?: () => void } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { go } = useRoute();
  return (
    <a
      href={`#${to}`}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onNavigate?.();
        go(to);
        rest.onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
