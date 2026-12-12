"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroSequence from "./IntroSequence";
import MusicControl from "./MusicControl";

/**
 * Wraps the whole page. Shows the cinematic palace intro first; the real page
 * stays in the DOM (good for SEO / link previews) but is `inert` until the intro ends.
 * Add `?intro=0` to the URL to bypass the intro.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("intro") === "0") setDone(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("intro-lock", !done);
    if (done) window.scrollTo(0, 0);
    return () => document.body.classList.remove("intro-lock");
  }, [done]);

  return (
    <>
      <AnimatePresence>{!done && <IntroSequence key="intro" onDone={() => setDone(true)} />}</AnimatePresence>
      <div inert={!done} aria-hidden={!done}>
        {children}
      </div>
      {done && <MusicControl className="bottom-24 lg:bottom-6" />}
    </>
  );
}
