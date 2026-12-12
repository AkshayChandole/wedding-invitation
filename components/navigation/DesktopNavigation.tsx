"use client";

import { Heart } from "lucide-react";
import { navItems, weddingConfig } from "@/lib/wedding-config";
import { useActiveSection, useScrolled } from "./useActiveSection";

const ids = navItems.map((n) => n.id);

export default function DesktopNavigation() {
  const active = useActiveSection(ids);
  const scrolled = useScrolled();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 hidden transition-all duration-500 lg:block ${
        scrolled ? "border-b border-gold/40 bg-maroon/90 py-2.5 shadow-lg backdrop-blur-md" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
        <a href="#home" className="flex items-center gap-2 font-display text-2xl font-bold" aria-label="मुखपृष्ठ — संकेत ♥ सलोनी">
          <span className="gold-text">{weddingConfig.groom.first}</span>
          <Heart size={18} className="fill-[#d9546b] text-[#d9546b]" aria-hidden="true" />
          <span className="gold-text">{weddingConfig.bride.first}</span>
        </a>
        <nav aria-label="मुख्य मेनू">
          <ul className="flex items-center gap-1">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={`group relative block px-4 py-2 font-display text-lg transition-colors ${
                    active === n.id ? "text-champagne" : "text-ivory/85 hover:text-champagne"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-4 bottom-0.5 h-px origin-left bg-linear-to-r from-transparent via-champagne to-transparent transition-transform duration-500 ${
                      active === n.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
