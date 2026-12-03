# Volver al Presente Web

Sitio web profesional de Marcela Zamora, psicóloga. El proyecto conserva su stack web original con React, Vite y React Router DOM, y mantiene la identidad visual existente mediante los estilos CSS del proyecto.

## Stack real

- React
- Vite
- React DOM
- React Router DOM
- CSS propio en `src/styles`

No se debe migrar ni rediseñar la interfaz sin una solicitud explícita. El objetivo principal de mantenimiento es conservar estabilidad, estilo original y contenido fiel al documento Word base.

## Instalar

```bash
npm install
```

## Correr en web

```bash
npm run dev
```

## Build y validación

```bash
npm run lint
npm run build
npm audit
```

## Editar contenido

La fuente principal de contenido es el archivo Word original:

`Información para Página Web.docx`

El contenido reutilizable vive en:

- `src/data/content.js`: contacto, textos de Sobre mí, forma de trabajo, primera sesión, misión, visión, valores y servicios.
- `src/data/externalLinks.js`: enlaces externos, WhatsApp, agenda, teléfono y mapas.
- `src/pages/SobreMi.jsx`: estructura visual existente de la página Sobre mí, consumiendo contenido desde `content.js`.
- `src/components/ServiceDetailPage.jsx`: estructura visual existente para detalle de servicios, consumiendo `SERVICE_AREAS`.

## Editar rutas y pestañas

- Rutas principales: `src/App.jsx`.
- Menú visible: `src/components/Header.jsx`.
- Recursos digitales: `src/pages/Recursos.jsx`.
- Psicositas físicas o catálogo: `src/pages/PsiCositas.jsx`.
- Talleres visibles: `src/pages/Talleres.jsx`.

## Variables públicas

El catálogo de Canva puede configurarse con una variable pública de Vite:

```bash
VITE_CANVA_CATALOG_URL=https://...
```

No incluir secretos, tokens ni claves privadas en variables `VITE_`, porque se exponen al navegador.

## Reglas de mantenimiento

- No cambiar colores, tipografías, spacing, botones, cards ni layout salvo que se pida explícitamente.
- No reemplazar Vite si es el stack web activo.
- No convertir el proyecto a React Native/Expo sin una decisión técnica explícita.
- Actualizar contenido desde el Word sin cambiar el tono clínico ni la propuesta de valor.
- Mantener enlaces externos con `rel="noopener noreferrer"` cuando abran en nueva pestaña.
## Catálogo de Psicositas

Azure Static Web Apps recompila el sitio cada hora en punto cuando la federación
está configurada. También se puede ejecutar el workflow manualmente desde `main`. Cada
sincronización publica las imágenes JPEG, PNG, WebP, GIF y AVIF que están
en la carpeta de Drive y en sus subcarpetas directas. Cada subcarpeta crea una
categoría con su nombre. Las fotos de la carpeta principal se muestran en
**Sin categoría**, y **Todas** incluye el catálogo completo. Los cambios de
carpeta se reflejan en la siguiente publicación exitosa.

1. Habilitá Google Drive API, IAM, Security Token Service e IAM Service Account
   Credentials en Google Cloud. Configurá el proveedor OIDC de GitHub para
   aceptar el repositorio `1205422935` del propietario `55404270`, desde
   `refs/heads/main` y con los eventos `push`, `schedule` y `workflow_dispatch`.
2. En los permisos de la cuenta de servicio, otorgá el rol
   `roles/iam.workloadIdentityUser` al principal
   `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/attribute.repository_id/1205422935`.
   Usá el número de proyecto y el ID del grupo de identidades.
3. Compartí la carpeta de Drive con el correo de la cuenta de servicio como
   lectora. Las copias se sirven desde el sitio público y la carpeta de Drive
   conserva sus permisos de acceso.
4. En GitHub, abrí **Settings → Secrets and variables → Actions → Variables**
   y creá estas variables de repositorio:
   - `PSI_COSITAS_WIF_PROVIDER` con el recurso completo
     `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/providers/PROVIDER_ID`.
   - `PSI_COSITAS_SERVICE_ACCOUNT` con el correo de la cuenta de servicio.
5. Una vez integrado el workflow en `main`, ejecutá **Azure Static Web Apps
   CI/CD** desde Actions. Revisá el paso **Sincronizar Psicositas** y abrí
   `/psi-cositas` después de la publicación.

El workflow solicita un token temporal de solo lectura para Drive. Para una
prueba local con un token equivalente ya disponible en
`PSI_COSITAS_DRIVE_ACCESS_TOKEN`, ejecutá `node scripts/sync-psi-cositas.mjs` y
después `npm run build`. Los archivos generados se excluyen de Git.
