import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RouteNavigation from "./components/RouteNavigation.jsx";
import NotFound from "./pages/NotFound.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Contacto from "./pages/Contacto.jsx";
import Servicios from "./pages/Servicios.jsx";
import SobreMi from "./pages/SobreMi.jsx";
import PsiCositas from "./pages/PsiCositas.jsx";
import Recursos from "./pages/Recursos.jsx";
import Talleres from "./pages/Talleres.jsx";
import TerapiaAnsiedad from "./pages/TerapiaAnsiedad.jsx";
import ImagenCorporalConductaAlimentaria from "./pages/ImagenCorporalConductaAlimentaria.jsx";
import TerapiaTrauma from "./pages/TerapiaTrauma.jsx";
import AutocuidadoLimitesAutoestima from "./pages/AutocuidadoLimitesAutoestima.jsx";
import EstresPerfeccionismo from "./pages/EstresPerfeccionismo.jsx";
import TerapiaDepresion from "./pages/TerapiaDepresion.jsx";
import TerapiaEnLinea from "./pages/TerapiaEnLinea.jsx";
import RecursoArticulo from "./pages/RecursoArticulo.jsx";
import LegalPrivacidad from "./pages/LegalPrivacidad.jsx";
import AvisoLegal from "./pages/AvisoLegal.jsx";
import TerminosCondiciones from "./pages/TerminosCondiciones.jsx";
import TerminosEAP from "./pages/TerminosEAP.jsx";
import Footer from "./components/Footer.jsx";
import { ARTICLES } from "./data/content.js";

export function AppContent() {
  return (
    <>
      <RouteNavigation />
      <a className="skipLink" href="#main-content">Saltar al contenido</a>
      <Header />
      <Routes>
        {/* Rutas principales del sitio Vite/React.
            Agregar nuevas páginas aquí y su enlace visible en Header.jsx cuando corresponda. */}
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/psi-cositas" element={<PsiCositas />} />
        <Route path="/talleres" element={<Talleres />} />
        <Route path="/contacto" element={<Contacto />} />

        <Route path="/terapia-ansiedad" element={<TerapiaAnsiedad />} />
        <Route
          path="/imagen-corporal-conducta-alimentaria"
          element={<ImagenCorporalConductaAlimentaria />}
        />
        <Route path="/terapia-trauma" element={<TerapiaTrauma />} />
        <Route
          path="/autocuidado-limites-autoestima"
          element={<AutocuidadoLimitesAutoestima />}
        />
        <Route path="/estres-perfeccionismo" element={<EstresPerfeccionismo />} />
        <Route path="/terapia-depresion" element={<TerapiaDepresion />} />
        <Route path="/terapia-en-linea" element={<TerapiaEnLinea />} />
        {ARTICLES.map(({ slug }) => (
          <Route key={slug} path={`/recursos/${slug}`} element={<RecursoArticulo slug={slug} />} />
        ))}

        <Route path="/politica-de-privacidad" element={<LegalPrivacidad />} />
        <Route path="/aviso-legal" element={<AvisoLegal />} />
        <Route path="/terminos-y-condiciones" element={<TerminosCondiciones />} />
        <Route path="/terminos-y-condiciones-eap" element={<TerminosEAP />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}
