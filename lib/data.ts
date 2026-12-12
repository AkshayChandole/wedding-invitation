import { weddingConfig, type GalleryImage, type WeddingEvent } from "./wedding-config";
import { getServerSupabase } from "./supabase";

export interface SiteData {
  events: WeddingEvent[];
  venue: { name: string; address: string | null; mapsUrl: string; photo: string; note: string | null };
  gallery: GalleryImage[];
}

/**
 * Server-side: merges admin overrides from Supabase (if configured) on top of
 * wedding-config.ts. Any failure silently falls back to the config, so the
 * public site can never break because of the database.
 */
export async function getSiteData(): Promise<SiteData> {
  const base: SiteData = {
    events: weddingConfig.events,
    venue: {
      name: weddingConfig.venue.name,
      address: weddingConfig.venue.address,
      mapsUrl: weddingConfig.venue.mapsUrl,
      photo: weddingConfig.venue.photo,
      note: null,
    },
    gallery: weddingConfig.gallery,
  };

  const sb = getServerSupabase();
  if (!sb) return base;

  try {
    const [events, settings, gallery] = await Promise.all([
      sb.from("events").select("id,title,tagline,date,time_text,note"),
      sb.from("site_settings").select("value").eq("key", "venue").maybeSingle(),
      sb.from("gallery_images").select("url,alt,width,height,sort_order").order("sort_order", { ascending: true }),
    ]);

    if (events.data?.length) {
      base.events = base.events.map((e) => {
        const o = events.data!.find((x) => x.id === e.id);
        return o
          ? {
              ...e,
              title: o.title || e.title,
              tagline: o.tagline || e.tagline,
              date: o.date ?? e.date,
              time: o.time_text ?? e.time,
              note: o.note ?? e.note,
            }
          : e;
      });
    }

    const v = settings.data?.value as Partial<SiteData["venue"]> | undefined;
    if (v) {
      base.venue = {
        ...base.venue,
        name: v.name || base.venue.name,
        address: v.address ?? base.venue.address,
        mapsUrl: v.mapsUrl || base.venue.mapsUrl,
        photo: v.photo || base.venue.photo,
        note: v.note ?? null,
      };
    }

    if (gallery.data?.length) {
      base.gallery = gallery.data.map((g) => ({
        src: g.url,
        alt: g.alt || "छायाचित्र",
        width: g.width || 1200,
        height: g.height || 1500,
      }));
    }
  } catch {
    /* fall back to config */
  }
  return base;
}
