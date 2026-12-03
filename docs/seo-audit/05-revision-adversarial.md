# 05 — Revisión adversarial (B11)

Releí cada hallazgo suponiendo que estaba mal y traté de refutarlo con cuatro preguntas:

1. ¿Lo reproduje en producción o solo en local?
2. ¿Es un artefacto de la herramienta (Playwright, cachés, CDN)?
3. ¿Lo respalda la documentación oficial?
4. ¿Estoy confundiendo una buena práctica con un factor de ranking?

Resultado:

- **Hallazgos:** los 18 originales se mantienen y ninguno cambió de severidad. La revisión agregó uno (SEO-T-019) y amplió otro (SEO-T-008).
- **Datos propios:** corregí dos, el peso del bundle y la lectura del TBT (sección 4).
- **Descartes:** 16 candidatos (sección 3).

Las referencias oficiales se verificaron el 2026-12-03 a las 07:45Z: las 17 respondieron HTTP 200 y contienen el término que respalda cada cita (`evidence/logs/referencias.log`).

## 1. Cada hallazgo frente a las cuatro preguntas

| ID | Dónde se reprodujo | ¿Artefacto? | Respaldo oficial | ¿Ranking o buena práctica? | Veredicto |
|---|---|---|---|---|---|
| SEO-T-001 | Producción: `curl` cuenta 0 `BreadcrumbList` en `/contacto` y 1 en `/talleres`. Código: `Contacto.jsx:85-90` y `usePageMeta.js:45` | No: es el HTML servido | Documentación de migas de pan de Google | Presentación del resultado, no ranking. `/contacto` está a un clic de la home, así que la miga aporta poco | Se mantiene en P3: el mismo error de código afectaría a cualquier página que pase los esquemas como cuarto argumento |
| SEO-T-002 | Producción: 2 apariciones en la home (`comandos-hallazgos.log`). Validado contra el vocabulario oficial | No. El archivo también incluye las extensiones `pending` y `health-lifesci`, y el tipo no está en ninguna. El más cercano, `Psychiatric`, es psiquiatría, no psicología | Vocabulario de schema.org | Ninguno de ranking. Google ignora un tipo desconocido y conserva `MedicalBusiness`; lo que falla es la validación. Por eso se descartó que bloquee resultados enriquecidos | Se mantiene en P3 por su alcance (17 páginas) y su costo mínimo |
| SEO-T-003 | Producción: 17 `<lastmod>2026-12-03` en el sitemap | No | Guía de sitemaps de Google: usa `lastmod` solo si es exacto de forma consistente y verificable | Rastreo, no ranking. Con 17 URLs Google las rastrea igual; el costo es que aprenda a ignorar el `lastmod` del sitio | Se mantiene en P3 |
| SEO-T-004 | Producción: el HTML de `?pagina=2` (vista B) es idéntico al de la página 1, con canonical a `/psi-cositas`. Solo tras JS (vista C) se ve la página 2 | No: B es la respuesta HTTP | Guía de paginación de Google: una URL propia por página y sin canonical a la primera | Indexación: 94 de las 109 fotos solo están en las páginas 2 a 8. Depende de que se quiera indexar Psicositas, una decisión de la Sesión 2 | Se mantiene en P3, condicionado a esa decisión |
| SEO-T-005 | Producción: Lighthouse, 3 corridas por factor, y el HTML con `loading="lazy"` en la primera miniatura | Poco probable: el elemento LCP depende del viewport emulado, pero también fue la primera miniatura en escritorio, en 3 de 3 corridas | web.dev: LCP y carga diferida | Experiencia de página (Core Web Vitals), una señal entre muchas. Sin datos de campo no se sabe si el LCP real supera 2,5 s | Se mantiene en P3: el cambio es de una línea |
| SEO-T-006 | Producción: Lighthouse local (mediana de 3158 ms) y la web de PSI (3,8 s) | Posible: es laboratorio, con 4G lenta simulada desde una red doméstica, y no hay datos de campo | Umbral de 2,5 s en web.dev y en la documentación de Core Web Vitals de Google | Experiencia de página. Mejorarla no compensa la relevancia | Se mantiene en P3, como «Probable» y con confianza media. Si CrUX muestra un LCP bueno, baja a P4 |
| SEO-T-007 | Historial de GitHub (`gh run list --event schedule`): una sola ejecución en 33 h | No: la consulta filtra por evento y devuelve una sola | Documentación de GitHub: los eventos `schedule` pueden retrasarse o descartarse con carga alta, sobre todo al comienzo de cada hora | Indirecto: frescura de Psicositas. No es ranking | Se mantiene en P3. La causa (descartes de GitHub) es probable, no comprobada |
| SEO-T-008 | Código. El sync no se ejecutó, porque está prohibido: no hay ninguna guarda entre el listado (`:79-82`) y el reemplazo (`:84-86`) | No aplica | No hace falta: es robustez del pipeline | Contenido de una URL (`/psi-cositas`) | Se mantiene en P3 y se amplió con un segundo camino: un push sin las variables de WIF despliega sin catálogo (`workflow:31-39`, `:56`). Estado «Confirmado» por lectura de código; el escenario no se reprodujo |
| SEO-T-009 | Local, sobre una copia de `dist/` con el `check-seo.mjs` del repo. La corrida de control falla, y cada mutación cambió exactamente un archivo | No: el control demuestra que el arnés detecta fallos | No aplica | Ninguno directo: es la red de seguridad del deploy | Se mantiene en P3. Las aserciones propuestas detectan las 5 mutaciones que les corresponden (`check-seo-propuesta.log`) |
| SEO-T-010 | Producción: `/index` y `//sobre-mi` responden 200; tras JS (vista C) pasan a NotFound con `noindex` y el error React #418 | En parte: el `noindex` tras JS es lo que vería Google al renderizar, así que esas URLs quedarían fuera del índice, que es lo deseable | Guía de JavaScript de Google sobre `noindex` y renderizado; configuración de SWA | Ninguno de ranking: ninguna página enlaza a esas URLs | Se mantiene en P4: riesgo bajo y arreglo barato |
| SEO-T-011 | Producción: HTML de `/psi-cositas` (15 de 15 alt genéricos) y bundle (103 de 109 ítems sin nombre) | No | Guía de Google Imágenes: alt descriptivo | Búsqueda de imágenes y accesibilidad | Se mantiene en P4 |
| SEO-T-012 | Producción: cabeceras de todos los archivos | No: son las cabeceras HTTP reales | Blog de Google de diciembre de 2024: rastreo condicional con `ETag` y `Last-Modified` | Eficiencia de rastreo. Con 17 URLs no hay problema de presupuesto de rastreo | Se mantiene en P4 |
| SEO-T-013 | Producción: canonical de la 404 y `/404` con 200 | No | Una respuesta 404 no se indexa, así que su canonical no tiene efecto | Ninguno práctico | Se mantiene en P4, como higiene |
| SEO-T-014 | Build (tamaños de archivo) y Lighthouse en producción (logo) | No | Auditoría de Lighthouse; no es documentación de Google Search | Rendimiento de las páginas legales, que Lighthouse no midió | Se mantiene en P4. El efecto del fondo de 922 KB en Términos es una inferencia: esas páginas no estaban en la muestra de B7 |
| SEO-T-015 | Producción: Lighthouse en `/contacto`, 3 corridas móviles y 3 de escritorio | En parte: los iframes ya llevan `loading="lazy"` (`Contacto.jsx:216-220`), pero en el viewport emulado se cargan igual porque quedan cerca | No hay un umbral oficial | Ninguno medible: en `/contacto` el LCP es de 2,0 s y el TBT de 0 ms. El costo son datos móviles | Se mantiene en P4, con confianza media. Una fachada requiere aprobación de diseño |
| SEO-T-016 | Producción: URLs de imagen y de filtros | No | Guía de Google Imágenes: nombres de archivo descriptivos | Imágenes (menor) y privacidad | Se mantiene en P4. No se comprobó, ni se debe comprobar, si los IDs dan acceso a los archivos de Drive |
| SEO-T-017 | Producción: axe en `/contacto` | Puede haber más casos: axe deja entre 3 y 9 nodos por ruta como «incompletos», que no se revisaron a mano | WCAG 2.2, criterio 1.4.3 | Accesibilidad. No es señal de ranking | Se mantiene en P4, fuera de la lista SEO. Requiere aprobación, porque cambia un color |
| SEO-T-018 | Código del workflow y log de Oryx | No | No aplica | Ninguno directo: fiabilidad del pipeline | Se mantiene en P4 |
| SEO-T-019 | Código y documentación de la API de Drive. No se observó en producción porque no hubo ninguna sincronización | No aplica | Documentación de Drive v3, campo `version` | Imágenes (menor) | **Nuevo en esta revisión:** P4, «Probable», confianza media |

## 2. Escenarios obligatorios

| Escenario | Resultado | Evidencia |
|---|---|---|
| Lighthouse aprueba pero Google recibe un HTML distinto | **Refutado.** Con el user agent de Googlebot, la home devuelve el mismo cuerpo, byte a byte, que con un navegador. La configuración de SWA no tiene reglas por user agent, así que no hay un mecanismo para servir otro HTML. La página sin JS (D) coincide con la de producción (B) en las 17 rutas. Límite: Googlebot se simuló por user agent, no desde sus IP, y la inspección de URLs de Search Console no estaba disponible | `evidence/http/home-googlebot.body.txt`, `home-navegador.body.txt` y `evidence/playwright/render-diff.md` |
| Una ruta inexistente responde 200 | **Refutado en general:** `/esto-no-existe-12345`, `/servicios/no-existe`, `/assets/no-existe.js` y `/Sobre-Mi` responden 404, con `noindex` en el HTML. **Excepciones:** `/404` responde 200 con `noindex` (SEO-T-013), y `/index` y `//sobre-mi` responden 200 con HTML indexable que se vuelve `noindex` tras JS (SEO-T-010) | `evidence/http/inexistente*.txt`, `asset-inexistente.txt`, `mayusculas.txt`, `raiz-index.txt`, `doble-barra.txt` y `pagina-404-directa.txt` |
| La hidratación borra o reemplaza contenido indexable | **Refutado en las 17 rutas:** B, C, D, E y F comparten el hash del texto principal y los metadatos. **Confirmado** solo en `/index` y `//sobre-mi` (SEO-T-010) y en el canonical de la 404 (SEO-T-013). En `?pagina=2` la hidratación muestra otra página, pero el canonical ya apunta a la 1 (SEO-T-004) | `evidence/playwright/render-results.json` y `render-diff.md` |
| Las imágenes cambian de URL en cada sincronización | **Refutado para los archivos que nadie toca:** el nombre es `<id>-<version>`, sin marca de tiempo ni posición en la lista. **Pero** la documentación de Drive indica que `version` sube con cualquier cambio del archivo, también de metadatos, así que renombrar, describir o mover una foto le da una URL nueva (SEO-T-019). **NOT TESTED** en producción: no hubo ninguna sincronización durante la sesión, y ejecutar el sync estaba prohibido | `scripts/sync-psi-cositas.mjs:59-60` y `evidence/logs/referencias.log` |
| Los previews o el dominio `azurestaticapps.net` son indexables | **Dominio por defecto: refutado.** Responde 301 al apex en la raíz, en las rutas y en `robots.txt`. **Previews de PR: NOT TESTED**, porque no hay ningún PR abierto y el entorno del PR 7 ya responde 404. Por diseño, un preview sirve el mismo `robots.txt` (`Allow: /`) y un canonical absoluto a producción en cada HTML, lo que ayuda a consolidar si Google llega a encontrarlo. La prueba queda en `06-bloqueos-y-notas-sesion-2.md` | `evidence/http/azure-*.txt` y `preview-pr7.txt` |
| El catálogo puede quedar vacío en producción | **Confirmado por código**, por dos caminos: Drive devuelve 0 imágenes, o un push se despliega sin las variables de WIF. `check-seo` no lo impide: el build local sin catálogo pasa (corrida `base`) (SEO-T-008) | `scripts/sync-psi-cositas.mjs:79-86`, workflow `:31-39` y `:56`, y `evidence/logs/check-seo-mutaciones.log` |
| `check-seo.mjs` da PASS con un HTML roto | **Confirmado.** 6 de 7 mutaciones pasan; el control (canonical eliminado) falla, como debe (SEO-T-009) | `evidence/logs/check-seo-mutaciones.log` y `check-seo-propuesta.log` |

## 3. Descartado

| Candidato | Por qué se descartó | Evidencia |
|---|---|---|
| El sitio sirve HTTP/1.1 | Es un artefacto de curl con Schannel, que no negocia HTTP/2. Lighthouse ve h2 y h3 | `data/performance-baseline.json` (`protocols`) |
| Errores `net::ERR_FAILED` en la consola | Los provoca el bloqueo del script de seguimiento en Playwright. Sin bloquearlo, el DOM indexable es el mismo | `evidence/logs/tracking-check.log` |
| TBT de 194 ms en `/terapia-ansiedad` móvil | Es laboratorio y Lighthouse lo puntúa como bueno (0,9 en las corridas de 194 y 198 ms). TBT no equivale a INP, y las tareas largas se reparten entre el documento, el script de seguimiento de terceros y el bundle | `evidence/lighthouse/terapia-ansiedad-mobile-*.json` |
| JavaScript sin minificar | Es el script de seguimiento de PsicoCEO, de un tercero; no se puede cambiar desde el repo | `data/performance-baseline.json` (`unminified-javascript`) |
| «El sitemap tiene 3 URLs» | Fue un error de lectura mío: limité la salida con `grep -m3`. Tiene 17 | `evidence/http/sitemap.body.txt` |
| El logo provoca CLS | El CLS es ≈ 0 en móvil, y el logo declara `width` y `height` | `data/performance-baseline.json` |
| Hace falta code splitting por el JS sin usar | Es un solo chunk de ~97 KB transferidos, con TBT ≈ 0 en 4 de 5 rutas. Dividirlo agregaría peticiones sin una ganancia medible | B7 en `02-auditoria-tecnica.md` |
| bf-cache: `CacheLimitPrunedOnCriticalMemoryPressure` | Aparece en 1 de 30 informes y depende de la memoria del equipo de prueba; no es accionable | `evidence/lighthouse/` |
| Lógica del CTA de Psicositas | Es una decisión de producto, no un problema técnico de SEO | — |
| Falta `prefers-reduced-motion` | No hay animaciones con `@keyframes`, solo transiciones cortas. Además, el criterio 2.3.3 es nivel AAA, no AA | `evidence/playwright/mobile-report.json` (`reducedMotionRulesInSource`) |
| Los iframes de Google Maps no son lazy | Sí lo son: `loading="lazy"` en `Contacto.jsx:220` | `src/pages/Contacto.jsx:216-220` |
| `Psychologist` bloquea los resultados enriquecidos | Exagerado: Google ignora el tipo desconocido y el nodo sigue siendo `MedicalBusiness`. Queda como error de validación (SEO-T-002) | `evidence/logs/schema-check.log` |
| El contraste como problema de SEO | Es un requisito de accesibilidad, no una señal de ranking. Se mantiene solo como accesibilidad (SEO-T-017) | — |
| `ListItem` con la URL como texto | Falso positivo de mi propio `schema-check.mjs`; quité la regla | `scripts/schema-check.mjs` |
| Regla «primera imagen del main con lazy» | Daba falsos positivos en `/recursos`, `/contacto` y `/terminos-y-condiciones-eap`, donde esa imagen no es la LCP. Se reemplazó por la imagen LCP medida por ruta | `scripts/check-seo-propuesta.mjs` |
| Mutación «tipo desconocido» basada en `Psychologist` | Dejaría de probar algo cuando se corrija SEO-T-002. Ahora agrega el tipo inventado al nodo WebSite | `scripts/check-seo-mutaciones.sh` |

## 4. Correcciones a mis propios datos

- **Peso del bundle.** El primer borrador decía 68,6 KB transferidos. Ese valor era el `totalBytes` estimado por la auditoría `unused-javascript`, no la transferencia. `network-requests` da entre 96 742 y 96 862 B en las 30 corridas, unos 97 KB.
- **TBT de `/terapia-ansiedad`.** No era «una de tres corridas»: 2 de las 3 rondan los 195 ms. El descarte se mantiene por los motivos de la sección 3.
- **Estabilidad de las URLs de imagen.** Pasó de «PASS por código» a PARTIAL después de leer la documentación de Drive (SEO-T-019).
- **Catálogo vacío.** Faltaba el camino del push sin variables de WIF (SEO-T-008, ampliado).
- **Enlaces externos.** No hay enlaces a redes sociales: los 17 son de WhatsApp, PsicoCEO, Google Maps y Waze.
- **Línea de las Google Fonts.** Están en `index.html:14-19`, no en `:14-17`.

## 5. Límites de esta revisión

- Lighthouse corrió desde una red doméstica de Costa Rica, no desde la infraestructura de Google.
- Sin Search Console no se vio el HTML que renderiza Google (inspección de URLs), ni la cobertura del índice.
- Sin datos de campo de CrUX, las conclusiones de rendimiento son de laboratorio.
- Las vistas de Playwright bloquean el script de seguimiento. Se comprobó que eso no cambia el DOM indexable.
