import { Lotus } from "./Ornaments";

export default function GoldDivider({ className = "", tone = "text-gold" }: { className?: string; tone?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${tone} ${className}`} role="presentation">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-current sm:w-28" />
      <Lotus className="h-7 w-12" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-current sm:w-28" />
    </div>
  );
}
