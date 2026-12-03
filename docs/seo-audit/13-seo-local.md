# 13 — SEO local (E5)

**Sin acceso a Business Profile.** No se sabe si existe una ficha (`negocio.md`: «Desconocido»). Este documento dice qué permiten las directrices de Google y qué hay que confirmar antes de tocar nada. No se creó, editó ni reclamó ninguna ficha.

Las directrices citadas se leyeron el 2026-12-03 en https://support.google.com/business/answer/3038177?hl=en (en inglés; las frases de abajo son paráfrasis).

## Dos estrategias distintas

La atención en línea y la presencial se buscan de formas diferentes y no deben mezclarse.

### A. Atención en línea (todo el país)

- **No tiene Business Profile propio.** Una ficha solo se justifica donde la profesional recibe a las personas. Abrir una para la atención en línea, sin una dirección real donde se atiende, no corresponde.
- **Dónde compite:**
  - una página propia, `/terapia-en-linea` (`15`);
  - los filtros «en línea» de los directorios, como Psychology Today y el ranking online de Psicología y Mente (`11`);
  - el `areaServed` de Costa Rica en los datos estructurados de la organización (`14`).
- **Sin páginas por cantón.** Las personas de cantones sin sede llegan por la modalidad en línea. Crear páginas por lugar sin servicio real sería *doorway abuse* (https://developers.google.com/search/docs/essentials/spam-policies).
- **Pendiente:** ¿atiende en línea a personas fuera de Costa Rica? (D-04). Si la respuesta es sí, se menciona en la página; no cambia la estrategia local.

### B. Atención presencial (Heredia y San José)

Las dos sedes son coworkings: Tree Cowork, en Barrio Corazón de Jesús (Heredia), y Tree Armonioso, en Barrio González Lahmann, Catedral (San José). Datos en `src/data/content.js:19-56`.

**Elegibilidad.** Las directrices permiten una oficina en un coworking **solo si se cumplen las tres condiciones**:

| Condición de Google | ¿Se cumple? | Quién lo confirma |
|---|---|---|
| Señalización clara del negocio en el lugar. Para mostrar la dirección, Google pide además un rótulo fijo y permanente con el nombre | Desconocido | La profesional (D-10) |
| Recibe a las personas en ese lugar durante el horario que declara | Probable (hay atención presencial), pero con qué horario | La profesional (D-05, D-10) |
| Hay personal del negocio en el lugar durante ese horario | Desconocido si atiende solo con cita | La profesional (D-10) |

**Lo que las directrices excluyen:** las oficinas virtuales (una dirección rentada donde no se opera) no son elegibles. **Nunca** se usa una dirección donde no se atiende.

**Si las sedes cumplen:**

1. **Nombre.** Cuando una profesional es la única cara pública de una marca, las directrices recomiendan una sola ficha compartida, con el formato «[marca]: [nombre de la profesional]». Por ejemplo: «Volver al Presente: Marcela Zamora [apellido, si se aprueba]» (D-01).
   - Se puede incluir el título («Licda.»).
   - No se agregan servicios ni ubicaciones al nombre.
   - No se crea una ficha por especialidad.
2. **Una ficha por sede.** Las directrices prohíben más de una ficha por ubicación. Si una sola sede cumple las condiciones, se crea solo esa.
3. **Categoría.** Las directrices piden elegir una categoría principal que describa el negocio, lo más específica posible. Hay que verificar en el selector que exista «Psicólogo» y usarla como principal; no se inventa una categoría. Fuente: https://support.google.com/business/answer/7249669?hl=en
4. **Horario.** Las directrices dicen que los negocios que **atienden solo con cita no deberían indicar horario**. Si es el caso, la ficha va sin horario y el sitio tampoco publica `openingHoursSpecification` (`14`). Si hay un horario fijo de atención, se publica igual en la ficha, en el sitio y en el JSON-LD (D-05).
5. **Contenido de la ficha:**
   - el enlace al sitio debería llevar a `/contacto#heredia` o `/contacto#san-jose`;
   - las fotos deben ser reales de la sede, como las que ya usa el sitio;
   - la descripción no lleva promesas terapéuticas (`12`).

**Si no cumplen:** no se crea ninguna ficha. La búsqueda local se trabaja con la página de contacto, los directorios y el NAP coherente. Es una desventaja real en el Local Pack, pero inventar una presencia física sería peor: va contra las directrices y puede terminar en la suspensión de la ficha.

## NAP (nombre, dirección y teléfono)

Los datos deben ser idénticos en el sitio, en Business Profile, en los directorios y en las redes.

| Dato | Valor actual en el sitio | Pendiente |
|---|---|---|
| Nombre | «Volver al Presente» y «Marcela Zamora» | Nombre completo y forma exacta (D-01) |
| Dirección, Heredia | Tree Cowork, Barrio Corazón de Jesús, Heredia | Señas exactas que se publican y si se pueden publicar (D-10) |
| Dirección, San José | Tree Armonioso, Barrio González Lahmann, Catedral, San José | Lo mismo |
| Teléfono | +506 8565 0659 (`content.js:3-8`) | Ninguno |
| Correo | No se publica | Decidir si se publica uno (D-11) |

**Inconsistencia conocida.** Según el resumen de la herramienta de búsqueda, el perfil de Huli que ya no existe ubicaba la consulta en San Pablo de Heredia. Si se crea otra vez, debe usar las sedes actuales.

## Páginas de ubicación en el sitio

- **Quedan dentro de `/contacto`**, con un ancla por sede (`#heredia` y `#san-jose`). Hoy las tarjetas de sede no tienen `id` (`Contacto.jsx:168`): hay que añadirlo.
- **Qué lleva cada sede:**
  - las señas y el nombre del coworking;
  - el horario real, si existe;
  - cómo llegar (Maps y Waze, que ya están);
  - accesibilidad y estacionamiento, si la profesional los confirma;
  - la agenda de esa sede, que ya existe.
- **Una página aparte por sede** se justifica solo con información propia y útil que no quepa en `/contacto`. Si no, sería una página casi vacía que repite datos y se acerca a una *doorway page*.

## Directorios legítimos

Solo se proponen directorios que existen y que aparecen en las búsquedas observadas. Las condiciones de cada uno (costo, verificación, permanencia) no se revisaron y hay que confirmarlas antes de inscribirse.

| Directorio | Verificado que existe | Por qué | Condiciones |
|---|---|---|---|
| Psychology Today Costa Rica (canónico en psicologiahoy.com) | Sí (`competitor-check.json`) | Aparece en 5 de las 6 búsquedas para contratar observadas, con filtro de atención en línea | Por verificar |
| Psicología y Mente, directorio | Sí | Rankings por ciudad, por problema y en línea | Por verificar |
| Huli | Sí (el perfil anterior responde 301) | Plataforma de salud costarricense con reseñas y reserva | Por verificar |
| Consulta de colegiados del CPPCR | **No se pudo verificar** (psicologiacr.com respondía 521) | Sería la verificación más fuerte de la colegiatura | Por verificar (D-02) |

No se proponen directorios genéricos de empresas ni intercambios de enlaces (`17`).

## Reseñas: estrategia ética

**Por qué no se recomienda pedirlas todavía:**

1. **Código de Ética del CPPCR.** No regula las reseñas en línea, y el art. 30 prohíbe procurarse trabajo con ventajas para el cliente o para terceros (`evidence/sesion-2/codigo-etica-cppcr.txt`). Si pedir reseñas a pacientes es compatible con la ética profesional, lo decide la Fiscalía del Colegio, no este documento (D-12).
2. **La relación terapéutica es asimétrica.** Pedirle una reseña a una persona en proceso puede sentirse como una obligación.
3. **Secreto profesional (arts. 32 y 33).** Responder una reseña puede confirmar que alguien es paciente.

**Si la Fiscalía lo valida:**

- **Pedir solo de forma neutral.** Google permite pedir reseñas con un enlace o un código QR (https://support.google.com/business/answer/3474122?hl=en). Se pide igual a todas las personas, al terminar el proceso y nunca durante la sesión.
- **Nunca** ofrecer descuentos, regalos ni ventajas, filtrar a quién se le pide según si quedó contenta, ni redactar la reseña por la persona. Google lo prohíbe en su política de participación falsa (https://support.google.com/contributionpolicy/answer/7400114) y el art. 30 también.
- **Responder sin confirmar ni negar la relación terapéutica.** Por ejemplo: «Gracias por tu comentario. Por confidencialidad no comentamos casos.»
- **Nada de marcado de reseñas** (`aggregateRating`, `Review`) en el sitio: las reseñas sobre el propio negocio no son elegibles (`14`).

**Si no lo valida:** no hay estrategia de reseñas. La confianza se construye con credenciales verificables, contenido con fuentes y perfiles externos coherentes. Las reseñas que lleguen solas se responden con la misma regla de confidencialidad.

## Clasificación de las recomendaciones

| Recomendación | Clasificación | Fuente |
|---|---|---|
| Ficha solo en sedes que cumplan las tres condiciones del coworking; nunca oficinas virtuales | **Requisito oficial** | https://support.google.com/business/answer/3038177?hl=en |
| Nombre «[marca]: [profesional]», sin servicios ni ubicaciones | **Requisito oficial** (directriz de nombre y de profesionales) | Ídem |
| Sin horario si se atiende solo con cita | **Recomendación oficial** | Ídem |
| Categoría principal lo más específica posible | **Recomendación oficial** | https://support.google.com/business/answer/7249669?hl=en |
| NAP idéntico en todos lados | **Buena práctica sustentada** | — |
| Sin páginas por cantón | **Requisito oficial** | Políticas de spam |
| Sin incentivos ni filtrado de reseñas | **Requisito oficial** | https://support.google.com/contributionpolicy/answer/7400114 |
| Pedir reseñas solo si la Fiscalía lo valida | **Hipótesis por validar** (ética profesional) | Código de Ética del CPPCR, arts. 30, 32 y 33 |
| Inscribirse en directorios | **Buena práctica sustentada**, con las condiciones por verificar | `11` |
