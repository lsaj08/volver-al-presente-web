# 06 — Bloqueos y notas para la Sesión 2

## Lo que quedó bloqueado o sin probar

| Qué | Estado | Motivo | Cómo desbloquearlo |
|---|---|---|---|
| Datos de campo de Core Web Vitals (LCP, INP y CLS en p75) | BLOCKED en la API / sin datos en la web | La API de PageSpeed Insights sin clave respondió HTTP 429 por la cuota diaria. La web de PSI dice que no hay datos de campo ni para la URL ni para el origen: el sitio no tiene tráfico suficiente para CrUX. No se sustituyeron por datos de laboratorio | `PSI_API_KEY=… node docs/seo-audit/scripts/psi-field-data.mjs`, o el informe de Core Web Vitals de Search Console. Si CrUX sigue sin datos, la referencia seguirá siendo de laboratorio |
| INP | Sin dato | Solo existe como dato de campo. El TBT de laboratorio no lo sustituye | Igual que la fila anterior |
| Previews de PR (`*.azurestaticapps.net` por PR) | NOT TESTED | No había ningún PR abierto, y el entorno del PR 7 ya responde 404 | Con el próximo PR, revisar el preview: `curl -sI <url>` (`X-Robots-Tag`), `curl -s <url>/robots.txt` y el canonical del HTML. Si fuera indexable, hay que elegir entre aceptarlo (el canonical absoluto ya apunta a producción), quitar el disparador `pull_request` del workflow o desactivar los entornos de preview en el recurso de Azure (verificar antes la opción en la documentación de SWA). Todas son gratuitas |
| URLs de imagen entre dos sincronizaciones | NOT TESTED | No hubo ninguna sincronización durante la sesión (SEO-T-007), y esta sesión no podía ejecutar el sync | Después del próximo deploy con sync: `node docs/seo-audit/scripts/psicositas-check.mjs`, que compara la lista de miniaturas con la corrida guardada |
| Rich Results Test y Schema Markup Validator | NOT TESTED | Son interfaces web de Google. Se validó contra el vocabulario oficial de schema.org | Pasar la home, `/terapia-ansiedad` y `/contacto` después de corregir SEO-T-001 y SEO-T-002 |
| Search Console, GA4 y Business Profile | Sin acceso | No había credenciales en esta sesión | Ver las notas siguientes |
| Contraste en los nodos «incompletos» de axe (de 3 a 9 por ruta) | NOT TESTED | axe no puede calcular el color del fondo sobre imágenes o degradados | Revisión manual |
| Dispositivos reales y red de Google | NOT TESTED | Solo hubo emulación (Playwright a 390×844 y Lighthouse) desde una red doméstica de Costa Rica | La web de PSI corre desde la infraestructura de Google: 3,8 s de LCP móvil en la home |
| Si los archivos de Drive son accesibles por su ID | NOT TESTED, a propósito | Probarlo implicaría intentar acceder a datos que pueden ser privados | Que la dueña de la cuenta revise en Drive los permisos para compartir de la carpeta |

## Efectos del commit de esta sesión

- El push a `main` dispara el workflow completo: sincroniza Drive, compila y despliega. No hay cambios de código, pero el deploy:
  - cambia el `ETag` y el `Last-Modified` de todos los archivos (SEO-T-012);
  - vuelve a publicar el catálogo de Psicositas con lo que haya en Drive en ese momento.

  El `lastmod` del sitemap no cambia si el build ocurre el mismo día UTC (2026-12-03) (SEO-T-003).
- Las mediciones de Lighthouse no bloquearon el script de seguimiento. El 2026-12-03 sumaron unas 30 visitas sintéticas en PsicoCEO entre las 02:16Z y las 02:25Z, más 2 de la web de PSI a las 02:31Z. Conviene excluirlas de las métricas si el panel lo permite.

## Fuera de alcance: vulnerabilidades en dependencias

`npm audit` reporta 7 vulnerabilidades en el lockfile actual: 1 crítica, 5 altas y 1 moderada (`evidence/logs/npm-audit.txt`).

- **Solo afectan al desarrollo o al build:**
  - `cross-spawn`, `brace-expansion` y `zod`, que llegan por ESLint;
  - `source-map-js`, que llega por PostCSS;
  - `vite`, cuyos avisos afectan al servidor de desarrollo.

  Se resuelven con `npm audit fix`, sin versiones mayores.
- **Llega al navegador:** `react-router`/`react-router-dom` 6.30.6, en el bundle publicado. Sus avisos incluyen redirecciones abiertas a través de `<Link>` y `useNavigate`. npm solo ofrece la versión 7, que es un cambio mayor.

Esta sesión no podía tocar `package.json` ni el lockfile, y nada de esto afecta al SEO. Conviene tratarlo aparte, con su propia validación (`npm run lint`, `npm run build` y revisión visual).

## Notas para la Sesión 2

Observaciones fuera del alcance técnico. Se anotan aquí y no se trataron como hallazgos.

- **Propiedad de Search Console.** Confirmar que la propiedad cubre `https://psicomarcelazamora.com` (apex, sin www) y que el sitemap enviado es `https://psicomarcelazamora.com/sitemap.xml`. Revisar también:
  - la cobertura del índice;
  - las URLs excluidas, donde deberían aparecer `/index`, `//sobre-mi` y `/404` si Google las encontró;
  - la inspección de URLs de la home y de una página de servicio.
- **CTA en móvil.** En la home (930 px) y en Sobre mí (845 px), el primer CTA de contacto queda justo debajo de la primera pantalla (844 px). Es una decisión de diseño y conversión, no de SEO, y requiere aprobación (AGENTS.md).
- **SEO local.** Las sedes no publican `openingHours` ni `priceRange`, a propósito (`src/data/seo.js:36`). Si se publican, deben salir de datos reales de `inputs/negocio.md`, también visibles en la página. No se inventan.
- **JSON-LD nuevo.** En esta sesión no se propusieron tipos nuevos (por ejemplo, `ProfilePage` para Sobre mí). Eso corresponde a la Sesión 2.
- **Psicositas.** Decidir si las fotos deben indexarse. De esa decisión dependen:
  - SEO-T-004 (páginas propias);
  - SEO-T-011 (descripciones en Drive, que son trabajo de contenido);
  - SEO-T-016 y SEO-T-019 (nombres de archivo).

  Conviene aplicarlas en un solo cambio para que las URLs de imagen cambien una sola vez. Hoy la página tiene 22 palabras de texto en producción.
- **Seguimiento de PsicoCEO y LeadConnector.** Está en todas las páginas y carga ~109 KB de JS. Falta revisar el aviso de privacidad y el efecto en las métricas, incluidas las visitas sintéticas de esta sesión.
- **Insumos pendientes.** `inputs/negocio.md` e `inputs/gsc/gsc-notas.md` siguen como borradores, con datos «Desconocido».
- **Auditoría anterior.** Los cinco hallazgos técnicos de `docs/AUDITORIA_SEO_GOOGLE_2026-10-13.md` siguen abiertos y están cubiertos aquí:

  | Hallazgo anterior | Equivalente en esta auditoría |
  |---|---|
  | #1 (variante `/index`) | SEO-T-010 |
  | #2 (migas de Contacto) | SEO-T-001 |
  | #3 (tipo de las sedes) | SEO-T-002 |
  | #4 (`lastmod`) | SEO-T-003 |
  | #5 (controles locales) | SEO-T-009 |
