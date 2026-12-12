import Image from "next/image";
import { CalendarDays, MapPin, Navigation } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { RoyalLink } from "../ui/RoyalButton";
import OrnamentalFrame from "../ui/OrnamentalFrame";
import { weddingConfig } from "@/lib/wedding-config";
import { formatMarathiDate } from "@/lib/marathi";
import type { SiteData } from "@/lib/data";

export default function Venue({ venue }: { venue: SiteData["venue"] }) {
  const embed = weddingConfig.venue.mapsEmbedUrl;
  return (
    <section id="vivahasthal" className="parchment relative px-4 py-20 sm:py-28" aria-labelledby="venue-title">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="॥ मंगल स्थान ॥" title="विवाहस्थळ" id="venue-title" />

        <div className="grid items-stretch gap-10 lg:grid-cols-2">
          <Reveal x={-30} y={0}>
            <div className="relative h-full min-h-[18rem] overflow-hidden rounded-t-[8rem] rounded-b-xl border-[5px] border-gold p-1.5 shadow-[0_30px_60px_-25px_rgba(75,16,28,.6)]">
              <div className="relative h-full min-h-[18rem] overflow-hidden rounded-t-[7.6rem] rounded-b-md">
                <Image
                  src={venue.photo}
                  alt={`${venue.name} — विवाहस्थळाचे छायाचित्र`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-maroon/60 via-transparent to-transparent" />
              </div>
            </div>
          </Reveal>

          <Reveal x={30} y={0}>
            <OrnamentalFrame className="h-full bg-ivory/70" padding="p-7 sm:p-10">
              <div className="flex h-full flex-col justify-center text-center lg:text-left">
                <p className="font-deco text-xl text-gold">शुभविवाह सोहळा येथे संपन्न होणार आहे</p>
                <h3 className="mt-1 font-display text-3xl font-extrabold text-maroon sm:text-4xl">{venue.name}</h3>

                <ul className="mt-6 space-y-4 text-lg text-brown">
                  <li className="flex items-start justify-center gap-3 lg:justify-start">
                    <CalendarDays className="mt-1.5 shrink-0 text-gold" size={20} aria-hidden="true" />
                    <span>{formatMarathiDate(weddingConfig.date)}</span>
                  </li>
                  <li className="flex items-start justify-center gap-3 lg:justify-start">
                    <MapPin className="mt-1.5 shrink-0 text-gold" size={20} aria-hidden="true" />
                    <span>{venue.address ?? "सविस्तर पत्ता आणि मार्गदर्शनासाठी खालील नकाशा पहा"}</span>
                  </li>
                </ul>
                {venue.note && <p className="mt-4 text-brown/80">{venue.note}</p>}

                {embed ? (
                  <div className="mt-6 overflow-hidden rounded-lg border border-gold/60">
                    <iframe
                      title={`${venue.name} — Google नकाशा`}
                      src={embed}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-56 w-full border-0"
                    />
                  </div>
                ) : null}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:justify-start sm:justify-center">
                  <RoyalLink href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" icon={<Navigation size={20} aria-hidden="true" />}>
                    मार्गदर्शन मिळवा
                  </RoyalLink>
                  <RoyalLink href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline" icon={<MapPin size={20} aria-hidden="true" />}>
                    Google नकाशावर पहा
                  </RoyalLink>
                </div>
              </div>
            </OrnamentalFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
