# 22 — Pendientes de aprobación

> Generado por `scripts/roadmap.mjs` (Sesión 2, 2026-12-03).

Son las decisiones que esta auditoría no puede tomar: datos que solo tiene la profesional, criterios éticos o legales y cambios de diseño. **Ningún dato de esta lista se inventó ni se supuso**, y las tareas que dependen de una decisión esperan a que esté resuelta.

Orden: primero las que desbloquean las tareas más prioritarias. La prioridad de una decisión es la más alta entre las tareas que desbloquea (`21`).

| ID | Decisión | Quién decide | Desbloquea | Prioridad | Dónde se analiza | Respuesta |
|---|---|---|---|---|---|---|
| D-01 | Nombre público completo y si se usa «Licda.» | Profesional | IMP-017, IMP-021, IMP-029, IMP-030 | P1 | `12` §1, `13`, `14` | |
| D-02 | Confirmar que 10195 es el código del CPPCR, la especialidad inscrita si la hay y si existe una consulta de colegiados en línea para enlazarla | Profesional | IMP-017, IMP-021, IMP-030 | P1 | `12` §1, `14`, `17` | |
| D-13 | Texto y ubicación del bloque de ayuda en crisis, y el enlace del footer | Profesional y diseño | IMP-016 | P1 | `12` §6 | |
| D-03 | Población que atiende (por ejemplo, edades) | Profesional | IMP-021, IMP-023 | P2 | `12` §7, `14` | |
| D-04 | Si atiende en línea a personas fuera de Costa Rica | Profesional | IMP-021, IMP-022 | P2 | `13`, `14` | |
| D-05 | Horario real por sede, o atención solo con cita | Profesional | IMP-023, IMP-029 | P2 | `12` §7, `13` | |
| D-06 | Publicar o no el precio de la sesión, y la política de primera sesión (art. 30 del Código de Ética) | Profesional | IMP-022, IMP-023 | P2 | `11`, `12` §7 | |
| D-07 | Qué no atiende o deriva | Profesional | IMP-023 | P2 | `10`, `12` §7 | |
| D-10 | Business Profile: si existe ficha, si cada sede cumple las tres condiciones de los coworkings y la dirección exacta | Profesional, con los coworkings | IMP-029 | P2 | `13` | |
| D-11 | Perfiles externos (Psychology Today, Psicología y Mente, Huli) y correo público | Profesional | IMP-021, IMP-030, IMP-033 | P2 | `11`, `13`, `14` | |
| D-14 | Reescritura de las afirmaciones clínicas, sus fuentes, la firma y la fecha, y la descripción de Brainspotting y Terapia Breve Estratégica | Profesional | IMP-018, IMP-019, IMP-023, IMP-027 | P2 | `12` §3 y §4, `15` | |
| D-16 | Página de terapia en línea (validación del art. 44 y plataforma) y temas del calendario editorial | Profesional | IMP-022, IMP-027 | P2 | `15` | |
| D-17 | Revisión legal de la política de privacidad y persona responsable de los datos | Profesional, con asesoría legal | IMP-020 | P2 | `12` §5 | |
| D-21 | Año de inicio de la experiencia y años de cada formación | Profesional | IMP-019 | P2 | `12` §2 | |
| D-22 | Acceso a Search Console y quién administra el DNS en Squarespace | Profesional, con quien administre el dominio | IMP-001 | P2 | `18`, `inputs/gsc/gsc-notas.md` | |
| D-09 | Psicositas: qué son (art. 45), precio y envío, y si la galería se indexa (incluye la decisión pendiente de la Sesión 1 sobre las fotos) | Profesional | IMP-015, IMP-028 | P3 | `10`, `15` | |
| D-12 | Testimonios y reseñas: consultar a la Fiscalía del CPPCR antes de pedir o publicar cualquiera | Profesional, con la Fiscalía del CPPCR | IMP-031 | P3 | `12` §8, `13` | |
| D-15 | H1, titles y metas propuestos | Profesional y diseño | IMP-024 | P3 | `12`, `15` | |
| D-18 | Herramienta de medición (A, B o C de `18`) y consentimiento | Profesional; con asesoría legal si se elige la C | IMP-010, IMP-032 | P3 | `18` | |
| D-19 | `/recursos`: publicar el primer artículo o sacarla del índice mientras tanto | Profesional | IMP-025 | P3 | `12`, `15` | |
| D-08 | Si la evaluación de idoneidad mental es un servicio que ofrece | Profesional | IMP-034 | P4 | `12` §4, `15` | |
| D-20 | Talleres: qué incluye cada uno, el formato para empresas y cómo se piden | Profesional | IMP-026 | P4 | `15` | |

## Para empezar

Cuatro decisiones desbloquean los dos P1 y la medición: **D-13** (bloque de crisis), **D-01** y **D-02** (identificación) y **D-22** (Search Console). Con ellas se pueden hacer los tres primeros quick wins de `21`. Los quick wins 4 a 7 no necesitan ninguna decisión.

## Borradores esperando revisión

Páginas ya integradas en el código con `noindex`. No se publican hasta resolver lo que sigue.

- **IMP-022, /terapia-en-linea** (2026-12-09). Revisión clínica del texto; D-16 (art. 44 y plataforma); D-13 (texto de crisis que usa la página); D-04 y D-06 si se quieren mencionar; 9 marcadores; aprobación de diseño de los tres enlaces nuevos (tarjeta en /servicios, botón en /contacto y botón en las seis áreas). Borrador: `contenido/terapia-en-linea.md`. Pasos para publicar: `pr/contenido-terapia-en-linea.md`.
- **IMP-027, /recursos/limites-sin-culpa** (2026-12-09). Revisión clínica del texto; D-13 (texto de crisis, que aquí separa límites de violencia); 5 marcadores; aprobación de diseño de los tres enlaces nuevos (botón «Leer la guía» en /recursos, botón en /autocuidado-limites-autoestima y botón en el Taller de Límites de /talleres). Borrador: `contenido/limites-sin-culpa.md`. Pasos para publicar: `pr/contenido-limites-sin-culpa.md`.
- **IMP-027, /recursos/relacion-con-la-comida** (2026-12-09). Primero, la revisión de las filas 5 a 7 de `12` en el servicio (condición previa del calendario); revisión clínica con cuidado especial (TCA); D-13; D-03; 5 marcadores; aprobación de diseño del botón «Guía: relación con la comida» en /imagen-corporal-conducta-alimentaria. Borrador: `contenido/relacion-con-la-comida.md`. Pasos para publicar: `pr/contenido-relacion-con-la-comida.md`.
- **IMP-027, /recursos/primera-sesion** (2026-12-10). Condición previa del calendario pendiente: el bloque de crisis en /terapia-depresion; revisión de la profesional (sin afirmaciones clínicas nuevas); D-13; D-06 si se publica la tarifa; 5 marcadores; aprobación de diseño de los enlaces de texto en la home y /sobre-mi y de los tres botones del cierre del artículo. Borrador: `contenido/primera-sesion.md`. Pasos para publicar: `pr/contenido-primera-sesion.md`.
- **IMP-027, /recursos/imagen-corporal-positiva** (2026-12-10). Revisión clínica (fuentes: tres resúmenes de PubMed); D-13; D-03; 4 marcadores; aprobación de diseño de los tres enlaces nuevos («Leer la guía» en la tarjeta «Relación amable con el cuerpo» de /recursos, botón en /imagen-corporal-conducta-alimentaria y botón en el taller BIP de /talleres). La condición previa de mayo (D-14) es de /terapia-trauma. Borrador: `contenido/imagen-corporal-positiva.md`. Pasos para publicar: `pr/contenido-imagen-corporal-positiva.md`.
- **IMP-027, /recursos/ansiedad-cuando-pedir-ayuda** (2026-12-10). Revisión clínica (fuentes: OMS y NHS, leídas completas); D-13; 4 marcadores, entre ellos si la tarjeta de respiración de /recursos apunta al artículo; aprobación de diseño del botón «Guía: ansiedad, cuándo pedir ayuda» en /terapia-ansiedad. La condición previa de junio (revisión semestral con Search Console) espera datos. Borrador: `contenido/ansiedad-cuando-pedir-ayuda.md`. Pasos para publicar: `pr/contenido-ansiedad-cuando-pedir-ayuda.md`.

## Aprobaciones de diseño

AGENTS.md pide no cambiar el diseño sin una solicitud explícita. Estas tareas lo cambian y necesitan esa aprobación, además de la de contenido:

- **IMP-013:** Mapas de /contacto sin 450 KB de JavaScript.
- **IMP-014:** Contraste de las etiquetas de sección en /contacto.
- **IMP-016:** Bloque de ayuda en crisis.
- **IMP-024:** H1, titles y metas propuestos.

## Aprobación de cada tarea

Resolver una decisión no aprueba la tarea. La columna **Aprobado** de `21` registra qué tareas se pueden implementar.
