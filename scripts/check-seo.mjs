// G1: valida el sitio generado en dist/ antes de publicarlo. Corre dentro de `npm run build`.
import { access, readdir, readFile, stat } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import config from "./seo.config.mjs";

const args = process.argv.slice(2);
if (args.includes("--help")) {
  process.stdout.write(`Uso: node scripts/check-seo.mjs [--dist <carpeta>]

Recorre todos los .html de dist/ (o de --dist) y sale con código 1 si encuentra regresiones SEO:
metadatos, canonical, robots, H1, idioma, contenido mínimo, JSON-LD, enlaces e imágenes,
sitemap.xml, robots.txt, catálogo de Psicositas y posibles secretos. Umbrales en scripts/seo.config.mjs.
Requiere el build SSR (dist-ssr/) para conocer las rutas indexables.
`);
  process.exit(0);
}
const distArg = args.includes("--dist") ? args[args.indexOf("--dist") + 1] : fileURLToPath(new URL("../dist", import.meta.url));
const output = pathToFileURL(resolve(distArg) + sep);
const { SERVICE_AREAS, SITE_PATHS } = await import("../dist-ssr/entry-server.js");

const { siteUrl } = config;
const errors = [];
const check = (ok, file, reason) => { if (!ok) errors.push(`${file}: ${reason}`); };
const exists = (path) => access(new URL(path, output)).then(() => true, () => false);
const readText = (path) => readFile(new URL(path, output), "utf8").catch(() => null);
const fileOf = (path) => (path === "/" ? "index.html" : `${path.slice(1)}/index.html`);
const canonicalOf = (path) => (path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`);
const attr = (tag, name) => tag?.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const metaContent = (html, name) => attr(html.match(new RegExp(`<meta (?:name|property)="${name}"[^>]*>`))?.[0], "content");

async function walk(dir = output) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) =>
    entry.isDirectory() ? walk(new URL(`${entry.name}/`, dir)) : [new URL(entry.name, dir)]));
  return nested.flat();
}
const files = (await walk()).map((url) => relative(fileURLToPath(output), fileURLToPath(url)).split(sep).join("/"));

// Si el sync generó el catálogo de Psicositas, no puede estar vacío (SEO-T-008). Sin archivo = build local.
const catalog = await readFile(new URL("../src/data/psiCositas.generated.json", import.meta.url), "utf8")
  .then(JSON.parse, (error) => { if (error.code === "ENOENT") return null; throw error; });
if (catalog) check(catalog.images?.length > 0, "psiCositas.generated.json", "el catálogo de Psicositas generado está vacío");

const SERVICE_SLUGS = SERVICE_AREAS.map(({ slug }) => slug);
// Tipos de schema.org que publica el sitio; uno nuevo se añade aquí tras validarlo.
const KNOWN_TYPES = new Set(["Organization", "Country", "MedicalBusiness", "PostalAddress", "GeoCoordinates",
  "AdministrativeArea", "Person", "CollegeOrUniversity", "WebSite", "BreadcrumbList", "ListItem", "Service", "ServiceChannel", "WebPage", "Article"]);
// Páginas sin migas de pan: la portada, la 404 y las legales.
const NO_BREADCRUMB = new Set(["/", "/404.html", "/politica-de-privacidad", "/aviso-legal", "/terminos-y-condiciones", "/terminos-y-condiciones-eap"]);
// Imagen LCP por ruta, medida con Lighthouse en la auditoría (SEO-T-005).
const LCP_IMAGE = { "/sobre-mi": "aboutHero__photo", "/psi-cositas": "resourceCard__image" };
const typesOf = (node, out = []) => {
  if (Array.isArray(node)) node.forEach((child) => typesOf(child, out));
  else if (node && typeof node === "object") {
    [node["@type"]].flat().filter(Boolean).forEach((type) => out.push(type));
    Object.values(node).forEach((value) => typesOf(value, out));
  }
  return out;
};

// Qué ruta corresponde a cada HTML; los que no están en SITE_PATHS ni en las excepciones son un error.
const routeByFile = new Map(SITE_PATHS.map((path) => [fileOf(path), path]));
for (const file of config.noindexFiles) if (!routeByFile.has(file)) routeByFile.set(file, `/${file}`);
for (const path of SITE_PATHS) check(files.includes(fileOf(path)), fileOf(path), `falta el HTML de la ruta indexable ${path}`);
for (const file of files.filter((name) => name.endsWith(".html"))) {
  check(routeByFile.has(file) || config.extraHtml.includes(file), file, "HTML publicado fuera de SITE_PATHS (decláralo en seo.config.mjs)");
}

const titles = new Map();
const descriptions = new Map();
const seenImages = new Set();
const sitemap = (await readText("sitemap.xml")) ?? "";

for (const [file, path] of routeByFile) {
  const html = await readText(file);
  if (html === null) continue;
  const indexable = !config.noindexFiles.includes(file);

  // Metadatos básicos.
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim();
  const description = metaContent(html, "description")?.trim();
  check((html.match(/<title>/g) || []).length === 1, file, "debe haber exactamente un <title>");
  check(title, file, "<title> ausente o vacío");
  check((html.match(/<meta name="description"/g) || []).length === 1, file, "debe haber exactamente una meta description");
  check(description, file, "meta description ausente o vacía");
  if (indexable) {
    if (title) check(!titles.has(title), file, `title duplicado con ${titles.get(title)}`);
    if (description) check(!descriptions.has(description), file, `description duplicada con ${descriptions.get(description)}`);
    titles.set(title, file);
    descriptions.set(description, file);
  }

  // Canonical: uno, absoluto, en el dominio canónico y autorreferente (salvo excepción declarada).
  const canonicals = [...html.matchAll(/<link rel="canonical"[^>]*>/g)].map((match) => attr(match[0], "href"));
  check(canonicals.length === 1, file, `debe haber exactamente un canonical (hay ${canonicals.length})`);
  const canonical = canonicals[0] ?? "";
  check(canonical.startsWith(`${siteUrl}/`), file, `canonical no absoluto o fuera de ${siteUrl}: "${canonical}"`);
  if (indexable) {
    const expected = config.canonicalExceptions[path] ?? canonicalOf(path);
    check(canonical === expected, file, `canonical "${canonical}" no coincide con ${expected}`);
  }

  // Robots: uno solo; index en las indexables y noindex en las demás.
  const robots = [...html.matchAll(/<meta name="robots"[^>]*>/g)].map((match) => attr(match[0], "content") ?? "");
  check(robots.length === 1, file, `debe haber exactamente un meta robots (hay ${robots.length})`);
  if (indexable) check(robots.every((value) => !/noindex/i.test(value)), file, "noindex en una página indexable");
  else check(robots.some((value) => /noindex/i.test(value)), file, "falta noindex en una página no indexable");

  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  check(h1s.length === 1, file, `debe haber exactamente un H1 (hay ${h1s.length})`);
  check(html.includes(`<html lang="${config.lang}">`), file, `<html lang> ausente o distinto de ${config.lang}`);
  if (indexable) {
    const words = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    check(words >= config.minWords, file, `contenido principal corto (${words} palabras, mínimo ${config.minWords})`);
  }

  // Restos y requisitos del sitio.
  check((html.match(/data-tracking-id="tk_ed868388bb93435e961aa94901aeaefa"/g) || []).length === 1, file, "el script de seguimiento debe aparecer una vez");
  check(!html.includes("volveralpresente.cr"), file, "queda el dominio antiguo volveralpresente.cr");
  check(!html.includes("/src/assets/"), file, "recurso sin compilar (/src/assets/)");
  check(!html.includes("PENDIENTE_AGREGAR_LINK"), file, "placeholder PENDIENTE_AGREGAR_LINK");
  check(html.includes('<meta property="og:image"'), file, "falta og:image");
  // La imagen social debe declarar 1200x628 (1.91:1) o las tarjetas la recortan.
  check(html.includes('<meta property="og:image:width" content="1200" />'), file, "falta og:image:width 1200");
  check(html.includes('<meta property="og:image:height" content="628" />'), file, "falta og:image:height 628");
  check(html.includes('rel="icon" href="/favicon.ico"'), file, "falta favicon");
  check(html.includes('rel="manifest"'), file, "falta manifest");

  // JSON-LD: cada bloque se parsea y cada nodo raíz declara @context y @type (o @graph).
  const blocks = [];
  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      blocks.push(JSON.parse(json));
    } catch {
      check(false, file, "JSON-LD que no se puede parsear");
    }
  }
  for (const root of blocks.flat()) {
    check(root?.["@context"], file, "nodo JSON-LD sin @context");
    for (const node of root?.["@graph"] ?? [root]) check(node?.["@type"], file, "nodo JSON-LD sin @type");
  }
  const unknown = [...new Set(typesOf(blocks).filter((type) => !KNOWN_TYPES.has(type)))];
  check(unknown.length === 0, file, `tipos de schema.org desconocidos: ${unknown.join(", ")}`);
  if (!NO_BREADCRUMB.has(path)) check(html.includes('"BreadcrumbList"'), file, "faltan las migas de pan (BreadcrumbList)");

  const schema = blocks.find((block) => block?.["@graph"]);
  check(schema?.["@graph"]?.[0]?.name === "Volver al Presente", file, "JSON-LD del sitio sin la organización Volver al Presente");
  // Cada sede presencial debe publicarse como LocalBusiness con dirección completa:
  // es la señal que usa Google para las búsquedas locales.
  const sedes = (schema?.["@graph"] ?? []).filter((node) => String(node["@type"]).includes("MedicalBusiness"));
  check(sedes.length === 2, file, `se esperaban dos sedes en los datos estructurados (hay ${sedes.length})`);
  for (const sede of sedes) {
    check(sede.address?.addressLocality, file, "sede sin localidad");
    check(sede.address?.addressCountry, file, "sede sin país");
    check(sede.telephone, file, "sede sin teléfono");
    check(sede.hasMap?.startsWith("https://"), file, "sede sin enlace de mapa");
    // Coordenadas dentro de Costa Rica: detecta un signo invertido o un valor mal transcrito.
    const { latitude, longitude } = sede.geo ?? {};
    check(latitude > 8 && latitude < 11.3, file, `latitud fuera de Costa Rica (${latitude})`);
    check(longitude > -86 && longitude < -82.5, file, `longitud fuera de Costa Rica (${longitude})`);
  }
  // Perfiles oficiales: vinculan el sitio con la misma entidad en redes.
  const conPerfiles = (schema?.["@graph"] ?? []).filter((node) => Array.isArray(node.sameAs));
  check(conPerfiles.length >= 3, file, "faltan perfiles sameAs");
  for (const perfil of conPerfiles.flatMap((node) => node.sameAs)) check(perfil.startsWith("https://"), file, `perfil no seguro ${perfil}`);

  // Las páginas de servicio llevan ficha propia, migas y enlaces a otras áreas y al listado.
  if (SERVICE_SLUGS.includes(path.slice(1))) {
    const types = blocks.filter(Array.isArray).flat().map((node) => node["@type"]);
    check(types.includes("Service"), file, "falta la ficha de servicio");
    const internos = [...html.matchAll(/href="\/([\w-]+)"/g)].map((match) => match[1]);
    check(internos.includes("servicios"), file, "sin enlace al listado de servicios");
    check(SERVICE_SLUGS.some((slug) => slug !== path.slice(1) && internos.includes(slug)), file, "sin enlaces a áreas relacionadas");
  }
  const lcp = LCP_IMAGE[path] && html.match(new RegExp(`<img[^>]*${LCP_IMAGE[path]}[^>]*>`))?.[0];
  check(!lcp?.includes('loading="lazy"'), file, "la imagen LCP no puede usar loading=lazy");

  // Enlaces: externos con noopener; internos solo hacia rutas o archivos que existen en dist.
  for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
    if (tag.includes('target="_blank"')) check(tag.includes('rel="noopener noreferrer"'), file, `enlace externo sin noopener noreferrer: ${tag.slice(0, 80)}`);
    const href = attr(tag, "href")?.replace(siteUrl, "");
    if (!href?.startsWith("/")) continue;
    const target = href.replace(/[?#].*$/, "");
    const ok = SITE_PATHS.includes(target) || (/\.\w+$/.test(target) && await exists(target.slice(1)));
    check(ok, file, `enlace interno a una ruta sin HTML: ${href}`);
  }
  // Recursos que carga el navegador (src, srcset, preload, url() y og/twitter:image) que no existen.
  // Sin los <a>: enlazan los originales de Psicositas, que se abren aparte y no cuentan para el peso.
  const loaded = html.replace(/<a\b[^>]*>/g, "");
  const refs = new Set([
    ...[...loaded.matchAll(/\s(?:src|href)="([^"]+)"/g)].map((match) => match[1]),
    ...[...loaded.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((match) => match[1].split(",").map((part) => part.trim().split(/\s+/)[0])),
    ...[...html.matchAll(/url\(["']?([^)"']+)["']?\)/g)].map((match) => match[1]),
    metaContent(html, "og:image"), metaContent(html, "twitter:image"),
  ].filter(Boolean).map((ref) => ref.replace(siteUrl, "")).filter((ref) => /^\/[^/].*\.\w+$/.test(ref.replace(/[?#].*$/, ""))));
  for (const ref of refs) {
    const asset = ref.replace(/[?#].*$/, "");
    if (!(await exists(asset.slice(1)))) { check(false, file, `recurso referenciado que no existe en dist: ${asset}`); continue; }
    if (/\.(png|jpe?g|webp|gif|avif)$/i.test(asset) && !seenImages.has(asset)) {
      seenImages.add(asset);
      const { size } = await stat(new URL(asset.slice(1), output));
      check(size / 1024 <= config.maxImageKb, asset, `${Math.round(size / 1024)} KB supera el presupuesto de ${config.maxImageKb} KB`);
    }
  }
}

// sitemap.xml: gramática de un urlset sencillo (shortcut: no es un parser XML general; si el sitemap
// gana etiquetas nuevas, amplía la expresión), URLs canónicas con HTML y sin faltantes.
const SITEMAP = /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">\s*(?:<url>\s*<loc>(?:[^<&]|&(?:amp|lt|gt|quot|apos);)+<\/loc>\s*<\/url>\s*)*<\/urlset>\s*$/;
check(sitemap, "sitemap.xml", "no existe");
check(!sitemap || SITEMAP.test(sitemap), "sitemap.xml", "no es un urlset XML válido (o tiene etiquetas no previstas, como lastmod)");
check(!sitemap.includes("<lastmod>"), "sitemap.xml", "lastmod solo con fechas reales por ruta (SEO-T-003)");
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1].replace(/&amp;/g, "&"));
const indexablePaths = SITE_PATHS.filter((path) => !config.noindexFiles.includes(fileOf(path)));
const canonicals = new Map(indexablePaths.map((path) => [config.canonicalExceptions[path] ?? canonicalOf(path), path]));
for (const loc of locs) check(canonicals.has(loc), "sitemap.xml", `URL no canónica, sin HTML o con noindex: ${loc}`);
check(new Set(locs).size === locs.length, "sitemap.xml", "URLs repetidas");
for (const [canonical] of canonicals) check(locs.includes(canonical), "sitemap.xml", `falta la URL indexable ${canonical}`);

// robots.txt: existe, no bloquea el sitio y anuncia el sitemap.
const robotsTxt = await readText("robots.txt");
check(robotsTxt !== null, "robots.txt", "no existe");
check(!/^\s*Disallow:\s*\/\s*$/im.test(robotsTxt ?? ""), "robots.txt", "bloquea / (Disallow: /)");
check((robotsTxt ?? "").includes(`Sitemap: ${siteUrl}/sitemap.xml`), "robots.txt", `no referencia ${siteUrl}/sitemap.xml`);

for (const icon of ["favicon.ico", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "site.webmanifest"]) {
  check(await exists(icon), icon, "falta el icono o manifest");
}
const azure = JSON.parse((await readText("staticwebapp.config.json")) ?? "{}");
check(azure.responseOverrides?.[404]?.rewrite === "/404.html", "staticwebapp.config.json", "la 404 debe reescribirse a /404.html");
check(!azure.navigationFallback, "staticwebapp.config.json", "navigationFallback ocultaría páginas inexistentes con HTTP 200");
check(azure.trailingSlash === "never", "staticwebapp.config.json", 'trailingSlash debe ser "never"');

// Posibles secretos o IDs privados en cualquier archivo de texto publicado.
const SECRETS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "clave privada"],
  [/\bya29\.[\w-]{20,}/, "token de acceso de Google"],
  [/\bAIza[\w-]{35}\b/, "API key de Google"],
  [/\b(?:ghp|gho|ghs|ghu)_[A-Za-z0-9]{36}\b|\bgithub_pat_\w{40,}/, "token de GitHub"],
  [/\bAKIA[0-9A-Z]{16}\b/, "clave de acceso de AWS"],
  [/\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{32,}/, "API key (sk-…)"],
  [/\bxox[abposr]-[A-Za-z0-9-]{10,}/, "token de Slack"],
  [/"private_key(?:_id)?"\s*:/, "credencial de cuenta de servicio"],
  [/drive\.google\.com|googleapis\.com\/drive/, "URL de Google Drive o de su API"],
  ...config.privateDriveIds.map((id) => [new RegExp(id.replace(/-/g, "\\-")), "ID privado de Drive"]),
];
for (const file of files.filter((name) => /\.(html|js|mjs|css|json|xml|txt|webmanifest|map|svg)$/.test(name))) {
  const text = await readText(file);
  for (const [pattern, label] of SECRETS) check(!pattern.test(text), file, `posible secreto: ${label}`);
}

if (errors.length) {
  process.stderr.write(`${errors.map((error) => `✗ ${error}`).join("\n")}\n\nSEO: ${errors.length} error(es) en ${resolve(distArg)}.\n`);
  process.exit(1);
}
process.stdout.write(
  `SEO verificado: ${SITE_PATHS.length} rutas, 404, metadatos, canonical, robots, H1, idioma, datos estructurados ` +
    `(${SERVICE_SLUGS.length} fichas de servicio + 2 sedes, tipos conocidos y migas), contenido mínimo, LCP sin lazy, ` +
    `enlaces internos, sitemap, robots.txt, sin secretos y ${seenImages.size} imágenes bajo ${config.maxImageKb} KB.\n`
);
