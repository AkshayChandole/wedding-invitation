import Image from "next/image";
import { Heart } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { weddingConfig } from "@/lib/wedding-config";

function Portrait({ src, name, role, bio, delay }: { src: string; name: string; role: string; bio: string | null; delay: number }) {
  return (
    <Reveal delay={delay} className="mx-auto w-full max-w-[22rem]">
      <figure className="group text-center">
        {/* royal arched portrait frame */}
        <div className="relative mx-auto rounded-t-[999px] bg-linear-to-b from-champagne via-gold to-[#7a5a22] p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]">
          <div className="rounded-t-[999px] bg-peacock p-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border border-champagne/60">
              <Image
                src={src}
                alt={`${name} यांचे छायाचित्र`}
                fill
                sizes="(max-width: 768px) 80vw, 352px"
                className="object-cover transition duration-[1500ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0d2a22]/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>
        <figcaption className="mt-6">
          <p className="font-deco text-xl text-champagne">{role}</p>
          <h3 className="gold-text mt-1 font-display text-3xl font-extrabold sm:text-4xl">{name}</h3>
          {bio && <p className="mx-auto mt-3 max-w-xs text-ivory/80">{bio}</p>}
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function CoupleIntroduction() {
  const { groom, bride, portraits } = weddingConfig;
  return (
    <section id="parichay" className="lattice relative overflow-hidden bg-peacock px-4 py-20 sm:py-28" aria-labelledby="parichay-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(233,201,141,.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading eyebrow="॥ शुभदृष्टी ॥" title="वधू-वर परिचय" id="parichay-title" dark />
        <div className="grid items-center gap-14 md:grid-cols-[1fr_auto_1fr] md:gap-8">
          <Portrait src={portraits.groom} name={groom.mr} role="वर" bio={portraits.groomBio} delay={0} />
          <Reveal delay={0.3} className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne/70 bg-maroon shadow-[0_0_40px_rgba(233,201,141,.35)]">
              <Heart className="fill-[#d9546b] text-[#d9546b]" size={26} aria-label="♥" />
            </div>
          </Reveal>
          <Portrait src={portraits.bride} name={bride.mr} role="वधू" bio={portraits.brideBio} delay={0.15} />
        </div>
      </div>
    </section>
  );
}
