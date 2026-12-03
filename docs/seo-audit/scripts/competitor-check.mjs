// Sesión 2 (E3): lee UNA vez cada página pública de la competencia y guarda solo metadatos
// (no el HTML ni el texto, para no copiar contenido ajeno). 1 solicitud por segundo.
// Uso: node docs/seo-audit/scripts/competitor-check.mjs [id ...] | tee -a docs/seo-audit/evidence/sesion-2/competitor-check.log
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";

const PAGES = [
  ["psychologytoday-listado-heredia", "https://www.psychologytoday.com/cr/psicologos/he/heredia"],
  ["psychologytoday-perfil-villalobos", "https://www.psychologytoday.com/cr/psicologos/dra-pamela-villalobos-psicologa-barva-he/1622662"],
  ["psicologiaymente-ranking-heredia", "https://psicologiaymente.com/directorio/cr/rankings/mejores-psicologos-heredia"],
  ["psicologiaymente-articulo-limites", "https://psicologiaymente.com/psicologia/como-poner-limites-aprender-a-decir-que-no-sin-sentirte-culpable"],
  ["clinicabiblica-psicologia", "https://www.clinicabiblica.com/en/psychology"],
  ["huli-perfil-ejemplo", "https://www.hulihealth.com/es/doctor/sofia-villalobos-cordoba"],
  ["psychologytoday-perfil-casa-bienestar", "https://www.psychologytoday.com/cr/psicologos/clinica-casa-bienestar-san-jose-sj/1527956"],
  ["volver-al-presente-home", "https://psicomarcelazamora.com/"],
];
// Con argumentos, solo mide esos ids y los agrega o reemplaza en el JSON existente.
const only = process.argv.slice(2);
const outFile = "docs/seo-audit/evidence/sesion-2/competitor-check.json";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, " ")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ");
const first = (re, s) => (s.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim();

function jsonLdTypes(html) {
  const types = new Set();
  for (const [, raw] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === "object") {
          if (n["@type"]) [].concat(n["@type"]).forEach((t) => types.add(t));
          Object.values(n).forEach(walk);
        }
      };
      walk(JSON.parse(raw));
    } catch { types.add("(JSON-LD inválido)"); }
  }
  return [...types].sort();
}

const SIGNALS = {
  colegiatura: /CPPCR|colegiad|c[oó]digo\s*\d{4,5}|licencia/i,
  precio_publicado: /₡\s?\d|\bCRC\b|\$\s?\d{2,3}\b|precio/i,
  whatsapp: /wa\.me|whatsapp/i,
  reseñas: /reseñ|opini[oó]n|review|valoraci[oó]n/i,
  crisis_o_911: /\b911\b|9-1-1|crisis|emergencia/i,
  fecha_o_autor: /actualizad|revisad|publicad|autor[a]?:|escrito por/i,
  online: /en l[ií]nea|online|virtual|videollamada/i,
};

const out = only.length && existsSync(outFile) ? JSON.parse(readFileSync(outFile, "utf8")).filter((r) => !only.includes(r.id)) : [];
for (const [id, url] of PAGES.filter(([id]) => !only.length || only.includes(id))) {
  const row = { id, url, fecha: new Date().toISOString() };
  try {
    const res = await fetch(url, { headers: { "user-agent": UA, "accept-language": "es-CR,es;q=0.9" }, redirect: "follow" });
    const html = await res.text();
    const t = text(html);
    Object.assign(row, {
      status: res.status, url_final: res.url,
      title: first(/<title[^>]*>([\s\S]*?)<\/title>/i, html),
      h1: first(/<h1[^>]*>([\s\S]*?)<\/h1>/i, html).replace(/<[^>]+>/g, " ").trim(),
      meta_description_longitud: first(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i, html).length,
      canonical: first(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)/i, html),
      robots: first(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)/i, html),
      jsonld_tipos: jsonLdTypes(html),
      palabras_aprox: t.split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w)).length,
      h2_count: (html.match(/<h2[\s>]/gi) ?? []).length,
      señales: Object.fromEntries(Object.entries(SIGNALS).map(([k, re]) => [k, re.test(t) || re.test(html)])),
    });
  } catch (e) { row.error = String(e.message ?? e); }
  out.push(row);
  console.log(JSON.stringify({ id: row.id, status: row.status, title: row.title, h1: row.h1, jsonld: row.jsonld_tipos, palabras: row.palabras_aprox, error: row.error }));
  await sleep(1100);
}
mkdirSync("docs/seo-audit/evidence/sesion-2", { recursive: true });
writeFileSync("docs/seo-audit/evidence/sesion-2/competitor-check.json", JSON.stringify(out, null, 2) + "\n");
