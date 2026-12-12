// Generates elegant placeholder artwork in /public/images.
// Replace any generated file with a real photograph (same file name) – or upload from /admin.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
mkdirSync(out, { recursive: true });

const GOLD = "#b58a45", CH = "#e9c98d";
const defs = (id, a, b) => `
  <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".5" stop-color="${GOLD}"/><stop offset="1" stop-color="#7a5a22"/></linearGradient>
  <filter id="n${id}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .7 0 0 0 .07 0"/></filter>`;

const lotus = (cx, cy, s, c = "url(#gX)") => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round">
    <path d="M0-52C-11-36-11-17 0 0 11-17 11-36 0-52Z"/><path d="M0 0C-18-3-33-16-35-36-19-31-7-18 0 0Z"/><path d="M0 0C18-3 33-16 35-36 19-31 7-18 0 0Z"/>
    <path d="M0 0C-26 3-49-6-55-24-36-23-14-15 0 0Z"/><path d="M0 0C26 3 49-6 55-24 36-23 14-15 0 0Z"/></g>`;

const diya = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M0-40C-9-26-11-16 0-4 11-16 9-26 0-40Z" fill="#ffd36b"/>
    <path d="M-34 6h68c0 20-14 32-34 32S-34 26-34 6Z" fill="url(#gX)"/><path d="M-40 6c0-4 5-6 10-6h60c5 0 10 2 10 6Z" fill="url(#gX)"/></g>`;

const kalash = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M-30-10h60c8 20 6 50-6 62h-48C-36 40-38 10-30-10Z" fill="url(#gX)"/><rect x="-22" y="-22" width="44" height="12" rx="4" fill="url(#gX)"/>
    <ellipse cx="0" cy="-48" rx="22" ry="26" fill="#2f8a3a" opacity=".85"/><circle cx="0" cy="-86" r="14" fill="#e8b422"/></g>`;

const arch = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="url(#gX)" stroke-width="3">
    <path d="M-60 90V-10C-60-50-30-80 0-96 30-80 60-50 60-10V90Z"/><path d="M-42 90V-6C-42-36-20-58 0-70 20-58 42-36 42-6V90Z" opacity=".6"/></g>`;

const rings = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="url(#gX)" stroke-width="6"><circle cx="-18" cy="0" r="30"/><circle cx="18" cy="0" r="30"/></g>`;

const motifs = { lotus, diya, kalash, arch, rings };

function art(i, w, h, a, b, motifName, caption) {
  const motif = motifs[motifName](w / 2, h / 2 - 10, Math.min(w, h) / 220).replaceAll("gX", `g${i}`).replaceAll("url(#gX)", `url(#g${i})`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>${defs(i, a, b)}</defs>
  <rect width="${w}" height="${h}" fill="url(#bg${i})"/>
  <rect width="${w}" height="${h}" filter="url(#n${i})"/>
  <rect x="${w * 0.05}" y="${h * 0.04}" width="${w * 0.9}" height="${h * 0.92}" fill="none" stroke="${CH}" stroke-opacity=".6"/>
  <rect x="${w * 0.07}" y="${h * 0.055}" width="${w * 0.86}" height="${h * 0.89}" fill="none" stroke="${CH}" stroke-opacity=".3"/>
  ${motif}
  <text x="${w / 2}" y="${h * 0.86}" text-anchor="middle" font-family="serif" font-size="${Math.round(w * 0.05)}" fill="${CH}" opacity=".85">${caption}</text>
</svg>`;
}

const pal = [
  ["#5a1424", "#2a0710"], ["#e8b422", "#b4780a"], ["#1d5a49", "#0d2a22"], ["#f0dba8", "#c79f57"],
  ["#6a1626", "#33080f"], ["#2b6a58", "#123b30"], ["#e0b04a", "#a8701a"], ["#4b101c", "#1d0409"], ["#d9b878", "#8c6320"],
];
const gal = [
  [800, 1000, "lotus"], [800, 800, "diya"], [800, 600, "arch"], [800, 1100, "kalash"], [800, 800, "rings"],
  [800, 1000, "lotus"], [800, 600, "diya"], [800, 1000, "arch"], [800, 800, "kalash"],
];
gal.forEach(([w, h, m], i) => {
  const dark = !["#f0dba8", "#e8b422", "#e0b04a", "#d9b878"].includes(pal[i][0]);
  writeFileSync(join(out, `gallery-${i + 1}.svg`), art(i + 1, w, h, pal[i][0], pal[i][1], m, "छायाचित्र येथे येईल").replace(new RegExp(`fill="${CH}" opacity=".85"`), `fill="${dark ? CH : "#4b101c"}" opacity=".85"`));
});

// Portraits (3:4)
function portrait(kind) {
  const w = 900, h = 1200;
  const groom = kind === "groom";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>${defs("P", "#1d5a49", "#0b241d")}
    <radialGradient id="spot" cx=".5" cy=".38" r=".6"><stop offset="0" stop-color="#e9c98d" stop-opacity=".45"/><stop offset="1" stop-color="#e9c98d" stop-opacity="0"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bgP)"/><rect width="${w}" height="${h}" fill="url(#spot)"/>
  <rect width="${w}" height="${h}" filter="url(#nP)"/>
  <g fill="none" stroke="${CH}" stroke-opacity=".25" stroke-width="2">${Array.from({ length: 7 }, (_, i) => `<circle cx="450" cy="470" r="${120 + i * 60}"/>`).join("")}</g>
  <!-- shoulders -->
  <path d="M110 1200c0-230 130-330 340-350 210 20 340 120 340 350Z" fill="${groom ? "#8a1f33" : "#7a1a2b"}" stroke="url(#gP)" stroke-width="4"/>
  <path d="M450 850l-70 70 70 60 70-60Z" fill="#e8c9a0" opacity=".9"/>
  <path d="M250 1000c60 30 130 40 200 40s140-10 200-40" fill="none" stroke="url(#gP)" stroke-width="5"/>
  ${groom
    ? `<ellipse cx="450" cy="520" rx="150" ry="180" fill="#d9ad84"/>
       <path d="M290 470c-10-120 60-210 160-210s170 90 160 210c-30-50-90-80-160-80s-130 30-160 80Z" fill="#e9c98d" stroke="url(#gP)" stroke-width="4"/>
       <path d="M300 440c60-30 240-30 300 0" fill="none" stroke="#b58a45" stroke-width="5"/>
       <path d="M610 400c40 20 70 70 60 120-30-10-60-50-60-120Z" fill="#e9c98d" stroke="url(#gP)" stroke-width="3"/>`
    : `<ellipse cx="450" cy="520" rx="140" ry="175" fill="#e0b48c"/>
       <path d="M300 470c-20-130 50-230 150-230s170 100 150 230c-20-70-80-110-150-110s-130 40-150 110Z" fill="#2a1410"/>
       <circle cx="450" cy="250" r="64" fill="#2a1410"/>${[-40, 0, 40].map((d) => `<circle cx="${450 + d * 1.6}" cy="${215 + Math.abs(d) * .5}" r="14" fill="#e8b422"/>`).join("")}
       <path d="M450 395v70" stroke="#b81d3a" stroke-width="9" stroke-linecap="round"/>
       <circle cx="378" cy="590" r="20" fill="none" stroke="url(#gP)" stroke-width="5"/>`}
  <circle cx="450" cy="760" r="0"/>
  <text x="450" y="1100" text-anchor="middle" font-family="serif" font-size="46" fill="${CH}" opacity=".85">छायाचित्र येथे येईल</text>
</svg>`;
}
writeFileSync(join(out, "groom.svg"), portrait("groom"));
writeFileSync(join(out, "bride.svg"), portrait("bride"));

// Venue (4:3)
writeFileSync(join(out, "venue.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" width="1200" height="1000">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b101c"/><stop offset=".55" stop-color="#b3652a"/><stop offset="1" stop-color="#f2c98a"/></linearGradient>
    <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6a4f"/><stop offset="1" stop-color="#0f2f24"/></linearGradient>
    <linearGradient id="gV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset="1" stop-color="#8a6325"/></linearGradient>
  </defs>
  <rect width="1200" height="1000" fill="url(#sky)"/>
  <circle cx="600" cy="520" r="360" fill="#ffe3a1" opacity=".25"/>
  <g fill="#3a0f18" stroke="url(#gV)" stroke-width="3">
    <path d="M200 700V420l40-40h720l40 40v280Z"/><path d="M260 700V470h680v230Z" fill="#2a0a10"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${300 + i * 120} 700V540c0-40 30-60 50-70 20 10 50 30 50 70v160Z" fill="#f2c066" opacity=".85"/>`).join("")}
    <path d="M520 380l80-110 80 110Z"/><path d="M590 270l10-40 10 40Z"/>
  </g>
  <rect y="700" width="1200" height="300" fill="url(#lawn)"/>
  <g stroke="#ffe3a1" stroke-width="2" fill="none" opacity=".8"><path d="M0 120Q300 220 600 120T1200 120"/></g>
  ${Array.from({ length: 16 }, (_, i) => `<circle cx="${i * 80 + 40}" cy="${150 + Math.sin(i * 0.8) * 24 + (i % 2) * 6}" r="6" fill="#fff3c0"/>`).join("")}
  <rect x="470" y="760" width="260" height="190" fill="none" stroke="#e9c98d" stroke-opacity=".6"/>
  <text x="600" y="900" text-anchor="middle" font-family="serif" font-size="46" fill="#e9c98d" opacity=".9">विवाहस्थळाचे छायाचित्र येथे येईल</text>
</svg>`);

console.log("placeholders written to", out);
