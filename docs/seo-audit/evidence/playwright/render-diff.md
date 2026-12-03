# Diferencias entre vistas (2026-12-03T02:13:57.796Z)

Origen: https://psicomarcelazamora.com. A = dist, B = HTML de producción, C = DOM tras JS (networkidle), D = sin JS, E = navegación interna desde la home, F = recarga.
Solo se listan los campos que difieren entre vistas. `enlaces` y `jsonld` son huellas del conjunto.

| Ruta | Campo | Valores |
|---|---|---|
| `/` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/servicios` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/sobre-mi` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/recursos` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/psi-cositas` | texto | **A**: 28 palabras #b40c0bc05b<br>**B**: 22 palabras #ccafd691c1<br>**C**: 22 palabras #ccafd691c1<br>**D**: 22 palabras #ccafd691c1<br>**E**: 22 palabras #ccafd691c1<br>**F**: 22 palabras #ccafd691c1 |
| `/psi-cositas` | enlaces | **A**: 8445218295<br>**B**: 096e89c769<br>**C**: 096e89c769<br>**D**: 096e89c769<br>**E**: 096e89c769<br>**F**: 096e89c769 |
| `/psi-cositas` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/talleres` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/contacto` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/terapia-ansiedad` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/imagen-corporal-conducta-alimentaria` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/terapia-trauma` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/autocuidado-limites-autoestima` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/estres-perfeccionismo` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/terapia-depresion` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/politica-de-privacidad` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/aviso-legal` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/terminos-y-condiciones` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/terminos-y-condiciones-eap` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>error: Failed to load resource: net::ERR_FAILED |
| `/index` | title | **B**: Psicóloga en Costa Rica / Marcela Zamora — Volver al Presente<br>**C**: Página no encontrada / Volver al Presente |
| `/index` | description | **B**: Psicoterapia con Marcela Zamora en Costa Rica. Atención online y presencial para ansiedad,<br>**C**: La página que buscás no existe o cambió de dirección. |
| `/index` | canonical | **B**: https://psicomarcelazamora.com/<br>**C**: https://psicomarcelazamora.com/index |
| `/index` | robots | **B**: index, follow, max-image-preview:large<br>**C**: noindex, follow |
| `/index` | h1 | **B**: Volver al Presente<br>**C**: Página no encontrada |
| `/index` | texto | **B**: 469 palabras #69ab98b70c<br>**C**: 14 palabras #45eb4c51ea |
| `/index` | enlaces | **B**: 043f171398<br>**C**: 316882780c |
| `/index` | og:url | **B**: https://psicomarcelazamora.com/<br>**C**: https://psicomarcelazamora.com/index |
| `/index` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>pageerror: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified de |
| `//sobre-mi` | title | **B**: Marcela Zamora, psicóloga / Volver al Presente<br>**C**: Página no encontrada / Volver al Presente |
| `//sobre-mi` | description | **B**: Conocé a la Psicóloga Marcela Zamora, su enfoque terapéutico, misión, visión, valores y ex<br>**C**: La página que buscás no existe o cambió de dirección. |
| `//sobre-mi` | canonical | **B**: https://psicomarcelazamora.com/sobre-mi<br>**C**: https://psicomarcelazamora.com/ |
| `//sobre-mi` | robots | **B**: index, follow, max-image-preview:large<br>**C**: noindex, follow |
| `//sobre-mi` | h1 | **B**: ¡Hola! soy Marcela Zamora, qué lindo encontrarnos en este espacio.<br>**C**: Página no encontrada |
| `//sobre-mi` | texto | **B**: 732 palabras #5210a58ce7<br>**C**: 14 palabras #45eb4c51ea |
| `//sobre-mi` | enlaces | **B**: 8445218295<br>**C**: 316882780c |
| `//sobre-mi` | jsonld | **B**: cf54d39edd<br>**C**: ea08bde62d |
| `//sobre-mi` | og:url | **B**: https://psicomarcelazamora.com/sobre-mi<br>**C**: https://psicomarcelazamora.com/ |
| `//sobre-mi` | consola (C) | error: Failed to load resource: net::ERR_FAILED<br>pageerror: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified de |
| `/sobre-mi?utm_source=x` | consola (C) | error: Failed to load resource: net::ERR_FAILED |
| `/esto-no-existe-12345` | canonical | **B**: https://psicomarcelazamora.com/404.html<br>**C**: https://psicomarcelazamora.com/esto-no-existe-12345 |
| `/esto-no-existe-12345` | og:url | **B**: https://psicomarcelazamora.com/404.html<br>**C**: https://psicomarcelazamora.com/esto-no-existe-12345 |
| `/esto-no-existe-12345` | consola (C) | error: Failed to load resource: the server responded with a status of 404 ()<br>error: Failed to load resource: net::ERR_FAILED |
| `/psi-cositas?pagina=2` | texto | **B**: 22 palabras #ccafd691c1<br>**C**: 22 palabras #fcea09030b |
| `/psi-cositas?pagina=2` | enlaces | **B**: 096e89c769<br>**C**: 64dea3fc7f |
| `/psi-cositas?pagina=2` | consola (C) | error: Failed to load resource: net::ERR_FAILED |
