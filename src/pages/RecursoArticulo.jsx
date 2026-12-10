import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import { ARTICLES, SERVICE_AREAS } from "../data/content.js";
import { buildWhatsAppLink } from "../data/externalLinks.js";
import { articleSchema, breadcrumbSchema } from "../data/seo.js";
import "../styles/internal.css";

// Artículos de /recursos (IMP-027). Reutiliza las clases de las páginas internas: no agrega estilos.
export default function RecursoArticulo({ slug }) {
  const article = ARTICLES.find((item) => item.slug === slug);
  const service = SERVICE_AREAS.find((item) => item.slug === article.serviceSlug);
  const waLink = useMemo(() => buildWhatsAppLink(article.whatsappText), [article]);

  const schemas = useMemo(() => [
    articleSchema(article),
    breadcrumbSchema([
      { name: "Recursos", path: "/recursos" },
      { name: article.title, path: `/recursos/${article.slug}` },
    ]),
  ], [article]);

  // Los borradores (`draft` en content.js) salen con noindex hasta su revisión clínica.
  usePageMeta(article.seoTitle, article.seoDescription, {
    canonicalPath: `/recursos/${article.slug}`, ogType: "article", schemas, noIndex: Boolean(article.draft),
  });

  return (
    <main>
      <section className="innerHero">
        <div className="container innerHero__content">
          <span className="sub">Recursos</span>
          <h1>{article.h1}</h1>
          <p>{article.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container singleColumn">
          {article.sections.map(({ h2, paragraphs = [], items = [], ordered }) => {
            const List = ordered ? "ol" : "ul";
            const list = items.length > 0 && <List>{items.map((item) => <li key={item}>{item}</li>)}</List>;
            return (
              <article className="card sectionCard" key={h2}>
                <h2>{h2}</h2>
                {ordered && list}
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
                {!ordered && list}
              </article>
            );
          })}

          <article className="card sectionCard">
            <h2>Ayuda en crisis</h2>
            <p>{article.crisis}</p>
          </article>
        </div>
      </section>

      <section className="section mutedSection">
        <div className="container singleColumn">
          <article className="card sectionCard ctaCard">
            <h2>Si querés trabajarlo con acompañamiento</h2>
            <p>{article.therapy}</p>
            <div className="innerHero__cta">
              {service && <Link className="btn btn-secondary" to={`/${service.slug}`}>{service.shortTitle}</Link>}
              {article.links?.map(({ to, label }) => <Link className="btn btn-secondary" to={to} key={to}>{label}</Link>)}
              {article.workshop && <Link className="btn btn-secondary" to="/talleres">{article.workshop}</Link>}
              <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp
              </a>
            </div>
          </article>

          <article className="card sectionCard">
            <h2>Fuentes</h2>
            <ul>
              {article.sources.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>
                </li>
              ))}
            </ul>
            <p>{article.disclaimer}</p>
            <p>Marcela Zamora, psicóloga. Actualizado el {article.dateLabel}.</p>
            <p><Link to="/recursos">Ver todos los recursos</Link></p>
          </article>
        </div>
      </section>
    </main>
  );
}
