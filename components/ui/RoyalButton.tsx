import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "gold" | "outline" | "maroon" | "ghost-light";

const styles: Record<Variant, string> = {
  gold: "bg-linear-to-b from-champagne to-gold text-maroon border-champagne shadow-[0_6px_24px_-6px_rgba(181,138,69,.7)] hover:from-[#f6dda8] hover:to-[#c39a52]",
  outline: "border-gold text-maroon hover:bg-gold/15",
  maroon: "bg-maroon text-champagne border-maroon hover:bg-burgundy",
  "ghost-light": "border-champagne/70 text-champagne hover:bg-champagne/10",
};

type CommonProps = { variant?: Variant; icon?: React.ReactNode; className?: string; children: React.ReactNode };

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full border px-8 py-3 font-display text-base font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg";

function Inner({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-20 bg-white/40 opacity-0 blur-md transition duration-700 group-hover:left-[130%] group-hover:opacity-100"
      />
      {icon}
      <span className="relative">{children}</span>
    </>
  );
}

export function RoyalLink({
  variant = "gold",
  icon,
  className = "",
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${styles[variant]} ${className}`} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </a>
  );
}

export default function RoyalButton({
  variant = "gold",
  icon,
  className = "",
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
