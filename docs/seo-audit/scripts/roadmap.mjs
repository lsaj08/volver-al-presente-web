// Roadmap de implementación y decisiones pendientes de la Sesión 2. Fuente única de
// 21-roadmap-implementacion.md, 22-pendientes-de-aprobacion.md y data/roadmap.json.
// Uso: node docs/seo-audit/scripts/roadmap.mjs (después de findings.mjs y findings-estrategicos.mjs).
import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";

const FECHA = "2026-12-03";
// Estado de implementación (Sesión 3). Las tareas sin entrada están pendientes.
const IMPLEMENTADO = "Implementado y desplegado en producción (120e09c, verificado el 2026-12-08)";
const ESTADO = Object.fromEntries(["IMP-002", "IMP-003", "IMP-004", "IMP-005", "IMP-009", "IMP-011"].map((id) => [id, IMPLEMENTADO]));
ESTADO["IMP-022"] = "Borrador con noindex en producción, verificado el 2026-12-10 (`seguimiento/2026-12-10.md`). Para indexarlo espera revisión clínica, D-16 y 9 marcadores: `pr/contenido-terapia-en-linea.md`";
ESTADO["IMP-027"] = "5 de 5 artículos en producción con noindex, verificados el 2026-12-10 (`seguimiento/2026-12-10.md`): /recursos/limites-sin-culpa, /recursos/relacion-con-la-comida, /recursos/primera-sesion, /recursos/imagen-corporal-positiva y /recursos/ansiedad-cuando-pedir-ayuda. Para indexarlos esperan revisión clínica y marcadores: `pr/contenido-limites-sin-culpa.md`, `pr/contenido-relacion-con-la-comida.md`, `pr/contenido-primera-sesion.md`, `pr/contenido-imagen-corporal-positiva.md`, `pr/contenido-ansiedad-cuando-pedir-ayuda.md`";
const ESFUERZOS = { S: "S (<1 h)", M: "M (<1 día)", L: "L (>1 día)" };
const SEVERIDADES = ["P0", "P1", "P2", "P3", "P4"];
const SERVICIOS_DIST = "dist/terapia-{ansiedad,depresion,trauma}/index.html dist/imagen-corporal-conducta-alimentaria/index.html dist/autocuidado-limites-autoestima/index.html dist/estres-perfeccionismo/index.html";
const OLAS = [
  ["P0", "Problemas que impiden indexar o que ponen en riesgo a las personas usuarias. Se resuelven antes que todo lo demás."],
  ["Base técnica y medición", "Correcciones técnicas de esfuerzo S y la línea base de datos. Casi ninguna cambia lo que se ve."],
  ["Quality gates", "Que el build detecte las regresiones. Se detalla en la Sesión 4 del plan."],
  ["Rendimiento y experiencia", "LCP, imágenes, scripts de terceros, accesibilidad y el paquete técnico de Psicositas."],
  ["Confianza (E-E-A-T y YMYL)", "Ayuda en crisis, identificación, autoría, fuentes, privacidad y entidad."],
  ["Contenido", "Página en línea, servicios ampliados, titles, recursos, talleres, artículos y medición de eventos."],
  ["SEO local y autoridad", "Business Profile, directorios, reseñas, colaboraciones y la página condicional de idoneidad."],
];

// Cada tarea: id, título, ola, hallazgos, objetivo, archivos, dependencias (tareas), decisiones (D-xx),
// esfuerzo, riesgo, aprobación (Sí/No y detalle), criterios de aceptación y, si es quick win, su orden y motivo.
const TAREAS = [
  { id: "IMP-001", titulo: "Verificar Search Console, enviar el sitemap y exportar los datos", ola: 1, hallazgos: ["SEO-S-001"],
    objetivo: "Tener datos reales de búsqueda e indexación. También habilita la inclusión del sitio en las funciones de IA y el informe de Enlaces.",
    archivos: ["Ninguno del repositorio: un registro TXT en el DNS de Squarespace", "Exportaciones en `docs/seo-audit/inputs/gsc/`"],
    dependencias: [], decisiones: ["D-22"], esfuerzo: "S", riesgo: "Muy bajo: un registro TXT no afecta al sitio.",
    aprobacion: ["Sí", "Acceso a la cuenta de Google y al DNS (D-22)."],
    criterios: ["`nslookup -type=TXT psicomarcelazamora.com` muestra `google-site-verification=…`.", "Las 7 exportaciones de `18-medicion.md` están en `inputs/gsc/`, y `gsc-notas.md` dice el tipo de propiedad, el estado del sitemap y si el sitio está incluido en las funciones de IA."],
    quick: [3, "Sin código y sin riesgo. Sin estos datos no se puede medir nada del plan."] },
  { id: "IMP-002", titulo: "Migas de pan en /contacto", ola: 1, hallazgos: ["SEO-T-001"],
    objetivo: "Que `/contacto` publique su BreadcrumbList, como las páginas de servicio.",
    archivos: ["`src/pages/Contacto.jsx:85-90`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Muy bajo.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`npm run build && grep -o '\"@type\":\"BreadcrumbList\"' dist/contacto/index.html | wc -l` → `1`.", "Los criterios de SEO-T-001 en `03`."],
    quick: [4, "Una línea. Va en el mismo cambio que IMP-003 e IMP-009."] },
  { id: "IMP-003", titulo: "Quitar el tipo inexistente `Psychologist` de las sedes", ola: 1, hallazgos: ["SEO-T-002"],
    objetivo: "Que el JSON-LD de las 17 páginas use solo tipos de schema.org.",
    archivos: ["`src/data/seo.js:38`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Muy bajo: `check-seo.mjs` sigue reconociendo las sedes.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`grep -c Psychologist src/data/seo.js` → `0`.", "`scripts/schema-check.mjs` sin líneas «tipo desconocido»."],
    quick: [4, "Una línea. Va en el mismo cambio que IMP-002 e IMP-009."] },
  { id: "IMP-004", titulo: "Impedir que Psicositas se publique vacía", ola: 1, hallazgos: ["SEO-T-008"],
    objetivo: "Que un Drive sin imágenes o un push sin las variables de WIF no vacíen el catálogo publicado.",
    archivos: ["`scripts/sync-psi-cositas.mjs:54-55` y `:79-87`", "`.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:31,35,39`"],
    dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo. Se prueba con un `fetch` simulado, sin ejecutar el sync contra Drive.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["Con un `fetch` simulado que devuelve `{ files: [] }`, el sync termina con un código distinto de 0 y no modifica `public/psi-cositas-images/`.", "Los demás criterios de SEO-T-008 en `03`."],
    quick: [5, "Evita el peor fallo posible de Psicositas con una guarda de pocas líneas."] },
  { id: "IMP-005", titulo: "`lastmod` fiable o sin `lastmod`", ola: 1, hallazgos: ["SEO-T-003"],
    objetivo: "Que el sitemap no declare como modificadas, en cada build, páginas que no cambiaron.",
    archivos: ["`scripts/prerender.mjs:49-53`", "`scripts/check-seo.mjs:110`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`npm run build && grep -c '<lastmod>' dist/sitemap.xml` → `0`, o fechas distintas por ruta si se eligen fechas reales.", "Dos builds en días distintos sin cambios de contenido dan el mismo `sha256sum dist/sitemap.xml`."],
    quick: [7, "Cambio pequeño en el prerender, sin efecto visible."] },
  { id: "IMP-006", titulo: "Redirigir `/index` y `//sobre-mi`, y página 404 coherente", ola: 1, hallazgos: ["SEO-T-010", "SEO-T-013"],
    objetivo: "Que no haya variantes indexables de una página y que la 404 no declare un canonical ni responda 200 en `/404`.",
    archivos: ["`public/staticwebapp.config.json`", "`scripts/prerender.mjs:16,22,25`", "`src/hooks/usePageMeta.js:58-59`", "`scripts/check-seo.mjs:20`"],
    dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo. En el preview hay que comprobar que `/` sigue respondiendo 200 y sin bucle.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`curl -s -o /dev/null -w '%{http_code} %{redirect_url}\\n' https://psicomarcelazamora.com/index` → `301 https://psicomarcelazamora.com/`.", "`npm run build && grep -c 'rel=\"canonical\"' dist/404.html` → `0`."] },
  { id: "IMP-007", titulo: "Sincronización programada fiable e higiene del workflow", ola: 1, hallazgos: ["SEO-T-007", "SEO-T-018"],
    objetivo: "Que Psicositas se actualice cuando está previsto y que el workflow use acciones y versiones al día.",
    archivos: ["`.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:4-5,26,30-33`", "`package.json` (`engines`)"],
    dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo para el cron. Medio si se elige un disparo externo, por el token nuevo.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`grep -cE 'checkout@v4|cache: npm' .github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml` → `2`.", "24 h después, `gh run list --event schedule` muestra las ejecuciones esperadas (criterio de SEO-T-007 en `03`)."] },
  { id: "IMP-008", titulo: "Caché de un año para las miniaturas versionadas", ola: 1, hallazgos: ["SEO-T-012"],
    objetivo: "Que las imágenes de Psicositas, que cambian de nombre cuando cambian, no se vuelvan a descargar cada 30 segundos.",
    archivos: ["`public/staticwebapp.config.json`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo, mientras el nombre cambie con el contenido (IMP-015 lo mantiene).",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`curl -sI https://psicomarcelazamora.com/psi-cositas-images/<archivo>-thumb.webp | grep -i cache-control` → `public, max-age=31536000, immutable`."] },
  { id: "IMP-009", titulo: "Ampliar `check-seo.mjs` para que detecte regresiones reales", ola: 2, hallazgos: ["SEO-T-009", "SEO-S-002"],
    objetivo: "Que el build falle ante las mutaciones que hoy deja pasar y que proteja lo que agreguen las olas 4 y 5: bloque de crisis, firma, JSON-LD y ausencia de `[COMPLETAR`.",
    archivos: ["`scripts/check-seo.mjs:15-110`", "Base: `docs/seo-audit/scripts/check-seo-propuesta.mjs`"],
    dependencias: ["IMP-002", "IMP-003"], decisiones: [], esfuerzo: "S", riesgo: "Bajo. La lista cerrada de tipos obliga a ampliarla con cada JSON-LD nuevo, que es lo que se busca.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`npm run build && bash docs/seo-audit/scripts/check-seo-mutaciones.sh` → `base` en PASS y todas las demás en «FAIL (lo detecta)».", "Con IMP-016 publicado, quitar el número de crisis de `/terapia-depresion` hace fallar el build."],
    quick: [4, "Con IMP-002 e IMP-003, un solo cambio que deja el gate protegiendo todo lo que viene."] },
  { id: "IMP-010", titulo: "Línea base de medición sin código nuevo (opción A)", ola: 1, hallazgos: ["SEO-S-015"],
    objetivo: "Saber desde ya de dónde vienen los contactos, sin agregar scripts al sitio.",
    archivos: ["Ninguno del sitio: plantilla de respuesta de WhatsApp con «¿cómo nos encontraste?»", "Informes en `docs/seo-audit/informes/AAAA-MM.md`"],
    dependencias: ["IMP-001"], decisiones: ["D-18"], esfuerzo: "S", riesgo: "Ninguno nuevo. La atribución manual es imprecisa.",
    aprobacion: ["Sí", "Cambia cómo se responden los mensajes (D-18)."],
    criterios: ["La plantilla de WhatsApp incluye «¿cómo nos encontraste?».", "El primer informe mensual está en `docs/seo-audit/informes/`, con la línea base de Search Console."] },
  { id: "IMP-011", titulo: "Imagen LCP de /psi-cositas sin `loading=\"lazy\"`", ola: 3, hallazgos: ["SEO-T-005"],
    objetivo: "Que la imagen más grande de `/psi-cositas` en móvil se cargue con prioridad.",
    archivos: ["`src/pages/PsiCositas.jsx:104-110`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo.",
    aprobacion: ["No", "No cambia lo que se ve."],
    criterios: ["`curl -s https://psicomarcelazamora.com/psi-cositas | grep -o '<img[^>]*resourceCard__image[^>]*>' | head -1` → sin `loading=\"lazy\"` y con `fetchpriority=\"high\"`."],
    quick: [6, "Un atributo en las primeras miniaturas."] },
  { id: "IMP-012", titulo: "LCP móvil de la home: fuentes sin bloqueo e imágenes a su tamaño", ola: 3, hallazgos: ["SEO-T-006", "SEO-T-014"],
    objetivo: "Bajar el LCP móvil de laboratorio de la home de 3,16 s a 2,5 s o menos, y dejar de servir imágenes sobredimensionadas.",
    archivos: ["`index.html:14-19`", "`src/pages/Home.jsx:122`", "`src/components/Header.jsx:44-47`", "`src/styles/terms.css:7`", "`src/pages/SobreMi.jsx:59-62`"],
    dependencias: [], decisiones: [], esfuerzo: "M", riesgo: "Medio: el cambio de fuentes puede causar un salto de texto o un pequeño CLS. Hay que comparar capturas antes y después.",
    aprobacion: ["No", "No debe cambiar lo que se ve: se comprueba con capturas."],
    criterios: ["`scripts/lighthouse.mjs`: mediana de LCP móvil de `/` ≤ 2,5 s en `data/performance-baseline.json`.", "`npm run build && find dist/assets -name '*.jpg' -size +200k` sin resultados."] },
  { id: "IMP-013", titulo: "Mapas de /contacto sin 450 KB de JavaScript", ola: 3, hallazgos: ["SEO-T-015"],
    objetivo: "Cargar los mapas solo cuando la persona los pide, o reemplazarlos por una imagen con enlace.",
    archivos: ["`src/pages/Contacto.jsx:175` y `:216-222`"], dependencias: [], decisiones: [], esfuerzo: "M", riesgo: "Bajo en lo técnico.",
    aprobacion: ["Sí", "De diseño: cambia cómo se ven los mapas (AGENTS.md)."],
    criterios: ["Lighthouse móvil en `/contacto`: menos de 250 KB de JS transferido (`transferBytesByType.Script`)."] },
  { id: "IMP-014", titulo: "Contraste de las etiquetas de sección en /contacto", ola: 3, hallazgos: ["SEO-T-017"],
    objetivo: "Llegar al contraste de 4,5:1 que pide WCAG 1.4.3.",
    archivos: ["`src/styles/contacto.css:369-376`"], dependencias: [], decisiones: [], esfuerzo: "S", riesgo: "Bajo: un cambio de color leve.",
    aprobacion: ["Sí", "De diseño: cambia un color (AGENTS.md)."],
    criterios: ["`scripts/mobile-a11y.mjs` → `/contacto: axe sin violaciones`."] },
  { id: "IMP-015", titulo: "Paquete técnico de Psicositas, en un solo cambio de URLs", ola: 3, hallazgos: ["SEO-T-004", "SEO-T-011", "SEO-T-016", "SEO-T-019", "SEO-S-011"],
    objetivo: "Que las URLs de imagen cambien una sola vez: sin IDs de Drive, con nombres que solo cambian con el contenido, `alt` descriptivos con tamaño y, si D-09 lo decide, paginación rastreable.",
    archivos: ["`src/pages/PsiCositas.jsx:21-52` y `:104-110`", "`scripts/prerender.mjs:16`", "`scripts/sync-psi-cositas.mjs:25,51,59-60,69-75,84-85`"],
    dependencias: ["IMP-004"], decisiones: ["D-09"], esfuerzo: "L", riesgo: "Medio: todas las URLs de imagen cambian una vez, y los enlaces `?pagina=N` ya publicados deben seguir funcionando.",
    aprobacion: ["Sí", "D-09 decide si la galería se indexa y cómo se describe."],
    criterios: ["`curl -s https://psicomarcelazamora.com/psi-cositas | grep -oE 'psi-cositas-images/[A-Za-z0-9_-]{25,}-[0-9]+' | wc -l` → `0`.", "`curl -s https://psicomarcelazamora.com/psi-cositas | grep -c 'alt=\"Abrir foto de Psicositas'` → `0`.", "Los criterios de SEO-T-004 y SEO-T-019 en `03`, según lo que decida D-09."] },
  { id: "IMP-016", titulo: "Bloque de ayuda en crisis", ola: 4, hallazgos: ["SEO-S-002"],
    objetivo: "Que nadie llegue a una página que nombra el riesgo sin saber adónde pedir ayuda.",
    archivos: ["`src/data/content.js` (texto del bloque, junto a la línea 495)", "`src/components/ServiceDetailPage.jsx`", "`src/pages/AvisoLegal.jsx:22-26`", "`src/components/Footer.jsx`"],
    dependencias: [], decisiones: ["D-13"], esfuerzo: "S", riesgo: "Bajo. Cambia el footer, y el número hay que revisarlo una vez al año.",
    aprobacion: ["Sí", "Texto, ubicación y diseño del footer (D-13)."],
    criterios: ["El número se reverificó con el CPPCR la semana de la publicación; la fecha queda en el mensaje del commit.", "`curl -s https://psicomarcelazamora.com/terapia-depresion | grep -c '800-2737869'` → `1` o más, y lo mismo con `9-1-1`.", "`grep -L 'Ayuda en crisis' dist/index.html dist/*/index.html` no devuelve nada (con el texto que se apruebe)."],
    quick: [1, "El único cambio que protege directamente a las personas. Un bloque de texto y un enlace."] },
  { id: "IMP-017", titulo: "Identificación profesional completa (art. 43)", ola: 4, hallazgos: ["SEO-S-003"],
    objetivo: "Que Sobre mí identifique a la profesional sin ambigüedad: el nombre aprobado y el código con el nombre del Colegio de Profesionales en Psicología de Costa Rica.",
    archivos: ["`src/data/content.js:212`", "`src/pages/SobreMi.jsx:134-147`"],
    dependencias: [], decisiones: ["D-01", "D-02"], esfuerzo: "S", riesgo: "Muy bajo.",
    aprobacion: ["Sí", "Nombre y datos de colegiatura (D-01 y D-02)."],
    criterios: ["`curl -s https://psicomarcelazamora.com/sobre-mi | grep -c 'Colegio de Profesionales en Psicología'` → `1` o más.", "El nombre publicado en Sobre mí es el aprobado en D-01."],
    quick: [2, "Un dato que ya existe, completado. Es una obligación del Código de Ética, además de una señal de confianza."] },
  { id: "IMP-018", titulo: "Firma y fecha de revisión en servicios y artículos", ola: 4, hallazgos: ["SEO-S-004"],
    objetivo: "Que cada contenido clínico diga quién lo escribió, con enlace a Sobre mí, y cuándo se revisó.",
    archivos: ["`src/components/ServiceDetailPage.jsx`", "`src/data/content.js` (fecha de revisión por servicio)"],
    dependencias: ["IMP-017"], decisiones: ["D-14"], esfuerzo: "S", riesgo: "Bajo. La fecha se mantiene a mano: no es la del build.",
    aprobacion: ["Sí", "Formato de la firma (D-14)."],
    criterios: [`\`grep -L 'Última revisión' ${SERVICIOS_DIST}\` no devuelve nada.`, "Dos builds en días distintos muestran la misma fecha de revisión."] },
  { id: "IMP-019", titulo: "Fuentes y reescritura de las afirmaciones clínicas", ola: 4, hallazgos: ["SEO-S-004", "SEO-S-018"],
    objetivo: "Que cada afirmación clínica tenga una fuente verificable o una redacción sin promesas, y que Sobre mí explique sus enfoques (Brainspotting y Terapia Breve Estratégica) y los años de su formación y experiencia.",
    archivos: ["`src/data/content.js` (las líneas de la tabla de `12`, sección 4, y `:147,213-215`)", "`src/pages/SobreMi.jsx:134-147`"],
    dependencias: [], decisiones: ["D-14", "D-21"], esfuerzo: "M", riesgo: "Bajo. Requiere la revisión clínica de la profesional.",
    aprobacion: ["Sí", "Cada reescritura y cada fuente (D-14), y los años (D-21)."],
    criterios: ["Las filas 2 a 9, 14 y 15 de la tabla de `12` quedan resueltas, con su fuente o su texto nuevo.", "Cada fuente citada responde 200 (agregada a `scripts/referencias-s2.sh`).", "Sobre mí y `/terapia-trauma` no aplican «eficaz», «comprobado» ni «basado en evidencia» a Brainspotting sin una fuente."] },
  { id: "IMP-020", titulo: "Política de privacidad y aviso legal completos", ola: 4, hallazgos: ["SEO-S-005"],
    objetivo: "Que la persona sepa quién trata sus datos, qué terceros intervienen y cómo ejercer sus derechos.",
    archivos: ["`src/pages/LegalPrivacidad.jsx:17-25`", "`src/data/content.js:137`", "`src/pages/AvisoLegal.jsx`"],
    dependencias: [], decisiones: ["D-17"], esfuerzo: "M", riesgo: "Bajo en lo técnico. El contenido lo valida una persona con formación legal.",
    aprobacion: ["Sí", "Con revisión legal (D-17)."],
    criterios: ["`curl -s https://psicomarcelazamora.com/politica-de-privacidad | grep -o -i -E 'responsable|derechos|terceros' | sort -fu | wc -l` → `3`.", "D-17 cerrada en `22`, con constancia de la revisión legal."] },
  { id: "IMP-021", titulo: "`@graph` ampliado: Person identificable, ProfilePage, ContactPage y WebPage", ola: 4, hallazgos: ["SEO-S-013", "SEO-S-003"],
    objetivo: "Implementar las plantillas de `14`, conservando los `@id` actuales.",
    archivos: ["`src/data/seo.js`", "`src/pages/SobreMi.jsx`", "`src/pages/Contacto.jsx`", "`src/components/ServiceDetailPage.jsx`", "`scripts/check-seo.mjs` (tipos permitidos)"],
    dependencias: ["IMP-002", "IMP-003", "IMP-009", "IMP-017"], decisiones: ["D-01", "D-02", "D-03", "D-04", "D-11"], esfuerzo: "M", riesgo: "Bajo, con el gate ampliado.",
    aprobacion: ["No", "La estructura no; los datos nuevos salen de decisiones ya aprobadas. Se omite todo campo marcado `[COMPLETAR]`."],
    criterios: ["Con el render regenerado, `scripts/schema-check.mjs` termina sin errores.", "`grep -l 'COMPLETAR' dist/index.html dist/*/index.html` no devuelve nada.", "Tras el deploy, la prueba de resultados enriquecidos de Google no da errores en `/`, `/sobre-mi`, `/terapia-ansiedad` y `/contacto`."] },
  { id: "IMP-022", titulo: "Crear /terapia-en-linea", ola: 5, hallazgos: ["SEO-S-006"],
    objetivo: "Una página que responda a las búsquedas de terapia en línea, con la especificación de `15`.",
    archivos: ["`src/pages/` (página nueva)", "`src/App.jsx`", "`src/data/seo.js:12` (`SITE_PATHS`)", "`src/data/content.js`"],
    dependencias: ["IMP-009", "IMP-016", "IMP-018"], decisiones: ["D-04", "D-06", "D-16"], esfuerzo: "M", riesgo: "Bajo: una ruta nueva que `check-seo.mjs` cubre.",
    aprobacion: ["Sí", "Validación ética del art. 44 y plataforma (D-16)."],
    criterios: ["`curl -sI https://psicomarcelazamora.com/terapia-en-linea` → `200`; la URL está en el sitemap y se autocanonicaliza.", "`grep -l 'href=\"/terapia-en-linea\"' dist/index.html dist/*/index.html | wc -l` → `9` o más."] },
  { id: "IMP-023", titulo: "Ampliar los 6 servicios con información para decidir", ola: 5, hallazgos: ["SEO-S-007", "SEO-S-017"],
    objetivo: "Que cada servicio diga cómo empieza el proceso, la modalidad, la duración y qué hacer en una crisis, con fuentes y firma. Uno o dos por mes, empezando por imagen corporal.",
    archivos: ["`src/data/content.js` (servicios)", "`src/components/ServiceDetailPage.jsx`"],
    dependencias: ["IMP-016", "IMP-018", "IMP-019", "IMP-022"], decisiones: ["D-03", "D-05", "D-06", "D-07", "D-14"], esfuerzo: "L", riesgo: "Bajo. Requiere la revisión clínica de cada servicio.",
    aprobacion: ["Sí", "Texto de cada servicio."],
    criterios: [`\`grep -L 'href="/terapia-en-linea"' ${SERVICIOS_DIST}\` no devuelve nada.`, "Cada servicio ampliado figura en el informe mensual, con las impresiones de su cluster frente a la línea base."] },
  { id: "IMP-024", titulo: "H1, titles y metas propuestos", ola: 5, hallazgos: ["SEO-S-012", "SEO-S-014"],
    objetivo: "H1 descriptivos en la home y en Sobre mí, titles concretos en recursos, talleres y Psicositas, y el FAQ completo solo en `/contacto`.",
    archivos: ["`src/pages/Home.jsx:89,100`", "`src/data/content.js:145`", "`src/pages/Recursos.jsx:100-101,110`", "`src/pages/PsiCositas.jsx:49-50`", "`src/pages/Talleres.jsx:34-35,44`", "`src/components/FAQ.jsx`"],
    dependencias: [], decisiones: ["D-15"], esfuerzo: "S", riesgo: "Bajo. El H1 de la home es un cambio visual.",
    aprobacion: ["Sí", "Textos y diseño del H1 (D-15)."],
    criterios: ["`curl -s https://psicomarcelazamora.com/ | grep -o '<h1[^>]*>[^<]*'` contiene «sicóloga», y lo mismo en `/sobre-mi`.", "`grep -o '<title>[^<]*' dist/index.html dist/*/index.html | grep -i 'bienestar emocional'` solo devuelve `dist/recursos/index.html`."],
    quick: [8, "Textos ya propuestos en `15`; solo falta elegir."] },
  { id: "IMP-025", titulo: "/recursos sin «Próximamente»", ola: 5, hallazgos: ["SEO-S-010"],
    objetivo: "Que `/recursos` enlace contenido real o quede fuera del índice hasta tenerlo.",
    archivos: ["`src/pages/Recursos.jsx:10-59`", "`src/data/content.js:130-133`"],
    dependencias: [], decisiones: ["D-19"], esfuerzo: "S", riesgo: "Muy bajo.",
    aprobacion: ["Sí", "Publicar o sacar del índice (D-19)."],
    criterios: ["`curl -s https://psicomarcelazamora.com/recursos | grep -c 'Próximamente'` → `0`, o la página lleva `noindex` y sale del sitemap."],
    quick: [9, "Si se elige `noindex` mientras tanto, es una línea."] },
  { id: "IMP-026", titulo: "Completar /talleres", ola: 5, hallazgos: ["SEO-S-020"],
    objetivo: "Que cada taller diga para quién es, qué incluye, cómo se adapta a una empresa y cómo se pide, con enlaces a su servicio.",
    archivos: ["`src/pages/Talleres.jsx:10-25,34-35,44`"], dependencias: ["IMP-024"], decisiones: ["D-20"], esfuerzo: "S", riesgo: "Muy bajo.",
    aprobacion: ["Sí", "Detalles de los talleres (D-20)."],
    criterios: ["`/talleres` enlaza a `/autocuidado-limites-autoestima` y a `/imagen-corporal-conducta-alimentaria`, y su title es el de `15`."] },
  { id: "IMP-027", titulo: "Artículos del calendario editorial", ola: 5, hallazgos: ["SEO-S-010", "SEO-S-017"],
    objetivo: "Publicar los artículos especificados en `15`, a un ritmo de uno o dos por mes, con experiencia propia y fuentes.",
    archivos: ["`src/pages/` y `src/App.jsx` (rutas `/recursos/...`)", "`src/data/seo.js:12` (`SITE_PATHS`)", "`src/data/content.js` o un archivo de datos de artículos"],
    dependencias: ["IMP-016", "IMP-018", "IMP-019", "IMP-025"], decisiones: ["D-14", "D-16"], esfuerzo: "L", riesgo: "Bajo en lo técnico. Revisión clínica y fuentes por artículo; nunca publicación masiva (políticas de spam).",
    aprobacion: ["Sí", "Cada artículo."],
    criterios: ["Cada artículo tiene firma, fecha y fuentes que responden 200, y el bloque de crisis si trata riesgo.", "Cada artículo está en el sitemap, es indexable y lo enlazan `/recursos` y su servicio."] },
  { id: "IMP-028", titulo: "Texto de Psicositas", ola: 5, hallazgos: ["SEO-S-011"],
    objetivo: "Explicar qué son los materiales, quién los hace y cómo se piden, con un title concreto.",
    archivos: ["`src/pages/PsiCositas.jsx:49-62`"], dependencias: [], decisiones: ["D-09"], esfuerzo: "S", riesgo: "Muy bajo. Conviene publicarlo junto con IMP-015.",
    aprobacion: ["Sí", "Qué son y el art. 45 (D-09)."],
    criterios: ["`/psi-cositas` tiene al menos un párrafo introductorio y un title sin «bienestar emocional», o lleva `noindex`."] },
  { id: "IMP-029", titulo: "Business Profile y datos por sede en /contacto", ola: 6, hallazgos: ["SEO-S-009"],
    objetivo: "Una ficha por sede que cumpla las directrices, o ninguna, y `/contacto` con anclas y datos reales por sede.",
    archivos: ["`src/pages/Contacto.jsx:168` (un `id` por sede)", "`src/data/content.js:19-56`", "Business Profile (fuera del repositorio)"],
    dependencias: ["IMP-017"], decisiones: ["D-01", "D-05", "D-10"], esfuerzo: "M", riesgo: "Medio si se crea una ficha que no cumple las directrices: puede suspenderse.",
    aprobacion: ["Sí", "Elegibilidad de cada sede y datos (D-10 y D-05)."],
    criterios: ["D-10 resuelta por escrito, con las tres condiciones confirmadas o descartadas por sede.", "`curl -s https://psicomarcelazamora.com/contacto | grep -c 'id=\"heredia\"'` → `1`, y lo mismo con `san-jose`."] },
  { id: "IMP-030", titulo: "NAP idéntico y perfiles en directorios", ola: 6, hallazgos: ["SEO-S-008"],
    objetivo: "Estar en los directorios donde hoy se decide la búsqueda, con los mismos datos que el sitio.",
    archivos: ["Fuera del repositorio: perfiles en los directorios elegidos", "`inputs/negocio.md` (registro de perfiles)", "`src/data/content.js:60-63` (`SOCIAL_PROFILES`, que alimenta `sameAs`)"],
    dependencias: ["IMP-017", "IMP-029"], decisiones: ["D-01", "D-02", "D-11"], esfuerzo: "M", riesgo: "Bajo. Algunos directorios cobran: es una decisión de negocio.",
    aprobacion: ["Sí", "Qué directorios y qué datos (D-11)."],
    criterios: ["Cada perfil está en `inputs/negocio.md` con su URL y el mismo NAP que el sitio.", "La Person del JSON-LD incluye esos perfiles en `sameAs`."] },
  { id: "IMP-031", titulo: "Política ética de reseñas", ola: 6, hallazgos: ["SEO-S-016"],
    objetivo: "Decidir con la Fiscalía del CPPCR si se piden reseñas y cómo, y responderlas sin confirmar la relación terapéutica.",
    archivos: ["Ninguno del sitio: la respuesta de la Fiscalía se registra en `inputs/negocio.md`"],
    dependencias: ["IMP-029"], decisiones: ["D-12"], esfuerzo: "S", riesgo: "Ético y reputacional si se piden sin validación.",
    aprobacion: ["Sí", "Consulta a la Fiscalía (D-12)."],
    criterios: ["D-12 resuelta por escrito en `22`.", "`grep -l -E 'aggregateRating|\"Review\"' dist/index.html dist/*/index.html` no devuelve nada."] },
  { id: "IMP-032", titulo: "Eventos de conversión sin datos personales (opción B)", ola: 5, hallazgos: ["SEO-S-015"],
    objetivo: "Saber qué páginas generan contactos con los 4 eventos de `18`, sin cookies ni datos personales o de salud.",
    archivos: ["`index.html` (script de la herramienta elegida)", "Enlaces de WhatsApp, agenda, teléfono y mapas en `src/components/Header.jsx`, `Footer.jsx` y `ServiceDetailPage.jsx`, y en `src/pages/Contacto.jsx` y `Talleres.jsx`"],
    dependencias: ["IMP-010", "IMP-020"], decisiones: ["D-18"], esfuerzo: "M", riesgo: "Bajo. Suma un script de terceros: hay que medir LCP e INP antes y después.",
    aprobacion: ["Sí", "Herramienta y política de privacidad (D-18)."],
    criterios: ["Los 4 eventos de `18` se registran sin parámetros fuera de los de su tabla, y ninguno se dispara en los enlaces de crisis.", "La mediana de LCP móvil de la home no empeora frente a la medición anterior en `data/performance-baseline.json`."] },
  { id: "IMP-033", titulo: "Colaboraciones y menciones legítimas", ola: 6, hallazgos: ["SEO-S-008", "SEO-S-020"],
    objetivo: "Menciones y enlaces que nacen de relaciones reales (formación, coworkings, talleres y divulgación), sin compra ni intercambio de enlaces.",
    archivos: ["Fuera del repositorio; registro en `inputs/negocio.md`"],
    dependencias: ["IMP-026", "IMP-030"], decisiones: ["D-11"], esfuerzo: "L", riesgo: "Bajo, mientras se respeten las políticas de spam.",
    aprobacion: ["Sí", "Cada colaboración."],
    criterios: ["Cada mención o enlace está registrado con su URL y la relación real que lo originó.", "El informe trimestral de Enlaces de Search Console (`18`) lo refleja."] },
  { id: "IMP-034", titulo: "Página de evaluación de idoneidad mental, solo si se ofrece", ola: 6, hallazgos: ["SEO-S-019"],
    objetivo: "Si es un servicio, explicar el proceso, los requisitos y cómo solicitarla. Si no, no se crea.",
    archivos: ["`src/pages/` (página nueva)", "`src/App.jsx`", "`src/data/seo.js:12` (`SITE_PATHS`)", "`src/data/content.js:219-220`"],
    dependencias: ["IMP-018"], decisiones: ["D-08"], esfuerzo: "M", riesgo: "Bajo.",
    aprobacion: ["Sí", "Si se ofrece y en qué condiciones (D-08)."],
    criterios: ["D-08 resuelta. Si se ofrece, la página responde 200, es indexable y está en el sitemap; si no, no existe."] },
];

// [id, decisión, quién decide, dónde se analiza]
const DECISIONES = [
  ["D-01", "Nombre público completo y si se usa «Licda.»", "Profesional", "`12` §1, `13`, `14`"],
  ["D-02", "Confirmar que 10195 es el código del CPPCR, la especialidad inscrita si la hay y si existe una consulta de colegiados en línea para enlazarla", "Profesional", "`12` §1, `14`, `17`"],
  ["D-03", "Población que atiende (por ejemplo, edades) ", "Profesional", "`12` §7, `14`"],
  ["D-04", "Si atiende en línea a personas fuera de Costa Rica", "Profesional", "`13`, `14`"],
  ["D-05", "Horario real por sede, o atención solo con cita", "Profesional", "`12` §7, `13`"],
  ["D-06", "Publicar o no el precio de la sesión, y la política de primera sesión (art. 30 del Código de Ética)", "Profesional", "`11`, `12` §7"],
  ["D-07", "Qué no atiende o deriva", "Profesional", "`10`, `12` §7"],
  ["D-08", "Si la evaluación de idoneidad mental es un servicio que ofrece", "Profesional", "`12` §4, `15`"],
  ["D-09", "Psicositas: qué son (art. 45), precio y envío, y si la galería se indexa (incluye la decisión pendiente de la Sesión 1 sobre las fotos)", "Profesional", "`10`, `15`"],
  ["D-10", "Business Profile: si existe ficha, si cada sede cumple las tres condiciones de los coworkings y la dirección exacta", "Profesional, con los coworkings", "`13`"],
  ["D-11", "Perfiles externos (Psychology Today, Psicología y Mente, Huli) y correo público", "Profesional", "`11`, `13`, `14`"],
  ["D-12", "Testimonios y reseñas: consultar a la Fiscalía del CPPCR antes de pedir o publicar cualquiera", "Profesional, con la Fiscalía del CPPCR", "`12` §8, `13`"],
  ["D-13", "Texto y ubicación del bloque de ayuda en crisis, y el enlace del footer", "Profesional y diseño", "`12` §6"],
  ["D-14", "Reescritura de las afirmaciones clínicas, sus fuentes, la firma y la fecha, y la descripción de Brainspotting y Terapia Breve Estratégica", "Profesional", "`12` §3 y §4, `15`"],
  ["D-15", "H1, titles y metas propuestos", "Profesional y diseño", "`12`, `15`"],
  ["D-16", "Página de terapia en línea (validación del art. 44 y plataforma) y temas del calendario editorial", "Profesional", "`15`"],
  ["D-17", "Revisión legal de la política de privacidad y persona responsable de los datos", "Profesional, con asesoría legal", "`12` §5"],
  ["D-18", "Herramienta de medición (A, B o C de `18`) y consentimiento", "Profesional; con asesoría legal si se elige la C", "`18`"],
  ["D-19", "`/recursos`: publicar el primer artículo o sacarla del índice mientras tanto", "Profesional", "`12`, `15`"],
  ["D-20", "Talleres: qué incluye cada uno, el formato para empresas y cómo se piden", "Profesional", "`15`"],
  ["D-21", "Año de inicio de la experiencia y años de cada formación", "Profesional", "`12` §2"],
  ["D-22", "Acceso a Search Console y quién administra el DNS en Squarespace", "Profesional, con quien administre el dominio", "`18`, `inputs/gsc/gsc-notas.md`"],
];

// Autocomprobación de consistencia.
const hallazgos = [
  ...JSON.parse(await readFile(new URL("../data/findings-tecnicos.json", import.meta.url), "utf8")),
  ...JSON.parse(await readFile(new URL("../data/findings-estrategicos.json", import.meta.url), "utf8")),
];
const porId = new Map(hallazgos.map((f) => [f.id, f]));
const tarea = new Map(TAREAS.map((t) => [t.id, t]));
const decision = new Map(DECISIONES.map((d) => [d[0], d]));
TAREAS.forEach((t, i) => {
  assert.equal(t.id, `IMP-${String(i + 1).padStart(3, "0")}`);
  assert.ok(t.ola >= 1 && t.ola <= 6, t.id);
  assert.ok(t.esfuerzo in ESFUERZOS, t.id);
  assert.ok(["Sí", "No"].includes(t.aprobacion[0]), t.id);
  assert.ok(t.hallazgos.length && t.criterios.length && t.archivos.length && t.objetivo && t.riesgo, t.id);
  for (const h of t.hallazgos) assert.ok(porId.has(h), `${t.id}: ${h} no existe`);
  for (const d of t.dependencias) assert.ok(tarea.has(d) && tarea.get(d).ola <= t.ola, `${t.id}: dependencia ${d} inválida o de una ola posterior`);
  for (const d of t.decisiones) assert.ok(decision.has(d), `${t.id}: ${d} no existe`);
  if (t.quick) assert.equal(t.esfuerzo, "S", `${t.id}: un quick win debe ser de esfuerzo S`);
});
DECISIONES.forEach((d, i) => assert.equal(d[0], `D-${String(i + 1).padStart(2, "0")}`));
for (const f of hallazgos) {
  assert.ok(TAREAS.some((t) => t.hallazgos.includes(f.id)), `${f.id} sin tarea`);
  for (const t of f.tareas ?? []) assert.ok(tarea.get(t)?.hallazgos.includes(f.id), `${f.id} cita ${t}, pero esa tarea no lo incluye`);
}
for (const [id] of DECISIONES) assert.ok(TAREAS.some((t) => t.decisiones.includes(id)), `${id} no desbloquea ninguna tarea`);
const dir = new URL("../", import.meta.url);
for (const nombre of (await readdir(dir)).filter((n) => /^(1\d|20)-.*\.md$/.test(n))) {
  const texto = await readFile(new URL(nombre, dir), "utf8");
  for (const ref of texto.match(/IMP-\d{3}/g) ?? []) assert.ok(tarea.has(ref), `${nombre} cita ${ref}, que no existe`);
  for (const ref of texto.match(/\bD-\d{2}\b/g) ?? []) assert.ok(decision.has(ref), `${nombre} cita ${ref}, que no existe`);
}

// Prioridad de una tarea: la severidad de su hallazgo principal (el primero de la lista). Así, una tarea que
// solo toca de paso un P1 no hereda esa prioridad. La de una decisión: la más alta entre las tareas que desbloquea.
const prioridad = (ids) => porId.get(ids[0]).severidad;
const desbloquea = (id) => TAREAS.filter((t) => t.decisiones.includes(id));
const prioridadDecision = (id) => SEVERIDADES[Math.min(...desbloquea(id).map((t) => SEVERIDADES.indexOf(prioridad(t.hallazgos))))];
const json = {
  fecha: FECHA,
  tareas: TAREAS.map(({ quick, aprobacion, esfuerzo, ...t }) => ({ ...t, prioridad: prioridad(t.hallazgos), esfuerzo: ESFUERZOS[esfuerzo],
    requiere_aprobacion: aprobacion[0], aprobacion_detalle: aprobacion[1], quick_win: quick ? quick[0] : null, estado: ESTADO[t.id] ?? "Pendiente" })),
  decisiones: DECISIONES.map(([id, texto, quien, donde]) => ({ id, decision: texto.trim(), quien, donde, desbloquea: desbloquea(id).map((t) => t.id),
    prioridad: prioridadDecision(id) })),
};
await writeFile(new URL("../data/roadmap.json", import.meta.url), `${JSON.stringify(json, null, 2)}\n`);

const lista = (xs) => xs.join(", ") || "—";
const conteo = (ts) => ["S", "M", "L"].map((e) => `${ts.filter((t) => t.esfuerzo === e).length} ${e}`).join(", ");
const quick = TAREAS.filter((t) => t.quick).sort((a, b) => a.quick[0] - b.quick[0]);
const mermaid = [
  "```mermaid",
  "flowchart LR",
  ...OLAS.slice(1).flatMap(([nombre], i) => [`  subgraph O${i + 1}["Ola ${i + 1}: ${nombre}"]`,
    ...TAREAS.filter((t) => t.ola === i + 1).map((t) => `    ${t.id.replace("-", "")}["${t.id}"]`), "  end"]),
  ...TAREAS.flatMap((t) => t.dependencias.map((d) => `  ${d.replace("-", "")} --> ${t.id.replace("-", "")}`)),
  "```",
];
const md21 = [
  "# 21 — Roadmap de implementación",
  "",
  `> Generado por \`scripts/roadmap.mjs\` (Sesión 2, ${FECHA}), junto con \`22-pendientes-de-aprobacion.md\` y \`data/roadmap.json\`. Para cambiar una tarea, edita ese script y vuelve a ejecutarlo.`,
  "",
  `Une los ${hallazgos.filter((f) => f.id.startsWith("SEO-T")).length} hallazgos técnicos de la Sesión 1 (\`03\`) y los ${hallazgos.filter((f) => f.id.startsWith("SEO-S")).length} estratégicos de la Sesión 2 (\`19\`) en ${TAREAS.length} tareas. Cada hallazgo tiene al menos una tarea; el script lo comprueba.`,
  "",
  "**Cómo se usa:**",
  "",
  "- **Nada se implementa sin aprobación.** La columna **Aprobado** queda vacía para que la llene quien decide. Las tareas que dependen de una decisión (D-xx) esperan a que esté resuelta en `22`.",
  "- **Las olas ordenan el trabajo, pero los quick wins se pueden adelantar.** Ninguno depende de una ola posterior.",
  "- **Esfuerzo:** S, menos de una hora; M, menos de un día; L, más de un día. No incluye el tiempo de la profesional para decidir o revisar.",
  "- **Prioridad:** la severidad del hallazgo principal de la tarea, que es el primero de su lista.",
  "- Esta sesión no modificó código. Cada tarea se implementa después, en su propio cambio, con `npm run lint`, `npm run build` y sus criterios de aceptación.",
  "",
  "## Quick wins",
  "",
  "Esfuerzo S, riesgo bajo o muy bajo y buen impacto. Ordenados por prioridad.",
  "",
  "| # | Tarea | Hallazgos | Prioridad | Por qué | Requiere aprobación de la profesional | Aprobado |",
  "|---|---|---|---|---|---|---|",
  ...quick.map((t) => `| ${t.quick[0]} | ${t.id}: ${t.titulo} | ${lista(t.hallazgos)} | ${prioridad(t.hallazgos)} | ${t.quick[1]} | ${t.aprobacion[0]}${t.decisiones.length ? ` (${t.decisiones.join(", ")})` : ""} | |`),
  "",
  "## Olas",
  "",
  "| Ola | Objetivo | Tareas | Esfuerzo |",
  "|---|---|---|---|",
  ...OLAS.map(([nombre, objetivo], i) => {
    const ts = TAREAS.filter((t) => t.ola === i);
    return `| ${i}. ${nombre} | ${objetivo} | ${ts.length ? ts.map((t) => t.id).join(", ") : "Ninguna"} | ${ts.length ? conteo(ts) : "—"} |`;
  }),
  "",
  "## Todas las tareas",
  "",
  "| ID | Ola | Tarea | Hallazgos | Prioridad | Esfuerzo | Riesgo | Depende de | Requiere aprobación de la profesional | Aprobado | Estado |",
  "|---|---|---|---|---|---|---|---|---|---|---|",
  ...TAREAS.map((t) => `| ${t.id} | ${t.ola} | ${t.titulo} | ${lista(t.hallazgos)} | ${prioridad(t.hallazgos)} | ${t.esfuerzo} | ${t.riesgo.split(/[.:]/)[0]} | ${lista([...t.dependencias, ...t.decisiones])} | ${t.aprobacion[0]} | | ${ESTADO[t.id] ?? "Pendiente"} |`),
  "",
  "## Dependencias",
  "",
  "Solo entre tareas; las decisiones están en `22`.",
  "",
  ...mermaid,
  "",
  ...OLAS.flatMap(([nombre, objetivo], i) => {
    const ts = TAREAS.filter((t) => t.ola === i);
    return [`## Ola ${i}: ${nombre}`, "", objetivo, "",
      ...(ts.length ? [] : ["**Sin tareas.** Ni la Sesión 1 (`03`) ni la Sesión 2 (`19`) encontraron un P0. Si aparece uno, se agrega aquí y se resuelve antes que el resto.", ""]),
      ...ts.flatMap((t) => [
        `### ${t.id}: ${t.titulo}`,
        "",
        `- **Hallazgos:** ${lista(t.hallazgos)} (prioridad ${prioridad(t.hallazgos)}).`,
        `- **Objetivo:** ${t.objetivo}`,
        `- **Archivos:** ${t.archivos.join("; ")}.`,
        `- **Depende de:** ${t.dependencias.length ? t.dependencias.join(", ") : "ninguna tarea"}${t.decisiones.length ? `; decisiones ${t.decisiones.join(", ")}` : ""}.`,
        `- **Esfuerzo:** ${ESFUERZOS[t.esfuerzo]}.`,
        `- **Riesgo:** ${t.riesgo}`,
        `- **Requiere aprobación de la profesional:** ${t.aprobacion[0]}. ${t.aprobacion[1]}`,
        "- **Criterios de aceptación:**",
        ...t.criterios.map((c) => `  - ${c}`),
        "",
      ])];
  }),
].join("\n");
await writeFile(new URL("../21-roadmap-implementacion.md", import.meta.url), md21);

const decisionesOrdenadas = [...json.decisiones].sort((a, b) => a.prioridad.localeCompare(b.prioridad) || a.id.localeCompare(b.id));
const diseno = TAREAS.filter((t) => /diseño/i.test(t.aprobacion[1]) || /diseño/i.test(t.riesgo));
const md22 = [
  "# 22 — Pendientes de aprobación",
  "",
  `> Generado por \`scripts/roadmap.mjs\` (Sesión 2, ${FECHA}).`,
  "",
  "Son las decisiones que esta auditoría no puede tomar: datos que solo tiene la profesional, criterios éticos o legales y cambios de diseño. **Ningún dato de esta lista se inventó ni se supuso**, y las tareas que dependen de una decisión esperan a que esté resuelta.",
  "",
  "Orden: primero las que desbloquean las tareas más prioritarias. La prioridad de una decisión es la más alta entre las tareas que desbloquea (`21`).",
  "",
  "| ID | Decisión | Quién decide | Desbloquea | Prioridad | Dónde se analiza | Respuesta |",
  "|---|---|---|---|---|---|---|",
  ...decisionesOrdenadas.map((d) => `| ${d.id} | ${d.decision} | ${d.quien} | ${d.desbloquea.join(", ")} | ${d.prioridad} | ${d.donde} | |`),
  "",
  "## Para empezar",
  "",
  `Cuatro decisiones desbloquean los dos P1 y la medición: **D-13** (bloque de crisis), **D-01** y **D-02** (identificación) y **D-22** (Search Console). Con ellas se pueden hacer los tres primeros quick wins de \`21\`. Los quick wins 4 a 7 no necesitan ninguna decisión.`,
  "",
  "## Borradores esperando revisión",
  "",
  "Páginas ya integradas en el código con `noindex`. No se publican hasta resolver lo que sigue.",
  "",
  "- **IMP-022, /terapia-en-linea** (2026-12-09). Revisión clínica del texto; D-16 (art. 44 y plataforma); D-13 (texto de crisis que usa la página); D-04 y D-06 si se quieren mencionar; 9 marcadores; aprobación de diseño de los tres enlaces nuevos (tarjeta en /servicios, botón en /contacto y botón en las seis áreas). Borrador: `contenido/terapia-en-linea.md`. Pasos para publicar: `pr/contenido-terapia-en-linea.md`.",
  "- **IMP-027, /recursos/limites-sin-culpa** (2026-12-09). Revisión clínica del texto; D-13 (texto de crisis, que aquí separa límites de violencia); 5 marcadores; aprobación de diseño de los tres enlaces nuevos (botón «Leer la guía» en /recursos, botón en /autocuidado-limites-autoestima y botón en el Taller de Límites de /talleres). Borrador: `contenido/limites-sin-culpa.md`. Pasos para publicar: `pr/contenido-limites-sin-culpa.md`.",
  "- **IMP-027, /recursos/relacion-con-la-comida** (2026-12-09). Primero, la revisión de las filas 5 a 7 de `12` en el servicio (condición previa del calendario); revisión clínica con cuidado especial (TCA); D-13; D-03; 5 marcadores; aprobación de diseño del botón «Guía: relación con la comida» en /imagen-corporal-conducta-alimentaria. Borrador: `contenido/relacion-con-la-comida.md`. Pasos para publicar: `pr/contenido-relacion-con-la-comida.md`.",
  "- **IMP-027, /recursos/primera-sesion** (2026-12-10). Condición previa del calendario pendiente: el bloque de crisis en /terapia-depresion; revisión de la profesional (sin afirmaciones clínicas nuevas); D-13; D-06 si se publica la tarifa; 5 marcadores; aprobación de diseño de los enlaces de texto en la home y /sobre-mi y de los tres botones del cierre del artículo. Borrador: `contenido/primera-sesion.md`. Pasos para publicar: `pr/contenido-primera-sesion.md`.",
  "- **IMP-027, /recursos/imagen-corporal-positiva** (2026-12-10). Revisión clínica (fuentes: tres resúmenes de PubMed); D-13; D-03; 4 marcadores; aprobación de diseño de los tres enlaces nuevos («Leer la guía» en la tarjeta «Relación amable con el cuerpo» de /recursos, botón en /imagen-corporal-conducta-alimentaria y botón en el taller BIP de /talleres). La condición previa de mayo (D-14) es de /terapia-trauma. Borrador: `contenido/imagen-corporal-positiva.md`. Pasos para publicar: `pr/contenido-imagen-corporal-positiva.md`.",
  "- **IMP-027, /recursos/ansiedad-cuando-pedir-ayuda** (2026-12-10). Revisión clínica (fuentes: OMS y NHS, leídas completas); D-13; 4 marcadores, entre ellos si la tarjeta de respiración de /recursos apunta al artículo; aprobación de diseño del botón «Guía: ansiedad, cuándo pedir ayuda» en /terapia-ansiedad. La condición previa de junio (revisión semestral con Search Console) espera datos. Borrador: `contenido/ansiedad-cuando-pedir-ayuda.md`. Pasos para publicar: `pr/contenido-ansiedad-cuando-pedir-ayuda.md`.",
  "",
  "## Aprobaciones de diseño",
  "",
  "AGENTS.md pide no cambiar el diseño sin una solicitud explícita. Estas tareas lo cambian y necesitan esa aprobación, además de la de contenido:",
  "",
  ...diseno.map((t) => `- **${t.id}:** ${t.titulo}.`),
  "",
  "## Aprobación de cada tarea",
  "",
  "Resolver una decisión no aprueba la tarea. La columna **Aprobado** de `21` registra qué tareas se pueden implementar.",
  "",
].join("\n");
await writeFile(new URL("../22-pendientes-de-aprobacion.md", import.meta.url), md22);
process.stdout.write(`Tareas: ${TAREAS.length} (${OLAS.map((_, i) => `ola ${i}: ${TAREAS.filter((t) => t.ola === i).length}`).join(", ")}); quick wins: ${quick.length}; decisiones: ${DECISIONES.length}\n`);
