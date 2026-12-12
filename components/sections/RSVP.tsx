"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Copy, Minus, Plus, Send } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import OrnamentalFrame from "../ui/OrnamentalFrame";
import RoyalButton, { RoyalLink } from "../ui/RoyalButton";
import { buildRsvpMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { normaliseDigits, toMarathiDigits } from "@/lib/marathi";
import type { WeddingEvent } from "@/lib/wedding-config";

const fieldBase =
  "w-full rounded-lg border border-gold/60 bg-ivory/90 px-4 py-3 text-lg text-brown placeholder:text-brown/45 shadow-inner transition focus:border-maroon focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/60";

export default function RSVP({ events }: { events: WeddingEvent[] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(1);
  const [picked, setPicked] = useState<string[]>(events.filter((e) => e.id === "wedding").map((e) => e.id));
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ url: string; text: string; blocked: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const digits = normaliseDigits(phone);
    const err: Record<string, string> = {};
    if (name.trim().length < 2) err.name = "कृपया आपले पूर्ण नाव लिहा.";
    if (digits.length < 10 || digits.length > 13) err.phone = "कृपया योग्य मोबाईल क्रमांक लिहा.";
    if (picked.length === 0) err.events = "कृपया किमान एक कार्यक्रम निवडा.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const titles = events.filter((e) => picked.includes(e.id)).map((e) => e.title);
    const text = buildRsvpMessage({ name, phone: digits, guests, events: titles, message });
    const url = buildWhatsAppUrl(text);

    // Best-effort copy in the couple's database (only if Supabase is configured). Never blocks WhatsApp.
    try {
      fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: digits, guests, events: titles, message: message.trim() }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* ignore */
    }

    const w = window.open(url, "_blank", "noopener,noreferrer");
    setSent({ url, text, blocked: !w });
  };

  const copy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="upasthiti" className="ivory-bg relative px-4 py-20 sm:py-28" aria-labelledby="rsvp-title">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="॥ सस्नेह आमंत्रण ॥" title="उपस्थिती कळवा" subtitle="आपली उपस्थिती WhatsApp द्वारे कळवा — आम्हांस अतिशय आनंद होईल." id="rsvp-title" />

        <Reveal>
          <div className="parchment p-3 shadow-[0_30px_60px_-25px_rgba(75,16,28,.5)] sm:p-4">
            <OrnamentalFrame padding="p-5 sm:p-10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <m.div key="done" className="py-6 text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-peacock text-champagne">
                      <Check size={32} />
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-extrabold text-maroon">धन्यवाद, {name.trim().split(" ")[0]}!</h3>
                    <p className="mt-2 text-lg text-brown/85">
                      {sent.blocked
                        ? "WhatsApp आपोआप उघडले नाही. कृपया खालील बटण दाबा."
                        : "WhatsApp उघडले आहे — कृपया तेथे संदेश ‘पाठवा’ दाबा."}
                    </p>
                    <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <RoyalLink href={sent.url} target="_blank" rel="noopener noreferrer" icon={<Send size={20} />}>
                        WhatsApp उघडा
                      </RoyalLink>
                      <RoyalButton type="button" variant="outline" onClick={copy} icon={copied ? <Check size={20} /> : <Copy size={20} />}>
                        {copied ? "संदेश कॉपी झाला" : "संदेश कॉपी करा"}
                      </RoyalButton>
                    </div>
                    <p className="mt-5 text-sm text-brown/65">WhatsApp उपलब्ध नसल्यास संदेश कॉपी करून {`${"+९१ ८८०६० ३२१२२"}`} या क्रमांकावर पाठवा.</p>
                    <button type="button" onClick={() => setSent(null)} className="mt-4 text-maroon underline underline-offset-4">
                      माहिती पुन्हा संपादित करा
                    </button>
                  </m.div>
                ) : (
                  <m.form key="form" onSubmit={submit} noValidate className="space-y-6" exit={{ opacity: 0 }}>
                    <div>
                      <label htmlFor="rsvp-name" className="mb-1.5 block font-display text-lg font-semibold text-maroon">
                        आपले पूर्ण नाव
                      </label>
                      <input id="rsvp-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="उदा. आपले नाव आणि आडनाव" className={fieldBase} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                      {errors.name && <p id="e-name" role="alert" className="mt-1 text-base text-[#9b1c1c]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="rsvp-phone" className="mb-1.5 block font-display text-lg font-semibold text-maroon">
                        मोबाईल क्रमांक
                      </label>
                      <input id="rsvp-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="उदा. ९८XXXXXXXX" className={fieldBase} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} />
                      {errors.phone && <p id="e-phone" role="alert" className="mt-1 text-base text-[#9b1c1c]">{errors.phone}</p>}
                    </div>

                    <div>
                      <span id="guests-label" className="mb-1.5 block font-display text-lg font-semibold text-maroon">
                        आपल्यासोबत येणाऱ्या व्यक्तींची संख्या
                      </span>
                      <div className="flex items-center gap-4" role="group" aria-labelledby="guests-label">
                        <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="संख्या कमी करा" className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-maroon transition hover:bg-gold/20">
                          <Minus size={20} />
                        </button>
                        <output aria-live="polite" className="min-w-14 text-center font-display text-3xl font-bold text-maroon">
                          {toMarathiDigits(guests)}
                        </output>
                        <button type="button" onClick={() => setGuests((g) => Math.min(20, g + 1))} aria-label="संख्या वाढवा" className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-maroon transition hover:bg-gold/20">
                          <Plus size={20} />
                        </button>
                        <span className="text-brown/70">(आपल्यासह एकूण)</span>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-2 block font-display text-lg font-semibold text-maroon">आपण कोणत्या कार्यक्रमाला उपस्थित राहणार?</legend>
                      <div className="flex flex-wrap gap-3">
                        {events.map((e) => {
                          const on = picked.includes(e.id);
                          return (
                            <label
                              key={e.id}
                              className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-lg transition has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-champagne ${
                                on ? "border-maroon bg-maroon text-champagne" : "border-gold/70 bg-ivory/80 text-brown hover:bg-gold/15"
                              }`}
                            >
                              <input type="checkbox" checked={on} onChange={() => toggle(e.id)} className="sr-only" />
                              {on && <Check size={18} aria-hidden="true" />}
                              {e.title}
                            </label>
                          );
                        })}
                      </div>
                      {errors.events && <p role="alert" className="mt-1 text-base text-[#9b1c1c]">{errors.events}</p>}
                    </fieldset>

                    <div>
                      <label htmlFor="rsvp-msg" className="mb-1.5 block font-display text-lg font-semibold text-maroon">
                        शुभेच्छा संदेश <span className="font-normal text-brown/60">(ऐच्छिक)</span>
                      </label>
                      <textarea id="rsvp-msg" rows={4} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="वधू-वरांसाठी आपल्या शुभेच्छा लिहा…" className={`${fieldBase} resize-y`} />
                    </div>

                    <RoyalButton type="submit" className="w-full" icon={<Send size={20} aria-hidden="true" />}>
                      उपस्थिती निश्चित करा
                    </RoyalButton>
                    <p className="text-center text-sm text-brown/65">बटण दाबल्यावर आपले WhatsApp उघडेल आणि माहिती संदेशात भरलेली असेल.</p>
                  </m.form>
                )}
              </AnimatePresence>
            </OrnamentalFrame>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
