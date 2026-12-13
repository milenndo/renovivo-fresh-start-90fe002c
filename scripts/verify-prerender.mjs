import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve("dist");
const sitemap = readFileSync(resolve(dist, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(m => new URL(m[1]));
const localBlog = new Set([
  "osnoven-remont-apartament-sofia-ceni-2026",
  "remont-banya-stapki-vik-hidroizolatsiya",
  "remont-staro-stroitelstvo-panel-epk-sofia",
  "podgotovka-zhilishte-remont-cheklist",
  "shpaklovka-izravnyavane-steni-kachestvo",
  "kak-da-planirate-remont-step-by-step-2026",
  "mikrociment-moderno-reshenie-steni-podove",
]);
let checked = 0;
const errors = [];
const expectedPortfolio = Array.from({ length: 5 }, (_, index) => `/portfolio/apartment-${String(index + 1).padStart(2, "0")}`);
const portfolioUrls = urls.filter(url => url.pathname.startsWith("/portfolio/"));
if (portfolioUrls.length !== 5 || expectedPortfolio.some(route => !portfolioUrls.some(url => url.pathname === route))) {
  errors.push("Sitemap must include exactly the five apartment concepts");
}
const portfolioHeadings = new Set();
for (const url of urls) {
  if (url.hostname !== "www.renovivo.bg") { errors.push("Unexpected sitemap host: " + url.href); continue; }
  const route = url.pathname === "/" ? "/" : url.pathname.replace(/\/$/, "");
  if (route.startsWith("/blog/") && !localBlog.has(route.split("/").at(-1))) continue;
  const file = resolve(dist, route === "/" ? "index.html" : route.slice(1) + "/index.html");
  if (!existsSync(file)) { errors.push(route + ": missing HTML"); continue; }
  const html = readFileSync(file, "utf8");
  const expectedCanonical = "https://www.renovivo.bg" + (route === "/" ? "" : route);
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] ?? "";
  const titles = [...html.matchAll(/<title\b[^>]*>(.*?)<\/title>/gis)];
  if (canonical.replace(/\/$/, "") !== expectedCanonical) errors.push(route + ": bad canonical " + canonical);
  if (titles.length !== 1) errors.push(route + ": " + titles.length + " titles");
  if (!/<h1(?:\s|>)/i.test(html)) errors.push(route + ": missing h1");
  if (!/<div id="root"><[^>]+/i.test(html)) errors.push(route + ": missing HTML content in #root");
  if (expectedPortfolio.includes(route)) {
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
    if (!heading || portfolioHeadings.has(heading)) errors.push(route + ": missing or duplicated project heading");
    portfolioHeadings.add(heading);
    if (!html.includes(`/images/portfolio/${route.split("/").at(-1)}/hall.webp`)) errors.push(route + ": missing project-specific hallway image");
  }
  checked++;
}
// Homepage: the redesigned sections must be in the prerendered HTML in their final (visible) state.
{
  const html = readFileSync(resolve(dist, "index.html"), "utf8");
  const root = html.replace(/<noscript[\s\S]*?<\/noscript>/gi, "");
  const text = (fragment) => fragment.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const h1s = [...root.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1s.length !== 1) errors.push("/: expected exactly one h1 outside <noscript>, found " + h1s.length);
  const h2s = [...root.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => text(m[1]));
  for (const heading of [
    "Обмислени пространства.", "Един партньор", "Добре организираният ремонт започва преди първия работен ден.",
    "Започнете с ориентир.", "Красивият интериор започва с работа", "Как контролираме качеството",
    "Често задавани въпроси", "Нека започнем с ясен план.",
  ]) if (!h2s.some(h => h.includes(heading))) errors.push("/: missing h2 \"" + heading + "\"");
  const body = text(root);
  for (const step of ["Оглед", "Оферта", "Изпълнение", "Предаване"]) {
    const re = new RegExp("<h3[^>]*class=\"rv-step-title\"[^>]*>\\s*" + step + "\\s*</h3>");
    if (!re.test(root)) errors.push("/: missing process step " + step);
  }
  for (const phrase of [
    "Запознаваме се с обекта, нуждите и техническите ограничения.", "Уточняваме обхват, количества, материали, цена и срокове.",
    "Координираме работите и комуникираме напредъка.", "Преглеждаме крайния резултат и предаваме завършения обект.",
    "Ремонтът е по-спокоен, когато процесът е ясен.", "Може ли да поемете цялостната организация?",
    "Условията и срокът на гаранцията се описват в договора.", "Проектна визуализация",
  ]) if (!body.includes(phrase)) errors.push("/: missing text \"" + phrase + "\"");
  for (const service of ["apartment-renovation", "finishing-works", "house-renovation", "bathroom"]) {
    if (!root.includes('href="/services/' + service + '"')) errors.push("/: missing service link " + service);
  }
  if (/js-reveal|is-in/.test(root)) errors.push("/: reveal start-state classes must never be in prerendered HTML");
  const hero = root.match(/<img\b[^>]*fetchpriority="high"[^>]*>/i)?.[0] ?? "";
  if (!/width="\d+"/.test(hero) || !/height="\d+"/.test(hero)) errors.push("/: hero image needs fetchpriority=high plus width/height");
  if (/<img\b[^>]*fetchpriority="high"[^>]*loading="lazy"|<img\b[^>]*loading="lazy"[^>]*fetchpriority="high"/i.test(root)) errors.push("/: hero image must not be lazy");
  const imgs = [...root.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]).filter(tag => tag.includes("/images/") && !tag.includes('fetchpriority="high"'));
  const eager = imgs.filter(tag => !/loading="lazy"/.test(tag));
  if (eager.length) errors.push("/: below-the-fold images must be lazy: " + eager.map(t => t.match(/src="([^"]+)"/)?.[1]).join(", "));
}
if (checked < 33) errors.push("Only " + checked + " prerendered pages checked; expected at least 33");
if (errors.length) {
  console.error("[SEO] HTML verification failed:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("[SEO] Verified " + checked + " HTML pages with title, canonical, h1 and content.");
