import { CalendarDays, Clock, Flame, Flower2, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { Lotus } from "../ui/Ornaments";
import type { EventTheme, WeddingEvent } from "@/lib/wedding-config";
import { formatMarathiDate } from "@/lib/marathi";

const themes: Record<EventTheme, { card: string; title: string; text: string; accent: string; Icon: typeof Flower2; ring: string }> = {
  haldi: {
    card: "bg-linear-to-br from-[#f3c93a] via-[#e8b422] to-[#c98a0e]",
    title: "text-[#3b2200]",
    text: "text-[#3b2200]/85",
    accent: "text-[#7a4a00]",
    Icon: Flower2,
    ring: "border-[#7a4a00]/50",
  },
  wedding: {
    card: "bg-linear-to-br from-[#6a1626] via-maroon to-[#33080f]",
    title: "gold-text",
    text: "text-ivory/90",
    accent: "text-champagne",
    Icon: Flame,
    ring: "border-champagne/60",
  },
  reception: {
    card: "bg-linear-to-br from-[#f6e7c3] via-champagne to-[#caa465]",
    title: "text-maroon",
    text: "text-brown/85",
    accent: "text-maroon",
    Icon: Sparkles,
    ring: "border-maroon/40",
  },
};

function EventCard({ e, i }: { e: WeddingEvent; i: number }) {
  const t = themes[e.theme];
  return (
    <Reveal delay={i * 0.15} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-t-[7rem] rounded-b-2xl p-1.5 shadow-[0_25px_50px_-20px_rgba(40,27,25,.6)] transition duration-500 hover:-translate-y-2 ${t.card}`}
        aria-labelledby={`ev-${e.id}`}
      >
        <div className={`relative flex h-full flex-col items-center rounded-t-[6.6rem] rounded-b-xl border px-6 pb-9 pt-14 text-center ${t.ring}`}>
          <Lotus className={`absolute inset-x-0 bottom-3 mx-auto h-8 w-14 opacity-30 ${t.accent}`} />
          <div className={`flex h-14 w-14 items-center justify-center rounded-full border ${t.ring} ${t.accent}`}>
            <t.Icon size={26} aria-hidden="true" />
          </div>
          <h3 id={`ev-${e.id}`} className={`mt-4 font-display text-3xl font-extrabold ${t.title}`}>
            {e.title}
          </h3>
          <p className={`mt-2 max-w-[16rem] text-base ${t.text}`}>{e.tagline}</p>

          <div className={`my-5 h-px w-24 bg-current opacity-40 ${t.accent}`} />

          <dl className={`space-y-2 text-lg ${t.text}`}>
            <div className="flex items-center justify-center gap-2">
              <CalendarDays size={18} className={t.accent} aria-hidden="true" />
              <dt className="sr-only">तारीख</dt>
              <dd className={e.date ? "font-semibold" : "italic opacity-80"}>
                {e.date ? formatMarathiDate(e.date) : "तारीख लवकरच कळविण्यात येईल"}
              </dd>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock size={18} className={t.accent} aria-hidden="true" />
              <dt className="sr-only">वेळ</dt>
              <dd className={e.time ? "font-semibold" : "italic opacity-80"}>{e.time ?? "वेळ लवकरच कळविण्यात येईल"}</dd>
            </div>
          </dl>
          {e.note && <p className={`mt-3 text-base ${t.text}`}>{e.note}</p>}
        </div>
      </article>
    </Reveal>
  );
}

export default function WeddingEvents({ events }: { events: WeddingEvent[] }) {
  return (
    <section id="karyakram" className="ivory-bg relative px-4 py-20 sm:py-28" aria-labelledby="karyakram-title">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="॥ मंगल कार्य ॥" title="शुभकार्य" subtitle="आपल्या सहभागाने सोहळ्याची शोभा वाढेल" id="karyakram-title" />
        <div className="grid gap-8 md:grid-cols-3">
          {events.map((e, i) => (
            <EventCard key={e.id} e={e} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
