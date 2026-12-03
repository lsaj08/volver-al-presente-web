# 02 — Auditoría técnica (B3 a B10)

Estados por verificación: **PASS**, **FAIL**, **PARTIAL**, **NOT TESTED** y **BLOCKED**. Cada FAIL o PARTIAL remite al hallazgo de `03-hallazgos-tecnicos.md` que lo trata. Las rutas de evidencia son relativas a `docs/seo-audit/`.

Origen auditado: `https://psicomarcelazamora.com`, deploy de baa99c6 (2026-12-03 02:00Z). Para lo local se usó el build de esa misma revisión, sin catálogo de Psicositas, porque el catálogo solo existe en CI.

## B3 — HTML prerenderizado frente a producción y DOM hidratado

Se compararon seis vistas de 22 URLs: las 17 oficiales y 5 variantes. A es `dist/<ruta>/index.html`; B, el HTML de producción; C, el DOM tras JS (`networkidle`); D, la página sin JS; E, la navegación interna desde la home; F, la recarga directa. Evidencia: `evidence/playwright/render-results.json`, `evidence/playwright/render-diff.md` (45 diferencias) y `evidence/html/`. Reproducir: `SEO_TOOLS_DIR=… node docs/seo-audit/scripts/compare-render.mjs`.

| Verificación | Estado | Detalle |
|---|---|---|
| Title, description, canonical, robots y H1 iguales en A, B y C | PASS | En las 17 rutas oficiales, `render-diff.md` no lista diferencias en ninguno de esos campos |
| Contenido que solo aparece tras JS (C frente a A y B) | PASS (17 rutas) / FAIL (paginación) | En las 17 rutas, B, C, D, E y F comparten el mismo hash del texto principal. En `/psi-cositas`, A (28 palabras) difiere de B (22) porque el build local no tiene catálogo, que solo existe en CI: es una diferencia esperada. `?pagina=N` solo cambia tras JS (SEO-T-004) |
| Canonical duplicado o hacia otra ruta | PASS / FAIL | En las 17, un solo canonical, autorreferente y absoluto. `/index` y `//sobre-mi` lo cambian tras hidratar (SEO-T-010). La 404 lo cambia a la URL pedida (SEO-T-013) |
| Restos de contenido o meta de otra ruta tras navegar (E frente a F) | PASS | E coincide con F en las 17 rutas: la navegación del router no arrastra title, meta ni JSON-LD de la ruta anterior |
| Errores de hidratación en la consola | PASS / FAIL | En las 17, ninguno; el `net::ERR_FAILED` viene del bloqueo deliberado del script de seguimiento (`evidence/logs/tracking-check.log`). En `/index` y `//sobre-mi`, React #418 (SEO-T-010) |
| Enlaces no rastreables | PASS | La navegación, el pie y los CTA son `<a href>`, con 0 anclas vacías y 0 enlaces internos rotos (B5). El botón del menú móvil solo abre la lista de enlaces |
| Contenido con JS deshabilitado (D) | PASS | D coincide con B en las 17 rutas: el contenido completo está en el HTML |
| HTML para Googlebot frente a navegador | PASS | Mismo cuerpo byte a byte (`evidence/http/home-googlebot.body.txt` y `home-navegador.body.txt`) |

## B4 — Rastreo, indexabilidad y Azure Static Web Apps

Configuración (`public/staticwebapp.config.json`), comparada con la documentación oficial de SWA: `trailingSlash: "never"`, `responseOverrides.404 → /404.html`, `routes` con caché inmutable solo para `/assets/*`, y `globalHeaders` `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`. No hay `navigationFallback`. Evidencia de producción: `evidence/http/*.txt` (cabeceras completas) y `evidence/logs/http-checks.log`. Reproducir: `bash docs/seo-audit/scripts/http-checks.sh`.

| Caso | Resultado en producción | Estado | ¿Se resuelve en SWA? |
|---|---|---|---|
| `http://` → `https://` | 301 directo, 1 salto | PASS | — |
| non-www ↔ www | `https://www` → 301 al apex en 1 salto. `http://www` necesita 2 saltos (http→https→apex) | PARTIAL | No: la redirección a HTTPS la hace la plataforma antes que la de dominio. Impacto despreciable |
| `*.azurestaticapps.net` (host por defecto) | 301 al apex en la raíz, en `/sobre-mi` y en `/robots.txt` | PASS | — |
| Previews de PR | No hay ningún PR abierto; el entorno del PR 7 responde 404 (cerrado) | NOT TESTED | Ver B10 y `06-bloqueos-y-notas-sesion-2.md` |
| `/ruta`, `/ruta/`, `/ruta/index.html` | 200; 301 a `/ruta`; 301 a `/ruta`. Canonical `/sobre-mi` en todos | PASS | — |
| `/esto-no-existe-12345` y `/servicios/no-existe` | 404 con el HTML de `404.html` (`noindex, follow`) | PASS | — |
| `/assets/no-existe.js` | 404 | PASS | — |
| `/sobre-mi?utm_source=x` | 200, canonical sin parámetros | PASS | — |
| `/Sobre-Mi` | 404. Las URLs distinguen mayúsculas, así que no hay duplicados | PASS | — |
| `/index` y `//sobre-mi` | 200 con HTML indexable que el cliente convierte en NotFound | FAIL | Sí: redirección en `routes` para `/index` (SEO-T-010) |
| `/404` | 200 con `noindex`; `/404.html` → 301 a `/404` | PARTIAL | Inocuo por el `noindex` (SEO-T-013) |
| `robots.txt` | 200: `User-agent: *`, `Allow: /` y `Sitemap:` absoluto. No bloquea CSS ni JS | PASS | — |
| `sitemap.xml` | XML válido con 17 URLs canónicas, todas 200 e indexables, sin previews. Pero las 17 tienen `lastmod` = fecha del build | PARTIAL | Se resuelve en el build, no en SWA (SEO-T-003) |
| Soft 404 por `navigationFallback` | No existe `navigationFallback`, y `check-seo.mjs:116` impide agregarlo | PASS | — |
| ¿Se oculta HTML prerenderizado sirviendo siempre `index.html`? | No: cada ruta recibe su propio HTML | PASS | — |
| Cabeceras incorrectas | Ninguna. HSTS (`max-age=10886400; includeSubDomains; preload`), nosniff y Referrer-Policy | PASS | — |
| `Cache-Control` | HTML, robots, sitemap e imágenes de `public/`: `public, must-revalidate, max-age=30`. `/assets/*` con hash: `max-age=31536000, immutable`. Miniaturas versionadas de Psicositas: 30 s | PARTIAL | Sí: regla para `/psi-cositas-images/*` (SEO-T-012) |
| Validadores | `ETag` y `Last-Modified` únicos por deploy en todos los archivos | PARTIAL | No configurable (SEO-T-012) |
| Compresión | brotli en HTML, JS, CSS, robots y sitemap. La respuesta 404 sale sin comprimir | PARTIAL | No configurable; despreciable (SEO-T-013) |
| HTTP/2 y HTTP/3 | h2 y h3 según Lighthouse. curl muestra HTTP/1.1 porque Schannel no negocia h2 | PASS | — |

## B5 — On-page técnico

Evidencia: `evidence/playwright/onpage-report.json` y `evidence/logs/onpage-check.log`. Reproducir: `node docs/seo-audit/scripts/onpage-check.mjs --externos`.

| Verificación | Estado | Detalle |
|---|---|---|
| Title y meta description presentes y únicos | PASS | 17 de 17; 0 duplicados y 0 ausentes |
| Un solo H1 y jerarquía sin saltos | PASS | 0 páginas con un número de H1 distinto de 1; 0 saltos de nivel |
| `lang`, `charset` y `viewport` | PASS | `es-CR`, `UTF-8` y `width=device-width, initial-scale=1.0` en las 17 |
| Open Graph y Twitter Card | PASS | `og:image` responde 200 y mide 1200×628; `summary_large_image` |
| Favicon, `apple-touch-icon` y manifest | PASS | 4 enlaces de iconos por página; los archivos responden 200 |
| Imágenes informativas sin alt | PASS | 0 sin alt. Las portadas SVG de `/recursos` llevan un alt descriptivo del recurso, aceptable |
| Calidad del alt en Psicositas | PARTIAL | El alt es genérico y describe la acción, no el producto (SEO-T-011) |
| `width`/`height` | PARTIAL | 11 imágenes únicas sin dimensiones (portadas SVG en línea y miniaturas de Psicositas). El CLS medido es ≈ 0 (SEO-T-011, SEO-T-014) |
| Anchor text genérico | PASS | 0 anclas «aquí», «ver más» o similares; 0 anclas vacías |
| Enlaces internos rotos | PASS | 0 |
| Enlaces externos rotos | PASS | 17 únicos: 12 de WhatsApp (cambia el mensaje prellenado), la agenda de PsicoCEO, 2 de Google Maps y 2 de Waze. Todos 2xx, con `rel="noopener noreferrer"` |

## B6 — Datos estructurados existentes

Hay dos bloques por página: `#site-schema`, con un `@graph` de Organization, dos sedes, Person y WebSite, y `#page-schema`, con BreadcrumbList y, en servicios, Service. Evidencia: `evidence/logs/schema-check.json` y `.log`. Reproducir: `SEO_TOOLS_DIR=… node docs/seo-audit/scripts/schema-check.mjs --urls`. Para la validación se usó el vocabulario oficial de schema.org (3256 términos).

| Verificación | Estado | Detalle |
|---|---|---|
| Sintaxis (JSON parseable) | PASS | 17 de 17 páginas y 404 |
| Tipos que existen en schema.org | FAIL | `Psychologist` no existe (SEO-T-002). El resto existe: Organization, Country, MedicalBusiness, PostalAddress, GeoCoordinates, AdministrativeArea, Person, CollegeOrUniversity, WebSite, BreadcrumbList, ListItem, Service y ServiceChannel |
| Propiedades coherentes con el contenido visible | PASS (muestreo) | El nombre de la marca es el H1 de la home; Marcela Zamora, el teléfono y las localidades de las dos sedes (Heredia y San José) aparecen en `/contacto`. Las 22 URLs citadas (sameAs, logo, imágenes, páginas) responden 2xx. No se declaran horario ni precios, y el código lo explica (`src/data/seo.js:36`) |
| `@id` consistentes entre páginas | PASS | 0 `@id` con definiciones distintas entre páginas; 0 referencias sin resolver |
| Entidades duplicadas o contradictorias | PASS | Un solo `@graph`, enlazado por `@id` |
| Migas de pan donde corresponde | PARTIAL | Las tienen 11 páginas; falta `/contacto` (SEO-T-001) |
| Elegibilidad según Google | PARTIAL | BreadcrumbList es elegible para migas (11 páginas). Organization tiene `logo` de 512×512, por encima del mínimo de 112×112. WebSite declara `name` y `alternateName` para el nombre del sitio. MedicalBusiness, subtipo de LocalBusiness, tiene nombre y dirección, sin las propiedades recomendadas de horario y precio. Service y Person no tienen resultado enriquecido propio en Google. Rich Results Test: NOT TESTED |

## B7 — Rendimiento y Core Web Vitals

Lighthouse 13.7.0 contra producción: 3 corridas por ruta en móvil (simulación de 4G lenta) y 3 en escritorio. Se reporta la mediana. Evidencia: `evidence/lighthouse/*.json` (30 informes), `data/performance-baseline.json` y `evidence/logs/lighthouse.log`. Reproducir: `SEO_TOOLS_DIR=… node docs/seo-audit/scripts/lighthouse.mjs`. Son datos de laboratorio, medidos desde una red doméstica de Costa Rica.

| Ruta | Factor | Perf. | LCP (ms) | FCP (ms) | TBT (ms) | CLS | Peticiones | Elemento LCP |
|---|---|---|---|---|---|---|---|---|
| `/` | móvil | 0,92 | **3158** | 2056 | 8 | 0 | 13 | `div.heroHome__image` (fondo CSS, precargado) |
| `/` | escritorio | 0,97 | 1094 | 914 | 0 | 0,037 | 13 | ídem |
| `/terapia-ansiedad` | móvil | 0,94 | 2037 | 2037 | 194 | 0 | 12 | `p` (texto) |
| `/terapia-ansiedad` | escritorio | 0,98 | 894 | 894 | 0 | 0,004 | 12 | `p` (texto) |
| `/sobre-mi` | móvil | 0,97 | 2070 | 2070 | 6 | 0 | 13 | `p.aboutLead` (texto) |
| `/sobre-mi` | escritorio | 0,96 | 1151 | 933 | 0 | 0,012 | 13 | `img.aboutHero__photo` (sin `fetchpriority`) |
| `/contacto` | móvil | 0,97 | 2029 | 2029 | 0 | 0 | 50 | `p.hero__lead` (texto) |
| `/contacto` | escritorio | 0,97 | 897 | 897 | 0 | 0,007 | 50 | `h1.h1` (texto) |
| `/psi-cositas` | móvil | 0,93 | **2901** | 2017 | 19 | 0 | 26 | `img.resourceCard__image` con `loading="lazy"` |
| `/psi-cositas` | escritorio | 0,95 | 1195 | 995 | 0 | 0,001 | 27 | ídem |

| Verificación | Estado | Detalle |
|---|---|---|
| LCP de laboratorio ≤ 2,5 s | PARTIAL | En móvil lo superan la home (3,2 s; 3,8 s en la web de PSI) y Psicositas (2,9 s): SEO-T-006 y SEO-T-005. El resto lo cumple |
| Causa del LCP | — | En la home, la hoja de Google Fonts bloquea el render (~974 ms simulados) junto con el CSS (~241 ms), y el retrato es un JPEG único de 166,7 KB, aunque ya precargado con `fetchpriority="high"` (`scripts/prerender.mjs:39`). En Psicositas, la imagen LCP es lazy. En el resto el LCP es texto y coincide con el FCP |
| CLS | PASS | ≤ 0,037 en todas las rutas. El 0,037 de la home en escritorio es el bloque `heroHome__art`, que se mueve al cambiar de fuente |
| Bundle JS y CSS, code splitting y coste de hidratación | PASS | Bundle del sitio: un solo chunk de 313 KB sin comprimir en producción (293 KB en el build local, que no incluye el catálogo de Psicositas), ~97 KB transferidos con brotli; Lighthouse estima entre 27 y 44 KB sin usar según la ruta. CSS propio: 24,5 KB, 6,2 KB transferidos. No hay code splitting, y con este tamaño no hace falta. TBT de mediana ≤ 19 ms salvo `/terapia-ansiedad` móvil: 194 ms (corridas de 194, 198 y 105 ms), con tareas largas del propio documento (181 ms), del script de seguimiento (180 ms) y del bundle (106 y 62 ms). Es un dato de laboratorio y no equivale a INP |
| JS de terceros | PARTIAL | Seguimiento de PsicoCEO: ~109 KB transferidos (345 KB sin comprimir), sin minificar, en todas las rutas. Google Maps en `/contacto`: ~450 KB (SEO-T-015) |
| Fuentes | PARTIAL | Google Fonts (Atma y Montserrat) con `display=swap` y `preconnect` a los dos orígenes (`index.html:14-19`), sin `preload`. La hoja bloquea el render (SEO-T-006). Pesan 51,5 KB |
| Imágenes | PARTIAL | El retrato de la home se precarga con prioridad alta. Faltan `srcset`/`sizes` en los retratos, `fetchpriority` en Sobre mí y carga inmediata en el LCP de Psicositas. El logo del encabezado (200×140 px, 20 KB) se muestra a 88×61 px físicos en el móvil emulado (SEO-T-005, SEO-T-006, SEO-T-014) |
| Datos de campo (CrUX) | BLOCKED / sin datos | API de PSI sin clave: HTTP 429 por la cuota diaria (`evidence/lighthouse/psi-field-data.json`). La web de PSI dice «No hay datos» de campo para la URL y para el origen (`evidence/logs/psi-web.txt`): el sitio no tiene tráfico suficiente en CrUX. No se sustituyen por datos de laboratorio. INP: sin dato |

## B8 — Psicositas y la sincronización horaria

El sync no se ejecutó. Se analizaron el código, el workflow, el HTML y el bundle de producción. Evidencia: `evidence/logs/psicositas-check.json` y `.log`, y `evidence/logs/psicositas-nombres.txt`. Reproducir: `node docs/seo-audit/scripts/psicositas-check.mjs`.

| Pregunta | Respuesta | Estado |
|---|---|---|
| ¿Los IDs y las URLs de imagen son estables entre sincronizaciones? | Sí mientras no se toque el archivo en Drive: el nombre es `<ID de Drive>-<version>` (`sync-psi-cositas.mjs:59-60`), sin marca de tiempo ni posición en la lista. Pero, según la documentación de la API de Drive, `version` sube con cualquier cambio del archivo, también de nombre, descripción, carpeta o permisos, así que esos cambios publican la foto con una URL nueva (SEO-T-019). No se observó en producción porque durante la sesión no hubo ninguna sincronización (SEO-T-007) | PARTIAL (código y documentación) / NOT TESTED (producción) |
| ¿Qué pasa si Drive falla, devuelve 0 archivos o archivos parciales? | Un error HTTP o `incompleteSearch` lanza una excepción, y el deploy no corre (`workflow:56`): producción conserva el último catálogo. Con 0 archivos se publica un catálogo vacío, y los formatos no admitidos se omiten sin aviso. Por otro camino pasa lo mismo: sin las variables de WIF, un push salta el sync y despliega sin manifiesto (`workflow:31-39`, `:56`) | FAIL (SEO-T-008) |
| ¿El sync es idempotente? | El sync sí: mismas entradas dan los mismos nombres y el mismo manifiesto, con reemplazo atómico por carpeta temporal y `rename` (`:84-86`). El workflow no: cada ejecución `schedule` o `workflow_dispatch` hace build y deploy completos aunque nada haya cambiado | PARTIAL (SEO-T-012) |
| ¿Cada deploy cambia el `lastmod` o los hashes? | Los hashes de assets no cambian, porque el build es determinista. El `lastmod` pasa a la fecha del día, y `ETag` y `Last-Modified` cambian en todos los archivos | FAIL (SEO-T-003, SEO-T-012) |
| ¿Hay alt, título y descripción por ítem? | Solo `name`, que es el nombre del archivo, o `null` si es una marca de tiempo de cámara: 103 de 109 son `null`. El alt es genérico y no hay descripción | FAIL (SEO-T-011) |
| ¿Las imágenes están en el HTML prerenderizado? | La página 1 sí: 15 miniaturas en el HTML estático, con el enlace a la página 2. Las páginas 2 a 8 y los filtros, solo tras JS | PARTIAL (SEO-T-004) |
| ¿El JSON público expone metadatos innecesarios de Drive? | Expone los IDs de archivos y de subcarpetas, y los nombres de las categorías (pensados para mostrarse). No expone correos, propietarios ni enlaces de Drive: 0 en 109 ítems. Los campos por ítem son `src`, `thumbnail`, `name` y `categoryId` | PARTIAL (SEO-T-016) |
| ¿El workflow usa WIF correctamente, con permisos mínimos y sin secretos en los logs? | Sí. `permissions: contents: read, id-token: write` (`workflow:20-22`); `google-github-actions/auth` fijado por SHA (`:40`); `token_format: access_token` con alcance `drive.readonly` (`:44-45`); `create_credentials_file: false` y `export_environment_variables: false` (`:46-47`); el token solo llega por `env` al paso del sync (`:51-52`). El log del último run (790 líneas) no contiene ningún token de acceso de Google (se buscó su prefijo, `ya29` seguido de punto). Los PR no reciben token, porque los pasos de sync se saltan con `pull_request` | PASS |

## B9 — Móvil y accesibilidad

Playwright en 390×844 (DPR 3, táctil) contra producción en 5 rutas, con axe-core 4.14.1 (etiquetas `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` y `wcag22aa`). Evidencia: `evidence/playwright/mobile-report.json`, `evidence/playwright/mobile-*.jpg`, `evidence/axe/*-movil.json` y `evidence/logs/mobile-a11y.log`. Reproducir: `SEO_TOOLS_DIR=… node docs/seo-audit/scripts/mobile-a11y.mjs`.

| Verificación | Estado | Tipo | Detalle |
|---|---|---|---|
| Paridad de contenido entre móvil y escritorio | PASS | SEO (indexación mobile-first) | Mismo hash del texto principal en 5 de 5 rutas (469, 255, 732, 279 y 22 palabras) |
| Menú navegable | PASS | SEO y UX | El botón tiene `aria-controls` y `aria-expanded`; abre 7 enlaces visibles, y Escape lo cierra y devuelve el foco al botón (5 de 5) |
| Violaciones WCAG 2.2 AA críticas | PASS | A11y | 0 |
| Violaciones serias | FAIL | A11y (sin impacto SEO) | 1: `color-contrast` en `/contacto` (SEO-T-017) |
| Contraste en nodos sobre imagen o degradado | NOT TESTED | A11y | axe deja entre 3 y 9 nodos por ruta como «incompletos» porque no puede calcular el fondo. Falta revisarlos a mano |
| Tamaño de los objetivos táctiles | PASS | A11y y UX | 0 violaciones de `target-size` (WCAG 2.5.8, la regla de la etiqueta `wcag22aa` en axe 4.14.1) |
| Foco visible | PASS | A11y | Las primeras 12 paradas de tabulación de cada ruta (el script recorre 12) tienen indicador visible: `outline` o `box-shadow` |
| `prefers-reduced-motion` | PASS | A11y | Ninguna regla en el CSS, pero tampoco hay animaciones con `@keyframes`: solo transiciones cortas al pasar el cursor o abrir el menú (de 5 a 16 elementos por ruta) |
| Intersticiales o popups al cargar | PASS | SEO (intersticiales intrusivos) y UX | 0 elementos `fixed` o `sticky` que cubran más del 30 % de la pantalla |
| Desbordamiento horizontal | PASS | UX | 0 de 5 |
| CTA de contacto o agenda visible y funcionando | PARTIAL | UX y conversión, no SEO | Visible sin scroll en `/terapia-ansiedad`, `/contacto` y `/psi-cositas`. En la home (930 px) y en Sobre mí (845 px) queda justo debajo de la primera pantalla de 844 px. Los enlaces de WhatsApp (`wa.me` con el mensaje codificado) y de las agendas responden 2xx (B5). Queda como nota para la Sesión 2 |

## B10 — CI/CD y `check-seo.mjs`

| Verificación | Estado | Detalle |
|---|---|---|
| ¿Qué valida `check-seo.mjs`? | — | Por página: un H1, canonical único y correcto, un `<title>`, title y description únicos, el script de seguimiento una vez, que no queden el dominio viejo, rutas `/src/assets/` ni placeholders, `og:image` de 1200×628, `lang="es-CR"`, favicon y manifest (`:15-37`); JSON-LD del sitio: nombre, las 2 sedes y `sameAs` (`:39-65`); enlaces internos (`:67-75`); un presupuesto de 200 KB por imagen referenciada en el HTML (`:76-84`); `noindex` en la 404 y `index` más el sitemap en el resto (`:85-91`); en servicios, Service, BreadcrumbList y enlaces cruzados (`:93-107`). Global: que exista `<lastmod>` (`:110`), los archivos de iconos (`:111-113`) y la configuración de SWA (rewrite de la 404, sin `navigationFallback` y `trailingSlash: never`; `:114-117`) |
| ¿Recorre todos los HTML? | PASS | Los 17 de `SITE_PATHS` y `404.html` (`:15`) |
| ¿Su fallo bloquea el deploy? | PASS | Corre dentro de `npm run build` (`package.json`), que Oryx ejecuta dentro de `Azure/static-web-apps-deploy` antes de subir `dist`. La corrida `control-falla` confirma que sale con código ≠ 0 |
| ¿Qué problemas de B2 a B8 no detecta? | FAIL | Las 6 mutaciones de `evidence/logs/check-seo-mutaciones.log` (noindex extra, cuerpo vacío, tipo inventado, lastmod falso, migas eliminadas, lazy en el LCP). Tampoco detecta: el tipo `Psychologist`, las migas que faltan en Contacto, el alt genérico, la paginación que solo existe en JS, un catálogo vacío, el fondo de 922 KB cargado desde CSS ni las variantes `/index`. Propuesta probada en seco: `evidence/logs/check-seo-propuesta.log` (SEO-T-009) |
| Orden de los pasos | PASS | checkout → `setup-node` 22 y `npm ci` (solo con las variables de WIF) → auth WIF → sync → `static-web-apps-deploy` (Oryx: instalación, `npm run build` con prerender y `check-seo`, y subida) |
| Concurrencia entre el cron y un push | PASS | Grupo `azure-deploy-${{ github.event.pull_request.number \|\| github.repository }}` sin `cancel-in-progress`: push, cron y `workflow_dispatch` comparten el grupo del repositorio, así que no pueden desplegar a la vez. Corre una ejecución y espera como máximo otra; si llega una tercera, reemplaza a la que esperaba, lo que no pierde cambios porque cada ejecución construye desde `main` y vuelve a sincronizar. Los PR van en su propio grupo |
| Caché de dependencias | PARTIAL | `setup-node` sin `cache: npm`; Oryx vuelve a instalar (SEO-T-018) |
| Versión de Node fijada | PARTIAL | Node 22 solo para el sync; Oryx eligió v22.23.2 por su cuenta (`evidence/logs/oryx-node.txt`) y `package.json` no declara `engines` (SEO-T-018) |
| Manejo de errores del sync | PARTIAL | Un error aborta el sync y el deploy (bien). Como `success()` es implícito en `workflow:56`, si Drive falla tampoco despliegan los push de código: es un compromiso razonable, porque evita publicar sin catálogo, pero conviene saberlo. Un resultado vacío no aborta, y un push sin las variables de WIF despliega sin catálogo (SEO-T-008) |
| Fiabilidad del cron | FAIL | 1 ejecución `schedule` en 33 h (SEO-T-007) |
| ¿Los previews de PR son indexables? | NOT TESTED | No hay PR abierto. Por diseño: los previews se publican en `*-<PR>.<región>.azurestaticapps.net` con el mismo `robots.txt` (`Allow: /`) y con canonical absoluto a producción en cada HTML, lo que ayuda a consolidar si Google los encuentra. No se pudo comprobar si SWA añade `X-Robots-Tag` a los previews. Prueba pendiente en `06-bloqueos-y-notas-sesion-2.md` |
