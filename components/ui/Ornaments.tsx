import { useId, type SVGProps } from "react";

/** Outline lotus – used in dividers and as a section accent. */
export function Lotus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M60 6C49 22 49 41 60 58 71 41 71 22 60 6Z" />
      <path d="M60 58C42 55 27 42 25 22 41 27 53 40 60 58Z" />
      <path d="M60 58C78 55 93 42 95 22 79 27 67 40 60 58Z" />
      <path d="M60 58C34 61 11 52 5 34 24 35 46 43 60 58Z" />
      <path d="M60 58C86 61 109 52 115 34 96 35 74 43 60 58Z" />
      <path d="M60 18c-4 9-4 19 0 28 4-9 4-19 0-28Z" opacity=".6" />
    </svg>
  );
}

/** Paisley (kairi / ambi) motif */
export function Paisley(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 80" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M30 4C10 16 4 44 18 62c8 10 24 12 32 2 8-10 4-24-8-26-10-2-16 6-12 14 3 5 10 5 12 1" />
      <path d="M30 14C18 26 16 42 24 54" opacity=".6" />
      <circle cx="34" cy="48" r="2" fill="currentColor" />
    </svg>
  );
}

/** Brass diya with an animated flame. */
export function Diya({ className = "", size = 64 }: { className?: string; size?: number }) {
  // unique ids: several diyas (some display:none) share a page, and duplicate ids break gradients
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const brass = `brass${u}`, flame = `flame${u}`, halo = `halo${u}`;
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={brass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dba0" />
          <stop offset=".5" stopColor="#b58a45" />
          <stop offset="1" stopColor="#7a5a22" />
        </linearGradient>
        <radialGradient id={flame} cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#fff7d1" />
          <stop offset=".45" stopColor="#ffc857" />
          <stop offset="1" stopColor="#ff8a1c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={halo} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="28" r="26" fill={`url(#${halo})`} style={{ animation: "glow-pulse 2.4s ease-in-out infinite" }} />
      <path
        d="M40 6C32 18 30 26 40 38 50 26 48 18 40 6Z"
        fill={`url(#${flame})`}
        style={{ transformOrigin: "40px 38px", animation: "flame .35s ease-in-out infinite" }}
      />
      <path d="M12 46h56c0 14-12 24-28 24S12 60 12 46Z" fill={`url(#${brass})`} />
      <path d="M8 46c0-3 4-5 8-5h48c4 0 8 2 8 5Z" fill={`url(#${brass})`} />
      <path d="M30 70h20l4 6H26Z" fill={`url(#${brass})`} />
    </svg>
  );
}

/** Simple, elegant corner flourish – rotate for the four corners. */
export function CornerFlourish(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M2 58V20C2 9 9 2 20 2h38" />
      <path d="M10 58V24c0-8 6-14 14-14h34" opacity=".55" />
      <path d="M16 16c6 0 10 4 10 10 0 5-4 8-8 7-3-1-4-4-2-6" />
      <circle cx="30" cy="30" r="1.6" fill="currentColor" />
    </svg>
  );
}
