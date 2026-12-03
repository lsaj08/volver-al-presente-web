# Auditoría SEO técnica — Sesión 1

Auditoría técnica de https://psicomarcelazamora.com, del 2026-12-03, sobre la revisión `baa99c6` (en producción desde las 02:00Z). Cubre los bloques B0 a B11 de `01-auditoria-tecnica.md` del plan de 7 partes.

**Resultado.** Las 17 URLs oficiales responden 200, son indexables y se autocanonicalizan, están en el sitemap y llegan completas en el HTML, con o sin JavaScript. Googlebot recibe el mismo HTML que un navegador. No hay nada que impida indexar: 0 P0, 0 P1, 0 P2, 9 P3 y 10 P4.

## Cómo leer la auditoría

| Archivo | Contenido |
|---|---|
| `00-contexto-y-alcance.md` | Alcance, línea base (B0), versiones, herramientas, método y contradicciones con lo declarado |
| `01-arquitectura-y-rutas.md` | Cómo una ruta llega del código al HTML (diagramas Mermaid), respuestas de B1 e inventario de rutas (B2) |
| `02-auditoria-tecnica.md` | Una sección por bloque, de B3 a B10, con el estado de cada verificación (PASS, FAIL, PARTIAL, NOT TESTED o BLOCKED) y su evidencia |
| `03-hallazgos-tecnicos.md` | Registro de los 19 hallazgos: evidencia, causa, recomendación con código, riesgo, esfuerzo y criterios de aceptación. Se genera con `scripts/findings.mjs` |
| `04-fortalezas.md` | Lo que está bien y no se debe tocar al corregir |
| `05-revision-adversarial.md` | Intento de refutar cada hallazgo, escenarios obligatorios y lo descartado (B11) |
| `06-bloqueos-y-notas-sesion-2.md` | Lo que no se pudo probar y por qué, y las observaciones para la Sesión 2 |
| `PROGRESO.md` | Estado de los bloques y de los entregables |
| `data/` | `route-inventory.csv` (24 URLs), `findings-tecnicos.json` (los mismos 19 hallazgos que `03`) y `performance-baseline.json` (medianas de Lighthouse y estado de los datos de campo) |
| `inputs/` | Insumos de la Sesión 0 (`negocio.md` y `gsc/gsc-notas.md`). Siguen como borradores |

Orden sugerido: este README, `03` (qué corregir), `04` (qué no tocar), `02` (detalle por bloque) y `05` (cuánto confiar en cada hallazgo).

## Estado de cada bloque

| Bloque | Estado | Dónde |
|---|---|---|
| B0 Línea base | HECHO | `00` |
| B1 Arquitectura y renderizado | HECHO | `01` |
| B2 Inventario de rutas | HECHO | `01` y `data/route-inventory.csv` |
| B3 HTML prerenderizado frente a DOM hidratado (vistas A a F) | HECHO | `02` |
| B4 Rastreo, indexabilidad y Azure | HECHO. Previews de PR: NOT TESTED (no había ningún PR abierto) | `02` |
| B5 On-page técnico | HECHO | `02` |
| B6 Datos estructurados existentes | HECHO. Rich Results Test: NOT TESTED | `02` |
| B7 Rendimiento | HECHO en laboratorio. Datos de campo: BLOCKED en la API (429) y sin datos en CrUX | `02` y `data/performance-baseline.json` |
| B8 Psicositas | HECHO, por código. URLs entre dos sincronizaciones: NOT TESTED | `02` |
| B9 Móvil y accesibilidad | HECHO | `02` |
| B10 CI/CD y `check-seo` | HECHO | `02` |
| B11 Revisión adversarial | HECHO | `05` |

## Correcciones con mejor relación impacto/esfuerzo

Todas son de esfuerzo S (menos de una hora) y no cambian el diseño.

1. **SEO-T-001:** pasar los esquemas de `/contacto` dentro del tercer argumento de `usePageMeta`, para que publique sus migas de pan.
2. **SEO-T-002:** quitar `Psychologist` del tipo de las sedes (`src/data/seo.js:38`).
3. **SEO-T-008:** no publicar un catálogo de Psicositas vacío: una guarda en el sync y un paso en el workflow.
4. **SEO-T-005:** cargar sin `lazy` las primeras miniaturas de Psicositas, que incluyen la imagen LCP en móvil.
5. **SEO-T-003:** quitar el `lastmod` con la fecha del build, o reemplazarlo por fechas reales.

SEO-T-009 (ampliar `check-seo.mjs`) va en el mismo cambio que SEO-T-001 y SEO-T-002: sus aserciones fallan mientras esos dos sigan abiertos.

## Reproducir la auditoría

Requisitos:

- Node 22 o superior (se usó 26.14.0) y Google Chrome instalado.
- `gh` autenticado, para el historial de ejecuciones.
- Una carpeta **fuera del repo** (`SEO_TOOLS_DIR`) con las herramientas. Así no se tocan `package.json` ni el lockfile:

```bash
export SEO_TOOLS_DIR="$HOME/seo-tools"   # cualquier carpeta fuera del repo
npm install --prefix "$SEO_TOOLS_DIR" playwright-core@1.65.2 lighthouse@13.7.0 axe-core@4.14.1
mkdir -p "$SEO_TOOLS_DIR/vocab"
curl -so "$SEO_TOOLS_DIR/vocab/schemaorg-current-https.jsonld" https://schema.org/version/latest/schemaorg-current-https.jsonld
```

Comandos, desde la raíz del repositorio y en este orden. Los scripts esperan 1 s entre solicitudes a producción. La salida de consola se guardó en `evidence/logs/<nombre>.log`:

```bash
L=docs/seo-audit/evidence/logs
npm ci > $L/npm-ci.log && npm run lint > $L/lint.log
npm run build > $L/build-1.log    # repetir en build-2.log y comparar los sha256 de dist/ (dist-hashes-*.txt)
node docs/seo-audit/scripts/compare-render.mjs > $L/compare-render.log     # B3: vistas A a F
bash docs/seo-audit/scripts/http-checks.sh > $L/http-checks.log            # B4: evidence/http/
node docs/seo-audit/scripts/route-inventory.mjs                             # B2: data/route-inventory.csv
node docs/seo-audit/scripts/onpage-check.mjs --externos > $L/onpage-check.log
node docs/seo-audit/scripts/schema-check.mjs --urls > $L/schema-check.log
node docs/seo-audit/scripts/lighthouse.mjs > $L/lighthouse.log              # B7: 3 corridas por ruta y factor
node docs/seo-audit/scripts/psi-field-data.mjs > $L/psi-field-data.log      # B7: CrUX (PSI_API_KEY opcional)
node docs/seo-audit/scripts/psicositas-check.mjs > $L/psicositas-check.log  # B8: compara con la corrida anterior
node docs/seo-audit/scripts/mobile-a11y.mjs > $L/mobile-a11y.log            # B9: 390×844 y axe
bash docs/seo-audit/scripts/check-seo-mutaciones.sh > $L/check-seo-mutaciones.log   # B10/B11
node docs/seo-audit/scripts/check-seo-propuesta.mjs > $L/check-seo-propuesta.log
bash docs/seo-audit/scripts/referencias.sh > $L/referencias.log
node docs/seo-audit/scripts/findings.mjs                                    # regenera 03 y data/findings-tecnicos.json
```

Los demás registros traen su comando en la primera línea: `gh-runs*.txt`, `oryx-node.txt`, `comandos-hallazgos.log`, `psicositas-nombres.txt`, `npm-audit.txt` y `tracking-check.log` (este incluye el código del script). `psi-web.txt` es la consulta manual a la web de PageSpeed Insights.

## Evidencia

| Carpeta | Contenido | Tamaño |
|---|---|---|
| `evidence/http/` | Cabeceras completas, redirecciones incluidas, y algunos cuerpos de respuesta: redirecciones, 404, Googlebot frente a navegador, robots, sitemap y recursos | 335 KB |
| `evidence/html/` | HTML de producción de las 17 rutas y 5 variantes | 388 KB |
| `evidence/playwright/` | `render-results.json`, `render-diff.md`, `onpage-report.json`, `mobile-report.json` y capturas móviles en JPEG | 2,3 MB |
| `evidence/lighthouse/` | 30 informes JSON (5 rutas × 2 factores × 3 corridas) y `psi-field-data.json` | 14 MB |
| `evidence/axe/` | Resultados de axe por ruta móvil | 24 KB |
| `evidence/logs/` | Build, lint, hashes, ejecuciones de GitHub, salidas de los scripts y referencias | 92 KB |

**`evidence/logs/` y el `.gitignore`.** La regla `logs` del `.gitignore` raíz (línea 2) ignora esta carpeta, así que se agregó con `git add -f`. Un log nuevo también hay que agregarlo con `-f`. Los cambios a los ya versionados se registran normalmente.

**Redacción.** Los IDs de archivos y carpetas de Drive aparecían en URLs capturadas; en la evidencia figuran como `<ID-DRIVE>`. La clave del iframe de Google Maps figura como `<CLAVE-API>`. Ningún archivo contiene tokens ni secretos (escaneo de fugas antes del commit).

**Reglas de la sesión:**

- no se modificó código de la app, `package.json`, el lockfile, los workflows, `public/` ni `staticwebapp.config.json`;
- todo lo nuevo está en `docs/seo-audit/`;
- `scripts/sync-psi-cositas.mjs` no se ejecutó contra Drive;
- lo que no se pudo ejecutar figura como NOT TESTED o BLOCKED, con su motivo.
