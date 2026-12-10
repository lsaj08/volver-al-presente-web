# Contenido: /recursos/imagen-corporal-positiva (IMP-027), borrador con noindex

Cuarto artículo de /recursos: «Imagen corporal positiva: una relación más amable con tu cuerpo». Está integrado para revisión, pero **no se publica**: sale con `noindex` hasta que Marcela lo apruebe. Usa la misma plantilla, sin cambios de código.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/imagen-corporal-positiva.md`.
- Texto en el sitio: `ARTICLES` en `src/data/content.js`.

## Qué revisar

1. **Revisión clínica.** Las afirmaciones salen de tres resúmenes de PubMed (Tylka y Wood-Barcalow 2015, Alleva y colaboradores 2015, Turk y Waller 2020) o de textos del servicio. De esas fuentes **solo se leyó el resumen**.
2. **Prácticas.** Se presentan como ideas generales, no como tratamiento. La del estudio de funcionalidad dice que fue un estudio con mujeres, para no generalizar de más.
3. **Ayuda en crisis.** El mismo texto que /recursos/relacion-con-la-comida (D-13).
4. **Firma** a nombre de Marcela, solo si asume el texto.
5. **Diseño (AGENTS.md).** Hay tres cambios visibles:
   - En /recursos, la tarjeta «Relación amable con el cuerpo» muestra «Leer la guía» en vez de «Próximamente».
   - En /imagen-corporal-conducta-alimentaria, un botón «Relación amable con el cuerpo» en «Otras áreas de acompañamiento», junto a «Guía: relación con la comida».
   - En /talleres, el taller BIP tiene el botón «Leer la guía sobre imagen corporal positiva».
6. **Marcadores** (4; el detalle está en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | REQUIERE FUENTE | Dos puntos de «Qué no es» |
| 2 | EXPERIENCIA PROFESIONAL | Prácticas del taller BIP o de sesión |
| 3 | COPY PENDIENTE | Población que atendés (D-03) |
| 4 | COPY PENDIENTE | Título SEO sin la marca |

## URL del preview

- **Local:** `npm run build; node scripts/serve-dist.mjs dist 4317` y abrir http://localhost:4317/recursos/imagen-corporal-positiva
- **En producción con noindex**, después del push: https://psicomarcelazamora.com/recursos/imagen-corporal-positiva

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/data/content.js` | Cuarto artículo en `ARTICLES`, con `draft: true` y un TODO |
| `src/pages/Talleres.jsx` | `guide` en el taller BIP |
| `scripts/seo.config.mjs` | `recursos/imagen-corporal-positiva/index.html` en `noindexFiles` |

La ruta, el `Article` con su BreadcrumbList, el sitemap, la tarjeta de /recursos y el botón del servicio salen solos de la plantilla.

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 22 rutas…». Noindex, canonical propio, `Article` con `author` y fechas, y en el sitemap |
| `npm run test:gates` | 45/45 |
| Mutaciones de `check-seo` | 7/7 |
| `npm audit` | 0 vulnerabilidades |
| Navegador (dist servido como en Azure) | Sin errores de consola. Los tres enlaces entrantes apuntan bien |

## Pasos para publicar

1. Completar o descartar los 4 marcadores.
2. Hacer la revisión clínica y aprobar el texto de crisis (D-13).
3. Actualizar las fechas.
4. Quitar `draft: true` y la entrada de `noindexFiles`.
5. Correr lint, build y gates, y hacer push a `main`.
6. Pedir la indexación en Search Console cuando IMP-001 esté hecho.
