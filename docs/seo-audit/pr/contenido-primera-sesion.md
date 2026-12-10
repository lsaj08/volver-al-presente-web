# Contenido: /recursos/primera-sesion (IMP-027), borrador con noindex

Tercer artículo de /recursos: «Cómo es la primera sesión con una psicóloga». Está integrado para revisión, pero **no se publica**: sale con `noindex` hasta que Marcela lo apruebe.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/primera-sesion.md`.
- Texto en el sitio: `ARTICLES` en `src/data/content.js`.

## Qué revisar

1. **Condición previa del calendario.** El bloque de crisis en /terapia-depresion todavía no está publicado. El artículo trae su propio bloque de crisis y no depende de él.
2. **Revisión de la profesional.** No hay afirmaciones clínicas nuevas: el texto sale del Word (`FIRST_SESSION_POINTS`), del FAQ, de los términos y de /terapia-en-linea. Hay que confirmar que describe cómo trabaja ella de verdad.
3. **Ayuda en crisis.** El mismo texto que /terapia-en-linea (D-13).
4. **Firma** a nombre de Marcela, solo si asume el texto.
5. **Diseño (AGENTS.md).** Hay tres cambios visibles:
   - En la home, un enlace de texto «Cómo es la primera sesión» bajo la lista «Qué esperar en la primera sesión».
   - En /sobre-mi, un enlace de texto «Guía: cómo es la primera sesión» bajo la lista de la primera sesión.
   - En el artículo, la tarjeta final muestra tres botones secundarios: «Terapia en línea», «Términos y condiciones» y «Contacto». Los otros artículos siguen igual.
6. **Marcadores** (5; el detalle está en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | EXPERIENCIA PROFESIONAL | Consentimiento informado, encuadre, formularios y derivación |
| 2 | EXPERIENCIA PROFESIONAL | Confirmar las sugerencias para preparar la sesión |
| 3 | REQUIERE FUENTE | Límites del secreto profesional, si se mencionan |
| 4 | COPY PENDIENTE | Tarifa y precio de la primera sesión (D-06, art. 30) |
| 5 | COPY PENDIENTE | Título de la tarjeta final |

## URL del preview

- **Local:**

  ```powershell
  npm run build; node scripts/serve-dist.mjs dist 4317
  ```

  y abrir http://localhost:4317/recursos/primera-sesion

- **En producción con noindex**, solo después del push: https://psicomarcelazamora.com/recursos/primera-sesion

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/data/content.js` | Tercer artículo en `ARTICLES`, con `draft: true` y un TODO. No tiene servicio asociado: sus botones salen de un campo `links` |
| `src/pages/RecursoArticulo.jsx` | El botón del servicio es opcional y la plantilla muestra los `links` del artículo, si los tiene |
| `src/pages/Home.jsx` y `src/pages/SobreMi.jsx` | Un enlace de texto al artículo bajo la lista de la primera sesión |
| `scripts/seo.config.mjs` | `recursos/primera-sesion/index.html` en `noindexFiles` |

La ruta, el `Article` con su BreadcrumbList y el sitemap salen solos de la plantilla.

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 21 rutas…». El artículo tiene noindex, su propio canonical, `Article` con `author` y fechas, y está en el sitemap. La home y /sobre-mi siguen con `index` |
| `npm run test:gates` | 45/45 |
| Mutaciones de `check-seo` | 7/7 |
| `npm audit` | 0 vulnerabilidades |
| Navegador (dist servido como en Azure) | Sin errores de consola. El enlace desde /sobre-mi abre el artículo y los tres botones apuntan bien |

## Pasos para publicar

1. Completar o descartar los 5 marcadores.
2. Hacer la revisión de la profesional y aprobar el texto de crisis (D-13).
3. Actualizar las fechas (`datePublished`, `dateModified`, `dateLabel`).
4. Quitar `draft: true` y la entrada de `noindexFiles`.
5. Correr `npm run lint`, `npm run build` y `npm run test:gates`, y hacer push a `main`.
6. Pedir la indexación en Search Console cuando IMP-001 esté hecho.
