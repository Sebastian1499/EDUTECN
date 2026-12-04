import Seo from '../components/Seo';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProgramsCarousel from '../components/ProgramsCarousel';
import LanguageFeature from '../components/LanguageFeature';
import BadgesBar from '../components/BadgesBar';
import { Connect, Differences, ImpactBand } from '../components/HomeExperience';

export default function Home() {
  return (
    <>
      <Seo
        title="Inicio"
        description="EDUTECN: calidad educativa que enciende sueños e ilumina vidas. Educación técnica para transformar tus oportunidades."
      />
      <Hero />
      {/* Banda institucional compacta con marca de agua; los beneficios van en su propia banda. */}
      <section id="servicios" className="home-intro">
        <span className="institution-watermark" aria-hidden="true" />
        <div className="reveal institution-inner">
          <div className="institution-copy">
            <span className="institution-eyebrow">Nuestra institución</span>
            <h2>Formación para construir tu futuro</h2>
          </div>
          <div className="institution-side">
            <p>Conoce nuestra propuesta de educación técnica y las oportunidades para tu desarrollo.</p>
            <Link to="/institucion" className="institution-cta">Conoce EDUTECN →</Link>
          </div>
        </div>
      </section>
      <BadgesBar />
      <LanguageFeature />
      <ProgramsCarousel />
      <ImpactBand />
      <Differences />
      <Connect />
    </>
  );
}
