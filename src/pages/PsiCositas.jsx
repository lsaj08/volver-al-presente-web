import React, { useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import { breadcrumbSchema } from "../data/seo.js";
import { buildWhatsAppLink, EXTERNAL_LINKS, isPlaceholderUrl } from "../data/externalLinks.js";
import { SITE_MESSAGES } from "../data/content.js";
import "../styles/internal.css";

const manifest = import.meta.glob("../data/psiCositas.generated.json", {
  eager: true,
  import: "default",
})["../data/psiCositas.generated.json"];
const images = Array.isArray(manifest) ? manifest : manifest?.images ?? [];
const categories = manifest?.categories ?? [];
const filters = [
  { id: "", name: "Todas" },
  ...categories,
];
const pageSize = 15;

function catalogUrl(category, page = 1) {
  const params = new URLSearchParams({ pagina: String(page) });
  if (category) params.set("categoria", category);
  return `?${params}#catalogo-psicositas`;
}

// El HTML estático siempre contiene la primera página. Leer la URL tras hidratar evita diferencias.
const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function PsiCositas() {
  const [searchParams] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const requestedCategory = hydrated ? searchParams.get("categoria") : null;
  const category = filters.find(({ id }) => id === requestedCategory)?.id ?? "";
  const filteredImages = category
    ? images.filter(({ categoryId }) => categoryId === category)
    : images;
  const pageCount = Math.max(1, Math.ceil(filteredImages.length / pageSize));
  const requestedPage = Number(searchParams.get("pagina"));
  const page = hydrated && Number.isSafeInteger(requestedPage)
    ? Math.min(pageCount, Math.max(1, requestedPage))
    : 1;
  const firstImage = (page - 1) * pageSize;
  const hasCatalog = images.length > 0 || categories.length > 0;
  const catalogAvailable = !hasCatalog && !isPlaceholderUrl(EXTERNAL_LINKS.canvaCatalog);
  usePageMeta(
    "Psicositas | Materiales de bienestar emocional",
    "Materiales físicos, recursos especiales y productos vinculados al bienestar emocional.",
    { schemas: [breadcrumbSchema([{ name: "Psicositas", path: "/psi-cositas" }])] }
  );

  return (
    <main>
      <section className="innerHero">
        <div className="container innerHero__content">
          <span className="sub">Psicositas</span>
          <h1>Psicositas</h1>
          <p>
            Un espacio para encontrar materiales físicos, recursos especiales y productos vinculados
            al bienestar emocional.
          </p>
          <div className="innerHero__cta">
            <a
              className="btn btn-primary"
              href={catalogAvailable ? EXTERNAL_LINKS.canvaCatalog : buildWhatsAppLink("Hola, me gustaría consultar los precios de Psicositas.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              {catalogAvailable ? "Ver catálogo en Canva" : SITE_MESSAGES.catalogContact}
            </a>
          </div>
          {!hasCatalog && !catalogAvailable && (
            <p className="muted">
              {SITE_MESSAGES.catalogPending}
            </p>
          )}
        </div>
      </section>
      {hasCatalog && (
        <section id="catalogo-psicositas" className="section" aria-label="Catálogo de Psicositas">
          {categories.length > 0 && (
            <nav className="container psiCatalog__filters" aria-label="Categorías del catálogo">
              {filters.map(({ id, name }) => (
                <Link
                  key={id}
                  className={id === category ? "btn btn-primary" : "btn btn-secondary"}
                  aria-current={id === category ? "true" : undefined}
                  to={catalogUrl(id)}
                >
                  {name}
                </Link>
              ))}
            </nav>
          )}
          {filteredImages.length === 0 && (
            <p className="container muted">Todavía no hay fotos en esta categoría.</p>
          )}
          <div className="container cardGrid cardGrid--editorial">
            {filteredImages.slice(firstImage, firstImage + pageSize).map(({ src, thumbnail, name }, index) => (
              <article className="card resourceCard" key={src}>
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img
                    className="resourceCard__image psiCatalog__image"
                    src={thumbnail ?? src}
                    alt={`Abrir foto de ${name ?? `Psicositas ${firstImage + index + 1}`} en una pestaña nueva`}
                    // La primera fila (hasta 3 columnas) es la imagen LCP: sin lazy y la primera con prioridad alta.
                    loading={index < 3 ? undefined : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding="async"
                  />
                </a>
                {name && <h2 className="resourceCard__body">{name}</h2>}
              </article>
            ))}
          </div>
          {pageCount > 1 && (
            <nav className="container psiCatalog__pagination" aria-label="Páginas del catálogo">
              {page > 1 && (
                <Link className="btn btn-secondary" to={catalogUrl(category, page - 1)}>Anterior</Link>
              )}
              <span aria-live="polite">Página {page} de {pageCount}</span>
              {page < pageCount && (
                <Link className="btn btn-secondary" to={catalogUrl(category, page + 1)}>Siguiente</Link>
              )}
            </nav>
          )}
        </section>
      )}
    </main>
  );
}
