/* =====================================================================
   SITE SETTINGS — edit these before going live
   ===================================================================== */
const CONFIG = {
  // WhatsApp number that receives enquiries (country code + number, no +)
  whatsapp: "918866996642",
  // Business email shown in the contact section. Leave empty to hide the row.
  email: "",
  // Optional: an endpoint that accepts JSON POSTs (Formspree, Google Apps Script, your own API...).
  // When set, both forms are sent there. When empty, the enquiry opens WhatsApp with the details filled in.
  formEndpoint: "",
};

/* TEAM
   show: true = shown on the site, false = hidden (kept here so it can be switched back on)
   photo: path to an image such as "assets/img/team/ramesh.jpg" (optional; initials are shown if empty)
   nameGu / roleGu / bioGu: the Gujarati versions (optional; English is used if empty) */
const TEAM = [
  // Founder: name and photo from the BPCL 2025 sponsor post (instagram.com/bpcl__surat/p/DFZSTQrNO_f)
  { show: true, name: "Sanjaybhai Sachapara", nameGu: "સંજયભાઈ સચાપરા", role: "Founder", roleGu: "સ્થાપક",
    bio: "Leads VS Krishna Industrial Park, from land planning to development of both parks.",
    bioGu: "VS ક્રિષ્ના ઇન્ડસ્ટ્રીયલ પાર્કનું નેતૃત્વ કરે છે, જમીન આયોજનથી લઈને બંને પાર્કના વિકાસ સુધી.",
    photo: "assets/img/team/sanjaybhai.jpg", phone: "+918866996642" },
  // Partner: photo from his Instagram profile picture (only 150px available; swap for a better one when you have it)
  { show: false, name: "Bhavesh Kathiriya", nameGu: "ભાવેશ કથીરિયા", role: "Partner", roleGu: "પાર્ટનર",
    bio: "Partner at VS Krishna Industrial Park. Talk to him about plots and bookings.",
    bioGu: "VS ક્રિષ્ના ઇન્ડસ્ટ્રીયલ પાર્કના પાર્ટનર. પ્લોટ અને બુકિંગ વિશે તેમની સાથે વાત કરો.",
    photo: "assets/img/team/bhavesh.jpg", phone: "+918866996643" },
  // Placeholder: add the real name before showing
  { show: false, name: "Sales Lead Name", nameGu: "", role: "Sales & Site Visits", roleGu: "સેલ્સ અને સાઇટ વિઝિટ",
    bio: "Shows you around the site and finds the right plot size.", bioGu: "સાઇટ બતાવે છે અને તમારા માટે યોગ્ય પ્લોટ સાઇઝ શોધવામાં મદદ કરે છે.",
    photo: "", phone: "+918866996642" },
  // Placeholder: add the real name before showing
  { show: false, name: "Engineer Name", nameGu: "", role: "Site Engineer", roleGu: "સાઇટ એન્જિનિયર",
    bio: "Oversees roads, power, water and construction quality.", bioGu: "રસ્તા, વીજળી, પાણી અને બાંધકામની ગુણવત્તાનું ધ્યાન રાખે છે.",
    photo: "", phone: "+918866996643" },
];

/* GOOGLE REVIEWS — copied from the park's Google Maps listing (December 2026).
   Text is as the reviewers wrote it (not translated); one is shortened (…).
   Update rating/count below when they change on Google. */
const GOOGLE = {
  rating: 4.8,
  count: 33,
  url: "https://www.google.com/maps/place/Vs+Krishna+Industrial+Park/@21.3747413,72.9574359,17z/data=!4m8!3m7!1s0x3be039daeddfdaf1:0xf17fd1504679f9d5!8m2!3d21.3747413!4d72.9574359!9m1!1b1",
};
const REVIEWS = [
  { name: "Bhavesh Patel Teach", meta: "Google review · a year ago", metaGu: "Google રિવ્યૂ · એક વર્ષ પહેલાં", rating: 5, text: "Very nice project in all over pipodara. This project will be very important in the times to come." },
  { name: "Amzatkhan Pathan", meta: "Google review · a year ago", metaGu: "Google રિવ્યૂ · એક વર્ષ પહેલાં", rating: 4, text: "Great place suitable for industries. Highway touch" },
  { name: "Bipinkumar Kanani", meta: "Local Guide · Google review", metaGu: "લોકલ ગાઇડ · Google રિવ્યૂ", rating: 5, text: "Textile Park: Primarily focused on the textile industry, offering a range of facilities and services tailored to textile manufacturers…" },
  { name: "Jayesh Korat", meta: "Google review · 2 years ago", metaGu: "Google રિવ્યૂ · 2 વર્ષ પહેલાં", rating: 5, text: "V s Krishna ind park is must butiful please in industrial area in pipodra" },
  { name: "Nonsingular Business", meta: "Google review · 3 years ago", metaGu: "Google રિવ્યૂ · 3 વર્ષ પહેલાં", rating: 5, text: "Excellent Works Given...Good staff" },
];

/* ===================================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const starsHtml = (r) => "★".repeat(r) + `<span class="off">${"★".repeat(5 - r)}</span>`;

$("#year").textContent = new Date().getFullYear();

/* ----- Header: shadow on scroll + mobile menu ----- */
const header = $(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const toggle = $("#navToggle");
const links = $("#navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("a", links).forEach((a) => a.addEventListener("click", () => {
  links.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

/* ----- Email row ----- */
if (CONFIG.email) {
  const row = $("#emailRow");
  row.href = `mailto:${CONFIG.email}`;
  $("#emailText").textContent = CONFIG.email;
  row.hidden = false;
}

/* ----- Team ----- */
const phoneSvg = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const waSvg = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.08 4.85 4.85 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.25 3.76c1.58.68 2.2.74 3 .62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29z"/></svg>';

let teamShown = false;
function renderTeam() {
  const t = I18N.t, pick = I18N.pick;
  const people = TEAM.filter((m) => m.show !== false);
  const single = people.length === 1;
  $("#teamGrid").classList.toggle("team-single", single);
  $$("[data-team-head]").forEach((h) => { h.hidden = (h.dataset.teamHead === "one") !== single; });
  $("#teamGrid").innerHTML = people.map((m) => {
    const name = pick(m, "name");
    return `
  <article class="member reveal${teamShown ? " in" : ""}">
    <div class="avatar">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(name)}">` : esc(initials(m.name))}</div>
    <div class="member-info">
    <h3>${esc(name)}</h3>
    <div class="role">${esc(pick(m, "role"))}</div>
    <p>${esc(pick(m, "bio"))}</p>
    <div class="member-links">
      <a href="tel:${esc(m.phone)}" aria-label="${esc(t("call", name))}">${phoneSvg}</a>
      <a href="https://wa.me/${esc(m.phone.replace(/\D/g, ""))}" target="_blank" rel="noopener" aria-label="${esc(t("whatsapp", name))}">${waSvg}</a>
    </div>
    </div>
  </article>`;
  }).join("");
  if (!teamShown) { teamShown = true; } else { $$("#teamGrid .reveal").forEach((el) => el.classList.add("in")); }
}

/* ----- Reviews ----- */
const reviewHtml = (r) => `
  <article class="review">
    <div class="stars" aria-label="${esc(I18N.t("starsLabel", r.rating))}">${starsHtml(r.rating)}</div>
    <blockquote>${esc(r.text)}</blockquote>
    <div class="review-author">
      <div class="avatar">${esc(initials(r.name))}</div>
      <div><strong>${esc(r.name)}</strong><small>${esc(I18N.pick(r, "meta"))}</small></div>
    </div>
  </article>`;

function renderReviews() {
  $("#reviewsGrid").innerHTML = REVIEWS.map((r) => reviewHtml(r)).join("");
  $("#ratingAvg").textContent = GOOGLE.rating.toFixed(1);
  $("#ratingStars").innerHTML = starsHtml(Math.round(GOOGLE.rating));
  $("#ratingCount").textContent = I18N.t("ratingCount", GOOGLE.count);
  $$(".google-link").forEach((a) => { a.href = GOOGLE.url; });
}

// Review slider: arrows move one card; they disable at each end
const track = $("#reviewsGrid");
const prev = $("#revPrev");
const next = $("#revNext");
const step = () => {
  const card = $(".review", track);
  return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 20) : track.clientWidth;
};
const updateArrows = () => {
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
};
prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
next.addEventListener("click", () => track.scrollBy({ left: step() }));
track.addEventListener("scroll", updateArrows, { passive: true });
window.addEventListener("resize", updateArrows);

/* ----- Language switch: redraw the parts built here ----- */
I18N.onChange(() => {
  renderTeam();
  renderReviews();
  if (typeof updateArrows === "function") updateArrows();
  $("#waFloat").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(I18N.t("waGreeting"))}`;
  // clear old error messages so they don't stay in the other language
  $$(".field.invalid").forEach((f) => f.classList.remove("invalid"));
  $$(".err").forEach((e) => { e.textContent = ""; });
});
I18N.init();
updateArrows();

/* ----- Reveal on scroll ----- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
const observeReveals = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));
observeReveals();

/* ----- Gallery lightbox ----- */
const lb = $("#lightbox");
const lbImg = $("img", lb);
$$(".g-item").forEach((b) => b.addEventListener("click", () => {
  lbImg.src = b.dataset.full;
  lbImg.alt = $("img", b).alt;
  lb.hidden = false;
  $(".lb-close", lb).focus();
}));
const closeLb = () => { lb.hidden = true; lbImg.src = ""; };
lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* ----- Project buttons pre-select the project in the form ----- */
$$("[data-project]").forEach((a) => a.addEventListener("click", () => {
  $("#cProject").value = a.dataset.project;
}));

/* ----- Validation helpers ----- */
function setError(input, msg) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", !!msg);
  $(".err", field).textContent = msg || "";
  return !msg;
}
const mobileOk = (v) => /^[6-9]\d{9}$/.test(v);
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

async function send(type, data) {
  if (!CONFIG.formEndpoint) return false;
  const res = await fetch(CONFIG.formEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ type, ...data, submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
  return true;
}

/* ----- Enquiry form ----- */
const cMobile = $("#cMobile");
cMobile.addEventListener("input", () => { cMobile.value = cMobile.value.replace(/\D/g, "").slice(0, 10); });

$("#contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const name = $("#cName").value.trim();
  const mobile = cMobile.value.trim();
  const email = $("#cEmail").value.trim();
  const consent = $("#cConsent").checked;

  const ok = [
    setError($("#cName"), name.length < 2 ? I18N.t("errName") : ""),
    setError(cMobile, !mobile ? I18N.t("errMobileEmpty") : !mobileOk(mobile) ? I18N.t("errMobile") : ""),
    setError($("#cEmail"), email && !emailOk(email) ? I18N.t("errEmail") : ""), // optional, but checked if filled in
  ].every(Boolean);
  $("#consentErr").textContent = consent ? "" : I18N.t("errConsent");
  if (!ok || !consent) { $(".invalid input", f)?.focus(); return; }

  const data = {
    name, mobile: `+91${mobile}`, email,
    project: $("#cProject").value, size: $("#cSize").value, message: $("#cMsg").value.trim(),
  };
  const btn = $("button[type=submit]", f);
  btn.disabled = true;
  try {
    const sent = await send("enquiry", data);
    if (!sent) {
      const text = `New enquiry from the website\nName: ${data.name}\nMobile: ${data.mobile}${data.email ? `\nEmail: ${data.email}` : ""}\nProject: ${data.project}\nPlot size: ${data.size}${data.message ? `\nMessage: ${data.message}` : ""}`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    f.reset();
    $(".form-ok", f).hidden = false;
  } catch (err) {
    alert(I18N.t("sendFailed"));
  } finally {
    btn.disabled = false;
  }
});

/* ----- Feedback form ----- */
let rating = 0;
const starBtns = $$("#starInput button");
const paintStars = (v) => starBtns.forEach((b) => b.classList.toggle("on", +b.dataset.v <= v));
starBtns.forEach((b) => {
  b.addEventListener("mouseenter", () => paintStars(+b.dataset.v));
  b.addEventListener("click", () => {
    rating = +b.dataset.v;
    starBtns.forEach((x) => x.setAttribute("aria-checked", +x.dataset.v === rating));
    setError($("#starInput"), "");
  });
});
$("#starInput").addEventListener("mouseleave", () => paintStars(rating));

$("#feedbackForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const name = $("#fbName").value.trim();
  const text = $("#fbMsg").value.trim();
  const ok = [
    setError($("#fbName"), name.length < 2 ? I18N.t("errName") : ""),
    setError($("#starInput"), rating ? "" : I18N.t("errRating")),
    setError($("#fbMsg"), text.length < 10 ? I18N.t("errFeedback") : ""),
  ].every(Boolean);
  if (!ok) return;

  try { await send("feedback", { name, rating, text }); } catch (_) { /* still thank the visitor */ }

  f.reset();
  rating = 0;
  paintStars(0);
  $(".form-ok", f).hidden = false;
});
