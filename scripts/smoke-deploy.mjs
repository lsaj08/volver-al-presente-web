// G4 (y G7): smoke test contra un sitio ya desplegado en Azure SWA: producción o el preview de un PR.
import { appendFile } from "node:fs/promises";
import config from "./seo.config.mjs";

const args = process.argv.slice(2);
const base = args.find((arg) => /^https?:\/\//.test(arg))?.replace(/\/+$/, "");
if (!base || args.includes("--help")) {
  process.stdout.write(`Uso: node scripts/smoke-deploy.mjs <url-base> [--production] [--warn] [--delay <ms>]

Comprueba, con reintentos y como máximo 1 petición por segundo, que:
- cada ruta indexable responde 200 con el canonical correcto;
- una ruta inexistente responde 404;
- robots.txt y sitemap.xml responden 200 con su content-type;
- sin --production (preview de PR): hay señal de no indexación (X-Robots-Tag noindex o canonical a producción);
- con --production: http→https y www→sin www redirigen con 301/308.
Deja un resumen en $GITHUB_STEP_SUMMARY si existe. Con --warn, los fallos son avisos y sale con 0. --delay cambia la pausa (solo para pruebas locales).
`);
  process.exit(base ? 0 : 1);
}
const production = args.includes("--production");
const warnOnly = args.includes("--warn");
const delayMs = args.includes("--delay") ? Number(args[args.indexOf("--delay") + 1]) : config.smoke.delayMs;
const { SITE_PATHS } = await import("../dist-ssr/entry-server.js");
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const rows = [];
const record = (ok, what, detail) => rows.push({ ok: Boolean(ok), what, detail });

// Una petición con reintentos; la pausa fija mantiene el ritmo de 1 por segundo.
async function get(url, options = {}) {
  let lastError;
  for (let attempt = 1; attempt <= config.smoke.retries; attempt++) {
    await sleep(delayMs);
    try {
      const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20_000), ...options });
      if (response.status < 500) return response;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
async function probe(what, run) {
  try {
    await run();
  } catch (error) {
    record(false, what, `sin respuesta: ${error.message}`);
  }
}

for (const path of SITE_PATHS) {
  await probe(path, async () => {
    const response = await get(base + path);
    const html = await response.text();
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    const expected = config.canonicalExceptions[path] ?? `${config.siteUrl}${path === "/" ? "/" : path}`;
    record(response.status === 200 && canonical === expected, path, `HTTP ${response.status}, canonical ${canonical ?? "ausente"}`);
  });
}
const missing = `/esto-no-existe-${(process.env.GITHUB_SHA ?? String(Date.now())).slice(0, 12)}`;
await probe(missing, async () => {
  const response = await get(base + missing);
  record(response.status === 404, missing, `HTTP ${response.status} (se espera 404)`);
});
for (const [file, type] of [["/robots.txt", /^text\/plain/], ["/sitemap.xml", /xml/]]) {
  await probe(file, async () => {
    const response = await get(base + file);
    const contentType = response.headers.get("content-type") ?? "";
    record(response.status === 200 && type.test(contentType), file, `HTTP ${response.status}, ${contentType || "sin content-type"}`);
  });
}
if (production) {
  const host = new URL(config.siteUrl).host;
  for (const [from, to] of [[`http://${host}/`, `https://${host}/`], [`https://www.${host}/`, `https://${host}/`]]) {
    await probe(`redirección ${from}`, async () => {
      const response = await get(from);
      const location = response.headers.get("location");
      record([301, 308].includes(response.status) && location === to, `redirección ${from}`, `HTTP ${response.status} → ${location ?? "sin Location"}`);
    });
  }
} else {
  await probe("no indexación del preview", async () => {
    const response = await get(`${base}/`);
    const header = response.headers.get("x-robots-tag") ?? "";
    const canonical = (await response.text()).match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
    const ok = /noindex/i.test(header) || (canonical.startsWith(config.siteUrl) && !base.startsWith(config.siteUrl));
    record(ok, "no indexación del preview", header ? `X-Robots-Tag: ${header}` : `canonical ${canonical || "ausente"}`);
  });
}

const failed = rows.filter((row) => !row.ok);
const lines = rows.map((row) => `${row.ok ? "✓" : "✗"} ${row.what}: ${row.detail}`);
process.stdout.write(`${lines.join("\n")}\n\nSmoke deploy ${base}: ${rows.length - failed.length}/${rows.length} correctas.\n`);
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, [
    `### Smoke deploy: ${base}`, "", `${rows.length - failed.length}/${rows.length} comprobaciones correctas.`, "",
    "| | Comprobación | Detalle |", "|---|---|---|",
    ...rows.map((row) => `| ${row.ok ? "✅" : "❌"} | ${row.what} | ${row.detail} |`), "",
  ].join("\n"));
}
if (failed.length) {
  for (const row of failed) process.stdout.write(`::${warnOnly ? "warning" : "error"}::${row.what}: ${row.detail}\n`);
  if (!warnOnly) process.exit(1);
}
