# Contenido: /terapia-en-linea (IMP-022), borrador con noindex

Página nueva de terapia psicológica en línea. Integrada en el sitio para revisarla, pero **no publicada**: sale con `noindex` hasta que Marcela la apruebe.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/terapia-en-linea.md`.
- Texto en el sitio: `ONLINE_THERAPY` en `src/data/content.js`.

## Qué revisar

1. **Revisión clínica** de todo el texto, en especial «¿Funciona igual que la terapia presencial?». La afirmación es prudente y tiene tres metaanálisis como fuente.
2. **Validación ética** del art. 44 del Código de Ética para la atención por videollamada (D-16).
3. **Bloque de ayuda en crisis.** Usa el texto propuesto en `12-eeat-ymyl.md` §6, con el número reverificado el 2026-12-09 en la página del CPPCR (D-13).
4. **Firma.** «Marcela Zamora, psicóloga. Actualizado el 9 de diciembre de 2026.» Solo se publica si ella asume el texto. El JSON-LD declara la misma autoría (`author` → `#marcela-zamora`).
5. **Diseño (AGENTS.md).** No hay estilos nuevos, pero sí tres elementos visibles nuevos fuera de la página:
   - una tarjeta «Terapia en línea» en /servicios;
   - el botón «Cómo funciona» en la tarjeta «Modalidad online» de /contacto;
   - el botón «Terapia en línea» en «Otras áreas de acompañamiento» de las seis áreas.
6. **Marcadores** (9, detalle en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | COPY PENDIENTE | Plataforma de videollamada y cómo llega el enlace |
| 2 | COPY PENDIENTE | Qué pasa si se cae la conexión |
| 3 | COPY PENDIENTE | Si se atiende fuera de Costa Rica (D-04) |
| 4 | COPY PENDIENTE | Si las sesiones se graban |
| 5 | COPY PENDIENTE | Precio, solo si se publica (D-06) |
| 6 | REQUIERE FUENTE | URL oficial de los lineamientos del CPPCR para la psicología en línea |
| 7 | EXPERIENCIA PROFESIONAL | Cómo preparás y cuidás una sesión por videollamada |
| 8 | EXPERIENCIA PROFESIONAL | Cuándo recomendás empezar en presencial |
| 9 | EXPERIENCIA PROFESIONAL | Por qué ofrecés la modalidad en línea (opcional) |

Los marcadores no están en el sitio: donde falta un dato, la página no lo menciona.

## URL del preview

Este repositorio trabaja directo en `main` y sin PR, así que **no hay preview de Azure**. Hay dos formas de verla:

- **Local**, igual que Azure:

  ```powershell
  npm run build; node scripts/serve-dist.mjs dist 4317
  ```

  y abrir http://localhost:4317/terapia-en-linea

- **En producción con noindex**, solo si se hace push a `main`: https://psicomarcelazamora.com/terapia-en-linea. Google no la indexa (`noindex, follow`), pero cualquiera con el enlace la ve, y los botones nuevos de /servicios, /contacto y las seis áreas también quedan visibles.

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/pages/TerapiaEnLinea.jsx` | Página nueva. Reutiliza las clases de las páginas de servicio. `noIndex: true` con `// TODO: quitar noindex al aprobar` |
| `src/App.jsx` | Ruta `/terapia-en-linea` |
| `src/data/content.js` | `ONLINE_THERAPY`: textos, FAQ, crisis, fuentes y fechas |
| `src/data/seo.js` | La ruta entra en `SITE_PATHS` (prerender y sitemap); `webPageSchema()` con `author`, `datePublished` y `dateModified` |
| `src/pages/Servicios.jsx`, `src/pages/Contacto.jsx`, `src/components/ServiceDetailPage.jsx` | Enlaces entrantes |
| `scripts/seo.config.mjs` | `terapia-en-linea/index.html` en `noindexFiles`, con TODO |
| `scripts/check-seo.mjs` | `WebPage` entre los tipos conocidos. `noindexFiles` ya no pisa la ruta de un archivo que está en `SITE_PATHS`; así la página en revisión conserva el control del canonical |
| `scripts/__fixtures__/seo/cases.json` | Caso negativo: la página en revisión sin `noindex` hace fallar G1 |
| `scripts/smoke-local.mjs` | `/* global document */`: `npm run lint` fallaba desde bf31a12 (CI no corre lint) |

JSON-LD de la página: `Service` (solo el canal «Videollamada», `termsOfService`), `WebPage` (`author`, fechas, `isPartOf` del sitio) y `BreadcrumbList` (Inicio › Servicios › Terapia en línea). Sin FAQPage.

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 18 rutas…». La página nueva es noindex, tiene canonical propio y está en el sitemap |
| `npm run test:gates` | 45/45 como se esperaba (44 de la Sesión 4 más el caso nuevo) |
| Mutaciones de `check-seo` | 7/7 detectadas |
| `npm audit` | 0 vulnerabilidades |
| Navegador (Edge, dist servido como Azure) | Sin errores de consola en /terapia-en-linea y /contacto; mismo diseño que las páginas de servicio |

## Pasos para publicar

1. Completar o descartar los 9 marcadores en `ONLINE_THERAPY` y en el borrador.
2. Revisión clínica y validación ética (D-16); texto de crisis aprobado (D-13).
3. Actualizar `datePublished`, `dateModified` y `dateLabel` a la fecha de publicación.
4. Quitar `noIndex: true` en `src/pages/TerapiaEnLinea.jsx` y `terapia-en-linea/index.html` de `noindexFiles` en `scripts/seo.config.mjs`. G1 falla si solo se quita uno de los dos.
5. En `serviceSchema()` (`src/data/seo.js`), cambiar el `serviceUrl` del canal «Terapia en línea» de la agenda a `/terapia-en-linea` (`14` §4).
6. Opcional, con aprobación de diseño: enlace desde el hero de la home.
7. `npm run lint`, `npm run build`, `npm run test:gates`, y push a `main`. El workflow corre G1 a G5 antes y después del deploy.
8. Pedir la indexación de la URL en Search Console cuando IMP-001 esté hecho.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
