# 12 — E-E-A-T y YMYL (E4)

## Qué es y qué no es

- **E-E-A-T no es una puntuación ni un factor único de ranking.** Google lo dice así en su guía de contenido útil: E-E-A-T no es un factor de ranking específico. Sus sistemas usan una mezcla de señales para identificar contenido con buena experiencia, conocimiento, autoridad y confianza, y la confianza es lo más importante. Fuente: https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en
- **Este sitio es YMYL.** La misma guía llama «Your Money or Your Life» a los temas que pueden afectar de forma significativa la salud de las personas, y les da más peso a esas señales. La salud mental entra de lleno.
- **Para qué sirve este documento:** ver qué le falta al sitio para que una persona, y los sistemas de Google, puedan confiar en él. No calcula ninguna nota.

Este documento solo diagnostica y propone. Todo lo que cambia textos clínicos o datos de la profesional requiere su aprobación; la lista está al final.

## 1. Identificación de la profesional

| Qué | Estado actual | Problema |
|---|---|---|
| Nombre | «Marcela Zamora» en todo el sitio | El art. 43 del Código de Ética del CPPCR pide el **nombre completo** en la publicidad de servicios. Además, en buscadores compite con una documentalista homónima y con psicólogas homónimas de otros países (`11`) |
| Código profesional | «Código 10195» (`content.js:212`, en Sobre mí) | No dice de qué colegio. «Código 10195 del Colegio de Profesionales en Psicología de Costa Rica» cumpliría el art. 43 y desambiguaría |
| Grado académico | «Licenciada en Psicología, Universidad de Costa Rica» (`content.js:212`) | Correcto. Falta la especialidad inscrita en el Colegio, si la hay (D-02) |
| Contacto | Teléfono y WhatsApp en el footer; agenda de PsicoCEO | No hay correo electrónico público. El art. 43 lo menciona entre los datos que la publicidad *puede* incluir; no es obligatorio |
| Dirección | Dos sedes en `/contacto`, con mapa | Correcto. Falta coherencia con los perfiles externos (`13`) |
| Quién es la marca | «Volver al Presente» y «Psico Marcela Zamora» | El art. 43 pide que los centros o agrupaciones identifiquen a sus profesionales. Hoy se identifica a una sola profesional, que es lo que corresponde |

Fuente: `evidence/sesion-2/codigo-etica-cppcr.txt`, art. 43.

## 2. Sobre mí (`/sobre-mi`)

**Lo que está bien:**

- relato en primera persona, con foto;
- formación con institución: UCR, Centro di Terapia Strategica, Serendipitá y Ductum;
- habilitaciones para evaluaciones de idoneidad mental;
- misión, visión y valores.

Es la página con más texto propio del sitio: 778 palabras en `<main>`.

**Lo que falta:**

1. **Años de la formación.** Ninguno de los estudios dice cuándo se cursó (`SobreMi.jsx:134-147`). Con los años, «más de 12 años de experiencia» (`content.js:147`) se podría comprobar y no quedaría desactualizado. Basta con el año en que empezó a ejercer (D-21).
2. **Verificación externa.** No hay enlace a la consulta de colegiados del CPPCR, si el Colegio la ofrece en línea. No se pudo comprobar: psicologiacr.com respondía 521 (D-02).
3. **H1 descriptivo.** El H1 es el saludo del Word. Una persona que llega desde Google no ve de entrada «Marcela Zamora, psicóloga» (SEO-S-012, D-15).
4. **Enfoques explicados.** Terapia Breve Estratégica, Brainspotting y psicoterapia basada en evidencia aparecen como títulos, sin una frase que diga qué son y para qué se usan. Cualquier descripción de eficacia lleva fuente (sección 4).

## 3. Autoría y fechas

- **Hoy no hay autoría ni fecha visibles** en ninguna página de servicio. La única pista de autoría es la marca del sitio.
- **Por qué importa.** La guía de contenido útil propone preguntarse «quién creó el contenido» y recomienda una firma (*byline*) donde el lector la espere. Para fechas, Google recomienda mostrar una fecha visible y usar `datePublished` y `dateModified` en los datos estructurados. Fuentes: https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en y https://developers.google.com/search/docs/appearance/publication-dates?hl=en
- **Propuesta.** Una línea al final de cada servicio y de cada artículo: «Escrito por [nombre completo], psicóloga, código 10195 del CPPCR. Última revisión: [fecha]». Enlaza a `/sobre-mi`.
- **Condiciones de la fecha.** Debe ser la de la última revisión real del contenido, no la del build (el mismo problema que SEO-T-003 con el sitemap). Si se usa `dateModified` en el JSON-LD, tiene que coincidir con la visible (`14`).

## 4. Afirmaciones clínicas que necesitan fuente o ajuste

**Criterio.** Las metáforas y las descripciones en segunda persona («te angustia…») no son afirmaciones de hecho y pueden quedarse. Necesitan fuente, o una redacción que no prometa, las que dicen que algo **funciona**, **causa** algo o es **la indicación** para un problema.

**Sobre las fuentes sugeridas.** Se comprobó que las páginas existen (`evidence/sesion-2/referencias-s2.log`), pero **no** qué recomiendan exactamente. Por eso se citan como «fuente sugerida, a verificar». Si nadie verifica el pasaje concreto, la afirmación queda «requiere fuente».

| # | Dónde | Qué dice (resumen) | Riesgo | Propuesta | Fuente |
|---|---|---|---|---|---|
| 1 | `content.js:495` (Depresión, «¿Es para vos?») | Menciona como señal de alerta las ideas de no querer vivir | **Alto.** Nombra la ideación suicida sin decir adónde pedir ayuda | Bloque de ayuda en crisis en esa página y un acceso desde todo el sitio (sección 6) | Guía de la OMS para medios sobre suicidio (2023), que recomienda informar dónde pedir ayuda: https://www.who.int/publications/i/item/9789240076846 |
| 2 | `content.js:517-518` (Depresión, FAQ) | «¿Necesito medicación? A veces sí; lo valoramos…» | **Medio.** Puede leerse como que la psicóloga decide sobre la medicación | Aclarar que la medicación la valora y la prescribe un médico, y que ella refiere y coordina | Alcance profesional: requiere redacción de la profesional |
| 3 | `content.js:350` (Trauma) | «Procesamiento gradual de recuerdos con enfoques basados en evidencia» | **Medio.** No dice qué enfoques. Junto a Brainspotting (`content.js:214`), puede dar a entender que Brainspotting es uno de ellos | Nombrar los enfoques que usa y no presentar Brainspotting como «basado en evidencia» | Fuente sugerida, a verificar: NICE NG116 (https://www.nice.org.uk/guidance/ng116) y hoja informativa de la OMS sobre TEPT. Para Brainspotting: **requiere fuente** |
| 4 | `content.js:501` (Depresión) | «Terapia basada en evidencia, por ejemplo activación conductual, TCC o ACT» | Medio | Mantenerla solo si la fuente respalda cada enfoque nombrado | Fuente sugerida, a verificar: NICE NG222 (https://www.nice.org.uk/guidance/ng222) |
| 5 | `content.js:314-315` (Imagen corporal, FAQ) | «¿Acompañás TCA? Sí, con enfoque clínico y derivaciones» | Medio. Los TCA pueden requerir atención médica y nutricional | Decir con quién coordina (medicina, nutrición) y cuándo se refiere | Fuente sugerida, a verificar: NICE NG69 (https://www.nice.org.uk/guidance/ng69) |
| 6 | `content.js:299` (Imagen corporal) | Regulación emocional para cortar el ciclo restricción-atracón-culpa | Medio. Presupone un modelo clínico sin nombrarlo | Mantener con fuente, o describir el objetivo sin el modelo | **Requiere fuente** (sugerida, a verificar: NICE NG69) |
| 7 | `content.js:295` (Imagen corporal, impacto) | Incluye «efecto rebote» y desgaste físico | Bajo-medio | Fuente o quitar «efecto rebote» | **Requiere fuente** |
| 8 | `content.js:164` (Forma de trabajo) | «…herramientas que funcionan» | Medio. Afirma eficacia sin matices, aunque la misma frase dice «No prometo resultados rápidos» | «Herramientas con respaldo en la investigación» | Redacción. La fuente sería la de cada herramienta |
| 9 | `content.js:452` (Estrés) | «…microdescansos que sí recuperan» | Bajo | Quitar «que sí recuperan» o citar | **Requiere fuente** |
| 10 | `content.js:244` (Ansiedad, impacto) | Consecuencias de la ansiedad (aislamiento, sueño, concentración…) | Bajo | Mantener; citar si se amplía | Fuente sugerida, a verificar: OMS, hoja informativa sobre trastornos de ansiedad |
| 11 | `content.js:346` (Trauma, impacto) | Uso de «anestésicos» como trabajo, comida o sustancias | Bajo | Mantener; citar si se amplía | Fuente sugerida, a verificar: OMS, hoja informativa sobre TEPT |
| 12 | `content.js:447` (Estrés, impacto) | El estrés puede derivar en ansiedad o depresión | Bajo | Mantener con «puede»; citar si se amplía | Fuente sugerida, a verificar: OMS, hoja informativa sobre depresión |
| 13 | `content.js:161`, `content.js:195`, `Home.jsx:99`, `FAQ.jsx:77` | «Basada en evidencia» como descripción del enfoque | Bajo. Describe un enfoque, respaldado por la especialización de Ductum (`content.js:215`) | Mantener. En Sobre mí, enlazarlo con esa formación | La propia formación |
| 14 | `content.js:325` y `content.js:528` (meta descriptions) | «…para salir del ciclo de culpa y recuperar bienestar», «…para recuperar energía, sentido…» | Bajo-medio. Suenan a resultado prometido en el fragmento de Google | Describir el acompañamiento sin prometer un resultado | Redacción |
| 15 | `content.js:147` | «Más de 12 años de experiencia» | Bajo. Queda desactualizado con el tiempo | Anclarlo a un año de inicio (D-21) | Dato de la profesional |
| 16 | `content.js:219-220` | Habilitaciones para evaluar idoneidad mental | Bajo | Decir qué entidad las otorga, si se publica el servicio (D-08) | Dato de la profesional |

Las metáforas de ansiedad (`content.js:233`) y depresión (`content.js:488-490`) se pueden quedar: son psicoeducación y se presentan como imágenes, no como datos.

## 5. Privacidad (Ley 8968)

- **Qué dice la ley.** La Ley 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales trata la información de salud como dato sensible y reconoce los derechos de acceso, rectificación y supresión. Texto: https://www.archivonacional.go.cr/web/normativa/ley8968.docx
- **Qué hay hoy.** La política de privacidad tiene 3 párrafos y unas 70 palabras (`LegalPrivacidad.jsx:17-25`). Dice que:
  - los datos se usan solo para responder y coordinar;
  - PsicoCEO registra las visitas con identificadores de sesión, y lo que se comparte por WhatsApp o por la agenda se procesa en esos servicios (`content.js:137`);
  - no se venden datos;
  - se puede pedir por WhatsApp que se actualicen o eliminen los datos enviados.

Lo que falta, como estructura para que la revise una persona con formación legal. **No es asesoría legal.**

1. Quién es la persona responsable de los datos, con su identificación y un medio de contacto que no sea solo WhatsApp.
2. Qué datos se recogen en cada canal: WhatsApp, la agenda de PsicoCEO, el seguimiento de PsicoCEO y LeadConnector, los mapas de Google y Google Fonts.
3. Para qué se usan, por cuánto tiempo y con qué base: consentimiento, o la relación terapéutica.
4. Qué terceros procesan datos y dónde: PsicoCEO, LeadConnector, Meta (WhatsApp) y Google (Maps y Fonts). Hoy se nombran PsicoCEO y WhatsApp, sin decir que WhatsApp es de Meta.
5. Cómo se ejercen los derechos de acceso, rectificación y supresión, y en qué plazo. Hoy solo se ofrece pedir por WhatsApp la actualización o la eliminación.
6. Que el expediente clínico no pasa por el sitio y se rige por el secreto profesional (arts. 32 y 33 del Código de Ética).
7. Fecha de la última actualización.

**Recomendación práctica.** El mensaje prellenado de WhatsApp («Hola, me gustaría agendar una sesión…», `content.js:140-141`) está bien porque no pide datos de salud. Conviene mantenerlo así y no añadir formularios que pidan el motivo de consulta.

## 6. Descargo y ayuda en crisis

**Qué hay hoy.** El aviso legal dice que el contenido no sustituye una evaluación, y recomienda buscar atención inmediata «por los canales de salud correspondientes», **sin dar ningún número** (`AvisoLegal.jsx:22-26`). Solo se llega desde el footer.

**Línea de crisis verificada:**

| Línea | Número | Horario | Fuente |
|---|---|---|---|
| Emergencias | 9-1-1 | Siempre | Directorio de Salud Mental de la Oficina de Bienestar y Salud de la UCR, actualizado en mayo de 2026 |
| «Aquí Estoy», del CPPCR | 800-AQUÍ ESTOY (800-2737869), gratuita | Lunes a viernes de 2 p. m. a 10 p. m.; sábados de 9 a. m. a 4 p. m. | El mismo directorio. Atiende crisis de ansiedad, signos de depresión y riesgo suicida, entre otras situaciones |

- Evidencia: `evidence/sesion-2/lineas-crisis.txt`.
- **Reverificar antes de publicar.** La publicación del propio CPPCR sobre el número nuevo respondía HTTP 521 el 2026-12-03.
- **No usar la guía del MEP de 2025.** Trae el número anterior, 2272-3774, y una línea de la época del COVID-19.

**Propuesta de bloque.** Texto a aprobar por la profesional (D-13):

> **¿Estás en peligro o pensando en hacerte daño?** Llamá al **9-1-1**. También podés llamar gratis a la línea **Aquí Estoy** del Colegio de Profesionales en Psicología: **800-2737869** (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.). Este sitio y el WhatsApp no son canales de emergencia.

**Dónde ponerlo:**

1. En `/terapia-depresion`, junto a la señal de alerta (P1).
2. En `/terapia-trauma` y `/terapia-ansiedad`.
3. En el aviso legal, en lugar de la frase genérica.
4. Un enlace breve en el footer para todo el sitio, por ejemplo «Ayuda en crisis».

El texto no describe métodos ni usa lenguaje sensacionalista, como pide la guía de la OMS. Agregar este bloque cambia el diseño del footer: requiere aprobación (AGENTS.md).

**Descargo en servicios y artículos.** Una línea al final: «Este contenido es informativo y no sustituye una evaluación profesional.» Ya existe en el aviso legal; se trata de que esté donde se lee.

## 7. Transparencia

**Lo que ya existe** en los términos y condiciones:

- pago el día anterior;
- medios de pago;
- sin reembolsos;
- puntualidad;
- recargo de ₡15 000 por ausencia.

En el FAQ está la duración de la sesión (unos 50 minutos, `FAQ.jsx:65`). **Es más de lo que muestran muchos perfiles de directorio.**

**Lo que falta:**

- **La tarifa de la sesión.** Publicarla es decisión de negocio (D-06). Si se ofrece una primera sesión con descuento, consultarlo antes: el art. 30 del Código de Ética prohíbe procurarse trabajo «mediante descuentos u otras ventajas».
- **Quién atiende el WhatsApp y en cuánto tiempo se responde.** Una frase en `/contacto`.
- **Horarios reales por sede y modalidad** (D-05). También los pide Business Profile (`13`).
- **Población que atiende** (D-03) y **servicios que no ofrece** (D-07). Evita consultas que no corresponden y deja claro el alcance.

## 8. Testimonios y reseñas

- **Código de Ética del CPPCR.** No menciona testimonios ni reseñas; el art. 43 limita lo que puede decir la publicidad y el art. 30 prohíbe captar clientela con ventajas. Por eso, **cualquier testimonio en el sitio queda «requiere validación ética»** hasta consultarlo con la Fiscalía del Colegio (D-12).
- **Secreto profesional (arts. 32 y 33).** Publicar un testimonio, o responder una reseña, confirma que alguien fue paciente. Las respuestas a reseñas nunca deben confirmar ni negar esa relación.
- **Google.** Las reseñas que el propio negocio publica sobre sí mismo (*self-serving*) no pueden generar estrellas en los resultados, aunque vengan de un widget de terceros. Fuente: https://developers.google.com/search/docs/appearance/structured-data/review-snippet. Las reseñas incentivadas o falsas violan la política de participación falsa: https://support.google.com/contributionpolicy/answer/7400114
- **Recomendación.** No publicar testimonios ni marcado de reseñas en el sitio mientras la Fiscalía no lo valide. Si lo valida, solo con consentimiento escrito, sin datos clínicos, sin editar y sin incentivos. La estrategia de reseñas de Google Business Profile está en `13`.

## Cambios que requieren aprobación de la profesional

| # | Cambio | Decisión | Sección |
|---|---|---|---|
| 1 | Mostrar el nombre completo y «código 10195 del CPPCR» | D-01, D-02 | 1 |
| 2 | Añadir años a la formación y el año de inicio de la experiencia | D-21 | 2 |
| 3 | Cambiar el H1 de Sobre mí | D-15 | 2 |
| 4 | Agregar firma y fecha de revisión a servicios y artículos | D-14 | 3 |
| 5 | Reescribir las afirmaciones 2 a 9 y 14 de la tabla, y añadir las fuentes | D-14 | 4 |
| 6 | Redactar la descripción de Brainspotting y Terapia Breve Estratégica sin afirmaciones de eficacia | D-14 | 2 y 4 |
| 7 | Ampliar la política de privacidad, con revisión legal | D-17 | 5 |
| 8 | Texto y ubicación del bloque de ayuda en crisis, más el enlace del footer (también es un cambio de diseño) | D-13 | 6 |
| 9 | Publicar la tarifa y la política de primera sesión | D-06 | 7 |
| 10 | Publicar horarios, población y servicios que no ofrece | D-03, D-05, D-07 | 7 |
| 11 | Testimonios: consultar a la Fiscalía antes de publicar cualquiera | D-12 | 8 |

## Clasificación de las recomendaciones

| Recomendación | Clasificación |
|---|---|
| Bloque de ayuda en crisis donde se menciona la ideación suicida | **Buena práctica sustentada** (guía de la OMS para medios). Google no la exige |
| Firma, fecha visible y `dateModified` coherente | **Recomendación oficial** (contenido útil y fechas de publicación) |
| Nombre completo, código y Colegio | **Requisito** del Código de Ética del CPPCR (art. 43), no de Google |
| Fuentes para las afirmaciones clínicas | **Buena práctica sustentada** (art. 42 del Código de Ética y la guía de contenido útil) |
| No publicar reseñas propias con marcado | **Requisito oficial**: no son elegibles para resultados enriquecidos |
| Política de privacidad completa | **Requisito legal** (Ley 8968) por confirmar con asesoría; no es un requisito de Google |
| Publicar la tarifa | **Opcional** |
