# 14 — Datos estructurados y entidades (E6)

## Para qué sirve

- **Qué hace.** El JSON-LD no hace subir posiciones. Ayuda a Google a entender **quién** es la profesional, **qué** ofrece y **dónde**, y habilita algunos resultados enriquecidos.
- **El caso de este sitio.** Hay ambigüedad de entidad: una documentalista homónima con página en Wikipedia, psicólogas homónimas en otros países y un perfil externo que ya no existe (`11`). Por eso la parte que más importa es la **entidad Person**: el mismo nombre, el código del Colegio y los mismos perfiles en todos lados.

**Estado actual.** Lo generan `src/data/seo.js` y cada página por medio de `usePageMeta`.

- **Global, en todas las páginas:** Organization `#clinica`, dos sedes `#sede-heredia` y `#sede-sanJose`, Person `#marcela-zamora` y WebSite `#sitio`.
- **Por página:** BreadcrumbList en todas menos la home y `/contacto` (SEO-T-001), y Service en los seis servicios.
- **Problemas de la Sesión 1:** las sedes declaran un tipo que no existe (`Psychologist`, SEO-T-002) y `/contacto` no publica sus migas (SEO-T-001).

**Reglas de esta propuesta:**

- Los `@id` existentes se conservan, para no partir la entidad.
- `sameAs` solo lleva URLs de `negocio.md`: Instagram y Facebook.
- Cada dato del JSON-LD tiene que estar **visible** en la página (https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=en).
- Lo que no se sabe va como `[COMPLETAR: …]`, con la decisión que lo desbloquea. **Un campo que siga en `[COMPLETAR]` no se publica: se omite.**
- Todos los tipos y propiedades se validaron contra el vocabulario de schema.org del 2026-12-03 (el mismo archivo de la Sesión 1).

## Qué tipo usar y qué consigue

| Tipo | Dónde | ¿Resultado enriquecido? | Fuente |
|---|---|---|---|
| BreadcrumbList | Todas las páginas menos la home | **Sí:** la ruta bajo el título. Desde enero de 2025, solo en escritorio | https://developers.google.com/search/docs/appearance/structured-data/breadcrumb?hl=en y el registro de cambios |
| WebSite (`name`, `alternateName`) | Global | **Sí:** el nombre del sitio en los resultados | https://developers.google.com/search/docs/appearance/site-names |
| Organization | Global | **Parcial:** Google puede usar el logo y los datos de la organización; no está garantizado | https://developers.google.com/search/docs/appearance/structured-data/organization |
| MedicalBusiness (un LocalBusiness) por sede | Global | **Solo entidad.** El panel local y el Local Pack salen de Business Profile, no del JSON-LD | https://developers.google.com/search/docs/appearance/structured-data/local-business |
| Person | Global | **Solo entidad**: desambiguación | — |
| ProfilePage | `/sobre-mi` | **Solo entidad:** ayuda a identificar a la autora. No hay un resultado visual garantizado | https://developers.google.com/search/docs/appearance/structured-data/profile-page |
| Service | Servicios, terapia en línea y talleres | **Solo entidad** (Google no lo documenta) | — |
| WebPage con `reviewedBy` y `lastReviewed` | Servicios | **Solo entidad** (schema.org; Google no lo documenta) | — |
| Article | Artículos futuros | Ayuda a mostrar el título, la imagen y la fecha correctos. **No** es un resultado enriquecido propio | https://developers.google.com/search/docs/appearance/structured-data/article?hl=en |
| ContactPage | `/contacto` | **Solo entidad** | — |

### Lo que no se agrega

| Tipo | Por qué |
|---|---|
| FAQPage | Google dejó de mostrar ese resultado enriquecido en mayo de 2026 y retiró su documentación en junio (`evidence/sesion-2/search-central-updates-extracto.txt`). Las preguntas visibles se quedan como HTML |
| Review, AggregateRating | Las reseñas que el propio negocio publica sobre sí mismo no son elegibles, aunque vengan de un widget de terceros. Además, no hay reseñas con validación ética (`12`) |
| Product, Offer | No hay precio publicado. En Psicositas, además, falta confirmar el art. 45 del Código de Ética (D-09) |
| `Psychologist` | No existe en schema.org (SEO-T-002) |
| `openingHoursSpecification` | Solo si hay un horario real y visible. Si se atiende solo con cita, no se publica (`13`) |
| `priceRange` | Solo si se publica la tarifa (D-06) |
| MedicalWebPage, MedicalCondition | Son de la extensión de salud de schema.org y Google no los usa para nada documentado. WebPage es suficiente |

## Plantillas JSON-LD

Los valores reales salen de `content.js` y de la producción actual. Las URLs de imágenes llevan el hash del build: el código las seguirá generando con `new URL(asset, SITE_URL)`, como hoy.

### 1. Global (todas las páginas)

Cambios frente a hoy:

- se quita `Psychologist` de las sedes;
- la Person suma identificación (código, Colegio, nombre completo);
- se agregan `containedInPlace` para el coworking y `alternateName`;
- las fechas y horarios solo se publican si son reales.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://psicomarcelazamora.com/#clinica",
      "name": "Volver al Presente",
      "alternateName": "Psico Marcela Zamora",
      "url": "https://psicomarcelazamora.com/",
      "logo": "https://psicomarcelazamora.com/assets/logo-mark-B0D2feWA.png",
      "image": "https://psicomarcelazamora.com/assets/og-image-DlIrHkVA.jpg",
      "telephone": "+50685650659",
      "email": "[COMPLETAR: correo público, D-11]",
      "areaServed": { "@type": "Country", "name": "Costa Rica" },
      "founder": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" },
      "sameAs": [
        "https://www.instagram.com/psicomarcelazamora/",
        "https://www.facebook.com/PsicoMarcelaZamora"
      ]
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://psicomarcelazamora.com/#sede-heredia",
      "name": "Volver al Presente — Tree Cowork, Heredia",
      "url": "https://psicomarcelazamora.com/contacto#heredia",
      "telephone": "+50685650659",
      "image": "[COMPLETAR: URL de la foto real de la sede, ya usada en /contacto]",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Tree Cowork, Barrio Corazón de Jesús",
        "addressLocality": "Heredia",
        "addressRegion": "Provincia de Heredia",
        "addressCountry": "CR"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 10.001714, "longitude": -84.112853 },
      "hasMap": "https://maps.app.goo.gl/6eB9cJSxreBWGnp27",
      "containedInPlace": { "@type": "Place", "name": "Tree Cowork" },
      "parentOrganization": { "@id": "https://psicomarcelazamora.com/#clinica" },
      "employee": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" }
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://psicomarcelazamora.com/#sede-sanJose",
      "name": "Volver al Presente — Tree Armonioso, San José",
      "url": "https://psicomarcelazamora.com/contacto#san-jose",
      "telephone": "+50685650659",
      "image": "[COMPLETAR: URL de la foto real de la sede, ya usada en /contacto]",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Tree Armonioso, Barrio González Lahmann, Catedral",
        "addressLocality": "San José",
        "addressRegion": "Provincia de San José",
        "addressCountry": "CR"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 9.927675, "longitude": -84.067964 },
      "hasMap": "https://maps.app.goo.gl/S1orV7wxxUjh2RWU9",
      "containedInPlace": { "@type": "Place", "name": "Tree Armonioso" },
      "parentOrganization": { "@id": "https://psicomarcelazamora.com/#clinica" },
      "employee": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" }
    },
    {
      "@type": "Person",
      "@id": "https://psicomarcelazamora.com/#marcela-zamora",
      "name": "[COMPLETAR: nombre completo aprobado, D-01; hoy «Marcela Zamora»]",
      "givenName": "Marcela",
      "familyName": "[COMPLETAR: apellidos aprobados, D-01]",
      "honorificPrefix": "[COMPLETAR: «Licda.» si se aprueba, D-01]",
      "jobTitle": "Psicóloga",
      "url": "https://psicomarcelazamora.com/sobre-mi",
      "image": "https://psicomarcelazamora.com/assets/marcela-retrato-BIVtZX8f.jpg",
      "telephone": "+50685650659",
      "worksFor": { "@id": "https://psicomarcelazamora.com/#clinica" },
      "workLocation": [
        { "@id": "https://psicomarcelazamora.com/#sede-heredia" },
        { "@id": "https://psicomarcelazamora.com/#sede-sanJose" }
      ],
      "identifier": {
        "@type": "PropertyValue",
        "propertyID": "Código profesional del Colegio de Profesionales en Psicología de Costa Rica",
        "value": "10195"
      },
      "memberOf": {
        "@type": "ProgramMembership",
        "programName": "Colegio de Profesionales en Psicología de Costa Rica",
        "membershipNumber": "10195",
        "hostingOrganization": {
          "@type": "Organization",
          "name": "Colegio de Profesionales en Psicología de Costa Rica",
          "url": "https://psicologiacr.com/"
        }
      },
      "alumniOf": { "@type": "CollegeOrUniversity", "name": "Universidad de Costa Rica" },
      "knowsAbout": [
        "Ansiedad",
        "Imagen corporal y conducta alimentaria",
        "Trauma y experiencias difíciles",
        "Autoestima, límites y autocuidado",
        "Estrés, perfeccionismo y rumia",
        "Depresión"
      ],
      "knowsLanguage": "es",
      "sameAs": [
        "https://www.instagram.com/psicomarcelazamora/",
        "https://www.facebook.com/PsicoMarcelaZamora"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://psicomarcelazamora.com/#sitio",
      "name": "Volver al Presente",
      "alternateName": ["Psicóloga Marcela Zamora", "Psico Marcela Zamora"],
      "url": "https://psicomarcelazamora.com/",
      "inLanguage": "es-CR",
      "publisher": { "@id": "https://psicomarcelazamora.com/#clinica" }
    }
  ]
}
```

**Notas:**

- **`identifier` y `memberOf`** van solo si la profesional confirma que 10195 es su código del CPPCR (D-02) y el sitio lo dice visible así (`12`). Psychology Today usa `ProgramMembership` de la misma forma para la colegiatura (`11`).
- **`hasCredential`** (EducationalOccupationalCredential) queda fuera por ahora: sus propiedades útiles, como `recognizedBy`, están en la parte *pending* de schema.org. `alumniOf` y el texto visible de la formación alcanzan.
- **`sameAs`:** se suman los perfiles de Psychology Today, Huli o la consulta del CPPCR solo cuando existan y figuren en `negocio.md` (D-11).
- **`knowsAbout`** son los títulos de `SERVICE_AREAS`, igual que hoy.
- **`founder`** en lugar de `employee` para la organización: describe mejor una práctica de una sola profesional. Es opcional.
- **Las anclas `#heredia` y `#san-jose`** hay que crearlas en `/contacto` (`13`).

### 2. Home (`/`)

Solo el bloque global. Sin BreadcrumbList: es la raíz.

### 3. Sobre mí (`/sobre-mi`)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://psicomarcelazamora.com/sobre-mi#pagina",
    "url": "https://psicomarcelazamora.com/sobre-mi",
    "name": "Marcela Zamora, psicóloga | Volver al Presente",
    "inLanguage": "es-CR",
    "isPartOf": { "@id": "https://psicomarcelazamora.com/#sitio" },
    "mainEntity": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" },
    "dateModified": "[COMPLETAR: fecha real de la última revisión, la misma que se muestra; si no se muestra, omitir]"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Sobre mí", "item": "https://psicomarcelazamora.com/sobre-mi" }
    ]
  }
]
```

### 4. Página de servicio (ejemplo: `/terapia-ansiedad`)

El Service se mantiene como hoy, con tres agregados:

- `termsOfService`;
- `audience`, solo si se confirma la población (D-03);
- un nodo WebPage que refleja la firma visible (`12`).

```json
[
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://psicomarcelazamora.com/terapia-ansiedad#servicio",
    "name": "Terapia para la ansiedad",
    "description": "[se mantiene: seoDescription de content.js]",
    "serviceType": "terapia para ansiedad",
    "url": "https://psicomarcelazamora.com/terapia-ansiedad",
    "provider": { "@id": "https://psicomarcelazamora.com/#clinica" },
    "areaServed": { "@type": "Country", "name": "Costa Rica" },
    "audience": { "@type": "PeopleAudience", "suggestedMinAge": "[COMPLETAR: edad mínima atendida, D-03; si no se confirma, omitir audience]" },
    "termsOfService": "https://psicomarcelazamora.com/terminos-y-condiciones",
    "availableChannel": [
      { "@type": "ServiceChannel", "name": "Terapia en línea", "serviceUrl": "https://psicomarcelazamora.com/terapia-en-linea", "availableLanguage": "es" },
      { "@type": "ServiceChannel", "name": "Atención Presencial en Heredia", "serviceLocation": { "@id": "https://psicomarcelazamora.com/#sede-heredia" } },
      { "@type": "ServiceChannel", "name": "Atención Presencial en San José", "serviceLocation": { "@id": "https://psicomarcelazamora.com/#sede-sanJose" } }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://psicomarcelazamora.com/terapia-ansiedad#pagina",
    "url": "https://psicomarcelazamora.com/terapia-ansiedad",
    "isPartOf": { "@id": "https://psicomarcelazamora.com/#sitio" },
    "about": { "@id": "https://psicomarcelazamora.com/terapia-ansiedad#servicio" },
    "reviewedBy": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" },
    "lastReviewed": "[COMPLETAR: fecha de la última revisión, la misma de la firma visible]"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Servicios", "item": "https://psicomarcelazamora.com/servicios" },
      { "@type": "ListItem", "position": 3, "name": "Ansiedad", "item": "https://psicomarcelazamora.com/terapia-ansiedad" }
    ]
  }
]
```

**Cambios en el canal en línea:**

- **`serviceUrl`:** pasa de la agenda de PsicoCEO a la página `/terapia-en-linea` cuando exista. Mientras no exista, se queda la agenda.
- **Migas de pan:** son las mismas que ya genera `ServiceDetailPage.jsx:31-34` (Inicio, Servicios y el `title` del servicio). No cambian.

### 5. Terapia en línea (`/terapia-en-linea`, página nueva)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://psicomarcelazamora.com/terapia-en-linea#servicio",
    "name": "Terapia psicológica en línea",
    "description": "[COMPLETAR: meta description aprobada de la página, ver 15]",
    "serviceType": "terapia psicológica en línea",
    "url": "https://psicomarcelazamora.com/terapia-en-linea",
    "provider": { "@id": "https://psicomarcelazamora.com/#clinica" },
    "areaServed": { "@type": "Country", "name": "Costa Rica" },
    "termsOfService": "https://psicomarcelazamora.com/terminos-y-condiciones",
    "availableChannel": {
      "@type": "ServiceChannel",
      "name": "Videollamada",
      "serviceUrl": "https://psicomarcelazamora.com/terapia-en-linea",
      "availableLanguage": "es"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Servicios", "item": "https://psicomarcelazamora.com/servicios" },
      { "@type": "ListItem", "position": 3, "name": "Terapia en línea", "item": "https://psicomarcelazamora.com/terapia-en-linea" }
    ]
  }
]
```

Si se atiende fuera de Costa Rica (D-04), `areaServed` pasa a la lista de países confirmados. Si no se confirma, se queda en Costa Rica.

### 6. Contacto (`/contacto`)

Corrige SEO-T-001: los esquemas van en el tercer argumento de `usePageMeta`, no en un cuarto.

```json
[
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://psicomarcelazamora.com/contacto#pagina",
    "url": "https://psicomarcelazamora.com/contacto",
    "isPartOf": { "@id": "https://psicomarcelazamora.com/#sitio" },
    "about": { "@id": "https://psicomarcelazamora.com/#clinica" }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Contacto", "item": "https://psicomarcelazamora.com/contacto" }
    ]
  }
]
```

### 7. Talleres (`/talleres`)

Un Service por taller, sin `offers`: no hay precio publicado.

```json
[
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://psicomarcelazamora.com/talleres#taller-limites",
    "name": "Taller de Límites",
    "description": "Fortalecer herramientas para poner límites con claridad, respeto y menos culpa.",
    "serviceType": "taller psicoeducativo",
    "provider": { "@id": "https://psicomarcelazamora.com/#clinica" },
    "areaServed": { "@type": "Country", "name": "Costa Rica" },
    "url": "https://psicomarcelazamora.com/talleres"
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://psicomarcelazamora.com/talleres#taller-bip",
    "name": "BIP (Body Image Positive)",
    "description": "Promover una relación más amable con el cuerpo y estrategias de autocuidado sin exigencia extrema.",
    "serviceType": "taller psicoeducativo",
    "provider": { "@id": "https://psicomarcelazamora.com/#clinica" },
    "areaServed": { "@type": "Country", "name": "Costa Rica" },
    "url": "https://psicomarcelazamora.com/talleres"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Talleres", "item": "https://psicomarcelazamora.com/talleres" }
    ]
  }
]
```

Las descripciones son el objetivo de cada taller tal como está en `Talleres.jsx:13` y `Talleres.jsx:20`.

### 8. Artículo (`/recursos/<slug>`, cuando exista)

```json
[
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": "https://psicomarcelazamora.com/recursos/[COMPLETAR: slug]#articulo",
    "headline": "[COMPLETAR: H1 del artículo]",
    "description": "[COMPLETAR: meta description]",
    "image": "[COMPLETAR: URL absoluta de la imagen principal]",
    "inLanguage": "es-CR",
    "author": { "@id": "https://psicomarcelazamora.com/#marcela-zamora" },
    "publisher": { "@id": "https://psicomarcelazamora.com/#clinica" },
    "datePublished": "[COMPLETAR: fecha visible de publicación]",
    "dateModified": "[COMPLETAR: fecha visible de la última revisión]",
    "isPartOf": { "@id": "https://psicomarcelazamora.com/#sitio" },
    "mainEntityOfPage": "https://psicomarcelazamora.com/recursos/[COMPLETAR: slug]"
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://psicomarcelazamora.com/" },
      { "@type": "ListItem", "position": 2, "name": "Recursos", "item": "https://psicomarcelazamora.com/recursos" },
      { "@type": "ListItem", "position": 3, "name": "[COMPLETAR: H1 del artículo]", "item": "https://psicomarcelazamora.com/recursos/[COMPLETAR: slug]" }
    ]
  }
]
```

### 9. Servicios, Recursos, Psicositas y páginas legales

Solo BreadcrumbList, como hoy. En Psicositas no va Product ni Offer.

## Cómo implementarlo sin romper nada

1. **Las fechas salen de un campo que se edita a mano.** Por ejemplo, `lastReviewed: "AAAA-MM-DD"` en cada servicio de `content.js`. Ese mismo valor se muestra en la firma visible. Nunca la fecha del build (SEO-T-003).
2. **Un `[COMPLETAR]` nunca llega a producción.** El código omite la propiedad mientras no haya un dato aprobado.
3. **`check-seo.mjs` controla el resultado** (SEO-T-009):
   - todos los JSON-LD parsean;
   - ningún `@type` está fuera del vocabulario de schema.org;
   - cada página, salvo la home, tiene BreadcrumbList;
   - no queda ningún `[COMPLETAR`.
4. **Después del deploy:** pasar la home, `/sobre-mi`, `/terapia-ansiedad` y `/contacto` por la prueba de resultados enriquecidos de Google y por el validador de schema.org. En la Sesión 1 quedaron como NOT TESTED.

## Clasificación de las recomendaciones

| Recomendación | Clasificación |
|---|---|
| Quitar `Psychologist` y publicar las migas de `/contacto` | **Requisito oficial**: los datos estructurados deben ser válidos (SEO-T-001 y SEO-T-002) |
| Que cada dato del JSON-LD esté visible en la página | **Requisito oficial** (políticas de datos estructurados) |
| BreadcrumbList, WebSite y Organization | **Recomendación oficial**: documentados por Google |
| Person con `identifier` y `memberOf`, y ProfilePage | **Buena práctica sustentada**, para desambiguar la entidad |
| WebPage con `reviewedBy`, y Service | **Opcional**, sin efecto documentado en Google |
| No usar FAQPage, Review ni AggregateRating | **Requisito oficial** (FAQ retirado; reseñas propias no elegibles) |
| `llms.txt` o «esquemas para IA» | **No aplica**: Google dice que no hacen falta (`16`) |
