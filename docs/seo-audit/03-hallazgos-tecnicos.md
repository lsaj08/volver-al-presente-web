# 03 — Hallazgos técnicos

> Generado por `scripts/findings.mjs` (auditoría del 2026-12-03). Para cambiar un hallazgo, edita ese script y vuelve a ejecutarlo: `node docs/seo-audit/scripts/findings.mjs`. El mismo contenido está en `data/findings-tecnicos.json`.

Severidad: **P0** impide indexar o servir páginas estratégicas · **P1** alto impacto en rastreo, indexación o renderizado · **P2** mejora significativa · **P3** incremental · **P4** oportunidad.

Cada hallazgo agrupa una causa raíz. Los comandos se ejecutan desde la raíz del repositorio. `SEO_TOOLS_DIR` es una carpeta fuera del repo con `playwright-core`, `lighthouse` y `axe-core` (ver `README.md`).

## Resumen

| Severidad | Hallazgos |
|---|---|
| P0 | 0 |
| P1 | 0 |
| P2 | 0 |
| P3 | 9 |
| P4 | 10 |
| **Total** | **19** |

| ID | Severidad | Categoría | Título | Esfuerzo |
|---|---|---|---|---|
| SEO-T-001 | P3 | Datos estructurados | /contacto no publica BreadcrumbList porque usePageMeta ignora el cuarto argumento | S (<1 h) |
| SEO-T-002 | P3 | Datos estructurados | Psychologist no es un tipo de schema.org y va en el @graph de las 17 páginas | S (<1 h) |
| SEO-T-003 | P3 | Rastreo | El lastmod del sitemap es la fecha del build, no la del contenido | S (<1 h) |
| SEO-T-004 | P3 | Psicositas | Las páginas 2 a 8 y los filtros de Psicositas solo existen tras JS y canonicalizan a la página 1 | M (<1 día) |
| SEO-T-005 | P3 | Rendimiento | La imagen LCP de /psi-cositas en móvil se carga con loading="lazy" | S (<1 h) |
| SEO-T-006 | P3 | Rendimiento | LCP móvil de la home de 3,2 s en laboratorio: Google Fonts bloquea el render y el retrato es un JPEG único | M (<1 día) |
| SEO-T-007 | P3 | CI/CD | La sincronización programada casi no corre: 1 ejecución schedule en 33 h, con dos crons distintos | S (<1 h) |
| SEO-T-008 | P3 | Psicositas | Psicositas puede publicarse vacía (Drive sin imágenes o push sin las variables de WIF), y los formatos no admitidos (HEIC) se omiten sin aviso | S (<1 h) |
| SEO-T-009 | P3 | CI/CD | check-seo.mjs da PASS con HTML roto: no detecta 6 de 7 mutaciones | S (<1 h) |
| SEO-T-010 | P4 | Indexación | /index y //sobre-mi sirven HTML indexable que, al hidratar, pasa a «Página no encontrada» con noindex (React #418) | S (<1 h) |
| SEO-T-011 | P4 | Psicositas | Psicositas: alt genérico en todos los ítems y miniaturas sin width/height | S (<1 h) |
| SEO-T-012 | P4 | Azure | ETag y Last-Modified cambian en cada deploy para todos los archivos, y las miniaturas versionadas usan max-age=30 | S (<1 h) |
| SEO-T-013 | P4 | Azure | Página 404: canonical estático a /404.html (que redirige), /404 responde 200 y la respuesta 404 va sin comprimir | S (<1 h) |
| SEO-T-014 | P4 | Rendimiento | Imágenes sobredimensionadas: logo del header, fondo de Términos (922 KB) y retrato de Sobre mí sin srcset | M (<1 día) |
| SEO-T-015 | P4 | Rendimiento | Los mapas de Google en /contacto suman unos 450 KB de JS de terceros | M (<1 día) |
| SEO-T-016 | P4 | Psicositas | Los IDs de archivos y subcarpetas de Drive quedan públicos en las URLs de imágenes y filtros | S (<1 h) |
| SEO-T-017 | P4 | Móvil/A11y | El contraste de .sectionLabel en /contacto es de 3,7:1 (WCAG 1.4.3 pide 4,5:1) | S (<1 h) |
| SEO-T-018 | P4 | CI/CD | Higiene del workflow: actions/checkout@v3, sin caché de npm y con la versión de Node del build de Oryx sin fijar | S (<1 h) |
| SEO-T-019 | P4 | Psicositas | La URL de cada foto de Psicositas cambia con cualquier cambio del archivo en Drive, también de metadatos | S (<1 h) |

## Registro

### SEO-T-001 — /contacto no publica BreadcrumbList porque usePageMeta ignora el cuarto argumento
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Datos estructurados
- **Evidencia:**
  - `data/route-inventory.csv` (columna `json_ld_tipos`: `/contacto` es la única página interna no legal sin `BreadcrumbList`) y `evidence/logs/schema-check.json`.
  - `evidence/logs/comandos-hallazgos.log`: `curl -s https://psicomarcelazamora.com/contacto | grep -o '"@type":"BreadcrumbList"' | wc -l` → `0` (en `/talleres` → `1`).
- **URLs afectadas:** https://psicomarcelazamora.com/contacto
- **Archivos y líneas:**
  - `src/pages/Contacto.jsx:85-90`
  - `src/hooks/usePageMeta.js:45`
  - `scripts/check-seo.mjs:93-107`
- **Comportamiento actual:** Contacto llama `usePageMeta(title, description, { canonicalPath }, { schemas: [...] })`. La firma es `usePageMeta(title, description, options = {})`, así que el cuarto argumento se descarta y la página sale solo con el `@graph` común del sitio.
- **Comportamiento esperado:** `/contacto` con `BreadcrumbList` Inicio › Contacto, igual que `/servicios`, `/sobre-mi`, `/recursos`, `/psi-cositas`, `/talleres` y las 6 páginas de servicio.
- **Causa raíz:** Llamada con la firma equivocada. `check-seo.mjs` solo exige migas en las 6 páginas de servicio, así que el build no lo detecta. Es el hallazgo #2 de `docs/AUDITORIA_SEO_GOOGLE_2026-10-13.md`, que sigue abierto.
- **Impacto SEO:** Elegibilidad: la página de conversión no puede mostrar la ruta de migas en el resultado. No es requisito de indexación ni factor de ranking confirmado.
- **Recomendación:** Pasar `schemas` dentro del tercer argumento:
  ```jsx
  usePageMeta(
    "Agendar terapia en Costa Rica | Marcela Zamora",
    "Contacto para agendar cita psicológica en Costa Rica con Marcela Zamora. WhatsApp y agenda online para iniciar terapia.",
    { canonicalPath: "/contacto", schemas: [breadcrumbSchema([{ name: "Contacto", path: "/contacto" }])] }
  );
  ```
- **Alternativas:** Ninguna necesaria. El prerender toma `meta.schemas` del mismo hook (`scripts/prerender.mjs:35-37`), así que el cambio llega también al HTML estático.
- **Riesgo de implementación:** Muy bajo: añade un bloque JSON-LD a una página.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `npm run build && grep -o '"@type":"BreadcrumbList"' dist/contacto/index.html | wc -l` → `1`.
  - Tras el deploy: `curl -s https://psicomarcelazamora.com/contacto | grep -o '"@type":"BreadcrumbList"' | wc -l` → `1`.
- **Referencia oficial:** https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

### SEO-T-002 — Psychologist no es un tipo de schema.org y va en el @graph de las 17 páginas
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Datos estructurados
- **Evidencia:**
  - `evidence/logs/schema-check.log` y `.json`: es el único problema del inventario JSON-LD, en `@graph[1]` y `@graph[2]` de las 17 páginas. Vocabulario `schemaorg-current-https.jsonld` descargado el 2026-12-03 (3256 términos, sha256 `0a4b8c4c910fc831…`). Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/schema-check.mjs`.
  - `evidence/logs/comandos-hallazgos.log`: `curl -s https://psicomarcelazamora.com/ | grep -o '"Psychologist"' | wc -l` → `2`.
- **URLs afectadas:** Las 17 URLs del sitemap y la 404: el @graph del sitio va en todas.
- **Archivos y líneas:** `src/data/seo.js:38`
- **Comportamiento actual:** Las dos sedes se declaran `"@type": ["MedicalBusiness", "Psychologist"]`. `Psychologist` no existe en el vocabulario de schema.org; `MedicalBusiness` sí, y es subtipo de `LocalBusiness`.
- **Comportamiento esperado:** Solo tipos que existen en schema.org.
- **Causa raíz:** Tipo inventado en el esquema base. Es el hallazgo #3 de la auditoría del 2026-10-13, que sigue abierto. `check-seo` no valida tipos (SEO-T-009).
- **Impacto SEO:** Calidad de los datos estructurados. Los nodos conservan `MedicalBusiness`, así que siguen describiendo un negocio local; el tipo extra genera una advertencia de tipo desconocido en los validadores. No se comprobó cómo lo trata Google (Rich Results Test sin probar). No es requisito de indexación ni factor de ranking.
- **Recomendación:** Dejar solo el tipo válido en `src/data/seo.js:38`:
  ```js
  "@type": "MedicalBusiness",
  ```
- **Alternativas:** Un subtipo más preciso o un `additionalType` para la profesión ya sería JSON-LD nuevo: queda para la Sesión 2.
- **Riesgo de implementación:** Muy bajo. `check-seo.mjs:44` filtra las sedes con `String(node["@type"]).includes("MedicalBusiness")`, que sigue funcionando con un solo tipo.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `grep -c Psychologist src/data/seo.js` → `0`.
  - `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/schema-check.mjs` sin líneas «tipo desconocido».
- **Referencia oficial:** https://schema.org/version/latest/schemaorg-current-https.jsonld

### SEO-T-003 — El lastmod del sitemap es la fecha del build, no la del contenido
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Rastreo
- **Evidencia:**
  - `evidence/logs/comandos-hallazgos.log`: `curl -s https://psicomarcelazamora.com/sitemap.xml | grep -o '<lastmod>[^<]*' | sort | uniq -c` → `17 <lastmod>2026-12-03`.
  - `evidence/logs/gh-runs.txt`: el último deploy (baa99c6, 2026-12-03T01:58Z) solo agregó documentos en `docs/` y aun así movió las 17 fechas.
  - `evidence/logs/check-seo-mutaciones.log` (mutación `lastmod-falso`): `check-seo` da PASS con `1999-01-01` en todo el sitemap.
- **URLs afectadas:** Las 17 URLs de https://psicomarcelazamora.com/sitemap.xml
- **Archivos y líneas:**
  - `scripts/prerender.mjs:49-53`
  - `scripts/check-seo.mjs:110`
- **Comportamiento actual:** `const lastmod = new Date().toISOString().slice(0, 10)` se aplica a todas las URLs. Cada deploy (push, `workflow_dispatch` o el cron horario cuando corre) pone la fecha del día en las 17 URLs aunque nada haya cambiado.
- **Comportamiento esperado:** Un `lastmod` igual a la última modificación significativa de cada página, o ningún `lastmod`.
- **Causa raíz:** La fecha sale del reloj del build y no del contenido. `check-seo.mjs:110` exige que exista `<lastmod>`, pero no que sea correcto.
- **Impacto SEO:** Rastreo. Google usa `lastmod` solo si es consistente y verificable; uno que siempre dice «hoy» deja de servir como señal para todo el sitio. No es requisito de indexación ni factor de ranking.
- **Recomendación:** Lo más simple y correcto es quitar `lastmod` y cambiar la aserción de `check-seo.mjs:110` en el mismo commit, o el build falla:
  ```js
  // scripts/prerender.mjs: sin lastmod (Google lo ignora si no es preciso)
  const urls = SITE_PATHS.map((path) => `<url><loc>${escape(render(path).meta.canonical)}</loc></url>`);
  
  // scripts/check-seo.mjs:110
  assert.ok(!sitemap.includes("<lastmod>"), "lastmod solo con fechas reales por ruta");
  ```
- **Alternativas:** Una fecha real por ruta: un mapa mantenido a mano en `seo.js` (`{ path, updated: "2026-10-13" }`), o la fecha del último commit que tocó los archivos de la página (`git log -1 --format=%cs -- <archivos>`). Esto último exige `fetch-depth: 0` en `actions/checkout`, que hoy clona con profundidad 1. Para `/psi-cositas`, la `modifiedTime` más reciente de Drive (hay que pedir ese campo en el sync).
- **Riesgo de implementación:** Bajo.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `npm run build && grep -c '<lastmod>' dist/sitemap.xml` → `0` (o fechas distintas por ruta si se elige la alternativa).
  - Dos builds en días distintos, sin cambios de contenido, producen el mismo `dist/sitemap.xml`: `sha256sum dist/sitemap.xml`.
- **Referencia oficial:** https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

### SEO-T-004 — Las páginas 2 a 8 y los filtros de Psicositas solo existen tras JS y canonicalizan a la página 1
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Psicositas
- **Evidencia:**
  - `evidence/playwright/render-diff.md` (filas `/psi-cositas?pagina=2`: el HTML de producción, B, es idéntico al de la página 1, #ccafd691c1; solo cambia el DOM tras JS, C) y `evidence/html/psi-cositas_pagina_2.html`. Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/compare-render.mjs`.
  - `evidence/logs/psicositas-check.log`: 15 artículos en el HTML estático, «Página 1 de 8» y 109 ítems en el bundle. Reproducir: `node docs/seo-audit/scripts/psicositas-check.mjs`.
  - `evidence/logs/comandos-hallazgos.log`: `curl -s 'https://psicomarcelazamora.com/psi-cositas?pagina=2' | grep -o '<link rel="canonical"[^>]*>'` → canonical `https://psicomarcelazamora.com/psi-cositas`.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/psi-cositas?pagina=2 a ?pagina=8
  - https://psicomarcelazamora.com/psi-cositas?pagina=1&categoria=<ID-DRIVE> (2 filtros)
- **Archivos y líneas:**
  - `src/pages/PsiCositas.jsx:21-52` (página y categoría desde la query; `usePageMeta` sin `canonicalPath`)
  - `scripts/prerender.mjs:16` (un HTML por ruta de `SITE_PATHS`)
- **Comportamiento actual:** Azure sirve el mismo `psi-cositas/index.html` para cualquier query. La página N y el filtro se arman en el cliente al hidratar, y todas las variantes declaran canonical a `/psi-cositas`. 94 de las 109 fotos solo aparecen en las páginas 2 a 8.
- **Comportamiento esperado:** Si el catálogo debe ser visible en Google: cada página de la serie con URL propia, HTML prerenderizado con sus ítems y canonical a sí misma. Si no, una decisión explícita de que solo cuenta la página 1.
- **Causa raíz:** La paginación vive en la query string y se resuelve solo en el cliente; el prerender genera un único HTML por ruta.
- **Impacto SEO:** Indexación de las páginas 2 a 8 y, probablemente, de sus imágenes en Google Imágenes: Google desaconseja canonicalizar una serie paginada a su primera página. No afecta a las 17 URLs principales.
- **Recomendación:** Rutas paginadas prerenderizadas con canonical propio (para las categorías, slugs: ver SEO-T-016):
  ```jsx
  // src/App.jsx
  <Route path="/psi-cositas/pagina/:pagina" element={<PsiCositas />} />
  
  // src/pages/PsiCositas.jsx
  const { pagina = "1" } = useParams();
  usePageMeta(title, description, { canonicalPath: pagina === "1" ? "/psi-cositas" : `/psi-cositas/pagina/${pagina}` });
  
  // scripts/prerender.mjs: añadir las páginas que salen del manifiesto (pageSize = 15, el de PsiCositas.jsx)
  const pages = Math.ceil(catalog.images.length / pageSize);
  const paths = [...SITE_PATHS, ...Array.from({ length: pages - 1 }, (_, i) => `/psi-cositas/pagina/${i + 2}`)];
  ```
- **Alternativas:** (a) Mostrar las 109 miniaturas en una sola página con `loading="lazy"`: es más simple, pero cambia el diseño aprobado y requiere aprobación. (b) Dejarlo así y decidir en la Sesión 2 que Psicositas no compite en Google Imágenes.
- **Riesgo de implementación:** Medio: toca el router, el prerender, `check-seo` y los filtros. Los enlaces `?pagina=N` ya publicados deben seguir funcionando o redirigir.
- **Esfuerzo:** M (<1 día)
- **Criterios de aceptación:**
  - Con un manifiesto de prueba de 30 ítems o más: `npm run build && ls dist/psi-cositas/pagina/` lista `2` y siguientes.
  - `grep -o '<link rel="canonical"[^>]*>' dist/psi-cositas/pagina/2/index.html` → `https://psicomarcelazamora.com/psi-cositas/pagina/2`.
  - `grep -o 'class="card resourceCard"' dist/psi-cositas/pagina/2/index.html | wc -l` → `15`.
- **Referencia oficial:** https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading

### SEO-T-005 — La imagen LCP de /psi-cositas en móvil se carga con loading="lazy"
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Rendimiento
- **Evidencia:**
  - `evidence/lighthouse/psi-cositas-mobile-{1,2,3}.json` y `data/performance-baseline.json`: elemento LCP `img.resourceCard__image`, `eagerlyLoaded: false`, `priorityHinted: false`; mediana de LCP móvil 2901 ms. Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/lighthouse.mjs`.
  - `evidence/logs/comandos-hallazgos.log`: `curl -s https://psicomarcelazamora.com/psi-cositas | grep -o '<img[^>]*resourceCard__image[^>]*>' | head -1` → `… loading="lazy" decoding="async"/>`.
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas
- **Archivos y líneas:** `src/pages/PsiCositas.jsx:104-110`
- **Comportamiento actual:** Las 15 miniaturas, incluida la primera (el LCP en móvil), llevan `loading="lazy"`: el navegador no la pide hasta después del layout. Mediana de laboratorio: LCP de 2,9 s en móvil.
- **Comportamiento esperado:** La imagen LCP se descubre en el HTML y se pide de inmediato, con prioridad alta.
- **Causa raíz:** `loading="lazy"` fijo para todas las tarjetas.
- **Impacto SEO:** Rendimiento y UX. El LCP es una de las Core Web Vitals, que forman parte de las señales de experiencia en la página; sin datos de campo (CrUX vacío) no se sabe si los usuarios reales superan el umbral de 2,5 s. No es requisito de indexación.
- **Recomendación:** Carga inmediata para las primeras miniaturas y prioridad alta para la primera:
  ```jsx
  <img
    className="resourceCard__image psiCatalog__image"
    src={thumbnail ?? src}
    alt={…}
    loading={index < 3 ? "eager" : "lazy"}
    fetchPriority={index === 0 ? "high" : undefined}
    decoding="async"
  />
  ```
- **Alternativas:** Precargar la primera miniatura en `scripts/prerender.mjs`, como ya se hace con el retrato de la home (`:39`).
- **Riesgo de implementación:** Bajo.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -o '<img[^>]*resourceCard__image[^>]*>' | head -1` → sin `loading="lazy"` y con `fetchpriority="high"`.
  - Lighthouse móvil en `/psi-cositas`: `lcpDiscovery.eagerlyLoaded` y `priorityHinted` en `true` en `data/performance-baseline.json`.
- **Referencia oficial:** https://web.dev/articles/lcp-lazy-loading

### SEO-T-006 — LCP móvil de la home de 3,2 s en laboratorio: Google Fonts bloquea el render y el retrato es un JPEG único
- **Severidad:** P3
- **Estado:** Probable
- **Confianza:** Media
- **Categoría:** Rendimiento
- **Evidencia:**
  - `evidence/lighthouse/home-mobile-{1,2,3}.json` y `data/performance-baseline.json`: LCP de 3128, 3516 y 3158 ms (mediana 3158) y FCP de 2056 ms. El elemento LCP es `div.heroHome__image` (fondo CSS `marcela-retrato-*.jpg`, ya precargado con `fetchpriority="high"`). `render-blocking-insight` señala la hoja de `fonts.googleapis.com` (~974 ms) y `index-*.css` (~241 ms). Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/lighthouse.mjs`.
  - `evidence/logs/psi-web.txt`: PageSpeed Insights web, móvil: LCP 3,8 s y FCP 1,7 s.
- **URLs afectadas:** https://psicomarcelazamora.com/
- **Archivos y líneas:**
  - `index.html:14-19` (preconnect y hoja de Google Fonts)
  - `src/pages/Home.jsx:122` (fondo CSS)
  - `scripts/prerender.mjs:39` (preload ya existente)
- **Comportamiento actual:** El primer render espera la hoja de Google Fonts, que viene de otro origen, y el CSS del sitio. El retrato es un JPEG de 899×1600 (166 678 B), el mismo para móvil y escritorio. En escritorio el LCP es de 1,1 s, sin problema.
- **Comportamiento esperado:** LCP ≤ 2,5 s en el p75 de campo (umbral «bueno»).
- **Causa raíz:** Una hoja de fuentes de terceros que bloquea el render, más una imagen sin variantes por tamaño.
- **Impacto SEO:** Rendimiento y UX (Core Web Vitals). Solo hay datos de laboratorio: CrUX no tiene datos de campo de la URL ni del origen, así que no se puede afirmar que los usuarios reales estén por encima del umbral. No es requisito de indexación.
- **Recomendación:** (1) Alojar Atma y Montserrat en el propio sitio (woff2, subconjunto latino) con `font-display: swap` y precargar la fuente del H1. Así se quitan dos orígenes de terceros y la hoja bloqueante; las familias son las mismas, sin cambio tipográfico. (2) Generar variantes AVIF o WebP del retrato (450 y 900 px) y usarlas con `image-set()` en el fondo.
  ```css
  /* src/styles/global.css: fuentes propias, sin hoja externa que bloquee el render */
  @font-face {
    font-family: "Montserrat";
    src: url("/fonts/montserrat-latin.woff2") format("woff2");
    font-weight: 400 700;
    font-display: swap;
  }
  ```
- **Alternativas:** Pedir a Google Fonts solo los pesos que se usan, o convertir el hero en `<img srcset sizes fetchpriority="high">`. Esto último cambia el marcado y obliga a comprobar que el aspecto quede idéntico.
- **Riesgo de implementación:** Medio: si las métricas de la fuente difieren, el cambio puede causar un salto de texto (FOUT) o un pequeño CLS. Hay que comparar capturas antes y después, porque AGENTS.md prohíbe cambiar la tipografía.
- **Esfuerzo:** M (<1 día)
- **Criterios de aceptación:**
  - `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/lighthouse.mjs` → en `data/performance-baseline.json`, `routes["/"].mobile.lcp` ≤ 2500 y `render-blocking-insight` sin `fonts.googleapis.com`.
  - Cuando CrUX tenga datos: LCP p75 ≤ 2,5 s en PageSpeed Insights.
- **Referencia oficial:**
  - https://web.dev/articles/vitals
  - https://developers.google.com/search/docs/appearance/core-web-vitals

### SEO-T-007 — La sincronización programada casi no corre: 1 ejecución schedule en 33 h, con dos crons distintos
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** CI/CD
- **Evidencia:** `evidence/logs/gh-runs-schedule.txt` y `evidence/logs/gh-runs.txt`. Reproducir: `gh run list --workflow azure-static-web-apps-witty-moss-0f5d2d410.yml --event schedule --limit 50` y `git log -L3,8:.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml`.
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas (frescura del catálogo)
- **Archivos y líneas:** `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:4-5`
- **Comportamiento actual:** Con `cron: '23 * * * *'` (32afcef, de 2026-12-01T21:41Z a 2026-12-03T00:48Z, unas 27 horas) hubo una sola ejecución `schedule`, el 2026-12-02 a las 17:37:47Z, 14 minutos tarde. Con `'0 * * * *'` (2ec507b, desde las 00:48Z) hubo 0 de 6 esperadas hasta las 07:10Z. Los cambios en Drive solo llegan a producción con un push o un `workflow_dispatch`.
- **Comportamiento esperado:** Un catálogo actualizado con la frecuencia anunciada («cada hora») o, como mínimo, un aviso cuando la sincronización no corre.
- **Causa raíz:** GitHub no garantiza los eventos `schedule`: los retrasa cuando hay mucha carga, sobre todo al inicio de cada hora, y puede descartarlos. La causa exacta de cada ejecución faltante no se ve desde fuera (hipótesis). Pasar a la hora en punto agrava el caso más frecuente.
- **Impacto SEO:** Frescura del contenido de `/psi-cositas`. Sin impacto en la indexación del resto del sitio.
- **Recomendación:** (1) Volver a un minuto fuera de la hora en punto, como recomienda GitHub; el historial muestra que eso solo no basta. (2) Si la frecuencia horaria es un requisito real, dispararla desde fuera con `workflow_dispatch`, que el workflow ya admite, usando un token de permisos mínimos (solo Actions: write en este repositorio). (3) Si no lo es, sincronizar a mano después de subir fotos.
  ```yaml
  on:
    schedule:
      - cron: '17 * * * *'
  ```
- **Alternativas:** Un programador externo (Azure Logic Apps en plan de consumo o Apps Script en la cuenta dueña del Drive) que llame a la API de `workflow_dispatch`. Suma un token que hay que custodiar.
- **Riesgo de implementación:** Bajo para el cron. Medio para el disparo externo, por el token nuevo.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:** 24 h después del cambio: `gh run list --event schedule --created ">=$(date -u -d '24 hours ago' +%FT%TZ)" --json conclusion --jq length` → 20 o más (o el número de disparos externos esperado).
- **Referencia oficial:** https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows

### SEO-T-008 — Psicositas puede publicarse vacía (Drive sin imágenes o push sin las variables de WIF), y los formatos no admitidos (HEIC) se omiten sin aviso
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Psicositas
- **Evidencia:**
  - Lectura de código; el sync no se ejecutó contra Drive, porque esta sesión lo prohíbe: `sed -n '11,14p;47,90p' scripts/sync-psi-cositas.mjs`.
  - `evidence/logs/check-seo-mutaciones.log` (corrida `base`): el build local sin catálogo pasa `check-seo`. Reproducir: `npm run build && bash docs/seo-audit/scripts/check-seo-mutaciones.sh`.
  - Lectura del workflow (B11): los pasos del sync solo corren si existen las variables de WIF (`:31`, `:35` y `:39`), y el deploy de un push no depende del sync (`:56`).
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas
- **Archivos y líneas:**
  - `scripts/sync-psi-cositas.mjs:11-14` (formatos admitidos)
  - `scripts/sync-psi-cositas.mjs:54-55` (los demás se saltan sin aviso)
  - `scripts/sync-psi-cositas.mjs:79-87` (publica aunque `catalog.length === 0`)
  - `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:31,35,39` (sync condicionado a las variables de WIF)
  - `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:56`
  - `src/pages/PsiCositas.jsx:97-98`
- **Comportamiento actual:** Un error de Drive (HTTP o `incompleteSearch`) aborta el sync y el deploy no corre, que es lo correcto. Pero si Drive devuelve 0 imágenes (una carpeta vaciada o movida por error), el sync reemplaza la carpeta publicada y el manifiesto por listas vacías y termina con éxito. Entonces se publica `/psi-cositas` con 200, indexable y sin ningún ítem («Todavía no hay fotos en esta categoría.»). Los archivos en formatos fuera de la lista, como HEIC/HEIF de iPhone, desaparecen del catálogo sin dejar rastro en el log. Hay un segundo camino: si faltan las variables de WIF (repositorio copiado o variables borradas), un push salta el sync y despliega sin manifiesto, con el mismo resultado. Hoy es poco probable, porque las variables existen.
- **Comportamiento esperado:** No publicar un catálogo vacío ni uno que cae de golpe, y avisar de los archivos omitidos.
- **Causa raíz:** Nada impide publicar un catálogo vacío: no hay un mínimo de ítems, el deploy de un push no exige el sync y no se registran los formatos descartados.
- **Impacto SEO:** Contenido e imágenes de `/psi-cositas`: la página quedaría casi sin contenido y las imágenes dejarían de existir. No afecta a las otras 16 URLs.
- **Recomendación:** Abortar antes de reemplazar la carpeta publicada. Si el sync falla, el deploy horario no corre y producción conserva el último catálogo válido:
  ```js
  // scripts/sync-psi-cositas.mjs, antes de la línea 84
  if (catalog.length === 0) throw new Error("Drive no devolvió imágenes; no se publica un catálogo vacío.");
  
  // línea 55: sin IDs en el log, que puede ser público
  if (!extension) { console.warn(`Psicositas: formato no admitido (${mimeType}), se omite un archivo.`); continue; }
  ```
  Y en el workflow, antes de «Build And Deploy», cortar los deploys de `main` que no tengan con qué sincronizar:
  ```yaml
  - name: Exigir la configuración de Psicositas
    if: github.event_name != 'pull_request' && (vars.PSI_COSITAS_WIF_PROVIDER == '' || vars.PSI_COSITAS_SERVICE_ACCOUNT == '')
    run: echo "Faltan las variables de WIF de Psicositas; no se publica sin catálogo." && exit 1
  ```
- **Alternativas:** Un umbral relativo, por ejemplo abortar si el catálogo cae más del 50 % frente al publicado. Es más complejo y obliga a leer el manifiesto de producción. Aceptar HEIC convirtiéndolo con sharp depende de que la compilación de sharp lo admita, cosa que no se verificó.
- **Riesgo de implementación:** Bajo. Para vaciar el catálogo a propósito habría que quitar la guarda.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - Con un `fetch` simulado que devuelva `{ files: [] }`, `node scripts/sync-psi-cositas.mjs` termina con un código distinto de 0 y no modifica `public/psi-cositas-images/`.
  - `check-seo` falla si `src/data/psiCositas.generated.json` existe con `images: []` (ver SEO-T-009).
  - En una copia del repositorio sin las variables de WIF, un push a `main` falla en «Exigir la configuración de Psicositas» y no despliega.
- **Referencia oficial:** —

### SEO-T-009 — check-seo.mjs da PASS con HTML roto: no detecta 6 de 7 mutaciones
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** CI/CD
- **Evidencia:**
  - `evidence/logs/check-seo-mutaciones.log`: la corrida de control (canonical eliminado) falla, como debe. Pasan, en cambio: noindex extra, cuerpo vacío, tipo inventado, lastmod falso, migas eliminadas y lazy en el LCP. Reproducir: `npm run build && bash docs/seo-audit/scripts/check-seo-mutaciones.sh`.
  - `evidence/logs/check-seo-propuesta.log`: las aserciones propuestas, probadas en seco, detectan las 5 mutaciones de página; sobre el build actual solo fallan por SEO-T-001 y SEO-T-002. Reproducir: `node docs/seo-audit/scripts/check-seo-propuesta.mjs`.
- **URLs afectadas:** Todas: es el control del build que bloquea el deploy.
- **Archivos y líneas:**
  - `scripts/check-seo.mjs:15-108` (bucle por página; `:90` acepta un segundo meta robots; `:93-107` migas solo en servicios)
  - `scripts/check-seo.mjs:110` (solo exige que exista `<lastmod>`)
- **Comportamiento actual:** Las aserciones comprueban que una cadena esté presente, pero no cuentan ocurrencias ni miran el contenido. Un `noindex` añadido a una página llegaría a producción sin que falle el build.
- **Comportamiento esperado:** Que el build falle ante regresiones que afectan a la indexación o a los datos estructurados.
- **Causa raíz:** Validación por presencia de cadenas, sin conteos, sin umbral de contenido y sin lista de tipos válidos.
- **Impacto SEO:** Indirecto: es la red de seguridad que frena las regresiones de indexación (un noindex accidental, una página vacía) antes de que lleguen a Google.
- **Recomendación:** Añadir al bucle por página de `check-seo.mjs` las aserciones de `docs/seo-audit/scripts/check-seo-propuesta.mjs`, ya probadas en seco. Hay que aplicarlas junto con SEO-T-001 y SEO-T-002, o el build fallará:
  ```js
  const KNOWN_TYPES = new Set(["Organization", "Country", "MedicalBusiness", "PostalAddress", "GeoCoordinates", "AdministrativeArea", "Person", "CollegeOrUniversity", "WebSite", "BreadcrumbList", "ListItem", "Service", "ServiceChannel"]);
  const NO_BREADCRUMB = new Set(["/", "/404.html", "/politica-de-privacidad", "/aviso-legal", "/terminos-y-condiciones", "/terminos-y-condiciones-eap"]);
  const LCP_IMAGE = { "/sobre-mi": "aboutHero__photo", "/psi-cositas": "resourceCard__image" };
  // …dentro del bucle:
  assert.equal((html.match(/<meta name="robots"/g) || []).length, 1, `${path}: un solo meta robots`);
  const words = (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  assert.ok(path === "/404.html" || words >= 15, `${path}: contenido principal vacío (${words} palabras)`);
  // tipos: recorrer todos los bloques ld+json y exigir KNOWN_TYPES.has(tipo) (ver typesOf en la propuesta)
  if (!NO_BREADCRUMB.has(path)) assert.ok(html.includes('"BreadcrumbList"'), `${path}: faltan las migas de pan`);
  const lcp = LCP_IMAGE[path] && html.match(new RegExp(`<img[^>]*${LCP_IMAGE[path]}[^>]*>`))?.[0];
  assert.ok(!lcp?.includes('loading="lazy"'), `${path}: la imagen LCP no puede ser lazy`);
  // fuera del bucle (importar existsSync de node:fs):
  const catalogo = new URL("../src/data/psiCositas.generated.json", import.meta.url);
  if (existsSync(catalogo)) assert.ok(JSON.parse(await readFile(catalogo, "utf8")).images.length > 0, "Catálogo de Psicositas vacío");
  ```
- **Alternativas:** Validar contra el vocabulario completo de schema.org en lugar de una lista cerrada. Es más general, pero obliga a descargar el vocabulario en cada build.
- **Riesgo de implementación:** Bajo. La lista cerrada de tipos obliga a ampliarla cuando la Sesión 2 agregue JSON-LD nuevo, y eso es precisamente lo que se busca.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:** `npm run build && bash docs/seo-audit/scripts/check-seo-mutaciones.sh` → `base` en PASS y todas las demás en «FAIL (lo detecta)». La de `lastmod-falso` depende de cómo se resuelva SEO-T-003.
- **Referencia oficial:** —

### SEO-T-010 — /index y //sobre-mi sirven HTML indexable que, al hidratar, pasa a «Página no encontrada» con noindex (React #418)
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Indexación
- **Evidencia:**
  - `evidence/playwright/render-diff.md` (filas `/index` y `//sobre-mi`: en B, el title, el canonical y el robots de la home o de Sobre mí; en C, «Página no encontrada», `noindex, follow` y el error React #418). También `evidence/html/index.html` y `evidence/html/_sobre-mi.html`. Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/compare-render.mjs`.
  - `evidence/http/raiz-index.txt`, `raiz-index-html.txt`, `doble-barra.txt` y `evidence/logs/comandos-hallazgos.log`: `/index` → 200, `/index.html` → 301 a `/index`, `//sobre-mi` → 200.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/index
  - https://psicomarcelazamora.com/index.html (301 → /index)
  - https://psicomarcelazamora.com//sobre-mi (solo se probó esta; probablemente afecta a cualquier `//<ruta>`)
- **Archivos y líneas:**
  - `public/staticwebapp.config.json` (sin regla para `/index`)
  - `src/App.jsx:59` (ruta `*` → NotFound)
  - `src/pages/NotFound.jsx:9` (`noIndex: true`)
  - `src/main.jsx:17` (`hydrateRoot`)
- **Comportamiento actual:** Azure resuelve `/index` y `//sobre-mi` a los HTML de la home y de Sobre mí: 200, canonical a la URL buena e `index`. React Router no reconoce esas rutas, la hidratación falla (#418) y el cliente vuelve a dibujar NotFound: title «Página no encontrada», `noindex, follow` y canonical a `/index` (o a `/` en `//sobre-mi`).
- **Comportamiento esperado:** `/index` → 301 a `/`. Las variantes con doble barra, 301 a la ruta limpia o 404.
- **Causa raíz:** Azure sirve el documento por defecto para `/index` y no normaliza `//`; el router del cliente no conoce esas rutas.
- **Impacto SEO:** Bajo. Son URLs duplicadas con señales contradictorias (canonical bueno en el HTML, noindex tras JS) y un error de hidratación. Google probablemente no las indexa, por el noindex renderizado. No se encontraron enlaces internos hacia ellas.
- **Recomendación:** Redirigir `/index` en `public/staticwebapp.config.json`, y probarlo antes en el preview de un PR:
  ```json
  "routes": [
    { "route": "/index", "redirect": "/", "statusCode": 301 },
    { "route": "/assets/*", "headers": { "Cache-Control": "public, max-age=31536000, immutable" } }
  ]
  ```
  No añadir una regla para `/index.html`: Azure resuelve `/` con ese archivo y podría entrar en bucle.
- **Alternativas:** Para `//<ruta>`, normalizar en el cliente con un `<Navigate>` a la ruta sin barras dobles, o dejarlo como está: nadie enlaza esas URLs y quedan con noindex.
- **Riesgo de implementación:** Bajo, siempre que en el preview se compruebe que `/` sigue respondiendo 200, sin bucle.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://psicomarcelazamora.com/index` → `301 https://psicomarcelazamora.com/`.
  - `curl -s -o /dev/null -w '%{http_code}\n' https://psicomarcelazamora.com/` → `200`.
- **Referencia oficial:**
  - https://learn.microsoft.com/en-us/azure/static-web-apps/configuration
  - https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

### SEO-T-011 — Psicositas: alt genérico en todos los ítems y miniaturas sin width/height
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Psicositas
- **Evidencia:**
  - `evidence/logs/psicositas-check.log`: 15 de 15 miniaturas con el alt «Abrir foto de Psicositas N en una pestaña nueva» y 0 con `width`. Reproducir: `node docs/seo-audit/scripts/psicositas-check.mjs`.
  - `evidence/logs/psicositas-nombres.txt`: en el bundle, 103 de los 109 ítems tienen `name: null` y 6 tienen nombre.
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas (y las páginas 2 a 8)
- **Archivos y líneas:**
  - `src/pages/PsiCositas.jsx:104-110`
  - `scripts/sync-psi-cositas.mjs:69-75` (el nombre es el del archivo; `null` si es una marca de tiempo de cámara)
- **Comportamiento actual:** El alt describe la acción («Abrir foto…») y no el producto. No hay título ni descripción por ítem: el sync solo toma el nombre del archivo, y la mayoría son `AAAAMMDD_HHMMSS`. Las `<img>` no declaran dimensiones.
- **Comportamiento esperado:** Un alt que describa el producto y miniaturas con `width` y `height`.
- **Causa raíz:** El sync no pide `description` a Drive ni guarda el tamaño que sharp ya calcula.
- **Impacto SEO:** Visibilidad en Google Imágenes, que usa el alt y el contexto para entender cada imagen, y accesibilidad. El CLS medido es ≈ 0, así que hoy la falta de dimensiones no tiene efecto.
- **Recomendación:** Pedir `description` a Drive y guardar el tamaño de la miniatura, que el `toFile` de sharp ya devuelve:
  ```js
  // listChildren: fields=files(id,name,mimeType,version,description)
  const { width, height } = await sharp(original).autoOrient().resize(…).webp({ quality: 76 }).toFile(…);
  catalog.push({ src, thumbnail, name, description: description?.trim() || null, width, height, categoryId });
  
  // PsiCositas.jsx
  <img alt={description ?? name ?? `Producto Psicositas ${n}`} width={width} height={height} … />
  ```
- **Alternativas:** Poner nombres descriptivos a los archivos en Drive: el código ya los usa cuando no son marcas de tiempo.
- **Riesgo de implementación:** Bajo. Redactar cada descripción es trabajo de contenido (Sesión 2).
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -c 'alt="Abrir foto de Psicositas'` → `0`.
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -o '<img[^>]*resourceCard__image[^>]*>' | grep -c 'width='` → `15`.
- **Referencia oficial:** https://developers.google.com/search/docs/appearance/google-images

### SEO-T-012 — ETag y Last-Modified cambian en cada deploy para todos los archivos, y las miniaturas versionadas usan max-age=30
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Azure
- **Evidencia:**
  - `evidence/http/*.txt`: el HTML, robots.txt, el sitemap, el JS, las imágenes y la 404 responden con el mismo `ETag: "90006568"` y `Last-Modified: Thu, 03 Dec 2026 02:00:28 GMT` (la hora del último deploy), incluso los archivos que no cambian desde hace meses. Reproducir: `bash docs/seo-audit/scripts/http-checks.sh`.
  - `evidence/http/psicositas-miniatura.txt`: `Cache-Control: public, must-revalidate, max-age=30` en `/psi-cositas-images/<ID-DRIVE>-8-thumb.webp`.
- **URLs afectadas:**
  - Todo el sitio (validadores)
  - https://psicomarcelazamora.com/psi-cositas-images/* (caché)
- **Archivos y líneas:** `public/staticwebapp.config.json` (`routes` solo cubre `/assets/*`)
- **Comportamiento actual:** Azure Static Web Apps asigna un ETag y un Last-Modified por deploy, no por archivo. Después de cada deploy, una petición condicional de Googlebot con los validadores viejos recibe 200 en lugar de 304. Las miniaturas tienen un nombre versionado (ID + versión de Drive), pero se cachean solo 30 s.
- **Comportamiento esperado:** Validadores estables mientras el archivo no cambie, y caché larga para los archivos con nombre versionado.
- **Causa raíz:** Los validadores dependen de la plataforma y no se pueden configurar en SWA. A eso se suma que no hay regla de caché para `/psi-cositas-images/*`.
- **Impacto SEO:** Eficiencia de rastreo: menos respuestas 304. Con 17 URLs el efecto sobre el presupuesto de rastreo es mínimo. No es requisito de indexación ni factor de ranking.
- **Recomendación:** Añadir caché inmutable para las imágenes del catálogo, cuyo nombre ya cambia con cada versión. Los validadores no se pueden tocar en SWA; se mitiga con menos deploys sin cambios (SEO-T-007) y un `lastmod` real (SEO-T-003).
  ```json
  { "route": "/psi-cositas-images/*", "headers": { "Cache-Control": "public, max-age=31536000, immutable" } }
  ```
- **Alternativas:** Saltar el deploy cuando no cambiaron ni el código ni el catálogo (comparando un hash del manifiesto). Obliga a guardar ese hash entre ejecuciones.
- **Riesgo de implementación:** Bajo: si una foto cambia en Drive, cambia su versión y, con ella, su nombre.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:** `curl -sI https://psicomarcelazamora.com/psi-cositas-images/<archivo>-thumb.webp | grep -i cache-control` → `public, max-age=31536000, immutable`.
- **Referencia oficial:**
  - https://developers.google.com/search/blog/2024/12/crawling-december-caching
  - https://learn.microsoft.com/en-us/azure/static-web-apps/configuration

### SEO-T-013 — Página 404: canonical estático a /404.html (que redirige), /404 responde 200 y la respuesta 404 va sin comprimir
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Azure
- **Evidencia:**
  - `evidence/logs/comandos-hallazgos.log`: `/esto-no-existe-12345` → 404 con `<link rel="canonical" href="https://psicomarcelazamora.com/404.html" />`; `/404.html` → 301 a `/404`; `/404` → 200; la respuesta 404 llega sin `Content-Encoding`.
  - `evidence/http/inexistente.txt` (404 de 8574 B sin comprimir) y `evidence/playwright/render-diff.md` (fila `/esto-no-existe-12345`: tras hidratar, el canonical y `og:url` pasan a la URL pedida).
- **URLs afectadas:**
  - Cualquier URL inexistente
  - https://psicomarcelazamora.com/404
  - https://psicomarcelazamora.com/404.html
- **Archivos y líneas:**
  - `scripts/prerender.mjs:16,22,25` (la 404 se prerenderiza con canonical y `og:url`)
  - `src/hooks/usePageMeta.js:58-59` (canonical calculado también con `noIndex`)
  - `src/pages/NotFound.jsx:9`
  - `scripts/check-seo.mjs:20` (exige un canonical también en la 404)
- **Comportamiento actual:** Las URLs inexistentes reciben un 404 real con `noindex`, que es lo correcto. Pero el HTML de la 404 declara canonical a `/404.html`, una URL que redirige, y al hidratar el canonical y `og:url` pasan a la URL que no existe. Además, `/404` es un 200 con `noindex` y el cuerpo de la 404 no se comprime.
- **Comportamiento esperado:** Una página de error sin canonical ni `og:url`. Que `/404` responda 404 sería deseable, pero no imprescindible, porque lleva `noindex`.
- **Causa raíz:** `usePageMeta` y el prerender emiten canonical aunque la página sea `noindex`. Azure sirve `/404.html` como un archivo estático más.
- **Impacto SEO:** Mínimo, de higiene: las páginas de error no se indexan (404 + noindex). La falta de compresión de la 404 viene de la plataforma y es despreciable.
- **Recomendación:** No emitir canonical ni `og:url` en las páginas `noIndex`, y eximir a la 404 en `check-seo.mjs:20`:
  ```js
  // scripts/prerender.mjs (head): sin canonical ni og:url en páginas noindex
  const indexable = !meta.robots.startsWith("noindex");
  indexable ? `<link rel="canonical" href="${escape(meta.canonical)}" />` : "",
  // src/hooks/usePageMeta.js (efecto): actualizar o quitar el canonical según noIndex
  ```
- **Alternativas:** Dejar `/404` como está: el `noindex` ya impide que se indexe. Forzar un 404 en `/404` con una regla de SWA no se probó.
- **Riesgo de implementación:** Bajo. Hay que cambiar a la vez el prerender, el hook y `check-seo`.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `npm run build && grep -c 'rel="canonical"' dist/404.html` → `0`.
  - `curl -s https://psicomarcelazamora.com/esto-no-existe-12345 | grep -c 'rel="canonical"'` → `0`.
- **Referencia oficial:** —

### SEO-T-014 — Imágenes sobredimensionadas: logo del header, fondo de Términos (922 KB) y retrato de Sobre mí sin srcset
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Rendimiento
- **Evidencia:**
  - `evidence/logs/build-1.log`: `terms-background-*.jpg` pesa 922,52 kB, `marcela-retrato-*.jpg` 166,68 kB y `logo-header-*.png` 20,45 kB. Reproducir: `npm run build`.
  - `data/performance-baseline.json`: `image-delivery-insight` señala `logo-header` en todas las rutas (20 448 B, ahorro estimado de 19 555 B). En `/sobre-mi`, escritorio, el LCP es `img.aboutHero__photo`, con `priorityHinted: false` y un ahorro de imagen estimado de 156 KiB.
  - `evidence/logs/onpage-check.log`: 11 imágenes únicas sin `width`/`height`: 6 portadas SVG en línea de `/recursos` y las miniaturas de Psicositas (al redactar los IDs, las 15 miniaturas cuentan como 5). Reproducir: `node docs/seo-audit/scripts/onpage-check.mjs`.
- **URLs afectadas:**
  - Todas (logo del header)
  - https://psicomarcelazamora.com/terminos-y-condiciones y /terminos-y-condiciones-eap (fondo)
  - https://psicomarcelazamora.com/sobre-mi (retrato)
- **Archivos y líneas:**
  - `src/components/Header.jsx:44-47` (PNG de 200×140 declarado como 50×50)
  - `src/styles/terms.css:7` (`terms-background.jpg`, 5083×5083, 922 521 B)
  - `src/pages/SobreMi.jsx:59-62` (899×1600, sin `srcset` ni `fetchpriority`)
  - `scripts/check-seo.mjs:76-84` (el presupuesto de 200 KB solo mide las imágenes referenciadas en el HTML, no las de CSS)
- **Comportamiento actual:** Las imágenes se sirven a su tamaño original. El fondo de Términos pesa 922 KB y pasa el control de `check-seo` porque se carga desde CSS.
- **Comportamiento esperado:** Cada imagen a no más del doble de su tamaño en pantalla, en WebP o AVIF, y la imagen LCP con prioridad alta.
- **Causa raíz:** Los archivos fuente se publican sin redimensionar ni generar variantes.
- **Impacto SEO:** Rendimiento y UX en páginas secundarias (las legales) y en Sobre mí, cuyo LCP de escritorio ya es bueno (1,15 s). No es requisito de indexación.
- **Recomendación:** Exportar las mismas imágenes a su tamaño de uso, sin cambio visual: el logo al doble de lo mostrado, el fondo de Términos a unos 1600 px en WebP, y el retrato de Sobre mí con `srcset` de 450 y 900 px y `fetchPriority="high"`. Extender además el presupuesto de `check-seo` a todas las imágenes de `dist/assets`:
  ```js
  // scripts/check-seo.mjs: presupuesto para todas las imágenes publicadas, también las de CSS
  for (const name of await readdir(new URL("assets/", output))) if (/\.(png|jpe?g|webp|avif)$/i.test(name)) {
    const { size } = await stat(new URL(`assets/${name}`, output));
    assert.ok(size / 1024 <= MAX_IMAGE_KB, `${name}: ${Math.round(size / 1024)} KB supera el presupuesto`);
  }
  ```
- **Alternativas:** Un plugin de imágenes para Vite, como vite-imagetools. Suma una dependencia y necesita aprobación (AGENTS.md).
- **Riesgo de implementación:** Bajo, si se comparan capturas antes y después.
- **Esfuerzo:** M (<1 día)
- **Criterios de aceptación:**
  - `npm run build && find dist/assets -name '*.jpg' -size +200k` → sin resultados.
  - Lighthouse: `image-delivery-insight` sin `logo-header` en `data/performance-baseline.json`.
- **Referencia oficial:** —

### SEO-T-015 — Los mapas de Google en /contacto suman unos 450 KB de JS de terceros
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** Rendimiento
- **Evidencia:** `evidence/lighthouse/contacto-mobile-{1,2,3}.json` y `data/performance-baseline.json`: `/contacto` transfiere unos 658 KB de JS en 50 peticiones, frente a 206 KB y 13 peticiones en la home. Aun así, el rendimiento de laboratorio es bueno (0,97; LCP móvil de 2,0 s). Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/lighthouse.mjs`.
- **URLs afectadas:** https://psicomarcelazamora.com/contacto
- **Archivos y líneas:** `src/pages/Contacto.jsx:175` y `:216-222` (iframes de Maps, ya con `loading="lazy"`)
- **Comportamiento actual:** Los dos iframes de Google Maps ya usan `loading="lazy"`, pero se cargan al abrir la página (Lighthouse los descargó en las 3 corridas), probablemente porque quedan dentro del margen de carga anticipada del navegador.
- **Comportamiento esperado:** Cargar el JS de terceros solo cuando alguien quiere ver el mapa.
- **Causa raíz:** El mapa interactivo de Google Maps se descarga entero aunque nadie lo use.
- **Impacto SEO:** Rendimiento y UX en la página de conversión, con métricas de laboratorio que ya están en «bueno». Sin impacto en la indexación.
- **Recomendación:** Usar una fachada: una imagen estática (por ejemplo, la foto de la sede que ya existe) y un botón «Ver mapa» que inserte el iframe al hacer clic. Los enlaces a Google Maps y Waze ya cubren la navegación. Como cambia el aspecto de la tarjeta, requiere aprobación de diseño (AGENTS.md).
- **Alternativas:** Dejarlo como está: las métricas son buenas y el mapa transmite confianza.
- **Riesgo de implementación:** Bajo en lo técnico; requiere aprobación de diseño.
- **Esfuerzo:** M (<1 día)
- **Criterios de aceptación:** Lighthouse móvil en `/contacto`: menos de 250 KB de JS transferido (`transferBytesByType.Script` en `data/performance-baseline.json`).
- **Referencia oficial:** —

### SEO-T-016 — Los IDs de archivos y subcarpetas de Drive quedan públicos en las URLs de imágenes y filtros
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Psicositas
- **Evidencia:** `evidence/logs/psicositas-check.json`: 218 URLs de imagen con el ID de Drive en el nombre y `categoryIdsPublished: true`. En los 109 ítems hay 0 correos y 0 propietarios o enlaces de Drive. Los IDs están redactados como `<ID-DRIVE>` en toda la evidencia. Reproducir: `node docs/seo-audit/scripts/psicositas-check.mjs`.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/psi-cositas-images/* (218 archivos)
  - https://psicomarcelazamora.com/psi-cositas?pagina=1&categoria=<ID-DRIVE>
- **Archivos y líneas:**
  - `scripts/sync-psi-cositas.mjs:51` (la categoría es el ID de la subcarpeta)
  - `scripts/sync-psi-cositas.mjs:59-60` (el nombre es el ID de Drive más la versión)
  - `scripts/sync-psi-cositas.mjs:74`
- **Comportamiento actual:** Cada imagen se publica como `<ID de Drive>-<versión>.<ext>` y los filtros usan el ID de la subcarpeta. No se publican correos, propietarios ni enlaces de Drive.
- **Comportamiento esperado:** URLs que no revelen identificadores internos de Drive y, si es posible, que sean descriptivas.
- **Causa raíz:** El ID de Drive sirve como clave estable, lo cual es correcto, pero se usa también como nombre público.
- **Impacto SEO:** Menor: nombres de archivo y URLs de filtro sin significado (Google sugiere nombres de archivo descriptivos para las imágenes). El riesgo principal es de privacidad: no se comprobó si los archivos de Drive son accesibles con ese ID, y no se debe probar.
- **Recomendación:** Derivar un nombre público estable sin el ID y usar el slug del nombre de la carpeta en los filtros:
  ```js
  import { createHash } from "node:crypto";
  const key = createHash("sha256").update(id).digest("base64url").slice(0, 12);
  const filename = `${key}-${version}.${extension}`;
  const categorySlug = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  ```
- **Alternativas:** Construir los nombres a partir del nombre del archivo, si en Drive se usan nombres descriptivos (ver SEO-T-011).
- **Riesgo de implementación:** Bajo. Todas las URLs de imagen y de filtro cambian una vez y las viejas pasan a 404; no se conocen enlaces externos hacia ellas.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -oE 'psi-cositas-images/[A-Za-z0-9_-]{25,}-[0-9]+' | wc -l` → `0`.
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -oE 'categoria=[A-Za-z0-9_-]{25,}' | wc -l` → `0`.
- **Referencia oficial:** https://developers.google.com/search/docs/appearance/google-images

### SEO-T-017 — El contraste de .sectionLabel en /contacto es de 3,7:1 (WCAG 1.4.3 pide 4,5:1)
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Móvil/A11y
- **Evidencia:** `evidence/axe/contacto-movil.json` (axe-core 4.14.1, `color-contrast`, serious, 1 nodo: «Atención Presencial», #837f87 sobre #fbf7fc, 13 px en negrita, 3,7:1) y `evidence/logs/mobile-a11y.log`. Reproducir: `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/mobile-a11y.mjs`.
- **URLs afectadas:** https://psicomarcelazamora.com/contacto
- **Archivos y líneas:** `src/styles/contacto.css:369-376` (`color: rgba(42,34,48,.58)`)
- **Comportamiento actual:** La etiqueta de sección tiene un contraste de 3,7:1, por debajo del 4,5:1 que exige WCAG 2.2 AA para texto normal. A 13 px, aunque vaya en negrita, no cuenta como texto grande.
- **Comportamiento esperado:** Contraste de 4,5:1 o más.
- **Causa raíz:** La opacidad del color del texto es demasiado baja.
- **Impacto SEO:** Ninguno directo: el contraste no es una señal de ranking. Es un requisito de accesibilidad y de UX.
- **Recomendación:** Oscurecer el color dentro de la regla existente, por ejemplo a `#6b6670` (5,27:1 sobre #fbf7fc) o con una opacidad de .68 o más, y confirmarlo con axe. Como es un cambio de color, requiere aprobación (AGENTS.md).
  ```css
  /* src/styles/contacto.css:369-376, dentro de la regla .sectionLabel existente */
  color: #6b6670; /* contraste AA: 5,27:1 sobre #fbf7fc */
  ```
- **Alternativas:** Subirla a texto grande (18,66 px o más en negrita) en lugar de oscurecerla. Cambia más el diseño.
- **Riesgo de implementación:** Bajo: es un cambio visual leve.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:** `SEO_TOOLS_DIR=<carpeta con playwright-core, lighthouse y axe-core> node docs/seo-audit/scripts/mobile-a11y.mjs` → `/contacto: axe sin violaciones`.
- **Referencia oficial:** —

### SEO-T-018 — Higiene del workflow: actions/checkout@v3, sin caché de npm y con la versión de Node del build de Oryx sin fijar
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** CI/CD
- **Evidencia:**
  - Lectura de `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml`.
  - `evidence/logs/oryx-node.txt`: el build de Oryx eligió Node `v22.23.2` por su cuenta. Reproducir: `gh run view 47015945185 --log | grep -A2 'Using Node version'`.
- **URLs afectadas:** Ninguna directamente: es el pipeline de deploy.
- **Archivos y líneas:**
  - `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:26` (`actions/checkout@v3`)
  - `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:30-33` (`setup-node@v4` sin `cache: npm`; solo corre si hay variables de WIF)
  - `package.json` (sin `engines`)
- **Comportamiento actual:** `checkout@v3` es una versión mayor anterior. `npm ci` se repite sin caché en cada ejecución. Oryx, que hace el build que se publica, elige la versión de Node sin ninguna restricción del proyecto: hoy coincide con la 22, pero puede cambiar sin aviso.
- **Comportamiento esperado:** Acciones al día, o fijadas por SHA como ya se hace con `google-github-actions/auth`; caché de dependencias; y Node fijado para el build que se publica.
- **Causa raíz:** La plantilla inicial de Azure no se actualizó.
- **Impacto SEO:** Ninguno directo. Afecta a la fiabilidad del pipeline que publica el prerender: un cambio de Node podría romper el build o alterar el HTML generado.
- **Recomendación:** Actualizar a `actions/checkout@v4`, agregar `cache: npm` a `setup-node` y declarar en `package.json` el rango de Node, que Oryx usa para elegir la versión (confirmarlo en el primer run):
  ```json
  "engines": { "node": ">=22 <23" }
  ```
- **Alternativas:** Fijar `actions/checkout` por SHA, igual que `google-github-actions/auth`.
- **Riesgo de implementación:** Bajo. En el primer run hay que verificar que Oryx muestre la versión esperada.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:**
  - `grep -cE 'checkout@v4|cache: npm' .github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml` → `2`.
  - `gh run view <id> --log | grep -A2 'Using Node version'` → `v22.x`.
- **Referencia oficial:** —

### SEO-T-019 — La URL de cada foto de Psicositas cambia con cualquier cambio del archivo en Drive, también de metadatos
- **Severidad:** P4
- **Estado:** Probable
- **Confianza:** Media
- **Categoría:** Psicositas
- **Evidencia:**
  - Documentación de la API de Drive v3 (recurso `files`, campo `version`): el número aumenta con cada cambio del archivo en el servidor, incluidos los que el usuario no ve. Verificado en `evidence/logs/referencias.log`. Reproducir: `bash docs/seo-audit/scripts/referencias.sh`.
  - `scripts/sync-psi-cositas.mjs:59-60`: la versión forma parte del nombre publicado. Las líneas `:84-85` reemplazan entera la carpeta publicada, así que la URL anterior pasa a 404 en el siguiente deploy.
  - No observado en producción: durante la sesión no hubo ninguna sincronización (SEO-T-007), y esta sesión no podía ejecutar el sync.
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas-images/* (218 archivos)
- **Archivos y líneas:**
  - `scripts/sync-psi-cositas.mjs:25` (`fields` pide `version`)
  - `scripts/sync-psi-cositas.mjs:59-60` (`${id}-${version}`)
  - `scripts/sync-psi-cositas.mjs:84-85` (reemplazo completo de la carpeta publicada)
- **Comportamiento actual:** El nombre de cada archivo incluye la `version` de Drive, que sube con cualquier cambio del archivo: contenido, nombre, descripción, carpeta o permisos. En la siguiente sincronización la foto se publica con una URL nueva y la anterior deja de existir.
- **Comportamiento esperado:** La URL de una foto cambia solo cuando cambian sus bytes.
- **Causa raíz:** Se usa `version`, que cuenta todos los cambios del archivo, como huella del contenido.
- **Impacto SEO:** Menor. Google Imágenes pierde la URL que tenía indexada y tiene que descubrir la nueva, y los enlaces externos a la imagen se rompen. Las fotos que no se tocan en Drive conservan su URL (B8). Aplicar SEO-T-011 (descripciones o nombres en Drive) cambiaría una vez la URL de cada foto editada.
- **Recomendación:** Derivar la parte variable del nombre de los bytes descargados, que el sync ya tiene en memoria. Los nombres se calculan después de la descarga:
  ```js
  import { createHash } from "node:crypto";
  // scripts/sync-psi-cositas.mjs, después de leer `original` (línea 62)
  const hash = createHash("sha256").update(original).digest("base64url").slice(0, 10);
  const filename = `${id}-${hash}.${extension}`;
  const thumbnail = `${id}-${hash}-thumb.webp`;
  ```
- **Alternativas:** Pedir `md5Checksum` en `fields` (Drive lo da para archivos binarios), validarlo con `/^[a-f0-9]{32}$/` como hoy se valida `version`, y usarlo en lugar de `version`. Depende de un campo de Drive en lugar de los bytes que se publican.
- **Riesgo de implementación:** Bajo. Todas las URLs de imagen cambian una vez. Conviene aplicarlo en el mismo cambio que SEO-T-016, para que cambien una sola vez.
- **Esfuerzo:** S (<1 h)
- **Criterios de aceptación:** Cambiar solo el nombre o la descripción de una foto de la página 1 en Drive y esperar al siguiente deploy: `node docs/seo-audit/scripts/psicositas-check.mjs` → `lista de miniaturas IGUAL` frente a la corrida anterior.
- **Referencia oficial:** https://developers.google.com/workspace/drive/api/reference/rest/v3/files
