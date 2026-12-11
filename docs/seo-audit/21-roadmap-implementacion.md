# 21 — Roadmap de implementación

> Generado por `scripts/roadmap.mjs` (Sesión 2, 2026-12-03), junto con `22-pendientes-de-aprobacion.md` y `data/roadmap.json`. Para cambiar una tarea, edita ese script y vuelve a ejecutarlo.

Une los 19 hallazgos técnicos de la Sesión 1 (`03`) y los 20 estratégicos de la Sesión 2 (`19`) en 34 tareas. Cada hallazgo tiene al menos una tarea; el script lo comprueba.

**Cómo se usa:**

- **Nada se implementa sin aprobación.** La columna **Aprobado** queda vacía para que la llene quien decide. Las tareas que dependen de una decisión (D-xx) esperan a que esté resuelta en `22`.
- **Las olas ordenan el trabajo, pero los quick wins se pueden adelantar.** Ninguno depende de una ola posterior.
- **Esfuerzo:** S, menos de una hora; M, menos de un día; L, más de un día. No incluye el tiempo de la profesional para decidir o revisar.
- **Prioridad:** la severidad del hallazgo principal de la tarea, que es el primero de su lista.
- Esta sesión no modificó código. Cada tarea se implementa después, en su propio cambio, con `npm run lint`, `npm run build` y sus criterios de aceptación.

## Quick wins

Esfuerzo S, riesgo bajo o muy bajo y buen impacto. Ordenados por prioridad.

| # | Tarea | Hallazgos | Prioridad | Por qué | Requiere aprobación de la profesional | Aprobado |
|---|---|---|---|---|---|---|
| 1 | IMP-016: Bloque de ayuda en crisis | SEO-S-002 | P1 | El único cambio que protege directamente a las personas. Un bloque de texto y un enlace. | Sí (D-13) | |
| 2 | IMP-017: Identificación profesional completa (art. 43) | SEO-S-003 | P1 | Un dato que ya existe, completado. Es una obligación del Código de Ética, además de una señal de confianza. | Sí (D-01, D-02) | |
| 3 | IMP-001: Verificar Search Console, enviar el sitemap y exportar los datos | SEO-S-001 | P2 | Sin código y sin riesgo. Sin estos datos no se puede medir nada del plan. | Sí (D-22) | |
| 4 | IMP-002: Migas de pan en /contacto | SEO-T-001 | P3 | Una línea. Va en el mismo cambio que IMP-003 e IMP-009. | No | |
| 4 | IMP-003: Quitar el tipo inexistente `Psychologist` de las sedes | SEO-T-002 | P3 | Una línea. Va en el mismo cambio que IMP-002 e IMP-009. | No | |
| 4 | IMP-009: Ampliar `check-seo.mjs` para que detecte regresiones reales | SEO-T-009, SEO-S-002 | P3 | Con IMP-002 e IMP-003, un solo cambio que deja el gate protegiendo todo lo que viene. | No | |
| 5 | IMP-004: Impedir que Psicositas se publique vacía | SEO-T-008 | P3 | Evita el peor fallo posible de Psicositas con una guarda de pocas líneas. | No | |
| 6 | IMP-011: Imagen LCP de /psi-cositas sin `loading="lazy"` | SEO-T-005 | P3 | Un atributo en las primeras miniaturas. | No | |
| 7 | IMP-005: `lastmod` fiable o sin `lastmod` | SEO-T-003 | P3 | Cambio pequeño en el prerender, sin efecto visible. | No | |
| 8 | IMP-024: H1, titles y metas propuestos | SEO-S-012, SEO-S-014 | P3 | Textos ya propuestos en `15`; solo falta elegir. | Sí (D-15) | |
| 9 | IMP-025: /recursos sin «Próximamente» | SEO-S-010 | P3 | Si se elige `noindex` mientras tanto, es una línea. | Sí (D-19) | |

## Olas

| Ola | Objetivo | Tareas | Esfuerzo |
|---|---|---|---|
| 0. P0 | Problemas que impiden indexar o que ponen en riesgo a las personas usuarias. Se resuelven antes que todo lo demás. | Ninguna | — |
| 1. Base técnica y medición | Correcciones técnicas de esfuerzo S y la línea base de datos. Casi ninguna cambia lo que se ve. | IMP-001, IMP-002, IMP-003, IMP-004, IMP-005, IMP-006, IMP-007, IMP-008, IMP-010 | 9 S, 0 M, 0 L |
| 2. Quality gates | Que el build detecte las regresiones. Se detalla en la Sesión 4 del plan. | IMP-009 | 1 S, 0 M, 0 L |
| 3. Rendimiento y experiencia | LCP, imágenes, scripts de terceros, accesibilidad y el paquete técnico de Psicositas. | IMP-011, IMP-012, IMP-013, IMP-014, IMP-015 | 2 S, 2 M, 1 L |
| 4. Confianza (E-E-A-T y YMYL) | Ayuda en crisis, identificación, autoría, fuentes, privacidad y entidad. | IMP-016, IMP-017, IMP-018, IMP-019, IMP-020, IMP-021 | 3 S, 3 M, 0 L |
| 5. Contenido | Página en línea, servicios ampliados, titles, recursos, talleres, artículos y medición de eventos. | IMP-022, IMP-023, IMP-024, IMP-025, IMP-026, IMP-027, IMP-028, IMP-032 | 4 S, 2 M, 2 L |
| 6. SEO local y autoridad | Business Profile, directorios, reseñas, colaboraciones y la página condicional de idoneidad. | IMP-029, IMP-030, IMP-031, IMP-033, IMP-034 | 1 S, 3 M, 1 L |

## Todas las tareas

| ID | Ola | Tarea | Hallazgos | Prioridad | Esfuerzo | Riesgo | Depende de | Requiere aprobación de la profesional | Aprobado | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| IMP-001 | 1 | Verificar Search Console, enviar el sitemap y exportar los datos | SEO-S-001 | P2 | S | Muy bajo | D-22 | Sí | | Pendiente |
| IMP-002 | 1 | Migas de pan en /contacto | SEO-T-001 | P3 | S | Muy bajo | — | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-003 | 1 | Quitar el tipo inexistente `Psychologist` de las sedes | SEO-T-002 | P3 | S | Muy bajo | — | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-004 | 1 | Impedir que Psicositas se publique vacía | SEO-T-008 | P3 | S | Bajo | — | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-005 | 1 | `lastmod` fiable o sin `lastmod` | SEO-T-003 | P3 | S | Bajo | — | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-006 | 1 | Redirigir `/index` y `//sobre-mi`, y página 404 coherente | SEO-T-010, SEO-T-013 | P4 | S | Bajo | — | No | | Pendiente |
| IMP-007 | 1 | Sincronización programada fiable e higiene del workflow | SEO-T-007, SEO-T-018 | P3 | S | Bajo para el cron | — | No | | Pendiente |
| IMP-008 | 1 | Caché de un año para las miniaturas versionadas | SEO-T-012 | P4 | S | Bajo, mientras el nombre cambie con el contenido (IMP-015 lo mantiene) | — | No | | Pendiente |
| IMP-009 | 2 | Ampliar `check-seo.mjs` para que detecte regresiones reales | SEO-T-009, SEO-S-002 | P3 | S | Bajo | IMP-002, IMP-003 | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-010 | 1 | Línea base de medición sin código nuevo (opción A) | SEO-S-015 | P3 | S | Ninguno nuevo | IMP-001, D-18 | Sí | | Pendiente |
| IMP-011 | 3 | Imagen LCP de /psi-cositas sin `loading="lazy"` | SEO-T-005 | P3 | S | Bajo | — | No | | Implementado y desplegado en producción (120e09c, verificado el 2026-12-08) |
| IMP-012 | 3 | LCP móvil de la home: fuentes sin bloqueo e imágenes a su tamaño | SEO-T-006, SEO-T-014 | P3 | M | Medio | — | No | | Pendiente |
| IMP-013 | 3 | Mapas de /contacto sin 450 KB de JavaScript | SEO-T-015 | P4 | M | Bajo en lo técnico | — | Sí | | Pendiente |
| IMP-014 | 3 | Contraste de las etiquetas de sección en /contacto | SEO-T-017 | P4 | S | Bajo | — | Sí | | Pendiente |
| IMP-015 | 3 | Paquete técnico de Psicositas, en un solo cambio de URLs | SEO-T-004, SEO-T-011, SEO-T-016, SEO-T-019, SEO-S-011 | P3 | L | Medio | IMP-004, D-09 | Sí | | Pendiente |
| IMP-016 | 4 | Bloque de ayuda en crisis | SEO-S-002 | P1 | S | Bajo | D-13 | Sí | | Pendiente |
| IMP-017 | 4 | Identificación profesional completa (art. 43) | SEO-S-003 | P1 | S | Muy bajo | D-01, D-02 | Sí | | Pendiente |
| IMP-018 | 4 | Firma y fecha de revisión en servicios y artículos | SEO-S-004 | P2 | S | Bajo | IMP-017, D-14 | Sí | | Pendiente |
| IMP-019 | 4 | Fuentes y reescritura de las afirmaciones clínicas | SEO-S-004, SEO-S-018 | P2 | M | Bajo | D-14, D-21 | Sí | | Pendiente |
| IMP-020 | 4 | Política de privacidad y aviso legal completos | SEO-S-005 | P2 | M | Bajo en lo técnico | D-17 | Sí | | Pendiente |
| IMP-021 | 4 | `@graph` ampliado: Person identificable, ProfilePage, ContactPage y WebPage | SEO-S-013, SEO-S-003 | P3 | M | Bajo, con el gate ampliado | IMP-002, IMP-003, IMP-009, IMP-017, D-01, D-02, D-03, D-04, D-11 | No | | Pendiente |
| IMP-022 | 5 | Crear /terapia-en-linea | SEO-S-006 | P2 | M | Bajo | IMP-009, IMP-016, IMP-018, D-04, D-06, D-16 | Sí | | Borrador con noindex en producción, verificado el 2026-12-10 (`seguimiento/2026-12-10.md`). Para indexarlo espera revisión clínica, D-16 y 9 marcadores: `pr/contenido-terapia-en-linea.md` |
| IMP-023 | 5 | Ampliar los 6 servicios con información para decidir | SEO-S-007, SEO-S-017 | P2 | L | Bajo | IMP-016, IMP-018, IMP-019, IMP-022, D-03, D-05, D-06, D-07, D-14 | Sí | | Pendiente |
| IMP-024 | 5 | H1, titles y metas propuestos | SEO-S-012, SEO-S-014 | P3 | S | Bajo | D-15 | Sí | | Pendiente |
| IMP-025 | 5 | /recursos sin «Próximamente» | SEO-S-010 | P3 | S | Muy bajo | D-19 | Sí | | Pendiente |
| IMP-026 | 5 | Completar /talleres | SEO-S-020 | P4 | S | Muy bajo | IMP-024, D-20 | Sí | | Pendiente |
| IMP-027 | 5 | Artículos del calendario editorial | SEO-S-010, SEO-S-017 | P3 | L | Bajo en lo técnico | IMP-016, IMP-018, IMP-019, IMP-025, D-14, D-16 | Sí | | 5 de 5 artículos en producción con noindex, verificados el 2026-12-10 (`seguimiento/2026-12-10.md`): /recursos/limites-sin-culpa, /recursos/relacion-con-la-comida, /recursos/primera-sesion, /recursos/imagen-corporal-positiva y /recursos/ansiedad-cuando-pedir-ayuda. Para indexarlos esperan revisión clínica y marcadores: `pr/contenido-limites-sin-culpa.md`, `pr/contenido-relacion-con-la-comida.md`, `pr/contenido-primera-sesion.md`, `pr/contenido-imagen-corporal-positiva.md`, `pr/contenido-ansiedad-cuando-pedir-ayuda.md` |
| IMP-028 | 5 | Texto de Psicositas | SEO-S-011 | P3 | S | Muy bajo | D-09 | Sí | | Pendiente |
| IMP-029 | 6 | Business Profile y datos por sede en /contacto | SEO-S-009 | P2 | M | Medio si se crea una ficha que no cumple las directrices | IMP-017, D-01, D-05, D-10 | Sí | | Pendiente |
| IMP-030 | 6 | NAP idéntico y perfiles en directorios | SEO-S-008 | P2 | M | Bajo | IMP-017, IMP-029, D-01, D-02, D-11 | Sí | | Pendiente |
| IMP-031 | 6 | Política ética de reseñas | SEO-S-016 | P3 | S | Ético y reputacional si se piden sin validación | IMP-029, D-12 | Sí | | Pendiente |
| IMP-032 | 5 | Eventos de conversión sin datos personales (opción B) | SEO-S-015 | P3 | M | Bajo | IMP-010, IMP-020, D-18 | Sí | | Pendiente |
| IMP-033 | 6 | Colaboraciones y menciones legítimas | SEO-S-008, SEO-S-020 | P2 | L | Bajo, mientras se respeten las políticas de spam | IMP-026, IMP-030, D-11 | Sí | | Pendiente |
| IMP-034 | 6 | Página de evaluación de idoneidad mental, solo si se ofrece | SEO-S-019 | P4 | M | Bajo | IMP-018, D-08 | Sí | | Pendiente |

## Dependencias

Solo entre tareas; las decisiones están en `22`.

```mermaid
flowchart LR
  subgraph O1["Ola 1: Base técnica y medición"]
    IMP001["IMP-001"]
    IMP002["IMP-002"]
    IMP003["IMP-003"]
    IMP004["IMP-004"]
    IMP005["IMP-005"]
    IMP006["IMP-006"]
    IMP007["IMP-007"]
    IMP008["IMP-008"]
    IMP010["IMP-010"]
  end
  subgraph O2["Ola 2: Quality gates"]
    IMP009["IMP-009"]
  end
  subgraph O3["Ola 3: Rendimiento y experiencia"]
    IMP011["IMP-011"]
    IMP012["IMP-012"]
    IMP013["IMP-013"]
    IMP014["IMP-014"]
    IMP015["IMP-015"]
  end
  subgraph O4["Ola 4: Confianza (E-E-A-T y YMYL)"]
    IMP016["IMP-016"]
    IMP017["IMP-017"]
    IMP018["IMP-018"]
    IMP019["IMP-019"]
    IMP020["IMP-020"]
    IMP021["IMP-021"]
  end
  subgraph O5["Ola 5: Contenido"]
    IMP022["IMP-022"]
    IMP023["IMP-023"]
    IMP024["IMP-024"]
    IMP025["IMP-025"]
    IMP026["IMP-026"]
    IMP027["IMP-027"]
    IMP028["IMP-028"]
    IMP032["IMP-032"]
  end
  subgraph O6["Ola 6: SEO local y autoridad"]
    IMP029["IMP-029"]
    IMP030["IMP-030"]
    IMP031["IMP-031"]
    IMP033["IMP-033"]
    IMP034["IMP-034"]
  end
  IMP002 --> IMP009
  IMP003 --> IMP009
  IMP001 --> IMP010
  IMP004 --> IMP015
  IMP017 --> IMP018
  IMP002 --> IMP021
  IMP003 --> IMP021
  IMP009 --> IMP021
  IMP017 --> IMP021
  IMP009 --> IMP022
  IMP016 --> IMP022
  IMP018 --> IMP022
  IMP016 --> IMP023
  IMP018 --> IMP023
  IMP019 --> IMP023
  IMP022 --> IMP023
  IMP024 --> IMP026
  IMP016 --> IMP027
  IMP018 --> IMP027
  IMP019 --> IMP027
  IMP025 --> IMP027
  IMP017 --> IMP029
  IMP017 --> IMP030
  IMP029 --> IMP030
  IMP029 --> IMP031
  IMP010 --> IMP032
  IMP020 --> IMP032
  IMP026 --> IMP033
  IMP030 --> IMP033
  IMP018 --> IMP034
```

## Ola 0: P0

Problemas que impiden indexar o que ponen en riesgo a las personas usuarias. Se resuelven antes que todo lo demás.

**Sin tareas.** Ni la Sesión 1 (`03`) ni la Sesión 2 (`19`) encontraron un P0. Si aparece uno, se agrega aquí y se resuelve antes que el resto.

## Ola 1: Base técnica y medición

Correcciones técnicas de esfuerzo S y la línea base de datos. Casi ninguna cambia lo que se ve.

### IMP-001: Verificar Search Console, enviar el sitemap y exportar los datos

- **Hallazgos:** SEO-S-001 (prioridad P2).
- **Objetivo:** Tener datos reales de búsqueda e indexación. También habilita la inclusión del sitio en las funciones de IA y el informe de Enlaces.
- **Archivos:** Ninguno del repositorio: un registro TXT en el DNS de Squarespace; Exportaciones en `docs/seo-audit/inputs/gsc/`.
- **Depende de:** ninguna tarea; decisiones D-22.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo: un registro TXT no afecta al sitio.
- **Requiere aprobación de la profesional:** Sí. Acceso a la cuenta de Google y al DNS (D-22).
- **Criterios de aceptación:**
  - `nslookup -type=TXT psicomarcelazamora.com` muestra `google-site-verification=…`.
  - Las 7 exportaciones de `18-medicion.md` están en `inputs/gsc/`, y `gsc-notas.md` dice el tipo de propiedad, el estado del sitemap y si el sitio está incluido en las funciones de IA.

### IMP-002: Migas de pan en /contacto

- **Hallazgos:** SEO-T-001 (prioridad P3).
- **Objetivo:** Que `/contacto` publique su BreadcrumbList, como las páginas de servicio.
- **Archivos:** `src/pages/Contacto.jsx:85-90`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `npm run build && grep -o '"@type":"BreadcrumbList"' dist/contacto/index.html | wc -l` → `1`.
  - Los criterios de SEO-T-001 en `03`.

### IMP-003: Quitar el tipo inexistente `Psychologist` de las sedes

- **Hallazgos:** SEO-T-002 (prioridad P3).
- **Objetivo:** Que el JSON-LD de las 17 páginas use solo tipos de schema.org.
- **Archivos:** `src/data/seo.js:38`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo: `check-seo.mjs` sigue reconociendo las sedes.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `grep -c Psychologist src/data/seo.js` → `0`.
  - `scripts/schema-check.mjs` sin líneas «tipo desconocido».

### IMP-004: Impedir que Psicositas se publique vacía

- **Hallazgos:** SEO-T-008 (prioridad P3).
- **Objetivo:** Que un Drive sin imágenes o un push sin las variables de WIF no vacíen el catálogo publicado.
- **Archivos:** `scripts/sync-psi-cositas.mjs:54-55` y `:79-87`; `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:31,35,39`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. Se prueba con un `fetch` simulado, sin ejecutar el sync contra Drive.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - Con un `fetch` simulado que devuelve `{ files: [] }`, el sync termina con un código distinto de 0 y no modifica `public/psi-cositas-images/`.
  - Los demás criterios de SEO-T-008 en `03`.

### IMP-005: `lastmod` fiable o sin `lastmod`

- **Hallazgos:** SEO-T-003 (prioridad P3).
- **Objetivo:** Que el sitemap no declare como modificadas, en cada build, páginas que no cambiaron.
- **Archivos:** `scripts/prerender.mjs:49-53`; `scripts/check-seo.mjs:110`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `npm run build && grep -c '<lastmod>' dist/sitemap.xml` → `0`, o fechas distintas por ruta si se eligen fechas reales.
  - Dos builds en días distintos sin cambios de contenido dan el mismo `sha256sum dist/sitemap.xml`.

### IMP-006: Redirigir `/index` y `//sobre-mi`, y página 404 coherente

- **Hallazgos:** SEO-T-010, SEO-T-013 (prioridad P4).
- **Objetivo:** Que no haya variantes indexables de una página y que la 404 no declare un canonical ni responda 200 en `/404`.
- **Archivos:** `public/staticwebapp.config.json`; `scripts/prerender.mjs:16,22,25`; `src/hooks/usePageMeta.js:58-59`; `scripts/check-seo.mjs:20`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. En el preview hay que comprobar que `/` sigue respondiendo 200 y sin bucle.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://psicomarcelazamora.com/index` → `301 https://psicomarcelazamora.com/`.
  - `npm run build && grep -c 'rel="canonical"' dist/404.html` → `0`.

### IMP-007: Sincronización programada fiable e higiene del workflow

- **Hallazgos:** SEO-T-007, SEO-T-018 (prioridad P3).
- **Objetivo:** Que Psicositas se actualice cuando está previsto y que el workflow use acciones y versiones al día.
- **Archivos:** `.github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml:4-5,26,30-33`; `package.json` (`engines`).
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo para el cron. Medio si se elige un disparo externo, por el token nuevo.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `grep -cE 'checkout@v4|cache: npm' .github/workflows/azure-static-web-apps-witty-moss-0f5d2d410.yml` → `2`.
  - 24 h después, `gh run list --event schedule` muestra las ejecuciones esperadas (criterio de SEO-T-007 en `03`).

### IMP-008: Caché de un año para las miniaturas versionadas

- **Hallazgos:** SEO-T-012 (prioridad P4).
- **Objetivo:** Que las imágenes de Psicositas, que cambian de nombre cuando cambian, no se vuelvan a descargar cada 30 segundos.
- **Archivos:** `public/staticwebapp.config.json`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo, mientras el nombre cambie con el contenido (IMP-015 lo mantiene).
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `curl -sI https://psicomarcelazamora.com/psi-cositas-images/<archivo>-thumb.webp | grep -i cache-control` → `public, max-age=31536000, immutable`.

### IMP-010: Línea base de medición sin código nuevo (opción A)

- **Hallazgos:** SEO-S-015 (prioridad P3).
- **Objetivo:** Saber desde ya de dónde vienen los contactos, sin agregar scripts al sitio.
- **Archivos:** Ninguno del sitio: plantilla de respuesta de WhatsApp con «¿cómo nos encontraste?»; Informes en `docs/seo-audit/informes/AAAA-MM.md`.
- **Depende de:** IMP-001; decisiones D-18.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Ninguno nuevo. La atribución manual es imprecisa.
- **Requiere aprobación de la profesional:** Sí. Cambia cómo se responden los mensajes (D-18).
- **Criterios de aceptación:**
  - La plantilla de WhatsApp incluye «¿cómo nos encontraste?».
  - El primer informe mensual está en `docs/seo-audit/informes/`, con la línea base de Search Console.

## Ola 2: Quality gates

Que el build detecte las regresiones. Se detalla en la Sesión 4 del plan.

### IMP-009: Ampliar `check-seo.mjs` para que detecte regresiones reales

- **Hallazgos:** SEO-T-009, SEO-S-002 (prioridad P3).
- **Objetivo:** Que el build falle ante las mutaciones que hoy deja pasar y que proteja lo que agreguen las olas 4 y 5: bloque de crisis, firma, JSON-LD y ausencia de `[COMPLETAR`.
- **Archivos:** `scripts/check-seo.mjs:15-110`; Base: `docs/seo-audit/scripts/check-seo-propuesta.mjs`.
- **Depende de:** IMP-002, IMP-003.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. La lista cerrada de tipos obliga a ampliarla con cada JSON-LD nuevo, que es lo que se busca.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `npm run build && bash docs/seo-audit/scripts/check-seo-mutaciones.sh` → `base` en PASS y todas las demás en «FAIL (lo detecta)».
  - Con IMP-016 publicado, quitar el número de crisis de `/terapia-depresion` hace fallar el build.

## Ola 3: Rendimiento y experiencia

LCP, imágenes, scripts de terceros, accesibilidad y el paquete técnico de Psicositas.

### IMP-011: Imagen LCP de /psi-cositas sin `loading="lazy"`

- **Hallazgos:** SEO-T-005 (prioridad P3).
- **Objetivo:** Que la imagen más grande de `/psi-cositas` en móvil se cargue con prioridad.
- **Archivos:** `src/pages/PsiCositas.jsx:104-110`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo.
- **Requiere aprobación de la profesional:** No. No cambia lo que se ve.
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -o '<img[^>]*resourceCard__image[^>]*>' | head -1` → sin `loading="lazy"` y con `fetchpriority="high"`.

### IMP-012: LCP móvil de la home: fuentes sin bloqueo e imágenes a su tamaño

- **Hallazgos:** SEO-T-006, SEO-T-014 (prioridad P3).
- **Objetivo:** Bajar el LCP móvil de laboratorio de la home de 3,16 s a 2,5 s o menos, y dejar de servir imágenes sobredimensionadas.
- **Archivos:** `index.html:14-19`; `src/pages/Home.jsx:122`; `src/components/Header.jsx:44-47`; `src/styles/terms.css:7`; `src/pages/SobreMi.jsx:59-62`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Medio: el cambio de fuentes puede causar un salto de texto o un pequeño CLS. Hay que comparar capturas antes y después.
- **Requiere aprobación de la profesional:** No. No debe cambiar lo que se ve: se comprueba con capturas.
- **Criterios de aceptación:**
  - `scripts/lighthouse.mjs`: mediana de LCP móvil de `/` ≤ 2,5 s en `data/performance-baseline.json`.
  - `npm run build && find dist/assets -name '*.jpg' -size +200k` sin resultados.

### IMP-013: Mapas de /contacto sin 450 KB de JavaScript

- **Hallazgos:** SEO-T-015 (prioridad P4).
- **Objetivo:** Cargar los mapas solo cuando la persona los pide, o reemplazarlos por una imagen con enlace.
- **Archivos:** `src/pages/Contacto.jsx:175` y `:216-222`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo en lo técnico.
- **Requiere aprobación de la profesional:** Sí. De diseño: cambia cómo se ven los mapas (AGENTS.md).
- **Criterios de aceptación:**
  - Lighthouse móvil en `/contacto`: menos de 250 KB de JS transferido (`transferBytesByType.Script`).

### IMP-014: Contraste de las etiquetas de sección en /contacto

- **Hallazgos:** SEO-T-017 (prioridad P4).
- **Objetivo:** Llegar al contraste de 4,5:1 que pide WCAG 1.4.3.
- **Archivos:** `src/styles/contacto.css:369-376`.
- **Depende de:** ninguna tarea.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo: un cambio de color leve.
- **Requiere aprobación de la profesional:** Sí. De diseño: cambia un color (AGENTS.md).
- **Criterios de aceptación:**
  - `scripts/mobile-a11y.mjs` → `/contacto: axe sin violaciones`.

### IMP-015: Paquete técnico de Psicositas, en un solo cambio de URLs

- **Hallazgos:** SEO-T-004, SEO-T-011, SEO-T-016, SEO-T-019, SEO-S-011 (prioridad P3).
- **Objetivo:** Que las URLs de imagen cambien una sola vez: sin IDs de Drive, con nombres que solo cambian con el contenido, `alt` descriptivos con tamaño y, si D-09 lo decide, paginación rastreable.
- **Archivos:** `src/pages/PsiCositas.jsx:21-52` y `:104-110`; `scripts/prerender.mjs:16`; `scripts/sync-psi-cositas.mjs:25,51,59-60,69-75,84-85`.
- **Depende de:** IMP-004; decisiones D-09.
- **Esfuerzo:** L (>1 día).
- **Riesgo:** Medio: todas las URLs de imagen cambian una vez, y los enlaces `?pagina=N` ya publicados deben seguir funcionando.
- **Requiere aprobación de la profesional:** Sí. D-09 decide si la galería se indexa y cómo se describe.
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -oE 'psi-cositas-images/[A-Za-z0-9_-]{25,}-[0-9]+' | wc -l` → `0`.
  - `curl -s https://psicomarcelazamora.com/psi-cositas | grep -c 'alt="Abrir foto de Psicositas'` → `0`.
  - Los criterios de SEO-T-004 y SEO-T-019 en `03`, según lo que decida D-09.

## Ola 4: Confianza (E-E-A-T y YMYL)

Ayuda en crisis, identificación, autoría, fuentes, privacidad y entidad.

### IMP-016: Bloque de ayuda en crisis

- **Hallazgos:** SEO-S-002 (prioridad P1).
- **Objetivo:** Que nadie llegue a una página que nombra el riesgo sin saber adónde pedir ayuda.
- **Archivos:** `src/data/content.js` (texto del bloque, junto a la línea 495); `src/components/ServiceDetailPage.jsx`; `src/pages/AvisoLegal.jsx:22-26`; `src/components/Footer.jsx`.
- **Depende de:** ninguna tarea; decisiones D-13.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. Cambia el footer, y el número hay que revisarlo una vez al año.
- **Requiere aprobación de la profesional:** Sí. Texto, ubicación y diseño del footer (D-13).
- **Criterios de aceptación:**
  - El número se reverificó con el CPPCR la semana de la publicación; la fecha queda en el mensaje del commit.
  - `curl -s https://psicomarcelazamora.com/terapia-depresion | grep -c '800-2737869'` → `1` o más, y lo mismo con `9-1-1`.
  - `grep -L 'Ayuda en crisis' dist/index.html dist/*/index.html` no devuelve nada (con el texto que se apruebe).

### IMP-017: Identificación profesional completa (art. 43)

- **Hallazgos:** SEO-S-003 (prioridad P1).
- **Objetivo:** Que Sobre mí identifique a la profesional sin ambigüedad: el nombre aprobado y el código con el nombre del Colegio de Profesionales en Psicología de Costa Rica.
- **Archivos:** `src/data/content.js:212`; `src/pages/SobreMi.jsx:134-147`.
- **Depende de:** ninguna tarea; decisiones D-01, D-02.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo.
- **Requiere aprobación de la profesional:** Sí. Nombre y datos de colegiatura (D-01 y D-02).
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/sobre-mi | grep -c 'Colegio de Profesionales en Psicología'` → `1` o más.
  - El nombre publicado en Sobre mí es el aprobado en D-01.

### IMP-018: Firma y fecha de revisión en servicios y artículos

- **Hallazgos:** SEO-S-004 (prioridad P2).
- **Objetivo:** Que cada contenido clínico diga quién lo escribió, con enlace a Sobre mí, y cuándo se revisó.
- **Archivos:** `src/components/ServiceDetailPage.jsx`; `src/data/content.js` (fecha de revisión por servicio).
- **Depende de:** IMP-017; decisiones D-14.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. La fecha se mantiene a mano: no es la del build.
- **Requiere aprobación de la profesional:** Sí. Formato de la firma (D-14).
- **Criterios de aceptación:**
  - `grep -L 'Última revisión' dist/terapia-{ansiedad,depresion,trauma}/index.html dist/imagen-corporal-conducta-alimentaria/index.html dist/autocuidado-limites-autoestima/index.html dist/estres-perfeccionismo/index.html` no devuelve nada.
  - Dos builds en días distintos muestran la misma fecha de revisión.

### IMP-019: Fuentes y reescritura de las afirmaciones clínicas

- **Hallazgos:** SEO-S-004, SEO-S-018 (prioridad P2).
- **Objetivo:** Que cada afirmación clínica tenga una fuente verificable o una redacción sin promesas, y que Sobre mí explique sus enfoques (Brainspotting y Terapia Breve Estratégica) y los años de su formación y experiencia.
- **Archivos:** `src/data/content.js` (las líneas de la tabla de `12`, sección 4, y `:147,213-215`); `src/pages/SobreMi.jsx:134-147`.
- **Depende de:** ninguna tarea; decisiones D-14, D-21.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo. Requiere la revisión clínica de la profesional.
- **Requiere aprobación de la profesional:** Sí. Cada reescritura y cada fuente (D-14), y los años (D-21).
- **Criterios de aceptación:**
  - Las filas 2 a 9, 14 y 15 de la tabla de `12` quedan resueltas, con su fuente o su texto nuevo.
  - Cada fuente citada responde 200 (agregada a `scripts/referencias-s2.sh`).
  - Sobre mí y `/terapia-trauma` no aplican «eficaz», «comprobado» ni «basado en evidencia» a Brainspotting sin una fuente.

### IMP-020: Política de privacidad y aviso legal completos

- **Hallazgos:** SEO-S-005 (prioridad P2).
- **Objetivo:** Que la persona sepa quién trata sus datos, qué terceros intervienen y cómo ejercer sus derechos.
- **Archivos:** `src/pages/LegalPrivacidad.jsx:17-25`; `src/data/content.js:137`; `src/pages/AvisoLegal.jsx`.
- **Depende de:** ninguna tarea; decisiones D-17.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo en lo técnico. El contenido lo valida una persona con formación legal.
- **Requiere aprobación de la profesional:** Sí. Con revisión legal (D-17).
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/politica-de-privacidad | grep -o -i -E 'responsable|derechos|terceros' | sort -fu | wc -l` → `3`.
  - D-17 cerrada en `22`, con constancia de la revisión legal.

### IMP-021: `@graph` ampliado: Person identificable, ProfilePage, ContactPage y WebPage

- **Hallazgos:** SEO-S-013, SEO-S-003 (prioridad P3).
- **Objetivo:** Implementar las plantillas de `14`, conservando los `@id` actuales.
- **Archivos:** `src/data/seo.js`; `src/pages/SobreMi.jsx`; `src/pages/Contacto.jsx`; `src/components/ServiceDetailPage.jsx`; `scripts/check-seo.mjs` (tipos permitidos).
- **Depende de:** IMP-002, IMP-003, IMP-009, IMP-017; decisiones D-01, D-02, D-03, D-04, D-11.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo, con el gate ampliado.
- **Requiere aprobación de la profesional:** No. La estructura no; los datos nuevos salen de decisiones ya aprobadas. Se omite todo campo marcado `[COMPLETAR]`.
- **Criterios de aceptación:**
  - Con el render regenerado, `scripts/schema-check.mjs` termina sin errores.
  - `grep -l 'COMPLETAR' dist/index.html dist/*/index.html` no devuelve nada.
  - Tras el deploy, la prueba de resultados enriquecidos de Google no da errores en `/`, `/sobre-mi`, `/terapia-ansiedad` y `/contacto`.

## Ola 5: Contenido

Página en línea, servicios ampliados, titles, recursos, talleres, artículos y medición de eventos.

### IMP-022: Crear /terapia-en-linea

- **Hallazgos:** SEO-S-006 (prioridad P2).
- **Objetivo:** Una página que responda a las búsquedas de terapia en línea, con la especificación de `15`.
- **Archivos:** `src/pages/` (página nueva); `src/App.jsx`; `src/data/seo.js:12` (`SITE_PATHS`); `src/data/content.js`.
- **Depende de:** IMP-009, IMP-016, IMP-018; decisiones D-04, D-06, D-16.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo: una ruta nueva que `check-seo.mjs` cubre.
- **Requiere aprobación de la profesional:** Sí. Validación ética del art. 44 y plataforma (D-16).
- **Criterios de aceptación:**
  - `curl -sI https://psicomarcelazamora.com/terapia-en-linea` → `200`; la URL está en el sitemap y se autocanonicaliza.
  - `grep -l 'href="/terapia-en-linea"' dist/index.html dist/*/index.html | wc -l` → `9` o más.

### IMP-023: Ampliar los 6 servicios con información para decidir

- **Hallazgos:** SEO-S-007, SEO-S-017 (prioridad P2).
- **Objetivo:** Que cada servicio diga cómo empieza el proceso, la modalidad, la duración y qué hacer en una crisis, con fuentes y firma. Uno o dos por mes, empezando por imagen corporal.
- **Archivos:** `src/data/content.js` (servicios); `src/components/ServiceDetailPage.jsx`.
- **Depende de:** IMP-016, IMP-018, IMP-019, IMP-022; decisiones D-03, D-05, D-06, D-07, D-14.
- **Esfuerzo:** L (>1 día).
- **Riesgo:** Bajo. Requiere la revisión clínica de cada servicio.
- **Requiere aprobación de la profesional:** Sí. Texto de cada servicio.
- **Criterios de aceptación:**
  - `grep -L 'href="/terapia-en-linea"' dist/terapia-{ansiedad,depresion,trauma}/index.html dist/imagen-corporal-conducta-alimentaria/index.html dist/autocuidado-limites-autoestima/index.html dist/estres-perfeccionismo/index.html` no devuelve nada.
  - Cada servicio ampliado figura en el informe mensual, con las impresiones de su cluster frente a la línea base.

### IMP-024: H1, titles y metas propuestos

- **Hallazgos:** SEO-S-012, SEO-S-014 (prioridad P3).
- **Objetivo:** H1 descriptivos en la home y en Sobre mí, titles concretos en recursos, talleres y Psicositas, y el FAQ completo solo en `/contacto`.
- **Archivos:** `src/pages/Home.jsx:89,100`; `src/data/content.js:145`; `src/pages/Recursos.jsx:100-101,110`; `src/pages/PsiCositas.jsx:49-50`; `src/pages/Talleres.jsx:34-35,44`; `src/components/FAQ.jsx`.
- **Depende de:** ninguna tarea; decisiones D-15.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Bajo. El H1 de la home es un cambio visual.
- **Requiere aprobación de la profesional:** Sí. Textos y diseño del H1 (D-15).
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/ | grep -o '<h1[^>]*>[^<]*'` contiene «sicóloga», y lo mismo en `/sobre-mi`.
  - `grep -o '<title>[^<]*' dist/index.html dist/*/index.html | grep -i 'bienestar emocional'` solo devuelve `dist/recursos/index.html`.

### IMP-025: /recursos sin «Próximamente»

- **Hallazgos:** SEO-S-010 (prioridad P3).
- **Objetivo:** Que `/recursos` enlace contenido real o quede fuera del índice hasta tenerlo.
- **Archivos:** `src/pages/Recursos.jsx:10-59`; `src/data/content.js:130-133`.
- **Depende de:** ninguna tarea; decisiones D-19.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo.
- **Requiere aprobación de la profesional:** Sí. Publicar o sacar del índice (D-19).
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/recursos | grep -c 'Próximamente'` → `0`, o la página lleva `noindex` y sale del sitemap.

### IMP-026: Completar /talleres

- **Hallazgos:** SEO-S-020 (prioridad P4).
- **Objetivo:** Que cada taller diga para quién es, qué incluye, cómo se adapta a una empresa y cómo se pide, con enlaces a su servicio.
- **Archivos:** `src/pages/Talleres.jsx:10-25,34-35,44`.
- **Depende de:** IMP-024; decisiones D-20.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo.
- **Requiere aprobación de la profesional:** Sí. Detalles de los talleres (D-20).
- **Criterios de aceptación:**
  - `/talleres` enlaza a `/autocuidado-limites-autoestima` y a `/imagen-corporal-conducta-alimentaria`, y su title es el de `15`.

### IMP-027: Artículos del calendario editorial

- **Hallazgos:** SEO-S-010, SEO-S-017 (prioridad P3).
- **Objetivo:** Publicar los artículos especificados en `15`, a un ritmo de uno o dos por mes, con experiencia propia y fuentes.
- **Archivos:** `src/pages/` y `src/App.jsx` (rutas `/recursos/...`); `src/data/seo.js:12` (`SITE_PATHS`); `src/data/content.js` o un archivo de datos de artículos.
- **Depende de:** IMP-016, IMP-018, IMP-019, IMP-025; decisiones D-14, D-16.
- **Esfuerzo:** L (>1 día).
- **Riesgo:** Bajo en lo técnico. Revisión clínica y fuentes por artículo; nunca publicación masiva (políticas de spam).
- **Requiere aprobación de la profesional:** Sí. Cada artículo.
- **Criterios de aceptación:**
  - Cada artículo tiene firma, fecha y fuentes que responden 200, y el bloque de crisis si trata riesgo.
  - Cada artículo está en el sitemap, es indexable y lo enlazan `/recursos` y su servicio.

### IMP-028: Texto de Psicositas

- **Hallazgos:** SEO-S-011 (prioridad P3).
- **Objetivo:** Explicar qué son los materiales, quién los hace y cómo se piden, con un title concreto.
- **Archivos:** `src/pages/PsiCositas.jsx:49-62`.
- **Depende de:** ninguna tarea; decisiones D-09.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Muy bajo. Conviene publicarlo junto con IMP-015.
- **Requiere aprobación de la profesional:** Sí. Qué son y el art. 45 (D-09).
- **Criterios de aceptación:**
  - `/psi-cositas` tiene al menos un párrafo introductorio y un title sin «bienestar emocional», o lleva `noindex`.

### IMP-032: Eventos de conversión sin datos personales (opción B)

- **Hallazgos:** SEO-S-015 (prioridad P3).
- **Objetivo:** Saber qué páginas generan contactos con los 4 eventos de `18`, sin cookies ni datos personales o de salud.
- **Archivos:** `index.html` (script de la herramienta elegida); Enlaces de WhatsApp, agenda, teléfono y mapas en `src/components/Header.jsx`, `Footer.jsx` y `ServiceDetailPage.jsx`, y en `src/pages/Contacto.jsx` y `Talleres.jsx`.
- **Depende de:** IMP-010, IMP-020; decisiones D-18.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo. Suma un script de terceros: hay que medir LCP e INP antes y después.
- **Requiere aprobación de la profesional:** Sí. Herramienta y política de privacidad (D-18).
- **Criterios de aceptación:**
  - Los 4 eventos de `18` se registran sin parámetros fuera de los de su tabla, y ninguno se dispara en los enlaces de crisis.
  - La mediana de LCP móvil de la home no empeora frente a la medición anterior en `data/performance-baseline.json`.

## Ola 6: SEO local y autoridad

Business Profile, directorios, reseñas, colaboraciones y la página condicional de idoneidad.

### IMP-029: Business Profile y datos por sede en /contacto

- **Hallazgos:** SEO-S-009 (prioridad P2).
- **Objetivo:** Una ficha por sede que cumpla las directrices, o ninguna, y `/contacto` con anclas y datos reales por sede.
- **Archivos:** `src/pages/Contacto.jsx:168` (un `id` por sede); `src/data/content.js:19-56`; Business Profile (fuera del repositorio).
- **Depende de:** IMP-017; decisiones D-01, D-05, D-10.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Medio si se crea una ficha que no cumple las directrices: puede suspenderse.
- **Requiere aprobación de la profesional:** Sí. Elegibilidad de cada sede y datos (D-10 y D-05).
- **Criterios de aceptación:**
  - D-10 resuelta por escrito, con las tres condiciones confirmadas o descartadas por sede.
  - `curl -s https://psicomarcelazamora.com/contacto | grep -c 'id="heredia"'` → `1`, y lo mismo con `san-jose`.

### IMP-030: NAP idéntico y perfiles en directorios

- **Hallazgos:** SEO-S-008 (prioridad P2).
- **Objetivo:** Estar en los directorios donde hoy se decide la búsqueda, con los mismos datos que el sitio.
- **Archivos:** Fuera del repositorio: perfiles en los directorios elegidos; `inputs/negocio.md` (registro de perfiles); `src/data/content.js:60-63` (`SOCIAL_PROFILES`, que alimenta `sameAs`).
- **Depende de:** IMP-017, IMP-029; decisiones D-01, D-02, D-11.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo. Algunos directorios cobran: es una decisión de negocio.
- **Requiere aprobación de la profesional:** Sí. Qué directorios y qué datos (D-11).
- **Criterios de aceptación:**
  - Cada perfil está en `inputs/negocio.md` con su URL y el mismo NAP que el sitio.
  - La Person del JSON-LD incluye esos perfiles en `sameAs`.

### IMP-031: Política ética de reseñas

- **Hallazgos:** SEO-S-016 (prioridad P3).
- **Objetivo:** Decidir con la Fiscalía del CPPCR si se piden reseñas y cómo, y responderlas sin confirmar la relación terapéutica.
- **Archivos:** Ninguno del sitio: la respuesta de la Fiscalía se registra en `inputs/negocio.md`.
- **Depende de:** IMP-029; decisiones D-12.
- **Esfuerzo:** S (<1 h).
- **Riesgo:** Ético y reputacional si se piden sin validación.
- **Requiere aprobación de la profesional:** Sí. Consulta a la Fiscalía (D-12).
- **Criterios de aceptación:**
  - D-12 resuelta por escrito en `22`.
  - `grep -l -E 'aggregateRating|"Review"' dist/index.html dist/*/index.html` no devuelve nada.

### IMP-033: Colaboraciones y menciones legítimas

- **Hallazgos:** SEO-S-008, SEO-S-020 (prioridad P2).
- **Objetivo:** Menciones y enlaces que nacen de relaciones reales (formación, coworkings, talleres y divulgación), sin compra ni intercambio de enlaces.
- **Archivos:** Fuera del repositorio; registro en `inputs/negocio.md`.
- **Depende de:** IMP-026, IMP-030; decisiones D-11.
- **Esfuerzo:** L (>1 día).
- **Riesgo:** Bajo, mientras se respeten las políticas de spam.
- **Requiere aprobación de la profesional:** Sí. Cada colaboración.
- **Criterios de aceptación:**
  - Cada mención o enlace está registrado con su URL y la relación real que lo originó.
  - El informe trimestral de Enlaces de Search Console (`18`) lo refleja.

### IMP-034: Página de evaluación de idoneidad mental, solo si se ofrece

- **Hallazgos:** SEO-S-019 (prioridad P4).
- **Objetivo:** Si es un servicio, explicar el proceso, los requisitos y cómo solicitarla. Si no, no se crea.
- **Archivos:** `src/pages/` (página nueva); `src/App.jsx`; `src/data/seo.js:12` (`SITE_PATHS`); `src/data/content.js:219-220`.
- **Depende de:** IMP-018; decisiones D-08.
- **Esfuerzo:** M (<1 día).
- **Riesgo:** Bajo.
- **Requiere aprobación de la profesional:** Sí. Si se ofrece y en qué condiciones (D-08).
- **Criterios de aceptación:**
  - D-08 resuelta. Si se ofrece, la página responde 200, es indexable y está en el sitemap; si no, no existe.
