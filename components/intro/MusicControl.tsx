"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { VolumeX } from "lucide-react";
import { weddingConfig } from "@/lib/wedding-config";

interface MusicCtx {
  playing: boolean;
  /** Must be called from a user gesture (tap / click). */
  start: () => void;
  toggle: () => void;
}

const Ctx = createContext<MusicCtx>({ playing: false, start: () => {}, toggle: () => {} });
export const useMusic = () => useContext(Ctx);

const VOLUME = 0.8;

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio(weddingConfig.music.src);
    a.loop = true;
    a.preload = "none"; // download only after the visitor interacts
    audioRef.current = a;
    return () => {
      a.pause();
      if (fadeRef.current) window.clearInterval(fadeRef.current);
    };
  }, []);

  const fadeTo = useCallback((target: number, ms: number, done?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const from = a.volume;
    const steps = 20;
    let i = 0;
    fadeRef.current = window.setInterval(() => {
      i++;
      a.volume = Math.min(1, Math.max(0, from + (target - from) * (i / steps)));
      if (i >= steps) {
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        done?.();
      }
    }, ms / steps);
  }, []);

  const start = useCallback(() => {
    const a = audioRef.current;
    if (!a || !a.paused) return;
    a.volume = 0;
    a.play()
      .then(() => {
        setPlaying(true);
        fadeTo(VOLUME, 2500);
      })
      .catch(() => setPlaying(false));
  }, [fadeTo]);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) start();
    else {
      setPlaying(false);
      fadeTo(0, 500, () => a.pause());
    }
  }, [fadeTo, start]);

  // Pause when the page is hidden (tab switch / WhatsApp switch), resume if it was playing
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    let wasPlaying = false;
    const onVis = () => {
      if (document.hidden) {
        wasPlaying = !a.paused;
        a.pause();
      } else if (wasPlaying) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const value = useMemo(() => ({ playing, start, toggle }), [playing, start, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Floating mute / unmute button. */
export default function MusicControl({ className = "" }: { className?: string }) {
  const { playing, toggle } = useMusic();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "संगीत बंद करा" : "संगीत सुरू करा"}
      className={`group fixed right-3 z-[120] flex h-12 w-12 items-center justify-center rounded-full border border-champagne/70 bg-maroon/90 text-champagne shadow-[0_8px_24px_-6px_rgba(0,0,0,.6)] backdrop-blur transition hover:scale-105 hover:bg-burgundy ${className}`}
    >
      {playing ? (
        <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-champagne"
              style={{ height: "40%", animation: `eq 0.9s ease-in-out ${i * 0.15}s infinite` }}
            />
          ))}
        </span>
      ) : (
        <VolumeX size={22} aria-hidden="true" />
      )}
      <style>{`@keyframes eq { 0%,100% { height: 25%; } 50% { height: 100%; } }`}</style>
    </button>
  );
}
