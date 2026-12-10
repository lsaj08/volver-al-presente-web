import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import { ONLINE_THERAPY as page, SERVICE_AREAS } from "../data/content.js";
import { buildWhatsAppLink, EXTERNAL_LINKS } from "../data/externalLinks.js";
import { breadcrumbSchema, canonicalUrl, serviceSchema, webPageSchema } from "../data/seo.js";
import "../styles/internal.css";

// Terapia en línea (IMP-022). Reutiliza las clases de las páginas de servicio: no agrega estilos.
export default function TerapiaEnLinea() {
  const waLink = useMemo(() => buildWhatsAppLink(page.whatsappText), []);

  const schemas = useMemo(() => [
    {
      ...serviceSchema(page),
      termsOfService: canonicalUrl("/terminos-y-condiciones"),
      // Solo el canal en línea: esta página describe esa modalidad.
      availableChannel: {
        "@type": "ServiceChannel",
        name: "Videollamada",
        serviceUrl: canonicalUrl(`/${page.slug}`),
        availableLanguage: "es",
      },
    },
    webPageSchema(page),
    breadcrumbSchema([
      { name: "Servicios", path: "/servicios" },
      { name: page.title, path: `/${page.slug}` },
    ]),
  ], []);

  // TODO: quitar noindex al aprobar (y la entrada de noindexFiles en scripts/seo.config.mjs).
  usePageMeta(page.seoTitle, page.seoDescription, { canonicalPath: `/${page.slug}`, schemas, noIndex: true });

  const cta = (
    <div className="innerHero__cta">
      <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
        Escribir por WhatsApp
      </a>
      <a className="btn btn-secondary" href={EXTERNAL_LINKS.bookingWidgets.online} target="_blank" rel="noopener noreferrer">
        Agendar sesión en línea
      </a>
    </div>
  );

  return (
    <main>
      <section className="innerHero">
        <div className="container innerHero__content">
          <span className="sub">Acompañamiento psicológico</span>
          <h1>{page.h1}</h1>
          <p>{page.subtitle}</p>
          {cta}
        </div>
      </section>

      <section className="section">
        <div className="container infoGrid">
          <article className="card sectionCard">
            <h2>Cómo es una sesión en línea</h2>
            <ul>
              {page.howItWorks.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>

          <article className="card sectionCard">
            <h2>¿Es para vos?</h2>
            <ul>
              {page.isForYou.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3>Cuándo conviene la modalidad presencial</h3>
            <p>{page.inPerson}</p>
          </article>
        </div>
      </section>

      <section className="section mutedSection">
        <div className="container singleColumn">
          <article className="card sectionCard">
            <h2>¿Funciona igual que la terapia presencial?</h2>
            <p>{page.evidence}</p>
          </article>

          <article className="card sectionCard">
            <h2>Ayuda en crisis</h2>
            <p>{page.crisis}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container infoGrid">
          <article className="card sectionCard">
            <h2>Qué necesitás</h2>
            <ul>
              {page.needs.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>

          <article className="card sectionCard">
            <h2>Privacidad y confidencialidad</h2>
            <p>{page.privacy}</p>
            <p>
              <Link to="/politica-de-privacidad">Política de privacidad</Link>
            </p>
          </article>
        </div>
      </section>

      <section className="section mutedSection">
        <div className="container singleColumn">
          <article className="card sectionCard">
            <h2>Qué se trabaja en línea</h2>
            <p>En línea se acompañan las mismas áreas que en consulta presencial:</p>
            <div className="innerHero__cta">
              {SERVICE_AREAS.map((item) => (
                <Link className="btn btn-secondary small" key={item.slug} to={`/${item.slug}`}>
                  {item.shortTitle}
                </Link>
              ))}
              <Link className="btn btn-ghost small" to="/servicios">
                Ver todos los servicios
              </Link>
            </div>
          </article>

          <article className="card sectionCard">
            <h2>Pagos y políticas</h2>
            <p>{page.payments}</p>
            <p>
              <Link to="/terminos-y-condiciones">Términos y condiciones</Link>
            </p>
          </article>

          <article className="card sectionCard">
            <h2>Preguntas frecuentes</h2>
            <div className="faqSimple">
              {page.faq.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card sectionCard ctaCard">
            <h2>Cómo agendar</h2>
            <p>
              Escribime por WhatsApp o reservá directamente en la agenda en línea. Con un mensaje
              breve basta para empezar.
            </p>
            {cta}
          </article>

          <article className="card sectionCard">
            <h2>Fuentes</h2>
            <ul>
              {page.sources.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>
                </li>
              ))}
            </ul>
            <p>{page.disclaimer}</p>
            <p>Marcela Zamora, psicóloga. Actualizado el {page.dateLabel}.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
