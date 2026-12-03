# 10 — Keywords e intención (E2)

**Archivos.** El mapa completo está en `data/keyword-map.csv`: 28 búsquedas en 18 clusters, con las columnas que pide el plan. Lo genera `scripts/estrategia-datos.mjs`, que además comprueba las columnas, los valores permitidos y que ninguna fila traiga cifras de volumen. La evidencia de las búsquedas está en `evidence/sesion-2/serp-observaciones.md`.

## Cómo se describe la demanda

- **No hay datos de Search Console** (E1), así que no hay impresiones, clics ni posiciones propias.
- **No se usan volúmenes, dificultad, CPC ni posiciones.** No hay una fuente que los respalde y el plan prohíbe inventarlos.
- **Cada fila dice de dónde sale su demanda.** De más fuerte a más débil:
  - **GSC:** ninguna fila, por ahora.
  - **Competidores:** otro sitio tiene una página dedicada a esa búsqueda.
  - **Búsqueda web observada:** la herramienta devolvió páginas pensadas para esa búsqueda. Prueba que otros sitios invierten en ella, no cuánta gente la busca.
  - **Contenido actual:** el término ya está en el sitio.
  - **Hipótesis:** no hay evidencia.
- **Confianza.** Es media cuando la competencia observada confirma la intención y baja cuando la fila es una hipótesis. Ninguna fila tiene confianza alta en la demanda; la única «alta» (Psicositas) es alta en que *no* hay demanda.
- **Cuándo se revisa.** Cuando lleguen las exportaciones de Search Console (lista al final de `18-medicion.md`), `evidencia_demanda` pasa a impresiones y clics de 16 meses y las prioridades se recalculan.

## Clusters y página dueña

Cada intención tiene una sola página dueña. Las demás páginas del mismo tema enlazan a ella y no compiten por la misma frase.

| Cluster | Página dueña | Intención | Prioridad |
|---|---|---|---|
| Marca | `/` y `/sobre-mi` | Navegacional | P1 (nombre), P2 («Volver al Presente»), P4 (Psicositas) |
| Psicóloga en Costa Rica | `/` | Transaccional | P1 |
| Terapia en línea | `/terapia-en-linea` (nueva) | Transaccional | P1 |
| Local Heredia | `/contacto#heredia` y Business Profile | Local | P1 |
| Local San José | `/contacto#san-jose` y Business Profile | Local | P1 |
| Local implícita («cerca de mí») | Business Profile, no una página | Local | P2 |
| Ansiedad | `/terapia-ansiedad` | Transaccional | P1 |
| Imagen corporal y alimentación | `/imagen-corporal-conducta-alimentaria`, más dos artículos | Transaccional e informativa | P1, P2 y P3 |
| Depresión | `/terapia-depresion` | Transaccional | P2 |
| Trauma (y Brainspotting) | `/terapia-trauma` | Transaccional y comercial | P2 y P3 |
| Autoestima y límites | `/autocuidado-limites-autoestima`, más un artículo pilar | Transaccional e informativa | P2 |
| Proceso y logística | `/recursos/primera-sesion` y `/contacto` (tarifas, si se aprueban) | Informativa y comercial | P2 y P3 |
| Estrés y perfeccionismo | `/estres-perfeccionismo` | Transaccional | P3 |
| Talleres | `/talleres` | Comercial | P3 |
| Idoneidad mental | `/evaluacion-idoneidad-mental`, solo si se ofrece | Transaccional | P3 |
| Informativas generales | `/recursos/...` | Informativa | P3 y P4 |
| Enfoques | `/sobre-mi` | Comercial | P4 |
| EAP | `/terminos-y-condiciones-eap` | Navegacional | P4 |

## Las 10 búsquedas prioritarias

| # | Búsqueda | Página | Por qué |
|---|---|---|---|
| 1 | psicóloga en Costa Rica | `/` | Intención de contratar y alcance nacional. La home ya la apunta en el title. Compite contra directorios, así que pesa más la entidad (nombre, credenciales, perfiles externos) que el texto |
| 2 | psicóloga en línea Costa Rica | `/terapia-en-linea` | Es la única modalidad con alcance nacional y hoy no tiene página, solo una tarjeta en `/contacto`. Psicología y Mente tiene un ranking dedicado, señal de que la búsqueda vale |
| 3 | psicóloga en Heredia | `/contacto#heredia` y Business Profile | Sede real en Barrio Corazón de Jesús. La búsqueda local se decide sobre todo en el Local Pack, que depende de Business Profile (`13-seo-local.md`) |
| 4 | psicóloga en San José | `/contacto#san-jose` y Business Profile | Sede real en Barrio González Lahmann. Psychology Today tiene páginas por barrio y por código postal |
| 5 | terapia para la ansiedad en Costa Rica | `/terapia-ansiedad` | El motivo de consulta más repetido en los perfiles observados. Psicología y Mente tiene rankings de ansiedad por provincia |
| 6 | psicóloga de imagen corporal, relación con la comida y TCA | `/imagen-corporal-conducta-alimentaria` | Nicho con poca competencia para contratar (tres perfiles de directorio) y diferenciador propio: el taller BIP |
| 7 | terapia para la depresión en Costa Rica | `/terapia-depresion` | Muy relevante, pero antes necesita el bloque de ayuda en crisis (SEO-S-002) |
| 8 | terapia para trauma (y Brainspotting) | `/terapia-trauma` | Formación declarada (Brainspotting fases 1 y 2) que, según lo observado, casi nadie menciona en Costa Rica. Sin prometer eficacia |
| 9 | marcela zamora psicóloga | `/` y `/sobre-mi` | La marca no aparece y hay homónimas. Es la búsqueda que más depende de lo que haga el propio sitio |
| 10 | cómo poner límites sin culpa (con «terapia de autoestima y límites» y «taller de límites») | Artículo pilar, servicio y taller | El único tema informativo donde el sitio tiene experiencia propia demostrable (el taller), aunque la competencia es muy alta |

Cuatro búsquedas P2 quedan fuera de la lista a propósito:

- **«Volver al Presente»:** se resuelve con el mismo trabajo de entidad que la n.º 9.
- **«Cerca de mí»:** se juega en Business Profile, junto con las n.º 3 y 4.
- **«Cómo mejorar la relación con la comida»:** es el artículo que apoya a la n.º 6.
- **Precio de la sesión:** depende de una decisión de negocio (D-06).

## Canibalización

| # | Dónde | Qué pasa | Propuesta |
|---|---|---|---|
| 1 | «bienestar emocional» en los títulos de `/recursos`, `/psi-cositas` y `/talleres`, y en el H1 de `/recursos` y `/talleres` (`Recursos.jsx:100`, `PsiCositas.jsx:49`, `Talleres.jsx:34`) | Tres páginas compiten por una búsqueda genérica (P4), y ningún título dice qué tiene cada una | `/recursos` se queda con «bienestar emocional». `/talleres` pasa a «Talleres de límites e imagen corporal». `/psi-cositas` depende de D-09. Títulos concretos en `15` |
| 2 | La home, `/servicios` y `/contacto` llevan «Costa Rica» en el title | Intenciones distintas: elegir profesional, ver áreas y agendar. No hay canibalización mientras cada una conserve la suya | La home es la dueña de «psicóloga en Costa Rica». `/servicios` y `/contacto` no la usan como frase principal |
| 3 | El mismo FAQ de 6 preguntas en `/` y `/contacto` (`FAQ.jsx:54-79`) | Contenido duplicado dentro del sitio. No genera penalización, pero ninguna de las dos URLs gana relevancia por esas preguntas | Dejarlo completo en `/contacto` (logística) y, en la home, 2 o 3 preguntas distintas o un enlace. Requiere aprobación de diseño |
| 4 | «rumia» | Visible solo en `/estres-perfeccionismo` (title y H1). En ansiedad figura únicamente en `secondaryKeywords` (`content.js:274`), un campo que ningún componente usa | Sin canibalización visible. La dueña es estrés |
| 5 | «límites» | Servicio, taller y futuro artículo | Individual: el servicio. Grupal o empresas: talleres. Informativa: el artículo. Cada uno enlaza a los otros dos |
| 6 | «imagen corporal» | Servicio, taller BIP y futuro artículo | El mismo reparto que «límites» |

## Búsquedas descartadas

| Búsqueda | Por qué |
|---|---|
| «psicólogo», sin ubicación | Intención difusa, dominada por definiciones y directorios internacionales |
| Cantones sin sede (Alajuela, Cartago, Escazú, Santa Ana, Curridabat…) | No hay servicio presencial ahí. Una página por cantón sería una *doorway page*, prohibida por las políticas de spam. La demanda de esos lugares la cubre `/terapia-en-linea`, sin páginas por lugar |
| Terapia de pareja, infantil, adolescentes o familiar; peritajes; psiquiatría; medicación | No figuran como servicios en `negocio.md` ni en el sitio. Se preguntan a la profesional (D-03, D-07); no se suponen |
| Tests, cuestionarios y autoevaluaciones («test de ansiedad», «test de depresión») | YMYL: el plan los prohíbe |
| Dietas, nutrición, bajar de peso | Fuera de la profesión. Además contradicen el enfoque sin cultura de dieta del servicio de imagen corporal |
| Coaching | El sitio aclara que lo suyo es terapia, no coaching (servicio de autoestima) |
| EMDR | No figura en la formación declarada |
| «psicositas» para descubrir el sitio | Nadie la busca así; la herramienta la interpreta como «psicosis» |
| «psicóloga cerca de mí» como página | La resuelven Business Profile y la proximidad, no una URL |
| «mejores psicólogos de Costa Rica» | Intención de comparar listados. Se gana estando en esos directorios (`17`), no con una página propia |

## Clasificación de las recomendaciones

| Recomendación | Clasificación | Fuente |
|---|---|---|
| No crear páginas por cantón sin sede | **Requisito oficial** | Políticas de spam, *doorway abuse*: https://developers.google.com/search/docs/essentials/spam-policies |
| Una página dueña por intención y títulos únicos por página | **Recomendación oficial** para los títulos; **buena práctica sustentada** para la página dueña | https://developers.google.com/search/docs/appearance/title-link?hl=en |
| Priorizar según intención y competencia observada | **Hipótesis por validar** hasta tener Search Console | — |
| Crear `/terapia-en-linea` y los artículos con experiencia propia | **Hipótesis por validar** (demanda inferida de competidores); su contenido debe seguir la guía de contenido útil (**recomendación oficial**) | https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en |
| Reescribir el H1 de la home y los títulos de recursos, talleres y Psicositas | **Buena práctica sustentada** | Ver `15` |
