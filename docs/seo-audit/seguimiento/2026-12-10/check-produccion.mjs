// Sesión 6 (V1 y V2): verificación de solo lectura contra producción. Una solicitud por segundo.
// Compara cada ruta con data/route-inventory.csv y escribe todo en esta carpeta.
// Uso (desde la raíz del repo): node docs/seo-audit/seguimiento/2026-12-10/check-produccion.mjs
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const ORIGIN = "https://psicomarcelazamora.com";
const HOST = "psicomarcelazamora.com";
const AZURE = "witty-moss-0f5d2d410.1.azurestaticapps.net";
const PREVIEW = "witty-moss-0f5d2d410-7.eastus2.1.azurestaticapps.net";
const HERE = new URL("./", import.meta.url);
const AUDIT = new URL("../../", import.meta.url);
const UA = "Mozilla/5.0 (seo-audit sesion 6)";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const hash = (value) => createHash("sha256").update(value).digest("hex").slice(0, 16);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/<!-- -->/g, "");
const redact = (s) => s.replace(/(psi-cositas-images\/)[\w-]+-(\d+)/g, "$1<ID-DRIVE>-$2").replace(/(categoria=)[\w-]+/g, "$1<ID-DRIVE>");

async function get(url, redirect = "follow") {
  try {
    const r = await fetch(url, { redirect, headers: { "user-agent": UA } });
    const body = redirect === "follow" ? await r.text() : "";
    return { status: r.status, url: r.url, location: r.headers.get("location"), xRobots: r.headers.get("x-robots-tag") ?? "", body };
  } catch (error) {
    return { status: 0, error: String(error.cause?.code ?? error.message), body: "" };
  } finally {
    await sleep(1000);
  }
}

// Cadena de redirecciones paso a paso (fetch no expone los saltos intermedios).
async function chain(url) {
  const steps = [];
  for (let i = 0; i < 5; i++) {
    const r = await get(url, "manual");
    steps.push(`${r.status}${r.error ? ` ${r.error}` : ""} ${url}`);
    if (!r.location) break;
    url = new URL(r.location, url).href;
  }
  return steps;
}

const types = (blocks) => {
  const out = new Set();
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== "object") return;
    for (const t of [node["@type"] ?? []].flat()) out.add(t);
    Object.values(node).forEach(walk);
  };
  blocks.forEach(walk);
  return [...out].sort().join(" ");
};

function parse(html) {
  const meta = (name) => decode(html.match(new RegExp(`<meta[^>]*name="${name}"[^>]*content="([^"]*)"`))?.[1] ?? "");
  const jsonld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return { "@type": "JSON-INVALIDO" }; } });
  return {
    title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "",
    meta_description: meta("description"),
    meta_robots: meta("robots"),
    h1: decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "").replace(/<[^>]+>/g, "")).trim(),
    json_ld_tipos: types(jsonld),
    links: [...new Set([...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]))],
  };
}

// CSV con todos los campos entre comillas.
const csv = (await readFile(new URL("data/route-inventory.csv", AUDIT), "utf8")).trim().split(/\r?\n/).map((line) => [...line.matchAll(/"((?:[^"]|"")*)"|([^,]+)/g)].map((m) => (m[1] ?? m[2]).replace(/""/g, '"')));
const [header, ...rows] = csv;
const baseline = new Map(rows.map((row) => [row[0], Object.fromEntries(header.map((h, i) => [h, row[i]]))]));

const NEW = ["/terapia-en-linea", "/recursos/limites-sin-culpa", "/recursos/relacion-con-la-comida", "/recursos/primera-sesion", "/recursos/imagen-corporal-positiva", "/recursos/ansiedad-cuando-pedir-ayuda"];
const robots = await get(`${ORIGIN}/robots.txt`);
const sitemap = await get(`${ORIGIN}/sitemap.xml`);
const sitemapPaths = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const routes = [...new Set([...baseline.keys(), ...sitemapPaths, ...NEW])].filter((p) => !p.includes("%3CID-DRIVE%3E") && p !== "/esto-no-existe-12345");

const pages = {};
for (const path of routes) {
  const r = await get(ORIGIN + path);
  pages[path] = { status: r.status, final: r.url, x_robots_tag: r.xRobots, ...parse(r.body) };
}

// V2: diferencias contra el inventario guardado (solo los campos que cambiaron).
const FIELDS = ["status_final_tras_redirect", "canonical_declarado", "title", "meta_description", "h1", "meta_robots", "x_robots_tag", "json_ld_tipos"];
const now = (p) => ({ status_final_tras_redirect: String(p.status), canonical_declarado: p.canonical, title: p.title, meta_description: p.meta_description, h1: p.h1, meta_robots: p.meta_robots, x_robots_tag: p.x_robots_tag, json_ld_tipos: p.json_ld_tipos });
const diffs = [];
for (const [path, page] of Object.entries(pages)) {
  const before = baseline.get(path);
  if (!before) { diffs.push({ path, campo: "ruta", antes: "(no estaba en el inventario)", ahora: `${page.status} ${page.meta_robots}` }); continue; }
  const sortTypes = (s) => s.split(" ").filter(Boolean).sort().join(" ");
  for (const field of FIELDS) {
    const a = field === "json_ld_tipos" ? sortTypes(before[field]) : before[field];
    const b = now(page)[field];
    if (a !== b) diffs.push({ path, campo: field, antes: a, ahora: b });
  }
}

// V1: criterios de IMP-022 e IMP-027 en cada página nueva.
const inlinks = (target) => Object.entries(pages).filter(([path, p]) => path !== target && p.links.includes(target)).map(([path]) => path);
const v1 = NEW.map((path) => {
  const p = pages[path];
  const checks = {
    status200: p.status === 200,
    noindexFollow: /noindex/.test(p.meta_robots) && /follow/.test(p.meta_robots),
    canonicalPropio: p.canonical === ORIGIN + path,
    h1: p.h1.length > 0,
    jsonLd: path.startsWith("/recursos/") ? /\bArticle\b/.test(p.json_ld_tipos) && /BreadcrumbList/.test(p.json_ld_tipos) : p.json_ld_tipos.length > 0,
    enlazadaDesde: inlinks(path).length > 0,
  };
  return { path, resultado: Object.values(checks).every(Boolean) ? "PASS" : "FAIL", checks, h1: p.h1, title: p.title, enSitemap: sitemapPaths.includes(path), enlacesEntrantes: inlinks(path) };
});

// V2: 404, redirecciones, robots y sitemap, Azure y previews.
const notFound = await get(`${ORIGIN}/no-existe-2026-12-10`);
const redirects = {};
for (const url of [`http://${HOST}/`, `http://www.${HOST}/`, `https://www.${HOST}/`, `https://www.${HOST}/sobre-mi`, `http://www.${HOST}/sobre-mi`]) redirects[url] = await chain(url);
const azureRoot = await get(`https://${AZURE}/`);
const azureRobots = await get(`https://${AZURE}/robots.txt`);
const preview = await get(`https://${PREVIEW}/`);
const indexable = (p) => p.status === 200 && !/noindex/.test(p.meta_robots + p.x_robots_tag);

// Psicositas: mismo cálculo que scripts/psicositas-check.mjs, sin guardar IDs de Drive.
const IMAGE = /\/psi-cositas-images\/([\w-]+)-(\d+)((?:-thumb)?\.\w+)/g;
const psiHtml = (await get(`${ORIGIN}/psi-cositas`)).body;
// Solo las <img> del catálogo: desde IMP-005 hay además 3 <link rel="preload"> de las primeras fotos.
const imgTags = (psiHtml.match(/<img[^>]*psiCatalog__image[^>]*>/g) ?? []).join("\n");
const thumbs = [...imgTags.matchAll(IMAGE)].filter((m) => m[3].startsWith("-thumb"));
const preloads = (psiHtml.match(/<link rel="preload" as="image" href="\/psi-cositas-images/g) ?? []).length;
const bundlePath = psiHtml.match(/src="(\/assets\/index-[\w-]+\.js)"/)?.[1];
const bundle = bundlePath ? (await get(ORIGIN + bundlePath)).body : "";
const history = JSON.parse(await readFile(new URL("evidence/logs/psicositas-check.json", AUDIT), "utf8"));
const prev = history.at(-1);
const psicositas = {
  anterior: { at: prev.at, thumbnails: prev.page.thumbnailsInStaticHtml, hash: prev.page.thumbnailListHash, bundleImages: prev.bundle.uniqueImageUrls, manifestItems: prev.bundle.manifestItems },
  ahora: {
    thumbnails: thumbs.length,
    preloads,
    hash: hash(thumbs.map((m) => m[0]).join("\n")),
    bundle: bundlePath,
    bundleImages: new Set([...bundle.matchAll(IMAGE)].map((m) => m[0])).size,
    manifestItems: [...bundle.matchAll(/\{[^{}]*psi-cositas-images[^{}]*\}/g)].length,
  },
};

const report = {
  at: new Date().toISOString(),
  v1,
  v2: {
    rutasRevisadas: routes.length,
    diferencias: diffs,
    noExiste: { status: notFound.status, robots: parse(notFound.body).meta_robots },
    redirecciones: redirects,
    robotsTxt: { status: robots.status, body: robots.body.trim() },
    sitemap: {
      status: sitemap.status,
      urls: sitemapPaths.length,
      noindexEnSitemap: sitemapPaths.filter((p) => pages[p] && !indexable(pages[p])),
      indexablesFueraDelSitemap: Object.entries(pages).filter(([p, page]) => indexable(page) && !p.includes("?") && page.final === ORIGIN + p && page.canonical === ORIGIN + p && !sitemapPaths.includes(p)).map(([p]) => p),
      lastmod: [...new Set([...sitemap.body.matchAll(/<lastmod>([^<]+)/g)].map((m) => m[1]))],
    },
    azure: {
      raiz: { status: azureRoot.status, final: azureRoot.url, xRobots: azureRoot.xRobots, metaRobots: parse(azureRoot.body).meta_robots },
      robotsTxt: { status: azureRobots.status, body: azureRobots.body.trim().slice(0, 300) },
      previewPr7: { status: preview.status, error: preview.error ?? null, xRobots: preview.xRobots ?? "" },
    },
    psicositas,
  },
  paginas: Object.fromEntries(Object.entries(pages).map(([p, { links, ...rest }]) => [p, rest])),
};
await writeFile(new URL("produccion.json", HERE), `${redact(JSON.stringify(report, null, 1))}\n`);

console.log("V1");
for (const r of v1) console.log(`  ${r.resultado} ${r.path}`, Object.entries(r.checks).filter(([, ok]) => !ok).map(([k]) => k).join(" ") || "", `sitemap=${r.enSitemap}`, `entrantes=${r.enlacesEntrantes.join(",")}`);
console.log(`V2 rutas=${routes.length} diferencias=${diffs.length} 404=${notFound.status} sitemap=${sitemapPaths.length}`);
console.log(`  noindex en sitemap: ${report.v2.sitemap.noindexEnSitemap.join(" ") || "ninguna"}`);
console.log(`  indexables fuera del sitemap: ${report.v2.sitemap.indexablesFueraDelSitemap.join(" ") || "ninguna"}`);
for (const [url, steps] of Object.entries(redirects)) console.log(`  ${url}: ${steps.join(" -> ")}`);
console.log(`  azure: ${JSON.stringify(report.v2.azure.raiz)} preview: ${JSON.stringify(report.v2.azure.previewPr7)}`);
console.log(`  psicositas: ${JSON.stringify(psicositas)}`);
for (const d of diffs) console.log(`  DIFF ${d.path} ${d.campo}: «${redact(d.antes)}» -> «${redact(d.ahora)}»`);
