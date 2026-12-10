# Contenido: /recursos/ansiedad-cuando-pedir-ayuda (IMP-027), borrador con noindex

Quinto y último artículo del calendario: «Ansiedad: cuándo pedir ayuda profesional». Está integrado para revisión, pero **no se publica**: sale con `noindex` hasta que Marcela lo apruebe. Usa la misma plantilla, sin cambios de código.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/ansiedad-cuando-pedir-ayuda.md`.
- Texto en el sitio: `ARTICLES` en `src/data/content.js`.

## Qué revisar

1. **Revisión clínica.** Las afirmaciones salen de la nota de la OMS sobre trastornos de ansiedad (15-09-2026) y de la guía de respiración del NHS (12-06-2026). Las dos se leyeron completas.
2. **Señales para consultar.** No es un test. No tiene puntaje ni nombra diagnósticos.
3. **Medicación.** El artículo solo dice que la valora y la indica un médico.
4. **Ayuda en crisis** (D-13).
   - Ante dolor en el pecho o falta de aire: atención médica o 9-1-1. Esos dos síntomas son orientativos.
   - Ante una crisis de ansiedad o ideas de hacerse daño: la línea Aquí Estoy.
5. **Firma** a nombre de Marcela, solo si asume el texto.
6. **Diseño (AGENTS.md).** Hay un cambio visible: en /terapia-ansiedad aparece el botón «Guía: ansiedad, cuándo pedir ayuda» en «Otras áreas de acompañamiento». /recursos no cambia: la tarjeta de respiración sigue en «Próximamente» (ver el marcador 3).
7. **Marcadores** (4; el detalle está en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | EXPERIENCIA PROFESIONAL | Una señal propia de consulta, si se quiere |
| 2 | EXPERIENCIA PROFESIONAL | Confirmar TCC y exposición gradual |
| 3 | COPY PENDIENTE | Si la tarjeta de respiración de /recursos apunta aquí (promete 2 minutos y el NHS dice al menos 5) |
| 4 | REQUIERE FUENTE | Síntomas físicos de urgencia |

## URL del preview

- **Local:** correr `npm run build; node scripts/serve-dist.mjs dist 4317` y abrir http://localhost:4317/recursos/ansiedad-cuando-pedir-ayuda
- **En producción con noindex**, después del push: https://psicomarcelazamora.com/recursos/ansiedad-cuando-pedir-ayuda

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/data/content.js` | Quinto artículo en `ARTICLES`, con `draft: true` y un TODO |
| `scripts/seo.config.mjs` | `recursos/ansiedad-cuando-pedir-ayuda/index.html` en `noindexFiles` |

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 23 rutas…». El artículo tiene noindex, su propio canonical, `Article` con `author` y fechas, y está en el sitemap |
| `npm run test:gates` | 45/45 |
| Mutaciones de `check-seo` | 7/7 |
| `npm audit` | 0 vulnerabilidades |
| Navegador | El botón del servicio abre el artículo. No hay errores de consola del sitio |

## Pasos para publicar

1. Completar o descartar los 4 marcadores.
2. Hacer la revisión clínica y aprobar el texto de crisis (D-13).
3. Actualizar las fechas.
4. Quitar `draft: true` y la entrada de `noindexFiles`.
5. Correr lint, build y gates, y hacer push a `main`.
6. Pedir la indexación en Search Console cuando IMP-001 esté hecho.
