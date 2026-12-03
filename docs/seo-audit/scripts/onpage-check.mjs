// B5: on-page técnico sobre el DOM renderizado (vista C de compare-render.mjs).
// Uso: node docs/seo-audit/scripts/onpage-check.mjs [--externos]
//   --externos: además comprueba cada enlace externo único (1 solicitud por segundo).
// Salida: evidence/playwright/onpage-report.json y resumen en consola.
import { readFile, writeFile } from "node:fs/promises";

const AUDIT = new URL("../", import.meta.url);
const ORIGIN = "https://psicomarcelazamora.com";
const results = JSON.parse(await readFile(new URL("evidence/playwright/render-results.json", AUDIT), "utf8"));
const pages = Object.entries(results).filter(([, entry]) => entry.official).map(([path, entry]) => [path, entry.C.data]);
const GENERIC = /^(aqu[ií]|clic aqu[ií]|haz clic|ver m[aá]s|leer m[aá]s|m[aá]s|m[aá]s informaci[oó]n|link|enlace|este enlace|click)$/i;

const report = { titles: {}, descriptions: {}, h1: {}, headingJumps: {}, head: {}, images: [], genericAnchors: [], emptyAnchors: [], internalBroken: [], external: {} };
const seen = (map, key, path) => (map[key] ??= []).push(path);
for (const [path, d] of pages) {
  seen(report.titles, d.title, path);
  seen(report.descriptions, d.description.join(" | "), path);
  report.h1[path] = d.h1.length;
  // Saltos de nivel: h2 -> h4 sin h3 intermedio, o un h3 antes de cualquier h2.
  const levels = d.headings.map((h) => Number(h[1]));
  const jumps = levels.flatMap((level, i) => (i && level > levels[i - 1] + 1 ? [`${d.headings[i - 1].slice(0, 40)} -> ${d.headings[i].slice(0, 40)}`] : []));
  if (jumps.length) report.headingJumps[path] = jumps;
  report.head[path] = {
    lang: d.lang, charset: d.charset, viewport: d.viewport, titleTags: d.titleTags,
    ogImage: d.og["og:image"], ogImageSize: `${d.og["og:image:width"]}x${d.og["og:image:height"]}`,
    twitterCard: d.twitter["twitter:card"], icons: d.icons.length,
  };
  for (const image of d.images) {
    // Los SVG embebidos se resumen: el URI completo no aporta a la evidencia.
    const src = image.src?.startsWith("data:") ? `${image.src.slice(0, 22)}… (${image.src.length} car.) alt="${image.alt}"` : image.src;
    if (!report.images.some((i) => i.src === src)) report.images.push({ ...image, src, firstSeenOn: path });
  }
  for (const link of d.links) {
    if (!link.href) continue;
    const url = new URL(link.href, ORIGIN + path);
    if (!link.text.trim()) report.emptyAnchors.push({ path, href: link.href });
    else if (GENERIC.test(link.text.trim())) report.genericAnchors.push({ path, href: link.href, text: link.text });
    if (url.origin === ORIGIN) {
      const isFile = /\.\w{2,5}$/.test(url.pathname);
      if (!isFile && !(url.pathname in results && results[url.pathname].official)) report.internalBroken.push({ path, href: link.href });
    } else if (/^https?:$/.test(url.protocol)) {
      (report.external[url.href] ??= new Set()).add(path);
    }
  }
}
report.duplicateTitles = Object.fromEntries(Object.entries(report.titles).filter(([, list]) => list.length > 1));
report.duplicateDescriptions = Object.fromEntries(Object.entries(report.descriptions).filter(([, list]) => list.length > 1));
report.missingTitleOrDescription = pages.filter(([, d]) => !d.title || !d.description[0]).map(([path]) => path);
report.h1NotOne = Object.fromEntries(Object.entries(report.h1).filter(([, count]) => count !== 1));
report.imagesWithoutAlt = report.images.filter((i) => i.alt === null);
report.imagesEmptyAlt = report.images.filter((i) => i.alt === "");
report.imagesWithoutDimensions = report.images.filter((i) => !i.width || !i.height).map((i) => i.src);

if (process.argv.includes("--externos")) {
  for (const href of Object.keys(report.external)) {
    try {
      const response = await fetch(href, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (seo-audit link check)" }, signal: AbortSignal.timeout(20000) });
      report.external[href] = { pages: [...report.external[href]], status: response.status, final: response.url.slice(0, 120) };
    } catch (error) {
      report.external[href] = { pages: [...report.external[href]], status: "error", final: String(error.cause?.code ?? error.message) };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
} else {
  for (const href of Object.keys(report.external)) report.external[href] = { pages: [...report.external[href]], status: "NOT TESTED" };
}

delete report.titles; delete report.descriptions;
await writeFile(new URL("evidence/playwright/onpage-report.json", AUDIT), `${JSON.stringify(report, null, 1)}\n`);
const external = Object.values(report.external);
process.stdout.write([
  `Páginas: ${pages.length}`,
  `Títulos duplicados: ${Object.keys(report.duplicateTitles).length} · descripciones duplicadas: ${Object.keys(report.duplicateDescriptions).length} · sin título/descr.: ${report.missingTitleOrDescription.length}`,
  `Páginas con H1 != 1: ${Object.keys(report.h1NotOne).length} · con saltos de encabezado: ${Object.keys(report.headingJumps).length}`,
  `Imágenes únicas: ${report.images.length} · sin alt: ${report.imagesWithoutAlt.length} · alt vacío: ${report.imagesEmptyAlt.length} · sin width/height: ${report.imagesWithoutDimensions.length}`,
  `Anclas genéricas: ${report.genericAnchors.length} · anclas sin texto: ${report.emptyAnchors.length} · enlaces internos rotos: ${report.internalBroken.length}`,
  `Externos únicos: ${external.length} · no 2xx: ${external.filter((e) => typeof e.status !== "number" || e.status >= 300).length}`,
  "",
].join("\n"));
