// Scorecard interno (0 a 100) de la Sesión 2. No es una métrica de Google: resume con una rúbrica explícita
// lo verificado en las Sesiones 1 y 2. Genera 20-scorecard.md y data/scorecard.json.
// Uso: node docs/seo-audit/scripts/scorecard.mjs
// Para volver a puntuar tras una ola, cambia el estado de los criterios (C, P o N) y vuelve a ejecutarlo.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";

const FECHA = "2026-12-03";
const VALOR = { C: 1, P: 0.5, N: 0 };
const ETIQUETA = { C: "Cumple", P: "Parcial", N: "No cumple" };

// [criterio, peso (3 imprescindible, 2 importante, 1 incremental), estado, evidencia, hallazgos]
const CATEGORIAS = [
  { nombre: "Rastreo e indexación", peso: 20, criterios: [
    ["Las 17 URLs oficiales responden 200 y son indexables", 3, "C", "`02`, B4; `evidence/http/`", []],
    ["`robots.txt` mínimo y sitemap con las 17 URLs canónicas y ninguna más", 3, "C", "`04-fortalezas.md`", []],
    ["Canonical absoluto y autorreferente; los parámetros de campaña se consolidan", 3, "C", "`02`, B3 y B5", []],
    ["Redirecciones de host y de barra final en un solo salto 301", 2, "C", "`evidence/logs/http-checks.log`", []],
    ["Enlaces internos sin rotos", 2, "C", "`evidence/logs/onpage-check.log`", []],
    ["`lastmod` del sitemap fiable", 1, "N", "Es la fecha del build", ["SEO-T-003"]],
    ["Sin variantes indexables de una misma página", 1, "P", "`/index` y `//sobre-mi`", ["SEO-T-010"]],
    ["Contenido paginado rastreable", 1, "P", "Solo la página 1 de Psicositas está en el HTML", ["SEO-T-004"]],
    ["URLs de imagen estables", 1, "P", "Estables entre sincronizaciones, pero cambian con cualquier cambio del archivo", ["SEO-T-019"]],
  ] },
  { nombre: "Prerender y hosting", peso: 15, criterios: [
    ["Cada ruta llega completa en el HTML y coincide con el DOM hidratado (vistas A a F)", 3, "C", "`02`, B3; `evidence/playwright/render-diff.md`", []],
    ["Googlebot recibe el mismo HTML que un navegador", 3, "C", "`evidence/http/home-googlebot.body.txt`", []],
    ["404 reales para URLs inexistentes, sin fallback de navegación", 3, "C", "`04-fortalezas.md`", []],
    ["HTTPS con HSTS, compresión, HTTP/2 y HTTP/3", 2, "C", "`04-fortalezas.md`", []],
    ["Página 404 coherente (canonical, `/404` y compresión)", 1, "N", "Canonical a una URL que redirige; `/404` responde 200", ["SEO-T-013"]],
    ["Caché y validadores estables entre deploys", 1, "P", "`/assets/*` inmutable; ETag cambia en cada deploy", ["SEO-T-012"]],
    ["Las URLs publicadas no exponen identificadores internos", 1, "P", "IDs de Drive en las URLs de Psicositas", ["SEO-T-016"]],
  ] },
  { nombre: "On-page", peso: 10, criterios: [
    ["Titles y descripciones únicos y completos en las 17 URLs", 3, "C", "`evidence/logs/onpage-check.log`", []],
    ["Un H1 por página", 2, "C", "`04-fortalezas.md`", []],
    ["H1 descriptivos en las páginas clave", 2, "P", "Sí en los servicios; no en la home ni en Sobre mí", ["SEO-S-012"]],
    ["Sin titles que compitan por la misma búsqueda", 1, "P", "«bienestar emocional» en tres titles", ["SEO-S-014"]],
    ["Textos alternativos descriptivos", 1, "P", "Genéricos en Psicositas", ["SEO-T-011"]],
    ["Enlaces con texto descriptivo; externos con `noopener noreferrer`", 2, "C", "`04-fortalezas.md`", []],
    ["`lang`, Open Graph e iconos", 1, "C", "`evidence/logs/onpage-check.log`", []],
  ] },
  { nombre: "Rendimiento y experiencia", peso: 10, criterios: [
    ["LCP móvil de laboratorio ≤ 2,5 s en las 5 rutas medidas", 3, "P", "3 de 5: la home da 3,16 s y `/psi-cositas`, 2,90 s", ["SEO-T-006", "SEO-T-005"]],
    ["LCP de escritorio ≤ 2,5 s", 1, "C", "Máximo 1,20 s", []],
    ["CLS ≤ 0,1", 2, "C", "Máximo 0,037", []],
    ["TBT de laboratorio ≤ 200 ms (indicio de INP, que solo se mide en campo)", 2, "C", "Máximo 193,5 ms en `/terapia-ansiedad` móvil: en el límite", []],
    ["La imagen LCP se carga con prioridad", 1, "P", "Sí en la home; con `loading=\"lazy\"` en `/psi-cositas`", ["SEO-T-005"]],
    ["Imágenes del tamaño en que se muestran", 1, "P", "Logo, fondo de Términos y retrato sobredimensionados", ["SEO-T-014"]],
    ["Sin recursos que bloqueen el render ni JS de terceros pesado", 1, "N", "Google Fonts bloquea el render; los mapas suman unos 450 KB", ["SEO-T-006", "SEO-T-015"]],
    ["Móvil: mismo contenido, sin desbordamiento ni intersticiales, objetivos táctiles suficientes", 2, "C", "`evidence/playwright/mobile-report.json`", []],
    ["Accesibilidad: 0 violaciones serias en axe", 1, "P", "1 seria: contraste en `/contacto`", ["SEO-T-017"]],
  ] },
  { nombre: "Contenido", peso: 12, criterios: [
    ["Una página por servicio, con su intención y su búsqueda principal", 3, "C", "`10`; `content.js`", []],
    ["Textos escritos para el sitio a partir del material de la profesional", 2, "C", "`content.js`, desde el Word (AGENTS.md)", []],
    ["Los servicios responden lo necesario para decidir", 3, "P", "256 a 300 palabras; sin duración, modalidad ni cómo empieza", ["SEO-S-007"]],
    ["Página propia para la terapia en línea", 2, "N", "Solo una tarjeta en `/contacto`", ["SEO-S-006"]],
    ["Contenido informativo publicado (artículos o recursos)", 2, "N", "Ninguno", ["SEO-S-010"]],
    ["Ninguna página indexable anuncia contenido que no existe", 1, "N", "6 recursos «Próximamente»", ["SEO-S-010"]],
    ["Talleres y Psicositas explican qué ofrecen", 1, "P", "Talleres, lo básico; Psicositas, 22 palabras propias", ["SEO-S-011", "SEO-S-020"]],
    ["El nicho diferencial está desarrollado", 1, "P", "Imagen corporal y Brainspotting, solo mencionados", ["SEO-S-017", "SEO-S-018", "SEO-S-019"]],
  ] },
  { nombre: "E-E-A-T y YMYL", peso: 12, criterios: [
    ["Sobre mí con formación, enfoque y experiencia", 2, "C", "`/sobre-mi`, 778 palabras", []],
    ["Identificación completa: nombre, código y colegio (art. 43)", 3, "P", "Código sin colegio ni apellidos", ["SEO-S-003"]],
    ["Ayuda en crisis donde se menciona el riesgo", 3, "N", "Ningún número en todo el sitio", ["SEO-S-002"]],
    ["Firma y fecha de revisión en el contenido clínico", 2, "N", "Ninguna", ["SEO-S-004"]],
    ["Afirmaciones clínicas con fuente o redacción prudente", 2, "P", "9 de las 16 revisadas necesitan fuente o reescritura", ["SEO-S-004"]],
    ["Política de privacidad completa", 2, "P", "70 palabras; sin responsable ni derecho de acceso", ["SEO-S-005"]],
    ["Contacto, sedes, términos y políticas de pago publicados", 1, "C", "`/contacto` y `/terminos-y-condiciones`", []],
    ["Aviso de que el contenido no sustituye la atención, visible donde se lee", 1, "P", "Solo en el aviso legal (`12`, sección 6)", ["SEO-S-002"]],
  ] },
  { nombre: "SEO local", peso: 6, excluida: "Sin acceso a Business Profile: no se sabe si hay ficha, ni su estado, su categoría o sus reseñas. El NAP del sitio sí se revisó (`13`), pero sin la ficha la categoría no se puede evaluar.", hallazgos: ["SEO-S-009", "SEO-S-016"] },
  { nombre: "Datos estructurados", peso: 5, criterios: [
    ["JSON-LD en el HTML de las 17 URLs, sin errores de sintaxis", 3, "C", "`evidence/logs/schema-check.log`", []],
    ["Un `@graph` por página con `@id` estables", 2, "C", "`04-fortalezas.md`", []],
    ["Solo tipos de schema.org", 2, "N", "`Psychologist` no existe", ["SEO-T-002"]],
    ["Migas de pan en las páginas con jerarquía", 1, "P", "Falta en `/contacto`", ["SEO-T-001"]],
    ["La Person se puede desambiguar (identificador, colegio y ProfilePage)", 2, "N", "Solo nombre y profesión", ["SEO-S-013"]],
    ["Sin marcado no elegible o que no coincide con lo visible", 1, "C", "Sin FAQPage, reseñas, horarios ni precios (`14`)", []],
  ] },
  { nombre: "Autoridad externa", peso: 4, excluida: "Sin datos de enlaces entrantes: no hay acceso al informe de Enlaces de Search Console ni a otra fuente verificable (`17`).", hallazgos: ["SEO-S-008"] },
  { nombre: "Medición", peso: 3, criterios: [
    ["Search Console verificada y con datos", 3, "N", "Sin rastro público de verificación", ["SEO-S-001"]],
    ["Sitemap enviado a Search Console", 1, "N", "Depende de la verificación", ["SEO-S-001"]],
    ["Conversiones medidas sin datos personales", 2, "N", "Ningún evento", ["SEO-S-015"]],
    ["El seguimiento que existe está declarado en la política de privacidad", 1, "C", "`content.js:137`", []],
    ["Informe periódico con línea base", 1, "N", "No existe", ["SEO-S-015"]],
  ] },
  { nombre: "CI/CD", peso: 3, criterios: [
    ["`check-seo.mjs` corre en el build y bloquea el deploy si falla", 3, "C", "`04-fortalezas.md`", []],
    ["El gate detecta regresiones reales", 2, "N", "Deja pasar 6 de 7 mutaciones", ["SEO-T-009"]],
    ["Build determinista y lint limpio", 1, "C", "`evidence/logs/dist-hashes-*.txt` y `lint.log`", []],
    ["Sincronización programada fiable y sin riesgo de catálogo vacío", 2, "N", "1 ejecución programada en 33 h", ["SEO-T-007", "SEO-T-008"]],
    ["Workflow con permisos mínimos y acciones al día", 1, "P", "Permisos mínimos; `checkout@v3` y Node sin fijar", ["SEO-T-018"]],
  ] },
];

// Autocomprobación: pesos, estados y que cada hallazgo de las dos sesiones caiga en alguna categoría.
const hallazgos = [
  ...JSON.parse(await readFile(new URL("../data/findings-tecnicos.json", import.meta.url), "utf8")),
  ...JSON.parse(await readFile(new URL("../data/findings-estrategicos.json", import.meta.url), "utf8")),
];
const porId = new Map(hallazgos.map((f) => [f.id, f]));
assert.equal(CATEGORIAS.reduce((s, c) => s + c.peso, 0), 100);
const usados = new Set();
for (const c of CATEGORIAS) {
  const ids = c.excluida ? c.hallazgos : c.criterios.flatMap((k) => k[4]);
  for (const id of ids) { assert.ok(porId.has(id), `${c.nombre}: ${id} no existe`); usados.add(id); }
  for (const [texto, peso, estado] of c.criterios ?? []) {
    assert.ok([1, 2, 3].includes(peso), texto);
    assert.ok(estado in VALOR, texto);
  }
}
assert.deepEqual([...porId.keys()].filter((id) => !usados.has(id)), [], "hallazgos sin categoría");
const p0 = hallazgos.filter((f) => f.severidad === "P0");
const p1 = hallazgos.filter((f) => f.severidad === "P1");
// Etiqueta corta de cada P1 para la primera línea; si aparece un P1 nuevo, hay que agregarla aquí.
const CORTO = { "SEO-S-002": "no hay ayuda en crisis", "SEO-S-003": "la identificación profesional está incompleta" };
assert.ok(p1.every((f) => f.id in CORTO), "falta la etiqueta corta de un P1");

const verificables = CATEGORIAS.filter((c) => !c.excluida);
const pesoVerificable = verificables.reduce((s, c) => s + c.peso, 0);
const filas = CATEGORIAS.map((c) => {
  if (c.excluida) return { nombre: c.nombre, peso: c.peso, excluida: true, motivo: c.excluida, hallazgos: c.hallazgos };
  const max = c.criterios.reduce((s, k) => s + k[1], 0);
  const obtenido = c.criterios.reduce((s, k) => s + k[1] * VALOR[k[2]], 0);
  const porcentaje = (100 * obtenido) / max;
  const pesoRedistribuido = (100 * c.peso) / pesoVerificable;
  const ids = [...new Set(c.criterios.flatMap((k) => k[4]))];
  return { nombre: c.nombre, peso: c.peso, peso_redistribuido: pesoRedistribuido, porcentaje, puntos: (pesoRedistribuido * porcentaje) / 100,
    en_juego: pesoRedistribuido * (1 - porcentaje / 100), hallazgos: ids,
    criterios: c.criterios.map(([criterio, peso, estado, evidencia, h]) => ({ criterio, peso, estado: ETIQUETA[estado], evidencia, hallazgos: h })) };
});
const calculadas = filas.filter((f) => !f.excluida);
const puntaje = calculadas.reduce((s, f) => s + f.puntos, 0);
const sinRedistribuir = calculadas.reduce((s, f) => s + (f.peso * f.porcentaje) / 100, 0);
assert.ok(Math.abs(puntaje - (100 * sinRedistribuir) / pesoVerificable) < 1e-9);
const rango = [sinRedistribuir, sinRedistribuir + (100 - pesoVerificable)];

const num = (x, d = 1) => x.toFixed(d).replace(".", ",");
const salida = { fecha: FECHA, puntaje: Math.round(puntaje), puntaje_exacto: puntaje, cobertura: pesoVerificable,
  rango_con_excluidas: rango, p0_abiertos: p0.map((f) => f.id), p1_abiertos: p1.map((f) => f.id), categorias: filas };
await writeFile(new URL("../data/scorecard.json", import.meta.url), `${JSON.stringify(salida, null, 2)}\n`);

const estadoP0 = p0.length
  ? `**Hay ${p0.length} P0 abierto(s): ${p0.map((f) => f.id).join(", ")}.** Se resuelven antes que cualquier otra tarea.`
  : `**No hay ningún P0 abierto**, ni técnico ni estratégico. Sí hay ${p1.length} P1, los dos de confianza en un tema de salud: ${p1.map((f) => `${CORTO[f.id]} (${f.id})`).join(" y ")}.`;
const md = [
  `# 20 — Scorecard interno: ${salida.puntaje}/100, ${p0.length ? `${p0.length} P0 abierto(s)` : "sin P0 abiertos"}`,
  "",
  estadoP0,
  "",
  `> Generado por \`scripts/scorecard.mjs\` (${FECHA}). Para volver a puntuar después de una ola, cambia el estado de los criterios en ese script y vuelve a ejecutarlo. Los mismos datos están en \`data/scorecard.json\`.`,
  "",
  "**Es una medida interna para seguir el avance de este plan. No es una métrica de Google** y no predice posiciones ni tráfico. Google no publica un puntaje de este tipo.",
  "",
  "## Resultado",
  "",
  `- **Puntaje: ${salida.puntaje}/100** (${num(puntaje, 2)} sin redondear).`,
  `- **Cobertura: ${pesoVerificable} %.** Se excluyeron SEO local (6) y Autoridad externa (4) porque no hay datos verificables, y su peso se repartió en proporción entre las demás categorías.`,
  `- **Sensibilidad.** Con las dos categorías excluidas en 0, el puntaje sería ${num(rango[0], 0)}; con las dos en 100, ${num(rango[1], 0)}.`,
  "- **Rendimiento solo con datos de laboratorio.** CrUX no tiene datos de campo del sitio (Sesión 1, B7).",
  "",
  "| Categoría | Peso | Peso redistribuido | Cumplimiento | Puntos | Puntos en juego | Hallazgos abiertos |",
  "|---|---|---|---|---|---|---|",
  ...filas.map((f) => f.excluida
    ? `| ${f.nombre} | ${f.peso} | Excluida | — | — | — | ${f.hallazgos.join(", ")} |`
    : `| ${f.nombre} | ${f.peso} | ${num(f.peso_redistribuido)} | ${num(f.porcentaje, 0)} % | ${num(f.puntos)} | ${num(f.en_juego)} | ${f.hallazgos.join(", ") || "—"} |`),
  `| **Total** | **100** | **100** | | **${num(puntaje)}** | **${num(100 - puntaje)}** | |`,
  "",
  "«Puntos en juego» es lo que sumaría la categoría si cumpliera todos sus criterios. Lo que más puede subir el puntaje es E-E-A-T y YMYL, y después Contenido: las olas 4 y 5 del roadmap (`21`).",
  "",
  "## Método",
  "",
  "1. Cada categoría tiene una lista de criterios verificables, cada uno con un peso: **3** si es imprescindible para indexar o para la confianza, **2** si es importante y **1** si es incremental.",
  "2. Cada criterio se marca **Cumple** (1), **Parcial** (0,5) o **No cumple** (0), con la evidencia de las Sesiones 1 y 2.",
  "3. El cumplimiento de la categoría es la suma de peso × valor, dividida por la suma de los pesos.",
  "4. Las categorías sin datos verificables se excluyen. El puntaje es la suma de peso de la categoría × cumplimiento, dividida por la suma de los pesos de las categorías incluidas. Equivale a repartir su peso en proporción entre las demás.",
  "5. Cada hallazgo abierto, técnico (`03`) o estratégico (`19`), está asignado a una categoría. El script comprueba que no quede ninguno sin asignar.",
  "",
  "**Los criterios y sus pesos los define esta auditoría.** Son un juicio, explícito para que se pueda discutir. Para comparar el puntaje en el tiempo, hay que mantener la misma rúbrica.",
  "",
  "## Criterios por categoría",
  "",
  ...filas.flatMap((f) => f.excluida
    ? [`### ${f.nombre} (excluida)`, "", f.motivo, "", `Hallazgos de la categoría: ${f.hallazgos.join(", ")}. Se incluye cuando haya acceso a ${f.nombre === "SEO local" ? "Business Profile (IMP-029)" : "Search Console (IMP-001)"}.`, ""]
    : [`### ${f.nombre}: ${num(f.porcentaje, 0)} %`, "", "| Criterio | Peso | Estado | Evidencia | Hallazgo |", "|---|---|---|---|---|",
      ...f.criterios.map((k) => `| ${k.criterio} | ${k.peso} | ${k.estado} | ${k.evidencia} | ${k.hallazgos.join(", ") || "—"} |`), ""]),
  "## Cuándo volver a puntuar",
  "",
  "- Al cerrar cada ola del roadmap (`21`), con la misma rúbrica.",
  "- Cuando haya acceso a Search Console o a Business Profile: se suman las categorías excluidas y la cobertura sube al 100 %. **Entonces el puntaje no es comparable con el anterior**; conviene anotar los dos.",
  "",
].join("\n");
await writeFile(new URL("../20-scorecard.md", import.meta.url), md);
process.stdout.write(`Puntaje ${num(puntaje, 2)} (cobertura ${pesoVerificable} %, rango ${num(rango[0])}–${num(rango[1])}); P0 ${p0.length}, P1 ${p1.length}\n`);
