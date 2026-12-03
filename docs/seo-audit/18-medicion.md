# 18 — Medición (E10)

## Qué se mide hoy

- **Search Console:** sin acceso, y sin rastro público de verificación (`inputs/gsc/gsc-notas.md`). **Sin datos de GSC.**
- **Analítica:** no hay GA4 ni Tag Manager. El único seguimiento es el de PsicoCEO (y LeadConnector, que carga su script). Registra visitas y tiempo de navegación con identificadores de sesión (`content.js:137`).
  - Su panel no se revisó en esta sesión.
  - En la Sesión 1, las mediciones de Lighthouse le sumaron unas 30 visitas sintéticas.
- **Conversiones:** no se mide ningún clic en WhatsApp, en la agenda ni en el teléfono. Hoy no se puede saber qué página genera contactos.

## Principios

1. **Ningún dato personal ni de salud sale del sitio hacia la analítica.**
   - **Datos personales:** nombre, teléfono, correo, el texto del mensaje de WhatsApp o la IP como dato propio.
   - **Datos de salud:** el motivo de consulta, o cualquier evento que permita inferir el estado de salud de una persona.

   La política de Google Analytics prohíbe enviar información de identificación personal (https://support.google.com/analytics/answer/6366371). La Ley 8968 trata la información de salud como dato sensible (`12`).
2. **No se mide el clic en las líneas de crisis.** Un evento «llamó a la línea de crisis» es un dato de salud.
3. **Nada de grabaciones de sesión ni mapas de calor** en un sitio de salud mental.
4. **Medir lo mínimo que sirve para decidir.** Qué búsquedas traen gente (Search Console) y qué páginas generan contactos (eventos).

## Opciones de herramienta

Es una decisión de la profesional (D-18).

| Opción | Qué mide | Cookies y consentimiento | Esfuerzo | Riesgo |
|---|---|---|---|---|
| **A. Search Console, más la pregunta «¿cómo nos encontraste?» en la primera respuesta de WhatsApp** | Búsquedas, páginas y clics desde Google; el origen del contacto anotado a mano | Ninguno: no agrega código al sitio | Mínimo | Ninguno nuevo. La atribución manual es imprecisa |
| **B. A, más una analítica sin cookies** (por ejemplo Plausible, Umami o Cloudflare Web Analytics; hay que evaluarlas, no se verificaron) | Lo de A, más páginas vistas y eventos de clic agregados, sin identificar personas | En general no requieren banner; confirmar con la política de cada herramienta y con asesoría legal | Bajo: un script y los eventos | Bajo. Suma un script de terceros: medir su efecto en LCP e INP |
| **C. A, más GA4 con modo de consentimiento** | Lo mismo, con más detalle y cruce con Search Console | Requiere banner de consentimiento y revisión legal | Medio | Más datos de terceros. Mayor exposición si se configura mal |

**Recomendación: la opción A ya, y la B cuando se publiquen las páginas nuevas (ola 5).** La C solo si hace falta algo que la B no da, y con revisión legal. El script de PsicoCEO ya registra identificadores de sesión; la política lo declara (`content.js:137`) y debe seguir haciéndolo cuando se amplíe (IMP-020).

## Eventos

Solo con las opciones B o C. Ninguno lleva datos personales ni el texto de los mensajes.

| Evento | Cuándo se dispara | Parámetros permitidos |
|---|---|---|
| `click_whatsapp` | Clic en cualquier enlace de WhatsApp | `ubicacion`: header, hero, servicio, contacto, footer o talleres; `pagina`: la ruta, sin parámetros |
| `click_agenda` | Clic en «Agendar» o al abrir el widget de agenda | `sede`: online, heredia o san-jose; `pagina` |
| `click_telefono` | Clic en el enlace `tel:` del footer | `pagina` |
| `click_como_llegar` | Clic en Maps o Waze | `sede`; `destino`: maps o waze |

**Lo que no se mide:**

- lo que pasa dentro del widget de PsicoCEO, que es un iframe de terceros;
- los clics en líneas de crisis;
- el envío de mensajes;
- cualquier campo de formulario.

## Informe mensual de Search Console

Se arma en la primera semana de cada mes, a partir del 2027. Va en `docs/seo-audit/informes/AAAA-MM.md`, una carpeta que se crea con el primer informe.

1. **Rendimiento total:** clics, impresiones, CTR y posición media. Se compara con el mes anterior y, desde el segundo año, con el mismo mes del año anterior.
2. **Por cluster** (`data/keyword-map.csv`): agrupar las consultas con un filtro de expresión regular por cluster. Por ejemplo, `ansiedad` para el de ansiedad, `zamora|volver al presente` para el de marca.
3. **Por página:** las 17 URLs y las nuevas. ¿Qué páginas ganan o pierden impresiones?
4. **Países y dispositivos:** cuánto viene de Costa Rica y cuánto de móvil.
5. **Indexación:** páginas indexadas y no indexadas, con su motivo. Deberían aparecer como excluidas `/index`, `//sobre-mi` y `/404`, si Google las encontró (SEO-T-010 y SEO-T-013).
6. **Core Web Vitals:** el estado en móvil y escritorio, si hay datos de campo.
7. **Rendimiento en IA generativa:** si el informe muestra datos (`16`).
8. **Enlaces:** cada trimestre (`17`).
9. **Qué se hizo y qué sigue:** las tareas IMP cerradas en el mes y su efecto. Se espera ver el efecto de 4 a 8 semanas después: es una referencia de trabajo, no una promesa.

## KPIs

**No se fijan metas numéricas sin una línea base.** El primer mes con datos de Search Console fija la base, y las metas se acuerdan después con esos números.

| KPI | Fuente | Para qué |
|---|---|---|
| Impresiones y clics de las consultas P1, por cluster | Search Console | Visibilidad en las búsquedas prioritarias (`10`) |
| Impresiones y clics de las consultas de marca | Search Console | Fuerza de la entidad (`14`) |
| Clics orgánicos a las páginas de servicio y a `/terapia-en-linea` | Search Console | Si el contenido nuevo atrae búsquedas para contratar |
| Contactos por página (`click_whatsapp` y `click_agenda`) | Analítica (B o C) | Qué páginas convierten |
| Origen declarado del contacto | Anotación manual en WhatsApp | Conversión real, incluso sin analítica |
| Páginas válidas indexadas y errores de indexación | Search Console | Salud técnica: todas las URLs del sitemap indexadas y 0 errores |
| Core Web Vitals en el percentil 75: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1 | Search Console o CrUX, cuando haya datos de campo | Los umbrales «bueno» de Google (https://developers.google.com/search/docs/appearance/core-web-vitals) |
| Llamadas, solicitudes de ruta y clics al sitio desde Business Profile | Rendimiento de Business Profile, si existe la ficha | Búsqueda local (`13`) |

## Exportaciones de Search Console que faltan

Van en `docs/seo-audit/inputs/gsc/`. Una exportación CSV del informe de Rendimiento descarga un .zip con las tablas de Consultas, Páginas, Países y Dispositivos: basta con exportar una vez por rango y renombrar los archivos (https://support.google.com/webmasters/answer/7576553?hl=en).

**Faltan las 7 de `gsc-notas.md`:**

1. `gsc-consultas.csv`: Rendimiento > Resultados de búsqueda, últimos 16 meses, tabla Consultas.
2. `gsc-paginas.csv`: el mismo rango, tabla Páginas.
3. `gsc-paises.csv`: el mismo rango, tabla Países.
4. `gsc-dispositivos.csv`: el mismo rango, tabla Dispositivos.
5. `gsc-consultas-3m.csv`: últimos 3 meses, tabla Consultas.
6. `gsc-paginas-3m.csv`: últimos 3 meses, tabla Páginas.
7. `gsc-indexacion.csv`: Indexación > Páginas, con los motivos por los que no se indexan.

`ga4-organico.csv` no aplica: el sitio no tiene GA4.

**Además, recomendadas por esta sesión:**

8. `gsc-enlaces.csv`: Enlaces, con los sitios que más enlazan y las páginas con más enlaces externos.
9. `gsc-cwv-movil.csv` y `gsc-cwv-escritorio.csv`: el informe de Core Web Vitals, o una captura si no permite exportar (https://support.google.com/webmasters/answer/9205520?hl=en).
10. `gsc-ia-generativa.csv`: el informe de rendimiento de IA generativa, si tiene datos.
11. Una nota en `gsc-notas.md` con:
    - el tipo de propiedad: dominio o prefijo de URL;
    - el estado del sitemap;
    - si el sitio está incluido en «Search generative AI features»;
    - el resultado de la inspección de URL de la home y de `/terapia-ansiedad`.

**Si la propiedad no está verificada,** el primer paso es verificarla como propiedad de dominio con un registro TXT en el DNS de Squarespace (https://support.google.com/webmasters/answer/9008080?hl=en) y enviar `https://psicomarcelazamora.com/sitemap.xml` (IMP-001). Los datos empiezan a acumularse desde ese momento: no hay histórico anterior.

## Clasificación de las recomendaciones

| Recomendación | Clasificación |
|---|---|
| Verificar Search Console y enviar el sitemap | **Recomendación oficial**: la guía de IA de Google pide verificar el sitio para detectar problemas técnicos (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| Incluir el sitio en «Search generative AI features» de Search Console | **Requisito oficial** para aparecer en las funciones de IA (`16`) |
| No enviar información de identificación personal a la analítica | **Requisito oficial** de Google Analytics, si se usa GA4 (https://support.google.com/analytics/answer/6366371) |
| No medir los clics en líneas de crisis ni grabar sesiones | **Buena práctica sustentada**: la Ley 8968 trata la información de salud como dato sensible (`12`) |
| La opción A ya y la B con las páginas nuevas | **Buena práctica sustentada** |
| Los 4 eventos de conversión | **Opcional** |
| Umbrales de Core Web Vitals | **Recomendación oficial** (https://developers.google.com/search/docs/appearance/core-web-vitals) |
| No fijar metas numéricas sin una línea base | **Buena práctica sustentada** |
| Esperar de 4 a 8 semanas para ver el efecto de un cambio | **Hipótesis por validar**: es una referencia de trabajo, no una promesa |
