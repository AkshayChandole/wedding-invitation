"use client";

import { useEffect, useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { getRemaining, type Remaining } from "@/lib/countdown";
import { formatMarathiDate, toMarathiDigits } from "@/lib/marathi";
import { weddingConfig } from "@/lib/wedding-config";

function Unit({ value, label, max }: { value: number | null; label: string; max: number }) {
  const shown = value === null ? "–" : toMarathiDigits(value);
  const pct = value === null ? 0 : Math.min(1, value / max);
  const C = 2 * Math.PI * 46;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[9.5rem]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(233,201,141,.18)" strokeWidth="2.5" />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="url(#cdg)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - pct)}
          style={{ transition: "stroke-dashoffset .9s ease" }}
        />
        <defs>
          <linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3dba0" />
            <stop offset="1" stopColor="#b58a45" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* plain CSS animation (no JS exit animations) so it is reliable in every mobile browser */}
        <span
          key={shown}
          className="digit-in gold-text block font-display text-[2.1rem] font-extrabold leading-[2.6rem] sm:text-5xl sm:leading-[3.4rem]"
        >
          {shown}
        </span>
        <span className="text-sm text-ivory/85 sm:text-lg">{label}</span>
      </div>
    </div>
  );
}

export default function Countdown() {
  const [r, setR] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setR(getRemaining());
    tick();
    const id = window.setInterval(tick, 1000);
    // phones pause timers in background tabs / in-app browsers: refresh the moment we come back
    const onShow = () => tick();
    document.addEventListener("visibilitychange", onShow);
    window.addEventListener("pageshow", onShow);
    window.addEventListener("focus", onShow);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onShow);
      window.removeEventListener("pageshow", onShow);
      window.removeEventListener("focus", onShow);
    };
  }, []);

  return (
    <section id="ulatganati" className="lattice relative overflow-hidden bg-maroon px-4 py-20 sm:py-28" aria-labelledby="cd-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(181,138,69,.22),transparent_65%)]" />
      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="॥ शुभमुहूर्त ॥"
          title="मंगलक्षणांची उलटगणती"
          subtitle={formatMarathiDate(weddingConfig.date)}
          id="cd-title"
          dark
        />
        <Reveal>
          {r?.done ? (
            <p className="text-center font-display text-3xl font-bold text-champagne sm:text-5xl">आजचा दिवस मंगलमय! ॥ शुभमंगल सावधान ॥</p>
          ) : (
            <div role="timer" aria-live="off" aria-label="विवाह सोहळ्यापर्यंत उरलेला वेळ" className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
              <Unit value={r ? r.days : null} label="दिवस" max={365} />
              <Unit value={r ? r.hours : null} label="तास" max={24} />
              <Unit value={r ? r.minutes : null} label="मिनिटे" max={60} />
              <Unit value={r ? r.seconds : null} label="सेकंद" max={60} />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
