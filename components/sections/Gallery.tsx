"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { toMarathiDigits } from "@/lib/marathi";
import type { GalleryImage } from "@/lib/wedding-config";

function Lightbox({ images, index, onClose, onIndex }: { images: GalleryImage[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = images.length;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      onIndex((index + d + n) % n);
    },
    [index, n, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const img = images[index];
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
  };

  return (
    <m.div
      className="fixed inset-0 z-[130] flex flex-col bg-[#0e0206]/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="छायाचित्र पहा"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-champagne" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-lg">
          {toMarathiDigits(index + 1)} / {toMarathiDigits(n)}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="बंद करा" className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/50 hover:bg-champagne/10">
          <X size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <m.div
            key={index}
            custom={dir}
            className="absolute inset-x-2 inset-y-0 flex cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing sm:inset-x-16"
            variants={{
              enter: (d: number) => ({ x: d * 120, opacity: 0, scale: 0.95 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d * -120, opacity: 0, scale: 0.95 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={onDragEnd}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="100vw"
              priority
              draggable={false}
              className="max-h-full w-auto max-w-full select-none rounded-sm border border-champagne/50 object-contain shadow-2xl"
            />
          </m.div>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} aria-label="मागील छायाचित्र" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/60 bg-maroon/70 text-champagne hover:bg-maroon sm:flex">
          <ChevronLeft />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="पुढील छायाचित्र" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/60 bg-maroon/70 text-champagne hover:bg-maroon sm:flex">
          <ChevronRight />
        </button>
      </div>

      <p className="px-4 py-4 text-center font-deco text-xl text-champagne" onClick={(e) => e.stopPropagation()}>
        {img.alt}
      </p>
    </m.div>
  );
}

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="chhayachitre" className="relative bg-brown px-4 py-20 sm:py-28" aria-labelledby="gallery-title">
      <div className="lattice pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="॥ स्मृतिचित्रे ॥" title="आठवणींचा खजिना" subtitle="आमच्या सुंदर क्षणांची झलक" id="gallery-title" dark />

        <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {images.map((img, i) => (
            <Reveal key={img.src + i} delay={(i % 3) * 0.08} y={40} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${img.alt} — मोठे करून पहा`}
                className="group relative block w-full overflow-hidden rounded-sm border border-champagne/40 bg-maroon shadow-xl"
                style={{ aspectRatio: `${img.width} / ${img.height}` }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 360px"
                  className="object-cover transition duration-[1200ms] ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-linear-to-t from-[#140308]/80 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between px-3 pb-2.5 font-deco text-lg text-champagne opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {img.alt}
                  <ZoomIn size={18} aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox images={images} index={open} onClose={close} onIndex={setOpen} />}</AnimatePresence>
    </section>
  );
}
