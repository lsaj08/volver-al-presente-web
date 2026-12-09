// G2: valida la salida del sync de Psicositas antes del build. No toca la lectura de Drive.
import { createHash } from "node:crypto";
import { appendFile, readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import config from "./seo.config.mjs";

const args = process.argv.slice(2);
const option = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
if (args.includes("--help")) {
  process.stdout.write(`Uso: node scripts/check-catalog.mjs [--manifest <json>] [--images <carpeta>] [--previous <json>]

Sale con código 1 si el catálogo generado por el sync no es JSON válido, no tiene el esquema esperado,
tiene menos de ${config.catalog.minItems} ítems, cae más de un ${config.catalog.maxDropPercent} % frente a --previous
(el último catálogo publicado) o algún ítem no tiene ID estable, imagen existente o texto alternativo.
Imprime el hash del JSON más las imágenes; en Actions lo deja en $GITHUB_OUTPUT como "hash".
`);
  process.exit(0);
}
const manifestPath = resolve(option("--manifest", "src/data/psiCositas.generated.json"));
const imagesDir = resolve(option("--images", "public/psi-cositas-images"));
const previousPath = option("--previous", null);
const errors = [];
const check = (ok, reason) => { if (!ok) errors.push(reason); };
const fail = (reason) => { process.stderr.write(`✗ ${reason}\n\nCatálogo: no se publica; producción conserva el anterior.\n`); process.exit(1); };

const raw = await readFile(manifestPath).catch(() => fail(`no existe ${manifestPath}`));
let catalog;
try {
  catalog = JSON.parse(raw);
} catch {
  fail(`${manifestPath} no es JSON válido`);
}
if (!Array.isArray(catalog?.images) || !Array.isArray(catalog?.categories)) fail("esquema inesperado: faltan images[] o categories[]");

const { images, categories } = catalog;
const files = new Set(await readdir(imagesDir).catch(() => []));
const categoryIds = new Set(categories.map(({ id }) => id));
check(images.length >= config.catalog.minItems, `${images.length} ítems; el mínimo es ${config.catalog.minItems}`);
for (const [index, { id, name }] of categories.entries()) {
  check(typeof id === "string" && /^[\w-]+$/.test(id), `categoría ${index}: ID inválido`);
  check(typeof name === "string" && name.trim(), `categoría ${index}: sin nombre`);
}
const ids = new Set();
for (const [index, item] of images.entries()) {
  // El ID estable es el ID de Drive más la versión que el sync pone en el nombre del archivo.
  const match = item?.src?.match(/^\/psi-cositas-images\/([\w-]+)-(\d+)\.(jpg|png|webp|gif|avif)$/);
  const label = `ítem ${index}`;
  check(match, `${label}: src sin ID estable (${item?.src})`);
  if (match) {
    check(!ids.has(match[1]), `${label}: ID repetido`);
    ids.add(match[1]);
  }
  for (const key of ["src", "thumbnail"]) {
    const file = item?.[key]?.replace(/^\/psi-cositas-images\//, "");
    check(file && files.has(file), `${label}: no existe la imagen ${key} ${item?.[key]}`);
  }
  // El alt es «Abrir foto de <nombre>»; sin nombre usa «Psicositas N», así que null vale pero "" no.
  check(item?.name === null || (typeof item?.name === "string" && item.name.trim()), `${label}: texto alternativo vacío`);
  check(item?.categoryId === null || categoryIds.has(item?.categoryId), `${label}: categoría inexistente`);
}

if (previousPath) {
  const previous = await readFile(previousPath, "utf8").then(JSON.parse, () => null);
  const before = previous?.images?.length;
  if (before) {
    const drop = ((before - images.length) / before) * 100;
    check(drop <= config.catalog.maxDropPercent, `cayó un ${Math.round(drop)} % (${before} → ${images.length}); el máximo es ${config.catalog.maxDropPercent} %`);
  } else {
    process.stdout.write(`Aviso: sin catálogo anterior en ${previousPath}; no se compara la caída.\n`);
  }
}

if (errors.length) fail(errors.join("\n✗ "));

// Hash del JSON y de las imágenes, en orden: si no cambia, el job horario no reconstruye.
const hash = createHash("sha256").update(raw);
for (const file of [...files].sort()) hash.update(file).update(await readFile(resolve(imagesDir, file)));
const digest = hash.digest("hex").slice(0, 16);
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `hash=${digest}\n`);
process.stdout.write(`Catálogo verificado: ${images.length} ítems, ${categories.length} categorías, hash ${digest}.\n`);
