/**
 * Lightweight floating gold dust. Pure CSS (transform + opacity only), so it
 * stays smooth on phones. Positions are deterministic -> no hydration mismatch.
 */
export default function GoldDust({ count = 26, className = "" }: { count?: number; className?: string }) {
  const items = Array.from({ length: count }, (_, i) => {
    const r1 = ((i * 9301 + 49297) % 233280) / 233280;
    const r2 = ((i * 4271 + 1237) % 233280) / 233280;
    const r3 = ((i * 7919 + 3571) % 233280) / 233280;
    return {
      left: `${(r1 * 100).toFixed(1)}%`,
      size: 3 + r2 * 6,
      dur: 9 + r3 * 12,
      delay: -r1 * 18,
      dx: (r2 - 0.5) * 80,
    };
  });
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className="dust"
          style={
            {
              left: p.left,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
              "--dx": `${p.dx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
