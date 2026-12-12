import type { Metadata, Viewport } from "next";
import { Noto_Serif_Devanagari, Tiro_Devanagari_Marathi, Mukta } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import { MusicProvider } from "@/components/intro/MusicControl";

const noto = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-noto",
  display: "swap",
});
const tiro = Tiro_Devanagari_Marathi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-tiro",
  display: "swap",
});
const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "संकेत ♥ सलोनी | शुभविवाह निमंत्रण";
const description =
  "संकेत पापट आणि सलोनी संभेराव यांच्या शुभविवाह सोहळ्याचे सस्नेह निमंत्रण — रविवार, २४ जानेवारी २०२७. आपण सहकुटुंब उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "संकेत ♥ सलोनी",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "mr_IN",
    siteName: "संकेत ♥ सलोनी शुभविवाह",
    url: "/",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "संकेत ♥ सलोनी — शुभविवाह निमंत्रण" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#4B101C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr" className={`${noto.variable} ${tiro.variable} ${mukta.variable}`}>
      <body>
        <MotionProvider>
          <MusicProvider>{children}</MusicProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
