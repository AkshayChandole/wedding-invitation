"use client";

import { m } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}

/** Fade + rise into view once. */
export default function Reveal({ children, delay = 0, y = 28, x = 0, scale = 1, className }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y, x, scale: scale === 1 ? 1 : scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
