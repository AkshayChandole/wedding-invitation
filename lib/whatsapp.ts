import { weddingConfig } from "./wedding-config";
import { toMarathiDigits } from "./marathi";

export interface RsvpInput {
  name: string;
  phone: string;
  guests: number;
  events: string[]; // event titles (Marathi)
  message: string;
}

/** Builds the Marathi WhatsApp message sent to the couple's family. */
export function buildRsvpMessage(r: RsvpInput): string {
  const { groom, bride } = weddingConfig;
  const lines = [
    "॥ श्री गणेशाय नमः ॥",
    "",
    `नमस्कार! ${groom.first} आणि ${bride.first} यांच्या शुभविवाह सोहळ्यासाठी मी उपस्थित राहणार आहे.`,
    "",
    `नाव: ${r.name.trim()}`,
    `मोबाईल क्रमांक: ${r.phone.trim()}`,
    `एकूण व्यक्ती: ${toMarathiDigits(r.guests)}`,
    `कार्यक्रम: ${r.events.length ? r.events.join(", ") : "—"}`,
  ];
  if (r.message.trim()) lines.push("", `शुभेच्छा: ${r.message.trim()}`);
  lines.push("", "॥ शुभमंगल सावधान ॥");
  return lines.join("\n");
}

/** https://wa.me/<number>?text=<URL-encoded Marathi message> */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
