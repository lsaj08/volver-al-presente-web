// B3: compara, por ruta, el HTML de dist (A), el HTML de producción (B), el DOM tras
// ejecutar JS (C), la página con JS deshabilitado (D), la navegación interna desde la
// home (E) y la recarga de la ruta profunda (F). También sirve de extractor on-page (B5)
// y de inventario de JSON-LD (B6).
//
// Uso (desde la raíz del repo, después de `npm run build`):
//   SEO_TOOLS_DIR=<carpeta con playwright-core> node docs/seo-audit/scripts/compare-render.mjs [origen]
// Salidas: evidence/playwright/render-results.json, evidence/playwright/render-diff.md,
//          evidence/html/<ruta>.html (HTML de producción).
// El script de seguimiento de PsicoCEO se bloquea para no sumar visitas falsas a sus estadísticas.
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const ROOT = new URL("../../../", import.meta.url);
const EVIDENCE = new URL("../evidence/", import.meta.url);
const { chromium } = createRequire(join(process.env.SEO_TOOLS_DIR ?? process.cwd(), "noop.js"))("playwright-core");
const { SITE_PATHS } = await import(new URL("dist-ssr/entry-server.js", ROOT));
// Variantes que no son páginas oficiales pero que conviene ver tras la hidratación.
const EXTRA = ["/index", "//sobre-mi", "/sobre-mi?utm_source=x", "/esto-no-existe-12345", "/psi-cositas?pagina=2"];
const TRACKING = /api\.psicoceo\.com\/js\/external-tracking\.js/;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// "/sobre-mi" -> "sobre-mi"; "//sobre-mi" -> "_sobre-mi" (no se pisan entre sí).
const slug = (path) => path === "/" ? "home" : path.replace(/[^\w-]/g, "_").slice(1);
// Las fotos y los filtros de Psicositas llevan IDs de Drive: no se guardan en la evidencia.
const redact = (text) => text
  .replace(/(psi-cositas-images\/)[\w-]+-(\d+)((?:-thumb)?\.\w+)/g, "$1<ID-DRIVE>-$2$3")
  .replace(/(categoria=)[\w-]+/g, "$1<ID-DRIVE>");
const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 10);

// Se ejecuta dentro de la página: solo lee el DOM.
function extract() {
  const all = (selector) => [...document.querySelectorAll(selector)];
  const main = document.querySelector("main");
  const mainText = (main?.textContent ?? "").replace(/\s+/g, " ").trim();
  return {
    lang: document.documentElement.getAttribute("lang"),
    charset: document.characterSet,
    viewport: document.querySelector('meta[name="viewport"]')?.getAttribute("content") ?? null,
    title: document.title,
    titleTags: all("head title").length,
    description: all('meta[name="description"]').map((m) => m.getAttribute("content")),
    robots: all('meta[name="robots"]').map((m) => m.getAttribute("content")),
    canonical: all('link[rel="canonical"]').map((l) => l.getAttribute("href")),
    og: Object.fromEntries(all('meta[property^="og:"]').map((m) => [m.getAttribute("property"), m.getAttribute("content")])),
    twitter: Object.fromEntries(all('meta[name^="twitter:"]').map((m) => [m.getAttribute("name"), m.getAttribute("content")])),
    icons: all('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]').map((l) => `${l.getAttribute("rel")} ${l.getAttribute("href")}`),
    h1: all("h1").map((h) => h.textContent.replace(/\s+/g, " ").trim()),
    headings: all("h1, h2, h3, h4, h5, h6").map((h) => `${h.tagName} ${h.textContent.replace(/\s+/g, " ").trim().slice(0, 70)}`),
    words: mainText ? mainText.split(" ").length : 0,
    mainText,
    links: all("a").map((a) => ({
      href: a.getAttribute("href"),
      text: (a.textContent.trim() || a.getAttribute("aria-label") || a.querySelector("img")?.getAttribute("alt") || "").replace(/\s+/g, " ").slice(0, 80),
      target: a.getAttribute("target"),
      rel: a.getAttribute("rel"),
    })),
    images: all("img").map((i) => ({
      src: i.getAttribute("src"), alt: i.getAttribute("alt"), width: i.getAttribute("width"), height: i.getAttribute("height"),
      loading: i.getAttribute("loading"), fetchpriority: i.getAttribute("fetchpriority"), srcset: i.getAttribute("srcset"),
    })),
    clickableWithoutHref: all("[onclick], [role='link'], a:not([href])").map((el) => el.outerHTML.slice(0, 120)),
    jsonld: all('script[type="application/ld+json"]').map((script) => {
      try { return JSON.parse(script.textContent); } catch (error) { return { parseError: String(error), raw: script.textContent.slice(0, 200) }; }
    }),
  };
}

const compact = (data) => {
  const { mainText, ...rest } = data;
  return { ...rest, mainTextHash: hash(mainText), mainTextSample: mainText.slice(0, 160) };
};

const browser = await chromium.launch({ channel: "chrome", headless: true });
const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
const withJs = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await withJs.route(TRACKING, (route) => route.abort());
const parser = await noJs.newPage();

async function parseHtml(html) {
  await parser.setContent(html, { waitUntil: "domcontentloaded" });
  return parser.evaluate(extract);
}

async function load(context, url, { reload = false } = {}) {
  const page = await context.newPage();
  const messages = [];
  page.on("console", (message) => { if (["error", "warning"].includes(message.type())) messages.push(`${message.type()}: ${message.text()}`); });
  page.on("pageerror", (error) => messages.push(`pageerror: ${error.message}`));
  const response = await page.goto(url, { waitUntil: context === noJs ? "load" : "networkidle" });
  await sleep(500);
  const result = { status: response?.status(), finalUrl: page.url(), console: messages, data: await page.evaluate(extract) };
  if (reload) {
    await sleep(1000);
    const again = await page.reload({ waitUntil: "networkidle" });
    await sleep(500);
    result.reload = { status: again?.status(), finalUrl: page.url(), data: await page.evaluate(extract) };
  }
  await page.close();
  return result;
}

const results = {};
for (const path of [...SITE_PATHS, ...EXTRA]) {
  const official = SITE_PATHS.includes(path);
  const entry = (results[path] = { official });
  if (official) {
    const file = new URL(`dist/${path === "/" ? "" : `${path.slice(1)}/`}index.html`, ROOT);
    entry.A = compact(await parseHtml(await readFile(file, "utf8")));
  }
  const response = await fetch(ORIGIN + path, { headers: { "user-agent": "Mozilla/5.0 seo-audit" } });
  const html = await response.text();
  await writeFile(new URL(`html/${slug(path)}.html`, EVIDENCE), redact(html));
  entry.B = { status: response.status, finalUrl: response.url, xRobotsTag: response.headers.get("x-robots-tag"), data: compact(await parseHtml(html)) };
  await sleep(1000);

  const loaded = await load(withJs, ORIGIN + path, { reload: official });
  entry.C = { status: loaded.status, finalUrl: loaded.finalUrl, console: loaded.console, data: compact(loaded.data) };
  if (loaded.reload) entry.F = { ...loaded.reload, data: compact(loaded.reload.data) };
  await sleep(1000);

  if (official) {
    const plain = await load(noJs, ORIGIN + path);
    entry.D = { status: plain.status, data: compact(plain.data) };
    await sleep(1000);
  }
}

// E: navegación con React Router desde la home, haciendo clic en el enlace de cada ruta.
const home = await withJs.newPage();
const homeConsole = [];
home.on("console", (message) => { if (message.type() === "error") homeConsole.push(message.text()); });
home.on("pageerror", (error) => homeConsole.push(`pageerror: ${error.message}`));
await home.goto(`${ORIGIN}/`, { waitUntil: "networkidle" });
for (const path of SITE_PATHS.filter((p) => p !== "/")) {
  const clicked = await home.evaluate((target) => {
    const link = document.querySelector(`a[href="${target}"]`);
    link?.click();
    return Boolean(link);
  }, path);
  if (!clicked) { results[path].E = { linkedFromHome: false }; continue; }
  await home.waitForFunction((target) => location.pathname === target, path);
  await sleep(1200);
  results[path].E = { linkedFromHome: true, data: compact(await home.evaluate(extract)) };
  await home.goBack();
  await home.waitForFunction(() => location.pathname === "/");
  await sleep(800);
}
results["/"].E = { consoleDuringNavigation: homeConsole };
await browser.close();

// Tabla de diferencias entre vistas.
const fields = {
  title: (d) => d.title,
  description: (d) => d.description.join(" | "),
  canonical: (d) => d.canonical.join(" | "),
  robots: (d) => d.robots.join(" | "),
  h1: (d) => d.h1.join(" | "),
  texto: (d) => `${d.words} palabras #${d.mainTextHash}`,
  enlaces: (d) => hash(d.links.map((l) => l.href).filter((h) => h?.startsWith("/")).sort().join(" ")),
  jsonld: (d) => hash(JSON.stringify(d.jsonld)),
  "og:url": (d) => d.og["og:url"] ?? "",
};
const rows = [];
for (const [path, entry] of Object.entries(results)) {
  const views = { A: entry.A, B: entry.B?.data, C: entry.C?.data, D: entry.D?.data, E: entry.E?.data, F: entry.F?.data };
  for (const [field, read] of Object.entries(fields)) {
    const values = Object.entries(views).filter(([, data]) => data).map(([view, data]) => [view, read(data)]);
    if (new Set(values.map(([, value]) => value)).size > 1) {
      rows.push(`| \`${path}\` | ${field} | ${values.map(([view, value]) => `**${view}**: ${String(value).replace(/\|/g, "/").slice(0, 90)}`).join("<br>")} |`);
    }
  }
  const errors = [...(entry.C?.console ?? [])];
  if (errors.length) rows.push(`| \`${path}\` | consola (C) | ${errors.map((e) => e.replace(/\|/g, "/").slice(0, 140)).join("<br>")} |`);
}
const report = [
  `# Diferencias entre vistas (${new Date().toISOString()})`,
  "",
  `Origen: ${ORIGIN}. A = dist, B = HTML de producción, C = DOM tras JS (networkidle), D = sin JS, E = navegación interna desde la home, F = recarga.`,
  "Solo se listan los campos que difieren entre vistas. `enlaces` y `jsonld` son huellas del conjunto.",
  "",
  "| Ruta | Campo | Valores |",
  "|---|---|---|",
  ...rows,
  "",
];
await writeFile(new URL("playwright/render-diff.md", EVIDENCE), redact(report.join("\n")));
await writeFile(new URL("playwright/render-results.json", EVIDENCE), redact(JSON.stringify(results, null, 1)));
process.stdout.write(`Rutas: ${Object.keys(results).length}. Diferencias: ${rows.length}. Ver evidence/playwright/render-diff.md\n`);
