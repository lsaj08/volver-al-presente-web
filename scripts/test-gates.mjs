// Prueba los gates SEO: cada uno pasa con el build real y falla con su fixture roto.
// Uso: npm run build && node scripts/test-gates.mjs [--solo G1|G2|G3|G4]
import { spawn } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import sharp from "sharp";
import { serveDist } from "./serve-dist.mjs";

const args = process.argv.slice(2);
if (args.includes("--help")) {
  process.stdout.write(`Uso: node scripts/test-gates.mjs [--solo G1|G2|G3|G4]

Requiere un build (npm run build). Corre cada gate contra el sitio real (debe pasar) y contra cada
caso de scripts/__fixtures__/seo/cases.json (debe fallar con el motivo esperado). G3 usa Chrome
del sistema (SMOKE_BROWSER=msedge para Edge).
`);
  process.exit(0);
}
const only = args.includes("--solo") ? args[args.indexOf("--solo") + 1] : null;
const fixtures = resolve("scripts/__fixtures__/seo");
const cases = JSON.parse(await readFile(join(fixtures, "cases.json"), "utf8")).filter((item) => !only || item.gate === only);
const temp = await mkdtemp(join(tmpdir(), "seo-gates-"));
const results = [];

function run(command, commandArgs) {
  return new Promise((done) => {
    const child = spawn(command, commandArgs, { env: { ...process.env, GITHUB_OUTPUT: "", GITHUB_STEP_SUMMARY: "" } });
    let output = "";
    child.stdout.on("data", (chunk) => { output += chunk; });
    child.stderr.on("data", (chunk) => { output += chunk; });
    child.on("close", (code) => done({ code, output }));
  });
}
const node = (script, scriptArgs = []) => run(process.execPath, [`scripts/${script}`, ...scriptArgs]);

// Copia de dist con el caso aplicado: fixture en uno o más destinos, archivo borrado, reemplazo o token.
async function brokenDist(item) {
  const dir = await mkdtemp(join(temp, "dist-"));
  await cp("dist", dir, { recursive: true });
  for (const target of [item.target ?? []].flat()) {
    const file = join(dir, target);
    await mkdir(dirname(file), { recursive: true });
    if (item.fixture) await cp(join(fixtures, item.fixture), file);
    // El token se arma al correr para no versionar algo con forma de credencial.
    if (item.token) await writeFile(file, `const token = "${item.token.join("")}";\n`);
    if (item.replace) {
      const html = await readFile(file, "utf8");
      await writeFile(file, html.replace(new RegExp(item.replace[0]), item.replace[1]));
    }
  }
  if (item.remove) await rm(join(dir, item.remove));
  return dir;
}

// Catálogo válido de `count` ítems con imágenes reales, como lo deja el sync.
async function generatedCatalog(count) {
  const dir = await mkdtemp(join(temp, "catalogo-"));
  const images = join(dir, "images");
  await mkdir(images);
  const pixel = await sharp({ create: { width: 8, height: 8, channels: 3, background: "#8a9" } }).webp().toBuffer();
  const items = [];
  for (let index = 1; index <= count; index++) {
    const id = `fixtureDrive${index}`;
    await writeFile(join(images, `${id}-1.webp`), pixel);
    await writeFile(join(images, `${id}-1-thumb.webp`), pixel);
    items.push({ src: `/psi-cositas-images/${id}-1.webp`, thumbnail: `/psi-cositas-images/${id}-1-thumb.webp`, name: index % 2 ? `Foto ${index}` : null, categoryId: "cat-1" });
  }
  const manifest = join(dir, "catalogo.json");
  await writeFile(manifest, JSON.stringify({ images: items, categories: [{ id: "cat-1", name: "Ejercicios" }] }));
  return { manifest, images };
}

async function deploySmoke(dir) {
  const server = await serveDist(dir);
  try {
    return await node("smoke-deploy.mjs", [server.url, "--delay", "0"]);
  } finally {
    server.close();
  }
}

async function vitePreviewSmoke() {
  const port = 4179;
  const child = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(port), "--strictPort"]);
  try {
    for (let attempt = 0; attempt < 50; attempt++) {
      if (await fetch(`http://localhost:${port}/`).then(() => true, () => false)) break;
      await new Promise((done) => setTimeout(done, 200));
    }
    return await node("smoke-deploy.mjs", [`http://localhost:${port}`, "--delay", "0"]);
  } finally {
    child.kill();
  }
}

async function runGate(item, dir) {
  if (item.gate === "G1") return node("check-seo.mjs", ["--dist", dir]);
  if (item.gate === "G3") return node("smoke-local.mjs", ["--dist", dir]);
  if (item.gate === "G4") return item.server === "vite" ? vitePreviewSmoke() : deploySmoke(dir);
  // G2
  if (item.catalog === "generado") {
    const { manifest, images } = await generatedCatalog(25);
    const previous = join(temp, "anterior.json");
    await writeFile(previous, JSON.stringify({ images: Array.from({ length: item.previousItems }, () => ({})) }));
    return node("check-catalog.mjs", ["--manifest", manifest, "--images", images, "--previous", previous]);
  }
  return node("check-catalog.mjs", ["--manifest", join(fixtures, "catalogo", item.catalog), "--images", join(temp, "sin-imagenes")]);
}

function report(gate, name, ok, detail) {
  results.push({ gate, name, ok });
  process.stdout.write(`${ok ? "✓" : "✗"} ${gate} ${name}${detail ? `\n    ${detail.trim().split("\n").join("\n    ")}` : ""}\n`);
}

try {
  // Positivos: el sitio real pasa cada gate.
  process.stdout.write("== Con el build real (deben pasar)\n");
  if (!only || only === "G1") { const result = await node("check-seo.mjs"); report("G1", "dist real", result.code === 0, result.output); }
  if (!only || only === "G2") {
    const { manifest, images } = await generatedCatalog(25);
    const first = await node("check-catalog.mjs", ["--manifest", manifest, "--images", images, "--previous", manifest]);
    const second = await node("check-catalog.mjs", ["--manifest", manifest, "--images", images]);
    await writeFile(join(images, "fixtureDrive1-1-thumb.webp"), "cambiada");
    const third = await node("check-catalog.mjs", ["--manifest", manifest, "--images", images]);
    const hash = (result) => result.output.match(/hash (\w+)/)?.[1];
    report("G2", "catálogo válido de 25 ítems", first.code === 0, first.output);
    report("G2", "hash estable sin cambios y distinto si cambia una imagen", hash(first) === hash(second) && hash(first) !== hash(third), `${hash(first)} = ${hash(second)} ≠ ${hash(third)}`);
  }
  if (!only || only === "G3") { const result = await node("smoke-local.mjs"); report("G3", "dist real", result.code === 0, result.output); }
  if (!only || only === "G4") { const result = await deploySmoke("dist"); report("G4", "dist real servido como Azure", result.code === 0, result.output.split("\n").slice(-2).join("\n")); }

  // Negativos: cada fixture roto debe fallar con su motivo.
  process.stdout.write("\n== Con fixtures rotos (deben fallar)\n");
  for (const item of cases) {
    const dir = ["G1", "G3"].includes(item.gate) || (item.gate === "G4" && item.server === "dist") ? await brokenDist(item) : null;
    const result = await runGate(item, dir);
    const missing = item.expect.filter((text) => !result.output.includes(text));
    const evidence = result.output.split("\n").filter((line) => item.expect.some((text) => line.includes(text))).slice(0, 4).join("\n");
    report(item.gate, item.name, result.code !== 0 && missing.length === 0,
      result.code === 0 ? "salió con 0: el gate no lo detecta" : missing.length ? `falta en la salida: ${missing.join(" | ")}\n${result.output.slice(0, 600)}` : evidence);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}

const failed = results.filter((result) => !result.ok);
process.stdout.write(`\nGates: ${results.length - failed.length}/${results.length} pruebas como se esperaba.\n`);
process.exit(failed.length ? 1 : 0);
