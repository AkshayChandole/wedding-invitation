# Royal Peshwai — Marathi wedding invitation

Cinematic Marathi wedding website for **संकेत पापट ♥ सलोनी संभेराव** · रविवार, २४ जानेवारी २०२७ · संजोग लॉन्स अँड बँक्वेट.

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion (lazy-loaded) · Lucide · optional Supabase.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Handy URLs while developing:

| URL | What |
| --- | --- |
| `/` | Full experience, starts with the palace-door intro |
| `/?intro=0` | Skips the intro (also handy for testing) |
| `/admin` | Admin dashboard (shows setup steps until Supabase is configured) |

The site works fully in **demo mode** with no database: everything comes from `lib/wedding-config.ts`.

## Customise (one file)

Edit [`lib/wedding-config.ts`](lib/wedding-config.ts):

- names, date, **`time`** (muhurat, `"HH:mm"`; until set the countdown targets 00:00 IST on 24 Jan)
- venue name / address / map link (`mapsEmbedUrl` optional for an inline map)
- event dates and times (`null` shows "लवकरच कळविण्यात येईल" — nothing is invented)
- family names (`families.groom` / `families.bride`, hidden until set)
- WhatsApp number, music file, portraits, gallery

Replace placeholder photos by overwriting files in `public/images/` (`groom.svg`, `bride.svg`, `venue.svg`, `gallery-1…9.svg`) or by changing the paths in the config. Regenerate placeholders with `node scripts/make-placeholders.mjs`.

Music: `public/audio/song.mp3` (starts only after the visitor taps "आमंत्रण उघडा"; mute button always visible).

## Supabase (optional): RSVP list, editable events, venue, gallery uploads

1. Create a project at supabase.com.
2. SQL Editor → run [`supabase/schema.sql`](supabase/schema.sql) (tables + Row Level Security + storage bucket).
3. Authentication → Users → add your user (email + password). Then run: `insert into public.admins (email) values ('you@example.com');`
4. Copy `.env.example` to `.env.local` and fill `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Restart the dev server → open `/admin` and sign in.

Security model: only the public **anon** key is used (no service-role key anywhere). RLS lets anyone *insert* an RSVP, but only listed admins can read RSVPs or change events, venue and gallery. Turn off public sign-ups in Supabase → Authentication → Providers → Email.

The RSVP form always opens **WhatsApp** (`https://wa.me/918806032122?text=…`, URL-encoded Marathi). If Supabase is on, a copy is also saved in the database.

## Deploy to Vercel

1. Push this folder to a Git repository and import it in Vercel.
2. Add the environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL` = your final URL, used for share previews).
3. Deploy. Admin edits appear on the public site within ~1 minute (ISR).

## Structure

```
app/            layout, page, admin/, api/rsvp/
components/
  intro/        PalaceDoors, PalaceInterior, GaneshWelcome, IntroSequence, MusicControl, SiteShell
  sections/     Hero, Invitation, CoupleIntroduction, WeddingEvents, Countdown, Venue, Gallery, RSVP, Blessings
  navigation/   DesktopNavigation, MobileNavigation
  ui/           RoyalButton, OrnamentalFrame, GoldDivider, SectionHeading, Reveal, GoldDust, SplitText, Ornaments
lib/            wedding-config, whatsapp, countdown, marathi, supabase, data
supabase/       schema.sql
legacy-static/  the earlier single-page HTML version (kept for reference)
```

## Notes

- Reduced motion is respected (`MotionConfig reducedMotion="user"` + CSS media query).
- Browsers block sound until the visitor interacts, so the music starts on the first tap ("आमंत्रण उघडा") and can be muted with the round button. The intro ends with "प्रवेश करा" (or automatically after ~15 s); `?intro=0` bypasses it.
- `public/images/og.png` is the Marathi share preview shown when the link is pasted into WhatsApp.
