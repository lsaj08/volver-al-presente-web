# Progreso

## Sesión 5, sexta pieza (contenido: /recursos/ansiedad-cuando-pedir-ayuda, IMP-027)

Fecha: 2026-12-10. La quinta pieza ya está en producción con noindex (deploy 48621803814 en verde). **Con esta pieza se completan las 6 páginas del 05**, todas en borrador con noindex hasta la revisión clínica.

- Borrador: `contenido/ansiedad-cuando-pedir-ayuda.md`. Pasos para publicar: `pr/contenido-ansiedad-cuando-pedir-ayuda.md`.
- Recibe un enlace desde /terapia-ansiedad. La tarjeta de respiración de /recursos no se conectó: promete 2 minutos y la fuente (NHS) dice al menos 5.
- Fuentes: la nota de la OMS sobre trastornos de ansiedad (15-09-2026) y la guía de respiración del NHS (12-06-2026), leídas completas, más las líneas de crisis.
- Quedan 4 marcadores: 2 de experiencia profesional, 1 de copy y 1 de fuente.
- Gates: lint, build con G1 (23 rutas), 45/45, 7/7 mutaciones y `npm audit` sin vulnerabilidades.

## Sesión 5, quinta pieza (contenido: /recursos/imagen-corporal-positiva, IMP-027)

Fecha: 2026-12-10. La cuarta pieza ya está en producción con noindex (deploy 48617912615 en verde).

- Borrador: `contenido/imagen-corporal-positiva.md`. Pasos para publicar: `pr/contenido-imagen-corporal-positiva.md`.
- Cumple la tarjeta «Relación amable con el cuerpo» de /recursos, que deja de decir «Próximamente». Recibe enlaces desde el servicio de imagen corporal y desde el taller BIP.
- Fuentes: tres artículos de PubMed (definición, ensayo aleatorizado y metaanálisis), **leídos solo en resumen**, más las líneas de crisis.
- Quedan 4 marcadores: 1 de fuente, 1 de experiencia profesional y 2 de copy.
- Gates: lint, build con G1 (22 rutas), 45/45, 7/7 mutaciones y `npm audit` sin vulnerabilidades.

## Sesión 5, cuarta pieza (contenido: /recursos/primera-sesion, IMP-027)

Fecha: 2026-12-10. Commit local, sin push. La tercera pieza ya está en producción con noindex (deploy 48613223836 en verde).

- Borrador: `contenido/primera-sesion.md`. Pasos para publicar: `pr/contenido-primera-sesion.md`.
- Es el primer artículo sin servicio asociado: la plantilla ahora acepta `links` por artículo y el botón del servicio es opcional.
- Recibe enlaces de texto desde la home y /sobre-mi, que resumen la primera sesión.
- La condición previa del calendario (bloque de crisis en /terapia-depresion) **sigue pendiente**; el artículo trae su propio bloque de crisis.
- Quedan 5 marcadores: 2 de experiencia profesional, 2 de copy y 1 de fuente. No hay afirmaciones clínicas nuevas: el texto sale del Word, el FAQ y los términos.
- Gates: lint, build con G1 (21 rutas), 45/45, 7/7 mutaciones y `npm audit` sin vulnerabilidades.

## Sesión 5, tercera pieza (contenido: /recursos/relacion-con-la-comida, IMP-027)

Fecha: 2026-12-09. Commit local en `main`, sin push. La segunda pieza ya está en producción con noindex (deploy 48454077013 en verde; G4 24/24).

- Borrador: `contenido/relacion-con-la-comida.md`. Pasos para publicar: `pr/contenido-relacion-con-la-comida.md`.
- Solo cambian los datos: un segundo artículo en `ARTICLES` y su entrada en `noindexFiles`. La plantilla no se tocó.
- La condición previa del calendario (revisar las filas 5 a 7 de `12` en el servicio) **sigue pendiente**. El artículo no repite las afirmaciones sin fuente de esas filas.
- Quedan 5 marcadores: 2 de experiencia profesional, 2 de copy y 1 de fuente.
- Fuentes: NIMH en español (leído completo), NICE NG69 (solo el resumen), la APA y las líneas de crisis.
- Gates: lint, build con G1 (20 rutas), 45/45, 7/7 mutaciones y `npm audit` sin vulnerabilidades.

## Sesión 5, segunda pieza (contenido: /recursos/limites-sin-culpa, IMP-027)

Fecha: 2026-12-09. Commit local en `main`, sin push.

- Borrador: `contenido/limites-sin-culpa.md`. Pasos para publicar: `pr/contenido-limites-sin-culpa.md`.
- Es el primer artículo de /recursos. Usa una plantilla guiada por datos (`RecursoArticulo.jsx` + `ARTICLES`): cada artículo tiene su propio `draft` y su `noindex`, así que publicar uno no afecta a los demás.
- JSON-LD `Article` y `BreadcrumbList`. Está en el sitemap y recibe enlaces desde /recursos (ya no dice «Próximamente»), /autocuidado-limites-autoestima y /talleres.
- Quedan 5 marcadores: 3 de experiencia profesional y 2 de copy. No hay ningún «requiere fuente».
- Fuentes: Mayo Clinic sobre asertividad (actualizada el 11-05-2026) y el diccionario de la APA (culpa). Las dos se leyeron con el navegador, porque la descarga automática da 403. Más las líneas de crisis ya verificadas.
- Gates: lint, build con G1 (19 rutas), 45/45, 7/7 mutaciones y `npm audit` sin vulnerabilidades.
- Verificado en producción después del push de la primera pieza: el cron sin cambios se salta el build y el deploy (run 48344750754).

## Sesión 5 (contenido: /terapia-en-linea, IMP-022)

Fecha: 2026-12-09. Commit local en `main`, **sin push** (la spec dice «sin push», y un push a `main` publica en producción).

- Borrador para revisión: `contenido/terapia-en-linea.md`. Pasos para publicar: `pr/contenido-terapia-en-linea.md`.
- La página está integrada con `noindex` y en el sitemap. Tiene `Service`, `WebPage` (autora y fechas) y `BreadcrumbList`, y recibe enlaces desde /servicios, /contacto y las seis áreas.
- Quedan 9 marcadores (5 de copy, 1 de fuente y 3 de experiencia profesional), además de la revisión clínica, D-16 y D-13.
- Fuentes nuevas: tres metaanálisis (CMAJ 2024, Telemed J E Health 2022, J Telemed Telecare 2024). La línea Aquí Estoy quedó reverificada en la página del CPPCR, que el 2026-12-03 daba 521.
- Gates: lint, build con G1, 45/45 en `test:gates` (uno nuevo: página en revisión sin noindex), 7/7 mutaciones y `npm audit` sin vulnerabilidades.
- Corrección de paso: `npm run lint` fallaba desde bf31a12 por `document` en `smoke-local.mjs`. CI no corre lint.

## Sesión 4 (quality gates en CI/CD)

Fecha: 2026-12-08. Directo a `main` por decisión del usuario (la spec pedía la rama `seo/quality-gates`). Documentación: `23-quality-gates.md`. Descripción del PR: `pr/quality-gates.md`. Evidencia: `evidence/quality-gates/`.

| Gate | Bloquea | Con el build real | Con fixtures rotos |
|---|---|---|---|
| G1 `check-seo.mjs` | Sí | PASS | 28/28 fallan con su motivo |
| G2 `check-catalog.mjs` | Sí | PASS (catálogo generado de 25 ítems; hash estable y distinto si cambia una imagen) | 5/5 |
| G3 `smoke-local.mjs` | Sí | PASS | 4/4 (incluye el error #418 de hidratación) |
| G4 `smoke-deploy.mjs` | En PR; en producción deja el job en rojo | PASS local y 22/22 contra producción | 2/2 (incluye `vite preview`, que da 200 a una ruta inexistente) |
| G5 Lighthouse CI | No (aviso) | Corrió en local (Edge, 5 rutas × 3): solo avisos y salida 0. Las cifras locales no se comparan con la línea base: sin brotli el JS pesa ~402 KB frente a 226 KB y el LCP de `/` da 4,98 s. `evidence/quality-gates/lhci-local.txt` | — |
| G6 workflow | — | actionlint: solo marca `vars`, que no conoce esa versión | — |
| G7 monitoreo semanal | No (aviso) | Mismo script que G4 | — |

Primer run real (48207777683, 6c26606): verde. Sync de 109 imágenes; G2 avisó «sin catálogo anterior» (esperado) y guardó la caché; G1 y G3 pasaron en el runner con Chrome; deploy con `skip_app_build` Succeeded; G4 22/22 en producción; G5 sin avisos de presupuesto. Falta observar la idempotencia en el próximo cron.

### Actualización de dependencias y Actions (2026-12-08)

A pedido del usuario, antes de la Sesión 5. Todo a la última versión estable:

| Componente | Antes | Ahora |
|---|---|---|
| Node en CI | 22 | 26 (LTS actual) |
| `actions/checkout` | v3 y v4 | v7 |
| `actions/setup-node` | v4 | v7 |
| `actions/cache` (restore/save) | v4 | v6 |
| `google-github-actions/auth`, `Azure/static-web-apps-deploy` | v3 (SHA fijado), v1 | sin cambios: ya eran la última |
| React / React DOM | 19.2 | 19.3 |
| React Router DOM | 6.30 | 7.18 (único cambio de código: `StaticRouter` se importa de `react-router-dom`) |
| Vite / `@vitejs/plugin-react` | 7.3 / 5.1 | 8.4 / 6.3 |
| ESLint / `@eslint/js` / `globals` | 9 / 9 / 16 | 10 / 10 / 17 |
| Plugins de ESLint, tipos de React | — | última versión |

Resultado: `npm audit` pasa de 7 vulnerabilidades (1 crítica) a 0. HTML generado idéntico en las 18 páginas (`snapshot-dist.mjs --diff`: sin cambios). Lint, build, `test:gates` 44/44 y mutaciones 7/7 FAIL. Hidratación: 0 errores en las 17 rutas y en `/psi-cositas?…` con un catálogo de prueba. Costo: el JS principal pasa de 79,5 a 90,2 KB con brotli (+6 KB por Vite 8, +5 KB por React Router 7); dentro del presupuesto de G5.

El primer deploy con estas versiones (run 48209789097) lo frenó G3 y producción no cambió: React Router 7 renderiza cada navegación dentro de una transición, así que la URL cambia antes que el contenido, y en el runner (más lento) G3 leía el H1 de la página anterior. No era un fallo del sitio sino una carrera en la prueba; se reprodujo en local con la CPU 20× más lenta. G3 ahora espera hasta 5 s a que el H1 coincida.

## Sesión 3 (implementación técnica, lote 1)

Fecha: 2026-12-08. Publicado en `main` (120e09c) y desplegado: el run 48107320278 terminó en verde (109 imágenes sincronizadas, `check-seo` OK, deploy Succeeded). Descripción del PR: `pr/IMP-002-003-004-005-009-011.md`. Evidencia: `evidence/implementacion/`.

| Tarea | Estado | Criterio de aceptación | Resultado |
|---|---|---|---|
| IMP-002 | Desplegado | `BreadcrumbList` en `dist/contacto` = 1 | 1 |
| IMP-003 | Desplegado | `Psychologist` en `seo.js` = 0; ningún tipo desconocido | 0. Ningún tipo desconocido frente al vocabulario de schema.org (1016 clases), comprobado sobre `dist/`. `schema-check.mjs` lee el render de producción y se repite tras el deploy. |
| IMP-005 | Desplegado | `<lastmod>` = 0; sitemap estable entre builds | 0. El sha256 es igual en dos builds, y el sitemap ya no depende del reloj. Los «días distintos» se infieren de eso; no se probaron con dos fechas reales. |
| IMP-011 | Desplegado | Primera miniatura sin lazy y con `fetchpriority="high"` | Cumple. Se probó con un catálogo de prueba local, porque el build local no tiene catálogo. En producción se verifica tras el deploy. |
| IMP-009 | Desplegado | Mutaciones: base PASS y las demás FAIL | Cumple: 7/7 FAIL, frente a 1/7 antes. El criterio del número de crisis (IMP-016) todavía no aplica. |
| IMP-004 | Desplegado | Con Drive vacío simulado, salida ≠ 0 y catálogo intacto; `check-seo` falla con manifiesto vacío; push sin WIF falla | Los dos primeros se cumplen: salida 1, catálogo SIN CAMBIOS y `check-seo` en FAIL. El tercero solo se puede probar en GitHub Actions; el YAML es válido y el paso va antes del deploy. |

| Control | Resultado |
|---|---|
| `npm ci`, `npm run lint` y `npm run build` (incluye `check-seo`) | OK |
| Regresión (`snapshot-dist.mjs`) | Title, canonical, robots, H1, preloads, imágenes y palabras quedan idénticos en las 18 páginas. Cambios esperados: el `@type` de la sede en todas, las migas en `/contacto` y el sitemap sin `lastmod`. Sin diferencias inesperadas. |
| Hidratación (Playwright y servidor tipo Azure) | 0 errores en las 17 rutas y en `/psi-cositas?…`. Con `vite preview` aparece el error #418, pero es un falso positivo: devuelve la home para `/x` sin barra final. |
| `npm audit` | 7 vulnerabilidades, las mismas de la Sesión 1. No se tocaron dependencias. |
| Sync contra Drive | No se ejecutó. Solo se usó con `fetch` simulado. |

### Verificación en producción (2026-12-08, 4 peticiones a 1 por segundo)

| Tarea | Resultado |
|---|---|
| IMP-002 | `/contacto` publica `BreadcrumbList` |
| IMP-003 | `Psychologist` = 0 en la portada; `MedicalBusiness` = 2 |
| IMP-005 | `sitemap.xml`: 17 URLs y 0 `lastmod` |
| IMP-011 | `/psi-cositas`: las 3 primeras miniaturas sin `loading="lazy"`, la primera con `fetchPriority="high"`; las 12 restantes siguen con lazy |
| IMP-004 | El paso «Exigir la configuración de Psicositas» no corrió (las variables de WIF existen) y el sync no avisó de formatos no admitidos |

Pendiente de la profesional o del dueño de la cuenta: Rich Results Test y Search Console.

## Sesión 2 (estrategia)

Estado: **terminada** el 2026-12-03. Empezó a las 07:59Z y se pausó de 08:01Z a 11:10Z por el límite de uso de la herramienta. Las búsquedas web corrieron entre 11:11Z y 11:19Z. Mismas reglas que la Sesión 1: solo se escribe en `docs/seo-audit/`, sin tocar el código de la app. Por decisión del usuario, el commit va directo a `main` (no a la rama `seo-audit`), con el mensaje `docs(seo): estrategia sesión 2`.

| Bloque | Estado | Archivos | Notas |
|---|---|---|---|
| E1 Search Console | HECHO: **Sin datos de GSC** | `inputs/gsc/` solo tiene `gsc-notas.md` (borrador sin cifras) | Ninguna de las 7 exportaciones existe. La lista exacta va al final de `18-medicion.md`. Sin GSC, la demanda se describe con fuentes cualitativas (E2) |
| E2 Keywords | HECHO | `10`, `data/keyword-map.csv` (28 filas), `scripts/estrategia-datos.mjs`, `evidence/sesion-2/serp-observaciones.md` y `serp-resultados.json` | Sin volúmenes: la demanda se describe con su fuente. Todo lo de la herramienta de búsqueda tiene sus limitaciones documentadas (no es Google) |
| E3 Competencia | HECHO | `11`, `data/competitor-matrix.csv`, `scripts/competitor-check.mjs`, `evidence/sesion-2/competitor-check.json`, `huli-perfil.txt` y `serp-observaciones.md` | 5 competidores, uno por categoría. Solo páginas públicas y metadatos, sin copiar textos |
| E4 E-E-A-T/YMYL | HECHO | `12`, `evidence/sesion-2/lineas-crisis.txt` y `codigo-etica-cppcr.txt` | 16 afirmaciones revisadas con su archivo y línea. Línea de crisis verificada en el directorio de la UCR (mayo de 2026); reverificar con el CPPCR antes de publicarla (su sitio respondía 521) |
| E5 SEO local | HECHO | `13` | Sin acceso a Business Profile: la elegibilidad de las sedes (coworking) depende de tres condiciones que debe confirmar la profesional. Reseñas: solo si la Fiscalía del CPPCR lo valida |
| E6 Datos estructurados | HECHO | `14` | `@graph` con los `@id` actuales y 7 plantillas JSON-LD (las 7 parsean). Tipos y propiedades validados contra el vocabulario de schema.org. Sin FAQPage, reseñas ni Product |
| E7 Arquitectura de contenido | HECHO | `15` | Mapa en Mermaid, acción por URL, titles, H1 y metas propuestos, 7 páginas especificadas (una condicional), Psicositas como catálogo único hasta resolver D-09, y calendario de enero a junio de 2027 |
| E8 Búsqueda con IA | HECHO | `16` | Lo oficial de la guía de Google, separado de GEO y AEO. `llms.txt`: opcional y experimental |
| E9 Autoridad externa | HECHO | `17` | Sin datos de enlaces: la categoría queda excluida del scorecard. Solo fuentes legítimas, sin compra de enlaces |
| E10 Medición | HECHO | `18` | 4 eventos sin datos personales ni de salud (los clics en líneas de crisis no se miden). Tres opciones de herramienta; se recomienda empezar sin código nuevo. Termina con las 7 exportaciones que faltan, más 4 recomendadas |
| E11 Consolidación | HECHO | `19` a `22`; `data/findings-estrategicos.json`, `scorecard.json` y `roadmap.json`; `scripts/findings-estrategicos.mjs`, `scorecard.mjs` y `roadmap.mjs`; `README.md` | Ver «Resumen». No hay problemas técnicos nuevos (ningún `SEO-T-1xx`). El README es ahora el índice de las dos sesiones |

| Entregable | Estado |
|---|---|
| `10` a `22`, con `README.md` como índice | HECHO |
| `data/keyword-map.csv`, `competitor-matrix.csv`, `findings-estrategicos.json`, `scorecard.json` y `roadmap.json` | HECHO |
| 6 scripts nuevos en `scripts/`, y `evidence/sesion-2/` | HECHO. Los tres generadores de E11 se autocomprueban (ver README) |
| Escaneo de fugas | HECHO en los 200 archivos de `docs/seo-audit/`: 0 de los 109 IDs de Drive del bundle de producción y ninguna clave ni token. La única coincidencia de los patrones es el nombre de opción `token_format: access_token`, citado en `02`, sin valor. El único correo es el de contacto de EAP que el propio sitio publica (`content.js`), en la evidencia HTML de la Sesión 1 |
| Commit a `main` | Este commit |

**Correcciones hechas durante E11.** Al cruzar los datos para consolidar, se corrigieron estos documentos de la misma sesión:

- **`11` y `13`.** Psychology Today aparece en 5 de las 6 búsquedas para contratar, no en todas. En «psicóloga en línea Costa Rica» solo salió Psicología y Mente.
- **`evidence/sesion-2/serp-observaciones.md`, lectura 1.** Hubo dos resultados que no eran de directorios: una agenda y un formulario. En las búsquedas locales, los directorios son mayoría pero no todo.
- **`12` y `18`.** La política de privacidad ya nombra a WhatsApp y declara el seguimiento de PsicoCEO. Además, ofrece pedir por WhatsApp que se actualicen o eliminen los datos.
- **`17` y la matriz de competencia.** Son 20 consultas de búsqueda, no 19.
- **`15`.** Los años de formación y los enfoques de Sobre mí pasan a IMP-019, para que el quick win de identificación (IMP-017) dependa solo de D-01 y D-02.
- **`18`.** Faltaba la clasificación de las recomendaciones.

### Resumen

- **Qué frena al sitio.** No es la base técnica, sino tres cosas:
  - una entidad débil y sin presencia externa;
  - servicios cortos para decidir y sin contenido informativo;
  - confianza incompleta en un tema de salud: sin ayuda en crisis, firma ni fuentes, y con la identificación incompleta.
- **Competencia.** Las búsquedas para contratar las dominan Psychology Today y Psicología y Mente. El sitio no aparece ni buscando su dominio, aunque la herramienta usada no es Google.
- **Hallazgos.** Hay 20: 0 P0, 2 P1, 7 P2, 7 P3 y 4 P4. Los P1 son la ayuda en crisis (SEO-S-002) y la identificación profesional (SEO-S-003).
- **Scorecard interno:** 68/100, con el 90 % de cobertura. Se excluyeron SEO local y Autoridad externa por falta de datos.
- **Roadmap:** 34 tareas en 7 olas; la ola 0 está vacía porque no hay P0.
  - Quick wins: IMP-016, IMP-017, IMP-001, IMP-002 con IMP-003 e IMP-009, IMP-004, IMP-011, IMP-005, IMP-024 e IMP-025.
  - Hay 22 decisiones pendientes en `22`.

### Siguiente paso

Antes de implementar, la profesional resuelve las decisiones de `22`, empezando por D-13, D-01, D-02 y D-22, y se llena la columna **Aprobado** de `21`. Las tareas que cambian el diseño necesitan además aprobación de diseño (AGENTS.md). La ola 2 (quality gates) se detalla en la Sesión 4.

## Sesión 1 (auditoría técnica)

Estado: **terminada** el 2026-12-03. Por decisión del usuario, se commitea directo a `main`, sin rama `seo-audit`, con el mensaje `docs(seo): auditoría técnica sesión 1`.

| Bloque | Estado | Archivos | Pendiente |
|---|---|---|---|
| B0 Línea base | HECHO | `00`, `evidence/logs/npm-ci.log`, `lint.log`, `build-1.log`, `build-2.log` y `dist-hashes-*.txt` | — |
| B1 Arquitectura | HECHO | `01` (Mermaid) | — |
| B2 Inventario | HECHO | `01`, `data/route-inventory.csv` y `scripts/route-inventory.mjs` | — |
| B3 Render A–F | HECHO | `02`, `evidence/playwright/render-results.json`, `render-diff.md` y `evidence/html/` | — |
| B4 Rastreo y Azure | HECHO | `02`, `evidence/http/` y `scripts/http-checks.sh` | Previews de PR: NOT TESTED (ver `06`) |
| B5 On-page | HECHO | `02`, `evidence/playwright/onpage-report.json` y `evidence/logs/onpage-check.log` | — |
| B6 JSON-LD | HECHO | `02`, `evidence/logs/schema-check.json` y `.log` | Rich Results Test: NOT TESTED |
| B7 Rendimiento | HECHO en laboratorio | `02`, `evidence/lighthouse/` (30 informes) y `data/performance-baseline.json` | Datos de campo: BLOCKED (API, 429) y sin datos en CrUX |
| B8 Psicositas | HECHO (por código; el sync no se ejecutó) | `02`, `evidence/logs/psicositas-check.json` y `.log` | Comparar URLs tras la próxima sincronización |
| B9 Móvil y A11y | HECHO | `02`, `evidence/axe/`, `evidence/playwright/mobile-report.json` y `mobile-*.jpg` | Nodos «incompletos» de axe: revisión manual |
| B10 CI/CD | HECHO | `02`, `evidence/logs/check-seo-mutaciones.log`, `check-seo-propuesta.log`, `gh-runs*.txt` y `oryx-node.txt` | — |
| B11 Adversarial | HECHO | `05` | — |

| Entregable | Estado |
|---|---|
| `README.md` y `00` a `06` | HECHO |
| `data/route-inventory.csv`, `data/findings-tecnicos.json` y `data/performance-baseline.json` | HECHO |
| `scripts/` (13 scripts) y `evidence/` | HECHO |
| Escaneo de fugas: sin IDs de Drive, claves ni tokens en `docs/seo-audit/` | HECHO: 0 coincidencias de los patrones, y 0 de los 111 IDs de Drive del bundle de producción |
| `npm run lint` y `npm audit` | HECHO: lint sin errores. `npm audit` da 7 vulnerabilidades previas, fuera de alcance (ver `06`) |
| Commit a `main` | Este commit |

### Resumen

- **Indexabilidad.** Las 17 URLs oficiales responden 200, son indexables y se autocanonicalizan, y están en el sitemap. El HTML prerenderizado coincide con el DOM hidratado, y Googlebot recibe el mismo HTML que un navegador.
- **Hallazgos.** Hay 19: 0 P0, 0 P1, 0 P2, 9 P3 y 10 P4. SEO-T-019 surgió en la revisión adversarial.
- **Correcciones con mejor relación impacto/esfuerzo:** SEO-T-001, SEO-T-002, SEO-T-008, SEO-T-005 y SEO-T-003. SEO-T-009 va en el mismo cambio que SEO-T-001 y SEO-T-002.

### Siguiente paso

La Sesión 2 (contenido, SEO local y Search Console) parte de `06-bloqueos-y-notas-sesion-2.md`. Las correcciones técnicas de `03` necesitan aprobación antes de tocar el código de la app. Las que cambian colores o diseño (SEO-T-015, SEO-T-017) necesitan además aprobación de diseño (AGENTS.md).
