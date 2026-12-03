# 11 — Competencia (E3)

**Archivos:**

- `data/competitor-matrix.csv`: 5 competidores, uno por categoría, más una fila de referencia con este sitio.
- `scripts/competitor-check.mjs`: midió los metadatos públicos de cada página, a 1 solicitud por segundo y sin guardar HTML. Su salida está en `evidence/sesion-2/competitor-check.json`.
- `evidence/sesion-2/serp-observaciones.md`: las consultas observadas.

No se copió texto de ningún competidor. Solo se registran estructura, metadatos y señales.

## Cómo se eligieron

Se tomó un competidor por categoría entre los que aparecieron en las búsquedas prioritarias. Solo se miraron páginas públicas.

| Categoría | Competidor | Por qué |
|---|---|---|
| Directorio | Psychology Today Costa Rica (su canónico es psicologiahoy.com) | Aparece en 5 de las 6 búsquedas para contratar observadas; en «psicóloga en línea Costa Rica» solo salió Psicología y Mente |
| Medio y directorio | Psicología y Mente | Domina la búsqueda en línea y las informativas, con rankings por ciudad y por problema |
| Plataforma de salud | Huli (hulihealth.com) | Allí estaba el único perfil que coincidía con la profesional, hoy redirigido |
| Profesional independiente | Dra. Pamela Villalobos (Barva, Heredia) | La más cercana por nicho (imagen corporal y relación con la comida) y por zona |
| Clínica | Clínica Casa Bienestar (San José) | La única de Costa Rica que, según la herramienta, declara Brainspotting |

**Descartados:**

- **Un hospital privado:** la URL de su servicio de psicología que devuelve el buscador responde 404 (`competitor-check.json`).
- **Otros perfiles independientes:** solo aparecen como perfiles de directorio, igual que la Dra. Villalobos, y no aportaban otra categoría.

## Qué tipo de página gana cada búsqueda

Resumen de `evidence/sesion-2/serp-observaciones.md`, que trae la fecha, la herramienta y sus limitaciones. Lo más importante: **no es Google** y no muestra el Local Pack.

| Búsqueda | Qué domina | Intención | Qué hace falta para competir |
|---|---|---|---|
| psicóloga Costa Rica | Perfiles y listados de Psychology Today; rankings de Psicología y Mente | Elegir profesional | Entidad fuerte, perfiles en directorios y contenido para decidir |
| psicóloga en línea Costa Rica | Rankings de Psicología y Mente | Elegir profesional en línea | Página propia de terapia en línea y presencia en esos directorios |
| terapia para ansiedad Costa Rica | Perfiles de Psychology Today; rankings de ansiedad por provincia | Elegir profesional por problema | Página de servicio más completa, con fuentes |
| psicóloga Heredia / San José | Listados por ciudad, barrio y código postal; perfiles | Local | Business Profile elegible y NAP coherente (`13`) |
| imagen corporal / TCA Costa Rica | Documentos académicos y tres perfiles | Mixta | Página de servicio con fuentes y un artículo informativo |
| cómo poner límites sin culpa | Artículos internacionales (Psicología y Mente, Positive Psychology) y medios | Informativa | Artículo con experiencia propia, ligado al taller. Competencia muy alta |
| «Marcela Zamora» psicóloga | Perfiles de homónimas en otros países y un perfil propio que ya no existe | Navegacional | Nombre completo, código del CPPCR, `sameAs` y perfiles externos coherentes |

## Comparación

Los conteos de palabras de los competidores son aproximados y abarcan **toda la página**, navegación incluida. Los del sitio cuentan solo el contenido principal (`<main>`).

| Aspecto | Psychology Today | Psicología y Mente | Huli | Villalobos (perfil) | Casa Bienestar (perfil) | Este sitio |
|---|---|---|---|---|---|---|
| Arquitectura | Listados por provincia, cantón, barrio y código postal, más un perfil por profesional | Rankings por ciudad y problema, y artículos | Un perfil por profesional con reserva | Solo el perfil de directorio | Solo el perfil de directorio | 17 URLs: home, 6 servicios, sobre mí, contacto, recursos, Psicositas, talleres y 5 legales |
| Credenciales visibles | Marca de verificación; «CPPCR» en el título de muchos perfiles | Número del Colegio en algunas fichas | Número de licencia | «CPPCR» en el título | Grado académico y enfoques | «Código 10195», sin decir de qué colegio |
| Profundidad educativa | Baja | Alta (el artículo de límites tiene unas 2200 palabras) | Nula | Baja (unas 950 palabras de página) | Baja (unas 800) | Baja: servicios de 256 a 300 palabras; recursos sin publicar |
| JSON-LD | Perfil: Person, ProgramMembership y EducationalOrganization. Listado: SearchResultsPage e ItemList | Artículo: NewsArticle y FAQPage. Ranking: BlogPosting | Ninguno en el HTML inicial | El del directorio | El del directorio | Organization, Person, WebSite, Service y BreadcrumbList, más un tipo inexistente (`Psychologist`, SEO-T-002) |
| Señales de confianza | Verificación, tarifa y modalidad | Autoría en los artículos | Reseñas, licencia y tarifa | Verificación y tarifa | Verificación y modalidades | Formación y términos publicados. Sin tarifa, sin reseñas y sin línea de crisis |
| Presencia local | Dirección en cada perfil y páginas por cantón | Páginas por ciudad | Dirección del consultorio | Barva de Heredia y virtual | San José y virtual | Dos sedes con mapa y coordenadas. Business Profile: desconocido |
| Fricción del CTA | Media: formulario o llamada desde la plataforma | Media | Baja: reserva en la plataforma | Media | Media | **Baja:** WhatsApp con mensaje prellenado y agenda en línea |

**Sobre las señales.** Las de `competitor-check.json` salen de expresiones regulares y tienen falsos positivos: la home del sitio marca «reseñas» sin tenerlas. Solo se afirma lo que se comprobó en el título, el H1, el JSON-LD o el resumen de la herramienta, y cada caso dice de dónde viene. Las tarifas vienen de ese resumen y no se verificaron perfil por perfil.

## Lo que hacen mejor que nosotros

1. **Están donde se busca.** Las profesionales independientes compiten con un perfil en Psychology Today o en Psicología y Mente, no con un sitio propio. El sitio no tiene hoy ningún perfil externo activo: el de Huli redirige al directorio general (`evidence/sesion-2/huli-perfil.txt`).
2. **Credenciales que verifica un tercero.** La marca de verificación del directorio y «CPPCR» en el título responden de entrada la pregunta «¿es psicóloga colegiada?». El sitio muestra un código sin decir de qué colegio.
3. **Precio visible.** Según el resumen de la herramienta, varios perfiles publican tarifas de ₡28 860 a ₡45 000 por sesión. El sitio no publica tarifa; hacerlo es una decisión de negocio (D-06).
4. **Cobertura por lugar y por problema.** Los directorios tienen una página por barrio y por problema. El sitio no debe imitarlo con páginas sin servicio real (`10`, descartadas), pero sí puede tener una página de terapia en línea.
5. **Profundidad informativa.** Psicología y Mente gana las búsquedas informativas por volumen y autoridad.

## Brechas del sitio

| Brecha | Hallazgo | Tarea |
|---|---|---|
| Sin perfiles externos activos y con la marca sin presencia | SEO-S-008, SEO-S-003 | IMP-030, IMP-017 |
| Credencial sin el nombre del Colegio ni nombre completo (art. 43 del Código de Ética) | SEO-S-003 | IMP-017 |
| Sin página de terapia en línea | SEO-S-006 | IMP-022 |
| Servicios cortos y sin información para decidir (duración, modalidad, cómo empieza, tarifa si se aprueba) | SEO-S-007 | IMP-023 |
| Sin línea de crisis, autoría, fecha ni fuentes | SEO-S-002, SEO-S-004 | IMP-016, IMP-018, IMP-019 |
| Sin reseñas, y sin una política ética para tenerlas | SEO-S-016 | IMP-031 |
| Business Profile desconocido | SEO-S-009 | IMP-029 |

## Ventajas legítimas

Son ventajas reales que no dependen de copiar a nadie:

1. **Sitio propio, indexable y técnicamente sano.** Tiene 17 URLs prerenderizadas, sin hallazgos P0, P1 ni P2 en la Sesión 1. Ninguno de los competidores de nicho observados (Villalobos y Casa Bienestar) tiene sitio propio.
2. **Una página por servicio.** Seis páginas con intención clara, que un perfil de directorio no puede tener. Hoy son cortas: la ventaja existe, pero hay que aprovecharla (IMP-023).
3. **Nicho distintivo y declarado.** Imagen corporal y conducta alimentaria, con un taller propio (BIP), más una formación poco común (Brainspotting y Terapia Breve Estratégica). Debe presentarse sin promesas de eficacia (`12`).
4. **Dos sedes reales y modalidad en línea.** Hay presencia física en Heredia y en San José, además de la atención en línea a todo el país.
5. **Contacto de baja fricción.** WhatsApp con mensaje prellenado y agenda en línea, frente al formulario del directorio.
6. **Voz y experiencia propias.** Los textos vienen del Word de la profesional, en primera persona. La guía de contenido útil de Google valora la experiencia de primera mano.
7. **Oferta para grupos.** Talleres y convenio EAP, que los perfiles individuales no muestran.

## Clasificación de las recomendaciones

| Recomendación | Clasificación | Fuente |
|---|---|---|
| Estar en directorios legítimos con datos idénticos a los del sitio | **Buena práctica sustentada** | `13` y `17` |
| No crear páginas por lugar o por problema para imitar a los directorios | **Requisito oficial** | https://developers.google.com/search/docs/essentials/spam-policies |
| Mostrar el nombre completo, el código y el Colegio | **Requisito** del art. 43 del Código de Ética del CPPCR (no de Google) | `evidence/sesion-2/codigo-etica-cppcr.txt` |
| Publicar la tarifa | **Opcional**, decisión de negocio | — |
| Ampliar los servicios y la página en línea | **Hipótesis por validar** | `10` |
