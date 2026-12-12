/**
 * CENTRAL WEDDING CONFIGURATION
 * ------------------------------------------------------------------
 * Everything wedding-specific lives here. Edit this one file to reuse
 * or customise the site. Anything set to `null` is shown as an elegant
 * "will be announced soon" placeholder (nothing is invented).
 *
 * Events, venue details and gallery photos can ALSO be overridden live
 * from the admin dashboard when Supabase is configured (see README).
 */

export type EventTheme = "haldi" | "wedding" | "reception";

export interface WeddingEvent {
  id: string;
  theme: EventTheme;
  title: string;        // Marathi title
  tagline: string;      // short Marathi line
  date: string | null;  // ISO date "YYYY-MM-DD" or null (not announced)
  time: string | null;  // Free Marathi text, e.g. "सकाळी १०:३० वाजता", or null
  note: string | null;  // optional extra line
}

export interface GalleryImage {
  src: string;
  alt: string;          // Marathi caption
  width: number;
  height: number;
}

export const weddingConfig = {
  groom: { en: "Sanket Papat", mr: "संकेत पापत", first: "संकेत" },
  bride: { en: "Saloni Sambherao", mr: "सलोनी संभेराव", first: "सलोनी" },

  /** Wedding day. `time` = muhurat time as "HH:mm" (24h). Leave null until known:
   *  the countdown then runs to the start of the day (00:00 IST). */
  date: "2027-01-24",
  time: null as string | null,
  timezone: "Asia/Kolkata",
  timezoneOffset: "+05:30", // India has no DST

  venue: {
    name: "संजोग लॉन्स अँड बँक्वेट",
    nameEn: "Sanjog Lawns and Banquet",
    address: null as string | null, // never invented; set when known
    mapsUrl: "https://maps.app.goo.gl/jUrVuZDcSXZYMob29",
    /** Optional: paste a Google Maps "Embed a map" iframe src here to show an inline map.
     *  (Short share links cannot be embedded.) */
    mapsEmbedUrl: null as string | null,
    photo: "/images/venue.svg",
  },

  rsvp: {
    whatsappNumber: "918806032122", // country code + number, digits only
    displayNumber: "+९१ ८८०६० ३२१२२",
  },

  /** Family details are optional – shown on the invitation only if filled in. */
  families: {
    groom: null as string | null, // e.g. "श्री. ... व सौ. ... पापत"
    bride: null as string | null,
  },

  music: { src: "/audio/song.mp3" },

  portraits: {
    groom: "/images/groom.svg",
    bride: "/images/bride.svg",
    groomBio: null as string | null,
    brideBio: null as string | null,
  },

  events: [
    {
      id: "haldi",
      theme: "haldi",
      title: "हळदी समारंभ",
      tagline: "हळदीच्या पिवळ्या रंगात न्हाऊन निघणारा मंगल क्षण",
      date: null,
      time: null,
      note: null,
    },
    {
      id: "wedding",
      theme: "wedding",
      title: "शुभविवाह",
      tagline: "सप्तपदी आणि अक्षतांच्या साक्षीने मंगलमय सोहळा",
      date: "2027-01-24",
      time: null,
      note: null,
    },
    {
      id: "reception",
      theme: "reception",
      title: "स्वागत समारंभ",
      tagline: "आप्तस्वकीयांसह आनंदाचा सोहळा",
      date: null,
      time: null,
      note: null,
    },
  ] as WeddingEvent[],

  /** Replace these files in /public/images (or upload from /admin) to use real photographs. */
  gallery: [
    { src: "/images/gallery-1.svg", alt: "मंगल क्षण", width: 800, height: 1000 },
    { src: "/images/gallery-2.svg", alt: "हळदीचा रंग", width: 800, height: 800 },
    { src: "/images/gallery-3.svg", alt: "सप्तपदी", width: 800, height: 600 },
    { src: "/images/gallery-4.svg", alt: "मंगळसूत्र", width: 800, height: 1100 },
    { src: "/images/gallery-5.svg", alt: "तुळशी वृंदावन", width: 800, height: 800 },
    { src: "/images/gallery-6.svg", alt: "पैठणी", width: 800, height: 1000 },
    { src: "/images/gallery-7.svg", alt: "मेहंदी", width: 800, height: 600 },
    { src: "/images/gallery-8.svg", alt: "आशीर्वाद", width: 800, height: 1000 },
    { src: "/images/gallery-9.svg", alt: "शुभमंगल", width: 800, height: 800 },
  ] as GalleryImage[],
};

export type WeddingConfig = typeof weddingConfig;

export const navItems = [
  { id: "home", label: "मुखपृष्ठ" },
  { id: "parichay", label: "परिचय" },
  { id: "karyakram", label: "कार्यक्रम" },
  { id: "chhayachitre", label: "छायाचित्रे" },
  { id: "vivahasthal", label: "विवाहस्थळ" },
  { id: "upasthiti", label: "उपस्थिती" },
] as const;
