"use client";

import { useId } from "react";
import { m } from "framer-motion";

/** Stylised gold line-art Ganesh within a lotus halo. */
export function GaneshArt({ className = "" }: { className?: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gold = `gold${u}`, halo = `halo${u}`, skin = `skin${u}`;
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="श्री गणेश">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e2a8" />
          <stop offset=".5" stopColor="#c99a4c" />
          <stop offset="1" stopColor="#8a6325" />
        </linearGradient>
        <radialGradient id={halo} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffe6a6" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffe6a6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={skin} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b2335" />
          <stop offset="1" stopColor="#4b101c" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="205" r="190" fill={`url(#${halo})`} />
      <circle cx="200" cy="205" r="168" fill="none" stroke={`url(#${gold})`} strokeWidth="2" />
      <circle cx="200" cy="205" r="158" fill="none" stroke="#e9c98d" strokeOpacity=".5" strokeDasharray="2 7" strokeWidth="2" />

      {/* lotus seat */}
      <g fill="none" stroke={`url(#${gold})`} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M200 390c-70-6-120-40-134-86 40 6 96 30 134 86Z" />
        <path d="M200 390c70-6 120-40 134-86-40 6-96 30-134 86Z" />
        <path d="M200 390c-34-14-56-46-58-90 30 18 52 50 58 90Z" />
        <path d="M200 390c34-14 56-46 58-90-30 18-52 50-58 90Z" />
        <path d="M200 390c-14-26-14-58 0-92 14 34 14 66 0 92Z" />
      </g>

      {/* ears */}
      <g fill={`url(#${skin})`} stroke={`url(#${gold})`} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M142 150C84 112 46 170 60 232c10 38 54 38 84-4 6-24 4-52-2-78Z" />
        <path d="M258 150c58-38 96 20 82 82-10 38-54 38-84-4-6-24-4-52 2-78Z" />
      </g>
      <g fill="none" stroke="#e9c98d" strokeOpacity=".55" strokeWidth="1.6">
        <path d="M134 168c-34-18-58 8-52 48 6 22 28 24 44 6" />
        <path d="M266 168c34-18 58 8 52 48-6 22-28 24-44 6" />
      </g>

      {/* head */}
      <path d="M200 96c-52 0-80 38-80 82 0 36 20 62 46 76h68c26-14 46-40 46-76 0-44-28-82-80-82Z" fill={`url(#${skin})`} stroke={`url(#${gold})`} strokeWidth="2.5" />

      {/* crown */}
      <g stroke={`url(#${gold})`} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M146 112c-4-30 14-52 54-72 40 20 58 42 54 72-20-10-36-14-54-14s-34 4-54 14Z" fill="#c99a4c" fillOpacity=".92" />
        <path d="M200 40v22M176 52l8 18M224 52l-8 18" fill="none" />
        <circle cx="200" cy="82" r="7" fill="#fff0b8" />
        <circle cx="170" cy="96" r="4.5" fill="#8b2335" />
        <circle cx="230" cy="96" r="4.5" fill="#8b2335" />
      </g>

      {/* forehead tilak */}
      <g stroke="#e9c98d" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d="M200 120v22" />
        <path d="M184 124c0 14 7 20 16 20s16-6 16-20" />
      </g>
      <circle cx="200" cy="134" r="3.6" fill="#ffefb0" />

      {/* eyes */}
      <g>
        <path d="M168 164c8-8 20-8 26 0-8 6-18 6-26 0Z" fill="#fff0b8" />
        <path d="M206 164c6-8 18-8 26 0-8 6-18 6-26 0Z" fill="#fff0b8" />
        <circle cx="181" cy="164" r="3.4" fill="#281b19" />
        <circle cx="219" cy="164" r="3.4" fill="#281b19" />
        <path d="M164 154c10-8 24-8 32-2M204 152c8-6 22-6 32 2" fill="none" stroke="#e9c98d" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* trunk + tusk */}
      <path d="M194 178c-12 40-10 74 14 98 18 16 46 8 44-14-2-18-24-16-26 0" fill="none" stroke={`url(#${gold})`} strokeWidth="26" strokeLinecap="round" />
      <path d="M194 178c-12 40-10 74 14 98 18 16 46 8 44-14-2-18-24-16-26 0" fill="none" stroke="#6a1a28" strokeWidth="19" strokeLinecap="round" />
      <path d="M194 188c-8 30-6 56 8 78" fill="none" stroke="#e9c98d" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
      <path d="M226 214c14 22 12 44-4 58" fill="none" stroke="#fff3d0" strokeWidth="9" strokeLinecap="round" />

      {/* necklace */}
      <path d="M124 262c28 40 124 40 152 0" fill="none" stroke={`url(#${gold})`} strokeWidth="3" />
      {[148, 172, 200, 228, 252].map((x, i) => (
        <circle key={x} cx={x} cy={[281, 291, 295, 291, 281][i]} r="5" fill="#ffefb0" stroke="#8a6325" />
      ))}
    </svg>
  );
}

export default function GaneshWelcome() {
  return (
    <m.div
      className="flex flex-col items-center text-center"
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -30, transition: { duration: 0.7 } }}
      variants={{ show: { transition: { staggerChildren: 0.35 } } }}
    >
      <m.div
        variants={{ hidden: { opacity: 0, scale: 0.7, filter: "blur(10px)" }, show: { opacity: 1, scale: 1, filter: "blur(0px)" } }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <GaneshArt className="h-[min(52vw,52svh,340px)] w-[min(52vw,52svh,340px)] drop-shadow-[0_0_40px_rgba(233,201,141,.45)]" />
      </m.div>
      <m.p
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 1 }}
        className="gold-text gold-text-anim mt-4 font-deco text-[1.9rem] sm:text-5xl"
      >
        ॥ श्री गणेशाय नमः ॥
      </m.p>
      <m.p
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 1 }}
        className="mt-2 text-lg text-champagne/90 sm:text-xl"
      >
        आपले मंगलमय स्वागत आहे
      </m.p>
    </m.div>
  );
}
