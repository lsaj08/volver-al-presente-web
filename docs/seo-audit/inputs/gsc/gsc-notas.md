# Notas de Search Console

> Prellenado el 2026-12-02 con lo que se ve desde fuera. Lo marcado **Desconocido** se completa dentro de Search Console.

## Verificación
- Propiedad verificada (Sí/No) y tipo (dominio o prefijo de URL): Desconocido.
- Evidencia pública: el DNS no tiene un registro TXT `google-site-verification`, el HTML no tiene meta de verificación y `public/` no tiene archivo `google*.html`. Tampoco hay GA4 ni Tag Manager que sirvan para verificar. O la propiedad no está verificada, o se verificó con un método que no se ve desde fuera (CNAME), o el token se borró.
- El DNS está en Squarespace (`nsb1`–`nsb4.squarespacedns.com`). Ahí se agrega el TXT para verificar la propiedad de dominio `psicomarcelazamora.com`.

## Sitemaps
- Sitemap enviado, estado y URLs descubiertas: Desconocido.
- Referencia: el sitio publica https://psicomarcelazamora.com/sitemap.xml con 17 URLs y lo enlaza desde `robots.txt`.

## Core Web Vitals
- Móvil: Desconocido.
- Escritorio: Desconocido.

## Seguridad y acciones manuales
- Problemas de seguridad: Desconocido.
- Acciones manuales: Desconocido.

## Exportaciones en esta carpeta
Una exportación CSV de Rendimiento descarga un .zip con las tablas de Consultas, Páginas, Países y Dispositivos: basta con exportar una vez por rango y renombrar los archivos.

- [ ] `gsc-consultas.csv` (16 meses)
- [ ] `gsc-paginas.csv` (16 meses)
- [ ] `gsc-paises.csv` (16 meses)
- [ ] `gsc-dispositivos.csv` (16 meses)
- [ ] `gsc-consultas-3m.csv`
- [ ] `gsc-paginas-3m.csv`
- [ ] `gsc-indexacion.csv`
- `ga4-organico.csv`: No aplica. El sitio no tiene GA4; las visitas se miden con el seguimiento de PsicoCEO.
