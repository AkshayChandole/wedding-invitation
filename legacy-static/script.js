// ====== EDIT YOUR DETAILS HERE ======
const CONFIG = {
  weddingDate: "2027-01-24T12:30:00+05:30",   // शुभमुहूर्त (TIME IS A PLACEHOLDER: set the real muhurat)
  dateText: "रविवार, २४ जानेवारी २०२७",
  venueName: "संजोग लॉन्स आणि बँक्वेट",
  venueAddress: "नकाशावर पत्ता पाहण्यासाठी खालील बटण दाबा",
  mapUrl: "https://maps.app.goo.gl/jUrVuZDcSXZYMob29",
  whatsappNumber: "918806032122",              // country code + number, no + or spaces
  family: "पापट व संभेराव कुटुंबीय",
  events: [
    { icon: "🌼", name: "हळद समारंभ",     when: "शनिवार, २३ जानेवारी २०२७, सकाळी १० वाजता" },
    { icon: "🎶", name: "संगीत संध्या",    when: "शनिवार, २३ जानेवारी २०२७, सायं. ७ वाजता" },
    { icon: "🪔", name: "शुभविवाह सोहळा", when: "रविवार, २४ जानेवारी २०२७, दुपारी १२:३० वाजता" },
    { icon: "🍽️", name: "स्वागत भोजन",    when: "रविवार, २४ जानेवारी २०२७, दुपारी १ वाजता" }
  ]
};
// ====================================

const $ = (id) => document.getElementById(id);
const toMr = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = matchMedia("(max-width: 700px)").matches;

/* ---------- Fill content ---------- */
$("dateLine").textContent = CONFIG.dateText;
$("venueName").textContent = CONFIG.venueName;
$("venueAddr").textContent = CONFIG.venueAddress;
$("mapBtn").href = CONFIG.mapUrl;
$("family").textContent = CONFIG.family;
$("rsvpBtn").href = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" +
  encodeURIComponent("नमस्कार! संकेत व सलोनी यांच्या शुभविवाह सोहळ्याला (२४ जानेवारी २०२७) आम्ही नक्की उपस्थित राहू. 🙏");
$("timeline").innerHTML = CONFIG.events.map((e, i) =>
  `<li class="tl" data-reveal="${i % 2 ? "right" : "left"}">
     <span class="dot">${e.icon}</span>
     <div class="card"><strong>${e.name}</strong><span>${e.when}</span></div>
   </li>`).join("");

/* ---------- Mandala (generated SVG) ---------- */
function mandala(rings) {
  const g = (cls, n, rx, ry, cy, sw, op) => {
    let s = `<g class="${cls}" fill="none" stroke="#d4a64a" stroke-width="${sw}" opacity="${op}">`;
    for (let i = 0; i < n; i++)
      s += `<ellipse cx="250" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / n) * i} 250 250)"/>`;
    return s + "</g>";
  };
  return `<svg viewBox="0 0 500 500">
    <circle cx="250" cy="250" r="240" fill="none" stroke="#d4a64a" stroke-width="1" opacity=".5"/>
    <circle cx="250" cy="250" r="232" fill="none" stroke="#ff9f1c" stroke-width="1" stroke-dasharray="3 7" opacity=".6"/>
    ${g("m3", 24, 14, 60, 190, 1, .7)}
    ${g("m1", 16, 22, 78, 150, 1.3, .9)}
    ${g("m2", 12, 26, 56, 120, 1.3, .9)}
    ${g("m1", 8, 20, 44, 70, 1.5, 1)}
    <circle cx="250" cy="250" r="14" fill="#d4a64a" opacity=".6"/>
  </svg>`;
}
document.querySelectorAll("[data-mandala]").forEach((el) => (el.innerHTML = mandala()));

/* ---------- Toran (hanging marigold strings) ---------- */
function buildToran() {
  const t = $("toran"); t.innerHTML = "";
  const n = Math.max(8, Math.round(innerWidth / 62));
  const maxH = innerWidth < 700 ? 110 : 150;
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n) * 100;
    const h = 50 + Math.abs(Math.sin((i / (n - 1)) * Math.PI)) * (maxH - 50) * 0.9 + (i % 2) * 18;
    const s = document.createElement("div");
    s.className = "strand";
    s.style.cssText = `left:${x}%;height:${h}px;animation-delay:${(-i * 0.37).toFixed(2)}s`;
    let inner = "";
    const flowers = Math.floor(h / 24);
    for (let f = 1; f <= flowers; f++) inner += `<b style="top:${f * 24 - 12}px"></b>`;
    inner += `<b class="leaf" style="top:${h - 4}px"></b>`;
    if (i % 3 === 0) inner += `<u style="top:${h + 14}px">🔔</u>`;
    s.innerHTML = inner;
    t.appendChild(s);
  }
}
buildToran();
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(buildToran, 250); });

/* ---------- Split names into animated letters ---------- */
document.querySelectorAll("[data-split]").forEach((el) => {
  const text = el.textContent.trim();
  const base = parseFloat(el.dataset.delay || 0.2);
  const seg = window.Intl && Intl.Segmenter
    ? [...new Intl.Segmenter("mr", { granularity: "grapheme" }).segment(text)].map((s) => s.segment)
    : text.split(/(\s+)/);
  el.setAttribute("aria-label", text);
  el.style.setProperty("--base", base + "s");
  el.innerHTML = seg.map((c, i) =>
    c.trim() === "" ? `<span class="sp"></span>` : `<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`).join("");
});

/* ---------- Countdown with progress rings ---------- */
const CIRC = 276.46;
const target = new Date(CONFIG.weddingDate).getTime();
const last = {};
function setRing(id, val, max, label) {
  const b = $("cd-" + id);
  if (last[id] !== val) {
    last[id] = val; b.textContent = toMr(val);
    b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick");
  }
  $("r-" + id).style.strokeDashoffset = CIRC * (1 - Math.min(1, val / max));
}
function tick() {
  let diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 864e5); diff %= 864e5;
  const h = Math.floor(diff / 36e5);  diff %= 36e5;
  const m = Math.floor(diff / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  setRing("d", d, 365); setRing("h", h, 24); setRing("m", m, 60); setRing("s", s, 60);
}
tick(); setInterval(tick, 1000);

/* ---------- Lanterns in finale ---------- */
$("lanterns").innerHTML = Array.from({ length: isMobile ? 8 : 14 }, (_, i) =>
  `<span class="lantern" style="left:${(i * 97 / (isMobile ? 8 : 14)) + 2}%;animation-duration:${9 + (i % 5) * 2.2}s;animation-delay:${-(i * 1.7)}s;transform:scale(${0.7 + (i % 4) * 0.2})"></span>`).join("");

/* =====================================================
   FX canvas: petals, sparkles, fireworks, confetti
   ===================================================== */
const cv = $("fx"), cx = cv.getContext("2d");
let W, H, DPR;
function size() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
size(); addEventListener("resize", size);

const R = (a, b) => a + Math.random() * (b - a);
const PETAL_COLORS = ["#ff9f1c", "#ffb627", "#ff7b00", "#ffd166", "#e63946", "#f4a261"];
const GOLDS = ["#fff3b0", "#ffd66b", "#d4a64a", "#ff9f1c", "#ffffff"];
const parts = [];
let petalsOn = false;

function addPetal(initial) {
  parts.push({ t: "petal", x: R(0, W), y: initial ? R(-H, H) : R(-60, -10),
    vx: R(-.3, .5), vy: R(.6, 1.6), s: R(5, 11), c: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
    rot: R(0, 6.28), vr: R(-.04, .04), fl: R(0, 6.28), vf: R(.02, .07), sw: R(0, 6.28), life: 1e9 });
}
function spark(x, y, n, speed, colors, grav = 0.04, life = 60) {
  for (let i = 0; i < n; i++) {
    const a = R(0, 6.28), v = R(.2, 1) * speed;
    parts.push({ t: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: grav,
      s: R(1, 2.8), c: colors[(Math.random() * colors.length) | 0], life: R(life * .6, life), max: life });
  }
}
function confetti(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = R(-Math.PI, 0), v = R(4, 13);
    parts.push({ t: "conf", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .22, s: R(4, 8),
      c: [...PETAL_COLORS, "#ffffff", "#2aa468"][(Math.random() * 8) | 0], rot: R(0, 6), vr: R(-.3, .3), life: R(90, 150), max: 150 });
  }
}
function rocket() {
  const x = R(W * .12, W * .88);
  parts.push({ t: "rocket", x, y: H + 10, vx: R(-.5, .5), vy: -R(7, 10), g: .08, life: 1e9, c: "#ffd66b", s: 2.2, ty: R(H * .12, H * .4) });
}

function frame() {
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = "source-over";
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    if (p.t === "petal") {
      p.sw += .02; p.x += p.vx + Math.sin(p.sw) * .7; p.y += p.vy; p.rot += p.vr; p.fl += p.vf;
      if (p.y > H + 20) { if (petalsOn) { p.y = R(-60, -10); p.x = R(0, W); } else { parts.splice(i, 1); continue; } }
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.scale(1, .3 + Math.abs(Math.cos(p.fl)) * .7);
      cx.globalAlpha = .9; cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * .55, 0, 0, 6.28); cx.fill(); cx.restore();
    } else if (p.t === "rocket") {
      p.x += p.vx; p.y += p.vy; p.vy += p.g;
      cx.globalCompositeOperation = "lighter"; cx.fillStyle = p.c; cx.globalAlpha = 1;
      cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 6.28); cx.fill();
      spark(p.x, p.y, 1, .6, GOLDS, .02, 18);
      if (p.y <= p.ty || p.vy > -1) {
        const set = Math.random() < .5 ? ["#ffd66b", "#fff3b0", "#ff9f1c"] : ["#ff5e78", "#ffd66b", "#ffffff"];
        spark(p.x, p.y, isMobile ? 36 : 60, 4.6, set, .045, 80);
        parts.splice(i, 1);
      }
    } else if (p.t === "conf") {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.rot += p.vr; p.life--;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, p.life / 40);
      cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
    } else { // spark
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.life--;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      cx.globalCompositeOperation = "lighter"; cx.globalAlpha = Math.max(0, p.life / p.max);
      cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 6.28); cx.fill();
    }
  }
  cx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
if (!reduce) requestAnimationFrame(frame);

// Fireworks while hero is on screen
let fwTimer;
function fireworks() {
  if (started && scrollY < innerHeight * 0.8 && !document.hidden && parts.length < 600) {
    rocket(); if (!isMobile && Math.random() < .5) setTimeout(rocket, 350);
  }
  fwTimer = setTimeout(fireworks, R(1600, 2800));
}

// Sparkle trail on pointer
let lastTrail = 0;
addEventListener("pointermove", (e) => {
  const now = performance.now();
  if (reduce || now - lastTrail < 30) return; lastTrail = now;
  spark(e.clientX, e.clientY, 2, 1.1, GOLDS, .03, 34);
}, { passive: true });

const mbtn = $("musicBtn");
function musicUI(playing) { mbtn.classList.toggle("playing", playing); mbtn.style.opacity = playing ? 1 : .6; }
mbtn.addEventListener("click", () => { Music.playing ? Music.stop() : Music.start(); musicUI(Music.playing); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden && Music.playing) { Music.stop(); musicUI(false); }
});

/* =====================================================
   Open the invitation
   ===================================================== */
let started = false;
$("openBtn").addEventListener("click", () => {
  Music.start(); mbtn.hidden = false; musicUI(true);
  const cover = $("cover");
  const r = $("openBtn").getBoundingClientRect();
  spark(r.left + r.width / 2, r.top + r.height / 2, 90, 7, GOLDS, .05, 70);
  $("invite").hidden = false;
  cover.classList.add("open");
  window.scrollTo(0, 0);

  setTimeout(() => {             // curtains are nearly open
    started = true;
    document.body.classList.add("started");
    document.body.classList.remove("locked");
    petalsOn = true;
    for (let i = 0; i < (isMobile ? 26 : 55); i++) addPetal(true);
    document.querySelectorAll(".hero [data-reveal]").forEach((el) => el.classList.add("in"));
    confetti(innerWidth / 2, innerHeight * .6, 90);
    fireworks();
  }, 1300);
  setTimeout(() => cover.classList.add("done"), 2500);
  setupObservers();
});

/* ---------- Scroll reveal + scroll-linked effects ---------- */
function setupObservers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.closest("#finale") && e.target.matches(".btn") && !e.target.dataset.fired) {
        e.target.dataset.fired = 1;
        const b = e.target.getBoundingClientRect();
        confetti(b.left + b.width / 2, b.top, 120);
        rocket(); setTimeout(rocket, 400);
      }
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (!el.closest(".hero")) io.observe(el);
  });
}

const bar = $("progress"), tl = $("timeline"), parallax = document.querySelectorAll("[data-parallax]");
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const r = tl.getBoundingClientRect();
  tl.style.setProperty("--p", Math.max(0, Math.min(1, (innerHeight * .65 - r.top) / r.height)));
  parallax.forEach((el) => {
    el.style.transform = `translate(-50%, calc(-50% + ${scrollY * .25}px)) scale(${1 + scrollY / 3000})`;
  });
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
