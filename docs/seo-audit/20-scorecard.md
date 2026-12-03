# 20 — Scorecard interno: 68/100, sin P0 abiertos

**No hay ningún P0 abierto**, ni técnico ni estratégico. Sí hay 2 P1, los dos de confianza en un tema de salud: no hay ayuda en crisis (SEO-S-002) y la identificación profesional está incompleta (SEO-S-003).

> Generado por `scripts/scorecard.mjs` (2026-12-03). Para volver a puntuar después de una ola, cambia el estado de los criterios en ese script y vuelve a ejecutarlo. Los mismos datos están en `data/scorecard.json`.

**Es una medida interna para seguir el avance de este plan. No es una métrica de Google** y no predice posiciones ni tráfico. Google no publica un puntaje de este tipo.

## Resultado

- **Puntaje: 68/100** (68,30 sin redondear).
- **Cobertura: 90 %.** Se excluyeron SEO local (6) y Autoridad externa (4) porque no hay datos verificables, y su peso se repartió en proporción entre las demás categorías.
- **Sensibilidad.** Con las dos categorías excluidas en 0, el puntaje sería 61; con las dos en 100, 71.
- **Rendimiento solo con datos de laboratorio.** CrUX no tiene datos de campo del sitio (Sesión 1, B7).

| Categoría | Peso | Peso redistribuido | Cumplimiento | Puntos | Puntos en juego | Hallazgos abiertos |
|---|---|---|---|---|---|---|
| Rastreo e indexación | 20 | 22,2 | 85 % | 19,0 | 3,3 | SEO-T-003, SEO-T-010, SEO-T-004, SEO-T-019 |
| Prerender y hosting | 15 | 16,7 | 86 % | 14,3 | 2,4 | SEO-T-013, SEO-T-012, SEO-T-016 |
| On-page | 10 | 11,1 | 83 % | 9,3 | 1,9 | SEO-S-012, SEO-S-014, SEO-T-011 |
| Rendimiento y experiencia | 10 | 11,1 | 71 % | 7,9 | 3,2 | SEO-T-006, SEO-T-005, SEO-T-014, SEO-T-015, SEO-T-017 |
| Contenido | 12 | 13,3 | 50 % | 6,7 | 6,7 | SEO-S-007, SEO-S-006, SEO-S-010, SEO-S-011, SEO-S-020, SEO-S-017, SEO-S-018, SEO-S-019 |
| E-E-A-T y YMYL | 12 | 13,3 | 44 % | 5,8 | 7,5 | SEO-S-003, SEO-S-002, SEO-S-004, SEO-S-005 |
| SEO local | 6 | Excluida | — | — | — | SEO-S-009, SEO-S-016 |
| Datos estructurados | 5 | 5,6 | 59 % | 3,3 | 2,3 | SEO-T-002, SEO-T-001, SEO-S-013 |
| Autoridad externa | 4 | Excluida | — | — | — | SEO-S-008 |
| Medición | 3 | 3,3 | 13 % | 0,4 | 2,9 | SEO-S-001, SEO-S-015 |
| CI/CD | 3 | 3,3 | 50 % | 1,7 | 1,7 | SEO-T-009, SEO-T-007, SEO-T-008, SEO-T-018 |
| **Total** | **100** | **100** | | **68,3** | **31,7** | |

«Puntos en juego» es lo que sumaría la categoría si cumpliera todos sus criterios. Lo que más puede subir el puntaje es E-E-A-T y YMYL, y después Contenido: las olas 4 y 5 del roadmap (`21`).

## Método

1. Cada categoría tiene una lista de criterios verificables, cada uno con un peso: **3** si es imprescindible para indexar o para la confianza, **2** si es importante y **1** si es incremental.
2. Cada criterio se marca **Cumple** (1), **Parcial** (0,5) o **No cumple** (0), con la evidencia de las Sesiones 1 y 2.
3. El cumplimiento de la categoría es la suma de peso × valor, dividida por la suma de los pesos.
4. Las categorías sin datos verificables se excluyen. El puntaje es la suma de peso de la categoría × cumplimiento, dividida por la suma de los pesos de las categorías incluidas. Equivale a repartir su peso en proporción entre las demás.
5. Cada hallazgo abierto, técnico (`03`) o estratégico (`19`), está asignado a una categoría. El script comprueba que no quede ninguno sin asignar.

**Los criterios y sus pesos los define esta auditoría.** Son un juicio, explícito para que se pueda discutir. Para comparar el puntaje en el tiempo, hay que mantener la misma rúbrica.

## Criterios por categoría

### Rastreo e indexación: 85 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Las 17 URLs oficiales responden 200 y son indexables | 3 | Cumple | `02`, B4; `evidence/http/` | — |
| `robots.txt` mínimo y sitemap con las 17 URLs canónicas y ninguna más | 3 | Cumple | `04-fortalezas.md` | — |
| Canonical absoluto y autorreferente; los parámetros de campaña se consolidan | 3 | Cumple | `02`, B3 y B5 | — |
| Redirecciones de host y de barra final en un solo salto 301 | 2 | Cumple | `evidence/logs/http-checks.log` | — |
| Enlaces internos sin rotos | 2 | Cumple | `evidence/logs/onpage-check.log` | — |
| `lastmod` del sitemap fiable | 1 | No cumple | Es la fecha del build | SEO-T-003 |
| Sin variantes indexables de una misma página | 1 | Parcial | `/index` y `//sobre-mi` | SEO-T-010 |
| Contenido paginado rastreable | 1 | Parcial | Solo la página 1 de Psicositas está en el HTML | SEO-T-004 |
| URLs de imagen estables | 1 | Parcial | Estables entre sincronizaciones, pero cambian con cualquier cambio del archivo | SEO-T-019 |

### Prerender y hosting: 86 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Cada ruta llega completa en el HTML y coincide con el DOM hidratado (vistas A a F) | 3 | Cumple | `02`, B3; `evidence/playwright/render-diff.md` | — |
| Googlebot recibe el mismo HTML que un navegador | 3 | Cumple | `evidence/http/home-googlebot.body.txt` | — |
| 404 reales para URLs inexistentes, sin fallback de navegación | 3 | Cumple | `04-fortalezas.md` | — |
| HTTPS con HSTS, compresión, HTTP/2 y HTTP/3 | 2 | Cumple | `04-fortalezas.md` | — |
| Página 404 coherente (canonical, `/404` y compresión) | 1 | No cumple | Canonical a una URL que redirige; `/404` responde 200 | SEO-T-013 |
| Caché y validadores estables entre deploys | 1 | Parcial | `/assets/*` inmutable; ETag cambia en cada deploy | SEO-T-012 |
| Las URLs publicadas no exponen identificadores internos | 1 | Parcial | IDs de Drive en las URLs de Psicositas | SEO-T-016 |

### On-page: 83 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Titles y descripciones únicos y completos en las 17 URLs | 3 | Cumple | `evidence/logs/onpage-check.log` | — |
| Un H1 por página | 2 | Cumple | `04-fortalezas.md` | — |
| H1 descriptivos en las páginas clave | 2 | Parcial | Sí en los servicios; no en la home ni en Sobre mí | SEO-S-012 |
| Sin titles que compitan por la misma búsqueda | 1 | Parcial | «bienestar emocional» en tres titles | SEO-S-014 |
| Textos alternativos descriptivos | 1 | Parcial | Genéricos en Psicositas | SEO-T-011 |
| Enlaces con texto descriptivo; externos con `noopener noreferrer` | 2 | Cumple | `04-fortalezas.md` | — |
| `lang`, Open Graph e iconos | 1 | Cumple | `evidence/logs/onpage-check.log` | — |

### Rendimiento y experiencia: 71 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| LCP móvil de laboratorio ≤ 2,5 s en las 5 rutas medidas | 3 | Parcial | 3 de 5: la home da 3,16 s y `/psi-cositas`, 2,90 s | SEO-T-006, SEO-T-005 |
| LCP de escritorio ≤ 2,5 s | 1 | Cumple | Máximo 1,20 s | — |
| CLS ≤ 0,1 | 2 | Cumple | Máximo 0,037 | — |
| TBT de laboratorio ≤ 200 ms (indicio de INP, que solo se mide en campo) | 2 | Cumple | Máximo 193,5 ms en `/terapia-ansiedad` móvil: en el límite | — |
| La imagen LCP se carga con prioridad | 1 | Parcial | Sí en la home; con `loading="lazy"` en `/psi-cositas` | SEO-T-005 |
| Imágenes del tamaño en que se muestran | 1 | Parcial | Logo, fondo de Términos y retrato sobredimensionados | SEO-T-014 |
| Sin recursos que bloqueen el render ni JS de terceros pesado | 1 | No cumple | Google Fonts bloquea el render; los mapas suman unos 450 KB | SEO-T-006, SEO-T-015 |
| Móvil: mismo contenido, sin desbordamiento ni intersticiales, objetivos táctiles suficientes | 2 | Cumple | `evidence/playwright/mobile-report.json` | — |
| Accesibilidad: 0 violaciones serias en axe | 1 | Parcial | 1 seria: contraste en `/contacto` | SEO-T-017 |

### Contenido: 50 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Una página por servicio, con su intención y su búsqueda principal | 3 | Cumple | `10`; `content.js` | — |
| Textos escritos para el sitio a partir del material de la profesional | 2 | Cumple | `content.js`, desde el Word (AGENTS.md) | — |
| Los servicios responden lo necesario para decidir | 3 | Parcial | 256 a 300 palabras; sin duración, modalidad ni cómo empieza | SEO-S-007 |
| Página propia para la terapia en línea | 2 | No cumple | Solo una tarjeta en `/contacto` | SEO-S-006 |
| Contenido informativo publicado (artículos o recursos) | 2 | No cumple | Ninguno | SEO-S-010 |
| Ninguna página indexable anuncia contenido que no existe | 1 | No cumple | 6 recursos «Próximamente» | SEO-S-010 |
| Talleres y Psicositas explican qué ofrecen | 1 | Parcial | Talleres, lo básico; Psicositas, 22 palabras propias | SEO-S-011, SEO-S-020 |
| El nicho diferencial está desarrollado | 1 | Parcial | Imagen corporal y Brainspotting, solo mencionados | SEO-S-017, SEO-S-018, SEO-S-019 |

### E-E-A-T y YMYL: 44 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Sobre mí con formación, enfoque y experiencia | 2 | Cumple | `/sobre-mi`, 778 palabras | — |
| Identificación completa: nombre, código y colegio (art. 43) | 3 | Parcial | Código sin colegio ni apellidos | SEO-S-003 |
| Ayuda en crisis donde se menciona el riesgo | 3 | No cumple | Ningún número en todo el sitio | SEO-S-002 |
| Firma y fecha de revisión en el contenido clínico | 2 | No cumple | Ninguna | SEO-S-004 |
| Afirmaciones clínicas con fuente o redacción prudente | 2 | Parcial | 9 de las 16 revisadas necesitan fuente o reescritura | SEO-S-004 |
| Política de privacidad completa | 2 | Parcial | 70 palabras; sin responsable ni derecho de acceso | SEO-S-005 |
| Contacto, sedes, términos y políticas de pago publicados | 1 | Cumple | `/contacto` y `/terminos-y-condiciones` | — |
| Aviso de que el contenido no sustituye la atención, visible donde se lee | 1 | Parcial | Solo en el aviso legal (`12`, sección 6) | SEO-S-002 |

### SEO local (excluida)

Sin acceso a Business Profile: no se sabe si hay ficha, ni su estado, su categoría o sus reseñas. El NAP del sitio sí se revisó (`13`), pero sin la ficha la categoría no se puede evaluar.

Hallazgos de la categoría: SEO-S-009, SEO-S-016. Se incluye cuando haya acceso a Business Profile (IMP-029).

### Datos estructurados: 59 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| JSON-LD en el HTML de las 17 URLs, sin errores de sintaxis | 3 | Cumple | `evidence/logs/schema-check.log` | — |
| Un `@graph` por página con `@id` estables | 2 | Cumple | `04-fortalezas.md` | — |
| Solo tipos de schema.org | 2 | No cumple | `Psychologist` no existe | SEO-T-002 |
| Migas de pan en las páginas con jerarquía | 1 | Parcial | Falta en `/contacto` | SEO-T-001 |
| La Person se puede desambiguar (identificador, colegio y ProfilePage) | 2 | No cumple | Solo nombre y profesión | SEO-S-013 |
| Sin marcado no elegible o que no coincide con lo visible | 1 | Cumple | Sin FAQPage, reseñas, horarios ni precios (`14`) | — |

### Autoridad externa (excluida)

Sin datos de enlaces entrantes: no hay acceso al informe de Enlaces de Search Console ni a otra fuente verificable (`17`).

Hallazgos de la categoría: SEO-S-008. Se incluye cuando haya acceso a Search Console (IMP-001).

### Medición: 13 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| Search Console verificada y con datos | 3 | No cumple | Sin rastro público de verificación | SEO-S-001 |
| Sitemap enviado a Search Console | 1 | No cumple | Depende de la verificación | SEO-S-001 |
| Conversiones medidas sin datos personales | 2 | No cumple | Ningún evento | SEO-S-015 |
| El seguimiento que existe está declarado en la política de privacidad | 1 | Cumple | `content.js:137` | — |
| Informe periódico con línea base | 1 | No cumple | No existe | SEO-S-015 |

### CI/CD: 50 %

| Criterio | Peso | Estado | Evidencia | Hallazgo |
|---|---|---|---|---|
| `check-seo.mjs` corre en el build y bloquea el deploy si falla | 3 | Cumple | `04-fortalezas.md` | — |
| El gate detecta regresiones reales | 2 | No cumple | Deja pasar 6 de 7 mutaciones | SEO-T-009 |
| Build determinista y lint limpio | 1 | Cumple | `evidence/logs/dist-hashes-*.txt` y `lint.log` | — |
| Sincronización programada fiable y sin riesgo de catálogo vacío | 2 | No cumple | 1 ejecución programada en 33 h | SEO-T-007, SEO-T-008 |
| Workflow con permisos mínimos y acciones al día | 1 | Parcial | Permisos mínimos; `checkout@v3` y Node sin fijar | SEO-T-018 |

## Cuándo volver a puntuar

- Al cerrar cada ola del roadmap (`21`), con la misma rúbrica.
- Cuando haya acceso a Search Console o a Business Profile: se suman las categorías excluidas y la cobertura sube al 100 %. **Entonces el puntaje no es comparable con el anterior**; conviene anotar los dos.
