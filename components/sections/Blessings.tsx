import Reveal from "../ui/Reveal";
import GoldDust from "../ui/GoldDust";
import GoldDivider from "../ui/GoldDivider";
import { Diya } from "../ui/Ornaments";
import { weddingConfig } from "@/lib/wedding-config";
import { formatMarathiDate } from "@/lib/marathi";

export default function Blessings() {
  const { groom, bride } = weddingConfig;
  return (
    <section id="shubhashirvad" className="lattice relative overflow-hidden bg-maroon px-4 pb-32 pt-24 text-center lg:pb-16 sm:pt-32" aria-labelledby="bless-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(233,201,141,.28),transparent_60%)]" />
      <GoldDust count={22} />

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <p className="font-deco text-xl text-champagne sm:text-2xl">॥ शुभाशीर्वाद ॥</p>
          <h2 id="bless-title" className="gold-text gold-text-anim mt-2 font-display text-[2rem] font-extrabold leading-snug sm:text-5xl">
            आपली उपस्थिती, हाच आमच्यासाठी अनमोल आशीर्वाद!
          </h2>
          <GoldDivider className="mt-5" tone="text-champagne/80" />
          <p className="mx-auto mt-6 max-w-xl text-xl leading-loose text-ivory/90 sm:text-2xl">
            आपल्या शुभाशीर्वादाने आमच्या नव्या आयुष्याची सुरुवात मंगलमय होवो.
          </p>
        </Reveal>

        <Reveal delay={0.2} scale={0.8} className="my-14 flex items-end justify-center gap-6 sm:gap-14">
          <Diya size={72} className="hidden sm:block" />
          <Diya size={120} />
          <Diya size={72} className="hidden sm:block" />
        </Reveal>

        <Reveal delay={0.3}>
          <p className="gold-text gold-text-anim font-deco text-[2.1rem] leading-snug sm:text-6xl">॥ शुभमंगल सावधान ॥</p>
        </Reveal>

        <div className="mt-20">
          <div className="paithani opacity-80" aria-hidden="true" />
          <p className="mt-6 font-display text-2xl font-bold text-champagne">
            {groom.mr} ♥ {bride.mr}
          </p>
          <p className="mt-1 text-lg text-ivory/80">{formatMarathiDate(weddingConfig.date)}</p>
          <p className="mt-6 text-sm text-ivory/50">सस्नेह निमंत्रणासह — आपल्या प्रतीक्षेत</p>
        </div>
      </div>
    </section>
  );
}
