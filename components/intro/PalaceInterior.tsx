import GoldDust from "../ui/GoldDust";

/** Nine-lobed (cusped) arch – the signature arch of Shaniwar Wada / Peshwa-era palaces. */
function cuspedArch(cx: number, base: number, halfW: number, spring: number, rise: number, lobes = 9) {
  const pts: [number, number][] = [];
  for (let k = 0; k <= lobes; k++) {
    const a = Math.PI - (k * Math.PI) / lobes;
    // slightly pointed ellipse
    pts.push([cx + halfW * Math.cos(a), spring - rise * Math.pow(Math.sin(a), 0.9)]);
  }
  let d = `M${cx - halfW} ${base}V${spring}`;
  for (let k = 1; k <= lobes; k++) {
    const [x0, y0] = pts[k - 1];
    const [x1, y1] = pts[k];
    const r = Math.hypot(x1 - x0, y1 - y0) / 2;
    d += `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  d += `V${base}Z`;
  return d;
}

/**
 * The warm golden palace interior: receding cusped arches, carved pillars,
 * hanging brass lamps and a glowing centre. Used behind the doors and as the hero backdrop.
 */
export default function PalaceInterior({ dust = true, className = "" }: { dust?: boolean; className?: string }) {
  const arches = [
    { halfW: 520, spring: 330, rise: 300, fill: "url(#a0)", o: 1 },
    { halfW: 400, spring: 380, rise: 240, fill: "url(#a1)", o: 0.95 },
    { halfW: 290, spring: 420, rise: 190, fill: "url(#a2)", o: 0.9 },
    { halfW: 190, spring: 455, rise: 140, fill: "url(#a3)", o: 0.85 },
    { halfW: 110, spring: 485, rise: 90, fill: "url(#a4)", o: 0.8 },
  ];
  return (
    <div className={`absolute inset-0 overflow-hidden bg-[#1c0509] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="glow" cx="50%" cy="58%" r="55%">
            <stop offset="0" stopColor="#fff1c2" />
            <stop offset=".18" stopColor="#f0c36a" />
            <stop offset=".45" stopColor="#a8651f" />
            <stop offset=".75" stopColor="#4b101c" />
            <stop offset="1" stopColor="#1c0509" />
          </radialGradient>
          {["#2a0a10", "#3a0f18", "#5a1a1f", "#8a4a22", "#d9a652"].map((c, i) => (
            <linearGradient key={i} id={`a${i}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor={c} stopOpacity=".98" />
              <stop offset="1" stopColor={["#4b101c", "#5a1a1f", "#8a4a22", "#d9a652", "#fbe3a0"][i]} stopOpacity=".98" />
            </linearGradient>
          ))}
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9c98d" stopOpacity=".35" />
            <stop offset="1" stopColor="#1c0509" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id="pillar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1c0509" />
            <stop offset=".5" stopColor="#6a2a1e" />
            <stop offset="1" stopColor="#1c0509" />
          </linearGradient>
        </defs>

        <rect width="1200" height="800" fill="url(#glow)" />

        {/* receding arches, outermost first */}
        {arches.map((a, i) => (
          <g key={i} opacity={a.o}>
            <path d={cuspedArch(600, 720 - i * 24, a.halfW, a.spring, a.rise)} fill={a.fill} stroke="#e9c98d" strokeOpacity={0.55 - i * 0.05} strokeWidth={3 - i * 0.3} />
            <path
              d={cuspedArch(600, 720 - i * 24, a.halfW - 16, a.spring + 4, a.rise - 14)}
              fill="none"
              stroke="#b58a45"
              strokeOpacity=".5"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* side pillars with brass capitals */}
        {[110, 1090].map((x) => (
          <g key={x}>
            <rect x={x - 34} y="250" width="68" height="470" fill="url(#pillar)" />
            <rect x={x - 46} y="236" width="92" height="26" rx="4" fill="#b58a45" opacity=".85" />
            <rect x={x - 40} y="262" width="80" height="10" fill="#e9c98d" opacity=".6" />
            <rect x={x - 46} y="700" width="92" height="22" rx="4" fill="#b58a45" opacity=".7" />
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <path key={r} d={`M${x - 24} ${300 + r * 62}q24 -22 48 0`} fill="none" stroke="#e9c98d" strokeOpacity=".4" />
            ))}
          </g>
        ))}

        {/* floor reflection */}
        <rect y="640" width="1200" height="160" fill="url(#floor)" />
        <ellipse cx="600" cy="700" rx="260" ry="26" fill="#ffe3a1" opacity=".28" />

        {/* hanging brass lamps */}
        {[300, 600, 900].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={90 + (i === 1 ? 20 : 0)} stroke="#b58a45" strokeWidth="2" />
            <circle cx={x} cy={110 + (i === 1 ? 20 : 0)} r="46" fill="#ffd98a" opacity=".16" style={{ animation: "glow-pulse 3s ease-in-out infinite" }} />
            <path d={`M${x - 15} ${100 + (i === 1 ? 20 : 0)}h30l-5 24h-20Z`} fill="#c99a4c" />
            <ellipse cx={x} cy={96 + (i === 1 ? 20 : 0)} rx="6" ry="9" fill="#fff0b8" />
          </g>
        ))}
      </svg>
      {dust && <GoldDust count={30} />}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(20,3,8,.75)_100%)]" />
    </div>
  );
}
