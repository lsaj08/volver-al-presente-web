// Sesión 3: instantánea SEO de dist/ para comparar antes y después de cada tarea.
// Por ruta: title, description, canonical, meta robots, H1, tipos y contenido del JSON-LD,
// atributos de las <img> y palabras del <main>. Más el sitemap completo.
// Uso (desde la raíz, después de `npm run build`):
//   node docs/seo-audit/scripts/snapshot-dist.mjs > antes.json
//   node docs/seo-audit/scripts/snapshot-dist.mjs --diff antes.json despues.json
import { readFileSync } from "node:fs";

if (process.argv[2] === "--help") {
  console.log("node snapshot-dist.mjs            imprime la instantánea JSON de dist/\n" +
    "node snapshot-dist.mjs --diff A B  lista los campos que cambian entre dos instantáneas");
  process.exit(0);
}

if (process.argv[2] === "--diff") {
  const [a, b] = process.argv.slice(3).map((f) => JSON.parse(readFileSync(f, "utf8")));
  let changes = 0;
  for (const route of new Set([...Object.keys(a), ...Object.keys(b)])) {
    for (const field of new Set([...Object.keys(a[route] ?? {}), ...Object.keys(b[route] ?? {})])) {
      const before = JSON.stringify(a[route]?.[field]);
      const after = JSON.stringify(b[route]?.[field]);
      if (before !== after) {
        changes++;
        console.log(`${route} · ${field}\n  antes:   ${before}\n  después: ${after}`);
      }
    }
  }
  console.log(changes ? `${changes} campos cambiaron` : "Sin cambios");
  process.exit(0);
}

const DIST = new URL("../../../dist/", import.meta.url);
const sitemap = readFileSync(new URL("sitemap.xml", DIST), "utf8");
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const file = (route) => route === "/404.html" ? "404.html" : `${route.slice(1)}${route === "/" ? "" : "/"}index.html`;
const attr = (html, re) => html.match(re)?.[1] ?? null;
const out = { sitemap: { xml: sitemap } };

for (const route of [...routes, "/404.html"]) {
  const html = readFileSync(new URL(file(route), DIST), "utf8");
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  out[route] = {
    title: attr(html, /<title>([^<]*)<\/title>/),
    description: attr(html, /<meta name="description" content="([^"]*)"/),
    canonical: [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]),
    robots: [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]),
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim()),
    jsonLd: [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])),
    preload: [...html.matchAll(/<link rel="preload"[^>]*>/g)].map((m) => m[0]),
    images: [...main.matchAll(/<img\b[^>]*>/g)].map((m) => m[0].replace(/src="[^"]*"/, "src=…")),
    words: main.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
  };
}
console.log(JSON.stringify(out, null, 1));
