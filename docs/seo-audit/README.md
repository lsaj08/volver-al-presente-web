# Auditoría SEO de psicomarcelazamora.com

Este README es el índice de las dos sesiones del plan de 7 partes hechas hasta ahora, ambas del 2026-12-03:

- **Sesión 1, auditoría técnica:** bloques B0 a B11 sobre la revisión `baa99c6`, en producción desde las 02:00Z.
- **Sesión 2, estrategia:** bloques E1 a E11 de `02-estrategia.md`. Cubre keywords, competencia, confianza, SEO local, datos estructurados, contenido, búsqueda con IA, autoridad, medición y el roadmap que une las dos sesiones.

## Resultado

**Sesión 1.** No hay nada que impida indexar: 0 P0, 0 P1, 0 P2, 9 P3 y 10 P4.

- Las 17 URLs oficiales responden 200, son indexables y se autocanonicalizan.
- Están en el sitemap y llegan completas en el HTML, con o sin JavaScript.
- Googlebot recibe el mismo HTML que un navegador.

**Sesión 2.** La base técnica no es lo que frena al sitio. Lo frenan tres cosas:

1. **Una entidad débil y sin presencia externa.**
   - El sitio no aparece en la herramienta de búsqueda usada (que no es Google) ni buscando su propio dominio.
   - No tiene perfiles en los directorios que dominan las búsquedas para contratar.
2. **Contenido corto para decidir y sin contenido informativo.**
3. **Señales de confianza incompletas en un tema de salud:**
   - no hay ayuda en crisis;
   - no hay firma ni fuentes;
   - la identificación profesional está incompleta.

Cifras de la Sesión 2:

- **Datos:** sin datos de Search Console. La demanda se describe con fuentes cualitativas, sin volúmenes.
- **Hallazgos:** 20 estratégicos (0 P0, 2 P1, 7 P2, 7 P3 y 4 P4). No se detectaron problemas técnicos nuevos.
- **Scorecard interno:** **68/100**, con el 90 % de cobertura.
- **Roadmap:** 34 tareas en 7 olas, con 22 decisiones pendientes de la profesional.

## Cómo leer la auditoría

Orden sugerido:

1. este README;
2. `20` (scorecard);
3. `21` (roadmap y quick wins);
4. `22` (decisiones pendientes);
5. `19` y `03` (hallazgos estratégicos y técnicos);
6. el detalle de cada tema.

### Sesión 1

| Archivo | Contenido |
|---|---|
| `00-contexto-y-alcance.md` | Alcance, línea base (B0), versiones, herramientas, método y contradicciones con lo declarado |
| `01-arquitectura-y-rutas.md` | Cómo una ruta llega del código al HTML (diagramas Mermaid), respuestas de B1 e inventario de rutas (B2) |
| `02-auditoria-tecnica.md` | Una sección por bloque, de B3 a B10, con el estado de cada verificación (PASS, FAIL, PARTIAL, NOT TESTED o BLOCKED) y su evidencia |
| `03-hallazgos-tecnicos.md` | Registro de los 19 hallazgos técnicos: evidencia, causa, recomendación con código, riesgo, esfuerzo y criterios de aceptación. Se genera con `scripts/findings.mjs` |
| `04-fortalezas.md` | Lo que está bien y no se debe tocar al corregir |
| `05-revision-adversarial.md` | Intento de refutar cada hallazgo, escenarios obligatorios y lo descartado (B11) |
| `06-bloqueos-y-notas-sesion-2.md` | Lo que no se pudo probar y por qué, y las observaciones para la Sesión 2 |

### Sesión 2

| Archivo | Contenido |
|---|---|
| `10-keywords-e-intencion.md` | Búsquedas que el sitio puede ganar: clusters, página dueña de cada uno, las 10 prioritarias, canibalización y búsquedas descartadas |
| `11-competencia.md` | Cinco competidores, uno por tipo; qué hacen mejor, brechas y ventajas legítimas |
| `12-eeat-ymyl.md` | Identificación (art. 43 del Código de Ética), autoría, 16 afirmaciones clínicas revisadas, privacidad (Ley 8968), ayuda en crisis y reseñas |
| `13-seo-local.md` | Estrategia en línea y presencial, elegibilidad de los coworkings para Business Profile, NAP y reseñas éticas |
| `14-datos-estructurados-y-entidades.md` | Qué marcado conviene y cuál no, con 7 plantillas JSON-LD validadas contra schema.org |
| `15-arquitectura-de-contenido.md` | Mapa del sitio, acción por URL, titles y H1 propuestos, 7 páginas especificadas y calendario de enero a junio de 2027 |
| `16-busqueda-ia.md` | Lo que Google pide para sus funciones de IA, separado de GEO, AEO y `llms.txt` |
| `17-autoridad-externa.md` | Fuentes legítimas de menciones y enlaces. Sin datos de backlinks |
| `18-medicion.md` | Qué medir sin datos personales ni de salud, informe mensual, KPIs y las exportaciones de Search Console que faltan |
| `19-hallazgos-estrategicos.md` | Registro de los 20 hallazgos estratégicos (SEO-S-001 a SEO-S-020). Se genera con `scripts/findings-estrategicos.mjs` |
| `20-scorecard.md` | Puntaje interno de 0 a 100 con su rúbrica. No es una métrica de Google |
| `21-roadmap-implementacion.md` | 34 tareas en 7 olas, con los quick wins primero, criterios de aceptación y una columna **Aprobado** vacía |
| `22-pendientes-de-aprobacion.md` | Las 22 decisiones que solo puede tomar la profesional, a veces con asesoría legal, con la Fiscalía del CPPCR o con diseño |

### Comunes

| Archivo | Contenido |
|---|---|
| `PROGRESO.md` | Estado de los bloques de las dos sesiones |
| `data/` | Ver la tabla siguiente |
| `inputs/` | Insumos de la Sesión 0 (`negocio.md` y `gsc/gsc-notas.md`). Siguen como borradores |

| Archivo de `data/` | Sesión | Contenido |
|---|---|---|
| `route-inventory.csv` | 1 | Las 24 URLs del inventario |
| `findings-tecnicos.json` | 1 | Los mismos 19 hallazgos que `03` |
| `performance-baseline.json` | 1 | Medianas de Lighthouse y estado de los datos de campo |
| `keyword-map.csv` | 2 | 28 búsquedas |
| `competitor-matrix.csv` | 2 | Los competidores analizados y el propio sitio como referencia |
| `findings-estrategicos.json` | 2 | Los mismos 20 hallazgos que `19` |
| `scorecard.json` | 2 | Los datos de `20` |
| `roadmap.json` | 2 | Las tareas de `21` y las decisiones de `22` |

## Estado de cada bloque

### Sesión 1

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

### Sesión 2

| Bloque | Estado | Dónde |
|---|---|---|
| E1 Search Console | HECHO: **sin datos de GSC** | `18` e `inputs/gsc/` |
| E2 Keywords | HECHO | `10` y `data/keyword-map.csv` |
| E3 Competencia | HECHO | `11` y `data/competitor-matrix.csv` |
| E4 E-E-A-T y YMYL | HECHO | `12` |
| E5 SEO local | HECHO, sin acceso a Business Profile | `13` |
| E6 Datos estructurados | HECHO | `14` |
| E7 Arquitectura de contenido | HECHO | `15` |
| E8 Búsqueda con IA | HECHO | `16` |
| E9 Autoridad externa | HECHO, sin datos de enlaces | `17` |
| E10 Medición | HECHO | `18` |
| E11 Consolidación | HECHO | `19` a `22` |

## Qué hacer primero

Son los quick wins de `21`, todos de esfuerzo S:

1. **IMP-016, bloque de ayuda en crisis** (SEO-S-002, P1). Necesita D-13.
2. **IMP-017, identificación completa con el nombre del Colegio** (SEO-S-003, P1). Necesita D-01 y D-02.
3. **IMP-001, verificar Search Console y enviar el sitemap** (SEO-S-001). Necesita D-22.
4. **IMP-002, IMP-003 e IMP-009, en un solo cambio:** las migas de `/contacto`, el tipo `Psychologist` y `check-seo.mjs` ampliado. Sin decisiones pendientes.
5. **IMP-004, IMP-011 e IMP-005:** Psicositas vacía, LCP de `/psi-cositas` y `lastmod`. Sin decisiones pendientes.
6. **IMP-024 e IMP-025:** los H1 y titles, y `/recursos`. Necesitan D-15 y D-19.

Las tareas que cambian el diseño (IMP-013, IMP-014, IMP-016 e IMP-024) necesitan además aprobación de diseño (AGENTS.md).

## Reproducir la auditoría

### Requisitos

- Node 22 o superior (se usó 26.14.0) y Google Chrome instalado.
- `gh` autenticado, para el historial de ejecuciones.
- Una carpeta **fuera del repo** (`SEO_TOOLS_DIR`) con las herramientas. Así no se tocan `package.json` ni el lockfile:

```bash
export SEO_TOOLS_DIR="$HOME/seo-tools"   # cualquier carpeta fuera del repo
npm install --prefix "$SEO_TOOLS_DIR" playwright-core@1.65.2 lighthouse@13.7.0 axe-core@4.14.1
mkdir -p "$SEO_TOOLS_DIR/vocab"
curl -so "$SEO_TOOLS_DIR/vocab/schemaorg-current-https.jsonld" https://schema.org/version/latest/schemaorg-current-https.jsonld
```

### Sesión 1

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

### Sesión 2

**Las búsquedas web no se pueden repetir con un script.**

- Se hicieron con la herramienta de búsqueda de Claude Code, que no es Google, el 2026-12-03 entre las 11:11Z y las 11:19Z.
- Sus limitaciones y resultados están en `evidence/sesion-2/serp-observaciones.md` y `serp-resultados.json`.

El resto se reproduce desde la raíz del repositorio. Los generadores van en este orden, porque el scorecard y el roadmap leen los dos registros de hallazgos:

```bash
S=docs/seo-audit/evidence/sesion-2
bash docs/seo-audit/scripts/referencias-s2.sh 2>/dev/null | tee $S/referencias-s2.log     # fuentes citadas, 1 solicitud por segundo
node docs/seo-audit/scripts/competitor-check.mjs | tee -a $S/competitor-check.log         # metadatos de la competencia, sin copiar textos
node docs/seo-audit/scripts/estrategia-datos.mjs        # data/keyword-map.csv y data/competitor-matrix.csv
node docs/seo-audit/scripts/findings-estrategicos.mjs   # 19 y data/findings-estrategicos.json
node docs/seo-audit/scripts/scorecard.mjs               # 20 y data/scorecard.json
node docs/seo-audit/scripts/roadmap.mjs                 # 21, 22 y data/roadmap.json
```

Cada generador se autocomprueba y no escribe nada si falla:

- **`findings-estrategicos.mjs`:** IDs correlativos, valores permitidos y campos completos.
- **`scorecard.mjs`:** cada hallazgo, técnico o estratégico, tiene una categoría.
- **`roadmap.mjs`:**
  - cada hallazgo tiene al menos una tarea;
  - las dependencias no apuntan a una ola posterior;
  - cada IMP y cada D citados en los documentos 10 a 20 existen.

## Evidencia

| Carpeta | Contenido | Tamaño |
|---|---|---|
| `evidence/http/` | Cabeceras completas, redirecciones incluidas, y algunos cuerpos de respuesta: redirecciones, 404, Googlebot frente a navegador, robots, sitemap y recursos | 335 KB |
| `evidence/html/` | HTML de producción de las 17 rutas y 5 variantes | 388 KB |
| `evidence/playwright/` | `render-results.json`, `render-diff.md`, `onpage-report.json`, `mobile-report.json` y capturas móviles en JPEG | 2,3 MB |
| `evidence/lighthouse/` | 30 informes JSON (5 rutas × 2 factores × 3 corridas) y `psi-field-data.json` | 14 MB |
| `evidence/axe/` | Resultados de axe por ruta móvil | 24 KB |
| `evidence/logs/` | Build, lint, hashes, ejecuciones de GitHub, salidas de los scripts y referencias | 92 KB |
| `evidence/sesion-2/` | Lo que se ve en la tabla siguiente | 136 KB |

| Archivo de `evidence/sesion-2/` | Contenido |
|---|---|
| `serp-observaciones.md` y `serp-resultados.json` | Observaciones de las búsquedas. Solo dominio, ruta y tipo de cada resultado, sin títulos ni textos de terceros |
| `competitor-check.json` y `.log` | Metadatos de las páginas de la competencia |
| `huli-perfil.txt` | Respuesta del perfil de Huli |
| `lineas-crisis.txt` | Las líneas de crisis verificadas |
| `codigo-etica-cppcr.txt` | Paráfrasis de los artículos aplicables del Código de Ética del CPPCR |
| `search-central-updates-extracto.txt` | Extracto del registro de cambios de Search Central |
| `referencias-s2.log` | Verificación de las fuentes citadas |

**Los logs y el `.gitignore`.** El `.gitignore` raíz ignora dos cosas:

- la carpeta `evidence/logs/`, por la regla `logs` de la línea 2;
- cualquier `*.log`, por la línea 3. Eso incluye los dos de `evidence/sesion-2/`.

Por eso esos archivos se agregaron con `git add -f`. Un log nuevo también hay que agregarlo con `-f`; los cambios a los ya versionados se registran normalmente.

**Redacción.**

- **Drive y Maps.** Los IDs de archivos y carpetas de Drive aparecían en URLs capturadas; en la evidencia figuran como `<ID-DRIVE>`. La clave del iframe de Google Maps figura como `<CLAVE-API>`.
- **Directorios.** En `serp-resultados.json`, las rutas de perfiles individuales figuran como `<perfil individual>`, salvo las de los competidores analizados.
- **Secretos.** Ningún archivo contiene tokens ni secretos. Se hizo un escaneo de fugas antes de cada commit.

## Reglas de las sesiones

**Las dos sesiones:**

- No se modificó código de la app, `package.json`, el lockfile, los workflows, `public/` ni `staticwebapp.config.json`.
- Todo lo nuevo está en `docs/seo-audit/`.
- `scripts/sync-psi-cositas.mjs` no se ejecutó contra Drive.
- Lo que no se pudo ejecutar figura como NOT TESTED o BLOCKED, con su motivo.
- Por decisión del usuario, los commits van directo a `main`, sin la rama `seo-audit` que pedía el plan.

**Además, en la Sesión 2:**

- **Datos.** No se inventaron volúmenes, posiciones, backlinks, credenciales, especialidades ni testimonios. La demanda se describe con su fuente.
- **Servicios.** No se atribuyó ningún servicio que no estuviera en `negocio.md` o en el sitio. Lo que falta es una decisión de `22`.
- **YMYL.** No se propuso ninguna promesa terapéutica, diagnóstico ni autoevaluación. Toda afirmación psicológica propuesta lleva una fuente o la marca «requiere fuente».
- **Privacidad y ética.** No hay casos de pacientes. Los testimonios quedan sujetos a la Fiscalía del CPPCR.
- **Sin black hat:** ni doorway pages, ni páginas por cantón, ni contenido masivo, ni reseñas inducidas, ni compra de enlaces.
- **Google.** No se scrapeó Google y la herramienta de búsqueda no evadió ningún CAPTCHA.
- **IA.** `llms.txt` y los «schemas para IA» figuran solo como experimentales.
- **Clasificación.** Cada documento cierra clasificando sus recomendaciones: requisito oficial, recomendación oficial, buena práctica sustentada, hipótesis por validar u opcional.
