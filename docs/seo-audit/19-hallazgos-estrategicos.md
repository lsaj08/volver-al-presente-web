# 19 — Hallazgos estratégicos

> Generado por `scripts/findings-estrategicos.mjs` (Sesión 2, 2026-12-03). Para cambiar un hallazgo, edita ese script y vuelve a ejecutarlo: `node docs/seo-audit/scripts/findings-estrategicos.mjs`. El mismo contenido está en `data/findings-estrategicos.json`.

Severidad: **P0** riesgo grave para las personas usuarias o de sanción · **P1** alto impacto en la confianza (YMYL) o en las búsquedas prioritarias · **P2** mejora significativa · **P3** incremental · **P4** oportunidad.

**Formato.** Es el mismo de `03-hallazgos-tecnicos.md`, con tres diferencias:

- «Ubicación» (URL o sección) reemplaza a «Archivos y líneas», aunque la evidencia cita archivo y línea cuando existen.
- Cada hallazgo dice si **requiere aprobación de la profesional**.
- Cada hallazgo dice cómo se clasifica su recomendación principal.

**Orden.** Los IDs siguen el orden en que se trataron los temas (E1 a E10), no la severidad. La tabla de resumen está ordenada por severidad.

**No hay problemas técnicos nuevos.** Esta sesión no detectó ninguno, así que no hay hallazgos `SEO-T-1xx`.

## Resumen

| Severidad | Hallazgos |
|---|---|
| P0 | 0 |
| P1 | 2 |
| P2 | 7 |
| P3 | 7 |
| P4 | 4 |
| **Total** | **20** |

| ID | Severidad | Categoría | Título | Esfuerzo | Aprobación | Tareas |
|---|---|---|---|---|---|---|
| SEO-S-002 | P1 | E-E-A-T/YMYL | La página de depresión menciona la ideación suicida sin decir adónde pedir ayuda, y el sitio no tiene línea de crisis | S (<1 h) | Sí | IMP-016, IMP-009 |
| SEO-S-003 | P1 | E-E-A-T/YMYL | La identificación profesional está incompleta (art. 43 del Código de Ética) y la entidad «Marcela Zamora» es ambigua | S (<1 h) | Sí | IMP-017, IMP-021 |
| SEO-S-001 | P2 | Medición | No hay datos de Search Console ni evidencia de que la propiedad esté verificada | S (<1 h) | Sí | IMP-001 |
| SEO-S-004 | P2 | E-E-A-T/YMYL | Los servicios no tienen firma, fecha ni fuentes, y 9 afirmaciones clínicas necesitan fuente o una redacción sin promesas | M (<1 día) | Sí | IMP-018, IMP-019 |
| SEO-S-005 | P2 | E-E-A-T/YMYL | La política de privacidad tiene 70 palabras: no nombra a la persona responsable ni a varios terceros, y no menciona el derecho de acceso | M (<1 día) | Sí | IMP-020 |
| SEO-S-006 | P2 | Contenido | No hay página de terapia en línea, la única modalidad con alcance nacional | M (<1 día) | Sí | IMP-022 |
| SEO-S-007 | P2 | Contenido | Las páginas de servicio son cortas (256 a 300 palabras) y les falta información para decidir | L (>1 día) | Sí | IMP-023 |
| SEO-S-008 | P2 | Autoridad externa | Sin presencia en los directorios que dominan las búsquedas para contratar, y con el perfil de Huli perdido | M (<1 día) | Sí | IMP-030, IMP-033 |
| SEO-S-009 | P2 | SEO local | Business Profile desconocido: la elegibilidad de las sedes en coworking depende de tres condiciones sin confirmar | M (<1 día) | Sí | IMP-029 |
| SEO-S-010 | P3 | Contenido | /recursos es indexable y anuncia 6 recursos «próximamente» que no existen | S (<1 h) | Sí | IMP-025, IMP-027 |
| SEO-S-011 | P3 | Contenido | Psicositas: marca sin demanda, casi sin texto propio y con el art. 45 del Código de Ética por confirmar | M (<1 día) | Sí | IMP-028, IMP-015 |
| SEO-S-012 | P3 | On-page | Los H1 de la home y de Sobre mí no dicen qué es la página ni quién es la profesional | S (<1 h) | Sí | IMP-024 |
| SEO-S-013 | P3 | Datos estructurados | El @graph no identifica a la profesional: la Person no tiene código ni colegio, no hay ProfilePage y las sedes usan un tipo inexistente | M (<1 día) | No | IMP-021 |
| SEO-S-014 | P3 | On-page | Canibalización leve: «bienestar emocional» en tres títulos y el mismo FAQ en la home y en contacto | S (<1 h) | Sí | IMP-024 |
| SEO-S-015 | P3 | Medición | No se mide ninguna conversión: no se sabe qué página genera contactos | S (<1 h) | Sí | IMP-010, IMP-032 |
| SEO-S-016 | P3 | SEO local | No hay una política ética de reseñas, y las de Huli se perdieron | S (<1 h) | Sí | IMP-031 |
| SEO-S-017 | P4 | Contenido | Oportunidad: imagen corporal y relación con la comida tiene poca competencia para contratar | L (>1 día) | Sí | IMP-023, IMP-027 |
| SEO-S-018 | P4 | Contenido | Oportunidad: Brainspotting y Terapia Breve Estratégica son diferenciadores, siempre sin afirmaciones de eficacia | S (<1 h) | Sí | IMP-019 |
| SEO-S-019 | P4 | Contenido | Oportunidad condicional: evaluación de idoneidad mental, si se ofrece como servicio | M (<1 día) | Sí | IMP-034 |
| SEO-S-020 | P4 | Contenido | Talleres: página de 138 palabras, sin desarrollar la oferta para equipos y empresas | S (<1 h) | Sí | IMP-026, IMP-033 |

## Registro

### SEO-S-001 — No hay datos de Search Console ni evidencia de que la propiedad esté verificada
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Medición
- **Evidencia:**
  - `inputs/gsc/` solo contiene `gsc-notas.md`, sin cifras; faltan las 7 exportaciones.
  - `gsc-notas.md`: no hay registro TXT `google-site-verification` en el DNS, ni meta de verificación, ni archivo `google*.html`.
- **URLs afectadas:** Todo el sitio
- **Ubicación (URL o sección):**
  - Search Console (propiedad `psicomarcelazamora.com`)
  - DNS en Squarespace
- **Comportamiento actual:** No se conocen las consultas, las impresiones, el estado de indexación ni los Core Web Vitals de campo. Toda la priorización de esta sesión es cualitativa.
- **Comportamiento esperado:** La propiedad de dominio está verificada, el sitemap enviado y se exportan los datos cada mes.
- **Causa raíz:** La propiedad no se verificó, o se verificó con un método que no se ve desde fuera y nadie tiene el acceso a mano.
- **Impacto SEO:** No impide indexar, pero sin datos no se puede medir nada de este plan ni repriorizar las keywords. Además, sin Search Console no se puede incluir el sitio en «Search generative AI features», requisito para aparecer en las funciones de IA.
- **Recomendación:** Verificar la propiedad de dominio con un registro TXT en el DNS de Squarespace, enviar `https://psicomarcelazamora.com/sitemap.xml` y hacer las exportaciones de la lista al final de `18-medicion.md`.
- **Clasificación:** Recomendación oficial
- **Alternativas:** Una propiedad de prefijo de URL verificada con una meta etiqueta. Requiere un cambio en el código y no cubre otras variantes del dominio.
- **Riesgo de implementación:** Muy bajo: un registro TXT no afecta al sitio.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - `nslookup -type=TXT psicomarcelazamora.com` muestra un valor `google-site-verification=…`, o hay una captura de la propiedad verificada en `inputs/gsc/`.
  - Las 7 exportaciones de `18-medicion.md` están en `inputs/gsc/` y `gsc-notas.md` ya no dice «Desconocido» en verificación y sitemaps.
- **Tareas del roadmap:** IMP-001
- **Dónde se analiza:** `18-medicion.md`
- **Referencia oficial:**
  - https://support.google.com/webmasters/answer/9008080?hl=en
  - https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

### SEO-S-002 — La página de depresión menciona la ideación suicida sin decir adónde pedir ayuda, y el sitio no tiene línea de crisis
- **Severidad:** P1
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** E-E-A-T/YMYL
- **Evidencia:**
  - `src/data/content.js:495`: «Alerta: ideas de no valer o de no querer vivir.», en la lista «¿Es para vos?» de `/terapia-depresion`.
  - `src/pages/AvisoLegal.jsx:22-26`: recomienda atención inmediata «por los canales de salud correspondientes», sin ningún número.
  - `evidence/sesion-2/lineas-crisis.txt`: 9-1-1 y la línea Aquí Estoy del CPPCR (800-2737869), según el directorio de la UCR de mayo de 2026.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/terapia-depresion
  - https://psicomarcelazamora.com/terapia-trauma
  - https://psicomarcelazamora.com/terapia-ansiedad
  - https://psicomarcelazamora.com/aviso-legal
- **Ubicación (URL o sección):**
  - `/terapia-depresion`, sección «¿Es para vos?»
  - Aviso legal
  - Footer de todo el sitio
- **Comportamiento actual:** Una persona en riesgo puede llegar a la página que nombra su situación y no encontrar ningún recurso de ayuda inmediata. El único canal visible es WhatsApp, que no es un canal de emergencia.
- **Comportamiento esperado:** Un bloque breve con el 9-1-1 y la línea Aquí Estoy (con su horario) junto a la señal de alerta, en las páginas de trauma y ansiedad, en el aviso legal y como enlace en el footer.
- **Causa raíz:** El contenido clínico del Word se publicó sin una revisión de seguridad que agregara los recursos de crisis.
- **Impacto SEO:** Ante todo es un riesgo para las personas usuarias. En términos de búsqueda, es la señal de confianza más visible que le falta a una página YMYL: Google pide más confianza en los temas que afectan la salud.
- **Recomendación:** Publicar el bloque propuesto en `12-eeat-ymyl.md`, sección 6, aprobado por la profesional (D-13), y reverificar el número con el CPPCR antes de publicarlo. Sin describir métodos ni usar lenguaje sensacionalista, como pide la guía de la OMS.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Si se prefiere no cambiar el footer, un enlace «Ayuda en crisis» dentro de cada servicio. El bloque en `/terapia-depresion` no tiene alternativa.
- **Riesgo de implementación:** Bajo. Cambia el diseño del footer y de una sección: requiere aprobación de diseño (AGENTS.md). Hay que revisar el número una vez al año.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/terapia-depresion | grep -c '800-2737869'` → `1` o más, y lo mismo con `9-1-1`.
  - El footer de todas las páginas enlaza a la ayuda en crisis: `grep -L 'Ayuda en crisis' dist/index.html dist/*/index.html` no devuelve nada (con el texto que se apruebe en D-13).
  - `check-seo.mjs` falla si `/terapia-depresion` no contiene el número (IMP-009).
- **Tareas del roadmap:** IMP-016, IMP-009
- **Dónde se analiza:** `12-eeat-ymyl.md`, sección 6
- **Referencia oficial:**
  - https://www.who.int/publications/i/item/9789240076846
  - https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-003 — La identificación profesional está incompleta (art. 43 del Código de Ética) y la entidad «Marcela Zamora» es ambigua
- **Severidad:** P1
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** E-E-A-T/YMYL
- **Evidencia:**
  - `src/data/content.js:212`: «Código 10195», sin decir de qué colegio. El nombre publicado es «Marcela Zamora», sin apellido completo.
  - `evidence/sesion-2/codigo-etica-cppcr.txt`, art. 43: la publicidad de servicios debe indicar el nombre completo, el código profesional y el grado o la especialidad inscrita.
  - `evidence/sesion-2/serp-observaciones.md`: el sitio no aparece ni buscando la marca ni el dominio. Buscando el nombre con «psicóloga», el único resultado que coincide es el perfil de Huli; el resto son psicólogas de Chile y Colombia que comparten el nombre o el apellido. Con el nombre completo aparece una documentalista homónima con página en Wikipedia.
  - `evidence/sesion-2/huli-perfil.txt`: el único perfil externo que coincidía (Huli) responde 301.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/sobre-mi
  - https://psicomarcelazamora.com/
- **Ubicación (URL o sección):**
  - `/sobre-mi`, «Formación y habilitaciones»
  - JSON-LD Person `#marcela-zamora`
- **Comportamiento actual:** Ni una persona ni Google pueden confirmar desde el sitio que es una psicóloga colegiada en el CPPCR, ni distinguirla de sus homónimas.
- **Comportamiento esperado:** El nombre completo aprobado, «código 10195 del Colegio de Profesionales en Psicología de Costa Rica» visible en Sobre mí, y los mismos datos en el JSON-LD (`identifier` y `memberOf`) y en los perfiles externos.
- **Causa raíz:** El Word no incluye estos datos y el sitio los publicó tal cual.
- **Impacto SEO:** Confianza en un tema YMYL y desambiguación de la entidad. También es una obligación deontológica, no solo de SEO.
- **Recomendación:** Con D-01 y D-02 resueltos, actualizar `content.js:212` y la Person del JSON-LD (`14-datos-estructurados-y-entidades.md`). Si el CPPCR tiene consulta de colegiados en línea, enlazarla.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Si la profesional no quiere publicar los dos apellidos, al menos el código con el nombre del Colegio; el art. 43 sigue pidiendo el nombre completo.
- **Riesgo de implementación:** Muy bajo.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - `curl -s https://psicomarcelazamora.com/sobre-mi | grep -c 'Colegio de Profesionales en Psicología'` → `1` o más.
  - El JSON-LD de la home tiene `"membershipNumber":"10195"` y el `name` aprobado en la Person.
- **Tareas del roadmap:** IMP-017, IMP-021
- **Dónde se analiza:** `12-eeat-ymyl.md`, sección 1
- **Referencia oficial:**
  - https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en
  - https://psicologiacr.com/wp-content/uploads/2017/05/RE-F-002_Codigo_de_etica_CPPCR.pdf

### SEO-S-004 — Los servicios no tienen firma, fecha ni fuentes, y 9 afirmaciones clínicas necesitan fuente o una redacción sin promesas
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** E-E-A-T/YMYL
- **Evidencia:**
  - `12-eeat-ymyl.md`, sección 4: 16 afirmaciones revisadas, con su archivo y línea. Por ejemplo, `content.js:517-518` (medicación), `content.js:350` (enfoques para trauma) y `content.js:164` («herramientas que funcionan»).
  - `src/components/ServiceDetailPage.jsx`: la plantilla no tiene ningún elemento de autoría ni de fecha.
- **URLs afectadas:** Las 6 páginas de servicio
- **Ubicación (URL o sección):** Plantilla de servicio: secciones «Cómo se trabaja», «Impacto» y FAQ
- **Comportamiento actual:** No se ve quién escribió el contenido, cuándo se revisó ni en qué se basan sus afirmaciones.
- **Comportamiento esperado:** Una firma con enlace a Sobre mí y la fecha de la última revisión. Las afirmaciones de la tabla, con fuente o reescritas.
- **Causa raíz:** La plantilla de servicio no contempla autoría ni fuentes.
- **Impacto SEO:** La guía de contenido útil propone preguntarse quién creó el contenido, y Google pide más confianza en los temas YMYL. El art. 42 del Código de Ética pide rigor técnico y científico en lo que se publica.
- **Recomendación:** Agregar una firma y la fecha de revisión a la plantilla (con la fecha como dato editable en `content.js`, no la del build), y resolver la tabla de `12` con la profesional (D-14).
- **Clasificación:** Recomendación oficial
- **Alternativas:** Una sección «Fuentes» al final de cada servicio, en lugar de citas en línea.
- **Riesgo de implementación:** Bajo. Las fechas tienen que mantenerse a mano.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - Las 6 páginas de servicio contienen «Última revisión» y un enlace a `/sobre-mi`: `grep -L 'Última revisión' dist/terapia-{ansiedad,depresion,trauma}/index.html dist/imagen-corporal-conducta-alimentaria/index.html dist/autocuidado-limites-autoestima/index.html dist/estres-perfeccionismo/index.html` no devuelve nada.
  - Las filas 2 a 9 y 14 de la tabla de `12` están marcadas como resueltas, con su fuente o su texto nuevo.
- **Tareas del roadmap:** IMP-018, IMP-019
- **Dónde se analiza:** `12-eeat-ymyl.md`, secciones 3 y 4
- **Referencia oficial:**
  - https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en
  - https://developers.google.com/search/docs/appearance/publication-dates?hl=en

### SEO-S-005 — La política de privacidad tiene 70 palabras: no nombra a la persona responsable ni a varios terceros, y no menciona el derecho de acceso
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** E-E-A-T/YMYL
- **Evidencia:**
  - `src/pages/LegalPrivacidad.jsx:17-25`: tres párrafos. Nombra a PsicoCEO y a WhatsApp (`content.js:137`) y ofrece pedir por WhatsApp que se actualicen o eliminen los datos.
  - Terceros que cargan o reciben datos según la Sesión 1: PsicoCEO, LeadConnector, Meta (WhatsApp), Google Maps y Google Fonts.
  - Ley 8968: la información de salud es un dato sensible y existen los derechos de acceso, rectificación y supresión.
- **URLs afectadas:** https://psicomarcelazamora.com/politica-de-privacidad
- **Ubicación (URL o sección):** Política de privacidad
- **Comportamiento actual:** La persona no sabe quién es responsable de sus datos, ni que intervienen LeadConnector, Meta y Google (Maps y Fonts). Puede pedir por WhatsApp que se actualicen o eliminen, pero la política no menciona el derecho de acceso ni un plazo.
- **Comportamiento esperado:** Una política con la persona responsable, los datos por canal, las finalidades, los terceros, los derechos y su plazo, el secreto profesional y la fecha de actualización, revisada por alguien con formación legal.
- **Causa raíz:** Una política genérica que no se actualizó cuando se agregaron el seguimiento y los widgets.
- **Impacto SEO:** Confianza: la guía de contenido útil y las directrices de calidad valoran la transparencia sobre quién está detrás del sitio. El efecto principal es legal y de confianza, no de ranking.
- **Recomendación:** Usar la estructura de `12-eeat-ymyl.md`, sección 5, como borrador para la revisión legal (D-17). Esta auditoría no da asesoría legal.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Ninguna sin revisión legal.
- **Riesgo de implementación:** Bajo en lo técnico. El contenido lo valida una persona con formación legal.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - La página tiene secciones de persona responsable, datos, finalidad, terceros, derechos y fecha de actualización: `curl -s https://psicomarcelazamora.com/politica-de-privacidad | grep -o -i -E 'responsable|derechos|terceros' | sort -fu | wc -l` → `3`.
  - Hay constancia de la revisión legal en `22-pendientes-de-aprobacion.md` (D-17 cerrada).
- **Tareas del roadmap:** IMP-020
- **Dónde se analiza:** `12-eeat-ymyl.md`, sección 5
- **Referencia oficial:** https://www.archivonacional.go.cr/web/normativa/ley8968.docx

### SEO-S-006 — No hay página de terapia en línea, la única modalidad con alcance nacional
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** Contenido
- **Evidencia:**
  - `src/pages/Contacto.jsx:143-144`: la modalidad en línea es solo una tarjeta en `/contacto`.
  - `evidence/sesion-2/serp-observaciones.md`: «psicóloga en línea Costa Rica» devuelve 17 páginas de Psicología y Mente, encabezadas por un ranking dedicado.
- **URLs afectadas:** https://psicomarcelazamora.com/terapia-en-linea (no existe)
- **Ubicación (URL o sección):** Arquitectura: falta la página dueña del cluster «Terapia en línea»
- **Comportamiento actual:** Las búsquedas de terapia en línea no tienen una página del sitio que las responda. Hoy compiten con la home o con `/contacto`, que tienen otra intención.
- **Comportamiento esperado:** `/terapia-en-linea`, con la especificación de `15`: cómo funciona, para quién es, privacidad, políticas y cómo agendar.
- **Causa raíz:** La arquitectura se organizó por problema, no por modalidad.
- **Impacto SEO:** Hipótesis: es la búsqueda con más alcance geográfico entre las que el sitio puede atender. La demanda se infiere de los competidores, no de Search Console.
- **Recomendación:** Crear la página según `15-arquitectura-de-contenido.md`, con validación ética del art. 44 y sin afirmaciones de eficacia sin fuente.
- **Clasificación:** Hipótesis por validar
- **Alternativas:** Ampliar la tarjeta de `/contacto`. Es más barato, pero mezcla intenciones y no puede tener su propio title.
- **Riesgo de implementación:** Bajo. Es una ruta nueva en `App.jsx`, `SITE_PATHS` y el sitemap, con `check-seo` cubriéndola.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - `curl -sI https://psicomarcelazamora.com/terapia-en-linea` → `200`; la URL está en `sitemap.xml`, se autocanonicaliza y es indexable.
  - La enlazan al menos 9 páginas (home, servicios, contacto y los 6 servicios): `grep -l 'href="/terapia-en-linea"' dist/index.html dist/*/index.html | wc -l` → `9` o más.
- **Tareas del roadmap:** IMP-022
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-007 — Las páginas de servicio son cortas (256 a 300 palabras) y les falta información para decidir
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** Contenido
- **Evidencia:**
  - Conteo de palabras en `<main>` del HTML de producción (`evidence/html/`): ansiedad 293, imagen corporal 300, trauma 270, autocuidado 264, estrés 256 y depresión 272.
  - `11-competencia.md`: los perfiles de directorio publican modalidad, tarifa y verificación; el sitio no publica tarifa ni horarios.
- **URLs afectadas:** Las 6 páginas de servicio
- **Ubicación (URL o sección):** Plantilla de servicio
- **Comportamiento actual:** Cada servicio describe el problema y el enfoque en viñetas breves. No dice cómo empieza el proceso, cuánto dura una sesión, en qué modalidades se ofrece ni qué hacer en una crisis.
- **Comportamiento esperado:** Cada servicio responde también las preguntas para decidir: cómo empieza, modalidad, duración, frecuencia orientativa, políticas y tarifa si se aprueba. Con fuentes y firma.
- **Causa raíz:** El Word ofrece resúmenes por servicio, pensados para tarjetas.
- **Impacto SEO:** Las búsquedas para contratar las ganan páginas que ayudan a decidir. Que sean cortas no es un problema en sí: el problema es lo que falta. No hay una extensión ideal.
- **Recomendación:** Ampliar los 6 servicios con el calendario de `15`, uno o dos por mes, reutilizando textos del Word (FAQ, primera sesión y términos) y sin inventar contenido clínico.
- **Clasificación:** Recomendación oficial
- **Alternativas:** Una sección común «Cómo empezar» en la plantilla, con datos compartidos. Es más rápida, pero menos específica.
- **Riesgo de implementación:** Bajo. Requiere revisión clínica de cada servicio.
- **Esfuerzo:** L (>1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - Cada servicio incluye modalidad, duración, firma y fecha (SEO-S-004), y enlaza a `/terapia-en-linea`: `grep -L 'href="/terapia-en-linea"' dist/terapia-{ansiedad,depresion,trauma}/index.html dist/imagen-corporal-conducta-alimentaria/index.html dist/autocuidado-limites-autoestima/index.html dist/estres-perfeccionismo/index.html` no devuelve nada.
  - En el informe mensual (`18`), las impresiones de las consultas del cluster de cada servicio ampliado se comparan con la línea base.
- **Tareas del roadmap:** IMP-023
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-008 — Sin presencia en los directorios que dominan las búsquedas para contratar, y con el perfil de Huli perdido
- **Severidad:** P2
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Autoridad externa
- **Evidencia:**
  - `evidence/sesion-2/serp-observaciones.md`: en las consultas para contratar (la 1 a la 3, depresión, precio y plataforma en línea), todos los resultados menos dos son perfiles, listados o rankings de Psychology Today y Psicología y Mente. En las locales, los directorios suman 6 de 11 resultados (Heredia) y 18 de 19 (San José).
  - `evidence/sesion-2/huli-perfil.txt`: el perfil de Huli responde 301 al directorio general.
- **URLs afectadas:** Perfiles externos (no existen)
- **Ubicación (URL o sección):**
  - Psychology Today Costa Rica
  - Psicología y Mente
  - Huli
- **Comportamiento actual:** Quien busca profesional en Costa Rica encuentra listados de directorios, y la profesional no está en ninguno.
- **Comportamiento esperado:** Perfiles en los directorios legítimos que se elijan, con el NAP idéntico al del sitio y un enlace al sitio si el directorio lo permite.
- **Causa raíz:** La estrategia se apoyó en redes y en el sitio. El perfil de Huli se perdió.
- **Impacto SEO:** Mientras los directorios dominen estas búsquedas, estar en ellos es la forma más directa de aparecer. Los perfiles también refuerzan la entidad.
- **Recomendación:** Elegir directorios según `13` y `17`, verificar sus condiciones y crear los perfiles con los datos de D-01, D-02 y D-11.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Solo el sitio y Business Profile. Es más lento y deja a la profesional fuera de las búsquedas donde hoy compiten sus pares.
- **Riesgo de implementación:** Bajo. Algunos directorios cobran: es una decisión de negocio.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - Cada perfil creado figura en `inputs/negocio.md` con su URL y el mismo NAP que el sitio.
  - La Person del JSON-LD suma esos perfiles a `sameAs` (IMP-021).
- **Tareas del roadmap:** IMP-030, IMP-033
- **Dónde se analiza:** `11-competencia.md`, `17-autoridad-externa.md`
- **Referencia oficial:** https://developers.google.com/search/docs/essentials/spam-policies

### SEO-S-009 — Business Profile desconocido: la elegibilidad de las sedes en coworking depende de tres condiciones sin confirmar
- **Severidad:** P2
- **Estado:** Probable
- **Confianza:** Media
- **Categoría:** SEO local
- **Evidencia:**
  - `inputs/negocio.md`: Business Profile «Desconocido».
  - Directrices de Business Profile: una oficina en un coworking es elegible solo con señalización clara, recibiendo a las personas allí en el horario declarado y con personal del negocio en ese horario. Los negocios que atienden solo con cita no deberían indicar horario.
  - `src/data/content.js:19-56`: las dos sedes son coworkings (Tree Cowork y Tree Armonioso). `Contacto.jsx:168`: las tarjetas de sede no tienen `id` para anclas.
- **URLs afectadas:** https://psicomarcelazamora.com/contacto
- **Ubicación (URL o sección):**
  - Google Business Profile
  - `/contacto`, tarjetas de sede
- **Comportamiento actual:** Se desconoce si hay ficha. Las búsquedas locales («psicóloga en Heredia») se deciden sobre todo en el Local Pack, que sale de Business Profile.
- **Comportamiento esperado:** Una ficha por sede que cumpla las directrices, con el nombre «[marca]: [profesional]», la categoría verificada y horario solo si es real. O, si no cumplen, ninguna ficha y una estrategia local sin ella.
- **Causa raíz:** No se revisó la elegibilidad de los coworkings frente a las directrices.
- **Impacto SEO:** Alto para las búsquedas locales P1. Una ficha fuera de las directrices puede suspenderse.
- **Recomendación:** Resolver D-10 y D-05. Seguir `13-seo-local.md`: anclas `#heredia` y `#san-jose` en `/contacto`, NAP idéntico, y sin horario si se atiende solo con cita.
- **Clasificación:** Requisito oficial
- **Alternativas:** Si solo una sede cumple, una sola ficha.
- **Riesgo de implementación:** Medio si se crea una ficha sin cumplir: puede suspenderse.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - D-10 resuelta por escrito en `22`, con las tres condiciones confirmadas o descartadas por sede.
  - `curl -s https://psicomarcelazamora.com/contacto | grep -c 'id="heredia"'` → `1`, y lo mismo con `san-jose`.
- **Tareas del roadmap:** IMP-029
- **Dónde se analiza:** `13-seo-local.md`
- **Referencia oficial:**
  - https://support.google.com/business/answer/3038177?hl=en
  - https://support.google.com/business/answer/7249669?hl=en

### SEO-S-010 — /recursos es indexable y anuncia 6 recursos «próximamente» que no existen
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Contenido
- **Evidencia:**
  - `src/pages/Recursos.jsx:10-59`: 6 recursos, cada uno con la etiqueta «Próximamente» (`content.js:133`). `content.js:132`: «Por ahora no están disponibles para leer o descargar».
  - 158 palabras en `<main>` (`evidence/html/recursos.html`).
- **URLs afectadas:** https://psicomarcelazamora.com/recursos
- **Ubicación (URL o sección):** `/recursos`
- **Comportamiento actual:** Quien llega desde Google encuentra una lista de recursos que no puede leer.
- **Comportamiento esperado:** O `/recursos` enlaza artículos publicados, o queda fuera del índice hasta que haya al menos uno.
- **Causa raíz:** La página se publicó antes que su contenido.
- **Impacto SEO:** Bajo en ranking. Afecta la experiencia y es un ejemplo de página casi vacía.
- **Recomendación:** Publicar el primer artículo del calendario (`15`) y reemplazar los «próximamente» por enlaces reales. Mientras tanto, decidir D-19: dejarla o ponerle `noindex`.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Convertir `/recursos` en un índice de los servicios hasta que haya artículos.
- **Riesgo de implementación:** Muy bajo.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** `curl -s https://psicomarcelazamora.com/recursos | grep -c 'Próximamente'` → `0`, o la página lleva `noindex` y sale del sitemap.
- **Tareas del roadmap:** IMP-025, IMP-027
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-011 — Psicositas: marca sin demanda, casi sin texto propio y con el art. 45 del Código de Ética por confirmar
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** Contenido
- **Evidencia:**
  - `evidence/sesion-2/serp-observaciones.md`: la búsqueda «Psicositas» devuelve contenido sobre psicosis.
  - Sesión 1: 22 palabras de texto propio en producción, `alt` genéricos (SEO-T-011) y paginación solo con JavaScript (SEO-T-004).
  - `evidence/sesion-2/codigo-etica-cppcr.txt`, art. 45: solo los materiales psicológicos de elaboración propia pueden asociarse al nombre o la imagen de la profesional.
- **URLs afectadas:** https://psicomarcelazamora.com/psi-cositas
- **Ubicación (URL o sección):** `/psi-cositas`
- **Comportamiento actual:** Un catálogo de fotos que nadie busca por su nombre, con un título que compite por «bienestar emocional» y sin explicar qué son los materiales.
- **Comportamiento esperado:** Una sola página con un texto introductorio (qué son, quién los hace y cómo se piden), `alt` descriptivos y un título concreto, después de confirmar D-09.
- **Causa raíz:** El catálogo se pensó para Instagram, no para la búsqueda.
- **Impacto SEO:** Bajo en búsquedas; relevante en lo ético y en la canibalización.
- **Recomendación:** Resolver D-09 y aplicar `15-arquitectura-de-contenido.md`, sección Psicositas, junto con las correcciones técnicas en un solo cambio (IMP-015).
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Sacarla del índice o retirarla si la profesional prefiere no asociar productos a su nombre.
- **Riesgo de implementación:** Bajo.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** D-09 resuelta. La página tiene un texto introductorio de al menos un párrafo y un title sin «bienestar emocional», o lleva `noindex`.
- **Tareas del roadmap:** IMP-028, IMP-015
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-012 — Los H1 de la home y de Sobre mí no dicen qué es la página ni quién es la profesional
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** On-page
- **Evidencia:**
  - `src/pages/Home.jsx:100`: H1 «Volver al Presente», solo la marca. «Psicóloga Marcela Zamora» es un `<p>` (`Home.jsx:105`).
  - `src/pages/SobreMi.jsx:38`: el H1 es el saludo «¡Hola! soy Marcela Zamora, qué lindo encontrarnos en este espacio.» (`content.js:145`).
- **URLs afectadas:**
  - https://psicomarcelazamora.com/
  - https://psicomarcelazamora.com/sobre-mi
- **Ubicación (URL o sección):**
  - Hero de la home
  - Encabezado de Sobre mí
- **Comportamiento actual:** El encabezado principal de la página más importante es una marca sin búsquedas, y el de Sobre mí no dice «psicóloga».
- **Comportamiento esperado:** H1 descriptivos que mantengan la marca: dos opciones en `15-arquitectura-de-contenido.md`.
- **Causa raíz:** Decisión de diseño de marca.
- **Impacto SEO:** Incremental: el title ya describe ambas páginas. El H1 refuerza el tema y ayuda a quien llega.
- **Recomendación:** Elegir una opción con la profesional y con diseño (D-15). La opción B cambia menos el aspecto.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Mantener los H1 y confiar en el title. Es válido, pero desaprovecha el encabezado.
- **Riesgo de implementación:** Bajo. Cambio visual: requiere aprobación de diseño (AGENTS.md).
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** `curl -s https://psicomarcelazamora.com/ | grep -o '<h1[^>]*>[^<]*'` contiene «Psicóloga» o «psicóloga», y lo mismo en `/sobre-mi`.
- **Tareas del roadmap:** IMP-024
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/appearance/title-link?hl=en

### SEO-S-013 — El @graph no identifica a la profesional: la Person no tiene código ni colegio, no hay ProfilePage y las sedes usan un tipo inexistente
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Datos estructurados
- **Evidencia:**
  - `src/data/seo.js:77-84`: la Person tiene `name`, `jobTitle`, `alumniOf`, `knowsAbout` y `sameAs`, sin `identifier` ni `memberOf`.
  - `src/data/seo.js:38`: `Psychologist` (SEO-T-002). `/contacto` sin migas (SEO-T-001).
  - `14-datos-estructurados-y-entidades.md`: propiedades validadas contra el vocabulario de schema.org del 2026-12-03.
- **URLs afectadas:** Las 17 URLs (el @graph es global)
- **Ubicación (URL o sección):**
  - JSON-LD global
  - `/sobre-mi`
  - `/contacto`
- **Comportamiento actual:** El JSON-LD describe a «Marcela Zamora, psicóloga» sin ningún dato que la distinga de sus homónimas.
- **Comportamiento esperado:** El `@graph` de `14`: los `@id` actuales, la Person con `identifier` y `memberOf`, ProfilePage en Sobre mí, ContactPage con migas, y WebPage con `reviewedBy` en los servicios.
- **Causa raíz:** El esquema se escribió antes de tener los datos de colegiatura y sin validarlo contra el vocabulario.
- **Impacto SEO:** Solo entidad, salvo BreadcrumbList y WebSite. Ayuda a desambiguar; no es un factor de ranking.
- **Recomendación:** Implementar `14` en `seo.js`. Los campos que dependen de D-01 y D-02 se omiten hasta tener el dato aprobado (IMP-017).
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** Solo corregir SEO-T-001 y SEO-T-002 (IMP-002 e IMP-003) y dejar el resto para después.
- **Riesgo de implementación:** Bajo, con `check-seo` ampliado (IMP-009).
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** No
- **Criterios de aceptación:**
  - Con el render regenerado (`scripts/compare-render.mjs`), `scripts/schema-check.mjs` termina sin errores.
  - La prueba de resultados enriquecidos de Google sin errores en la home, `/sobre-mi`, `/terapia-ansiedad` y `/contacto`.
- **Tareas del roadmap:** IMP-021
- **Dónde se analiza:** `14-datos-estructurados-y-entidades.md`
- **Referencia oficial:**
  - https://developers.google.com/search/docs/appearance/structured-data/profile-page
  - https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=en

### SEO-S-014 — Canibalización leve: «bienestar emocional» en tres títulos y el mismo FAQ en la home y en contacto
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** On-page
- **Evidencia:**
  - `Recursos.jsx:100`, `PsiCositas.jsx:49` y `Talleres.jsx:34`: los tres titles llevan «bienestar emocional».
  - `src/components/FAQ.jsx:54-79`: el mismo bloque de 6 preguntas en `/` y `/contacto`.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/recursos
  - https://psicomarcelazamora.com/psi-cositas
  - https://psicomarcelazamora.com/talleres
  - https://psicomarcelazamora.com/
  - https://psicomarcelazamora.com/contacto
- **Ubicación (URL o sección):**
  - Titles y H1 de recursos, talleres y Psicositas
  - Bloque FAQ
- **Comportamiento actual:** Tres páginas compiten por una frase genérica, y ningún title dice qué contiene la página.
- **Comportamiento esperado:** Una página dueña por intención (`10`): `/recursos` para «bienestar emocional», y talleres y Psicositas con titles concretos. El FAQ completo solo en `/contacto`.
- **Causa raíz:** Titles redactados por separado, sin un mapa de keywords.
- **Impacto SEO:** Bajo: es una búsqueda P4. Mejora la claridad de los resultados.
- **Recomendación:** Aplicar los titles de `15` y decidir con diseño qué queda del FAQ en la home.
- **Clasificación:** Recomendación oficial
- **Alternativas:** Mantener el FAQ en ambas páginas; no hay penalización por contenido duplicado interno.
- **Riesgo de implementación:** Muy bajo.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** `grep -o '<title>[^<]*' dist/index.html dist/*/index.html | grep -i 'bienestar emocional'` solo devuelve `dist/recursos/index.html`.
- **Tareas del roadmap:** IMP-024
- **Dónde se analiza:** `10-keywords-e-intencion.md`
- **Referencia oficial:** https://developers.google.com/search/docs/appearance/title-link?hl=en

### SEO-S-015 — No se mide ninguna conversión: no se sabe qué página genera contactos
- **Severidad:** P3
- **Estado:** Confirmado
- **Confianza:** Alta
- **Categoría:** Medición
- **Evidencia:** `inputs/negocio.md` y Sesión 1: no hay GA4 ni Tag Manager, y el código del sitio no envía ningún evento de clic. El seguimiento de PsicoCEO declara visitas y tiempo de navegación (`content.js:137`); su panel no se revisó.
- **URLs afectadas:** Todo el sitio
- **Ubicación (URL o sección):** CTAs de WhatsApp, agenda, teléfono y mapas
- **Comportamiento actual:** Las decisiones de contenido no se pueden evaluar por resultados.
- **Comportamiento esperado:** Opción A de `18` ya (Search Console y la pregunta «¿cómo nos encontraste?»), y eventos sin datos personales ni de salud cuando haya páginas nuevas.
- **Causa raíz:** La medición se delegó en el panel de PsicoCEO.
- **Impacto SEO:** Ninguno directo. Es la base para decidir.
- **Recomendación:** Seguir `18-medicion.md`. Nunca medir clics en líneas de crisis ni enviar datos personales.
- **Clasificación:** Buena práctica sustentada
- **Alternativas:** GA4 con consentimiento (opción C), con revisión legal.
- **Riesgo de implementación:** Bajo con la opción A. Con B o C, hay que medir el efecto del script en LCP e INP.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - Plantilla de respuesta de WhatsApp con «¿cómo nos encontraste?» en uso, y el primer informe mensual en `docs/seo-audit/informes/`.
  - Si se implementa la opción B: ningún evento lleva parámetros fuera de los de la tabla de `18`.
- **Tareas del roadmap:** IMP-010, IMP-032
- **Dónde se analiza:** `18-medicion.md`
- **Referencia oficial:** https://support.google.com/analytics/answer/6366371

### SEO-S-016 — No hay una política ética de reseñas, y las de Huli se perdieron
- **Severidad:** P3
- **Estado:** Probable
- **Confianza:** Media
- **Categoría:** SEO local
- **Evidencia:**
  - `evidence/sesion-2/codigo-etica-cppcr.txt`: el Código no regula las reseñas en línea. El art. 30 prohíbe captar clientela con ventajas, y los arts. 32 y 33 regulan el secreto profesional.
  - `evidence/sesion-2/huli-perfil.txt`: perfil redirigido. Las reseñas que tuviera ya no se ven.
- **URLs afectadas:**
  - Business Profile (si existe)
  - Perfiles externos
- **Ubicación (URL o sección):** Estrategia de reseñas
- **Comportamiento actual:** Sin reseñas visibles y sin criterio para pedirlas o responderlas.
- **Comportamiento esperado:** Una decisión de la Fiscalía del CPPCR. Si es favorable, el procedimiento neutral de `13`; si no, ninguna solicitud.
- **Causa raíz:** El tema no se había planteado.
- **Impacto SEO:** Las reseñas influyen en la búsqueda local, pero aquí pesan más la ética y el secreto profesional.
- **Recomendación:** Consultar a la Fiscalía (D-12). Nunca incentivos, filtrado ni marcado de reseñas en el sitio. Responder sin confirmar ni negar la relación terapéutica.
- **Clasificación:** Hipótesis por validar
- **Alternativas:** Ninguna estrategia de reseñas. La confianza se construye con credenciales y contenido.
- **Riesgo de implementación:** Ético y reputacional si se piden sin validación.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:**
  - D-12 resuelta por escrito en `22`.
  - El sitio no contiene marcado de reseñas: `grep -l -E 'aggregateRating|"Review"' dist/index.html dist/*/index.html` no devuelve nada.
- **Tareas del roadmap:** IMP-031
- **Dónde se analiza:** `13-seo-local.md`, `12-eeat-ymyl.md`, sección 8
- **Referencia oficial:**
  - https://support.google.com/contributionpolicy/answer/7400114
  - https://developers.google.com/search/docs/appearance/structured-data/review-snippet

### SEO-S-017 — Oportunidad: imagen corporal y relación con la comida tiene poca competencia para contratar
- **Severidad:** P4
- **Estado:** Probable
- **Confianza:** Media
- **Categoría:** Contenido
- **Evidencia:**
  - `evidence/sesion-2/serp-observaciones.md`: la consulta de imagen corporal y TCA en Costa Rica devuelve 3 perfiles de directorio entre 6 documentos académicos y 1 noticia.
  - `src/pages/Talleres.jsx:18-24`: taller propio BIP (Body Image Positive). `content.js:311`: enfoque sin cultura de dieta.
- **URLs afectadas:**
  - https://psicomarcelazamora.com/imagen-corporal-conducta-alimentaria
  - https://psicomarcelazamora.com/talleres
- **Ubicación (URL o sección):** Cluster «Imagen corporal y alimentación»
- **Comportamiento actual:** Una página de servicio de 300 palabras y un taller apenas descrito.
- **Comportamiento esperado:** El servicio ampliado con fuentes, dos artículos (relación con la comida e imagen corporal positiva) y el taller conectado.
- **Causa raíz:** El nicho no se había identificado como prioridad de búsqueda.
- **Impacto SEO:** Hipótesis: es donde una página propia y bien hecha tiene más posibilidades frente a pocos competidores.
- **Recomendación:** Calendario de marzo y mayo en `15`. Revisión clínica cuidadosa: los TCA pueden requerir atención médica.
- **Clasificación:** Hipótesis por validar
- **Alternativas:** —
- **Riesgo de implementación:** Bajo, con revisión clínica.
- **Esfuerzo:** L (>1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** Las dos piezas están publicadas y enlazadas con el servicio y el taller. Las impresiones del cluster se comparan con la línea base en el informe mensual.
- **Tareas del roadmap:** IMP-023, IMP-027
- **Dónde se analiza:** `10-keywords-e-intencion.md`, `15-arquitectura-de-contenido.md`
- **Referencia oficial:**
  - https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en
  - https://www.nice.org.uk/guidance/ng69

### SEO-S-018 — Oportunidad: Brainspotting y Terapia Breve Estratégica son diferenciadores, siempre sin afirmaciones de eficacia
- **Severidad:** P4
- **Estado:** Probable
- **Confianza:** Baja
- **Categoría:** Contenido
- **Evidencia:**
  - `src/data/content.js:213-214`: Máster en Terapia Breve Estratégica y Brainspotting fases 1 y 2.
  - `evidence/sesion-2/serp-observaciones.md`: según el resumen de la herramienta, solo una profesional costarricense aparece con formación en Brainspotting (Clínica Casa Bienestar).
- **URLs afectadas:**
  - https://psicomarcelazamora.com/sobre-mi
  - https://psicomarcelazamora.com/terapia-trauma
- **Ubicación (URL o sección):**
  - Sobre mí, «Formación»
  - Trauma, «Cómo se trabaja»
- **Comportamiento actual:** Las formaciones aparecen como títulos, sin explicar qué son. En trauma, «enfoques basados en evidencia» no dice cuáles.
- **Comportamiento esperado:** Una frase por enfoque: qué es y cómo lo usa. Sin presentar Brainspotting como basado en evidencia («requiere fuente»).
- **Causa raíz:** El Word lista la formación sin desarrollarla.
- **Impacto SEO:** Diferenciación y experiencia demostrable; búsquedas de nicho (P3 y P4).
- **Recomendación:** Redactarlo con la profesional (D-14), siguiendo `12`, fila 3.
- **Clasificación:** Hipótesis por validar
- **Alternativas:** Dejar la formación como lista.
- **Riesgo de implementación:** Ético si se afirma eficacia sin fuente.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** Sobre mí y trauma describen los enfoques sin las palabras «eficaz», «comprobado» ni «basado en evidencia» aplicadas a Brainspotting, salvo con fuente.
- **Tareas del roadmap:** IMP-019
- **Dónde se analiza:** `12-eeat-ymyl.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-019 — Oportunidad condicional: evaluación de idoneidad mental, si se ofrece como servicio
- **Severidad:** P4
- **Estado:** Hipótesis
- **Confianza:** Baja
- **Categoría:** Contenido
- **Evidencia:**
  - `src/data/content.js:219-220`: habilitaciones para evaluar idoneidad mental (adopción y centros de atención infantil).
  - `evidence/sesion-2/serp-observaciones.md`: la consulta devuelve documentos institucionales (PANI, HCCH, OEA, ICBF), académicos (UNA, CIJUL) y un medio, sin páginas de profesionales.
- **URLs afectadas:** https://psicomarcelazamora.com/evaluacion-idoneidad-mental (no existe)
- **Ubicación (URL o sección):** Arquitectura: página condicional
- **Comportamiento actual:** Solo figura como habilitación en Sobre mí.
- **Comportamiento esperado:** Si se ofrece, una página con el proceso, los requisitos y cómo solicitarla. Si no, nada.
- **Causa raíz:** No se sabe si es un servicio (D-08).
- **Impacto SEO:** Hipótesis: es una búsqueda con requisito institucional y sin competencia observada.
- **Recomendación:** Resolver D-08 y, si aplica, seguir la especificación de `15`.
- **Clasificación:** Hipótesis por validar
- **Alternativas:** Mencionarla en Sobre mí con un enlace a WhatsApp.
- **Riesgo de implementación:** Bajo.
- **Esfuerzo:** M (<1 día)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** D-08 resuelta. Si se ofrece, la página existe, es indexable y figura en el sitemap.
- **Tareas del roadmap:** IMP-034
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en

### SEO-S-020 — Talleres: página de 138 palabras, sin desarrollar la oferta para equipos y empresas
- **Severidad:** P4
- **Estado:** Confirmado
- **Confianza:** Media
- **Categoría:** Contenido
- **Evidencia:** `evidence/html/talleres.html`: 138 palabras en `<main>`. `src/pages/Talleres.jsx:10-25`: dos talleres con objetivo, modalidad, duración y público en una línea cada uno.
- **URLs afectadas:** https://psicomarcelazamora.com/talleres
- **Ubicación (URL o sección):** `/talleres`
- **Comportamiento actual:** No dice qué incluye cada taller, cómo se adapta a una empresa ni cómo se pide.
- **Comportamiento esperado:** Para quién es, qué incluye, el formato para empresas, cómo se pide y sus enlaces al servicio y al artículo de cada tema.
- **Causa raíz:** Página creada con lo mínimo del Word.
- **Impacto SEO:** Búsquedas P3 de talleres. También genera menciones externas (`17`).
- **Recomendación:** Completar con D-20 y aplicar el title de `15`.
- **Clasificación:** Opcional
- **Alternativas:** —
- **Riesgo de implementación:** Muy bajo.
- **Esfuerzo:** S (<1 h)
- **Requiere aprobación de la profesional:** Sí
- **Criterios de aceptación:** `/talleres` enlaza a `/autocuidado-limites-autoestima` y a `/imagen-corporal-conducta-alimentaria`, y su title es el de `15`.
- **Tareas del roadmap:** IMP-026, IMP-033
- **Dónde se analiza:** `15-arquitectura-de-contenido.md`
- **Referencia oficial:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en
