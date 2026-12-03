// B10/SEO-T-009: prueba en seco de las aserciones que se proponen para scripts/check-seo.mjs.
// Las aplica al dist/ actual (deben fallar solo por SEO-T-001 y SEO-T-002) y a 5 mutaciones de
// /sobre-mi (cada una debe caer por su propia regla). No modifica dist/ ni el código de la app.
// Uso (desde la raíz, después de `npm run build`): node docs/seo-audit/scripts/check-seo-propuesta.mjs
import { readFileSync } from "node:fs";

const DIST = new URL("../../../dist/", import.meta.url);
// SITE_PATHS de src/data/seo.js al 2026-12-03, más la 404 (seo.js importa assets de Vite y no carga en Node).
const PATHS = ["/", "/servicios", "/sobre-mi", "/recursos", "/psi-cositas", "/talleres", "/contacto",
  "/terapia-ansiedad", "/imagen-corporal-conducta-alimentaria", "/terapia-trauma", "/autocuidado-limites-autoestima",
  "/estres-perfeccionismo", "/terapia-depresion", "/politica-de-privacidad", "/aviso-legal",
  "/terminos-y-condiciones", "/terminos-y-condiciones-eap", "/404.html"];
const KNOWN_TYPES = new Set(["Organization", "Country", "MedicalBusiness", "PostalAddress", "GeoCoordinates",
  "AdministrativeArea", "Person", "CollegeOrUniversity", "WebSite", "BreadcrumbList", "ListItem", "Service", "ServiceChannel"]);
const NO_BREADCRUMB = new Set(["/", "/404.html", "/politica-de-privacidad", "/aviso-legal", "/terminos-y-condiciones", "/terminos-y-condiciones-eap"]);
// Imagen LCP medida con Lighthouse por ruta (B7); la regla genérica "primera imagen del main" daba falsos positivos.
const LCP_IMAGE = { "/sobre-mi": "aboutHero__photo", "/psi-cositas": "resourceCard__image" };
const MIN_WORDS = 15; // el mínimo real es /psi-cositas (22 palabras en producción); un cuerpo vaciado queda en ~12

const typesOf = (node, out = []) => {
  if (Array.isArray(node)) node.forEach((n) => typesOf(n, out));
  else if (node && typeof node === "object") {
    [node["@type"]].flat().filter(Boolean).forEach((t) => out.push(t));
    Object.values(node).forEach((v) => typesOf(v, out));
  }
  return out;
};

function check(path, html) {
  const fails = [];
  if ((html.match(/<meta name="robots"/g) || []).length !== 1) fails.push("más de un meta robots");
  const words = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  if (path !== "/404.html" && words < MIN_WORDS) fails.push(`contenido corto (${words} palabras)`);
  const unknown = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((m) => typesOf(JSON.parse(m[1]))).filter((t) => !KNOWN_TYPES.has(t));
  if (unknown.length) fails.push(`tipos desconocidos: ${[...new Set(unknown)].join(", ")}`);
  if (!NO_BREADCRUMB.has(path) && !html.includes('"BreadcrumbList"')) fails.push("sin BreadcrumbList");
  const lcp = LCP_IMAGE[path] && html.match(new RegExp(`<img[^>]*${LCP_IMAGE[path]}[^>]*>`))?.[0];
  if (lcp?.includes('loading="lazy"')) fails.push("imagen LCP con loading=lazy");
  return fails;
}

const file = (path) => new URL(path === "/404.html" ? "404.html" : `${path.slice(1)}${path === "/" ? "" : "/"}index.html`, DIST);
console.log(`# ${new Date().toISOString()} aserciones propuestas sobre dist/ (build local sin catálogo de Psicositas)`);
for (const path of PATHS) {
  const fails = check(path, readFileSync(file(path), "utf8"));
  console.log(`${fails.length ? "FALLA" : "ok   "} ${path}${fails.length ? ` — ${fails.join("; ")}` : ""}`);
}
const page = readFileSync(file("/sobre-mi"), "utf8");
const mutations = {
  "noindex-extra": page.replace("</head>", '<meta name="robots" content="noindex" /></head>'),
  "cuerpo-vacio": `${page.slice(0, page.indexOf("</h1>") + 5)}</main></div></body></html>`,
  "tipo-desconocido": page.replace('"@type":"WebSite"', '"@type":["WebSite","TipoQueNoExiste"]'),
  "sin-migas": page.replace(/<script id="page-schema"[^<]*<\/script>/, ""),
  "lazy-en-lcp": page.replace('class="aboutHero__photo"', 'class="aboutHero__photo" loading="lazy"'),
};
// Se descuenta el fallo por "Psychologist", que ya existe en el HTML sin mutar (SEO-T-002).
const baseline = new Set(check("/sobre-mi", page));
for (const [name, html] of Object.entries(mutations)) {
  const caught = check("/sobre-mi", html).filter((fail) => !baseline.has(fail));
  console.log(`mutación ${name.padEnd(16)} ${caught.length ? `DETECTADA — ${caught.join("; ")}` : "NO DETECTADA"}`);
}
