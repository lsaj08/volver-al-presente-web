// Sesión 6 (V3): Lighthouse móvil, 3 corridas por ruta representativa, contra producción.
// Compara las medianas con data/performance-baseline.json. Los informes completos quedan fuera
// del repo (LH_OUT); aquí solo se guarda el resumen lighthouse-movil.json.
// Uso: SEO_TOOLS_DIR=<carpeta con lighthouse> LH_OUT=<carpeta temporal> node docs/seo-audit/seguimiento/2026-12-10/lighthouse-movil.mjs
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ORIGIN = "https://psicomarcelazamora.com";
const ROUTES = ["/", "/terapia-ansiedad", "/sobre-mi", "/contacto", "/psi-cositas"];
const RUNS = 3;
const cli = join(process.env.SEO_TOOLS_DIR ?? "", "node_modules/lighthouse/cli/index.js");
const out = (path, run) => join(process.env.LH_OUT, `${path === "/" ? "home" : path.slice(1)}-mobile-${run}.json`);
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const METRICS = { fcp: "first-contentful-paint", lcp: "largest-contentful-paint", tbt: "total-blocking-time", cls: "cumulative-layout-shift", si: "speed-index", ttfb: "server-response-time" };

for (const path of ROUTES) for (let run = 1; run <= RUNS; run++) {
  if (existsSync(out(path, run))) continue;
  execFileSync(process.execPath, [cli, ORIGIN + path, "--output=json", `--output-path=${out(path, run)}`, "--quiet", "--chrome-flags=--headless=new",
    "--only-categories=performance,accessibility,best-practices,seo", "--skip-audits=full-page-screenshot,screenshot-thumbnails,final-screenshot"], { stdio: "inherit" });
  process.stdout.write(`listo ${path} ${run}\n`);
  await new Promise((resolve) => setTimeout(resolve, 3000));
}

const baseline = JSON.parse(await readFile(new URL("../../data/performance-baseline.json", import.meta.url), "utf8")).routes;
const summary = { origin: ORIGIN, generatedAt: new Date().toISOString(), runsPerCase: RUNS, note: "Medianas de laboratorio (Lighthouse móvil). No son datos de campo.", routes: {} };
for (const path of ROUTES) {
  const reports = [];
  for (let run = 1; run <= RUNS; run++) reports.push(JSON.parse(await readFile(out(path, run), "utf8")));
  const values = (read) => reports.map(read).filter((v) => typeof v === "number");
  const now = { lighthouseVersion: reports[0].lighthouseVersion };
  for (const c of ["performance", "accessibility", "best-practices", "seo"]) now[`score_${c}`] = median(values((r) => r.categories[c]?.score));
  for (const [key, id] of Object.entries(METRICS)) now[key] = Math.round(median(values((r) => r.audits[id]?.numericValue)) * 1000) / 1000;
  const before = baseline[`${path} mobile`];
  summary.routes[path] = { ahora: now, base: Object.fromEntries(Object.keys(now).map((k) => [k, before?.[k]])) };
}
await writeFile(new URL("lighthouse-movil.json", import.meta.url), `${JSON.stringify(summary, null, 1)}\n`);
for (const [path, { ahora, base }] of Object.entries(summary.routes)) {
  console.log(path, ["score_performance", "score_accessibility", "score_seo", "lcp", "fcp", "tbt", "cls"].map((k) => `${k}=${base[k] === undefined ? "?" : Math.round(base[k] * 100) / 100}→${Math.round(ahora[k] * 100) / 100}`).join(" "));
}
