/* ---- Studio settings: replace with the real number (country code + number, digits only) ---- */
const PHONE = "91XXXXXXXXXX";
const $ = (s, c = document) => c.querySelector(s);
const waLink = t => `https://wa.me/${PHONE}${t ? "?text=" + encodeURIComponent(t) : ""}`;

/* photos: [file, title, service, width, height, focal point] */
const P = [
  ["m1", "Tufted headboard and walnut panelling", "Bedroom design", 720, 541, "35% 50%"],
  ["m2", "Dining table under glass pendants", "Dining room design", 720, 405, "55% 50%"],
  ["m3", "Teak storage with frosted shutters", "Cabinetry and hardware design", 765, 1020, "50% 50%"],
  ["m4", "Peaked timber and upholstered wall", "Bedroom and millwork design", 720, 481, "45% 50%"],
  ["m5", "Timber jali partition", "Interior architectural design", 720, 829, "40% 50%"],
  ["m6", "Carved walnut entrance door", "Door design", 720, 720, "60% 50%"]
];
const img = (p, w) => `img/${p[0]}-${w}.webp`;

/* contact links and year */
document.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink("Hello Mahakal Interior Designer, I would like to discuss an interior project."); a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll("[data-call]").forEach(a => (a.href = "tel:+" + PHONE));
$("#yr").textContent = new Date().getFullYear();

/* mobile menu */
const nav = $("#nav"), burger = $(".burger");
const menu = o => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
burger.onclick = () => menu(!nav.classList.contains("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu(false)));
addEventListener("keydown", e => e.key === "Escape" && menu(false));

/* service marquee */
const names = [...document.querySelectorAll(".svc li")].map(l => l.textContent);
const row = names.map(n => `<span>${n}</span>`).join("");
$("#marq").innerHTML = row + row;

/* selected spaces */
$("#rail").innerHTML = P.map((p, i) => `<figure><button class="arch" data-i="${i}" aria-label="View ${p[1]}"><img src="${img(p, 480)}" srcset="${img(p, 480)} 480w, ${img(p, "full")} ${p[3]}w" sizes="(min-width:960px) 28vw,(min-width:700px) 30vw,72vw" width="${p[3]}" height="${p[4]}" alt="${p[1]}" style="object-position:${p[5]}" loading="lazy"></button><figcaption>${p[2]}<small>${p[1]}</small></figcaption></figure>`).join("");

/* lightbox: tap, swipe, arrows, keyboard */
const lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let at = 0;
function view(i) { at = (i + P.length) % P.length; const p = P[at]; lbImg.src = img(p, "full"); lbImg.alt = p[1]; lbCap.textContent = `${p[2]}: ${p[1]} (${at + 1}/${P.length})`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".arch[data-i]");
  if (b) { view(+b.dataset.i); lb.showModal(); document.body.style.overflow = "hidden"; }
});
lb.addEventListener("close", () => (document.body.style.overflow = ""));
$(".x").onclick = () => lb.close();
$(".pv").onclick = () => view(at - 1);
$(".nx").onclick = () => view(at + 1);
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") view(at - 1); if (e.key === "ArrowRight") view(at + 1); });
lb.addEventListener("click", e => e.target === lb && lb.close());
let x0 = null;
lb.addEventListener("touchstart", e => (x0 = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) view(at + (d < 0 ? 1 : -1)); });

/* enquiry form opens WhatsApp with details filled in */
$("#enq").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  window.open(waLink(`Hello Mahakal Interior Designer,\nName: ${f.get("n")}\nPhone: ${f.get("p")}\nSpace: ${f.get("s")}\n${f.get("m") || ""}`.trim()), "_blank", "noopener");
});
