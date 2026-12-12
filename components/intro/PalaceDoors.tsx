"use client";

import { m } from "framer-motion";

/** Wood grain: horizontally-stretched turbulence, baked into a tiny SVG data-URI. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='600'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .5' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 .08 0 0 0 0 .04 0 0 0 0 .02 0 0 0 .75 -.18'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)'/%3E%3C/svg%3E\")";

const GOLD_STROKE = "url(#dg)";

function Rosette({ petals = 16 }: { petals?: number }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full max-h-full w-full max-w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e2a8" />
          <stop offset=".5" stopColor="#c99a4c" />
          <stop offset="1" stopColor="#8a6325" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={GOLD_STROKE} strokeWidth="1.6" style={{ filter: "drop-shadow(0 1.5px 0 rgba(0,0,0,.65))" }}>
        <circle cx="100" cy="100" r="94" />
        <circle cx="100" cy="100" r="86" strokeDasharray="2 5" />
        {Array.from({ length: petals }, (_, i) => (
          <path key={i} d="M100 100C90 76 90 52 100 22c10 30 10 54 0 78Z" transform={`rotate(${(360 / petals) * i} 100 100)`} />
        ))}
        {Array.from({ length: petals }, (_, i) => (
          <path key={`b${i}`} d="M100 100c-6-14-6-28 0-40 6 12 6 26 0 40Z" transform={`rotate(${(360 / petals) * i + 360 / petals / 2} 100 100)`} opacity=".7" />
        ))}
        <circle cx="100" cy="100" r="16" />
        <circle cx="100" cy="100" r="6" fill="url(#dg)" />
      </g>
    </svg>
  );
}

/** Jali (carved lattice) used in the upper arched panel. */
function Jali() {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e2a8" />
          <stop offset="1" stopColor="#8a6325" />
        </linearGradient>
        <pattern id="jali" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M22 2 42 22 22 42 2 22Z" fill="none" stroke="url(#dg2)" strokeWidth="1.3" />
          <circle cx="22" cy="22" r="4" fill="none" stroke="url(#dg2)" strokeWidth="1.2" />
          <circle cx="22" cy="22" r="1.3" fill="#e9c98d" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#jali)" opacity=".8" style={{ filter: "drop-shadow(0 1px 0 rgba(0,0,0,.6))" }} />
    </svg>
  );
}

function Leaf({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  const archRadius = isLeft ? "rounded-tr-[50%_14%]" : "rounded-tl-[50%_14%]";
  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundColor: "#2b1612",
        backgroundImage: `${GRAIN}, linear-gradient(${isLeft ? "90deg" : "270deg"}, #1a0c09 0%, #3a1e17 40%, #4a2a1f 100%)`,
        backgroundSize: "300px 600px, 100% 100%",
      }}
    >
      {/* outer gold frame */}
      <div className="absolute inset-[2.5%] border-[3px] border-[#b58a45]/90 shadow-[inset_0_0_0_2px_rgba(0,0,0,.5),0_0_0_1px_rgba(0,0,0,.6)]" />
      <div className="absolute inset-[4%] border border-[#e9c98d]/50" />

      <div className="absolute inset-[6%] flex flex-col gap-[2.2%]">
        {/* upper carved arch panel */}
        <div
          className={`relative flex-[3] overflow-hidden border-2 border-[#b58a45] bg-[#1d0e0b]/70 shadow-[inset_0_6px_18px_rgba(0,0,0,.75),0_1px_0_rgba(233,201,141,.35)] ${archRadius}`}
        >
          <Jali />
        </div>
        {/* medallion panel */}
        <div className="relative flex min-h-0 flex-[2.4] items-center justify-center border-2 border-[#b58a45] bg-[#1d0e0b]/70 p-[6%] shadow-[inset_0_6px_18px_rgba(0,0,0,.75),0_1px_0_rgba(233,201,141,.35)]">
          <Rosette />
        </div>
        {/* lower panel */}
        <div className="relative flex-[1.6] border-2 border-[#b58a45] bg-[#1d0e0b]/70 shadow-[inset_0_6px_18px_rgba(0,0,0,.75),0_1px_0_rgba(233,201,141,.35)]">
          <div className="absolute inset-[10%] border border-[#e9c98d]/40" />
        </div>
      </div>

      {/* brass studs on outer and inner stiles */}
      {[isLeft ? "left-[1%]" : "right-[1%]", isLeft ? "right-[1%]" : "left-[1%]"].map((pos) => (
        <div
          key={pos}
          className={`absolute inset-y-[5%] w-[3.5%] min-w-3 ${pos}`}
          style={{ background: "radial-gradient(circle at 50% 50%, #fff0b8 0 1.5px, #c99a4c 3px, #6a4c1c 4.5px, transparent 5.5px) 0 0 / 100% 34px repeat-y" }}
        />
      ))}

      {/* brass ring handle */}
      <div className={`absolute top-[52%] ${isLeft ? "right-[7%]" : "left-[7%]"}`}>
        <div className="relative h-11 w-11 sm:h-16 sm:w-16">
          <div className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff0b8,#b58a45_60%,#5a3f14)] shadow-md sm:h-5 sm:w-5" />
          <div className="absolute inset-x-0 top-1.5 bottom-0 rounded-full border-[5px] border-[#c99a4c] shadow-[0_6px_10px_rgba(0,0,0,.7),inset_0_0_6px_rgba(0,0,0,.6)] sm:border-[7px]" />
        </div>
      </div>

      {/* depth shading */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(${isLeft ? "90deg" : "270deg"}, rgba(0,0,0,.5), transparent 18%, transparent 80%, rgba(255,214,140,.16))`,
        }}
      />
    </div>
  );
}

export default function PalaceDoors({ open, duration = 2.8 }: { open: boolean; duration?: number }) {
  const ease = [0.65, 0, 0.2, 1] as const;
  return (
    <div className="absolute inset-0 [perspective:1700px]" style={{ perspectiveOrigin: "50% 45%" }}>
      <m.div
        className="absolute inset-y-0 left-0 w-1/2 [transform-style:preserve-3d]"
        style={{ transformOrigin: "0% 50%" }}
        initial={false}
        animate={{ rotateY: open ? 108 : 0, filter: open ? "brightness(.55)" : "brightness(1)" }}
        transition={{ duration, ease }}
      >
        <Leaf side="left" />
      </m.div>
      <m.div
        className="absolute inset-y-0 right-0 w-1/2 [transform-style:preserve-3d]"
        style={{ transformOrigin: "100% 50%" }}
        initial={false}
        animate={{ rotateY: open ? -108 : 0, filter: open ? "brightness(.55)" : "brightness(1)" }}
        transition={{ duration, ease }}
      >
        <Leaf side="right" />
      </m.div>
      {/* the golden seam: light leaking between the doors before they open */}
      <m.div
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-linear-to-b from-transparent via-[#ffe3a1] to-transparent"
        style={{ boxShadow: "0 0 40px 14px rgba(255,214,140,.55), 0 0 120px 40px rgba(255,200,110,.25)" }}
        animate={{ opacity: open ? 0 : [0.6, 1, 0.6] }}
        transition={open ? { duration: 0.6 } : { duration: 3.2, repeat: Infinity }}
      />
    </div>
  );
}
