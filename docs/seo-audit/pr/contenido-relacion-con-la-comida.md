# Contenido: /recursos/relacion-con-la-comida (IMP-027), borrador con noindex

Segundo artículo de /recursos: «Cómo mejorar tu relación con la comida». Está integrado para revisión, pero **no se publica**: sale con `noindex` hasta que Marcela lo apruebe. Usa la misma plantilla que /recursos/limites-sin-culpa, sin cambios de código.

- Borrador con marcadores y fuentes: `docs/seo-audit/contenido/relacion-con-la-comida.md`.
- Texto en el sitio: `ARTICLES` en `src/data/content.js`.

## Qué revisar

1. **Condición previa del calendario.** Revisar las afirmaciones de alimentación del servicio (filas 5 a 7 de `12-eeat-ymyl.md`). El artículo no repite las que no tienen fuente: el ciclo restricción-atracón-culpa como modelo y el «efecto rebote».
2. **Revisión clínica, con cuidado especial.** Los TCA pueden tener complicaciones médicas. Las afirmaciones salen del NIMH (en español), de NICE NG69, de la APA o de textos ya publicados del sitio.
3. **Señales para consultar.** No es un test: no tiene puntaje ni nombra diagnósticos. Las conductas compensatorias se mencionan solo en general, sin describir métodos.
4. **Ayuda en crisis.**
   - Ante síntomas físicos: atención médica o 9-1-1. Los dos ejemplos (desmayos y dolor en el pecho) son orientativos y hay que confirmarlos.
   - Ante una crisis emocional: la línea Aquí Estoy (D-13).
5. **Firma** a nombre de Marcela, solo si asume el texto.
6. **Diseño (AGENTS.md).** Hay un cambio visible en otra página: en /imagen-corporal-conducta-alimentaria aparece el botón «Guía: relación con la comida» en «Otras áreas de acompañamiento». /recursos no cambia, porque no tiene una tarjeta para este tema.
7. **Marcadores** (5; el detalle está en el borrador):

| # | Tipo | Qué falta |
|---|---|---|
| 1 | EXPERIENCIA PROFESIONAL | Cómo describís una relación más tranquila con la comida, sin promesas |
| 2 | EXPERIENCIA PROFESIONAL | Cómo trabajás la culpa al comer |
| 3 | COPY PENDIENTE | Con quién coordinás y cuándo derivás (fila 5 de `12`) |
| 4 | COPY PENDIENTE | Población que atendés (D-03) |
| 5 | REQUIERE FUENTE | Lista de señales físicas de urgencia, si se amplía |

## URL del preview

- **Local:**

  ```powershell
  npm run build; node scripts/serve-dist.mjs dist 4317
  ```

  y abrir http://localhost:4317/recursos/relacion-con-la-comida

- **En producción con noindex**, solo después del push: https://psicomarcelazamora.com/recursos/relacion-con-la-comida

## Cambios técnicos

| Archivo | Cambio |
|---|---|
| `src/data/content.js` | Segundo artículo en `ARTICLES`, con `draft: true` y un TODO |
| `scripts/seo.config.mjs` | `recursos/relacion-con-la-comida/index.html` en `noindexFiles` |

La ruta, el `Article` con su BreadcrumbList, el sitemap y el enlace desde el servicio salen solos de la plantilla.

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run build` (incluye G1) | «SEO verificado: 20 rutas…». El artículo tiene noindex, su propio canonical y está en el sitemap |
| `npm run test:gates` | 45/45 |
| Mutaciones de `check-seo` | 7/7 |
| `npm audit` | 0 vulnerabilidades |
| Navegador (dist servido como en Azure, ancho móvil) | Sin errores de consola. El enlace desde el servicio funciona |

## Pasos para publicar

1. Revisar las filas 5 a 7 de `12` en el servicio.
2. Completar o descartar los 5 marcadores.
3. Hacer la revisión clínica y aprobar el texto de crisis (D-13).
4. Actualizar las fechas (`datePublished`, `dateModified`, `dateLabel`).
5. Quitar `draft: true` y la entrada de `noindexFiles`.
6. Correr `npm run lint`, `npm run build` y `npm run test:gates`, y hacer push a `main`.
7. Pedir la indexación en Search Console cuando IMP-001 esté hecho.
