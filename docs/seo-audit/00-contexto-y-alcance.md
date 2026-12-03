# 00 — Contexto y alcance (Sesión 1, auditoría técnica)

## Objetivo y alcance

El objetivo es saber, con evidencia reproducible, si Google puede descubrir, rastrear, renderizar, indexar y entender cada página de https://psicomarcelazamora.com, y qué se lo impide.

Esta sesión cubre solo la capa técnica (bloques B0 a B11 de `01-auditoria-tecnica.md`). Keywords, competencia, contenido, E-E-A-T, SEO local y autoridad son de la Sesión 2. Las observaciones sobre esos temas van en `06-bloqueos-y-notas-sesion-2.md`.

## Línea base (B0)

| Dato | Valor |
|---|---|
| Inicio | 2026-12-03 02:04Z (2026-12-02 20:04, hora de Costa Rica), con `npm ci` |
| Cierre de la evidencia | 2026-12-03 07:45Z (última verificación de referencias oficiales) |
| Rama de trabajo | `claude/seo-google-improvement-plan-875e98` (worktree), creada desde `main` |
| SHA inicial | `baa99c60eb67f71d0c55449e03129d5370f7d4c4` (`docs(seo): borrador de insumos para auditoría`, 2026-12-02T19:58:34-06:00) |
| `git status` inicial | Limpio: todo lo de esta sesión es nuevo y está dentro de `docs/seo-audit/` |
| Producción auditada | Deploy de baa99c6 (run 47015945185, terminado a las 2026-12-03T02:00:44Z). Todas las respuestas llevan `ETag: "90006568"` y `Last-Modified: Thu, 03 Dec 2026 02:00:28 GMT` |
| Acceso | Internet y producción, sí. GitHub por `gh` (autenticado), sí. Search Console, GA4 y Business Profile, no |

Decisión del usuario: commit directo a `main`, sin rama `seo-audit`. Reemplaza la instrucción de `01-auditoria-tecnica.md` de commitear en la rama `seo-audit` sin push. No hubo deploys manuales, ni cambios de DNS, Search Console, GA4 o Business Profile. El push a `main` dispara el deploy automático del workflow; es un deploy solo de documentación (ver `06-bloqueos-y-notas-sesion-2.md`).

### Versiones

| Herramienta | Versión | Uso |
|---|---|---|
| Node (local) | v26.14.0 | `npm ci`, build, scripts. En CI se usa Node 22: `setup-node` para el sync y v22.23.2 en Oryx (`evidence/logs/oryx-node.txt`) |
| npm | 11.21.3 | |
| React / React DOM | 19.2.4 | instalado (`^19.2.0` en `package.json`) |
| React Router DOM | 6.30.6 | instalado (`^6.30.3`) |
| Vite | 7.3.6 | instalado (`^7.3.1`) |
| sharp | 0.35.6 | solo se usó para convertir las capturas de evidencia a JPEG; el sync no se ejecutó |
| playwright-core | 1.65.2 | con el Chrome del sistema (HeadlessChrome/158) |
| Lighthouse | 13.7.0 | CLI desde Node |
| axe-core | 4.14.1 | inyectado con Playwright |
| Vocabulario schema.org | `schemaorg-current-https.jsonld` del 2026-12-03 (3256 términos, sha256 `0a4b8c4c910fc831…`) | B6 |
| curl | 8.23.0 (Schannel, brotli) | B4. Negocia HTTP/1.1 por Schannel; HTTP/2 y HTTP/3 se verificaron con Lighthouse |
| gh | 2.106.0 | historial de ejecuciones del workflow |
| git | 2.56.1 | |

Las herramientas de auditoría se instalaron fuera del repo, en el scratchpad de la sesión (`SEO_TOOLS_DIR`), sin tocar `package.json` ni el lockfile.

### Herramientas disponibles y no disponibles

| Herramienta | Estado | Alternativa usada |
|---|---|---|
| Lighthouse CLI, Playwright, axe-core | Disponibles | — |
| `npx @axe-core/cli` | No se usó | axe-core 4.14.1 inyectado con Playwright (mismas reglas, viewport móvil controlado) |
| `npx linkinator` | No se usó | `scripts/onpage-check.mjs --externos` (17 enlaces externos, 1 solicitud por segundo) |
| API de PageSpeed Insights v5 (CrUX) | BLOQUEADA: HTTP 429 por la cuota diaria anónima, sin clave | Web de PageSpeed Insights en el navegador integrado: «No hay datos» de campo para la URL ni para el origen |
| API de CrUX | No disponible (requiere clave) | Ídem |
| Rich Results Test y Schema Markup Validator | NOT TESTED (interfaz web de Google) | Validación contra el vocabulario oficial de schema.org (`scripts/schema-check.mjs`) |
| Search Console, GA4, Business Profile | Sin acceso | — |

## Método

- Las solicitudes a producción fueron de 1 por segundo como máximo, sin pruebas de carga. Los scripts esperan 1 s entre peticiones.
- Playwright bloquea el script de seguimiento de PsicoCEO (`api.psicoceo.com/js/external-tracking.js`) para no sumar visitas falsas. Se comprobó que bloquearlo no cambia el DOM indexable (`evidence/logs/tracking-check.log`: 469 palabras, mismo title, canonical y robots con y sin el script).
- Lighthouse no lo bloqueó, para medir la página tal como la recibe un usuario. Eso sumó unas 30 visitas sintéticas al seguimiento de PsicoCEO, más 2 de la corrida web de PageSpeed Insights.
- La evidencia redacta los IDs de Drive (`<ID-DRIVE>`) y la clave del iframe de Google Maps (`<CLAVE-API>`), que aparecían en las URLs capturadas. Se hizo un escaneo de fugas antes del commit.
- `scripts/sync-psi-cositas.mjs` no se ejecutó contra Drive: se analizó leyendo el código, el bundle publicado y el HTML de producción.
- Nada se presenta como resultado sin haberlo ejecutado. Lo que no se pudo probar figura como NOT TESTED o BLOCKED, con el motivo; las inferencias se marcan como «probable» o «hipótesis».

## Contradicciones entre el stack declarado, `negocio.md` y el repo

| Declarado | Realidad | Dónde se trata |
|---|---|---|
| Dominio esperado `https://www.psicomarcelazamora.com` | El canónico es `https://psicomarcelazamora.com` (sin www): `https://www` responde 301 al apex en un salto y `http://www`, en dos. `negocio.md` ya lo advierte | B4 en `02-auditoria-tecnica.md`; confirmar la propiedad de Search Console en la Sesión 2 |
| «Cada hora sincroniza Drive y vuelve a desplegar» (plan y `negocio.md`) | En 33 h hubo una sola ejecución `schedule`; los cambios de Drive llegan con los push | SEO-T-007 |
| La lista queda en `src/data/psiCositas.generated.json` | Correcto, pero se genera en CI y está en `.gitignore`: el build local no tiene catálogo, así que la vista A de `/psi-cositas` difiere de producción, como se espera | B3 |
| Node 22 en CI | Correcto para el sync (`setup-node`). El build que se publica lo hace Oryx, que elige Node por su cuenta (hoy v22.23.2); `package.json` no declara `engines` | SEO-T-018 |
| React 19, React Router DOM 6, Vite 7, JS sin TypeScript, sin backend ni tests | Correcto. `api_location` vacío; el único control automático es `scripts/check-seo.mjs` dentro de `npm run build` | B10 |
| `negocio.md`: «no hay GA4 ni Tag Manager» | Coincide: los únicos terceros son Google Fonts, PsicoCEO y LeadConnector, que carga el script de PsicoCEO | B7 |
