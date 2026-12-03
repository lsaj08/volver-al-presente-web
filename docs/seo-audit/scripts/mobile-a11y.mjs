// B9: móvil (390×844) y accesibilidad en producción. Por ruta: axe-core con las reglas WCAG 2.0,
// 2.1 y 2.2 A/AA, paridad de contenido con la vista de escritorio de compare-render.mjs (vista C),
// menú móvil, CTA visible sin hacer scroll, foco visible, desbordamiento horizontal, movimiento
// y capas que tapen el contenido al cargar.
// Uso: SEO_TOOLS_DIR=<carpeta con playwright-core y axe-core> node docs/seo-audit/scripts/mobile-a11y.mjs [origen]
// Salidas: evidence/axe/<ruta>-movil.json, evidence/playwright/mobile-report.json y
//          evidence/playwright/mobile-<ruta>.jpg (primera pantalla).
// El script de seguimiento de PsicoCEO se bloquea para no sumar visitas falsas.
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const ROUTES = ["/", "/terapia-ansiedad", "/sobre-mi", "/contacto", "/psi-cositas"];
const TOOLS = process.env.SEO_TOOLS_DIR ?? process.cwd();
const EVIDENCE = new URL("../evidence/", import.meta.url);
const { chromium } = createRequire(join(TOOLS, "noop.js"))("playwright-core");
const AXE = join(TOOLS, "node_modules/axe-core/axe.min.js");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const TRACKING = /api\.psicoceo\.com\/js\/external-tracking\.js/;
const name = (path) => (path === "/" ? "home" : path.slice(1));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const hash = (text) => createHash("sha1").update(text).digest("hex").slice(0, 10);
const redact = (text) => text
  .replace(/(psi-cositas-images\/)[\w-]+-(\d+)((?:-thumb)?\.\w+)/g, "$1<ID-DRIVE>-$2$3")
  .replace(/(categoria=)[\w-]+/g, "$1<ID-DRIVE>");
const desktop = JSON.parse(await readFile(new URL("playwright/render-results.json", EVIDENCE), "utf8"));

const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
  userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36",
});
await context.route(TRACKING, (route) => route.abort());

const report = { origin: ORIGIN, viewport: "390x844", tags: TAGS, generatedAt: new Date().toISOString(), routes: {} };
for (const path of ROUTES) {
  const page = await context.newPage();
  await page.goto(ORIGIN + path, { waitUntil: "networkidle" });
  await sleep(800);
  // JPEG para que la evidencia no pese varios MB por captura (390×844 a 3x).
  await page.screenshot({ path: fileURLToPath(new URL(`playwright/mobile-${name(path)}.jpg`, EVIDENCE)), type: "jpeg", quality: 70 });

  // Estado de la página al cargar, antes de tocar nada.
  const state = await page.evaluate(() => {
    const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
    const main = document.querySelector("main");
    const text = (main?.textContent ?? "").replace(/\s+/g, " ").trim();
    const ctas = [...document.querySelectorAll('a[href*="wa.me"], a[href*="psicoceo.com/widget"], a[href="/contacto"], button')]
      .filter((el) => /agend|whatsapp|cita|contact|reserv/i.test(`${el.textContent} ${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("href") ?? ""}`))
      .filter(visible)
      .map((el) => { const r = el.getBoundingClientRect(); return { text: el.textContent.trim().slice(0, 50), href: el.getAttribute("href")?.slice(0, 60) ?? null, top: Math.round(r.top), aboveFold: r.top >= 0 && r.bottom <= innerHeight }; });
    const overlays = [...document.querySelectorAll("body *")].filter((el) => {
      const s = getComputedStyle(el); if (!["fixed", "sticky"].includes(s.position) || !visible(el)) return false;
      const r = el.getBoundingClientRect(); return (r.width * r.height) / (innerWidth * innerHeight) > 0.3;
    }).map((el) => `${el.tagName.toLowerCase()}.${el.className}`.slice(0, 80));
    const animated = [...document.querySelectorAll("body *")].filter((el) => {
      const s = getComputedStyle(el); return s.animationName !== "none" || s.transitionDuration.split(",").some((d) => parseFloat(d) > 0);
    }).length;
    const menuButton = document.querySelector('[aria-controls="site-navigation"]');
    return {
      words: text ? text.split(" ").length : 0, mainTextHash: text, scrollWidth: document.documentElement.scrollWidth, innerWidth,
      ctas, overlays, elementsWithMotion: animated,
      menuButton: menuButton ? { visible: visible(menuButton), expanded: menuButton.getAttribute("aria-expanded"), label: menuButton.getAttribute("aria-label") } : null,
      navVisibleBeforeOpen: visible(document.getElementById("site-navigation")),
    };
  });
  state.mainTextHash = hash(state.mainTextHash);
  const desktopView = desktop[path]?.C?.data;
  state.parityWithDesktop = desktopView ? { desktopWords: desktopView.words, sameMainText: desktopView.mainTextHash === state.mainTextHash } : null;

  // Menú: abrir con el botón, contar enlaces visibles y cerrar con Escape.
  if (state.menuButton?.visible) {
    await page.click('[aria-controls="site-navigation"]');
    await sleep(400);
    state.menuOpen = await page.evaluate(() => ({
      expanded: document.querySelector('[aria-controls="site-navigation"]').getAttribute("aria-expanded"),
      visibleLinks: [...document.querySelectorAll("#site-navigation a")].filter((a) => a.getBoundingClientRect().height > 0 && getComputedStyle(a).visibility !== "hidden").length,
    }));
    await page.keyboard.press("Escape");
    await sleep(300);
    state.menuAfterEscape = await page.evaluate(() => ({
      expanded: document.querySelector('[aria-controls="site-navigation"]').getAttribute("aria-expanded"),
      focusOnButton: document.activeElement === document.querySelector('[aria-controls="site-navigation"]'),
    }));
  }

  // Foco visible: recorre las primeras 12 paradas de tabulación y compara el estilo enfocado.
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
  state.focus = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    state.focus.push(await page.evaluate(() => {
      const el = document.activeElement; if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const indicator = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== "none";
      return { el: `${el.tagName.toLowerCase()} ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}`, indicator };
    }));
  }
  state.focusWithoutIndicator = state.focus.filter((f) => f && !f.indicator).map((f) => f.el);

  // axe-core sobre la página recién cargada (sin el menú abierto).
  await page.reload({ waitUntil: "networkidle" });
  await sleep(500);
  await page.addScriptTag({ path: AXE });
  const axe = await page.evaluate(async (tags) => {
    const result = await window.axe.run(document, { runOnly: { type: "tag", values: tags }, resultTypes: ["violations", "incomplete"] });
    const pick = (list) => list.map((v) => ({ id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl, tags: v.tags.filter((t) => t.startsWith("wcag")),
      nodes: v.nodes.slice(0, 10).map((n) => ({ target: n.target.join(" "), html: n.html.slice(0, 160), summary: (n.failureSummary ?? "").slice(0, 240) })), count: v.nodes.length }));
    return { axeVersion: window.axe.version, violations: pick(result.violations), incomplete: pick(result.incomplete) };
  }, TAGS);
  await writeFile(new URL(`axe/${name(path)}-movil.json`, EVIDENCE), redact(`${JSON.stringify(axe, null, 1)}\n`));
  state.axe = {
    version: axe.axeVersion,
    violations: axe.violations.map((v) => `${v.impact} ${v.id} (${v.count})`),
    incomplete: axe.incomplete.map((v) => `${v.id} (${v.count})`),
  };
  report.routes[path] = state;
  await page.close();
  await sleep(1000);
}
await browser.close();

// prefers-reduced-motion: se busca en el CSS fuente, que es el que llega a producción.
const STYLES = new URL("../../../src/styles/", import.meta.url);
report.reducedMotionRulesInSource = Object.fromEntries(await Promise.all((await readdir(STYLES)).filter((f) => f.endsWith(".css"))
  .map(async (f) => [f, ((await readFile(new URL(f, STYLES), "utf8")).match(/prefers-reduced-motion/g) ?? []).length])));
await writeFile(new URL("playwright/mobile-report.json", EVIDENCE), redact(`${JSON.stringify(report, null, 1)}\n`));
for (const [path, s] of Object.entries(report.routes)) {
  process.stdout.write(`${path}: axe ${s.axe.violations.join(", ") || "sin violaciones"} · paridad ${s.parityWithDesktop?.sameMainText} (${s.words}/${s.parityWithDesktop?.desktopWords} palabras) · overflow ${s.scrollWidth > s.innerWidth} · CTA arriba ${s.ctas.some((c) => c.aboveFold)} · menú ${s.menuOpen?.visibleLinks ?? "-"} enlaces, Escape ${s.menuAfterEscape?.expanded} · foco sin indicador ${s.focusWithoutIndicator.length} · capas ${s.overlays.length} · con movimiento ${s.elementsWithMotion}\n`);
}
