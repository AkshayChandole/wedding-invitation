const DIGITS = "०१२३४५६७८९";

/** 123 -> "१२३" */
export function toMarathiDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => DIGITS[Number(d)]);
}

/** "2027-01-24" -> "रविवार, २४ जानेवारी २०२७" (always in India time, so SSR and client agree) */
export function formatMarathiDate(iso: string, withWeekday = true): string {
  const d = new Date(`${iso}T12:00:00+05:30`);
  return new Intl.DateTimeFormat("mr-IN", {
    timeZone: "Asia/Kolkata",
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

/** Digits-only Marathi/English phone numbers -> english digits */
export function normaliseDigits(value: string): string {
  return value.replace(/[०-९]/g, (d) => String(DIGITS.indexOf(d))).replace(/\D/g, "");
}
