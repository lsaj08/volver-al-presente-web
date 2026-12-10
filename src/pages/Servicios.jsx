import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import { breadcrumbSchema } from "../data/seo.js";
import { ONLINE_THERAPY, SERVICE_AREAS, WHATSAPP_DEFAULT_TEXT } from "../data/content.js";
import { buildWhatsAppLink } from "../data/externalLinks.js";
import "../styles/internal.css";

export default function Servicios() {
  const waLink = useMemo(
    () => buildWhatsAppLink(`${WHATSAPP_DEFAULT_TEXT} Quiero información sobre servicios.`),
    []
  );

  usePageMeta(
    "Servicios de psicoterapia en Costa Rica | Marcela Zamora",
    "Conocé las áreas de acompañamiento psicológico de Marcela Zamora: ansiedad, trauma, autoestima, estrés, depresión e imagen corporal.",
    { schemas: [breadcrumbSchema([{ name: "Servicios", path: "/servicios" }])] }
  );

  return (
    <main>
      <section className="innerHero">
        <div className="container innerHero__content">
          <span className="sub">Servicios</span>
          <h1>Áreas de acompañamiento terapéutico</h1>
          <p>
            Cada proceso es personalizado. Estas son las principales áreas en las
            que te puedo acompañar desde una mirada cálida, profesional y centrada
            en tu bienestar emocional.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cardGrid">
          {/* Lista de servicios oficiales.
              Las tarjetas se alimentan desde data/content.js para mantener una sola fuente. */}
          {SERVICE_AREAS.map((service) => (
            <article className="card serviceCard" key={service.slug}>
              <h2>{service.shortTitle}</h2>
              <p>{service.subtitle}</p>
              <Link className="btn btn-secondary" to={`/${service.slug}`}>
                Ver servicio
              </Link>
            </article>
          ))}
          {/* Modalidad en línea: misma tarjeta, distinta fuente de datos. */}
          <article className="card serviceCard">
            <h2>{ONLINE_THERAPY.title}</h2>
            <p>{ONLINE_THERAPY.subtitle}</p>
            <Link className="btn btn-secondary" to={`/${ONLINE_THERAPY.slug}`}>
              Ver modalidad
            </Link>
          </article>
        </div>
      </section>

      <section className="section mutedSection">
        <div className="container singleColumn">
          <article className="card sectionCard ctaCard">
            <h2>¿No sabés por dónde empezar?</h2>
            <p>
              Podemos conversar primero por WhatsApp para identificar cuál de estas
              áreas se ajusta mejor a lo que estás viviendo hoy.
            </p>
            <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}
