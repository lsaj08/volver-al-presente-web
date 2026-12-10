// Configuración única de los gates SEO (check-seo, check-catalog y smoke tests).
// Las rutas indexables salen de SITE_PATHS (src/data/seo.js); aquí solo van excepciones y umbrales.
export default {
  // Dominio canónico: canonical, sitemap y robots deben apuntar aquí.
  siteUrl: "https://psicomarcelazamora.com",
  lang: "es-CR",
  // HTML que existe pero no se indexa: lleva noindex y no va en el sitemap.
  noindexFiles: ["404.html", "terapia-en-linea/index.html", "recursos/limites-sin-culpa/index.html", "recursos/relacion-con-la-comida/index.html", "recursos/primera-sesion/index.html", "recursos/imagen-corporal-positiva/index.html", "recursos/ansiedad-cuando-pedir-ayuda/index.html"], // TODO: quitar cada borrador al aprobarlo (IMP-022, IMP-027)
  // HTML fuera de SITE_PATHS que se permite publicar (p. ej. verificación de Search Console).
  extraHtml: [],
  // Rutas cuyo canonical apunta a otra URL a propósito: { "/ruta": "https://…/destino" }.
  canonicalExceptions: {},
  // /psi-cositas sin catálogo es la más corta (~30 palabras); un cuerpo vaciado queda en ~12.
  minWords: 15,
  // Presupuesto de peso por imagen servida al navegador.
  maxImageKb: 200,
  // IDs de Drive que nunca deben servirse (carpeta raíz de Psicositas). Las carpetas de categoría
  // sí son públicas: el filtro las usa como ?categoria=<id>.
  privateDriveIds: ["1HOlha49n8MGyMK5F-fVPqRaMDR2zAALw"],
  catalog: {
    // Menos ítems que esto = Drive devolvió algo raro: no se publica.
    minItems: 20,
    // Caída máxima frente al último catálogo publicado, en %.
    maxDropPercent: 30,
  },
  smoke: {
    // Rutas que el smoke local recorre con el router (G3).
    navigation: ["/servicios", "/sobre-mi", "/contacto"],
    // Reintentos y pausa entre peticiones contra Azure (G4): como máximo 1 petición por segundo.
    retries: 3,
    delayMs: 1000,
  },
};
