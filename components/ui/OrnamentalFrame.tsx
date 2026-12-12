import { CornerFlourish } from "./Ornaments";

interface Props {
  children: React.ReactNode;
  className?: string;
  /** colour of the gold line (tailwind text-* class) */
  tone?: string;
  /** padding inside the frame */
  padding?: string;
}

/** Double gold border with four hand-drawn corner flourishes. */
export default function OrnamentalFrame({ children, className = "", tone = "text-gold", padding = "p-6 sm:p-10" }: Props) {
  const corner = `absolute h-10 w-10 sm:h-14 sm:w-14 ${tone}`;
  return (
    <div className={`relative ${className}`}>
      <div className={`pointer-events-none absolute inset-0 border ${tone} border-current opacity-80`} aria-hidden="true" />
      <div className={`pointer-events-none absolute inset-[7px] border ${tone} border-current opacity-40`} aria-hidden="true" />
      <CornerFlourish className={`${corner} left-0 top-0`} />
      <CornerFlourish className={`${corner} right-0 top-0 rotate-90`} />
      <CornerFlourish className={`${corner} bottom-0 right-0 rotate-180`} />
      <CornerFlourish className={`${corner} bottom-0 left-0 -rotate-90`} />
      <div className={`relative ${padding}`}>{children}</div>
    </div>
  );
}
