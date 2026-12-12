"use client";

import { m } from "framer-motion";

function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    // Grapheme clusters keep Devanagari conjuncts and matras intact
    const seg = new (Intl as unknown as { Segmenter: new (l: string, o: object) => { segment: (s: string) => Iterable<{ segment: string }> } }).Segmenter("mr", { granularity: "grapheme" });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return text.split(/(\s+)/);
}

interface Props {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "p";
}

/** Letter-by-letter rise (by grapheme cluster, safe for Marathi). */
export default function SplitText({ text, className = "", delay = 0, stagger = 0.06, as = "span" }: Props) {
  const Tag = m[as];
  const chars = graphemes(text);
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {chars.map((c, i) =>
        c.trim() === "" ? (
          <span key={i} aria-hidden="true">&nbsp;</span>
        ) : (
          <m.span
            key={i}
            aria-hidden="true"
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 40, rotateX: 70, filter: "blur(8px)" },
              show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {c}
          </m.span>
        ),
      )}
    </Tag>
  );
}
