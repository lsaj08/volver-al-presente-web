# Progreso — Sesión 1 (auditoría técnica)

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

## Resumen

- **Indexabilidad.** Las 17 URLs oficiales responden 200, son indexables y se autocanonicalizan, y están en el sitemap. El HTML prerenderizado coincide con el DOM hidratado, y Googlebot recibe el mismo HTML que un navegador.
- **Hallazgos.** Hay 19: 0 P0, 0 P1, 0 P2, 9 P3 y 10 P4. SEO-T-019 surgió en la revisión adversarial.
- **Correcciones con mejor relación impacto/esfuerzo:** SEO-T-001, SEO-T-002, SEO-T-008, SEO-T-005 y SEO-T-003. SEO-T-009 va en el mismo cambio que SEO-T-001 y SEO-T-002.

## Siguiente paso

La Sesión 2 (contenido, SEO local y Search Console) parte de `06-bloqueos-y-notas-sesion-2.md`. Las correcciones técnicas de `03` necesitan aprobación antes de tocar el código de la app. Las que cambian colores o diseño (SEO-T-015, SEO-T-017) necesitan además aprobación de diseño (AGENTS.md).
