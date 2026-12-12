"use client";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { ImagePlus, LogOut, Trash2 } from "lucide-react";
import { GALLERY_BUCKET, getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { weddingConfig } from "@/lib/wedding-config";
import { toMarathiDigits } from "@/lib/marathi";

const input = "w-full rounded-lg border border-gold/60 bg-white px-3 py-2.5 text-lg focus:outline-none focus:ring-2 focus:ring-gold";
const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-maroon px-6 py-2 font-display text-lg font-semibold text-champagne hover:bg-burgundy disabled:opacity-50";

interface Rsvp { id: string; created_at: string; name: string; phone: string; guests: number; events: string[]; message: string | null }
interface Img { id: string; path: string; url: string; alt: string | null; width: number | null; height: number | null; sort_order: number }

export default function AdminPage() {
  const sb = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<"rsvp" | "events" | "venue" | "gallery">("rsvp");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sb) { setLoading(false); return; }
    sb.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  useEffect(() => {
    if (!sb || !session?.user.email) { setIsAdmin(null); return; }
    sb.from("admins").select("email").eq("email", session.user.email).maybeSingle().then(({ data }) => setIsAdmin(Boolean(data)));
  }, [sb, session]);

  /* ---------------- demo mode ---------------- */
  if (!isSupabaseConfigured || !sb) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16">
        <h1 className="font-display text-3xl font-extrabold text-maroon">व्यवस्थापक पटल — डेमो मोड</h1>
        <p className="mt-4 text-lg">Supabase अद्याप जोडलेले नाही, म्हणून संकेतस्थळ फक्त <code>lib/wedding-config.ts</code> मधील माहितीवर चालत आहे.</p>
        <ol className="mt-6 list-decimal space-y-2 pl-6 text-lg">
          <li>supabase.com वर नवीन प्रोजेक्ट तयार करा.</li>
          <li>SQL Editor मध्ये <code>supabase/schema.sql</code> चालवा.</li>
          <li><code>.env.local</code> मध्ये <code>NEXT_PUBLIC_SUPABASE_URL</code> आणि <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> भरा.</li>
          <li>Authentication → Users मध्ये आपला वापरकर्ता तयार करा आणि <code>admins</code> टेबलमध्ये आपला ईमेल जोडा.</li>
          <li>सर्व्हर पुन्हा सुरू करा आणि या पानावर लॉगिन करा.</li>
        </ol>
        <a href="/" className="mt-8 inline-block text-maroon underline">← मुख्य संकेतस्थळ</a>
      </main>
    );
  }

  if (loading) return <main className="p-10 text-center text-lg">लोड होत आहे…</main>;
  if (!session) return <Login />;
  if (isAdmin === null) return <main className="p-10 text-center text-lg">तपासणी सुरू आहे…</main>;
  if (!isAdmin)
    return (
      <main className="mx-auto max-w-lg px-5 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-maroon">प्रवेश नाकारला</h1>
        <p className="mt-3 text-lg">{session.user.email} हा ईमेल व्यवस्थापक म्हणून नोंदवलेला नाही.</p>
        <button className={`${btn} mt-6`} onClick={() => sb.auth.signOut()}>बाहेर पडा</button>
      </main>
    );

  const tabs = [["rsvp", "उपस्थिती यादी"], ["events", "कार्यक्रम"], ["venue", "विवाहस्थळ"], ["gallery", "छायाचित्रे"]] as const;
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold text-maroon sm:text-3xl">व्यवस्थापक पटल</h1>
        <div className="flex items-center gap-3">
          <a href="/" className="text-maroon underline">संकेतस्थळ पहा</a>
          <button className={btn} onClick={() => sb.auth.signOut()}><LogOut size={18} /> बाहेर पडा</button>
        </div>
      </header>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="व्यवस्थापक विभाग">
        {tabs.map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`rounded-full border px-5 py-2 font-display text-lg ${tab === k ? "border-maroon bg-maroon text-champagne" : "border-gold bg-ivory"}`}>{label}</button>
        ))}
      </nav>
      <div className="mt-6 rounded-xl border border-gold/50 bg-ivory p-4 sm:p-6">
        {tab === "rsvp" && <RsvpTab />}
        {tab === "events" && <EventsTab />}
        {tab === "venue" && <VenueTab />}
        {tab === "gallery" && <GalleryTab />}
      </div>
    </main>
  );
}

function Login() {
  const sb = getSupabase()!;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-center font-display text-3xl font-extrabold text-maroon">व्यवस्थापक लॉगिन</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault(); setBusy(true); setErr("");
          const { error } = await sb.auth.signInWithPassword({ email, password });
          if (error) setErr("ईमेल किंवा पासवर्ड चुकीचा आहे.");
          setBusy(false);
        }}
      >
        <label className="block">ईमेल<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} autoComplete="username" /></label>
        <label className="block">पासवर्ड<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} autoComplete="current-password" /></label>
        {err && <p role="alert" className="text-[#9b1c1c]">{err}</p>}
        <button className={`${btn} w-full`} disabled={busy}>{busy ? "कृपया थांबा…" : "लॉगिन करा"}</button>
      </form>
    </main>
  );
}

/* ---------------- RSVPs ---------------- */
function RsvpTab() {
  const sb = getSupabase()!;
  const [rows, setRows] = useState<Rsvp[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await sb.from("rsvps").select("*").order("created_at", { ascending: false });
    if (error) setError("यादी मिळवता आली नाही."); else setRows(data as Rsvp[]);
  }, [sb]);
  useEffect(() => { load(); }, [load]);

  if (error) return <p role="alert" className="text-[#9b1c1c]">{error}</p>;
  if (!rows) return <p>लोड होत आहे…</p>;
  const totalGuests = rows.reduce((s, r) => s + r.guests, 0);
  const perEvent: Record<string, number> = {};
  rows.forEach((r) => r.events.forEach((e) => (perEvent[e] = (perEvent[e] ?? 0) + r.guests)));

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="एकूण प्रतिसाद" value={toMarathiDigits(rows.length)} />
        <Stat label="एकूण उपस्थित व्यक्ती" value={toMarathiDigits(totalGuests)} />
        <div className="rounded-lg border border-gold/50 bg-white p-3">
          <p className="text-sm text-brown/70">कार्यक्रमानुसार व्यक्ती</p>
          {Object.keys(perEvent).length === 0 ? <p>—</p> : Object.entries(perEvent).map(([k, v]) => <p key={k}>{k}: <b>{toMarathiDigits(v)}</b></p>)}
        </div>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left">
          <thead><tr className="border-b border-gold/60 text-maroon"><th className="py-2">नाव</th><th>मोबाईल</th><th>व्यक्ती</th><th>कार्यक्रम</th><th>संदेश</th><th><span className="sr-only">हटवा</span></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-gold/20 align-top">
                <td className="py-2 font-semibold">{r.name}</td>
                <td><a className="underline" href={`tel:${r.phone}`}>{r.phone}</a></td>
                <td>{toMarathiDigits(r.guests)}</td>
                <td>{r.events.join(", ")}</td>
                <td className="max-w-xs">{r.message}</td>
                <td><button aria-label={`${r.name} यांची नोंद हटवा`} className="p-2 text-[#9b1c1c]" onClick={async () => { if (confirm("ही नोंद हटवायची का?")) { await sb.from("rsvps").delete().eq("id", r.id); load(); } }}><Trash2 size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="py-6 text-center text-brown/70">अद्याप कोणताही प्रतिसाद आलेला नाही.</p>}
      </div>
    </div>
  );
}
const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-gold/50 bg-white p-3"><p className="text-sm text-brown/70">{label}</p><p className="font-display text-3xl font-extrabold text-maroon">{value}</p></div>
);

/* ---------------- Events ---------------- */
function EventsTab() {
  const sb = getSupabase()!;
  const [items, setItems] = useState(weddingConfig.events.map((e) => ({ id: e.id, title: e.title, tagline: e.tagline, date: e.date ?? "", time_text: e.time ?? "", note: e.note ?? "" })));
  const [msg, setMsg] = useState("");
  useEffect(() => {
    sb.from("events").select("*").then(({ data }) => {
      if (data?.length) setItems((cur) => cur.map((c) => { const o = data.find((d) => d.id === c.id); return o ? { ...c, title: o.title ?? c.title, tagline: o.tagline ?? c.tagline, date: o.date ?? "", time_text: o.time_text ?? "", note: o.note ?? "" } : c; }));
    });
  }, [sb]);
  const set = (i: number, k: string, v: string) => setItems((p) => p.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const save = async () => {
    const payload = items.map((x) => ({ id: x.id, title: x.title, tagline: x.tagline, date: x.date || null, time_text: x.time_text || null, note: x.note || null }));
    const { error } = await sb.from("events").upsert(payload);
    setMsg(error ? "जतन करता आले नाही." : "जतन झाले. संकेतस्थळावर एका मिनिटात दिसेल.");
  };
  return (
    <div className="space-y-6">
      {items.map((x, i) => (
        <fieldset key={x.id} className="rounded-lg border border-gold/50 bg-white p-4">
          <legend className="px-2 font-display text-xl font-bold text-maroon">{x.title}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>शीर्षक<input className={input} value={x.title} onChange={(e) => set(i, "title", e.target.value)} /></label>
            <label>ओळ<input className={input} value={x.tagline} onChange={(e) => set(i, "tagline", e.target.value)} /></label>
            <label>तारीख<input type="date" className={input} value={x.date} onChange={(e) => set(i, "date", e.target.value)} /></label>
            <label>वेळ (मराठीत, उदा. सकाळी १० वाजता)<input className={input} value={x.time_text} onChange={(e) => set(i, "time_text", e.target.value)} /></label>
            <label className="sm:col-span-2">अतिरिक्त सूचना<input className={input} value={x.note} onChange={(e) => set(i, "note", e.target.value)} /></label>
          </div>
        </fieldset>
      ))}
      <button className={btn} onClick={save}>जतन करा</button>
      {msg && <p role="status">{msg}</p>}
    </div>
  );
}

/* ---------------- Venue ---------------- */
function VenueTab() {
  const sb = getSupabase()!;
  const [v, setV] = useState({ name: weddingConfig.venue.name, address: "", mapsUrl: weddingConfig.venue.mapsUrl, note: "" });
  const [msg, setMsg] = useState("");
  useEffect(() => {
    sb.from("site_settings").select("value").eq("key", "venue").maybeSingle().then(({ data }) => {
      if (data?.value) setV((c) => ({ ...c, ...(data.value as object) }));
    });
  }, [sb]);
  const save = async () => {
    const { error } = await sb.from("site_settings").upsert({ key: "venue", value: v });
    setMsg(error ? "जतन करता आले नाही." : "जतन झाले.");
  };
  return (
    <div className="space-y-4">
      <label className="block">स्थळाचे नाव<input className={input} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></label>
      <label className="block">पत्ता<textarea rows={3} className={input} value={v.address} onChange={(e) => setV({ ...v, address: e.target.value })} /></label>
      <label className="block">Google Maps दुवा<input className={input} value={v.mapsUrl} onChange={(e) => setV({ ...v, mapsUrl: e.target.value })} /></label>
      <label className="block">सूचना (उदा. पार्किंग)<input className={input} value={v.note} onChange={(e) => setV({ ...v, note: e.target.value })} /></label>
      <button className={btn} onClick={save}>जतन करा</button>
      {msg && <p role="status">{msg}</p>}
    </div>
  );
}

/* ---------------- Gallery ---------------- */
function GalleryTab() {
  const sb = getSupabase()!;
  const [imgs, setImgs] = useState<Img[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const { data } = await sb.from("gallery_images").select("*").order("sort_order");
    setImgs((data as Img[]) ?? []);
  }, [sb]);
  useEffect(() => { load(); }, [load]);

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true); setMsg("");
    let order = imgs.length;
    for (const f of Array.from(files)) {
      if (!f.type.startsWith("image/") || f.size > 8 * 1024 * 1024) { setMsg(`${f.name}: फक्त 8MB पर्यंतची चित्रे चालतील.`); continue; }
      const dim = await new Promise<{ w: number; h: number }>((res) => { const i = new Image(); i.onload = () => res({ w: i.naturalWidth, h: i.naturalHeight }); i.onerror = () => res({ w: 1200, h: 1500 }); i.src = URL.createObjectURL(f); });
      const path = `${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const up = await sb.storage.from(GALLERY_BUCKET).upload(path, f, { cacheControl: "31536000", upsert: false });
      if (up.error) { setMsg("अपलोड अयशस्वी झाले."); continue; }
      const url = sb.storage.from(GALLERY_BUCKET).getPublicUrl(path).data.publicUrl;
      await sb.from("gallery_images").insert({ path, url, alt: "छायाचित्र", width: dim.w, height: dim.h, sort_order: order++ });
    }
    setBusy(false); load();
  };

  return (
    <div>
      <label className={`${btn} cursor-pointer`}>
        <ImagePlus size={20} /> छायाचित्रे निवडा आणि अपलोड करा
        <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={(e) => upload(e.target.files)} />
      </label>
      {busy && <p className="mt-3">अपलोड होत आहे…</p>}
      {msg && <p role="alert" className="mt-3 text-[#9b1c1c]">{msg}</p>}
      <p className="mt-3 text-brown/70">अपलोड केलेली चित्रे आपोआप संकेतस्थळाच्या गॅलरीत दिसतील (डेमो चित्रांऐवजी).</p>
      <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {imgs.map((g) => (
          <li key={g.id} className="rounded-lg border border-gold/50 bg-white p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.url} alt={g.alt ?? ""} className="aspect-square w-full rounded object-cover" loading="lazy" />
            <input aria-label="चित्राचे शीर्षक" className={`${input} mt-2 py-1.5 text-base`} defaultValue={g.alt ?? ""} onBlur={async (e) => { await sb.from("gallery_images").update({ alt: e.target.value }).eq("id", g.id); }} />
            <button className="mt-2 flex items-center gap-1 text-[#9b1c1c]" onClick={async () => { if (!confirm("हे चित्र हटवायचे का?")) return; await sb.storage.from(GALLERY_BUCKET).remove([g.path]); await sb.from("gallery_images").delete().eq("id", g.id); load(); }}><Trash2 size={16} /> हटवा</button>
          </li>
        ))}
      </ul>
      {imgs.length === 0 && <p className="mt-6 text-center text-brown/70">अद्याप चित्रे अपलोड केलेली नाहीत.</p>}
    </div>
  );
}
