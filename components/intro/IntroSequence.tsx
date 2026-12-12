"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Heart, SkipForward } from "lucide-react";
import PalaceDoors from "./PalaceDoors";
import PalaceInterior from "./PalaceInterior";
import GaneshWelcome from "./GaneshWelcome";
import MusicControl, { useMusic } from "./MusicControl";
import SplitText from "../ui/SplitText";
import RoyalButton from "../ui/RoyalButton";
import { weddingConfig } from "@/lib/wedding-config";
import { formatMarathiDate, toMarathiDigits } from "@/lib/marathi";

type Stage = "doors" | "opening" | "welcome" | "couple";

export default function IntroSequence({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<Stage>("doors");
  const { start } = useMusic();
  const reduced = useReducedMotion();
  const timers = useRef<number[]>([]);
  const k = reduced ? 0.25 : 1; // time scale for reduced motion

  const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms * k));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== "doors") return;
    start(); // user gesture -> shehnai begins
    setStage("opening");
    at(2100, () => setStage("welcome"));
    at(5600, () => setStage("couple"));
    at(15500, onDone);
  };

  const { groom, bride } = weddingConfig;
  const date = `${toMarathiDigits(24)} जानेवारी ${toMarathiDigits(2027)}`;
  const opened = stage !== "doors";

  return (
    <m.div
      className="fixed inset-0 z-[110] overflow-hidden bg-[#140308] text-champagne"
      role="dialog"
      aria-modal="true"
      aria-label="शाही स्वागत"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* interior revealed behind the doors; slow dolly-in while the doors open */}
      <m.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: opened ? 1.12 : 1 }}
        transition={{ duration: 9, ease: "easeOut" }}
      >
        <PalaceInterior />
      </m.div>
      <m.div
        className="absolute inset-0 bg-[#140308]"
        initial={false}
        animate={{ opacity: stage === "couple" ? 0.76 : stage === "welcome" ? 0.5 : stage === "opening" ? 0.05 : 0.85 }}
        transition={{ duration: stage === "opening" ? 2.2 : 1.6 }}
      />

      {/* doors */}
      <m.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: stage === "welcome" || stage === "couple" ? 0 : 1 }}
        transition={{ duration: 1.2 }}
        style={{ pointerEvents: opened ? "none" : "auto" }}
      >
        <PalaceDoors open={opened} />
      </m.div>

      {/* pre-open: lintel + call to action */}
      <AnimatePresence>
        {stage === "doors" && (
          <m.div
            key="cta"
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between py-[7svh] text-center"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.7 } }}
          >
            <m.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 }}>
              <p className="gold-text gold-text-anim font-deco text-[1.6rem] sm:text-4xl">॥ श्री गणेशाय नमः ॥</p>
              <p className="mt-1 text-sm text-champagne/80 sm:text-lg">शुभविवाह निमंत्रण</p>
            </m.div>

            <m.div
              className="pointer-events-auto rounded-[2rem] border border-champagne/60 bg-[#2a0a10]/80 px-6 py-6 shadow-[0_0_60px_rgba(233,201,141,.35)] backdrop-blur-sm sm:px-10 sm:py-8"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
            >
              <p className="gold-text font-display text-[1.7rem] font-bold sm:text-4xl">
                {groom.first} <Heart className="inline -translate-y-0.5 fill-current text-champagne" size={22} aria-hidden="true" /> {bride.first}
              </p>
              <p className="mt-1 text-champagne/85">{date}</p>
              <RoyalButton onClick={open} className="mt-5 w-full" aria-label="आमंत्रण उघडा, संगीतासह">
                आमंत्रण उघडा
              </RoyalButton>
              <p className="mt-3 text-sm text-champagne/60">शहनाईच्या सुरांसह अनुभव घ्या</p>
            </m.div>

            <p className="text-xs text-champagne/60 sm:text-sm">द्वार उघडण्यासाठी वरील बटण दाबा</p>
          </m.div>
        )}
      </AnimatePresence>

      {/* storytelling stages */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5">
        <AnimatePresence mode="wait">
          {stage === "welcome" && <GaneshWelcome key="welcome" />}
          {stage === "couple" && (
            <m.div
              key="couple"
              className="pointer-events-auto flex max-w-3xl flex-col items-center text-center"
              exit={{ opacity: 0, transition: { duration: 0.6 } }}
            >
              <SplitText
                as="h1"
                text={groom.mr}
                className="gold-text gold-text-anim font-display text-[2.7rem] font-extrabold leading-tight sm:text-7xl"
                delay={0.2}
              />
              <m.span
                className="my-2 text-gold"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: [0, 1.4, 1] }}
                transition={{ delay: 1.6, duration: 0.9 }}
              >
                <Heart className="fill-current text-[#d9546b] drop-shadow-[0_0_14px_rgba(217,84,107,.7)]" size={34} aria-label="♥" />
              </m.span>
              <SplitText
                as="h1"
                text={bride.mr}
                className="gold-text gold-text-anim font-display text-[2.7rem] font-extrabold leading-tight sm:text-7xl"
                delay={2}
              />
              <m.p
                className="mt-6 font-deco text-2xl text-champagne sm:text-4xl"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.8, duration: 1 }}
              >
                ॥ सस्नेह निमंत्रण ॥
              </m.p>
              <m.p
                className="mt-2 font-display text-xl font-semibold text-ivory sm:text-3xl"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4.6, duration: 1 }}
              >
                {formatMarathiDate(weddingConfig.date)}
              </m.p>
              <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5.6, duration: 1 }}>
                <RoyalButton onClick={onDone} className="mt-8">
                  प्रवेश करा
                </RoyalButton>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* skip */}
      <button
        type="button"
        onClick={onDone}
        className="absolute right-3 top-3 z-20 flex min-h-11 items-center gap-1.5 rounded-full border border-champagne/50 bg-black/40 px-4 text-sm text-champagne backdrop-blur transition hover:bg-black/60 sm:right-6 sm:top-6"
      >
        <SkipForward size={16} aria-hidden="true" />
        सोडून द्या
      </button>

      {opened && <MusicControl className="bottom-4 sm:bottom-6" />}
    </m.div>
  );
}
