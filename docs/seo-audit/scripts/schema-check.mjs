// B6: audita el JSON-LD existente (no propone schema nuevo) contra el vocabulario oficial de
// schema.org: tipos, propiedades y dominios; coherencia de @id entre páginas, referencias sin
// resolver dentro de cada página, duplicados y migas de pan.
// Entrada: evidence/playwright/render-results.json (vista C, DOM tras JS) y el vocabulario
//   https://schema.org/version/latest/schemaorg-current-https.jsonld descargado en SEO_TOOLS_DIR/vocab/.
// Uso: SEO_TOOLS_DIR=<carpeta> node docs/seo-audit/scripts/schema-check.mjs [--urls]
//   --urls: además comprueba cada URL citada en el JSON-LD (1 solicitud por segundo).
// Salida: evidence/logs/schema-check.json y resumen en consola.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ORIGIN = "https://psicomarcelazamora.com";
const AUDIT = new URL("../", import.meta.url);
const vocabulary = JSON.parse(await readFile(join(process.env.SEO_TOOLS_DIR ?? "", "vocab", "schemaorg-current-https.jsonld"), "utf8"));
const results = JSON.parse(await readFile(new URL("evidence/playwright/render-results.json", AUDIT), "utf8"));

// Vocabulario: término -> nodo. Los IDs vienen como "schema:Thing".
const terms = new Map(vocabulary["@graph"].map((node) => [node["@id"].replace(/^schema:/, ""), node]));
const ids = (value) => [value ?? []].flat().map((ref) => ref["@id"].replace(/^schema:/, ""));
const isClass = (name) => [terms.get(name)?.["@type"]].flat().includes("rdfs:Class");
const ancestors = (name, seen = new Set()) => {
  if (seen.has(name)) return seen;
  seen.add(name);
  for (const parent of ids(terms.get(name)?.["rdfs:subClassOf"])) ancestors(parent, seen);
  return seen;
};
// Control del parseo: si la jerarquía no se reconstruye bien, todo lo demás sería ruido.
if (!ancestors("MedicalBusiness").has("LocalBusiness")) throw new Error("vocabulario de schema.org mal cargado");
const layer = (name) => ids(terms.get(name)?.["schema:isPartOf"]).join(" ").replace(/^https?:\/\//, "") || "core";
const hash = (value) => createHash("sha1").update(JSON.stringify(value)).digest("hex").slice(0, 10);

const issues = [];
const typeUse = new Map();
const definitions = new Map(); // @id -> Map(hash -> páginas)
const pages = Object.entries(results).filter(([, entry]) => entry.official);

for (const [path, entry] of pages) {
  const blocks = entry.C.data.jsonld;
  const defined = new Map();
  const referenced = new Set();
  const topTypes = [];
  const issue = (kind, detail) => issues.push({ path, kind, detail });

  const visit = (node, where, parentProperty) => {
    if (Array.isArray(node)) return node.forEach((child, i) => visit(child, `${where}[${i}]`, parentProperty));
    if (!node || typeof node !== "object") return;
    const keys = Object.keys(node).filter((key) => key !== "@context");
    if (keys.length === 1 && keys[0] === "@id") { referenced.add(node["@id"]); return; }
    if (node["@graph"]) return visit(node["@graph"], `${where}.@graph`);
    const types = [node["@type"] ?? []].flat();
    if (!types.length) issue("nodo sin @type", where);
    for (const type of types) {
      (typeUse.has(type) ? typeUse.get(type) : typeUse.set(type, new Set()).get(type)).add(path);
      if (!terms.has(type)) issue("tipo desconocido en schema.org", `${type} (${where})`);
      else if (!isClass(type)) issue("el término no es un tipo", `${type} (${where})`);
      else if (terms.get(type)["schema:supersededBy"]) issue("tipo reemplazado", `${type} -> ${ids(terms.get(type)["schema:supersededBy"])}`);
    }
    if (node["@id"]) {
      if (defined.has(node["@id"])) issue("@id definido dos veces en la página", node["@id"]);
      defined.set(node["@id"], hash(node));
      const byHash = definitions.get(node["@id"]) ?? definitions.set(node["@id"], new Map()).get(node["@id"]);
      byHash.set(hash(node), [...(byHash.get(hash(node)) ?? []), path]);
    }
    if (parentProperty) {
      // El tipo anidado debe encajar con el rango de la propiedad que lo contiene.
      const range = ids(terms.get(parentProperty)?.["schema:rangeIncludes"]);
      const known = types.filter((type) => terms.has(type));
      if (range.length && known.length && !known.some((type) => range.some((r) => ancestors(type).has(r)))) {
        issue("tipo fuera del rango de la propiedad", `${parentProperty} espera ${range.join("|")}, recibe ${types.join("+")} (${where})`);
      }
    }
    const typeAncestors = new Set(types.filter((type) => terms.has(type)).flatMap((type) => [...ancestors(type)]));
    for (const [property, value] of Object.entries(node)) {
      if (property.startsWith("@")) continue;
      const term = terms.get(property);
      if (!term) { issue("propiedad desconocida", `${property} (${where})`); continue; }
      if (term["schema:supersededBy"]) issue("propiedad reemplazada", `${property} -> ${ids(term["schema:supersededBy"])}`);
      const domain = ids(term["schema:domainIncludes"]);
      if (typeAncestors.size && domain.length && !domain.some((d) => typeAncestors.has(d))) {
        issue("propiedad fuera de dominio", `${property} no aplica a ${types.join("+")} (dominio: ${domain.join("|")})`);
      }
      // Los valores de texto no se marcan: schema.org admite Text o URL donde espera cualquier tipo
      // (por ejemplo ListItem.item como URL, que es el formato que documenta Google).
      for (const item of [value].flat()) if (item && typeof item === "object") visit(item, `${where}.${property}`, property);
    }
  };
  // Cada <script> trae un @graph (esquema del sitio) o un arreglo de nodos con su propio @context.
  const roots = blocks.flatMap((block) => [block].flat());
  roots.forEach((root, i) => {
    if (root.parseError) issue("JSON-LD no parsea", root.parseError);
    if (root["@context"] !== "https://schema.org") issue("@context inesperado", String(root["@context"]));
    topTypes.push(...(root["@graph"] ?? [root]).flatMap((node) => [node["@type"] ?? []].flat()));
    visit(root, `raiz${i}`);
  });
  for (const id of referenced) if (!defined.has(id)) issue("referencia @id sin nodo en la misma página", id);
  for (const type of new Set(topTypes)) {
    const count = topTypes.filter((t) => t === type).length;
    if (count > 1 && type === "BreadcrumbList") issue("BreadcrumbList duplicado", `${count} veces`);
  }
  // Migas de pan: posiciones 1..n, nombre y URL oficial; la última apunta a la canonical.
  const canonical = entry.C.data.canonical[0];
  for (const crumbs of roots.flatMap((root) => root["@graph"] ?? [root]).filter((n) => n["@type"] === "BreadcrumbList")) {
    const items = crumbs.itemListElement ?? [];
    items.forEach((item, i) => {
      if (item.position !== i + 1) issue("miga con posición fuera de orden", `${item.position} en lugar de ${i + 1}`);
      if (!item.name) issue("miga sin name", `posición ${i + 1}`);
      const url = typeof item.item === "string" ? item.item : item.item?.["@id"];
      if (url && !(new URL(url).pathname in results && results[new URL(url).pathname].official)) issue("miga apunta a una URL no oficial", url);
      if (i === items.length - 1 && url && url !== canonical) issue("la última miga no es la canonical", `${url} != ${canonical}`);
    });
  }
}

const inconsistentIds = Object.fromEntries([...definitions].filter(([, byHash]) => byHash.size > 1).map(([id, byHash]) => [id, Object.fromEntries(byHash)]));
const urls = new Set();
JSON.stringify(pages.map(([, entry]) => entry.C.data.jsonld), (key, value) => {
  if (typeof value === "string" && /^https?:\/\//.test(value) && key !== "@context" && key !== "@id") urls.add(value);
  return value;
});
const urlStatus = {};
if (process.argv.includes("--urls")) {
  for (const url of urls) {
    try {
      const response = await fetch(url, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (seo-audit schema url check)" }, signal: AbortSignal.timeout(20000) });
      urlStatus[url] = { status: response.status, final: response.url.slice(0, 120), type: response.headers.get("content-type") };
    } catch (error) {
      urlStatus[url] = { status: "error", detail: String(error.cause?.code ?? error.message) };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
} else for (const url of urls) urlStatus[url] = { status: "NOT TESTED" };

const types = Object.fromEntries([...typeUse].map(([type, where]) => [type, {
  enVocabulario: terms.has(type), capa: terms.has(type) ? layer(type) : null,
  ancestros: terms.has(type) ? [...ancestors(type)].slice(1) : [], paginas: where.size,
}]));
const grouped = Object.values(issues.reduce((acc, { path, kind, detail }) => {
  const key = `${kind}|${detail}`;
  (acc[key] ??= { kind, detail, pages: [] }).pages.push(path);
  return acc;
}, {}));
const report = {
  vocabulario: { fuente: "https://schema.org/version/latest/schemaorg-current-https.jsonld", terminos: terms.size },
  paginas: pages.length, tipos: types, problemas: grouped, idsInconsistentes: inconsistentIds, urls: urlStatus,
};
await writeFile(new URL("evidence/logs/schema-check.json", AUDIT), `${JSON.stringify(report, null, 1)}\n`);
process.stdout.write([
  `Vocabulario: ${terms.size} términos. Páginas: ${pages.length}. Tipos usados: ${Object.keys(types).join(", ")}`,
  ...grouped.map((g) => `- ${g.kind}: ${g.detail} [${g.pages.length} pág.: ${g.pages.slice(0, 3).join(", ")}${g.pages.length > 3 ? "…" : ""}]`),
  `@id con definiciones distintas entre páginas: ${Object.keys(inconsistentIds).length}`,
  `URLs citadas: ${urls.size} · no 2xx: ${Object.values(urlStatus).filter((u) => typeof u.status !== "number" || u.status >= 300).length}`,
  "",
].join("\n"));
