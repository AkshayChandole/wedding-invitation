import OrnamentalFrame from "../ui/OrnamentalFrame";
import GoldDivider from "../ui/GoldDivider";
import Reveal from "../ui/Reveal";
import { Paisley } from "../ui/Ornaments";
import { weddingConfig } from "@/lib/wedding-config";
import { formatMarathiDate } from "@/lib/marathi";

export default function Invitation({ venueName }: { venueName: string }) {
  const { groom, bride, families } = weddingConfig;
  return (
    <section id="nimantran" className="ivory-bg relative px-4 py-20 sm:py-28" aria-labelledby="inv-title">
      <Paisley className="absolute left-3 top-10 hidden h-40 text-gold/25 md:block" />
      <Paisley className="absolute bottom-10 right-3 hidden h-40 rotate-180 text-gold/25 md:block" />

      <Reveal className="mx-auto max-w-3xl" y={50}>
        <div className="parchment relative rotate-0 p-3 shadow-[0_30px_60px_-20px_rgba(75,16,28,.45)] sm:p-5">
          <OrnamentalFrame padding="px-5 py-12 sm:px-16 sm:py-16">
            <div className="text-center">
              <p className="font-deco text-2xl text-maroon sm:text-3xl">॥ श्री गणेशाय नमः ॥</p>
              <h2 id="inv-title" className="mt-2 font-display text-2xl font-bold text-maroon sm:text-4xl">
                शुभविवाह निमंत्रण
              </h2>
              <GoldDivider className="my-5" />

              <p className="mx-auto max-w-xl text-lg leading-loose text-brown sm:text-xl">
                श्री गणेशाच्या कृपेने आणि कुलदैवतांच्या आशीर्वादाने,
              </p>

              <p className="my-5 font-display text-4xl font-extrabold leading-snug text-maroon sm:text-6xl">
                <span>{groom.first}</span>
                <span className="mx-3 font-deco text-2xl font-normal text-gold sm:text-4xl">आणि</span>
                <span>{bride.first}</span>
              </p>

              <p className="mx-auto max-w-xl text-lg leading-loose text-brown sm:text-xl">
                यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.
              </p>

              {(families.groom || families.bride) && (
                <div className="mx-auto mt-6 grid max-w-xl gap-3 text-base text-brown/90 sm:grid-cols-2">
                  {families.groom && <p>चि. {groom.first} — {families.groom} यांचे सुपुत्र</p>}
                  {families.bride && <p>चि. सौ. कां. {bride.first} — {families.bride} यांची सुकन्या</p>}
                </div>
              )}

              <div className="paithani mx-auto my-8 max-w-sm" aria-hidden="true" />

              <p className="font-display text-2xl font-bold text-maroon sm:text-3xl">{formatMarathiDate(weddingConfig.date)}</p>
              <p className="mt-1 text-lg text-brown/85">{venueName}</p>

              <p className="mt-8 font-deco text-xl text-gold sm:text-2xl">आपले नम्र — {groom.first} व {bride.first}</p>
            </div>
          </OrnamentalFrame>
          {/* wax-style seal */}
          <div
            className="absolute -bottom-7 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-2 border-champagne bg-[radial-gradient(circle_at_35%_30%,#8b2335,#4b101c)] font-deco text-xl text-champagne shadow-xl sm:h-20 sm:w-20 sm:text-2xl"
            aria-hidden="true"
          >
            शुभ
          </div>
        </div>
      </Reveal>
    </section>
  );
}
