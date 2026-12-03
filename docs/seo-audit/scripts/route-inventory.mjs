// B2: inventario de rutas a partir de 7 fuentes: React Router (App.jsx), seo.js (SITE_PATHS),
// salida del prerender (dist), sitemap local y de producción, enlaces internos del DOM
// renderizado y respuestas de producción.
// Uso (desde la raíz del repo, después de compare-render.mjs y http-checks.sh):
//   node docs/seo-audit/scripts/route-inventory.mjs [origen]
// Salida: data/route-inventory.csv
import { access, readFile, writeFile } from "node:fs/promises";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const ROOT = new URL("../../../", import.meta.url);
const AUDIT = new URL("../", import.meta.url);
const read = (url) => readFile(url, "utf8");
const exists = (url) => access(url).then(() => true, () => false);

const appRoutes = [...(await read(new URL("src/App.jsx", ROOT))).matchAll(/path="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== "*");
const { SITE_PATHS } = await import(new URL("dist-ssr/entry-server.js", ROOT));
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const sitemapLocal = locs(await read(new URL("dist/sitemap.xml", ROOT)));
const sitemapProd = locs(await read(new URL("evidence/http/sitemap.body.txt", AUDIT)));
const results = JSON.parse(await read(new URL("evidence/playwright/render-results.json", AUDIT)));

// Grafo de enlaces internos del DOM renderizado (vista C) de las páginas oficiales.
const FILES = /\.(jpe?g|png|webp|gif|avif|svg|ico|pdf|xml|txt|js|css)$/i;
const graph = new Map();
const discovered = new Set();
for (const path of SITE_PATHS) {
  const targets = new Set();
  for (const { href } of results[path].C.data.links) {
    if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    const url = new URL(href, ORIGIN + path);
    if (url.origin !== ORIGIN || FILES.test(url.pathname)) continue;
    const key = url.pathname + url.search;
    discovered.add(key);
    if (url.pathname !== path) targets.add(url.pathname);
  }
  graph.set(path, targets);
}
const inlinks = (target) => [...graph].filter(([, targets]) => targets.has(target)).length;
const depth = new Map([["/", 0]]);
for (const queue = ["/"]; queue.length;) {
  const from = queue.shift();
  for (const to of graph.get(from) ?? []) if (!depth.has(to)) { depth.set(to, depth.get(from) + 1); queue.push(to); }
}

const types = (jsonld) => [...new Set(jsonld.flatMap(function walk(node) {
  if (Array.isArray(node)) return node.flatMap(walk);
  if (!node || typeof node !== "object") return [];
  const own = node["@type"] ? [node["@type"]].flat() : [];
  return [...own, ...Object.values(node).flatMap(walk)];
}))].join(" ");

const urls = [...new Set([...appRoutes, ...SITE_PATHS, ...sitemapLocal, ...sitemapProd, ...discovered, ...Object.keys(results)])];
const rows = [];
for (const url of urls) {
  const result = results[url];
  const view = result?.C?.data ?? result?.B?.data;
  const pathOnly = url.split("?")[0];
  const distFile = new URL(`dist/${pathOnly === "/" ? "" : `${pathOnly.slice(1)}/`}index.html`, ROOT);
  const inSitemap = [sitemapLocal.includes(url) && "local", sitemapProd.includes(url) && "producción"].filter(Boolean).join("+") || "no";
  const status = result?.B?.status ?? "";
  const robots = view?.robots.join(" / ") ?? "";
  const canonical = view?.canonical.join(" / ") ?? "";
  const selfCanonical = canonical === new URL(pathOnly, ORIGIN).href;
  const indexable = status === 200 && !/noindex/.test(robots) && !result?.B?.xRobotsTag && selfCanonical && !url.includes("?");
  const problems = [];
  if (!appRoutes.includes(pathOnly) && url !== "/index") problems.push("sin ruta en React Router");
  if (status === 200 && /noindex/.test(robots)) problems.push("200 con noindex tras JS");
  if (result?.C && result.B?.data.robots.join() !== result.C.data.robots.join()) problems.push("robots cambia tras hidratar");
  if (result?.C?.console.some((line) => line.includes("#418"))) problems.push("error de hidratación React #418");
  if (url.includes("?") && result?.C && result.B?.data.mainTextHash !== result.C.data.mainTextHash) problems.push("contenido distinto solo tras JS; canonical a la URL sin parámetros");
  if (SITE_PATHS.includes(url) && inSitemap !== "local+producción") problems.push("falta en algún sitemap");
  rows.push({
    url,
    en_app_router: appRoutes.includes(pathOnly),
    en_seo_js: SITE_PATHS.includes(pathOnly),
    prerenderizada: SITE_PATHS.includes(pathOnly),
    en_sitemap: inSitemap,
    html_en_dist: await exists(distFile),
    enlazada_internamente: discovered.has(url),
    status_produccion: status,
    status_final_tras_redirect: !result ? "" : result.B.finalUrl === ORIGIN + url ? status : `${status} en ${result.B.finalUrl}`,
    canonical_declarado: canonical,
    title: view?.title ?? "",
    meta_description: view?.description.join(" / ") ?? "",
    h1: view?.h1.join(" / ") ?? "",
    meta_robots: robots,
    x_robots_tag: result?.B?.xRobotsTag ?? "",
    json_ld_tipos: view ? types(view.jsonld) : "",
    inlinks_internos: SITE_PATHS.includes(url) ? inlinks(url) : "",
    profundidad_clics: depth.get(url) ?? "",
    indexable_tecnicamente: result ? indexable : "",
    problemas: problems.join("; "),
  });
}

const header = Object.keys(rows[0]);
const cell = (value) => `"${String(value).replace(/"/g, '""')}"`;
const csv = [header.join(","), ...rows.map((row) => header.map((key) => cell(row[key])).join(","))].join("\n");
await writeFile(new URL("data/route-inventory.csv", AUDIT), `${csv.replace(/(categoria=)[\w-]+/g, "$1<ID-DRIVE>")}\n`);
process.stdout.write(`${rows.length} URLs. Indexables: ${rows.filter((r) => r.indexable_tecnicamente === true).length}. Con problemas: ${rows.filter((r) => r.problemas).length}.\n`);
