# 15 — Arquitectura de contenido (E7)

**Reglas de este documento:**

- Las propuestas de texto salen del contenido actual o del Word (`content.js`). No se inventan textos clínicos.
- Toda afirmación psicológica nueva lleva fuente o la marca «requiere fuente».
- Cambiar títulos, H1 o estructura requiere aprobación de la profesional, y de diseño cuando cambia el aspecto (AGENTS.md).

## Mapa del sitio, actual y propuesto

Los nodos verdes son páginas nuevas. Los punteados son condicionales. Las líneas punteadas son enlaces internos entre temas.

```mermaid
flowchart TD
  H["/ (home)"] --> S["/servicios"]
  H --> SM["/sobre-mi"]
  H --> C["/contacto<br/>#heredia · #san-jose"]
  H --> R["/recursos"]
  H --> T["/talleres"]
  H --> P["/psi-cositas"]
  S --> A1["/terapia-ansiedad"]
  S --> A2["/imagen-corporal-conducta-alimentaria"]
  S --> A3["/terapia-trauma"]
  S --> A4["/autocuidado-limites-autoestima"]
  S --> A5["/estres-perfeccionismo"]
  S --> A6["/terapia-depresion"]
  S --> OL["/terapia-en-linea"]:::nuevo
  S -.-> ID["/evaluacion-idoneidad-mental<br/>solo si se ofrece (D-08)"]:::condicional
  R --> R1["/recursos/limites-sin-culpa"]:::nuevo
  R --> R2["/recursos/relacion-con-la-comida"]:::nuevo
  R --> R3["/recursos/primera-sesion"]:::nuevo
  R --> R4["/recursos/imagen-corporal-positiva"]:::nuevo
  R --> R5["/recursos/ansiedad-cuando-pedir-ayuda"]:::nuevo
  R1 -.-> A4
  R1 -.-> T
  R2 -.-> A2
  R4 -.-> A2
  R4 -.-> T
  R5 -.-> A1
  R3 -.-> C
  OL -.-> C
  A1 -.-> OL
  A6 -.-> OL
  F["Footer: privacidad · aviso legal · términos · EAP · ayuda en crisis"]:::nuevo
  classDef nuevo fill:#e8f5e9,stroke:#2e7d32
  classDef condicional fill:#fff8e1,stroke:#f9a825,stroke-dasharray: 5 5
```

## Qué hacer con cada URL

| URL | Acción | Qué | Hallazgo | Tarea |
|---|---|---|---|---|
| `/` | Mejorar | H1 descriptivo; el FAQ duplicado pasa a `/contacto` o se reduce | SEO-S-012, SEO-S-014 | IMP-024 |
| `/sobre-mi` | Mejorar | Nombre completo, código y Colegio; años de formación; enfoques explicados; H1 | SEO-S-003, SEO-S-012, SEO-S-018 | IMP-017, IMP-019, IMP-024 |
| `/servicios` | Mantener | Agregar la tarjeta de terapia en línea cuando exista | — | IMP-022 |
| Los 6 servicios | Mejorar | Ampliar con información para decidir, fuentes, firma, fecha y bloque de crisis | SEO-S-002, SEO-S-004, SEO-S-007 | IMP-016, IMP-018, IMP-019, IMP-023 |
| `/contacto` | Mejorar | Anclas por sede, horarios reales, tiempo de respuesta y FAQ completo | SEO-S-009 | IMP-029 |
| `/recursos` | Mejorar o *noindex* temporal | Hoy anuncia 6 recursos «próximamente». Publicar el primer artículo o sacar la página del índice hasta entonces (D-19) | SEO-S-010 | IMP-025 |
| `/talleres` | Mejorar | Para quién, qué incluye, formato para empresas y cómo pedirlo (138 palabras hoy) | SEO-S-020 | IMP-026 |
| `/psi-cositas` | Mejorar o consolidar | Depende de D-09 (sección más abajo) | SEO-S-011 | IMP-028 |
| Páginas legales (5) | Mejorar privacidad y aviso legal; mantener el resto | `12`, secciones 5 y 6 | SEO-S-005 | IMP-020 |
| `/terapia-en-linea` | **Crear** | Especificación abajo | SEO-S-006 | IMP-022 |
| `/recursos/...` (5 artículos) | **Crear** | Especificación y calendario abajo | SEO-S-010 | IMP-027 |
| `/evaluacion-idoneidad-mental` | **Crear solo si se ofrece** | Especificación abajo | SEO-S-019 | IMP-034 |

**No se consolida ninguna página de servicio.** Las seis tienen intenciones distintas (`10`). La canibalización detectada es de títulos genéricos, no de páginas que sobren.

## Títulos, metas y H1 propuestos

Los títulos tienen 60 caracteres o menos: Google los corta por ancho. Lo que no aparece en la tabla se mantiene. Todo requiere aprobación (D-15).

| URL | Title | H1 | Meta description |
|---|---|---|---|
| `/` | Mantener: «Psicóloga en Costa Rica \| Marcela Zamora — Volver al Presente» | **Opción A:** «Psicóloga en Costa Rica: Marcela Zamora», con «Volver al Presente» como marca visual fuera del H1. **Opción B:** unir en el H1 la marca y la línea que hoy es un `<p>`: «Volver al Presente · Psicóloga Marcela Zamora». La B cambia menos el diseño | Mantener |
| `/sobre-mi` | «Marcela Zamora, psicóloga en Costa Rica \| Volver al Presente», con el apellido si se aprueba (D-01) | «Marcela Zamora, psicóloga». El saludo actual pasa al primer párrafo | «Conocé a Marcela Zamora, psicóloga con código 10195 del CPPCR: formación, enfoque y forma de trabajo en Heredia, San José y en línea.» (requiere D-02) |
| `/contacto` | Mantener | Mantener: es una invitación, y el title ya describe la página | «Agendá terapia en línea o presencial en Heredia (Barrio Corazón de Jesús) y San José (Barrio González Lahmann). WhatsApp y agenda en línea.» |
| `/imagen-corporal-conducta-alimentaria` | «Terapia de imagen corporal y alimentación \| Marcela Zamora» | Mantener | «Terapia para la imagen corporal y la relación con la comida, en línea o presencial en Heredia y San José. Enfoque compasivo, sin cultura de dieta.» («sin cultura de dieta» está en `content.js:311`) |
| `/terapia-depresion` | Mantener | Mantener | «Terapia para la depresión en Costa Rica, en línea o presencial en Heredia y San José. Evaluación cuidadosa y plan de seguridad si hace falta.» (de `content.js`, «Cómo se trabaja») |
| `/talleres` | «Talleres de límites e imagen corporal \| Marcela Zamora» | «Talleres de límites e imagen corporal positiva» | «Talleres breves de 2 a 3 horas, virtuales o presenciales: Taller de Límites y BIP (Body Image Positive). Para personas, equipos y grupos.» (de `Talleres.jsx:10-25`) |
| `/psi-cositas` | Si son materiales propios (D-09): «Psicositas: materiales psicológicos de Marcela Zamora» | Mantener «Psicositas», más un texto introductorio | `[COMPLETAR según D-09]` |
| `/recursos` | Mantener: es la dueña de «bienestar emocional» | Mantener | Cuando haya artículos, quitar «que estamos preparando» |
| `/terapia-en-linea` | «Terapia psicológica en línea en Costa Rica \| Marcela Zamora» | «Terapia psicológica en línea» | «Sesiones de terapia por videollamada con Marcela Zamora, psicóloga en Costa Rica. Cómo funcionan, qué necesitás y cómo agendar.» |

## Especificación de las páginas nuevas

**Reglas comunes:**

- firma y fecha de revisión visibles (`12`);
- descargo informativo al final;
- bloque de ayuda en crisis donde el tema lo pida;
- CTA de WhatsApp generado con `buildWhatsAppLink()`, con un mensaje propio de la página y sin pedir datos de salud;
- revisión clínica de la profesional antes de publicar;
- sin tests, autoevaluaciones, casos de pacientes ni promesas de resultado.

### `/terapia-en-linea` (P1, IMP-022)

- **Búsqueda principal:** «psicóloga en línea Costa Rica». Variantes: terapia online, por videollamada.
- **Intención:** transaccional. La persona ya decidió hacer terapia en línea y elige con quién.
- **Esquema de contenido:**
  1. Cómo es una sesión en línea: duración de unos 50 minutos (`FAQ.jsx:65`), plataforma `[COMPLETAR]` y puntualidad (términos).
  2. Para quién es y cuándo conviene la modalidad presencial. Aclarar que no es un canal de emergencia y enlazar el bloque de crisis.
  3. Qué se necesita: conexión estable, un espacio privado y auriculares.
  4. Privacidad: plataforma `[COMPLETAR]`, si se graba o no `[COMPLETAR]`, y el secreto profesional (art. 32 del Código de Ética).
  5. Qué áreas se trabajan en línea: enlaces a los seis servicios.
  6. Pagos y políticas: un resumen con enlace a los términos.
  7. Cómo agendar: WhatsApp y agenda.
  8. Preguntas frecuentes, visibles y sin marcado FAQPage.
- **Fuentes:**
  - el Word para la modalidad;
  - los términos y condiciones;
  - el Código de Ética, arts. 32 y 44.

  Cualquier afirmación sobre la eficacia de la terapia en línea **requiere fuente**.
- **Enlaces que recibe:** home, `/servicios`, la tarjeta en línea de `/contacto`, los seis servicios y el `serviceUrl` del canal en línea en el JSON-LD (`14`).
- **CTA:** WhatsApp con «Hola, quiero información sobre terapia en línea», más la agenda.
- **Revisión:** clínica, y **validación ética** del art. 44 (`evidence/sesion-2/codigo-etica-cppcr.txt`).
- **Prioridad:** P1.

### `/recursos/limites-sin-culpa` (P2, IMP-027)

Cumple el recurso prometido «Guía para poner límites sin culpa» (`Recursos.jsx:28`).

- **Búsqueda principal:** «cómo poner límites sin culpa». Variantes: aprender a decir que no, límites con la familia.
- **Intención:** informativa.
- **Esquema de contenido:**
  1. Qué es un límite personal.
  2. Por qué aparece la culpa al ponerlos.
  3. Ejemplos cotidianos, inventados y genéricos, nunca de pacientes.
  4. Una práctica sencilla para empezar.
  5. Cuándo conviene pedir ayuda profesional.
  6. El taller y el servicio.
- **Fuentes:** **requiere fuente** para cada afirmación sobre la culpa y la asertividad. Este documento no propone ninguna sin verificar.
- **Enlaces:** hacia `/autocuidado-limites-autoestima` y `/talleres`; desde ambos y desde `/recursos`.
- **CTA:** suave: información del taller o una consulta.
- **Revisión:** clínica.
- **Prioridad:** P2.

### `/recursos/relacion-con-la-comida` (P2, IMP-027)

- **Búsqueda principal:** «cómo mejorar la relación con la comida». Variantes: comer emocional, culpa al comer.
- **Intención:** informativa.
- **Esquema de contenido:**
  1. Qué se entiende por relación con la comida.
  2. Culpa y ciclos de restricción, sin diagnósticos.
  3. Señales para consultar, como lista orientativa y **sin puntaje ni test**.
  4. Por qué a veces hace falta un equipo: medicina y nutrición.
  5. El enfoque del servicio, sin cultura de dieta (`content.js:311`).
  6. El taller BIP.
- **Fuentes:** sugerida, a verificar: NICE NG69 (https://www.nice.org.uk/guidance/ng69). Las demás afirmaciones **requieren fuente**.
- **Enlaces:** hacia `/imagen-corporal-conducta-alimentaria` y `/talleres`.
- **CTA:** consulta.
- **Revisión:** clínica, con especial cuidado: los TCA pueden tener complicaciones médicas.
- **Prioridad:** P2.

### `/recursos/primera-sesion` (P3, IMP-027)

- **Búsqueda principal:** «cómo es la primera sesión con una psicóloga».
- **Intención:** informativa, de consideración.
- **Esquema de contenido:**
  1. Qué pasa en la primera sesión: `FIRST_SESSION_POINTS`, `content.js:167-172`, textos del Word.
  2. Cuánto dura, unos 50 minutos.
  3. Cómo se acuerda la frecuencia.
  4. Qué llevar o preparar.
  5. Políticas de pago y cancelación: enlace a los términos.
  6. Cómo agendar.
- **Fuentes:** el propio Word. No hay afirmaciones clínicas nuevas.
- **Enlaces:** hacia `/contacto` y `/terapia-en-linea`; desde la home y `/sobre-mi`.
- **CTA:** agendar.
- **Revisión:** de la profesional.
- **Prioridad:** P3.

### `/recursos/imagen-corporal-positiva` (P3, IMP-027)

Cumple el recurso prometido «Relación amable con el cuerpo» (`Recursos.jsx:36`).

- **Búsqueda principal:** «imagen corporal positiva». Variantes: aceptación corporal, cómo aceptar mi cuerpo.
- **Intención:** informativa.
- **Esquema de contenido:**
  1. Qué es la imagen corporal.
  2. Qué significa una relación más amable con el cuerpo.
  3. Prácticas generales.
  4. Cuándo pedir ayuda.
  5. El taller BIP.
- **Fuentes:** **requiere fuente**.
- **Enlaces:** hacia `/imagen-corporal-conducta-alimentaria` y `/talleres`.
- **Revisión:** clínica.
- **Prioridad:** P3.

### `/recursos/ansiedad-cuando-pedir-ayuda` (P3, IMP-027)

Puede integrar el recurso prometido «Respiración breve para momentos de ansiedad» (`Recursos.jsx:12`) como una sección con fuente.

- **Búsqueda principal:** «ansiedad: cuándo buscar ayuda profesional». Variantes: diferencia entre estrés y ansiedad.
- **Intención:** informativa, de consideración.
- **Esquema de contenido:**
  1. Qué es la ansiedad y cuándo deja de ser útil.
  2. Señales para consultar, **sin test**.
  3. Qué se trabaja en terapia.
  4. Ayuda en crisis.
- **Fuentes:** sugerida, a verificar: hoja informativa de la OMS sobre trastornos de ansiedad (https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders). La respiración **requiere fuente**.
- **Enlaces:** hacia `/terapia-ansiedad` y `/terapia-en-linea`.
- **Revisión:** clínica.
- **Prioridad:** P3.

### `/evaluacion-idoneidad-mental` (P3, solo si se ofrece; IMP-034)

- **Condición:** que la profesional confirme que ofrece el servicio (D-08). Hoy solo figura como habilitación en Sobre mí (`content.js:219-220`).
- **Búsqueda principal:** «evaluación de idoneidad mental para adopción». También para centros de atención infantil.
- **Esquema de contenido:**
  1. Qué es la evaluación.
  2. Para quién es: solicitantes de adopción y personal de centros de atención integral infantil.
  3. Quién otorga la habilitación `[COMPLETAR]`.
  4. Requisitos y documentos `[COMPLETAR]`.
  5. Cómo es el proceso `[COMPLETAR]`.
  6. Costo, si se publica.
  7. Cómo solicitarla.
- **Fuentes:** la documentación del PANI que apareció en la búsqueda (pani.go.cr), **a verificar**.
- **Revisión:** de la profesional, de principio a fin.

## De las redes al sitio

Instagram y Facebook son hoy los canales principales (`negocio.md`). Para que el trabajo de redes sume al sitio:

1. **Una vez al mes, elegir la publicación que más preguntas o guardados generó** y convertirla en una pieza del sitio. No se copia el texto tal cual: se amplía, se agregan fuentes y se revisa como cualquier contenido clínico.
2. **Enlazar desde la publicación a la URL concreta**, no a la home. Agregar `utm_source=instagram&utm_medium=social&utm_campaign=<slug>` sirve para medir en analítica. La Sesión 1 comprobó que las URLs con parámetros se canonicalizan a la versión limpia (`evidence/html/sobre-mi_utm_source_x.html`).
3. **No incrustar feeds ni widgets de Instagram** en el sitio: suman JavaScript de terceros (`18`) y no aportan texto indexable.
4. **Las publicaciones con afirmaciones clínicas siguen las mismas reglas** que el sitio: fuente o redacción sin promesas (`12`).

## Psicositas: páginas por material o catálogo

**Hoy** es un catálogo de fotos que llegan de Drive:

- la paginación funciona solo con JavaScript (SEO-T-004);
- los `alt` son genéricos (SEO-T-011);
- casi no hay texto propio: 22 palabras según la Sesión 1;
- los nombres de archivo dependen de Drive (SEO-T-016 y SEO-T-019).

**Primero hay que decidir qué son** (D-09):

- ¿Materiales psicológicos que elabora la profesional? El art. 45 del Código de Ética permite asociarles su nombre e imagen.
- ¿Tienen precio? ¿Se envían?

**Recomendación: un solo catálogo y ninguna página por material, por ahora.**

- **El catálogo:** un texto introductorio con qué son, quién los hace, para qué sirven y cómo se piden, más `alt` descriptivos. Es una sola página útil, en vez de decenas de páginas casi vacías.
- **Páginas por material**, solo si cada una tiene contenido propio: nombre, para qué sirve, materiales, disponibilidad y precio si lo hay. Con un precio visible, Product y Offer pasan a ser posibles. Sin eso serían páginas casi vacías.
- **Si la profesional prefiere no promocionar productos con su nombre:** sacar la página del índice o retirarla.

Las correcciones técnicas de Psicositas (SEO-T-004, SEO-T-011, SEO-T-016 y SEO-T-019) van en un solo cambio, después de esta decisión, para que las URLs de imagen cambien una sola vez (IMP-015).

## Calendario editorial: enero a junio de 2027

| Mes | Pieza nueva | Mejora de una página existente | Búsqueda | Condición previa |
|---|---|---|---|---|
| Enero | `/terapia-en-linea` | — | psicóloga en línea Costa Rica | Ola 4 hecha: bloque de crisis, identificación y firma |
| Febrero | `/recursos/limites-sin-culpa` | Ampliar `/terapia-ansiedad` | cómo poner límites sin culpa; terapia para la ansiedad | — |
| Marzo | `/recursos/relacion-con-la-comida` | Ampliar `/imagen-corporal-conducta-alimentaria` | relación con la comida; psicóloga de imagen corporal | Afirmaciones con fuente revisadas (`12`, filas 5 a 7) |
| Abril | `/recursos/primera-sesion` | Ampliar `/terapia-depresion` | primera sesión; terapia para la depresión | Bloque de crisis publicado en depresión |
| Mayo | `/recursos/imagen-corporal-positiva` | Ampliar `/terapia-trauma` | imagen corporal positiva; terapia para trauma | Redacción de Brainspotting aprobada (D-14) |
| Junio | `/recursos/ansiedad-cuando-pedir-ayuda` | Ampliar `/estres-perfeccionismo` y `/autocuidado-limites-autoestima` | ansiedad: cuándo pedir ayuda | Revisión semestral con Search Console (`18`) |

**Por qué este ritmo.** Son dos piezas por mes como máximo: una nueva y una mejora. Cada pieza pasa por la revisión clínica de la profesional, y es mejor publicar menos con fuente que mucho sin ella. Publicar en masa contenido poco revisado entra en las políticas de spam (*scaled content abuse*: https://developers.google.com/search/docs/essentials/spam-policies).

**Después de junio:** los recursos prometidos que quedan (chequeo de autocuidado, pausa anti-rumia y microhábitos) se planifican con los datos de Search Console. Mientras no estén escritos, no deberían anunciarse como «próximamente» en una página indexable (SEO-S-010).

## Clasificación de las recomendaciones

| Recomendación | Clasificación | Fuente |
|---|---|---|
| Contenido útil, escrito por la profesional, con firma y fuentes | **Recomendación oficial** | https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en |
| Sin contenido masivo ni páginas casi vacías por material o por lugar | **Requisito oficial** | Políticas de spam |
| Títulos únicos y descriptivos | **Recomendación oficial** | https://developers.google.com/search/docs/appearance/title-link?hl=en |
| `/terapia-en-linea` y los artículos | **Hipótesis por validar** con Search Console | `10` |
| Ritmo de dos piezas por mes | **Buena práctica sustentada**: limita la revisión clínica, no Google | — |
| Llevar a la web lo que funciona en redes | **Opcional** | — |
