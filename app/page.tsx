import SiteShell from "@/components/intro/SiteShell";
import DesktopNavigation from "@/components/navigation/DesktopNavigation";
import MobileNavigation from "@/components/navigation/MobileNavigation";
import Hero from "@/components/sections/Hero";
import Invitation from "@/components/sections/Invitation";
import CoupleIntroduction from "@/components/sections/CoupleIntroduction";
import WeddingEvents from "@/components/sections/WeddingEvents";
import Countdown from "@/components/sections/Countdown";
import Venue from "@/components/sections/Venue";
import Gallery from "@/components/sections/Gallery";
import RSVP from "@/components/sections/RSVP";
import Blessings from "@/components/sections/Blessings";
import { getSiteData } from "@/lib/data";
import { weddingConfig } from "@/lib/wedding-config";

// Admin edits (events, venue, gallery) appear within a minute – no redeploy needed
export const revalidate = 60;

export default async function Home() {
  const data = await getSiteData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${weddingConfig.groom.mr} आणि ${weddingConfig.bride.mr} — शुभविवाह`,
    startDate: weddingConfig.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: "mr",
    location: { "@type": "Place", name: data.venue.name, hasMap: data.venue.mapsUrl },
  };

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DesktopNavigation />
      <main>
        <Hero venueName={data.venue.name} />
        <Invitation venueName={data.venue.name} />
        <CoupleIntroduction />
        <WeddingEvents events={data.events} />
        <Countdown />
        <Venue venue={data.venue} />
        <Gallery images={data.gallery} />
        <RSVP events={data.events} />
        <Blessings />
      </main>
      <MobileNavigation />
    </SiteShell>
  );
}
