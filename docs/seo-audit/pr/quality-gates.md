# ci(seo): quality gates G1–G7

Sesión 4 del plan SEO. Agrega validaciones; no cambia el comportamiento del sitio (el HTML generado es el mismo). Detalle de cada gate, cómo correrlo y cómo ajustarlo: `docs/seo-audit/23-quality-gates.md`.

## Qué cambia

| Gate | Archivos | Efecto |
|---|---|---|
| G1 | `scripts/check-seo.mjs` (reescrito: junta todos los errores en vez de cortar en el primero), `scripts/seo.config.mjs` | Bloquea el build |
| G2 | `scripts/check-catalog.mjs` | Bloquea el deploy si el catálogo de Psicositas es inválido, chico o cae > 30 %; el cron no reconstruye si nada cambió |
| G3 | `scripts/smoke-local.mjs`, `scripts/serve-dist.mjs` | Bloquea el deploy |
| G4 | `scripts/smoke-deploy.mjs` | Bloquea en PR; en producción deja el job en rojo |
| G5 | `scripts/lighthouserc.json` | Solo aviso |
| G6 | `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml` | Orden y caché |
| G7 | `.github/workflows/seo-monitor.yml` | Solo aviso, semanal |
| Pruebas | `scripts/test-gates.mjs`, `scripts/__fixtures__/seo/` | `npm run test:gates` |

Además: `docs/seo-audit/scripts/check-seo-mutaciones.sh` copia también `seo.config.mjs` (sin eso, las mutaciones fallaban por el import y no por el gate).

## Dependencias

| Paquete | Tipo | Por qué |
|---|---|---|
| `playwright-core@^1.65.2` | devDependency | G3 necesita un navegador real para detectar errores de hidratación y de consola. `playwright-core` no descarga navegadores: usa el Chrome que ya trae el runner `ubuntu-latest` (en Windows, Edge con `SMOKE_BROWSER=msedge`). |
| `@lhci/cli@0.16.1` | ninguna (vía `npx` en el workflow) | G5 es solo un aviso en CI; no hace falta instalarlo en cada `npm ci` ni en local. |

## Diff completo del workflow

```diff
diff --git a/.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml b/.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml
index 0418473..ef32182 100644
--- a/.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml
+++ b/.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml
@@ -27,12 +27,12 @@ jobs:
         with:
           submodules: true
           lfs: false
+      # G6: Node fijo y npm ci con caché; el build ya no lo hace Oryx sino este job, para validar antes de subir.
       - uses: actions/setup-node@v4
-        if: github.event_name != 'pull_request' && vars.PSI_COSITAS_WIF_PROVIDER != '' && vars.PSI_COSITAS_SERVICE_ACCOUNT != ''
         with:
           node-version: '22'
-      - name: Instalar dependencias de sincronización
-        if: github.event_name != 'pull_request' && vars.PSI_COSITAS_WIF_PROVIDER != '' && vars.PSI_COSITAS_SERVICE_ACCOUNT != ''
+          cache: npm
+      - name: Instalar dependencias
         run: npm ci
       - name: Autenticar en Google Cloud
         id: google_auth
@@ -55,9 +55,36 @@ jobs:
       - name: Exigir la configuración de Psicositas
         if: github.event_name != 'pull_request' && (vars.PSI_COSITAS_WIF_PROVIDER == '' || vars.PSI_COSITAS_SERVICE_ACCOUNT == '')
         run: echo "Faltan las variables de WIF de Psicositas; no se publica sin catálogo." && exit 1
+      # G2: el último catálogo publicado queda en la caché de Actions para medir caídas bruscas.
+      - name: Recuperar el último catálogo publicado
+        if: steps.psi_catalog.outcome == 'success'
+        uses: actions/cache/restore@v4
+        with:
+          path: .psi-catalog-publicado
+          key: psi-catalog-${{ github.run_id }}
+          restore-keys: psi-catalog-
+      - name: Validar el catálogo de Psicositas (G2)
+        id: catalog
+        if: steps.psi_catalog.outcome == 'success'
+        run: node scripts/check-catalog.mjs --previous .psi-catalog-publicado/psiCositas.generated.json
+      # G2: en el cron, si este commit con este catálogo ya se publicó, no hay nada que construir.
+      - name: Comprobar si el catálogo ya está publicado (G2)
+        id: deployed
+        if: github.event_name == 'schedule' && steps.catalog.outcome == 'success'
+        uses: actions/cache/restore@v4
+        with:
+          path: .psi-catalog-publicado
+          key: psi-deployed-${{ github.sha }}-${{ steps.catalog.outputs.hash }}
+          lookup-only: true
+      - name: Build y validación SEO del HTML (G1)
+        if: steps.deployed.outputs.cache-hit != 'true'
+        run: npm run build
+      - name: Smoke test local con navegador (G3)
+        if: steps.deployed.outputs.cache-hit != 'true'
+        run: node scripts/smoke-local.mjs
       - name: Build And Deploy
         id: builddeploy
-        if: (github.event_name != 'schedule' && github.event_name != 'workflow_dispatch') || steps.psi_catalog.outcome == 'success'
+        if: steps.deployed.outputs.cache-hit != 'true' && ((github.event_name != 'schedule' && github.event_name != 'workflow_dispatch') || steps.psi_catalog.outcome == 'success')
         uses: Azure/static-web-apps-deploy@v1
         with:
           azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN_WITTY_MOSS_0F5D2D410 }}
@@ -65,10 +92,49 @@ jobs:
           action: "upload"
           ###### Repository/Build Configurations - These values can be configured to match your app requirements. ######
           # For more information regarding Static Web App workflow configurations, please visit: https://aka.ms/swaworkflowconfig
-          app_location: "/" # App source code path
+          # El build ya corrió y pasó los gates: se sube dist tal cual, sin que Oryx lo reconstruya.
+          app_location: "dist" # App source code path
           api_location: "" # Api source code path - optional
-          output_location: "dist" # Built app content directory - optional
+          output_location: "" # Built app content directory - optional
+          skip_app_build: true
           ###### End of Repository/Build Configurations ######
+      - name: Guardar el catálogo publicado (G2)
+        id: published
+        if: steps.builddeploy.outcome == 'success' && steps.catalog.outcome == 'success'
+        run: mkdir -p .psi-catalog-publicado && cp src/data/psiCositas.generated.json .psi-catalog-publicado/
+      - uses: actions/cache/save@v4
+        if: steps.published.outcome == 'success'
+        with:
+          path: .psi-catalog-publicado
+          key: psi-catalog-${{ github.run_id }}
+      - uses: actions/cache/save@v4
+        if: steps.published.outcome == 'success'
+        with:
+          path: .psi-catalog-publicado
+          key: psi-deployed-${{ github.sha }}-${{ steps.catalog.outputs.hash }}
+      # G4: bloquea en PR (el check queda en rojo); en producción ya está publicado, así que solo avisa en rojo.
+      - name: Smoke test post-deploy (G4)
+        if: steps.builddeploy.outcome == 'success'
+        env:
+          PREVIEW_URL: ${{ steps.builddeploy.outputs.static_web_app_url }}
+        run: |
+          if [ "$GITHUB_EVENT_NAME" = "pull_request" ]; then
+            node scripts/smoke-deploy.mjs "$PREVIEW_URL"
+          else
+            node scripts/smoke-deploy.mjs https://psicomarcelazamora.com --production
+          fi
+      # G5: Lighthouse solo advierte; no corre en el cron para no medir cada hora.
+      - name: Lighthouse con presupuestos (G5, solo aviso)
+        if: ${{ !cancelled() && steps.builddeploy.outcome == 'success' && github.event_name != 'schedule' && github.event_name != 'workflow_dispatch' }}
+        continue-on-error: true
+        env:
+          PREVIEW_URL: ${{ steps.builddeploy.outputs.static_web_app_url }}
+        run: |
+          BASE=https://psicomarcelazamora.com
+          if [ "$GITHUB_EVENT_NAME" = "pull_request" ]; then BASE="${PREVIEW_URL%/}"; fi
+          npx --yes @lhci/cli@0.16.1 collect --config=scripts/lighthouserc.json             --url="$BASE/" --url="$BASE/terapia-ansiedad" --url="$BASE/sobre-mi" --url="$BASE/psi-cositas" --url="$BASE/contacto"
+          npx --yes @lhci/cli@0.16.1 assert --config=scripts/lighthouserc.json 2>&1 | tee lhci-assert.txt
+          { echo "### Lighthouse (solo advertencia)"; echo; echo '```'; cat lhci-assert.txt; echo '```'; } >> "$GITHUB_STEP_SUMMARY"
 
   close_pull_request_job:
     if: github.event_name == 'pull_request' && github.event.action == 'closed'
```

### Qué hace cada paso nuevo o cambiado

1. **`setup-node` + `Instalar dependencias`**: antes solo corrían si existían las variables de WIF (para el sync) y Oryx volvía a instalar dentro del deploy. Ahora corren siempre, con Node 22 y caché de npm, porque el build pasa a hacerse en el job.
2. **Autenticar en Google Cloud, Sincronizar Psicositas, Exigir la configuración**: sin cambios. WIF y el sync quedan igual.
3. **Recuperar el último catálogo publicado** (G2): restaura de la caché de Actions la copia del último `psiCositas.generated.json` desplegado. Si no hay, G2 avisa y no compara la caída.
4. **Validar el catálogo de Psicositas** (G2): `check-catalog.mjs`. Si falla, no hay build ni deploy y producción conserva el catálogo anterior. Deja el hash del catálogo en la salida `hash`.
5. **Comprobar si el catálogo ya está publicado** (G2, solo cron): busca en la caché la clave `psi-deployed-<commit>-<hash>`. Si existe, el commit y el catálogo ya están en producción y los pasos siguientes se saltan: el cron deja de reconstruir y redesplegar cada hora sin cambios.
6. **Build y validación SEO del HTML** (G1): `npm run build`, que termina en `check-seo.mjs`. Antes lo hacía Oryx dentro del paso de deploy.
7. **Smoke test local con navegador** (G3).
8. **Build And Deploy**: ahora sube `dist` ya construido y validado (`app_location: "dist"`, `output_location: ""`, `skip_app_build: true`, como indica la documentación de SWA para saltar la compilación). `staticwebapp.config.json` va dentro de `dist` porque está en `public/`.
9. **Guardar el catálogo publicado** + dos `actions/cache/save` (G2): solo si el deploy salió bien; guardan la copia para la próxima comparación y la marca de «ya publicado». Van antes de G4 para que un fallo de G4 no repita el deploy en el siguiente cron.
10. **Smoke test post-deploy** (G4): contra el preview del PR (salida `static_web_app_url` del paso de deploy) o contra producción con `--production`.
11. **Lighthouse con presupuestos** (G5): solo aviso (`continue-on-error`); en PR y push a `main`, no en el cron ni en `workflow_dispatch`.

La `concurrency` no cambia: push, cron y `workflow_dispatch` ya compartían el grupo `azure-deploy-<repo>`, así que nunca despliegan a la vez (B10).

## Validación local

- `npm run lint`, `npm run build`: OK.
- `npm run test:gates`: todas las pruebas positivas y negativas como se esperaba. Salida en `docs/seo-audit/evidence/quality-gates/test-gates.log`.
- Con un catálogo tipo CI (30 ítems, originales de 2,3 MB, IDs con forma de Drive y 2 categorías): G1, G2 y G3 pasan; los originales enlazados no cuentan para el presupuesto de 200 KB.
- `check-seo-mutaciones.sh`: base PASS y las 7 mutaciones FAIL.
- G4 contra producción: 22/22.
- actionlint (`actionlint@2.0.6`, wasm, vía npm; Docker no estaba en marcha): 0 problemas en `seo-monitor.yml`. En el workflow principal solo marca 6 usos de `vars` en las líneas de WIF, que no cambian y funcionan en producción: esa versión de actionlint no conoce el contexto `vars`.
- G5: corrió en local contra `dist` servido con `serve-dist.mjs` (Edge, 5 rutas × 3 corridas): la configuración es válida, solo genera avisos y sale con 0 (`evidence/quality-gates/lhci-local.txt`). Las cifras locales no son comparables con la línea base: `serve-dist` no comprime con brotli (JS ~402 KB frente al presupuesto de 226 KB) y el LCP de `/` dio 4,98 s. La primera medición válida será la del run en Actions.

## Qué falta validar en el primer run real

1. Que `skip_app_build` con `app_location: "dist"` publique igual que antes: G4 lo comprueba justo después del deploy.
2. Que Playwright encuentre Chrome en `ubuntu-latest` (G3) y que LHCI corra (G5).
3. Que la caché de Actions guarde y restaure el catálogo: el primer run avisará «sin catálogo anterior»; desde el segundo, G2 compara.
4. Que el cron siguiente a un deploy termine sin build ni deploy (idempotencia).
5. G4 y G5 en modo preview solo se ven al abrir un PR.

## Riesgos

- Si Drive pierde más del 30 % de las fotos de golpe, el deploy se bloquea hasta restaurarlas o ajustar `maxDropPercent`. Es intencional.
- G3 bloquea con cualquier error de consola local. Un error nuevo de la app (no del SEO) también bloqueará el deploy.

## Revertir

`git revert` de los commits de esta sesión. El workflow vuelve a dejar el build a Oryx.
