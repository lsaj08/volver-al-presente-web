// B7: datos de campo (CrUX) a través de la API de PageSpeed Insights v5 (clave opcional).
// Primero consulta la home en móvil y escritorio. Si el origen no tiene datos de campo, ninguna
// URL puede tenerlos (los de URL son un subconjunto del origen) y no se consulta el resto.
// Cada consulta hace que Google ejecute Lighthouse contra producción: 1 sola a la vez.
// Uso: [PSI_API_KEY=<clave>] node docs/seo-audit/scripts/psi-field-data.mjs [origen]
// Sin clave se usa la cuota anónima compartida, que suele estar agotada (HTTP 429).
// Salida: evidence/lighthouse/psi-field-data.json y la clave fieldData de data/performance-baseline.json.
import { readFile, writeFile } from "node:fs/promises";

const ORIGIN = process.argv[2] ?? "https://psicomarcelazamora.com";
const ROUTES = ["/", "/terapia-ansiedad", "/sobre-mi", "/contacto", "/psi-cositas"];
const STRATEGIES = ["mobile", "desktop"];
const AUDIT = new URL("../", import.meta.url);
const API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

// Solo se guarda lo que es dato de campo; el informe de laboratorio de PSI no se conserva.
const field = (experience) => experience?.metrics ? {
  id: experience.id, originFallback: Boolean(experience.origin_fallback), overall: experience.overall_category,
  metrics: Object.fromEntries(Object.entries(experience.metrics).map(([name, m]) => [name, { p75: m.percentile, category: m.category }])),
} : null;

async function query(path, strategy) {
  const url = `${API}?url=${encodeURIComponent(ORIGIN + path)}&strategy=${strategy}&category=performance${process.env.PSI_API_KEY ? `&key=${process.env.PSI_API_KEY}` : ""}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(120000) });
  const body = await response.json();
  if (!response.ok) return { path, strategy, httpStatus: response.status, error: body.error?.message?.slice(0, 200) };
  return {
    path, strategy, httpStatus: response.status, analysisUTCTimestamp: body.analysisUTCTimestamp,
    url: field(body.loadingExperience), origin: field(body.originLoadingExperience),
    labPerformanceScore: body.lighthouseResult?.categories?.performance?.score ?? null,
  };
}

const results = [];
for (const strategy of STRATEGIES) {
  results.push(await query("/", strategy));
  await new Promise((resolve) => setTimeout(resolve, 2000));
}
// Una respuesta con error (p. ej. 429 por la cuota anónima) no dice nada sobre CrUX: es un bloqueo.
const answered = results.filter((r) => r.httpStatus === 200);
const originHasData = answered.some((r) => r.origin);
if (originHasData) {
  for (const path of ROUTES.slice(1)) for (const strategy of STRATEGIES) {
    results.push(await query(path, strategy));
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
}
const summary = {
  source: "PageSpeed Insights API v5 (CrUX, ventana móvil de 28 días)", queriedAt: new Date().toISOString(),
  status: !answered.length ? "BLOCKED" : originHasData ? "OK" : "SIN DATOS",
  originHasFieldData: answered.length ? originHasData : null,
  note: !answered.length
    ? "La API no respondió con datos (ver results[].error): no se sabe si CrUX tiene datos del origen. No se sustituyen por datos de laboratorio."
    : originHasData ? "Datos de campo del origen disponibles."
      : "El origen no tiene datos de campo en CrUX: no se consultaron las demás URLs. No se sustituyen por datos de laboratorio.",
  results,
};
await writeFile(new URL("evidence/lighthouse/psi-field-data.json", AUDIT), `${JSON.stringify(summary, null, 1)}\n`);
const baselineFile = new URL("data/performance-baseline.json", AUDIT);
const baseline = JSON.parse(await readFile(baselineFile, "utf8"));
baseline.fieldData = summary;
await writeFile(baselineFile, `${JSON.stringify(baseline, null, 2)}\n`);
for (const r of results) {
  process.stdout.write(`${r.path} ${r.strategy}: HTTP ${r.httpStatus}${r.error ? ` ${r.error}` : ""} · URL ${r.url ? (r.url.originFallback ? "solo origen" : r.url.overall) : "sin datos"} · origen ${r.origin ? r.origin.overall : "sin datos"}\n`);
}
