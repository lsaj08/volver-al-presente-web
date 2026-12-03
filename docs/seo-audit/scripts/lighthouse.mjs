// B7: Lighthouse contra producción, 3 corridas móviles y 3 de escritorio por ruta
// representativa, y medianas en data/performance-baseline.json (base de la Sesión 4).
// Uso: SEO_TOOLS_DIR=<carpeta con lighthouse> node docs/seo-audit/scripts/lighthouse.mjs [origen]
// Si un JSON ya existe no se repite la corrida: así se puede retomar o solo recalcular medianas.
// Usa el Chrome instalado. No bloquea terceros: mide la página como la recibe un visitante.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const ROUTES = ["/", "/terapia-ansiedad", "/sobre-mi", "/contacto", "/psi-cositas"];
const FORM_FACTORS = ["mobile", "desktop"];
const RUNS = 3;
const AUDIT = new URL("../", import.meta.url);
const cli = join(process.env.SEO_TOOLS_DIR ?? "", "node_modules/lighthouse/cli/index.js");
const name = (path) => (path === "/" ? "home" : path.slice(1));
const file = (path, ff, run) => fileURLToPath(new URL(`evidence/lighthouse/${name(path)}-${ff}-${run}.json`, AUDIT));
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
// Cada informe se redacta al escribirse: las fotos de Psicositas llevan el ID del archivo en Drive.
const redact = (text) => text
  .replace(/(psi-cositas-images\/)[\w-]+-(\d+)((?:-thumb)?\.\w+)/g, "$1<ID-DRIVE>-$2$3")
  .replace(/(categoria=)[\w-]+/g, "$1<ID-DRIVE>")
  .replace(/key=AIza[\w-]{35}/g, "key=<CLAVE-API>");

for (const path of ROUTES) for (const ff of FORM_FACTORS) for (let run = 1; run <= RUNS; run++) {
  if (existsSync(file(path, ff, run))) continue;
  execFileSync(process.execPath, [
    cli, ORIGIN + path, "--output=json", `--output-path=${file(path, ff, run)}`, "--quiet",
    "--chrome-flags=--headless=new",
    "--skip-audits=full-page-screenshot,screenshot-thumbnails,final-screenshot",
    ...(ff === "desktop" ? ["--preset=desktop"] : []),
  ], { stdio: "inherit" });
  await writeFile(file(path, ff, run), redact(await readFile(file(path, ff, run), "utf8")));
  process.stdout.write(`listo ${name(path)} ${ff} ${run}\n`);
  await new Promise((resolve) => setTimeout(resolve, 3000));
}

const METRICS = {
  fcp: "first-contentful-paint", lcp: "largest-contentful-paint", tbt: "total-blocking-time",
  cls: "cumulative-layout-shift", si: "speed-index", ttfb: "server-response-time",
};
const baseline = { origin: ORIGIN, generatedAt: new Date().toISOString(), runsPerCase: RUNS, note: "Medianas de laboratorio (Lighthouse). No son datos de campo.", routes: {} };
for (const path of ROUTES) for (const ff of FORM_FACTORS) {
  const reports = [];
  for (let run = 1; run <= RUNS; run++) reports.push(JSON.parse(await readFile(file(path, ff, run), "utf8")));
  const values = (read) => reports.map(read).filter((value) => typeof value === "number");
  const entry = { lighthouseVersion: reports[0].lighthouseVersion };
  for (const category of ["performance", "accessibility", "best-practices", "seo"]) {
    entry[`score_${category}`] = median(values((r) => r.categories[category]?.score));
  }
  for (const [key, id] of Object.entries(METRICS)) entry[key] = median(values((r) => r.audits[id]?.numericValue));
  // Corrida mediana por LCP: de ahí salen el elemento LCP, los pesos y los diagnósticos.
  const lcpMedian = median(values((r) => r.audits["largest-contentful-paint"].numericValue));
  const report = reports.find((r) => r.audits["largest-contentful-paint"].numericValue === lcpMedian);
  // Lighthouse 13 movió el elemento LCP al insight lcp-breakdown; el audit anterior queda de respaldo.
  const breakdown = report.audits["lcp-breakdown-insight"]?.details?.items ?? [];
  const lcpElement = breakdown.find((item) => item.type === "node")
    ?? report.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node;
  entry.lcpElement = lcpElement ? `${lcpElement.selector} — ${lcpElement.snippet}`.slice(0, 220) : null;
  entry.lcpBreakdownMs = Object.fromEntries((breakdown.find((item) => item.type === "table")?.items ?? []).map((i) => [i.subpart, Math.round(i.duration)]));
  const discovery = report.audits["lcp-discovery-insight"]?.details?.items?.find((item) => item.type === "checklist")?.items ?? {};
  entry.lcpDiscovery = Object.fromEntries(Object.entries(discovery).map(([key, value]) => [key, value.value]));
  const requests = report.audits["network-requests"]?.details?.items ?? [];
  const bytes = {};
  for (const { resourceType = "Other", transferSize = 0 } of requests) bytes[resourceType] = (bytes[resourceType] ?? 0) + transferSize;
  entry.transferBytesByType = bytes;
  entry.requests = requests.length;
  entry.protocols = [...new Set(requests.map((r) => r.protocol).filter(Boolean))];
  entry.thirdPartyHosts = [...new Set(requests.map((r) => new URL(r.url).host).filter((host) => host !== new URL(ORIGIN).host))];
  entry.failingAudits = Object.values(report.audits)
    .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== "informative" && a.scoreDisplayMode !== "notApplicable")
    .map((a) => `${a.id}${a.displayValue ? ` (${a.displayValue})` : ""}`);
  // Recursos concretos detrás de los diagnósticos con más peso (base para la Sesión 4).
  entry.diagnosticItems = Object.fromEntries(["render-blocking-insight", "unused-javascript", "unminified-javascript", "image-delivery-insight", "cache-insight"]
    .map((id) => [id, (report.audits[id]?.details?.items ?? []).filter((i) => i.url).map((i) =>
      `${i.url.slice(0, 100)} · ${i.totalBytes ?? "?"} B${i.wastedMs ? ` · ${Math.round(i.wastedMs)} ms` : ""}${i.wastedBytes ? ` · ahorro ${i.wastedBytes} B` : ""}`)]));
  baseline.routes[`${path} ${ff}`] = entry;
}
// Conserva los datos de campo que añade psi-field-data.mjs, si ya existían.
const baselineFile = new URL("data/performance-baseline.json", AUDIT);
if (existsSync(baselineFile)) baseline.fieldData = JSON.parse(await readFile(baselineFile, "utf8")).fieldData;
await writeFile(baselineFile, `${JSON.stringify(baseline, null, 2)}\n`);
process.stdout.write("Medianas escritas en data/performance-baseline.json\n");
