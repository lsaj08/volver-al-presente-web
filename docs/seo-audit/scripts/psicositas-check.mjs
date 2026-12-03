// B8: Psicositas en producción, sin ejecutar el sync. Descarga /psi-cositas, el sitemap y el
// bundle JS (3 solicitudes, 1 por segundo) y responde qué llega en el HTML estático, qué solo
// existe tras JS y qué metadatos de Drive quedan públicos. Los IDs de Drive no se guardan: se
// reemplazan por <ID-DRIVE> y la lista de URLs se resume con un hash para comparar corridas.
// Uso: node docs/seo-audit/scripts/psicositas-check.mjs [origen]
// Salida: evidence/logs/psicositas-check.json (se acumula una entrada por corrida).
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const OUT = new URL("../evidence/logs/psicositas-check.json", import.meta.url);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const hash = (value) => createHash("sha256").update(value).digest("hex").slice(0, 16);
const IMAGE = /\/psi-cositas-images\/([\w-]+)-(\d+)((?:-thumb)?\.\w+)/g;

async function get(path) {
  const response = await fetch(new URL(path, ORIGIN), { headers: { "user-agent": "Mozilla/5.0 (seo-audit psicositas check)" } });
  const body = await response.text();
  await sleep(1000);
  return { status: response.status, etag: response.headers.get("etag"), lastModified: response.headers.get("last-modified"), body };
}

const page = await get("/psi-cositas");
const sitemap = await get("/sitemap.xml");
const bundlePath = page.body.match(/src="(\/assets\/index-[\w-]+\.js)"/)?.[1];
const bundle = bundlePath ? await get(bundlePath) : null;

const html = page.body;
const thumbs = [...html.matchAll(IMAGE)].filter((m) => m[3].startsWith("-thumb"));
const alts = [...html.matchAll(/<img[^>]*class="[^"]*psiCatalog__image[^"]*"[^>]*alt="([^"]*)"/g)].map((m) => m[1]);
const bundleImages = bundle ? [...new Set([...bundle.body.matchAll(IMAGE)].map((m) => m[0]))] : [];
// Campos de cada ítem del manifiesto tal como quedan en el bundle (objeto literal o JSON).
const items = bundle ? [...bundle.body.matchAll(/\{[^{}]*psi-cositas-images[^{}]*\}/g)].map((m) => m[0]) : [];
const itemSample = items[0] ?? "";
const run = {
  at: new Date().toISOString(),
  page: {
    status: page.status, etag: page.etag, lastModified: page.lastModified,
    articlesInStaticHtml: (html.match(/class="card resourceCard"/g) ?? []).length,
    thumbnailsInStaticHtml: thumbs.length,
    thumbnailListHash: hash(thumbs.map((m) => m[0]).join("\n")),
    versionsInStaticHtml: thumbs.map((m) => m[2]),
    lazyImages: (html.match(/<img[^>]*psiCatalog__image[^>]*loading="lazy"/g) ?? []).length,
    imagesWithDimensions: (html.match(/<img[^>]*psiCatalog__image[^>]*\bwidth="/g) ?? []).length,
    genericAlts: alts.filter((alt) => /^Abrir foto de Psicositas \d+ en una pestaña nueva$/.test(alt)).length,
    namedAlts: alts.filter((alt) => !/^Abrir foto de Psicositas \d+ en una pestaña nueva$/.test(alt)).length,
    paginationText: html.replaceAll("<!-- -->", "").match(/Página \d+ de \d+/)?.[0] ?? null, // React separa los textos con <!-- -->
    nextPageLinkInStaticHtml: /href="[^"]*\?pagina=2[^"]*"/.test(html),
    categoryLinksInStaticHtml: (html.match(/href="[^"]*\?pagina=1&amp;categoria=[\w-]+/g) ?? []).length,
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? null,
  },
  sitemap: {
    status: sitemap.status, etag: sitemap.etag, lastModified: sitemap.lastModified,
    lastmodValues: [...new Set([...sitemap.body.matchAll(/<lastmod>([^<]+)/g)].map((m) => m[1]))],
    urls: (sitemap.body.match(/<loc>/g) ?? []).length,
  },
  bundle: bundle && {
    path: bundlePath, status: bundle.status, bytes: bundle.body.length,
    uniqueImageUrls: bundleImages.length,
    itemFields: [...new Set([...itemSample.matchAll(/"?(\w+)"?\s*:/g)].map((m) => m[1]))],
    categoryIdsPublished: (bundle.body.match(/categoryId/g) ?? []).length > 0,
    driveMetadata: {
      fileIdsInImageNames: bundleImages.length > 0,
      emailsInItems: items.filter((item) => /[\w.+-]+@[\w-]+\.\w+/.test(item)).length,
      ownersOrLinks: items.some((item) => /webViewLink|webContentLink|owners|lastModifyingUser|emailAddress/.test(item)),
      manifestItems: items.length,
    },
  },
};
const history = existsSync(OUT) ? JSON.parse(await readFile(OUT, "utf8")) : [];
history.push(run);
await writeFile(OUT, `${JSON.stringify(history, null, 1)}\n`);
const previous = history.at(-2);
process.stdout.write([
  `/psi-cositas ${run.page.status} · artículos en HTML estático: ${run.page.articlesInStaticHtml} · ${run.page.paginationText} · lazy: ${run.page.lazyImages} · con width: ${run.page.imagesWithDimensions}`,
  `alt genéricos: ${run.page.genericAlts} · con nombre: ${run.page.namedAlts} · enlace a página 2 en HTML: ${run.page.nextPageLinkInStaticHtml} · filtros: ${run.page.categoryLinksInStaticHtml} · canonical: ${run.page.canonical}`,
  `sitemap: ${run.sitemap.urls} URLs · lastmod: ${run.sitemap.lastmodValues.join(", ")} · ETag ${run.sitemap.etag} · Last-Modified ${run.sitemap.lastModified}`,
  `bundle ${run.bundle?.path}: ${run.bundle?.uniqueImageUrls} URLs de imagen · campos por ítem: ${run.bundle?.itemFields.join(", ")} · ítems: ${run.bundle?.driveMetadata.manifestItems} · correos en ítems: ${run.bundle?.driveMetadata.emailsInItems} · owners/enlaces de Drive: ${run.bundle?.driveMetadata.ownersOrLinks}`,
  previous ? `vs. corrida anterior (${previous.at}): lista de miniaturas ${previous.page.thumbnailListHash === run.page.thumbnailListHash ? "IGUAL" : "DISTINTA"} · ETag ${previous.page.etag === run.page.etag ? "igual" : "distinto"} · lastmod ${previous.sitemap.lastmodValues.join() === run.sitemap.lastmodValues.join() ? "igual" : "distinto"}` : "primera corrida: sin comparación",
  "",
].join("\n"));
