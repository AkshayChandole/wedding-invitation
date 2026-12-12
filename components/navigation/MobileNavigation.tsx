"use client";

import { CalendarDays, Home, Images, MapPin, MessageCircleHeart, Users } from "lucide-react";
import { navItems } from "@/lib/wedding-config";
import { useActiveSection } from "./useActiveSection";

const icons = {
  home: Home,
  parichay: Users,
  karyakram: CalendarDays,
  chhayachitre: Images,
  vivahasthal: MapPin,
  upasthiti: MessageCircleHeart,
} as const;

const ids = navItems.map((n) => n.id);

/** Fixed bottom bar – thumb friendly, respects the iPhone home-indicator safe area. */
export default function MobileNavigation() {
  const active = useActiveSection(ids);
  return (
    <nav
      aria-label="मुख्य मेनू"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/50 bg-maroon/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid max-w-lg grid-cols-6">
        {navItems.map((n) => {
          const Icon = icons[n.id];
          const on = active === n.id;
          return (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative flex min-h-[3.6rem] flex-col items-center justify-center gap-0.5 px-0.5 pt-1.5 text-[0.66rem] leading-tight transition-colors ${
                  on ? "text-champagne" : "text-ivory/65"
                }`}
              >
                {on && <span className="absolute inset-x-3 top-0 h-[3px] rounded-b-full bg-champagne shadow-[0_0_10px_#e9c98d]" />}
                <Icon size={20} strokeWidth={on ? 2.2 : 1.7} aria-hidden="true" />
                <span className="font-display">{n.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
