# Observaciones de resultados de búsqueda (Sesión 2)

Datos completos: `serp-resultados.json` (dominio, ruta y tipo de cada resultado; sin títulos ni textos de terceros).

## Herramienta, fecha y limitaciones

- **Herramienta:** la búsqueda web de Claude Code (WebSearch).
- **Fecha:** 2026-12-03, entre las 11:11Z y las 11:19Z (de 05:11 a 05:19, hora de Costa Rica). Un primer intento a las 08:00Z falló por el límite de uso de la herramienta y se repitió.
- **No es Google.** La herramienta declara resultados con alcance de EE. UU. No permite fijar la ubicación en Costa Rica, el idioma de la interfaz ni el dispositivo, y no hay forma de saber si personaliza.
- **Qué devuelve:** una lista de enlaces (título y URL) y un resumen que redacta la propia herramienta. Las tarifas y los enfoques terapéuticos que se citan en esta sesión vienen de ese resumen, no de leer cada perfil.
- **Qué no muestra:** Local Pack y mapas, AI Overviews, «Otras preguntas de los usuarios», anuncios y autocompletado. Para las búsquedas locales es la limitación más seria: en Google, el Local Pack suele ser lo primero que se ve.
- **El orden no equivale a una posición en Google.** La cantidad de resultados varía de 9 a 38 por consulta y puede combinar varias búsquedas internas.
- **No se usó Google directamente:** el plan prohíbe scrapear Google y evadir CAPTCHAs. Por eso el autocompletado de Google no se observó.

**Para qué sirven estos datos:** saber qué tipo de páginas compiten por cada búsqueda y qué intención tiene. **No sirven** para estimar posiciones, volumen ni si el sitio está indexado en Google; eso requiere Search Console (`18-medicion.md`).

## Consultas documentadas

| # | Consulta (texto exacto) | Hora UTC | Resultados | Tipos de resultado | Intención observada | ¿Aparece el sitio? |
|---|---|---|---|---|---|---|
| 1 | psicóloga Costa Rica terapia | 11:11:46 | 38 | 15 perfiles y 5 listados de Psychology Today; 18 rankings o listados de Psicología y Mente | Transaccional: elegir profesional | No |
| 2 | psicóloga en línea Costa Rica | 11:11:47 | 17 | 17 páginas de Psicología y Mente, encabezadas por su ranking de psicólogos online en Costa Rica | Transaccional, modalidad en línea | No |
| 3 | terapia para ansiedad Costa Rica psicóloga | 11:11:47 | 19 | 12 perfiles y 4 listados de Psychology Today; 3 rankings de ansiedad de Psicología y Mente (San José, Heredia y Alajuela) | Transaccional por problema | No |
| 4 | psicóloga Heredia | 11:11:47 | 11 | 6 de directorios (Psychology Today 2, Psicología y Mente 2, TherapyRoute 1, Doctoralia México 1), LinkedIn 2, UCR 1, TSE 1 y un artículo | Local | No |
| 5 | psicóloga San José Costa Rica Barrio Escalante González Lahmann | 11:12:00 | 19 | 12 perfiles; 6 listados o rankings, entre ellos «Psicólogos en Escalante» y páginas por código postal; 1 documento del TSE | Local por barrio | No |
| 6 | psicóloga imagen corporal trastornos de conducta alimentaria Costa Rica | 11:11:59 | 10 | 6 documentos académicos (UNA, UCR, Dialnet, Redalyc), 3 perfiles de Psychology Today y 1 noticia sobre TCA en el Hospital de Niños | Mixta: transaccional e informativa | No |
| 7 | cómo poner límites personales sin culpa psicología | 11:12:58 | 20 | 15 artículos de divulgación (Psicología y Mente 9, Positive Psychology 6) y 5 medios de otros países | Informativa | No |
| 8 | "Marcela Zamora" psicóloga | 11:12:18 | 19 | 19 perfiles de directorio. El único que coincide es el de Huli, hoy redirigido (`huli-perfil.txt`). El resto son psicólogas de Chile y Colombia con el nombre Marcela o el apellido Zamora | Navegacional (marca) | No |

## Otras consultas

| Consulta (texto exacto) | Resultados | Qué devolvió | ¿Aparece el sitio? |
|---|---|---|---|
| "Volver al Presente" psicología Costa Rica | 18 | 15 documentos académicos (UCR, Dialnet), LinkedIn 2, SlideShare 1 | No |
| psicomarcelazamora | 10 | Rankings «Zamora» de Psicología y Mente (México y España) y perfiles de Doctoralia, Top Doctors y Psychology Today de otros países | No, ni con el nombre del dominio |
| "Marcela Zamora Arrieta" | 15 | El perfil de Huli (3 URLs), y Wikipedia, IMDb, EcuRed y medios sobre una documentalista homónima | No |
| Psicositas | 10 | Artículos y fichas sobre psicosis (NIMH, KidsHealth, Psicología y Mente, enciclopedias) | No |
| terapia para depresión Costa Rica psicólogo en línea | 19 | Psicología y Mente 10, Psychology Today 9 | No |
| terapia psicológica Costa Rica precio sesión psicólogo | 18 | Psychology Today 10, Psicología y Mente 7, una agenda en cal.com | No |
| plataforma terapia psicológica en línea Costa Rica agendar psicólogo online | 19 | Psicología y Mente 13, Psychology Today 5, un formulario de Jotform. Ninguna plataforma costarricense propia | No |
| relación con la comida psicóloga Costa Rica | 10 | 7 perfiles y 1 listado de Psychology Today, Teletica y El Heraldo (Colombia) | No |
| Brainspotting Costa Rica psicóloga trauma | 16 | 7 perfiles y 1 listado de directorio, 4 documentos académicos, 2 medios, 1 artículo y LinkedIn | No |
| regulación emocional técnicas adultos psicóloga | 10 | Positive Psychology 6, Psicología y Mente 1, Psychology Today México 1 y dos tesis | No |
| autocompasión qué es ejercicios psicología | 19 | positivepsychology.com/es 15, Psicología y Mente 2 y otros 2 | No |
| idoneidad mental adopción PANI evaluación psicológica Costa Rica | 10 | PANI 2, HCCH 2, OEA, ICBF, El Observador, UNA y CIJUL | No |

Las consultas de verificación (línea Aquí Estoy, Código de Ética, Ley 8968, guía de la OMS y competidores puntuales) están en `serp-resultados.json` con su hora, marcadas como «verificación de referencia o de competidor».

## Lectura

1. **Las búsquedas para contratar las dominan dos directorios.** En las consultas 1 a 3, depresión, precio y plataforma en línea, todos los resultados menos dos (una agenda en cal.com y un formulario de Jotform) son perfiles, listados o rankings de Psychology Today y Psicología y Mente. En las locales también son mayoría los directorios: 6 de 11 resultados en Heredia y 18 de 19 en San José. Las profesionales independientes aparecen solo a través de su perfil de directorio; no se observó ningún sitio propio.
2. **Las informativas son de sitios internacionales.** Límites, autocompasión y regulación emocional las cubren Psicología y Mente, Positive Psychology y medios de otros países. No aparece ningún resultado costarricense.
3. **La marca no tiene presencia.** El sitio no aparece ni buscando el nombre del dominio. La única coincidencia es un perfil de Huli que ya no existe. Además, el nombre compite con una documentalista homónima con página en Wikipedia y con psicólogas homónimas de otros países.
4. **El nicho de imagen corporal tiene poca competencia transaccional:** tres perfiles de directorio entre documentos académicos.
5. **Nada de esto dice si el sitio está indexado en Google.** Para eso hace falta Search Console (IMP-001).
