# 01 — Arquitectura, renderizado y rutas (B1 y B2)

## Cómo una ruta llega del código al HTML que entrega Azure

```mermaid
flowchart TD
  subgraph CI["GitHub Actions: push a main, schedule o workflow_dispatch"]
    W1["setup-node 22 y npm ci (solo si existen las variables de WIF)"] --> W2["google-github-actions/auth: WIF, token drive.readonly"]
    W2 --> W3["scripts/sync-psi-cositas.mjs: Drive API v3, miniaturas WebP con sharp, public/psi-cositas-images/ y src/data/psiCositas.generated.json"]
    W3 --> W4["Azure/static-web-apps-deploy@v1: Oryx instala y ejecuta npm run build con Node 22.23.2"]
  end
  subgraph BUILD["npm run build"]
    B1["vite build: dist/index.html (plantilla) y dist/assets/ con hash"] --> B2["vite build --ssr src/entry-server.jsx: dist-ssr/"]
    B2 --> B3["scripts/prerender.mjs: render(path) para cada SITE_PATHS y /404.html; head entre los marcadores seo-start y seo-end; dist/RUTA/index.html, 404.html y sitemap.xml"]
    B3 --> B4{"scripts/check-seo.mjs"}
  end
  SRC["src/App.jsx (17 rutas y *), src/data/seo.js (SITE_PATHS, SITE_SCHEMA), src/data/content.js"] --> B1
  W4 --> B1
  B4 -- "pasa" --> D["dist/ publicado en Azure Static Web Apps (staticwebapp.config.json: trailingSlash never, 404 a /404.html, sin navigationFallback)"]
  B4 -- "falla" --> X["El build falla y no hay deploy"]
```

```mermaid
sequenceDiagram
  participant C as Googlebot o navegador
  participant A as Azure Static Web Apps
  participant R as React en el cliente
  C->>A: GET /sobre-mi
  A-->>C: 200 con dist/sobre-mi/index.html (title, meta, canonical, JSON-LD y el contenido completo)
  Note over A: /ruta/ y /ruta/index.html dan 301 a /ruta. Una ruta inexistente da 404 con 404.html. No hay navigationFallback.
  C->>R: ejecuta /assets/index-HASH.js
  R->>R: hydrateRoot sobre el HTML prerenderizado (main.jsx:16-17)
  R->>R: React Router resuelve la ruta y usePageMeta actualiza los mismos tags, sin duplicarlos
```

## Respuestas de B1

| Pregunta | Respuesta | Estado |
|---|---|---|
| ¿`hydrateRoot` o `createRoot`? | `hydrateRoot` cuando `#root` trae HTML (producción); `createRoot` solo con el contenedor vacío (desarrollo): `src/main.jsx:16-20` | PASS |
| ¿Dónde se inyectan title, meta, canonical y JSON-LD? | En los dos lados. En el servidor, `render(path)` (`src/entry-server.jsx:10`) recoge lo que declara `usePageMeta` mediante `PageMetaContext` (`src/hooks/usePageMeta.js:62-67`), y `scripts/prerender.mjs:16-45` escribe title, description, robots, canonical, Open Graph, Twitter Card, `#site-schema`, `#page-schema` y el preload del retrato de la home. En el cliente, el efecto de `usePageMeta` (`:69`) actualiza los mismos elementos por selector o por id | PASS |
| ¿Puede el cliente sobrescribir o duplicar? | No duplica: la vista C de las 17 rutas tiene un solo title, canonical y robots (`evidence/playwright/render-results.json`). Sí sobrescribe, como corresponde, al navegar. En rutas que el router no conoce, sobrescribe el HTML bueno con el de NotFound (SEO-T-010), y en la 404 cambia el canonical a la URL pedida (SEO-T-013) | PARTIAL |
| ¿De dónde saca `prerender.mjs` las rutas? | De `SITE_PATHS` (`src/data/seo.js:12`), reexportado por `src/entry-server.jsx:6`, más `/404.html` | PASS |
| ¿Puede quedar fuera una ruta de `App.jsx`? | Sí: `App.jsx:34-58` y `SITE_PATHS` son dos listas que se mantienen a mano, y `check-seo` recorre solo `SITE_PATHS`. Hoy coinciden (17 = 17, ver el inventario). Una ruta nueva que solo esté en `App.jsx` no tendría HTML y Azure respondería 404 (no hay fallback), así que falla de forma visible, no silenciosa | PASS (riesgo latente) |
| ¿Se usa `window`, `document` o `localStorage` durante el render de servidor? | No. Los usos están dentro de efectos o manejadores: `RouteNavigation.jsx:11-42`, `usePageMeta.js:10-43` (llamados desde el efecto de `:69`) y `Contacto.jsx:74-81`. `main.jsx` es solo de cliente. `localStorage` no se usa. Prueba: el prerender corre en Node sin `window` y genera las 18 páginas sin error (`evidence/logs/build-1.log`) | PASS |
| ¿El build es determinista? | Sí, dentro del mismo día UTC: dos builds seguidos dan los mismos sha256 en los 37 archivos de `dist` (`evidence/logs/dist-hashes-1.txt` y `-2.txt`). Entre días distintos cambia `sitemap.xml`, por el `lastmod` (SEO-T-003) | PASS |

## Inventario de rutas (B2)

Fuente: `data/route-inventory.csv` (24 URLs y 20 columnas), generado por `scripts/route-inventory.mjs` a partir de React Router, `seo.js`, la salida del prerender, los sitemaps local y de producción, los archivos de `dist`, el rastreo de enlaces internos y las respuestas de producción.

| Grupo | URLs | Router / seo.js / prerender / dist | Sitemap (local y prod.) | Producción | Enlaces internos entrantes | Profundidad | Indexable |
|---|---|---|---|---|---|---|---|
| Home | `/` | sí | sí | 200 | 16 | 0 | sí |
| Secciones | `/servicios`, `/sobre-mi`, `/recursos`, `/psi-cositas`, `/talleres`, `/contacto` | sí | sí | 200 | 16 cada una | 1 | sí |
| Servicios | `/terapia-ansiedad`, `/terapia-depresion`, `/terapia-trauma`, `/imagen-corporal-conducta-alimentaria`, `/autocuidado-limites-autoestima`, `/estres-perfeccionismo` | sí | sí | 200 | de 3 a 5 | 1 | sí |
| Legales | `/politica-de-privacidad`, `/aviso-legal`, `/terminos-y-condiciones`, `/terminos-y-condiciones-eap` | sí | sí | 200 | 16 cada una | 1 | sí |
| Paginación de Psicositas | `/psi-cositas?pagina=N`, `?pagina=1&categoria=<ID-DRIVE>` | la ruta base sí; las páginas N no tienen HTML propio | no | `?pagina=2`: 200 | enlazadas desde `/psi-cositas` | 2 o más | no: canonical a `/psi-cositas` (SEO-T-004) |
| Variantes | `/index`, `//sobre-mi` | no | no | 200 | ninguno | — | no: noindex tras JS (SEO-T-010) |
| Parámetros | `/sobre-mi?utm_source=x` | sí | no | 200 | ninguno | — | no, como debe: canonical a `/sobre-mi` |
| Inexistente | `/esto-no-existe-12345` | no | no | 404 | ninguno | — | no, como debe |

Diferencias entre fuentes:

- **Rutas huérfanas** (sin enlaces internos): ninguna. Las 17 reciben entre 3 y 16 enlaces y están a un clic de la home.
- **Rutas sin HTML:** ninguna de las 17. Las páginas 2 a 8 de Psicositas no tienen HTML propio porque existen solo en el cliente (SEO-T-004).
- **Rutas del sitemap que no existen:** ninguna. Las 17 `<loc>` responden 200, en el sitemap local y en el de producción.
- **Rutas que existen pero no están en el sitemap:** ninguna canónica. Las variantes de la tabla quedan fuera a propósito.
- **Router y `seo.js`:** coinciden ruta por ruta. `*` lleva a NotFound con `noindex`.

Todas las URLs son canónicas en el apex `https://psicomarcelazamora.com`. El `www` redirige al apex (B4).
