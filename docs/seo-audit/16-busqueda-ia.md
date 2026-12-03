# 16 — Búsqueda con IA (E8)

## Lo que dice Google

Fuente: la guía de optimización para IA de Google (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), consultada el 2026-12-03. El 2 de diciembre de 2026 absorbió la antigua página sobre funciones de IA (`evidence/sesion-2/search-central-updates-extracto.txt`).

1. **Requisitos para aparecer en AI Overviews y AI Mode:**
   - la página tiene que estar indexada y poder mostrarse con fragmento, igual que en la búsqueda normal;
   - además, **el sitio tiene que estar incluido en «Search generative AI features» en Search Console**.

   Es una razón más para verificar la propiedad (IMP-001): sin acceso no se puede ni revisar esa opción.
2. **Lo que no hace falta:**
   - archivos `llms.txt` ni marcado «para IA»;
   - Markdown;
   - partir el contenido en pedazos;
   - reescribirlo para máquinas.

   Google dice que la búsqueda ignora `llms.txt`: no ayuda ni perjudica. Lo confirmó en su registro de cambios del 15 de junio de 2026.
3. **Datos estructurados.** No son necesarios para las funciones de IA y no hay un marcado especial. Siguen siendo útiles para los resultados enriquecidos (`14`).
4. **Qué recomienda:** contenido propio, hecho por personas expertas, que aporte algo más que lo que ya se sabe. Es la misma línea que la guía de contenido útil (`12`).
5. **Cómo se mide:** con el informe de rendimiento de IA generativa de Search Console, y en la propia analítica o en los registros del servidor (`18`).
6. **Cómo se controla el uso del contenido** (https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag):
   - `nosnippet` impide usar la página como fuente directa de AI Overviews y AI Mode;
   - `max-snippet` limita cuánto texto se usa;
   - `data-nosnippet` excluye partes concretas de la página.

## Qué implica para este sitio

- **No hay trabajo «para IA» aparte.** Lo que mejora la visibilidad en las funciones de IA es lo mismo que el resto del plan:
  - una base técnica sana, que ya existe (Sesión 1);
  - una entidad clara (`14`);
  - contenido con experiencia propia y fuentes (`12`, `15`).
- **YMYL.** Un resumen automático puede repetir una afirmación clínica sin su contexto. Es otro motivo para que cada afirmación del sitio tenga fuente o una redacción prudente (`12`, sección 4).
- **No usar `nosnippet` en el sitio.** Quitaría las páginas de los fragmentos normales, no solo de la IA. Si alguna vez hace falta excluir un pasaje, se usa `data-nosnippet` en ese pasaje. El bloque de ayuda en crisis **no** debe excluirse: conviene que se muestre.

## Lo que no es oficial

GEO, AEO, «optimizar para ChatGPT», «schemas para IA», escribir en formato pregunta-respuesta para que te citen: son propuestas de la industria **sin respaldo en la documentación de Google**. Se tratan como **hipótesis** y no tienen tareas en el roadmap.

`llms.txt` queda como **opcional y experimental**. Google no lo usa, y su único valor posible estaría en otros servicios de IA, cuyo comportamiento no se verificó en esta sesión.

**Otros buscadores con IA** (ChatGPT, Perplexity, Copilot) quedan fuera del alcance de este plan, que es Google. Si en algún momento se quiere decidir qué rastreadores de IA pueden leer el sitio, es una decisión de la profesional y se aplica en `robots.txt`; no afecta a Google Search.

## Clasificación de las recomendaciones

| Recomendación | Clasificación |
|---|---|
| Página indexada y con fragmento; el sitio incluido en las funciones de IA en Search Console | **Requisito oficial** |
| Contenido experto, propio y con fuentes | **Recomendación oficial** |
| Medir con el informe de IA generativa de Search Console | **Recomendación oficial** |
| No usar `nosnippet` en todo el sitio | **Buena práctica sustentada** |
| `llms.txt` | **Opcional** (experimental; Google lo ignora) |
| GEO, AEO y «schemas para IA» | **Hipótesis por validar**, sin tareas |
