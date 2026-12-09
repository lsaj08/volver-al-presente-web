# 23 — Quality gates SEO en CI/CD

Sesión 4 (2026-12-08). Objetivo: que ni un push a `main` ni el sync horario de Psicositas publiquen un sitio con regresiones SEO críticas, sin bloquear por fluctuaciones de red o de rendimiento. Lo determinista bloquea; lo que depende de la red o de mediciones variables solo avisa.

## Gates

| Gate | Qué valida | Cuándo corre | Efecto | Cómo arreglar un fallo |
|---|---|---|---|---|
| **G1** `scripts/check-seo.mjs` | Recorre **todos** los `.html` de `dist/`: HTML de cada ruta indexable, un `<title>` y una description no vacíos y sin duplicados, canonical único, absoluto, en el dominio canónico y autorreferente, `noindex` solo donde toca (y obligatorio en la 404), un H1, `lang="es-CR"`, contenido mínimo, JSON-LD que parsea con `@context`/`@type` y tipos conocidos, migas, sedes, `sameAs`, LCP sin lazy, enlaces internos hacia rutas con HTML, recursos referenciados que existen y pesan ≤ 200 KB, `sitemap.xml` válido y exacto, `robots.txt`, configuración de SWA y posibles secretos o IDs privados de Drive | En cada build (`npm run build`), local y en CI, antes del deploy | **Bloquea** | Cada línea `✗ archivo: motivo` dice qué arreglar. Ruta nueva: ver abajo |
| **G2** `scripts/check-catalog.mjs` | Que `psiCositas.generated.json` sea JSON con `images[]` y `categories[]`, ≥ `minItems` ítems, sin caer más de `maxDropPercent` % frente al último catálogo publicado, y que cada ítem tenga ID estable (ID de Drive + versión), imagen y miniatura existentes, texto alternativo no vacío y categoría válida. Calcula el hash del catálogo | En CI, después del sync (cron, `workflow_dispatch` y push a `main`) | **Bloquea**: sin deploy, producción conserva el catálogo anterior. En el cron, si el commit y el hash ya se publicaron, el job termina sin build ni deploy | Revisar la carpeta de Drive: ¿se borraron o movieron fotos? Si la caída es intencional, subir `maxDropPercent` para esa corrida o lanzar `workflow_dispatch` tras ajustar el umbral |
| **G3** `scripts/smoke-local.mjs` | Sirve `dist/` con las reglas de Azure (`scripts/serve-dist.mjs`): cada ruta indexable responde 200 con un H1 en el HTML sin JS; navegar con React Router por 3 rutas muestra el mismo H1 que el prerender, sin errores de consola ni de hidratación; una ruta inexistente responde 404 y la 404 renderiza | En CI después del build y antes del deploy | **Bloquea** | Un H1 distinto o el error #418 indican que el HTML prerenderizado no coincide con el cliente: revisar el componente de esa ruta |
| **G4** `scripts/smoke-deploy.mjs` | Contra Azure ya desplegado, con reintentos y 1 petición/s: rutas indexables en 200 con canonical correcto, `/esto-no-existe-<sha>` en 404, `robots.txt` y `sitemap.xml` en 200 con su content-type. En previews de PR, señal de no indexación (`X-Robots-Tag` o canonical a producción). En producción, `http→https` y `www→sin www` con 301/308 | Después del deploy | **Bloquea en PR** (check en rojo). En producción el sitio ya está publicado: el job queda en rojo con el resumen en `$GITHUB_STEP_SUMMARY`. No hay rollback automático | Ver «Rollback manual» si el fallo es del contenido; si es de Azure (dominio, redirecciones), revisar la configuración del recurso |
| **G5** Lighthouse CI (`scripts/lighthouserc.json`) | 5 rutas (`/`, `/terapia-ansiedad`, `/sobre-mi`, `/psi-cositas`, `/contacto`), móvil, 3 corridas. Presupuestos de `data/performance-baseline.json`: LCP de laboratorio +20 %, CLS ≤ 0,1, JS transferido +10 % | Después de G4, en PR (contra el preview) y en push a `main` (contra producción). No corre en el cron | **Solo aviso** (`warn` y `continue-on-error`). El resultado queda en el resumen de la ejecución | Ver la ruta y la métrica en el resumen; comparar con la línea base antes de actuar: es laboratorio, varía entre corridas |
| **G6** Workflow | `concurrency` compartida entre cron, `workflow_dispatch` y push (no despliegan a la vez); Node 26 (LTS) con `npm ci` y caché; orden sync → G2 → build+G1 → G3 → deploy → G4 → G5; un fallo del sync deja el job en rojo y no despliega | Siempre | Estructural | — |
| **G7** `.github/workflows/seo-monitor.yml` | Repite G4 contra producción | Lunes 09:17 UTC (03:17 en Costa Rica) y a mano | **Solo aviso** (`--warn`): resumen en la ejecución, sin issues | Igual que G4 |

Pruebas negativas: `node scripts/test-gates.mjs` corre cada gate contra el build real (debe pasar) y contra cada caso de `scripts/__fixtures__/seo/cases.json` (debe fallar con su motivo). Resultado de esta sesión: `evidence/quality-gates/test-gates.log`.

## Cómo ejecutar cada gate en local

```bash
npm run build                                   # G1 corre al final del build
node scripts/check-seo.mjs --dist dist          # G1 sobre cualquier carpeta
node scripts/check-catalog.mjs --previous <json-anterior>   # G2 (necesita el catálogo del sync)
node scripts/smoke-local.mjs                    # G3 (Chrome; en Windows sin Chrome: SMOKE_BROWSER=msedge)
node scripts/smoke-deploy.mjs https://psicomarcelazamora.com --production   # G4 (22 peticiones, 1/s)
node scripts/serve-dist.mjs dist 4173           # sirve dist como Azure para probar a mano
npm run test:gates                              # pruebas positivas y negativas de G1–G4
```

G5 en local (opcional, tarda unos minutos): servir `dist` con `serve-dist.mjs` y correr `npx @lhci/cli@0.16.1 collect --config=scripts/lighthouserc.json --url=http://127.0.0.1:4173/ …` y luego `assert`. Con Edge: `CHROME_PATH=<ruta a msedge.exe>`. Las cifras en local no son comparables con la línea base (otra máquina y sin terceros).

Todos los scripts aceptan `--help`.

`vite preview` **no** sirve para G3 ni G4: devuelve la portada para `/ruta` y 200 para cualquier URL, así que da falsos positivos de hidratación y oculta las 404. Por eso G3 usa `serve-dist.mjs` y los códigos de estado reales de Azure se validan en G4.

## Cómo agregar una ruta nueva sin romper los gates

1. Agregarla a `SITE_PATHS` en `src/data/seo.js` y a `src/App.jsx`. El prerender, el sitemap, G1, G3 y G4 la toman de ahí.
2. Darle `<title>` y description propios (`usePageMeta`), un H1 y al menos `minWords` palabras en `<main>`.
3. Si no lleva migas de pan (portada, legales), añadirla a `NO_BREADCRUMB` en `check-seo.mjs`. Si usa un tipo de schema.org nuevo, validarlo y añadirlo a `KNOWN_TYPES`.
4. Si es una página que no debe indexarse, añadir su archivo a `noindexFiles`; si su canonical apunta a otra URL a propósito, declararlo en `canonicalExceptions`. Un HTML fuera de `SITE_PATHS` (p. ej. verificación de Search Console) va en `extraHtml`.
5. `npm run build && npm run test:gates`.

## Cómo ajustar umbrales

Todo está en `scripts/seo.config.mjs`: dominio canónico, `minWords`, `maxImageKb`, `privateDriveIds`, `catalog.minItems` (20; producción tiene 109), `catalog.maxDropPercent` (30 %), las rutas de navegación de G3 y los reintentos y la pausa de G4. Los presupuestos de G5 están en `scripts/lighthouserc.json`.

Endurecer G5 más adelante: con al menos 4 semanas de resultados estables, cambiar `warn` por `error` en las métricas que no fluctúan (CLS, JS transferido) y quitar `continue-on-error` del paso. LCP de laboratorio conviene dejarlo en `warn`.

## Rollback manual de un deploy en Azure Static Web Apps

La documentación de Azure SWA no describe una función para restaurar un deploy de producción anterior (consultada el 2026-12-08). El rollback es volver a desplegar un commit sano:

1. Identificar el último commit bueno (el del último run verde en Actions).
2. `git revert --no-edit <commit-malo>` y `git push origin main`. El workflow vuelve a construir, pasar los gates y desplegar. Es lo recomendado: deja rastro y no reescribe historia.
3. Si es urgente y el revert no aplica limpio: en Actions, abrir el run verde del commit bueno y **Re-run all jobs**. Ojo: el run reconstruye con ese commit, pero el sync de Psicositas trae el catálogo actual de Drive.
4. Verificar con `node scripts/smoke-deploy.mjs https://psicomarcelazamora.com --production`.

Si el problema es el catálogo de Psicositas (fotos borradas por error en Drive), restaurarlas en Drive y lanzar `workflow_dispatch`: G2 impide que un catálogo vacío o con una caída grande llegue a publicarse.

## Notas y límites

- El repositorio es público y `scripts/sync-psi-cositas.mjs` contiene el ID de la carpeta raíz de Drive. G1 impide que ese ID llegue al sitio. Los IDs de las carpetas de categoría sí se publican a propósito: el filtro de `/psi-cositas` los usa como `?categoria=<id>`. Si esas carpetas están compartidas «con cualquiera que tenga el enlace», el contenido de la carpeta queda accesible; conviene revisarlo.
- La gramática del sitemap se valida con una expresión ajustada a un `urlset` simple, no con un parser XML general (Node no trae uno). Si el sitemap gana etiquetas nuevas, hay que ampliarla.
- La caché de Actions guarda el último catálogo publicado (G2). Si pasan 7 días sin accesos, GitHub la borra y la primera corrida siguiente avisa «sin catálogo anterior» y no compara la caída.
- El usuario publica directo en `main`, así que G4 y G5 en modo «preview de PR» no corren hasta que se abra un PR. Por eso G5 también corre tras cada push a `main`, contra producción.
