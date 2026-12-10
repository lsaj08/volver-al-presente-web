// G3: smoke test de dist/ servido como Azure SWA (scripts/serve-dist.mjs) con un navegador real.
/* global document -- las funciones de page.evaluate/waitForFunction corren en el navegador */
import { resolve } from "node:path";
import { chromium } from "playwright-core";
import config from "./seo.config.mjs";
import { serveDist } from "./serve-dist.mjs";

const args = process.argv.slice(2);
if (args.includes("--help")) {
  process.stdout.write(`Uso: node scripts/smoke-local.mjs [--dist <carpeta>]

Sirve dist/ con las reglas de Azure (no con vite preview, que no las reproduce) y sale con código 1 si:
- una ruta indexable no responde 200 o su HTML sin JS no trae exactamente un H1;
- navegar con el router por ${config.smoke.navigation.join(", ")} muestra otro H1 que el prerenderizado,
  o deja errores de consola o de hidratación;
- una ruta inexistente no responde 404 o la página 404 no renderiza su H1.
Usa Chrome del sistema; otro navegador con SMOKE_BROWSER=msedge. Las peticiones externas se bloquean.
Los códigos de estado reales de Azure los valida scripts/smoke-deploy.mjs (G4).
`);
  process.exit(0);
}
const dist = resolve(args.includes("--dist") ? args[args.indexOf("--dist") + 1] : "dist");
const { SITE_PATHS } = await import("../dist-ssr/entry-server.js");
const errors = [];
const check = (ok, where, reason) => { if (!ok) errors.push(`${where}: ${reason}`); };
const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&nbsp;": " " };
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&[#\w]+;/g, (entity) => ENTITIES[entity] ?? entity).replace(/\s+/g, " ").trim();

const server = await serveDist(dist);
const expectedH1 = new Map();
let browser;
try {
  // 1. HTML sin JS: 200 y un H1 por ruta indexable.
  for (const path of SITE_PATHS) {
    const response = await fetch(server.url + path);
    const h1s = (await response.text()).match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? [];
    check(response.status === 200, path, `responde ${response.status}`);
    check(h1s.length === 1 && text(h1s[0]), path, `el HTML sin JS trae ${h1s.length} H1`);
    if (h1s[0]) expectedH1.set(path, text(h1s[0]));
  }

  // 2. Navegación con React Router: mismo H1 que el prerender y sin errores de consola ni de hidratación.
  browser = await chromium.launch({ channel: process.env.SMOKE_BROWSER ?? "chrome" });
  const page = await browser.newPage();
  const local = (url) => !url || url.startsWith(server.url);
  let expect404 = false;
  page.on("console", (message) => {
    // Chrome anota la propia respuesta 404 del paso 3 como error de consola; esa es la esperada.
    if (expect404 && /status of 404/.test(message.text())) return;
    if (message.type() === "error" && local(message.location().url)) errors.push(`consola: ${message.text().slice(0, 200)}`);
    if (/hydrat/i.test(message.text())) errors.push(`hidratación: ${message.text().slice(0, 200)}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message.slice(0, 200)}`));
  // Seguimiento, fuentes y demás terceros fuera: el resultado no depende de la red.
  await page.route((url) => !local(url.href), (route) => route.abort());
  await page.goto(`${server.url}/`, { waitUntil: "networkidle" });
  for (const path of config.smoke.navigation) {
    await page.locator(`a[href="${path}"]`).first().click();
    await page.waitForURL(server.url + path);
    // React Router 7 renderiza la navegación en una transición: la URL cambia antes que el contenido.
    const h1Text = () => document.querySelector("h1")?.innerText.replace(/\s+/g, " ").trim();
    await page.waitForFunction((expected) => document.querySelector("h1")?.innerText.replace(/\s+/g, " ").trim() === expected,
      expectedH1.get(path), { timeout: 5000 }).catch(() => {});
    const h1 = await page.evaluate(h1Text);
    check(h1 === expectedH1.get(path), path, `tras navegar el H1 es "${h1}", el prerender dice "${expectedH1.get(path)}"`);
  }

  // 3. La 404: código 404 y la página renderiza.
  expect404 = true;
  const missing = `/esto-no-existe-smoke-${Date.now()}`;
  const response = await page.goto(server.url + missing, { waitUntil: "networkidle" });
  check(response.status() === 404, missing, `responde ${response.status()}`);
  check(await page.locator("h1").count() === 1, missing, "la página 404 no renderiza su H1");
} finally {
  await browser?.close();
  server.close();
}

if (errors.length) {
  process.stderr.write(`${errors.map((error) => `✗ ${error}`).join("\n")}\n\nSmoke local: ${errors.length} error(es) en ${dist}.\n`);
  process.exit(1);
}
process.stdout.write(`Smoke local: ${SITE_PATHS.length} rutas con 200 y un H1, navegación por ${config.smoke.navigation.length} rutas sin errores, 404 correcta.\n`);
