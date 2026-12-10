# Contenido: /recursos/limites-sin-culpa (IMP-027), borrador con noindex

Primer artículo de /recursos: «Cómo poner límites sin culpa». Integrado para revisión, **sin publicar**: sale con `noindex` hasta que Marcela lo apruebe.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/limites-sin-culpa.md`.
- Texto en el sitio: `ARTICLES` en `src/data/content.js`.

## Qué revisar

1. **Revisión clínica** del texto. Las afirmaciones psicológicas salen de Mayo Clinic, de la APA o de textos ya publicados del sitio. Lo que no tenía fuente se dejó afuera.
2. **Ejemplos cotidianos.** Son inventados y genéricos; conviene que suenen a su forma de hablar.
3. **Ayuda en crisis.** Separa límites de violencia, con el 9-1-1 y la línea Aquí Estoy (D-13).
4. **Firma** a nombre de Marcela, solo si asume el texto. El JSON-LD declara la misma autoría.
5. **Diseño (AGENTS.md).** Hay tres cambios visibles en otras páginas:
   - /recursos: la tarjeta «Guía para poner límites sin culpa» cambia «Próximamente» por el botón «Leer la guía»;
   - /autocuidado-limites-autoestima: el botón «Guía para poner límites sin culpa»;
   - /talleres: el botón «Leer la guía para poner límites sin culpa» en el Taller de Límites.
6. **Marcadores** (5, detalle en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | EXPERIENCIA PROFESIONAL | De dónde suele venir la culpa, en general |
| 2 | EXPERIENCIA PROFESIONAL | Una frase o ejercicio propio para practicar el «no» |
| 3 | EXPERIENCIA PROFESIONAL | Qué cambia cuando alguien empieza a poner límites, sin promesas |
| 4 | COPY PENDIENTE | Línea específica de violencia, verificada en su fuente |
| 5 | COPY PENDIENTE | Próxima convocatoria del Taller de Límites |

## URL del preview

No hay preview de Azure porque se trabaja directo en `main`.

- **Local:**

  ```powershell
  npm run build; node scripts/serve-dist.mjs dist 4317
  ```

  y abrir http://localhost:4317/recursos/limites-sin-culpa

- **En producción con noindex**, solo después del push: https://psicomarcelazamora.com/recursos/limites-sin-culpa

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/pages/RecursoArticulo.jsx` | Página de artículo guiada por datos, con las clases existentes. `noindex` mientras el artículo tenga `draft: true` (con TODO en `content.js`), y `og:type` article. Sirve para los próximos artículos del calendario |
| `src/App.jsx` | Una ruta `/recursos/<slug>` por artículo de `ARTICLES` |
| `src/data/content.js` | `ARTICLES` con el primer artículo |
| `src/data/seo.js` | Los artículos entran en `SITE_PATHS` (prerender y sitemap); `articleSchema()` con `author`, `publisher`, `image` y fechas |
| `src/pages/Recursos.jsx` | La tarjeta de un recurso con artículo enlaza a él en vez de decir «Próximamente» |
| `src/components/ServiceDetailPage.jsx` | Enlace a los artículos cuyo `serviceSlug` es el del servicio |
| `src/pages/Talleres.jsx` | Enlace del Taller de Límites a la guía |
| `scripts/check-seo.mjs` | `Article` entre los tipos conocidos |
| `scripts/seo.config.mjs` | `recursos/limites-sin-culpa/index.html` en `noindexFiles`, con TODO |

JSON-LD: `Article` (headline, description, autora `#marcela-zamora`, publisher `#clinica`, imagen social, fechas) y `BreadcrumbList` (Inicio › Recursos › Límites sin culpa).

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 19 rutas…»; el artículo es noindex, con canonical propio y en el sitemap |
| `npm run test:gates` | 45/45 |
| Mutaciones de `check-seo` | 7/7 |
| `npm audit` | 0 vulnerabilidades |
| Navegador (dist servido como Azure, ancho móvil) | Sin errores de consola en el artículo y en /recursos |

## Pasos para publicar

1. Completar o descartar los 5 marcadores en `ARTICLES` y en el borrador.
2. Revisión clínica, y texto de crisis aprobado (D-13).
3. Actualizar `datePublished`, `dateModified` y `dateLabel`.
4. Quitar `draft: true` del artículo en `content.js` y su entrada de `noindexFiles` en `scripts/seo.config.mjs`. Los demás artículos no se ven afectados. G1 falla si la página y `noindexFiles` no coinciden.
5. `npm run lint`, `npm run build`, `npm run test:gates`, y push a `main`.
6. Pedir la indexación en Search Console cuando IMP-001 esté hecho.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
