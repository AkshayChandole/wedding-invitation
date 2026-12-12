"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { Heart } from "lucide-react";
import PalaceInterior from "../intro/PalaceInterior";
import { GaneshArt } from "../intro/GaneshWelcome";
import { weddingConfig } from "@/lib/wedding-config";
import { formatMarathiDate } from "@/lib/marathi";

export default function Hero({ venueName }: { venueName: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const { groom, bride } = weddingConfig;

  return (
    <section id="home" ref={ref} className="relative flex min-h-svh items-center justify-center overflow-hidden text-center" aria-labelledby="hero-title">
      <m.div className="absolute inset-[-8%]" style={{ y: bgY }}>
        <PalaceInterior />
      </m.div>
      <div className="absolute inset-0 bg-[#140308]/55" />

      {/* decorative gold border */}
      <div className="pointer-events-none absolute inset-3 border border-champagne/55 sm:inset-6" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[18px] border border-champagne/25 sm:inset-[34px]" aria-hidden="true" />

      <m.div style={{ opacity: fade }} className="relative z-10 flex flex-col items-center px-6 pb-24 pt-24 lg:pb-12">
        <m.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.1 }}>
          <GaneshArt className="h-28 w-28 drop-shadow-[0_0_28px_rgba(233,201,141,.5)] sm:h-36 sm:w-36" />
        </m.div>
        <m.p
          className="gold-text gold-text-anim mt-2 font-deco text-2xl sm:text-4xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          ॥ श्री गणेशाय नमः ॥
        </m.p>

        <h1 id="hero-title" className="mt-5 flex flex-col items-center font-display font-extrabold leading-tight">
          <span className="sr-only">{`${groom.mr} आणि ${bride.mr}`}</span>
          <m.span
            aria-hidden="true"
            className="gold-text gold-text-anim text-[2.9rem] sm:text-7xl lg:text-8xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
          >
            {groom.mr}
          </m.span>
          <m.span
            aria-hidden="true"
            className="my-1 text-[#d9546b] sm:my-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: [0, 1.3, 1] }}
            transition={{ duration: 1, delay: 1.3 }}
          >
            <Heart className="fill-current drop-shadow-[0_0_14px_rgba(217,84,107,.7)]" size={34} />
          </m.span>
          <m.span
            aria-hidden="true"
            className="gold-text gold-text-anim text-[2.9rem] sm:text-7xl lg:text-8xl"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.9 }}
          >
            {bride.mr}
          </m.span>
        </h1>

        <m.p
          className="mt-6 font-deco text-2xl text-champagne sm:text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          ॥ सस्नेह निमंत्रण ॥
        </m.p>

        <m.div
          className="mt-4 border-y border-champagne/60 px-6 py-3 sm:px-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.9 }}
        >
          <p className="font-display text-xl font-semibold text-ivory sm:text-3xl">{formatMarathiDate(weddingConfig.date)}</p>
          <p className="mt-0.5 text-base text-champagne/85 sm:text-lg">{venueName}</p>
        </m.div>

        <m.a
          href="#nimantran"
          className="mt-10 flex flex-col items-center gap-2 text-sm text-champagne/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          aria-label="खाली स्क्रोल करा"
        >
          <span>खाली स्क्रोल करा</span>
          <span className="relative h-9 w-[22px] rounded-full border-2 border-champagne/70">
            <span className="absolute left-1/2 top-1.5 h-2 w-[3px] -translate-x-1/2 rounded-full bg-champagne" style={{ animation: "scroll-cue 1.6s ease-in-out infinite" }} />
          </span>
        </m.a>
      </m.div>

      <div className="paithani absolute inset-x-0 bottom-0 opacity-70" aria-hidden="true" />
    </section>
  );
}
