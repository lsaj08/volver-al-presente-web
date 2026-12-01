import React from "react";
import usePageMeta from "../hooks/usePageMeta.js";
import { breadcrumbSchema } from "../data/seo.js";
import { buildWhatsAppLink, EXTERNAL_LINKS, isPlaceholderUrl } from "../data/externalLinks.js";
import { SITE_MESSAGES } from "../data/content.js";
import "../styles/internal.css";

const images = import.meta.glob("../data/psiCositas.generated.json", {
  eager: true,
  import: "default",
})["../data/psiCositas.generated.json"] ?? [];

export default function PsiCositas() {
  const hasImages = images.length > 0;
  const catalogAvailable = !hasImages && !isPlaceholderUrl(EXTERNAL_LINKS.canvaCatalog);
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
              href={catalogAvailable ? EXTERNAL_LINKS.canvaCatalog : buildWhatsAppLink("Hola, me gustaría consultar sobre los materiales de Psicositas.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              {catalogAvailable ? "Ver catálogo en Canva" : SITE_MESSAGES.catalogContact}
            </a>
          </div>
          {!hasImages && !catalogAvailable && (
            <p className="muted">
              {SITE_MESSAGES.catalogPending}
            </p>
          )}
        </div>
      </section>
      {hasImages && (
        <section className="section" aria-label="Catálogo de Psicositas">
          <div className="container cardGrid cardGrid--editorial">
            {images.map(({ src, name }, index) => (
              <article className="card resourceCard" key={src}>
                <img
                  className="resourceCard__image"
                  style={{ objectFit: "contain" }}
                  src={src}
                  alt={name ? `Foto de ${name}` : `Foto de Psicositas ${index + 1}`}
                  loading="lazy"
                />
                {name && <h2 className="resourceCard__body">{name}</h2>}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
