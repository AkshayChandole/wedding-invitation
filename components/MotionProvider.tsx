"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

// Load Framer Motion features lazily (keeps the initial bundle small)
// and honour the visitor's "reduce motion" system setting everywhere.
const loadFeatures = () => import("framer-motion").then((m) => m.domMax);

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
