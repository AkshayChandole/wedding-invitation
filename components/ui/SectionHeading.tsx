import GoldDivider from "./GoldDivider";
import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  id?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle, dark = false, id }: Props) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      {eyebrow && (
        <p className={`font-deco text-lg sm:text-xl ${dark ? "text-champagne" : "text-gold"}`}>{eyebrow}</p>
      )}
      <h2
        id={id}
        className={`mt-1 text-[2.1rem] font-bold leading-snug sm:text-5xl ${dark ? "gold-text" : "text-maroon"}`}
      >
        {title}
      </h2>
      <GoldDivider className="mt-4" tone={dark ? "text-champagne/80" : "text-gold"} />
      {subtitle && (
        <p className={`mx-auto mt-5 max-w-xl text-lg ${dark ? "text-ivory/80" : "text-brown/75"}`}>{subtitle}</p>
      )}
    </Reveal>
  );
}
