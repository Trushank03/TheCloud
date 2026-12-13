const CLOUD =
  "M30 56 C14 56 6 44 14 35 C8 24 22 14 34 20 C38 6 62 2 72 16 C86 8 106 18 100 34 C114 38 112 56 96 56 Z";

export function CloudMark({
  className = "",
  animate = false,
  stroke = 1.6,
}: {
  className?: string;
  animate?: boolean;
  stroke?: number;
}) {
  return (
    <svg viewBox="0 0 120 62" fill="none" className={className} aria-hidden>
      <path
        d={CLOUD}
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={animate ? 1 : undefined}
        strokeDashoffset={animate ? 1 : undefined}
        style={animate ? { animation: "draw 2.4s var(--ease-silk) 0.2s forwards" } : undefined}
      />
      <path
        d="M40 44 C46 38 56 38 62 44 M60 30 C66 24 78 25 82 32"
        stroke="currentColor"
        strokeWidth={stroke * 0.6}
        strokeLinecap="round"
        opacity={0.55}
        pathLength={1}
        strokeDasharray={animate ? 1 : undefined}
        strokeDashoffset={animate ? 1 : undefined}
        style={animate ? { animation: "draw 2.4s var(--ease-silk) 0.9s forwards" } : undefined}
      />
    </svg>
  );
}

export function Logo({
  size = "md",
  animate = false,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}) {
  if (size === "sm") {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <CloudMark className="h-6 w-auto" />
        <span className="flex flex-col items-start leading-none">
          <span className="font-display text-[1.15rem] font-medium tracking-[0.28em]">THE CLOUD</span>
          <span className="mt-1 text-[0.5rem] tracking-[0.5em] opacity-80">FAMILY SALON</span>
        </span>
      </span>
    );
  }
  const big = size === "lg";
  return (
    <span className={`inline-flex flex-col items-center text-gold-hi ${className}`}>
      <CloudMark className={big ? "h-20 w-auto md:h-28" : "h-14 w-auto"} animate={animate} />
      <span
        className={`font-display font-medium leading-none tracking-[0.3em] ${big ? "mt-4 text-3xl md:text-5xl" : "mt-3 text-2xl"}`}
      >
        THE CLOUD
      </span>
      <span className={`flex items-center gap-3 ${big ? "mt-3" : "mt-2"}`}>
        <span className="h-px w-6 bg-current opacity-60" />
        <span className={`tracking-[0.5em] ${big ? "text-[0.7rem]" : "text-[0.55rem]"}`}>FAMILY</span>
        <span className="h-px w-6 bg-current opacity-60" />
      </span>
      <span className={`tracking-[0.6em] ${big ? "mt-2 text-[0.7rem]" : "mt-1 text-[0.55rem]"}`}>SALON</span>
    </span>
  );
}
