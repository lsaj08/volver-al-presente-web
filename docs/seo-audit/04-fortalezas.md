# 04 — Fortalezas: lo que está bien y no se debe tocar

Todo lo de esta lista se verificó en esta sesión; la evidencia va entre paréntesis. Una corrección de `03-hallazgos-tecnicos.md` que toque alguna de estas piezas debe conservar su comportamiento.

## Renderizado e indexación

- **Prerender en el build e hidratación sin reemplazo.** Cada una de las 17 rutas llega con su HTML completo: title, meta, canonical, JSON-LD y contenido. React lo hidrata con `hydrateRoot`, sin volver a generarlo (`src/main.jsx:16-20`, `scripts/prerender.mjs`). Las vistas A a F coinciden en las 17 rutas, y la página sin JS (D) es igual al HTML de producción (B) (`evidence/playwright/render-diff.md`).
- **Mismo HTML para Googlebot y para un navegador** (`evidence/http/home-googlebot.body.txt` y `home-navegador.body.txt`).
- **Una sola etiqueta title, canonical y robots por vista**, también tras navegar dentro del sitio (`evidence/playwright/render-results.json`).
- **Metadatos únicos y completos:** 17 títulos y 17 descripciones distintos, un H1 por página, `lang="es-CR"`, Open Graph de 1200×628 e iconos (`evidence/logs/onpage-check.log`).
- **Canonical absoluto y autorreferente en el apex.** Los parámetros de campaña (`?utm_source=…`) se consolidan en la URL limpia.

## Azure Static Web Apps

- **404 reales.** No hay `navigationFallback`, y `responseOverrides.404` sirve `404.html` con `noindex, follow` (`public/staticwebapp.config.json:3`). `scripts/check-seo.mjs:115-116` impide reintroducir el fallback.
- **Una URL por página.** Con `trailingSlash: "never"` (`:2`), `/ruta/` y `/ruta/index.html` redirigen con 301 a `/ruta` en un salto. Las mayúsculas dan 404, así que no generan duplicados.
- **Redirecciones de host en 301:** `http` → `https`, `www` → apex y `*.azurestaticapps.net` → apex (`evidence/logs/http-checks.log`).
- **Cabeceras:** HSTS con `preload`, `nosniff`, `Referrer-Policy`, brotli, y caché `immutable` de un año para `/assets/*`, que lleva hash (`:4-9`). HTTP/2 y HTTP/3.
- **`robots.txt` y `sitemap.xml` correctos.** El robots es mínimo, no bloquea recursos y declara el sitemap. El sitemap tiene las 17 URLs canónicas y ninguna más.

## Build y CI

- **Build determinista:** dos builds seguidos dan los mismos 37 archivos (`evidence/logs/dist-hashes-1.txt` y `-2.txt`).
- **`scripts/check-seo.mjs` dentro de `npm run build`.** Corre en Oryx y bloquea el deploy si falla. Ya cubre: H1, canonical, títulos y descripciones únicos, robots, sitemap, enlaces internos, `noopener` en los enlaces externos, `og:image`, sedes con coordenadas dentro de Costa Rica, Service y migas en los servicios, y el presupuesto de 200 KB por imagen.
- **Lint limpio** (`evidence/logs/lint.log`).
- **Federación de identidades (WIF) con permisos mínimos:**
  - permisos `contents: read` e `id-token: write`;
  - la acción de autenticación está fijada por SHA;
  - el token es `drive.readonly`, sin archivo de credenciales ni variables exportadas, y solo llega al paso del sync (workflow: `:20-22` y `:40-52`).

  El log del último run tiene 0 tokens, y los PR no reciben token.
- **Concurrencia por repositorio:** el cron y un push no despliegan a la vez (workflow: `:23-24`).

## Datos estructurados

- **Un solo `@graph` por página, enlazado con `@id` estables.** Ningún `@id` cambia de definición entre páginas, y las 22 URLs citadas responden 2xx (`evidence/logs/schema-check.log`).
- **Entidades:** Organization con `logo` de 512×512, WebSite con `name` y `alternateName`, y Service con BreadcrumbList en las 6 páginas de servicio.
- **Coinciden con lo visible:** marca, teléfono, localidades de las sedes y persona aparecen en la página. No se inventan horario ni precios (`src/data/seo.js:34-36`).

## Rendimiento

- **Laboratorio:** rendimiento de Lighthouse entre 0,92 y 0,98, CLS ≤ 0,037 y TBT de mediana ≤ 19 ms en 4 de las 5 rutas medidas (`data/performance-baseline.json`).
- **Precarga del retrato:** el retrato de la home, que es la imagen LCP, se precarga con `fetchpriority="high"`, solo en esa ruta (`scripts/prerender.mjs:38-39`).
- **Bundle propio pequeño:** un solo chunk de ~97 KB transferidos, sin librerías de UI pesadas.

## Psicositas

- **URLs estables entre sincronizaciones:** los archivos se llaman `<id>-<version>`, sin marca de tiempo ni posición en la lista, así que la URL de una foto no cambia mientras nadie toque el archivo en Drive (`scripts/sync-psi-cositas.mjs:59-60`). Cualquier cambio del archivo, aunque sea de metadatos, sí la cambia (SEO-T-019).
- **Fallos sin efecto en producción:** el catálogo se prepara en una carpeta temporal y se mueve al final (`:45` y `:84-86`). Un error de Drive aborta el sync y el deploy, y producción conserva el último catálogo (workflow: `:56`).
- **Primera página en el HTML estático:** la página 1 (15 fotos) va en el HTML, con miniaturas WebP de 720 px como máximo.
- **Catálogo público sin datos personales:** no expone correos, propietarios ni enlaces de Drive (`evidence/logs/psicositas-check.log`).

## Móvil y accesibilidad

- **Mismo contenido en móvil y escritorio.**
- **Menú accesible:** tiene `aria-controls` y `aria-expanded`, se cierra con Escape y devuelve el foco al botón (`src/components/Header.jsx:78-80`).
- **Sin problemas de interacción:** foco visible, sin desbordamiento horizontal ni intersticiales.
- **axe:** ninguna violación en 4 de las 5 rutas (`evidence/playwright/mobile-report.json`).

## Enlaces

- **Enlaces internos:** 0 rotos y 0 anclas vacías o genéricas.
- **Enlaces externos:** los 17 responden 2xx y llevan `rel="noopener noreferrer"`.
- **WhatsApp:** los enlaces se generan con `buildWhatsAppLink()` y `encodeURIComponent` (`src/data/externalLinks.js:29-30`).

## No tocar al corregir

| Pieza | Por qué |
|---|---|
| Prerender: `vite build --ssr` y `scripts/prerender.mjs` | Hace indexable cada ruta sin depender del JS |
| `hydrateRoot` en `src/main.jsx` | Con `createRoot`, React descartaría el HTML del servidor y lo volvería a generar |
| `trailingSlash: "never"`, `responseOverrides.404` y la ausencia de `navigationFallback` | Dan una URL por página y 404 reales. Un fallback convertiría cualquier URL en un 200 (soft 404) |
| Canonical absoluto al apex y grafo de `@id` | Consolidan señales y entidades entre páginas |
| Nombres derivados de cada archivo, sin marca de tiempo ni posición en la lista, y la carpeta temporal del sync | Mantienen las URLs de imagen entre sincronizaciones y protegen producción ante fallos. SEO-T-016 y SEO-T-019 cambian la clave, no este principio |
| Configuración de WIF y grupo de concurrencia del workflow | Permisos mínimos y deploys de a uno |
| `scripts/check-seo.mjs` | Se amplía (SEO-T-009); no se reemplaza ni se saca del build |
